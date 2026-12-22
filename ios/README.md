# FORMA na iPhone’a

Projekt źródłowy dla iOS 16 lub nowszego, wymaga kompilacji i podpisania. W tej wersji SwiftUI otwiera dołączony lokalnie interfejs w WKWebView. Skaner wykorzystuje VisionKit na obsługiwanych urządzeniach. Można też wybrać zdjęcie lub wpisać kod. Zapytanie o kod produktu w Open Food Facts wymaga internetu. Dane z Safari i wcześniejszej wersji internetowej nie przenoszą się automatycznie.

## Test na własnym urządzeniu

1. Na Macu rozpakuj ZIP i otwórz FORMA.xcodeproj w aktualnym Xcode.
2. W Xcode → Settings → Accounts dodaj konto Apple. W projekcie wybierz target FORMA → Signing & Capabilities, włącz automatyczne podpisywanie i wybierz Team. Wybierz zespół z uprawnieniami HealthKit i sprawdź podpisanie profilu. Jeśli identyfikator jest zajęty, wybierz swój unikatowy Bundle Identifier.
3. Podłącz iPhone’a, zaufaj komputerowi i włącz tryb deweloperski, jeśli system o to poprosi. Wybierz urządzenie w Xcode i uruchom Product → Run. Podpis bezpłatnego konta zwykle wymaga odnowienia po 7 dniach.
4. Sprawdź skanowanie, odczyt danych produktu przez internet, galerię i zachowanie dziennika po ponownym uruchomieniu. Sprawdź też uprawnienia aparatu i działanie offline. Projekt nie był kompilowany w Xcode.

## Pobieranie przez znajomych

1. Do dystrybucji potrzebujesz Apple Developer Program. Wybierz w Xcode zespół powiązany z programem i utwórz aplikację w App Store Connect z tym samym identyfikatorem.
2. Wybierz docelowe urządzenie iOS i Product → Archive. W Organizer wybierz Distribute App → App Store Connect i prześlij kompilację.
3. Uzupełnij wymagane informacje w App Store Connect. W TestFlight dodaj grupę zewnętrzną i kompilację. Po wymaganej weryfikacji Apple włącz link publiczny grupy lub zaproś konkretne osoby. Do instalacji uczestnicy używają aplikacji TestFlight. Każda kompilacja jest dostępna do 90 dni.
4. Przed szerszą publikacją sprawdź licencje i prawa do materiałów, w tym zdjęć z Free Exercise DB, oraz deklaracje prywatności i wymogi Apple.

[Dokumentacja TestFlight](https://developer.apple.com/testflight/)

## Treningi Garmin

Włącz udostępnianie treningów i energii aktywnej przez Garmin Connect w Zdrowiu Apple. Po synchronizacji zegarka wybierz Dzisiaj → Garmin → Pobierz ze Zdrowia Apple. FORMA prosi o odczyt danych i pokazuje treningi ze źródła Garmin z ostatnich 30 dni. Wybierz wpis i potwierdź kalorie. Przy braku energii aktywnej podaj ją ręcznie lub skorzystaj z oszacowania. Import uruchamiasz na żądanie. Ten wariant wymaga podpisania z HealthKit i sprawdzenia na urządzeniu.
