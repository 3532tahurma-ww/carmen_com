# 📜 Hikâye Modu: "Carmen'e Hoş Geldin" (Prolog + Bölüm I v1172, Bölüm II v1177'de uygulandı)

> Durum: Prolog + Bölüm I v1172'de uygulandı (bkz. `systems/story.md`); Bölüm II (yeni karakterler Clara, Viola, Liberta, Alisa) ve sonrası fikir, 2026-11-25. Genshin tarzı görev günlüğü: ⭐ ana görevler (Bölüm → Perde), 🔷 yan görevler, 💞 karakter hikâyeleri, 📅 günlük görevler.
> **Ayrım kuralı:** mevcut `Stories.SCENES` / `Stories.EPISODES` aynen kalır ve kısayollarda, seçicide, CarmenEvents'te görünmeye devam eder. Hikâye modunun sahneleri ve bölümleri **ayrı veridir** ve yalnızca `#/hikaye` içinde oynanır. Kısayol, seçici ve `ideaOffer`'a karışmaz.

## 🧭 Kurgu
**Taréque** (19, erkek, oyuncunun kendisi) **Carmen** şehrine üniversite okumak için gelir. Şehrin nüfusunun büyük kısmı kadın. Bavulla gelir, yurt yerine kiralık küçük bir daireye yerleşir. Oyun **ilk dönemi** (Eylül → Ocak) anlatır: okul, iş, komşuluk, sanat ve şehirdeki yerini bulma.
- Bölümü: **Mimarlık** (Elisa ve Leire ile aynı sınıf). May **Güzel Sanatlar**'dadır, aynı kampüste.
- Ana tema: yalnız gelen birinin şehirde bir "aile" kurması. Her kız onun hayatının başka bir köşesidir: ev, iş, okul, sanat.

## 👥 Karakterler
Sabit karakterlerdir, rastgele üretilmezler. Fotoğrafları `characters/hikaye/<id>/` altında durur. Kendi `traits`'leri bot kurallarıyla uyumludur.

| Karakter | Yaş · Rol | Kişilik | Konuşma tarzı | İlk karşılaşma | Kişisel çatışma |
|---|---|---|---|---|---|
| 🏠 **Marte** | 26 · komşu, gece vardiyalı hemşire | Sıcak, alaycı, anaç ama kendi yalnızlığını saklar; kedisi **Pimiento** | Kısa, takılan cümleler, "çocuk" diye hitap eder | Taşınma günü kutu merdivende devrilir, o yardım eder | Ayrıldığı eski sevgilisi hâlâ arıyor; vardiyalar yüzünden kimseye bağlanamıyor |
| ☕ **Salma** | 31 · İK uzmanı (büyük bir firma) | Disiplinli, keskin zekâlı, hırslı; dışı buz, içi oyuncu | Resmî ve net, sonra beklenmedik espriler | Kafede kahveler karışır, onun CV'sini görür, part-time stajyer görüşmesine çağırır | İş ile özel hayatı karıştırmama kuralı; terfi baskısı |
| 📐 **Elisa** | 20 · bölüm arkadaşı | Mükemmeliyetçi, rekabetçi, gözlüklü, utangaç olduğunu inatla saklar | Doğru Türkçe, emoji kullanmaz, "aslında" ile başlar | İlk derste aynı masaya düşerler, maketini o bozar | Ailesinin beklentisi; Leire'yi kaybetme korkusu |
| 🎉 **Leire** | 20 · bölüm arkadaşı, Elisa'nın en yakını | Dışa dönük, parti kızı, dürtüsel, dedikoducu ama sadık | Hızlı, bol emoji, lakap takar ("Tarek-o") | Oryantasyon partisinde onu dans pistine çeker | Ders kaçırıyor, dönemi kaybetme riski; Elisa'yla gizli kıskançlık |
| 🎨 **May** | 21 · Güzel Sanatlar, resim | Hayalperest, içe dönük, özgür ruhlu, gözlemci | Yavaş, şiirsel, uzun sessizlikler ("…") | Kampüs bahçesinde onu habersiz çizerken yakalanır | Sergi için ilham bulamıyor; kendini göstermekten korkuyor |

**Bölüm II'de gelenler:**

