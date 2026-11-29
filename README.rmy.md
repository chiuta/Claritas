# Claritas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia: 1.10.2 · Ultimo aktualizarimos: 22 noiembrie 2026**

Bi-lovengi extensia sa-ande-jekh vash accesibilitate. Bi telemetria, bi rețeaua, bi konturia: sa ašel ando browseri tiro.

Na si instrumento vash conformitate: lel mištes o citipen vash o userosko, ama na kerel jekh sajto conform e WCAG.

## So kerel
- **Automatiko rromaripe le kontrastosko (WCAG AA/AAA)**: măsurisarel o čačuno kontrasto maškar o lil taj o fundalo taj kerel mištes numai o lil savo naj kafi, vi ande o câmpuri dezactivate. Dži ki versia 1.8.1 kerel buti vi le lilesa opral imaginenge fundale (mediyo kolori le imaginengo katar o ista origine vaj katar URL-urile data:, aver alegel andar lašo jekh bardalo/kalo taj jekh halo); le cikne ikoane na si lime sar fundalo. Popup (1.9): rodipe ande sa le setări (`/` vaj Ctrl+K), lokhe akțiuni (aver temă, genarel zuralo, bariimos le lilesko), tab-bar lipitó e navigațiasa le tastenca-săgeți, o ultimo tab si ravdino.
- **Simplo modo** (popup): numai kontrasto taj bariimos, vash e manuša save si pherdine le but opțiuninenca; o alegeri si ravdino.
- **Teme le zuralo kontrastosa**, filtre le kolorengere, **koreção taj simulație vash o daltonismo**, filtro le albastre luminako, simulatoro le dikhibnaskoro.
- **Lil**: zoom le pagenako, bariimos le lilesko, spații, fonturi (lokhe vash e disleksia, Lexend, Atkinson Hyperlegible), alinierea ki goni stangă.
- **Genaripe**: linia, masca, lupa, modo le genaripnaskoro, lokho genaripe, genaripe zuralo (locale glasuri), evidențieri exportibile.
- **Motorika taj kontrolo**: bare ținte vash o klik, dwell click (klik pa așteptare), skanarea jekhe butonosa, etichete numerotate, deblocarea le lipirismo.
- **Pasuyipe taj stabilitate**: garavel e bannere taj le pop-upuri, reflow, ačharel le GIF-urile, ikerel o fokus dikhlo.
- **Audito WCAG 2.2** e permanentone monitorizarisa taj e manualone kontrolencar.
- **Lokalo screenshot** (dikhli zona, regiunea, sa e pagina, elementos) e adnotăriencar, automatiko garavipe le personalone datenengo (vi andar le frame-uri taj shadow DOM) taj jekh ZIP e PNG + descriere (.md).
- **Lokalo ekranosko înregistrare** e overlay-osa le klikenge taj le tastenge taj jekh jurnalo le akțiunengo ande WebVTT.
- **Profile**, setări pe sajto, export/import JSON, enterprise politici (managed storage).
- **8 limbi**: English, Română, Français, Italiano, Español, Português, Deutsch, Magyar.

## Instalarimos

Alege o pachetos savo si lošano tire browerosa (ando dosar `dist/` vaj ande release assets):

| Pachetos | Browere |
|---|---|
| `claritas-chromium.zip` | Chrome, Edge, Opera / Opera GX, Brave, Vivaldi, Arc, Dia, Comet, Yandex, Whale taj sa browerosa Chromium 88+ |
| `claritas-firefox.zip` | Firefox (desktop 115+ taj Android 120+), LibreWolf, Zen, Floorp, Waterfox, Mullvad Browser |
| `claritas-safari-source.zip` | Safari macOS / iOS / iPadOS (trebul Mac e Xcode-sa) |
| `claritas-firefox-legacy.zip` | Firefox 91–114 (ESR 91/102) — Phurane browere (experimentalo, Manifest V2; na si verificime pe čače phurane browere) |
| `claritas-safari-legacy-source.zip` | Safari 14–15 (trebul Mac e Xcode-sa) — Phurane browere (experimentalo, Manifest V2; na si verificime pe čače phurane browere) |

E declarime minime (88 / 115 / 120) **na si testime**; si verificime numai pe e akanutne versii le browerengere.

- **Familia Chromium**: dezarhivisar, putar e pagina le extensiengi (`chrome://extensions`, `edge://extensions`, `opera://extensions`…), aktivisar *Developer mode*, alege *Load unpacked* taj alege o dosar.
- **Firefox**: `about:debugging#/runtime/this-firefox` → *Load Temporary Add-on* → `manifest.json`. Vash permanento instalarimos, semnisar les sar unlisted add-on pe addons.mozilla.org (ID `claritas@trom.tf`).
- **Safari**: pe Mac e Xcode-sa kerdar `./build-safari.sh` andar o dezarhivime sursa, pale aktivisar les ando Safari → Settings → Extensions.
- **Mobilo**: Firefox Android (prin jekh colecția personalizata le add-onengi), Edge Android taj Samsung Internet (prin lenge magazine). Chrome, Brave taj Opera pe Android na lel extensii.

