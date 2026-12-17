# 🫦 Fans Ajansı (CarmenStation idle clicker)

CarmenFans kızlarıyla (`cmAll`) idle clicker. Sayfa: `#/station/ajans/oyna` (detay `#/station/ajans`). Alt bar: 💗 Dokun / 🏭 Ekip / 🔓 İçerik / 👩 Kadro / 🎮 Station (`ui.fncTab`).

## Uygulandı (v1193)
- Durum `localStorage['amor-stories:fansclick']` → `{ likes, earned, run, at, gen{<id>: adet}, clk, girls[{c, f, top, gift, dm}], act, gems, taps, gold, viral, play, day, cand, help }`. Bellekte `fncS`, `fncSave()` 1,5 sn gecikmeli yazar (`fncSave(true)` hemen).
- 💗 Dokunuş `fncClick` = (1 + aktif kızın kademesi) × 2^clk + üretim × %1 × clk, × (1 + %10 × 💎). Aktif kız beğeninin 1/5'i kadar takipçi (`fncGain`).
- 🔥 Isı `ui.fncHeat` (+4 / dokunuş, −8 / sn) → 100'de `ui.fncVir` 10 sn dokunuş ×3. ✨ Altın kalp (sn başına 1/90 ihtimal, 8 sn ekranda) → `ui.fncFz` 30 sn üretim ×7.
- 🏭 `FNC_GEN` 7 üretici (maliyet ×1,15 / adet, `FNC_MS` 10/25/50/100 adette ×2); 💅 dokunuş gücü (en çok 10, 50 × 8^sv).
- 🔓 `FNC_TIER` takipçi kademeleri 0 / 1 bin / 10 bin / 100 bin / 1 Mn: fotoğraf = `[photo, ...album][kademe]`, kıyafet anlatımı; ödüller `fncReward` (bir kez, `g.top`): 10 bin → `fnState().subs[rid]` (süresiz), 100 bin → `fnItems` içinden foto seti (yoksa video) `bought`'a, 1 Mn → 💬 özel mesaj (`cmChat` CarmenFans).
- 👩 Kadro: günde 6 aday, en çok 6 kız; işe alma 0 / 5 bin / 100 bin… (×20).
- 📈 Yeni Platform: bu platformda 10 Mn beğeni → +⌊√(run / 1 Mn)⌋ 💎; beğeni, ekip, dokunuş gücü, takipçi sıfırlanır; kadro, `top`, ödüller kalır.
- Çevrimdışı en çok 8 saat (`FNC_CAP`). Sayfa saniyede bir yerinde güncellenir (`upd`, tam çizim yok); kademe atlayınca `gdnRedo()`.
- 🏆 13 başarım `FNC_ACH`; ❔ `fncGuide()` (oyundaki ? ve Oyun Kitabı bölümü).

## Açık (fikir)
- Kıza özel kademe fotoğrafları (şu an albüm sırası), kademe başına kısa video (`fnPlay`).
- Günlük görev / takipçi hedefi, sponsor anlaşmaları (CarmenShop ürünleri).
- Kadroda kızlar arası 👭 ortak çekim (iki aktif kız, grup sohbeti).