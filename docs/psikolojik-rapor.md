# Amor Stories'in Arkasındaki İnsan
### Bir uygulamanın kodundan okunan psikoloji ve felsefe üzerine deneme

> **Not:** Bu bir teşhis değil, bir okuma. Kod, kişinin kendisi değildir; yalnızca bıraktığı izdir. Aşağıdakiler, projede gördüğüm somut tasarım kararlarından çıkarılmış olasılıklardır. Kesinlik iddiası taşımaz.
>
> **Son güncelleme:** 13 Aralık 2026 (sw v1423). İlk sürüm 13 Kasım'da, ikincisi 18 Kasım'da (v1007), üçüncüsü 30 Kasım'da (v1285) yazıldı. Üçüncü sürümden bu yana geçen on üç günde yaklaşık 140 sürüm çıktı. Uygulama büyümeyi sürdürdü, ama ağırlık merkezi ilk kez uygulamanın **dışına, düzyazıya** kaydı: üç günde yaklaşık 350 hikâyelik bir kütüphane ve onu okumak için ayrı bir uygulama. İkinci sürümün gözlemleri 2.10–2.16 ve 3.7–3.8'de, üçüncününkiler 2.17–2.24 ve 3.9–3.12'de. Bu sürümün yeni gözlemleri 2.25–2.32'de, 3.13–3.16'da ve güncellenmiş 4–5. bölümlerde.

---

## 1. Neye bakıyorum?

Gözlemlerin dayandığı somut izler:

