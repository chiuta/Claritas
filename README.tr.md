# Claritas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm: 1.10.2 · Son güncelleme: 22 Kasım 2026**

Ücretsiz, hepsi bir arada erişilebilirlik eklentisi. Telemetri yok, ağ yok, hesap yok: her şey tarayıcınızda kalır.

Bir uyumluluk aracı değildir: kullanıcı için okumayı iyileştirir, bir web sitesini WCAG ile uyumlu hâle getirmez.

## Ne yapar
- **Otomatik kontrast düzeltme (WCAG AA/AAA)**: gerçek metin/arka plan kontrastını ölçer ve yalnızca yetersiz metni ayarlar; devre dışı alanlar da buna dahildir. 1.8.1 sürümünden beri arka plan görselleri üzerindeki metni de ele alır (aynı kaynaktan veya data: URL'lerinden gelen görsellerin ortalama rengi, aksi hâlde temkinli bir beyaz/siyah seçimi ile bir hale); küçük simgeler arka plan olarak değerlendirilmez. Açılır pencere (1.9): tüm ayarlarda arama (`/` veya Ctrl+K), hızlı eylemler (sonraki tema, sesli okuma, metin boyutu), ok tuşlarıyla gezinilen sabit sekme çubuğu, son sekmenin hatırlanması.
- **Basit mod** (açılır pencere): yalnızca kontrast ve boyut; çok sayıda seçenek karşısında bunalan kişiler için; seçim hatırlanır.
- **Yüksek kontrastlı temalar**, renk filtreleri, **renk körlüğü** düzeltme ve benzetimi, mavi ışık filtresi, görme benzetici.
- **Metin**: sayfa yakınlaştırma, metin boyutu, aralıklar, yazı tipleri (disleksi dostu, Lexend, Atkinson Hyperlegible), sola hizalama.
- **Okuma**: cetvel, maske, büyüteç, okuyucu modu, hızlı okuma, sesli okuma (yerel sesler), dışa aktarılabilir vurgulamalar.
- **Motor beceriler ve denetim**: büyük tıklama hedefleri, bekleyerek tıklama (dwell click), tek anahtarlı tarama, numaralı etiketler, yapıştırma engelini kaldırma.
- **Sakinlik ve kararlılık**: bannerları ve açılır pencereleri gizler, yeniden akış (reflow), GIF'leri dondurur, odağı görünür tutar.
- **WCAG 2.2 denetimi**: sürekli izleme ve elle yapılan kontrollerle.
- **Yerel ekran görüntüsü** (görünen alan, bölge, tüm sayfa, öğe): ek açıklamalarla, kişisel verilerin otomatik örtülmesiyle (çerçeveler ve shadow DOM içinde de) ve PNG + açıklama (.md) içeren bir ZIP ile.
- **Yerel ekran kaydı**: tıklama ve tuş bindirmesi ve bir WebVTT eylem günlüğü ile.
- **Profiller**, site başına ayarlar, JSON dışa/içe aktarma, kurumsal ilkeler (managed storage).
- **8 dil**: English, Română, Français, Italiano, Español, Português, Deutsch, Magyar.

## Kurulum

Tarayıcınıza uygun paketi seçin (`dist/` klasöründe veya sürüm dosyalarında):

| Paket | Tarayıcılar |
|---|---|
| `claritas-chromium.zip` | Chrome, Edge, Opera / Opera GX, Brave, Vivaldi, Arc, Dia, Comet, Yandex, Whale ve Chromium 88+ tabanlı tüm tarayıcılar |
| `claritas-firefox.zip` | Firefox (masaüstü 115+ ve Android 120+), LibreWolf, Zen, Floorp, Waterfox, Mullvad Browser |
| `claritas-safari-source.zip` | Safari macOS / iOS / iPadOS (Xcode kurulu bir Mac gerekir) |
| `claritas-firefox-legacy.zip` | Firefox 91–114 (ESR 91/102) — Eski tarayıcılar (deneysel, Manifest V2; gerçek eski tarayıcılarda doğrulanmadı) |
| `claritas-safari-legacy-source.zip` | Safari 14–15 (Xcode kurulu bir Mac gerekir) — Eski tarayıcılar (deneysel, Manifest V2; gerçek eski tarayıcılarda doğrulanmadı) |

Bildirilen asgari sürümler (88 / 115 / 120) **sınanmamıştır**; yalnızca güncel tarayıcı sürümlerinde doğrulanmıştır.

- **Chromium ailesi**: arşivi açın, eklentiler sayfasını açın (`chrome://extensions`, `edge://extensions`, `opera://extensions`…), *Geliştirici modu*'nu açın, *Paketlenmemiş öğe yükle*'yi seçin ve klasörü belirtin.
- **Firefox**: `about:debugging#/runtime/this-firefox` → *Load Temporary Add-on* → `manifest.json`. Kalıcı kurulum için addons.mozilla.org üzerinde listelenmemiş (unlisted) bir eklenti olarak imzalayın (ID `claritas@trom.tf`).
- **Safari**: Xcode kurulu bir Mac'te, arşivden çıkarılan kaynaktan `./build-safari.sh` komutunu çalıştırın, ardından Safari → Settings → Extensions bölümünden etkinleştirin.
- **Mobil**: Firefox Android (özel bir eklenti koleksiyonu aracılığıyla), Edge Android ve Samsung Internet (mağazaları aracılığıyla). Android'de Chrome, Brave ve Opera eklenti kabul etmez.

## Kısayollar

`Alt+Shift+O` aç/kapat · `D` tema · `L` sesli okuma · `G` cetvel · `Alt+Shift+P` ekran görüntüsü menüsü · `Alt+Shift+H` numaralı etiketler · `Alt+Shift+S` tarama. Bunları tarayıcınızın eklenti kısayol ayarlarından değiştirin (açılır pencerede bunun için bir düğme vardır).

## Gizlilik

Ağ isteği yok, telemetri yok, hesap yok. Ekran görüntüleri ve kayıtlar tarayıcınızda yerel olarak oluşturulur ve kaydedilir.

## Bilinen sınırlar

- Safari ve Samsung Internet'te kurumsal (managed) ilkeler yoktur; Firefox Android'de ekran kaydı yoktur.
- Safari iOS ekran görüntülerini kırpabilir; bölge veya öğe yakalamayı kullanın.

## Ölçülen sonuçlar

Gerçek sayfalarda ölçülmüştür (CI, Chrome for Testing, eklenti olmadan da aynı şekilde yüklenen 20 herkese açık sayfa): bağımsız axe-core renk kontrastı kuralı, Claritas olmadan 292, Claritas ile 0 başarısız öğe bildirdi (20 sayfadan 11'inde baştan hiç yoktu). Biraz farklı bir sayfa kümesinde yapılan daha önceki bir çalıştırmada (sayfalar çalıştırmalar arasında değişir) 11 başarısızlık kaldı ve bir sayfa tek bir öğe kadar kötüleşti; dolayısıyla “sıfır” garanti edilmez. Ölçülmeyenler: görsellerin veya gradyanların üzerindeki metin, üzerine gelme/odak durumları, sonradan yüklenen içerik, oturum açmayı gerektiren sayfalar. Bu, uygunluğun kanıtı değildir.

[`tools/contrast_benchmark.py`](tools/contrast_benchmark.py) · [workflow](.github/workflows/benchmark.yml)

## Lisans

MIT — telif hakkı Alexandru-Ionuț Chiuță (Alexio).

## Destek

Claritas size yardımcı oluyorsa çalışmayı destekleyebilirsiniz: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

Gizlilik politikası: [PRIVACY.md](PRIVACY.md)

Web sitesi: https://claritas.chiuta.ro

Kurulum: https://claritas.chiuta.ro/#instalare · `install/install.sh` · `install/install.ps1`

Doğrulama durumu (v1.5.5): CI'da Chromium, Edge, Brave, Firefox (birkaç kanal), macOS'ta gerçek Safari 27.2, iPhone/iPad Simulator'da Safari 26.2, Android 14'te (emülatör) Chrome 113 ve Firefox 162 üzerinde otomatik olarak sınanmıştır. v1.7.0 için Linux'ta CI'da doğrulanmıştır: Opera 140 (12 sınama dosyasının tamamı). Vivaldi (Linux) yalnızca kısmen doğrulanmıştır: otomatik hata ayıklama bağlantısı çalışır, ancak Vivaldi yeni sekmeleri sunmaz; bu yüzden tek sekmeli bir sınama (`test/t21_single_page.py`) içerik betiğini, denetim kurallarını, kontrastı ve açılır pencere arayüzünü denetler. Doğrulanmayanlar: gerçek Samsung Internet, gerçek Safari/iOS içinde etkinleştirilmiş eklenti, markalı Chrome. Alt+Shift+O/D/L/G kısayolları tarayıcıda yeniden atanabilir; P/H/S/M sabittir. Tanım düğmesi, dexonline.ro veya Wiktionary'yi yalnızca siz tıkladığınızda açar.

## İsteğe bağlı modüller (v1.8)
Hepsi varsayılan olarak kapalıdır (açılır pencere → “Daha fazla” → “İsteğe bağlı modüller (v1.8)”). Her şey yerel çalışır; hiçbir yere hiçbir şey gönderilmez.
- **Kontrast denetçisi** (Alt+Shift+I): herhangi bir metnin üzerine gelin veya odaklanın; gerçek renklerini, oranını, AA/AAA durumunu ve önerilen düzeltmeyi görürsünüz; sabitlemek için tıklayın.
- **Sekme sırası haritası** (Alt+Shift+T): sekme sırasına göre numaralı rozetler, her denetimin erişilebilir adı ve rolü ve sorunlar (adsız, pozitif tabindex, odaklanabilir öğede aria-hidden, odağın geri sıçraması).
- **Okuma listesi ve notlar** (Alt+Shift+B): sayfaları, seçili metni ve notları tarayıcıda kaydeder; Markdown/JSON dışa aktarma, JSON içe aktarma.
- **Site başına kendi CSS'iniz** (Alt+Shift+U): yerel olarak saklanır; `@import` ve harici URL'ler kaldırılır; başlangıç parçacıkları (sabit çubuklar, altı çizili bağlantılar, daha geniş aralıklar, bannerları gizleme).
- **Formüller** (Alt+Shift+Q): MathML için sesli betimlemeler (kesirler, üsler, kökler, toplamlar, Yunan harfleri; Rumence ve İngilizce) ve sesli okuma.
- **Ses rehberi** (açılır pencere → Voice): dilinize uygun sesleri sıralar, yerel olanlar çevrimiçi olanlardan önce gelir; bir sınama düğmesi vardır.
- **Cihaz üzerinde yapay zekâ** (Alt+Shift+A, B sınıfı): Chrome'un Prompt API'si aracılığıyla sayfa hakkında sorular ve önerilen görsel betimlemeleri (yerel modelli Chrome 148+). Yalnızca onayınızla; “otomatik oluşturuldu” olarak işaretlenir. Gerçek bir modelle sınanmamıştır.
- **İsteğe bağlı paketler**: `-axe` axe-core denetimini (MPL-2.0), `-pdf` ise yerel bir PDF okuyucu ekler (pdf.js, Apache-2.0: içindekiler, arama, temalar, sesli okuma, .txt kaydetme). Bunları `tools/fetch_vendor.sh` ve ardından `python build.py` ile derleyin.
- **Doğrulandı (Chromium, gerçek eklenti)**: `test/t15_v18.py`. Firefox denetimleri `test/ff_selenium.py` içindedir. CI'da doğrulandı (12 Kasım 2026): aynı dosyayla Edge ve Opera (Linux) ve Linux ile Windows'ta (stable, ESR, beta, nightly, developer edition) `test/ff_selenium.py` içindeki Firefox denetimleri; macOS Firefox çalışmadı (GitHub hız sınırı). Kapsam dışı: Safari, gerçek bir cihaz üzeri model, .md/.json dosya indirme.

## İsteğe bağlı modüller (v1.7)
Hepsi varsayılan olarak kapalıdır (açılır pencere → “Daha fazla” → “İsteğe bağlı modüller (v1.7)”). Telemetri yoktur; “Tarayıcıdan ne çıkıyor?” düğmesi eklentinin kendi kodunu okur ve bulduğu adresleri ve ağ çağrılarını listeler.
- **Hızlı gezinme**: Alt+Shift+J/K sonraki/önceki başlık, M/N sonraki/önceki landmark, L landmark, başlık ve bağlantıların süzülebilir listesi, G paragraf spot ışığı; daha büyük görünür odak.
- **Sesli denetim** (Alt+Shift+V): “sonraki başlık”, “yakınlaştır”, “oku”, “yardım” gibi komutlar (Rumence karşılıkları da). Chrome'da ses, tarayıcının konuşma hizmeti tarafından işlenir; Firefox'ta bu yoktur.
- **Özet, sadeleştirilmiş metin, sözlükçe** (Alt+Shift+Y): istatistiksel cümle seçimiyle özet (yapay zekâ değil; yalnızca “Yerel yapay zekâ” açık ve kullanılabilirse Chrome'un yerel modelini kullanır), yalnızca uzun cümleleri bölen sadeleştirme, sayfada tanımlanan kısaltmaların ve uzun sözcüklerin sözlükçesi (içe aktarılmışsa yerel sözlükle).
- **Alt metni olmayan görseller için betimlemeler**: alt yazıdan, başlıktan, bağlantı metninden veya dosya adından; “otomatik oluşturuldu” olarak işaretlenir. Görseli çözümlemez.
- **Canlı altyazılar** (Alt+Shift+C): yalnızca mikrofonun algıladığı konuşma; videolarda veya sayfada çalan ses değil.
- **Yeni profiller**: yaşlı yetişkinler, titreme/motor, ışığa duyarlılık, DEHB/odaklanma.
- **Site kuralları**: JSON olarak veya devre dışı bırakılacak alan adları listesi olarak dışa/içe aktarma.
- **Denetim raporu**: WCAG 2.2 / EN 301 549 eşlemesi, düzeltme önerileri ve kayıtlı bir temel çizgiyle karşılaştırma içeren HTML, CSV veya JSON.
- **CI modu**: `python tools/claritas_ci.py https://example.com --format all --max-errors 0` (eşiğin üzerinde çıkış kodu 1). Yalnızca Claritas'ın otomatik kurallarını kapsar.
- **Doğrulandı (Chromium, gerçek eklenti)**: `test/t14_v17.py` içinde 36 denetim (gezinme, liste, spot ışığı, sesli komut ayrıştırıcısı, alt, özet/sözlükçe, raporlar, profiller, kural içe aktarma, gizlilik paneli, devre dışı bırakınca temizlik). **Doğrulanmadı**: gerçek konuşmayla konuşma tanıma (yalnızca başlatma/durdurma ve komut ayrıştırıcısı), gerçek konuşmayla canlı altyazılar, modüllerin Firefox/Safari'deki durumu.

[Güvenlik](SECURITY.md) · [Yönetişim](GOVERNANCE.md) · [Katkıda bulunma](CONTRIBUTING.md) · [Kontrast kıyaslaması](tools/contrast_benchmark.py)

## İsteğe bağlı modüller (v1.6)
Hepsi varsayılan olarak kapalıdır; açılır pencere → “İsteğe bağlı modüller” bölümünden açın. Hiçbir şey tarayıcı dışına veri göndermez.
- **Okuyucuda sözcük türleri** (Rumence ve İngilizce): isim ─, fiil ╌, sıfat ┈, zarf ═ (yalnızca renk değil, farklı alt çizgi stilleri). Sezgisel, yaklaşık.
- **Ek denetim kuralları**: geçersiz ARIA rolü, bozuk ARIA başvuruları, etiketsiz form alanları, eksik/yinelenen `main`, `aria-hidden` içinde odaklanabilir öğe, engellenmiş yakınlaştırma, altyazısız video, adsız SVG, iç içe etkileşimli öğeler, atlama bağlantısı yok.
- **Yerel sözlük**: bir JSON `{"word":"definition"}` veya TSV dosyası (en çok 4 MB) içe aktarırsınız; seçim çubuğundaki 📖 düğmesi önce burada arar, sonra çevrimiçi sözlüğü açar.
- Tarayıcının `storage.sync` özelliği aracılığıyla **ayar eşitleme** (yalnızca ayarlar ve site başına kurallar; sözlük, yakalamalar veya kayıtlar değil). En son değişiklik geçerli olur.
- **Yerel OCR** (ayrı `claritas-chromium-ocr.zip` / `claritas-firefox-ocr.zip`, ~20 MB): 8 dilin tamamı için dil verileriyle birlikte gelen Tesseract.js; `ocr.html` sayfası (açılır penceredeki düğme). Yalnızca Chromium'da otomatik doğrulandı; Firefox ve Safari: doğrulanmadı (Safari OCR paketini almaz).
