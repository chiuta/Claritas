# Claritas

[English](README.md) · [Română](README.ro.md) · **Français** · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md)

**Version: 1.11.1 · Dernière mise à jour: 2026-12-26**

Extension d’accessibilité tout-en-un, gratuite. Sans télémétrie, sans compte, sans requête réseau automatique : tout reste dans votre navigateur. L’extension n’envoie une requête elle-même que lorsque vous appuyez sur « Rechercher une nouvelle version ».

Ce n'est pas un outil de conformité : il améliore la lecture pour l'utilisateur et ne rend pas un site conforme aux WCAG.

## Fonctionnalités
- **Mode simple** (popup) : contraste et taille seulement, pour ceux que trop d'options submergent ; le choix est mémorisé.
- **Correction automatique du contraste (WCAG AA/AAA)** : mesure le contraste réel texte/arrière-plan et n’ajuste que le texte insuffisant, y compris les champs désactivés. Depuis la 1.8.1, il traite aussi le texte sur des images d’arrière-plan (couleur moyenne des images de même origine ou data:, sinon choix prudent blanc/noir avec un halo) ; les petites icônes ne sont pas considérées comme des arrière-plans. Popup (1.9) : recherche dans tous les réglages (`/` ou Ctrl+K), actions rapides (thème suivant, lecture à voix haute, taille du texte), barre d’onglets fixe avec navigation aux flèches, dernier onglet mémorisé.
- **Thèmes à fort contraste**, filtres de couleur, **daltonisme** (correction et simulation), filtre de lumière bleue, simulateur de vision.
- **Texte** : zoom, taille, espacements, polices (adaptée à la dyslexie, Lexend, Atkinson Hyperlegible), alignement à gauche.
- **Lecture** : règle, masque, loupe, mode lecture, lecture rapide, lecture à voix haute (voix locales), surlignages exportables.
- **Motricité et contrôle** : grandes cibles de clic, clic par survol, balayage à contacteur unique, étiquettes numérotées, déblocage du collage.
- **Calme et stabilité** : masque bandeaux et fenêtres surgissantes, reflux, fige les GIF, garde le focus visible.
- **Audit WCAG 2.2** avec surveillance continue et contrôles manuels.
- **Capture d’écran locale** (zone visible, région, page entière, élément) avec annotations, masquage automatique des données personnelles (y compris dans les cadres et le shadow DOM) et ZIP PNG + description (.md).
- **Enregistrement d’écran local** avec anneaux de clic, touches affichées et journal d’actions WebVTT.
- **Profils**, réglages par site, export/import JSON, politiques d’entreprise (managed storage).
- **Rechercher une nouvelle version** (bouton en bas de la fenêtre) : demande à `api.github.com` la liste des versions de Claritas et indique s’il en existe une plus récente. Rien n’est téléchargé ni installé.
- **8 langues** : English, Română, Français, Italiano, Español, Português, Deutsch, Magyar.

## Nouveautés de la 1.11

Tout est désactivé par défaut (popup → Plus → « Nouveaux outils (v1.11) » ; le passeport est dans l’onglet Profils). Tout s’exécute en local.

- **Continuer sur un autre appareil** : un code QR avec l’adresse de la page et la position de lecture (lien à fragment de texte). Sans serveur.
- **Corrections en CSS** : exporte les corrections de couleur appliquées par Claritas sous forme de feuille de style pour le développeur du site.
- **Signalement au propriétaire du site** : un message prêt à modifier, avec les problèmes trouvés, des exemples, la déclaration d’accessibilité du site et l’adresse de contact. L’extension n’envoie rien.
- **Bandeau de lecture** : le texte sous le pointeur ou au focus, affiché en grand dans une barre fixe.
- **Feu de la page** : une note d’effort de 0 à 100 sur l’icône ; en option, mode calme automatique sur les pages au rouge.
- **Aides selon le type de page** : formulaires, articles, tableaux et pages vidéo reçoivent des aides différentes.
- **Suggestions à partir des gestes** : après des zooms ou des relectures répétés, une seule suggestion chacune ; on peut les désactiver définitivement.
- **Paysage sonore** : signaux brefs pour les titres, champs et zones au défilement, et résumé parlé de la page.
- **Contraste d’après les pixels affichés** : pour le texte sur images ou vidéo, mesuré sur une capture locale de la zone visible.
- **Passeport de réglages** : un code court à saisir, ou un code QR, transporte vos réglages vers un autre ordinateur ; le mode invité rétablit les réglages précédents au redémarrage du navigateur.

