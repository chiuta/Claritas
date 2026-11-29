# Claritas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja: 1.10.2 · Ostatnia aktualizacja: 22 listopada 2026**

Bezpłatne, kompleksowe rozszerzenie ułatwiające dostępność. Bez telemetrii, bez sieci, bez kont: wszystko zostaje w Twojej przeglądarce.

To nie jest narzędzie do zapewniania zgodności: poprawia czytanie dla użytkownika i nie sprawia, że witryna jest zgodna z WCAG.

## Co robi
- **Automatyczna korekta kontrastu (WCAG AA/AAA)**: mierzy rzeczywisty kontrast tekstu i tła i koryguje tylko niewystarczający tekst, w tym wyłączone pola. Od wersji 1.8.1 obsługuje też tekst na obrazach w tle (średni kolor obrazów z tego samego źródła lub adresów data:, w przeciwnym razie ostrożny wybór bieli/czerni plus aureola); małe ikony nie są traktowane jako tła. Okno podręczne (1.9): wyszukiwanie we wszystkich ustawieniach (`/` lub Ctrl+K), szybkie akcje (następny motyw, czytanie na głos, rozmiar tekstu), przyklejony pasek kart z nawigacją strzałkami, zapamiętywanie ostatniej karty.
- **Tryb prosty** (okno podręczne): tylko kontrast i rozmiar, dla osób przytłoczonych mnogością opcji; wybór jest zapamiętywany.
- **Motywy wysokiego kontrastu**, filtry kolorów, korekcja i symulacja **ślepoty barw**, filtr światła niebieskiego, symulator widzenia.
- **Tekst**: powiększenie strony, rozmiar tekstu, odstępy, czcionki (przyjazne dysleksji, Lexend, Atkinson Hyperlegible), wyrównanie do lewej.
- **Czytanie**: linijka, maska, lupa, tryb czytania, szybkie czytanie, czytanie na głos (głosy lokalne), wyróżnienia z eksportem.
- **Motoryka i sterowanie**: duże cele kliknięć, klikanie przez zatrzymanie kursora, skanowanie jednym przełącznikiem, numerowane etykiety, odblokowanie wklejania.
- **Spokój i stabilność**: ukrywa banery i okna wyskakujące, przepływ treści (reflow), zatrzymuje GIF-y, utrzymuje widoczny fokus.
- **Audyt WCAG 2.2** z ciągłym monitorowaniem i kontrolami ręcznymi.
- **Lokalny zrzut ekranu** (widoczny obszar, zaznaczony fragment, cała strona, element) z adnotacjami, automatycznym zakrywaniem danych osobowych (także wewnątrz ramek i shadow DOM) oraz archiwum ZIP z PNG + opisem (.md).
- **Lokalne nagrywanie ekranu** z nakładką kliknięć i klawiszy oraz dziennikiem działań WebVTT.
- **Profile**, ustawienia dla poszczególnych witryn, eksport/import JSON, zasady firmowe (managed storage).
- **8 języków**: English, Română, Français, Italiano, Español, Português, Deutsch, Magyar.

## Instalacja

Wybierz pakiet odpowiadający Twojej przeglądarce (w folderze `dist/` lub w zasobach wydania):

| Pakiet | Przeglądarki |
|---|---|
| `claritas-chromium.zip` | Chrome, Edge, Opera / Opera GX, Brave, Vivaldi, Arc, Dia, Comet, Yandex, Whale i każda przeglądarka z Chromium 88+ |
| `claritas-firefox.zip` | Firefox (komputer 115+ i Android 120+), LibreWolf, Zen, Floorp, Waterfox, Mullvad Browser |
| `claritas-safari-source.zip` | Safari macOS / iOS / iPadOS (wymaga Maca z Xcode) |
| `claritas-firefox-legacy.zip` | Firefox 91–114 (ESR 91/102) — starsze przeglądarki (eksperymentalne, Manifest V2; niesprawdzone na prawdziwych starych przeglądarkach) |
| `claritas-safari-legacy-source.zip` | Safari 14–15 (wymaga Maca z Xcode) — starsze przeglądarki (eksperymentalne, Manifest V2; niesprawdzone na prawdziwych starych przeglądarkach) |