| Karakter | Yaş · Rol | Kişilik | Konuşma tarzı | İlk karşılaşma | Kişisel çatışma |
|---|---|---|---|---|---|
| 📷 **Clara** | 22 · May'in arkadaşı ve ev arkadaşı, Güzel Sanatlar fotoğraf | Korumacı, alaycı, provokatif, dürüst; May'in tam tersi: gürültülü ve cesur | Sert şakalar, "dinle bak" diye başlar; fotoğraf terimleriyle konuşur ("kontrast yok sende") | May'in atölyesine habersiz girer, gömleksiz Taréque'yi görür ve önce fotoğrafını çeker, sonra "kimsin sen?" diye sorar | May'e yıllardır söyleyemediği bir his; Taréque'yi önce rakip görür |
| 🇫🇷 **Viola** | 22 · Fransız Dili ve Edebiyatı, Lyon'dan Erasmus öğrencisi | Romantik, flörtöz, şiirsel, anı yaşayan; kurallara gülüp geçer | Türkçesi aksanlı, cümlelerin ortasına Fransızca kelimeler katar ("mon petit", "voilà") | Taréque seçmeli Fransızca dersine düşer; Viola dersin gönüllü konuşma eşleştiricisidir ve onu kendine ayırır | Erasmus Ocak'ta bitiyor: dönünce her şey biter mi? Bağlanmaktan bu yüzden kaçar |
| 🛋️ **Liberta** | 34 · İç mimar, kendi stüdyosu "Studio Liberta" | Özgür ruhlu, kendinden emin, bohem; mekânı da insanı da dokunarak anlar | Yavaş, kadife bir ses; her şeyi malzemeyle anlatır ("sen meşe gibisin, ham ama sağlam") | Kestane Sokak 14'ün boş çatı katını yeniliyor; matkap sesi yüzünden yukarı çıkan Taréque'yi çizim yardımcısı olarak işe alır | Yeni boşanmış, özgürlüğüne düşkün, kimseye ait olmak istemez. Elisa onu idol olarak görür, Taréque'yi onunla görünce kırılır |
| 🍷 **Alisa** | 30 · Salma'nın üniversiteden en yakın arkadaşı, şarap barı "Vinoteca" sahibi | Oyunbaz, kışkırtıcı, sırdaş, anı yaşar; Salma'nın kurallarını yıkmaya kararlı | Hızlı ve imalı, şarap benzetmeleri ("taze ama gövdeli"), Salma'ya "Buz Kraliçe" der | Fazla mesai gecesinin sabahı Salma'nın evine kahvaltıya gelir, Taréque'yi mutfakta Salma'nın gömleğiyle bulur | Salma'nın eski nişanlısının hikâyesini bilir; arkadaşını korumak ile Taréque'ye duyduğu çekim arasında kalır |

**Yakınlık (1–10)**: Her karakterin kendi seviyesi vardır, Genshin'deki dostluk seviyesi gibi. Seviye arttıkça o karaktere ait yan görevler, sahneler ve sohbet konuları açılır. Mevcut `c.lf` yaşayan karakter sistemi bu kızlara da uygulanabilir.

## ⭐ Ana Hikâye (Archon görevleri gibi)

### Prolog: "Bavul ve Anahtar"
| # | Görev | Adımlar | Açılan |
|---|---|---|---|
| P1 | Yeni Ev | Şehre gel → daireyi bul (şehirde ◆) → kutuları taşı | 🎬 `hk_merdiven` (Marte) |
| P2 | Kafe Karışıklığı | Kafeye git → kahve sırası → Salma'yla konuş | 🎬 `hk_yanliskahve` (Salma) |
| P3 | Oryantasyon | Kampüse git → kayıt → akşam partisi | 🎬 `hk_oryantasyon` (Leire + Elisa) |

### Bölüm I: "Yeni Şehir, Yeni Ben" (Eylül)
| Perde | Görev | Özet | Sahneler |
|---|---|---|---|
| I-1 | İlk Ders | Elisa'yla maket kazası, ikisine ortak proje verilir | `hk_maket` |
| I-2 | Kahve ve CV | Salma'yla staj görüşmesi; ya kabul edilirsin ya "sonra tekrar gel" | `hk_gorusme` |
| I-3 | Duvarın Öbür Yanı | Marte'nin kedisi kaçar, gece birlikte ararsınız | `hk_pimiento`, `hk_balkonsigara` |
| I-4 | Bahçedeki Ressam | May seni çizerken yakalanır, model olmanı ister | `hk_eskiz` |
| I-5 | İlk Cuma | Leire herkesi (Elisa, May) bara toplar; grup sahnesi | `hk_ilkcuma` |

