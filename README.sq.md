# Claritas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni: 1.10.2 · Përditësuar së fundi: 2026-11-22**

Zgjerim falas gjithëpërfshirës për qasshmërinë. Pa telemetri, pa rrjet, pa llogari: gjithçka mbetet në shfletuesin tuaj.

Nuk është mjet pajtueshmërie: përmirëson leximin për përdoruesin dhe nuk e bën një faqe interneti pajtueshme me WCAG.

## Çfarë bën
- **Korrigjim automatik i kontrastit (WCAG AA/AAA)**: mat kontrastin real mes tekstit dhe sfondit dhe rregullon vetëm tekstin e pamjaftueshëm, përfshirë fushat e çaktivizuara. Që nga 1.8.1 trajton edhe tekstin mbi imazhe sfondi (ngjyra mesatare e imazheve nga i njëjti origjinë ose nga URL-të data:, përndryshe një zgjedhje e kujdesshme e bardhë/e zezë plus një halo); ikonat e vogla nuk trajtohen si sfonde. Dritarja kërcyese (popup) (1.9): kërkim në të gjitha cilësimet (`/` ose Ctrl+K), veprime të shpejta (tema tjetër, lexim me zë, madhësia e tekstit), shirit skedash i fiksuar me lëvizje me shigjeta, skeda e fundit mbahet mend.
- **Modaliteti i thjeshtë** (popup): vetëm kontrast dhe madhësi, për persona që ngatërrohen nga shumë opsione; zgjedhja mbahet mend.
- **Tema me kontrast të lartë**, filtra ngjyrash, korrigjim dhe simulim i **verbërisë ndaj ngjyrave**, filtër i dritës blu, simulator i shikimit.
- **Teksti**: zmadhim i faqes, madhësia e tekstit, hapësirat, shkronjat (miqësore për disleksinë, Lexend, Atkinson Hyperlegible), rreshtim majtas.
- **Leximi**: vizore, maskë, zmadhues, modaliteti i leximit, lexim i shpejtë, lexim me zë (zëra lokalë), theksime me eksport.
- **Motorika dhe kontrolli**: objektiva të mëdhenj klikimi, klikim me ndalesë (dwell click), skanim me një çelës të vetëm, etiketa të numëruara, zhbllokim i ngjitjes.
- **Qetësia dhe qëndrueshmëria**: fsheh banerët dhe dritaret kërcyese, riorganizim (reflow), ngrin GIF-et, e mban fokusin të dukshëm.
- **Auditim WCAG 2.2** me monitorim të vazhdueshëm dhe kontrolle manuale.
- **Pamje ekrani lokale** (zona e dukshme, rajoni, e gjithë faqja, elementi) me shënime, mbulim automatik të të dhënave personale (edhe brenda frame-ve dhe shadow DOM) dhe një ZIP me PNG + përshkrim (.md).
- **Regjistrim lokal i ekranit** me mbivendosje të klikimeve dhe tasteve dhe një ditar veprimesh WebVTT.
- **Profile**, cilësime për çdo faqe, eksport/import JSON, politika për ndërmarrje (managed storage).
- **8 gjuhë**: English, Română, Français, Italiano, Español, Português, Deutsch, Magyar.

## Instalimi

Zgjidhni paketën që i përshtatet shfletuesit tuaj (në dosjen `dist/` ose në skedarët e publikimit):

| Paketa | Shfletuesit |
|---|---|
| `claritas-chromium.zip` | Chrome, Edge, Opera / Opera GX, Brave, Vivaldi, Arc, Dia, Comet, Yandex, Whale dhe çdo shfletues Chromium 88+ |
| `claritas-firefox.zip` | Firefox (desktop 115+ dhe Android 120+), LibreWolf, Zen, Floorp, Waterfox, Mullvad Browser |
| `claritas-safari-source.zip` | Safari macOS / iOS / iPadOS (kërkon një Mac me Xcode) |
| `claritas-firefox-legacy.zip` | Firefox 91–114 (ESR 91/102) — Shfletues më të vjetër (eksperimentale, Manifest V2; nuk është verifikuar në shfletues të vjetër realë) |
| `claritas-safari-legacy-source.zip` | Safari 14–15 (kërkon një Mac me Xcode) — Shfletues më të vjetër (eksperimentale, Manifest V2; nuk është verifikuar në shfletues të vjetër realë) |

