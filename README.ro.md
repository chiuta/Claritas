# Claritas

[English](README.md) · **Română** · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md)

**Versiune: 1.11.1 · Ultima actualizare: 2026-12-26**

Extensie gratuită de accesibilitate all-in-one. Fără telemetrie, fără conturi, fără cereri de rețea automate: totul rămâne în browserul tău. Extensia trimite o cerere proprie doar când apeși „Caută versiune nouă”.

Nu este un instrument de conformitate: îmbunătățește citirea pentru utilizator și nu face un site conform WCAG.

## Ce face
- **Mod simplu** (popup): doar contrast și mărime, pentru cei copleșiți de multe opțiuni; alegerea se reține.
- **Corecție automată a contrastului (WCAG AA/AAA)**: măsoară contrastul real text/fundal și ajustează doar textul insuficient, inclusiv câmpurile dezactivate. Din 1.8.1 tratează și textul de pe imagini de fundal (culoarea medie a imaginilor de pe aceeași origine sau data:, altfel alb/negru prudent plus halou); pictogramele mici nu sunt tratate ca fundal. Popup (1.9): căutare în toate setările (`/` sau Ctrl+K), acțiuni rapide (tema următoare, citire cu voce tare, mărime text), bară de tab-uri lipicioasă cu navigare din săgeți, ultimul tab reținut.
- **Teme cu contrast mare**, filtre de culoare, **daltonism** (corecție și simulare), filtru de lumină albastră, simulator de vedere.
- **Text**: zoom pagină, mărime, spațieri, fonturi (prietenos cu dislexia, Lexend, Atkinson Hyperlegible), aliniere la stânga.
- **Citire**: riglă, mască, lupă, mod cititor, citire rapidă, citire cu voce (voci locale), evidențieri cu export.
- **Motricitate și control**: ținte de clic mari, clic prin menținere, scanare cu un singur buton, etichete numerotate, deblocare lipire.
- **Calm și stabilitate**: ascunde bannere și ferestre pop-up, reflow, oprește GIF-urile, păstrează focusul vizibil.
- **Audit WCAG 2.2** cu monitorizare continuă și verificări manuale.
- **Captură de ecran locală** (zonă vizibilă, regiune, toată pagina, element) cu adnotări, acoperire automată a datelor personale (inclusiv în cadre și shadow DOM) și un ZIP cu PNG + descriere (.md).
- **Înregistrare locală a ecranului** cu inele la clic, taste afișate și jurnal de acțiuni WebVTT.
- **Profile**, setări per site, export/import JSON, politici de întreprindere (managed storage).
- **Caută versiune nouă** (buton în partea de jos a ferestrei popup): cere de la `api.github.com` lista de versiuni Claritas și spune dacă există una mai nouă. Nu descarcă și nu instalează nimic.
- **8 limbi**: English, Română, Français, Italiano, Español, Português, Deutsch, Magyar.

## Noutăți în 1.11

Toate sunt oprite implicit (popup → Mai mult → „Unelte noi (v1.11)”; pașaportul este în fila Profile). Totul rulează local.

- **Continuă pe alt dispozitiv**: un cod QR cu adresa paginii și poziția de citire (legătură cu fragment de text). Fără server.
- **Corecții ca CSS**: exportă corecțiile de culoare aplicate de Claritas ca foaie de stil pentru dezvoltatorul site-ului.
- **Sesizare către proprietarul site-ului**: un mesaj gata de editat, cu problemele găsite, exemple, declarația de accesibilitate a site-ului și adresa de contact. Extensia nu trimite nimic.
- **Bandă de citire**: textul de sub cursor sau din focus, afișat mare într-o fâșie fixă.
- **Semaforul paginii**: o notă de efort de la 0 la 100 pe pictogramă; opțional, mod calm automat pe paginile roșii.
- **Ajutoare după tipul paginii**: formularele, articolele, tabelele și paginile video primesc ajutoare diferite.
- **Propuneri din gesturi**: după măriri sau recitiri repetate, câte o singură propunere; se pot opri definitiv.
- **Peisaj sonor**: semnale scurte pentru titluri, câmpuri și zone la derulare, plus un rezumat vorbit al paginii.
- **Contrast din pixelii afișați**: pentru text peste imagini sau video, măsurat pe o captură locală a zonei vizibile.
- **Pașaport de setări**: un cod scurt, care se poate tasta, sau un cod QR duce setările pe alt calculator; modul oaspete readuce setările de dinainte la repornirea browserului.