### Bölüm II: "Vize Haftası" (Ekim–Kasım)
Ekim'de dört yeni kadın girer; Kasım'da vize haftası her ilişkiyi sınar. **II-1** açılış görevidir. Sonra üç kol aynı anda açılır, Bölüm I'deki gibi: 🏫 okul (II-2 → II-3 → II-4), 💼 iş (II-5 → II-6), 🏠 ev ve sanat (II-7 → II-8). **II-9** üç kol bitince açılır.

| Perde | Görev | Kiminle | Özet | Sahneler |
|---|---|---|---|---|
| II-1 | Bonjour, Carmen | 🇫🇷 Viola | Seçmeli Fransızca dersi. Viola konuşma eşi olarak seni seçer, kampüs kafesinde ilk "ders" kelimelerden çok dudaklara bakarak geçer | `hk_bonjour`, `hk_kelime` |
| II-2 | Çatı Katı | 🛋️ Liberta | Üst kattaki matkap sesi gece yarısı. Çatı katında tozlu, sıvası yeni bir boşluk ve Liberta; seni çizim yardımcısı olarak işe alır. Elisa ertesi gün öğrenir | `hk_matkap`, `hk_olcu` |
| II-3 | Sabaha Kadar | 📐 Elisa | Elisa'yla vize öncesi gece çalışması; Leire gelmez. Elisa, Liberta'yı sorar, kıskançlığını "aslında" ile saklar | `hk_gececalisma` |
| II-4 | Leire Kayıp | 🎉 Leire | Leire vizeyi kaçırır; onu bulup hocayı ikna etmen gerekir. Viola Fransızca hocasının asistanı çıkar, yardım eder ama bir bedeli var | `hk_leirebul`, `hk_hocaikna` |
| II-5 | Fazla Mesai | ☕ Salma | Firmada kriz, gece ofiste kalırsınız. Salma'nın kuralı ilk kez bozulur | `hk_mesai` |
| II-6 | Kahvaltıda Misafir | 🍷 Alisa | Sabah Salma'nın mutfağında Alisa. Sır ortaya çıkar; Alisa susmak için seni Vinoteca'ya "şarap tadımına" çağırır: bir sınav | `hk_kahvalti`, `hk_tadim` |
| II-7 | Gece Vardiyası | 🏠 Marte | Marte hastanede zor bir gece geçirir, onu sen karşılarsın. Andrés kapıda | `hk_vardiyadonus` |
| II-8 | Karanlık Oda | 🎨 May + 📷 Clara | May'in ilhamı yok; Clara üçünüzü şehirde fotoğraf gezisine çıkarır (sahil, çatı, yağmurlu sokak). Gece kırmızı ışıklı karanlık odada fotoğraflar ve Clara'nın itirafı | `hk_ilhamturu`, `hk_karanlikoda` |
| II-9 | Vize Gecesi | herkes | Vize bitti; Leire, Alisa'nın barında kutlama yapar. İlk kez bütün çevren aynı mekânda: kim kiminle konuşuyor, kim kimi izliyor. Gecenin sonu en yüksek arzudaki kıza göre değişir | `hk_kutlama`, `hk_kutlamasonu_<id>` |

> **Bölüm II sınırı:** arzu en fazla 💞 **Sevişme (5)**'e çıkar. Yeni dört karakter Bölüm II'de en fazla 🔥 **Ön sevişme (4)**'ye ulaşır; ilk sevişmeleri Bölüm III'e kalır.

### Bölüm III: "Sergi Gecesi" (Ocak, dönem finali)
| Perde | Görev | Özet | Sahneler |
|---|---|---|---|
| III-1 | Jüri | Elisa ile ortak projeyi sunarsınız; misafir jüri üyesi **Liberta** | `hk_juri` |
| III-2 | İki Kız, Bir Sır | Elisa ↔ Leire gerginliği patlar, arabulucu sen olursun | `hk_kavga` |
| III-3 | Teklif | Salma kalıcı iş teklif eder ama bir şart koyar; Alisa'nın barında "evet" ya da "hayır" | `hk_teklif` |
| III-4 | Sergi | May'in sergisi; tablolardan biri **sensin**. Fotoğrafları Clara çeker. Tüm karakterler gelir | `hk_sergi` |
| III-4b | Au Revoir | Viola'nın Erasmus'u bitiyor; garda son bir gece, "kal" ya da "git" | `hk_aurevoir` |
| III-5 | Kar Yağarken | Dönem sonu; en yüksek yakınlıktaki kızla final sahnesi (dallanır) | `hk_final_<id>` |

