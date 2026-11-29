# Claritas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia: 1.10.2 · Posledná aktualizácia: 22. novembra 2026**

Bezplatné univerzálne rozšírenie pre prístupnosť. Bez telemetrie, bez siete, bez účtov: všetko zostáva vo vašom prehliadači.

Nie je to nástroj na kontrolu súladu: zlepšuje čítanie pre používateľa, ale nerobí webovú stránku zhodnou s WCAG.

## Čo robí
- **Automatická oprava kontrastu (WCAG AA/AAA)**: meria skutočný kontrast textu a pozadia a upravuje len nedostatočný text vrátane zakázaných polí. Od verzie 1.8.1 spracúva aj text nad obrázkami na pozadí (priemerná farba obrázkov z rovnakého pôvodu alebo z URL data:, inak opatrný výber bielej/čiernej a svätožiara); malé ikony sa nepovažujú za pozadia. Vyskakovacie okno (1.9): vyhľadávanie vo všetkých nastaveniach (`/` alebo Ctrl+K), rýchle akcie (ďalšia téma, čítanie nahlas, veľkosť textu), pripnutý panel kariet s ovládaním šípkami, posledná karta sa zapamätá.
- **Jednoduchý režim** (vyskakovacie okno): iba kontrast a veľkosť, pre ľudí, ktorých zahlcuje veľa možností; voľba sa zapamätá.
- **Témy s vysokým kontrastom**, farebné filtre, korekcia a simulácia **farbosleposti**, filter modrého svetla, simulátor zraku.
- **Text**: zväčšenie stránky, veľkosť textu, medzery, písma (vhodné pri dyslexii, Lexend, Atkinson Hyperlegible), zarovnanie vľavo.
- **Čítanie**: pravítko, maska, lupa, režim čítania, rýchle čítanie, čítanie nahlas (lokálne hlasy), zvýraznenia s exportom.
- **Motorika a ovládanie**: veľké ciele pre kliknutie, klik zotrvaním (dwell click), skenovanie jedným spínačom, číslované štítky, odblokovanie vkladania.
- **Pokoj a stabilita**: skrýva bannery a vyskakovacie okná, prekomponovanie (reflow), zastavuje GIF-y, udržiava viditeľný fokus.
- **Audit WCAG 2.2** s nepretržitým monitorovaním a manuálnymi kontrolami.
- **Lokálna snímka obrazovky** (viditeľná oblasť, región, celá stránka, prvok) s anotáciami, automatickým zakrytím osobných údajov (aj vo vnútri rámcov a shadow DOM) a ZIP-om s PNG + popisom (.md).
- **Lokálne nahrávanie obrazovky** s prekrytím kliknutí a klávesov a protokolom akcií vo formáte WebVTT.
- **Profily**, nastavenia pre jednotlivé stránky, export/import JSON, podnikové politiky (managed storage).
- **8 jazykov**: English, Română, Français, Italiano, Español, Português, Deutsch, Magyar.

## Inštalácia

Vyberte balík zodpovedajúci vášmu prehliadaču (v priečinku `dist/` alebo medzi súbormi vydania):

| Balík | Prehliadače |
|---|---|
| `claritas-chromium.zip` | Chrome, Edge, Opera / Opera GX, Brave, Vivaldi, Arc, Dia, Comet, Yandex, Whale a akýkoľvek prehliadač na Chromium 88+ |
| `claritas-firefox.zip` | Firefox (počítač 115+ a Android 120+), LibreWolf, Zen, Floorp, Waterfox, Mullvad Browser |
| `claritas-safari-source.zip` | Safari macOS / iOS / iPadOS (potrebný Mac s Xcode) |
| `claritas-firefox-legacy.zip` | Firefox 91–114 (ESR 91/102) — Staršie prehliadače (experimentálne, Manifest V2; neoverené na skutočných starých prehliadačoch) |
| `claritas-safari-legacy-source.zip` | Safari 14–15 (potrebný Mac s Xcode) — Staršie prehliadače (experimentálne, Manifest V2; neoverené na skutočných starých prehliadačoch) |

