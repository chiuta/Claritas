# Claritas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · **Deutsch** · [Magyar](README.hu.md)

**Version: 1.11.1 · Letzte Aktualisierung: 2026-12-26**

Kostenlose Barrierefreiheits-Erweiterung „Alles in einem“. Keine Telemetrie, keine Konten, keine automatischen Netzwerkanfragen: Alles bleibt in Ihrem Browser. Die Erweiterung sendet nur dann selbst eine Anfrage, wenn Sie auf „Nach neuer Version suchen“ drücken.

Kein Konformitätswerkzeug: Es verbessert das Lesen für die Nutzer und macht eine Website nicht WCAG-konform.

## Funktionen
- **Einfacher Modus** (Popup): nur Kontrast und Größe, für alle, die viele Optionen überfordern; die Wahl wird gespeichert.
- **Automatische Kontrastkorrektur (WCAG AA/AAA)**: misst den tatsächlichen Text-/Hintergrundkontrast und passt nur unzureichenden Text an, auch deaktivierte Felder. Seit 1.8.1 behandelt sie auch Text auf Hintergrundbildern (Durchschnittsfarbe von Bildern gleicher Herkunft oder data:, sonst vorsichtige Wahl Weiß/Schwarz mit Halo); kleine Icons gelten nicht als Hintergrund. Popup (1.9): Suche in allen Einstellungen (`/` oder Strg+K), Schnellaktionen (nächstes Design, Vorlesen, Textgröße), fixierte Tab-Leiste mit Pfeiltasten-Navigation, letzter Tab wird gemerkt.
- **Hochkontrast-Designs**, Farbfilter, **Farbenblindheit** (Korrektur und Simulation), Blaulichtfilter, Sehsimulator.
- **Text**: Seitenzoom, Größe, Abstände, Schriften (legasthenie-freundlich, Lexend, Atkinson Hyperlegible), Linksausrichtung.
- **Lesen**: Lineal, Maske, Lupe, Lesemodus, Schnelllesen, Vorlesen (lokale Stimmen), Markierungen mit Export.
- **Motorik und Steuerung**: große Klickziele, Verweilklick, Ein-Tasten-Scanning, nummerierte Beschriftungen, Einfügen entsperren.
- **Ruhe und Stabilität**: blendet Banner und Pop-ups aus, Reflow, hält GIFs an, hält den Fokus sichtbar.
- **WCAG-2.2-Prüfung** mit laufender Überwachung und manuellen Checks.
- **Lokales Bildschirmfoto** (sichtbarer Bereich, Bereich, ganze Seite, Element) mit Anmerkungen, automatischer Abdeckung persönlicher Daten (auch in Frames und Shadow DOM) und ZIP mit PNG + Beschreibung (.md).
- **Lokale Bildschirmaufnahme** mit Klickringen, angezeigten Tasten und WebVTT-Aktionsprotokoll.
- **Profile**, Einstellungen pro Website, JSON-Export/-Import, Unternehmensrichtlinien (managed storage).
- **Nach neuer Version suchen** (Schaltfläche unten im Popup): fragt bei `api.github.com` die Liste der Claritas-Versionen ab und meldet, ob es eine neuere gibt. Es wird nichts heruntergeladen oder installiert.
- **8 Sprachen**: English, Română, Français, Italiano, Español, Português, Deutsch, Magyar.

## Neu in 1.11

Alles ist standardmäßig aus (Popup → Mehr → „Neue Werkzeuge (v1.11)“; der Pass steht im Reiter Profile). Alles läuft lokal.

- **Auf anderem Gerät fortsetzen**: ein QR-Code mit Seitenadresse und Leseposition (Link mit Textfragment). Kein Server.
- **Korrekturen als CSS**: exportiert die von Claritas angewandten Farbkorrekturen als Stylesheet für die Entwickler der Website.
- **Meldung an den Betreiber der Website**: eine Nachricht zum Anpassen, mit den gefundenen Problemen, Beispielen, der Erklärung zur Barrierefreiheit der Website und der Kontaktadresse. Die Erweiterung sendet nichts.
- **Leseleiste**: der Text unter dem Zeiger oder im Fokus, groß in einer festen Leiste.
- **Seitenampel**: ein Aufwandswert von 0 bis 100 auf dem Symbol; wahlweise automatischer Ruhemodus auf roten Seiten.
- **Hilfen nach Seitentyp**: Formulare, Artikel, Tabellen und Videoseiten erhalten unterschiedliche Hilfen.
- **Vorschläge aus Gesten**: nach wiederholtem Zoomen oder erneutem Lesen je ein einziger Vorschlag; dauerhaft abschaltbar.
- **Klanglandschaft**: kurze Signale für Überschriften, Felder und Bereiche beim Scrollen sowie eine gesprochene Seitenübersicht.
- **Kontrast aus den angezeigten Pixeln**: für Text über Bildern oder Videos, gemessen an einer lokalen Aufnahme des sichtbaren Bereichs.
- **Einstellungspass**: ein kurzer, eintippbarer Code oder ein QR-Code bringt die Einstellungen auf einen anderen Computer; der Gastmodus stellt beim Neustart des Browsers die vorherigen Einstellungen wieder her.

