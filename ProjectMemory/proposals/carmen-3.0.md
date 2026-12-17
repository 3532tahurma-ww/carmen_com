# 🚀 Carmen 3.0 — öneri listesi

> Durum: **kısmen uygulandı (v1151)** → [../systems/c3.md](../systems/c3.md). 2026-11-22.
> ✅ Uygulananlar: 1.1 (dünya saati: gün/mevsim/hava gerçek tarih, saat şehir; sohbet saatleri ayrı kaldı), 1.2, 1.3, 1.4, 1.6 (manşet şeridi) · 2.1 (🌟 Özet sekmesi), 2.3 (zaten vardı: 📤 Paylaş / 📥 içe aktar), 2.4, 2.6 · 7.1 (duman testi headless), 7.3 (vardiya), 7.4 (semt göstergesi), 7.5 (Bugün paneli + kitap) · 9.1, 9.2 (alt bar zaten 4 sekme), 9.3, 9.4 · 10.1, 10.2, 10.3 · 11.1, 11.2 (✓ okundu), 11.3 (⚙️ Bakım ve test grubu) · 14.1 (ilk adım: 3.0 verisi ayrı dosyada; app.js bölünmedi), 14.2, 14.3, 14.6 (karşılama bandı + Carmen 3.0 Kitabı) · α: bot id tekrarları, eksik story'ler.
> ✅ v1152: 3 tekrarlanan başlık ayrıldı, 12.1 dark.css yeniden üretildi.
> ✅ v1153: 3.1 Rehber, 3.2 (kesinti + sade sohbete özel), 3.3, 3.8 · 5.2 (📍 şu an nerede), 5.3, 5.4, 5.6 · 6.1 (🎲 günün olayı + doğrulayıcı listesi), 6.4 (basit sahne editörü, dal yok) · 8.1, 8.2.
> ✅ v1155: 1.5 (sohbet + şehir), 2.2 (kapılar + 21 olay), 2.5, ana sayfa önerisi 5 (saate göre), §4: 4.1 (🩺 Bot sağlığı + sayaç), 4.4, 4.6. §4'ten yapılmayan: 4.2, 4.3, 4.5, 4.7 (gerekçe systems/c3.md).
> ⏳ Kalan: 3.4–3.7, 5.1, 5.5, 6.2, 6.3, 6.5–6.8, 7.2, 7.6, 7.7, 8.3–8.7, 10.4, 14.4, 14.5, EN eksikleri (104 açıklama + 146 anlatım), §4, 12.2–12.4, 13, 15. Her madde: kısa açıklama + önerilen kod adı / kapı / alan.
> Öncelik etiketleri: 🟥 temel (3.0 için şart) · 🟧 güçlü katkı · 🟨 güzel olur.
> Tüm karakterler yetişkin; rıza / güvenli kelime / sınır mekanikleri her yeni sistemde korunur.

---

## 0. 3.0'ın ana fikri

2.x boyunca **içerik** çok büyüdü (1552 olay, 264+ sahne, 30+ site, canlı şehir). 3.0'ın teması **bağlamak ve derinleştirmek**:

1. 🧵 **Tek zaman çizgisi** — şehir, siteler, sohbet ve yaşayan karakter aynı saatte, aynı takvimde yaşasın.
2. 🧠 **Karakter belleğinin her yere taşınması** — anılar defteri, izler, gündem, ilişkiler sadece sohbette değil şehirde, sitelerde, kitaplarda görünsün.
3. 🎯 **Hedef ve ilerleme** — "ne yapsam?" sorusuna her ekranda bir cevap (görevler, sezonlar, ilişki yayları).
4. 🧹 **Sağlamlaştırma** — status.md'deki "NOT browser-tested" yığınını eritmek, performans ve kayıt güvenliği.

---

## 1. 🧵 Zaman, takvim ve dünya durumu (yeni çekirdek)

