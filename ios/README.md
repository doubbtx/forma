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

## Zegarki i Zdrowie Apple

1. Włącz zapis treningów i innych wybranych danych w Zdrowiu Apple w aplikacji producenta. Zsynchronizuj zegarek z telefonem. Sprawdź w Zdrowiu, czy widać nowe treningi.
2. W podpisanej aplikacji FORMA wybierz **Dzisiaj → Zegarki → Włącz automatyczny odczyt**. Zezwól na odczyt wybranych danych. FORMA nie zapisuje danych w Zdrowiu.
3. Przy uruchomieniu i powrocie na pierwszy plan aplikacja odświeża dane. Krótkie przełączenia w ciągu 15 sekund są pomijane. FORMA rozpoznaje źródło treningu, którym może być też aplikacja pośrednicząca. Nie jest wymagane parowanie Bluetooth z FORMĄ.
4. Treningi z ostatnich 30 dni z energią aktywną są importowane automatycznie. Sprawdź propozycje bez kalorii lub z nakładającym się czasem. Dane dnia pochodzą ze Zdrowia i mogą uwzględniać też telefon. Pola bez danych są pomijane. Sen obejmuje okres od 18.00 poprzedniego dnia.
5. Odczyt można wyłączyć w tym samym oknie. Uprawnieniami zarządzasz w Zdrowiu. Wyłączenie pozostawia zaimportowane dane w aplikacji. Usunięcie treningu w Zdrowiu nie usuwa wpisu z FORMY.

Wymagany jest profil podpisujący z HealthKit. Testy JS symulują odpowiedzi HealthKit. Na fizycznym iPhonie sprawdź dostęp częściowy i odmowę zgody, dwa źródła, ponowne otwarcie, działanie po zablokowaniu telefonu i wyłączenie odczytu.
