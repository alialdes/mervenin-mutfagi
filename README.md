# Merve'nin Mutfağı

7–10 yaş için Türkçe yemek yapma oyunu. 12 tarif: malzeme seçme, doğrama, karıştırma, pişirme ve misafirlere servis; aralarda sayma ve toplama soruları.

İnternet gerektirmez. Uygulamanın internet izni yoktur; ana ekrandaki **Güncelle** düğmesi yalnız bu sayfanın sürümler bölümünü telefonun tarayıcısında açar.

## Telefona kurmak

[Sürümler](../../releases/latest) sayfasından en son `Mervenin-Mutfagi-x.y.apk` dosyasını indirip açın (Android 8 ve üstü; "bilinmeyen kaynaklara izin ver" istenebilir). Yeni sürüm eskisinin üstüne kurulur, yıldızlar kaybolmaz.

## Klasörler

- `index.html`, `g0.js`–`g7.js` — oyunun kendisi (görseller `g*.js` içinde gömülü). Tarayıcıda da açılır.
- `android/` — .NET 10 Android kabuğu (WebView). Derleme: `dotnet build -f net10.0-android -c Release`
- `cizim/` — görselleri üreten küçük 3B çizim motoru: `node cizim/sunucu.js` → `cizim.html` (çiz) → `kucult.html` (küçült, `son/`) → `node cizim/derle.js` (`g*.js`).

## Lisanslar

Yazı tipi: Baloo 2 (Ek Type), SIL Open Font License 1.1, `index.html` içine gömülü.
