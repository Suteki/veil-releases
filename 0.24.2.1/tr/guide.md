# Veil · 0.24.2.1

[Kullanım kılavuzu](https://suteki.github.io/veil/0.24.2.1/tr/) · [Mac için indir](https://github.com/Suteki/veil/releases/tag/v0.24.2.1)


### İlk adımlar

- [Genel bakış](#overview)
- [Gizlilik kontrolüyle başlayın](#install)
- [İnceleme için kod paylaşma](#cases)
- [Sınır ve geriye dönük destek](#limits)

### Örnek proje

- [Moonpost · Git](#moonpost-git)
- [Geri alınabilir bir değişikliği dene](#moonpost)
- [Üç öneriyi karşılaştırın](#compare)

### Nasıl yapılır

- [Demo · Maskeleme ve geri yükleme](#v-demo)
- [Gizlilik denetimi · Atlanma nedenleri](#v-audit)
- [Dal ve dosyalar · Bağımlılıklar](#v-scope)
- [Maskeleme ilkesi · Sayı işleme](#v-numbers)
- [Yeni takma adlar · Token tahmini](#v-rotation)
- [Paylaşmadan önce · Gizlilik raporu](#v-export)
- [Aracı başına · Ajanları karşılaştır](#v-recipients)
- [Başka bir ajan için kopya · ZIP](#v-zip)
- [İsteğe · Codex CLI](#v-codex)
- [Bu oturumu Guard ile koru](#v-guard)
- [Konuk macOS · Guard](#v-guest)
- [Düzenlemeleri geri al · Değişiklik aktarım kuralları](#v-return)
- [Boşlukları göster](#review-changes)
- [Proje Planını incele · Geri al](#v-apply)
- [Oturumu sürdür · Şifreli kasa](#v-recovery)
- [Veri yönet · Veil kasası](#v-vault)
- [Durum denetimi · Raporlar](#v-diagnostics)
- [Uygulama bütünlüğü · Veil Güncelleme](#v-updates)
- [Bir oturumu Guard ile koru](#connected)
- [Bir ara sonra devam et](#recovery)

### Başvuru

- [Kestirmeler ve tercihler](#shortcuts)
- [Erişilebilirlik](#accessibility)
- [Terminal ve MCP](#terminal)
- [CLI başvuru kılavuzu](#cli-reference)
- [MCP araçları](#mcp-tools)
- [Çevrimdışı modu](#offline)
- [Çalışan bir görevi kontrol edin](#cancel)
- [Sürüm notları](#release)

<a id="overview"></a>

## Genel bakış

**Veil**, dahili adları maskelemenize ve yalnızca yapay zekâ ajanının ihtiyaç duyduğu kodu paylaşmanıza yardımcı olan bir macOS uygulamasıdır.

Bir Git işleminden Swift veya TypeScript dosyalarını seçin. Veil, Mac'inizde ayrı bir kopya oluşturur ve dosya, fonksiyon ve değişken adlarını aliaslarla değiştirir. Agent'in düzenlemelerini döndürdüğünde, Veil orijinal adları geri yükler ve inceleyebilirsiniz. Ne kadarı repo'ya eklenir, sizin kararınıza bağlıdır.

Veil bağımsız olarak çalışır. [AI Integrity Guard](https://suteki.github.io/ai-integrity-guard/0.24.2.1/tr/) oturum izleme, anlık görüntü ve geri alma özellikleri ekler.

[GateCheck](https://github.com/Suteki/gatecheck) macOS güvenlik ayarlarını, DNS’i ve Git depolarını değişiklik yapmadan denetler.

![Bir dosya seçme, dosyayı maskleme, çarpanı inceleme ve elden geçişi hazırlama](../media/veil-flow-tr.gif)

*Moonpost, bir teslimat hizmeti olarak sanatsal bir hizmettir. Bu örnekte yer alan ekranlar gerçek bir Veil ekranıdır. Örnek, yerel dosya düzenlemeleri ve simüle edilmiş bir Guard alıcısı kullanmaktadır. Kodu hiçbir modela göndermeden tekrarlayabilirsiniz.*

**Hiçbir otomatik denetim %100 gizlilik garantisi vermez.** Göndermeden önce her dosyayı ve görev metnini kendiniz inceleyin. Özgün klasöre erişim izni olan yerel bir ajan içeriği hâlâ okuyabilir.

<a id="install"></a>

## Gizlilik kontrolüyle başlayın

[Mac için indir · 0.24.2.1](https://github.com/Suteki/veil/releases/tag/v0.24.2.1)

Eski Veil sürümü güncellenemiyorsa güncel sürümü bir kez elle yükleyin. Sözlükleri kaydedin, Veil’den çıkın ve Uygulamalar klasöründeki uygulamayı değiştirin. Yeniden açıp sürümü kontrol edin.

Uygulamayı yeniden açtığınızda aynı macOS hesabının etkin penceresine dönersiniz. CLI ve MCP aynı anda çalışabilir.

Apple çipli ve macOS 14 veya daha yeni bir sürüm kullanan Mac’te imzalı ve onaylı DMG dosyasını açın. **Veil** uygulamasını Uygulamalar’a sürükleyip açın. Kopya oluşturmadan önce [ana ekrandan](../media/veil-home-tr.png) ayrı bir **Gizlilik denetimi** yapabilirsiniz. Dili değiştirmek için araç çubuğundaki küre menüsünü açın.

![Veil](../media/veil-home-tr.png)

- Mevcut dosyalar, görünmeyen öğeler ve yerel düzenlemeleri içermek üzere bir klasör seçin. İncelemek istediğiniz yerel Git dalını seçin. Dal seçeneği, henüz kaydedilmemiş düzenlemeleri dışlar.
- Özel terimler ekleyin, örneğin ürün adı. Bir bulgu açın ve bunu yerel olarak inceleyin. Atlanan dosyaları kontrol edin ve tarama hiçbir şey bulmamış olmasına rağmen sınırlarını kontrol edin.
- Seçilen bölümler veya özetin PDF veya TXT rapor olarak dışa aktarılabilir. Raporu paylaşmadan önce okunmalıdır. Tamamlanmış bir kontrol, projeyi güvenli olarak tanımlamaz.

![Gizlilik denetimi](../media/veil-scan-tr.png) ![Gizlilik denetimi · Atlanma nedenleri](../media/veil-audit-tr.png)

<a id="cases"></a>

## İnceleme için kod paylaşma

**Son değişikliklerimde müşteri adı geçiyor mu?** Müşteri adını arama terimi olarak ekleyip klasörde [gizlilik kontrolü](../media/veil-audit-tr.png) çalıştır. Aynı işlemi dalda tekrarla. Yalnızca klasördeki bir eşleşme henüz kayda alınmamış bir değişiklik olabilir. Her iki taramada atlanan dosyalara bak.

![Gizlilik denetimi · Atlanma nedenleri](../media/veil-audit-tr.png)

**İndirim formülü gizli.** [Maskelenmiş kopyayı](../media/veil-compare-tr.png) oku. `0.17` anlaşmadaki oranı açığa çıkarıyorsa formülü dışarıda bırak. Ajana kurgusal oranlarla ayrı bir test ver ve görev metnini de kontrol et.

![İncele ve oluştur… → Karşılaştır → Asıl dosyayı göster](../media/veil-compare-tr.png)

**İki bağımsız öneri istiyorum.** Aynı commit üzerinden [Codex ve Claude Code](../media/veil-agents-tr.png) için ayrı kopyalar oluştur. Her kopyanın sözlüğünü sakla. Adları geri yükle ve karar vermeden önce her iki öneride de aynı testleri çalıştır.

![Aracı başına · Ajanları karşılaştır](../media/veil-agents-tr.png)

**Ajan çalışırken bir ekip arkadaşım dosyayı düzeltti.** [Değişiklikleri incele](../media/veil-review-tr.png) ve öneriyi ayrı kaydet. Güncel dosyayla karşılaştırıp yalnızca eksik değişikliği uygula. Böylece arkadaşının düzeltmesi korunur.

![Düzenlemeleri geri al](../media/veil-review-tr.png)

<a id="limits"></a>

## Sınır ve geriye dönük destek

- Bu akış, bir commit'den seçilen Swift ve TypeScript dosyalarını hedef alır. Git tarihçesi, ilgisiz dosyalar ve medya, gizli kopya işleminden dışarı bırakılır. Diziyi, orijinal karşılaştırmayı, yerel yolları veya onaylanmamış talimatları kopya ile birlikte göndermeyin.
- İsimler değişebilir, ancak yapı, sayılar, bağımlılıklar ve davranışlar tanımlanabilir. Maskeli kod derlenemez. Döner kodu inceleyin ve yerel olarak test edin.
- Bir kapaklı klasör, bir işlemi Mac'in diğer bölümlerinden izole edemez. İzole edilme gerekiyorsa, sadece onaylanan kopya üzerinde erişime sahip olan bir ayrı birim kullanın.
- Bir kaybolmuş sözlük, orijinal isimleri geri almak için imkansız hale getirebilir.

![Maskeleme ilkesi](../media/veil-policy-tr.png)

<a id="moonpost-git"></a>

## Moonpost · Git

[Yedi örnek dosyayı indirin](../examples/moonpost.zip)

Ay’da teslimat yapan bir ekip iniş için yakıt rezervini %5’ten %8’e çıkarmak istiyor. ZIP dosyası örnek Swift ve TypeScript kodu, ayarlar ve ayrılmış alan adlarını kullanan kurgusal iletişim bilgileri içerir. Kimlik bilgileri veya Git geçmişi içermez.

ZIP dosyasını mevcut depoların dışında yeni bir klasöre çıkarın. Git’in kurulu olduğundan emin olun. Terminal’de `Moonpost` klasörüne geçin ve aşağıdaki komutları çalıştırın. Örnek ad ve e-posta yalnızca bu commit için geçerlidir.

```sh
git init -b flight/reserve
git add -- Contacts.md Dispatch.ts FlightPlan.swift Payload.swift Reserve.swift Settings.json Telemetry.swift
git -c user.name=Fixture -c user.email=test@example.invalid commit -m 'Review landing reserve'
```

![Dal ve dosyalar](../media/veil-scope-tr.png)

<a id="moonpost"></a>

## Geri alınabilir bir değişikliği dene

Görev, Moonpost uçuşunun yakıt rezervini 5%’den 8%’e çıkarmaktır. Agent sadece `Reserve.swift` dosyasını ihtiyaç duyar. İletişim bilgileri ve tahliye adresleri metin içinde yer almayabilir.

[Yedi örnek dosyayı indir](../examples/moonpost.zip) ve [yerel Git ayarlarını izleyin](#moonpost-git). Mevcut depolardan dışında, yeni bir klasör kullanın.

1. `flight/reserve`'ı `Moonpost` olarak özel bir terim olarak tarama yap. Yedi dosyadan dörtü işaretlenmeli.

   ![1 · Gizlilik denetimi · Atlanma nedenleri](../media/veil-audit-tr.png)

2. Maskeleme için bu dalı açın. [Yalnızca `Reserve.swift` dosyasını seçin](../media/veil-scope-tr.png), **Aracı başına → Antigravity** seçeneğini belirleyin ve **Ultra** modunu etkinleştirin. Bu seçim aracıyı başlatmaz.

   ![2 · Dal ve dosyalar](../media/veil-scope-tr.png)

3. Veil’de [iki sürümü karşılaştırın](../media/veil-compare-tr.png). `landingReserve`, `usableFuel` ve `safetyMargin` adları [maskelenmiş kopyada](../media/veil-ultra-tr.png) bulunmamalıdır. Çarpan görünür kalmalıdır.

   ![3 · İncele ve oluştur… → Karşılaştır → Asıl dosyayı göster](../media/veil-compare-tr.png)

4. Yükleme, repo dışına bir klasöre atılmalı. Oluşturulan Swift dosyasında, sadece `0.05` değerinin `0.08` ile değiştirilmesi gerekir.

   ![4 · Ultra · Yeni takma adlar · Token tahmini](../media/veil-ultra-tr.png)

5. **Düzenlemeleri kontrol et** seçin. Orijinal isimlerle farkı okuyun, `Reserve.swift` dosyasını seçin ve **Ayrı Kaydet...** seçeneğini tıklayın. Kaydedilen öneriyi orijinalle karşılaştırın. Repository hâlâ `0.05` olmalı.

   ![5 · Düzenlemeleri geri al](../media/veil-review-tr.png)

<a id="compare"></a>

## Üç öneriyi karşılaştırın

**Bir Oturum İçin** seçildiğinde her seferinde yeni bir alias kümesi elde edilir. **Ağ Entegrasyonu İçin** seçildiğinde her alıcıya ayrı bir kopya ve sözlük verilir. Her öneri, kendi sözlüğüyle birlikte tutulmalıdır. Oturum kapatılacak veya iş aktarılacak öncesinde sözlüklerin şifreli kopyaları kaydedilmelidir.

![Aracı başına · Ajanları karşılaştır](../media/veil-agents-tr.png)

Örnek, Codex'e 7%, Claude Code'a 9% ve Antigravity'e 8% atıyor. Bu test girişleri. Aynı başlangıç komitini kullanarak önerileri karşılaştırın. 8% değişikliği seçip proje testlerini çalıştırın ve sonra değişikliği kaydedin.

![Düzenlemeleri geri al](../media/veil-review-tr.png)

### Ultra daha az belirteç kullanır mı?

[Token karşılaştırması](../media/veil-tokens-tr.png)’nı açın. Ultra ile standart maskleme **ve** orijinali karşılaştırın. Daha kısa aliaslar, maskleme maliyetini azaltabilir, ancak küçük bir dosya hâlâ orijinalinden daha fazla token alabilir. Sayılar tokenizer ve aliaslara göre değişir. Bu değerler, sağlayıcı ücretleri veya cevap kalitesini ölçmez.

![Yeni takma adlar · Token tahmini](../media/veil-tokens-tr.png)

<a id="v-demo"></a>

## Demo · Maskeleme ve geri yükleme

Yerleşik demoda hazırlıktan geri yüklemeye kadar tüm süreci model kullanmadan deneyin. İndirilebilir Moonpost projesindeki görev farklıdır.

1. **Demo → Kopyayı önizle** · `Reserve.swift`

   ![1 · Veil](../media/veil-home-tr.png) ![1 · Dal ve dosyalar](../media/veil-scope-tr.png)

2. **İncele ve oluştur… → Karşılaştır → Kopya oluştur** · Önizlemeyi onaylayın, klasörü oluşturun ve dışa aktarılan Swift dosyasında yalnızca `+` işaretini `-` ile değiştirin.

   ![2 · İncele ve oluştur… → Karşılaştır → Asıl dosyayı göster](../media/veil-compare-tr.png)

3. **Düzeltmeleri Kontrol Et → Ayrı olarak kaydet…** Kaynak ve agent kopyasının dışına çıkan, yazılabilir bir klasör seçin.

   ![3 · Düzenlemeleri geri al](../media/veil-review-tr.png)

4. **Sonuç aç** · İki dosyayı karşılaştırın. Kaydedilen öneride yalnızca işlem işareti değişmeli. Örnek depoda hâlâ `+` bulunur.

   ![4 · Sonuç aç](../media/veil-saved-tr.png)

<a id="v-audit"></a>

## Gizlilik denetimi · Atlanma nedenleri

Aynı terimlerle iki tarama yapın. Yalnızca klasörde görülen bir eşleşme, Git’in yok saydığı bir dosyadan veya henüz işlenmemiş bir değişiklikten gelebilir.

1. **Araçlar → Gizlilik denetimi → Klasör** · Gizli dosyalar, yerel düzenlemeler ve Git tarafından atlanan dosyaları içerir. .git metadataları atlanır.

   ![1 · Veil](../media/veil-home-tr.png)

2. **Git dalı** · Bir yerel dalın ucunu kontrol eder, dal değiştirmeden. Tarih ve yerel düzenlemeleri dışlanır.

3. **Arama yapmak için ek isimler** · Markalar, müşteriler veya iç adlar, virgülle ayrılmıştır. `Moonpost, Skylark`. En fazla 128 adı kullanabilirsiniz, politika terimleri dahil, her adı için en fazla 256 byte olabilir.

   ![2–3 · Gizlilik denetimi](../media/veil-scan-tr.png)

4. **Denetle → İlk olarak incele** · Olası gizli bilgileri ve öz terimler için eşleşmeleri önce inceleyin.

5. **Atlanan** · Atlanan öğeleri ayrı ayrı incele. Dosya isimleri ve her dosya için 1 MiB'a kadar UTF-8 metinlerde anahtarlar, parolalar, adresler, yerel yollar, metadatalar ve gizli karakterler aranır. En fazla 100.000 öğe ve 256 MiB içerik.

   ![4–5 · Gizlilik denetimi · Atlanma nedenleri](../media/veil-audit-tr.png)

**Rapor · PDF / TXT** · Liste filtreleri raporun kapsamını sınırlamaz. Raporlar kodlar ve satır numaralarıyla çalışır, yollar veya dosya içeriği olmadan. Veil sadece bellekte sonuçları saklar.

![Rapor · PDF / TXT](../media/veil-audit-report-tr.png)

**Sonuçları temizle** · Sonuçlar ve ayarlar temizlenir. Dosyalar ve kaydedilen raporlar diske kalır.

Bu denetim %100 garanti vermez. Paylaşmadan önce dosyaları elle inceleyin.

<a id="v-scope"></a>

## Dal ve dosyalar · Bağımlılıklar

Bir Git klasörü bırakın veya ⌘O tuşuna basın. Bir commit'den bir dal ve dosyaları seçin. Kopya, yerel düzenlemeleri içermez.

1. **Yol araması** · `Reserve.swift`. Commit kimliğini doğrulayın. Dosya aramak önceki seçimleri kaldırmaz.

2. **Yalnızca seçilenler** · Toplam boyutu 1 MiB olan en fazla 40 dosya seçin. Karmaşık kodlarda dosya sayısını azaltın.

   ![1–2 · Yol araması](../media/veil-scope-tr.png)

3. **Araçlar → Bağımlılıklar → Başlangıç dosyası → Bağımlılıkları bul** · Önce aday dosyaları işaretleyin. Başlangıç dosyasını seçip önerilen alt kümeyi inceleyin. Eksik içe aktarımları kendiniz giderin.

4. **Seçim değiştir ve incele** · Veil, işlemden seçilen dosyaları sadece okuyor. Bağımlılık önerileri yaklaşıkdır. Onları inceleyin ve testler yapın.

   ![3–4 · Dal ve dosyalar · Bağımlılıklar](../media/veil-context-tr.png)

**Bu filtrelere uygun dosya bulunamadı** · **Tüm dosyaları göster** · Bir dosyayı seçemiyorsanız uzantısını ve boyutunu kontrol edin. Boş dosyalar ve 256 KiB üzerindeki dosyalar kapsam dışıdır. Diğer dosyaları seçmeyi kaldırın. Dosya sayısı ve toplam boyut sınırlıdır.

**Şemsiyeleri yeniden yükleyin ve seçimleri temizleyin** · Şema değişti. Listeyi yenile ve şemayı tekrar seçin.

<a id="v-numbers"></a>

## Maskeleme ilkesi · Sayı işleme

Önizlemeden önce ilkeyi belirleyin. `0.17` gibi gizli bir oran varsa ajanın gerçek değere ihtiyacı olup olmadığını değerlendirin.

1. **Araçlar → Maskeleme ilkesi** · Standart basit sayıları, Yerel yalnızca kısa sayıları korur. Maksimum tüm sayıları değiştirir. Geri yüklemeden sonra hesapları tekrar kontrol edin.

   ![1 · Araçlar → Maskeleme ilkesi](../media/veil-policy-tr.png)

2. **Özel → Sayı işleme** · Dar kapsamlı görevlerde dosya sınırını düşürün. Kullanılabiliyorsa derleyici denetimini açık tutun.

   ![2 · Özel → Sayı işleme](../media/veil-numbers-tr.png)

3. **Kısıtlı terimler, bir satırda bir tane** · `Moonpost` ↵ `Skylark`.

4. **Politika uygula** · Yönetici, daha sıkı sınırlar ayarlayabilir. Bu ayarlar pencere kapatılana kadar geçerlidir.

   ![3–4 · Kısıtlı terimler, bir satırda bir tane](../media/veil-terms-tr.png)

**Kopyayı önizle → Gizlilik raporu → Karşılaştır** · Kod yapısı ve bağımlılıklar projeyi tanımlayabilir. Bu rapor sadece dosyaları kapsar. İsteği ayrı olarak inceleyin.

![İncele ve oluştur… → Karşılaştır → Asıl dosyayı göster](../media/veil-compare-tr.png)

<a id="v-rotation"></a>

## Yeni takma adlar · Token tahmini

Klasörü oluşturmadan önce ikinci bir ad kümesi deneyip sonuçları karşılaştırın.

1. **Araçlar → Maskeleme ilkesi → Gelişmiş gizlilik → Oturum başına** · Her oturum için yeni bir sözlük oluşturulur. Veil ya da Guard'a geçişle sözlük korunur.

   ![1 · Araçlar → Maskeleme ilkesi → Gelişmiş gizlilik → Oturum başına](../media/veil-policy-tr.png)

2. **Ultra · kısa takma adlar** · En çok kullanılan isimler en kısa aliaslar alır. Dosya seçimi, indirme ve gizlilik kuralları aynı kalır. Kısa isimler, bağımsız oturumlar arasında tekrarlanma olasılığı yüksektir. Veil, açık oturumda agent'ların kopyaları arasında çakışmaları kontrol eder.

   ![2 · Ultra · kısa takma adlar](../media/veil-scope-tr.png)

3. **Kopyayı önizle → Yeni takma adlar → Kopyaları karşılaştır** · Benzer kod yapısı, her zaman isim değişiklikleri sonrası projeyi ortaya çıkarabilir.

   ![3 · Kopyayı önizle → Yeni takma adlar → Kopyaları karşılaştır](../media/veil-ultra-tr.png)

4. **Gizlilik raporu → Özet** · Özgün dosya, standart kopya ve geçerli kopyanın belirteç sayılarını karşılaştırın. Kısaltılmış kopya bile özgün dosyayı aşabilir. Dosya içeriği sadece. Uyarılar, cevaplar, cache ve tekrar okunma işlemler dışlanıyor. Modeller tokenları farklı şekilde hesaplayabilir.

   ![4 · Yeni takma adlar · Token tahmini](../media/veil-tokens-tr.png)

<a id="v-export"></a>

## Paylaşmadan önce · Gizlilik raporu

Her dosyayı yerel olarak inceleyin. Tüm işlev adları değişse bile içe aktarılan bir modül markayı ele verebilir.

1. **Döngü kontrolü yapıldı** · Bu test, düzenleme öncesinde Veil’in özgün dosyayı geri getirebildiğini doğrular. İnceleyenin neler çıkarabileceğini değerlendirmez.

   ![1 · Ultra · Yeni takma adlar · Token tahmini](../media/veil-ultra-tr.png)

2. **İncele ve oluştur… → Karşılaştır → Asıl dosyayı göster** · Kod yapısı ve bağımlılıkları projeyi belirleyebilir. Kopyayı ve yönlendirmeyi ayrı ayrı inceleyin. Bu rapor, dışa aktarma için hazırlanmış dosyaları kapsar.

   ![2 · İncele ve oluştur… → Karşılaştır → Asıl dosyayı göster](../media/veil-compare-tr.png)

3. **Kopya oluştur** · Her dosyayı inceleyin, onay kutusunu işaretleyin ve deponun dışında boş bir klasör seçin. Yerel ajan asıl dosyayı hâlâ okuyabilir. Yalıtım için macOS sanal makinesinde yalnızca kopyayı açın.

   ![3 · Kopya oluştur](../media/veil-confirmation-tr.png)

4. **Araçlar → Sözlüğü kaydet** · Asıl adları geri yüklemek için sözlük veya kurtarma kodu gerekir. Kodları çalışma klasörlerinin dışında saklayın.

   ![4 · Oturumu sürdür · Şifreli kasa](../media/veil-library-tr.png)

**Kopyayı aç** · Sadece oluşturulan klasörü paylaşın. Dosya adları ve alias'ları koruyun. Düzeltmeleri inceleyip, kapatmadan önce sözlüğü kaydedin.

Bu denetim %100 garanti vermez. Paylaşmadan önce dosyaları elle inceleyin.

<a id="v-recipients"></a>

## Aracı başına · Ajanları karşılaştır

İki inceleyene ayrı sözlüklerle aynı başlangıç sürümünü verin. Alıcıları seçip her biri için ayrı bir klasör oluşturun.

1. **Araçlar → Maskeleme ilkesi → Gelişmiş gizlilik → Aracı başına** · Her agent'in kendi alias'leri ve klasörleri vardır. Geri dönerek o agent'in düzenlerini alın.

   ![1 · Araçlar → Maskeleme ilkesi → Gelişmiş gizlilik → Aracı başına](../media/veil-policy-tr.png)

2. **Codex → Claude Code → Codex** · Yeni kopya, aynı commit ile kendi ismi ve geri alma koduyla çalışır. İlk agent'in düzenlemeleri mevcut oturumda kalır.

   ![2 · Codex → Claude Code → Codex](../media/veil-scope-tr.png)

3. **Düzeltmeleri Kontrol Et** · Her alıcının düzenlemeleri kendi kopyasına kaydedildikten sonra denetimi tekrarlayın.

   ![3 · Düzeltmeleri Kontrol Et](../media/veil-review-tr.png)

4. **Araçlar → Ajanları karşılaştır** · Her kopya için son inceleme. Düzeltmelerden sonra tekrar inceleyin.

   ![4 · Aracı başına · Ajanları karşılaştır](../media/veil-agents-tr.png)

**Oturumu bitir** · Tüm ajan sözlükleri kapatılacak. Her kopyanın kurtarma kodunu veya sözlüğünü kaydedin. Klasörler diskte kalacak.

<a id="v-zip"></a>

## Başka bir ajan için kopya · ZIP

Dışarıdan inceleme için mevcut bir çalışma klasöründen başlayın. Göndereceğiniz arşive kurtarma kodunu asla eklemeyin.

1. **Araçlar → Başka bir ajan için kopya… → Aracı** · Başka bir agent ayrı bir kopya alır.

   ![1 · Araçlar → Başka bir ajan için kopya… → Aracı](../media/veil-zip-tr.png)

2. **Formatla → Kaynak metadataya sahip olmayan ZIP** · ZIP sadece önizleme dosyalarını içerir. Orijinal zaman damgaları ve gizli Finder verileri dışlanır. Arşiv şifreli değildir.

3. **Yeni kopyayı inceledim → Kopya oluştur** · Dış bir çalışmanın Guard korumasını kalıtım alması gerekmez. Veil'de oturumu tekrar başlatın ve bu özelliği etkinleştirin.

   ![2–3 · Formatla → Kaynak metadataya sahip olmayan ZIP](../media/veil-format-tr.png)

4. **Özel kurtarma kodu** · Bu kodu ayrı olarak saklayın. Agent'e sadece kopyasını paylaşın. Düzeltmeleri incelemek için aynı dal, dosyalar ve politika seçildikten sonra Resume'ı seçin. ZIP'yi önce çıkarın.

   ![4 · Özel kurtarma kodu](../media/veil-receipt-tr.png)

**Devam et… → Kopya seç → Düzeltmeleri Kontrol Et** · Döngüsel kod, dal, değişiklik, politika ve seçilen dosyaları kontrol edin.

<a id="v-codex"></a>

## İsteğe · Codex CLI

Doğrudan istek için Codex CLI yüklü olmalı. Codex kopyasını oluşturmadan önce ilkeyi inceleyin.

1. **Araçlar → Maskeleme ilkesi → Onaylı Codex istekleri ve misafir ağı bağlantısı izin verilir → Politika uygula** · Codex CLI bu Mac’te çalışır ve görevi, çalışma alanı bağlamıyla birlikte sağlayıcıya gönderir. Başlatmadan önce komutların asıl dosyaya erişimi denetlenir. Bu bir sanal makine değildir.

   ![1 · Araçlar → Maskeleme ilkesi → Onaylı Codex istekleri ve misafir ağı bağlantısı izin verilir → Politika uygula](../media/veil-terms-tr.png)

2. **İsteğe → Görev veya derleyici mesajı → Tam istek öngörüsü** · Müşteri adları yerine roller kullanın. Derleyici iletilerindeki yolları kaldırıp giden metni satır satır doğrulayın.

   ![2 · İsteğe → Görev veya derleyici mesajı → Tam istek öngörüsü](../media/veil-draft-tr.png)

3. **İsteği ve kopyayı inceledim → Codex'e gönder** · Hem kopyanın hem de iletinin bu Mac’in dışına gönderilmesi uygunsa onaylayın.

   ![3 · İsteği ve kopyayı inceledim → Codex'e gönder](../media/veil-consent-tr.png)

**Mac'te yeniden yaz · İsim önerileri** · Yerel öneriler, Apple cihatta yerel modeli gerektirir. El ile yapıştırma ve doğrudan konuşmalar Veil dışında kalır.

**Bu oturum politikası tarafından ağ istekleri devre dışı bırakıldı.** Sözlüğü kaydedin ve yeni oturum hazırlamadan önce ilkeyi kontrol edin. Yönetici kısıtlamalarını aşmayın.

**İptal isteği** · İsteğe son verildi. Zaten yazılan değişiklikleri kontrol edin.

<a id="v-guard"></a>

## Bu oturumu Guard ile koru

Guard’ı aynı Mac’te açın ve Veil’de klasörü oluşturun. Bağlantı tek başına proje anlık görüntüsünün varlığını doğrulamaz.

1. **Bağlantıyı kontrol edin → Bu oturumu Guard ile koru** · Pulse, sayaçları alıyor. Guard, projeye yazmadan önce bir anlık görüntü alıyor.

2. **Oturum istatistikleri** · Pulse’ta oturum kimliğini karşılaştırın. Yazma izni vermeden önce yolu ve boş alanı kontrol edin.

   ![1–2 · Bağlantıyı kontrol edin → Bu oturumu Guard ile koru](../media/veil-guard-tr.png)

3. **Guard'a aktarılıyor** · Yalnızca etkin kopya aktarılacak. Diğer ajanların sözlükleri kapatılacak. Önce bu sözlükleri veya kurtarma kodlarını kaydedin.

4. **Oturumu aktar** · Sözlük, çalışma alanı yolları ve aktarım kuralları bu Mac’teki diğer uygulamaya geçer. Kopya yerinde kalır. Onaydan sonra bu pencere oturumu bırakır. Uygulamadan önce değişiklikleri yeniden inceleyin.

   ![3–4 · AI Integrity Guard · Agent Pulse](../media/veil-handoff-tr.png)

**Guard oturum koruması doğrulanmadı** · Koruma onaylanmadı. Codex istekleri ve proje yazmaları durduruldu.

Onay verilmedi. Yazmadan önce her iki pencereyi kontrol edin.

<a id="v-guest"></a>

## Konuk macOS · Guard

Konuk sistemi Guard’ın Veil görünümünden başlatabilirsiniz. Desteklenen bir alıcı ve dışa aktarılmış bir klasör kullanın.

1. **Guard · Veil → Araçlar → Konuk macOS** · Bir önceden hazırlanmış, kişisel verileri olmayan APFS macOS görüntüsünü seçin. Veil, bir klon oluşturur. Sistem filtresi etkinleştirilmiştir. NAT, yerel adreslere erişebilir.

2. **Aracı → Müşteri ağına NAT üzerinden erişim izni verilsin** · Yerel görevlerde ağı kapalı tutun. Özgün depoyu konuk sisteme asla bağlamayın.

3. **Temel ve klonu başlatın** · Konuk sistemde dosyaları `Input` klasöründen `Export/Project` klasörüne kopyalayın. Terminal’i `Export/Project` klasöründe açıp ajanı başlatın. Düzenlemeden sonra konuk sistemi kapatın.

   ![1–3 · Konuk macOS · Guard](../media/veil-guest-tr.png)

4. **İçe aktarma sonucu** · Dönen dosyaları inceleyip beklenmedik eklemeleri reddedin.

   ![4 · İçe aktarma sonucu](../media/veil-review-tr.png)

<a id="v-return"></a>

## Düzenlemeleri geri al · Değişiklik aktarım kuralları

Yeni bir tanımlayıcı veya dosya adı değişikliği incelemeyi engellerse düzenlenen klasörü saklayın. Önce alıcıyı ve kurtarma kodunu doğrulayın.

1. **Düzeltmeleri Kontrol Et** · Orijinal dosya kümesini koruyun. İsimler, boyutlar, bağlantılar ve ek dosyaları kontrol edin.

   ![1 · Düzeltmeleri Kontrol Et](../media/veil-review-tr.png)

2. **Araçlar → Değişiklik aktarım kuralları** · Yeni dosyalar ve yeniden isimlendirme, silme için aliaslar ve yeni simgeler için yerel isimler için kendi yollarınızı belirleyin. Agent tarafından sağlanan kuralları hiçbir zaman yapıştırın.

3. **Kuralları kaydet → Düzeltmeleri Kontrol Et** · Örneğin yeni `extra` tanımlayıcısını yalnızca `amount` adı boşsa bu adla eşleştirin. Farkları yeniden inceleyin.

   ![2–3 · Araçlar → Değişiklik aktarım kuralları](../media/veil-rules-tr.png)

`{"create":{},"delete":[],"rename":{},"names":{"extra":"amount"}}`

Bilinmeyen veya hasarlı yer tutucusu. Agent'e alias ve string delimiter'leri korumalarını isteyin.

Belirsiz veya yeni isim. Bir alias belirtin veya Döngü Kurallarında bir isim ekleyin.

**Aktarım duraklatıldı** · Kopyanızı ve özel geri alma kodunu saklayınız. Yukarıdaki nedeni kontrol ediniz.

<a id="review-changes"></a>

## Boşlukları göster

**Düzeltmeleri Kontrol Et → Yalnızca değişiklikler** · Kontrolden sonra listenin altındaki oklarla dosyalar, kodun üzerindeki oklarla değişiklikler arasında geçin.

![Düzenlemeleri geri al](../media/veil-review-tr.png)

**Boşlukları göster** · Girintileri ve satır sonlarını kontrol edin. Yalnızca boşluklar veya gizli karakterler değiştiyse işaretler otomatik görünür.

![Boşlukları göster](../media/veil-whitespace-tr.png)

**Proje Planını incele…** · Örneğin yeni çarpanı koruyup başka bir bloktaki ilgisiz değişikliği atlayın. Kurtarılan tam dosyaları ayrı kaydedin. Belirli bloklar, silme veya yeniden adlandırma için onaydan önce planı inceleyin. Yeniden adlandırma iki yolu da seçer.

![Proje Planını incele](../media/veil-plan-tr.png)

<a id="v-apply"></a>

## Proje Planını incele · Geri al

Düzeltmenin bir kısmını denemek için ilgili parçaları seçip değişiklik planını inceleyin. Ayrı bir öneri için dosyaların tamamını seçin.

1. **Düzeltmeleri Kontrol Et → Ayrı olarak kaydet…** Ayrı bir klasöre kaydetmek için tüm dosyaların var olması ve silinmesi olmaz.

   ![1 · Düzeltmeleri Kontrol Et → Ayrı olarak kaydet…](../media/veil-review-tr.png)

2. **Proje Planını incele…** Depoyu, dalı ve commit’i doğrulayın. Her ekleme, değiştirme ve silme işlemini okuyun. Bir başkası aynı satırları düzenlediyse durun. Yazmadan önce, stajlı Git değişikliklerini çözün.

3. **Listelenen değişikliklere onay veriyorum → Projeye yaz** · Veil yazmadan önce şifreli yedek alır. Geri almak için Anahtar Zinciri erişimi gerekir. Commit oluşturulmaz. Git değişikliklerini inceleyip testleri çalıştırın.

   ![2–3 · Proje Planını incele](../media/veil-plan-tr.png)

4. **Araçlar → Şifreli kasa → Yedekler → Geri alımı incele** · Yedekler. Uygun repo'yu açarak geri alabilirsiniz.

   ![4 · Araçlar → Şifreli kasa → Yedekler → Geri alımı incele](../media/veil-undo-tr.png)

**Guard üzerinden yaz** · Bu oturumu Guard'a aktarın ve proje yazmaya çalışın

**Değişiklikleri incelemeye önceden birleştirin** · İçerik değişti. Öngörünü yeniden yükleyin veya üç yönlü bir birleşim inceleyin.

<a id="v-recovery"></a>

## Oturumu sürdür · Şifreli kasa

Kaydedilmiş oturumu veya özel kodunuzu kullanın. Aynı daldan yeni bir kopya oluşturursanız farklı takma adlar üretilir.

1. **Araçlar → Şifreli kasa → Ayarlar → Sözlükleri otomatik olarak kaydet** · Yeni çalışma alanları için uygulanır. Veil, bu Mac'te sözlükleri şifreler ve bir kesinti sonrası geri kazanma sunar. ZIP dış aktarımı için döngüsel kodu ayrı olarak kaydedin.

   ![1 · Araçlar → Şifreli kasa → Ayarlar → Sözlükleri otomatik olarak kaydet](../media/veil-retention-tr.png)

2. **Oturumlar → Aç** · Vazeyi açın ve bir saklanan kopyayı seçin. Otomatik olarak hiçbir agent başlatılmayacaktır.

3. **Yeni yollar seç…** Yol değiştiyse, repo'yu seçip novamente vault'ta klasör kopyalayın.

   ![2–3 · Oturumlar → Aç](../media/veil-library-tr.png)

4. **Devam et… → Kopya seç** · Aynı dosyaları ve değişiklikleri seçip, onayla. Özel kodu girip, düzenlemeleri içeren klasörü seçin.

   ![4 · Devam et… → Kopya seç](../media/veil-scope-tr.png)

**Oturum reddedildi. Şube, kopya ve politika kontrol edin.** Döngüsel kod, dal, değişiklik, politika ve seçilen dosyaları kontrol edin.

**Kaydı sil** · Çalışma alanları, döngüsel kodlar ve yedekler hâlâ mevcut.

<a id="v-vault"></a>

## Veri yönet · Veil kasası

Kaydedilen sözlükler, yedekler ve yerel günlükler. Bağımsız Veil ve Guard, ayrı vault'lar kullanır.

1. **Araçlar → Veri yönet… → Dışa aktar…** Arşivde süresi bitecek kayıtlar mevcuttur. Orijinal projeler, agent klasörleri ve düzenlemeleri ayrı ayrı taşıyın. Sonlanma tarihleri değişmez. Anahtarın gösterilmesi veya kopyalanması ardından güvenli bir yere kaydedin.

   ![1 · Veri yönet · Veil kasası](../media/veil-vault-tr.png)

2. **Anahtar kaydedildi → Klasör seçin ve dışa aktarın…** Her arşiv yeni bir anahtar alır. Arşivi açmak için bu anahtar gereklidir. Anahtar dosyasını arşivden ayrı olarak kaydedin.

   ![2 · Anahtar kaydedildi → Klasör seçin ve dışa aktarın…](../media/veil-export-tr.png)

3. **İçe aktar… → Arşiv seçin… → Arşiv anahtarı → Arşiv doğrulama** · İçe aktarmadan önce anahtarı ve eklenecek kayıtları doğrulayın. Dışa aktarımı kontrol edene kadar özgün kasayı saklayın.

4. **Dışa Aktar** · Sadece kendi arşivlerinizi açın. İmport, projeleri etkilemeden ve aynı kayıtları atlayarak yapar.

   ![3–4 · İçe aktar… → Arşiv seçin… → Arşiv anahtarı → Arşiv doğrulama](../media/veil-import-tr.png)

**Tümünü temizle…** Bu, bu Veil depo içindeki tüm sözlükler, yedekler ve olayları siler. Bu oturumları sürdüremeyecek veya bu yedeklerden yazma işlemlerini geri alamayacaksınız. Paylaşılan klasörler ve ayrı ZIP dosyaları yerinde kalacak. Gösterilen sözcüğü yalnızca tüm kasayı silmek istiyorsanız yazın.

![Tümünü temizle…](../media/veil-clear-tr.png)

**Yanlış anahtar, hasarlı dosya ya da uyumsuz arşiv formatı.** Anahtar ve arşiv erişimini kontrol edin. Kaybetmeden önce yedekleyin.

<a id="v-diagnostics"></a>

## Durum denetimi · Raporlar

Uzun bir görevden önce sistem durumunu denetleyin. Tahminler eksikse maskeleme ilkesini değiştirmeden önce belirteç sayacını kontrol edin.

1. **Durum denetimi** · Bu vault kontrolü en fazla bir kaydı okuyor. Arşiv'i dışa aktararak tüm kayıtları doğrulayın.

   ![1 · Durum denetimi](../media/veil-components-tr.png)

2. **Tanılama JSON’u…** Sadece sonuçlar ve sayılar. Yol, dosya içeriği veya anahtarlar içermez.

   ![2 · Tanılama JSON’u…](../media/veil-details-tr.png)

3. **Rapor → İçerik hakkında rapor** · Kopyayı hazırladıktan sonra raporu açıp yalnızca paylaşacağınız sayıları seçin. Kısa bir not için TXT kullanın.

4. **Formatla · PDF / TXT** · Yollar, kodlar ve anahtarlar dışlanmıştır. Dışarı aktarılan dosya şifreli değildir.

   ![3–4 · Durum denetimi · Raporlar](../media/veil-report-tr.png)

**Veil → Geri bildirim gönder…** Komut, kod ya da biçimlendirme kullanmadan sorunu açıklayınız. Geri bildiriminiz geliştiriciye yönlendiriliyor. Dosya veya log eklenmiyor.

![Veil → Geri bildirim gönder…](../media/veil-feedback-tr.png)

<a id="v-updates"></a>

## Uygulama bütünlüğü · Veil Güncelleme

Eski Veil sürümü güncellenemiyorsa güncel sürümü bir kez elle yükleyin. Sözlükleri kaydedin, Veil’den çıkın ve Uygulamalar klasöründeki uygulamayı değiştirin. Yeniden açıp sürümü kontrol edin.

Güncellemeden önce sözlükleri kaydedip projeyi kapatın. Yüklü sürümünüze ait denetimleri kullanın.

1. **Veil → Güvenlik & Gizlilik → Yerel doğrulama** · Raporlar sadece bu sürüm için yayınlandığında mevcut. Geçerli imza, gizlilikte doğruluk sağlamaz.

2. **GitHub ile karşılaştır** · GitHub, sürüm etiketi isteği alır. Bu Mac'te kontrol toplamaları karşılaştırılır.

   ![1–2 · Uygulama bütünlüğü](../media/veil-privacy-tr.png)

3. **Güncelleme aranıyor…** Veil sadece bir proje açık değilse yeniden başlatılır. Güncelleme kontrolü GitHub'a dosya veya sözlük göndermez.

   ![3 · Veil → Güncelleme aranıyor…](../media/veil-updates-tr.png)

Kontrol toplamları farklı. Proje paylaşmasını durdurun ve imzalı build'ı yeniden kurun.

**Çevrimdışı mod** · Ağ kontrolü ve geri bildirim gönderimi durduruldu. Yine de imza'yı yerel olarak doğrulayabilirsiniz. Sadece bu uygulama çevrim dışı olur. Agent'ler, tarayıcılar, sistem hizmetleri ve diğer uygulamalar hâlâ bağlanabilir.

<a id="connected"></a>

## Bir oturumu Guard ile koru

1. İkisi de uyumlu sürümlerini aynı macOS kullanıcı profili altında açın. Kaynak depo dışına çıkarılmış gizlenmiş kopyayı hazırlayın.

   ![1 · Ultra · Yeni takma adlar · Token tahmini](../media/veil-ultra-tr.png)

2. **Bu oturumu Guard ile koru** seçin. Onay bekleyin ve Agent Pulse'da oturum ID'sini eşleştirin. Yedekleme durumunu gerçekten kontrol edin ve geriye dönük işleme güvenmek için bunu yapmadan önce.

   ![2 · Bu oturumu Guard ile koru](../media/veil-guard-tr.png)

3. Bir [handoff](../media/veil-guard-tr.png) için, diğer aktif sözlükleri önce kaydedin. **Guard'a aktar** seçin. Alınan uygulama kopyayı ve alias'leri yeniden kullanır. Seçiminizi tekrar inceleyin. Yazma izni aktarılmaz.

   ![3 · AI Integrity Guard · Agent Pulse](../media/veil-handoff-tr.png)

4. Guard'da önerilen değişiklikleri inceleyin. Yazma onayı vermeden yolları ve yedekleri kontrol edin veya ayrı bir şekilde kaydedin. Uzay az ise ya da orijinal dosya değiştiyse, durup tekrar değerlendirin.

   ![4 · Proje Planını incele](../media/veil-plan-tr.png)

<a id="recovery"></a>

## Bir ara sonra devam et

**Sağlık Kontrolü**'sü, uzun bir görevden önce Git, yerel politikalar, tokenizer ve geriye dönük işlemi kontrol edin. **Araçlar → Maskleme politikası → Gelişmiş gizlilik** bölümünde, isimlerin nasıl atandığına dair seçim yapın. Yeni bir hazırlık, yeniden tanımlanmış alias'lar oluşturur. Mevcut bir oturumu yeniden açarak, sözlüğünü koruyabilirsiniz.

![Durum denetimi](../media/veil-components-tr.png) ![Oturumu sürdür · Şifreli kasa](../media/veil-library-tr.png)

**Tools → Veri yönet…** menüsünde, vault'ı dışa aktarın ve anahtarını ayrı olarak saklayın. Veri-archive'yi dışa aktarın ve verileri silmeden önce onu doğrulayın. Etkinlik kesildiysa, onun alındığı kabulü tekrar açın ve commit ve çalışma alanını kontrol edin, sonra düzenlemeleri içeri aktarın.

![Veri yönet · Veil kasası](../media/veil-vault-tr.png)

<a id="shortcuts"></a>

## Kestirmeler ve tercihler

Bu kestirmeleri uygulamada kullanın. Önce açık iletişim kutularını kapatın. Arama geçerli listeyi kapsar.

- `⌘O` · Depo seç
- `⌘K` · Bir komut arama
- `⌘F` · Ara

![Veil](../media/veil-home-tr.png)

### Tema

Sistem · Açık · Koyu · MIL

![Erişilebilirlik](../media/veil-accessibility-tr.png)

### Veil → Güncelleme aranıyor…

Güncellemeden önce görevleri bitirin ve çalışmanızı kaydedin. Uygulamayı Uygulamalar klasöründen tekrar açıp sürümü kontrol edin.

![Veil → Güncelleme aranıyor…](../media/veil-updates-tr.png)

### Veil → Geri bildirim gönder…

Sürümü, adımları ve beklenen sonucu yazın. Göndermeden önce özel yolları, anahtarları ve proje metnini kaldırın.

![Veil → Geri bildirim gönder…](../media/veil-feedback-tr.png)

<a id="accessibility"></a>

## Erişilebilirlik

**Tema → Erişilebilirlik** · Renk görme profili veya tek renkli mod seçin. Şekilleri açın ve kontrastı artırın. Her uygulamanın ayarları ayrıdır.

![Erişilebilirlik](../media/veil-accessibility-tr.png)

**Renk paleti**

- Protanopi · kırmızı

- Döteranopi · yeşil

- Tritanopi · mavi

- Tek renkli

- Şekil ve desen kullan

- Kontrastı artır

<a id="terminal"></a>

## Terminal ve MCP

Moonpost klasöründen çıkarıldıktan sonra, demo dalı oluşturulduktan sonra bu yerel kontrolü çalıştırın.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" audit "$PWD" flight/reserve
"$veil" --ultra privacy "$PWD" flight/reserve Reserve.swift
"$veil" connected
"$veil" mcp-config
```

![CLI · --help](../media/cli.png)

CLI örneği, yerleşik kuralları ve üç dosya adı ile kullanır. Ekran görüntüsünde dördüncü eşleşme, `Moonpost` adını ekleyerek elde edilmiştir.

`"$veil" --help` komutu ile kapsam seçimi, şifreli paketler, önerilerin incelemesi, bildirme ve geri kazanma işlemleri yapılabilir. CLI, uygulama ile ayrı ayrı oturum kayıtları tutar. Temel bir MCP yapılandırması, herhangi bir klasöre erişim sağlar.

Guard içinde **Ayarlar → Durum denetimi → MCP'yi kur** bölümünü aç ve aynı istemci için Guard ile Veil’i ayrı ayrı yapılandır. İstemciyi yeniden başlatıp `guard_status` ve `veil_status` ile kontrol et. Korumalı aktarım için her iki sunucuda **Onayla birlikte korunmuş görevler** seçeneğini aç, istemciyi yeniden başlat ve `guard_preflight` ile `veil_connected` çağrılarını kontrol et.

![Veil · MCP](../media/veil-mcp-tr.png)

Antigravity, Claude Code, Gemini CLI ya da Kiro için `veil run` komutu, tek bir geçiş oluşturur. Onay öncesinde kodu, alıcıyı, gizlendirilmiş görevi ve dosyaları kontrol edin. Cevaplanmamış bir istek 120 saniye sonra süresi dolur. Beklenmeyen bir istek iptal edilir.

![İsteğe → Görev veya derleyici mesajı → Tam istek öngörüsü](../media/veil-draft-tr.png)

<a id="cli-reference"></a>

## CLI başvuru kılavuzu

Örnekleri Terminal’de çalıştırın. Büyük harfli yer tutucuları kendi değerlerinizle değiştirin. Boşluk içeren yolları tırnak içine alın.

Moonpost deposunda çalışın. Yerel dal ve göreli dosya yolları kullanın. Makbuzları, kimlikleri ve farkları gizli tutun.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" --version
"$veil" branches "$PWD"
"$veil" files "$PWD" flight/reserve
"$veil" --ultra preview "$PWD" flight/reserve Reserve.swift
printf '%s' 'demo@example.invalid' | "$veil" scan
```

![CLI · --help](../media/cli.png)

| Komut | Sonuç |
| --- | --- |
| `--version` · `--help` | Yüklü sürümü ve kabul edilen bağımsız değişkenleri denetleyin. |
| `scan` | Standart girişten en fazla 12.000 bayt UTF-8 metni tarayın. |
| `audit FOLDER [LOCAL_BRANCH]` | Klasörü veya daldaki son kaydı inceleyin. İşlem başarılı olsa bile atlanan öğeleri denetleyin. |
| `branches REPO` · `files REPO BRANCH` | Dalları ve ilgili kayıtları veya seçilebilir dosyaları listeleyin. |
| `scope REPO BRANCH ROOT FILE...` | Seçim içindeki bağımlılıkları tahmin edin. |
| `preview REPO BRANCH FILE...` | Maskelenmiş içeriği inceleyin ve token sayılarını karşılaştırın. |
| `privacy REPO BRANCH FILE...` | Risk özetine bakın. Dosyaları elle kontrol edin. |
| `report pdf NEW_FILE REPO BRANCH FILE...` · `report txt NEW_FILE REPO BRANCH FILE...` | Özeti yeni bir dosyaya kaydedin. |
| `export REPO BRANCH PARENT FILE...` · `pack REPO BRANCH PARENT FILE...` | Bir çalışma klasörü veya şifrelenmemiş ZIP oluşturun. Makbuzu ayrı saklayın. |
| `connected` · `run REPO BRANCH [FILE...]` | Guard’ı kontrol edin ve görevi standart girişten gönderin. Onaydan sonra Codex doğrudan çalışır. Desteklenen diğer istemciler tek kullanımlık kod kullanır. |
| `check REPO BRANCH RECEIPT KIND FILE...` | Yerel kontroller onay gerektirir ve proje kodunu çalıştırabilir. |
| `undo REPO BACKUP_ID` | Önce geri alma işleminin önizlemesine bakın. Onay verdiğinizde değişiklikler yazılır. |
| `sample PARENT WIDTH HEIGHT` | Örnek dosyalar oluşturun. |
| `--consent diagnostics` | Onay ile toplu tanılama verilerini gösterin. |
| `mcp-config` | İstemci yapılandırmasını gösterin. Değişiklikten sonra istemciyi yeniden başlatın. |
| `mcp` · `mcp REPO BRANCH FILE...` · `--workflow mcp` | Standart giriş ve çıkışı kullanan yerel sunucu. Elle başlatılan denemeyi Control-D ile bitirin. |

**KIND** · `typecheck`, `swiftTest`, `swiftBuild`.

Başarılı bir denetim rapor oluşturur. `flagged`, `skipped`, `truncated`, `detailsOmitted` alanlarına bakın. Yerel düzenlemeleri bulmak için klasör ile dalı karşılaştırın.

```sh
"$veil" audit "$PWD"
"$veil" audit "$PWD" flight/reserve
"$veil" --ultra privacy "$PWD" flight/reserve Reserve.swift
```

### RECEIPT · WORKSPACE

Seçenekleri komuttan önce yazın. Dışa aktardıktan sonra aynı kayıt, dosyalar, ayarlar ve özel makbuzu kullanın. Plan değişirse tekrar inceleyin. Onayı asla otomatikleştirmeyin.

| Komut | Sonuç |
| --- | --- |
| `review REPO BRANCH RECEIPT WORKSPACE FILE...` · `restore REPO BRANCH RECEIPT WORKSPACE PARENT FILE...` | Değişiklikleri inceleyin veya geri yüklenen dosyaları ayrı kaydedin. |
| `plan REPO BRANCH RECEIPT WORKSPACE FILE...` · `apply REPO BRANCH RECEIPT WORKSPACE FILE...` | Planı okuyun. Yalnızca doğruladığınız özet değerini onaylayın. Planı uygulamak özgün dosyaları değiştirir. |
| `prompt REPO BRANCH RECEIPT WORKSPACE FILE...` · `codex REPO BRANCH RECEIPT WORKSPACE FILE...` | Görevi standart girişten okuyun. Codex’e göndermeden önce önizlemeyi inceleyin. |
| `reply REPO BRANCH RECEIPT WORKSPACE FILE...` | Standart girişten okunan yanıttaki adları geri yükleyin. |
| `archive REPO BRANCH RECEIPT WORKSPACE FILE...` · `list` · `resume SESSION_ID` · `reconnect SESSION_ID` · `revoke SESSION_ID` | Oturumları kaydedin, listeleyin, sürdürün veya inceleme için aktarın. İptal edilen oturum kurtarılamaz. |

![Dal ve dosyalar](../media/veil-scope-tr.png)

### Seçenekler

`veil [OPTIONS] COMMAND [ARGS...]`

| Seçenekler | Sonuç |
| --- | --- |
| `policy JSON` · `--policy JSON` | Oturum boyunca aynı ilkeyi kullanın. |
| `--ultra` · `--agent NAME` | Kısa takma adlar veya her alıcı için ayrı kopya. |
| `--compiler` · `--stub PATH` | Derleyici denetimi veya sabit bir bağımlılık taklidi isteyin. |
| `--decisions JSON` | Dosyalar ve adlar hakkında yerel kararlar. |
| `--pick PATH` · `--hunk PATH INDEX` · `--merge` | Yolları veya sıfırdan başlayan değişiklik numaralarını seçin. Yalnızca çakışmayan düzenlemeleri birleştirin. |
| `--approve DIGEST` | Onayı gösterilen özet değerine bağlayın. |
| `--codex PATH` | Güvenilir yerel Codex çalıştırılabilir dosyası. |

**NAME** · `codex`, `claude`, `gemini`, `antigravity`, `kiro`, `cursor`, `local`, `other`. **run** · `codex`, `claude`, `gemini`, `antigravity`, `kiro`.

![Maskeleme ilkesi](../media/veil-policy-tr.png)

### Örnek · --policy

JSON dosyasını proje dışında saklayın ve yolunu belirtin. Cihaz ilkesi daha sıkı sınırlar uygulayabilir.

```json
{
  "version": 1,
  "level": "strict",
  "forbidden": ["Moonpost"],
  "retentionDays": 7,
  "permitModel": false,
  "requireCompiler": false,
  "maxFiles": 40
}
```

<a id="mcp-tools"></a>

## MCP araçları

İstemciler sonuçları iletebilir. Bağımsız değişkenlere gizli bilgi eklemeyin.

İstemci yapılandırmasını gösterin. Değişiklikten sonra istemciyi yeniden başlatın.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" mcp-config
```

![Veil · MCP](../media/veil-mcp-tr.png)

### Codex · TOML

```toml
[mcp_servers.veil]
command = "/Applications/Veil.app/Contents/MacOS/veil"
args = ["mcp"]
```

| Erişim | Sonuç |
| --- | --- |
| `veil_status` | Erişim düzeyi ve sürüm. |
| `veil_scan {"text":"demo@example.invalid"}` | Gönderilen metnin en fazla 12.000 UTF-8 baytını tarayın. İstemci bu metni zaten görür. |

### veil_privacy

Seçim başlangıçta sabitlenir. Dosyaları değiştirmek için sunucuyu yeniden başlatın.

![Gizlilik denetimi · Atlanma nedenleri](../media/veil-audit-tr.png)

```toml
args = ["mcp", "/absolute/path/to/Moonpost", "flight/reserve", "Reserve.swift"]
```

| MCP | Sonuç |
| --- | --- |
| `veil_privacy` | Risk özetine bakın. Dosyaları elle kontrol edin. |
| `veil_report {"format":"txt"}` · `veil_report {"format":"pdf"}` | Metin veya base64 biçiminde PDF. |

### --share-masked

Yalnızca incelemeden sonra ve `"permitModel": true` ayarıyla maskelenmiş içeriğin okunmasına izin verin.

```text
veil --policy JSON --share-masked mcp REPO BRANCH FILE...
```

![İncele ve oluştur… → Karşılaştır → Asıl dosyayı göster](../media/veil-compare-tr.png)

| MCP | Sonuç |
| --- | --- |
| `veil_files` · `veil_read {"id":"1"}` | Takma adları listeleyin ve kimliğe göre okuyun. Devam etmek için `nextOffset` değerini `offset` olarak iletin. |

### --workflow

```toml
args = ["--workflow", "mcp"]
```

`mode` · `standard`, `ultra`. `veil_accept` · `claude`, `gemini`, `antigravity`, `kiro`.

![Bu oturumu Guard ile koru](../media/veil-guard-tr.png)

| MCP | Sonuç |
| --- | --- |
| `veil_connected` | Guard bağlantısını denetleyin. |
| `veil_accept {"agent":"kiro","code":"CODE"}` · `veil_start {"task":"Review 0.05","mode":"ultra"}` | Aktarımı üç dakika içinde kabul edin veya gizli bilgi içermeyen bir görevle başlayın. Yerel olarak onaylayın. |
| `veil_files` · `veil_read {"id":"1"}` | Takma adları listeleyin ve kimliğe göre okuyun. Devam etmek için `nextOffset` değerini `offset` olarak iletin. |
| `veil_submit {"id":"1","text":"MASKED_FILE_TEXT"}` | Maskelenmiş dosyanın tamamını belleğe gönderin. |
| `veil_report {"format":"txt"}` · `veil_report {"format":"pdf"}` | Metin veya base64 biçiminde PDF. |
| `veil_review` · `veil_end` | Uygulamadan incelemeye gönderin veya bekleyen düzenlemeleri silin. |

`veil_start` veya `veil_accept` ile başlayın. İncelemeye kadar aynı sunucuyu açık tutun. 15 dakika işlem yapılmazsa erişimi tekrar onaylayın. Çökme durumunda bellekteki düzenlemeler kaybolur. Guard yeniden başlarsa anlık görüntüyü kontrol edip yeni bir oturum açın.

Bu ayarlar yalnızca bu sunucu için geçerlidir. İstemcinin diğer dosya ve kabuk izinlerini ayrıca kontrol edin.

### Bir araç eksikse

İkinci bir sunucu eklemeden mevcut kayıttaki bağımsız değişkenleri değiştirin. İstemciyi yeniden başlatın ve araçları listeleyin. Güncellemeden sonra çalıştırılabilir dosyanın yolunu kontrol edin. Bağlantıyı kesmek için kaydı kaldırın ve istemciyi yeniden başlatın.

<a id="offline"></a>

## Çevrimdışı modu

**Veil → Güvenlik ve Gizlilik**'e tıklayarak Mac'inizde ne kalır, uygulama nasıl bağlanır ve nasıl kurulu sürümü kontrol edileceğini görebilirsiniz. **Çevrimdışı modu**'yu açarak, güncelleme kontrolü, indirme, uzak bütünlük kontrolü ve geri bildirim işlemleri durdurulur. Yine de yerel imzası doğrulayabilirsiniz. Orijinal projenize erişim sahibi bir agent, projeyi hâlâ okuyabilir.

![Çevrimdışı modu](../media/veil-privacy-tr.png)

Her uygulamada ayrı ayrı etkinleştirin. Diğer agent'ler, tarayıcılar veya sistem hizmetleri arasında izole edilmez. Güncelleme almayı durdurmak için devre dışı bırakın.

<a id="cancel"></a>

## Çalışan bir görevi kontrol edin

- Bir repo okunuyor, özel bilgiler aranıyor ve bir kopya hazırlanıyor. Mevcut adım, bir spinner ve geçiş süresi gösteriliyor. İptal ya da Esc tuşuna basarak beklenen inceleme bırakılır. Geç geçiş sonuçları, atılan paneli tekrar açamaz veya daha yeni bir seçimle üzerine yazmaz.
- CLI ve MCP inceleme pencereleri, kalan süreyi gösterir. Veil, onay almadan 120 saniye sonra veya MCP istemcisi bağlantıyı kopararak bir gizlilik kontekst isteğini reddeder.
- Bir agent'ı durdurduktan sonra, işlemi tamamen kapatmadan önce klasörün tekrar kullanımını bekleyin. Başka bir korunmuş çalışmayı başlatmadan önce Guard'ın bağlantısını kontrol edin.

![Çalışan bir görevi kontrol edin](../media/veil-progress-tr.png)

<a id="release"></a>

## Sürüm notları

[Sürüm notları · v0.24.2.1](https://github.com/Suteki/veil/releases/tag/v0.24.2.1)

[Boşlukları göster](#review-changes) · Kontrolden sonra listenin altındaki oklarla dosyalar, kodun üzerindeki oklarla değişiklikler arasında geçin.

![Boşlukları göster](../media/veil-whitespace-tr.png)

[Erişilebilirlik](#accessibility) · Renk görme profili veya tek renkli mod seçin. Şekilleri açın ve kontrastı artırın. Her uygulamanın ayarları ayrıdır.

![Erişilebilirlik](../media/veil-accessibility-tr.png)

### Yükle


Apple silikonu destekleyen macOS 14 veya sonraki sürümlerde imzalı DMG dosyasını kullanın. Uygulama ayrıca DMG dosyasını otomatik güncellemeler için kullanır. ZIP dosyası, el ile kurulum için aynı uygulamayı içerir. Disk görüntüsünü doğrulamak için `SHA256SUMS` dosyasını aynı klasöre indirin ve orada bu komutu çalıştırın.

![Veil → Güncelleme aranıyor…](../media/veil-updates-tr.png)

```sh
grep '  Veil-0.24.2.1-macOS-arm64\.dmg$' SHA256SUMS | shasum -a 256 -c -
```

Hiçbir tarama %100 gizlilik garantisi vermez. Paylaşmadan önce maskelenmiş kodu ve görev metnini kendiniz okuyun.
