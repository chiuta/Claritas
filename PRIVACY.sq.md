# Claritas — Politika e privatësisë

**Versioni 1.10.2 · Përditësuar së fundi: 18 Nov 2026** · English · [Română](PRIVACY.ro.md) · [Français](PRIVACY.fr.md) · [Italiano](PRIVACY.it.md) · [Español](PRIVACY.es.md) · [Português](PRIVACY.pt.md) · [Deutsch](PRIVACY.de.md) · [Magyar](PRIVACY.hu.md)

> Teksti burimor. Përkthimet janë të asistuara nga makina dhe ende nuk janë rishikuar nga folës amtarë; nëse formulimi ndryshon, mbizotëron ky tekst anglisht.

Claritas është një zgjerim aksesueshmërie falas, me burim të hapur (MIT). **Nuk ka telemetri, analitikë, llogari dhe serverë të vetët.** Ky dokument tregon saktësisht çfarë ruan dhe rastet e pakta kur shfletuesi juaj (jo Claritas) komunikon me një palë të tretë.

## Çfarë ruan Claritas
Gjithçka mbahet në ruajtjen e zgjerimit të shfletuesit tuaj (`storage.local`):
- cilësimet, profilet dhe rregullat tuaja për çdo sajt;
- funksionet opsionale që aktivizoni: lista e leximit dhe shënimet, CSS-ja juaj për çdo sajt, një skedar fjalori që importoni, theksimet.

Pamjet e ekranit dhe regjistrimet e ekranit krijohen në shfletues dhe ruhen drejtpërdrejt në dosjen Downloads. Claritas nuk i ngarkon kurrë.

Mund t'i eksportoni ose fshini të gjitha këto nga popup-i, ose duke hequr zgjerimin.

## Çfarë lexon Claritas
Për të kryer punën e tij (rregullim i kontrastit, lexim me zë, auditim, etj.) skripti i përmbajtjes lexon faqet që vizitoni **brenda shfletuesit tuaj**. Përmbajtja e faqes nuk dërgohet askund nga Claritas. Butoni "What leaves the browser?" në panelin e moduleve opsionale lexon kodin e vetë zgjerimit dhe liston çdo thirrje rrjeti që gjen, kështu që mund ta kontrolloni vetë.

Për të vlerësuar kontrastin e tekstit të vendosur mbi një imazh sfondi, skripti i përmbajtjes mund ta dekodojë atë imazh lokalisht (një canvas i vogël) kur është imazh `data:`/`blob:` ose vjen nga i njëjti sajt me faqen (zakonisht tashmë në cache të shfletuesit). Imazhet nga sajte të tjerë nuk merren kurrë nga Claritas, dhe asgjë për imazhin nuk ruhet ose dërgohet.

## Rastet kur të dhënat mund të dalin nga shfletuesi
Këto nuk janë kurrë aktive si parazgjedhje ose ndodhin vetëm me veprimin tuaj të qartë:
1. **Butoni i përkufizimit**: hap dexonline.ro ose Wiktionary në një skedë të re, vetëm kur e shtypni. Ato sajte shohin atëherë fjalën që kërkuat.
2. **Kontrolli me zë dhe titrat e drejtpërdrejta (Chrome)**: shërbimi i njohjes së të folurit të shfletuesit përpunon audion, sipas kushteve të Google. Firefox nuk ka shërbim të tillë.
3. **Sinkronizimi i cilësimeve (joaktiv si parazgjedhje)**: përdor `storage.sync` e vetë shfletuesit tuaj, të cilin e sinkronizon prodhuesi i shfletuesit. Përfshihen vetëm cilësimet dhe rregullat për sajtet, kurrë fjalori, shënimet, pamjet e ekranit ose regjistrimet.
4. **AI në pajisje (joaktiv si parazgjedhje)**: përdor Prompt API të Chrome me modelin që ndodhet tashmë në kompjuterin tuaj. Claritas nuk dërgon tekst faqeje në asnjë server; Chrome mund ta shkarkojë modelin e vet, që është sjellje e Chrome.
5. **Paketat opsionale** (`-ocr`, `-axe`, `-pdf`) janë të përfshira dhe ekzekutohen lokalisht; nuk bëjnë kërkesa.

## Lejet
- `storage`: ruan cilësimet tuaja.
- Qasja në të gjitha sajtet (skripti i përmbajtjes në `<all_urls>`, të gjitha frame-t): kërkohet për të zbatuar rregullimet e kontrastit, temat dhe mjetet në çdo faqe ku zgjidhni t'i përdorni. Zgjerimi mund të çaktivizohet globalisht ose për çdo sajt.

## Fëmijët
Claritas nuk mbledh të dhëna personale nga askush, përfshirë fëmijët.

## Ndryshimet
Ndryshimet në këtë politikë shfaqen në këtë skedar dhe në historikun e repozitorit: https://github.com/chiuta/Claritas

## Kontakti
Alexandru-Ionuț Chiuță (Alexio) · alexio@trom.tf
