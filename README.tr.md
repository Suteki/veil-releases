# Veil

[![Sürüm 0.25.1](badges/tr/release.svg)](https://github.com/Suteki/veil/releases/tag/v0.25.1) [![Testler 187/187](badges/tr/total.svg)](#güvenlik-ve-şeffaflık) [![Ayrı testler 5/5](badges/tr/separate.svg)](#güvenlik-ve-şeffaflık) [![Güvenlik ve gizlilik 8/8](badges/tr/checks.svg)](#güvenlik-ve-şeffaflık) [![macOS Onaylandı](badges/tr/apple.svg)](https://github.com/Suteki/veil/releases/tag/v0.25.1) [![Raporlar İmzalı](badges/tr/reports.svg)](https://github.com/Suteki/veil/releases/download/v0.25.1/veil-privacy-0.25.1.zip)

[Geliştirici denetimleri ve sürüm geçmişi](#güvenlik-ve-şeffaflık)

[English](README.md) · [Українська](README.uk.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [日本語](README.ja.md) · [Português do Brasil](README.pt-BR.md) · [简体中文](README.zh-Hans.md) · [한국어](README.ko.md) · [Italiano](README.it.md) · [Polski](README.pl.md) · [繁體中文](README.zh-Hant.md) · **Türkçe** · [العربية](README.ar.md) · [Nederlands](README.nl.md)

**[Kullanım kılavuzu](https://suteki.github.io/veil/0.25.1/tr/)** · [Mac için indir](https://github.com/Suteki/veil/releases) · [Sürüm notları · 0.25.1](NOTES.tr.md)

**Veil**, dahili adları maskelemenize ve yalnızca yapay zekâ ajanının ihtiyaç duyduğu kodu paylaşmanıza yardımcı olan bir macOS uygulamasıdır.

Bir Git işleminden Swift veya TypeScript dosyalarını seçin. Veil, Mac'inizde ayrı bir kopya oluşturur ve dosya, fonksiyon ve değişken adlarını aliaslarla değiştirir. Agent'in düzenlemelerini döndürdüğünde, Veil orijinal adları geri yükler ve inceleyebilirsiniz. Ne kadarı repo'ya eklenir, sizin kararınıza bağlıdır.

Veil bağımsız olarak çalışır. [AI Integrity Guard](https://github.com/Suteki/ai-integrity-guard) oturum izleme, anlık görüntü ve geri alma özellikleri ekler.

[GateCheck](https://github.com/Suteki/gatecheck) macOS güvenlik ayarlarını, DNS’i ve Git depolarını değişiklik yapmadan denetler.

[İlk açılış](#gizlilik-kontrolüyle-başlayın) · [Kullanım örnekleri](#i̇nceleme-için-kod-paylaşma) · [Moonpost denemesi](#geri-alınabilir-bir-değişikliği-dene) · [Veil + Guard](#bir-oturumu-guard-ile-koru) · [CLI / MCP](#terminal-ve-mcp)

![Bir dosya seçme, dosyayı maskleme, çarpanı inceleme ve elden geçişi hazırlama](media/veil-flow-tr.gif)

*Moonpost, bir teslimat hizmeti olarak sanatsal bir hizmettir. Bu örnekte yer alan ekranlar gerçek bir Veil ekranıdır. Örnek, yerel dosya düzenlemeleri ve simüle edilmiş bir Guard alıcısı kullanmaktadır. Kodu hiçbir modela göndermeden tekrarlayabilirsiniz.*

**Hiçbir otomatik denetim %100 gizlilik garantisi vermez.** Göndermeden önce her dosyayı ve görev metnini kendiniz inceleyin. Özgün klasöre erişim izni olan yerel bir ajan içeriği hâlâ okuyabilir.

Oturum ve kart kimlikleri dahil tüm Moonpost verileri kurgusaldır.

## Gizlilik kontrolüyle başlayın

Apple çipli ve macOS 14 veya daha yeni bir sürüm kullanan Mac’te imzalı ve onaylı DMG dosyasını açın. **Veil** uygulamasını Uygulamalar’a sürükleyip açın. Kopya oluşturmadan önce [ana ekrandan](media/veil-home-tr.png) ayrı bir **Gizlilik denetimi** yapabilirsiniz. Dili değiştirmek için araç çubuğundaki küre menüsünü açın.

Eski bir sürüm bu güncellemeyi bulamazsa sözlükleri kaydedip Veil’den çıkın. Bu sürümün DMG dosyasını indirin, Uygulamalar’daki Veil’i bir kez elle değiştirip yeniden açın. Sonraki güncellemeleri uygulama içinden yapın.

- Mevcut dosyalar, görünmeyen öğeler ve yerel düzenlemeleri içermek üzere bir klasör seçin. İncelemek istediğiniz yerel Git dalını seçin. Dal seçeneği, henüz kaydedilmemiş düzenlemeleri dışlar.
- Özel terimler ekleyin, örneğin ürün adı. Bir bulgu açın ve bunu yerel olarak inceleyin. Atlanan dosyaları kontrol edin ve tarama hiçbir şey bulmamış olmasına rağmen sınırlarını kontrol edin.
- Seçilen bölümler veya özetin PDF veya TXT rapor olarak dışa aktarılabilir. Raporu paylaşmadan önce okunmalıdır. Tamamlanmış bir kontrol, projeyi güvenli olarak tanımlamaz.

**Gizlilik denetimi → Proje istisnaları → .gitignore kurallarını uygula**

Kurallar alt klasörler ve Git’in izlediği dosyalar için de geçerlidir. Bu dosyaları da denetlemek için işareti kaldır.

![Proje istisnaları](media/veil-exclusions-tr.png)

`veil --no-gitignore audit ./`

![Dört dosya, Moonpost'u yerel aramaya ekledikten sonra işaretlendi](media/veil-audit-tr.png)

## İnceleme için kod paylaşma

**Son değişikliklerimde müşteri adı geçiyor mu?** Müşteri adını arama terimi olarak ekleyip klasörde [gizlilik kontrolü](media/veil-audit-tr.png) çalıştır. Aynı işlemi dalda tekrarla. Yalnızca klasördeki bir eşleşme henüz kayda alınmamış bir değişiklik olabilir. Her iki taramada atlanan dosyalara bak.

**İndirim formülü gizli.** [Maskelenmiş kopyayı](media/veil-compare-tr.png) oku. `0.17` anlaşmadaki oranı açığa çıkarıyorsa formülü dışarıda bırak. Ajana kurgusal oranlarla ayrı bir test ver ve görev metnini de kontrol et.

**İki bağımsız öneri istiyorum.** Aynı commit üzerinden [Codex ve Claude Code](media/veil-agents-tr.png) için ayrı kopyalar oluştur. Her kopyanın sözlüğünü sakla. Adları geri yükle ve karar vermeden önce her iki öneride de aynı testleri çalıştır.

**Ajan çalışırken bir ekip arkadaşım dosyayı düzeltti.** [Değişiklikleri incele](media/veil-review-tr.png) ve öneriyi ayrı kaydet. Güncel dosyayla karşılaştırıp yalnızca eksik değişikliği uygula. Böylece arkadaşının düzeltmesi korunur.

**Satırlar aynı görünüyor. Ne değişti?** İnceleme sırasında **Boşlukları göster** seçeneğini açın. Nokta boşluğu, ⇥ sekmeyi, ↵ satır sonunu gösterir. Değişikliği kabul etmeden önce Unicode kodlarını inceleyin. İşaretler yalnızca önizlemede görünür.

![Paylaşmadan önce · Gizlilik raporu](media/veil-compare-tr.png)

[Maskeleme ilkesi · Sayı işleme](media/veil-policy-tr.png)

## Güvenlik ve şeffaflık

**0.25.1 · 2027-01-02** · 187 testin tümü geçti. İlk çalıştırmada atlanan 5 test de ayrı olarak çalıştırıldı ve geçti. Aşağıdaki tabloda imzalı raporlardaki ilk sonuçlar yer alıyor.

Geliştirici bu yükleyicinin test sayılarını, yük testlerini, güvenlik ve gizlilik kontrollerini özetleyen raporu imzalar. Atlanan testler ayrı sayılır.

Geliştirici denetimleri yalnızca belirtilen derlemeleri ve senaryoları kapsar. Şifreli trafiğin içeriği incelenmemiştir. Diğer iş akışlarında veri aktarımı olasılığı göz ardı edilemez. Sonuçlar bağımsız bir sertifika niteliği taşımaz.

| Sürüm | Derleme | Testler · başarılı | Atlanan | Güvenlik ve gizlilik | Raporlar |
|---|---:|---:|---:|---:|---|
| [0.25.1](https://github.com/Suteki/veil/releases/tag/v0.25.1) | 73 | 182 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil/releases/download/v0.25.1/veil-privacy-0.25.1.zip) |
| [0.25.0](https://github.com/Suteki/veil/releases/tag/v0.25.0) | 72 | 179 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil/releases/download/v0.25.0/veil-privacy-0.25.0.zip) |
| [0.24.2.1](https://github.com/Suteki/veil/releases/tag/v0.24.2.1) | 61 | 165 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil/releases/download/v0.24.2.1/veil-privacy-0.24.2.1.zip) |

### Çevrimdışı modu

**Veil → Güvenlik ve Gizlilik**'e tıklayarak Mac'inizde ne kalır, uygulama nasıl bağlanır ve nasıl kurulu sürümü kontrol edileceğini görebilirsiniz. **Çevrimdışı modu**'yu açarak, güncelleme kontrolü, indirme, uzak bütünlük kontrolü ve geri bildirim işlemleri durdurulur. Yine de yerel imzası doğrulayabilirsiniz. Orijinal projenize erişim sahibi bir agent, projeyi hâlâ okuyabilir.

Her uygulamada ayrı ayrı etkinleştirin. Diğer agent'ler, tarayıcılar veya sistem hizmetleri arasında izole edilmez. Güncelleme almayı durdurmak için devre dışı bırakın.

![Çevrimdışı modu](media/veil-privacy-tr.png)

### Yükleme dosyasını doğrulayın

Aynı sürüme ait DMG ve `veil-privacy-0.25.1.zip` dosyalarını indirin. ZIP dosyasını boş bir klasöre çıkarın ve DMG dosyasını bu klasöre koyun. Açık anahtarın parmak izini başka bir güvenilir kanaldan doğrulayın. Terminal’de bu klasöre geçip komutları çalıştırın. Herhangi bir kontrol başarısız olursa durun.

```sh
printf '%s  public.pem\n' 70f05bfb3cfa498c35670783a370cc116f269df56aa7a1775878a423a0be71a5 | shasum -a 256 -c - &&
openssl dgst -sha256 -verify public.pem -signature SHA256SUMS.sig SHA256SUMS &&
shasum -a 256 -c SHA256SUMS
```

[Erişilebilirlik](media/veil-accessibility-tr.png)

## Geri alınabilir bir değişikliği dene

Görev, Moonpost uçuşunun yakıt rezervini 5%’den 8%’e çıkarmaktır. Agent sadece `Reserve.swift` dosyasını ihtiyaç duyar. İletişim bilgileri ve tahliye adresleri metin içinde yer almayabilir.

[Yedi örnek dosyayı indir](examples/moonpost.zip) ve [yerel Git ayarlarını izleyin](examples/README.md#türkçe). Mevcut depolardan dışında, yeni bir klasör kullanın.

1. `flight/reserve`'ı `Moonpost` olarak özel bir terim olarak tarama yap. Yedi dosyadan dörtü işaretlenmeli.
2. Maskeleme için bu dalı açın. [Yalnızca `Reserve.swift` dosyasını seçin](media/veil-scope-tr.png), **Aracı başına → Antigravity** seçeneğini belirleyin ve **Ultra** modunu etkinleştirin. Bu seçim aracıyı başlatmaz.
3. Veil’de [iki sürümü karşılaştırın](media/veil-compare-tr.png). `landingReserve`, `usableFuel` ve `safetyMargin` adları [maskelenmiş kopyada](media/veil-ultra-tr.png) bulunmamalıdır. Çarpan görünür kalmalıdır.
4. Yükleme, repo dışına bir klasöre atılmalı. Oluşturulan Swift dosyasında, sadece `0.05` değerinin `0.08` ile değiştirilmesi gerekir.
5. **Düzenlemeleri kontrol et** seçin. Orijinal isimlerle farkı okuyun, `Reserve.swift` dosyasını seçin ve **Ayrı Kaydet...** seçeneğini tıklayın. Kaydedilen öneriyi orijinalle karşılaştırın. Repository hâlâ `0.05` olmalı.

![Önerilen değişimin fonksiyon isimlerinin geri yüklenmesiyle incelenmesi](media/veil-review-tr.png)

## Üç öneriyi karşılaştırın

**Bir Oturum İçin** seçildiğinde her seferinde yeni bir alias kümesi elde edilir. **Ağ Entegrasyonu İçin** seçildiğinde her alıcıya ayrı bir kopya ve sözlük verilir. Her öneri, kendi sözlüğüyle birlikte tutulmalıdır. Oturum kapatılacak veya iş aktarılacak öncesinde sözlüklerin şifreli kopyaları kaydedilmelidir.

![Codex, Claude Code ve Antigravity için ayrı kopyalar](media/veil-agents-tr.png)

Örnek, Codex'e 7%, Claude Code'a 9% ve Antigravity'e 8% atıyor. Bu test girişleri. Aynı başlangıç komitini kullanarak önerileri karşılaştırın. 8% değişikliği seçip proje testlerini çalıştırın ve sonra değişikliği kaydedin.

**Araçlar → Ajanları karşılaştır** · İki kopyayı yenileyin, iki aracı seçip farklı düzenlemeleri veya yalnızca birinin değiştirdiği dosyaları filtreleyin. Geri yüklenen adları kontrol edip boşlukları gösterin. Eksik kopya değişiklik olmadığı anlamına gelmez. Karşılaştırma salt okunurdur. Seçilen kopyaya dönüp düzenlemeleri yeniden inceleyin ve proje planında istediğiniz değişiklikleri onaylayın.

![Ajanları karşılaştır](media/veil-choices-tr.gif)

### Ultra daha az belirteç kullanır mı?

[Token karşılaştırması](media/veil-tokens-tr.png)’nı açın. Ultra ile standart maskleme **ve** orijinali karşılaştırın. Daha kısa aliaslar, maskleme maliyetini azaltabilir, ancak küçük bir dosya hâlâ orijinalinden daha fazla token alabilir. Sayılar tokenizer ve aliaslara göre değişir. Bu değerler, sağlayıcı ücretleri veya cevap kalitesini ölçmez.

![Yeni takma adlar · Token tahmini](media/veil-tokens-tr.png)

[Ajanları karşılaştır](media/veil-proposals-tr.png)

## Bir oturumu Guard ile koru

1. İkisi de uyumlu sürümlerini aynı macOS kullanıcı profili altında açın. Kaynak depo dışına çıkarılmış gizlenmiş kopyayı hazırlayın.
2. **Bu oturumu Guard ile koru** seçin. Onay bekleyin ve Agent Pulse'da oturum ID'sini eşleştirin. Yedekleme durumunu gerçekten kontrol edin ve geriye dönük işleme güvenmek için bunu yapmadan önce.
3. Bir [handoff](media/veil-guard-tr.png) için, diğer aktif sözlükleri önce kaydedin. **Guard'a aktar** seçin. Alınan uygulama kopyayı ve alias'leri yeniden kullanır. Seçiminizi tekrar inceleyin. Yazma izni aktarılmaz.
4. Guard'da önerilen değişiklikleri inceleyin. Yazma onayı vermeden yolları ve yedekleri kontrol edin veya ayrı bir şekilde kaydedin. Uzay az ise ya da orijinal dosya değiştiyse, durup tekrar değerlendirin.

![Bir oturumu Guard ile koru](media/veil-guard-tr.png)

[Konuk macOS · Guard](media/veil-guest-tr.png)

## Terminal ve MCP

Moonpost klasöründen çıkarıldıktan sonra, demo dalı oluşturulduktan sonra bu yerel kontrolü çalıştırın.

```sh
veil="/Applications/Veil.app/Contents/MacOS/veil"
"$veil" audit "$PWD" flight/reserve
"$veil" --ultra privacy "$PWD" flight/reserve Reserve.swift
"$veil" connected
"$veil" mcp-config
```

CLI örneği, yerleşik kuralları ve üç dosya adı ile kullanır. Ekran görüntüsünde dördüncü eşleşme, `Moonpost` adını ekleyerek elde edilmiştir.

`"$veil" --help` komutu ile kapsam seçimi, şifreli paketler, önerilerin incelemesi, bildirme ve geri kazanma işlemleri yapılabilir. CLI, uygulama ile ayrı ayrı oturum kayıtları tutar. Temel bir MCP yapılandırması, herhangi bir klasöre erişim sağlar.

Guard içinde **Ayarlar → Durum denetimi → MCP'yi kur** bölümünü aç ve aynı istemci için Guard ile Veil’i ayrı ayrı yapılandır. İstemciyi yeniden başlatıp `guard_status` ve `veil_status` ile kontrol et. Korumalı aktarım için her iki sunucuda **Onayla birlikte korunmuş görevler** seçeneğini aç, istemciyi yeniden başlat ve `guard_preflight` ile `veil_connected` çağrılarını kontrol et.

Antigravity, Claude Code, Gemini CLI ya da Kiro için `veil run` komutu, tek bir geçiş oluşturur. Onay öncesinde kodu, alıcıyı, gizlendirilmiş görevi ve dosyaları kontrol edin. Cevaplanmamış bir istek 120 saniye sonra süresi dolur. Beklenmeyen bir istek iptal edilir.

![İsteğe · Codex CLI](media/veil-prompt-tr.png)

![veil --help](media/cli.png)

## Bir ara sonra devam et

**Sağlık Kontrolü**'sü, uzun bir görevden önce Git, yerel politikalar, tokenizer ve geriye dönük işlemi kontrol edin. **Araçlar → Maskleme politikası → Gelişmiş gizlilik** bölümünde, isimlerin nasıl atandığına dair seçim yapın. Yeni bir hazırlık, yeniden tanımlanmış alias'lar oluşturur. Mevcut bir oturumu yeniden açarak, sözlüğünü koruyabilirsiniz.

**Tools → Veri yönet…** menüsünde, vault'ı dışa aktarın ve anahtarını ayrı olarak saklayın. Veri-archive'yi dışa aktarın ve verileri silmeden önce onu doğrulayın. Etkinlik kesildiysa, onun alındığı kabulü tekrar açın ve commit ve çalışma alanını kontrol edin, sonra düzenlemeleri içeri aktarın.

![Veri yönet · Veil kasası](media/veil-vault-tr.png)

## Sınır ve geriye dönük destek

- Bu akış, bir commit'den seçilen Swift ve TypeScript dosyalarını hedef alır. Git tarihçesi, ilgisiz dosyalar ve medya, gizli kopya işleminden dışarı bırakılır. Diziyi, orijinal karşılaştırmayı, yerel yolları veya onaylanmamış talimatları kopya ile birlikte göndermeyin.
- İsimler değişebilir, ancak yapı, sayılar, bağımlılıklar ve davranışlar tanımlanabilir. Maskeli kod derlenemez. Döner kodu inceleyin ve yerel olarak test edin.
- Bir kapaklı klasör, bir işlemi Mac'in diğer bölümlerinden izole edemez. İzole edilme gerekiyorsa, sadece onaylanan kopya üzerinde erişime sahip olan bir ayrı birim kullanın.
- Bir kaybolmuş sözlük, orijinal isimleri geri almak için imkansız hale getirebilir.

![Düzenlemeleri geri al · Değişiklik aktarım kuralları](media/veil-rules-tr.png)
