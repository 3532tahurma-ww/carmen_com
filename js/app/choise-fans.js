  /* 👑 CarmenChoise (#/choise): 4 / 8 / 16 / 32 aday (cmAll) eleme turnuvası. Her maçta iki kız Carmen.com seanslarından teklif sunar;
   * birini ❤️ tercih edince o bir teklif, rakibi iki karşı teklif ekler. ✅ Onayla → diğeri elenir. Kazanan sözleriyle sohbet açar.
   * Oyun durumu bu sekmede: ui.ch { size, mode, th, fam, q: tur sırası (id), win: turu geçenler, rd / n0: tur no / tur başı kişi, log: oynanan maçlar, m: maç,
   * offers / hid: kazananların teklifleri / kapalı kart sırası, second / secOf: finalist + teselli teklifi } · ui.chMode / ui.chTh: kurulum seçimleri */
  const CH_SIZES = [4, 8, 16, 32];
  const chRoundName = n => n <= 2 ? 'Final' : n <= 4 ? 'Yarı final' : n <= 8 ? 'Çeyrek final' : 'Son ' + n;
  const CH_PITCH = ['Beni seç, pişman olmazsın 😘', 'Ona bakma, asıl eğlence bende 😏', 'Bu gece benimle olmalısın 💋', 'Bir kere dene, bir daha başkasına bakmazsın 🔥',
    'Seni gördüğüm an karar verdim: sen benimsin 😈', 'Ben ne istediğini biliyorum, o bilmiyor 🙈', 'Cömert davranırsan ben de cömert olurum 💄',
    'Onunla konuşma bile, ben buradayım 😘', 'Benimle geçen bir saat, onunla geçen bir geceden iyidir 🔥', 'Bak bana… başka birine bakmak istiyor musun hâlâ? 😏', 'Seçersen seni bir kral gibi ağırlarım 👑',
    'Benim yorumlarımı okudun mu? Hepsi 5 yıldız 😌', 'Sözlerimi tutarım, o sadece konuşur 💋', 'Ben sonuna kadar giderim, o yarı yolda bırakır 😈', 'Elimi tut, gerisini bana bırak 🥵',
    'Tek bakışta anladım: tam benim tipimsin 😍', 'Bu gece unutamayacağın bir şey istiyorsan, beni seç 🌹'];
  // 🆕 sevdiği yeni olaylardan söz eden tanıtımlar: %50 bunlardan biri
  const CH_PITCH_EV = {
    kondom: ['Kondomun takılı, içeri girmeden bile bitiririm seni 🎈', 'Lastikli sürtünmede benden iyisi yok 😈'],
    dus: ['Beni seç, duşta seni baştan aşağı köpükleyeyim 🧼', 'Seni duşta duvara yaslatırım, ona bakma 🚿', 'Köpüklü tenim ellerinden kayacak, söz 🧼'],
    sauna: ['Saunaya gel, havlumu senin için açayım 🧖‍♀️', 'Önce terleriz, sonra soğuk havuza atlarız ❄️', 'Tahta sekide unutamayacağın şeyler yaparım ♨️'],
    iseme: ['Benim ıslak fantezilerim var, onun yok 😳', 'Başkasına söylemediğim bir şeyi sana yaparım 💦'],
    gym: ['Beni seç, kapanıştan sonra salon ikimize kalsın 🏋️', 'Spot ol bana, gerisini soyunma odasında konuşuruz 😏'],
    bar: ['Benimle bara gel, tuvalet kabininin kilidi sağlam 🍸', 'Masanın altından elimi hissedeceksin, yüzüm hiç bozulmayacak 😈'],
    sinema: ['Arka sıra benim, mont da 🎬', 'Filmin sonunu hiç hatırlamayacaksın, söz 🍿'],
    mutfak2: ['Gece yarısı mutfağa gel, tişörtünle beklerim 🌙', 'Tezgâhta, buzdolabında, masada… mutfağın her yeri 🍳'],
    merdiven: ['Beni seç, yatak odasına kadar dayanamayacaksın 🪜', 'Merdiveni önünden çıkarım, eteğim kısa 😏'],
    camasir: ['Gömleğini giyip çamaşırhanede beklerim 👕', 'Makine sıkmaya geçince üstüne otururum 🌀'],
    balkon: ['Bornozumla balkonda beklerim, şehir izlesin 🌇', 'Korkuluğa eğilirim, sesimi sen bastırırsın 😈'],
    sikistir: ['Beni seç, seni duvara sıkıştırayım 🧱', 'Uyluklarım mengene gibi, ona bakma bile 🗜️😈', 'Göğüslerimin arasında kaybolursun, söz 🍈'],
    sagma: ['Bacaklarımla son damlana kadar sağarım 🥛😈', 'Beni seç, sayarak sağarım: bir… iki… üç… 🔢'],
    ofis3: ['Kalem eteğimle masanın altından yakalarım seni 💼', 'Yaka kartımdan çek, gerisini bana bırak 🪪😏'],
    engel: ['Beni seç, ama ben söylemeden gelmek yok 🛑😈', 'Seni kenarda tutarım, sonra sel gibi 🌊', 'Tam gelecekken dururum, sen yalvarırsın 😏'],
    kural: ['Kurallarım var: sürtünmek serbest, gelmek yasak 🍑🚫', 'Beni seç, geri sayarım: üç… iki… bir… dur 🔟']
  };
  // 💍 Hotwife ilanlar: "kocam da izliyor" sözleri ve teklifleri
  const CH_PITCH_HW = ['Kocam da izliyor, ona bakma 💍', 'Kocam izin verdi, seni bekliyorum 😈', 'Beni seç, kocama anlatacak bir şeyim olsun 🐂'];
  const CH_HW = [['💍', 'Kocam da izliyor', 'Köşedeki koltukta, izinli'], ['📸', 'Fotoğrafımızı kocama atarım', 'Onun da hoşuna gidiyor'], ['🐂', 'Bizim yatağımızda olur', 'Kocamın izniyle']];
  const chSay = c => { if ((c.fields || {}).hotwife && Math.random() < .5) return pick(CH_PITCH_HW); const has = new Set(feelEvents(c.likes || []).map(e => e.title)), th = Object.keys(CH_PITCH_EV).filter(k => CM_NEW_EV[k].some(t => has.has(t))); return th.length && Math.random() < .5 ? pick(CH_PITCH_EV[pick(th)]) : pick(CH_PITCH); };
  const CH_LEAN = ['Beni seçtin 😍 o zaman bir sürprizim daha var…', 'Doğru karar 😏 bak üstüne ne ekliyorum:', 'Biliyordum 💋 şimdi seni şımartma sırası bende:', 'Gözlerin bende kaldı, ödülünü al 😘',
    'Ah, bana döndün 🥵 o zaman şunu da al:', 'İyi ki beni seçtin, karşılığını fazlasıyla vereceğim 😈', 'Kalbim çarpıyor… al bakalım bir hediye daha 💗', 'Sana bir sır vereyim: bunu kimseye teklif etmedim 🤫',
    'Benimsin artık 😏 bunu da listeye ekle:', 'Gülümsemen yeter… ama ben daha fazlasını veririm 💋'];
  const CH_RIVAL = ['Dur, gitme! Bunu da ekliyorum 😳', 'Ondan daha iyisini veririm, bak:', 'Hayır hayır, son teklifim değil bu! 🥺', 'Bir şans daha ver, kaçırma bunu:', 'Ciddi misin? Peki, şuna ne dersin 😤',
    'Onu mu seçiyorsun?! Bak bende ne var 😤', 'Bekle… bunu duyunca fikrin değişecek 😈', 'Pişman olacaksın… ya da şunu dinle:', 'Tamam tamam, kartlarımı açıyorum 🥵', 'O sana bunu asla teklif etmez 😏',
    'Bir dakika! Sana özel bir şeyim var 🤫', 'Kaybetmeye hiç alışık değilim… al bakalım 😤'];
  const CH_OUT = ['Hıh, kaybeden sen oldun 😤', 'Peki… şanslı kız 💔', 'Bir gün geri gelirsin, biliyorum 😏', 'Tamam, ama aklın bende kalacak 😘',
    'Onunla mutlu olamazsın, haberin olsun 😤', 'Numaram hâlâ ilanda… pişman olursan 😉', 'Kaybettim ama gece daha uzun 🌙', 'Gözlerim yaşardı… şaka, sen kaybettin 💅', 'İyi eğlenceler… benim yerime 💔', 'Bir dahaki sefere beni seçeceksin, göreceksin 😏'];
  const CH_GIFT = [['🍾', 'Şampanya benden', 'Buz gibi, iki kadeh'], ['🔁', 'İkinci tur bedava', 'Dinlenince bir daha, ücretsiz'], ['⏱️', '+30 dakika ücretsiz', 'Saate bakmak yok'], ['🚕', 'Ben gelirim, yol ücreti yok', 'Adresi at, yeter'],
    ['📸', 'Seans sonrası özel fotoğraflar', 'Sadece sana, telefonuna'], ['👗', 'İstediğin kostümle gelirim', 'Hemşire, sekreter, öğrenci… sen seç'], ['🛁', 'Önce beraber duş, sonra masaj', 'Köpüklü, yağlı, uzun'],
    ['🌙', 'Gece kalırım, kahvaltı dahil', 'Sabah da uyandırırım 😏'], ['🎁', 'Bir sonraki seans yarı fiyatına', 'Bu bir söz'], ['👠', 'Topuklularımı hiç çıkarmam', 'Sadece onlar kalır'],
    ['👙', 'İç çamaşırını sen seç', 'Hangisini istersen onu giyerim'], ['💆', 'Sırt masajı hediye', 'Sıcak yağla, yarım saat'], ['🎥', 'Kayda alabilirsin', 'Yüzüm görünmesin yeter 😈'], ['🍓', 'Çikolata ve çilek', 'Tenimin üstünden yersin'],
    ['🗣️', 'Bütün gece "efendim" derim', 'Ne istersen, nasıl istersen'], ['🙈', 'Arkadaşıma da haber veririm', 'Bir dahaki sefere ikimiz 😏'], ['💌', 'Sabaha kadar mesajlaşırız', 'Seanstan sonra da seninim'], ['🕯️', 'Mum ışığı, şarap, yavaş müzik', 'Sevgili gibi'],
    ['🧖‍♀️', 'Önce sauna, sonra soğuk havuz', 'Isınır, serinleriz, sadece ikimiz'], ['🧼', 'Duşta seni ben yıkarım', 'Baştan aşağı, köpüklü']];
  // 💦 boşalma teklifleri: dışarısı herkese; içe boşalma sadece izin verene (cmProt)
  const CH_OUTC = [['😈', 'Yüzüme boşalabilirsin', 'Gözlerini benden ayırma'], ['👅', 'Ağzıma boşal, hepsini yutarım', 'Bir damla bile kaçırmam'], ['🍒', 'Göğüslerime boşalabilirsin', 'Sonra tenime yayarım'],
    ['🍑', 'Kalçalarıma boşal', 'Omzumun üstünden izlerim 😏'], ['🔁', 'İki kere boşaltırım seni', 'Biri ağzıma, biri istediğin yere'], ['🦵', 'Bacaklarıma, karnıma… her yerime', 'Seçim tamamen senin'],
    ['🥵', 'Boşalırken gözlerine bakarım', 'O ifadeyi görmek istiyorum'], ['💋', 'Sonunda temizlemek benden', 'Dudaklarımla, yavaşça'],
    ['👅', 'Dilimin üstüne boşal', 'Sonra yavaşça yutarken izle'], ['😈', 'Yüzüme boşalınca fotoğrafını çek', 'Sadece senin telefonunda'], ['🍒', 'Göğüslerimin arasında bitir', 'Sıkıca bastırırım, kaçamazsın'],
    ['💄', 'Rujumun üstüne boşal', 'Dudaklarım parlasın'], ['👓', 'Gözlüğüme boşalabilirsin', 'Sekreter fantezisi bedava 😏'], ['🦶', 'Ayaklarıma boşal', 'Topuklularımla oynarım sonra'],
    ['🙇‍♀️', 'Dizlerimin üstünde beklerim', 'Ağzım açık, gözlerim sende'], ['🔄', 'Her pozisyonda ayrı final', 'Ağız, göğüs, yüz… sırayla'], ['🍯', 'Karnıma boşal, parmaklarımla yayarım', 'Seni izleyerek tadına bakarım'],
    ['💦', 'Saçlarıma bile boşalabilirsin', 'Duşu sonra beraber alırız'], ['🫦', 'Son damlayı emerim', 'Bitti sanacaksın, bitmeyecek'], ['🎯', 'Nereye istersen oraya', 'Hedefi sen seç, ben razıyım'],
    ['🍷', 'Kadehe boşal, içerim', 'Gözünün içine bakarak 😈'], ['🔁', 'Üç kez boşalana kadar bırakmam', 'Sabaha kadar sürse bile']];
  const CH_INC = [['💦', 'İçime boşalabilirsin', 'Hem de istediğin kadar'], ['💦', 'Her turda içime', 'Bütün gece doldurabilirsin'], ['🥵', 'İçime bırakırken bacaklarımla kilitlerim', 'Son damlana kadar bırakmam'],
    ['💗', 'İçimden taşana kadar doldur', 'Sonra sana göstereceğim 😈'], ['🍑', 'Arkama da boşalabilirsin', 'İki delik, iki final'], ['😳', '"İçime bırak" diye yalvaracağım', 'Söz veriyorum'],
    ['🤰', 'İçime boşal, hamile kalma fantezisi', 'Kulağına "doldur beni" diye fısıldarım'], ['🛏️', 'İçime boşalınca çıkma, öyle kal', 'İçimde yumuşamanı istiyorum'], ['🔥', 'Kondomsuz ve içime, ekstra yok', 'Tamamen doğal, sonuna kadar'],
    ['💞', 'Aynı anda boşalalım', 'Ben de seninle birlikte gelirim'], ['🍑', 'Arkadan içime, en derine', 'Kalçamı sıkıca tut'], ['💦', 'İçimden akarken izle', 'Sonra parmaklarımla sana göstereceğim'],
    ['🌙', 'Gece boyunca her seferinde içime', 'Kaç tur dayanırsan'], ['😈', 'Beni doldur, sonra tekrar', 'Bir kere yetmez bana'], ['🥺', 'Son anda çıkmana izin vermem', 'Bacaklarım kilit, kaçış yok'],
    ['👅', 'İçime boşal, sonra temizlerim', 'Ağzımla, tek tek'], ['💗', 'İçime boşalırken öp beni', 'O anı ikimiz yaşayalım']];
  // adayın teklif havuzu: indirimli seanslar + sevdikleri hediye + kondom / boşalma + jestler; karışık sıra
  function chPool(c) {
    const p = cmProt(c), s = cmSessions(c), sv = feelEvents(c.likes || []);
    const ses = sample(s, 3).map(x => { const d = pick([10, 15, 20, 25, 30, 40]), k = Math.round(x.kon * (100 - d) / 5000) * 50; return [x.ic, `${x.name} %${d} indirimli`, `${cmTl(x.kon)} yerine ${cmTl(k)}`]; });
    const evOffer = e => [evEmo(e), `${e.title} benden hediye`, pick(['Ekstra ücret yok', 'Seansa dahil', 'Senin için, bedava', 'İstediğin kadar'])];
    const ev = sample(sv, 4).map(evOffer);
    // 🆕 yeni olaylardan da teklif: 💔 / 🚫'leri hariç; işeme olayları sadece zaten sevene
    const liked = new Set(c.likes || []), got = new Set(ev.map(o => o[1]));
    const nw = sample(Object.keys(CM_NEW_EV).flatMap(k => cmNewEvs(k, c).filter(e => k !== 'iseme' || liked.has(e.id))), 3).map(evOffer).filter(o => !got.has(o[1]));
    const prot = p.need ? [['🛡️', 'Kondomu ağzımla takarım', 'Kuralım kural ama keyfi ayrı 😈'], ...sample(CM_KONC, 3).map(([t, d]) => ['🛡️', t.replace(/\.$/, ''), d])] : [['🔥', 'Kondomsuz, ek ücret yok', p.pill ? 'Hap kullanıyorum, içi rahat olsun' : p.pull ? 'Sonunda dışarı boşalman yeter' : 'Hiçbir şey kullanmasan da olur 😈']];
    if (p.inside) prot.push(...sample(CH_INC, 4));
    // ❌ daha önce reddettiğin teklifleri bir daha sunmaz (chDeal.no)
    const no = new Set((c.chDeal || {}).no || []);
    return [...ses, ...ev, ...nw, ...((c.fields || {}).hotwife ? sample(CH_HW, 2) : []), ...prot, ...sample(CH_OUTC, p.inside ? 4 : 6), ...sample(CH_GIFT, 4)].filter(o => !no.has(o[1])).sort(() => Math.random() - .5);
  }
  const CH_MAX = 2;
  /* v1325: 🎯 tema filtresi · 🙈 kör mod · 🌳 aile turnuvası · ⚔️ rövanş · 🎁 kapalı kart · ❌ teklif reddi · 🃏 joker · 🏅 şampiyonluk · 🥈 finalist teselli ·
   * 📜 geçmiş (amor-stories:choise) · 📒 söz defteri (chDeal.list → chRemind) · 🏆 elenen kızın kazanana Rekabet'i (rvAdd, akrabaysa +2) + sohbetine kırgın mesaj */
  const CH_THEMES = [['all', '👥 Hepsi', () => true], ['mine', '💜 Karakterlerim', c => !!byId(c.id)], ['ads', '📢 İlan kızları', c => !byId(c.id)], ['vip', '👑 VIP', c => cmVip(c)],
    ['hw', '💍 Hotwife', c => !!(c.fields || {}).hotwife], ['genc', '🌸 18–25', c => famAge(c) <= 25], ['orta', '💃 26–34', c => famAge(c) >= 26 && famAge(c) <= 34], ['olgun', '🍷 35+', c => famAge(c) >= 35],
    ['champ', '🏅 Şampiyonlar', (c, w) => !!w[rvKey(c)]]];
  const CH_MODES = [['normal', '⚔️ Normal', 'Fotoğraflar ve isimler açık'], ['blind', '🙈 Kör', 'Sadece teklifler görünür; kazanan sonunda açılır']];
  // 📜 kalıcı kayıt: localStorage amor-stories:choise { hist: [{ at, size, mode, th, fam, champ (rid), name, fin }] son 30, wins: { rid: şampiyonluk sayısı } }
  const chState = v => {
    try {
      if (v) localStorage.setItem('amor-stories:choise', JSON.stringify(v));
      const s = JSON.parse(localStorage.getItem('amor-stories:choise') || '{}') || {};
      return { hist: s.hist || [], wins: s.wins || {} };
    } catch (e) { return { hist: [], wins: {} }; }
  };
  const chWins = c => +chState().wins[rvKey(c)] || 0;
  const chCands = th => { const t = CH_THEMES.find(x => x[0] === th) || CH_THEMES[0], w = chState().wins; return cmAll().filter(c => t[2](c, w)); };
  // 🌳 aile turnuvası: en az iki kişilik aileler (karakter + akrabaları), tekrarsız
  function chFams() {
    const seen = new Set();
    return chars().filter(c => famOf(c).length).map(c => [c, ...famOf(c).map(([o]) => o)])
      .filter(l => { const k = l.map(x => x.id).sort().join(); if (seen.has(k)) return false; seen.add(k); return true; });
  }
  const CH_FAM_SAY = { anne: ['Annem mi? Tecrübe güzel ama ben daha tazeyim 😏', 'Anneciğim, bu sefer bana bırak 😘'], kızı: ['Kızım genç, ben ne yapacağını bilirim 😏', 'Kızım, ayıp oluyor… ama beni seçecek 💋'],
    kardeş: ['Yine mi sen? Bu sefer ben kazanacağım 😤', 'Kardeşimi seçme, o hep yarı yolda bırakır 😈'], teyze: ['Teyzeciğim, sıra gençlerde 😏', 'Teyzem anlatır, ben yaparım 😈'],
    yeğen: ['Yeğenim tatlı ama daha çok şey öğrenecek 😏', 'Teyzesini seç, pişman olmazsın 💋'] };
  const CH_REVANS = ['Geçen sefer beni elemiştin… bu sefer olmaz 😤', 'Rövanş! Bu sefer fazlasıyla geldim ⚔️', 'Ona kaybetmeyi unutmadım, al bakalım 😈'];
  const CH_CHAMP_SAY = ['Şampiyonu tanıyorsun 🏅 yine beni seç', 'Kaç kere kazandım, saymayı bıraktım 😏', 'Kupalarım rafta, sıradaki sensin 🏅'];
  const CH_JOKER = ['🃏 Onun verdiğini ben de veriyorum, hem de fazlasıyla!', '🃏 Kopyaladım, üstüne koydum 😏', '🃏 O ne verirse ben ikiye katlarım 😤'];
  const CH_REJ = ['Peki, onu istemiyorsun 🙈 şuna ne dersin?', 'Tamam, not ettim 📝 bir daha sunmam', 'Anlaşıldı… başka bir şey 😏'];
  const CH_OPEN = ['🎁 Kartımı açtın! Sürpriz…', '🎁 Merak ettin değil mi? 😏'];
  const CH_FAM_OUT = ['Aile içinde kaybetmek… bunu unutmam 😤', 'Bu sofrada konuşulacak 😠', 'Kutla bakalım… şimdilik 😤'];
  const CH_LOST = ['Turnuvada seçtiğin {d} oldu, ben değil… gerçekten mi? 😤', 'CarmenChoise\'da kaybettim, kazanan {d}… bunu unutmam 😤', 'Duydum, {d} kazanmış. Bir dahaki sefere göreceksin 😏'];
  const CH_LOST_KIN = ['Turnuvada seni {d} kazandı… ailede bunu konuşacağız 😤', 'Kaybettim, kazanan {d}. Yarış bitmedi 🏆😤'];
  const CH_SECOND = ['Finalde kaybettim ama… bir gün beni ara 🥈', 'Neredeyse kazanıyordum 🥺 sana bir teselli teklifim var', 'İkinci oldum ama sana birinci gibi davranırım 😘'];
  const CH_REMIND = ['Söz vermiştim: {t} {ic} unutmadım 😘', 'CarmenChoise\'daki sözüm hâlâ geçerli: {t} {ic}', 'Bak, sözümü tutuyorum: {t} {ic} 😏'];
  // fam: aile turnuvası üyeleri; yoksa temadan size kişi. ⚔️ rövanş: rakibine 2+ Rekabet'i olan kızın rakibi %60 turnuvaya girer, ilk turda eşleşirler
  function chStart(size, fam) {
    const th = ui.chTh || 'all', q = (fam ? sample(fam, fam.length) : sample(chCands(th), size)).map(c => c.id);
    if (!fam) q.slice().forEach(id => {
      const c = cmFind(id), r = c && rvList(c).find(([o, v]) => v >= 2 && cmFind(o.id));
      if (!r || Math.random() > .6) return;
      const i = q.indexOf(id), p = i ^ 1;
      if (p >= q.length) return;
      const j = q.indexOf(r[0].id);
      if (j < 0) q[p] = r[0].id; else [q[p], q[j]] = [q[j], q[p]];
    });
    ui.ch = { size: q.length, mode: ui.chMode || 'normal', th: fam ? 'fam' : th, fam: !!fam, q, win: [], m: null, rd: 1, n0: q.length, log: [], offers: {}, hid: {} };
    chMatch();
  }
  // sıradaki maç; tur bitince kazananlar (+ bay geçen) yeni tur olur, tek kişi kalınca şampiyon. Her kızın ikinci teklifi 🎁 kapalı kart
  function chMatch() {
    const g = ui.ch;
    if (g.q.length < 2 && g.win.length) { g.q = [...g.q, ...g.win]; g.win = []; g.rd++; g.n0 = g.q.length; }
    if (g.q.length === 1) { g.m = null; g.champ = g.q[0]; chEnd(); return; }
    const A = cmFind(g.q[0]), B = cmFind(g.q[1]), kin = isKin(A, B), rem = !kin && Math.max(rvGet(A, B), rvGet(B, A)) >= 2;
    const side = (c, o) => {
      const pool = chPool(c), r = kin && (c.fam || {})[o.id], ven = rem && rvGet(c, o) >= 2;
      const s = { id: c.id, pool, offers: [pool.shift(), pool.shift()].filter(Boolean), ext: 0, jk: 0 };
      if (ven && pool.length) s.offers.push(pool.shift());
      s.hid = s.offers.length > 1 ? 1 : -1;
      s.say = r && CH_FAM_SAY[r] ? pick(CH_FAM_SAY[r]) : ven ? pick(CH_REVANS) : chWins(c) >= 3 && Math.random() < .5 ? pick(CH_CHAMP_SAY) : chSay(c);
      return s;
    };
    g.m = { a: side(A, B), b: side(B, A), lean: '', max: CH_MAX, rej: 0, kin, rem };
  }
  // 🃏 joker: rakibinin son teklifini kopyalar, indirimse ikiye katlar (en çok %60)
  function chJoker(o) {
    const m = /^(.+) %(\d+) indirimli$/.exec(o[1]);
    return m ? [o[0], `${m[1]} %${Math.min(60, +m[2] * 2)} indirimli`, 'Onunkinin iki katı indirim 😤'] : [o[0], o[1], 'Onunkinin aynısı, üstüne bir öpücük 😘'];
  }
  function chLean(k) {
    const m = ui.ch.m, me = m[k], rv = m[k === 'a' ? 'b' : 'a'];
    m.lean = k;
    // tercih başına her biri 1 teklif; maç boyunca en fazla m.max ek teklif (kapalı kartı açınca 1 azalır)
    const give = (s, lines) => { const got = s.ext < m.max ? s.pool.splice(0, 1) : []; s.ext += got.length; s.offers.push(...got); s.say = got.length ? pick(lines) : 'Verebileceğim her şeyi verdim, karar senin 🙈'; };
    give(me, CH_LEAN);
    const last = me.offers.filter((o, i) => i !== me.hid).pop();
    if (!rv.jk && last && rv.ext < m.max && Math.random() < .4) { rv.jk = 1; rv.ext++; rv.offers.push(chJoker(last)); rv.say = pick(CH_JOKER); }
    else give(rv, CH_RIVAL);
  }
  function chOpen(k) {
    const m = ui.ch.m, s = m[k];
    if (s.hid < 0) return;
    s.hid = -1; m.max = Math.max(0, m.max - 1); s.say = pick(CH_OPEN);
  }
  // ❌ maç başına bir teklif reddi: yerine yenisi gelir, kız hatırlar (chDeal.no → chPool bir daha sunmaz)
  function chRej(k, i) {
    const m = ui.ch.m, s = m[k];
    if (m.rej || i === s.hid || !s.offers[i]) return;
    const [o] = s.offers.splice(i, 1), c = cmFind(s.id), nx = s.pool.shift();
    if (nx) s.offers.splice(i, 0, nx); else if (i < s.hid) s.hid--;
    m.rej = 1; s.say = pick(CH_REJ);
    if (c) { c.chDeal = { ses: {}, ...(c.chDeal || {}) }; c.chDeal.no = [...new Set([...(c.chDeal.no || []), o[1]])]; if (!byId(c.id)) cmSaveAds(); save(); }
  }
  // 🥈 finalist teselli teklifi: bir seansında %25 indirim
  const chSecOffer = c => { const l = cmSessions(c), s = l[cmNum(c, 'ch2', Math.max(1, l.length))]; return s ? [s.ic, `${s.name} %25 indirimli`, `${cmTl(s.kon)} yerine ${cmTl(Math.round(s.kon * .75 / 50) * 50)}`] : ['🎁', 'Bir sonraki seans yarı fiyatına', 'Teselli sözüm']; };
  // 📒 söz defteri: her söz sohbette bir kez (%12) hatırlatılır, sonra kullanıldı sayılır
  function chRemind(c) {
    const l = ((c && c.chDeal) || {}).list, x = l && l.find(y => !y.used);
    if (!x || Math.random() > .12) return '';
    x.used = Date.now();
    return pick(CH_REMIND).replace('{t}', x.t.toLocaleLowerCase('tr')).replace('{ic}', x.ic);
  }
  // 🏆 şampiyon belli: geçmiş + şampiyonluk, 👑 aile şampiyonu, kaybedenlerin kırgın mesajları (karakterse ve sohbeti varsa, en çok 3)
  function chEnd() {
    const g = ui.ch, c = cmFind(g.champ), fl = g.log[g.log.length - 1], sec = fl && (fl.w === fl.a ? fl.b : fl.a), S = sec && cmFind(sec);
    g.second = sec || '';
    const st = chState(), k = rvKey(c);
    st.wins[k] = (+st.wins[k] || 0) + 1;
    st.hist = [{ at: Date.now(), size: g.size, mode: g.mode, th: g.th, fam: g.fam, champ: k, name: c.name, fin: S ? S.name : '' }, ...st.hist].slice(0, 30);
    chState(st);
    if (g.fam && byId(c.id)) c.famCrown = Date.now();
    let n = 0;
    g.log.slice().reverse().forEach(x => {
      const L = byId(x.w === x.a ? x.b : x.a), W = cmFind(x.w), t = n < 3 && L && W && currentThread(L);
      if (!t) return;
      msgsOf(t).push({ id: Store.uid(), from: 'her', text: pick(isKin(L, W) ? CH_LOST_KIN : CH_LOST).replace(/\{d\}/g, W.name.split(' ')[0]), ts: Date.now() + n });
      n++;
    });
    save();
  }
  /* 👑 kazananın sözleri tutulur (c.chDeal): Carmen.com ön görüşmesinde indirimli seans / kondomsuz ek ücretsiz / bir sonraki yarı fiyat (tek sefer),
   * süre ekleri (+30 dk, ikinci tur +60 dk, gece kalır → sabaha kadar); "… benden hediye" olayları ❤️ sevdiklerine girer (💔'den çıkar) */
  function chKeep(c, offers) {
    const d = c.chDeal = { ses: {}, ...(c.chDeal || {}) }, all = allEvents(), low = s => String(s || '').toLocaleLowerCase('tr');
    offers.forEach(([, t]) => {
      const m = /^(.+) %(\d+) indirimli$/.exec(t), g = / benden hediye$/.exec(t);
      if (m) d.ses[m[1]] = Math.max(d.ses[m[1]] || 0, +m[2]);
      else if (g) { const e = all.find(x => low(x.title) === low(t.slice(0, g.index))); if (e) { c.likes = [...new Set([...(c.likes || []), e.id])]; c.dislikes = (c.dislikes || []).filter(id => id !== e.id); } }
      else if (t === 'Kondomsuz, ek ücret yok' || t === 'Kondomsuz ve içime, ekstra yok') d.rawFree = 1;
      else if (t === '+30 dakika ücretsiz') d.plus = (d.plus || 0) + 30;
      else if (t === 'İkinci tur bedava') d.plus = (d.plus || 0) + 60;
      else if (t === 'Gece kalırım, kahvaltı dahil') d.night = 1;
      else if (t === 'Bir sonraki seans yarı fiyatına') d.half = 1;
    });
    // 💦 içe boşalma sözü verdiyse o olaylar 💔'den çıkar
    if (offers.some(([, t]) => CH_INC.some(x => x[1] === t))) { const no = feelEvents(c.dislikes || []).filter(isInsideCum).map(e => e.id); c.dislikes = (c.dislikes || []).filter(id => !no.includes(id)); }
    // 📒 söz defteri (chRemind)
    const have = new Set((d.list || []).filter(x => !x.used).map(x => x.t));
    d.list = [...(d.list || []), ...offers.filter(o => !have.has(o[1])).map(([ic, t, s]) => ({ ic, t, s: s || '', at: Date.now(), used: 0 }))].slice(-30);
    save();
  }
  function chConfirm() {
    const g = ui.ch, m = g.m, w = m[m.lean], l = m[m.lean === 'a' ? 'b' : 'a'];
    // 🏆 elenen kızın kazanana Rekabet'i +1 (akrabaysa +2)
    rvAdd(cmFind(l.id), cmFind(w.id), m.kin ? 2 : 1);
    g.log.push({ rd: g.rd, n0: g.n0, a: m.a.id, b: m.b.id, w: w.id });
    g.last = { win: w.id, lose: l.id, say: pick(m.kin ? CH_FAM_OUT : CH_OUT) };
    g.offers[w.id] = w.offers; g.hid[w.id] = w.hid;
    g.win.push(w.id);
    g.q = g.q.slice(2);
    save();
    chMatch();
  }
  const chBlind = () => !!(ui.ch && ui.ch.mode === 'blind' && !ui.ch.champ);
  const chFirst = c => esc(((c || {}).name || 'İsimsiz').split(' ')[0]);
  const chPic = (c, bl) => bl ? '<span class="ch-pic ch-blind"><span>🙈</span></span>' : `<span class="ch-pic">${c.photo ? `<img src="${esc(c.photo)}" alt="" onerror="this.remove()">` : `<span class="mt-ini">${esc((c.name || '?')[0])}</span>`}${cmVip(c) ? '<em class="cm-badge vip">👑 VIP</em>' : ''}</span>`;
  const chName = (c, bl) => { if (bl) return '<b>Gizli aday</b><small>📍 ? · ⭐ ?</small>'; const w = chWins(c);
    return `<b>${chFirst(c)}${c.age ? `<span>, ${esc(c.age)}</span>` : ''}${w ? ` <em class="ch-win" title="CarmenChoise şampiyonluğu">🏅×${w}</em>` : ''}</b><small>📍 ${esc(c.city || 'Gizli')} · ⭐ ${cmStars(c)}</small>`; };
  // x: { hid: kapalı kart, k: açılabilir taraf, rej: 'a:1' reddet düğmesi, sur: şampiyonun açılmamış kartı }
  const chOffer = (o, isNew, x = {}) => x.hid
    ? `<li class="hid"><i>🎁</i><span><b>Kapalı kart</b><small>${x.k ? 'Açarsan bu maçta ek teklif hakkı 1 azalır' : 'Kazanırsa açılır'}</small></span>${x.k ? `<button type="button" class="ch-x" data-chopen="${x.k}">Aç</button>` : ''}</li>`
    : `<li class="${isNew ? 'new' : ''}${x.sur ? ' sur' : ''}"><i>${o[0]}</i><span><b>${x.sur ? '🎁 ' : ''}${esc(o[1])}</b>${o[2] ? `<small>${esc(o[2])}</small>` : ''}</span>${x.rej ? `<button type="button" class="ch-x" data-chrej="${x.rej}" title="Bu teklifi istemiyorum">✕</button>` : ''}</li>`;
  // 🌳 eşleşme ağacı: oynanan maçlar (kazanan altın) + bu turun kalanları (sıradaki parlak); kör modda isimler ❔
  function chTree(g) {
    const bl = chBlind(), nm = id => bl ? '❔' : chFirst(cmFind(id));
    const rds = [...new Set(g.log.map(x => x.rd))];
    if (!g.champ && !rds.includes(g.rd)) rds.push(g.rd);
    const mt = (a, b, w, cls) => `<span class="ch-mt${cls || ''}"><i${w === a ? ' class="w"' : ''}>${nm(a)}</i><i${w === b ? ' class="w"' : ''}>${b ? nm(b) : '⏭️ bay'}</i></span>`;
    const col = rd => {
      const done = g.log.filter(x => x.rd === rd), cur = rd === g.rd && !g.champ, pairs = [];
      if (cur) for (let i = 0; i < g.q.length; i += 2) pairs.push([g.q[i], g.q[i + 1] || '']);
      return `<div class="ch-rd"><b>${chRoundName((done[0] || {}).n0 || g.n0)}</b>${done.map(x => mt(x.a, x.b, x.w)).join('')}${pairs.map((p, i) => mt(p[0], p[1], '', i ? '' : ' now')).join('')}</div>`;
    };
    return `<details class="ch-tree"${g.champ ? ' open' : ''}><summary>🌳 Eşleşme ağacı</summary><div class="ch-rds">${rds.map(col).join('')}${g.champ ? `<div class="ch-rd"><b>🏆</b><span class="ch-mt"><i class="w">${nm(g.champ)}</i></span></div>` : ''}</div></details>`;
  }
  function renderChoise() {
    const g = ui.ch;
    const bar = appBar('cm', 'Carmen<i>Choise</i>', 'carmenchoise.com', '#/booble');
    let body;
    if (!g) {
      const th = ui.chTh || 'all', md = ui.chMode || 'normal', cands = chCands(th), st = chState(), fams = chFams();
      const book = chars().filter(c => ((c.chDeal || {}).list || []).length);
      const top = Object.entries(st.wins).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([k, n]) => [rvFind(k), n]).filter(([c]) => c);
      body = `<div class="cm-hero"><h1>Carmen<i>Choise</i></h1><p>Kaç kız yarışsın? Her turda ikisi seni ikna etmeye çalışır; seçtiğin kalır, diğeri elenir.</p></div>
        <div class="ch-opts"><small>Mod</small><div>${CH_MODES.map(([k, l, d]) => `<button type="button" data-chmode="${k}" class="${md === k ? 'on' : ''}" title="${esc(d)}">${l}</button>`).join('')}</div>
          <small>Tema</small><div>${CH_THEMES.map(([k, l]) => `<button type="button" data-chth="${k}" class="${th === k ? 'on' : ''}">${l}</button>`).join('')}</div></div>
        <div class="ch-sizes">${CH_SIZES.map(n => `<button type="button" data-chs="${n}"${cands.length < n ? ' disabled' : ''}><b>${n}</b><small>${n === 4 ? 'hızlı' : n === 32 ? 'büyük turnuva' : chRoundName(n / 2) + "'den başlar"}</small></button>`).join('')}</div>
        <p class="ch-note">👥 ${cands.length} aday${th === 'all' ? ': karakterlerin + Carmen.com ilan kızları' : ' bu temada'}${md === 'blind' ? ' · 🙈 kör mod: kazanan sonunda açılır' : ''}</p>
        ${fams.length ? `<div class="ch-box"><h3>🌳 Aile turnuvası</h3><p>Sadece bir ailenin kızları yarışır; kaybeden kazanana karşı 🏆 Rekabet +2 alır. Şampiyon 7 gün 👑 aile şampiyonu olur: akrabaları onunla olanları daha geç öğrenir.</p>
          <div class="ch-fams">${fams.map(l => `<button type="button" data-chfam="${l[0].id}">${l.map(chFirst).join(' · ')}<small>${l.length} kişi</small></button>`).join('')}</div></div>` : ''}
        ${book.length ? `<div class="ch-box"><h3>📒 Söz defteri</h3>${book.map(c => `<p><a href="#/p/${c.id}"><b>${chFirst(c)}</b></a> ${c.chDeal.list.map(x => `<span class="ch-promise${x.used ? ' used' : ''}" title="${x.used ? 'Hatırlattı' : 'Bekliyor'}">${x.ic} ${esc(x.t)}</span>`).join('')}</p>`).join('')}</div>` : ''}
        ${st.hist.length ? `<div class="ch-box"><h3>📜 Geçmiş</h3><ul class="ch-hist">${st.hist.slice(0, 8).map(h => `<li><b>🏆 ${esc((h.name || '').split(' ')[0])}</b> <small>${h.fam ? '🌳 aile' : h.size + ' kişi'}${h.mode === 'blind' ? ' · 🙈' : ''}${h.fin ? ` · finalde ${esc(h.fin.split(' ')[0])}` : ''} · ${new Date(h.at).toLocaleDateString('tr')}</small></li>`).join('')}</ul>
          ${top.length ? `<p class="ch-top">🏅 En çok kazananlar: ${top.map(([c, n]) => `${chFirst(c)} ×${n}`).join(' · ')}</p>` : ''}</div>` : ''}`;
    } else if (g.champ) {
      const c = cmFind(g.champ), offers = g.offers[g.champ] || [], hi = g.hid[g.champ], S = g.second && cmFind(g.second);
      if (S && !g.secOf) { g.secOf = chSecOffer(S); g.secSay = pick(CH_SECOND); }
      body = `<div class="ch-champ">${chPic(c)}<h2>🏆 ${chFirst(c)} kazandı!</h2><p>"${g.fam ? 'Ailenin şampiyonu benim 👑' : `${g.size} kız arasından beni seçtin 😍`} Söz verdiklerimin hepsi geçerli."</p>
        <ul class="ch-offers">${offers.map((o, i) => chOffer(o, false, { sur: i === hi })).join('')}</ul>
        <div class="ch-acts"><button type="button" class="ch-go" id="chMsg">💬 Mesaj at</button><button type="button" id="chNew">🔄 Yeni turnuva</button></div>
        ${S ? `<div class="ch-second">${chPic(S)}<div><b>🥈 ${chFirst(S)}</b><p class="ch-say">💬 ${esc(g.secSay)}</p><ul class="ch-offers">${chOffer(g.secOf)}</ul><button type="button" class="ch-lean" id="chSec">💬 Ona da yaz</button></div></div>` : ''}</div>
        ${chTree(g)}`;
    } else {
      const m = g.m, bl = chBlind(), idx = g.win.length + 1, n = Math.floor(g.n0 / 2), A = cmFind(m.a.id), B = cmFind(m.b.id);
      const side = k => { const s = m[k], c = cmFind(s.id), on = m.lean === k;
        return `<div class="ch-side${on ? ' on' : m.lean ? ' off' : ''}">${chPic(c, bl)}<span class="ch-meta">${chName(c, bl)}</span>
          <p class="ch-say">💬 ${esc(s.say)}</p><ul class="ch-offers">${s.offers.map((o, i) => chOffer(o, i === s.offers.length - 1 && m.lean, i === s.hid ? { hid: 1, k } : { rej: m.rej ? '' : `${k}:${i}` })).join('')}</ul>
          <button type="button" class="ch-lean" data-chl="${k}">${on ? '❤️ Tercihin' : '🤍 Onu tercih et'}</button></div>`; };
      const lose = m.lean && cmFind(m[m.lean === 'a' ? 'b' : 'a'].id), last = g.last && cmFind(g.last.lose);
      const av = m.rem && (rvGet(A, B) >= 2 ? A : B);
      const fr = FAM_ROLE[(A.fam || {})[B.id]];
      const tag = m.kin ? `<p class="ch-tag"><span>🌳 Aile düellosu${bl ? '' : `: ${chFirst(A)} ve ${chFirst(B)}`}</span>${fr && !bl ? ` · <span>${fr[0]} ${esc(fr[1])}</span>` : ''} · <span>kaybedenin Rekabet'i +2</span></p>`
        : av ? `<p class="ch-tag"><span>⚔️ Rövanş${bl ? '' : `: ${chFirst(av)} hesap soruyor`}</span> · <span>ek teklifle geldi</span></p>` : '';
      body = `<div class="ch-head"><b>${chRoundName(g.n0)}</b><small>Maç ${idx}/${n} · ${g.fam ? '🌳 aile turnuvası' : `${g.size} kişilik turnuva`}${bl ? ' · 🙈 kör' : ''}</small></div>
        ${last ? `<p class="ch-last">❌ ${bl ? 'Gizli aday' : chFirst(last)} elendi: "${esc(g.last.say)}"</p>` : ''}${tag}
        <div class="ch-duel">${side('a')}<span class="ch-vs">VS</span>${side('b')}</div>
        <p class="ch-hint">${m.rej ? '✕ Bu maçtaki ret hakkını kullandın' : '✕ Maç başına bir teklifi reddedebilirsin; kız bunu hatırlar'} · 🎁 Kalan ek teklif hakkı: ${m.max}</p>
        <div class="ch-acts"><button type="button" class="ch-go" id="chOk"${m.lean ? '' : ' disabled'}>${m.lean ? `✅ Onayla: ${bl ? 'diğeri' : chFirst(lose)} elensin` : '✅ Önce birini tercih et'}</button><button type="button" id="chNew">🔄 Baştan</button></div>
        ${chTree(g)}`;
    }
    view.innerHTML = `<div class="cm-site ch-site">${bar}${body}<footer class="cm-foot">© CarmenChoise · Tüm profiller kurgusaldır, 18+</footer></div>`;
    view.querySelector('.ch-site').onclick = e => {
      const s = e.target.closest('[data-chs]'), l = e.target.closest('[data-chl]'), md = e.target.closest('[data-chmode]'), th = e.target.closest('[data-chth]');
      const fm = e.target.closest('[data-chfam]'), op = e.target.closest('[data-chopen]'), rj = e.target.closest('[data-chrej]');
      if (md) { ui.chMode = md.dataset.chmode; return renderChoise(); }
      if (th) { ui.chTh = th.dataset.chth; return renderChoise(); }
      if (s) { chStart(+s.dataset.chs); return renderChoise(); }
      if (fm) { const f = chFams().find(x => x[0].id === fm.dataset.chfam); if (f) chStart(f.length, f); window.scrollTo(0, 0); return renderChoise(); }
      if (op) { chOpen(op.dataset.chopen); return renderChoise(); }
      if (rj) { const [k, i] = rj.dataset.chrej.split(':'); chRej(k, +i); return renderChoise(); }
      if (l) { chLean(l.dataset.chl); return renderChoise(); }
      if (e.target.closest('#chOk')) { chConfirm(); window.scrollTo(0, 0); return renderChoise(); }
      if (e.target.closest('#chNew')) { ui.ch = null; return renderChoise(); }
      if (e.target.closest('#chSec')) {
        const S = cmFind(g.second), o = g.secOf;
        ui.ch = null;
        chKeep(S, [o]);
        cmChat(S, 'CarmenChoise', `Finalde kaybettim ama seni unutmadım 🥈 Teselli sözüm: ${o[1].toLocaleLowerCase('tr')} 😘 Ara beni`, true);
        return;
      }
      if (e.target.closest('#chMsg')) {
        const c = cmFind(g.champ), o = g.offers[g.champ] || [];
        ui.ch = null;
        chKeep(c, o);
        cmChat(c, 'CarmenChoise', `${g.fam ? 'Ailenin şampiyonu benim 👑' : `Beni seçtin 👑 ${g.size} kızın arasından!`} Sözüm söz: ${o.map(x => x[1].toLocaleLowerCase('tr')).join(', ')} 😘 Ne zaman görüşüyoruz?`, true);
      }
    };
  }
  const appBar =(cls, logo, url, back) => `<div class="${cls}-bar"><a class="cm-back" href="${back}" aria-label="Geri">${ICON.arrowLeft}</a>
      <span class="${cls}-logo">${logo}</span><span class="cm-url">🔒 ${esc(url)}</span>${ctxHelp('cm-back')}</div>`;

  /* 🫦 CarmenFans (#/fans, #/fans/<id>): içerik üreticisi sayfaları; abone olunca kilitli gönderiler açılır, 💎 özel içerik tek tek alınır.
   * 📢 "Bu hafta" kostümü sevdiği fantezilere uyan kostüm / kombinlerden (js/data/clothes.js); foto seti alınca kostüm gardırobuna girer.
   * Abonelik ve alınanlar bu tarayıcıda: localStorage amor-stories:fans { subs: {rid: ts}, bought: {rid: [anahtar]}, plan: {rid: ay}, seen: {rid: gün}, saved: [{id, rid, k, at}] }
   * plan'lı abonelik ay × 30 günde biter (okurken silinir); plan'sız eski abonelikler bitmez */
  const fnState = v => {
    try {
      if (v) localStorage.setItem('amor-stories:fans', JSON.stringify(v));
      const s = JSON.parse(localStorage.getItem('amor-stories:fans') || '{}') || {}, o = { subs: s.subs || {}, bought: s.bought || {}, plan: s.plan || {}, seen: s.seen || {}, saved: s.saved || [] };
      Object.keys(o.plan).forEach(r => { if (!o.subs[r] || Date.now() > o.subs[r] + o.plan[r] * 30 * 864e5) { delete o.subs[r]; delete o.plan[r]; } });
      return o;
    } catch (e) { return { subs: {}, bought: {}, plan: {}, seen: {}, saved: [] }; }
  };
  const fnDay = () => Math.floor(Date.now() / 864e5);
  // 🎉 hafta sonu kampanyası: cumartesi / pazar abonelik ve özel içerik %25 indirimli
  const fnSale = () => [0, 6].includes(new Date().getDay()) ? 25 : 0;
  // 📦 abonelik paketleri: [ay, indirim %]
  const FN_PLANS = [[1, 0], [3, 20], [6, 30]];
  const fnPlanPrice = (c, m, off) => Math.round(fnSub(c) * m * (100 - off) / 100 * (100 - fnSale()) / 100);
  // 🆕 abone olunan kızın görülmemiş günlük gönderileri (en çok 7)
  const fnNew = (c, st) => { const r = fnRid(c); if (!st.subs[r]) return 0; const from = Math.max(st.seen[r] || 0, Math.floor(st.subs[r] / 864e5)); return Math.min(FN_DAYS, Math.max(0, fnDay() - from)); };
  const fnNewList = () => { const st = fnState(); return cmAll().map(c => ({ c, n: fnNew(c, st) })).filter(x => x.n); };
  const fnRid = c => c.cmRid || c.id;
  const fnHandle = c => '@' + String((c.name || 'kiz').split(' ')[0]).toLocaleLowerCase('tr').replace(/[^a-zçğıöşü0-9]/g, '') + (cmNum(c, 'hd', 90) + 10);
  const fnSub = c => Math.round((99 + cmNum(c, 'fs', 16) * 10) * (cmVip(c) ? 2.5 : 1) / 10) * 10 - 1;
  // ⚡ aynı tık içinde karakter başına bir kez (fnSuggest her ilan için defalarca soruyor)
  const fnCostumes = c => { const m = tickGet('fnCos', () => new Map(), gtSig()), k = (c.cmRid || c.id) + '|' + (c.likes || []).join(','); if (!m.has(k)) m.set(k, fnCostumes0(c)); return m.get(k).slice(); };
  function fnCostumes0(c) {
    const keys = new Set(feelEvents(c.likes || []).filter(isFant).map(fantKey));
    const all = [...CL.items.filter(x => x.style === 'k').map(x => ({ id: x.id, name: x.name, emoji: x.emoji, fant: x.fant, parts: { elbise: x.id } })),
      ...(CL.combos || []).filter(x => x.fant).map(x => ({ id: 'cb:' + x.id, name: x.name, emoji: x.emoji, fant: x.fant, parts: x.parts }))];
    const liked = all.filter(x => x.fant && keys.has(x.fant));
    // 🫦 Fans site kombinleri (clothes.js site 'fn'): kıza sabit biri foto setlerinin başında
    const fnc = (CL.combos || []).filter(x => x.site === 'fn'), own = fnc.length ? [fnc[cmNum(c, 'fnsc', fnc.length)]].map(x => ({ id: 'cb:' + x.id, name: x.name, emoji: x.emoji, parts: x.parts })) : [];
    return [...own, ...liked, ...cmPicks(c, 'fc', all.filter(x => !liked.includes(x)).map(x => x.id), 5).map(id => all.find(x => x.id === id))];
  }
  // 📢 haftanın kostümü: her hafta değişir, sevdiği fanteziler önce
  const fnWeek = c => { const l = fnCostumes(c), n = Math.min(3, l.length), w = Math.floor(Date.now() / (7 * 864e5)); return n ? l[(w + cmNum(c, 'wk', n)) % n] : null; };
  function fnItems(c) {
    const m = (cmVip(c) ? 2 : 1) * (100 - fnSale()) / 100, r = n => Math.round(n * m / 10) * 10;
    // 🎥 16 video: önce sevdikleri, eksikse ✅ izin verdiği olaylardan türü / fantezisi tanınanlar
    const lk = c.likes || [];
    const okEv = e => e && (isFant(e) || FN_DO.some(([re]) => re.test(fnHay(e))));
    const vids = [...cmPicks(c, 'fv', lk, 16).map(id => feelEvents([id])[0]).filter(Boolean),
      ...cmPicks(c, 'fva', (c.allows || []).filter(id => !lk.includes(id)), 70).map(id => feelEvents([id])[0]).filter(okEv)].slice(0, 16)
      .map((e, i) => { const min = 6 + cmNum(c, 'vd' + i, 20), set = FN_VID_SET[cmNum(c, 'vset' + e.id, FN_VID_SET.length)];
        return { k: 'v:' + e.id, ic: '🎥', name: `${e.title} videosu`, sub: `${min} dk · ${set[0]} ${set[1]} · ${isFant(e) ? 'fantezi' : 'tam sürüm'}`, price: r(150 + cmNum(c, 'vp' + i, 8) * 25), ev: e, min, set }; });
    const sets = fnCostumes(c).slice(0, 3).map((x, i) => ({ k: 'c:' + x.id, ic: '📸', name: `${x.emoji} ${x.name} foto seti`, sub: `${12 + cmNum(c, 'cs' + i, 25)} fotoğraf · 👗 gardırobuna girer`, price: r(120 + cmNum(c, 'cp' + i, 6) * 20), cos: x }));
    // 🖼️ anlatımlı foto setleri (Stories.PHOTO_TXT): mekan + tür + seviye karaktere sabit; her kare dekor, poz ve bedeniyle anlatılır
    const P = PT(), kk = Object.keys(P.kinds), psets = kk.length ? [0, 1, 2, 3, 4].map(i => {
      const kd = kk[cmNum(c, 'pskd' + i, kk.length)], K = P.kinds[kd], minLv = Math.min(...(P.shots[kd] || [{ lv: 1 }]).map(s => s.lv));
      const pls = P.places.filter(p => K.req ? (p.tags || []).includes(K.req) : !(p.tags || []).includes('su')), pl = pls[cmNum(c, 'pspl' + i, pls.length)] || P.places[0];
      const lv = Math.max(minLv, 1 + cmNum(c, 'pslv' + i, 3)), n = 5 + cmNum(c, 'psn' + i, 4);
      return { k: 'p:' + i, ic: '🖼️', name: `${pl.ic} ${pl.n}: ${K.ic} ${K.n} foto seti`, sub: `${n} anlatımlı kare · ${'🔥'.repeat(lv)}`, price: r(80 + cmNum(c, 'psp' + i, 6) * 20), pset: { kd, pl: pl.id, lv, n } };
    }).filter((x, i, a) => a.findIndex(y => y.name === x.name) === i) : [];
    return [...vids, ...psets, ...sets,
      { k: 'x:ses', ic: '🎙️', name: 'Sana özel sesli mesaj', sub: 'Adını fısıldayarak…', price: r(90) },
      { k: 'x:sext', ic: '💬', name: 'Sexting seansı', sub: '30 dk, sadece ikimiz', price: r(250), chat: 'Sexting seansımız başladı 😈 şu an ne yapıyorsun? Anlat bana…' },
      { k: 'x:ozel', ic: '📹', name: 'İsteğe özel video', sub: 'Ne istediğini yaz, sana özel çekeyim', price: r(600), chat: 'Özel videon için buradayım 😏 ne görmek istersin? Kostüm, pozisyon, ne istersen…' }];
  }
  const FN_CAP = ['Yeni güne böyle uyandım 😴☀️', 'Bu akşam ne giysem? Yorumlara yaz 👇', 'Aynanın karşısında biraz fazla oyalandım 🙈', 'Duştan yeni çıktım 💦', 'Abonelerime özel, kimseye gösterme 🤫',
    'Bugün çok azgınım, biri ilgilensin 😈', 'Sence bu çok mu kısa? 😏', 'Yatakta tek başıma sıkıldım…', 'Yarın canlı yayın var, kaçırma 🔴', 'Bu fotoğrafı silmeden önce gör 👀', 'Bu açıdan nasıl? 🍑',
    'Yeni iç çamaşırı aldım, ilk siz görün 🖤', 'Mesajlarına tek tek bakıyorum, yaz bana 💌', 'Bugün kimseye söylemediğim bir şey yaptım… 🤫', 'Sabah kahvesi ve ben ☕', 'Bu hafta en çok beğeni alan fotoğrafım 🔥',
    'Aynı kare, ama o an çok başkaydı 😏', 'Dün geceden kalan bir kare 🌙', 'Bu fotoğrafı çekerken kapı çaldı 🙈', 'İkinci denemede çektim, ilki çok açıktı 😳', 'Telefonu yastığa dayadım, zamanlayıcı 10 saniye ⏱️',
    'Işık tam yerindeydi, ben de 😌', 'Bu pozu siz istediniz, ben yaptım 💋', 'Bu sabah aynada beni bu karşıladı 🪞', 'Saçlarım dağınık, sebebini sorma 😈', 'Hafta sonu planım: hiç giyinmemek 🛏️',
    'Tahmin et, altında ne var? 🙈', 'Bunu sadece aboneler görüyor, şanslısın 🍀', 'Bugün kendimi çok güzel hissettim 💗', 'Yorumlarda en çok istenen poz 🔥', 'Bir daha bu kadar cesur olur muyum bilmem 😳',
    'Gece yarısı çekildi, uyuyamadım 🌙', 'Kocaman bir öpücük, ekranın içinden 💋', 'Bugün tam bir tembel günü 🛋️', 'Kamerayı unutmuşum, açık kalmış 🎥', 'Kimse bakmazken… 🤫'];
  /* 📝 yazı gönderileri (fotoğrafsız): durum, anket, soru; sevdiği olaydan {ev} */
  const FN_TXT = ['Anket 📊 Bu akşam 🅰️ dantel mi, 🅱️ hiçbir şey mi? Yorumlara yaz 👇', 'Soru-cevap gecesi 💬 Bana her şeyi sorabilirsiniz, en cesur soruya özel video 🎥',
    'Bugün kimse bana dokunmadı, bu adil değil 😤', 'Şu an yataktayım ve aklımdaki şeyi yazsam hesabım kapanır 🙈', 'Yeni çekim günü yarın 📸 Hangi kostüm? 🐰 tavşan, 😈 şeytan, 👩‍⚕️ hemşire?',
    'Biri bana masaj yapsın, bütün gün kamera karşısındaydım 💆', 'Bugün iç çamaşırı giymeyi unuttum… ya da unutmadım 😏', 'İlk aboneme sürpriz: DM\'ine bak 💌',
    'Şu an duştan çıktım, havlum yere düştü, fotoğraf yok 😂', 'Bu hafta canlı yayında sizin seçtiğiniz pozla bitireceğim 🔴', 'Yorumlarda en çok istenen şeyi okudum… yüzüm kızardı 🙈',
    'İtiraf: dün gece videoyu çekerken iki kez durmak zorunda kaldım 😩', 'Sabah mesajlarınızı okuyarak uyandım, siz çok yaramazsınız 😈', 'Bugün aynanın karşısında yarım saat kaldım, sebebini özel içerikte görürsünüz 🪞',
    'Bir abonem bana çiçek gönderdi 🌹 karşılığını özel mesajda verdim 😏', 'Bu gece canlıdayım, bahşiş hedefi dolarsa… tahmin edin 🎯', 'Hangi saatte paylaşım istersiniz? 🌅 sabah mı, 🌙 gece mi?',
    'Kostüm dolabım taşıyor, birini seçip yorumlara yazın, onu giyeceğim 👗', 'Yeni video yüklendi, 💎 özel içerikte; ilk 10 dakikası çok yavaş, sonrası değil 😈'];
  const FN_TXT_EV = ['Bu hafta en çok {ev} istendi, videosu yolda 🎥', 'Dün gece {ev} çektim… izleyince bana yazın 😩', 'Anket 📊 Bir sonraki videoda {ev} mi olsun? Beğeni = evet 👍', 'İtiraf: en sevdiğim şey {ev} 🙈 sizinki ne?'];
  /* 🏷️ karaktere bağlı açıklamalar: kişilik, meslek (c.job), memleket (regKeyOf); günlük gönderide gün + mevsim de */
  const FN_CAP_PERS = {
    'Utangaç': ['Bunu paylaşırken elim titredi 🙈', 'Sakın ekran görüntüsü alma, utanırım 😳', 'İlk kez bu kadar açık çektim… 🙈'],
    'Flörtöz': ['Bu kare sana göz kırpıyor 😉', 'Beğenmeden geçersen küserim 💋', 'Bugün kimi baştan çıkarsam? 😏'],
    'Neşeli': ['Bugün modum tavan, fotoğraf da öyle 😄', 'Gülmekten pozu üç kere bozdum 😆', 'Günaydın güneşlerim 🌞'],
    'Romantik': ['Bu fotoğrafı sana mektup gibi yazdım 💌', 'Mum ışığında, seni düşünerek 🕯️', 'Kalbimin tam ortasından bir kare 💞'],
    'Kibirli': ['Bu kadar güzel olmak yorucu 💅', 'Beğenmeyen abonelikten çıksın 😤', 'Bana bakmak bile bir ayrıcalık 👑'],
    'Özgüvenli': ['Aynada gördüğümü sevdim, sen de seveceksin 😌', 'Filtre yok, gerek de yok 💪', 'Ben buyum, beğen ya da geç 😏'],
    'Anaç': ['Battaniye, çay ve ben… gelsene 🫶', 'Bugün kendine iyi baktın mı? Bakmadıysan ben bakarım 🥰', 'Kucağım boş, bilesin 🤱'],
    'Asi': ['Kurallara uymadım, fotoğraf da uymadı 🤘', 'Bunu paylaşmamam söylendi, paylaştım 😤', 'Kimse bana ne giyeceğimi söyleyemez 🤘'],
    'Gizemli': ['Bu karede bir sır var, bulan yazsın 🤫', 'Yüzümü göstermedim, sebebi var 🌙', 'Gerisini sadece biri biliyor 😶‍🌫️'],
    'Şımarık': ['Beğeni gelmezse silerim, hmpf 😤', 'Bu poz için bana hediye borçlusunuz 🎁', 'Bugün ilgi istiyorum, çok 💅'],
    'Çocuksu': ['Hihi bakın ne yaptım 🙈', 'Pijamalarımla poz verdim, kızmak yok 🧸', 'Aşırı tatlı oldum di mi? 🥺'],
    'Meraklı': ['Sizce bir sonraki fotoğrafta ne olsun? 🤔', 'En çok hangi detayıma baktınız? 👀', 'Bunu hiç denediniz mi? 🤔'],
    'Komik': ['Pozu verirken kediye bastım, kusura bakmayın 😂', 'Seksi olmaya çalıştım, sonuç bu 🤣', 'Bu açı benim fikrimdi, pişmanım 😂'],
    'Duygusal': ['Bugün biraz hassasım, sarılmak istiyorum 🥺', 'Bu fotoğrafı çekerken ağladım, neden bilmiyorum 💧', 'Yorumlarınız günümü kurtarıyor 💗'],
    'Gergin': ['Ş-şey… paylaşsam mı diye bir saat düşündüm 😬', 'Umarım çok açık olmamıştır 😬', 'Kalbim hâlâ hızlı atıyor 😬'],
    'Güvensiz': ['Gerçekten güzel miyim? Söyleyin 🥺', 'Bu açıdan kilolu görünmüyorum, değil mi? 😟', 'Silmeden önce bir bakın 🥺'],
    'Manipülatif': ['Beğenirsen sana bir şey göstereceğim… belki 😏', 'Bana en çok yazan kazanacak 😈', 'Bunu sadece sana gösteriyorum, kimseye söyleme 🤫'],
    'Kıskanç': ['Başka kızlara beğeni atanları görüyorum 😤', 'Benden başkasına bakma, tamam mı? 😠', 'Bu fotoğraf sadece benim abonelerime 😤'],
    'Sakin': ['Yavaş bir pazar sabahı ☕', 'Acele yok, keyfini çıkar 🌿', 'Sessizce, sadece ikimiz 🌙']
  };
  const FN_CAP_JOB = [
    [/hemşire|doktor|eczacı|psikolog|tıp/, ['Nöbetten yeni çıktım, üniforma hâlâ üstümde 🩺', 'Bugün hastalarımın hepsi iyileşti, sıra bende 💉', 'Muayene sırası sende, otur bakalım 🩺']],
    [/öğretmen|akademisyen|hoca/, ['Kâğıtları okumam lazım ama canım başka şey istiyor 📚', 'Bugün ders anlatmaktan sesim kısıldı 🖍️', 'Ödevini yapmayanlara ceza var 📝']],
    [/öğrenci/, ['Sınav haftası, çalışmak yerine bu 🙈', 'Kampüsten döndüm, çantamı bile bırakmadım 🎒', 'Ders notlarımın arasında saklı bir fotoğraf 📒']],
    [/sekreter|bankacı|avukat|muhasebe|insan kaynak/, ['Mesai bitti, ceketimi çıkardım 💼', 'Toplantıda aklım buradaydı 📎', 'Patronum bu fotoğrafı görmesin 🤫']],
    [/model|oyuncu|dj|içerik/, ['Çekim arasında kendi kameramla 📸', 'Set bitti, asıl çekim şimdi başlıyor 🎬', 'Ajansım bilmiyor, siz biliyorsunuz 🤫']],
    [/kuaför|makyaj|masöz|pilates/, ['Bütün gün başkalarını güzelleştirdim, sıra bende 💄', 'Müşterim gitti, masa bana kaldı 💆', 'Esnekliğimi abonelerime özel gösteriyorum 🧘‍♀️']],
    [/barista|garson|kabin|resepsiyon/, ['Vardiya bitti, önlüğümü çıkardım ☕', 'Uçuştan indim, otel odasında yalnızım ✈️', 'Bugün bahşiş az, siz telafi edin 💸']],
    [/yazılım|mühendis|veri/, ['Kod derlenirken çektim 💻', 'Bug çözülmedi ama ben çözüldüm 😏', 'Mesai sonrası tek açık pencere bu 🖥️']],
    [/polis|asker/, ['Üniformamı çıkardım, kelepçem yanımda 🚓', 'Bugün kimseyi tutuklamadım… henüz 😏', 'Görev bitti, şimdi serbestim 🫡']],
    [/grafik|fotoğraf|mimar|tasarım/, ['Bu kareyi kendim kurguladım, ışık dahil 🎨', 'Ekranda değil, aynada çalıştım bugün 📐', 'Kendi portfolyomun gizli sayfası 📸']]
  ];
  const FN_CAP_REG = {
    tr: ['Çay demledim, yanında ben varım ☕', 'Bu akşam rakı mı, ben mi? 😏', 'Annem görmesin bu fotoğrafı 🙈'],
    latin: ['Hola papi, bu akşam salsa var 💃', 'Latin sıcaklığı ekrandan taşıyor 🔥', 'Muchos besos, abonelerim 💋'],
    akdeniz: ['Güneş, deniz ve ben 🌊', 'Bella vita, bu kareyle başlıyor 🍷', 'Zeytin yağı sadece salata için değil 🫒'],
    fransiz: ['Bonsoir, chéri 🥐', 'Ooh là là, bu dantel Paris\'ten 🖤', 'Bir kadeh şarap ve ipek çarşaf 🍷'],
    slav: ['Dışarısı eksi on, içerisi sıcak ❄️', 'Votkam hazır, sen neredesin? 🥃', 'Kar beyazı tenime bakın 🤍'],
    kuzey: ['Saunadan çıktım, kara yuvarlandım ♨️', 'Kuzey ışıkları altında çekildi 🌌', 'Hygge modu: battaniye ve ben 🕯️'],
    anglo: ['Cheers, love 🍻', 'Çay saati, ama kıyafetsiz ☕', 'Yağmur yağıyor, ben yataktayım 🌧️'],
    asya: ['Kawaii pozum nasıl? 🌸', 'Sakura mevsimi, ben de açtım 🌸', 'Gece Tokyo ışıkları kadar parlak 🏙️'],
    arap: ['Örtümün altında ne var, sadece siz bilirsiniz 🤫', 'Çöl sıcağı, ben de öyleyim 🏜️', 'Bin bir gece masallarından bir kare 🌙']
  };
  // gün: 0 pazar … 6 cumartesi; mevsim: 0 kış, 1 ilkbahar, 2 yaz, 3 sonbahar
  const FN_CAP_WD = [['Pazar tembelliği, yataktan çıkmadım 🛏️', 'Pazar kahvaltısı: sen ve ben 🥐'], ['Pazartesi sendromu, biri moralimi düzeltsin 😩', 'Haftaya böyle başladım ☕'],
    ['Salı, ama ben cuma gibi hissediyorum 😏', 'Haftanın en sıkıcı günü, biraz renk katayım 🎨'], ['Haftanın ortası, yarısını devirdik 🐪', 'Çarşamba gecesi sürprizi 🎁'],
    ['Perşembe; hafta sonuna az kaldı ⏳', 'Perşembe akşamı, kim evde? 🏠'], ['Cuma gecesi, kim evde? 🍷', 'Hafta bitti, kıyafetler de bitti 🎉'], ['Cumartesi, bütün gün sizinleyim 💗', 'Cumartesi gecesi planım belli 😈']];
  const FN_CAP_SEASON = [['Kar yağıyor, ben yorgandayım ❄️', 'Soğuk bir gün, ısıtacak biri lazım 🧣', 'Şömine başında, üstümde sadece battaniye 🔥'],
    ['Bahar geldi, ben de çiçek açtım 🌸', 'Pencereyi açtım, tenime ılık rüzgâr değiyor 🌷', 'Bahar temizliği: dolabımdakilerin çoğu fazla 👗'],
    ['Yaz sıcağı, giyinmek zor ☀️', 'Bikini izlerim belli oldu 👙', 'Klima bozuk, ben de terliyorum 🥵'],
    ['Sonbahar yaprakları ve ben 🍂', 'Yağmurlu bir akşam, sıcak çikolata ve ben ☕', 'Kazaklar çıktı, altında yine bir şey yok 🧶']];
  function fnCapOwn(c, day) {
    const job = String(c.job || '').toLocaleLowerCase('tr');
    const out = [...(c.traits ? persOf(c) : []).flatMap(t => FN_CAP_PERS[t] || []), ...FN_CAP_JOB.filter(([re]) => re.test(job)).flatMap(x => x[1]), ...(FN_CAP_REG[regKeyOf(c)] || [])];
    if (day != null) { const dt = new Date(day * 864e5); out.push(...FN_CAP_WD[dt.getDay()], ...FN_CAP_SEASON[Math.floor((dt.getMonth() + 1) % 12 / 3)]); }
    return out;
  }
  /* 📸 fotoğrafın altındaki "ne yapıyorum" satırı: fotoğraf az olduğu için aynı kareyi farklı anlar gibi anlatır.
   * Havuz: sevdiği olayların türü (kategori + başlık), göğüs / kalça bedeni, haftanın kostümü, hotwife; ilk (ücretsiz) gönderi yumuşak */
  const FN_DO = [
    [/masturb|finger|\bsolo|\bself|\brub\b|squirt/, '🖐️ Kendine dokunma', ['Kendimi parmaklarken çektim <3', 'Yatakta tek başıma… elim nerede sence? 🙈', 'Bacaklarımı açıp kendime dokunurken çektim 💦', 'Gelmeden hemen önceki halim 😩', 'Parmaklarım ıslandı, fotoğrafı zor çektim 🤭', 'Yastığın üstüne oturup sürtündüm, kamerayı kapatmayı unuttum 🙈',
      'Sırtüstü uzandım, bir dizimi kaldırdım; iki parmağım içimde, başparmağım klitorisimde yavaş daireler çiziyor 💦', 'Ayna karşısında dizlerimin üstündeyim, bir elim memede, diğeri bacaklarımın arasında; kendimi izlerken geldim 🪞',
      'Çarşaf ıslandı, parmaklarımı ağzıma götürüp tadına baktım; bu kare tam o an 👅']],
    [/dildo|vibrat|toy|plug|wand/, '🍆 Oyuncak', ['Yeni dildomu ilk kez denedim, videosu 💎 özel içerikte 😈', 'Vibratör hâlâ çalışıyordu bu kareyi çekerken 📳', 'Oyuncak çekmecemi açtım, hangisiyle başlayayım? 🍆', 'Dildomu yalarken çektim, sence yeterince ıslak mı? 👅', 'Uzaktan kumandalı oyuncağım içimde, kumanda abonelerimde 📳',
      'Dildomu aynaya yapıştırdım, dört ayak üstünde geri geri itiyorum; kalçam her seferinde aynaya çarpıyor 🍆', 'Vibratörü külotumun içine sıkıştırdım, ellerim serbest; titreyen bacaklarımı ve ısırdığım dudağımı çektim 📳',
      'Cam dildomu sıcak suda ısıttım, yavaşça içime aldım; şeffaf olduğu için her şey görünüyor 😳']],
    [/\btit|boob|breast|nipple|paizuri|cleavage/, '🍒 Göğüs', ['Göğüslerimi yağladım, parlıyorlar 💧', 'Meme uçlarımı sıkarken çektim 😩', 'Sütyenimi çıkardım, ilk siz görün 🍒', 'Göğüslerimin arasına bir kalem sıkıştırdım, düşürmeden çektim 🖊️', 'Göğüslerimi birleştirdim, aralarında bir şey olsa ne güzel olurdu 😏',
      'Göğüslerime bebek yağı döktüm, avuçlarımla aşağıdan yukarı sıvazladım; meme uçlarım parmaklarımın arasından kaydı 💧', 'Sütyenimi yarıya kadar indirdim, meme uçlarım dantelin üstünden taştı; soğuktan mı heyecandan mı, sen karar ver 🍒',
      'Uzanıp göğüslerimi yanlara düşürdüm, sonra ikisini birden avuçlayıp kameraya doğru kaldırdım 🍈']],
    [/squeeze|\bthigh|\bcheek|\bpin\b|clamp|vise|press|milked|milking/, '🗜️ Sıkıştırma', ['Uyluklarımı sımsıkı kapattım, arasına bir şey koysan kaçamaz 🦵', 'Kalçamın arasına bir şişe sıkıştırdım, ellerimi kullanmadım 🍑', 'Duvara yaslanmış, arkamdan biri bastırsın diye bekliyorum 🧱', 'Bacaklarımla neler yapabildiğimi 💎 özel videoda gör 😈', 'Çoraplı uyluklarımı birbirine sürterken çektim 🧦', 'Kalçamı kameraya bastırdım, lens buğulandı 😳',
      'Yan yatıp uyluklarımın arasına yastığı sıkıştırdım, kalçamı ileri geri oynattım; yastıkta iz kaldı 🦵', 'Sırtım duvarda, bir bacağım havada; diğer bacağımla kendimi duvara bastırıyorum, nefesim kesik 🧱',
      'Taytlı uyluklarımın arasına elimi sıkıştırdım, bırakmadım; kumaş ısındı, ben de 🔥']],
    [/leggings|pantyhose|stocking|skirt|panty|jeans|shorts|dressed|dry\b/, '👖 Kıyafetle', ['Taytımın üstündeki ıslak lekeyi fark ettin mi? 🩱', 'Külotlu çorabımın üstünden kendime dokundum 🦵', 'Eteğimi kaldırdım, külotum hâlâ yerinde… şimdilik 😏', 'Hiç soyunmadan çektim, en sevdiğim tür bu 👖', 'Kotumun düğmesini açtım, gerisi yorumlarda 😈',
      'Dar taytımla yastığın kenarına oturup sürtündüm; kumaş inceldi, dikiş tam ortama denk geldi 🩱', 'Etek ve külotlu çorapla kanepede bacak bacak üstüne attım, sonra yavaşça açtım; ağ kısmı ıslak 🦵',
      'Okul eteğimin altında külot yok, beyaz çoraplarım dizime kadar; eğilince her şey göründü 🎒']],
    [/\bass\b|butt|spank|\banal\b|twerk|backward|doggy/, '🍑 Kalça', ['Kalçamı aynaya dayayıp çektim 🍑', 'Şaplağın izi hâlâ kalçamda 👋', 'Dört ayak üstündeyim, arkadan nasıl görünüyorum? 🍑', 'Popoma tıpa taktım, bütün gün çıkarmadım 😈', 'Twerk yaparken bir kare yakaladım, bulanık ama değer 🎵',
      'Yüzüstü yattım, yastığı karnımın altına koydum; kalçam havada, tangam iyice içine gömüldü 🍑', 'Kalçama iki şaplak attım, kızarıklığı aynada çektim; beş parmağım tek tek seçiliyor 👋',
      'Duşta kalçamı köpükledim, iki elimle açıp suyun aradan akmasına izin verdim 🚿']],
    [/blow|\boral\b|suck|deepthroat|\blick|\beat\b|\bgag/, '👅 Oral', ['Dudaklarımı yalarken çektim, aklımdaki şeyi tahmin et 👅', 'Ağzımı açtım, dilimi çıkardım… gerisini sen düşün 😮', 'Lolipop emiyorum ama aklımda başka şey var 🍭', 'Diz çöktüm, seni bekliyorum 🙇‍♀️', 'Muzla pratik yaptım, sonuç özel içerikte 🍌',
      'Dizlerimin üstündeyim, ağzım açık, dilim dışarıda; tükürüğüm çeneme kadar aktı, silmedim 👅', 'Dildoyu masaya yapıştırıp boğazıma kadar aldım; gözlerim yaşardı, rimelim aktı, bu kare o an 😮',
      'Dudaklarıma kırmızı ruj sürdüm, dildonun gövdesinde ruj izim kaldı; izi say 💋']],
    [/\bcum|facial|creampie|splash|finish/, '💦 Bitiş', ['Yüzüme boşalmışlar gibi poz verdim, gerçeği özel içerikte 💦', 'Göğsümdeki damlalar süt değil 😏', 'İçime boşaldıktan sonraki halim, bacaklarım titriyor 🥵', 'Aynada damlaların izi kaldı, silmedim 🪞', 'Karnımdaki çizgiyi saydım: dört 😳',
      'Geldikten hemen sonra çektim: yanaklarım kızarık, saçım terden alnıma yapışmış, bacaklarım hâlâ açık 🥵', 'Göğsümden karnıma inen damlaları parmağımla topladım, sonra yavaşça yaladım 💦',
      'Dilimin üstünde biriktirdim, kameraya gösterip yuttum; bu kare yutmadan bir saniye önce 😈']],
    [/\bpee\b|iseme/, '🚽 Çiş', ['Sabahtan beri tuvalete gitmedim, bacaklarımı sıkıca kapattım 🚽', 'Küvetin kenarına çömeldim, ne yapacağımı tahmin et 🙈', 'Külotumda küçük bir ıslaklık var, sebebi su değil 😳', 'Tuvalet kapısını kilitlemedim, kamerayı da kapatmadım 🚪',
      'Duşta ayakta, bacaklarım aralık; sıcak su bacaklarımdan aşağı akarken bir an durdum, gerisi özel içerikte 🚿', 'Taytımla yere çömeldim, kumaşta koyu bir leke büyüyor; utandım ama çekmeye devam ettim 🩱',
      'Bütün gün tuttum, karnım şişti; elimi kasığıma bastırıp kameraya baktım, dayanamıyorum 😩', 'Cam bir bardağı bacaklarımın arasına tuttum, dolmasını izledim 🥛']],
    [/shower|bath|\bpool|sauna|\bwet\b/, '🚿 Islak', ['Duşta köpüklenirken çektim 🚿', 'Küvette sudan sadece göğüslerim çıkıyor 🛁', 'Islak tişört, altında hiçbir şey yok 💦', 'Saunada terden sırılsıklam oldum ♨️', 'Duş camına göğüslerimi bastırdım, iz kaldı 🫧',
      'Duş başlığını çıkardım, suyu bacaklarımın arasına tuttum; basıncı artırınca dizlerim büküldü 🚿', 'Küvette köpüklerin arasından tek bacağımı kaldırdım, köpük yavaşça uyluğumdan kaydı 🛁',
      'Beyaz tişörtümü giyip hortumla ıslandım; kumaş tenime yapıştı, meme uçlarım tamamen belli 💦']],
    [/outdoor|beach|\bcar\b|balcony|street|rooftop|camping|\bpark\b/, '🌳 Dışarıda', ['Balkonda çırılçıplak, komşular görmüş olabilir 🙈', 'Arabanın arka koltuğunda eteğimi kaldırdım 🚗', 'Plajın ıssız ucunda bikinimi çıkardım 🏖️', 'Dışarıda, herkesin ortasında külotsuzum 😈', 'Gece çatıda, şehrin ışıkları ve ben 🌃',
      'Ormanda ağaca yaslanıp eteğimi belime topladım; rüzgâr bacaklarımın arasından esti, ürperdim 🌲', 'Otoparkta arabanın kaputuna oturdum, motor hâlâ sıcak; bacaklarımı açıp kameraya döndüm 🚗',
      'Kumsalda yüzüstü uzandım, bikinimin altını kenara çektim; kalçamdaki kumları sen temizle 🏖️']],
    [/office|desk|boss|lanyard|secretary|copy/, '💼 Ofis', ['Ofiste masamın altından çektim, toplantı devam ediyordu 💼', 'Kalem eteğimi diz üstüne sıvadım, kimse görmedi 👔', 'Bluzumun üç düğmesi açık, patron fark etmedi 😏', 'Fotokopi makinesinin üstüne oturdum… kopyası sende 🖨️', 'Yaka kartım göğüslerimin arasında 🪪',
      'Toplantı odasında masaya uzandım, kalem eteğim belimde; dosyalar yere saçıldı, kimse gelmedi… henüz 💼', 'Ofis tuvaletinde bluzumu açtım, sütyenimi çantama koydum; öğleden sonrayı böyle geçirdim 👔',
      'Patronun koltuğunda bacaklarımı kolçaklara attım; çorabımın jartiyeri ve altında hiçbir şey 🪑']],
    [/massage|\boil/, '💆 Masaj', ['Bütün vücudumu yağladım, parlıyorum 🫒', 'Masaj masasında yüzüstü, sırtım senin 💆', 'Yağlı ellerimle kendime masaj yaptım 🤲',
      'Sıcak yağı göğüslerimin arasından döktüm, karnımdan aşağı süzülüp bacaklarımın arasında toplandı 🫒', 'Masaj masasında havlu kalçamdan kaydı; yağlı tenim ışıkta parlıyor, sıra senin ellerinde 💆',
      'Uyluklarımın iç tarafına yağ sürdüm, avuçlarım her seferinde biraz daha yukarı çıktı 🤲']],
    [/bdsm|bound|tied|rope|collar|choke|femdom/, '🔗 BDSM', ['Bileklerimi kendim bağladım, çözecek biri lazım ⛓️', 'Tasmamı taktım, sahibimi bekliyorum 🐾', 'Gözlerim bağlı, ne olacağını bilmiyorum 🖤', 'Kelepçenin anahtarını kaybettim, gelip arar mısın? 🔑',
      'Dizlerimin üstündeyim, ellerim arkadan bağlı, tasmamın ipi ağzımda; sahibime teslim etmek için bekliyorum 🐾', 'Meme uçlarıma mandal taktım, aralarına zincir; her nefeste zincir hafifçe çekiyor ⛓️',
      'Gözlerim bağlı, bileklerim yatağın başına bağlı; bu kareyi zamanlayıcıyla çektim, ne zaman çekildiğini bilmiyorum 🖤']],
    [/lactation|milk|nursing/, '🥛 Süt', ['Göğüslerim yine doldu, süt damlıyor 🥛', 'Sütümü sağarken çektim, ister misin? 🍼', 'Bardağa sağdım, kim içmek ister? 🥛',
      'Göğüslerim dolup gerildi, meme uçlarımdan damla damla süt geliyor; karnıma kadar ince çizgiler çizdi 🥛', 'İki elimle sıktım, süt kameraya fışkırdı; lens hâlâ beyaz 🍼', 'Sütyenimin içine süt sızdı, dantel ıslandı; çıkarmadan çektim 🤍']],
    [/pregnan/, '🤰 Hamile', ['Karnım her gün biraz daha büyüyor, okşamak ister misin? 🤰', 'Hamileyken göğüslerim iki beden büyüdü 😳',
      'Yan durup karnımın kavisini çektim, göğüslerim karnımın üstüne yaslanıyor; iç çamaşırı artık hiç olmuyor 🤰', 'Karnıma yağ sürdüm, göbeğim dışarı çıkmış; ellerimi üstüne koyup kameraya gülümsedim 🤍',
      'Hamilelik beni hep azdırıyor; yatakta yan yattım, bir elim karnımda diğeri bacaklarımın arasında 😩']],
    [/threesome|bull|hotwife|affair/, '👯 Kalabalık', ['Bu kareyi çeken kişi kocam değildi 🤫', 'İkimiz aynı yatakta, biri daha gelse? 👯', 'Arkadaşım çekti, sonra o da kadraja girdi 😈',
      'Kocam koltukta izlerken başka bir adamın kucağına oturdum; kocamın bakışını da kadraja aldım 💍', 'Yatakta iki kişinin arasındayım, iki çift el aynı anda tenimde; bu kareyi üçüncü biri çekti 👯',
      'Arkadaşımla aynı yatakta, sırt sırta kalçalarımız birbirine değiyor; hangisinin kimin olduğunu bul 🍑']],
    [/lesbian|scissor|lezbiyen|girls kiss/, '👩‍❤️‍👩 Lezbiyen', ['Bu kareyi kız arkadaşım çekti, sonra telefonu bıraktı 👩‍❤️‍👩', 'İkimiz aynı tişörtün içindeyiz, kim kimin göğsü? 🙈', 'Arkadaşımın ruju boynumda kaldı 💄', 'Kız kıza pijama partisi, kıyafet kuralı yok 🛏️',
      'Arkadaşım arkamda, çenesi omzumda; elleri göğüslerimi kapatıyor ama tam değil 🤭', 'Bacaklarımız birbirine dolanmış, kalçalarımız değiyor; bu pozisyonun adını yorumlara yazın ✂️',
      'Yüz yüze uzandık, burunlarımız değiyor; bir saniye sonra öpüştük, kamera hâlâ açıktı 💋', 'Arkadaşımın sırtına krem sürdüm, sonra o benimkine; ellerimiz bir türlü durmadı 🧴']],
    [/school|okul|fakulte|teacher|student|class/, '🎓 Okul', ['Ödevimi bitiremedim, öğretmen beni cezaya bıraktı 📚', 'Okul eteğim biraz kısaldı galiba 🎒', 'Tahtaya yazdım: bugünkü ders benim 🖍️', 'Sıranın üstüne oturdum, kimse gelmedi henüz 📝',
      'Boş sınıfta öğretmen masasına uzandım, eteğim belime kaydı; tebeşir tozu her yerde 🖍️', 'Kravatımı gevşettim, gömleğimin düğmelerini sınav kâğıdının üstüne bıraktım 👔',
      'Kütüphanenin en arka rafında, kitapların arasından kameraya baktım; sessiz olmam lazımdı 📚', 'Beyaz dizüstü çoraplarım ve karne notum: sence kaç almalıyım? 🎒']],
    [/church|kilise|rahibe|\bnun\b|altar|rosary|basrahibe/, '⛪ Kilise', ['Cübbemin altında hiçbir şey yok, günah çıkarmam lazım 🕯️', 'Tespihimi parmaklarımda çevirdim, aklım başka yerde 📿', 'Mumlar yanarken dua ettim… pek masum bir dua değildi 🕯️', 'Başörtüm kaydı, saçlarım omzuma döküldü ⛪',
      'Günah çıkarma kabininde dizlerimin üstündeyim, perdenin arkasında kim var bilmiyorum 🙏', 'Cübbemi dizlerime kadar kaldırdım, siyah çoraplarım ve beyaz tenim mum ışığında 🕯️',
      'Kürsünün arkasında cübbemin önünü açtım; haç kolyem göğüslerimin arasında sallanıyor ✝️', 'Boş sıraların arasında yüzüstü uzandım, cübbem kalçama yapıştı ⛪']],
    [/\bgym\b|spor|yoga|trainer|workout|fitness/, '🏋️ Spor', ['Antrenmandan sonra terden sırılsıklamım 🏋️', 'Taytımın arkasına bak, squat günüydü 🍑', 'Spor sütyenim zor tutuyor 💪', 'Yoga matında köpek pozu, kimin aklına ne geliyor? 🧘‍♀️',
      'Soyunma odasında taytımı yarıya kadar indirdim, tenimde terin parladığı yerler 💦', 'Bench sehpasına sırtüstü uzandım, bacaklarım iki yanda; hocam ağırlığı tutacak 🏋️',
      'Bacaklarımı başımın arkasına attım, esnekliğimi abonelerime gösteriyorum 🧘‍♀️', 'Ayna duvarında squat yaptım, her inişte taytım biraz daha gerildi 🪞']],
    [/\bbar\b|cinema|sinema|club|night|barmen|gazino|drink/, '🍸 Gece', ['Bardan döndüm, ayakkabılarımı bile çıkarmadım 🍸', 'Kokteylimi bitirdim, sıra bende 🍹', 'Sinemada en arka sıradaydım, filmi hiç izlemedim 🍿', 'Gece kulübünün tuvaletinde aynaya poz verdim 💄',
      'Bar taburesinde bacak bacak üstüne attım, elbisem yukarı kaydı; barmen bakmadan çektim 🍸', 'Taksinin arka koltuğunda ayakkabılarımı çıkardım, bacağım cama dayalı 🚕',
      'Eve sarhoş döndüm, elbisemin fermuarını açamadım; yardım edecek biri lazım 🍷', 'Karanlık salonda koltuğun kolçağını kaldırdım, yanımdaki koltuk boştu… sonra değildi 🎬']],
    [/foot|feet|\btoes?\b|footsie/, '🦶 Ayak', ['Yeni ojemi gösteriyorum, beğendin mi? 💅', 'Ayaklarımı kameraya uzattım, tabanlarım senin 🦶', 'Çoraplarımı tek tek çıkardım 🧦', 'Topuklularımı fırlattım, ayaklarım dinleniyor 👠',
      'Yatakta yüzüstü, ayaklarım havada çaprazlanmış; tabanlarımda losyon parlıyor 🦶', 'Masanın altında ayağımı uzattım, karşımdaki fark etti mi bilmiyorum 😏',
      'Naylon çoraplı ayak parmaklarımı kıvırıp kameraya bastırdım 🧦', 'Ayaklarımı birleştirip arasına yağ döktüm, aklındaki şeyi biliyorum 🫒']],
    [/forward|cowgirl|riding|\bride\b|missionary|spoon|standing|mating|bounce/, '🤠 Pozisyon', ['Yastığın üstüne oturdum, kalçamı yavaşça indirip kaldırıyorum… 🤠', 'Sırtüstü uzandım, bacaklarımı açtım; birini bekliyorum 🛏️', 'Yan yattım, kalçamı geriye doğru uzattım 🥄', 'Ayakta duvara yaslandım, bir bacağım havada 🧱',
      'Kucağına oturacakmış gibi kameranın üstüne çömeldim; bu açıdan nasıl görünüyorum? 🤠', 'Dizlerimi göğsüme çektim, ayak bileklerimi tuttum; kameraya bakan sadece ben değilim 😳',
      'Ters dönüp oturdum, kalçam kameraya doğru; omzumun üstünden geriye baktım 🍑', 'Yastığa sarılıp yan yattım, arkamda boş yer var; doldurmak ister misin? 🥄']],
    [/foreplay|kiss|cuddle|romantic|make.?out|ön_sevişme/, '💋 Romantik', ['Ruj izim aynada kaldı, öpücüğün karşılığını bekliyorum 💋', 'Mum yaktım, şarap koydum; tek eksik sensin 🕯️', 'Senin tişörtünü giydim, kokun hâlâ üstünde 👕', 'Boynumu öpmeni bekliyorum, burası 👉',
      'Yatakta sarılacak birini arıyorum, yastık yetmiyor 🫂', 'Dudaklarımı aynaya bastırdım, ruj izi kalbe benziyor; senin için 💋',
      'Gül yapraklarını yatağa serptim, ortasına uzandım; üstümde sadece sabahlığım var 🌹', 'Kulağına fısıldayacağım şeyi yazsam buraya sığmaz; gel de söyleyeyim 💌']]
  ];
  // 📝 daha ayrıntılı foto satırları: mekan + poz + bedende ne oluyor (gruplara eklenir)
  const FN_DO_DEEP = {
    '🖐️ Kendine dokunma': ['Salondaki kanepenin kolçağına yaslandım, bir bacağım sırtlığın üstünde; iki parmağım içimde, diğer elim boğazımda hafifçe. Kamera sehpada, aşağıdan çekiyor, her şey görünüyor 💦',
      'Banyo tezgâhına oturdum, sırtım buğulu aynada; topuklarım lavabonun iki yanında, parmaklarım ıslaklıktan parlıyor. Bu kareyi çektikten on saniye sonra geldim 😩'],
    '🍆 Oyuncak': ['Mutfak sandalyesine dildomu yapıştırdım, ters oturup yavaşça indim; dizlerim titriyor, ellerim sandalyenin arkalığında. Masada soğumuş bir kahve var, kimsenin umurunda değil 🍆',
      'Yatakta yan yattım, vibratör uyluklarımın arasında sıkışık; kumandası yastığın altında, çarşaf avuçlarımda buruşmuş. Telefon komodinde, zamanlayıcıyla 20 kare çekti, en dürüstü bu 📳'],
    '🍒 Göğüs': ['Pencerenin önünde sütyensiz durdum, gün batımı göğüslerime turuncu bir çizgi çekiyor; meme uçlarım camın soğuğundan sertleşti. Perde açık, karşı balkonda kimse yok… sanırım 🍒',
      'Yatağa sırtüstü uzandım, göğüslerime bal damlattım; damlalar meme uçlarımdan yanlara kayıyor, parmağımla birini yakalayıp yaladım. Yapışkan ve tatlı, yalamak için gel 🍯'],
    '🗜️ Sıkıştırma': ['Koridorda duvara yüzüstü yaslandım, kalçamı geriye ittim; ellerim başımın üstünde duvarda, biri arkamdan bastırsa kaçacak yerim yok. Ayaklarım parmak ucunda 🧱',
      'Kanepenin köşesine sıkıştım, bacaklarımı kavuşturup uyluklarımın arasına bir yastık kilitledim; yastığı bırakmadan kalçamı yavaşça oynatıyorum. Yanaklarım kızarmış, nefesim kesik 🦵'],
    '👖 Kıyafetle': ['Dar kot şortumla mutfak tezgâhına oturdum, dikiş tam ortama baskı yapıyor; bacaklarımı açıp kapatırken kumaş daha çok gerildi. Şortun altında hiçbir şey yok, belli oluyor 👖',
      'Ofis kombinimle eve geldim, kalem eteğimi hiç çıkarmadan külotlu çorabımın ağını yırttım; bluzum hâlâ düğmeli, saçım hâlâ topuz. Yarı ciddi, yarı darmadağın 🦵'],
    '🍑 Kalça': ['Boy aynasının önünde dört ayak üstüne geçtim, kalçamı aynaya çevirdim; tangam yerde, iki elimle açtım, omzumun üstünden telefona bakıyorum. Arkamın her ayrıntısı aynada iki kat 🍑',
      'Kanepenin kolçağına eğildim, karnım kolçakta, kalçam havada; kendime üç şaplak attım, sonuncusu en sertiydi. Kızarıklık hâlâ yayılıyor, dokunsan ısısını hissedersin 👋'],
    '👅 Oral': ['Mutfak tezgâhının önünde diz çöktüm, dildo dolabın kapağına yapışık; ağzım sonuna kadar dolu, gözlerim yukarıda, rimelim yanağıma aktı. Bu kare boğazımda tuttuğum o saniye 👅',
      'Yatağın kenarında dizlerimin üstündeyim, ağzım açık, dilim dışarıda, ellerim dizlerimde uslu uslu; dudaklarım ruj ve tükürükten parlıyor. Sadece bekliyorum, komutunu 🙇‍♀️'],
    '💦 Bitiş': ['Sırtüstü yatağa düştüm; karnımda, göğüslerimde, boynumda beyaz çizgiler var, bir tanesi çeneme kadar ulaşmış. Hiçbirini silmedim, nefesim yerine gelene kadar öyle bekledim 💦',
      'Banyo aynasına yaslandım, bacaklarımın arasından uyluklarıma doğru akan damlaları çektim; bir elimle aynaya tutundum, dizlerim hâlâ titriyor. Ayna buğulu, ben kızarık 🥵'],
    '🚽 Çiş': ['Küvetin kenarına çömeldim, bir elimle perdeye tutunuyorum; bacaklarım aralık, beyaz fayanslar ayaklarımın altında ıslak. Utandım ama kamerayı kapatmadım, yüzümdeki kızarıklık bunun kanıtı 🙈',
      'Salonda kanepenin önünde ayakta, açık renk taytımla bacaklarımı sıkıca kapattım; kasığımdan başlayan koyu leke uyluklarıma doğru yayılıyor. Dayanamadım, sen de görmek istedin 😳'],
    '🚿 Islak': ['Duşun altında alnımı cama dayadım, sıcak su ensemden kalçama akıyor; köpük bacaklarımın arasından süzülüp ayaklarıma toplanıyor. Cam buğulandı, ben de 🚿',
      'Köpüklü küvette bir bacağımı kenara attım, parmak uçlarım havada; köpük göğüslerimin ancak yarısını saklıyor, mumlar suyun üstünde titriyor. Şarap kadehim yarım, ben de öyle 🛁'],
    '🌳 Dışarıda': ['Balkonun köşesinde çömeldim, sadece uzun bir hırka var üstümde, önü açık; aşağıda sokak lambası yanıyor, bir araba geçti, durmadım. Rüzgâr çıplak tenimde, meme uçlarım dimdik 🌃',
      'Arabanın arka koltuğunda, otoparkın en karanlık köşesinde elbisemi belime topladım; deri koltuk tenime yapıştı, camda nefesimin buharı var. Biri yanımdaki arabaya bindi, nefesimi tuttum 🚗'],
    '💼 Ofis': ['Mesai bitti, boş ofiste masamın üstüne oturdum; bluzum açık, sütyenim klavyenin üstünde, kalem eteğim belime sıvanmış. Ekranda hâlâ açık bir e-posta var: "Yarın sabah konuşalım" 💼',
      'Toplantı odasının uzun masasına yüzüstü uzandım, ayakkabılarım hâlâ ayağımda; projektör ışığı kalçama düşüyor, kapı aralık. Koridorda temizlikçinin arabası geçti 🖨️'],
    '💆 Masaj': ['Şöminenin önündeki halıya havlu serdim, yüzüstü uzandım; sırtımdan kalçama kadar yağ parlıyor, ateşin ışığı yağın üstünde dans ediyor. Ellerin nerede? 🫒',
      'Masaj masasında sırtüstüyüm, sıcak taşlar karnımda dizili; yağlı parmaklarım göğüslerimin altından kasığıma kadar uzun çizgiler çiziyor. Havlu çoktan yere kaydı 💆'],
    '🔗 BDSM': ['Yatağın ortasında dizlerimin üstündeyim, bileklerim arkadan ipek bir kuşakla bağlı; tasmamın halkası boğazımda soğuk, gözlerim bağlı, ağzım hafif açık. Telefonu kim tuttu, bilmiyorum ⛓️',
      'Yatağın başlığına bağlıyım, kollarım iki yana gerili; meme uçlarımdaki mandallar ince bir zincirle birbirine bağlı, her nefeste zincir göğsümde kayıyor. Kırbaç karnımın üstünde, bekliyor 🖤'],
    '🥛 Süt': ['Mutfak masasında oturdum, önümde boş bir cam bardak; bir memeyi avuçlayıp bardağa sağdım, süt camın kenarından süzülüyor. Diğer memem de damlıyor, masada küçük beyaz bir göl oldu 🥛',
      'Yatakta yan yattım, sütten dolmuş göğüslerim gerildi ve damarları belirdi; meme uçlarımdan iki ince damla karnıma iniyor. Sabahtan beri boşaltmadım, ağırlar 🍼'],
    '🤰 Hamile': ['Pencerenin önünde yan durdum, karnımın kavisi gün ışığında; göğüslerim karnımın üstüne yaslanmış, kocaman ve dolu. Bir elim göbeğimde, diğeri bacaklarımın arasında, utanmadan 🤰',
      'Küvette sırtüstüyüm, karnım bir ada gibi sudan çıkıyor; köpük göğüslerimi örtüyor, bir elimle karnımı okşuyorum. Hormonlar beni her gün daha azgın yapıyor 😩'],
    '👯 Kalabalık': ['Kanepede iki kişinin arasındayım, biri boynumu öpüyor, diğerinin eli eteğimin altında; bacaklarım ikisinin kucağına yayılmış. Telefonu üçüncü kişi tutuyor, kim olduğu sürpriz 👯',
      'Kocam koltukta kollarını kavuşturmuş izliyor, ben yatakta başka bir adamın üstündeyim; omzumun üstünden kocama bakıyorum, dudağımı ısırıyorum. Bu bakışı ona özel çektim 💍'],
    '👩‍❤️‍👩 Lezbiyen': ['Arkadaşımla küvette karşılıklıyız, bacaklarımız suyun altında birbirine dolanmış; köpüklerin arasından ikimizin göğüsleri de görünüyor, o kahkaha atıyor, ben onun dudaklarına bakıyorum 👩‍❤️‍👩',
      'Yatakta arkadaşım arkamda, çıplak göğüsleri sırtımda; bir eli göğsümde, diğeri uyluğumun iç tarafında yukarı tırmanıyor. Ben kameraya bakıyorum, o kulağımı ısırıyor 💋'],
    '🎓 Okul': ['Boş sınıfta öğretmen masasının üstüne oturdum, ekose eteğim uyluklarımın üstüne kaymış; beyaz dizüstü çoraplarım ve siyah ayakkabılarım sıranın kenarında. Tahtada yarım kalmış bir formül 🎓',
      'Kütüphanenin en arka rafında, kitapların arasına sırtımı dayadım; gömleğimin düğmelerini açtım, sütyenim yok, kravatım göğüslerimin arasında sallanıyor. Sessiz olmam gerekiyordu 📚'],
    '⛪ Kilise': ['Boş kilisede ön sırada diz çöktüm, cübbem belime kadar toplanmış; siyah çoraplarımın üstündeki beyaz tenim mum ışığında altın gibi. Ellerim dua eder gibi birleşik, aklım başka yerde 🕯️',
      'Günah çıkarma kabininde ahşap banka oturdum, cübbemin önü açık, haç kolyem göğüslerimin arasında; ızgaralı pencerenin öbür tarafında biri nefes alıyor ⛪'],
    '🏋️ Spor': ['Spor salonunun ayna duvarının önünde squat pozisyonunda durdum; tayt kalçama yapışmış, terden koyulaşmış, spor sütyenim göğüslerimi zorla tutuyor. Arkamdaki makinede biri tekrar sayısını kaçırdı 🏋️',
      'Soyunma odasında bankın üstüne bir ayağımı koydum, taytımı yarıya kadar sıyırdım; tenim terden parlıyor, dolabın metal kapağı sırtımda soğuk. Duştan su sesi geliyor 💦'],
    '🍸 Gece': ['Gece kulübünün tuvaletinde lavabonun önündeyim, payetli elbisemin askısı omzumdan düşmüş; ruj dudağımın kenarına taşmış, kapının ardında bas sesi göğsümde yankılanıyor 🍸',
      'Eve sarhoş döndüm, koridorda topuklularımla yere oturdum; elbisem belime toplanmış, külotum bir dizimde asılı kalmış. Gülmekten fotoğraf bulanık çıktı ama bu hâlimi görmen lazım 🍷'],
    '🦶 Ayak': ['Kanepede yüzüstü uzandım, ayaklarımı havada çaprazladım; tabanlarım kameraya dönük, losyon parlıyor, kırmızı ojem yeni. Ayak bileğimde ince bir halhal sallanıyor 🦶',
      'Naylon çoraplı ayaklarımı sehpaya uzattım, ayak parmaklarımı kıvırıp açıyorum; çorabın ucu parmaklarımın arasında incelmiş. Tabanlarımın arasına ne koyardın? 🧦'],
    '🤠 Pozisyon': ['Yatağın ortasında ters dönüp diz çöktüm, kalçamı kameraya doğru indirdim; ellerim önümde çarşafta, omzumun üstünden bakıyorum. Kucağına oturuyormuşum gibi, ama boş 🤠',
      'Sırtüstü uzandım, dizlerimi göğsüme çekip ayak bileklerimden tuttum; kalçam yataktan kalktı, her şey açıkta. Kamera tavandan bakıyormuş gibi, sen üstümdeymişsin gibi 😳'],
    '💋 Romantik': ['Yatağa gül yaprakları serdim, ortasına beyaz saten sabahlığımla uzandım; kuşağı gevşek, bir göğsüm yarı açıkta. Komodinde iki kadeh şarap, ikincisi senin 🌹',
      'Şöminenin önünde battaniyeye sarıldım, altında hiçbir şey yok; omzumu açıkta bıraktım, saçlarım dağınık, yüzümde ateşin ışığı. Yanıma uzanacak birini bekliyorum 🔥']
  };
  FN_DO.forEach(g => (FN_DO_DEEP[g[1]] || []).forEach(l => g[2].push(l)));
  // 🧩 grup arama metni: kategori + başlık + etiketler
  const fnHay = e => String(catOfEv(e).label + ' ' + e.title + ' ' + (e.tags || []).join(' ')).toLocaleLowerCase('en');
  // 🎭 sevdiği fantezi olayı: fotoğraf satırı ({ev} fantezinin adı)
  const FN_DO_FANT = ['Bugün {ev} oldum, kostümüm hazır 🎭', '{ev} rolüne girdim, karakterden çıkmıyorum 😈', 'Yorumlarda en çok istenen: {ev}. İşte ilk kare 🎭',
    '{ev} kostümünün bir parçasını çıkardım, hangisi? 🙈', '{ev} olarak kapıyı açtım, içeri gelen sen olsan… 🚪', '{ev} rolümde utanmış gibi yapıyorum ama gözüm kamerada 😏'];
  const FN_DO_BOOB = ['{} memelerimin arasına dildo koydum', '{} göğüslerimi ellerimle sıktım, avucuma sığmıyor 🍒', '{} memelerim sütyene sığmadı, ben de çıkardım 😏', '{} göğüslerimi birleştirip kameraya eğildim 🍈'];
  const FN_DO_BUTT = ['Koca kalçamı kameraya doğru salladım 🍑', 'Tangam kalçamın arasında kayboldu 😈', 'Kalçam taytıma sığmıyor, dikişler zorlanıyor 🩱'];
  const FN_DO_COS = ['{} kostümüyle yatağa uzandım 😏', '{} kostümümün altında hiçbir şey yok 🤫', '{} kostümüyle dizlerimin üstündeyim 😈', '{} kostümünün bir parçasını çıkardım, hangisi? 🙈'];
  const FN_DO_HW = ['Bu fotoğrafı kocam çekti 💍', 'Kocam işteyken çektim, ona da gönderdim 😈', 'Kocam bu kareyi beğendi, sen de beğen 💍'];
  const FN_DO_SOFT = ['Aynanın karşısında iç çamaşırımla poz verdim 🖤', 'Yatağa uzanmış seni düşünüyorum 💭', 'Gömleğimin düğmelerini tek tek açtım 👀', 'Dudağımı ısırırken çektim 😏', 'Çarşafın altında çıplağım, tahmin et 🙈',
    'Saçlarımı topladım, boynum açıkta 💋', 'Pencerenin önünde, ışık tenimde 🌅', 'Askımı omzumdan kaydırdım, o kadar 😌', 'Bacak bacak üstüne attım, bakışım yeter 😏'];
  // 🔁 havuz bitince: aynı fotoğrafın başka bir anı
  const FN_DO_MORE = ['Aynı kare, ama bu sefer ışığı kapattım 🌙', 'Bu fotoğraftan sonra telefonu bıraktım… sebebi belli 😈', 'Bir saniye sonrası özel içerikte 💎', 'Bu karenin devamını yalnız abonelerim biliyor 🤫',
    'Aynı poz, yarım saat sonra; çok şey değişti 😩', 'Bu sefer kamerayı daha yakına koydum 📸', 'Aynı yatak, başka bir gece 🛏️', 'Bu fotoğrafı çekerken nefesim kesikti 😮‍💨'];
  const FN_CUP = { 70: 'A', 75: 'B', 80: 'B', 85: 'C', 90: 'C', 95: 'D' };
  /* 🧬 beden betimlemesi: profil kartındaki değerler (cmBody: boy, kilo, vücut, saç, göz, ten, göğüs, kalça, vajina, anal) + işaretler (çil, dövme, piercing…).
   * [anahtar, satır]; {Anahtar} cmBody değeriyle dolar. Fotoğraf (geçmiş zaman) ve video (şu an) ayrı */
  const FN_DO_BODY = [['Saç', '{Saç} saçlarımı omzumdan döktüm, göğüslerimi zar zor örtüyor 💇‍♀️'], ['Saç', '{Saç} saçlarım yastığa dağılmış, uyanır uyanmaz çektim 🛏️'],
    ['Saç boyu', '{Saç boyu} saçlarımı topladım, boynum ve omuzlarım çıplak 💋'], ['Göz', '{Göz} gözlerimle tam objektife bakıyorum, kaçamazsın 👀'],
    ['Ten', '{Ten} tenimde tek bir bikini izi yok, istersen yakından bak 🔎'], ['Ten', '{Ten} tenime yağ sürdüm, ışıkta parlıyor ✨'],
    ['Vücut', '{Vücut} vücudumu aynada baştan aşağı çektim 🪞'], ['Vücut', 'Belimden kalçama inen kıvrıma bak; {Vücut} vücut böyle olur 😏'],
    ['Boy', '{Boy} boy, {Kilo}; ölçülerimi merak eden abonelerime 📏'], ['Göğüs', '{Göğüs} göğüslerim sütyensiz, uçları sertleşmiş 🍒'],
    ['Göğüs', 'Göğüslerimi yakından çektim: {Göğüs}, dokunulmayı bekliyor 😌'], ['Kalça', '{Kalça} beden kalçam tangamı yuttu 🍑'],
    ['Kalça', 'Arkamı döndüm, {Kalça} beden kalçam kadraja sığmadı 📸'], ['Vajina', 'Bacaklarımı açtım; {Vajina} amcığım tam kadrajda 🌸'],
    ['Anal', 'Kalçamı iki elimle araladım, arkam {Anal}… sence ne sığar? 🍑']];
  const FN_DO_MK = { 'Çil': 'Burnumdaki çiller göğüslerime kadar iniyor, say bakalım 🙈', Gamze: 'Gülünce gamzem çıkıyor, bu gülüş sana 😊', 'Güzellik beni': 'Güzellik benim nerede? Bulan yorumlara yazsın 🔎',
    'Dövme': 'Dövmem kasığımın hemen üstünde, yakından bak 🖋️', 'Burun piercing': 'Burun piercingim ışıkta parladı, parlayan tek şey o değil 💎', 'Göbek piercing': 'Göbek piercingim parlıyor, karnımı öpmek ister misin? 💎',
    'Meme piercing': 'Meme piercinglerim sertleşmiş uçlarımda parlıyor 💎', 'Dil piercing': 'Dil piercingimi gösterdim, nerelere değebileceğini düşün 👅', 'Gözlük': 'Gözlüklerim takılı, üstümde başka hiçbir şey yok 🤓',
    'Diş teli': 'Diş telimle gülümsüyorum, bana yaramaz kız diyebilirsin 😁' };
  const FN_VID_BODY = [['Saç', 'Şu an {Saç} saçlarımı çözüp göğüslerime döküyorum'], ['Saç', '{Saç} saçlarım terden yüzüme yapıştı'], ['Saç boyu', '{Saç boyu} saçlarımı bir elimle çekiyorum, başım geride'],
    ['Göz', '{Göz} gözlerimi kameradan ayırmadan dudağımı ısırıyorum'], ['Ten', '{Ten} tenimde parmaklarımın izi kalıyor'], ['Ten', '{Ten} tenim kızardı, terliyorum'],
    ['Vücut', 'Kamerayı geri çektim, {Vücut} vücudumun tamamı kadrajda'], ['Vücut', 'Yavaşça dönüyorum, {Vücut} vücudumu her açıdan gör'], ['Boy', '{Boy} boyumla parmak uçlarımda duruyorum, bacaklarım gergin'],
    ['Göğüs', 'Şu an {Göğüs} memelerimi avuçlarımda tartıyorum'], ['Göğüs', '{Göğüs} göğüslerim her hareketimde sallanıyor'], ['Kalça', '{Kalça} beden kalçamı kameraya yaslıyorum, ekranı dolduruyor'],
    ['Kalça', '{Kalça} beden kalçam her şaplakta dalgalanıyor'], ['Vajina', '{Vajina} amcığımı parmaklarımla aralıyorum, yakına gel'], ['Anal', 'Kalçamı aralıyorum; {Anal} deliğim kamerada']];
  const FN_VID_MK = { 'Çil': 'Yakın çekim: göğsümdeki çiller terden parlıyor', Gamze: 'Gülüyorum, gamzem çıktı; utandım ama durmuyorum', 'Güzellik beni': 'Kamera kalçamdaki güzellik benime yaklaşıyor',
    'Dövme': 'Dövmemi parmağımla takip edip aşağı iniyorum', 'Burun piercing': 'Burun piercingim kameraya değiyor, o kadar yakınım', 'Göbek piercing': 'Göbek piercingimle oynuyorum, elim aşağı kayıyor',
    'Meme piercing': 'Meme piercinglerimi çekiştiriyorum, inliyorum', 'Dil piercing': 'Dil piercingimi dildonun ucunda gezdiriyorum', 'Gözlük': 'Gözlüklerim buğulandı ama çıkarmıyorum',
    'Diş teli': 'Diş telimle gülümsüyorum, sonra dudağımı ısırıyorum' };
  function fnBodyLines(c, vid) {
    const b = Object.fromEntries(cmBody(c).map(([, k, v]) => [k, String(v)]));
    const lc = v => /^[A-ZÇĞİÖŞÜ][a-zçğıöşü]/.test(v) ? v.charAt(0).toLocaleLowerCase('tr') + v.slice(1) : v;
    const fill = s => { const t = s.replace(/\{([^}]+)\}/g, (_, k) => lc(b[k] || '')); return t.charAt(0).toLocaleUpperCase('tr') + t.slice(1); };
    const out = (vid ? FN_VID_BODY : FN_DO_BODY).filter(([k]) => b[k]).map(([k, s]) => ({ line: fill(s), src: `🧬 Beden ← ${k}: ${b[k]}` }));
    (c.traits || []).filter(t => CM_MARKS[t]).forEach(t => { const m = CM_MARKS[t], s = (vid ? FN_VID_MK : FN_DO_MK)[m]; if (s) out.push({ line: s, src: `🧬 Beden ← ${m}` }); });
    return out;
  }
  // 🧩 satır havuzu, her satırın kaynağıyla (🧪 CarmenFans foto deneyi de okur); body: beden satırı
  function fnDoPool(c) {
    const pool = [], seen = new Set();
    const add = (line, src, body) => { if (!seen.has(line)) { seen.add(line); pool.push({ line, src, body }); } };
    feelEvents(c.likes || []).forEach(e => { const h = fnHay(e), g = FN_DO.find(([re]) => re.test(h)); if (g) g[2].forEach(l => add(l, `${g[1]} ← ${e.title}`));
      if (isFant(e)) cmPicks(c, 'dof' + e.id, FN_DO_FANT, 3).forEach(s => add(s.replace('{ev}', e.title), `🎭 Fantezi ← ${e.title}`)); });
    const b = +bmTr(c, 'Boob Size'), u = bmTr(c, 'Butt Size'), w = fnWeek(c);
    if (b >= 85) FN_DO_BOOB.forEach(s => add(s.replace('{}', b + (FN_CUP[b] || 'C')), `🍒 Göğüs bedeni ${b}`, true));
    if (['L', 'XL', 'M/L'].includes(u)) FN_DO_BUTT.forEach(s => add(s, `🍑 Kalça bedeni ${u}`, true));
    fnBodyLines(c).forEach(x => add(x.line, x.src, true));
    if (w) FN_DO_COS.forEach(s => add(s.replace('{}', `${w.emoji} ${w.name}`), `📢 Haftanın kostümü`));
    if ((c.fields || {}).hotwife) FN_DO_HW.forEach(s => add(s, '💍 Hotwife'));
    return pool;
  }
  // 🔀 iki listeyi sırayla birleştirir: a0 b0 a1 b1…
  const fnMix = (a, b) => { const o = []; for (let i = 0; i < Math.max(a.length, b.length); i++) { if (i < a.length) o.push(a[i]); if (i < b.length) o.push(b[i]); } return o; };
  function fnDo(c, n) {
    if (n < 1) return [];
    // beden satırları her iki gönderiden birinde
    const pool = fnDoPool(c), hot = fnMix(cmPicks(c, 'dob', pool.filter(x => x.body).map(x => x.line), n), cmPicks(c, 'do', pool.filter(x => !x.body).map(x => x.line), n)).slice(0, n - 1), rest = cmPicks(c, 'dos', FN_DO_SOFT, n);
    const out = [rest[0], ...hot, ...rest.slice(1)];
    // fotoğraf tekrarlanınca satırlar da biter: önce "aynı karenin başka anı", sonra baştan (sıra kayık)
    if (out.length < n) out.push(...cmPicks(c, 'dom', FN_DO_MORE, n - out.length));
    for (let i = 0, base = out.length; out.length < n && base; i++) out.push(out[(i * 3 + 1) % base]);
    return out.slice(0, n);
  }
  /* 📸 Metin fotoğraf (Stories.PHOTO_TXT): sohbette resim yerine anlatımlı fotoğraf (başlık + mekan dekoru + poz + bedeni).
   * Tetik: istek ("meme fotosu atar mısın"), sürpriz ("senden bir sürpriz bekliyorum"), övgü (%35) ve yüksek 🔥 Şehvet / Uyarılma (kendiliğinden).
   * Seviye 1 giyinik / iç çamaşırı, 2 açık, 3 çıplak: Samimiyet + Şehvet + Uyarılma/2 + Aşk/2, kişilik (cesur +30, utangaç −25), hotwife, sevişirken +60 */
  const PT = () => Stories.PHOTO_TXT || { kinds: {}, shots: {}, places: [], body: {}, lead: {} };
  const PH_SHY = ['Utangaç', 'Gergin', 'Güvensiz', 'Çocuksu'], PH_BOLD = ['Flörtöz', 'Özgüvenli', 'Kibirli', 'Asi', 'Manipülatif', 'Şımarık'], PH_WARM = ['Romantik', 'Anaç', 'Duygusal', 'Neşeli', 'Komik', 'Meraklı', 'Gizemli'];
  const PH_GRP = { def: 'Herkes', shy: '🙈 Utangaç', bold: '😈 Cesur', warm: '💗 Sıcak' }, PH_WHY = { ask: '🙏 İstek', soft: '🤏 Yumuşatılmış istek', surprise: '🎁 Sürpriz', praise: '💐 Övgü', spont: '🔥 Kendiliğinden' };
  const phLow = s => String(s || '').toLocaleLowerCase('tr');
  const phPers = c => { const p = c.traits ? persOf(c) : []; return p.some(t => PH_SHY.includes(t)) ? 'shy' : p.some(t => PH_BOLD.includes(t)) ? 'bold' : p.some(t => PH_WARM.includes(t)) ? 'warm' : 'def'; };
  function phVals(c) {
    const v = l => { const p = allParams().find(x => x.who !== 'me' && phLow(x.label) === l); return p ? paramVal(c, p) : 0; };
    return { sam: v('samimiyet'), seh: v('şehvet'), uya: v('uyarılma'), ask: v('aşk') };
  }
  function phLevel(c, extra = 0) {
    const v = phVals(c), g = phPers(c), s = Math.round(v.sam + v.seh + v.uya / 2 + v.ask / 2 + extra + (g === 'bold' ? 30 : g === 'shy' ? -25 : 0) + ((c.fields || {}).hotwife ? 20 : 0));
    return { lv: s >= 120 ? 3 : s >= 55 ? 2 : 1, s, v, g };
  }
  const PH_WORD = /(foto|fotoğraf|fotograf|resim|resm|selfie|\bpic|nude|kare(ni|n|)\b)/;
  const PH_VERB = /(^|\s)(at|gönder|gonder|yolla|göster|goster|gör|gor|çek|cek|paylaş|paylas|iste|isti|ister|var\s?mı|bekliyorum|lazım|lazim)/;
  const PH_SURP = /sürpriz|surpriz|beni şaşırt|beni sasirt/;
  const PH_PRAISE = /(güzelsin|guzelsin|seksisin|harikasın|harikasin|muhteşemsin|muhtesemsin|ateşlisin|mükemmelsin|mukemmelsin|nefissin|tatlısın|bayıldım|bayildim|(çok|cok) (güzel|guzel|seksi|çekici|harika))/;
  const phKinds = t => Object.entries(PT().kinds).filter(([, x]) => new RegExp(x.re).test(t)).map(([k]) => k);
  // 🔎 mesajda ne var: { why: ask | surprise | praise, kinds } ya da null
  function phDetect(text) {
    const t = phLow(text), kinds = phKinds(t);
    if (PH_WORD.test(t) && (PH_VERB.test(t) || t.includes('?'))) return { why: 'ask', kinds };
    if (PH_SURP.test(t)) return { why: 'surprise', kinds };
    if (PH_PRAISE.test(t)) return { why: 'praise', kinds };
    return null;
  }
  const phLc = v => v ? v.charAt(0).toLocaleLowerCase('tr') + v.slice(1) : '';
  function phTokens(c, pl) {
    const b = Object.fromEntries(cmBody(c).map(([, k, v]) => [k, String(v)]));
    return { 'göğüs': String(b['Göğüs'] || '').split(' · ')[0].replace(/\s+/g, ''), 'kalça': b['Kalça'] ? b['Kalça'].split(' · ')[0] + ' beden' : '', 'saç': phLc(b['Saç']), 'saçboyu': phLc(b['Saç boyu']), ten: phLc(b.Ten), 'göz': phLc(b['Göz']),
      'vücut': phLc(b['Vücut']), boy: b.Boy || '', bacak: phLc(b.Bacak), bel: phLc(b.Bel), yer: pl ? pl.at : '' };
  }
  const phFill = (s, tk) => { const t = String(s || '').replace(/\{([^}]+)\}/g, (_, k) => tk[k] || '').replace(/\s{2,}/g, ' ').replace(/\s+([,;.])/g, '$1').trim(); return t.charAt(0).toLocaleUpperCase('tr') + t.slice(1); };
  // 🧬 bedenine göre bir cümle (türe göre göğüs / kalça / boy / saç / ten) + bazen bir işaret (çil, dövme, piercing…)
  // 🎲 rastgelelik: seed yoksa Math.random; seed varsa karaktere sabit (CarmenFans gönderileri her açılışta aynı)
  const phRng = (c, seed) => seed ? { pk: (a, k) => a[cmNum(c, seed + k, a.length || 1)], rn: k => cmNum(c, seed + k, 1000) / 1000 } : { pk: a => pickOne(a), rn: () => Math.random() };
  function phBodyAdd(c, kind, tk, R = phRng(c)) {
    const B = PT().body || {}, boob = +cmTrait(c, 'Boob Size') || 0, butt = cmTrait(c, 'Butt Size'), h = parseInt(tk.boy, 10) || 0, out = [];
    const sz = (o, big, small) => o ? R.pk(o[big ? 'big' : small ? 'small' : 'mid'] || o.mid || [], 'bz') : '';
    if (['gogus', 'ayna', 'ciplak', 'ic'].includes(kind) && boob) out.push(sz(B.gogus, boob >= 90, boob <= 75));
    else if (kind === 'kalca' && butt) out.push(sz(B.kalca, ['L', 'XL'].includes(butt), ['XS', 'S'].includes(butt)));
    else if (kind === 'bacak' && h) out.push(R.pk(h >= 170 ? B.tall || [''] : h <= 156 ? B.short || [''] : B.skin || [''], 'bh'));
    else out.push(R.pk(R.rn('hs') < .5 ? B.hair || [''] : B.skin || [''], 'bs'));
    const mk = (c.traits || []).filter(t => CM_MARKS[t]).map(t => (B.marks || {})[CM_MARKS[t]]).filter(Boolean);
    if (mk.length && R.rn('mk') < .45) out.push(R.pk(mk, 'bm'));
    return out.filter(Boolean).map(s => phFill(s, tk));
  }
  // 📷 bir fotoğraf: tür + seviye (en yüksek uyan seviye %70) + mekan; opt.seen son karelerin anahtarları (tekrar etmez), opt.tag mekan şartı, opt.place sabit mekan, opt.seed sabit seçim
  function phMake(c, kind, lv, opt = {}) {
    const P = PT(), K = P.kinds[kind], shots = P.shots[kind] || [], R = phRng(c, opt.seed);
    if (!K) return null;
    const fit0 = shots.map((s, i) => ({ ...s, key: kind + ':' + i })).filter(s => s.lv <= lv), fitPl = fit0.filter(s => !opt.place || !s.pl || s.pl.includes(opt.place)), fit = fitPl.length ? fitPl : fit0;
    if (!fit.length) return null;
    const top = Math.max(...fit.map(s => s.lv)), seen = opt.seen || [], fresh = fit.filter(s => !seen.includes(s.key));
    const base = fresh.length ? fresh : fit, hi = base.filter(s => s.lv === top), s = R.pk(hi.length && R.rn('hi') < .7 ? hi : base, 'sh');
    const tag = opt.tag || K.req, pls = s.pl ? P.places.filter(p => s.pl.includes(p.id)) : P.places.filter(p => tag ? (p.tags || []).includes(tag) : !(p.tags || []).includes('su'));
    const pl = P.places.find(p => p.id === opt.place) || R.pk(pls.length ? pls : P.places, 'pl');
    const tk = phTokens(c, pl);
    return { k: kind, lv: s.lv, key: s.key, pl: pl.id, t: phFill(s.t, tk), d: [phFill(R.pk(pl.d, 'pd'), tk), phFill(s.d, tk), ...phBodyAdd(c, kind, tk, R)].join(' ') };
  }
  // 🎲 kendisi seçerse: o seviyede karesi olan türlerden (cesur → açık türler, utangaç → yumuşak)
  function phPickKind(c, lv, g) {
    const P = PT(), ks = Object.keys(P.kinds).filter(k => (P.shots[k] || []).some(s => s.lv === lv));
    const pref = g === 'shy' ? ['yuz', 'kiyafet', 'ic', 'ayna', 'bacak'] : g === 'bold' ? ['gogus', 'kalca', 'ciplak', 'vajina', 'ic', 'ayna'] : [];
    const p = ks.filter(k => pref.includes(k));
    return pickOne(p.length && Math.random() < .6 ? p : ks.length ? ks : Object.keys(P.kinds));
  }
  // 💬 fotoğraftan önceki mesajı (kişilik grubuna göre)
  function phLead(c, why, g) { const L = (PT().lead || {})[why] || {}; return pickOne([...(L[g] || []), ...(L.def || [])].length ? [...(L[g] || []), ...(L.def || [])] : ['📸']).replace(/\{ad\}/g, hitapOf(c)); }
  /* 🧭 sohbet turu: d = phDetect sonucu (null → kendiliğinden şansı); n = mesaj sayısı; hot = sevişiyor. th.ph: son fotoğrafın sırası, görülen kareler.
   * İstenen tür seviyesine göre fazla açıksa (örn. 1. seviyede çıplak) yumuşatır: daha hafif bir tür, "soft" mesajıyla */
  function phTurn(c, th, d, n, hot) {
    const P = PT(), st = th.ph = th.ph || { at: -99, seen: [], n: 0 }, L = phLevel(c, hot ? 60 : 0);
    let why = d ? d.why : 'spont';
    if (why === 'spont') { const lust = Math.max(L.v.seh, L.v.uya); if (n - st.at < 14 || !(lust >= 60 ? Math.random() < .1 : L.v.sam >= 50 && Math.random() < .03)) return null; }
    if (why === 'praise' && (n - st.at < 6 || Math.random() > .35)) return null;
    const ks = (d && d.kinds) || [], tag = ks.includes('ayna') && ks.length > 1 ? 'ayna' : '';
    let kind = ks.find(k => k !== 'ayna') || ks[0] || '';
    const minOf = k => Math.min(...(P.shots[k] || [{ lv: 9 }]).map(s => s.lv));
    if (kind && minOf(kind) > L.lv) { kind = ({ vajina: 'ic', ciplak: 'ic', dus: 'ayna' })[kind] || phPickKind(c, L.lv, 'shy'); if (why === 'ask') why = 'soft'; }
    else if (why === 'ask' && L.lv === 1 && ['gogus', 'kalca'].includes(kind)) why = 'soft';
    if (!kind) kind = phPickKind(c, L.lv, L.g);
    const ph = phMake(c, kind, L.lv, { seen: st.seen, tag: kind === 'dus' ? '' : tag });
    if (!ph) return null;
    st.at = n; st.n++; st.seen = [...st.seen, ph.key].slice(-12);
    return { why, lead: phLead(c, why, L.g), tph: ph, lv: L };
  }
  const PH_CSS = `.tph{min-width:210px;max-width:300px}.tph-ph{position:relative;height:140px;border-radius:12px;display:grid;place-items:center;overflow:hidden;margin-bottom:8px;background:linear-gradient(135deg,#2a0d24,#7a1f4f 55%,#c2185b)}
    .tph-ph::after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(45deg,rgba(255,255,255,.05) 0 6px,transparent 6px 12px)}.tph-ph span{font-size:52px;filter:drop-shadow(0 4px 12px rgba(0,0,0,.45))}
    .tph-ph small{position:absolute;z-index:1;left:8px;bottom:6px;font-size:11px;color:#fff;background:rgba(0,0,0,.4);padding:2px 8px;border-radius:99px}.tph-ph em{position:absolute;z-index:1;right:8px;top:6px;font-style:normal;font-size:11px;color:#fff;background:rgba(0,0,0,.4);padding:2px 8px;border-radius:99px}
    .tph-t{display:block;margin-bottom:4px}.tph-d{margin:0;font-size:.92em;opacity:.92;line-height:1.45}`;
  // 🖼️ fotoğraf kartı (baloncuk içi ve 🧪 Foto Deneyleri)
  /* 📸 anlatımlı fotoğraf → figür karesi: tür + 🔥 seviye → poz / kadraj / kıyafet, anlatım mekanı → sahne.
   * Çıplaklık çizilmez: açık seviyeler (üstsüz / çıplak / bacak arası) iç çamaşırı, bikini ya da bornozla örtülü; anlatım metni aynen kalır */
  const PH_SCENE = { salon: 'home', mutfak: 'kitchen', tezgah: 'kitchen', yatak: 'bedroom', boyayna: 'bedroom', banyo: 'bathroom', dus: 'bathroom', kuvet: 'bathroom', balkon: 'home', pencere: 'home',
    somine: 'home', masa: 'office', gardirop: 'bedroom', koridor: 'home', araba: 'car', otel: 'hotel', soyunma: 'gym' };
  const PH_LOOK = {
    ayna: lv => ({ pose: ['selfie', 'peace'], frame: 'half', of: lv > 1 ? { sutyen: 'dantelsutyen', tanga: 'dantelkulot' } : null }),
    ic: lv => ({ pose: ['hip', 'hair', 'shy', 'lean', 'head', 'lie', 'pinup', 'arch', 'lounge', 'kneelarch', 'three', 'sidestand', 'sidekneel', 'backkneel', 'sidesit'], frame: 'full', of: { sutyen: lv > 1 ? 'balkonet' : 'dantelsutyen', tanga: 'dantelkulot', ...(lv > 2 ? { corap: 'jartiyer' } : {}) } }),
    gogus: lv => ({ pose: ['shy', 'cross', 'hair', 'bend', 'head', 'bendkiss', 'arch'], frame: 'half', of: lv > 1 ? { sutyen: 'pushup', tanga: 'dantelkulot' } : { ust: 'dekolte', alt: 'mini' } }),
    kalca: lv => ({ pose: ['hip', 'over', 'lean', 'tease', 'squat', 'legup', 'back', 'backarch', 'sidearch', 'sidelean', 'sidesquat'], frame: 'full', of: lv > 1 ? { sutyen: 'bikiniust', tanga: 'tanga' } : { ust: 'crop', alt: 'mini' } }),
    ciplak: () => ({ pose: ['shy', 'hair', 'lie'], frame: 'half', of: { elbise: 'bornoz' } }),
    vajina: () => ({ pose: ['shy', 'kneel'], frame: 'half', of: { elbise: 'bornoz' } }),
    bacak: lv => ({ pose: ['hip', 'sit', 'floor', 'kneel'], frame: 'full', of: { elbise: 'minielbise', corap: lv > 1 ? 'jartiyer' : 'kulotlu', shoe: 'heels' } }),
    dus: () => ({ pose: ['hair', 'stretch'], frame: 'half', of: { elbise: 'bornoz' } }),
    kiyafet: () => ({ pose: ['smile', 'hip', 'wave', 'over', 'twirl', 'heart'], frame: 'full', of: null }),
    yuz: () => ({ pose: ['smile', 'kiss', 'chin', 'blow', 'laugh', 'think', 'peace'], frame: 'head', of: null })
  };
  function figTph(c, x, size = 360) {
    if (!c || !c.id || !x || !Stories.Fig) return '';
    const f = (PH_LOOK[x.k] || PH_LOOK.kiyafet)(x.lv || 1), ps = [].concat(f.pose), pose = ps[phHash(x.key || x.t || '') % ps.length];
    const cc = f.of ? { ...c, outfit: { ...f.of, _bare: 1, shoe: f.of.shoe || (c.outfit || {}).shoe } } : c;
    return figShot(cc, { pose, frame: f.frame, scene: PH_SCENE[x.pl] || 'bedroom', size });
  }
  // 🧪 lab için: kare hangi poz / kadraj / sahne / kıyafetle çiziliyor (figTph ile aynı seçim)
  function figTphInfo(x) {
    const f = (PH_LOOK[x.k] || PH_LOOK.kiyafet)(x.lv || 1), ps = [].concat(f.pose);
    return `🧍 ${esc(ps[phHash(x.key || x.t || '') % ps.length])} · 🖼️ ${esc(f.frame)} · 🎨 ${esc(PH_SCENE[x.pl] || 'bedroom')}${f.of ? ' · 👗 ' + esc(Object.values(f.of).join(', ')) : ''}`;
  }
  // gönderi görseli tembel üretilir: "fig:tph:<id>:<json>" src'si ekrana girince (phSwap) kareye çevrilir
  const figTphRef = (c, x) => x ? `fig:tph:${encodeURIComponent(c.id)}:${encodeURIComponent(JSON.stringify({ k: x.k, lv: x.lv, pl: x.pl, key: x.key, t: x.t }))}` : '';
  // ⓘ anlatım metni: köşedeki butona basınca açılır (abs: resmin sağ üst köşesi, yoksa başlığın yanında)
  const phDesc = d => String(d || '').replace(/([.!?])\s+/g, '$1\u0001').split('\u0001').map(s => `<span>${esc(s)}</span>`).join(' ');
  const phInfo = (d, top) => d ? `<details class="tph-i"><summary style="${top != null ? `position:absolute;right:8px;top:${top}px;display:grid` : 'display:inline-grid;margin-left:6px;vertical-align:middle'};width:26px;height:26px;border-radius:50%;background:rgba(0,0,0,.55);color:#fff;place-items:center;cursor:pointer;list-style:none;font-size:14px;z-index:1">ⓘ</summary><p class="tph-d" style="margin:6px 0 0;font-size:.92em;opacity:.92;line-height:1.45">${phDesc(d)}</p></details>` : '';
  function phCard(x, title, c) {
    if (!document.getElementById('tphCss')) document.head.insertAdjacentHTML('beforeend', `<style id="tphCss">${PH_CSS}</style>`);
    const P = PT(), k = P.kinds[x.k] || {}, pl = P.places.find(p => p.id === x.pl) || {}, im = c ? figTph(c, x, figPx(300)) : '';
    if (im) return `<div class="tph" style="position:relative"><img src="${im}" alt="${esc(title || x.t)}" style="display:block;width:100%;border-radius:12px;margin-bottom:6px"><small style="display:block;opacity:.75;font-size:11px">📷 ${esc(pl.ic || '')} ${esc(pl.n || 'Fotoğraf')} · ${'🔥'.repeat(x.lv || 1)}</small><b class="tph-t">${esc(title || x.t)}</b>${phInfo(x.d, 8)}</div>`;
    return `<div class="tph"><div class="tph-ph"><span>${esc(k.ic || '📸')}</span><em>${'🔥'.repeat(x.lv || 1)}</em><small>📷 ${esc(pl.ic || '')} ${esc(pl.n || 'Fotoğraf')}</small></div><b class="tph-t">${esc(title || x.t)}</b><p class="tph-d">${String(x.d || '').replace(/([.!?])\s+/g, '$1\u0001').split('\u0001').map(s => `<span>${esc(s)}</span>`).join(' ')}</p></div>`;
  }
  /* 🖼️ gönderinin "karede ne var" anlatımı (Stories.PHOTO_TXT, karaktere sabit): tür "ne yapıyorum" satırından (göğüs, kalça, duş…),
   * yoksa sabit rastgele; ilk (ücretsiz) gönderi 🔥, diğerleri 1–3. Satırda ayna geçiyorsa aynalı mekan */
  function fnScene(c, key, act, free) {
    const P = PT(), all = Object.keys(P.kinds);
    if (!all.length) return null;
    const ks = phKinds(phLow(act)), kind = ks.find(k => k !== 'ayna') || ks[0] || all[cmNum(c, key + 'k', all.length)], lv = free ? 1 : 1 + cmNum(c, key + 'lv', 3);
    return phMake(c, kind, lv, { seed: key, tag: ks.includes('ayna') && kind !== 'ayna' ? 'ayna' : '' }) || phMake(c, 'ayna', lv, { seed: key });
  }
  const fnScnHtml = (x, c) => { const pl = PT().places.find(p => p.id === x.pl) || {}, im = c ? figTph(c, x, figPx(300)) : ''; return `<div style="position:relative">${im ? `<img src="${im}" alt="${esc(x.t)}" style="display:block;width:100%;border-radius:12px;margin:4px 0 6px">` : ''}<div class="fn-scn"><small>🖼️ ${esc(pl.ic || '')} ${esc(pl.n || '')} · ${'🔥'.repeat(x.lv || 1)}</small><b>${esc(x.t)}</b>${Stories.Fig ? phInfo(x.d, im ? 12 : null) : `<p>${phDesc(x.d)}</p>`}</div></div>`; };
  // 📷 açık gönderi: görselin köşesinde ⓘ (📸 ne yapıyorum + anlatım), altında mekan · 🔥 + başlık; anlatım yoksa eski satır
  function fnMediaInfo(p, media) {
    const x = p.scn, act = p.act ? `<p class="fn-do">📸 ${esc(p.act)}</p>` : '';
    if (!x || !Stories.Fig) return media + act + (x ? fnScnHtml(x) : '');
    const pl = PT().places.find(q => q.id === x.pl) || {};
    return `<div style="position:relative">${media}${phInfo([p.act ? '📸 ' + p.act : '', x.d].filter(Boolean).join(' '), 8)}</div><div style="margin:6px 2px 2px"><small style="display:block;opacity:.75;font-size:11px">🖼️ ${esc(pl.ic || '')} ${esc(pl.n || '')} · ${'🔥'.repeat(x.lv || 1)}</small><b>${esc(x.t)}</b></div>`;
  }
  // 🖼️ satın alınan foto seti: her kare ayrı anlatım (aynı kare tekrar gelmez, kareler bitince dekor / beden değişerek)
  function fnSetView(c, x) {
    const seen = [], cards = [];
    for (let j = 0; j < x.pset.n; j++) { const ph = phMake(c, x.pset.kd, x.pset.lv, { seed: `${x.k}:${j}`, place: x.pset.pl, seen }); if (ph) { seen.push(ph.key); cards.push(ph); } }
    sheet(`<div class="sheet-grip"></div><h3>${esc(x.name)}</h3>${FN_CSS}<div style="display:grid;gap:10px">${cards.map((ph, j) => `<div><small style="opacity:.7">📷 ${j + 1} / ${cards.length}</small>${Stories.Fig ? fnMediaInfo({ scn: ph }, `<div class="fn-media"><img src="${figTph(c, ph, figPx(300))}" alt="${esc(ph.t)}"></div>`) : fnScnHtml(ph, c)}</div>`).join('')}</div>`, 'light');
  }
  /* 📷 gönderi listesi: en az 16–25 gönderi; fotoğraf azsa aynı kare farklı anlarla tekrar gelir (🔁), her 4. gönderi yazı (📝).
   * İlk gönderi ücretsiz. cmPicks / cmNum ile karaktere sabit (sayfa her açılışta aynı) */
  function fnPosts(c) {
    // 🖼️ görsel anlatımdan üretilir (figTphRef); fotoğraf yoksa da gönderi olur
    const pics0 = (c.album || []).length > 1 ? c.album.slice(1) : [c.photo].filter(Boolean), pics = pics0.length ? pics0 : ['fig'];
    const n = Math.max(pics0.length, 16 + cmNum(c, 'np', 10)), dos = fnDo(c, n), evs = feelEvents(c.likes || []).filter(e => !isFant(e));
    const txt = [...cmPicks(c, 'tx', FN_TXT, n), ...(evs.length ? cmPicks(c, 'txe', FN_TXT_EV, 4).map((s, i) => s.replace('{ev}', evs[cmNum(c, 'txev' + i, evs.length)].title)) : [])];
    const caps = fnMix(cmPicks(c, 'capw', fnCapOwn(c), 99), cmPicks(c, 'cap', FN_CAP, FN_CAP.length));
    let ph = 0, tx = 0;
    const today = fnDay(), daily = Array.from({ length: FN_DAYS }, (_, j) => fnDayPost(c, today - j));
    return [...daily, ...Array.from({ length: n }, (_, i) => {
      const text = pics.length === 0 || (i % 4 === 3 && i > 0), base = { key: 'p' + i, likes: 40 + cmNum(c, 'lk' + i, 900), ago: FN_DAYS + i * 2 + cmNum(c, 'ag' + i, 2), free: i === 0 };
      if (text) return { ...base, txt: txt[(tx++ * 5 + cmNum(c, 'txo', txt.length || 1)) % (txt.length || 1)] || FN_TXT[i % FN_TXT.length] };
      const k = ph++, u = pics[(k + Math.floor(k / pics.length) * 2) % pics.length], scn = fnScene(c, 'fp' + k, dos[k] || '', i === 0);
      return { ...base, u: figTphRef(c, scn) || u, again: false, cap: caps[(k + cmNum(c, 'capo', caps.length)) % caps.length], act: dos[k] || '', scn };
    })];
  }
  /* 📅 günlük gönderi: her gün bir yeni gönderi (son FN_DAYS gün sayfanın başında); gün numarasından üretilir, kaydedilen eski günler de yeniden kurulur.
   * Her 4. gün yazı; fotoğraflı günlerde satır sırayla beden / olay havuzundan */
  const FN_DAYS = 7;
  function fnDayPost(c, day) {
    const d = 'dy' + day;
    const base = { key: 'd' + day, day, ago: fnDay() - day, likes: 20 + cmNum(c, d + 'l', 500) };
    if (cmNum(c, d + 't', 4) === 0) {
      const evs = feelEvents(c.likes || []).filter(e => !isFant(e)), ev = evs.length && cmNum(c, d + 'e', 3) === 0;
      return { ...base, txt: ev ? FN_TXT_EV[cmNum(c, d + 'x', FN_TXT_EV.length)].replace('{ev}', evs[cmNum(c, d + 'v', evs.length)].title) : FN_TXT[cmNum(c, d + 'x', FN_TXT.length)] };
    }
    const pool = fnDoPool(c), pk = pool.filter(x => !!x.body === !!(day % 2)), lines = (pk.length ? pk : pool).map(x => x.line);
    const own = fnCapOwn(c, day), cap = cmNum(c, d + 'co', 2) ? own[cmNum(c, d + 'c', own.length)] : FN_CAP[cmNum(c, d + 'c', FN_CAP.length)];
    const act = lines.length ? lines[cmNum(c, d + 'a', lines.length)] : FN_DO_SOFT[cmNum(c, d + 's', FN_DO_SOFT.length)];
    const scn = fnScene(c, d, act, false);
    return { ...base, u: figTphRef(c, scn) || 'fig', cap, act, scn };
  }
  const fnAgo = a => a ? `${a} gün önce` : 'bugün';
  /* 🎥 video altyazısı: 💎 videoyu izlerken zamana bağlı "şu an ne yapıyorum" satırları. Grup adları FN_DO ile aynı;
   * akış: giriş → yumuşak → videonun olayından satırlar (+ beden / kostüm / hotwife) → bitiş → kapanış */
  const FN_VID = {
    '🖐️ Kendine dokunma': ['Şu an parmaklarımla kendimi okşuyorum', 'Bacaklarımı açtım, iki parmağım içimde', 'Klitorisimi daire çizerek ovuyorum, nefesim hızlandı', 'Yastığa sürtünüyorum, sesimi tutamıyorum', 'Parmaklarım sırılsıklam, kameraya gösteriyorum', 'Hızlandım… az kaldı',
      'Bir elim memede, öbürü bacaklarımın arasında', 'Parmaklarımı yalayıp yeniden aşağı indiriyorum', 'Kalçamı kaldırıp elime doğru itiyorum'],
    '🍆 Oyuncak': ['Dildomu yalıyorum, iyice ıslatıyorum', 'Şimdi dildomu memelerimin arasında okşuyorum', 'Dildomu yavaşça içime sokuyorum', 'Vibratörü en yükseğe aldım, bacaklarım titriyor', 'Dildoyu derine itip orada tutuyorum', 'Tıpayı yavaşça yerine itiyorum',
      'Dildomu yere yapıştırdım, üstüne oturuyorum', 'Vibratörü klitorisime bastırıyorum, kalçam kendiliğinden oynuyor', 'Dildoyu çıkarıp kameraya gösteriyorum, parlıyor'],
    '🍒 Göğüs': ['Şu an memelerimi okşuyorum', 'Meme uçlarımı parmaklarımın arasında sıkıyorum', 'Göğüslerimi yağlıyorum, parlıyorlar', 'Memelerimi birleştirip kameraya yaklaştırıyorum', 'Memelerimin arasında dildomu okşuyorum', 'Meme ucumu yalamaya çalışıyorum',
      'Memelerimi zıplatıyorum, kamera zor takip ediyor', 'Meme uçlarıma buz sürüyorum, sertleştiler', 'Göğüslerimi sütyenin içinden yavaşça çıkarıyorum'],
    '🗜️ Sıkıştırma': ['Uyluklarımı sımsıkı kapattım, aralarında yastık var', 'Uyluklarımı birbirine sürtüyorum', 'Kalçamı duvara bastırıyorum', 'Bacaklarımın arasındaki dildoyu sıkıyorum, bırakmıyorum', 'Çoraplı bacaklarımı yavaşça açıyorum',
      'Uyluklarımı sıkıp gevşetiyorum, ritmi sen say', 'Kalçamın arasına bir şişe sıkıştırdım, elsiz tutuyorum'],
    '👖 Kıyafetle': ['Taytımın üstünden kendimi okşuyorum', 'Külotumu kenara çektim', 'Eteğimi yavaşça kaldırıyorum', 'Kotumun düğmesini açıp elimi içine sokuyorum', 'Külotumdaki ıslak leke büyüyor',
      'Külotlu çorabımın ağını parmağımla yırtıyorum', 'Taytım kalçama yapıştı, her çizgi belli'],
    '🍑 Kalça': ['Dört ayak üstündeyim, kalçamı sallıyorum', 'Kalçama şaplak atıyorum, iz kalıyor', 'Kalçamı iki elimle açıyorum', 'Twerk yapıyorum, kamera arkamda', 'Popoma tıpayı yavaşça itiyorum',
      'Yüzüstü yattım, kalçamı yavaşça havaya kaldırıyorum', 'Tangamı kalçamın arasında yukarı çekiyorum'],
    '👅 Oral': ['Dildomu emiyorum, gözüm kamerada', 'Dilimle ucunu yalıyorum', 'Boğazıma kadar alıyorum, gözlerim yaşardı', 'Diz çöktüm, ağzımı açıp bekliyorum', 'Tükürüğüm göğsüme damlıyor',
      'Dilimi çıkarıp kameranın camını yalıyorum', 'Dudaklarımı yavaşça ucunda kaydırıyorum'],
    '💦 Bitiş': ['Geliyorum… geliyorum', 'Bacaklarım titriyor, duramıyorum', 'Göğsüme damlayanları parmağımla topluyorum', 'Yüzümdeki damlaları yalıyorum', 'Nefes nefese kameraya gülümsüyorum',
      'Karnım kasılıyor, sesimi bastıramıyorum', 'Çarşafı avuçlarımda sıkıyorum, bitti'],
    '🚿 Islak': ['Duşun altında köpükleniyorum', 'Suyu bacaklarımın arasına tutuyorum', 'Islak memelerimi cama bastırıyorum', 'Küvette kalçamı sudan çıkarıyorum', 'Tenimden su damlıyor, kendimi okşuyorum',
      'Köpüğü göğüslerimden yavaşça siliyorum', 'Islak saçlarımı sırtıma atıyorum, su kalçamdan akıyor'],
    '🌳 Dışarıda': ['Balkonda eteğimi kaldırıyorum', 'Arabanın arka koltuğunda bacaklarımı açtım', 'Biri geliyor mu diye bakıp külotumu indiriyorum', 'Kumsalda bikinimi çözüyorum', 'Yakında sesler var ama durmuyorum',
      'Rüzgâr eteğimi kaldırıyor, altımda bir şey yok', 'Ağaca yaslandım, elim bacaklarımın arasında'],
    '💼 Ofis': ['Masamın altında elimi eteğime soktum', 'Bluzumun düğmelerini tek tek açıyorum', 'Masaya uzandım, kağıtlar yere düştü', 'Fotokopi makinesinin üstüne oturuyorum', 'Kapı çalıyor ama elimi çekmiyorum',
      'Patronun koltuğuna oturdum, bacaklarım masada', 'Yaka kartımı göğüslerimin arasına sıkıştırıyorum'],
    '💆 Masaj': ['Bütün vücudumu yağlıyorum', 'Yağlı ellerimle memelerimi ovuyorum', 'Uyluklarımın arasına yağ damlatıyorum', 'Yüzüstü uzandım, kalçam parlıyor',
      'Yağı karnımdan aşağı doğru yayıyorum', 'Avuçlarım kalçamda kayıyor, tutamıyorum'],
    '🔗 BDSM': ['Bileklerimi bağlıyorum', 'Tasmamı takıp dizlerimin üstüne çöküyorum', 'Gözlerimi bağladım, sadece sesini duyuyorum', 'Meme uçlarıma mandal taktım, acıtıyor ama güzel', 'Çırpınıyorum, ipler sıkılaşıyor',
      'Tasmamın ipini kameraya uzatıyorum, al', 'Kırbacı kalçamda gezdiriyorum, bekliyorum'],
    '🥛 Süt': ['Memelerimi sağıyorum, süt damlıyor', 'Sütümü bardağa topluyorum', 'Göğsümdeki sütü yalıyorum', 'Meme uçlarımı sıkınca süt fışkırıyor', 'Süt karnımdan aşağı süzülüyor'],
    '🤰 Hamile': ['Karnımı yavaşça okşuyorum', 'Şişmiş memelerimi avuçluyorum', 'Karnımın üstüne yağ döküyorum', 'Yan yattım, karnımı ve kalçamı birlikte gör'],
    '👯 Kalabalık': ['Kamerayı tutan kocam değil', 'Arkadaşım yanıma uzandı, eli bacağımda', 'İkimiz aynı anda kameraya bakıyoruz', 'Kocam köşede izliyor, ben devam ediyorum', 'Dört el aynı anda tenimde'],
    '🚽 Çiş': ['Bacaklarımı sıkıca kapattım, artık tutamıyorum', 'Küvetin kenarına çömeliyorum, kamerayı aşağı çevir', 'Külotumdaki leke büyüyor, durduramıyorum', 'Karnıma bastırıyorum, yüzüm kızardı',
      'Duşta ayakta, bacaklarımı aralıyorum; sıcaklık uyluklarımdan aşağı akıyor', 'Taytımın içinde bıraktım; kumaş koyulaşıyor, kalçama kadar yayılıyor', 'Rahatladım… derin bir nefes, sonra utangaç bir gülüş'],
    '👩‍❤️‍👩 Lezbiyen': ['Arkadaşım yanıma uzandı, saçımı kulağımın arkasına atıyor', 'Dudaklarımız yavaşça değiyor, kamera ikimizi de görüyor', 'Onun elleri göğüslerimde, benimkiler kalçasında', 'Bacaklarımızı birbirine doluyoruz',
      'Kalçalarımız birbirine sürtünüyor, ritmi o belirliyor', 'Kulağıma bir şey fısıldıyor, kızarıyorum', 'Arkadaşım boynumdan aşağı öpücüklerle iniyor, gözüm kamerada'],
    '🎓 Okul': ['Okul eteğimi yavaşça kaldırıyorum', 'Sıranın üstüne oturdum, bacaklarımı sallıyorum', 'Kravatımı çözüp gömleğimin düğmelerini açıyorum', 'Öğretmen masasına uzanıyorum, kâğıtlar yere düşüyor',
      'Tahtaya yaslandım, sırtım tebeşir oldu', 'Koridordan ayak sesi geliyor ama durmuyorum', 'Dizüstü çoraplarımı tek tek indiriyorum'],
    '⛪ Kilise': ['Cübbemi yavaşça dizlerime kadar kaldırıyorum', 'Tespihimi göğüslerimin arasından geçiriyorum', 'Mum ışığında başörtümü çıkarıyorum', 'Dizlerimin üstündeyim, ama dua etmiyorum',
      'Günah çıkarma kabininde perdeyi araladım', 'Haç kolyem tenime soğuk değiyor, ürperiyorum', 'Kürsünün arkasında cübbemin önünü açıyorum'],
    '🏋️ Spor': ['Taytım terden kalçama yapıştı', 'Spor sütyenimi yukarı sıyırıyorum', 'Squat yapıyorum, her inişte kamera biraz daha yakın', 'Yoga matında bacaklarımı iki yana açıyorum',
      'Bench sehpasına uzandım, nefes nefeseyim', 'Soyunma odasında taytımı indiriyorum', 'Terimi havluyla siliyorum, havlu aşağı kayıyor'],
    '🍸 Gece': ['Bar taburesinde bacak bacak üstüne atıyorum', 'Kokteylimden bir yudum alıp dudaklarımı yalıyorum', 'Elbisemin fermuarını yavaşça indiriyorum', 'Sinemanın karanlığında elim eteğimin altında',
      'Topuklularımı çıkarmadan yatağa düşüyorum', 'Biraz sarhoşum, gülmeden duramıyorum', 'Kulüp tuvaletinde aynaya yaslandım, müzik kapının arkasında'],
    '🦶 Ayak': ['Ayaklarımı kameraya uzatıyorum', 'Çorabımı ayak parmaklarımdan yavaşça sıyırıyorum', 'Tabanlarıma losyon sürüyorum', 'Ayak parmaklarımı kıvırıp açıyorum',
      'Topuklumu ayak ucumda sallıyorum', 'Ayaklarımı birleştirip arasına yağ döküyorum', 'Yüzüstü uzandım, ayaklarım havada'],
    '🤠 Pozisyon': ['Yastığın üstüne oturdum, kalçamı indirip kaldırıyorum', 'Sırtüstü uzanıp bacaklarımı açıyorum', 'Yan yattım, kalçamı geriye uzatıyorum', 'Ayakta duvara yaslandım, bir bacağım havada',
      'Ters dönüp oturdum, omzumun üstünden sana bakıyorum', 'Dizlerimi göğsüme çektim, ayak bileklerimi tutuyorum', 'Kameranın üstüne çömeliyorum, yavaşça iniyorum'],
    '💋 Romantik': ['Kameraya bir öpücük konduruyorum', 'Dudaklarımı yavaşça aynaya bastırıyorum', 'Senin tişörtünü giydim, yakasını kokluyorum', 'Mum ışığında saçlarımı açıyorum',
      'Yastığa sarılıp sana bakıyorum', 'Boynumu gösterip parmağımla işaret ediyorum: burayı öp', 'Sabahlığımın kuşağını yavaşça çözüyorum']
  };
  // 🗣️ her videoda olay satırlarının arasına giren ses / dirty talk satırları
  const FN_VID_TALK = ['Sesimi duyuyor musun? Sadece senin için inliyorum', 'Kulağına fısıldıyorum: devam etmemi istiyor musun?', 'Adını söylüyorum, tekrar tekrar', 'Bana ne yapmamı istediğini söyle',
    'Nefesimi dinle, nasıl hızlandığını duy', 'Daha yakına gel, sesimi alçaltıyorum', 'Şşş… kimse duymasın, ama sen duy', 'Bunu söylediğime inanamıyorum ama çok istiyorum'];
  // 📝 uzun, ayrıntılı video satırları (gruplara eklenir)
  const FN_VID_DEEP = {
    '🖐️ Kendine dokunma': ['Kamerayı bacaklarımın arasına yaklaştırdım; iki parmağımı yavaşça açıp kapatıyorum, ıslaklığın parladığını görüyor musun?', 'Başparmağım klitorisimde küçük daireler çiziyor, iki parmağım içimde kıvrılıyor; kalçam yataktan kalkıp kalkıp düşüyor', 'Durup parmaklarımı ağzıma götürüyorum, tadıma bakıyorum, sonra daha hızlı geri dönüyorum'],
    '🍆 Oyuncak': ['Dildonun ucunu dudaklarımda gezdiriyorum, sonra boynumdan göğüslerimin arasından karnıma kadar indiriyorum; her santimi göreceksin', 'Dildoyu yere yapıştırdım, üstüne çömeliyorum; yavaşça iniyorum, yarıda durup kameraya bakıyorum, sonra sonuna kadar', 'Vibratörü en düşükten açtım, her on saniyede bir kademe artırıyorum; sesim de onunla birlikte yükseliyor'],
    '🍒 Göğüs': ['Göğüslerimi avuçlarıma alıp yavaşça birbirine bastırıyorum, aralarındaki çizgi derinleşiyor; meme uçlarım parmaklarımın arasında sertleşti', 'Yağı göğsümün tepesinden döküyorum, iki memenin arasından süzülüp karnıma iniyor; ellerimle her yere yayıyorum', 'Meme uçlarımı çekip bırakıyorum, her seferinde göğüslerim sallanıyor; kamerayı yaklaştır, tenimdeki ürpermeyi gör'],
    '🗜️ Sıkıştırma': ['Uyluklarımın arasına yastığı sıkıştırdım, kalçamı yavaşça ileri geri oynatıyorum; uyluklarımın iç tarafı titriyor', 'Duvara yaslandım, bir dizimi kaldırıp kendimi duvarla bacağımın arasında sıkıştırıyorum; nefesim kesik kesik', 'Çoraplı uyluklarımı birbirine sürtüyorum, naylonun hışırtısını duyuyor musun? Her sürtüşte biraz daha sıkıyorum'],
    '👖 Kıyafetle': ['Taytımın üstünden avucumu bastırıp aşağı yukarı kaydırıyorum; kumaş inceldi, ıslak leke kameraya doğru büyüyor', 'Eteğimi santim santim kaldırıyorum: önce çoraplarımın dantel ucu, sonra jartiyer, sonra hiçbir şey', 'Kotumun fermuarını yarıya kadar indirip elimi içine soktum; dar olduğu için elimin her hareketi kumaşın üstünden belli'],
    '🍑 Kalça': ['Dört ayak üstünde kalçamı kameraya çevirdim, iki elimle yavaşça açıyorum; kapanmasına izin vermeden tutuyorum', 'Kalçama yağ döküp iki avucumla sıvazlıyorum, sonra bir şaplak; parlak tenimde kırmızı iz beliriyor', 'Tangamın ipini kalçamın arasından yukarı çekiyorum, sonra bırakıyorum; her seferinde biraz daha derine gömülüyor'],
    '👅 Oral': ['Dildonun ucunu dilimin üstüne koyup dudaklarımı yavaşça kapatıyorum; gözlerim kamerada, yanaklarım içe çöküyor', 'Boğazıma kadar alıp orada tutuyorum, gözlerim yaşarıyor; çıkarınca tükürüğüm ipler halinde göğsüme damlıyor', 'Dilimle tabanından ucuna kadar uzun, yavaş yalıyorum; her yalayışta sana bakıp gülümsüyorum'],
    '💦 Bitiş': ['Geliyorum; bacaklarım kendiliğinden kapanıyor, karnım dalga dalga kasılıyor, sesimi yastıkla bastırmaya çalışıyorum', 'Bitti ama parmaklarım hâlâ titriyor; nefesim yavaşlarken kamerayı yaklaştırıp ne kadar ıslak olduğumu gösteriyorum', 'Göğsüme ve karnıma dağılan damlaları parmağımla tek tek toplayıp yalıyorum, hiçbirini kaçırmadan'],
    '🚿 Islak': ['Duş başlığını bacaklarımın arasına tuttum, basıncı yavaş yavaş artırıyorum; dizlerim büküldü, cama yaslanıyorum', 'Köpüğü boynumdan göğüslerime, oradan karnıma ve uyluklarıma yayıyorum; su köpüğü aldıkça tenim parlıyor', 'Küvetin kenarına oturdum, bir bacağım dışarıda; sıcak su kalçamdan aşağı akarken kendime dokunuyorum'],
    '🌳 Dışarıda': ['Balkon korkuluğuna yaslanıp eteğimi belime topladım; aşağıdan araba sesleri geliyor, her seste duraksıyorum ama bırakmıyorum', 'Arabanın arka koltuğunda bir bacağım ön koltuğa uzanmış; camlar buğulandı, dışarıda biri yürüyor', 'Ormanda ağaca sırtımı dayadım, külotumu ayak bileklerime indirdim; rüzgâr ıslak tenimi üşütüyor'],
    '💼 Ofis': ['Masamın altında eteğimi beline kadar sıyırdım, toplantı hoparlörden devam ediyor; mikrofonu kapattım mı emin değilim', 'Bluzumun düğmelerini tek tek açıyorum, sütyenim yok; yaka kartım çıplak göğüslerimin arasında sallanıyor', 'Patronun masasına yüzüstü uzandım, kalem eteğim kalçamda gerildi; arkamdaki kapı aralık'],
    '💆 Masaj': ['Sıcak yağı ensemden döküyorum, sırtımdan kalçamın arasına kadar süzülüyor; avuçlarımla peşinden gidiyorum', 'Yağlı ellerimle göğüslerimi daire daire ovuyorum, meme uçlarım parmaklarımın arasından kayıp kaçıyor', 'Uyluklarımın iç tarafına yağ yedirirken avuçlarım her turda biraz daha yukarı çıkıyor; sonunda duramıyorum'],
    '🔗 BDSM': ['Ellerimi arkadan bağladım, dizlerimin üstündeyim; tasmamın ipi göğüslerimin arasından sarkıyor, emrini bekliyorum', 'Meme uçlarımdaki mandalların zincirini dişlerimle çekiyorum; acı ile zevk arasında inliyorum', 'Gözlerim bağlı, bileklerim yatak başında; kamera nerede bilmiyorum, sadece senin sesini hayal ediyorum'],
    '🥛 Süt': ['Göğüslerim dolup gerildi, avuçlarımla tabanından sıkıyorum; süt önce damla damla, sonra ince bir çizgi halinde fışkırıyor', 'Bardağı göğsümün altına tutup sağıyorum, sesini duyuyor musun? Doldurunca bir yudum alıp gerisini göğsüme döküyorum', 'Meme ucumu kendi ağzıma kaldırıp emiyorum; sütüm çenemden boynuma akıyor'],
    '🤰 Hamile': ['Yan yattım, karnımın kavisi ışıkta; bir elim karnımda dolaşıyor, diğeri bacaklarımın arasına iniyor', 'Şişmiş göğüslerimi karnımın üstünde birleştirip tartıyorum; her gün biraz daha ağırlaşıyorlar', 'Karnıma yağ döküp avuçlarımla daireler çiziyorum, oradan göğüslerime ve uyluklarıma yayıyorum'],
    '👯 Kalabalık': ['Kocam köşedeki koltukta, ben başka birinin kucağındayım; her hareketimde kocamın gözlerine bakıyorum', 'İki çift el aynı anda tenimde: biri göğüslerimde, biri kalçamda; hangisi kimin, ben de karıştırdım', 'Arkadaşımla yan yana diz çöktük, ikimiz de kameraya bakıp aynı anda dudaklarımızı yalıyoruz']
  };
  Object.entries(FN_VID_DEEP).forEach(([k, l]) => FN_VID[k].push(...l));
  // 🎭 fantezi videosu (rol / kostüm): {ev} fantezinin adı
  const FN_VID_FANT = ['Bugün {ev} fantezini oynuyorum; kostüm üstümde, rolüme girdim, karakterden hiç çıkmayacağım', 'Rolümdeyim: {ev}. Kapıyı çalmanı bekliyor gibi yapıyorum, sonra yavaşça kameraya dönüyorum',
    'Kostümün bir parçasını çıkarıyorum ama {ev} rolünü bırakmıyorum; replikler de devam', '{ev} sahnesinin en sevdiğim anı geliyor: yaklaş, bunu senin için tekrar çektim', 'Rolüm gereği utanmış gibi yapıyorum ama gözlerim kameradan ayrılmıyor; {ev} böyle oynanır'];
  // 🎞️ türü eşleşmeyen olaylar için genel ama olaya özel satırlar
  const FN_VID_EV = ['Şimdi {ev}: yavaşça başlıyorum, her hareketi kameraya göstereceğim', '{ev} en sevdiğim şey; nefesimin nasıl değiştiğini duy', 'Kamerayı yaklaştırdım, {ev} anını yakından gör',
    '{ev} sırasında bir an durup sana bakıyorum, sonra iki kat hızlı devam', 'Yorumlarda en çok istenen buydu: {ev}. Hakkını veriyorum', '{ev} bitmeden bir kez daha, bu sefer daha yavaş'];
  // 🎬 her videonun çekim yeri / tarzı: [ikon, ad, açılış satırı]
  const FN_VID_SET = [['🪞', 'Ayna karşısında', 'Aynanın karşısındayım, hem önümü hem arkamı göreceksin'], ['🎥', 'POV', 'Kamera senin gözlerin; sana bakıyorum, sadece sana'],
    ['🛏️', 'Yatakta', 'Çarşafların arasındayım, kamera komodinde'], ['🛋️', 'Kanepede', 'Kanepeye yayıldım, bir bacağım kolçakta'], ['🚿', 'Banyoda', 'Banyodayım, ayna buğulanmaya başladı'],
    ['🍳', 'Mutfakta', 'Mutfak tezgâhına oturdum, kimse gelmez sanırım'], ['🕯️', 'Mum ışığında', 'Sadece bir mum yanıyor, tenim turuncu ışıkta'], ['📱', 'Selfie çekim', 'Telefonu elimde tutuyorum, kollarım titreyecek']];
  const FN_VID_IN = ['Merhaba aşkım, kamerayı kurdum', 'Kapıyı kilitledim, sadece ikimiz varız', 'Bugün sana {ev} göstereceğim', 'Işıkları kıstım, hazır mısın?',
    'Bu videoyu sadece sen izleyeceksin', 'Bütün gün bunu düşündüm, sonunda kayıttayım', 'Kayıt başladı mı? Başladı 😏', 'Kulaklığını tak, sesimi duy'];
  const FN_VID_SOFT = ['Şu an yavaşça soyunuyorum', 'Askımı omzumdan kaydırıyorum', 'Yatağa uzanıp sana bakıyorum', 'Dudaklarımı ısırıyorum', 'Ellerimi vücudumda gezdiriyorum', 'Külotumu yavaşça indiriyorum',
    'Sütyenimin kopçasını arkadan açıyorum', 'Saçlarımı topluyorum, boynumu gösteriyorum', 'Kameraya yaklaşıp fısıldıyorum'];
  const FN_VID_OUT = ['Bitti… ama ben daha doymadım', 'Yorumlara yaz, bir dahakine ne yapayım?', 'Kamerayı kapatmadan bir öpücük', 'Beni böyle görmek hoşuna gitti mi?',
    'Bir sonraki videoyu sen seç', 'Çarşafları değiştirmem lazım 😅', 'Şimdi duşa… belki onu da çekerim'];
  const FN_VID_BOOB = ['Şu an {} memelerimi okşuyorum', '{} memelerimin arasında dildomu okşuyorum', '{} göğüslerim ellerime sığmıyor, sıkıyorum'];
  const FN_VID_BUTT = ['Koca kalçamı kameraya doğru sallıyorum', 'Tangamı kalçamın arasından çekiyorum'];
  const FN_VID_COS = ['{} kostümünü yavaşça çıkarıyorum', '{} kostümümün altına elimi soktum'];
  const FN_VID_HW = ['Kocam bu videoyu izleyecek, ona selam ver'];
  // ➕ havuzları büyüt: aynı satırların her videoda tekrar etmemesi için
  FN_VID_IN.push('Selam, bugün biraz geç kaldım ama telafi edeceğim', 'Kamera açık, ışık tamam, bir tek sen eksiktin', 'Bu sabah uyanır uyanmaz seni düşündüm, işte sonuç',
    'Perdeleri çektim, telefonu sessize aldım', 'Bugünkü video biraz farklı olacak, sonuna kadar izle', 'Saçımı yeni yaptım, önce bir bak bakalım', 'Bir kadeh şarap içtim, cesaretim yerinde',
    'Mesajlarını okudum, bu video onlara cevap', 'Bu çekimi üç kere baştan aldım, en iyisi bu', 'Sessiz ol, ev arkadaşım yan odada', 'Bugün {ev} var, söz verdiğim gibi',
    'Gözlerini kapat, üçe kadar say, şimdi aç', 'Dün gece rüyamda sen vardın, bu video ona borçlu', 'Yeni iç çamaşırlarım geldi, ilk sen göreceksin');
  FN_VID_SOFT.push('Saçlarımı çözüp omuzlarıma dökülmesine izin veriyorum', 'Elbisemin fermuarını santim santim indiriyorum', 'Parmaklarımı boynumdan göğsüme doğru kaydırıyorum',
    'Çoraplarımı tek tek, acele etmeden sıyırıyorum', 'Gömleğimin düğmelerini aşağıdan yukarı açıyorum', 'Dizlerimin üstüne çöküp kameraya doğru emekliyorum', 'Dudak parlatıcımı sürüp dudaklarımı yavaşça birleştiriyorum',
    'Askılarımı iki omzumdan birden düşürüyorum', 'Sırtımı kameraya dönüp omzumun üstünden bakıyorum', 'Belimi kavisleyip yavaşça geriniyorum', 'Parmağımı dudaklarımın arasına alıp hafifçe ısırıyorum',
    'Uyluklarımı birbirine sürterek yatağın üstünde kıvrılıyorum', 'Ellerimi saçlarımın arasından geçirip başımı geriye atıyorum', 'Sabahlığım omzumdan kayıyor, tutmuyorum');
  FN_VID_OUT.push('Nefesim hâlâ düzelmedi, biraz böyle kalayım', 'Bu videoyu kaydet, sonra yine izlersin', 'Yarın yeni bir video var, kaçırma', 'Hâlâ titriyorum, inanabiliyor musun?',
    'Şimdi biraz uzanıp seni düşüneceğim', 'Beğendiysen bir kalp bırak, gerisini ben hallederim', 'Yorumlarda en sevdiğin anı yaz, onu tekrar çekerim', 'Saçım darmadağın, makyajım aktı; buna sen sebep oldun',
    'Kamerayı kapatıyorum ama sen beni kapatma', 'Bir dahakine daha uzun, söz', 'Gitme, bir saniye daha bak bana', 'Bu aramızda kalsın, tamam mı?', 'Şimdi uyuyabilirim, iyi geceler aşkım',
    'Gülümsememi gördün mü? Hepsi senin yüzünden');
  FN_VID_TALK.push('Gözlerini benden ayırma, tamam mı?', 'Bunu yaparken seni hayal ediyorum', 'Ne kadar istekli olduğumu görüyor musun?', 'Biraz daha yavaş mı, yoksa hızlı mı? Söyle',
    'Söz ver, bunu kimseye göstermeyeceksin', 'Sesim titriyor, farkında mısın?', 'Şu an yanımda olsan ne yapardın?', 'Benim için sayar mısın? Bir… iki…', 'Bunu yapmamı kaç kez istediğini biliyorum',
    'Kulağına fısıldıyorum: senin için ıslandım', 'Durmamı istersen söyle… ama söyleme', 'Ellerinin burada olduğunu hayal ediyorum', 'Adımı söyle, ben de seninkini söyleyeyim', 'İnlememi bastırmıyorum, hepsi senin');
  FN_VID_EV.push('{ev} için bugün hazırlandım, şimdi izle', '{ev}: bunu yaparken yüzüme bak', 'İlk kez {ev} çekiyorum, biraz heyecanlıyım', '{ev} sırasında sesimi kısmayacağım',
    '{ev} için ışığı ayarladım, her şey görünüyor', '{ev}, ama bu sefer kurallar benim', 'Yavaşlatıyorum: {ev} her saniyesiyle senin', '{ev} bitince bir sürprizim var');
  FN_VID_FANT.push('{ev} rolündeyim; sesimi bile değiştirdim, tanıyamazsın', 'Kostümün düğmelerini yavaşça açıyorum, ama {ev} hâlâ devam ediyor', 'Rol gereği sana efendim diyorum; {ev} böyle istiyor',
    '{ev} senaryosunda sıra senin repliğinde, bekliyorum', 'Karakterden çıkmadan kameraya göz kırpıyorum; {ev} bitmedi');
  FN_VID_SET.push(['🪟', 'Pencere önünde', 'Pencerenin önündeyim, perde yarı açık'], ['🛁', 'Küvette', 'Küvet doldu, köpükler omzuma kadar'], ['🌙', 'Gece lambası', 'Sadece gece lambası açık, gölgem duvarda'],
    ['🧺', 'Yerde', 'Halıya uzandım, kamera tavana yakın'], ['🪑', 'Sandalyede', 'Sandalyeyi kameranın karşısına çektim, ters oturdum'], ['☀️', 'Sabah ışığı', 'Güneş yeni doğdu, çarşaflar hâlâ sıcak']);
  Object.entries({
    '🖐️ Kendine dokunma': ['Parmaklarımı yavaşça içime itip orada bekletiyorum', 'Bacaklarımı daha çok açtım, kamera her şeyi görüyor', 'Ritmimi değiştiriyorum: yavaş, yavaş, sonra hızlı'],
    '🍆 Oyuncak': ['Vibratörü uyluklarımın arasına sıkıştırdım, ellerim serbest', 'Dildoyu yarıya kadar sokup çıkarıyorum, her seferinde biraz daha', 'Oyuncağın titreşimini meme uçlarımda deniyorum'],
    '🍒 Göğüs': ['Göğüslerimi avuçlarıma alıp yavaşça tartıyorum', 'Meme uçlarımın etrafında parmağımla daireler çiziyorum', 'Göğüslerimi kameranın camına bastırıyorum'],
    '🗜️ Sıkıştırma': ['Yastığı uyluklarımın arasında daha sıkı tutuyorum, kalçam oynuyor', 'Bacaklarımı çaprazlayıp sıkıyorum, nefesim kesiliyor', 'Uyluklarımın arasındaki sıcaklığı hissediyorum, bırakmıyorum'],
    '👖 Kıyafetle': ['Kotumun dikişi tam yerinde, kalçamı öne itiyorum', 'Eteğimin içinden külotumu kenara çekiyorum', 'Taytımın üstünden parmaklarımı bastırıyorum, ıslaklık geçti'],
    '🍑 Kalça': ['Kalçamı kameraya yaklaştırıp yavaşça daireler çiziyorum', 'İki şaplak daha; tenim kızardı', 'Kalçamı yağlayıp avuçlarımla sıkıyorum'],
    '👅 Oral': ['Dildonun ucunu dudaklarımla öpüyorum, sonra yavaşça içime alıyorum', 'Yanaklarım içe çöküyor, gözüm hâlâ sende', 'Ağzımdan çıkarıp dilimle ucunda daireler çiziyorum'],
    '💦 Bitiş': ['Bir dalga daha geliyor, durduramıyorum', 'Gözlerim kapandı, sadece nefesimi duyuyorsun', 'Kalçam yatağa düştü, her yerim karıncalanıyor'],
    '🚿 Islak': ['Duşun suyu ensemden kalçama akıyor', 'Islak tenimi cama bastırıyorum, iz kalıyor', 'Köpüklü ellerimi uyluklarımın arasında gezdiriyorum'],
    '🌳 Dışarıda': ['Bir köpek havlıyor, irkiliyorum ama devam', 'Bankta oturuyorum, eteğimin altında elim var', 'Güneş tenimi ısıtıyor, bikinim yerde'],
    '💼 Ofis': ['Toplantı odasının camına yaslandım, perdeler açık', 'Telefon çalıyor, açıyorum ama elim durmuyor', 'Masamdaki cetveli kalçamda deniyorum'],
    '💆 Masaj': ['Sıcak taşları karnıma diziyorum, ellerim aşağı iniyor', 'Yağlı parmaklarım göğüslerimin altında kayıyor', 'Masaj masasına yüzüstü uzandım, havlu kaydı'],
    '🔗 BDSM': ['Tasmamın ipini çekiyorum, başım geriye gidiyor', 'Kalçama kırbacı hafifçe vuruyorum, sayıyorum', 'Bileklerimdeki ipleri sıkıyorum, kurtulmaya çalışmıyorum'],
    '🥛 Süt': ['Süt damlaları karnıma iniyor, parmağımla takip ediyorum', 'İki memeyi birden sağıyorum, süt kameraya sıçradı', 'Sütlü parmağımı dudaklarıma sürüyorum'],
    '🤰 Hamile': ['Karnımın üstünden elimi bacaklarımın arasına kaydırıyorum', 'Bebeğim tekmeliyor, gülümsüyorum', 'Yastıklara gömüldüm, karnımı yavaşça okşuyorum'],
    '👯 Kalabalık': ['Arkadaşım kulağıma bir şey fısıldıyor, gülüyorum', 'Biri saçımı çekiyor, kim olduğunu görmüyorum', 'Kamera elden ele dolaşıyor, herkes bakıyor'],
    '🚽 Çiş': ['Bacaklarımı çaprazladım, dayanamıyorum', 'Külotumu indirip çömeliyorum, kamerayı aşağı tut', 'Sıcaklık bacaklarımdan süzülürken gözlerimi kapatıyorum'],
    '👩‍❤️‍👩 Lezbiyen': ['Arkadaşımın parmakları uyluğumda yukarı tırmanıyor', 'Göğüslerimiz birbirine değiyor, gülüşüyoruz', 'Kulağımı ısırıyor, inliyorum'],
    '🎓 Okul': ['Ders kitabımın arkasına saklanıp elimi eteğime soktum', 'Tahtaya yazdığım kelimeyi yarıda bırakıyorum', 'Okul gömleğimin altındaki sütyenimi çıkarıyorum'],
    '⛪ Kilise': ['Sıranın arkasında diz çöktüm, cübbemi kaldırıyorum', 'Mum alevi titriyor, ben de', 'Dua eder gibi ellerimi birleştiriyorum, sonra aşağı indiriyorum'],
    '🏋️ Spor': ['Pilates topuna oturup yavaşça zıplıyorum', 'Ter göğüslerimin arasından akıyor', 'Esneme hareketinde bacaklarımı iyice açıyorum'],
    '🍸 Gece': ['Dans pistinde kalçamı birine sürtüyorum', 'Rujumu bardağın kenarında bırakıyorum', 'Taksinin arka koltuğunda eteğimi yukarı çekiyorum'],
    '🦶 Ayak': ['Ayak parmaklarımı tek tek oynatıyorum', 'Tabanımı kameraya bastırıyorum', 'Ayak bileğimdeki halhalı yavaşça çıkarıyorum'],
    '🤠 Pozisyon': ['Dört ayak üstüne geçip kalçamı geriye itiyorum', 'Bacaklarımı başımın üstüne kaldırıyorum', 'Yan dönüp bir bacağımı omzuma kaldırıyorum'],
    '💋 Romantik': ['Kameraya yaklaşıp gözlerine bakıyorum, uzun uzun', 'Senin parfümünü boynuma sıktım', 'Yastığın üstüne bir öpücük bırakıyorum, senin yerin']
  }).forEach(([k, l]) => FN_VID[k] && FN_VID[k].push(...l));
  // 📝 uzun video satırları: henüz uzun satırı olmayan gruplar
  Object.entries({
    '🚽 Çiş': ['Küvetin kenarına çömeldim, kamerayı yere koydum; bacaklarımı yavaş yavaş aralıyorum, karnımı bastırıyorum, yüzüm kızarıyor ama gözüm kamerada', 'Taytımla duşakabinin içinde ayaktayım; bırakıyorum, sıcaklık kasığımdan dizlerime yayılıyor, kumaş koyulaşırken nefesimi bırakıyorum'],
    '👩‍❤️‍👩 Lezbiyen': ['Arkadaşım arkama uzandı, çenesi omzumda; elleri göğüslerimi avuçlarken ben kalçamı geriye ona bastırıyorum, ikimiz de kameraya bakıp gülümsüyoruz', 'Yüz yüze yatıyoruz, bacaklarımız makas gibi kenetli; kalçalarımız aynı ritimde sürtünüyor, onun inlemesi benimkine karışıyor'],
    '🎓 Okul': ['Öğretmen masasına uzandım, ekose eteğim belime kaydı; tebeşirli parmaklarımla gömleğimin düğmelerini açıyorum, kravatım göğüslerimin arasından kayıyor', 'Sıranın üstüne diz çöktüm, kalçam kameraya dönük; okul eteğimin altından külotumu yavaşça indiriyorum, koridordan bir kapı sesi geliyor'],
    '⛪ Kilise': ['Mum ışığında cübbemin düğmelerini tek tek açıyorum; altında sadece siyah çoraplarım var, haç kolyem çıplak göğüslerimin arasında soğuk soğuk sallanıyor', 'Günah çıkarma kabininde diz çöktüm, ızgaranın öbür yanına fısıldıyorum; bir elim cübbemin altında, itirafım her cümlede daha kirli'],
    '🏋️ Spor': ['Yoga matında köpek pozundayım, kalçam havada; taytımın dikişi terden koyulaşmış, kamerayı arkama koydum, her nefeste biraz daha geriniyorum', 'Bench sehpasına sırtüstü uzandım, bacaklarım iki yanda; spor sütyenimi yukarı sıyırıyorum, ter göğüslerimin arasından karnıma akıyor'],
    '🍸 Gece': ['Eve sarhoş döndüm, topuklularımı çıkarmadan yatağa düştüm; payetli elbisemin fermuarını açamıyorum, gülerek kameradan yardım istiyorum', 'Kulüp tuvaletinde lavaboya oturdum, bas sesi duvarlardan geçiyor; elbisemi yukarı çekip külotumu kenara itiyorum, biri kapıyı yokluyor'],
    '🦶 Ayak': ['Kanepede yüzüstüyüm, ayaklarım havada çapraz; tabanlarıma yavaşça losyon sürüyorum, parmaklarımı tek tek kıvırıp kameraya gösteriyorum', 'Naylon çoraplı ayaklarımı birleştirdim, arasına yağ döküyorum; tabanlarımı birbirine sürterken çorabın parlaklığı ışıkta kayıyor'],
    '🤠 Pozisyon': ['Kameranın üstüne ters döndüm, kalçamı yavaşça indirip kaldırıyorum; ellerim dizlerimde, omzumun üstünden bakıp ritmi hızlandırıyorum', 'Sırtüstü uzanıp ayak bileklerimi tuttum, bacaklarımı başımın iki yanına çektim; kamera tam karşımda, her şey açıkta, yerinde duramıyorum'],
    '💋 Romantik': ['Gül yapraklarının ortasına uzandım, saten sabahlığımın kuşağını yavaş yavaş çözüyorum; kameraya yaklaşıp fısıldıyorum: bu gece yalnız sen', 'Şöminenin ışığında battaniyeyi omzumdan kaydırıyorum; saçlarımı açıyorum, dudaklarımı kameranın camına değdirip uzun bir öpücük bırakıyorum']
  }).forEach(([k, l]) => FN_VID[k] && FN_VID[k].push(...l));
  // 🏠 video çekim yeri → foto mekanı (Stories.PHOTO_TXT dekoru videonun açılışına girer)
  const FN_SET_PL = { '🪞': 'boyayna', '🛏️': 'yatak', '🛋️': 'salon', '🚿': 'dus', '🍳': 'tezgah', '🕯️': 'somine', '🪟': 'pencere', '🛁': 'kuvet', '🌙': 'yatak', '🧺': 'somine', '🪑': 'masa', '☀️': 'yatak' };
  const fnMm = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  // 🎬 bir videonun satırları: [{ t: saniye, line, src }]; karaktere ve videoya sabit
  // akış: giriş → çekim yeri → yumuşak → olay satırları ile beden satırları sırayla → bitiş → kapanış; uzun videoda daha çok satır
  function fnVidScript(c, x) {
    const ev = x.ev, min = x.min, k = 'vs' + ev.id, out = [];
    const picks = (lines, src, n, key) => cmPicks(c, k + key, lines, n).map(line => ({ line, src }));
    const add = (...a) => out.push(...picks(...a));
    const g = FN_DO.find(([re]) => re.test(fnHay(ev)));
    add(FN_VID_IN.map(s => s.replace('{ev}', ev.title)), '🎬 Giriş', 1, 'in');
    if (x.set) out.push({ line: x.set[2], src: `${x.set[0]} ${x.set[1]}` });
    const vpl = PT().places.find(p => p.id === FN_SET_PL[(x.set || [])[0]]);
    if (vpl) out.push({ line: vpl.d[cmNum(c, k + 'pd', vpl.d.length)], src: `🏠 Mekan ← ${vpl.n}` });
    add(FN_VID_SOFT, '🌸 Yumuşak', g ? 2 : 3, 'so');
    const b = +bmTr(c, 'Boob Size'), u = bmTr(c, 'Butt Size'), w = fnWeek(c), ex = fnBodyLines(c, true);
    if (b >= 85) FN_VID_BOOB.forEach(s => ex.push({ line: s.replace('{}', b + (FN_CUP[b] || 'C')), src: `🍒 Göğüs bedeni ${b}` }));
    if (['L', 'XL', 'M/L'].includes(u)) FN_VID_BUTT.forEach(line => ex.push({ line, src: `🍑 Kalça bedeni ${u}` }));
    if (w) FN_VID_COS.forEach(s => ex.push({ line: s.replace('{}', `${w.emoji} ${w.name}`), src: '📢 Haftanın kostümü' }));
    if ((c.fields || {}).hotwife) FN_VID_HW.forEach(line => ex.push({ line, src: '💍 Hotwife' }));
    const body = cmPicks(c, k + 'ex', ex.map((_, i) => i), 4 + (min >= 16 ? 1 : 0)).map(i => ex[i]);
    const evl = a => a.map(s => s.replace('{ev}', ev.title)), nMain = 4 + Math.floor(min / 6);
    const main = g ? picks(FN_VID[g[1]], `${g[1]} ← ${ev.title}`, nMain, 'g') : picks(evl(FN_VID_EV), `🎞️ Olay ← ${ev.title}`, nMain, 'ge');
    // 🎭 fantezi videosunda rol satırları olay satırlarının arasına girer
    if (isFant(ev)) picks(evl(FN_VID_FANT), `🎭 Fantezi ← ${ev.title}`, 2, 'fa').forEach((y, i) => main.splice(i * 2 + 1, 0, y));
    picks(FN_VID_TALK, '🗣️ Ses', 2 + (min >= 14 ? 1 : 0), 'tk').forEach((y, i) => main.splice(Math.min(main.length, i * 3 + 2), 0, y));
    out.push(...fnMix(body, main));
    if (!g || g[1] !== '💦 Bitiş') add(FN_VID['💦 Bitiş'], '💦 Bitiş', 1 + (min >= 20 ? 1 : 0), 'fi');
    add(FN_VID_OUT, '🎬 Kapanış', 1, 'out');
    const tot = min * 60, n = out.length;
    return out.map((x, i) => ({ ...x, t: i ? Math.min(tot - 5, Math.round(tot * i / n) + cmNum(c, k + 't' + i, 20)) : 0 }));
  }
  // ▶ oynatıcı: fotoğraflar döner, altyazı ~3 sn'de bir sonraki satıra geçer; dokununca durur
  /* ▶ oynatıcı: fotoğraf yerine canlı figür animasyonu (karakterin kıyafeti, videoya sabit mekan sahnesi); her altyazı satırında poz değişir (yumuşak geçiş),
   * kamera boy ↔ bel üstü arasında yavaşça yaklaşır; duraklayınca animasyon da durur. Altyazı ~3 sn'de bir sonraki satıra geçer */
  const FN_VPOSE = ['dance', 'hair', 'hip', 'kiss', 'shy', 'selfie', 'smile', 'wave', 'dance', 'cross', 'chin', 'sit', 'twirl', 'blow', 'over', 'lean', 'heart', 'laugh', 'stretch', 'head', 'pinup', 'arch', 'tease', 'legup', 'bendkiss', 'three', 'threehair', 'back', 'backarch', 'sidearch', 'sidestand'];
  const fnVScn = (c, x) => ['bedroom', 'bathroom', 'hotel', 'home', 'studio', 'club', 'spa'][cmNum(c, 'vsc' + x.k, 7)];
  // 🎞️ video önizlemesi: listede küçük canlı kare (oynatıcıdaki sahne + pozlar, 2.4 sn'de bir poz), ekran dışındayken çizmez, ~15 fps
  const fnVthHtml = x => `<span class="fn-vthw"><canvas class="fn-vth" data-fnvth="${esc(x.k)}"></canvas><i>▶ ${x.min}:00</i></span>`;
  function fnVidAnim(cvs, c, x) {
    const F = Stories.Fig; if (!F || !cvs || !c || !x) return;
    const Lk = F.look(c), vscn = fnVScn(c, x), night = /^(club|hotel|bedroom)$/.test(vscn), o = cmNum(c, 'vpo' + x.k, FN_VPOSE.length);
    const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    let bg = null, bw = 0, bh = 0, t0 = performance.now(), lastD = -1e9, pi = 0, pose = FN_VPOSE[o], from = null, fromAt = 0;
    const frame = now => {
      if (!cvs.isConnected) return;
      if (!still) requestAnimationFrame(frame);
      if (now - lastD < 66) return;
      const r = cvs.getBoundingClientRect();
      if (r.bottom < 0 || r.top > (window.innerHeight || 800) || !r.width) return;
      lastD = now;
      const t = (now - t0) / 1000, n = Math.floor(t / 2.4);
      if (n !== pi) { pi = n; from = pose; fromAt = t; pose = FN_VPOSE[(o + n) % FN_VPOSE.length]; }
      const dpr = Math.min(2, window.devicePixelRatio || 1), W = Math.round(r.width * dpr), H = Math.round(r.height * dpr);
      if (W !== bw || H !== bh) { cvs.width = bw = W; cvs.height = bh = H; bg = F.backdrop(vscn, W, H, night); }
      const g = cvs.getContext('2d'), z = .55;
      g.drawImage(bg, 0, 0);
      F.draw(g, W / 2, H * (.97 + z * .9), H * (.9 + z * .95), { pose, from: from && { pose: from, k: (t - fromAt) / .6 }, t, look: Lk });
    };
    requestAnimationFrame(frame);
  }
  function fnPlay(c, x) {
    const sc = fnVidScript(c, x), tot = x.min * 60, F = Stories.Fig;
    const el = document.createElement('div');
    el.className = 'fn-vp';
    el.innerHTML = `${FN_CSS}<div class="fn-vpt"><b>🎥 ${esc(x.name)}</b><button type="button" class="fn-vpx" aria-label="Kapat">✕</button></div>
      <div class="fn-vpm">${F ? '<canvas class="fn-vcv" style="position:absolute;inset:0;width:100%;height:100%"></canvas>' : ''}<span class="fn-vprec">● REC</span><p class="fn-vpc"></p></div><div class="fn-vpb" title="Atla"><i></i></div>
      <div class="fn-vpk"><button type="button" data-vk="-1" aria-label="Geri sar">⏪</button><button type="button" data-vk="0" aria-label="Oynat / Duraklat">⏸</button><button type="button" data-vk="1" aria-label="İleri sar">⏩</button></div><small class="fn-vpn"></small>`;
    document.body.appendChild(el);
    const cvs = el.querySelector('.fn-vcv'), cap = el.querySelector('.fn-vpc'), bar = el.querySelector('.fn-vpb i'), num = el.querySelector('.fn-vpn'), pp = el.querySelector('[data-vk="0"]');
    let i = -1, on = true, done = false, tm;
    // 🎞️ animasyon durumu: poz (önceki pozdan geçiş), kamera yakınlığı z (0 boy · 1 bel üstü), video zamanı vt
    const Lk = F && F.look(c), vscn = fnVScn(c, x), night = /^(club|hotel|bedroom)$/.test(vscn);
    /* ⚡ akıcılık: kutu boyu ResizeObserver'dan (her karede ölçüm yok), alpha'sız bağlam, çizim süresine göre çözünürlük (q: yavaşsa düşer, hızlıysa çıkar),
     * duraklatılmış + kamera / geçiş durmuşsa çizmez; poz geçişi 0.8 sn, kamera hafif salınır */
    let pose = 'smile', from = null, fromAt = 0, vt = 0, z = 0, zT = 0, last = performance.now(), bg = null, bw = 0, bh = 0;
    let cw = 0, ch = 0, q = 1, ms = 0, qAt = 0, still = false;
    const DPR = Math.min(2, window.devicePixelRatio || 1), g = cvs && cvs.getContext('2d', { alpha: false });
    const fit = () => { const r = cvs.getBoundingClientRect(); cw = r.width; ch = r.height; still = false; };
    if (cvs) { fit(); if (window.ResizeObserver) new ResizeObserver(fit).observe(cvs); else window.addEventListener('resize', fit); }
    const frame = now => {
      if (!el.isConnected || !cvs) return;
      requestAnimationFrame(frame);
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      const run = on && !done, tk = from ? (vt - fromAt) / .8 : 1;
      if (run) vt += dt;
      z += (zT - z) * Math.min(1, dt * 1.6);
      if (!run && tk >= 1 && Math.abs(zT - z) < .002 && still) return;
      const W = Math.max(1, Math.round(cw * DPR * q)), H = Math.max(1, Math.round(ch * DPR * q));
      if (W !== bw || H !== bh) { cvs.width = bw = W; cvs.height = bh = H; bg = F.backdrop(vscn, W, H, night); }
      const t0 = performance.now(), s = H * (.9 + z * .95), fy = H * (.97 + z * .9), sw = Math.sin(vt * .35) * W * .012;
      g.drawImage(bg, 0, 0);
      F.draw(g, W / 2 + sw, fy, s, { pose, from: from && tk < 1 ? { pose: from, k: tk } : null, t: vt, look: Lk });
      still = !run;
      ms = ms ? ms * .9 + (performance.now() - t0) * .1 : performance.now() - t0;
      if (now - qAt > 1500) { const nq = ms > 14 ? Math.max(.55, q - .15) : ms < 6 ? Math.min(1, q + .15) : q; if (nq !== q) { q = nq; qAt = now; } }
    };
    if (cvs && F) requestAnimationFrame(frame);
    const show = n => {
      i = Math.max(0, Math.min(n, sc.length - 1)); done = false;
      const s = sc[i];
      const np = FN_VPOSE[(i + cmNum(c, 'vpo' + x.k, FN_VPOSE.length)) % FN_VPOSE.length];
      if (np !== pose) { from = pose; fromAt = vt; pose = np; }
      zT = i % 3 === 2 && np !== 'sit' ? 1 : 0;
      cap.innerHTML = `<small>${fnMm(s.t)}</small>${esc(s.line)}`;
      cap.classList.remove('in'); void cap.offsetWidth; cap.classList.add('in');
      bar.style.width = (s.t / tot * 100) + '%';
      num.textContent = `${fnMm(s.t)} / ${fnMm(tot)}`;
    };
    const end = () => { done = true; clearInterval(tm); bar.style.width = '100%'; num.textContent = `${fnMm(tot)} / ${fnMm(tot)} · 🔚`; pp.textContent = '🔁'; };
    const step = () => { if (!on) return; if (i + 1 >= sc.length) end(); else show(i + 1); };
    const run = () => { clearInterval(tm); tm = setInterval(step, 3200); };
    const play = v => { on = v; el.classList.toggle('paused', !on); pp.textContent = on ? '⏸' : '▶'; };
    const seek = n => { show(n); play(true); run(); };
    const toggle = () => done ? seek(0) : play(!on);
    const key = e => {
      if (e.key === 'ArrowLeft') seek(i - 1); else if (e.key === 'ArrowRight') (i + 1 >= sc.length ? end() : seek(i + 1));
      else if (e.key === ' ') toggle(); else if (e.key === 'Escape') close(); else return;
      e.preventDefault();
    };
    const close = () => { clearInterval(tm); el.remove(); window.removeEventListener('hashchange', close); document.removeEventListener('keydown', key); };
    el.querySelector('.fn-vpx').onclick = close;
    el.querySelector('.fn-vpm').onclick = toggle;
    el.querySelectorAll('[data-vk]').forEach(b => b.onclick = () => {
      const d = +b.dataset.vk;
      if (!d) toggle(); else if (d > 0 && i + 1 >= sc.length) end(); else seek(i + d);
    });
    el.querySelector('.fn-vpb').onclick = e => {
      const r = e.currentTarget.getBoundingClientRect(), t = (e.clientX - r.left) / r.width * tot;
      let n = 0;
      sc.forEach((s, j) => { if (s.t <= t) n = j; });
      seek(n);
    };
    window.addEventListener('hashchange', close);
    document.addEventListener('keydown', key);
    show(0); run();
  }
  const FN_CSS = '<style>.fn-do{margin:6px 2px 2px;font-size:.92em;font-style:italic;opacity:.9}.fn-do.lk{filter:blur(.2px);opacity:.7}'
    + '.fn-scn{margin:6px 2px 4px;padding:10px 12px;border-radius:12px;border-left:3px solid #ff4081;background:rgba(255,64,129,.08)}.fn-scn small{display:block;opacity:.75;margin-bottom:2px}.fn-scn b{display:block;margin-bottom:4px}.fn-scn p{margin:0;font-size:.92em;line-height:1.45}'
    + '.fn-tx{margin:8px 2px 6px;padding:12px 14px;border-radius:14px;background:linear-gradient(135deg,rgba(255,64,129,.12),rgba(124,77,255,.12));font-size:1.02em;line-height:1.5}.fn-tx.lk{filter:blur(.3px);opacity:.75}.fn-tx small{opacity:.7}'
    + '.fn-vp{position:fixed;inset:0;z-index:999;display:flex;flex-direction:column;background:#000;color:#fff}.fn-vpt{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px}'
    + '.fn-vpx{flex:none;width:34px;height:34px;border:0;border-radius:50%;background:rgba(255,255,255,.15);color:#fff;font-size:16px;cursor:pointer}.fn-vpm{position:relative;flex:1;min-height:0;overflow:hidden;cursor:pointer}'
    + '.fn-vpm img{width:100%;height:100%;object-fit:contain}.fn-vprec{position:absolute;top:10px;left:12px;color:#ff3b3b;font-weight:800;font-size:12px;animation:fnbl 1s steps(2) infinite}.fn-vp.paused .fn-vprec{animation:none}.fn-vp.paused .fn-vprec::after{content:" ⏸"}'
    + '.fn-vpc{position:absolute;left:14px;right:14px;bottom:24%;margin:0;padding:10px 14px;border-radius:12px;background:rgba(0,0,0,.65);font-size:1.05em;line-height:1.4;text-align:center}.fn-vpc:empty{display:none}.fn-vpc small{margin-right:8px;color:#3fc8ff;font-weight:800}.fn-vpc.in{animation:fnin .35s ease-out}'
    + '.fn-vpb{height:6px;background:rgba(255,255,255,.2);cursor:pointer}.fn-vpk{display:flex;justify-content:center;gap:18px;padding:10px 0 0}'
    + '.fn-vpk button{width:46px;height:46px;border:0;border-radius:50%;background:rgba(255,255,255,.15);color:#fff;font-size:20px;cursor:pointer}.fn-vpk button:active{background:rgba(255,255,255,.3)}'
    + '.fn-vpb i{display:block;width:0;height:100%;background:#00aff0;transition:width .4s}.fn-vpn{padding:8px 14px 16px;opacity:.7}'
    + '@keyframes fnbl{50%{opacity:0}}@keyframes fnin{from{opacity:0;transform:translateY(6px)}}.fn-vl{margin:6px 0 0;padding-left:0;list-style:none}.fn-vl li{padding:3px 0}.fn-vl li small{display:block;opacity:.7}'
    + '.fn-vthw{position:relative;flex:none;width:64px;height:64px;border-radius:12px;overflow:hidden;background:#123}.fn-vth{display:block;width:100%;height:100%;cursor:pointer}.fn-item:not(.own) .fn-vth{filter:blur(3px) brightness(.85)}'
    + '.fn-vthw i{position:absolute;right:3px;bottom:3px;font-style:normal;font-size:10px;line-height:1;background:rgba(0,0,0,.6);color:#fff;border-radius:99px;padding:2px 5px;pointer-events:none}.fn-svic .fn-vthw{width:100%;height:100%;border-radius:0}</style>';
  // kostümü giydirip sohbete gider
  function fnWear(c, x, text) {
    c = cmAdopt(c, 'fn');
    c.wardrobe = [...new Set([...(c.wardrobe || []), ...Object.values(x.parts)])];
    c.outfit = { ust: '', alt: '', elbise: '', sutyen: '', tanga: '', corap: '', ...x.parts };
    cmChat(c, 'CarmenFans', text);
  }
  const fnSaveChar = c => { if (byId(c.id)) save(); else cmSaveAds(); };
  /* 🧪 CarmenFans foto deneyi (#/fansfoto): bir üretici seç; her gönderinin fotoğrafı, açıklaması, 📸 "ne yapıyorum" satırı ve o satırın
   * nereden geldiği (sevdiği olay türü, beden, kostüm, hotwife, yumuşak, 🔁 tekrar). Sayfayı değiştirmez; seçim bu oturumda (ui.fnLab) */
  function renderFansLab() {
    const all = cmAll(), lab = ui.fnLab || (ui.fnLab = { id: '' });
    const c = all.find(x => x.id === lab.id) || all[0];
    const head = `${FN_CSS}<div class="page-pad narrow monia">${pageHero('fansfoto', '📸', 'CarmenFans foto deneyi', [`${all.length} üretici`, `${FN_DO.length} olay türü`], '', { back: '#/deneyler' })}${labNav('fansfoto')}`;
    if (!c) { view.innerHTML = head + '<div class="about card">Henüz Carmen.com ilanı yok.</div></div>'; return; }
    const pool = fnDoPool(c), posts = fnPosts(c), likes = feelEvents(c.likes || []), w = fnWeek(c);
    const pics = [...new Set(posts.filter(p => p.u).map(p => p.u))];
    const srcOf = l => (pool.find(x => x.line === l) || {}).src || (FN_DO_SOFT.includes(l) ? '🌸 Yumuşak satır' : FN_DO_MORE.includes(l) ? '🔁 Aynı karenin başka anı' : '🔁 Baştan tekrar');
    const groups = {};
    pool.forEach(x => {
      const [g, ev] = x.src.split(' ← '), o = groups[g] = groups[g] || { from: new Set(), lines: [] };
      o.lines.push(x.line);
      if (ev) o.from.add(ev);
    });
    const off = FN_DO.filter(g => !groups[g[1]]).map(g => g[1]);
    const vids = fnItems(c).filter(x => x.ev);
    view.innerHTML = head + `
      <div class="about card">CarmenFans'ta her gönderinin altında "📸 ne yapıyorum" satırı var. Fotoğraf az olduğu için aynı kare farklı anlarla tekrar kullanılır (🔁), her 4. gönderi bir yazıdır (📝). Satırlar sevdiği olaylardan, bedeninden, haftanın kostümünden gelir. Burada hangisinin nereden geldiğini görürsün.</div>
      <div class="about card">🎥 💎 Özel içerikteki videolar izlenirken zamana bağlı altyazı akar: "0:42 Şu an memelerimi okşuyorum"… Satırlar videonun olayından, bedeninden, haftanın kostümünden gelir.</div>
      <div class="about card">🧬 Gönderilerin yarısında ve her videoda 3–4 satır bedenini anlatır: saç, göz, ten, boy, vücut, göğüs, kalça, çil / dövme / piercing. Değerler profil kartıyla aynıdır.</div>
      <div class="card"><div class="sec-title" style="margin-top:0">👤 Üretici</div>
        <div class="field"><select id="flSel">${all.map(x => `<option value="${esc(x.id)}"${x === c ? ' selected' : ''}>${cmVip(x) ? '👑 ' : ''}${esc(x.name)}, ${esc(x.age)}</option>`).join('')}</select></div>
        <div class="lab-chips" style="margin-top:8px"><button type="button" class="lab-chip" id="flRnd">🎲 Başka bir kız</button><a class="lab-chip" href="#/fans/${esc(c.id)}">🫦 Sayfasını aç</a></div>
        <div class="lab-chips" style="margin-top:8px"><span class="lab-chip">❤️ ${likes.length} sevdiği olay</span><span class="lab-chip">🍒 ${esc(bmTr(c, 'Boob Size') || '–')}</span><span class="lab-chip">🍑 ${esc(bmTr(c, 'Butt Size') || '–')}</span>
          ${w ? `<span class="lab-chip">📢 ${esc(w.emoji)} ${esc(w.name)}</span>` : ''}${(c.fields || {}).hotwife ? '<span class="lab-chip">💍 Hotwife</span>' : ''}<span class="lab-chip">🧬 ${pool.filter(x => x.body).length} beden satırı</span>
          <span class="lab-chip">📷 ${pics.length} fotoğraf → ${posts.filter(p => p.u).length} fotoğraflı gönderi (🔁 ${posts.filter(p => p.again).length})</span><span class="lab-chip">📝 ${posts.filter(p => p.txt).length} yazı</span></div></div>
      <div class="card"><div class="sec-title" style="margin-top:0">📷 Gönderiler <small>· ${posts.length}</small></div>
        ${posts.map((p, i) => `<div class="me-hist" style="align-items:flex-start;gap:10px">${p.u ? `<img src="${esc(p.u)}" alt="" style="width:56px;height:56px;object-fit:cover;border-radius:10px;flex:none" loading="lazy">` : '<span style="width:56px;height:56px;display:grid;place-items:center;font-size:26px;flex:none">📝</span>'}
          <span><b>${i + 1}. ${p.day ? `📅 ${fnAgo(p.ago)} · ` : ''}${p.free ? '🆓 ' : ''}${p.again ? '🔁 ' : ''}${esc(p.txt || p.cap)}</b>${p.act ? `<small>📸 ${esc(p.act)}</small><small style="opacity:.7">↳ ${esc(srcOf(p.act))}</small>` : ''}${p.scn ? `<small>🖼️ ${esc(p.scn.t)} · ${p.scn.lv}🔥 · ${esc(p.scn.key)}</small>` : ''}</span></div>`).join('')}</div>
      <div class="card"><div class="sec-title" style="margin-top:0">🎥 Video altyazıları <small>· ${vids.length}</small></div>
        ${vids.map(x => `<details><summary style="cursor:pointer"><b>${esc(x.name)}</b> <small>· ${esc(x.sub)}</small></summary>
          <button type="button" class="lab-chip" data-flv="${esc(x.k)}" style="margin-top:6px">▶ Oynat</button>
          <ul class="fn-vl">${fnVidScript(c, x).map(s => `<li><b>${fnMm(s.t)}</b> ${esc(s.line)}<small>↳ ${esc(s.src)}</small></li>`).join('')}</ul></details>`).join('') || '<small class="lab-hint">Sevdiği olay yok; video da yok.</small>'}</div>
      <div class="card"><div class="sec-title" style="margin-top:0">🧩 Satır havuzu <small>· ${pool.length} satır</small></div>
        ${Object.entries(groups).map(([g, x]) => `<details><summary style="cursor:pointer"><b>${esc(g)}</b> <small>· ${x.lines.length} satır${x.from.size ? ` · ${esc([...x.from].slice(0, 4).join(', '))}${x.from.size > 4 ? '…' : ''}` : ''}</small></summary><ul>${x.lines.map(l => `<li>${esc(l)}</li>`).join('')}</ul></details>`).join('') || '<small class="lab-hint">Sevdiği olaylardan satır gelmiyor; sadece yumuşak satırlar kullanılır.</small>'}
        <details><summary style="cursor:pointer"><b>🌸 Yumuşak (ilk gönderi)</b> <small>· ${FN_DO_SOFT.length}</small></summary><ul>${FN_DO_SOFT.map(l => `<li>${esc(l)}</li>`).join('')}</ul></details>
        <details><summary style="cursor:pointer"><b>🔁 Aynı karenin başka anı</b> <small>· ${FN_DO_MORE.length}</small></summary><ul>${FN_DO_MORE.map(l => `<li>${esc(l)}</li>`).join('')}</ul></details>
        ${off.length ? `<p class="about">💤 Tetiklenmeyen türler: bu kız bu türlerden bir olayı ❤️ sevmiyor, satırları gönderilerine gelmez. Bir olayını severse gelir.</p>
        ${FN_DO.filter(g => off.includes(g[1])).map(g => `<details style="opacity:.75"><summary style="cursor:pointer">💤 <b>${esc(g[1])}</b> <small>· ${g[2].length} satır · 🎥 ${(FN_VID[g[1]] || []).length} video satırı · tetiklenmedi</small></summary>
          <ul>${g[2].map(l => `<li>${esc(l)}</li>`).join('')}</ul>${(FN_VID[g[1]] || []).length ? `<ul class="fn-vl">${FN_VID[g[1]].map(l => `<li>🎥 ${esc(l)}</li>`).join('')}</ul>` : ''}</details>`).join('')}` : ''}</div></div>`;
    $('#flSel').onchange = e => { lab.id = e.target.value; renderFansLab(); };
    $('#flRnd').onclick = () => { lab.id = pick(all.length > 1 ? all.filter(x => x !== c) : all).id; renderFansLab(); };
    view.querySelectorAll('[data-flv]').forEach(b => b.onclick = () => fnPlay(c, vids.find(x => x.k === b.dataset.flv)));
  }
  /* 🧪 Foto Deneyleri (#/fotodeney): sohbetteki metin fotoğraflar. Karakter seç → seviyesi (değerleri + kişiliği), tür / seviye / mekan seçip 📸 çek,
   * 💬 bir mesaj yaz → istek mi, sürpriz mi, övgü mü; altta bütün türler, kareler, mekanlar ve mesajları. Karakter değişmez (ui.phLab) */
  function renderPhotoLab() {
    const P = PT(), lab = ui.phLab || (ui.phLab = { id: '', k: '', lv: 0, pl: '', why: 'ask', out: [], msg: '' });
    const all = [...chars().map(x => ['c:' + x.id, x]), ...cmAll().slice(0, 40).map(x => ['a:' + x.id, x])];
    const cur = all.find(x => x[0] === lab.id) || all[0], c = cur && cur[1];
    const nShots = Object.values(P.shots).reduce((a, x) => a + x.length, 0);
    const head = `<div class="page-pad narrow monia">${pageHero('fotodeney', '📸', 'Foto Deneyleri', [`${Object.keys(P.kinds).length} tür`, `${nShots} çizimli kare`, `${P.places.length} foto mekanı`], '', { back: '#/deneyler' })}${labNav('fotodeney')}`;
    if (!c) { view.innerHTML = head + '<div class="about card">Henüz karakter yok.</div></div>'; return; }
    if (!document.getElementById('tphCss')) document.head.insertAdjacentHTML('beforeend', `<style id="tphCss">${PH_CSS}</style>`);
    const L = phLevel(c), lv = lab.lv || L.lv, tk = phTokens(c), det = lab.msg ? phDetect(lab.msg) : null;
    const chip = (on, attr, label) => `<button type="button" class="lab-chip${on ? ' on' : ''}" ${attr}>${label}</button>`;
    view.innerHTML = head + `
      <div class="about card">Sohbette karakter çizilmiş bir fotoğraf atar: kendi görünüşüyle (saç, ten, göğüs, kalça, boy), türe göre poz ve kadraj, mekana göre sahne. Altında mekan, 🔥 seviye ve başlık ("Kırmızı jartiyerli fotom"); köşedeki ⓘ anlatımı açar (dekor, poz, beden, çil / dövme / piercing). "Bana meme fotosu atar mısın?" yazınca, "senden bir sürpriz bekliyorum" deyince, iltifat edince (%35) ya da 🔥 Şehvet / Uyarılma 60+ iken kendiliğinden (%10) atar.</div>
      <div class="about card">🔥 Seviye: 1 giyinik / iç çamaşırı, 2 açık, 3 çıplak. Puan = Samimiyet + Şehvet + Uyarılma/2 + Aşk/2; 😈 cesur kişilik +30, 🙈 utangaç −25, 💍 hotwife +20, sevişirken +60. 55+ → 2, 120+ → 3. İstediğin tür seviyesinden açıksa daha hafif bir kare atar ("Henüz o kadar değil…"). 🖼️ Çizimde açık seviyeler iç çamaşırı, bikini ya da bornozla örtülü; ayrıntı ⓘ anlatımında.</div>
      <div class="card"><div class="sec-title" style="margin-top:0">👤 Karakter</div>
        <div class="field"><select id="plSel">${all.map(([k, x]) => `<option value="${esc(k)}"${x === c ? ' selected' : ''}>${k[0] === 'a' ? '🫦 ' : '💬 '}${esc(x.name)}${x.age ? ', ' + esc(x.age) : ''}</option>`).join('')}</select></div>
        <div class="lab-chips" style="margin-top:8px"><span class="lab-chip">🎭 ${esc(PH_GRP[L.g])}</span><span class="lab-chip">🫂 ${L.v.sam}</span><span class="lab-chip">🔥 Şehvet ${L.v.seh}</span><span class="lab-chip">⚡ Uyarılma ${L.v.uya}</span><span class="lab-chip">❤️ ${L.v.ask}</span><span class="lab-chip">🧮 ${L.s} puan → ${'🔥'.repeat(L.lv)}</span></div>
        <div class="lab-chips" style="margin-top:6px">${Object.entries({ 'göğüs': '🍒', 'kalça': '🍑', 'saç': '💇‍♀️', ten: '🧴', 'göz': '👁️', boy: '📏', 'vücut': '✨' }).filter(([k]) => tk[k]).map(([k, i]) => `<span class="lab-chip">${i} ${esc(tk[k])}</span>`).join('')}</div></div>
      <div class="card"><div class="sec-title" style="margin-top:0">📸 Çek</div>
        <div class="lab-chips">${chip(!lab.k, 'data-plk=""', '🎲 Kendisi seçsin')}${Object.entries(P.kinds).map(([k, x]) => chip(lab.k === k, `data-plk="${k}"`, `${x.ic} ${esc(x.n)}`)).join('')}</div>
        <div class="lab-chips" style="margin-top:6px">${chip(!lab.lv, 'data-pll="0"', `🧮 Değerlerine göre (${L.lv})`)}${[1, 2, 3].map(n => chip(lab.lv === n, `data-pll="${n}"`, '🔥'.repeat(n))).join('')}</div>
        <div class="lab-chips" style="margin-top:6px">${Object.entries(PH_WHY).map(([k, v]) => chip(lab.why === k, `data-plw="${k}"`, v)).join('')}</div>
        <div class="field" style="margin-top:8px"><select id="plPl"><option value="">🎲 Mekan rastgele</option>${P.places.map(p => `<option value="${p.id}"${lab.pl === p.id ? ' selected' : ''}>${p.ic} ${esc(p.n)}</option>`).join('')}</select></div>
        <div class="row-btns" style="margin-top:8px"><button type="button" class="btn primary sm" id="plGo">📸 Çek</button><button type="button" class="btn ghost sm" id="plClr">🧹 Temizle</button></div>
        <div style="display:grid;gap:10px;margin-top:10px">${lab.out.map(o => `<div class="me-hist" style="display:block"><small>${esc(PH_WHY[o.why] || '')} · 💬 ${esc(o.lead)}</small><div class="bubble" style="margin-top:6px;display:inline-block">${phCard(o.tph, '', c)}</div><small style="display:block;opacity:.7">↳ ${esc(o.tph.key)} · ${'🔥'.repeat(o.tph.lv)} · ${figTphInfo(o.tph)}</small></div>`).join('')}</div></div>
      <div class="card"><div class="sec-title" style="margin-top:0">💬 Mesaj dene</div>
        <div class="field"><input id="plMsg" type="text" placeholder="Bana meme fotosu atar mısın?" value="${esc(lab.msg)}"></div>
        <div class="lab-chips" style="margin-top:6px">${['Bana meme fotosu atar mısın?', 'Senden bir sürpriz bekliyorum', 'Aynada sütyenli bir foto at', 'Çıplak fotoğrafını görmek istiyorum', 'Kalçanın fotosunu gönder', 'Çok güzelsin'].map(s => `<button type="button" class="lab-chip" data-plm="${esc(s)}">${esc(s)}</button>`).join('')}</div>
        ${lab.msg ? `<p class="about" style="margin-top:8px">${det ? `${esc(PH_WHY[det.why])}${det.kinds.length ? ` · tür: ${det.kinds.map(k => `${P.kinds[k].ic} ${esc(P.kinds[k].n)}`).join(', ')}` : ' · tür yok (kendisi seçer)'}${det.why === 'praise' ? ' · %35 şansla cevabından sonra' : ''}` : '🤷 Foto isteği değil; 🔥 Şehvet / Uyarılma 60+ ise %10 kendiliğinden'}</p>` : ''}</div>
      <div class="card"><div class="sec-title" style="margin-top:0">🧩 Türler ve kareler <small>· ${nShots}</small></div>
        ${Object.entries(P.kinds).map(([k, x]) => `<details><summary style="cursor:pointer"><b>${x.ic} ${esc(x.n)}</b> <small>· ${(P.shots[k] || []).length} kare${x.req ? ` · 📍 ${x.req === 'ayna' ? 'aynalı mekan' : 'ıslak mekan'}` : ''} · 🔎 ${esc(x.re.split('|').slice(0, 5).join(', '))}…</small></summary>
          <ul>${(P.shots[k] || []).map((s, i) => `<li>${'🔥'.repeat(s.lv)} <b>${esc(phFill(s.t, tk))}</b> · ${esc(phFill(s.d, tk))} <button type="button" class="lab-chip" data-pls="${k}:${i}">🖼️ Çiz</button></li>`).join('')}</ul></details>`).join('')}</div>
      <div class="card"><div class="sec-title" style="margin-top:0">🏠 Mekanlar <small>· ${P.places.length}</small></div>
        ${P.places.map(p => `<details><summary style="cursor:pointer"><b>${p.ic} ${esc(p.n)}</b> <small>· ${esc(p.at)}${(p.tags || []).length ? ' · ' + p.tags.map(t => ({ ayna: '🪞', su: '💧', dis: '👀' })[t]).join('') : ''} · 🎨 ${esc(PH_SCENE[p.id] || 'bedroom')}</small></summary><ul>${p.d.map(s => `<li>${esc(s)}</li>`).join('')}</ul></details>`).join('')}</div>
      <div class="card"><div class="sec-title" style="margin-top:0">💬 Fotoğraftan önceki mesajı</div>
        ${Object.entries(P.lead).map(([w, g]) => `<details><summary style="cursor:pointer"><b>${esc(PH_WHY[w] || w)}</b> <small>· ${Object.values(g).reduce((a, x) => a + x.length, 0)} mesaj</small></summary><ul>${Object.entries(g).map(([gk, xs]) => xs.map(s => `<li><small>${esc(PH_GRP[gk])}</small> ${esc(s)}</li>`).join('')).join('')}</ul></details>`).join('')}</div></div>`;
    $('#plSel').onchange = e => { lab.id = e.target.value; lab.out = []; renderPhotoLab(); };
    $('#plPl').onchange = e => { lab.pl = e.target.value; };
    view.querySelectorAll('[data-plk]').forEach(b => b.onclick = () => { lab.k = b.dataset.plk; renderPhotoLab(); });
    view.querySelectorAll('[data-pll]').forEach(b => b.onclick = () => { lab.lv = +b.dataset.pll; renderPhotoLab(); });
    view.querySelectorAll('[data-plw]').forEach(b => b.onclick = () => { lab.why = b.dataset.plw; renderPhotoLab(); });
    view.querySelectorAll('[data-plm]').forEach(b => b.onclick = () => { lab.msg = b.dataset.plm; renderPhotoLab(); });
    $('#plMsg').onchange = e => { lab.msg = e.target.value.trim(); renderPhotoLab(); };
    $('#plClr').onclick = () => { lab.out = []; renderPhotoLab(); };
    view.querySelectorAll('[data-pls]').forEach(b => b.onclick = () => {
      const [k, i] = b.dataset.pls.split(':'), s = P.shots[k][+i], pls = s.pl ? P.places.filter(p => s.pl.includes(p.id)) : P.places;
      const pl = P.places.find(p => p.id === lab.pl && (!s.pl || s.pl.includes(p.id))) || pickOne(pls.length ? pls : P.places), t2 = phTokens(c, pl);
      const ph = { k, lv: s.lv, key: k + ':' + i, pl: pl.id, t: phFill(s.t, t2), d: [phFill(pickOne(pl.d), t2), phFill(s.d, t2), ...phBodyAdd(c, k, t2)].join(' ') };
      lab.out = [{ why: lab.why, lead: phLead(c, lab.why, L.g), tph: ph }, ...lab.out].slice(0, 6);
      renderPhotoLab(); const g = $('#plGo'); if (g) g.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    $('#plGo').onclick = () => {
      const k = lab.k || phPickKind(c, lv, L.g), ph = phMake(c, k, lv, { place: lab.pl, seen: lab.out.map(o => o.tph.key) });
      if (!ph) { notify(`Bu türde ${lv}. seviyeye uyan kare yok`, '📸'); return; }
      lab.out = [{ why: lab.why, lead: phLead(c, lab.why, L.g), tph: ph }, ...lab.out].slice(0, 6);
      renderPhotoLab();
    };
  }
  /* ⭐ önerilenler: abone olmadığın üreticiler, puanla: aboneliklerinle aynı haftalık kostüm / sevdiğin fanteziler, VIP, çevrimiçi, yeni;
   * like: üretici sayfasında ona benzeyenler (aynı kostüm, aynı şehir). Sıra gün boyu aynı */
  function fnSuggest(like, n = 8) {
    const st = fnState(), day = Math.floor(Date.now() / 864e5), subs = cmAll().filter(c => st.subs[fnRid(c)]);
    const fk = new Set([...subs, ...chars()].flatMap(c => feelEvents(c.likes || []).filter(isFant).map(fantKey)));
    const subCos = new Set(subs.map(c => (fnWeek(c) || {}).id).filter(Boolean));
    return cmAll().filter(c => !st.subs[fnRid(c)] && c !== like).map(c => {
      const w = fnWeek(c) || {}, why = [];
      if (like && w.id && w.id === (fnWeek(like) || {}).id) why.push([5, `${w.emoji} aynı kostüm`]);
      if (like && c.city && c.city === like.city) why.push([3, `📍 ${c.city}`]);
      if (w.fant && fk.has(w.fant)) why.push([4, '🎭 sevdiğin fantezi']);
      if (w.id && subCos.has(w.id)) why.push([3, `${w.emoji} aboneliklerine benzer`]);
      if (cmVip(c)) why.push([2, '🔥 popüler']);
      if (cmOnline(c)) why.push([1, '● çevrimiçi']);
      if (cmBadge(c)) why.push([2, '🆕 yeni']);
      return { c, s: why.reduce((t, [p]) => t + p, 0) + (+sysHash(day + c.id) % 100) / 100, why: why.sort((a, b) => b[0] - a[0])[0] };
    }).sort((a, b) => b.s - a.s).slice(0, n);
  }
  const fnSugRow = (title, list) => list.length ? `<section class="fn-sug"><h3>${title}</h3><div class="fn-sugs">${list.map(({ c, why }) => `<a class="fn-sc" href="#/fans/${c.id}" style="--mtbg:${esc(grad(c))}">
      ${c.photo ? `<img src="${esc(c.photo)}" alt="" loading="lazy" onerror="this.remove()">` : ''}<span><b>${esc(c.name.split(' ')[0])}${cmVip(c) ? ' <i class="fn-v">✔</i>' : ''}</b><small>${fnSub(c)} ₺/ay</small>${why ? `<em>${esc(why[1])}</em>` : ''}</span></a>`).join('')}</div></section>` : '';
  // 🔖 kaydet / kaldır; true = kaydedildi
  function fnToggleSave(c, k) {
    const s = fnState(), rid = fnRid(c), i = s.saved.findIndex(x => x.rid === rid && x.k === k);
    if (i >= 0) s.saved.splice(i, 1); else s.saved.unshift({ id: c.id, rid, k, at: Date.now() });
    fnState(s);
    return i < 0;
  }
  // 🔖 kaydedilenleri çöz: gönderi (d<gün> / p<sıra>) ya da video (v:…); üretici ya da içerik yoksa atlanır
  const fnSavedList = st => st.saved.map(x => {
    const c = cmFind(x.id);
    if (!c) return null;
    if (/^d\d+$/.test(x.k)) return { ...x, c, p: fnDayPost(c, +x.k.slice(1)) };
    if (x.k.startsWith('v:')) { const v = fnItems(c).find(i => i.k === x.k); return v && { ...x, c, v }; }
    const p = fnPosts(c).find(q => q.key === x.k);
    return p && { ...x, c, p };
  }).filter(Boolean);
  /* (v949'dan beri ana sayfada gösterilmiyor) 🍿 ana sayfa "Bugün ne izlesek?":🫦 CarmenFans videosu (aldıkların önce, yoksa günün üreticisinden), 🍿 CarmenFlix filmi, 🎬 sahne tanıtımı. Gün boyu aynı */
  function homeMedia() {
    const day = fnDay(), st = fnState(), all = cmAll(), cards = [];
    const own = all.flatMap(c => (st.bought[fnRid(c)] || []).filter(k => k.startsWith('v:')).map(k => ({ c, k })));
    let fv = null;
    if (own.length) { const o = own[day % own.length], v = fnItems(o.c).find(i => i.k === o.k); if (v) fv = { c: o.c, v, own: true }; }
    if (!fv && all.length) { const c = all[(day * 7) % all.length], vs = fnItems(c).filter(i => i.ev); if (vs.length) fv = { c, v: vs[day % vs.length] }; }
    if (fv) { const ph = fnDayPost(fv.c, day).u || fv.c.photo; cards.push(`<a class="hl-md hl-md-fn" href="#/fans/${esc(fv.c.id)}" data-hlfnv="${esc(fv.c.id)}" data-k="${esc(fv.v.k)}">
      ${ph ? `<img src="${esc(ph)}" alt="" loading="lazy" onerror="this.remove()">` : ''}<span class="hl-mdsh"></span><span class="hl-mdpl">${fv.own ? '▶' : '🔒'}</span>
      <em>🫦 CarmenFans · Video</em><b>${esc(fv.v.name)}</b><small>${esc(fv.c.name.split(' ')[0])} · ${esc(fv.v.sub)}</small></a>`); }
    const films = FX_TITLES.filter(x => x.k === 'film'), fx = films.length && films[(day * 3) % films.length];
    if (fx) { const h = fxCast(fx).her; cards.push(`<a class="hl-md hl-md-fx" href="#/flix/${esc(fx.id)}">
      ${h && h.photo ? `<img src="${esc(h.photo)}" alt="" loading="lazy" onerror="this.remove()">` : ''}<span class="hl-mdsh"></span><span class="hl-mdpl">▶</span>
      <em>🍿 CarmenFlix · Film</em><b>${esc(fx.t)}</b><small>${esc(fxLen(fx, 1))} · ${esc(FX_GENRE[fx.g[0]] || '')} · ${esc(fx.tag || '')}</small></a>`); }
    const SC = scenesOk(), s = SC.length && SC[(day * 5) % SC.length];
    if (s) cards.push(`<a class="hl-md hl-md-sc" href="#/events/sahne-${esc(s.id)}"><span class="hl-mdbig">${s.icon}</span>
      <em>🧭 CarmenGuide · Sahne tanıtımı</em><b>${esc(s.name)}</b><small>🎬 ${esc(s.open)} · ${esc(s.desc || '')}</small></a>`);
    return cards.length ? `<div class="hl-sec"><h3>🍿 Bugün ne izlesek?</h3></div><div class="hl-media">${cards.join('')}</div>` : '';
  }
  // ana sayfadaki video kartı: aldıysan doğrudan oynatır, almadıysan 💎 Özel içerik sekmesini açar
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('[data-hlfnv]');
    if (!a) return;
    const c = cmFind(a.dataset.hlfnv), v = c && fnItems(c).find(i => i.k === a.dataset.k);
    if (!v) return;
    if ((fnState().bought[fnRid(c)] || []).includes(v.k)) { e.preventDefault(); fnPlay(c, v); } else ui.fnPTab = 'ppv';
  });
  function renderFans(id) {
    const st = fnState(), c = id && cmFind(id);
    if (c) return renderFansPage(c, st);
    const tab = ['subs', 'saved'].includes(ui.fnTab) ? ui.fnTab : 'all', all = tab === 'subs' ? cmAll().filter(c => st.subs[fnRid(c)]) : [];
    const saved = tab === 'saved' ? fnSavedList(st) : [], sale = fnSale(), feed = tab === 'all' ? fnFeed(st) : [];
    view.innerHTML = `${FN_CSS}<div class="fn-site">${appBar('fn', 'Carmen<i>Fans</i>', 'carmenfans.com', '#/booble')}
      <div class="fn-tabs"><button type="button" data-fnt="all" class="${tab === 'all' ? 'on' : ''}">Keşfet</button><button type="button" data-fnt="subs" class="${tab === 'subs' ? 'on' : ''}">Aboneliklerim · ${Object.keys(st.subs).length}</button><button type="button" data-fnt="saved" class="${tab === 'saved' ? 'on' : ''}">🔖 Kaydedilenler · ${st.saved.length}</button></div>
      ${sale && tab !== 'saved' ? `<div class="fn-sale">🎉 Hafta sonu kampanyası: abonelik ve özel içerik %${sale} indirimli</div>` : ''}
      ${tab === 'all' ? fnSugRow('⭐ Önerilenler', fnSuggest()) : ''}
      ${tab === 'saved' ? (saved.length ? `<div class="fn-saved">${saved.map((x, i) => `<div class="fn-sv">${x.v ? `<button type="button" class="fn-svic" data-fnsvp="${i}">${Stories.Fig ? fnVthHtml(x.v) : '🎥<small>▶ İzle</small>'}</button>` : x.p.u ? `<img src="${esc(x.p.u)}" alt="" loading="lazy" data-fnsvz="${i}" onerror="this.remove()">` : `<span class="fn-svic">📝</span>`}
          <span><b>${esc(x.v ? x.v.name : x.p.txt || x.p.cap)}</b>${x.p && x.p.act ? `<small>📸 ${esc(x.p.act)}</small>` : ''}${x.v ? `<small>${esc(x.v.sub)}</small>` : ''}
          <a href="#/fans/${esc(x.c.id)}">${esc(x.c.name.split(' ')[0])} ›</a></span><button type="button" class="fn-save on" data-fnsvdel="${i}" aria-label="Kaldır" title="Kaldır">🔖</button></div>`).join('')}</div>`
        : '<div class="cm-empty">Henüz kaydettiğin bir şey yok<br><small>Gönderilerde ve videolarda 🔖 ile kaydet</small></div>')
      : tab === 'all' ? (feed.length ? `<div class="fn-posts fn-feed">${feed.map(({ c, p, sub }, i) => { const nm = esc((c.name || 'İsimsiz').split(' ')[0]), head = `<div class="fn-ph"><a href="#/fans/${esc(c.id)}">${avatar(c, 34)}</a><a href="#/fans/${esc(c.id)}"><b>${nm}</b></a>${cmVip(c) ? '<i class="fn-v">✔</i>' : ''}<small>${fnAgo(p.ago)}${p.txt ? ' · 📝' : ''}</small>${sub ? `<button type="button" class="fn-save${st.saved.some(x => x.rid === fnRid(c) && x.k === p.key) ? ' on' : ''}" data-fnfsave="${i}" aria-label="Kaydet" title="Kaydet">🔖</button>` : ''}</div>`;
          return p.txt ? `<article class="fn-post fn-txt">${head}${sub ? `<p class="fn-tx">${esc(p.txt)}</p>` : `<p class="fn-tx lk">${esc(p.txt.split(' ').slice(0, 3).join(' '))}… 🔒 <a href="#/fans/${esc(c.id)}"><small>Abone ol, oku</small></a></p>`}<small class="fn-likes">❤️ ${p.likes} · 💬 ${Math.round(p.likes / 6)}</small></article>`
          : `<article class="fn-post">${head}<p>${esc(p.cap)}</p>${sub ? fnMediaInfo(p, `<div class="fn-media"><img src="${esc(p.u)}" alt="" loading="lazy" data-fnfz="${i}"></div>`) : `<div class="fn-media locked"><img src="${esc(p.u)}" alt="" loading="lazy" data-fnfz="${i}"><span class="fn-lock">🔒<small>Abone ol, gör</small></span></div>
            ${p.act ? `<p class="fn-do lk">📸 ${esc(p.act.split(' ').slice(0, 3).join(' '))}… 🔒</p>` : ''}`}
            <small class="fn-likes">❤️ ${p.likes} · 💬 ${Math.round(p.likes / 9)}</small></article>`; }).join('')}</div>`
        : '<div class="cm-empty">Henüz paylaşım yok</div>')
      : all.length ? `<div class="fn-list">${all.map((c, i) => { const w = fnWeek(c), sub = st.subs[fnRid(c)], nw = fnNew(c, st), ban = (c.album || [])[1] || c.photo; return `<a class="fn-card" href="#/fans/${c.id}" style="--i:${Math.min(i, 20)};--mtbg:${esc(grad(c))}">
        <span class="fn-ban">${ban ? `<img src="${esc(ban)}" alt="" loading="lazy" onerror="this.remove()">` : ''}</span>
        <span class="fn-row">${avatar(c, 58)}<span class="fn-nm"><b>${esc(c.name || 'İsimsiz')} ${cmVip(c) ? '<i class="fn-v">✔</i>' : ''}${nw ? `<i class="fn-new">🆕 ${nw}</i>` : ''}</b><small>${esc(fnHandle(c))}</small></span>
          <em class="fn-price${sub ? ' on' : ''}">${sub ? '✓ Abonesin' : `${fnPlanPrice(c, 1, 0)} ₺/ay`}</em></span>
        ${w ? `<span class="fn-week">📢 Bu hafta: ${esc(w.emoji)} ${esc(w.name)}</span>` : ''}</a>`; }).join('')}</div>`
        : '<div class="cm-empty">Henüz aboneliğin yok<br><button type="button" class="btn ghost sm" data-fnt="all">Keşfet</button></div>'}
      <footer class="cm-foot">© CarmenFans · Tüm içerik üreticileri kurgusaldır, 18+</footer></div>`;
    view.querySelectorAll('[data-fnt]').forEach(b => b.onclick = () => { ui.fnTab = b.dataset.fnt; renderFans(); });
    const pics = saved.filter(x => x.p && x.p.u);
    view.querySelectorAll('[data-fnsvz]').forEach(im => im.onclick = () => lightbox(pics.map(x => x.p.u), pics.indexOf(saved[+im.dataset.fnsvz])));
    view.querySelectorAll('[data-fnsvp]').forEach(b => { const x = saved[+b.dataset.fnsvp]; b.onclick = () => fnPlay(x.c, x.v); fnVidAnim(b.querySelector('.fn-vth'), x.c, x.v); });
    view.querySelectorAll('[data-fnsvdel]').forEach(b => b.onclick = () => { const x = saved[+b.dataset.fnsvdel]; fnToggleSave(x.c, x.k); renderFans(); });
    // 🫦 Keşfet akışı: kilitli karede üreticinin sayfasına git, açık kareler lightbox'ta
    const fpics = feed.filter(x => x.sub && x.p.u);
    view.querySelectorAll('[data-fnfz]').forEach(im => im.onclick = () => { const x = feed[+im.dataset.fnfz]; if (!x.sub) return void (location.hash = '#/fans/' + x.c.id); lightbox(fpics.map(y => y.p.u), fpics.indexOf(x)); });
    view.querySelectorAll('[data-fnfsave]').forEach(b => b.onclick = () => { const x = feed[+b.dataset.fnfsave]; b.classList.toggle('on', fnToggleSave(x.c, x.p.key)); });
  }
  /* 🫦 Keşfet: bütün üreticilerin son FN_DAYS günlük paylaşımları, yeniden eskiye; her üretici her gün paylaşmaz (abonelikler hep), en fazla 40 */
  function fnFeed(st) {
    const cs = cmAll(), today = fnDay(), out = [];
    for (let j = 0; j < FN_DAYS && out.length < 40; j++) {
      const day = today - j, list = [];
      cs.forEach(c => { const sub = !!st.subs[fnRid(c)]; if (sub || cmNum(c, 'kf' + day, 3) === 0) list.push({ c, sub }); });
      list.sort((a, b) => cmNum(a.c, 'ko' + day, 1000) - cmNum(b.c, 'ko' + day, 1000));
      for (const x of list) { if (out.length >= 40) break; const p = fnDayPost(x.c, day); if (p.u || p.txt) out.push({ ...x, p }); }
    }
    return out;
  }
  function renderFansPage(c, st) {
    const rid = fnRid(c), sub = !!st.subs[rid], bought = new Set(st.bought[rid] || []), w = fnWeek(c), items = fnItems(c), first = (c.name || 'Ben').split(' ')[0];
    const pics = (c.album || []).length > 1 ? c.album.slice(1) : [c.photo].filter(Boolean), tab = ui.fnPTab === 'ppv' ? 'ppv' : 'posts';
    const teaser = s => s.split(' ').slice(0, 3).join(' ') + '…';
    const posts = fnPosts(c);
    const lock = '<span class="fn-lock">🔒<small>Abone ol, gör</small></span>';
    const likedW = w && w.fant && feelEvents(c.likes || []).some(e => isFant(e) && fantKey(e) === w.fant);
    // 🆕 görülmemiş günlük gönderiler; sayfa açılınca görüldü sayılır
    const seenFrom = sub ? Math.max(st.seen[rid] || 0, Math.floor(st.subs[rid] / 864e5)) : Infinity;
    if (sub && st.seen[rid] !== fnDay()) { const s0 = fnState(); s0.seen[rid] = fnDay(); fnState(s0); }
    const saveBtn = k => `<button type="button" class="fn-save${st.saved.some(x => x.rid === rid && x.k === k) ? ' on' : ''}" data-fnsave="${esc(k)}" aria-label="Kaydet" title="Kaydet">🔖</button>`;
    // 📦 paketler + 🎉 hafta sonu + 👑 VIP paket (3 ay + alınmamış bütün özel içerik, %40 indirim)
    const sale = fnSale(), plan = st.plan[rid], left = plan ? Math.max(0, Math.ceil((st.subs[rid] + plan * 30 * 864e5 - Date.now()) / 864e5)) : 0;
    const vipRest = cmVip(c) ? items.filter(x => !bought.has(x.k)) : [], vipFull = vipRest.length ? fnPlanPrice(c, 3, 0) + vipRest.reduce((t, x) => t + x.price, 0) : 0, vipPrice = Math.round(vipFull * .6 / 10) * 10;
    const offOf = off => 100 - Math.round((100 - off) * (100 - sale) / 100);
    const plans = sub ? '' : `<div class="fn-plans">${FN_PLANS.map(([m, off]) => { const p = fnPlanPrice(c, m, off), full = fnSub(c) * m; return `<button type="button" class="fn-plan" data-fnplan="${m}"><b>${m} ay</b><span>${p} ₺</span>${p < full ? `<s>${full} ₺</s>` : ''}${offOf(off) ? `<em>%${offOf(off)} indirim</em>` : ''}</button>`; }).join('')}
      ${vipRest.length ? `<button type="button" class="fn-plan vip" data-fnplan="vip"><b>👑 VIP paket</b><span>3 ay abonelik + ${vipRest.length} özel içerik · ${vipPrice} ₺</span><s>${vipFull} ₺</s><em>%40 indirim</em></button>` : ''}</div>`;
    view.innerHTML = `${FN_CSS}<div class="fn-site fn-page">${appBar('fn', 'Carmen<i>Fans</i>', 'carmenfans.com/' + fnHandle(c).slice(1), '#/fans')}
      <div class="fn-hero" style="--mtbg:${esc(grad(c))}">${pics[0] ? `<img src="${esc(pics[0])}" alt="" onerror="this.remove()">` : ''}</div>
      <div class="fn-head">${avatar(c, 92)}<div><b>${esc(c.name || 'İsimsiz')} ${cmVip(c) ? '<i class="fn-v">✔</i>' : ''}</b><small>${esc(fnHandle(c))} · ${cmOnline(c) ? '<em class="cm-on">● Çevrimiçi</em>' : 'az önce aktifti'}</small>
        <span class="fn-stats">📷 ${posts.length + 40 + cmNum(c, 'pc', 300)} gönderi · ❤️ ${2 + cmNum(c, 'tl', 80)}B beğeni · 🎥 ${10 + cmNum(c, 'vc', 60)} video</span></div></div>
      <p class="fn-bio">${esc(cmAbout(c)[1])}</p>
      ${sale ? `<div class="fn-sale">🎉 Hafta sonu kampanyası: abonelik ve özel içerik %${sale} indirimli</div>` : ''}
      <div class="fn-acts">${sub ? `<button type="button" class="btn ghost" data-fn="unsub">✓ Abonesin${plan ? ` · ${left} gün kaldı` : ''} · Çık</button>` : `<button type="button" class="btn primary fn-subbtn" data-fn="sub">Abone ol · ${fnPlanPrice(c, 1, 0)} ₺/ay</button>`}
        <button type="button" class="btn ghost" data-fn="msg">💬 Mesaj</button></div>
      ${plans}
      ${w ? `<div class="fn-ann"><small>📢 Bu hafta</small><b>${esc(w.emoji)} ${esc(w.name)}</b><p>Bütün hafta kanalımda bu kostümle olacağım${likedW ? ', en sevdiğim fantezi 😈' : ' 😏'} Abonelerime özel fotoğraflar her gün geliyor.</p>
        ${sub ? '<button type="button" class="btn primary sm" data-fn="wear">💬 Bu kostümle yaz</button>' : '<button type="button" class="btn ghost sm" data-fn="sub">🔒 Görmek için abone ol</button>'}</div>` : ''}
      <div class="fn-tabs"><button type="button" data-fnp="posts" class="${tab === 'posts' ? 'on' : ''}">📷 Gönderiler</button><button type="button" data-fnp="ppv" class="${tab === 'ppv' ? 'on' : ''}">💎 Özel içerik · ${items.length}</button></div>
      ${tab === 'posts' ? `<div class="fn-posts">${posts.map((p, i) => { const nw = p.day > seenFrom ? '<i class="fn-new">🆕 Yeni</i>' : '', sv = sub || p.free ? saveBtn(p.key) : ''; return p.txt ? `<article class="fn-post fn-txt"><div class="fn-ph">${avatar(c, 34)}<b>${esc(first)}</b>${nw}<small>${fnAgo(p.ago)} · 📝</small>${sv}</div>
          ${sub || p.free ? `<p class="fn-tx">${esc(p.txt)}</p>` : `<p class="fn-tx lk">${esc(teaser(p.txt))} 🔒 <small>Abone ol, oku</small></p>`}
          <small class="fn-likes">❤️ ${p.likes} · 💬 ${Math.round(p.likes / 6)}${p.free && !sub ? ' · 🆓 ücretsiz' : ''}</small></article>`
        : `<article class="fn-post"><div class="fn-ph">${avatar(c, 34)}<b>${esc(first)}</b>${nw}<small>${fnAgo(p.ago)}${p.again ? ' · 🔁 aynı kare, başka an' : ''}</small>${sv}</div><p>${esc(p.cap)}</p>
          ${sub || p.free ? fnMediaInfo(p, `<div class="fn-media"><img src="${esc(p.u)}" alt="" loading="lazy" data-fnz="${i}"></div>`) : `<div class="fn-media locked"><img src="${esc(p.u)}" alt="" loading="lazy" data-fnz="${i}">${lock}</div>
          ${p.act ? `<p class="fn-do lk">📸 ${esc(teaser(p.act))} 🔒</p>` : ''}
          ${p.scn ? `<p class="fn-do lk">🖼️ ${esc(p.scn.t)} 🔒</p>` : ''}`}
          <small class="fn-likes">❤️ ${p.likes} · 💬 ${Math.round(p.likes / 9)}${p.free && !sub ? ' · 🆓 ücretsiz' : ''}</small></article>`; }).join('')}</div>`
        : `<div class="fn-ppv">${items.map(x => { const own = bought.has(x.k); return `<div class="fn-item${own ? ' own' : ''}">${x.ev && Stories.Fig ? fnVthHtml(x) : `<span class="fn-iic">${x.ic}</span>`}<span class="fn-in"><b>${esc(x.name)}</b><small>${esc(x.sub)}</small>
          ${own && x.ev ? (sc => `<em>“${esc((sc[3] || sc[0]).line)}…” · 🎞️ ${sc.length} sahne</em>`)(fnVidScript(c, x)) : ''}${own && x.cos ? '<em>👗 Gardırobunda · sohbette giyebilir</em>' : ''}${own && x.pset ? '<em>🖼️ Dokun, kareleri tek tek gör</em>' : ''}</span>
          ${own ? (x.chat ? `<button type="button" class="btn primary sm" data-fnbuy="${esc(x.k)}">Başlat</button>` : x.cos ? `<button type="button" class="btn primary sm" data-fnbuy="${esc(x.k)}">Giydir</button>` : x.ev ? `${saveBtn(x.k)}<button type="button" class="btn ghost sm" data-fnbuy="${esc(x.k)}">▶ İzle</button>` : x.pset ? `<button type="button" class="btn ghost sm" data-fnbuy="${esc(x.k)}">🖼️ Bak</button>` : '<span class="fn-ok">✓</span>')
            : `<button type="button" class="btn ghost sm fn-buy" data-fnbuy="${esc(x.k)}">${x.price} ₺</button>`}</div>`; }).join('')}</div>`}
      ${fnSugRow('⭐ Bunları da beğenebilirsin', fnSuggest(c, 6))}
      <footer class="cm-foot">© CarmenFans · Tüm içerik üreticileri kurgusaldır, 18+</footer></div>`;
    const re = () => renderFansPage(c, fnState());
    const act = a => {
      const s = fnState();
      if (a === 'sub') return buyPlan('1');
      if (a === 'unsub') { delete s.subs[rid]; delete s.plan[rid]; fnState(s); return re(); }
      if (a === 'msg') return cmChat(c, 'CarmenFans', sub ? pick(['Abonem gelmiş 😍 bugün ne görmek istersin?', 'Selam tatlım 💋 yeni gönderimi gördün mü?', 'Sana özel bir şey hazırlıyorum, sabırsızlanıyor musun? 😏']) : pick(['Merhaba 😊 kanalıma abone olsana, pişman olmazsın 😏', 'Selam! Profilime baktığını gördüm 👀']));
      if (a === 'wear' && w) fnWear(c, w, pick([`Bu hafta ${w.name} giydim… sana özel bir kez daha giydim 😈`, `${w.emoji} Bak bakalım ne giydim? Kanalımdakinden fazlasını sana göstereceğim 😏`]));
    };
    function buyPlan(m) {
      const s = fnState(), vip = m === 'vip', pl = FN_PLANS.find(([n]) => String(n) === m) || FN_PLANS[0];
      if (!realPay(vip ? vipPrice : fnPlanPrice(c, pl[0], pl[1]), `🫦 CarmenFans · ${first} ${vip ? '👑 VIP paket' : `${pl[0]} aylık abonelik`}`)) return;
      s.subs[rid] = Date.now(); s.plan[rid] = vip ? 3 : pl[0];
      if (vip) {
        s.bought[rid] = [...new Set([...(s.bought[rid] || []), ...vipRest.map(x => x.k)])];
        const cos = vipRest.filter(x => x.cos);
        if (cos.length) { c.wardrobe = [...new Set([...(c.wardrobe || []), ...cos.flatMap(x => Object.values(x.cos.parts))])]; fnSaveChar(c); }
      }
      fnState(s); sfx('match'); re();
    }
    view.querySelectorAll('[data-fn]').forEach(b => b.onclick = () => act(b.dataset.fn));
    view.querySelectorAll('[data-fnplan]').forEach(b => b.onclick = () => buyPlan(b.dataset.fnplan));
    view.querySelectorAll('[data-fnsave]').forEach(b => b.onclick = e => { e.stopPropagation(); b.classList.toggle('on', fnToggleSave(c, b.dataset.fnsave)); });
    view.querySelectorAll('[data-fnp]').forEach(b => b.onclick = () => { ui.fnPTab = b.dataset.fnp; re(); });
    view.querySelectorAll('[data-fnz]').forEach(im => im.onclick = () => {
      const p = posts[+im.dataset.fnz];
      if (!sub && !p.free) return act('sub');
      const open = posts.filter(q => q.u && (sub || q.free));
      lightbox(open.map(q => q.u), open.indexOf(p));
    });
    view.querySelectorAll('[data-fnvth]').forEach(cv => { fnVidAnim(cv, c, items.find(i => i.k === cv.dataset.fnvth)); cv.onclick = () => { const b = cv.closest('.fn-item').querySelector('[data-fnbuy]'); if (b) b.click(); }; });
    view.querySelectorAll('[data-fnbuy]').forEach(b => b.onclick = () => {
      const x = items.find(i => i.k === b.dataset.fnbuy), s = fnState(), l = s.bought[rid] = s.bought[rid] || [];
      if (!x) return;
      if (!l.includes(x.k)) {
        if (!realPay(x.price, `🫦 CarmenFans · ${c.name.split(' ')[0]}`)) return;
        l.push(x.k); fnState(s); sfx('match');
        if (x.cos) { c.wardrobe = [...new Set([...(c.wardrobe || []), ...Object.values(x.cos.parts)])]; fnSaveChar(c); }
        return re();
      }
      if (x.chat) return cmChat(c, 'CarmenFans', x.chat, true);
      if (x.cos) return fnWear(c, x.cos, `${x.cos.emoji} Aldığın setteki ${x.cos.name} şimdi üstümde… beğendin mi? 😈`);
      if (x.pset) return fnSetView(c, x);
      if (x.ev) fnPlay(c, x);
    });
  }

  /* 🏨 CarmenStay (#/otel, #/otel/<id>): otel odası / süit / kulüp rezervasyonu. Rezervasyon = yeni sohbet: 📍 mekan kartı
   * (place = en yakın hazır mekan, bot mekan kurallarını kullanır), 🕰️ saat seçilen saatten başlar, ilk mesajı o atar.
   * Rezervasyonlar bu tarayıcıda: localStorage amor-stories:stay */
  const SY_VENUES = [
    { id: 'standart', ic: '🛏️', kind: 'Otel', name: 'Şehir Oteli · Standart oda', place: 'yatak', price: 2400, stars: 3, area: 'Merkez', feats: ['Çift kişilik yatak', 'Klima', 'Minibar', 'Gizli giriş'], desc: 'Sade, temiz ve gözden uzak. Kısa buluşmalar için ideal.', hints: ['Odanın kapısı kapandı, perdeler çekili', 'Yatak sımsıkı yapılmış, minibarda iki küçük şişe var'], greet: ['Odadayım, 304 numara… kapıyı aralık bıraktım 😏', 'Geldim, resepsiyon hiçbir şey sormadı 🙈 sen neredesin?'] },
    { id: 'deniz', ic: '🌊', kind: 'Otel', name: 'Mavi Koy · Deniz manzaralı oda', place: 'balkon', price: 4200, stars: 4, area: 'Sahil', feats: ['Deniz manzarası', 'Balkon', 'Şampanya ikramı', 'Geç çıkış'], desc: 'Balkondan deniz, içeride ikiniz. Gün batımında rezervasyon önerilir.', hints: ['Balkon kapısı açık, deniz sesi odaya doluyor', 'Gün batıyor, oda turuncuya boyanmış'], greet: ['Balkonda seni bekliyorum, manzara muhteşem… ama ben daha güzelim 😏', 'Şampanyayı açmadım, seninle açalım 🥂'] },
    { id: 'jakuzi', ic: '🛁', kind: 'Süit', name: 'Lumière · Jakuzili süit', place: 'banyo', price: 6800, stars: 5, area: 'Nişantaşı', feats: ['Jakuzi', 'Gül yaprakları', 'Bornoz ve terlik', 'Oda servisi'], desc: 'Köpüklü jakuzi, mum ışığı ve kocaman bir yatak. Romantik ve tutkulu geceler için.', hints: ['Jakuzi köpükle dolu, mumlar yanıyor', 'Gül yaprakları jakuzinin kenarına kadar serpilmiş'], greet: ['Jakuziye girdim bile 🛁 sen de gel, su sıcacık 😈', 'Bornozumun altında hiçbir şey yok… kapıyı çal 😏'] },
    { id: 'kral', ic: '👑', kind: 'Süit', name: 'Grand Palace · Kral dairesi', place: 'cati', price: 14500, stars: 5, area: 'Boğaz', feats: ['Boğaz manzarası', 'Özel teras', 'Kişisel uşak', 'Havuz erişimi'], desc: 'Şehrin en lüks dairesi: teras, piyano, panoramik cam. VIP buluşmalar için.', hints: ['Panoramik camlardan bütün şehir ışıl ışıl', 'Terasta iki kadeh ve bir şişe şampanya bekliyor'], greet: ['Kral dairesi mi? Kendimi kraliçe gibi hissediyorum 👑 gel de taçlandır beni 😏', 'Terastayım, şehir ayaklarımın altında… ama ben senin altında olmak istiyorum 😈'] },
    { id: 'butik', ic: '🕯️', kind: 'Butik otel', name: 'Maison Rouge · Butik oda', place: 'yatak', price: 3600, stars: 4, area: 'Cihangir', feats: ['Kırmızı ışık', 'Aynalı tavan', 'Ses yalıtımı', 'Saatlik kiralama'], desc: 'Aynalı tavan, kırmızı loş ışık ve tam ses yalıtımı. Bağırsan bile kimse duymaz.', hints: ['Tavandaki aynada ikinizi de görüyorsunuz', 'Kırmızı loş ışık tenini parlatıyor'], greet: ['Tavanda ayna var 😳 her şeyi göreceğiz…', 'Ses yalıtımı varmış, istediğim kadar bağırabilirim 😈'] },
    { id: 'tema', ic: '💗', kind: 'Love hotel', name: 'Amour · Tematik oda', place: 'yatak', price: 3900, stars: 4, area: 'Kadıköy', feats: ['Yuvarlak yatak', 'Kostüm dolabı', 'Oyuncak menüsü', 'Pole dans direği'], desc: 'Kostüm dolabı, pole direği ve yuvarlak yatak. Fanteziler için tasarlandı.', hints: ['Kostüm dolabının kapağı aralık', 'Odanın ortasında parlayan bir pole direği'], greet: ['Kostüm dolabını açtım… hangisini giyeyim? 😏', 'Direği gördün mü? Sana küçük bir gösteri hazırladım 💃'] },
    { id: 'cift', ic: '💍', kind: 'Otel', name: 'Hotel Noir · Çift süiti', place: 'yatak', price: 6500, stars: 5, area: 'Nişantaşı', feats: ['Geniş yatak', 'Köşede koltuk', 'Gizli giriş', 'Geç çıkış'], desc: 'Kocasının izniyle gelenlerin gözdesi. Köşedeki koltuk boş kalmak zorunda değil.', hints: ['Köşedeki deri koltuk yatağa dönük', 'Süitin ışıkları loş, oda kartı komodinde'], greet: ['Süitteyim, kocama geldiğimi yazdım 💍', 'Yüzüğümü çıkarmadım… kapıyı aralık bıraktım 😏'] },
    { id: 'spa', ic: '♨️', kind: 'Spa', name: 'Hamam & Spa · Özel kabin', place: 'banyo', price: 3200, stars: 4, area: 'Sultanahmet', feats: ['Özel hamam', 'Kese ve köpük', 'Masaj yatağı', 'Sauna'], desc: 'Mermer kurna, sıcak buhar ve masaj yatağı. Sadece ikiniz için kapatılır.', hints: ['Buhar her yeri kaplamış, mermer sıcacık', 'Masaj yağı ve havlular hazır'], greet: ['Peştamalımı bağladım, sıcak mermerde bekliyorum ♨️', 'Masaj yağını ısıttım, sırtüstü yat bakalım 😏'] },
    { id: 'loca', ic: '🍾', kind: 'Kulüp', name: 'Velvet Club · VIP loca', place: 'dans', price: 5500, stars: 5, area: 'Bebek', feats: ['Özel loca', 'Şişe servisi', 'Perdeli bölme', 'Arka kapı çıkışı'], desc: 'Müzik, ışıklar ve perdeli özel loca. Kalabalığın ortasında gizli kalın.', hints: ['Bas sesi göğsünüzde, perdeler kapalı', 'Locanın kadife koltukları sadece size ait'], greet: ['Locadayım, perdeleri çektim… kimse görmüyor 😈', 'Müzik çok yüksek, kulağına fısıldamam lazım 😏 gel'] },
    { id: 'bar', ic: '🍸', kind: 'Kulüp', name: 'Noir · Lounge bar', place: 'bar', price: 1800, stars: 3, area: 'Karaköy', feats: ['Kokteyl menüsü', 'Loş ışık', 'Üst katta oda', 'Canlı caz'], desc: 'Caz, kokteyl ve üst katta küçük bir oda. Önce bir içki, sonra yukarı.', hints: ['Bardaki caz yavaşladı, gözler sizde', 'Üst kata çıkan merdiven loş'], greet: ['Barın köşesindeyim, kırmızı elbiseli 🍸', 'Sana bir kokteyl söyledim, gel de iç… sonra yukarı çıkarız 😏'] },
    { id: 'bungalov', ic: '🏔️', kind: 'Doğa', name: 'Çam Evi · Dağ bungalovu', place: 'dag-evi', price: 3000, stars: 4, area: 'Abant', feats: ['Şömine', 'Kar manzarası', 'Sıcak şarap', 'Kimse yok'], desc: 'Kilometrelerce kimse yok: şömine, battaniye ve ikiniz.', hints: ['Şömine çıtırdıyor, dışarıda kar', 'Battaniyenin altı sıcacık'], greet: ['Şömineyi yaktım, sadece battaniyeye sarındım 🔥', 'Dışarısı buz gibi, gel ısıt beni 🥶😏'] },
    { id: 'villa', ic: '🏝️', kind: 'Villa', name: 'Villa Azur · Havuzlu villa', place: 'yazlik', price: 9800, stars: 5, area: 'Bodrum', feats: ['Sonsuzluk havuzu', 'Özel plaj', 'Açık hava duşu', 'Hafta sonu paketi'], desc: 'Havuz, özel plaj ve kimsenin göremeyeceği bir bahçe. Çıplak yüzmek serbest.', hints: ['Havuzun suyu ay ışığında parlıyor', 'Bahçede açık hava duşu, etrafta kimse yok'], greet: ['Havuzdayım… ve mayo giymedim 😈🏝️', 'Villa bizim, kimse gelmeyecek. Ne yapmak istersen 😏'] },
    { id: 'yat', ic: '🛥️', kind: 'Özel', name: 'Mavi Yolculuk · Kiralık yat', place: 'vapur', price: 12000, stars: 5, area: 'Göcek', feats: ['Kaptan kamarası', 'Güverte yatağı', 'Gün batımı turu', 'Koylarda demir'], desc: 'Issız bir koyda demir atın; güvertede güneş, kamarada gece.', hints: ['Yat ıssız bir koyda demirlemiş', 'Güverte yatağında güneş tenini ısıtıyor'], greet: ['Güvertede bikinimle güneşleniyorum ☀️ kaptan sensin bugün 😏', 'Koyda kimse yok… güvertede sevişelim mi? 😈'] }
  ];
  const syRes = v => { try { if (v) localStorage.setItem('amor-stories:stay', JSON.stringify(v)); return JSON.parse(localStorage.getItem('amor-stories:stay') || '[]') || []; } catch (e) { return []; } };
  const SY_DUR = [['2 saat', .4], ['4 saat', .6], ['Gecelik', 1], ['Hafta sonu', 2.4]];
  const hh2 = h => String(h).padStart(2, '0') + ':00';
  function renderStay(id) {
    const v = id && SY_VENUES.find(x => x.id === id);
    if (v) return renderStayPage(v);
    const kinds = [...new Set(SY_VENUES.map(x => x.kind))], k = kinds.includes(ui.syK) ? ui.syK : '', res = syRes().filter(r => threads().some(t => t.id === r.thread));
    view.innerHTML = `<div class="sy-site">${appBar('sy', 'Carmen<i>Stay</i>', 'carmenstay.com', '#/booble')}
      <div class="sy-hero"><h1>Gizli, lüks, sadece ikiniz.</h1><p>${SY_VENUES.length} mekan · anında onay · %100 gizlilik</p></div>
      ${res.length ? `<div class="sy-res"><h3>🗓️ Rezervasyonlarım</h3>${res.slice(-4).reverse().map(r => { const x = SY_VENUES.find(y => y.id === r.venue) || {}, ch = byId(r.char); return `<a class="sy-rrow" href="#/chat/${r.thread}"><span>${x.ic || '🏨'}</span><span><b>${esc(x.name || '')}</b><small>${esc(ch ? ch.name : '')} · ${hh2(r.hour)} · ${esc(r.dur)} · ${esc(r.code)}</small></span><i>›</i></a>`; }).join('')}</div>` : ''}
      <div class="sy-tabs"><button type="button" data-syk="" class="${k ? '' : 'on'}">Hepsi</button>${kinds.map(x => `<button type="button" data-syk="${esc(x)}" class="${k === x ? 'on' : ''}">${esc(x)}</button>`).join('')}</div>
      <div class="sy-list">${SY_VENUES.filter(x => !k || x.kind === k).map((x, i) => `<a class="sy-card" href="#/otel/${x.id}" style="--i:${i}">
        <span class="sy-cov sy-c${SY_VENUES.indexOf(x) % 6}">${x.ic}</span>
        <span class="sy-in"><small>${esc(x.kind)} · 📍 ${esc(x.area)}</small><b>${esc(x.name)}</b><span class="sy-st">${'★'.repeat(x.stars)}</span><small>${esc(x.feats.slice(0, 3).join(' · '))}</small></span>
        <span class="sy-pr"><small>gecelik</small><b>${cmTl(x.price)}</b></span></a>`).join('')}</div>
      <footer class="cm-foot">© CarmenStay · Tüm mekanlar kurgusaldır</footer></div>`;
    view.querySelector('.sy-tabs').onclick = e => { const b = e.target.closest('[data-syk]'); if (b) { ui.syK = b.dataset.syk; renderStay(); } };
  }
  function renderStayPage(v) {
    const i = SY_VENUES.indexOf(v), saved = chars(), ads = [...cmAds().filter(cmVip), ...cmAds().filter(x => !cmVip(x))].slice(0, 12);
    view.innerHTML = `<div class="sy-site sy-page">${appBar('sy', 'Carmen<i>Stay</i>', 'carmenstay.com/' + v.id, '#/otel')}
      <div class="sy-big sy-c${i % 6}"><span>${v.ic}</span></div>
      <div class="sy-sec"><small>${esc(v.kind)} · 📍 ${esc(v.area)} · <span class="sy-st">${'★'.repeat(v.stars)}</span></small><h2>${esc(v.name)}</h2><p>${esc(v.desc)}</p>
        <div class="sy-feats">${v.feats.map(f => `<span>✓ ${esc(f)}</span>`).join('')}</div></div>
      <form class="sy-sec sy-form" id="syForm"><h3>📅 Rezervasyon</h3>
        <label>Kiminle?<select id="syWho">${saved.length ? `<optgroup label="Karakterlerin">${saved.map(c => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('')}</optgroup>` : ''}
          ${ads.length ? `<optgroup label="Carmen.com ilanları">${ads.map(c => `<option value="${esc(c.id)}">${cmVip(c) ? '👑 ' : ''}${esc(c.name)}, ${esc(c.age)}</option>`).join('')}</optgroup>` : ''}</select></label>
        <div class="sy-two"><label>Saat<select id="syHour">${Array.from({ length: 24 }, (_, h) => `<option value="${h}"${h === 22 ? ' selected' : ''}>${hh2(h)}</option>`).join('')}</select></label>
          <label>Süre<select id="syDur">${SY_DUR.map(([l, m], j) => `<option value="${j}"${j === 2 ? ' selected' : ''}>${l} · ${cmTl(Math.round(v.price * m / 50) * 50)}</option>`).join('')}</select></label></div>
        <button type="submit" class="btn primary sy-go">Rezervasyon yap</button></form>
      <footer class="cm-foot">© CarmenStay · Tüm mekanlar kurgusaldır</footer></div>`;
    $('#syForm').onsubmit = e => {
      e.preventDefault();
      const c0 = cmFind($('#syWho').value);
      if (!c0) return;
      const hour = +$('#syHour').value, [dur, mul] = SY_DUR[+$('#syDur').value], code = 'CRM-' + Math.random().toString(36).slice(2, 7).toUpperCase();
      if (!realPay(Math.round(v.price * mul / 50) * 50, `🏨 CarmenStay · ${v.name} · ${dur}`)) return;
      const c = cmAdopt(c0, 'sy'), t = newThread(c, v.name.split(' · ').pop()), now = Date.now(), hint = pick(v.hints);
      msgsOf(t).push({ id: Store.uid(), from: 'sys', ts: now, text: `🕰️ ${hh2(hour)} · ${dur} · ${hint}`, scene: { place: v.place, icon: v.ic, name: v.name, hint } },
        { id: Store.uid(), from: 'her', ts: now + 1, text: pick(v.greet) });
      t.clock = { start: hour * 60, done: 0 };
      sessSet(t, dur, hour);
      syRes([...syRes(), { venue: v.id, char: c.id, thread: t.id, hour, dur, code, ts: now }]);
      save();
      sfx('match');
      const ov = document.createElement('div');
      ov.className = 'mt-match sy-ok';
      ov.innerHTML = `<div><h2>✅ Rezervasyon onaylandı</h2><div class="mt-pair">${avatar(c, 84)}<span>${v.ic}</span></div><p>${esc(v.name)} · ${hh2(hour)}</p><small>Kod ${code} · sohbet açılıyor…</small></div>`;
      document.body.appendChild(ov);
      const go = () => { ov.remove(); location.hash = `#/chat/${t.id}`; };
      ov.onclick = go;
      setTimeout(() => { if (ov.isConnected) go(); }, 1800);
    };
  }