| # | Öneri | Not |
|---|---|---|
| 1.1 🟥 | **Dünya saati `World.now`** — şehir `ccClock`, sohbet `thMin`, uyku `sleepBlock`, `hours` kapıları tek kaynaktan okusun. | Şu an saatler ayrı ayrı tutuluyor; `tickGet` memosuyla uyumlu tek getter. |
| 1.2 🟥 | **Takvim `u.cal`** — gün sayacı, hafta günü, ay; 📅 özel günler (Tur 19 `days`/`month`, 🎂 `c.bday`) buraya bağlanır. | Ana sayfada "Bugün" şeridi: doğum günleri, planlar, randevular. |
| 1.3 🟧 | **⛅ Hava `th.wx` / `World.wx`** (Tur 21) — günlük hava rolü; şehirde yağmur/kar efekti, sohbette `weather` kapısı, plaj kalabalığı havaya göre. | `Effects.auto` + `Themes.hours` zaten var, sadece veri kaynağı lazım. |
| 1.4 🟧 | **Mevsimler** — kıyafet havuzları (`ccWear`), plaj/havuz olaylarının görünürlüğü, Booble doodle'ları mevsime göre. | |
| 1.5 🟨 | **⏩ Gün atla / uyu** — hamilelik zaman atlamasının genel hali: "Sabaha geç", "Hafta sonuna geç"; geçen sürede olanların özet kartı. | `lfPlan`ların sonuçları bu özetten düşer. |
| 1.6 🟨 | **📰 Dünya olayları** — CarmenNews haberleri gerçek oyun durumundan üretilsin (konser bu akşam şehirde, sitede indirim, bir karakter taşındı). | `HOME_NEWS` statik → `newsGen()` dinamik + statik karışık. |

---

## 2. 👩 Karakter oluşturma ve profil

