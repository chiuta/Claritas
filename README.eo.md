# Claritas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio: 1.10.2 · Laste ĝisdatigita: 2026-11-22**

Senpaga ĉio-en-unu etendaĵo por alirebleco. Sen telemetrio, sen reto, sen kontoj: ĉio restas en via foliumilo.

Ne estas konformeca ilo: ĝi plibonigas la legadon por la uzanto kaj ne igas retejon konforma al WCAG.

## Kion ĝi faras
- **Aŭtomata korekto de kontrasto (WCAG AA/AAA)**: mezuras la veran kontraston inter teksto kaj fono kaj alĝustigas nur nesufiĉan tekston, inkluzive de malŝaltitaj kampoj. Ekde 1.8.1 ĝi traktas ankaŭ tekston super fonaj bildoj (averaĝa koloro de bildoj el la sama origino aŭ de data: URL-oj, alie singarda elekto blanka/nigra plus aŭreolo); malgrandaj piktogramoj ne estas traktataj kiel fonoj. Ŝprucfenestro (popup) (1.9): serĉo tra ĉiuj agordoj (`/` aŭ Ctrl+K), rapidaj agoj (sekva etoso, voĉlegado, teksta grando), algluita langetostrio kun sago-klavara navigado, la lasta langeto estas memorata.
- **Simpla reĝimo** (popup): nur kontrasto kaj grando, por homoj superŝutitaj de multaj opcioj; la elekto estas memorata.
- **Etosoj de alta kontrasto**, kolorfiltriloj, korekto kaj simulado de **kolorblindeco**, filtrilo de blua lumo, vidsimulilo.
- **Teksto**: paĝa zomo, teksta grando, interspacoj, tiparoj (taŭgaj por disleksio, Lexend, Atkinson Hyperlegible), maldekstra aliniigo.
- **Legado**: liniilo, masko, lupeo, legreĝimo, rapidlegado, voĉlegado (lokaj voĉoj), emfazoj kun eksporto.
- **Motoro kaj regado**: grandaj klakceloj, restada klako (dwell click), unuŝaltila skanado, numeritaj etikedoj, malblokado de algluado.
- **Trankvilo kaj stabileco**: kaŝas anoncbanderolojn kaj ŝprucfenestrojn, reordigo (reflow), frostigas GIF-ojn, konservas la fokuson videbla.
- **WCAG 2.2-revizio** kun kontinua monitorado kaj manaj kontroloj.
- **Loka ekrankopio** (videbla areo, regiono, tuta paĝo, elemento) kun komentarioj, aŭtomata kovrado de personaj datumoj (ankaŭ ene de kadroj kaj shadow DOM) kaj ZIP kun PNG + priskribo (.md).
- **Loka ekranregistrado** kun surmeto de klakoj kaj klavoj kaj WebVTT-protokolo de agoj.
- **Profiloj**, agordoj laŭ retejo, JSON-eksporto/importo, entreprenaj politikoj (managed storage).
- **8 lingvoj**: English, Română, Français, Italiano, Español, Português, Deutsch, Magyar.

## Instalado

Elektu la pakaĵon kiu taŭgas por via foliumilo (en la dosierujo `dist/` aŭ inter la eldonaj dosieroj):

| Pakaĵo | Foliumiloj |
|---|---|
| `claritas-chromium.zip` | Chrome, Edge, Opera / Opera GX, Brave, Vivaldi, Arc, Dia, Comet, Yandex, Whale kaj ĉiu Chromium 88+ foliumilo |
| `claritas-firefox.zip` | Firefox (labortabla 115+ kaj Android 120+), LibreWolf, Zen, Floorp, Waterfox, Mullvad Browser |
| `claritas-safari-source.zip` | Safari macOS / iOS / iPadOS (bezonas Mac-on kun Xcode) |
| `claritas-firefox-legacy.zip` | Firefox 91–114 (ESR 91/102) — Pli malnovaj foliumiloj (eksperimenta, Manifest V2; ne kontrolita en veraj malnovaj foliumiloj) |
| `claritas-safari-legacy-source.zip` | Safari 14–15 (bezonas Mac-on kun Xcode) — Pli malnovaj foliumiloj (eksperimenta, Manifest V2; ne kontrolita en veraj malnovaj foliumiloj) |

