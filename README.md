# Kristal Blok

100 bölümlük 3D blok bulmacası. Parçaları tahtaya yerleştir, satır ve sütunları doldurup patlat, mücevherleri topla.

## Android'e kur

1. Telefonda [son sürüm sayfasını](../../releases/latest) aç, **KristalBlok.apk** dosyasına dokun.
2. İnen dosyayı aç. Telefon "bilinmeyen uygulama" izni sorarsa tarayıcına izin ver.
3. **Yükle**'ye dokun. Oyun internet olmadan çalışır.

Android 7 ve üstü gerekir.

## Yeni sürüm çıkarmak

`app.json` içindeki `version` ve `versionCode` değerlerini artır, sonra `v1.0.1` gibi bir etiket gönder. APK'yı GitHub Actions üretir, sanal telefonda dener ve yayınlar.

Oyun three.js ile yazıldı ve `oyun.js` içinde derlenmiş olarak durur; uygulama Expo / React Native WebView ile paketlenir.
