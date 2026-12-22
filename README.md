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