## Scurtături

`Alt+Shift+O` aktiv/inaktiv · `D` temă · `L` genaripe zuralo · `G` linia · `Alt+Shift+P` meniu screenshot · `Alt+Shift+H` etichete numerotate · `Alt+Shift+S` skanarea. Bišaren len ande setările le scurtăturenge le extensiengere ando browseri tiro (o popup si les jekh buton vash kado).

## Privatitate

Bi rețeaua, bi telemetria, bi konturia. E screenshot-urile taj e înregistrările si kerde taj ravdine lokalo ando browseri tiro.

## Cunoscute limite

- Safari taj Samsung Internet naj enterprise (managed) politici; Firefox Android naj ekranosko înregistrare.
- Safari iOS šaj rromarel e screenshot-urile; use e captura pe regiune vaj pe element.

## Măsurime rezultate

Măsurime pe čače pagine (CI, Chrome for Testing, 20 publice pagine save ladzol sa-jekh bi e extensia): e independenta regula axe-core vash o kontrasto le kolorengo sikadyas 292 elemente e greșele bi Claritas taj 0 lesa (11 andar le 20 pagine naj len ni jekh katar o začetko). Jekh maj purano rulaj pe jekh cikno aver set pagine (e pagine bišalon maškar e rulaje) mukhlas 11 greșele taj jekh pagina maj bilačhi e jekhe elementosa, kadya „zero” na si garantime. Na si măsurime: lil opral imagini vaj gradiente, hover/focus stări, conținut ladime maj tardu, pagine pala login. Kado na si dovada vash conformitate.

[`tools/contrast_benchmark.py`](tools/contrast_benchmark.py) · [workflow](.github/workflows/benchmark.yml)

## Licența

MIT — copyright Alexandru-Ionuț Chiuță (Alexio).

## Suporto

Te ajutil tut Claritas, šaj ajutis e buti: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

Politica le privatitatiake: [PRIVACY.md](PRIVACY.md)

Sajto: https://claritas.chiuta.ro

Instalarimos: https://claritas.chiuta.ro/#instalare · `install/install.sh` · `install/install.ps1`

Statuso le verificarimaske (v1.5.5): automatiko testime ando CI pe Chromium, Edge, Brave, Firefox (but kanale), čačo Safari 27.2 pe macOS, Safari 26.2 ando simulatoro iPhone/iPad, Chrome 113 taj Firefox 162 pe Android 14 (emulatoro). Verificime ando CI pe Linux vash v1.7.0: Opera 140 (sa le 12 testosle fișiere). Vivaldi (Linux) si verificime numai parțialo: e automatika conexia vash debugging kerel buti, ama Vivaldi na sikavel nevo tab-uri, de atunci jekh test pe jekh tab (`test/t21_single_page.py`) verificisarel o content script, e audito regule, o kontrasto taj o UI le popup-osko. Na si verificime: čačo Samsung Internet, e extensia aktivisarde andar čačo Safari/iOS, branded Chrome. E scurtături Alt+Shift+O/D/L/G šaj si remapime ando browseri; P/H/S/M si fixe. O buton vash definiția putarel dexonline.ro vaj Wiktionary numai kana klikinen pe leste.

## Opționale module (v1.8)
Sa si inaktive pe default (popup → „Mai but” → „Opționale module (v1.8)”). Sa kerel buti lokalo; ništo na bišalol khanči khate.
- **Inspectoro le kontrastosko** (Alt+Shift+I): ikerdar o mouse vaj fokusisar pe vaj savo lil te dikhes lesko čačo kolori, o raportos, AA/AAA taj jekh sugerime koreção; klikin te lipis.
- **Harta le tab-ordenosko** (Alt+Shift+T): numerotime insigne ando tab ordine, accesibilo anav taj rolo vaj savo kontrolo, e problemenca (bi anav, pozitivo tabindex, aria-hidden pe focusabilo element, fokus savo džal palpale).
- **Lista vash genaripe taj notițe** (Alt+Shift+B): ravdel pagine, selectime lil taj notițe ando browseri; export ande Markdown/JSON, import JSON.
- **Tiro korkoro CSS pe sajto** (Alt+Shift+U): ravdino lokalo; `@import` taj e eksterne URL-uri si skinde; start snippet-uri (statike bari, liniime linkuri, maj bare spații, garavipe le bannerengo).
- **Formule** (Alt+Shift+Q): vorbime descrieri vash MathML (fracții, puteri, rădăcini, sume, grecike literi; rumunika taj anglika) taj genaripe zuralo.
- **Ghidosko le glasosko** (popup → Voice): rangisarel e glasuri vash tiri limba, lokale angle online, e test buton.
- **AI pe aparato** (Alt+Shift+A, clasa B): puchlipa pa e pagina taj sugerime descrieri le imagini prin Chrome Prompt API (Chrome 148+ e lokalo model). Numai tire acordosa; marcime „auto-generated”. Na si testime e čačo model.
- **Opționale pachete**: `-axe` thovel e axe-core audito (MPL-2.0) taj `-pdf` jekh lokalo PDF genaripnasko (pdf.js, Apache-2.0: conținut, rodipe, teme, genaripe zuralo, ravdipe .txt). Kerde len e `tools/fetch_vendor.sh` pale `python build.py`.
- **Verificime (Chromium, čači extensia)**: `test/t15_v18.py`. E Firefox kontrole si ande `test/ff_selenium.py`. Konfirmime ando CI (12 noiembrie 2026): Edge taj Opera (Linux) e ista fișierosa, taj e Firefox kontrole ande `test/ff_selenium.py` pe Linux taj Windows (stable, ESR, beta, nightly, developer edition); Firefox pe macOS na rulisardya (GitHub rate limit). Na si acoperime: Safari, čačo model pe aparato, o .md/.json fișieros download.

