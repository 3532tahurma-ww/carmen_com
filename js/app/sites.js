  /* ---------- 🌐 diğer siteler: ortak parçalar ---------- */
  const low = lowTr;
  // olay adına göre (tam ya da başı tutan)
  const evFind = t => {
    const mo = MO(), ix = tickGet('evFind', () => { const all = allEvents(), ls = all.map(e => low(e.title)), m = new Map(); ls.forEach((l, i) => { if (!m.has(l)) m.set(l, all[i]); }); return { all, ls, m }; }, [mo.events, mo.events.length, ...catSig()]);
    const l = low(t);
    if (ix.m.has(l)) return ix.m.get(l);
    const i = ix.ls.findIndex(x => x.startsWith(l));
    return i < 0 ? undefined : ix.all[i];
  };
  // 📊 karakterin parametresini etiketine göre değiştir (sınırlar içinde)
  function cmParam(c, label, d) {
    const p = allParams().find(x => x.who !== 'me' && low(x.label) === label);
    if (!p || !d) return;
    const lo = +p.min || 0, hi = p.max === '' || p.max == null ? 100 : +p.max;
    c.params = c.params || {};
    c.params[p.id] = Math.max(lo, Math.min(hi, paramVal(c, p) + d));
  }
  // 📌 ⚡ kısayol sabitleri sohbete özel (t.quickPins)
  const quickPin = (e, t) => { if (!e || !t) return; t.quickPins = [e.id, ...(t.quickPins || []).filter(x => x !== e.id)].slice(0, 8); };
  // 🎭 sohbet doğrudan rol fantezisiyle başlar (CarmenKlinik gibi): th.rp sabitlenir, ilk 'me' mesajı rol olayı, olay ⚡ kısayola
  function rpBegin(t, e, ts) {
    if (!e) return;
    t.rp = e.id;
    msgsOf(t).push({ id: Store.uid(), from: 'me', ts, text: `🎭 ${e.title}`, ev: e.id, evc: { title: e.title, emojis: e.emojis || '', color: e.color || '', level: '' } });
    quickPin(e, t);
  }
  // 👗 kostüm giydir: fnCostumes setinin id'si, kıyafet id'si ya da rol olayı (fantKey'i taşıyan kostüm)
  function wearCos(ch, id) {
    const it = id && typeof id === 'object' ? CL.items.find(x => x.fant === fantKey(id)) : CL.items.find(x => x.id === id);
    const cos = (typeof id === 'string' && fnCostumes(ch).find(x => x.id === id)) || (it && { parts: { [it.slot]: it.id } });
    if (!cos) return;
    ch.wardrobe = [...new Set([...(ch.wardrobe || []), ...Object.values(cos.parts)])];
    ch.outfit = { ust: '', alt: '', elbise: '', sutyen: '', tanga: '', corap: '', ...cos.parts };
  }
  /* 🌐 sitelere özel kombin (clothes.js COMBOS site): kıza sabit seçim (id'den); n kombin + 1 boş pay → arada def (sitenin eski kostümü) ya da kendi kıyafeti kalır.
   * Kombin parçaları gardıroba girer; seçilen kombin giyilir */
  const siteCombo = (c, site) => { const xs = (CL.combos || []).filter(k => k.site === site); return xs.length ? xs[cmNum(c, 'sw' + site, xs.length + 1)] || null : null; };
  function siteWear(ch, site, def) {
    const cb = siteCombo(ch, site);
    if (!cb) { if (def) wearCos(ch, def); return; }
    ch.wardrobe = [...new Set([...(ch.wardrobe || []), ...Object.values(cb.parts)])];
    ch.outfit = { ust: '', alt: '', elbise: '', sutyen: '', tanga: '', corap: '', ...cb.parts };
  }
  // 🎭 Role-play seçicisinin kategorileri: [id, etiket, fxrp sonrası anahtarlar]; 'halloween' etiketli roller hep 'hw'
  const RP_CATS = [['saglik', '🩺 Sağlık & Bakım', ['klinik', 'muayene', 'masaj', 'psikolog', 'fizyo', 'trainer']],
    ['is', '💼 Meslek', ['ofis', 'plaza', 'avukat', 'gardiyan', 'sorgu', 'pizza', 'taksi', 'hostes', 'kaptan', 'ressam', 'ev', 'kapi']],
    ['okul', '🎓 Okul', ['prof', 'kampus', 'fakulte', 'dans']],
    ['gece', '🌃 Gece Hayatı', ['gazino', 'barmen']],
    ['kilise', '⛪ Kilise', ['rahibe', 'basrahibe', 'melek']],
    ['fantastik', '🧚 Fantastik', ['kral', 'robot', 'elf', 'peri', 'denizkizi', 'slime', 'succubus']],
    ['hw', '🎃 Halloween', ['vampir', 'cadi', 'falci', 'perili', 'maske', 'karakedi', 'mumya', 'hayalet']],
    ['genshin', '✨ Genshin', ['yelan', 'clorinde', 'mavuika', 'xianyun']],
    ['lezzet', '🍓 Lezzet Kızları', ['limon', 'cilek', 'portakal', 'sarap', 'vodka', 'bal', 'tekila', 'sampanya', 'sut']]];
  /* 🎭 kostümlü roller: Carmen.com / Gothic rol ilanları, 🎭 Kostüm partisi, CarmenFlix rol dizileri ortak kullanır.
   * [fantKey, simge, olay başlığı, kısa, ilk sözü, mekan, yer adı, sahne, siteler (cm / gt), ilan cümlesi] */
  const RP_ROLES = [
    ['fxrpmelek', '😇', 'Melek – Ölümlü', 'Melek', 'Kanatlarım yaralı… beni sen mi buldun, ölümlü?', 'yatak', 'Çatı katı', 'Gökyüzüne bakan bir çatı katı; yatağın üstünde beyaz tüyler, o kanatlarını toplamış oturuyor', 'cm gt', 'Gökten düşen bir melek: masum görünürüm ama ilk günahımı seninle işlemek istiyorum.'],
    ['fxrpkaptan', '⚓', 'Kaptan Kadın – Tayfa', 'Kaptan', 'Kamarama hoş geldin tayfa… kapıyı kilitle, emir benden.', 'yatak', 'Kaptan kamarası', 'Sallanan bir kamara, masada haritalar ve rom şişesi; o kaptan şapkasıyla seni süzüyor', 'cm', 'Gemimin kaptanıyım; bu gece tayfam ol, emirlerime harfiyen uy.'],
    ['fxrpkral', '👑', 'Kraliçe – Hizmetkâr', 'Kraliçe', 'Diz çök hizmetkâr… bu gece tek bir emrim var.', 'salon', 'Taht odası', 'Kadife perdeler, altın şamdanlar; o tahtında bacak bacak üstüne atmış, tacı başında', 'cm gt', 'Kraliçe muamelesi isterim: diz çök, elimi öp, sonra emrimi bekle.'],
    ['fxrprobot', '🤖', 'Android – Komutan', 'Android', 'Komutan… sistemim ısınıyor. Yeni emir bekliyorum.', 'salon', 'Harabe sığınak', 'Yıkık bir şehirde sığınak; neon ışık titriyor, o göz bandıyla dizlerinin üstünde emir bekliyor', 'cm gt', 'Duyguları yasak bir savaş androidiyim; komutanım ol, protokolümü sen boz.'],
    ['fxrpelf', '🧝‍♀️', 'Elf Prensesi – Şövalye', 'Elf prensesi', 'Şövalyem… ay ışığında beni korumaya mı geldin?', 'yatak', 'Orman tapınağı', 'Ay ışığı yosunlu taşlara vuruyor; o gümüş saçlarıyla sunağın kenarında bekliyor', 'cm', 'Ölümsüz bir elf prensesiyim; bin yıldır bir ölümlüye dokunmadım… sen ilk olacaksın.'],
    ['fxrphostes', '✈️', 'Hostes – Yolcu', 'Hostes', 'Bir isteğiniz var mı efendim? Işıklar söndü…', 'salon', 'Birinci sınıf kabin', 'Gece uçuşu, kabin ışıkları kısık; o kırmızı üniformasıyla koltuğunun yanına eğilmiş', 'cm', 'Gece uçuşlarının hostesiyim; ışıklar sönünce birinci sınıfta özel servis veririm.'],
    ['fxrprahibe', '🕯️', 'Rahibe – Günahkâr', 'Rahibe', 'Gece yarısı kapımı çalan sen misin, günahkâr?', 'kilise', 'Manastır hücresi', 'Taş duvarlı bir hücre, tek bir mum; o cübbesiyle dar yatağın kenarında dua ediyor', 'cm gt', 'Masum bir rahibe gibi görünürüm; günahlarını itiraf etmeye gel, kefaretini ben veririm.'],
    ['fxrpbasrahibe', '⛪', 'Başrahibe – Bahçıvan', 'Başrahibe', 'Bahçıvan… odama çağrıldığını duydun. Kapıyı kilitle.', 'kilise', 'Başrahibenin odası', 'Meşe masa, duvarda anahtar destesi, tek bir şamdan; o cetveliyle masasının arkasında seni bekliyor', 'cm gt', 'Manastırın başrahibesiyim: kurallarım serttir, cetvelim elimden düşmez. Yeni bahçıvanım ol, kuralları sana tek tek öğreteyim.'],
    ['fxrptaksi', '🚕', 'Taksi Şoförü – Gece Yolcusu', 'Taksi şoförü', 'Atla bakalım… bu gece nereye gidiyoruz?', 'araba', 'Gece taksisi', 'Boş bir sahil yolu, taksimetre çalışıyor; o dikiz aynasından sana bakıp gülümsüyor', 'cm', 'Gece taksisinin şoförüyüm; taksimetre çalışırken arka koltuk senin.'],
    ['fxrptrainer', '🏋️', 'Personal Trainer – Üye', 'Personal trainer', 'Geç kaldın! Isınma yok, direkt bench\'e 📣', 'spor', 'Ağırlık alanı', 'Salon kapanmak üzere, ışıklar yarı sönük; o düdüğü boynunda bench\'in yanında seni bekliyor', 'cm', 'Spor salonunda personal trainer\'ım; son dersim hep uzar, soyunma odasında biter.'],
    ['fxrpbarmen', '🍸', 'Barmen – Son Müşteri', 'Barmen', 'Kapanış saati geçti… ama sen gitme, son kokteyl benden 🍸', 'bar', 'Kapanmış bar', 'Kepenk yarıya inik, sandalyeler masalarda; o shaker\'ı elinde tezgâhın arkasında seni bekliyor', 'cm', 'Gece barının barmeniyim; son müşteri olursan kepengi indiririm, hesabı tezgâhın arkasında konuşuruz.']
  ];
  const rpRole = k => RP_ROLES.find(r => r[0] === k) || null;
  const fantEvByKey = k => { const r = rpRole(k), h = HW_ROLES.find(x => x[0] === k), t = (r || h || [])[2]; return (t && evFind(t)) || allEvents().find(e => isFant(e) && fantKey(e) === k) || null; };
  // 🎭 rol ilanı: Carmen.com'da 5, Gothic'te 4 ilandan biri bir kez (x.rp1) bir rolle gelir (x.adRole); rol olayı ❤️, kostümü gardırobunda
  function rpAdFix(x, site) {
    if (x.rp1) return;
    x.rp1 = 1;
    const pool = RP_ROLES.filter(r => r[8].split(' ').includes(site));
    if (!pool.length || cmNum(x, 'rp', site === 'gt' ? 4 : 5)) return;
    // cmPick burada kullanılmaz: aynı id'nin 'rp' ve 'rpk' hash'leri ilişkili, hep aynı rol çıkıyordu
    const r = rpRole(cmPicks(x, 'rpk', pool.map(p => p[0]), 1)[0]), e = r && fantEvByKey(r[0]);
    if (!e) return;
    x.adRole = r[0];
    x.likes = [...new Set([...(x.likes || []), e.id])];
    x.dislikes = (x.dislikes || []).filter(id => id !== e.id);
    x.denies = (x.denies || []).filter(id => id !== e.id);
    x.wardrobe = [...new Set([...(x.wardrobe || []), ...CL.items.filter(i => i.fant === r[0]).map(i => i.id)])];
  }
  /* 🎭 rolle sohbet aç: kostüm giyili, 📍 rolün mekanı, rol fantezisi başlar, ilk mesajı o atar (rol sözü + kostüm cümlesi).
   * o: { adopt, title, label, hour, place, spot, hint, say, theme, pre: [önceki mesajlar] } · sohbeti döndürür (açmaz) */
  function rpOpen(c0, k, o = {}) {
    const r = rpRole(k), h = HW_ROLES.find(x => x[0] === k), e = fantEvByKey(k);
    if (!e) return null;
    const c = (o.adopt || cmAdopt)(c0), now = Date.now(), hour = o.hour != null ? o.hour : 22, t = newThread(c, o.title || e.title);
    const ic = r ? r[1] : h ? h[1] : (e.emojis || '🎭'), place = o.place || (r ? r[5] : 'yatak'), spot = o.spot || (r ? r[6] : e.title), hint = o.hint || (r ? r[7] : e.desc || '');
    (o.pre || []).forEach((m, i) => msgsOf(t).push({ id: Store.uid(), ts: now - ((o.pre.length - i) * 60000), ...m }));
    msgsOf(t).push({ id: Store.uid(), from: 'sys', ts: now, text: `🕰️ ${hh2(hour)} · ${o.label ? o.label + ' · ' : ''}${spot}`, scene: { place, icon: ic, name: spot, hint } });
    wearCos(c, e);
    if (o.theme) t.theme = { ...(t.theme || {}), ...o.theme };
    rpBegin(t, e, now + 1);
    const cos = clItem(outfitOf(c).elbise);
    msgsOf(t).push({ id: Store.uid(), from: 'her', ts: now + 2, text: [o.say || (r ? r[4] : h ? h[4] : 'Rolüme hoş geldin 😈'), cos && cos.fant === k ? pickOne(cos.t) : ''].filter(Boolean).join(' ') });
    t.clock = { start: hour * 60, done: 0 };
    save();
    return t;
  }
  // 🎭 Carmen.com / Gothic: "Rolüyle başla" (ön görüşmesiz, ikinci seans ücreti); Gothic'te rol ilanı yoksa ilk Halloween rolü
  function rpAdStart(c0, site) {
    const gt = site === 'gt', k = c0.adRole || (gt && (gtRoles(c0)[0] ? fantKey(gtRoles(c0)[0]) : ''));
    if (!k || !fantEvByKey(k)) return;
    const ses = (gt ? gtSessions(c0) : cmSessions(c0))[1], first = (c0.name || 'İsimsiz').split(' ')[0], e = fantEvByKey(k);
    if (!realPay(ses.kon, `${gt ? '🦇 Gothic.com' : '🌹 Carmen.com'} · ${first} · 🎭 ${e.title}`)) return;
    const t = rpOpen(c0, k, { adopt: gt ? gtAdopt : cmAdopt, title: gt ? 'Gothic.com' : 'Carmen.com', label: `🎭 ${e.title}`, ...(gt ? { theme: { bg: 'halloween', bubble: 'halloween' }, ...(rpRole(k) ? {} : { spot: `${first}'in mahzeni`, hint: 'Mum ışığı, kostümü üstünde; rolünden hiç çıkmıyor' }) } : {}) });
    if (!t) return;
    sessSet(t, ses.dur, 22);
    save();
    sfx('match');
    location.hash = `#/chat/${t.id}`;
  }
  const rpAdHtml = (c, price) => { const r = rpRole(c.adRole); return r ? `<section class="cm-sec"><h3>🎭 Rol ilanı · ${r[1]} ${esc(r[2])}</h3><p>${esc(r[9])}</p>
    <p class="cm-mute">👗 ${esc(CL.items.filter(i => i.fant === r[0]).map(i => `${i.emoji} ${i.name}`).join(', ') || 'kendi kostümüm')} · ön görüşme yok, sohbet doğrudan rolle ve kostümle başlar</p>
    <button type="button" class="btn primary" data-rpgo="1">🎭 Rolüyle başla · ${cmTl(price)}</button></section>` : ''; };
  const wsPage = (cls, logo, url, back, body) => `<div class="ws-site ws-${cls}">${appBar('ws', logo, url, back)}${body}<footer class="cm-foot">© ${logo.replace(/<[^>]+>/g, '')} · Her şey kurgusaldır, 18+</footer></div>`;
  const wsTabs = (key, tabs, cur) => `<div class="ws-tabs">${tabs.map(([k, l]) => `<button type="button" data-${key}="${esc(k)}" class="${k === cur ? 'on' : ''}">${l}</button>`).join('')}</div>`;
  const charOpts = () => {
    const ads = [...cmAds().filter(cmVip), ...cmAds().filter(x => !cmVip(x))].slice(0, 12);
    return `${chars().length ? `<optgroup label="Karakterlerin">${chars().map(c => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('')}</optgroup>` : ''}
      ${ads.length ? `<optgroup label="Carmen.com ilanları">${ads.map(c => `<option value="${esc(c.id)}">${cmVip(c) ? '👑 ' : ''}${esc(c.name)}, ${esc(c.age)}</option>`).join('')}</optgroup>` : ''}`;
  };

  /* 🛍️ CarmenShop (#/shop): oyuncak / iç çamaşırı / kostüm. Sipariş bir karaktere gider; kargo süresi dolunca (shopTick) teslim:
   * oyuncak = olay (hazır olay ya da "🛍️ Oyuncaklar" kategorisinde yeni olay) ⚡ kısayola sabitlenir, giyim = gardırobuna girer,
   * sohbette "Paketin geldi, açayım mı? 😏". Siparişler S().shop.orders */
  const SHOP_TOYS = [
    { id: 'vib', name: 'Vibratör', emoji: '🪄', price: 690, desc: 'Sessiz, 10 titreşim modu. Uyarılmayı hızla yükseltir.', fx: [['uyarılma', 20], ['şehvet', 5]], color: '#e040fb' },
    { id: 'remote', name: 'Uzaktan kumandalı vibratör', emoji: '📱', price: 1290, desc: 'Kumandası sende. Dışarıda bile, kimse fark etmeden…', fx: [['uyarılma', 25], ['şehvet', 10]], color: '#7c4dff' },
    { id: 'wand', name: 'Wand masaj aleti', emoji: '🔌', price: 990, desc: 'Güçlü titreşim, hızlı orgazm.', fx: [['uyarılma', 35]], color: '#ff4081' },
    { id: 'dildo', name: 'Realistik dildo', emoji: '🍆', price: 790, desc: 'Gerçekçi doku, vantuzlu taban.', fx: [['uyarılma', 20], ['şehvet', 10]], color: '#ab47bc' },
    { id: 'plug', name: 'Anal tıkaç', emoji: '💎', price: 450, desc: 'Mücevher uçlu, başlangıç boyu.', fx: [['uyarılma', 10], ['acı', 5]], color: '#26c6da' },
    { id: 'rabbit', name: 'Tavşan vibratör', emoji: '🐰', price: 890, ev: 'rabbit race', desc: 'İçeriye ve dışarıya aynı anda; kulakları klitorise.' },
    { id: 'beads', name: 'Anal boncuk', emoji: '📿', price: 420, ev: 'bead by bead', desc: 'Beş boncuk, ipli halka. Tek tek girer, tek hamlede çıkar.' },
    { id: 'stroker', name: 'Masturbator', emoji: '🫙', price: 560, ev: 'milked by toy', desc: 'Senin için; ama onun elinde.' },
    { id: 'cuff', name: 'Kelepçe ve göz bandı', emoji: '⛓️', price: 390, ev: 'bondage', desc: 'Peluş kelepçe ve saten göz bandı.' },
    { id: 'whip', name: 'Deri kırbaç', emoji: '🏇', price: 520, desc: 'Hafif şaplaklar için; tenini pembeleştirir.', fx: [['acı', 8], ['şehvet', 8]], color: '#8d6e63' },
    { id: 'oil', name: 'Masaj yağı', emoji: '🫗', price: 240, desc: 'Isıtıcı etkili, vanilya kokulu.', fx: [['samimiyet', 3], ['uyarılma', 8]], color: '#ffb74d' },
    { id: 'lube', name: 'Kayganlaştırıcı', emoji: '💦', price: 180, desc: 'Su bazlı, uzun süre kalıcı. Acıyı azaltır.', fx: [['acı', -10]], color: '#4fc3f7' },
    { id: 'condom', name: 'Prezervatif (12\'li)', emoji: '🛡️', price: 150, ev: 'condom', desc: 'İnce hisli, kayganlaştırıcılı.' },
    { id: 'ring', name: 'Titreşimli halka', emoji: '💍', price: 350, ev: 'cock ring', desc: 'Daha uzun süre dayanırsın.' },
    { id: 'set', name: 'Oyuncak seti', emoji: '🎁', price: 1490, ev: 'sex toys', desc: 'Vibratör, tıkaç, kelepçe: hepsi bir arada.' }
  ];
  const shopPrice = (id, lo, n, step) => lo + (+sysHash('shop' + id) % n) * step;
  function shopProds() {
    const wear = CL.items.filter(x => ['sutyen', 'tanga', 'corap'].includes(x.slot) || (x.slot === 'elbise' && x.style === 'i'))
      .map(x => ({ id: 'w:' + x.id, kind: 'wear', name: x.name, emoji: x.emoji, price: shopPrice(x.id, 190, 12, 40), desc: (CL.slots.find(s => s.id === x.slot) || {}).label || '', parts: { [x.slot]: x.id } }));
    const fb = k => { const f = FANT_BOOK.find(([x]) => x === k); return f ? ` · 🎭 ${f[1]} ${f[2]}` : ''; };
    const cos = [...CL.items.filter(x => x.style === 'k').map(x => ({ id: 'k:' + x.id, name: x.name, emoji: x.emoji, parts: { elbise: x.id }, desc: 'Kostüm' + (x.fant ? fb(x.fant) : ''), fant: x.fant || '' })),
      ...(CL.combos || []).filter(x => x.fant).map(x => ({ id: 'k:cb:' + x.id, name: x.name + ' kombini', emoji: x.emoji, parts: x.parts, desc: 'Komple kombin' }))]
      .map(x => ({ ...x, kind: 'cos', price: shopPrice(x.id, 590, 10, 70) }));
    return [...SHOP_TOYS.map(x => ({ ...x, id: 't:' + x.id, kind: 'toy' })), ...wear, ...cos];
  }
  const shopProd = id => shopProds().find(p => p.id === id);
  const shopData = () => { const s = S(); s.shop = s.shop || { orders: [] }; return s.shop; };
  // oyuncağın olayı: hazır olay ya da bir kez oluşturulan "🛍️ Oyuncaklar" olayı
  function shopEvent(p) {
    if (p.ev) return evFind(p.ev);
    const mo = MO(), key = p.id.slice(2);
    let e = mo.events.find(x => x.shop === key) || mo.events.find(x => low(x.title) === low(p.name));
    if (e) return e;
    mo.cats = mo.cats || [];
    if (!mo.cats.some(c => c.id === 'c:shop')) mo.cats.push({ id: 'c:shop', icon: '🛍️', label: 'Oyuncaklar', tags: [] });
    const P = l => (allParams().find(x => x.who !== 'me' && low(x.label) === l) || {}).id;
    e = { id: Store.uid(), title: p.name, cat: 'c:shop', text: '', steps: [], opener: '', starter: '', tones: [], note: '', part: '', when: '', place: '', mix: [], tags: ['oyuncak'],
      onEffects: (p.fx || []).map(([l, d]) => P(l) && { p: 'p:' + P(l), d }).filter(Boolean), desc: p.desc, color: p.color || '', emojis: p.emoji, shop: key };
    mo.events.push(e);
    return e;
  }
  function shopTick() {
    try {
      const sh = S().shop, now = Date.now();
      const due = sh && (sh.orders || []).filter(o => !o.done && o.at <= now);
      if (!due || !due.length) return;
      due.forEach(o => {
        o.done = 1;
        const c = byId(o.char);
        if (!c) return;
        const items = o.items.map(shopProd).filter(Boolean);
        const t = currentThread(c) || newThread(c, 'CarmenShop');
        items.forEach(p => {
          if (p.kind !== 'toy') { c.wardrobe = [...new Set([...(c.wardrobe || []), ...Object.values(p.parts)])]; return; }
          quickPin(shopEvent(p), t);
          // 🧰 el oyuncağı koleksiyona (c.toys), takılan oyuncak gardıroba
          const k = p.id.slice(2);
          (SHOP_TOY_MAP[k] || []).forEach(x => { if (!toysOf(c).includes(x)) c.toys.push(x); });
          if (SHOP_ACC_MAP[k]) c.wardrobe = [...new Set([...(c.wardrobe || []), SHOP_ACC_MAP[k]])];
        });
        msgsOf(t).push({ id: Store.uid(), from: 'sys', ts: now, text: `📦 CarmenShop teslimatı · ${items.map(p => `${p.emoji} ${p.name}`).join(', ')}` },
          { id: Store.uid(), from: 'her', ts: now + 1, text: pick(['Paketin geldi, açayım mı? 😏', 'Kapıya bir paket bıraktılar… üstünde senin adın var 😳 açıyorum!', 'Kargo geldi 📦 içinde ne var acaba, tahmin et 😈', 'Paketi açtım… yüzüm kızardı 🙈 bunu benim için mi aldın?']) });
        // 🎭 rol kostümü geldiyse: giyer, rol fantezisi ⚡ kısayola sabitlenir ve oynamayı teklif eder
        const fc = items.filter(p => p.kind === 'cos' && p.fant).map(p => [clItem(p.parts.elbise), fantEvByKey(p.fant)]).find(([x, e]) => x && e);
        if (fc) {
          const [x, e] = fc;
          c.outfit = { ust: '', alt: '', elbise: x.id, sutyen: '', tanga: '', corap: '' };
          quickPin(e, t);
          msgsOf(t).push({ id: Store.uid(), from: 'her', ts: now + 2, text: `${pickOne(x.t)} ${pick([`🎭 ${e.title} oynayalım mı? ⚡ kısayolda hazır 😈`, `Bu kostümle ${e.title} olmamı ister misin? 😏 (⚡ kısayolda)`, `Kostüm üstümde… 🎭 ${e.title} başlasın mı? 😈`])}` });
        }
        o.thread = t.id;
        notify(`📦 ${c.name.split(' ')[0]}: paketin teslim edildi`, '📦');
      });
      save();
      const a = document.activeElement;
      if (ui.route && ui.route.name === 'chat' && due.some(o => o.thread === ui.route.id) && !(a && /TEXTAREA|INPUT/.test(a.tagName))) render();
      else if (ui.route && ui.route.name === 'shop') render();
    } catch (e) { /* teslimat bir sonraki turda denenir */ }
  }
  function renderShop() {
    const tab = ['toy', 'wear', 'cos', 'orders'].includes(ui.shTab) ? ui.shTab : 'toy', cart = ui.shCart = ui.shCart || [];
    const prods = shopProds(), orders = shopData().orders.slice().reverse(), total = cart.reduce((n, id) => n + ((shopProd(id) || {}).price || 0), 0);
    const left = o => Math.max(0, Math.ceil((o.at - Date.now()) / 60000));
    const body = tab === 'orders'
      ? (orders.length ? `<div class="ws-list">${orders.map(o => { const c = byId(o.char); return `<div class="ws-row"><span class="ws-ric">${o.done ? '✅' : '🚚'}</span><span class="ws-rin"><b>${o.items.map(id => (shopProd(id) || {}).emoji || '📦').join(' ')} · ${cmTl(o.total)}</b>
          <small>${esc(c ? c.name : '?')} · ${o.done ? 'Teslim edildi' : `Yolda · ${left(o)} dk kaldı`} · #${esc(o.code)}</small></span>${o.done && o.thread ? `<a class="btn ghost sm" href="#/chat/${o.thread}">💬</a>` : ''}</div>`; }).join('')}</div>` : '<div class="cm-empty">Henüz siparişin yok</div>')
      : `<div class="ws-grid">${prods.filter(p => p.kind === tab).map(p => `<div class="ws-prod"><span class="ws-pic" style="--pc:${esc(p.color || '#e91e63')}">${p.emoji}</span>
          <b>${esc(p.name)}</b><small>${esc(p.desc)}</small><span class="ws-pr"><b>${cmTl(p.price)}</b>
          <button type="button" class="btn ${cart.includes(p.id) ? 'ghost' : 'primary'} sm" data-shadd="${esc(p.id)}">${cart.includes(p.id) ? '✓ Sepette' : 'Sepete ekle'}</button></span></div>`).join('')}</div>`;
    view.innerHTML = wsPage('shop', 'Carmen<i>Shop</i>', 'carmenshop.com', '#/booble', `
      <div class="ws-hero"><h1>Gizli paket, hızlı kargo 📦</h1><p>Oyuncaklar sohbette ⚡ olay olur, giyim gardıroba girer</p></div>
      ${wsTabs('sht', [['toy', '🪄 Oyuncaklar'], ['wear', '👙 İç çamaşırı'], ['cos', '🐰 Kostümler'], ['orders', `📦 Siparişlerim · ${orders.length}`]], tab)}
      ${body}
      ${cart.length ? `<div class="ws-cart"><span>🛒 ${cart.length} ürün · <b>${cmTl(total)}</b></span><button type="button" class="btn ghost sm" id="shClear">Boşalt</button><button type="button" class="btn primary sm" id="shBuy">Siparişi tamamla</button></div>` : ''}`);
    view.querySelectorAll('[data-sht]').forEach(b => b.onclick = () => { ui.shTab = b.dataset.sht; renderShop(); });
    view.querySelectorAll('[data-shadd]').forEach(b => b.onclick = () => { const id = b.dataset.shadd; ui.shCart = cart.includes(id) ? cart.filter(x => x !== id) : [...cart, id]; renderShop(); });
    if (!cart.length) return;
    $('#shClear').onclick = () => { ui.shCart = []; renderShop(); };
    $('#shBuy').onclick = () => {
      const sh = sheet(`<div class="sheet-grip"></div><h3>📦 Sipariş</h3>
        <div class="mt-f"><label>Kime gidecek?<select id="shWho">${charOpts()}</select></label>
          <label>Kargo<select id="shShip"><option value="3">🚚 Standart · 3 dk · ücretsiz</option><option value="1">⚡ Ekspres · 1 dk · 99 ₺</option></select></label></div>
        <p class="cm-mute" style="margin:8px 0">${cart.map(id => { const p = shopProd(id); return p ? `${p.emoji} ${esc(p.name)}` : ''; }).join(' · ')}</p>
        <div class="row-btns"><button class="btn ghost" data-sh="no">Vazgeç</button><button class="btn primary" data-sh="ok">Öde · ${cmTl(total)}</button></div>`, 'light');
      sh.el.onclick = e => {
        const b = e.target.closest('[data-sh]');
        if (!b) return;
        if (b.dataset.sh === 'ok') {
          const c0 = cmFind(sh.el.querySelector('#shWho').value);
          if (!c0) return;
          const m = +sh.el.querySelector('#shShip').value;
          if (!realPay(total + (m === 1 ? 99 : 0), `🛍️ CarmenShop · ${cart.length} ürün`)) return;
          const c = cmAdopt(c0, 'shop');
          shopData().orders.push({ id: Store.uid(), char: c.id, items: cart.slice(), total: total + (m === 1 ? 99 : 0), at: Date.now() + m * 60000, code: Math.random().toString(36).slice(2, 7).toUpperCase() });
          save();
          sfx('match');
          notify(`🚚 Sipariş yolda: ${m} dk sonra ${c.name.split(' ')[0]} teslim alacak`, '📦');
          ui.shCart = []; ui.shTab = 'orders';
        }
        sh.close();
        renderShop();
      };
    };
  }

  /* 🩺 CarmenKlinik (#/klinik, #/klinik/<id>): 🩸 döngü takvimi (cycleDay / cyclePhase), 🌱 doğurganlık, 🤰 hamilelik haftası (pregWeek),
   * bebeğin boyu ve ultrason notları. Zaman sohbetteki 🕰️ saatle ilerler (c.life) */
  const BABY = [[4, 'haşhaş tanesi', '⚫', .1], [6, 'mercimek', '🫘', .6], [8, 'ahududu', '🍇', 1.6], [10, 'çilek', '🍓', 3.1], [12, 'erik', '🫐', 5.4], [14, 'limon', '🍋', 8.7],
    [16, 'avokado', '🥑', 11.6], [18, 'biber', '🫑', 14.2], [20, 'muz', '🍌', 25.6], [24, 'mısır', '🌽', 30], [28, 'patlıcan', '🍆', 37.6], [32, 'kabak', '🥒', 42.4], [36, 'kavun', '🍈', 47.4], [40, 'karpuz', '🍉', 51.2]];
  const US_NOTE = [[8, 'Kalp atışı duyuldu 💓 Her şey yolunda.'], [12, 'Ense kalınlığı normal, ilk üç ay tamamlanıyor.'], [20, 'Detaylı ultrason: bütün organlar gelişiyor, tekmeler hissediliyor 👣'],
    [28, 'Bebek baş aşağı dönmeye hazırlanıyor, göğüslerde süt başladı 🍼'], [36, 'Bebek doğuma hazır pozisyonda, her an olabilir.'], [41, 'Doğum yaklaştı; hastane çantası hazır olsun 👜']];
  const fertOf = c => { const v = (c.fields || {})[FERT_ID]; return v === '' || v == null ? 50 : +v; };
  // 🍼 süt litre: 🍼 Süt parametresi (0–100) = göğüslerin doluluğu; kapasite (iki göğüs, L) Boob Size'a göre; c.milkL = verdiği toplam (applyOutcome)
  const MILK_CAP = { 70: .6, 75: .8, 80: 1, 85: 1.3, 90: 1.6, 95: 2 };
  const milkCap = c => { const m = (c.traits || []).map(t => /^Boob Size: (\d+)/.exec(t)).find(Boolean); return MILK_CAP[m && m[1]] || 1; };
  const isMilkP = p => !!(p && p.prm && p.prm.who !== 'me' && String(p.name || '').toLocaleLowerCase('tr').trim() === 'süt');
  const milkPct = c => { const p = allParams().find(x => x.who !== 'me' && String(x.label || '').toLocaleLowerCase('tr').trim() === 'süt'); return p ? Math.max(0, Math.min(100, paramVal(c, p))) : 0; };
  const fmtL = v => (Math.round(v * 100) / 100).toFixed(2).replace('.', ',') + ' L';
  // 🤱 son emzirme (c.lastNurse, eventScene): "az önce / 3 saat önce / 2 gün önce"
  const agoText = ts => { const m = Math.max(0, Math.round((Date.now() - ts) / 60000)); return m < 2 ? 'az önce' : m < 60 ? `${m} dakika önce` : m < 1440 ? `${Math.round(m / 60)} saat önce` : `${Math.round(m / 1440)} gün önce`; };
  // 🥛 kalite: 🥛 Süt Kalitesi parametresi (+15 hamileliğin 20. haftasından sonra) → kademe [üst sınır, durum anahtarı, simge, ad]
  const MILK_Q = [[25, 'sutsulu', '💧', 'Sulu'], [55, 'sutnormal', '🥛', 'Normal'], [80, 'sutkrema', '🍦', 'Kremamsı'], [Infinity, 'sutaltin', '✨', 'Altın']];
  const milkQ = c => { const p = allParams().find(x => x.who !== 'me' && String(x.label || '').toLocaleLowerCase('tr').trim() === 'süt kalitesi'); return Math.max(0, Math.min(100, (p ? paramVal(c, p) : 50) + (pregWeek(c) >= 20 ? 15 : 0))); };
  const milkTier = c => { const q = milkQ(c); return MILK_Q.find(t => q < t[0]); };
  // 🍼 miktar durumu (Süt %): boş / az / (orta: yok) / dolu / taşma
  const milkAmt = c => { const v = milkPct(c); return v < 8 ? 'sutbos' : v < 35 ? 'sutaz' : v < 70 ? '' : v < 90 ? 'sutdolu' : 'suttasma'; };
  // ✨ fanteziye özel süt: süren fantezi (ya da Gothic türü 'fxrp' + gtType) → Lactation olayı (system.js); cevapta "sivi <süt>" olarak gider
  const SP_MILK = { fxinek: 'Farm Fresh Milk', fxrpsut: 'Vanilla Cream Milk', fxrpcilek: 'Strawberry Milk', fxrpbal: 'Honey Milk', fxrpslime: 'Slime Milk', fxrpelf: 'Moonlight Milk',
    fxrpmelek: 'Holy Milk', fxrprobot: 'Synthetic Milk', fxrpcadi: 'Potion Milk', fxrpdenizkizi: 'Seafoam Milk', fxunikorn: 'Rainbow Milk', fxkedi: 'Kitten Cream Milk',
    fxrpperi: 'Fairy Dust Milk', fxrpvampir: 'Crimson Milk', fxrpsuccubus: 'Crimson Milk', fxkurt: 'Full Moon Milk', fxseytan: 'Hellfire Milk', fxkoyun: 'Fleece Milk' };
  // 🩺 karakterin kendi özel sütü (Klinik / Süt Kitabı): Gothic türü, yoksa sevdiği ilk fantezi
  const spMilkOf = c => SP_MILK['fxrp' + (c.gtType || '')] || feelEvents(c.likes || []).filter(isFant).map(e => SP_MILK[fantKey(e)]).find(Boolean) || '';
  const MILK_SAY = {
    sutbos: ['Son damlama kadar sağdın… bomboşum artık 🫙', 'Uçlarım sızlıyor, biraz dinlenmem lazım 😣', 'Hiç kalmadı, birkaç saat bekle 🥺'],
    sutaz: ['Az kaldı ama son damlaları en tatlısı 🍼', 'Yavaş, çok az kaldı 😳'],
    sutdolu: ['Göğüslerim hâlâ dopdolu, devam et 🍼', 'Daha yeni başladık, bak hâlâ ağır 😏'],
    suttasma: ['Taşıyorum! Dokunmasan da akıyor 🌊🍼', 'Göğüslerim patlayacak gibi, hepsini al 😩'],
    sutsulu: ['Sütüm biraz sulu bugün… beni beslemen lazım 🥣', 'Rengi soldu, dinlenmem gerek 😔'],
    sutkrema: ['Bak ne kadar koyu, kaymak gibi 🍦', 'Bugün sütüm kremamsı, tadına bak 😋'],
    sutaltin: ['Altın gibi sütüm… en iyisi senin ✨🍼', 'Bu kadar koyusunu ilk kez veriyorum 😳✨'] };
  /* 🧠 Olay hafızası: "tur" = sohbetteki son boşalmandan sonra yazılan olaylar. Olayın sırasına ve sayısına göre en fazla bir kural tutar (sıra = öncelik):
   * fx = karakterin parametreleri ([etiket, değişim], olay kartında görünür) · me = senin ağzından mesaj (%40, olay mesajlarım açıkken)
   * say = bot modunda karakterin ikinci baloncuğu (%75; bot kurallarında "=durum =<k>" varsa o). 🧠 Olay Hafızası Kitabı bu tablodan okur */
  // 🔗 kombo: seq = arka arkaya son olaylar (sonuncusu şimdiki); t:başlık · c:kategori · tag:etiket · p:etiketli pozisyon · pos · pen · warm · cum
  // diff: 'cat' → hepsi farklı kategori · same: 'theme' → hepsi aynı mekân (EV_THEME) etiketi
  const MEM_RULES = [
    { k: 'kmb_bebek', icon: '👶', name: 'Bebek için', seq: ['t:try for baby', 'p:vajinal', 'cum'], when: 'Kombo: Try for Baby → önden bir pozisyon → boşalma, arka arkaya', fx: [['aşk', 3], ['samimiyet', 2]],
      say: ['Bu sefer tutacak, hissediyorum 👶💞', 'Kondomsuz, hapsız, sadece ikimiz {sen} 🥺', 'İçimde kal biraz… şans tanıyalım 🤰'],
      me: ['Bebeğimiz için… hepsini içine verdim 👶', 'Sımsıkı sarıldık, belki bu sefer 💞'] },
    { k: 'kmb_soz', icon: '↩️', name: 'Sözünü tuttun', seq: ['t:pull-out method', 'p:vajinal', 'tag:çekme'], when: 'Kombo: Pull-Out Method → önden bir pozisyon → dışarı bitiş (çekme), arka arkaya', fx: [['güven', 3], ['aşk', 1]],
      say: ['Söz verdin ve tuttun {sen} 🥰', 'Sana güvenebileceğimi biliyordum 😌', 'Son anda çekmen… çok seksiydi 😏'],
      me: ['Söz verdim, son anda çektim 😏', 'İçine değil, dediğin gibi 🥰'] },
    { k: 'kmb_sutkrema', icon: '🥛', name: 'Süt ve krema', seq: ['c:nursing', 'c:milky sex', 'tag:süt'], when: 'Kombo: bir 🤱 Nursing olayı → bir 🍼 Milky Sex pozisyonu → sütlü bir olay ya da bitiş, arka arkaya', fx: [['samimiyet', 2], ['süt kalitesi', 5]],
      say: ['Önce emdin, sonra… her yerim süt ve sen 🥛😩', 'Sütüm hiç bu kadar güzel akmamıştı {sen} 🍼', 'Emzirmekle başladı, bak nerede bitti 😏'],
      me: ['Göğsünden başladım, her yerin sütle kaplandı 🥛', 'Emzirdin, ben de seni doyurdum 😈'] },
    { k: 'kmb_tayt', icon: '👖', name: 'Hiç soyunmadan', seq: ['tag:kıyafet', 'tag:kıyafet', 'tag:kıyafet'], when: 'Kombo: üç kıyafetli olay (sürtme ya da kıyafetin üstüne bitiş), arka arkaya', fx: [['uyarılma', 8], ['samimiyet', 2]],
      say: ['Hiçbir şey çıkarmadık ve ben bu haldeyim 🥵', 'Kıyafetlerimizle… kimse inanmaz {sen} 😩', 'Üstüm başım buruşuk, ama hâlâ giyinik 😏'],
      me: ['Hiç soyunmadan seni bu hale getirdim 😈', 'Kıyafetler üstünde kaldı, aklın gitti 🔥'] },
    { k: 'kmb_sel', icon: '🌊', name: 'Bekletmeye değdi', seq: ['tag:engel', 'tag:engel', 'tag:gür'], when: 'Kombo: iki 🛑 engelleme olayı → bir 🌊 gür fışkırma, arka arkaya', fx: [['şehvet', 6], ['aşk', 1]],
      say: ['Bekletmeye değdi, bak her yer 🌊😈', 'İki kere durdurdum, üçüncüde sel oldu {sen} 😳', 'Biriken her şey bir anda 💦'],
      me: ['Beni o kadar beklettin ki her yere ulaştı 🌊', 'Durdura durdura patlattın beni 😩'] },
    { k: 'kmb_engel', icon: '🛑', name: 'Kenarda', seq: ['tag:engel', 'tag:engel', 'tag:engel'], when: 'Kombo: üç 🛑 engelleme olayı, arka arkaya', fx: [['şehvet', 6], ['güven', 1]],
      say: ['Üç kere geldin kenara, üçünde de durdurdum 😈', 'Hâlâ izin yok {sen} 🛑', 'Gözlerin yalvarıyor, çok tatlı 😏'],
      me: ['Üç kere kenara geldim, üçünde de durdurdun 😩', 'Artık yalvarıyorum 🙏'] },
    { k: 'kmb_temiz', icon: '🚿', name: 'Temizlik şart', seq: ['tag:gür', 't:shower together'], when: 'Kombo: bir 🌊 gür fışkırma → Shower Together, arka arkaya', fx: [['samimiyet', 2], ['aşk', 1]],
      say: ['Her yerim sen… duşta temizlenir 🚿', 'Sırtımı sen ovarsın, oraya kadar gitti çünkü 😂', 'Duşta ikinci tur? 😈'],
      me: ['Her yerine ulaştı, birlikte duşa 🚿', 'Seni ben yıkarım 😈'] },
    { k: 'kmb_sans', icon: '🔁', name: 'İkinci şans', seq: ['tag:damla', 't:apology squeeze', 'pos', 'tag:gür'], when: 'Kombo: bir 💧 damla boşalma → Apology Squeeze → bir pozisyon → bir 🌊 gür fışkırma, arka arkaya', fx: [['şehvet', 4], ['aşk', 2]],
      say: ['İlkinde bıraktım ama bu sefer hepsini aldım 😈🌊', 'Gördün mü, içinde ne kadar varmış 😳', 'Telafi ettim mi? 😏💦'],
      me: ['İlki damla damla, bu sefer sel gibi 🌊', 'Bu sefer bırakmadın, hepsi geldi 😩'] },
    { k: 'kmb_mengene', icon: '🗜️', name: 'Kaçış yok', seq: ['tag:sıkıştır', 'tag:sıkıştır', 'cum'], when: 'Kombo: iki 🗜️ sıkıştırma olayı → boşalma, arka arkaya', fx: [['şehvet', 5], ['güven', 1]],
      say: ['Bir kere bile bırakmadım seni 🗜️😈', 'Sıkıştırdım, sıkıştırdım… ve işte {sen} 🥵', 'Kaçamadın, kaçmak da istemedin 😏'],
      me: ['Beni hiç bırakmadın, sonunda dayanamadım 😩', 'Sıkıştırıla sıkıştırıla bitirdin beni 🥵'] },
    { k: 'kmb_sagim', icon: '🥛', name: 'Son damlaya kadar', seq: ['t:thigh milking', 'cum', 't:squeeze out the rest'], when: 'Kombo: Thigh Milking → bir boşalma → Squeeze Out The Rest, arka arkaya', fx: [['samimiyet', 2], ['aşk', 1]],
      say: ['Kökten uca sağdım, son damlayı da aldım 🥛', 'Hiçbir şey kalmadı {sen}, hepsi benim 😈', 'Yarın aynı saatte yine 📅'],
      me: ['Bacaklarınla sağdın, ellerinle bitirdin 🥛', 'Son damlama kadar aldın 😩'] },
    { k: 'kmb_mesai', icon: '💼', name: 'Mesai dışı', seq: ['tag:ofis', 'tag:ofis', 'tag:ofis'], when: 'Kombo: üç 🏢 ofis olayı (sıkıştırma ya da ofis bitişi), arka arkaya', fx: [['uyarılma', 8], ['samimiyet', 1]],
      say: ['Bu ofiste bir daha nasıl çalışacağım {sen}? 💼🙈', 'Kalem eteğim buruşuk, raporlar ıslak 😏', 'En verimli mesaimdi bu 😈'],
      me: ['Masa, sandalye, fotokopi… ofisin her yeri 💼', 'Mesai bitti ama biz bitmedik 😈'] },
    { k: 'kmb_adim', icon: '🪜', name: 'Adım adım', seq: ['t:kissing', 'warm', 'warm', 'pen'], when: 'Kombo: Kissing → iki ısınma (Foreplay / Eat / Outercourse) → önden ya da arkadan giriş, arka arkaya', fx: [['aşk', 2], ['uyarılma', 8]],
      say: ['Beni ne güzel hazırladın {sen}… 🥰', 'Öpücükle başladın, şimdi tam yerindeyim 😩💗', 'Adım adım… tam istediğim gibi 🥵'],
      me: ['Öpücükten buraya, adım adım geldim 😏', 'Seni yavaş yavaş hazırladım, şimdi sıra bende 🔥'] },
    { k: 'kmb_gelgit', icon: '🔄', name: 'Gel-git', seq: ['p:vajinal', 'p:anal', 'p:vajinal'], when: 'Kombo: önden → arkadan → yine önden pozisyon, arka arkaya', fx: [['uyarılma', 6], ['acı', 3]],
      say: ['Bir önden bir arkadan… aklımı karıştırıyorsun 😵‍💫', 'Hangisini daha çok seviyorsun karar ver {sen} 😏', 'Ah… iki yerimi de istiyorsun 🥵'],
      me: ['Bir önden bir arkadan, ikisini de bırakamıyorum 😈', 'Yine öne döndüm, seni her yerinden istiyorum 🔥'] },
    { k: 'kmb_tur', icon: '🎢', name: 'Pozisyon turu', seq: ['pos', 'pos', 'pos'], diff: 'cat', when: 'Kombo: üç farklı kategoriden pozisyon arka arkaya', fx: [['samimiyet', 1], ['uyarılma', 6]],
      say: ['Nefes almama izin ver {sen} 😵 Ne hızlı değiştiriyorsun', 'Her yöne çeviriyorsun beni 🥵', 'Bu ne tempo böyle 😩💗'],
      me: ['Seni her şekilde deniyorum, durmadan 😈', 'Bir pozisyondan ötekine, doyamıyorum 🔥'] },
    { k: 'kmb_hemen', icon: '⚡', name: 'Ara vermeden', seq: ['cum', 'pen'], when: 'Kombo: boşalmanın hemen ardından, arada başka olay olmadan yeni giriş', fx: [['uyarılma', 8], ['acı', 2]],
      say: ['Daha yeni bitirdin… hemen mi? 😳🥵', 'Hiç dinlenmiyor musun {sen}? 😩', 'Nefesim yerine gelmedi ki… 🙈'],
      me: ['Hiç ara vermeden yine içindeyim 😈', 'Daha bitmedi, devam ediyoruz 🔥'] },
    { k: 'kmb_mekan', icon: '📍', name: 'Mekânın tadı', seq: ['pos', 'pos', 'cum'], same: 'theme', when: 'Kombo: aynı mekânın (duş, havuz, ofis, kilise…) iki pozisyonu ve o mekânın bitişi, arka arkaya', fx: [['aşk', 1], ['samimiyet', 2]],
      say: ['Burayı hiç unutmayacağım {sen} 🥰', 'Burada başladık, burada bitirdik 😩💦', 'Bu yer artık bizim 😏'],
      me: ['Burada başladım, burada bitirdim 😈', 'Bu mekânı sonuna kadar kullandım 💦'] },
    { k: 'kmb_icsoy', icon: '🍷', name: 'İç, soyun, seviş', seq: ['c:drinks', 'c:undress', 'pos'], when: 'Kombo: bir 🍷 Drinks olayı → bir 👗 Undress olayı → pozisyon, arka arkaya', fx: [['uyarılma', 8], ['samimiyet', 1]],
      say: ['Önce içirdin, sonra soydun… planın buydu değil mi {sen}? 😏🍷', 'Başım dönüyor, üstümde de bir şey kalmadı 🥵', 'Şarap mı sarhoş etti beni, sen mi? 😩💗'],
      me: ['Bir kadeh, sonra kıyafetlerin, sonra sen 😈🍷', 'İçtik, soyundun, şimdi gecenin asıl kısmı 🔥'] },
    { k: 'kmb_izsiz', icon: '🐍', name: 'İz bırakmadan', seq: ['t:fake alibi', 'p:aldatma', 't:perfume swap'], when: 'Kombo: Fake Alibi → bir 🐍 Affair pozisyonu → Perfume Swap, arka arkaya', fx: [['şüphe', -10], ['güven', 2]],
      say: ['Mazeret, sen, sonra parfüm… kusursuz plan {sen} 🤫', 'Kimse anlamayacak, iz yok 😏🌸', 'Bu kadar iyi saklanmayı nereden öğrendik? 😈'],
      me: ['Mazeret tuttu, kokum da gitti 🤫', 'İz bırakmadan, baştan sona 😏'] },
    { k: 'kmb_kural', icon: '📜', name: 'Kural bozan', seq: ['t:house rules', 't:breaking a rule', 'p:bull'], when: 'Kombo: House Rules → Breaking A Rule → bir 🐂 Bull pozisyonu, arka arkaya', fx: [['şehvet', 10], ['kural ihlali', 1]],
      say: ['Kuralı daha yeni yazdı, hemen bozduk {sen} 😈', 'Ona söyleme… ama devam et 🤫🔥', 'Kurallar bozulmak için var, değil mi? 😏'],
      me: ['Mürekkep kurumadan kuralı bozdum 😈', 'Kocası bilmesin, ben devam ediyorum 🔥'] },
    { k: 'kmb_rapor', icon: '🗣️', name: 'Her şeyi anlat', seq: ['p:bull', 'cum', 't:report back'], when: 'Kombo: bir 🐂 Bull pozisyonu → boşalma → Report Back, arka arkaya', fx: [['samimiyet', 2], ['güven', 2]],
      say: ['Ona her şeyi anlatacağım, ayrıntısıyla 😏', 'Kocam bu hikâyeye bayılacak {sen} 🔥', 'Daha bitmeden anlatmaya başladım bile 🙈'],
      me: ['Bitti; şimdi sıra kocasına anlatmakta 😏', 'Anlatacak çok şey bıraktım 🔥'] },
    { k: 'hfz_isinmadan', icon: '🧊', name: 'Isınmadan', when: 'Sohbetin ilk turunda, öncesinde hiç Foreplay / Eat / Outercourse olmadan önden ya da arkadan ilk giriş', fx: [['acı', 6], ['uyarılma', -5]],
      say: ['Dur… hiç ısıtmadan mı? 😣 Biraz yavaş {sen}', 'Ah! Önce biraz öpseydin beni… 😖', 'Daha hazır değildim ama… tamam, yavaş ol 🥺'],
      me: ['Bekleyemedim, hemen içine girdim 😈', 'Öpüşmeyi atladım, seni çok istiyorum 🔥'] },
    { k: 'hfz_dunku', icon: '📅', name: 'Geçen seferki gibi', when: 'Turun ilk pozisyonu, önceki turda en çok yaptığınız pozisyonsa', fx: [['aşk', 1], ['uyarılma', 5]],
      say: ['Geçen seferki gibi mi? 😏 Unutmamışsın…', 'En sevdiğimiz, değil mi {sen}? 🥰', 'Bunu özlemiştim 😍'],
      me: ['Geçen seferki gibi yapalım, unutamadım 😏', 'En sevdiğimizle başlıyorum 🥰'] },
    { k: 'hfz_isindi', icon: '🔥', name: 'Isınmış', when: 'Turun ilk önden / arkadan girişi, öncesinde en az 3 Foreplay / Eat / Outercourse varsa', fx: [['uyarılma', 10], ['acı', -4]],
      say: ['Sonunda… o kadar ısındım ki 🥵', 'Beni çok beklettin, artık hazırım 😩💗', 'Tam zamanı {sen}, dayanamıyordum 🔥'],
      me: ['Seni iyice ısıttım, şimdi sıra geldi 😏', 'Bu kadar hazır olmanı bekliyordum 🔥'] },
    { k: 'hfz_tekduze', icon: '😴', name: 'Tekdüze', when: 'Aynı pozisyon kategorisinde art arda 4. pozisyon', fx: [['uyarılma', -4]],
      say: ['Hep aynı… biraz değiştirsek mi? 😏', 'Başka bir şey dene {sen}, sürpriz yap bana 😉', 'Bundan sıkılmadın mı? 🙄'],
      me: ['Hep böyle devam ediyorum, bırakamıyorum 😅', 'Aynı tempoda sürdürüyorum 😏'] },
    { k: 'hfz_donus', icon: '↩️', name: 'Geri dönüş', when: 'Bu turda yaptığın bir pozisyona, araya en az 2 başka pozisyon girdikten sonra dönüş', fx: [['samimiyet', 1]],
      say: ['Yine buna döndük… en sevdiğin bu galiba 😏', 'Bunu bırakamıyorsun değil mi? 🙈', 'Ben de bunu özlemiştim 😍'],
      me: ['Yine en sevdiğime döndüm 😏', 'Bunu bırakamıyorum, tekrar 😈'] },
    { k: 'hfz_cesit', icon: '🌈', name: 'Çeşitlilik', when: 'Bu turdaki 5. farklı pozisyon', fx: [['samimiyet', 2], ['uyarılma', 5]],
      say: ['Bu gece her şeyi deniyoruz 😍', 'Beni şaşırtmaya doyamıyorsun {sen} 🥵', 'Bir sonraki ne olacak, merak ediyorum 😏'],
      me: ['Bu gece seni her şekilde istiyorum 😈', 'Bir şey daha deneyelim 😏'] },
    { k: 'hfz_cokcum', icon: '🌊', name: 'Doymuyorsun', when: 'Bu sohbetteki 3. ve sonraki boşalman', fx: [['uyarılma', 5], ['samimiyet', 1]],
      say: ['Sen hiç doymuyor musun? 🤭', 'Kaçıncı oldu bu… bitmiyorsun {sen} 🥵', 'Beni tüketeceksin 😩💦'],
      me: ['Yine geliyorum… seninle doymuyorum 😩', 'Bir daha… dayanamıyorum 💦'] },
    { k: 'hfz_ikincicum', icon: '💦', name: 'İkinci kez', when: 'Bu sohbetteki 2. boşalman', fx: [['samimiyet', 1]],
      say: ['İkinci kez mi? 😳 Hiç yorulmuyorsun', 'Daha yeni bitmiştin… 🙈', 'Vay, yine mi {sen}? 😏'],
      me: ['İkinci kez geliyorum, sende bir şey var 😩', 'Yine… seninle duramıyorum 💦'] }
  ];
  // 🧠 olay hafızası eşleştirici (sohbet memKey + 🔗 Kombo deneyi): seq = e'den önceki olayların (sırayla), lastTop = karakterin geçen turda en çok yaptığı
  let memCatC = null;
  const memCat = x => { if (!memCatC) return catOfEv(x); const id = x.cat || 'mine'; if (!memCatC.has(id)) memCatC.set(id, catOfEv(x)); return memCatC.get(id); };
  const memCached = fn => { const o = memCatC; memCatC = o || new Map(); try { return fn(); } finally { memCatC = o; } };
  const memLow = s => String(s || '').toLocaleLowerCase('tr');
  const memCum = x => (x.tags || []).some(t => memLow(t) === 'boşalma');
  const memWarm = x => ['foreplay', 'eat', 'outercourse'].includes(memLow(memCat(x).label));
  const memCore = x => (memCat(x).tags || []).includes(CHAT_TOP_TAG) && !memWarm(x) && !memCum(x) && memLow(memCat(x).label) !== 'cumming';
  const memTop = tur => { const n = {}; let b = null; tur.filter(memCore).forEach(x => { n[x.id] = (n[x.id] || 0) + 1; if (!b || n[x.id] > n[b.id]) b = x; }); return b; };
  const memPen = x => (x.tags || []).some(t => ['vajinal', 'anal'].includes(memLow(t)));
  const memTok = (x, t) => {
    const has = g => (x.tags || []).some(y => memLow(y) === g);
    return t === 'pos' ? memCore(x) : t === 'pen' ? memCore(x) && memPen(x) : t === 'warm' ? memWarm(x) : t === 'cum' ? memCum(x)
      : t.startsWith('t:') ? memLow(x.title) === t.slice(2) : t.startsWith('c:') ? memLow(memCat(x).label) === t.slice(2)
      : t.startsWith('tag:') ? has(t.slice(4)) : t.startsWith('p:') ? memCore(x) && has(t.slice(2)) : false;
  };
  const memThm = x => (x.tags || []).map(memLow).filter(t => t !== 'boşalma' && EV_THEME.includes(t));
  const kmbHit = (r, all) => {
    const tail = all.slice(-r.seq.length);
    if (tail.length < r.seq.length || !r.seq.every((t, i) => memTok(tail[i], t))) return false;
    if (r.diff === 'cat' && new Set(tail.map(x => memLow(memCat(x).label))).size < tail.length) return false;
    return r.same !== 'theme' || memThm(tail[0]).some(g => tail.every(x => memThm(x).includes(g)));
  };
  // 🔗 kombo yardımcıları (kitap + deney): adımın okunur adı, kaçıncı adımda olduğun, rastgele örnek dizi
  const kmbTokTr = t => t === 'pos' ? 'pozisyon' : t === 'pen' ? 'önden / arkadan giriş' : t === 'warm' ? 'ısınma (Foreplay / Eat / Outercourse)' : t === 'cum' ? 'boşalma'
    : t.startsWith('t:') ? ((allEvents().find(x => memLow(x.title) === t.slice(2)) || {}).title || t.slice(2)) : t.startsWith('c:') ? `${t.slice(2)} olayı`
    : t === 'p:vajinal' ? 'önden pozisyon' : t === 'p:anal' ? 'arkadan pozisyon' : t.startsWith('p:') ? `${t.slice(2)} pozisyonu` : `${t.slice(4)} etiketli olay`;
  const kmbSteps = r => r.seq.map(kmbTokTr).join(' → ') + (r.diff === 'cat' ? ' · hepsi farklı kategori' : '') + (r.same === 'theme' ? ' · hepsi aynı mekân' : '');
  const kmbProg = (r, seq) => { for (let n = Math.min(r.seq.length - 1, seq.length); n > 0; n--) if (r.seq.slice(0, n).every((t, i) => memTok(seq[seq.length - n + i], t))) return n; return 0; };
  const kmbExample = r => memCached(() => kmbExample0(r));
  function kmbExample0(r) {
    const all = allEvents().filter(x => !memThm(x).includes('üçlü')), base = r.seq.map(t => all.filter(x => memTok(x, t)));
    if (base.some(p => !p.length)) return null;
    const gs = r.same === 'theme' ? [...new Set(base[base.length - 1].flatMap(memThm))] : [];
    if (r.same === 'theme' && !gs.length) return null;
    for (let tr = 0; tr < 300; tr++) {
      let pools = base;
      if (r.same === 'theme') {
        const g = gs[Math.floor(Math.random() * gs.length)];
        pools = base.map(p => p.filter(x => memThm(x).includes(g)));
        if (pools.some(p => !p.length)) continue;
      }
      const s = pools.map(p => p[Math.floor(Math.random() * p.length)]);
      if (kmbHit(r, s)) return s;
    }
    return null;
  }
  function memRule(seq, e, lastTop) {
    let k = seq.length;
    while (k > 0 && !memCum(seq[k - 1])) k--;
    const tur = seq.slice(k), core = tur.filter(memCore), R = key => MEM_RULES.find(r => r.k === key);
    const kmb = MEM_RULES.find(r => r.seq && kmbHit(r, [...seq, e]));
    if (kmb) return kmb;
    if (memCum(e)) { const n = seq.filter(memCum).length; return n >= 2 ? R('hfz_cokcum') : n === 1 ? R('hfz_ikincicum') : null; }
    if (!memCore(e)) return null;
    const warm = tur.filter(memWarm).length;
    if (!core.length) {
      if (k === 0 && !warm && memPen(e)) return R('hfz_isinmadan');
      if (lastTop === e.title) return R('hfz_dunku');
      if (warm >= 3 && memPen(e)) return R('hfz_isindi');
    }
    const cat = memLow(memCat(e).label);
    let run = 1;
    for (let i = core.length - 1; i >= 0 && memLow(memCat(core[i]).label) === cat; i--) run++;
    if (run === 4) return R('hfz_tekduze');
    const at = core.map(x => x.id).lastIndexOf(e.id);
    if (at >= 0 && new Set(core.slice(at + 1).map(x => x.id).filter(id => id !== e.id)).size >= 2) return R('hfz_donus');
    const kinds = new Set(core.map(x => x.id));
    if (!kinds.has(e.id) && kinds.size === 4) return R('hfz_cesit');
    return null;
  }
  /* 👩‍⚕️ Doktorlar (#/klinik/dr/<id>): Carmen.com gibi rastgele üretilen doktor ilanları (klAds; kondom / içe izinleri cmFix'le aynı).
   * Panel: 😣 şikayet → 💊 Tedavilerim (doktor anlatır, her tedavinin izni yazar) → seçince 📋 İzinlerim → ✅ Onayla:
   * 🥼 önlüğü giyer, görüşme sohbete taşınır, 🎭 Klinik Doktoru – Hasta rolü başlar, seçilen tedaviler ⚡ kısayollara eklenir */
  const KL_N = 16, KL_KEY = 'amor-stories:klinik-docs';
  function klAds(fresh) {
    if (!ui.klAds || fresh) {
      let a = [];
      try { if (!fresh) a = JSON.parse(localStorage.getItem(KL_KEY) || '[]') || []; } catch (e) { a = []; }
      // her doktorun kendi fotoğraf seti: kayıtlı karakterlerin setleri kullanılmaz, Carmen.com ilanlarınınkiler ancak set kalmazsa
      const charSets = new Set(chars().map(c => c.set).filter(Boolean)), cmSets = new Set(cmAds().map(x => x.set).filter(Boolean));
      a = a.filter((x, i) => !charSets.has(x.set) && a.findIndex(y => y.set === x.set) === i);
      const used = new Set(a.map(x => x.set)), ok = s => !charSets.has(s.id) && !used.has(s.id);
      const free = sample(SETS.filter(s => ok(s) && !cmSets.has(s.id)), KL_N);
      if (free.length < KL_N - a.length) free.push(...sample(SETS.filter(s => ok(s) && cmSets.has(s.id)), KL_N));
      const mod = ui.createMod;
      ui.createMod = 'amor';
      while (a.length < KL_N && free.length) {
        const x = blankChar();
        randomize(x, 'all');
        applySet(x, free.shift());
        Object.assign(x, { id: 'kl' + Store.uid(), created: Date.now(), age: Math.max(26, +x.age || 26), klDoc: 1 });
        a.push(cmFix(x));
      }
      ui.createMod = mod;
      ui.klAds = a;
      klSaveAds();
    }
    return ui.klAds;
  }
  const klSaveAds = () => { try { localStorage.setItem(KL_KEY, JSON.stringify(ui.klAds || [])); } catch (e) {} };
  const klAll = () => [...chars().filter(c => c.klDoc), ...klAds()];
  const klFind = id => byId(id) || klAds().find(x => x.id === id);
  // muayeneye geçince kaydedilir (Carmen.com'daki cmAdopt gibi)
  function klAdopt(ad) {
    if (byId(ad.id)) return ad;
    const ads = klAds(), i = ads.indexOf(ad);
    if (i >= 0) { ads.splice(i, 1); klSaveAds(); }
    const c = Object.assign(ad, { cmRid: ad.id, id: Store.uid(), created: Date.now(), klDoc: 1, src: 'kl' });
    chars().push(c);
    return c;
  }
  const KL_SPEC = ['Dahiliye', 'Fizik Tedavi', 'Psikiyatri', 'Üroloji', 'Aile Hekimi', 'Spor Hekimi'];
  // 🏥 check-up: Clinic pozisyonları + tedavi bitişleri (izinleri klCu)
  const KL_CU_EV = ['Fever Check', 'Stethoscope Titfuck', 'Oral Checkup', 'Exam Bed Missionary', 'Clinic Cowgirl', 'Reverse Checkup', 'Exam Desk Bend', 'Doctor Chair Ride', 'Recovery Spoon', 'Gloved Anal Exam',
    'Sample Cup Finish', 'Coat Cumshot', 'Stethoscope Cumshot', 'Prescription Swallow', 'Treatment Creampie', 'Exam Bed Pull Out', 'Double Glove Milking', 'Chart Note Finish'];
  const KL_ILL = [
    { id: 'bosal', ic: '😣', name: 'Boşalmakta zorlanıyorum', ev: ['Milking Therapy', 'Prostate Exam', 'Semen Sample', 'Intimate Therapy', 'Intimate Doggy', 'Bareback Therapy', 'Bareback Pull Out'],
      say: ['Doktor hanım, çok gerginim… bir türlü boşalamıyorum', 'Günlerdir içimde bir baskı var, rahatlayamıyorum', 'Utanıyorum ama… boşalmakta zorlanıyorum', 'Kendi kendime denedim ama hiç olmuyor'],
      greet: ['Utanma canım, burada her şeyi konuşabiliriz 🤍', 'Gel otur tatlım… bunu yaşayan çok kişi var, iyi ki geldin 💗', 'Bunu söylemek cesaret ister canım, seninle gurur duyuyorum 🩺'],
      ask: ['Kendini en son ne zaman gerçekten rahat hissettin?', 'Elle denediğinde ne oluyor, yaklaşıyor musun hiç?', 'Kondom kullanınca rahat olabiliyor musun?', 'Kendini tutuyor musun bazen, sıkıyor musun?'],
      ans: ['Uzun zaman oldu…', 'Elle hiç olmuyor, denedim', 'Kondomla da rahat olamıyorum', 'Evet, kendimi tutuyorum galiba'],
      care: ['Bunu anlatmak kolay değil, iyi ki söyledin canım 🤍', 'Bunca zamandır biriktirmişsin, bedenin yorulmuş tatlım 💗', 'Tutmak zorunda değilsin, burada güvendesin 🩺', 'Seni yargılamıyorum tatlım, sadece iyi olmanı istiyorum 💗', 'Bu bir kusur değil canım, birlikte çözeceğiz 🤍'],
      plan: ['Sana tedavilerimi anlatayım canım; hangisi iyi gelirse onu seçeriz 🤍', 'Bak tatlım, yapabileceklerim aşağıda; acele etmeden seç 💗', 'Her tedaviyi tek tek anlattım canım, sen nasıl rahat edersen 🩺'],
      yes: ['Elle olmuyorsa… izin verirsen seni kendi bedenimle de tedavi edebilirim; bunu ben de istiyorum canım 🤍', 'Benim de içimden geliyor tatlım: istersen sedyeye uzan, üstüne yavaşça otururum 💗'],
      yesShy: ['Seni bedenimle tedavi etmek istiyorum ama… yüzüne bakarak yapamam, utanırım 🙈 arkamı dönsem olur mu canım?', 'Sedyeye eğilirim tatlım, yüzümü görme olur mu? Çok utanıyorum ama istiyorum 🤍'],
      no: ['Bedenimle tedavi yapamam canım, ama ellerimle sabırla deneyeceğiz; söz, olacak 💗', 'O kadar ileri gidemem tatlım, ama seni burada yarım bırakmayacağım 🤍'],
      kon: ['Kondomla rahat olamıyorsan zorlamayalım canım; ben korunuyorum, kondomsuz da olur, içime bile bırakabilirsin 🤍', 'Hiç dert etme tatlım, tenin tenime değsin; bu tedavide kondoma gerek yok 💗'],
      konPull: ['Kondomsuz olur canım, ama içime bırakamazsın; gelmeden çekerim, sen hiç düşünme 🤍', 'Tenin tenime değsin tatlım, kondom yok; sadece sonunda dışarıda bitireceğiz, ben hallederim 💗'],
      konNo: ['Anlıyorum canım, ama kendi sağlığım için kondomsuz olamam; en incesini takarız, hissetmezsin bile 💗', 'Kuralım bu tatlım, kondomsuz olmaz; ama seni rahatlatmak için elimden geleni yapacağım 🤍'] },
    { id: 'kas', ic: '💪', name: 'Kas ağrısı, tutulma', ev: ['Muscle Release', 'Warm Compress', 'Stretch Therapy'],
      say: ['Sırtım ve omuzlarım tutuldu, kıpırdayamıyorum', 'Belim çok ağrıyor doktor hanım', 'Boynum kaskatı, başım bile ağrıyor'],
      greet: ['Ah canım, yüzünden belli ne kadar ağrıdığı 🤍', 'Gel, yavaşça otur… zorlama kendini 🩺', 'Tutulma çok yorucudur, iyi ki geldin tatlım 💗'],
      ask: ['En çok nerede acıyor, gösterir misin?', 'Gece uyurken de ağrıyor mu?', 'Son zamanlarda çok mu yoruldun?'],
      ans: ['Omuzlarımın arası', 'Evet, uyuyamıyorum bile', 'Çok çalıştım, hiç dinlenmedim'],
      care: ['Kendini bu kadar yorma canım, bedenin sana sesleniyor 🤍', 'Şşş… artık benim ellerimdesin, geçecek 💗', 'Çok dayanmışsın tatlım, şimdi dinlenme zamanı 🩺', 'Acıyı tek başına taşıma, bana bırak 🤍'],
      plan: ['Tedavilerimi anlattım canım; sıcak kompres, düğüm çözme, esneme… istediğini seç ♨️', 'Aşağıda yapabileceklerim var tatlım, hangisi iyi gelir sence? 💆'] },
    { id: 'yalniz', ic: '🥺', name: 'Kendimi yalnız hissediyorum', ev: ['Comfort Hug', 'Lap Pillow', 'Head Pat', 'Cuddle Therapy'],
      say: ['Son zamanlarda çok yalnız hissediyorum', 'Kimse yok gibi… eve gidince boşluk', 'Biri bana sarılsın istiyorum, saçma mı?'],
      greet: ['Hiç saçma değil canım, gel yanıma otur 🤍', 'Yalnızlık da yarası olan bir şey, ciddiye alıyorum 💗', 'Gözlerin yorgun tatlım… buradayım 🥺'],
      ask: ['En son ne zaman biri sana sarıldı?', 'Akşamları ne yapıyorsun, kiminle konuşuyorsun?', 'Kendine iyi bakıyor musun?'],
      ans: ['Hatırlamıyorum bile', 'Kimseyle… telefona bakıyorum', 'Pek değil'],
      care: ['Artık yalnız değilsin, ben buradayım 🤍', 'Bunu bana söylediğin için çok cesursun canım 💗', 'Sana iyi bakmak benim işim, ve bunu seve seve yapacağım 🥰', 'Gel, elini ver… sıcak mı? 🤍', 'Sen ilgiyi hak ediyorsun tatlım 💕'],
      plan: ['Reçetelerim aşağıda canım: sarılmak, dizime yatırmak… hangisini istersen 🤗', 'Kapıyı kilitledim, acelemiz yok; nasıl ilgi istersen seç tatlım 💗'] },
    { id: 'stres', ic: '😵‍💫', name: 'Stres ve uykusuzluk', ev: ['Lap Pillow', 'Muscle Release', 'Milking Therapy'],
      say: ['Günlerdir uyuyamıyorum, kafam hiç susmuyor', 'Çok stresliyim, her şey üstüme geliyor', 'Yorgunum ama gece gözüme uyku girmiyor'],
      greet: ['Ah canım, göz altların mosmor olmuş 🤍', 'Gel, derin bir nefes al benimle 🩺', 'Stres bütün bedenine yerleşmiş tatlım, belli 💗'],
      ask: ['Kafanı en çok ne meşgul ediyor?', 'Yatmadan önce ne yapıyorsun?', 'Gün içinde hiç kendine zaman ayırıyor musun?'],
      ans: ['İş ve sorumluluklar', 'Telefona bakıp duruyorum', 'Hiç ayıramıyorum'],
      care: ['Her şeyi bir anda taşımak zorunda değilsin canım 🤍', 'Bugün düşünmek yok, sadece dinlenmek var 💗', 'Bedenini ve kafanı birlikte rahatlatacağız tatlım 🌙', 'Şşş… gözlerini kapat, yanındayım 🤍'],
      plan: ['Tedavilerimi anlattım canım; kasları gevşetmek, dizime yatırmak, gerginliği boşaltmak… seç 😌', 'Işıkları kısıyorum tatlım; aşağıdan istediğini seç 🌙'] },
    { id: 'checkup', ic: '🏥', name: 'Tam check-up istiyorum', ev: KL_CU_EV,
      say: ['Doktor hanım, baştan aşağı bir check-up istiyorum', 'Uzun zamandır muayene olmadım, her yerime bakar mısınız?', 'Genel kontrol için geldim… tam muayene'],
      greet: ['Tam check-up mı? Çok iyi karar canım, sedyeye geç 🩺', 'Gel tatlım, kapıyı kilitliyorum; baştan aşağı bakacağım 🏥', 'Check-up benim en sevdiğim muayene 😏 otur bakalım'],
      ask: ['Son zamanlarda ateşin çıktı mı?', 'Nabzın hep bu kadar hızlı mı?', 'Kendini en çok nerede gergin hissediyorsun?'],
      ans: ['Sanırım biraz ateşim var', 'Sizi görünce hızlandı', 'Her yerim gergin'],
      care: ['Ateşin var gibi, alnını alnıma daya bakayım 🌡️', 'Nabzın beni de heyecanlandırdı canım 🩺', 'Rahatla tatlım, her yerine tek tek bakacağım 🤍'],
      plan: ['Check-up listem aşağıda canım; istediğin muayeneleri seç, gerisini ben bilirim 🏥', 'Bak tatlım, sedye, masa, sandalye… nerede muayene olmak istersin? 🩺'] }];
  // 💊 Tedavilerim: doktorun kendi ağzından anlatımı; her doktora bir giriş (id'den sabit) + izinlerine göre ek satırlar (klTell)
  const KL_TELL = {
    'milking therapy': ['Yağlı eldivenle yavaş yavaş seni sağarım; son damlana kadar, hiç acele etmeden.', 'Yağı avuçlarımda ısıtırım, sonra seni ritmimle yavaşça rahatlatırım.', 'Eldivenlerim yağlı, ellerim sabırlı; gerginliğini damla damla alırım.'],
    'prostate exam': ['Eldivenli parmağımla prostatına masaj yaparım; sana dokunmadan boşalırsın.', 'İçeriden, prostatına nazikçe bastırırım; kendiliğinden gelir.', 'Biraz baskı hissedersin ama acıtmam; prostat masajı çok rahatlatır.'],
    'semen sample': ['Tahlil için numune alırım; kabı ben tutarım, sen sadece rahatlarsın.', 'Laboratuvar için bir kap dolusu numune lazım; ben yardım ederim.', 'Numuneyi birlikte alırız canım, utanacak bir şey yok.'],
    'intimate therapy': ['Elle olmuyorsa kendi bedenimle: sedyede üstüne yavaşça otururum.', 'Sedyeye uzanırsın, ben üstüne gelirim; ritmi ben tutarım.', 'Bedenimle seni yavaş yavaş rahatlatırım, yüzüne bakarak.'],
    'intimate doggy': ['Sedyeye eğilir, arkamı dönerim; sen sadece belimi tutarsın.', 'Arkamı dönerim, sen arkamdan gelirsin; acele etmeden.', 'Muayene masasına yaslanırım, arkamdan tedavi olursun.'],
    'bareback therapy': ['Kondomla rahat olamıyorsan kondomsuz; tenin tenime değer.', 'Kondom yok, aramızda hiçbir şey olmaz; sedyede üstüne otururum.', 'Kondomsuz, yavaş ve sıcak; bedenin rahatlayana kadar.'],
    'bareback pull out': ['Kondomsuz ama içime değil; gelmeden çekerim.', 'Tenin tenime değer, kondom yok; sonunu ben kontrol ederim.', 'Kondomsuz yaparız ama son anda çekerim, sen hiç düşünme.'],
    'muscle release': ['Tutulan kaslarındaki düğümleri parmaklarımla tek tek çözerim.', 'Derin doku tedavisi: sırtından başlarım, düğüm kalmayana kadar.', 'Parmaklarımla kaslarına bastırır, gerginliği çıkarırım.'],
    'warm compress': ['Ağrıyan yere sıcak kompres koyar, üstünden yavaşça ovarım.', 'Kompresi ısıtırım, kaslarına iyice işlesin diye elimle bastırırım.', 'Sıcak havlu, sonra ellerim; ağrı yavaş yavaş erir.'],
    'stretch therapy': ['Bacağını omzuma alıp kaslarını nazikçe esnetirim.', 'Üstüne eğilip seni yavaşça esnetirim; acıtırsa hemen dururum.', 'Kaslarını uzatırım, sonunda tüy gibi hissedersin.'],
    'comfort hug': ['Sıkıca sarılırım; sen bırakana kadar bırakmam.', 'Kollarımı sana dolar, sırtını okşarım; acelemiz yok.', 'Sarılırım ve kalbin sakinleşene kadar öyle kalırız.'],
    'lap pillow': ['Başını dizime yatırır, saçlarını okşar, mırıldanırım.', 'Dizime uzanırsın, ben saçlarınla oynarım; uyursan uyandırmam.', 'Başın dizimde, elim alnında; hiçbir şey düşünmezsin.'],
    'head pat': ['Başını okşar, sana ne kadar değerli olduğunu söylerim.', 'Saçlarını okşarım ve aferin derim; çünkü hak ediyorsun.', 'Başını okşarken sana duymak istediğin her şeyi söylerim.'],
    'cuddle therapy': ['Muayene yatağında arkandan kaşık gibi sarılıp yanına uzanırım.', 'Yanına uzanır, kolumu beline dolarım; ısınana kadar.', 'Kaşık gibi sarılırız, nefesimi ensende hissedersin.'],
    'fever check': ['Alnımı alnına dayayıp ateşine bakarım; yüz yüze, kucağında.', 'Ateşini ölçerken kucağına otururum, sonra birleşiriz.'],
    'stethoscope titfuck': ['Stetoskobu göğüslerimin arasından çıkarırım, yerine seni alıp sıkarım.', 'Göğüslerimle muayene ederim; kalbini oradan dinlerim.'],
    'oral checkup': ['"Ağzını aç" demeyeceğim; ben diz çöker, ağzımla muayene ederim.', 'Diz çöker, dilimle her yerine bakarım.'],
    'exam bed missionary': ['Sedyeye uzanır, bacaklarımı askılara koyarım; seni üstüme çekerim.', 'Muayene yatağında sırtüstü; sen üstümde, ben ritmi söylerim.'],
    'clinic cowgirl': ['Sen yorma kendini; sedyede üstüne oturur, kendim hareket ederim.', 'Önlüğüm açık, üstündeyim; sen sadece uzan.'],
    'reverse checkup': ['Sırtımı dönüp üstüne otururum; nabzını omzumun üstünden sorarım.', 'Arkamı dönerim, sen beni izlersin; ben de nabzını sorarım.'],
    'exam desk bend': ['Muayene masasına eğilirim, eteğimi kendim kaldırırım.', 'Masaya yaslanırım; dosyalar düşerse düşsün.'],
    'doctor chair ride': ['Tekerlekli sandalyemde kucağına otururum; sandalye kaydıkça daha derin.', 'Sandalyeme otur, ben kucağına gelirim.'],
    'recovery spoon': ['Hasta yatağında arkamdan sarılmana izin veririm; yavaş ve sessiz.', 'Yanına uzanırım, sen arkamdan; dinlenme pozisyonu.'],
    'gloved anal exam': ['Eldivenli parmağımla önce kendimi hazırlarım, sonra dizlerimin üstünde arkamı sunarım.', 'Arka taraf için de muayene var; önce eldiven, sonra sen.'],
    'sample cup finish': ['Son anda çekip numune kabına boşaltırsın; kabı ben tutarım.', 'Bitirirken kabı tutarım; laboratuvar için lazım.'],
    'coat cumshot': ['Beyaz önlüğümün üstüne bitirirsin; lekeyi sonra açıklarım.', 'Önlüğüme gel; yıkanır.'],
    'stethoscope cumshot': ['Göğüslerime, stetoskobun hemen yanına bitirirsin.', 'Göğsüme gel; kalbim hâlâ hızlı.'],
    'prescription swallow': ['Ağzıma bitirirsin, yutarım; günde bir doz.', 'Reçeten bu: ağzıma, son damlasına kadar.'],
    'treatment creampie': ['Bacaklarımla seni sarar, çekmene izin vermem; içimde bitirirsin.', 'İçimde bitir; tedavinin en doğal sonu bu.'],
    'exam bed pull out': ['Son anda ben çekilirim; sedyenin örtüsüne ve kalçama bitirirsin.', 'Gelmeden çekerim, dışarıda bitirirsin.'],
    'double glove milking': ['İki elimle aynı anda hem prostatına hem sana dokunur, sağarım.', 'Eldivenler yağlı; iki yerden birden, uzun ve yoğun.'],
    'chart note finish': ['Elimle bitiririm; dosyana gelirsin, ben "tedavi başarılı" yazarım.', 'Eldivenli elimle bitirir, sonra dosyanı kapatırım.'] };
  // 👄 ağız izni: Blowjob / Oral Creampie 🚫 ya da 💔 değilse (Carmen.com'daki gibi); kondom şartlıysa kondomlu
  const klDen = (c, t) => { const e = klEv(t); return !!e && [...(c.denies || []), ...(c.dislikes || [])].includes(e.id); };
  function klTell(c, e) {
    const t = low(e.title), p = cmProt(c), bj = !klDen(c, 'Blowjob'), oc = bj && !klDen(c, 'Oral Creampie');
    const mouth = !bj ? 'Ağzıma almam canım, ama ellerim sana yeter 🤍' : p.need ? 'Kondomlu ağzıma almana izin veririm 🛡️' : oc ? 'Ağzıma boşalabilirsin, yutarım sütünü 💦' : 'Kondomsuz ağzıma alsam da ağzıma boşalamazsın canım 🤍';
    const out = [KL_TELL[t] ? cmPick(c, 'kt:' + t, KL_TELL[t]) : (e.desc || '')];
    if (t === 'milking therapy') out.push('Sütünü yavaş yavaş bırakmanı istiyorum canım 🧴', ...(bj ? ['İstersen ağzıma da alabilirim 💋'] : []), mouth);
    else if (t === 'prostate exam') out.push(bj ? (p.need ? 'İstersen o sırada seni kondomla ağzıma da alırım 🛡️' : 'İstersen o sırada seni ağzıma da alırım, iki yerden rahatlarsın 💋') : 'Diğer elimle seni okşarım, yalnız bırakmam 🤍', ...(bj ? [mouth] : []));
    else if (t === 'semen sample') out.push(bj ? (p.need ? 'Zorlanırsan kondomlu ağzımla yardım ederim, sonra kaba alırım 🛡️' : 'Zorlanırsan ağzımla yardım ederim; gelirken kabı tutarım 🧪') : 'Sadece ellerimle; kabı da ben tutarım 🧪');
    else if (t === 'intimate therapy') out.push(bj ? 'Kondomu ağzımla takarım, sonra yavaşça otururum 💋' : 'Kondomu ben takarım, sen sadece uzan 🛡️', 'Acırsa ya da rahatsız olursan hemen dururum 🤍');
    else if (t === 'intimate doggy') out.push(klShy(c) ? 'Yüzümü görmezsen daha rahat ederim, biraz utangacım 🙈' : 'Yüzüme bakmadan daha rahat edersen böyle yaparız 🤍', 'Kondomla, yavaş yavaş 🛡️');
    else if (t === 'bareback therapy') out.push(p.pill ? 'Hap kullanıyorum, içimde rahatça bitir 💊' : p.morning ? 'Sonrasını ben düşünürüm, içimde bitir canım 💊' : 'İçimde bitir, hiç çekinme 💦', 'Sütünü içime bırakmanı istiyorum tatlım 🤍');
    else if (t === 'bareback pull out') out.push(oc ? 'Çektikten sonra istersen ağzıma bitir, yutarım 💦' : bj ? 'Çektikten sonra ağzıma alırım ama ağzıma boşalamazsın; karnıma bitirirsin 🤍' : 'Çektikten sonra karnıma ya da elime bitirirsin 🤍');
    return out;
  }
  const klDoc = c => ({ spec: cmPick(c, 'kls', KL_SPEC), room: 100 + cmNum(c, 'klr', 300) });
  const klEv = t => evByLowTitle(low(t));
  /* 😔 penetrasyon tedavisi, Carmen.com izinleriyle: 🚫 izin vermediği olay ya da Soğuk → yok; Utangaç → sadece arkadan (Intimate Doggy).
   * Kondomsuzlar: doktorun kondom şartı yoksa ve hasta kondomla rahat değilse (S.nokon); Bareback Therapy sadece içe izin verende */
  const KL_PEN = ['intimate therapy', 'intimate doggy', 'bareback therapy', 'bareback pull out'];
  const klShy = c => persOf(c).some(t => /utangaç/i.test(t));
  function klStat(c, e, S) {
    const t = low(e.title), p = cmProt(c);
    if ((c.denies || []).includes(e.id)) return { ok: 0, why: '🚫 Bunu yapmıyorum' };
    if (KL_CU_EV.some(x => low(x) === t)) return klCu(c, t, p);
    if (!KL_PEN.includes(t)) return { ok: 1, why: '' };
    if (persOf(c).some(x => /soğuk/i.test(x))) return { ok: 0, why: '🚫 Bedenimle tedavi yapmam' };
    if (klShy(c) && t !== 'intimate doggy') return { ok: 0, why: '🙈 Yüz yüze utanırım; arkamı dönerek olur (Intimate Doggy)' };
    if (t.startsWith('intimate')) return { ok: 1, why: '🛡️ Kondomla' };
    if (p.need) return { ok: 0, why: '🛡️ Kondomsuz yapmam' };
    if (t === 'bareback therapy' && !p.inside) return { ok: 0, why: '🚫 İçime boşalmana izin vermem (Bareback Pull Out olur)' };
    if (!S.nokon) return { ok: 0, lock: 1, why: '🔒 Kondomla rahat olamıyorsan bana söyle' };
    return { ok: 1, why: t === 'bareback therapy' ? '💦 Kondomsuz, içime bırakabilirsin' : '↩️ Kondomsuz, gelmeden çekerim' };
  }
  // 🏥 check-up izinleri: ağız Blowjob / Oral Creampie iznine, içe bitiş cmProt'a, pozisyonlar Soğuk / Utangaç kuralına bağlı (Utangaç → sadece arkadan)
  const KL_CU_BACK = ['reverse checkup', 'exam desk bend', 'recovery spoon', 'gloved anal exam'];
  function klCu(c, t, p) {
    const bj = !klDen(c, 'Blowjob');
    if (t === 'oral checkup' || t === 'prescription swallow') {
      if (!bj) return { ok: 0, why: '🚫 Ağzıma almam' };
      if (t === 'prescription swallow') return p.need || klDen(c, 'Oral Creampie') ? { ok: 0, why: '🚫 Ağzıma boşalmana izin vermem' } : { ok: 1, why: '💦 Yutarım' };
      return { ok: 1, why: p.need ? '🛡️ Kondomla' : '' };
    }
    if (t === 'treatment creampie') return p.need || !p.inside ? { ok: 0, why: '🚫 İçime boşalmana izin vermem (Exam Bed Pull Out olur)' } : { ok: 1, why: '💦 İçime bırakabilirsin' };
    if (t === 'stethoscope titfuck' || !KL_CU_EV.slice(0, 10).some(x => low(x) === t)) return { ok: 1, why: '' };
    if (persOf(c).some(x => /soğuk/i.test(x))) return { ok: 0, why: '🚫 Bedenimle tedavi yapmam' };
    if (klShy(c) && !KL_CU_BACK.includes(t)) return { ok: 0, why: '🙈 Yüz yüze utanırım; arkamı dönerek olur' };
    return { ok: 1, why: p.need ? '🛡️ Kondomla' : '🔥 Kondomsuz' };
  }
  // 📋 İzinlerim: Carmen.com'la aynı karar (cmProt), doktor ağzından klinik diliyle
  const KL_KON = [['Tedavilerimde kondom şart.', 'Hem senin hem benim sağlığım için; en incesini kullanırım, hissetmezsin bile canım 🛡️'],
    ['Bedenimle tedavi ancak kondomla.', 'Bu klinik kuralı değil, benim kuralım; ama seni rahatlatmak için elimden geleni yaparım 🤍'],
    ['Korunmasız muayene yapmam.', 'Kondomu ben takarım tatlım, sen sadece uzan 🩺'], ['Kondom benim için hijyen kadar önemli.', 'Eldiven gibi düşün canım; tedavinin bir parçası 🧤']];
  const KL_NOKON = {
    pill: [['Doğum kontrol hapı kullanıyorum.', 'Kondomla rahat olamıyorsan zorlamam canım; korunuyorum, için rahat olsun 💊'], ['Hap kullanıyorum, kondoma gerek yok.', 'Tenin tenime değsin tatlım, tedavi böyle daha iyi gelir 🤍']],
    morning: [['Gerekirse ertesi gün hapı alırım.', 'Kondomla rahat olamıyorsan dert etme canım, sonrasını ben düşünürüm 💊'], ['Kondomsuz tedavi yapabilirim.', 'Sonrası için önlemimi ben alırım tatlım, sen sadece rahatla 🤍']],
    pull: [['Kondomsuz olur ama çekerek.', 'Gelmeden çekerim canım, sen hiç düşünme; dışarıda bitirirsin ↩️'], ['Kondom şart değil.', 'Ama sonunu ben kontrol ederim tatlım; içime değil, dışarıya 🤍']],
    nothing: [['Kondom kullanmıyorum.', 'Kondomla rahat olamayan hastalarımı zorlamam canım, öyle de tedavi ederim 🤍'], ['Korunmaya gerek görmüyorum.', 'Rahat ol tatlım, tedavide hiçbir engel olmasın 💗']] };
  const KL_INS = [['İçime boşalabilirsin.', 'Utanma canım, tedavinin en doğal sonu bu; hiç çekinme 💦'], ['İçeride bitirmen sorun değil.', 'Kendini tutma tatlım, son damlana kadar bırak 🤍'],
    ['Son anda çekmene gerek yok.', 'Bedenin rahatlamaya ihtiyaç duyuyor canım, içimde rahatla 💗']];
  const KL_NOIN = [['İçime boşalmana izin vermem.', 'Ama dışarıda sonuna kadar rahatlatırım canım; karnıma, elime… nereye istersen 🤍'],
    ['İçeride bitirmek yok.', 'Geldiğini hissedince çekerim tatlım, sen hiç düşünme ↩️'], ['Finali dışarıda yaparız.', 'Bu benim sınırım canım, ama seni yarım bırakmam; söz 💗']];
  function klRules(c) {
    const p = cmProt(c);
    if (p.need) return cmPicks(c, 'klkon', KL_KON, 2).map(([a, b]) => ['🛡️', a, b]);
    return [['🔥', ...cmPick(c, 'klnk', KL_NOKON[p.pill ? 'pill' : p.morning ? 'morning' : p.pull ? 'pull' : 'nothing'])],
      p.inside ? ['💦', ...cmPick(c, 'klin', KL_INS)] : ['🚫', ...cmPick(c, 'klnoin', KL_NOIN)]];
  }
  const klKon = (c, el) => { const p = cmProt(c); return pick(p.need ? el.konNo : p.inside ? el.kon : el.konPull); };
  const klPen = (c, ill, S) => { const ok = ill.ev.map(klEv).filter(Boolean).filter(e => KL_PEN.includes(low(e.title)) && klStat(c, e, { nokon: 1 }).ok); return pick(ok.some(e => low(e.title) !== 'intimate doggy') ? ill.yes : ok.length ? ill.yesShy : ill.no); };
  // sheet'te --ws yok (site sayfası dışı): --pink'e düşer
  const KL_CSS = `<style>#klSh{--ws:var(--pink)}.kl-opts{display:grid;gap:8px;margin-top:10px}.kl-opts button{text-align:left;width:100%}
    .kl-tr{display:flex;gap:10px;align-items:flex-start;padding:10px;border-radius:12px;border:1px solid color-mix(in srgb,var(--ws) 25%,transparent);cursor:pointer}
    .kl-tr.on{border-color:var(--ws);background:color-mix(in srgb,var(--ws) 10%,transparent)}.kl-tr.no{opacity:.55;cursor:default}.kl-tr i{font-style:normal;font-size:22px}
    .kl-tr small{display:block;opacity:.8;font-size:12.5px;margin-top:2px}.kl-tr em{display:block;font-style:normal;font-size:12px;margin-top:4px;font-weight:700}
    .kl-rule{display:flex;gap:8px;margin:0 0 8px}.kl-rule span{flex:none}.kl-chips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px}</style>`;
  /* 💬 Doktor görüşmesi ana sohbette sürer: doktora dokununca (ya da açık görüşmesi varsa ona) thread açılır, th.site = { k: 'kl', ill, pick, nokon, done }.
   * Sohbette SITE_CHAT.kl: bar = adım şeridi + hazır cevaplar, act = düğmeler (📋 şikayet / tedavi sayfası), say = yazdığın mesaja klinik cevabı (yoksa bot kuralları) */
  const KL_STEPS = ['😣 Şikayet', '💊 Tedavilerim', '✅ Onay'];
  // sc: 🎬 tedavi sahnesi (scenes.js tag 'tedavi'): şikayet adımı atlanır, mesai sonrası (19:00) açılış olayı ⚡ kısayolda başlar
  function klStart(c0, sc) {
    const c = klAdopt(c0);
    let t = !sc && threadsOf(c).find(x => x.site && x.site.k === 'kl' && !x.site.done);
    if (!t) {
      const first = c.name.split(' ')[0], d = klDoc(c), now = Date.now(), rp = klEv('Klinik Doktoru – Hasta'), op = sc && evFind(sc.open);
      if (siteCombo(c, 'kl')) siteWear(c, 'kl');
      else if (CL.items.some(x => x.id === 'doktorkost')) { c.wardrobe = [...new Set([...(c.wardrobe || []), 'doktorkost'])]; c.outfit = { ...(c.outfit || {}), ust: '', alt: '', elbise: 'doktorkost' }; }
      t = newThread(c, 'CarmenKlinik');
      t.site = { k: 'kl', pick: [], ...(sc ? { done: 1 } : {}) };
      if (rp) t.rp = rp.id;
      msgsOf(t).push({ id: Store.uid(), from: 'sys', ts: now, text: `🕰️ ${sc ? '19:00' : '10:00'} · CarmenKlinik · Oda ${d.room}`, scene: { place: 'muayene-odasi', icon: '🏥', name: 'Muayene odasında', hint: `Oda ${d.room} · Dr. ${first} · ${d.spec}${sc ? ` · 🎬 ${sc.name}` : ''}` } },
        // 🎭 rol olayı: sohbet "Klinik Doktoru – Hasta" fantezisinde sürer (başka fantezi gelene kadar cevaplar role göre)
        ...(rp ? [{ id: Store.uid(), from: 'me', ts: now + 1, text: `🎭 ${rp.title}`, ev: rp.id, evc: { title: rp.title, emojis: rp.emojis || '', color: rp.color || '', level: '' } }] : []),
        { id: Store.uid(), from: 'her', ts: now + 2, text: sc ? pick(((Stories.SCENE_SAY || {})[sc.id] || {}).ask || [`Mesai bitti, kimse kalmadı 🩺 ${sc.name} için hazır mısın?`])
          : pick([`Merhaba canım, ben Dr. ${first} 🩺 bugün seni ne getirdi?`, `Hoş geldin tatlım, otur lütfen 🤍 nasıl hissediyorsun?`, `Ben Dr. ${first}, ${d.spec}. Anlat bakalım, neyin var? 💗`]) });
      if (op) quickPin(op, t);
      t.clock = { start: sc ? 1140 : 600, done: 0 };
      save();
      sfx('match');
    }
    location.replace(`#/chat/${t.id}`);
  }
  const klChoose = (c, S, x) => { S.ill = x.id; S.pick = []; return [pick(x.greet), pick(x.plan), ...(x.id === 'bosal' ? [klPen(c, x, S)] : [])]; };
  function klBar(c, th) {
    const S = th.site, ill = KL_ILL.find(x => x.id === S.ill), si = !ill ? 0 : S.pick.length ? 2 : 1;
    return `<button type="button" class="site-steps" data-sact="open">🩺 ${KL_STEPS.map((l, i) => i === si ? `<b>${l}</b>` : `<span>${i < si ? '✓ ' : ''}${l}</span>`).join(' → ')}<i>›</i></button>
      ${ill ? `<div class="site-qa">${ill.ans.map((a, i) => `<button type="button" data-sact="ans" data-v="${i}">💬 ${esc(a)}</button>`).join('')}</div>` : ''}`;
  }
  // ✍️ yazdığın mesaj: "boşalamıyorum" → şikayet ona döner; "kondomla rahat değilim" → kondomsuz tercihi; başka her şeye bot kuralları cevap verir (null)
  function klSay(c, th, text) {
    const S = th.site, lt = low(text), bo = KL_ILL.find(x => x.id === 'bosal');
    if (S.ill !== 'bosal' && /boşal|bosal|gelemiyor|bitiremiyor/.test(lt)) return klChoose(c, S, bo);
    if (/kondom/.test(lt) && /rahat|sevm|istem|olmuyor|zorlan|hissetm/.test(lt)) { S.nokon = true; return [klKon(c, bo)]; }
    return null;
  }
  function klAct(c, th, a, v, api) {
    const S = th.site, ill = KL_ILL.find(x => x.id === S.ill);
    if (a === 'open') return klSheet(c, th, api);
    if (a !== 'ans' || !ill) return;
    const t = ill.ans[+v], lt = low(t);
    if (ill.id === 'bosal' && /kondom/.test(lt)) { S.nokon = true; return api.say(t, [klKon(c, ill)]); }
    if (ill.id === 'bosal' && /elle/.test(lt)) return api.say(t, [pick(ill.care), klPen(c, ill, S)]);
    api.say(t, [pick(ill.care), pick(ill.ask)]);
  }
  // 📋 şikayet → tedaviler (izinleriyle) → ✅ onay: sohbete şikayet/tedavi notu, tedaviler ⚡ kısayollara, görüşme biter (th.site.done)
  function klSheet(c, th, api) {
    const S = th.site, sh = sheet('<div class="sheet-grip"></div><div id="klSh"></div>', 'light'), box = sh.el.querySelector('#klSh');
    const chips = list => list.map(e => `<span class="st-fe${evCls(e)}"${evStyle(e)}>${evEmo(e)}${esc(e.title)}</span>`).join('');
    const draw = () => {
      const ill = KL_ILL.find(x => x.id === S.ill), evs = ill ? ill.ev.map(klEv).filter(Boolean) : [];
      S.pick = S.pick.filter(id => { const e = evs.find(x => x.id === id); return e && klStat(c, e, S).ok; });
      const allows = feelEvents(c.allows || []), denies = feelEvents(c.denies || []);
      box.innerHTML = KL_CSS + (!ill
        ? `<h3>😣 Şikayetin ne?</h3><div class="kl-opts">${KL_ILL.map((x, i) => `<button type="button" class="btn ghost" data-kli="${i}">${x.ic} <b>${esc(x.name)}</b></button>`).join('')}</div>`
        : `<h3>💊 Tedavilerim <small class="cm-mute">· ${ill.ic} ${esc(ill.name)} · istediklerini seç</small></h3><div class="kl-opts">${evs.map(e => { const st = klStat(c, e, S), on = S.pick.includes(e.id);
            return `<div class="kl-tr${on ? ' on' : ''}${st.ok ? '' : ' no'}"${st.ok ? ` data-klt="${e.id}"` : ''}><i>${st.ok ? (on ? '✅' : '⬜') : st.lock ? '🔒' : '🚫'}</i><span><b>${evEmo(e)}${esc(e.title)}</b>
              ${klTell(c, e).map(x => `<small>"${esc(x)}"</small>`).join('')}${st.why ? `<em>${esc(st.why)}</em>` : ''}</span></div>`; }).join('')}</div>
          ${S.pick.length ? `<h3 style="margin-top:14px">📋 İzinlerim</h3>${klRules(c).map(([ic, t, x]) => `<p class="kl-rule"><span>${ic}</span><span><b>${esc(t)}</b> ${esc(x)}</span></p>`).join('')}
            ${allows.length ? `<small class="cm-mute">✅ İzin verdiklerim</small><div class="kl-chips">${chips(allows)}</div>` : ''}
            ${denies.length ? `<small class="cm-mute">🚫 İzin vermediklerim</small><div class="kl-chips">${chips(denies)}</div>` : ''}
            <p class="cm-mute" style="font-size:12.5px">Seçtiklerin: ${esc(evs.filter(e => S.pick.includes(e.id)).map(e => e.title).join(', '))}</p>
            <button type="button" class="btn primary" id="klGo" style="margin-top:10px;width:100%">✅ Onayla · muayeneye geç</button>` : ''}
          <button type="button" class="btn ghost sm" id="klIll" style="margin-top:10px">😣 Şikayeti değiştir</button>`);
      box.querySelectorAll('[data-kli]').forEach(b => b.onclick = () => { const x = KL_ILL[+b.dataset.kli], her = klChoose(c, S, x); save(); sh.close(); api.say(pick(x.say), her); });
      box.querySelectorAll('[data-klt]').forEach(el => el.onclick = () => { const id = el.dataset.klt; S.pick = S.pick.includes(id) ? S.pick.filter(x => x !== id) : [...S.pick, id]; save(); draw(); api.redraw(); });
      const ch = box.querySelector('#klIll');
      if (ch) ch.onclick = () => { S.ill = null; S.pick = []; save(); draw(); api.redraw(); };
      const go = box.querySelector('#klGo');
      if (go) go.onclick = () => { sh.close(); klConfirm(th, ill, evs.filter(e => S.pick.includes(e.id))); api.render(); };
    };
    draw();
  }
  function klConfirm(th, ill, evs) {
    const now = Date.now();
    msgsOf(th).push({ id: Store.uid(), from: 'sys', ts: now, text: `${ill.ic} Şikayet: ${ill.name}\n💊 Tedavi: ${evs.map(e => e.title).join(', ')} (⚡ kısayollarda)` },
      { id: Store.uid(), from: 'her', ts: now + 1, text: pick(['Önlüğümü giydim, hazırım canım 🥼 sen sadece rahatla', 'Kapıyı kilitledim tatlım, burada sadece ikimiz varız 🤍', 'Uzan bakalım canım, acele etmeden başlıyoruz 🩺']) });
    [...evs].reverse().forEach(e => quickPin(e, th));
    th.site.done = 1;
    save();
    sfx('match');
  }
  // SITE_CHAT: js/app/party-lia.js sonunda (ptBar / ptAct orada tanımlı, yüklenirken gerekli)
  function renderClinic(id, extra) {
    if (id === 'dr') { const dc = extra && klFind(extra); if (dc) return klStart(dc); }
    const c = id && byId(id);
    if (c) return renderClinicPage(c);
    const list = chars(), docs = klAll(), scs = (Stories.SCENES || []).filter(s => s.tag === 'tedavi');
    const klScRow = s => `<button type="button" class="ws-row" data-klsc="${esc(s.id)}" style="width:100%;text-align:left;border:0;font:inherit;cursor:pointer"><span style="font-size:1.8rem">${s.icon}</span><span class="ws-rin"><b>${esc(s.name)}</b>
          <small>${s.mode === 'seq' ? '👣 sırayla' : `🔓 ${s.need} adım yeter`} · 🎬 ${esc(s.open)}${s.fin ? ` · 🏁 ${esc(s.fin)}` : ''}</small><small>${esc(s.desc || '')}</small></span><i class="ws-go">›</i></button>`;
    view.innerHTML = wsPage('clinic', 'Carmen<i>Klinik</i>', 'carmenklinik.com', '#/booble', `
      <div class="ws-hero"><h1>Muayene, tedavi & gebelik takibi</h1><p>Rahatsızsan doktora görün · 🏥 tam check-up, 🎬 mesai sonrası muayeneler · döngü takvimi, riskli günler, hamilelik haftası</p></div>
      <h3 class="ws-h" style="margin:16px 4px 8px;font-size:1rem">👩‍⚕️ Doktorlar <small class="cm-mute">· ${docs.length} doktor · şikayetini seç, tedavini seç, muayene sohbette</small></h3>
      <div class="ws-btns" style="margin:0 var(--pad)"><button type="button" class="btn ghost sm" id="klNew">🔄 Yeni doktorlar</button></div>
      <div class="ws-list">${docs.map(c => { const d = klDoc(c), p = cmProt(c); return `<a class="ws-row" href="#/klinik/dr/${c.id}">${avatar(c, 46)}<span class="ws-rin"><b>Dr. ${esc(c.name)}${c.age ? `<small>, ${esc(c.age)}</small>` : ''}</b>
          <small>🩺 ${esc(d.spec)} · Oda ${d.room}${cmOnline(c) ? ' · <em class="cm-on">● Müsait</em>' : ''}</small><small>${p.need ? '🛡️ Kondomlu' : p.inside ? '💦 Kondomsuz, içe izinli' : '↩️ Kondomsuz, çekerek'} · ${esc(persOf(c).slice(0, 2).join(', '))}</small></span><i class="ws-go">›</i></a>`; }).join('')}</div>
      ${scs.some(s => s.baby) ? `<h3 class="ws-h" style="margin:16px 4px 8px;font-size:1rem">🍼 Bebek isteyen doktorlar <small class="cm-mute">· rızalı hamilelik · karar ikinizin</small></h3>
      <div class="ws-list">${scs.filter(s => s.baby).map(klScRow).join('')}</div>` : ''}
      ${scs.length ? `<h3 class="ws-h" style="margin:16px 4px 8px;font-size:1rem">🎬 Mesai sonrası muayeneler <small class="cm-mute">· rastgele bir doktorla 🏥 Muayene odasında başlar</small></h3>
      <div class="ws-list">${scs.filter(s => !s.baby).map(klScRow).join('')}</div>` : ''}
      ${list.length ? `<h3 class="ws-h" style="margin:16px 4px 8px;font-size:1rem">🤰 Hasta takibi</h3><div class="ws-list">${list.map(c => { const w = pregWeek(c), ph = CYCLE[cyclePhase(c)]; return `<a class="ws-row" href="#/klinik/${c.id}">${avatar(c, 46)}<span class="ws-rin"><b>${esc(c.name)}</b>
          <small>${w ? `🤰 ${w}. hafta · ${w < 13 ? '1.' : w < 27 ? '2.' : '3.'} üç ay · ${babyDad(c, 1)}` : `${ph.icon} Döngünün ${cycleDay(c)}. günü · ${ph.label}`}${c.births ? ` · 👶 ${c.births}${kidsLine(c)}` : ''} · 🍼 ${fmtL(milkPct(c) / 100 * milkCap(c))} ${milkTier(c)[2]}</small></span><i class="ws-go">›</i></a>`; }).join('')}</div>` : ''}`);
    $('#klNew').onclick = () => { klAds(true); renderClinic(); };
    // 🎬 Soğuk doktorlar bedenle tedavi etmez: sahne için onlar seçilmez · inside: içe izinli olan · baby: hamile olmayan doktor önce
    view.querySelectorAll('[data-klsc]').forEach(b => b.onclick = () => { const s = scs.find(x => x.id === b.dataset.klsc); let ok = docs.filter(c => !persOf(c).some(x => /soğuk/i.test(x)));
      [c => !s.inside || cmProt(c).inside, c => !s.baby || !pregWeek(c)].forEach(f => { const n = ok.filter(f); if (n.length) ok = n; });
      if (s && docs.length) klStart(pick(ok.length ? ok : docs), s); });
  }
  function renderClinicPage(c) {
    const w = pregWeek(c), day = cycleDay(c), ph = cyclePhase(c), fert = fertOf(c), first = c.name.split(' ')[0], mp = Math.round(milkPct(c)), cap = milkCap(c), mq = milkTier(c);
    const toRisk = ph === 'riskli' ? 0 : ((11 - day) + 28) % 28;
    const cal = Array.from({ length: 28 }, (_, i) => { const d = i + 1, k = d <= 5 ? 'regl' : d >= 11 && d <= 16 ? 'riskli' : ''; return `<span class="kl-d ${k}${d === day ? ' now' : ''}">${d}</span>`; }).join('');
    const baby = w ? BABY.find(b => w <= b[0]) || BABY[BABY.length - 1] : null, us = w ? (US_NOTE.find(n => w <= n[0]) || US_NOTE[US_NOTE.length - 1])[1] : '';
    view.innerHTML = wsPage('clinic', 'Carmen<i>Klinik</i>', 'carmenklinik.com/hasta/' + first.toLocaleLowerCase('tr'), '#/klinik', `
      <div class="ws-sec kl-head">${avatar(c, 64)}<div><b>${esc(c.name)}</b><small>${esc([c.age && c.age + ' yaş', c.city].filter(Boolean).join(' · '))}</small>
        <small>${w ? `🤰 Hamile · ${w}. hafta · ${babyDad(c)}` : `${CYCLE[ph].icon} ${CYCLE[ph].label}`} · 🌱 doğurganlık %${fert}${c.births ? ` · 👶 ${c.births} doğum${kidsLine(c)}` : ''}</small></div></div>
      ${w ? `<section class="ws-sec"><h3>🤰 Hamilelik</h3>
          <div class="kl-bar"><i style="--w:${Math.min(100, w / 40 * 100)}%"></i></div><small class="cm-mute">${w}/40 hafta · ${w < 13 ? 'ilk' : w < 27 ? 'ikinci' : 'son'} üç ay · doğuma ${Math.max(0, 40 - w)} hafta (≈ ${Math.max(0, 40 - w) * 2} saat sohbet)</small>
          <div class="kl-baby"><span>${baby[2]}</span><p>Bebeğin şu an bir <b>${baby[1]}</b> kadar · yaklaşık <b>${baby[3]} cm</b></p></div>
          <p class="kl-us">🖥️ <b>Ultrason notu:</b> ${esc(us)}</p></section>`
        : `<section class="ws-sec"><h3>🩸 Döngü takvimi</h3><div class="kl-cal">${cal}</div>
          <div class="kl-leg"><span class="regl">Regl (1–5)</span><span class="riskli">Riskli (11–16)</span><span class="now">Bugün: ${day}. gün</span></div>
          <p>${ph === 'riskli' ? `🔥 <b>Şu an riskli günlerde.</b> Hamile kalma ihtimali ×${CYCLE.riskli.mul}.` : ph === 'regl' ? `🩸 <b>Regl döneminde.</b> Hamile kalma ihtimali çok düşük (×${CYCLE.regl.mul}).` : `🌸 Düşük riskli günler. Riskli günlere <b>${toRisk} gün</b> (≈ ${toRisk * 24} saat sohbet).`}</p></section>`}
      <section class="ws-sec"><h3>🌱 Doğurganlık</h3><div class="kl-bar fert"><i style="--w:${fert}%"></i></div>
        <small class="cm-mute">%${fert}${fert >= 80 ? ' · çok doğurgan' : fert <= 15 ? ' · neredeyse kısır' : ''} · bugünkü çarpan ×${CYCLE[ph].mul} → etkin %${Math.min(100, Math.round(fert * CYCLE[ph].mul))}</small></section>
      <section class="ws-sec"><h3>🍼 Süt</h3><div class="kl-bar"><i style="--w:${mp}%"></i></div>
        <small class="cm-mute">Göğüslerde ${fmtL(mp / 100 * cap)} / ${fmtL(cap)} (%${mp}) · saatte ${fmtL(cap * .05)} dolar</small>
        <p>${mp >= 90 ? '😣 Göğüsleri taşmak üzere, acilen boşaltılmalı.' : mp >= 50 ? (w ? '🤰 Süt veriyor; sağılmaya hazır.' : '🍼 Göğüsleri dolu; sağılmaya hazır.') : mp >= 10 ? '💧 Biraz süt var, dolmaya devam ediyor.' : '🫙 Göğüsleri boş; birkaç saat dinlenmeli.'}</p>
        <p>${mq[2]} Süt kalitesi: ${mq[3]} (${Math.round(milkQ(c))}/100)</p>
        ${spMilkOf(c) ? `<p>✨ Özel sütü: ${esc(spMilkOf(c))}</p>` : ''}
        <p>🥛 Bugüne kadar verdiği süt: ${fmtL(+c.milkL || 0)}</p>
        <p>🤱 Son emzirme: ${c.lastNurse ? `${agoText(c.lastNurse)} · toplam ${+c.nurseN || 0} kez` : 'henüz yok'}${mp < 95 ? ` · taşmasına ≈ ${Math.ceil((95 - mp) / 5)} saat sohbet` : ' · <b>taşmak üzere</b>'}</p><a class="btn ghost sm" href="#/kitap/sut">🍼 Süt Kitabı</a></section>
      <section class="ws-sec"><h3>🧪 Testler</h3><div class="ws-btns"><button type="button" class="btn ghost sm" id="klTest">🧪 Gebelik testi</button><a class="btn ghost sm" href="#/p/${c.id}">👤 Profil</a><button type="button" class="btn primary sm" id="klChat">💬 Ona yaz</button></div>
        <p id="klRes" class="kl-res" hidden></p></section>`);
    $('#klTest').onclick = () => { const r = $('#klRes'); r.hidden = false; r.innerHTML = w ? '➕➕ <b>Pozitif.</b> Tebrikler, hamile 🤰' : '➖ <b>Negatif.</b> Hamile değil.'; sfx(w ? 'preg' : 'match'); };
    // 🎭 hasta takibinden yazınca: o hasta, sen doktor ("Doktor – Hasta" fantezisiyle başlar)
    $('#klChat').onclick = () => {
      const rp = klEv('Doktor – Hasta'), now = Date.now();
      if (!rp) return openChat(c);
      const t = newThread(c, 'CarmenKlinik');
      msgsOf(t).push({ id: Store.uid(), from: 'sys', ts: now, text: `🕰️ 11:00 · CarmenKlinik · Muayene odası`, scene: { place: 'calisma', icon: '🩺', name: 'CarmenKlinik', hint: `Muayene odası · hasta: ${first}${w ? ` · 🤰 ${w}. hafta kontrolü` : ''}` } });
      rpBegin(t, rp, now + 1);
      msgsOf(t).push({ id: Store.uid(), from: 'her', ts: now + 2, text: pick(w ? ['Doktor bey, bebeğin kontrolüne geldim… ama başka bir şey de soracağım 🙈', 'Ultrasondan önce… beni biraz muayene eder misiniz? 😳']
        : ['Doktor bey… şikayetimi anlatmaya utanıyorum 🙈', 'Muayene masasına mı uzanayım? Kıyafetlerimi çıkarayım mı? 😳', 'Bir haftadır içim içimi yiyor doktor bey, bakar mısınız? 🥺', 'Kapıyı kilitler misiniz? Anlatacağım şey biraz özel 😏']) });
      t.clock = { start: 660, done: 0 };
      save();
      sfx('match');
      location.hash = `#/chat/${t.id}`;
    };
  }

  /* 💼 CarmenJobs (#/is, #/is/<id>): karakterin mesleğine göre iş yeri ilanı; başvurunca mülakat sohbeti açılır:
   * 📍 iş yeri kartı + 🕰️ 10:00, rol fantezisi olayı ⚡ kısayola sabitlenir, karakter rolün kıyafetini giyer */
  const JOB_ROLES = [
    // 🎭 2. set roller (genel kurallardan önce)
    { re: /hostes|kabin/, rp: 'hostes – yolcu', place: 'calisma', ic: '✈️', you: ['Yolcu olarak', 'Yeni kabin ekibi olarak'], wear: 'hosteskost', co: ['Carmen Airlines', 'Anadolu Havayolları', 'SkyLine'], greet: ['Hoş geldiniz efendim ✈️ kemerinizi ben bağlayayım mı?', 'Işıklar birazdan sönecek… bir isteğiniz var mı efendim? 😏'] },
    { re: /kaptan|pilot|denizci|dalış/, rp: 'kaptan kadın', place: 'calisma', ic: '⚓', you: ['Yeni tayfa olarak', 'İkinci kaptan adayı olarak'], wear: 'kaptankost', co: ['Kızıl Martı Denizcilik', 'Ege Yat Turları', 'Carmen Airlines'], greet: ['Kamarama hoş geldin tayfa ⚓ kapıyı kilitle', 'Burada emirleri ben veririm… anlaştık mı? 😏'] },
    { re: /şoför|sürücü|taksi|kurye/, rp: 'taksi şoförü', place: 'araba', ic: '🚕', you: ['Gece yolcusu olarak', 'Yeni şoför olarak'], wear: 'taksikost', co: ['Gece Taksi', 'Sarı Kurye', 'Şehir Transfer'], greet: ['Atla bakalım 🚕 mülakatı yolda yaparız', 'Taksimetreyi açtım… nereye gidiyoruz? 😏'] },
    { re: /yazılım|mühendis|veri bilim|robot|teknisyen/, rp: 'android', place: 'calisma', ic: '🤖', you: ['Komutan olarak', 'Yeni mühendis olarak'], wear: 'androidkost', co: ['Kuzey Teknoloji', 'Nova Robotik', 'Atlas Savunma'], greet: ['Komutan, sistem hazır 🤖 testlere başlayalım mı?', 'Protokol 7 devrede… emrinizi bekliyorum 😏'] },
    { re: /çiçekçi|bahçıvan|botanik|peyzaj|orman/, rp: 'elf prensesi', place: 'calisma', ic: '🧝‍♀️', you: ['Şövalye olarak', 'Yeni bahçıvan olarak'], wear: 'elfkost', co: ['Ay Bahçesi', 'Yeşil Vadi Fidanlık', 'Orman Evi'], greet: ['Bahçeme hoş geldin ölümlü 🧝‍♀️ çiçeklere dikkat et', 'Seralar boş, sadece ikimiz varız 🌿'] },
    { re: /ceo|genel müdür|kurucu|direktör|kuyumcu/, rp: 'kraliçe', place: 'calisma', ic: '👑', you: ['Hizmetkâr olarak', 'Asistan olarak'], wear: 'kralicekost', co: ['Taç Holding', 'Royal Mücevher', 'Altın Kule'], greet: ['Diz çök ve başvurunu anlat 👑', 'Ofisime hoş geldin… burada benim kurallarım geçer 😏'] },
    { re: /kütüphane|arşiv|ilahiyat|rahibe/, rp: 'rahibe', place: 'calisma', ic: '🕯️', you: ['Günahkâr olarak', 'Yeni çalışan olarak'], wear: 'rahibekost', co: ['Eski Manastır Vakfı', 'Sessiz Kütüphane', 'Tarih Arşivi'], greet: ['Sessiz ol evladım 🕯️ burada fısıldayarak konuşuruz', 'Bu saatte kimse gelmez… günahlarını anlat 😳'] },
    { re: /sosyal hizmet|gönüllü|hayır/, rp: 'melek', place: 'calisma', ic: '😇', you: ['Ölümlü olarak', 'Gönüllü olarak'], wear: 'melekkost', co: ['Melek Eli Derneği', 'Umut Vakfı'], greet: ['Hoş geldin 😇 sana yardım etmek için buradayım', 'Kanatlarımı saklıyorum ama… sana gösterebilirim 😏'] },
    { re: /hemşire|doktor|hekim|eczacı|ebe|diyetisyen|fizyoterap|psikolog|veteriner|sağlık|tıp/, rp: 'doktor', place: 'calisma', ic: '🩺', you: ['Hasta olarak muayeneye', 'Yeni doktor olarak'], wear: 'hemsirekost', co: ['Lale Klinik', 'Şifa Hastanesi', 'Moda Sağlık Merkezi'], greet: ['Buyurun, oturun lütfen 🩺 şikayetinizi anlatın bakalım…', 'Hoş geldiniz, kapıyı kapatır mısınız? Muayeneye başlayalım 😏'] },
    { re: /öğretmen|akademisyen|profesör|hoca|eğitmen|araştırma|okutman/, rp: 'kadın hoca', place: 'kampus', ic: '👩‍🏫', you: ['Öğrenci olarak', 'Asistan olarak'], wear: 'cb:prof', co: ['Boğaziçi Akademi', 'Kuzey Üniversitesi', 'Ege Koleji'], greet: ['Gir bakalım… notların pek parlak değil, ne yapacağız seninle? 👩‍🏫', 'Ofis saatime tam zamanında geldin, otur 😏'] },
    { re: /öğrenci|stajyer/, rp: 'hoca', place: 'kampus', ic: '🎒', you: ['Hoca olarak', 'Danışman olarak'], wear: 'ogrencikost', co: ['Kuzey Üniversitesi', 'Marmara Kampüsü'], greet: ['Hocam, notumu konuşmaya geldim… 🙈', 'Hocam, ödevi getirdim ama bir şey daha sormam lazım 😳'] },
    { re: /polis|güvenlik|asker|bekçi|dedektif|komiser/, rp: 'polis', place: 'calisma', ic: '🚓', you: ['Şüpheli olarak ifadeye', 'Yeni memur olarak'], wear: 'poliskost', co: ['Merkez Karakolu', 'Asayiş Şube', 'Özel Güvenlik A.Ş.'], greet: ['Otur. Sorgu odasında yalnızız, kamera kapalı 🚓', 'Ellerini masaya koy… dün gece neredeydin? 😏'] },
    { re: /masöz|masaj|spa|estetisyen|güzellik|kuaför|terapist|yoga|pilates|makyaj/, rp: 'masöz', place: 'calisma', ic: '💆', you: ['Müşteri olarak randevuya', 'Yeni çalışan olarak'], wear: 'masozkost', co: ['Elit Spa', 'Lotus Wellness', 'İpek Güzellik'], greet: ['Hoş geldiniz 💆 havlunuzu alıp yüzüstü uzanır mısınız?', 'Masaj yağını ısıttım… sırtınızdan başlayalım 😏'] },
    { re: /temizlik|hizmetçi|garson|aşçı|bakıcı|dadı|otel|resepsiyon|kat görevlisi|barmen/, rp: 'hizmetçi', place: 'senin-evin', ic: '🧹', you: ['Ev sahibi olarak', 'İşveren olarak'], wear: 'hizmetcikost', co: ['Ev Hizmetleri Ltd.', 'Grand Otel', 'Lezzet Restoran'], greet: ['İyi günler efendim 🧹 bugün nereden başlamamı istersiniz?', 'Yatak odasını topladım… başka bir isteğiniz var mı? 😏'] },
    { re: /.*/, rp: 'patron', place: 'calisma', ic: '💼', you: ['Yeni patron olarak', 'Yönetici adayı olarak'], wear: 'cb:ofis2', co: ['Atlas Holding', 'Nova Medya', 'Zirve Danışmanlık', 'Kuzey Teknoloji', 'Mavi Ajans'], greet: ['Hoş geldiniz, sizi bekliyordum 💼 kahvenizi masanıza bıraktım.', 'Toplantı odası boş, orada konuşalım mı? Kapıyı kilitlerim 😏'] }
  ];
  const JOB_REQ = ['Esnek çalışma saatlerine uyum (gece mesaisi dahil 😏)', 'Takım çalışmasına ve yakın temasa yatkın', 'Gizlilik konusunda titiz', 'Stresli anlarda sakin kalabilen', 'Fazla mesaiden kaçmayan', 'Güler yüzlü ve iletişimi güçlü', 'Kıyafet yönetmeliğine uyacak', 'Yönetimle birebir çalışmaya istekli'];
  const jobRole = c => JOB_ROLES.find(r => r.re.test(low(c.job))) || JOB_ROLES[JOB_ROLES.length - 1];
  // genel 💼 (Patron – Sekreter) rolü sadece ofis işlerine uyar
  const JOB_OFFICE = /sekreter|asistan|ofis|müdür|yönetici|muhasebe|insan kaynak|pazarlama|satış|danışman|banka|halkla ilişkiler|editör|ajans/;
  const jobFits = c => jobRole(c) !== JOB_ROLES[JOB_ROLES.length - 1] || JOB_OFFICE.test(low(c.job));
  const jobCo = c => cmPick(c, 'co', jobRole(c).co);
  /* 💼 Kazandıran işler (CarmenJobs → 🏦 CarmenBank): sohbet "💼 İş için" olur (th.job = { id, at: başladığı mesaj, ts, preg: başta hamile miydi });
   * iş süresince yazılan olaylardan ücret hesaplanır, ✅ İşi bitir → bakiyeye yatar (S().user.bank hareketleri). cool: aynı işe tekrar için saat */
  const GIG_DK = { small: 300, mid: 500, big: 900, huge: 1400 };
  const gigDick = () => ((Stories.ME_DICK || {}).size || {})[S().user.dick];
  const GIGS = [
    { id: 'donor', ic: '🧪', name: 'Sperm donörü', co: 'CarmenKlinik Tüp Bebek Merkezi', cool: 24, who: 'Klinik hemşiresi',
      say: ['Ben {o}, numune odasından sorumlu hemşireyim. Kimse seni orada dergilerle yalnız bırakmıyor 😏 Elimle, ağzımla yardımcı olurum; tek kural: numune kaba gidecek, ne kadar yoğun o kadar iyi.',
        'Merhaba, ben {o} 🩺 Bağışçılarımıza özel ilgi gösteriyorum. Odaya beraber gireceğiz, seni hazırlayacağım, son anda kabı ben tutacağım. Birkaç gün biriktirirsen ücretin artar 😉'],
      greet: ['Numune odası hazır 🧪 kapıyı kilitledim, önlüğümü çıkarayım mı? 😏', 'Hoş geldin 🩺 kabı masaya koydum… ama acele etme, yardım edeceğim 😈'],
      desc: 'Klinikte numune ver. Ücret 💦 Cum değerine ve yoğunluğa (Cumming Size) göre; uzun süre vermediysen kalite primi. En fazla 2 numune sayılır.',
      pay: s => {
        if (!s.cum) return [['Numune yok', 0]];
        const n = Math.min(2, s.cum), d = gigDays('donor'), k = d == null ? 1.5 : 1 + .25 * Math.min(4, Math.floor(d));
        const base = n * (250 + Math.round(s.cumP * 4)) + Math.min(3, s.sizes) * 100;
        return [[`💦 Numune ×${n} (Cum ${s.cumP})`, n * (250 + Math.round(s.cumP * 4))], [`🧪 Yoğunluk ×${Math.min(3, s.sizes)}`, Math.min(3, s.sizes) * 100], [`⏳ Bekleme primi ×${k}`, Math.round(base * (k - 1))]];
      } },
    { id: 'model', ic: '🍆', name: 'Beden modeli', co: 'Nova Studio', cool: 12, who: 'Çekim partneri',
      say: ['Ben {o}, Nova Studio\'nun modeliyim 📸 Seninle partner olarak poz vereceğim: farklı pozlar, göğüs, kalça yakın çekimleri; finali kameraya, dışarıda çekiyoruz. Ücretin bedenine göre.',
        'Selam, ben {o} 🎬 Bu çekimde ikimiz varız, kamera her şeyi alıyor. Ne kadar çok poz o kadar çok para; son kare dışarıda, üstüme 😏'],
      greet: ['Işıklar hazır, kamera kayıtta 📸 üstündekileri çıkar, ilk poz bende 😏', 'Fotoğrafçı çıktı, sadece ikimiz ve kamera kaldık 🎬 başlayalım mı?'],
      desc: 'Çekimde poz ver. Taban ücret 🍆 Dick Size\'a göre; her farklı poz, onun orgazmı ve final çekimi (dışarı boşalma) prim.',
      req: () => gigDick() ? '' : 'Ben → Profil\'den 🍆 Dick Size seç',
      pay: s => {
        if (!s.pos && !s.body) return [['Çekim yapılmadı', 0]];
        const p = Math.min(10, s.pos + s.body);
        return [[`🍆 Çekim ücreti (${S().user.dick})`, GIG_DK[gigDick()] || 500], [`📸 Poz ×${p}`, p * 60], [`💗 Onun orgazmı ×${Math.min(2, s.org)}`, Math.min(2, s.org) * 150], ['💦 Final çekimi', s.out ? 200 : 0]];
      } },
    { id: 'surrogate', ic: '🤰', name: 'Bebek isteyen çift', co: 'Umut Aile Merkezi', cool: 0, who: 'Bebek isteyen kadın',
      say: ['Ben {o}. Eşimle yıllardır bebek istiyoruz ama olmuyor… Senden tek bir şey istiyoruz 🥺 Hap kullanmıyorum, içime bırakacaksın. Hamile kalırsam çift olarak cömertçe ödeyeceğiz.',
        'Merhaba, ben {o} 🤍 Eşim biliyor ve razı. Riskli günlerimdeyim, korunmayacağız; her deneme için de ödeme var ama asıl ödül bebek.'],
      greet: ['Eşim bu gece evde değil… biliyorsun neden buradasın 🥺🤍', 'Riskli günlerimdeyim, hazırım… lütfen bu sefer olsun 🤰'],
      desc: 'Çift bebek istiyor: içe izin veren, hap kullanmayan karakterle. Hamile kalırsa büyük ödeme; kalmazsa her deneme küçük ücret (en fazla 3).',
      need: ch => !ch ? '' : (ch.fields || {}).hamile ? 'Zaten hamile' : protGet(ch).ice !== 'var' ? 'İçe izin vermiyor' : protGet(ch).hap === 'var' ? 'Doğum kontrol hapı kullanıyor' : '',
      pay: s => s.preg ? [['🤰 Hamile kaldı · çiftin ödemesi', 15000]] : [[`💦 Deneme ×${Math.min(3, s.inside)}`, Math.min(3, s.inside) * 300]] },
    { id: 'masor', ic: '💆', name: 'Masör', co: 'Lotus Wellness', cool: 6, who: 'Müşteri',
      say: ['Ben {o}, Lotus Wellness\'ta randevum var ve masörüm sen olacaksın 💆 Sırtımdan başla, yağı bol koy. Gerisine ben karar veririm; beğenirsem bahşişim cömert olur 😏',
        'Selam, ben {o} 🌸 Haftalık masajım, bu sefer yeni masör istedim. Önce gerçekten masaj; sonra… ellerine bağlı. Hoşlanmadığım bir şey yaparsan bahşiş yok.'],
      greet: ['Havlum altında hiçbir şey yok 💆 yağı ısıttın mı?', 'Yüzüstü uzandım… sırtımdan başla, sonra bakarız 😏'],
      desc: 'Masajla başla, nereye kadar gideceğine o karar verir. Bahşiş 💗 Uyarılma\'sına, ❤️ sevdiği olaylara ve orgazmına göre; 💔 sevmediği / 🚫 izin vermediği kesinti.',
      pay: s => !s.massage ? [['Masaj yapılmadı', 0]] : [['💆 Seans ücreti', 300], [`🤲 Masaj ×${Math.min(5, s.massage)}`, Math.min(5, s.massage) * 80], [`💗 Bahşiş (Uyarılma ${s.uyar})`, Math.round(s.uyar * 5)],
        [`❤️ Sevdiği ×${s.liked}`, s.liked * 50], [`💗 Orgazm ×${Math.min(2, s.org)}`, Math.min(2, s.org) * 200], [`💔 Sevmediği / izinsiz ×${s.bad}`, -150 * s.bad]] }
  ];
  const gigOf = id => GIGS.find(g => g.id === id);
  // 🚫 bu işe engel: senin şartın (req) ya da karakterin şartı (need)
  const gigNo = (g, ch) => (g.req ? g.req() : '') || (g.need && ch ? g.need(ch) : '');
  const gigDays = id => { const b = (S().user.bank || []).find(x => x.job === id); return b ? (Date.now() - b.ts) / 864e5 : null; };
  // ⏳ tekrar için kalan saat (0: hazır)
  const gigWait = g => { const b = g.cool && (S().user.bank || []).find(x => x.job === g.id); return b ? Math.max(0, Math.ceil(g.cool - (Date.now() - b.ts) / 36e5)) : 0; };
  // iş başladığından beri yazılan olaylar
  function gigStats(t, ch) {
    const all = allEvents(), evs = msgsOf(t).slice(t.job.at).filter(m => m.from === 'me' && m.ev).map(m => all.find(e => e.id === m.ev)).filter(Boolean);
    const tg = e => (e.tags || []).map(low), pv = (c, me, l) => { const p = allParams().find(x => (x.who === 'me') === me && low(x.label) === l); return p && c ? paramVal(c, p) : 0; };
    const cums = evs.filter(e => tg(e).includes('boşalma'));
    return { evs, cum: cums.length, inside: cums.filter(isInsideCum).length, out: cums.some(e => !tg(e).includes('vajinal') && !tg(e).includes('anal')),
      sizes: evs.filter(e => low(catOfEv(e).label) === 'cumming size').length, org: evs.filter(e => low(e.title) === 'orgazm').length,
      pos: new Set(evs.filter(e => (catOfEv(e).tags || []).includes(CHAT_TOP_TAG)).map(e => e.id)).size,
      body: evs.filter(e => ['göğüs', 'kalça', 'kıyafet'].some(x => tg(e).includes(x))).length,
      massage: evs.filter(e => /masaj|massage|masöz/i.test([e.title, ...(e.tags || []), e.desc || ''].join(' '))).length,
      liked: evs.filter(e => ((ch || {}).likes || []).includes(e.id)).length, bad: evs.filter(e => [...((ch || {}).dislikes || []), ...((ch || {}).denies || [])].includes(e.id)).length,
      uyar: pv(ch, false, 'uyarılma'), cumP: pv(S().user, true, 'cum'), preg: !!((ch || {}).fields || {}).hamile && !t.job.preg };
  }
  const gigPay = (t, ch) => { const g = gigOf(t.job.id), lines = g.pay(gigStats(t, ch)); return { g, lines, total: Math.max(0, lines.reduce((a, [, v]) => a + v, 0)) }; };
  // 🌿 Gerçekçi Mod: sitelerdeki ödemeler profildeki bakiyeden düşer; yetmezse false (mod kapalıyken hep true, ücretsiz)
  function realPay(amt, label) {
    amt = Math.round(+amt || 0);
    if (!realOn() || amt <= 0) return true;
    const u = S().user, bal = u.money != null ? +u.money : START_MONEY;
    if (bal < amt) { notify(`Bakiye yetersiz: ${amt.toLocaleString('tr-TR')}₺ gerekli, bakiyen ${money()}`, '💸'); return false; }
    bankAdd(-amt, label);
    notify(`-${amt.toLocaleString('tr-TR')}₺ · ${label}`, '💸');
    return true;
  }
  // 🏦 bakiyeye ekler ve hareket yazar (en yeni başta, en fazla 200)
  function bankAdd(amt, label, job) {
    const u = S().user;
    u.money = (u.money != null ? +u.money : START_MONEY) + amt;
    u.bank = [{ ts: Date.now(), amt, label, job }, ...(u.bank || [])].slice(0, 200);
    save();
  }
  // 💼 sohbeti işe bağlar (başlangıç mesajıyla)
  function gigStart(t, ch, g) {
    t.job = { id: g.id, at: msgsOf(t).length, ts: Date.now(), preg: !!(ch.fields || {}).hamile };
    msgsOf(t).push({ id: Store.uid(), from: 'sys', ts: Date.now(), text: `💼 İş başladı: ${g.ic} ${g.name} · ${g.co}\n${g.desc}` });
    save();
  }
  // seçim sayfası: işler (bekleme / şart) → done(g)
  function gigSheet(ch, done) {
    const sh = sheet(`<div class="sheet-grip"></div><h3>💼 Hangi iş?</h3>
      <div class="ws-list">${GIGS.map(g => { const w = gigWait(g), nd = gigNo(g, ch); return `<button type="button" class="ws-row" data-gig="${g.id}"${w || nd ? ' disabled style="opacity:.5"' : ''}><span class="ws-ric jb-ic">${g.ic}</span>
        <span class="ws-rin"><b>${esc(g.name)}</b><small>${esc(g.co)}</small><small>${w ? `⏳ ${w} saat sonra` : nd ? `🚫 ${esc(nd)}` : esc(g.desc)}</small></span></button>`; }).join('')}</div>`, 'light');
    sh.el.onclick = e => { const b = e.target.closest('[data-gig]'); if (!b || b.disabled) return; sh.close(); done(gigOf(b.dataset.gig)); };
  }
  // 📋 işin ilanları: şartı tutan Carmen.com kadınlarından 3'ü (her iş kendi sırasıyla)
  const gigAds = g => cmAll().filter(c => !g.need || !g.need(c)).sort((a, b) => cmNum(a, 'gig' + g.id, 997) - cmNum(b, 'gig' + g.id, 997)).slice(0, 3);
  // 🛡️ sınırları: korunma kademesi, ❤️ sevdikleri, 🚫/💔 asla dedikleri (koyu)
  function gigLimits(c) {
    const p = protGet(c), t = ids => feelEvents(ids || []).slice(0, 4).map(e => e.title).join(', ');
    const prot = p.kon === 'var' ? '🛡️ <b>Kondom şartım var, kondomsuz olmaz.</b>' : p.ice === 'yok' ? '↩️ Kondom şart değil ama <b>içime boşalmak yok</b>, dışarı.'
      : p.hap === 'var' ? '💊 Hap kullanıyorum, içime boşalabilirsin.' : p.ice === 'var' ? '🤰 Hap kullanmıyorum; içime boşalırsan hamile kalabilirim.' : '🛡️ Korunmayı orada konuşuruz.';
    const pids = PROT_T.map(protEvId), no = t([...(c.denies || []).filter(id => !pids.includes(id)), ...(c.dislikes || [])]);
    return [prot, t(c.likes) && `❤️ Sevdiklerim: ${esc(t(c.likes))}`, no && `🚫 <b>Asla: ${esc(no)}</b>`].filter(Boolean);
  }
  const gigShort = c => { const p = protGet(c); return p.kon === 'var' ? '🛡️ Kondomlu' : p.ice === 'yok' ? '↩️ Dışarı' : p.hap === 'var' ? '💊 Hap, içe izinli' : p.ice === 'var' ? '🤰 Hapsız, içe izinli' : '🛡️ Konuşulur'; };
  function renderGigAd(g, c) {
    const first = c.name.split(' ')[0], w = gigWait(g), nd = gigNo(g, c);
    view.innerHTML = wsPage('jobs', 'Carmen<i>Jobs</i>', `carmenjobs.com/is/${g.id}`, '#/is', `
      <div class="ws-sec jb-top"><span class="jb-logo">${g.ic}</span><div><small>${esc(g.co)} · 📍 ${esc(c.city || 'Merkez')}</small><h2>${esc(g.name)}</h2>
        <small>${g.cool ? `⏳ ${g.cool} saatte bir` : '🤰 Tek seferlik büyük ödeme'} · ücret işi nasıl yaptığına göre</small></div></div>
      <section class="ws-sec jb-hr">${avatar(c, 56)}<div><small>${esc(g.who)}</small><b>${esc(c.name)}${c.age ? `<small>, ${esc(c.age)}</small>` : ''}</b><small>${esc(persOf(c).slice(0, 2).join(', '))}</small></div></section>
      <section class="ws-sec"><h3>💬 ${esc(first)} anlatıyor</h3><p>${esc(cmPick(c, 'gs' + g.id, g.say).replace(/\{o\}/g, first))}</p></section>
      <section class="ws-sec"><h3>📏 Sınırlarım</h3><ul class="cm-good">${gigLimits(c).map(x => `<li>${x}</li>`).join('')}</ul></section>
      <section class="ws-sec"><h3>💰 Ücret</h3><p class="cm-mute">${esc(g.desc)}</p></section>
      <div class="ws-sec"><button type="button" class="btn primary" id="gigGo"${w || nd ? ' disabled' : ''}>${w ? `⏳ ${w} saat sonra` : nd ? `🚫 ${esc(nd)}` : '💼 İşi kabul et'}</button></div>`);
    $('#gigGo').onclick = () => {
      const ch = cmAdopt(c, 'job'), t = newThread(ch, g.name);
      gigStart(t, ch, g);
      msgsOf(t).push({ id: Store.uid(), from: 'her', ts: Date.now() + 1, text: cmPick(c, 'gg' + g.id, g.greet) });
      save();
      sfx('match');
      location.hash = `#/chat/${t.id}`;
    };
  }
  /* 📍 Okul ve ofis mekanları: CarmenSchool / CarmenJobs ilanında "Nerede buluşalım?" ile seçilir, sohbette ⚡ çubuğundan aralarında geçilir.
   * fx = orada önerilen fanteziler (olay başlığı), ev = orada önerilen olaylar (id); sahne kartı { place, name: n } ile tanınır (spotOf) */
  const SITE_SPOTS = {
    kampus: [
      { k: 'amfi', ic: '🏛️', n: 'Boş amfi', hint: 'Sıralar boş, kürsünün lambası yanıyor; tahtada yarım kalmış bir formül.', fx: ['Kadın Hoca – Öğrenci'], ev: ['mvsc01podium', 'mvsc05chalk', 'mvsc07under', 'mvsc08lectern', 'mvsc04backrow', 'mvsc20cream', 'mvsc21bell'] },
      { k: 'hoca', ic: '🚪', n: 'Hocanın odası', hint: 'Ofis saati; masada okunmamış sınav kâğıtları, kırmızı kalem, kapıda "Meşgul" yazısı.', fx: ['Kadın Hoca – Öğrenci', 'Hoca – Öğrenci'], ev: ['mvsc02grading', 'mvsc09exam', 'mvsc14redpen', 'mvsc16appeal', 'mvsc13glasses', 'mvsc18paper', 'mvsc19glasses'] },
      { k: 'dekan', ic: '🪑', n: 'Dekanlık', hint: 'Deri koltuk, ağır perdeler; dekan toplantıda, oda boş.', fx: ['Fakülte – Hukuk'], ev: ['mvsc03dean', 'mvsc15dean', 'mvsc10detention', 'mvsc16appeal'] },
      { k: 'kutup', ic: '📚', n: 'Kütüphane', hint: 'En arka raflar, tozlu ciltler; kütüphaneci çoktan gitti.', fx: ['Fakülte – Edebiyat', 'Hoca – Öğrenci'], ev: ['mvsc06stacks', 'mvsc04backrow', 'mvsc13glasses'] },
      { k: 'lab', ic: '🔬', n: 'Laboratuvar', hint: 'Floresan ışık, önlükler askıda; laboratuvar gece yarısına kadar açık.', fx: ['Fakülte – Tıp', 'Fakülte – Mühendislik'], ev: ['mvsc09exam', 'mvsc02grading', 'mvsc19glasses'] },
      { k: 'atolye', ic: '🎨', n: 'Resim atölyesi', hint: 'Boya kokusu, şövaleler, model kürsüsü boş.', fx: ['Fakülte – Güzel Sanatlar'], ev: ['mvsc05chalk', 'mvsc13glasses', 'mvsc14redpen'] },
      { k: 'dans', ic: '🩰', n: 'Dans stüdyosu', hint: 'Aynalı duvarlar, bar, hafif bir müzik; ayakkabılar kapının önünde.', fx: ['Dans Hocası – Öğrenci'], ev: ['mvsc11barre', 'mvsc12mirror', 'mvsc17stretch'] },
      { k: 'spor', ic: '🏐', n: 'Spor salonu', hint: 'Matlar serili, soyunma odasında duşlar damlıyor; antrenman bitti.', fx: ['Fakülte – Spor Bilimleri'], ev: ['mvsc17stretch', 'mvsc10detention', 'mvsc12mirror'] }
    ],
    ofis: [
      { k: 'masa', ic: '🖥️', n: 'Onun masası', hint: 'Açık ofis boşaldı; masa lambası, dağınık dosyalar, döner sandalye.', fx: ['Patron – Sekreter'], ev: ['mvof01desk', 'mvof05bent', 'mvof06ondesk', 'mvof15tease', 'mvof16foot', 'mvof17drawer', 'mvof13lick', 'mvof11anal', 'mvof22cream', 'mvof24skirt'] },
      { k: 'patron', ic: '👠', n: 'Patronun odası', hint: 'Deri koltuk, şehre bakan cam, kapı kilitli.', fx: ['Ofis – Patroniçe', 'Patron – Sekreter'], ev: ['mvof07boss', 'mvof12bossbj', 'mvof02chair', 'mvof08window', 'mvof21review', 'mvof23glasses'] },
      { k: 'mulakat', ic: '🗂️', n: 'Mülakat odası', hint: 'Tek masa, iki sandalye, kamera kapalı.', fx: ['Ofis – İK Uzmanı'], ev: ['mvof21review', 'mvof06ondesk', 'mvof16foot', 'mvof15tease'] },
      { k: 'toplanti', ic: '📊', n: 'Toplantı odası', hint: 'Uzun masa, buzlu cam, projektör hâlâ açık.', fx: ['Ofis – Kişisel Asistan', 'Ofis – İK Uzmanı'], ev: ['mvof09table', 'mvof21review', 'mvof20caught', 'mvof04cum'] },
      { k: 'fotokopi', ic: '🖨️', n: 'Fotokopi odası', hint: 'Makine ısınıyor, raflarda kâğıt kolileri; kapının kilidi yok.', fx: ['Ofis – Kişisel Asistan'], ev: ['mvof03copy', 'mvof10closet', 'mvof20caught'] },
      { k: 'asansor', ic: '🛗', n: 'Asansör ve yangın merdiveni', hint: 'Aynalı kabin, beton basamaklar; kamera var mı, emin değilsin.', fx: ['Patron – Sekreter'], ev: ['mvof18lift', 'mvof14stairs', 'mvof20caught'] },
      { k: 'gece', ic: '🌙', n: 'Boş kat, gece mesaisi', hint: 'Işıklar tek tek söndü; sadece sunucuların uğultusu kaldı.', fx: ['Ofis – Muhasebeci', 'Ofis – Patroniçe'], ev: ['mvof19late', 'mvof04cum', 'mvof22cream', 'mvof23glasses'] }
    ],
    spor: [
      { k: 'agirlik', ic: '🏋️', n: 'Ağırlık alanı', hint: 'Bench\'ler boş, kafeslerde barlar asılı; kapanışa yarım saat var.', fx: ['Personal Trainer – Üye'], ev: ['mvgy01bench', 'mvgy02squat', 'mvgy09squatanal', 'mvgy12spot', 'mvgy16cream'] },
      { k: 'yoga', ic: '🧘‍♀️', n: 'Yoga stüdyosu', hint: 'Loş ışık, serili matlar, köşede pilates topları.', fx: ['Personal Trainer – Üye'], ev: ['mvgy03yoga', 'mvgy08ball', 'mvgy11stretch', 'mvgy14pants'] },
      { k: 'ayna', ic: '🪞', n: 'Aynalı salon', hint: 'Duvar boyu aynalar, barfiks barı, leg press makinesi.', fx: ['Personal Trainer – Üye'], ev: ['mvgy06mirror', 'mvgy05pullup', 'mvgy04legpress', 'mvgy13peel'] },
      { k: 'soyunma', ic: '🚿', n: 'Soyunma odası', hint: 'Duşlar damlıyor, tahta banklar ıslak, dolapların ardı görünmüyor.', fx: ['Personal Trainer – Üye'], ev: ['mvgy07locker', 'mvgy10lockerbj', 'mvgy15facial', 'mvgy13peel'] }
    ]
  };
  const spotOf = sc => (sc && (SITE_SPOTS[sc.place] || []).find(s => s.n === sc.name)) || null;
  const spotScene = (place, s) => ({ place, icon: s.ic, name: s.n, hint: s.hint });
  // önce mekanın fantezileri, sonra olayları (sevdikleri önde); 💔/🚫 hariç
  function spotEvs(s, c) {
    const all = allEvents(), x = c || {}, no = new Set([...(x.dislikes || []), ...(x.denies || [])]), likes = new Set(x.likes || []);
    const fx = s.fx.map(t => evFind(t)).filter(e => e && !no.has(e.id)), ev = s.ev.map(id => all.find(e => e.id === id)).filter(e => e && !no.has(e.id));
    return [...fx, ...ev.filter(e => likes.has(e.id)), ...ev.filter(e => !likes.has(e.id))];
  }
  // 📍 mekan seçici (ilan sayfası / ilan listesi): #spSec'e çizilir, seçim set(k) ile saklanır
  function spotUi(key, spots, cur, c, title, set) {
    const el = $('#spSec');
    const draw = k => {
      const s = spots.find(x => x.k === k) || spots[0];
      el.innerHTML = `<h3>${title}</h3>${wsTabs(key, spots.map(x => [x.k, `${x.ic} ${esc(x.n)}`]), s.k)}<p class="cm-mute">${esc(s.hint)}</p>
        <ul class="cm-good">${spotEvs(s, c).slice(0, 6).map(e => `<li>${s.fx.includes(e.title) ? '🎭' : evEmo(e)} <b>${esc(e.title)}</b> · ${esc(e.desc || '')}</li>`).join('')}</ul>`;
      el.querySelectorAll(`[data-${key}]`).forEach(b => b.onclick = () => { set(b.dataset[key]); draw(b.dataset[key]); });
    };
    draw(cur);
  }

  /* 🏢 Ofis İlanları (#/is/ofis, #/is/of-<id>): Carmen.com gibi fotoğraflı ilanlar; her kızın ofis rolü (mesleğine uyan, yoksa id'den), şirketi, ofis olayları.
   * "Mesai sonrası buluş" → ofiste 18:30 sohbeti, ofis kıyafeti, ofis olayları ⚡ kısayola */
  const OF_CAT = 'c:mvoffice01x';
  const OF_ROLES = [
    { k: 'sekreter', re: /sekreter|resepsiyon/, ic: '📋', n: 'Sekreter',
      pitch: ['{co}\'da patronun sekreteriyim; ajandası bende, anahtarlar bende. Mesai bitince kapıyı kilitlerim, ikimiz kalırız 😏', 'Bütün gün "efendim" diyorum. Akşam 18:30\'dan sonra kuralları ben koyarım 📋'],
      greet: ['Herkes çıktı 📋 ajandanda bir boşluk var: ben 😏', 'Kapıyı kilitledim efendim… dikte edecek bir şeyiniz var mı? 😈'] },
    { k: 'asistan', re: /asistan/, ic: '☕', n: 'Kişisel asistan',
      pitch: ['{co}\'da kişisel asistanım; kahven, toplantıların, sırların… hepsi bende ☕', 'İşim her isteğine yetişmek. Mesai sonrası istekler de dahil 😏'],
      greet: ['Kahven masanda ☕ başka bir isteğin var mı? 😏', 'Toplantı odası boş, notlarımı orada mı alayım? 😈'] },
    { k: 'patron', re: /ceo|müdür|yönetici|direktör|kurucu/, ic: '👠', n: 'Patroniçe',
      pitch: ['{co}\'da son sözü ben söylerim 👠 Terfi istiyorsan önce beni ikna et.', 'Ofisimde benim kurallarım geçer. Kapıyı kapat, otur ve dinle 😏'],
      greet: ['Geç kaldın 👠 kapıyı kapat ve otur', 'Performans değerlendirmen bu akşam… ofisimde 😈'] },
    { k: 'muhasebe', re: /muhasebe|finans|banka|mali/, ic: '📊', n: 'Muhasebeci',
      pitch: ['{co}\'da rakamlar benden sorulur 📊 Hesaplar tutmayınca mesaiye kalırım; yalnız kalmayı sevmem.', 'Gözlüklerim, sıkı topuzum, düz eteğim… göründüğüm kadar ciddi değilim 😏'],
      greet: ['Bilanço tutmuyor 📊 gel, birlikte bakalım 😏', 'Herkes gitti, hesaplar bekleyebilir 😈'] },
    { k: 'ik', re: /insan kaynak/, ic: '🗂️', n: 'İK uzmanı',
      pitch: ['{co}\'da işe alımları ben yaparım 🗂️ Mülakatlarım biraz… farklıdır.', 'Dosyanı okudum. Şimdi seni yakından tanımak istiyorum 😏'],
      greet: ['Dosyan masamda 🗂️ birkaç sorum var 😏', 'Mülakat odası boş… başlayalım mı? 😈'] }
  ];
  // 🎭 rolün fantezisi (rpBegin), kıyafeti ve 📜 ilan kuralları [simge, başlık, açıklama]
  Object.assign(OF_ROLES[0], { ev: 'Patron – Sekreter', wear: 'cb:ofis2', rules: [['📋', 'Ajanda benim.', 'Saat 18:30\'dan sonrası sana ayrılır; randevunu ben yazarım.'], ['🔒', 'Kapı kilitlenir.', 'Anahtar bende, kimse habersiz girmez.'], ['☕', 'Kahven hazır olur.', 'Şekerini ben atarım, nasıl istediğini sorarım.'], ['🤫', 'Ses yok.', 'Koridordan biri geçerse sus işareti yaparım; devam ederiz.'], ['💼', 'Patronum sensin.', 'Bu odada "efendim" derim; emir senden.']] });
  Object.assign(OF_ROLES[1], { ev: 'Ofis – Kişisel Asistan', wear: 'cb:ofis4', rules: [['📅', 'Takvimin bende.', 'Toplantılarını ben ayarlarım; en son toplantı benimle.'], ['☕', 'Her isteğe yetişirim.', 'Kahve, evrak, masaj… sormadan getiririm.'], ['📝', 'Not alırım.', 'Dikte ettiğin her kelimeyi yazarım; yazdıklarımı da yaparım.'], ['🤫', 'Sırlar bende kalır.', 'Asistan sırrını söylemez; bu da söylenmez.'], ['👔', 'Kravatın düzgün durur.', 'Gevşetmek de bağlamak da bana düşer.']] });
  Object.assign(OF_ROLES[2], { ev: 'Ofis – Patroniçe', wear: 'cb:ofis7', rules: [['👠', 'Son söz benim.', 'Odama girince kurallarım geçer; itiraz edersen toplantı biter.'], ['📈', 'Performans ölçülür.', 'Her şeyi değerlendiririm; terfi hak edilir.'], ['🧎', 'Önce dinlersin.', 'Ben konuşurken masanın önünde, ellerin arkada durursun.'], ['⏰', 'Geç kalmak yok.', 'Geç kalırsan cezan masamda verilir.'], ['🔑', 'Kapıyı ben kilitlerim.', 'Ne zaman açılacağına da ben karar veririm.']] });
  Object.assign(OF_ROLES[3], { ev: 'Ofis – Muhasebeci', wear: 'cb:ofis5', rules: [['📊', 'Hesaplar tutmalı.', 'Defterler kapanmadan çıkmayız; gece uzayabilir.'], ['👓', 'Gözlüğüm kalır.', 'Gözlüğümü çıkarmam; sen de isteme.'], ['🧾', 'Her şey kayıtlı.', 'Ne yaptıysak defterde bir satır olur… gizli sütunda.'], ['💼', 'Ciddiyet önce.', 'Topuzum çözülene kadar iş konuşuruz.'], ['🕰️', 'Fazla mesai ücretsiz.', 'Bu akşamki mesaiyi yazmıyorum.']] });
  Object.assign(OF_ROLES[4], { ev: 'Ofis – İK Uzmanı', wear: 'cb:ofis3', rules: [['🗂️', 'Mülakat benim.', 'Soruları ben sorarım; cevapların da uygulamalı olur.'], ['📝', 'Sınav var.', 'Her aşamayı geçmeden işe alınmazsın.'], ['🤫', 'Mülakat gizli.', 'Kamera kapalı, kapı kilitli; tutanak tutulmaz.'], ['🤝', 'Takım çalışması.', 'Yakın temasa yatkın mısın, ben ölçerim.'], ['💋', 'Son aşama ben.', 'Son aşamayı geçen işe başlar; bu gece.']] });
  const OF_CO = ['Atlas Holding', 'Nova Medya', 'Zirve Danışmanlık', 'Mavi Ajans', 'Kuzey Teknoloji', 'Kule Plaza'];
  const OF_GEN = [['🛡️', 'Korunma kuralım geçerli.', 'Ofiste de sınırlarım aynı; aşağıda yazıyor.'], ['🏢', 'Mesai sonrası buluşurum.', 'Gündüz işimdeyim; 18:30\'dan sonra ofis bizim.']];
  const ofRules = c => [...cmPicks(c, 'ofru', ofRole(c).rules, 3), cmPick(c, 'ofrg', OF_GEN)];
  const OF_CSS = '<style>.jb-of{--cm-card:var(--card);--cm-txt:var(--text);--cm-mute:var(--muted);--cm-line:var(--line);--cm-gold:var(--ws);margin:8px 0 4px}.jb-of .cm-grid{padding:0 4px}</style>';
  const ofRole = c => OF_ROLES.find(r => r.re.test(low(c.job || ''))) || cmPick(c, 'ofr', OF_ROLES);
  const ofCo = c => cmPick(c, 'ofco', OF_CO);
  // ofis olayları: önce sevdikleri, sonra id'den sabit seçim (💔/🚫 hariç)
  function ofEvs(c, n) {
    const no = new Set([...(c.dislikes || []), ...(c.denies || [])]), all = allEvents().filter(e => e.cat === OF_CAT && !no.has(e.id));
    const liked = all.filter(e => (c.likes || []).includes(e.id));
    return [...liked, ...cmPicks(c, 'ofe', all.filter(e => !liked.includes(e)).map(e => e.id), n).map(id => all.find(e => e.id === id))].slice(0, n);
  }
  const ofCard = (c, i) => { const r = ofRole(c); return `<a class="cm-card" href="#/is/of-${c.id}" style="--i:${Math.min(i, 20)};--mtbg:${esc(grad(c))}">
      <span class="cm-pic">${c.photo ? `<img src="${esc(c.photo)}" alt="" loading="lazy" onerror="this.remove()">` : `<span class="mt-ini">${esc((c.name || '?')[0])}</span>`}
        <em class="cm-badge">${r.ic} ${esc(r.n)}</em>${cmOnline(c) ? '<em class="cm-on">● Mesaide</em>' : ''}</span>
      <span class="cm-meta"><b>${esc((c.name || 'İsimsiz').split(' ')[0])}${c.age ? `<span>, ${esc(c.age)}</span>` : ''}</b>
        <small>🏢 ${esc(ofCo(c))} · 📍 ${esc(c.city || 'Merkez')}</small><small class="cm-ph">${gigShort(c)}</small>
        <span class="cm-sv">${ofEvs(c, 3).map(e => `<i>${evEmo(e)}${esc(e.title)}</i>`).join('')}</span></span></a>`; };
  function renderOfficeAds() {
    const f = ui.ofF || '', all = cmAll(), shown = all.filter(c => !f || ofRole(c).k === f);
    view.innerHTML = OF_CSS + wsPage('jobs', 'Carmen<i>Jobs</i>', 'carmenjobs.com/ofis', '#/is', `
      <div class="ws-hero"><h1>Mesai bitti, ofis boş 🏢</h1><p>${all.length} ofis ilanı · birine dokun, mesai sonrası buluş</p></div>
      <section class="ws-sec" id="spSec"></section>
      ${wsTabs('off', [['', '🏢 Hepsi'], ...OF_ROLES.map(r => [r.k, `${r.ic} ${r.n}`])], f)}
      <div class="jb-of">${shown.length ? `<div class="cm-grid">${shown.map(ofCard).join('')}</div>` : '<div class="cm-empty">Bu rolde ilan yok</div>'}</div>`);
    spotUi('ofpl', SITE_SPOTS.ofis, ui.ofPl, null, '📍 Ofisin mekanları <small class="cm-mute">· seç, sonra ilana dokun: orada buluşursunuz</small>', k => { ui.ofPl = k; });
    view.querySelectorAll('[data-off]').forEach(b => b.onclick = () => { ui.ofF = b.dataset.off; renderOfficeAds(); });
  }
  function renderOfficeAd(c) {
    const r = ofRole(c), co = ofCo(c), first = c.name.split(' ')[0], evs = ofEvs(c, 6), album = [c.photo, ...(c.album || [])].filter((u, i, a) => u && a.indexOf(u) === i);
    view.innerHTML = OF_CSS + wsPage('jobs', 'Carmen<i>Jobs</i>', 'carmenjobs.com/ofis/' + c.id.slice(-6), '#/is/ofis', `
      <section class="ws-sec jb-hr">${avatar(c, 72)}<div><small>${r.ic} ${esc(r.n)} · ${esc(co)} · 📍 ${esc(c.city || 'Merkez')}</small><b>${esc(c.name)}${c.age ? `<small>, ${esc(c.age)}</small>` : ''}</b>
        <small>${esc(persOf(c).slice(0, 3).join(', '))}${cmOnline(c) ? ' · ● Mesaide' : ''}</small></div></section>
      ${album.length > 1 ? `<section class="ws-sec"><h3>📸 Fotoğraflar</h3><div class="cm-album">${album.map(u => `<img src="${esc(u)}" alt="" loading="lazy">`).join('')}</div></section>` : ''}
      <section class="ws-sec"><h3>💌 ${esc(first)} anlatıyor</h3><p>${esc(cmPick(c, 'ofp', r.pitch).replace(/\{co\}/g, co))}</p></section>
      <section class="ws-sec"><h3>🎭 Rol: ${esc(r.ev)}</h3><p class="cm-mute">${esc((evFind(r.ev) || {}).desc || '')}</p></section>
      <section class="ws-sec"><h3>📜 Ofis kurallarım</h3><div class="cm-rules">${ofRules(c).map(([ic, t, d]) => `<div class="ok"><span>${ic}</span><p><b>${esc(t)}</b> ${esc(d)}</p></div>`).join('')}</div>${cmRuleDetail(c)}</section>
      <section class="ws-sec"><h3>🏢 Ofiste sevdiklerim</h3><ul class="cm-good">${evs.map(e => `<li>${evEmo(e)} <b>${esc(e.title)}</b> · ${esc(e.desc || '')}</li>`).join('')}</ul></section>
      <section class="ws-sec" id="spSec"></section>
      <section class="ws-sec"><h3>📏 Sınırlarım</h3><ul class="cm-good">${gigLimits(c).map(x => `<li>${x}</li>`).join('')}</ul></section>
      <div class="ws-sec"><button type="button" class="btn primary" id="ofGo">🏢 Mesai sonrası buluş</button></div>`);
    // 📍 seçili mekan: listede seçilen, yoksa rolünün fantezisinin önerildiği ilk mekan
    const sps = SITE_SPOTS.ofis;
    let sk = (sps.find(x => x.k === ui.ofPl) || sps.find(x => x.fx.includes(r.ev)) || sps[0]).k;
    spotUi('ofpl', sps, sk, c, '📍 Nerede buluşalım?', k => { sk = ui.ofPl = k; });
    $('#ofGo').onclick = () => {
      const ch = cmAdopt(c, 'job'), now = Date.now(), t = newThread(ch, 'Ofis'), rp = evFind(r.ev), ft = rp && (TH.fantasy || {})[fantKey(rp)];
      const s = sps.find(x => x.k === sk) || sps[0];
      ch.likes = [...new Set([...(ch.likes || []), ...evs.slice(0, 3).map(e => e.id)])];
      siteWear(ch, 'of', r.wear);
      msgsOf(t).push({ id: Store.uid(), from: 'sys', ts: now, text: `🕰️ 18:30 · ${co} · ${s.ic} ${s.n}`, scene: { ...spotScene('ofis', s), hint: `${co} · ${s.hint}` } });
      if (ft) t.theme = { ...(t.theme || {}), bg: ft[0], bubble: ft[1] };
      if (rp) rpBegin(t, rp, now + 1);
      spotEvs(s, ch).filter(e => e.id !== (rp || {}).id).slice(0, 4).reverse().forEach(e => quickPin(e, t));
      msgsOf(t).push({ id: Store.uid(), from: 'her', ts: now + 2, text: cmPick(c, 'ofg', r.greet) });
      t.clock = { start: 1110, done: 0 };
      save();
      sfx('match');
      location.hash = `#/chat/${t.id}`;
    };
  }
  /* 🏋️ Spor Salonu İlanları (#/is/spor, #/is/sp-<id>): Ofis İlanları kalıbında; rol mesleğe uyarsa ondan, yoksa id'den.
   * "Kapanışta buluş" → spor salonunda 22:30 sohbeti, antrenör kıyafeti, Personal Trainer fantezisi (üye rolünde yok), Gym olayları ⚡ kısayola */
  const GY_CAT = 'c:mvgym01x';
  const GY_ROLES = [
    { k: 'pt', re: /antrenör|antrenor|fitness|personal|koç|spor/, ic: '🏋️', n: 'Personal trainer', ev: 'Personal Trainer – Üye', wear: 'trainerkost',
      pitch: ['{gy}\'de personal trainer\'ım 🏋️ Son dersim hep uzar; kapanıştan sonra salon ikimize kalır.', 'Formunu düzeltirim, kondisyonunu ölçerim. Asıl antrenman soyunma odasında başlar 😏'],
      greet: ['Geç kaldın! Isınma yok, direkt bench\'e 📣', 'Salon boşaldı 🏋️ bugünkü programın bende 😈'],
      rules: [['📣', 'Program benim.', 'Hangi set, kaç tekrar, ben söylerim.'], ['⏱️', 'Mola yok.', 'Ben "bitti" demeden bitmez.'], ['🪞', 'Aynaya bak.', 'Formunu aynada izlersin; beni değil.'], ['💦', 'Ter serbest.', 'Havluyu ben veririm, ne zaman olduğuna ben karar veririm.'], ['🚿', 'Soğuma şart.', 'Antrenman soyunma odasında biter.']] },
    { k: 'yoga', re: /yoga|pilates|dans|bale/, ic: '🧘‍♀️', n: 'Yoga eğitmeni', ev: 'Personal Trainer – Üye', wear: 'cb:spor1',
      pitch: ['{gy}\'de akşam yoga derslerini ben veririm 🧘‍♀️ Son ders bitince stüdyonun ışıklarını kısarım.', 'Nefes, esneklik, denge… hepsini öğretirim. Bir de kimsenin bilmediği bir pozu 😏'],
      greet: ['Matını ser 🧘‍♀️ ışıkları kısıyorum', 'Nefes al… ve bana bak 😏'],
      rules: [['🧘‍♀️', 'Nefes önce.', 'Nefesini ritmime uydurursun.'], ['🤫', 'Stüdyo sessizdir.', 'Fısıldarız; inlemek serbest.'], ['🦵', 'Esnetme benden.', 'Bacağını ben kaldırırım, ne kadar ben bilirim.'], ['🕯️', 'Işık loş.', 'Son derste ışıklar hep kısık.']] },
    { k: 'uye', re: /^$/, ic: '🏃‍♀️', n: 'Salon üyesi', ev: '', wear: 'cb:spor1',
      pitch: ['{gy}\'ye her akşam gelirim 🏃‍♀️ Taytım dar, kulaklığım takılı; ama seni fark ettim.', 'Spot olacak birini arıyorum. Ya da soyunma odasında sırtımı ovacak 😏'],
      greet: ['Spot olur musun? 🏋️', 'Herkes gitti… sen hâlâ buradasın 😏'],
      rules: [['🎧', 'Kulaklık takılı.', 'Çıkarırsam seninle konuşuyorum demektir.'], ['🏋️', 'Spot ol.', 'Bench\'te arkamda dur, barı tut.'], ['💦', 'Terli severim.', 'Duştan önce, sonra değil.'], ['🤫', 'Görevli görmesin.', 'Kameranın kör noktasını bilirim.']] }
  ];
  const GY_CO = ['Iron Club', 'Pulse Fitness', 'Core Studio', 'Atlas Gym', 'Flex Salon', 'Zirve Spor'];
  const GY_GEN = [['🛡️', 'Korunma kuralım geçerli.', 'Salonda da sınırlarım aynı; aşağıda yazıyor.'], ['🏋️', 'Kapanışta buluşurum.', 'Gündüz salon kalabalık; 22:30\'dan sonra bizim.']];
  const gyRole = c => GY_ROLES.find(r => r.re.source !== '^$' && r.re.test(low(c.job || ''))) || cmPick(c, 'gyr', GY_ROLES);
  const gyCo = c => cmPick(c, 'gyco', GY_CO);
  const gyRules = c => [...cmPicks(c, 'gyru', gyRole(c).rules, 3), cmPick(c, 'gyrg', GY_GEN)];
  function gyEvs(c, n) {
    const no = new Set([...(c.dislikes || []), ...(c.denies || [])]), all = allEvents().filter(e => e.cat === GY_CAT && !no.has(e.id));
    const liked = all.filter(e => (c.likes || []).includes(e.id));
    return [...liked, ...cmPicks(c, 'gye', all.filter(e => !liked.includes(e)).map(e => e.id), n).map(id => all.find(e => e.id === id))].filter(Boolean).slice(0, n);
  }
  const gyCard = (c, i) => { const r = gyRole(c); return `<a class="cm-card" href="#/is/sp-${c.id}" style="--i:${Math.min(i, 20)};--mtbg:${esc(grad(c))}">
      <span class="cm-pic">${c.photo ? `<img src="${esc(c.photo)}" alt="" loading="lazy" onerror="this.remove()">` : `<span class="mt-ini">${esc((c.name || '?')[0])}</span>`}
        <em class="cm-badge">${r.ic} ${esc(r.n)}</em>${cmOnline(c) ? '<em class="cm-on">● Salonda</em>' : ''}</span>
      <span class="cm-meta"><b>${esc((c.name || 'İsimsiz').split(' ')[0])}${c.age ? `<span>, ${esc(c.age)}</span>` : ''}</b>
        <small>🏋️ ${esc(gyCo(c))} · 📍 ${esc(c.city || 'Merkez')}</small><small class="cm-ph">${gigShort(c)}</small>
        <span class="cm-sv">${gyEvs(c, 3).map(e => `<i>${evEmo(e)}${esc(e.title)}</i>`).join('')}</span></span></a>`; };
  function renderGymAds() {
    const f = ui.gyF || '', all = cmAll(), shown = all.filter(c => !f || gyRole(c).k === f);
    view.innerHTML = OF_CSS + wsPage('jobs', 'Carmen<i>Jobs</i>', 'carmenjobs.com/spor', '#/is', `
      <div class="ws-hero"><h1>Salon kapanıyor, ışıklar yarı sönük 🏋️</h1><p>${all.length} spor salonu ilanı · birine dokun, kapanışta buluş</p></div>
      <section class="ws-sec" id="spSec"></section>
      ${wsTabs('gyf', [['', '🏋️ Hepsi'], ...GY_ROLES.map(r => [r.k, `${r.ic} ${r.n}`])], f)}
      <div class="jb-of">${shown.length ? `<div class="cm-grid">${shown.map(gyCard).join('')}</div>` : '<div class="cm-empty">Bu rolde ilan yok</div>'}</div>`);
    spotUi('gypl', SITE_SPOTS.spor, ui.gyPl, null, '📍 Salonun köşeleri <small class="cm-mute">· seç, sonra ilana dokun: orada buluşursunuz</small>', k => { ui.gyPl = k; });
    view.querySelectorAll('[data-gyf]').forEach(b => b.onclick = () => { ui.gyF = b.dataset.gyf; renderGymAds(); });
  }
  function renderGymAd(c) {
    const r = gyRole(c), co = gyCo(c), first = c.name.split(' ')[0], evs = gyEvs(c, 6), album = [c.photo, ...(c.album || [])].filter((u, i, a) => u && a.indexOf(u) === i), rp = r.ev && evFind(r.ev);
    view.innerHTML = OF_CSS + wsPage('jobs', 'Carmen<i>Jobs</i>', 'carmenjobs.com/spor/' + c.id.slice(-6), '#/is/spor', `
      <section class="ws-sec jb-hr">${avatar(c, 72)}<div><small>${r.ic} ${esc(r.n)} · ${esc(co)} · 📍 ${esc(c.city || 'Merkez')}</small><b>${esc(c.name)}${c.age ? `<small>, ${esc(c.age)}</small>` : ''}</b>
        <small>${esc(persOf(c).slice(0, 3).join(', '))}${cmOnline(c) ? ' · ● Salonda' : ''}</small></div></section>
      ${album.length > 1 ? `<section class="ws-sec"><h3>📸 Fotoğraflar</h3><div class="cm-album">${album.map(u => `<img src="${esc(u)}" alt="" loading="lazy">`).join('')}</div></section>` : ''}
      <section class="ws-sec"><h3>💌 ${esc(first)} anlatıyor</h3><p>${esc(cmPick(c, 'gyp', r.pitch).replace(/\{gy\}/g, co))}</p></section>
      ${rp ? `<section class="ws-sec"><h3>🎭 Rol: ${esc(r.ev)}</h3><p class="cm-mute">${esc(rp.desc || '')}</p></section>` : ''}
      <section class="ws-sec"><h3>📜 Salon kurallarım</h3><div class="cm-rules">${gyRules(c).map(([ic, t, d]) => `<div class="ok"><span>${ic}</span><p><b>${esc(t)}</b> ${esc(d)}</p></div>`).join('')}</div>${cmRuleDetail(c)}</section>
      <section class="ws-sec"><h3>🏋️ Salonda sevdiklerim</h3><ul class="cm-good">${evs.map(e => `<li>${evEmo(e)} <b>${esc(e.title)}</b> · ${esc(e.desc || '')}</li>`).join('')}</ul></section>
      <section class="ws-sec" id="spSec"></section>
      <section class="ws-sec"><h3>📏 Sınırlarım</h3><ul class="cm-good">${gigLimits(c).map(x => `<li>${x}</li>`).join('')}</ul></section>
      <div class="ws-sec"><button type="button" class="btn primary" id="gyGo">🏋️ Kapanışta buluş</button></div>`);
    const sps = SITE_SPOTS.spor;
    let sk = (sps.find(x => x.k === ui.gyPl) || sps[0]).k;
    spotUi('gypl', sps, sk, c, '📍 Nerede buluşalım?', k => { sk = ui.gyPl = k; });
    $('#gyGo').onclick = () => {
      const ch = cmAdopt(c, 'job'), now = Date.now(), t = newThread(ch, 'Spor'), ft = rp && (TH.fantasy || {})[fantKey(rp)];
      const s = sps.find(x => x.k === sk) || sps[0];
      ch.likes = [...new Set([...(ch.likes || []), ...evs.slice(0, 3).map(e => e.id)])];
      wearCos(ch, r.wear);
      msgsOf(t).push({ id: Store.uid(), from: 'sys', ts: now, text: `🕰️ 22:30 · ${co} · ${s.ic} ${s.n}`, scene: { ...spotScene('spor', s), hint: `${co} · ${s.hint}` } });
      if (ft) t.theme = { ...(t.theme || {}), bg: ft[0], bubble: ft[1] };
      if (rp) rpBegin(t, rp, now + 1);
      spotEvs(s, ch).filter(e => e.id !== (rp || {}).id).slice(0, 4).reverse().forEach(e => quickPin(e, t));
      msgsOf(t).push({ id: Store.uid(), from: 'her', ts: now + 2, text: cmPick(c, 'gyg', r.greet) });
      t.clock = { start: 1350, done: 0 };
      save();
      sfx('match');
      location.hash = `#/chat/${t.id}`;
    };
  }
  function renderJobs(id) {
    const gm = /^gig-(\w+?)-(.+)$/.exec(id || ''), gg = gm && gigOf(gm[1]), gc = gm && cmFind(gm[2]);
    if (gg && gc) return renderGigAd(gg, gc);
    if (id === 'ofis') return renderOfficeAds();
    if (id === 'spor') return renderGymAds();
    const sm = /^sp-(.+)$/.exec(id || ''), sc0 = sm && cmFind(sm[1]);
    if (sc0) return renderGymAd(sc0);
    const om = /^of-(.+)$/.exec(id || ''), oc = om && cmFind(om[1]);
    if (oc) return renderOfficeAd(oc);
    const c = id && cmFind(id);
    if (c) return renderJobPage(c);
    const list = cmAll().filter(c => c.job), q = low(ui.jbQ);
    const shown = list.filter(c => !q || low([c.job, c.city, jobCo(c)].join(' ')).includes(q));
    const ofTop = cmAll().slice().sort((a, b) => cmNum(a, 'ofd' + new Date().toDateString(), 997) - cmNum(b, 'ofd' + new Date().toDateString(), 997)).slice(0, 4);
    view.innerHTML = OF_CSS + wsPage('jobs', 'Carmen<i>Jobs</i>', 'carmenjobs.com', '#/booble', `
      <div class="ws-hero"><h1>Hayalindeki iş seni bekliyor 💼</h1><p>${list.length} açık pozisyon · başvur, mülakata çağrıl</p>
        <input id="jbQ" type="search" placeholder="🔍 Meslek, şehir, şirket…" value="${esc(ui.jbQ || '')}"></div>
      <h3 class="ws-h" style="margin:16px 4px 8px;font-size:1rem">🏢 Ofis İlanları <small class="cm-mute">· <a href="#/is/ofis">tümünü gör ›</a></small></h3>
      <div class="jb-of"><div class="cm-grid">${ofTop.map(ofCard).join('')}</div></div>
      <h3 class="ws-h" style="margin:16px 4px 8px;font-size:1rem">🏋️ Spor Salonu İlanları <small class="cm-mute">· <a href="#/is/spor">tümünü gör ›</a></small></h3>
      <div class="jb-of"><div class="cm-grid">${cmAll().slice().sort((a, b) => cmNum(a, 'gyd' + new Date().toDateString(), 991) - cmNum(b, 'gyd' + new Date().toDateString(), 991)).slice(0, 4).map(gyCard).join('')}</div></div>
      <h3 class="ws-h" style="margin:16px 4px 8px;font-size:1rem">🏦 CarmenBank <small class="cm-mute">· bakiye <b>${money()}</b></small></h3>
      <div class="ws-list">${(S().user.bank || []).slice(0, 5).map(b => `<div class="ws-row"><span class="ws-rin"><b>${b.amt >= 0 ? '+' : ''}${b.amt.toLocaleString('tr-TR')}₺</b><small>${esc(b.label)} · ${new Date(b.ts).toLocaleString('tr-TR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</small></span></div>`).join('')
        || '<div class="ws-row"><span class="ws-rin"><small>Henüz hareket yok. Aşağıdaki işlerden birini yap.</small></span></div>'}</div>
      <h3 class="ws-h" style="margin:16px 4px 8px;font-size:1rem">💼 Kazandıran işler <small class="cm-mute">· ilana dokun, ne yapılacağını ve sınırlarını o anlatsın</small></h3>
      <div class="ws-list">${GIGS.flatMap(g => { const w = gigWait(g); return gigAds(g).map(c => `<a class="ws-row" href="#/is/gig-${g.id}-${c.id}"${w ? ' style="opacity:.5"' : ''}>${avatar(c, 46)}
        <span class="ws-rin"><b>${g.ic} ${esc(g.name)} · ${esc(c.name.split(' ')[0])}</b><small>${esc(g.co)} · ${esc(g.who)}${w ? ` · ⏳ ${w} saat sonra` : ''}</small><small>${gigShort(c)}</small></span><i class="ws-go">›</i></a>`); }).join('')
        || '<div class="ws-row"><span class="ws-rin"><small>Şu an ilan yok.</small></span></div>'}</div>
      <h3 class="ws-h" style="margin:16px 4px 8px;font-size:1rem">📋 İş ilanları</h3>
      <div class="ws-list">${shown.map(c => { const r = jobRole(c); return `<a class="ws-row" href="#/is/${c.id}"><span class="ws-ric jb-ic">${r.ic}</span><span class="ws-rin"><b>${esc(c.job)}</b>
        <small>${esc(jobCo(c))} · 📍 ${esc(c.city || 'Uzaktan')} · ${1 + cmNum(c, 'jd', 20)} gün önce</small><small>İşe alım: ${esc(c.name.split(' ')[0])} · ${12 + cmNum(c, 'ja', 140)} başvuru</small></span><i class="ws-go">›</i></a>`; }).join('')}</div>`);
    const inp = $('#jbQ');
    inp.oninput = () => { ui.jbQ = inp.value; renderJobs(); const n = $('#jbQ'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); };
  }
  function renderJobPage(c) {
    const r = jobRole(c), co = jobCo(c), first = c.name.split(' ')[0], sal = 25 + cmNum(c, 'sl', 40);
    const rp = evFind(r.rp);
    view.innerHTML = wsPage('jobs', 'Carmen<i>Jobs</i>', 'carmenjobs.com/ilan/' + c.id.slice(-6), '#/is', `
      <div class="ws-sec jb-top"><span class="jb-logo">${r.ic}</span><div><small>${esc(co)} · 📍 ${esc(c.city || 'Uzaktan')}</small><h2>${esc(c.job)}</h2>
        <small>💰 ${sal}.000 – ${sal + 15}.000 ₺ · ⏰ Tam zamanlı · ${12 + cmNum(c, 'ja', 140)} başvuru</small></div></div>
      <section class="ws-sec"><h3>📄 İş tanımı</h3><p>${esc(co)}, ${esc(c.city ? trEk(c.city, 'de') : 'merkez')} ofisinde ${esc(low(c.job))} ekibiyle yakın çalışacak yeni bir ekip arkadaşı arıyor. Mülakatları ${esc(first)} hanım bizzat yapıyor.</p>
        <ul class="cm-good">${cmPicks(c, 'rq', JOB_REQ, 4).map(x => `<li>✓ ${esc(x)}</li>`).join('')}</ul></section>
      <section class="ws-sec jb-hr">${avatar(c, 56)}<div><small>İşe alım sorumlusu</small><b>${esc(c.name)}</b><small>${esc(c.job)} · ${persOf(c).slice(0, 2).map(esc).join(', ')}</small></div></section>
      <form class="ws-sec sy-form" id="jbForm"><h3>📩 Başvur</h3>
        <label>Pozisyon<select id="jbYou">${r.you.map((y, i) => `<option value="${i}">${esc(y)}</option>`).join('')}</select></label>
        <label>Ön yazı<textarea id="jbNote" rows="3" maxlength="300" placeholder="Kendini kısaca anlat…"></textarea></label>
        ${rp ? `<small class="cm-mute">${jobFits(c) ? `🎭 Sohbet doğrudan "${esc(rp.title)}" fantezisiyle başlar` : `🎭 "${esc(rp.title)}" rolü ⚡ kısayollara eklenir`}.</small>` : ''}
        <button type="submit" class="btn primary">Başvuruyu gönder</button></form>`);
    $('#jbForm').onsubmit = e => {
      e.preventDefault();
      const you = r.you[+$('#jbYou').value], note = $('#jbNote').value.trim(), ch = cmAdopt(c, 'job'), now = Date.now();
      wearCos(ch, r.wear);
      const t = newThread(ch, 'İş görüşmesi');
      msgsOf(t).push({ id: Store.uid(), from: 'sys', ts: now, text: `🕰️ 10:00 · ${co}`, scene: { place: r.place, icon: r.ic, name: co, hint: `${co} · ${c.job} mülakatı` } },
        { id: Store.uid(), from: 'sys', ts: now + 1, text: `💼 ${you} başvurdun${rp ? ` · 🎭 Rol: ${rp.title}` : ''}${note ? `\n📝 ${note}` : ''}` });
      // 🎭 iş koluna uyan rol varsa sohbet doğrudan o fanteziyle başlar; uymayan meslekte (genel 💼) sadece ⚡ kısayola
      if (jobFits(c)) rpBegin(t, rp, now + 2); else quickPin(rp, t);
      msgsOf(t).push({ id: Store.uid(), from: 'her', ts: now + 3, text: pick(r.greet) });
      t.clock = { start: 600, done: 0 };
      save();
      sfx('match');
      const ov = document.createElement('div');
      ov.className = 'mt-match ws-ok';
      ov.innerHTML = `<div><h2>📩 Mülakata çağrıldın!</h2><div class="mt-pair">${avatar(ch, 84)}<span>${r.ic}</span></div><p>${esc(co)} · bugün 10:00</p><small>Sohbet açılıyor…</small></div>`;
      document.body.appendChild(ov);
      const go = () => { ov.remove(); location.hash = `#/chat/${t.id}`; };
      ov.onclick = go;
      setTimeout(() => { if (ov.isConnected) go(); }, 1800);
    };
  }

  /* 🎓 CarmenSchool (#/okul): üniversite kampüsü, ders bitti. Her kızın bir rolü (SC_ROLES) ve bir fakültesi (SC_FAC) var, ikisi de mesleğine uyan, yoksa sabit rastgele.
   * Hoca rolündeki kız fakültesinin rol fantezisiyle (Fakülte – …, fxrpfakulte) başlar; öğrenci ve dans hocası kendi rolüyle, fakültesinin odasında */
  const SC_ROLES = [
    { ev: 'Kadın Hoca – Öğrenci', re: /öğretmen|akademisyen|profesör|hoca|eğitmen|okutman|araştırma/, ic: '👩‍🏫', who: 'Hoca', you: 'öğrenci', wear: 'cb:prof',
      greet: ['Gir bakalım… notların pek parlak değil, ne yapacağız seninle? 👩‍🏫', 'Ofis saatime tam zamanında geldin, kapıyı kapat 😏', 'Sınav kâğıdın masamda… konuşmamız lazım 📝😈'] },
    { ev: 'Hoca – Öğrenci', re: /öğrenci|stajyer/, ic: '🎒', who: 'Öğrenci', you: 'hoca', wear: 'ogrencikost',
      greet: ['Hocam, notumu konuşmaya geldim… 🙈', 'Hocam, ödevi getirdim ama bir şey daha sormam lazım 😳', 'Herkes çıktı hocam… biraz kalabilir miyim? 🥺'] },
    { ev: 'Dans Hocası – Öğrenci', re: /dans|bale|koreograf|dansçı/, ic: '🩰', who: 'Dans hocası', you: 'öğrenci', fac: 'kons',
      greet: ['Stüdyo boş, müzik hazır… ısınalım mı? 🩰', 'Duruşun hâlâ yanlış, gel düzelteyim 😏', 'Ayakkabılarını çıkar, bugün özel ders 💃'] }
  ];
  // 🏛️ fakülteler: ev = hoca rolünün fakülte fantezisi (yoksa rolün kendi olayı), wear = hocanın kıyafeti, room = fakültenin odaları
  const SC_FAC = [
    { k: 'tip', n: 'Tıp Fakültesi', ic: '🩺', ev: 'Fakülte – Tıp', wear: 'doktorkost', re: /doktor|hekim|hemşire|tıp|sağlık|eczacı|cerrah/,
      room: ['Anatomi laboratuvarı', 'Tıp amfisi', 'Simülasyon odası'], greet: ['Anatomi sözlüsüne hoş geldin 🩺 kalbin nerede, göster 😏', 'Laboratuvar boş, maket yetersiz… bugün ben modelim 😈', 'Önlüğümü astım, sözlün başlıyor 🫀'] },
    { k: 'hukuk', n: 'Hukuk Fakültesi', ic: '⚖️', ev: 'Fakülte – Hukuk', wear: 'cb:ofis7', re: /avukat|hukuk|hâkim|hakim|savcı|noter/,
      room: ['Duruşma salonu', 'Hukuk kütüphanesi', 'Dekanlık'], greet: ['Duruşma açılmıştır ⚖️ savunmanı dinliyorum 😏', 'İtirazın masamda… reddetmeden önce ikna et beni 😈', 'Salon boş, tutanak tutulmuyor 🤫'] },
    { k: 'sanat', n: 'Güzel Sanatlar Fakültesi', ic: '🎨', ev: 'Fakülte – Güzel Sanatlar', re: /ressam|sanat|heykel|fotoğraf|tasarım|grafik/,
      room: ['Resim atölyesi', 'Heykel atölyesi', 'Karanlık oda'], greet: ['Model gelmedi 🎨 bu akşam ben pozluyorum 😏', 'Kömürünü al, ışığı ayarla… gölgelerim önemli ✏️', 'Atölye boya kokuyor, kapıyı kapat 😈'] },
    { k: 'muh', n: 'Mühendislik Fakültesi', ic: '⚙️', ev: 'Fakülte – Mühendislik', re: /mühendis|yazılım|teknoloji|programcı|bilgisayar|veri/,
      room: ['Robotik laboratuvarı', 'Bilgisayar laboratuvarı', 'Proje odası'], greet: ['Projen teslim edilmedi ⚙️ açıklaman var mı? 😏', 'Laboratuvar gece yarısı kapanıyor… vaktimiz var 🌙', 'Kodunu inceledim, hatalısın. Gel düzeltelim 💻'] },
    { k: 'edeb', n: 'Edebiyat Fakültesi', ic: '📜', ev: 'Fakülte – Edebiyat', re: /yazar|editör|çevirmen|edebiyat|şair|gazeteci/,
      room: ['Seminer odası', 'Nadir eserler kütüphanesi', 'Şiir atölyesi'], greet: ['Tezin bitmemiş 📜 ilham mı lazım? 😏', 'Mumu yaktım, bu akşam aşk şiirleri okuyoruz 🕯️', 'Kitapları kapat… bu derste ben anlatırım 😈'] },
    { k: 'spor', n: 'Spor Bilimleri Fakültesi', ic: '🏐', ev: 'Fakülte – Spor Bilimleri', re: /antrenör|spor|fitness|yoga|pilates|atlet|sporcu/,
      room: ['Spor salonu', 'Soyunma odası', 'Kapalı havuz'], greet: ['Kondisyon sınavından kaldın 🏐 telafi antrenmanı şimdi 😏', 'Salon boş, matı serdim… ısınalım 🧘‍♀️', 'Taytım terden yapıştı, fark ettin mi? 😈'] },
    { k: 'kons', n: 'Konservatuvar', ic: '🎼', re: /müzisyen|şarkıcı|piyanist|keman|müzik/,
      room: ['Dans stüdyosu', 'Aynalı salon', 'Kulis', 'Prova odası'] }
  ];
  // 📋 ilan metni ve 📜 kuralları: hoca rolünde fakülteden, diğer rollerde rolden ({fa} = fakülte adı)
  Object.assign(SC_ROLES[0], { pitch: ['{fa}\'nde ders veriyorum 👩‍🏫 Ofis saatlerim herkese açık; kapım ise sadece birine.', 'Gözlüklerim, topuzum, kırmızı kalemim… derste çok ciddiyim. Ders bitince değil 😏'],
    rules: [['📝', 'Not benden sorulur.', 'Notunu konuşmak istiyorsan ofis saatime gel.'], ['🔒', 'Kapı kapanır.', 'Ofis saatinde içeride tek öğrenci olur.'], ['👓', 'Gözlüğümü ben çıkarırım.', 'Ne zaman hoca olmayı bırakacağıma ben karar veririm.'], ['🤫', 'Aramızda kalır.', 'Dekanlık bilmez, sınıf bilmez.']] });
  Object.assign(SC_ROLES[1], { pitch: ['{fa}\'nde okuyorum 🎒 Notlarım pek parlak değil… ama hocalarımı ikna etmekte iyiyimdir 😏', 'Dersler bitince kütüphanede kalırım. Bazen yalnız, bazen değil 🙈'],
    rules: [['🎒', 'Ders sonrası buluşurum.', 'Saat 16:00\'dan sonra kampüs bizim.'], ['📚', 'Ödevimi getiririm.', 'Bahanem hazır olur: bir sorum vardı hocam.'], ['🙈', 'Utangacım… başta.', 'Kapı kapanınca utancım da kalmaz.'], ['📝', 'Ekstra puan severim.', 'Ne yapmam gerektiğini sen söylersin.']] });
  Object.assign(SC_ROLES[2], { pitch: ['Konservatuvarda dans hocasıyım 🩰 Esnekliğimi derste gösteririm; özel derste daha fazlasını.', 'Stüdyo akşamları boş kalır. Müzik, ayna ve ben 💃'],
    rules: [['🩰', 'Ayakkabılar çıkar.', 'Stüdyoya çıplak ayakla girilir.'], ['🪞', 'Aynaya bakılır.', 'Duruşunu aynada birlikte düzeltiriz.'], ['🎵', 'Ritmi ben tutarım.', 'Sayarım, sen takip edersin.'], ['🔥', 'Isınmadan başlanmaz.', 'Önce esneme, sonra asıl ders.']] });
  const SC_FAC_TXT = {
    tip: [['Tıp Fakültesi\'nde anatomi hocasıyım 🩺 Sözlülerim zordur; canlı modelle çalışırım.', 'Beyaz önlüğüm, steteskobum, kırmızı rujum… nabzını ölçmeye hazırım 😏'], [['🩺', 'Önce muayene.', 'Sözlüye girmeden nabzına bakarım.'], ['🫀', 'Kalbin yerini bileceksin.', 'Bilemezsen elini ben götürürüm.'], ['🥼', 'Önlük kalır.', 'Altında ne olduğu derste söylenmez.']]],
    hukuk: [['Hukuk Fakültesi\'nde ceza hukuku profesörüyüm ⚖️ Savunmanı dinlerim, kararı ben veririm.', 'Cübbemin altında takım elbise, takımımın altında… itiraz edersen göstermem 😏'], [['⚖️', 'Karar benim.', 'Hâkim de jüri de benim; itiraz reddedilir.'], ['📂', 'Delil masaya.', 'Önce delilini, sonra kendini sunarsın.'], ['🤫', 'Tutanak tutulmaz.', 'Duruşma salonu kapalı oturum.']]],
    sanat: [['Güzel Sanatlar Fakültesi\'nde desen hocasıyım 🎨 Model gelmezse kürsüye ben çıkarım.', 'Boya kokusu, kömür tozu, loş ışık… atölyem akşamları çok güzeldir 😏'], [['✏️', 'Elle ezberlenir.', 'Çizgilerimi elinle tanımadan çizemezsin.'], ['💡', 'Işık önemli.', 'Gölgelerimi doğru yere düşür.'], ['🗿', 'Poz bozulmaz.', 'Ben söyleyene kadar kıpırdamam.']]],
    muh: [['Mühendislik Fakültesi\'nde robotik dersi veriyorum ⚙️ Teslim tarihlerim kesin, gece mesaim uzun.', 'Gözlüğüm, lehim kokusu ve gece yarısı laboratuvar… projeni birlikte bitiririz 😏'], [['⚙️', 'Devre doğru kurulur.', 'Yanlış bağlarsan baştan başlarız.'], ['🌙', 'Laboratuvar gece açık.', 'Gece yarısına kadar ikimiz.'], ['💻', 'Kodunu okurum.', 'Hatanı bulurum, düzeltmeni izlerim.']]],
    edeb: [['Edebiyat Fakültesi\'nde aşk şiirleri okutuyorum 📜 Tezin tıkandıysa ilham bende.', 'Mum ışığı, eski kitaplar ve fısıltıyla okunan dizeler… seminer odam akşamları açık 😏'], [['🕯️', 'Mum yanar.', 'Seminer odamda ışığı mum verir.'], ['🖋️', 'Bana bir dize yazarsın.', 'Güzelse ödülü dudaklarımdan alırsın.'], ['📖', 'Kitaplar kapanır.', 'Son bölümü birlikte yazarız.']]],
    spor: [['Spor Bilimleri Fakültesi\'nde antrenörüm 🏐 Kondisyon sınavından kalanlara telafi antrenmanı veririm.', 'Tayt, ter ve boş bir salon… dayanıklılığını ölçmeye hazır mısın? 😏'], [['🧘‍♀️', 'Önce esneme.', 'Isınmadan antrenman yok; ben tutarım.'], ['💪', 'Bir set daha.', 'Bırakmak yok, ben söyleyene kadar.'], ['🚿', 'Duşlar açık.', 'Antrenmandan sonra soyunma odası boş.']]]
  };
  SC_FAC.forEach(f => { const x = SC_FAC_TXT[f.k]; if (x) Object.assign(f, { pitch: x[0], rules: x[1] }); });
  const SC_GEN = [['🛡️', 'Korunma kuralım geçerli.', 'Kampüste de sınırlarım aynı; aşağıda yazıyor.'], ['🎓', 'Ders sonrası buluşurum.', 'Gündüz derslerim var; 16:00\'dan sonra kampüs bizim.']];
  const SC_CAT = 'c:mvschool01x';
  const scRole = c => SC_ROLES.find(r => r.re.test(low(c.job || ''))) || cmPick(c, 'scr', SC_ROLES);
  const scFac = c => { const r = scRole(c), j = low(c.job || '');
    return SC_FAC.find(f => f.k === r.fac) || SC_FAC.find(f => f.re.test(j) && (r.who !== 'Hoca' || f.ev)) || cmPick(c, 'scfa', SC_FAC.filter(f => f.ev)); };
  // hoca rolünde fakültenin fantezisi + kıyafeti + sözü; diğer rollerde rolün kendisi
  const scPlan = c => { const r = scRole(c), f = scFac(c), fx = r.who === 'Hoca' && f.ev;
    return { r, f, ev: fx ? f.ev : r.ev, wear: fx ? (f.wear || r.wear) : r.wear, greet: fx ? f.greet : r.greet, room: cmPick(c, 'scro', f.room),
      pitch: fx ? f.pitch : r.pitch, rules: fx ? f.rules : r.rules }; };
  const scRules = c => { const p = scPlan(c); return [...cmPicks(c, 'scru', p.rules || [], 3), cmPick(c, 'scrg', SC_GEN)]; };
  // okul olayları: önce sevdikleri, sonra id'den sabit seçim (💔/🚫 hariç)
  function scEvs(c, n) {
    const no = new Set([...(c.dislikes || []), ...(c.denies || [])]), all = allEvents().filter(e => e.cat === SC_CAT && !no.has(e.id));
    const liked = all.filter(e => (c.likes || []).includes(e.id));
    return [...liked, ...cmPicks(c, 'sce', all.filter(e => !liked.includes(e)).map(e => e.id), n).map(id => all.find(e => e.id === id))].slice(0, n);
  }
  // 📍 kızın mekanları: önce fakültesindeki odası (SITE_SPOTS'ta aynı adla varsa o), sonra kampüsün diğer mekanları
  const scSpots = c => { const p = scPlan(c), own = SITE_SPOTS.kampus.find(x => x.n === p.room)
      || { k: 'oda', ic: p.f.ic, n: p.room, hint: `${p.f.n} · ders bitti, koridorlar boş`, fx: [p.ev], ev: scEvs(c, 6).map(x => x.id) };
    return [own, ...SITE_SPOTS.kampus.filter(x => x !== own)]; };
  function scStart(c0, s0) {
    const p = scPlan(c0), r = p.r, e = evFind(p.ev), ch = cmAdopt(c0, 'sc'), now = Date.now(), s = s0 || scSpots(c0)[0], room = s.n, first = ch.name.split(' ')[0], evs = scEvs(c0, 3), ft = e && (TH.fantasy || {})[fantKey(e)];
    ch.likes = [...new Set([...(ch.likes || []), ...evs.map(x => x.id)])];
    siteWear(ch, 'sc', p.wear || e);
    const t = newThread(ch, 'CarmenSchool');
    msgsOf(t).push({ id: Store.uid(), from: 'sys', ts: now, text: `🕰️ 16:00 · 🎓 ${p.f.n} · ${s.ic} ${room}`, scene: spotScene('kampus', s) });
    if (ft) t.theme = { ...(t.theme || {}), bg: ft[0], bubble: ft[1] };
    rpBegin(t, e, now + 1);
    spotEvs(s, ch).filter(x => x.id !== (e || {}).id).slice(0, 4).reverse().forEach(x => quickPin(x, t));
    msgsOf(t).push({ id: Store.uid(), from: 'her', ts: now + 2, text: pick(p.greet) });
    t.clock = { start: 960, done: 0 };
    save();
    sfx('match');
    const ov = document.createElement('div');
    ov.className = 'mt-match ws-ok';
    ov.innerHTML = `<div><h2>🎓 Ders bitti!</h2><div class="mt-pair">${avatar(ch, 84)}<span>${r.ic}</span></div><p>${esc(first)} seni ${esc(room)} bekliyor</p><small>Sohbet açılıyor…</small></div>`;
    document.body.appendChild(ov);
    const go = () => { ov.remove(); location.hash = `#/chat/${t.id}`; };
    ov.onclick = go;
    setTimeout(() => { if (ov.isConnected) go(); }, 1800);
  }
  // 📋 okul ilanları: CarmenJobs ofis ilanları gibi fotoğraflı kartlar (#/okul) ve ilan sayfası (#/okul/<id>)
  const scCard = (c, i) => { const p = scPlan(c); return `<a class="cm-card" href="#/okul/${c.id}" style="--i:${Math.min(i, 20)};--mtbg:${esc(grad(c))}">
      <span class="cm-pic">${c.photo ? `<img src="${esc(c.photo)}" alt="" loading="lazy" onerror="this.remove()">` : `<span class="mt-ini">${esc((c.name || '?')[0])}</span>`}
        <em class="cm-badge">${p.r.ic} ${esc(p.r.who)}</em>${cmOnline(c) ? '<em class="cm-on">● Kampüste</em>' : ''}</span>
      <span class="cm-meta"><b>${esc((c.name || 'İsimsiz').split(' ')[0])}${c.age ? `<span>, ${esc(c.age)}</span>` : ''}</b>
        <small>${p.f.ic} ${esc(p.f.n)} · 📍 ${esc(p.room)}</small><small class="cm-ph">🎭 ${esc(p.ev)}</small>
        <span class="cm-sv">${scEvs(c, 3).map(e => `<i>${evEmo(e)}${esc(e.title)}</i>`).join('')}</span></span></a>`; };
  function renderSchool(id) {
    const one = id && cmFind(id);
    if (one) return renderSchoolAd(one);
    const list = cmAll(), f = ui.scF || '', fa = ui.scFa || '', shown = list.filter(c => (!f || scRole(c).ev === f) && (!fa || scFac(c).k === fa));
    view.innerHTML = '<style>.ws-school{--ws:#5e35b1}</style>' + OF_CSS + wsPage('school', 'Carmen<i>School</i>', 'carmenschool.com', '#/booble', `
      <div class="ws-hero"><h1>Ders bitti, kampüs boş 🎓</h1><p>${list.length} hoca ve öğrenci ilanı, ${SC_FAC.length} fakülte · birine dokun, ders sonrası buluş · <a href="#/kitap/okul">📖 School Kitabı</a></p></div>
      ${wsTabs('scf', [['', '🎓 Hepsi'], ...SC_ROLES.map(r => [r.ev, `${r.ic} ${r.who}`])], f)}
      <section class="ws-sec" id="spSec"></section>
      ${wsTabs('scfa', [['', '🏛️ Bütün fakülteler'], ...SC_FAC.map(x => [x.k, `${x.ic} ${x.n.replace(/ Fakültesi$/, '')}`])], fa)}
      <div class="jb-of">${shown.length ? `<div class="cm-grid">${shown.map(scCard).join('')}</div>` : '<div class="cm-empty">Bu fakültede ilan yok</div>'}</div>`);
    spotUi('scpl', SITE_SPOTS.kampus, ui.scPl, null, '📍 Kampüsün mekanları <small class="cm-mute">· seç, sonra ilana dokun: orada buluşursunuz</small>', k => { ui.scPl = k; });
    view.querySelectorAll('[data-scf]').forEach(b => b.onclick = () => { ui.scF = b.dataset.scf; renderSchool(); });
    view.querySelectorAll('[data-scfa]').forEach(b => b.onclick = () => { ui.scFa = b.dataset.scfa; renderSchool(); });
  }
  function renderSchoolAd(c) {
    const p = scPlan(c), r = p.r, first = c.name.split(' ')[0], evs = scEvs(c, 6), e = evFind(p.ev), album = [c.photo, ...(c.album || [])].filter((u, i, a) => u && a.indexOf(u) === i);
    view.innerHTML = '<style>.ws-school{--ws:#5e35b1}</style>' + OF_CSS + wsPage('school', 'Carmen<i>School</i>', 'carmenschool.com/' + c.id.slice(-6), '#/okul', `
      <section class="ws-sec jb-hr">${avatar(c, 72)}<div><small>${r.ic} ${esc(r.who)} · ${p.f.ic} ${esc(p.f.n)} · 📍 ${esc(p.room)}</small><b>${esc(c.name)}${c.age ? `<small>, ${esc(c.age)}</small>` : ''}</b>
        <small>${esc(persOf(c).slice(0, 3).join(', '))}${cmOnline(c) ? ' · ● Kampüste' : ''}</small></div></section>
      ${album.length > 1 ? `<section class="ws-sec"><h3>📸 Fotoğraflar</h3><div class="cm-album">${album.map(u => `<img src="${esc(u)}" alt="" loading="lazy">`).join('')}</div></section>` : ''}
      <section class="ws-sec"><h3>💌 ${esc(first)} anlatıyor</h3><p>${esc(cmPick(c, 'scp', p.pitch || ['']).replace(/\{fa\}/g, p.f.n))}</p></section>
      <section class="ws-sec"><h3>🎭 Rol: ${esc(p.ev)} · sen ${esc(r.you)}</h3><p class="cm-mute">${esc((e && e.desc) || '')}</p></section>
      <section class="ws-sec"><h3>📜 Kampüs kurallarım</h3><div class="cm-rules">${scRules(c).map(([ic, t, d]) => `<div class="ok"><span>${ic}</span><p><b>${esc(t)}</b> ${esc(d)}</p></div>`).join('')}</div>${cmRuleDetail(c)}</section>
      <section class="ws-sec"><h3>🎓 Okulda sevdiklerim</h3><ul class="cm-good">${evs.map(x => `<li>${evEmo(x)} <b>${esc(x.title)}</b> · ${esc(x.desc || '')}</li>`).join('')}</ul></section>
      <section class="ws-sec" id="spSec"></section>
      <section class="ws-sec"><h3>📏 Sınırlarım</h3><ul class="cm-good">${gigLimits(c).map(x => `<li>${x}</li>`).join('')}</ul></section>
      <div class="ws-sec"><button type="button" class="btn primary" id="scGo">🎓 Ders sonrası buluş</button></div>`);
    const sps = scSpots(c);
    let sk = (sps.find(x => x.k === ui.scPl) || sps[0]).k;
    spotUi('scpl', sps, sk, c, '📍 Nerede buluşalım?', k => { sk = ui.scPl = k; });
    $('#scGo').onclick = () => scStart(c, sps.find(x => x.k === sk));
  }

  /* ✨ CarmenImpact (#/impact): Genshin karakterlerinin sitesi. Kartlar js/data/mods.js'teki 'genshin' modundan, künye GS_BOOK'tan.
   * Olaya dokununca sohbet doğrudan o rol olayıyla (🎭 th.rp) ve sahnesiyle başlar; 💬 düz sohbet; 🌠 Dilek rastgele karakter + olay.
   * Karakter kayıtlıysa (set 'genshin:<key>') o kullanılır, yoksa hazır karakterden yeni karakter oluşur */
  const GI_EV = {
    'Yelan – Çayevi Sorgusu': { h: 23, place: 'salon', spot: 'Çayevinin arka odası', hint: 'Kilitli kapı, tek lamba, iki fincan çay; o masanın karşısında zarını çeviriyor', greet: ['Otur, tatlım. Çayın soğumadan anlatmaya başla 🍵😏', 'Kapıyı kilitledim. Sorgu başlıyor… ve ben acele etmem 💧', 'Bileğini ver. Nabzın yalan söyleyip söylemediğini bana anlatır 💠'] },
    'Yelan – Zar Bahsi': { h: 0, place: 'salon', spot: 'Gece yarısı zar masası', hint: 'Yeşil çuha, dağılmış zarlar, ortada bir kürk; o hiç kaybetmiyor', greet: ['Zarlar benim, kurallar benim. Kaybeden bir parça çıkarır 🎲', 'Şansına güveniyor musun? Ben güvenmem, ben bilirim 😏🎲', 'İlk el senin. Sonra… görürüz 💧'] },
    'Clorinde – Düello': { h: 21, place: 'salon', spot: 'Boş düello salonu', hint: 'Mermer zemin, kılıç askıları, tek bir avize; o şapkasını düzeltip seni bekliyor', greet: ['Kılıcını çek. Kuralları biliyorsun ⚔️', 'Hiç yenilmedim. Bu gece de niyetim yok… belki 😏', 'Salon boş, tanık yok. Başla, rakibim ⚡'] },
    'Clorinde – Masa Oyunu Gecesi': { h: 22, place: 'salon', spot: 'Mum ışığında oyun masası', hint: 'Haritalar, figürler, kural kitabı; o oyun yöneticisi perdesinin arkasında', greet: ['Hikâyeyi ben anlatırım. Sen zarını at 🎲🎩', 'Bu gece tek oyuncu sensin. Kurallar biraz… değişti 😏', 'Karakterini anlat. Sonra benimkiyle tanıştırırım 🕯️'] },
    'Mavuika – Zafer Gecesi': { h: 23, place: 'kamp', spot: 'Zafer kampı, liderin çadırı', hint: 'Dışarıda davullar ve kamp ateşleri; içeride postlar, o zırhını çözüyor', greet: ['Savaş bitti, savaşçım. Bu gece sadece ateş var 🔥', 'Yanımda dövüştün. Şimdi yanımda otur… ya da uzan 😏', 'Zırhını çıkar, yaralarına ben bakarım ☀️'] },
    'Mavuika – Motor Gezintisi': { h: 19, place: 'araba', spot: 'Volkan yolu, gün batımı', hint: 'Alevle çalışan motor, kızıl gökyüzü, ıssız bir yamaç; sen arkasında beline sarılı', greet: ['Atla arkama. Sıkı tutun 🏍️🔥', 'Belime değil… biraz daha yukarı sarıl 😏', 'Gün batımına kadar gaz. Sonra dururuz, söz ☀️'] },
    'Xianyun – Dağ Zirvesi': { h: 20, place: 'teras', spot: 'Bulutların üstünde inziva', hint: 'Taş masa, buharı tüten çaydanlık, aşağıda bulut denizi; o gözlüğünü düzeltiyor', greet: ['Zirveye kadar tırmandın demek. Bu adeptus etkilendi… az da olsa ☁️', 'Çay koydum. İçerken sana uzun bir hikâye anlatacağım 🍵', 'Bu dağa çıkan ölümlüleri sayarım. Sen… ilginçsin 🕊️'] },
    'Xianyun – Yeni İcat': { h: 15, place: 'calisma', spot: 'Mucidin atölyesi', hint: 'Dişliler, çizimler, vızıldayan tuhaf bir mekanizma; o defterini açmış not alıyor', greet: ['Gönüllü sen misin? Güzel. Uzan, deneyeceğiz ⚙️', 'Bu mekanizmayı üç yüz yılda tasarladım. Kıpırdama 👓', 'Ölçüm alacağım. Nabız, sıcaklık… ve tepkiler 😏'] }
  };
  const giMod = () => modOf('genshin') || { characters: [] };
  const giChar = p => chars().find(c => c.set === `genshin:${p.key}`) || (() => { const d = blankChar(); applyPreset(d, giMod(), p); return d; })();
  const giInfo = p => GS_BOOK.find(g => g[0] === `fxrp${p.key}`);
  function giStart(p, title) {
    const g = giInfo(p), e = evFind(title), s = GI_EV[title];
    if (!g || !e || !s) return;
    const ch = cmAdopt(giChar(p), 'gi'), now = Date.now(), ft = (TH.fantasy || {})[g[0]];
    const t = newThread(ch, 'CarmenImpact');
    msgsOf(t).push({ id: Store.uid(), from: 'sys', ts: now, text: `🕰️ ${hh2(s.h)} · ✨ ${s.spot}`, scene: { place: s.place, icon: g[1], name: s.spot, hint: s.hint } });
    if (ft) t.theme = { ...(t.theme || {}), bg: ft[0], bubble: ft[1] };
    rpBegin(t, e, now + 1);
    msgsOf(t).push({ id: Store.uid(), from: 'her', ts: now + 2, text: pick(s.greet) });
    t.clock = { start: s.h * 60, done: 0 };
    save();
    return t;
  }
  function giGo(p, title, wish) {
    const t = giStart(p, title);
    if (!t) return;
    sfx('match');
    const ch = byId(t.charId) || giChar(p), g = giInfo(p), ov = document.createElement('div');
    ov.className = 'mt-match ws-ok gi-ov';
    ov.innerHTML = `<div>${wish ? '<div class="gi-stars">⭐⭐⭐⭐⭐</div>' : ''}<h2>${g[1]} ${esc(p.name)}</h2><div class="mt-pair">${avatar(ch, 84)}<span>${g[1]}</span></div><p>${esc(title.replace(/^.*? – /, ''))} · ${esc(g[3])}</p><small>Sohbet açılıyor…</small></div>`;
    document.body.appendChild(ov);
    const go = () => { ov.remove(); location.hash = `#/chat/${t.id}`; };
    ov.onclick = go;
    setTimeout(() => { if (ov.isConnected) go(); }, wish ? 2400 : 1800);
  }
  function renderImpact() {
    const ps = giMod().characters || [];
    const card = p => {
      const g = giInfo(p), saved = chars().find(c => c.set === `genshin:${p.key}`), eggs = fantRules('r_fe_', g[0]);
      return `<article class="gi-card" style="--gc:${p.colors[1]};--gl:${p.colors[0]}">
        <div class="gi-top"><img src="${esc(p.photo)}" alt="" loading="lazy"><div><b>${g[1]} ${esc(p.name)}</b><small>${esc(g[3])}</small><small class="gi-el">${esc(g[4])}</small></div></div>
        <p class="gi-bio">"${esc(p.bio)}"</p><p class="gi-mute">${esc(g[6])} · sana: <i>${esc(g[7])}</i></p>
        <div class="gi-evs">${g[9].map(t => `<button type="button" class="gi-ev" data-gi="${esc(p.key)}" data-gt="${esc(t)}"><b>🎭 ${esc(t.replace(/^.*? – /, ''))}</b><small>${esc((evFind(t) || {}).desc || '')}</small></button>`).join('')}</div>
        <div class="gi-act"><button type="button" class="btn sm" data-gichat="${esc(p.key)}">💬 ${saved ? 'Sohbete dön' : 'Sohbet et'}</button>
          <a class="btn sm" href="#/kitap/genshin/${GS_BOOK.indexOf(g) + 1}">📖 Künye</a><span class="gi-mute">🥚 ${eggs.filter(fantEggOpen).length}/${eggs.length}</span></div></article>`;
    };
    view.innerHTML = `<style>.ws-impact{--ws:#4a3aa8}.gi-hero{background:linear-gradient(135deg,#1b1f4b,#4a3aa8 55%,#c9a24a);color:#fff;border-radius:18px;padding:18px 16px;margin:12px 0}
      .gi-hero h1{margin:0 0 4px;font-size:1.35rem;color:#fff}.gi-hero p{margin:0 0 12px;opacity:.9;color:#fff}
      .gi-wish{background:linear-gradient(90deg,#f6d77a,#c9a24a);color:#2a1f05;border:0;border-radius:999px;padding:10px 18px;font-weight:800;cursor:pointer}
      .gi-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:12px}
      .gi-card{border-radius:18px;padding:14px;background:var(--card,#fff);border:1px solid color-mix(in srgb,var(--gc) 40%,transparent);box-shadow:0 4px 18px color-mix(in srgb,var(--gc) 18%,transparent)}
      .gi-top{display:flex;gap:12px;align-items:center}.gi-top img{width:76px;height:76px;border-radius:16px;object-fit:cover;object-position:top;background:linear-gradient(135deg,var(--gl),var(--gc));flex:none}
      .gi-top b{display:block;font-size:1.1rem}.gi-top small{display:block;opacity:.8}.gi-el{color:var(--gc);font-weight:700;opacity:1!important}
      .gi-bio{margin:10px 0 4px;font-style:italic}.gi-mute{opacity:.7;font-size:.85rem;margin:0}
      .gi-evs{display:grid;gap:8px;margin:10px 0}.gi-ev{text-align:left;border:0;border-radius:12px;padding:10px 12px;cursor:pointer;color:#fff;background:linear-gradient(135deg,var(--gc),color-mix(in srgb,var(--gc) 55%,#000))}
      .gi-ev small{display:block;opacity:.85;font-size:.8rem;margin-top:2px}.gi-act{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
      .gi-ov .gi-stars{font-size:1.6rem;letter-spacing:4px;animation:giStar 1.2s ease-out}@keyframes giStar{from{opacity:0;transform:scale(.4)}to{opacity:1;transform:none}}</style>` + wsPage('impact', 'Carmen<i>Impact</i>', 'carmenimpact.com', '#/booble', `
      <div class="gi-hero"><h1>Teyvat'ın kadınları ✨</h1><p>${ps.length} karakter · ${ps.length * 2} olay · birini seç, sohbet doğrudan onun olayıyla ve kendi ağzıyla başlar</p>
        <button type="button" class="gi-wish" id="giWish">🌠 Dilek tut · rastgele karakter ve olay</button></div>
      <div class="gi-grid">${ps.filter(giInfo).map(card).join('')}</div>
      <p class="gi-mute" style="margin-top:12px">Sorular, 🥚 egg'ler ve kesintiler: 🧭 CarmenGuide → <a href="#/kitap/genshin/0">✨ Genshin Kitabı</a>. Oluştur → Hazır karakterler → ✨ Genshin.</p>`);
    const find = k => ps.find(p => p.key === k);
    view.querySelectorAll('[data-gi]').forEach(b => b.onclick = () => giGo(find(b.dataset.gi), b.dataset.gt));
    view.querySelectorAll('[data-gichat]').forEach(b => b.onclick = () => {
      const p = find(b.dataset.gichat), old = chars().find(c => c.set === `genshin:${p.key}`), t = old && currentThread(old);
      if (t) { location.hash = `#/chat/${t.id}`; return; }
      cmChat(giChar(p), 'CarmenImpact', p.bio, true);
    });
    $('#giWish').onclick = () => { const p = pick(ps.filter(giInfo)), g = p && giInfo(p); if (g) giGo(p, pick(g[9]), true); };
  }

  /* 🎰 CarmenGasino (#/gasino): gazinonun Bunny Girl'leri. Her gece (06:00'da değişir) cmAll'dan 6 kız birer masada (GA_EV).
   * Masaya dokununca sohbet o olayın sahnesiyle, 🎰 gazino bunny bodysiyle (bunnykost) ve rol fantezisiyle (fxrpgazino) başlar.
   * 🎰 Jackpot çevir = rastgele kız + masa; 💬 düz sohbet. Yeni Gazino Bunny olayı → GA_EV'e de ekle */
  const GA_EV = {
    'Gazino Bunny – Rulet Masası': { ic: '🎡', h: 23, place: 'salon', spot: 'Rulet masası', hint: 'Yeşil çuha, dönen çark, fiş kuleleri; o kulaklarını düzeltip çarkı çeviriyor', greet: ['Bahisler açık, tatlım! Kırmızı mı, siyah mı… yoksa ben mi? 🎡🐰', 'Fişlerini sür. Bu masada şans bana bakınca döner 😏', 'Top dönüyor… sen bana bakıyorsun. Kaybedeceksin, bilerek 🐰', '*kulaklarını düzeltip çarka yaslanır* Yeni oyuncu! Şanslı görünüyorsun 🎡', 'Kırmızıya oynayanlara özel bir ödülüm var. Rengini seç 💋', 'Fişin yoksa da otur. Seni başka türlü oynatırım 😈'] },
    'Gazino Bunny – Blackjack': { ic: '🃏', h: 0, place: 'salon', spot: 'Blackjack masası', hint: 'Gece yarısı, yarım ay masa, kart destesi; o eğilerek kart dağıtıyor, korsesi gevşek', greet: ['Kart mı istersin, beni mi? 🃏🐰', 'Kasa on yedide durur. Ben durmam 😏', '21\'i tutturursan ödülün masanın altında… 😈', '*desteyi karıştırır, kartlar göğsüne değer* Bahsini koy, kumarbaz 🃏', 'Masada sadece ikimiz kaldık. Kurallar esneyebilir 😏', 'İlk kartın as. Bence bu gece şanslısın 🐰'] },
    'Gazino Bunny – Kokteyl Servisi': { ic: '🍸', h: 22, place: 'salon', spot: 'VIP salon', hint: 'Kadife koltuklar, loş ışık, kristal kadehler; o tepsisiyle masana eğiliyor', greet: ['Martininiz, efendim. Başka bir isteğiniz? 🍸🐰', 'Bahşiş nereye konur, biliyorsunuz… kuyruğumun hemen yanına 😏', 'VIP müşterilerimize özel servisimiz var. Perdeyi çekeyim mi? 🐇', '*tepsiyi masaya bırakıp kucağına eğilir* Buz mu, ben mi? 🧊', 'Bu kadeh müessesenin ikramı. Ben değilim… henüz 😏', 'Ne içersiniz efendim? Menüde olmayanlar da var 🥂'] },
    'Gazino Bunny – Jackpot Ödülü': { ic: '🎰', h: 1, place: 'yatak', spot: 'VIP süit', hint: 'Jackpot sonrası süit: şampanya kovası, altın konfetiler, kocaman yatak; büyük ödül papyonlu tavşan kız', greet: ['🎰 JACKPOT! Tebrikler… büyük ödül benim 🐰💰', 'Süitin kapısı kapandı. Ödülünü açmaya hazır mısın? 🎀', 'Gazino bu gece her şeyini ödüyor. Beni de 😈', '*şampanyayı patlatır, köpük göğsüne taşar* Kutlama başlasın 🍾', 'Kurdelem papyonum. Çekersen paket açılır 🎀🐰', 'Slotun ışıkları hâlâ gözümde. Şimdi seninkiler yansın ✨'] },
    'Gazino Bunny – Sahne Arkası': { ic: '💃', h: 2, place: 'salon', spot: 'Gazinonun kulisi', hint: 'Işıklı makyaj aynası, tüyler, askıda kostümler; o şovdan yeni çıkmış, hâlâ nefes nefese', greet: ['Kulise girmek yasak… ama kapıyı ben kilitledim 💃🐰', 'Ön sırada sendin. Gözünü hiç ayırmadın 😏', 'Fermuarım arkada. Açar mısın, hayranım? 🐇', '*ışıklı aynada sana bakar, tüylerini çıkarır* Güvenlik seni görmedi mi? 🪶', 'Şovda sana dans ettim. Bu da bis 😈', 'Makyözüm on dakikaya gelir. Yeter mi sana? 🥵'] },
    'Gazino Bunny – Strip Poker': { ic: '♠️', h: 3, place: 'salon', spot: 'Kapalı poker odası', hint: 'Duman, yeşil lamba, iki sandalye; kaybeden bir parça çıkarır, o blöfü sever', greet: ['Kaybeden bir parça çıkarır. Kulaklar en son ♠️🐰', 'Kartlar dağıtıldı. Yüzüme bak da blöfümü bul 😏', 'Bu gece masada tek bahis var: ikimiz 😈', '*kartları dağıtır, ayağı masanın altında baldırına değer* Başlayalım mı? 🃏', 'Fişlerimiz bitince elimizde ne kalır, biliyorsun 😏', 'Kapı kilitli, duman yoğun. Kimse görmez 🐰'] }
  };
  const gaTitles = () => Object.keys(GA_EV).filter(evFind);
  const gaDay = () => Math.floor((Date.now() - 6 * 36e5) / 864e5);
  // bu gecenin kızları: id + gün hash'ine göre sıralı ilk N, her biri bir masada
  function gaTonight() {
    const ts = gaTitles(), d = gaDay();
    return cmAll().map(c => [+sysHash([c.cmRid || c.id, d]), c]).sort((a, b) => a[0] - b[0]).slice(0, ts.length).map(([, c], i) => ({ c, t: ts[(i + d) % ts.length] }));
  }
  function gaStart(c0, title) {
    const e = evFind(title), s = GA_EV[title];
    if (!e || !s) return;
    const ch = cmAdopt(c0, 'ga'), now = Date.now(), ft = (TH.fantasy || {}).fxrpgazino;
    const t = newThread(ch, 'CarmenGasino');
    msgsOf(t).push({ id: Store.uid(), from: 'sys', ts: now, text: `🕰️ ${hh2(s.h)} · 🎰 ${s.spot}`, scene: { place: s.place, icon: s.ic, name: s.spot, hint: s.hint } });
    siteWear(ch, 'ga', 'bunnykost');
    if (ft) t.theme = { ...(t.theme || {}), bg: ft[0], bubble: ft[1] };
    rpBegin(t, e, now + 1);
    msgsOf(t).push({ id: Store.uid(), from: 'her', ts: now + 2, text: pick(s.greet) });
    t.clock = { start: s.h * 60, done: 0 };
    save();
    return t;
  }
  function gaGo(c0, title, jackpot) {
    const t = gaStart(c0, title);
    if (!t) return;
    sfx('match');
    const ch = byId(t.charId) || c0, s = GA_EV[title], ov = document.createElement('div');
    ov.className = 'mt-match ws-ok ga-ov';
    ov.innerHTML = `<div>${jackpot ? '<div class="ga-777">7️⃣7️⃣7️⃣</div>' : ''}<h2>🐰 ${esc((ch.name || 'Bunny').split(' ')[0])}</h2><div class="mt-pair">${avatar(ch, 84)}<span>${s.ic}</span></div><p>${esc(title.replace(/^.*? – /, ''))} · ${esc(s.spot)}</p><small>Masa hazırlanıyor…</small></div>`;
    document.body.appendChild(ov);
    const go = () => { ov.remove(); location.hash = `#/chat/${t.id}`; };
    ov.onclick = go;
    setTimeout(() => { if (ov.isConnected) go(); }, jackpot ? 2400 : 1800);
  }
  function renderGasino() {
    const night = gaTonight(), eggs = fantRules('r_fe_', 'fxrpgazino'), bk = FANT_BOOK.findIndex(([x]) => x === 'fxrpgazino') + 1;
    const card = ({ c, t }) => {
      const s = GA_EV[t], id = c.cmRid || c.id, first = (c.name || 'İsimsiz').split(' ')[0];
      return `<article class="ga-card"><div class="ga-top">${avatar(c, 64)}<div><b>🐰 ${esc(first)}</b><small>${s.ic} ${esc(s.spot)} · ${hh2(s.h)}</small>${byId(c.id) ? '<small class="ga-mute">💬 tanıyorsun</small>' : ''}</div></div>
        <button type="button" class="ga-ev" data-ga="${esc(id)}" data-gt="${esc(t)}"><b>🎭 ${esc(t.replace(/^.*? – /, ''))}</b><small>${esc((evFind(t) || {}).desc || '')}</small></button>
        <div class="ga-act"><button type="button" class="btn sm" data-gachat="${esc(id)}">💬 Sohbet et</button></div></article>`;
    };
    view.innerHTML = `<style>.ws-gasino{--ws:#b0124f}.ga-hero{background:radial-gradient(circle at 20% 0,#e91e63 0,transparent 55%),linear-gradient(135deg,#1a0610,#4a0d24 55%,#c9a24a);color:#fff;border-radius:18px;padding:18px 16px;margin:12px 0}
      .ga-hero h1{margin:0 0 4px;font-size:1.35rem;color:#fff}.ga-hero p{margin:0 0 12px;opacity:.9;color:#fff}
      .ga-spin{background:linear-gradient(90deg,#f6d77a,#c9a24a);color:#2a1f05;border:0;border-radius:999px;padding:10px 18px;font-weight:800;cursor:pointer}
      .ga-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,280px),1fr));gap:12px}
      .ga-card{border-radius:18px;padding:14px;background:var(--card,#fff);border:1px solid color-mix(in srgb,#c2185b 35%,transparent);box-shadow:0 4px 18px color-mix(in srgb,#c2185b 15%,transparent)}
      .ga-top{display:flex;gap:12px;align-items:center}.ga-top b{display:block;font-size:1.1rem}.ga-top small{display:block;opacity:.8}
      .ga-mute{opacity:.7;font-size:.85rem;margin:0}
      .ga-ev{display:block;width:100%;text-align:left;border:0;border-radius:12px;padding:10px 12px;margin:10px 0;cursor:pointer;color:#fff;background:linear-gradient(135deg,#c2185b,#4a0d24)}
      .ga-ev small{display:block;opacity:.85;font-size:.8rem;margin-top:2px}.ga-act{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
      .ga-ov .ga-777{font-size:1.8rem;letter-spacing:4px;animation:gaSpin 1.2s ease-out}@keyframes gaSpin{from{opacity:0;transform:translateY(-30px)}to{opacity:1;transform:none}}</style>` + wsPage('gasino', 'Carmen<i>Gasino</i>', 'carmengasino.com', '#/booble', `
      <div class="ga-hero"><h1>Gece başladı, bunny'ler masalarda 🐰🎰</h1><p>Bu gece ${night.length} tavşan kız · ${gaTitles().length} masa · birine otur, sohbet o masanın sahnesiyle ve onun ağzıyla başlar. Kadro her sabah 06:00'da değişir.</p>
        <button type="button" class="ga-spin" id="gaSpin">🎰 Jackpot çevir · rastgele kız ve masa</button></div>
      ${night.length ? `<div class="ga-grid">${night.map(card).join('')}</div>` : '<p class="ga-mute">Bu gece masalar boş: önce Carmen.com\'da ilan ya da karakter olmalı.</p>'}
      <p class="ga-mute" style="margin-top:12px">Sorular, 🥚 egg'ler (${eggs.filter(fantEggOpen).length}/${eggs.length}) ve kesintiler: <a href="#/kitap/fantezi/${bk}">🦄 Fantezi Kitabı → 🎰 Gazino Bunny</a>. Olaylar ⋯ Diğer → 🎭 Role-play'de de var.</p>`);
    const find = id => (night.find(x => (x.c.cmRid || x.c.id) === id) || {}).c;
    view.querySelectorAll('[data-ga]').forEach(b => b.onclick = () => { const c = find(b.dataset.ga); if (c) gaGo(c, b.dataset.gt); });
    view.querySelectorAll('[data-gachat]').forEach(b => b.onclick = () => {
      const c = find(b.dataset.gachat), t = c && byId(c.id) && currentThread(c);
      if (!c) return;
      if (t) { location.hash = `#/chat/${t.id}`; return; }
      cmChat(c, 'CarmenGasino', pick(['Gazinoya hoş geldin, tatlım 🐰 Masama mı geldin, bana mı?', 'Mesaim bitmek üzere… kulaklarım hâlâ başımda 😏🐰', 'Fişlerin var mı? Yoksa sadece bakmaya mı geldin? 🎰']), true);
    });
    $('#gaSpin').onclick = () => { const x = pick(night); if (x) gaGo(x.c, pick(gaTitles()), true); };
  }

  /* ⛪ CarmenChurch (#/kilise, #/kilise/<id>): manastırın ilan sitesi, Carmen.com ilanlarından (cmAll). Her kızın rolü (KC_ROLES: 🕯️ Rahibe / ⛪ Başrahibe)
   * ve ilan olayı (KC_EV: "Rahibe – …" ailesi ya da Başrahibe – Bahçıvan) var. Olaya dokununca sohbet o sahneyle, cübbe kombiniyle (cb:rahibe1 / cb:basrahibe1)
   * ve rol fantezisiyle (fxrprahibe / fxrpbasrahibe) başlar; Rahibe – Cübbe Altı (kıyafet olayı) ⚡ kısayola düşer. Yeni Rahibe olayı → KC_EV'e de ekle */
  const KC_EV = {
    'Rahibe – Günahkâr': { ic: '🕯️', h: 0, place: 'kilise', spot: 'Manastır hücresi', hint: 'Taş duvarlı bir hücre, tek bir mum; o cübbesiyle dar yatağın kenarında dua ediyor', greet: ['Gece yarısı kapımı çalan sen misin, günahkâr? 🕯️', 'İçeri gir, sessizce… diğer rahibeler uyuyor 🤫', 'Günahlarını anlatmaya mı geldin? Otur yanıma 📿'] },
    'Rahibe – Dua Sırası': { ic: '🙏', h: 22, place: 'kilise', spot: 'Boş kilise, ön sıra', hint: 'Sıra sıra ahşap banklar, sunakta birkaç mum; o ön sırada diz çökmüş dua ediyor', greet: ['*ellerini birleştirmiş, gözleri kapalı* Yanıma diz çök, evladım… birlikte dua edelim 🙏', 'Bu saatte kilisede kimse olmaz… sen hariç 😳', 'Duamı bölme… ya da böl 😏'] },
    'Rahibe – Tespih Bağı': { ic: '📿', h: 23, place: 'kilise', spot: 'Rahibe hücresi', hint: 'Dar bir yatak, duvarda haç, komodinde uzun bir tespih; o tespihi parmaklarında çeviriyor', greet: ['Uzan, günahkâr. Bileklerini ver 📿😈', 'Bu tespihin yüz tanesi var. Her biri bir günahın 😏', 'Bu gece saymayı öğreneceksin 🕯️'] },
    'Rahibe – Kutsal Su Banyosu': { ic: '💧', h: 1, place: 'kilise', spot: 'Manastırın taş hamamı', hint: 'Buhar, taş kurnalar, tek bir mum; o ıslak cübbesiyle kurnanın başında', greet: ['Kim var orada?! *ıslak cübbesini göğsüne bastırır* 😱💧', 'Hamama girmek yasak… kapıyı arkandan kapat 😳', 'Madem geldin… sırtımı yıka 🙈'] },
    'Rahibe – Bahçede Yasak Meyve': { ic: '🍎', h: 18, place: 'kilise', spot: 'Manastır bahçesi', hint: 'Gül çitleri, elma ağaçları, uzakta çan kulesi; o elinde sepetle elma topluyor', greet: ['Duvardan mı atladın?! Elmalarım saçıldı 🍎😳', '*bir elma uzatır* Yasak meyve… ister misin? 😈', 'Çitin arkasına geç, bekçi rahibe dolaşıyor 🌹'] },
    'Rahibe – İtiraf Kabini': { ic: '🪟', h: 19, place: 'kilise', spot: 'Kilisenin itiraf kabini', hint: 'Ahşap kabin, ortada kafes, ağır bir perde; dışarıda akşam ayini sürüyor', greet: ['*kafesin arkasından fısıldar* Günahını anlat, evladım 🤫', 'Seni sesinden tanıdım… yine mi sen? 😏', 'Bu kabine her gece geliyorsun. Neden? 🕯️'] },
    'Rahibe – Sunak Önünde': { ic: '⛪', h: 2, place: 'kilise', spot: 'Şapel, sunağın önü', hint: 'Yüzlerce mum, beyaz örtülü sunak, yüksek kubbe; o basamaklarda seni bekliyor', greet: ['Bütün mumları senin için yaktım 🕯️', 'Burası kutsal… ve biz buradayız 😳', 'Sunağın önünde yemin etmiştim. Bu gece burada bozacağım 😈'] },
    'Başrahibe – Bahçıvan': { ic: '🗝️', h: 21, place: 'kilise', spot: 'Başrahibenin odası', hint: 'Meşe masa, duvarda anahtar destesi, tek bir şamdan; o cetveliyle masasının arkasında', greet: ['Bahçıvan. İçeri gir ve kapıyı kilitle ⛪🗝️', '*cetveli avucuna vurur* Güllerimi kimin budadığını biliyorum 📏😏', 'Geç kaldın. İlk kural: başrahibe beklemez 😈'] }
  };
  const KC_ROLES = {
    rahibe: { k: 'rahibe', ic: '🕯️', who: 'Rahibe', you: 'günahkâr', wear: 'cb:rahibe1',
      pitch: ['Eski bir manastırda rahibeyim 🕯️ Gündüz dua ederim, gece kapım tek bir günahkâra açılır.', 'Masum görünürüm; cübbem bileklerime kadar kapalı. Altında ne olduğunu sadece bir kişi bilecek 😏', 'Yeminlerim ağır… bozması daha tatlı. Gel, günahlarını bana anlat 📿'],
      rules: [['🕯️', 'Mum yanar.', 'Hücremde ışığı tek bir mum verir; söndürmek bana kalır.'], ['🤫', 'Fısıltıyla konuşulur.', 'Duvarlar ince, diğer rahibeler uyuyor.'], ['📿', 'Tespihime dokunulmaz.', '…ben izin verene kadar.'], ['🙏', 'Önce itiraf.', 'Günahını anlatmadan kefaret başlamaz.'], ['👗', 'Cübbe kalabilir.', 'Altındakiler gider, cübbem üstümde kalır.']] },
    bas: { k: 'bas', ic: '⛪', who: 'Başrahibe', you: 'bahçıvan', wear: 'cb:basrahibe1', ev: 'Başrahibe – Bahçıvan',
      pitch: ['Manastırın başrahibesiyim ⛪ Kurallarım serttir, cetvelim elimden düşmez. Yeni bir bahçıvan arıyorum.', 'Yirmi yıldır cübbenin altında bir sır saklıyorum. Kurallarıma uyarsan sana gösteririm 😏', 'Rahibelerime iffet öğretirim. Bahçıvanıma başka şeyler 🗝️'],
      rules: [['🗝️', 'Kapı kilitlenir.', 'Odama girince anahtarı ben çeviririm.'], ['📏', 'Cetvel masada durur.', 'Kural bozan cezasını avucuna alır.'], ['👀', 'Gözler bende.', 'Rahibelerime bakan bahçıvan işinden olur.'], ['⛪', 'Kural benim.', 'Ne zaman, nerede, nasıl: ben söylerim.'], ['🤫', 'Manastır bilmez.', 'Odamda olan odamda kalır.']] }
  };
  // 🕯️ Rahibe olayına göre kombin (clothes.js kc*); listede olmayan olay rolün kombinini (cb:rahibe1) giyer, Başrahibe hep kendi kombinini
  const KC_WEAR = { 'Rahibe – Dua Sırası': 'cb:kcnovis', 'Rahibe – Kutsal Su Banyosu': 'cb:kcnovis', 'Rahibe – Bahçede Yasak Meyve': 'cb:kcgunah',
    'Rahibe – İtiraf Kabini': 'cb:kcitiraf', 'Rahibe – Sunak Önünde': 'cb:kcayin', 'Rahibe – Tespih Bağı': 'cb:kcayin' };
  const KC_CAT = 'c:mvchurch01x';
  const KC_GEN = [['🛡️', 'Korunma kuralım geçerli.', 'Manastırda da sınırlarım aynı; aşağıda yazıyor.'], ['🔔', 'Akşam duasından sonra.', 'Kapım çan sustuktan sonra açılır.']];
  const KC_CSS = `<style>.ws-church{--ws:#4a148c}.kc-hero{background:radial-gradient(circle at 80% 0,#ffb300 0,transparent 45%),linear-gradient(135deg,#0d0a1a,#311b92 60%,#6a1b9a);color:#fff;border-radius:18px;padding:18px 16px;margin:12px 0}
    .kc-hero h1{margin:0 0 4px;font-size:1.35rem;color:#fff}.kc-hero p{margin:0 0 12px;opacity:.9;color:#fff}.kc-hero a{color:#ffe082}
    .kc-bell{background:linear-gradient(90deg,#ffe082,#ffb300);color:#2a1a00;border:0;border-radius:999px;padding:10px 18px;font-weight:800;cursor:pointer}
    .kc-evs{display:grid;gap:8px}.kc-ev{text-align:left;border:0;border-radius:12px;padding:10px 12px;cursor:pointer;color:#fff;background:linear-gradient(135deg,#4a148c,#1a0b2e)}
    .kc-ev small{display:block;opacity:.85;font-size:.8rem;margin-top:2px}
    .kc-ov .kc-bells{font-size:1.8rem;letter-spacing:6px;animation:kcRing 1.2s ease-out}@keyframes kcRing{0%{opacity:0;transform:rotate(-25deg)}50%{transform:rotate(18deg)}100%{opacity:1;transform:none}}</style>`;
  // ⛪ başrahibe: 36+ yaş hep, 27–35 arası dörtte biri
  const kcRole = c => (+c.age >= 36 || (+c.age >= 27 && !cmNum(c, 'kcb', 4))) ? KC_ROLES.bas : KC_ROLES.rahibe;
  const kcTitles = () => Object.keys(KC_EV).filter(t => t.startsWith('Rahibe') && evFind(t));
  const kcEv = c => { const r = kcRole(c), ts = kcTitles(); return r.ev && evFind(r.ev) ? r.ev : ts.length ? cmPick(c, 'kce', ts) : 'Rahibe – Günahkâr'; };
  const kcRules = c => { const r = kcRole(c); return [...cmPicks(c, 'kcru', r.rules, 3), cmPick(c, 'kcrg', KC_GEN)]; };
  // ilanın günahları: önce ilan olayı, sonra Rahibe ailesinden id'den sabit seçim (💔/🚫 hariç)
  function kcEvs(c, n) {
    const no = new Set([...(c.dislikes || []), ...(c.denies || [])]), main = evFind(kcEv(c));
    const all = kcTitles().map(evFind).filter(e => e && e !== main && !no.has(e.id)), o = all.length ? cmNum(c, 'kcs', all.length) : 0;
    return [main, ...all.slice(o), ...all.slice(0, o)].filter(Boolean).slice(0, n);
  }
  function kcStart(c0, title) {
    const r = kcRole(c0), e = evFind(title), s = KC_EV[title];
    if (!e || !s) return null;
    const ch = cmAdopt(c0, 'kc'), now = Date.now(), ft = (TH.fantasy || {})[fantKey(e)], cub = evFind('Rahibe – Cübbe Altı');
    ch.likes = [...new Set([...(ch.likes || []), e.id])];
    wearCos(ch, (r.k === 'rahibe' && KC_WEAR[title]) || r.wear);
    const t = newThread(ch, 'CarmenChurch');
    msgsOf(t).push({ id: Store.uid(), from: 'sys', ts: now, text: `🕰️ ${hh2(s.h)} · ⛪ ${s.spot}`, scene: { place: s.place, icon: s.ic, name: s.spot, hint: s.hint } });
    if (ft) t.theme = { ...(t.theme || {}), bg: ft[0], bubble: ft[1] };
    rpBegin(t, e, now + 1);
    // ⛪ kilise pozisyonlarından ikisi ❤️ ve ⚡ kısayolda (ilana sabit seçim)
    const cps = allEvents().filter(x => x.cat === KC_CAT && isPosEv(x) && (x.tags || []).some(g => g === 'vajinal' || g === 'anal'));
    const two = cps.length ? [cps[cmNum(c0, 'kcp1', cps.length)], cps[(cmNum(c0, 'kcp1', cps.length) + 1 + cmNum(c0, 'kcp2', cps.length - 1 || 1)) % cps.length]] : [];
    ch.likes = [...new Set([...(ch.likes || []), ...two.map(x => x.id)])];
    two.forEach(x => quickPin(x, t));
    if (cub && cub.id !== e.id) quickPin(cub, t);
    msgsOf(t).push({ id: Store.uid(), from: 'her', ts: now + 2, text: pick(s.greet) });
    t.clock = { start: s.h * 60, done: 0 };
    save();
    return t;
  }
  function kcGo(c0, title, bell) {
    const t = kcStart(c0, title);
    if (!t) return;
    sfx('match');
    const ch = byId(t.charId) || c0, s = KC_EV[title], r = kcRole(c0), ov = document.createElement('div');
    ov.className = 'mt-match ws-ok kc-ov';
    ov.innerHTML = `<div>${bell ? '<div class="kc-bells">🔔🔔🔔</div>' : ''}<h2>${r.ic} ${esc(r.who)} ${esc((ch.name || '').split(' ')[0])}</h2><div class="mt-pair">${avatar(ch, 84)}<span>${s.ic}</span></div><p>${esc(title.replace(/^.*? – /, ''))} · ${esc(s.spot)}</p><small>Kapı aralanıyor…</small></div>`;
    document.body.appendChild(ov);
    const go = () => { ov.remove(); location.hash = `#/chat/${t.id}`; };
    ov.onclick = go;
    setTimeout(() => { if (ov.isConnected) go(); }, bell ? 2400 : 1800);
  }
  const kcCard = (c, i) => { const r = kcRole(c), s = KC_EV[kcEv(c)] || {}; return `<a class="cm-card" href="#/kilise/${c.id}" style="--i:${Math.min(i, 20)};--mtbg:${esc(grad(c))}">
      <span class="cm-pic">${c.photo ? `<img src="${esc(c.photo)}" alt="" loading="lazy" onerror="this.remove()">` : `<span class="mt-ini">${esc((c.name || '?')[0])}</span>`}
        <em class="cm-badge">${r.ic} ${esc(r.who)}</em>${cmOnline(c) ? '<em class="cm-on">● Uyanık</em>' : ''}</span>
      <span class="cm-meta"><b>${esc((c.name || 'İsimsiz').split(' ')[0])}${c.age ? `<span>, ${esc(c.age)}</span>` : ''}</b>
        <small>${s.ic || '⛪'} ${esc(s.spot || '')} · ${hh2(s.h || 0)}</small><small class="cm-ph">🎭 ${esc(kcEv(c))}</small>
        <span class="cm-sv">${kcEvs(c, 3).map(e => `<i>${evEmo(e)}${esc(e.title.replace(/^.*? – /, ''))}</i>`).join('')}</span></span></a>`; };
  function renderChurch(id) {
    const one = id && cmFind(id);
    if (one) return renderChurchAd(one);
    const list = cmAll(), f = ui.kcF || '', shown = list.filter(c => !f || kcRole(c).k === f), bk = FANT_BOOK.findIndex(([x]) => x === 'fxrprahibe') + 1;
    view.innerHTML = KC_CSS + OF_CSS + wsPage('church', 'Carmen<i>Church</i>', 'carmenchurch.com', '#/booble', `
      <div class="kc-hero"><h1>Mumlar yandı, manastır uyudu 🕯️</h1><p>${list.length} rahibe ve başrahibe ilanı · ${kcTitles().length + 1} günah · birine dokun, gece kapısını çal · <a href="#/kitap/kilise">📖 Church Kitabı</a> · <a href="#/kitap/fantezi/${bk}">🦄 Fantezi Kitabı</a></p>
        <button type="button" class="kc-bell" id="kcBell">🔔 Çanı çal · rastgele rahibe ve günah</button></div>
      ${wsTabs('kcf', [['', '⛪ Hepsi'], ['rahibe', '🕯️ Rahibeler'], ['bas', '⛪ Başrahibeler']], f)}
      <div class="jb-of">${shown.length ? `<div class="cm-grid">${shown.map(kcCard).join('')}</div>` : '<div class="cm-empty">Manastır boş: önce Carmen.com\'da ilan olmalı</div>'}</div>`);
    view.querySelectorAll('[data-kcf]').forEach(b => b.onclick = () => { ui.kcF = b.dataset.kcf; renderChurch(); });
    $('#kcBell').onclick = () => { const c = pick(list), x = c && pick(kcEvs(c, 3)); if (x) kcGo(c, x.title, true); };
  }
  function renderChurchAd(c) {
    const r = kcRole(c), first = c.name.split(' ')[0], title = kcEv(c), s = KC_EV[title] || {}, e = evFind(title), evs = kcEvs(c, 6), album = [c.photo, ...(c.album || [])].filter((u, i, a) => u && a.indexOf(u) === i);
    view.innerHTML = KC_CSS + OF_CSS + wsPage('church', 'Carmen<i>Church</i>', 'carmenchurch.com/' + c.id.slice(-6), '#/kilise', `
      <section class="ws-sec jb-hr">${avatar(c, 72)}<div><small>${r.ic} ${esc(r.who)} · ${s.ic || '⛪'} ${esc(s.spot || '')}</small><b>${esc(c.name)}${c.age ? `<small>, ${esc(c.age)}</small>` : ''}</b>
        <small>${esc(persOf(c).slice(0, 3).join(', '))}${cmOnline(c) ? ' · ● Uyanık' : ''}</small></div></section>
      ${album.length > 1 ? `<section class="ws-sec"><h3>📸 Fotoğraflar</h3><div class="cm-album">${album.map(u => `<img src="${esc(u)}" alt="" loading="lazy">`).join('')}</div></section>` : ''}
      <section class="ws-sec"><h3>💌 ${esc(first)} anlatıyor</h3><p>${esc(cmPick(c, 'kcp', r.pitch))}</p></section>
      <section class="ws-sec"><h3>🎭 Rol: ${esc(title)} · sen ${esc(r.you)}</h3><p class="cm-mute">${esc((e && e.desc) || '')}</p></section>
      <section class="ws-sec"><h3>📜 Manastır kurallarım</h3><div class="cm-rules">${kcRules(c).map(([ic, t, d]) => `<div class="ok"><span>${ic}</span><p><b>${esc(t)}</b> ${esc(d)}</p></div>`).join('')}</div>${cmRuleDetail(c)}</section>
      <section class="ws-sec"><h3>🕯️ Günahlarım · dokun, o sahneyle başla</h3><div class="kc-evs">${evs.map(x => { const k = KC_EV[x.title] || {}; return `<button type="button" class="kc-ev" data-kcgo="${esc(x.title)}"><b>${k.ic || '🎭'} ${esc(x.title.replace(/^.*? – /, ''))}</b><small>${esc(k.spot || '')} · ${hh2(k.h || 0)} · ${esc(x.desc || '')}</small></button>`; }).join('')}</div></section>
      <section class="ws-sec"><h3>📏 Sınırlarım</h3><ul class="cm-good">${gigLimits(c).map(x => `<li>${x}</li>`).join('')}</ul></section>
      <div class="ws-sec"><button type="button" class="btn primary" id="kcGo">${r.ic} ${r.k === 'bas' ? 'Odasına git' : 'Kapısını çal'}</button></div>`);
    view.querySelectorAll('[data-kcgo]').forEach(b => b.onclick = () => kcGo(c, b.dataset.kcgo));
    $('#kcGo').onclick = () => kcGo(c, title);
  }

  /* 🚜 CarmenFarm (#/ciftlik, #/ciftlik/<id>): hayvan fantezisi (pet play) ilanları, Carmen.com ilanlarından (cmAll). Yetişkin kadınlar kostümle
   * hayvan kız rolüne girer (kulak, kuyruk, çan, tasma); gerçek hayvan yok (FM_LAW). Her kızın bir hayvanı var (FM_T: sevdiği hayvan kız olayı, yoksa id'den),
   * dokununca sohbet o sahneyle, kostümle (wear) ve olayın rolüyle (rpBegin) başlar. Yeni hayvan kız olayı → FM_T'ye de ekle */
  const FM_T = {
    kedi: { ic: '🐱', who: 'Kedi Kız', you: 'sahibi', ev: 'Cat Girl', wear: 'kedikost', h: 23, place: 'cati-kati', spot: 'Çiftlik evinin çatı katı', hint: 'Saman kokulu çatı katı, yuvarlak pencereden dolunay; o minderin üstüne kıvrılmış, kuyruğu yavaşça sallanıyor',
      greet: ['*mırlar* Geç kaldın sahibim… mamam nerede? 🐱', 'Miyav… kucağına çıkmama izin var mı? 😼', 'Önce kulaklarımın arkasını kaşı, sonra bakarız 😏🐾'],
      pitch: ['Gündüz nazlı, gece yaramaz bir kedi kızım 🐱 Kulaklarım ve kuyruğum hazır, bir sahip arıyorum.', 'Kucağına kıvrılırım, mırlarım, canım isterse tırmalarım 😼 Beni ehlileştirebilir misin?', 'Süt kâsemi doldur, kulaklarımı kaşı… gerisini kuyruğum anlatır 😏'],
      rules: [['😼', 'Ben gelirim, sen çağırmazsın.', 'Kediler sahibine kendi istediğinde gelir.'], ['🐾', 'Kulaklar kaşınır.', 'Önce kulaklarımın arkası, sonra her yerim.'], ['🧶', 'Oyun sever.', 'İp, tüy, parmakların… her şeyle oynarım.'], ['🥛', 'Süt kâsem dolu olur.', 'Aç kedi tırmalar.'], ['🌙', 'Gece aktifim.', 'Kapım gece yarısından sonra açılır.']] },
    inek: { ic: '🐮', who: 'İnek Kız', you: 'çiftçi', ev: 'Cow Girl', wear: 'inekkost', h: 6, place: 'dag-evi', spot: 'Ahır, saman balyaları', hint: 'Saman balyaları, tahta bölmeler, kapı aralığından sabah ışığı; o benekli bikinisiyle balyanın üstünde, çanı her nefeste şıngırdıyor',
      greet: ['Sabah sağımı vakti 🐮🔔 Göğüslerim taşmak üzere…', 'Mööö… ellerin sıcak mı bari? 🍼😳', 'Çanımı duydun, değil mi? Gel, sağ beni 😈'],
      pitch: ['Çiftliğin en tombul ineğiyim 🐮 Benekli bikinim, boynuzlarım ve çanım var; göğüslerim hep dolu.', 'Her sabah sağılmayı beklerim 🍼 Ellerin nazik olsun, çiftçim.', 'Çanımın sesini duyduğunda koş: ineğin taşıyor 🔔😳'],
      rules: [['🍼', 'Sağım saatinde gelinir.', 'Sabah ve akşam; geç kalırsan taşarım.'], ['🔔', 'Çan çıkmaz.', 'Her şey çıkar, çanım boynumda kalır.'], ['🤲', 'Eller sıcak olur.', 'Soğuk eller ineği ürkütür.'], ['🌾', 'Samanda yatılır.', 'Yatak yok, ahır var.'], ['🥛', 'Sütüm senin.', '…ama önce teşekkür edeceksin.']] },
    tavsan: { ic: '🐰', who: 'Tavşan Kız', you: 'çiftçi', ev: 'Bunny Girl', wear: 'tavsankost', h: 17, place: 'bahce', spot: 'Çiftliğin sebze bahçesi', hint: 'Havuç sıraları, tahta çit, köşede küçük bir kulübe; o pamuk kuyruğuyla havuçların arasında diz çökmüş',
      greet: ['Havuçlarımı mı çalmaya geldin? 🥕🐰', '*kulakları dikilir* Seni duydum… yakala beni! 🐇', 'Tavşanlar çok çabuk ürer, biliyorsun değil mi? 😏'],
      pitch: ['Bahçenin en hızlı tavşanıyım 🐰 Yakalayabilirsen kulaklarım senin.', 'Pamuk kuyruğum, uzun kulaklarım ve hiç bitmeyen enerjim var 🥕', 'Ürkek görünürüm ama bir kere yakaladın mı bırakmam 😏🐇'],
      rules: [['🏃‍♀️', 'Önce kovalamaca.', 'Beni yakalamadan hiçbir şey olmaz.'], ['🥕', 'Havuç getirilir.', 'Eli boş gelen kulübeye giremez.'], ['🐇', 'Kuyruğa dokunulur.', 'Pamuk kuyruğum en hassas yerim.'], ['👂', 'Kulaklar dik kalır.', 'Bandım başımdan çıkmaz.'], ['⚡', 'Hızlı ve sık.', 'Tavşanlar bekletilmez.']] },
    tilki: { ic: '🦊', who: 'Tilki Kız', you: 'avcı', ev: 'Fox Girl ( Cunning )', wear: 'tilkikost', h: 21, place: 'misir-labirenti', spot: 'Çiftliğin mısır tarlası', hint: 'Boy boyu mısır sapları, uzakta ahırın ışığı; o turuncu kuyruğuyla sapların arasında kayboluyor',
      greet: ['Kümesten kaçarken yakalandım… şimdi bana ne yapacaksın? 🦊', 'Beni bulursan ödülün var 😏🌽', 'Kurnazım ama bu gece yakalanmak istiyorum 🦊😈'],
      pitch: ['Kümesin etrafında dolaşan kurnaz tilkiyim 🦊 Beni tuzağa düşürebilecek bir avcı arıyorum.', 'Turuncu kuyruğum yumuşacık; dokunmak için önce beni yakalaman lazım 😏', 'Her oyunda hile yaparım. Kazanırsan kuralı sen koyarsın 🌽'],
      rules: [['🌽', 'Tarlada saklambaç.', 'Önce beni bulacaksın.'], ['🦊', 'Hile serbest.', 'Benim için, senin için değil.'], ['🪤', 'Tuzak kurulabilir.', 'Yakalandığımda pazarlık başlar.'], ['😏', 'Son sözü tilki söyler.', 'Kurnazlığım rolden çıkmaz.'], ['🌙', 'Ahırın ışığı sönünce.', 'Tilki karanlıkta gelir.']] },
    kopek: { ic: '🐶', who: 'Köpek Kız', you: 'sahibi', ev: 'Doggy Girl ( Submission )', wear: 'kopekkost', h: 19, place: 'teras', spot: 'Çiftlik evinin verandası', hint: 'Ahşap veranda, sallanan sandalye, ayakların dibinde bir minder; o tasmasıyla minderde oturmuş, ipini dişlerinde tutuyor',
      greet: ['*ipini dişleriyle sana uzatır* Hav! Gezmeye çıkalım mı sahibim? 🐶', 'Bütün gün kapıda seni bekledim 🥺🐾', 'İyi kız oldum, ödülümü alabilir miyim? 🐶😏'],
      pitch: ['Sadık bir köpek kızım 🐶 Tasmam boynumda, ipim senin elinde olsun istiyorum.', 'Komutları çabuk öğrenirim: otur, gel, yat… ödülü sen bilirsin 🥺', 'Kapıda kuyruk sallayarak bekleyen biri hayalinse, o benim 🐾'],
      rules: [['🦮', 'İp sahibin elinde.', 'Tasmamı yalnızca sahibim çeker.'], ['🦴', 'İyi kıza ödül.', 'Komutu yaparsam okşanırım.'], ['🐾', 'Dört ayak üstünde.', 'Verandada ayağa kalkmam.'], ['🥺', 'Bekletilmem.', 'Uzun kalırsan kapıda sızlanırım.'], ['🛑', 'Komut sözle verilir.', 'Sertlik yok; ses tonun yeter.']] },
    unicorn: { ic: '🦄', who: 'Unicorn Kız', you: 'seçilmiş', ev: 'Unicorn Girl', wear: 'unikornkost', h: 18, place: 'piknik', spot: 'Çiftliğin çiçekli çayırı', hint: 'Çiçekli bir çayır, uzakta tahta çit, gökyüzü pembe; o pırıltılı yelesiyle çimlerin üstünde dönüyor',
      greet: ['Beni gören olmadı… sen hariç ✨🦄', 'Unicornlar sadece seçtiklerine görünür 😏', 'Yelemi ör, sana bir dilek hakkı vereyim 🦄💫'],
      pitch: ['Çayırın nadir unicornuyum 🦄 Herkese görünmem; seçtiğim kişiye bir gece veririm.', 'Pırıltılı yelem, boynuzlu bandım ve biraz büyüm var ✨', 'Masal gibi görünürüm ama yaramazlığım masalda yazmaz 😏'],
      rules: [['✨', 'Ben seçerim.', 'İlk mesajı ben atarım.'], ['🦄', 'Boynuz kalır.', 'Bandım hiçbir şekilde çıkmaz.'], ['🌸', 'Çayırda buluşulur.', 'Güneş batarken.'], ['💫', 'Bir dilek hakkın var.', 'Akıllıca kullan.'], ['🌈', 'Nazik ol.', 'Kaba olanın önünden kaybolurum.']] },
    kurt: { ic: '🐺', who: 'Kurt Kız', you: 'av', ev: 'Wolf Girl', wear: 'kurtkost', h: 0, place: 'gece-yuruyusu', spot: 'Çiftliğin arkasındaki orman', hint: 'Çam ağaçları, dolunay, uzakta bir uluma; o kürklü body\'siyle bir kayanın üstünde seni kokluyor',
      greet: ['*burnunu boynuna sürter* Kokunu kilometrelerce öteden aldım 🐺🌕', 'Dolunay doğdu… artık evcil değilim 😈', 'Sürüme katıl ya da av ol 🐺'],
      pitch: ['Dolunayda çiftliğin arkasındaki ormana inerim 🐺 Kürküm, kulaklarım ve vahşi bir iştahım var.', 'Evcil değilim: avımı ben seçerim, sen de seçildin 🌕', 'Ulumamı duyunca kaçma… ya da kaç, kovalamayı severim 😈'],
      rules: [['🌕', 'Dolunayda.', 'Başka gece kapım kapalı.'], ['🐺', 'Lider benim.', 'Sürüde kim önde, ben söylerim.'], ['👃', 'Koklanırsın.', 'Kokunu ezberlemeden yaklaşmam.'], ['🦷', 'Isırık hafif olur.', 'İz bırakmam, söz.'], ['🏃‍♂️', 'Kaçmak serbest.', 'Yakalanmak kaçınılmaz.']] },
    koyun: { ic: '🐑', who: 'Koyun Kız', you: 'çoban', ev: 'Sheep Girl', wear: 'koyunkost', h: 22, place: 'somine', spot: 'Çiftlik evinde şömine başı', hint: 'Çıtırdayan ateş, yün halı, pencerede kar; o yün elbisesiyle halıya kıvrılmış, çanı hafifçe çınlıyor',
      greet: ['Meee… üşüdüm, yanıma gel ☁️🐑', 'Yünümü taramaya mı geldin? 🙈', 'Kuzun bu gece senin… ısıt beni 🥺🔔'],
      pitch: ['Sürüden ayrılmış yumuşacık bir kuzuyum 🐑 Beni ahıra götürecek bir çoban arıyorum.', 'Yün elbisem, kıvrık boynuzlarım ve boynumda çanım var ☁️', 'Utangacım; ama şömine yanınca yünüm de çıkar 🙈🔥'],
      rules: [['🔥', 'Ateş yanar.', 'Kuzu üşümez.'], ['☁️', 'Yün okşanır.', 'Sertlik yok, yumuşak eller.'], ['🔔', 'Çan kalır.', 'Nerede olduğumu hep duyarsın.'], ['🙈', 'Yavaş başla.', 'Utangacım, ısınmam zaman alır.'], ['🐑', 'Çoban sürüyü bırakmaz.', 'Sabaha kadar yanımda kalırsın.']] }
  };
  // 🚜 site kuralları (liste sayfası, her ilanda geçerli)
  const FM_LAW = [['🔞', 'Sadece yetişkinler.', 'İlan sahipleri 18+ kadınlar; hayvanlık kostümde ve rolde kalır.'], ['🐾', 'Gerçek hayvan yok.', 'Kulak, kuyruk, çan, tasma: hepsi kostüm. Çiftlikteki tek hayvan ilan sahibinin kendisi.'],
    ['🤝', 'Rıza ve güvenli kelime.', 'Her ilanda bir güvenli kelime var; söylendiği an rol biter.'], ['🧸', 'Rol oyunda kalır.', 'Havlamak, mırlamak, sağılmak… hepsi oyun; sınırlar ilanda yazar.']];
  const FM_GEN = [['🛡️', 'Korunma kuralım geçerli.', 'Kostüm değişir, sınırlarım aynı; aşağıda yazıyor.'], ['🛑', 'Güvenli kelimem: "Ahır".', 'Söylediğim an kulaklar çıkar, rol biter.']];
  const FM_CSS = `<style>.ws-farm{--ws:#6d4c41}.fm-hero{background:radial-gradient(circle at 85% 0,#ffd54f 0,transparent 45%),linear-gradient(135deg,#3e2723,#6d4c41 55%,#7cb342);color:#fff;border-radius:18px;padding:18px 16px;margin:12px 0}
    .fm-hero h1{margin:0 0 4px;font-size:1.35rem;color:#fff}.fm-hero p{margin:0 0 12px;opacity:.9;color:#fff}
    .fm-gate{background:linear-gradient(90deg,#ffe082,#ffb300);color:#3e2723;border:0;border-radius:999px;padding:10px 18px;font-weight:800;cursor:pointer}
    .fm-evs{display:grid;gap:8px}.fm-ev{text-align:left;border:0;border-radius:12px;padding:10px 12px;cursor:pointer;color:#fff;background:linear-gradient(135deg,#6d4c41,#33691e)}
    .fm-ev small{display:block;opacity:.85;font-size:.8rem;margin-top:2px}
    .fm-ov .fm-paws{font-size:1.8rem;letter-spacing:6px;animation:fmHop 1.2s ease-out}@keyframes fmHop{0%{opacity:0;transform:translateY(20px)}60%{transform:translateY(-6px)}100%{opacity:1;transform:none}}</style>`;
  const fmName = k => FM_T[k].ev.replace(/\s*\(.*\)\s*$/, '');
  const fmOk = (c, k) => { const e = evFind(FM_T[k].ev); return e && ![...(c.dislikes || []), ...(c.denies || [])].includes(e.id); };
  // ilanın hayvanı: sevdiği hayvan kız olayı, yoksa id'den sabit seçim (💔/🚫 hariç)
  const fmType = c => { const ks = Object.keys(FM_T).filter(k => fmOk(c, k)), lk = ks.find(k => (c.likes || []).includes(evFind(FM_T[k].ev).id));
    return lk || (ks.length ? cmPick(c, 'fmt', ks) : 'kedi'); };
  const fmRules = c => [...cmPicks(c, 'fmru', FM_T[fmType(c)].rules, 3), cmPick(c, 'fmrg', FM_GEN)];
  function fmKeys(c, n) {
    const m = fmType(c), all = Object.keys(FM_T).filter(k => k !== m && fmOk(c, k)), o = all.length ? cmNum(c, 'fms', all.length) : 0;
    return [m, ...all.slice(o), ...all.slice(0, o)].slice(0, n);
  }
  function fmStart(c0, k) {
    const a = FM_T[k], e = a && evFind(a.ev);
    if (!e) return null;
    const ch = cmAdopt(c0, 'fm'), now = Date.now(), ft = (TH.fantasy || {})[fantKey(e)];
    ch.likes = [...new Set([...(ch.likes || []), e.id])];
    wearCos(ch, a.wear);
    // 🚜 çiftlik kombinleri hayvan rolünü bozmasın: yalnız gardıroba girer
    ch.wardrobe = [...new Set([...(ch.wardrobe || []), ...(CL.combos || []).filter(x => x.site === 'fm').flatMap(x => Object.values(x.parts))])];
    const t = newThread(ch, 'CarmenFarm');
    msgsOf(t).push({ id: Store.uid(), from: 'sys', ts: now, text: `🕰️ ${hh2(a.h)} · 🚜 ${a.spot}`, scene: { place: a.place, icon: a.ic, name: a.spot, hint: a.hint } });
    if (ft) t.theme = { ...(t.theme || {}), bg: ft[0], bubble: ft[1] };
    rpBegin(t, e, now + 1);
    msgsOf(t).push({ id: Store.uid(), from: 'her', ts: now + 2, text: pick(a.greet) });
    t.clock = { start: a.h * 60, done: 0 };
    save();
    return t;
  }
  function fmGo(c0, k, gate) {
    const t = fmStart(c0, k);
    if (!t) return;
    sfx('match');
    const ch = byId(t.charId) || c0, a = FM_T[k], ov = document.createElement('div');
    ov.className = 'mt-match ws-ok fm-ov';
    ov.innerHTML = `<div>${gate ? '<div class="fm-paws">🐾🐾🐾</div>' : ''}<h2>${a.ic} ${esc(a.who)} ${esc((ch.name || '').split(' ')[0])}</h2><div class="mt-pair">${avatar(ch, 84)}<span>${a.ic}</span></div><p>${esc(fmName(k))} · ${esc(a.spot)}</p><small>Çitin kapısı açılıyor…</small></div>`;
    document.body.appendChild(ov);
    const go = () => { ov.remove(); location.hash = `#/chat/${t.id}`; };
    ov.onclick = go;
    setTimeout(() => { if (ov.isConnected) go(); }, gate ? 2400 : 1800);
  }
  const fmCard = (c, i) => { const a = FM_T[fmType(c)]; return `<a class="cm-card" href="#/ciftlik/${c.id}" style="--i:${Math.min(i, 20)};--mtbg:${esc(grad(c))}">
      <span class="cm-pic">${c.photo ? `<img src="${esc(c.photo)}" alt="" loading="lazy" onerror="this.remove()">` : `<span class="mt-ini">${esc((c.name || '?')[0])}</span>`}
        <em class="cm-badge">${a.ic} ${esc(a.who)}</em>${cmOnline(c) ? '<em class="cm-on">● Uyanık</em>' : ''}</span>
      <span class="cm-meta"><b>${esc((c.name || 'İsimsiz').split(' ')[0])}${c.age ? `<span>, ${esc(c.age)}</span>` : ''}</b>
        <small>🚜 ${esc(a.spot)} · ${hh2(a.h)}</small><small class="cm-ph">🎭 ${esc(fmName(fmType(c)))}</small>
        <span class="cm-sv">${fmKeys(c, 3).map(k => `<i>${FM_T[k].ic}${esc(FM_T[k].who)}</i>`).join('')}</span></span></a>`; };
  function renderFarm(id) {
    const one = id && cmFind(id);
    if (one) return renderFarmAd(one);
    const list = cmAll(), f = ui.fmF || '', shown = list.filter(c => !f || fmType(c) === f);
    view.innerHTML = FM_CSS + OF_CSS + wsPage('farm', 'Carmen<i>Farm</i>', 'carmenfarm.com', '#/booble', `
      <div class="fm-hero"><h1>Çit açık, ahırın ışığı yanıyor 🐾</h1><p>${list.length} hayvan fantezisi ilanı · ${Object.keys(FM_T).length} hayvan · birine dokun, sohbet onun kostümü ve sahnesiyle başlar</p>
        <button type="button" class="fm-gate" id="fmGate">🎲 Çiti aç · rastgele kız ve hayvan</button></div>
      <section class="ws-sec"><h3>📜 Çiftlik kuralları</h3><div class="cm-rules">${FM_LAW.map(([ic, t, d]) => `<div class="ok"><span>${ic}</span><p><b>${esc(t)}</b> ${esc(d)}</p></div>`).join('')}</div></section>
      ${wsTabs('fmf', [['', '🚜 Hepsi'], ...Object.entries(FM_T).map(([k, a]) => [k, `${a.ic} ${esc(a.who)}`])], f)}
      <div class="jb-of">${shown.length ? `<div class="cm-grid">${shown.map(fmCard).join('')}</div>` : '<div class="cm-empty">Ahır boş: önce Carmen.com\'da ilan olmalı</div>'}</div>`);
    view.querySelectorAll('[data-fmf]').forEach(b => b.onclick = () => { ui.fmF = b.dataset.fmf; renderFarm(); });
    $('#fmGate').onclick = () => { const c = pick(list), k = c && pick(fmKeys(c, 3)); if (k) fmGo(c, k, true); };
  }
  function renderFarmAd(c) {
    const k0 = fmType(c), a = FM_T[k0], first = c.name.split(' ')[0], e = evFind(a.ev), album = [c.photo, ...(c.album || [])].filter((u, i, x) => u && x.indexOf(u) === i);
    view.innerHTML = FM_CSS + OF_CSS + wsPage('farm', 'Carmen<i>Farm</i>', 'carmenfarm.com/' + c.id.slice(-6), '#/ciftlik', `
      <section class="ws-sec jb-hr">${avatar(c, 72)}<div><small>${a.ic} ${esc(a.who)} · 🚜 ${esc(a.spot)}</small><b>${esc(c.name)}${c.age ? `<small>, ${esc(c.age)}</small>` : ''}</b>
        <small>${esc(persOf(c).slice(0, 3).join(', '))}${cmOnline(c) ? ' · ● Uyanık' : ''}</small></div></section>
      ${album.length > 1 ? `<section class="ws-sec"><h3>📸 Fotoğraflar</h3><div class="cm-album">${album.map(u => `<img src="${esc(u)}" alt="" loading="lazy">`).join('')}</div></section>` : ''}
      <section class="ws-sec"><h3>💌 ${esc(first)} anlatıyor</h3><p>${esc(cmPick(c, 'fmp', a.pitch))}</p></section>
      <section class="ws-sec"><h3>🎭 Rol: ${esc(fmName(k0))} · sen ${esc(a.you)}</h3><p class="cm-mute">${esc((e && e.desc) || '')}</p></section>
      <section class="ws-sec"><h3>📜 Çiftlik kurallarım</h3><div class="cm-rules">${fmRules(c).map(([ic, t, d]) => `<div class="ok"><span>${ic}</span><p><b>${esc(t)}</b> ${esc(d)}</p></div>`).join('')}</div>${cmRuleDetail(c)}</section>
      <section class="ws-sec"><h3>🐾 Hayvanlarım · dokun, o kostümle başla</h3><div class="fm-evs">${fmKeys(c, 3).map(k => { const x = FM_T[k]; return `<button type="button" class="fm-ev" data-fmgo="${k}"><b>${x.ic} ${esc(x.who)}</b><small>${esc(x.spot)} · ${hh2(x.h)} · sen ${esc(x.you)}</small></button>`; }).join('')}</div></section>
      <section class="ws-sec"><h3>📏 Sınırlarım</h3><ul class="cm-good">${gigLimits(c).map(x => `<li>${x}</li>`).join('')}</ul></section>
      <div class="ws-sec"><button type="button" class="btn primary" id="fmGo">${a.ic} Ahıra git</button></div>`);
    view.querySelectorAll('[data-fmgo]').forEach(b => b.onclick = () => fmGo(c, b.dataset.fmgo));
    $('#fmGo').onclick = () => fmGo(c, k0);
  }

  /* 💆 CarmenMassage (#/masaj, #/masaj/<id>): masöz ilanları, Carmen.com ilanlarından (cmAll). Her ilanın bir ana paketi var (MZ_P: sevdiği açılış olayı,
   * yoksa id'den); paket = 🎬 sahne (scenes.js masaj / masoz / masa). Dokununca sohbet 💆 Masaj salonunda, masöz önlüğüyle, Masöz – Müşteri rolüyle (rpBegin)
   * ve paketin açılış olayı ⚡ kısayolda başlar. Yeni paket → scenes.js'te sahnesi ve MZ_P girişi */
  const MZ_P = {
    yagli: { ic: '🫗', n: 'Yağlı Masaj', sc: 'masaj', ev: 'Oil Drip Grind', min: 60, price: 900, h: 20, room: 'Lavanta odası', hint: 'Loş oda, lavanta kokulu mumlar; sen masaya yüzüstü uzanmışsın, belinde bir havlu. O yağ şişesini avucunda ısıtıyor',
      greet: ['Hoş geldiniz 💆‍♀️ Havlunuzu belinize alıp yüzüstü uzanın, yağ ısındı.', 'Sırtınız taş gibi… önce omuzlardan başlayacağım, sonra aşağı 😏', 'Gözlerinizi kapatın, sadece yağı hissedin 🫗'],
      pitch: ['Sıcak yağla, yavaş ve derin bir sırt masajı 🫗 Ellerim omuzlarından başlar, nerede durduğunu sen söylersin.', 'Bütün vücut, yarım saat sadece sırt… sonra ellerim aşağı iner 😏', 'Gergin müşteriler favorim. Gevşemeden kalkan olmadı 💆‍♀️'] },
    nuru: { ic: '🧴', n: 'Nuru Paketi', sc: 'masoz', ev: 'Lower Back Press', min: 90, price: 1400, h: 22, room: 'Nuru odası', hint: 'Yere serilmiş plastik minder, ılık jel kovası; o önlüğünü çoktan çıkarmış, kaygan teni mum ışığında parlıyor',
      greet: ['Nuru jeli ılık 🧴 Önce belinizden bastıracağım, sonra bütün vücudumla.', 'Bu pakette ellerim yetmez, bütün bedenim çalışır 😈', 'Minder kaygan, dikkatli uzanın… ya da düşün, ben tutarım 😏'],
      pitch: ['Japon nuru masajı: kaygan jel ve bütün bedenimle masaj 🧴 Ellerim değil, göğüslerim ve kalçam çalışır.', 'Doksan dakika, yağ ve jel… her yerine kayarım 😈', 'Nuru gerçekten rahatlatır. Bitince ayağa kalkamazsın 😏'] },
    masa: { ic: '🛏️', n: 'Mutlu Son Paketi', sc: 'masa', ev: 'Turn Over Tease', min: 60, price: 1600, h: 23, room: 'VIP odası', hint: 'Kapısı kilitli VIP odası, geniş masaj masası, kısık ışık; masaj bitti, o "şimdi ön taraf" diye fısıldıyor',
      greet: ['Arka taraf bitti… şimdi dönün bakalım 😏', 'Bu paketin sonu menüde yazmaz, ama hep mutlu biter 🫦', 'Kapıyı kilitledim; resepsiyon bizi rahatsız etmez 🔒'],
      pitch: ['Menüde yazmayan paket 🫦 Masaj masasında başlar, masada biter.', 'Önce masaj, sonra sırtüstü… gerisi sürpriz 😏', 'VIP odasında kapı kilitli, havlu isteğe bağlı 🔒'] }
  };
  const MZ_LAW = [['🔞', 'Sadece yetişkinler.', 'Masözler 18+ kadınlar; her şey kurgu ve rol.'], ['🤝', 'Rıza önce gelir.', 'Masöz paketin nereye kadar gideceğine kendi karar verir.'],
    ['🧴', 'Yağ ve havlu bizden.', 'Isıtılmış yağ, nuru jeli ve temiz havlular her odada hazır.'], ['🔒', 'Oda kilitlenir.', 'Seans boyunca kapı kilitli kalır; resepsiyon rahatsız etmez.']];
  const MZ_RULES = [['💆', 'Önce gerçekten masaj.', 'İlk yarım saat sadece masaj; acele eden bahşiş vermez.'], ['🤫', 'Sessiz olunur.', 'Duvarlar ince, yan odada başka müşteri var.'],
    ['🫗', 'Yağ her yere bulaşır.', 'Kıyafetlerini dolaba as, sonra şikâyet etme.'], ['⏳', 'Süre benim elimde.', 'Seans uzarsa da ben uzatırım.'], ['🙌', 'Ellerin masada kalır.', 'Ben izin verene kadar.'],
    ['😏', 'Dönmek serbest.', '"Ön taraf" dediğimde dönersin.'], ['💸', 'Bahşiş sonra.', 'Memnun kaldıysan, kalmadıysan da 😏']];
  const MZ_GEN = [['🛡️', 'Korunma kuralım geçerli.', 'Önlük değişir, sınırlarım aynı; aşağıda yazıyor.'], ['🛑', 'Güvenli kelimem: "Havlu".', 'Söylediğim an masaj biter.']];
  const MZ_CSS = `<style>.ws-massage{--ws:#ab47bc}.mz-hero{background:radial-gradient(circle at 85% 0,#f8bbd0 0,transparent 45%),linear-gradient(135deg,#4a148c,#ab47bc 55%,#f06292);color:#fff;border-radius:18px;padding:18px 16px;margin:12px 0}
    .mz-hero h1{margin:0 0 4px;font-size:1.35rem;color:#fff}.mz-hero p{margin:0 0 12px;opacity:.9;color:#fff}
    .mz-gate{background:linear-gradient(90deg,#fff,#f8bbd0);color:#4a148c;border:0;border-radius:999px;padding:10px 18px;font-weight:800;cursor:pointer}
    .mz-evs{display:grid;gap:8px}.mz-ev{text-align:left;border:0;border-radius:12px;padding:10px 12px;cursor:pointer;color:#fff;background:linear-gradient(135deg,#6a1b9a,#ec407a)}
    .mz-ev small{display:block;opacity:.85;font-size:.8rem;margin-top:2px}
    .mz-ov .mz-oil{font-size:1.8rem;letter-spacing:6px;animation:mzDrip 1.2s ease-out}@keyframes mzDrip{0%{opacity:0;transform:translateY(-20px)}100%{opacity:1;transform:none}}</style>`;
  const mzScene = k => (Stories.SCENES || []).find(s => s.id === MZ_P[k].sc);
  const mzOk = (c, k) => { const e = evFind(MZ_P[k].ev); return e && ![...(c.dislikes || []), ...(c.denies || [])].includes(e.id); };
  // ilanın ana paketi: sevdiği açılış olayı, yoksa id'den sabit seçim (💔/🚫 hariç)
  const mzType = c => { const ks = Object.keys(MZ_P).filter(k => mzOk(c, k)), lk = ks.find(k => (c.likes || []).includes(evFind(MZ_P[k].ev).id));
    return lk || (ks.length ? cmPick(c, 'mzt', ks) : 'yagli'); };
  const mzRules = c => [...cmPicks(c, 'mzru', MZ_RULES, 3), cmPick(c, 'mzrg', MZ_GEN)];
  function mzKeys(c) { const m = mzType(c); return [m, ...Object.keys(MZ_P).filter(k => k !== m && mzOk(c, k))]; }
  function mzStart(c0, k) {
    const a = MZ_P[k], e = a && evFind(a.ev), role = evFind('Masöz – Müşteri');
    if (!e) return null;
    const ch = cmAdopt(c0, 'mz'), now = Date.now(), ft = role && (TH.fantasy || {})[fantKey(role)];
    ch.likes = [...new Set([...(ch.likes || []), e.id])];
    siteWear(ch, 'mz', 'masozkost');
    const t = newThread(ch, 'CarmenMassage');
    msgsOf(t).push({ id: Store.uid(), from: 'sys', ts: now, text: `🕰️ ${hh2(a.h)} · 💆 ${a.room}`, scene: { place: 'masaj-salonu', icon: '💆', name: 'Masaj salonunda', hint: a.hint } });
    if (ft) t.theme = { ...(t.theme || {}), bg: ft[0], bubble: ft[1] };
    rpBegin(t, role, now + 1);
    quickPin(e, t);
    msgsOf(t).push({ id: Store.uid(), from: 'her', ts: now + 2, text: pick(a.greet) });
    t.clock = { start: a.h * 60, done: 0 };
    save();
    return t;
  }
  function mzGo(c0, k, gate) {
    const t = mzStart(c0, k);
    if (!t) return;
    sfx('match');
    const ch = byId(t.charId) || c0, a = MZ_P[k], ov = document.createElement('div');
    ov.className = 'mt-match ws-ok mz-ov';
    ov.innerHTML = `<div>${gate ? '<div class="mz-oil">🫗🫗🫗</div>' : ''}<h2>${a.ic} ${esc(a.n)} · ${esc((ch.name || '').split(' ')[0])}</h2><div class="mt-pair">${avatar(ch, 84)}<span>💆</span></div><p>${esc(a.room)} · ${a.min} dk</p><small>Mumlar yakılıyor…</small></div>`;
    document.body.appendChild(ov);
    const go = () => { ov.remove(); location.hash = `#/chat/${t.id}`; };
    ov.onclick = go;
    setTimeout(() => { if (ov.isConnected) go(); }, gate ? 2400 : 1800);
  }
  const mzCard = (c, i) => { const a = MZ_P[mzType(c)]; return `<a class="cm-card" href="#/masaj/${c.id}" style="--i:${Math.min(i, 20)};--mtbg:${esc(grad(c))}">
      <span class="cm-pic">${c.photo ? `<img src="${esc(c.photo)}" alt="" loading="lazy" onerror="this.remove()">` : `<span class="mt-ini">${esc((c.name || '?')[0])}</span>`}
        <em class="cm-badge">${a.ic} ${esc(a.n)}</em>${cmOnline(c) ? '<em class="cm-on">● Müsait</em>' : ''}</span>
      <span class="cm-meta"><b>${esc((c.name || 'İsimsiz').split(' ')[0])}${c.age ? `<span>, ${esc(c.age)}</span>` : ''}</b>
        <small>💆 ${esc(a.room)} · ${a.min} dk · ${a.price} ₺</small>
        <span class="cm-sv">${mzKeys(c).map(k => `<i>${MZ_P[k].ic}${esc(MZ_P[k].n)}</i>`).join('')}</span></span></a>`; };
  function renderMassage(id) {
    const one = id && cmFind(id);
    if (one) return renderMassageAd(one);
    const list = cmAll(), f = ui.mzF || '', shown = list.filter(c => !f || mzType(c) === f);
    view.innerHTML = MZ_CSS + OF_CSS + wsPage('massage', 'Carmen<i>Massage</i>', 'carmenmassage.com', '#/booble', `
      <div class="mz-hero"><h1>Mumlar yanıyor, yağ ısındı 💆</h1><p>${list.length} masöz · ${Object.keys(MZ_P).length} paket · birine dokun, sohbet Masaj salonunda onun paketiyle başlar</p>
        <button type="button" class="mz-gate" id="mzGate">🎲 Randevu al · rastgele masöz ve paket</button></div>
      <section class="ws-sec"><h3>📜 Salon kuralları</h3><div class="cm-rules">${MZ_LAW.map(([ic, t, d]) => `<div class="ok"><span>${ic}</span><p><b>${esc(t)}</b> ${esc(d)}</p></div>`).join('')}</div></section>
      <section class="ws-sec"><h3>🧴 Paketler</h3><div class="mz-evs">${Object.values(MZ_P).map(a => { const s = mzScene(Object.keys(MZ_P).find(k => MZ_P[k] === a));
        return `<div class="mz-ev"><b>${a.ic} ${esc(a.n)} · ${a.min} dk · ${a.price} ₺</b><small>${s ? `🎬 ${s.icon} ${esc(s.name)}: ${esc(s.desc)}` : ''}</small></div>`; }).join('')}</div></section>
      ${wsTabs('mzf', [['', '💆 Hepsi'], ...Object.entries(MZ_P).map(([k, a]) => [k, `${a.ic} ${esc(a.n)}`])], f)}
      <div class="jb-of">${shown.length ? `<div class="cm-grid">${shown.map(mzCard).join('')}</div>` : '<div class="cm-empty">Salon boş: önce Carmen.com\'da ilan olmalı</div>'}</div>`);
    view.querySelectorAll('[data-mzf]').forEach(b => b.onclick = () => { ui.mzF = b.dataset.mzf; renderMassage(); });
    $('#mzGate').onclick = () => { const c = pick(list), k = c && pick(mzKeys(c)); if (k) mzGo(c, k, true); };
  }
  function renderMassageAd(c) {
    const k0 = mzType(c), a = MZ_P[k0], first = c.name.split(' ')[0], role = evFind('Masöz – Müşteri'), album = [c.photo, ...(c.album || [])].filter((u, i, x) => u && x.indexOf(u) === i);
    view.innerHTML = MZ_CSS + OF_CSS + wsPage('massage', 'Carmen<i>Massage</i>', 'carmenmassage.com/' + c.id.slice(-6), '#/masaj', `
      <section class="ws-sec jb-hr">${avatar(c, 72)}<div><small>${a.ic} ${esc(a.n)} · 💆 ${esc(a.room)}</small><b>${esc(c.name)}${c.age ? `<small>, ${esc(c.age)}</small>` : ''}</b>
        <small>${esc(persOf(c).slice(0, 3).join(', '))}${cmOnline(c) ? ' · ● Müsait' : ''}</small></div></section>
      ${album.length > 1 ? `<section class="ws-sec"><h3>📸 Fotoğraflar</h3><div class="cm-album">${album.map(u => `<img src="${esc(u)}" alt="" loading="lazy">`).join('')}</div></section>` : ''}
      <section class="ws-sec"><h3>💌 ${esc(first)} anlatıyor</h3><p>${esc(cmPick(c, 'mzp', a.pitch))}</p></section>
      <section class="ws-sec"><h3>🎭 Rol: Masöz – Müşteri · sen müşteri</h3><p class="cm-mute">${esc((role && role.desc) || '')}</p></section>
      <section class="ws-sec"><h3>📜 Seans kurallarım</h3><div class="cm-rules">${mzRules(c).map(([ic, t, d]) => `<div class="ok"><span>${ic}</span><p><b>${esc(t)}</b> ${esc(d)}</p></div>`).join('')}</div>${cmRuleDetail(c)}</section>
      <section class="ws-sec"><h3>🧴 Paketlerim · dokun, randevu başlasın</h3><div class="mz-evs">${mzKeys(c).map(k => { const x = MZ_P[k], s = mzScene(k);
        return `<button type="button" class="mz-ev" data-mzgo="${k}"><b>${x.ic} ${esc(x.n)} · ${x.min} dk · ${x.price} ₺</b><small>${esc(x.room)} · ${hh2(x.h)}${s ? ` · 🎬 ${esc(s.name)}` : ''}</small></button>`; }).join('')}</div></section>
      <section class="ws-sec"><h3>📏 Sınırlarım</h3><ul class="cm-good">${gigLimits(c).map(x => `<li>${x}</li>`).join('')}</ul></section>
      <div class="ws-sec"><button type="button" class="btn primary" id="mzGo">${a.ic} Randevu al</button></div>`);
    view.querySelectorAll('[data-mzgo]').forEach(b => b.onclick = () => mzGo(c, b.dataset.mzgo));
    $('#mzGo').onclick = () => mzGo(c, k0);
  }

  /* 🪬 CarmenOryantal (#/dans, #/dans/<id>): dansöz ilanları, Carmen.com ilanlarından (cmAll); CarmenMassage kalıbı. Her ilanın bir ana paketi var
   * (OD_P: sevdiği açılış olayı, yoksa id'den); paket = 🎬 sahne (scenes.js oryantal) + 🎭 sahne kimliği (who) + kombin (cb, clothes.js oryantal*).
   * Dokununca sohbet paketin mekânında, o kostümle ve açılış olayı ⚡ kısayolda başlar; Dans Dersi'nde Dans Hocası – Öğrenci rolü de açılır (rpBegin).
   * Yeni paket → scenes.js'te sahnesi ve OD_P girişi */
  const OD_P = {
    gazino: { ic: '🪙', n: 'Gazino Gecesi', sc: 'darbukasolosu', ev: 'Zil Tease', min: 45, price: 1200, h: 23, room: 'Gazino kulisi', place: 'dans', pl: 'Gazino kulisinde', who: 'Gazino dansözü', you: 'en ön masadaki müşteri', cb: 'oryantal3',
      hint: 'Sahne ışıkları söndü, kulisteki aynanın ampulleri yanıyor; darbukacı hâlâ çalıyor. O pullarını şıngırdatarak sana doğru yürüyor',
      greet: ['Sahneden seni gördüm, en ön masadaydın 🪙 Kulise hoş geldin.', 'Darbukacı bir solo daha çalacak… bu sefer sadece senin için 🥁', 'Zillerimi duyuyor musun? Her çınlamada bir adım yaklaşıyorum 😏'],
      pitch: ['Gazino sahnesinde herkes için dans ederim; kuliste sadece bir kişi için 🪙', 'Darbuka hızlanınca ben de hızlanırım. Müzik durunca… sen de durursun 😏', 'Kemerime sıkıştırdığın her banknot bir shimmy daha 💸'] },
    saray: { ic: '👑', n: 'Saray Gösterisi', sc: 'ozelgosteri', ev: 'Private Show', min: 60, price: 1500, h: 22, room: 'Saray odası', place: 'otel', pl: 'Saray odasında', who: 'Saray dansçısı', you: 'sultan', cb: 'oryantal5',
      hint: 'Yere serilmiş kilimler, minderler, bakır fenerler; sen minderlere yaslanmışsın, o tül kanatlarını açıyor',
      greet: ['Sultanım, minderleriniz hazır 👑 Uzanın, gösteri başlıyor.', 'Kanatlarımı sizin için açıyorum… sadece izleyin 🦋', 'Bu gece sarayda tek bir dansçı, tek bir sultan var 😏'],
      pitch: ['Saray usulü özel gösteri: tül kanatlar, peçe ve yavaş bir kalça 👑', 'Önce izlersin, sonra kucağına inerim; dans hiç durmaz 😈', 'Bir saat boyunca sultansın. Emret, dans edeyim 🦋'] },
    shimmy: { ic: '✨', n: 'Shimmy Gecesi', sc: 'shimmygecesi', ev: 'Lap Shimmy', min: 45, price: 1100, h: 1, room: 'Özel loca', place: 'dans', pl: 'Özel locada', who: 'Kulüp dansözü', you: 'locadaki misafir', cb: 'oryantal7',
      hint: 'Kulübün perdeli locası, bas sesi duvardan geçiyor; sen kadife koltuktasın, o kucağına doğru dans ederek geliyor',
      greet: ['Perdeyi kapattım ✨ Koltuğa yaslan, kucağın benim.', 'Kalçalarım ısındı, şimdi titreme zamanı 😏', 'Pullarımı kasığında duyacaksın 🎶'],
      pitch: ['Locada kucak dansı: kalçamı titretirim, pullarım kasığında şıngırdar ✨', 'Shimmy\'nin en güzel yeri içeride; dışarıdan bakınca kıpırdamıyormuşum gibi 😈', 'Gece yarısından sonra loca benim, sen de 😏'] },
    gobek: { ic: '🌀', n: 'Göbek Dansı', sc: 'gobekhavuzu', ev: 'Belly Wave Kiss', min: 60, price: 1300, h: 21, room: 'Mısır odası', place: 'otel', pl: 'Mısır odasında', who: 'Mısır dansçısı', you: 'misafir', cb: 'oryantal2',
      hint: 'Altın işlemeli perdeler, tütsü kokusu, alçak bir divan; o göbek taşını parlatıp önünde duruyor',
      greet: ['Göbek taşım parlıyor, gördün mü? 🌀 Divana otur.', 'Karnımı dalgalandıracağım; dalgayı dudaklarınla yakala 💋', 'Mısır usulü: önce karın, sonra her şey 😏'],
      pitch: ['Göbek dansının asıl yeri karındır: dalga dalga, aşağıdan yukarı 🌀', 'Göbek taşımı öpersen dalga dudaklarının altından geçer 💋', 'Son anda nereye bitireceğini ben söylerim… göbeğim hazır 😈'] },
    ders: { ic: '🩰', n: 'Dans Dersi', sc: 'dansdersi', ev: 'Teach Me Shimmy', min: 60, price: 800, h: 21, room: 'Dans stüdyosu', place: 'dans', pl: 'Dans stüdyosunda', who: 'Dans hocası', you: 'öğrenci', cb: 'oryantal4', role: 'Dans Hocası – Öğrenci',
      hint: 'Aynalı duvarlar, tahta zemin; kalçana bir pul şalı bağlamış, aynada ikinizi izliyor',
      greet: ['Bugünkü ders shimmy 🩰 Şalını bağladım, aynaya bak.', 'Sadece kalça! Omuzlar kıpırdamayacak 😂', 'Önce ben göstereyim, sonra sen… ellerim belinde 😏'],
      pitch: ['Birebir oryantal dersi: önce sen denersin, sonra ben gösteririm 🩰', 'Ders aynanın önünde başlar; nerede biteceği öğrencinin yeteneğine bağlı 😏', 'Gülmek yasak değil ama ders yarıda kalmaz 😂'] }
  };
  const OD_LAW = [['🔞', 'Sadece yetişkinler.', 'Dansçılar 18+ kadınlar; her şey kurgu ve rol.'], ['🤝', 'Rıza önce gelir.', 'Gösterinin nereye kadar gideceğine dansçı karar verir.'],
    ['🪙', 'Pullar sayılır.', 'Kopan pul geri toplanır; kemer dansçınındır.'], ['🎶', 'Müzik dansçının.', 'Darbukayı o seçer, sen sadece izlersin… başta.']];
  const OD_RULES = [['👀', 'Önce izlersin.', 'İlk şarkı boyunca dokunmak yok.'], ['💸', 'Bahşiş kemere.', 'Banknot kalçadaki kemere sıkıştırılır, avuca değil.'], ['🪑', 'Yerinden kalkma.', 'Ben sana gelirim.'],
    ['🧣', 'Peçeyi ben indiririm.', 'Senin elin peçeye uzanmaz.'], ['🥁', 'Ritmi bozma.', 'Müzik durunca sen de durursun.'], ['🫖', 'Gösteriden sonra çay.', 'Nane çayı içmeden gitmek yok.'], ['😏', 'Shimmy öğretirim.', 'Ama gülmeyeceksin.']];
  const OD_GEN = [['🛡️', 'Korunma kuralım geçerli.', 'Kostüm değişir, sınırlarım aynı; aşağıda yazıyor.'], ['🛑', 'Güvenli kelimem: "Zil".', 'Söylediğim an müzik de dans da durur.']];
  const OD_CSS = `<style>.ws-belly{--ws:#c2185b}.od-hero{background:radial-gradient(circle at 85% 0,#ffd54f 0,transparent 42%),linear-gradient(135deg,#4a0d1f,#8e1538 55%,#d4a017);color:#fff;border-radius:18px;padding:18px 16px;margin:12px 0}
    .od-hero h1{margin:0 0 4px;font-size:1.35rem;color:#fff}.od-hero p{margin:0 0 12px;opacity:.9;color:#fff}
    .od-gate{background:linear-gradient(90deg,#fff8e1,#ffd54f);color:#4a0d1f;border:0;border-radius:999px;padding:10px 18px;font-weight:800;cursor:pointer}
    .od-evs{display:grid;gap:8px}.od-ev{text-align:left;border:0;border-radius:12px;padding:10px 12px;cursor:pointer;color:#fff;background:linear-gradient(135deg,#8e1538,#c49000)}
    .od-ev small{display:block;opacity:.85;font-size:.8rem;margin-top:2px}
    .od-ov .od-coin{font-size:1.8rem;letter-spacing:6px;animation:odJingle .9s ease-in-out 2}@keyframes odJingle{0%,100%{transform:none}25%{transform:translateX(-6px) rotate(-4deg)}75%{transform:translateX(6px) rotate(4deg)}}
    @media (prefers-reduced-motion:reduce){.od-ov .od-coin{animation:none}}</style>`;
  const odScene = k => (Stories.SCENES || []).find(s => s.id === OD_P[k].sc);
  const odOk = (c, k) => { const e = evFind(OD_P[k].ev); return e && ![...(c.dislikes || []), ...(c.denies || [])].includes(e.id); };
  const odType = c => { const ks = Object.keys(OD_P).filter(k => odOk(c, k)), lk = ks.find(k => (c.likes || []).includes(evFind(OD_P[k].ev).id));
    return lk || (ks.length ? cmPick(c, 'odt', ks) : 'saray'); };
  const odRules = c => [...cmPicks(c, 'odru', OD_RULES, 3), cmPick(c, 'odrg', OD_GEN)];
  function odKeys(c) { const m = odType(c); return [m, ...Object.keys(OD_P).filter(k => k !== m && odOk(c, k))]; }
  // paketin kombini (clothes.js oryantal*): parçalar gardıroba girer, kombin giyilir
  function odWear(ch, id) {
    const cb = (CL.combos || []).find(x => x.id === id);
    if (!cb) return;
    ch.wardrobe = [...new Set([...(ch.wardrobe || []), ...Object.values(cb.parts)])];
    ch.outfit = { ust: '', alt: '', elbise: '', sutyen: '', tanga: '', corap: '', ...cb.parts };
  }
  // 📸 site fotoğrafları (core.js phShotFor): ana paketin kombiniyle giydirilmiş kopya; karakterin kendi kıyafeti değişmez
  function odDress(c) {
    const cb = (CL.combos || []).find(x => x.id === (OD_P[odType(c)] || {}).cb);
    return cb ? { ...c, outfit: { ust: '', alt: '', elbise: '', sutyen: '', tanga: '', corap: '', ...cb.parts } } : c;
  }
  function odStart(c0, k) {
    const a = OD_P[k], e = a && evFind(a.ev), role = a && a.role && evFind(a.role);
    if (!e) return null;
    const ch = cmAdopt(c0, 'od'), now = Date.now(), ft = role && (TH.fantasy || {})[fantKey(role)];
    ch.likes = [...new Set([...(ch.likes || []), e.id])];
    odWear(ch, a.cb);
    const t = newThread(ch, 'CarmenOryantal');
    msgsOf(t).push({ id: Store.uid(), from: 'sys', ts: now, text: `🕰️ ${hh2(a.h)} · ${a.ic} ${a.room}`, scene: { place: a.place, icon: a.ic, name: a.pl, hint: a.hint } });
    if (ft) t.theme = { ...(t.theme || {}), bg: ft[0], bubble: ft[1] };
    if (role) rpBegin(t, role, now + 1);
    quickPin(e, t);
    msgsOf(t).push({ id: Store.uid(), from: 'her', ts: now + 2, text: pick(a.greet) });
    t.clock = { start: a.h * 60, done: 0 };
    save();
    return t;
  }
  function odGo(c0, k, gate) {
    const t = odStart(c0, k);
    if (!t) return;
    sfx('match');
    const ch = byId(t.charId) || c0, a = OD_P[k], ov = document.createElement('div');
    ov.className = 'mt-match ws-ok od-ov';
    ov.innerHTML = `<div>${gate ? '<div class="od-coin">🪙🪙🪙</div>' : ''}<h2>${a.ic} ${esc(a.n)} · ${esc((ch.name || '').split(' ')[0])}</h2><div class="mt-pair">${avatar(ch, 84)}<span>💃</span></div><p>${esc(a.room)} · ${a.min} dk</p><small>Darbuka başlıyor…</small></div>`;
    document.body.appendChild(ov);
    const go = () => { ov.remove(); location.hash = `#/chat/${t.id}`; };
    ov.onclick = go;
    setTimeout(() => { if (ov.isConnected) go(); }, gate ? 2400 : 1800);
  }
  const odCard = (c, i) => { const a = OD_P[odType(c)]; return `<a class="cm-card" href="#/dans/${c.id}" style="--i:${Math.min(i, 20)};--mtbg:${esc(grad(c))}">
      <span class="cm-pic">${c.photo ? `<img src="${esc(c.photo)}" alt="" loading="lazy" onerror="this.remove()">` : `<span class="mt-ini">${esc((c.name || '?')[0])}</span>`}
        <em class="cm-badge">${a.ic} ${esc(a.who)}</em>${cmOnline(c) ? '<em class="cm-on">● Sahnede</em>' : ''}</span>
      <span class="cm-meta"><b>${esc((c.name || 'İsimsiz').split(' ')[0])}${c.age ? `<span>, ${esc(c.age)}</span>` : ''}</b>
        <small>${a.ic} ${esc(a.n)} · ${a.min} dk · ${a.price} ₺</small>
        <span class="cm-sv">${odKeys(c).map(k => `<i>${OD_P[k].ic}${esc(OD_P[k].n)}</i>`).join('')}</span></span></a>`; };
  function renderBelly(id) {
    const one = id && cmFind(id);
    if (one) return renderBellyAd(one);
    const list = cmAll(), f = ui.odF || '', shown = list.filter(c => !f || odType(c) === f);
    view.innerHTML = OD_CSS + OF_CSS + wsPage('belly', 'Carmen<i>Oryantal</i>', 'carmenoryantal.com', '#/booble', `
      <div class="od-hero"><h1>Darbuka çalıyor, pullar şıngırdıyor 🪬</h1><p>${list.length} dansöz · ${Object.keys(OD_P).length} paket · birine dokun, sohbet onun sahnesinde, kostümüyle ve paketinin gösterisiyle başlar</p>
        <button type="button" class="od-gate" id="odGate">🎲 Gösteri ayırt · rastgele dansöz ve paket</button></div>
      <section class="ws-sec"><h3>📜 Sahne kuralları</h3><div class="cm-rules">${OD_LAW.map(([ic, t, d]) => `<div class="ok"><span>${ic}</span><p><b>${esc(t)}</b> ${esc(d)}</p></div>`).join('')}</div></section>
      <section class="ws-sec"><h3>🎟️ Paketler</h3><div class="od-evs">${Object.keys(OD_P).map(k => { const a = OD_P[k], s = odScene(k);
        return `<div class="od-ev"><b>${a.ic} ${esc(a.n)} · ${a.min} dk · ${a.price} ₺</b><small>🎭 ${esc(a.who)} · sen ${esc(a.you)}${s ? ` · 🎬 ${s.icon} ${esc(s.name)}: ${esc(s.desc)}` : ''}</small></div>`; }).join('')}</div></section>
      ${wsTabs('odf', [['', '🪬 Hepsi'], ...Object.entries(OD_P).map(([k, a]) => [k, `${a.ic} ${esc(a.n)}`])], f)}
      <div class="jb-of">${shown.length ? `<div class="cm-grid">${shown.map(odCard).join('')}</div>` : '<div class="cm-empty">Sahne boş: önce Carmen.com\'da ilan olmalı</div>'}</div>`);
    view.querySelectorAll('[data-odf]').forEach(b => b.onclick = () => { ui.odF = b.dataset.odf; renderBelly(); });
    $('#odGate').onclick = () => { const c = pick(list), k = c && pick(odKeys(c)); if (k) odGo(c, k, true); };
  }
  function renderBellyAd(c) {
    const k0 = odType(c), a = OD_P[k0], first = c.name.split(' ')[0], album = [c.photo, ...(c.album || [])].filter((u, i, x) => u && x.indexOf(u) === i);
    const cb = (CL.combos || []).find(x => x.id === a.cb), role = a.role && evFind(a.role);
    view.innerHTML = OD_CSS + OF_CSS + wsPage('belly', 'Carmen<i>Oryantal</i>', 'carmenoryantal.com/' + c.id.slice(-6), '#/dans', `
      <section class="ws-sec jb-hr">${avatar(c, 72)}<div><small>${a.ic} ${esc(a.who)} · ${esc(a.room)}</small><b>${esc(c.name)}${c.age ? `<small>, ${esc(c.age)}</small>` : ''}</b>
        <small>${esc(persOf(c).slice(0, 3).join(', '))}${cmOnline(c) ? ' · ● Sahnede' : ''}</small></div></section>
      ${album.length > 1 ? `<section class="ws-sec"><h3>📸 Fotoğraflar</h3><div class="cm-album">${album.map(u => `<img src="${esc(u)}" alt="" loading="lazy">`).join('')}</div></section>` : ''}
      <section class="ws-sec"><h3>💌 ${esc(first)} anlatıyor</h3><p>${esc(cmPick(c, 'odp', a.pitch))}</p></section>
      <section class="ws-sec"><h3>🎭 Sahne kimliği: ${esc(a.who)} · sen ${esc(a.you)}</h3><p class="cm-mute">${role ? `Rol: ${esc(role.title)}. ${esc(role.desc || '')}` : esc(a.hint)}</p></section>
      ${cb ? `<section class="ws-sec"><h3>👗 Kostümü: ${cb.emoji} ${esc(cb.name)}</h3><p class="cm-mute">${esc(cb.say[0])}</p></section>` : ''}
      <section class="ws-sec"><h3>📜 Gösteri kurallarım</h3><div class="cm-rules">${odRules(c).map(([ic, t, d]) => `<div class="ok"><span>${ic}</span><p><b>${esc(t)}</b> ${esc(d)}</p></div>`).join('')}</div>${cmRuleDetail(c)}</section>
      <section class="ws-sec"><h3>🎟️ Paketlerim · dokun, gösteri başlasın</h3><div class="od-evs">${odKeys(c).map(k => { const x = OD_P[k], s = odScene(k);
        return `<button type="button" class="od-ev" data-odgo="${k}"><b>${x.ic} ${esc(x.n)} · ${x.min} dk · ${x.price} ₺</b><small>${esc(x.room)} · ${hh2(x.h)} · 🎭 ${esc(x.who)}${s ? ` · 🎬 ${esc(s.name)}` : ''}</small></button>`; }).join('')}</div></section>
      <section class="ws-sec"><h3>📏 Sınırlarım</h3><ul class="cm-good">${gigLimits(c).map(x => `<li>${x}</li>`).join('')}</ul></section>
      <div class="ws-sec"><button type="button" class="btn primary" id="odGo">${a.ic} Gösteri ayırt</button></div>`);
    view.querySelectorAll('[data-odgo]').forEach(b => b.onclick = () => odGo(c, b.dataset.odgo));
    $('#odGo').onclick = () => odGo(c, k0);
  }

  /* 🐍 CarmenSecret (#/gizli, #/gizli/<id>): gizli ilişki ilanları, Carmen.com ilanlarından (cmAll). Buluşma = 🎬 sahne (scenes.js gizlibulusma / yildonumu;
   * 💍 hotwife ilanlarda anlasma / izleyen de). Dokununca sohbet sahnenin mekânında, 🤫 Cheating teması ve rolüyle (rpBegin) ve açılış olayı ⚡ kısayolda başlar.
   * Bull buluşmaları sadece fields.hotwife (bullGate evli/hotwife ister). Yeni buluşma → scenes.js'te sahnesi ve SE_P girişi */
  const SE_P = {
    gizli: { ic: '🔑', n: 'Gizli Buluşma', sc: 'gizlibulusma', h: 21, min: 120, place: 'senin-evin', spot: 'Senin evinde', hint: 'Arkadaşı onu idare ediyor; telefonu sessizde, yedek anahtar avucunda. Kapıyı arkasından sessizce kapatıyor',
      greet: ['Arkadaşıma "bu akşam seninleyim" dedim 🤫 İki saatimiz var.', 'Telefonu sessize aldım. {p} maçta, merak etme 🐍', 'Yedek anahtar hâlâ bende… kapıyı kilitle 🔑'],
      pitch: ['Mazeretim hazır, arkadaşım idare ediyor 🤫 İki saat senin, sonra eve dönerim; kimse bir şey anlamaz.', '{p} beni çok seviyor, biliyorum… ama bu gece senin kapındayım 🐍', 'İz bırakmadan gelirim, iz bırakmadan giderim. Sadece kokum kalır 🔑'] },
    yil: { ic: '🥂', n: 'Yıldönümü Sapağı', sc: 'yildonumu', h: 19, min: 30, place: 'araba', spot: 'Arabada', hint: 'Yıldönümü elbisesiyle arabanın ön koltuğunda; restoranda rezervasyonu var, rujunu çoktan bozmuş',
      greet: ['Yıldönümü elbisemi giydim… ama önce sana uğradım 🥂', 'Yarım saatim var, rezervasyon sekizde 😈', '{p} arıyor… açmıyorum. Önce sen 🤫'],
      pitch: ['Yıldönümü yemeğinden önce yarım saatim var 🥂 Elbisem hazır, rujumu sonra tazelerim.', 'O gece {p} için giyindim, ama önce sen çıkaracaksın 😈', 'Yemeğe beş dakika geç kalırım, kimse anlamaz 💄'] },
    kural: { ic: '📜', n: 'Anlaşma Gecesi', sc: 'anlasma', hw: 1, h: 22, min: 120, place: 'otel', spot: 'Otelde', hint: 'Kocasının seçtiği çamaşırla otel odasında; kocası onu kapıya bıraktı, telefonu masada, kurallar kâğıtta yazılı',
      greet: ['Kocam beni kapıya bıraktı 💍 Kuralları okudun mu?', 'Bu çamaşırı o seçti… beğendin mi? 😏', 'Gece yarısına kadar seninim, sonra ona anlatacağım 📜'],
      pitch: ['Kocamın izniyle 💍 Kuralları o yazar, ben uyarım… çoğunlukla 😏', 'Çamaşırımı o seçer, beni kapına o bırakır, gece boyu ona mesaj atarım 📱', 'Gece yarısından önce evdeyim; kurallar yerinde, kocam mutlu 📜'] },
    izle: { ic: '👀', n: 'Kocası İzliyor', sc: 'izleyen', hw: 1, h: 23, min: 90, place: 'onun-evi', spot: 'Onun evinde', hint: 'Yatak odasında; kocası köşedeki sandalyede, elinde kadehi. Sana gülümsüyor',
      greet: ['Kocam köşede oturuyor, rahat ol 👀', 'Ona bakma, bana bak 😈', 'Bu gece izleyicimiz var… utanmak yok 💍'],
      pitch: ['Kocam izlemeyi sever 👀 Köşedeki sandalyede oturur, karışmaz.', 'Elimi o tutar, sen beni alırsın 💍', 'Düğün albümümüz komodinin üstünde… ve sen yatağımızdasın 😈'] }
  };
  const SE_LAW = [['🔞', 'Sadece yetişkinler.', 'Herkes 18+; her şey kurgu ve rol.'], ['🤐', 'Gizlilik esastır.', 'Ekran görüntüsü yok, isim yok, iz yok.'],
    ['🕵️', 'Şüphe sizin sorununuz.', 'Mazeret, parfüm, geçmiş silme… şüphe 80\'i geçerse yakalanırsınız.'], ['💍', 'Hotwife buluşmaları izinlidir.', 'Kocası bilir; kuralları o yazar.']];
  const SE_RULES = [['📱', 'Ben yazarım, sen yazmazsın.', 'Telefonum her an onun elinde olabilir.'], ['💄', 'İz bırakma.', 'Boynuma değil, görünmeyen yerlere.'], ['⏳', 'Saatim sınırlı.', 'Geç kalırsam soru sorulur.'],
    ['🤫', 'Sessiz ol.', 'Komşular onu tanıyor.'], ['🧴', 'Önce duş, sonra eve.', 'Kokumu taşıyamam.'], ['🙈', 'Fotoğraf yok.', 'Hatıra olarak sadece aklında kalsın.'], ['🔑', 'Kapıyı kilitle.', 'Her ses onun sesi olabilir.']];
  const SE_GEN = [['🛡️', 'Korunma kuralım geçerli.', 'Gizli olması sınırlarımı değiştirmez; aşağıda yazıyor.'], ['🛑', 'Güvenli kelimem: "Kapı".', 'Söylediğim an her şey biter.']];
  const SE_CSS = `<style>.ws-secret{--ws:#2e7d32}.se-hero{background:radial-gradient(circle at 85% 0,#c62828 0,transparent 45%),linear-gradient(135deg,#0b0f0b,#1b5e20 60%,#2e7d32);color:#fff;border-radius:18px;padding:18px 16px;margin:12px 0}
    .se-hero h1{margin:0 0 4px;font-size:1.35rem;color:#fff}.se-hero p{margin:0 0 12px;opacity:.9;color:#fff}
    .se-gate{background:linear-gradient(90deg,#fff,#c8e6c9);color:#1b5e20;border:0;border-radius:999px;padding:10px 18px;font-weight:800;cursor:pointer}
    .se-evs{display:grid;gap:8px}.se-ev{text-align:left;border:0;border-radius:12px;padding:10px 12px;cursor:pointer;color:#fff;background:linear-gradient(135deg,#1b5e20,#b71c1c)}
    .se-ev small{display:block;opacity:.85;font-size:.8rem;margin-top:2px}
    .se-ov .se-key{font-size:1.8rem;letter-spacing:6px;animation:seKey 1.2s ease-out}@keyframes seKey{0%{opacity:0;transform:rotate(-30deg)}100%{opacity:1;transform:none}}</style>`;
  const seScene = k => (Stories.SCENES || []).find(s => s.id === SE_P[k].sc);
  const seHw = c => !!(c.fields || {}).hotwife;
  const sePart = c => (c.fields || {}).evli || seHw(c) ? 'kocam' : 'sevgilim';
  const seSay = (c, s) => s.replace(/\{p\}/g, sePart(c)).replace(/^./, x => x.toLocaleUpperCase('tr'));
  const seOk = (c, k) => { const s = seScene(k), e = s && evFind(s.open); return e && (!SE_P[k].hw || seHw(c)) && ![...(c.dislikes || []), ...(c.denies || [])].includes(e.id); };
  // ilanın ana buluşması: sevdiği açılış olayı, yoksa id'den sabit seçim (hotwife → önce Bull buluşmaları)
  const seType = c => { const ks = Object.keys(SE_P).filter(k => seOk(c, k)), lk = ks.find(k => (c.likes || []).includes(evFind(seScene(k).open).id));
    return lk || (ks.length ? cmPick(c, 'set', seHw(c) ? ks.filter(k => SE_P[k].hw) : ks) : 'gizli'); };
  const seRules = c => [...cmPicks(c, 'seru', SE_RULES, 3), cmPick(c, 'serg', SE_GEN)];
  function seKeys(c) { const m = seType(c); return [m, ...Object.keys(SE_P).filter(k => k !== m && seOk(c, k))]; }
  function seStart(c0, k) {
    const a = SE_P[k], s = a && seScene(k), e = s && evFind(s.open), role = evFind('Cheating');
    if (!e) return null;
    const ch = cmAdopt(c0, 'se'), now = Date.now(), ft = role && (TH.fantasy || {})[fantKey(role)];
    ch.likes = [...new Set([...(ch.likes || []), e.id])];
    siteWear(ch, 'se');
    const t = newThread(ch, 'CarmenSecret');
    msgsOf(t).push({ id: Store.uid(), from: 'sys', ts: now, text: `🕰️ ${hh2(a.h)} · ${a.ic} ${a.spot}`, scene: { place: a.place, icon: a.ic, name: a.spot, hint: a.hint } });
    if (ft) t.theme = { ...(t.theme || {}), bg: ft[0], bubble: ft[1] };
    if (!a.hw) rpBegin(t, role, now + 1);
    quickPin(e, t);
    msgsOf(t).push({ id: Store.uid(), from: 'her', ts: now + 2, text: seSay(ch, pick(a.greet)) });
    t.clock = { start: a.h * 60, done: 0 };
    save();
    return t;
  }
  function seGo(c0, k, gate) {
    const t = seStart(c0, k);
    if (!t) return;
    sfx('match');
    const ch = byId(t.charId) || c0, a = SE_P[k], ov = document.createElement('div');
    ov.className = 'mt-match ws-ok se-ov';
    ov.innerHTML = `<div>${gate ? '<div class="se-key">🔑🤫🔑</div>' : ''}<h2>${a.ic} ${esc(a.n)} · ${esc((ch.name || '').split(' ')[0])}</h2><div class="mt-pair">${avatar(ch, 84)}<span>🐍</span></div><p>${esc(a.spot)} · ${a.min} dk</p><small>Telefon sessize alınıyor…</small></div>`;
    document.body.appendChild(ov);
    const go = () => { ov.remove(); location.hash = `#/chat/${t.id}`; };
    ov.onclick = go;
    setTimeout(() => { if (ov.isConnected) go(); }, gate ? 2400 : 1800);
  }
  const seCard = (c, i) => { const a = SE_P[seType(c)]; return `<a class="cm-card" href="#/gizli/${c.id}" style="--i:${Math.min(i, 20)};--mtbg:${esc(grad(c))}">
      <span class="cm-pic">${c.photo ? `<img src="${esc(c.photo)}" alt="" loading="lazy" onerror="this.remove()">` : `<span class="mt-ini">${esc((c.name || '?')[0])}</span>`}
        <em class="cm-badge">${a.ic} ${esc(a.n)}</em>${cmOnline(c) ? '<em class="cm-on">● Müsait</em>' : ''}</span>
      <span class="cm-meta"><b>${esc((c.name || 'İsimsiz').split(' ')[0])}${c.age ? `<span>, ${esc(c.age)}</span>` : ''}</b>
        <small>${seHw(c) ? '💍 Kocasının izniyle' : `🐍 ${sePart(c) === 'kocam' ? 'Evli' : 'Sevgilisi var'}`} · ${esc(a.spot)}</small>
        <span class="cm-sv">${seKeys(c).map(k => `<i>${SE_P[k].ic}${esc(SE_P[k].n)}</i>`).join('')}</span></span></a>`; };
  function renderSecret(id) {
    const one = id && cmFind(id);
    if (one) return renderSecretAd(one);
    const list = cmAll(), f = ui.seF || '', shown = list.filter(c => !f || (f === 'hw' ? seHw(c) : seType(c) === f));
    view.innerHTML = SE_CSS + OF_CSS + wsPage('secret', 'Carmen<i>Secret</i>', 'carmensecret.com', '#/booble', `
      <div class="se-hero"><h1>Kimse bilmeyecek 🤫</h1><p>${list.length} gizli ilan · ${Object.keys(SE_P).length} buluşma · birine dokun, sohbet onun buluşmasının sahnesiyle başlar</p>
        <button type="button" class="se-gate" id="seGate">🎲 Gizli buluşma · rastgele ilan</button></div>
      <section class="ws-sec"><h3>📜 Site kuralları</h3><div class="cm-rules">${SE_LAW.map(([ic, t, d]) => `<div class="ok"><span>${ic}</span><p><b>${esc(t)}</b> ${esc(d)}</p></div>`).join('')}</div></section>
      <section class="ws-sec"><h3>🔑 Buluşmalar</h3><div class="se-evs">${Object.keys(SE_P).map(k => { const a = SE_P[k], s = seScene(k);
        return `<div class="se-ev"><b>${a.ic} ${esc(a.n)} · ${esc(a.spot)} · ${a.min} dk${a.hw ? ' · 💍' : ''}</b><small>${s ? `🎬 ${esc(s.desc)}` : ''}</small></div>`; }).join('')}</div></section>
      ${wsTabs('sef', [['', '🐍 Hepsi'], ...Object.entries(SE_P).map(([k, a]) => [k, `${a.ic} ${esc(a.n)}`]), ['hw', '💍 Hotwife']], f)}
      <div class="jb-of">${shown.length ? `<div class="cm-grid">${shown.map(seCard).join('')}</div>` : '<div class="cm-empty">Kimse yok: önce Carmen.com\'da ilan olmalı</div>'}</div>`);
    view.querySelectorAll('[data-sef]').forEach(b => b.onclick = () => { ui.seF = b.dataset.sef; renderSecret(); });
    $('#seGate').onclick = () => { const c = pick(list), k = c && pick(seKeys(c)); if (k) seGo(c, k, true); };
  }
  function renderSecretAd(c) {
    const k0 = seType(c), a = SE_P[k0], first = c.name.split(' ')[0], album = [c.photo, ...(c.album || [])].filter((u, i, x) => u && x.indexOf(u) === i);
    view.innerHTML = SE_CSS + OF_CSS + wsPage('secret', 'Carmen<i>Secret</i>', 'carmensecret.com/' + c.id.slice(-6), '#/gizli', `
      <section class="ws-sec jb-hr">${avatar(c, 72)}<div><small>${a.ic} ${esc(a.n)} · ${seHw(c) ? '💍 Kocasının izniyle' : `🐍 ${sePart(c) === 'kocam' ? 'Evli' : 'Sevgilisi var'}`}</small><b>${esc(c.name)}${c.age ? `<small>, ${esc(c.age)}</small>` : ''}</b>
        <small>${esc(persOf(c).slice(0, 3).join(', '))}${cmOnline(c) ? ' · ● Müsait' : ''}</small></div></section>
      ${album.length > 1 ? `<section class="ws-sec"><h3>📸 Fotoğraflar</h3><div class="cm-album">${album.map(u => `<img src="${esc(u)}" alt="" loading="lazy">`).join('')}</div></section>` : ''}
      <section class="ws-sec"><h3>💌 ${esc(first)} fısıldıyor</h3><p>${esc(seSay(c, cmPick(c, 'sep', a.pitch)))}</p></section>
      <section class="ws-sec"><h3>📜 Gizlilik kurallarım</h3><div class="cm-rules">${seRules(c).map(([ic, t, d]) => `<div class="ok"><span>${ic}</span><p><b>${esc(t)}</b> ${esc(d)}</p></div>`).join('')}</div>${cmRuleDetail(c)}</section>
      <section class="ws-sec"><h3>🔑 Buluşmalarım · dokun, buluşma başlasın</h3><div class="se-evs">${seKeys(c).map(k => { const x = SE_P[k], s = seScene(k);
        return `<button type="button" class="se-ev" data-sego="${k}"><b>${x.ic} ${esc(x.n)} · ${x.min} dk</b><small>${esc(x.spot)} · ${hh2(x.h)}${s ? ` · 🎬 ${esc(s.open)} → ${esc(s.fin || '')}` : ''}</small></button>`; }).join('')}</div></section>
      <section class="ws-sec"><h3>📏 Sınırlarım</h3><ul class="cm-good">${gigLimits(c).map(x => `<li>${x}</li>`).join('')}</ul></section>
      <div class="ws-sec"><button type="button" class="btn primary" id="seGo">${a.ic} Buluşma ayarla</button></div>`);
    view.querySelectorAll('[data-sego]').forEach(b => b.onclick = () => seGo(c, b.dataset.sego));
    $('#seGo').onclick = () => seGo(c, k0);
  }

  /* 💝 CarmenAmor (#/amor): sitede kızlar (cmAll) flört eder, 💗 sevgi / 😌 tatmin / 🥶 küs görünür; sohbet CarmenAmor sohbetinde (t.amor).
   * 🎁 hediye (sohbette, realPay) → kişiliğine × kademesine göre teşekkür + karşılık (2 buluşma, 3 evi + sevdiği olay, 4 lüks sahne + olay).
   * Tatmini düşünce (amSat < AM_WANT) arsızlığına göre zamanında teklif eder (amOffer); kabul / pazarlık / ret yazışarak (amSay).
   * Durum S().amor { love, gifts, sat {v, ts}, cold: bitiş zamanı, log } · anahtar = cmRid || id (ilan kızı sohbete geçince de aynı kalır) */
  const AM_GIFTS = [
    { id: 'mektup', ic: '💌', n: 'Aşk mektubu', p: 30, t: 1 }, { id: 'dondurma', ic: '🍦', n: 'Dondurma', p: 50, t: 1 }, { id: 'kahve', ic: '☕', n: 'Kahve', p: 60, t: 1 },
    { id: 'papatya', ic: '🌼', n: 'Papatya demeti', p: 60, t: 1 }, { id: 'toka', ic: '🎀', n: 'Saç tokası', p: 70, t: 1 }, { id: 'balon', ic: '🎈', n: 'Kalpli balon', p: 75, t: 1 },
    { id: 'lale', ic: '🌷', n: 'Lale', p: 80, t: 1 }, { id: 'gul', ic: '🌹', n: 'Kırmızı gül', p: 90, t: 1 }, { id: 'kurabiye', ic: '🍪', n: 'Ev yapımı kurabiye', p: 90, t: 1 },
    { id: 'mum', ic: '🕯️', n: 'Kokulu mum', p: 110, t: 1 }, { id: 'makaron', ic: '🧁', n: 'Makaron kutusu', p: 120, t: 1 }, { id: 'oje', ic: '💅', n: 'Oje seti', p: 140, t: 1 },
    { id: 'cikolata', ic: '🍫', n: 'Çikolata kutusu', p: 150, t: 1 }, { id: 'cilek', ic: '🍓', n: 'Çikolatalı çilek', p: 160, t: 1 }, { id: 'kopuk', ic: '🫧', n: 'Köpük banyosu', p: 180, t: 1 },
    { id: 'kitap', ic: '📖', n: 'Şiir kitabı', p: 260, t: 2 }, { id: 'ayicik', ic: '🧸', n: 'Peluş ayıcık', p: 280, t: 2 }, { id: 'ruj', ic: '💄', n: 'Kırmızı ruj', p: 340, t: 2 },
    { id: 'pasta', ic: '🎂', n: 'Çilekli pasta', p: 380, t: 2 }, { id: 'buket', ic: '💐', n: 'Çiçek buketi', p: 390, t: 2 }, { id: 'plak', ic: '💿', n: 'Plak', p: 420, t: 2 },
    { id: 'pijama', ic: '🌙', n: 'Saten pijama', p: 450, t: 2 }, { id: 'sal', ic: '🧣', n: 'İpek şal', p: 480, t: 2 }, { id: 'kupe', ic: '✨', n: 'Gümüş küpe', p: 500, t: 2 },
    { id: 'sarap', ic: '🍷', n: 'Şarap', p: 520, t: 2 }, { id: 'konser', ic: '🎫', n: 'Konser bileti', p: 550, t: 2 }, { id: 'gozluk', ic: '🕶️', n: 'Güneş gözlüğü', p: 590, t: 2 },
    { id: 'yemek', ic: '🍽️', n: 'Akşam yemeği daveti', p: 600, t: 2 }, { id: 'spa', ic: '🧖‍♀️', n: 'Spa günü', p: 620, t: 2 }, { id: 'sampanya', ic: '🍾', n: 'Şampanya', p: 640, t: 2 },
    { id: 'corap', ic: '🖤', n: 'File çorap', p: 700, t: 3 }, { id: 'bikini', ic: '🏖️', n: 'Bikini', p: 740, t: 3 }, { id: 'ic', ic: '👙', n: 'Dantel iç çamaşırı', p: 780, t: 3 },
    { id: 'gecelik', ic: '🩱', n: 'İpek gecelik', p: 860, t: 3 }, { id: 'jartiyer', ic: '❤️', n: 'Kırmızı jartiyer', p: 880, t: 3 }, { id: 'parfum', ic: '🌸', n: 'Parfüm', p: 950, t: 3 },
    { id: 'masaj', ic: '💆‍♀️', n: 'Çift masajı', p: 950, t: 3 }, { id: 'kutu', ic: '🎁', n: 'Sürpriz kutu', p: 1100, t: 3 }, { id: 'topuk', ic: '👠', n: 'Topuklu ayakkabı', p: 1200, t: 3 },
    { id: 'elbise', ic: '👗', n: 'Gece elbisesi', p: 1500, t: 3 }, { id: 'bileklik', ic: '📿', n: 'Altın bileklik', p: 1650, t: 3 }, { id: 'saat', ic: '⌚', n: 'Kol saati', p: 1700, t: 3 },
    { id: 'canta', ic: '👜', n: 'Marka çanta', p: 2400, t: 4 }, { id: 'kurk', ic: '🧥', n: 'Kürk manto', p: 3200, t: 4 }, { id: 'telefon', ic: '📱', n: 'Yeni telefon', p: 3800, t: 4 },
    { id: 'kolye', ic: '💎', n: 'Pırlanta kolye', p: 4500, t: 4 }, { id: 'pkupe', ic: '💠', n: 'Pırlanta küpe', p: 5200, t: 4 }, { id: 'tac', ic: '👑', n: 'Taç', p: 6800, t: 4 },
    { id: 'yuzuk', ic: '💍', n: 'Yüzük', p: 7500, t: 4 }, { id: 'tatil', ic: '✈️', n: 'Hafta sonu tatili', p: 9900, t: 4 }, { id: 'paris', ic: '🗼', n: 'Paris seyahati', p: 12000, t: 4 },
    { id: 'yat', ic: '🛥️', n: 'Yat gezisi', p: 15000, t: 4 }, { id: 'araba', ic: '🚗', n: 'Spor araba', p: 45000, t: 4 }
  ];
  const AM_TIERS = ['', '☕ Küçük jestler', '💐 Güzel sürprizler', '👠 Özel hediyeler', '💎 Lüks'];
  const AM_LOVE = [[0, '🤍', 'Tanışma'], [40, '💗', 'Flört'], [120, '💖', 'Sevgili'], [300, '💞', 'Aşk'], [700, '❤️‍🔥', 'Tutku']];
  const AM_PTS = [0, 8, 20, 45, 100];
  const AM_ASK = ['Bugün canım {g} çekiyor 🥺 alırsan karşılığında {e}, söz 😏', 'Bana {g} hediye edersen… {e} senin 😈', '{g} görsem dayanamam 😍 karşılığında {e}, istediğin kadar',
    'Bir {g} alsan, ben de seni {e} ile şımartırım 💋', 'Küçük bir isteğim var: {g} 🙈 karşılığında sana {e} yaşatırım', 'Kalbimi kazanmak mı istiyorsun? {g} getir, gerisi {e} 🔥'];
  const AM_ASK_NO = ['Bugün canım {g} çekiyor 🥺 alırsan seni çok güzel ödüllendiririm 😏', 'Bana {g} hediye edersen bu akşam tamamen seninim 😈', '{g} alsan, ben de seni öpücüklere boğarım 💋'];
  // 💬 teşekkür: kişilik türü (amType) × hediye kademesi (değeri) → cevaplar
  const AM_TYPE = { utangac: ['Utangaç', 'Güvensiz', 'Alçakgönüllü', 'Gergin', 'Çocuksu'], romantik: ['Romantik', 'Duygusal', 'Sadık', 'Dürüst', 'Korumacı', 'Anaç', 'Kıskanç'],
    soguk: ['Soğuk', 'Sakin', 'Ciddi', 'Mantıklı', 'Olgun', 'Gizemli', 'Alaycı'], simarik: ['Şımarık', 'Kibirli', 'Manipülatif', 'Özgüvenli', 'İnatçı'] };
  const amType = c => { const ps = persOf({ traits: c.traits || [] }); return Object.keys(AM_TYPE).find(k => AM_TYPE[k].some(p => ps.includes(p))) || 'flort'; };
  const AM_THX = {
    utangac: [[], ['B-bana mı? {g} 🙈 çok tatlısın…', 'Yüzüm kızardı şu an… {g} için teşekkürler 😳', 'Kimse bana böyle bir şey almamıştı… {g} 🥺'],
      ['{g}… 😳 ne diyeceğimi bilemedim. Belki bir yere gidebiliriz? Sadece ikimiz 🙈', 'Bu çok fazla… {g} için sana bir teşekkür borçluyum. Buluşalım mı? 😊', 'Ellerim titriyor 🙈 {g} çok güzel… bu akşam boş musun?'],
      ['{g} mı?! 😳 bunu giymem mi gerekiyor? Peki… ama sadece sen bakabilirsin 🙈', 'Utanıyorum ama… {g} için sana bir şey göstermek istiyorum. Eve gel 😳', '{g}… 🙈 hiç böyle bir şeyim olmamıştı. Bu gece cesur olacağım, söz'],
      ['{g}… 😭 ben buna layık mıyım? Bu gece senin için her şeyi yaparım 🙈', 'Ağlıyorum şu an 😭 {g}… utangaçlığımı bu gece kapıda bırakıyorum', 'Kimse beni böyle sevmedi… {g} için kendimi sana bırakıyorum 🥺']],
    flort: [[], ['Ooo {g} 😏 beni tavlamaya mı çalışıyorsun? İşe yarıyor 😘', '{g} mi? Tatlı… ama dudaklarım daha tatlı, söylemiş olayım 💋', 'Böyle devam edersen çok şımarırım 😏 {g} için muah 😘'],
      ['{g} 😍 tamam, kazandın: bu akşam benimlesin 😏', 'Bunun karşılığını ancak yüz yüze ödeyebilirim 😈 {g} için gel', '{g}… çok yakışıklı bir hareket. Hadi çık, seni bekliyorum 💋'],
      ['{g} 😈 hemen üstüme deniyorum… görmek ister misin? Gel o zaman', 'Ah yaramaz… {g} demek 🔥 bunun ne anlama geldiğini biliyorum, gel', '{g} çok yakıştı bana 😏 şimdi sıra sende'],
      ['{g}?! 🔥 Sen beni bitirdin. Bu gece kapını kilitle, ben geliyorum 😈', 'Şaka mı bu? {g}… 😍 bu gece istediğin her şey, her şeyi', '{g} için sana unutamayacağın bir gece borçluyum 💋🔥']],
    romantik: [[], ['{g} 🥰 küçük şeyler kalbime en çok dokunanlar', 'Aklında olduğumu bilmek… {g} için teşekkür ederim 💗', '{g} elimde, aklım sende 🌸'],
      ['{g} 💐 gözlerim doldu. Bu akşam sadece ikimiz olalım mı?', 'Seninle bir akşam… {g} için en güzel teşekkür bu olur 🕯️', 'Kalbim çarpıyor 💗 {g}… gel, el ele yürüyelim'],
      ['{g}… sadece senin için giyeceğim 💗 bu gece bizim', 'Bu kadar düşünceli olman… {g} için seni evime çağırıyorum 🕯️', '{g} ile kendimi çok güzel hissediyorum. Gel, sarıl bana 💞'],
      ['{g} 😭💞 bu bir söz gibi… bu gece kalbim de bedenim de senin', 'Hayatımın en güzel hediyesi: {g}. Sanırım seni seviyorum 🥺💗', '{g}… bu anı hiç unutmayacağım. Gel, bu gece hiç bitmesin 💞']],
    soguk: [[], ['{g}. Fena değil 😌', 'Hm. {g}… teşekkürler. Sanırım', '{g} getirmişsin. Not ettim 🙂'],
      ['{g}… beklemiyordum. Peki, bir akşam ayırabilirim 😌', 'Kabul. {g} karşılığında bir buluşma. Geç kalma', 'İtiraf edeyim, {g} hoşuma gitti. Bu akşam müsaitim'],
      ['{g}. Zevkin iyiymiş… gel de nasıl durduğuna bak 😏', 'Buz gibi olduğumu mu sanıyordun? {g} için biraz eriyorum… gel', '{g}… tamam, bu gece seninim. Kuralları ben koyarım ama'],
      ['{g}… 😳 tamam, beni etkiledin. Bu gece duvarlarımı indiriyorum', 'Kimse beni bu kadar ciddiye almamıştı. {g} için… bu gece sınır yok', '{g}. Sessizim çünkü konuşamıyorum. Gel 🔥']],
    simarik: [[], ['{g} mi? 💅 tatlı ama ben daha büyüklerine alışkınım', 'Hmm {g}… başlangıç için olur 😤 devamını bekliyorum', '{g} için teşekkürler canım 💅 bir dahakine biraz daha cömert ol'],
      ['{g}! İşte bu 💅 bu akşam beni dışarı çıkarabilirsin', 'Sonunda bana layık bir şey 😌 {g}… peki, buluşalım', '{g} çok güzel 💄 şimdi beni yemeğe götür, prenses gibi'],
      ['{g} 😍 tam benlik! Gel de sana teşekkür edeyim… kendi yöntemimle 😈', 'Bak sen 💅 {g}… şimdi beni hak ettin', '{g} giydim, aynada kendime bayıldım 😌 gel, sen de bayıl'],
      ['{g}!!! 😍💎 Sen bir tanesin! Bu gece kraliçen sana ait 👑', 'İşte bana böyle davranılmalı 💅 {g} için bu gece istediğin her şey', '{g}… tamam, şımarıklığı bıraktım. Bu gece seninim 😈']]
  };
  const AM_WISHOK = { utangac: ['İsteğimi hatırladın 🙈 söz sözdür: {e}…', 'Utanıyorum ama söz verdim 😳 {e}'], flort: ['💌 İsteğimi hatırladın! Söz verdiğim gibi: {e} 😈', 'Hani sana söz vermiştim ya… {e} şimdi 🔥'],
    romantik: ['Beni dinlemişsin 🥺 sözümü tutuyorum: {e} 💗', 'Tam istediğim buydu 💌 karşılığı {e}, sevgiyle'], soguk: ['Sözümü tutarım. {e} 😌', 'İstediğim buydu. Anlaştığımız gibi: {e}'],
    simarik: ['Sonunda istediğimi aldım 💅 hak ettin: {e} 😈', 'Aferin sana 😌 söz verdiğim gibi {e}'] };
  // 💘 sitede kartındaki flört cümlesi (kişilik türüne göre, her gün değişir; teklif / istek yok, onlar sohbette)
  const AM_FLIRT = {
    utangac: ['Profilime baktığını gördüm… 🙈', 'Bana yazarsan kızarırım, haberin olsun 😳', 'Biraz utangacım ama seninle konuşmak isterim 🥺', 'Gülüşün aklımdan çıkmadı 🙈', 'Belki bir kahve? Sadece kahve… 😳', 'İlk mesajı sen atsan… ben atamıyorum 🙈'],
    flort: ['Bu gece biraz yaramazlık yapmaya ne dersin? 😏', 'Gözlerin mi böyle, yoksa ışık mı? 😘', 'Bana yaz, sıkılmayacağına söz veriyorum 💋', 'Seni gördüm ve gülümsedim… sorumlusu sensin 😏', 'Dudaklarım bugün çok yalnız 💋', 'Yakışıklılar sırada, ama sen öne geçebilirsin 😉'],
    romantik: ['Gün batımını biriyle izlemek istiyorum… belki seninle? 🌅', 'Kalbim doğru kişiyi bekliyor 💗', 'El ele yürüyecek birini arıyorum 🌸', 'Bir mesajın günümü güzelleştirebilir 🥰', 'Mum ışığında uzun sohbetleri severim 🕯️', 'Yağmurda öpüşmek… hayalim 🌧️💗'],
    soguk: ['Beni etkilemek kolay değil. Deneyebilirsin 😌', 'Sıradan mesajlara cevap vermem. Şaşırt beni', 'İlgimi çekersen… belki 🙂', 'Sabırlıysan karşılığını alırsın 😏', 'Az konuşurum ama dinlerim', 'Buzları eritebilecek biri var mı? ❄️'],
    simarik: ['Beni şımartacak biri lazım 💅', 'Prensesler gibi davranılmayı severim 👑', 'Bana layık mısın? Göster bakalım 😌', 'Güzel şeyleri severim… sen de güzel misin? 💄', 'İlgi isterim, çok ilgi 💅', 'Sıkıcı erkeklere vaktim yok, sen değilsin umarım 😌']
  };
  const AM_HI = ['CarmenAmor\'dan mı geldin? 💝 hoş geldin', 'Selam 💗 profilimi görmüşsün', 'Merhaba 😊 kalbimi kazanmak isteyenlerden misin?', 'Hey 💋 sana bir şey söyleyeyim mi?'];
  const AM_DATES = [{ place: 'restoran', ic: '🍝', name: 'Mum ışığında akşam yemeği', hint: 'Köşe masa, iki kadeh, aranızda titreyen bir mum; hediyen masanın üstünde', h: 20 },
    { place: 'kafe', ic: '☕', name: 'Köşedeki kafe', hint: 'Cam kenarı, buğulu fincanlar; o elinden tutup hediyeni anlatıyor', h: 16 },
    { place: 'sahil', ic: '🌅', name: 'Gün batımında sahil', hint: 'Turuncu gökyüzü, ıslak kum; o ayakkabılarını eline almış yanında yürüyor', h: 19 },
    { place: 'sinema', ic: '🎬', name: 'Sinemada arka sıra', hint: 'Karanlık salon, tek tük seyirci; başını omzuna yaslamış', h: 21 }];
  const AM_HOME = { place: 'yatak', ic: '🛏️', name: 'Onun yatak odası', hint: 'Loş ışık, yatağın üstünde açılmış hediye paketi; o kapıyı arkandan kapatıyor', h: 22 };
  const AM_LUX = [{ place: 'tatil', ic: '🏝️', name: 'Deniz manzaralı süit', hint: 'Açık balkon kapısı, dalga sesi, buzda şampanya; o yeni hediyesiyle seni bekliyor', h: 22 },
    { place: 'yatak', ic: '🥂', name: 'Otelin balayı süiti', hint: 'Gül yaprakları, jakuzi, şehir ışıkları; kapıda "rahatsız etmeyin" kartı', h: 23 },
    { place: 'cati', ic: '🌃', name: 'Çatı katında özel akşam', hint: 'Şehrin üstünde, sadece ikiniz; yanıp sönen ışıklar ve yumuşak müzik', h: 21 }];
  const amData = () => { const s = S(); s.amor = s.amor || { love: {}, done: {}, log: [] }; s.amor.gifts = s.amor.gifts || {}; return s.amor; };
  const amKey = c => c.cmRid || c.id;
  const amDay = () => Math.floor(Date.now() / 864e5);
  const amLove = c => amData().love[amKey(c)] || 0;
  const amLvl = c => { const v = amLove(c); let i = 0; AM_LOVE.forEach((l, j) => { if (v >= l[0]) i = j; }); return i; };
  const amFill = (s, g, e) => s.replace('{g}', `${g.ic} ${g.n}`).replace('{e}', e ? `🎭 ${e.title}` : '');
  /* 😌 tatmin: her karakterin doyum eşiği (amNeed, ₺: kişilik türü × kişiye özel çarpan 0,5–1,7) ve tatmin değeri 0–100 (S().amor.sat[k] {v, ts}).
   * Hediye tatmini fiyat / eşik × 60 artırır (teklif ettiği hediye ×1,5). Tatmin saatte düşer (🍬 4, 🎁 8, 💎 14 puan); 35'in altına inince yeniden hediye ister.
   * İlk tanışmada 20 (hemen bir şey ister). AM_NEED = [ikon, ad, eşik sınırı, saatlik düşüş] */
  const AM_NEED = [['🍬', 'Az ile yetinir', 400, 4], ['🎁', 'Ölçülü', 1500, 8], ['💎', 'Doyumsuz', Infinity, 14]];
  const AM_WANT = 35;
  const amNeed = c => Math.round({ utangac: 250, romantik: 400, flort: 800, soguk: 1200, simarik: 2500 }[amType(c)] * (0.5 + (+sysHash([amKey(c), 'need']) % 13) / 10) / 10) * 10;
  const amNeedLv = c => { const n = amNeed(c); return AM_NEED.findIndex(x => n < x[2]); };
  function amSat(c) {
    const s = (amData().sat || {})[amKey(c)];
    return s ? Math.max(0, Math.round(s.v - (Date.now() - s.ts) / 36e5 * AM_NEED[amNeedLv(c)][3])) : 20;
  }
  const amSatSet = (c, v) => { const d = amData(); d.sat = d.sat || {}; d.sat[amKey(c)] = { v: Math.max(0, Math.min(100, Math.round(v))), ts: Date.now() }; };
  // 🥶 küs: teklifi reddedince / pazarlıkta teklifini geri çekince 3 saat; olay yazılmaz, sevişmek istemez. Tatmini 50+ yapan hediye ya da teklif ettiği hediye bitirir
  const amCold = c => ((amData().cold || {})[amKey(c)] || 0) > Date.now();
  const amColdSet = (c, h) => { const d = amData(); d.cold = d.cold || {}; d.cold[amKey(c)] = h ? Date.now() + h * 36e5 : 0; };
  // ne isteyeceği: tatmini ~100'e çıkaracak fiyat civarında bir hediye (+ sevdiği bir olay karşılık olarak)
  function amWish(c) {
    const need = amNeed(c), want = Math.max(need * 0.3, (100 - amSat(c)) / 60 * need), ev = feelEvents(c.likes || []);
    const gs = AM_GIFTS.filter(g => g.p >= want * 0.5 && g.p <= want * 1.5);
    const g = gs.length ? pick(gs) : AM_GIFTS.reduce((a, b) => Math.abs(b.p - want) < Math.abs(a.p - want) ? b : a);
    // 🤱 sütü varsa (🍼 Süt ≥ 50 ya da hamile) %50 karşılığı bir Nursing olayı; sabah (05–11) Morning Nursing
    const nu = (milkPct(c) >= 50 || !!(c.fields || {}).hamile) && Math.random() < .5 && amNurseEv(c);
    const e = nu || (ev.length ? pick(ev) : null);
    return { g, e, line: amFill(pick(nu ? AM_ASK_NU : e ? AM_ASK : AM_ASK_NO), g, e) };
  }
  const AM_ASK_NU = ['Göğüslerim yine doldu 🥺 {g} alırsan karşılığında {e}, söz 🍼', 'Bana {g} getir… ben de seni göğsümde uyuturum: {e} 🤱', 'Bir {g} alsan, ilk sütüm senin: {e} 🍼😏'];
  function amNurseEv(c) {
    const evs = allEvents().filter(e => String(catOfEv(e).label).toLocaleLowerCase('tr') === 'nursing' && !(c.denies || []).includes(e.id)), h = new Date().getHours();
    return (h >= 5 && h < 11 && evs.find(e => e.id === 'mvnu18morning')) || (evs.length ? pick(evs) : null);
  }
  const amThread = c => threadsOf(c).find(t => t.amor) || null;
  /* 😈 arsızlık 0–100: kişilik türü + Manipülatif/Asi/Özgüvenli/Kibirli + Dominance + İsteklilik. Kademe (amArsLv) teklifin ne zaman geldiğini seçer:
   * 😈 Arsız sohbet açılır açılmaz teklif eder, cevap vermezsen ısrar eder, reddedince bir kez indirimle diretir; 😏 Cesur 3, 🙈 Çekingen 7 mesaj sonra */
  const AM_ARS = [['🙈', 'Çekingen', 7], ['😏', 'Cesur', 3], ['😈', 'Arsız', 1]];
  function amArs(c) {
    const tr = c.traits || [], end = s => tr.some(x => String(x).endsWith(s));
    let v = { simarik: 75, flort: 60, soguk: 35, romantik: 30, utangac: 10 }[amType(c)];
    if (['Manipülatif', 'Asi', 'Özgüvenli', 'Kibirli'].some(x => tr.includes(x))) v += 15;
    if (end('Dominant')) v += 10;
    if (end('Submissive')) v -= 10;
    if (end('Çok Yüksek')) v += 10;
    if (end('Düşük') || end('İstemiyor')) v -= 10;
    return Math.max(0, Math.min(100, v));
  }
  const amArsLv = c => { const v = amArs(c); return v >= 70 ? 2 : v >= 40 ? 1 : 0; };
  const AM_PRE = [['Şey… bir şey söylesem kızmazsın değil mi? 🙈 ', 'Aslında söylemeye utanıyorum ama… ', 'Belki saçma ama… 🥺 '], ['Bu arada… ', 'Aklıma bir şey geldi 😏 ', 'Sana bir teklifim var: '], ['Lafı dolandırmayacağım: ', 'Bak ne istiyorum: ', '']];
  // 💬 teklif cevapları (kişilik türüne göre); {p} yeni fiyat, {g} hediye
  const AM_HAG_OK = { utangac: ['Tamam tamam 🙈 {p} olsun, yeter ki sen al', 'Pazarlık mı? 😳 peki… {p}, olur mu?'], flort: ['Hmm, pazarlıkçı çıktın 😏 peki, {p}. Karşılığı aynı, söz', 'Sana kıyamam 😘 {p} olsun'],
    romantik: ['Para önemli değil zaten 💗 {p} olsun', 'Senin için {p}, yeter ki düşündüğünü bileyim 🥰'], soguk: ['{p}. Son teklifim', 'Peki. {p}. Daha aşağı inmem'], simarik: ['Of, tamam 💅 {p}. Ama bu son', 'Hıh 😤 {p}… sırf sen diye'] };
  const AM_HAG_SWAP = { utangac: ['O zaman… {g} da olur 🙈 hiç sorun değil', 'Pahalıysa {g} yeter bana, gerçekten 😊'], flort: ['Tamam, o zaman {g} 😏 karşılığı yine geçerli', 'Olsun, {g} de iş görür 😘'],
    romantik: ['{g} de çok güzel olur 💗 önemli olan sen', 'Hiç dert etme, {g} yeter 🥰'], soguk: ['O zaman {g}. Ama ona göre davranırım', '{g}. Kabul edilebilir'], simarik: ['Ühh 💅 peki, {g}. Ama bir dahakine cömert ol', '{g} mi? Mecburen 😤'] };
  const AM_HAG_NO = { utangac: ['Şey… bu fiyat zaten uygun ama 🥺', 'Daha ucuzunu bilmiyorum ki 🙈'], flort: ['Pazarlık yapma benimle 😏 karşılığına bak, sonra fiyatı konuş', 'Değmez mi sence? 😈 bence değer'],
    romantik: ['Bunu gerçekten çok istiyordum 🥺', 'Fiyatı değil, beni düşün 💗'], soguk: ['Fiyat belli.', 'Pazarlık yapmam.'], simarik: ['Ben pazarlık yapılacak kız mıyım? 💅', 'Ucuzunu isteyen başkasına baksın 😤'] };
  const AM_HAG_END = { utangac: ['Tamam… unut gitsin, sorun değil 🥺', 'Boş ver, zaten utanmıştım 🙈'], flort: ['Peki, teklif masadan kalktı 😏 kaybeden sensin', 'Pazarlıkla olmuyor bu iş, boş ver 😘'],
    romantik: ['Anladım… önemli değil 💔', 'Boş ver, yine de seninle konuşmak güzel 🥺'], soguk: ['Teklif geçersiz.', 'Bu konuşma bitti.'], simarik: ['Unut! Teklifimi geri çektim 💅😤', 'Cimri erkeklerle uğraşamam 😤'] };
  const AM_NO = { utangac: ['Tamam… sorun değil, haddimi aştım 🙈', 'Peki 🥺 sormasaydım keşke'], flort: ['Kaybeden sensin 😏 ama fikrini değiştirirsen buradayım', 'Peki peki 😘 sonra pişman olursun'],
    romantik: ['Anlıyorum 💗 sadece seninle bir şey paylaşmak istemiştim', 'Sorun değil, sen yeter 🥰'], soguk: ['Peki.', 'Nasıl istersen.'], simarik: ['Ne demek hayır?! 😤 tamam, küstüm', 'Hıh 💅 bunu unutmayacağım'] };
  const AM_INSIST = ['Emin misin? 😏 {p} olsun, son kez soruyorum', 'Hayır mı? Bak {g} için {p} diyorum, kaçırma 😈', 'O kadar kolay vazgeçmem 💅 {g}, {p}. Anlaştık mı?'];
  const AM_NAG = ['Hâlâ cevap vermedin 😤 {g} alıyor musun, almıyor musun?', 'Konuyu değiştirme 😏 {g}?', 'Hey, teklifim duruyor 💋 {g}…'];
  const AM_BROKE = ['Bakiyen yetmiyor mu? 😅 pazarlık yapabiliriz', 'Paran yetmedi galiba 🙈 başka bir şey de olur'];
  const AM_YES_RE = /(tamam|olur|peki|anlaştık|kabul|alırım|alayım|alıyorum|evet|tabi|tamamdır|hemen al|senin için|neden olmasın|hediyen benden)/i;
  const AM_HAG_RE = /(pahalı|indirim|ucuz|pazarlık|daha az|düşür|fazla değil|çok para|biraz in)/i;
  const AM_NO_RE = /(hayır|olmaz|istemiyorum|almam|almıyorum|almayacağım|alamam|bugün değil|vazgeç|unut|pas geç)/i;
  const AM_COUNTER = ['O kadar olmaz… {p} desen? 😏', '{p} ama, daha aşağı inmem', 'Ortası olsun: {p} 🤝', '{p}. Son sözüm'];
  const amG = id => AM_GIFTS.find(g => g.id === id);
  const amTl = (s, of) => amFill(s, amG(of.g)).replace('{p}', cmTl(of.p));
  const amLoveAdd = (c, n) => { const d = amData(), k = amKey(c); d.love[k] = Math.max(0, (d.love[k] || 0) + n); };
  // 💌 teklif: th.site.offer { g, e, p fiyat, n pazarlık, ins ısrar, ign cevapsız } + onun cümlesi (pre: baştaki söz, yoksa arsızlığına göre)
  function amOffer(c, t, pre) {
    const w = amWish(c);
    t.site.offer = { g: w.g.id, e: w.e ? w.e.id : '', p: w.g.p, n: 0 };
    return amPlus(c, `💌 ${pre != null ? pre : pick(AM_PRE[amArsLv(c)])}${w.line} (${cmTl(w.g.p)})`);
  }
  const amWants = (c, t) => !t.site.offer && !amCold(c) && amSat(c) < AM_WANT;
  // sohbet açılınca: site görüşmesi (k 'am') kurulur; 😈 arsız ve tatmini düşükse teklif hemen gelir
  function amChatOpen(c, t) {
    t.site = t.site && t.site.k === 'am' ? t.site : { k: 'am', n: 0 };
    if (amArsLv(c) < 2 || !amWants(c, t)) return;
    msgsOf(t).push({ id: Store.uid(), from: 'her', ts: Date.now(), text: amOffer(c, t) });
  }
  // 🤝 pazarlık: amt = senin söylediğin fiyat (0: sadece "pahalı / indirim"). En düşük kabul: Arsız %85, Cesur %70, Çekingen %50
  function amHaggle(c, t, amt) {
    const of = t.site.offer, ar = amArs(c), ty = amType(c), g = amG(of.g), first = (c.name || 'O').split(' ')[0];
    of.n = (of.n || 0) + 1;
    if (amt) {
      const min = Math.round(g.p * [0.5, 0.7, 0.85][amArsLv(c)] / 10) * 10;
      if (amt >= of.p) return [pick(['Ooo, daha da cömertsin 😍 fiyat aynı kalsın, sen "tamam" de yeter', 'Ben zaten daha azını istemiştim 🙈 tamam mı?'])];
      if (amt >= min) { of.p = amt; return [amTl(pick(AM_HAG_OK[ty]), of)]; }
      if (of.n >= 3 || ar >= 85) return amWithdraw(c, t);
      of.p = Math.max(min, Math.round((of.p + min) / 2 / 10) * 10);
      return [amPlus(c, amTl(pick(AM_COUNTER), of))];
    }
    if (Math.random() < 0.8 - ar / 200 - (of.n - 1) * 0.25) {
      const lower = AM_GIFTS.filter(x => x.t === g.t - 1);
      if (lower.length && (ty === 'utangac' || ty === 'romantik' || Math.random() < 0.3)) { const g2 = pick(lower); of.g = g2.id; of.p = g2.p; return [`${amTl(pick(AM_HAG_SWAP[ty]), of)} (${cmTl(of.p)})`]; }
      of.p = Math.max(10, Math.round(of.p * (ar >= 70 ? 0.9 : ar >= 40 ? 0.85 : 0.75) / 10) * 10);
      return [amTl(pick(AM_HAG_OK[ty]), of)];
    }
    if (of.n >= 2 || ar >= 85) return amWithdraw(c, t);
    return [amPlus(c, pick(AM_HAG_NO[ty]))];
  }
  function amWithdraw(c, t) {
    t.site.offer = null;
    amLoveAdd(c, -3);
    amColdSet(c, 3);
    return [pick(AM_HAG_END[amType(c)]), { sys: `😤 ${(c.name || 'O').split(' ')[0]} teklifini geri çekti · −3 💗 · 🥶 sana küs` }];
  }
  function amReject(c, t) {
    const of = t.site.offer, ty = amType(c);
    if (amArsLv(c) === 2 && !of.ins) { of.ins = 1; of.p = Math.max(10, Math.round(of.p * 0.9 / 10) * 10); return [amPlus(c, amTl(pick(AM_INSIST), of))]; }
    t.site.offer = null;
    amLoveAdd(c, -2);
    amColdSet(c, 3);
    return [pick(AM_NO[ty]), { sys: `❌ Teklifi reddettin · −2 💗 · 🥶 ${(c.name || 'O').split(' ')[0]} sana küs, sevişmek istemiyor` }];
  }
  // 🥶 küsken: özür → barışma şartı (yeni teklif), sevişme isteği → ret, diğer mesajlar → soğuk kısa cevap
  const AM_COLD = { utangac: ['…', 'Şu an konuşmak istemiyorum 🥺', 'Biraz kırıldım, tamam mı?', 'Hı hı.'], flort: ['Hıı, şimdi mi aklına geldim? 😒', 'Bugün havamda değilim 🙄', 'Bana öyle bakma, işe yaramaz 😒', 'Neyse.'],
    romantik: ['Kırıldım biraz… 💔', 'Bir şey istemiştim, o kadar 🥺', 'Sanırım beni yeterince önemsemiyorsun', 'Boş ver.'], soguk: ['Hm.', 'Meşgulüm.', 'Sonra.', 'Evet. Ve?'],
    simarik: ['Küsüm sana 😤', 'Benimle konuşma 💅', 'Hediyemi almayan beni de alamaz 😤', 'Hıh.'] };
  const AM_COLD_SEX = { utangac: ['Hayır… bugün olmaz 🥺', 'Şu an istemiyorum, lütfen 🙈'], flort: ['Hadi canım 😏 önce gönlümü al', 'Rüyanda görürsün 😒'],
    romantik: ['Kalbim kırıkken olmaz 💔', 'Önce barışalım… 🥺'], soguk: ['Hayır.', 'Unut.'], simarik: ['Hediyemi almadın, beni de alamazsın 💅', 'Asla! Küsüm 😤'] };
  const AM_MAKEUP = ['Affetmemi mi istiyorsun? 😏 ', 'Özür kabul… bir şartla: ', 'Barışmak mı? Peki… ', 'Gönlümü almak kolay değil ama… '];
  const AM_STILLCOLD = { utangac: ['Teşekkürler… ama hâlâ kırgınım 🥺'], flort: ['Bununla mı gönlümü alacaksın? 😒 biraz daha çabala'], romantik: ['Güzel… ama kalbim hâlâ kırık 💔'],
    soguk: ['Hm. Yetmez.'], simarik: ['Bu mu? 💅 Hâlâ küsüm 😤'] };
  const AM_MAKEUP_OK = { utangac: ['Tamam… barıştık 🙈💗'], flort: ['Peki, affettim 😏 ama bir daha olmasın'], romantik: ['Barıştık 💗 sana kızgın kalamıyorum'], soguk: ['Peki. Barıştık.'], simarik: ['Hmm 💅 affettim. Bu seferlik'] };
  const AM_MEH = { utangac: ['Teşekkürler… 🙂'], flort: ['Bu mu? 😏 tatlı ama beni doyurmaz', 'Hıı, küçük bir başlangıç 😘'], romantik: ['Düşünmen güzel 💗 ama…', 'Tatlı… 🥰 sanırım'],
    soguk: ['Hm. Küçük.', 'Not ettim.'], simarik: ['Bu mu?! 💅 ciddi misin?', 'Şaka mı bu 😒 ben daha fazlasına alışkınım'] };
  /* 💃 kendini övme (teklif, pazarlıkta direnme, karşı fiyat, ısrar): Boob / Butt / Pussy Size, Weight, Experience ve sevdiği pozisyondan (❤️ likes,
   * 'event' etiketli kategori) adaylar toplanır, biri seçilir. Olasılık arsızlığa göre (😈 %80, 😏 %50, 🙈 %20); utangaç sadece yumuşak cümleler */
  const AM_BRAG = {
    bigBoob: ['Şu göğüslere bak, hâlâ pahalı mı geliyor? 🍒', '{cup} göğüsler… ellerin doluyken pazarlık edemezsin 😏', 'Göğüslerim bu fiyatı fazlasıyla hak ediyor 🍒😈'],
    smallBoob: ['Minik ama ne kadar hassas olduklarını bir bilsen 🍒', 'Küçük göğüslerim avucuna tam oturur 😏'],
    bigButt: ['Bu kalçaya değmez mi sence? 🍑', 'Arkamı dönünce fiyatı unutursun 🍑😈', 'Böyle bir kalçayı başka nerede bulacaksın? 🍑'],
    smallButt: ['Minyonum ama kucağına tam otururum 😏', 'Küçücük kalçam ellerine sığar 🍑'],
    tight: ['Dar mı dar… bunun için bu fiyat az bile 😈', 'Ne kadar sıkı olduğumu hissedince anlarsın 🌸', 'Bu kadar dar birini daha önce gördün mü? 😏🌸'],
    curvy: ['Kıvrımlarıma değmez mi? 😏', 'Bu kıvrımlar ücretsiz değil, tatlım 💋'],
    slim: ['İncecik belime bir bak, sonra konuşalım 😏', 'Belimi tek kolunla sararsın 💋'],
    exp: ['Deneyimliyim, ne yaptığımı bilirim 😈 bu fiyata bulunmaz', 'Benimle bir gece, diğerleriyle bir yıl gibi 🔥', 'Neler bildiğimi tahmin bile edemezsin 😈'],
    fresh: ['Bana dokunan pek olmadı… ilk sen olabilirsin 🙈', 'Tecrübesizim ama hevesliyim 😳 bu da bir şey değil mi?'],
    pos: ['🎭 {pos} yaparken beni bir görsen 😈 bunda çok iyiyim', '🎭 {pos} benim uzmanlık alanım 😏', 'Bir 🎭 {pos} yaptıktan sonra bana hayır diyemezsin 🔥', '🎭 {pos}… bunu benden iyi yapan yok 💋'],
    any: ['Böyle güzele değmez mi sence? 😏', 'Bu yüze hayır mı diyeceksin? 😘', 'Benim gibisini başka nerede bulacaksın? 💋', 'Bana bir bak, sonra pahalı de 😏'],
    shy: ['Ben… sana layık olmaya çalışıyorum 🙈', 'Belki çok güzel değilim ama… senin için güzel olurum 🥺', 'Beni mutlu edersen ben de seni çok mutlu ederim 🙈']
  };
  function amBrag(c) {
    if (Math.random() >= [0.2, 0.5, 0.8][amArsLv(c)]) return '';
    if (amType(c) === 'utangac') return pick(AM_BRAG.shy);
    const T = g => cmTrait(c, g), boob = +T('Boob Size') || 0, butt = T('Butt Size'), w = T('Weight'), ex = T('Experience'), keys = ['any'];
    if (boob >= 90) keys.push('bigBoob'); else if (boob && boob <= 75) keys.push('smallBoob');
    if (['L', 'XL'].includes(butt)) keys.push('bigButt'); else if (['XS', 'S'].includes(butt)) keys.push('smallButt');
    if (/Tight/.test(T('Pussy Size'))) keys.push('tight');
    if (['Curvy', 'Chubby'].includes(w)) keys.push('curvy'); else if (['Very Thin', 'Thin', 'Slim'].includes(w)) keys.push('slim');
    if (['Much', 'A lot', 'Great'].includes(ex)) keys.push('exp'); else if (['Virgo', 'Little'].includes(ex)) keys.push('fresh');
    const likes = feelEvents(c.likes || []), pos = likes.filter(e => (catOfEv(e).tags || []).includes(CHAT_TOP_TAG));
    const pe = pick(pos.length ? pos : likes);
    if (pe) keys.push('pos', 'pos');
    return pick(AM_BRAG[pick(keys)]).replace('{cup}', `${boob} ${CM_CUP[boob] || ''}`.trim()).replace('{pos}', pe ? pe.title : '');
  }
  const amPlus = (c, s) => { const b = amBrag(c); return b ? `${s} ${b}` : s; };
  const AM_SORRY_RE = /(özür|affet|kusura bakma|pardon|barışalım|gönlünü|küsme)/i;
  const AM_SEX_RE = /(seviş|sikiş|seks|sex|yatağa|yatalım|yatak odası|soyun|çıkar|öp|dokun|azdım|azgın|ıslak|em(?:er|sene|meni)|yala|içine|sok|hadi gel|yanıma gel|arkanı dön|eğil)/i;
  // ✅ kabul: hediye teklif fiyatından gider, karşılığı (söz verdiği olay) sohbette yazılır
  function amAccept(c, t, api) {
    setTimeout(() => {
      const of = t.site && t.site.offer;
      if (!of) return;
      const r = amGift(c, amG(of.g), t, of.p);
      if (!r) { api.say(null, [pick(AM_BROKE)]); return; }
      api.draw();
      if (r.e) setTimeout(() => api.events([r.e]), 700);
    }, 500);
  }
  /* 💬 SITE_CHAT.am: düğme / çubuk yok (amBar boş, çubuk gizlenir); teklif, kabul, pazarlık ve ret yazışarak.
   * Sırayla: rakam ("300 olur mu?") ya da pahalı / indirim → pazarlık, hayır / olmaz → ret, tamam / olur / alırım → kabul; başka mesaj → normal bot */
  const amBar = () => '';
  function amSay(c, t, text, api) {
    const of = t.site.offer, ty = amType(c);
    if (!of && amCold(c)) {
      if (AM_SORRY_RE.test(text)) return [amOffer(c, t, pick(AM_MAKEUP))];
      return [pick((AM_SEX_RE.test(text) ? AM_COLD_SEX : AM_COLD)[ty])];
    }
    if (of) {
      const num = /(\d[\d.]*)/.exec(text), amt = num ? +num[1].replace(/\./g, '') : 0;
      if (amt > 0 || AM_HAG_RE.test(text)) return amHaggle(c, t, amt);
      if (AM_NO_RE.test(text)) return amReject(c, t);
      if (AM_YES_RE.test(text)) { amAccept(c, t, api); return []; }
      if (amCold(c) && AM_SEX_RE.test(text)) return [pick(AM_COLD_SEX[ty])];
      of.ign = (of.ign || 0) + 1;
      if (amArsLv(c) === 2 && of.ign >= 2) { of.ign = 0; return [amPlus(c, amTl(pick(AM_NAG), of))]; }
      return null;
    }
    if (!amWants(c, t)) { t.site.n = 0; return null; }
    t.site.n = (t.site.n || 0) + 1;
    if (t.site.n < AM_ARS[amArsLv(c)][2]) return null;
    t.site.n = 0;
    return [amOffer(c, t)];
  }
  const amAct = () => {};
  // 💬 sitedeki "Sohbet et": CarmenAmor sohbetine gider (yoksa açar; ilk mesaj selam + bugünkü isteği)
  function amOpen(c0) {
    const ch = cmAdopt(c0, 'am');
    let t = amThread(ch);
    if (!t) {
      t = newThread(ch, 'CarmenAmor');
      t.amor = 1;
      msgsOf(t).push({ id: Store.uid(), from: 'her', ts: Date.now(), text: pick(AM_HI) });
    }
    save();
    location.hash = `#/chat/${t.id}`;
  }
  /* 🎁 sohbette hediye (sadece CarmenAmor sohbeti): sevgi, hediye sayısı, sohbete 🎁 notu + kişiliğine ve hediyenin değerine göre teşekkür,
   * kademe 2+ ya da istek → 📍 sahne kartı; isteğiyse söz verdiği olay, kademe 3+ sevdiği bir olay döner (sohbet onu yazar). null: ödeme yok */
  function amGift(ch, g, t, price) {
    if (!realPay(price || g.p, `CarmenAmor · ${g.n}`)) return null;
    const d = amData(), k = amKey(ch), lv0 = amLvl(ch), of = t.site && t.site.offer, ty = amType(ch);
    const wish = of && of.g === g.id ? { e: of.e ? allEvents().find(x => x.id === of.e) || null : null } : null, pts = AM_PTS[g.t] * (wish ? 2 : 1);
    d.love[k] = (d.love[k] || 0) + pts;
    d.gifts[k] = d.gifts[k] || {};
    d.gifts[k][g.id] = (d.gifts[k][g.id] || 0) + 1;
    if (wish) t.site.offer = null;
    d.log = [{ ts: Date.now(), k, name: ch.name, g: g.id, wish: !!wish, pts }, ...(d.log || [])].slice(0, 100);
    // 😌 tatmin: fiyat / doyum eşiği × 60 (teklif ettiği ×1,5); küslüğü teklif ettiği hediye ya da tatmini 50+ yapan hediye bitirir
    const need = amNeed(ch), cold0 = amCold(ch), s1 = Math.min(100, amSat(ch) + (price || g.p) / need * 60 * (wish ? 1.5 : 1));
    amSatSet(ch, s1);
    if (wish || s1 >= 50) amColdSet(ch, 0);
    const cold = amCold(ch), meh = !wish && (price || g.p) < need * 0.25 && amNeedLv(ch) === 2;
    const sc = cold || meh ? null : g.t >= 4 ? pick(AM_LUX) : g.t === 3 ? AM_HOME : g.t === 2 || wish ? pick(AM_DATES) : null;
    let ts = Date.now();
    const push = (from, text, x) => msgsOf(t).push({ id: Store.uid(), from, ts: ts++, text, ...x });
    push('sys', `🎁 ${g.ic} ${g.n}${wish ? ' · 💌 onun isteği' : ''} · +${pts} 💗 · 😌 tatmin ${Math.round(s1)}`);
    push('her', cold ? pick(AM_STILLCOLD[ty]) : meh ? amFill(pick(AM_MEH[ty]), g) : amFill(pick(AM_THX[ty][g.t]), g));
    if (cold0 && !cold) push('her', pick(AM_MAKEUP_OK[ty]));
    if (s1 >= 90) push('sys', `😌 ${(ch.name || 'O').split(' ')[0]} tatmin oldu`);
    if (sc) push('sys', `🕰️ ${hh2(sc.h)} · ${sc.ic} ${sc.name}`, { scene: { place: sc.place, icon: sc.ic, name: sc.name, hint: sc.hint } });
    const e = cold ? null : wish ? wish.e : g.t >= 3 && !meh ? pick(feelEvents(ch.likes || [])) || null : null;
    if (wish && e) push('her', amFill(pick(AM_WISHOK[ty] || AM_WISHOK.flort), g, e));
    const lv = amLvl(ch);
    if (lv > lv0) push('sys', `💗 CarmenAmor · yeni kademe: ${AM_LOVE[lv][1]} ${AM_LOVE[lv][2]}`);
    save();
    sfx('match');
    notify(`${g.ic} ${(ch.name || '').split(' ')[0]}: +${pts} 💗${lv > lv0 ? ` · ${AM_LOVE[lv][1]} ${AM_LOVE[lv][2]}` : ''}`, '💝');
    return { e };
  }
  // 🎁 hediye seçimi (sohbetteki 🎁 Hediye): bugünkü istek üstte ve 💌 işaretli; bütün hediyeler her kademede gönderilebilir
  function amSheet(ch, t, done) {
    const L = AM_LOVE[amLvl(ch)], of = t.site && t.site.offer, w = of && { g: amG(of.g), line: `${amG(of.g).n} · ${cmTl(of.p)}` };
    const sh = sheet(`${AM_CSS}<div class="sheet-grip"></div><h3>🎁 ${esc((ch.name || '').split(' ')[0])} için hediye</h3><p class="am-mute">${L[1]} ${L[2]} · ${amLove(ch)} 💗 · 💰 ${money()}</p>
      ${w ? `<p class="am-mute">💌 ${esc(w.line)}</p>` : ''}
      ${[1, 2, 3, 4].map(tr => `<div class="am-tier">${AM_TIERS[tr]}</div><div class="am-gifts">${AM_GIFTS.filter(g => g.t === tr).map(g => `<button type="button" class="am-gift${w && w.g.id === g.id ? ' wish' : ''}" data-amgi="${g.id}"><span>${g.ic}</span><b>${esc(g.n)}</b><small>${cmTl(w && w.g.id === g.id ? of.p : g.p)} · +${AM_PTS[g.t] * (w && w.g.id === g.id ? 2 : 1)} 💗${w && w.g.id === g.id ? ' 💌' : ''}</small></button>`).join('')}</div>`).join('')}`, 'light');
    sh.el.onclick = e => { const x = e.target.closest('[data-amgi]'); if (!x) return; sh.close(); done(AM_GIFTS.find(g => g.id === x.dataset.amgi)); };
  }
  // 💸 CarmenFans DM bahşişleri (sohbet aracı): photo → albümden özel kare, ev: 1 → sevdiği bir olay
  const FN_TIPS = [
    { amt: 50, t: '☕ Kahve ısmarla', say: ['Kahve için teşekkürler tatlım ☕💋', 'Ayy ne tatlısın, kahvemi senin adına içiyorum ☕😘'] },
    { amt: 150, t: '📸 Özel fotoğraf iste', photo: 1, say: ['Bu kare sadece sana 🙈 kimseye gösterme', 'İstediğin gibi çektim 😏 beğendin mi?'] },
    { amt: 300, t: '🎥 Özel video iste', ev: 1, say: ['Videon hazırlanıyor 🎥 ama önce bir provasını yapalım mı? 😈', 'Sadece senin için kaydedeceğim… nasıl istersen 🎬'] },
    { amt: 600, t: '⭐ Süper hayran ol', ev: 1, say: ['Süper hayranım oldun 😍 bugün ne istersen o', 'Bu kadar cömert olunca ben de cömert olurum 😈⭐'] }
  ];
  // 🐝 Bumble / 🤫 Secret / 📸 Gram hamleleri (ücretsiz; me = senin satırın, say = onun cevabı)
  const BM_ACTS = [
    { amt: 0, t: '🧊 Buzkıran sor', me: ['Hadi bir buzkıran: ilk buluşmada asla yapmayacağın şey ne?', 'Soru: en son ne zaman birini görünce dizlerin titredi?'], say: ['Hmm… ilk buluşmada asla ilk adımı atmam 😏 ama Bumble\'da mecburum, değil mi?', 'Şu an mesela 🙈 profilini açtığımda'] },
    { amt: 0, t: '🔥 Ateşli soru', me: ['Dürüst ol: şu an üstünde ne var?', 'En sevdiğin pozisyonu bir emojiyle anlat 😏'], say: ['Profilimde yazdığı gibi… pek bir şey yok 😈', '🍑 bu kadar ipucu yeter mi?'] },
    { amt: 0, t: '📍 Buluşma teklif et', ev: 1, me: ['Yazışmak güzel ama yüz yüze daha güzel olur. Bu akşam?', 'Hadi çıkalım. Sen yeri seç, ben geliyorum'], say: ['İlk mesajı ben attım, buluşmayı sen teklif ettin… adil 😏 geliyorum', 'Bu akşam olur 🐝 ama ne yapacağımızı ben seçerim'] },
    { amt: 150, t: '⏳ Süreyi uzat', say: ['Uzattın mı? 😍 demek kaçırmak istemedin', '24 saat daha… acele etmeyeceğim o zaman 😏'] }
  ];
  const SE_ACTS = [
    { amt: 0, t: '📵 Telefonu sessize al', me: ['Telefonumu sessize aldım. Şimdi sadece sen varsın'], say: ['Ben de… 📵 bildirimleri kapattım, kimse aramasın', 'İyi. Bu konuşma hiç olmadı 🤫'] },
    { amt: 0, t: '🧾 Mazeret uydur', me: ['Mazeretin hazır mı? Arkadaşın idare eder mi?'], say: ['"Kızlarla yemekteyim" diyeceğim 😏 arkadaşım her şeyi biliyor', 'Ofiste mesaiye kaldım 🙊 kimse sormaz'] },
    { amt: 0, t: '🔑 Gizli buluşma ayarla', ev: 1, me: ['Yedek anahtar bende. Kimse görmeden gel'], say: ['Kapıyı aralık bırak… sessizce geleceğim 🐍', 'Bir saatim var. Boşa harcamayalım 🔥'] },
    { amt: 400, t: '🎁 İz bırakmayan hediye', photo: 1, say: ['Kimse fark etmez ama ben her baktığımda seni hatırlarım 🤫', 'Teşekkür fotoğrafı… bunu da sil sonra 🙈'] }
  ];
  const GR_ACTS = [
    { amt: 0, t: '❤️ Hikayesini beğen', say: ['Hikayemi beğenmişsin 😏 bakıyorsun demek', 'Beğeni geldi, gözümden kaçmadı 👀'] },
    { amt: 0, t: '💬 Hikayesine yanıt ver', me: ['Bu hikaye çok iyiymiş 🔥', 'Hikayendeki o bakış… 😮‍💨'], say: ['Sadece senin için paylaşmıştım belki 🙈', 'Asıl görmediğin kısım daha güzel 😏'], photo: 1 },
    { amt: 0, t: '💚 Yakın arkadaşlara ekle', ev: 1, me: ['Seni yakın arkadaşlarıma ekledim 💚'], say: ['Yeşil halka 😍 o zaman ben de sana özel bir şey paylaşayım…', 'Yakın arkadaş ha? Bakalım ne kadar yakın 😏'] }
  ];
  // 🔥 Tinder / 🕯️ Gothic / 🌹 Carmen.com hamleleri
  const TN_ACTS = [
    { amt: 0, t: '😏 Tatlı iltifat', me: ['Fotoğraflarına bakmaktan kendimi alamadım', 'Gülüşün profilin en iyi kısmı, bilgin olsun'], say: ['Ayy 🙈 ilk mesajdan iltifat, iyi başladın', 'Sadece gülüşüm mü? 😏 diğer fotoğraflara da bak bence'] },
    { amt: 0, t: '🎲 İki doğru bir yalan', me: ['Oyun: iki doğru bir yalan. Sen başla 😏'], say: ['Hiç tatile yalnız gitmedim, ilk öpücüğüm 14\'te, şu an yataktayım… hangisi yalan? 😈', 'Paraşütle atladım, kedim var, iç çamaşırı giymiyorum 🙊 bil bakalım'] },
    { amt: 0, t: '📍 Buluşma teklif et', ev: 1, me: ['Eşleştik, yazıştık… sıradaki adım bir içki?', 'Bu akşam bir kahve, sonra bakarız?'], say: ['Hızlısın 🔥 ama hoşuma gitti, saat kaçta?', 'Kahveyle başlarız… sonrası sürpriz 😏'] },
    { amt: 100, t: '⭐ Süper beğeni', say: ['Süper beğeni mi?! 😍 demek ciddisin', 'Mavi yıldız gördüm, kalbim hopladı ⭐'] }
  ];
  const GT_ACTS = [
    { amt: 0, t: '🕯️ Mum yak', me: ['Bir mum yaktım… seni çağırıyorum'], nar: ['Alev titredi, gölgeler duvarda uzadı', 'Oda balmumu ve tütsü kokuyor, pencereden ay ışığı süzülüyor'], say: ['Çağrını duydum 🦇 geliyorum', 'Mum sönmeden yanında olacağım 🕯️'] },
    { amt: 0, t: '🍷 Kadeh kaldır', me: ['Kırmızı şaraba, karanlığa ve sana 🍷'], say: ['Şarap mı… yoksa başka bir kırmızı mı? 😈🩸', 'Kadehin dibinde ne var biliyor musun? Benim gecem 🍷'] },
    { amt: 0, t: '🌕 Dolunay daveti', ev: 1, me: ['Bu gece dolunay. Mezarlık kapısında buluşalım mı?'], say: ['Dolunayda dayanamam 🌕 ne olacaksa olsun', 'Kapıda bekle… pelerinimin altında sadece ben varım 🦇'] },
    { amt: 500, t: '🩸 Kan yemini', photo: 1, say: ['Artık bana bağlısın 🩸 sonsuza dek', 'Yemin edildi… bu fotoğrafı sadece ruhu bana ait olanlar görür 🖤'] }
  ];
  const CM_ACTS = [
    { amt: 0, t: '💐 İltifat et', me: ['İlanındaki fotoğraflar sana haksızlık ediyor'], say: ['Kibarsın 🌹 böyle beyefendileri severim', 'Teşekkür ederim, yüz yüze daha da beğeneceksin 😏'] },
    { amt: 0, t: '⭐ Yorum bırak', me: ['Sitene beş yıldız bıraktım ⭐'], say: ['Beş yıldız mı? 😍 bir dahakine indirim konuşabiliriz', 'Yorumun için teşekkürler tatlım, okuyunca kızardım 🙈'] },
    { amt: 1500, t: '🌹 Kısa seans', ev: 1, say: ['Rezervasyonun alındı 🌹 bir saat tamamen senin', 'Saat ayarlandı… kapıyı açtığımda üzerimde ne olacak, merak et 😏'] },
    { amt: 6000, t: '🌙 Bütün gece', ev: 1, say: ['Bütün gece mi? 😈 o zaman acele etmeyeceğiz', 'Sabaha kadar… kahvaltıyı da ben hazırlarım 🌙'] }
  ];
  // diğer siteler: [ücret, başlık, senin satırın | '', onun cevabı, ek alanlar ({ ev: 1 } olay / { photo: 1 } kare)]
  const skA = (amt, t, me, say, x) => Object.assign({ amt, t, say: [say] }, me ? { me: [me] } : {}, x || {});
  const SK_MORE = {
    meisove: [skA(0, '🍓 Meyve yedir', 'Ağzını aç… bir çilek 🍓', 'Mmm 🍓 dudaklarımda kaldı, temizlemek ister misin? 😏'), skA(0, '🍃 Mevsim sorusu', 'Bu mevsim en çok neyi seviyorsun?', 'Taze olan her şeyi… sen de dahil 😏'),
      skA(0, '🧺 Piknik teklif et', 'Sepeti hazırladım, bahçede piknik?', 'Örtüyü ben sererim… gerisi senden 🧺', { ev: 1 }), skA(250, '🎀 Kurdeleli hediye', '', 'Kurdeleyi açarken beni düşün 🎀 bu fotoğraf da hediyenin içinde', { photo: 1 })],
    stay: [skA(0, '🛎️ Oda numarasını sor', 'Hangi odadasın?', 'Kapının altından kartı attım 😏 numara üstünde'), skA(300, '🍓 Oda servisi', '', 'Çilekler ve çikolata geldi 🍓 kapıyı sen mi açarsın ben mi?'),
      skA(800, '🍾 Şampanya', '', 'Şampanya patladı 🍾 kadehler yatağın yanında', { ev: 1 }), skA(0, '🛁 Jakuzi daveti', 'Jakuzi dolu, köpük hazır', 'Havlu getirmeye gerek yok değil mi? 🛁', { ev: 1 })],
    shop: [skA(0, '📦 Kargo nerede?', 'Siparişim ne zaman gelir?', 'Kapındayım aslında 😏 zili çalmadım daha'), skA(0, '⭐ Ürünü değerlendir', 'Ürüne beş yıldız verdim', 'Denemeden mi? 😏 gel birlikte deneyelim'),
      skA(400, '👗 Kostüm hediye et', '', 'Kostüm tam oldu 🙈 bak', { photo: 1 }), skA(500, '🧸 Oyuncak hediye et', '', 'Paketi açtım… bunu ne için aldığını biliyorum 😈', { ev: 1 })],
    jobs: [skA(0, '☕ Kahve molası', 'Mutfakta kahve molası?', 'Beş dakikam var… yeter mi? ☕😏'), skA(0, '📋 Toplantıya çağır', 'Odama gelir misin, toplantımız var', 'Kapıyı kilitleyeyim mi? 📋', { ev: 1 }),
      skA(0, '📈 Terfi sözü', 'Performansın çok iyi, terfi gündemde', 'Terfi için ne gerekiyorsa… 📈😈'), skA(0, '🕕 Mesai sonrası', 'Herkes gitti. Kalabilir misin?', 'Ofis bize kaldı 🕕', { ev: 1 })],
    school: [skA(0, '📚 Birlikte çalışalım', 'Sınava birlikte çalışalım mı?', 'Kütüphanede arka masa boş 📚 ama çok çalışacağımızı sanmam 😏'), skA(0, '📝 Not iste', 'Dersin notlarını atar mısın?', 'Notlar bende… karşılığında ne alırım? 📝'),
      skA(50, '🥪 Kantinde ısmarla', '', 'Tostun parası senden, tatlısı benden 😘'), skA(0, '🏫 Boş sınıf', 'B blokta boş sınıf var', 'Kapıyı arkamdan kapatırım 🏫', { ev: 1 })],
    impact: [skA(0, '🌠 Dilek tut', 'Bir yıldız kaydı. Dilek tut', 'Dileğim çoktan yanımda 🌠'), skA(0, '🍵 Çay daveti', 'Bir çay içelim mi?', 'Çayın yanında bana da yer var mı? 🍵'),
      skA(0, '⚔️ Göreve çık', 'Bugün birlikte göreve çıkalım', 'Görev bitince ödülü ben veririm ⚔️😏', { ev: 1 }), skA(300, '💎 Yıldız taşı hediye et', '', 'Bu kadar taş… beni çekmek için mi? 💎', { photo: 1 })],
    gasino: [skA(0, '🎲 Zar at', 'Zar at, çift gelirse ben kazanırım', 'Çift geldi 🎲 ne istiyorsun?'), skA(150, '🍸 Kokteyl ısmarla', '', 'Kokteylim için teşekkürler 🍸 kulaklarım bile kızardı 🐰'),
      skA(200, '🪙 Fiş at', '', 'Fişi korsemin arasına sıkıştırdım 🪙 almak istersen…'), skA(0, '🃏 Bir el poker', 'Bir el soyunmalı poker?', 'Kartları dağıt 🃏 ilk kaybeden çıkarır', { ev: 1 })],
    church: [skA(0, '🙏 İtiraf et', 'Bir itirafım var, rahibe…', 'Anlat evladım… her detayıyla 🙏'), skA(0, '🕯️ Mum yak', 'Senin için bir mum yaktım', 'Alev gibi titriyorum 🕯️'),
      skA(0, '📿 Tespih çek', 'Otuz üç kere adını andım', 'Ben de seninkini… dualarımın arasında 📿'), skA(0, '⛪ Gece ayini', 'Gece ayininden sonra kal', 'Kilise boşalınca kapıyı sürgülerim ⛪', { ev: 1 })],
    farm: [skA(0, '🥕 Havuç ver', 'Sana taze havuç getirdim 🥕', 'Elinden yemek daha güzel 🥕😊'), skA(0, '🐾 Kulaklarını okşa', 'Gel, kulaklarını okşayayım', 'Mırr… devam et, kuyruğum sallanıyor 🐾'),
      skA(200, '🎀 Tasma hediye et', '', 'Kurdeleli tasma 🎀 bak nasıl durdu', { photo: 1 }), skA(0, '🌾 Samanlıkta buluş', 'Samanlıkta buluşalım', 'Samanlar yumuşak… 🌾 geliyorum', { ev: 1 })],
    massage: [skA(0, '🕯️ Aromaterapi', 'Lavanta mı, sandal ağacı mı?', 'Lavanta 🕯️ ama bu gece seni rahatlatacak olan koku değil'), skA(0, '🫒 Yağ seç', 'Bugün hangi yağ?', 'Sıcak hindistan cevizi… ellerimde ısıttım 🫒'),
      skA(900, '💆 Seans ayırt', '', 'Masa hazır, havlu ısındı 💆 uzan', { ev: 1 }), skA(0, '🎟️ Damga iste', 'Spa kartıma bir damga daha', 'Damgan basıldı 🎟️ onuncuda sürprizim var 😏')],
    clinic: [skA(0, '🌡️ Ateşim var', 'Ateşim çıktı galiba', 'Gel bir bakayım 🌡️ önce gömleğini çıkar'), skA(0, '💊 İlaç sor', 'İlacı tok karnına mı içiyorum?', 'Tok karnına 💊 ve bir de kontrol randevusu yazdım'),
      skA(500, '🩺 Kontrol muayenesi', '', 'Muayene odası hazır 🩺 sedyeye uzan', { ev: 1 }), skA(0, '📋 Randevu al', 'Yarın için randevu alabilir miyim?', 'Son hastam sen ol 📋 kimse beklemesin')],
    choise: [skA(0, '👑 Taç tak', 'Taç sana yakıştı', 'Kraliçen oldum 👑 emret'), skA(0, '💌 Not yaz', 'Seni seçtiğim için pişman değilim', 'Ben de seçildiğim için 💌'),
      skA(700, '💎 Mücevher hediye et', '', 'Kolye tam boynumda 💎 başka bir şey giymedim', { photo: 1 }), skA(0, '🌹 Randevu', 'Söz verdiğin gece bu gece mi?', 'Sözüm söz 🌹 kapıyı aç', { ev: 1 })],
    events: [skA(0, '📚 Teori sor', 'Bu dersin püf noktası ne?', 'Önce ritim, sonra sabır 📚 göstereyim mi?'), skA(0, '✅ Ödev teslim', 'Ödevimi bitirdim', 'Aferin 😏 notunu birlikte verelim'),
      skA(50, '🍎 Öğretmene elma', '', 'Elma mı? 🍎 klasik ama tatlı'), skA(0, '🎬 Pratik yap', 'Pratik yapmaya hazırım', 'O zaman teori bitti 🎬 göster bakalım', { ev: 1 })]
  };
  const skActs = id => ({ fans: FN_TIPS, live: TIP_MENU, bumble: BM_ACTS, secret: SE_ACTS, gram: GR_ACTS, tinder: TN_ACTS, gothic: GT_ACTS, carmen: CM_ACTS })[id] || SK_MORE[id] || [];
  function skTipSheet(ch, list, title, done) {
    const sh = sheet(`${AM_CSS}<div class="sheet-grip"></div><h3>${title}</h3>${list.some(m => m.amt) ? `<p class="am-mute">💰 ${money()}</p>` : ''}
      <div class="am-gifts">${list.map((m, i) => { const [ic, ...rest] = m.t.split(' '); return `<button type="button" class="am-gift" data-skt="${i}"><span>${ic}</span><b>${esc(rest.join(' '))}</b><small>${m.amt ? cmTl(m.amt) : 'Ücretsiz'}</small></button>`; }).join('')}</div>`, 'light');
    sh.el.onclick = e => { const x = e.target.closest('[data-skt]'); if (!x) return; sh.close(); done(list[+x.dataset.skt]); };
  }
  // ödeme → 💸 not / senin satırın (+ 🎙️ anlatım) + onun cevabı (photo: albümden kare); { e } = karşılık olayı (yoksa null). null: ödeme yok
  function skTip(ch, t, m, label) {
    if (!realPay(m.amt, `${label} · ${m.t}`)) return null;
    const now = Date.now(), L = msgsOf(t), pics = [ch.photo, ...(ch.album || [])].filter(Boolean), ph = m.photo && pics.length && pick(pics);
    if (m.amt) { t.tips = (t.tips || 0) + m.amt; L.push({ id: Store.uid(), from: 'sys', text: `💸 ${cmTl(m.amt)} · ${m.t}`, ts: now }); }
    if (m.me) L.push({ id: Store.uid(), from: 'me', text: pick(m.me), ts: now });
    else if (!m.amt) L.push({ id: Store.uid(), from: 'sys', text: m.t, ts: now });
    if (m.nar) L.push({ id: Store.uid(), from: 'sys', text: `🎙️ ${pick(m.nar)}`, ts: now + 1 });
    L.push(Object.assign({ id: Store.uid(), from: 'her', text: pick(m.say || ['Teşekkürler 😘']), ts: now + 2 }, ph ? { type: 'photo', src: ph } : {}));
    save();
    const liked = feelEvents(ch.likes || []).filter(Boolean);
    return { e: (m.ev === 1 ? liked.length && pick(liked) : m.ev && evFind(m.ev)) || null };
  }
  const AM_CSS = `<style>.am-mute{opacity:.7;font-size:.85rem;margin:6px 0 0}.am-gifts{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px;margin-top:10px}
    .am-gift{display:flex;flex-direction:column;align-items:center;gap:2px;padding:10px 6px;border-radius:14px;border:1px solid rgba(214,51,108,.3);background:transparent;color:inherit;cursor:pointer;text-align:center;font:inherit}
    .am-gift span{font-size:1.8rem}.am-gift small{opacity:.75;font-size:.75rem}.am-gift:disabled{opacity:.45;cursor:default}.am-gift.wish{border:2px solid #d6336c;background:rgba(214,51,108,.1)}.am-tier{margin:14px 0 0;font-weight:700;font-size:.9rem}</style>`;
  function renderAmor() {
    const tab = ['hepsi', 'kalp', 'gecmis'].includes(ui.amT) ? ui.amT : 'hepsi', d = amData(), n = ui.amN || 24, all = cmAll();
    const list = tab === 'kalp' ? all.filter(c => amLove(c) > 0).sort((a, b) => amLove(b) - amLove(a)) : all;
    const card = c => {
      const lv = amLvl(c), L = AM_LOVE[lv], nx = AM_LOVE[lv + 1], v = amLove(c), pct = nx ? Math.round((v - L[0]) / (nx[0] - L[0]) * 100) : 100, fl = AM_FLIRT[amType(c)];
      const gs = d.gifts[amKey(c)] || {}, gn = Object.values(gs).reduce((a, x) => a + x, 0), NL = AM_NEED[amNeedLv(c)];
      return `<article class="am-card"><div class="am-top">${avatar(c, 56)}<div><b>${esc(c.name || 'İsimsiz')}${c.age ? `<small>, ${esc(c.age)}</small>` : ''}</b>
          <small class="am-lv">${L[1]} ${L[2]} · ${v} 💗${nx ? ` / ${nx[0]}` : ''} · ${AM_ARS[amArsLv(c)][0]} ${AM_ARS[amArsLv(c)][1]}</small><div class="am-bar"><i style="width:${pct}%"></i></div></div></div>
        <p class="am-mute">🎁 ${gn ? `${gn} hediye · ${Object.entries(gs).map(([id, x]) => `${AMG(id).ic || '🎁'}×${x}`).join(' ')}` : 'Henüz hediye yok'}</p>
        <p class="am-mute">😌 Tatmin ${amSat(c)}/100 · ${NL[0]} ${NL[1]}${amCold(c) ? ' · 🥶 Sana küs' : amSat(c) < AM_WANT ? ' · 💌 Hediye bekliyor' : ''}</p><div class="am-bar am-sat"><i style="width:${amSat(c)}%"></i></div>
        <div class="am-wish"><p>"${esc(fl[+sysHash([amKey(c), amDay(), 'fl']) % fl.length])}"</p></div>
        <div class="am-act"><button type="button" class="btn sm" data-amo="${esc(c.id)}">💬 ${byId(c.id) && amThread(c) ?'Sohbete dön' : 'Sohbet et'}</button></div></article>`;
    };
    const AMG = id => AM_GIFTS.find(g => g.id === id) || {};
    const body = tab === 'gecmis'
      ? ((d.log || []).length ? `<div class="ws-list">${d.log.map(x => `<div class="ws-row"><span class="ws-ric">${AMG(x.g).ic || '🎁'}</span><span class="ws-rin"><b>${esc(x.name || '')} · ${esc(AMG(x.g).n || '')}</b><small>${x.wish ? '💌 isteği · ' : ''}+${x.pts} 💗 · ${new Date(x.ts).toLocaleDateString('tr-TR')}</small></span></div>`).join('')}</div>` : '<div class="empty">Henüz hediye göndermedin.</div>')
      : list.length ? `<div class="am-grid">${list.slice(0, n).map(card).join('')}</div>${list.length > n ? '<button type="button" class="btn ghost" id="amMore" style="margin-top:12px;width:100%">Daha fazla göster</button>' : ''}`
        : `<div class="empty">${tab === 'kalp' ? 'Henüz kimseye hediye göndermedin. Bir kızla sohbet et, sohbette 🎁 Hediye ile gönder.' : 'Henüz kimse yok.'}</div>`;
    view.innerHTML = `<style>.ws-amor{--ws:#d6336c}.am-hero{background:linear-gradient(135deg,#5a0f2e,#d6336c 60%,#ff9eb5);color:#fff;border-radius:18px;padding:18px 16px;margin:12px 0}
      .am-hero h1{margin:0 0 4px;font-size:1.35rem;color:#fff}.am-hero p{margin:0;opacity:.92;color:#fff}
      .am-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:12px}
      .am-card{border-radius:18px;padding:14px;background:var(--card,#fff);border:1px solid rgba(214,51,108,.3);box-shadow:0 4px 18px rgba(214,51,108,.12)}
      .am-top{display:flex;gap:12px;align-items:center}.am-top>div{flex:1;min-width:0}.am-top>.ava{flex:none}.am-top b{display:block;font-size:1.05rem}.am-lv{display:block;opacity:.8}
      .am-bar{height:6px;border-radius:9px;background:rgba(214,51,108,.15);margin-top:6px;overflow:hidden}.am-bar i{display:block;height:100%;background:linear-gradient(90deg,#ff7aa2,#d6336c)}.am-sat i{background:linear-gradient(90deg,#ffd166,#06d6a0)}
      .am-wish{margin:10px 0;padding:10px 12px;border-radius:12px;background:rgba(214,51,108,.08)}.am-wish small{opacity:.75}.am-wish p{margin:0;font-style:italic}
      .am-act{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}</style>${AM_CSS}` + wsPage('amor', 'Carmen<i>Amor</i>', 'carmenamor.com', '#/booble', `
      ${wsTabs('amt', [['hepsi', '💘 Kızlar'], ['kalp', '💗 Kalplerim'], ['gecmis', '📜 Geçmiş']], tab)}
      ${body}
      <p class="am-mute" style="margin-top:12px">Kademeler: ${AM_LOVE.map(l => `${l[1]} ${l[2]} ${l[0]}`).join(' · ')}. Nasıl çalışır: 🧭 CarmenGuide → <a href="#/kitap/amor/0">💝 CarmenAmor Kitabı</a>.</p>`);
    view.querySelectorAll('[data-amt]').forEach(b => b.onclick = () => { ui.amT = b.dataset.amt; ui.amN = 24; renderAmor(); });
    const more = $('#amMore');
    if (more) more.onclick = () => { ui.amN = n + 24; renderAmor(); };
    view.onclick = ev => {
      const b = ev.target.closest('[data-amo]'), c = b && cmFind(b.dataset.amo);
      if (c) amOpen(c);
    };
  }

  /* 🏙️ CarmenCity (#/sehir, alt menü Şehir): kayıtlı karakterler mesleğine (Pools.jobGroupOf) ve saate göre yer değiştirir
   * (ccWhere: gündüz iş yeri, akşam Pub / Sahil / Sinema / Gazino / Lunapark, gece Gece Kulübü ya da ev; gece vardiyası / gece işi olanlar ters).
   * Boş saatlerdeki yer kişi + saat + gün ile seçilir (her gün biraz farklı). CC_B x/y eski düz haritadan kaldı; harita ve konumlar js/city.js'te */
  const CC_B = [
    { k: 'okul', ic: '🏫', n: 'Okul', x: 17, y: 39, c: '#ffb74d', d: ['kütüphanede 📚'] },
    { k: 'ofis', ic: '🏢', n: 'Ofis', x: 50, y: 39, c: '#64b5f6', d: ['toplantıda 💼'] },
    { k: 'hastane', ic: '🏥', n: 'Hastane', x: 83, y: 39, c: '#4db6ac', d: ['muayene oluyor 🩺'] },
    { k: 'kafe', ic: '☕', n: 'Kafe', x: 17, y: 56, c: '#a1887f', d: ['kahve içiyor ☕', 'kahvaltı yapıyor 🥐', 'kitap okuyor 📖', 'telefonla oynuyor 📱'] },
    { k: 'karakol', ic: '🚓', n: 'Karakol', x: 50, y: 56, c: '#7986cb', d: ['ifade veriyor 📝'] },
    { k: 'masaj', ic: '💆', n: 'Masaj Salonu', x: 82, y: 56, c: '#f06292', d: ['masaj yaptırıyor 💆', 'saunada ♨️', 'cilt bakımında 🧖‍♀️'] },
    { k: 'studyo', ic: '🎬', n: 'Stüdyo', x: 17, y: 73, c: '#ba68c8', d: ['çekim izliyor 🎥'] },
    { k: 'pub', ic: '🍺', n: 'Pub', x: 50, y: 73, c: '#ffd54f', d: ['bira içiyor 🍺', 'dart atıyor 🎯', 'barda sohbet ediyor 🍻', 'maç izliyor ⚽'] },
    { k: 'kulup', ic: '🪩', n: 'Gece Kulübü', x: 82, y: 73, c: '#9575cd', d: ['dans ediyor 💃', 'VIP locada 🥂', 'shot atıyor 🥃', 'barda flört ediyor 😏'] },
    { k: 'sahil', ic: '🏖️', n: 'Sahil', x: 50, y: 91, c: '#4fc3f7', d: ['güneşleniyor 👙', 'denize giriyor 🌊', 'kumsalda yürüyor 🐚', 'voleybol oynuyor 🏐'] },
    { k: 'park', ic: '🌳', n: 'Park', x: 17, y: 91, c: '#81c784', d: ['bankta oturuyor 🌳', 'yürüyüş yapıyor 🚶‍♀️', 'kuşları besliyor 🐦'] },
    { k: 'gazino', ic: '🎰', n: 'Gazino', d: ['rulet masasında 🎰', 'blackjack oynuyor 🃏', 'barda kokteyl içiyor 🍸', 'slot makinesinde 🎰'] },
    { k: 'oryantal', ic: '🪬', n: 'Oryantal Gazino', d: ['ön masada dansözü izliyor 💃', 'darbukaya el çırpıyor 🥁', 'nargile içiyor 💨', 'dansöze bahşiş sıkıştırıyor 💸'] },
    { k: 'sinema', ic: '🍿', n: 'Sinema', d: ['film izliyor 🍿', 'gişede bilet alıyor 🎟️'] },
    { k: 'lunapark', ic: '🎡', n: 'Lunapark', d: ['dönme dolapta 🎡', 'pamuk şeker yiyor 🍭', 'atlıkarıncada 🎠', 'atış poligonunda 🎯'] },
    { k: 'spor', ic: '🏋️', n: 'Spor Salonu', d: ['koşu bandında 🏃‍♀️', 'ağırlık çalışıyor 🏋️‍♀️', 'yoga dersinde 🧘‍♀️'] },
    { k: 'magaza', ic: '🛍️', n: 'AVM', d: ['alışverişte 🛍️', 'kabinde kıyafet deniyor 👗', 'iç çamaşırı reyonunda 👙'] }
  ];
  /* 🤱 evde emzirme molası: sütü olan (🍼 Süt ≥ 50 ya da hamile) karakter gündüz bazen evinde (ccWhere nurse → hanenin evi); yanına gidip
   * 💬 Sohbete geç → yeni sohbet onun evinde başlar, ilk mesajı emzirme teklifi, "evet" → Covered Nursing (th.botAsk istek) */
  const ccMilk = c => milkPct(c) >= 50 || !!(c.fields || {}).hamile;
  const CC_NURSE_HI = ['Hoş geldin 😊 göğüslerim doldu, tam emzirme molası veriyordum… gelir misin? 🧣🍼', 'Evde kimse yok, kapıyı kilitledim… koltuğa, yanıma gelir misin? 🤫🍼', 'Sütüm taşacak gibi, iyi ki geldin. Emzirme molası verelim mi? 🛋️🤱'];
  // min: şehirden gelirken şehir saati (dakika), yoksa h saat başı
  function ccNurse(c, h, min) {
    const ch = cmAdopt(c), now = Date.now(), t = newThread(ch, 'CarmenCity'), ev = allEvents().find(e => e.id === 'mvnu14cover'), m0 = min != null ? min : h * 60;
    msgsOf(t).push({ id: Store.uid(), from: 'sys', ts: now, text: `🕰️ ${String(Math.floor(m0 / 60) % 24).padStart(2, '0')}:${String(Math.floor(m0) % 60).padStart(2, '0')} · 🏠 Onun evinde · 🏙️ Şehirde karşılaştınız`, scene: { place: 'ev', icon: '🏠', name: 'Onun evinde', hint: 'Oturma odasında koltuk; perdeler yarı kapalı, ev sessiz.' } });
    msgsOf(t).push({ id: Store.uid(), from: 'her', ts: now + 1, text: pick(CC_NURSE_HI) });
    t.clock = { start: m0 - (+clockCfg().step || 0), done: 1 };
    if (ev) t.botAsk = { t: 'istek', w: 'emzir', ev: ev.id };
    save();
    location.hash = `#/chat/${t.id}`;
  }
  /* 🏘️ konut mahallesi (haritanın üstü): 5 ev + Apartman. ccHomes hane kurar: evli / Hotwife karakter kocasıyla yalnız yaşar, diğerleri
   * id sırasıyla tek, 2 ya da 3 kişilik ev arkadaşı olur. İlk hane'ler evlere (CC_HOUSES: 5 + batı/kuzey mahallesinde 12), kalanlar Apartman'ın dairelerine. ccWhere "evler" der, harita hanenin evine çevirir */
  const CC_HOMES = [{ k: 'ev1', ic: '🏠', n: 'Mavi Ev', x: 17, y: 8, c: '#90caf9' }, { k: 'ev2', ic: '🏡', n: 'Bahçeli Ev', x: 50, y: 8, c: '#a5d6a7' },
    { k: 'ev3', ic: '🏠', n: 'Kırmızı Ev', x: 83, y: 8, c: '#ef9a9a' }, { k: 'ev4', ic: '🏡', n: 'Köşk', x: 17, y: 22, c: '#ffe0b2' },
    { k: 'ev5', ic: '🏠', n: 'Müstakil Ev', x: 50, y: 22, c: '#ce93d8' }, { k: 'apt', ic: '🏢', n: 'Apartman', x: 83, y: 22, c: '#b0bec5' },
    // 🏘️ batı mahallesi + kuzey tepeleri: js/city.js HOME_X ile aynı anahtarlar (şehirde dolgu evlerden seçilir)
    ...[['ev6', 'Beyaz Villa'], ['ev7', 'Taş Ev'], ['ev8', 'Sarı Ev'], ['ev9', 'Yalı'], ['ev10', 'Bahçeli Villa'], ['ev11', 'Çatı Katı'], ['ev12', 'Mavi Panjurlu Ev'], ['ev13', 'Güllü Ev'],
      ['ev14', 'Ahşap Ev'], ['ev15', 'Tepe Evi'], ['ev16', 'Limon Ağaçlı Ev'], ['ev17', 'Kırmızı Kapılı Ev']].map(([k, n]) => ({ k, ic: '🏠', n }))].map(b => ({ ...b, home: true }));
  const CC_HOUSES = CC_HOMES.filter(h => h.k !== 'apt');
  const CC_HOME_D = ['evde dinleniyor 🛋️', 'dizi izliyor 📺', 'duşta 🚿', 'yemek yapıyor 🍳', 'aynada hazırlanıyor 💄'];
  const CC_KOCA_D = ['kocasıyla yemek yiyor 🍽️', 'kocasıyla dizi izliyor 📺', 'kocası maç izlerken telefonla yazışıyor 📱', 'kocasıyla kahve içiyor ☕', 'kocası duştayken aynada hazırlanıyor 💄'];
  const CC_TEK_D = ['evde tek başına, müziği açmış dans ediyor 💃', 'tek başına köpük banyosunda 🛁', 'evde yalnız, canı sıkılmış telefonla oynuyor 📱', 'kimse yok diye evde iç çamaşırıyla geziyor 🙈'];
  const CC_ROOM_D = ['ev arkadaşıyla film izliyor 🍿', 'ev arkadaşıyla dedikodu yapıyor 🛋️', 'ev arkadaşlarıyla yemek yapıyor 🍝', 'ev arkadaşının kıyafetini deniyor 👗'];
  const ccWed = c => !!((c.fields || {}).evli || (c.fields || {}).hotwife);
