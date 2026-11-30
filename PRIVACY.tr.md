# Claritas — Gizlilik politikası

**Sürüm 1.10.2 · Son güncelleme: 18 Kas 2026** · English · [Română](PRIVACY.ro.md) · [Français](PRIVACY.fr.md) · [Italiano](PRIVACY.it.md) · [Español](PRIVACY.es.md) · [Português](PRIVACY.pt.md) · [Deutsch](PRIVACY.de.md) · [Magyar](PRIVACY.hu.md)

> Kaynak metin. Çeviriler makine destekli olup henüz ana dili konuşanlarca gözden geçirilmemiştir; ifadeler farklılık gösterirse bu İngilizce metin geçerlidir.

Claritas, ücretsiz, açık kaynaklı (MIT) bir erişilebilirlik uzantısıdır. **Telemetrisi, analitiği, hesabı ve kendine ait sunucusu yoktur.** Bu belge, tam olarak neyi sakladığını ve tarayıcınızın (Claritas'in değil) üçüncü bir tarafla konuştuğu birkaç durumu açıklar.

## Claritas neleri saklar
Her şey tarayıcınızın uzantı depolamasında (`storage.local`) tutulur:
- ayarlarınız, profilleriniz ve site başına kurallarınız;
- açtığınız isteğe bağlı özellikler: okuma listesi ve notlar, site başına CSS'iniz, içe aktardığınız bir sözlük dosyası, vurgulamalar.

Ekran görüntüleri ve ekran kayıtları tarayıcıda oluşturulur ve doğrudan İndirilenler klasörünüze kaydedilir. Claritas bunları asla yüklemez.

Bunların hepsini açılır pencereden dışa aktarabilir veya silebilir ya da uzantıyı kaldırabilirsiniz.

## Claritas neleri okur
İşini yapmak için (kontrastı düzeltmek, sesli okumak, denetlemek vb.) içerik betiği, ziyaret ettiğiniz sayfaları **tarayıcınızın içinde** okur. Sayfa içeriği Claritas tarafından hiçbir yere gönderilmez. İsteğe bağlı modüller panelindeki “Tarayıcıdan ne çıkıyor?” düğmesi, uzantının kendi kodunu okur ve bulduğu her ağ çağrısını listeler; böylece bunu kendiniz doğrulayabilirsiniz.

Bir arka plan resminin üzerine yerleştirilmiş metnin kontrastını tahmin etmek için içerik betiği, resim bir `data:`/`blob:` resmiyse veya sayfayla aynı siteden geliyorsa (normalde zaten tarayıcı önbelleğindedir) bu resmi yerel olarak çözebilir (küçük bir canvas). Başka sitelerden gelen resimleri Claritas asla getirmez ve resimle ilgili hiçbir şey saklanmaz veya gönderilmez.

## Verilerin tarayıcınızdan çıkabileceği durumlar
Bunlar hiçbir zaman varsayılan olarak açık değildir veya yalnızca sizin açık eyleminizle gerçekleşir:
1. **Tanım düğmesi**: yalnızca ona bastığınızda dexonline.ro veya Wiktionary'yi yeni bir sekmede açar. Bu siteler de baktığınız sözcüğü görür.
2. **Sesli denetim ve canlı altyazılar (Chrome)**: sesi, tarayıcının konuşma tanıma hizmeti Google'ın koşulları kapsamında işler. Firefox'ta böyle bir hizmet yoktur.
3. **Ayar eşitleme (varsayılan olarak kapalı)**: tarayıcınızın kendi `storage.sync` özelliğini kullanır; bunu tarayıcı sağlayıcınız eşitler. Yalnızca ayarlar ve site başına kurallar dahildir; sözlük, notlar, ekran görüntüleri veya kayıtlar asla dahil değildir.
4. **Cihaz üzerinde yapay zekâ (varsayılan olarak kapalı)**: bilgisayarınızda zaten bulunan modelle Chrome'un Prompt API'sini kullanır. Claritas sayfa metnini hiçbir sunucuya göndermez; Chrome kendi modelini indirebilir, bu Chrome'un davranışıdır.
5. **İsteğe bağlı paketler** (`-ocr`, `-axe`, `-pdf`) pakete dahildir ve yerel olarak çalışır; hiçbir istek yapmazlar.

## İzinler
- `storage`: ayarlarınızı kaydetmek.
- Tüm sitelere erişim (`<all_urls>` üzerinde içerik betiği, tüm çerçeveler): kontrast düzeltmelerini, temaları ve araçları kullanmayı seçtiğiniz her sayfada uygulamak için gereklidir. Uzantı genel olarak veya site başına devre dışı bırakılabilir.

## Çocuklar
Claritas, çocuklar dahil hiç kimseden kişisel veri toplamaz.

## Değişiklikler
Bu politikadaki değişiklikler bu dosyada ve depo geçmişinde görünür: https://github.com/chiuta/Claritas

## İletişim
Alexandru-Ionuț Chiuță (Alexio) · alexio@trom.tf
