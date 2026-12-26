# Claritas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · **Magyar**

**Verzió: 1.11.1 · Utolsó frissítés: 2026-12-26**

Ingyenes, mindent egyben tartalmazó akadálymentesítő bővítmény. Nincs telemetria, nincs fiók, nincs automatikus hálózati kérés: minden a böngészőjében marad. A bővítmény csak akkor küld saját kérést, ha megnyomja az „Új verzió keresése” gombot.

Nem megfelelőségi eszköz: javítja az olvasást a felhasználónak, de nem teszi WCAG-megfelelővé a webhelyet.

## Mit tud
- **Egyszerű mód** (popup): csak kontraszt és méret, azoknak, akiket sok opció elbizonytalanít; a választás megmarad.
- **Automatikus kontrasztjavítás (WCAG AA/AAA)**: méri a valódi szöveg/háttér kontrasztot, és csak a nem elégséges szöveget igazítja, a letiltott mezőket is. Az 1.8.1-től a háttérképen lévő szöveget is kezeli (az azonos eredetű vagy data: képek átlagszíne, egyébként óvatos fehér/fekete választás körvonallal); a kis ikonokat nem tekinti háttérnek. Popup (1.9): keresés minden beállításban (`/` vagy Ctrl+K), gyorsműveletek (következő téma, felolvasás, szövegméret), rögzített fülsáv nyílbillentyűs navigációval, az utolsó fül megjegyzése.
- **Nagy kontrasztú témák**, színszűrők, **színtévesztés** (korrekció és szimuláció), kékfényszűrő, látásszimulátor.
- **Szöveg**: nagyítás, méret, térközök, betűtípusok (diszlexiabarát, Lexend, Atkinson Hyperlegible), balra igazítás.
- **Olvasás**: vonalzó, maszk, nagyító, olvasó mód, gyorsolvasás, felolvasás (helyi hangok), exportálható kiemelések.
- **Mozgás és vezérlés**: nagy kattintási célpontok, rámutatásos kattintás, egykapcsolós pásztázás, számozott címkék, beillesztés feloldása.
- **Nyugalom és stabilitás**: elrejti a sávokat és felugró ablakokat, újratördelés, megállítja a GIF-eket, láthatóan tartja a fókuszt.
- **WCAG 2.2 ellenőrzés** folyamatos figyeléssel és kézi ellenőrzésekkel.
- **Helyi képernyőkép** (látható terület, terület, teljes oldal, elem) jegyzetekkel, a személyes adatok automatikus eltakarásával (keretekben és shadow DOM-ban is), valamint PNG + leírás (.md) ZIP-ben.
- **Helyi képernyőfelvétel** kattintásgyűrűkkel, megjelenített billentyűkkel és WebVTT műveletnaplóval.
- **Profilok**, oldalankénti beállítások, JSON exportálás/importálás, vállalati szabályzatok (managed storage).
- **Új verzió keresése** (gomb a felugró ablak alján): lekéri az `api.github.com` címről a Claritas verzióinak listáját, és jelzi, ha van újabb. Semmit sem tölt le és nem telepít.
- **8 nyelv**: English, Română, Français, Italiano, Español, Português, Deutsch, Magyar.

## Újdonságok az 1.11-ben

Alapértelmezés szerint minden ki van kapcsolva (felugró ablak → Továbbiak → „Új eszközök (v1.11)”; az útlevél a Profilok lapon található). Minden helyben fut.

- **Folytatás másik eszközön**: QR-kód az oldal címével és az olvasási pozícióval (szövegtöredékes hivatkozás). Kiszolgáló nélkül.
- **Javítások CSS-ként**: a Claritas által alkalmazott színjavítások exportálása stíluslapként a webhely fejlesztőjének.
- **Jelzés a webhely tulajdonosának**: szerkeszthető üzenet a talált problémákkal, példákkal, a webhely akadálymentesítési nyilatkozatával és a kapcsolattartási címmel. A bővítmény semmit sem küld el.
- **Olvasósáv**: a mutató alatti vagy fókuszban lévő szöveg nagy betűkkel, rögzített sávban.
- **Oldaljelző lámpa**: 0 és 100 közötti erőfeszítési pontszám az ikonon; igény szerint automatikus nyugodt mód a piros oldalakon.
- **Segítség az oldal típusa szerint**: az űrlapok, cikkek, táblázatok és videós oldalak más-más segítséget kapnak.
- **Javaslatok mozdulatok alapján**: ismételt nagyítás vagy újraolvasás után egy-egy javaslat; végleg kikapcsolhatók.
- **Hangtérkép**: rövid jelzések címsorokhoz, mezőkhöz és területekhez görgetéskor, valamint az oldal felolvasott összegzése.
- **Kontraszt a megjelenített képpontokból**: képek vagy videó feletti szöveghez, a látható terület helyi rögzítésén mérve.
- **Beállítás-útlevél**: egy rövid, begépelhető kód vagy QR-kód viszi át a beállításokat egy másik számítógépre; a vendég mód a böngésző újraindításakor visszaállítja a korábbi beállításokat.

