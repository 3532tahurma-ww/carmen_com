  /* 🎃 Halloween partisi: herkes kostümlü; beraber çıkınca (ya da zarda kazanınca) sohbet kızın Halloween rolüyle (HW_ROLES) ve 🎃 temayla başlar */
  const PT_HW = PT_VENUES.indexOf('Halloween Night');
  const ptIsHw = n => n % PT_VENUES.length === PT_HW;
  const ptHwRole = (c, n) => cmPick({ id: fnRid(c) + n }, 'hw', HW_ROLES);
  function ptHwStart(ch, t, n, ts) {
    const [, , title, , say] = ptHwRole(ch, n), e = evFind(title);
    if (!e) return;
    wearCos(ch, e);
    t.theme = { ...(t.theme || {}), bg: 'halloween', bubble: 'halloween' };
    rpBegin(t, e, ts);
    msgsOf(t).push({ id: Store.uid(), from: 'her', ts: ts + 1, text: say });
  }
  const PT_TALK = ['🎶', '💃', '🍸', '😂', '💬', '🥂', '✨', '😏'];
  // 🎲 zar oyunu ifadeleri: oyunun gidişine göre (önde / az önde / berabere / az geride / geride, çift altı, çift bir, son tur)
  const PT_DICE = {
    start: ['Zar mı? Kaybedince ağlama ama 😏', 'Üç tur, kim fazla atarsa kazanır. Kaybedersen beni unut 😈', 'Bana meydan mı okuyorsun? Tatlı 😂 at bakalım', 'Tamam… ama ben bu masada hiç kaybetmedim 💅', 'Kazanırsan seninle otururum. Kaybedersen pistten defol 😏'],
    lead: ['Şansın da senin gibi zayıf 😂', 'Ayy, bu muydu? Isınma turu sanmıştım 🙄', 'Zarlar bile benden yana, kabul et 😎', 'Böyle giderse arkadaşlarıma anlatacak komik bir hikayem olacak 😂', 'Şimdiden bahşiş gibi geldi bu skor 💅'],
    leadS: ['Hmm, bir adım öndeyim 😏', 'Fena değilsin… ama ben daha iyiyim 💁‍♀️', 'Yaklaşıyorsun ama yetmez 😌', 'Biraz heyecan iyidir, değil mi? 😏', 'Önde olmak yakışıyor bana 💃'],
    tie: ['Berabereyiz… ilginç 🤨', 'Ooo, eşit. Bunu beklemiyordum 😮', 'Şimdi işler ciddileşti 😏', 'Hmm, şanslı mısın yoksa iyi misin? 🤔', 'Eşitlik mi? Bozmayı severim 😈'],
    behindS: ['Şans eseri… sakin ol 😒', 'Bir tur önde diye havalanma 🙄', 'Daha bitmedi tatlım 😤', 'Hmm… zarları mı ısıttın? 🤨', 'Tamam, biraz dikkatimi çektin 😳'],
    behind: ['Ne oluyor ya?! Hile mi yapıyorsun? 😳', 'Bu zarlar bozuk olmalı 😤', 'Ciddi misin… bu kadar mı şanslısın? 😮', 'Dur, konsantre olmam lazım 😣', 'Yok artık… bu gece bana ne oldu? 😩'],
    me66: ['Çift altı mı?! Kesin hile var 😳', 'Vay… çift altı. Bu şansı nereden buldun? 😮', 'Çift altı… tamam, etkilendim. Biraz 😒'],
    me11: ['Çift bir 😂 zar bile seni sevmiyor', 'Hahaha, çift bir! Bu geceyi kurtardın, gülmekten öldüm 🤣', 'Bir bir mi? Tatlım, eve git 😂'],
    her66: ['Çift altı! Gördün mü? İşte böyle atılır 😎', 'Altı altı 💅 alışkınım', 'Çift altı… sıra sende, şansın varsa 😏'],
    last: ['Son tur. Hazır mısın kaybetmeye? 😏', 'Son atış… nefesini tut 😈', 'Her şey bu turda. Şansına güveniyor musun? 🎲'],
    extra: ['Berabere?! Bir tur daha, kazanan alır 😤', 'Eşit bitti… olmaz. Bir tur daha atıyoruz 😈', 'Hayır hayır, böyle bitmez. Bir atış daha 🎲'],
    lose: ['Kaybettin 😂 zaten şansın yoktu. Bay bay 👋', 'Zarı bile adam gibi atamayan biriyle mi takılacağım? Hayır 😏', 'Söz sözdür: kaybettin, pistten defol 💅', 'Ahaha, beklediğim gibi. Başka masaya git tatlım 😂', 'Kaybedenlerle dans etmem. İyi geceler 😏', 'Bu kadar mıydı? Sıkıcıymışsın 🙄 hoşça kal'],
    win: ['Ne?! Nasıl… beni yendin mi? 😳', 'Vay… gerçekten kazandın. Tamam, söz söz 🙈', 'Ciddi misin?! Bu masada beni kimse yenmemişti 😮', 'Hmm… kabul ediyorum, iyiydin. Gel bakalım 😳💕', 'İnanamıyorum… peki, bu gece seninim 😳'],
    chat: ['Hâlâ inanamıyorum, beni yendin 😳 eee, şimdi ne yapacağız?', 'Tamam kazandın… ama rövanşı unutma 😏', 'Zar ustası seni 🙈 söz verdim, buradayım', 'Kimse beni zarda yenmemişti… seni merak ettim şimdi 😳']
  };
  // ➕ her teklifin cümlelerine ve cevap havuzlarına ek satırlar (PT_ACTS'e eklenir)
  const PT_MORE = {
    hi: {
      me: ['Selam, seni buralarda ilk kez görüyorum', 'İyi akşamlar, adın ne?', 'Hey, bu gece çok güzel görünüyorsun', 'Selam, biraz yanında durabilir miyim?', 'Merhaba, kalabalıktan kaçtım, sen de mi?',
        'Selam! Kulübün en iyi köşesini sen kapmışsın', 'Hey, bir dakikan var mı?', 'Selam, ben de yalnızım, tanışalım mı?', 'İyi geceler… yani daha başlıyor 🙂', 'Selam, gülüşün dikkatimi çekti'],
      good: ['Selam! Ben de sıkılmıştım, iyi ki geldin 😊', 'Hey 👋 otur, yer var', 'Merhaba, tatlı bir girişti bu 😄', 'Selam yabancı 😏', 'Ooo, sonunda cesur biri 😊',
        'Merhaba! Adım sende kalsın, önce sen söyle 😉', 'Selam 🥰 bu gece şanslı gecem galiba', 'Hey! Dans edenleri izliyordum, katıl bana', 'Selam, sesin hoşmuş 😊', 'İyi akşamlar beyefendi 😄'],
      meh: ['Hı, selam.', 'Merhaba… sen kimsin?', 'Selam, ama müzik çok yüksek.', 'Hey.', 'Selam… arkadaşım tuvalette.',
        'Merhaba, bir şey mi istedin?', 'Selam, buralı mısın?', 'Hı hı, selam.', 'Merhaba… neyse.', 'Selam, hızlı ol.'],
      bad: ['Rahatsız etme lütfen.', 'Tanışmak istemiyorum.', 'Sevgilim birazdan gelir.', 'Hayır, teşekkürler.', 'Başka birini bul.',
        'Ben konuşmaya gelmedim.', '(Seni duymamış gibi yapar)', 'Uzak durur musun?', 'Of, yine mi biri…', 'Lütfen git.'] },
    drink: {
      me: ['Ne içiyorsun? Aynısından iki tane söyleyeyim', 'Bu gece benden, ne istersen', 'Kokteyl mi, şarap mı?', 'Shot atalım mı? 🥃', 'Şampanya açtırayım mı? 🍾',
        'Barın en pahalı kokteyli senin için', 'Sana özel bir içki ısmarlamak istiyorum', 'Susamış görünüyorsun, ne alırsın?', 'Bir kadeh şarap eşlik eder mi sohbetimize?', 'Barmen tanıdık, sıra beklemeyiz 😎'],
      good: ['Şampanya mı? Beni şımartıyorsun 🍾', 'Shot! Ama sen de içeceksin 🥃😈', 'Mojito lütfen, nanesi bol 🍃', 'Sen ne içersen ben de onu 😏', 'Kırmızı şarap… gecenin rengi 🍷',
        'Şerefe! Tanıştığımıza 🥂', 'Bu kadar centilmen olunca reddedemem 😊', 'Tamam ama bir sonraki benden 😉', 'Ooo, barmeni tanıyorsun demek 😄', 'İçki gelsin, sohbet uzasın 💃'],
      meh: ['Su yeter, teşekkürler.', 'Bir tane, sonra yetecek.', 'Olur… alkolsüz olsun.', 'Peki, ama hemen gitmiyorum.', 'Teşekkürler, sağ ol.',
        'Hmm, bir bira olsun.', 'İçki güzel ama sohbet daha önemli.', 'Pekâlâ.', 'Tamam, bir kadeh.', 'Neden olmasın.'],
      bad: ['İçmiyorum.', 'Bardağıma bir şey koymanı istemem.', 'Paran sende kalsın.', 'Beni sarhoş etmeye mi çalışıyorsun?', 'Gerek yok, teşekkürler.',
        'Kendi bardağımı kendim tutarım.', 'İçki ısmarlayınca her şey olur sanıyorsun.', 'Hayır.', 'İçkini başkasına ısmarla.', 'Bu numara eski.'] },
    compl: {
      me: ['Kokun aklımı başımdan aldı', 'Bu salondaki en zarif kadın sensin', 'Dans edişin büyüleyici', 'Sesin çok güzel', 'Gözlerin bu ışıkta parlıyor',
        'Seni görünce müziği duymaz oldum', 'Ellerin çok zarif', 'Saçların harika olmuş', 'Seninle konuşmak bile güzel', 'Bu gecenin yıldızı sensin ⭐'],
      good: ['Durr, utandırma beni 🙈', 'Sen de fena sayılmazsın 😏', 'Bu gece bunu duymaya ihtiyacım vardı 💕', 'Dur, kalbim hızlandı 🥰', 'Tatlı dilli birisin 😊',
        'Sana inanmak istiyorum 💗', '(Gülümser, saçıyla oynar) teşekkürler 🥰', 'Kokum mu? Senin için sürdüm belki 😏', 'Ay, yanaklarım yanıyor 😳', 'İltifat etmeyi biliyorsun 😘'],
      meh: ['Hı, sağ ol.', 'Herkes öyle diyor.', 'Peki.', 'Biraz abarttın.', 'Bilmem… olabilir.',
        'Teşekkür ederim, sanırım.', 'Bunu kaç kişiye söyledin bu gece?', 'Hmm.', 'Sadece güzel mi?', 'Klasik ama tatlı.'],
      bad: ['Yalakalık yapma.', 'Bunlar beni etkilemez.', 'Çok ucuz bir iltifat.', 'Ezber cümleler…', 'Bunu bir de aynaya söyle.',
        'Gerçekten mi? Hiç orijinal değil.', 'Lafla peynir gemisi yürümez.', 'Abartma.', 'Rahatsız edici.', 'Gözlerime değil, yüzüme bak.'] },
    joke: {
      me: ['Buranın içkileri de benim espri gibi, zayıf 😂', 'DJ\'e şarkı istedim, kendi hayatını çaldı', 'Ben de partilerin efsanesiyim, evde 😅', 'Bu ışıklar altında herkes güzel, ben hariç', 'Dans adımlarımı sigortalattım',
        'Burada tanıştık diye düğünü de burada mı yaparız? 😄', 'İçki fiyatlarını görünce ayıldım', 'Senin için en iyi dansımı yapacağım: yerimde sallanmak', 'Bu müzikte konuşmak, dalgıçla sohbet gibi', 'Bir espri biliyorum ama sonu yok 😂'],
      good: ['Ahahah, dur nefesim kesildi 🤣', 'Sen bir tanesin 😂', 'Hahaha, tamam bu iyiydi', 'Gülmekten makyajım aktı 😂', 'Bir tane daha anlat! 😄',
        'Ben de dans edemem, iki kötü dansçı olalım 😂', 'Komik adamlar en tehlikelisi 😏', 'Bu geceyi kurtardın 😂', 'Ahaha, düğün mü? hızlısın 😄', 'Sen bu kulübün en eğlencelisisin 🤣'],
      meh: ['Hehe.', 'Fena değil.', 'Biraz zorlama ama…', 'Gülümsedim, sayılır mı?', 'Hmm, peki.',
        'Bunu daha önce duymuştum.', 'Yarım puan veriyorum.', 'Hah.', 'Komiklik yeteneğin gelişiyor 😅', 'Tamam, anladım.'],
      bad: ['Hiç komik değil.', 'Esprin kadar sıkıcısın.', 'Utandım senin yerine.', 'Lütfen bir daha deneme.', '…',
        'Gülmem için içmem lazım.', 'Bu ne şimdi?', 'Soğuk espri.', 'Gülmüyorum, görüyorsun.', 'Komedyen olmaya çalışma.'] },
    ask: {
      me: ['En sevdiğin şarkı hangisi?', 'Bu gece neden buradasın?', 'Hafta sonları ne yaparsın?', 'Hayalindeki tatil neresi?', 'Kimle geldin buraya?',
        'Seni en çok ne güldürür?', 'Burcun ne?', 'En çılgın gecen nasıldı?', 'Bu gece kendine ne söz verdin?', 'Kalbini en son kim çaldı?'],
      good: ['Arkadaşlarla geldim ama onları kaybettim 😄', 'En çılgın gecem mi? Belki bu gece olur 😏', 'Deniz kenarı, kumsal ve iyi bir sevgili 🏝️', 'Bu şarkı! Tam şu an çalan 🎶', 'Burcum ne sence? Tahmin et 😉',
        'İlk kez biri benimle gerçekten ilgileniyor 🥺', '{job} olmak yorucu, bu gece kafa dağıtıyorum 💃', 'Aslen {city} kızıyım, burada kimseyi tanımıyorum', 'Kalbimi çalan… henüz yok, belki 😏', 'Sorular güzel, devam et 😊'],
      meh: ['Bilmem, değişir.', 'Pek önemli değil.', 'Sonra anlatırım.', 'Herkes gibi işte.', 'Çok özel bir soru.',
        'Hmm… uzun hikaye.', 'Söylemesem?', 'Hiç düşünmedim.', 'Sen söyle önce.', 'Anlatacak bir şey yok.'],
      bad: ['Bu seni ilgilendirmez.', 'Polis misin?', 'Çok soru soruyorsun.', 'Röportaj mı yapıyorsun?', 'Özel hayatım bana kalsın.',
        'Sıkıldım bu sorulardan.', 'Gerek yok bunlara.', 'Neden soruyorsun?', 'Cevap vermek istemiyorum.', 'Hiç tanımadığım birine mi anlatacağım?'] },
    dance: {
      me: ['Şu ritme bak, durmak ayıp olur', 'Benimle yavaş bir dans?', 'Pistte bir tur, sonra sohbet', 'Seni döndürmeyi çok isterim', 'Dans etmeyi bilmem ama senin için öğrenirim',
        'Bu şarkı tam senlik', 'Ellerini ver, gerisi kolay', 'Gel, herkese göstermek lazım bizi', 'Bir şarkılık izin ver bana', 'Seni dans ederken izlemek yetmez, yanında olmak istiyorum'],
      good: ['Tut elimi, bırakma 💃', 'Yavaş dansa bayılırım 🥰', 'Döndür beni! 💫', 'Ooo, ritmin fena değil 😏', 'Bu şarkı bitmesin 🎶',
        '(Kollarını boynuna dolar) böyle daha iyi 💕', 'Bana yakın dur 😏', 'Herkes bize bakıyor, iyi 😎💃', 'Dans etmeyi bilmiyorum demiştin, yalancı 😄', '(Kalçasını ritme göre sallar) yetişebilir misin? 🔥'],
      meh: ['Bir şarkı, o kadar.', 'Ayaklarım ağrıyor biraz.', 'Hızlı değil yavaş olsun.', 'Tamam, kısa.', 'Pek istemiyorum ama olur.',
        'Bu şarkıyı sevmem.', 'Önce bir içki.', 'Dans edersem düşerim 😅', 'Bakalım.', 'Sonraki şarkıda belki.'],
      bad: ['Seninle dans etmem.', 'Ayağıma basacaksın kesin.', 'Dans istemiyorum dedim.', 'Pistten uzak dur.', 'Hayır!',
        'Yorgunum ve istemiyorum.', 'Başkasını kaldır.', 'Çok ısrarcısın.', 'Ellerini bana uzatma.', 'Teşekkürler ama hayır.'] },
    flirt: {
      me: ['Gülüşün bulaşıcı, dikkat et', 'Seni burada bulduğum için şanslıyım', 'Bu gece seni düşünerek uyuyacağım', 'Gözlerin bana bir şey anlatıyor', 'Sana bakmamak imkânsız',
        'Yanında olmak bile ateşliyor beni', 'Kalbimi çaldın, iade et 😏', 'Dudakların çok davetkâr', 'Bu gece sadece ikimiz olsak', 'Numaranı istesem verir misin?'],
      good: ['Gözlerim ne anlatıyor sence? 😏', 'İade yok, kalbin bende kalsın 😘', 'Belki veririm… hak edersen 😈', 'Sen de çok çekicisin 🔥', 'Sadece ikimiz… fikir güzel 😏',
        'Bu gece beni düşüneceksin demek 😘', '(Kulağına fısıldar) ben de seni düşünüyordum', 'Dudaklarım mı? Merak et biraz 😈', 'Şanslı olan benim belki 💕', 'Flörtte iyisin… devam 😏'],
      meh: ['Hmm, belki.', 'Bu kadar kolay değil.', 'Yavaş ol, daha tanışmadık.', 'Bakarız.', 'Güzel söyledin ama…',
        'Numara mı? Henüz değil.', 'Şimdilik sadece sohbet.', 'Sence?', 'Hızlı gidiyorsun.', 'Gülüyorum ama emin değilim.'],
      bad: ['Bu laflar bana sökmez.', 'Çok yapmacık.', 'Sınırını bil.', 'Benim tipim değilsin.', 'Flörte gelmedim.',
        'Of, yine aynı replikler.', 'Hiç şansın yok.', 'Ayıp oluyor.', 'Kendini beğenmişsin.', 'Bu kadar yeter.'] },
    brag: {
      me: ['Yatım marinada bağlı, yarın gidelim mi?', 'Bu saatimin fiyatını tahmin et', 'Geçen ay Paris\'teydim, yine giderim', 'Şirketim var, istediğim zaman tatil', 'Kulübün VIP listesi bende',
        'Villada havuz partisi veriyorum, gel', 'Arabam yeni, ilk yolcum sen ol', 'Bu gece hesap benden, tüm masaya', 'DJ benim eski arkadaşım', 'Dubai\'den yeni döndüm'],
      good: ['Yat mı? Bikinim hazır 😍', 'Paris! Beni de götür 🥺', 'Havuz partisi mi? Varım 😏', 'İlk yolcu ben olurum 🚗💨', 'Zenginsin ama tatlısın da 😘',
        'VIP listesi! Beni de yaz 😍', 'Dubai mi? Anlat anlat 😊', 'Cömert adamları severim 😏', 'Masaya hesap mı? Kızlar sevinir 🥂', 'Saatin güzel ama sen daha güzelsin 😉'],
      meh: ['Güzel.', 'Hı hı, anlat.', 'Çok mu önemli bunlar?', 'İyi… başka?', 'Herkes bir şeyle övünür.',
        'Etkilenmedim ama dinliyorum.', 'Parayla mutluluk olur mu?', 'Ooo, peki.', 'Tamam, tamam.', 'Saatini merak etmedim.'],
      bad: ['Paran kimin umrunda.', 'Gösteriş yapan erkekler sıkıcı.', 'Bunları anlatıp duran adamlardan kaçarım.', 'Beni satın alamazsın.', 'Yeter, övünme.',
        'Yatına git o zaman.', 'Hava atmak sana yakışmıyor.', 'Bana mı sordun?', 'Çok ucuz bir tavır.', 'Kendini anlatmayı bırak.'] },
    touch: {
      me: ['(Elini omzuna koyarsın)', '(Kolunu beline dolarsın)', '(Saçından bir tutamı parmağına dolarsın)', '(Dizine elini koyarsın)', '(Sırtındaki fermuara dokunursun)',
        '(Onu duvara doğru yavaşça itersin)', '(Dudağının kenarına dokunursun)', '(Elini kalçasına kaydırırsın)', '(Kucağına çekersin)', '(Boynuna küçük bir öpücük kondurursun)'],
      good: ['(Ürperir, sana sokulur) 🥵', 'Fermuar mı? Burada olmaz… henüz 😈', '(Duvara yaslanır, nefesi hızlanır) 🔥', '(Kucağına oturur) rahat mı? 😏', 'Boynum… zayıf noktam 🥴',
        '(Dudağını parmağına değdirir) 😘', 'Biraz daha… 😳', '(Elini tutup bırakmaz) 💕', '(Kulağına) burada değil, birazdan 😈', 'Dokunuşun çok güzel 🥰'],
      meh: ['(Omzundaki eline bakar) hmm.', 'Bu kadarı yeter şimdilik.', '(Kucağından kalkar) acele etme 😅', 'Herkes bakıyor ama…', 'Daha değil.',
        '(Dizindeki elini yavaşça kaldırır)', 'Sakin ol kovboy 😄', 'Biraz geri çekil, nefes alayım', 'Belki sonra.', '(Gergin gülümser)'],
      bad: ['Kucağına mı? Sen kafayı yemişsin!', 'Elini kalçamdan çek!', 'Taciz ediyorsun şu an.', '(Tokat atar) 😡', 'Güvenlik!',
        'Arkadaşlarım seni görsün, rezil olursun.', 'Beni duvara itme!', 'Öpme beni!', 'Bu kadar yeter, gidiyorum.', 'Utanmaz!'] },
    crude: {
      me: ['Seni masaya yatırmak istiyorum', 'Bu gece bağıracak kadar zevk vereceğim sana', 'Rujunu bende bırakmanı istiyorum', 'Tanga mı, hiç mi? 😈', 'Yatakta nasıl birisin, merak ediyorum',
        'Seni sabaha kadar uyutmam', 'Tenini dudaklarımda hissetmek istiyorum', 'Bacaklarını omzumda düşünüyorum', 'Bu elbiseyi yırtmak istiyorum', 'Beni bu gece eve götür, gerisini bana bırak'],
      good: ['Tanga… siyah. Görmek ister misin? 😈', 'Bağırırsam komşular şikâyet eder 🥵', 'Yatakta mı? Kontrolü ben alırım 😏', 'Rujum sende kalsın, her yerinde 💋', 'Sabaha kadar mı? Sözünü tut 😈',
        'Elbiseyi yırtma, kolayca çıkıyor 😏', 'Bacaklarım omzunda… hayal etme, yaşa 🔥', 'Ben de seni istiyorum, saklamayacağım 🥵', 'Tenim seni bekliyor 😘', 'Konuşma, göster 😈'],
      meh: ['Biraz dur, kalbim yerinden çıkacak 😅', 'Bunu bu kadar rahat söylemen…', 'Ağzından çıkanı kulağın duyuyor mu? 😄', 'Hmm, belki.', 'Önce bana içki ısmarla 😏',
        'Fazla erken bunlar.', 'İlginç… ama emin değilim.', 'Konuşmak kolay.', 'Hayal kurmayı bırak 😅', 'Sakin, gece uzun.'],
      bad: ['Ne kadar kabasın!', 'Midem bulandı.', 'Senin gibilerden nefret ediyorum.', 'Bu nasıl bir terbiyesizlik?', 'Hemen uzaklaş benden.',
        'Annene de böyle mi konuşuyorsun?', 'Bir kadına böyle konuşulmaz!', 'Rezil!', 'Güvenliğe şikâyet edeceğim.', 'Bunu bir daha deneme.'] }
  };
  PT_ACTS.forEach(a => { const m = PT_MORE[a.k]; if (!m) return; a.me.push(...m.me); ['good', 'meh', 'bad'].forEach(r => a.r[r].push(...m[r])); });
  const PT_ASK = ['Buradan çıkalım mı? Bende ya da sende… 😏', 'Eve gidelim mi?', 'Gürültüden sıkıldım, beraber çıkalım mı?', 'Taksi çağırayım mı? İkimize 🚕', 'Bu geceyi başka yerde bitirelim mi?',
    'Senin ev yakın mı? 😏', 'Hadi kaçalım buradan', 'Sende bir kahve içelim mi? ☕', 'Sessiz bir yere gidelim, sadece ikimiz', 'Ceketini al, çıkıyoruz 😈', 'Beni evine davet etsen? 😏', 'Gecenin devamını sende mi yaşasak?', 'Burada konuşamıyoruz, sana gidelim mi?'];
  PT_YES.push('Sende değil, bende. Ev daha yakın 😏', 'Bekliyordum bunu sormanı 😈', 'Kahve mi? Tabii… kahve 😏☕', 'Hadi, arkadaşlarıma görünmeden çıkalım 🤫', 'Taksiyi ben çağırıyorum 🚕💨',
    'Elimi tut, çıkalım 💕', 'Evet… ama bu gece uyumak yok 😈', 'İkimiz de biliyorduk bunu 😏', 'Kapıda bekle, iki dakika 💋', 'Tamam, ama komşulara sessiz ol 🤭');
  PT_SOFT.push('Bu gece olmaz, yarın akşam? Yaz bana 💌', 'Bugün arkadaşlarımlayım, ama numaram sende 📱', 'Sabahki işim erken… mesajlaşalım mı? 😊', 'Acele etmeyelim, seni tanımak istiyorum 💕', 'Yarın ara, söz veriyorum açarım 📱',
    'İlk gece olmaz, kuralım bu 😉', 'Ne kadar istediğini görmek istiyorum, yaz bana 😏', 'Numaramı veriyorum, gerisi sende 💋', 'Bu gece değil ama yakında… 🔥', 'Biraz naz yapayım, al numaram 😘');
  PT_NO.push('Sen beni ne sandın?', 'Eve mi? Daha adını bile bilmiyorum!', 'Hiç şansın yok.', 'Bu kadar yeter, arkadaşlarımın yanına dönüyorum.', 'Rüyanda görürsün.',
    'Hayır, iyi geceler.', 'Benimle böyle konuşma.', 'Çok hızlısın, gitmem gerek.', 'Erkek arkadaşım var.', 'Teklifin için… hayır.');
  PT_BORED.push('Sıkıldım açıkçası, iyi geceler.', 'Telefonuma bakmam lazım, sonra görüşürüz.', 'Arkadaşım çağırıyor, kaçtım 👋', 'Bu sohbet bir yere varmıyor.', 'Ben pistteyim, sen burada kal.',
    'Uykum geldi, gidiyorum.', 'Başka biriyle sözüm var.', 'Yeter bu kadar.', 'Bir hava alayım, sonra belki.', 'Görüşürüz, eğlenmeye bak.');
  const ptStore = v => { try { if (v) localStorage.setItem('amor-stories:party', JSON.stringify(v)); return JSON.parse(localStorage.getItem('amor-stories:party') || '{}') || {}; } catch (e) { return v || {}; } };
  // gece 06:00'da değişir; 🎟️ Başka parti bir sonraki partiye geçer
  function ptNight() {
    const st = ptStore(), n = Math.floor((Date.now() - 6 * 36e5) / 864e5) * 100 + (st.shift || 0);
    if (st.night !== n) { st.night = n; st.gone = {}; ptStore(st); ui.pt = null; }
    if (!ui.pt || ui.pt.night !== n) ui.pt = { night: n, s: {} };
    return st;
  }
  // kayıtlı ilan kızının id'si değişse de (cmRid) aynı gece aynı kişiler
  const ptGuests = n => { const all = cmAll(); return cmPicks({ id: 'party' + n }, 'g', all.map(fnRid), 10).map(r => all.find(c => fnRid(c) === r)).filter(Boolean); };
  const ptParam = (c, l) => { const p = allParams().find(x => x.who !== 'me' && low(x.label) === l); return p ? paramVal(c, p) : 0; };
  function ptState(c) {
    const rid = fnRid(c), P = ui.pt;
    return P.s[rid] || (P.s[rid] = { ilgi: 8 + cmNum(c, 'pi' + P.night, 15) + (byId(c.id) ? Math.round(ptParam(c, 'aşk') / 4) : 0), sabir: 7 + cmNum(c, 'ps' + P.night, 3), uses: {}, log: [], turn: 0 });
  }
  const ptMood = v => v < 15 ? '😒 Sıkılıyor' : v < 35 ? '😐 Mesafeli' : v < 55 ? '🙂 Isınıyor' : v < 75 ? '😊 Hoşlanıyor' : '😍 Sana kapılmış';
  const ptMul = (c, tone) => persOf(c).reduce((m, t) => m * ((PT_PERS[t] || {})[tone] != null ? PT_PERS[t][tone] : 1), 1);
  function renderParty(box) {
    clearInterval(ui.ptT);
    const root = box || view, again = () => renderParty(box);
    const st = ptNight(), n = ui.pt.night, gone = st.gone || {}, venue = PT_VENUES[n % PT_VENUES.length];
    const guests = ptGuests(n), here = guests.filter(c => !gone[fnRid(c)]);
    const card = (c, i) => {
      const col = i % 4, row = Math.floor(i / 4), h = k => cmNum({ id: fnRid(c) + n }, k, 100);
      return `<button type="button" class="pt-guest" data-pt="${esc(c.id)}" style="--x:${2 + col * 23 + h('x') / 25}%;--y:${5 + row * 31 + h('y') / 14}%;--dx:${(h('dx') - 50) / 2}px;--dy:${(h('dy') - 50) / 3}px;--d:${7 + h('d') / 10}s;--dl:-${h('dl') / 10}s;--mtbg:${esc(grad(c))}">
        <span class="pt-pic">${c.photo ? `<img src="${esc(c.photo)}" alt="" loading="lazy" onerror="this.remove()">` : `<span class="mt-ini">${esc((c.name || '?')[0])}</span>`}</span>
        <b>${esc((c.name || 'İsimsiz').split(' ')[0])}</b><small>${ptSite(c) ? ptMood(ptSite(c).site.ilgi).split(' ')[0] : ptIsHw(n) ? ptHwRole(c, n)[1] : ptIsCos(n) ? ptCosRole(c, n)[1] : '💃'}</small><i class="pt-bub"></i></button>`;
    };
    const left = guests.filter(c => gone[fnRid(c)]);
    const body = `
      <div class="ws-hero pt-hero"><h1>${ptIsHw(n) ? '🎃' : ptIsCos(n) ? '🎭' : '🎉'} ${esc(venue)}</h1><p>Bu gece ${here.length} kişi pistte${ptIsHw(n) || ptIsCos(n) ? ' · hepsi kostümlü, eve giderseniz sohbet rolüyle başlar' : ''} · birine dokun, yanına git</p></div>
      <div class="pt-floor"><span class="pt-ball">🪩</span><span class="pt-dj">🎧 DJ</span><i class="pt-beam a"></i><i class="pt-beam b"></i><i class="pt-beam c"></i>
        ${here.map(card).join('')}${here.length ? '' : '<p class="pt-empty">Pist boşaldı… başka bir partiye geç 🎟️</p>'}</div>
      ${left.length ? `<div class="pt-left"><h3>Bu gece</h3>${left.map(c => { const g = gone[fnRid(c)]; return `<div class="pt-lrow">${avatar(c, 34)}<b>${esc(c.name.split(' ')[0])}</b>
        <small>${g === 'ev' ? '🏠 Beraber çıktınız' : g === 'zar' ? '🎲 Zarda kazandın' : g === 'num' ? '📱 Numarasını verdi' : '🚶‍♀️ Gitti'}</small></div>`; }).join('')}</div>` : ''}
      <div class="pt-acts0"><button type="button" class="btn ghost" id="ptNext">🎟️ Başka partiye git</button>${ptIsHw(n) ? '' : ' <button type="button" class="btn ghost" id="ptHw">🎃 Halloween partisi</button>'}${ptIsCos(n) ? '' : ' <button type="button" class="btn ghost" id="ptCos">🎭 Kostüm partisi</button>'}</div>`;
    root.innerHTML = box ? `<div class="ws-site ws-party"><div class="ct-pt-top"><b>🪩 Gece Kulübü</b><button type="button" class="ct-x" data-ptclose aria-label="Kapat">✕</button></div>${body}</div>`
      : wsPage('party', 'Carmen<i>Party</i>', '🏙️ Şehir · Gece Kulübü', '#/sehir', body);
    root.querySelector('.pt-floor').onclick = e => { const b = e.target.closest('[data-pt]'); if (b) ptStart(cmFind(b.dataset.pt)); };
    $('#ptNext').onclick = () => { const s = ptStore(); s.shift = ((s.shift || 0) + 1) % 100; ptStore(s); again(); };
    // 🎃 doğrudan Halloween partisine: kaydırma, gecenin mekanı Halloween Night olacak şekilde ayarlanır
    const hwb = $('#ptHw');
    if (hwb) hwb.onclick = () => { const s = ptStore(), base = n - (s.shift || 0), L = PT_VENUES.length; s.shift = ((PT_HW - base % L) % L + L) % L; ptStore(s); again(); };
    const csb = $('#ptCos');
    if (csb) csb.onclick = () => { const s = ptStore(), base = n - (s.shift || 0), L = PT_VENUES.length; s.shift = ((PT_COS - base % L) % L + L) % L; ptStore(s); again(); };
    // pistte arada biri konuşuyor / gülüyor
    ui.ptT = setInterval(() => {
      const all = root.querySelectorAll('.pt-guest .pt-bub');
      if (!all.length || !document.body.contains(all[0])) return clearInterval(ui.ptT);
      const el = all[Math.floor(Math.random() * all.length)];
      el.textContent = pick(PT_TALK); el.classList.remove('go'); void el.offsetWidth; el.classList.add('go');
    }, 1800);
  }
  /* 💬 Partide konuşma ana sohbette: kıza dokununca (o gece açık konuşması varsa ona) thread açılır,
   * th.site = { k: 'pt', night, venue, ilgi, sabir, uses, turn, dice, diced, done }. Şeritte ilgi/sabır + teklifler, 🎲 zar, 🏠 eve gidelim mi?
   * Giderse / numara verirse görüşme biter (sohbet mesajlaşma olarak sürer); eve gidince ya da zarda kazanınca aynı sohbette 📍 sahne başlar */
  const ptSite = c => byId(c.id) && ui.pt && threadsOf(c).find(t => t.site && t.site.k === 'pt' && t.site.night === ui.pt.night);
  const ptGone = (c, kind) => { const st = ptStore(); st.gone = { ...(st.gone || {}), [fnRid(c)]: kind }; ptStore(st); };
  function ptStart(c0) {
    if (!c0) return;
    const n = ui.pt.night, ex = ptSite(c0);
    if (ex) { location.hash = `#/chat/${ex.id}`; return; }
    const S0 = ptState(c0), c = cmAdopt(c0, 'pt'), first = (c.name || 'O').split(' ')[0], venue = PT_VENUES[n % PT_VENUES.length], now = Date.now();
    const t = newThread(c, 'CarmenParty');
    t.site = { k: 'pt', night: n, venue, ilgi: S0.ilgi, sabir: S0.sabir, uses: {}, turn: 0 };
    msgsOf(t).push({ id: Store.uid(), from: 'sys', ts: now, text: `🕰️ 23:30 · ${ptIsHw(n) ? '🎃' : ptIsCos(n) ? '🎭' : '🎉'} ${venue} · ${first} pistte dans ediyor. Ne yapacaksın?`,
      scene: { place: 'bar', icon: '🎉', name: venue, hint: `${first} pistte dans ediyor; müzik yüksek, ışıklar dönüyor` } });
    t.clock = { start: 23 * 60 + 30, done: 0 };
    save();
    location.hash = `#/chat/${t.id}`;
  }
  const ptTaxiOk = () => !realOn() || (S().user.money != null ? +S().user.money : START_MONEY) >= PT_TAXI;
  const PT_DIE = '⚀⚁⚂⚃⚄⚅', ptRoll2 = () => [1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6)], ptDieTx = ([a, b]) => `${PT_DIE[a - 1]}${PT_DIE[b - 1]} = ${a + b}`;
  function ptBar(c, th) {
    const S = th.site, g = S.dice, first = (c.name || 'O').split(' ')[0], sab = Math.max(0, S.sabir);
    const btn = (k, ic, t, hot) => `<button type="button" data-sact="${k}"${hot ? ' class="hot"' : ''}>${ic} ${esc(t)}</button>`;
    return `<div class="site-steps">${ptIsHw(S.night) ? '🎃' : ptIsCos(S.night) ? '🎭' : '🎉'} ${esc(S.venue)} · 💗 <span>${esc(ptMood(S.ilgi))}</span> · ⏳ ${'●'.repeat(sab)}${'○'.repeat(Math.max(0, 9 - sab))}</div>
      ${g ? `<small class="site-sum">🎲 ${g.extra ? 'Uzatma turu' : `Tur ${Math.min(g.r + 1, 3)}/3`} · Sen ${g.me} – ${g.her} ${esc(first)}</small>` : ''}
      <div class="site-qa">${g ? btn('roll', '🎲', g.extra ? 'Uzatma atışı' : g.r >= 2 ? 'Son atış' : 'Zar at', 1)
        : PT_ACTS.map(a => btn(a.k, a.ic, a.t)).join('') + (S.diced ? '' : btn('dice', '🎲', 'Zar oyna')) + btn('home', '🏠', 'Eve gidelim mi?', 1)}</div>`;
  }
  function ptAct(c, th, k, v, api) {
    const S = th.site, first = (c.name || 'O').split(' ')[0], pers = persOf(c);
    const gone = kind => { ptGone(c, kind); S.done = 1; return { sys: kind === 'num' ? `📱 ${first} numarasını verdi.` : `🚶‍♀️ ${first} yanından ayrıldı.` }; };
    if (k === 'dice') { S.dice = { r: 0, me: 0, her: 0 }; return api.say(pick(['Zar atalım mı? Kazanırsam benimle oturursun 🎲', 'Bir oyun: üç tur zar, kim fazla atarsa 😏', 'Şansımı deneyeyim mi? 🎲']), [pick(PT_DICE.start)]); }
    if (k === 'roll') {
      const g = S.dice; if (!g) return;
      const mine = ptRoll2(), hers = ptRoll2();
      g.r++; g.me += mine[0] + mine[1]; g.her += hers[0] + hers[1];
      const diff = g.her - g.me, done = g.r >= 3 && diff !== 0, d66 = x => x[0] === 6 && x[1] === 6, d11 = x => x[0] === 1 && x[1] === 1;
      const me = `🎲 ${ptDieTx(mine)}`, roll = { sys: `🎲 ${first}: ${ptDieTx(hers)} · Sen ${g.me} – ${g.her} ${first}` };
      if (done) { S.diced = 1; S.dice = null; }
      if (done && diff > 0) return api.say(me, [roll, pick(PT_DICE.lose), gone('red')]);
      if (done) { const sc = { me: g.me, her: g.her }; S.done = 1; return api.say(me, [roll, pick(PT_DICE.win)], () => { ptOut(c, th, 'zar', sc); api.render(); }); }
      if (g.r >= 3) g.extra = true;
      const pool = g.extra ? PT_DICE.extra : d66(mine) ? PT_DICE.me66 : d11(mine) ? PT_DICE.me11 : d66(hers) ? PT_DICE.her66
        : diff >= 4 ? PT_DICE.lead : diff > 0 ? PT_DICE.leadS : diff === 0 ? PT_DICE.tie : diff > -4 ? PT_DICE.behindS : PT_DICE.behind;
      return api.say(me, [roll, pick(pool) + (!g.extra && g.r === 2 ? ' ' + pick(PT_DICE.last) : '')]);
    }
    // 🌿 Gerçekçi Mod: içki ve eve dönüş taksisi bakiyeden (taksi kabul edince ödenir; önceden yetiyor mu bakılır)
    if (k === 'drink' && !realPay(PT_DRINK, `🍸 CarmenParty · ${first}'e içki`)) return;
    if (k === 'home' && !ptTaxiOk()) return notify(`Eve dönüş taksisi için ${cmTl(PT_TAXI)} gerekli`, '💸');
    S.turn++;
    if (k === 'home') {
      const p = Math.max(.02, Math.min(.95, (S.ilgi - 35) / 55 + pers.reduce((s, t) => s + (PT_HOME[t] || 0), 0) - (S.turn < 4 ? .3 : 0)));
      if (Math.random() < p) { S.done = 1; return api.say(pick(PT_ASK), [pick(PT_YES), { sys: '🏠 Kabul etti!' }], () => { ptOut(c, th, 'ev'); api.render(); }); }
      return api.say(pick(PT_ASK), S.ilgi >= 55 ? [pick(PT_SOFT), gone('num')] : [pick(PT_NO), gone('red')]);
    }
    const a = PT_ACTS.find(x => x.k === k);
    if (!a) return;
    const used = S.uses[k] || 0;
    S.uses[k] = used + 1;
    let d = a.g * ptMul(c, a.tone) / (1 + used * .8) + (Math.random() * 6 - 3);
    if (a.need && S.ilgi < a.need) d = -12 - Math.random() * 8;
    d = Math.round(d);
    const res = d >= 8 ? 'good' : d >= 2 ? 'meh' : 'bad';
    S.ilgi = Math.max(-20, Math.min(100, S.ilgi + d));
    S.sabir -= res === 'bad' ? 2 : res === 'meh' ? 1 : 0;
    if (res === 'good' && S.turn % 3 === 0) S.sabir--;
    const t = pick(a.r[res]).replace('{job}', c.job || 'Serbest').replace('{city}', c.city || 'İstanbul');
    if (S.ilgi < 0 || (a.tone === 'kaba' && d <= -15)) return api.say(pick(a.me), [t, gone('red')]);
    if (S.sabir <= 0) return api.say(pick(a.me), [t, pick(PT_BORED), gone('red')]);
    api.say(pick(a.me), [t, { sys: `${d > 0 ? '💗 +' + d : d < 0 ? '💔 ' + d : '·'} ilgi` }]);
  }
  // 🏠 beraber çıktınız (taksi ödenir) / 🎲 zarda kazandın: aynı sohbette sahne + (Halloween / kostüm rolü ya da) ilk cümlesi
  function ptOut(c, th, kind, sc) {
    const S = th.site, n = S.night, first = (c.name || 'O').split(' ')[0], now = Date.now(), ev = kind === 'ev';
    if (ev) realPay(PT_TAXI, `🚕 CarmenParty · ${first} ile eve taksi`);
    ptGone(c, kind);
    msgsOf(th).push(ev ? { id: Store.uid(), from: 'sys', ts: now, text: `🕰️ 01:30 · ${ptIsHw(n) ? '🎃' : '🎉'} ${S.venue}'dan beraber çıktınız`, scene: { place: 'salon', icon: '🛋️', name: `${first}'in evi`, hint: ptIsHw(n) ? 'Halloween partisinden yeni geldiniz, kostümü hâlâ üstünde' : ptIsCos(n) ? 'Kostüm partisinden yeni geldiniz, rolünden hâlâ çıkmadı' : 'Partiden yeni geldiniz, müzik hâlâ kulağınızda' } }
      : { id: Store.uid(), from: 'sys', ts: now, text: `🕰️ 01:00 · 🎲 ${S.venue}'da zar oyununu ${sc.me}–${sc.her} kazandın`, scene: { place: 'bar', icon: '🎲', name: S.venue, hint: `Zar masası · ${first} hâlâ şaşkın` } });
    if (ptIsHw(n)) ptHwStart(c, th, n, now + 1);
    else if (ptIsCos(n)) ptCosStart(c, th, n, now + 1);
    else msgsOf(th).push({ id: Store.uid(), from: 'her', ts: now + 1, text: pick(ev ? PT_GREET : PT_DICE.chat) });
    th.clock = { start: ev ? 90 : 60, done: 0 };
    if (ev) { cmParam(c, 'aşk', 3); cmParam(c, 'şehvet', Math.round(S.ilgi / 8)); } else { cmParam(c, 'aşk', 2); cmParam(c, 'şehvet', Math.round(Math.max(0, S.ilgi) / 10)); }
    S.done = 1;
    save();
    sfx('match');
  }
  /* 💁 Yardımcı karakter (Lia): sol altta kartının ucu görünür; dokununca bulunduğun sayfanın kurallarını adım adım anlatır.
   * Sohbette ucu görünmez, ⋯ Diğer → 💁 Yardım ile açılır. Küçültme bu tarayıcıda hatırlanır */
  const HELPER = { name: 'Lia', role: 'Yardımcın' };
  const HELP = {
    home: ['Merhaba! Ben Lia 💁‍♀️ Burada yapay zeka yok: hikayeyi sen yazarsın, iki tarafı da.', '💘 <b>Eşleş</b> kartı eşleşme sayfasını açar: rastgele kızları sağa kaydır (💘) → kaydedilir ve sohbet açılır, sola kaydır (✕) → sıradaki.', '💬 <b>Chat</b> sohbetlerin, 🎬 <b>Monia</b> hikayelerin, ✨ <b>Oluştur</b> kendi karakterini yapman için.', '🌐 <b>İnternet</b> kartında on bir site var: ilanlar, abonelik, sosyal medya, dizi-film, otel, canlı yayın, parti, mağaza, iş, klinik, itiraf.', 'Sağ üstteki 🎲 kartların fotoğraflarını değiştirir.'],
    messages: ['Üstteki yuvarlak avatarlardan birine dokun: son sohbetine gider, yoksa yenisini açar.', 'Bir sohbete <b>basılı tut</b>: sabitle (en fazla 4), adını değiştir ya da sil.', '👥 <b>Yeni grup</b> ile birden çok karakterle aynı sohbeti yazabilirsin.'],
    chat: ['Alttaki avatara dokunarak <b>kimin yazdığını</b> seç: sen sağda, karakter solda. ⇄ Sırayla açıksa taraf her mesajdan sonra değişir.', '<b>#</b> yazınca olaylar çıkar (ör. <b>#cowg</b> → Enter). Olay senin mesajın olur, 🎲 sonucu karakterden gelir.', 'Sonuçlar 📊 parametreleri ve 🔘 durumları değiştirir. Üstteki 📊 kart ve sağ üstteki 🙋 barlar anlık gösterir.', 'Bir mesaja dokunarak düzenle, tepki ver ya da cevapla. ↶ son değişikliği geri alır.', '🤖 Bot modu açıksa karakter bot kurallarına göre cevap verir; kuralın 🎲 sonucu da uygulanır.', '💁‍♀️ Altta ben de varım: sıradaki adımı ve tetiklenen olaylara göre öneriler veririm. Bir öneriye dokun, olay yazılsın. ✕ ya da ⋯ Diğer → <b>Lia önerileri</b> ile kapat / aç.',
      '📜 <b>Olay</b> sekmelerle açılır: 🍷 Drinks, 💋 Isınma, 👗 Soyunma, 🔥 Pozisyon, 📍 Mekân… 🎯 Şimdi satırı sohbetin şu anına göre öneri verir.',
      '📍 <b>Mekan</b> ile yeri seç ya da değiştir. Araba, duş, mutfak, asansör gibi olaylar ve "Masaya uzandı", "Odaya girdi" gibi 📍 Mekanda anları sadece o mekandayken görünür.',
      '👗 "Üstünü çıkar", "striptiz yap", "giyin" komutları ya da 👗 Soyunma olayları kıyafeti parça parça çıkarır. Altı üstündeyken önden / arkadan pozisyona geçersen önce kendisi soyunur.'],
    create: ['🎲 <b>Hepsi</b> rastgele bir karakter kurar; her bölümün kendi 🎲 düğmesi de var.', '📏 <b>Kurallar</b>: bir özellik varken olamayacakları belirler (ör. Virgo → Loose olamaz). Kurala aykırı seçenek soluk görünür ve seçilemez.', '❤️ Sevdiği / 💔 sevmediği olaylar sadece <b>event</b> etiketli kategorilerden seçilir.', '🧩 Ek özellikler: Hamile, Bakire gibi aç/kapa durumlar burada; sohbetteki olaylar bunları değiştirebilir.'],
    hikayeler: ['🎲 <b>Senaryo üret</b> zaman, mekan ve olaylardan hazır bir hikaye kurar.', '▶️ <b>Başlat</b> yeni bir sohbet açar; olaylar sohbette sırayla 📜 kart olarak gelir.', 'Oynanan hikayelerde 💬 <b>Devam et</b> kaldığın yere götürür.'],
    monia: ['Monia Paneli olayların ve senaryoların merkezi. Olaylar kategorilerde durur.', 'Bir olaya dokununca editörü açılır: renk, emoji, 🪜 alt dereceler, 🎲 sonuçlar, ⚡ olunca etkileri.', 'Kategoriye <b>event</b> etiketi verirsen sohbette üstte çıkar ve sevdiği / sevmediği listelerinde seçilir. <b>if</b> etiketi şart seçiminde üstte çıkar.', '<b>event</b> etiketli bir kategoriden olay olunca karakterin 🔘 Bakire durumu Hayır olur.'],
    olay: ['🎲 Sonuçların yüzdesi toplam %100\'ü geçmesin; eksik kalan kısım "sonuç yok" demek.', '🔒 Şart tutmazsa sonuç engellenir; ⭐ varsayılan sonuç o zaman devreye girer.', '↪ Sonraki olay seçersen o sonuç çıkınca seçtiğin olay hemen ardından gelir.', '⧉ çoğaltır, 📋 kopyalar; kopyaladığını başka olaya 📥 yapıştırırsın.'],
    sonuc: ['🎲 Her olayın sonucu yüzdelere göre seçilir; toplam %100\'den azsa kalanı "sonuç yok".', '📈 Sonuç parametreyi artırır / azaltır, 🔘 durumu Evet / Hayır yapar. Metne <b>{+Aşk}</b> gibi özel kelime de yazabilirsin.', '🔒 Şart tutmazsa sonuç engellenir; ⭐ varsayılan sonuç devreye girer.', '⚡ Eşik olayları: bir değer sınırı geçince olay kendiliğinden gelir.', '🙋 "Ben" parametreleri (ör. Zevk) sende tutulur ve sohbette sağ üstte bar olarak görünür.', '🔗 Ortak sonuç: birden çok olay aynı sonuçları paylaşır. 🤖 Bot kuralları da sonuç üretebilir.', 'Değişiklikler 💾 <b>Kaydet</b>\'e basınca geçerli olur.'],
    gruplar: ['🧺 Grup birden çok olayı bir arada tutar; olay seçerken grubu seçince içindekilerin hepsi gelir.'],
    kategoriler: ['Adını, simgesini, ▲▼ sırasını ve 🏷️ etiketlerini değiştir. Kategoriler ilk etiketlerine göre gruplanır.', '<b>event</b>: sohbette üstte + sevdiği / sevmediği. <b>if</b>: şartlarda üstte. Küçük harfle yaz!'],
    kurallar: ['Her kural: "Eğer şu varsa → şunlar olamaz". Tüm karakterler için geçerlidir.', '"Eğer"e birden çok şart ekle. Aradaki <b>ve</b>\'ye dokununca <b>veya</b> olur: "ve"ler birlikte tutmalı, "veya" ile ayrılanlardan biri yeter (ör. Virgo ve Hamile <b>veya</b> Bakire).', '🧺 Küme: <b>✅ Diğer tüm izinler</b> = şartta olmayan bütün izinler olamaz (ör. ✅ Nothing ise başka hiçbir şeye izin vermez).', 'Olaylar da kurala girer: <b>✅ X</b> olamaz = X\'e izin veremez (izin vermediklerine geçer), <b>🚫 X</b> olamaz = X\'i reddedemez.', 'Kurala uymayan karakterler kartta ⚠️ ile görünür; ✅/🚫 izinler kendiliğinden düzelir, özellikleri düzeltmek sana kalmış.'],
    bot: ['Bot kuralları bir kelime geçince karakterin ne cevap vereceğini belirler.', 'Bir kuralın 🎲 sonucunu Sebep-Sonuç → 🤖 kartından eklersin.', 'Bot editörü sadece <b>yerel-duzenleme.bat</b> ile açınca çalışır.'],
    me: ['Burada adın, fotoğrafın, 🎵 müzik, ⚙️ ayarlar ve 💾 yedek var.', '💾 Veri → <b>Yedekle</b> ile her şeyi dosyaya alırsın. Sistem kaydı yerel düzenlemede eklediklerini dosyaya yazar.', '⚙️ Ayarlar → 📏 Oluştur kuralları paneline buradan da gidebilirsin.', '⚙️ Ayarlar → 🌙 <b>Tema</b>: Açık, Koyu ya da telefonunun temasına uyan Sistem.'],
    p: ['Profilde karakterin sohbetleri, albümü ve 🔘 durumları var. ✏️ ile düzenlersin.'],
    internet: ['🌐 On dört site var; hepsi senin karakterlerine bağlı.', 'Bir ilan kızına mesaj atınca, rezervasyon ya da sipariş yapınca karakterlerine eklenir.', 'Sağ üstteki ❓ her sitenin kitap bölümünü açar.'],
    carmen: ['🌹 İlanlarda kondom şartı, seanslar ve yorumlar var.', '👑 VIP ilanlar 2,5 kat pahalı.', '📞 Ön görüşme: seans, yer ve saatte anlaşın; sohbet o mekanda, o saatte başlar.'],
    fans: ['🫦 Abone olunca kilitli gönderiler açılır.', '📢 Haftanın kostümü: aboneysen "Bu kostümle yaz" giydirip sohbeti açar. 📸 Foto setleri gardıroba girer.'],
    otel: ['🏨 Mekan, saat ve süre seç: sohbet 📍 mekan kartı ve 🕰️ o saatle başlar.'],
    canli: ['🎥 Bahşiş tutarına göre dans, Show, kostüm, oyuncak; 1000 ₺ özel yayın sohbeti açar.', '200 ₺ ve üstü ❤️ Aşk +1.'],
    parti: ['🎉 Pistte dans eden bir kıza dokun: yanına gidersin.', '💫 Kişiliğine uyan teklifler 💗 İlgi\'yi artırır; utangaç birine "Açık konuş" ters teper. Aynı teklifi tekrarlamak etkisini düşürür.', '⏳ Sabrı biterse ya da kaba davranırsan gider. 🏠 Eve gidelim mi? için önce ilgisini yükselt; kabul ederse onun evinde sohbet açılır.'],
    shop: ['🛍️ Sepete ekle, kime gideceğini seç. Kargo gelince sohbette "Paketin geldi, açayım mı? 😏"', 'Oyuncaklar ⚡ kısayola olay olur, giyim gardıroba girer.'],
    is: ['💼 Başvurunca mülakat sohbeti açılır; rol olayı ⚡ kısayolda, karakter rolün kıyafetini giyer.'],
    klinik: ['🩺 Döngü takvimi ve hamilelik haftası; zaman 🕰️ sohbet saatiyle ilerler.'],
    flix: ['🍿 Bir film ya da dizi seç, ▶ Oynat: hikaye yazışma olarak sırayla akar.', '⏸ duraklat, 1x/2x/3x hız, ⏭ hepsini göster. Dizide bölüm bitince sonraki kendiliğinden başlar.', '💬 Rolü oyna: başroldeki kızla o hikayeyi sohbette yaşarsın.', '🎨 Kendi yapımın: Monia → 🍿 Flix stüdyosu. Satır satır yaz ya da 🎲 bir konudan otomatik başlat.'],
    oyun: ['🎮 Problematic Subjects: hanımefendinin ricasını oku, en fazla 3 hareket seç, ✨ Uygula; 🎬 ara sahnede hareketler oynanır, sonda nereye boşalacağını seçersin.', '⭐ En sevdiği ×3, ricasına uyan +%50, yavaş yavaş tırmanma kombosu +%15.', '📦 Gün sonunda kutu aç; 📱 mesajlara bak, bazıları easter egg 🥚'],
    gram: ['📸 Akışta takip ettiklerin önce. Fotoğrafa iki kez dokun: ❤️ beğen.', '💬 Yorum yaz, o da cevap verir. Hikayeye yanıt ya da ✈️ DM sohbet açar.', 'Kayıtlı karakterin ilk gönderisi sohbette yaşadıklarınıza göre değişir 😏'],
    itiraf: ['🎭 İsimsiz itiraflar; her açılışta sıra karışık. 🎲 Karıştır ile yeniden.', '✍️ En üstteki kutudan sen de itiraf yaz; ✍️ Benimkiler sekmesinde durur.', 'Kadın / erkek, uzun / kısa diye süz; 🔥😂😳 ile tepki ver.'],
    choise: ['👑 4, 8, 16 ya da 32 kişilik turnuva seç. Her maçta iki kız teklif sunar.', '🤍 Her tercihinde ikisi de birer teklif ekler; maç başına en fazla 2 ek teklif.', '✅ Onayla: diğeri elenir. Şampiyon 💬 Mesaj at ile verdiği sözlerle sohbeti açar.'],
    creative: ['✨ Kategori seç: her olayın altında mekan, tempo, duyular, rol, açı, oyun kuralı türevleri ve bir 🔀 zincir.', '➕ beğendiğin türevi Monia\'ya yeni olay olarak ekler (aynı kategori). 💡 Yepyeni fikirlerde kategoriyi sen seçersin.', '🧪 İcat makinesi sıfırdan olay kurar; ❤️ Forward / 🍑 Backward / 💋 Foreplay seç. ✍️ Kendin yaz: 🔑 kelimelerden kur ya da olduğu gibi ekle.', '🎭 Role-play paneli rol çifti + mekan + bahane icat eder; ✍️ Ekle panelinden parçalarını ekle.'],
    guide: ['🧭 Eski ❓ Yardım burada: 📚 kitaplar kaldığın yerden açılır.', '🧪 Bot deneyinde sohbete dokunmadan bir mesajın bütün olası cevaplarını gör.', '📜 Olay rehberi hangi olayın nasıl tetiklendiğini anlatır.']
  };
  // her sayfanın kitaptaki bölümü (Lia "📖 Kitapta oku" ile oraya götürür)
  const HELP_BOOK = { home: 'Sohbetin temelleri', messages: 'Sohbetin temelleri', chat: 'İdeal bir seans', create: 'İzinler ve kurallar', hikayeler: 'Sohbetin temelleri',
    monia: 'Olaylar ve sonuçlar', olay: 'Olaylar ve sonuçlar', sonuc: 'Eşik olayları', gruplar: 'Ortak sonuçlar ve etiketler', kategoriler: 'Ortak sonuçlar ve etiketler',
    kurallar: 'İzinler ve kurallar', bot: 'Olaylar ve sonuçlar', me: 'Kayıt ve kurulumlar', p: 'Parametreler ve durumlar',
    internet: 'İnternet nedir?', carmen: 'Carmen.com', fans: 'CarmenFans', otel: 'CarmenStay', canli: 'CarmenLive', parti: 'CarmenParty', shop: 'CarmenShop', is: 'CarmenJobs', klinik: 'CarmenKlinik', itiraf: 'Confessly', creative: 'CarmenCreative', flix: 'CarmenFlix', gram: 'Carmentagram', oyun: 'Problematic Subjects', choise: 'CarmenChoise',
    gothic: 'Gothic.com', meisove: 'Meisove.com', booble: 'Booble', okul: 'CarmenSchool', sehir: 'CarmenCity', kesinti: 'Kesintiler', halloween: 'Halloween', station: 'CarmenStation', hub: 'CarmenHub' };
  // bölüm adı → [kitap, bölüm] (bütün kitaplarda arar)
  const bookIdx = title => { for (const b of BOOKS) { const i = b.chapters.findIndex(c => c.title === title); if (i >= 0) return [b.id, i]; } return ['carmen', 0]; };
  // Lia'nın fotoğrafı: resim havuzundan hep aynısı
  const liaAva = () => { const pool = homePool(), pic = pool.length ? pool[+sysHash('helper-lia') % pool.length] : ''; return pic ? `<img src="${esc(pic)}" alt="">` : '💁‍♀️'; };
  // 💁‍♀️ sohbette Lia önerileri (açık / kapalı, bu tarayıcıda)
  const interruptsOn = v => { try { if (v != null) localStorage.setItem('amor-stories:interrupts', v ? '1' : '0'); return localStorage.getItem('amor-stories:interrupts') !== '0'; } catch (e) { return true; } };
  // 📰 durum kartları: 0 kapalı · 1 az (varsayılan) · 2 çok
  const stNoteLvl = v => { try { if (v != null) localStorage.setItem('amor-stories:stnote', String(v)); const s = localStorage.getItem('amor-stories:stnote'); return s == null ? 1 : +s || 0; } catch (e) { return 1; } };
  const modeMusicOn = v => { try { if (v != null) localStorage.setItem('amor-stories:modemusic', v ? '1' : '0'); return localStorage.getItem('amor-stories:modemusic') !== '0'; } catch (e) { return true; } };
  const quickOn = v => { try { if (v != null) localStorage.setItem('amor-stories:quick', v ? '1' : '0'); return localStorage.getItem('amor-stories:quick') !== '0'; } catch (e) { return true; } };
  const scoreOn = v => { try { if (v != null) localStorage.setItem('amor-stories:botscore', v ? '1' : '0'); return localStorage.getItem('amor-stories:botscore') === '1'; } catch (e) { return false; } };
  // 🌙 tema: light | dark | auto (sistem). index.html başındaki betik açılışta uygular; burada değişince ve sistem teması değişince
  const themePref = v => { try { if (v != null) localStorage.setItem('amor-stories:theme', v); return localStorage.getItem('amor-stories:theme') || 'light'; } catch (e) { return 'light'; } };
  // 🏠 Ana menü renk teması: carmen (varsayılan) | fr (🇫🇷 Français)
  const homeThemePref = v => { try { if (v != null) localStorage.setItem('amor-stories:hometheme', v); return localStorage.getItem('amor-stories:hometheme') || 'carmen'; } catch (e) { return 'carmen'; } };
  /* 🎌 Anime renk teması (data-skin="anime"): sakura pembesi, lavanta, gök mavisi; manga noktalı doku, yuvarlak yazı, kalın mürekkep konturlu ve gölgesi kaydırılmış
   * kartlar / düğmeler (manga panosu), geçişli logo; koyu modda mor-lacivert gece. CSS burada (stories.css → dark.css üretimine dokunmadan), ilk seçimde <head>'e eklenir */
  const ANIME_SKIN_CSS = `
    html[data-skin="anime"] { --pink: #ff4f9a; --pink-soft: #ffe3f0; --purple: #7b5cff; --purple-2: #a48bff; --purple-soft: #efeaff; --green: #22b07d; --teal: #29b6f6; --coral: #ff7a8a; --sunset: #ffb74d;
      --bg: #fff6fb; --card: #ffffff; --text: #2a1f3d; --muted: #7a6b8f; --line: #f0d3e4; --chip: #fdeaf4; --an-ink: #3a1a5a;
      --grad: linear-gradient(135deg, #ff6fb5, #a46bff 55%, #4fc3ff); --an-round: 'M PLUS Rounded 1c', 'Nunito', 'Varela Round', 'Quicksand', system-ui, sans-serif;
      --an-dots: radial-gradient(rgba(255, 111, 181, .13) 1.2px, transparent 1.6px) 0 0 / 12px 12px;
      --chat-bg: radial-gradient(rgba(255, 111, 181, .16) 1.2px, transparent 1.6px) 0 0 / 12px 12px, linear-gradient(165deg, #ffe6f2 0%, #f1e8ff 50%, #e3f4ff 100%); }
    html[data-skin="anime"][data-theme="dark"] { --pink: #ff6fb5; --pink-soft: #3d1733; --purple: #b49cff; --purple-2: #cbbaff; --purple-soft: #2b2152; --green: #4fd8a4; --teal: #6fd0ff;
      --bg: #150f28; --card: #21173d; --text: #fbefff; --muted: #b9a8d6; --line: #3a2a63; --chip: #2b1f4d; --an-ink: #ffb6dc;
      --chat-bg: radial-gradient(rgba(255, 111, 181, .14) 1.2px, transparent 1.6px) 0 0 / 12px 12px, linear-gradient(165deg, #2a1236 0%, #1a1540 50%, #0e1f3a 100%); }
    html[data-skin="anime"] :is(body, .app) { background: var(--an-dots), linear-gradient(165deg, #ffe9f4, #f3ecff 50%, #e8f6ff); background-attachment: fixed; }
    html[data-skin="anime"][data-theme="dark"] :is(body, .app) { background: var(--an-dots), linear-gradient(165deg, #241233, #17143a 50%, #0f1d36); background-attachment: fixed; }
    html[data-skin="anime"] body { font-family: var(--an-round); }
    html[data-skin="anime"] :is(h1, h2, h3, .h-title, .sec-title) { font-family: var(--an-round); font-weight: 800; letter-spacing: .2px; }
    html[data-skin="anime"] :is(.logo, .nav .nav-brand) { font-family: var(--an-round); font-weight: 900; background: var(--grad); -webkit-background-clip: text; background-clip: text; color: transparent; -webkit-text-stroke: .6px #fff; filter: drop-shadow(0 1.5px 0 var(--an-ink)); }
    html[data-skin="anime"] .card { border-radius: 18px; border: 2px solid var(--line); box-shadow: 3px 3px 0 color-mix(in srgb, var(--an-ink) 18%, transparent); }
    html[data-skin="anime"] :is(.pg-hero, .hl-card) { background: radial-gradient(rgba(255, 255, 255, .22) 1.3px, transparent 1.8px) 0 0 / 11px 11px, var(--grad); border-radius: 22px; border: 2px solid var(--an-ink); box-shadow: 4px 4px 0 var(--an-ink); }
    html[data-skin="anime"] :is(.pg-hero, .hl-card) :is(h1, h2, h3) { color: #fff; text-shadow: 2px 2px 0 var(--an-ink); }
    html[data-skin="anime"] .btn { border-radius: 999px; font-weight: 800; }
    html[data-skin="anime"] .btn.primary { background: var(--grad); color: #fff; border: 2px solid var(--an-ink); box-shadow: 3px 3px 0 var(--an-ink); }
    html[data-skin="anime"] .btn.pink { background: linear-gradient(135deg, #ff4f9a, #ff8fc8); color: #fff; border: 2px solid var(--an-ink); box-shadow: 3px 3px 0 var(--an-ink); }
    html[data-skin="anime"] :is(.btn.primary, .btn.pink):active { transform: translate(2px, 2px); box-shadow: 1px 1px 0 var(--an-ink); }
    html[data-skin="anime"] .btn.ghost { border: 2px solid var(--line); }
    html[data-skin="anime"] .chip { border-radius: 999px; }
    html[data-skin="anime"] .tabs button.active { color: var(--pink); }
    html[data-skin="anime"] .tabs button.active::after { background: var(--grad); height: 3px; border-radius: 3px; }
    :root[data-skin="anime"] .nav { border-top: 3px solid; border-image: linear-gradient(90deg, #ff6fb5, #a46bff, #4fc3ff) 1; }
    html[data-skin="anime"] .nav a.active, html[data-skin="anime"] .nav a.active svg { color: var(--pink); fill: var(--pink); }
    @media (min-width: 1200px) { :root[data-skin="anime"] .nav { border-top: 0; border-right: 3px solid; border-image: linear-gradient(180deg, #ff6fb5, #a46bff, #4fc3ff) 1; } }
    html[data-skin="anime"] :is(input, textarea, select):focus { outline: none; border-color: var(--pink); box-shadow: 0 0 0 3px color-mix(in srgb, var(--pink) 25%, transparent); }
    html[data-skin="anime"] .home-land :is(.hl-card, .hl-meet, .hl-news, .hl-hero, .hl-cm, .hl-vt, .hl-ad, .hl-more) { border-radius: 18px; border: 2px solid var(--an-ink); box-shadow: 3px 3px 0 var(--an-ink); }
    html[data-skin="anime"] .home-land .hl-tick { background: var(--grad); }`;
  /* 💙 CarmenFans renk teması (data-skin="fans"): sade beyaz zemin, gök mavisi vurgu, yuvarlak hap düğmeler, ince gri çizgili düz kartlar; koyu modda antrasit */
  const FANS_SKIN_CSS = `
    html[data-skin="fans"] { --pink: #00aff0; --pink-soft: #e0f5fd; --purple: #0091d5; --purple-2: #4cc8f5; --purple-soft: #e6f6fd; --teal: #00aff0; --coral: #ff6b7d;
      --bg: #f5f8fa; --card: #ffffff; --text: #1b2a33; --muted: #8a96a3; --line: #e3e9ee; --chip: #eef3f6;
      --grad: linear-gradient(135deg, #00aff0, #0091d5); --cf-font: 'Lato', 'Helvetica Neue', Arial, system-ui, sans-serif;
      --chat-bg: radial-gradient(ellipse at 50% 0%, rgba(0, 175, 240, .14) 0%, transparent 60%), linear-gradient(180deg, #ffffff 0%, #f2f7fa 100%); }
    html[data-skin="fans"][data-theme="dark"] { --pink: #1fbcf5; --pink-soft: #0f2a36; --purple: #4cc8f5; --purple-2: #7fd8f8; --purple-soft: #12303d;
      --bg: #0a0f13; --card: #151d23; --text: #e8f2f8; --muted: #8a9aa6; --line: #26333c; --chip: #1c262d;
      --chat-bg: radial-gradient(ellipse at 50% 0%, rgba(0, 175, 240, .16) 0%, transparent 60%), linear-gradient(180deg, #10171c 0%, #0a0f13 100%); }
    html[data-skin="fans"] :is(body, .app) { background: var(--bg); }
    html[data-skin="fans"] body { font-family: var(--cf-font); }
    html[data-skin="fans"] :is(h1, h2, h3, .h-title, .sec-title) { font-family: var(--cf-font); font-weight: 800; letter-spacing: -.2px; }
    html[data-skin="fans"] :is(.logo, .nav .nav-brand) { font-family: var(--cf-font); font-weight: 900; color: var(--pink); background: none; -webkit-text-fill-color: currentColor; }
    html[data-skin="fans"] .card { border-radius: 14px; border: 1px solid var(--line); box-shadow: 0 1px 3px rgba(0, 40, 60, .06); }
    html[data-skin="fans"] :is(.pg-hero, .hl-card) { background: var(--grad); border-radius: 16px; border: 0; box-shadow: 0 6px 18px rgba(0, 145, 213, .25); }
    html[data-skin="fans"] :is(.pg-hero, .hl-card) :is(h1, h2, h3) { color: #fff; }
    html[data-skin="fans"] .btn { border-radius: 999px; font-weight: 700; letter-spacing: .3px; }
    html[data-skin="fans"] :is(.btn.primary, .btn.pink) { background: var(--pink); color: #fff; border: 0; box-shadow: none; }
    html[data-skin="fans"] :is(.btn.primary, .btn.pink):hover { filter: brightness(1.06); }
    html[data-skin="fans"] .btn.ghost { border: 1px solid var(--pink); color: var(--pink); }
    html[data-skin="fans"] .chip { border-radius: 999px; }
    html[data-skin="fans"] .tabs button.active { color: var(--pink); }
    html[data-skin="fans"] .tabs button.active::after { background: var(--pink); height: 2px; }
    html[data-skin="fans"] .nav { border-top: 1px solid var(--line); }
    html[data-skin="fans"] .nav a.active, html[data-skin="fans"] .nav a.active svg { color: var(--pink); fill: var(--pink); }
    @media (min-width: 1200px) { html[data-skin="fans"] .nav { border-top: 0; border-right: 1px solid var(--line); } }
    html[data-skin="fans"] :is(input, textarea, select):focus { outline: none; border-color: var(--pink); box-shadow: 0 0 0 3px color-mix(in srgb, var(--pink) 22%, transparent); }
    html[data-skin="fans"] .home-land :is(.hl-card, .hl-meet, .hl-news, .hl-hero, .hl-cm, .hl-vt, .hl-ad, .hl-more) { border-radius: 14px; border: 1px solid var(--line); box-shadow: 0 1px 3px rgba(0, 40, 60, .06); }
    html[data-skin="fans"] .home-land .hl-tick { background: var(--pink); }`;
  // her yerde (siteler dahil): <html data-skin="fr" | "anime" | "fans"> (sohbette 🌗 Otomatik → Français / Anime / CarmenFans); data-site = açık site
  const applySkin = site => {
    const h = document.documentElement, sk = homeThemePref();
    if (sk === 'anime' && !document.getElementById('skinAnime')) { const s = document.createElement('style'); s.id = 'skinAnime'; s.textContent = ANIME_SKIN_CSS; document.head.appendChild(s); }
    if (sk === 'fans' && !document.getElementById('skinFans')) { const s = document.createElement('style'); s.id = 'skinFans'; s.textContent = FANS_SKIN_CSS; document.head.appendChild(s); }
    if (sk === 'fr' || sk === 'anime' || sk === 'fans') h.dataset.skin = sk; else delete h.dataset.skin;
    if (site) h.dataset.site = site; else delete h.dataset.site;
  };
  const darkMQ = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
  // açık sohbetin 🌗 Otomatik teması uygulama teması değişince yenilenir (renderChat atar)
  let chatThemeHook = null;
  function applyTheme() {
    const t = themePref(), dark = t === 'dark' || (t === 'auto' && darkMQ && darkMQ.matches);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    const m = document.querySelector('meta[name=theme-color]');
    if (m) m.setAttribute('content', dark ? '#120b1c' : '#a65ebb');
    if (chatThemeHook) chatThemeHook();
  }
  if (darkMQ) darkMQ.addEventListener('change', () => { if (themePref() === 'auto') applyTheme(); });
  applyTheme();
  // ✏️ Düzenleme modu: kapalıyken ✨ Oluştur ve sohbetteki detaylı görünümler/ayarlar gizli (.chat.no-edit)
  const editOn = v => { try { if (v != null) localStorage.setItem('amor-stories:edit', v ? '1' : '0'); return localStorage.getItem('amor-stories:edit') === '1'; } catch (e) { return false; } };
  // 🌿 Gerçekçi Mod: Düzenleme modu kapalıyken hep açık; açıkken Ayarlar'dan seçilir (varsayılan açık)
  // 🧘 Sade mesajlar (varsayılan açık): cevap en fazla 2 baloncuk (ana cevap + 1 ek), cümle içi eklerden turda biri (bkz. simpleParts)
  const simpleOn = v => { try { if (v != null) localStorage.setItem('amor-stories:simple', v ? '1' : '0'); return localStorage.getItem('amor-stories:simple') !== '0'; } catch (e) { return true; } };
  const realOn = v => { if (!editOn() && v == null) return true; try { if (v != null) localStorage.setItem('amor-stories:real', v ? '1' : '0'); return localStorage.getItem('amor-stories:real') !== '0'; } catch (e) { return true; } };
  const liaOn = v => { try { if (v != null) localStorage.setItem('amor-stories:lia', v ? '1' : '0'); return localStorage.getItem('amor-stories:lia') !== '0'; } catch (e) { return true; } };
  // 🔮 Tahmin modu: yazarken kutunun üstünde botun anladığı ifadeler (bot kuralları + anahtar kelimeler) ve aşamaya uygun cümleler
  const tahminOn = v => { try { if (v != null) localStorage.setItem('amor-stories:tahmin', v ? '1' : '0'); return localStorage.getItem('amor-stories:tahmin') !== '0'; } catch (e) { return true; } };
  const TAHMIN_CTX = {
    isin: ['Merhaba aşkım', 'Seni çok özledim', 'Bugün çok güzel görünüyorsun', 'Gel yanıma otur', 'Seni öpebilir miyim?'],
    on: ['Seni öpmek istiyorum', 'Boynunu öpüyorum', 'Çok güzel kokuyorsun', 'Kıyafetlerini çıkar', 'Hoşuna gidiyor mu?'],
    poz: ['Çok güzelsin', 'Hızlanayım mı?', 'Biraz yavaşla', 'Pozisyon değiştirelim mi?', 'Hoşuna gidiyor mu?'],
    bit: ['Boşalacağım', 'Birlikte boşalalım', 'Nereye boşalayım?', 'Daha fazla dayanamıyorum'],
    son: ['Harikaydın', 'Sarılalım mı?', 'Seni seviyorum', 'Biraz dinlenelim', 'Tekrar yapalım mı?']
  };
  TAHMIN_CTX.mekan = TAHMIN_CTX.poz;
  // ⚡ sonuç önbellekte: tahmin her tuşta aynı ifadeleri yeniden katlıyordu
  const tFoldM = new Map();
  const tFold = s => {
    s = String(s || '');
    let v = tFoldM.get(s);
    if (v === undefined) { v = s.toLocaleLowerCase('tr').replace(/[çğıöşüâî]/g, x => 'cgiosuai'['çğıöşüâî'.indexOf(x)]).replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim(); if (tFoldM.size > 100000) tFoldM.clear(); tFoldM.set(s, v); }
    return v;
  };
  // kurallardan ifade sözlüğü (f: katlanmış yazılış → { d: gösterilen, n: kaç kuralda }) + kuralların yazılan kelime dizileri (seqs); BOT_RULES değişince yeniden
  let tahminVoc = null;
  function tahminVocab() {
    const R = Stories.BOT_RULES || {};
    if (tahminVoc && tahminVoc.src === R) return tahminVoc;
    const map = new Map(), seqs = [], seen = new Set(), tpl = new Map(), TR = /[çğıöşü]/i;
    const put = raw => {
      const d = String(raw || '').trim().replace(/-$/, '').trim();
      if (/^[=@+]/.test(d)) return '';
      const f = tFold(d);
      if (f.length < 2) return '';
      const o = map.get(f);
      if (!o) map.set(f, { d, f, n: 1 });
      else { o.n++; if (TR.test(d) && !TR.test(o.d)) o.d = d; }   // Türkçe harfli yazılış gösterilir
      return f;
    };
    const groups = new Map((R.groups || []).map(g => [String(g.name || '').toLocaleLowerCase('tr'), g.words || []]));
    const alts = term => {
      const t = String(term || '').trim();
      if (t[0] === '@') return (groups.get(t.slice(1).toLocaleLowerCase('tr')) || []).flatMap(alts);
      if (t[0] === '+') { const vb = (R.verbs || []).find(x => tFold(x.verb) === tFold(t.slice(1))); return vb ? (vb.stems || []).map(put).filter(Boolean) : []; }
      return t.split('|').map(put).filter(Boolean);
    };
    (R.rules || []).forEach(r => {
      // "=evt …", "=durum …", "=cevap …" ile başlayanlar uygulamanın kendi sorguları; diğerlerinde "=fant", "=fx…" gibi iç işaretler atlanır
      const w = (r.when || []).map(t => String(t).trim()).filter(Boolean);
      if (!w.length || w[0][0] === '=') return;
      const fs = w.filter(t => t[0] !== '=').map(alts).filter(a => a.length);
      const key = fs.map(a => a.join('|')).join(',');
      if (fs.length > 1 && !seen.has(key)) { seen.add(key); seqs.push(fs); }
      // 📝 kalıp mesaj: kuralın adı ("Gözlerin güzel · …", "Özledim (utangaç)") yazılınca aynı kuralı tutuyorsa
      const ic = TAHMIN_TPL[String(r.category || '').toLocaleLowerCase('tr')];
      if (!ic || !fs.length) return;
      let d = String(r.name || '').split(' · ')[0].split(' / ')[0].replace(/^[^:]{0,15}:\s+/, '').replace(/\s*\(.*$/, '').replace(/^[^\p{L}\p{N}]+/u, '').trim();
      if (ic === '❓' && d && !/[?!.]$/.test(d)) d += '?';
      d = d.charAt(0).toLocaleUpperCase('tr') + d.slice(1);
      const f = tFold(d);
      if (f.length < 3 || tpl.has(f) || tahminHit(fs, ' ' + f + ' ') < fs.length) return;
      tpl.set(f, { d, f, ic, n: 0 });
    });
    return (tahminVoc = { src: R, map, seqs, tpl: [...tpl.values()] });
  }
  const TAHMIN_TPL = { '❓ sorular': '❓', '💐 iltifat': '💐', '💐 iltifat ve kabalık': '💐', 'azgın konuşma': '🔥', '💬 sevişirken': '💬', '💬 sohbet': '💞', 'sohbet': '💞', 'romantik': '💞', '🗣️ komutlar': '🗣️', '🍷 içki': '🍷' };
  const TAHMIN_SEXY = new Set(['🔥', '💬']);
  // kuralın kelimelerinden kaçı yazıda sırayla geçiyor (done: ' katlanmış yazı ')
  function tahminHit(fs, done) {
    let at = 0, i = 0;
    for (; i < fs.length; i++) {
      let bp = -1, end = 0;
      fs[i].forEach(a => { const p = done.indexOf(' ' + a, at); if (p !== -1 && (bp === -1 || p < bp)) { bp = p; end = p + a.length + 1; } });
      if (bp === -1) break;
      at = end;
    }
    return i;
  }
  // text: imleçten önceki yazı; extra: [{ d, n, ic }] (anahtar kelimeler, aşama cümleleri) → [{ d, from, ic }] (from: yazıda değişecek yerin başı)
  // Önce cümlenin tamamı: yazılanlar bir kuralın ilk kelimelerini sırayla tutuyorsa o kuralın sıradaki kelimesi (🎯, çok tutan önde),
  // sonra son 3–2 kelimeyle başlayan ifadeler; tek kelimeye sadece cümle başında ya da 3+ harfte bakılır
  // 📝 kalıplar (soru, iltifat, komut…) yazının tamamına bakar: baştan aynı başlayanlar önce, sonra yazdığın kelimelerin hepsini sırayla içerenler;
  // sexy: sevişme aşamasında 🔥 / 💬 kalıpları, diğer zamanlarda sohbet / iltifat / soru önde
  function tahminFor(text, extra = [], sexy = false) {
    const v = tahminVocab(), toks = [...text.matchAll(/\S+/g)], sp = !toks.length || /\s$/.test(text), out = [];
    const part = sp ? '' : tFold(toks[toks.length - 1][0]), from0 = sp ? text.length : toks[toks.length - 1].index;
    const done = ' ' + tFold(sp ? text : text.slice(0, from0)) + ' ';
    const all = tFold(text) + (sp && toks.length ? ' ' : '');
    // 🧠 3.0: sık yazdığın cümleler önce (2+ kez)
    if (all.trim().length >= 2) Object.entries(c3Phr()).filter(([f, o]) => o.n >= 2 && f.length > all.trim().length && f.startsWith(all.trim())).sort((a, b) => b[1].n - a[1].n).slice(0, 2).forEach(([, o]) => out.push({ d: o.d, from: 0, ic: '🧠' }));
    if (all.trim().length >= 2) {
      const ws = all.trim().split(' '), fit = o => TAHMIN_SEXY.has(o.ic) === sexy ? 1 : 0;
      const head = v.tpl.filter(o => o.f.length > all.length && o.f.startsWith(all));
      const inside = v.tpl.filter(o => !o.f.startsWith(all) && (' ' + o.f).includes(' ' + ws[0]) && tahminHit(ws.map(w => [w]), ' ' + o.f + ' ') === ws.length && (ws.length > 1 || ws[0].length >= 3));
      const rank = (a, b) => (fit(b) - fit(a)) || (a.f.length - b.f.length);
      [...head.sort(rank).slice(0, 4), ...inside.sort(rank).slice(0, 2)].forEach(o => out.push({ d: o.d, from: 0, ic: o.ic }));
    }
    if (done.trim()) {
      const hits = [];
      v.seqs.forEach(fs => {
        const i = tahminHit(fs, done);
        if (!i || i >= fs.length) return;
        fs[i].forEach(f => { if (f.length > part.length && f.startsWith(part)) hits.push({ f, s: i * 1000 + ((v.map.get(f) || {}).n || 0) }); });
      });
      hits.sort((a, b) => b.s - a.s).forEach(h => { const o = v.map.get(h.f); if (o) out.push({ d: o.d, from: from0, ic: '🎯' }); });
    }
    const pool = [...extra.map(x => ({ ...x, f: tFold(x.d) })), ...v.map.values()];
    for (let k = Math.min(3, toks.length); k >= 1; k--) {
      const seg = toks.slice(-k), pre = tFold(seg.map(t => t[0]).join(' ')) + (sp ? ' ' : '');
      if (!pre.trim()) continue;
      if (k === 1 && !sp && pre.length < (toks.length > 1 ? 3 : 2)) continue;
      pool.filter(o => o.f.length > pre.length && o.f.startsWith(pre)).sort((a, b) => (b.n - a.n) || (a.f.length - b.f.length))
        .slice(0, 8).forEach(o => out.push({ d: o.d, from: seg[0].index, ic: o.ic || '⚡' }));
    }
    if (!toks.length) extra.filter(x => x.ctx).forEach(x => out.push({ d: x.d, from: 0, ic: x.ic }));
    const seen = new Set();
    return out.filter(o => { const key = tFold(o.d); if (seen.has(key)) return false; seen.add(key); return true; }).slice(0, 8);
  }
  // 💞 ideal seansın aşamaları (kategori adlarıyla); Lia sıradaki aşamayı önerir
  const LIA_PHASES = [
    { cat: 'foreplay', icon: '💋', name: 'Isınma', say: 'Önce ısınalım: öpüşme, sarılma, yavaş yavaş.' },
    { cat: 'eat', icon: '👅', name: 'Onu ısıt', say: 'Şimdi onu ısıt; 💗 Uyarılma yükselsin, ilk orgazmı gelsin.' },
    { cat: 'outercourse', icon: '🤲', name: 'Dokunuş', say: 'Sıra sende: el, ağız, göğüs… 🥴 Zevk yavaş yavaş artsın.' },
    { cat: 'forward', icon: '❤️', name: 'Önden', say: 'Hazırsınız: önden pozisyonlar. 🛡️ Korunmayı unutma.' },
    { cat: 'backward', icon: '🍑', name: 'Arkadan', say: 'Tempoyu artır: arkadan pozisyonlar.' }
  ];
  const helpKey = () => { const r = ui.route || {}; if (r.name === 'monia') return r.id === 'flix' ? 'flix' : ['sonuc', 'gruplar', 'kategoriler', 'olay'].includes(r.id) ? r.id : 'monia'; return HELP[r.name] ? r.name : 'home'; };
  const helperMin = v => { try { if (v != null) localStorage.setItem('amor-stories:helper', v ? 'min' : ''); return localStorage.getItem('amor-stories:helper') === 'min'; } catch (e) { return false; } };
  function drawHelper(open) {
    let el = document.getElementById('helper');
    if (!open) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement('div'); el.id = 'helper'; document.body.appendChild(el); }
    const key = helpKey(), tips = HELP[key], chap = HELP_BOOK[key] || 'Sohbetin temelleri';
    if (ui.helpKey !== key) { ui.helpKey = key; ui.helpI = 0; }
    const i = Math.min(ui.helpI || 0, tips.length - 1);
    const ava = `<span class="hp-ava">${liaAva()}</span>`;
    el.className = `helper${open ? ' open' : ''}${helperMin() ? ' min' : ''}`;
    el.dataset.route = (ui.route || {}).name || 'home';
    el.innerHTML = open ? `<div class="hp-card">
        <div class="hp-head">${ava}<div><b>${HELPER.name}</b><small>${HELPER.role} · ${i + 1}/${tips.length}</small></div><button type="button" class="hp-x" data-hp="close" aria-label="Kapat">✕</button></div>
        <div class="hp-say" style="--k:${i}">${tips[i]}</div>
        <div class="hp-nav"><button type="button" data-hp="prev"${i ? '' : ' disabled'}>‹</button>
          <span>${tips.map((_, j) => `<i class="${j === i ? 'on' : ''}"></i>`).join('')}</span>
          <button type="button" data-hp="next">${i < tips.length - 1 ? 'Sonraki ›' : 'Tamam ✓'}</button></div>
        <button type="button" class="hp-book" data-hp="book">📖 Kitapta oku: <b>${esc(chap)}</b></button>
        <button type="button" class="hp-hide" data-hp="min">${helperMin() ? '👀 Hep göster' : '🙈 Küçült'}</button>
      </div>` : `<button type="button" class="hp-peek" data-hp="open" aria-label="Yardımcı: ${HELPER.name}">${ava}<span class="hp-bub">${helperMin() ? '?' : 'Nasıl çalışır? 💬'}</span></button>`;
    el.onclick = e => {
      const b = e.target.closest('[data-hp]');
      if (!b) return;
      const a = b.dataset.hp;
      if (a === 'open') return drawHelper(true);
      if (a === 'close') return drawHelper(false);
      if (a === 'min') { helperMin(!helperMin()); return drawHelper(false); }
      if (a === 'book') { drawHelper(false); return openBook(...bookIdx(chap)); }
      if (a === 'prev') ui.helpI = Math.max(0, i - 1);
      if (a === 'next') { if (i >= tips.length - 1) { ui.helpI = 0; return drawHelper(false); } ui.helpI = i + 1; }
      drawHelper(true);
    };
  }
  // 💘 Eşleş kartındaki karakter: destenin en üstündeki
  const meetDraft = () => matchDeck()[0];

  function infoChips(c) {
    return [
      c.age || c.gender ? `<span class="chip sex">${esc(c.gender || '')} ${esc(c.age || '')}</span>` : '',
      c.city ? `<span class="chip loc">📍 ${esc(cityFull(c.city))}</span>` : '',
      c.zodiac ? `<span class="chip zod">✦ ${esc(c.zodiac)}</span>` : ''
    ].join('');
  }

  // Yukarı kaydırınca banner'lar küçülür (eşik aralığı titremeyi önler)
  window.addEventListener('scroll', () => {
    const h = $('.home');
    if (!h) return;
    if (window.scrollY > 120) h.classList.add('compact');
    else if (window.scrollY < 20) h.classList.remove('compact');
  }, { passive: true });

  const SITE_CHAT = { kl: { bar: klBar, say: klSay, act: klAct }, cm: MT_CHAT, gt: MT_CHAT, pt: { bar: ptBar, say: () => null, act: ptAct }, am: { bar: c => amBar(c), say: (c, t, x, api) => amSay(c, t, x, api), act: () => amAct() },
    hk: { bar: (c, t) => hkBar(t), say: () => null, act: (c, t, a, v, api) => hkAct(t, a, v, api), open: (c, t, api) => hkChatOpen(t, api) } };
