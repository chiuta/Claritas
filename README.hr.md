# Claritas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija: 1.10.2 · Posljednje ažuriranje: 22. studenoga 2026.**

Besplatno sveobuhvatno proširenje za pristupačnost. Bez telemetrije, bez mreže, bez računa: sve ostaje u vašem pregledniku.

Nije alat za usklađenost: poboljšava čitanje za korisnika i ne čini web-mjesto sukladnim sa standardom WCAG.

## Što radi
- **Automatski ispravak kontrasta (WCAG AA/AAA)**: mjeri stvarni kontrast teksta i pozadine i prilagođava samo nedovoljan tekst, uključujući onemogućena polja. Od verzije 1.8.1 obrađuje i tekst preko slika u pozadini (prosječna boja slika istog podrijetla ili URL-ova data:, inače oprezan odabir bijele/crne uz oreol); male ikone ne tretiraju se kao pozadine. Skočni prozor (1.9): pretraga svih postavki (`/` ili Ctrl+K), brze radnje (sljedeća tema, čitanje naglas, veličina teksta), prilijepljena traka kartica s navigacijom strelicama, pamti se posljednja kartica.
- **Jednostavni način** (skočni prozor): samo kontrast i veličina, za osobe koje preplavljuje mnoštvo opcija; izbor se pamti.
- **Teme visokog kontrasta**, filtri boja, ispravak i simulacija **sljepoće za boje**, filtar plave svjetlosti, simulator vida.
- **Tekst**: zumiranje stranice, veličina teksta, razmaci, fontovi (prilagođeni disleksiji, Lexend, Atkinson Hyperlegible), poravnanje ulijevo.
- **Čitanje**: ravnalo, maska, povećalo, način čitanja, brzo čitanje, čitanje naglas (lokalni glasovi), istaknuti dijelovi s izvozom.
- **Motorika i upravljanje**: velike mete za klik, klik zadržavanjem, skeniranje jednom tipkom, numerirane oznake, deblokiranje lijepljenja.
- **Mir i stabilnost**: skriva bannere i skočne prozore, preoblikovanje sadržaja (reflow), zamrzava GIF-ove, održava fokus vidljivim.
- **Revizija WCAG 2.2** s kontinuiranim nadzorom i ručnim provjerama.
- **Lokalna snimka zaslona** (vidljivo područje, regija, cijela stranica, element) s bilješkama, automatskim prekrivanjem osobnih podataka (i unutar okvira i shadow DOM-a) te ZIP-om s PNG-om + opisom (.md).
- **Lokalno snimanje zaslona** s prikazom klikova i tipki te zapisnikom radnji u formatu WebVTT.
- **Profili**, postavke po web-mjestu, izvoz/uvoz JSON, korporativne politike (managed storage).
- **8 jezika**: English, Română, Français, Italiano, Español, Português, Deutsch, Magyar.

## Instalacija

Odaberite paket koji odgovara vašem pregledniku (u mapi `dist/` ili u datotekama izdanja):

| Paket | Preglednici |
|---|---|
| `claritas-chromium.zip` | Chrome, Edge, Opera / Opera GX, Brave, Vivaldi, Arc, Dia, Comet, Yandex, Whale i svaki preglednik s Chromiumom 88+ |
| `claritas-firefox.zip` | Firefox (desktop 115+ i Android 120+), LibreWolf, Zen, Floorp, Waterfox, Mullvad Browser |
| `claritas-safari-source.zip` | Safari macOS / iOS / iPadOS (potreban je Mac s Xcodeom) |
| `claritas-firefox-legacy.zip` | Firefox 91–114 (ESR 91/102) — stariji preglednici (eksperimentalno, Manifest V2; nije provjereno na stvarnim starim preglednicima) |
| `claritas-safari-legacy-source.zip` | Safari 14–15 (potreban je Mac s Xcodeom) — stariji preglednici (eksperimentalno, Manifest V2; nije provjereno na stvarnim starim preglednicima) |

