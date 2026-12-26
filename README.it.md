# Claritas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · **Italiano** · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md)

**Versione: 1.11.1 · Ultimo aggiornamento: 2026-12-26**

Estensione di accessibilità tutto-in-uno, gratuita. Nessuna telemetria, nessun account, nessuna richiesta di rete automatica: tutto resta nel tuo browser. L’estensione invia una richiesta propria solo quando premi «Cerca una nuova versione».

Non è uno strumento di conformità: migliora la lettura per l'utente e non rende un sito conforme alle WCAG.

## Cosa fa
- **Modalità semplice** (popup): solo contrasto e dimensione, per chi si perde tra troppe opzioni; la scelta viene ricordata.
- **Correzione automatica del contrasto (WCAG AA/AAA)**: misura il contrasto reale testo/sfondo e regola solo il testo insufficiente, compresi i campi disabilitati. Dalla 1.8.1 gestisce anche il testo su immagini di sfondo (colore medio delle immagini della stessa origine o data:, altrimenti scelta prudente bianco/nero con alone); le piccole icone non sono trattate come sfondi. Popup (1.9): ricerca in tutte le impostazioni (`/` o Ctrl+K), azioni rapide (tema successivo, lettura ad alta voce, dimensione del testo), barra delle schede fissa con navigazione da frecce, ultima scheda ricordata.
- **Temi ad alto contrasto**, filtri colore, **daltonismo** (correzione e simulazione), filtro luce blu, simulatore di visione.
- **Testo**: zoom, dimensione, spaziatura, caratteri (adatto alla dislessia, Lexend, Atkinson Hyperlegible), allineamento a sinistra.
- **Lettura**: righello, maschera, lente, modalità lettura, lettura veloce, lettura ad alta voce (voci locali), evidenziazioni con esportazione.
- **Motricità e controllo**: bersagli di clic grandi, clic con permanenza, scansione a pulsante singolo, etichette numerate, sblocco dell’incolla.
- **Calma e stabilità**: nasconde banner e pop-up, riflusso, ferma le GIF, mantiene il focus visibile.
- **Verifica WCAG 2.2** con monitoraggio continuo e controlli manuali.
- **Schermata locale** (area visibile, regione, pagina intera, elemento) con annotazioni, copertura automatica dei dati personali (anche nei frame e nello shadow DOM) e ZIP con PNG + descrizione (.md).
- **Registrazione locale dello schermo** con anelli al clic, tasti mostrati e registro delle azioni WebVTT.
- **Profili**, impostazioni per sito, esportazione/importazione JSON, criteri aziendali (managed storage).
- **Cerca una nuova versione** (pulsante in fondo al popup): chiede a `api.github.com` l’elenco delle versioni di Claritas e dice se ne esiste una più recente. Non scarica e non installa nulla.
- **8 lingue**: English, Română, Français, Italiano, Español, Português, Deutsch, Magyar.

## Novità della 1.11

Tutto è disattivato per impostazione predefinita (popup → Altro → «Nuovi strumenti (v1.11)»; il passaporto è nella scheda Profili). Tutto funziona in locale.

- **Continua su un altro dispositivo**: un codice QR con l’indirizzo della pagina e la posizione di lettura (link con frammento di testo). Nessun server.
- **Correzioni come CSS**: esporta le correzioni di colore applicate da Claritas come foglio di stile per lo sviluppatore del sito.
- **Segnalazione al proprietario del sito**: un messaggio pronto da modificare, con i problemi trovati, esempi, la dichiarazione di accessibilità del sito e l’indirizzo di contatto. L’estensione non invia nulla.
- **Striscia di lettura**: il testo sotto il puntatore o a fuoco, mostrato in grande in una barra fissa.
- **Semaforo della pagina**: un punteggio di sforzo da 0 a 100 sull’icona; facoltativa, la modalità calma automatica sulle pagine rosse.
- **Aiuti in base al tipo di pagina**: moduli, articoli, tabelle e pagine video ricevono aiuti diversi.
- **Suggerimenti dai gesti**: dopo zoom o riletture ripetuti, un solo suggerimento ciascuno; si possono disattivare per sempre.
- **Paesaggio sonoro**: brevi segnali per titoli, campi e aree durante lo scorrimento, più un riepilogo vocale della pagina.
- **Contrasto dai pixel visualizzati**: per il testo su immagini o video, misurato su una cattura locale dell’area visibile.
- **Passaporto delle impostazioni**: un codice breve da digitare, o un codice QR, porta le impostazioni su un altro computer; la modalità ospite ripristina le impostazioni precedenti al riavvio del browser.