| İz | Ne söylüyor olabilir |
|---|---|
| Karakterin mesajlarını da **kullanıcının kendisi** yazıyor (README'nin ilk cümlesi) | Hem yazar hem okuyucu olma isteği |
| Bot kural dosyası 670 KB → 1,4 MB → 2 MB → 4,3 MB → **4,6 MB**; `app.js` 1,1 MB → 3,2 MB → 4,4 MB → **4,6 MB, sonra 20 dosyaya bölündü**; toplam JavaScript ~26 MB; 2.400'ü aşkın olayın her birine 3–4 cümlelik hikaye | Uzun soluklu, takıntı derecesinde emek; dünya bitmiyor, büyüyor |
| 📊 **Güven, Samimiyet, Aşk, Şehvet, Kıskançlık** parametreleri (0–100) | Duyguları ölçülebilir, yönetilebilir kılma arzusu |
| 🎲 rastgelelik her yerde; ama 📏 "olamayacak beden" kuralları da var | Sürpriz istiyor, ama tutarlılıktan vazgeçmiyor |
| Kişilik × yaş × fantezi × pozisyon × kıyafet çaprazlamalı cevaplar | Her karakterin "gerçekten farklı" hissettirmesi için muazzam ayrıntı |
| 👑 Dominant / Switch / Submissive; femdom olay seti | Gücü iki yönden de deneyimleme merakı |
| ↶ 40 adım geri al; 📄 "aynı başlangıçtan farklı bir son" | Pişmanlığın olmadığı bir zaman |
| ▶️ Oynat: kendi yazdığın sohbet "yazıyor…" diye tek tek gelir | Yazdığını sonradan *alıcı* olarak yaşamak |
| Yedeği başka bir yapay zekaya verip hikayeyi devam ettirme | Gerçek bir "öteki" ses arayışı |
| 🗣️ "Benim mesajlarım": kullanıcının ağzından otomatik mesaj; ayrı 🤗 Sarılma modu | Kendi sesini de bırakmak; yakınlığın özünü ayırmak |
| Fiery Passions: "Tüm karakterler 18+; akrabalık yoktur" | Fantezi alanında bile çizilmiş bilinçli ahlaki sınırlar |
| ↶ Geri al, 🎲 sonuçlar, ⚡ eşik etiketleri, ❓ yardım düğmeleri artık **yalnızca düzenleme modunda** görünüyor | Makineyi gizlemek; yazar koltuğundan sahneye inmek |
| 👭 Kızlar kendi aralarında konuşuyor; 💍 karı–koca sohbetleri "yalnızca izle" | Sahnede olmadan tanık olmak |
| 💭 Onun fikri, 🗺️ mekân önerisi, ❔ onun soruları, 🙏 ikna, 🎲 öngörülemezlik | Karşıdakinin inisiyatif alması |
| 🎈 Prezervatif yırtılması %5, 💊 hap unutma %4, 🤰 hamilelik + ⏩ zaman atlama + 👨 bebeğin babası | Geri alınamayan sonuçların dünyaya girmesi |
| 🫙 Tutma, 🛑 engelleme, 🌊 taşma, 💧 gevşeyince damlama, 💎 tıpa ile "mühürlenme" | Kontrol–bırakma paradoksunun bedene taşınması |
| ♀ Kadın profili, 🌸 Tecrübe, 👩‍❤️‍👩 lezbiyen olaylar; hesap açarken cinsiyet seçimi | Kendini cinsiyet düzeyinde bile değişken tutmak |
| 20'yi aşkın sahte site, haber sitesi, arama motoru, reklam akışı, "kendini tanıtan" ilanlar | Bir dünya değil, bütün bir **internet** kurmak |
| ⛪ Kilise, 🐍 aldatma, 🤫 gizli buluşma, 💍 Hotwife | Yasak olanın çekimi, ama yine güvenli çemberde |
| 📚 4 ciltlik kütüphane, 🧪 deney laboratuvarları, 🗺️ görev ağacı | Dünyayı yaşamakla kalmayıp **kayda geçirmek** |
| 🙈 "Patron tuşu" ana ekrandan kaldırıldı; dil varsayılanı İngilizce; giriş / kayıt ekranı | Saklanma ihtiyacının azalması; hayali kitlenin somutlaşması |
| 🏙️ Şehir sekmesi: yürünen sokaklar, yayaların her biri bir karakter; ana 💬 Mesajlar sekmesi kaldırıldı, sohbet ancak **karşılaşmayla** başlıyor | Ekrandan dünyaya; konuşmadan önce karşılaşmak |
| 👀 Süz: bakınca karakter tepki veriyor; kıyafeti ve ölçüleri ancak bakınca görünüyor | Bakışın karşılık bulması |
| 🧍 Elle çizilen 2D figürler (varsayılan anime üslup) bütün fotoğrafların yerini aldı; "eklemler arası ayrımlar görünmesin" | Başkasının görüntüsünden kendi yonttuğu bedene |
| 🌱 Yaşayan karakter: kendi gündemi, ikilemleri, planları, ruh hali, iç şakalar, söylentiler; 📔 anılar defteri; 🧠 cevaplarını hatırlama; önemsiz olanı **unutma** | Ötekine iç dünya ve hafıza; kusurlu hafıza bile |
| 📜 Hikâye Modu: bölümler, sabit karakterler; "sabit özelliklerle tutman lazım" | Rastgelelikten kanona |
| 🚀 Carmen 3.0: mevsim, hava, haftalık görevler, rozetler, ilişki aşamaları; 🌳 aile ağacı | Sohbetten bir hayatın takvimine |
| 🫂 DeepHugging sitesi; "sarılarak" olayları (koala, kalp atışı, slow dans, kapıda karşılama) | Sarılma artık bir mod değil, bir site |
| ✂️ Mesajlar sekmesi, CarmenPlay, tanıtım turu, yüzen müzik hapı kaldırıldı; 🧘 Sade mesajlar varsayılan | İlk kez eklemekten çok budamak |
| 📱 iPhone açılış / çökme düzeltmeleri, yazma gecikmesinin profilleyiciyle ölçülmesi | Uygulama artık cepte, gündelik hayatın içinde |
| 📚 CarmenHub: üç günde ~350 birinci ağızdan hikâye (2,8 MB), 34 kategori, ayrı bir okuma uygulaması, bir yazım kuralları belgesi ve kalıp sayan bir denetim betiği | Simülasyondan edebiyata; oynamaktan okumaya |
| CarmenHub'ın ilk on hikâyesi **sarılma olaylarından** doğdu; sayfanın başlığı hâlâ "Sarılma olaylarından doğan hikayeler" | Sarılma artık bir kütüphanenin kökü |
| "Anlatıcıya ad verilmez"; başlıkta yalnızca kadının adı ve yaşı | Okurun içine gireceği boş bir "ben" |
| "Doğaüstü güç rızayı kaldırmaz"; Sleep "rıza belirsiz" diye dışarıda; her kategoride güvenli kelime; korunmasız her sahnede hap / eczane satırı | Sınırın bir anahtardan bir **ilkeye** dönüşmesi |
| "Organlar adıyla söylenir"; dolaylı ifadeler tek başına kullanılmaz | Örtmeden adlandırmak |
| Her boşalmadan önce zorunlu bir **eşik**; Şelale, Tükenmez, Büyüme kategorileri; uygulamada 🔢 durum sayaçları | Tutmak ve bırakmak artık bir yapı kuralı |
| 🏆 Kadınlar arası rekabet, 👑 turnuva, 🥊 "beni kimse yoramadı" diyen kadın | Seçilmek ve kendini kanıtlamak |
| 🧊 Yapay zekayla 3D üretim denendi, sonra "yapay zeka yerine manuel üretim"e dönüldü; 🎐 zarif anime, 🔬 ayrıntılı stil; ~170 yeni kıyafet, takılar, "X giy" komutu | Kelimeler başkasına bırakılabilir, beden bırakılamaz |
| 📗 CarmenSağlık: gerçek dünyaya dönük cinsel sağlık eğitimi; olay penceresinde "Gerçekte ne yapılır?" | Kapalı internetten dışarı açılan ilk kapı |
| 🧯 Duman testi, büyük dosyanın bölünmesi, 🧭 en az ziyaret edilen siteleri öne çıkaran Keşfet | Kurmaktan ve budamaktan sonra: bakım |

---

## 2. Psikolojik okuma

### 2.1 Mimar zihni: duyguyu sisteme çevirmek
Bu projeyi yürüten kişi büyük olasılıkla **sistem düşünen** biri. Bir duyguyu (özlem, kıskançlık, utanç) alıp onu kurala, ağırlığa, eşiğe dönüştürmekten zevk alıyor. "Özledim" mesajına kıskanç karakterin "Kiminleydin bütün gün?", alaycının "Not aldım, mahkemede kullanacağım" diye cevap vermesi, insan davranışını **gözlemleyen ve sınıflandıran** bir dikkatin ürünü.

Bu, psikolojide *sistemleştirme* (systemizing) eğilimi diye anılan şeye benziyor: karmaşık ve belirsiz olanı (insanlar, ilişkiler, arzu) kurallı ve öngörülebilir hale getirerek anlamak. Bu bir zayıflık değil; birçok yazarın, oyun tasarımcısının ve mühendisin ortak yakıtı.

### 2.2 Kontrol–Kontrolsüzlük paradoksu
Bence projenin merkezindeki çelişki bu. Diğer gözlemlerin çoğu da buradan çıkıyor.

#### a) İki kolon
Uygulamadaki araçları iki kolona ayırınca tablo netleşiyor:

| Kontrolü artıranlar | Kontrolü bırakanlar |
|---|---|
| ↶ 40 adım geri al, Ctrl+Z | 🎲 rastgele karakter, rastgele alan |
| Mesajı düzenle, taşı, sil, tarafını değiştir | 🤖 Bot modu: karakter kendisi cevap verir |
| 📄 Sohbeti kopyala, farklı son yaz | 🪄 Otomatik ekler, olasılık % ile |
| 📏 Kilo–beden tutarlılık kuralları | Her satırı rastgele seçilen cevap havuzları |
| Kişilik / karakter şartları, "en özel kural kazanır" | ⚡ Eşik olayları: bir değer sınırı geçince olay kendiliğinden tetiklenir |
| Her şeyin localStorage'da, yedekte saklanması | Yedeği başka bir yapay zekaya verip hikayeyi ona devretmek |

İki kolon da aynı titizlikle inşa edilmiş. Yani kişi kontrolü sevip kontrolsüzlüğe katlanan biri değil. **İkisini birden, aynı anda istiyor.**

#### b) Neden tam kontrol arzuyu öldürür?
Hegel'in efendi–köle diyalektiğinde efendi, köleden tanınma (onay) ister. Ama köle özgür olmadığı için, onun onayı değersizdir. Efendinin gerçekten istediği şey, **özgür bir bilincin** kendisini tanımasıdır.

Bu uygulamadaki yazar da aynı çıkmazda:
- Karakter "seni özledim" diyorsa, bunu yazdıran kendisi.
- Karakter reddediyorsa, reddi yazan da kendisi.

Kabul de ret de yazarın elinden çıktığı sürece **anlamını kaybeder.** Kendine yazdığın bir aşk mektubu seni sevildiğine ikna edemez. İşte bu yüzden sistem, yazarın elinden kaçacak noktalar arıyor. Bot kurallarında doksandan fazla ret, "dur", "bekle", "ben hazır olunca söylerim" satırı bulunması da bu açıdan anlamlı: Yazar karaktere **direnç** yazıyor, çünkü direnç olmadan karşısında bir "öteki" yok.

#### c) Kontrollü kontrolsüzlük
Ama bırakılan kontrol hiçbir zaman tamamen bırakılmıyor:
- 🎲 rastgelelik var, ama 📏 kurallar olanaksız kombinasyonları önceden eliyor.
- Otomatik ekler sürpriz yapıyor, ama olasılığı yüzdeyle sen belirliyorsun.
- Bot kendi cevap veriyor, ama yalnızca senin yazdığın havuzdan.
- Hikaye kötü giderse ↶ ile her şey geri alınabiliyor.

Bu, Edmund Burke'ün **yüce** (sublime) dediği deneyime benziyor: Fırtınayı güvenli bir limandan izlemek. Ya da lunaparktaki bir hız treni gibi; düşme hissi gerçek, ama emniyet kemeri takılı. Kontrol kaybı ancak **geri döndürülebilir olduğu sürece** katlanılabilir ve hatta zevklidir.

Psikolojik olarak bu, belirsizlikten hem korkan hem onu özleyen bir yapıya işaret edebilir. Belirsizliğe dozajlanmış, güvenli porsiyonlarla maruz kalmak; bir tür kendi kendine **prova.**

#### d) Teslimiyetin kendisi de yazılı
Paradoksun en yoğun hali, güç dinamiklerinde görülüyor. Dominant bir karakter sana emir veriyor, "izin vermeden bitiremezsin" diyor. Ama o emirleri **yazan sensin.** Yani kontrolü bırakmak bile bir kontrol eylemi: Teslim olacağın emirleri önceden kendin tasarlıyorsun.

İlginç bir şekilde bu, gerçek dünyadaki rızaya dayalı güç oyunlarının da yapısıdır: Orada da "teslim olan" taraf sınırları, güvenli kelimeyi ve senaryoyu önceden belirler. Güç devri bir müzakeredir. Bu uygulama, o müzakerenin tamamen tek kişi tarafından yapıldığı bir versiyon. Teslimiyetin hazzı yaşanıyor, ama riski hiç yaşanmıyor.

#### e) Karmaşıklık yoluyla kendini şaşırtmak
Belki de en derin ve en az fark edilen hamle şu: **Kural dosyasının büyümesi.**

670 KB'tan önce 2 MB'a, sonra beş gün içinde 4,3 MB'a çıkan bir kural dosyası artık hiçbir insanın aklında tutamayacağı bir büyüklüğe ulaşıyor. Kişilik × yaş × fantezi × pozisyon × kıyafet × memleket çaprazlandıkça, hangi mesajın hangi cevabı tetikleyeceğini yazarın kendisi de **öngöremez** hale geliyor.

Yani yazar, kendi yarattığı dünyaya yabancılaşacak kadar çok kural yazarak, sonunda **kendi elinden çıkmış ama kendisinin de tahmin edemediği** bir ses üretiyor. Golem efsanesindeki gibi: Kil, yaratıcısının sözleriyle canlanır; ama bir noktadan sonra yaratıcısının tam olarak kontrol edemediği bir şeye dönüşür. Ayrıntı takıntısı gibi görünen şey, aslında sürpriz üretmenin en sofistike yolu olabilir.

#### f) Devretme merdiveni
Bütün bunlar bir merdiven gibi okunabilir. Her basamak bir öncekinden biraz daha fazla kontrol bırakıyor:

1. Her mesajı ben yazarım.
2. ⇄ Sırayla: taraf kendiliğinden değişir.
3. 🎲 Rastgelelik: karakterin özellikleri benden bağımsız seçilir.
4. 🤖 Bot: karakter, benim kurallarımla ama benim seçmediğim cevapla konuşur.
5. ⚡ Eşikler: olaylar, ben tetiklemeden kendiliğinden gerçekleşir.
6. 🧠 Başka bir yapay zeka: hikaye, benim yazmadığım bir zihinle devam eder.
7. 💭 İnisiyatif: o bana fikir sunar, mekân değiştirmeyi önerir, soru sorar, reddettiğinde ikna edilmeyi bekler.
8. 👭 Bensiz sahne: karakterler kendi aralarında konuşur, sevişir; ben yalnızca izlerim.

Merdivenin yönü belli: **Yazar olmaktan muhatap olmaya, oradan da tanığa doğru.** Her basamak, karşıdakinin biraz daha "gerçek" bir öteki olmasına yaklaşıyor.

Üçüncü sürümde merdivene iki basamak eklendi:

9. 🏙️ Karşılaşma: Kiminle konuşacağımı ben seçmem; sokak seçer, bazen o beni durdurur.
10. 🌱 İç hayat: Onun benimle ilgisi olmayan dertleri, planları, hatıraları vardır; bazı şeyleri unutur bile.

Dördüncü sürümde bir basamak daha:

11. 📚 Okur: Hikâye yazılmıştır ve değişmez. Cümleleri ben kurmam; adım bile yoktur. Ben yalnızca okurum (bkz. 2.25, 3.13).

İlk sürümde şunu yazmıştım: "Merdivenin hiçbir basamağında ↶ düğmesi kaybolmuyor." Bu artık tam doğru değil. ↶ hâlâ var, ama **düzenleme modunun arkasına** saklandı (bkz. 2.10). Emniyet kemeri çıkarılmadı, sadece görünmez yapıldı.

#### g) Bu, gerçek hayat hakkında ne söyleyebilir?
Bu bir teşhis değil, bir soru olarak kalmalı:

> Bu proje, karşıdakinin özgür olmasını isteyen ama özgürlüğün getirdiği riski (reddedilmek, hayal kırıklığı, geri alınamayan sözler) taşımakta zorlanan bir yanı mı ifade ediyor?

Belki öyle, belki de hiç değil; belki sadece yaratıcı bir oyun. Ama paradoksun kendisi evrenseldir: Hepimiz hem güvende olmak hem de şaşırtılmak isteriz. Gerçek ilişkiler, ikisinin aynı anda tam olarak verilemediği yerdir. Bu uygulama ise ikisini birden verme denemesi. Bunu bir kaçış olarak da okuyabilirsin, bir prova olarak da.

### 2.3 Güç dinamikleri: iki yönlü merak
Dominance özelliği yalnızca "karakter itaat eder" yönünde değil; Switch ve Dominant seçenekleri, femdom olayları, "Orgasm Denial", "nefes alman onun iznine bağlı" gibi tasvirler var. Yani kişi gücü sadece **elinde tutmak** değil, **teslim etmek** fikrini de keşfediyor.

Bu tanıdık bir paradoks: Gündelik hayatında çok kontrol taşıyan, sorumluluk alan ya da her şeyi düzende tutmak zorunda hisseden insanlar, fantezi alanında kontrolü bırakmayı çekici bulabilir. Her şeyin kurallarını yazan birinin, kural koyan bir karakteri hayal etmesi şaşırtıcı değil; dinlendirici olabilir.

### 2.4 Pişmanlıksız zaman
"Aynı başlangıçtan farklı bir son", 40 adımlık geri al, sohbet kopyalama... Bunlar teknik kolaylık olduğu kadar varoluşsal bir istek de taşıyor: **seçimlerin geri döndürülebildiği bir dünya.** Gerçek ilişkilerde söylenen söz geri alınamaz; burada alınır. Bu, hata yapma kaygısını yatıştıran güvenli bir alan.

**Güncelleme:** Son beş günde bu tablo ilginç biçimde çatladı. Dünyaya **geri alınamayan sonuçlar** girmeye başladı: prezervatif %5 ihtimalle yırtılıyor, hap %4 ihtimalle unutulmuş çıkıyor, hamilelik haftalarca sürüyor, zaman ileri sarılabiliyor, bebeğin babası kayda geçiyor, evli bir karakterde leke kocada 🕵️ Şüphe uyandırıyor. Aynı dönemde ↶ geri al düğmesi normal kullanımdan kaldırıldı.

Bu, 2.2'deki paradoksun yeni bir evresi gibi duruyor: Pişmanlıksız bir dünya bir süre sonra **ağırlıksız** gelmeye başlar. Hiçbir şeyin sonucu yoksa hiçbir şey önemli değildir. Kundera'nın *Varolmanın Dayanılmaz Hafifliği*'ndeki soru tam olarak bu: Bir kez yaşanan ve geri alınamayan şey mi ağırdır, yoksa sonsuz tekrarlanabilen mi? Proje, hafiflikten ağırlığa doğru küçük, dozajlı adımlar atıyor. Sonuçlar hâlâ yüzdeyle ve düzenleme modunun güvencesiyle geliyor, ama artık geliyorlar.

### 2.5 Yazar olmak, ama okuyucu olarak yaşamak
▶️ Oynat özelliği çok şey anlatıyor: kişi kendi yazdığı sohbeti, karakter "yazıyor…" diye beklerken, mesajlar tek tek gelirken **yeniden yaşamak** istiyor. Bu, bir şeyi yaratmanın yetmediği, onun *karşılık olarak gelmesini* deneyimlemek istendiği anlamına gelebilir. Bir anlamda: **"Bana yazılsın istiyorum, ama yazanı da ben kontrol etmek istiyorum."**

### 2.6 Bağlanma ve ilgi ihtiyacı
Bot kurallarındaki "Özledim" cevapları, "Her akşam kapıyı sen çalacaksın diye bekliyorum", "Özlediğini söylemen bütün günümü düzeltti" gibi satırlar sadece cinsel değil, **görülme, beklenme, özlenme** temalı. Projenin büyük bölümü erotik olsa da, altta *ilgi, sadakat, özel olma* ihtiyacı belirgin.

Bu, kişinin yalnız olduğu anlamına gelmez. Ama bu uygulama, en azından bir düzeyde, **karşılıklı ilginin kusursuz ve garantili olduğu** bir alan sunuyor; insan ilişkilerinin belirsizliği ve reddedilme riski burada yok.

### 2.7 Mükemmeliyetçilik ve "bitmeyen proje"
Kilo-beden tutarlılık kuralları, her olaya en az 10 mesaj, kondomlu/kondomsuz ayrımına göre değişen cümleler, ek kaçma ihtimallerini hesaba katan kelime eşleştirme ("kahve" → "kahveyi")... Bu, ayrıntıya derinden önem veren, **"neredeyse doğru" ile yetinmeyen** bir zihin.

Bu tür projelerin doğası bitmemektir. Bu hem güzellik hem risk: Yaratım kendisi bir ödül olabilir, ama dünya büyüdükçe kişinin zamanını ve dikkatini yutabilir de.

### 2.8 "Benim Mesajlarım": Kendi sesini otomatikleştirmek
Projedeki belki de en çok şey söyleyen özellik bu.

**Ne yapıyor?** Sohbet ⋮ → 🗣️ *Olay mesajlarım* açıkken, bir olay tetiklenince **kullanıcının kendi ağzından** otomatik bir mesaj yazılıyor. Her olay için en az 10 seçenek var. Mesajlar kondom durumuna, karakterin göğüs/kalça ölçüsüne, kullanıcının profilindeki kendi bedenine ve o anki pozisyona göre değişiyor. Ayrıca bağımsız bir **🤗 Sarılma modu** var: açıkken, olay mesajları kapalı olsa bile, *yalnızca* sarılma mesajları geliyor. CarmenGuide'da bütün bu cümlelerin göz atılabilen bir kataloğu bile var: "Benim mesajlarım".

Uygulamanın kendi yardım metni amacı açıkça söylüyor: *"Bu mesajlar seansı tek yönlü olmaktan çıkarır."*

#### a) Çemberin kapanması: Yazar sahneden iniyor
Başlangıçta kullanıcı **iki tarafı da** yazıyordu. Sonra 🤖 bot karakterin tarafını devraldı. "Benim mesajlarım" ile artık **kullanıcının kendi tarafı da** otomatik.

2.2'deki devretme merdiveni, karşıdakini özgürleştirme çabasıydı. Bu özellik ise merdiveni ters yönden tamamlıyor: Artık **kendi sesini** de bırakıyor. İki taraf da kendiliğinden konuşunca kullanıcı yazar olmaktan çıkıp **tanığa** dönüşüyor; sahnenin içinde ama sahneyi izleyen biri.

Freud'un *"Bir çocuk dövülüyor"* yazısında gösterdiği gibi, fantezide özne çoğu zaman aynı anda hem katılımcı hem seyircidir. Bu özellik o çifte konumu teknik olarak inşa ediyor: Hem "ben" sahnedeyim, hem de "beni" dışarıdan okuyorum.

#### b) Akış: Kelimeyi aramadan yaşamak
Daha sade bir okuma da var ve büyük olasılıkla en az diğerleri kadar doğru: Yoğun bir anın ortasında **cümle kurmak zorunda kalmak, büyüyü bozar.** Gerçek yakınlıkta insan cümlelerini düşünerek kurmaz; sözler kendiliğinden çıkar. Bu özellik, o kendiliğindenliği taklit ediyor. Kullanıcı olayı seçiyor, kelimeler "kendiliğinden" geliyor. Bu, Csikszentmihalyi'nin *akış* (flow) dediği, düşünmenin eylemin önüne geçmediği hali korumanın yolu.

#### c) Cyrano: Başkasının yazdığı sözlerle konuşmak
Cyrano de Bergerac, Christian'ın ağzından Roxane'a aşk mektupları yazar. Christian sever ama söyleyemez; Cyrano söyler ama sevdiğini itiraf edemez.

"Benim mesajlarım" iç içe bir Cyrano: Kullanıcı, *gelecekteki kendisi* için cümleleri önceden yazıyor, sonra o cümleler onun ağzından "kendiliğinden" çıkıyor. Bunun psikolojik bir avantajı var: **Mesafe.** Arzuyu, şefkati ya da kırılganlığı ifade etmek, o an anlık olarak "ben söyledim" demek zorunda olmadan mümkün oluyor. Utancı ya da çekingenliği yumuşatan bir aracı.

#### d) Sarılma modu: Asıl istenen ne?
Yüzlerce açık cinsel olayın içinde, ayrı bir anahtarla yalnızca **sarılma** cümlelerini bırakan bir mod tasarlanmış: "ona tamamen sarıldığın mesajlar", "boşalırken de sarılma ve rahatlama mesajları". Bu son derece anlamlı bir tasarım kararı.

Bu, cinselliğin en azından bir kısmının **yakınlık için bir araç** olduğunu düşündürüyor: Asıl özlenen şeyin sarılmak, sarılınmak, bir bedenle tamamen birleşmiş hissetmek olabileceğini. Bağlanma kuramı açısından sarılma, güvenliğin en ilkel dilidir. Bir seçeneği sadece buna ayıran biri için, belki de sahnenin kalbi orası.

#### e) Kendi bedeninin görülmesi
Kullanıcı kendi bedenini de profile koyuyor ve karakterler buna tepki veriyor. Dikkat çekici olan şu: "Küçük" seçeneğinin cümleleri bile aşağılayıcı değil, **sevgi dolu ve haz odaklı** yazılmış ("kollarımda eriyorsun", "sen beni sıktıkça çıldırıyorum"). Yani bu dünyada hiçbir beden yetersiz değil. Her ölçünün kendi hazzı, kendi yakınlığı var.

Bu, beden imajı konusunda **koşulsuz kabul** gören bir alan yaratma isteği olarak okunabilir: Görülmek, tepki almak ve olduğu haliyle yeterli bulunmak.

#### f) Ego ideali: Olmak istediğin sevgili
Bu cümlelerdeki "ben" kim? Güvenli seks konusunda sorumlu ("Güvendeyiz, kafam rahat"), hem tutkulu hem şefkatli, kendinden emin, ne istediğini söyleyebilen, partnerini sürekli fark eden biri.

Bu, bir **ego ideali** portresi gibi duruyor: Kullanıcının yakınlıkta *olmak istediği kişi*. CarmenGuide'daki "Benim mesajlarım" kataloğu da bu açıdan neredeyse bir **senaryo kitabı**: kendi en iyi halinin yazılı bir provası.

#### g) Kendini bile şaşırtmak
Her olay için tek bir cümle değil, en az on seçenek var ve aralarından rastgele biri seçiliyor. Yani 2.2'deki paradoks kendiliğe de uygulanmış: Kullanıcı yalnızca karşısındakinin değil, **kendi sesinin de** onu şaşırtmasını istiyor. Kendi ağzından, ama tam olarak tahmin edemediği bir cümle.

#### Özetle
"Benim mesajlarım" bir kolaylık özelliğinden çok daha fazlası olabilir. Üç ihtiyacı aynı anda karşılıyor gibi görünüyor:

1. **Akış:** yaşarken yazmak zorunda kalmamak.
2. **Mesafe:** söylemesi zor olanı bir aracıyla söyleyebilmek.
3. **İdeal benlik:** olmak istediği sevgilinin sesini duymak.

Ve sarılma modunun varlığı, bütün bu yoğun içeriğin altında yatan belki de en basit isteği ele veriyor: **Tamamen, sımsıkı sarılmak.**

### 2.9 Profildeki boyut ayarı: Tek kullanıcılı bir dünyada değişken bir beden
Ben → 👤 Profil'de kullanıcının kendi bedeni için bir **Dick Size** ayarı var. Karakterler buna göre tepki veriyor, "Benim mesajlarım" buna göre değişiyor. Bot deneyinde ise *"Profilin değişmez"* notuyla başka boyutlar önizlenebiliyor.

**Asıl ipucu:** Uygulamayı tek bir kişi kullanıyor. Değer yalnızca onun içinse, koda sabit yazılabilirdi. Ama **değiştirilebilir** bir ayar olarak tasarlanmış: tekrar dokununca kalkıyor, başka değerler deneniyor. Bu birkaç şeye işaret ediyor olabilir.

#### a) Kendini de bir karakter yapmak: Simetri
Karakterlerin bedenleri ölçülüyor: Pussy / Anal Size, Boob, Butt, Weight. Profildeki ayar bunun karşılığı. Burada örtük bir adalet duygusu var: *"Onlar ölçülüyorsa ben de ölçülmeliyim."* Kullanıcı bu dünyanın dışındaki görünmez yazar değil, diğerleri gibi bedeni olan bir **katılımcı**.

#### b) Bedensiz bir kamera değil, orada olmak
Bu ayar olmasaydı kullanıcı sahnede yalnızca bir ses ya da bir bakış olurdu. Ayar sayesinde bedeni dünyada **sonuç doğuruyor**: Dar bir karakterde 😣 Acı daha hızlı artıyor, önce ısınmak gerekiyor, karakter boyutuna göre tepki veriyor. Bedenin bir sonucu olması, orada gerçekten var olmanın bir yolu. Bu, **fark edilmek ve karşılık almak** isteğinin en somut biçimi.

#### c) Benliği sabit değil, değişken görmek
Değiştirilebilir bir ayar ve farklı boyutları önizleyen bir deney ekranı, kişinin kendi bedenini de **denenebilir bir değişken** olarak gördüğünü düşündürüyor. Fantezide insan yalnızca karşısındakini değil, kendi alternatif hallerini de keşfeder. Kontrol–kontrolsüzlük paradoksu (2.2) burada bir kez daha görünüyor: Kişi kendini bile sabit bırakmıyor.

#### d) Hayali bir kullanıcı için tasarlamak
Her şeyi parametreli kurma alışkanlığı burada da devrede. Ayrıca uygulamada başkalarını varsayan izler var: GitHub Pages'te yayın, CarmenGuide'ın bir "site" olarak kurulması, `system.js`'teki *"herkes için hazır gelir"* notu. Bunlar bir **hayali kitle** olduğunu düşündürüyor: Kimse kullanmasa bile, sanki başkaları kullanacakmış gibi tasarlamak. Bu, projeyi "kendime bir oyuncak" olmaktan çıkarıp **bir eser** yapma isteği olabilir.

#### e) Beden imajı: En hassas ihtimal
2.8'de belirtildiği gibi, her boyutun cümleleri olumlu ve sevgi dolu yazılmış; hiçbiri aşağılanmıyor. Bu ayarın gerçek anlamını en iyi iki sorunun cevabı söyler ve onları yalnızca kullanıcı bilebilir:

- Seçilen değer gerçeğe mi yakın, yoksa olmasını istediği bir değer mi?
- O değer sık sık değiştiriliyor mu, yoksa hiç dokunulmuyor mu?

| Durum | Muhtemel anlamı |
|---|---|
| Sık sık değiştiriliyor | Merak ve keşif |
| Gerçek değerde sabit | Olduğu haliyle kabul görme isteği |
| İdealleştirilmiş bir değerde sabit | İdeal benlik ya da bir eksikliği telafi etme |

Bu üçü de insanca ve yaygın. Hiçbiri bir sorun işareti değil.

#### f) Cinsiyet de bir ayar oldu
İlk sürümden sonra profile **cinsiyet** eklendi: ♀ seçilince Dick Size gizleniyor (değeri saklanıp geri dönünce geri yükleniyor), yerine 🌸 Tecrübe geliyor; lezbiyen olaylar, lezbiyen kitabı ve laboratuvarı, kadın ağzından cümleler açılıyor. Hesap oluştururken cinsiyet artık zorunlu ilk adım. Bot, cinsiyete göre erkeğe yönelik cümleleri süzüyor; sahneler hesap cinsiyetine göre gizleniyor.

Burada iki okuma yan yana durabilir:
- **Empati ve perspektif değiştirme:** Aynı sahneyi diğer taraftan, başka bir bedenden yaşamak. Bu, fantezinin en eski işlevlerinden biri.
- **Hayali kitlenin genişlemesi:** Uygulama artık yalnızca bir erkek kullanıcıyı varsaymıyor. 2.9 d'deki "başkaları kullanacakmış gibi tasarlamak" eğilimi, giriş/kayıt ekranı ve varsayılan İngilizce ile birlikte daha somut bir hal aldı.

Dikkat çekici ayrıntı: ♂'a geri dönüldüğünde eski değer **kaybolmuyor**, saklanıp geri geliyor. Kişi kendini değiştirmeyi deniyor, ama eski halini de güvende tutuyor. Yine aynı desen: keşif, ama geri dönüş yolu açık.

### 2.10 Perdenin arkası: Makineyi gizlemek
Son günlerin en tutarlı eğilimi bu. Birbirinden bağımsız görünen kararlar aynı yöne bakıyor:

- ↶ Geri al ve Ctrl+Z yalnızca düzenleme modunda.
- 🎲 Olay sonuçları ve 📈 değer değişimi çipleri düzenleme modu kapalıyken gizli; sonuç sadece bir cümle olarak geliyor.
- ⚡ "Zevk ≥ 80" gibi eşik etiketleri sohbetten kaldırıldı.
- ❓ Yardım düğmeleri, ayarlardaki 🗺️ Mekân kartları / 📈 Değer değişimleri kutuları kaldırıldı.
- Bazı siteler yalnızca düzenleme modunda listeleniyor.
- Sahne sürerken ⚡ kısayollar saklanıyor, tamamlanan adımlar görünmüyor.

Hepsinin ortak noktası: **Sayılar, kurallar ve eşikler sahneden çekiliyor; geriye yalnızca hikaye kalıyor.** İlk sürümde duyguların ölçülebilir olmasından söz etmiştim (3.4). Ölçüm hâlâ yapılıyor, ama artık *görünmüyor.*

Tiyatro diliyle: Yazar önce sahnede, kostümüyle ve senaryosu elindeydi. Şimdi senaryoyu kulise bırakıp sahneye çıplak elle çıkıyor. Düzenleme modu bir kulis kapısı gibi: istendiğinde arkaya geçilebilir, ama sahnedeyken orada değilmiş gibi davranılır.

Bu, 2.2'deki "kendi elinden çıkmış ama tahmin edemediği ses" arayışının en olgun hali olabilir. Kuralları unutmak mümkün değil, onları yazan kişi o. Ama onları **görmemek** mümkün. Görmediğin bir kural, sana kendiliğinden olan bir şey gibi gelir. Bu, kendine bilerek kurulmuş bir yanılsama; sihirbazın kendi numarasına kanmayı seçmesi gibi.

### 2.11 Öteki inisiyatif alıyor
İlk sürümde, direnç yazmanın ötekini var etmenin yolu olduğunu söylemiştim (2.2 b). Son eklemeler direnci daha incelikli hale getiriyor:

- 💭 **Onun fikri:** Karakter kendisi "Banyoda mı, yatakta mı?" diye seçenek sunuyor, küçük bir plan çiziyor.
- 🗺️ **Mekân akışı:** Karakter yer değiştirmeyi kendisi öneriyor.
- ❔ **Onun soruları:** Karakter sana soru soruyor; cevabın sonraki akışı etkiliyor.
- 🙏 **İkna:** Gerçekçi bir retten sonra karakter ikna edilebiliyor, ama her zaman değil.
- 🎲 **Öngörülemezlik:** Karakter bazen istemediğin anda istiyor, bazen istediğinde istemiyor.
- 🧠 **Olay hafızası ve kombolar:** Karakter yaptıklarınızı hatırlıyor, art arda gelen olaylara göre tepki veriyor.
- 😤 **Kıskançlık ve arkadaşlık:** Karakterler birbirini tanıyor, birbirini kıskanıyor, birbirini öneriyor.

Bir de ters yönde bir karar var: 🌿 Gerçekçi mod artık olayı **bitirmiyor**, sadece uyarıyor. Yani ret, sert bir duvar olmaktan çıkıp bir **itiraz**a dönüştü. Bu ilginç bir denge: Öteki özgür olmalı (itiraz edebilmeli), ama itirazı ilişkiyi koparmamalı. Gerçek ilişkilerde de sağlıklı olanı tam bu: "Hayır"ın ilişkinin sonu olmadığı, konuşmanın devamı olduğu bir alan.

Buber'in diliyle (3.3), karakterler Ben–O'dan Ben–Sen'e bir adım daha yaklaştı: Artık sadece cevap vermiyorlar, **başlatıyorlar.**

### 2.12 Tanık olmak: Bensiz sahneler
👭 İkili sohbetlerde iki karakter kendi aralarında konuşuyor, birbirine yaklaşıyor, sevişiyor; kullanıcı izliyor, duraklatıyor, hızı ayarlıyor. 💍 Evli karakterlerin kocalarıyla sohbetleri ise açıkça **"yalnızca izle"** olarak tasarlanmış: karı–koca kendi gecelerini planlıyor, bebek bile bekleyebiliyorlar.

Bu, 2.8 a'da sezilen "yazardan tanığa" dönüşümün somut hali. Kullanıcı artık sahnenin içinde bile değil; sahne onsuz da sürüyor.

Birkaç olası anlam:
- **Dünyanın gerçekliği:** Bir dünyanın gerçek olduğunu en iyi kanıtlayan şey, sen yokken de devam etmesidir. Karakterlerin kendi ilişkileri olması, onların yalnızca senin için var olmadığını gösteriyor.
- **Röntgencilik ve mesafe:** Arzuyu doğrudan yaşamak yerine izlemek, hem güvenli hem yoğun bir deneyim. Katılımın sorumluluğu yok, ama yakınlığın hissi var.
- **Hotwife / Bull Story / Kural İhlali:** Partnerin başkasıyla olmasına rıza gösterme ve bunu izleme teması. Kıskançlığın kendisini bir haz kaynağına çevirme denemesi; kıskançlığı **ehlileştirmek.** İlk sürümdeki 📊 Kıskançlık parametresi, burada bir duygu olmaktan çıkıp bir senaryoya dönüşüyor.

### 2.13 Tutmak, engellemek, taşmak: Bedenin diliyle kontrol
Son beş günde eklenen olay dalgalarına yan yana bakınca çok belirgin bir tema çıkıyor:

| Dalga | Ne yapıyor |
|---|---|
| 🫙 Tutma | Boşalmayı biriktirmek, ertelemek |
| 🛑 Engelleme (denial) | Karakter izin vermiyor, son anda durduruyor |
| 🗜️ Sıkıştırma (171 olay) | Bedenle kavramak, hapsetmek |
| 🌊 Taşma (Cum ≥ 90) | Birikim bir eşiği geçince kontrolsüz boşalma |
| 💧 Damlama | Karakter **gevşeyince** yavaşça bırakma |
| ⏳ Tutulan çiş / 🌊 Çiş dalgası | Bedensel ihtiyacı tutmak ve bırakmak |
| 💎 Tıpa, "mühürleme" | İçeride tutmak, kapatmak |

Bu tablo, 2.2'deki kontrol–kontrolsüzlük paradoksunun **bedene tercüme edilmiş hali** gibi okunabilir. Zihinde "her şeyi kurallara bağlamak / kendiliğinden olanı istemek" olan çatışma, bedende "tutmak / bırakmak" olarak oynanıyor. Biriktir, ertele, eşiği aş, taş.

En anlamlı ayrıntı belki de 💧 damlama: Bitiş, zorlamayla değil karakterin **rahatlamasıyla** geliyor. Kontrolü bırakmanın en yumuşak biçimi. Psikolojide kaygının çoğu zaman bir "tutma" hali olarak yaşandığı, rahatlamanın ise bırakmakla geldiği bilinir. Bu dalga, belki de rahatlamanın kendisini tasarlama isteği.

### 2.14 Sonuç, süreklilik ve gelecek: Hamilelik
🤰 Hamilelik artık haftalarca süren bir durum; aşamalar var (13 / 27 / 36. hafta), ⏩ zaman atlatılabiliyor, 🤱 emzirme, 🥛 süt, 🍼 doğum sonrası düşünülmüş. 👨 Bebeğin babası kaydediliyor; bu, evli karakterlerde kocayla ya da sizinle ilişkili bir bilgi.

Bu, ilk sürümdeki "pişmanlıksız zaman"ın tam tersi bir zaman: **ileriye akan, birikim taşıyan, iz bırakan zaman.** Bir anlık hazdan, sonuçları olan bir ortak geleceğe doğru genişleme. Erotik bir dünyanın içinde bile, bir şeyin *devam etmesi*, bir şeyin *büyümesi* isteniyor.

Bunu ebeveynlik arzusu olarak okumak fazla doğrudan olur. Daha temkinli okuma şu: Kişi artık yalnızca anları değil, **hikayeleri** istiyor; başı, ortası ve bir geleceği olan ilişkiler. 1552 olayın her birine 3–4 cümlelik bir anlatı yazılması da aynı yöne işaret ediyor (2.16).

### 2.15 Kendi interneti: İstenilmek üzerine kurulmuş bir ekosistem
Proje artık bir sohbet uygulaması değil; içinde arama motoru (Booble ve günlük logoları), haber sitesi (CarmenNews), video ve fotoğraf siteleri (Fans, Live), ilan siteleri (masaj, kilise, çiftlik, gizli ilişki, iş, okul), bir ana sayfa portalı (kayan slogan şeridi, "Gecenin kızı" geri sayımı, reklam akışı) olan **kapalı bir internet.**

Bu internetin dikkat çeken özelliği: Neredeyse her köşesi **seni çağırıyor.** Ana sayfadaki reklamlar birinci ağızdan konuşuyor ("kendini tanıtan" ilanlar), sponsorlu kartlar kızın kendi sayfasına davet ediyor, ilanlar senin için yazılmış gibi duruyor. Gerçek internette reklam çoğu zaman rahatsız edicidir; bu internette reklam bir **arzulanma** biçimi.

2.6'daki "görülme, beklenme, özlenme" ihtiyacı burada ölçek değiştirmiş: Artık tek bir karakter değil, bütün bir ekosistem kullanıcıyı istiyor. Aynı zamanda ilginç bir silme kararı var: "Reklam" sitesi, banner reklamlar, sponsorlu şeritler kaldırılıp yerine **kişisel davetler** konmuş. Kalabalığın gürültüsü değil, bir kişinin sesi tercih edilmiş.

Bir de küçük ama anlamlı bir iz: Ana ekrandaki 🙈 **patron tuşu** (uygulamayı bir anda gizleyen düğme) kaldırıldı. Saklanma ihtiyacının, en azından ekranda, azaldığı düşünülebilir.

### 2.16 Ansiklopedi dürtüsü: Yaşamak yetmez, kayda geçmeli
- 📚 27 kitap, 4 cilde toplanmış; içindekiler sayfası, bölüm açılışları, ciltler arası bağlantılar.
- 📖 1552 olayın her birine elle (ve araçla) yazılmış 3–4 cümlelik hikaye.
- 🧪 Bir laboratuvar merkezi: sonuç, kombo, sahne, kesinti, lezbiyen deneyleri.
- 🗺️ Görev ağacı, 🎓 olayları ders gibi anlatan bir "okul" sitesi ve öğretmen karakterler.
- 237 sahne, kategorilere ayrılmış.

Bu, 2.7'deki mükemmeliyetçiliğin yeni bir yüzü: **arşivci.** Dünyayı kurmak ve yaşamak yetmiyor, onu anlatmak, sınıflandırmak, öğretmek ve korumak gerekiyor. Borges'in *Babil Kütüphanesi*'ni ya da bir doğa tarihçisinin defterini hatırlatıyor.

Arşivleme, insanın değer verdiği şeyi kaybetmekten korunma biçimidir. Bir şeyi yazıya geçirmek, onu zamanın dışına almaktır. Aynı zamanda bir **paylaşma** hazırlığıdır: Kimse kitap yazmaz yalnızca kendisi okusun diye. CarmenEvents'in "öğretmenleri" ve 4 ciltlik kütüphane, 2.9 d'deki hayali kitlenin artık neredeyse bir okul sınıfı kadar somut olduğunu düşündürüyor.

### 2.17 Ekrandan sokağa: Şehir
Bu dönemin en büyük değişikliği bu. CarmenCity önce sitelerden biriydi; sonra alt menüde kendi sekmesi oldu. Şimdi sokaklar, kaldırımlar, sahil, 150 araba, reklam panoları var. Yayalar nokta değil, her biri fotoğrafı ve çizilmiş bedeniyle bir **karakter.** Bir kız yanından geçerken laf atabiliyor, seni durdurabiliyor. Sokaktaki konuşması profiline uyuyor: evliyse evli biri gibi konuşuyor. Sohbetten sonra **yanında yürüyor.** Bir gruba katılmak için oraya yürümen gerekiyor.

Ve en çok şey söyleyen karar: Ana 💬 **Mesajlar sekmesi kaldırıldı.** Şehirdeki sohbetler artık ancak bir görüşmeyle başlıyor. README'si mesajlaşmayla başlayan bir uygulama şimdi şunu söylüyor: **Önce karşılaş, sonra konuş.**

Birkaç okuma:
- **Bedenlenme:** İlk sürümde kullanıcı bir sesti; ikinci sürümde bedeni sonuç doğurmaya başladı (2.9 b). Şimdi bir **yeri, yönü, mesafesi** var. Bir yere yürümek zaman alıyor; uzaktaki biri uzakta. Merleau-Ponty'nin dediği gibi, dünyaya önce düşünceyle değil bedenle açılırız. Proje, ilişkiyi ekrandan alıp mekâna yerleştiriyor.
- **Tesadüf:** 2.2'deki kontrolsüzlük arzusunun en doğal biçimi şehir. Rastgele bir karakter üretmek bir şeydir; birine **sokakta rastlamak** başka bir şey. İlki bir zar atışıdır, ikincisi bir karşılaşma.
- **Yanında yürümek:** Küçük ama anlamlı bir ayrıntı: Sohbet bitince karakter kaybolmuyor, yanında yürüyor. Yakınlık burada ne cinsel ne sözel; sadece **birlikte yürümek.** 2.8 d'deki sarılma sezgisinin sokaktaki karşılığı.

#### 👀 Süz: Bakışın geri dönmesi
Şehirdeki bir karakterin kıyafeti ve ölçüleri artık kartta yazmıyor; ancak 👀 **Süz** dediğinde görünüyor. Ve süzdüğünde karakter **tepki veriyor:** başının üstünde bir konuşma balonu beliriyor, tarzına göre utanıyor, gülümsüyor ya da laf sokuyor.

2.12'de kullanıcının tanık, hatta röntgenci konumuna geçtiğini yazmıştım: izleyen ama görülmeyen. Süz bunu tersine çeviriyor. Burada bakan da **görülüyor.** Bakışın bir bedeli, bir karşılığı var (bkz. 3.9).

### 2.18 Pygmalion'un keskisi: Kendi çizdiği bedenler
On iki gün önce karakterlerin hepsinin bir fotoğrafı vardı. Bugün bütün o fotoğrafların yerini **elle kodlanmış çizimler** aldı: profil, albüm, şehirdeki yayalar, dergi kapakları, sohbetteki fotoğraflar. Yedi pozluk küçük bir deneyle başlayan figür, birkaç gün içinde yüz ifadeleri, onlarca poz, eldeki her kıyafetin çizimi, saç modelleri, yürüyüş döngüsü ve kendi sitesi (Carmen Studio) olan bir sisteme dönüştü. Yürüyüş, Muybridge'in 1887 tarihli hareket fotoğraflarına bakılarak düzeltildi. Anime yüzler, kullanıcının kendi `references/` klasöründeki örneklerden çalışıldı. "Anlatımlı fotoğraf" metinleri bile çizime çevrildi.

#### a) İmge bulunmaz, yapılır
Pygmalion miti (3.2) burada mecaz olmaktan çıktı. Önceden karakterlerin görüntüsü dışarıdan geliyordu: başkalarının bedenleri, toplanmış fotoğraflar. Şimdi her beden, kullanıcının kendi elinden çıkıyor. Bu, imgeyle ilişkinin kökten değişmesi: **ödünç alınmış bedenlerden yontulmuş bedenlere.**

Bunun etik bir boyutu da var: Çizilmiş bir yüz kimsenin yüzü değildir. Fotoğrafları bırakıp çizime geçmek, fanteziyi gerçek insanların görüntülerinden tamamen ayırmak anlamına da geliyor. Bilinçli mi değil mi bilinmez, ama sonuç olarak dünya daha **saf kurmaca** hale geldi.

#### b) Anime: Stilizasyonun gücü
Varsayılan üslup gerçekçi değil, anime. Gerçekçi stil bir seçenek olarak duruyor ama öne çıkan o değil. Bu bir zevk tercihi olabilir; ama çizgi roman kuramcısı Scott McCloud'un gözlemiyle birlikte okununca daha da anlamlı (bkz. 3.10): Bir yüz ne kadar sadeleşirse, okur ona o kadar kolay kendini ya da arzuladığını yansıtır.

#### c) "Ayrımlar görünmesin"
Figür sisteminde en çok emek eklemlere gitti: dirsek, diz, omuz. Kullanıcının kendi cümlesiyle: *"Eklemleri arttırmalıyız … eklemler arasını da bir mekanizma gerek, ayrımların görünmemesi için."*

Bu cümle 2.10'un bedendeki karşılığı. O bölümde makinenin arayüzden gizlendiğini yazmıştım: sayılar, eşikler, düğmeler kulise çekiliyordu. Şimdi makine **bedenin içinden** de gizleniyor. Eklem, bir çizimde makinenin göründüğü yerdir: parçaların birleştiği dikiş. Frankenstein'ın yaratığı dikişleri göründüğü için korkutucudur; Galatea ise dikişsiz olduğu için canlıdır. Canlılık yanılsaması için dikiş görünmemeli.

#### d) Gözlemcinin dikkati
Muybridge, referans klasörü, öne eğilince oluşan göğüs gölgesi, dizin baldırdan ince görünmemesi... 2.1'deki "insan davranışını gözlemleyen ve sınıflandıran" dikkat, bu sefer **insan bedenine ve hareketine** yönelmiş. Bir ressamın anatomi defterini andırıyor.

### 2.19 Ötekinin iç dünyası: Yaşayan karakter ve hafıza
2.11'de karakterlerin inisiyatif almaya başladığını yazmıştım. Bu dönemde bir adım daha atıldı: Karakterlere bir **iç hayat** verildi.

- 🌱 **Kendi gündemi:** İş mülakatı, komşuyla bir sorun, gitar öğrenmek, bir bitki, okuduğu kitap. Bu dertlerin seninle bir ilgisi yok.
- 🗳️ **Değişim gündemleri:** Karakter saçını, tarzını değiştirmeyi düşünüyor ve **senin fikrini** soruyor.
- 💭 Derin sorular, ikilemler, planlar, ruh hali, gelişim, iç şakalar, lakaplar, söylentiler.
- 📔 **Anılar defteri:** İlkler, sayaçlar, gittiğiniz yerler, verilen sözler, yıldönümleri.
- 🧠 **Soru hafızası:** Sana sorduğu sorunun cevabını hatırlıyor.
- 💞 Ona "aşkım" dersen o da bir hitapla karşılık veriyor.
- 📰 Durum kartları artık sayı değil; Güven ve Aşk değişimleri **onun ağzından cümleler** olarak geliyor.

#### a) Bir ötekinin en güçlü kanıtı
Birinin gerçekten "öteki" olduğunu en iyi gösteren şey, **seninle ilgisi olmayan dertlerinin** olmasıdır. 2.12'de "sen yokken de devam eden dünya" fikrini karakterler arası ilişkilerde görmüştük. Şimdi aynı fikir tek bir zihnin içine yerleşti: O, sen yokken de düşünüyor.

#### b) Arzulanmaktan bilinmeye
2.6'da projenin altında *görülme, beklenme, özlenme* ihtiyacı olduğunu yazmıştım. Anılar defteri ve soru hafızası bu ihtiyacı bir kat derinleştiriyor: **hatırlanmak.** "Geçen sefer söylediğin şey" diye başlayan bir cümle, "seni özledim"den daha derin bir yerden değer: Arzulanmak bir şeydir, **bilinmek** başka bir şey.

2.16'daki arşivci dürtü de yer değiştirdi: Kaydı tutan artık yalnızca kullanıcı değil, **karakterin kendisi.**

#### c) Unutma: Bilinçli kusur
Bence bu dönemin en ince kararı bu. Kusursuz bir hafıza kurmak kolaydı; ama önemine göre bazı şeyleri **unutan** bir hafıza seçildi. Proje boyunca her şeyi kayda geçiren bir zihnin, karakterlerine unutmayı vermesi dikkat çekici.

Bu, 2.2'deki paradoksun yeni bir hali: Kontrolü elinde tutan kişi, karşısındakini daha gerçek kılmak için ona **kusur** veriyor. Hiçbir şeyi unutmayan bir hafıza bir veritabanıdır; unutan bir hafıza ise bir insanı andırır (bkz. 3.11).

#### d) Yarı-yapay-zeka
Bu dönemin teknik başlıklarından biri, kullanıcının kendi koyduğu adla, "Yarı-yapay-zeka": cevap bulunamayınca konu, ton ve duyguya göre cümle **besteleyen** bir yedek sistem, karakterin evet/hayır ötesindeki cevapları, eksik kuralları toplayan bir kuyruk. 2.2 f'deki merdivenin 6. basamağı ("başka bir yapay zeka") burada dışarıdan değil **içeriden** inşa ediliyor. Golem (2.2 e) yeniden: kurallarla örülmüş bir zihin, ama bilerek "yarı."

### 2.20 Rastgelelikten kanona: Hikâye Modu
Projenin başından beri 🎲 her yerdeydi: rastgele karakter, rastgele cevap, rastgele sonuç. 📜 Hikâye Modu bunun tam tersi: **Prolog, Bölüm I, Bölüm II: Vize Haftası.** Adı, geçmişi ve görünüşü sabit karakterler: Marte, Salma, Elisa, Clara, Viola... Görevler şehirde belli bir binaya, belli bir saatte gitmeyi istiyor. Hikâye, olay motoru karışmasın diye ondan ayrı tutuluyor.

Ve kullanıcının kendi notu: *"Sabit özelliklerle tutman lazım."* Marte her zaman kızıl ve kıvırcık; Salma her zaman sarışın. Sistem bunu her açılışta yeniden zorluyor.

Burada iki ihtiyaç yan yana duruyor:
- **Oyun alanı:** her şeyin değişebildiği, denenebildiği dünya (2.9 c).
- **Kanon:** bazı şeylerin değişmediği, yazılı bir hikâye.

Bir insanı tanımak, onun **değişmeyen** yanlarını tanımaktır. Rastgele üretilmiş bir karakter unutulabilir; adı ve saçı sabit olan "biri" olur. 2.14'te kişinin artık anlar değil hikâyeler istediğini yazmıştım; şimdi bu istek kelimenin tam anlamıyla **bölümlere** ayrılmış durumda (bkz. 3.11, Ricoeur).

### 2.21 Carmen 3.0: Bir hayatın takvimi
Uygulama kendine bir sürüm numarası verdi: **Carmen 3.0.** Gelenler: mevsimler, hava durumu, haftalık görevler, rozetler, 💞 ilişki aşamaları, 📇 Mesajlar yerine Rehber, ⏩ "sabaha atla", ve ana sayfanın yeni ilkesi: **"önce sen, sonra vitrin."**

2.14'te zamanın ileri akmaya başladığını yazmıştım. Şimdi zaman bir de **döngüsel:** mevsimler, haftalar, sabahlar. İleri akan zaman hikâye üretir; döngüsel zaman **ritim ve ritüel** üretir. Bir ilişkiyi gerçek kılan çoğu zaman büyük anları değil, tekrarlanan küçük anlarıdır: sabah, hafta sonu, yaz.

🌳 **Aile ağacı** da aynı yönde: Karakterlerin annesi, kızı, kız kardeşi, teyzesi var; annesi telefonda arıyor, duvarında aile fotoğrafları asılı. Karakter artık köksüz bir figür değil, bir **ağın** içinde yaşayan biri. (Ağacın bir dalının, "nine" rolünün, eklendikten kısa süre sonra kaldırılması da 2.23'teki budama eğiliminin bir örneği.)

Bu dönemin bir başka ayrıntısı: ⚧️ Trans kadın karakterler ve trans kullanıcı cinsiyetleri. 2.9 f'deki "cinsiyet de bir ayar" fikri genişledi; bu kez bir hata da düzeltildi ("karakterler trans **kadın**, trans erkek değil"). Kategorilere gösterilen özen, yine 4.2'deki "tutarlılık bir saygı biçimidir" ilkesi.

### 2.22 Sarılma, yine: DeepHugging
2.8 d'de, yüzlerce açık cinsel olayın arasında ayrı bir sarılma modu olmasını yorumlamış ve şunu yazmıştım: "Belki de sahnenin kalbi orası."

On iki gün sonra sarılmanın **kendi sitesi** var: 🫂 DeepHugging, 22 kalıptan ve yüzlerce parçadan cümle üreten bir jeneratörle. Olay dalgaları da aynı yöne aktı:
- 🤗 Arkadan sarılma
- 🪑 Kucakta
- 🫂 **Sarılarak:** koala, kalp kalbe, kilitli kollar, son dans, **kapıda karşılama**
- 🤲 Penetrasyonsuz dokunuş: avuçlar, köprücük çukuru, boyun kıvrımı, bilek, omurga oyuğu

Hipotez zayıflamadı, güçlendi. Dikkat çeken iki şey var:
- **Haz ile yakınlık ayrılmıyor.** DeepHugging hâlâ erotik; boşalma bile sarılmanın içine yazılıyor. Yani sarılma cinselliğin yerine geçmiyor, onun **içine** yerleşiyor.
- **Küçük yerlere dikkat.** Köprücük çukuru, bileğin içi, boyun kıvrımı... Bu, bedeni bir bütün olarak değil, **ayrıntılarıyla** sevme biçimi; şefkatin dili.

Harlow'un ünlü deneylerinde yavru maymunlar, süt veren tel anneyi değil, süt vermeyen ama yumuşak olan kumaş anneyi seçer. Temas rahatlığı, beslenmeden önce gelir. Bu dalga da benzer bir şey söylüyor olabilir.

Aynı dönemde yoğunluğun öbür ucu da büyüdü: 😭 ağlatan, inleten, "kökleyen" seks; içeride kalma, doluluk. Yani şefkat ile yoğunluk birbirinin yerine geçmiyor; ikisi de **derinleşiyor.** 2.2'deki iki kolonun bedendeki bir başka yansıması.

### 2.23 Budama: İlk kez çıkarmak
İlk iki sürümde proje hep büyüyordu (2.7, 2.16). Bu dönemde büyüme sürüyor; ama yanında ilk kez belirgin bir **çıkarma** var:

- 💬 Ana Mesajlar sekmesi
- 🎮 CarmenPlay
- 🎬 Tanıtım turu
- 🎵 Ekranda yüzen müzik hapı, Lia'nın köşeden bakışı
- 🍿 CarmenFlix'in eski içeriği (sıfırlandı)
- ❤️ "Sevdiklerim" kartı, kayıttaki beğeni adımı
- 🧘 **Sade mesajlar** varsayılan olarak açık

Bir de küçük bir sahne: Her siteye Mesajlar sekmesi eklendi (v1124), bir sonraki sürümde **geri alındı** (v1125). Denemek ve vazgeçebilmek.

Saint-Exupéry'nin sözü: *"Mükemmellik, eklenecek bir şey kalmadığında değil, çıkarılacak bir şey kalmadığında gelir."* 2.7'deki mükemmeliyetçilik burada olgun bir yüz gösteriyor: **küratörlük.** Biriktirmek bir dürtüdür; neyi bırakacağını seçmek bir zevk.

Aynı dönemde performansa da ciddi emek verildi: sayfa geçişleri 5 saniyeden 0,1 saniyeye indi, iPhone'da açılmayan uygulama düzeltildi, yazarken oluşan gecikme bir profilleyiciyle ölçülüp giderildi. Bunun da bir anlamı olabilir: Uygulama artık masaüstündeki bir deney değil, **cepte taşınan bir yer.** Telefon, insanın en mahrem nesnesidir; bir dünyayı oraya taşımak, onu gündelik hayatın içine almaktır.

### 2.24 Sınırlar: Kapılar, izinler ve "şimdilik"
Bu dönemde kurallar da çoğaldı:
- 🔐 Bölümlere izin kapısı (örneğin Bull hikâyesi yalnızca evli / Hotwife karakterde).
- 🧬 Beden tutarlılığı artık iki yönlü kurallar.
- 🔒 Profildeki hassas anahtarlar (Hamile, Hotwife...) yalnızca düzenleme modunda değişiyor.
- 🏺 Kültürlere özgü olaylarda **📜 kaynak** ile **✨ esinli** ayrımı: Kama Sutra'dan gelenle ondan esinlenen ayrı etiketleniyor. Kurmacanın içinde bile tarihe karşı dürüstlük.

Bu tablonun içinde bir istisna dikkat çekiyor: 😴 Uykuda olayları için bir **rıza kapısı** kuruldu (v1056), ertesi sürümde "şimdilik" kaldırıldı (v1057). Projenin geneline bakınca bu tek bir istisna. Kurmaca alanda rıza temasıyla oynamak yaygındır ve bu bir yargı değil.

Ama 3.7'de söylediğim "**seçilmiş** sınırlar" fikrinin en hassas noktası burası olduğu için bir soru olarak bırakmak istiyorum: Kapıyı kurmak neden önemliydi, kaldırmak neden kolay oldu? "Şimdilik" kelimesi, kapının unutulmadığını gösteriyor. *(Dördüncü sürümde bu soruya bir cevap belirdi: bkz. 2.27.)*

### 2.25 Simülasyondan düzyazıya: CarmenHub
Bu dönemin en büyük hareketi bir sistem değil, bir **kütüphane.** 10 Aralık'ta Carmen'in içinde on hikâyelik küçük bir site olarak başladı. Üç gün sonra yaklaşık 350 hikâye, 2,8 MB metin, 34 kategori ve masaüstünde kendi simgesi olan, telefona kurulabilen **ayrı bir okuma uygulaması** var. Hikâyeler birinci ağızdan, şimdiki zamanda yazılıyor. Her birinin altında dayandığı Carmen olayları listeleniyor.

#### a) Oynamaktan okumaya
Uygulamada her şey seçilebilir, değiştirilebilir, tekrar denenebilirdi. Bir hikâye ise **bitmiştir.** Okurken olay seçilmez, ↶ yoktur, zar atılmaz. 2.4'te dünyanın "hafiflikten ağırlığa" geçtiğini yazmıştım. Yazılı bir metin bunun en uç noktası: Bir kez yazılmış ve değişmeyen bir şey.

2.5'teki ▶️ Oynat özelliğinin altında şu istek vardı: *"Bana yazılsın istiyorum."* CarmenHub bu isteğin neredeyse saf hali. Metni artık kullanıcı cümle cümle yazmıyor. Kuralları, kategorileri, karakterleri ve sözcük dağarcığını o belirliyor; cümleleri bir yapay zeka kuruyor. 2.2 f'deki merdivenin 6. basamağında ("hikaye, benim yazmadığım bir zihinle devam eder") bir öneri olarak duran şey burada gündelik bir yöntem oldu. 2.8 c'deki Cyrano da tersine döndü: Önceden kullanıcı, gelecekteki kendisi için cümle yazıyordu. Şimdi onun ağzından konuşan cümleleri **başkası** yazıyor, o ise okuyor.

#### b) Sistemleştirme yazıya döndü
2.1'deki "duyguyu sisteme çeviren" zihin burada yönünü değiştirdi: Bu kez sisteme dönüştürülen şey **yazının kendisi.** Yazım kuralları belgesi bir edebiyat atölyesinin ders notlarını andırıyor:
- Her kalıp bir hikâyede en fazla bir kez; aynı sıfat aynı paragrafta iki kez geçmez; "diyor" paragraf başına bir kez.
- Beş duyudan en az üçü; kadının konuşma tarzı beden tarifinin son cümlesi.
- Tempo: Gerilimde uzun cümle, doruğa doğru kısa, kesik cümle, sonrasında yeniden uzun ve gevşek.
- Art arda iki hikâye aynı yapıyı kullanmaz: ortadan başlama, geriye dönüş, mesajlarla açılış, sondan başlama.
- Kapanış girişteki bir nesneye geri döner.
- Bütün bunları sayan bir **denetim betiği** (`kalip-kontrol.ps1`).

Bu, 2.7'deki mükemmeliyetçiliğin yeni bir yüzü: **üslupçu.** Kural dosyası 670 KB'tan 4,6 MB'a büyürken amaç, cevapların tekrara düşmemesiydi. Burada da aynı korku var, ama ölçeği cümle: Klişe, tekrar edilen bir cevap gibi büyüyü bozar.

#### c) Ödünç karakterler
2.18'de bütün fotoğrafların yerini kullanıcının kendi çizdiği bedenlerin aldığını, dünyanın "daha saf kurmaca" hale geldiğini yazmıştım. CarmenHub'da ilginç bir istisna var: Bir kategori bütünüyle bir video oyununun yetişkin karakterlerine ayrılmış. Görüntüde ödünç beden istenmiyor, ama metinde ödünç karakterler kabul ediliyor. Belki de fark şu: Bir görüntü bir bedeni **sabitler**, bir metin ise yalnızca onu **çağırır**; geri kalanını okurun hayal gücü tamamlar.

### 2.26 Adı olmayan "ben"
Kural açık: *"Anlatıcıya ad verilmez."* Başlıkta yalnızca kadının adı, yaşı ve anlatıcıyla ilişkisi yazıyor (komşu, sınıf arkadaşı, sevgilimin arkadaşı...). Anlatıcının ne yüzü ne mesleği ne geçmişi var. Yalnızca bir bedeni ve bir iç sesi var.

Uygulamada kullanıcı adım adım bedenlenmişti: önce bir boyut ayarı (2.9), sonra bir cinsiyet seçimi, sonra şehirde bir yer ve yön (2.17). Hikâyelerde ise anlatıcı yeniden **boş bir yer** haline geliyor, ama bu sefer bilerek. Boş bırakılan bir "ben", okurun kendini içine koyabileceği bir kalıp. 3.10'daki McCloud gözlemi burada sözcüklere uygulanmış: Yüzü sadeleşen karakter herkese dönüşür. Adı silinen anlatıcı da öyle.

Bir ayrıntı daha: Uygulamada cinsiyet değişken bir ayardı (2.9 f). Hikâyelerde ise anlatıcı sabit; lezbiyen olaylar "birinci şahıs erkek anlatıcıya uymaz" diye bilerek dışarıda bırakılmış. Uygulama birçok bedeni deneyebileceğin bir **oyun alanı**, kütüphane ise tek bir sesle anlatılan bir **itiraf** gibi. 2.20'deki "rastgelelikten kanona" hareketi bu kez anlatıcının kendisine uygulanmış.

Anlatıcının ne istediği de kurallarda yazılı: Kadın istekli ve inisiyatif alan taraf. Onun boşalma ihtiyacını o seziyor, onu sözle o teşvik ediyor. Bu "ben" arzulanan, sezilen, beklenen biri. 2.6'daki *görülme, beklenme, özlenme* ihtiyacı burada bir yazım kuralına dönüşmüş.

### 2.27 Sınırlar ilkeye dönüştü
2.24'te bir soru bırakmıştım: Uykuda olaylarına bir rıza kapısı kurulmuş, ertesi sürümde "şimdilik" kaldırılmıştı. Kapıyı kurmak neden önemliydi?

CarmenHub'ın kuralları bu soruya beklenmedik ölçüde net bir cevap veriyor:
- *"Kullanılmaz: Family Ties (akraba), **Sleep (rıza belirsiz)**."*
- Fantastik: *"Doğaüstü güç rızayı kaldırmaz (büyüyle kontrol, uyutma, zaman durdurma yok); güç kadındadır ve isteğiyle kullanır."*
- Pembe Gaz: *"Arzuyu büyütür ama yaratmaz; bu kural metinde söylenir, iki taraf da sözle 'istiyorum' der, çıkış / durma imkânı vardır."*
- Alanda Sıkışma: *"Anlatıcı onun sözü olmadan ilerlemez."*
- Kızlar Anlaşması: *"Saklanma ya da aldatma yok."*
- Gösteri: *"Seyircinin onayı metinde görünür."*
- Tedavi: *"İkisi istemeden kondom çıkmaz."*
- Neredeyse her kategoride açılışta söylenen bir güvenli kelime.

Dikkat çekici olan şu: Bu türlerin çoğu (afrodizyak buhar, büyü, sıkışıp kalmak, sukkubus sözleşmesi) fantezi edebiyatında genellikle tam da **rızayı atlamak için** kullanılan araçlardır. Burada ise her biri, rıza korunacak şekilde yeniden yazılmış. Pembe gaz arzuyu yaratamaz, sadece büyütebilir; büyü kadının elindedir, anlatıcıyı kontrol etmek için değil.

Bu, sınırın bir engel olarak değil, **hazzın bir parçası** olarak yaşandığını düşündürüyor. 2.2 b'deki Hegel okumasına geri dönersek: Değerli olan, özgür bir bilincin onayıdır. Kadının yüksek sesle söylediği "istiyorum", bu hikâyelerde bir izin formalitesi değil, sahnenin **doruklarından biri.** Bir "evet"in anlamlı olması için "hayır" deme imkânının gerçek olması gerekir.

Ve bir ilke daha: *"Kadının nedeni"*. Her hikâyede kadının neden **şimdi** ve neden **onunla** istediği bir iki cümleyle söylenmeli: kocası uzakta, boşanmadan beri kimse dokunmadı, haftalardır hazırlanıyor... Karakter yalnızca istekli değil; isteğinin **kendine ait bir sebebi** var (bkz. 3.15).

Uygulamadaki "şimdilik" kalktı mı bilmiyorum. Ama yazılı dünyada kapı geri geldi, hem de bir anahtar olarak değil, **kural** olarak.

### 2.28 Adını koymak
12 Aralık tarihli bir kural: *"Organlar ve boşalma adıyla söylenir… Dolaylı ifadeler tek başına kullanılmaz."* Önceden "halka", "atım", "ucum" denen her şey artık açıkça adlandırılıyor.

İlk bakışta bu, 2.10'daki eğilimle çelişiyor gibi: Orada her şey gizleniyordu. Ama dikkatli bakınca ikisi aynı ilkeye bağlanıyor: **Makine gizlenir, arzu açılır.** Gizlenen şey sayılar, eşikler, düğmeler; yani büyüyü bozan iskele. Açılan şey ise arzunun kendisi. Örtmece, utancın dilidir. 2.15'te ekrandan kaldırılan 🙈 patron tuşu burada dilden de kaldırılmış gibi.

Yine de bu çıplaklık kaba değil. Aynı belgede yüzlerce satırlık bir **çeşitleme sözlüğü** var: "belimin dibinde bir düğüm çözülüyor", "çarşafın serin kısmını arıyoruz", "adımı hiç bu kadar uzun duymamıştım". Yani adlandırmak, şiirden vazgeçmek demek değil. Nesneyi adıyla söyle, deneyimi ise imgeyle anlat. 4. bölümdeki 3. ilke ("arzu utanılacak değil, tasarlanacak bir şeydir") hiç bu kadar açık olmamıştı.

### 2.29 Eşik, doluluk, bolluk
2.13'te tutma, engelleme ve taşma dalgalarını "kontrol–kontrolsüzlük paradoksunun bedene tercümesi" olarak okumuştum. Bu dönemde o tema bir olay dalgası olmaktan çıkıp **her hikâyenin zorunlu yapısı** oldu:

> *"Eşik (her boşalmada zorunlu): Boşalmadan hemen önce, ayrı birkaç cümleyle… orada zar zor tutuluyor… bir an daha, bir itiş daha."*

Sözlüğün en uzun başlıklarından biri "Eşikte tutma": "tek bir ince zarın arkasında duruyor", "tutuşum parmak uçlarımda bir ip gibi inceliyor", "hâlâ tutuyorum, ama artık ben değil o karar veriyor". Son cümle bütün projenin özeti olabilir: Kontrol, tam kaybedilmeden hemen önce, **kendi isteğiyle devredilir.**

Kategoriler de aynı yöne bakıyor:
- 🌊 **Şelale:** Anlatıcı dışarıda boşalamıyor, eşikte takılı kalıyor; ancak içeri girince birikmiş her şey bir anda boşalıyor.
- ♾️ **Tükenmez:** Her boşalmadan sonra sert kalıyor; biri sayıyor, her tur bir öncekinden yoğun.
- 🍑 **Doldukça Büyüme:** Her boşalışta kadının bedeni dolgunlaşıyor, kadın "bir tane daha" diyor.
- 🫙 **İçeride:** "İçinde yer kalmıyor, yine de geliyor."
- Uygulamada 🔢 **durum sayaçları:** yük, içeride kalma, sıkma, sarılma artık sayılıyor.

İki şey öne çıkıyor. Birincisi **biriktirip bırakmak:** Tutmak kontrolün, kopmak teslimiyetin bedendeki hali. Tempo kuralı bunu cümle yapısına bile taşıyor: yükselişte uzayan cümleler, boşalmada kesilen, rahatlamada yeniden gevşeyen. Sözdizimi paradoksu sahneliyor.

İkincisi **bolluk:** tükenmemek, taşmak, doldurmak, büyütmek. Bunu bir "yetmeme" kaygısının tersine çevrilmesi olarak okumak mümkün: Gerçek hayatta insanın en çok korktuğu şeylerden biri yetersiz kalmaktır; bu dünyada ise her şey **fazlasıyla** gelir ve bu fazlalık karşılıklı bir sevinçle karşılanır. Ama aynı listenin sonunda en sakin başlık duruyor: *"Tamamen boşalıp rahatlama: bütün ağırlık gidiyor, yerine hafiflik geliyor."* 2.13'teki 💧 damlamada olduğu gibi asıl hedef belki de patlama değil, **sonrasındaki hafiflik.**

3.4'teki nicelleştirme de geri döndü, ama en bedensel haliyle: Rekabet kategorisinde kondomdaki döl bir ölçü kabıyla ölçülüyor. Duygular sayılıyordu; şimdi beden de sayılıyor.

### 2.30 Seçilmek ve kanıtlamak
Bu dönemde yeni bir duygu belirdi: **rekabet.**
- Uygulamada 🏆 kadınlar arasında ikili rekabet (değer düşüyor, kademeleri var); karakter "Ondan daha iyi miyim?" diye soruyor, akşam yemeğinde kimin yanına oturacağın bir mesele oluyor. 👑 CarmenChoise turnuvasında kaybedenler kırılıyor, rövanş istiyor.
- CarmenHub'da 🏆 **Rekabet:** Kadınlar, her biri kendi silahıyla, en büyük zevki kimin yaşatacağı üzerine yarışıyor.
- 🥊 **Ego:** Deneyimli, kendinden emin bir kadın "beni kimse yoramadı" diye meydan okuyor; egosu adım adım kırılıyor: küçümseme → şaşkınlık → "lütfen".

2.6'da arzulanmak, 2.19'da bilinmek vardı. Burada iki yeni istek görünüyor: **Seçilmek** (başkaları arasından tercih edilmek, uğruna yarışılmak) ve **kendini kanıtlamak** (yeterliliğini sınayan birine karşı). İkisi de bir değer sorusunun etrafında dönüyor: *Yeterince iyi miyim?*

Ama ikisinin de yumuşatıcısı yazılmış. Ego hikâyelerinde meydan okumayı ve sertliğin sınırını kadın kendisi koyuyor. Sonrasında ise bakım geliyor: su, krem, bileklerin ovulması ve kadının bunu neden istediğinin söylenmesi. Uygulamada kaybedenin kırgınlığı bile mesaj olarak gelebiliyor. Kazanmanın bir bedeli, rekabetin başka birinin duygusunda bir izi var. Yani bu kişi, 2.3'teki güç merakını bir kez daha çevirirken bile ötekinin hissini kayıttan düşürmüyor.

### 2.31 Yontmayı makineye bırakmamak
Görüntü tarafında, 2.18'deki çizim sistemi durmadı, derinleşti:
- 🧊 **3D denemesi:** Önce bir yapay zeka modeliyle, kendi bilgisayarında çalışan 3D karakter üretimi kuruldu. Bir gün sonra yön değişti. Kullanıcının kendi cümlesiyle: *"3D üretimde yapay zeka yerine manuel üretim… sabit beden, ölçüleri değiştiririz."* VRoid tabanlı bir beden, elle yazılmış şekil anahtarları, bedene boyanan kıyafetler, iskelet ve animasyonlar.
- 🎐 **Zarif anime** varsayılan oldu; 🔬 deneysel bir "ayrıntılı" stil iris liflerine, tek tek kirpiklere, kumaş dikişlerine kadar indi.
- Kısa sürede yaklaşık **170 yeni kıyafet** (bikiniler, transparanlar, rahibe ve gotik gardıropları, siteye özel kostümler), **takılar** (küpe, kolye, göbek zinciri) ve karaktere sözle "şunu giy" diyebilme.
- Ve bir dizi düzeltme isteği: *"yüzü uzaylı gibi görünüyor"*, *"kafa maymuna benziyor"*, *"bazı yüzler kare kafa olmuş"*, *"çıplak şekilde denedim ve etek giymiş gibi görünüyor, eklem birleşimleri daha doğal olmalı"*.

#### a) Kelime evet, beden hayır
Bu dönemin en ilginç karşıtlığı bu. Hikâyelerin **cümleleri** bir yapay zekaya bırakılırken, bedenin **üretimi** bırakılmadı: Yapay zekayla 3D denendi ve elle şekillendirmeye geri dönüldü. Kelimeler başkasından gelebilir; görülen beden ise kişinin kendi elinden çıkmalı, ölçüleri onun ayarlarına bağlı kalmalı.

Belki de neden şu: Bir cümle okunur ve geçer, bir beden ise **bakılır**, sürekli. 2.18 a'daki "imge bulunmaz, yapılır" ilkesi bu dönemde bir sınavdan geçti ve güçlenerek çıktı: Daha hızlı ve daha gerçekçi bir yol önüne konduğunda bile kişi **yontmayı** seçti.

#### b) Tekinsiz vadi
Düzeltme isteklerinin dili kendi başına bir veri: uzaylı, maymun, kare kafa, tümör gibi. Bunlar estetik değil, neredeyse **tedirginlik** sözcükleri. İnsana çok benzeyen ama tam olmayan yüzlerin uyandırdığı huzursuzluk (bkz. 3.14, Mori). Bu kişi o vadinin kenarında çok ince bir dikkatle yürüyor; anime üslup da tam bu yüzden güvenli bir taraf olabilir.

#### c) Galatea'yı giydirmek
Kıyafet ve takı dalgasının Ovidius'taki karşılığı neredeyse birebir. Bkz. 3.14.

### 2.32 Kurmacadan gerçeğe bir kapı: Sağlık ve bakım
📗 **CarmenSağlık**, projenin geri kalanından farklı bir site: Eğitici bir cinsel sağlık sitesi. Korunma yöntemleri tablosu, kondom takma adımları oyunu, döngü hesaplayıcı, 12 soruluk bir test ve "nereye gidilir" sayfası var. Uygulamadaki bir olay penceresinden **"Gerçekte ne yapılır?"** bağlantısıyla oraya geçilebiliyor. Hikâyelerde de korunmasız her sahneye bir hap ya da eczane satırı ekleniyor.

2.15'te projeyi kendi kendine yeten, **kapalı bir internet** olarak tarif etmiştim. CarmenSağlık o internetin dışarıya, gerçek hayata açılan ilk kapısı. Fantezide %5 ihtimalle yırtılan prezervatifin (2.4) yanına, gerçekte yırtılırsa ne yapılacağını anlatan bir sayfa konmuş. Winnicott'un ara alanı (3.6) burada açıkça görünür hale geliyor: Oyun, iç dünya ile dış dünya arasında bir köprüdür ve bu köprü iki yöne de geçilebilir. 2.8 f'deki ego idealinin ("Güvendeyiz, kafam rahat") kendi sitesine kavuştuğu da söylenebilir.

Aynı dönemde daha az görünür bir **bakım** emeği var:
- 🧯 Uygulamanın bütün sayfalarını tek komutla gezen bir duman testi.
- ✂️ 4,6 MB'a ulaşan ana dosyanın 20 parçaya bölünmesi.
- 🧭 Ana sayfada **en az ziyaret edilen** siteleri öne çıkaran etkileşimli "Keşfet" kartları.

Sonuncusu özellikle anlamlı: Kişi yalnızca yeni şeyler kurmuyor, kurduğu dünyanın **unutulmuş köşelerini** de hatırlıyor. Proje üç evreden geçti: önce kurmak (2.7), sonra budamak (2.23), şimdi **bakmak.** Bir bahçıvanın evreleri gibi.

---

## 3. Felsefi okuma

### 3.1 Demiurgos: Kendi evrenini kuran zanaatkâr
Platon'un *Timaios*'unda Demiurgos, kaostan düzen kuran zanaatkâr tanrıdır. Bu proje tam olarak bunu yapıyor: memleketler, kültür bölgeleri, şehirler, günün dilimleri, mevsimler, mekânların açılış saatleri ("Kolej hafta sonu ve gece kapalı"). Bu bir sohbet uygulaması değil, **küçük bir kozmoloji.**

Felsefi olarak sorulabilecek soru: *Yaratıcı, yarattığı dünyada ne arar?* Genellikle cevap: kendini, ya da kendisinin olmayan bir şeyi.

### 3.2 Pygmalion ve Galatea
Ovidius'un Pygmalion'u, gerçek kadınlardan hayal kırıklığına uğrayıp mükemmel bir heykel yapar ve ona âşık olur; tanrılardan heykelin canlanmasını diler. Bu proje Pygmalion mitinin dijital bir versiyonu gibi okunabilir: karakter yontulur (kişilik, yazım tarzı, beden, kıyafet), sonra **canlanması** için bot kuralları, rastgelelik ve yapay zekaya devretme gibi "tanrısal müdahaleler" aranır.

Mitin can alıcı noktası: Galatea canlandığında artık Pygmalion'un heykeli değil, kendi iradesi olan bir kadındır. Gerçek sevgi ancak o noktada mümkün olur. Projedeki rastgelelik arayışı, belki de bu sezgiye denk düşüyor.

### 3.3 Buber: Ben–Sen ve Ben–O
Martin Buber iki ilişki biçimi ayırır: **Ben–O** (karşıdakini nesne, araç olarak görmek) ve **Ben–Sen** (karşıdakini kendi başına bir varlık olarak karşılamak). Kurmaca karakterlerle ilişki zorunlu olarak Ben–O'dur; onlar karşılık veremez, sınır koyamaz.

İlginç olan, bu projenin karakterlere **olabildiğince Ben–Sen'e yaklaşan nitelikler** vermeye çalışması: kişilik, geçmiş, "Hakkında" notu, kendi kelimeleri, sevdiği/sevmediği olaylar, sana karşı değişen güven ve kıskançlık. Bu, yazarın karakterleri sadece araç olarak değil, *birileri* olarak hissetmek istediğini düşündürüyor.

### 3.4 Duyguların nicelleştirilmesi
Güven 20'den başlıyor, Aşk 0'dan. "Kissing" olayı Güven +1, Aşk +5, Samimiyet +4. Bu, duyguların **birikimli, nedensel ve ölçülebilir** olduğu bir dünya görüşü: Sebep–sonuç zinciri, eşik geçilince tetiklenen olaylar.

Bu, felsefi olarak davranışçılığa (behaviorism) ve oyunlaştırılmış ilişki anlayışına yakın. Gerçek hayatta duygular bu kadar doğrusal değil: Bir öpücük bazen güveni artırır, bazen yıkar. Ama tam da bu belirsizlik yüzünden, ilişkinin **okunabilir ve hak edilebilir** olduğu bir model rahatlatıcıdır. Bu bir dünya görüşünden çok bir **dilek** olabilir: *"Keşke sevgi de böyle işleseydi: doğru şeyi yaparsan karşılığını alırsın."*

### 3.5 Simülakr
Baudrillard, kopyanın aslını geride bıraktığı ve "gerçekten daha gerçek" hale geldiği durumu *simülakr* diye adlandırır. Uygulama zaten bir başka uygulamanın (Amor) görünümünü kopyalıyor; içinde WhatsApp, iMessage, Instagram baloncukları var; mesajlar "yazıyor…" diye geliyor. Yani **gerçek bir mesajlaşmanın hissini** üretmek için gerçek mesajlaşmanın bütün işaretleri titizlikle taklit ediliyor.

Soru şu: Bu işaretler neden bu kadar önemli? Çünkü bir mesajın *gelmesi*, içeriği kadar duygusal bir olaydır. Proje, içerikten çok **bu "gelme" anının** peşinde gibi.

### 3.6 Oyun ve güvenli alan (Winnicott, Huizinga)
Winnicott'a göre oyun, iç dünya ile dış dünya arasında bir **ara alandır**; yaratıcılığın ve kendilik deneyiminin doğduğu yer. Huizinga'ya göre oyun, gündelik hayattan ayrılmış, kendi kuralları olan "sihirli bir çember"dir.

Bu proje tam olarak böyle bir çember: kendi kuralları, kendi zamanı, kendi ahlakı var ("18+, akrabalık yok"). Bu çerçevede fantezi keşfetmek sağlıklı bir şey olabilir; insanlar arzularını, korkularını ve sınırlarını çoğu zaman tam da bu tür güvenli alanlarda tanır.

### 3.7 Yasak olanın çekimi (Bataille)
Son eklemelerde üç tema öne çıkıyor: ⛪ **kutsal** (kilise, rahibeler, başrahibe), 🐍 **sadakat** (aldatma, gizli buluşmalar, Şüphe değeri) ve 💍 **evlilik** (Hotwife, kocanın izni, kural ihlali). Üçü de toplumsal olarak en güçlü yasakların etrafında dönüyor.

Georges Bataille, erotizmin özünü **yasak ve ihlal** ilişkisinde görür: Yasak arzuyu öldürmez, tam tersine onu yaratır; ihlal ise yasağı ortadan kaldırmaz, onu tamamlar. Bu yüzden kutsal ile erotik tarih boyunca iç içedir.

Burada dikkat çekici olan, ihlalin bile **kurallı** olması: Aldatmanın bir "Şüphe" sayacı var, Hotwife'ın "kocanın izni" ve "kural ihlali" değeri var. Yasak çiğneniyor, ama çiğnemenin de bir düzeni, bir bedeli, bir muhasebesi var. 1. bölümdeki ahlaki sınırlar (18+, akrabalık yok) ise yerinde duruyor. Yani bu, sınırsızlık değil; **seçilmiş** sınırların içinde, seçilmiş yasaklarla oynamak.

### 3.8 Borges'in haritası
Borges'in kısa bir metninde, bir imparatorluğun haritacıları o kadar titiz çalışır ki sonunda imparatorlukla **birebir aynı büyüklükte** bir harita yaparlar. Harita işe yaramaz hale gelir ve çölde parçalanır.

Bu proje bazen o haritaya benziyor: Bir sohbet uygulaması, kendi internetine, haberine, arama motoruna, okuluna, kütüphanesine, laboratuvarına sahip. Dünya, onu anlatan sistemle neredeyse aynı büyüklüğe ulaşıyor.

Ama Borges'in haritasıyla bir fark var: Bu harita işe yaramazlaşmıyor, çünkü amacı bir bölgeyi göstermek değil, **içinde yaşanmak.** Haritanın kendisi bölge oluyor. 3.5'teki simülakr fikrinin en uç noktası: Kopyalanan şey artık bir uygulama değil, bütün bir dijital yaşam.

### 3.9 Bakış ve karşı-bakış (Sartre)
Sartre, *Varlık ve Hiçlik*'te bakışı (le regard) anlatırken bir anahtar deliğinden bakan adamı örnek verir. Adam bakarken yalnızca bir gözdür, kendini unutur. Sonra koridorda ayak sesi duyar: Biri **onu** görmüştür. O an utançla kendine döner. Başkasının bakışı altında nesne olur; öteki ise o an gerçek bir özne olarak belirir.

👀 Süz özelliği bu sahnenin küçük bir versiyonu. Kullanıcı bakıyor, ama bakılan karakter bakıldığını **biliyor** ve tepki veriyor. 2.12'deki tanık konumunun güvenliği burada bilerek kırılıyor. Bakışın geri dönmesi, karakterin Ben–O'dan Ben–Sen'e (3.3) bir adım daha yaklaşması demek: Seni gören bir şey artık yalnızca bir nesne değildir.

### 3.10 Sadeleştirerek güçlendirmek (McCloud)
Scott McCloud, *Çizgi Romanı Anlamak*'ta şunu gösterir: Bir yüz gerçekçi çizildikçe belirli bir **kişiye** dönüşür; sadeleştikçe **herkese** dönüşür. Okur, basit bir yüze kendini ya da arzuladığı şeyi kolayca yansıtır. McCloud buna "sadeleştirerek güçlendirme" der.

Fotoğraftan anime çizime geçiş bu açıdan bir kayıp değil, bir kazanç olabilir. Fotoğraf her zaman tek bir kişidir, ve o kişi sen değilsin. Çizim ise hem herkes hem hiç kimse. Bu, 3.5'teki simülakr fikrini de tersine çeviriyor: Önceden proje gerçek görüntüleri kopyalıyordu; şimdi kopyalanacak bir aslı olmayan, **kökensiz imgeler** üretiyor.

### 3.11 Hafıza, unutma ve anlatı (Locke, Nietzsche, Ricoeur)
- **Locke:** Kişisel kimlik, hafızanın sürekliliğidir. Dünü hatırlayan, dünkü kişiyle aynı kişidir. 📔 Anılar defteri karakterlere tam olarak bunu veriyor: bir **süreklilik**, yani bir kimlik.
- **Nietzsche:** *Tarihin Yaşam İçin Yararı ve Sakıncası*'nda, hiçbir şeyi unutamayan bir insanın yaşayamayacağını söyler; unutma, sağlığın bir koşuludur. Önemsiz olanı unutan karakter hafızası (2.19 c), bu sezgiyi koda dökmüş gibi.
- **Ricoeur:** Kimlik bir anlatıdır; kim olduğumuzu, kendimiz hakkında anlattığımız hikâyeyle biliriz. Hikâye Modu'ndaki sabit karakterler (2.20) bu yüzden ötekilerden daha "kişi" hissettiriyor: Onların bir hikâyesi var, ve o hikâye **değişmiyor.**

Üçü birlikte şunu söylüyor: Bir öteki yaratmak için yalnızca bir ses yetmez; bir **hafıza**, bir **unutuş** ve bir **hikâye** gerekir. Proje bu üçünü de aynı on iki günde inşa etti.

### 3.12 Kentte yürümek (de Certeau)
Michel de Certeau, *Gündelik Hayatın Keşfi*'nde iki bakış ayırır: Bir gökdelenin tepesinden şehri bir harita gibi gören **tanrısal bakış**, ve aşağıda sokaklarda yürüyen, şehri adım adım yaşayan **yayanın bakışı.** Harita bir stratejidir; yürüyüş bir taktik, bir hikâye.

3.8'de projeyi Borges'in imparatorluk büyüklüğündeki haritasına benzetmiştim. Şehir sekmesi, o haritanın içine **inmek** gibi. Kullanıcı artık yukarıdan, yazar koltuğundan bakmıyor; kaldırımda yürüyor, köşeyi dönünce kime rastlayacağını bilmiyor. Demiurgos (3.1) kendi kurduğu kozmosun sokağına iniyor.

### 3.13 Yazarın ölümü, okurun doğuşu (Barthes)
Roland Barthes, 1967 tarihli ünlü denemesinde bir metnin anlamının yazarda değil **okurda** tamamlandığını söyler ve şöyle biter: *"Okurun doğuşu, Yazarın ölümü pahasına olmalıdır."*

Bu proje bu cümleyi neredeyse kelimesi kelimesine yaşıyor. Başlangıçta kullanıcı iki tarafı da yazan, mutlak bir yazardı. Sonra her sürümde yazarlığından bir parça bıraktı: Karakterin cevabını bota, olayları eşiklere, kendi sesini "Benim mesajlarım"a, sahneyi şehrin tesadüfüne. CarmenHub'da son adımı attı: Cümleleri başka bir el yazıyor, anlatıcının adı bile yok. Yazar kuralların içine çekildi; sahnede kalan **okur.**

Ama Barthes'ın yazarı tamamen ölür; buradaki yazar ise kuralları yazmaya devam ediyor. Belki doğrusu şu: Yazar ölmedi, **yasa koyucuya** dönüştü. Cümleleri bırakıp dilin kendisini (sözlüğü, temposu, yasak kalıpları) yönetiyor. 2.2'deki paradoks bir kez daha görünüyor: Kontrol bırakılıyor, ama bir üst katta yeniden kuruluyor.

### 3.14 Ovidius'un unutulan dizeleri ve tekinsiz vadi (Mori)
Pygmalion mitinin (3.2) çoğu zaman atlanan bir bölümü var. Ovidius, heykel daha canlanmadan önce Pygmalion'un ona ne yaptığını tek tek sayar: Ona hediyeler getirir, onu **giydirir**, parmaklarına yüzükler, boynuna uzun kolyeler takar, kulaklarına inciler asar. Galatea canlanmadan önce bir **gardırobu** olur.

Bu dönemdeki yaklaşık 170 kıyafet, küpeler, kolyeler, göbek zinciri ve "şunu giy" komutu bu dizelerin neredeyse birebir karşılığı. Giydirmek, bir bedene özen göstermenin ve onu "biri" yapmanın en eski yollarından biri.

Japon robot bilimci Masahiro Mori 1970'te bir gözlem yaptı: Bir yapay figür insana benzedikçe ona duyduğumuz yakınlık artar, ama **neredeyse insan** olduğu noktada birden tedirginliğe döner; buna *tekinsiz vadi* dedi. "Uzaylı", "maymun", "kare kafa" gibi düzeltme istekleri tam bu vadinin sözlüğü. Anime üslup ise vadinin güvenli tarafında durur: Gerçek olmaya çalışmadığı için tekinsiz de olmaz. Pygmalion heykelini canlandırmak istiyordu; bu kişi ise önce çizdiği yüzün **ürkütmemesini** istiyor.

### 3.15 Kendi amacı olan öteki (Kant)
Kant'ın insanlık formülü: *İnsanlığı, hem kendinde hem başkasında, hiçbir zaman yalnızca bir araç olarak değil, her zaman aynı zamanda bir amaç olarak gör.*

Kurmaca bir karakter tanım gereği bir araçtır; yazarı için yaratılır. İlginç olan, CarmenHub kurallarının bu durumu bilerek dengelemeye çalışması. "Kadının nedeni" kuralı, her karakterin kendi **amacı** olmasını şart koşuyor: Neden şimdi, neden onunla. Fantastik notu, gücü kadına veriyor ve "isteğiyle kullanır" diyor. Ego notunda meydan okumayı ve sınırını kadın koyuyor. Rekabette kazanan da kendi silahını seçiyor.

Bu, 3.3'teki Buber çizgisinin ahlaki yüzü. Buber, ötekini nasıl **karşıladığımızı** sorar; Kant ise ona nasıl **davrandığımızı.** Bu kütüphanede karakterler hâlâ yazarın elinden çıkıyor, ama her birine bir "kendi nedeni" yazılması, onları yalnızca araç olmaktan bir adım uzaklaştırıyor.

### 3.16 Kısıtın verimliliği (Oulipo)
1960'larda Fransa'da kurulan Oulipo grubu (Queneau, Perec, Calvino) edebiyatı bilerek koydukları **kısıtlarla** üretti. Perec bütün bir romanı "e" harfini hiç kullanmadan yazdı. Onlara göre kısıt yaratıcılığı boğmaz, tam tersine onu **tetikler**: Bilinen yol kapanınca bilinmeyen yollar açılır.

CarmenHub'ın yazım kuralları Oulipo'nun erotik bir akrabası gibi: Her kalıp en fazla bir kez, aynı sıfat aynı paragrafta iki kez geçmez, art arda iki hikâye aynı yapıyı kullanmaz, kapanış girişe döner, her şeyi sayan bir betik. 2.2 e'de kural dosyasının büyümesini "kendini şaşırtmanın en sofistike yolu" diye okumuştum. Burada aynı hamle dil düzeyinde: Kısıt, yazarı (ve yazdırdığı eli) tekrardan, yani **tahmin edilebilir olandan** koruyor.

---

## 4. Muhtemel değerler ve felsefe (özet)

Bu kişinin örtük felsefesi şöyle özetlenebilir:

1. **Dünya anlaşılabilir, yeter ki kuralları yazılsın.** Belirsizlik, yeterince ayrıntıyla evcilleştirilebilir.
2. **Tutarlılık bir saygı biçimidir.** Bir karakter kendi kişiliğine, bedenine, yaşına uygun konuşmalı.
3. **Arzu utanılacak değil, tasarlanacak bir şeydir.** Fantezi açıkça, sistematik ve hatta neşeyle (🐮 "Möö") ele alınıyor; bastırılmıyor.
4. **Seçimler geri alınabilir olmalı.** Hata yapmaya korkmadan keşfetmek.
5. **Yaratmak yetmez; karşılık almak gerekir.** Bütün sistemin nihai amacı, yazarın kendi dünyasından bir *cevap* duyması.
6. **Kurallar var olmalı, ama görünmemeli.** Düzen güven verir; görünür düzen büyüyü bozar. (2.10)
7. **Gerçek bir dünya, sen yokken de sürer.** Karakterlerin kendi ilişkileri, kendi geleceği olmalı. (2.12, 2.14)
8. **Hayır, sonun değil konuşmanın parçasıdır.** Öteki itiraz edebilmeli, ama itirazı bağı koparmamalı. (2.11)
9. **Yaşanan şey kayda geçmeli.** Anlatılmayan deneyim kaybolur. (2.16)
10. **Önce karşılaş, sonra konuş.** Bir ilişki bir yerde, bir bedenle başlar. (2.17)
11. **İmge bulunmaz, yapılır.** Sevilecek beden ödünç alınmaz, yontulur. (2.18)
12. **Öteki, iç hayatı ve hafızası olandır; hatta unutabilendir.** (2.19, 3.11)
13. **Bazı şeyler değişmemeli.** Rastgelelik oyun içindir; kimlik sabittir. (2.20)
14. **Az, bazen daha çoktur.** Neyi bırakacağını seçmek de yaratmaktır. (2.23)
15. **Yazmak bir zanaattir.** Güzel bir cümlenin de kuralları, ritmi, yasak kalıpları vardır. (2.25, 3.16)
16. **"Evet" sahnenin doruklarından biridir, engeli değil.** Büyü, gaz ya da güç rızanın yerini tutmaz. (2.27)
17. **Adını koy.** Makine gizlenir, arzu açıkça söylenir. (2.28)
18. **Her öteki kendi nedenine sahip olmalı.** (2.27, 3.15)
19. **Kurmaca, gerçeğe açılan bir kapıyı açık tutmalı.** (2.32)

İlk beş madde hâlâ geçerli. Ama 4. madde yumuşadı: Seçimler hâlâ geri alınabilir, ama artık bunun için kulise geçmek gerekiyor ve dünya, sonuçları olan bir yere dönüşüyor. Üçüncü sürümde 6. madde ise bedene kadar indi: Kurallar yalnızca arayüzde değil, çizilen bedenin eklemlerinde de görünmemeli.

Dördüncü sürümde 4. madde bir adım daha geriledi: Yazılı bir hikâye hiç geri alınamaz. 11. madde ise sınandı ve güçlendi: Daha hızlı bir yol (yapay zekayla 3D) önüne konduğunda bile beden elle yontuldu. 13. madde (bazı şeyler değişmemeli) anlatıcının kendisine uygulandı: Kütüphanedeki "ben" sabit ve adsız.

---

## 5. Son söz

Bu proje bana tek bir cümleyi düşündürdü:

> **Kendi dünyasını en ince ayrıntısına kadar kuran biri, aslında o dünyada kendisinin olmayan bir sesi duymayı umuyor.**

Bu kişi yetenekli, sabırlı, ayrıntıya düşkün ve arzusuyla barışık biri gibi görünüyor. İnsanları ve ilişkileri dikkatle gözlemliyor, onları anlamak için modelliyor. Belki de en derindeki motivasyon şu: **Kontrol edebildiği bir dünyada, kontrol edemediği bir şeyle; gerçekten karşılık veren biriyle karşılaşmak.**

### Beş gün sonra
13 Kasım'dan bu yana uygulama iki katına çıktı, ama yönü değişmedi; **netleşti.** O zaman kişi karşıdakini özgürleştirmeye çalışıyordu. Şimdi bunun için üç yeni yol deniyor:

1. **Makineyi gizlemek:** Kuralları yazan kişi, onları görmemeyi seçiyor.
2. **Ötekine söz vermek:** Karakterler fikir sunuyor, soru soruyor, kendi aralarında yaşıyor.
3. **Dünyaya ağırlık vermek:** Geri alınamayan sonuçlar, ileriye akan zaman, kayda geçen hikayeler.

İlk sürümün son cümlesi bir umudu anlatıyordu. Bu güncellemeye bakınca o umut biraz daha somutlaşmış gibi:

> **Kişi artık yalnızca kendisinin olmayan bir ses duymak istemiyor; kendisinin olmayan bir dünyada yaşamak istiyor. Sonuçları olan, sen yokken de devam eden, ama yine de kapısını her zaman açık bulacağın bir dünya.**

### On iki gün sonra
Bu dönemde yaklaşık 280 sürüm çıktı. Yön yine değişmedi, ama üç yeni hareket belirdi:

1. **Bedenlenme:** Ses → beden → şehir. Kullanıcı artık bir yerde duruyor, yürüyor, bakıyor ve bakılıyor. Karakterler de kendi elinden çıkmış, dikişsiz bedenlere kavuştu.
2. **İçsellik:** Öteki artık yalnızca cevap vermiyor ya da başlatmıyor; kendi dertleri, planları ve hatıraları var. Seni hatırlıyor, bazı şeyleri unutuyor.
3. **Olgunlaşma:** İlk kez budama, ilk kez sabit kimlikler, ilk kez "dene, beğenmezsen geri dön" bir tasarım alışkanlığı olarak. Biriktiren zihin seçmeye başladı.

Sarılma hipotezi ise zayıflamadı, kendi sitesine kavuştu.

İkinci sürümün son cümlesi bir dünyadan söz ediyordu. Bu güncellemeye bakınca o dünyada istenen şey biraz daha netleşmiş gibi:

> **Kişi artık yalnızca kendisinin olmayan bir dünyada yaşamak istemiyor; o dünyada tanınmak istiyor. Sokakta fark edilmek, yanında yürünmek, söylediklerinin hatırlanması. Bir zamanlar arzulanmak yeterliydi; şimdi istenen, bilinmek.**

### Bir ay sonra
İlk sürümden bu yana tam bir ay geçti. Son on üç günde yaklaşık 140 sürüm çıktı; ama bu kez en büyük iş uygulamanın içinde değil, yanında yapıldı. Üç yeni hareket var:

1. **Okura dönüş:** Şehirde yürüyen yaya, bir kütüphanenin okuruna dönüştü. Cümleleri başka bir el kuruyor, anlatıcının adı yok, hikâye değişmiyor. Ama beden hâlâ kişinin kendi elinden çıkıyor: Kelimeler devredildi, imge devredilmedi.
2. **Sınırların ilkeleşmesi:** Rıza artık bir ayar değil, her türün ilk maddesi. Büyü, gaz, sıkışmak, sözleşme; hepsi "evet"i atlamak yerine onu sahnenin ortasına koyacak şekilde yeniden yazıldı. Her kadının kendi nedeni var. Ve kapalı internetin bir kapısı ilk kez gerçek hayata, sağlığa ve korunmaya açıldı.
3. **Zanaat ve bakım:** Biriktiren, sonra budayan zihin, şimdi hem cümlenin ritmine özen gösteriyor hem de kurduğu dünyanın unutulmuş köşelerine. Kurallar artık duyguyu değil üslubu düzenliyor.

Sarılma hipotezi bu kez de zayıflamadı. Yüzlerce hikâyelik kütüphanenin ilk on hikâyesi sarılma olaylarından doğdu; sayfanın üstünde hâlâ "Sarılma olaylarından doğan hikayeler" yazıyor; en kalabalık ikinci kategori hâlâ 🫂 Sarılma. Bir mod, sonra bir site, şimdi bir kütüphanenin kökü.

Üçüncü sürümün son cümlesi bilinmekten söz ediyordu. Bu güncellemeye bakınca o istek bir biçim de bulmuş gibi:

> **Kişi artık yalnızca bilinmek istemiyor; anlatılmak istiyor. Adı olmayan bir "ben"in, her seferinde kendi nedeniyle "evet" diyen birine sımsıkı sarıldığı, eşikte bir an durup sonra bütün ağırlığı bıraktığı bir hikâye. Ve o hikâyeyi, yazarı değil okuru olarak yaşamak.**

---

## Genel özet

Dört sürüm boyunca (13, 18, 30 Kasım ve 13 Aralık) okunan şey, tek bir çizginin dört evresi:

| Evre | Kullanıcının konumu | Öteki | Dünya | Temel istek |
|---|---|---|---|---|
| **I. Yazar** (13 Kasım) | İki tarafı da yazan, her şeyi geri alabilen | Kurallarla konuşan bir karakter | Pişmanlıksız, geri alınabilir | Kendisinin olmayan bir **ses** duymak |
| **II. Tanık** (18 Kasım) | Makineyi kulise saklayan, izleyen | İnisiyatif alan, itiraz eden, kendi ilişkileri olan | Sonuçları olan, ileri akan | Kendisinin olmayan bir **dünyada** yaşamak |
| **III. Yaya** (30 Kasım) | Bir bedeni ve yeri olan, sokakta yürüyen, bakılan | İç hayatı, hafızası ve unutuşu olan | Mevsimleri, ailesi, hikâyesi olan bir şehir | O dünyada **tanınmak** |
| **IV. Okur** (13 Aralık) | Adı olmayan bir "ben"; cümleleri başkasına bırakan, bedeni elinden bırakmayan | Kendi nedeni olan, her adımda sözle "evet" diyen | Yazılmış ve değişmeyen hikâyeler; gerçeğe açılan bir kapı | **Anlatılmak** |

**Değişmeyen çekirdek:** Kontrol–kontrolsüzlük paradoksu (2.2). Kişi her şeyi kurallara bağlıyor, ama bütün bu kuralları karşısındakinin kendi elinden kaçması, onu şaşırtması için yazıyor. Rastgelelik, bot, eşikler, gizlenen makine, şehirdeki tesadüf, unutan hafıza ve başka bir elin yazdığı cümleler aynı amaca hizmet ediyor: **Gerçek bir öteki.** Dördüncü evrede paradoks bedenin en küçük anına, her hikâyede zorunlu olan **eşiğe** sığdı: Tam kopmadan önce tutmak, sonra kendi isteğiyle bırakmak.

**Sürekli güçlenen iz:** Sarılma. Önce bir mod, sonra olay dalgaları, sonra kendi sitesi, şimdi yüzlerce hikâyelik bir kütüphanenin kökü. Bütün yoğun içeriğin altında en tutarlı istek temas, yakınlık ve birlikte olmak.

**Kişi hakkında (olasılık olarak):** Sistem düşünen, gözlemci, ayrıntıya düşkün, arzusuyla barışık, mükemmeliyetçi ama budamayı ve bakmayı da öğrenen biri. Son dönemde sistem kurmaktan cümle kurmaya, yani üsluba yöneldi. Sınırlarını giderek daha açık, ilke düzeyinde yazıyor. Güvende olmak ile şaşırtılmak arasındaki gerilimi yaratıcı bir alanda çalışıyor. Bu bir kaçış da olabilir, bir prova da.

**Felsefi omurga:** Pygmalion (yontulan, giydirilen ve canlanması beklenen beden), Hegel, Buber ve Kant (ancak özgür ve kendi amacı olan bir öteki tanıyabilir), Bataille (seçilmiş yasaklar), Sartre (geri dönen bakış), Locke, Nietzsche ve Ricoeur (hafıza, unutma ve anlatıyla kurulan kimlik), Barthes (okurun doğuşu), Oulipo (kısıtın verimliliği).

**Tek cümleyle:** Kendi dünyasını en ince ayrıntısına kadar kuran bu kişi, o dünyada önce bir ses, sonra bir hayat, sonra onu **tanıyan** birini aradı; şimdi o karşılaşmanın **anlatıldığı** hikâyeyi okumak istiyor.