La deklaritaj minimumoj (88 / 115 / 120) **ne estas testitaj**; kontrolita nur en aktualaj versioj de foliumiloj.

- **Chromium-familio**: malpakigu, malfermu la paĝon de etendaĵoj (`chrome://extensions`, `edge://extensions`, `opera://extensions`…), ŝaltu *Developer mode*, elektu *Load unpacked* kaj elektu la dosierujon.
- **Firefox**: `about:debugging#/runtime/this-firefox` → *Load Temporary Add-on* → `manifest.json`. Por daŭra instalo, subskribu ĝin kiel nelistigitan (unlisted) kromaĵon ĉe addons.mozilla.org (ID `claritas@trom.tf`).
- **Safari**: en Mac kun Xcode lanĉu `./build-safari.sh` el la malpakigita fontkodo, poste ŝaltu ĝin en Safari → Settings → Extensions.
- **Poŝaparatoj**: Firefox Android (per propra kolekto de kromaĵoj), Edge Android kaj Samsung Internet (per iliaj vendejoj). Chrome, Brave kaj Opera en Android ne akceptas etendaĵojn.

## Fulmoklavoj

`Alt+Shift+O` ŝalti/malŝalti · `D` etoso · `L` voĉlegado · `G` liniilo · `Alt+Shift+P` menuo de ekrankopioj · `Alt+Shift+H` numeritaj etikedoj · `Alt+Shift+S` skanado. Ŝanĝu ilin en la agordoj de etendaĵaj fulmoklavoj de via foliumilo (la popup havas butonon por tio).

## Privateco

Neniuj retpetoj, neniu telemetrio, neniuj kontoj. Ekrankopioj kaj registraĵoj estas kreataj kaj konservataj loke en via foliumilo.

## Konataj limoj

- Safari kaj Samsung Internet ne havas entreprenajn (managed) politikojn; Firefox Android ne havas ekranregistradon.
- Safari iOS povas detranĉi ekrankopiojn; uzu region- aŭ elementkaptadon.

## Mezuritaj rezultoj

Mezurita sur realaj paĝoj (CI, Chrome for Testing, 20 publikaj paĝoj kiuj ŝargiĝas same sen la etendaĵo): la sendependa axe-core regulo pri kolorkontrasto raportis 292 malsukcesajn elementojn sen Claritas kaj 0 kun ĝi (11 el la 20 paĝoj havis neniun jam komence). Pli frua ekzekuto sur iomete malsama aro de paĝoj (paĝoj ŝanĝiĝas inter ekzekutoj) restigis 11 malsukcesojn kaj unu paĝo plimalboniĝis je unu sola elemento, do „nulo“ ne estas garantiita. Ne mezurita: teksto super bildoj aŭ gradientoj, hover/focus-statoj, poste ŝargita enhavo, paĝoj malantaŭ ensaluto. Ĉi tio ne estas pruvo de konformeco.

[`tools/contrast_benchmark.py`](tools/contrast_benchmark.py) · [workflow](.github/workflows/benchmark.yml)

## Licenco

MIT — kopirajto Alexandru-Ionuț Chiuță (Alexio).

## Subteno

Se Claritas helpas vin, vi povas subteni la laboron: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

Privateca politiko: [PRIVACY.md](PRIVACY.md)

Retejo: https://claritas.chiuta.ro

Instalo: https://claritas.chiuta.ro/#instalare · `install/install.sh` · `install/install.ps1`

