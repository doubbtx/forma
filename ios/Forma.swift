import SwiftUI
import WebKit
import VisionKit
#if !SIDELOAD
import HealthKit
#endif
import Vision
import AVFoundation

@main
struct FormaApp: App {
    var body: some Scene {
        WindowGroup {
            FormaScreen().preferredColorScheme(.dark)
        }
    }
}

struct FormaScreen: UIViewControllerRepresentable {
    func makeUIViewController(context: Context) -> Trainer { Trainer() }
    func updateUIViewController(_ controller: Trainer, context: Context) {}
}

// Keep the script handler weak so it does not retain the web view.
final class CameraBridge: NSObject, WKScriptMessageHandler {
    weak var owner: Trainer?
    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.frameInfo.isMainFrame, message.frameInfo.request.url?.isFileURL == true else { return }
#if !SIDELOAD
        if message.name == "health", let command = message.body as? String,
           ["connect", "refresh"].contains(command) { owner?.readHealth(prompt: command == "connect") }
#endif
        if message.name == "scanner", message.body as? String == "start" { owner?.openCamera() }
    }
}

final class Trainer: UIViewController, WKUIDelegate, WKNavigationDelegate, DataScannerViewControllerDelegate {
    private var web: WKWebView!
    private weak var activeScanner: DataScannerViewController?

#if !SIDELOAD
    private let health = HKHealthStore()
    private var reading = false

    @objc private func becameActive() {
        web.evaluateJavaScript("window.refreshWatch?.()")
    }

    private func samples(_ type: HKSampleType, since: Date, until: Date) async throws -> [HKSample] {
        try await withCheckedThrowingContinuation { continuation in
            let range = HKQuery.predicateForSamples(withStart: since, end: until, options: .strictStartDate)
            let order = NSSortDescriptor(key: HKSampleSortIdentifierStartDate, ascending: false)
            let query = HKSampleQuery(sampleType: type, predicate: range, limit: HKObjectQueryNoLimit, sortDescriptors: [order]) { _, result, error in
                if let error = error { continuation.resume(throwing: error) }
                else { continuation.resume(returning: result ?? []) }
            }
            health.execute(query)
        }
    }

    // HealthKit merges cumulative data using the user's source priority.
    private func stat(_ type: HKQuantityType, unit: HKUnit, from: Date, to: Date, latest: Bool) async throws -> Double? {
        try await withCheckedThrowingContinuation { continuation in
            let range = HKQuery.predicateForSamples(withStart: from, end: to, options: .strictStartDate)
            let query = HKStatisticsQuery(quantityType: type, quantitySamplePredicate: range,
                                          options: latest ? .mostRecent : .cumulativeSum) { _, stats, error in
                if let error = error { continuation.resume(throwing: error); return }
                let quantity = latest ? stats?.mostRecentQuantity() : stats?.sumQuantity()
                continuation.resume(returning: quantity?.doubleValue(for: unit))
            }
            health.execute(query)
        }
    }

    func readHealth(prompt: Bool) {
        guard !reading else { return }
        guard HKHealthStore.isHealthDataAvailable() else { deliver([], [:], true); return }
        reading = true
        Task { @MainActor in
            defer { reading = false }
            let workouts = HKObjectType.workoutType()
            let sleep = HKCategoryType(.sleepAnalysis)
            let energy = HKQuantityType(.activeEnergyBurned)
            let metrics: [(String, HKQuantityType, HKUnit, Bool)] = [
                ("steps", HKQuantityType(.stepCount), .count(), false),
                ("km", HKQuantityType(.distanceWalkingRunning), .meterUnit(with: .kilo), false),
                ("active", energy, .kilocalorie(), false),
                ("pulse", HKQuantityType(.heartRate), HKUnit.count().unitDivided(by: .minute()), true),
                ("rest", HKQuantityType(.restingHeartRate), HKUnit.count().unitDivided(by: .minute()), true),
                ("kg", HKQuantityType(.bodyMass), .gramUnit(with: .kilo), true)
            ]
            if prompt {
                var types: Set<HKObjectType> = [workouts, sleep]
                for metric in metrics { types.insert(metric.1) }
                do { try await health.requestAuthorization(toShare: [], read: types) }
                catch { deliver([], [:], true); return }
            }
            let now = Date(), calendar = Calendar.current
            let midnight = calendar.startOfDay(for: now)
            var day: [String: Double] = [:]
            for (key, type, unit, latest) in metrics {
                if let value = try? await stat(type, unit: unit, from: midnight, to: now, latest: latest) {
                    day[key] = value
                }
            }
            // Merge overlapping sleep stages from devices reporting the same night.
            let evening = calendar.date(byAdding: .hour, value: -6, to: midnight)!
            if let data = try? await samples(sleep, since: evening, until: now) {
                var cursor = evening, seconds: TimeInterval = 0
                for case let segment as HKCategorySample in data.reversed() {
                    guard [HKCategoryValueSleepAnalysis.asleepUnspecified, .asleepCore, .asleepDeep, .asleepREM]
                        .contains(where: { $0.rawValue == segment.value }) else { continue }
                    let end = min(segment.endDate, now)
                    seconds += max(0, end.timeIntervalSince(max(cursor, segment.startDate)))
                    cursor = max(cursor, end)
                }
                if seconds > 0 { day["sleep"] = seconds / 60 }
            }
            let start = calendar.date(byAdding: .day, value: -29, to: midnight)!
            let data = try? await samples(workouts, since: start, until: now)
            var rows = [[String: Any]]()
            for case let workout as HKWorkout in data ?? [] {
                let sport: Int
                switch workout.workoutActivityType {
                case .traditionalStrengthTraining, .functionalStrengthTraining: sport = 0
                case .running: sport = 1
                case .cycling: sport = 2
                case .walking, .hiking: sport = 3
                case .swimming: sport = 4
                default: sport = 5
                }
                let source = workout.sourceRevision.source
                let label = workout.sourceRevision.productType?.hasPrefix("Watch") == true && source.bundleIdentifier.hasPrefix("com.apple.") ? "Apple Watch" : source.name
                var row: [String: Any] = ["start": Int(workout.startDate.timeIntervalSince1970.rounded()) * 1000,
                    "min": max(1, Int((workout.duration / 60).rounded())), "sport": sport, "source": label]
                if let kcal = workout.statistics(for: energy)?.sumQuantity()?.doubleValue(for: .kilocalorie()), kcal >= 1 {
                    row["kcal"] = Int(kcal.rounded())
                }
                if let meters = workout.totalDistance?.doubleValue(for: .meter()) {
                    row["km"] = (meters / 10).rounded() / 100
                }
                rows.append(row)
            }
            deliver(rows, day, data == nil && day.isEmpty)
        }
    }