Formula del punteggio: tempo di lettura (2,5 punti al minuto, al massimo 25) + movimento (5 per ogni animazione senza fine, 8 per ogni riproduzione automatica, al massimo 25) + elementi fissi che coprono almeno il 15% della finestra (10 ciascuno, al massimo 20) + quota di testi con contrasto insufficiente × 80 (al massimo 20) + riquadri incorporati (2 ciascuno, al massimo 10). Verde sotto 35, giallo 35–64, rosso da 65. È una stima, non una misura di conformità.

Limiti: i link con frammento di testo dipendono dal browser; il controllo dai pixel copre solo l’area visibile e il testo può lampeggiare un attimo; la modalità ospite ripristina le impostazioni ma non cancella evidenziazioni o note fatte nel frattempo; nessuno dei nuovi strumenti è stato provato con utenti o con lettori di schermo.

## Installazione

Scegli il pacchetto adatto al tuo browser (cartella `dist/` o file della release):

| Pacchetto | Browser |
|---|---|
| `claritas-chromium.zip` | Chrome, Edge, Opera / Opera GX, Brave, Vivaldi, Arc, Dia, Comet, Yandex, Whale e qualsiasi browser Chromium 88+ |
| `claritas-firefox.zip` | Firefox (desktop 115+ e Android 120+), LibreWolf, Zen, Floorp, Waterfox, Mullvad Browser |
| `claritas-safari-source.zip` | Safari macOS / iOS / iPadOS (serve un Mac con Xcode) |
| `claritas-firefox-legacy.zip` | Firefox 91–114 (ESR 91/102) — Browser più vecchi (sperimentale, Manifest V2; non verificato su browser vecchi reali) |
| `claritas-safari-legacy-source.zip` | Safari 14–15 (serve un Mac con Xcode) — Browser più vecchi (sperimentale, Manifest V2; non verificato su browser vecchi reali) |

Le versioni minime dichiarate (88 / 115 / 120) **non sono testate**; verificato solo sulle versioni attuali.

- **Famiglia Chromium**: decomprimi, apri la pagina delle estensioni (`chrome://extensions`, `edge://extensions`, `opera://extensions`…), attiva la *modalità sviluppatore*, scegli *Carica estensione non pacchettizzata* e seleziona la cartella.
- **Firefox**: `about:debugging#/runtime/this-firefox` → *Carica componente aggiuntivo temporaneo* → `manifest.json`. Per un’installazione permanente, firmalo come componente non elencato su addons.mozilla.org (ID `claritas@trom.tf`).
- **Safari**: su un Mac con Xcode esegui `./build-safari.sh` dai sorgenti decompressi, poi attivalo in Safari → Impostazioni → Estensioni.
- **Mobile**: Firefox Android (tramite una raccolta personalizzata di componenti), Edge Android e Samsung Internet (tramite i loro store). Chrome, Brave e Opera su Android non accettano estensioni.

## Scorciatoie

`Alt+Shift+O` attiva/disattiva · `D` tema · `L` lettura · `G` righello · `Alt+Shift+P` menu schermata · `Alt+Shift+H` etichette numerate · `Alt+Shift+S` scansione. Modificabili nelle impostazioni delle scorciatoie delle estensioni del browser (il popup ha un pulsante apposito).

## Privacy

Nessuna richiesta di rete automatica, nessuna telemetria, nessun account. Schermate e registrazioni vengono create e salvate localmente nel browser. Il pulsante «Cerca una nuova versione», in fondo al popup, contatta `api.github.com` solo quando lo premi; GitHub vede allora il tuo indirizzo IP.