Formula notei: timp de citire (2,5 puncte pe minut, cel mult 25) + mișcare (5 pentru fiecare animație fără sfârșit, 8 pentru fiecare redare automată, cel mult 25) + elemente fixe care acoperă cel puțin 15 % din fereastră (10 fiecare, cel mult 20) + ponderea textelor cu contrast insuficient × 80 (cel mult 20) + cadre încorporate (2 fiecare, cel mult 10). Verde sub 35, galben 35–64, roșu de la 65. Este o estimare, nu o măsură de conformitate.

Limite: legăturile cu fragment de text depind de browser; verificarea din pixeli acoperă doar zona vizibilă, iar textul poate pâlpâi o clipă; modul oaspete readuce setările, dar nu șterge evidențierile sau notele făcute între timp; niciuna dintre uneltele noi nu a fost testată cu utilizatori sau cu cititoare de ecran.

## Instalare

Alege pachetul potrivit browserului (în folderul `dist/` sau în fișierele de versiune):

| Pachet | Browsere |
|---|---|
| `claritas-chromium.zip` | Chrome, Edge, Opera / Opera GX, Brave, Vivaldi, Arc, Dia, Comet, Yandex, Whale și alte browsere Chromium (testat direct doar Chromium, Edge, Brave) |
| `claritas-firefox.zip` | Firefox (desktop 115+ și Android 120+), LibreWolf, Zen, Floorp, Waterfox, Mullvad Browser |
| `claritas-safari-source.zip` | Safari macOS / iOS / iPadOS (necesită un Mac cu Xcode) |
| `claritas-firefox-legacy.zip` | Firefox 91–114 (ESR 91/102) — Browsere mai vechi (experimental, Manifest V2; neverificat pe browsere vechi reale) |
| `claritas-safari-legacy-source.zip` | Safari 14–15 (necesită un Mac cu Xcode) — Browsere mai vechi (experimental, Manifest V2; neverificat pe browsere vechi reale) |

Versiunile minime declarate (88 / 115 / 120) **nu sunt testate**; verificat doar pe versiunile curente.

- **Familia Chromium**: dezarhivează, deschide pagina de extensii (`chrome://extensions`, `edge://extensions`, `opera://extensions`…), activează *Mod dezvoltator*, alege *Încarcă extensie despachetată* și selectează folderul.
- **Firefox**: `about:debugging#/runtime/this-firefox` → *Load Temporary Add-on* → `manifest.json`. Pentru instalare permanentă, semnează-l ca add-on nelistat pe addons.mozilla.org (ID `claritas@trom.tf`).
- **Safari**: pe un Mac cu Xcode rulează `./build-safari.sh` din sursa dezarhivată, apoi activează-l în Safari → Setări → Extensii.
- **Mobil**: Firefox Android (prin colecție personalizată de add-on-uri), Edge Android și Samsung Internet (neverificat real). Chrome, Brave și Opera pe Android nu acceptă extensii.

## Scurtături

`Alt+Shift+O` pornit/oprit · `D` temă · `L` citire cu voce · `G` riglă (aceste 4 se pot schimba din setările de scurtături ale browserului; popup-ul are un buton pentru asta). Scurtăturile din pagină `Alt+Shift+P` (meniul de captură), `H` (etichete numerotate), `S` (scanare) și `M` sunt fixe și nu apar în setările browserului.

## Confidențialitate

Fără telemetrie, fără conturi, fără servere proprii. Capturile și înregistrările se creează și se salvează local, în browser. Cererile de rețea apar doar la acțiunea ta explicită: butonul de definiție deschide dexonline.ro sau Wiktionary într-o filă nouă, cu cuvântul selectat, iar butonul „Caută versiune nouă” contactează `api.github.com`, care îți vede adresa IP.