    private func deliver(_ rows: [[String: Any]], _ day: [String: Double], _ failed: Bool) {
        web.callAsyncJavaScript("receiveHealth(rows, day, failed)", arguments: ["rows": rows, "day": day, "failed": failed], in: nil, in: .page, completionHandler: nil)
    }
#endif

    override func loadView() {
        let config = WKWebViewConfiguration()
        let bridge = CameraBridge()
        bridge.owner = self
        config.userContentController.add(bridge, name: "scanner")
#if !SIDELOAD
        config.userContentController.add(bridge, name: "health")
#endif
        web = WKWebView(frame: .zero, configuration: config)
        web.uiDelegate = self
        web.navigationDelegate = self
        web.isOpaque = false
        web.backgroundColor = UIColor(white: 0.065, alpha: 1)
        view = web
#if !SIDELOAD
        NotificationCenter.default.addObserver(self, selector: #selector(becameActive), name: UIApplication.didBecomeActiveNotification, object: nil)
#endif
        if let page = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "Web") {
            web.loadFileURL(page, allowingReadAccessTo: page.deletingLastPathComponent())
        }
    }

    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        if action.request.url?.isFileURL == true { decisionHandler(.allow); return }
        if action.navigationType == .linkActivated, let url = action.request.url, url.scheme == "https" {
            UIApplication.shared.open(url)
        }
        decisionHandler(.cancel)
    }

    func webView(_ webView: WKWebView, runJavaScriptAlertPanelWithMessage message: String,
                 initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping () -> Void) {
        let alert = UIAlertController(title: "FORMA", message: message, preferredStyle: .alert)
        alert.addAction(UIAlertAction(title: "OK", style: .default) { _ in completionHandler() })
        present(alert, animated: true)
    }

    func webView(_ webView: WKWebView, runJavaScriptConfirmPanelWithMessage message: String,
                 initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping (Bool) -> Void) {
        let alert = UIAlertController(title: "FORMA", message: message, preferredStyle: .alert)
        alert.addAction(UIAlertAction(title: "Anuluj", style: .cancel) { _ in completionHandler(false) })
        alert.addAction(UIAlertAction(title: "Potwierdź", style: .default) { _ in completionHandler(true) })
        present(alert, animated: true)
    }

    func openCamera() {
        guard presentedViewController == nil else { return }
        guard DataScannerViewController.isSupported else { send(""); return }
        Task { @MainActor in
            guard await AVCaptureDevice.requestAccess(for: .video), DataScannerViewController.isAvailable else {
                send(""); return
            }
            guard presentedViewController == nil else { return }
            let scanner = DataScannerViewController(recognizedDataTypes: [.barcode(symbologies: [.ean13, .ean8, .qr, .code128])],
                qualityLevel: .balanced, recognizesMultipleItems: false, isHighlightingEnabled: true)
            scanner.delegate = self
            scanner.title = "Pokaż kod produktu"
            scanner.navigationItem.leftBarButtonItem = UIBarButtonItem(barButtonSystemItem: .cancel, target: self, action: #selector(cancel))
            activeScanner = scanner
            let nav = UINavigationController(rootViewController: scanner)
            nav.modalPresentationStyle = .fullScreen
            present(nav, animated: true) { [weak self] in
                do { try scanner.startScanning() } catch { self?.finish("") }
            }
        }
    }

    @objc private func cancel() { finish(nil) }
    private func send(_ value: String) {
        web.callAsyncJavaScript("codeFromCamera(value)", arguments: ["value": value], in: nil, in: .page, completionHandler: nil)
    }
    private func finish(_ value: String?) {
        guard let scanner = activeScanner else { return }
        activeScanner = nil
        scanner.stopScanning()
        dismiss(animated: true) { [weak self] in
            if let value = value { self?.send(value) }
        }
    }
    func dataScanner(_ scanner: DataScannerViewController, didAdd addedItems: [RecognizedItem], allItems: [RecognizedItem]) {
        guard scanner === activeScanner else { return }
        for item in addedItems {
            if case .barcode(let code) = item, let payload = code.payloadStringValue {
                finish(payload)
                return
            }
        }
    }
    func dataScanner(_ scanner: DataScannerViewController, becameUnavailableWithError error: DataScannerViewController.ScanningUnavailable) {
        if scanner === activeScanner { finish("") }
    }
}
