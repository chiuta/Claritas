# Claritas — Zásady ochrany osobních údajů

**Verze 1.10.2 · Poslední aktualizace: 18 Nov 2026** · Čeština · [Română](PRIVACY.ro.md) · [Français](PRIVACY.fr.md) · [Italiano](PRIVACY.it.md) · [Español](PRIVACY.es.md) · [Português](PRIVACY.pt.md) · [Deutsch](PRIVACY.de.md) · [Magyar](PRIVACY.hu.md)

> Zdrojový text. Překlady jsou strojově asistované a rodilí mluvčí je zatím nezkontrolovali; pokud se znění liší, rozhoduje tento anglický text.

Claritas je bezplatné open-source (MIT) rozšíření pro přístupnost. **Nemá žádnou telemetrii, žádnou analytiku, žádné účty a žádné vlastní servery.** Tento dokument přesně říká, co ukládá, a uvádí těch několik případů, kdy váš prohlížeč (nikoli Claritas) komunikuje s třetí stranou.

## Co Claritas ukládá
Vše se uchovává v úložišti rozšíření vašeho prohlížeče (`storage.local`):
- vaše nastavení, profily a pravidla pro jednotlivé weby;
- volitelné funkce, které zapnete: seznam k přečtení a poznámky, vaše CSS pro jednotlivé weby, importovaný slovníkový soubor, zvýraznění.

Snímky obrazovky a nahrávky obrazovky vznikají v prohlížeči a ukládají se přímo do složky Stažené soubory. Claritas je nikdy nenahrává.

To vše můžete exportovat nebo smazat z vyskakovacího okna, nebo odebráním rozšíření.

## Co Claritas čte
Aby mohl dělat svou práci (opravovat kontrast, číst nahlas, auditovat atd.), obsahový skript čte stránky, které navštěvujete, **uvnitř vašeho prohlížeče**. Obsah stránky Claritas nikam neposílá. Tlačítko „Co opouští prohlížeč?“ v panelu volitelných modulů přečte vlastní kód rozšíření a vypíše každé síťové volání, které najde, takže si to můžete sami ověřit.

K odhadu kontrastu textu umístěného nad obrázkem na pozadí může obsahový skript tento obrázek dekódovat lokálně (malé plátno), pokud jde o obrázek `data:`/`blob:` nebo pochází ze stejného webu jako stránka (obvykle už je v mezipaměti prohlížeče). Obrázky z jiných webů Claritas nikdy nestahuje a o obrázku se nic neukládá ani neposílá.

## Případy, kdy data mohou opustit váš prohlížeč
Tyto případy nejsou nikdy ve výchozím stavu zapnuté, nebo nastanou jen na váš výslovný pokyn:
1. **Tlačítko Definice**: otevře dexonline.ro nebo Wiktionary v nové záložce, jen když je stisknete. Tyto weby pak uvidí hledané slovo.
2. **Hlasové ovládání a živé titulky (Chrome)**: zvuk zpracovává služba rozpoznávání řeči prohlížeče podle podmínek společnosti Google. Firefox takovou službu nemá.
3. **Synchronizace nastavení (ve výchozím stavu vypnutá)**: používá vlastní `storage.sync` vašeho prohlížeče, který synchronizuje dodavatel prohlížeče. Zahrnuje jen nastavení a pravidla pro jednotlivé weby, nikdy slovník, poznámky, snímky obrazovky ani nahrávky.
4. **AI na zařízení (ve výchozím stavu vypnutá)**: používá Prompt API prohlížeče Chrome s modelem, který už je ve vašem počítači. Claritas neposílá text stránek na žádný server; Chrome si může stáhnout vlastní model, což je chování Chromu.
5. **Volitelné balíčky** (`-ocr`, `-axe`, `-pdf`) jsou přibaleny a běží lokálně; neodesílají žádné požadavky.

## Oprávnění
- `storage`: ukládání vašeho nastavení.
- Přístup ke všem webům (obsahový skript na `<all_urls>`, všechny rámce): nutný k použití oprav kontrastu, motivů a nástrojů na jakékoli stránce, na které se je rozhodnete použít. Rozšíření lze vypnout globálně nebo pro jednotlivé weby.

## Děti
Claritas nesbírá osobní údaje od nikoho, včetně dětí.

## Změny
Změny těchto zásad se objeví v tomto souboru a v historii repozitáře: https://github.com/chiuta/Claritas

## Kontakt
Alexandru-Ionuț Chiuță (Alexio) · alexio@trom.tf