> **Dallanma:** III-5'in finali en yüksek yakınlığa göre değişir. Ayrıca prologdan itibaren verilen 3–4 kritik seçim (bayrak `u.story.flags`) bazı replikleri değiştirir. Hiçbir karakter kalıcı olarak kaybedilmez, Bölüm IV için açık kalır.

## 💞 Karakter Hikâyeleri (Genshin "Story Quest" gibi)
Her kız için yakınlık kapılı, 2 perdelik kişisel bir yay vardır:

| Karakter | Perde 1 (Yakınlık 3) | Perde 2 (Yakınlık 6) |
|---|---|---|
| Marte | **"Çalan Telefon"**: eski sevgili kapıya dayanır | **"İzin Günü"**: tüm gün birlikte; Marte'nin kendi hayalleri |
| Salma | **"Kuralın İstisnası"**: iş dışı bir akşam yemeği | **"Terfi"**: rakibine karşı sunumuna yardım |
| Elisa | **"Ailemle Tanış"**: ailesi şehre gelir, "proje ortağı" rolü | **"Yüz Yüz"**: ilk kez bir dersten kalır, teselli |
| Leire | **"Bir Gece Dersi"**: onu derse çalıştırma meydan okuması | **"Maskeler"**: partinin ardındaki yalnızlık |
| May | **"Atölye"**: kapalı atölyede poz seansı | **"Kayıp Renk"**: annesinden kalan resmi bulmak |
| Clara | **"Negatif"**: eski filmlerinde hep May var; sırrını sana açar | **"Çift Pozlama"**: May'e söylemek için cesaret; üçünüzün geleceği |
| Viola | **"Kayıp Mektuplar"**: Lyon'dan gelen eski bir sevgilinin mektupları | **"Paris'te Bir Gün"**: şehirde onun için küçük bir Paris kurmak (fırın, nehir kenarı, kitapçı) |
| Liberta | **"Boş Ev"**: boşandığı evin eşyalarını birlikte toplamak | **"Model Daire"**: kendi tasarladığı ilk evin anahtarını sana göstermek |
| Alisa | **"Salma'nın Geçmişi"**: eski nişanlının hikâyesini sana anlatır; sadakat sınavı | **"Hasat"**: bağ evinde bağbozumu; Salma ile Alisa arasında seçim ya da ikisi birden |

## 🔷 Yan Görevler (küçük, tekrarlanmayan)
- 🐈 Pimiento'nun mamasını al (Marte), market ◆
- 📄 Salma'nın unuttuğu dosyayı ofise götür
- ☕ Elisa'ya sınav sabahı kahve
- 🎧 Leire'nin kaybolan kulaklığını kulüpte bul
- 🖌️ May için boya malzemesi, sanat mağazası ◆
- 🏙️ Şehri tanı: 5 mekânı ziyaret et (kafe, kütüphane, sahil, kulüp, galeri)
- 💼 İlk maaş: Salma'nın firmasında 3 vardiya
- 🥐 Viola için kampüs fırınından kruvasan; 10 Fransızca kelimeyi doğru söyle
- 📏 Liberta'nın çatı katında ölçü al, 3 çizimi teslim et (çizim yardımcılığı maaşı)
- 🎞️ Clara'nın kaybolan film rulosunu atölyede bul
- 🍷 Alisa'nın barında bir gece garsonluk: 5 masaya doğru şarabı götür

## 📅 Günlük Görevler (her gün 3 tane, havuzdan)
Bir kızla 10 mesaj yaz · birine hediye ver · kampüse git · şehirde 1 karakterle tanış · bir hikâye sahnesini tekrar izle. Ödül olarak küçük para ve **Hikâye Puanı** verilir. Hikâye Puanı ile karakter galerisindeki fotoğraflar ve kostümler açılır.

