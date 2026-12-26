# Merve'nin Mutfağı

7–10 yaş için Türkçe yemek yapma oyunu. 12 tarif: malzeme seçme, doğrama, karıştırma, pişirme ve misafirlere servis; aralarda sayma ve toplama soruları.

İnternet gerektirmez. Uygulamanın internet izni yoktur; ana ekrandaki **Güncelle** düğmesi yalnız bu sayfanın sürümler bölümünü telefonun tarayıcısında açar.

## Android telefona kurmak

[Sürümler](../../releases/latest) sayfasından en son `Mervenin-Mutfagi-x.y.apk` dosyasını indirip açın (Android 8 ve üstü; "bilinmeyen kaynaklara izin ver" istenebilir). Yeni sürüm eskisinin üstüne kurulur, yıldızlar kaybolmaz.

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