## Limiti noti

- Safari e Samsung Internet non hanno criteri aziendali (managed); Firefox Android non ha la registrazione dello schermo.
- Safari iOS può ritagliare le schermate; usa l’acquisizione di regione o di elemento.
- Testato automaticamente in CI sui browser attuali della famiglia Chromium e su Firefox; per Safari e gli altri browser, vedi nel flusso CI che cosa viene eseguito e che cosa no. Non testato con lettori di schermo.
- La ricerca di versioni è testata in Node e in Chromium con risposte GitHub simulate; non testata in Firefox né in Safari.

## Risultati misurati

Misurato su pagine reali (CI, Chrome for Testing, 20 pagine pubbliche che si caricano allo stesso modo senza l’estensione): la regola di contrasto indipendente di axe-core ha segnalato 292 elementi non conformi senza Claritas e 0 con Claritas (11 pagine su 20 non ne avevano all’inizio). Un’esecuzione precedente, su un insieme di pagine leggermente diverso (le pagine cambiano da un’esecuzione all’altra), ha lasciato 11 errori e una pagina peggiorata di un solo elemento, quindi «zero» non è garantito. Non misurato: testo su immagini o sfumature, stati di hover e focus, contenuti caricati dopo, pagine dietro login. Non è una prova di conformità.

[`tools/contrast_benchmark.py`](tools/contrast_benchmark.py) · [workflow](.github/workflows/benchmark.yml)

## Licenza

Apache-2.0 — copyright Alexandru-Ionuț Chiuță (Alexio).

## Sostegno

Se Claritas ti è utile, puoi sostenere il lavoro: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

Informativa sulla privacy: [PRIVACY.md](PRIVACY.it.md)

Sito web: https://claritas.chiuta.ro

Install: https://claritas.chiuta.ro/#instalare · `install/install.sh` · `install/install.ps1`

Stato di verifica (v1.6.0): testato automaticamente in CI su Chromium, Edge, Brave, Firefox (più canali), Safari 27.2 reale su macOS, Safari 26.2 nel simulatore iPhone/iPad, Chrome 113 e Firefox 162 su Android 14 (emulatore). Verificato in CI su Linux per v1.7.0: Opera 140 (tutti i 12 file di test). Non verificato: Vivaldi (si avvia, ma la connessione di debug automatica va in timeout), Samsung Internet reale, l’estensione attivata in Safari/iOS reali, Chrome di marca. Alt+Shift+O/D/L/G sono modificabili nel browser; P/H/S/M sono fissi. Il pulsante di definizione apre dexonline.ro o Wiktionary solo al clic.

## Moduli opzionali (v1.8)
Tutti disattivati per impostazione predefinita (popup → «Altro» → «Moduli opzionali (v1.8)»). Tutto funziona in locale; nulla viene inviato altrove.
- **Ispettore del contrasto** (Alt+Maiusc+I): passa sopra o dai il focus a un testo per vedere colori reali, rapporto, AA/AAA e una correzione suggerita; clic per bloccare.
- **Mappa dell’ordine di tabulazione** (Alt+Maiusc+T): badge numerati nell’ordine di tabulazione, nome accessibile e ruolo di ogni controllo, con i problemi (senza nome, tabindex positivo, aria-hidden su elemento focalizzabile, salti indietro).
- **Lista di lettura e note** (Alt+Maiusc+B): salva pagine, testo selezionato e note nel browser; esporta in Markdown/JSON, importa JSON.
- **CSS personale per sito** (Alt+Maiusc+U): salvato localmente; `@import` e URL esterni rimossi; modelli (barre non fisse, link sottolineati, spaziatura, nascondi banner).
- **Formule** (Alt+Maiusc+Q): descrizioni parlate per MathML (frazioni, potenze, radici, somme, lettere greche; rumeno e inglese) e lettura ad alta voce.
- **Guida alle voci** (popup → Voce): classifica le voci per la tua lingua, locali prima delle online, con pulsante di ascolto.
- **IA locale** (Alt+Maiusc+A, classe B): domande sulla pagina e descrizioni di immagini suggerite tramite la Prompt API di Chrome (Chrome 148+ con modello locale). Solo con il tuo consenso; contrassegnate «generate automaticamente». Non testato con un modello reale.
- **Pacchetti opzionali**: `-axe` aggiunge l’audit axe-core (MPL-2.0) e `-pdf` un lettore PDF locale (pdf.js, Apache-2.0: indice, ricerca, temi, lettura, salva .txt). Si creano con `tools/fetch_vendor.sh` e poi `python build.py`.
- **Verificato (Chromium, estensione reale)**: `test/t15_v18.py`. I controlli per Firefox sono in `test/ff_selenium.py`. Confermato in CI (12/11/2026): Edge e Opera (Linux) con lo stesso file e i controlli Firefox di `test/ff_selenium.py` su Linux e Windows (stabile, ESR, beta, nightly, developer edition); Firefox su macOS non è stato eseguito (limite GitHub). Non coperti: Safari, un modello locale reale, il download dei file .md/.json.