Minimumet e deklaruara (88 / 115 / 120) **nuk janë testuar**; janë verifikuar vetëm në versionet aktuale të shfletuesve.

- **Familja Chromium**: zbërtheni arkivin, hapni faqen e zgjerimeve (`chrome://extensions`, `edge://extensions`, `opera://extensions`…), aktivizoni *Developer mode*, zgjidhni *Load unpacked* dhe përzgjidhni dosjen.
- **Firefox**: `about:debugging#/runtime/this-firefox` → *Load Temporary Add-on* → `manifest.json`. Për instalim të përhershëm, nënshkruajeni si shtesë të palistuar (unlisted) në addons.mozilla.org (ID `claritas@trom.tf`).
- **Safari**: në një Mac me Xcode ekzekutoni `./build-safari.sh` nga burimi i zbërthyer, pastaj aktivizojeni te Safari → Settings → Extensions.
- **Celular**: Firefox Android (nëpërmjet një koleksioni të personalizuar shtesash), Edge Android dhe Samsung Internet (nëpërmjet dyqaneve të tyre). Chrome, Brave dhe Opera në Android nuk pranojnë zgjerime.

## Shkurtore

`Alt+Shift+O` aktivizo/çaktivizo · `D` tema · `L` lexim me zë · `G` vizore · `Alt+Shift+P` menyja e pamjeve të ekranit · `Alt+Shift+H` etiketa të numëruara · `Alt+Shift+S` skanim. Ndryshojini te cilësimet e shkurtoreve të zgjerimeve të shfletuesit tuaj (popup-i ka një buton për këtë).

## Privatësia

Pa kërkesa rrjeti, pa telemetri, pa llogari. Pamjet e ekranit dhe regjistrimet krijohen dhe ruhen lokalisht në shfletuesin tuaj.

## Kufizime të njohura

- Safari dhe Samsung Internet nuk kanë politika për ndërmarrje (managed); Firefox Android nuk ka regjistrim ekrani.
- Safari iOS mund t'i presë pamjet e ekranit; përdorni kapjen e rajonit ose të elementit.

## Rezultate të matura

Matur në faqe reale (CI, Chrome for Testing, 20 faqe publike që ngarkohen njësoj pa zgjerimin): rregulli i pavarur axe-core për kontrastin e ngjyrave raportoi 292 elemente me dështim pa Claritas dhe 0 me të (11 nga 20 faqet nuk kishin asnjë që në fillim). Një ekzekutim më i hershëm mbi një grup paksa të ndryshëm faqesh (faqet ndryshojnë mes ekzekutimeve) la 11 dështime dhe një faqe u përkeqësua me një element të vetëm, prandaj «zero» nuk është e garantuar. Nuk është matur: teksti mbi imazhe ose gradientë, gjendjet hover/focus, përmbajtja e ngarkuar më vonë, faqet pas hyrjes me llogari. Ky nuk është provë pajtueshmërie.

[`tools/contrast_benchmark.py`](tools/contrast_benchmark.py) · [workflow](.github/workflows/benchmark.yml)

## Licenca

MIT — e drejta e autorit Alexandru-Ionuț Chiuță (Alexio).

## Mbështetje

Nëse Claritas ju ndihmon, mund ta mbështetni punën: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

Politika e privatësisë: [PRIVACY.md](PRIVACY.md)

Faqja e internetit: https://claritas.chiuta.ro

Instalimi: https://claritas.chiuta.ro/#instalare · `install/install.sh` · `install/install.ps1`