A pontszám képlete: olvasási idő (percenként 2,5 pont, legfeljebb 25) + mozgás (végtelen animációnként 5, automatikus lejátszásonként 8, legfeljebb 25) + az ablak legalább 15%-át takaró rögzített elemek (egyenként 10, legfeljebb 20) + az elégtelen kontrasztú szövegek aránya × 80 (legfeljebb 20) + beágyazott keretek (egyenként 2, legfeljebb 10). Zöld 35 alatt, sárga 35–64, piros 65-től. Ez becslés, nem megfelelőségi mérőszám.

Korlátok: a szövegtöredékes hivatkozások a böngészőtől függenek; a képpontos ellenőrzés csak a látható területet fedi le, és a szöveg egy pillanatra villoghat; a vendég mód visszaállítja a beállításokat, de nem törli a közben készült kiemeléseket vagy jegyzeteket; az új eszközök egyikét sem teszteltük felhasználókkal vagy képernyőolvasókkal.

## Telepítés

Válassza a böngészőjének megfelelő csomagot (`dist/` mappa vagy a kiadás fájljai):

| Csomag | Böngészők |
|---|---|
| `claritas-chromium.zip` | Chrome, Edge, Opera / Opera GX, Brave, Vivaldi, Arc, Dia, Comet, Yandex, Whale és minden Chromium 88+ böngésző |
| `claritas-firefox.zip` | Firefox (asztali 115+ és Android 120+), LibreWolf, Zen, Floorp, Waterfox, Mullvad Browser |
| `claritas-safari-source.zip` | Safari macOS / iOS / iPadOS (Xcode-dal rendelkező Mac szükséges) |
| `claritas-firefox-legacy.zip` | Firefox 91–114 (ESR 91/102) — Régebbi böngészők (kísérleti, Manifest V2; valódi régi böngészőkön nem ellenőrzött) |
| `claritas-safari-legacy-source.zip` | Safari 14–15 (Xcode-dal rendelkező Mac szükséges) — Régebbi böngészők (kísérleti, Manifest V2; valódi régi böngészőkön nem ellenőrzött) |

A megadott minimális verziók (88 / 115 / 120) **nincsenek tesztelve**; csak a jelenlegi verziókon ellenőrizve.

- **Chromium család**: csomagolja ki, nyissa meg a bővítmények oldalát (`chrome://extensions`, `edge://extensions`, `opera://extensions`…), kapcsolja be a *Fejlesztői módot*, válassza a *Kicsomagolt bővítmény betöltése* lehetőséget, és jelölje ki a mappát.
- **Firefox**: `about:debugging#/runtime/this-firefox` → *Ideiglenes kiegészítő betöltése* → `manifest.json`. Végleges telepítéshez írja alá nem listázott kiegészítőként az addons.mozilla.org oldalon (azonosító: `claritas@trom.tf`).
- **Safari**: Xcode-dal rendelkező Macen futtassa a `./build-safari.sh` parancsot a kicsomagolt forrásból, majd kapcsolja be a Safari → Beállítások → Bővítmények alatt.
- **Mobil**: Firefox Android (egyéni kiegészítőgyűjteményen át), Edge Android és Samsung Internet (a saját áruházukon át). A Chrome, a Brave és az Opera Androidon nem fogad bővítményeket.

## Billentyűparancsok

`Alt+Shift+O` be/ki · `D` téma · `L` felolvasás · `G` vonalzó · `Alt+Shift+P` rögzítési menü · `Alt+Shift+H` számozott címkék · `Alt+Shift+S` pásztázás. A böngésző bővítmény-billentyűparancs beállításaiban módosíthatók (a felugró ablakban gomb is van hozzá).

## Adatvédelem

Nincsenek automatikus hálózati kérések, nincs telemetria, nincs fiók. A képernyőképek és felvételek helyben, a böngészőben készülnek és mentődnek. A felugró ablak alján lévő „Új verzió keresése” gomb csak megnyomásakor keresi fel az `api.github.com` címet; a GitHub ekkor látja az Ön IP-címét.

## Ismert korlátok

