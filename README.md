# FORMA

Polskojęzyczny planer treningów i dziennik odżywiania. Obejmuje atlas 77 ćwiczeń ze zdjęciami, plan tygodnia, prowadzenie przez kolejne serie, historię masy ciała, biegania i treningów, edytowalne przepisy oraz skaner produktów.

## Uruchomienie lokalne

W katalogu repozytorium wykonaj polecenie

```sh
python3 -m http.server 8080 --directory web
```

Otwórz [localhost:8080](http://localhost:8080). Aplikacja webowa działa bez etapu kompilacji. Przy wdrożeniu hostuj zawartość katalogu `web/` w katalogu głównym domeny z HTTPS. Adres `/?skan=1` otwiera skaner po pierwszej konfiguracji. Na iPhonie otwórz stronę w Safari i wybierz **Udostępnij → Do ekranu początkowego**.

## iOS

Projekt [ios/FORMA.xcodeproj](ios/FORMA.xcodeproj) zawiera interfejs uruchamiany lokalnie w WKWebView i skaner VisionKit. Szczegóły kompilacji i dystrybucji opisuje [instrukcja iOS](ios/README.md). Projekt wymaga weryfikacji w Xcode i podpisania.

Wspólny interfejs edytuj w `web/`. Po zmianach uruchom `python3 scripts/sync-ios.py` i uwzględnij w commicie zaktualizowany katalog `ios/Web/`. Integracja aparatu znajduje się w `ios/camera.js` i `ios/Forma.swift`.

## Testy

Do testów logiki w symulowanym DOM użyj Node.js 20+ i npm.

```sh
npm ci
npm test
```

## Dane i materiały

Dziennik jest zapisywany lokalnie w przeglądarce lub aplikacji. Wpisy nie synchronizują się pomiędzy urządzeniami. Wyczyszczenie danych aplikacji usuwa historię. Skanowanie odbywa się lokalnie, a numer produktu jest wyszukiwany w [Open Food Facts](https://world.openfoodfacts.org/) (ODbL). Porównuj wyniki z etykietą.

- Zdjęcia ćwiczeń pochodzą z [Free Exercise DB](https://github.com/yuhonas/free-exercise-db).
- [Barlow Condensed](web/OFL.txt), [Lucide](web/license.txt) i [ZXing](web/zxing-license.txt) mają odrębne licencje.

## Zegarki i aktywność

W sekcji **Dzisiaj → Zegarki** wybierz wyeksportowany plik treningowy FIT lub TCX do 25 MB. Przed zapisem zweryfikuj rodzaj aktywności i sposób raportowania kalorii przez producenta. Pliki są przetwarzane lokalnie. Odczyt ze Zdrowia Apple jest dostępny wyłącznie w projekcie natywnym iOS. Wersja przeglądarkowa i skrót z Safari wymagają importu pliku lub ręcznego wpisu.

Domyślny cel kalorii jest stały. Opcjonalny cel dynamiczny porównuje bazę siedzącą plus treningi ze spoczynkiem plus aktywne kcal dnia ze Zdrowia. Wybiera większy szacunek i stosuje korektę celu raz. Dane z urządzeń oraz wyliczenia na podstawie MET są przybliżone.

Plik web/fit.js jest dołączony. Aby odtworzyć go po zmianie scripts/fit.mjs, uruchom npm ci, npm run build:fit oraz npm run sync:ios. [Licencje czytnika FIT](web/fit-LICENSE.txt).

## Skróty Apple i inteligentny cel

W Safari wybierz **Dzisiaj → Zegarki → Skróty Apple · konfiguracja**. Utwórz skrót FORMA na iPhonie według instrukcji z generatora. Zacznij od energii aktywnej z jednego źródła. Skrót sumuje odczyty z dziś i otwiera aplikację, przekazując wartości w części adresu po znaku #. Nie udostępniaj szablonu ani linku z pomiarami. Adres może być widoczny w historii przeglądarki. Dane są przypisane do lokalnego dziennika. Jeżeli korzystasz z osobnej aplikacji na ekranie początkowym, możesz wybrać lokalny schowek i wkleić pomiary w niej. Otwieranie samej strony nie uruchamia Skrótów. Import sum dnia nie tworzy osobnych treningów.

W sekcji **Inteligentny cel** potwierdzaj ukończone dni jedzenia. Do pierwszej analizy potrzeba 12 kompletnych dni z 14 i trzech ważeń w każdym tygodniu. Propozycja uwzględnia trend wagi i wymaga akceptacji. W trybie dynamicznym jest korektą dziennego wyliczenia. Zmiana trybu lub ponowne ustalenie celu resetuje korektę.
