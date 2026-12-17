# 🌱 Meisove Bahçesi & Bar (tycoon / idle)

🎮 CarmenStation'ın ilk oyunu, zamanla gelişen bir işletme oyunu. Sayfa: `#/station/bahce/oyna` (detay `#/station/bahce`; Meisove alt menüsü 🎮 Oyun).
Zincir: **🌱 Bahçe → 🧃 Sıkma Evi → 🛢️ Mahzen → 🍸 Bar**. Meyve kızlar (🍋 limon, 🍓 çilek, 🍊 portakal, 🍯 bal, 🥛 süt) bahçede olgunlaşır; içki kızlar (🍷 şarap, 🍸 vodka, 🌵 tekila, 🍾 şampanya) mahzende özlerden açılır.

## Uygulandı
- v1187 v1 (Meisove alt sayfası, `mg*` → Mag'in `mgPage`'i ile çakıştı), v1188'de `gdn*` önekiyle **🎮 CarmenStation**'a taşındı: `#/station/bahce/oyna`. Meisove alt menüsünde 🎮 Oyun → `#/station/bahce`.
- Durum `amor-stories:mvgarden` (v1 kaydı korunur, eksik alanlar `gdnNew` ile dolar).
- 🌱 Bahçe, 🧃 Sık / 💦 Seansla (×2, Sv 5+ 💋 Özel seans ×3), 😊 tazelik, ⭐ Sv 1–10, 🌟 Altın ×2.
- 🛢️ Mahzen: `GDN_CASK` fıçılar (🍷 Meyve Şarabı çilek+bal, 🍸 Narenciye Votkası limon+portakal, 🌵 Agave Tekilası bal+limon, 🍾 Şampanya şarap+bal, `req: sarap`). İlk açılan fıçı içki kızını açar (`s.open`); 🛋️ loca `s.cel` (2 saat, Meşe ile hızlanır), 🥃 Dök.
- 🍸 Bar `GDN_REC` 16 tarif + 3 gizli (`hid`: Pembe Panter, Altın Bal, Beyaz Kaktüs); 👭 ikili / 👯 üçlü (Sangria) grup sohbeti `gdnGroup`.
- 🧪 Deneme (2+2 öz) → gizli tarif `s.found`.
- 🎲 `GDN_EV` olaylar (arı, mantar, tuz, süt, krema, shot) 1–2 saatte bir, 45 dk geçerli; 🌵 cuma içkili kokteyller ×2; 🌞 `GDN_SEASON` mevsim türleri +%50; 👑 haftalık tadım yarışması.
- 🔧 `GDN_UP` Sera / Saksı / Pres / Bar / Fıçı / Meşe / Loca; 🎨 `GDN_DECO` 6 dekor (+%25, seans o mekanda).
- 🏆 Hasat: 4 Altın kız → sıfırla, `s.star` (+%50 öz ve fiyat); tarifler, başarımlar kalır.
- 🏆 12 başarım `GDN_ACH`, oynama süresi `s.play`.

## Açık (fikir)
- Yeni türler Hasat ödülü olarak: 🥭 Mango, 🍒 Vişne, 🥥 Hindistan Cevizi (MS_TYPES + olay + bot kuralları gerekir).
- Seviye başına yeni `flirt` / `rule` cümlesi, Altın varyant fotoğrafı.
- Şehirde görünen bar binası, CarmenNews manşeti.