- A Safari és a Samsung Internet nem támogat vállalati (managed) szabályzatokat; a Firefox Androidon nincs képernyőfelvétel.
- A Safari iOS levághatja a képernyőképeket; használja a terület- vagy elemrögzítést.
- Automatikusan tesztelve a CI-ben a Chromium-család jelenlegi böngészőin és Firefoxon; a Safari és a többi böngésző esetében lásd a CI-munkafolyamatban, mi fut és mi nem. Képernyőolvasókkal nem tesztelve.
- A verzióellenőrzés Node-ban és Chromiumban, szimulált GitHub-válaszokkal tesztelt; Firefoxban és Safariban nem tesztelt.

## Mért eredmények

Valódi oldalakon mérve (CI, Chrome for Testing, 20 nyilvános oldal, amely a bővítmény nélkül is ugyanúgy töltődik be): az axe-core független kontrasztszabálya a Claritas nélkül 292 hibás elemet jelzett, a Claritasszal 0-t (a 20 oldalból 11-en eleve nem volt egy sem). Egy korábbi, kissé eltérő oldalkészleten futtatott mérés (az oldalak futásról futásra változnak) 11 hibát hagyott, és egy oldal egyetlen elemmel rosszabb lett, ezért a „nulla” nem garantált. Nem mértük: képek vagy színátmenetek feletti szöveget, hover- és fókuszállapotokat, később betöltődő tartalmat, bejelentkezés mögötti oldalakat. Ez nem megfelelőségi igazolás.

[`tools/contrast_benchmark.py`](tools/contrast_benchmark.py) · [workflow](.github/workflows/benchmark.yml)

## Licenc

Apache-2.0 — szerzői jog: Alexandru-Ionuț Chiuță (Alexio).

## Támogatás

Ha a Claritas segít Önnek, támogathatja a munkát: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

Adatvédelmi irányelvek: [PRIVACY.md](PRIVACY.hu.md)

Weboldal: https://claritas.chiuta.ro

Install: https://claritas.chiuta.ro/#instalare · `install/install.sh` · `install/install.ps1`

Ellenőrzési állapot (v1.6.0): automatikusan tesztelve CI-ben: Chromium, Edge, Brave, Firefox (több csatorna), valódi Safari 27.2 macOS-en, Safari 26.2 iPhone/iPad szimulátorban, Chrome 113 és Firefox 162 Android 14-en (emulátor). CI-ben Linuxon ellenőrizve a v1.7.0-hoz: Opera 140 (mind a 12 tesztfájl). Nem ellenőrzött: Vivaldi (elindul, de az automatikus hibakeresési kapcsolat időtúllépéssel jár), valódi Samsung Internet, a valódi Safari/iOS-ben aktivált bővítmény, márkás Chrome. Az Alt+Shift+O/D/L/G a böngészőben átállítható; a P/H/S/M rögzített. A definíció gomb csak kattintásra nyitja meg a dexonline.ro-t vagy a Wiktionaryt.

## Opcionális modulok (v1.8)
Alapértelmezetten mind ki van kapcsolva (felugró ablak → „Több” → „Opcionális modulok (v1.8)”). Minden helyben fut; semmi sem kerül máshová.
- **Kontrasztvizsgáló** (Alt+Shift+I): mutass egy szövegre vagy fókuszáld, és látod a valódi színeket, az arányt, az AA/AAA-t és egy javasolt javítást; kattintással rögzíthető.
- **Tabulátorsorrend-térkép** (Alt+Shift+T): számozott jelvények tabulátorsorrendben, minden vezérlő elérhető neve és szerepe, a hibákkal (név nélkül, pozitív tabindex, aria-hidden fókuszálható elemen, visszaugrások).
- **Olvasólista és jegyzetek** (Alt+Shift+B): oldalakat, kijelölt szöveget és jegyzeteket ment a böngészőben; exportálás Markdown/JSON, importálás JSON.
- **Saját CSS oldalanként** (Alt+Shift+U): helyben tárolva; az `@import` és a külső URL-ek törlődnek; kezdő minták (nem rögzített sávok, aláhúzott hivatkozások, térköz, szalagok elrejtése).
- **Képletek** (Alt+Shift+Q): felolvasott leírás MathML-hez (törtek, hatványok, gyökök, összegek, görög betűk; román és angol) és felolvasás.
- **Hangválasztó** (felugró ablak → Hang): rangsorolja a hangokat a nyelvedhez, a helyiek az online előtt, meghallgatás gombbal.
- **Helyi MI** (Alt+Shift+A, B osztály): kérdések az oldalról és javasolt képleírások a Chrome Prompt API-ján át (Chrome 148+ helyi modellel). Csak a beleegyezéseddel; „automatikusan generált” jelöléssel. Valódi modellel nem tesztelve.
- **Opcionális csomagok**: az `-axe` az axe-core vizsgálatot (MPL-2.0), a `-pdf` helyi PDF-olvasót (pdf.js, Apache-2.0: tartalom, keresés, témák, felolvasás, .txt mentés) ad. Építés: `tools/fetch_vendor.sh`, majd `python build.py`.
- **Ellenőrizve (Chromium, valódi bővítmény)**: `test/t15_v18.py`. A Firefox-ellenőrzések a `test/ff_selenium.py` fájlban vannak. CI-ben megerősítve (2026. 11. 12.): Edge és Opera (Linux) ugyanazzal a fájllal, valamint a `test/ff_selenium.py` Firefox-ellenőrzései Linuxon és Windowson (stabil, ESR, béta, nightly, developer edition); a macOS-es Firefox nem futott le (GitHub-korlát). Nem lefedett: Safari, valódi helyi modell, a .md/.json fájlok letöltése.