Deklarowane minima (88 / 115 / 120) **nie zostały przetestowane**; sprawdzono tylko na aktualnych wersjach przeglądarek.

- **Rodzina Chromium**: rozpakuj, otwórz stronę rozszerzeń (`chrome://extensions`, `edge://extensions`, `opera://extensions`…), włącz *Developer mode*, wybierz *Load unpacked* i wskaż folder.
- **Firefox**: `about:debugging#/runtime/this-firefox` → *Load Temporary Add-on* → `manifest.json`. Aby zainstalować na stałe, podpisz go jako dodatek niepubliczny (unlisted add-on) w addons.mozilla.org (ID `claritas@trom.tf`).
- **Safari**: na Macu z Xcode uruchom `./build-safari.sh` z rozpakowanych źródeł, a następnie włącz go w Safari → Settings → Extensions.
- **Urządzenia mobilne**: Firefox Android (przez własną kolekcję dodatków), Edge Android i Samsung Internet (przez ich sklepy). Chrome, Brave i Opera na Androidzie nie przyjmują rozszerzeń.

## Skróty klawiszowe

`Alt+Shift+O` włącz/wyłącz · `D` motyw · `L` czytanie na głos · `G` linijka · `Alt+Shift+P` menu zrzutu ekranu · `Alt+Shift+H` numerowane etykiety · `Alt+Shift+S` skanowanie. Zmienisz je w ustawieniach skrótów rozszerzeń w przeglądarce (okno podręczne ma do tego przycisk).

## Prywatność

Bez żądań sieciowych, bez telemetrii, bez kont. Zrzuty ekranu i nagrania są tworzone i zapisywane lokalnie w Twojej przeglądarce.

## Znane ograniczenia

- Safari i Samsung Internet nie mają zasad firmowych (managed); Firefox Android nie ma nagrywania ekranu.
- Safari iOS może przycinać zrzuty ekranu; użyj przechwytywania fragmentu lub elementu.

## Zmierzone wyniki

Zmierzono na prawdziwych stronach (CI, Chrome for Testing, 20 publicznych stron, które ładują się tak samo bez rozszerzenia): niezależna reguła kontrastu kolorów axe-core zgłosiła 292 elementy z błędem bez Claritas i 0 z nim (11 z 20 stron nie miało ich od początku). Wcześniejszy przebieg na nieco innym zestawie stron (strony zmieniają się między przebiegami) pozostawił 11 błędów i jedną stronę gorszą o jeden element, więc „zero” nie jest gwarantowane. Nie mierzono: tekstu na obrazach lub gradientach, stanów najechania/fokusu, treści ładowanej później, stron za logowaniem. To nie jest dowód zgodności.

[`tools/contrast_benchmark.py`](tools/contrast_benchmark.py) · [workflow](.github/workflows/benchmark.yml)

## Licencja

MIT — prawa autorskie Alexandru-Ionuț Chiuță (Alexio).

## Wsparcie

Jeśli Claritas Ci pomaga, możesz wesprzeć tę pracę: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

Polityka prywatności: [PRIVACY.md](PRIVACY.md)

Strona internetowa: https://claritas.chiuta.ro

Instalacja: https://claritas.chiuta.ro/#instalare · `install/install.sh` · `install/install.ps1`

Stan weryfikacji (v1.5.5): testowane automatycznie w CI na Chromium, Edge, Brave, Firefox (kilka kanałów), prawdziwym Safari 27.2 na macOS, Safari 26.2 w symulatorze iPhone/iPad, Chrome 113 i Firefox 162 na Androidzie 14 (emulator). Zweryfikowano w CI na Linuxie dla v1.7.0: Opera 140 (wszystkie 12 plików testowych). Vivaldi (Linux) zweryfikowano tylko częściowo: automatyczne połączenie debugowania działa, ale Vivaldi nie udostępnia nowych kart, dlatego test jednej karty (`test/t21_single_page.py`) sprawdza skrypt treści, reguły audytu, kontrast i interfejs okna podręcznego. Niezweryfikowano: prawdziwego Samsung Internet, rozszerzenia aktywowanego w prawdziwym Safari/iOS, markowego Chrome (branded). Skróty Alt+Shift+O/D/L/G można przemapować w przeglądarce; P/H/S/M są stałe. Przycisk definicji otwiera dexonline.ro lub Wiktionary tylko po kliknięciu.

