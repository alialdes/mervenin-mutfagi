# Merve'nin Mutfağı

7–10 yaş için Türkçe yemek yapma oyunu. 18 tarif: malzeme seçme ve yıkama, doğrama, karıştırma, pişirme, bulaşık ve misafirlere servis; aralarda sayı soruları.

- **Zorluk:** Kolay (toplama), Orta (çarpma), Zor (bölme, kesir, para üstü).
- **Devam et:** yarım kalan tarif kaldığı adımdan sürer.
- **Albüm:** son 40 yemek saklanır.
- **Serbest mutfak:** görev olmadan süsleme.
- **Mutfağım:** toplanan yıldızlarla duvar, perde, tabak rengi ve tezgâh süsü açılır.
- **Evde yap:** her yemeğin ölçülü gerçek tarifi; büyükle yapılacak adımlar işaretlidir.
- **Merve konuşur:** yazılar telefonun kendi Türkçe sesiyle okunur.

İnternet gerektirmez. Uygulamanın internet izni yoktur; ana ekrandaki **Güncelle** düğmesi yalnız bu sayfanın sürümler bölümünü telefonun tarayıcısında açar.

## Android telefona kurmak

[Sürümler](../../releases/latest) sayfasından en son `Mervenin-Mutfagi-x.y.apk` dosyasını indirip açın (Android 8 ve üstü; "bilinmeyen kaynaklara izin ver" istenebilir). Yeni sürüm eskisinin üstüne kurulur, yıldızlar kaybolmaz.

**Merve konuşmuyorsa** telefonda Türkçe ses paketi yoktur: Ayarlar’da "Metin okuma" (metin‑konuşma) bölümünden Türkçe sesi indirin, sonra oyunu kapatıp açın.

## iPhone'a kurmak

Sürümler sayfasındaki `Mervenin-Mutfagi-iOS-…-imzasiz.ipa` dosyası imzasızdır; Apple imzasız uygulamanın kurulmasına izin vermez. İki yol var:

- Bilgisayarda Sideloadly gibi bir araçla kendi Apple hesabınızla imzalayıp kurmak (ücretsiz hesapta 7 günde bir yenilenir).
- Mac'te Xcode ile: `ios` klasöründe `mkdir -p oyun && cp ../index.html ../g?.js oyun/ && xcodegen`, sonra projeyi açıp kendi hesabınızı seçerek telefona yüklemek.

## Klasörler

- `index.html`, `g0.js`–`g7.js` — oyunun kendisi (görseller `g*.js` içinde gömülü). Tarayıcıda da açılır.
- `android/` — .NET 10 Android kabuğu (WebView). Derleme: `dotnet build -f net10.0-android -c Release`
- `ios/` — Swift iOS kabuğu (WKWebView, iOS 15 ve üstü). GitHub Actions her değişiklikte derler ve iPhone simülatöründe dener.
- `cizim/` — görselleri üreten küçük 3B çizim motoru: `node cizim/sunucu.js` → `cizim.html` (çiz) → `kucult.html` (küçült, `son/`) → `node cizim/derle.js` (`g*.js`).

## Lisanslar

Yazı tipi: Baloo 2 (Ek Type), SIL Open Font License 1.1, `index.html` içine gömülü.
