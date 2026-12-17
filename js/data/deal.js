/* 🤝 CarmenDeal (#/deal, renderDeal): anlaşma maddeleri + değer sistemi. Düz metin; çevirisi js/data/i18n-en-deal.js
 * terms: [{ id, ic, t, sum, lv: [[ad, 💎 değer, açıklama]], her, tip }] · up / down / give: [simge, ad, 💎, açıklama]
 * deals: örnekler { ic, t, sum, pick: [[madde id, lv sırası]], mod: [[ad, 💎]] } (toplam ekranda hesaplanır) */
window.Stories = window.Stories || {};
Stories.DEAL = {
  terms: [
    { id: 'opusme', ic: '💋', t: 'Öpüşme', sum: 'Her anlaşmanın ilk maddesi. Nereye kadar öpebileceğini belirler.',
      lv: [['Dudaktan öpüşme', 1, 'Kısa ve yumuşak öpücükler.'], ['Derin öpüşme', 2, 'Uzun, dilli öpüşme.'], ['Boyun ve vücut', 3, 'Dudaklarından aşağı, izin verdiği her yere.']],
      her: 'Çoğu kadın bu maddeye kolay evet der, ama ilk buluşmada boynunu sona saklayabilir.', tip: 'Acele etme: iyi bir öpüşme sonraki maddelerin değerini düşürür.' },
    { id: 'oksama', ic: '✋', t: 'Okşama', sum: 'Ellerinin nerede gezebileceği: kıyafetin üstü, altı ya da her yer.',
      lv: [['Kıyafet üstünden', 1, 'Sırt, bel, bacak; kıyafet yerinde kalır.'], ['Kıyafet altından', 3, 'Ellerin tenine değer.'], ['Her yer', 4, 'Dokunmadığın yer kalmaz.']],
      her: 'Utangaç karakterler kıyafet üstünde uzun süre kalmak ister.', tip: 'Önce sırtından ve belinden başla, o seni yönlendirsin.' },
    { id: 'gogus', ic: '🍈', t: 'Göğüsler', sum: 'Dokunma, sıkma ve emme ayrı ayrı konuşulur.',
      lv: [['Göğüslere dokunma', 2, 'Yumuşak okşama.'], ['Göğüsleri sıkma', 3, 'Ne kadar sert olacağını o söyler.'], ['Göğüsleri emme', 4, 'Ağzınla, istediği kadar.']],
      her: 'Hassas olanlar emmeye izin verip sıkmayı reddedebilir.', tip: 'Sıkma için bir ölçü belirleyin: yumuşak, orta ya da sert.' },
    { id: 'sut', ic: '🥛', t: 'Süt', sum: 'Sadece sütü olan kadınlarda açılan fantezi maddesi: ne kadar içebilirsin?',
      lv: [['Sadece tatmak', 3, 'Birkaç damla, merak için.'], ['Bir göğüs', 5, 'Diğeri dolu kalır.'], ['Doyana kadar', 7, 'İkisi de boşalana kadar içebilirsin.']],
      her: 'Göğüsleri doluysa rahatlamak için kendisi de teklif edebilir.', tip: 'Çok özel bir izindir, en çok güvendiği kişiye verir.' },
    { id: 'iz', ic: '💜', t: 'İz bırakma', sum: 'Öpücük ve ısırık izi bırakabilir misin, bırakırsan nerede?',
      lv: [['Gizli yerde iz', 2, 'Kıyafetin kapattığı bir yerde kalır.'], ['Görünür yerde iz', 5, 'Boynunda herkesin göreceği bir iz.']],
      her: 'Sevgilisi ya da kocası varsa görünür izi çoğunlukla baştan kapatır.', tip: 'Ertesi gün işi ya da ailesiyle buluşması var mı, önce onu sor.' },
    { id: 'oral', ic: '👄', t: 'Oral', sum: 'Kimin kime yapacağı baştan konuşulur.',
      lv: [['Sen ona', 2, 'Onun zevki önce gelir.'], ['O sana', 4, 'Ne kadar ileri gideceğine o karar verir.'], ['Karşılıklı', 5, 'İkiniz aynı anda.']],
      her: 'Sen ona maddesi hem ucuzdur hem de başka maddelere kapı açar.', tip: 'Ağzına bitirmek bu maddeye dahil değildir, Bitiş maddesinde ayrıca sorulur.' },
    { id: 'vajinal', ic: '🍑', t: 'Vajinal', sum: 'En değerli madde. Kondomsuz izin, hamilelik ihtimali yüzünden anlaşmanın zirvesidir.',
      lv: [['Vajinal, kondomlu', 6, 'Korunmalı. Birçok kadın burada kondom istemez.'], ['Sadece ucu, kondomsuz', 8, 'Kondomsuza giden ara basamak. Hamilelik ihtimali az da olsa vardır.'], ['Vajinal, kondomsuz', 10, 'Anlaşmadaki en büyük güven işareti.']],
      her: 'Çoğu kadın vajinalde ara yol istemez: ya kondomsuz olacak kadar güvenir ya da bu maddeyi hiç açmaz.', tip: 'Kondomsuz izin içine bitirme izni değildir, o ayrı bir maddedir.' },
    { id: 'anal', ic: '🍩', t: 'Anal', sum: 'Hamilelik ihtimali yok, ama rahatlık, hazırlık ve sabır ister.',
      lv: [['Anal, kondomlu', 5, 'Çoğu kadının kabul ettiği yol.'], ['Anal, kondomsuz', 7, 'Daha yakın, daha çok güven ister.']],
      her: 'Burada kondoma genelde razıdır, hatta kendisi isteyebilir.', tip: 'Kayganlaştırıcı ve yavaş başlangıç pazarlığa dahil değildir, zaten şarttır.' },
    { id: 'kondom', ic: '🛡️', t: 'Kondom', sum: 'Kondomlu maddelerin kuralı: her postaya yeni bir kondom.',
      lv: [['Her postaya yeni kondom', 0, 'Boşalınca çıkar, yenisini tak, devam et. Ek postanın değeri ayrıca eklenir.'], ['İnce kondom', 1, 'Daha çok hissettirir, o yüzden biraz daha değerlidir.']],
      her: 'Yanındaki kondom sayısı kadar kondomlu posta hakkın olur. Kondom bitince kondomsuz devam edilmez, yeniden konuşulur.', tip: 'Üst üste iki kondom takma: sürtünme yırtılma ihtimalini artırır.' },
    { id: 'bitis', ic: '💦', t: 'Bitiş', sum: 'Nereye bitireceğin, penetrasyondan ayrı bir izindir.',
      lv: [['Kondomun içine', 0, 'Kondomlu maddelere dahildir.'], ['Dışarı', 1, 'Tam zamanında çekilmen gerekir.'], ['Vücuduna ya da ağzına', 3, 'Tam yerini o seçer.'], ['İçine, anal', 5, 'Anal kondomsuz izni gerekir.'], ['İçine, vajinal', 8, 'Vajinal kondomsuz izninin üstüne eklenir.']],
      her: 'Doğurgan günlerinde vajinal içine bitirmeyi en baştan kapatabilir.', tip: 'Dışarı dediyse dışarı: bu sözü bozmak güveni en çok düşüren şeydir.' },
    { id: 'miktar', ic: '🌊', t: 'Boşalma miktarı', sum: 'Ne kadar dolu geldiğin de konuşulur. Miktar arttıkça Bitiş maddesinin üstüne değer eklenir.',
      lv: [['Az boşalma', 0, 'Nereye olursa olsun ek değeri yoktur.'], ['Normal, dışarı', 1, 'Vücuduna, ağzına ya da anal içine bitirirken de bu değer geçerlidir.'], ['Normal, vajinal içine', 2, 'İçine bitirme izninin üstüne eklenir.'],
        ['Çok, dışarı', 2, 'Temizliği de sana kalır.'], ['Çok, vajinal içine', 4, 'Hamilelik kaygısı arttığı için iki katına çıkar.'], ['Taşacak kadar, dışarı', 3, 'Çarşafı değiştirmeye hazır ol.'], ['Taşacak kadar, vajinal içine', 6, 'Bu maddenin en değerli basamağı.']],
      her: 'Kaç gündür boşalmadığını sorabilir, ilkini dışarı bitirmeni şart koşabilir.', tip: 'Doğruyu söyle: az deyip çok boşalırsan güveni düşer. Az miktar da hamile bırakabilir, risk hiçbir zaman sıfır değildir.' },
    { id: 'posta', ic: '🔢', t: 'Posta sayısı', sum: 'Toplam kaç posta olacağı ve hangi deliğe kaç posta düşeceği.',
      lv: [['İlk posta', 0, 'Seçtiğin maddenin değerine dahildir.'], ['Aynı deliğe ek posta', 3, 'Her ek posta için ayrıca eklenir.'], ['Diğer deliğe geçiş', 4, 'O deliğin kendi maddesi de açık olmalı.']],
      her: 'Dayanıklı ve istekli karakterler ikinci postayı kendileri teklif eder.', tip: 'Açık konuş: örneğin vajinal 2, anal 1. Hak bitince yeniden sorman gerekir.' },
    { id: 'fantezi', ic: '🚿', t: 'Fanteziler', sum: 'Herkese uymayan, özel olarak konuşulan istekler.',
      lv: [['Birlikte duş', 2, 'Öncesinde ya da sonrasında.'], ['Rol yapma', 3, 'Rolleri ve sınırları birlikte seçersiniz.'], ['Oyuncaklar', 4, 'Hangisi olacağını o onaylar.'], ['BDSM', 6, 'Güvenli kelime olmadan başlamaz.'], ['Pee', 7, 'Az kişinin evet dediği bir fantezi.']],
      her: 'Sevdiği fantezi çok ucuz, sevmediği ise tamamen kapalı olabilir.', tip: 'Önce onun fantezisini sor, seninki kolaylaşır.' },
    { id: 'ekstra', ic: '🌙', t: 'Ekstralar', sum: 'Gecenin geri kalanı: süre, sabah ve hatıralar.',
      lv: [['Sabah bir kez daha', 2, 'Uyanınca yeniden sorulur.'], ['Geceyi birlikte geçirmek', 3, 'Sarılarak uyumak dahil.'], ['Fotoğraf izni', 6, 'Sadece ikinizin arasında kalır.']],
      her: 'Romantik karakterler geceyi birlikte geçirmeyi kendileri şart koşabilir.', tip: 'Fotoğraf izni her seferinde yeniden alınır.' }
  ],
  tiers: [['1 - 3', 'Kolay', 'Çoğu kadın hemen evet der.'], ['4 - 6', 'Güven ister', 'Seni biraz tanıması gerekir.'], ['7 - 9', 'Zor', 'Yakınlık ve iyi bir karşılık ister.'], ['10', 'En değerli', 'Yalnızca vajinal kondomsuz bu basamaktadır.']],
  condom: [
    ['🍩', 'Anal kondoma evet, vajinalde kondoma hayır', 'En yaygın tavır. Vajinali açarsa kondomsuz açar, bu yüzden o izin çok zor gelir.'],
    ['🛡️', 'Kondomsuz asla', 'Her iki delikte de kondom şart. Pazarlıkla değişmez.'],
    ['💊', 'Korunuyorum, rahat ol', 'Hap ya da spiral kullanır. Kondomsuz daha kolaydır, içine bitirmek yine ayrı sorulur.'],
    ['🍼', 'Çocuk istiyorum', 'Kondomsuz ve içine bitirmeyi kendisi teklif edebilir.']
  ],
  up: [
    ['👋', 'İlk buluşma', 2, 'Seni henüz tanımıyor.'],
    ['🙈', 'Utangaç kişilik', 2, 'Her adım için biraz daha zaman ister.'],
    ['💍', 'Sevgilisi ya da kocası var', 2, 'Risk aldığı için daha fazlasını ister.'],
    ['🌸', 'Doğurgan günler', 3, 'Vajinal kondomsuz ve içine bitirmeyi pahalılaştırır.'],
    ['💔', 'Bozulmuş bir söz', 3, 'Geçen anlaşmaya uymadıysan unutmaz.']
  ],
  down: [
    ['🔥', 'Yüksek Zevk', 2, 'İstek arttıkça maddeler ucuzlar.'],
    ['❤️', 'Sevgilin olması', 2, 'Güven zaten kurulmuştur.'],
    ['💊', 'Doğum kontrolü', 3, 'Kondomsuz maddelerde geçerlidir.'],
    ['🤰', 'Zaten hamile olması', 4, 'Kondomsuz ve içine bitirmede hamilelik kaygısı kalmaz.']
  ],
  give: [
    ['🎁', 'Küçük bir hediye', 1, 'Çiçek, çikolata ya da düşünülmüş bir sürpriz.'],
    ['🍷', 'Güzel bir randevu', 2, 'Yemek, yürüyüş, uzun bir sohbet.'],
    ['💆', 'Masaj', 2, 'Onu gevşetir, karşılık beklemeden yapılır.'],
    ['🌹', 'Önce onun zevki', 3, 'O bitmeden sen bitmezsin.'],
    ['🏅', 'Onun ödülü', 2, 'Onu her bitirdiğinde yeniden kazanırsın, gecede en fazla üç kez.'],
    ['📜', 'Sözünde durmak', 3, 'Önceki anlaşmalara uyduysan en güçlü kozun budur.']
  ],
  rules: [
    ['🚫', 'Kırmızı çizgi satın alınmaz', 'Olmaz dediği maddeye hiçbir karşılık yetmez. Israr etmek güveni düşürür.'],
    ['🔄', 'Fikrini değiştirebilir', 'Anlaşma bir izin listesidir, borç değil. İstediği an daraltabilir ya da durdurabilir.'],
    ['✨', 'Genişletmeyi o teklif eder', 'Gecenin ortasında anlaşmada olmayan bir şeyi kendisi isteyebilir.'],
    ['🤲', 'Onun da şartları var', 'Önce duş almanı ya da ışığı kapatmanı isteyebilir. Kabul edersen anlaşma tamamdır.']
  ],
  deals: [
    { ic: '🥂', t: 'Tanışma gecesi', sum: 'İlk buluşma için yumuşak bir anlaşma.', pick: [['opusme', 1], ['oksama', 0], ['gogus', 0]], mod: [['İlk buluşma', 2], ['Güzel bir randevu', -2]] },
    { ic: '🛡️', t: 'Kondomlu gece', sum: 'Anal kondomlu, iki posta. Vajinal bu gece kapalı.', pick: [['opusme', 1], ['oksama', 2], ['gogus', 2], ['anal', 0], ['posta', 1], ['bitis', 0]], mod: [['Yüksek Zevk', -2], ['Önce onun zevki', -3]] },
    { ic: '🏅', t: 'Uzun gece', sum: 'Vajinal kondomlu, iki posta, iki kondom. Onu iki kez bitirdin.', pick: [['opusme', 1], ['iz', 0], ['vajinal', 0], ['kondom', 1], ['posta', 1], ['bitis', 0]], mod: [['Onun ödülü, iki kez', -4]] },
    { ic: '👑', t: 'Tam güven', sum: 'En değerli anlaşma: vajinal kondomsuz ve içine bolca bitirme izni.', pick: [['opusme', 1], ['oksama', 2], ['vajinal', 2], ['bitis', 4], ['miktar', 4]], mod: [['Sevgilin olması', -2], ['Doğum kontrolü', -3], ['Sözünde durmak', -3]] }
  ],
  /* seçim ekranı (#/deal/sec) · no: madde → seviye başına desen; sevmediği olayın adı / kategorisi uyarsa seviye kırmızı */
  no: {
    opusme: [/^(lap )?kissing$/i, /^(lap )?kissing$/i, /lick neck|neck kiss|back of neck|body kiss|thigh kiss|^licking$/i],
    oksama: [null, /hand grab|^grip/i, /hand grab|fingering|boob grab/i],
    gogus: [/boob grab|breast cup/i, /boob grab|slap boob|tit slap|tit twist|four tit/i, /lick tits|^nipple|both nipples|nursing/i],
    sut: [/\bmilk\b(?! every| and hold)|milky|nursing|lactation/i, /\bmilk\b(?! every| and hold)|milky|nursing|lactation/i, /\bmilk\b(?! every| and hold)|milky|nursing|lactation/i],
    iz: [/hickey|\bbite\b|biting|breast mark/i, /hickey|\bbite\b|biting|neck bloom|neck feast/i],
    oral: [/cunnilingus|facesit/i, /blowjob|deepthroat/i, /\b69\b|cunnilingus|facesit|blowjob|deepthroat/i],
    vajinal: [/^((tight|ribbed|ultra thin|delay) )?condom$/i, /^nothing$/i, /^nothing$/i],
    anal: [/\banal\b(?! pee)|^((tight|ribbed|ultra thin|delay) )?condom$/i, /\banal\b(?! pee)|^nothing$/i],
    kondom: [/^((tight|ribbed|ultra thin|delay) )?condom$/i, /^(ultra thin )?condom$/i],
    bitis: [/^condom( cumshot)?$/i, /pull.?out/i, /^(?!condom).*cumshot|facial|swallow|oral creampie/i, /\banal\b.*(creampie|finish|load|overflow|flood)/i, /^(?!.*\b(anal|oral|legs)\b).*creampie/i],
    miktar: [null, null, /vaginal creampie/i, /high-volume|flood/i, /high-volume|vaginal creampie|overflow/i, /overflow|flood|high-volume/i, /overflow|flood|high-volume|vaginal creampie/i],
    posta: [null, /twice|second round|hard again/i, /twice|second round|hard again/i],
    fantezi: [/^(?!.*(golden|pee|milk)).*shower/i, /role.?play/i, /\btoys?\b|dildo|vibrat|\bplug/i, /bdsm|bondage|spank|nipple clamps/i, /\bpee\b|golden shower/i],
    ekstra: [null, null, /camera|recording|photo/i]
  },
  /* 💎 limit = base + Güven / 10 + Aşk / 10 + ilişki aşaması + kişilik (toplam en çok ±4), kırgınsa sad; en az min */
  limit: { base: 4, min: 3, sad: -4, pers: { 'Flörtöz': 3, 'Asi': 2, 'Özgüvenli': 2, 'Meraklı': 2, 'Neşeli': 1, 'Romantik': 1, 'Şımarık': 1, 'Soğuk': -3, 'Güvensiz': -2, 'Gergin': -2, 'Ciddi': -2, 'Mantıklı': -1, 'Kibirli': -1 } },
  /* 💬 tepki: kişilik grubu (mood) → an: hi karakter seçildi, ok kolay, hard 7+ 💎, near limite yakın, over limit aşıldı, no sevmediği madde, off madde kaldırıldı */
  mood: { shy: ['Utangaç', 'Güvensiz', 'Gergin'], flirt: ['Flörtöz', 'Şımarık', 'Özgüvenli'], rom: ['Romantik', 'Duygusal', 'Sadık', 'Anaç'], cold: ['Soğuk', 'Ciddi', 'Mantıklı', 'Kibirli'], wild: ['Asi', 'İnatçı', 'Alaycı', 'Manipülatif'] },
  say: {
    def: { hi: ['Peki, ne istediğini söyle bakalım 🙂'], ok: ['Olur, bu bana uyar 🙂', 'Tamam, kabul 😊'], hard: ['Bu büyük bir istek, biliyorsun değil mi? 😳', 'Hmm, bunun için sana güvenmem lazım.'], near: ['Sınırıma yaklaşıyorsun, haberin olsun 😅'], over: ['Bu kadarı fazla, bir şeyleri çıkar 🙅‍♀️', 'Dur, bu gece bu kadarına hazır değilim.'], no: ['Bunu sevmiyorum, listeden çıkar 🚫'], off: ['Tamam, onu sildim 👌'] },
    shy: { hi: ['Şey… yavaş yavaş konuşalım mı? 🙈'], ok: ['O-olur… 🙈', 'Peki… ama yavaş ol 😳'], hard: ['Bunu duyunca yüzüm kızardı… 😳', 'Çok utanıyorum ama… düşünürüm 🙈'], near: ['Biraz heyecanlandım, çok hızlı gitmesek? 🥺'], over: ['Bu bana çok fazla… lütfen biraz azalt 🥺', 'Ben… bu kadarını yapamam 🙈'], no: ['Ş-şey, bunu hiç sevmiyorum… 😣'], off: ['Oh, biraz rahatladım 😌'] },
    flirt: { hi: ['Hadi bakalım, beni etkile 😏'], ok: ['Mmm, güzel seçim 😘', 'Bunu isteyeceğini biliyordum 😏'], hard: ['Ooo, cesursun. Hoşuma gitti 🔥', 'Bunu hak etmen lazım tatlım 😈'], near: ['Yavaş tatlım, sınırımda dans ediyorsun 💃'], over: ['Gözün çok yükseklerde, biraz in aşağı 😏', 'Çok açgözlüsün, bu kadarı olmaz 💅'], no: ['Iyy, bu bende yok. Başka bir şey seç 🙅‍♀️'], off: ['Vazgeçtin mi? Korktun galiba 😜'] },
    rom: { hi: ['Önce gözlerime bak, sonra konuşalım 🥰'], ok: ['Seninle güzel olur 💗', 'Bunu ben de isterim 🥰'], hard: ['Bu benim için çok özel bir şey 💞', 'Bunun bir anlamı olmalı, söz ver bana 💗'], near: ['Kalbim hızlandı, biraz duralım mı? 💓'], over: ['Acele etmeyelim, önce birbirimizi tanıyalım 💗', 'Bu kadarı için daha çok zamana ihtiyacım var 🥺'], no: ['Beni düşünüyorsan bunu isteme, sevmiyorum 💔'], off: ['Beni düşündüğün için teşekkür ederim 💗'] },
    cold: { hi: ['Kısa tut, dinliyorum.'], ok: ['Kabul.', 'Olabilir.'], hard: ['Bu ucuz bir istek değil.', 'Bunun için iyi bir sebebin olmalı.'], near: ['Sınıra yaklaştın. Dikkat et.'], over: ['Hayır. Limitimi aştın.', 'Bu teklif fazla. Yeniden düşün.'], no: ['Sevmiyorum. Konu kapandı.'], off: ['Doğru karar.'] },
    wild: { hi: ['Sıkıcı bir teklifse hiç başlama 😼'], ok: ['Hah, bu mu? Kolay 😼', 'Olur, sorun değil 🤘'], hard: ['Bak sen, cesaretin varmış 😈', 'Oyun şimdi başladı 🔥'], near: ['Sabrımı zorluyorsun, az kaldı 😼'], over: ['Yok artık! O kadar da uzun boylu değil 🤨', 'Rüyanda görürsün 😹'], no: ['Asla. Bir daha sorma 🚫'], off: ['Pes ettin ha? 😹'] }
  },
  /* seçilen maddeye özel ikinci cümle (ok / hard) */
  sayT: {
    opusme: 'Önce dudaklarımdan başla.', oksama: 'Ellerin sıcak olsun yeter.', gogus: 'Nazik başla, gerisini ben söylerim.', sut: 'Bunu herkese vermem, bil.', iz: 'Nereye bırakacağını ben seçerim.', oral: 'Ama acele etmek yok.',
    vajinal: 'Gözlerimin içine bakacaksın.', anal: 'Çok yavaş başlayacaksın, söz mü?', kondom: 'Yanında yeterince getir.', bitis: 'Dediğim yerin dışına çıkmak yok.', miktar: 'Kaç gündür bekliyorsun sen?', posta: 'Enerjin yeter mi bakalım?', fantezi: 'Sınırları baştan konuşalım.', ekstra: 'Sabah kahvesi senden.'
  }
};