## Limite cunoscute

- Safari și Samsung Internet nu au politici de întreprindere (managed); Firefox Android nu are înregistrare de ecran.
- Safari iOS poate decupa capturile; folosește captura de regiune sau de element.
- Testat automat în CI pe browserele actuale din familia Chromium și pe Firefox; pentru Safari și celelalte browsere, vezi în fluxul CI ce rulează și ce nu. Netestat cu cititoare de ecran.
- Verificarea de versiune e testată în Node și în Chromium cu răspunsuri GitHub simulate; netestată în Firefox și Safari.

## Rezultate măsurate

Măsurat pe pagini reale (CI, Chrome for Testing, 20 de pagini publice care se încarcă la fel și fără extensie): regula independentă axe-core pentru contrast a raportat 292 de elemente care pică fără Claritas și 0 cu Claritas (11 din cele 20 de pagini nu aveau niciunul de la început). O rulare anterioară, pe un set ușor diferit de pagini (paginile se schimbă între rulări), a lăsat 11 elemente nereparate și o pagină cu un element în plus care pică, deci „zero” nu este garantat. Nemăsurat: text peste imagini sau degrade, stările la trecerea cursorului sau la focalizare, conținut încărcat mai târziu, pagini după autentificare. Aceasta nu este o dovadă de conformitate.

[`tools/contrast_benchmark.py`](tools/contrast_benchmark.py) · [workflow](.github/workflows/benchmark.yml)

## Licență

Apache-2.0 — drepturi de autor Alexandru-Ionuț Chiuță (Alexio).

## Susținere

Dacă Claritas te ajută, poți sprijini munca: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

Politica de confidențialitate: [PRIVACY.ro.md](PRIVACY.ro.md)

Site: https://claritas.chiuta.ro

Install: https://claritas.chiuta.ro/#instalare · `install/install.sh` · `install/install.ps1`

## Module opționale (v1.8)
Toate sunt oprite implicit (popup → «Mai mult» → «Module opționale (v1.8)»). Totul rulează local; nimic nu este trimis nicăieri.
- **Inspector de contrast** (Alt+Shift+I): arăți sau focalizezi un text și vezi culorile reale, raportul, AA/AAA și o corecție sugerată; clic pentru a fixa.
- **Harta ordinii de tab** (Alt+Shift+T): insigne numerotate în ordinea tab, nume accesibil și rol pentru fiecare control, cu probleme (fără nume, tabindex pozitiv, aria-hidden pe element focalizabil, salturi înapoi).
- **Listă de citit și note** (Alt+Shift+B): salvează pagini, text selectat și note în browser; export Markdown/JSON, import JSON.
- **CSS propriu pe site** (Alt+Shift+U): stocat local; `@import` și adresele externe sunt eliminate; fragmente de pornire (bare statice, linkuri subliniate, spațiere, ascunde bannere).
- **Formule** (Alt+Shift+Q): descrieri vorbite pentru MathML (fracții, puteri, radicali, sume, litere grecești; română și engleză) și citire cu voce.
- **Ghid de voci** (popup → Voce): clasează vocile pentru limba ta, cele locale înaintea celor online, cu buton de ascultare.
- **IA locală** (Alt+Shift+A, clasa B): întrebări despre pagină și descrieri sugerate pentru imagini prin Prompt API din Chrome (Chrome 148+ cu modelul local). Doar cu acordul tău; marcate «generat automat». Netestat cu un model real.
- **Pachete opționale**: `-axe` adaugă auditul axe-core (MPL-2.0), iar `-pdf` un cititor PDF local (pdf.js, Apache-2.0: cuprins, căutare, teme, citire cu voce, salvare .txt). Se construiesc cu `tools/fetch_vendor.sh`, apoi `python build.py`.
- **Verificat (Chromium, extensie reală)**: `test/t15_v18.py`. Verificările pentru Firefox sunt în `test/ff_selenium.py`. Confirmat în CI (12.11.2026): Edge și Opera (Linux) cu același fișier, iar verificările Firefox din `test/ff_selenium.py` pe Linux și Windows (stabil, ESR, beta, nightly, developer edition); Firefox pe macOS nu a rulat (limită GitHub). Neacoperit: Safari, un model local real, descărcarea fișierelor .md/.json.

