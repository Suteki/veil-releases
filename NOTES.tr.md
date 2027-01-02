# Veil 0.25.0

[English](NOTES.md) · [Українська](NOTES.uk.md) · [Deutsch](NOTES.de.md) · [Español](NOTES.es.md) · [Français](NOTES.fr.md) · [日本語](NOTES.ja.md) · [Português do Brasil](NOTES.pt-BR.md) · [简体中文](NOTES.zh-Hans.md) · [한국어](NOTES.ko.md) · [Italiano](NOTES.it.md) · [Polski](NOTES.pl.md) · [繁體中文](NOTES.zh-Hant.md) · **Türkçe** · [العربية](NOTES.ar.md) · [Nederlands](NOTES.nl.md)

**[Kullanım kılavuzu](https://suteki.github.io/veil/0.25.0/tr/)** · [README](README.tr.md)

Veil, bir Git commit'den seçilen Swift ve TypeScript dosyalarının bir kopyasını hazırlar. Agent'e gizlenmiş kopyayı ver, sonra orijinal isimlerin geri yüklenmesiyle düzenlemeleri inceleyin.

## 0.25.0 sürümündeki yenilikler

- **Kategoriler** · **Proje istisnaları** → **Uygula ve tara** · Her satıra bir kural yazın. İstisnalar, seçilen klasör ve dalları için bu Mac’te saklanır. Raporda dosya yolu yerine F00001 gibi bir kod kullanılır. Kodu bu taramada arayın. Sonraki taramada kodlar değişebilir.
- Ajana yalnızca kontrol ettiğin kopyayı gönder. Guard korumasını her oturum için ayrı ayrı onayla. Güncellemeden sonra istemciyi yeniden başlat veya MCP bağlantısını yeniden kur.
- **Araçlar → Ajanları karşılaştır** · İki kopyayı yenileyin, iki aracı seçip farklı düzenlemeleri veya yalnızca birinin değiştirdiği dosyaları filtreleyin. Geri yüklenen adları kontrol edip boşlukları gösterin. Eksik kopya değişiklik olmadığı anlamına gelmez. Karşılaştırma salt okunurdur. Seçilen kopyaya dönüp düzenlemeleri yeniden inceleyin ve proje planında istediğiniz değişiklikleri onaylayın.

Eski bir sürüm bu güncellemeyi bulamazsa sözlükleri kaydedip Veil’den çıkın. Bu sürümün DMG dosyasını indirin, Uygulamalar’daki Veil’i bir kez elle değiştirip yeniden açın. Sonraki güncellemeleri uygulama içinden yapın.

## Güvenlik ve gizlilik denetimleri

**Testler** · 179 başarılı · 5 atlanan

**Güvenlik ve gizlilik** · 8/8 · `veil-privacy-0.25.0.zip`

## Nasıl paylaşılacağını seçin

- Bir klasör veya yerel dalını hassas bilgiler açısından tarama yapın. Proje terimlerini ekleyip PDF veya TXT raporu dışa aktarın.
- Bir görev için sadece görevlere gerekli dosyaları seçin. Her oturum için yeni aliaslar oluşturun veya her agent için ayrı sözlükler oluşturun. Ultra token tahminlerini orijinal ve standart maskleme ile karşılaştırın.
- Giden görev ve kodu inceleyin. Değişiklikleri yerel olarak inceleyin ve karar vermeden önce ayrı olarak kaydedin.
- Veil’i tek başına kullanın veya anlık görüntüler ve geri alma için AI Integrity Guard’a bağlayın.

## Çalışan bir görevi kontrol edin

- Bir repo okunuyor, özel bilgiler aranıyor ve bir kopya hazırlanıyor. Mevcut adım, bir spinner ve geçiş süresi gösteriliyor. İptal ya da Esc tuşuna basarak beklenen inceleme bırakılır. Geç geçiş sonuçları, atılan paneli tekrar açamaz veya daha yeni bir seçimle üzerine yazmaz.
- CLI ve MCP inceleme pencereleri, kalan süreyi gösterir. Veil, onay almadan 120 saniye sonra veya MCP istemcisi bağlantıyı kopararak bir gizlilik kontekst isteğini reddeder.
- Bir agent'ı durdurduktan sonra, işlemi tamamen kapatmadan önce klasörün tekrar kullanımını bekleyin. Başka bir korunmuş çalışmayı başlatmadan önce Guard'ın bağlantısını kontrol edin.

## Dene

[Seven Moonpost dosyasını](examples/moonpost.zip) kullanarak bir dalı inceleyin, bir hesaplamaı gizleyin ve üç öneriyi karşılaştırın. Rehber, sözlükü koruyarak, bir oturumu aktararak ve bir öneriyi kaydetmeden kaynak kodunu değiştirmeden nasıl yapabileceğinizi açıklar.

## Diller

Arayüz, uyarılar, raporlar, rehberler ve Moonpost demonstrasyonları 15 dilde mevcuttur. Bu sayfanın üst kısmında bulunan bağlantıları kullanarak dili değiştirebilirsiniz.

## Yükle

Apple silikonu destekleyen macOS 14 veya sonraki sürümlerde imzalı DMG dosyasını kullanın. Uygulama ayrıca DMG dosyasını otomatik güncellemeler için kullanır. ZIP dosyası, el ile kurulum için aynı uygulamayı içerir. Disk görüntüsünü doğrulamak için `SHA256SUMS` dosyasını aynı klasöre indirin ve orada bu komutu çalıştırın.

```sh
grep '  Veil-0.25.0-macOS-arm64\.dmg$' SHA256SUMS | shasum -a 256 -c -
```

Hiçbir tarama %100 gizlilik garantisi vermez. Paylaşmadan önce maskelenmiş kodu ve görev metnini kendiniz okuyun.