## Moduły opcjonalne (v1.8)
Wszystkie są domyślnie wyłączone (okno podręczne → „Więcej” → „Moduły opcjonalne (v1.8)”). Wszystko działa lokalnie; nic nie jest nigdzie wysyłane.
- **Inspektor kontrastu** (Alt+Shift+I): wskaż lub ustaw fokus na dowolnym tekście, aby zobaczyć jego rzeczywiste kolory, współczynnik, AA/AAA i sugerowaną poprawkę; kliknij, aby przypiąć.
- **Mapa kolejności tabulatora** (Alt+Shift+T): numerowane znaczniki w kolejności tabulatora, dostępna nazwa i rola każdej kontrolki, wraz z problemami (brak nazwy, dodatni tabindex, aria-hidden na elemencie, który może otrzymać fokus, fokus skaczący wstecz).
- **Lista czytelnicza i notatki** (Alt+Shift+B): zapisuje strony, zaznaczony tekst i notatki w przeglądarce; eksport do Markdown/JSON, import JSON.
- **Własny CSS dla poszczególnych witryn** (Alt+Shift+U): przechowywany lokalnie; `@import` i zewnętrzne adresy URL są usuwane; fragmenty startowe (statyczne paski, podkreślone linki, luźniejsze odstępy, ukrywanie banerów).
- **Wzory** (Alt+Shift+Q): mówione opisy dla MathML (ułamki, potęgi, pierwiastki, sumy, litery greckie; rumuński i angielski) oraz czytanie na głos.
- **Przewodnik po głosach** (okno podręczne → Głos): porządkuje głosy dla Twojego języka, lokalne przed internetowymi, z przyciskiem testu.
- **Sztuczna inteligencja na urządzeniu** (Alt+Shift+A, klasa B): pytania o stronę i sugerowane opisy obrazów za pomocą Prompt API Chrome (Chrome 148+ z modelem lokalnym). Tylko za Twoją zgodą; oznaczone jako „wygenerowane automatycznie”. Nie testowano z prawdziwym modelem.
- **Pakiety opcjonalne**: `-axe` dodaje audyt axe-core (MPL-2.0), a `-pdf` lokalny czytnik PDF (pdf.js, Apache-2.0: spis treści, wyszukiwanie, motywy, czytanie na głos, zapis .txt). Zbuduj je poleceniem `tools/fetch_vendor.sh`, a następnie `python build.py`.
- **Zweryfikowano (Chromium, prawdziwe rozszerzenie)**: `test/t15_v18.py`. Kontrole Firefoksa są w `test/ff_selenium.py`. Potwierdzono w CI (12 listopada 2026): Edge i Opera (Linux) z tym samym plikiem oraz kontrole Firefoksa w `test/ff_selenium.py` na Linuxie i Windows (stable, ESR, beta, nightly, developer edition); Firefox na macOS nie uruchomił się (limit GitHub). Nieobjęte: Safari, prawdziwy model na urządzeniu, pobieranie pliku .md/.json.