Statusi i verifikimit (v1.5.5): testuar automatikisht në CI në Chromium, Edge, Brave, Firefox (disa kanale), Safari 27.2 real në macOS, Safari 26.2 në iPhone/iPad Simulator, Chrome 113 dhe Firefox 162 në Android 14 (emulator). Verifikuar në CI në Linux për v1.7.0: Opera 140 (të 12 skedarët e testimit). Vivaldi (Linux) është verifikuar vetëm pjesërisht: lidhja automatike e korrigjimit funksionon, por Vivaldi nuk i ekspozon skedat e reja, prandaj një test me një skedë të vetme (`test/t21_single_page.py`) kontrollon skriptin e përmbajtjes, rregullat e auditimit, kontrastin dhe ndërfaqen e popup-it. Nuk janë verifikuar: Samsung Internet real, zgjerimi i aktivizuar brenda Safari/iOS real, Chrome me markë. Shkurtoret Alt+Shift+O/D/L/G mund të riemërtohen në shfletues; P/H/S/M janë të fiksuara. Butoni i përkufizimit hap dexonline.ro ose Wiktionary vetëm kur e klikoni.

## Module opsionale (v1.8)
Të gjitha janë të çaktivizuara si parazgjedhje (popup → «Më shumë» → «Module opsionale (v1.8)»). Gjithçka funksionon lokalisht; asgjë nuk dërgohet askund.
- **Inspektori i kontrastit** (Alt+Shift+I): drejtojeni kursorin ose fokusoni çdo tekst për të parë ngjyrat e tij reale, raportin, AA/AAA dhe një korrigjim të sugjeruar; klikoni për ta fiksuar.
- **Harta e rendit të Tab** (Alt+Shift+T): distinktivë të numëruar sipas rendit të Tab, emri i qasshëm dhe roli i çdo kontrolli, me probleme (pa emër, tabindex pozitiv, aria-hidden mbi një element të fokusueshëm, fokusi që kthehet pas).
- **Lista e leximit dhe shënimet** (Alt+Shift+B): ruan faqe, tekst të përzgjedhur dhe shënime në shfletues; eksport në Markdown/JSON, import JSON.
- **CSS-i juaj për çdo faqe** (Alt+Shift+U): ruhet lokalisht; `@import` dhe URL-të e jashtme hiqen; copëza fillestare (shirita statikë, lidhje të nënvizuara, hapësira më të gjera, fshehje banerësh).
- **Formulat** (Alt+Shift+Q): përshkrime të folura për MathML (thyesa, fuqi, rrënjë, shuma, shkronja greke; rumanisht dhe anglisht) dhe lexim me zë.
- **Udhëzuesi i zërit** (popup → Voice): rendit zërat për gjuhën tuaj, ata lokalë përpara atyre online, me një buton testimi.
- **IA në pajisje** (Alt+Shift+A, class B): pyetje për faqen dhe përshkrime të sugjeruara imazhesh nëpërmjet Prompt API të Chrome (Chrome 148+ me modelin lokal). Vetëm me pëlqimin tuaj; shënohet «e gjeneruar automatikisht». Nuk është testuar me model real.
- **Paketa opsionale**: `-axe` shton auditimin axe-core (MPL-2.0) dhe `-pdf` një lexues lokal PDF (pdf.js, Apache-2.0: përmbajtja, kërkimi, temat, lexim me zë, ruajtje .txt). Ndërtojini me `tools/fetch_vendor.sh` pastaj `python build.py`.
- **Verifikuar (Chromium, zgjerim real)**: `test/t15_v18.py`. Kontrollet e Firefox janë te `test/ff_selenium.py`. Konfirmuar në CI (12 nëntor 2026): Edge dhe Opera (Linux) me të njëjtin skedar, dhe kontrollet e Firefox te `test/ff_selenium.py` në Linux dhe Windows (stable, ESR, beta, nightly, developer edition); Firefox në macOS nuk u ekzekutua (kufi i GitHub). Të pambuluara: Safari, një model real në pajisje, shkarkimi i skedarit .md/.json.

