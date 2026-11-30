# Claritas — Zásady ochrany súkromia

**Verzia 1.10.2 · Posledná aktualizácia: 18 Nov 2026** · Slovenčina · [Română](PRIVACY.ro.md) · [Français](PRIVACY.fr.md) · [Italiano](PRIVACY.it.md) · [Español](PRIVACY.es.md) · [Português](PRIVACY.pt.md) · [Deutsch](PRIVACY.de.md) · [Magyar](PRIVACY.hu.md)

> Zdrojový text. Preklady sú strojovo podporované a rodení hovoriaci ich zatiaľ neskontrolovali; ak sa znenie líši, má prednosť tento anglický text.

Claritas je bezplatné rozšírenie pre prístupnosť s otvoreným zdrojovým kódom (MIT). **Nemá telemetriu, analytiku, účty ani vlastné servery.** Tento dokument presne uvádza, čo ukladá, a niekoľko prípadov, keď váš prehliadač (nie Claritas) komunikuje s treťou stranou.

## Čo Claritas ukladá
Všetko sa uchováva v úložisku rozšírení vášho prehliadača (`storage.local`):
- vaše nastavenia, profily a pravidlá pre jednotlivé stránky;
- voliteľné funkcie, ktoré zapnete: zoznam na čítanie a poznámky, vaše CSS pre jednotlivé stránky, importovaný slovníkový súbor, zvýraznenia.

Snímky obrazovky a nahrávky obrazovky sa vytvárajú v prehliadači a ukladajú sa priamo do priečinka Prevzaté súbory. Claritas ich nikdy nenahráva.

Toto všetko môžete exportovať alebo vymazať v kontextovom okne alebo odstránením rozšírenia.

## Čo Claritas číta
Aby mohol plniť svoju úlohu (opravovať kontrast, čítať nahlas, auditovať atď.), obsahový skript číta stránky, ktoré navštívite, **vo vašom prehliadači**. Claritas obsah stránky nikam neodosiela. Tlačidlo „Čo opúšťa prehliadač?“ v paneli voliteľných modulov číta vlastný kód rozšírenia a vypíše každé sieťové volanie, ktoré nájde, takže si to môžete overiť sami.

Na odhad kontrastu textu umiestneného nad obrázkom na pozadí môže obsahový skript tento obrázok lokálne dekódovať (malé plátno canvas), ak ide o obrázok `data:`/`blob:` alebo pochádza z rovnakej stránky ako samotná stránka (zvyčajne už je vo vyrovnávacej pamäti prehliadača). Obrázky z iných stránok Claritas nikdy nesťahuje a nič o obrázku sa neukladá ani neodosiela.

## Prípady, keď môžu údaje opustiť váš prehliadač
Tieto nie sú nikdy zapnuté predvolene alebo iba na váš výslovný pokyn:
1. **Tlačidlo definície**: otvorí dexonline.ro alebo Wiktionary v novej karte, iba keď ho stlačíte. Tieto stránky potom vidia slovo, ktoré ste hľadali.
2. **Hlasové ovládanie a živé titulky (Chrome)**: zvuk spracúva služba rozpoznávania reči prehliadača podľa podmienok spoločnosti Google. Firefox takúto službu nemá.
3. **Synchronizácia nastavení (predvolene vypnutá)**: používa vlastné `storage.sync` vášho prehliadača, ktoré synchronizuje dodávateľ prehliadača. Zahŕňa iba nastavenia a pravidlá pre jednotlivé stránky, nikdy nie slovník, poznámky, snímky obrazovky ani nahrávky.
4. **AI na zariadení (predvolene vypnutá)**: používa rozhranie Prompt API prehliadača Chrome s modelom, ktorý už máte v počítači. Claritas neodosiela text stránky na žiadny server; Chrome si môže stiahnuť vlastný model, čo je správanie prehliadača Chrome.
5. **Voliteľné balíky** (`-ocr`, `-axe`, `-pdf`) sú súčasťou balenia a bežia lokálne; nevykonávajú žiadne požiadavky.

## Oprávnenia
- `storage`: uložiť vaše nastavenia.
- Prístup ku všetkým stránkam (obsahový skript na `<all_urls>`, všetky rámce): potrebný na uplatnenie opráv kontrastu, tém a nástrojov na akejkoľvek stránke, na ktorej sa rozhodnete ich používať. Rozšírenie možno vypnúť globálne alebo pre jednotlivé stránky.

## Deti
Claritas nezbiera osobné údaje od nikoho, ani od detí.

## Zmeny
Zmeny týchto zásad sa objavia v tomto súbore a v histórii repozitára: https://github.com/chiuta/Claritas

## Kontakt
Alexandru-Ionuț Chiuță (Alexio) · alexio@trom.tf