## Module opționale (v1.7)
Toate sunt oprite implicit (popup → «Mai mult» → «Module opționale (v1.7)»). Nu există telemetrie; butonul «Ce părăsește browserul?» citește codul extensiei și listează adresele și apelurile de rețea găsite.
- **Navigare rapidă**: Alt+Shift+J/K titlu următor/anterior, M/N reper următor/anterior, L listă filtrabilă de repere, titluri și linkuri, G spotlight pe paragraf; focus mărit și vizibil.
- **Control vocal** (Alt+Shift+V): comenzi precum „next heading”, „titlul anterior”, „zoom in”, „citește”, „ajutor”. În Chrome, sunetul este prelucrat de serviciul de recunoaștere vocală al browserului; Firefox nu are această funcție.
- **Rezumat, text simplificat, glosar** (Alt+Shift+Y): rezumat prin selecția statistică a propozițiilor (nu AI; folosește modelul local din Chrome doar dacă «AI local» e pornit și disponibil), simplificare care doar împarte propozițiile lungi, glosar de abrevieri definite în pagină și cuvinte lungi (cu dicționarul local, dacă e importat).
- **Descrieri pentru imagini fără alt**: din legendă, titlu, textul linkului sau numele fișierului; marcate „generat automat”. Nu analizează imaginea.
- **Subtitrări live** (Alt+Shift+C): doar vorbirea captată de microfon, nu sunetul din filme sau din pagină.
- **Profiluri noi**: vârstnici, tremor/mobilitate, fotosensibilitate, ADHD/concentrare.
- **Reguli pe site**: export/import JSON sau listă de domenii de dezactivat.
- **Raport de audit**: HTML, CSV sau JSON cu corespondență WCAG 2.2 / EN 301 549, sugestii de reparare și comparare cu o referință salvată.
- **Mod CI**: `python tools/claritas_ci.py https://exemplu.ro --format all --max-errors 0` (cod de ieșire 1 dacă pragul e depășit). Acoperă doar regulile automate Claritas.
- **Verificat (Chromium, extensia reală)**: 36 de verificări în `test/t14_v17.py` (navigare, listă, spotlight, parser de comenzi vocale, alt, rezumat/glosar, rapoarte, profiluri, import de reguli, panou de confidențialitate, curățare la dezactivare). **Neverificat**: recunoașterea vocală cu voce reală (doar pornirea/oprirea și parserul de comenzi), subtitrările live cu voce reală, modulele pe Firefox/Safari.

## Module opționale (v1.6)
Toate sunt oprite implicit și se pornesc din popup → «Module opționale». Nimic nu trimite date în afara browserului.
- **Părți de vorbire în Cititor** (română și engleză): substantiv ─, verb ╌, adjectiv ┈, adverb ═ (subliniere diferită, nu doar culoare). Euristic, aproximativ.
- **Reguli suplimentare de audit**: rol ARIA invalid, referințe ARIA rupte, câmpuri fără etichetă, lipsă/duplicare `main`, element focalizabil în `aria-hidden`, zoom blocat, video fără subtitrări, SVG fără nume, elemente interactive imbricate, lipsă link „sari la conținut”.
- **Dicționar local**: importi tu un fișier JSON `{"cuvânt":"definiție"}` sau TSV (max. 4 MB); butonul 📖 din bara de selecție caută întâi acolo, apoi deschide dicționarul online.
- **Sincronizare setări** prin `storage.sync` al browserului (doar setările și regulile per site; nu dicționarul, capturile sau înregistrările). Câștigă modificarea cea mai recentă.
- **OCR local** (pachet separat `claritas-chromium-ocr.zip` / `claritas-firefox-ocr.zip`, ~20 MB): Tesseract.js împachetat, cu date de limbă pentru cele 8 limbi; pagina `ocr.html` (buton în popup). Verificat automat doar în Chromium; Firefox și Safari: neverificat (Safari nu primește pachetul OCR).

