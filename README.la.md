# Claritas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio: 1.10.2 · Ultima renovatio: 2026-11-22**

Extensio gratuita omnia-in-uno ad accessibilitatem. Sine telemetria, sine rete, sine rationibus: omnia in navigatro tuo manent.

Non est instrumentum conformitatis: lectionem utenti meliorem facit nec paginam interretialem WCAG conformem reddit.

## Quid faciat
- **Correctio contrastus automatica (WCAG AA/AAA)**: verum contrastum inter textum et fundum metitur et solum textum insufficientem corrigit, etiam campos inactivos. Inde a 1.8.1 etiam textum super imagines fundi tractat (color medius imaginum eiusdem originis aut URL data:, aliter cauta electio albi/nigri cum halone); parvae icones pro fundis non habentur. Fenestra emergens (popup) (1.9): quaestio per omnes optiones (`/` aut Ctrl+K), actiones celeres (thema sequens, lectio clara voce, magnitudo textus), vitta tabularum adfixa cum navigatione sagittis, ultima tabula memoratur.
- **Modus simplex** (popup): solum contrastus et magnitudo, pro hominibus multis optionibus oneratis; electio memoratur.
- **Themata contrastus alti**, filtra colorum, correctio et simulatio **caecitatis colorum**, filtrum lucis caeruleae, simulator visus.
- **Textus**: amplificatio paginae, magnitudo textus, spatia, typi litterarum (dyslexiae amici, Lexend, Atkinson Hyperlegible), aequatio ad sinistram.
- **Lectio**: regula, larva, lens amplificans, modus lectionis, lectio celeris, lectio clara voce (voces locales), illuminationes cum exportatione.
- **Motus et regimen**: magna loca ad premendum, pressio per mansionem (dwell click), perlustratio uno commutatore, tituli numerati, remotio impedimenti inserendi.
- **Quies et stabilitas**: vexilla et fenestras emergentes occultat, dispositio iterata (reflow), GIF congelat, focum visibilem servat.
- **Recognitio WCAG 2.2** cum observatione continua et probationibus manualibus.
- **Imago velaminis localis** (area visibilis, regio, tota pagina, elementum) cum adnotationibus, tegumento automatico datorum personalium (etiam intra frames et shadow DOM) et ZIP cum PNG + descriptione (.md).
- **Registratio velaminis localis** cum superpositione pressionum et clavium et commentario actionum WebVTT.
- **Profilia**, optiones pro singulis locis interretialibus, exportatio/importatio JSON, consilia pro societatibus (managed storage).
- **8 linguae**: English, Română, Français, Italiano, Español, Português, Deutsch, Magyar.

## Installatio

Fasciculum tuo navigatro aptum elige (in plica `dist/` aut inter fasciculos editionis):

| Fasciculus | Navigatra |
|---|---|
| `claritas-chromium.zip` | Chrome, Edge, Opera / Opera GX, Brave, Vivaldi, Arc, Dia, Comet, Yandex, Whale et quodvis navigatrum Chromium 88+ |
| `claritas-firefox.zip` | Firefox (desktop 115+ et Android 120+), LibreWolf, Zen, Floorp, Waterfox, Mullvad Browser |
| `claritas-safari-source.zip` | Safari macOS / iOS / iPadOS (Mac cum Xcode requiritur) |
| `claritas-firefox-legacy.zip` | Firefox 91–114 (ESR 91/102) — Navigatra antiquiora (experimentale, Manifest V2; in veris navigatris antiquis non verificatum) |
| `claritas-safari-legacy-source.zip` | Safari 14–15 (Mac cum Xcode requiritur) — Navigatra antiquiora (experimentale, Manifest V2; in veris navigatris antiquis non verificatum) |

Minima declarata (88 / 115 / 120) **non sunt probata**; solum in versionibus navigatrorum currentibus verificatum est.

- **Familia Chromium**: solve, aperi paginam extensionum (`chrome://extensions`, `edge://extensions`, `opera://extensions`…), *Developer mode* accende, *Load unpacked* elige et plicam designa.
- **Firefox**: `about:debugging#/runtime/this-firefox` → *Load Temporary Add-on* → `manifest.json`. Ad installationem perpetuam, eam ut additamentum non indicatum (unlisted) in addons.mozilla.org subscribe (ID `claritas@trom.tf`).
- **Safari**: in Mac cum Xcode `./build-safari.sh` e fonte soluto exsequere, deinde in Safari → Settings → Extensions accende.
- **Mobilia**: Firefox Android (per collectionem additamentorum propriam), Edge Android et Samsung Internet (per tabernas suas). Chrome, Brave et Opera in Android extensiones non accipiunt.

## Compendia clavium