Deklarirani minimumi (88 / 115 / 120) **nisu testirani**; provjereno je samo na trenutačnim inačicama preglednika.

- **Obitelj Chromium**: raspakirajte, otvorite stranicu proširenja (`chrome://extensions`, `edge://extensions`, `opera://extensions`…), uključite *Developer mode*, odaberite *Load unpacked* i odaberite mapu.
- **Firefox**: `about:debugging#/runtime/this-firefox` → *Load Temporary Add-on* → `manifest.json`. Za trajnu instalaciju potpišite ga kao nenavedeni dodatak (unlisted add-on) na addons.mozilla.org (ID `claritas@trom.tf`).
- **Safari**: na Macu s Xcodeom pokrenite `./build-safari.sh` iz raspakiranog izvornog koda, zatim ga omogućite u Safari → Settings → Extensions.
- **Mobilni uređaji**: Firefox Android (putem prilagođene zbirke dodataka), Edge Android i Samsung Internet (putem njihovih trgovina). Chrome, Brave i Opera na Androidu ne prihvaćaju proširenja.

## Prečaci

`Alt+Shift+O` uključivanje/isključivanje · `D` tema · `L` čitanje naglas · `G` ravnalo · `Alt+Shift+P` izbornik snimke zaslona · `Alt+Shift+H` numerirane oznake · `Alt+Shift+S` skeniranje. Promijenite ih u postavkama prečaca proširenja u pregledniku (skočni prozor ima gumb za to).

## Privatnost

Bez mrežnih zahtjeva, bez telemetrije, bez računa. Snimke zaslona i snimke stvaraju se i spremaju lokalno u vašem pregledniku.

## Poznata ograničenja

- Safari i Samsung Internet nemaju korporativne (managed) politike; Firefox Android nema snimanje zaslona.
- Safari iOS može obrezati snimke zaslona; koristite snimanje regije ili elementa.

## Izmjereni rezultati

Izmjereno na stvarnim stranicama (CI, Chrome for Testing, 20 javnih stranica koje se jednako učitavaju bez proširenja): neovisno axe-core pravilo za kontrast boja prijavilo je 292 elementa s greškom bez Claritasa i 0 s njim (11 od 20 stranica nije ih imalo ni na početku). Raniji prolaz na malo drukčijem skupu stranica (stranice se mijenjaju između prolaza) ostavio je 11 grešaka i jednu stranicu lošiju za jedan element, pa „nula“ nije zajamčena. Nije izmjereno: tekst preko slika ili gradijenata, stanja prelaska mišem/fokusa, naknadno učitan sadržaj, stranice iza prijave. Ovo nije dokaz sukladnosti.

[`tools/contrast_benchmark.py`](tools/contrast_benchmark.py) · [workflow](.github/workflows/benchmark.yml)

## Licenca

MIT — autorska prava Alexandru-Ionuț Chiuță (Alexio).

## Podrška

Ako vam Claritas pomaže, možete podržati rad: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

Politika privatnosti: [PRIVACY.md](PRIVACY.md)

Web-mjesto: https://claritas.chiuta.ro

Instalacija: https://claritas.chiuta.ro/#instalare · `install/install.sh` · `install/install.ps1`

Status provjere (v1.5.5): automatski testirano u CI-ju na Chromiumu, Edgeu, Braveu, Firefoxu (nekoliko kanala), stvarnom Safariju 27.2 na macOS-u, Safariju 26.2 u simulatoru iPhonea/iPada, Chromeu 113 i Firefoxu 162 na Androidu 14 (emulator). Provjereno u CI-ju na Linuxu za v1.7.0: Opera 140 (svih 12 testnih datoteka). Vivaldi (Linux) provjeren je samo djelomično: automatska veza za otklanjanje pogrešaka radi, ali Vivaldi ne izlaže nove kartice, pa test s jednom karticom (`test/t21_single_page.py`) provjerava skriptu sadržaja, pravila revizije, kontrast i sučelje skočnog prozora. Nije provjereno: stvarni Samsung Internet, proširenje aktivirano u stvarnom Safariju/iOS-u, brendirani Chrome. Prečaci Alt+Shift+O/D/L/G mogu se preslikati u pregledniku; P/H/S/M su fiksni. Gumb za definiciju otvara dexonline.ro ili Wiktionary samo kada kliknete na njega.