## Module opsionale (v1.7)
Të gjitha janë të çaktivizuara si parazgjedhje (popup → «Më shumë» → «Module opsionale (v1.7)»). Nuk ka telemetri; butoni «Çfarë del nga shfletuesi?» lexon kodin e vetë zgjerimit dhe liston adresat dhe thirrjet e rrjetit që gjen.
- **Navigim i shpejtë**: Alt+Shift+J/K titulli tjetër/i mëparshëm, M/N pika orientuese (landmark) tjetër/e mëparshme, L listë e filtrueshme pikash orientuese, titujsh dhe lidhjesh, G ndriçim paragrafi (spotlight); fokus më i madh i dukshëm.
- **Kontroll me zë** (Alt+Shift+V): komanda si «titulli tjetër», «zmadho», «lexo», «ndihmë» (edhe ekuivalentet në rumanisht). Në Chrome audioja përpunohet nga shërbimi i të folurit i shfletuesit; Firefox nuk e ka.
- **Përmbledhje, tekst i thjeshtuar, fjalorth** (Alt+Shift+Y): përmbledhje me përzgjedhje statistikore fjalish (jo IA; përdor modelin lokal të Chrome vetëm nëse «IA lokale» është aktive dhe e disponueshme), thjeshtim që vetëm ndan fjalitë e gjata, fjalorth shkurtesash të përcaktuara në faqe plus fjalë të gjata (me fjalorin lokal nëse është importuar).
- **Përshkrime për imazhe pa alt**: nga titrimi, titulli (title), teksti i lidhjes ose emri i skedarit; shënohet «e gjeneruar automatikisht». Nuk e analizon imazhin.
- **Titra të drejtpërdrejtë** (Alt+Shift+C): vetëm të folurit e kapur nga mikrofoni, jo audioja që luhet në video ose në faqe.
- **Profile të reja**: të moshuar, dridhje/motorikë, fotosensibilitet, ADHD/përqendrim.
- **Rregulla për faqet**: eksport/import si JSON ose si listë domenesh për çaktivizim.
- **Raport auditimi**: HTML, CSV ose JSON me përputhje me WCAG 2.2 / EN 301 549, sugjerime korrigjimi dhe krahasim me një bazë të ruajtur.
- **Modaliteti CI**: `python tools/claritas_ci.py https://example.com --format all --max-errors 0` (kodi i daljes 1 mbi pragun). Mbulon vetëm rregullat automatike të Claritas.
- **Verifikuar (Chromium, zgjerim real)**: 36 kontrolle te `test/t14_v17.py` (navigim, listë, spotlight, analizues i komandave me zë, alt, përmbledhje/fjalorth, raporte, profile, import rregullash, paneli i privatësisë, pastrim gjatë çaktivizimit). **Të paverifikuara**: njohja e të folurit me të folur real (vetëm start/stop dhe analizuesi i komandave), titrat e drejtpërdrejtë me të folur real, modulet në Firefox/Safari.

[Siguria](SECURITY.md) · [Qeverisja](GOVERNANCE.md) · [Kontributi](CONTRIBUTING.md) · [Matja e kontrastit](tools/contrast_benchmark.py)

## Module opsionale (v1.6)
Të gjitha janë të çaktivizuara si parazgjedhje; aktivizojini në popup → «Module opsionale». Asgjë nuk dërgon të dhëna jashtë shfletuesit.
- **Pjesët e ligjëratës në Reader** (rumanisht dhe anglisht): emër ─, folje ╌, mbiemër ┈, ndajfolje ═ (stile të ndryshme nënvizimi, jo vetëm ngjyra). Heuristike, e përafërt.
- **Rregulla shtesë auditimi**: rol ARIA i pavlefshëm, referenca ARIA të prishura, fusha formulari pa etiketë, `main` që mungon/dyfishohet, element i fokusueshëm brenda `aria-hidden`, zmadhim i bllokuar, video pa titra, SVG pa emër, elemente interaktivë të ndërfutur, pa skip link.
- **Fjalor lokal**: importoni një skedar JSON `{"word":"definition"}` ose TSV (maks. 4 MB); butoni 📖 në shiritin e përzgjedhjes kërkon fillimisht aty, pastaj hap fjalorin online.
- **Sinkronizim cilësimesh** nëpërmjet `storage.sync` të shfletuesit (vetëm cilësimet dhe rregullat për faqet; jo fjalori, kapjet ose regjistrimet). Fiton ndryshimi më i fundit.
- **OCR lokal** (`claritas-chromium-ocr.zip` / `claritas-firefox-ocr.zip` të veçanta, ~20 MB): Tesseract.js i përfshirë me të dhëna gjuhësore për të 8 gjuhët; faqja `ocr.html` (buton në popup). Verifikuar automatikisht vetëm në Chromium; Firefox dhe Safari: të paverifikuara (Safari nuk e merr paketën OCR).