Deklarované minimá (88 / 115 / 120) **neboli testované**; overené len na aktuálnych verziách prehliadačov.

- **Rodina Chromium**: rozbaľte, otvorte stránku rozšírení (`chrome://extensions`, `edge://extensions`, `opera://extensions`…), zapnite *Režim pre vývojárov*, vyberte *Načítať rozbalené* a zvoľte priečinok.
- **Firefox**: `about:debugging#/runtime/this-firefox` → *Load Temporary Add-on* → `manifest.json`. Pre trvalú inštaláciu ho podpíšte ako nezverejnený doplnok (unlisted add-on) na addons.mozilla.org (ID `claritas@trom.tf`).
- **Safari**: na Macu s Xcode spustite `./build-safari.sh` z rozbaleného zdrojového kódu, potom ho zapnite v Safari → Settings → Extensions.
- **Mobil**: Firefox Android (cez vlastnú zbierku doplnkov), Edge Android a Samsung Internet (cez ich obchody). Chrome, Brave a Opera na Androide rozšírenia neprijímajú.

## Skratky

`Alt+Shift+O` zap./vyp. · `D` téma · `L` čítanie nahlas · `G` pravítko · `Alt+Shift+P` ponuka snímok obrazovky · `Alt+Shift+H` číslované štítky · `Alt+Shift+S` skenovanie. Zmeníte ich v nastaveniach skratiek rozšírení vo vašom prehliadači (vyskakovacie okno na to má tlačidlo).

## Súkromie

Žiadne sieťové požiadavky, žiadna telemetria, žiadne účty. Snímky obrazovky a nahrávky sa vytvárajú a ukladajú lokálne vo vašom prehliadači.

## Známe obmedzenia

- Safari a Samsung Internet nemajú podnikové (managed) politiky; Firefox Android nemá nahrávanie obrazovky.
- Safari iOS môže orezávať snímky obrazovky; použite zachytenie regiónu alebo prvku.

## Namerané výsledky

Meranie na skutočných stránkach (CI, Chrome for Testing, 20 verejných stránok, ktoré sa bez rozšírenia načítajú rovnako): nezávislé pravidlo farebného kontrastu axe-core ohlásilo 292 zlyhávajúcich prvkov bez Claritas a 0 s ním (11 z 20 stránok žiadne nemalo od začiatku). Skorší beh na mierne odlišnej sade stránok (stránky sa medzi behmi menia) nechal 11 zlyhaní a jedna stránka sa zhoršila o jediný prvok, takže „nula” nie je zaručená. Nemerané: text nad obrázkami alebo gradientmi, stavy hover/fokus, neskôr načítaný obsah, stránky za prihlásením. Toto nie je dôkaz súladu.

[`tools/contrast_benchmark.py`](tools/contrast_benchmark.py) · [workflow](.github/workflows/benchmark.yml)

## Licencia

MIT — autorské právo Alexandru-Ionuț Chiuță (Alexio).

## Podpora

Ak vám Claritas pomáha, môžete túto prácu podporiť: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

Zásady ochrany súkromia: [PRIVACY.md](PRIVACY.md)

Webová stránka: https://claritas.chiuta.ro

Inštalácia: https://claritas.chiuta.ro/#instalare · `install/install.sh` · `install/install.ps1`

Stav overenia (v1.5.5): automaticky testované v CI na Chromium, Edge, Brave, Firefox (niekoľko kanálov), skutočnom Safari 27.2 na macOS, Safari 26.2 v simulátore iPhone/iPad, Chrome 113 a Firefox 162 na Androide 14 (emulátor). Overené v CI na Linuxe pre v1.7.0: Opera 140 (všetkých 12 testovacích súborov). Vivaldi (Linux) je overené iba čiastočne: automatické ladiace spojenie funguje, ale Vivaldi nezverejňuje nové karty, takže test s jednou kartou (`test/t21_single_page.py`) kontroluje obsahový skript, pravidlá auditu, kontrast a používateľské rozhranie vyskakovacieho okna. Neoverené: skutočný Samsung Internet, rozšírenie aktivované vo vnútri skutočného Safari/iOS, značkový Chrome. Skratky Alt+Shift+O/D/L/G možno v prehliadači premapovať; P/H/S/M sú pevné. Tlačidlo definície otvorí dexonline.ro alebo Wiktionary iba vtedy, keď naň kliknete.

