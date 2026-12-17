# VELESBITEAM — APK ve Ana Ekrana Ekleme Rehberi

Bu klasörde uygulamanı hem webde yayınlamak hem de Android **`.apk`** dosyasına çevirmek için gereken tüm dosyalar hazır:

- `index.html` — Uygulamanın kendisi
- `manifest.json` — Uygulama adı, simgeleri ve tam ekran ayarları
- `sw.js` — Çevrimdışı çalışma, güncelleme ve bildirim desteği
- `icon-192.png`, `icon-512.png`, `icon-512-maskable.png` — Android simgeleri

---

## Adım 1: Ücretsiz Yayına Al (2 dakika)

En kolay yöntem **Netlify Drop** veya **GitHub Pages**:

### Seçenek A — Netlify (Hesap aç, sürükle-bırak)
1. [app.netlify.com/drop](https://app.netlify.com/drop) adresine gir.
2. Tüm bu dosyaların olduğu klasörü sürükleyip bırak.
3. Sana `https://senin-site.netlify.app` şeklinde ücretsiz bir HTTPS adresi verecek.

### Seçenek B — GitHub Pages
1. GitHub'da yeni bir repo aç (örneğin `velesbiteam`).
2. Yukarıdaki tüm dosyaları repoya yükle.
3. **Settings → Pages → Source: Deploy from a branch (main / root)** seç ve kaydet.

---

## Adım 2: APK Dosyasını Üret (3 dakika)

1. [pwabuilder.com](https://www.pwabuilder.com) adresine gir.
2. Adım 1'de aldığın HTTPS linkini kutuya yapıştır ve **Start**'a bas.
3. Kontrol tamamlandığında **Package for Stores → Android → Generate Package** seç.
4. Paket ayarlarında isim ve simgeler `manifest.json`'dan otomatik gelecektir.
5. İndirilen `.zip` dosyasını aç; içindeki **`.apk`** dosyasını WhatsApp, Telegram veya Drive üzerinden arkadaşlarınla paylaşabilirsin.

---

## Adım 3: Güncelleme Nasıl Yapılır?

- `index.html` dosyasını güncellediğinde yeni halini aynı Netlify/GitHub adresine yükle.
- `sw.js` dosyasının ilk satırındaki `velesbiteam-v1.0.0` yazısını `velesbiteam-v1.0.1` gibi bir üst sürüme çek.
- **Avantaj:** Arkadaşlarının yeniden APK indirmesine gerek kalmaz; uygulamayı açtıklarında yeni sürüm otomatik olarak yüklenir.

---

## Bilmen Gerekenler

- **Android:** `.apk` dosyasını indiren kullanıcılar "Bilinmeyen kaynaklara izin ver" diyerek normal uygulama gibi kurar.
- **iPhone:** iOS `.apk` desteklemez; arkadaşlarınız Adım 1'deki linki Safari ile açıp **Paylaş → Ana Ekrana Ekle** diyerek tam ekran uygulama gibi kullanabilir.
- **Veriler:** Mevcut sürümde profil, sürüşler ve mesajlar her kullanıcının kendi telefonunda saklanır.