Stato de kontrolo (v1.5.5): aŭtomate testita en CI en Chromium, Edge, Brave, Firefox (pluraj kanaloj), reala Safari 27.2 en macOS, Safari 26.2 en iPhone/iPad Simulator, Chrome 113 kaj Firefox 162 en Android 14 (imitilo). Kontrolita en CI en Linukso por v1.7.0: Opera 140 (ĉiuj 12 testdosieroj). Vivaldi (Linukso) estas kontrolita nur parte: la aŭtomata erarserĉa konekto funkcias, sed Vivaldi ne eksponas novajn langetojn, do unulangeta testo (`test/t21_single_page.py`) kontrolas la enhavan skripton, la reviziajn regulojn, la kontraston kaj la popup-an interfacon. Ne kontrolitaj: reala Samsung Internet, la etendaĵo aktivigita ene de reala Safari/iOS, markita Chrome. La fulmoklavoj Alt+Shift+O/D/L/G povas esti realtribuitaj en la foliumilo; P/H/S/M estas fiksaj. La difina butono malfermas dexonline.ro aŭ Wiktionary nur kiam vi klakas ĝin.

## Elekteblaj moduloj (v1.8)
Ĉiuj estas malŝaltitaj implicite (popup → „Pli“ → „Elekteblaj moduloj (v1.8)“). Ĉio funkcias loke; nenio estas sendata ien.
- **Kontrasta inspektilo** (Alt+Shift+I): celu aŭ fokusu ajnan tekston por vidi ĝiajn realajn kolorojn, rilatumon, AA/AAA kaj proponitan korekton; klaku por alpingli.
- **Mapo de Tab-ordo** (Alt+Shift+T): numeritaj insignoj laŭ Tab-ordo, alirebla nomo kaj rolo de ĉiu regilo, kun problemoj (sen nomo, pozitiva tabindex, aria-hidden sur fokusebla elemento, fokuso saltanta reen).
- **Legolisto kaj notoj** (Alt+Shift+B): konservas paĝojn, elektitan tekston kaj notojn en la foliumilo; eksporto al Markdown/JSON, importo de JSON.
- **Via propra CSS laŭ retejo** (Alt+Shift+U): konservata loke; `@import` kaj eksteraj URL-oj estas forigitaj; komencaj fragmentoj (senmovaj strioj, substrekitaj ligiloj, pli larĝaj interspacoj, kaŝado de anoncbanderoloj).
- **Formuloj** (Alt+Shift+Q): parolitaj priskriboj por MathML (frakcioj, potencoj, radikoj, sumoj, grekaj literoj; rumane kaj angle) kaj voĉlegado.
- **Voĉgvidilo** (popup → Voice): vicigas la voĉojn por via lingvo, lokaj antaŭ enretaj, kun testbutono.
- **AI en la aparato** (Alt+Shift+A, class B): demandoj pri la paĝo kaj proponitaj bildpriskriboj per la Prompt API de Chrome (Chrome 148+ kun la loka modelo). Nur kun via konsento; markita „aŭtomate generita“. Ne testita per reala modelo.
- **Elekteblaj pakaĵoj**: `-axe` aldonas la axe-core-revizion (MPL-2.0) kaj `-pdf` lokan PDF-legilon (pdf.js, Apache-2.0: enhavo, serĉo, etosoj, voĉlegado, konservo .txt). Konstruu ilin per `tools/fetch_vendor.sh` poste `python build.py`.
- **Kontrolita (Chromium, reala etendaĵo)**: `test/t15_v18.py`. La Firefox-kontroloj estas en `test/ff_selenium.py`. Konfirmita en CI (12 nov. 2026): Edge kaj Opera (Linukso) kun la sama dosiero, kaj la Firefox-kontroloj en `test/ff_selenium.py` en Linukso kaj Windows (stable, ESR, beta, nightly, developer edition); Firefox en macOS ne ruliĝis (limo de GitHub). Ne kovrita: Safari, reala modelo en la aparato, elŝuto de la dosiero .md/.json.