## Választható modulok (v1.7)
Alapértelmezetten mind ki van kapcsolva (popup → „Továbbiak” → „Opcionális modulok (v1.7)”). Nincs telemetria; a „Mi hagyja el a böngészőt?” gomb beolvassa a bővítmény kódját, és listázza a talált címeket és hálózati hívásokat.
- **Gyors navigáció**: Alt+Shift+J/K következő/előző címsor, M/N következő/előző tájékozódási pont, L szűrhető lista pontokból, címsorokból és linkekből, G bekezdés-reflektor; nagyobb, látható fókusz.
- **Hangvezérlés** (Alt+Shift+V): parancsok, pl. „next heading”, „zoom in”, „read”, „help”. Chrome-ban a hangot a böngésző beszédfelismerő szolgáltatása dolgozza fel; a Firefox nem támogatja.
- **Összefoglaló, egyszerűsített szöveg, szójegyzék** (Alt+Shift+Y): összefoglaló statisztikai mondatkiválasztással (nem MI; a Chrome helyi modelljét csak akkor használja, ha a „Helyi MI” be van kapcsolva és elérhető), az egyszerűsítés csak a hosszú mondatokat bontja, szójegyzék az oldalon definiált rövidítésekből és hosszú szavakból (az importált helyi szótárral).
- **Leírások alt nélküli képekhez**: felirat, cím, link szövege vagy fájlnév alapján; „automatikusan generált” jelöléssel. A képet nem elemzi.
- **Élő feliratok** (Alt+Shift+C): csak a mikrofon által rögzített beszéd, nem a videók vagy az oldal hangja.
- **Új profilok**: idősek, remegés/mozgás, fényérzékenység, ADHD/koncentráció.
- **Webhelyszabályok**: export/import JSON-ként vagy kikapcsolandó domainek listájaként.
- **Audit-jelentés**: HTML, CSV vagy JSON WCAG 2.2 / EN 301 549 megfeleltetéssel, javítási javaslatokkal és mentett referenciával való összevetéssel.
- **CI mód**: `python tools/claritas_ci.py https://example.com --format all --max-errors 0` (1-es kilépési kód a küszöb túllépésekor). Csak a Claritas automatikus szabályait fedi le.
- **Ellenőrizve (Chromium, valódi bővítmény)**: 36 ellenőrzés a `test/t14_v17.py` fájlban. **Nem ellenőrzött**: beszédfelismerés valódi beszéddel (csak indítás/leállítás és a parancsértelmező), élő feliratok valódi beszéddel, a modulok Firefoxban/Safariban.

[Security](SECURITY.md) · [Governance](GOVERNANCE.md) · [Contributing](CONTRIBUTING.md) · [Contrast benchmark](tools/contrast_benchmark.py)

## Választható modulok (v1.6)
Mind alapból ki van kapcsolva (felugró ablak → „Választható modulok”); semmi sem hagyja el a böngészőt. Szófajok az Olvasóban (román/angol, heurisztikus), kiegészítő ellenőrzési szabályok (ARIA, űrlapok, main, nagyítás, feliratok), helyi szótár (saját JSON/TSV, max. 4 MB), a beállítások szinkronizálása a böngésző `storage.sync` tárolójával (szótár és felvételek nélkül) és helyi OCR a külön `claritas-*-ocr.zip` csomagban (~20 MB; automatikusan csak Chromiumban ellenőrizve, Firefox/Safari nem ellenőrzött).