`Alt+Shift+O` accendere/exstinguere · `D` thema · `L` lectio clara voce · `G` regula · `Alt+Shift+P` index imaginum velaminis · `Alt+Shift+H` tituli numerati · `Alt+Shift+S` perlustratio. Muta ea in optionibus compendiorum extensionum navigatri tui (popup pro hoc bullam habet).

## Secretum

Nullae petitiones retis, nulla telemetria, nullae rationes. Imagines velaminis et registrationes localiter in navigatro tuo creantur et servantur.

## Limites noti

- Safari et Samsung Internet consilia pro societatibus (managed) non habent; Firefox Android registrationem velaminis non habet.
- Safari iOS imagines velaminis praecidere potest; captura regionis aut elementi utere.

## Eventus mensurati

Mensuratum in veris paginis (CI, Chrome for Testing, 20 paginae publicae quae sine extensione eodem modo onerantur): regula axe-core independens de contrastu colorum 292 elementa deficientia sine Claritas nuntiavit et 0 cum ea (11 ex 20 paginis nulla ab initio habebant). Cursus prior in serie paginarum paulo diversa (paginae inter cursus mutantur) 11 defectus reliquit et una pagina uno elemento deterior facta est, itaque «nihil» non est certum. Non mensuratum: textus super imagines aut gradientes, status hover/focus, contentum postea onustum, paginae post ingressum. Hoc non est probatio conformitatis.

[`tools/contrast_benchmark.py`](tools/contrast_benchmark.py) · [workflow](.github/workflows/benchmark.yml)

## Licentia

MIT — ius auctoris Alexandru-Ionuț Chiuță (Alexio).

## Auxilium

Si Claritas te iuvat, opus sustinere potes: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

Consilium secreti: [PRIVACY.md](PRIVACY.md)

Situs interretialis: https://claritas.chiuta.ro

Installatio: https://claritas.chiuta.ro/#instalare · `install/install.sh` · `install/install.ps1`

Status verificationis (v1.5.5): sponte probatum in CI in Chromium, Edge, Brave, Firefox (pluribus canalibus), vero Safari 27.2 in macOS, Safari 26.2 in iPhone/iPad Simulator, Chrome 113 et Firefox 162 in Android 14 (aemulator). Verificatum in CI in Linux pro v1.7.0: Opera 140 (omnes 12 fasciculi probationis). Vivaldi (Linux) solum ex parte verificatum est: nexus sponte ad erroris investigationem operatur, sed Vivaldi novas tabulas non exponit, itaque probatio unius tabulae (`test/t21_single_page.py`) scriptum contenti, regulas recognitionis, contrastum et interfaciem popup examinat. Non verificata: verum Samsung Internet, extensio in vero Safari/iOS activata, Chrome cum nota. Compendia Alt+Shift+O/D/L/G in navigatro remappari possunt; P/H/S/M fixa sunt. Bulla definitionis dexonline.ro aut Wiktionary aperit solum cum eam premis.

## Moduli optionales (v1.8)
Omnes ex instituto exstincti sunt (popup → «Plus» → «Moduli optionales (v1.8)»). Omnia localiter operantur; nihil usquam mittitur.
- **Inspector contrastus** (Alt+Shift+I): quemvis textum monstra aut in eum focum pone ut colores eius veros, rationem, AA/AAA et correctionem suggestam videas; preme ut adfigas.
- **Tabula ordinis Tab** (Alt+Shift+T): insignia numerata secundum ordinem Tab, nomen accessibile et munus cuiusque moderaminis, cum problematis (sine nomine, tabindex positivus, aria-hidden in elemento focabili, focus retro saliens).
- **Index lectionis et notae** (Alt+Shift+B): paginas, textum selectum et notas in navigatro servat; exportatio in Markdown/JSON, importatio JSON.
- **CSS tuum proprium pro singulis locis** (Alt+Shift+U): localiter servatur; `@import` et URL externi removentur; fragmenta initialia (vittae statice, nexus subductae, spatia laxiora, vexilla occultata).
- **Formulae** (Alt+Shift+Q): descriptiones dictae pro MathML (fractiones, potestates, radices, summae, litterae Graecae; Romanice et Anglice) et lectio clara voce.
- **Dux vocum** (popup → Voice): voces pro lingua tua ordinat, locales ante online, cum bulla probationis.
- **AI in instrumento** (Alt+Shift+A, class B): quaestiones de pagina et descriptiones imaginum suggestae per Prompt API Chrome (Chrome 148+ cum exemplari locali). Solum cum consensu tuo; notatur «sponte generatum». Cum vero exemplari non probatum.
- **Fasciculi optionales**: `-axe` recognitionem axe-core addit (MPL-2.0) et `-pdf` lectorem PDF localem (pdf.js, Apache-2.0: contenta, quaestio, themata, lectio clara voce, servatio .txt). Aedifica eos cum `tools/fetch_vendor.sh` deinde `python build.py`.
- **Verificatum (Chromium, vera extensio)**: `test/t15_v18.py`. Probationes Firefox sunt in `test/ff_selenium.py`. Confirmatum in CI (12 nov. 2026): Edge et Opera (Linux) cum eodem fasciculo, et probationes Firefox in `test/ff_selenium.py` in Linux et Windows (stable, ESR, beta, nightly, developer edition); Firefox in macOS non cucurrit (limes GitHub). Non comprehensa: Safari, verum exemplar in instrumento, descensio fasciculi .md/.json.

