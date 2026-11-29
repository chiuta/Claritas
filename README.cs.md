# Claritas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze: 1.10.2 · Naposledy aktualizováno: 22. listopadu 2026**

Bezplatné univerzální rozšíření pro přístupnost. Bez telemetrie, bez sítě, bez účtů: vše zůstává ve vašem prohlížeči.

Není to nástroj pro prokazování shody: zlepšuje čtení pro uživatele a nečiní web vyhovujícím WCAG.

## Co umí
- **Automatická oprava kontrastu (WCAG AA/AAA)**: měří skutečný kontrast textu a pozadí a upravuje jen nedostatečný text, včetně zakázaných polí. Od verze 1.8.1 zvládá i text nad obrázky na pozadí (průměrná barva obrázků ze stejného původu nebo adres data:, jinak opatrná volba bílé/černé plus svatozář); malé ikony se za pozadí nepovažují. Vyskakovací okno (1.9): hledání ve všech nastaveních (`/` nebo Ctrl+K), rychlé akce (další motiv, čtení nahlas, velikost textu), ukotvený panel karet s ovládáním šipkami, zapamatování poslední karty.
- **Jednoduchý režim** (vyskakovací okno): pouze kontrast a velikost, pro lidi, které zahlcuje množství možností; volba se pamatuje.
- **Motivy s vysokým kontrastem**, barevné filtry, korekce a simulace **barvosleposti**, filtr modrého světla, simulátor zraku.
- **Text**: přiblížení stránky, velikost textu, mezery, písma (vhodná pro dyslexii, Lexend, Atkinson Hyperlegible), zarovnání vlevo.
- **Čtení**: pravítko, maska, lupa, režim čtení, rychločtení, čtení nahlas (místní hlasy), zvýraznění s exportem.
- **Motorika a ovládání**: velké cíle pro kliknutí, klikání setrváním, skenování jedním spínačem, číslované štítky, odblokování vkládání.
- **Klid a stabilita**: skrývá bannery a vyskakovací okna, přeskupení obsahu (reflow), zastavuje GIFy, udržuje viditelný fokus.
- **Audit WCAG 2.2** s nepřetržitým sledováním a ručními kontrolami.
- **Místní snímek obrazovky** (viditelná oblast, výběr, celá stránka, prvek) s poznámkami, automatickým zakrytím osobních údajů (i uvnitř rámců a shadow DOM) a archivem ZIP s PNG + popisem (.md).
- **Místní záznam obrazovky** s překryvem kliknutí a kláves a protokolem akcí ve formátu WebVTT.
- **Profily**, nastavení pro jednotlivé weby, export/import JSON, podnikové zásady (managed storage).
- **8 jazyků**: English, Română, Français, Italiano, Español, Português, Deutsch, Magyar.

## Instalace

Vyberte balíček, který odpovídá vašemu prohlížeči (ve složce `dist/` nebo v přílohách vydání):

| Balíček | Prohlížeče |
|---|---|
| `claritas-chromium.zip` | Chrome, Edge, Opera / Opera GX, Brave, Vivaldi, Arc, Dia, Comet, Yandex, Whale a jakýkoli prohlížeč s Chromiem 88+ |
| `claritas-firefox.zip` | Firefox (desktop 115+ a Android 120+), LibreWolf, Zen, Floorp, Waterfox, Mullvad Browser |
| `claritas-safari-source.zip` | Safari macOS / iOS / iPadOS (vyžaduje Mac s Xcode) |
| `claritas-firefox-legacy.zip` | Firefox 91–114 (ESR 91/102) — starší prohlížeče (experimentální, Manifest V2; neověřeno na skutečných starých prohlížečích) |
| `claritas-safari-legacy-source.zip` | Safari 14–15 (vyžaduje Mac s Xcode) — starší prohlížeče (experimentální, Manifest V2; neověřeno na skutečných starých prohlížečích) |

Deklarovaná minima (88 / 115 / 120) **nejsou testována**; ověřeno pouze na aktuálních verzích prohlížečů.

- **Rodina Chromium**: rozbalte, otevřete stránku rozšíření (`chrome://extensions`, `edge://extensions`, `opera://extensions`…), zapněte *Developer mode*, zvolte *Load unpacked* a vyberte složku.
- **Firefox**: `about:debugging#/runtime/this-firefox` → *Load Temporary Add-on* → `manifest.json`. Pro trvalou instalaci jej podepište jako neveřejný doplněk (unlisted add-on) na addons.mozilla.org (ID `claritas@trom.tf`).
- **Safari**: na Macu s Xcode spusťte `./build-safari.sh` z rozbalených zdrojových kódů, poté jej povolte v Safari → Settings → Extensions.
- **Mobilní zařízení**: Firefox Android (prostřednictvím vlastní sbírky doplňků), Edge Android a Samsung Internet (prostřednictvím jejich obchodů). Chrome, Brave a Opera na Androidu rozšíření nepřijímají.

## Klávesové zkratky