## 🔥 Erotik Doku
> Hikâye romantik bir dram değil; **gerilim sürekli tırmanır**. Her perdede en az bir erotik an olur: bakış, kaza temas, yarım kalmış bir an ya da tam sahne. İlham mevcut olay kategorilerinden ve sahnelerden alınır, ama hikâye sahneleri **kendi kopyalarını** (`hk_`) kullanır. Mevcut veri yalnızca okunur, değiştirilmez. Tüm karakterler 18+; Taréque 19 yaşında.

### 🌡️ Arzu basamakları (her kız için ayrı, yakınlıktan bağımsız)
`u.story.heat[id]` 0 → 6. Yakınlık *kalbi*, arzu *bedeni* ölçer. İkisi birlikte sahneleri açar.
| Basamak | Ad | Ne olur | Mevcut ilham |
|---|---|---|---|
| 0 | Yabancı | Göz göze, kısa süzme | Şehirde 👀 Süz |
| 1 | Kıvılcım | Kaza temas, imalı laf, kıyafet detayına takılma | 👖 clothed rubbing, 📣 laf/karşılık |
| 2 | Gerilim | Yakın durma, sıkıştırılma, "yanlışlıkla" görülen iç çamaşırı | 🗜️ Squeeze (`duvar`, `uyluk`), 👙 sütyen/külot |
| 3 | Öpücük | Kesilen ilk öpücük (kesinti!), sonra gerçeği | 📱 kesintiler, `RISK_TAG` |
| 4 | Ön sevişme | Soyunma, el, ağız, oyun | 👗 Undress `mvud*`, 🤲 Hand Grab, 👅 yalama |
| 5 | Sevişme | Karakterin tarzına göre tam sahne | ilgili kategori (aşağıda) |
| 6 | Bağ | Alışkanlık, fetiş, risk, "bizim şeyimiz" | 🔗 kombolar, 📔 anılar |