## Moduli optionales (v1.7)
Omnes ex instituto exstincti sunt (popup → «Plus» → «Moduli optionales (v1.7)»). Nulla est telemetria; bulla «Quid navigatrum relinquit?» codicem ipsius extensionis legit et inventas inscriptiones et vocationes retis enumerat.
- **Navigatio celeris**: Alt+Shift+J/K titulus sequens/prior, M/N signum orientationis (landmark) sequens/prius, L index filtrabilis signorum orientationis, titulorum et nexuum, G lumen paragraphi (spotlight); focus visibilis maior.
- **Imperium voce** (Alt+Shift+V): mandata ut «titulus sequens», «amplifica», «lege», «auxilium» (etiam aequivalentia Romanica). In Chrome sonum servitium locutionis navigatri tractat; Firefox id non habet.
- **Summarium, textus simplificatus, glossarium** (Alt+Shift+Y): summarium per selectionem statisticam sententiarum (non AI; exemplar locale Chrome solum adhibet si «AI locale» accensa et praesto est), simplificatio quae solum sententias longas dividit, glossarium abbreviationum in pagina definitarum et verborum longorum (cum dictionario locali si importatum).
- **Descriptiones imaginum sine alt**: ex inscriptione, titulo (title), textu nexus aut nomine fasciculi; notatae «sponte generatae». Imaginem non analysat.
- **Subtitula viva** (Alt+Shift+C): solum locutio a microphono capta, non sonus in videis aut pagina reproductus.
- **Nova profilia**: seniores, tremor/motus, photosensibilitas, ADHD/intentio.
- **Regulae locorum**: exportatio/importatio ut JSON aut index dominiorum exstinguendorum.
- **Relatio recognitionis**: HTML, CSV aut JSON cum mappatione ad WCAG 2.2 / EN 301 549, suggestionibus correctionis et comparatione cum fundamento servato.
- **Modus CI**: `python tools/claritas_ci.py https://example.com --format all --max-errors 0` (codex exitus 1 supra limitem). Solum regulas automaticas Claritas comprehendit.
- **Verificatum (Chromium, vera extensio)**: 36 probationes in `test/t14_v17.py` (navigatio, index, spotlight, analysator mandatorum vocalium, alt, summarium/glossarium, relationes, profilia, importatio regularum, tabula secreti, purgatio exstinctione). **Non verificatum**: agnitio locutionis cum vera locutione (solum start/stop et analysator mandatorum), subtitula viva cum vera locutione, moduli in Firefox/Safari.

[Securitas](SECURITY.md) · [Gubernatio](GOVERNANCE.md) · [Contributio](CONTRIBUTING.md) · [Comparatio contrastus](tools/contrast_benchmark.py)

## Moduli optionales (v1.6)
Omnes ex instituto exstincti sunt; accende eos in popup → «Moduli optionales». Nihil data extra navigatrum mittit.
- **Partes orationis in Reader** (Romanice et Anglice): nomen ─, verbum ╌, adiectivum ┈, adverbium ═ (diversi modi subductionis, non solum color). Heuristicum, approximatum.
- **Regulae recognitionis additae**: munus ARIA invalidum, referentiae ARIA ruptae, campi formae sine titulo, `main` deficiens/duplicatum, elementum focabile intra `aria-hidden`, amplificatio impedita, video sine subtitulis, SVG sine nomine, elementa interactiva inclusa, nullus skip link.
- **Dictionarium locale**: fasciculum JSON `{"word":"definition"}` aut TSV importas (max. 4 MB); bulla 📖 in vitta selectionis ibi primum quaerit, deinde dictionarium online aperit.
- **Synchronizatio optionum** per `storage.sync` navigatri (solum optiones et regulae locorum; non dictionarium, captiones aut registrationes). Mutatio recentissima vincit.
- **OCR locale** (`claritas-chromium-ocr.zip` / `claritas-firefox-ocr.zip` separati, ~20 MB): Tesseract.js inclusum cum datis linguisticis pro omnibus 8 linguis; pagina `ocr.html` (bulla in popup). Sponte verificatum solum in Chromium; Firefox et Safari: non verificata (Safari fasciculum OCR non accipit).
