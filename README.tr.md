# Veil

[![Sürüm 0.23.1.1](badges/tr/release.svg)](https://github.com/Suteki/veil-releases/releases/tag/v0.23.1.1) [![Swift testleri 139 başarılı](badges/tr/swift.svg)](#güvenlik-ve-şeffaflık) [![Atlanan 5](badges/tr/skips.svg)](#güvenlik-ve-şeffaflık) [![Güvenlik ve gizlilik 8/8](badges/tr/checks.svg)](#güvenlik-ve-şeffaflık) [![macOS Onaylandı](badges/tr/apple.svg)](https://github.com/Suteki/veil-releases/releases/tag/v0.23.1.1) [![Raporlar İmzalı](badges/tr/reports.svg)](https://github.com/Suteki/veil-releases/releases/download/v0.23.1.1/veil-privacy-0.23.1.1.zip)

[Geliştirici denetimleri ve sürüm geçmişi](#güvenlik-ve-şeffaflık)

[English](README.md) · [Українська](README.uk.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [日本語](README.ja.md) · [Português do Brasil](README.pt-BR.md) · [简体中文](README.zh-Hans.md) · [한국어](README.ko.md) · [Italiano](README.it.md) · [Polski](README.pl.md) · [繁體中文](README.zh-Hant.md) · **Türkçe** · [العربية](README.ar.md) · [Nederlands](README.nl.md)

**[Kullanım kılavuzu](https://suteki.github.io/veil-releases/0.23.1.1/tr/)** · [Mac için indir](https://github.com/Suteki/veil-releases/releases) · [Sürüm notları · 0.23.1.1](NOTES.tr.md)

**Veil**, dahili adları maskelemenize ve yalnızca yapay zekâ ajanının ihtiyaç duyduğu kodu paylaşmanıza yardımcı olan bir macOS uygulamasıdır.

Bir Git işleminden Swift veya TypeScript dosyalarını seçin. Veil, Mac'inizde ayrı bir kopya oluşturur ve dosya, fonksiyon ve değişken adlarını aliaslarla değiştirir. Agent'in düzenlemelerini döndürdüğünde, Veil orijinal adları geri yükler ve inceleyebilirsiniz. Ne kadarı repo'ya eklenir, sizin kararınıza bağlıdır.

Veil bağımsız olarak çalışır. [AI Integrity Guard](https://github.com/Suteki/ai-integrity-guard) oturum izleme, anlık görüntü ve geri alma özellikleri ekler.

![Bir dosya seçme, dosyayı maskleme, çarpanı inceleme ve elden geçişi hazırlama](media/veil-flow-tr.gif)

*Moonpost, bir teslimat hizmeti olarak sanatsal bir hizmettir. Bu örnekte yer alan ekranlar gerçek bir Veil ekranıdır. Örnek, yerel dosya düzenlemeleri ve simüle edilmiş bir Guard alıcısı kullanmaktadır. Kodu hiçbir modela göndermeden tekrarlayabilirsiniz.*

**Hiçbir otomatik denetim %100 gizlilik garantisi vermez.** Göndermeden önce her dosyayı ve görev metnini kendiniz inceleyin. Özgün klasöre erişim izni olan yerel bir ajan içeriği hâlâ okuyabilir.

## Gizlilik kontrolüyle başlayın

Apple çipli ve macOS 14 veya daha yeni bir sürüm kullanan Mac’te imzalı ve onaylı DMG dosyasını açın. **Veil** uygulamasını Uygulamalar’a sürükleyip açın. Kopya oluşturmadan önce [ana ekrandan](media/veil-home-tr.png) ayrı bir **Gizlilik denetimi** yapabilirsiniz. Dili değiştirmek için araç çubuğundaki küre menüsünü açın.

- Mevcut dosyalar, görünmeyen öğeler ve yerel düzenlemeleri içermek üzere bir klasör seçin. İncelemek istediğiniz yerel Git dalını seçin. Dal seçeneği, henüz kaydedilmemiş düzenlemeleri dışlar.
- Özel terimler ekleyin, örneğin ürün adı. Bir bulgu açın ve bunu yerel olarak inceleyin. Atlanan dosyaları kontrol edin ve tarama hiçbir şey bulmamış olmasına rağmen sınırlarını kontrol edin.
- Seçilen bölümler veya özetin PDF veya TXT rapor olarak dışa aktarılabilir. Raporu paylaşmadan önce okunmalıdır. Tamamlanmış bir kontrol, projeyi güvenli olarak tanımlamaz.

![Dört dosya, Moonpost'u yerel aramaya ekledikten sonra işaretlendi](media/veil-audit-tr.png)

## Çevrimdışı modu

**Veil → Güvenlik ve Gizlilik**'e tıklayarak Mac'inizde ne kalır, uygulama nasıl bağlanır ve nasıl kurulu sürümü kontrol edileceğini görebilirsiniz. **Çevrimdışı modu**'yu açarak, güncelleme kontrolü, indirme, uzak bütünlük kontrolü ve geri bildirim işlemleri durdurulur. Yine de yerel imzası doğrulayabilirsiniz. Orijinal projenize erişim sahibi bir agent, projeyi hâlâ okuyabilir.

Her uygulamada ayrı ayrı etkinleştirin. Diğer agent'ler, tarayıcılar veya sistem hizmetleri arasında izole edilmez. Güncelleme almayı durdurmak için devre dışı bırakın.

## Güvenlik ve şeffaflık

Geliştirici Swift testlerini çalıştırır ve atlananları ayrı gösterir. Sekiz denetim Swift kodunu, kaynak dosyalarındaki ve Git geçmişindeki gizli bilgileri, bağımlılıkların bilinen açıklarını, hassas çağrılardaki değişiklikleri, gizlilik bildirimini, yalıtılmış ortamda CLI ve MCP davranışını, Apple imzasını ve onayını kapsar.

Geliştirici denetimleri yalnızca belirtilen derlemeleri ve senaryoları kapsar. Şifreli trafiğin içeriği incelenmemiştir. Diğer iş akışlarında veri aktarımı olasılığı göz ardı edilemez. Sonuçlar bağımsız bir sertifika niteliği taşımaz.

| Sürüm | Derleme | Swift testleri · başarılı | Atlanan | Güvenlik ve gizlilik | Raporlar |
|---|---:|---:|---:|---:|---|
| [0.23.1.1](https://github.com/Suteki/veil-releases/releases/tag/v0.23.1.1) | 42 | 139 | 5 | 8/8 | [ZIP](https://github.com/Suteki/veil-releases/releases/download/v0.23.1.1/veil-privacy-0.23.1.1.zip) · [PDF](https://github.com/Suteki/veil-releases/releases/download/v0.23.1.1/Audit-Summary-0.23.1.1.pdf) |
| [0.23.0.1](https://github.com/Suteki/veil-releases/releases/tag/v0.23.0.1) | 38 | 133 | 4 | 8/8 | [ZIP](https://github.com/Suteki/veil-releases/releases/download/v0.23.0.1/veil-privacy-0.23.0.1.zip) · [PDF](https://github.com/Suteki/veil-releases/releases/download/v0.23.0.1/Audit-Summary-0.23.0.1.pdf) |
| [0.22.1](https://github.com/Suteki/veil-releases/releases/tag/v0.22.1) | 36 | · | · | · | Rapor yayımlanmadı |

PDF, iki uygulamanın sonuçlarını özetler. ZIP bu uygulamanın imzalı raporlarını içerir.

0.23.0.1 için Swift test sayıları son test günlüklerinden alınmıştır. PDF her iki uygulamayı özetler. ZIP sekiz denetimin imzalı raporlarını içerir.

### Yükleme dosyasını doğrulayın

DMG ve `veil-privacy-0.23.1.1.zip` dosyasını aynı yayınlamadan indirin. ZIP dosyasını DMG'ye yanına çıkarın. Klasör, imzalı PDF ve JSON raporları, yazılım listesi ve ayrı bir doğrulayıcı içermektedir. Public anahtar parmak izini, ayrı bir güvenilir kanal aracılığıyla doğrulayın. Terminal'de `verify.py` içeren klasörü açın ve Python 3.10 veya sonraki bir sürümle aşağıdaki komutu çalıştırın.

```sh
python3 -B verify.py ../Veil-0.23.1.1-macOS-arm64.dmg . --trusted-key-sha256 70f05bfb3cfa498c35670783a370cc116f269df56aa7a1775878a423a0be71a5
```

## Bir geri alımlı düzenleme deneyin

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

### Ultra daha az belirteç kullanır mı?

[Token karşılaştırması](media/veil-tokens-tr.png)’nı açın. Ultra ile standart maskleme **ve** orijinali karşılaştırın. Daha kısa aliaslar, maskleme maliyetini azaltabilir, ancak küçük bir dosya hâlâ orijinalinden daha fazla token alabilir. Sayılar tokenizer ve aliaslara göre değişir. Bu değerler, sağlayıcı ücretleri veya cevap kalitesini ölçmez.

## Bir oturumu Guard ile koru

1. İkisi de uyumlu sürümlerini aynı macOS kullanıcı profili altında açın. Kaynak depo dışına çıkarılmış gizlenmiş kopyayı hazırlayın.
2. **Bu oturumu Guard ile koru** seçin. Onay bekleyin ve Agent Pulse'da oturum ID'sini eşleştirin. Yedekleme durumunu gerçekten kontrol edin ve geriye dönük işleme güvenmek için bunu yapmadan önce.
3. Bir [handoff](media/veil-guard-tr.png) için, diğer aktif sözlükleri önce kaydedin. **Guard'a aktar** seçin. Alınan uygulama kopyayı ve alias'leri yeniden kullanır. Seçiminizi tekrar inceleyin. Yazma izni aktarılmaz.
4. Guard'da önerilen değişiklikleri inceleyin. Yazma onayı vermeden yolları ve yedekleri kontrol edin veya ayrı bir şekilde kaydedin. Uzay az ise ya da orijinal dosya değiştiyse, durup tekrar değerlendirin.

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

Bir korunmuş görev için, müşteriyi Guard’ın **Sağlık Kontrolü → MCP Ayarla** üzerinden bağlayın, müşteriyi yeniden başlatın ve `guard_preflight` ve `veil_connected` değerlerini kontrol edin. İş akışı modu, yerel onay penceresi destekler. Antigravity, Claude Code, Gemini CLI ya da Kiro için `veil run` komutu, tek bir geçiş oluşturur. Onay öncesinde kodu, alıcıyı, gizlendirilmiş görevi ve dosyaları kontrol edin. Cevaplanmamış bir istek 120 saniye sonra süresi dolur. Beklenmeyen bir istek iptal edilir.

## Bir ara sonra devam et

**Sağlık Kontrolü**'sü, uzun bir görevden önce Git, yerel politikalar, tokenizer ve geriye dönük işlemi kontrol edin. **Araçlar → Maskleme politikası → Gelişmiş gizlilik** bölümünde, isimlerin nasıl atandığına dair seçim yapın. Yeni bir hazırlık, yeniden tanımlanmış alias'lar oluşturur. Mevcut bir oturumu yeniden açarak, sözlüğünü koruyabilirsiniz.

**Tools → Veri yönet…** menüsünde, vault'ı dışa aktarın ve anahtarını ayrı olarak saklayın. Veri-archive'yi dışa aktarın ve verileri silmeden önce onu doğrulayın. Etkinlik kesildiysa, onun alındığı kabulü tekrar açın ve commit ve çalışma alanını kontrol edin, sonra düzenlemeleri içeri aktarın.

## Sınır ve geriye dönük destek

- Bu akış, bir commit'den seçilen Swift ve TypeScript dosyalarını hedef alır. Git tarihçesi, ilgisiz dosyalar ve medya, gizli kopya işleminden dışarı bırakılır. Diziyi, orijinal karşılaştırmayı, yerel yolları veya onaylanmamış talimatları kopya ile birlikte göndermeyin.
- İsimler değişebilir, ancak yapı, sayılar, bağımlılıklar ve davranışlar tanımlanabilir. Maskeli kod derlenemez. Döner kodu inceleyin ve yerel olarak test edin.
- Bir kapaklı klasör, bir işlemi Mac'in diğer bölümlerinden izole edemez. İzole edilme gerekiyorsa, sadece onaylanan kopya üzerinde erişime sahip olan bir ayrı birim kullanın.
- Bir kaybolmuş sözlük, orijinal isimleri geri almak için imkansız hale getirebilir.