Formel des Werts: Lesezeit (2,5 Punkte pro Minute, höchstens 25) + Bewegung (5 je Endlosanimation, 8 je automatischer Wiedergabe, höchstens 25) + feste Elemente, die mindestens 15 % des Fensters verdecken (je 10, höchstens 20) + Anteil der Texte mit unzureichendem Kontrast × 80 (höchstens 20) + eingebettete Rahmen (je 2, höchstens 10). Grün unter 35, Gelb 35–64, Rot ab 65. Es ist eine Schätzung, kein Konformitätsmaß.

Grenzen: Links mit Textfragment hängen vom Browser ab; die Pixelprüfung erfasst nur den sichtbaren Bereich, und der Text kann kurz flackern; der Gastmodus stellt die Einstellungen wieder her, löscht aber keine zwischenzeitlich gemachten Markierungen oder Notizen; keines der neuen Werkzeuge wurde mit Nutzerinnen und Nutzern oder mit Screenreadern getestet.

## Installation

Wählen Sie das Paket passend zu Ihrem Browser (Ordner `dist/` oder Release-Dateien):

| Paket | Browser |
|---|---|
| `claritas-chromium.zip` | Chrome, Edge, Opera / Opera GX, Brave, Vivaldi, Arc, Dia, Comet, Yandex, Whale und jeder Chromium-88+-Browser |
| `claritas-firefox.zip` | Firefox (Desktop 115+ und Android 120+), LibreWolf, Zen, Floorp, Waterfox, Mullvad Browser |
| `claritas-safari-source.zip` | Safari macOS / iOS / iPadOS (erfordert einen Mac mit Xcode) |
| `claritas-firefox-legacy.zip` | Firefox 91–114 (ESR 91/102) — Ältere Browser (experimentell, Manifest V2; nicht auf echten alten Browsern geprüft) |
| `claritas-safari-legacy-source.zip` | Safari 14–15 (erfordert einen Mac mit Xcode) — Ältere Browser (experimentell, Manifest V2; nicht auf echten alten Browsern geprüft) |

Die angegebenen Mindestversionen (88 / 115 / 120) sind **nicht getestet**; geprüft nur auf aktuellen Versionen.

- **Chromium-Familie**: entpacken, die Erweiterungsseite öffnen (`chrome://extensions`, `edge://extensions`, `opera://extensions`…), den *Entwicklermodus* aktivieren, *Entpackte Erweiterung laden* wählen und den Ordner auswählen.
- **Firefox**: `about:debugging#/runtime/this-firefox` → *Temporäres Add-on laden* → `manifest.json`. Für eine dauerhafte Installation als nicht gelistetes Add-on auf addons.mozilla.org signieren (ID `claritas@trom.tf`).
- **Safari**: auf einem Mac mit Xcode `./build-safari.sh` aus dem entpackten Quellcode ausführen und die Erweiterung unter Safari → Einstellungen → Erweiterungen aktivieren.
- **Mobil**: Firefox Android (über eine eigene Add-on-Sammlung), Edge Android und Samsung Internet (über deren Stores). Chrome, Brave und Opera unter Android nehmen keine Erweiterungen an.

## Tastenkürzel

`Alt+Shift+O` an/aus · `D` Design · `L` Vorlesen · `G` Lineal · `Alt+Shift+P` Aufnahmemenü · `Alt+Shift+H` nummerierte Beschriftungen · `Alt+Shift+S` Scanning. Änderbar in den Tastenkürzel-Einstellungen der Browser-Erweiterungen (das Popup hat eine Schaltfläche dafür).

## Datenschutz

Keine automatischen Netzwerkanfragen, keine Telemetrie, keine Konten. Bildschirmfotos und Aufnahmen werden lokal in Ihrem Browser erstellt und gespeichert. Die Schaltfläche „Nach neuer Version suchen“ unten im Popup kontaktiert `api.github.com` nur, wenn Sie darauf drücken; GitHub sieht dann Ihre IP-Adresse.