## Opționale module (v1.7)
Sa si inaktive pe default (popup → „Mai but” → „Opționale module (v1.7)”). Naj telemetria; o buton „So džal andar o browseri?” genel o kod le extensiako korkoro taj kerel lista le adrese taj le rețeaua apeluri save arakhel.
- **Lokhi navigație**: Alt+Shift+J/K aver/anglutno titlu, M/N aver/anglutno landmark, L filtrabili lista le landmark-engi, titluri taj linkuri, G paragraf spotlight; maj baro dikhlo fokus.
- **Glasosko kontrolo** (Alt+Shift+V): komande sar „aver titlu”, „zoom mai but”, „genar”, „ajutor” (vi rumunika echivalente). Ando Chrome o audio si procesime katar e vorbirea servicia le browerosko; Firefox naj late.
- **Rezumat, simplime lil, glosar** (Alt+Shift+Y): rezumat prin statistika selecția le propozițiengi (na AI; lel o lokalo model le Chrome-oski numai te „Local AI” si aktivo taj disponibil), simplificarea save numai pharravel e lunge propoziții, glosar le abrevierilengo definime pe pagina plus e lunge lavuva (e lokalo dicționaro te si importime).
- **Descrieri vash imagini bi alt**: katar o caption, titlu, linkoskero lil vaj o anav le fișierosko; marcime „auto-generated”. Na analizisarel e imagina.
- **Subtitrări live** (Alt+Shift+C): numai e vorbirea lime katar o mikrofono, na o audio save si dikhlo ande videoa vaj pe pagina.
- **Nevo profile**: phurane manuša, tremor/motorika, fotosensibilitate, ADHD/focus.
- **Regule pe sajto**: export/import sar JSON vaj lista domeniengi te inaktivisaren.
- **Raportos le audito**: HTML, CSV vaj JSON e mapare WCAG 2.2 / EN 301 549, sugestii vash koreção taj compararea e jekh ravdino baseline.
- **Modo CI**: `python tools/claritas_ci.py https://example.com --format all --max-errors 0` (exit code 1 opral o prag). Acoperil numai e automatika regule le Claritas-eske.
- **Verificime (Chromium, čači extensia)**: 36 kontrole ande `test/t14_v17.py` (navigație, lista, spotlight, parser le glasoskere komandengo, alt, rezumat/glosar, raporturi, profile, import le regulengo, panelo le privatitatiako, curățare pe dezactivare). **Na si verificime**: recunoașterea vorbirea e čači vorbire (numai start/stop taj parser le komandengo), subtitrări live e čači vorbire, e module pe Firefox/Safari.

[Securitate](SECURITY.md) · [Guvernare](GOVERNANCE.md) · [Contribuțiile](CONTRIBUTING.md) · [Benchmark vash kontrasto](tools/contrast_benchmark.py)

## Opționale module (v1.6)
Sa si inaktive pe default; aktiviser len ando popup → „Opționale module”. Ništo na bišalol data avri andar o browseri.
- **Părți de vorbire ando Reader** (rumunika taj anglika): substantivo ─, verbo ╌, adjectivo ┈, adverbo ═ (diferite stiluri le liniimaske, na numai kolori). Euristika, aproximativo.
- **Extra audito regule**: nevalido ARIA rol, phagle ARIA referințe, câmpuri le formularoske bi etichetă, lipsă/duplicat `main`, focusabilo element andre ando `aria-hidden`, blocime zoom, video bi subtitrări, SVG bi anav, imbricate interaktivo elemente, bi skip link.
- **Lokalo dicționaro**: importisarel jekh JSON `{"word":"definition"}` vaj TSV fișieros (max 4 MB); o buton 📖 pe e selecția bară rodel angle odoj, pale putarel o online dicționaro.
- **Sincronizarea le setărengi** prin `storage.sync` le browerosko (numai setări taj regule pe sajto; na o dicționaro, captures vaj înregistrări). O maj neve bišalipe câștigil.
- **Lokalo OCR** (separate `claritas-chromium-ocr.zip` / `claritas-firefox-ocr.zip`, ~20 MB): inkluzo Tesseract.js e limbako date vash sa le 8 limbi; `ocr.html` pagina (buton ando popup). Automatiko verificime numai ando Chromium; Firefox taj Safari: na si verificime (Safari na lel o OCR pachetos).