### 💋 Karakterlerin erotik kimliği
| Karakter | Tarzı | Tetikleyicisi | Mekânları | İlham alınan olay / sahneler |
|---|---|---|---|---|
| 🏠 **Marte** | Olgun, yönlendiren, şefkatli; "ben göstereyim" | Yorgunluk, gece, kedinin sahiplenmesi | Merdiven, balkon, çamaşırhane, mutfak, onun yatağı | 🪜🧺🌇 `merdiven` / `camasir` / `balkon` / `gecemutfak`, 💆 masaj (hemşire elleri), 😴 Uykuda (vardiya sonrası), 🤗 Arkadan Sarılma |
| ☕ **Salma** | Kontrollü, dominant, kurallı; güç oyunu | Yasak olması, takım elbise, toplantı arası | Ofis, toplantı odası, asansör, otel | 🏢 `patron` / `toplanti`, 🗜️ masaya sıkıştırma, 🏨 otel, 👠 ayak (masa altı), 🔗 hafif BDSM (kurallar + güvenli kelime) |
| 📐 **Elisa** | Utangaç başlar, keşfettikçe açgözlü; gizli inek | Övülmek, yarışmak, "kimse bilmeyecek" | Kütüphane, atölye, yurt odası, maket masası | 📚 Kütüphane `mvlb*`, 🎓 Okul `okul`, 🪑 kucakta (çalışırken), 👓 gözlük/görünüş, 😭 derin seks (inleme saklamaya çalışır) |
| 🎉 **Leire** | Ateşli, gösterişçi, risk sever; dürtüsel | Alkol, dans, birinin görme ihtimali | Kulüp tuvaleti, bar, çatı, lunapark, taksi | 🍸 Bar / Gece Kulübü, 🍷 Drinks `mvdr*`, 🌃 çatı / 🎡 fair, 🚽 tuvalet, 👯 grup (Elisa ile üçlü ihtimali), 🍑 twerk / `kalcabekle` |
| 🎨 **May** | Yavaş, duyusal, sanatsal; dokunuşu gözlem gibi | Poz vermek, boya, çıplaklık = sanat | Atölye, sahil, yağmurlu sokak, banyo | 💇‍♀️ Saç (dolama), 🖤 fetiş (boya ile vücut), 🌳 doğa / 🌧️ sokak, 🏖️ sahil, 🦶 ayak, 🧘 yavaş seks |
| 📷 **Clara** | Röntgenci ve yönetmen; bakmayı ve baktırmayı sever, kontrolü objektifte tutar | Kamera, kırmızı ışık, "poz ver" komutu, May'in yakınlığı | Karanlık oda, fotoğraf stüdyosu, çatı, May'in atölyesi | 📸 Fans fotoğraf setleri `pset`, 👀 izleme / risk, 🪞 ayna, 👭 duo (May ile, seçimle), 💡 kırmızı ışık atmosferi |
| 🇫🇷 **Viola** | Romantik ve oyunbaz; yavaş öpüşmeler, dilin kendisiyle oyun | Fransızca kelimeler, şarap, yağmur, şiir okumak | Kampüs kafesi, kitapçı, nehir kenarı, onun yurt odası, küvet | 🇫🇷 Français teması, 💋 öpüşme / 👅 yalama, 🍷 Drinks, 📚 kütüphane, 🛁 banyo, 🌧️ sokak |
| 🛋️ **Liberta** | Olgun, kendinden emin, dokunmacı; mekânla bedeni aynı dille anlatır | Malzemeler (kadife, mermer, ipek), boş odalar, "burada kimse yaşamıyor" | Yapım halindeki çatı katı, showroom yatakları, model daire, banyo sergisi | 🪜🏠 Ev Kitabı mekânları, 🛋️ kanepe / 🪑 kucakta, 🗜️ duvara sıkıştırma, 🛁 küvet, 👗 kumaş ile oyun |
| 🍷 **Alisa** | Kışkırtıcı ve oyunbaz; sınar, kıyaslar, sır tutar ya da tutmaz | Yasak (Salma'nın adamı), şarap, rekabet, "bunu ona anlatma" | Vinoteca'nın mahzeni, bar tezgâhı, bağ evi, Salma'nın mutfağı | 🍷 Drinks `mvdr*`, 🍸 bar, 🐍 aldatma / gizli buluşma ilhamı (kendi kopyası), 👭 duo (Salma ile, seçimle), 🍇 tadım oyunları |

### 🎬 Perdelere işlenen erotik anlar
| Perde | Erotik an | Basamak |
|---|---|---|
| P1 Yeni Ev | Marte kutuyu alırken dar merdivende göğsü sırtına yaslanır; "taşıyamıyorsan ben taşırım, çocuk" | 1 |
| P2 Kafe | Salma'nın kahvesi gömleğine dökülür, peçeteyle silmesine izin verir; kartını göğüs cebine koyar | 1 |
| P3 Oryantasyon | Leire dans pistinde kalçasını sana yaslar (`kalcabekle`); Elisa uzaktan izler | 2 |
| I-1 İlk Ders | Maketin üstüne eğilirken Elisa'nın eteği; aynı cetvele aynı anda uzanan eller | 1 |
| I-2 Kahve ve CV | Görüşmede masa altında Salma'nın topuğu bacağına değer, "yanlışlıkla" | 2 |
| I-3 Duvarın Öbür Yanı | Kedi aranırken Marte geceliğiyle balkonda; geri dönüşte merdivende sıkışma, ilk öpücük kesilir (telefon: eski sevgili) | 3 |
| I-4 Bahçedeki Ressam | May "gömleğini çıkarır mısın? Işık için" der; kömür izi parmakları göğsünde | 2 |
| I-5 İlk Cuma | İçki oyunu (`mvdr*`) → Leire tuvalette seni duvara sıkıştırır; Elisa kapıyı çalar | 3 |
| II-1 Bonjour, Carmen | Viola bir kelimeyi dudaklarının şekline bakarak öğretir: "bisou". Doğru söyleyince ödül olarak yanağına, yanlışta dudağına | 2–3 |
| II-2 Çatı Katı | Tozlu çatı katında Liberta ölçü alırken metreyi beline dolar; "kumaş gibi, ölçmeden bilinmez". Sıvası yeni duvara sıkışma, ilk öpücük matkapla kesilir | 2–3 |
| II-3 Sabaha Kadar | Elisa uyuklayıp omzuna düşer, sonra kucağına (🪑); ilk ön sevişme, ses çıkarmamaya çalışır | 4 |
| II-4 Leire Kayıp | Onu sabah evinde, dünkü elbisesiyle bulursun; "bana ders ver" pazarlığı. Viola'nın bedeli: bir akşam onun yurt odasında "telaffuz dersi" | 3–4 |
| II-5 Fazla Mesai | Boş ofis, toplantı masası (`toplanti`), Salma'nın kuralı bozulur: ilk seks, ama "bu olmadı" | 5 |
| II-6 Kahvaltıda Misafir | Sabah Salma'nın gömleğiyle mutfaktasın, Alisa kapıda. Vinoteca'nın mahzeninde gözü bağlı şarap tadımı: Alisa her yudumdan sonra biraz daha yaklaşır. Sınav mı, davet mi? | 3–4 |
| II-7 Gece Vardiyası | Marte bitkin döner; masaj (💆) → küvet → yatağında birlikte uyuma (😴, `sleep: 'ask'` izniyle) | 4–5 |
| II-8 Karanlık Oda | Yağmurda sahil, May ıslak elbisesiyle, Clara fotoğraflıyor. Gece kırmızı ışıkta Clara "poz ver" der; May'in vücuduna boya ile poz (🖤), Clara deklanşöre basmayı unutur | 4–5 |
| II-9 Vize Gecesi | Alisa'nın barında kutlama; bar tezgâhı altında bir el, depoda bir öpücük, taksi paylaşımı. Gece en yüksek arzudaki kızla biter | 4–5 |
| III-1 Jüri | Sunum öncesi Elisa'yla tuvalette gergin, hızlı bir an; jüride bacağın bacağına | 5 |
| III-2 İki Kız, Bir Sır | Sır ortaya çıkar: ikisi de seninle. Kavga → barış → **üçlü ihtimali** (👭 duo, seçimle) | 5–6 |
| III-3 Teklif | Salma'nın şartı: "bu ofiste kimse bilmeyecek"; asansörde kural koyma oyunu (🔗) | 6 |
| III-4 Sergi | May'in tablosu çıplak bir sen; sergi gecesi depoda, tabloların arasında | 6 |
| III-5 Kar Yağarken | Seçilen kızla uzun final sahnesi: tam sevişme + sonrası (🌙 After) + "bizim şeyimiz" ritüeli | 6 |

### 💞 Karakter hikâyelerine eklenen erotik çekirdek
- **Marte, "Çalan Telefon":** eski sevgili kapıdayken içeride, sessiz kalma zorunluluğu (👀 risk). **"İzin Günü":** bütün gün yatakta, sabah olayları + kahvaltı masası.
- **Salma, "Kuralın İstisnası":** restoranda masa altı (👠), otele geçiş. **"Terfi":** sunum provası "her hata = bir ceza" (👋 şaplak, güvenli kelime).
- **Elisa, "Ailemle Tanış":** ailesi yan odadayken. **"Yüz Yüz":** teselli → kontrolü ilk kez onun alması.
- **Leire, "Bir Gece Dersi":** her doğru cevaba bir parça kıyafet (👗 Undress). **"Maskeler":** partisiz, yavaş ve savunmasız bir gece.
- **May, "Atölye":** çıplak poz seansı, ressam ve model rollerinin değişmesi. **"Kayıp Renk":** sahilde gün doğumu, kumda.
- **Clara, "Negatif":** karanlık odada omuz omuza film banyosu, kırmızı ışıkta itiraf. **"Çift Pozlama":** May ile Clara ve sen; tek kare, iki beden, seçimle 👭 üçlü.
- **Viola, "Kayıp Mektuplar":** mektupları yüksek sesle okurken her satırda bir düğme. **"Paris'te Bir Gün":** nehir kenarında yağmur, köpüklü küvet, şarap.
- **Liberta, "Boş Ev":** eşyasız evde, yere serili tek bir halı; geçmişi silme gecesi. **"Model Daire":** henüz kimsenin uyumadığı yatağı "denemek".
- **Alisa, "Salma'nın Geçmişi":** sırrı anlatırken mahzende fazla yakın. **"Hasat":** bağ evinde üzüm ezme, ıslak elbiseler; Salma kapıda: kıskançlık ya da 👭 ikili.

### ⚙️ Erotik mekanikler
- **Kesinti:** basamak 3'e kadar ilk öpücük ve ilk temaslar bir şeyle kesilir (telefon, kapı, arkadaş). Mevcut 📱 kesinti mantığından ilham alınır, ama hikâyeye özel replikler kullanılır.
- **Seçimle tırmanma:** her erotik anda üç seçenek olur: *ileri git* / *oyalan* / *geri çekil*. Geri çekilmek yakınlığı artırır ama arzuyu artırmaz; ileri gitmek tersini yapar. Karakter tarzına göre ağırlıklar değişir: Salma geri çekilmeyi ödüllendirir, Leire cezalandırır.
- **Kıskançlık:** Elisa ↔ Leire ve Marte ↔ May (komşu duvarı ince, sesler duyulur) için 😤 kıskançlık satırları.
- **Sahne içi olay adımı:** hikâye sahnesi bir adımda mevcut bir olayı *başlık olarak* çağırabilir (örn. `{ ev: 'Lap Riding' }`). Olay verisi okunur, değiştirilmez. Bitiş ve koruma (🎈💊) seçimleri mevcut motorla çalışır.
- **İzin kapıları:** uyku, BDSM, grup ve hamilelik gibi konular mevcut izin (`perm`) mantığına uyar. Oyuncu kapatırsa sahne yumuşak alternatife düşer.
- **Hatıralar galerisi:** açılan erotik sahneler 🔒 → 🔥 olarak işaretlenir ve tekrar izlenebilir. Her karakter için 1 "imza" fotoğraf seti açılır.

## 🎬 Hikâye Sahneleri (ayrı veri)
- Mevcut sahne yapısına (`steps`) benzer ama **ayrı tablodadır**: `Stories.STORY.SCENES`, id'leri `hk_` ile başlar.
- Fark: **diyalog + seçim** odaklıdır. Her adımda anlatım (`story`, 3–4 cümle), karakter repliği ve gerekirse 2–3 **seçenek** bulunur. Seçenek yakınlığı veya bayrakları değiştirir.
- Sahne bitince sohbet açılır: o kızla normal sohbet, hikâye bağlamını bilen özel konu satırlarıyla devam eder.
- Tekrar izlenebilir (📖 "Hatıralar"), ama seçimler kalıcıdır.

## 🖥️ Panel `#/hikaye`
> v1173: ayrı panel ve oynatıcı yerine GTA tarzı uygulandı: görev günlüğü Ben → 🗺️ Görevler, görevler şehirde 📜 işaretle başlar, sahneler gerçek sohbette akar, dersler CarmenEvents → 📜 Hikâye (bkz. `systems/story.md`). Aşağıdaki panel fikri eski.
- **Sol:** sekmeler: ⭐ Ana · 💞 Karakter · 🔷 Yan · 📅 Günlük · ✅ Bitenler
- **Sağ:** görev kartı: başlık, veren kızın portresi, anlatım, adımlar (✓/○), ödüller, **Takip et** / **Başla**
- **Üst şerit:** takip edilen görev ("📜 Kutuları taşı 1/3") şehirde, sohbette ve sitelerde görünür
- **Şehir:** hedef binada ◆ işareti; hikâye karakterleri sabit yerlerinde durur (Marte binada, Salma kafede/ofiste, Elisa ve Leire kampüste, May bahçede/atölyede)
- **Karakter sayfası:** portre, yakınlık çubuğu, kişilik kartı, açılan sahneler, hatıralar

## ⚙️ Teknik taslak (uygulanırken)
- `js/data/story.js` → `Stories.STORY = { CHARS, QUESTS, SCENES, DAILY }`
- Durum: `S().user.story = { at, done[], track, aff{marte:…}, flags{}, daily{} }`
- Adım kontrol tipleri: `city` (yer), `chat` (mesaj sayısı), `scene` (hikâye sahnesi), `aff` (yakınlık), `day` (takvim, `worldNow`), `flag`
- Kısayol, seçici, `quickSuggest` ve `ideaOffer` hikâye sahnelerini **görmez**, mevcut sahneler de hikâyeye karışmaz
- İlerleme bildirimi: `c3NotifSheet`. Bölüm bitince 📕 "Benim hikâyem"e sayfa eklenir
- EN çeviri: `i18n-en*.js`

## 🚀 MVP sırası
1. Prolog + Bölüm I (8 görev, ~10 sahne), 5 karakter kartı, yakınlık
2. Panel + takip şeridi
3. Karakter hikâyelerinin ilk perdeleri + yan görevler
4. Bölüm II–III, şehir ◆, günlük görevler, final dallanması
