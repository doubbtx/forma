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

## Energia z treningów

W sekcji **Dzisiaj → Energia z treningów** wpisz aktywne kcal lub wybierz czas i intensywność. Przy obliczaniu z czasu FORMA korzysta z wagi i szacuje wydatek ponad spoczynek. Dotknij dzisiejszego wpisu, aby go poprawić lub usunąć. Wcześniejsze wpisy znajdziesz w Postępach.

Cel stały nie zmienia się po treningu. Cel dynamiczny wykorzystuje bazę siedzącą plus energię z treningów i korektę celu. W sekcji **Inteligentny cel** potwierdzaj ukończone dni jedzenia. Do pierwszej analizy potrzeba 12 kompletnych dni z 14 i trzech ważeń w każdym tygodniu. Propozycja uwzględnia trend wagi i wymaga akceptacji.