## Elekteblaj moduloj (v1.7)
Ĉiuj estas malŝaltitaj implicite (popup → „Pli“ → „Elekteblaj moduloj (v1.7)“). Ne ekzistas telemetrio; la butono „Kio forlasas la foliumilon?“ legas la propran kodon de la etendaĵo kaj listigas la adresojn kaj retvokojn kiujn ĝi trovas.
- **Rapida navigado**: Alt+Shift+J/K sekva/antaŭa titolo, M/N sekva/antaŭa orientilo (landmark), L filtrebla listo de orientiloj, titoloj kaj ligiloj, G paragrafa reflektoro (spotlight); pli granda videbla fokuso.
- **Voĉa regado** (Alt+Shift+V): komandoj kiel „sekva titolo“, „zomi“, „legi“, „helpo“ (ankaŭ rumanaj ekvivalentoj). En Chrome la sonon prilaboras la parolservo de la foliumilo; Firefox ne havas ĝin.
- **Resumo, simpligita teksto, glosaro** (Alt+Shift+Y): resumo per statistika elekto de frazoj (ne AI; uzas la lokan modelon de Chrome nur se „Loka AI“ estas ŝaltita kaj disponebla), simpligo kiu nur dividas longajn frazojn, glosaro de mallongigoj difinitaj en la paĝo plus longaj vortoj (kun la loka vortaro se importita).
- **Priskriboj por bildoj sen alt**: el bildlegendo, titolo (title), ligila teksto aŭ dosiernomo; markitaj „aŭtomate generitaj“. Ĝi ne analizas la bildon.
- **Vivaj subtekstoj** (Alt+Shift+C): nur parolo kaptita de la mikrofono, ne sono ludata en filmetoj aŭ la paĝo.
- **Novaj profiloj**: maljunuloj, tremo/motoro, fotosentemo, ADHD/fokuso.
- **Retejaj reguloj**: eksporto/importo kiel JSON aŭ listo de domajnoj por malŝalti.
- **Reviza raporto**: HTML, CSV aŭ JSON kun mapado al WCAG 2.2 / EN 301 549, korektaj sugestoj kaj komparo kun konservita bazlinio.
- **CI-reĝimo**: `python tools/claritas_ci.py https://example.com --format all --max-errors 0` (elira kodo 1 super la sojlo). Kovras nur la aŭtomatajn regulojn de Claritas.
- **Kontrolita (Chromium, reala etendaĵo)**: 36 kontroloj en `test/t14_v17.py` (navigado, listo, spotlight, analizilo de voĉkomandoj, alt, resumo/glosaro, raportoj, profiloj, regula importo, privateca panelo, purigo dum malŝalto). **Ne kontrolita**: parolrekono per reala parolo (nur start/stop kaj la komanda analizilo), vivaj subtekstoj per reala parolo, la moduloj en Firefox/Safari.

[Sekureco](SECURITY.md) · [Regado](GOVERNANCE.md) · [Kontribuado](CONTRIBUTING.md) · [Kontrasta komparnormo](tools/contrast_benchmark.py)

## Elekteblaj moduloj (v1.6)
Ĉiuj estas malŝaltitaj implicite; ŝaltu ilin en popup → „Elekteblaj moduloj“. Nenio sendas datumojn ekster la foliumilon.
- **Vortospecoj en Reader** (rumane kaj angle): substantivo ─, verbo ╌, adjektivo ┈, adverbo ═ (diversaj substrekaj stiloj, ne nur koloro). Heŭristika, proksimuma.
- **Pliaj reviz-reguloj**: nevalida ARIA-rolo, rompitaj ARIA-referencoj, formularaj kampoj sen etikedo, mankanta/duobla `main`, fokusebla elemento ene de `aria-hidden`, blokita zomo, video sen subtekstoj, SVG sen nomo, nestitaj interagaj elementoj, neniu skip link.
- **Loka vortaro**: vi importas JSON-dosieron `{"word":"definition"}` aŭ TSV-dosieron (maks. 4 MB); la butono 📖 sur la elekta strio serĉas unue tie, poste malfermas la enretan vortaron.
- **Sinkronigo de agordoj** per la `storage.sync` de la foliumilo (nur agordoj kaj retejaj reguloj; ne la vortaro, kaptaĵoj aŭ registraĵoj). La plej lastatempa ŝanĝo venkas.
- **Loka OCR** (aparta `claritas-chromium-ocr.zip` / `claritas-firefox-ocr.zip`, ~20 MB): kunigita Tesseract.js kun lingvaj datumoj por ĉiuj 8 lingvoj; paĝo `ocr.html` (butono en la popup). Aŭtomate kontrolita nur en Chromium; Firefox kaj Safari: ne kontrolitaj (Safari ne ricevas la OCR-pakaĵon).
