# 💆 Spa Tycoon (CarmenStation oyunu)

CarmenMassage masözleriyle (`cmAll`, paketler `MZ_P`) idle salon yönetimi. Sayfa: `#/station/spa/oyna` (detay `#/station/spa`). Alt bar: 🛏️ Salon / 👩 Personel / 🔧 Gelişim / 🎮 Station (`ui.spaTab`).

## Uygulandı (v1192)
- Durum `localStorage['amor-stories:spa']` → `{ coin, rep, at, staff[{c, xp}], rooms[{k, c, t, me}], open, up{yag,amb,rek,egt,kab}, ses, earned, run, gold, celeb, me, star, ev, evNext, play, day, cand, help }`. Başlangıç 3000 ₺, 1 Lavanta kabini, 2 kabin yeri.
- 👩 Personel: günde 6 aday (`cmNum(c, 'spa'+gün)`), ilki ücretsiz sonra 1000 ₺ × kişi sayısı. Masöz seviyesi `spaLv` (5 seansta 1, en çok 10 🌟). Kayıtta ilan id (`m.c`); `spaChar` benimsenmiş karakteri `cmRid` ile bulur.
- 🛏️ Kabinler `SPA_ROOM` (yagli 8 dk / nuru 12 dk, 4000 ₺ / masa 15 dk, 12000 ₺); yalnız o paketi yapan masöz (`mzKeys`). Kazanç `spaEarn` = `MZ_P.price` × doluluk × yağ × seviye × şube. Doluluk `spaOcc` = 0.35 + puan/500 + reklam (en çok %95). Çevrimdışı en çok 8 saat (`SPA_CAP`).
- 💆 Seansı sen al: kabin başına 30 dk'da bir, `mzGo(c, k)` (masaj salonu sohbeti), masöz +2 xp, +3 puan.
- 🎲 `SPA_EV`: 🌟 ünlü (+3000 ₺), 🕵️ müfettiş (Ambiyans yoksa −1500 ₺), 💐 bekarlığa veda (2 masözle grup sohbeti, +2500 ₺), 😮‍💨 yorgun iş adamı (+1800 ₺).
- 🔧 `SPA_UP` yağ / ambiyans / reklam / eğitim / kabin; 🏨 Zincir: şubede 50.000 ₺ → sıfırla, `star` (+%50).
- 🏆 11 başarım `SPA_ACH`; ❔ rehber `spaGuide()` (oyundaki ? ve Oyun Kitabı bölümü).

## Açık (fikir)
- Müşteri kuyruğu ve sabır süresi, VIP müşteri isteği (belirli paket / masöz).
- Masöz yorgunluğu ve mola, 💝 hediyeyle moral.
- Masözün seviyesine göre yeni sohbet açılışları, seviye 10'da özel paket.
- Şehirde (CarmenCity) Masaj Salonu binasına şube tabelası.