## Dodatni moduli (v1.8)
Svi su isključeni prema zadanim postavkama (skočni prozor → „Više“ → „Dodatni moduli (v1.8)“). Sve radi lokalno; ništa se nigdje ne šalje.
- **Inspektor kontrasta** (Alt+Shift+I): pokažite ili fokusirajte bilo koji tekst da vidite njegove stvarne boje, omjer, AA/AAA i predloženi ispravak; kliknite da ga prikvačite.
- **Karta redoslijeda tabulatora** (Alt+Shift+T): numerirane oznake prema redoslijedu tabulatora, pristupačan naziv i uloga svake kontrole, s problemima (bez naziva, pozitivan tabindex, aria-hidden na elementu koji može primiti fokus, fokus koji skače unatrag).
- **Popis za čitanje i bilješke** (Alt+Shift+B): sprema stranice, odabrani tekst i bilješke u pregledniku; izvoz u Markdown/JSON, uvoz JSON-a.
- **Vlastiti CSS po web-mjestu** (Alt+Shift+U): pohranjen lokalno; `@import` i vanjski URL-ovi se uklanjaju; početni isječci (statične trake, podcrtane poveznice, veći razmaci, skrivanje bannera).
- **Formule** (Alt+Shift+Q): izgovoreni opisi za MathML (razlomci, potencije, korijeni, sume, grčka slova; rumunjski i engleski) i čitanje naglas.
- **Vodič za glasove** (skočni prozor → Glas): rangira glasove za vaš jezik, lokalne prije mrežnih, s gumbom za test.
- **Umjetna inteligencija (UI) na uređaju** (Alt+Shift+A, klasa B): pitanja o stranici i predloženi opisi slika putem Chromeova Prompt API-ja (Chrome 148+ s lokalnim modelom). Samo uz vaš pristanak; označeno kao „automatski generirano“. Nije testirano sa stvarnim modelom.
- **Dodatni paketi**: `-axe` dodaje reviziju axe-core (MPL-2.0), a `-pdf` lokalni čitač PDF-a (pdf.js, Apache-2.0: sadržaj, pretraga, teme, čitanje naglas, spremanje .txt). Izgradite ih pomoću `tools/fetch_vendor.sh`, zatim `python build.py`.
- **Provjereno (Chromium, stvarno proširenje)**: `test/t15_v18.py`. Provjere za Firefox nalaze se u `test/ff_selenium.py`. Potvrđeno u CI-ju (12. studenoga 2026.): Edge i Opera (Linux) s istom datotekom te provjere za Firefox u `test/ff_selenium.py` na Linuxu i Windowsu (stable, ESR, beta, nightly, developer edition); Firefox za macOS nije se pokrenuo (ograničenje GitHuba). Nije pokriveno: Safari, stvarni model na uređaju, preuzimanje datoteke .md/.json.