Formule de la note : temps de lecture (2,5 points par minute, 25 au plus) + mouvement (5 par animation sans fin, 8 par lecture automatique, 25 au plus) + éléments fixes couvrant au moins 15 % de la fenêtre (10 chacun, 20 au plus) + part des textes au contraste insuffisant × 80 (20 au plus) + cadres intégrés (2 chacun, 10 au plus). Vert sous 35, jaune de 35 à 64, rouge à partir de 65. C’est une estimation, pas une mesure de conformité.

Limites : les liens à fragment de texte dépendent du navigateur ; la vérification par pixels ne couvre que la zone visible et le texte peut clignoter un instant ; le mode invité rétablit les réglages mais n’efface pas les surlignages ou notes faits entre-temps ; aucun des nouveaux outils n’a été testé avec des utilisateurs ni avec des lecteurs d’écran.

## Installation

Choisissez le paquet correspondant à votre navigateur (dossier `dist/` ou fichiers de la version) :

| Paquet | Navigateurs |
|---|---|
| `claritas-chromium.zip` | Chrome, Edge, Opera / Opera GX, Brave, Vivaldi, Arc, Dia, Comet, Yandex, Whale et tout navigateur Chromium 88+ |
| `claritas-firefox.zip` | Firefox (ordinateur 115+ et Android 120+), LibreWolf, Zen, Floorp, Waterfox, Mullvad Browser |
| `claritas-safari-source.zip` | Safari macOS / iOS / iPadOS (nécessite un Mac avec Xcode) |
| `claritas-firefox-legacy.zip` | Firefox 91–114 (ESR 91/102) — Navigateurs plus anciens (expérimental, Manifest V2 ; non vérifié sur de vrais navigateurs anciens) |
| `claritas-safari-legacy-source.zip` | Safari 14–15 (nécessite un Mac avec Xcode) — Navigateurs plus anciens (expérimental, Manifest V2 ; non vérifié sur de vrais navigateurs anciens) |

Les versions minimales déclarées (88 / 115 / 120) **ne sont pas testées** ; vérifié uniquement sur les versions actuelles.

- **Famille Chromium** : décompressez, ouvrez la page des extensions (`chrome://extensions`, `edge://extensions`, `opera://extensions`…), activez le *mode développeur*, choisissez *Charger l’extension non empaquetée* et sélectionnez le dossier.
- **Firefox** : `about:debugging#/runtime/this-firefox` → *Charger un module complémentaire temporaire* → `manifest.json`. Pour une installation permanente, signez-le comme module non listé sur addons.mozilla.org (ID `claritas@trom.tf`).
- **Safari** : sur un Mac avec Xcode, lancez `./build-safari.sh` depuis les sources décompressées, puis activez l’extension dans Safari → Réglages → Extensions.
- **Mobile** : Firefox Android (via une collection de modules personnalisée), Edge Android et Samsung Internet (via leurs boutiques). Chrome, Brave et Opera sur Android n’acceptent pas les extensions.

## Raccourcis

`Alt+Shift+O` activer/désactiver · `D` thème · `L` lecture · `G` règle · `Alt+Shift+P` menu de capture · `Alt+Shift+H` étiquettes numérotées · `Alt+Shift+S` balayage. Modifiables dans les réglages des raccourcis d’extensions du navigateur (le popup propose un bouton).

## Confidentialité

Aucune requête réseau automatique, aucune télémétrie, aucun compte. Les captures et enregistrements sont créés et enregistrés localement dans votre navigateur. Le bouton « Rechercher une nouvelle version », en bas de la fenêtre, contacte `api.github.com` uniquement quand vous appuyez ; GitHub voit alors votre adresse IP.

## Limites connues