`Alt+Shift+O` zapnout/vypnout · `D` motiv · `L` čtení nahlas · `G` pravítko · `Alt+Shift+P` nabídka snímku obrazovky · `Alt+Shift+H` číslované štítky · `Alt+Shift+S` skenování. Změňte je v nastavení zkratek rozšíření ve svém prohlížeči (vyskakovací okno k tomu má tlačítko).

## Soukromí

Žádné síťové požadavky, žádná telemetrie, žádné účty. Snímky obrazovky a záznamy se vytvářejí a ukládají místně ve vašem prohlížeči.

## Známá omezení

- Safari a Samsung Internet nemají podnikové (managed) zásady; Firefox Android nemá záznam obrazovky.
- Safari iOS může snímky obrazovky ořezávat; použijte snímání výběru nebo prvku.

## Naměřené výsledky

Měřeno na skutečných stránkách (CI, Chrome for Testing, 20 veřejných stránek, které se bez rozšíření načítají stejně): nezávislé pravidlo axe-core pro barevný kontrast hlásilo bez Claritas 292 selhávajících prvků a s ním 0 (11 z 20 stránek žádné nemělo od počátku). Dřívější běh na mírně odlišné sadě stránek (stránky se mezi běhy mění) zanechal 11 selhání a jednu stránku horší o jediný prvek, takže „nula“ není zaručena. Neměřeno: text nad obrázky či přechody, stavy při najetí/fokusu, později načtený obsah, stránky za přihlášením. Toto není důkaz shody.

[`tools/contrast_benchmark.py`](tools/contrast_benchmark.py) · [workflow](.github/workflows/benchmark.yml)

## Licence

MIT — copyright Alexandru-Ionuț Chiuță (Alexio).

## Podpora

Pokud vám Claritas pomáhá, můžete práci podpořit: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

Zásady ochrany soukromí: [PRIVACY.md](PRIVACY.md)

Web: https://claritas.chiuta.ro

Instalace: https://claritas.chiuta.ro/#instalare · `install/install.sh` · `install/install.ps1`

Stav ověření (v1.5.5): automaticky testováno v CI na Chromiu, Edge, Brave, Firefoxu (několik kanálů), skutečném Safari 27.2 na macOS, Safari 26.2 v simulátoru iPhone/iPad, Chrome 113 a Firefoxu 162 na Androidu 14 (emulátor). Ověřeno v CI na Linuxu pro v1.7.0: Opera 140 (všech 12 testovacích souborů). Vivaldi (Linux) je ověřeno jen částečně: automatické ladicí spojení funguje, ale Vivaldi nezpřístupňuje nové karty, proto test s jednou kartou (`test/t21_single_page.py`) kontroluje skript obsahu, pravidla auditu, kontrast a rozhraní vyskakovacího okna. Neověřeno: skutečný Samsung Internet, rozšíření aktivované ve skutečném Safari/iOS, značkový Chrome (branded). Zkratky Alt+Shift+O/D/L/G lze v prohlížeči přemapovat; P/H/S/M jsou pevné. Tlačítko definice otevře dexonline.ro nebo Wiktionary, až když na něj kliknete.

## Volitelné moduly (v1.8)
Všechny jsou ve výchozím stavu vypnuté (vyskakovací okno → „Více“ → „Volitelné moduly (v1.8)“). Vše běží místně; nic se nikam neodesílá.
- **Inspektor kontrastu** (Alt+Shift+I): najeďte na libovolný text nebo na něj přesuňte fokus a uvidíte jeho skutečné barvy, poměr, AA/AAA a navrženou opravu; kliknutím jej připnete.
- **Mapa pořadí tabulátoru** (Alt+Shift+T): číslované odznaky v pořadí tabulátoru, přístupný název a role každého ovládacího prvku, s problémy (bez názvu, kladný tabindex, aria-hidden na prvku, který může získat fokus, fokus skákající zpět).
- **Seznam k přečtení a poznámky** (Alt+Shift+B): ukládá stránky, vybraný text a poznámky v prohlížeči; export do Markdown/JSON, import JSON.
- **Vlastní CSS pro jednotlivé weby** (Alt+Shift+U): ukládá se místně; `@import` a externí adresy URL se odstraňují; výchozí úryvky (statické lišty, podtržené odkazy, volnější mezery, skrytí banerů).
- **Vzorce** (Alt+Shift+Q): mluvené popisy pro MathML (zlomky, mocniny, odmocniny, součty, řecká písmena; rumunsky a anglicky) a čtení nahlas.
- **Průvodce hlasy** (vyskakovací okno → Hlas): seřadí hlasy pro váš jazyk, místní před online, s tlačítkem pro vyzkoušení.
- **Umělá inteligence na zařízení** (Alt+Shift+A, třída B): dotazy k stránce a navržené popisy obrázků pomocí Prompt API prohlížeče Chrome (Chrome 148+ s místním modelem). Pouze s vaším souhlasem; označeno jako „automaticky vytvořeno“. Netestováno se skutečným modelem.
- **Volitelné balíčky**: `-axe` přidává audit axe-core (MPL-2.0) a `-pdf` místní čtečku PDF (pdf.js, Apache-2.0: obsah, hledání, motivy, čtení nahlas, uložení .txt). Sestavíte je pomocí `tools/fetch_vendor.sh` a poté `python build.py`.
- **Ověřeno (Chromium, skutečné rozšíření)**: `test/t15_v18.py`. Kontroly pro Firefox jsou v `test/ff_selenium.py`. Potvrzeno v CI (12. listopadu 2026): Edge a Opera (Linux) se stejným souborem a kontroly Firefoxu v `test/ff_selenium.py` na Linuxu a Windows (stable, ESR, beta, nightly, developer edition); Firefox na macOS neproběhl (limit GitHubu). Nepokryto: Safari, skutečný model na zařízení, stažení souboru .md/.json.

