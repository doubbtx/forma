import SwiftUI
import WebKit
import VisionKit
import HealthKit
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
        if message.name == "health", message.body as? String == "read" { owner?.readGarmin() }
        if message.name == "scanner", message.body as? String == "start" { owner?.openCamera() }
    }
}

final class Trainer: UIViewController, WKUIDelegate, WKNavigationDelegate, DataScannerViewControllerDelegate {
    private var web: WKWebView!
    private weak var activeScanner: DataScannerViewController?

    private let health = HKHealthStore()
    func readGarmin() {
        guard HKHealthStore.isHealthDataAvailable() else { deliver([]); return }
        let workouts = HKObjectType.workoutType()
        let energy = HKQuantityType.quantityType(forIdentifier: .activeEnergyBurned)!
        health.requestAuthorization(toShare: [], read: [workouts, energy]) { [weak self] ok, _ in
            guard let self = self else { return }
            guard ok else { self.deliver([]); return }
            let now = Date()
            let range = HKQuery.predicateForSamples(withStart: now.addingTimeInterval(-30 * 86400), end: now, options: .strictStartDate)
            let order = NSSortDescriptor(key: HKSampleSortIdentifierStartDate, ascending: false)
            let query = HKSampleQuery(sampleType: workouts, predicate: range, limit: HKObjectQueryNoLimit, sortDescriptors: [order]) { [weak self] _, samples, _ in
                var rows = [[String: Any]]()
                for workout in samples as? [HKWorkout] ?? [] {
                    let source = workout.sourceRevision.source
                    guard source.bundleIdentifier.lowercased().hasPrefix("com.garmin.") || source.name.lowercased().contains("garmin") else { continue }
                    let sport: Int
                    switch workout.workoutActivityType {
                    case .traditionalStrengthTraining, .functionalStrengthTraining: sport = 0
                    case .running: sport = 1
                    case .cycling: sport = 2
                    case .walking, .hiking: sport = 3
                    case .swimming: sport = 4
                    default: sport = 5
                    }
                    var row: [String: Any] = ["start": Int(workout.startDate.timeIntervalSince1970.rounded()) * 1000,
                        "min": max(1, Int((workout.duration / 60).rounded())), "sport": sport, "source": "Garmin · Zdrowie"]
                    if let kcal = workout.statistics(for: energy)?.sumQuantity()?.doubleValue(for: .kilocalorie()), kcal >= 1 {
                        row["kcal"] = Int(kcal.rounded())
                    }
                    rows.append(row)
                }
                self?.deliver(rows)
            }
            self.health.execute(query)
        }
    }

    private func deliver(_ rows: [[String: Any]]) {
        DispatchQueue.main.async { [weak self] in
            self?.web.callAsyncJavaScript("showImports(rows)", arguments: ["rows": rows], in: nil, in: .page, completionHandler: nil)
        }
    }

    override func loadView() {
        let config = WKWebViewConfiguration()
        let bridge = CameraBridge()
        bridge.owner = self
        config.userContentController.add(bridge, name: "scanner")
        config.userContentController.add(bridge, name: "health")
        web = WKWebView(frame: .zero, configuration: config)
        web.uiDelegate = self
        web.navigationDelegate = self
        web.isOpaque = false
        web.backgroundColor = UIColor(white: 0.065, alpha: 1)
        view = web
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