- Safari et Samsung Internet n’ont pas de politiques d’entreprise (managed) ; Firefox Android n’a pas d’enregistrement d’écran.
- Safari iOS peut rogner les captures ; utilisez la capture de région ou d’élément.
- Testé automatiquement en CI sur les navigateurs actuels de la famille Chromium et sur Firefox ; pour Safari et les autres navigateurs, voir dans le flux CI ce qui s’exécute ou non. Non testé avec des lecteurs d’écran.
- La recherche de version est testée avec Node et dans Chromium avec des réponses GitHub simulées ; non testée dans Firefox ni Safari.

## Résultats mesurés

Mesuré sur des pages réelles (CI, Chrome for Testing, 20 pages publiques qui se chargent de la même façon sans l’extension) : la règle de contraste indépendante d’axe-core a signalé 292 éléments défaillants sans Claritas et 0 avec (11 des 20 pages n’en avaient aucun au départ). Une exécution antérieure, sur un ensemble de pages légèrement différent (les pages changent d’une exécution à l’autre), a laissé 11 défaillances et une page aggravée d’un seul élément : « zéro » n’est donc pas garanti. Non mesuré : texte sur images ou dégradés, états de survol et de focus, contenu chargé plus tard, pages derrière une connexion. Ce n’est pas une preuve de conformité.

[`tools/contrast_benchmark.py`](tools/contrast_benchmark.py) · [workflow](.github/workflows/benchmark.yml)

## Licence

Apache-2.0 — copyright Alexandru-Ionuț Chiuță (Alexio).

## Soutien