## Bekannte Grenzen

- Safari und Samsung Internet haben keine Unternehmensrichtlinien (managed); Firefox Android hat keine Bildschirmaufnahme.
- Safari iOS kann Bildschirmfotos beschneiden; nutzen Sie die Bereichs- oder Elementaufnahme.
- Automatisch in der CI auf aktuellen Browsern der Chromium-Familie und auf Firefox getestet; für Safari und die übrigen Browser siehe im CI-Workflow, was läuft und was nicht. Nicht mit Screenreadern getestet.
- Die Versionsprüfung ist in Node und in Chromium mit simulierten GitHub-Antworten getestet; nicht getestet in Firefox und Safari.

## Gemessene Ergebnisse

Gemessen auf echten Seiten (CI, Chrome for Testing, 20 öffentliche Seiten, die ohne die Erweiterung gleich laden): Die unabhängige Kontrastregel von axe-core meldete ohne Claritas 292 fehlerhafte Elemente und mit Claritas 0 (11 der 20 Seiten hatten von Anfang an keine). Ein früherer Lauf mit einer etwas anderen Seitenauswahl (Seiten ändern sich zwischen Läufen) ließ 11 Fehler übrig und eine Seite um ein einzelnes Element verschlechtert – „null“ ist also nicht garantiert. Nicht gemessen: Text über Bildern oder Verläufen, Hover- und Fokuszustände, später nachgeladene Inhalte, Seiten hinter einem Login. Das ist kein Konformitätsnachweis.

[`tools/contrast_benchmark.py`](tools/contrast_benchmark.py) · [workflow](.github/workflows/benchmark.yml)

## Lizenz

Apache-2.0 — Copyright Alexandru-Ionuț Chiuță (Alexio).

## Unterstützung

Wenn Claritas Ihnen hilft, können Sie die Arbeit unterstützen: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

Datenschutzerklärung: [PRIVACY.md](PRIVACY.de.md)

Website: https://claritas.chiuta.ro

Install: https://claritas.chiuta.ro/#instalare · `install/install.sh` · `install/install.ps1`

Prüfstatus (v1.6.0): automatisch in CI getestet auf Chromium, Edge, Brave, Firefox (mehrere Kanäle), echtem Safari 27.2 (macOS), Safari 26.2 im iPhone/iPad-Simulator, Chrome 113 und Firefox 162 auf Android 14 (Emulator). In CI unter Linux für v1.7.0 geprüft: Opera 140 (alle 12 Testdateien). Nicht verifiziert: Vivaldi (startet, aber die automatische Debug-Verbindung läuft in ein Timeout), echtes Samsung Internet, die in echtem Safari/iOS aktivierte Erweiterung, Chrome-Markenversion. Alt+Shift+O/D/L/G sind im Browser änderbar; P/H/S/M sind fest. Die Definitionsschaltfläche öffnet dexonline.ro oder Wiktionary nur auf Klick.

## Optionale Module (v1.8)
Alle sind standardmäßig aus (Popup → „Mehr“ → „Optionale Module (v1.8)“). Alles läuft lokal; nichts wird irgendwohin gesendet.
- **Kontrastprüfer** (Alt+Umschalt+I): Text anzeigen oder fokussieren und echte Farben, Verhältnis, AA/AAA und einen Korrekturvorschlag sehen; Klick fixiert.
- **Tab-Reihenfolge** (Alt+Umschalt+T): nummerierte Marken in Tab-Reihenfolge, zugänglicher Name und Rolle jedes Elements, mit Problemen (ohne Namen, positiver tabindex, aria-hidden an fokussierbarem Element, Rücksprünge).
- **Leseliste und Notizen** (Alt+Umschalt+B): speichert Seiten, markierten Text und Notizen im Browser; Export als Markdown/JSON, Import von JSON.
- **Eigenes CSS pro Website** (Alt+Umschalt+U): lokal gespeichert; `@import` und externe URLs werden entfernt; Vorlagen (keine festen Leisten, unterstrichene Links, Abstand, Banner ausblenden).
- **Formeln** (Alt+Umschalt+Q): gesprochene Beschreibungen für MathML (Brüche, Potenzen, Wurzeln, Summen, griechische Buchstaben; Rumänisch und Englisch) und Vorlesen.
- **Stimmenführer** (Popup → Stimme): ordnet die Stimmen für Ihre Sprache, lokale vor Online-Stimmen, mit Hörprobe.
- **Lokale KI** (Alt+Umschalt+A, Klasse B): Fragen zur Seite und vorgeschlagene Bildbeschreibungen über die Prompt API von Chrome (Chrome 148+ mit lokalem Modell). Nur mit Ihrer Zustimmung; als „automatisch erzeugt“ markiert. Nicht mit einem echten Modell getestet.
- **Optionale Pakete**: `-axe` ergänzt die axe-core-Prüfung (MPL-2.0), `-pdf` einen lokalen PDF-Leser (pdf.js, Apache-2.0: Inhalt, Suche, Designs, Vorlesen, .txt speichern). Erzeugen mit `tools/fetch_vendor.sh`, dann `python build.py`.
- **Geprüft (Chromium, echte Erweiterung)**: `test/t15_v18.py`. Firefox-Prüfungen stehen in `test/ff_selenium.py`. In CI bestätigt (12.11.2026): Edge und Opera (Linux) mit derselben Datei sowie die Firefox-Prüfungen aus `test/ff_selenium.py` unter Linux und Windows (stabil, ESR, Beta, Nightly, Developer Edition); Firefox unter macOS lief nicht (GitHub-Limit). Nicht abgedeckt: Safari, ein echtes lokales Modell, der Download der .md/.json-Dateien.

