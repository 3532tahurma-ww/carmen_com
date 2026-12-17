# 🏺 Kültürlere özgü olaylar (v1194'te uygulandı)

Tarihi kişiler yok; sadece kültürlerin aşk geleneklerinden pozisyon / teknik. Her olayda `note` + `desc` başında işaret:
📜 = kaynakta gerçekten var (etiket `kaynak`), ✨ = esinli kurgu (etiket `esinli`). Hepsi etiket `kültür`.

## Yerler
- system.js: kategori `c:mvculture01x` 🏺 Cultural Positions (`event`, catOrder), pozisyonlar `mvcu01–18`; bitişler Cumming'de `mvcu30–37` (`after` = aynı kültürün pozisyonları)
- app.js: `poz` faz listesi `'cultural positions'`, `LES_NO_CAT`, `EV_TELL_CAT` + `EV_TELL_TAG` (kültür / kaynak / esinli), Olay Kitabı ch. 81 (Daha iyi anlatımlar → 82), `HOME_NEWS` en üst
- bot-rules.js `r_ev_cu_*` (26, `=kültür`), me-lines.js blok (+ `ME_BED_SKIP` Rosewater)
- scenes.js 7 sahne `kukama` / `kutao` / `kubaraj` / `kuedo` / `kuroma` / `kubahce` / `kunil` + SCENE_CATS `kultur` + SCENE_SAY
- EN: i18n-en-events / chat / books / ui2

## Kaynak tablosu
| Olay | İşaret | Kaynak |
|---|---|---|
| Hector's Horse | 📜 | Roma argosu "Hektor'un atı" (kadın üstte), Ovidius; sırtı dönük ayrıntısı yok |
| Ovid's Counsel | 📜 | Ovidius, Ars Amatoria III (poz vücuda göre) |
| Lioness On The Grater | 📜 (tartışmalı) | Aristophanes, Lysistrata; hangi poz olduğu bilinmiyor |
| Chausu, Matsuba-kuzushi | 📜 | Edo shijūhatte (48 pozisyon) |
| Shunga Pose, Kimono Finish | 📜 | shunga baskıları, giyinik sevişme geleneği |
| Splitting The Bamboo, Indrani, Vadavaka | 📜 | Kama Sutra (venudaritaka, indranika, vadavaka) |
| Yab-Yum | 📜 | Tibet tantrik sanatı (Kama Sutra'daki "lotus" başka poz) |
| Nine Shallow One Deep, Jade Essence | 📜 | Çin Taocu metinleri (ritim, öz tutma) |
| Dragon Turn, Tiger Step, Cicada Clings | 📜 | Su Nü Jing dokuz poz |
| Driving The Peg, Pounding On The Spot | 📜 | Nefzâvî, Kokulu Bahçe |
| Chariot | 📜 | Torino Erotik Papirüsü |
| Bahname Lesson | ✨ | bâhnâme nüshaları gerçek, pozlar kurgu |
| Sistrum Rhythm, Kohl Tears | ✨ | sistrum / sürme gerçek, ritüel ve bitiş kurgu |
| Pompeii Fresco | ✨ | freskler gerçek, bitiş kurgu |
| Laurel Finish, Dam Breaks, Rosewater | ✨ | kurgu |

## 💎 Tutulan öz + 🏅 rozetler (v1195)
- Olay alanları: `held` (th.held += n, en fazla 9), `heldFx: 'reset'` (bırakır, 0'lar), `heldMin` kapısı (`pregBlock`: "önce özünü tutmalısın (💎 a/b)"). Jade Essence `held: 1`, Dam Breaks `heldMin: 1` + `heldFx: 'reset'`; bırakınca her tutuş 🔥 Şehvet +5 (en fazla 3, 3'te bildirim). `th.heldMax` sohbetteki en yüksek değer. Sahne aynı olayı iki kez saymadığı için kapı 3 değil 1.
- Rozetler Ben → Özet `meSummary` (sohbetlerin `th.evDone` birleşimi): 🪷 Kama Sutra Ustası (Bamboo + Indrani + Vadavaka), 🐉 Taocu Usta (`heldMax` ≥ 3), 🏺 Dünya Turu (`CU_LAND` 6 kültürün her birinden bir 📜), 📜 Tarihçi (tüm `kaynak` etiketli olaylar).

## 🏺 Tarih dersi (v1196)
- CarmenEvents üst kartı 🏺 Tarih dersi → `#/events/tarih` `renderEventsHistory`: `TARIH` [ikon, kültür, dönem, metin, olay id'leri] 6 kültür; olay kartları `e.note` gösterir, dokununca kategori dersine gider (`ui.evnOpen`); altta `ku*` sahneleri. Kategori ders sayfasında (`renderEventsCat` `ls`) `kültür` etiketli olaylara "🏺 Tarih dersi: note · hepsi" balonu. Duman testi rota listesine eklendi.

## Açık
- Venedik / Floransa / 1920'ler fantezi turu
- Venedik / Floransa / 1920'ler için kanonik kaynak yok; fantezi olayları ayrı tur