## Volitelné moduly (v1.7)
Všechny jsou ve výchozím stavu vypnuté (vyskakovací okno → „Více“ → „Volitelné moduly (v1.7)“). Neexistuje žádná telemetrie; tlačítko „Co opouští prohlížeč?“ přečte vlastní kód rozšíření a vypíše adresy a síťová volání, která najde.
- **Rychlá navigace**: Alt+Shift+J/K další/předchozí nadpis, M/N další/předchozí orientační bod (landmark), L filtrovatelný seznam orientačních bodů, nadpisů a odkazů, G reflektor odstavce; větší viditelný fokus.
- **Hlasové ovládání** (Alt+Shift+V): příkazy jako „next heading“, „zoom in“, „read“, „help“ (i rumunské ekvivalenty). V Chromu zvuk zpracovává řečová služba prohlížeče; Firefox ji nemá.
- **Shrnutí, zjednodušený text, slovníček** (Alt+Shift+Y): shrnutí statistickým výběrem vět (není to umělá inteligence; místní model Chromu používá, jen pokud je „Místní umělá inteligence“ zapnutá a dostupná), zjednodušení, které pouze rozděluje dlouhé věty, slovníček zkratek definovaných na stránce plus dlouhá slova (s místním slovníkem, je-li importován).
- **Popisy pro obrázky bez alt**: z titulku, názvu, textu odkazu nebo názvu souboru; označeno jako „automaticky vytvořeno“. Obrázek neanalyzuje.
- **Živé titulky** (Alt+Shift+C): pouze řeč zachycená mikrofonem, ne zvuk přehrávaný ve videích nebo na stránce.
- **Nové profily**: starší dospělí, třes/motorika, fotosenzitivita, ADHD/soustředění.
- **Pravidla webů**: export/import jako JSON nebo seznam domén k vypnutí.
- **Zpráva z auditu**: HTML, CSV nebo JSON s mapováním na WCAG 2.2 / EN 301 549, návrhy oprav a porovnáním s uloženým základním stavem.
- **Režim CI**: `python tools/claritas_ci.py https://example.com --format all --max-errors 0` (návratový kód 1 při překročení prahu). Pokrývá pouze automatická pravidla Claritas.
- **Ověřeno (Chromium, skutečné rozšíření)**: 36 kontrol v `test/t14_v17.py` (navigace, seznam, reflektor, analyzátor hlasových příkazů, alt, shrnutí/slovníček, zprávy, profily, import pravidel, panel soukromí, úklid při vypnutí). **Neověřeno**: rozpoznávání řeči se skutečnou řečí (pouze start/stop a analyzátor příkazů), živé titulky se skutečnou řečí, moduly ve Firefoxu/Safari.

[Security](SECURITY.md) · [Governance](GOVERNANCE.md) · [Contributing](CONTRIBUTING.md) · [Contrast benchmark](tools/contrast_benchmark.py)

## Volitelné moduly (v1.6)
Všechny jsou ve výchozím stavu vypnuté; zapněte je ve vyskakovacím okně → „Volitelné moduly“. Nic neodesílá data mimo prohlížeč.
- **Slovní druhy ve čtečce** (rumunsky a anglicky): podstatné jméno ─, sloveso ╌, přídavné jméno ┈, příslovce ═ (různé styly podtržení, nejen barva). Heuristické, přibližné.
- **Další pravidla auditu**: neplatná role ARIA, rozbité odkazy ARIA, pole formuláře bez popisku, chybějící/duplicitní `main`, prvek s možností fokusu uvnitř `aria-hidden`, zablokované přiblížení, video bez titulků, SVG bez názvu, vnořené interaktivní prvky, žádný odkaz pro přeskočení (skip link).
- **Místní slovník**: importujete soubor JSON `{"word":"definition"}` nebo TSV (max. 4 MB); tlačítko 📖 na liště výběru hledá nejprve tam, poté otevře online slovník.
- **Synchronizace nastavení** přes `storage.sync` prohlížeče (pouze nastavení a pravidla pro jednotlivé weby; ne slovník, snímky ani záznamy). Vyhrává nejnovější změna.
- **Místní OCR** (samostatné `claritas-chromium-ocr.zip` / `claritas-firefox-ocr.zip`, ~20 MB): přibalený Tesseract.js s jazykovými daty pro všech 8 jazyků; stránka `ocr.html` (tlačítko ve vyskakovacím okně). Automaticky ověřeno pouze v Chromiu; Firefox a Safari: neověřeno (Safari balíček OCR nedostává).