## Verificare v1.5.5 — browsere reale (CI)
- Testat automat în GitHub Actions (Playwright/Selenium): Chromium, Edge și Brave pe Linux cu toate cele 10 fișiere de test trecute; Opera 140 pe Linux: verificat în CI pentru v1.7.0 (toate cele 12 fișiere de test); Vivaldi pornește, dar conexiunea automată de depanare expiră, deci **nu e verificat**; Chromium/Edge pe Windows și macOS; Firefox (latest, ESR, beta, nightly, developer edition; Linux/Windows/macOS) cu 17 verificări trecute pe fiecare. Profilurile emulate (Samsung/Chrome/Edge/Opera Android, Yandex, Whale, Arc, High Contrast, mod întunecat, mișcare redusă, zoom 200 %) sunt doar emulări de engine, nu browsere reale. Rezultatele rulărilor Chrome for Testing/profiluri nu sunt arhivate ca artefacte, deci nu sunt demonstrate aici.
- Dispozitive reale/simulatoare (job `real-devices`): pagina de test încarcă scripturile de conținut ale extensiei cu un API `chrome` simulat și măsoară contrastul — verifică motorul și logica, **nu** extensia instalată (fără manifest, permisiuni, background). Rezultate v1.5.5: Safari macOS 27.2 real — trecut (contrast 1,9 → 7,1; temă; oprit); Firefox 162 pe Android 14 (emulator) — trecut (instalare add-on + injectare + contrast 7,1/7,2); Chrome 113 pe Android 14 — trecut; Safari 26.2 în Simulator iPhone și iPad — trecut. Un bug real găsit și reparat cu ocazia asta: la pagini cu tranziții CSS pe culoare (sau cu «reduce motion» în sistem) corecția de contrast se pierdea la a doua trecere.
- Neverificat: Samsung Internet real (APK-ul se prăbușește sub translarea ARM → x86 din emulator; doar emulat); extensia **activată** în Safari real macOS și iOS/iPadOS (activarea cere parolă de administrator și dialoguri de sistem care blochează automatizarea); Chrome ramura brandată (ignoră `--load-extension`; testat prin Chromium/Chrome for Testing); versiunile minime declarate (Chromium 109, Firefox 140) nu au fost testate sub versiunile curente.
- Corecții: popup-ul nu mai depășește lățimea în germană cu fonturi late; măștile de confidențialitate din cadre rămân negre în High Contrast (`forced-color-adjust:none`); Safari: eliminat `match_about_blank` (neacceptat).

## Audit v1.5.3 → v1.5.4
- Cadrele sandbox (opace) sunt acum acoperite la captură (`match_origin_as_fallback`); iframe-urile din shadow DOM la fel (masca se trimite mereu).
- Descrierile din magazin ≤ 132 caractere în toate cele 8 limbi.
- Încărcarea limbilor: la eșec nu se mai reîncearcă la nesfârșit; `t()` nu mai interpretează `$&` din valori și ignoră coduri de limbă ostile.
- WebM: durata se scrie doar dacă fișierul nu are SeekHead și Segment cu dimensiune necunoscută (altfel nu se atinge).
- Mesajul de încărcare a limbii pleacă doar din cadrul de sus.

## Noutăți v1.5.2 — 8 limbi și alternative la limitele browserelor
- Interfață și documentație în 8 limbi (EN, RO, FR, IT, ES, PT, DE, HU); limbile noi se încarcă la cerere, din pachet, fără rețea.
- Cadrele (iframe) din alte origini își acoperă singure datele personale la captură; un singur ZIP (PNG + .md) în loc de două descărcări; durata scrisă în fișierul WebM; PNG original neatins când imaginea nu e modificată (Brave); acoperirea citește și valorile câmpurilor și shadow DOM deschis.
- Popup: buton pentru acordarea accesului la toate site-urile, buton către setările de scurtături, înregistrarea dezactivată unde browserul nu o suportă.
- Recorder: avertizare la închiderea filei, oprire automată la 2 h, puls anti-sesiune blocată.