## Voliteľné moduly (v1.8)
Všetky sú predvolene vypnuté (vyskakovacie okno → „Viac” → „Voliteľné moduly (v1.8)”). Všetko beží lokálne; nič sa nikam neodosiela.
- **Inšpektor kontrastu** (Alt+Shift+I): ukážte na ľubovoľný text alebo naň zaostrite a uvidíte jeho skutočné farby, pomer, AA/AAA a navrhovanú opravu; kliknutím ho pripnete.
- **Mapa poradia tabulátora** (Alt+Shift+T): číslované odznaky v poradí tabulátora, prístupný názov a rola každého ovládacieho prvku, s problémami (bez názvu, kladný tabindex, aria-hidden na prvku, ktorý môže získať fokus, fokus skákajúci späť).
- **Zoznam na čítanie a poznámky** (Alt+Shift+B): ukladá stránky, vybraný text a poznámky v prehliadači; export do Markdown/JSON, import JSON.
- **Vlastné CSS pre jednotlivé stránky** (Alt+Shift+U): ukladá sa lokálne; `@import` a externé URL sa odstraňujú; štartovacie úryvky (statické lišty, podčiarknuté odkazy, voľnejšie medzery, skrytie bannerov).
- **Vzorce** (Alt+Shift+Q): hovorené opisy pre MathML (zlomky, mocniny, odmocniny, súčty, grécke písmená; rumunčina a angličtina) a čítanie nahlas.
- **Sprievodca hlasmi** (vyskakovacie okno → Voice): zoraďuje hlasy pre váš jazyk, lokálne pred online, s tlačidlom na test.
- **AI na zariadení** (Alt+Shift+A, trieda B): otázky o stránke a navrhované opisy obrázkov cez Prompt API prehliadača Chrome (Chrome 148+ s lokálnym modelom). Iba s vaším súhlasom; označené ako „automaticky vygenerované”. Netestované so skutočným modelom.
- **Voliteľné balíky**: `-axe` pridáva audit axe-core (MPL-2.0) a `-pdf` lokálny čítač PDF (pdf.js, Apache-2.0: obsah, hľadanie, témy, čítanie nahlas, uloženie .txt). Zostavíte ich pomocou `tools/fetch_vendor.sh` a potom `python build.py`.
- **Overené (Chromium, skutočné rozšírenie)**: `test/t15_v18.py`. Kontroly pre Firefox sú v `test/ff_selenium.py`. Potvrdené v CI (12. novembra 2026): Edge a Opera (Linux) s rovnakým súborom a kontroly Firefoxu v `test/ff_selenium.py` na Linuxe a Windows (stable, ESR, beta, nightly, developer edition); Firefox na macOS sa nespustil (limit GitHubu). Nepokryté: Safari, skutočný model na zariadení, sťahovanie súborov .md/.json.