## Moduli opzionali (v1.7)
Tutti sono disattivati di default (popup → «Altro» → «Moduli opzionali (v1.7)»). Nessuna telemetria; il pulsante «Cosa lascia il browser?» legge il codice dell’estensione ed elenca gli indirizzi e le chiamate di rete trovati.
- **Navigazione rapida**: Alt+Maiusc+J/K titolo successivo/precedente, M/N regione successiva/precedente, L elenco filtrabile di regioni, titoli e link, G spotlight sul paragrafo; focus ingrandito e visibile.
- **Controllo vocale** (Alt+Maiusc+V): comandi come «next heading», «zoom in», «read», «help». In Chrome l’audio è elaborato dal servizio vocale del browser; Firefox non lo ha.
- **Riassunto, testo semplificato, glossario** (Alt+Maiusc+Y): riassunto con selezione statistica delle frasi (non IA; usa il modello locale di Chrome solo se «IA locale» è attiva e disponibile), semplificazione che divide solo le frasi lunghe, glossario delle abbreviazioni definite nella pagina e delle parole lunghe (con il dizionario locale, se importato).
- **Descrizioni per immagini senza alt**: da didascalia, titolo, testo del link o nome file; contrassegnate «generato automaticamente». L’immagine non viene analizzata.
- **Sottotitoli dal vivo** (Alt+Maiusc+C): solo il parlato captato dal microfono, non l’audio di video o pagina.
- **Nuovi profili**: anziani, tremore/motricità, fotosensibilità, ADHD/concentrazione.
- **Regole per sito**: esporta/importa JSON o elenco di domini da disattivare.
- **Rapporto di audit**: HTML, CSV o JSON con corrispondenza WCAG 2.2 / EN 301 549, correzioni suggerite e confronto con un riferimento salvato.
- **Modalità CI**: `python tools/claritas_ci.py https://example.com --format all --max-errors 0` (codice di uscita 1 oltre la soglia). Copre solo le regole automatiche di Claritas.
- **Verificato (Chromium, estensione reale)**: 36 controlli in `test/t14_v17.py`. **Non verificato**: riconoscimento vocale con voce reale (solo avvio/arresto e parser dei comandi), sottotitoli dal vivo con voce reale, i moduli su Firefox/Safari.

[Security](SECURITY.md) · [Governance](GOVERNANCE.md) · [Contributing](CONTRIBUTING.md) · [Contrast benchmark](tools/contrast_benchmark.py)

## Moduli opzionali (v1.6)
Tutti disattivati di default (popup → «Moduli opzionali»); nulla esce dal browser. Parti del discorso nel Lettore (rumeno/inglese, euristico), regole di audit aggiuntive (ARIA, moduli, main, zoom, sottotitoli), dizionario locale (tuo JSON/TSV, max 4 MB), sincronizzazione delle impostazioni con `storage.sync` del browser (senza dizionario né registrazioni) e OCR locale nel pacchetto separato `claritas-*-ocr.zip` (~20 MB; verificato automaticamente solo in Chromium, Firefox/Safari non verificati).