## Dodatni moduli (v1.7)
Svi su isključeni prema zadanim postavkama (skočni prozor → „Više“ → „Dodatni moduli (v1.7)“). Nema telemetrije; gumb „Što napušta preglednik?“ čita vlastiti kod proširenja i navodi adrese i mrežne pozive koje pronađe.
- **Brza navigacija**: Alt+Shift+J/K sljedeći/prethodni naslov, M/N sljedeća/prethodna orijentacijska točka (landmark), L popis orijentacijskih točaka, naslova i poveznica s filtriranjem, G reflektor odlomaka; veći vidljivi fokus.
- **Glasovno upravljanje** (Alt+Shift+V): naredbe poput „next heading“, „zoom in“, „read“, „help“ (i rumunjski ekvivalenti). U Chromeu zvuk obrađuje govorna usluga preglednika; Firefox je nema.
- **Sažetak, pojednostavljeni tekst, pojmovnik** (Alt+Shift+Y): sažetak statističkim odabirom rečenica (nije UI; koristi lokalni model Chromea samo ako je „Lokalni UI“ uključen i dostupan), pojednostavljenje koje samo dijeli duge rečenice, pojmovnik kratica definiranih na stranici plus dugih riječi (s lokalnim rječnikom ako je uvezen).
- **Opisi za slike bez alt**: iz natpisa, naslova, teksta poveznice ili naziva datoteke; označeno kao „automatski generirano“. Ne analizira sliku.
- **Titlovi uživo** (Alt+Shift+C): samo govor koji hvata mikrofon, a ne zvuk koji se reproducira u videozapisima ili na stranici.
- **Novi profili**: starije osobe, tremor/motorika, fotoosjetljivost, ADHD/usredotočenost.
- **Pravila web-mjesta**: izvoz/uvoz kao JSON ili popis domena za isključivanje.
- **Izvješće revizije**: HTML, CSV ili JSON s preslikavanjem na WCAG 2.2 / EN 301 549, prijedlozima ispravaka i usporedbom sa spremljenom osnovnom linijom.
- **CI način**: `python tools/claritas_ci.py https://example.com --format all --max-errors 0` (izlazni kod 1 iznad praga). Pokriva samo automatska pravila Claritasa.
- **Provjereno (Chromium, stvarno proširenje)**: 36 provjera u `test/t14_v17.py` (navigacija, popis, reflektor, parser glasovnih naredbi, alt, sažetak/pojmovnik, izvješća, profili, uvoz pravila, ploča privatnosti, čišćenje pri isključivanju). **Nije provjereno**: prepoznavanje govora sa stvarnim govorom (samo pokretanje/zaustavljanje i parser naredbi), titlovi uživo sa stvarnim govorom, moduli u Firefoxu/Safariju.

[Security](SECURITY.md) · [Governance](GOVERNANCE.md) · [Contributing](CONTRIBUTING.md) · [Contrast benchmark](tools/contrast_benchmark.py)

## Dodatni moduli (v1.6)
Svi su isključeni prema zadanim postavkama; uključite ih u skočnom prozoru → „Dodatni moduli“. Ništa ne šalje podatke izvan preglednika.
- **Vrste riječi u čitaču** (rumunjski i engleski): imenica ─, glagol ╌, pridjev ┈, prilog ═ (različiti stilovi podcrtavanja, ne samo boja). Heuristički, približno.
- **Dodatna pravila revizije**: nevažeća ARIA uloga, neispravne ARIA reference, polja obrasca bez oznake, nedostajući/udvostručeni `main`, element koji može primiti fokus unutar `aria-hidden`, blokirano zumiranje, videozapis bez titlova, SVG bez naziva, ugniježđeni interaktivni elementi, nema poveznice za preskakanje (skip link).
- **Lokalni rječnik**: uvozite datoteku JSON `{"word":"definition"}` ili TSV (najviše 4 MB); gumb 📖 na traci odabira prvo traži ondje, zatim otvara mrežni rječnik.
- **Sinkronizacija postavki** putem `storage.sync` preglednika (samo postavke i pravila po web-mjestu; ne rječnik, snimke zaslona ni snimke). Pobjeđuje posljednja promjena.
- **Lokalni OCR** (zasebni `claritas-chromium-ocr.zip` / `claritas-firefox-ocr.zip`, ~20 MB): uključen Tesseract.js s jezičnim podacima za svih 8 jezika; stranica `ocr.html` (gumb u skočnom prozoru). Automatski provjereno samo u Chromiumu; Firefox i Safari: nije provjereno (Safari ne dobiva OCR paket).