| # | Öneri | Not |
|---|---|---|
| 2.1 🟥 | **Profil 2.0 tek sayfa** — kart / 🧠 Hafıza / 👭 İlişkileri / 💜 izler / 💎 oyuncaklar / 📅 planlar sekmeleri edit-mode dışında da okunabilir "özet" moduyla. | Şu an Günlük/Hafıza/Kelimeler edit-mode only (v1096). |
| 2.2 🟧 | **🎨 Ten + 🌍 köken kapıları** (Tur 30–31) — `skinBlock`, `originBlock`, `ORIGIN_SAY`; memleket olayları (proposals/memleket-olaylari.md) bunun üstüne. | Stereotip yok ilkesi korunur. |
| 2.3 🟧 | **🧬 Karakter şablonları paylaşımı** — karakteri tek JSON/QR koduna çevir, içe aktar. Fotoğraflar mod/galeri referansıyla, base64 değil. | Kayıt boyutu sorununu da azaltır. |
| 2.4 🟧 | **🎂 Yaş + yaşam evresi** — `AGE_R` ile yazılan yaş arasındaki uyumsuzluğu düzelt (status v1070 açık); doğum günü geçince yaş artsın. | 1.2 takvime bağlı. |
| 2.5 🟨 | **🪞 Görünüm değişim geçmişi** — gündem değişimleri (`L.chg`, saç, implant) bir zaman çizgisinde "önce / sonra" fotoğraf kartlarıyla. | `lfChgPhoto` verisi zaten var. |
| 2.6 🟨 | **🎲 "Sürpriz karakter" günlük** — her gün sitelerde/şehirde 1 öne çıkan rastgele karakter (Gecenin kızı'nın genişletilmişi). | |

---

## 3. 💬 Sohbet

| # | Öneri | Not |
|---|---|---|
| 3.1 🟥 | **Sohbet listesi geri dönüşü (yeni biçimde)** — ana Mesajlar sekmesi kalktı (v1127); yerine **📇 Rehber**: tanıdığın herkes, son görüşme, ilişki seviyesi, "ara / mesaj at / buluş". | `#/messages` sayfası hâlâ var, linksiz — buna dönüştür. Şehir grupları (`gsrc:'city'`) da burada listelenir. |
| 3.2 🟥 | **Sohbet başına ayarlar** — Sade mesajlar, kesintiler, tahmin modu, bot sıklığı gibi toggle'lar global değil sohbet bazında (`th.opt`). | Status v1123 açık maddesi. |
| 3.3 🟧 | **🧵 Sohbet özeti** — uzun sohbetin başına otomatik "önceki bölümde…" kartı (anılar defterinden + son olaylardan). | Performans: eski mesajları katla, özet + "tümünü göster". |
| 3.4 🟧 | **🎙️ Sesli not / 📞 arama simülasyonu** — metin tabanlı "sesli mesaj" balonu (dalga formu + transkript), 📞 `th.onCall` (Tur 22) arama ekranı. | Ses dosyası yok, Web Audio ile dalga efekti. |
| 3.5 🟧 | **↩️ Yanıtla / tepki / sabitle** — mesaja emoji tepki, alıntılayarak cevap, önemli mesajı sabitle; bot tepkilere de cevap verebilir. | |
| 3.6 🟨 | **📸 Metin fotoğrafı grup/duo/koca sohbetlerinde** — `phTurn` şu an sadece tekli sohbette. | |
| 3.7 🟨 | **💞 Hitap karşılığı duo/koca/grup versiyonu** (`petReply`, v1122 açık). | |
| 3.8 🟨 | **⌨️ Yazıyor… gerçekçiliği** — kişiliğe göre yazma hızı, "yazıp sildi" göstergesi, geç cevap (meşgul/uykuda). | `charStam` / `lfMood` ile bağlanır. |

---

## 4. 🤖 Bot ve kural motoru

| # | Öneri | Not |
|---|---|---|
| 4.1 🟥 | **Kural sağlık raporu** — `#/deneyler` içinde: hiç tetiklenmeyen kurallar, birbirini gölgeleyen kurallar, aynı cevabı veren kopyalar, EN'i olmayan satırlar. | 7196 kural; temizlik için şart. |
| 4.2 🟥 | **Kural dosyası bölme** — `bot-rules.js` (~2 MB) konu bazında parçalara (`bot-rules-ev.js`, `-q.js`, `-st.js`…) ve tembel yükleme. | İlk açılış hızına doğrudan etki. `backupNN` dosyalarını arşivle (silmeden önce sor). |
| 4.3 🟧 | **Bağlam penceresi** — son 3 mesajı değil, son konu / son olay / son soruyu ağırlıklandıran "niyet yığını" `th.intent`. | Fallback (`Bot.near`) oranını düşürür. |
| 4.4 🟧 | **Ruh hâline göre cevap tonu** — `lfMood` / `VOTE_TONE` mantığı tüm kurallara: aynı kuralın `_mutlu` / `_kirgin` / `_yorgun` varyantları (`_small`/`_big` gibi). | |
| 4.5 🟧 | **EN bot katmanı** — `bot-en.js` genişletilip en çok tetiklenen 500 kuralın İngilizcesi. | Şu an çoğu bot satırı TR only. |
| 4.6 🟨 | **Öğrenen kısayollar** — kullanıcının sık yazdığı ifadeleri ⚡ Kısayollar'a öneri olarak ekle (`quickSuggest` + kullanım sayacı). | |
| 4.7 🟨 | **Kural editöründe "canlı önizleme"** — yazılan kuralın hangi örnek mesajlarda kazanacağını anında göster (`Bot.best` stub ile). | |

---

## 5. 🌱 Yaşayan karakter (life.js) genişlemesi

| # | Öneri | Not |
|---|---|---|
| 5.1 🟥 | **Gündem → dünya** — gündem kararları şehirde ve sitelerde görünsün: saç değişti → şehirde yeni görünüm, iş değişti → CarmenJobs profili, taşındı → şehirde yeni ev. | |
| 5.2 🟧 | **🗓️ Karakterin kendi günü** — her karakterin basit rutini (iş / spor / evde / dışarıda) → şehirde onu doğru yerde bul, sohbette "şu an spordayım". | `liveOf` + 1.1 dünya saati. |
| 5.3 🟧 | **👥 Karakterler arası ilişki ağı** — `c.knows` sadece arkadaşlık değil: rakip, eski sevgili, ev arkadaşı, akraba. Ağ görselleştirmesi (`#/ag`). | Kıskançlık ve söylenti sistemleri bu ağdan beslenir. |
| 5.4 🟧 | **💔 İlişki yayları** — tanışma → flört → ilişki → kriz → barışma / ayrılık; her aşamada özel olay havuzu ve kitap kaydı. | `lfGrow` + `EVOLVE` üstüne. |
| 5.5 🟨 | **Gündem duo/koca/grup tepkileri** (v1108, v1120 açık). | |
| 5.6 🟨 | **Hayaller & hedefler** — karakterin kendi uzun vadeli hedefi (tatil, terfi, ev, bebek); kullanıcı yardım edebilir ya da engel olabilir. | |

---

## 6. 🔥 Olaylar (Monia) ve sahneler

| # | Öneri | Not |
|---|---|---|
| 6.1 🟥 | **Kullanılmayan ~680 olay için kampanya** — Cumming finishes, Squeeze, lesbian foreplay, Cool Down, Office: her birine en az 1 sahne / bölüm / site ilanı bağla. | status v1059 notu. |
| 6.2 🟥 | **Sayaçların tamamlanması** — `th.tears` / `th.moan` (v1096), `th.red`, `th.stain` (lezbiyen), `c.sleepRules` (v1056): açık kalan durum değişkenlerini bitir. | Yeni içerik yerine yarım sistemleri kapat. |
| 6.3 🟧 | **`wear` kapılarının tamamlanması** — lateks / gözlük / külotlu çorap / sütyen / mayo / tayt için `clothes.js` öğeleri (v1069, v1073 açık). | |
| 6.4 🟧 | **🎬 Sahne editörü (Faz 2)** — alt-olay-sistemi.md Faz 2: kullanıcı kendi sahnesini sürükle-bırak ile kursun, `branch` dalları (Faz 4). | |
| 6.5 🟧 | **📖 Bölümler → sezonlar** — `EP_TIERS` üstüne "Sezon 1: Taşınma", "Sezon 2: İş yeri" gibi hikâye sezonları; bölüm sonu cliffhanger kartı. | |
| 6.6 🟧 | **Açık proposal'ların sıralı paketlenmesi** — seks-olaylari.md (Living Room, Morning & Night, Mood), seks-olaylari-2.md (Travel, Fitting Room, Blackout, Wedding Night), Tur 21–28 fikirleri: 3.0 boyunca dalga dalga. | Her dalga kendi `story` + me-lines + bot kuralı + kitap bölümüyle (MEMORY kuralı). |
| 6.7 🟨 | **🎲 Olay sonucu çeşitliliği** — `outcomes` (Tur 21 güreş) mekanizmasını genelleştir: her olayın %10 sürpriz sonucu. | `#/sonuc` lab zaten var. |
| 6.8 🟨 | **⭐ Olay favori koleksiyonları** — `MO().pins` → isimli listeler ("Hafta sonu", "Romantik"); paylaşılabilir. | |

---

## 7. 🏙️ CarmenCity

| # | Öneri | Not |
|---|---|---|
| 7.1 🟥 | **Şehir doğrulama turu** — v1130–1144 değişiklikleri tarayıcıda hiç denenmedi: kavşaklarda bina/yol çakışması, 150 araba + 520 yaya FPS, telefonda dokunma. | Önce bunu yap, sonra yeni özellik. |
| 7.2 🟧 | **🏢 Girilebilir mekan ağı** — kafe, spor salonu, kulüp, kütüphane, klinik iç mekanları (`IN`) → oradaki olay kategorisine doğrudan bağlanır (`spor`, `bar`, `kitap`, `tedavi`). | Şehir = olay seçicinin görsel hali. |
| 7.3 🟧 | **💼 İş / para döngüsü** — `GIGS` + CarmenJobs: şehirde vardiyaya git, kazan, CarmenShop / hediye / taksi / araba yakıtı harca. | Hafif ekonomi, cezalandırıcı değil. |
| 7.4 🟧 | **🗺️ Mahalleler** — haritayı 4–5 semte böl (sahil, merkez, üniversite, sanayi, villa); her semtin kalabalığı, kıyafet tarzı, laf havuzu. | `CONV_Z` bölge baloncuklarının genişletilmişi. |
| 7.5 🟨 | **🎪 Şehir etkinlikleri takvimi** — konser, panayır (lunapark), gece pazarı; 1.2 takvimden; Tur 21 konser/müze/akvaryum. | |
| 7.6 🟨 | **📸 Fotoğraf modu** — şehirde anı yakala → karakterin anılar defterine + Gram paylaşımı. | |
| 7.7 🟨 | **🚇 Toplu taşıma** — otobüs/metro duraklarında rastgele tanışmalar (araba içi sohbetin yaya versiyonu). | |

---

## 8. 🌐 Siteler (sahte internet)

| # | Öneri | Not |
|---|---|---|
| 8.1 🟥 | **Siteler arası kimlik** — bir karakterin Fans, Gram, Bumble, Carmen.com hesapları aynı kişi olduğunu bilsin: "Bu kızı Gram'da da takip ediyorsun" rozeti, ortak geçmiş. | |
| 8.2 🟧 | **🔔 Bildirim merkezi** — tüm sitelerden beğeni, mesaj, eşleşme, canlı yayın başladı bildirimleri tek çekmecede; ana sayfa zil ikonu. | `notify()` toastlarının kalıcı hali. |
| 8.3 🟧 | **📱 Gram / Fans paylaşımı senden** — kullanıcı da gönderi paylaşsın (metin fotoğraf kartı), karakterler yorum yapsın. | `phCard` kullanılabilir. |
| 8.4 🟧 | **🍿 CarmenFlix genişleme** — 3 film → seri formatı; filmden "bu sahneyi oyna" → sahne / bölüm. | |
| 8.5 🟨 | **📖 CarmenMag okur mektupları** — derginin son sayfası oyuncunun kendi anılarından üretilen "okur itirafı". | |
| 8.6 🟨 | **🔍 Booble arama geçmişi ve "sizin için"** — son ziyaret edilen site/karakter/olaylara göre öneri sonuçları. | |
| 8.7 🟨 | **Site mesaj kaplamaları eksikleri** — CarmenParty / City / Fiery Passions sohbetleri skin'siz (v1101 açık). | |

---

## 9. 🏠 Ana sayfa ve navigasyon

| # | Öneri | Not |
|---|---|---|
| 9.1 🟥 | **"Şimdi ne yapsam?" paneli** — ana sayfanın tepesinde 3 kişisel öneri: bekleyen plan, cevaplanmamış mesaj, yarım kalan bölüm. | `evnRecPanel` / `nextEvs` mantığı. |
| 9.2 🟧 | **Alt bar sadeleştirme** — Ana sayfa · Şehir · 📇 Rehber · Ben (4 sekme); siteler ana sayfada ızgara. | 3.1 ile birlikte. |
| 9.3 🟧 | **🔎 Global arama** — tek kutu: karakter, olay, sahne, site, kitap bölümü. | `sheetFilter`, `scSearch` birleşir. |
| 9.4 🟨 | **Ana sayfa düzenleyici** — kartları sürükle, gizle, sabitle (kullanıcı başına). | |

---

## 10. 🗺️ Ben, görevler ve ilerleme

| # | Öneri | Not |
|---|---|---|
| 10.1 🟧 | **🏆 Başarımlar** — ilk sahne, 10 farklı mekan, 5 kitap bölümü okundu… Rozet duvarı Ben sayfasında. | `QUESTS` ağacının yanında hafif katman. |
| 10.2 🟧 | **📈 İstatistik sayfası** — en çok konuştuğun karakter, en sevdiğin mekan/olay kategorisi, sohbet saatleri ısı haritası. | Tamamen yerel veriden. |
| 10.3 🟨 | **🎟️ Sezon / haftalık görevler** — 1.2 takvime bağlı dönen görevler ("Bu hafta 3 yeni mekan dene"). | |
| 10.4 🟨 | **🔓 Kilit açma** — bazı tema / sohbet skin / müzik paketleri görev ödülü. | Kısıtlayıcı değil, ek. |

---

## 11. 📚 Kitaplar, rehber ve laboratuvarlar

| # | Öneri | Not |
|---|---|---|
| 11.1 🟧 | **📕 "Benim hikâyem" kitabı** — oyuncunun kendi geçmişinden otomatik üretilen cilt: karakter başına bölüm, anılar, ilk'ler, önemli mesajlar. Dışa aktar (HTML/PDF yazdır). | Anılar defteri + `evTell` şablonları. |
| 11.2 🟧 | **Kitap ciltlerinin yeniden düzeni** — 4 cilt + 70+ olay bölümü çok uzun; konu dizini + "yeni eklenenler" + okundu işaretleri. | |
| 11.3 🟨 | **Lab hub düzeni** — `#/deneyler` kartlarını gruplara ayır (Bot / Olay / Sohbet / Şehir / Site), geliştirici modu toggle'ı arkasına al. | |

---

## 12. 🎨 Arayüz, tema, erişilebilirlik

| # | Öneri | Not |
|---|---|---|
| 12.1 🟥 | **dark.css'i güncel tut** — v1082 neon kartlar, v1007 `.lv-*` sonrası yeniden üretilmedi; build'i her CSS değişikliğinin checklist'ine ekle. | |
| 12.2 🟧 | **Tasarım token'ları** — sitelerin app.js içindeki inline CSS'lerini (`SP_CSS`, `EVN_CSS`, `CSK_CSS`…) ortak değişkenlere bağla; sabit `#0089c4` / `#c2185b` (~60 adet) temizliği. | Tema/dark/FR uyumsuzluklarının kökü. |
| 12.3 🟧 | **Yazı boyutu + yüksek kontrast + hareket azalt** — `prefers-reduced-motion` ile şehir/efekt animasyonlarını kıs. | |
| 12.4 🟨 | **Gizlilik modu** — tek dokunuşla "nötr ekran" (uygulama ikonu / başlık / önizleme nötr), PIN kilidi. | Yetişkin içerik uygulaması için önemli. |

---

## 13. 🌍 Dil (i18n)

| # | Öneri | Not |
|---|---|---|
| 13.1 🟧 | **EN kapsam raporu** — sayfa sayfa "çevrilmemiş metin" sayacı (`#/deneyler`), en çok görünen eksiklerden başla. | `memFx`, ödül satırları, `{}` dolguları, SCENE_SAY, toySheet… |
| 13.2 🟧 | **Dolgu değerlerinin çevirisi** — 85D, sarı, mekan adları gibi `{}` değerleri için küçük değer sözlüğü (`I18N_VAL`). | Birçok status maddesinde tekrar eden sorun. |
| 13.3 🟨 | **Türkçe-only algılama** (plan, şaka, oy) için EN anahtar kelime listeleri. | |

---

## 14. ⚙️ Teknik temel

| # | Öneri | Not |
|---|---|---|
| 14.1 🟥 | **app.js bölme** — ~1.7 MB tek IIFE → `js/screens/*.js` (chat, city-ui, sites, books, labs…) ortak `Stories` namespace üstünden. Build adımı yok kuralı korunur; `index.html` sırayla yükler. | Her şeyin bakım maliyetini düşürür. Aşamalı: önce en bağımsız bloklar (kitaplar, lablar). |
| 14.2 🟥 | **Otomatik duman testi** — `tools/smoke.html` (veya headless Edge script): tüm route'ları gez, `#bootErr` / runtime hatası topla, rapor yaz. | Status'taki "NOT browser-tested" maddelerinin çoğunu tek seferde kapatır. |
| 14.3 🟥 | **Veri doğrulayıcı** — tek script: system.js olay id/başlık tekrarları, `after` / sahne / bölüm referansları, `story` eksikleri, me-line ve bot kuralı eksikleri, EN anahtarları. | Şu an her dalgada elle yapılıyor. |
| 14.4 🟧 | **Kayıt güvenliği** — kota dolu yolu, otomatik yedek (son 3 kayıt), base64 fotoğrafları IndexedDB'ye taşıma. | v1090 split save açık maddeleri. |
| 14.5 🟧 | **Tembel veri yükleme** — kitap / dergi / flix / sahne verileri ilk açılışta değil, ilgili route'a girince. | `sw.js` cache listesi buna göre gruplanır. |
| 14.6 🟨 | **Sürüm notları ekranı** — `sw.js` VERSION değişince "Yenilikler" sayfası (changelog.md'den kısa liste). | |

---

## 15. ✨ Yeni sistem / mekanik fikirleri

| # | Fikir | Özet |
|---|---|---|
| 15.1 🟧 | **🧭 Hikâye yönetmeni (`Director`)** | Arka planda tempo takibi: uzun süre aynı türde olay → çeşitlendirme önerisi; sakin dönemden sonra bir kesinti/sürpriz; sohbet tıkanınca kanca. Mevcut `ideaOffer`, `idleHint`, `DUO_HOOK` tek beyinde toplanır. |
| 15.2 🟧 | **🤝 Güven / sınır haritası `c.limits`** (Tur 28) | Her karakterin evet / belki / hayır listesi; sohbette konuşularak değişir; olay seçicide renkli işaret. Rıza mekaniklerini (ikna, güvenli kelime, izin kapıları) tek veri yapısında birleştirir. |
| 15.3 🟧 | **💌 Mektup / not sistemi** | Karakter yokken bırakılan notlar, hediye kartları, sabah notu; şehirde evin kapısında, sohbette kart. |
| 15.4 🟧 | **🎁 Hediye ekonomisi `c.gifts`** (Tur 22) | CarmenShop / Amor hediyeleri karakterde kalsın, giyilsin, sohbette anılsın; beğeni listesi `World.LIKES` ile eşleşme bonusu. |
| 15.5 🟨 | **🏡 Ortak ev / taşınma** | İlişki yayının ileri aşaması: birlikte taşın, ev düzeni (oda seçimi → mekan olayları), ev arkadaşı rolleri (Tur 21). |
| 15.6 🟨 | **✈️ Seyahat modu** | Şehir dışına çık: farklı harita teması (sahil kasabası, dağ evi, yurtdışı), Travel olayları (seks-olaylari-2), memleket ziyareti (köken bağlantısı). |
| 15.7 🟨 | **🎭 Rol-yapma oturumları** | `RP_ROLES` için başlangıç kartı (senaryo, roller, kurallar, süre) + oturum sonu özeti; sitedeki ilanlarla aynı veri. |
| 15.8 🟨 | **🗳️ Kullanıcı seçimli dallanan bölümler** | Bölüm içinde 2–3 seçenekli karar noktaları; seçim hafızaya yazılır, sonraki bölümler değişir (sahne `branch` Faz 4). |
| 15.9 🟨 | **📻 Ortam müziği bağlamı** | `Music` Web Audio motoru mekana / saate / ruh hâline göre tema değiştirsin (kulüp, sahil, gece, romantik). |
| 15.10 🟨 | **👻 Kıskançlık & söylenti ağı** | 5.3 ilişki ağı üstünde söylentiler yayılsın; bir karakter diğerinden "duyduğunu" söylesin; Şüphe (`p:suphe`) genel sistem olsun. |

---

## 16. 🧹 Borç listesi (status.md'den toplananlar)

3.0 öncesi kapatılması önerilen, tekrar eden açık maddeler:

- Tarayıcıda hiç denenmemiş sistemler: şehir v1130–1144, Sade mesajlar, pet-name, gündem oyları, site skin'leri, Fans video oynatıcı, durum kartları sıklığı → **14.2 duman testi + elle tur**.
- `#/messages` linksiz sayfa, şehir grupları listesi yok → **3.1 Rehber**.
- Yarım durum değişkenleri: `th.tears`, `th.moan`, `th.red`, `th.stain`, `c.sleepRules`, `th.docBy`, `c.rx` → **6.2**.
- Eksik `wear` öğeleri → **6.3**.
- dark.css güncel değil → **12.1**.
- EN: `memFx`, `{}` dolguları, SCENE_SAY, bot satırları → **13.1–13.2**.
- 109 eski `story`'nin EN anahtarı kontrol edilmedi → **14.3 doğrulayıcı**.

---

## 17. 🗓️ Önerilen yol haritası

| Aşama | İçerik | Hedef |
|---|---|---|
| **3.0-α Sağlamlaştırma** | 14.2, 14.3, 7.1, 12.1, 16 borç listesi | Bilinen hata ve test borcu sıfıra yakın |
| **3.0-β Çekirdek** | 1.1, 1.2, 3.1, 9.1, 9.2, 2.1, 14.1 (ilk bölme) | Tek zaman çizgisi + yeni navigasyon |
| **3.0 Bağlantı** | 5.1, 5.2, 8.1, 8.2, 7.2, 15.1, 15.2 | Karakter her yerde aynı kişi |
| **3.1+ İçerik dalgaları** | 6.1, 6.5, 6.6, 7.3–7.5, 15.3–15.10 | Sezonlar ve yeni mekanikler |