Si Claritas vous aide, vous pouvez soutenir ce travail : [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

Politique de confidentialité: [PRIVACY.md](PRIVACY.fr.md)

Site web: https://claritas.chiuta.ro

Install: https://claritas.chiuta.ro/#instalare · `install/install.sh` · `install/install.ps1`

État de vérification (v1.6.0) : testé automatiquement en CI sur Chromium, Edge, Brave, Firefox (plusieurs canaux), Safari 27.2 réel sur macOS, Safari 26.2 dans le simulateur iPhone/iPad, Chrome 113 et Firefox 162 sur Android 14 (émulateur). Vérifié en CI sous Linux pour v1.7.0 : Opera 140 (les 12 fichiers de test). Non vérifié : Vivaldi (il démarre, mais la connexion de débogage automatique expire), Samsung Internet réel, l’extension activée dans Safari/iOS réels, Chrome de marque. Alt+Shift+O/D/L/G sont réassignables dans le navigateur ; P/H/S/M sont fixes. Le bouton de définition n’ouvre dexonline.ro ou Wiktionary qu’au clic.

## Modules optionnels (v1.8)
Tous sont désactivés par défaut (popup → « Plus » → « Modules optionnels (v1.8) »). Tout s’exécute en local ; rien n’est envoyé ailleurs.
- **Inspecteur de contraste** (Alt+Maj+I) : survolez ou focalisez un texte pour voir ses couleurs réelles, le rapport, AA/AAA et une correction proposée ; clic pour épingler.
- **Carte de l’ordre de tabulation** (Alt+Maj+T) : pastilles numérotées dans l’ordre de tabulation, nom accessible et rôle de chaque contrôle, avec les problèmes (sans nom, tabindex positif, aria-hidden sur un élément focalisable, retours en arrière).
- **Liste de lecture et notes** (Alt+Maj+B) : enregistre pages, texte sélectionné et notes dans le navigateur ; export Markdown/JSON, import JSON.
- **CSS personnel par site** (Alt+Maj+U) : stocké localement ; `@import` et URL externes supprimés ; modèles (barres non fixes, liens soulignés, espacement, masquer les bannières).
- **Formules** (Alt+Maj+Q) : descriptions parlées pour MathML (fractions, puissances, racines, sommes, lettres grecques ; roumain et anglais) et lecture à voix haute.
- **Guide des voix** (popup → Voix) : classe les voix pour votre langue, locales avant en ligne, avec bouton d’écoute.
- **IA locale** (Alt+Maj+A, classe B) : questions sur la page et descriptions d’images suggérées via la Prompt API de Chrome (Chrome 148+ avec le modèle local). Seulement avec votre accord ; marquées « générées automatiquement ». Non testé avec un vrai modèle.
- **Paquets optionnels** : `-axe` ajoute l’audit axe-core (MPL-2.0) et `-pdf` un lecteur PDF local (pdf.js, Apache-2.0 : sommaire, recherche, thèmes, lecture, export .txt). Construits avec `tools/fetch_vendor.sh` puis `python build.py`.
- **Vérifié (Chromium, extension réelle)** : `test/t15_v18.py`. Les contrôles Firefox sont dans `test/ff_selenium.py`. Confirmé en CI (12/11/2026) : Edge et Opera (Linux) avec le même fichier, et les contrôles Firefox de `test/ff_selenium.py` sous Linux et Windows (stable, ESR, bêta, nightly, developer edition) ; Firefox sur macOS n’a pas tourné (limite GitHub). Non couvert : Safari, un vrai modèle local, le téléchargement des fichiers .md/.json.

## Modules facultatifs (v1.7)
Tous sont désactivés par défaut (popup → « Plus » → « Modules optionnels (v1.7) »). Aucune télémétrie ; le bouton « Que quitte le navigateur ? » lit le code de l’extension et liste les adresses et appels réseau trouvés.
- **Navigation rapide** : Alt+Maj+J/K titre suivant/précédent, M/N repère suivant/précédent, L liste filtrable de repères, titres et liens, G projecteur sur le paragraphe ; focus agrandi et visible.
- **Commande vocale** (Alt+Maj+V) : commandes comme « next heading », « zoom in », « read », « help ». Dans Chrome, l’audio est traité par le service vocal du navigateur ; Firefox ne l’a pas.
- **Résumé, texte simplifié, glossaire** (Alt+Maj+Y) : résumé par sélection statistique de phrases (pas d’IA ; utilise le modèle local de Chrome seulement si « IA locale » est activée et disponible), simplification qui ne fait que découper les phrases longues, glossaire des abréviations définies dans la page et des mots longs (avec le dictionnaire local, s’il est importé).
- **Descriptions pour images sans alt** : à partir de la légende, du titre, du texte du lien ou du nom de fichier ; marquées « générées automatiquement ». L’image n’est pas analysée.
- **Sous-titres en direct** (Alt+Maj+C) : uniquement la parole captée par le micro, pas le son des vidéos ou de la page.
- **Nouveaux profils** : seniors, tremblements/motricité, photosensibilité, TDAH/concentration.
- **Règles par site** : export/import JSON ou liste de domaines à désactiver.
- **Rapport d’audit** : HTML, CSV ou JSON avec correspondance WCAG 2.2 / EN 301 549, corrections suggérées et comparaison à une référence enregistrée.
- **Mode CI** : `python tools/claritas_ci.py https://example.com --format all --max-errors 0` (code de sortie 1 au-delà du seuil). Ne couvre que les règles automatiques de Claritas.
- **Vérifié (Chromium, extension réelle)** : 36 contrôles dans `test/t14_v17.py`. **Non vérifié** : reconnaissance vocale avec une vraie voix (seulement démarrage/arrêt et analyseur de commandes), sous-titres en direct avec une vraie voix, les modules sous Firefox/Safari.

[Security](SECURITY.md) · [Governance](GOVERNANCE.md) · [Contributing](CONTRIBUTING.md) · [Contrast benchmark](tools/contrast_benchmark.py)

## Modules facultatifs (v1.6)
Tous désactivés par défaut (popup → « Modules facultatifs ») ; rien ne quitte le navigateur. Catégories grammaticales dans le Lecteur (roumain/anglais, heuristique), règles d’audit supplémentaires (ARIA, formulaires, main, zoom, sous-titres), dictionnaire local (votre propre JSON/TSV, 4 Mo max.), synchronisation des réglages via `storage.sync` du navigateur (sans dictionnaire ni enregistrements) et OCR local dans le paquet séparé `claritas-*-ocr.zip` (~20 Mo ; vérifié automatiquement seulement dans Chromium, Firefox/Safari non vérifiés).
