# Claritas — Mahremiyet siyaseti

**Versiya 1.10.2 · Soñki yañartuv: 18 Nov 2026** · English · [Română](PRIVACY.ro.md) · [Français](PRIVACY.fr.md) · [Italiano](PRIVACY.it.md) · [Español](PRIVACY.es.md) · [Português](PRIVACY.pt.md) · [Deutsch](PRIVACY.de.md) · [Magyar](PRIVACY.hu.md)

> Esas metin. Tercimeler maşina yardımı ile yapılğan ve ana til sahipleri tarafından daha tekşerilmegen; söz yazuvı farqlı olsa, bu İngliz metni üstündir.

Claritas — bedava, açıq çeşmeli (MIT) erişilebilirlik uzantısıdır. Onda **telemetriya yoq, analitika yoq, esaplar yoq ve öz serverleri yoq**. Bu hüjjet onıñ tam nelerni saqlağanını ve brauzeriñizniñ (Claritas'nıñ degil) üçünci tarafnen temasqa keçken azıcıq alnı añlata.

## Claritas nelerni saqlay
Er şey brauzeriñizniñ uzantı saqlağıçında (`storage.local`) tutula:
- sazlamalarıñız, profilleriñiz ve saife başına qaideleriñiz;
- açqan ihtiyariy imkânlar: oqumaq cedveli ve notlar, saife başına CSS'leriñiz, içeri alğan lüğat dosyesi, işaretlemeler.

Ekran körünişleri ve ekran yazıları brauzerde yaratıla ve doğrudan Yüklemeler (Downloads) papkañızğa saqlana. Claritas olarnı asla yüklemey.

Bunıñ cümlesini popup'tan ihraç yaki sile bilirsiñiz, yaki uzantını silip.

## Claritas nelerni oquy
Öz işini yapmaq içün (kontrastnı tüzetmek, ses ile oqumaq, denetlemek v.s.) kontent skripti baqqan saifelerni **brauzeriñiziñ içinde** oqıy. Saife mündericesi Claritas tarafından hiç yerge yiberilmey. İhtiyariy modullar panelindeki “What leaves the browser?” tüymesi uzantınıñ öz kodunı oqıy ve tapqan er tarmaq çağıruvını cedvelley, boylece bunı özüñiz tekşere bilirsiñiz.

Arqa plan resimi üzerindeki metinniñ kontrastını tahmin etmek içün kontent skripti, resim `data:`/`blob:` olsa yaki saife ile aynı saytdan kelse (adetince brauzer keşinde bar), onı yerli olaraq çözip bile (kiçik canvas). Ğayrı saytlardan kelgen resimler Claritas tarafından asla alınmay, ve resim aqqında er hangi şey saqlanmay yaki yiberilmey.

## Malümat brauzerden çıqıp bilgen allar
Bular asla kökten açıq olmay yaki yalıñız siziñ açıq areketiñiz ile olalar:
1. **Tarif tüymesi**: dexonline.ro yaki Wiktionary'ni yañı sekmede aça, yalıñız onı basqanıñızda. O saytlar soñra aramış olğan sözüñizni körerler.
2. **Ses ile idare ve canlı yazılar (Chrome)**: brauzerniñ nutuq tanıv hızmeti Google şartlarına köre sesni işley. Firefox'ta bu kibi hızmet yoq.
3. **Sazlamalar sinhronizatsiyası (kökten qapalı)**: brauzeriñizniñ öz `storage.sync`'ini qullana, onı brauzer yapıcısı sinhronizatsiya eter. Yalıñız sazlamalar ve saife qaideleri kire, lüğat, notlar, ekran körünişleri yaki yazılar asla.
4. **Cihazdaki AI (kökten qapalı)**: Chrome'nıñ Prompt API'sini, kompyuteriñizde evelden bar olğan model ile qullana. Claritas saife metnini er hangi serverge yibermey; Chrome öz modelini yükleyip bile, bu Chrome'nıñ davranışıdır.
5. **İhtiyariy paketler** (`-ocr`, `-axe`, `-pdf`) içine yığılğan ve yerli çalışa; er hangi soruv yapmaylar.

## Ruhsatlar
- `storage`: sazlamalarıñıznı saqlamaq.
- Cümle saytlarğa erişim (`<all_urls>` üzerinde kontent skripti, cümle frame'ler): kontrast tüzetmelerini, temalarnı ve vasıtalarnı qullanmaq istegen er saifede tatbiq etmek içün kerek. Uzantı ümumen yaki saytlar boyunca öçürile bilir.

## Balalar
Claritas er kimsedan, balalardan da, şahsiy malümat toplamay.

## Özgerişler
Bu siyasettiñ özgerişleri bu dosyede ve repozitoriy tarihçesinde körüne: https://github.com/chiuta/Claritas

## Alâqa
Alexandru-Ionuț Chiuță (Alexio) · alexio@trom.tf