## Voliteľné moduly (v1.7)
Všetky sú predvolene vypnuté (vyskakovacie okno → „Viac” → „Voliteľné moduly (v1.7)”). Telemetria neexistuje; tlačidlo „Čo opúšťa prehliadač?” číta vlastný kód rozšírenia a vypíše adresy a sieťové volania, ktoré nájde.
- **Rýchla navigácia**: Alt+Shift+J/K nasledujúci/predchádzajúci nadpis, M/N nasledujúci/predchádzajúci orientačný bod (landmark), L filtrovateľný zoznam orientačných bodov, nadpisov a odkazov, G zvýraznenie odseku (paragraph spotlight); väčší viditeľný fokus.
- **Hlasové ovládanie** (Alt+Shift+V): príkazy ako „ďalší nadpis”, „priblížiť”, „čítať”, „pomoc” (aj rumunské ekvivalenty). V Chrome spracúva zvuk rečová služba prehliadača; Firefox ju nemá.
- **Zhrnutie, zjednodušený text, slovník** (Alt+Shift+Y): zhrnutie štatistickým výberom viet (nie AI; lokálny model Chrome používa iba vtedy, ak je „Lokálna AI” zapnutá a dostupná), zjednodušenie, ktoré iba rozdeľuje dlhé vety, slovník skratiek definovaných na stránke plus dlhé slová (s lokálnym slovníkom, ak je importovaný).
- **Opisy pre obrázky bez alt**: z popisku, titulku, textu odkazu alebo názvu súboru; označené ako „automaticky vygenerované”. Obrázok neanalyzuje.
- **Titulky naživo** (Alt+Shift+C): iba reč zachytená mikrofónom, nie zvuk prehrávaný vo videách alebo na stránke.
- **Nové profily**: starší dospelí, tras/motorika, fotosenzitivita, ADHD/sústredenie.
- **Pravidlá stránok**: export/import ako JSON alebo zoznam domén, ktoré sa majú vypnúť.
- **Správa z auditu**: HTML, CSV alebo JSON s mapovaním na WCAG 2.2 / EN 301 549, návrhmi opráv a porovnaním s uloženou základnou líniou.
- **Režim CI**: `python tools/claritas_ci.py https://example.com --format all --max-errors 0` (návratový kód 1 nad prahom). Pokrýva iba automatické pravidlá Claritas.
- **Overené (Chromium, skutočné rozšírenie)**: 36 kontrol v `test/t14_v17.py` (navigácia, zoznam, zvýraznenie, parser hlasových príkazov, alt, zhrnutie/slovník, správy, profily, import pravidiel, panel súkromia, upratanie pri vypnutí). **Neoverené**: rozpoznávanie reči so skutočnou rečou (iba štart/stop a parser príkazov), titulky naživo so skutočnou rečou, moduly vo Firefoxe/Safari.

[Bezpečnosť](SECURITY.md) · [Správa projektu](GOVERNANCE.md) · [Prispievanie](CONTRIBUTING.md) · [Referenčný test kontrastu](tools/contrast_benchmark.py)

## Voliteľné moduly (v1.6)
Všetky sú predvolene vypnuté; zapnite ich vo vyskakovacom okne → „Voliteľné moduly”. Nič neposiela dáta mimo prehliadača.
- **Slovné druhy v čítači** (rumunčina a angličtina): podstatné meno ─, sloveso ╌, prídavné meno ┈, príslovka ═ (rôzne štýly podčiarknutia, nielen farba). Heuristika, približné.
- **Ďalšie pravidlá auditu**: neplatná rola ARIA, pokazené odkazy ARIA, polia formulára bez označenia, chýbajúci/duplicitný `main`, prvok s možnosťou fokusu vo vnútri `aria-hidden`, zablokované priblíženie, video bez titulkov, SVG bez názvu, vnorené interaktívne prvky, chýba odkaz na preskočenie.
- **Lokálny slovník**: importujete súbor JSON `{"word":"definition"}` alebo TSV (max. 4 MB); tlačidlo 📖 na paneli výberu hľadá najprv tam, potom otvorí online slovník.
- **Synchronizácia nastavení** cez `storage.sync` prehliadača (iba nastavenia a pravidlá pre jednotlivé stránky; nie slovník, snímky ani nahrávky). Vyhráva najnovšia zmena.
- **Lokálne OCR** (samostatné `claritas-chromium-ocr.zip` / `claritas-firefox-ocr.zip`, ~20 MB): zabudovaný Tesseract.js s jazykovými dátami pre všetkých 8 jazykov; stránka `ocr.html` (tlačidlo vo vyskakovacom okne). Automaticky overené iba v Chromium; Firefox a Safari: neoverené (Safari balík OCR nedostane).
