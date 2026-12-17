  /* ---------- Ana sayfa ---------- */
  /* Ana sayfa bir site gibi: 📰 Lia'nın haber kartı → 💘 Eşleş → 🌐 Siteler → akış (🌹 Carmen.com ilanları arasında site reklamları).
   * Resim havuzu: hazır fotoğraf setleri + karakterlerin fotoğrafları. İlan sırası oturum boyunca aynı kalır, 🎲 ile değişir */
  const homePool = () => [...new Set([
    ...SETS.flatMap(s => [s.profile, ...(s.photos || [])].filter(Boolean).map(f => photoUrl(s, f))),
    ...chars().flatMap(c => [c.photo, ...(c.album || [])]).filter(u => u && !/^data:/.test(u))
  ])];
  // 📰 Lia'nın haberleri (en yeni üstte); href → ilgili kitap bölümü / sayfa
  // [simge, başlık, özet, bağlantı, (detay bölümleri [[ara başlık, metin]…]), (kategori)] · ilk haber manşet olur
  const HOME_NEWS = [
    ['🛡️', 'İzin soruları: "içine" ve "götüne boşalabilir miyim?"', 'Artık sevişirken de ona sorabilirsin: "İçine boşalabilir miyim?", "Götüne boşalayım mı?". Korunmuyorsa hamilelikten çekinir, bazen başka yer önerir: "Götüme boşal istersen ama içime olmaz 😏🍑". Götüne sorusunu anal tercihine göre cevaplar.', '#/kitap/soru/5', [
      ['🤰 Çekince', 'Korunma yoksa ya da geri çekilme istiyorsa: "İçime mi? Hamile kalırsam ne yaparız 😳", "Korkuyorum, riskli günlerimdeyim 😣". Hap alıyorsa ya da hamileyse rahat: "İçime, hap alıyorum 😈".'],
      ['🍑 Başka yer', 'Çekindiğinde yarı yarıya içine yerine başka yer önerir: anal ❤️ ya da nötrse arkasını, 💔 / 🚫 ise ağzını ya da göğüslerini.'],
      ['🔥 Sevişirken', 'İzin soruları artık sevişme cevaplarının arasında kaybolmuyor; "ben de geliyorum" yerine sorunun cevabını veriyor.'],
      ['🧪 Deney ve kitap', '🧪 Bot deneyinde soruyu yaz: korunmasına ve anal tercihine göre bütün cevaplar 💬 Ek baloncuklar\'da. ❓ Sorular Kitabı ve 💐 Övgü Kitapçığı\'nda anlatıldı.']], 'Yeni özellik'],
    ['🪬', 'Şehirde Oryantal Gazino ve oryantal sohbet teması', 'Şehrin eğlence caddesinde, Gazino ile Otel arasında altın kubbeli yeni bir bina var: Oryantal Gazino. Gece müşteriler ön masalarda dansözü izliyor, dansöz meslekli kızlar sahnede. Sohbetlere de bordo-altın 🪬 Oryantal teması geldi.', '#/sehir', [
      ['🏙️ Bina', 'Altın kubbe, hilal ve çatı kenarında şıngırdayan pullar. İçeride sahne, darbuka köşesi, masalar ve nargile. Dokununca CarmenOryantal açılır.'],
      ['🥁 Darbuka gecesi', 'Yeni şehir etkinliği: 21:00\'den gece 02:00\'ye kadar; boştaki kızlar oraya akar.'],
      ['🎨 Tema', '🎨 Tema penceresinde 🪬 Oryantal arka plan ve baloncuk. CarmenOryantal\'dan açılan sohbetler bu temayla başlar.']], 'Yeni özellik', [
      'Gece eğlence caddesinde yürüyorsun; altın kubbenin altında pullar şıngırdıyor, içeriden darbuka sesi geliyor.',
      'İçeri giriyorsun: ön masada tanıdık bir yüz el çırpıyor, sahnede zilli bir dansöz dönüyor.',
      'Dansözle sohbete geçiyorsun; ekran bordo ve altına bürünüyor, baloncukların altın gibi parlıyor.']],
    ['🪬', 'CarmenOryantal açıldı: dansöz ilanları ve oryantal doodle', 'Yeni dansöz sitesi: beş paket, her birinin sahne kimliği, kostümü ve sahnesi var. Gazino kulisinde darbuka solosu, saray odasında tül kanatlar, locada shimmy, Mısır odasında göbek dansı ya da aynalı stüdyoda birebir dans dersi. Booble\'ın logosu da bu hafta oryantal yapıyor.', '#/dans', [
      ['🎟️ Paketler', '🪙 Gazino Gecesi, 👑 Saray Gösterisi, ✨ Shimmy Gecesi, 🌀 Göbek Dansı, 🩰 Dans Dersi. Dokununca sohbet o mekânda, paketin saatinde başlar; açılış olayı ⚡ kısayolda.'],
      ['🎭 Sahne kimliği', 'Gazino dansözü, saray dansçısı, kulüp dansözü, Mısır dansçısı, dans hocası. Dans Dersi\'nde Dans Hocası – Öğrenci rolü de açılır.'],
      ['👗 Kostüm', 'Her paketin kendi oryantal kombini var; parçalar dansözün gardırobuna da girer.'],
      ['🎨 Doodle', 'Booble logosunda iki "o" 🪬 ve 💃 oldu: shimmy yapıyorlar, altın harfler kalça gibi sallanıyor, altta pul saçağı. Dokununca CarmenOryantal açılır.'],
      ['📚 Kitap', 'İnternet Kitabı\'nda yeni bölüm: 🪬 CarmenOryantal. Yeni sahne: 🩰 Dans Dersi.']], 'Yeni site', [
      'Booble\'ı açıyorsun; logodaki iki "o" kalça sallıyor, altında altın pullar şıngırdıyor. Dokunuyorsun ve CarmenOryantal açılıyor.',
      'Gazino Gecesi\'ni seçiyorsun. Sohbet gece 23:00\'te kuliste başlıyor; o zillerini çalarak sana doğru yürüyor.',
      'Dans Dersi\'nde kalçana pul şalı bağlıyor, aynanın karşısında shimmy öğretmeye çalışıyor; ikiniz de gülmekten duramıyorsunuz.']],
    ['🪬', 'Oryantal dans: 39 yeni olay ve 💃 Dans sayacı', 'Önce senin için dans ediyor: özel gösteri, kucağında shimmy, kemerine bahşiş, peçe oyunu, yedi peçe. Sonra dansı bırakmadan sevişiyorsunuz: kalça düşürme, içinde titreme, sekiz çizme, karın dalgası, darbuka temposu; önden ya da arkadan. 3 yeni kategori, 10 bitiş, 5 sahne ve 8 yeni kostüm parçası.', '#/kitap/olay/88', [
      ['💃 Dans sayacı', 'Her gösteri 💃 Dans\'ı bir kademe ısıtır: durgun, ısınıyor, kıvrak, trans. Oryantal seks ve bitişler ancak en az bir dans sonrası açılır; birkaç mesaj dans etmezse soğur.'],
      ['🪬 Gösteri', 'Yeni 🪬 Belly Dance Show kategorisi: Private Show, Lap Shimmy, Tip The Belt, Veil Game, Seven Veils, Belly Wave Kiss, Zil Tease.'],
      ['💃 Seks', 'Yeni 💃 Belly Dance Sex kategorisi: Hip Drop Ride, Shimmy Inside, Figure Eight, Camel Undulation, Lap Dance Sinking, Drum Solo Pound, Sword Balance… ve 6 anal varyant.'],
      ['💦 Bitişler', 'Shimmy Milk, Hip Drop Creampie, Figure Eight Drain, Grand Finale, Belly Pool, Coin Belt Drip, Veil Catch, Encore Flood…'],
      ['👗 Kıyafet', 'Zilli kalça şalı, tül dans eteği, baladi elbisesi, boncuk ve tribal sütyen, Isis kanatları, peçe, göbek zinciri; 6 yeni oryantal kombin. Coin Belt ve peçe olayları o parça üstündeyken olur.'],
      ['📚 Kitap', 'Olay Kitabı\'nda yeni bölüm: 🪬 Oryantal dans. CarmenEvents → 🎬 Sahneler → 🪬 Oryantal.']], 'Yeni olaylar', [
      'Işıkları kısıyor, darbukayı açıyor ve önünde dans etmeye başlıyor. Kalçası göz hizanda; pulları her harekette şıngırdıyor ve sohbetin üstünde 💃 ısınıyor yazıyor.',
      'Kucağına oturup dansını bırakmadan üstüne iniyor. Darbuka hızlandıkça sen de hızlanıyorsun; müzik durunca ikiniz birden duruyorsunuz.',
      'Sonra yere saçılan pulları birlikte topluyorsunuz. Bir tanesi eksik; onu senin göğsünde buluyor ve gülmekten duramıyor.']],
    ['🏆', 'Rekabet kişiden kişiye: CarmenChoise unutmuyor', 'Kızlar artık kime rakip olduklarını biliyor. CarmenChoise\'da elenen kız kazananı unutmuyor, ailede anne ile kızı, teyze ile yeğen de kardeşler gibi yarışıyor. Turnuvaya kör mod, tema, kapalı kart, teklif reddi, eşleşme ağacı ve aile turnuvası geldi.', '#/choise', [
      ['🏆 Rekabet', 'Her kızın her rakibine ayrı 0–5 sayacı var: Kıvılcım, Laf sokma, Yarış, Kapışma, Savaş. 7 gün sessiz kalırsa soğur.'],
      ['🌳 Aile', 'Anne, kızı, kardeş, teyze, yeğen: hepsi olanı öğrenince rekabete girer. "Ondan daha iyi miyim?" sorusuna cevabın söylenti olarak akrabasına ulaşabilir. Aile yemeğinde kimin yanına oturduğun da sayılır.'],
      ['👑 Choise', '🙈 Kör mod, 🎯 tema filtresi, 🎁 kapalı kart, ✕ teklif reddi, 🃏 joker, ⚔️ rövanş, 🌳 aile turnuvası, 🥈 finalist teselli teklifi, 🌳 eşleşme ağacı.'],
      ['📒 Söz defteri', 'Şampiyonun sözleri ona yazılır, sohbette sözünü hatırlatır. Geçmiş ve şampiyonluklar giriş ekranında.'],
      ['📚 Kitap', 'Grup Kitabı → 🌳 Aile bağları ve İnternet Kitabı → 👑 CarmenChoise güncellendi.']], 'Yeni özellik', [
      'Turnuvada onu eledin; ertesi gün sohbetine kırgın bir mesaj düşüyor: "Duydum, o kazanmış."',
      'Bir sonraki turnuvada ilk maçta yine karşılaşıyorlar; bu sefer bir teklif fazlasıyla geliyor.',
      'Aile yemeğinde yanına oturduğun kız gülümsüyor, kız kardeşi tabağını sertçe bırakıyor.']],
    ['🔢', 'Sohbet artık sayıyor', 'İçine kaç kez boşaldığın, hâlâ içinde olup olmadığın, ne kadar sıkı sarıldığınız, onun seni kaç kez sıktığı ve hangi vuruş tekniğini kullandığın artık sayılıyor. Durum kartında küçük bir çipte görünüyor (🍑🫙 1 yük · 🫂 sıkı) ve bazı olaylar ancak sayaç dolunca açılıyor.', '#/kitap/olay/90', [
      ['🫙 Dolu dolu', 'Kondomsuz her içine bitiş 🍑 önünü ya da 🍩 arkasını bir yük doldurur. Top It Up ve Brim Full ancak dolu iken; Slow Pour, Anal Pour ve sonrası olayları boşaltır.'],
      ['🫠 İçinde kal', 'Boşaldıktan sonra içinde kalırsan cılızlaşma olayları açılır; yeni bir pozisyon bu hâli bitirir.'],
      ['🫂 Sarılma ve 🫦 Sıkma', 'Her sarılma bir kademe sıkılaştırır, Hug Tighter Finish ancak kilitte. Her sıkma sayılır; sıkarken bitişler ancak en az bir sıkmadan sonra. Training Session Kegel\'ini artırır.'],
      ['🎚️ Teknik', 'Pulse Only, Full Length Strokes, Stop And Count, Edge And Hold, Grind Not Thrust tekniği seçer; Pulse Finish gibi tekniğe özel bitişler sadece o teknikten sonra.'],
      ['💧 Islaklık düzeldi', 'Plaj olaylarının ıslatması artık olay seçiciden ve kısayollardan seçince de işliyor (önceden sadece sahnelerde).'],
      ['📚 Kitap', 'Olay Kitabı\'nda yeni bölüm: 🔢 Durum sayaçları. Hangi olayın neyi artırdığı, neyi şart koştuğu ve neyi sıfırladığı canlı tabloda.']], 'Yeni özellik', [
      'İlk kez içine boşalıyorsun; "bir" diye sayıyor, gülümseyerek saymaya devam edeceğini söylüyor.',
      'Durum kartında küçük bir 🍑🫙 beliriyor. Bir kez daha, sonra bir kez daha; artık ağzına kadar dolu.',
      'Sarılmanız sıkılaştıkça 🫂 kilitleniyor; bırakmadan, nefes nefese birlikte geliyorsunuz.']],
    ['🌐', 'Her sitenin kendi kıyafeti', 'Sitelerin kızları artık sitesine özel kombinlerle geliyor: Gasino\'da krupiye yeleği ve altın VIP bunny, Klinik\'te lateks hemşire ve önü açık önlük, School\'da yurt tişörtü ve mezuniyet cüppesi, Massage\'da spa havlusu, Secret\'ta komşu sabahlığı, Fans\'ta yayın seti, Jobs\'ta avukat ceketi.', '#/figur', [
      ['🎰 Gasino ve 🩺 Klinik', 'Krupiye, VIP Bunny, Kokteyl garsonu, Jackpot; lateks hemşire, önü açık doktor önlüğü, pembe scrubs. Hasta önlüğü de hazır kombinlerde.'],
      ['🎓 School ve 💆 Massage', 'Ders asistanı, Amigo, Yurt gecesi, Mezuniyet; spa havlusu, saten kimono, bambu bikini.'],
      ['🐍 Secret, 🫦 Fans, 💼 Jobs', 'Otel trençkotu, Komşu sabahlığı, Ofis sırrı; Yayın seti, Cosplay, iki iç çamaşırı haul\'ü (Fans foto setlerinin başında); Sekreter, Avukat, Barista (mesai sonrası buluşmada).'],
      ['🚜 Farm', 'Kovboy kız, Sütçü kız, Ahır kızı gardıroba giriyor; hayvan rolleri kendi kostümleriyle kalıyor.']], 'Yeni özellik', [
      'Gasino\'da masasına oturuyorsun; bu gece tavşan kulakları yerine çıplak tenine saten bir yelek ve papyon giymiş.',
      'Klinikteki doktorun önlüğü açık; altında sadece dantel var, stetoskop boynunda.',
      'Her kız kendi kombinini taşıyor; arada sitenin eski kostümüyle de geliyor.']],
    ['👚', 'Studio\'da kıyafet seç', 'Carmen Studio\'nun alt barında yeni 👚 Kıyafet sekmesi: üstten çoraba her yuvayı tek tek seç, hazır kombin giydir. İstersen 👗 Style\'a göre moduna geç, üst ve alt tarzdan gelsin.', '#/figur', [
      ['🎯 Kıyafet seç', 'Üst, alt, elbise, sütyen, külot, çorap, tasma ve ayakkabı; listeler Günlük / İddialı / Kostüm diye gruplu.'],
      ['👗 Style\'a göre', 'Üst / alt / elbise seçtiğin tarzdan çizilir; seçtiklerin silinmez, geri dönünce gelir.'],
      ['👤 Kayıtlı karakter', 'Yukarıdan bir karakter seçersen onun gerçek kıyafeti değişir ve sohbette de onu giyer.']], 'Yeni özellik', [
      'Studio\'da onu seçiyorsun, elbisesini lateks catsuit yapıyorsun; sohbete dönünce aynı catsuit\'le karşılıyor seni.']],
    ['🕯️', 'Rahibe gardırobu', 'Rahibelere 8 yeni cübbe ve elbise: mini rahibe elbisesi, lateks cübbe, yanları bağcıklı cübbe, ıslanınca şeffaflaşan beyaz novis elbisesi, açık göğüslü günah gecesi body\'si, sırtı açık cübbe, korseli elbise ve düğmeli cübbe.', '#/kitap/kilise', [
      ['⛪ CarmenChurch', 'Rahibe olaya göre giyiniyor: Dua Sırası ve Kutsal Su → Masum novis, Yasak Meyve → Gizli günah, İtiraf Kabini → İtiraf odası, Sunak ve Tespih → Ayin gecesi.'],
      ['📿 Aksesuarlar', 'Tespih kemer, uzun gümüş haç kolye, beyaz dantel sütyen ve külot, beyaz jartiyerli çorap.'],
      ['🦇 Gothic', 'Gothic\'in Rahibe türü artık beş rahibe kombininden birini giyiyor.']], 'Yeni özellik', [
      'Kutsal su banyosunda novis elbisesi ıslanıyor; beyaz keten avatarında giderek şeffaflaşıyor.']],
    ['🦇', 'Gothic gece gardırobu', 'Gothic.com\'un her türü kendi iddialı kıyafetiyle ve görünüşüyle geliyor: vampirde kadife korse ve kırmızı göz, succubus\'ta lateks catsuit, boynuz ve yarasa kanatları, kedide lateks body ve kulaklar, kurtta yırtık deri.', '#/gothic', [
      ['👗 11 kıyafet', 'Vampir, Cadı, Mumya, Hayalet, Succubus, Kurt, Karanlık peri, Deniz kızı, Kara kedi, Slime ve Rahibe için ayrı kıyafet ve hazır kombin.'],
      ['💄 Görünüm', 'Türe göre saç rengi ve modeli, göz rengi, ten tonu, koyu ruj ve oje, ağır makyaj; kulak, kuyruk, boynuz ve kanatlar.'],
      ['🖤 Ortak parçalar', 'Çivili choker, platform çizme, deri jartiyer ve file çorap, lateks pelerin.'],
      ['🖼️ Portreler', 'Aynı resmi paylaşan ilanlar artık kendi portresiyle çiziliyor; üç ilanda aynı görünüm kalmadı.']], 'Yeni özellik', [
      'Gece yarısı vampir kontesin ilanını açıyorsun; avatarında kırmızı gözler, küt siyah kâkül ve yırtmaçlı saten etek var.']],
    ['☀️', 'Yaz koleksiyonu ve 4 rol kostümü', 'Gardıroba 22 yaz parçası geldi: kelebek ve metalik bikiniler, oyuk monokini, sırtsız mayo, mikro şort, file etek, bilek halhalı. Psikolog, dans, fizyoterapi ve gazino rollerinin de artık kendi kostümü var.', '#/kitap/yaz', [
      ['👙 Yaz parçaları', 'Bikini üstleri ve altları, mayolar, rüzgâr elbisesi, ıslak kolsuz üst, zincir kemer, uyluk zinciri; 15 yeni yaz kombini.'],
      ['🎭 Rol kostümleri', 'Gazino tavşan kostümü, psikolog, dansçı ve fizyoterapist kıyafetleri; o rol başlayınca kendiliğinden giyiliyor.']], 'Yeni özellik', [
      'Plajda metalik gümüş bikinisi güneşte parlıyor, bileğinde ince bir halhal.']],
    ['🦵', 'Figürler daha doğal', 'Avatarlarda kalça ile bacak, omuz ile kol artık yumuşakça birleşiyor; oturunca uzun etek dizlerin üstünden dökülüyor, etek ve elbise yürürken dalgalanıyor.', '#/figur', [
      ['🦴 Eklemler', 'Kalça-bacak ve omuz-kol geçişleri gövdeye karışıyor; oturma, çömelme ve diz çökme pozlarında da.'],
      ['👗 Kumaş', 'Etek ucu dalga gibi hareket ediyor, kalçayı biraz geriden takip ediyor; dans ederken açılıyor. Yırtmaçtan bacak doğru görünüyor, laboratuvar önlüğü otururken bacağın üstüne düşüyor.'],
      ['🎌 Anime yüz', 'Yandan bakışta çene daha küçük, yüz daha anime.']], 'Düzeltme', [
      'Dans ederken eteği kalçasının peşinden savruluyor; durunca yavaşça yerine oturuyor.']],
    ['💙', 'CarmenFans teması', 'CarmenFans\'a beyaz ve gök mavisi kendi teması geldi; sohbetler için de CarmenFans ve CarmenFans gece temaları var.', '#/fans', [
      ['🎨 Tema', 'Ayarlar → tema seçiminde 💙 Fans. Gece modunda antrasit.']], 'Yeni özellik', [
      'Fans sayfası açılınca her şey gök mavisi; sohbet balonları da aynı renkte.']],
    ['🛠️', 'Kıyafet çizimleri düzeldi', 'Hazır kombinler ve "Hepsini çıkar" artık avatarda doğru görünüyor: plaj ve iç çamaşırı kombinlerinin üstüne tarzın kıyafeti çizilmiyor. Dantel sütyenlerin dokusu tene taşmıyor, göbek normal bel pantolon ve eteğin altında kalıyor.', '#/figur', [
      ['👙 Kombinler', 'Plaj · …, Kalp bantlar, Altın zincirler gibi üstü / altı boş kombinlerde avatar artık bikini ya da iç çamaşırıyla çiziliyor; önceden tarzına göre bir üst giydiriliyordu. 🫣 Hepsini çıkar da iç çamaşırıyla gösteriyor.'],
      ['🎲 Rastgele kıyafet', 'Gardırobunda üst ya da alt kalmayan karakter rastgele kombinde elbise giyiyor; o da yoksa tarzına göre giyinik kalıyor, iç çamaşırıyla kalmıyor.'],
      ['🧵 Dantel ve göbek', 'Dantel sütyenlerin deseni fincan kenarında bitiyor. Göbek ve göbek piercing yalnız bel açıkken (alt giyim yok ya da alçak bel) görünüyor.'],
      ['💧 Islak kumaş', 'Sırılsıklamken şeffaflaşan parçalar artık tamamen kaybolmuyor; kumaş hafifçe görünüyor.']], 'Düzeltme', [
      'Onu Plaj · O-halka kombiniyle giydiriyorsun; avatarında artık turuncu bikinisi ve altın halkaları var, üstünde tişört yok.',
      'Kot giymişken göbek piercing\'i kotun altında kalıyor; alçak bel kotta ise sallantısı görünüyor.']],
    ['💎', 'Yeni takılar', 'Oluştur → 👓 Accessory ve ✨ Marks\'a 19 takı geldi ve hepsi figürde çiziliyor: sallantılı ve inci küpe, kulak kafesi, kıkırdak piercing; inci, harf ve katmanlı kolyeler, kalp madalyon, gösterişli gerdanlık; septum, dudak ve kaş piercing; göbek zinciri, sallantılı göbek piercing; meme ucu halkası ve zinciri.', '#/figur', [
      ['👂 Kulak', 'Sallantılı damla küpe (yürürken sallanır), inci küpe, kulak kafesi, kıkırdak piercing dizisi.'],
      ['📿 Boyun', 'İnci kolye, harf kolye (adının baş harfi), kalp madalyon, katmanlı zincir, taşlı gösterişli gerdanlık.'],
      ['👃 Yüz', 'Septum halkası, dudak piercing, kaş piercing. Dil piercing de artık dilini çıkarınca görünüyor.'],
      ['🌟 Bel', 'İki sıra göbek zinciri (alt giyim yokken), sallantılı göbek piercing (alçak bel kotla da görünür). Göbek artık normal bel pantolon ve eteğin altında kalıyor.'],
      ['🔥 İddialı', 'Meme ucu halkası, iki halka arası zincir; Meme piercing de artık çiziliyor. Kıyafet örter, çıplakken ya da şeffaf kıyafette görünür.']], 'Yeni özellik', [
      'Yürürken sallantılı küpeleri hafifçe sallanıyor.',
      'Boynundaki harf kolyede adının baş harfi parlıyor.',
      'Şeffaf gecelikten meme ucu zinciri seçiliyor.']],
    ['🔥', '22 parça daha iddialı', 'Gardırobun en cesur rafı: ıslanınca şeffaflaşan beyaz tişört, gömlek ve yazlık elbise; göğüs altı kesik, yanları bağcıklı, sırtı kalçaya kadar açık elbiseler; whale tail kot, chaps, kemer etek; açık göğüslü ve jartiyerli body, göğüs ve uyluk harness.', '#/figur', [
      ['💧 Islanınca şeffaf', 'Beyaz ince tişört, beyaz erkek gömleği ve beyaz yazlık elbise sohbetteki ıslaklıkla (💧 1–3) avatarda giderek şeffaflaşıyor.'],
      ['👗 Elbiseler', 'Göğüs altı kesik, yanları açık bağcıklı, sırtı kalçaya kadar açık, altın zincir örgü mini, kurdele sargı, çift yırtmaçlı maksi, şeffaf panelli lateks.'],
      ['👚 Üst ve alt', 'Mikro crop, önden düğümlü gömlek, kol oyukları derin tank top; kemer etek, alçak bel kot (tanga ipleri görünür), arkası ve önü açık deri chaps.'],
      ['🩱 Body ve aksesuar', 'Yüksek kesim 80\'ler body, açık göğüslü dantel body, jartiyerli body, arkası dikişli uyluk çorabı, deri uyluk harness, deri göğüs harness.'],
      ['🧥 Hazır kombinler', 'Islak tişört, Senin gömleğin, Beyaz yazlık, Underboob gecesi, Açık sırt, Whale tail, Kemer etek, Kovboy gecesi, 80\'ler aerobik, Açık göğüslü body, Jartiyerli body, Deri harness.']], 'Yeni özellik', [
      'Senin beyaz gömleğinle duştan çıkıyor; ıslak kumaş göğsüne yapışmış, avatarında her şey belli.',
      'Arkasını dönüyor; lacivert elbisenin sırtı kalçasının başına kadar açık.',
      'Alçak bel kotunun üstünden tangasının ipleri kalçalarına doğru çıkıyor.']],
    ['👙', '12 sütyen, 13 bikini', 'İç çamaşırı çekmecesi doldu: straplez, plunge, kafes, longline, raf sütyen, kalp göğüs ucu bantları, altın zincir sütyen ve daha fazlası. Plajda tek omuz, O-halkalı, underboob, tığ işi, holografik, zincirli bikiniler ve suya girince şeffaflaşan beyaz bikini var.', '#/figur', [
      ['👙 Sütyenler', 'Straplez, derin V (plunge), saten, ön kopçalı push-up, kafes, longline dantel, açık uçlu raf sütyen, kalp göğüs ucu bantları, altın zincir sütyen, leopar, tığ işi bralet, fırfırlı bralet.'],
      ['🏖️ Bikiniler', 'Tek omuz, çapraz bantlı, O-halkalı, underboob, tığ işi, fırfırlı, leopar, holografik, tokalı, zincir askılı, retro yüksek bel, şeffaf PVC; çoğunun kendi altı var. Hepsi plaj olaylarının bikini kapılarından geçiyor.'],
      ['💧 Islak beyaz bikini', 'Kuruyken masum beyaz bir bikini. Sohbette ıslandıkça (💧 1–3) avatarda giderek şeffaflaşıyor.'],
      ['🧥 Hazır kombinler', '13 plaj kombini (Plaj · tek omuz … Plaj · ıslak beyaz) ve 4 iç çamaşırı kombini: Kalp bantlar, Raf ve jartiyer, Longline gece, Altın zincirler. Profil → 👗 Giydir\'de.']], 'Yeni özellik', [
      'Onu plaja çağırıyorsun; beyaz bikinisiyle denize giriyor, çıktığında kumaş tenine yapışmış, avatarında her şey belli.',
      'Ön kopçalı sütyeninin kopçasına parmağını koyuyorsun; tek tıkla iki kupa iki yana açılıyor.',
      'Altın zincir sütyeninin sarkan zincirleri her adımında şıngırdıyor.']],
    ['💋', '22 iddialı ve transparan parça', 'Gardıroba 10 iddialı ve 12 transparan parça daha geldi: bandaj elbise, halter bluz, deri hot pants, bağcıklı tayt, altın vücut zinciri; pullu çıplak elbise, file body, şeffaf PVC yağmurluk, şeffaf pijama ve daha fazlası. Saydam kumaşların altındaki iç çamaşırı çizimde görünüyor.', '#/figur', [
      ['💋 İddialı parçalar', 'Bandaj elbise, tek omuz mini elbise, korse elbise, halter yaka sırtı açık bluz, mikro mini etek, deri mini şort, kesik paça kot şort, yanları bağcıklı deri tayt, kırmızı vinil mini etek, altın vücut zinciri.'],
      ['🫧 Transparan parçalar', 'Pullu çıplak elbise, çiçek işlemeli tül elbise, şifon gecelik ve sabahlık, şeffaf plaj kaftanı, file body, file crop top, fiyonklu organze bluz, şeffaf dantel tayt, şeffaf PVC mini etek, şeffaf PVC yağmurluk, şeffaf saten pijama, fiyonklu tül külot.'],
      ['✏️ Çizimde', 'Halter yaka boyna bağlanıyor, kot şortun paçası saçaklı, taytın yanındaki bağcıklardan ten görünüyor, vücut zinciri göğüslerin arasından bele iniyor. Şeffaf yağmurluğun altından giydikleri görünüyor.'],
      ['🧥 Hazır kombinler', 'Çıplak elbise, Bandaj gecesi, Korse elbise, Kulüp, File gece, Kesik şort, Plaj kaftanı, Şeffaf pijama, PVC yağmurluk. Profil → 👗 Giydir\'de.']], 'Yeni özellik', [
      'Ona Kulüp kombinini giydiriyorsun: sırtı açık halter bluz, ışıkta parlayan kırmızı vinil etek ve file çoraplar.',
      'Şeffaf PVC yağmurluğunu giymiş kapıda duruyor; plastiğin altından dantel iç çamaşırları ve jartiyeri görünüyor.',
      'Çıplak elbisesinin pulları ışıkta parlıyor; ten rengi tülün altında yalnızca altın zinciri seçiliyor.']],
    ['👗', '26 yeni kıyafet', 'Gardırop büyüdü: 8 iddialı parça, 6 transparan parça ve 12 kostüm geldi. Babydoll geceliğin eteği, tül elbise, file tulum ve şeffaf gömlek çizimde de şeffaf; altındaki iç çamaşırı görünüyor. Kimono, hanbok, sari, dirndl, idol, bale, Noel Baba ve kayak tulumu gibi kostümler de var.', '#/figur', [
      ['💋 İddialı', 'Dar mini elbise, kruvaze elbise, pul payetli parti elbisesi, kesikli body, şeffaf dantel teddy, babydoll gecelik, örgü bacak ısıtıcı, çizgili diz üstü çorap.'],
      ['🫧 Transparan', 'Tül gece elbisesi, file mini elbise, şeffaf dantel sabahlık, şeffaf tül etek, şeffaf gömlek, file tulum. Saydam kumaşın altındaki iç çamaşırı figürde görünüyor.'],
      ['🎭 Kostümler', 'Kimono, denizci üniforması, hanbok, sari, dirndl, idol sahne kostümü, bale mayosu ve tütü, buz pateni elbisesi, Noel Baba kostümü, kunoichi, kayak tulumu, sarı yağmurluk.'],
      ['🧥 Hazır kombinler', 'Parti gecesi, Babydoll gecesi, Şeffaf gece, File ve tül, Kimono, Denizci üniforması, İdol sahnesi, Bale, Noel hediyesi, Kayak evi. Profil → 👗 Giydir\'de.']], 'Yeni özellik', [
      'Ona babydoll\'unu giydiriyorsun; dantel kupaların altında tül etek ışıkta saydamlaşıyor.',
      'Noel hediyesi kombinini seçiyorsun: kırmızı kürklü elbise, sivri şapka ve altında kırmızı jartiyer.',
      'Carmen Studio\'da hanbok\'u deniyorsun; kısa pembe ceketin altında kocaman kırmızı etek yere kadar iniyor.']],
    ['🎭', 'Her kızın kendi yüzü', 'Yüzler artık birbirine benzemiyor. Her karakterin göz aralığı, göz boyu ve eğimi, kaşları, ağzı ve burnu kendine özgü; yüz şekli ve göz şekli farkları daha belirgin. Göz parlaması, kirpik, kâkül ve dinlenme ifadesi de kızdan kıza değişiyor.', '#/figur', [
      ['🎭 Kendine özgü yüz', 'Göz aralığı, göz yüksekliği, göz boyu ve eğimi, kaş açısı ve kalınlığı, ağız eni ve yeri, burun yeri ve çene boyu her karakterde biraz farklı. Seçtiğin özellikler aynen kalıyor, bunlar üstüne ekleniyor; aynı kız her açılışta aynı görünüyor.'],
      ['🙂 Belirgin özellikler', 'Round gözler gerçekten iri ve yuvarlak, Upturned gözler çekik, Monolid ince; Long yüz uzun, Round yüz dolgun, Square çene köşeli.'],
      ['✨ Ayrıntılar', 'Göz parlaması klasik, çift nokta, yıldız, kalp ya da dikey oval; bazı kızlarda alt kirpik ya da uzun kanat var. Ben ve çillerin yeri de kızdan kıza değişiyor.'],
      ['💫 Dinlenme ifadesi', 'Kişiliği yüzüne yansıyor: Neşeli hafif gülümser, Utangaç kızarır, Alaycı yarım güler, Soğuk ve Flörtöz göz kapaklarını indirir, Meraklı kaşlarını kaldırır.'],
      ['💇 Kâkül ve ahoge', 'Yeni ön saçlar: Perde kâkül, Yana tarama, Seyrek kâkül. Bazı kızların tepesinde yukarı kıvrılan bir tutam (ahoge) var. Carmen Studio → Oluştur\'da ön saçtan seçebilirsin.']], 'Yeni özellik', [
      'Rehberi açıyorsun; avatarlara bakınca kimin kim olduğunu saçından önce yüzünden tanıyorsun.',
      'Utangaç kızın yanakları sen daha yazmadan pembe; alaycı olan dudağının bir köşesiyle gülüyor.',
      'Carmen Studio\'da ön saçı Perde kâkül yapıyorsun; tutamlar ortadan ayrılıp şakaklarına kıvrılıyor.']],
    ['📸', 'Fotoğraflar artık çizim', 'Sohbette gelen fotoğraflar artık yazı değil, çizim: karakter kendi görünüşüyle, türe göre pozda, mekana göre sahnede. Anlatım kaybolmadı; köşedeki ⓘ\'ye dokununca açılıyor. CarmenFans gönderileri de aynı, videoların listede canlı önizlemesi var.', '#/fotodeney', [
      ['💬 Sohbette', 'Fotoğraf kartında çizilmiş kare, altında mekan · 🔥 seviye ve başlık. ⓘ dekoru, pozu ve bedeni anlatır. Açık seviyeler çizimde iç çamaşırı, bikini ya da bornozla örtülü.'],
      ['🫦 CarmenFans', 'Gönderilerde ⓘ "📸 ne yapıyorum" satırını ve anlatımı açar; foto setleri de aynı düzende. Videoların yanında küçük canlı önizleme oynuyor, dokununca izlersin.'],
      ['🧪 Foto Deneyleri', 'Her karenin yanında 🖼️ Çiz düğmesi; altındaki satır karenin poz / kadraj / sahne / kıyafetini gösterir. Mekanlarda çizim sahnesi yazıyor.'],
      ['📚 Foto Kitapçığı', 'Yeni bölüm: 🖼️ Çizim ve ⓘ anlatım. Hangi tür hangi kadrajda, hangi mekan hangi sahnede.']], 'Yeni özellik', [
      'Ona "aynada bir selfie at" yazıyorsun. Birkaç saniye sonra gelen kartta banyo aynasının önünde, telefonu elinde, kendi saçı ve teniyle çizilmiş.',
      'Köşedeki ⓘ\'ye dokunuyorsun: buğulu aynayı, havlunun kaydığı omzunu ve göğüs bedenini anlatan satırlar açılıyor.',
      'CarmenFans\'ta sevdiğin kızın sayfasına giriyorsun; özel içerikteki videoların yanında o, küçük bir karede dans ediyor.']],
    ['🎨', 'Carmen Studio açıldı', '2D figür deneyi artık kendi sitesi: Carmen Studio. Sayfa kaymıyor; altta altı düğme var, sahne ekranın tamamını kaplıyor. Oluştur\'da her seçeneğin "—" (hiçbiri) hâli, pozisyon çizimlerinde ikinci figür ve hareket okları geldi.', '#/figur', [
      ['🧍 Altı düğme', 'Poz, İfade, Görünüm, Oluştur, Portre ve Sokak. Düğmeye basınca sadece o panel açılır.'],
      ['✏️ Oluştur', 'Her açılır menüde "—": saç modeli, üst, alt, ayakkabı, ön saç… Sütyen ve külot "—" ise hiç giymiyor.'],
      ['🫥 Çıplak görünüm', 'Görünüm\'de 🫥 Çıplak seçeneği. Sohbet ve şehir eskisi gibi iç çamaşırıyla çiziyor.'],
      ['🖼️ Pozisyon çizimleri', 'Olay ⓘ penceresinde 70 pozisyon çizimi: sen mor figürsün, temas yeri yanıp söner, ok hareketi gösterir.']], 'Yeni site', [
      'Booble\'dan Carmen Studio\'ya giriyorsun. Kızın ortada, büyük; alttan 😊 İfade\'ye basıp göz kırptırıyorsun.',
      'Oluştur\'da ayakkabıyı "—" yapıyorsun, çıplak ayak kalıyor; ön saçı "—" yapınca saçı geriye taranıyor.']],
    ['👗', 'Yeni saçlar, kıyafetler, pozlar', 'Figürler bir tur daha güzelleşti: 13 yeni saç modeli ve saç boyası, gelinlikten lolitaya yeni kıyafetler, 6 yeni poz, daha belirgin göğüsler, düzgün yan görünüm ve her profilde bir arka plan.', '#/figur', [
      ['🎀 Saç', 'Afro, Box Braids, Space Buns, Twin Tails, Side Ponytail, Drill Curls, Crown Braid, Fishtail, Hime, Wolf Cut, Bubble Ponytail, Wet Slicked, Messy Bun; 🌈 Hair Dye: ombre, iki renk, peekaboo, röfle.'],
      ['👗 Kıyafet', 'Gelinlik, cinyaka, flamenko, trençkot, oyuk elbise, lolita, tulum, salopet, neon body, kahraman kostümü, amigo kostümü, şalvar. Kıyafetlerde dikiş, biye ve kırışık ayrıntıları var.'],
      ['📸 Pozlar', 'Eğilip bakma, yukarıdan selfie, ayna selfiesi, masaya yaslanma, yüzüstü ayak sallama. Duruş daha doğal: ağırlık bir bacakta, kollar gevşek.'],
      ['🏞️ Arka plan ve yüz', 'Profil resimleri artık düz renk değil, her kızın kendi arka planı ve ışığı var. Anime yüzü daha yuvarlak, gözler daha parlak; memleket burun, dudak ve kaşa da yansıyor. Ben → Ayarlar\'da 🎌 Anime renk teması.']], 'Yeni görünüm', [
      'Profil kartını açıyorsun: arkasında mutfağı var, pencereden gelen ışık bir omzuna düşüyor.',
      'Ona gelinlik giydiriyorsun; tül katmanları yere kadar iniyor, duvağı omzunda.']],
    ['📜', 'Hikaye karakterleri hikayeye benziyor', 'Hikaye modundaki dokuz karakter artık hikayesindeki gibi çiziliyor: Marte kızıl kıvırcık saçlı, hırka ve taytla; Salma sarı topuzlu, blazer ve kalem etekle. Görünüşleri sabit, her açılışta aynı.', '#/hikayeler', [
      ['🧍 Dokuz görünüş', 'Elisa gözlüklü ve at kuyruklu, Leire kırmızı mini elbiseli, Clara platin kısa saçlı ve choker\'lı, Viola bordo triko elbiseli, Alisa kızıl dalgalı saçlı.'],
      ['🔒 Sabit', 'Saç, ten ve göz her yüklemede hikayeye göre düzeltilir; kıyafet de görünüşle birlikte güncellenir.']], 'Düzeltme', [
      'Hikayeyi açıyorsun; Marte\'nin avatarında kızıl bukleleri, üstünde hırkası var. Ertesi gün açtığında da aynı.']],
    ['🎌', 'Karakterler artık anime', 'Bütün karakterler yeni anime stiliyle çiziliyor: iri parlak gözler, cel gölge, renkli kontür ve canlı renkler. Yüz şekli, göz, burun, kaş, elmacık, çene, saç dokusu ve saç modeli artık seçilebiliyor; 18 ifade onun o anki hâline göre değişiyor.', '#/figur', [
      ['🎌 Anime stili', 'İri gözler, ince kaşlar, minik burun, küçük ağız, taramalı yanak kızarması; saçta ışık halkası ve sivri tutamlar. 🧪 2D figür\'den 📷 Gerçekçi stile dönebilirsin.'],
      ['🙂 Yüz özellikleri', 'Oluştur → 📏 Görünüş: Face Shape, Eye Shape, Nose, Brows, Cheekbones, Chin, Hair Texture, Hairstyle. Profil kartında 🙂 Yüz ve 🎀 Saç modeli satırları var.'],
      ['😊 İfadeler', 'Gülme, kahkaha, göz kırpma, utanma, şaşkınlık, ağlama, kızgınlık, uyku… Avatar ve kapak onun o anki hâline göre: kırgınsa üzgün, Zevk\'i yüksekse kızarmış.'],
      ['🍓 Meisove kızları', 'Her meyve ve içki kızının kendi görünüşü var: limon dilimi toka, çilek tacı, üzüm salkımı, arı antenleri, sombrero, inek kulakları.'],
      ['🎨 Her yerde çizim', 'Fotoğraflar kalktı: profil, albüm, dergi, kitap bölümleri ve haberler Carmen çizimleriyle.']], 'Yeni görünüm', [
      'Profilini açıyorsun: karşında iri gözlü, parlak saçlı bir anime kızı gülümsüyor. Saçı dalgalı, topuz yapmış; yanakları hafif pembe.',
      'Sohbette ona kırıcı bir şey yazıyorsun; avatarına dönünce yüzünün düştüğünü görüyorsun. Özür dileyince yeniden gülüyor.',
      'Meisove\'a giriyorsun: Çilek Kız\'ın saçında yeşil yaprak taç, Bal Kız\'ın başında iki arı anteni var.']],
    ['💋', '48 poz, her açıdan', 'Karakterler artık önden, ¾ açıdan, yandan ve arkadan poz veriyor: pin-up, kavis, omzunun üstünden bakış, çömelme, diz çökme, bacak kaldırma… Ana sayfada herkes farklı pozda, dergi kapakları çekici çekimler.', '#/dergi', [
      ['📸 Yeni pozlar', '48 poz: günlük pozlar, çekici pozlar, yandan 6, arkadan 3 ve ¾ açıdan 2 poz; her birinin kendi el hareketi ve ifadesi var.'],
      ['🔙 Arkadan', 'Sırt, kalça çizgisi, sütyen bandı, kotun arka cepleri; başı omzunun üstünden sana dönük.'],
      ['📖 CarmenMag', 'Kapaklar ve iç sayfalar çekici bir fotoğraf çekimi: iç çamaşırı, bikini ya da mini elbise; stüdyo, otel ya da plaj.'],
      ['👗 Soyunma', 'Sohbette soyunduğunda avatarı ve kapağı da öyle görünüyor. 🧪 2D figür\'de 👚 Üstünü çıkar, 🩲 İç çamaşırı ve 👙 Bikini düğmeleri var.'],
      ['🏠 Ana sayfa', 'Pozu seçilmemiş her kız kendine özgü bir pozda; albümde 16 farklı poz.']], 'Yeni özellik', [
      'Ana sayfada kartlara bakıyorsun: biri pin-up pozunda göz kırpıyor, biri arkasını dönmüş, omzunun üstünden gülümsüyor.',
      'Bu ayın CarmenMag kapağında kapak kızı dantel iç çamaşırı ve jartiyerle, otel odasında kavisli bir pozda.',
      'Sohbette "üstünü çıkar" diyorsun; profil resmine baktığında sütyeniyle duruyor.']],
    ['⚡', 'Şehir akıcı', 'Şehir ve 2D figür deneyi artık kasmıyor: küçük figürler bir kez çizilip tekrar kullanılıyor, uzaktaki ayrıntılar atlanıyor. Eller de küçüldü, yüzler inceldi.', '#/sehir', [
      ['🏙️ Şehir', 'Şehirdeki her figür hareket karesi başına bir kez çiziliyor; aynı kare gelince kopyalanıyor. Figür başına çizim süresi 50 kattan fazla kısaldı.'],
      ['🧪 2D figür', 'Portre ızgarası parça parça doluyor, alt şeritler ekranda değilken çizilmiyor, portre arka planları önbellekte.'],
      ['✋ Eller ve yüz', 'Eller anime oranına küçüldü, çeneler incelip narinleşti; yandan pozlarda yüzü sana dönük.']], 'Düzeltme', [
      'Şehirde kalabalık bir caddede yürüyorsun; onlarca kız yürüyor, ekranda kasma yok.',
      '🧪 2D figür sayfasını açıyorsun; 48 pozun portreleri birer birer beliriyor, sayfa donmuyor.']],
    ['🧩', 'Seni daha iyi anlıyor', 'Karakter artık anlamadığı mesajda konuyu değiştirmiyor: soru mu, duygu mu, hangi konu, ona bakıp cevap veriyor. Sorularına "evet ama…", "belki" ya da "sen?" diye cevap verebiliyorsun; aynı soruyu tekrar sorarsan ilk cevabını hatırlıyor.', '#/kitap/yedek/5', [
      ['🧩 Anlamadığında', 'Mesajın soru mu, kendini mi anlatıyorsun, üzgün mü mutlu mu, iş, okul, yemek, müzik, tatil gibi 16 konudan hangisi; ona uygun cevap. İkinci kez de anlamazsa ne demek istediğini soruyor.'],
      ['🤔 Onun sorularına', '"Evet ama önce duş alalım" dersen şartını onaylıyor; "belki" dersen kararsızlığına tepki veriyor; "sen?" dersen önce kendi tarafını söylüyor. Açık uçlu cevabına da dönüyor.'],
      ['🧠 Tekrar sorarsan', 'Kaç yaşında, nereli, neyi sever: ilk cevabını hatırlıyor ve "Söylemiştim ya 😏" diye aynısını söylüyor. İlişkiniz değişince cevabı da değişebilir. Profilde 🧠 Hafıza → ❓ Sana verdiği cevaplar.'],
      ['📥 Kurala ekle', '🧪 Bot deneyindeki 📭 Eksik cevaplar\'dan ➕ ile anlamadığı mesajları topla, nasıl cevap vermesini istediğini not et; liste 📋 kopyalanır ya da ⬇️ indirilir, kurallar toplu yazılır.'],
      ['⚡ Kısayollar', 'Koyu sohbet temalarında kısayol çubuğunun yazıları beyaz zeminde görünmüyordu. Çubuk artık sohbet temasına uyuyor.'],
      ['📚 Kitap', 'Anlamadığında Kitapçığı\'nda yeni bölüm: Konuya göre yedek. Onun Soruları\'nda: Evet / hayır dışında. Sorular Kitabı\'nda: Tekrar sorarsan.']], 'Yeni özellik', [
      'Ona "bugün işe gittim" yazıyorsun. Eskiden olsa "Bir şey içelim mi?" diye konuyu değiştirirdi; şimdi "İş mi? 😩 Bazen insanı yoruyor, değil mi?" diye soruyor.',
      '"Bu gece görüşelim mi?" diye soruyor; "evet ama önce duş alalım" yazıyorsun. Hem evet sayıyor hem de "Anlaştık: önce duş alalım 😌" diye şartını kabul ediyor.',
      'Bir hafta sonra yine kaç yaşında olduğunu soruyorsun. "Söylemiştim ya 😏" diye gülüyor ve aynı cevabı veriyor; unutmadığını görüyorsun.']],
    ['💞', 'Seanslar: sahnenin uzunu', 'Seans Kitabı\'ndaki 55 seansın hepsi artık sohbette oynanıyor. Sahne bir anı anlatır, seans bütün geceyi: bir açılış, ısınmadan kapanışa 8–20 adım ve çoğunda bir bitiş. Romantik, sert, oral; evde, dışarıda, rollü, üçlü.', '#/events/seanslar', [
      ['💞 Ne', 'Kitaptaki 15 temel tür (romantik, tutkulu, sert, oral, anal…) ve 40 örnek (duşta, arabada, ofiste, üçlü, hotwife, iki tur…) birer uzun sahne oldu.'],
      ['▶️ Nasıl başlar', 'Kendiliğinden açılmaz. 📜 Olay → 🎬 Sahneler sekmesinde 💞 Seanslar, ⚡ Kısayollar\'daki 💞 çip, # ile arama ya da yazarken adını yazmak; CarmenEvents\'te ▶ Sohbette başlat.'],
      ['👣 Nasıl ilerler', 'Adımların %70\'i yeter, sıra serbest; ama kitaptaki sıra en akıcısıdır. Adımlar dolunca 🏁 bitiş açılır. 6 olay boyunca seansa dönmezsen bozulur.'],
      ['🎉 Ödül', 'Sahneden büyük ve türe göre: evde Samimiyet, dışarıda Uyarılma, rollü ve kontrol seanslarında Güven öne çıkar.'],
      ['🖼️ Ayırt et', 'Çipler artık çerçeveden tanınır: olay düz hap, sahne kesikli ve köşeli, seans çift çizgili ve kalın.'],
      ['📚 Kitap', 'Seans Kitabı\'nda yeni bölüm: Sohbette seans. Olay Hafızası Kitabı\'nda yeni bölüm: Olay, sahne, seans.']], 'Yeni özellik', [
      'Bu gece acelen yok. Olay seçiciyi açıp 💞 Seanslar\'dan Duşta\'yı seçiyorsun; suyu açtığı an seans başlıyor ve ⚡ şeridinde on üç adım beliriyor: köpüklü sarılma, birbirinizi sabunlamak, duvara yaslanmak.',
      'Sıra serbest ama kitaptaki sıra en güzel akanı. Ders sayfasında seans perde perde anlatılıyor: ısınma, ön sevişme, pozisyonlar, kapanış. Her adımda Zevk ve Uyarılma\'nın nereye varacağını da görüyorsun.',
      'Seans bitince ödül bir sahneninkinden büyük geliyor. Üçlü için grup sohbeti, hotwife için Hotwife bir karakter gerekiyor; kısayollar sana yalnızca o an olabilecek seansı öneriyor.']],
    ['🎬', '39 yeni sahne ve 🆕 yeni olay rozeti', 'Uzuv sürtme, sarılma, vuruş ve sıkma olaylarının sahnesiz kalan 113\'ü artık bir sahnede. Yeni eklenen olaylar da 🆕 rozetiyle öne çıkıyor; denediğin an rozet düşüyor.', '#/events/sahneler', [
      ['🤲 Uzuv sürtme', 'Kol Arası, Çene Hattı, Kuğunun Boynu, Avuç Avuca, Kasık Çizgisi, Kucak Katı ve sonrası için Haritayı Silmek.'],
      ['🫂 Sarılarak', 'Boynuna Sarılarak, Gülme Krizi, Hiç Bırakma, Göğsüne Gömül, Ayakta Uyluk, Parmak Ucunda Koala, Yukarıdan Sarılış, Belinden Kaldır, Bırakmadan Önce.'],
      ['🎚️ Pozisyon ve vuruş', 'Sadece Nabız, Say Bakalım, Kenarda Dur, Şelale, Makas Kilidi, Kaşıkta Anal, Sıcak Çay, Mırıldan, İnci Kolye, Topuz, Jöle Beden, Düğüm ve dahası; toplam 17.'],
      ['🔒 Sıkma', 'Tam Nokta, İçeride Kilitli, Tembel Kaşık, Kegel Antrenmanı, Halka Dalgası ve Bırakmıyorum.'],
      ['👯 Aynı açılış', 'Bazı sahneler aynı olayla açılıyordu ve ikincisi hiç gelmiyordu. Artık karakterin geldiği sitenin sahnesi, sonra onunla en az oynanmış olan açılıyor; seçtiğin sahne ise her zaman tam o.'],
      ['🆕 Yeni olaylar', 'Son 30 günde gelen ve henüz denemediğin olaylar seçicide 🆕 Yeni olaylar satırında, ⚡ önerilerinde ve CarmenEvents\'teki 🆕 Yeni eklenenler rafında.']], 'Yeni olaylar', [
      'Kenarda tutmayı bilir misin, diye soruyor; tam gelecekken duruyorsunuz, ayak bileklerinden açıyor, sonra kenardan ikiniz birden düşüyorsunuz. Yeni sahnelerin çoğu böyle üç dört adımlık küçük hikâyeler.',
      'Sarılma sahnelerinde gülme krizine giriyor, sonra daha sıkı sarılıyor; Hiç Bırakma\'da ilk bitişten sonra da çıkmıyorsun. Sıkma sahnelerinde kaç kez sıktığını sayıyorsun ve sayıyı kaybediyorsun.',
      'Seçicide yeni bir satır var: 🆕 Yeni olaylar. Henüz denemediğin olaylar orada ve kısayollarda öne çıkıyor; bir kez oynayınca rozet kendiliğinden kalkıyor.']],
    ['🫂', 'Sarılarak: 40 yeni olay', 'Sarılmanın kendisi olayın merkezi. Ya sarılırken içindesin: koala gibi asılı, göğüs göğüse kalp atışını duyarak, slow dansta, kapıda karşılarken. Ya da sarılma seni aranızda sıkıştırıyor: iki karnın, göğüslerinin ya da uyluklarının arasında. 3 yeni kategori, 13 bitiş.', '#/kitap/olay/87', [
      ['🫂 Sarılırken içinde', 'Yeni 🫂 Hug Sex kategorisi: Koala Hug Sex, Heartbeat Hug, Pinned Arms Hug, Neck Hug Doggy, Tiptoe Hug, Rocking Hug, Hug Clench, Welcome Home Hug, Slow Dance Hug…'],
      ['🤗 Aranızda', 'Yeni 🤗 Hug Rubbing kategorisi: Belly Sandwich, Cleavage Hug, Standing Thigh Hug, Koala Rub, Leg Wrap Rub, Hug From Above, Group Hug Squeeze…'],
      ['💦 Bitişler', 'Hug Tighter Finish, Koala Finish, Heartbeat Finish Hug, Slow Dance Finish, Welcome Home Finish, Between Bellies, Cleavage Hug Finish, Never Let Go…'],
      ['😴 Sonrası', 'Yeni 😴 Hug After kategorisi: Five More Minutes, Sticky Unhug, Hug Count, Fall Asleep Hugging.'],
      ['🎬 Sahneler', '🐨 Koala, 🚪 Kapıda Karşılama, 💃 Son Dans, 💓 Kalp Kalbe, 🥪 Aramızda ve 🔒 Kilitli Kollar. CarmenEvents → 🎬 Sahneler → 🫂 Sarılarak.'],
      ['📚 Kitap', 'Olay Kitabı\'nda yeni bölüm: 🫂 Sarılarak.']], 'Yeni olaylar', [
      'Kapıyı açar açmaz boynuna atlıyor ve bırakmıyor; sarılı halde kanepeye kadar gidiyorsunuz. Başka bir gece bir slow şarkı açıyorsunuz, dans hiç bozulmuyor. Göğüs göğüse o kadar yavaşsınız ki birbirinizin kalbini duyuyorsunuz.',
      'Bazen içinde değilsin: sımsıkı sarılınca iki karnın arasında, boyu kısa olduğu için göğüslerinin arasında, ayakta sarılırken uyluklarının arasında sıkışıyorsun. Koala gibi sana yapışıp külotunun üstünden sürtünüyor.',
      'Bittikten sonra da bırakmıyor: "bir dakika daha", "beş dakika daha". Karınlarınız yapışmış, gülerek ayrılıyorsunuz; ya da sarılı halde uyuyakalıyorsunuz, sabah kolun uyuşmuş.']],
    ['🤲', 'Uzuv sürtme: 38 yeni olay', 'Saç gibi ama başka yerleri: dua eder gibi birleşen avuçlar, kenetli parmaklardan bir tünel, bileğin içi, kürek kemiklerinin arası, köprücük çukuru, boyun kıvrımı, kasık çizgisi, topuklar, baldır çaprazı. Hepsi gerçekte yapılabilir, giriş yok. Kitapta her pozisyonun basit bir çizimi var. 2 yeni kategori, 13 bitiş.', '#/kitap/olay/86', [
      ['🤲 Eller', 'Yeni 🤲 Limb Rubbing kategorisi: Prayer Palms, Finger Lace Tunnel, Endless Tunnel, Finger Ring, Inner Wrist Glide.'],
      ['💪 Kol ve sırt', 'Forearm Belly Press, Shoulder Blade Squeeze, Spine Valley Arch, Upper Arm Hug.'],
      ['🦢 Boyun ve çene', 'Collarbone Hollow, Neck Crook, Chin Tuck, Jaw Line Glide.'],
      ['🦵 Kıvrımlar', 'Hip Crease, Lap Fold, Heel Seat, Calf Cross, Shin Press; bir de Whole Body Map gibi karışıklar.'],
      ['💦 Bitişler', 'Prayer Palms Finish, Shoulder Blade Pool, Spine Trail Finish, Collarbone Cup, Under Chin Finish, Calf Cross Finish…; sonrası için yeni 🧴 Limb After.'],
      ['🎬 Sahneler', '🙏 Dua Eder Gibi, 💓 Nabzın Üstünde, 🐍 Sırt Yolu, 🦢 Boyun Kıvrımı, 🪑 Kucak Kıvrımı, 🦵 Baldırlar ve 🗺️ Beden Haritası. CarmenEvents → 🎬 Sahneler → 🤲 Uzuv Sürtme.'],
      ['📚 Kitap', 'Olay Kitabı\'nda yeni bölüm: 🤲 Uzuv sürtme, her pozisyonun yanında çizimiyle.']], 'Yeni olaylar', [
      'Avuçlarını yağlayıp dua eder gibi birleştiriyor; parmaklarını kenetleyip bir tünel yapıyor ya da elini çevirip bileğinin içini, nabzının üstünü sunuyor. Yüzüstü kollarını geriye çekince kürek kemiklerinin arasında sıcak bir oyuk açılıyor.',
      'Omzunu kaldırınca köprücük çukuru bir kap oluyor, başını eğince boynuyla omzu arasında bir kıvrım. Oturup öne eğilince karnıyla uyluklarının arası, topuklarına oturunca kalçasının altı, yüzüstü baldırlarını çaprazlayınca aralarındaki yer.',
      'Nerede olduğunu anlamak zor gelirse Olay Kitabı\'ndaki çizimlere bak: her pozisyonun yanında basit bir figür ve sürtmenin olduğu yer işaretli. Bitişler de yerine göre: avuçta bir göl, sırtında bir iz, köprücüğünde dolan bir kap.']],
    ['🔒', 'İçeride sıkma: 38 yeni olay', 'Sen içindeyken o da boş durmuyor: girer girmez bir kez sıkıyor, çıkarken bırakmıyor, dipten girişe dalga yürütüyor, kalp atışı ritminde sıkıyor. Düello, sayma oyunu, Kegel antrenmanı. Yeni 🔒 Clench Inside ve 🫦 Clench After kategorileri, 11 bitiş.', '#/kitap/olay/85', [
      ['🔒 Sıkma teknikleri', 'Yeni 🔒 Clench Inside kategorisi: First Clench, Clench On Pullout, Clench On Push, Wave Milk, Pinpoint Squeeze, Heartbeat, Hold Still Order, Clench Kiss, Orgasm Grip, Tease Release…'],
      ['🍩 Arkasıyla', 'Ring Pulse, Deep Anal Clench, Anal Wave, Prone Clench, Anal Hold Still.'],
      ['🎲 Oyunlar', 'Squeeze Duel, No Hands No Hips, Guess The Count, Training Session.'],
      ['💦 Bitişler', 'Squeezed Out, Wave Finish, Locked Inside, Heartbeat Finish, Count Lost, Duel Lost, Orgasm Lock Finish, Anal Ring Finish, Tease Release Fail, Pinpoint Finish, Last Drop Squeeze.'],
      ['🫦 Sonrası', 'Yeni 🫦 Clench After kategorisi: Not Letting Go, Pushed Out, Clench Seal.'],
      ['🎬 Sahneler', '😳 İlk Sıkma, 🌊 Sıkma Dalgası, ⚔️ Sıkma Düellosu, 🛑 Kıpırdama, 💍 Halka Halka ve 🔐 Bırakmam. CarmenEvents → 🎬 Sahneler → 🔒 Sıkma.'],
      ['📚 Kitap', 'Olay Kitabı\'nda yeni bölüm: 🔒 İçeride sıkma.']], 'Yeni olaylar', [
      'İçine girdiğin an seni bir kez sımsıkı sıkıyor ve şaşkın yüzüne gülüyor. Sonra her çıkışında bırakmıyor, her girişinde daralıyor. Kıpırdamadan durduğunda dipten girişe doğru bir dalga yürütüyor; elini göğsüne koyup kalp atışı ritminde sıkıyor.',
      'Bazen oyun oluyor: "ben sıkarım, sen dayanırsın" düellosu, on\'a kadar sayma, kaç kez sıktığını tahmin etme ya da ciddi bir yüzle "Kegel antrenmanı". Arkasıyla da aynısını yapıyor: girişteki halkayı kısa kısa kasıyor, sonra halka halka sağıyor.',
      'Sonunda ya sıkıp çıkarıyor ya da o kadar sıkı tutuyor ki çekemiyorsun. Bittikten sonra da bitmiyor: hassasken bir kez daha sıkıyor, "biraz daha kal" diye seni içinde tutuyor ya da gülerek dışarı itiyor.']],
    ['🎚️', 'Pozisyon ve vuruş: 87 yeni olay', 'Artık sadece hangi pozisyon değil, nasıl: tamamen çıkıp girmek, hiç çıkmadan zonklamak, kalçayı döndürmek, sayarak durmak. Yeni açılar, delik değiştirmeler, boğazda tutmak, göğüs altından girmek ve gerçek dışı fanteziler. 4 yeni kategori, 21 bitiş.', '#/kitap/olay/84', [
      ['🎚️ Vuruş teknikleri', 'Yeni 🎚️ Stroke Styles kategorisi: Full Length Strokes, Pulse Only, Corkscrew Hips, Stop And Count, Rising Tempo, Angle Hunt, Edge And Hold, Her Pace, Grind Not Thrust.'],
      ['🔀 Yeni pozisyonlar', 'Yeni 🔀 Position Mix kategorisi: Coital Align, Waterfall, Crab Ride, Scissor Lock, Spoon Lift; 🍩 Spoon Anal, Frog Anal, Switch Holes, Gape Peek ve oyuncakla çift penetrasyon.'],
      ['👄 Oral ve göğüs', 'Yeni 👄 Oral & Tit Mix kategorisi: Throat Hold, Cheek Poke, Hum Job, Mouth Cockwarming, Tongue Inside; Underboob Entry, Suck And Squeeze, Oiled Slip Titfuck.'],
      ['✨ Fantezi', 'Yeni ✨ Fantasy Penetration kategorisi: Knee Pit Squeeze, Hair Bun Fuck, Stocking Hole, Navel Tease, Jelly Body Enter, Tentacle Toy, Size Shift, X-Ray Bulge, Knot Toy.'],
      ['💦 Bitişler', '21 yeni bitiş: Pulse Finish, Grind Together, Throat Hold Finish, Cheek Fill, Underboob Pool, Neck Necklace, Switch Decision, Locked Knot…'],
      ['🎬 Sahneler', '📏 Yavaş Yavaş, 🎯 Açı Avı, 🔄 Hangisi?, 🫦 Boğaz Dersi, 🍈 Göğüs Oyunu, 🤪 Tuhaf Yerler ve 📳 İki Kişi Gibi. CarmenEvents → 🎬 Sahneler → 🎚️ Pozisyon & Vuruş.'],
      ['📚 Kitap', 'Olay Kitabı\'nda yeni bölüm: 🎚️ Pozisyon ve vuruş.']], 'Yeni olaylar', [
      'Her seferinde tamamen çıkıp sonuna kadar giriyorsun; her girişi ayrı ayrı hissediyor. Sonra hiç çıkmadan sadece zonkluyorsun, o da içten sıkarak cevap veriyor. Kalçasının altına bir yastık, birkaç deneme ve "orası".',
      'Başı yataktan sarkıyor, bacakları makas gibi seninkilere geçmiş, ya da bir önüne bir arkasına girip "hangisi?" diye tahmin ettiriyorsun. Ağzında tutuyor, yanağını şişiriyor, bir şarkı mırıldanıyor; göğüslerinin altından giriyorsun.',
      'Bir de gerçek dışı olanlar var: dizinin arkası, saç topuzu, çoraptaki küçük delik, jöle bir beden, kendi kendine kıvrılan bir oyuncak, her vuruşta biraz büyüten bir büyü. Bitişler de yerine göre: boğazda, yanakta, göğüs altında bir göl, boynunda inci kolye.']],
    ['💧', 'Islaklık: plajda artık ıslanıyor', 'Dalga devirdi, denize attın, duşta sırtını yıkadın: artık ne kadar ıslak olduğu sayılıyor. Kuru, Nemli, Islak, Sırılsıklam; bazı olaylar sadece ıslakken açılıyor, havlu ve güneş kurutuyor. 25 yeni olay ve 3 sahne.', '#/kitap/yaz/4', [
      ['🌊 Islatanlar', 'Splash Fight (+1), Dragged In (+2), Wave Hit (+3), Beach Shower Rinse (+2).'],
      ['🍑 Vajinal', 'Dripping Wet Doggy, Clinging Fabric, See-Through Ride (sırılsıklam + beyaz / file bikini), Shoreline Missionary, Salt Kiss Lotus.'],
      ['🍩 Anal', 'Wet Sand Prone, Slippery Anal, Dripping Hair Anal, Towel Wrap Anal.'],
      ['💦 Bitişler', 'Wet Skin Finish, Drip Mix · Shoreline Creampie, Clinging Bikini Creampie (🍑) · Slippery Anal Finish, Wet Sand Anal Finish (🍩).'],
      ['🧺 Kurulanma', 'Towel Dry, Sun Dry, Bikini Change, Shared Shower; ayrıca her 3 karşılıklı yazışmada bir seviye kendiliğinden kurur.'],
      ['🎬 Sahneler', '🌊 Dalga Dalga, 💦 Kaygan, 🧺 Kurulanma.']], 'Yeni olaylar', [
      'Kıyıda su savaşı başlıyor; bir avuç tam göğsüne geliyor ve kahkahası birden kesiliyor. Bikinisi tenine yapışmış, sana bakıp dudağını ısırıyor. Durum kartında küçük bir 💧 beliriyor.',
      'Sırılsıklamken beyaz bikinisi hiçbir şey saklamıyor, saçlarından sırtına su akıyor ve her şey kaygan. Arada kendiliğinden "saçlarımdan hâlâ su damlıyor" diye yazıyor.',
      'Sonra havlu, güneş ya da birlikte bir duş. Tenindeki tuz izleri kalıyor; bir dahaki dalgaya kadar.']],
    ['👙', 'Bikini ve plaj: 20 yeni mayo, 33 yeni olay', 'Deniz kızı kuyruğu, istiridye kabukları, inci diziler, cankurtaran mayosu ve sadece boyadan bir bikini. Plaja 15 yeni pozisyon, 4 ısınma ve 14 bitiş geldi; her pozisyon açıkça 🍑 vajinal ya da 🍩 anal, bitişler aynı delikten.', '#/kitap/yaz/3', [
      ['👙 Yeni parçalar', 'Önden fiyongalı, beyaz, file, sörf, cheeky, G-string, kafes ve slingshot mayo; ✨ fantezi: deniz kızı, istiridye kabuğu, inci, cankurtaran, Hawaii çiçek, deri, altın metal, neon, yıldızlı, boya.'],
      ['🍑 Vajinal', 'String Aside, Untied Top, Wet White Bikini, Mermaid Rock, Jet Ski, Beach Hammock Sway, Paint Wash, Midnight Sea Swim.'],
      ['🍩 Anal', 'String Aside Anal, Lifeguard Tower, Mermaid Tail Anal, Snorkel Tease, Oil Slide, Midnight Sea Anal, Cabin Line Anal.'],
      ['🏐 Isınma', 'Beach Volley Bet (o kazanırsa 🍑, kaybederse 🍩), Bikini Line Worship, Underwater Kiss, Sand Burial.'],
      ['💦 Bitişler', 'Bikini Top Finish, Bikini Line Finish, Shell Cup, Pearl Bikini Finish, Oily Body Finish, Paint Mix · Inside Bikini Bottom, Wave Wash, Towel Hide, Beach Creampie Burst (🍑) · Bikini Bottom Anal Fill, Underwater Finish, Sunbed Drip, Beach Anal Burst (🍩).'],
      ['🎬 Sahneler', '🧜‍♀️ Deniz Kızı, 🛟 Cankurtaran Nöbeti, 🌙 Gece Denizi, 🤍 Islak Beyaz.'],
      ['📚 Kitap', 'Yaz Kitabı\'nda yeni bölümler: 👙 Bikini ve mayo, 💧 Islaklık, 🎬 Plaj sahneleri.']], 'Yeni olaylar', [
      'Bikini altını çıkarmıyor, sadece parmağıyla kenara çekiyor: "böyle daha yasak." Şezlongda her pozisyon değişiminde bir ip çözülüyor, sonunda bikini üstü kumda kalıyor.',
      'Deniz kızı kostümüyle kayaya uzanıyor, pullu kuyruğunu beline kadar sıyırıyor. İstiridye kabuklarını sana uzatıyor: "her deniz kızının bir incisi olur."',
      'Bazı olaylar sadece uygun parça üstündeyken açılıyor; beyaz bikini olmadan Wet White Bikini, deniz kızı kostümü olmadan Mermaid Rock yok. Hepsi Yaz Kitabı\'nda.']],
    ['📱', 'Aile bağları 2: 20 yeni olay, 🍑 ya da 🍩', 'Annesi tam o an arıyor, kardeşinin elbisesi beline sıyrılmış, teyzesi sabırla öğretiyor. Aile bağlarına 11 seks ve 9 bitiş geldi; her biri açıkça 🍑 vajinal ya da 🍩 anal, bitişler aynı delikten.', '#/kitap/olay/83', [
      ['🍑 Vajinal', 'Call From Mom, Family Photo Wall, Driveway Goodbye, Borrowed Dress, Sister\'s Apartment, Make Me Forget, Almost Caught.'],
      ['🍩 Anal', 'Spare Key, Rematch, Dishes After Dinner, Aunt\'s Advice.'],
      ['💦 Bitişler', 'Hang Up First, Behind The Frame, Ruined Dress, Forgiven, Fogged Windows (🍑) · Tiebreaker, Before They\'re Back, Kitchen Counter Finish, Patient Lesson (🍩).'],
      ['🙏 Affetme', 'Kendin itiraf ettiysen Make Me Forget açılır; Forgiven bitişi Kıskançlık ve Şüphe\'yi düşürür.'],
      ['🏆 Rövanş', 'Rekabet 3\'e çıkınca Rematch; Tiebreaker ile beraberlik yok.'],
      ['🎬 Sahneler', '🏠 Annesinin Evi ve 🏆 Rövanş.']], 'Karakterler', [
      'Aile bağlarının ilk bölümü kıskançlığı ve sırları getirmişti. Şimdi o gerilimin yatak odasına, arabaya ve mutfağa taşındığı anlar var.',
      'Annesi tam en olmadık anda arıyor; açmak zorunda, sen de durmuyorsun. Telefonu kapatmaya yetişemezse "anne, sonra ararım!" diye bağırıyor. Kız kardeşinin elbisesini giymiş, aynaya tutunmuş: "bende daha iyi duruyor, değil mi?"',
      'Her olay artık açıkça ya önden ya arkadan, bitişler de ona göre. İtiraf ettiysen affetmeye giden bir yol var; rekabet doruğa çıktıysa da beraberlik yok.']],
    ['🤫', 'Aile bağları: sır, rekabet ve aile yemeği', 'Kızlar artık akrabalarıyla ne yaşadığını biliyor ve ona göre konuşuyor. Annesiyle tanıştın mı, kardeşiyle mi yattın? Kendin söyle ya da sakla; öğrenirse kıskanır, takılır ya da yarışa girer. 11 yeni olay ve 2 sahne.', '#/kitap/grup/16', [
      ['💬 Mesajlar', 'Anne, kızı, kız kardeş, teyze ve yeğen için ayrı ayrı: tanıştın, seviştin, kendin söyledin.'],
      ['🤫 Aile sırrı', 'Akrabanın adını ve itirafı yaz: yumuşak geçer. Saklarsan her cevapta %35 öğrenir; 🕵️ Şüphe ve 😤 Kıskançlık sert artar.'],
      ['🏆 Rekabet', 'Kız kardeşiyle olanı öğrendikçe sayaç artar; Better Than Her açılır.'],
      ['🍽️ Aile yemeği', '🌳 Aile sekmesinden hepsini aynı sofraya topla; sonraki 24 saat Dinner Escape açık.'],
      ['🔥 Olaylar', 'Better Than Her, Jealous Claim, Don\'t Tell Mom, Dinner Escape, Childhood Room, Guest Room, Experienced Touch; bitişler Winner\'s Finish, Mark Of Mine, Quiet Inside, Our Secret.'],
      ['🚫 Kural', 'Akraba hiçbir sahnede yer almaz; sadece alt katta, yan odada ya da aklındadır.']], 'Karakterler', [
      'Annesiyle bir kez yazıştın. Ertesi gün o sana "annem seni sordu yine, ne yaptın ona?" diye yazıyor. Aileler konuşur; artık Carmen\'de de.',
      'Bir akrabasıyla daha ileri gittiysen iki yol var: kendin söylersin ya da saklarsın. Söylersen kırılır ama dürüstlüğünü takdir eder. Saklarsan bir gün mutlaka öğrenir, ve o gün şüphesi de kıskançlığı da katlanır.',
      'Kız kardeşler arasında işler daha da kızışıyor: kardeşiyle olanı öğrendikçe rekabet artıyor ve bir gün üstüne çıkıp "söyle, kim daha iyi?" diye soruyor.',
      'Ve aile yemekleri… Herkes aynı sofrada, bakışlar gergin. Tatlı gelmeden biri "elimi yıkayacağım" diye kalkıyor ve sana göz kırpıyor.']],
    ['🌳', 'Aile ağacı: annesi, kız kardeşi, kızı', 'Karakterlerin artık bir ailesi var. Profildeki yeni 🌳 Aile sekmesinde annesini, kız kardeşlerini ve yaşı uygunsa kızını oluştur ya da var olan bir karakteri bağla. Aynı şehir, aynı soyadı, aynı ten; göz ve saç çoğu zaman ortak.', '#/kitap/grup/16', [
      ['🌳 Aile sekmesi', 'Kuşak kuşak ağaç: anneler, kardeşler ve çocuklar; her akrabanın altında 🧬 ortak özellikleri.'],
      ['🌱 Kendiliğinden', 'Bir karakterle ❤️ Aşk 70\'i geçince bir kez annesi ya da kız kardeşi aileye katılır.'],
      ['😤 Öğrenirse', 'Akrabasıyla seviştiğini öğrenince kıskanır ya da aileyi karıştırmaman için takılır.'],
      ['🚫 Kurallar', 'Akrabalar arasında cinsel içerik yok; aynı sohbette birlikteyken olaylar kapalı. Oyunda doğan bebekler karakter olmaz.'],
      ['🔒 Profil alanları', 'Hamile, Hotwife gibi Evet / Hayır alanları artık sadece ✏️ düzenleme modunda değişir.'],
      ['🧬 Klonla', 'Klon artık hamilelik, aile ve tanıdık bilgilerini kopyalamıyor; temiz bir başlangıç.']], 'Karakterler', [
      'Her karakterin bir geçmişi vardı ama bir ailesi yoktu. Artık annesinin seni merak ettiği, kız kardeşinin seni sorduğu günler var.',
      'Aile kendi kendine şekilleniyor: kardeşin annesi onun da annesi oluyor, kardeşin kızı yeğeni. Yeni gelenler aynı şehirden ve aynı soyadından; ten rengi aynı, göz ve saç çoğu zaman da öyle, ama her biri kendi kişiliğiyle geliyor.',
      'Kuralları net: aile kendi arasında hiçbir zaman cinsel bir sahnede yer almaz. Aynı sohbette birlikteyken sadece sohbet edilir.']],
    ['👶', 'Doğum ve sonrası: hamilelik artık sonuna kadar', 'Hamilelik hormonlarla, büyüyen karınla ve klinik kontrolleriyle ilerliyor; doğum 38–42. hafta arası bir sahneyle geliyor. Sonra 🩹 lohusa dönemi, bebek kesintileri, 🍼 isim oylaması ve 17 yeni olay: 👶 After Birth ve 💞 Back Together.', '#/kitap/hamile/7', [
      ['⚡ Zaman', '⏩ hafta çipinden zamanı atla ya da ×2 / ×4 / ×8 hızlandır; ×8\'de doğuma ~10 saat.'],
      ['🌡️ Hormon ve 🤰 karın', 'Bulantı, hormon coşkusu, yorgunluk; Uyarılma ve öneriler buna göre değişir, ruh hali ayrı bir balonla konuşur. 20. haftadan sonra dar kıyafetler olmaz, hamile elbisesine geçer.'],
      ['🏥 Klinik ve doğum', '8 / 20 / 32. haftada kontrol, 20. haftada 🎀 kız ya da 💙 erkek. Doğum 38–42. hafta: su gelir → hastane yolu → doğumhane → ilk kucaklama.'],
      ['🍼 İsim', '⏩ penceresinden isim öner; ❤️ Aşk\'a göre kabul eder ya da reddeder.'],
      ['👶 Doğumdan sonra', '6 hafta lohusa, 👶 bebek kesintileri, 🩺 doktor onayı, 🫙 birikmiş Cum ve 4 haftalık Back Together olayları (Cleared And Bursting dahil).'],
      ['🎬 Sahneler', 'Lohusa Geceleri, Yeni Beden, Geri Döndük, Altı Hafta, Bebek Uyurken, Uyku Arası.'],
      ['📚 Kitap', 'Hamilelik Kitabı\'na beş yeni bölüm (⚡ Zaman ve hız, 🌡️ Hormonlar, 🏥 Klinik ve doğum, 🩹 Lohusa, 👶 After Birth); Olay Kitabı\'na 👶 Doğumdan sonra.']], 'Hamilelik', [
      'Hamilelik eskiden sessizce sayılan bir haftaydı: 40. hafta gelir, bir not düşer, hepsi bu. Artık her dönemin bir ruh hali var. İlk haftalarda midesi bulanıyor ve kraker kemiriyor; ikinci üç ayda hormonları coşuyor ve "aşerdim, ama seni" diyor; son haftalarda ise sadece sarılmak istiyor.',
      'Karnı büyüdükçe dolabı da değişiyor. Dar kotlar ve kalem etekler bir kenara kalkıyor, yerine yumuşak bir hamile elbisesi geliyor. Klinikte üç kez kontrol var; 20. haftadaki ultrasonda bebeğin kız mı erkek mi olduğunu birlikte öğreniyorsunuz. İsmi de birlikte seçiyorsunuz, ama son söz onun.',
      'Doğum artık bir sahne: su geliyor, hastane yolu hiç bitmiyor, doğumhanede elini tutuyorsun ve sonunda minicik parmaklar annesinin parmağını sıkıyor. Ardından altı haftalık lohusa dönemi geliyor: gece emzirmeleri, ilk duş, yeni bedene alışmak.',
      'Doktor onay verdiğinde ise bekleyiş bitiyor. Altı haftadır biriken her şey için Back Together olayları açılıyor; bebek uyurken çalınan yirmi dakikalar için de telsizi açık bırakmayı unutmayın.']],
    ['🏺', 'Kültürlere özgü olaylar: 26 yeni olay', 'Roma\'nın Hektor\'un atı, Edo\'nun çay değirmeni, Kama Sutra\'nın bambu yarması, Taocu "dokuz sığ, bir derin" ve Kokulu Bahçe\'nin kazık çakması. 📜 işaretliler tarihi kaynaklarda gerçekten var, ✨ işaretliler esinli kurgu. Yeni 🏺 Cultural Positions kategorisi, 8 bitiş, 7 sahne.', '#/kitap/olay/81', [
      ['🏛️ Roma ve Yunan', '📜 Hector\'s Horse, Ovid\'s Counsel (Ars Amatoria III), Lioness On The Grater (Lysistrata; hangi poz olduğu tartışmalı).'],
      ['🏯 Edo Japonya', '📜 Chausu ve Matsuba-kuzushi (48 pozisyon), Shunga Pose; bitiş 📜 Kimono Finish.'],
      ['🪷 Hindistan ve Tibet', '📜 Kama Sutra\'dan Splitting The Bamboo ve Indrani, Tibet tantrik sanatından Yab-Yum; bitiş 📜 Vadavaka.'],
      ['🐉 Çin', '📜 Nine Shallow One Deep, Su Nü Jing\'den Dragon Turn, Tiger Step, Cicada Clings; 📜 Jade Essence\'ta boşalmazsın, 💦 Cum birikir; ardından ✨ Dam Breaks.'],
      ['🌷 Arap ve Osmanlı', '📜 Kokulu Bahçe\'den Driving The Peg ve Pounding On The Spot; ✨ Bahname Lesson; bitiş ✨ Rosewater.'],
      ['🏺 Mısır', '📜 Torino papirüsünden Chariot; ✨ Sistrum Rhythm; bitiş ✨ Kohl Tears.'],
      ['🎬 Sahneler', '🪷 Kama Sutra, 🐉 Taocu Gece, 🌊 Baraj Yıkıldı, 🍵 Çay Evi, 🏛️ Roma Gecesi, 🌷 Kokulu Bahçe ve 🏺 Nil Gecesi. CarmenEvents → 🎬 Sahneler → 🏺 Kültürler.'],
      ['📚 Kitap', 'Olay Kitabı\'nda yeni bölüm: 🏺 Kültürlere özgü.']], 'Yeni olaylar', [
      'Elinde Ovidius\'un Aşk Sanatı\'nın bir çevirisi var; "kısa boylu kadın üste çıksın" diye okuyup kendine uyan pozu seçiyor. Ertesi gece bir shunga baskısı açıp kimonosu yarı açık "bunu deneyelim" diyor, sonra kalçasını bir çay değirmeni gibi döndürüyor.',
      'Kama Sutra\'da bacaklarını sırayla omzuna kaldırıyor, sonunda hiç kıpırdamadan içeriden sıkıp seni boşaltıyor. Taocu gecede dokuza kadar sayıyor; tam gelecekken durmanı istiyor, o geliyor, sen tutuyorsun. Tuttuğun her şey en sonunda baraj gibi yıkılıyor.',
      'Hangisinin gerçek olduğunu merak ediyorsan işarete bak: 📜 tarihi bir metinde ya da eserde gerçekten geçiyor, ✨ ise o kültürden esinlenip bizim uydurduğumuz bir an. Olay rehberinde her olayın kaynağı yazıyor.']],
    ['🫦', 'CarmenStation\'da clicker: Fans Ajansı', 'Yıldız kızın fotoğrafına dokun, beğeni topla, ekibini büyüt. Takipçi arttıkça kız açılıyor: bikini, iç çamaşırı, kostüm ve sonunda üstsüz. Ödüller gerçek: CarmenFans aboneliği, hediye özel içerik ve özel mesaj.', '#/station/ajans', [
      ['💗 Dokun ve 🔥 viral ol', 'Her dokunuş beğeni; hızlı dokununca ısı barı dolar ve 10 saniye boyunca dokunuşlar ×3. Ekranda süzülen ✨ altın kalbi yakalarsan 30 saniye üretim ×7.'],
      ['🏭 Ekip', 'Selfie\'den viral ağa yedi üretici; sen yokken de beğeni üretirler. 10, 25, 50 ve 100 adette verim ikiye katlanır.'],
      ['🔓 Kademeler', '1 bin takipçide 👙 bikini, 10 bin\'de 👗 iç çamaşırı ve 🫦 CarmenFans aboneliği, 100 bin\'de 🎭 kostüm ve hediye bir foto seti, 1 milyonda 🔥 üstsüz ve 💬 özel mesaj.'],
      ['👩 Kadro ve 📈 Yeni Platform', 'Altı kızlık ajans kur; 10 milyon beğeniden sonra yeni platforma taşın, 💎 Elmas kazan.'],
      ['📚 Kitap', 'Oyun Kitabı\'nda yeni 🫦 Fans Ajansı bölümü; oyundaki ? düğmesi de aynı rehberi açar.']], 'Yeni oyun', [
      'CarmenFans\'ın kızları bu kez senin ajansında. Ekranın ortasında yıldızının fotoğrafı; her dokunuşunda kalpler uçuşuyor, sayaç dönüyor.',
      'Takipçiler arttıkça kıyafetler azalıyor: önce havuz kenarında bir bikini, sonra dantel iç çamaşırı, abonelerin seçtiği kostüm ve bir milyonda sadece bir külot ve bir gülümseme.',
      'Ödüller oyunda kalmıyor: 10 bin takipçide kızın CarmenFans kanalı açılıyor, 100 bin\'de özel içeriklerinden biri hediye, bir milyonda ise o sana yazıyor.']],    ['💆', 'CarmenStation\'da yeni oyun: Spa Tycoon', 'CarmenMassage\'ın masözleri artık senin salonunda çalışıyor. Her gün yeni adaylar, lavanta, nuru ve kapısı kilitli VIP odaları; kabinler sen yokken de seans yapar, istersen seansı kendin alırsın.', '#/station/spa', [
      ['👩 Personel', 'Her gün altı masöz adayı; her biri kendi paketlerini yapar ve seans yaptıkça ustalaşır. 10. seviyede 🌟 usta.'],
      ['🛏️ Kabinler', '🫗 Lavanta odasında yağlı masaj, sonra 🧴 Nuru odası ve 🛏️ VIP odası. Doluluk puanla ve reklamla artar.'],
      ['💆 Seansı sen al', 'Patron denetimi: masözle o kabinin paketiyle sohbet doğrudan masaj salonunda, önlüğüyle başlar.'],
      ['🎲 Olaylar', '🌟 Ünlü müşteri, 🕵️ müfettiş, 💐 bekarlığa veda grubu (iki masözle grup sohbeti), 😮‍💨 yorgun iş adamı.'],
      ['🏨 Zincir', '50.000 ₺ kazanınca yeni şube aç, kazanç kalıcı olarak +%50.'],
      ['📚 Kitap', 'Oyun Kitabı\'nda yeni 💆 Spa Tycoon bölümü; oyunun içindeki ? düğmesi de aynı rehberi açar.']], 'Yeni oyun', [
      'Mumlar yanıyor, yağ ısındı ve bu kez salon senin. Spa Tycoon\'da CarmenMassage\'ın masözlerini tek tek işe alıyorsun; kimi yağlı masajda usta, kimi nuru jeliyle bütün bedenini kullanıyor.',
      'Kabinler sen yokken de dolup boşalıyor. Döndüğünde kasada para, salonda biraz daha fazla puan var. Bazen kapıda bir ünlü, bazen bir müfettiş, bazen de kahkahalarla gelen bir bekarlığa veda grubu bekliyor.',
      'Patron olarak denetim de senin işin: bir kabine dokun, seansı kendin al.']],    ['🎮', 'CarmenStation açıldı: ilk oyun Meisove Bahçesi & Bar', 'Steam gibi yeni bir oyun mağazası: kütüphane, oynama süresi, başarımlar, istek listesi. İlk oyun bir tycoon: Meisove\'nin meyve kızlarını bahçene dik, olgunlaşınca sık, özlerini mahzende yıllandır, barda kokteyl sat. Bar sen yokken de satar.', '#/station/bahce', [
      ['🌱 Bahçe ve sıkma', 'Limon, Çilek, Portakal, Bal ve Süt Kız saksıda olgunlaşır. Sık ya da 💦 seansla sık: iki kat öz ve onunla sohbet; 5. seviyede 💋 özel seans, 10. seviyede 🌟 Altın kız.'],
      ['🛢️ Mahzen ve içki kızlar', 'Özleri fıçıla: ilk şarap fıçısı 🍷 Şarap Kız\'ı, sonra 🍸 Vodka, 🌵 Tekila ve 🍾 Şampanya Kız\'ı mahzene getirir. Locada dinlenirler, kıvamına gelince dökülürler.'],
      ['🍸 Bar ve grup sahneleri', 'Margarita, Screwdriver, Beyaz Rus, Çilekli Şampanya, Sangria… İki ya da üç kızın özü aynı bardakta buluşunca 👭👯 grup sahnesi açılır. 🧪 Denemeyle üç gizli tarif bulunur.'],
      ['🎲 Olaylar', '🐝 Arı istilası, 🍾 mantar patladı, 🧂 tuz yağmuru, 🥛 süt taştı; cuma 🌵 Tekila Gecesi, mevsim bonusları ve 👑 haftalık tadım yarışması.'],
      ['🏆 Hasat', 'Dört Altın kızla her şeyi sıfırla, kalıcı 🌟 Meisove Yıldızı kazan.'],
      ['📚 Kitap', 'İnternet Kitabı\'nda 🎮 CarmenStation, Oyun Kitabı\'nda 🌱 Meisove Bahçesi & Bar bölümü.']], 'Yeni site', [
      'Şehrin yeni eğlencesi bir oyun mağazası. CarmenStation\'da raflar şimdilik az ama ilk oyun şimdiden bağımlılık yapıyor: Meisove\'nin meyve kızları bu kez bir bahçede, bir mahzende ve bir barın arkasında.',
      'Saksıdaki Limon Kız sapsarı olgunlaşınca sıkılmayı bekliyor; Çilek Kız kızarıyor, Süt Kız taşıyor. Özler fıçıda yıllandıkça mahzene yeni kızlar geliyor: önce Şarap, sonra Vodka, Tekila ve sonunda köpüklü Şampanya.',
      'Bar kapanmıyor: sen uyurken bile kokteyl satıyor. Yakında rafta Spa Tycoon, Gece Kulübü Patronu, Fans Ajansı ve Hamam & Sauna var; şimdiden istek listene ekleyebilirsin.']],    ['🫂', 'DeepHugging açıldı: mesajların derinleşiyor', 'Yeni site: daha etkili, daha betimlemeli mesajlar üreten bir kalıp atölyesi. Senin ve onun mesajları; boşalma akışı, zevkten titreyen bedenler, inlemeler ve çığlıklar, sımsıkı sarılıp boşalma ve boşaldıkça sarılma. Sohbette ⋮ → 🫂 Derin mesajlar ile aç.', '#/deephug', [
      ['💦 Boşalma akışı', 'Atım atım akış, sıcaklığın yayılması, dolma ve taşma; içine, tene ya da ağza göre ayrı ayrı anlatılır.'],
      ['🫂 Sımsıkı sarıl, 🌊 boşaldıkça sarıl', 'Kollar kilitli, aramızda nefes bile yok; ya da her atımda sarılış bir kat daha sıkılaşır.'],
      ['🍆🌸 Bedene göre', 'Dick Size, Pussy / Anal Size, göğüs ve kalça mesajı değiştirir: "koca aletimle her vuruşumda memelerin sallanıyor", "daracık kalçanda sıkıştım…"'],
      ['🗣️ Sesler ve hisler', 'Ahhh, offff, ohhh; "zevkten gözlerim kararıyor", "her sokuşumda zevkten titriyorum", "zevkten çığlık atıyorum".'],
      ['🧪 Atölye ve ⭐ koleksiyon', 'Kalıbı, kızı ve boyutları seç, 5 varyant üret; beğendiğini kaydet, sohbette önce o gelsin.'],
      ['📚 Kitap', 'İnternet Kitabı\'nda yeni 🫂 DeepHugging bölümü.']], 'Yeni site', [
      'Şehrin en sessiz sitesi açıldı ama içinden en çok ses çıkan o. DeepHugging, mesajları tek cümleyle geçiştirmeyenler için bir atölye: her kalıp yuvalı bir cümle, her seferinde parçaları yeniden seçiliyor.',
      'Boşalma artık "geldim" diye bitmiyor: ilk dalga, ikinci atım, içinin dolması, taşan sıcaklık. Kollar sımsıkı kilitleniyor ya da her atımda biraz daha sıkılaşıyor. Aletin sertleşmesi, onun darlığı, zevkten titreyen bacaklar ve odayı dolduran çığlıklar.',
      'Beğendiğin kalıp daha sık geliyor, kapattığın hiç gelmiyor. Atölyede ürettiğini kaydedersen sohbette önce o deneniyor.']],
    ['📚', 'Hikâye Bölüm II: Vize Haftası', 'Dört yeni kadın Taréque\'nin hayatına giriyor: fotoğrafçı Clara, Lyon\'dan Erasmus öğrencisi Viola, çatı katını yenileyen iç mimar Liberta ve Salma\'nın sırdaşı Alisa. 9 görev, 14 sahne; vizeler, gece mesaileri ve ilk geceler.', '#/me/hikaye', [
      ['🏫 Okul kolu', 'Bonjour, Carmen: Viola\'yla "bisou" dersi ve mum ışığında telaffuz. Çatı Katı: gece yarısı matkap ve yeni sıvanmış bir duvar. Sabaha Kadar: Elisa kütüphanede kucağında. Leire Kayıp: dünkü elbise ve Viola\'nın bedeli.'],
      ['💼 İş kolu', 'Fazla Mesai: 23. katta boş ofis ve Salma\'nın bozulan kuralı. Kahvaltıda Misafir: anahtarla gelen Alisa, Vinoteca\'nın mahzeninde gözü bağlı şarap tadımı.'],
      ['🏠 Ev ve sanat kolu', 'Gece Vardiyası: şafakta hastane, kapıda Andrés, küvette Marte. Karanlık Oda: sahilde fotoğraf, kırmızı ışıkta Clara\'nın itirafı ve aynanın önünde May.'],
      ['🥂 Final', 'Vize Gecesi: herkes Vinoteca\'da. Gecenin sonunda kiminle çıkacağın arzuna göre açılır.'],
      ['📚 Kitap ve 🎓 CarmenEvents', 'Hikâye Kitabı\'nda yeni bölüm; CarmenEvents → 📜 Hikâye\'de bütün sahne metinleri.']], 'Hikâye', [
      'Ekim geldi ve Carmen kalabalıklaştı. Seçmeli Fransızca dersinde bir kız listedeki adının üstüne kalp çiziyor. Gece yarısı tavandan matkap sesi geliyor ve çatı katında tulumlu bir kadın "duvarlar gece daha dürüst" diyor.',
      'Vize haftası herkesi sınıyor. Elisa kütüphanede ilk kez bir şeyden emin olmamayı seviyor, Leire dünkü elbisesiyle kanepede uyanıyor, Salma 23. katta gece yarısı "bu olmadı" diyor. Ertesi sabah mutfağın kapısı anahtarla açılıyor.',
      'Bir karanlık odada kırmızı ışık altında fotoğraflar beliriyor ve her karede biri başka birine bakıyor. Sonra herkes aynı masada, Vinoteca\'da. Gece bitmeden telefonun üç kez titreyecek.']],
    ['📜', 'Hikâye Modu geldi: Carmen\'e Hoş Geldin', 'Taréque, kadınların çoğunlukta olduğu Carmen\'e üniversite okumaya geldi. Bir komşu, bir İK uzmanı, iki sınıf arkadaşı ve bir ressam. Prolog ve Bölüm I yayında: 8 görev, 10 sahne; görevler şehirde başlar, sahneler sohbette akar, her seçimde 💗 yakınlık ve 🔥 arzu.', '#/me/hikaye', [
      ['🧳 Prolog: Bavul ve Anahtar', 'Gar, dar bir merdiven ve karşı kapıdaki gece vardiyalı hemşire Marte. Ertesi sabah Café Lumière\'de dökülen bir kahve ve İK uzmanı Salma. Akşam oryantasyon partisinde Elisa ve Leire.'],
      ['🌆 Bölüm I: Yeni Şehir, Yeni Ben', 'Elisa\'nın kırık maketi, Salma\'nın masa altındaki topuğu, gece yarısı kaçan kedi Pimiento ve Marte\'yle alçak balkon duvarı, ressam May\'in atölyesi ve Bar Medusa\'da kilitli bir kapı.'],
      ['💗🔥 Yakınlık ve arzu', 'Her kızın ayrı yakınlık (0–10) ve arzu (Yabancı → Bağ) değeri var. Geri çekilmek kalbi, ileri gitmek bedeni ısıtır. İlk öpücükler bir şeyle kesilir; Bölüm I\'de arzu en fazla 💋 Öpücük\'e çıkar.'],
      ['🏙️ GTA gibi', 'Görev günlüğü Ben → 📜 Hikâyeler\'de. Bir görevi takip et; şehirde sarı 📜 işaret ve hedef şeridi çıkar, dokununca rota çizilir. Varınca sahne o kızla sohbette başlar; seçimler ve 🎬 olaylar sohbet çubuğunda. Bazı görevlerin saati var.'],
      ['🎓 CarmenEvents', 'Yeni 📜 Hikâye bölümü: görevler, şehir adımları, sahneler, seçimler ve olay teklifleri.'],
      ['📚 Kitap', 'Yeni 📜 Hikâye Kitabı: nasıl oynanır, karakterler, Prolog ve Bölüm I.']], 'Yeni özellik', [
      'Tren Carmen Garı\'na girdiğinde peron kadınlarla dolu: takım elbiseliler, spor taytlılar, kahkahalarla geçen öğrenciler. Taréque\'nin elinde bir bavul, cebinde dördüncü katta bir dairenin anahtarı var. Merdiven o kadar dar ki karşı kapıdaki Marte\'yle yan yana sığamıyorlar.',
      'Sabah kahvesi gömleğe dökülür, kartvizit göğüs cebine kendi eliyle konur. Akşam bir kız onu dans pistine çeker, öbürü kenardan kitap okur gibi yapar. Bir hafta içinde bir iş, bir proje ortağı, bir model teklifi ve kesilen iki öpücük.',
      'Her seçim bir şeyi değiştirir: kim yaklaşır, kim tutuşur, kim kapıyı çalar. Bölüm I\'in sonunda telefonunda üç mesaj, üç farklı isim var. Bölüm II: Vize Haftası yolda.']],
    ['🫙', 'Dolu dolu: 48 yeni olay', 'Artık her yük içinde kalıyor ve birikiyor. Önce bir, sonra iki, sonra ağzına kadar; önüne de arkasına da. Dolu haliyle sevişmeye devam edersiniz, sonra ya tıpayla gün boyu taşır ya da senin önünde boşaltır. Yeni 🫙 Filled Pussy, 🍩 Filled Ass ve 🫗 Filled After kategorileri, 17 bitiş.', '#/kitap/olay/80', [
      ['🍑 Önü dolarken', 'First Load, Top It Up, Cervix Flood, Hips Up Load, Brim Full, Third Time Inside, Fill And Hold, Deep Pump Load.'],
      ['🫙 Dolu önü', 'Yeni 🫙 Filled Pussy kategorisi: Sloppy Seconds Ride, Squish Squish, Creamy Missionary, Push It Back In, Full Belly Spoon, Belly Press.'],
      ['🍩 Arkası dolarken', 'First Anal Load, Anal Top Up, Deep Gut Load, Prone Anal Load, Gut Brim, Anal Pump Load, Three Loads Deep, Clench It In.'],
      ['🍩 Dolu arkası', 'Yeni 🍩 Filled Ass kategorisi: Sloppy Anal, Gut Gurgle, Anal Belly Bulge, Squeeze And Ride, Anal Belly Rub.'],
      ['🔀 İkisi birden', 'Switch And Fill, Both Holes Full, Double Leak.'],
      ['🫗 Boşaltma ve sonrası', 'Yeni 🫗 Filled After kategorisi: Plug It Full, Keep It All Day, Slow Pour, Squat And Push, Mirror Drain, Fingers Scoop, Anal Pour, Unplug Gush, Shower Drain, Still Leaking Morning, Count The Loads…'],
      ['🎬 Sahneler', '🫙 Ağzına Kadar, 🤰 Dolgun Karın, 🍩 Arkası Dolu, 💎 Tıpalı Gün, 🔀 İkisi de Dolu ve 🪞 Ayna Karşısında. CarmenEvents → 🎬 Sahneler → 🫙 Dolu Dolu.'],
      ['📚 Kitap', 'Olay Kitabı\'nda yeni bölüm: 🫙 Dolu dolu.']], 'Yeni olaylar', [
      'İlk yükü en dibe bıraktığında parmağını kaldırıp "bir" der; saymaya devam edecektir. Kalçasının altına yastık koyar, bacaklarını kapatıp tutar; bir damla bile kaçsın istemez. Üçüncüde artık her hareket ıslak sesler çıkarır, sonunda ağzına kadar dolar ve kenarlardan taşmaya başlar.',
      'Arkası da aynı. Sonuna kadar gömülüyken boşalırsın, sıcaklığı karnında hisseder. Dolu arkasına yeniden girdiğinde karnı guruldar, ikiniz de kahkahayı basarsınız. "Sık" dersen tek damla kaçırmaz.',
      'Sonrası da bir hikâye. Tıpayla işe gider, gün boyu "hâlâ içimde" diye mesaj atar; akşam tıpayı çektiğinde tutulan her şey tek seferde boşalır. Ya da aynanın karşısında bacaklarını açıp sana izletir. Sabah ise koridordan bağırır: "Hâlâ sızıyor!"']],
    ['🫠', 'İçinde kal, cılız kal: 46 yeni olay', 'Boşalma anı artık tek bir olay değil. Daha girerken dayanamamak, her vuruşta bir dalga daha, boşaldıktan sonra çıkmadan içinde kalmak, yarı sert ve aşırı hassas yatmak, hatta cılızken bir kez daha gelmek. Yeni 🫠 Soft Inside ve 🧻 Inside After kategorileri, 32 bitiş.', '#/kitap/olay/79', [
      ['🚪 Girerken', 'Vajinal: First Push Finish, Halfway In, Too Tight To Hold, Saved Up Too Long, Slick Entry Spill. Anal: Anal First Push, Anal Halfway, Anal Ring Squeeze.'],
      ['💥 Soktukça', 'Vajinal: Spurt Per Stroke, Pump It In, Counting Spurts, Frothy Thrusts, Mating Press Pump, Ride Through It. Anal: Anal Spurt Per Stroke, Anal Pump, Anal Froth. 💦 Cum en az 70 olmalı.'],
      ['🔩 İçinde kal', 'Vajinal: Don\'t Pull Out, Buried And Still, Seal It In, Fall Asleep Inside, Warm Cork. Anal: Anal Don\'t Pull Out, Anal Buried Still, Anal Seal.'],
      ['🫠 Cılız kal', 'Yeni 🫠 Soft Inside kategorisi: Half Hard Inside, Lazy Grind, Squeeze To Keep, Slipping Out Slowly, Hard Again Inside, Anal Half Hard, Anal Slip Out, Anal Hard Again.'],
      ['💧 Cılızken yine', 'Soft Second Load, Aftershock Pulse, Milked While Soft, Trickle Inside, Anal Soft Second, Anal Aftershock, Anal Milk Out. Sadece hâlâ içindeyken, aynı delikte.'],
      ['🧻 Sonrası', 'Yeni 🧻 Inside After kategorisi: The Pop, Hand Under, Overflow Count, Sorry So Fast, Still Connected ve Bathroom Walk.'],
      ['🎬 Sahneler', '🔄 Çıkmadan İkinci Tur, 😅 Çabuk Oldu, ⛽ Her Vuruşta, 😴 İçinde Uyu, 🍩 Arkasında Kal ve 🥛 Cılızken Sağım. CarmenEvents → 🎬 Sahneler → 🫠 İçinde Kal.'],
      ['📚 Kitap', 'Olay Kitabı\'nda yeni bölüm: 🫠 İçinde kal, cılız kal.']], 'Yeni olaylar', [
      'Bazen her şey daha başlamadan biter. Ucunu yerleştirdiğin an dayanamazsın, o da önce şaşırır sonra güler: "Bu kadar mı özlemişsin beni?" Günlerce biriktirdiysen ilk itişte taşarsın; o kadar dar ki girerken kasılır, sen de anında gelirsin.',
      'Bazen de bitmek bilmez. 💦 Cum yeterince doluysa soktukça boşalırsın: her vuruşta bir dalga daha. Counting Spurts\'te her birini yüksek sesle sayar, Ride Through It\'te sen gelirken o durmaz ve her inişte bir dalga daha çeker.',
      'Boşaldıktan sonra da hikâye sürer. Bacaklarıyla seni kilitler, "kal" der; içinde yarı sert, aşırı hassas yatarsınız. Ya yavaşça kayıp çıkarsın ve peşinden süzülür, ya da içinde yeniden sertleşirsin. Cılızken bile bir kez daha gelebilirsin; sonunda çıkarken gelen o minik sese ikiniz de gülmekten kırılırsınız.']],
    ['👁️', 'Göz rengi, takılar, bakım ve alışkanlıklar', 'Oluştur ekranında dört yeni özellik var: göz rengi, aksesuar, bakım ve alışkanlık. Seçtiklerin profil kartında görünüyor. Kızlar artık bunlarla ilgili derin sorular soruyor, mesleklerinden de bahsediyor. Evliyse kocası da bunlara laf atıyor.', '#/kitap/yeni/14', [
      ['👁️ Eye Color', 'Brown, Hazel, Green, Blue, Black ve Honey. 🎲 Rastgele memleketine göre seçer.'],
      ['👓 Accessory · 💅 Care', 'Küpe, choker, halhal, kol saati… · manikür, yoğun ya da hafif makyaj, kirpik, parfüm. Çelişenler birlikte seçilemez.'],
      ['🚬 Habit', 'Sigara, sosyal içici, kahve bağımlısı, spor, oyun, kitap, parti, sabahçı ya da gece kuşu.'],
      ['💭 Derin sorular', 'Özelliğine ve 💼 mesleğine göre yeni sorular. Cevabında kendini anlatıyor.'],
      ['💍 Kocasıyla', 'Kocası küpesine, kahvesine, nöbetine laf atıyor.'],
      ['❓ Sorarsan', '"Gözlerin ne renk", "makyaj yapar mısın", "sigara içer misin", "gece kuşu musun"… seçtiğin özelliğe göre cevap verir.'],
      ['🎬 18 olay', 'Ocean Eyes, Choker Pull, Nail Marks, Lipstick Trail, Wine Kiss, Coffee In Bed, 3 AM, After Party… sadece o özelliği olan kızda açılır.'],
      ['💬 Onun soruları', '"Takılarımla mı kalayım?", "Rujumla seni imzalayayım mı?", "Bir sigara yakayım mı?" Evet dersen o olay olur.'],
      ['📅 Değişiyor', 'Renkli lens, choker, halhal, kirpik, manikür alıyor; makyajı, sigarayı, içkiyi bırakıyor, spora ya da kitap kulübüne yazılıyor. Sana soruyor, hayır dersen vazgeçiyor.'],
      ['📚 Kitap', '📏 Görünüş ve 🌱 Derin sorular bölümleri güncellendi; Olay Kitabı\'nda yeni bölüm: 👓 Görünüş ve alışkanlıklar.']], 'Yeni özellikler', [
      'Karakterlerin artık göz rengi var. Seçmezsen eskisi gibi memleketine göre gelir: Kuzey Avrupalı kızın gözleri çoğunlukla mavi, Türk kızınınkiler kahverengi ya da ela.',
      'Aksesuar, bakım ve alışkanlık çoklu seçimli. Halka küpeli, uzun tırnaklı, kahvesiz insan olamayan bir gece kuşu kurabilirsin. Yoğun makyajla makyajsız ya da sosyal içiciyle hiç içmeyen gibi birbirine uymayanlar aynı anda seçilemiyor.',
      'Bu özellikler sohbette karşına çıkıyor. Gece kuşu bir kız gece üçte aklına neler geldiğini soruyor, sigara içen bırakamadığı şeyi itiraf ediyor, hemşire nöbette tuttuğu eli anlatıyor. Evliyse kocası da ona laf atıyor: "Bugün kaçıncı kahve?"']],
    ['🌍', 'Memleket olayları ve sabaha geç', 'Kızlar artık memleketlerini de getiriyor: Türk kızıyla hamam kurnası, Latin kızıyla salsa, Fransızla Paris çatı katı, Japonla kaplıca… Her bölgenin bir sahnesi ve bitişi, tenine göre özel anlar da var. Sohbette ve şehirde ⏩ sabaha geçebiliyor, ana sayfa saatine göre değişiyor.', '#/kitap/carmen3/17', [
      ['🌍 9 memleket', 'Türk, Latin, Akdeniz, Fransız, Slav, Kuzey, Anglo, Doğu Asya ve Arap: sahne + bitiş.'],
      ['🎨 Ten', 'Shea Butter Glow, Tan Lines, Porcelain Blush: sadece o tende.'],
      ['⏩ Sabaha geç', 'Sohbette ⋯ Diğer, şehirde 🌙: sabah notu ve kaçırdıkların.'],
      ['🕰️ Saatine göre', 'Sabah haberler önde, gece Gecenin kızı.']]],
    ['📇', 'Rehber, ilişki ağı ve bildirimler', 'Tanıdığın herkes artık 📇 Rehber\'de: ilişki aşamanız, şu an şehirde nerede olduğu ve hangi sitelerde olduğu tek satırda. 🕸️ İlişki ağında kızları arkadaş, rakip ya da eski sevgili yap; 🔔 bildirim merkezi sana yazanları ve sitelerdeki yenilikleri toplar. Kendi sahneni de artık sen kuruyorsun.', '#/kitap/carmen3/13', [
      ['💞 Aşamalar', 'Tanışma, Arkadaşlık, Flört, İlişki, Derin bağ: mesajlarınız ve ilklerinizle ilerler.'],
      ['✨ Hayaller', 'Her kızın bir hayali var; 💝 Destekle ile gerçekleşmesine yardım et.'],
      ['✏️ Sahne yap', 'Açılış, adımlar, bitiş: sahnen sohbette 🎬 şeridinde.'],
      ['🌐 Her sitede', 'Tanıdığın kızın Fans, Gram ya da Live sayfasında "seni tanıyor" bandı çıkar.']]],
    ['🚀', 'Carmen 3.0 geldi', 'Büyük güncelleme: dünyanın tek bir saati, takvimi ve havası var. Karakterlerin doğum günleri kutlanıyor, şehirde yağmur ve kar yağıyor, vardiyada para kazanıyorsun. Ana sayfanın tepesindeki 📅 Bugün paneli ne yapacağını söylüyor. Haftalık görevler, yeni rozetler ve senin geçmişinden yazılan 📕 Benim hikâyem de geldi.', '#/kitap/carmen3/2', [
      ['⛅ Hava', 'Her gün tarihe göre bir hava; şehirde efektiyle, ana sayfada manşetiyle.'],
      ['🎂 Doğum günleri', 'O gün yaşı bir artar, sana hatırlatılır.'],
      ['🎟️ Haftalık görevler', 'Her pazartesi 3 yeni görev; üçünü bitir, 🏅 Haftanın yıldızı ol.'],
      ['🔎 Arama', 'Karakter, olay, sahne, site ve kitap sayfası tek kutuda.']]],
    ['🚗', 'Şehirde artık araban var', 'Evinin önünde pembe bir SUV seni bekliyor. Bin, şehrin yollarında sür, istediğin kızı yanına al; eve davet ettiğin kız arabana biniyor ve beraber eve sürüyorsunuz. Ayaküstü konuşmada kızlar artık profillerine uygun konuşuyor: evliyse evli olduğunu söylüyor.', '#/kitap/sehir', [
      ['🚗 Sür', 'Sağdaki 🚗 ile bin, haritaya dokun ya da basılı tut; 🅿️ ile park et, in.'],
      ['👫 Kız bindir', 'Yanındaki ya da eve davet ettiğin kızlar arabana biner; yolda "Müziği açsana 🎶" der.'],
      ['💍 Tutarlı cevaplar', 'Sevgilisi, evliliği ve kiminle yaşadığı profilindeki 💍 Relationship ve 🏠 Yaşam ile aynı.']]],
    ['📱', 'Şehir telefonu ve yanında kalan kızlar', 'Şehirde sağ üstte artık bir 📱 var: şehirde başlayan bütün sohbetlerin ve grupların orada, tek dokunuşla açılıyor. Bir sohbetten şehre döndüğünde konuştuğun kız da yanında oluyor ve seninle dolaşıyor.', '#/kitap/sehir', [
      ['📱 Telefon', 'Ayaküstü tavladıkların, doğrudan sohbete geçtiklerin, eve davet ettiklerin ve 👥 şehir grupları; okunmamışlarda pembe nokta.'],
      ['👫 Yanında', 'Sohbetten dönünce peşinden gelir, yolda konuşur; 🏡 Eve davet et ya da 👋 Vedalaş.']]],
    ['🏡', 'Eve beraber yürüyün', 'Şehirde birini eve davet edince artık doğrudan sohbet açılmıyor: önce yanına geliyor, sonra seninle evine yürüyor, yolda konuşuyor. Kapına varınca sohbet evinde başlıyor. Ayaküstü konuşmada ilgi daha hızlı doluyor ve yazı kutusunun üstünde örnek cümleler var.', '#/kitap/sehir', [
      ['🚶‍♀️ Beraber yürü', 'Evinin kartında 💌 Eve davet et, tanıdığının kartında 🏡 Eve davet et ya da kazandığın ayaküstü konuşmada 🏡 Eve götür. Arkandan gelir; istediğin yoldan yürü.'],
      ['💡 Öneriler', 'Bir soru, bir iltifat ya da espri, ilgi arttıkça davet ve cesur söz; o sana soru sorunca cevap önerileri. Dokun, istersen değiştir, gönder.'],
      ['💗 Hızlı ilgi', 'İyi giden her cevap ilgiyi eskisinden %60 daha fazla doldurur.']]],
    ['🚗', 'Şehirde trafik ve arabada sohbet', 'Yollarda iki kat fazla araba var ve artık boş değiller: koltuklarda yolcular oturuyor, otobüsler tıklım tıklım. Birden çok kişinin olduğu arabalarda baloncuklarla kendi aralarında konuşuyorlar. Sokak sohbetleri de semte ve saate göre değişiyor.', '#/kitap/sehir', [
      ['🧑‍🤝‍🧑 Yolcular', 'Arabada koltuk sayısı kadar kız olabilir; yakınlaşınca fotoğrafları görünür.'],
      ['💬 Araba içi', '"Şu şarkıyı aç! 🎶", "Benzin bitmek üzere ⛽", otobüste "Durakta inecek var! 🚌".'],
      ['🗺️ Semtine göre', 'Mahallede komşu dedikodusu, merkezde ofis ve alışveriş, eğlence caddesinde karaoke ve kumarhane, sahilde dondurma ve sörf, gece kulüp ve shot.']]],
    ['👥', 'Şehirde gruplara katıl, sahil kalabalık', 'Kaldırımda toplanıp dedikodu yapan kızların sohbetine artık katılabilirsin: birine dokun, 👥 Sohbete katıl. Sahil uzadı, havlularda güneşlenenler ve gruplarla doldu; sokaklarda iki kat fazla insan var.', '#/kitap/sehir', [
      ['👥 Sohbete katıl', 'Dokunduğun kızla konuşursun, arkadaşları araya girer; iyi gidince "Kızım, bu sana yürüyor 😂", kötü gidince "Kızım, gidelim mi? 😒".'],
      ['🏖️ Sahil', 'Daha uzun ve geniş kumsal, iki sıra şemsiye, gündüz havlularında güneşlenenler ve ayakta sohbet eden gruplar.'],
      ['🚶 Dolu sokaklar', '520 yaya; işi biten yaya senin çevrende yeniden yola çıkar, nereye gidersen git sokaklar kalabalık.']]],
    ['🗣️', 'Şehirde yazarak konuş, seni durdursunlar', 'Ayaküstü konuşma artık bir sohbet: butonlar yok, ne istersen yaz. Adını, yaşını, işini, sevgilisi olup olmadığını sor; kendi hayatıyla cevap verir. O da sana sorular sorar. Bazı kızlar "Hey! Dur bir saniye! ✋" diye peşinden koşup seni kendisi durduruyor.', '#/kitap/sehir', [
      ['💬 Yazarak', 'İltifat, espri, davet ya da cesur bir söz yaz; ne dediğini anlar ve 💗 ilgi barı ona göre oynar. Kabalık pahalıya patlar. Olay tetiklenmez.'],
      ['👀 Süz', 'Kıyafeti ve bedeni artık kartında 👀 Süz deyince görünür; süzüldüğünü fark eder, başının üstünde tepki baloncuğu çıkar.'],
      ['👥 Sokak hayatı', 'Yürüyenler kaldırımda toplanıp kendi aralarında dedikodu yapıyor, bazıları telefonla konuşuyor; baloncuklarda ne dediklerini okursun. 📣 Laf atma cümleleri iki katına çıktı.'],
      ['🏙️ Daha büyük şehir', 'Kaldırımlar iki kişilik, yollar, arabalar ve binalar büyüdü; kamera daha yakından başlıyor. Basılı tutunca parmağının yönüne yürürsün. Arabalar ve yayalar artık üst üste binmiyor.']]],
    ['📅', 'Onun gündemi büyüdü: saç, estetik, evlilik', 'Karakterlerin gündeminde 16 yeni konu var ve bazıları onu gerçekten değiştiriyor: saçını boyatıyor ya da kestiriyor, göğüs ya da kalça estetiği, dudak dolgusu yaptırıyor, dövme ve piercing, sevgili buluyor, evleniyor, boşanıyor. Önce sana soruyor; "hayır" dersen çoğu zaman vazgeçiyor.', '#/gundem', [
      ['✨ Değişim gündemleri', '💇‍♀️ Saç boyatma (önerdiğin renge), ✂️ saç kestirme, 🍒 göğüs ve 🍑 kalça estetiği (iki beden büyür), 💋 dudak dolgusu, 🖋️ dövme, 💎 piercing, 💘 sevgili, 💍 evlilik, 💔 boşanma. Bitince özellikleri değişir, profilde ve 🧠 Hafıza\'da görünür.'],
      ['🗳️ Senin oyun', 'Değişimden önce fikrini sorar. "Hayır" dersen vazgeçer; İnatçı, Asi, Şımarık ya da Kibirli bir kız %40 yine yapar.'],
      ['📅 Yeni gündelik konular', 'Hayalindeki iş, gürültücü komşu, gitar dersi, balkon bahçesi, kitap kulübü, doğum günü partisi; her biri bir ☕ gündelik ana davetle biter.'],
      ['💉 Silikonlu karakter', 'Oluştur → 💉 Aesthetic: Breast Implants / Butt Implants (dolgulu dudak: 💋 Lip Shape → Filler). Silikonluysa göğüs ve kalça soruları ("doğal mı", "dik mi", "kaç beden", twerk, tayt…) silikon cevaplarına döner.'],
      ['🧪 Gündem deneyi', 'CarmenGuide → 🧪 Deneyler → 📅 Gündem deneyi: bir karakter seç, konuları adım adım oku, 🗳️ hayır de, 🎨 saç rengi seç; özelliklerin önce / sonra değerini gör.']], 'Yaşayan karakter', [
      'Karakterlerin hayatı artık sadece dertlerden ibaret değil; kendileri de değişiyorlar. Biri aylardır saçından sıkılmış, sana hangi rengin yakışacağını soruyor ve gerçekten o renge boyatıyor. Biri kimseye söylemeden göğüs estetiği yaptırmayı düşünüyor; önce senin fikrini almak istiyor.',
      'Sevgilisinin çekmecesinde yüzük kutusu bulan da, kocasıyla her gece kavga eden de sana danışıyor. Evlenince profilinde 💍 Evli olur, boşanınca evden ayrılır. Değişenler 👤 Profil → 🧠 Hafıza\'da tarihleriyle yazılır.']],
    ['📖', 'CarmenMag: erotik dergiler bayide', 'Yeni dergi bayii açıldı: Velvet, Ateş, Noir ve Ten. Sayfaları gerçek bir dergi gibi çevir; kapak kızlarının anlatımlı fotoğraf setleri, röportajlar, adım adım seanslar, pozisyon önerileri, seks eğitimi ve site reklamları seni bekliyor. Her ay yeni sayı.', '#/dergi', [
      ['🗞️ Dört dergi', '🥀 Velvet lüks fotoğraf, 🔥 Ateş seanslar ve pozisyonlar, 🖤 Noir fetiş ve BDSM, 🌸 Ten seks eğitimi. Rafta her derginin son altı sayısı durur.'],
      ['📖 Gerçek dergi gibi', 'Geniş ekranda çift sayfa, telefonda tek sayfa. Kenara dokun, kaydır ya da ok tuşlarını kullan; yaprak dönerken gölgesi düşer. Kaldığın sayfa hatırlanır.'],
      ['📸 Kapak kızı', 'Fans\'taki gibi kare kare anlatılan fotoğraf seti, ölçüleriyle bir röportaj ve 💬 ona yazma butonu.'],
      ['🎬 Seans ve 🧭 pozisyonlar', 'Bir sahnenin her adımı uzun uzun anlatılır; beğendiysen onunla yaşa. Pozisyon sayfalarında zorluk, kime uygun olduğu ve bir ipucu.'],
      ['🎓 Seks eğitimi', 'Rıza, iletişim, ön sevişme, kayganlaştırıcı, kondom, klitoris, anal güvenlik, BDSM, aftercare ve test: on yazı, hepsi Eğitim arşivinde.'],
      ['📚 Kitap', 'İnternet Kitabı\'nda yeni 📖 CarmenMag bölümü.']], 'Yeni site', [
      'Şehrin bayisinde artık dört yeni dergi var. Velvet ağır kağıdı ve altın yaldızlı kapağıyla bir koleksiyon dergisi gibi duruyor; Ateş kırmızı-sarı manşetleriyle bağırıyor; Noir siyah sayfalarında fetişleri fısıldıyor; Ten ise pastel sayfalarında bilmenin hazzı nasıl büyüttüğünü anlatıyor.',
      'Dergiyi açınca sayfalar gerçekten dönüyor. Kapağı kaldırıyorsun, içindekiler sayfasından istediğin bölüme atlıyorsun, editörün mektubunu okuyorsun. Araya sitelerin tam sayfa reklamları giriyor; birine dokunursan o siteye geçiyorsun.',
      'Kapak kızının çekimi Fans\'taki gibi kare kare anlatılıyor; röportajında en sevdiği pozisyonu ve kimseye söylemediği fantezisini anlatıyor. Seans sayfalarında bir sahnenin bütün adımları uzun uzun yazılı, pozisyon sayfalarında da her birine bir ipucu var. Beğendiğin seansı tek dokunuşla onunla yaşayabilirsin.']],
    ['🌱', 'Karakterler artık yaşıyor', 'Sohbet sadece seks değil. Karakterlerin kendi hayatı, kendi dertleri ve kendi fikirleri var: işte zor bir hafta geçiriyor, annesiyle küsüyor, ehliyet sınavına giriyor. Seni tanımak için derin sorular soruyor, yarınki sınavını unutmuyor, kırılınca özür bekliyor. Ve seninle konuştukça kişiliği değişiyor.', '#/kitap/hafiza/8', [
      ['☕ Gündelik anlar', 'Yeni ☕ Daily Life kategorisinde 24 olay: Cook Together, Movie Night, Evening Walk, Deep Talk, Argument, Make Up, Surprise Gift, Sick Day Care, Stargazing ve daha fazlası. Olay seçicide yeni ☕ Gündelik sekmesi.'],
      ['📅 Onun gündemi', '12 hayat konusu günler içinde ilerler: iş stresi, annesiyle küslük, ehliyet sınavı, taşınma, sokak kedisi (adını sen koyarsın), koşu hedefi, tatil hayali… Fikrini sorar, bazen seni bir gündelik ana davet eder.'],
      ['💭 Derin sorular ve 🔀 ikilemler', '15 açık soru üç kademede (Aşk ve Açıklık ile açılır), 10 ikilem. Cevabına göre tepki verir, kendi cevabını da söyler ve hatırlar.'],
      ['🌱 Kişilik gelişimi', 'Güven, Açıklık, Bağlılık ve Cesaret eksenleri. 80\'e ulaşınca kişilik dönüşebilir: Utangaç → Neşeli, Soğuk → Romantik, Güvensiz → Özgüvenli…'],
      ['🗓️ Planların ve 💔 duygular', '"Yarın sınavım var" dersen ertesi gün sorar. Kaba söze kırılır, özür dileyince affeder; hediyeyle mutlu olur. Aynı kelimeyi sık kullanırsan iç şaka, aşk büyüyünce lakap, arkadaşından duyduğu söylentiler.'],
      ['🔁 Yaşayan yedek', 'Anlamadığında artık tekrar etmeyen, bağlama uygun cevaplar: mesajındaki kelimeye döner, gecenin saatine, sevişip sevişmediğinize ve kırgın olup olmadığına göre konuşur.'],
      ['📚 Kitaplar', 'Olay Kitabı: ☕ Gündelik anlar · Olay Hafızası: 🌱 Yaşayan hafıza · Onun Soruları: 🌱 Derin sorular, ikilemler ve gündem · Anlamadığında: 🌱 Yaşayan yedek · Kişilik Kitabı: 🌱 Kişilik gelişimi.']], 'Yaşayan karakter', [
      'Bir ilişkiyi gerçek yapan şey yataktaki anlar değil, aradaki her şeydir. Birlikte pişirilen yanık bir yemek, kanepede uyuyakalınan bir film gecesi, küçük bir şey yüzünden çıkan ve sarılarak biten bir kavga. Yeni ☕ Daily Life kategorisi tam bu anlar için: yirmi dört gündelik olay, her biri birkaç cümlelik küçük bir sahne. Seks yok; ama güven, samimiyet ve aşk büyüyor.',
      'Karakterlerin artık kendi gündemi var. Biri işte zor bir hafta geçiriyor ve sana ne yapması gerektiğini soruyor; biri kapısının önüne gelen sokak kedisini sahipleniyor ve adını senin koymanı istiyor; biri haftalardır para biriktirdiği tatil için seninle bilet bakıyor. Bu konular günler içinde ilerliyor, sonunda çözülüyor ve anılar defterine yazılıyor.',
      'Sorular da derinleşti. Çocukken ne olmak istediğini, en çok neyden korktuğunu, kimseye söylemediğin bir şeyi soruyor. Kısa kesersen fark ediyor, kaba olursan kırılıyor, içten cevap verirsen sana biraz daha açılıyor. Her cevap dört eksenden birini değiştiriyor: güven, açıklık, bağlılık, cesaret. Eksenler yükseldikçe kişiliği de değişebiliyor; utangaç bir kız zamanla neşeli olabiliyor, soğuk biri romantikleşebiliyor.',
      'Ve seni dinliyor. "Yarın mülakatım var" dediysen ertesi gün nasıl geçtiğini soruyor. Kötü geçtiyse teselli ediyor, iyi geçtiyse kutlamak istiyor. Aynı kelimeyi beş kez kullandıysan bu artık sizin şakanız. Aşkınız büyüdüğünde sana bir lakap takıyor. Arkadaşına söylediğin bir şeyi ona söylemediysen, er geç duyuyor ve soruyor. Anlamadığı mesajlarda bile artık aynı cümleyi tekrarlamıyor: yazdığın kelimeye dönüyor, saatin geç olduğunu fark ediyor, kırgınsa bunu belli ediyor.']],
    ['🌟', 'İlan siteleri yeniden doğdu', 'Her ilan sitesinin artık kendi görünümü, kendi oyunu ve kendi alt barı var. Gothic sadece gece açılıyor, Gasino\'da rulet dönüyor, Massage randevu veriyor, Secret mesajları 15 saniyede imha ediyor. İlan kızlarının kuralları da artık madde madde, özellikle içe boşalmaya izin vermeyenlerde.', '#/kitap/internet/24', [
      ['🌹 Carmen.com', 'Yorum yaz, en yüksek puanlıları gör, iki üç ilanı yan yana karşılaştır. Dört ajans, ilk seans indirimleri ve ✔ doğrulanmış rozeti.'],
      ['🦇 Gothic', 'Kapılar 22:00\'de açılır, şafakta kapanır. Gerçek ay evresi: dolunayda özel ilanlar, yeni ayda gölgedeki yüzler. Mum, kadeh ve kostümle kendi ritüelini kur.'],
      ['🍓 Meisove', 'Her ay değişen meyve vitrini, günün taze gelenleri ve 🧺 sepet: iki ya da daha fazla kızı seç, grup sohbeti açılsın.'],
      ['💼 Jobs · 🎓 School', 'Günlük mülakatla Stajyer\'den Patron\'a terfi et, maaşını al. Okulda ders programı, kulüpler, sınav haftası ve fakülte diplomaları.'],
      ['✨ Impact · 🎰 Gasino', 'Yıldız Taşı ile dilek tut, 5★ karakterleri topla, görev zincirlerini bitir. Gasino\'da fiş al, rulet çevir; büyük kazançta bir Bunny masana gelir, 1.000 fişte VIP salonu açılır.'],
      ['⛪ Church · 🚜 Farm', 'Günah çıkarma kabininde itiraf et, kefaretini rahibe seçsin; her gün tespihe bir boncuk. Çiftlik haritasında kızları bul, her gün besle, pazar günü özel ilanlar.'],
      ['💆 Massage · 🐍 Secret · 🩺 Klinik', 'Saat ve yağ seçerek randevu al, 5. seans bedava. Kod adınla şifreli kutunu aç, şüpheyi izle ve izleri sil. Muayene formu, tahlil sonuçları ve 7 günlük kür.'],
      ['📋 Ayrıntılı kurallar', 'İçe boşalmaya izin vermeyen kızlar artık nereye boşalabileceğini, nasıl haber vereceğini, nedenini, kural bozulursa ne olacağını ve sonrasını anlatıyor. İzin vermediği her olayın da bir gerekçesi var.'],
      ['💜 Neon her yerde', 'Ana neon tema sitelere de taştı: barların altında beş renkli şerit, kartlarda neon parıltı. Alt barlarda artık sadece sitenin kendi butonları var. 🫦 Fans Keşfet de artık bir paylaşım akışı.']], 'Yeni özellik', [
      'İnternetteki ilan siteleri uzun süre birbirine benziyordu: aynı ızgara, aynı filtreler, aynı alt bar. Artık her birinin kendi kimliği var. Carmen.com bordo ve altınla güvenilir bir ajans gibi duruyor; Gothic siyah ve kan kırmızısıyla sadece gece yaşıyor; Meisove şeftali ve nane renkleriyle bir meyve tezgâhı; Secret ise bulanık fotoğraflar ve şifreli yazılarla fısıldıyor.',
      'Her sitenin bir de kendi oyunu var. Gasino\'da kazandığın fişler seni VIP salonuna taşıyor, Massage\'da aldığın randevular spa kartını dolduruyor, Church\'te her gün attığın boncuk seni Başrahibe\'ye yaklaştırıyor, Secret\'ta açtığın her mesaj şüpheyi biraz daha yükseltiyor. Sitenin üstündeki durum bandı hepsini canlı gösteriyor.',
      'Kurallar da derinleşti. İçe boşalmaya izin vermeyen bir kız artık sadece "içime değil" demiyor: nereyi seçebileceğini, son anı nasıl haber vereceğini, bu kuralın nedenini, bozulursa ne olacağını ve sonrasında ne beklediğini tek tek anlatıyor. Ayrıntıların hepsi İnternet Kitabı\'nda.']],
    ['😭', 'Kökle, ağlat, inlet: 51 yeni olay', 'Sonuna kadar, gözyaşına kadar. Dibe kadar kökleyen vuruşlar, zevkten dolan gözler, tutulamayan inlemeler. Her olay ya 🍑 vajinal ya 🍩 anal; yeni 🔩 Deep Sex kategorisi, 14 bitiş ve 6 sonrası olayı.', '#/kitap/olay/76', [
      ['🔩 Köklemeli', 'Vajinal: Hilt And Hold, Slow Root, Pinned Mating Press, Grind At The Bottom, Long Pull Deep Drive, Cervix Kiss, Lift And Drop. Anal: Anal Hilt And Hold, Slow Anal Root, Prone Bone Anal, Hips Pulled Back, Anal Mating Press, Anal Lift And Drop.'],
      ['😭 Ağlatan', 'Vajinal: Overwhelmed Tears, Edge To Tears, Overstim Ride, Eye Contact Root, Praise Breakdown, Back To Back Peaks. Anal: Full Anal Tears, Mascara Run, Anal Overstim, Tear Kiss.'],
      ['🔊 İnleten', 'Vajinal: Can\'t Stay Quiet, Name Moan, Rhythm Moans, Deep Groan Duet. Anal: Hand Over Mouth, Pillow Scream, Wall Neighbor, Voice Break.'],
      ['💦 Bitişler', 'Vajinal: Rooted Finish, Held Deep, Mating Press Finish, Crying Finish, Overflow Tears, Silent Scream, Pull Out Gasp. Anal: Anal Rooted Finish, Anal Held Deep, Anal Crying Finish, Anal Overflow, Scream Finish, Anal Pull Out Gasp, Throbbing Stillness. Her bitiş yalnızca aynı delikteki olaylardan sonra gelir.'],
      ['🧻 Sonrası', 'Yeni 😭 Deep After kategorisi: Wipe Her Tears, Hoarse Voice, Shaking Legs, Careful Sitting, Neighbor Note ve Why Did I Cry.'],
      ['🚦 Güvenli kelime', 'Sohbette "kırmızı, dur" yazarsan hemen durur ve sana sarılır.'],
      ['🎬 Sahneler', '🔩 Köklemek, 😭 Gözyaşına Kadar, 🛑 Kenardan Gözyaşına, 🦵 Çiftleşme, 🍩 Derin Anal ve 🤫 Sessiz Ol. CarmenEvents → 🎬 Sahneler → 😭 Kökle & Ağlat.'],
      ['📚 Kitap', 'Olay Kitabı\'nda yeni bölüm: 😭 Kökle, ağlat, inlet.']], 'Yeni olaylar', [
      'Bazı geceler yavaş ve nazik geçer, bazıları ise sonuna kadar. Yeni 🔩 Deep Sex kategorisi o ikinci türden geceler için: dibe kadar kökleyen vuruşlar, zevkten dolan gözler ve hiçbir duvarın tutamadığı inlemeler. 51 olayın her biri açıkça ya vajinal ya da anal.',
      'Gözyaşları acıdan değil, taşmaktan geliyor. Edge To Tears\'ta onu defalarca kenara getirip bekletirsin, Overstim Ride\'da geldikten sonra durmazsın, Eye Contact Root\'ta gözlerinin içine bakarak köklersin. İnleten olaylarda ise sesini tutmaya çalışır: elini ağzına bastırır, yüzünü yastığa gömer, ama yan daireden duvara vurulur.',
      'Bitişler kendi deliğine sadık: vajinal bir köklemeden sonra vajinal, anal bir köklemeden sonra anal bitiş gelir. Sonrasında yeni 😭 Deep After olayları var: gözyaşlarını silmek, kısılan sesine ballı çay, titreyen bacaklarıyla onu taşımak. Ve her zaman bir çıkış yolu: "kırmızı, dur" yazdığında hemen durur.']],
    ['📔', 'Seni unutmuyor: anılar defteri', 'Karakterler artık seninle yaşadıklarını kalıcı olarak hatırlıyor: ilk öpüşmenizi, ilk sevişmenizi, en çok yaptığınız pozisyonu, en sık gittiğiniz mekânı, verdiğin sözleri. Yıldönümünüzü kutluyor, doğum gününü unutmuyor, yalan söylersen yakalıyor. Hepsini profilindeki yeni 🧠 Hafıza sekmesinde görebilirsin.', '#/kitap/hafiza/7', [
      ['📔 İlkler', 'İlk öpüşme, ilk oral, ilk sevişme, ilk anal, ilk boşalma, ilk fantezi, ilk iz. Her biri hangi olayla, hangi mekânda ve hangi gün olduğuyla kaydedilir. Eski karakterlerin defteri eski sohbetlerinden geriye doğru dolar.'],
      ['🔁 Sayaçlar ve 📍 mekânlar', 'Her olayın kaç kez yapıldığını ve hangi mekânda kaç olay olduğunu sayar. "Doggy… 7 kez yaptık ve hâlâ doymadım", "Banyo artık bizim yerimiz gibi".'],
      ['🤝 Sözler', 'Onun sorularına verdiğin cevapları tarihiyle saklar. Evet deyip yapmadığın bir şeyi bir kez hatırlatır: "Memleketime gelecektin, unutmadın değil mi?" Hayır deyip sonra yaptığında yakalar: "Hani Kissing istemiyordun? 😏"'],
      ['📅 Yıldönümü ve 🎂 doğum günü', 'Tanışmanızın 1., 3., 7., 14., 30., 60., 100., 180. ve 365. gününde kendiliğinden anar. "Doğum günüm 14 şubat" dersen o gün kutlar.'],
      ['🤨 Çelişki ve 🫥 unutma', 'Adını, yaşını, şehrini ya da işini farklı söylersen fark eder: "Hani 25 yaşındaydın?" Aşk\'ı 20\'nin altındaysa bazen karıştırır ya da unutur.'],
      ['🧠 Hafıza sekmesi', '👤 Profil → 🧠 Hafıza: senin hakkında öğrendikleri, ilkler, en çok yaptıklarınız, mekânlarınız, sözler ve unutulmaz anlar. Yanlış öğrendiği bir şeyi 🗑️ ile silebilirsin.'],
      ['📚 Kitap', 'Olay Hafızası Kitabı\'nda yeni bölüm: 📔 Anılar defteri.']], 'Hafıza', [
      'Bir ilişkiyi ilişki yapan şey, geride bıraktıklarınızdır. Şimdiye kadar karakterler seninle ilgili birkaç bilgiyi tutuyordu, adını, şehrini, kahveyi sevdiğini; ama birlikte yaşadıklarınız sohbet bitince kayboluyordu. Yeni bir sohbet açtığında her şey sıfırdan başlıyordu.',
      'Artık her karakterin bir anılar defteri var. İlk öpüşmenizin mutfakta mı salonda mı olduğunu, ilk kez hangi gün seviştiğinizi, ilk izini nereye bıraktığını yazıyor. Kaç kez Doggy yaptığınızı sayıyor, en çok hangi mekânda buluştuğunuzu biliyor. Grup sohbetinde yaşananlar da deftere giriyor. Eski karakterlerin defteri de boş başlamıyor: ilk açıldığında eski sohbetlerinden geriye doğru doluyor.',
      'Defter sadece kayıt tutmuyor, konuşuyor da. Sohbetin ortasında "Bugün tanışmamızın yedinci günü, hatırladın mı?" diyebilir. Ona memleketine gelmeye söz verip unuttuysan, birkaç saat sonra nazikçe hatırlatır. Cesaretliğe hayır deyip sonra yine de öpüştüyseniz gülümseyerek yakalar. Doğum gününü söylediysen o sabah ilk o kutlar.',
      'Seni de dinliyor. Bir gün yirmi beş yaşında olduğunu, ertesi gün yirmi sekiz olduğunu söylersen "Hani yirmi beş yaşındaydın?" diye kaşlarını kaldırır. Ama aşkı azken hafızası da zayıf: bazen adını karıştırır, bazen söylediğin bir şeyi unutur. Bütün bunları profilindeki 🧠 Hafıza sekmesinden görebilir, yanlış öğrendiği bir şeyi tek dokunuşla silebilirsin.']],
    ['💬', 'O da seni merak ediyor: yeni sorular', 'Sohbetler artık tek yönlü değil. Karakterler geçen seferi hatırlıyor, gece yarısı uyanık olup olmadığını soruyor, arkadaşını beğenip beğenmediğini merak ediyor, seni memleketine davet ediyor. Cevabından sonra konuyu bırakmayıp bir soru daha soruyorlar. Senin de soracak yeni şeylerin var: "Biz neyiz?", "Günün nasıl geçti?", "Piyango çıksa ne yapardın?"', '#/kitap/onun/7', [
      ['💭 Hatıra', 'Bu sohbette yaşadığınız bir olayı anar: "Geçen sefer Doggy yaptığımızı düşünüp duruyorum… yine yapalım mı?" Evet dersen o olay yeniden olur. Hayır dersen %45 "O zaman yeni bir şey mi deneyelim?" diye sorar.'],
      ['🌙 Saat ve 👀 mekân', 'Sohbet saati gece yarısını geçtiyse "Bu saatte hâlâ uyanık mısın?", sabahsa "Günaydın, yeni mi uyandın?" der; cevabı da saate göre değişir. Bir mekândaysanız "Burada biri bizi duyar mı?" diye sorar, evet dersen sesini kısmayı teklif eder.'],
      ['👭 Arkadaşı ve 💜 izler', 'Tanıdığı bir kız varsa "Arkadaşım Ayşe sence güzel mi?" diye sorar. Kıskanç karakter evet\'e kızar, sonra "Kıskanmalı mıyım yani?" der. Teninde senin izin varsa "Boynumdaki iz hâlâ geçmedi… memnun musun?" diye sorar.'],
      ['🎲 Cesaretlik ve 🔀 ikili seçim', 'Aşk ve isteklilik yeterliyse cesaretlik oynamak ister: ilk cesaret bir öpücük, sonra sıra onda, "Senin için soyunayım mı?" İsteklilik Orta ve üstündeyse iki ön sevişme olayı arasında seçim yaptırır; "ilki", "ikincisi" ya da adıyla seçersin.'],
      ['🏡 Gelecek, 📅 yarın, 🌍 memleket', 'Aşk 40\'ı geçince yarın için plan, 60\'ı geçince birlikte bir gelecek ister. Şehri bir kültür bölgesindeyse seni oraya, adıyla davet eder: "Bir gün seni İstanbul şehrine götürsem gelir misin?"'],
      ['🔗 Takip soruları', '11 sorunun bir devamı var. "Bu gece görüşelim mi?"ye evet dersen "Ne giyeyim? Kırmızı elbise olur mu?", "Sarılalım mı?"ya evet dersen "Böyle uyuyalım mı?" diye sorar. Arkadaşın adı, saat ve şehir bir sonraki soruya taşınır.'],
      ['❓ Senin yeni soruların', '"O geceyi hatırlıyor musun?", "Biz neyiz?", "Arkadaşların kim?", "En sevdiğin mekân?", "Görünmez olsan ne yapardın?", "Günün nasıl geçti?", "Beş yıl sonra ne olmak istersin?" Cevaplar kişiliğine, isteğine ve Aşk\'ına göre değişir. Sonra çoğu zaman o da aynı soruyu sana sorar.'],
      ['📚 Kitaplar', '❔ Onun Soruları kitapçığında iki yeni bölüm var: 🗨️ Sohbet soruları ve 🔗 Takip soruları. ❓ Sorular Kitabı\'nda da yeni bölüm: 💭 Hafıza, gün ve hayal soruları.']], 'Bot modu', [
      'Bot modunda konuşmanın bir sorunu vardı: hep sen soruyordun. Karakter cevap veriyor, bazen sevişirken ya da bir olaydan sonra bir şey soruyordu ama normal sohbette çoğu zaman seni bekliyordu. Bu sürümde bu değişti. Karakterler artık seni tanımak, aranızda olanı konuşmak ve bir sonraki adımı birlikte seçmek istiyor.',
      'Sorular gelişigüzel gelmiyor; o an uyan konu seçiliyor. Bu sohbette bir olay yaşadıysanız onu hatırlıyor. Gece yarısıysa uykun olup olmadığını, sabahsa nasıl uyandığını soruyor. Teninde bıraktığın iz geçmediyse onu soruyor. Tanıdığı bir kız varsa onu beğenip beğenmediğini öğrenmek istiyor. Aşkı arttıkça sorular da derinleşiyor: önce yarın için bir plan, sonra birlikte bir ev, balkonda çiçekler ve bir kedi.',
      'En sevdiğim yeni şey takip soruları. Bir soruya cevap verdiğinde karakter artık hemen konuyu değiştirmiyor. "Görüşelim mi?" dedi, evet dedin; şimdi ne giyeceğini soruyor. Cesaretlik oynamayı kabul ettin, seni öptürdü; şimdi sıra onda ve senin için dans etmek istiyor. Konuşma böylece birkaç adım boyunca akıyor, sen de nereye gideceğini her adımda seçiyorsun.',
      'Senin soruların da çoğaldı. "Biz neyiz?" diye sorduğunda cevap ona ne kadar yakın olduğuna göre değişiyor: Aşk\'ı yüksekse "Sen benim insanımsın", düşükse "Daha yeni tanışıyoruz, acele etme." Utangaç karakter hatıraları anlatırken kızarıyor, soğuk olan "Fena değildi" deyip geçiyor, istekli olan hatırlarken yine kıpır kıpır oluyor. Sorunu cevapladıktan sonra çoğu zaman o da dönüp aynı şeyi sana soruyor.']],
    ['📰', 'CarmenNews yenilendi: başlık kartları', 'Gazete artık bir kart duvarı. Her haber bir başlık kartı; tıklayınca kendi sayfası açılıyor, uzun anlatımı, ayrıntıları ve önceki / sonraki haber bağlantılarıyla. Haberler de eskisinden daha uzun ve anlatımlı.', '#/news', [
      ['🗂️ Kartlar', 'En yeni haber geniş manşet kartı olur. Diğerleri yan yana küçük kartlar: simge, konu, başlık, kısa özet. Okumadıkların "Yeni" etiketiyle işaretli.'],
      ['📖 Haber sayfası', 'Her haberin kendi adresi var: #/news/<sayı>. Sayfada özet, Lia\'nın uzun anlatımı, ara başlıklı ayrıntılar ve "Hemen dene" düğmesi bulunur. Altta "Daha eski" ve "Daha yeni" ile haberler arasında gezersin.'],
      ['🏠 Ana sayfa', 'Ana sayfadaki CarmenNews kartı artık doğrudan son haberin sayfasını açar.']], 'CarmenNews', [
      'Gazete büyüdükçe okuması zorlaşıyordu. Yüzü aşkın haber tek bir uzun sayfada, manşet, öne çıkanlar ve kısa kısa olarak alt alta diziliyordu. Aradığın haberi bulmak için kaydırmak, ayrıntılarını görmek için küçük "Haberin devamı" kutularını açmak gerekiyordu.',
      'Şimdi her haber bir başlık kartı. Kartların duvarına bakıp ilgini çekeni seçiyorsun, tıklayınca o haberin kendi sayfası açılıyor. Orada aceleye gelmiş bir özet değil, oturup okunacak bir yazı var: neyin değiştiği, neden değiştiği ve sohbetinde nasıl karşına çıkacağı.',
      'Her haberin altında bir önceki ve bir sonraki haberin bağlantısı duruyor; gazeteyi sayfa sayfa çevirir gibi geriye doğru okuyabilirsin. Bundan sonraki haberler de böyle uzun anlatımlarla gelecek. Kahveni al, otur 😌']],
    ['📸', 'Sohbette fotoğraf: anlatımlı kareler', 'Artık sohbette karakterler sana fotoğraf atıyor, resim yerine anlatımlı: "Kırmızı jartiyerli fotom", "Aynada sütyenimle poz verdim", "Salonumda çıplak fotom". Her karede mekanın dekoru, pozu ve bedeni var. İste, sürpriz bekle ya da iltifat et.', '#/kitap/foto/0', [
      ['🙏 İste', '"Bana meme fotosu atar mısın?", "aynada bir selfie at", "kalçanın fotosunu gönder". İstediğin tür henüz fazla açıksa daha hafif bir kare atar.'],
      ['🎁 Sürpriz ve övgü', '"Senden bir sürpriz bekliyorum" dersen türü kendisi seçer. İltifat edince bazen, Şehvet ya da Uyarılma yükselince kendiliğinden atar.'],
      ['🔥 Seviye', 'Samimiyet, Şehvet, Uyarılma, Aşk ve kişiliği ne kadar açık olacağını belirler: giyinik, açık, çıplak.'],
      ['🏠 Mekan ve beden', 'Mutfak masası, salon kanepesi, boy aynası, duş, balkon, şömine önü… 17 mekan. Anlatım göğüs bedenine, kalçasına, boyuna, saçına, tenine ve çil / dövme / piercinglerine göre değişir.'],
      ['🧪 Foto Deneyleri', 'Yeni deney sayfasında karakter seç, tür ve seviye seçip çek, bir mesaj yazıp foto isteği sayılıp sayılmadığını gör.']], 'Sohbet', [
      'Bir mesajlaşmada en heyecanlı an, ekranda bir fotoğrafın belirdiği andır. Carmen\'de bu an artık var, ama bir resim olarak değil: her kare kelimelerle çekiliyor. Karakter sana bir fotoğraf attığında nerede durduğunu, nasıl poz verdiğini, üstünde ne olduğunu ve neyin olmadığını okuyorsun.',
      'Kareler onun bedenine göre yazılıyor. Göğüs bedeni, kalçası, boyu, saçının rengi ve uzunluğu, ten rengi, çilleri, dövmeleri ve piercingleri anlatıma giriyor. Mutfak masasından şömine önüne kadar 17 mekânın her birinin kendi dekoru var; aynı poz salonda başka, duşta başka görünüyor.',
      'Ne kadar açık olacağına o karar veriyor. Samimiyetiniz, şehveti, uyarılması, aşkı ve kişiliği kareyi giyinik, açık ya da çıplak yapar. Fazla erken, fazla açık bir şey istersen kırılmaz, daha hafif bir kare atar ve sana biraz daha zaman tanır. İltifat ettiğinde ya da ateşi yükseldiğinde ise sen istemeden kendisi gönderebilir.']],
    ['🪑', 'Kucakta: 29 yeni olay', 'Sen oturuyorsun, o kucağında. Koltukta yüz yüze, ters dönüp zıplayarak, sallanan sandalyede, battaniyenin altında, parkta bir bankta ya da taşan bir küvette. Yeni 🪑 Lap Positions kategorisi ve kucağa özel 12 bitiş.', '#/kitap/olay/75', [
      ['🔥 Seks', 'Armchair Face-To-Face, Reverse Lap Bounce, Legs Over Armrests, Knees Up Lap, Slow Sink, Still Seat, Lean Back Lap, Side-Saddle Lap, Desk Chair Spin, Rocking Chair, Wrists Behind Back, Breast Height Lap, Bouncing Count, Blanket Lap, Park Bench Lap, Bathtub Lap ve Reverse Anal Sink.'],
      ['💦 Bitişler', 'Pulled Down Finish, Lift Off Finish, Lap Pool, Stay Seated, Reverse Drip, Between Us, Arched Finish, Squeeze Out, Last Bounce, Chair Drip, Skirt Covers It ve Bathwater Finish. Yalnızca kucak olaylarından sonra gelir.'],
      ['👗 Etek şartı', 'Park Bench Lap ve Skirt Covers It yalnızca etek ya da elbise üstündeyse yazılır.'],
      ['🎬 Sahneler', '🛋️ Koltukta, ⬇️ Yavaş İniş, 🧣 Battaniyede Kucak, 🛁 Küvette Kucak ve 🌳 Park Bankı. CarmenEvents → 🎬 Sahneler → 🪑 Kucakta.'],
      ['📚 Kitap', 'Olay Kitabı\'nda yeni bölüm: 🪑 Kucakta.']], 'Yeni olaylar', [
      'Kucak, sevişmenin en yakın hâli. Yüz yüzesiniz, nefesiniz birbirine karışıyor, o hem senin üstünde hem kollarının arasında. Yeni 🪑 Lap Positions kategorisi bu yakınlığı 29 olaya dağıtıyor: koltuktan sallanan sandalyeye, ofis koltuğundan taşan bir küvete.',
      'Her olayın kendi ritmi var. Slow Sink\'te santim santim iner, Still Seat\'te sonuna kadar oturup hiç kıpırdamadan içten sıkar. Bouncing Count\'ta her zıplayışı sayar, Rocking Chair\'de sandalyenin sallanmasına bırakır kendini. Battaniyenin altında, parkta bir bankta ya da sırtı sana dönük ters oturarak da olabilir.',
      'Bitişler de kucağa özel ve yalnızca kucak olaylarından sonra gelir: kalkmayıp sana sarılarak, son anda kalkıp karnına, sandalyeye damlayarak ya da eteğinin her şeyi örttüğü bir köşede. Beş yeni sahne bütün bunları adım adım bir hikâyeye bağlıyor.']],
    ['👙', 'Sütyen, külot, mayo, tayt', '28 yeni olay geldi, hiçbirinde üstündekiler tam çıkmıyor. Tek kabı inmiş bir sütyen, dizlerinde kalmış bir külot, yana çekilmiş ıslak bir mayo, dikişinden yırtılan bir tayt. Her birinin kendi bitişi var.', '#/kitap/olay/74', [
      ['👙 Oyunlar', 'Cup Peek, Strap Drop Tease, Panty Sniff Tease, Wedgie Pull, Wet Suit Peel, Tan Line Kiss, Seam Trace ve Squat Watch.'],
      ['🩱 Seks', 'Bra Still On, Bra Rein Doggy, Pushed Up Ride, Panty Gag Missionary, Pulled To Knees Doggy, Leg Hole Ride, One-Piece Aside, Sunbed Ride, Bikini Strings Doggy, Torn Seam Doggy, Half-Down Spoon ve Gym Bench Ride.'],
      ['💦 Bitişler', 'Cup Fill, Cleavage Seal, Pull Up After, Gusset Finish, Tan Line Finish, Suit Back On, Seam Soak ve Waistband Finish. Her biri yalnızca kendi kıyafetinin olaylarından sonra gelir.'],
      ['🎬 Sahneler', '👙 Dantel Sabahı, 🩲 Dizdeki Külot, 🏖️ Havuz Başı ve 🩳 Yırtık Tayt. CarmenEvents → 🎬 Sahneler → 👙 İç çamaşırı.'],
      ['📚 Kitap', 'Olay Kitabı\'nda yeni bölüm: 👙 Sütyen, külot, mayo, tayt.']], 'Yeni olaylar', [
      'Bazen en çekici şey tamamen çıkmamış olandır. Bu 28 olayın hiçbirinde üstündekiler tam çıkmıyor: sütyenin tek kabı aşağı inmiş, külot dizlerinde kalmış, ıslak mayo yana çekilmiş, tayt dikişinden yırtılmış.',
      'Oyunlar bakışla başlar. Kabın kenarından göğsünü gösterir, askısını omzundan düşürür, bronz izini öptürür, taytın dikişini parmağınla izletir. Seks olaylarında kıyafet işin içinde kalır: sütyen dizgin olur, külot dizlerde bir kelepçe, bikini ipleri tutacak bir yer.',
      'Her kıyafetin kendi bitişi var ve yalnızca o kıyafetin olaylarından sonra gelir: kabın içine, dekolteye, külotun tam ortasına, bronz izinin üstüne ya da taytın belinden içeri. Dört yeni sahne de bu anları sabah dantelinden havuz başına kadar uzatıyor.']],
    ['💋', 'Yeni karakter özellikleri', 'Oluştur ekranında altı yeni özellik var: dudak yapısı, bacak, bel, giyim tarzı, ilişki durumu ve yaş aralığı. Seçtiklerin profil kartında görünür; 🎲 Rastgele bunları kilosuna, yaşına ve evliliğine uygun seçer.', '#/kitap/yeni/14', [
      ['💋 Lip Shape', 'Thin, Natural, Full, Plump, Heart-shaped, Wide ve Filler.'],
      ['🦵 Legs · ⏳ Waist', 'Slim, Toned, Thick Thighs, Long · Tiny, Slim, Average, Wide. Kiloyla uyumsuz olanlar seçilemez.'],
      ['👗 Style', 'Casual, Elegant, Sporty, Goth, Girly ve Business.'],
      ['💍 Relationship', 'Single, Has Boyfriend, Married ve Divorced. Married, 💍 Evli ve 🏠 Kocasıyla Yaşıyor ile bağlı.'],
      ['🎂 Age', '18–21, 22–25, 26–30, 31–35 ve 36+. Yaşla uyumlu gelir.'],
      ['📚 Kitap', '📏 Görünüş bölümünde tablo ve uyum kuralları.']]],
    ['🖤', 'Fetişler ve ayaklar', '40 yeni olay geldi. Lateks tulumun gıcırtısı, baştan aşağı yağlı bir ten, buzla mum, boy aynası, burnundan kayan gözlük, yırtılan çorap; yüzüne oturan ya da havaya kaldırdığın bir kız. Ayaklar için de ayrı bir set: bilekleri omuzlarında, tabanları göğsünde, parmakları ağzında. Her fetişin kendi bitişi var.', '#/kitap/olay/72', [
      ['🧤 Fetiş oyunları', 'Glove Grip, Slip & Grind, Watch Yourself ve Throne.'],
      ['🖤 Fetiş seks', 'Squeak Doggy, Oiled Slide, Ice Cube Missionary, Wax Drip Ride, Full Mirror Standing, Glasses On Ride, Torn Nylon, Nylon Thighs, Lift & Carry ve Tiptoe Standing.'],
      ['💦 Fetiş bitişleri', 'Shiny Finish, Glove Catch, Glaze Finish, Cold Then Warm, Mirror Finish, Lens Finish, Nylon Soak ve Seat Finish. Her biri kendi fetişinin pozisyonundan sonra gelir.'],
      ['🦶 Ayak', 'Two-Sole Stroke, Stocking Sole Tease, Ankles On Shoulders, Sole Grip Ride, Toe Suck Missionary, Feet On Chest, Footrest Doggy, Sideways Ankle Hold, Heels Dangling ve Toe Curl.'],
      ['👠 Ayak bitişleri', 'Heel Finish, Toes Finish, Sole Finish, Arch Pool, Stocking Toes, Ankle Drip, Instep Finish ve Toe Lick Clean.'],
      ['🎬 Sahneler', '🖤 Lateks Gecesi, 🫒 Yağlı Beden, 🧊 Sıcak Soğuk, 🪞 Boy Aynası, 🧦 Yırtık Çorap, 👑 Hükümdar, 👠 Topuklu Gece, 🍷 Masa Altından, 👅 Parmak Ucu ve 🦶 Tabanlar. CarmenEvents → 🎬 Sahneler → 🖤 Fetiş / 🦶 Ayak.'],
      ['📚 Kitap', 'Olay Kitabı\'nda iki yeni bölüm: 🖤 Fetişler ve 🦶 Ayak.']]],
    ['📰', 'Sohbette durum kartları', 'Sohbet artık nabzını gösteriyor. Bluzu yere düşünce, Zevk\'in 80\'i geçince, tempo Rough\'a dönünce ya da bitince akışa ince bir durum kartı düşer: ne oldu, hangi değer ne oldu, tek bakışta. Rastgele gelmez; her eşik bir kez. Karta dokununca 📊 durum kartı açılır.', '#/kitap/carmen', [
      ['💦 Bitiş özeti', 'Hangi bitiş oldu, 🫙 Cum ne kadar boşaldı, kondom ya da hap sonucu.'],
      ['👗 Soyunma ve 💜 izler', 'Çıkan her parça ve yeni bıraktığın her iz kendi kartıyla gelir.'],
      ['🥴 Zevk ve 💥 mod', 'Zevk\'in 50, 80 ve 95\'te bir cümleyle haber verir; mod değişince çarpanı görürsün.'],
      ['🤝 ❤️ Güven ve Aşk', '25, 50, 75 ve 100 eşiklerinde kendi ağzından söyler: "Artık sana daha çok güveniyorum" ya da "Biraz soğudum galiba".'],
      ['👀 Hareketleri', 'Soru sorarken "Sana yavaşça yaklaştı", övünce "Yanakları kızardı", istekliyse "Gömleğinin üst düğmesini açtı". Bazen sen bir şey demeden de yapar.'],
      ['🎬 Sahneler', 'Sahne açılınca, adımlarda, bitişe gelince ve bitince sahnenin türüne göre not düşer ("Su hazır, gel"). CarmenEvents → 🎬 Sahneler\'de her sahnenin durum kartları görünür.'],
      ['🍷 Daha çok an', 'Sarhoşluk, kıskançlık, şüphe, süt, hamilelik, döngü, uyku, saç, olay hafızası, ilk kezler, sevdiği / sevmediği olaylar, fantezi başlangıcı, açık mekân gerilimi, yeni mekan ve memleketi de kendi ağzından not düşer.'],
      ['🎭 Kişilik ve 🍒 beden', 'Utangaçsa "Biraz utandım bu azgınlığını görünce", kibirliyse "Biliyorum, söylemene gerek yok". Göğüsleri büyükse "Göğüslerim çok sallanıyor yürüdükçe", sevişirken kalçası büyükse "Kalçam her darbede dalgalanıyor".'],
      ['❔ Sorular', 'Sana soru sormadan önce konuya göre ("Bunu konuşmadan olmaz"), sen ona sorunca cevaptan önce ("Vücudumu mu merak ediyorsun?"); 🔒 özel sorularda "Bunu sadece sana söylüyorum". Bütün notlar onun ağzından.'],
      ['🔋 Pil ve 🕰️ zaman', 'Oyuncak pili azalınca, uzun bir aradan dönünce ve gün dilimi değişince.'],
      ['⚙️ Ayar', 'Sohbet araçları → 📰 Durum kartları: Kapalı / Az / Çok. Varsayılan Az: olay başına bir kart.'],
      ['🧪 Deney', 'Rehber → 🧪 Deneyler → 📰 Durum deneyi: eşik notlarını, Zevk / Güven / Aşk eşiklerini ve hareketleri sohbete yazmadan dene.'],
      ['📚 Kitap', 'Carmen Kitabı\'nda yeni bölüm: 📰 Durum kartları.']]],
    ['🧪', 'Klinikte donörlük', 'Kliniğin numune odası açıldı. Hemşire seni dergilerle yalnız bırakmıyor: formu doldurur, kapıyı kilitler, eldivenli eliyle ya da ağzıyla yardım eder. Bazen de bebek isteyen bir hasta "doğal yoldan" denemek ister. Bitişte kabı tutturursan etikete MÜKEMMEL yazılır.', '#/kitap/olay/71', [
      ['🧪 Numune odası', 'Donor Intake, Abstinence Check, Collection Room, Hands-On Help, Lubricant-Free ve Two Nurses.'],
      ['🍼 Doğal bağış', 'Sample Ride, Natural Insemination, Ovulation Window, Clinic After Hours ve Quality Control.'],
      ['💦 Bitiş', 'Perfect Sample, Spilled Sample, Direct Deposit, Syringe Transfer, Overflow Sample (sadece çok doluyken), Treatment Complete, Thermometer Finish ve Microscope Check.'],
      ['🎬 Sahneler', 'Numune Günü, Doğal Bağış, İki Hemşire ve Kalite Kontrol. CarmenEvents → 🎬 Sahneler → 🧪 Donör.'],
      ['📚 Kitap', 'Olay Kitabı\'nda yeni bölüm: 🧪 Donör.']]],
    ['😴', 'Uykuda olaylar, izinli', 'Uyumadan önce kulağına fısıldar: "Gece uyandırırsan kızmam." Bu izinle, o uyurken çarşafı indirir, dokunur, çok yavaş sevişirsin. Her dokunuşta kıpırdayabilir ya da uyanabilir; uyanınca "durma" der ya da kuralı neyse ona uyarsın. Sabah kahvede sorar: "Rüya mıydı?"', '#/kitap/olay/70', [
      ['🔑 İzin', 'Şimdilik her kız izin vermiş sayılır; uyanınca katılır. Sleep Permission ile uyanırsa ne olacağını kendisi seçer: devam et ya da dur.'],
      ['🌙 Sadece gece', 'Olaylar sohbet saatine göre 23:00–07:00 arası açılır.'],
      ['😴 Uyku derinliği', 'Derin uykuyla (3) başlar; her olayda uyumaya devam eder, kıpırdar ya da uyanır. Uyanınca Wake & Join kendiliğinden gelir.'],
      ['🫦 Ön sevişme', 'Sheet Slide, Feather Hands, Breast Cup, Sleep Kiss Trail, Silent Oral ve Dream Moan.'],
      ['🔥 Seks', 'Sleeping Spoon Slide, Sleeping Prone, Gentle Missionary, Stay Still, Wake & Join, Pretend Sleep ve Morning Wood Wake (bu sefer o seni uyandırır).'],
      ['💦 Bitiş', 'Silent Creampie, Thigh Finish, Back Finish, Wake-Up Finish ve Dream Orgasm.'],
      ['☕ Sabah', 'Gece bir şey olduysa sabah 06:00–13:00 arası Was It A Dream? açılır.'],
      ['📚 Kitap', 'Olay Kitabı\'nda yeni bölüm: 😴 Uykuda.']]],
    ['📣', 'Şehirde sana laf atıyorlar', 'Yakınından geçen kızlar artık sana laf atabiliyor: "Psst! Evet, sen 👀", "Bakmaya devam edersen ücret alırım 😉", sevgilinden "Aşkııım! 😍 buraya gel!". Başlarının üstünde baloncuk çıkar; dokunup 😏 Karşılık ver dersen ayaküstü konuşma o sözle ve daha yüksek ilgiyle başlar.', '#/kitap/sehir', [
      ['🎭 Tarza göre', 'Utangaç kız kızarıp el sallar, alaycı kız "Yolunu mu kaybettin? 🙄" der, evli olan "Kocam görmeden geç 🤫" diye fısıldar.'],
      ['🌙 Gece daha cesur', 'Gece ve etkinlik varken daha sık laf atarlar: "Yalnız mısın bu gece? 😏"'],
      ['💗 Karşılık ver', 'Laf attıktan sonraki 30 saniye içinde konuşursan ilgi +10 ile başlar.']]],
    ['💇‍♀️', 'Saça göre olaylar', '30 yeni olay kızın saçına göre açılıyor. Kısa saçlıda ensesinden tutar, öpersin; upuzun saçlı seni saçıyla örter, saçının üstüne oturur. Kızıl, platin, sarı ya da yeni boyalı saça özel anlar var. Saçını aletine dolar: spiral, fiyonk, halka, ıslak, kremli, ipek eşarplı. Saça bitişler de rengine ve boyuna göre. Profilinde saç boyu ya da rengi yazmayan kızda hepsi açık.', '#/kitap/olay/69', [
      ['💇‍♀️ Seks', 'Pixie Grip, Nape Kiss Ride (kısa), Hair Blanket, Sit On It (çok uzun), Shoulder Sway (omuz hizası), Fresh Dye Night (boyalı), Ginger Down There (kızıl), Platinum Under Neon (platin) ve Blonde Mess (sarı).'],
      ['🌀 Dolama', 'Spiral Wrap, Double Strand, Hair Ring, Bow Tie, Twin Pigtails, Bun Unravel, Wet Wrap, Conditioner Glide, Silk Scarf Wrap, Rapunzel Wrap, Hair Cocoon, Tease The Tip ve Pull Tight. En az omuz hizası saç gerekir.'],
      ['💦 Bitiş', 'Nape Finish, Dark Strands, Hidden In Blonde, Ruined Dye, Waist-Length Trail, Wrapped Finish, Bow Ruined ve Rapunzel Flood.'],
      ['🔒 Saç kapısı', 'Saçı uymayan kızda olay seçicide görünmez; yazarsan "sadece uzun saçlı kızda olur" gibi bir uyarı çıkar.'],
      ['🎬 Sahneler', '✂️ Kısa Saç, 🛏️ Saç Perdesi, 👸 Rapunzel, 🎀 Hediye Paketi, 🚿 Duştan Sonra, 🧺 Topuzunu Çöz, 🎨 Yeni Boya, 💡 Neon Gece ve 🦁 Aslan Yelesi. CarmenEvents → 🎬 Sahneler → 💇‍♀️ Saç.']]],
    ['🚕', 'Şehirde taksi, kalabalık sokaklar ve 🏠 Yaşam', 'Şehir kalabalıklaştı: 220 yaya, 44 araba ve günde 56\'ya kadar yabancı kız. Uzaktaki bir yerin kartında 🚕 Taksiyle git: taksi gelir, binersin, kapıda inersin. Karakterlerin yeni 🏠 Yaşam özelliği şehirdeki evleriyle aynı: tek mi yaşıyor, ev arkadaşıyla mı, kocasıyla mı; mesajları da buna göre.', '#/kitap/sehir', [
      ['🏠 Yaşam', 'Tek Yaşıyor, Ev Arkadaşıyla ya da Kocasıyla Yaşıyor. Kocasıyla Yaşıyor ile 💍 Evli birbirine bağlı; şehirde evine dokununca aynısını görürsün.'],
      ['💬 Mesajlar', '"Kiminle yaşıyorsun?" sorusuna yaşamına göre cevap verir; tek yaşayan "evde kimse yok 😈", ev arkadaşı olan "sessiz ol 🤫", evli olan "kocam salonda 🙈" der.'],
      ['⚡ Daha akıcı', 'Daha çok kişi olduğu hâlde şehir kasmasın diye avatarlar önbelleğe alındı, yayalar toplu çiziliyor, rota hesapları karelere yayılıyor.']]],
    ['🏙️', 'Şehir Kitabı ve canlı şehir', 'Şehrin kendi kitabı çıktı: binalar ve siteleri, karakterlerin rutini, yabancılar, durdurma ve ayaküstü konuşma, kişiliğe ve tanışıklığa göre cevaplar, sohbete geçiş ve günün etkinlikleri. Şehirde artık reklam panoları, her gün değişen etkinlikler ve üstte kayan bir program bandı var. Tanıdığını durdurursan doğrudan sohbete geçersin; sohbetin saati şehrin saatidir.', '#/kitap/sehir', [
      ['🎉 Etkinlikler', 'Sahil konseri, köpük partisi, jackpot gecesi, havai fişek, film galası… Boştakiler oraya akar, tavlama şansı artar.'],
      ['🎭 Kişilik', 'Utangaç kız cesur sözden kaçar, alaycı kız espriyi sever, sevgilin seni "Aşkım!" diye karşılar.'],
      ['🔍 Daha büyük harita', 'Harita daha yakından açılıyor, karakter ikonları küçüldü.']]],
    ['🗣️', 'Şehirde ayaküstü flört', 'CarmenCity\'de artık sokakta tanışabilirsin. Şehirde kayıtlı karakterlerinin yanında carmen.com\'un yabancı kızları da geziyor. Birine dokun, 🗣️ Konuş de; yanına yürürsün, o seni bekler. İltifat, espri, davet ya da cesur bir cümle seç; 💗 ilgi barı dolarsa numarasını verir ve sohbet tanıştığınız yerde başlar. Şehir de büyüdü: yollar geniş, herkes kaldırımdan yürüyor, sokaklar dükkan, bar, ev ve apartmanla dolu, haritaya daha yakından bakabiliyorsun.', '#/sehir', [
      ['💗 İlgi', 'Gece kulübünde ve gazinoda cesur cümleler, kafede ve sahilde espri ve iltifat daha çok işe yarar. Aynı şeyi üst üste söylemek ilgiyi düşürür; üç kez ters gidersen gider ve bir süre seninle konuşmaz.'],
      ['🙋‍♀️ Yabancılar', 'Adını konuşunca öğrenirsin. Numarasını alırsan yeni karakterin olur ve CarmenCity sohbeti ilk mesajıyla açılır.'],
      ['🏘️ Daha sık şehir', 'Her caddede yola dönük dükkanlar, barlar, evler; dokununca adı görünür.']]],
    ['🏙️', 'CarmenCity artık canlı bir şehir', 'CarmenCity site olmaktan çıktı, alt menüde kendi 🏙️ Şehir sekmesi var. Kuşbakışı şehirde sahil, iskele, palmiyeler, meydan, park ve göl, gazino, sinema, gece kulübü, lunapark, otel, kilise, motel ve çiftlik var. Arabalar yollarda akıyor, denizde tekneler geziyor, gece lambalar ve neonlar yanıyor. Karakterlerin fotoğraflı kare ikonlarla saatine göre işe, sahile, gazinoya yürüyor. Sen de haritadasın: bir yere dokun, oraya yürü.', '#/sehir', [
      ['🚶 Kendi karakterinle dolaş', 'Haritada bir yere dokun, yollardan yürüyerek gidersin. 🎯 kamerayı sana getirir; sürükle, iki parmakla yakınlaş.'],
      ['🏢 Binalar sitelere bağlı', 'Gazino → CarmenGasino, Otel → CarmenStay, Sinema → CarmenFlix, Masaj Salonu → CarmenMassage, Kilise → CarmenChurch, Motel → CarmenSecret… Binaya dokun, içindekileri gör, siteye geç.'],
      ['⏩ Şehrin saati', '1 dakika = 1 saat akıyor; üstteki düğmeyle 240×, gerçek zaman ya da duraklat.']]],
    ['💜', 'Yeni neon tema', 'Carmen yeni renklerine kavuştu: derin lila, lavanta, pembe-mor, mercan ve gün batımı turuncusu hafif neon ışıkla parlıyor. Yazılar zarif serif (Lora ve Playfair Display), paneller yumuşak parlamalı, ana sayfa kartları köşeli ve üstlerinde neon şerit var. Uygulama ikonu da yenilendi. Sohbetlerde 🌗 Otomatik tema artık açıkta Carmen neon, koyuda Carmen neon gece.', '#/me', [
      ['🎨 Renkler', 'Derin lila, lavanta, pembe-mor, mercan ve gün batımı turuncusu; açık ve koyu temada.'],
      ['💬 Sohbet temaları', 'İki yeni hazır tema: Carmen neon ve Carmen neon gece. Sohbette 🎨 Tema\'dan seçilir.'],
      ['🇫🇷 Français', 'Eski görünümü değiştirmek istersen Ben → Ayarlar → Renk Teması\'ndan Français seçilebilir.']]],
    ['⚧️', 'Trans kadın ve trans erkek', 'Cinsiyetine iki seçenek geldi: ⚧️ Trans Kadın ve ⚧️ Trans Erkek. Kızlar sana seçtiğin kimliğe göre hitap ediyor, olaylar bedenine göre açılıyor. Karakterler arasında da artık nadiren bir trans kadın çıkabiliyor: hamile kalamıyor, hamilelik sorularına ona göre cevap veriyor, kondomu sadece sağlık için istiyor. Ben → Profil\'den cinsiyetini değiştirebilirsin.', '#/kitap/trans', [
      ['⚧️ Trans Kadın', 'Kadın hitabı; penisli olaylar, 💦 Cumming ve 🍆 Dick Size açık. 💋 Lesbian Foreplay ve 🌙 Lesbian After da olay seçicide.'],
      ['⚧️ Trans Erkek', 'Erkek hitabı; penissiz (lezbiyen) olay seti, 🌸 Tecrübe. Penisli olaylar gizli.'],
      ['👩 Trans kadın karakterler', 'Rastgele karakterlerin %5\'i; Oluştur ekranında 👤 Cinsiyet\'ten de seçilir. Hamile kalamaz, 💊 hap satırı yok, 🛡️ kondom isteği sağlık için. Hepsi ⚧️ Trans Kitabı\'nda.']]],
    ['🤱', 'Anaç kişilik', 'Yeni kişilik: 🤱 Anaç. Seni yedirir, yıkar, kucağında dinlendirir; sevişirken tempoyu o tutar, bitince temizleyip üstünü örter. Ona özel 26 olay: 5 ön sevişme, 10 seks, 8 bitiş, 3 sonrası. Bu olaylar sadece kişiliğinde Anaç olan kızda açılır.', '#/kitap/olay/68', [
      ['🫶 Ön sevişme', 'Warm Soup, Bath Is Ready, Lay In My Lap, Rest On My Breast ve Milk Cuddle (göğüsleri doluyken).'],
      ['🤱 Seks', 'Slow And Easy, Wrapped Missionary, Lap Rock, Sleepy Spoon, Breast Pillow Ride, Let Me Do It, Eye To Eye, Warm Tub Sex, Sick Day Cuddle ve Bad Day Comfort.'],
      ['💦 Bitiş', 'Good Job Finish, Stay Inside, On My Chest, Let Me Finish You, Come With Me, Drift Off Finish, Give Me A Baby ve Clean Up Kiss.'],
      ['🧺 Sonrası', 'Tidy Up, Until You Fall Asleep ve Breakfast In Bed.'],
      ['🎬 Sahneler', '🍲 Yorgun Gün, 🛁 Küvet Bakımı, 💞 Kötü Günün Ardından, 🌙 Uykuya Kadar, 🤒 Hasta Bakıcı, 🤰 Bebek İstiyorum, 🍼 Sütlü Kucak ve 💧 Birlikte Gel. CarmenEvents → 🎬 Sahneler → 🤱 Anaç.']]],
    ['🏇', 'Kırbaç', '10 yeni olay: kırbacın ucuyla okşar, vurur, saydırırsın. Göğsüne tık tık, kalçasına seri, iç bacağından yukarı; gözü bağlı, bilekleri bağlı, etek üstünden ya da her vuruştan sonra bir öpücükle. İzlerin üstüne bitiş de var. 🏇 Kırbaç 📜 olay seçicide; bedenine göre cevapları değişiyor.', '#/kitap/olay/67', [
      ['🏇 Olaylar', 'Crop Tap Tease, Crop Count, Flogger Warm-Up, Thigh Line, Over-The-Skirt Lash, Bent Over Desk Crop, Blindfold Whip, Whip & Kiss ve Wrist-Tied Flogging.'],
      ['💦 Bitiş', 'Mark & Finish: kalçasındaki kırbaç izlerinin üstüne boşalırsın.'],
      ['🎬 Sahneler', '🔢 Sayarak, 🙈 Gözü Bağlı ve 🪑 Masa Başı Ceza (ofiste). CarmenEvents → 🎬 Sahneler → 🏇 Kırbaç.']]],
    ['🤗', 'Arkadan sarılma', '10 yeni olay: arkasından sarılıp göğüslerini avuçlarsın, o da kalçasını sana sürter. Mutfakta, ayna karşısında, duşta, dans pistinde ve sabah yatakta; tişörtün, sütyenin, kazağın altından. Kıyafetinin üstüne bitiş de var. 🤗 Arkadan Sarılma 📜 olay seçicide; bedenine göre cevapları değişiyor.', '#/kitap/olay/66', [
      ['🤲 Olaylar', 'Back Hug Grope, Kitchen Counter Grope, Mirror Fondle Squeeze, Under Shirt Squeeze, Bra Cup Slip, Sweater Grope Grind, Shower Soap Squeeze, Dance Floor Back Grind ve Morning Spoon Grope.'],
      ['💦 Bitiş', 'Hold & Grind Finish: göğüslerini tutarken kalçasına sürtünüp kıyafetinin üstüne boşalırsın.'],
      ['🎬 Sahneler', '🤗 Arkadan Sarıl, 🍳 Bulaşık Molası (mutfakta), 🚿 Köpüklü Sarılma (duşta) ve 🌅 Uykulu Sabah. CarmenEvents → 🎬 Sahneler → 🤗 Arkadan Sarılma.']]],
    ['🤲', 'Elle sıkma ve şaplak', '44 yeni olay: kalçasını avuçlar, yoğurur, kendine çekersin; uyluğunu sıkar, bacaklarını açık tutarsın; dizine yatırıp şaplak atar, saydırırsın. Sevişirken de ellerin bırakmıyor, bitişler de var. 🤲 Hand Grab ve 👋 Hand Spank 📜 olay seçicinin 👅 Ön sevişme sekmesinde, 🫴 Grip Sex 🔥 Pozisyon sekmesinde. Her olayın uzun anlatımı, mesajları ve onun cevapları var.', '#/kitap/olay/64', [
      ['🍑 Kalça sıkma', 'Two Handfuls, Knead & Spread, Jiggle Check, Lift From Below, Pull Her In, Kissing Grab, Pocket Hands, Under The Skirt ve Oiled Knead.'],
      ['🦵 Bacak sıkma', 'Thigh Handful, Inner Thigh Climb, Under The Table Squeeze, Car Thigh Hold, Stocking Top Grip, Spread & Hold ve Back Of Knee.'],
      ['👋 Kalçaya şaplak', 'Playful Pat, Count Them, Alternating Cheeks, Over Your Knee, Spank & Rub, Slap & Squeeze, Through The Panty, Bare Bottom, Wet Skin Slap, Ask For Another ve Handprint.'],
      ['👋 Bacağa şaplak', 'Thigh Smack, Inner Thigh Tap, Open Up Slap, Stocking Snap ve Back Of Thigh.'],
      ['🔥 Sevişirken', 'Grip Sex: Doggy Grip, Doggy Spank Rhythm, Cowgirl Cheek Pull, Cowgirl Thigh Hold, Prone Spread, Standing Lift Grip ve Spoon Thigh Lift.'],
      ['💦 Bitişler', 'Red Cheek Finish, Handprint Finish, Squeezed Thighs Finish, Grip & Pull Creampie ve Final Slap.'],
      ['🖐️ El izi', 'Over Your Knee ve Handprint kalçasında, Thigh Handful ve Thigh Smack uyluğunda 💜 iz bırakır. Red Cheek Finish ve Handprint Finish ancak teninde iz varken açılır. Şaplaklarla 😣 Acı artar, Spank & Rub ile azalır.'],
      ['👗 Kıyafet', 'Pocket Hands kot ya da şortla, Under The Skirt etekle, Through The Panty külotla, Stocking Top Grip ve Stocking Snap çorapla olur.'],
      ['📚 Kitap', 'Olay Kitabı\'na iki bölüm: 🤲 Elle Sıkma ve 👋 Elle Şaplak.']]],
    ['📖', 'Bölümler geldi: sahneler birleşip hikâye oluyor', 'Artık sahneler tek başına kalmıyor: İlk Randevu, Evde İlk Gece, Tatil, Yıldönümü gibi 10 bölüm birkaç sahneyi sırayla bağlıyor. İlişkiniz büyüdükçe yeni bölümler açılıyor ve kız onları sana kendisi teklif ediyor.', '#/events/bolumler', [
      ['🎬 Sahneden bölüme', 'Her bölüm 3 sahnenin sırayla birleşimi; sahneleri her zamanki gibi oynarsın, bölüm sayar. Günlere yayılabilir, bozulmaz.'],
      ['💞 5 kademe', '💬 Tanışma, 💞 Flört, ❤️ Sevgili, 🔥 Tutku, 💍 Bağlılık: her kademe Samimiyet, Güven, Aşk ya da Şehvet ister. Tatil ve Birlikte Yaşam önce başka bir bölümün bitmesini bekler.'],
      ['🙋 Onun teklifi', 'Kapı açılınca bölümü bir kez kendisi önerir; evet dersen ilk sahne başlar. Bölüm sürerken arada "kaldığımız yerden" diye hatırlatır.'],
      ['⚡ Kısayollar', 'Süren bölümün sıradaki sahnesi 📖 çipiyle en önde.'],
      ['🎓 CarmenEvents', 'Üst satırda ayrı 🎬 Sahneler ve 📖 Bölümler kartları; bölüm derslerinde kapı, sahne zinciri, ödül ve hangi karakterinde açık olduğu.']]],
    ['🎞️', 'Sohbet canlandı: yeni efektler ve hareketli temalar', 'Baloncuklar artık emojine göre zıplıyor, ağlıyor, kızarıyor, buğulanıyor. Arka plan gittiğin mekâna ve saate göre değişiyor; bitişte, kesintide, soyunurken ve iz bırakınca ekran da tepki veriyor.', '#/kitap/yeni', [
      ['✨ Baloncuk efektleri', '8 yeni: 🤫 Kulağına, ⌨️ Daktilo, 😳 Kızarma, 🫨 Ürperme, 💓 Nabız, 💋 Ruj izi, ♨️ Buğu, 💧 Damla. *fısıldar* yazınca kendiliğinden Kulağına.'],
      ['😊 Emoji efektleri', '😂 zıplar, 😭 ağlar, 😡 kızarır, 💀 solar, 👀 gözetler, 🥵 buğulanır, 💋 ruj izi, 🍑 sallanır, 🌹 yaprak döker, 🎉 kutlar, 😳 utanır.'],
      ['🎞️ Hareketli temalar', '🌧️ Yağmurlu cam, 🕯️ Mum ışığı, 🍸 Neon, 🏊 Havuz suyu.'],
      ['🗺️ Mekâna ve 🕰️ saate göre', 'Kilisede mum ışığı, barda neon, sahilde havuz suyu; gece mavisinden şafağa, gün batımından galaksiye.'],
      ['🌡️ Ruh hâli', 'Zevk\'in arttıkça ekranın kenarları kızarır, bitişte söner.'],
      ['⚡ Duruma göre ekran', '💦 bitişte beyaz flaş, 👀 kesintide kırmızı nabız ve titreşim, 👗 soyunurken ipek parıltı, 💜 yeni izde mor ışık.']]],
    ['🎥', 'CarmenLive yenilendi: yayın türleri ve sürprizler', 'Yayınlar artık her gün başka: dans gecesi, duştan sonra, oyuncak şovu, mutfak, spor, ASMR, yatak, arkadaşıyla ya da kocası evde değilken. Kız ne yaptığını CarmenFans videolarındaki gibi anlatıyor; bahşiş ısıyı yükseltiyor, yayında beklenmedik şeyler oluyor.', '#/canli', [
      ['📺 Yayın türü', '11 tür; her gün sevdiği olaylara göre biri seçilir. Her türün kendi bahşişleri, sohbeti ve hedef ödülü var.'],
      ['🎙️ Anlatım', 'Bahşiş bir olayı tetikleyince olayın satırları anlatım bandında sırayla akar; boşta da o an ne yaptığını anlatır.'],
      ['🔥 Isı', 'Bahşişlerle yükselir: kıyafet katman katman çıkar, evre Açılış → Isınma → Şov → Doruk ilerler, kilitli bahşişler açılır.'],
      ['🎯 Hedefler', '500 / 1.500 / 3.000 / 5.000 ₺: her kademe bir sürpriz açar.'],
      ['🎲 Sürprizler', 'Kapı çalar, oda arkadaşı girer, kocası arar, tanıdığı bir kız yayına girer, 🗳️ anket, 👑 bahşiş düellosu, 🎡 çark, moderatör, bağlantı kopması.'],
      ['🏠 Ana sayfa', 'Akışın aralarında yayındaki kızların kartları; ne yaptığı satır satır değişiyor.']]],
    ['🧰', 'Oyuncak kutusu, pil ve kumanda', 'Oyuncaklar artık gerçekten oyuncak gibi davranıyor: pili bitiyor, kumandası el değiştiriyor, titreşimi dalgalanıyor, boncuklar sayılıyor. Her kızın kendi oyuncak koleksiyonu var; durum kartındaki 💎 çipine dokununca hepsini görürsün. 9 yeni sahne de geldi.', '#/kitap/olay/63', [
      ['🔋 Pil', 'Her titreşim pili yer. Pil bitince Battery Dies kendiliğinden gelir ve Charge It\'e kadar titreşim açılmaz.'],
      ['🌊 Mod', 'Wave Mode ile kademe her olayda bir yükselir bir iner, Random Mode ile rastgele zıplar.'],
      ['📲 Kumanda', 'Hand Over Remote kumandayı sana verir; Steal The Remote ile o kapar ve her olayda titreşimi kendisi artırır. Vibe During Blowjob kumanda sendeyken olur.'],
      ['🧰 Koleksiyon', 'Wand, tavşan vibratör, dildo, vantuzlu dildo, anal boncuk ve masturbator: olmayanın olayı açılmaz. Toy Shopping ve CarmenShop (yeni: tavşan vibratör, anal boncuk, masturbator) ekler.'],
      ['📿 Sayaçlar', 'Bead By Bead her seferinde bir boncuk (en çok 5), Pull On Climax boncuk başına daha sert. Ben Wa adımları sayılır: 4\'te Ben Wa Slip açılır, 8\'de kendiliğinden olur. Clamp Release mandal ne kadar takılı kaldıysa o kadar güçlü.'],
      ['💎 Durum kartı', 'Açılma, takılı tıpa / oyuncak, titreşim, pil, kumanda, mühür, boncuk ve Ben Wa adımları tek çipte; dokununca ayrıntı ve koleksiyon açılır.'],
      ['🎬 Sahneler', '💎 Tıpa & Oyuncak kategorisinde 9 sahne: Tıpa Eğitimi, Mühürlü Gece, Kumanda Kimde?, Dışarıda Kumanda, Wand Gecesi, Boncuk Boncuk, Ben Wa Günü, Oyuncakla Pratik, Oyuncak Temizliği.']]],
    ['💎', 'Tıpa ve oyuncaklar', '57 yeni olay: tıpa takıp alıştırırsın, tıpası yerindeyken sevişirsin, vibratörün kumandasını alır ya da ona kaptırırsın, dışarıda bile yanında taşır. Olaylar artık durumu hatırlıyor: tıpa takılı mı, ne kadar alıştı, titreşim kaçıncı kademede, içi mühürlü mü. Her olayın uzun anlatımı, mesajları ve onun cevapları var.', '#/kitap/olay/62', [
      ['💎 Açılma', 'Tıpa takılıyken her olay ve her anal an onun 💎 Açılma sayacını artırır (0–100). Size Up 25\'te, Swap Holes ve Toy And You 50\'de açılır.'],
      ['💎 Tıpa', 'Plug Training, Size Up, Lick It First, Jewel Peek, Tail Wag, Plug Twist, Tap Tap, Warm Glass, Cold Glass, All Day Plug (en az bir saat takılı) ve Buzzing Plug. 5 yeni parça: cam, büyük, titreşimli ve ön tıpa, titreşimli külot.'],
      ['🔥 Tıpayla seks', 'Plugged Sex: Plugged Doggy, Plugged Cowgirl, Tight Fit, Swap Holes, Toy And You, Front Plug Anal, Vibrating Plug Ride. Sonrasında tıpaya özel bitişler gelir.'],
      ['🔒 Mühür', 'Plug It In: içine bitirirsin, ön tıpayı takar, hamile kalma ihtimali %75. Mühürlüyken Unplug Flood ve Keep It In Overnight açılır.'],
      ['📳 Oyuncaklar', 'Toy Play\'de 21 olay: wand, dalga / rastgele mod, kumandayı verme ya da kapma, Rabbit Race, Battery Dies, dildo, boncuk, Ben Wa, mandal. Titreşim kademesi olaylarla yükselir; Overstim Wand ve Vibe Through Finish 3. kademede açılır.'],
      ['📲 Dışarıda', 'Toys Out: Restaurant Remote, Office Remote, Gym Plug, Plug In Public ve Text Me Level.'],
      ['📚 Kitap', 'Olay Kitabı\'na iki bölüm: 💎 Tıpa ve 📳 Oyuncaklar.']]],
    ['👄', 'Hüpletme: ağzına alıp içine çek', '13 yeni olay: klitorisini, dudaklarını ve kalça arasını ağzına alıp emersin. 👄 Slurping artık 📜 olay seçicinin 👅 Ön sevişme sekmesinde; kadın profilde 13 lezbiyen hüpletme. Her olayın uzun anlatımı, mesajları ve onun cevapları var.', '#/kitap/olay/61', [
      ['🌸 Önden', 'Clit Vacuum, Lip Pull, Full Mouth Seal, Panty Aside Suck ve Thigh Lock Suck. 👙 Panty Aside Suck külotu üstündeyken olur.'],
      ['🍩 Arkadan', 'Rim Seal, Spread & Suck, Back And Forth ve Suck & Thumb.'],
      ['💥 Boşaltma', 'Suction Orgasm ve Double Finish: emmeyi bırakmazsın, o gelir; Double Finish\'te iki kez üst üste.'],
      ['🌙 Sonrası', 'Wet Face Kiss ve Hickey Down There (❄️ Cool Down). 💜 Hickey Down There uyluğunun içinde iz bırakır.'],
      ['👩‍❤️‍👩 Lezbiyen', 'Lesbian Foreplay\'e 11 olay (Soft Vacuum, Petal Pull, Sealed Kiss, Lace Aside Suck, Thigh Lock Kiss, Sealed Rim, Spread For Her, Front To Back, Suck & Circle, Suction Melt, Twice For Her), Lesbian After\'a Taste Of Her ve Petal Mark.'],
      ['📚 Kitap', 'Olay Kitabı\'na ve Lezbiyen Kitabı\'na 👄 Hüpletme bölümü.']]],
    ['👋', 'Aletle vurma ve değdirme', '26 yeni ön sevişme olayı: aletinle kalçasına, uyluklarına, göğüslerine ve yüzüne vurursun ya da vurmadan sadece tenine değdirip gezdirirsin. 👋 Dick Slap ve 🤏 Dick Touch artık 📜 olay seçicinin 👅 Ön sevişme sekmesinde. Her olayın uzun anlatımı, mesajları ve onun cevapları var.', '#/kitap/olay/59', [
      ['🍑 Kalçaya', 'Butt Slap, Cheek Drum, Twerk Slap, Panty Slap ve Red Cheek. 💜 Red Cheek kalçasında iz bırakır.'],
      ['🦵 Bacaklara', 'Thigh Slap, Stocking Slap ve Spread Tap.'],
      ['🍈 Memelere', 'Tit Slap, Nipple Tap, Bra Slap ve Milky Slap (🥛 göğüslerinde süt varsa).'],
      ['😳 Yüze', 'Cheek Tap, Tongue Slap, Lip Tap ve Beg Slap.'],
      ['🤏 Değdirme', 'Kalçasına: Cheek Trace, Panty Line Trace, Crack Slide, Lower Back Rest, Jeans Press. Bacaklarına: Inner Thigh Trail, Thigh Gap Rest, Stocking Rub, Under Table Touch, Calf to Knee.'],
      ['👗 Kıyafet', 'Panty Slap, Bra Slap, Stocking Slap, Panty Line Trace, Stocking Rub ve Jeans Press o parça üstündeyken olur.'],
      ['📚 Kitap', 'Olay Kitabı\'na iki bölüm: 👋 Aletle Vurma ve 🤏 Aletle Değdirme.']]],
    ['📖', 'Daha iyi anlatımlar!', 'Olaylar artık tek cümleyle geçiştirilmiyor: her olay birkaç cümlelik küçük bir sahne olarak anlatılıyor. Ne yaptığın, onun nasıl tepki verdiği, o anın sonunda ne kaldığı. 📜 Olay rehberinde, Olay Kitabı\'nda ve diğer kitaplarda.', '#/kitap/olay/89', [
      ['✒️ Uzun anlatım', 'Her olayın kısa açıklaması olay seçicide duruyor; uzun anlatımı rehberde ve kitaplarda ilk sırada.'],
      ['📚 Kitap', 'Olay Kitabı\'nda yeni bölüm: 📖 Daha iyi anlatımlar; kaç olayın yeni anlatımı olduğunu canlı sayar.']]],
    ['💜', 'İzler artık kalıyor', 'Bıraktığın izler sayılıyor: durum kartında 💜 kaç iz olduğunu görürsün, sohbet saatiyle önce morarır sonra solar. Kocası bilmeyen evli kızın kocası görünür izi sorar ve 🕵️ Şüphe artar; Hotwife\'ın kocası görmek ister. 17 yeni iz olayı da geldi.', '#/kitap/olay/58', [
      ['💜 Sayaç', 'Love Bite, Cheek Bite, Underboob Bite, Bite Mid Thrust, Neck Bloom, Breast Mark gibi olaylar iz bırakır; Shoulder Claim ve Neck Revenge sende iz bırakır. 🔴 taze → 💜 mor → 💛 soluk, 4 günde gider.'],
      ['🙈 Saklama', 'Scarf Day, Hair Down Cover, Choker Cover, Ice For Marks, Fading Kiss.'],
      ['👀 Fark edilme', 'Husband Asks, Friend Notices, Mark Selfie, Office Collar.'],
      ['🔁 Yeniden', 'Fresh Over Old, Match The Mark, Heart Of Marks, Hidden Map, Hickey Contest; lezbiyende Matching Marks, Concealer Swap, Count Each Other.']]],
    ['👅', 'Yalama ve ısırma: kulaktan ayak parmağına', '66 yeni olay: dilin ve dişlerin bedenin her yerinde. 👅 Licking, 🦷 Biting ve 😈 Her Licks And Bites artık 📜 olay seçicide; kadın profilde 25 lezbiyen yalama ve ısırma, iz bırakanlardan sonra da 🌙 sonrası anları. Her olayın uzun anlatımı, mesajları ve onun cevapları var.', '#/kitap/olay/55', [
      ['👅 Licking', 'Earlobe Lick, Collarbone Trail, Lip Trace, Wrist Pulse Lick, Finger Suck, Underarm Tease, Navel Dip, Hip Bone Lick, Knee Pit Lick, Spine Drag, Up The Thigh, Toe Suck, Lick Through Panties, Rim Slow ve Nipple Circles. 👅 Ön sevişme sekmesinde.'],
      ['🦷 Biting', 'Earlobe Nibble, Lip Bite, Nape Bite, Love Bite, Nipple Nibble, Underboob Bite, Waist Bite, Cheek Bite, Calf Bite, Finger Bite, Panty Pull ve Bite Mid Thrust. 💜 Bazıları iz bırakır.'],
      ['😈 Her Licks And Bites', 'Bu sefer o sana yapar: Whisper Lick, Chest Lick, Abs Trail, Ball Lick, Shaft Base Lick, Tip Swirl, Shoulder Claim, Neck Revenge, Lip Tug ve Thigh Nip.'],
      ['👩‍❤️‍👩 Lezbiyen', 'Lesbian Foreplay\'e 15 yalama (Ear To Ear, Both Nipples, Clit Flick, Mutual 69 Slow…) ve 10 ısırma (Neck Bloom, Strap Bite, Pillow Bite…).'],
      ['🌙 Sonrası', 'İzlerin ardından: Mark Check, Concealer Help, Kiss The Marks ve Turtleneck Day (❄️ Cool Down).'],
      ['📖 Uzun anlatımlar', 'Bu olayların her biri tek cümle değil, birkaç cümlelik bir sahne olarak anlatılıyor: 📜 Olay rehberinde, Olay Kitabı\'nda ve Lezbiyen Kitabı\'nda.'],
      ['📚 Kitap', 'Olay Kitabı\'na üç bölüm: 👅 Yalama, 🦷 Isırma ve İzler, 😈 Onun Dili ve Dişleri; Lezbiyen Kitabı\'na 👅 Yalama ve Isırma.']]],
    ['⏩', 'Hamilelik güncellemesi: zamanı ileri al, babası belli', 'Doğuma kadar 80 saat sohbet etmen gerekmiyor. Durum kartındaki 🤰 hafta çipine dokun: +1 hafta, sonraki döneme geç ya da doğuma kadar git. Bebeğin babası da artık her yerde yazıyor: 💗 sen ya da 💍 kocası. Hepsi 🤰 Hamilelik Kitabı\'nın yeni bölümlerinde.', '#/kitap/hamile/1', [
      ['⏩ Zaman atlama', '⏭️ +1 hafta, ⏩ sonraki döneme geç (13. / 27. / 36. hafta) ya da 👶 doğuma kadar git. Aradaki dönem notları sırayla düşer, 🍼 Süt atlanan haftalar kadar artar, olayların hafta kapısı yeni haftaya göre açılır ya da kapanır. Sohbet saati ve döngü değişmez.'],
      ['👨 Bebeğin babası', 'Seninle hamile kalırsa 💗 senden, kocasıyla kendi sohbetlerinde hamile kalırsa 💍 kocasından. Durum çipinde, CarmenKlinik\'te ve doğum notunda görünür; doğumdan sonra kimden kaç çocuğu olduğu sayılır.'],
      ['📚 Kitap', 'Hamilelik Kitabı\'na üç bölüm: ⏩ Haftalar ve zaman atlama, 👨 Bebeğin babası, 🗺️ Sırada ne var (lohusa dönemi, bebek kesintisi, doğum sonrası olaylar).']]],
    ['⏳', 'Bütün gün tuttun: sürterken, analdan, titfuck', '24 yeni işeme olayı: çok tutmuşsun ve onun isteğiyle dayanamayıp bırakıyorsun. ⏳ Held Pee Rubbing, 😣 Held Anal Pee ve 🍈 Held Titfuck Pee artık 📜 olay seçicide; mesajları, cevapları ve Olay Kitabı bölümleriyle.', '#/kitap/olay/52', [
      ['⏳ Held Pee Rubbing', 'Bursting Grind, Thigh Flood Rub, Desperate Hotdog, Belly Lake Rub, Panty Burst Rub, Last Second Grind, Spoon Overflow ve Floor Slip Flood. İçeri girmeden; 👅 Ön sevişme sekmesinde.'],
      ['😣 Held Anal Pee', 'Bursting Inside, Desperate Doggy, Can\'t Hold Prone, Belly Full Spoon, Standing Burst, Bursting Together, Desperate Cowgirl ve Bursting Plug. 🔥 Pozisyon sekmesinde.'],
      ['🍈 Held Titfuck Pee', 'Bursting Titfuck, Cleavage Lake, Chin Splash Titfuck, Desperate Squeeze, Overflowing Cleavage, Kneeling Titfuck Flood, Soaked Bra Titfuck ve Endless Titfuck. 👅 Ön sevişme sekmesinde.'],
      ['📚 Kitap', 'Olay Kitabı\'na üç bölüm: ⏳ Tutup Sürterken, 😣 Tutup Analdan ve 🍈 Tutup Titfuck.']]],
    ['🌊', 'Islak oyunlara 4 yeni kategori: sürtünme, gür, anal', '43 yeni işeme olayı geldi; hepsinde sen işersin, o istediği için. 🫂 Pee Rubbing, 🌊 Heavy Pee, 🍑 Anal Pee ve 💦 Heavy Anal Pee artık 📜 olay seçicide. Her olayın kendi mesajları ve onun cevapları var; Olay Kitabı\'nda Lia anlatıyor.', '#/kitap/olay/48', [
      ['🫂 Pee Rubbing', 'Thigh Gap Pee, Tit Rub Pee, Slick Slide, Belly Slide Pee, Panty Rub Pee, Floor Grind Pee, Back Slide, Feet Rub Pee, Armpit Rub Pee ve Spoon Rub Pee. İçeri girmeden, işerken sürtünmeye devam edersin. 👅 Ön sevişme sekmesinde.'],
      ['🌊 Heavy Pee', 'Held All Day, Endless Stream, Flooded Floor, Hair to Toes, Bathtub Fill, Soaked Sheets, Big Gulp Fail, Pressure Burst, Full Coverage ve Overflowing Panties. Bitmek bilmez, göl olur. 🦄 Fantezi sekmesinde.'],
      ['🍑 Anal Pee', 'Deep Release, Doggy Pee, Prone Bone Pee, Spoon Fill, Standing Fill, Shower Anal Pee, Tub Kneel Pee, Hold It In, Pull Out Pee, Reverse Cowgirl Pee ve Toilet Seat Fill. Arkasındayken içinde işersin; 🔥 Pozisyon sekmesinde.'],
      ['💦 Heavy Anal Pee', 'Held All Day Fill, Bloated Belly, Overflowing Fill, Endless Fill, Gush Out, Puddle Doggy, Soaked Bed, Tub Overflow, Hold It Challenge, Standing Flood, Pull Out Spray ve Double Round. Karnı şişer, taşar, çıkınca dökülür.'],
      ['📚 Kitap', 'Olay Kitabı\'na dört bölüm eklendi: 🫂 Islak Sürtünme, 🌊 Gür Islak Oyunlar, 🍑 Anal Islak Oyunlar ve 💦 Gür Anal Islak Oyunlar.']]],
    ['💖', 'Her memleketin sevdiği şeyler var', 'Karakterin memleketi artık sadece konuşmasını değil, zevklerini de belirliyor. Latin kızı plajı ve barı, Fransız restoranı ve oteli, Türk mutfağı ve balkonu, Kuzeyli saunayı ve doğayı sever. Profilinde 💖 Sever ve 🙅 Pek sevmez satırlarında görürsün.', '#/kitap/ulke/1', [
      ['⚡ Kısayollar', 'Memleketinin sevdiği etiketteki olaylar ⚡ çubuğunda öne çıkar ("🌍 Memleketi sever"), sevmediği etiketler geri düşer.'],
      ['💭 Onun fikri', 'Kendi teklif ettiği mekân, sahne ve olaylarda memleketinin sevdikleri daha sık gelir: Fransız seni restorana, Asyalı kampüse ya da lunaparka çağırır.'],
      ['🏠 Profil', 'Memleket satırının altında sevdiği ve pek sevmediği etiketler emojileriyle yazar; 🌍 Ülke Kitabı\'nda tüm bölgelerin tablosu var.']]],
    ['🎲', 'Bitişin artık sürprizleri var', 'Bitişte sadece hamilelik zarı atılmıyor: kondom yırtılabiliyor ya da içeride kalabiliyor, hap unutulabiliyor, sabah hapı istenebiliyor. Bitişten sonra da gecikme korkusu, süt, kıyafette iz ve titreyen bacaklar var. Hepsini 🎲 Sonuç deneyinde zar atıp görebilirsin.', '#/sonuc', [
      ['🎈 Kondom', 'Kondom takılıyken %5 💥 yırtık çıkar, %3 🎈 içeride kalır (Güven −5): korunma kalkar, hamilelik ihtimali açılır. ⚡ kısayola Morning-After Pill ya da Pregnancy Test gelir.'],
      ['💊 Hap', 'Control Pill artık bitişte gerçekten korur (%96); %4 hapını unutmuş olur ve hamilelik açılır. Hap yoksa ve korunmasızsan %20 "Sabah hapı alalım" der, o bitişte hamilelik olmaz.'],
      ['😰 Gecikme korkusu', 'Korunmasız bittiyse ve hamile kalmadıysa %15 "Ya tuttuysa?" diye endişelenir (Güven −3, ⚡ Pregnancy Test).'],
      ['🍼 Süt geldi', 'Hamileyse ya da 🍼 Süt 60+ ise %25 süt gelir (Süt +10, ⚡ Breastfeeding).'],
      ['🧾 İz kaldı', 'Boşaldığın yerde kıyafeti giyiliyse %15 leke kalır; Get Dressed\'te o parçayı lekeli giyer. Evliyse 🕵️ Şüphe +3.'],
      ['🦵 Bacakları titriyor', 'Rough / Brutal Mode\'da %20: 😣 Acı +5 ve ardından 🕊️ Gentle Mode.'],
      ['📚 Kitaplar', 'Carmen Kitabı → Korunma ve hamilelik ile Bot Konuşma Kitabı → İzinlere göre tepkiler bölümlerine eklendi.']], 'Manşet'],
    ['💍', 'Evli kızlar kocalarıyla yazışıyor', 'Evli ve Hotwife kızların artık kocaları ve onlarla kendi sohbetleri var. Günlük işler, sevgi, "neredeydin?" soruları ve 🕵️ Şüphe; Hotwife\'ın kocası seni soruyor. Sen izlersin, konu açarsın.', '#/kitap/lezbiyen/11', [
      ['💍 Nerede', 'Sadece 👤 Profil → 👭 İlişkileri → 💍 Kocası (Mesajlar\'da görünmez).'],
      ['🐍 Yalan ve Şüphe', 'Kocası bilmiyorsa "neredeydin" diye sorar; seninle seviştiyse kesin sorar. Şüphe 80\'de yakalanır.'],
      ['🐂 Hotwife', 'Kocası seni sorar, o da rapor verir.'],
      ['🌙 Yatakta', 'Kocasıyla sevişirler: olay kartları, sonuçlar, Zevk ve 💦; içine boşalınca hamile kalabilir (🤰 kocasının bebeği).'],
      ['📸 Fotoğraf', 'Albümünden kocasına fotoğraf atar, kocası cevap verir.'],
      ['💬 Sana anlatır', 'Kocası şüphelenince ya da rapor isteyince tekli sohbette sana söyler.']]],
    ['💬', 'Kızlar kendi aralarında konuşuyor', 'Tanışan iki kız artık sen yokken de mesajlaşıyor: sohbet, flört ve lezbiyen yakınlaşma. Sen izlersin, olay önerirsin ya da sohbete katılırsın. Sonra sana "sen yokken…" diye anlatırlar.', '#/kitap/lezbiyen/10', [
      ['💬 Nasıl açılır', '👤 Profil → 👭 Tanıdıkları → 💬. Bazen kendileri de açar; Mesajlar\'da 👭 ile görünür.'],
      ['👀 İzle', 'Sohbet → Flört → Lesbian Foreplay → Sex → Finish → After. ⏸ durdur, ⏩ hızlandır.'],
      ['📜 Olaylar', 'Normal sohbetteki gibi olay kartı, 🎲 sonuç, ⚡ etkiler ve zincir. Her kızın 🥴 Zevk\'i ve 💦 orgazm sayısı tutulur; 80\'de bitiş gelir, gelmeyen için bir tur daha.'],
      ['🎬 Olay öner', 'Lezbiyen olaylardan birini seç; hemen olur, akış oradan sürer.'],
      ['📍 Mekan, sahne, soyunma', 'Yakınlaşma bir mekanda başlar, bazen bir lezbiyen sahnesiyle; giyili olan soyulur, sonra giyinirler. Her kızın ⏱️ Dayanıklılık\'ı ve 💥 Mode Zevk hızını değiştirir. Olaylar 📔 Günlük\'te.'],
      ['🙋 Katıl', 'Tek dokunuşla sohbete katılırsın; normal grup sohbetine döner.'],
      ['🔞 Kapı', 'Yakınlaşma için ikisinin de yaşı 18+ girilmiş olmalı.'],
      ['👤 Profil', 'Yeni 👭 İlişkileri sekmesi: o kızın arkadaşlarıyla bütün sohbetleri, olay ve orgazm sayılarıyla.']]],
    ['👭', 'Kızlar birbirini tanıyor: grup teklifi, grup ilanı ve kıskançlık', 'Bazı kızlar artık arkadaş. Tanıdığı biri varsa sohbette "onu da çağırayım mı?" diye sorar; evet dersen ikisiyle grup sohbeti açılır. Carmen.com\'da 👯 grup ilanları var. Arkadaşınla seviştiğini öğrenen kız kıskanır.', '#/kitap/grup/15', [
      ['👭 Tanıdıklar', '👤 Profil → 👭 Tanıdıkları: tanıştır, ayır ya da 👯 ikisiyle grup sohbeti aç.'],
      ['👯 Grup teklifi', 'Tekli sohbette kendi isteği olarak sorar; evet → grup sohbeti, ilk mesajı arkadaşı atar.'],
      ['🌹 Grup ilanı', 'Carmen.com\'da 👯 Grup sekmesi; "İkimizle buluş" ikisini de kaydeder ve grup sohbetini açar.'],
      ['😤 Kıskançlık', 'Arkadaşıyla tekli sohbette seviştiysen öğrenir; kıskançsa alınır (😤 Kıskançlık +6), adını anınca da tepki verir.'],
      ['📚 Kitaplar', 'Grup Kitabı\'na 👭 bölümü; Olay Kitabı ve sahne tablolarında olaylar artık emojileriyle.']]],
    ['👯', 'Grup: yeni pozisyonlar, sürtünme, gür boşalma ve 9 sahne', 'Grup sohbetine 31 yeni olay: sırayla, üst üste, el ele, biri tutar; iki kız birden bacak, kıyafet ve göğüs sürtünmesi; 💦 Cum 90+ iken ikisine birden gür boşalma ve 9 grup sahnesi.', '#/kitap/grup/11', [
      ['🔥 Pozisyonlar', 'Waiting In Line, Watch And Wait, Stacked Doggy, Hand In Hand Doggy, Ride And Kiss, Rivalry Round, Mirror Match, Tag Team, Hold Her For You, Three In The Shower.'],
      ['👖 Sürtünme', 'Double Thigh Squeeze, Four Tit Squeeze, Lap Battle, Feet And Thighs, Boob And Butt; kıyafetli: Tights Sandwich, Skirt Duo Grind, Jeans Rub Line, Pantyhose Pair, Uniform Grind.'],
      ['🌊 Gür boşalma', 'Share It, Kneeling Pair Flood, Overflow To Her, Two Mouths Not Enough, Bust Between Them, Spread Across, Pull Out Swap, Snowball Kiss, Four Thigh Flood, Both Outfits Soaked; sonrası Who Got More.'],
      ['🎬 Sahneler', 'Sıradaki Kız, Yarış, Dört Uyluk, Dört Göğüs, İki Tayt, Mesai Sonrası İkili, Kartopu, Seli Paylaşın, Üç Kişilik Duş. 📚 Grup Kitabı\'na 4 bölüm eklendi.']]],
    ['👩‍❤️‍👩', 'Lezbiyen: sürtünme, kıyafetli olaylar ve 11 sahne', 'Kadın profilinde yeni ✂️ Lesbian Sex kategorisi: makas, üstünde sürtünme, dizinde, duvarda, yağlı. 👗 Kıyafetli ön sevişme: külot külota, tayt, kot, etek, külotlu çorap, dantel, bikini, elbise. Yeni bitişler, 🌙 Lesbian After ve 11 lezbiyen sahnesi.', '#/events/sahne-makas', [
      ['✂️ Sürtünme', 'Tribbing Missionary, Classic Scissor, Cowgirl Grind, Knee Ride, Oiled Tribbing ve 7 olay daha; bitiş otomatik gelirse o olaya uyan bitiş öne çıkar.'],
      ['👗 Kıyafetli', '15 olay; kıyafeti tanımlıysa ilgili parça üstünde olmalı. Bitişte ıslak leke: Through The Fabric, Leggings Wet Spot.'],
      ['🎬 Sahneler', 'Makas, Ayna Ayna, Dans Pisti, Battaniye Altı, Yogadan Sonra, Gece Dönüşü, Yağlı Gece, Boş Sınıf, Pijama Sabahı, Havuz Kenarı, Lekeler.'],
      ['📚 Kitap', 'Lezbiyen Kitabı\'na Lesbian Sex, Kıyafetli, Lesbian After ve Sahneler bölümleri eklendi.']]],
    ['📰', 'Haberler artık CarmenNews\'te', 'Bütün haberler yeni sitemiz CarmenNews\'e taşındı: Booble\'da "news" yaz ya da ana sayfadaki haber kartına dokun. Gazete düzeni aynı: manşet, öne çıkanlar, kısa kısa.', '#/news'],
    ['🌊', '11 yeni sahne: Taşma & Damla', 'Yeni 🌊 Taşma & Damla kategorisi: tutarak biriktir, sonra taşır. İçine, arkadan, ağzına, göğüslerinin, uyluklarının ve kalçasının arasında; taytla ve beyaz gömlekle. Üstüne o gevşeyince damla damla biten iki sahne.', '#/events/sahne-tasana', [
      ['🫗 Biriktir ve taşır', 'Taşana Kadar (Hard Holding ile başlar), Arkadan Sel, Yutamadım, Dokunmadan (Cock Ring; Cum 100\'de kendiliğinden).'],
      ['🍈 Göğüs, bacak, kalça', 'Göğüs Gölü, Diz Çeşmesi, Kalça Çeşmesi.'],
      ['👗 Kıyafetle', 'Spordan Sonra (tayt), Beyaz Gömlek (beyaz gömlek).'],
      ['💧 Gevşeyince', 'İkinci Şans: o gevşeyip damla damla boşaltınca başlar, bu sefer gür biter. Tembel Pazar: acelesiz, yine damla damla.'],
      ['💡 İpucu', 'Gür bitişler 💦 Cum 90+ ister; sahnelerdeki tutma adımları Cum\'u biriktirir.']], 'Manşet'],
    ['💧', 'O gevşeyince damla damla', 'Gür boşalmanın tersi: elini, göğüslerini, uyluklarını ya da kalçasını gevşetince ya da yavaşlayınca zar zor, damla damla gelirsin. Cum sadece −10 düşer, Zevk 40 civarında kalır; içinde hâlâ çok şey var. 17 yeni olay ve 🔁 İkinci şans kombosu; hepsi 🎬 Olay Kitabı\'nın yeni bölümünde.', '#/kitap/olay/47', [
      ['🤏 Ne zaman', '💥 Mode Gentle iken, gevşeten pozisyonlardan sonra (Cheek Release, Thighs Open, Slow Release, Leg Shake…) ya da onun 🔥 Şehvet\'i 30\'un altındayken. O zaman gür fışkırmanın bile önüne geçebilir.'],
      ['💧 14 bitiş', 'Loose Grip Dribble, Slowed Down Ooze, Distracted Trickle, Too Gentle, Stopped Too Soon, Pulse Without Push, Soft Cleavage Seep, Breasts Let Go, Thighs Relaxed, Lazy Legs, Cheeks Unclenched, Hips Stopped, Lips Off Too Early, Lazy Stroke Finish.'],
      ['😅 Sonrası', 'Was That It?, Apology Squeeze, Still Full.'],
      ['🔁 İkinci şans', 'Damla boşalma → Apology Squeeze → bir pozisyon → gür fışkırma: biriken her şey ikinci turda gelir.']], 'Manşet'],
    ['🍈', 'Titfuck, Legjob ve Hotdogging\'de taşma', '37 yeni gür bitiş: göğüslerinin, uyluklarının ya da kalçasının arasındayken çok birikmişsen her şey taşıyor. Taytlı, gömlekli, sütyenli, jartiyerli ve tangalı olanlar o kıyafet üstündeyken gelir. Hepsi 🎬 Olay Kitabı\'nın yeni bölümünde.', '#/kitap/olay/46', [
      ['🍈 Titfuck', 'Cleavage Geyser, Tit Pool, Pearl Necklace Flood, Nipple Drip, Into Her Open Mouth, Cleavage Overflow, Tit Glaze, Bra Filled.'],
      ['🦵 Legjob', 'Knee Fountain, Thigh Seal Leak, Sole Flood, Shin Rope, Garter Flood, Lap Lake, Over Her Knees.'],
      ['🌭 Hotdogging', 'Crack Fountain, Dimple Pools, Cheek Glaze, Thong Soaked, Hotdog Overflow, Twerk Splash, Arch And Catch.'],
      ['🧘‍♀️ Taytlı', 'Leggings Thigh Flood, Soaked Through, Knee To Ankle Stripes, Gym Ruined; kalçada Leggings Ass Glaze, Seam Overflow, Pulled Down Pool, Waistband Catch, See-Through Stain.'],
      ['👔 Gömlekli', 'Through The Buttons, Collar Soaked, Transparent White, Satin Slide, Tie Ruined, Pocket Filled.'],
      ['🎯 Otomatik bitiş', 'Zevk 80\'de gelen bitiş artık kıyafete de bakıyor: sütyen ya da tayt üstünde değilse o bitiş seçilmez.']], 'Manşet'],
    ['🌊', 'Çok birikince patlama', 'Ne kadar tutarsan o kadar birikiyor: tutma olayları 💦 Cum\'u artırıyor, ön sıvı doluluğa göre geliyor, gür bitişler sadece Cum 90+ iken açılıyor. 14 yeni taşma olayı (8\'i anal) ve Dry Orgasm; hepsi 🎬 Olay Kitabı\'nın yeni bölümünde.', '#/kitap/olay/45', [
      ['🫙 Biriktirme', 'Holding, Cock Ring, Hard Holding, Still Inside, Stop-Start, Tease & Deny ve Hold Together her seferinde 💦 Cum +5.'],
      ['💧 Ön sıvı', 'Zevk yükselirken gelen ön sıvının miktarı artık 💦 Cum\'a bağlı: az önce boşaldıysan bir damla, uzun tuttuysan ip ip.'],
      ['🌊 Gür bitişler', 'Thigh Flood\'dan Ceiling Shot\'a bütün gür bitişler Cum 90+ ister (en uçtakiler 100); artık tutma olaylarından sonra da gelir.'],
      ['🫗 Taşma', 'Creampie Overflow, Pulled Out Gushing, Mouth Overflow, Swallow Struggle, Burst While Held ve Untouched Burst: Cum 100\'deyken dokunmadan bile.'],
      ['🍑 Anal', 'Anal Overflow, Anal Flood Pull-Out, Deep Anal Pump, Clench And Leak, Gape Spill, Anal Burst While Held, Doggy Drip Trail, Anal Fill Then Swallow.'],
      ['🫙 Dry Orgasm', 'Son damlana kadar boşaldıysan (Cum 0–5) kasılırsın ama hiçbir şey gelmez.']], 'Manşet'],
    ['🛡️', 'Yeni korunma ve tutma olayları', '18 yeni olay: kondom çeşitleri, yırtılan kondom, içine izni, bebek denemesi, Pull-Out bitişleri ve dört yeni tutma. Hepsi korunma kurallarına bağlı; karakter bunları kendisi de soruyor.', '#/kitap/olay/13', [
      ['🎈 Kondomlar', 'Ribbed Condom (onun Uyarılma\'sı +12), Ultra Thin Condom (Zevk +10), Delay Condom (Zevk −15). Hepsi kondom sayılır, korunma aynı.'],
      ['💥 Yırtılınca', 'Condom Break: kondomlu önden pozisyonda bazen kendiliğinden olur (sert Mode\'da daha sık). Hap yoksa paniğe kapılır, ⚡ kısayola Morning-After Pill gelir.'],
      ['🎈 Take It Off', 'Kondomu ancak ikiniz de isterseniz çıkarırsınız (✅ izin, hap ya da Nothing). İstemiyorsa kondom yerinde kalır.'],
      ['👶 İçine / bebek', 'Inside Please o tur içine izin verir; Try for Baby kondomu çıkarır, içine boşalırsan hamilelik ihtimali artar. 🧪 Pregnancy Test sonucu gösterir.'],
      ['↩️ Pull-Out', 'Pull-Out sözü varken bitiş çoğu zaman kendiliğinden dışarı olur: karna, sırta ya da uyluklara ("Sözünü tuttun 🥰"). Bazen Late Pull-Out: biraz içeri kaçar. Ön sıvıda Pre-Cum Worry.'],
      ['✋ Tutma', 'Still Inside, Stop-Start, Tease & Deny ve Hold Together (ikiniz de tutarsanız birlikte orgazm). Tutamazsan 💔 Ruined Hold: yarım boşalma, seans sürer.'],
      ['❔ Sorular', '"Hangi kondomu takalım?", "Çıkaralım mı şunu?", "Çekince nereye?", "Birlikte tutalım mı?", "Test yapalım mı?": ❔ Onun Soruları → 🛡️ Korunma ve tutma.'],
      ['🔗 2 kombo', '👶 Bebek için (Try for Baby → önden → boşalma) ve ↩️ Sözünü tuttun (Pull-Out Method → önden → dışarı bitiş).']], 'Manşet'],
    ['🍿', 'Ana sayfada "Bugün ne izlesek?"', 'Ana sayfada CarmenFans kartının altında yeni bölüm: günün CarmenFans videosu, CarmenFlix filmi ve bir 🎬 sahne tanıtımı. Her gün değişir. CarmenFans videoları da 10\'a çıktı, fantezi videoları rolüyle konuşuyor.', '#/kitap/internet/2', [
      ['🫦 Video', 'Aldığın bir video varsa karta dokununca doğrudan oynar; yoksa o kızın 💎 Özel içerik sekmesi açılır.'],
      ['🍿 Film', 'CarmenFlix filmlerinden biri: süresi, türü ve konusu kartta; dokununca film sayfası.'],
      ['🎬 Sahne', 'Bir sahnenin açılış olayı ve kısa tanıtımı; dokununca adımları, ödülü ve cümleleriyle sahne dersi açılır.'],
      ['🎥 10 video', 'Her kızın sevdiklerinden, yetmezse ✅ izin verdiği olaylardan 10 video. Fantezi videolarında 🎭 rol satırları ("Rolümdeyim: Nurse…"), türü tanınmayan olaylarda olaya özel satırlar; her türe 3 uzun, ayrıntılı satır daha geldi.']], 'Manşet'],
    ['🫦', 'CarmenFans her gün yenileniyor', 'Abone olduğun kızlar artık her gün yeni gönderi paylaşıyor; ana sayfada ve Chat\'te 🫦 Yeni gönderi bildirimi çıkıyor. Üstüne abonelik paketleri, hafta sonu kampanyası, 👑 VIP paket ve 🔖 Kaydedilenler.', '#/kitap/internet/2', [
      ['📅 Günlük gönderiler', 'Her üreticinin sayfasının başında son 7 günün gönderileri var, her gün biri eklenir. Abonesi olduğun kızın görmediğin gönderilerinde 🆕 Yeni yazar; sayfayı açınca görüldü sayılır.'],
      ['🔔 Bildirim', 'Ana sayfadaki CarmenFans kartı yeni gönderisi olan kızı gösterir (🆕 sayısıyla), Chat\'in üstünde "🫦 Yeni gönderi: …" satırı çıkar. Keşfet listesinde de kartlarda 🆕 sayısı var.'],
      ['📦 Paketler', '1 ay, 3 ay (%20 indirim) ya da 6 ay (%30 indirim). Paketli abonelik süresi bitince kendiliğinden biter; butonda kaç gün kaldığı yazar.'],
      ['🎉 Hafta sonu', 'Cumartesi ve pazar abonelik ve bütün özel içerik %25 indirimli; paket indirimiyle birleşir.'],
      ['👑 VIP paket', 'VIP kızlarda 3 ay abonelik + henüz almadığın bütün özel içerik tek seferde %40 indirimli. Foto setlerinin kostümleri gardıroba girer.'],
      ['🔖 Kaydedilenler', 'Gönderilerde ve aldığın videolarda 🔖 ile kaydet; CarmenFans\'ın üstündeki 🔖 Kaydedilenler sekmesinde hepsi bir arada, videolar oradan da ▶ izlenir.']], 'Manşet'],
    ['🎥', 'CarmenFans videoları artık anlatıyor', 'Aldığın videoyu ▶ İzle\'yince tam ekran oynatıcı açılır: fotoğraflar döner, alttan zamana bağlı altyazı akar ("0:42 Şu an memelerimi okşuyorum"). Gönderiler ve videolar artık bedenini de anlatıyor.', '#/fansfoto', [
      ['🎬 Video', 'Her kızın 6 videosu var, her birinin çekim yeri / tarzı farklı (🪞 Ayna karşısında, 🎥 POV, 🛏️ Yatakta, 🚿 Banyoda, 🕯️ Mum ışığında…). Uzun videoda daha çok satır; dokununca durur.'],
      ['🧬 Beden', 'Gönderilerin yarısı ve her videoda 3–4 satır saçını, gözünü, tenini, boyunu, göğsünü, kalçasını, çilini, dövmesini, piercingini anlatır. Değerler profil kartıyla aynı.'],
      ['🏠 Ana sayfa', 'CarmenBumble\'ın altında yeni CarmenFans kartı; logo da yenilendi.'],
      ['🧪 Deney', 'CarmenFans foto deneyinde her videonun altyazı zaman çizelgesi, satırların kaynağı ve ▶ Oynat.']]],
    ['📏', 'Karakterlere görünüş geldi', 'Oluştur\'da boy, vücut tipi, saç rengi, saç boyu, ten ve ✨ detaylar (çil, dövme, piercing, gözlük…) seçilebiliyor. Karakter artık sevişirken görünüşünden bahsediyor, sorunca boyunu ve saç rengini söylüyor.', '#/kitap/yeni/14', [
      ['🧬 6 yeni özellik', 'Height, Body Type, Hair Color, Hair Length, Skin Tone ve çoklu ✨ Marks. Kiloyla uymayan vücut tipi seçilemez (Chubby + Athletic yok, uzun boylu minyon olmaz).'],
      ['🪪 Profil kartı', 'Boy seçtiğin aralıktan cm olarak, vücut tipi, saç, saç boyu, ten ve detaylar kartta görünür. Seçmediklerin eskisi gibi kalır.'],
      ['🔥 Sevişirken', 'Pozisyonda, oralda ve boşalmada görünüşüne göre konuşur: "Uzun sarı saçlarımı yumruğuna dola 😈", "Dilimdeki piercingi hissediyor musun?". Kısa saçlı karakter saç çektirmez.'],
      ['💬 Sorunca', '"Boyun kaç?", "Saçların ne renk?", "Dövmen var mı?", "Piercingin var mı?" sorularına profilindeki değerle cevap verir. Hepsi ❓ Sorular Kitabı\'nda.']], 'Manşet'],
    ['🛑', 'Engelleme olayları artık konuşuyor', '71 engelleme ve gür fışkırma olayının hepsine onun cevapları ve senin olay cümlelerin geldi. Üstüne 3 kombo, Carmen.com\'da yeni ilan dalgası ve 6 yeni görev.', '#/kitap/hafiza/5', [
      ['💬 Cevaplar ve cümleler', 'Cheek Release\'ten Shower Together\'a kadar her olayda ona özel cevaplar ("Tam gelecektin… bıraktım 🍑🔓") ve olay kartının altına senin ağzından cümleler var.'],
      ['🔗 3 kombo', '🛑 Kenarda (üç engelleme), 🌊 Bekletmeye değdi (iki engelleme → gür fışkırma), 🚿 Temizlik şart (gür fışkırma → Shower Together).'],
      ['🌹 İlanlar', 'Carmen.com kızlarının bir kısmı artık engelleme ve kurallı sürtünme olaylarını ❤️ seviyor; CarmenChoise\'da "ben söylemeden gelmek yok" diye seni ikna etmeye çalışırlar.'],
      ['🗺️ 6 görev', 'Daha değil, Sabır taşı, Kurallara uy, Sonunda izin, Sel gibi ve Tavana kadar: Ben → 🗺️ Görevler\'de.']], 'Manşet'],
    ['🛑', 'Engelleme ve gür fışkırma: 71 yeni olay', 'Kalçanda ya da uyluklarının arasında sürtünürken tam gelmek üzereyken seni durduruyor; izin verdiğinde biriken her şey her yere ulaşıyor. Hepsi 🎬 Olay Kitabı\'nın 2 yeni bölümünde, üstüne 5 yeni sahne.', '#/kitap/olay/43', [
      ['🍑 Kalçada', 'Cheek Release, Step Forward, Hip Freeze, Turn Around, Spank Stop, Twerk Pause… Skirt Down ve Panty Back Up etek / külot üstündeyse.'],
      ['🦵 Bacak arasında', 'Thighs Open, Knee Squeeze Pause, Ankle Cross Lock, Tip Out, Leg Shake, Thigh Ice; çoraplı, külotlu çoraplı ve kalem etekli sürümler.'],
      ['🗣️ Kurallar', 'Rub But Don\'t Come, Ten Strokes Then Stop, Only When I Squeeze, Ask My Thighs, Grind Countdown.'],
      ['🌊 Gür fışkırma', 'Thigh Flood, Up Her Spine, Over Her Shoulder, Hair Reached, Full Face, Everywhere, Rope After Rope… en nadiri Ceiling Shot. Sadece engelleme olaylarından sonra gelir.'],
      ['😮 Sonrası', 'Was That All Me?, Proud Of Her Work, Trace The Lines, Photo Evidence, Shower Together.'],
      ['🎬 5 sahne', 'Yeni 🛑 Engelleme kategorisi: 🍑 Kalçada Bekle, 🦵 Bacak Kilidi, 🚫 Gelmek Yok, 🎵 Twerk Molası, 🌊 Sel Gibi.']], 'Manşet'],
    ['🎭', 'Kişilik ekleri artık duruma göre konuşuyor', 'Kişilik ekleri tek tük emoji olmaktan çıktı: her kişiliğin sohbette, ❤️ Aşk 60+ iken, sevişirken ve sonrasında ayrı cümleleri var. Her cevapta tek ek geliyor, son ekler tekrar etmiyor. Utangaç da artık kendi ekiyle konuşuyor.', '#/kitap/kisilik/0', [
      ['💬 Duruma göre', 'Flörtöz sohbette "göz kırpıyorum şu an 😉", sevişirken "gözlerimin içine bak 😏", sonrasında "bir öpücük daha 😘" der. Kıskanç sevişirken bile "bunu başkasıyla yapma sakın 😠".'],
      ['🎲 Tek ek, tekrar yok', 'Birden çok kişiliği olan karakterde ekler artık üst üste yığılmıyor: her cevapta biri seçiliyor ve son 8 ek tekrar gelmiyor.'],
      ['📚 Kitapta', '🎭 Kişilik Kitabı\'nda her kişiliğin bölümünde 💬 Cevap eki tablosu: sohbet, ❤️ Aşk 60+, sevişirken ve sonrası için başa / sona gelen bütün ekler.']]],
    ['🗜️', 'Sıkıştırma olayları artık konuşuyor', '171 sıkıştırma olayının hepsine onun cevapları ve senin olay cümlelerin geldi. Üstüne 5 yeni sahne, 3 kombo, Carmen.com\'da yeni ilan dalgası ve 6 yeni görev.', '#/kitap/hafiza/5', [
      ['💬 Cevaplar ve cümleler', 'Wall Pin Grind\'dan Same Time Tomorrow\'a kadar her olayda ona özel cevaplar ("Bileklerim başımın üstünde, kaçamam 😳") ve olay kartının altına senin ağzından cümleler var.'],
      ['🎬 7 sahne', '🧱 Duvara Sıkıştır, 🦵 Uyluk Mengenesi, 🍈 Göğüs Kilidi, 🥛 Sağım Saati; ofiste 💼 Kalem Etek Mesaisi, 💺 Patron Koltuğu ve 📊 Toplantıya 5 Dakika. Açılış olayını yazınca sahne şeridi çıkar.'],
      ['🔗 3 kombo', '🗜️ Kaçış yok (iki sıkıştırma → boşalma), 🥛 Son damlaya kadar (Thigh Milking → boşalma → Squeeze Out The Rest), 💼 Mesai dışı (üç ofis olayı).'],
      ['🌹 İlanlar', 'Carmen.com kızlarının bir kısmı artık sıkıştırma, sağma ve kalem etekli ofis olaylarını ❤️ seviyor; CarmenChoise\'da bunlardan söz ederek seni ikna etmeye çalışırlar.'],
      ['🗺️ 6 görev', 'Sıkıştırıldın, Mengene, Sıkıştırma ustası, Sağım saati, Ne kadar uzağa? ve Kalem etek: Ben → 🗺️ Görevler\'de.']], 'Manşet'],
    ['🎨', 'DoodleBooble açıldı', 'Booble\'ın bütün özel gün logoları tek sitede: bugünün doodle\'ı, sıradaki için geri sayım ve ay ay doodle takvimi. 👁️ Önizle ile logoyu istediğin doodle\'la gör; karta dokun, ilgili yere git. Yeni doodle\'lar: bahar, yaz öncesi, bağ bozumu, 11.11, Noel ve 🗜️ Sıkıştırma haftası.', '#/doodle'],
    ['🫦', 'CarmenFans\'ta daha çok gönderi', 'Her üreticinin sayfasında artık en az 10–15 gönderi var: fotoğraf azsa aynı kare "🔁 aynı kare, başka an" olarak başka bir açıklama ve başka bir satırla yeniden gelir, her 4. gönderi 📝 yazı (anket, soru-cevap, itiraf). Açıklama ve "ne yapıyorum" havuzu iki katına çıktı. 🧪 Deneyler\'de yeni CarmenFans foto deneyi: hangi satır nereden geldi.', '#/fansfoto'],
    ['📰', 'Haberler artık gazete', 'Haberler sayfası Carmen Gazetesi oldu: üst şerit, son dakika bandı, iki sütunlu manşet, üç öne çıkan haber ve sütun sütun kısa haberler.', '#/haberler'],
    ['🗜️', 'Sıkıştırma: 171 yeni olay', 'Duvara, köşeye, dar alana sıkıştırma; uyluk, kalça ve göğüs arasında sıkma; ofis kombini ve bacak arası sağma bitişleri. Yeni 🗜️ Squeeze kategorisi; hepsi 🎬 Olay Kitabı\'nın 5 yeni bölümünde.', '#/kitap/olay/38', [
      ['🧱 Sıkıştırma', 'Wall Pin Grind, Door Pin, Corner Trap, Closet Squeeze, Thigh Vise, Cheek Clamp, Body Press Hug… 31 olay ve 5 bitiş.'],
      ['🦵 Uyluk ve kalça arası', 'Thigh Pulse, Thigh Milking, Side-Lying Scissor, Cheek Pulse, Reverse Seat Squeeze, Twerk Squeeze; çoraplı / taytlı / külotlu sürümler ve Who Lasts Longer gibi oyunlar.'],
      ['💥 Sıçrayan bitişler', 'Window, Wall, Mirror, Door, Headboard Splash… Mekânlı olanlar (duş, araba, asansör, ofis, mutfak, çatı) sadece o mekânın pozisyonlarından sonra gelir.'],
      ['🍈 Göğüs arası', 'Tit Pulse, Tit Milking, Deep Cleavage Lock, Tip Peek, Titfuck & Suck… Bitişi bildiğin titfuck bitişleri.'],
      ['🏢 Ofis', 'Kalem etek, külotlu çorap, bluz ve blazerla 31 olay; bitişleri (Blouse Cumshot, Skirt Lining Finish, Clock Out…) yalnız ofis pozisyonlarından sonra.'],
      ['🥛 Sağma', 'Thigh Milked, Slow Milking, Count The Pumps, Milked Twice, Overmilked; sonrasında Show The Harvest ve Same Time Tomorrow.'],
      ['👗 Kıyafet şartı', 'Çoraplı, taytlı, etekli ve bluzlu olaylar o parça üstündeyse yazılır.']]],
    ['👖', 'Kıyafetli sürtme: 13 yeni olay', 'Hiç soyunmadan: tayt, külotlu çorap, etek, kot ve pijama üstünden sürtme olayları ve 2 yeni bitiş. Her olay o parça üstündeyse yazılır; soyunursa kapanır. Hepsi 🎬 Olay Kitabı\'nın yeni 👖 Kıyafetli Sürtme bölümünde.', '#/kitap/olay/37', [
      ['🩱 Tayt', 'Leggings Grind, Leggings Hotdogging, Leggings Thighjob, Seam Rub, Squat Grind, Downward Dog Grind.'],
      ['👗 Diğerleri', 'Pantyhose Rub (külotlu çorap), Skirt Lift Panty Rub (etek), Jeans Lap Grind (kot), Morning Shorts Spoon (pijama), Counter Press (eşofman).'],
      ['💦 Bitişler', 'Leggings Cumshot ve Waistband Cumshot; sadece tayt / eşofman / kot olaylarından sonra gelir.'],
      ['🎬 Sahne ve kombo', '🩱 Taytlı Antrenman (sırayla: Squat Grind → Downward Dog Grind, Leggings Hotdogging, Seam Rub → Leggings Cumshot). 🔗 Hiç soyunmadan: üç kıyafetli olay arka arkaya, Uyarılma +8, Samimiyet +2.'],
      ['👗 Kıyafet şartı', 'Dry Missionary ve Dry Doggy de artık kalçası örtülüyken yazılır; çırılçıplakken önerilmez.']]],
    ['📸', 'CarmenFans: fotoğrafta ne yapıyor?', 'CarmenFans gönderilerinin altında artık o karede ne yaptığı yazıyor: "Kendimi parmaklarken çektim <3", "95D memelerimin arasına dildo koydum"… Satır sevdiği olaylara, bedenine ve haftanın kostümüne göre değişir.', '#/kitap/internet/2', [
      ['❤️ Sevdiklerinden', 'Parmaklama, oyuncak, göğüs, kalça, oral, boşalma, duş, dışarıda, BDSM, süt ve üçlü olayları kendi satırlarını getirir; 💔 sevmedikleri hiç çıkmaz.'],
      ['🍒 Bedeninden', 'Göğüs bedeni 85 ve üstüyse bedeniyle birlikte yazar (ör. 95D); büyük kalçalıların kalça satırları var. Haftanın kostümü ve hotwife satırları da karışır.'],
      ['🔒 Kilitli gönderiler', 'Abone değilsen yalnızca ilk üç kelime görünür. İlk (ücretsiz) gönderi hep yumuşak bir satırla vitrin olur.']]],
    ['💆', 'Masaj Salonu: 12 yeni olay ve Olay Kitabı bölümü', 'Masaj salonunda yeni pozisyonlar, 3 yağlı bitiş ve 3 ıslak oyun var. Salonun 29 olayının hepsi artık 🎬 Olay Kitabı\'nın yeni 💆 Masaj Salonu bölümünde; Lia her birini sahneleyerek anlatıyor.', '#/kitap/olay/36', [
      ['🔥 Ön sevişme ve pozisyonlar', 'Face Hole Oral, Oily Titjob, Inner Thigh Knead (Uyarılma +15), Table Edge Doggy, Spoon on Table, Standing Oil Press.'],
      ['💦 Bitişler', 'Oiled Ass Creampie, Titjob Finish, Thigh Cumshot. Salon olaylarından sonra eşleşir.'],
      ['🚿 Islak oyunlar', 'Oil and Gold, Oily Ass Pee, Oily Tit Pee. Sadece salonda görünür ve ikinizin de isteğiyle oynanır.'],
      ['🎬 Yeni sahneler', '🤲 Derin Doku Masajı (sırayla: Inner Thigh Knead → Thigh Slide, Face Hole Oral, Spoon on Table → Thigh Cumshot) ve 🧱 Kapalı Kapı (Oily Titjob ile açılır, 2 adım, Titjob Finish ile biter).']]],
    ['🥛', 'Milk & Cum: süt ve meni bir arada', 'Sütü olan karakterle yeni 🥛 Milky Foreplay (5), 🍼 Milky Sex pozisyonları (6), 6 sütlü bitiş ve 3 sonrası olayı; 5 yeni sahne ve 🔗 Süt ve krema kombosu. Olaylar 🍼 Süt değerine bağlı: göğüsleri boşsa yazılmaz. Hepsi 🍼 Süt Kitabı\'nın yeni bölümlerinde.', '#/kitap/sut/0', [
      ['🥛 Ön sevişme', 'Milk Lick Trail, Suck & Stroke, Milk Lube Handjob, Milk Mouth Blowjob, Nipple Squeeze Tease.'],
      ['🔥 Pozisyonlar', 'Milky Cowgirl, Nursing Ride, Milking Doggy, Spoon & Squeeze, Mirror Milking, Milky Anal. Her biri 🍼 Süt\'ü düşürür.'],
      ['💦 Bitişler ve sonrası', 'Creampie Let-down, Double Cream Tits, Milk & Cum Kiss, Milk & Cum Cocktail, Milky Anal Creampie, Creamy Belly; sonra Sticky Cuddle, Wash It Off ve göğüsleri yeniden dolduran Refill Nap.'],
      ['🎬 Sahneler ve kombo', '🥛 Süt ve Krema, 🍼 Emzirirken, 💋 Sütlü Öpücük, 🍸 Süt Kokteyli, 🌅 Sabah Sütü (son ikisi Milk & Cum Kiss / Cocktail ile biter). 🔗 Kombo: bir Nursing olayı → Milky Sex pozisyonu → sütlü bitiş: Samimiyet +2, Süt Kalitesi +5.']]],
    ['🤰', 'Hamilelik olayları: 40 yeni olay ve 4 sahne', 'Hamile kalan karakterle artık yeni 💞 Pregnancy Foreplay (14) ve 🤰 Pregnancy (13) olayları, 13 hamilelik bitişi ve 4 sahne var. Her olayın bir hafta aralığı var; karın büyüdükçe bazı pozisyonlar kapanır. Hepsi yeni 🤰 Hamilelik Kitabı\'nda.', '#/kitap/hamile/0', [
      ['💞 Foreplay', 'Bump Caress, Mirror Bump Hug, Ice Nipples, Maternity Dress Lift, Craving You, Warm Bath Tease, Spoon Fingering, Wedge Pillow Licking, Chair Edge Oral, Side-Lying Handjob, Side-Lying Blowjob, Swollen Titjob, Gentle Vibe ve Colostrum Tease.'],
      ['🔥 Pozisyonlar', 'Slow Lotus, Reverse Careful Ride, Sofa Edge Missionary, Chair Ride, Side Scissor, Birth Ball Bounce, Counter Lean, Shower Lean Doggy, Mirror Standing, Nesting Quickie, Pregnant Spoon Anal, Extra Wet ve son haftalarda Third Trimester Slow.'],
      ['💦 Bitişler', 'Swollen Tits Cumshot, Creampie Belly Rub, Milk & Cum, Lotus Creampie, Spoon Creampie, Birth Ball Creampie, Sofa Bump Cumshot, Shower Bump Cumshot, Mirror Creampie, Pregnant Swallow, Spoon Anal Creampie, Oil & Cum Rub, Hormone Multi. İçe bitişler yeni hamilelik getirmez.'],
      ['🎬 Sahneler', '🤲 Karnına Dokun, 🔥 Hormon Fırtınası, 🐢 Son Haftalar, 🥛 İlk Damlalar. Hamile olmayan karakter bu sahneleri teklif etmez.']]],
    ['👗', 'Soyunma ve içki: 31 yeni olay, komutlar ve 10 sahne', '👗 Undress\'e 16, 🍷 Drinks\'e 15 yeni olay; 3 içki aynı zamanda soyar. Her birinin sohbette yazılan bir komutu var ("fermuarını aç", "kadeh kaldıralım", "külotunu yırtayım"…). 10 yeni sahne ve yeni 🍷 İç, soyun, seviş kombosu. Hepsi 🗣️ Komutlar Kitapçığı\'nda.', '#/kitap/komut/0', [
      ['👗 Undress', 'Çıkarmadan açanlar: Skirt Up, Top Down, Panties Aside. Tek parça, gerisi üstünde: Bra Under Shirt, Panties Under Skirt. Senin elinden: Unzip Dress, Unbutton Shirt, Teeth Strip, One-Hand Unhook (%40 kopça açılmaz, o güler), Tear Off Panties (yırtılan külot o sohbette geri gelmez). Ve Bra Toss, Pocket Panties, Mirror Strip, Lap Strip, Undress Each Other, Shy Undress.'],
      ['🍷 Drinks', 'Whiskey On Ice, Mojito, Margarita, Sake, Beer, Shared Glass, Toast, Drink From Her, Champagne Pour; ayıltanlar Hot Chocolate ve Mint Tea. Soyanlar: Spilled Wine üstünü, Ice In Bra sütyenini çıkarır; Strip Drinking Game\'de kaybeden bir parça verir. Truth Or Drink: ya cevap ya kadeh.'],
      ['🎬 Sahneler', '💃 Özel Gösteri, 🤲 Parça Parça, ⚡ Sabırsız, 🌙 Işıklar Kapalı, 🍷 Şarap Gecesi, 🎲 İçme Oyunu, 🤫 Altında Bir Şey Yok, 💞 Birbirimize ve iki sert sahne: 💥 Vahşi Gece, 🔥 Arkadan Sert.'],
      ['🔗 Kombo', '🍷 İç, soyun, seviş: bir içki, bir soyunma olayı ve bir pozisyon arka arkaya gelince Uyarılma +8, Samimiyet +1.']]],
    ['🏠', 'Evin dört köşesi: mutfak, merdiven, çamaşırhane, balkon', 'Mutfağa 7 yeni olay, yeni 🪜 Stairs, 🧺 Laundry ve 🌇 Balcony kategorileri (29 olay), 4 yeni sahne ve 4 yeni ev seansı. Carmen.com ilan kızları bu köşeleri sevebilir. Hepsi yeni 🏠 Ev Kitabı\'nda.', '#/kitap/ev/0', [
      ['🍳 Kitchen', 'Midnight Snack, Fridge Press, Kitchen Table Missionary, Counter Licking, Kitchen Floor Blowjob, Island Anal; bitiş Kitchen Facial.'],
      ['🪜 Stairs / 🧺 Laundry / 🌇 Balcony', 'Basamakta, tırabzanda, çalışan makinenin üstünde, kurutucuya eğilmiş, korkulukta ve şezlongda. Her köşenin kendi creampie ve cumshot bitişi var.'],
      ['🎬 Sahneler', '🌙 Gece Atıştırması, 🪜 Yatağa Varamadan, 🧺 Çamaşır Günü, 🌇 Balkonda Gece.'],
      ['🗺️ Görevler', 'Yatağa varamadan, Çamaşır günü, Komşular uyurken ve dördünü birden isteyen 🏠 Evin her köşesi.']]],
    ['🏥', 'Muayene odası ve CarmenKlinik check-up', 'Yeni 🏥 Muayene odasında mekânı, 18 yeni tedavi olayı (10 pozisyon, 8 bitiş) ve 2 muayene sahnesi. CarmenKlinik\'te yeni şikayet 🏥 Tam check-up ve 🎬 mesai sonrası muayeneler. Hepsi 🌳 Dışarıda Kitabı\'nın yeni bölümlerinde.', '#/klinik', [
      ['🏥 Clinic', 'Pozisyonlar: Fever Check, Stethoscope Titfuck, Oral Checkup, Exam Bed Missionary, Clinic Cowgirl, Reverse Checkup, Exam Desk Bend, Doctor Chair Ride, Recovery Spoon, Gloved Anal Exam. Bitişler: Sample Cup Finish, Coat Cumshot, Stethoscope Cumshot, Prescription Swallow, Treatment Creampie, Exam Bed Pull Out, Double Glove Milking, Chart Note Finish.'],
      ['🎬 Sahneler', '🩺 Tam Muayene (sırayla 4 adım, önlüğe bitiş) ve 🧤 Mesai Sonrası Kontrol (3 adım, sedyeye bitiş). Muayene odasında geçer; başka mekâna geçersen bozulur.'],
      ['🩺 CarmenKlinik', 'Şikayet listesinde 🏥 Tam check-up: her muayene doktorun izinleriyle (Utangaç doktor sadece arkasını döner, içe ve ağza bitiş korunma kuralına bağlı). Sitede 🎬 Mesai sonrası muayeneler: dokun, rastgele bir doktorla sahne başlasın. Seçtiğin tedaviler artık gerçekten ⚡ kısayollara eklenir.'],
      ['📱 Kesintiler', 'Muayene odasında %15 ihtimalle: hemşire kapıyı tıklatır, laboratuvar arar, acil servis anonsu…']]],
    ['🔍', 'Booble yenilendi: sponsorlu ilanlar ve doodle', 'Booble artık gerçek bir arama motoru gibi: aradığın kelimeye uyan 📢 sponsorlu ilanlar, ilk sonucun altında 🔗 site bağlantıları, yazım hatasında ✏️ "Şunu mu demek istediniz", özel günlerde 🎨 doodle logo ve üste yapışan arama kutusu. Hepsi İnternet Kitabı\'nın Booble bölümünde.', '#/booble', [
      ['📢 Sponsorlu', 'Kelime bir ilanın adına, mesleğine, şehrine ya da özelliğine uyarsa (ör. hemşire, sarı) sonuçların üstünde en çok 2 ilan çıkar; VIP ve çevrimiçi olanlar önde.'],
      ['🔗 Site bağlantıları', 'Carmen.com, Gothic.com, Meisove.com, CarmenFans ve CarmenJobs ilk sonuçsa altında bölümleri çıkar: VIP, Yeni ilanlar, Ofis İlanları… Dokununca site o filtreyle açılır.'],
      ['✏️ Şunu mu demek istediniz', 'Hiç sonuç yoksa en yakın site adı önerilir (carmn → Carmen.com); dokununca arama düzelir.'],
      ['🎨 Doodle', 'Özel günlerde logodaki "o" harfleri değişir: 🎃 Cadılar Bayramı, 💘 Sevgililer Günü, ☀️ Yaz, 🍂 Sonbahar, 🎄 Yılbaşı. Logoya dokun, ilgili yere git.']]],
    ['💆', 'Masaj Salonu ve CarmenMassage açıldı', 'Yeni 💆 Masaj salonunda mekânı, 17 yeni olay, 3 masaj sahnesi ve masöz ilanlarıyla CarmenMassage sitesi. Masajın sürtünme anları artık kendi olaylarıyla: omuz ovarken, sarılırken, ense öperken… Hepsi 🌃 Gece Hayatı Kitabı\'nın yeni bölümlerinde.', '#/masaj', [
      ['💆 Massage Salon', 'Isınmalar (Oil Drip Grind, Shoulder Rub Grind, Hug Grind, Neck Kiss Grind, Thigh Slide, Lower Back Press, Turn Over Tease, Chest Rub Grind, Nuru Slide, Tip Tease) Uyarılma verir; pozisyonlar Oily Handjob, Slip In, Massage Table Missionary ve Table Cowgirl. Bitişler: Happy Ending, Oiled Body Cumshot, Oiled Back Cumshot.'],
      ['🎬 Sahneler', '💆 Yağlı Masaj (sırayla 5 adım), 🧖 Masöz Randevusu (3 adım) ve 🛏️ Masaj Masası (2 adım). Hepsi Masaj salonunda geçer; başka mekâna geçersen bozulur.'],
      ['🌐 CarmenMassage', 'Masöz ilanları ve üç paket: 🫗 Yağlı Masaj, 🧴 Nuru Paketi, 🛏️ Mutlu Son Paketi. Paketi seçince sohbet salonda, masöz önlüğüyle ve Masöz – Müşteri rolüyle başlar; paketin açılış olayı ⚡ kısayolda.'],
      ['📱 Kesintiler', 'Masaj salonunda %15 ihtimalle: resepsiyon kapıyı tıklatır, yağ şişesi devrilir, yan odadan sesler gelir…']]],
    ['🎬', 'Sahneler: olayların alt olayları', 'Bazı olaylar artık bir sahne açar: ⚡ çubuğunun üstünde sahne şeridi çıkar, adımları tek tek yaparsın, sonunda 🏁 bitiş ve 🎉 ödül gelir. Başka mekâna geçersen ya da sahneyi unutursan bozulur. 79 sahne, hepsi 🧠 Olay Hafızası Kitabı\'nın yeni Sahneler bölümünde.', '#/kitap/hafiza/5', [
      ['🚿 Birlikte Duş', 'Soapy Hug ile açılır; üç köpüklü adım, sonra Shower Cumshot: Şehvet +10, Samimiyet +2, Güven +1.'],
      ['🧖‍♀️ Sauna Seansı', 'Towel Drop ile açılır; iki terli adım, sonra Sauna Cumshot: Şehvet +8, Samimiyet +2, Aşk +1.'],
      ['🔗 Yatağa Bağlı', 'Tied To Bed ile açılır; göz bağı, tüy, buz, mum ve Edging sırayla, sonra Permission to Come: Güven +3, Aşk +2, Şehvet +6.'],
      ['🏢 Mesai Sonrası', 'Late Night Overtime ile açılır; masada kışkırtma, masanın altı ve üstü sırayla, sonra Office Cumshot: Şehvet +10, Uyarılma +8.'],
      ['🏖️ Gün Batımı Plajı', 'Sunscreen Rub ile açılır; kumda ya da dalgada iki adım, sonra Beach Cumshot: Aşk +2, Samimiyet +2, Şehvet +6.'],
      ['⛪ Günah Çıkarma', 'Confession Lap ile açılır; tespih, diz çökme yeri ve sunak sırayla: Güven +4, Aşk +2, Şehvet +4.'],
      ['🎰 VIP Masası', 'Bunny kokteyl getirir; rulet, blackjack, strip poker sırayla, sonra sahne arkası: Şehvet +8, Samimiyet +2, Aşk +1.']]],
    ['🔗', 'Olay komboları', 'Arka arkaya yazdığın olaylar artık kombo olabilir: doğru sırayı tutturunca karakter özel bir mesajla tepki verir ve değerler değişir. Hepsi 🧠 Olay Hafızası Kitabı\'nın yeni Kombolar bölümünde.', '#/kitap/hafiza/4', [
      ['🪜 Adım adım', 'Kissing → iki ısınma → giriş: Aşk +2, Uyarılma +8.'],
      ['🔄 Gel-git', 'Önden → arkadan → yine önden: Uyarılma +6, Acı +3.'],
      ['🎢 Pozisyon turu', 'Üç farklı kategoriden pozisyon arka arkaya: Samimiyet +1, Uyarılma +6.'],
      ['⚡ Ara vermeden', 'Boşalmanın hemen ardından yeni giriş: Uyarılma +8, Acı +2.'],
      ['📍 Mekânın tadı', 'Aynı mekânda iki pozisyon ve o mekânın bitişi: Aşk +1, Samimiyet +2.']]],
    ['👻', 'Kitaplık, lunapark, perili ev ve sokak', '31 yeni olay, 4 yeni mekân kategorisi: 📚 Library, 🎡 Fair, 👻 Haunted ve 🌧️ Street. Hepsi 🌳 Dışarıda Kitabı\'nın yeni bölümlerinde ve 🎓 CarmenEvents derslerinde.', '#/kitap/disari/4', [
      ['📚 Library', 'Kitapçı ve sergi: raflar arası, okuma masası, raf merdiveni, sergi bankı, tozlu köşe ve masanın altında Silent Blowjob. Bitişler: Quiet Creampie, Page Facial.'],
      ['🎡 Fair', 'Lunapark: dönme dolap, aşk tüneli, korku tüneli, tezgâhların arkası ve hediye kulübesi. Bitişler: Ferris Creampie, Cotton Candy Facial.'],
      ['👻 Haunted', 'Perili ev ve mahzen: tozlu karyola, eski kapı, mum ışığı, mahzen merdiveni, gıcırdayan basamaklar ve korku hikâyesi. Bitişler: Midnight Creampie, Candlelight Facial.'],
      ['🌧️ Street', 'Yağmurlu sokak ve gece yürüyüşü: tuğla duvar, saçak altı, kapı girintisi, otobüs durağı, sokak lambası ve yağmurda diz çökmek. Bitişler: Wet Street Facial, Alley Creampie.']]],
    ['🌃', 'Çatıya çıkın', '10 yeni olay: 🌃 Rooftop kategorisinde 7 pozisyon ve 3 bitiş; çatıda, terasta ve balkonda. 🌳 Dışarıda Kitabı\'nda yeni bölüm ve 🎓 CarmenEvents\'te yeni ders.', '#/kitap/disari/3', [
      ['🌃 Rooftop', 'Korkuluk, su deposu, yıldızlara bakılan battaniye, alçak duvar, terastaki şezlong ve baca; bir de Skyline Blowjob. Bitişler: Skyline Creampie, City Lights Cumshot, Rooftop Facial.']]],
    ['🌳', 'Park ve Restoran açıldı', '17 yeni olay: 🌳 Outdoors kategorisinde 7 pozisyon ve 3 bitiş, 🍽️ Restaurant kategorisinde 5 pozisyon ve 2 bitiş. Hepsi kitaplıktaki yeni 🌳 Dışarıda Kitabı\'nda ve 🎓 CarmenEvents derslerinde.', '#/kitap/disari', [
      ['🌳 Outdoors', 'Park, piknik, bahçe ve mısır labirenti: örtüde, ağaç arkasında, çimende, hamakta, bankta, labirentin çıkmazında. Bitişler: Picnic Creampie, Grass Facial, Open Air Anal Creampie.'],
      ['🍽️ Restaurant', 'Restoran ve kafe: masanın altında, tuvalette, köşe locada ve mutfağın arka kapısında. Bitişler: Dessert Facial, Restroom Creampie.'],
      ['🎓 CarmenEvents', 'Mekân derslerinin sonunda artık o mekânın bitişleri de anlatılıyor (Gym, Bar, Pool, Beach… hepsinde).']]],
    ['🏖️', 'Havuz ve Plaj gelişiyor', '27 yeni olay: 🏖️ Pool kategorisinde 10 pozisyon ve 3 bitiş, 🏝️ Beach kategorisinde 11 pozisyon ve 3 bitiş. Hepsi kitaplıktaki yeni 🏖️ Yaz Kitabı\'nda ve 🎓 CarmenEvents derslerinde.', '#/kitap/yaz', [
      ['🏖️ Havuz', 'Merdiven, duvar, jakuzi, şişme yatak, kabana, basamaklar ve cankurtaran kulesi; su altında oral ve kenarda Edge Facesitting. Night Swim Sex kapanıştan sonra gizlice. Bitişler: Jacuzzi Creampie, Underwater Creampie, Poolside Facial.'],
      ['🏝️ Plaj', 'Kum tepesi, şezlong, gün batımı, soyunma kabini, kayalık koy, sığ su, çıplak plaj, kamp ateşi, plaj duşu ve tekne güvertesi; bir de Sand 69. Bitişler: Cove Creampie, Sunset Creampie, Sand Cumshot.'],
      ['🌹 İlanlar', 'Carmen.com ilanlarında her 3 kızdan biri yeni Havuz ya da Plaj olaylarından 2\'sini ❤️ sever.']]],
    ['🌃', 'Gym, Bar ve Cinema geldi', '43 yeni olay ve 2 yeni rol: 🏋️ Gym (yeni Spor salonu mekânı), 🍸 Bar ve 🎬 Cinema kategorilerinde pozisyonlar, ısınmalar ve bitişler. Yeni roller 🏋️ Personal Trainer – Üye ve 🍸 Barmen – Son Müşteri. 💼 CarmenJobs\'ta 🏋️ Spor Salonu İlanları açıldı.', '#/kitap/gece', [
      ['🏋️ Gym', 'Bench, squat kafesi, yoga matı, barfiks, aynalı duvar, soyunma odası: 10 pozisyon, 3 ısınma (Stretch Help, Spotting, Sweaty Top Peel) ve 3 bitiş. CarmenJobs → Spor Salonu İlanları\'nda "Kapanışta buluş" sohbeti salonda 22:30\'da başlatır.'],
      ['🍸 Bar · 🎬 Cinema', 'Tuvalet kabini, bar tezgâhı, VIP locası, bilardo masası; arka sıra, makine dairesi, mont altı, mısır kovası. Her birinin kendi bitişleri var.'],
      ['👀 Yakalanma riski', 'Cinema, Bar ve Church olayları gerilimi yükseltir. 70\'te ve 100\'de 📱 o mekâna özel bir kesinti gelir: görevlinin feneri, kabin kapısı, çan sesi…'],
      ['📳 Vibratör kademesi', 'Vibrator Control ve Remote Toy her yazılışta titreşimi bir kademe artırır (1–5). 5\'te orgazm gelir; Edging sayacı doluysa yine tutulur.']]],
    ['🚜', 'CarmenFarm açıldı', 'Hayvan fantezisi ilanları geldi: 🐱 kedi, 🐮 inek, 🐰 tavşan, 🦊 tilki, 🐶 köpek, 🦄 unicorn, 🐺 kurt ve 🐑 koyun kızlar. Her ilanın kendi hayvanı, sahnesi ve çiftlik kuralları var; kulak, kuyruk, çan ve tasma kostümdür, gerçek hayvan yok.', '#/ciftlik'],
    ['⛪', 'Kilise pozisyonları', 'Rahibe fantezisine 21 yeni olay: ⛪ Church kategorisinde 9 vajinal ve 5 anal pozisyon (Pew Ride, Kneeler Doggy, Altar Missionary, Confession Lap, Penance Anal, Habit Anal…), 📿 Rosary Bead Tease ısınması ve 6 kilise bitişi (Holy Water Creampie, Habit Cumshot, Veil Facial…). Yeni ⛪ Kilise mekânında olay seçicinin 📍 Mekân sekmesinde ve ⚡ Kısayollar\'da çıkar. Bir de 🚽 Tuvalet mekânı geldi: Pee olayları artık tuvalette ve banyoda önerilir.', '#/kitap/kilise'],
    ['⛪', 'CarmenChurch açıldı', 'Manastırın ilan sitesi geldi: 🕯️ rahibeler ve ⛪ başrahibeler. Rahibe fantezisi artık bir olay ailesi: 🙏 Dua Sırası, 📿 Tespih Bağı, 💧 Kutsal Su Banyosu, 🍎 Bahçede Yasak Meyve, 🪟 İtiraf Kabini, ⛪ Sunak Önünde ve kıyafet olayı 👗 Cübbe Altı. Yeni rol: ⛪ Başrahibe – Bahçıvan.', '#/kilise', [
      ['🕯️ Rahibeler', 'Her ilanın bir günahı var; dokununca sohbet o sahneyle (saat + mekan), cübbesiyle ve onun ilk sözüyle başlar. 🔔 Çanı çal, rastgele biri gelsin.'],
      ['👗 Cübbe Altı', 'Kıyafet olayı: cübbe üstünde kalır, sadece altındakiler gider. Rahibe sohbetlerinde ⚡ Kısayollar\'da bekler.'],
      ['⛪ Başrahibe', 'Manastırın en sert kadını: cetveli, anahtar destesi ve kuralları var. Sen yeni bahçıvansın; kendi soruları, kesintileri ve 🥚 egg\'leri 🦄 Fantezi Kitabı\'nda.']]],
    ['🗺️', 'Sohbet Güncellemesi !', 'Sohbet artık yerinde saymıyor: mekanlar yaşıyor, saat ilerliyor, o da yer değiştirmeyi öneriyor. Hepsi yazışmanın içinde, birer mesaj ya da not olarak gelir.', '#/sehir', [
      ['📍 * ile mekan', 'Mesaj kutusuna * yaz: mekanlar listelenir (*mut → Mutfakta). # olay gibi kutunun üstünde bekler; gönderince önce mesajın, sonra mekan kartı, sonra olaylar. ⚡ Kısayollar\'da da önerilen 3 mekan var.'],
      ['💡 O önerir', 'Bitişten sonra, aynı yerde çok olay olunca ya da saat değişince "Biraz da banyoda devam edelim mi?" diye sorar. Evet dersen mekan değişir. Kişiliğine göre sevdiği yerler öne çıkar.'],
      ['💤 Durunca canlanır', 'Bir süre olay yazmazsan bulunduğun mekandan küçük bir an düşer: garson hesabı bırakır, bir şarkı çalar…'],
      ['🗣️ Mekanı anar', 'Sevişirken bazen nerede olduğunuza göre konuşur: arabada camlar buğulanır, banyoda buhar yükselir.'],
      ['🌅 Saat geçer', 'Sohbet saati sabah, öğle, akşam ya da geceye geçince bir not düşer; o saate uyan bir yer önerebilir.'],
      ['👀 Açık mekanda gerilim', 'Barda, sahilde, arabada… her pozisyon gerilimi artırır: 40\'ta biri bakar, 70\'te ayak sesleri, 100\'de yakalanırsınız ve güvenli bir yere kaçmayı önerir. "Şşş" ya da "sessiz ol" yazmak gerilimi düşürür.']]],
    ['🐺', 'Yeni hayvan kızlar !', 'Fantezilere 3 yeni kız geldi: 🐺 Wolf Girl, 😈 Demon Girl ve 🐑 Sheep Girl. 📜 Olay yaz → 🦄 Fantezi içinde; başka bir fantezi gelene kadar o kıza dönüşür.', '#/kitap/fantezi', [
      ['🐺 Wolf Girl', 'Dolunayda vahşileşen kurt kızı: hırlar, ulur, boynunu ısırıp seni işaretler. Seni sürüsünün alfası yapar.'],
      ['😈 Demon Girl', 'Boynuzlu, kuyruklu şeytan kızı: kulağına bir anlaşma fısıldar, bedelini her damlanla alır.'],
      ['🐑 Sheep Girl', 'Yumuşacık yünlü, utangaç koyun kızı: meler, kızarır, sürüden kaçıp sana sokulur.'],
      ['📱 Kesintiler', 'Her birinin kendi kesintileri var: dolunay ve avcılar, sönen mumlar ve kutsal su, kırkım makası ve çoban köpeği.'],
      ['📖 Fantezi Kitabı', 'Üçü de Fantezi Kitabı\'nda; gizli 🥚 sorular da var. Sohbet teması fanteziyle birlikte değişir.']]],
    ['🎓', 'School geldi !', '21 yeni 🎓 School olayı: 12 pozisyon, 5 olay ve 4 bitiş. Carmen.com ilanlarındaki kızların bazıları artık okul olaylarını seviyor; kitaplıkta yeni 🎓 School Kitabı var.', '#/kitap/okul', [
      ['🔥 Pozisyonlar', 'On The Podium, Grading Desk, Dean Chair Ride, Back Row Spooning, Chalkboard Press, Library Stacks, Under The Lectern, Lectern Blowjob, Oral Exam, Detention Anal; dans stüdyosunda Ballet Barre ve Studio Mirror.'],
      ['😏 Olaylar', 'Glasses Off, Red Pen Reward, Grade Appeal, Stretch Together ve en çok Uyarılma veren Dean Knocks.'],
      ['💦 Bitişler', 'Podium Creampie (korunmaya göre hamilelik ihtimali), Professor Glasses, Exam Paper Cumshot, School Bell Finish. Sadece okul pozisyonlarından sonra gelir.'],
      ['🌹 İlanlar', 'Carmen.com ilanlarında 3 kızdan biri 2 okul olayını ❤️ sever; ilanın sevdikleri listesinde görünür.'],
      ['📋 Okul ilanları', 'CarmenSchool\'da CarmenJobs gibi fotoğraflı ilanlar var; ana sayfa akışında da 🎓 CarmenSchool blokları çıkıyor. Her ilanda rol, fakülte, kampüs kuralları ve okulda sevdikleri yazıyor; "Ders sonrası buluş" sohbeti fakültesinde başlatır.'],
      ['🏛️ Fakülteler', 'CarmenSchool artık bir üniversite: Tıp, Hukuk, Güzel Sanatlar, Mühendislik, Edebiyat, Spor Bilimleri ve Konservatuvar. Hocalar fakültelerinin rol fantezisiyle başlar (Fakülte – Tıp, Fakülte – Hukuk…); hepsi yeni 🏛️ Fakülte Rolleri fantezisinde.'],
      ['🏫 CarmenSchool', 'CarmenSchool\'da sohbet kampüste başlar; 🎓 School olayları 📜 Olay yaz → 📍 Mekân içinde çıkar. Okulda 📱 kesintiler de var: zil, kapı, hademe.'],
      ['📖 School Kitabı', 'Kitaplıkta yeni 🎓 School Kitabı: bütün okul olayları, bitişler, CarmenSchool rolleri ve ilanlar.']]],
    ['🏢', 'Office Gelişiyor !', '20 yeni ofis olayı geldi: 10 pozisyon, 7 olay ve 3 bitiş. 💼 CarmenJobs\'ta da yeni bir 🏢 Ofis İlanları sayfası var: sekreterler, asistanlar, patroniçeler mesai sonrası seni bekliyor.', '#/is/ofis', [
      ['🔥 Pozisyonlar', 'Desk Bent Over, On The Desk, Boss Chair Reverse, Window Press, Conference Table, Supply Closet, Desk Anal, Boss Chair Blowjob, Desk Licking, Stairwell Quickie.'],
      ['😏 Olaylar', 'Desk Tease, Under Desk Footsie, Panties In Drawer, Elevator Glance, Late Night Overtime, Performance Review ve en çok Uyarılma veren Almost Caught.'],
      ['💦 Bitişler', 'Desk Creampie (korunmaya göre hamilelik ihtimali), Glasses Facial, Skirt Cumshot. Sadece ofis pozisyonlarından sonra gelir.'],
      ['📋 Ofis İlanları', 'CarmenJobs → 🏢 Ofis İlanları: Carmen.com gibi fotoğraflı ilanlar. Her kızın ofisteki rolü, şirketi, sevdiği ofis olayları ve sınırları var. "Mesai sonrası buluş" deyince sohbet ofiste, 18:30\'da başlar.'],
      ['🎭 Ofis rolleri', 'Her ilanın bir rolü ve 📜 ofis kuralları var: Sekreter (Patron – Sekreter), Kişisel Asistan, Patroniçe, Muhasebeci, İK Uzmanı. Rol sürerken o rolün ağzından konuşur; ofise özel kesintiler ve 🥚 egg\'ler çıkar.'],
      ['📖 Ofis Kitabı', 'Kitaplıkta yeni 🏢 Ofis Kitabı: bütün ofis olayları, bitişler, 5 rol, fantezi sözleri ve CarmenJobs ilanları.']]],
    ['🔗', 'Kıyafetlere aksesuar', 'Gardıropta 3 yeni yuva var: ⛓️ Tasma, 💎 Anal tıpa ve 📳 Oyuncak / mandal. Soyunsa da üstünde kalırlar; BDSM olayları onları kendiliğinden takar.', '#/sehir', [
      ['⛓️ Tasma', 'Deri tasma, dantel choker, çanlı tasma, halkalı çelik tasma. Collar & Leash ve Follow Me deri tasmayı takar.'],
      ['💎 Anal tıpa', 'Mücevherli, tilki kuyruklu ya da silikon tıpa. Butt Plug olayı takar, anal pozisyon çıkarır.'],
      ['📳 Oyuncak / mandal', 'Uzaktan kumandalı vibratör, zincirli göğüs mandalları, Ben Wa topları. Remote Toy ve Nipple Clamps takar.'],
      ['🗣️ Komutlar', '"Tasmanı tak", "kuyruklu tıpanı sok", "mandalları çıkar", "vibratörü tak" gibi yaz: o parçayı takar ya da çıkarır. Parça adı vermezsen gardırobundakini seçer.'],
      ['👗 Gardırop', 'Sevdiği BDSM olaylarının aksesuarı gardırobuna girer. Soyunma komutları ve Get Dressed aksesuarlara dokunmaz; giyinik / çıplak durumu da onları saymaz.']]],
    ['⏸️', 'Edging sayacı', 'Edging artık tur sayıyor: her tur sayacı artırır (en çok 5) ve sayaç doluyken izin vermeden gelemez. 🙏 Permission to Come biriken turları tek seferde verir; 💔 Ruined Finish hepsini boşa harcar.', '#/kitap/bdsm', [
      ['⏸️ Sınırda tutmak', 'Her Edging sohbete "Sınırda tutuluyor: 2/5" yazar. Uyarılma eşiği dolsa bile orgazm gelmez, yerine "izin yok" notu düşer.'],
      ['🙏 İzin vermek', 'Permission to Come tur başına Şehvet +4, Aşk +1, Güven +1 verir ve orgazmı hemen getirir. 5 tur bekletirsen ödül en büyüğü olur.'],
      ['💔 Boşa harcamak', 'Ruined Finish turları sıfırlar: tur başına Şehvet +3, Güven −1, orgazm yok. Sonra baştan başlarsın.']]],
    ['🔗', 'BDSM: kontrol ve kurallar', '7 yeni BDSM olayı geldi; artık 33 olay var. 🙏 Kontrol: Permission to Come, Ruined Finish. 👑 Kurallar: Kneel & Wait, Say Thank You, Follow Me. 🌡️ Duyusal: Sensory Deprivation, Lipstick Marks. 🔗 BDSM Kitabı da güncellendi.', '#/kitap/bdsm', [
      ['🙏 Kontrol', 'İzin almadan bitirmek yok; ya da tam zirvede durdurursun. Edging ile birlikte en çok Uyarılma ve Şehvet veren olaylar.'],
      ['👑 Kurallar', 'Kapıda diz çöküp beklemek, her şaplağa teşekkür etmek, tasmayla odadan odaya yürümek. Hepsi Güven\'i biraz artırır.'],
      ['🌡️ Duyusal', 'Göz bağı ile kulaklık birlikte: ne görür ne duyar. Ruj ile tene yazı: "Senin", bir kalp, çentikler.'],
      ['🎭 Kişilik ve rol', 'Yeni olayların her birinin utangaç, flörtöz, romantik, soğuk ve dominant cevapları var; süren rol ya da fantezi de otomatik olarak geçerli.']]],
    ['🔗', 'BDSM gelişiyor', '10 yeni BDSM olayı geldi; artık 26 olay var. ✋ Darbe: Paddle, Riding Crop, Flogger. 🌡️ Duyusal: Feather Tease, Wartenberg Wheel, Hot & Cold. 🪢 Bağlama: Handcuffs, Shibari, Spreader Bar, Hands Behind Back. 🔗 BDSM Kitabı da güncellendi.', '#/kitap/bdsm', [
      ['✋ Darbe', 'En yumuşaktan en serte: Flogger, Spanking, Riding Crop, Paddle. Paddle ve Riding Crop Acı\'yı da artırır; güvenli kelime her zaman geçerli.'],
      ['🌡️ Duyusal', 'Tüy, dikenli tekerlek, sıcak çay ve buz. Göz bağıyla birlikte her dokunuş sürpriz olur.'],
      ['🪢 Bağlama', 'Kurdeleyle bilekler arkada, pelüş kelepçe, ayak bileği çubuğu ve göğüslerin etrafında süs düğümlü ip. Bağlamak Güven\'i artırır.'],
      ['🎭 Kişilik ve rol', '26 BDSM olayının her birine utangaç, flörtöz, romantik, soğuk ve dominant kişiliğe göre ayrı cevaplar geldi. Bir rol ya da fantezi sürerken (Kraliçe, Polis, Vampir, Cat Girl, meyve kızları… 58 rol) o rolün ağzından konuşur.']]],
    ['🆕', 'Yeni olaylar', '23 yeni olay geldi. 🔥 Pozisyonlar: Reverse Cowgirl, Prone Bone, Lotus, Butterfly, Missionary Anal, Reverse Cowgirl Anal. 🔗 BDSM: Blindfold, Collar & Leash, Spanking, Butt Plug, Nipple Clamps, Ball Gag ve Güven\'i artıran Safe Word. Üç yeni mekân: 🏝️ Plaj, 🏢 Ofis, 🏨 Otel; her birinin kendi bitişi var.', '#/sehir', [
      ['🏝️ Plaj', 'Sunscreen Rub, Beach Towel Sex, Wave Sex ve Beach Cumshot. Sahilde ya da tatildeyken görünür.'],
      ['🏢 Ofis', 'Under The Desk, Office Chair Ride, Copy Room Quickie ve Office Cumshot. Ofiste, çalışma odasında ya da iş yerinde görünür.'],
      ['🏨 Otel', 'Room Service, Balcony Sex, Hotel Mirror ve Hotel Creampie. Otel odasında ya da tatildeyken görünür.']]],
    ['🎰', 'CarmenGasino açıldı', 'Gazinonun 🐰 Bunny Girl\'leri geldi: kulaklar, papyon, file çorap. Her gece 6 kız bir masada: 🎡 Rulet Masası, 🃏 Blackjack, 🍸 Kokteyl Servisi, 🎰 Jackpot Ödülü, 💃 Sahne Arkası ve ♠️ Strip Poker. Masaya otur, sohbet o sahneyle ve tavşan kostümüyle başlar; her birinin kendi mesajları, soruları, kesintileri ve 🥚 egg\'leri var. Olaylar ⋯ Diğer → 🎭 Role-play\'de de.', '#/gasino'],
    ['🗺️', 'Görevler', 'Ben sayfasında yeni 🗺️ Görevler sekmesi: 9 dalda 50 görev. Bir görevi bitirince altındaki dallar açılır; öpücükten ilk geceye, duştan arabaya, fantezilerden üçlüye kadar uygulamadaki her şeyi adım adım denersin. Her görevin 💰 ödülü var, bitince 🎁 ile alırsın.', '#/me/gorev', [
      ['🌳 Dallanan yol', 'Yakınlaşma "Sıra onda" ve "Sıra sende" diye ikiye ayrılır, ikisi bitince İlk gece açılır; Pozisyonlar, Bitiş, Mekanlar ve Fanteziler oradan dallanır.'],
      ['📊 Kendiliğinden ilerler', 'İlerleme sohbetlerde yaşadığın olaylardan, sorduğun sorulardan, gezdiğin sitelerden ve siparişlerinden hesaplanır; önceden yaptıkların da sayılır.'],
      ['👑 Ustalık', 'Her dalın son görevini bitirince Carmen ustası olursun; sonra 100 farklı olay seni bekliyor.']]],
    ['❓', 'Yeni sorular', 'Ona sorabileceğin 25\'ten fazla yeni soru: "Üstte mi altta mı?", "Işık açık mı kapalı mı?", "Hiç yakalandın mı?", "Göğüslerin doğal mı?", "Twerk yapar mısın?", "Rüyanda beni gördün mü?"… Cevap kişiliğine, deneyimine, baskınlığına ve vücuduna göre değişir.', '#/kitap/soru'],
    ['🔮', 'Tahmin modu', 'Sohbette yazarken yazı kutusunun üstünde öneri çipleri çıkar: "kaç" yazınca "Kaç yaşındasın?", "dar mı" yazınca "Dar mısın?". Cümlenin devamını, anahtar kelimeleri ve o anki aşamaya uygun mesajları önerir. ⋯ Diğer → 🔮 ile açıp kapatırsın.', '#/sehir'],
    ['🎲', 'Öngörülemezlik', '🌿 Gerçekçi Mod\'da karakter bazen beklediğin cevabı vermez: kendisi bir olay başlatır ya da sana kendi sorusunu sorar.', '#/sehir'],
    ['🧠', 'Olay hafızası', 'Olaylar birbirini hatırlar: ısınmadan başlamak, aynı şeyi tekrar etmek, çeşitlilik, ikinci tur… sıraya ve sayıya göre mesajlar ve değerler değişir.', '#/kitap/hafiza'],
    ['💝', 'CarmenAmor açıldı', 'Hediye sitesi: 💌 aşk mektubundan 🚗 spor arabaya 53 hediye. Sitede kızlar sana flört eder; biriyle sohbet aç, sohbette 🎁 Hediye ile gönder: 💗 sevgisi artar (🤍 Tanışma → ❤️‍🔥 Tutku), kişiliğine ve hediyenin değerine göre karşılık verir: teşekkür, buluşma sahnesi, evine davet, lüks süit. Her gün sohbette bir 💌 isteği söyler; o hediyeyi gönderirsen ×2 💗 ve söz verdiği olayı seninle yaşar. Kalpler ve hediyeler sitede görünür.', '#/amor'],
    ['🍼', 'Lactation Fantasy ve Süt Kitabı', 'Yeni 🍼 Lactation Fantasy kategorisi: Milk Maid, Breast Pump, Milking Station, Nursing Lap, Double Suckle, Milk Shower, Milk Contest ve daha fazlası (📜 Olay → 🍼 Lactation). Karakterin ne kadar süt verdiğini 🩺 CarmenKlinik\'te litre olarak görürsün; süt miktarına ve kalitesine göre cevapları ve olaylar değişir.', '#/kitap/sut', [
      ['🩺 Litre ve kalite', 'Klinik hasta sayfasında göğüslerdeki süt, kapasite (göğüs bedenine göre), saatlik dolma, 🥛 kalite (Sulu, Normal, Kremamsı, Altın) ve bugüne kadar verdiği toplam süt.'],
      ['✨ Fanteziye özel sütler', 'Cow Girl\'de Farm Fresh Milk, Süt Kız\'da Vanilla Cream Milk, Elf prensesinde Moonlight Milk, Melek\'te Holy Milk, Slime Girl\'de Slime Milk… süren fanteziye göre süt ve cevap değişir.'],
      ['⚡ Kendiliğinden olaylar', 'Göğüsleri taşınca Overflow, boşalınca Dry Nipples, kalite yükselince Golden Milk, düşünce Watery Milk; Nourish Her ile onu besleyip sütünü koyulaştırırsın.']]],
    ['💡', 'Karakterler artık kendisi de istiyor', 'Bot modunda karakter hizmetçi gibi beklemiyor: "Bir kadeh açalım mı? 🍷", "Üstümü çıkarsam sorun olur mu?", "Yatak odasında devam edelim mi?" diye kendisi teklif ediyor. Dominant karakter çoğu zaman sormadan yapıyor; olay ya da mekan kartı hemen geliyor. Cevap bulamadığı mesajlarda boş kalmak yerine hep bir teklif ya da soru geliyor; hayır dersen başka bir şey öneriyor.', '#/kitap/onun/5'],
    ['👗', 'Soyunma olayları ve mekana özel anlar', 'Yeni 👗 Soyunma olayları: Take Off Top, Take Off Bra, Take Off Panties, Striptease, Get Dressed… "Üstünü çıkar", "striptiz yap", "giyin" komutları da bu olayları yazar ve karakter giydiği parçalara göre anlatır. Altı üstündeyken önden ya da arkadan pozisyona geçersen önce kendisi soyunur. 📍 Mekan artık sohbetin alt çubuğunda: yeri seç, o mekana özel anlar (Odaya girdi, Masaya uzandı, Arka koltuğa geçti…) ve araba, duş, mutfak gibi olaylar sadece oradayken görünür.', '#/kitap/olay', [
      ['📜 Olay sekmeleri', 'Olay seçicide yeni sekmeler: 🍷 Drinks artık kendi sekmesinde, 👗 Soyunma ve 📍 Mekân. 🎯 Şimdi satırı bulunduğun mekana uyan olayları da önerir.'],
      ['📍 Mekan ve olaylar birlikte', 'Arabadayken 🚗 Car, banyodayken 🧼 Shower ve 🛁 Bathtub olayları görünür; mekanı değiştirince liste de değişir. Düzenleme modu kapalıyken de mekanı değiştirebilirsin.'],
      ['🤰 Hamilelik', 'Boşalmadan sonra "hamile kaldım", "kondom korudu", "hap var" gibi cevaplar artık hep ilk baloncukta geliyor; kısa yazan karakterde de kaybolmuyor.'],
      ['📚 Kitapta', 'Olay Kitabı → Soyunma ve giyinme, Mekanda bölümleri; Komutlar Kitapçığı → Soyun ve giyin.']
    ]],
    ['❔', 'Onun Soruları', 'Yeni ❔ Onun Soruları kitapçığı: karakter artık pozisyon sürerken "Başka pozisyona geçelim mi?", Zevk\'in yükselince "Sertleştireyim mi?" diye soruyor; boyutunu, dayanıklılığını ve ne istediğini de soruyor. 💥 Sert modda daha çabuk boşalırsın; "boşalmak istiyorum" dersen modu kendisi sertleştirebilir. 👗 "Üstünü / Altını / İç çamaşırlarını çıkar" komutları geldi; giyinikken pozisyona geçersen tepki verir.', '#/kitap/onun/0'],
    ['⏱️', 'Dayanıklılık', 'Ben → 👤 Profil\'de yeni ⏱️ Dayanıklılık (Very Low → Endless): düşükse 🥴 Zevk\'in daha hızlı dolar, çabuk boşalırsın. Karakter pozisyonda ve boşalmada buna göre konuşur; "Erken gelsem olur mu?", "Tutamıyorum", "Bu sefer dayanacağım", "Dayanıklı mıyım?" cevapları da değişir. Kayıt ekranı da yenilendi: dayanıklılık adımı, adım sayacı ve sonda profil özeti.', '#/me'],
    ['✨', 'CarmenImpact açıldı', 'Genshin kadınlarının kendi sitesi: 🎲 Yelan, ⚔️ Clorinde, 🔥 Mavuika ve ☁️ Xianyun. Kartında olaylarından birine dokun, sohbet doğrudan o sahneyle (çayevi, düello salonu, zafer kampı, bulutların üstü…) ve onun ilk sözüyle başlar. 💬 ile düz sohbet, 🌠 Dilek tut ile rastgele bir karakter ve olay.', '#/impact'],
    ['✨', 'Genshin kadınları fantezilerde', 'Fantezilere 4 Genshin karakteri geldi: 🎲 Yelan (çayevi sorgusu, zar bahsi), ⚔️ Clorinde (düello, masa oyunu gecesi), 🔥 Mavuika (zafer gecesi, motor gezintisi) ve ☁️ Xianyun (dağ zirvesi, yeni icat). Her biri kendi kişiliğiyle konuşur; kendi soruları, kesintileri ve 🥚 egg\'leri var. ⋯ Diğer → 🎭 Role-play\'den başlat. Oluştur\'da ✨ Genshin hazır karakterleri de var. Hepsi yeni ✨ Genshin Kitabı\'nda.', '#/kitap/genshin/0'],
    ['🎭', 'Kişilik Kitabı', 'Utangaç, Kibirli, Flörtöz, Soğuk… her kişilik nasıl konuşur? Yeni 🎭 Kişilik Kitabı her kişiliğin olaylardaki ve durumlardaki cevaplarını, cevap eklerini, soru tarzını ve başka cevaplardaki varyantlarını gösterir. 😤 Kıskançlık (başka bir kızın adını anınca) ve ⌨️ Yazım tarzı da burada. ❓ Sorular Kitabı\'na da yeni bölüm: onun soruları ve senin evet / hayır cevabın.', '#/kitap/kisilik/0'],
    ['💐', 'Övgü Kitapçığı', 'Soru dışında yazdıklarına ne cevap gelir? Yeni 💐 Övgü Kitapçığı iltifatları, kaba sözleri, azgın sözleri, sevişirken yazdıklarını, komutları ve sohbeti konularına göre listeler: nasıl yazılır, cevabı neye bakar (kişilik, fantezi, sevişme anı).', '#/kitap/ovgu/0'],
    ['❓', 'Sorular Kitabı', 'Karakterini tanımak için ona ne sorabilirsin? Yeni ❓ Sorular Kitabı bütün soruları konularına göre listeler: nasıl sorulur, cevabı neye bakar. Yeni sorular: "Sevişmek ister misin?", "Benimle yatar mısın?", "Seni ne azdırır?", "Seks senin için önemli mi?", "Seksten sonra ne yaparsın?"… (İstekliliğe göre); "Arkadan / Önden / Oral / Anal sever misin?", ön sevişme, göğüs, kalça, ayak, el, yalanmak, sert, yavaş (sevdiği pozisyonlara göre, çoğu zaman en sevdiğini de söyler).', '#/kitap/soru/0'],
    ['🎭', 'Roller her yerde', 'Fanteziler sitelere geldi: Carmen.com ve Gothic\'te 🎭 rol ilanları (ön görüşmesiz, kostümle başlar), CarmenParty\'de 🎭 Kostüm partisi, CarmenFlix\'te 8 rol dizisi (bitince 🎭 Rolü oyna), CarmenJobs\'ta hostes, kaptan, şoför, mühendis… mesleğine uyan rol. CarmenShop\'tan alınan rol kostümü gelince karakter giyer ve rolü teklif eder.', '#/carmen'],
    ['🥛', 'Meisove\'de Süt Kız', 'Meisove.com\'a 🥛 Süt Kız geldi: bembeyaz, kremalı ve göğüsleri hep dolu. Çiftlik evinde kendi kuralları, baloncukları, kesintileri ve 🥚 egg\'leri var.', '#/meisove'],
    ['🛁', '7 yeni mekân', 'Yeni olay kategorileri: 🛁 Küvet & jakuzi, 🏖️ Havuz, 🚗 Araba, 🛗 Asansör, 🏕️ Kamp, 🍳 Mutfak ve 🎥 Kamera. Her birinin kendi pozisyonları ve bitişleri var. Havuzda, arabada, asansörde ve kampta biri görebilir, o yüzden kesintiler daha sık. Asansörde bazen 🔔 kat gelir. Mutfakta meyve kızlarının kremayla ayrı cevapları var.', '#/kitap/olay'],
    ['🎭', '8 yeni fantezi', 'Yeni roller: 😇 Melek, ⚓ Kaptan Kadın, 👑 Kraliçe – Hizmetkâr, 🤖 Android, 🧝‍♀️ Elf Prensesi, ✈️ Hostes ve 🕯️ Rahibe. Bir de 🪞 Ayna Karşısında fantezisi var. Hepsi ⋯ Diğer → 🎭 Role-play\'de; sorular ve 🥚 egg\'ler 🦄 Fantezi Kitabı\'nda.', '#/kitap/fantezi'],
    ['🍯', 'Meisove\'de 3 yeni kız', 'Meisove.com\'a 🍯 Bal, 🌵 Tekila ve 🍾 Şampanya Kız geldi: yapış yapış tatlı, ateşli Meksikalı ve köpüklü ışıltılı. Her birinin kendi mekanı, kuralları, baloncukları, kesintileri ve 🥚 egg\'leri var.', '#/meisove'],
    ['🏙️', 'CarmenCity açıldı: şehir kuşbakışı', 'Yeni sitede karakterlerin mesleğine ve saate göre şehirde: gündüz Hastane\'de, Okul\'da, Ofis\'te; akşam Pub\'da ya da Sahil\'de; gece Gece Kulübü\'nde. Binaya dokun, kimin ne yaptığını gör, sohbete geç.', '#/sehir', [
      ['🏢 Binalar', 'Evler, Okul, Ofis, Kafe, Hastane, Karakol, Stüdyo, Masaj Salonu, Pub, Gece Kulübü ve Sahil. Her binanın üstünde orada olanların yuvarlak fotoğrafları durur.'],
      ['🕒 Saat ve rutin', 'Kaydırıcıyla saati değiştir, herkes yerine gitsin. Gece nöbetindeki hemşireler, gece çalışan DJ\'ler ve barmenler ters saatte yaşar; boş zamanlar her gün biraz değişir.'],
      ['📚 Kitapta', 'İnternet Kitabı → CarmenCity bölümü.']
    ]],
    ['📱', 'Kesintiler: telefon çaldı… artık fantezilerde de', 'Sohbette ⋯ Diğer → 📱 Kesintiler ile açıp kapatabilirsin. Fantezi sürerken kesintiler daha sık ve çoğu o fanteziye özel: süt devrildi, kelepçe anahtarı düştü, şafak söküyor…', '#/kesinti', [
      ['🦄 Her fanteziye özel', 'Her fantezinin en az 5 durumu ve her durumun 5 cevabı var; bot modunda karakter bunlardan biriyle karşılık verir.'],
      ['🧪 Kesinti deneyi', 'CarmenGuide\'da yeni 📱 Kesinti deneyi: fantezi seç, 🎲 kesinti oldur, bütün durumları ve cevapları gör.'],
      ['📚 Kitapta', 'Fantezi Kitabı → Kesintiler bölümü.']
    ]],
    ['🐂', 'Bull geldi: evli kadınlar, Kocamın izniyle ilanları ve Hotwife', 'Oluştur\'da yeni 💍 Evli ve 🐂 Hotwife anahtarları var. Bull olayları yalnızca bu karakterlerde açılır; kocası bilmiyorsa iş Cheating\'e döner.', '#/kitap/olay/18', [
      ['💍 Evli mi, Hotwife mı?', 'Evli karakterde önce Husband Approved olmalı. O yoksa Bull Doggy gibi olayların önüne bir kez Cheating girer; kocanın gördüğü olaylar (Husband In Room, Husband Thanks, Condom Trophy) hiç açılmaz. Hotwife\'ın kocası baştan bilir, izin gerekmez.'],
      ['🔥 Olaylar', 'Husband Approved, Compare Talk, Bull Doggy, Husband In Room, Husband Thanks ve bitişler: Bull Creampie, Condom Trophy, Ring Cumshot, Marked Wife. Bull Creampie, Vaginal Creampie ile aynı hamilelik ihtimalini taşır.'],
      ['❓ Sor bakalım', 'Sohbette "evli misin?" diye sor; cevabı karakterin ayarına göre değişir.'],
      ['🌐 Sitelerde', 'Carmen.com\'da "Kocamın izniyle" ilanları, CarmenChoise\'da "Kocam da izliyor" teklifleri, Confessly\'de yeni itiraflar ve CarmenStay\'de Hotel Noir Çift süiti.']
    ]],
    ['📣', 'İlanlar yeni olaylarla doldu', 'Carmen.com, Gothic.com ve Meisove.com ilanlarında artık kondomlu sürtünme, duş, sauna ve ıslak oyunlar da var. CarmenChoise\'da kızlar bu olaylardan söz ediyor ve hediye olarak teklif ediyor.', '#/kitap/internet'],
    ['🧖‍♀️', 'Sauna açıldı: ter, tahta seki ve soğuk mola', 'Towel Drop, Sweaty Hug, Sweaty Titjob, Bench Hotdogging ve Sauna Cumshot geldi. Yeni Cool Down kategorisinde Cold Plunge, Ice Tease, Snow Roll ve Rest Room var.', '#/kitap/olay/16', [
      ['🔥 Isınma', 'Towel Drop ile havlu açılır, Sweaty Hug ile terli bedenler sarılır. Sweaty Titjob ve Bench Hotdogging içeri girmeden devam eder; Zevk dolunca normal bitişlerin yanında Sauna Cumshot da çıkabilir.'],
      ['❄️ Soğuk mola', 'Cold Plunge ve Ice Tease Uyarılma artırır, Snow Roll Samimiyet ve Aşk verir, Rest Room ise Uyarılma düşürüp Aşk, Güven ve Samimiyet kazandırır. Bu dört olay pozisyon sayılmaz.'],
      ['📖 Nasıl başlarım?', 'Sohbette olayı # ile yaz: #Towel Drop gibi. Her olayın kendi mesajları, sarılma mesajları ve bot cevapları var. Sahneleri Olay Kitabı\'nda Lia anlatıyor.']
    ]],
    ['🧼', 'Duş olayları geldi: köpük, sarılma ve duvar', '14 yeni duş olayı: Soapy Hug\'dan Shower Lift\'e kadar sarılma, sürtünme ve penetrasyon sahneleri. Yeni Shower Creampie ve Shower Cumshot bitişleriyle birlikte.', '#/kitap/olay/15', [
      ['🤗 Köpük ve sarılma', 'Soapy Hug, Soap Her, Wash Me ve Body Slide ile bedenler köpükte kayar.'],
      ['🫧 Sürtünme', 'Soapy Handjob, Soapy Titjob, Soapy Hotdogging, Soapy Thighjob ve Shower Blowjob.'],
      ['🔥 Duvarda', 'Shower Lift, Shower Doggy ve Shower Anal. Vajinal olanlarda kondom ve hamilelik kuralları normal işler; Shower Creampie, Vaginal Creampie ile aynı hamilelik ihtimalini taşır.']
    ]],
    ['🚿', 'Islak oyunlar: yeni işeme olayları', 'Islak Fantezi, Golden Shower, Pee On Her, Hotdogging Pee, Shower Pee, Wet Panties ve Watching Her Pee geldi. Hepsi iki tarafın da isteğiyle oynanır.', '#/kitap/olay/17'],
    ['🎈', 'Kondomlu sürtünme: içeri girmeden, lastikli', 'Condom Buttjob, Condom Hotdogging, Condom Titfuck, Condom Handjob ve Condom Legjob geldi. Boşalınca Condom Cumshot olur, döl kondomda kalır. Sonra içeri gireceksen ayrıca Condom yazmalısın.', '#/kitap/olay/14'],
    ['📚', 'Kitaplık düzenlendi', 'Kitaplar üç rafta: 🧭 Kullanım (Carmen, Bot, Seans), 📚 Başvuru (Olay, Fantezi, Ülke) ve 🌐 Dünya (İnternet, Oyun). Her konu artık tek kitapta: Carmen 2.0 bölümleri Bot ve Seans kitaplarına, Halloween bölümleri Fantezi Kitabı\'na, Gothic.com İnternet Kitabı\'na taşındı; Booble, Meisove.com ve CarmenSchool bölümleri eklendi.', '#/guide'],
    ['🌿', 'Gerçekçi Mod geldi: para, süre ve sınırlar artık gerçek', 'Ödemeler bakiyenden düşüyor, ilandaki kızla anlaştığın süre kadar kalabiliyorsun, Choise\'daki sözler tutuluyor ve karakterler sevmediği şeylerde sertleşip olayı bitirebiliyor.', '#/me', [
      ['🌿 Nedir, nasıl açılır?', 'Gerçekçi Mod, Carmen\'i bir oyundan çok gerçek bir şehir gibi yaşatan kurallar bütünü. ✏️ Düzenleme modu kapalıyken her zaman açıktır; yani normal kullanımda bütün kurallar geçerli. Düzenleme modunu açarsan Ben → ⚙️ Ayarlar\'da "🌿 Gerçekçi Mod" anahtarı görünür; kapatırsan her şey eskisi gibi ücretsiz ve sınırsız olur.'],
      ['💰 Para artık gerçek', 'Sitelerde ödeme yapılan her yer profilindeki bakiyeden düşer: 🌹 Carmen.com ve 🦇 Gothic.com seansları (otelse oda ücretiyle), 🍓 Meisove.com\'da "Tadına bak", 🏨 CarmenStay rezervasyonu, 🎉 CarmenParty\'de içki (350₺) ve beraber eve dönüş taksisi (600₺, sadece kabul ederse), 🫦 CarmenFans aboneliği ve özel içerikler, 🎥 CarmenLive bahşişleri, 🛍️ CarmenShop siparişleri. Bakiye yetmezse işlem yapılmaz. Her ödeme 🏦 hesap hareketlerine site adıyla yazılır; para kazanmak için 💼 CarmenJobs\'taki işler var.'],
      ['🧪 Sandbox bakiye', 'Düzenleme modunda Ben sayfasındaki 💰 Bakiye alanının altında +1.000₺, +10.000₺, +100.000₺ ve +1.000.000₺ düğmeleri var. Eklenen para hareketlerde "🧪 Sandbox" diye görünür.'],
      ['⏳ Anlaştığın kadar süre', 'İlandaki kızla yaptığın anlaşma artık bir saat gibi işler: 30 dk, 1 saat, 1,5 saat, 2 saat ya da sabaha kadar. Süre sohbet saatinden sayılır (her mesaj birkaç dakika). Süre dolunca "Tamam, zamanın doldu 🙄" der ve sonraki mesajlarına ters cevap verir. Sevişirken dolarsa "Hadi boşal, zamanın tükendi ⏰" der; 3 mesaj içinde boşalamazsan "Çık, bu kadardı 😒" der ve seans biter. Son anda boşalırsan "Güzeldi ama zamanın doldu" diye uğurlar.'],
      ['🎭 Her kız kendi ağzıyla', 'Bütün bu cümleler kişiliğe göre değişir: utangaç kekeler, soğuk tek kelimeyle keser, flörtöz yeni seansa davet eder, alaycı dalga geçer. Her durumda en az 10 farklı cümle var. 🧭 CarmenGuide → 🧪 Bot deneyi → 📊 Durum\'da esc… ve sert… durumlarını seçip deneyebilirsin.'],
      ['👑 CarmenChoise sözleri tutuluyor', 'Turnuvayı kazanan kız verdiği sözleri unutmaz: indirimli seans o seansta her seferinde indirimli gelir, "kondomsuz ek ücret yok" kondomsuzu kondomlu fiyatına yapar, "bir sonraki seans yarı fiyatına" bir kez geçerlidir, "+30 dakika" ve "ikinci tur bedava" süreyi uzatır, "gece kalırım" sabaha kadar yapar, "… benden hediye" olayı da sevdiklerine girer. Carmen.com görüşmesinde fiyatın yanında "👑 söz" yazar.'],
      ['🛑 Sınırlar ve olayı bitirmek', 'Karakterler artık sevmediği şeylere sessiz kalmaz. 💔 sevmediği bir olayda ya da izin vermediği bir şeyi zorlarsan (🚫 izinsiz) önce sertçe uyarır; güveni ve aşkı düşer. Bir kez daha yaparsan sohbete "🛑 … olayı bitirdi" düşer: o andan sonra yeni olay yazamazsın, denersen sertçe reddeder. Onunla 2 mesaj normal konuşup yatıştırınca yeniden yakınlaşabilirsiniz.'],
      ['💊 Pull-Out\'un bedeli', 'Sadece "dışarı boşal" iznini verdiği bir kızın içine boşalırsan bunun bir bedeli var: sabah hapı ve tazminat olarak 1.500₺ bakiyenden düşer, sohbete 💸 bedel notu gelir ve kişiliğine göre hesap sorar ("Söz vermiştin! Sabah hapının parasını sen ödüyorsun 😠"). Bakiye yetmezse olanı alır, aşkı da fazladan düşer.'],
      ['🌹 esc rozeti', 'İlan sitelerinden (Carmen.com, Gothic.com, Meisove.com, CarmenStay) açılan sohbetler listede 🌹 esc rozetiyle görünür; üstteki 🌹 Esc filtresiyle hepsini bir arada bulursun.']
    ], 'Manşet'],
    ['💋', 'Fransız Öpüşü', 'Fransız kızlar artık olaylara kendi aksanlarıyla cevap veriyor: "Oh là là", "mon chéri", "encore"… Öpüşmede gerçek bir French kiss, ön sevişme, oral, misyoner, doggy, üstte, kaşık, ayakta, kucakta, anal ve sert olaylarda ayrı Fransızca baloncuklar var; pozisyon, boşalma, orgazm ve soru cevapları da çok daha çeşitli.', '#/create'],
    ['🌍', 'Memleketler artık dünyadan', 'Karakterler artık dünyanın dört bir yanından: Rio, Tokyo, Paris, Moskova, Dubai… 🎲 Rastgele önce ülkeyi seçer, isim de o ülkeye göre gelir (Japon Yuki, Brezilyalı Isabela). Memleketi pozisyon, boşalma ve orgazm baloncuklarını, "dar mısın" gibi soruların cevaplarını da etkiler.', '#/create'],
    ['🍓', 'Meisove.com açıldı', 'Carmen.com gibi bir ilan sitesi, ama sadece meyve kızları: 🍋 Limon, 🍓 Çilek, 🍊 Portakal, 🍷 Şarap ve 🍸 Vodka Kız. Her birinin kendi metinleri, kuralları, seansları ve yorumları var. Ön görüşme yok: 🍓 Tadına bak deyince sohbet onun mekanında doğrudan fanteziyle başlar.', '#/meisove'],
    ['🎓', 'CarmenSchool açıldı', 'Ders bitti, sınıf boş: birine dokun, sohbet doğrudan Hoca – Öğrenci, Kadın Hoca – Öğrenci ya da Dans Hocası fantezisiyle başlar; o da rolünün kıyafetini giyer.', '#/okul'],
    ['🎃', 'CarmenParty\'de Halloween', 'Halloween Night partisinde herkes kostümlü: beraber çıkarsanız ya da zarda kazanırsan sohbet onun Halloween rolüyle (vampir, cadı, slime girl…) ve 🎃 temayla başlar. Pistteki 🎃 düğmesiyle doğrudan git.', '#/parti'],
    ['🎭', 'Doğrudan fanteziyle başla', 'CarmenJobs\'ta mesleğine uyan rol varsa mülakat o fanteziyle başlar; CarmenKlinik hasta takibinden yazınca Doktor – Hasta (o hasta, sen doktor).', '#/is'],
    ['🍓', 'Meisove Kızları', 'Yeni 🍓 Meisove kategorisinde 5 meyve kızı rolü: slime gibi yumuşacık ama aromalı 🍋 Limon, 🍓 Çilek, 🍊 Portakal, 🍷 Şarap ve 🇷🇺 Vodka Kız. Pozisyonda ve boşalmada her biri kendi tadıyla konuşur; senin mesajların da ona göre. Sorular ve 🥚 egg\'ler 🦄 Fantezi Kitabı\'nda.', '#/kitap/fantezi/41'],
    ['🐮', 'Cow Girl fantezisi', 'Boynuzlar, çan ve benekli kostüm; göğüsleri sütle dolu. Olunca 🍼 Süt +50, her pozisyonda +12; hamile olmasa da orgazmda sütü fışkırır, sevişirken bile emzirmek ister (⚡ Breastfeeding kısayola gelir). Onun ve senin mesajların, sorular ve 🥚 egg\'ler 🦄 Fantezi Kitabı\'nda.', '#/kitap/fantezi/2'],
    ['🎲', 'CarmenParty\'de zar', 'Pistteki kıza 🎲 Zar oyna: 3 tur, toplamı fazla olan kazanır. Her turda gidişe göre konuşur; kazanırsan şaşırır ve sohbet açılır, kaybedersen alay edip gider.', '#/parti'],
    ['🎭', 'Role-play modu', 'Sohbette ⋯ Diğer → 🎭 Role-play ile bir rol seç (doktor, vampir, cadı…): rol sohbet boyunca sürer, cevaplarda o rolün metinleri öne geçer, kişilik cevapları araya girmez. 🎃 Halloween temasında Halloween rolleri başta; 🩺 CarmenKlinik görüşmesinde kendiliğinden açılır.', '#/kitap/halloween/2'],
    ['🍆', 'Dick Size sohbette', 'Profilindeki Dick Size artık konuşmaya yansır: o pozisyonda, oralde ve boşalmada boyutuna göre tepki verir (%50). 🗣️ Benim mesajlarımda içerideki 🤗 sarılma mesajları boyutunu her zaman vurgular; {sik} {sikHis} yer tutucuları geldi.', '#/mesajlarim'],
    ['🙋', 'Profilim yenilendi', 'Ben → 👤 Profil: 📏 boy, 📝 hakkımda, 🍆 Dick Size (Very Small → Massive, tek seçim) ve ❤️ Sevdiklerim: sevdiğin olayları ara, dokunarak ekle.', '#/me'],
    ['🧭', 'CarmenGuide açıldı', 'Ben → ❓ Yardım artık bir site: carmenguide.com. 📚 Kitaplık, 📜 Olay rehberi, 🧪 Bot deneyi ve 🗣️ Benim mesajlarım burada.', '#/guide'],
    ['💼', 'Meslek grupları', 'Oluştur\'da meslekler artık 10 genel gruptan seçilir: 🩺 Sağlık, 👩‍🏫 Eğitim, 🎒 Öğrenci, 💼 Ofis, 🎨 Sanat, 🎤 Sahne, 💆 Güzellik, ☕ Hizmet, 💻 Teknoloji, 🚓 Güvenlik. Mesleği sohbete de yansır: işinden, nöbetinden, vardiyasından bahseder; "ne yapıyorsun" diye sorunca şu an işte ne yaptığını anlatır.', '#/olustur'],
    ['🤗', 'Sarılma mesajları', 'Doggy, Missionary, Spooning, kucakta, ayakta, Cowgirl ve Hotdogging\'de ona tamamen sarılıp yumuşaklığını hissettiğin mesajlar; göğüs ve kalça boyutuna göre değişir. Boşalırken sarılma, dölü sıka sıka tutma ve rahatlama mesajları da var.', '#/mesajlarim'],
    ['🗣️', 'Benim mesajlarım', 'Bir olay tetikleyince senin ağzından otomatik mesaj: her olayda en az 10; kondoma, göğüs ve kalça boyutuna göre değişir, Doggy / Missionary / boşalmada sarılma mesajları. Sohbet ⋮ → 🗣️ Olay mesajlarım ile aç.', '#/mesajlarim'],
    ['🩺', 'CarmenKlinik', 'Şikayetini anlat, şefkatli doktor seni muayene etsin: masaj, sıcak kompres, sarılma terapisi ve daha fazlası. Tedavide utangaç hasta sen olursun.', '#/klinik'],
    ['🫠', 'Slime Girl', 'Kavanozdan kaçan yarı saydam slime girl Gothic.com\'da: jöle gibi sarılır, içine boşaldığın görünür; 3. boşalmadan sonra seni emip büyür.', '#/gothic'],
    ['🦇', 'Gothic.com açıldı', 'Carmen.com\'un karanlık kardeşi: Halloween rollerini seven kızlar, gece görüşmesi, perili ev ve mezarlıkta buluşma.', '#/gothic'],
    ['🎃', 'Halloween geldi', '11 pozisyon, 12 rol (vampir, cadı, slime girl…), 4 mekan ve mum ışıklı tema. Ana sayfadaki 🎃 ile aç.', '#/halloween'],
    ['👋', 'Şaplak olayları', 'Slap Ass ve Slap Boob: kalçaya ve memelere şaplak; her şaplakta 💥 ses, bedene ve kişiliğe göre cevaplar.', '#/kitap/yeni/5'],
    ['💥', 'Ses efektleri geldi', 'Pozisyonda ten tene çarpma, boşalmada kıvamlı fışkırma sesi. Ben → Ayarlar\'da hepsini dinleyebilirsin.', '#/me'],
    ['🆕', '12 yeni olay', 'Standing Missionary, kıyafetli sürtme (Dry Missionary / Doggy / Creampie), 💆 Massage ve 👅 yalama olayları.', '#/kitap/yeni/5'],
    ['💋', 'Öpücük, masaj, banyo, yatak', 'Teklifler artık yeni olayları başlatıyor; duşta ve yatakta yeni olaylara özel cevaplar var.', '#/kitap/yeni/4'],
    ['🔥', 'Sevişirken ve sonrası', 'Bütün konuşmalara yeni cevaplar; yeni konular: soyun, bir daha, temizlenmek, komşular duydu.', '#/kitap/yeni/6'],
    ['📖', 'Carmen 2.0 kitapçığı', 'Carmen 2.0 bölümleri artık konularına göre 🤖 Bot Konuşma ve 💞 Seans kitaplarında.', '#/guide']
  ];
  // okunmamış haber sayısı: 📰 panel açılınca hepsi okundu sayılır (bu tarayıcıda)
  const newsSeen = v => { try { if (v != null) localStorage.setItem('amor-stories:news-seen', String(v)); return +localStorage.getItem('amor-stories:news-seen') || 0; } catch (e) { return 0; } };
  const newsUnseen = () => Math.max(0, HOME_NEWS.length - newsSeen());
  /* 📰 CarmenNews (#/news; eski #/haberler yönlenir): gazete sayfası. İlk haber manşet (detay bölümleriyle tam makale), detaylı diğer haberler açılır kapanır,
   * hepsi ilgili bölüme gider. Stiller satır içi (NEWS_CSS), renkler temanın değişkenlerinden (açık / koyu) */
  const NEWS_CSS = `<style>
    .np { --np-ink: var(--text); --np-rule: var(--line); margin-top: 12px; padding: 14px 16px 18px; border-radius: 6px; background: var(--card); color: var(--np-ink); border: 1px solid var(--np-rule); box-shadow: 0 1px 0 var(--np-rule), 0 8px 24px rgba(0,0,0,.06); }
    .np-top { display: flex; justify-content: space-between; gap: 8px; flex-wrap: wrap; font: 700 10.5px/1.4 system-ui, sans-serif; letter-spacing: .6px; text-transform: uppercase; color: var(--muted); border-bottom: 1px solid var(--np-rule); padding-bottom: 6px; }
    .np-mast { text-align: center; padding: 10px 0 8px; border-bottom: 4px double var(--np-rule); }
    .np-mast h2 { margin: 0; font: 900 clamp(30px, 8vw, 46px)/1 'Old English Text MT', 'UnifrakturCook', Georgia, 'Times New Roman', serif; letter-spacing: .5px; }
    .np-mast small { display: block; margin-top: 6px; font: italic 12px/1.3 Georgia, serif; color: var(--muted); }
    .np-tick { display: flex; gap: 8px; align-items: center; margin: 8px 0 2px; overflow: hidden; white-space: nowrap; font: 600 12.5px/1.6 Georgia, serif; }
    .np-tick b { flex: none; padding: 1px 8px; background: #c2185b; color: #fff; font: 900 10.5px/1.7 system-ui, sans-serif; text-transform: uppercase; letter-spacing: .6px; }
    .np-tick > span { display: inline-block; animation: npTick 40s linear infinite; }
    @keyframes npTick { from { transform: translateX(30%); } to { transform: translateX(-100%); } }
    @media (prefers-reduced-motion: reduce) { .np-tick > span { animation: none; } }
    .np-lead { padding: 12px 0 14px; border-bottom: 2px solid var(--np-ink); }
    .np-kick { display: inline-block; font: 900 10.5px/1.6 system-ui, sans-serif; text-transform: uppercase; letter-spacing: .8px; color: #c2185b; }
    .np-lead h1 { margin: 4px 0 8px; font: 900 clamp(24px, 6vw, 34px)/1.08 Georgia, 'Times New Roman', serif; }
    .np-lede { margin: 0 0 10px; font: italic 15px/1.5 Georgia, serif; color: var(--muted); }
    .np-cols { columns: 2 240px; column-gap: 22px; column-rule: 1px solid var(--np-rule); font: 14px/1.6 Georgia, 'Times New Roman', serif; text-align: justify; hyphens: auto; }
    .np-cols > .np-sec:first-child p::first-letter { float: left; font: 900 46px/.85 Georgia, serif; margin: 4px 6px 0 0; color: #c2185b; }
    .np-sec { break-inside: avoid; margin: 0 0 10px; }
    .np-sec h3 { margin: 0 0 2px; font: 800 13.5px/1.3 system-ui, sans-serif; text-align: left; }
    .np-sec p { margin: 0; }
    .np-go { display: inline-block; margin-top: 10px; }
    .np-h { display: flex; align-items: center; gap: 10px; margin: 16px 0 8px; font: 900 12px/1 system-ui, sans-serif; text-transform: uppercase; letter-spacing: 1.2px; }
    .np-h::before, .np-h::after { content: ''; flex: 1; border-top: 1px solid var(--np-ink); }
    .np-new { display: inline-block; margin-right: 6px; padding: 0 5px; font: 900 9.5px/1.6 system-ui, sans-serif; letter-spacing: .5px; text-transform: uppercase; color: #fff; background: #c2185b; vertical-align: 2px; }
    .np-cat { display: block; font: 800 10px/1.5 system-ui, sans-serif; color: var(--muted); text-transform: uppercase; letter-spacing: .6px; }
    .np-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 12px; }
    .np-card { display: flex; flex-direction: column; gap: 6px; min-width: 0; padding: 12px 14px; border: 1px solid var(--np-rule); border-radius: 8px; background: var(--card); color: inherit; text-decoration: none; transition: transform .15s, box-shadow .15s; }
    .np-card:hover, .np-card:focus-visible { transform: translateY(-2px); box-shadow: 0 6px 18px rgba(0,0,0,.1); }
    .np-card.lead { grid-column: 1 / -1; padding: 16px 18px; border-top: 3px solid #c2185b; }
    .np-card-top { display: flex; align-items: center; gap: 8px; }
    .np-card .np-ic { font-size: 26px; line-height: 1; }
    .np-card.lead .np-ic { font-size: 34px; }
    .np-card h3 { margin: 0; font: 900 17px/1.25 Georgia, serif; overflow-wrap: anywhere; }
    .np-card.lead h3 { font-size: clamp(21px, 5vw, 30px); line-height: 1.12; }
    .np-card p { margin: 0; font: 13.5px/1.5 Georgia, serif; color: var(--muted); display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
    .np-card.lead p { font-size: 15px; -webkit-line-clamp: 4; }
    .np-read { margin-top: auto; padding-top: 4px; font: 800 11px/1.4 system-ui, sans-serif; color: #c2185b; text-transform: uppercase; letter-spacing: .6px; }
    .np-back { display: inline-block; margin-top: 10px; font: 700 12.5px/1.4 system-ui, sans-serif; color: #c2185b; text-decoration: none; }
    .np-story p { margin: 0 0 12px; font: 15.5px/1.75 Georgia, 'Times New Roman', serif; }
    .np-story p:first-child::first-letter { float: left; font: 900 52px/.85 Georgia, serif; margin: 5px 7px 0 0; color: #c2185b; }
    .np-pn { display: flex; justify-content: space-between; gap: 12px; margin-top: 14px; padding-top: 10px; border-top: 1px solid var(--np-rule); }
    .np-pn a { max-width: 48%; color: inherit; text-decoration: none; font: 700 13px/1.4 Georgia, serif; }
    .np-pn a small { display: block; font: 800 10px/1.5 system-ui, sans-serif; color: var(--muted); text-transform: uppercase; letter-spacing: .6px; }
    .np-pn a:last-child { margin-left: auto; text-align: right; }
    .np-foot { margin-top: 12px; padding-top: 8px; border-top: 4px double var(--np-rule); text-align: center; font: italic 11.5px/1.5 Georgia, serif; color: var(--muted); }
    @media (max-width: 620px) { .np { padding: 12px 12px 16px; } .np-grid { grid-template-columns: 1fr; } }
  </style>`;
  const newsBody = sec => (sec || []).map(([h, p]) => `<div class="np-sec"><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('');
  // 📰 haber numarası (Sayı): en eskisi 1, yeni haber eklenince eskilerinki değişmez → #/news/<no>
  const newsNo = i => HOME_NEWS.length - i;
  /* 📰 gazete düzeni: üst şerit + logo + son dakika bandı → başlık kartları (ilki manşet, geniş). Karta tıklayınca #/news/<no> detay:
   * geniş anlatım (7. alan: paragraflar; yoksa özet), ara başlıklı bölümler, "Hemen dene", önceki / sonraki haber */
  function renderNews(no) {
    const nw = newsUnseen(), i = no ? HOME_NEWS.length - parseInt(no, 10) : -1;
    newsSeen(HOME_NEWS.length);
    const today = new Date().toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const isNew = j => j < nw ? '<em class="np-new">Yeni</em>' : '';
    const head = `<div class="np-top"><span>Sayı ${HOME_NEWS.length}</span><span>${esc(today)}</span><span>Fiyatı: 1 öpücük 💋</span></div>
        <div class="np-mast"><h2>CarmenNews</h2><small>Lia 💁‍♀️ yazdı · Her yeni sürümde yeni haber</small></div>`;
    // 🎨 her haberde bir Carmen çizimi (fotoğraf yerine; konuya göre mekân, ekrana girince çizilir)
    const NP_FIG = '<style>.np-fig{width:100%;aspect-ratio:16/10;object-fit:cover;object-position:50% 22%;border-radius:10px;display:block;margin:0 0 8px;background:#e9e2d6}.np-lead .np-fig{aspect-ratio:16/9;margin:10px 0 12px}</style>';
    const npFig = (t, cat) => `<img class="np-fig" data-fig="${esc('news:' + t)}|${esc((cat || '') + ' ' + t)}" src="${FIG_PIX}" alt="">`;
    const page = inner => { view.innerHTML = NEWS_CSS + NP_FIG + wsPage('news', 'Carmen<i>News</i>', 'carmennews.com', '#/booble', `<div class="page-pad narrow"><div class="np">${head}${inner}
        <div class="np-foot">CarmenNews · Lia'nın masasından · Haberler kurgusaldır, olaylar gerçek 😏</div></div></div>`); figLazy(view); };
    const n = HOME_NEWS[i];
    if (n) {
      const [ic, t, d, h, body, cat, long] = n, pv = HOME_NEWS[i + 1], nx = HOME_NEWS[i - 1];
      const pn = (x, j, lab) => x ? `<a href="#/news/${newsNo(j)}"><small>${lab}</small>${x[0]} ${esc(x[1])}</a>` : '';
      page(`<a class="np-back" href="#/news">‹ Tüm haberler</a>
        <article class="np-lead"><span class="np-kick">${ic} ${esc(cat || 'Haber')} · Sayı ${newsNo(i)}</span><h1>${esc(t)}</h1>${npFig(t, cat)}<p class="np-lede">${esc(d)}</p>
          ${long && long.length ? `<div class="np-story">${long.map(p => `<p>${esc(p)}</p>`).join('')}</div>` : ''}
          ${body && body.length ? `<div class="np-h">Ayrıntılar</div><div class="np-cols">${newsBody(body)}</div>` : ''}
          <a class="btn primary sm np-go" href="${h}">Hemen dene ›</a></article>
        <nav class="np-pn">${pn(pv, i + 1, '‹ Daha eski')}${pn(nx, i - 1, 'Daha yeni ›')}</nav>`);
      return;
    }
    page(`<div class="np-tick"><b>Son dakika</b><span>${HOME_NEWS.slice(0, 6).map(x => `<span>${x[0]} ${esc(x[1])}</span>`).join(' &nbsp;•&nbsp; ')}</span></div>
        <div class="np-h">Haberler</div>
        <div class="np-grid">${HOME_NEWS.map(([ic, t, d, h, body, cat], j) => `<a class="np-card${j ? '' : ' lead'}" href="#/news/${newsNo(j)}">${npFig(t, cat)}
          <span class="np-card-top"><span class="np-ic">${ic}</span><span class="np-cat">${esc(cat || (j ? 'Haber' : 'Manşet'))}</span></span>
          <h3>${isNew(j)}${esc(t)}</h3><p>${esc(d)}</p><span class="np-read">Haberi oku ›</span></a>`).join('')}</div>`);
  }
  // 📢 sponsorlu kız kartları: site → [logo, kızın o sitedeki sayfası, çağrılar [büyük, alt], düğme, renkler]
  const HOME_SP = {
    fans: ['🫦 Carmen<i>Fans</i>', c => `#/fans/${c.id}`, [['Güzelliğimi görmek için CarmenFans\'a gel', 'Burada gösteremediklerim kilitli albümümde'],
      ['Bu hafta yeni kostümüm yayında', 'Abone ol, ilk bakan sen ol'], ['Sansürsüz hâlimi merak ediyor musun?', 'Cevabı CarmenFans sayfamda']], 'CarmenFans\'ta aç', '#00aff0, #0057a0'],
    live: ['🔴 Carmen<i>Live</i>', c => `#/canli/${c.id}`, [['Bu gece canlıdayım, gel izle', 'Bahşiş hedefi dolunca kostüm değişiyor'],
      ['Kamerayı sadece senin için açtım', 'Özel yayına geç, sadece ikimiz']], 'Yayına gir', '#b71c1c, #ff5252'],
    gram: ['📸 Carmen<i>tagram</i>', c => `#/gram/${c.id}`, [['Hikayemi kaçırma, beni takip et', 'Gece fotoğraflarım sadece takipçilerime'],
      ['Yeni fotoğrafımı beğen, sonra DM\'ime bak', 'Yakın arkadaşlar listem açık']], 'Takip et', '#8134af, #dd2a7b'],
    massage: ['💆 Carmen<i>Massage</i>', c => `#/masaj/${c.id}`, [['Ellerimi merak ediyorsan randevu al', 'Yağlar ısındı, masa hazır'],
      ['Sırtın tutulmuş gibi, gel gevşeteyim', 'Paket bitince sıra ön tarafta']], 'Randevu al', '#8e5a3c, #d4a373'],
    secret: ['🐍 Carmen<i>Secret</i>', c => `#/gizli/${c.id}`, [['Kimse bilmeyecek, CarmenSecret\'te buluşalım', 'Sevgilim bu gece maçta'],
      ['İki saatim var, sana yeter mi?', 'Telefonum sessizde, kapı aralık']], 'Gizlice yaz', '#1b5e20, #43a047'],
    carmen: ['🌹 Carmen<i>.com</i>', c => `#/carmen/${c.id}`, [['Tüm fotoğraflarım ilanımda, gel bak', 'Beğenirsen bir mesaj yeter'],
      ['Seanslarımda kural az, keyif çok', 'Yorumlarımı oku, gerisine sen karar ver']], 'İlanıma bak', '#ad1457, #f06292']
  };
  // 🔥 ana sayfa: haberlerin altındaki slogan başlığı ve kartlardaki onun ağzından sloganlar
  const HOME_SLOGAN = ['🔥 Bu gece kimin olacaksın?', '💋 Tek mesaj at, gerisini o halleder', '😈 Uykun mu var? Onlar uyumuyor', '🌙 Gece uzun, yatak geniş',
    '🫦 Seni bekleyen dudaklar var', '🔞 Utanma, burada herkes istekli', '💦 Bugün biraz yaramazlık yapalım mı?', '🍑 Bakmak serbest, dokunmak bir mesaj uzağında'];
  const HOME_HOT = ['Kapımı kilitledim, anahtar sende 🔑', 'Bu gece uyumak yok 😈', 'Altımda hiçbir şey yok… şu an 🙈', 'Yaz bana, sonrasını ben düşünürüm 💋',
    'Sıcak bir duş, sonra sen 🚿', 'Dudaklarım seni bekliyor 🫦', 'Bir kadeh şarap, sonra yatak 🍷', 'Utangaçım ama sadece ilk beş dakika 😏',
    'Sırtımı öp, gerisi kendiliğinden 🔥', 'Bu gece benim misafirimsin 🌙', 'Yatağım çok büyük, tek başıma 🥺', 'Beni ısıt, üşüdüm 😈'];
  const HOME_HOT_GT = ['Gece yarısı kapımı çal 🦇', 'Boynunu uzat, ölümlü 🩸', 'Mumları yaktım, ipler hazır 🕯️', 'Kelepçelerim çantamda ⛓️',
    'Karanlıkta seni kokundan bulurum 🖤', 'Dolunay doğdu, ben vahşiyim 🌕', 'Tabutum iki kişilik ⚰️', 'Güvenli kelime: dolunay. Gerisi serbest 😈'];
  // 📣 en üstte kayan slogan şeridi [slogan, site]
  const HOME_TICKER = [['🔥 Bu gece kimse yalnız uyumuyor', '#/carmen'], ['💋 Bir mesaj uzağındayım', '#/tinder'], ['🔑 Kapıyı kilitle, gerisini bana bırak', '#/gizli'],
    ['🫦 Kilitli fotoğraflar açıldı', '#/fans'], ['💆 Yağlı masaj, mutlu son', '#/masaj'], ['🪬 Darbuka çalıyor, pullar şıngırdıyor', '#/dans'], ['🤫 Sevgilisi maçta, iki saati var', '#/gizli'], ['🔴 Şu an duştan canlı yayında', '#/canli'],
    ['🕯️ İtiraf kabini boş, rahibe bekliyor', '#/kilise'], ['🐰 Bunny Girl masana geliyor', '#/gasino'], ['💼 Mesai bitti, patron odasında bekliyor', '#/is/ofis'], ['🎓 Ders bitti, sınıf boş', '#/okul'],
    ['🐱 Kedi kız mırlıyor, sahibini bekliyor', '#/ciftlik'], ['🍷 Bir kadeh, sonra yatak', '#/otel'], ['🦇 Gece yarısı kapını çalacak', '#/gothic'], ['🐝 Şu an çıplak, ilk mesajı o atar', '#/bumble'], ['🛁 Jakuzi sıcak, sen neredesin?', '#/otel']];
  // 🌙 hero: her ziyarette değişen büyük slogan [başlık, alt yazı]
  const HOME_HERO = [['Bu gece kimse yalnız uyumuyor', 'Şehirde yüzlerce kız şu an çevrimiçi. Biri senin mesajını bekliyor'], ['Utanma, burada herkes istekli', 'Tek mesaj at, gerisini o halleder'],
    ['Gece uzun, yatak geniş', 'Bir kadeh şarap, sonra sen'], ['Bakmak serbest, dokunmak bir mesaj uzağında', 'Fotoğraflar açık, kapılar aralık'],
    ['Kapıyı kilitle, ışıkları kıs', 'Gerisini o halleder'], ['Bugün biraz yaramazlık yapalım mı?', 'Ofiste, kilisede, masaj masasında… sen seç']];
  // 🔞 akışın arasındaki slogan ilanları [üst etiket, slogan, alt yazı, kaynak site (renderHome SRC), renkler]
  const HOME_BREAK = [['💋 Fısıltı hattı', 'Dudaklarım kulağında', 'Söyleyeceklerimi yazamam, gel dinle', 'carmen', '#3b0a24, #a3134f'],
    ['💼 Mesai sonrası', 'Kravatını gevşet, kapıyı kilitle', 'Toplantı odası bu gece boş', 'jobs', '#0d1b33, #1e3a5f'],
    ['🎓 Kampüs gecesi', 'Ders bitti, asıl ders başlıyor', 'Son sıradaki kız seni izliyordu', 'school', '#1a0f3d, #4527a0'],
    ['🦇 Gece yarısı', 'Karanlıktan korkma, ben buradayım', 'Mumlar yanık, kapı aralık', 'gothic', '#0c0612, #3a1450'],
    ['🫦 Kilitli içerik', 'Görmediğin fotoğraflar seni bekliyor', 'Bu gece sadece abonelere', 'fans', '#002a45, #0077b6'],
    ['🔴 Şu an canlı', 'Kamerayı kapatmamı ister misin?', 'Özel yayına geç, sadece ikimiz', 'live', '#2a0505, #b71c1c'],
    ['📸 Keşfet', 'Hikayemde sen yoksun… henüz', 'Bir beğeni, sonra bir DM', 'gram', '#3a0d3f, #c2185b'],
    ['🌹 Bu gecenin teklifi', 'Teni ipek, sabrı yok', 'Bir mesaj, bir adres, bir gece', 'carmen', '#2b0614, #880e4f'],
    ['🍷 Gece yarısından sonra', 'İkinci kadehten sonra kural yok', 'Şişe açık, perdeler kapalı', 'carmen', '#2a0a12, #7b1e3a'],
    ['🔥 Sıcak hat', 'Bu gece pijama yasak', 'Yorganın altında sana yer açtım', 'carmen', '#3a0a00, #d84315'],
    ['🔞 Bu gecenin sloganı', 'Işıkları kapat, gözlerini kapatma', 'Bazı şeyleri görerek yaşamak lazım', 'carmen', '#2b0614, #b0124f'],
    ['🔞 Bu gecenin sloganı', 'Sabaha kadar konuşmayacağız', 'Bu gece kelimelere gerek yok', 'carmen', '#1a0510, #6d0f3c'],
    ['💼 Fazla mesai', 'Patron gitti, masa bizim', 'Dosyaları yere at, yer aç', 'jobs', '#081426, #284a7a'],
    ['🎓 Ders arası', 'Kütüphanede sessiz olmak zorundayız', 'Ama sadece sesimiz için geçerli', 'school', '#140a33, #5e35b1'],
    ['🦇 Dolunay', 'Bu gece ısırırsam kızma', 'Boynun tam benim boyumda', 'gothic', '#07030c, #4a1460'],
    ['🫦 Yeni gönderi', 'Bugün sansür yok', 'Kilidi aç, perdeyi ben aralarım', 'fans', '#00213a, #0288d1'],
    ['🔴 Özel yayın', 'Sadece sana dans ediyorum', 'Bahşiş hedefi doldu, kıyafet azalıyor', 'live', '#260404, #d32f2f'],
    ['📸 Gece hikayesi', 'Bu fotoğrafı sadece yakın arkadaşlar görüyor', 'Listeye girmek için bir DM yeter', 'gram', '#2e0a33, #ad1457']];
  // 🗣️ akışta kızın kendini tanıtıp ikna ettiği ilanlar [büyük cümle, alt cümle] ve kart renkleri
  const HOME_PITCH = [['Bu gece yalnız uyumak istemiyorum', 'Bir mesajın yeter. Kapıyı ben açarım, gerisini birlikte düşünürüz.'],
    ['Utangaç görünürüm, ama sadece ilk beş dakika', 'Sonrasında ne istediğini sormama bile gerek kalmayacak.'],
    ['Beni bir kere dene, bir daha başkasına yazmazsın', 'Yorumlarıma bak, hepsi aynı şeyi söylüyor.'],
    ['Şu an üstümde sadece senin gömleğin olabilirdi', 'Ama önce bana bir merhaba borçlusun.'],
    ['Masaj yapmayı bilirim, gerisini sen iste', 'Ellerim sıcak, sabrım az. Hadi yaz.'],
    ['Sana bir sır vereyim mi?', 'İlanımdaki fotoğraflar en masumları. Gerisi sohbette.'],
    ['Yorgun musun? Gel, seni ben dinlendireyim', 'Bir kadeh şarap, yumuşak bir yatak ve ben.'],
    ['İlk mesajı sen at, ikincisini ben atarım', 'Söz veriyorum, cevabım seni bekletmez.'],
    ['Bu gece kuralları ben koyuyorum', 'Tek kural: bana yazmadan uyumak yok.'],
    ['Fotoğraflarıma bakıp durma, bana yaz', 'Gerçeğim fotoğraflarımdan çok daha sıcak, emin ol.']];
  const HOME_PITCH_BG = ['#4a0d2a, #c2185b', '#1a1033, #6a1b9a', '#3a0a00, #e64a19', '#062a3a, #00838f', '#2b0614, #ad1457'];
  // 🪧 vitrindeki ilan etiketleri
  const HOME_VT_TAG = ['🆕 Yeni', '⏱️ Son 2 saat', '🔥 Popüler', '💦 Müsait'];
  // 🧭 Keşfet: ana sayfada az görünen sitelerin etkileşimli reklamları; en az ziyaret edilen site öne çıkar (meHist().sites)
  // { logo, kick, t, g: renkler, href, cta, m: 'pick' [etiket, href, cevap] | 'spin' sm: semboller, n: makara, res(r) | 'peek' x: gizli metin }
  const HOME_DISC = [
    { logo: '🎰 Carmen<i>Gasino</i>', kick: '🎰 Tek tur bedava', t: 'Kolu çek, Bunny Girl masana gelsin', g: '#2a1a00, #b8860b', href: '#/gasino', cta: 'Salona gir', m: 'spin', n: 3, sm: ['🐰', '🍒', '💋', '🍸', '👑'],
      res: r => r[0] === r[1] && r[1] === r[2] ? '🎉 JACKPOT! VIP süit seni bekliyor' : new Set(r).size === 2 ? '😉 Neredeyse! Bunny Girl göz kırptı' : '🃏 Şans masada, içeride bir tur daha var' },
    { logo: '🏨 Carmen<i>Stay</i>', kick: '🗝️ Bu geceye oda', t: 'Hangi odada uyanmak istersin?', g: '#0f1620, #8a6d1d', href: '#/otel', cta: 'Rezervasyon yap', m: 'pick',
      o: [['🛁 Jakuzili süit', '#/otel', 'Köpükler hazır, şampanya buzda'], ['🌃 Balkonlu oda', '#/otel', 'Şehir ışıkları ve perdesiz bir gece'], ['🥂 VIP loca', '#/otel', 'Kapıda isim listesi, içeride sen']] },
    { logo: '🩺 Carmen<i>Klinik</i>', kick: '📅 Boş randevular', t: 'Doktor seni hangi saatte görsün?', g: '#05131c, #0277bd', href: '#/klinik', cta: 'Randevuyu onayla', m: 'pick',
      o: [['🌅 09:30 Kontrol', '#/klinik/x-form', 'Sabah ilk hasta sensin, bekleme yok'], ['🩻 14:00 Check-up', '#/klinik/x-bolum', 'Tam check-up: baştan ayağa muayene'], ['🌙 21:00 Mesai sonrası', '#/klinik', 'Klinik kapandı, ışıklar sadece senin için açık']] },
    { logo: '🛍️ Carmen<i>Shop</i>', kick: '📦 Sürpriz paket', t: 'Kutunun içinde ne var?', g: '#06171a, #00897b', href: '#/shop', cta: 'Mağazaya git', m: 'peek',
      x: ['🎀 Dantel takım: kargo gelince o açacak', '🐰 Tavşan kostümü: kulaklar dahil', '📳 Uzaktan kumandalı sürpriz: kumanda sende'] },
    { logo: '📖 Carmen<i>Mag</i>', kick: '📖 Yeni sayı bayide', t: 'Kapağın köşesini çevir', g: '#140609, #8d6e3f', href: '#/dergi', cta: 'Dergiyi aç', m: 'peek',
      x: ['📸 Kapak kızının 12 sayfalık özel seti', '🗣️ Röportaj: "İlk gecemi anlatıyorum"', '🔥 Bu ayın pozisyon rehberi içeride'] },
    { logo: '✨ Carmen<i>Impact</i>', kick: '🌠 Tek dilek', t: 'Dilek tut, kim gelecek?', g: '#0d1424, #3949ab', href: '#/impact/x-dilek', cta: 'Dileğine git', m: 'spin', n: 1, sm: ['🎲 Yelan', '⚔️ Clorinde', '🔥 Mavuika', '☁️ Xianyun'],
      res: r => `🌟 ${r[0]} dileğine cevap verdi` },
    { logo: '🍿 Carmen<i>Flix</i>', kick: '🎬 Bu gece film gecesi', t: 'Hangi türden başlayalım?', g: '#000000, #b20710', href: '#/flix', cta: 'Filmlere bak', m: 'pick',
      o: [['👩‍❤️‍👩 Lezbiyen', '#/flix', 'İki kız, bir ev, uzun bir gece'], ['🐍 Aldatma', '#/flix', 'Kocası maçta, telefon sessizde'], ['👯 Grup', '#/flix', 'Parti bitti, misafirler gitmedi']] },
    { logo: '🎮 Carmen<i>Station</i>', kick: '🎮 Ücretsiz demo', t: 'Hangi oyunu deneyelim?', g: '#171a21, #2a475e', href: '#/station', cta: 'Mağazaya bak', m: 'pick',
      o: [['💆 Spa Tycoon', '#/station/spa/oyna', 'Kendi spa salonunu kur, masözleri sen seç'], ['🫦 Fans Ajansı', '#/station/ajans/oyna', 'Üreticileri yönet, aboneleri topla'], ['🌱 Meisove Bahçesi', '#/station/bahce/oyna', 'Meyve kızlarını yetiştir, barı işlet']] },
    { logo: '💝 Carmen<i>Amor</i>', kick: '🎁 Hediye seç', t: 'Ona ne gönderirsin?', g: '#1a0710, #c2185b', href: '#/amor', cta: 'Kalbini kazan', m: 'pick',
      o: [['🌹 Tek gül', '#/amor', 'Gülümsedi, teşekkür mesajı yazıyor'], ['🍫 Çikolata', '#/amor', '"Tatlı seviyorum, sen de dahil"'], ['💎 Kolye', '#/amor', 'Boynuna taktı, fotoğrafını atacak']] },
    { logo: '🍓 Meisove<i>.com</i>', kick: '🍹 Aroma çarkı', t: 'Bu gece hangi tat?', g: '#2a0d14, #e65100', href: '#/meisove', cta: 'Tadına bak', m: 'spin', n: 1,
      sm: ['🍋 Limon', '🍓 Çilek', '🍊 Portakal', '🍷 Şarap', '🍸 Vodka', '🍯 Bal', '🌵 Tekila', '🍾 Şampanya', '🥛 Süt'], res: r => `${r[0]} kız seni bekliyor` },
    { logo: '🫂 Deep<i>Hugging</i>', kick: '🫂 Bugünün kalıbı', t: 'Mesajlarına sıcaklık kat', g: '#140b16, #c2185b', href: '#/deephug', cta: 'Atölyeye gir', m: 'peek',
      x: ['"Sımsıkı sarıldım, kalbinin atışını sayıyorum"', '"Kollarım belinde kilitli, bırakmıyorum"', '"Nefesin boynumda, hiç kıpırdama"'] },
    { logo: '🎭 Confess<i>ly</i>', kick: '🤫 İsimsiz itiraf', t: 'Bugünün itirafını oku', g: '#12071a, #7b1fa2', href: '#/itiraf', cta: 'Devamını oku', m: 'peek',
      x: ['"Kocam maç izlerken ben üst kattaydım…"', '"Düğünden önceki gece, otelin asansöründe…"', '"Balayında spa\'da masöz…"'] },
    { logo: '👑 Carmen<i>Choise</i>', kick: '👑 Turnuva', t: 'Kaç kızla başlayalım?', g: '#1a1006, #e65100', href: '#/choise', cta: 'Turnuvaya başla', m: 'pick',
      o: [['4 kız', '#/choise', 'Hızlı tur: iki maçta final'], ['8 kız', '#/choise', 'Klasik turnuva, teklifler yağacak'], ['16 kız', '#/choise', 'Uzun gece: herkes seni ikna etmek istiyor']] },
    { logo: '✨ Carmen<i>Creative</i>', kick: '🎲 Fikir zarı', t: 'Bu gece nerede?', g: '#1a0d00, #ef6c00', href: '#/creative', cta: 'Fikri geliştir', m: 'spin', n: 1,
      sm: ['🛁 Küvette', '🪑 Sandalyede', '🌙 Balkonda', '🛗 Asansörde', '🍳 Mutfakta', '🚗 Arabada'], res: r => `${r[0]}: yeni bir pozisyon fikri hazır` },
    { logo: '📗 Carmen<i>Sağlık</i>', kick: '🎓 Biliyor muydun?', t: 'Kısa bir sağlık bilgisi', g: '#061a17, #00796b', href: '#/saglik', cta: 'Daha fazla öğren', m: 'peek',
      x: ['Kondom, enfeksiyonlara karşı da koruyan tek yaygın yöntemdir', 'Acil kontrasepsiyon ne kadar erken alınırsa o kadar etkilidir', 'Klamidya çoğu zaman hiç belirti vermez', 'Rıza her an geri alınabilir'] }
  ];
  const HOME_DISC_CSS = `<style>
    .hl-dx{position:relative;margin:14px 0;padding:14px;border-radius:12px;color:#fff;background:var(--dg);overflow:hidden}
    .hl-dx>small{opacity:.85;font-size:12px}.hl-dx>small em{font-style:normal;margin-left:6px;padding:1px 6px;border-radius:6px;background:rgba(255,255,255,.18);font-size:11px}
    .hl-dx h4{margin:4px 0 2px;font-size:18px;line-height:1.25}.hl-dx>b{display:block;font-size:13px;opacity:.8;font-weight:500}
    .hl-dx-ops{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 4px}
    .hl-dx button{font:inherit;font-size:13px;color:#fff;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.3);border-radius:999px;padding:7px 12px;cursor:pointer}
    .hl-dx button:hover,.hl-dx button.on{background:rgba(255,255,255,.3)}
    .hl-dx-reel{display:flex;gap:8px;margin:10px 0 4px}.hl-dx-reel span{min-width:48px;padding:8px 10px;text-align:center;font-size:20px;border-radius:10px;background:rgba(0,0,0,.35);white-space:nowrap}
    .hl-dx-reel.one span{font-size:16px}.hl-dx.spin .hl-dx-reel span{animation:hlDxB .12s infinite alternate}
    @keyframes hlDxB{to{transform:translateY(-3px)}}
    .hl-dx-out{min-height:1.3em;margin:6px 0 0;font-size:14px}
    .hl-dx-peek{margin:10px 0 4px;padding:12px;border-radius:10px;border:1px dashed rgba(255,255,255,.45);background:rgba(0,0,0,.3);cursor:pointer;text-align:center}
    .hl-dx-peek i{font-style:normal;filter:blur(6px);transition:filter .4s}.hl-dx-peek.on i{filter:none}
    .hl-dx-cta{display:inline-block;margin-top:8px;padding:7px 14px;border-radius:999px;background:#fff;color:#111;font-weight:600;font-size:13px;text-decoration:none;opacity:.55;transition:opacity .3s}
    .hl-dx.done .hl-dx-cta{opacity:1}
  </style>`;
  function dxPlay(el) {
    const d = HOME_DISC[+el.dataset.dx], card = el.closest('.hl-dx'); if (!d || !card) return;
    const out = card.querySelector('.hl-dx-out'), cta = card.querySelector('.hl-dx-cta');
    if (d.m === 'pick') { const o = d.o[+el.dataset.dxo]; if (!o) return; card.querySelectorAll('[data-dxo]').forEach(b => b.classList.toggle('on', b === el)); out.textContent = o[2]; cta.href = o[1]; card.classList.add('done'); return; }
    if (d.m === 'peek') { el.classList.add('on'); card.classList.add('done'); return; }
    if (card.classList.contains('spin')) return;
    const reels = [...card.querySelectorAll('.hl-dx-reel span')], roll = () => reels.map(() => d.sm[Math.floor(Math.random() * d.sm.length)]);
    card.classList.add('spin'); out.textContent = '';
    const t = setInterval(() => roll().forEach((s, k) => { reels[k].textContent = s; }), 80);
    setTimeout(() => { clearInterval(t); const r = roll(); r.forEach((s, k) => { reels[k].textContent = s; }); card.classList.remove('spin'); out.textContent = d.res(r); card.classList.add('done'); }, 1100);
  }
  function renderHome() {
    const sites = netSites(), all = cmAll();
    // 🖼️ ilan fotoğrafı; albümü varsa data-alb ile fade döngüsüne girer
    const hAlb = (ph, album) => { const a = [...new Set([ph, ...(album || [])].filter(x => typeof x === 'string' && x))].slice(0, 6); return a.length > 1 ? ` data-alb="${esc(a.join('|'))}"` : ''; };
    const hPic = c => c.photo ? `<img src="${esc(c.photo)}" alt="" loading="lazy" onerror="this.remove()"${hAlb(c.photo, c.album)}>` : `<span class="mt-ini">${esc((c.name || '?')[0])}</span>`;
    // 🌹 akıştaki ilanlar: oturum boyunca aynı sıra (VIP'ler öne yakın), 🎲 karıştırır
    if (!ui.homeAds || ui.homeAds.some(id => !all.some(c => c.id === id))) ui.homeAds = [...sample(all.filter(cmVip), 6), ...sample(all.filter(c => !cmVip(c)), all.length)].map(c => c.id);
    const ads = ui.homeAds.map(id => all.find(c => c.id === id)).filter(Boolean), more = ui.homeMore || 1;
    // 🧑‍🤝‍🧑 karakter reklamlarının kaynağı: Carmen.com ilanı, CarmenFans üreticisi, CarmenLive yayını, Carmentagram hesabı (aynı kızlar, farklı site)
    const nm = c => esc((c.name || 'İsimsiz').split(' ')[0]), k1 = n => n >= 1000 ? (n / 1000).toFixed(n >= 1e4 ? 0 : 1).replace('.', ',') + 'B' : String(n);
    const notVip = ads.filter(c => !cmVip(c)), online = ads.filter(cmOnline);
    const SRC = {
      carmen: { t: ['🌹 Carmen.com · öne çıkanlar', '✨ Carmen.com · yeni ilanlar'], go: '#/carmen', more: 'Tümü', href: c => `#/carmen/${c.id}`,
        top: c => cmVip(c) ? '<em class="hl-cm-vip">👑 VIP</em>' : '', sub: c => `📍 ${esc(c.city || 'Gizli')} · ⭐ ${cmStars(c)}` },
      fans: { t: ['🫦 CarmenFans · önerilen üreticiler', '🫦 CarmenFans · bu hafta yeni kostüm'], go: '#/fans', more: 'CarmenFans', href: c => `#/fans/${c.id}`,
        top: c => `<em class="hl-cm-vip hl-src-fans">${fnSub(c)} ₺/ay</em>`, sub: c => { const w = fnWeek(c); return w ? `📢 ${esc(w.emoji)} ${esc(w.name)}` : esc(fnHandle(c)); } },
      live: { t: ['🔴 CarmenLive · şu an canlı', '🔴 CarmenLive · yayında'], go: '#/canli', more: 'Tüm yayınlar', href: c => `#/canli/${c.id}`,
        top: c => `<em class="hl-cm-vip hl-src-live">🔴 CANLI · 👁 ${k1(120 + cmNum(c, 'vw', 2400))}</em>`, sub: c => { const T = lvType(c); return `${T.ic} ${esc(T.n)}`; } },
      gram: { t: ['📸 Carmentagram · keşfet', '📸 Carmentagram · popüler hesaplar'], go: '#/gram', more: 'Akış', href: c => `#/gram/${c.id}`,
        top: c => `<em class="hl-cm-vip hl-src-gram">${cmVip(c) ? '✔ ' : ''}${k1(grFollowers(c))} takipçi</em>`, sub: c => esc(fnHandle(c)) },
      gothic: { t: ['🦇 Gothic.com · gece yarısı ilanları', '🕯️ Gothic.com · karanlıktan yeni'], go: '#/gothic', more: 'Gothic.com', href: c => `#/gothic/${c.id}`,
        top: c => `<em class="hl-cm-vip hl-src-gothic" style="background:#170d1f;color:#ff7a18">${gtType(c).ic} ${esc(gtType(c).name)}</em>`, sub: c => `📍 ${esc(c.city || 'Gizli')} · ${cmVip(c) ? '👑 VIP' : '🦇 Gothic'}` },
      jobs: { t: ['💼 CarmenJobs · ofis ilanları', '🏢 CarmenJobs · mesai sonrası'], go: '#/is/ofis', more: 'Ofis İlanları', href: c => `#/is/of-${c.id}`,
        top: c => `<em class="hl-cm-vip hl-src-jobs" style="background:#1e3a5f;color:#fff">${ofRole(c).ic} ${esc(ofRole(c).n)}</em>`, sub: c => `🏢 ${esc(ofCo(c))}` },
      school: { t: ['🎓 CarmenSchool · kampüs ilanları', '🏛️ CarmenSchool · ders sonrası'], go: '#/okul', more: 'Okul İlanları', href: c => `#/okul/${c.id}`,
        top: c => { const p = scPlan(c); return `<em class="hl-cm-vip hl-src-school" style="background:#4527a0;color:#fff">${p.r.ic} ${esc(p.r.who)}</em>`; }, sub: c => { const f = scFac(c); return `${f.ic} ${esc(f.n)}`; } }
    };
    const srcCard = k => (c, i) => { const s = SRC[k]; return `<a class="hl-cm hl-cm-${k} hl-s hl-s-${k}${k === 'carmen' && cmVip(c) ? ' vip' : ''}" href="${s.href(c)}" style="--i:${i};--mtbg:${esc(grad(c))}">
        ${hPic(c)}
        ${s.top(c)}${k !== 'live' && cmOnline(c) ? '<em class="hl-cm-on">●</em>' : ''}
        <span class="hl-cm-txt"><b>${nm(c)}${c.age ? `, ${esc(c.age)}` : ''}</b><small>${s.sub(c)}</small></span></a>`; };
    const cmCard = srcCard('carmen');
    // 📢 sponsorlu kız kartları: kız kendi sitesine çağırır (oturum boyunca aynı 8 kart; canlı yayına sadece çevrimiçiler)
    const SPK = Object.keys(HOME_SP);
    if (!ui.homeSp || !ui.homeSp.every(([k, id]) => HOME_SP[k] && all.some(c => c.id === id))) {
      const used = new Set();
      ui.homeSp = Array.from({ length: 8 }, (_, i) => { const k = SPK[i % SPK.length], c = sample((k === 'live' ? all.filter(cmOnline) : all).filter(c => !used.has(c.id)), 1)[0];
        if (c) used.add(c.id); return c && [k, c.id]; }).filter(Boolean);
      ui.homeSp = sample(ui.homeSp, ui.homeSp.length);
    }
    const spAd = j => { const h = ui.homeSp[j % (ui.homeSp.length || 1)], c = h && all.find(x => x.id === h[1]); if (!c) return '';
      const [logo, href, lines, cta, g] = HOME_SP[h[0]], [q, sub] = cmPick(c, 'spl', lines);
      return `<a class="hl-pitch hl-sp hl-s hl-s-${h[0]}" href="${href(c)}" style="--mtbg:${esc(grad(c))};--pg:linear-gradient(135deg, ${g})">
        <span class="hl-pitch-pic">${hPic(c)}${cmOnline(c) ? '<em class="hl-cm-on">●</em>' : ''}</span>
        <span class="hl-pitch-t"><em class="hl-ad-tag">Sponsorlu</em><small>${logo}</small><b class="hl-pitch-hi">${nm(c)}${c.age ? `, ${esc(c.age)}` : ''}</b>
          <span class="hl-pitch-q">“${esc(q)}”</span><span class="hl-pitch-p">${esc(sub)}</span>
          <span class="hl-pitch-cta">${esc(cta)} ›</span></span></a>`; };
    // akış: 3 VIP vitrin, sonra bloklar sırayla Carmen.com → CarmenFans → CarmenLive → Carmentagram (4'er karakter);
    // her bloğun ardından sırayla site reklamı ve 🎮 CarmenPlay reklamı. Her site kendi listesinde ilerler
    const vip = ads.filter(cmVip).slice(0, 3), rest = ads.filter(c => !vip.includes(c));
    // 🦇 Gothic.com ilanları da akışta (oturum boyunca aynı sıra, 🎲 karıştırır)
    const gts = gtAll();
    if (!ui.homeGt || ui.homeGt.some(id => !gts.some(c => c.id === id))) ui.homeGt = sample(gts, gts.length).map(c => c.id);
    const POOLS = { carmen: rest, fans: [...notVip.slice(8), ...notVip.slice(0, 8)], gothic: ui.homeGt.map(id => gts.find(c => c.id === id)).filter(Boolean), live: online, gram: [...ads].reverse(),
      jobs: [...ads].sort((a, b) => cmNum(a, 'ofh', 997) - cmNum(b, 'ofh', 997)), school: [...ads].sort((a, b) => cmNum(a, 'sch', 991) - cmNum(b, 'sch', 991)) };
    const ORDER = ['carmen', 'jobs', 'school', 'gothic', 'fans', 'live', 'gram'];
    const blocks = [], at = { carmen: 0, jobs: 0, school: 0, gothic: 0, fans: 0, live: 0, gram: 0 };
    let shown = 0, left = false;
    // 🔞 üç blokta bir slogan ilanı (sıra oturum boyunca aynı); kız, kaynak sitenin listesinin sonundan seçilir
    if (!ui.homeBrk || ui.homeBrk.length !== HOME_BREAK.length) ui.homeBrk = sample(HOME_BREAK.map((_, i) => i), HOME_BREAK.length);
    const brkAd = j => { const [kick, t, sub, k, g] = HOME_BREAK[ui.homeBrk[j % HOME_BREAK.length]], p = POOLS[k], s = SRC[k], c = p && p[p.length - 1 - j]; if (!c) return '';
      return `<div class="hl-hero hl-brk hl-s hl-s-${k}" style="--hb:linear-gradient(135deg, ${g})">
        <small>${esc(kick)}</small><h2>${esc(t)}</h2><p>${esc(sub)}</p>
        <a class="hl-night" href="${s.href(c)}" style="--mtbg:${esc(grad(c))}">
          <span class="hl-night-pic">${hPic(c)}</span>
          <span class="hl-night-t"><small>${s.t[0]}</small><b>${nm(c)}${c.age ? `, ${esc(c.age)}` : ''}</b><i>“${esc(cmPick(c, 'hsl', k === 'gothic' ? HOME_HOT_GT : HOME_HOT))}”</i>
            <span class="hl-night-cd"><span>${s.sub(c)}</span></span></span>
          <span class="hl-go">›</span></a></div>`; };
    // 🗣️ kendini tanıtan ilan (Carmen.com listesinin sonundan, slogan ilanlarıyla çakışmasın diye 12 geriden)
    const pitchAd = j => { const p = POOLS.carmen, c = p[p.length - 13 - j]; if (!c) return ''; const [q, sub] = cmPick(c, 'pitch', HOME_PITCH);
      return `<a class="hl-pitch hl-s hl-s-carmen" href="#/carmen/${esc(c.id)}" style="--mtbg:${esc(grad(c))};--pg:linear-gradient(135deg, ${cmPick(c, 'pbg', HOME_PITCH_BG)})">
        <span class="hl-pitch-pic">${hPic(c)}${cmOnline(c) ? '<em class="hl-cm-on">●</em>' : ''}</span>
        <span class="hl-pitch-t"><small>🗣️ Kendi ağzından · Carmen.com</small><b class="hl-pitch-hi">👋 Merhaba, ben ${nm(c)}</b>
          <span class="hl-pitch-q">“${esc(q)}”</span><span class="hl-pitch-p">${esc(sub)}</span>
          <span class="hl-pitch-m">${[c.city && `📍 ${esc(c.city)}`, c.age && `🎂 ${esc(c.age)}`, c.job && `💼 ${esc(c.job)}`, `⭐ ${cmStars(c)}`].filter(Boolean).join(' · ')}</span>
          <span class="hl-pitch-cta">💌 Bana yaz ›</span></span></a>`; };
    // 🎥 yayındaki kızlar iki blokta bir akışın arasında (oturum boyunca aynı sıra): tür, evre, hedef, dönen "şu an" satırı
    if (!ui.homeLv || ui.homeLv.some(id => !online.some(c => c.id === id))) ui.homeLv = sample(online, online.length).map(c => c.id);
    const lvAd = j => { const id = ui.homeLv[j % (ui.homeLv.length || 1)], c = id && online.find(x => x.id === id); return c ? lvHomeCard(c, hPic(c), k1) : ''; };
    // 🧭 Keşfet: az ziyaret edilen siteler önce (oturum boyunca aynı sıra)
    if (!ui.homeDx || ui.homeDx.length !== HOME_DISC.length) { const sv = meHist().sites, rk = d => sv[d.href.split('/')[1]] || 0;
      ui.homeDx = sample(HOME_DISC.map((_, i) => i), HOME_DISC.length).sort((a, b) => rk(HOME_DISC[a]) - rk(HOME_DISC[b])); }
    const dxAd = j => { const i = ui.homeDx[j % HOME_DISC.length], d = HOME_DISC[i];
      const body = d.m === 'pick' ? `<div class="hl-dx-ops">${d.o.map((o, k) => `<button type="button" data-dx="${i}" data-dxo="${k}">${esc(o[0])}</button>`).join('')}</div>`
        : d.m === 'spin' ? `<div class="hl-dx-reel${d.n === 1 ? ' one' : ''}">${Array.from({ length: d.n }, (_, k) => `<span>${esc(d.n === 1 ? '❔' : d.sm[k % d.sm.length])}</span>`).join('')}</div><button type="button" data-dx="${i}">🎲 Çevir</button>`
        : `<div class="hl-dx-peek" data-dx="${i}" role="button" tabindex="0"><i>${esc(sample(d.x, 1)[0])}</i><small style="display:block;margin-top:6px;opacity:.75">👆 Görmek için dokun</small></div>`;
      return `<div class="hl-dx" style="--dg:linear-gradient(135deg, ${d.g})"><small>${d.logo}<em>🧭 Keşfet</em></small><h4>${esc(d.t)}</h4><b>${esc(d.kick)}</b>
        ${body}<p class="hl-dx-out"></p><a class="hl-dx-cta" href="${d.href}">${esc(d.cta)} ›</a></div>`; };
    for (let b = 0; ; b++) {
      const k = ORDER[b % ORDER.length], items = POOLS[k].slice(at[k], at[k] + 4);
      if (b >= ORDER.length * 8) break;
      if (items.length < 2) continue;
      if (shown >= 4 * more) { left = true; break; }
      const s = SRC[k], n = at[k] / 4;
      at[k] += 4;
      blocks.push(`<div class="hl-sec hl-sec-${k}"><h3>${s.t[n % 2]}</h3><a href="${s.go}">${s.more} ›</a></div>
        <div class="hl-cm-grid">${items.map(srcCard(k)).join('')}</div>`);
      if (shown % 3 !== 2) blocks.push(brkAd(shown - Math.floor(shown / 3)));
      if (shown % 3 === 2) blocks.push(pitchAd(Math.floor(shown / 3)));
      // 📢 iki blokta bir sponsorlu kız kartı (vitrin ve VIP sonrası 0–2'yi kullanır)
      if (shown % 2) blocks.push(spAd(3 + (shown >> 1)));
      else blocks.push(lvAd(shown >> 1));
      if (shown % 2 === 0) blocks.push(dxAd(shown >> 1));
      shown++;
    }
    // 🔥 haberlerin altında: erotik slogan + 4 karakter kartı (Carmen.com ve Gothic.com karışık; oturum boyunca aynı, 🎲 karıştırır), kartta onun ağzından slogan
    // her kart rastgele bir ilan sitesinden (Carmen.com, CarmenJobs, CarmenSchool, Gothic.com, CarmenFans, CarmenLive, Carmentagram)
    const hotOk = h => Array.isArray(h) && POOLS[h[0]] && POOLS[h[0]].some(c => c.id === h[1]);
    if (!ui.homeHot || !ui.homeHot.every(hotOk)) {
      const used = new Set();
      ui.homeHot = sample(ORDER.filter(k => POOLS[k].length), 4).map(k => {
        const c = sample(POOLS[k].filter(c => !used.has(c.id)), 1)[0];
        if (c) used.add(c.id);
        return c && [k, c.id];
      }).filter(Boolean);
    }
    if (ui.homeSlogan == null) ui.homeSlogan = Math.floor(Math.random() * HOME_SLOGAN.length);
    const hot = ui.homeHot.map(([k, id]) => [k, POOLS[k].find(c => c.id === id)]).filter(h => h[1]);
    const hotCard = ([k, c], i) => { const s = SRC[k]; return `<a class="hl-cm hl-cm-${k} hl-s hl-s-${k}${k === 'carmen' && cmVip(c) ? ' vip' : ''}" href="${s.href(c)}" style="--i:${i};--mtbg:${esc(grad(c))}">
        ${hPic(c)}
        ${s.top(c)}${k !== 'live' && cmOnline(c) ? '<em class="hl-cm-on">●</em>' : ''}
        <span class="hl-cm-txt"><b>${nm(c)}${c.age ? `, ${esc(c.age)}` : ''}</b><small>${esc(cmPick(c, 'hsl', k === 'gothic' ? HOME_HOT_GT : HOME_HOT))}</small></span></a>`; };
    const pic = c => hPic(c);
    // 🔥🐝🫦 Tinder / Bumble / Fans kartları ilan vitrini gibi yan yana 3'lü: fotoğraf (fade), site etiketi, altta isim + slogan
    const meetHero = (cls, kick, t, sub, g, href, img, nmL, small, line) => `<a class="hl-vt hl-mh ${cls} hl-s hl-s-${cls.slice(6)}" href="${href}" style="--mtbg:linear-gradient(135deg, ${g});--vt:${g.split(',').pop().trim()}"${cls === 'hl-mh-tinder' ? ' id="hlMeet"' : ''}>
        ${img}<em class="hl-vt-site">${kick}</em><em class="hl-vt-tag">${small}</em>
        <span class="hl-cm-txt"><b>${nmL}</b>${line ? `<small class="hl-vt-b">${line}</small>` : ''}<small>“${esc(t)}”</small></span></a>`;
    // 🌙 hero sloganı her ziyarette değişir ("Daha fazla" hariç); gecenin kızı oturum boyunca aynı, çevrimiçi bitişine geri sayım
    if (!ui.homeKeep || ui.homeHero == null) ui.homeHero = Math.floor(Math.random() * HOME_HERO.length);
    ui.homeKeep = false;
    const hero = HOME_HERO[ui.homeHero % HOME_HERO.length], onl = all.filter(cmOnline);
    if (!ui.homeNight || !all.some(c => c.id === ui.homeNight)) ui.homeNight = (sample(onl.length ? onl : all, 1)[0] || {}).id;
    const ng = all.find(c => c.id === ui.homeNight);
    const ngEnd = () => { const n = new Date(), m = 5 + cmNum(ng, 'ngm', 50); return [[0, 4], [0, 23], [1, 4]].map(([d, h]) => { const e = new Date(n); e.setDate(e.getDate() + d); e.setHours(h, m, 0, 0); return e; }).find(e => e > n); };
    // 🪧 ilan vitrini: farklı sitelerden karışık ilanlar (oturum boyunca aynı), araya 📢 sponsorlu banner
    const VT = {
      massage: { s: '💆 CarmenMassage', col: '#8e5a3c', href: c => `#/masaj/${c.id}`, b: c => { const a = MZ_P[mzType(c)] || {}; return `${a.ic || ''} ${esc(a.n || 'Masöz')}`; }, sl: ['Ellerim yağlı, sırtın hazır mı?', 'Önlüğümün altında hiçbir şey yok', 'Paket bitince sıra ön tarafta'] },
      secret: { s: '🐍 CarmenSecret', col: '#1b5e20', href: c => `#/gizli/${c.id}`, b: c => { const a = SE_P[seType(c)] || {}; return `${a.ic || ''} ${esc(a.n || 'Gizli Buluşma')}`; }, sl: ['Sevgilim maçta, iki saatim var', 'Telefonum sessizde', 'Kimse bilmeyecek'] },
      church: { s: '⛪ CarmenChurch', col: '#4e342e', href: c => `#/kilise/${c.id}`, b: c => { const r = kcRole(c) || {}; return `${r.ic || ''} ${esc(r.who || 'Rahibe')}`; }, sl: ['İtiraf kabininde yer var', 'Cübbemin altı serin', 'Günahını kulağıma fısılda'] },
      farm: { s: '🚜 CarmenFarm', col: '#e65100', href: c => `#/ciftlik/${c.id}`, b: c => { const a = FM_T[fmType(c)] || {}; return `${a.ic || ''} ${esc(a.who || 'Hayvan Kız')}`; }, sl: ['Tasmam hazır, sahibim nerede?', 'Kuyruğumu sallıyorum', 'Samanlıkta bekliyorum'] },
      jobs: { s: '💼 CarmenJobs', col: '#1e3a5f', href: SRC.jobs.href, b: c => `${ofRole(c).ic} ${esc(ofRole(c).n)}`, sl: ['Mesai bitti, kapıyı kilitle', 'Mülakat masamın üstünde', 'Fazla mesaiye kalır mısın?'] },
      school: { s: '🎓 CarmenSchool', col: '#4527a0', href: SRC.school.href, b: c => { const p = scPlan(c); return `${p.r.ic} ${esc(p.r.who)}`; }, sl: ['Sınıf boş, ders özel', 'Notunu yükseltmenin bir yolu var', 'Odama gel, kapıyı kapat'] },
      carmen: { s: '🌹 Carmen.com', col: '#ad1457', href: SRC.carmen.href, b: c => cmVip(c) ? '👑 VIP' : `📍 ${esc(c.city || 'Gizli')}`, sl: HOME_HOT }
    };
    const VK = Object.keys(VT);
    if (!ui.homeVit || !ui.homeVit.every(([k, id]) => VT[k] && all.some(c => c.id === id))) {
      const pool = sample(all, all.length);
      ui.homeVit = [...sample(VK, VK.length), ...sample(VK, 1)].map((k, i) => pool[i] && [k, pool[i].id]).filter(Boolean);
    }
    const vtCard = ([k, c], i) => { const v = VT[k]; return `<a class="hl-vt${i % 3 === 0 ? ' tall' : ''} hl-s hl-s-${k}" href="${v.href(c)}" style="--i:${i};--mtbg:${esc(grad(c))};--vt:${v.col}">
        ${pic(c)}<em class="hl-vt-site">${v.s}</em><em class="hl-vt-tag">${esc(cmPick(c, 'vtg', HOME_VT_TAG))}</em>
        <span class="hl-cm-txt"><b>${nm(c)}${c.age ? `, ${esc(c.age)}` : ''}</b><small class="hl-vt-b">${v.b(c)}</small><small>“${esc(cmPick(c, 'vsl', v.sl))}”</small></span></a>`; };
    const vit = ui.homeVit.map(([k, id]) => [k, all.find(c => c.id === id)]).filter(v => v[1]);
    const vitHtml = vit.map((v, i) => vtCard(v, i) + (i === 3 ? spAd(0) : '')).join('') + (vit.length > 4 ? spAd(1) : '');
    const hid = homeHide(), hs = k => !hid[k]; // ⚙️ gizlenen bölümler
    // 🕰️ 3.0 saate göre ana sayfa: bölümler HB'de, sıra c3Part() ile (sabah / gündüz / akşam / gece)
    const HB = {
      c3: () => hs('c3') ? (() => { try { return c3Head(); } catch (e) { console.warn('c3 home', e); return ''; } })() : '',
      cont: () => hs('cont') ? (() => { try { return c3Cont(); } catch (e) { console.warn('c3 home', e); return ''; } })() : '',
      sug: () => hs('sug') ? (() => { try { return c3Sugs(); } catch (e) { console.warn('c3 home', e); return ''; } })() : '',
      spot: () => hs('spot') ? (c3Night() ?         `<div class="hl-hero">
          <small>🔞 Bu gecenin sloganı</small><h2>${esc(hero[0])}</h2><p>${esc(hero[1])}</p>
          ${ng ? (() => { const e = ngEnd(), hm = `${String(e.getHours()).padStart(2, '0')}:${String(e.getMinutes()).padStart(2, '0')}`; return `<a class="hl-night" href="#/carmen/${esc(ng.id)}" style="--mtbg:${esc(grad(ng))}">
            <span class="hl-night-pic">${pic(ng)}</span>
            <span class="hl-night-t"><small>🌙 Gecenin kızı</small><b>${nm(ng)}${ng.age ? `, ${esc(ng.age)}` : ''}</b><i>“${esc(cmPick(ng, 'hsl', HOME_HOT))}”</i>
              <span class="hl-night-cd">⏳ <b id="hlCd">--:--:--</b> <span>Çevrimiçi · bitiş ${hm}</span></span></span>
            <span class="hl-go">›</span></a>`; })() : ''}
        </div>` : (() => { try { return c3Spot(hero[0]); } catch (e) { console.warn('c3 home', e); return ''; } })()) : '',
      meet: () => hs('meet') ? `<div class="hl-vt-grid hl-mh-grid">${(() => { const m = meetDraft(), img = m.photo ? `<img src="${esc(m.photo)}" alt="" onerror="this.remove()"${hAlb(m.photo, m.album)}>` : '';
          return meetHero('hl-mh-tinder', '🔥 Carmen<i>Tinder</i>', 'Sağa kaydır, gerisi kendiliğinden gelir', 'Seni beğenenler ilk mesajlarını çoktan yazdı', '#5a0b24, #ff4458', '#/tinder', img,
            `${esc(m.name || 'Yeni biri')}${m.age ? `, ${esc(m.age)}` : ''}`, '💘 Yeni eşleşme', esc([m.city, m.job].filter(Boolean).join(' · ')), persOf(m).slice(0, 3)); })()}
        ${(() => { const m = matchDeck('bmDeck')[0], img = m.photo ? `<img src="${esc(m.photo)}" alt="" onerror="this.remove()"${hAlb(m.photo, m.album)}>` : '';
          return meetHero('hl-mh-bumble', '🐝 Carmen<i>Bumble</i>', 'İlk mesajı hep o atar', 'Profiller açık sözlü, kızlar sabırsız', '#4a2c00, #f5a300', '#/bumble', img,
            `${esc(m.name || 'Yeni biri')}${m.age ? `, ${esc(m.age)}` : ''}`, '🔥 Şu an aktif', esc((m.hot || [])[0] || ''), (m.hot || []).slice(1)); })()}
        ${(() => { const nl = fnNewList(), nw = nl.reduce((t, x) => t + x.n, 0), f = nl.length ? { c: nl[0].c, why: [0, `🫦 ${nw} yeni gönderi`] } : fnSuggest(null, 1)[0]; if (!f) return ''; const c = f.c, w = fnWeek(c), ph = nl.length ? fnDayPost(c, fnDay()).u || c.photo : (c.album || [])[1] || c.photo;
          return meetHero('hl-mh-fans', `🫦 Carmen<i>Fans</i>${nw ? ` · 🆕 ${nw}` : ''}`, 'Kilidi aç, gerisini gör', 'Bu haftanın kostümü yayında, kilitli albümler seni bekliyor', '#002a45, #00aff0', `#/fans/${esc(c.id)}`,
            ph ? `<img src="${esc(ph)}" alt="" onerror="this.remove()"${hAlb(ph, c.album)}>` : '', `${esc(c.name || 'İsimsiz')}${c.age ? `, ${esc(c.age)}` : ''}`, '⭐ Önerilen üretici',
            nl.length ? `Yeni gönderi paylaştı${nl.length > 1 ? ` · +${nl.length - 1} kişi daha` : ''}` : `${esc(fnHandle(c))} · ${fnPlanPrice(c, 1, 0)} ₺/ay`,
            [f.why && f.why[1], w && `📢 ${w.emoji} ${w.name}`, fnSale() && `🎉 %${fnSale()} indirim`].filter(Boolean)); })()}</div>` : '',
      media: () => hs('media') ? (() => { try { return c3Media(); } catch (e) { console.warn('c3 home', e); return ''; } })() : ''
    };
    view.innerHTML = `
      <div class="page-pad home home-land hl-t-${c3Part()}${homeThemePref() === 'fr' ? ' hl-fr' : ''}">
        <div class="hl-head">
          <div><small><span>${C3_HELLO[c3Part()]}</span>${S().user.name ? ' ' + esc(S().user.name) : ''} 💗</small><h1>Carmen</h1></div>
          <span><a class="icon-btn hl-dice" href="#/ara" aria-label="Arama" title="Arama">🔎</a><button type="button" class="icon-btn hl-dice" id="hlEdit" aria-label="Ana sayfayı düzenle" title="Ana sayfayı düzenle">⚙️</button>${new Date().getMonth() === 9 ? '<a class="icon-btn hl-dice" href="#/halloween" aria-label="Halloween" title="Halloween">🎃</a>' : ''}</span>
        </div>
        <div class="hl-tick" aria-label="Sloganlar"><div class="hl-tick-in">${[0, 1].map(r => HOME_TICKER.map(([t, h]) => `<a href="${h}"${r ? ' aria-hidden="true" tabindex="-1"' : ''}>${esc(t)}</a>`).join('<i>✦</i>')).join('<i>✦</i>')}<i>✦</i></div></div>
        ${C3_HOME_CSS}${HOME_DISC_CSS}
        ${(C3_ORDER[c3Part()] || C3_ORDER.gun).map(k => HB[k] ? HB[k]() : '').join('')}
        ${hot.length && hs('hot') ? `<div class="hl-sec"><h3>${esc(HOME_SLOGAN[ui.homeSlogan % HOME_SLOGAN.length])}</h3><a href="#/carmen">Tümü ›</a></div>
        <div class="hl-cm-grid">${hot.map(hotCard).join('')}</div>` : ''}
        ${vit.length && hs('vit') ? `<div class="hl-sec"><h3>🪧 İlan vitrini · bu gece</h3><a href="#/carmen">Tüm ilanlar ›</a></div><div class="hl-vt-grid">${vitHtml}</div>` : ''}
        ${vip.length && hs('vip') ? `<div class="hl-sec"><h3>👑 VIP vitrin</h3><a href="#/carmen">Carmen.com ›</a></div><div class="hl-cm-row hl-cm-vipr">${vip.map(cmCard).join('')}</div>` : ''}
        ${hs('feed') ? `${spAd(2)}
        ${blocks.join('')}
        ${left ? '<button type="button" class="btn ghost block hl-more" id="hlMore">Daha fazla ↓</button>' : ''}` : ''}
        <footer class="cm-foot">© Carmen · Tüm profiller ve ilanlar kurgusaldır, 18+</footer>
      </div>`;
    const mb = $('#hlMore');
    if (mb) mb.onclick = () => { const y = window.scrollY; ui.homeMore = more + 1; ui.homeKeep = true; renderHome(); window.scrollTo(0, y); };
    $('#hlEdit').onclick = homeEditSheet;
    view.onclick = e => { const dx = e.target.closest('[data-dx]'); if (dx) return dxPlay(dx);
      const b = e.target.closest('[data-c3ev]'); if (!b) return; e.preventDefault(); const ev = allEvents().find(x => x.id === b.dataset.c3ev); if (ev) evWin(ev); };
    const c3x = view.querySelector('[data-c3x]');
    if (c3x) c3x.onclick = () => { try { localStorage.setItem('amor-stories:c3seen', '1'); } catch (e) {} c3x.parentElement.remove(); };
    // 🖼️ ekrandaki ilan fotoğrafları albümleri arasında fade ile değişir (her turda 2 kart)
    clearInterval(ui.homeFadeT);
    const fimgs = [...view.querySelectorAll('img[data-alb]')];
    const fadeNext = img => { const a = img.dataset.alb.split('|'), i = ((+img.dataset.ai || 0) + 1) % a.length, n = new Image();
      n.onload = () => { if (!img.isConnected) return; n.alt = ''; n.dataset.alb = img.dataset.alb; n.dataset.ai = i; n.className = 'hl-fade'; img.after(n);
        requestAnimationFrame(() => requestAnimationFrame(() => n.classList.add('on')));
        setTimeout(() => { img.remove(); n.classList.remove('hl-fade', 'on'); fimgs[fimgs.indexOf(img)] = n; }, 1300); };
      n.onerror = () => { img.dataset.ai = i; };
      n.src = a[i]; };
    if (fimgs.length && !matchMedia('(prefers-reduced-motion: reduce)').matches) ui.homeFadeT = setInterval(() => {
      if (!fimgs.some(x => x.isConnected)) return clearInterval(ui.homeFadeT);
      sample(fimgs.filter(x => { if (!x.isConnected) return false; const r = x.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; }), 2).forEach(fadeNext);
    }, 2000);
    clearInterval(ui.homeLvT);
    const lvn = [...view.querySelectorAll('[data-lvn]')];
    if (lvn.length) ui.homeLvT = setInterval(() => {
      if (!lvn.some(x => x.isConnected)) return clearInterval(ui.homeLvT);
      lvn.forEach(x => { const a = x.dataset.lvn.split('|'), i = ((+x.dataset.i || 0) + 1) % a.length; x.dataset.i = i; x.classList.remove('on'); void x.offsetWidth; x.textContent = `“${a[i]}”`; x.classList.add('on'); });
    }, 3500);
    clearInterval(ui.homeCdT);
    const cd = $('#hlCd');
    if (cd && ng) {
      const end = ngEnd(), tick = () => { if (!document.body.contains(cd)) return clearInterval(ui.homeCdT); const s = Math.max(0, Math.round((end - Date.now()) / 1000));
        cd.textContent = [s / 3600, s / 60 % 60, s % 60].map(x => String(Math.floor(x)).padStart(2, '0')).join(':'); };
      tick(); ui.homeCdT = setInterval(tick, 1000);
    }
  }
  const persOf = m => m.traits.filter(t => (T.groups.find(g => g.id === 'personality') || { values: [] }).values.includes(t));
  /* 💘 Eşleş (#/esles): rastgele kızlardan bir deste; sağa kaydır (❤️) → kaydedilir, sohbet açılır ve ilk selamı o verir,
   * sola kaydır (✕) → sıradaki. Deste oturum boyunca durur (ana sayfadaki kart destenin en üstündekini gösterir) */
  // 🔎 Eşleş filtreleri (bu tarayıcıda): yaş aralığı, şehir, kişilik, göğüs, kalça; uymayan kart desteye girmez (en fazla 80 deneme)
  const matchF = v => { try { if (v) localStorage.setItem('amor-stories:matchf', JSON.stringify(v)); return JSON.parse(localStorage.getItem('amor-stories:matchf') || '{}') || {}; } catch (e) { return {}; } };
  const matchFits = (d, f) => (!f.ageMin || +d.age >= +f.ageMin) && (!f.ageMax || +d.age <= +f.ageMax) && (!f.city || d.city === f.city)
    && (!f.pers || d.traits.includes(f.pers)) && (!f.boob || d.traits.includes(f.boob)) && (!f.butt || d.traits.includes(f.butt));
  const matchDeck = (k = 'matchDeck') => {
    ui[k] = ui[k] || [];
    const f = matchF();
    while (ui[k].length < 3) {
      let d = null;
      for (let i = 0; i < 80 && !d; i++) {
        const x = blankChar(), mod = ui.createMod;
        ui.createMod = 'amor'; randomize(x, 'all'); ui.createMod = mod;
        // istenen özellik kurala uyuyorsa elle de verilir (rastgele hiç tutmazsa)
        if (i === 79) { ['pers', 'boob', 'butt'].forEach(k => { if (f[k] && !x.traits.includes(f[k])) { const g = T.groups.find(gg => gg.values.includes(f[k])); x.traits = [...x.traits.filter(t => !(g && g.single && g.values.includes(t))), f[k]]; } }); if (f.city) x.city = f.city; if (f.ageMin && +x.age < +f.ageMin) x.age = +f.ageMin; if (f.ageMax && +x.age > +f.ageMax) x.age = +f.ageMax; }
        if (matchFits(x, f) || i === 79) d = x;
      }
      if (k === 'bmDeck') d.hot = bmHot(d);
      ui[k].push(d);
    }
    return ui[k];
  };
  /* 🐝 CarmenBumble (#/bumble): Tinder destesinin ateşli hâli; her kızın kısa durum satırları (c.hot), ilk mesajı hep o atar */
  const BM_POS = ['doggy', 'kovboy kız', 'ters kovboy', 'misyoner', '69', 'kaşık', 'ayakta, duvara yaslanmış', 'masanın üstünde', 'kucağında'];
  const BM_HOT = ['Şu an çıplağım 🫦', 'Altımda hiçbir şey yok 🔥', 'Şu an yataktayım… yalnız 😈', 'Bu gece ev boş 🏠🔥', 'İç çamaşırı giymeyi bıraktım 🙊',
    'Duştan yeni çıktım, havlu da düştü 🚿', 'Sesliyimdir, komşular şikayetçi 🙈', 'Sabah seksi > kahvaltı ☕🔥', 'Tek gecelik mi? Neden olmasın 😈', 'Sert severim 🔗',
    'Boynumu öp, gerisini bana bırak 💋', 'Az önce kendime dokunuyordum… 🫣', 'Arabada hiç denemedim, gönüllü? 🚗', 'Yatağım bir kişi için fazla büyük 🛏️', 'Islak hayaller kuruyorum 💦',
    'Saçımı çekmeni istiyorum 😩', 'Bir tur yetmez bana 🔁', 'Çok yaramaz bir kızım 😈',
    'Dantel mi, hiçbir şey mi? Bu gece ikincisi 🖤', 'Komşunun duvarı ince, umurumda değil 🙊', 'Gece 3\'te de uyanığım, sen? 🌙😈', 'Bana "dur" deme, "devam" de 🔥',
    'Aynanın karşısında sevişmeyi severim 🪞', 'Kelepçem var, anahtarı kayıp 🔗😏', 'Ellerim bağlıyken daha iyiyim 🎀', 'Sıcak duş, soğuk şampanya, sen 🍾🚿',
    'Mutfak tezgâhı yemek için değil 😈', 'Sabaha kadar uyumayacağız, söz 🌅', 'Kulağıma fısılda, gerisi kendiliğinden gelir 👂💋', 'Dizlerimin üstündeyken çok uslu olurum 😇',
    'Şu an sadece senin tişörtünü giymek istiyorum 👕', 'Telefonumda gizli albüm var… görmek ister misin? 📸🔒', 'Asansörde öpüşmek favorim 🛗💋', 'Patron benim, sen sadece uy 👠'];
  // ✨ tecrübe + 🍒🍑⚖️🌸 beden değişkenlerine göre profil satırı (Experience / Boob / Butt / Weight / Pussy / Anal Size)
  const BM_EXP = {
    'Virgo': ['Hâlâ bakireyim… ilkim olmak ister misin? 🥀', 'Hiç yapmadım ama çok merak ediyorum 🙈🔥', 'İlk seferimi özel biriyle yaşamak istiyorum 🌹', 'Bakireyim ama kafamdakiler hiç masum değil 😈'],
    'Little': ['Pek tecrübeli değilim, bana öğretir misin? 🥺', 'Birkaç kez denedim, daha çok şey öğrenmek istiyorum 🙈', 'Acemiyim ama hızlı öğrenirim 😏'],
    'Some': ['Biraz tecrübem var, gerisini seninle keşfederiz 😘', 'Az biraz biliyorum, gerisini sen göster 😏', 'Henüz denemediğim çok şey var 📝🔥'],
    'Medium': ['Ne istediğimi biliyorum 😏', 'Ne acemiyim ne usta, tam kıvamında 🔥', 'Yeni şeylere her zaman açığım 😈'],
    'Much': ['Tecrübeliyim, beni şaşırtmak zor 😎', 'Neyin nereye gittiğini çok iyi bilirim 😈', 'Listemde denemediğim pek bir şey kalmadı 📋🔥'],
    'A lot': ['Bu işte çok iyiyim, söylemeden bilirim 💅', 'Benden sonra kimse aynı gelmez 😈', 'Bir gecede sana yıllarca unutamayacağın şeyler öğretirim 🔥'],
    'Great': ['Ustayım. Hazır mısın? 👑', 'Beni deneyen bir daha başkasına bakamıyor 😈👑', 'Kendi kitabımı yazabilirim, sen de bir sayfası olabilirsin 📖🔥']
  };
  const BM_SIZE = {
    boob: { big: ['Göğüslerim avucuna sığmaz 🍒😏', 'Büyük göğüslerimi gördün mü? Yakından daha güzel 🍒🔥', 'Sütyen benim için bir işkence, çoğu zaman giymem 🍒'],
      small: ['Küçük ama çok hassas göğüslerim var 🍒🙈', 'Göğüslerim küçük, uçları ise çok duyarlı 😩', 'Minyon göğüsler, büyük iştah 🍒😈'] },
    butt: { big: ['Arkamdan bakmadan geçemezsin 🍑😏', 'Kalçam her kotu dar gösteriyor 🍑🔥', 'Şaplak atmaya doyamayacağın bir kalça 🍑👋'],
      small: ['Küçük, sıkı bir kalçam var 🍑', 'Dar kot bana çok yakışıyor, çıkarması daha da 🍑😈'] },
    weight: { thin: ['İncecik ve hafifim, beni kolayca kaldırırsın 🪶', 'Zayıfım ama enerjim bitmez 🔥'],
      curvy: ['Kıvrımlarımı keşfetmeye hazır mısın? 〰️🔥', 'Tutunacak çok yerim var 😏', 'Dolgunum ve her santimimi seviyorum 💋'] },
    tight: ['Çok darım… nazik başla 🌸', 'Sıkı mı sıkı, hazırlıklı gel 😩🌸'],
    loose: ['Büyük oyuncakları severim 😈', 'Beni zorlamak kolay değil, dene bakalım 😏']
  };
  const bmTr = (c, g) => { const t = ((c && c.traits) || []).find(x => x.startsWith(g + ':')); return t ? t.replace(/^[^:]+:\s*/, '') : ''; };
  function bmTraitLine(c) {
    const out = [], e = bmTr(c, 'Experience'), b = +bmTr(c, 'Boob Size'), u = bmTr(c, 'Butt Size'), w = bmTr(c, 'Weight'), p = bmTr(c, 'Pussy Size'), a = bmTr(c, 'Anal Size');
    if (BM_EXP[e]) out.push(...BM_EXP[e], ...BM_EXP[e]);
    if (b) out.push(...BM_SIZE.boob[b >= 85 ? 'big' : 'small']);
    if (u) out.push(...BM_SIZE.butt[['L', 'XL', 'M/L'].includes(u) ? 'big' : 'small']);
    if (['Very Thin', 'Thin', 'Slim'].includes(w)) out.push(...BM_SIZE.weight.thin);
    else if (['Curvy', 'Chubby', 'Overweight'].includes(w)) out.push(...BM_SIZE.weight.curvy);
    if (/Tight/.test(p)) out.push(...BM_SIZE.tight); else if (/Loose/.test(p) || /Loose/.test(a)) out.push(...BM_SIZE.loose);
    return out.length ? pick(out) : '';
  }
  const bmHot = c => { const p = pick(BM_POS), t = bmTraitLine(c); return [pick(BM_HOT), pick([`Favori pozisyonum: ${p} 😏`, `${p[0].toLocaleUpperCase('tr') + p.slice(1)} benim zaafım 🔥`, `En sevdiğim: ${p} 💦`]), ...(t ? [t] : [])]; };
  const BM_FIRST = ['Burada ilk adımı kız atar… ben de atıyorum: selam yakışıklı 😈', 'Şu an çıplağım ve seni düşünüyorum 🫦', 'Profiline bakarken elim kendiliğinden aşağı kaydı 🙈🔥',
    'Bu gece ev boş… gelir misin? 🏠', 'Fotoğraflarına bakıp ıslandım, söylemeliydim 💦', 'Sohbetle mi başlayalım, direkt yatakla mı? 😈', 'Üstümde sadece senin beğenin var 😘',
    'Seni gördüğüm an aklımdan geçenleri yazsam banlanırım 😏', 'Dudaklarını nerelerde hayal ettiğimi bilsen… 💋',
    'Selam… şu an yatakta seni düşünerek yazıyorum 🛏️😈', 'Kaydırmadan önce ben yazayım dedim, beklemeyi sevmem 😏', 'Tek bir sorum var: bu gece müsait misin? 🌙',
    'Fotoğrafların yetmiyor, gerçeğini görmek istiyorum 🔥', 'Bana ne yapmak istediğini yaz, utanma 😈', 'İç çamaşırı rengimi tahmin et… ipucu: yok 🙊',
    'Sesini duymak istiyorum, tercihen nefes nefese 😩', 'Seninle yapmak istediğim şeylerin bir listesi var 📝💋'];
  // tecrübe + bedene göre ilk mesaj eki
  const BM_FIRST_EXP = {
    'Virgo': ['Bunu kimseye söylemedim ama… hiç yapmadım. Senle olsun istiyorum 🥀', 'Bakireyim, nazik olur musun? 🙈'],
    'Little': ['Çok tecrübeli değilim, sen yönlendir 🥺', 'Bana yeni şeyler öğretmeni istiyorum 🙈'],
    'Some': ['Henüz denemediklerimi seninle denemek istiyorum 😏'],
    'Medium': ['Ne istediğimi biliyorum: seni 😈'],
    'Much': ['Tecrübeliyim, beni zorlamanı istiyorum 😎🔥', 'Sıradan bir gece beni kesmez, uyarayım 😈'],
    'A lot': ['Hazırlıklı gel, bu gece seni yoracağım 😈', 'Neler bildiğimi görünce şaşıracaksın 💅'],
    'Great': ['Bu gece sana ustalık dersi vereceğim 👑🔥', 'Hiç böyle bir gece geçirmedin, garanti 😈']
  };
  function bmFirst(c, star) {
    const out = [pick(BM_FIRST)], p = String((c.hot || [])[1] || '').match(/: (.+?) [^ ]+$/), ex = BM_FIRST_EXP[bmTr(c, 'Experience')], b = +bmTr(c, 'Boob Size'), u = bmTr(c, 'Butt Size');
    if (star) out.unshift(pick(['Süper beğeni attım çünkü seni şimdi istiyorum ⭐🔥', 'Yıldızı boşuna atmadım ⭐😈', 'Yıldız attım, beni bekletme ⭐🫦']));
    else if (ex && Math.random() < .5) out.push(pick(ex));
    else if (b >= 90 && Math.random() < .5) out.push(pick(['Göğüslerimi gerçekte görmek ister misin? 🍒😏', 'Bu göğüsler sana hasret 🍒🔥']));
    else if (['L', 'XL'].includes(u) && Math.random() < .5) out.push(pick(['Kalçamı avuçlamak ister misin? 🍑😈', 'Arkadan bakış daha güzel, söz 🍑']));
    else if (p && Math.random() < .6) out.push(`Seninle ${p[1]} denemek istiyorum 😏`);
    return out.slice(0, 2);
  }