## Moduły opcjonalne (v1.7)
Wszystkie są domyślnie wyłączone (okno podręczne → „Więcej” → „Moduły opcjonalne (v1.7)”). Nie ma telemetrii; przycisk „Co opuszcza przeglądarkę?” odczytuje własny kod rozszerzenia i wypisuje znalezione adresy i wywołania sieciowe.
- **Szybka nawigacja**: Alt+Shift+J/K następny/poprzedni nagłówek, M/N następny/poprzedni punkt orientacyjny (landmark), L filtrowalna lista punktów orientacyjnych, nagłówków i linków, G reflektor akapitu; większy widoczny fokus.
- **Sterowanie głosem** (Alt+Shift+V): polecenia takie jak „next heading”, „zoom in”, „read”, „help” (także rumuńskie odpowiedniki). W Chrome dźwięk jest przetwarzany przez usługę mowy przeglądarki; Firefox jej nie ma.
- **Streszczenie, uproszczony tekst, słowniczek** (Alt+Shift+Y): streszczenie przez statystyczny wybór zdań (to nie sztuczna inteligencja; korzysta z lokalnego modelu Chrome tylko wtedy, gdy „Lokalna sztuczna inteligencja” jest włączona i dostępna), uproszczenie, które jedynie dzieli długie zdania, słowniczek skrótów zdefiniowanych na stronie oraz długich słów (z lokalnym słownikiem, jeśli został zaimportowany).
- **Opisy obrazów bez alt**: z podpisu, tytułu, tekstu linku lub nazwy pliku; oznaczone jako „wygenerowane automatycznie”. Nie analizuje obrazu.
- **Napisy na żywo** (Alt+Shift+C): tylko mowa odbierana przez mikrofon, nie dźwięk odtwarzany w filmach ani na stronie.
- **Nowe profile**: osoby starsze, drżenie/motoryka, światłoczułość, ADHD/skupienie.
- **Reguły witryn**: eksport/import jako JSON lub lista domen do wyłączenia.
- **Raport z audytu**: HTML, CSV lub JSON z mapowaniem na WCAG 2.2 / EN 301 549, sugestiami poprawek i porównaniem z zapisanym stanem bazowym.
- **Tryb CI**: `python tools/claritas_ci.py https://example.com --format all --max-errors 0` (kod wyjścia 1 powyżej progu). Obejmuje tylko automatyczne reguły Claritas.
- **Zweryfikowano (Chromium, prawdziwe rozszerzenie)**: 36 kontroli w `test/t14_v17.py` (nawigacja, lista, reflektor, parser poleceń głosowych, alt, streszczenie/słowniczek, raporty, profile, import reguł, panel prywatności, czyszczenie po wyłączeniu). **Niezweryfikowano**: rozpoznawania mowy z prawdziwą mową (tylko start/stop i parser poleceń), napisów na żywo z prawdziwą mową, modułów w Firefoksie/Safari.

[Security](SECURITY.md) · [Governance](GOVERNANCE.md) · [Contributing](CONTRIBUTING.md) · [Contrast benchmark](tools/contrast_benchmark.py)

## Moduły opcjonalne (v1.6)
Wszystkie są domyślnie wyłączone; włącz je w oknie podręcznym → „Moduły opcjonalne”. Nic nie wysyła danych poza przeglądarkę.
- **Części mowy w Czytniku** (rumuński i angielski): rzeczownik ─, czasownik ╌, przymiotnik ┈, przysłówek ═ (różne style podkreślenia, nie tylko kolor). Heurystyczne, przybliżone.
- **Dodatkowe reguły audytu**: nieprawidłowa rola ARIA, uszkodzone odwołania ARIA, pola formularza bez etykiety, brakujący/zduplikowany `main`, element z możliwością fokusu wewnątrz `aria-hidden`, zablokowane powiększanie, wideo bez napisów, SVG bez nazwy, zagnieżdżone elementy interaktywne, brak linku pomijającego (skip link).
- **Słownik lokalny**: importujesz plik JSON `{"word":"definition"}` lub TSV (maks. 4 MB); przycisk 📖 na pasku zaznaczenia szuka najpierw tam, a potem otwiera słownik internetowy.
- **Synchronizacja ustawień** przez `storage.sync` przeglądarki (tylko ustawienia i reguły dla poszczególnych witryn; nie słownik, zrzuty ani nagrania). Wygrywa najnowsza zmiana.
- **Lokalne OCR** (osobne `claritas-chromium-ocr.zip` / `claritas-firefox-ocr.zip`, ~20 MB): dołączony Tesseract.js z danymi językowymi dla wszystkich 8 języków; strona `ocr.html` (przycisk w oknie podręcznym). Automatycznie zweryfikowano tylko w Chromium; Firefox i Safari: niezweryfikowano (Safari nie otrzymuje pakietu OCR).
