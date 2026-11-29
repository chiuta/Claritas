# Claritas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya: 1.10.2 · Soñki yañartma: 22 Noyabr 2026**

Bedava, er şey bir yerde qullanılıcı erişilebilirlik uzantısı. Telemetriya yoq, ağ yoq, esap yoq: er şey brauzeriñizde qala.

Uyumluluq aracı degil: qullanıcı içün oqumanı yahşılaştıra, amma bir web saytını WCAG'ge uyğun yapmay.

## Neler yapa
- **Avtomatik kontrast tüzetme (WCAG AA/AAA)**: aqiqiy metin/arqa fon kontrastını ölçe ve yalıñız yetersiz metinni tüzete; faal olmağan maydanlar da bunıñ içinde. 1.8.1 versiyasından berli arqa fon resimleri üstündeki metinni de işleye (aynı menbadan yaki data: URL'lerinden resimlerniñ ortaçä rengi, yoqsa ihtiyatlı aq/qara saylav ve bir halo); kiçik simgeler arqa fon olaraq sayılmay. Açılıcı pencere (1.9): bütün ayarlar içinde qıdırma (`/` yaki Ctrl+K), tez areketler (soñraki tema, ses ile oqumaq, metin büyükligi), ok tuşları ile gezinilgen sabit sekme çubuğı, soñki sekmeniñ hatırlanması.
- **Basit rejim** (açılıcı pencere): yalıñız kontrast ve büyüklik, çoq saylavdan bunalğan insanlar içün; saylav hatırlanıla.
- **Yüksek kontrastlı temalar**, renk süzgeçleri, **renk körlüginiñ** tüzetilmesi ve taqlidi, mavi yarıq süzgeci, körüv taqlitçisi.
- **Metin**: sayfa yaqınlaştırması, metin büyükligi, aralıqlar, yazı çeşitleri (disleksiyağa uyğun, Lexend, Atkinson Hyperlegible), sol cenkke tizmek.
- **Oqumaq**: çizğıç, maska, büyüteç, oqucı rejimi, tez oqumaq, ses ile oqumaq (yerli sesler), export etilebilgen vurğulamalar.
- **Motor ve idare**: büyük basuv nişanları, kütüp basuv (dwell click), bir anaxtarlı taramaq, numaralı etiketler, yapıştırmanıñ açılması.
- **Sakinlik ve sabitlik**: banner'lerni ve açılıcı pencerelerni yaşıra, qayta aqış (reflow), GIF'lerni toqtata, odaqnı körünür tuta.
- **WCAG 2.2 denetlemesi**: daimiy közetüv ve qol ile teşkerüvler ile.
- **Yerli ekran körüntisi** (körüngen saha, bölge, bütün sayfa, unsur): añlatmalar ile, şahsiy malümatnıñ avtomatik yabılması ile (çerçevelerde ve shadow DOM içinde de) ve PNG + tasvir (.md) olğan ZIP ile.
- **Yerli ekran yazması**: basuv ve tuş qaplaması ve WebVTT areket jurnalı ile.
- **Profiller**, sayt başına ayarlar, JSON export/import, kurumsal siyasetler (managed storage).
- **8 til**: English, Română, Français, Italiano, Español, Português, Deutsch, Magyar.

## Quruv

Brauzeriñizge uyğun paketni seçiñiz (`dist/` papkasında yaki relizniñ fayllarında):

| Paket | Brauzerler |
|---|---|
| `claritas-chromium.zip` | Chrome, Edge, Opera / Opera GX, Brave, Vivaldi, Arc, Dia, Comet, Yandex, Whale ve Chromium 88+ üzerine qurulğan er brauzer |
| `claritas-firefox.zip` | Firefox (masaüstü 115+ ve Android 120+), LibreWolf, Zen, Floorp, Waterfox, Mullvad Browser |
| `claritas-safari-source.zip` | Safari macOS / iOS / iPadOS (Xcode olğan Mac kerek) |
| `claritas-firefox-legacy.zip` | Firefox 91–114 (ESR 91/102) — Eski brauzerler (tecribeli, Manifest V2; aqiqiy eski brauzerlerde teşkerilmedi) |
| `claritas-safari-legacy-source.zip` | Safari 14–15 (Xcode olğan Mac kerek) — Eski brauzerler (tecribeli, Manifest V2; aqiqiy eski brauzerlerde teşkerilmedi) |

Bildirilgen eñ az versiyalar (88 / 115 / 120) **sınalmadı**; yalıñız cari brauzer versiyalarında teşkerildi.

- **Chromium ailesi**: arhivni açıñız, uzantılar sayfasını açıñız (`chrome://extensions`, `edge://extensions`, `opera://extensions`…), *Developer mode*'ni yaqıñız, *Load unpacked*'ni seçiñiz ve papkanı kösteriñiz.
- **Firefox**: `about:debugging#/runtime/this-firefox` → *Load Temporary Add-on* → `manifest.json`. Daimiy quruv içün addons.mozilla.org'da unlisted add-on olaraq imzalañız (ID `claritas@trom.tf`).
- **Safari**: Xcode olğan Mac'te açılğan menba içinden `./build-safari.sh` işletiñiz, soñra Safari → Settings → Extensions içinde faallaştırıñız.
- **Mobil**: Firefox Android (şahsiy add-on kolleksiyası ile), Edge Android ve Samsung Internet (olarnıñ mağazaları ile). Android'de Chrome, Brave ve Opera uzantılarnı qabul etmey.

## Qısqa yollar

`Alt+Shift+O` yaq/söndür · `D` tema · `L` ses ile oqumaq · `G` çizğıç · `Alt+Shift+P` ekran körüntisi menyusı · `Alt+Shift+H` numaralı etiketler · `Alt+Shift+S` taramaq. Olarnı brauzeriñizniñ uzantı qısqa yol ayarlarında deñiştiriñiz (açılıcı pencerede bunıñ içün bir düyme bar).

## Mahremiyet

Ağ talapları yoq, telemetriya yoq, esaplar yoq. Ekran körüntileri ve yazmalar brauzeriñizde yerli olaraq yaratıla ve saqlana.

## Belli çeklemeler

- Safari ve Samsung Internet'te kurumsal (managed) siyasetler yoq; Firefox Android'de ekran yazması yoq.
- Safari iOS ekran körüntilerini kesebilir; bölge yaki unsur yaqalamasını qullanıñız.

## Ölçülgen netice

Aqiqiy sayfalarda ölçüldi (CI, Chrome for Testing, uzantısız da aynı yüklenegen 20 umumiy sayfa): bağımsız axe-core renk kontrastı qaidesi Claritas olmadan 292, Claritas ile 0 muvaffaqiyetsiz unsur bildirdi (20 sayfadan 11'inde başından yoq edi). Biraz farqlı sayfalar toplamında evelki bir çalıştırma (sayfalar çalıştırmalar arasında deñişe) 11 muvaffaqiyetsizlik qaldırdı ve bir sayfa tek bir unsur qadar yamanlaştı; onıñ içün “sıfır” kafolatlanmay. Ölçülmegenler: resimler yaki gradiyentler üstündeki metin, üzerine kelüv/odaq ahvalları, soñradan yüklengen münderice, kirişli sayfalar. Bu uyğunlıqnıñ isbatı degil.

[`tools/contrast_benchmark.py`](tools/contrast_benchmark.py) · [workflow](.github/workflows/benchmark.yml)

## Lisenziya

MIT — müellif aqqı Alexandru-Ionuț Chiuță (Alexio).

## Destek

Claritas size yardım etse, işni destekley bilesiñiz: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

Mahremiyet siyaseti: [PRIVACY.md](PRIVACY.md)

Web sayt: https://claritas.chiuta.ro

Quruv: https://claritas.chiuta.ro/#instalare · `install/install.sh` · `install/install.ps1`

Teşkerüv ahvalı (v1.5.5): CI'da Chromium, Edge, Brave, Firefox (bir qaç kanal), macOS'ta aqiqiy Safari 27.2, iPhone/iPad Simulator'da Safari 26.2, Android 14'te (emulyator) Chrome 113 ve Firefox 162 üzerinde avtomatik sınaldı. v1.7.0 içün Linux'ta CI'da teşkerildi: Opera 140 (12 sınav faylınıñ er biri). Vivaldi (Linux) yalıñız qısmen teşkerildi: avtomatik debugging bağlantısı çalışa, amma Vivaldi yañı sekmelerni açmay; onıñ içün bir sekmeli sınav (`test/t21_single_page.py`) content script'ni, denetleme qaidelerini, kontrastnı ve açılıcı pencere interfeysini teşkere. Teşkerilmegenler: aqiqiy Samsung Internet, aqiqiy Safari/iOS içinde faallaştırılğan uzantı, markalı Chrome. Alt+Shift+O/D/L/G qısqa yolları brauzerde qayta atanabilir; P/H/S/M sabittir. Tarif düymesi dexonline.ro yaki Wiktionary'ni yalıñız siz basqanda aça.

## İhtiyariy modullar (v1.8)
Er biri berkitilgen ahvalda sönük (açılıcı pencere → “Daha çoq” → “İhtiyariy modullar (v1.8)”). Er şey yerli çalışa; hiç bir yerge hiç bir şey yibermey.
- **Kontrast teşkerici** (Alt+Shift+I): er hangi metinniñ üstüne kelip yaki odaqlanıp onıñ aqiqiy renklerini, nisbetini, AA/AAA'nı ve teklif etilgen tüzetmeni körüñiz; sabitlemek içün basıñız.
- **Tab sırası haritası** (Alt+Shift+T): tab sırasında numaralı nişanlar, er bir idare unsurınıñ erişilebilir ismi ve rolü, meseleler ile (ismi yoq, müsbet tabindex, odaqlanabilir unsurda aria-hidden, odaqnıñ keri sekirmesi).
- **Oqumaq tizmesi ve notlar** (Alt+Shift+B): sayfalarnı, saylanğan metinni ve notlarnı brauzerde saqlay; Markdown/JSON export, JSON import.
- **Sayt başına öz CSS'iñiz** (Alt+Shift+U): yerli olaraq saqlana; `@import` ve haricıy URL'ler çıqarıla; başlanğıç parçaları (sabit çubuqlar, astı çizilgen bağlantılar, keñ aralıqlar, banner'lerni yaşırmaq).
- **Formulalar** (Alt+Shift+Q): MathML içün sözlü tasvirler (kesirler, dereceler, kökler, summalar, yunan arifleri; romen ve ingliz tillerinde) ve ses ile oqumaq.
- **Ses rehberi** (açılıcı pencere → Voice): tilinizge uyğun sesler sıralay, yerli sesler onlayn sesler aldında, sınav düymesi ile.
- **Cihazda yapay zeka** (Alt+Shift+A, B sınıfı): Chrome'nıñ Prompt API'si ile sayfa aqqında suallar ve teklif etilgen resim tasvirleri (yerli modeli olğan Chrome 148+). Yalıñız razılığıñız ile; “avtomatik yaratıldı” olaraq işaretlene. Aqiqiy model ile sınalmadı.
- **İhtiyariy paketler**: `-axe` axe-core denetlemesini (MPL-2.0), `-pdf` ise yerli PDF oqucını qoşa (pdf.js, Apache-2.0: münderice, qıdırma, temalar, ses ile oqumaq, .txt saqlamaq). Olarnı `tools/fetch_vendor.sh` ve soñra `python build.py` ile yapıñız.
- **Teşkerildi (Chromium, aqiqiy uzantı)**: `test/t15_v18.py`. Firefox teşkerüvleri `test/ff_selenium.py` içinde. CI'da tasdiqlandı (12 Noyabr 2026): aynı fayl ile Edge ve Opera (Linux) ve Linux ile Windows'ta (stable, ESR, beta, nightly, developer edition) `test/ff_selenium.py` içindeki Firefox teşkerüvleri; macOS Firefox çalışmadı (GitHub tezlik çekleme). Qapsamağan: Safari, aqiqiy cihazda model, .md/.json fayl yüklemesi.

## İhtiyariy modullar (v1.7)
Er biri berkitilgen ahvalda sönük (açılıcı pencere → “Daha çoq” → “İhtiyariy modullar (v1.7)”). Telemetriya yoq; “Brauzerden ne çıqa?” düymesi uzantınıñ öz kodunu oquy ve tapqan adreslerni ve ağ çağırmalarını tizmeley.
- **Tez gezinüv**: Alt+Shift+J/K soñraki/evelki başlıq, M/N soñraki/evelki landmark, L landmark'larnıñ, başlıqlarnıñ ve bağlantılarnıñ süzülebilgen tizmesi, G abzac yarıtması (paragraph spotlight); büyükçe körünür odaq.
- **Ses ile idare** (Alt+Shift+V): “soñraki başlıq”, “yaqınlaştır”, “oqu”, “yardım” kibi komandalar (romen tilindeki muqabilleri de). Chrome'da ses brauzerniñ söz hızmeti tarafından işlene; Firefox'ta o yoq.
- **Hulâsa, sadeleştirilgen metin, luğatça** (Alt+Shift+Y): istatistik cümle saylavı ile hulâsa (yapay zeka degil; yalıñız “Yerli yapay zeka” yanıq ve mevcut olsa Chrome'nıñ yerli modelini qullana), yalıñız uzun cümleleri bölgen sadeleştirme, sayfada tarif etilgen qısaltmalarnıñ ve uzun sözlerniñ luğatçası (import etilgen olsa yerli luğat ile).
- **Alt'sız resimler içün tasvirler**: yazıdan, başlıqtan, bağlantı metininden yaki fayl isminden; “avtomatik yaratıldı” olaraq işaretlene. Resimni tahlil etmey.
- **Canlı altyazılar** (Alt+Shift+C): yalıñız mikrofon tarafından alınğan söz; videolarda yaki sayfada oynağan ses degil.
- **Yañı profiller**: yaşlılar, titreme/motor, yarıqqa duyğunlıq, DEHB/odaq.
- **Sayt qaideleri**: JSON olaraq yaki söndürülecek domenler tizmesi olaraq export/import.
- **Denetleme esabatı**: WCAG 2.2 / EN 301 549 muqayeselendirmesi, tüzetme teklifleri ve saqlanğan bazaviy çizgi ile qıyaslama olğan HTML, CSV yaki JSON.
- **CI rejimi**: `python tools/claritas_ci.py https://example.com --format all --max-errors 0` (eşikten yuqarı çıqış kodu 1). Yalıñız Claritas'nıñ avtomatik qaidelerini qapsay.
- **Teşkerildi (Chromium, aqiqiy uzantı)**: `test/t14_v17.py` içinde 36 teşkerüv (gezinüv, tizme, yarıtma, ses komanda ayrıştırıcısı, alt, hulâsa/luğatça, esabatlar, profiller, qaide importı, mahremiyet paneli, söndürilgende temizlev). **Teşkerilmedi**: aqiqiy söz ile söz tanıma (yalıñız başlat/toqtat ve komanda ayrıştırıcısı), aqiqiy söz ile canlı altyazılar, modullarnıñ Firefox/Safari'de ahvalı.

[Emniyet](SECURITY.md) · [İdare](GOVERNANCE.md) · [Katkı](CONTRIBUTING.md) · [Kontrast qıyaslaması](tools/contrast_benchmark.py)

## İhtiyariy modullar (v1.6)
Er biri berkitilgen ahvalda sönük; açılıcı pencere → “İhtiyariy modullar” içinde yaqıñız. Hiç bir şey malümatnı brauzerden tışqarı yibermey.
- **Oqucıda söz türleri** (romen ve ingliz tillerinde): isim ─, fiil ╌, sıfat ┈, zarf ═ (yalıñız renk degil, farqlı astı çizgi usulları). Evristik, taqribiy.
- **Ek denetleme qaideleri**: yaramaz ARIA rolü, bozuq ARIA referansları, etiketsiz forma maydanları, yoq/eki sefer olğan `main`, `aria-hidden` içinde odaqlanabilir unsur, bloklanğan yaqınlaştırma, altyazısız video, ismsiz SVG, iç-içe interaktiv unsurlar, atlama bağlantısı yoq.
- **Yerli luğat**: JSON `{"word":"definition"}` yaki TSV faylını (eñ çoq 4 MB) import etesiñiz; saylav çubuğındaki 📖 düymesi evel orada qıdıra, soñra onlayn luğatnı aça.
- Brauzerniñ `storage.sync` ile **ayarlar sinhronizatsiyası** (yalıñız ayarlar ve sayt başına qaideler; luğat, yaqalamalar yaki yazmalar degil). Eñ soñki deñişiklik ğalebe qazana.
- **Yerli OCR** (ayrı `claritas-chromium-ocr.zip` / `claritas-firefox-ocr.zip`, ~20 MB): 8 tilniñ er biri içün til malümatı olğan Tesseract.js içine qoşulğan; `ocr.html` sayfası (açılıcı penceredeki düyme). Yalıñız Chromium'da avtomatik teşkerildi; Firefox ve Safari: teşkerilmedi (Safari OCR paketini almay).