## Noutăți v1.5 — captură de ecran și înregistrare, 100 % locale
- **Captură** (popup → Instrumente, sau Alt+Shift+P în pagină): zona vizibilă, regiune, toată pagina (derulare automată și lipire; barele fixe apar o singură dată), un element (alegere cu mouse sau tastatură), cu întârziere de 5 s pentru meniuri.
- **Acoperire automată a datelor personale** (e-mail, telefon RO, CNP, IBAN, card cu verificare Luhn, câmpuri de parolă): negru plin în imaginea finală, se poate dezactiva.
- **Editor** cu săgeată, dreptunghi, evidențiere, neclaritate, acoperire neagră, text, pași numerotați, creion — complet utilizabil de la tastatură (cursor virtual). Export PNG, clipboard sau **PNG + .md** cu descriere alternativă, pași, titluri vizibile și textul alt al imaginilor.
- **Înregistrare ecran** (pagina `recorder.html`): filă/fereastră/ecran, microfon și sunet, calitate la alegere; în pagină apar inele la clic, tastele apăsate (nu textul tastat în câmpuri), parolele sunt estompate, Alt+Shift+M pune marcaje. Rezultă video și **jurnal de acțiuni .vtt** (clic, taste, marcaje, pagini) — transcript accesibil al demonstrației.
- Nicio cerere de rețea, nimic încărcat; fișierele merg direct în Descărcări. Pe pagini file:// Chrome cere „Permite accesul la URL-uri de fișiere".
- Limite: pagini interne (chrome://, magazinul de extensii) nu pot fi capturate; derulare pe containere interne doar pentru cel mai mare container; înregistrarea cu MediaRecorder în Safari/Firefox neverificată.

## Noutăți v1.4
- **Preferințe de sistem**: respectă `forced-colors`, `prefers-contrast`, `prefers-reduced-motion`, `prefers-reduced-transparency` (setare „osPrefs").
- **Fonturi încorporate** (SIL OFL): Lexend, Atkinson Hyperlegible, OpenDyslexic — încărcate prin FontFace, fără dependență de CSP-ul paginii. OpenDyslexic nu are ă/ș/ț: se folosește Lexend pentru ele.
- **Calm și stabilitate**: mod calm (cookie/pop-up/chat/redare automată), bare fixe dezlipite, focus care nu dispare sub bare fixe, reflow, GIF-uri înghețate, profil „Calm".
- **Motricitate**: etichete numerotate (Alt+Shift+H), scanare cu un singur comutator (Alt+Shift+S), lipire/copiere deblocată, buton plutitor, marcaj pentru linkuri externe/descărcări.
- **Media și voce**: subtitrări mari, viteză media, voci locale preferate, limba vocii detectată din text, text alternativ vizibil.
- **Lectură**: silabe, focus pe rânduri, indice LIX, font Lexend/Atkinson; rezumat/traducere cu AI local Chrome (opțional, doar dacă modelul e deja descărcat).
- **Audit**: WCAG 2.2 (focus acoperit, spațiere text 1.4.12, autocomplete parolă), audit continuu, listă de verificări manuale.
- **Simulări**: strălucire, astigmatism, dislexie (litere amestecate).
- **Politică de administrare** (`storage.managed`): proprietăți JSON `defaults`, `enforce`, `sites`; setările impuse sunt blocate în popup. Neverificat pe un Chrome cu politici reale.
- Teste: `test/t7_v14.py` (+ regresii t2–t6). 

## Noutăți v1.3 (studiu comparativ → funcții clean-room)


Adăugat: voce cu evidențiere pe propoziție/cuvânt, pauză/anterior/următor, ton și alegere voce, citire la hover; **mod lectură** (bionic, fir de culoare pe rânduri, RSVP, teme/fonturi/lățime); **evidențiator persistent** (4 culori, export Markdown); bară de acțiuni la selecție; **ascundere elemente** cu click; **audit de accesibilitate** (21 de tipuri de constatări) + structura paginii + statistici de lizibilitate; derulare automată; click prin staționare (dwell); ținte mari; inel în jurul cursorului; folii colorate; rotire nuanță; simulatoare de vedere (încețoșare, cataractă, tubular, pierdere centrală); programare automată a temei (oră / sistem); mod listă albă; moștenire pe subdomenii; lățime maximă paragraf; oprire sunet la redare automată; profiluri „Abilități motorii” și „Citire confortabilă”.
Corecție: limita contrastului din setări era 150 % deși interfața permite 200 %.
Teste noi: `test/t5_features.py`, `test/t6_popup_tools.py`.

## Jurnal audit adversarial (v1.2)

Defecte confirmate și corectate:
- **Injecție CSS** prin culorile temei personalizate și prin fișierul JSON importat (valori nevalidate ajungeau în foaia de stil). Acum orice setare trece prin `CLR.sanitize` (liste albe, limite numerice, culori doar `#rgb/#rrggbb`) la citire, la import și la aplicare.
- **Crash la `cb` invalid** (`cbMatrix` arunca excepție și oprea `apply()`); valori numerice `NaN`/`Infinity` în CSS; chei `__proto__`/`constructor` în `sites`.
- **Lupa** putea afișa mărit valoarea câmpurilor de parolă / card (`autocomplete=cc-*`, OTP) — acum excluse.
- **Limba**: o setare per-site copiată suprascria selectorul de limbă; acum limba e mereu globală.
- **Stivă depășită** pe DOM foarte adânc (`effBg` recursiv) → iterativ; o eroare la un nod nu mai abandonează tot parcursul paginii.
- **Performanță**: parcurgeri duplicate (dedupe pe rădăcini), limită de noduri, scrieri în storage grupate (glisoare), fără furtună de re-aplicări.
- **Context orfan** după actualizarea/reîncărcarea extensiei: scriptul se oprește curat, fără erori.
- **Contrast la hover**: regula `:not(:hover)` lăsa elemente cu contrast slab la trecerea mouse-ului → eliminată.
- Iframe-uri: respectă acum setarea per-site a paginii-gazdă (unde `ancestorOrigins` există); TTS: limbă validată, pornire întârziată după `cancel()` (bug Chrome); export: ancoră atașată în DOM (Firefox); import limitat la 1 MB.

Teste: `test/t4_hostile.py` (setări corupte/ostile, CSS injection, parole, shadow DOM, DOM adânc, per-site, teardown, dark+daltonism+overlay) + t1–t3 — toate trec în Chrome real. Neverificat: Safari, Opera, Firefox rulat efectiv (doar lint + compilare pe ținte vechi).

Limite rămase (nu se pot rezolva fiabil): rădăcini shadow *closed* inaccesibile; elemente cu `background-image: url()` sunt sărite (contrast necunoscut); `url(#clr-cb)` poate eșua cu `<base href>` sau după `pushState` în unele pagini; atributele `data-clr-*` și `#clr-style` sunt detectabile de pagină; exportul de setări conține lista site-urilor cu setări proprii.

## Limite cunoscute
- Paginile interne ale browserului (`chrome://`, `about:`, magazinele de extensii, vizualizatorul PDF) nu pot fi modificate de extensii.
- Fundalurile cu **imagini** (nu gradiente) nu pot fi măsurate; temele de contrast mare le elimină.
- Fontul „prietenos cu dislexia” folosește OpenDyslexic / Lexend / Atkinson Hyperlegible dacă sunt instalate în sistem.
- Pe browserele fără API pentru zoom (`tabs.setZoom`) și fără scurtături (unele mobile) aceste comenzi lipsesc automat.
- Vezi „Verificare v1.5.5” pentru ce a fost și ce nu a fost testat pe fiecare browser.

[Security](SECURITY.md) · [Governance](GOVERNANCE.md) · [Contributing](CONTRIBUTING.md) · [Contrast benchmark](tools/contrast_benchmark.py)

## Structură
`extension/` sursa comună · `manifests/` manifest per familie de browsere · `build.py` generează `dist/*.zip` · `test/` scripturi Playwright.