## Optionale Module (v1.7)
Alle sind standardmäßig aus (Popup → „Mehr“ → „Optionale Module (v1.7)“). Es gibt keine Telemetrie; die Schaltfläche „Was verlässt den Browser?“ liest den Code der Erweiterung und listet gefundene Adressen und Netzwerkaufrufe.
- **Schnellnavigation**: Alt+Umschalt+J/K nächste/vorherige Überschrift, M/N nächster/vorheriger Bereich, L filterbare Liste von Bereichen, Überschriften und Links, G Absatz-Spotlight; größerer sichtbarer Fokus.
- **Sprachsteuerung** (Alt+Umschalt+V): Befehle wie „next heading“, „zoom in“, „read“, „help“. In Chrome verarbeitet der Spracherkennungsdienst des Browsers das Audio; Firefox hat ihn nicht.
- **Zusammenfassung, vereinfachter Text, Glossar** (Alt+Umschalt+Y): Zusammenfassung durch statistische Satzauswahl (keine KI; nutzt Chromes lokales Modell nur, wenn „Lokale KI“ an und verfügbar ist), Vereinfachung teilt nur lange Sätze, Glossar der auf der Seite definierten Abkürzungen und langer Wörter (mit dem lokalen Wörterbuch, falls importiert).
- **Beschreibungen für Bilder ohne Alt**: aus Bildunterschrift, Titel, Linktext oder Dateiname; als „automatisch erzeugt“ markiert. Das Bild wird nicht analysiert.
- **Live-Untertitel** (Alt+Umschalt+C): nur vom Mikrofon aufgenommene Sprache, nicht Ton aus Videos oder der Seite.
- **Neue Profile**: Ältere, Tremor/Motorik, Lichtempfindlichkeit, ADHS/Konzentration.
- **Website-Regeln**: Export/Import als JSON oder Liste zu deaktivierender Domains.
- **Audit-Bericht**: HTML, CSV oder JSON mit Zuordnung zu WCAG 2.2 / EN 301 549, Korrekturvorschlägen und Vergleich mit einer gespeicherten Referenz.
- **CI-Modus**: `python tools/claritas_ci.py https://example.com --format all --max-errors 0` (Exit-Code 1 bei Überschreitung). Deckt nur die automatischen Regeln von Claritas ab.
- **Geprüft (Chromium, echte Erweiterung)**: 36 Prüfungen in `test/t14_v17.py`. **Nicht geprüft**: Spracherkennung mit echter Sprache (nur Start/Stopp und Befehlsparser), Live-Untertitel mit echter Sprache, die Module in Firefox/Safari.

[Security](SECURITY.md) · [Governance](GOVERNANCE.md) · [Contributing](CONTRIBUTING.md) · [Contrast benchmark](tools/contrast_benchmark.py)

## Optionale Module (v1.6)
Alle sind standardmäßig aus (Popup → „Optionale Module“); nichts verlässt den Browser. Wortarten im Leser (Rumänisch/Englisch, heuristisch), zusätzliche Prüfregeln (ARIA, Formulare, main, Zoom, Untertitel), lokales Wörterbuch (eigene JSON-/TSV-Datei, max. 4 MB), Einstellungs-Sync über `storage.sync` des Browsers (ohne Wörterbuch und Aufnahmen) und lokale OCR im separaten Paket `claritas-*-ocr.zip` (~20 MB; nur in Chromium automatisch geprüft, Firefox/Safari nicht geprüft).
