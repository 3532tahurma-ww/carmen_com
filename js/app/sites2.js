  /* 🏠 Yaşam özelliği (traits.js 'living') = şehirdeki hanesi: 'koca' (💍 Evli / Hotwife), 'tek', 'ev' (ev arkadaşıyla).
   * setupLive özelliği ve Evli anahtarını eşitler: hangisi son değiştiyse o kazanır (c.live = son eşitlenen { w, t }) */
  const REL_WED = 'Relationship: Married';
  const LIVE_KOCA = 'Yaşam: Kocasıyla Yaşıyor', LIVE_K = { 'Tek Yaşıyor': 'tek', 'Ev Arkadaşıyla': 'ev', 'Kocasıyla Yaşıyor': 'koca' };
  const liveAuto = c => +sysHash(['ev', c.id]) % 10 < 4 ? 'Tek Yaşıyor' : 'Ev Arkadaşıyla';
  const liveOf = c => ccWed(c) ? 'koca' : ({ tek: 'tek', ev: 'ev' })[LIVE_K[cmTrait(c, 'Yaşam')]] || LIVE_K[liveAuto(c)];
  Stories.liveOf = c => c && c.id && byId(c.id) ? liveOf(c) : '';
  function setupLive() {
    let n = 0;
    chars().forEach(c => {
      // 💍 Relationship değiştiyse Evli anahtarı ona uyar (Married ↔ evli), ardından Yaşam aşağıda eşitlenir
      const r = cmTrait(c, 'Relationship'), L = c.live || {};
      if ((L.r == null ? r === 'Married' : r !== L.r) && (r === 'Married') !== ccWed(c)) {
        c.fields = { ...(c.fields || {}) };
        if (r === 'Married') c.fields.evli = true; else { delete c.fields.evli; delete c.fields.hotwife; }
      }
      const w = ccWed(c), t = cmTrait(c, 'Yaşam');
      let nt = t;
      if (L.w != null && w !== L.w) nt = w ? 'Kocasıyla Yaşıyor' : t === 'Kocasıyla Yaşıyor' ? liveAuto(c) : t;
      else if (L.t != null && t !== L.t && w && t !== 'Kocasıyla Yaşıyor') { c.fields = { ...(c.fields || {}) }; delete c.fields.evli; delete c.fields.hotwife; }
      else if (t === 'Kocasıyla Yaşıyor' && !w) c.fields = { ...(c.fields || {}), evli: true };
      else if (w) nt = 'Kocasıyla Yaşıyor';
      if (!LIVE_K[nt]) nt = liveAuto(c);
      if (nt !== t) c.traits = [...(c.traits || []).filter(x => !x.startsWith('Yaşam:')), 'Yaşam: ' + nt];
      // evliyse Married; evli değilken Married kalmışsa özellik kalkar
      let nr = cmTrait(c, 'Relationship');
      if (ccWed(c) ? nr && nr !== 'Married' : nr === 'Married') {
        nr = ccWed(c) ? 'Married' : '';
        c.traits = [...(c.traits || []).filter(x => !x.startsWith('Relationship:')), ...(nr ? ['Relationship: ' + nr] : [])];
      }
      const nl = { w: ccWed(c), t: nt, r: nr };
      if (L.w !== nl.w || L.t !== nl.t || L.r !== nl.r) { c.live = nl; n++; }
    });
    if (n) save();
  }
  function ccHomes(cs) {
    const hs = cs.filter(c => liveOf(c) === 'koca').map(c => ({ m: [c], koca: true }));
    cs.filter(c => liveOf(c) === 'tek').forEach(c => hs.push({ m: [c] }));
    // 👭 ev arkadaşıyla yaşayanlar 2–3'lü hane; arta kalan tek kişinin ev arkadaşı şehirde karakter olmayan biri (mate)
    const rest = cs.filter(c => liveOf(c) === 'ev').sort((a, b) => +sysHash(a.id) - +sysHash(b.id));
    for (let i = 0; i < rest.length;) { let n = +sysHash(['ev', rest[i].id]) % 2 ? 2 : 3; if (rest.length - i - n === 1) n = rest.length - i >= 4 ? 2 : rest.length - i; hs.push(rest.length - i === 1 ? { m: [rest[i]], mate: true } : { m: rest.slice(i, i + n) }); i += n; }
    hs.sort((a, b) => +sysHash(['hane', a.m[0].id]) - +sysHash(['hane', b.m[0].id]));
    const of = {};
    hs.forEach((h, i) => { const n = CC_HOUSES.length; h.k = i < n ? CC_HOUSES[i].k : 'apt'; h.flat = i < n ? 0 : i - n + 1; h.m.forEach(c => { of[c.id] = h; }); });
    return { hs, of };
  }
  // meslek grubu → iş yeri
  const CC_WORK = { saglik: 'hastane', egitim: 'okul', ogrenci: 'okul', ofis: 'ofis', teknoloji: 'ofis', sanat: 'studyo', sahne: 'studyo', guzellik: 'masaj', hizmet: 'kafe', guvenlik: 'karakol' };
  const ccRnd = (c, h, s) => +sysHash([c.id, h, Math.floor(Date.now() / 864e5), s]) % 100;
  // 📍 h saatinde nerede: { k: bina, doing: ne yapıyor, job: iş başında mı }
  function ccWhere(c, h) {
    const P = Stories.Pools || {}, j = String(c.job || '').toLocaleLowerCase('tr'), g = P.jobGroupOf ? P.jobGroupOf(c.job) : null;
    const night = /dansöz|oryantal/.test(j) ? 'oryantal' : /\bdj\b|barmen|dansçı|striptiz/.test(j) ? (/barmen/.test(j) ? 'pub' : 'kulup') : '';
    const shift = !night && g && g.id === 'saglik' && +sysHash(c.id) % 3 === 0;
    const r = ccRnd(c, h, 'w'), B = k => CC_B.find(b => b.k === k);
    const out = (k, job) => {
      const d = job ? (night ? [night === 'pub' ? 'bar arkasında kokteyl yapıyor 🍸' : night === 'oryantal' ? 'sahnede zilleriyle dans ediyor 💃' : 'sahnede, gece onun 🎧'] : (g && g.doing) || ['iş başında']) : k === 'evler' ? (h < 7 || h >= 23 ? ['uyuyor 😴'] : CC_HOME_D) : B(k).d;
      return { k, job: !!job, doing: d[ccRnd(c, h, 'd') % d.length] };
    };
    if (night) { if (h >= 21 || h < 4) return out(night, true); if (h < 12) return out('evler'); }
    else if (shift) { if (h >= 20 || h < 8) return out('hastane', true); if (h < 15) return out('evler'); }
    else if (g && CC_WORK[g.id] && (g.id === 'ogrenci' ? h >= 8 && h < 15 : h >= 9 && h < 17)) return out(CC_WORK[g.id], true);
    // boş zaman
    if (h < 3) return out(r < 30 ? 'kulup' : r < 40 ? 'gazino' : r < 48 ? 'pub' : 'evler');
    if (h < 7) return out('evler');
    if (h < 9) return out(r < 40 ? 'kafe' : r < 50 ? 'spor' : 'evler');
    if (h < 19 && ccMilk(c) && ccRnd(c, h, 'nu') < 35) return { k: 'evler', job: false, doing: '🤱 evde, koltukta emzirme molası', nurse: true };
    if (h < 17) return out(r < 26 ? 'sahil' : r < 44 ? 'kafe' : r < 54 ? 'masaj' : r < 64 ? 'magaza' : r < 72 ? 'spor' : r < 78 ? 'park' : 'evler');
    if (h < 19) return out(r < 28 ? 'sahil' : r < 42 ? 'kafe' : r < 50 ? 'masaj' : r < 62 ? 'lunapark' : r < 70 ? 'magaza' : 'evler');
    if (h < 23) return out(r < 26 ? 'pub' : r < 38 ? 'sinema' : r < 50 ? 'gazino' : r < 56 ? 'oryantal' : r < 62 && h < 22 ? 'lunapark' : r < 68 && h < 21 ? 'sahil' : 'evler');
    return out(r < 35 ? 'kulup' : r < 50 ? 'gazino' : r < 57 ? 'oryantal' : r < 64 ? 'pub' : 'evler');
  }
  // 📍 h saatinde herkes: [{ c, k (bina / hanenin evi), doing, job, nurse }]; evdeyse kocasıyla / ev arkadaşıyla yaptıkları da olur
  function ccPlan(cs, H, h) {
    const where = cs.map(c => { const w = ccWhere(c, h); if (w.k === 'evler') w.k = H.of[c.id].k; return { c, ...w }; });
    where.forEach(w => {
      const hn = H.of[w.c.id], night = h < 7 || h >= 23;
      if (w.k !== hn.k || night && hn.koca) { if (w.k === hn.k) w.doing = 'kocasının yanında uyuyor 😴'; return; }
      const mates = hn.m.filter(x => x !== w.c && where.find(y => y.c === x).k === hn.k), r = ccRnd(w.c, h, 'ev');
      if (hn.koca && r < 60) w.doing = CC_KOCA_D[r % CC_KOCA_D.length];
      else if (!night && (mates.length || hn.mate) && r < 50) w.doing = CC_ROOM_D[r % CC_ROOM_D.length];
      else if (!night && hn.m.length === 1 && !hn.koca && !hn.mate && r < 40) w.doing = CC_TEK_D[r % CC_TEK_D.length];
    });
    return where;
  }
  // 🗣️ ayaküstü tavlandı: yeni CarmenCity sohbeti tanıştığınız yerde ve saatte başlar, ilk mesajı o atar (yabancı ilan → cmAdopt ile kaydedilir)
  // cont: tanıdığınla son sohbetine devam (yoksa yeni); geçiş 📍 mekân kartı (places.js sahnesi) + "Şehirde karşılaştınız" satırıyla belli olur
  const CC_SCENE = { sahil: 'sahil', park: 'park', kafe: 'kafe', pub: 'bar', kulup: 'bar', gazino: 'bar', oryantal: 'dans', sinema: 'sinema', lunapark: 'lunapark', spor: 'spor', masaj: 'masaj-salonu',
    magaza: 'alisveris', otel: 'otel', okul: 'kampus', ofis: 'ofis', hastane: 'muayene-odasi', kilise: 'kilise' };
  // 🕰️ sohbet saatini şehir saatine eşitle: son mesajın saati = min (dakika); sohbetin kendi adımı (step / off) korunur
  function ccClock(t, min) {
    const n = msgsOf(t).filter(m => m.from !== 'sys').length, s = t.clock && t.clock.step !== '' && t.clock.step != null ? +t.clock.step : +clockCfg().step || 0;
    t.clock = Object.assign({}, t.clock, { start: min - s * n, done: n });
  }
  const hhmm = min => `${String(Math.floor(min / 60) % 24).padStart(2, '0')}:${String(Math.floor(min) % 60).padStart(2, '0')}`;
  function ccMeet(c, k, place, min, text, cont) {
    const ch = cmAdopt(c, 'city'), now = Date.now(), t = (cont && currentThread(ch)) || newThread(ch, 'CarmenCity');
    t.city = 1; // 📱 şehir telefonunda listelenir
    const pid = /^ev\d|^apt$|^benim$/.test(k || '') ? 'ev' : CC_SCENE[k], P = pid && (Stories.PLACES || []).find(p => p.id === pid);
    const hint = P && P.hints && P.hints.length ? pick(P.hints).replace(/\{o\}/g, ch.name.split(' ')[0]) : '';
    msgsOf(t).push({ id: Store.uid(), from: 'sys', ts: now, text: `🕰️ ${hhmm(min)} · ${place} · 🏙️ Şehirde karşılaştınız${hint ? ` · ${hint}` : ''}`,
      ...(P ? { scene: { place: P.id, icon: P.icon, name: P.name, hint } } : {}) });
    msgsOf(t).push({ id: Store.uid(), from: 'her', ts: now + 1, text });
    ccClock(t, min);
    save();
    location.hash = `#/chat/${t.id}`;
  }
  // 👥 eve iki kişi davet: ikisinin şehir grubu (varsa devam) evinde, ikisinin selamıyla başlar
  const CC_GRP_HI = [['Geldik 😊 {b} de benimle', 'Selam! {a} çok anlatmıştı seni 😏'], ['Kapını ikimiz çalıyoruz 👯', 'Umarım iki kişilik içki vardır 🍷'],
    ['{b}\'yi de getirdim, sorun olmaz değil mi? 😇', 'Evin güzelmiş… ikimize de yer var mı? 😏']];
  function ccMeetGroup(c1, c2, k, place, min) {
    const a = cmAdopt(c1, 'city'), b = cmAdopt(c2, 'city'), now = Date.now();
    let t = groups().find(g => !g.duo && !g.husb && g.gsrc === 'city' && g.members.length === 2 && g.members.includes(a.id) && g.members.includes(b.id));
    if (!t) { t = { id: Store.uid(), group: true, gsrc: 'city', members: [a.id, b.id], title: `🏡 ${a.name.split(' ')[0]} & ${b.name.split(' ')[0]}`, created: now, opened: 0 }; threads().push(t); }
    const P = (Stories.PLACES || []).find(p => p.id === 'ev'), f = s => s.replace(/\{a\}/g, a.name.split(' ')[0]).replace(/\{b\}/g, b.name.split(' ')[0]), [l1, l2] = pick(CC_GRP_HI);
    msgsOf(t).push({ id: Store.uid(), from: 'sys', ts: now, text: `🕰️ ${hhmm(min)} · ${place} · 👥 İkisini birden davet ettin`, ...(P ? { scene: { place: P.id, icon: P.icon, name: P.name, hint: '' } } : {}) });
    msgsOf(t).push({ id: Store.uid(), from: 'her', who: a.id, ts: now + 1, text: f(l1) }, { id: Store.uid(), from: 'her', who: b.id, ts: now + 2, text: f(l2) });
    knowLink(a, b);
    ccClock(t, min);
    save();
    location.hash = `#/chat/${t.id}`;
  }
  // 📱 şehir telefonu: şehirde başlayan sohbetler (t.city / 'CarmenCity') + şehir grupları, en yeni önce
  const ccChats = () => threads().filter(t => t.group ? t.gsrc === 'city' : (t.city || t.title === 'CarmenCity'))
    .sort((a, b) => activity(b) - activity(a)).slice(0, 40)
    .map(t => { const m = membersOf(t), l = lastOf(t); return { id: t.id, group: !!t.group, c: m[0] || GHOST, n: t.group ? t.title : (m[0] || GHOST).name, last: l ? String(l.text || '').slice(0, 70) : '', ts: activity(t), unread: l && l.from === 'her' && l.ts > (t.opened || 0) }; });
  // 🎭 kişilik özellikleri · 💞 tanışıklık (mesaj sayısı, evli mi) · 🪧 pano reklamları (siteler + carmen.com kızları)
  const ccPers = c => { const g = (T.groups || []).find(x => x.id === 'personality'), L = g ? g.items || g.values || [] : []; return (c.traits || []).filter(t => L.includes(t)); };
  // 💍 rel: profildeki Relationship (Single / Has Boyfriend / Married / Divorced; Evli anahtarı = Married), live: Yaşam (tek / ev / koca) — yabancılar için de
  const ccRel = c => { const wed = ccWed(c) || cmTrait(c, 'Relationship') === 'Married'; return { msgs: byId(c.id) ? msgCount(c) : 0, wed, rel: wed ? 'Married' : cmTrait(c, 'Relationship') || 'Single', live: liveOf(c) }; };
  const ccAds = () => [...netSites().map(s => ({ ic: s.ic, n: s.logo.replace(/<[^>]+>/g, ''), d: s.url, href: s.href })),
    ...cmAll().filter(x => x.photo && !byId(x.id)).slice(0, 12).map(x => ({ ic: '🌹', n: `${x.name.split(' ')[0]}${x.age ? `, ${x.age}` : ''}`, d: 'carmen.com · şimdi müsait', href: `#/carmen/${x.id}`, photo: x.photo }))];
  // 🧴 ten: profil kartındaki Ten değeriyle aynı (ek alan > Skin Tone > id'ye göre rastgele)
  const ccSkin = c => cmFields(c).Ten || CM_SKIN[cmTrait(c, 'Skin Tone')] || cmLookV(c, 'skin', CM_SKIN) || cmPick(c, 'te', ['Beyaz', 'Buğday', 'Bronz', 'Esmer', 'Porselen']);
  /* 👗 şehirde üstündekiler: iş başındaysa meslek kıyafeti, yoksa mekâna göre (plajda mayo, kulüpte mini elbise, evde şort…); kişi + saat sabit */
  const CC_JOB_WEAR = { saglik: '🥼 Beyaz önlük · 🩺 steteskop', egitim: '👔 Gömlek · 👗 kalem etek', ogrenci: '🎒 Kot · 👚 crop top', ofis: '👔 Gömlek · 👗 kalem etek · 👠 stiletto', teknoloji: '👕 Tişört · 👖 kot',
    sanat: '🎨 Tulum', sahne: '✨ Sahne kostümü', guzellik: '🥼 Masöz önlüğü', hizmet: '👚 Garson önlüğü', guvenlik: '👮‍♀️ Polis üniforması' };
  const CC_WEAR = {
    sahil: ['👙 Bikini', '🩱 Tek parça mayo', '👙 Bikini · 🥻 pareo', '👙 İp bikini · 👒 hasır şapka'],
    lunapark: ['🩳 Kot şort · 👚 crop top', '👗 Yazlık elbise', '👖 Kot · 👕 tişört'],
    park: ['🩳 Tayt · 👕 bol tişört', '👗 Yazlık elbise', '👖 Kot · 👚 bluz'],
    spor: ['🩳 Tayt · 🎽 spor sütyeni', '🩳 Şort · 🎽 atlet'],
    masaj: ['🧖‍♀️ Bornoz', '🧺 Sadece havlu'],
    kulup: ['👗 Mini elbise · 👠 topuklu', '✨ Payetli elbise', '🖤 Deri etek · 👚 crop top'],
    gazino: ['👗 Saten gece elbisesi', '💃 Yırtmaçlı kırmızı elbise', '🖤 Siyah kokteyl elbisesi'],
    oryantal: ['🪙 Pullu kalça şalı · 💎 payetli sütyen', '👗 Yırtmaçlı baladi elbisesi', '🌫️ Tül etek · 🪬 göbek zinciri'],
    pub: ['👖 Kot · 👚 askılı bluz', '🧥 Deri ceket · 👖 kot'],
    sinema: ['👖 Kot · 🧥 hırka', '👗 Kısa elbise'],
    kafe: ['👖 Kot · 👚 bluz', '👗 Çiçekli elbise'],
    magaza: ['👗 Kısa elbise · 👜 çanta', '👖 Kot · 👚 bluz'],
    ev: ['🩳 Şort · 👕 tişört', '👘 Sabahlık', '🩲 Sadece iç çamaşırı'],
    gece: ['🌙 Saten gecelik', '🩳 Pijama şort · 👚 atlet'],
    sokak: ['👖 Kot · 👚 bluz', '👗 Kısa elbise', '🩳 Şort · 👕 tişört']
  };
  function ccWear(c, k, job, h) {
    const g = job && Stories.Pools && Stories.Pools.jobGroupOf ? Stories.Pools.jobGroupOf(c.job) : null, j = String(c.job || '').toLocaleLowerCase('tr');
    if (job && /\bdj\b|dansçı|striptiz/.test(j)) return '✨ Sahne kostümü';
    if (job && /barmen/.test(j)) return '🖤 Siyah gömlek · 🍸 bar önlüğü';
    if (job && g && CC_JOB_WEAR[g.id]) return CC_JOB_WEAR[g.id];
    const home = /^ev\d|^apt$/.test(k || ''), L = home ? (h < 7 || h >= 23 ? CC_WEAR.gece : CC_WEAR.ev) : CC_WEAR[k] || CC_WEAR.sokak;
    return L[ccRnd(c, h, 'wear') % L.length];
  }
  // 📏 kıyafetin yanında bedenleri (profil kartındaki gibi): 🍒 göğüs + kupa, 🍑 kalça
  // 📏 boy: profil kartındaki gibi (ek alan Boy > Height özelliği > id'ye göre)
  const ccHeight = c => { const fh = parseInt(cmFields(c).Boy, 10), hr = CM_HEIGHT[cmTrait(c, 'Height') || cmLookV(c, 'height', Object.keys(CM_HEIGHT))]; return fh > 0 ? fh : hr ? hr[0] + cmNum(c, 'boy', hr[1]) : 155 + cmNum(c, 'boy', 26); };
  const ccSize = c => { const b = +cmTrait(c, 'Boob Size') || 0, t = cmTrait(c, 'Butt Size'), lg = cmLegs(c), ws = cmWaist(c);
    return [`📏 ${ccHeight(c)} cm`, b && `🍒 ${b} ${CM_CUP[b] || ''}`.trim(), t && `🍑 ${t}`].filter(Boolean).join(' · ') + `\n💇‍♀️ ${cmHairC(c)} · ✂️ ${cmHlen(c)}` + ((lg || ws) ? '\n' + [lg && `🦵 ${lg}`, ws && `⏳ ${ws}`].filter(Boolean).join(' · ') : ''); };
  // 🏙️ alt menüdeki Şehir sekmesi: canlı harita js/city.js (Stories.City); burası sadece veriyi ve sohbete geçişi verir
  function renderCity() {
    view.innerHTML = '<div class="city" id="city"></div>';
    setupLive();
    const cs = chars(), H = ccHomes(cs), doing = k => { const d = (CC_B.find(b => b.k === k) || {}).d || ['geziniyor 🚶‍♀️']; return d[Math.floor(Math.random() * d.length)]; };
    Stories.City.mount($('#city'), { chars: () => cs, homes: () => H, plan: h => ccPlan(cs, H, h), strangers: () => cmAll().filter(x => !byId(x.id)), doing, meet: ccMeet, chats: ccChats, meetGroup: ccMeetGroup, skin: ccSkin, wear: ccWear, size: ccSize, pers: ccPers, rel: ccRel, ads: ccAds,
      wx: () => c3Wx(), zone: c3Zone, shift: c3Shift, skip: c3CitySkip, quest: hkCity, questIn: hkCityIn, questGo: hkCityGo,
      textAt: (c, min) => { const t = currentThread(c) || newThread(c); ccClock(t, min); save(); location.hash = `#/chat/${t.id}`; },
      avatar, esc, byId, openChat, ccNurse, notify, user: () => S().user, party: renderParty });
  }
  /* 💬 Confessly (#/itiraf): hepsi aldatma temalı, ultra fantezili; kadın ve erkek, kısa ve uzun isimsiz itiraflar (CF_POOL).
   * Sıra her açılışta karışık; 🎲 yeniden karıştırır, 🔥😂😳 tepkiler bu açılışlık (ui.cfReact) */
  const CF_POOL = [
    ['k', 'Kocam alt kattaki salonda maç izlerken ben üst katta, onun en yakın arkadaşının kucağındaydım. Her gol sesinde biz de bağırdık; kimse fark etmedi. Kocam o maçı "hayatımın en heyecanlı maçı" diye anlatıyor. Bence de ⚽🔥'],
    ['e', 'Nişanlımla düğün davetiyelerini seçmeye gittik. Matbaadaki kızla göz göze geldik. Nişanlım fontlara bakarken ben arka odada kâğıt kalitesini "test ediyordum". Davetiyeler çok güzel oldu bu arada 💌'],
    ['k', 'Sevgilim "bu hafta sonu iş seyahatim var" dedi. Ben de "benim de" dedim. Aynı otelde, aynı katta, yan yana odalarda başka insanlarla kalmışız. Kahvaltıda karşılaştık. İkimiz de hiçbir şey demedik. Hâlâ beraberiz 🏨😶'],
    ['e', 'Karım yoga hocasıyla, ben yoga hocasının karısıyla. Dört kişilik bir yalan zinciri. Yılbaşını beraber geçirdik, dördümüz de çok mutlu göründük 🧘‍♀️🎄'],
    ['k', 'Kocamın patronunu yemeğe davet ettik. Kocam şarap almaya markete inince patron masanın altından ayağımı buldu. Kocam döndüğünde tatlıyı ben servis etmiştim; patron "bu evin her şeyi çok lezzetli" dedi. Kocam terfi aldı 🍷'],
    ['e', 'Kız arkadaşımın ikiz kardeşiyle yattım. Bilerek. Kız arkadaşım hâlâ bilmiyor; ikizi her bayram bana göz kırpıyor 👯‍♀️'],
    ['k', 'Kısa: Nişan yüzüğümü çıkarıp çantama koyduğum ilk gece, hayatımın en iyi gecesiydi 💍'],
    ['e', 'Kısa: "Toplantıdayım" diye yazdım. Toplantı odasındaydım. Ama toplantı değildi 💼'],
    ['k', 'Düğünümden bir gece önce bekârlığa veda partisinde striptizci geldi. Herkes güldü, ben gülmedim. Ertesi gün gelinliğimin altında onun telefon numarası yazılıydı, ön kısmımda. Nikah memuru imzamı sorduğunda elim titriyordu, başka sebepten 👰'],
    ['e', 'Karım hamileyken ebe hemşireyle… biliyorum, cehennemde yerim hazır. Ama hemşire de evli çıktı, kocası da doğumhanede bizimle beraber bekledi. Dördümüz kahve içtik. Kimse kimseye bakamadı ☕'],
    ['k', 'Kocam beni her sabah 7\'de öperek işe gidiyor. 7.15\'te kapı tekrar çalıyor. Komşu kapıcı değil, ama bende anahtarı var 🔑'],
    ['e', 'Sevgilim duşta şarkı söylerken ben onun kız kardeşiyle mutfakta öpüşüyordum. Şarkı bitince durduk. Şimdi sevgilim duşta hep uzun şarkılar söylüyor; fark ettiğini düşünüyorum ve devam etmemizi istiyor gibi 🚿🎶'],
    ['k', 'Kısa: Kocamın adını bağırmam gereken yerde başka bir isim bağırdım. Kocam "o kim?" dedi. "Bir dizi karakteri" dedim. Dizi yok 📺'],
    ['e', 'Kısa: Evlilik yıldönümü hediyesini alırken kasiyer kızla tuvalette… hediye çok beğenildi 🎁'],
    ['k', 'Cadılar bayramında kocamla ikimiz de maskeli partiye gittik. Ben kedi kostümündeydim, o vampir. Gece boyu başka bir vampirle öpüştüm. Eve dönünce anladım: kocamın kostümü kırmızı pelerinliydi, benimki siyah pelerinli birini öpmüştü. Kocam da o gece bir kediyle öpüşmüş, ama ben değilmişim 🎭🐱🧛'],
    ['e', 'Sevgilimle çiftler terapisine gidiyoruz. Terapistle ben, seanslar arasında çiftler terapisi yapıyoruz. Sevgilim "çok ilerleme kaydettik" diyor. Kaydettik 🛋️'],
    ['k', 'Eşimle tatildeyken otelin animatörü beni gece yarısı aqua parkın kaydırağına çıkardı. Eşim balkondan "nerdesin?" diye mesaj attı. "Yüzüyorum" yazdım. Teknik olarak doğruydu 🌊'],
    ['e', 'Karımın en yakın arkadaşı bana "senin karın çok şanslı" dedi. Sonra o şansı bir öğleden sonralığına ödünç aldı. Karım akşam ona "bugün çok parlıyorsun" dedi ✨'],
    ['k', 'Kısa: Kocam beni yatakta hiç bu kadar mutlu görmemiş. Haklı. Görmedi 😏'],
    ['e', 'Kısa: Aldattığım gece eve çiçekle geldim. Karım ağladı. Mutluluktan. Ben de ağladım. Başka sebepten 💐'],
    ['k', 'Nişanlım beni sürpriz yapmak için işyerime geldi. Sürpriz olan oydu: masamın altında stajyer vardı. Nişanlım çiçeği masaya bıraktı, "yoğunsun herhalde" dedi ve gitti. Stajyer hâlâ o çiçeği saklıyor 🌹'],
    ['e', 'Karım Paris\'e anne babasını görmeye gittiğinde ben de Paris\'e gittim. Aynı uçak, iki sıra arkada, yanımda başka bir kadın. Karım bir kez bile dönüp bakmadı. Eyfel kulesinin dibinde birbirimize el salladık bile, uzaktan 🗼'],
    ['k', 'Kocamın doktoruyla muayene sırasında göz göze geldik. Şimdi kocam her ay kontrole gidiyor, ben de ona "eşlik ediyorum". Doktor her seferinde "sizi bekleme salonunda bekletmeyeyim" diyor ve beni başka odaya alıyor 🩺'],
    ['e', 'Kısa: Karım "kiminle konuşuyorsun?" dedi. "Annemle" dedim. Annem 3 yıldır tatilde değil 📱'],
    ['k', 'Kısa: Evlilik yüzüğüm onun parmağında kaldı, kendisininki benim çantamda. İkimizin de eşi fark etmedi 💍💍'],
    ['e', 'Ben ve karım swinger partiye gitmeyi konuştuk. Ben gittim. Karım gelmedi; çünkü o başka bir swinger partisindeymiş. Kapıda karşılaştık. Ev sahibi "ikiniz de mi buradasınız?" diye sevindi. O gece hiç konuşmadık ama çok… eğlendik 🎉'],
    ['k', 'Kocam için kırmızı iç çamaşırı aldım. Kocam yorgundu, uyudu. Yan daire de uyumuyordu. İç çamaşırı boşa gitmedi ❤️'],
    ['e', 'Sevgilim bana sürpriz doğum günü partisi hazırlamış. Ben ise partiye 2 saat geç geldim çünkü pastacı kızla pastayı "test ediyorduk". Pastada mum yerine onun ruj izi vardı, kimse anlamadı 🎂'],
    ['k', 'Kocam beni otele kendi bıraktı. Odaya çıkmadan alnımdan öptü, "her şeyi anlatacaksın" dedi. Eve döndüğümde kapıda bekliyordu 💍'],
    ['k', 'Alyansımı hiç çıkarmıyorum. Onunla olan adam yüzüğe bakınca daha da heyecanlanıyor, kocam da bunu duyunca 🐂'],
    ['k', 'Kocam köşedeki koltukta oturuyordu. Yatakta başkasının altındayken gözlerim hep ondaydı; bu kadar âşık hissetmemiştim 🪑'],
    ['e', 'Evli bir kadınla görüşüyorum, kocası da biliyor. Geçen hafta bana "iyi baktın ona, teşekkürler" diye mesaj attı. Ne cevap vereceğimi bilemedim 💌'],
    ['k', 'Kimse bilmiyor, kocam da. Yatakta alyansım parmağımdayken başkasının adını fısıldadım. Bir de onun izni olsaydı bu kadar heyecanlı olur muydu, bilmiyorum 🐍'],
    ['k', 'Bir gecede iki ayrı erkekle aynı restoranda, iki ayrı masada yemek yedim. Tuvalete gidiyorum diyerek masa değiştirdim. İkisi de tatlıyı ısmarladı. Gece ikisiyle de… sıralı 🍝🍝'],
    ['e', 'Kısa: Karımın kuzeniyle düğünümde dans ettim. Sadece dans değildi 💃'],
    ['k', 'Kocam beni uyurken izlemeyi seviyor. Ben de uyuyor gibi yapıp telefonun altından başkasına mesaj atmayı seviyorum. Sabah "çok huzurlu uyuyordun" diyor. Çok huzursuzdum aslında 😈'],
    ['e', 'Evlendiğimiz otelde, düğün gecesi, karım duştayken resepsiyondaki kız oda servisini getirdi. Şampanya ve iki kadeh. Biri onun için değildi 🥂'],
    ['k', 'Nişanlımla gelinlik provasına gittim. Terzi ölçü alırken o kadar uzun sürdü ki nişanlım dışarıda iki kahve içti. Gelinlik mükemmel oturdu; terzi her santimini biliyor 👗'],
    ['e', 'Kısa: Kayınpederimin sekreteri, kayınpederimin masasında. Ben de oradaydım. Kayınpederim tatildeydi 🗂️'],
    ['k', 'Sevgilim spor salonuna beni sürpriz yapmak için geldi. Personal trainer\'ım beni o sırada "esnetiyordu". Sevgilim "çok terlemişsin" dedi, ben "bugün bacak günüydü" dedim. Bacak günüydü gerçekten 🏋️'],
    ['e', 'Karımla evlilik yeminlerimizi yenilemek için adaya gittik. Törende yemin ederken gözüm nedimedeydi. Tören bittiğinde nedimeyle yemin bozduk, karımla yemin yeniledik. Aynı gün, aynı ada 🏝️'],
    ['k', 'Kısa: Kocam beni "en sadık kadın" diye arkadaşlarına övüyor. Arkadaşlarından üçü buna gülmemek için kendini zor tutuyor 😇'],
    ['e', 'Kısa: Ofis partisinde müdürümüzün karısı bana "kocam hiç bu kadar eğlenceli değil" dedi. Fotokopi odasında bunu kanıtladım 📠'],
    ['k', 'Komşumla aramızda sadece bir duvar var. Kocam işe gidince duvarın iki tarafından aynı anda vuruşlar başlıyor. Kocam akşam "komşu yine tadilat mı yapıyor?" diye soruyor. Evet, kocacım. Her gün 🔨'],
    ['e', 'Kız arkadaşımla birlikte yaşıyoruz. Kız arkadaşımın en yakın arkadaşı bizde kalmaya geldi, kanepede yattı. Üç gece boyunca kanepe hiç yalnız kalmadı. Kız arkadaşım dördüncü gün "kanepe neden gıcırdıyor?" diye sordu. "Eski" dedim 🛋️'],
    ['k', 'Kocamla Kapadokya\'da balon turuna çıktık. Balon pilotu bir sonraki turu "özel" yapmayı teklif etti. Kocam otelde uyurken gün doğumunda gökyüzünde iki kişiydik. Kocam fotoğraflarıma bakıp "yalnız mı çıktın?" dedi. Yalnız değildim, ama yerden çok yüksekteydim 🎈'],
    ['e', 'Kısa: Karım beni aradı, "neredesin?" dedi. "Trafikte" dedim. Arabanın arka koltuğundaydım, araba park hâlindeydi 🚗'],
    ['k', 'Kısa: Evliliğimizin 10. yılında kocama bir sırrımı söyledim. Doğru olanı değil 🙊'],
    ['e', 'Nişanlım yurt dışında master yaparken onun ev arkadaşı bana nişanlımın eşyalarını göndermek için geldi. Kutu bantlamamız 4 saat sürdü. Kutu yine de eksik gitti; içinden bir tanga eksikti, bende kaldı 📦'],
    ['k', 'Ben bir uzay istasyonunda olduğumu hayal ederek kocamla sevişiyordum. Sonra gerçek oldu: kocamın uzay mühendisi arkadaşı bizi simülatöre götürdü. Kocam kontrol odasındaydı, ben ve arkadaşı yerçekimsiz kabinde. "Uçuş" 40 dakika sürdü. Kocam "çok mutlu görünüyorsun" dedi 🚀'],
    ['e', 'Kısa: Karımın kardeşinin düğününde gelinin annesiyle… evet. Kayınvalidemin kız kardeşiyle 🙈'],
    ['k', 'Kocamı 15 yıldır aldatıyorum. Aynı adamla. O adam da karısını 15 yıldır benimle aldatıyor. Her yıl aynı gün, aynı otelde yıldönümümüzü kutluyoruz. Bazen düşünüyorum, asıl evliliğim hangisi? 🗓️'],
    ['e', 'Kız arkadaşım beni deniz kızı fantezisi yaparken yakalayacaktı. Ama o sırada havuzda başka bir deniz kızı vardı, kuyruğu gerçek değildi tabii. Kız arkadaşım "havuz neden bu kadar köpüklü?" diye sordu. Köpük banyosu yaptım dedim 🧜‍♀️'],
    ['k', 'Kısa: Kocam "sen bensiz ne yapardın?" diye sordu. Söyleyemedim, ama dün yaptım 😌'],
    ['e', 'Kısa: Gece vardiyası diye söylediğim her gece, gerçekten çok yoruldum 🌙'],
    ['k', 'Kocamın kız kardeşinin kocası… aileden biri gibi olduk. Bayram sofralarında ayaklarımız masanın altında, ellerimiz baklava tepsisinde. Kayınvalidem "ne güzel anlaşıyorsunuz" diyor. Çok iyi anlaşıyoruz anne 🥮'],
    ['e', 'Karımla beraber tango kursuna yazıldık. Hocamız karıma çok yakın durup "tangoda üç kişi olmaz" dedi. Ben de o hafta salsa hocasıyla özel derse başladım. Şimdi ikimiz de çok iyi dans ediyoruz, ama birbirimizle değil 💃🕺'],
    ['k', 'Kısa: Kocamın kravatını takan başka bir adamla yattım. Kocam o kravatı aradı, hâlâ arıyor 👔'],
    ['e', 'Kısa: Ben evli değilim. Ama yattığım kadınların hepsi evliydi. Ben bir hizmetim 😏'],
    ['k', 'Eşim bana "dışarıda biri var mı?" diye sordu. "Dışarıda yok" dedim. İçeride vardı, gardırobun içinde. Eşim duşa girince gardırop açıldı ve hayatımın en hızlı veda öpücüğü oldu 🚪'],
    ['e', 'Kısa: Balayında karım uyurken otelin spa\'sındaki masözle masaj masasında… masaj gerçekten rahatlatıcıydı 💆'],
    ['k', 'Sevgilimin doğum günü için onun en sevdiği şarkıcıyı özel konsere davet ettim. Konserden sonra şarkıcı beni kulise çağırdı. Sevgilim sahnede bana el sallarken ben kuliste şarkıcının mikrofonuyla… başka bir şarkı söylüyordum 🎤'],
    ['e', 'Kısa: "Bir daha olmayacak" dedik. Bu 47. "bir daha olmayacak"tı 🔁'],
    ['k', 'Kısa: Kocamın işe geç kaldığı her sabah, ben erken kalkıyorum. Komşu da 🌅']
  ];
  const cfAgeOf = i => 19 + (+sysHash('cfa' + i) % 27);
  function renderConfess() {
    if (!ui.cfOrder || ui.cfOrder.length !== CF_POOL.length) ui.cfOrder = sample(CF_POOL.map((_, i) => i), CF_POOL.length);
    const f = ['mine', 'k', 'e', 'long', 'short'].includes(ui.cfF) ? ui.cfF : 'all', R = ui.cfReact = ui.cfReact || {}, n = ui.cfN || 20, mine = S().myConfess || [];
    const long = i => CF_POOL[i][1].length > 110;
    const ids = ui.cfOrder.filter(i => f === 'all' || (f === 'long' ? long(i) : f === 'short' ? !long(i) : CF_POOL[i][0] === f));
    const cnt = (i, k) => 3 + (+sysHash(`cf${k}${i}`) % 240) + ((R[i] || {})[k] ? 1 : 0);
    view.innerHTML = wsPage('conf', 'Confess<i>ly</i>', 'confessly.com', '#/booble', `
      <div class="ws-hero"><h1>Kimse bilmeyecek… 🤫</h1><p>${CF_POOL.length + mine.length} aldatma itirafı · isim yok, yargı yok</p></div>
      <form class="ws-sec cf-write" id="cfWrite"><h3>✍️ Sen de itiraf et</h3>
        <textarea id="cfText" rows="3" maxlength="800" placeholder="Kimse bilmeyecek… ne yaptın? 🤫" required></textarea>
        <div class="cf-wr"><select id="cfG"><option value="k">👩 Kadın</option><option value="e">👨 Erkek</option></select><input id="cfAge" type="number" min="18" max="99" placeholder="Yaş"><button type="submit" class="btn primary sm">Paylaş</button></div></form>
      ${wsTabs('cff', [['all', 'Hepsi'], ['mine', `✍️ Benimkiler · ${mine.length}`], ['k', '👩 Kadınlar'], ['e', '👨 Erkekler'], ['long', '📜 Uzun'], ['short', '⚡ Kısa']], f)}
      ${f === 'all' || f === 'mine' ? `<div class="ws-list">${mine.map(m => `<article class="cf-card cf-${m.g} cf-mine">
        <div class="cf-h"><span class="cf-anon">✍️</span><b>Senin itirafın</b><small>${m.g === 'k' ? '👩 Kadın' : '👨 Erkek'}${m.age ? ', ' + esc(m.age) : ''} · ${fmtTime(m.ts)}</small><button type="button" class="cf-del" data-cfdel="${esc(m.id)}" aria-label="Sil">🗑</button></div>
        <p>“${esc(m.t)}”</p></article>`).join('')}</div>` : ''}
      ${f === 'mine' ? (mine.length ? '' : '<div class="cm-empty">Henüz itirafın yok; yukarıdan yaz 🤫</div>') : `<div class="ws-list">${ids.slice(0, n).map(i => { const [g, t] = CF_POOL[i]; return `<article class="cf-card cf-${g}">
        <div class="cf-h"><span class="cf-anon">🎭</span><b>Anonim</b><small>${g === 'k' ? '👩 Kadın' : '👨 Erkek'}, ${cfAgeOf(i)} · ${1 + (+sysHash('cfh' + i) % 47)} saat önce</small></div>
        <p>“${esc(t.replace(/^Kısa:\s*/, ''))}”</p>
        <div class="cf-re">${[['fire', '🔥'], ['lol', '😂'], ['wow', '😳']].map(([k, e]) => `<button type="button" class="${(R[i] || {})[k] ? 'on' : ''}" data-cfr="${i}:${k}">${e} ${cnt(i, k)}</button>`).join('')}</div></article>`; }).join('')}</div>
      <div class="ws-btns cf-more">${ids.length > n ? '<button type="button" class="btn ghost" data-cfm="more">⬇️ Daha fazla</button>' : ''}<button type="button" class="btn primary" data-cfm="mix">🎲 Karıştır</button></div>`}`);
    $('#cfWrite').onsubmit = e => {
      e.preventDefault();
      const t = $('#cfText').value.trim();
      if (!t) return;
      S().myConfess = [{ id: Store.uid(), g: $('#cfG').value, age: $('#cfAge').value, t, ts: Date.now() }, ...mine];
      save();
      sfx('match');
      renderConfess();
    };
    view.querySelectorAll('[data-cfdel]').forEach(b => b.onclick = () => { if (!confirm('İtirafın silinsin mi?')) return; S().myConfess = mine.filter(m => m.id !== b.dataset.cfdel); save(); renderConfess(); });
    view.querySelectorAll('[data-cff]').forEach(b => b.onclick = () => { ui.cfF = b.dataset.cff; ui.cfN = 20; renderConfess(); });
    view.querySelectorAll('[data-cfr]').forEach(b => b.onclick = () => {
      const [i, k] = b.dataset.cfr.split(':'), r = R[i] = R[i] || {};
      r[k] = !r[k];
      b.classList.toggle('on', r[k]);
      b.textContent = `${{ fire: '🔥', lol: '😂', wow: '😳' }[k]} ${cnt(+i, k)}`;
    });
    view.querySelectorAll('[data-cfm]').forEach(b => b.onclick = () => {
      if (b.dataset.cfm === 'more') ui.cfN = n + 20;
      else { ui.cfOrder = null; ui.cfN = 20; window.scrollTo(0, 0); }
      renderConfess();
    });
  }

  /* ✨ CarmenCreative (#/creative): yeni olay / pozisyon fikirleri. Her olayın altı mercekten (mekan, tempo, duyular, rol, açı, oyun kuralı)
   * türevleri + aynı kategoriden bir 🔀 zincir; 💡 yepyeni fikirler; 🎲 fikir makinesi. ➕ türevi Monia'ya yeni olay olarak ekler (aynı kategori) */
  const CR_LENS = [
    { k: 'yer', ic: '📍', l: 'Mekan', v: [['Duşta', 'Su sesi, buğulu cam, kaygan zemin: aynı hareket ıslak ve sıcak.'], ['Mutfak tezgahında', 'Yükseklik değişir; tezgah destek olur, kahve soğur.'], ['Aynanın önünde', 'İkiniz de kendinizi izlersiniz; göz göze ama aynadan.'], ['Arabada', 'Dar alan, buğulanan camlar, yakalanma riski.'], ['Balkonda', 'Gece havası, şehir ışıkları; sessiz kalmak zorunda.'], ['Yatağın kenarında', 'Biri ayakta biri yatakta: açı ve derinlik değişir.'], ['Kanepede', 'Kolçak destek, minder altta; rahat ev hali.'], ['Otel penceresinde', 'Perde aralık, aşağıda şehir; CarmenStay rezervasyonuyla birleşir.']] },
    { k: 'tempo', ic: '⏱️', l: 'Tempo', v: [['Yavaş çekim', 'Her hareket iki kat yavaş; sabır oyunu.'], ['Sert ve hızlı', 'Kısa, yoğun, nefes nefese.'], ['Edging', 'Doruğa yaklaşınca durur, sonra yeniden başlar.'], ['Ritim değiştiren', 'Üç yavaş, bir sert; sayıyı o tutar.'], ['Zamanlı', 'Beş dakikanız var; alarm kurulu.']] },
    { k: 'his', ic: '🙈', l: 'Duyular', v: [['Gözler bağlı', 'Görmeden; her dokunuş sürpriz.'], ['Eller bağlı', 'Biri yönetir, diğeri teslim olur.'], ['Buzla', 'Sıcak ten, soğuk buz; ürperti.'], ['Yağ masajıyla', 'Kaygan, uzun dokunuşlarla başlar.'], ['Karanlıkta', 'Sadece sesler ve nefesler.'], ['Kulaklıkla müzik', 'Onun ritmi şarkının ritmi olur.']] },
    { k: 'rol', ic: '🎭', l: 'Rol', v: [['Patron ve sekreter', 'Toplantı arası, kapı kilitli.'], ['Yabancılar', 'Barda tanıştınız, isim bile bilmiyorsunuz.'], ['Doktor muayenesi', '"Derin nefes alın… şimdi tutun."'], ['Yeni komşu', 'Şeker istemeye geldi, kalmaya karar verdi.'], ['Gizli', 'Kocası yan odada; ses çıkarmak yasak.'], ['Masöz', 'Masaj masasında başlar, masada biter.']] },
    { k: 'yon', ic: '🔄', l: 'Açı', v: [['Ters', 'Yönü çevir: yüz yüze yerine sırt dönük ya da tersi.'], ['Ayakta', 'Aynı hareket ayakta, duvara yaslanarak.'], ['Yan yatarak', 'Yorulmadan, uzun süre; kaşık sıcaklığı.'], ['Bacak omuzda', 'Açı dikleşir, derinlik artar.'], ['Yastıkla', 'Kalçanın altına yastık: açı değişir.'], ['Kucakta', 'Kucağında, kolları boynunda.']] },
    { k: 'kural', ic: '🎲', l: 'Oyun kuralı', v: [['Sessiz', 'Komşular duymasın; ses çıkaran kaybeder.'], ['O yönetir', 'Bütün kararlar onun; sen sadece "evet" dersin.'], ['Eller yasak', 'Eller arkada; sadece bedenle.'], ['Anlatarak', 'Her şeyi anlatır: ne yaptığını, ne hissettiğini.'], ['Kameraya karşı', 'Telefon kaydediyor (ya da öyle sanıyor).'], ['Zarla', 'Zar ne derse: 1-2 yavaş, 3-4 sert, 5-6 pozisyon değiştir.']] }
  ];
  const CR_IDEAS = [
    ['🪞', 'Mirror Tease', 'Aynanın önünde soyunur; sadece aynadan bakmana izin verir.'], ['📞', 'Phone Call', 'O telefonda konuşurken devam; sesini titretmeden cevap vermeye çalışır.'],
    ['🧊', 'Ice Play', 'Ağzında buz, boynundan aşağı iz bırakır.'], ['🕯️', 'Candle Wax', 'Masaj mumu; ılık damlalar sırtına.'],
    ['🎧', 'Silent Disco', 'İkinizin kulağında aynı şarkı; ritmi şarkı belirler.'], ['🚿', 'Shower Wall', 'Duş camına yaslanır, su sesi her şeyi örter.'],
    ['🪑', 'Chair Ride', 'Sandalyede kucağına oturur; sandalye gıcırdar.'], ['🍓', 'Food Play', 'Çilek, krema, çikolata; tabağa gerek yok.'],
    ['📸', 'Photo Shoot', 'Poz verir; her kareden sonra bir parça kıyafet gider.'], ['🎁', 'Gift Unwrap', 'Kurdeleyle sarılı gelir; seni açtırır.'],
    ['🛗', 'Elevator Stop', 'Asansörü durdurur; kat arasında üç dakika.'], ['🌊', 'Wave Rhythm', 'Dalga gibi: yavaşça yükselir, tepede bekler, iner.'],
    ['🧘', 'Yoga Stretch', 'Esneme bahanesiyle başlar, pozisyonla biter.'], ['🎲', 'Dice Night', 'Her zarda yeni hareket; 6 gelirse o seçer.'],
    ['🕶️', 'Blind Guess', 'Gözleri kapalı; dokunuştan neresi olduğunu tahmin eder.'], ['⏰', 'Countdown', '10\'dan geri sayar; sıfırda durmak yasak.'],
    ['🪢', 'Silk Tie', 'İpek eşarpla bilekler yatak başına.'], ['🛁', 'Bubble Bath', 'Köpüklü küvette, arkadan sarılarak.'],
    ['🌙', 'Midnight Wake', 'Gece seni uyandırır; yarı uykulu ve yavaş.'], ['🎤', 'Dirty Talk Only', 'Dokunmadan, sadece kelimelerle doruğa.'],
    ['💌', 'Note Trail', 'Ev boyunca notlar; sonuncusu yatak odasında.'], ['🧥', 'Coat Only', 'Kapıyı sadece paltoyla açar, altında hiçbir şey yok.'],
    ['🎰', 'Roulette', 'Çark döner: pozisyon, mekan ve süre şansa kalır.'], ['🪩', 'Lap Dance', 'Müzik açılır; sen oturursun, dokunmak yasak (şimdilik).']
  ];
  // 🧪 İcat makinesi parçaları: hareket (💋 foreplay / ❤️ forward / 🍑 backward) × nesne/ortam × kural × kim yönetir → sıfırdan yeni olay ("Velvet Lock" gibi)
  // 🎭 role-play: rol çifti (o – sen) × mekan × bahane
  const CR_ATOMS = {
    fore: [['Tease', '😏', 'Yavaşça soyunur, dokunmana izin vermeden yaklaşır'], ['Trail', '💋', 'Boynundan aşağı öpücüklerle iz bırakır'], ['Grind', '🔥', 'Kucağında, giysilerin üstünden sürtünür'],
      ['Whisper', '🤫', 'Kulağına ne yapacağını tek tek fısıldar'], ['Tie', '🎀', 'Bileklerini bağlar, sadece dudaklarıyla dokunur'], ['Melt', '🫠', 'Sıcak yağla sırtını ovar, elleri aşağı kayar'],
      ['Kneel', '🧎‍♀️', 'Önünde diz çöker, gözlerini senden ayırmadan'], ['Taste', '👅', 'Ağzıyla keşfeder, hiç acele etmeden'], ['Lap', '🪑', 'Kucağına oturur, kollarını boynuna dolar'],
      ['Strip', '👗', 'Her öpücükte bir parça giysi gider'], ['Wrap', '🫂', 'Sarmaş dolaş öpüşürsünüz, nefes nefese'], ['Hang', '🪝', 'Boynuna asılır, ayakları yerden kesik öpüşür']],
    fwd: [['Lock', '🔐', 'Yüz yüze; bacaklarını beline kilitler, gitmene izin vermez'], ['Fold', '🪭', 'Sırtüstü, dizleri göğsüne katlanır, sen üstünden'], ['Ride', '🏇', 'Üstte, yüzü sana; ritmi o belirler'],
      ['Cradle', '🛏️', 'Yan yana yüz yüze, bacağı kalçanın üstünde'], ['Lift', '🏋️', 'Onu kucağına kaldırırsın, sırtı duvarda'], ['Edge', '🛋️', 'Yatağın kenarında sırtüstü, sen ayakta'],
      ['Bridge', '🌉', 'Köprü kurar, kalçası havada; sen önünde diz çökmüşsün'], ['Straddle', '🐎', 'Sandalyede kucağında, yüzü sana'], ['Anchor', '⚓', 'Bacakları omuzlarında, elleriyle başlığa tutunur'],
      ['Tangle', '🪢', 'Bacaklar birbirine dolanır, yüz yüze, alın alına'], ['Lotus', '🪷', 'Oturmuş, o kucağında; bacakları sana sarılı'], ['Slide', '🛝', 'Sırtüstü kayarak yatağın ucuna iner, her kayışta açı değişir']],
    back: [['Arch', '🌙', 'Dört ayak; sırtını kavis yapar, başı geriye düşer'], ['Lean', '🧱', 'Ayakta, ellerini duvara dayar; sen arkasında'], ['Spoon', '🥄', 'Yan yatar, sırtı göğsüne yaslı'],
      ['Kneel', '🧎‍♀️', 'Dizlerinin üstünde dik, sırtı sana; ellerin belinde'], ['Flat', '🛏️', 'Yüzüstü düz yatar, kalçasının altında yastık'], ['Reverse', '🔄', 'Üstte ama sırtı sana dönük'],
      ['Bend', '🪑', 'Masaya ya da tezgaha eğilir'], ['Twist', '🌀', 'Yüzüstü, belinden dönerek yarı yan'], ['Pin', '📌', 'Bilekleri sırtında tutulur'],
      ['Stair', '🪜', 'Merdivende bir basamak yukarıda, eğilmiş'], ['Spiral', '🌪️', 'Arkadan başlar, yavaşça döner, her turda yeni açı'], ['Rail', '🛤️', 'Balkon korkuluğuna tutunur, sen arkasında']],
    prop: [['Velvet', '🟣', 'kadife bir örtünün üstünde'], ['Silk', '🎀', 'ipek eşarpla'], ['Candle', '🕯️', 'mum ışığında'], ['Rain', '🌧️', 'açık pencerede yağmur sesiyle'], ['Pillow', '☁️', 'yastık yığınının üstünde'],
      ['Shower', '🚿', 'duşun altında, su sesi her şeyi örter'], ['Swing', '🎠', 'salıncakta sallanarak'], ['Piano', '🎹', 'piyano kapağının üstünde'], ['Hammock', '🏝️', 'hamakta'], ['Midnight', '🌌', 'gece yarısı, ışıklar kapalı'],
      ['Sauna', '🧖‍♀️', 'saunanın buharında'], ['Window', '🪟', 'cama yaslanmış, perde açık'], ['Honey', '🍯', 'bal ve krema eşliğinde'], ['Neon', '💡', 'neon ışığın altında'], ['Snow', '❄️', 'dışarıda kar yağarken şöminenin önünde'],
      ['Mirror', '🪞', 'aynanın karşısında, ikiniz de izleyerek'], ['Kitchen', '🍳', 'mutfak tezgahında'], ['Car', '🚗', 'arabanın arka koltuğunda, camlar buğulu']],
    twist: ['durmak yasak', 'her dakika bir giysi çıkar', 'sadece fısıltıyla konuşulur', 'göz temasını ilk kesen kaybeder', 'o "dur" diyene kadar', 'üç kez doruğa yaklaşıp geri çekilirsiniz',
      'kapı aralık kalır', 'onun seçtiği şarkı bitene kadar', 'telefon çalınca donarsınız', 'aynı anda nefes verirsiniz', 'her dokunuştan önce izin istenir', 'zamanlayıcı 7 dakikaya kurulu', 'ses çıkaran kaybeder', 'gözler bağlı'],
    lead: ['O yönetir', 'Sen yönetirsin', 'Sırayla yönetirsiniz', 'Kim önce sabrını kaybederse o teslim olur'],
    role: [['Hostes', 'Yolcu', '✈️'], ['Kütüphaneci', 'Gürültücü okur', '📚'], ['Fitness hocası', 'Yeni üye', '🏋️'], ['Barmen kız', 'Son müşteri', '🍸'], ['Emlakçı', 'Ev bakan alıcı', '🏡'],
      ['Avukat', 'Müvekkil', '⚖️'], ['Dişçi', 'Hasta', '🦷'], ['Psikolog', 'Danışan', '🛋️'], ['Veteriner', 'Hayvan sahibi', '🐾'], ['Eczacı', 'Gece müşterisi', '💊'],
      ['Kuaför', 'Müşteri', '💇‍♀️'], ['Manikürcü', 'Müşteri', '💅'], ['Dövmeci', 'İlk dövmesini yaptıran', '🖋️'], ['Gazeteci', 'Röportaj verdiği ünlü', '🎙️'], ['Muhasebeci', 'Vergi müfettişi', '📊'],
      ['Mimar', 'Müteahhit', '📐'], ['Şef aşçı', 'Mutfak çırağı', '👩‍🍳'], ['Pastacı', 'Pasta siparişi veren', '🎂'], ['Kasiyer', 'Mağaza güvenliği', '🛒'], ['Satış danışmanı', 'Kabine giren müşteri', '👗'],
      ['Resepsiyonist', 'Geç gelen misafir', '🛎️'], ['Banka memuru', 'Kredi isteyen müşteri', '🏦'], ['Sigortacı', 'Hasar sahibi', '📄'], ['İtfaiyeci', 'Kurtardığı kişi', '🚒'], ['Cankurtaran', 'Boğulmak üzere olan yüzücü', '🛟'],
      ['Kayak hocası', 'Acemi kayakçı', '⛷️'], ['Tenis hocası', 'Öğrenci', '🎾'], ['Dalış eğitmeni', 'Kursiyer', '🤿'], ['Binicilik hocası', 'Öğrenci', '🐎'], ['Piyano öğretmeni', 'Özel ders öğrencisi', '🎹'],
      ['Dans hocası', 'Düğün dansı öğrencisi', '🩰'], ['Özel şoför', 'Patronu', '🚘'], ['Taksi şoförü', 'Gece yolcusu', '🚕'], ['Kargo kuryesi', 'Kapıyı açan', '📦'], ['Pizza kuryesi', 'Parası eksik müşteri', '🍕'],
      ['Bahçıvan', 'Villa sahibi', '🌿'], ['Fizyoterapist', 'Sakat sporcu', '🦵'], ['Diyetisyen', 'Danışan', '🥗'], ['Müze görevlisi', 'Kapanışta kalan ziyaretçi', '🏛️'], ['Galerici', 'Koleksiyoncu', '🖼️'],
      ['Ressam', 'Çıplak model', '🎨'], ['Sunucu', 'Yapımcı', '📺'], ['Oyuncu', 'Yönetmen', '🎬'], ['Şarkıcı', 'Menajeri', '🎤'], ['DJ', 'Kulüp sahibi', '🎧'],
      ['Yazar', 'Editörü', '✍️'], ['Gümrük memuru', 'Yolcu', '🛃'], ['Hakem', 'Futbolcu', '🟨'], ['Laborant', 'Gönüllü denek', '🧪'], ['CEO', 'Yeni asistanı', '🏢'],
      ['Pilot', 'Kabin memuru', '🛫'], ['Krupiye', 'Kaybeden oyuncu', '🎰'], ['Sihirbazın asistanı', 'Sihirbaz', '🎩'], ['Kondüktör', 'Biletsiz yolcu', '🚆'], ['Otel müdürü', 'Şikâyetçi misafir', '🏨'],
      ['Sörf hocası', 'Acemi sörfçü', '🏄‍♀️'], ['Golf hocası', 'Öğrenci', '⛳'], ['Gardiyan', 'Mahkum', '🔒'], ['Mağaza müdürü', 'Hırsızlıktan yakalanan müşteri', '🏬'], ['Yazılımcı', 'Proje müdürü', '💻'],
      ['Model', 'Fotoğrafçı', '📸'], ['Prenses', 'Koruması', '👑'], ['Hemşire', 'Gece nöbetindeki hasta', '💉'], ['Stajyer', 'Müdür', '🗂️'], ['Kiracı', 'Ev sahibi', '🔑'],
      ['Garson', 'Müşteri', '🍽️'], ['Dansçı', 'VIP misafir', '💃'], ['Yoga hocası', 'Öğrenci', '🧘'], ['Vampir', 'Kurbanı', '🧛‍♀️'], ['Ajan', 'Hedefi', '🕵️‍♀️'],
      ['Kraliçe', 'Hizmetkârı', '👸'], ['Komşunun karısı', 'Tesisatçı', '🚰'], ['Kaptan', 'Tayfa', '⚓'], ['Sınav gözetmeni', 'Kopya çeken öğrenci', '📝'], ['Otostopçu', 'Sürücü', '🚗'],
      ['Arkadaşının ablası', 'Kardeşinin arkadaşı', '🏠'], ['Gelinlik provasındaki gelin', 'Terzi', '👰'], ['Tatil rehberi', 'Turist', '🗺️'], ['Uzaylı', 'Dünyalı', '👽']],
    rplace: ['Gece uçuşunda, kabin ışıkları sönükken', 'Kapanıştan sonra, ışıklar yarı açık', 'Asansörde, elektrik kesikken', 'Yağmurlu bir gecede yolda kalınca', 'Otel odasında, yanlış kapı çalınınca',
      'Ofiste, herkes gittikten sonra', 'Bir maskeli baloda', 'Kamp çadırında', 'Tren kompartımanında', 'Soyunma odasında', 'Düğün gecesi, salonun arka odasında', 'Tekne gezisinde, kamarada'],
    hook: ['borcunu ödeyecek parası yok', 'kurallara uymadığın için ceza vermesi lazım', 'bir sırrını öğrendi, susmanın bedelini istiyor', 'iddiayı kaybetti', 'sana bir ders vermeye kararlı',
      'yardım istiyor ama niyeti başka', 'işini kaybetmemek için her şeyi yapar', 'seni gizlice izlerken yakalandı', 'sadece bir gecelik rol teklif ediyor', 'yakalanma riski çok yüksek', 'kimse bilmeyecek diye söz verdi', 'ilk kez yapıyor gibi davranıyor']
  };
  const CR_MODES = [['fwd', '❤️', 'Forward', 'forward'], ['back', '🍑', 'Backward', 'backward'], ['fore', '💋', 'Foreplay', 'foreplay']];
  const CR_PARTS = ['fore', 'fwd', 'back', 'prop', 'twist', 'role', 'rplace', 'hook'];
  const CR_PART_L = { fore: '💋 Foreplay hareketi', fwd: '❤️ Forward hareketi', back: '🍑 Backward hareketi', prop: '🎀 Nesne / ortam', twist: '🎲 Kural', role: '🎭 Rol çifti', rplace: '📍 Rol mekanı', hook: '🪝 Rol bahanesi' };
  const CR_RP_COLORS = ['#5c6bc0', '#8d6e63', '#26a69a', '#1e88e5', '#ef6c00', '#ab47bc', '#c2185b', '#00897b'];
  const crtHas = t => MO().events.some(e => low(e.title) === low(t));
  // ✍️ eklediklerin: amor-stories (S().creative) { ideas: [[ic, t, d]], lens: { k: [[t, d]] }, newLens: [{ k, ic, l, v }], atoms: { fore|fwd|back|prop: [[ad, ic, açıklama]], role: [[o, sen, ic]], twist|rplace|hook: [metin] } }
  const crMine = () => {
    const s = S(); s.creative = s.creative || {}; const c = s.creative; c.ideas = c.ideas || []; c.lens = c.lens || {}; c.newLens = c.newLens || []; c.atoms = c.atoms || {};
    CR_PARTS.forEach(k => c.atoms[k] = c.atoms[k] || []);
    if (c.atoms.body) { c.atoms.fwd.push(...c.atoms.body); delete c.atoms.body; }   // eski sürüm: tek hareket listesi
    return c;
  };
  const crLens = () => { const m = crMine(); return [...CR_LENS, ...m.newLens].map(L => ({ ...L, v: [...(L.v || []), ...(m.lens[L.k] || [])] })).filter(L => L.v.length); };
  const crAtoms = () => { const m = crMine().atoms, o = { lead: CR_ATOMS.lead }; CR_PARTS.forEach(k => o[k] = [...CR_ATOMS[k], ...m[k]]); return o; };
  const crCatFor = l => (moCats().find(c => low(c.label) === l) || MINE).id;
  const crCap = s => String(s).charAt(0).toLocaleUpperCase('tr') + String(s).slice(1);
  const crExtra = fx => fx.extra && fx.extra.length ? ` Öğeler: ${fx.extra.join(', ')}.` : '';
  // m: fwd / back / fore; fx: kelimelerden eşleşen parçalar (body, prop, twist, word, extra)
  const crInvent = (m, fx = {}) => {
    const A = crAtoms(), M = CR_MODES.find(x => x[0] === m), b = fx.body || pickOne(A[m]), p = fx.prop || pickOne(A.prop);
    const t = fx.word && !fx.prop ? `${crCap(fx.word)} ${b[0]}` : `${p[0]} ${b[0]}`;
    return { ic: p[1] || b[1] || '✨', mode: M[1], t, d: `${b[2]}, ${p[2]}. Kural: ${fx.twist || pickOne(A.twist)}. ${pickOne(A.lead)}.${crExtra(fx)}`, cat: crCatFor(M[3]) };
  };
  const crRole = (fx = {}) => {
    const A = crAtoms(), r = fx.role || pickOne(A.role), lo = s => String(s).toLocaleLowerCase('tr');
    return { ic: r[2] || '🎭', mode: '🎭', t: `${r[0]} – ${r[1]}`, d: `${fx.place || pickOne(A.rplace)}: o ${lo(r[0])}, sen ${lo(r[1])}. Bahane: ${fx.hook || pickOne(A.hook)}.${crExtra(fx)}`,
      cat: crCatFor(FANT_TAG), tags: ['roleplay'], color: pickOne(CR_RP_COLORS) };
  };
  const crMixMode = () => pickOne(['fwd', 'back', 'fwd', 'back', 'fore']);
  // 🔑 anahtar kelimeler: parçalarda geçen kelime o parçayı seçer, eşleşmeyenler "Öğeler" olur; üç farklı sonuç
  const crFromWords = (txt, m) => {
    const A = crAtoms(), words = txt.split(/[,;\n]+|\s+/).map(w => w.trim().toLocaleLowerCase('tr')).filter(w => w.length > 2);
    const hits = (list, get) => list.filter(x => words.some(w => low(get(x)).includes(w)));
    const used = (list, get) => words.filter(w => list.some(x => low(get(x)).includes(w)));
    if (m === 'rp') {
      const g = { role: x => x.join(' '), rplace: x => x, hook: x => x }, H = {}, u = new Set();
      Object.keys(g).forEach(k => { H[k] = hits(A[k], g[k]); used(A[k], g[k]).forEach(w => u.add(w)); });
      const extra = words.filter(w => !u.has(w));
      return Array.from({ length: 3 }, () => crRole({ role: pickOne(H.role), place: pickOne(H.rplace), hook: pickOne(H.hook), extra }));
    }
    const mm = m === 'mix' ? null : m, gb = x => x[0] + ' ' + x[2], u = new Set();
    const bodies = (mm ? [mm] : ['fwd', 'back', 'fore']).flatMap(k => hits(A[k], gb).map(b => [k, b]));
    [...['fwd', 'back', 'fore'].flatMap(k => used(A[k], gb)), ...used(A.prop, gb), ...used(A.twist, x => x)].forEach(w => u.add(w));
    const props = hits(A.prop, gb), twists = hits(A.twist, x => x), extra = words.filter(w => !u.has(w));
    return Array.from({ length: 3 }, () => { const bb = pickOne(bodies); return crInvent(bb ? bb[0] : mm || crMixMode(), { body: bb && bb[1], prop: pickOne(props), twist: pickOne(twists), word: extra[0], extra }); });
  };
  // olayın türevleri: her mercekten bir varyant (🎲 Yeniden üret tohumu değiştirir) + aynı kategoriden zincir
  const crDerive = (e, pool) => {
    const seed = ui.crSeed || 0, h = k => +sysHash(e.title + k + seed);
    const out = crLens().map(L => { const [t, d] = L.v[h(L.k) % L.v.length]; return { ic: L.ic, l: L.l, t: `${e.title} · ${t}`, d }; });
    const nx = pool.filter(x => x.title !== e.title);
    if (nx.length) { const o = nx[h('z') % nx.length]; out.push({ ic: '🔀', l: 'Zincir', t: `${e.title} → ${o.title}`, d: `${e.title} ile başla, ritmi bozmadan ${o.title}'a geç; geçiş anı olayın kendisi.` }); }
    return out;
  };
  const crPushEv = (it, cat) => MO().events.push({ id: Store.uid(), title: it.t, cat, text: '', steps: [], opener: '', starter: '', tones: [], note: '', part: '', when: '', place: '', mix: [], tags: [...(it.tags || [])],
    desc: it.d, color: it.color || '', emojis: it.emojis || it.ic || '✨', creative: true });
  // paneller: 🧪 İcat makinesi · 🔬 Türevler · 🎭 Role-play · ✍️ Ekle · 💡 Fikirler
  function renderCreative() {
    const P = ['inv', 'der', 'rp', 'add', 'ideas'].includes(ui.crP) ? ui.crP : 'inv';
    const cats = moCats().filter(c => poolOf(c).length), evCats = tagCats(CHAT_TOP_TAG);
    const f = cats.some(c => c.id === ui.crF) ? ui.crF : ((evCats[0] || cats[0] || {}).id);
    const q = low(ui.crQ), n = ui.crN || 12, items = ui.crItems = [], mine = crMine(), lens = crLens(), A = crAtoms();
    const addBtn = (it, cat) => { items.push({ ...it, cat }); return crtHas(it.t) ? '<span class="cr-ok">✓</span>' : `<button type="button" class="cr-add" data-cradd="${items.length - 1}" aria-label="Monia'ya ekle">➕</button>`; };
    const resCard = x => `<div class="cr-dv"><span class="cr-ic">${esc(x.ic)}</span><div><b>${esc(x.t)}</b><small>${x.mode ? esc(x.mode) + ' · ' : ''}${esc(x.d)}</small></div>${addBtn({ ...x, emojis: x.ic }, x.cat)}</div>`;
    const all = allEvents().filter(e => (catOfEv(e).tags || []).includes(CHAT_TOP_TAG));
    const mode = ['fwd', 'back', 'fore', 'mix'].includes(ui.crMode) ? ui.crMode : 'mix';
    const R = ui.crRes = ui.crRes || {};
    if (P === 'inv' && !R[mode]) R[mode] = Array.from({ length: 6 }, () => crInvent(mode === 'mix' ? crMixMode() : mode));
    if (P === 'rp' && !R.rp) R.rp = Array.from({ length: 6 }, () => crRole());
    const del = (k, i) => `<button type="button" class="cr-add" data-crdel="${k}:${i}" aria-label="Sil">🗑</button>`;
    const ideaCard = ([ic, t, d], i) => `<article class="cr-card${i != null ? ' cr-mine' : ''}"><div class="cr-dv"><span class="cr-ic">${esc(ic)}</span><div><b>${esc(t)}</b><small>${i != null ? '✍️ Senin fikrin · ' : ''}${esc(d)}</small></div>${addBtn({ t, d, emojis: ic, idea: 1 }, '')}${i != null ? del('idea', i) : ''}</div></article>`;
    const myLens = Object.entries(mine.lens).flatMap(([k, v]) => v.map((x, i) => ({ k, i, x, L: lens.find(L => L.k === k) }))).filter(o => o.L);
    const catSel = `<select id="crCat">${[...evCats, MINE].map(c => `<option value="${esc(c.id)}"${c.id === ui.crCat ? ' selected' : ''}>${esc(c.icon || '')} ${esc(c.label)}</option>`).join('')}</select>`;
    const compose = (ph, kwHelp) => `<form class="ws-sec cr-form" id="crCompose"><h3>✍️ Kendin yaz</h3><p>${kwHelp}</p>
        <input name="t" maxlength="60" placeholder="Ad (isteğe bağlı; olduğu gibi eklerken)">
        <textarea name="x" rows="2" maxlength="400" placeholder="${esc(ph)}">${esc(ui.crTxt || '')}</textarea>
        <div class="ws-btns"><button type="button" class="btn primary sm" data-crc="kw">🔑 Kelimelerden kur</button><button type="button" class="btn ghost sm" data-crc="raw">✍️ Olduğu gibi ekle</button></div></form>`;
    const panel = {
      inv: () => `<section class="ws-sec cr-idea"><h3>🧪 İcat makinesi</h3><p>Sıfırdan yeni olay: bir hareket + bir nesne / ortam (${A.prop.length}) + bir kural (${A.twist.length}) + kim yönetir. Eklenince türünün kategorisine (Forward, Backward, Foreplay) girer.</p>
          ${wsTabs('crmode', [['mix', '🎲 Karışık'], ...CR_MODES.map(([k, ic, l]) => [k, `${ic} ${l} · ${A[k].length}`])], mode)}
          <div class="cr-inv">${R[mode].map(resCard).join('')}</div>
          <div class="ws-btns"><button type="button" class="btn primary sm" data-crm="inv">🧪 Yeniden icat et</button></div></section>
        ${compose('ör. duş, ipek, arkadan, sessiz  —  ya da olayı baştan sona kendin yaz', 'Anahtar kelimeleri virgülle yaz (duş, ipek, Lock, sessiz…): makine eşleşen hareket, nesne ve kuralları seçer, eşleşmeyenleri öğe olarak ekler ve üç fantezi kurar. Ya da tam metni yaz, ✍️ olduğu gibi Monia\'ya eklensin (yukarıdaki türün kategorisine).')}`,
      rp: () => `<section class="ws-sec cr-idea"><h3>🎭 Role-play icadı</h3><p>Rol çifti (${A.role.length}) + mekan (${A.rplace.length}) + bahane (${A.hook.length}). Eklenince 🦄 Fantesy kategorisine 🏷️ roleplay etiketiyle girer; sohbette rol olayı olur.</p>
          <div class="cr-inv">${R.rp.map(resCard).join('')}</div>
          <div class="ws-btns"><button type="button" class="btn primary sm" data-crm="rp">🎭 Yeni roller</button></div></section>
        ${compose('ör. hemşire, gece, sır  —  ya da rol fantezisini kendin yaz', 'Kelimeler yaz (hostes, asansör, ceza…): eşleşen rol, mekan ve bahaneler seçilir, kalanlar öğe olur. Ya da tam metni yaz, ✍️ olduğu gibi rol olayı olarak eklensin.')}`,
      der: () => {
        const idea = ui.crIdea = ui.crIdea || (all.length ? (() => { const e = pickOne(all), [L1, L2] = sample(lens, 2), a = pickOne(L1.v), b = pickOne(L2.v);
          return { ic: e.emojis || '✨', t: `${e.title} · ${a[0]} · ${b[0]}`, d: `${a[1]} ${b[1]}`, e }; })() : null);
        const pool = f ? poolOf(cats.find(c => c.id === f)).filter(e => !q || low(e.title).includes(q)) : [];
        const evCard = e => `<article class="cr-card"><div class="cr-h"><span class="cf-anon">${esc(e.emojis || '✨')}</span><b>${esc(e.title)}</b><small>${esc(catOfEv(e).icon || '')} ${esc(catOfEv(e).label || '')}</small></div>
          ${crDerive(e, pool).map(d => `<div class="cr-dv"><span class="cr-ic" title="${esc(d.l)}">${esc(d.ic)}</span><div><b>${esc(d.t)}</b><small>${esc(d.l)} · ${esc(d.d)}</small></div>${addBtn({ ...d, emojis: e.emojis, tags: e.tags }, e.cat || 'mine')}</div>`).join('')}</article>`;
        return `<section class="ws-sec"><h3>🔬 Türev nasıl üretilir?</h3><p>Var olan her olay mercekten geçer; biri değişince yeni bir olay doğar. Bir de aynı kategoriden ikinci olayla 🔀 zincir kurulur.</p>
            <div class="cr-lens">${lens.map(L => `<span>${esc(L.ic)} ${esc(L.l)}<small>${L.v.length}</small></span>`).join('')}<span>🔀 Zincir</span></div>
            <input id="crQ" class="cr-q" type="search" placeholder="🔎 Olay ara (Doggy, Kissing…)" value="${esc(ui.crQ || '')}"></section>
          ${idea ? `<section class="ws-sec cr-idea"><h3>🎲 Türev karıştır</h3>${resCard({ ...idea, cat: idea.e.cat || 'mine', tags: idea.e.tags })}
            <div class="ws-btns"><button type="button" class="btn primary sm" data-crm="idea">🎲 Yeni karışım</button><button type="button" class="btn ghost sm" data-crm="seed">🔁 Bütün türevleri yeniden üret</button></div></section>` : ''}
          ${wsTabs('crf', cats.map(c => [c.id, `${esc(c.icon || '')} ${esc(c.label)}`]), f)}
          ${pool.length ? `<div class="ws-list">${pool.slice(0, n).map(evCard).join('')}</div>${pool.length > n ? '<div class="ws-btns cf-more"><button type="button" class="btn ghost" data-crm="more">⬇️ Daha fazla</button></div>' : ''}`
            : '<div class="cm-empty">Bu aramaya uyan olay yok 🤔</div>'}`;
      },
      ideas: () => `<div class="ws-sec cr-pick">💡 eklenince bu kategoriye girer: ${catSel}</div>
        <div class="ws-list">${mine.ideas.map((x, i) => ideaCard(x, i)).join('')}${CR_IDEAS.map(x => ideaCard(x)).join('')}</div>`,
      add: () => `<form class="ws-sec cr-form" id="crfIdea"><h3>✍️ Kendi olayını icat et</h3>
          <div class="cr-row"><input name="ic" maxlength="4" placeholder="✨" class="cr-emo"><input name="t" maxlength="60" placeholder="Olayın adı (ör. Velvet Lock)" required></div>
          <textarea name="d" rows="2" maxlength="300" placeholder="Nasıl oluyor? Kısa bir açıklama"></textarea>
          <div class="cr-pick">Kategori: ${catSel}</div>
          <label class="cr-chk"><input type="checkbox" name="mo" checked> Monia'ya da ekle</label>
          <button type="submit" class="btn primary sm">💡 Kaydet</button></form>
        <form class="ws-sec cr-form" id="crfAtom"><h3>🧪 İcat makinesine / 🎭 role-play'e parça ekle</h3><p>Makine bundan sonra seninkileri de kullanır; 🔑 kelimeler de onları bulur.</p>
          <select name="k">${CR_PARTS.map(k => `<option value="${k}">${CR_PART_L[k]}</option>`).join('')}</select>
          <div class="cr-row" data-for="fore fwd back prop role"><input name="ic" maxlength="4" placeholder="✨" class="cr-emo"><input name="n" maxlength="30" placeholder="İsimdeki kelime (ör. Lock, Velvet)"></div>
          <input name="d" maxlength="160" placeholder="Açıklama (ör. bacaklarını beline kilitler)" required>
          <button type="submit" class="btn primary sm">🧪 Ekle</button></form>
        <form class="ws-sec cr-form" id="crfLens"><h3>🔬 Merceğe varyant ekle</h3><p>Bütün olayların türevlerine girer.</p>
          <select name="k">${lens.map(L => `<option value="${esc(L.k)}">${esc(L.ic)} ${esc(L.l)}</option>`).join('')}<option value="+">➕ Yeni mercek…</option></select>
          <div class="cr-row cr-newl" hidden><input name="nic" maxlength="4" placeholder="🌟" class="cr-emo"><input name="nl" maxlength="30" placeholder="Yeni merceğin adı (ör. Kıyafet)"></div>
          <input name="t" maxlength="40" placeholder="Varyant (ör. Gelinlikle)" required><textarea name="d" rows="2" maxlength="200" placeholder="Ne değişiyor?"></textarea>
          <button type="submit" class="btn primary sm">🔬 Ekle</button></form>
        ${myLens.length || CR_PARTS.some(k => mine.atoms[k].length) || mine.newLens.length ? `<section class="ws-sec"><h3>🗂️ Eklediklerin</h3><div class="cr-inv">
          ${mine.newLens.map((L, i) => `<div class="cr-dv"><span class="cr-ic">${esc(L.ic)}</span><div><b>${esc(L.l)}</b><small>Yeni mercek · ${(mine.lens[L.k] || []).length} varyant</small></div>${del('nl', i)}</div>`).join('')}
          ${myLens.map(o => `<div class="cr-dv"><span class="cr-ic">${esc(o.L.ic)}</span><div><b>${esc(o.x[0])}</b><small>${esc(o.L.l)} · ${esc(o.x[1])}</small></div>${del('lens', o.k + ':' + o.i)}</div>`).join('')}
          ${CR_PARTS.flatMap(k => mine.atoms[k].map((x, i) => { const s = typeof x === 'string', r = k === 'role';
            return `<div class="cr-dv"><span class="cr-ic">${esc(s ? CR_PART_L[k].split(' ')[0] : r ? x[2] : x[1])}</span><div><b>${esc(s ? x : r ? `${x[0]} – ${x[1]}` : x[0])}</b><small>${esc(CR_PART_L[k])}${s || r ? '' : ' · ' + esc(x[2])}</small></div>${del(k, i)}</div>`; })).join('')}</div></section>` : ''}`
    };
    view.innerHTML = wsPage('cr', 'Carmen<i>Creative</i>', 'carmencreative.com', '#/booble', `
      <div class="ws-hero"><h1>Yeni olaylar icat et ✨</h1><p>${(A.fwd.length + A.back.length + A.fore.length) * A.prop.length * A.twist.length * A.lead.length} olası icat · ${A.role.length * A.rplace.length * A.hook.length} rol · ${all.length} pozisyon × ${lens.length + 1} türev</p></div>
      <div class="cr-panels">${[['inv', '🧪', 'İcat makinesi'], ['der', '🔬', 'Türevler'], ['rp', '🎭', 'Role-play'], ['add', '✍️', 'Ekle'], ['ideas', '💡', 'Fikirler']]
        .map(([k, ic, l]) => `<button type="button" data-crp="${k}" class="${k === P ? 'on' : ''}"><span>${ic}</span>${l}</button>`).join('')}</div>
      ${panel[P]()}`);
    const qi = $('#crQ');
    if (qi) qi.oninput = () => { ui.crQ = qi.value; ui.crN = 12; renderCreative(); const x = $('#crQ'); x.focus(); x.setSelectionRange(x.value.length, x.value.length); };
    const cs = $('#crCat'); if (cs) cs.onchange = () => { ui.crCat = cs.value; };
    view.querySelectorAll('[data-crp]').forEach(b => b.onclick = () => { ui.crP = b.dataset.crp; renderCreative(); });
    view.querySelectorAll('[data-crmode]').forEach(b => b.onclick = () => { ui.crMode = b.dataset.crmode; renderCreative(); });
    view.querySelectorAll('[data-crf]').forEach(b => b.onclick = () => { ui.crF = b.dataset.crf; ui.crN = 12; renderCreative(); });
    view.querySelectorAll('[data-crm]').forEach(b => b.onclick = () => {
      const m = b.dataset.crm;
      if (m === 'more') ui.crN = n + 12; else if (m === 'idea') ui.crIdea = null; else if (m === 'inv') R[mode] = null; else if (m === 'rp') R.rp = null; else ui.crSeed = (ui.crSeed || 0) + 1;
      renderCreative();
    });
    // ✍️ Kendin yaz: 🔑 kelimelerden üç sonuç (listenin başına) ya da metni olduğu gibi Monia'ya
    const cf = $('#crCompose');
    if (cf) view.querySelectorAll('[data-crc]').forEach(b => b.onclick = () => {
      const x = cf.x.value.trim(), t = cf.t.value.trim(), rp = P === 'rp', key = rp ? 'rp' : mode;
      ui.crTxt = cf.x.value;
      if (!x) { cf.x.focus(); return; }
      if (b.dataset.crc === 'kw') { R[key] = [...crFromWords(x, key), ...(R[key] || [])].slice(0, 12); return renderCreative(); }
      const title = t || x.split(/\s+/).slice(0, 4).join(' ').replace(/[.,;:!?]+$/, '');
      if (crtHas(title)) { alert(`"${title}" zaten var; başka bir ad yaz`); return; }
      const M = CR_MODES.find(c => c[0] === (mode === 'mix' ? 'fwd' : mode));
      const it = rp ? { t: title, d: x, ic: '🎭', tags: ['roleplay'], color: pickOne(CR_RP_COLORS) } : { t: title, d: x, ic: '✍️' };
      crPushEv(it, rp ? crCatFor(FANT_TAG) : crCatFor(M[3]));
      mine.ideas.unshift([it.ic, title, x]);
      ui.crTxt = '';
      save(); sfx('match');
      notify(`✍️ "${title}" Monia'ya eklendi`, '✨');
      renderCreative();
    });
    const form = (id, fn) => { const el = $(id); if (el) el.onsubmit = e => { e.preventDefault(); const v = Object.fromEntries(new FormData(el)); Object.keys(v).forEach(k => v[k] = String(v[k]).trim()); if (fn(v, el) === false) return; save(); sfx('match'); renderCreative(); }; };
    form('#crfIdea', v => {
      if (!v.t) return false;
      const ic = v.ic || '✨', d = v.d || '';
      mine.ideas.unshift([ic, v.t, d]);
      if (v.mo && !crtHas(v.t)) crPushEv({ t: v.t, d, ic }, cs.value);
      notify(`💡 "${v.t}" kaydedildi${v.mo ? ', Monia\'ya eklendi' : ''}`, '✨');
    });
    form('#crfLens', v => {
      if (!v.t) return false;
      let k = v.k;
      if (k === '+') { if (!v.nl) { alert('Yeni merceğin adını yaz'); return false; } k = 'u' + Store.uid(); mine.newLens.push({ k, ic: v.nic || '🌟', l: v.nl, v: [] }); }
      (mine.lens[k] = mine.lens[k] || []).push([v.t, v.d || '']);
      ui.crSeed = (ui.crSeed || 0) + 1;
    });
    form('#crfAtom', v => {
      if (!v.d) return false;
      if (['twist', 'rplace', 'hook'].includes(v.k)) mine.atoms[v.k].push(v.d);
      else { if (!v.n) { alert(v.k === 'role' ? 'Onun rolünü yaz (ör. Hostes)' : 'İsimdeki kelimeyi yaz (ör. Lock)'); return false; } mine.atoms[v.k].push(v.k === 'role' ? [v.n, v.d, v.ic || '🎭'] : [v.n, v.ic || '✨', v.d]); }
      ui.crRes = null;
    });
    const lf = $('#crfLens'); if (lf) lf.k.onchange = () => { lf.querySelector('.cr-newl').hidden = lf.k.value !== '+'; };
    const af = $('#crfAtom');
    if (af) {
      const ph = { role: ['Onun rolü (ör. Hostes)', 'Senin rolün (ör. Yolcu)'], twist: [, 'Kural (ör. ses çıkaran kaybeder)'], rplace: [, 'Mekan (ör. Gece uçuşunda, kabin ışıkları sönükken)'], hook: [, 'Bahane (ör. iddiayı kaybetti)'],
        prop: ['İsimdeki kelime (ör. Velvet)', 'Açıklama (ör. kadife örtünün üstünde)'] };
      const sync = () => { const k = af.k.value, p = ph[k] || ['İsimdeki kelime (ör. Lock)', 'Açıklama (ör. bacaklarını beline kilitler)'];
        af.querySelector('[data-for]').hidden = !af.querySelector('[data-for]').dataset.for.split(' ').includes(k); af.n.placeholder = p[0] || ''; af.d.placeholder = p[1]; };
      af.k.onchange = sync; sync();
    }
    view.querySelectorAll('[data-crdel]').forEach(b => b.onclick = () => {
      const [k, ...r] = b.dataset.crdel.split(':');
      if (!confirm('Silinsin mi?')) return;
      if (k === 'idea') mine.ideas.splice(+r[0], 1);
      else if (k === 'nl') { const L = mine.newLens.splice(+r[0], 1)[0]; if (L) delete mine.lens[L.k]; }
      else if (k === 'lens') { const [lk, i] = [r.slice(0, -1).join(':'), +r[r.length - 1]]; (mine.lens[lk] || []).splice(i, 1); }
      else mine.atoms[k].splice(+r[0], 1);
      ui.crRes = null;
      save(); renderCreative();
    });
    view.querySelectorAll('[data-cradd]').forEach(b => b.onclick = () => {
      const it = items[+b.dataset.cradd];
      if (!it || crtHas(it.t)) return;
      crPushEv(it, it.idea ? (cs ? cs.value : 'mine') : it.cat);
      save();
      sfx('match');
      notify(`✨ "${it.t}" Monia'ya eklendi`, '✨');
      b.outerHTML = '<span class="cr-ok">✓</span>';
    });
  }

  /* 📸 Carmentagram (#/gram, #/gram/<id>, #/gram/<id>/<n>): Instagram gibi; hesaplar = kayıtlı karakterler + ilan kızları.
   * Gönderiler albümden; kayıtlı karakterin ilk gönderisi sohbetten gelir (hamilelik, dün geceki sevişme, Kıskançlık, Aşk).
   * Beğeni / takip / yorumların bu tarayıcıda: amor-stories:gram { likes: {postId: 1}, follow: {rid: 1}, cm: {postId: [{ t, ts, r }]} } */
  const GR_CAP = ['Yeni güne merhaba ☀️', 'Bu akşam dışarıdayız 🍸', 'Aynayla aram iyi bugün 🪞', 'Kahve ve ben ☕', 'Hafta sonu modu 💃', 'Bir gülümseme bırakıyorum buraya 😊',
    'Bu kare çok ben 💁‍♀️', 'Gece daha yeni başlıyor 🌙', 'Ne giysem diye 1 saat düşündüm 😅', 'Güneşi özledim 🌞', 'Sadece mutlu anlar ✨', 'Yeni saç, yeni ben 💇‍♀️',
    'Sevenlere selam 💋', 'Bugün kendimi çok güzel hissediyorum 🔥', 'Tatil nerede, ben orada 🏖️', 'Doğum günü hediyemi kendime aldım 🎁', 'Spor sonrası 💪', 'Akşam yemeği daveti kabul edildi 🍷',
    'Bu elbise başka birine yakışmazdı 😏', 'Biraz yaramazlık iyidir 😈', 'Pazar keyfi 🛋️', 'Gözlerim bir şey anlatıyor 👀', 'Kimin için hazırlandım dersiniz? 💄', 'Fotoğrafçım çok yetenekli 📸'];
  const GR_CTX = { sex: ['Dün gece hiç uyumadım 😴🔥', 'Bacaklarım hâlâ titriyor… sebebini sorma 🙈', 'Bazı geceler unutulmuyor 🌙💋', 'Bu sabah yüzümdeki gülümsemenin sebebi var 😏'],
    preg: ['Bir haberim var… 🤰💗', '{w}. hafta 🤰 karnım büyüyor', 'İçimde biri tekmeliyor 👣💕'], jealous: ['Bazıları beni unuttu galiba 🙄', 'Ben kimseye ikinci şans vermem 💅', 'Mesajlarıma geç cevap verenler… görüyorum 👀'],
    love: ['Biri beni çok mutlu ediyor 🥰', 'Kalbim artık dolu ❤️', 'Sabah mesajıyla uyanmak 💌'] };
  const GR_CM = ['Çok güzelsin 😍', 'Bu ne güzellik 🔥', 'Kraliçe 👑', 'Ölüyorum 😭😍', 'Nerede burası? 😍', 'DM\'e bak 👀', 'Kıskandım 😒', 'Bu fotoğraf yasaklanmalı 🔥', 'Mükemmel 💯', 'Çok yakışmış 💕', 'Gözlerin 😍', 'Gülüşün 💘', 'Yine olay olmuşsun 😏', 'Bu kadar güzel olmak yasak 🚨'];
  const GR_REPLY = ['Teşekkürler canım 😘', 'Sen de çok tatlısın 🙈', 'DM\'den yaz 😏', '🥰🥰', 'Beğenmene sevindim 💋', 'Seni görmek isterim 😏', 'Utandırma beni 🙈', 'Senin için çektim zaten 😈'];
  const grState = v => { try { if (v) localStorage.setItem('amor-stories:gram', JSON.stringify(v)); const s = JSON.parse(localStorage.getItem('amor-stories:gram') || '{}') || {}; return { likes: s.likes || {}, follow: s.follow || {}, cm: s.cm || {} }; } catch (e) { return { likes: {}, follow: {}, cm: {} }; } };
  const grK = n => n >= 1e6 ? (n / 1e6).toFixed(1).replace('.', ',') + ' Mn' : n >= 1e4 ? (n / 1e3).toFixed(1).replace('.', ',') + ' B' : n.toLocaleString('tr-TR');
  const grFollowers = c => (cmVip(c) ? 80000 : 1200) + cmNum(c, 'gf', 40000) * (cmVip(c) ? 9 : 1);
  function grCtx(c) {
    if (!byId(c.id)) return '';
    const w = pregWeek(c);
    if (w) return cmPick(c, 'gp' + w, GR_CTX.preg).replace('{w}', w);
    const th = currentThread(c), ms = th ? msgsOf(th) : [];
    if (th && Date.now() - activity(th) < 2 * 864e5 && ms.slice(-40).some(m => m.ev || m.evc)) return cmPick(c, 'gs', GR_CTX.sex);
    const P = l => { const p = allParams().find(x => x.who !== 'me' && low(x.label) === l); return p ? paramVal(c, p) : 0; };
    if (P('kıskançlık') >= 60) return cmPick(c, 'gj', GR_CTX.jealous);
    if (P('aşk') >= 70) return cmPick(c, 'gl', GR_CTX.love);
    return '';
  }
  function grPosts(c) {
    const pics = [...new Set([...(c.album || []), c.photo].filter(Boolean))], ctx = grCtx(c), rid = fnRid(c);
    return pics.map((u, i) => ({ id: `${rid}:${i}`, i, c, u, cap: i === 0 && ctx ? ctx : cmPick(c, 'gc' + i, GR_CAP), likes: Math.round(grFollowers(c) * (0.03 + cmNum(c, 'gl' + i, 9) / 100)),
      ago: i * 3 + 1 + cmNum(c, 'ga' + i, 3), cms: cmPicks(c, 'gm' + i, GR_CM, 2 + cmNum(c, 'gn' + i, 3)).map((t, k) => ({ who: cmPick(c, `gw${i}${k}`, [...CM_WHO, ...chars().filter(o => o !== c).map(o => o.name.split(' ')[0].toLocaleLowerCase('tr'))]), t })) }));
  }
  const grWhen = d => d === 1 ? 'dün' : `${d} gün önce`;
  function grPost(p, st) {
    const liked = !!st.likes[p.id], mine = st.cm[p.id] || [], h = fnHandle(p.c);
    return `<article class="ig-post" data-pid="${esc(p.id)}">
      <header><a href="#/gram/${p.c.id}">${avatar(p.c, 34)}<span><b>${esc(h.slice(1))}${cmVip(p.c) ? '<i class="ig-v">✓</i>' : ''}</b><small>📍 ${esc(p.c.city || 'Bir yerde')}</small></span></a></header>
      <div class="ig-img" data-igdbl style="--mtbg:${esc(grad(p.c))}"><img src="${esc(p.u)}" alt="" loading="lazy" onerror="this.remove()"><span class="ig-pop">❤️</span></div>
      <div class="ig-act"><button type="button" data-iglike class="${liked ? 'on' : ''}" aria-label="Beğen">${liked ? '❤️' : '🤍'}</button><button type="button" data-igcm aria-label="Yorum">💬</button><button type="button" data-igdm aria-label="Mesaj">✈️</button></div>
      <b class="ig-likes">${grK(p.likes + (liked ? 1 : 0))} beğenme</b>
      <p><b>${esc(h.slice(1))}</b> ${esc(p.cap)}</p>
      <button type="button" class="ig-more" data-igcm>Yorumların tümünü gör (${p.cms.length + mine.length * 2})</button>
      ${mine.slice(-1).map(m => `<p class="ig-mycm"><b>sen</b> ${esc(m.t)}</p>`).join('')}
      <small class="ig-ago">${grWhen(p.ago)}</small></article>`;
  }
  // gönderi kartlarının olayları (akış, profil, tek gönderi)
  function grBind(posts, redraw) {
    view.querySelectorAll('.ig-post').forEach(el => {
      const p = posts.find(x => x.id === el.dataset.pid);
      if (!p) return;
      const like = force => { const s = grState(); if (s.likes[p.id] && !force) delete s.likes[p.id]; else s.likes[p.id] = 1; grState(s); const on = !!s.likes[p.id], b = el.querySelector('[data-iglike]'); b.classList.toggle('on', on); b.textContent = on ? '❤️' : '🤍'; el.querySelector('.ig-likes').textContent = `${grK(p.likes + (on ? 1 : 0))} beğenme`; };
      el.querySelector('[data-iglike]').onclick = () => like();
      let tap = 0;
      el.querySelector('[data-igdbl]').onclick = () => { const now = Date.now(); if (now - tap < 350) { like(true); const h = el.querySelector('.ig-pop'); h.classList.remove('go'); void h.offsetWidth; h.classList.add('go'); } tap = now; };
      el.querySelectorAll('[data-igcm]').forEach(b => b.onclick = () => grComments(p, redraw));
      el.querySelector('[data-igdm]').onclick = () => cmChat(p.c, 'Carmentagram', pick(['Gönderimi beğendin mi? 😏', 'DM\'den yazdın demek 😏', 'Selam 👋 fotoğrafıma takıldın galiba 🙈']), true);
    });
  }
  function grComments(p, redraw) {
    const h = fnHandle(p.c).slice(1), list = () => { const mine = grState().cm[p.id] || []; return [...p.cms.map(m => `<div class="ig-cm"><b>${esc(m.who)}</b> ${esc(m.t)}</div>`),
      ...mine.flatMap(m => [`<div class="ig-cm me"><b>sen</b> ${esc(m.t)}</div>`, m.r ? `<div class="ig-cm rep"><b>${esc(h)}</b> ${esc(m.r)}</div>` : ''])].join(''); };
    const sh = sheet(`<div class="sheet-grip"></div><h3>💬 Yorumlar</h3><div class="ig-cms">${list()}</div>
      <form class="ig-cmf"><input maxlength="200" placeholder="Yorum ekle…" required><button type="submit" class="btn primary sm">Paylaş</button></form>`, 'light');
    sh.el.querySelector('form').onsubmit = e => {
      e.preventDefault();
      const inp = sh.el.querySelector('input'), t = inp.value.trim();
      if (!t) return;
      const s = grState(), l = s.cm[p.id] = s.cm[p.id] || [], m = { t, ts: Date.now(), r: '' };
      l.push(m); grState(s); inp.value = '';
      sh.el.querySelector('.ig-cms').innerHTML = list();
      // 💬 o da cevap verir; kayıtlı karaktere ❤️ Aşk +1
      setTimeout(() => { const s2 = grState(), mm = (s2.cm[p.id] || []).find(x => x.ts === m.ts); if (!mm) return; mm.r = pick(GR_REPLY); grState(s2); if (byId(p.c.id)) { cmParam(p.c, 'aşk', 1); save(); } const box = sh.el.querySelector('.ig-cms'); if (box) box.innerHTML = list(); }, 1200);
      if (redraw) setTimeout(redraw, 1300);
    };
  }
  // 📖 bir hesabın bugünkü hikayeleri: albümünden 2–4 kare, her birinde bir yazı (gün boyu aynı)
  const grStoryItems = c => { const day = Math.floor(Date.now() / 864e5), pics = [...new Set([c.photo, ...(c.album || [])].filter(Boolean))];
    return cmPicks(c, 'sd' + day, pics, Math.min(pics.length, 2 + cmNum(c, 'sn' + day, 3))).map((u, k) => ({ u, cap: cmPick(c, `sk${day}${k}`, GR_CAP), h: 1 + cmNum(c, `sh${day}${k}`, 20) })); };
  /* 📖 hikaye izleyici: üstteki çubuklar o hesabın hikayeleri (kişi başına parça parça); 4,5 sn'de bir sonraki kare, bitince sıradaki hesap.
   * Sağa dokun ileri, sola geri; yanıt sohbet açar. İzlenen hesaplar ui.grSeen'de (halka grileşir) */
  function grStories(list, start) {
    let ci = start, k = 0, t = null;
    const ov = document.createElement('div');
    ov.className = 'ig-story';
    document.body.appendChild(ov);
    const seen = ui.grSeen = ui.grSeen || new Set();
    const close = () => { clearTimeout(t); ov.remove(); document.querySelectorAll('[data-igsto]').forEach(b => b.classList.toggle('seen', seen.has(fnRid(list[+b.dataset.igsto])))); };
    const step = d => {
      const items = grStoryItems(list[ci]);
      k += d;
      if (k >= items.length) { ci++; k = 0; }
      if (k < 0) { ci--; k = ci >= 0 ? grStoryItems(list[ci]).length - 1 : 0; }
      if (ci < 0) { ci = 0; k = 0; }
      show();
    };
    const show = () => {
      clearTimeout(t);
      if (ci >= list.length) return close();
      const c = list[ci], items = grStoryItems(c), it = items[k];
      seen.add(fnRid(c));
      ov.innerHTML = `<div class="ig-sbars">${items.map((_, j) => `<i class="${j < k ? 'done' : j === k ? 'run' : ''}"></i>`).join('')}</div>
        <div class="ig-sh">${avatar(c, 34)}<b>${esc(fnHandle(c).slice(1))}</b><small>${it.h} sa</small><button type="button" data-sx aria-label="Kapat">✕</button></div>
        ${it.u ? `<img src="${esc(it.u)}" alt="">` : ''}<span class="ig-stk">${esc(it.cap)}</span>
        <button type="button" class="ig-sprev" data-sp aria-label="Önceki"></button><button type="button" class="ig-snext" data-sn aria-label="Sonraki"></button>
        <form class="ig-srep"><input placeholder="${esc(c.name.split(' ')[0])} kişisine yanıt ver…" maxlength="200"><button type="submit">➤</button></form>`;
      t = setTimeout(() => step(1), 4500);
      ov.querySelector('input').onfocus = () => clearTimeout(t);
      ov.querySelector('form').onsubmit = e => { e.preventDefault(); const v = ov.querySelector('input').value.trim(); close(); cmChat(c, 'Carmentagram', v ? `Hikayeme "${v}" yazmışsın 😏 devam et bakalım…` : 'Hikayeme yanıt vermişsin 😏', true); };
    };
    ov.onclick = e => { if (e.target.closest('[data-sx]')) return close(); if (e.target.closest('[data-sn]')) step(1); if (e.target.closest('[data-sp]')) step(-1); };
    window.addEventListener('hashchange', close, { once: true });
    show();
  }
  const grBar = back => `<div class="ws-bar ig-bar"><a class="cm-back" href="${back}" aria-label="Geri">${ICON.arrowLeft}</a><a class="ig-logo" href="#/gram">Carmentagram</a><span class="cm-url">🔒 carmentagram.com</span>${ctxHelp('cm-back')}</div>`;
  const grTabs = cur => `<div class="ig-tabs"><a href="#/gram" class="${cur === 'feed' ? 'on' : ''}">🏠 Akış</a><a href="#/gram/kesfet" class="${cur === 'kesfet' ? 'on' : ''}">🔍 Keşfet</a></div>`;
  // 🔍 Keşfet: bütün hesapların gönderileri karışık ızgara (her girişte rastgele sıra, her 7'den biri büyük); arama hesap bulur
  function renderGramExplore() {
    const q = low(ui.grQ), all = cmAll(), seed = ui.grSeed || (ui.grSeed = Math.random()), st = grState();
    const accts = q ? all.filter(c => low([c.name, c.city, c.job, fnHandle(c)].join(' ')).includes(q)) : [];
    const posts = q ? accts.flatMap(grPosts) : all.flatMap(grPosts).sort((a, b) => +sysHash(seed + a.id) - +sysHash(seed + b.id)).slice(0, ui.grEN || 45);
    view.innerHTML = `<div class="ig-site">${grBar('#/booble')}${grTabs('kesfet')}
      <div class="ig-search"><input id="igQ" type="search" placeholder="🔍 Ara: isim, şehir, meslek…" value="${esc(ui.grQ || '')}"></div>
      ${q ? `<div class="ig-accts">${accts.map(c => `<a class="ig-acct" href="#/gram/${c.id}">${avatar(c, 46)}<span><b>${esc(fnHandle(c).slice(1))}${cmVip(c) ? '<i class="ig-v">✓</i>' : ''}</b><small>${esc(c.name)} · ${grK(grFollowers(c))} takipçi${st.follow[fnRid(c)] ? ' · ✓ takiptesin' : ''}</small></span></a>`).join('') || '<div class="cm-empty">Sonuç yok</div>'}</div>` : ''}
      <div class="ig-xgrid">${posts.map((p, i) => `<a href="#/gram/${p.c.id}/${p.i}" class="${!q && i % 7 === 3 ? 'big' : ''}" style="--mtbg:${esc(grad(p.c))}"><img src="${esc(p.u)}" alt="" loading="lazy" onerror="this.remove()"><span>❤️ ${grK(p.likes)}</span></a>`).join('')}</div>
      ${!q && posts.length >= (ui.grEN || 45) ? '<div class="ws-btns cf-more"><button type="button" class="btn ghost" id="igXMore">⬇️ Daha fazla</button></div>' : ''}
      <footer class="cm-foot">© Carmentagram · Hesaplar kurgusaldır, 18+</footer></div>`;
    const inp = $('#igQ');
    inp.oninput = () => { ui.grQ = inp.value; renderGramExplore(); const n = $('#igQ'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); };
    const more = $('#igXMore');
    if (more) more.onclick = () => { ui.grEN = (ui.grEN || 45) + 45; const y = window.scrollY; renderGramExplore(); window.scrollTo(0, y); };
  }
  function renderGram(id, n) {
    if (id === 'kesfet') { ui.grSeed = Math.random(); ui.grEN = 45; return renderGramExplore(); }
    const c = id && cmFind(id);
    if (c) return n != null ? renderGramPost(c, +n) : renderGramProfile(c);
    const st = grState(), all = cmAll(), fol = all.filter(x => st.follow[fnRid(x)]), stories = [...fol, ...all.filter(x => !st.follow[fnRid(x)])].filter(cmOnline).slice(0, 18);
    const posts = [...fol, ...all].filter((x, i, a) => a.indexOf(x) === i).flatMap(x => grPosts(x).slice(0, st.follow[fnRid(x)] ? 3 : 1)).sort((a, b) => a.ago - b.ago || (st.follow[fnRid(b.c)] ? 1 : 0) - (st.follow[fnRid(a.c)] ? 1 : 0));
    const shown = posts.slice(0, ui.grN || 15);
    view.innerHTML = `<div class="ig-site">${grBar('#/booble')}${grTabs('feed')}
      <div class="ig-stories">${stories.map((x, i) => `<button type="button" class="ig-sto${(ui.grSeen || new Set()).has(fnRid(x)) ? ' seen' : ''}" data-igsto="${i}"><span>${avatar(x, 62)}</span><small>${esc(x.name.split(' ')[0])}</small></button>`).join('')}</div>
      ${!fol.length ? '<div class="ig-tip">➕ Birilerini takip et: akışında onların bütün gönderileri görünür.</div>' : ''}
      <div class="ig-feed">${shown.map(p => grPost(p, st)).join('')}</div>
      ${posts.length > shown.length ? '<div class="ws-btns cf-more"><button type="button" class="btn ghost" id="igMore">⬇️ Daha fazla</button></div>' : ''}
      <footer class="cm-foot">© Carmentagram · Hesaplar kurgusaldır, 18+</footer></div>`;
    grBind(shown, null);
    view.querySelectorAll('[data-igsto]').forEach(b => b.onclick = () => grStories(stories, +b.dataset.igsto));
    const more = $('#igMore');
    if (more) more.onclick = () => { ui.grN = (ui.grN || 15) + 15; const y = window.scrollY; renderGram(); window.scrollTo(0, y); };
  }
  function renderGramProfile(c) {
    const st = grState(), posts = grPosts(c), rid = fnRid(c), fol = !!st.follow[rid], h = fnHandle(c).slice(1);
    view.innerHTML = `<div class="ig-site">${grBar('#/gram')}
      <div class="ig-prof">${avatar(c, 86)}<div class="ig-stats"><span><b>${posts.length + cmNum(c, 'gp', 120)}</b><small>gönderi</small></span><span><b>${grK(grFollowers(c) + (fol ? 1 : 0))}</b><small>takipçi</small></span><span><b>${grK(80 + cmNum(c, 'gt', 900))}</b><small>takip</small></span></div></div>
      <div class="ig-bio"><b>${esc(c.name)}${cmVip(c) ? '<i class="ig-v">✓</i>' : ''}</b><small>${esc([c.job, c.city].filter(Boolean).join(' · '))}</small><p>${esc(c.bio || cmAbout(c)[1].split('. ')[0])}</p><small>@${esc(h)}${c.zodiac ? ' · ✦ ' + esc(c.zodiac) : ''}</small></div>
      <div class="ig-btns"><button type="button" class="btn ${fol ? 'ghost' : 'primary'}" id="igFol">${fol ? '✓ Takiptesin' : 'Takip et'}</button><button type="button" class="btn ghost" id="igDm">✈️ Mesaj</button>${byId(c.id) ? `<a class="btn ghost" href="#/p/${c.id}">👤</a>` : ''}</div>
      <div class="ig-grid">${posts.map((p, i) => `<a href="#/gram/${c.id}/${i}" style="--mtbg:${esc(grad(c))}"><img src="${esc(p.u)}" alt="" loading="lazy" onerror="this.remove()">${st.likes[p.id] ? '<i>❤️</i>' : ''}</a>`).join('')}</div>
      <footer class="cm-foot">© Carmentagram · Hesaplar kurgusaldır, 18+</footer></div>`;
    $('#igFol').onclick = () => { const s = grState(); if (s.follow[rid]) delete s.follow[rid]; else { s.follow[rid] = 1; sfx('match'); } grState(s); renderGramProfile(c); };
    $('#igDm').onclick = () => cmChat(c, 'Carmentagram', pick(['Selam 👋 profilime bakıyordun galiba 😏', 'DM\'den yazdın demek 😏', 'Takip ettiğin için teşekkürler 😘']), true);
  }
  function renderGramPost(c, n) {
    const posts = grPosts(c), p = posts[Math.max(0, Math.min(posts.length - 1, n))];
    view.innerHTML = `<div class="ig-site">${grBar('#/gram/' + c.id)}<div class="ig-feed">${p ? grPost(p, grState()) : ''}</div></div>`;
    grBind([p], () => renderGramPost(c, n));
  }

  /* 🎮 Adult Game (#/oyun): oyunlar. İlki 🗂️ Problematic Subjects (#/oyun/ps): ofiste görevlisin; her gün 5 hanımefendi gelir, ricalarını
   * en sevdikleri şeylerle karşılarsın (her ziyarette en fazla 3 hareket). Bölüm = 3 gün; bölüm puanı hedefi geçerse sonraki bölüm.
   * Hareketler 🥉 bronz → 🥈 silver → 🥇 gold → 💜 platin → 💎 elmas (yalnızca easter egg / özel görev). Gün sonunda puana göre 📦 kutu → yeni hareket.
   * Ziyaretler arasında 📱 mesajlar gelir: bonus, yeni hanım, ipucu, görev, gizli dosya. Durum S().game.ps */
  const PS_TIERS = [['bronz', '🥉 Bronz', 10], ['silver', '🥈 Silver', 20], ['gold', '🥇 Gold', 35], ['platin', '💜 Platin', 55], ['elmas', '💎 Elmas', 80]];
  const psTier = k => PS_TIERS.findIndex(t => t[0] === k);
  const PS_POS = [['Kissing', 'bronz', 'tease'], ['Show Tits', 'bronz', 'tease'], ['Show Ass', 'bronz', 'tease'], ['Front Hugging', 'bronz', 'tease'], ['Back Hugging', 'bronz', 'tease'], ['Lap Kissing', 'bronz', 'tease'],
    ['Handjob', 'silver', 'oral'], ['Blowjob', 'silver', 'oral'], ['Cunnilingus', 'silver', 'oral'], ['Titfuck', 'silver', 'oral'], ['69', 'silver', 'oral'], ['Facesitting', 'silver', 'oral'], ['Deepthroat', 'silver', 'oral'],
    ['Missionary', 'gold', 'vag'], ['Cowgirl', 'gold', 'vag'], ['Spooning', 'gold', 'vag'], ['Doggy', 'gold', 'vag'], ['Standing', 'gold', 'vag'], ['Ondesk', 'gold', 'vag'], ['Lap Sex', 'gold', 'vag'],
    ['Standing doggy', 'platin', 'rough'], ['Full Nelson', 'platin', 'rough'], ['Spooning Anal', 'platin', 'anal'], ['Cowgirl Anal', 'platin', 'anal'], ['Standing Anal', 'platin', 'anal'], ['Rough Anal', 'platin', 'anal'],
    ['Hotdogging', 'elmas', 'special'], ['Reverse Titfuck', 'elmas', 'special'], ['Sex toys', 'elmas', 'special'], ['Cat Girl', 'elmas', 'special'], ['Breastfeeding', 'elmas', 'special'], ['Squirt', 'elmas', 'special']]
    .map(([t, tier, cat]) => ({ t, tier, cat }));
  const psPos = t => PS_POS.find(p => p.t === t);
  const PS_CAT = { tease: '💋 Isınma', oral: '👅 Ağız', vag: '❤️ Önden', rough: '⚡ Sert', anal: '🍑 Arkadan', special: '💎 Sıradışı' };
  /* 🪜 Kademeli Eğlence (th.kd = { lvl, done }): olaylar PS_POS'un 5 derecesine göre kademelenir (bronz 1 … elmas 5).
   * O kademeden bir olay yapılıp boşalınca sonraki kademe açılır; üst kademedeki olayı reddeder. PS_POS'ta olmayan olaylar serbest */
  const KD = [{ ic: '🥉', name: 'Isınma' }, { ic: '🥈', name: 'Ağız' }, { ic: '🥇', name: 'Önden' }, { ic: '💜', name: 'Sert & Arkadan' }, { ic: '💎', name: 'Sıradışı' }];
  const kdTier = e => { const t = String((e || {}).title || '').toLocaleLowerCase('tr').replace(/[^\p{L}\d\s]/gu, '').trim(), p = PS_POS.find(x => x.t.toLocaleLowerCase('tr') === t); return p ? psTier(p.tier) + 1 : 0; };
  const kdCum = e => { const t = String((e || {}).title || '').toLocaleLowerCase('tr'); return t === 'orgazm' || ((e || {}).tags || []).some(x => String(x).toLocaleLowerCase('tr') === 'boşalma'); };
  // ret: istenen kademeye göre; {e} istenen olay, {k} şu anki kademe adı
  const KD_NO = {
    2: ['Hop hop, {e} mi? Daha öpüşmeyi bitirmedik bile 😏', 'Acele etme yakışıklı… önce beni biraz ısıt, sonra ağzımı düşünürüz 🙈', '{e} için erken. Şimdilik sadece {k}, sabret 😘',
      'Önce dudaklarımı hak et, sonra {e} konuşuruz 💋', 'Mm-mm 🙅‍♀️ biraz daha sarıl bana, oraya sonra geleceğiz.'],
    3: ['{e}? Daha o kadar ısınmadım 😳', 'Yavaş ol… içime almadan önce bana biraz daha emek ver 😏', 'Henüz {k} aşamasındayız, {e} sonra 💕',
      'Sabırsız şey 😅 önce beni bir kere boşalt, sonra bakarız.', 'Hayır, daha değil. {e} için beni ikna etmen lazım 😈'],
    4: ['{e} mi?! O kadar da hızlı değil 😳', 'Sertliği hak etmedin daha 😏 önce bildiğin gibi seviş benimle.', 'Arkadan mı? Hah, rüyanda 😂 önce {k} aşamasını bitir.',
      'Bunu ancak güvendiğim adama yaparım… henüz o kadar değil 🙈', 'Yok yok, {e} şimdi olmaz. Bana biraz daha zaman ver 💋'],
    5: ['{e}? Sen beni ne sandın 😳 o kadar ileri gitmedik daha.', 'Bu benim en gizli tarafım… onu en sona saklıyorum 😈', 'Daha {k} aşamasındayken {e} mi? Çok bekleyeceksin 😏',
      'Olmaz. Önce bütün kademeleri geç, sonra seni şaşırtırım ✨', 'Hmm… belki ileride. Şimdi değil 🙅‍♀️']
  };
  // yeni kademe açılınca: {k} yeni kademe adı
  const KD_UP = {
    2: ['Mmm… beni iyice ısıttın 🥵 şimdi ağzımla teşekkür etmek istiyorum.', 'Tamam, kazandın 😏 artık dudaklarım başka işler için de hazır.', 'Off… şimdi biraz aşağı inmeme izin ver 😈'],
    3: ['Artık seni içimde istiyorum… daha fazla bekletme 😳', 'Ağzım yetmedi, şimdi bütün vücudum seni istiyor 🔥', 'Yatağa gel… bu sefer gerçekten 💕'],
    4: ['Biraz daha sert olabilirsin artık 😈', 'Sana güveniyorum… arkadan da olur, ama yavaş başla 🍑', 'Bu gece sınırlarımı zorlamak istiyorum 🥵'],
    5: ['Hiç kimseye göstermediğim tarafımı göstermeye hazırım ✨', 'Artık hiçbir kuralım yok… ne istersen 😈', 'Sen bunu hak ettin; şimdi gerçek sürpriz başlıyor 💎']
  };
  const KD_TOP = ['Daha fazlası yok… bütün kademeleri birlikte geçtik 💎😍', 'Zirvedeyiz bebeğim, bu geceyi unutmayacağım 💎'];
  // 🗣️ hanımın konuşması: giriş (kim, nasıl biri) + rica (türüne göre) + bazen en sevdiğine ince bir ipucu + kapanış
  const PS_INTRO = ['Merhaba… ben {name}, {job} olarak çalışıyorum. Bana seni tavsiye ettiler.', 'İyi günler. Randevum vardı; {name} ben. Biraz erken geldim galiba 🙈',
    'Kapıyı kapatır mısın? Kimse görmesin beni burada… Ben {name}.', 'Of, ne gün ama… Ben {name}. {job} olunca insanın hiç kendine vakti kalmıyor.',
    'Selam yakışıklı 😏 adım {name}. Koridorda geçerken hep göz göze geliyorduk, fark ettin mi?', 'Geç kalmadım değil mi? Toplantıdan kaçtım, kimseye söyleme 🤫',
    'Merhaba, {name}. İlk kez geliyorum, ne yapacağımı tam bilmiyorum açıkçası…', 'Sonunda! Bütün hafta bu randevuyu bekledim. Ben {name} 💋',
    'Ben {name}. Arkadaşlarım burayı anlatınca inanmadım, kendi gözümle görmek istedim 😏', 'Hey… {name} ben. Öğle arasında geldim; çok vaktim yok ama çok isteğim var 😈'];
  const PS_PERS = { 'Utangaç': 'Biraz utangacım, kusura bakma; yüzüm kızarırsa gülme olur mu? 🙈', 'Flörtöz': 'Gözlerime bakışından anladım, sen de beni beğendin 😏',
    'Özgüvenli': 'Ne istediğimi bilen bir kadınım, lafı dolandırmayacağım.', 'Şımarık': 'Ben şımartılmaya alışkınım, bunu baştan söyleyeyim 💅', 'Romantik': 'Biraz romantizm, biraz yavaşlık… kalbim de dahil olsun istiyorum 🌹',
    'Asi': 'Kurallara uymam; bugün de uymayacağım 😈', 'Soğuk': 'Herkes beni soğuk sanıyor. Bakalım sen beni eritebilecek misin ❄️', 'Gizemli': 'Benim hakkımda çok soru sorma… sadece hisset 🖤',
    'Anaç': 'Önce bir çay koyayım, sonra anlat bakalım; acele yok 🫶' };
  const PS_REQ = {
    tease: ['Bugün çok gerginim. Bütün sabah ekrana baktım; şimdi sadece biraz ilgi, sarılma, belki birkaç öpücük istiyorum 🥺', 'Yeni bluzumu kimse fark etmedi. Sen bakar mısın? Hatta… biraz daha yakından bakar mısın? 😏',
      'Öpüşmeyi özledim. Yıllardır kimse beni doğru dürüst öpmedi; dudaklarım unuttu sanki 💋', 'Acelem yok. Önce ısınalım, yavaş yavaş… seni tanımak istiyorum.', 'Bugün sadece göstermek istiyorum; dokunmak sonra, belki 🙈'],
    oral: ['Dilin hakkında dedikodular duydum. Söylediklerinin yarısı doğruysa bugün çok şanslı bir kadınım 😏', 'Toplantıda bütün gün konuştum; şimdi ağzımı başka bir şey için kullanmak istiyorum 😈',
      'Masanın altına girmeye ne dersin? Ben koltukta otururken… kimse fark etmez 👅', 'Kocam bana hiç ağızla yapmadı. On iki yıl! Bugün bunu telafi etmek istiyorum 🥺', 'Bacaklarımın arasında bir sızı var; sadece dilin dindirebilir sanki…'],
    vag: ['Bu masanın üstünde daha önce hiç… ama hep hayal ettim 😳', 'Kocam aylardır dokunmuyor. İçimde bir boşluk var; doldurulmayı bekliyor 🥺',
      'Artık beni düzgünce bir sev. Klasik ama tam; sonuna kadar 🔥', 'Geçen hafta rüyamda sendin. Uyanınca çarşaflar ıslaktı; bugün rüyayı gerçek yapalım.', 'Sana sarılıp içimde hissetmek istiyorum. Başka hiçbir şey düşünmeden.'],
    rough: ['Bugün nazik olma, hak ettim. Patronum bütün gün bağırdı; şimdi sıra bende bağırmakta 😈', 'Saçımı çek, beni duvara yasla. Sonra yarın sandalyeye oturamayayım ⚡',
      'Sert bir gün geçirdim, sert bitirmek istiyorum. Bacaklarım titresin.', 'Herkes bana prenses gibi davranıyor; bıktım. Bugün beni bir kadın gibi al 🔥'],
    anal: ['Arka kapıdan girmeye ne dersin? Hiç kimseye izin vermedim ama sana… belki 🍑', 'Hiç denemediğim bir şey var; arkadan. Korkuyorum ama çok da merak ediyorum 😳',
      'Kalçamı herkes övüyor; sen başka türlü öv 🍑', 'Kocamın bilmediği tek yerim kaldı. Onu da sana vermek istiyorum 🤫'],
    special: ['Bana sıradan şeyler sunma; şaşırt beni ✨', 'Hiç kimsenin bilmediği bir şey göster bana 💎'] };
  const PS_FAVHINT = { 'Kissing': 'Dudaklarım kurudu, biliyor musun…', 'Show Tits': 'Bugün sütyen giymedim; fark ettin mi? 🙈', 'Show Ass': 'Bu etek arkadan nasıl duruyor sence? 🍑', 'Front Hugging': 'Bazen sadece sımsıkı sarılmak yeter.',
    'Back Hugging': 'Arkadan sarılmana bayılırım.', 'Lap Kissing': 'Kucağına oturup öpüşmek… ah.', 'Handjob': 'Ellerim çok becerikli, inan bana.', 'Blowjob': 'Bir şeyi ağzımda tutmayı çok severim 🙈',
    'Cunnilingus': 'Bacaklarımın arası seni bekliyor 😳', 'Titfuck': 'Göğüslerimle neler yapabileceğimi bilsen…', '69': 'Aynı anda ikimiz de… düşünsene 😈', 'Facesitting': 'Yüzüne oturmayı hep hayal ettim 😈',
    'Deepthroat': 'Boğazım çok derin, söyleyeyim 😏', 'Missionary': 'Gözlerine bakarak… klasik ama en güzeli.', 'Cowgirl': 'Üstte olmayı severim; kontrol bende olsun 😏', 'Spooning': 'Yan yatıp arkadan sarılmanı severim.',
    'Doggy': 'Dört ayak üstünde… evet, bunu söyledim 🙈', 'Standing': 'Ayakta, duvara yaslanarak…', 'Ondesk': 'Bu masa çok sağlam görünüyor 😏', 'Lap Sex': 'Kucağında olmak, yüz yüze…',
    'Standing doggy': 'Masaya eğilmemi ister misin? 😈', 'Full Nelson': 'Bacaklarımı tamamen açmanı istiyorum.', 'Spooning Anal': 'Yan yatıp… arkadan, yavaşça 🍑', 'Cowgirl Anal': 'Üstte ama… arkadan 😳',
    'Standing Anal': 'Ayakta, arkadan, duvara yaslanmış…', 'Rough Anal': 'Arkadan ve hiç acımadan 😈' };
  const PS_TAIL = ['Sence bana yardım edebilir misin? 🥺', 'Ne yapacağını sen bilirsin… beni şaşırt 😈', 'Ama acele etme, bütün öğleden sonram boş.', 'Kimseye söylemeyeceğiz değil mi? 🤫',
    'Hayal kırıklığına uğratma beni 😏', 'Bu ofisin en iyisi olduğunu söylediler; kanıtla 💋', 'Hadi… daha fazla bekletme.', 'Kocam sanıyor ki alışverişteyim 🛍️'];
  const PS_REACT = { fav: ['Tam da bunu istiyordum!! 😍🔥', 'Nasıl bildin?! Bu benim en sevdiğim 🥵', 'Aaahh evet… işte bu ⭐'], like: ['Mmm… çok güzel 😌', 'Bunu severim 💕', 'Devam et 😏'],
    meh: ['Hmm… fena değil 🙂', 'Olabilir…', 'Peki 😐'], bad: ['Ay hayır, bunu sevmem 😒', 'Bunu istememiştim…', 'Dur dur, başka bir şey 😣'] };
  // 🌟 özel hanımlar: patron her bölümün 3. gününün son ziyaretçisi; diğerleri mesaja verdiğin cevapla gelir. boost: o hanımdan gelen zevk çarpanı
  const PS_VIP = { boss: { title: '👩‍💼 Patron Hanım', pool: ['gold', 'platin'], req: 'Kapıyı kilitle. Bu şirkette herkes benden korkar ama ben de bazen… korkutulmak isterim. Ne sevdiğimi bulursan terfi senin 😏' },
    acc: { title: '📊 Muhasebeci Hanım', pool: ['silver'], req: 'Rakamlar beni çok yordu; bütün gün bilanço, fatura, vergi… Biraz ağızdan rahatlama? Kimse hesap sormaz 😳' },
    hr: { title: '🗂️ İK Müdürü', pool: ['gold'], req: 'Hakkında bir şikayet var. Ama dosyayı kapatmanın bir yolu olabilir… Kendini masamda savun 😈' },
    myst: { title: '🎭 Gizemli Müşteri', pool: ['platin'], req: 'Kimse beni tanımıyor burada; maskem de çıkmayacak. Ama istediğim her şeyi yaparım… sen de yapacak mısın? 🖤' },
    curious: { title: '😏 Meraklı Komşu', pool: ['gold', 'silver'], req: 'Mesajlaşmamızdan sonra dayanamadım, geldim. Bakalım dediğin kadar var mı 😏' },
    eager: { title: '🏃‍♀️ Sabırsız Hanım', pool: ['silver', 'gold'], req: 'Odana gelebilir miyim diye sormuştum ya… işte geldim. Sabırsızlıktan ölüyorum 🥵' },
    friend: { title: '👯 Arkadaşın arkadaşı', pool: ['silver', 'gold'], req: 'Arkadaşım anlata anlata bitiremedi. Kıskandım açıkçası… bana da aynısını yap, hatta daha fazlasını 😏' },
    bday: { title: '🎂 Doğum günü kızı', pool: ['gold', 'silver'], req: 'Bugün benim günüm 🥳 Hediyemi paket yapma; burada, şimdi aç 🎁' },
    yoga: { title: '🧘 Yoga Hocası', pool: ['gold', 'platin'], req: 'Esnekliğimi merak ediyordun ya… bacaklarımın nereye kadar açıldığını görmek ister misin? 🧘‍♀️' } };
  const PS_BOX = [[600, 'platin', 2], [380, 'gold', 2], [200, 'silver', 2], [60, 'bronz', 1]];
  const psTarget = L => 450 + (L - 1) * 350;
  const PS_EGGS = { hotdog: ['Hotdogging', '🗂️ Gizli dosyayı açtın'], plant: ['Reverse Titfuck', '🪴 Saksıda bir şey vardı…'], combo: ['Sex toys', '🔗 Show Ass → Doggy → Standing doggy kombosu'],
    boss: ['Cat Girl', '👩‍💼 Patron Hanım\'ın en sevdiğini buldun'], star: ['Breastfeeding', '⭐ Tek hanımdan 300+ zevk'], task: ['Squirt', '📋 Özel görevi tamamladın'] };
  /* 💬 mesajlar = kısa konuşmalar: n[0]'dan başlar; her düğümde iki cevap a / b = [etiket, etki, karşılık, sonraki düğüm].
   * Karşılık [istiyorsa, istemiyorsa] olabilir (hamilelik konuşmasında hanımın bebek isteğine göre). {name} son hanım, {fav} onun en sevdiği.
   * Etki: lady:<vip>[+] (sıraya girer, + daha istekli) · bonus (gün sonu ×1,2) · pts:N · hint · boost:N (sıradaki ×N) · task · egg ·
   * pill (hap alır, hamilelik yok) · nopill (risk ×1,6) · nopill+ (üstelik bebek istiyorsa +20) */
  const PS_CONV = [
    { k: 'eager', from: '💌 Bilinmeyen numara', n: [
      { t: 'Acaba odana gelsem müsait olur musun? 🙈', a: ['Tabi gel, neden ki? 😏', '', 'Bilmem… belki konuşmak için, belki başka bir şey için 😏', 1], b: ['Bugün çok yoğunum', 'none', 'Peki… başka zaman 😔'] },
      { t: 'Ne giysem? Etek mi, pantolon mu? 👗', a: ['Etek 😏', 'lady:eager', 'Altına bir şey giymeyeceğim o zaman 😈 geliyorum!'], b: ['Hiçbir şey 😈', 'lady:eager+', 'Deli! Paltoyla geliyorum o zaman 🙈🔥 (+%40)'] }] },
    { k: 'curious', from: '😏 Komşu', n: [
      { t: 'Çok mu uzun aletin? Kızlar konuşuyor da 🙈', a: ['Gel de gör 😏', '', 'Cesursun… peki önce bir rakam versene 📏', 1], b: ['Ayıp ama 🙈', 'pts:20', 'Utandın mı? Çok tatlısın 💕 (+20)'] },
      { t: 'Kaç santim? Dürüst ol 😏', a: ['Gelince ölçersin', 'lady:curious', 'Cetvelimi getiriyorum 📏😈'], b: ['Yetecek kadar 😎', 'lady:curious+', 'Bu cevap daha da meraklandırdı… koşarak geliyorum! (+%40)'] }] },
    { k: 'bonus', from: '👩‍💼 Patron Hanım', n: [
      { t: 'Bugünkü performansına bakacağım. İyi iş çıkarırsan gün sonu güzel bir sürpriz var 😏', a: ['Sizi hayal kırıklığına uğratmam 😏', '', 'Göreceğiz. Bu arada… gün sonunda benim için de bir saat ayırabilir misin? 💼', 1], b: ['Biraz baskı yapıyorsunuz…', 'none', 'Baskı altında daha iyi çalışırsın sanmıştım 🙄'] },
      { t: 'Ayırır mısın, ayırmaz mısın?', a: ['Sizin için her zaman', 'bonus', 'Doğru cevap. Gün sonu zevk ×1,2 💼'], b: ['Önce iş, sonra keyif', 'pts:25', 'Profesyonelliğine bayıldım (+25)'] }] },
    { k: 'hint', from: '💌 Kulisten', n: [
      { t: 'Sıradaki hanımın en çok neyi sevdiğini biliyorum… söyleyeyim mi? Karşılığında bir kahve ☕', a: ['Söyle, kahve benden ☕', 'hint', 'Kulağını getir: {fav} 🤫'], b: ['Kendim bulurum', 'boost:1.15', 'Özgüvenine bayıldım 😏 sıradakini bu havayla karşıla (+%15)'] }] },
    { k: 'acc', from: '📞 Muhasebe', n: [
      { t: 'Muhasebeci Hanım çok gergin, bütün gün bağırıyor. Ona bir randevu ayarlayayım mı? 😳', a: ['Ayarla, ben hallederim', 'lady:acc', 'Tamam, sıradan sonra yanında 📊'], b: ['Bugün olmaz', 'none', 'Peki, ama bağırırsa senin suçun 😅'] }] },
    { k: 'hr', from: '📧 İK', n: [
      { t: 'Hakkında bir şikayet var. Odama gelir misin, yoksa ben mi geleyim?', a: ['Siz gelin, kapım açık 😏', '', 'Cesursun… Şikayeti kimin yaptığını merak etmiyor musun?', 1], b: ['Şikayet de ne demek?!', 'pts:-30', 'Bu tavır dosyana yazıldı (−30) 📝'] },
      { t: 'Söyleyeyim mi?', a: ['Söyleyin', 'lady:hr', 'Bendim 😈 geliyorum, savunmanı hazırla'], b: ['Önemli değil', 'lady:hr+', 'Umursamaz tavrın… çok çekici. Geliyorum (+%40) 🗂️'] }] },
    { k: 'myst', from: '🎭 Bilinmeyen', n: [
      { t: 'Kimse beni tanımıyor… seni ziyaret edebilir miyim?', a: ['Kapım açık 🖤', '', 'Tek şartım var: maskem çıkmayacak. Kabul mü?', 1], b: ['Tanımadığım biriyle olmaz', 'none', 'Yazık… kaçırdın 🖤'] },
      { t: 'Maske kalacak. Kabul mü?', a: ['Kabul 🖤', 'lady:myst', 'Geliyorum…'], b: ['Maskeyi ben çıkarırım 😈', 'lady:myst+', 'Hmm… deneyebilirsin 🖤 (+%40)'] }] },
    { k: 'task', from: '📋 Yönetim', n: [
      { t: 'Özel görev: bugün 2 hanıma Cunnilingus yapar mısın? Ödül 💎', a: ['Kabul, görev benim', 'task', 'Görev başladı 📋 (0/2)'], b: ['Bugün değil', 'none', 'Peki, başka sefere.'] }] },
    { k: 'egg', from: '🗂️ Gizli dosya', n: [
      { t: '"İçeri girmeden… arkadan… sosis gibi 🌭" Bu dosyayı açmak ister misin?', a: ['Aç bakalım 👀', 'egg', 'Dosya açıldı… 💎'], b: ['Sil gitsin', 'none', 'Dosya silindi. Merak etmedin mi? 🤔'] }] },
    { k: 'flirt', from: '😘 Resepsiyon', n: [
      { t: 'Bugün koridorda herkes senden bahsediyor 🙈', a: ['Ne diyorlar? 😏', '', 'Söyleyemem… ama biri "elleri sihirli" dedi 😳 Doğru mu?', 1], b: ['Dedikodu sevmem', 'none', 'Sen bilirsin 🙄'] },
      { t: 'Doğru mu bu?', a: ['Gel dene 😏', 'boost:1.2', 'Mesaim bitince… 🙈 (sıradaki +%20, söylentiler yayılıyor)'], b: ['Abartıyorlar', 'pts:10', 'Alçakgönüllü de… (+10)'] }] },
    { k: 'soft', from: '💬 Sıradaki hanım', n: [
      { t: 'Az sonra geleceğim. Nazik olur musun? Biraz çekiniyorum 🥺', a: ['Söz, çok nazik olacağım', 'boost:1.2', 'Rahatladım… geliyorum 💕 (+%20)'], b: ['Bugün sert günümdeyim 😈', 'boost:0.9', 'Ay… biraz korktum ama geliyorum 😳 (−%10)'] }] },
    { k: 'late', from: '💬 Sıradaki hanım', n: [
      { t: 'Biraz gecikeceğim, beklersin değil mi? 😇', a: ['Seni her zaman beklerim', 'boost:1.1', 'Ne tatlısın 💋 (+%10)'], b: ['Geç kalanı almıyorum', 'pts:-10', 'Pff… geliyorum işte 😤 (−10)'] }] },
    { k: 'friend', from: '👯 Bir arkadaş', n: [
      { t: 'Arkadaşım bana senden bahsetti… o kadar iyi misin gerçekten? 😳', a: ['Gel de karar ver', 'lady:friend', 'Tamam, geliyorum! Hayal kırıklığı istemem 😏'], b: ['Abartıyor', 'pts:10', 'Alçakgönüllülüğe bayıldım 🙈 (+10)'] }] },
    { k: 'jealous', from: '😤 Dünkü hanım', n: [
      { t: 'Bugün başka kadınlar da geliyor mu?! 😤', a: ['Sadece sen varsın 😇', '', 'Yalancı… ama hoşuma gitti 😏 Akşam ne yapıyorsun?', 1], b: ['İşim bu 🤷', 'pts:-10', 'Peki… ama kıskanıyorum 😒 (−10)'] },
      { t: 'Akşam boş musun?', a: ['Senin için boşum', 'pts:20', 'Ayy 🥰 (+20)'], b: ['Mesai uzun', 'pts:-5', 'Hep mesai, hep mesai 🙄 (−5)'] }] },
    { k: 'coffee', from: '☕ Kafeterya', n: [
      { t: 'Sana kahve getireyim mi? Şekerli mi olsun, sade mi? ☕', a: ['Şekerli, senin gibi 😏', 'boost:1.1', 'Ay 🙈 kahven geliyor… (sıradaki +%10)'], b: ['Sade, sert', 'pts:10', 'Sert adam 😏 (+10)'] }] },
    { k: 'photo', from: '📸 Bilinmeyen', n: [
      { t: 'Sana bir fotoğraf atsam bakar mısın? 🙈', a: ['Bakarım 😏', '', 'Ama kimseye gösterme… söz mü?', 1], b: ['Mesaide olmaz', 'none', 'Peki sıkıcı adam 🙄'] },
      { t: 'Söz mü? 🤞', a: ['Söz 🤞', 'pts:20', '📸 …gönderildi. Yüzüm kızardı 🙈 (+20)'], b: ['Bilmem 😈', 'boost:1.2', 'Tehlikeli adamsın… bayıldım 🔥 (sıradaki +%20)'] }] },
    { k: 'husband', from: '💍 Bir koca', n: [
      { t: 'Karım bugün sana geldi mi? Ne yaptınız?! 😡', a: ['Sadece iş konuştuk', '', 'Boynundaki iz ne peki?!', 1], b: ['Sizi tanımıyorum', 'none', 'Engellendin 📵'] },
      { t: 'O iz ne?!', a: ['Sivrisinek 😅', 'pts:-15', 'Yalancı! Ama kanıtım yok… (−15)'], b: ['Sorun karına 😏', '', 'Sen… sen… Ne demek istiyorsun?!', 2] },
      { t: 'Ne demek istiyorsun?!', a: ['Karın çok mutluydu 😈', 'pts:-30', 'Bunu ödeyeceksin!! (−30) 😡'], b: ['Hiçbir şey, iyi günler', 'pts:-5', 'Gözüm üstünde (−5) 👀'] }] },
    { k: 'bday', from: '🎂 Resepsiyon', n: [
      { t: 'Bugün doğum günüm 🥳 hediyem ne?', a: ['Sürpriz, odama gel 🎁', 'lady:bday', 'Yaşasın! Geliyorum 🎂'], b: ['Pasta ısmarlarım', 'pts:15', 'Çok tatlısın 🍰 (+15)'] }] },
    { k: 'yoga', from: '🧘 Yoga hocası', n: [
      { t: 'Esneklik dersi verir misin bana… yoksa ben mi sana vereyim? 😏', a: ['Sen bana ver', 'lady:yoga', 'Matımı alıp geliyorum 🧘'], b: ['Ben sana', 'boost:1.15', 'Bakalım… (sıradaki +%15)'] }] },
    { k: 'review', from: '⭐ Müşteri memnuniyeti', n: [
      { t: 'Bir hanım sana 5 yıldız verdi ⭐ teşekkür yazmak ister misin?', a: ['Yaz: Her zaman beklerim 💋', 'pts:30', 'Gönderildi; yorumların altına kalpler yağıyor (+30)'], b: ['Gerek yok', 'none', 'Peki.'] }] }];
  // 💦 iş bittikten sonra son hanımdan gelen konuşmalar ({name}); ara sahnede içine boşaldıysan önce hamilelik konuşması gelebilir
  const PS_PREG = { k: 'preg', n: [
    { t: 'İçime boşaldın… hap almalı mıyım? 😳', a: ['Hap al, risk almayalım', 'pill', 'Tamam, eczaneye uğruyorum 💊'], b: ['Boşver, olursa olur 😏', 'nopill', ['Gerçekten mi?! Ben de çok istiyordum aslında 🥺💕', 'Emin misin?! Ben hazır değilim… 😰'], 1] },
    { t: 'Yani… bir bebek ister misin? 👶', a: ['Seninle olursa isterim 💕', 'nopill+', ['Bu en güzel cevaptı 😭💕 (+20)', 'Ben… düşüneceğim 😰']], b: ['Şaka yaptım, hap al', 'pill', 'Ödümü kopardın 😅 hap alıyorum 💊'] }] };
  const PS_AFTER = [
    { k: 'again', n: [{ t: 'Bacaklarım hâlâ titriyor… yarın tekrar gelebilir miyim? 🥺', a: ['Gel tabi', 'pts:15', 'Yaşasın 💕 (+15)'], b: ['Sırada başkaları var', 'pts:-5', 'Hmph 😒 (−5)'] }] },
    { k: 'mark', n: [{ t: 'Boynumda iz kaldı 🙈 kocam fark eder mi sence?', a: ['Fular tak 😏', 'pts:10', 'Akıllısın 😏 (+10)'], b: ['Fark etsin 😈', '', 'Ne?! Ya boşanmak isterse?', 1] },
      { t: 'Ya boşanırsa?', a: ['O zaman bana gelirsin 💕', 'pts:20', 'Ah… kalbim 🥺 (+20)'], b: ['Şaka şaka, fular tak', 'pts:5', 'Ödüm koptu 😅 (+5)'] }] },
    { k: 'bring', n: [{ t: 'Bir dahaki sefere arkadaşımı da getireyim mi? 😈', a: ['Getir!', 'lady:friend', 'Şimdi arıyorum onu 👯'], b: ['Sadece sen yeter', 'pts:15', 'Ayy 🥰 (+15)'] }] },
    { k: 'stars', n: [{ t: 'Sana 5 yıldız verdim ⭐ ama bir şartla…', a: ['Neymiş şart?', '', 'Bir dahaki sefere {fav} yap 😏', 1], b: ['Şartsız olsun', 'pts:10', 'Peki peki 😌 (+10)'] },
      { t: 'Söz mü?', a: ['Söz', 'pts:20', 'Anlaştık 😘 (+20)'], b: ['Bakarız', 'pts:5', 'Hmm 😏 (+5)'] }] },
    { k: 'thanks', n: [{ t: 'Teşekkür etmek istedim… uzun zamandır böyle hissetmemiştim 🥺', a: ['Rica ederim, her zaman 💋', 'pts:15', '💕 (+15)'], b: ['İşimi yaptım', 'pts:-5', 'Ah… sadece iş miydi? 😔 (−5)'] }] }];
  const PS_VAG = ['Missionary', 'Cowgirl', 'Spooning', 'Doggy', 'Standing', 'Ondesk', 'Lap Sex', 'Standing doggy', 'Full Nelson'];
  /* 🎬 ara sahne (✨ Uygula'dan sonra): seçilen hareketler sırayla oynar (kart + anlatım + onun tepkisi, en sevdiğine göre), sonda 💦 nereye.
   * Fiery Passions sahne kutusu (fpType, fpLineHtml). {n} = hanımın adı. İçine boşalırsan (önden hareket varsa) hamilelik ihtimali */
  const PS_SCN_IN = ['Kapıyı kilitleyip perdeleri indiriyorsun. {n} çantasını koltuğa bırakıp masanın kenarına yaslanıyor; gözleri seni süzüyor.',
    'Ofisin ışıklarını kısıyorsun; şehir camın ardında uğulduyor. {n} ceketini omuzlarından kaydırıp yavaşça sana yaklaşıyor.',
    'Telefonu sessize alıyorsun. {n} topuklularını çıkarıp halıya basıyor, dudağını ısırarak gülümsüyor.',
    'Koridordan ayak sesleri geçip gidiyor. {n} nefesini tutuyor, sonra kravatından tutup seni kendine çekiyor.'];
  const PS_SCN = { 'Kissing': '{n} parmak uçlarında yükselip dudaklarını dudaklarına bastırıyor; öpüşü önce yumuşak, sonra aç.',
    'Show Tits': '{n} bluzunun düğmelerini tek tek açıyor; sütyenini indirip göğüslerini masa lambasının ışığına çıkarıyor.',
    'Show Ass': '{n} masaya eğilip eteğini yavaşça yukarı topluyor; omzunun üstünden bakıp kalçasını hafifçe sallıyor.',
    'Front Hugging': '{n} göğsüne sokulup kollarını boynuna doluyor; teni sıcak, kalbi deli gibi atıyor.',
    'Back Hugging': 'Arkasından sarılıp ellerini beline koyuyorsun; {n} başını omzuna yaslayıp gözlerini kapatıyor.',
    'Lap Kissing': '{n} koltuğunda kucağına oturuyor; eteği dizlerine sıyrılmış, öpüşürken kalçası kucağında kıpırdıyor.',
    'Handjob': '{n} kemerini çözüp elini içeri kaydırıyor; seni ağır ağır okşarken gözlerini gözlerinden ayırmıyor.',
    'Blowjob': '{n} masanın önünde diz çöküyor; saçlarını kulağının arkasına atıp dudaklarını yavaşça sana doluyor.',
    'Cunnilingus': '{n} masaya oturup bacaklarını açıyor; önünde diz çöküp dilinle onu bulduğunda masanın kenarını kavrıyor.',
    'Titfuck': '{n} önünde diz çöküp göğüslerini avuçlarıyla birleştiriyor; seni aralarına alıp yavaşça hareket ediyor.',
    '69': 'Halıya uzanıyorsun; {n} üstüne ters uzanıp kalçasını yüzüne indiriyor, ağzı seni buluyor.',
    'Facesitting': '{n} seni halıya itip eteğini toplayarak yüzüne oturuyor; masanın ayağına tutunup kalçalarını döndürüyor.',
    'Deepthroat': '{n} saçlarını toplayıp seni boğazına kadar alıyor; gözleri yaşarıyor ama durmuyor.',
    'Missionary': '{n} masaya sırtüstü uzanıyor; bacaklarını aralayıp seni üstüne çekiyor, içine girerken nefesi kesiliyor.',
    'Cowgirl': 'Koltuğuna oturuyorsun; {n} üstüne çıkıp ellerini göğsüne dayıyor, kalçalarını ritimle indiriyor.',
    'Spooning': 'Deri kanepeye yan yan uzanıyorsunuz; {n} bir bacağını kaldırıp seni arkadan içine alıyor.',
    'Doggy': '{n} halıda dört ayak üstüne geçip kalçasını sana uzatıyor; belinden kavrayıp arkasından giriyorsun.',
    'Standing': '{n} cama yaslanıyor; bir bacağını beline kaldırıp seni içine alıyor, arkasında şehrin ışıkları.',
    'Ondesk': 'Dosyaları kolunla süpürüyorsun; {n} masaya uzanıp topuklularını omuzlarına koyuyor.',
    'Lap Sex': '{n} kucağında, yüz yüze; kollarını boynuna dolayıp ağır ağır iniyor çıkıyor, alnı alnında.',
    'Standing doggy': '{n} masaya eğilip ellerini dayıyor; saçlarını kavrayıp arkasından sertçe giriyorsun, kalemlik devriliyor.',
    'Full Nelson': 'Bacaklarını kollarınla kilitleyip onu havaya kaldırıyorsun; {n} tamamen sana teslim, çığlığını bastıramıyor.',
    'Spooning Anal': 'Kanepede arkasına uzanıyorsun; {n} derin bir nefes alıp seni yavaş yavaş kalçasına alıyor.',
    'Cowgirl Anal': '{n} sırtını dönüp üstüne çıkıyor; dişlerini sıkarak seni kalçasına indiriyor, sonra ritmi buluyor.',
    'Standing Anal': '{n} kapıya yaslanıp kalçasını uzatıyor; sabırla hazırlayıp arkasından giriyorsun, inlemesi kapıda yankılanıyor.',
    'Rough Anal': '{n} masaya kapanıyor; bileklerini arkada tutup kalçasına sertçe giriyorsun, masa her vuruşta gıcırdıyor.',
    'Hotdogging': '{n} masaya eğilip kalçalarını birleştiriyor; seni aralarında ağır ağır kaydırıyor.',
    'Reverse Titfuck': '{n} üstüne ters dönüp göğüslerini seninle birleştiriyor; kalçasını sallayarak ritmi hızlandırıyor.',
    'Sex toys': '{n} çantasından titreşimli bir oyuncak çıkarıp eline tutuşturuyor; koltuğa uzanıp bacaklarını açıyor.',
    'Cat Girl': '{n} çantasından kedi kulakları çıkarıp takıyor; dört ayak üstünde sana sokulup mırlıyor.',
    'Cow Girl': '{n} boynuzlu bandını ve çanını takıyor; benekli üstünü indirince sütten şişmiş göğüslerinden damlalar süzülüyor.',
    'Breastfeeding': '{n} bluzunu açıp seni göğsüne çekiyor; saçlarını okşarken yumuşacık inliyor.',
    'Squirt': '{n} masanın kenarını kavrayıp titremeye başlıyor; boşalırken halıya sıçrayan ıslaklık ikinizi de şaşırtıyor.' };
  const PS_SCN_SAY = { fav: ['Evet! Tam da bunu istiyordum… nasıl bildin?! 🥵', 'Aahh… işte bu… en sevdiğim… durma! ⭐', 'Rüyalarımda hep bunu görüyordum… 😍🔥'],
    like: ['Mmm… çok güzel, devam et 😌', 'Bunu severim… evet, böyle 💕', 'Ah… iyi gidiyorsun 😏'],
    meh: ['Hmm… fena değil 🙂', 'Peki… olabilir.', 'İdare eder… başka ne var? 😐'],
    bad: ['Dur… bunu hiç sevmem 😒', 'Ay, hayır… bunu istememiştim 😣', 'Bu bana göre değil… ama peki.'] };
  /* 💫 kişiliğe göre sahnedeki tavır: hanımın ilk eşleşen kişilik özelliği bir tona bağlanır.
   * in: girişe eklenen tavır · mid: ortadaki davranış · fav/like/meh/bad: hareketlere tepkisi · cum: orgazmda · end: kapanış */
  const PS_TONE_OF = { 'Utangaç': 'shy', 'Güvensiz': 'shy', 'Gergin': 'shy', 'Flörtöz': 'flirt', 'Neşeli': 'flirt', 'Özgüvenli': 'bold', 'Kibirli': 'bold',
    'Şımarık': 'spoil', 'Çocuksu': 'spoil', 'Romantik': 'rom', 'Duygusal': 'rom', 'Sadık': 'rom', 'Asi': 'rebel', 'İnatçı': 'rebel',
    'Soğuk': 'cold', 'Ciddi': 'cold', 'Mantıklı': 'cold', 'Gizemli': 'myst', 'Manipülatif': 'myst', 'Alaycı': 'wit', 'Komik': 'wit',
    'Kıskanç': 'jeal', 'Korumacı': 'jeal', 'Anaç': 'rom', 'Sakin': 'calm', 'Olgun': 'calm', 'Alçakgönüllü': 'calm', 'Dürüst': 'calm', 'Meraklı': 'cur' };
  const PS_TONE = {
    shy: { in: '{n} yanakları kıpkırmızı, ellerini nereye koyacağını bilemiyor; her dokunuşunda irkiliyor.', mid: '{n} yüzünü ellerinin arasına saklıyor ama bacaklarını kapatmıyor; parmaklarının arasından sana bakıyor.',
      fav: ['B-bunu… nasıl bildin? Kimseye söylememiştim… 🙈🥵', 'Ahh… utanıyorum ama… durma, lütfen…'], like: ['Ç-çok güzel… sesim çıkıyor mu? 🙈', 'Böyle… yavaşça… evet…'],
      meh: ['B-bu da olur… sanırım… 😳'], bad: ['Ö-özür dilerim… bunu sevemedim… 🥺'], cum: 'Ahh… ç-çok utanıyorum ama… geliyorum! 🙈💗', end: 'Kimseye… kimseye söylemeyeceksin, değil mi? 🙈' },
    flirt: { in: '{n} sana göz kırpıp dudağını ısırıyor; her adımında kalçasını abartarak sallıyor.', mid: '{n} kulağına yaklaşıp kıkırdıyor: "Bütün ofis duysun mu istiyorsun? 😏"',
      fav: ['Ooo, en sevdiğimi buldun! Ödülünü hak ettin 😘🔥', 'Mmm… bayıldım! Sen tam bir ustasın 😏'], like: ['Hihi… bunu sevdim 😘', 'Devam et yakışıklı, iyi gidiyorsun 💋'],
      meh: ['Hmm, eh… bir sonrakine bakalım 😜'], bad: ['Aaa, bu olmadı tatlım 😜 başka bir şey dene'], cum: 'Ahh… sen inanılmazsın… geliyorummm 😍💗', end: 'Yarın da gelirim… belki iki kere 😘' },
    bold: { in: '{n} kapıyı kendisi kilitliyor ve gömleğinin düğmelerini çözmeye başlıyor; ne istediğini çok iyi biliyor.', mid: '{n} seni omzundan itip yönlendiriyor: "Şimdi böyle. Bana bak."',
      fav: ['İşte bu! Tam olarak bunu istiyordum 🔥', 'Aferin… beni hiç bekletmedin 😈'], like: ['İyi. Devam et.', 'Fena değilsin… hızlan 😏'],
      meh: ['Bundan daha iyisini yapabilirsin.'], bad: ['Hayır. Bunu sevmem. Değiştir.'], cum: 'Evet… şimdi… geliyorum! 🔥', end: 'Beklentimi karşıladın. Bu sefer.' },
    spoil: { in: '{n} masanın üstüne oturup bacaklarını sallıyor; "beni şımartmazsan küserim" der gibi dudak büzüyor.', mid: '{n} saçını savurup sızlanıyor: "Daha! Daha çok ilgi istiyorum 💅"',
      fav: ['Yaaa, en sevdiğim! Sen bir tanesin 😍💅', 'Evet evet evet! Hep böyle yap 🥰'], like: ['Hımm, bunu sevdim 💅', 'Tamam, bu güzel… devam 😌'],
      meh: ['Sıkıldım ama… neyse 🙄'], bad: ['Iyy, hayır! Bunu istemiyorum 😤'], cum: 'Ahh… beni hep böyle şımart… geliyorum 💗', end: 'Bir dahaki sefere çiçek de getir 💅' },
    rom: { in: '{n} önce elini tutuyor, gözlerinin içine bakıyor; acele etmeden, her anı hissetmek istiyor.', mid: '{n} yüzünü avuçlarına alıp alnını alnına dayıyor; "sadece biz varız şu an" diye fısıldıyor.',
      fav: ['Bu… sanki kalbimi okudun 🥺💕', 'Ahh… tam da hayal ettiğim gibi… 💗'], like: ['Çok güzel… sarıl bana 💕', 'Böyle kal… bırakma 🥹'],
      meh: ['Biraz daha yavaş olabilir miyiz? 🥺'], bad: ['Bu biraz… sert geldi. Sarılır mısın? 🥺'], cum: 'Ahh… sana bakarak… geliyorum… 💗', end: 'Bu sadece bir randevu değildi, değil mi? 💕' },
    rebel: { in: '{n} "kurallar umurumda değil" diyerek kapıyı açık bırakıyor; sonra sırıtarak seni masaya itiyor.', mid: '{n} kahkaha atıp sesini hiç kısmıyor: "Duysunlar! Kovsunlar beni! 😈"',
      fav: ['HAH! İşte bu! Kuralları yıktık 😈🔥', 'Evet! Daha sert, daha çok! 🔥'], like: ['Fena değil, asi oğlan 😏', 'Bunu sevdim. Devam!'],
      meh: ['Sıkıcı. Biraz deli ol 😒'], bad: ['Bu çok uslu! Sevmedim 😤'], cum: 'Ahh! Sesimi kısmayacağım… geliyorum! 😈', end: 'Bir dahakine kapıyı sonuna kadar açık bırakalım 😈' },
    cold: { in: '{n} ifadesiz bir yüzle ceketini sandalyeye asıyor; sanki bir toplantıya girer gibi. Ama nefesi hızlanmış.', mid: '{n} maskesi bir an düşüyor; dudağını ısırıp inlemesini bastırmaya çalışıyor.',
      fav: ['…Bu. Evet. Bunu… sevdim. Çok. 😳', 'Kontrolümü… kaybediyorum… ahh 🥵'], like: ['Kabul edilebilir.', 'Hm. İyi. Devam et.'],
      meh: ['Etkileyici değil.'], bad: ['Hayır. Bu verimsiz.'], cum: '…Ahh. Bunu… itiraf etmeyeceğim… geliyorum 💗', end: 'Bu görüşme kayda geçmeyecek. …Yarın aynı saatte.' },
    myst: { in: '{n} tek kelime etmeden ışığı kapatıyor; karanlıkta sadece parfümü ve fısıltısı kalıyor.', mid: '{n} kulağına anlamadığın bir şey fısıldıyor ve gülüyor; ne düşündüğünü asla bilemiyorsun.',
      fav: ['Demek sırrımı çözdün… 🖤', 'Mmm… beni tanıyorsun gibi… tehlikeli 🖤'], like: ['Hmm… ilginç 🖤', 'Devam et… izliyorum.'],
      meh: ['…Belki.'], bad: ['Yanlış kapı, yabancı 🖤'], cum: 'Şşş… sadece hisset… geliyorum 🖤', end: 'Belki yine gelirim. Belki de hiç gelmem 🖤' },
    wit: { in: '{n} "bunu İK\'ya nasıl açıklayacağız?" diye kıkırdıyor ve eteğini sıyırıyor.', mid: '{n} gülme krizine giriyor: "Kalemliği devirdin! Masraf raporuna yazarım 😂"',
      fav: ['Tamam, bunu şakasız söylüyorum: muhteşem 🥵', 'Vay be… sana beş yıldız, artı bahşiş 😂🔥'], like: ['Hah, iyiymiş 😏', 'Bunu performans değerlendirmene yazıyorum 😂'],
      meh: ['Eh, ortalama bir pazartesi gibi 😅'], bad: ['Bu neydi şimdi? 😂 Hayır, olmaz'], cum: 'Ahh… şaka yapmıyorum… geliyorum! 😂💗', end: 'Bunu toplantı tutanağına ne yazacağız? 😂' },
    jeal: { in: '{n} kapıyı kilitleyip sana sertçe bakıyor: "Bugün başka kim geldi? Söyle bakalım."', mid: '{n} boynuna iz bırakacak kadar sert öpüyor: "Herkes görsün, benimsin."',
      fav: ['Bunu sadece bana yap, anladın mı? 🔥', 'Ahh… başka kimseye böyle yapma 😤💕'], like: ['Güzel… ama sadece benimle 😒', 'Devam et… bana bak, sadece bana'],
      meh: ['Başkasını mı düşünüyorsun? 😤'], bad: ['Bunu başkasından mı öğrendin?! 😡'], cum: 'Ahh… sen benimsin… geliyorum! 💗', end: 'Yarın kim geliyor? Listeyi görmek istiyorum 😤' },
    calm: { in: '{n} acele etmiyor; ceketini özenle katlayıp sana yumuşak bir gülümsemeyle yaklaşıyor.', mid: '{n} derin bir nefes alıp gözlerini kapatıyor; her hareketi sakin, kontrollü, derin.',
      fav: ['Mmm… evet. Tam olarak bu. 😌💗', 'Ah… bunu çok uzun zamandır bekliyordum…'], like: ['Güzel… böyle devam et 😌', 'Hm… çok iyi geliyor.'],
      meh: ['Olur… ama daha iyisi var.'], bad: ['Bunu pek sevmem, dürüst olayım.'], cum: 'Ahh… yavaşça… geliyorum… 😌💗', end: 'Teşekkür ederim. Gerçekten iyi geldi.' },
    cur: { in: '{n} etrafı inceliyor, masandaki her şeye dokunuyor; sonra gözleri sana dönüyor: "Peki bu nasıl çalışıyor?"', mid: '{n} meraklı gözlerle her şeyi izliyor: "Bunu hiç denememiştim… sonra ne olacak?"',
      fav: ['Vay… bunu hep merak etmiştim ve… muhteşem! 🤩🥵', 'Demek böyle hissettiriyormuş… bir daha!'], like: ['İlginç… çok güzel 🤩', 'Hmm, bunu not ediyorum 😏'],
      meh: ['Beklediğim gibi değil ama… merak ettim işte.'], bad: ['Bunu denedik, bir daha olmasın 😅'], cum: 'Ahh… bu da yeni bir şey… geliyorum! 🤩💗', end: 'Bir dahaki sefere başka ne deneyeceğiz? 🤩' } };
  const psTone = c => { const t = c ? persOf(c).find(p => PS_TONE_OF[p]) : null; return t ? { k: PS_TONE_OF[t], label: t } : null; };
  const PS_SCN_END = ['Bunu… bir daha yapacağız, değil mi? 💕', 'Toplantıya nasıl döneceğim ben şimdi? 🥵', 'Bacaklarım titriyor… senin yüzünden 😳', 'Kimseye söyleme… ama yarın yine geleceğim 😈'];
  // 💦 bitişler: düğme, olay kartı, onun sözü (biri), anlatım (biri)
  const PS_FINS = {
    in: { label: '💦 İçine', ev: 'Vaginal Creampie', say: ['İçime… hepsini içime 🥵', 'Çıkma! İçimde kal…', 'Bırak… içime bırak 💗'], sys: [
      ['Son vuruşta kendini en derine gömüyorsun; bacaklarını beline kilitleyip seni bırakmıyor.', 'Zonklayarak boşalırken sıcaklığın içini dolduruyor; her atışta titriyor, tırnakları sırtına geçiyor.', 'Çekildiğinde sıcak bir damla bacaklarının arasından süzülüp halıya düşüyor; {n} eliyle tutup kızararak gülüyor.'],
      ['Onu masaya bastırıp en derinde kalıyorsun; içi seni sımsıkı kavrıyor.', 'Kalın, sıcak dalgalar halinde içine boşalıyorsun; {n} eliyle karnına bastırıp "sıcak… çok sıcak" diye fısıldıyor.', 'Bir süre öylece kalıyorsunuz; eteğini indirirken içinden taşan sıcaklık bacaklarından süzülüyor.']] },
    anin: { label: '💦 İçine', ev: 'Anal Creampie', say: ['Orada… bırak… ahh 🥵', 'Çıkarma! Hepsini oraya…'], sys: [
      ['Kalçalarını kavrayıp sonuna kadar gömülüyorsun; {n} çığlığını koluna bastırıyor.', 'Derinliklerine boşalırken sıkıca kasılıp seni son damlana kadar sağıyor.', 'Yavaşça çekildiğinde kalçalarının arasından beyaz bir iz süzülüyor; masaya kapanmış, titreyerek gülüyor.']] },
    out: { label: '🤚 Dışarı', ev: 'Leg Cumshot', say: ['Dışarı! Dışarı…', 'Çık… şimdi!'], sys: [
      ['Son anda çıkıyorsun; sıcak damlalar bacaklarına ve eteğine sıçrıyor.', '{n} nefes nefese gülüp mendil arıyor; "eteğim…" diye söyleniyor ama gözleri parlıyor.']] },
    ass: { label: '🍑 Kalçalarına', ev: 'Ass Cumshot', say: ['Kalçalarıma… hadi 😏', 'Üstüme!'], sys: [
      ['Son anda çıkıp kalçalarına boşalıyorsun; sıcak çizgiler belinin çukuruna akıyor.', '{n} omzunun üstünden bakıp dudağını ısırıyor, kalçasını hafifçe sallıyor.']] },
    face: { label: '😈 Yüzüne', ev: 'Face Cumming', say: ['Yüzüme 😈', 'Ver… yüzüme!'], sys: [
      ['{n} önünde diz çöküp gözlerini kapatıyor; yanaklarına ve dudaklarına boşalıyorsun.', 'Gözlerini açıp gülümsüyor, dudaklarını yavaşça yalıyor; makyajı dağılmış, umurunda değil.']] },
    mouth: { label: '👅 Ağzına', ev: 'Mouth Cumming', say: ['Ağzıma… ver 🥵', 'Bırakma… hepsini ağzıma!'], sys: [
      ['Dudaklarını sıkıca sarıp seni sonuna kadar alıyor; ağzına boşalırken boğazından bir inilti yükseliyor.', '{n} son damlasına kadar emip ağzını açarak gösteriyor, sonra gözünü kırpmadan yutuyor.']] },
    tits: { label: '🍒 Göğüslerine', ev: 'Tit Cumshot', say: ['Göğüslerime… evet!', 'Üstüme… göğüslerime!'], sys: [
      ['Göğüslerini bastırıp seni aralarında tutuyor; sıcak boşalman boynuna kadar sıçrıyor.', '{n} parmaklarıyla tenine yayıp bluzunu öyle ilikliyor 😏']] } };
  // seçilen hareketlere göre bitiş seçenekleri (sadece ısınma ise bitiş yok)
  function psFins(picks) {
    const s = new Set();
    picks.forEach(t => { const p = psPos(t);
      if (PS_VAG.includes(t)) s.add('in').add('out');
      if (p.cat === 'anal') s.add('anin').add('ass');
      if (['Blowjob', 'Deepthroat', 'Handjob', '69'].includes(t)) s.add('mouth');
      if (['Titfuck', 'Reverse Titfuck'].includes(t)) s.add('tits');
      if (t === 'Hotdogging') s.add('ass');
      if (p.cat !== 'tease') s.add('face'); });
    return [...s];
  }
  function psScene(L, R, picks) {
    const f = s => s.replace(/\{n\}/g, L.name), fins = psFins(picks), tn = psTone(L.c), T = tn && PS_TONE[tn.k];
    const lines = [['sys', f(pick(PS_SCN_IN))], ...(T ? [['sys', f(T.in)]] : [])];
    R.rows.forEach((x, i) => {
      lines.push(['ev', x.t], ['sys', f(PS_SCN[x.t] || '{n} sana sokuluyor; ofisin sessizliğinde sadece nefesleriniz duyuluyor.')], ['c', pick(T ? [].concat(T[x.kind]) : PS_SCN_SAY[x.kind])]);
      if (T && i === Math.min(1, R.rows.length - 1)) lines.push(['sys', f(T.mid)]);
    });
    if (fins.length) lines.push(['ev', 'Orgazm'], ['c', T ? T.cum : pick(['Geliyorum… ahhh 💗', 'Ahh… dayanamıyorum… geliyorum! 🥵', 'Şimdi… şimdi! Ahhh 💗'])]);
    else lines.push(['sys', f('{n} nefes nefese geri çekiliyor; eteğini düzeltip sana göz kırpıyor.')], ['c', T ? T.end : pick(PS_SCN_END)]);
    return { lines, typed: 0, fins, step: fins.length ? 'fin' : '', tone: tn };
  }
  const psData = () => { const s = S(); s.game = s.game || {}; const g = s.game.ps = s.game.ps || {}; if (!g.level) Object.assign(g, { level: 1, day: 1, vi: 0, dayScore: 0, levelScore: 0, best: 0, owned: PS_POS.filter(p => p.tier === 'bronz').map(p => p.t), eggs: [], inbox: [], queue: null, flags: {}, phase: 'visit', plant: 0, total: 0, served: 0, favs: 0 }); return g; };
  const psRnd = (g, s) => fxRnd(`ps${g.level}:${g.day}:${s}`);
  function psQueue(g) {
    if (!g.queue) { g.queue = Array.from({ length: 5 }, (_, i) => ({ seed: 'n' + i })); if (g.day === 3) g.queue[4] = { seed: 'boss', vip: 'boss' }; }
    return g.queue;
  }
  // hanımefendi: fotoğraf ilanlardan / karakterlerden; en sevdiği, sevdikleri, sevmedikleri sahip olduğun en yüksek kademenin bir üstüne kadar
  function psLady(g, q) {
    const r = psRnd(g, q.seed), all = cmAll(), c = all.length ? all[Math.floor(r() * all.length)] : null, vip = q.vip && PS_VIP[q.vip];
    const top = Math.max(...g.owned.map(t => psTier((psPos(t) || {}).tier || 'bronz')));
    const pool = PS_POS.filter(p => p.tier !== 'elmas' && (vip ? vip.pool.includes(p.tier) : psTier(p.tier) <= Math.min(3, top + 1)));
    const pk = a => a[Math.floor(r() * a.length)], fav = pk(pool), rest = PS_POS.filter(p => p.tier !== 'elmas' && p !== fav);
    const same = rest.filter(p => p.cat === fav.cat), liked = [...new Set([pk(same.length ? same : rest), pk(rest), pk(rest)])].filter(p => p !== fav);
    const disliked = rest.filter(p => !liked.includes(p) && p.cat !== fav.cat).sort(() => r() - .5).slice(0, 2);
    const name = c ? c.name.split(' ')[0] : 'Hanımefendi', job = (c && c.job) || 'ofiste', fill = s => s.replace(/\{name\}/g, name).replace(/\{job\}/g, low(job));
    const pers = c ? persOf(c).map(t => PS_PERS[t]).filter(Boolean) : [];
    const req = vip ? [vip.req, pk(PS_TAIL)] : [fill(pk(PS_INTRO)), pers.length && r() < .6 ? pk(pers) : '', pk(PS_REQ[fav.cat]), r() < .45 ? PS_FAVHINT[fav.t] || '' : '', pk(PS_TAIL)];
    return { c, vip, q, title: vip ? vip.title : job, name, fav, liked, disliked, req: req.filter(Boolean).join(' '), cat: fav.cat };
  }
  function psScore(g, lady, picks) {
    let prev = -1, asc = true, total = 0;
    const rows = picks.map(t => {
      const p = psPos(t), base = PS_TIERS[psTier(p.tier)][2], kind = p === lady.fav ? 'fav' : lady.liked.includes(p) ? 'like' : lady.disliked.includes(p) ? 'bad' : 'meh';
      const mult = { fav: 3, like: 2, meh: 1, bad: -1 }[kind], cat = p.cat === lady.cat && kind !== 'bad' ? 1.5 : 1, pts = Math.round(base * mult * cat);
      if (psTier(p.tier) < prev) asc = false;
      prev = psTier(p.tier);
      total += pts;
      return { t, p, kind, pts, cat: cat > 1 };
    });
    const combo = asc && picks.length === 3 ? Math.round(total * .15) : 0, boss = lady.q.vip === 'boss' && picks.includes(lady.fav.t) ? 100 : 0, myst = lady.q.vip === 'myst' && total >= 150 ? 80 : 0;
    const sum = total + combo + boss + myst, boost = lady.q.boost && lady.q.boost !== 1 ? Math.round(sum * (lady.q.boost - 1)) : 0;
    return { rows, combo, boss, myst, boost, total: Math.max(0, sum + boost) };
  }
  function psUnlock(g, key) {
    if (g.eggs.includes(key)) return;
    const [t, why] = PS_EGGS[key];
    g.eggs.push(key);
    if (!g.owned.includes(t)) g.owned.push(t);
    sfx('match');
    notify(`💎 ${t} açıldı! ${why}`, '🥚');
  }
  // 💬 ziyaretten sonra bir konuşma (günde en fazla 4): önce son hanımdan (önden olduysa hamilelik), yoksa genel havuzdan. g.msg ekranda cevap bekler
  const psConv = k => k === 'preg' ? PS_PREG : PS_AFTER.find(c => c.k === k) || PS_CONV.find(c => c.k === k);
  function psMessage(g) {
    if ((g.flags.msgs || 0) >= 4) return;
    const used = g.flags.used || [], last = g.last, q = psQueue(g);
    let c = null;
    if (last && last.vag && last.pi != null && Math.random() < .45) c = PS_PREG;
    else if (last && Math.random() < .3) c = pick(PS_AFTER.filter(x => !used.includes(x.k)) || []) || null;
    if (!c) {
      if (g.vi + 1 >= q.length || Math.random() > .45) return;
      const pool = PS_CONV.filter(m => !used.includes(m.k) && (m.k !== 'egg' || (!g.eggs.includes('hotdog') && (g.level > 1 || g.day > 1))) && (m.k !== 'task' || (!g.flags.task && !g.eggs.includes('task'))) && (m.k !== 'bonus' || !g.flags.bonus));
      if (!pool.length) return;
      c = pick(pool);
    }
    const from = c === PS_PREG || PS_AFTER.includes(c) ? `💋 ${last.name}` : c.from;
    g.flags.used = [...used, c.k];
    g.flags.msgs = (g.flags.msgs || 0) + 1;
    g.msg = { k: c.k, from, node: 0, log: [['her', c.n[0].t]], done: false, name: last ? last.name : '', fav: last ? last.fav : '', pi: c === PS_PREG ? last.pi : null };
    g.last = null;
  }
  function psReply(g, side) {
    const c = psConv(g.msg.k), node = c.n[g.msg.node], [label, fx, re0, nextNode] = node[side], q = psQueue(g), next = q[g.vi], P = g.msg.pi != null ? g.flags.preg[g.msg.pi] : null;
    const fill = s => String(s).replace(/\{name\}/g, g.msg.name).replace(/\{fav\}/g, g.msg.fav);
    let say = Array.isArray(re0) ? re0[P && P.want ? 0 : 1] : re0;
    const lady = (vip, plus) => q.splice(g.vi, 0, { seed: 'v' + vip + g.day + g.vi, vip, boost: plus ? 1.4 : vip === 'eager' ? 1.3 : 1 });
    if (fx.startsWith('lady:')) lady(fx.slice(5).replace('+', ''), fx.endsWith('+'));
    else if (fx === 'bonus') g.flags.bonus = 1;
    else if (fx.startsWith('pts:')) { const n = +fx.slice(4); g.dayScore = Math.max(0, g.dayScore + n); g.levelScore = Math.max(0, g.levelScore + n); g.total += n; }
    else if (fx === 'hint' && next) { next.hinted = 1; say = say.replace('{fav}', psLady(g, next).fav.t); }
    else if (fx.startsWith('boost:') && next) next.boost = +fx.slice(6);
    else if (fx === 'task') g.flags.task = { pos: 'Cunnilingus', need: 2, n: 0 };
    else if (fx === 'egg') psUnlock(g, 'hotdog');
    else if (fx === 'pill' && P) { P.ch = 0; P.pill = 1; }
    else if (fx.startsWith('nopill') && P) { P.ch = Math.min(.9, .25 * 1.6); P.pill = 0; if (fx === 'nopill+' && P.want) { g.dayScore += 20; g.levelScore += 20; g.total += 20; } }
    g.msg.log.push(['me', label], ['her', fill(say)]);
    if (nextNode != null) { g.msg.node = nextNode; g.msg.log.push(['her', fill(c.n[nextNode].t)]); }
    else g.msg.done = true;
    save();
  }
  // 🤰 gün sonu: önden pozisyon yaşanan hanımlar için hamilelik zarı. İstiyorsa +80, istemiyorsa −60. Bir kez uygulanır (g.flags.pregRes)
  function psDayEnd(g) {
    g.phase = 'dayEnd';
    if (g.flags.pregRes) return;
    g.flags.pregRes = (g.flags.preg || []).map((p, i) => {
      const hit = p.ch > 0 && psRnd(g, 'pg' + i + p.name)() < p.ch, pts = hit ? (p.want ? 80 : -60) : 0;
      g.dayScore = Math.max(0, g.dayScore + pts); g.levelScore = Math.max(0, g.levelScore + pts); g.total += pts;
      return { name: p.name, want: p.want, pill: p.pill, hit, pts };
    });
  }
  // 🎬 başlangıç menüsü (#/oyun/ps): devam / yeni oyun / nasıl oynanır / koleksiyon / istatistik
  function renderPSMenu() {
    const g = psData(), started = g.total > 0 || g.level > 1 || g.day > 1 || g.vi > 0, pool = homePool(), bg = pool.length ? pool[+sysHash('ps-menu') % pool.length] : '';
    view.innerHTML = `<div class="ps-site ps-menu">${appBar('ws', 'Problematic<i> Subjects</i>', 'oyun', '#/oyun')}
      <div class="ps-title">${bg ? `<img src="${esc(bg)}" alt="" onerror="this.remove()">` : ''}<div><small>🔞 Adult Game</small><h1>Problematic<br>Subjects</h1><p>Ofiste bir gün daha… kapın çalıyor 🚪</p></div></div>
      <div class="ps-mbtns">
        <a class="ps-mb main" href="#/oyun/ps/play">${started ? `▶ Devam et <small>Bölüm ${g.level} · Gün ${g.day}/3</small>` : '▶ Başla'}</a>
        ${started ? '<button type="button" class="ps-mb" id="psNew">🆕 Yeni oyun</button>' : ''}
        <button type="button" class="ps-mb" id="psHow">📖 Rehber kitap <small>nasıl oynanır, puanlar, kutular</small></button>
        <button type="button" class="ps-mb" id="psColM">📦 Koleksiyon <small>${g.owned.length}/${PS_POS.length}</small></button>
        <button type="button" class="ps-mb" id="psStat">🏆 İstatistik</button></div></div>`;
    $('#psHow').onclick = () => openBook('oyun', 0);
    $('#psColM').onclick = () => psCollection(g);
    $('#psStat').onclick = () => sheet(`<div class="sheet-grip"></div><h3>🏆 İstatistik</h3><div class="ps-stats">
      <div><b>${g.level}</b><small>bölüm</small></div><div><b>${g.best || g.level}</b><small>en iyi bölüm</small></div><div><b>${g.total}</b><small>toplam zevk</small></div>
      <div><b>${g.served || 0}</b><small>mutlu hanım</small></div><div><b>${g.favs || 0}</b><small>⭐ favori bulundu</small></div><div><b>${g.eggs.length}/${Object.keys(PS_EGGS).length}</b><small>🥚 easter egg</small></div></div>`, 'light');
    const nw = $('#psNew');
    if (nw) nw.onclick = () => { if (!confirm('Yeni oyun başlasın mı? Bütün ilerleme silinir.')) return; delete S().game.ps; ui.ps = null; save(); location.hash = '#/oyun/ps/play'; };
  }
  const psPosBtn = (t, on) => { const p = psPos(t), e = evFind(t); return `<button type="button" class="ps-pos t-${p.tier}${on ? ' on' : ''}" data-pspick="${esc(t)}">${e && e.emojis ? esc(e.emojis) + ' ' : ''}${esc(t)}</button>`; };
  const psCollection = g => sheet(`<div class="sheet-grip"></div><h3>📦 Koleksiyon · ${g.owned.length}/${PS_POS.length}</h3>${PS_TIERS.map(([k, l]) => `<div class="ps-tier"><small>${l}</small>${PS_POS.filter(p => p.tier === k).map(p => g.owned.includes(p.t) ? psPosBtn(p.t) : `<span class="ps-pos locked t-${k}">🔒 ${k === 'elmas' ? '???' : esc(p.t)}</span>`).join('')}</div>`).join('')}`, 'light');
  function renderPS() {
    const g = psData(), q = psQueue(g), U = ui.ps = ui.ps || { picks: [] }, tgt = psTarget(g.level);
    const hud = `<div class="ps-hud"><span>📁 Bölüm <b>${g.level}</b></span><span>📅 Gün <b>${Math.min(g.day, 3)}</b>/3</span><span>🚪 <b>${Math.min(g.vi + 1, q.length)}</b>/${q.length}</span><span>💗 Gün <b>${g.dayScore}</b></span>
      ${g.flags.bonus ? '<span>💼 ×1,2</span>' : ''}${g.flags.task ? `<span>📋 ${g.flags.task.n}/${g.flags.task.need}</span>` : ''}<button type="button" class="ps-ib" id="psCol" aria-label="Koleksiyon">📦</button></div>
      <div class="ps-goal"><small>Bölüm hedefi ${g.levelScore} / ${tgt}</small><div class="kl-bar"><i style="--w:${Math.min(100, g.levelScore / tgt * 100)}%"></i></div></div>`;
    let body = '';
    if (g.phase === 'visit' && g.msg) {
      const c = psConv(g.msg.k), node = c.n[g.msg.node];
      body = `<div class="ps-chat"><small class="ps-cf">${esc(g.msg.from)} · ${g.msg.pi != null || PS_AFTER.some(x => x.k === g.msg.k) ? 'iş bittikten sonra' : 'yeni mesaj'}</small>
        ${g.msg.log.map(([w, t]) => `<div class="ps-bub ${w}">${esc(t.replace(/\{name\}/g, g.msg.name).replace(/\{fav\}/g, g.msg.fav))}</div>`).join('')}
        ${g.msg.done ? '<div class="row-btns"><button type="button" class="btn primary" id="psMsgOk">Devam ›</button></div>'
        : `<div class="ps-replies"><button type="button" class="ps-rep" data-psrep="a">${esc(node.a[0])}</button><button type="button" class="ps-rep" data-psrep="b">${esc(node.b[0])}</button></div>`}</div>`;
    } else if (g.phase === 'visit' && g.res && g.scn) {
      // 🎬 ara sahne: arka planda hanımın fotoğrafı, satırlar sırayla yazılır
      const L = psLady(g, q[g.vi]), S2 = g.scn, who = { name: L.name, color: '#ff9f43' };
      body = `<div class="fp-stage ps-scn" style="--g1:#4a2a1a;--g2:#1a0e08">${L.c && L.c.photo ? `<img class="fp-bg" src="${esc(L.c.photo)}" alt="" onerror="this.remove()">` : ''}</div>
        <div class="fp-box fp-tb fp-scene"><b class="fp-st">🎬 ${esc(L.name)} · ${esc(L.title)}${S2.tone ? ` · 💫 ${esc(S2.tone.label)}` : ''}</b>
          ${S2.lines.map((l, i) => fpLineHtml(who, l, i < S2.typed)).join('')}
          <div class="fp-after">${S2.step === 'fin' ? `<small class="fp-next">💦 Nereye?</small><div class="ps-replies fp-fin">${S2.fins.map(k => `<button type="button" class="ps-rep" data-psfin="${k}">${PS_FINS[k].label}</button>`).join('')}</div>`
            : '<div class="row-btns"><button type="button" class="btn primary" id="psScnOk">Sonuç ›</button></div>'}</div></div>`;
    } else if (g.phase === 'visit') {
      const L = psLady(g, q[g.vi]), R = g.res;
      body = `<div class="ps-office"><button type="button" class="ps-plant" id="psPlant" aria-label="Saksı">🪴</button><span class="ps-desk">🖥️ ☕ 📎</span></div>
        <div class="ps-lady${L.vip ? ' vip' : ''}" style="--mtbg:${esc(L.c ? grad(L.c) : '#333')}">${L.c && L.c.photo ? `<img src="${esc(L.c.photo)}" alt="" onerror="this.remove()">` : ''}
          <div class="ps-lt"><small>${esc(L.title)}</small><b>${esc(L.name)}</b>
            <span class="ps-hints"><em>${PS_CAT[L.cat]}</em>${q[g.vi].hinted ? `<em>🤫 ${esc(L.fav.t)}</em>` : ''}${L.vip ? '<em>🌟 Özel</em>' : ''}${q[g.vi].boost && q[g.vi].boost !== 1 ? `<em>${q[g.vi].boost > 1 ? '💕 +' : '😳 −'}%${Math.round(Math.abs(q[g.vi].boost - 1) * 100)}</em>` : ''}</span></div></div>
        <div class="ps-speech">“${esc(L.req)}”</div>
        ${R ? `<div class="ps-res">${R.rows.map(x => `<div class="ps-rr ${x.kind}"><span>${{ fav: '⭐', like: '❤️', meh: '🙂', bad: '😒' }[x.kind]} ${esc(x.t)}${x.cat ? ' <small>+%50 istek</small>' : ''}</span><b>${x.pts > 0 ? '+' : ''}${x.pts}</b></div>`).join('')}
            ${R.combo ? `<div class="ps-rr like"><span>🔗 Tırmanma kombosu</span><b>+${R.combo}</b></div>` : ''}${R.boss ? '<div class="ps-rr fav"><span>👩‍💼 Patron\'un favorisi!</span><b>+100</b></div>' : ''}${R.myst ? '<div class="ps-rr fav"><span>🎭 Gizemli müşteri memnun</span><b>+80</b></div>' : ''}
            ${R.boost ? `<div class="ps-rr ${R.boost > 0 ? 'like' : 'bad'}"><span>💬 Mesajın etkisi</span><b>${R.boost > 0 ? '+' : ''}${R.boost}</b></div>` : ''}
            <p class="ps-say">“${esc(R.say)}”</p><div class="ps-tot">💗 ${R.total} zevk</div>
            <div class="row-btns">${L.c ? '<button type="button" class="btn ghost" id="psChat">💬 Ona yaz</button>' : ''}<button type="button" class="btn primary" id="psNext">Sonraki ›</button></div></div>`
        : `<div class="ps-picks"><small>Sıran (${U.picks.length}/3): ${U.picks.map(t => `<b>${esc(t)}</b>`).join(' → ') || 'hareket seç'}</small>
            ${PS_TIERS.map(([k, l]) => { const own = g.owned.filter(t => (psPos(t) || {}).tier === k); return own.length ? `<div class="ps-tier"><small>${l}</small>${own.map(t => psPosBtn(t, U.picks.includes(t))).join('')}</div>` : ''; }).join('')}
            <div class="row-btns"><button type="button" class="btn ghost" id="psClear">Temizle</button><button type="button" class="btn primary" id="psGo"${U.picks.length ? '' : ' disabled'}>✨ Uygula</button></div></div>`}`;
    } else if (g.phase === 'dayEnd') {
      const sc = Math.round(g.dayScore * (g.flags.bonus ? 1.2 : 1)), box = PS_BOX.find(([n]) => sc >= n), opened = g.flags.boxGot;
      const pr = g.flags.pregRes || [];
      body = `<div class="ps-end"><h2>🌙 ${g.day}. gün bitti</h2>
        ${pr.length ? `<div class="ps-preg"><b>🤰 Günün sonucu</b>${pr.map(p => `<div class="ps-rr ${p.hit ? (p.want ? 'fav' : 'bad') : 'meh'}"><span>${p.hit ? (p.want ? `🤰 ${esc(p.name)} hamile kaldı ve çok mutlu! 💕` : `😰 ${esc(p.name)} istemeden hamile kaldı`) : p.pill ? `💊 ${esc(p.name)} hap aldı` : `🍀 ${esc(p.name)}: bu sefer olmadı${p.want ? ' (biraz üzgün)' : ''}`}</span><b>${p.pts ? (p.pts > 0 ? '+' : '') + p.pts : ''}</b></div>`).join('')}</div>` : ''}
        <p>Günün zevki: <b>${g.dayScore}</b>${g.flags.bonus ? ` × 1,2 Patron bonusu = <b>${sc}</b>` : ''}</p>
        ${box ? (opened ? `<div class="ps-box open t-${box[1]}">📦</div><div class="ps-got">${opened.length ? opened.map(t => psPosBtn(t)).join('') : '<p>Kutu boş çıktı… bu kademede yeni hareket kalmadı (+50 zevk)</p>'}</div>`
          : `<button type="button" class="ps-box t-${box[1]}" id="psBox">📦<small>${PS_TIERS[psTier(box[1])][1]} kutu · aç!</small></button>`) : `<p>😔 Bu gün kutu yok (en az ${PS_BOX[PS_BOX.length - 1][0]} zevk lazım)</p>`}
        <div class="row-btns"><button type="button" class="btn primary" id="psDay"${box && !opened ? ' disabled' : ''}>${g.day < 3 ? 'Sonraki gün ›' : 'Bölümü bitir ›'}</button></div></div>`;
    } else {
      const ok = g.levelScore >= tgt;
      body = `<div class="ps-end"><h2>${ok ? '🎉 Bölüm geçildi!' : '😓 Hedefe ulaşamadın'}</h2><p>Bölüm zevki <b>${g.levelScore}</b> / ${tgt}</p>
        <p>${ok ? `Bölüm ${g.level + 1} seni bekliyor; hanımlar daha talepkâr, hedef ${psTarget(g.level + 1)}.` : 'Bölümü yeniden oyna; hareketlerin sende kalıyor.'}</p>
        <div class="row-btns"><button type="button" class="btn primary" id="psLevel">${ok ? 'Sonraki bölüm ›' : '🔁 Yeniden dene'}</button></div></div>`;
    }
    view.innerHTML = `<div class="ps-site">${appBar('ws', 'Problematic<i> Subjects</i>', 'bölüm ' + g.level + ' · gün ' + g.day, '#/oyun/ps')}${hud}${body}
      <div class="ps-foot"><small>🥚 Easter egg: ${g.eggs.length}/${Object.keys(PS_EGGS).length} · 🏆 Toplam zevk ${g.total}</small><a class="btn ghost sm" href="#/oyun/ps">☰ Menü</a></div></div>`;
    const re = () => renderPS();
    $('#psCol').onclick = () => psCollection(g);
    if (g.phase === 'visit' && g.res && g.scn) {
      const S2 = g.scn, box = view.querySelector('.fp-scene');
      fpType(box, () => { S2.typed = S2.lines.length; });
      view.querySelectorAll('[data-psfin]').forEach(b => b.onclick = () => {
        const k = b.dataset.psfin, F = PS_FINS[k], n = S2.typed = S2.lines.length, f = s => s.replace(/\{n\}/g, g.last.name);
        S2.step = '';
        S2.lines.push(['c', pick(F.say)], ['cum', F.ev], ...pick(F.sys).map(t => ['sys', f(t)]), ['c', S2.tone ? PS_TONE[S2.tone.k].end : pick(PS_SCN_END)]);
        // 🤰 önden hareket varken içine: hamilelik ihtimali (%25; hap → 0, "boşver" → ×1,6); hanımın bebek isteği gizli
        if (k === 'in' && S2.preg) { g.flags.preg = g.flags.preg || []; g.flags.preg.push({ name: S2.preg.name, want: S2.preg.want, ch: .25, pill: 0 }); g.last.vag = true; g.last.pi = g.flags.preg.length - 1; }
        sfx('orgasm'); save(); re(); fpScrollTo(n);
      });
      const so = $('#psScnOk'); if (so) so.onclick = () => { g.scn = null; save(); window.scrollTo(0, 0); re(); };
    }
    view.querySelectorAll('[data-psrep]').forEach(b => b.onclick = () => { psReply(g, b.dataset.psrep); sfx('match'); re(); });
    const mo = $('#psMsgOk'); if (mo) mo.onclick = () => { g.msg = null; if (g.vi >= q.length) psDayEnd(g); save(); window.scrollTo(0, 0); re(); };
    const plant = $('#psPlant');
    if (plant) plant.onclick = () => { g.plant = (g.plant || 0) + 1; plant.classList.remove('shake'); void plant.offsetWidth; plant.classList.add('shake'); if (g.plant >= 5) psUnlock(g, 'plant'); save(); };
    if (g.phase === 'visit' && !g.msg) {
      const L = psLady(g, q[g.vi]);
      view.querySelectorAll('.ps-picks [data-pspick]').forEach(b => b.onclick = () => { const t = b.dataset.pspick; U.picks = U.picks.includes(t) ? U.picks.filter(x => x !== t) : U.picks.length < 3 ? [...U.picks, t] : U.picks; re(); });
      const clr = $('#psClear'); if (clr) clr.onclick = () => { U.picks = []; re(); };
      const go = $('#psGo');
      if (go) go.onclick = () => {
        const R = psScore(g, L, U.picks), rank = { fav: 3, like: 2, meh: 1, bad: 0 }, best = R.rows.reduce((a, x) => rank[x.kind] > rank[a] ? x.kind : a, 'bad');
        R.say = pick(PS_REACT[best]);
        g.res = R;
        // 🎬 önce ara sahne; hamilelik ihtimali sahnede içine boşalınca (önden hareket varsa)
        const vag = U.picks.some(t => PS_VAG.includes(t)), want = psRnd(g, q[g.vi].seed + 'w')() < .3;
        g.scn = psScene(L, R, U.picks);
        g.scn.preg = vag ? { name: L.name, want } : null;
        g.last = { name: L.name, fav: L.fav.t, vag: false, pi: null };
        g.dayScore += R.total; g.levelScore += R.total; g.total += R.total; g.served = (g.served || 0) + 1;
        if (R.rows.some(x => x.kind === 'fav')) g.favs = (g.favs || 0) + 1;
        // 🥚 easter egg'ler ve görev
        if (U.picks.join('>') === 'Show Ass>Doggy>Standing doggy') psUnlock(g, 'combo');
        if (R.boss) psUnlock(g, 'boss');
        if (R.total >= 300) psUnlock(g, 'star');
        const tk = g.flags.task;
        if (tk && U.picks.includes(tk.pos) && ++tk.n >= tk.need) { psUnlock(g, 'task'); g.flags.task = null; }
        sfx('match');
        save(); window.scrollTo(0, 0); re();
      };
      const nx = $('#psNext');
      if (nx) nx.onclick = () => { psMessage(g); g.vi++; U.picks = []; g.res = null; g.scn = null; if (g.vi >= q.length && !g.msg) psDayEnd(g); save(); window.scrollTo(0, 0); re(); };
      const ch = $('#psChat');
      if (ch) ch.onclick = () => cmChat(L.c, 'Problematic Subjects', pick(['Ofisteki o an aklımdan çıkmıyor 😏', 'Bir dahaki toplantıya ne zaman çağıracaksın? 😈', 'Masanda bir şey unuttum… beni 🙈']), true);
    }
    const bx = $('#psBox');
    if (bx) bx.onclick = () => {
      const sc = Math.round(g.dayScore * (g.flags.bonus ? 1.2 : 1)), [, tier, n] = PS_BOX.find(([v]) => sc >= v), lo = Math.max(0, psTier(tier) - 1);
      const can = PS_POS.filter(p => p.tier !== 'elmas' && !g.owned.includes(p.t) && psTier(p.tier) >= lo && psTier(p.tier) <= psTier(tier));
      const got = sample(can, n).map(p => p.t);
      g.owned.push(...got);
      if (!got.length) { g.levelScore += 50; g.total += 50; }
      g.flags.boxGot = got; sfx('match'); save(); re();
    };
    const dn = $('#psDay');
    if (dn) dn.onclick = () => { g.day++; g.vi = 0; g.dayScore = 0; g.queue = null; g.flags = {}; g.msg = null; g.last = null; g.phase = g.day > 3 ? 'levelEnd' : 'visit'; save(); window.scrollTo(0, 0); re(); };
    const lv = $('#psLevel');
    if (lv) lv.onclick = () => { if (g.levelScore >= tgt) g.level++; g.best = Math.max(g.best || 1, g.level); g.day = 1; g.vi = 0; g.levelScore = 0; g.dayScore = 0; g.queue = null; g.flags = {}; g.phase = 'visit'; save(); re(); };
  }

  function renderGames() {
    const g = psData(), f = fpData();
    view.innerHTML = `<div class="ws-site ps-site">${appBar('ws', 'Carmen<i>Play</i>', 'carmenplay.com', '#/booble')}<div class="page-pad narrow">${pageHero('oyun', '🎮', 'CarmenPlay', ['18+', '3 oyun'])}
      <a class="ga-card" href="#/oyun/ps"><span class="ga-ic">🗂️</span><span class="ga-t"><b>Problematic Subjects</b><small>Ofiste görevlisin: hanımefendilerin ricalarını en sevdikleriyle karşıla, zevk puanı topla, kutular aç, yeni pozisyonlar kazan.</small>
        <span class="ga-chips"><em>Bölüm ${g.level}</em><em>Gün ${g.day}/3</em><em>${g.owned.length}/${PS_POS.length} hareket</em><em>🥚 ${g.eggs.length}/${Object.keys(PS_EGGS).length}</em></span></span><span class="hl-go">›</span></a>
      <a class="ga-card ga-fp" href="#/oyun/fp"><span class="ga-ic">🔥</span><span class="ga-t"><b>Fiery Passions</b><small>Sandbox görsel roman: erkeksiz bir köyde yaz. Zamanı yönet, mekanları gez, ${FP.CHARS.length} kadınla ilişkini adım adım ateşle.</small>
        <span class="ga-chips"><em>Gün ${f.day}</em><em>${FP.DAYS[f.dow]}</em><em>💰 ${f.money}₺</em><em>🔥 ${FP.CHARS.filter(c => fpStage(f, c.id) >= 4).length}/${FP.CHARS.length}</em></span></span><span class="hl-go">›</span></a>
      <a class="ga-card ga-td" href="#/oyun/td"><span class="ga-ic">🎲</span><span class="ga-t"><b>Truth or Dare?</b><small>1–6 kişilik ateşli Doğruluk mu Cesaret mi: utandıran sorular, cüretkâr görevler.</small>
        <span class="ga-chips"><em>${tdData().n} oyuncu</em><em>${TD.t.length + TD.d.length} kart</em></span></span><span class="hl-go">›</span></a></div></div>`;
  }

  /* 🎲 Truth or Dare (#/oyun/td): 1–6 oyuncu sırayla Doğruluk / Cesaret seçer, kart gelir; yaptı = +1 (doğruluk) / +2 (cesaret), pas = 0.
   * Kart = [tr, en]; {p} = rastgele başka bir oyuncu (tek kişide {p}'li kartlar çıkmaz). Aynı kart tüm deste bitmeden tekrar gelmez.
   * Durum S().game.td { n, names, on, turn, sc: [], cur: { k: 't'|'d', i, p }, used: { t: [], d: [] } } */
  const TD = {
    t: [['Kaç kişiyle yattın?', 'How many people have you slept with?'], ['Hiç arkadan verdin mi?', 'Have you ever done anal?'], ['İlk seferin nerede ve kiminleydi?', 'Where and with whom was your first time?'],
      ['En son ne zaman kendine dokundun?', 'When did you last touch yourself?'], ['En utanç verici seks anın ne?', 'What\'s your most embarrassing sex moment?'], ['Hiç üçlü yaptın mı, yapar mısın?', 'Have you ever had a threesome, or would you?'],
      ['En garip nerede seviştin?', 'What\'s the weirdest place you\'ve had sex?'], ['Hiç sahte orgazm yaşadın mı?', 'Have you ever faked an orgasm?'], ['En sevdiğin pozisyon hangisi?', 'What\'s your favorite position?'],
      ['Yutuyor musun, tükürüyor musun?', 'Spit or swallow?'], ['Hiç seks videosu çektin mi?', 'Have you ever filmed yourself having sex?'], ['Hiç birinin sevgilisiyle yattın mı?', 'Have you ever slept with someone\'s partner?'],
      ['En uzun ne kadar seks yapmadan durdun?', 'What\'s the longest you\'ve gone without sex?'], ['Hayalindeki en kirli fantezi ne?', 'What\'s your dirtiest fantasy?'], ['Bu odada kiminle yatmak isterdin? {p} listende var mı? 😏', 'Who in this room would you sleep with? Is {p} on your list? 😏'],
      ['{p} hakkında hiç ateşli bir rüya gördün mü?', 'Have you ever had a hot dream about {p}?'], ['{p}\'nin vücudunda en çok neyi beğeniyorsun?', 'What do you like most about {p}\'s body?'], ['Hiç oyuncak kullandın mı? Hangisi?', 'Have you ever used a toy? Which one?'],
      ['Şu an iç çamaşırın ne renk?', 'What color is your underwear right now?'], ['Hiç biriyle ilk buluşmada yattın mı?', 'Have you ever slept with someone on the first date?'], ['Bir gecede en fazla kaç kere?', 'Most times in one night?'],
      ['Hiç toplu bir yerde seks yaptın mı?', 'Have you ever had sex in a public place?'], ['En son kiminle yattın?', 'Who was the last person you slept with?'], ['Ağzında mı, yüzünde mi, içinde mi?', 'In your mouth, on your face or inside?'],
      ['Hiç bağlandın ya da birini bağladın mı?', 'Have you ever been tied up, or tied someone up?'], ['Seks sırasında söylediğin en ayıp söz ne?', 'What\'s the dirtiest thing you\'ve said during sex?'], ['Hiç aynı gün iki farklı kişiyle yattın mı?', 'Have you ever slept with two different people on the same day?'],
      ['Seni en çok ne azdırır?', 'What turns you on the most?'], ['Hiç hemcinsinle öpüştün mü?', 'Have you ever kissed someone of the same sex?'], ['En son izlediğin porno neydi?', 'What was the last porn you watched?']],
    d: [['Hadi yala 👅', 'Go on, lick it 👅'], ['{p}\'nin boynunu yala.', 'Lick {p}\'s neck.'], ['{p}\'yi 10 saniye dudağından öp.', 'Kiss {p} on the lips for 10 seconds.'],
      ['{p}\'nin kucağına otur ve bir tur boyunca kalk.', 'Sit on {p}\'s lap and stay there for a round.'], ['{p}\'ye 30 saniye kucak dansı yap.', 'Give {p} a 30-second lap dance.'], ['{p}\'nin kulağına ondan ne istediğini fısılda.', 'Whisper in {p}\'s ear what you want from them.'],
      ['{p}\'nin bir giysisini dişlerinle çıkar.', 'Take off one of {p}\'s clothes with your teeth.'], ['{p}\'nin parmağını yavaşça em.', 'Slowly suck {p}\'s finger.'], ['{p}\'nin kalçasına bir şaplak at.', 'Spank {p}\'s butt.'],
      ['{p} gözlerini kapatsın, onu istediğin yerinden öp.', '{p} closes their eyes, kiss them wherever you want.'], ['{p} ile bir buz küpünü ağızdan ağıza geçir.', 'Pass an ice cube mouth to mouth with {p}.'], ['{p}\'nin göğsüne dudaklarını bastır.', 'Press your lips to {p}\'s chest.'],
      ['Bir giysini çıkar.', 'Take off one piece of clothing.'], ['30 saniye boyunca en seksi inlemeni yap.', 'Do your sexiest moan for 30 seconds.'], ['Bir muzu ya da parmağını en ayıp şekilde ye/em.', 'Eat a banana or suck your finger in the dirtiest way.'],
      ['En sevdiğin pozisyonu kıyafetlerinle canlandır.', 'Act out your favorite position with your clothes on.'], ['Dudaklarını yalayarak "beni becer" de.', 'Lick your lips and say "fuck me".'], ['Bir tur boyunca sadece iç çamaşırınla kal.', 'Stay in your underwear for a round.'],
      ['Duvara yaslan ve 20 saniye seksi dans et.', 'Lean against the wall and dance sexy for 20 seconds.'], ['Ekrana bak ve bir kaltak gibi göz kırp 😘', 'Look at the screen and wink like a slut 😘'], ['Göğüslerini ya da göğsünü 5 saniye göster.', 'Flash your chest for 5 seconds.'],
      ['Son seks anını sesli anlat, detaylı.', 'Describe your last sex out loud, in detail.'], ['Kendi boynunu ya da bileğini yalayarak bir fantezini anlat.', 'Lick your own wrist or neck while telling a fantasy.'], ['Diz çök ve "efendim" de.', 'Kneel and say "yes, master".'],
      ['{p}\'nin üstüne çık ve 10 saniye kıpırdan.', 'Climb on top of {p} and grind for 10 seconds.'], ['{p}\'nin iç çamaşırına elini sok, 5 saniye.', 'Slip your hand into {p}\'s underwear for 5 seconds.'], ['{p}\'yi istediğin yerinden ısır.', 'Bite {p} wherever you want.'],
      ['{p}\'nin kulak memesini em.', 'Suck {p}\'s earlobe.'], ['{p} ile bir sonraki tura kadar el ele, bacak bacağa otur.', 'Sit with {p} hand in hand, legs intertwined, until next round.'], ['{p}\'ye sırtüstü yat ve onun seni istediği gibi okşamasına izin ver.', 'Lie on your back and let {p} caress you however they want.']]
  };
  // 👥 oyuncular g.ids: 'me' (sen) ya da karakter id'si; silinen karakterler düşer, n = ids.length
  const tdData = () => {
    const s = S(); s.game = s.game || {}; const g = s.game.td = s.game.td || { on: 0, turn: 0, sc: [], cur: null, used: { t: [], d: [] } };
    g.ids = (g.ids || ['me']).filter(id => id === 'me' || byId(id)); g.n = g.ids.length;
    if (!g.n) g.on = 0; else if (g.turn >= g.n) g.turn = 0;
    return g;
  };
  const tdNm = id => id === 'me' ? userName() : (byId(id) || {}).name || '?';
  const tdName = (g, i) => tdNm(g.ids[i]);
  const tdAva = (id, size) => id === 'me' ? userAvatar(size) : avatar(byId(id) || { name: '?' }, size);
  function tdDraw(g, k) {
    const ok = TD[k].map((x, i) => i).filter(i => g.n > 1 || !TD[k][i][0].includes('{p}'));
    let left = ok.filter(i => !g.used[k].includes(i));
    if (!left.length) { g.used[k] = g.used[k].filter(i => !ok.includes(i)); left = ok; }
    const i = sample(left, 1)[0], others = [...Array(g.n).keys()].filter(j => j !== g.turn);
    g.used[k].push(i); g.cur = { k, i, p: others.length ? sample(others, 1)[0] : -1 };
  }
  /* 🤖 karakterin sırası: kendisi seçer (cesaret şansı İsteklilik + kişilik), kendisi yapar / pas der; satırlar [tr, en].
   * Sen ↔ karakter arasındaki bir kartta (sıra onda ve {p} sen, ya da sıra sende ve {p} o) 💬 Sohbete geç çıkar. */
  const TD_SAY = {
    pick: { t: [['Doğruluk… şimdilik 🙈', 'Truth… for now 🙈'], ['Doğruluk, sor bakalım 😏', 'Truth, go ahead and ask 😏']], d: [['Cesaret! 😈', 'Dare! 😈'], ['Tabii ki cesaret 🔥', 'Dare, obviously 🔥']] },
    t1: [['Peki… söylüyorum ama gülmek yok 🙈', 'Okay… I\'ll tell, but no laughing 🙈'], ['Kolay soru 😏 Cevabım belli', 'Easy one 😏 You know my answer'], ['Of, yakaladın beni 😳 Tamam, itiraf ediyorum', 'Ugh, you got me 😳 Fine, I confess'], ['Bunu ilk kez yüksek sesle söylüyorum…', 'First time I\'m saying this out loud…']],
    d1: [['Hadi bakalım 😈', 'Here we go 😈'], ['Bunu yapmayı zaten istiyordum 😏', 'I wanted to do this anyway 😏'], ['İzle ve öğren 💋', 'Watch and learn 💋'], ['Tamam ama kimseye söylemek yok 🙈', 'Fine, but don\'t tell anyone 🙈']],
    t0: [['Yok, bu sır bende kalsın 🤐', 'No, this secret stays with me 🤐'], ['Pas! Bunu asla söylemem 😳', 'Pass! I\'ll never tell that 😳'], ['Sonra… belki baş başayken 😏', 'Later… maybe when we\'re alone 😏']],
    d0: [['Yok, bu kadarı fazla 😳', 'No, that\'s too much 😳'], ['Pas, burada olmaz 🙈', 'Pass, not here 🙈'], ['Önce biraz daha içmem lazım 🍷', 'I need another drink first 🍷']],
    shy: [['Ç-çok utanıyorum ama… 🙈', 'I-I\'m so embarrassed but… 🙈'], ['Yüzüm kıpkırmızı oldu… tamam 😳', 'My face is bright red… okay 😳']],
    re: [['Bunu beklemiyordum 😳', 'I didn\'t expect that 😳'], ['Bir daha yap 😏', 'Do it again 😏'], ['Kalbim duracak sandım 🔥', 'I thought my heart would stop 🔥'], ['Hmm… devamı yok mu? 😈', 'Hmm… is there no more? 😈']]
  };
  const TD_CHAT = {
    her1: ['Oyunda yarım kalanı burada bitirelim mi? 😈', 'Herkesin önünde utandım ama sana yazmadan duramadım 🙈', 'O cesaret sadece başlangıçtı 😏'],
    her0: ['Herkesin önünde yapamadım… ama baş başayken? 😏', 'Pas dedim diye istemiyorum sanma 🙈'],
    me1: ['Oyunda yaptığını hâlâ düşünüyorum 🔥', 'Bunu bir daha yap, ama bu sefer yalnızken 😏'],
    me0: ['Neden pas dedin? Korktun mu? 😏', 'Oyunda kaçtın ama burada kaçamazsın 😈']
  };
  // 💬 doğruluk cevapları: TD.t ile aynı sırada, kademe [utangaç, orta, cüretkâr] × [tr, en]; {a} 2–5, {b} 6–15, {c} 15–40, {p} kart oyuncusu
  const TD_ANS = [
    [['Sadece {a} kişi… az mı? 🙈', 'Just {a}… is that few? 🙈'], ['{b} kişi, sayarken ben de şaşırdım 😏', '{b}, I surprised myself counting 😏'], ['Valla saymayı {c}\'de bıraktım 😈', 'Honestly, I stopped counting at {c} 😈']],
    [['Hayır! Hiç denemedim 😳', 'No! Never tried it 😳'], ['Bir kere… acıttı ama sonra sevdim 🙈', 'Once… it hurt, then I liked it 🙈'], ['Evet, hem de bayılıyorum 😈', 'Yes, and I love it 😈']],
    [['Sevgilimin evinde, mumlar yanarken… çok kısa sürdü 🙈', 'At my boyfriend\'s place, candles lit… it was over fast 🙈'], ['Bir yaz tatilinde, sahilde tanıştığım biriyle 😏', 'On a summer holiday, with someone I met at the beach 😏'], ['Bir partide, banyoda, adını bile bilmediğim biriyle 😈', 'At a party, in the bathroom, with someone whose name I never knew 😈']],
    [['Hatırlamıyorum… uzun zaman oldu 🙈', 'I don\'t remember… it\'s been a while 🙈'], ['Dün gece, yatmadan önce 😏', 'Last night, before bed 😏'], ['Bu sabah… ve oyun başlamadan hemen önce 😈', 'This morning… and right before the game 😈']],
    [['Ev arkadaşım içeri daldı… gerisini sorma 😳', 'My roommate walked in… don\'t ask the rest 😳'], ['Tam ortasında yataktan düştüm 🙈', 'I fell off the bed right in the middle 🙈'], ['Yanlış ismi bağırdım 😈', 'I screamed the wrong name 😈']],
    [['Yok, ben tek kişilik kızım 🙈', 'No, I\'m a one-person girl 🙈'], ['Yapmadım ama doğru kişilerle… neden olmasın 😏', 'I haven\'t, but with the right people… why not 😏'], ['Yaptım, iki kere 😈 Üçüncüye hazırım', 'Done it, twice 😈 Ready for a third']],
    [['Arabanın arka koltuğu… o bile bana çok cesurdu 🙈', 'A car backseat… even that was bold for me 🙈'], ['Bir otelin asansöründe 😏', 'In a hotel elevator 😏'], ['Sinemada, film devam ederken 😈', 'In a cinema, while the movie was playing 😈']],
    [['Bir kere… kırılmasın diye 🙈', 'Once… so he wouldn\'t feel bad 🙈'], ['Birkaç kez, hepsi kötü sevişmelerdi 😏', 'A few times, all bad lays 😏'], ['Hiç gerek kalmadı, ben gerçekten gelirim 😈', 'Never needed to, I really come 😈']],
    [['Misyoner… göz göze olmak hoşuma gidiyor 🙈', 'Missionary… I like the eye contact 🙈'], ['Üstte olmak, tempo bende 😏', 'On top, I set the pace 😏'], ['Arkadan, saçım çekilirken 😈', 'From behind, with my hair pulled 😈']],
    [['Hiç… yapamadım 🙈', 'Never… I couldn\'t 🙈'], ['Duruma göre, ama genelde yutarım 😏', 'Depends, but I usually swallow 😏'], ['Tek damla kaçırmam 😈', 'I don\'t waste a drop 😈']],
    [['Asla! Düşüncesi bile korkutuyor 😳', 'Never! Even the thought scares me 😳'], ['Bir kere, sonra hemen sildik 🙈', 'Once, we deleted it right after 🙈'], ['Birkaç tane var, bir gün gösteririm 😈', 'I have a few, I\'ll show you one day 😈']],
    [['Hayır, asla yapmam 😳', 'No, I\'d never 😳'], ['Bir kere… ayrılmak üzereydiler diyelim 🙈', 'Once… let\'s say they were about to break up 🙈'], ['Evet ve hiç pişman değilim 😈', 'Yes, and I\'m not sorry at all 😈']],
    [['Neredeyse {a} yıl 🙈', 'Almost {a} years 🙈'], ['{b} hafta kadar, zor geçti 😏', 'About {b} weeks, it was hard 😏'], ['{a} gün… ve deliriyordum 😈', '{a} days… and I was going crazy 😈']],
    [['Yağmurda bir kulübede, sevdiğim adamla 🙈', 'In a cabin in the rain, with the man I love 🙈'], ['Trende bir yabancıyla, kimse fark etmeden 😏', 'With a stranger on a train, without anyone noticing 😏'], ['Gözlerim bağlı, kaç kişi olduğunu bilmeden 😈', 'Blindfolded, not knowing how many there are 😈']],
    [['Kimseyle… belki {p} 🙈', 'No one… maybe {p} 🙈'], ['{p} kesinlikle listede 😏', '{p} is definitely on the list 😏'], ['{p} listenin en başında, oyun bitince görürsün 😈', '{p} is at the top, you\'ll see after the game 😈']],
    [['Bir kere… ertesi gün {p}\'nin yüzüne bakamadım 🙈', 'Once… I couldn\'t look at {p} the next day 🙈'], ['Birkaç kez, hep aynı rüya 😏', 'A few times, always the same dream 😏'], ['Dün gece bile gördüm, uyandığımda ıslaktım 😈', 'Even last night, I woke up wet 😈']],
    [['Gülüşü… 🙈', 'The smile… 🙈'], ['Elleri, nereye dokunacağını biliyor gibi 😏', 'The hands, they look like they know where to touch 😏'], ['Kalçası, ısırmak istiyorum 😈', 'The butt, I want to bite it 😈']],
    [['Hayır, hiç cesaret edemedim 🙈', 'No, never dared 🙈'], ['Küçük bir vibratör, çekmecemde duruyor 😏', 'A small vibrator, it\'s in my drawer 😏'], ['Koleksiyonum var, favorim kelepçeler 😈', 'I have a collection, handcuffs are my favorite 😈']],
    [['Beyaz, pamuklu… sade 🙈', 'White cotton… simple 🙈'], ['Siyah dantel 😏', 'Black lace 😏'], ['Bugün hiç giymedim 😈', 'I\'m not wearing any today 😈']],
    [['Asla, önce tanımam lazım 🙈', 'Never, I need to know them first 🙈'], ['Bir kere, şarabın suçu 😏', 'Once, blame the wine 😏'], ['Çoğu zaman, neden bekleyeyim 😈', 'Most of the time, why wait 😈']],
    [['İki… sanırım 🙈', 'Two… I think 🙈'], ['{a} kere, sabaha kadar 😏', '{a} times, until morning 😏'], ['{b} kere, ertesi gün yürüyemedim 😈', '{b} times, I couldn\'t walk the next day 😈']],
    [['Hayır, yakalanmaktan korkarım 😳', 'No, I\'m scared of getting caught 😳'], ['Bir parkta, gece yarısı 🙈', 'In a park, at midnight 🙈'], ['Plajda, güpegündüz 😈', 'On the beach, in broad daylight 😈']],
    [['Uzun zaman oldu, eski sevgilimle 🙈', 'A long time ago, my ex 🙈'], ['Geçen hafta tanıştığım biriyle 😏', 'Someone I met last week 😏'], ['Dün geceki adamla, adını unuttum 😈', 'Last night\'s guy, I forgot his name 😈']],
    [['İçinde… ama sadece sevdiğim biri 🙈', 'Inside… but only someone I love 🙈'], ['Ağzımda 😏', 'In my mouth 😏'], ['Hepsi, sırayla 😈', 'All of them, in turns 😈']],
    [['Hayır ama merak ediyorum 🙈', 'No, but I\'m curious 🙈'], ['Bir kere bağlandım, bayıldım 😏', 'I was tied up once, loved it 😏'], ['İkisi de, ama en çok bağlamayı seviyorum 😈', 'Both, but I love tying up more 😈']],
    [['"Daha hızlı"… o kadar 🙈', '"Faster"… that\'s it 🙈'], ['"Beni senin kaltağın yap" 😏', '"Make me your slut" 😏'], ['Burada tekrarlayamam, odayı yakar 😈', 'Can\'t repeat it here, it would burn the room down 😈']],
    [['Asla! 😳', 'Never! 😳'], ['Bir kere, planlı değildi 🙈', 'Once, it wasn\'t planned 🙈'], ['Evet, biri sabah biri akşam 😈', 'Yes, one in the morning, one at night 😈']],
    [['Romantik bir öpücük… boynuma 🙈', 'A romantic kiss… on my neck 🙈'], ['Kulağıma fısıldanan ayıp sözler 😏', 'Dirty words whispered in my ear 😏'], ['Sert tutulmak ve emir almak 😈', 'Being held hard and given orders 😈']],
    [['Hayır… ama düşündüm 🙈', 'No… but I thought about it 🙈'], ['Bir partide, cesaret oyununda 😏', 'At a party, in a dare game 😏'], ['Öpüşmekten fazlası da oldu 😈', 'More than kissing happened 😈']],
    [['Ben izlemem! …tamam, romantik bir şeydi 🙈', 'I don\'t watch! …okay, something romantic 🙈'], ['Bir ofis senaryosu 😏', 'An office scenario 😏'], ['Bir grup sahnesi, üç kere izledim 😈', 'A group scene, watched it three times 😈']]
  ];
  const tdRnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  // cevap metni (lang 0 tr / 1 en); c.ans = [kademe, a, b, c]
  const tdAns = (g, c, lang) => { const x = c.ans && (TD_ANS[c.i] || [])[c.ans[0]]; return x ? x[lang].replace(/\{a\}/g, c.ans[1]).replace(/\{b\}/g, c.ans[2]).replace(/\{c\}/g, c.ans[3]).replace(/\{p\}/g, tdName(g, c.p)) : ''; };
  const tdTone = c => { const t = (c.traits || []).join(' '); return { bold: /Flörtöz|Dominant|Asi|Ateşli|Cesur/.test(t), shy: /Utangaç|Çekingen/.test(t) }; };
  // 💬 bu kartta karakterle aranızda bir şey var mı → o karakter
  const tdPartner = g => { const c = g.cur; if (!c || c.p < 0) return null; const a = g.ids[g.turn], b = g.ids[c.p];
    return a === 'me' && b !== 'me' ? byId(b) : a !== 'me' && b === 'me' ? byId(a) : null; };
  const tdNext = g => { const c = g.cur; if (c && c.res === 'ok') g.sc[g.turn] = (g.sc[g.turn] || 0) + (c.k === 't' ? 1 : 2); g.turn = (g.turn + 1) % g.n; g.cur = null; };
  let tdTimer = 0;
  // 🤖 bir adım: kart yoksa seç, kart varsa karar ver
  function tdAuto(g) {
    const ch = byId(g.ids[g.turn]); if (!ch) return;
    const w = willOf(ch), { bold, shy } = tdTone(ch), clamp = v => Math.min(0.95, Math.max(0.08, v));
    if (!g.cur) { const k = Math.random() < clamp(0.2 + w * 0.12 + (bold ? 0.15 : 0) - (shy ? 0.15 : 0)) ? 'd' : 't'; tdDraw(g, k); g.cur.pk = Math.floor(Math.random() * TD_SAY.pick[k].length); sfx('match'); return; }
    const c = g.cur, toMe = c.p >= 0 && g.ids[c.p] === 'me';
    const ok = Math.random() < clamp((c.k === 't' ? 0.5 : 0.3) + w * 0.12 + (bold ? 0.1 : 0) - (shy ? 0.15 : 0) + (toMe ? 0.1 : 0));
    const pool = shy && ok && Math.random() < 0.5 ? 'shy' : c.k + (ok ? '1' : '0');
    Object.assign(c, { res: ok ? 'ok' : 'pas', say: [pool, Math.floor(Math.random() * TD_SAY[pool].length)] });
    // 😇 doğruluğu yaptıysa cevabı: kademe İsteklilik'ten (0–1 utangaç, 2 orta, 3–4 cüretkâr), kişilik ±1, %20 sapma
    if (ok && c.k === 't') { let t = (w <= 1 ? 0 : w === 2 ? 1 : 2) + (bold ? 1 : 0) - (shy ? 1 : 0); if (Math.random() < 0.2) t += Math.random() < 0.5 ? -1 : 1;
      c.ans = [Math.min(2, Math.max(0, t)), tdRnd(2, 5), tdRnd(6, 15), tdRnd(15, 40)]; }
  }
  function tdChat(g) {
    const c = g.cur, ch = tdPartner(g); if (!ch) return;
    const herTurn = g.ids[g.turn] !== 'me', txt = TD[c.k][c.i][0].replace(/\{p\}/g, tdName(g, c.p));
    const t = currentThread(ch) || newThread(ch, 'Truth or Dare'), list = msgsOf(t), now = Date.now();
    list.push({ id: Store.uid(), from: 'sys', text: `🎲 Truth or Dare · ${c.k === 't' ? 'Doğruluk' : 'Cesaret'} (${tdName(g, g.turn)}): "${txt}" ${c.res === 'ok' ? '✅ yaptı' : '❌ pas'}${c.ans ? ` · Cevabı: "${tdAns(g, c, 0)}"` : ''}`, ts: now });
    list.push({ id: Store.uid(), from: 'her', text: pick(TD_CHAT[(herTurn ? 'her' : 'me') + (c.res === 'ok' ? '1' : '0')]), ts: now + 1 });
    tdNext(g); save(); location.hash = `#/chat/${t.id}`;
  }
  function renderTD() {
    const g = tdData(), en = Stories.I18n.lang() === 'en', re = () => { save(); renderTD(); };
    const bar = appBar('ws', 'Truth<i> or Dare?</i>', 'oyun', '#/oyun');
    if (!g.on) {
      view.innerHTML = `<div class="ps-site td-site">${bar}<div class="page-pad narrow">
        <div class="td-head"><span>🎲</span><h1>Truth or Dare?</h1><p>Oyuncuları seç (1–6)</p></div>
        <div class="td-ppl">${['me', ...chars().map(x => x.id)].map(id => `<button type="button" data-tdp="${esc(id)}" class="${g.ids.includes(id) ? 'on' : ''}">${tdAva(id, 56)}<b class="no-i18n">${esc(tdNm(id))}</b>${g.ids.includes(id) ? `<em>${g.ids.indexOf(id) + 1}</em>` : ''}</button>`).join('')}</div>
        <div class="ps-mbtns"><button type="button" class="ps-mb main" id="tdGo" ${g.n ? '' : 'disabled'}>▶ Başla <small>${g.n}/6 oyuncu</small></button></div></div></div>`;
      $('.td-ppl').onclick = e => {
        const b = e.target.closest('[data-tdp]'); if (!b) return; const id = b.dataset.tdp, i = g.ids.indexOf(id);
        if (i >= 0) g.ids.splice(i, 1); else if (g.n < 6) g.ids.push(id); else return notify('En fazla 6 oyuncu', '🎲');
        re();
      };
      $('#tdGo').onclick = () => { if (!g.n) return; Object.assign(g, { on: 1, turn: 0, sc: Array(g.n).fill(0), cur: null }); sfx('match'); re(); };
      return;
    }
    clearTimeout(tdTimer);
    const c = g.cur, card = c && TD[c.k][c.i], bot = g.ids[g.turn] !== 'me', L = x => esc(x[en ? 1 : 0]), partner = c && c.res && tdPartner(g);
    const txt = card ? L(card).replace(/\{p\}/g, `<b>${esc(tdName(g, c.p))}</b>`) : '';
    // 💭 konuşma balonu: sıra ondaysa kendi seçimi / cevabı; sıra sendeyse ve kart ona ise onun tepkisi
    const say = !c ? '' : c.res && c.say ? L(TD_SAY[c.say[0]][c.say[1]]) : bot && c.pk != null ? L(TD_SAY.pick[c.k][c.pk]) : '';
    const sayer = c && c.res && !bot && partner ? partner.id : g.ids[g.turn];
    const res = c && c.res ? `<div class="td-res ${c.res}">${c.res === 'ok' ? `✅ Yaptı <small>+${c.k === 't' ? 1 : 2} puan</small>` : '❌ Pas <small>puan yok</small>'}</div>` : '';
    const acts = !c ? (bot ? '<div class="td-wait">🤔 Düşünüyor…</div>' : `<div class="td-pick"><button type="button" class="td-t" data-tdk="t">😇<b>Doğruluk</b><small>Truth</small></button><button type="button" class="td-d" data-tdk="d">😈<b>Cesaret</b><small>Dare</small></button></div>
        <div class="ps-mbtns"><button type="button" class="ps-mb" data-tdk="r">🎲 Rastgele seç</button></div>`)
      : c.res ? `<div class="ps-mbtns"><button type="button" class="ps-mb main" id="tdNx">▶ Sıradaki</button>${partner ? `<button type="button" class="ps-mb" id="tdChat">💬 Sohbete geç <small class="no-i18n">${esc(partner.name)}</small></button>` : ''}</div>`
      : bot ? '<div class="td-wait">🤔 Karar veriyor…</div>'
      : `<div class="ps-mbtns"><button type="button" class="ps-mb main" id="tdOk">✅ Yaptım <small>+${c.k === 't' ? 1 : 2} puan</small></button>
        <button type="button" class="ps-mb" id="tdPass">❌ Pas <small>puan yok</small></button><button type="button" class="ps-mb" id="tdRe">🔄 Başka kart</button></div>`;
    view.innerHTML = `<div class="ps-site td-site">${bar}<div class="page-pad narrow">
      <div class="td-turn">${tdAva(g.ids[g.turn], 72)}<small>Sıra</small><b class="no-i18n">${esc(tdName(g, g.turn))}</b></div>
      ${card ? `<div class="td-card td-${c.k}"><small>${c.k === 't' ? '😇 Doğruluk' : '😈 Cesaret'}</small><p class="no-i18n">${txt}</p></div>` : ''}
      ${say ? `<div class="td-say">${tdAva(sayer, 36)}<p class="no-i18n">${say}${c.ans ? `<b class="td-ans">${esc(tdAns(g, c, en ? 1 : 0))}</b>` : ''}</p></div>` : ''}${res}${acts}
      ${g.n > 1 ? `<div class="td-sc">${[...Array(g.n).keys()].map(i => `<span class="${i === g.turn ? 'on' : ''}">${tdAva(g.ids[i], 28)}<b class="no-i18n">${esc(tdName(g, i))}</b><em>${g.sc[i] || 0}</em></span>`).join('')}</div>` : `<div class="td-sc"><span class="on"><b>Puan</b><em>${g.sc[0] || 0}</em></span></div>`}
      <div class="ps-mbtns"><button type="button" class="ps-mb" id="tdSet">⚙️ Oyuncular <small>kimler oynuyor</small></button></div></div></div>`;
    // 🤖 sıra karakterdeyse ve sonuç yoksa: seç (0.9 sn) → karar (1.6 sn); ekrandan çıkınca durur
    if (bot && !(c && c.res)) tdTimer = setTimeout(() => { if (!/^#\/oyun\/td\/?$/.test(location.hash) || tdData() !== g) return; tdAuto(g); re(); }, c ? 1600 : 900);
    // 👤 sıra sende: yaptın/pas; kart bir karaktere ise onun tepkisi (yaptıysan) + sohbet fırsatı, değilse direkt sıradaki
    const mine = r => { c.res = r; const p = tdPartner(g); if (r === 'ok' && p) c.say = ['re', Math.floor(Math.random() * TD_SAY.re.length)]; if (!p) tdNext(g); window.scrollTo(0, 0); re(); };
    view.querySelectorAll('[data-tdk]').forEach(b => b.onclick = () => { const k = b.dataset.tdk === 'r' ? (Math.random() < 0.5 ? 't' : 'd') : b.dataset.tdk; tdDraw(g, k); sfx('match'); re(); });
    const ok = $('#tdOk'); if (ok) ok.onclick = () => mine('ok');
    const ps = $('#tdPass'); if (ps) ps.onclick = () => mine('pas');
    const rr = $('#tdRe'); if (rr) rr.onclick = () => { tdDraw(g, c.k); re(); };
    const nx = $('#tdNx'); if (nx) nx.onclick = () => { tdNext(g); window.scrollTo(0, 0); re(); };
    const ct = $('#tdChat'); if (ct) ct.onclick = () => tdChat(g);
    $('#tdSet').onclick = () => { clearTimeout(tdTimer); g.on = 0; g.cur = null; re(); };
  }

  /* 🔥 Fiery Passions (#/oyun/fp menü, #/oyun/fp/play oyun): köyde sandbox görsel roman. Veri js/data/fiery.js (Stories.FIERY).
   * Gün 4 dilim (sabah, gündüz, akşam, gece) × haftanın günü; karakterler programa göre mekanlarda. Konuş / hediye / flört aff artırır,
   * ⭐ hikaye sahneleri (aff 15 / 40 / 65) kademe atlatır, 3 sahne + aff 90 → 🔥 tutku sahneleri (sırayla, günde bir); sonra 💬 sohbete taşınır.
   * İzlenen tutku sahneleri menüdeki 🎬 Sahneler'den yeniden oynatılır.
   * Durum S().game.fp { day, dow, slot, money, inv, loc, rel: { id: { aff, met, sc, t, ps (izlenen tutku), pd (son tutku günü) } }, pic: { id: n }, intro, adopted: { id: charId } } */
  const FP = Stories.FIERY || { SLOTS: [], DAYS: [], LOCS: [], CHARS: [], ITEMS: [], STAGES: [] };
  const fpData = () => { const s = S(); s.game = s.game || {}; const g = s.game.fp = s.game.fp || {}; if (!g.day) Object.assign(g, { day: 1, dow: 1, slot: 0, money: 300, inv: {}, loc: 'oda', rel: {}, pic: {}, intro: 0, adopted: {} }); return g; };
  const fpRel = (g, id) => g.rel[id] = g.rel[id] || { aff: 0, met: 0, sc: 0, t: '' };
  const fpStage = (g, id) => { const a = (g.rel[id] || {}).aff || 0; return FP.STAGES.reduce((n, [v], i) => a >= v ? i : n, 0); };
  const fpChar = id => FP.CHARS.find(c => c.id === id);
  const fpLoc = id => FP.LOCS.find(l => l.id === id);
  const fpHere = (g, loc) => FP.CHARS.filter(c => c.where(g.slot, g.dow) === loc);
  // 🖼️ görseller mods/dontstop: portrait_<id>[_ifade].png, icon_<id>.png, karakterin kendi mekanında bg_*.jpg
  const FP_IMG = 'mods/dontstop/';
  const FP_MOODS = { ash: ['neutral', 'shy', 'smile'], ava: ['neutral', 'shy', 'smile'], chloe: ['flirty', 'shy', 'smile'], claire: ['angry', 'shy', 'smile'], lily: ['shy', 'extra_shy', 'smile'],
    liza: ['angry', 'shy', 'smile'], luna: ['angry', 'flirty', 'smile'], mia: ['flirty', 'shy', 'smile'], roxy: ['angry', 'shy', 'smile'], scarlett: ['angry', 'neutral', 'smile'], maeve: ['angry', 'flirty', 'smile'] };
  // 🌅 mekan arka planları (mods/dontstop/bg): saate göre day / evening / night, olmayan dilimde en yakını
  const FP_LOCBG = { oda: 'room_me', salon: 'livingroom', mutfak: 'kitchen', banyo: 'bathroom', roxyoda: 'room_roxy', miaoda: 'room_mia', market: 'market', park: 'park', kolej: 'college',
    mudur: 'college_cabinet', hastane: 'hospital', avaev: 'house_ava', ofis: 'office', avaofis: 'office_cabinet', sahil: 'beach', orman: 'forest_witches' };
  const FP_BGT = { room_me: 'den', livingroom: 'den', kitchen: 'den', room_roxy: 'den', room_mia: 'den', market: 'den', park: 'den', college: 'de', college_cabinet: 'de', hospital: 'de', house_ava: 'den', office: 'de', office_cabinet: 'de', beach: 'den' };
  function fpLocBg(loc, slot) {
    const b = FP_LOCBG[loc], has = FP_BGT[b];
    if (!b) return '';
    if (!has) return `${FP_IMG}bg/${b}.jpg`;
    const want = slot < 2 ? 'd' : slot === 2 ? 'e' : 'n', t = has.includes(want) ? want : want === 'n' && has.includes('e') ? 'e' : 'd';
    return `${FP_IMG}bg/${b}_${{ d: 'day', e: 'evening', n: 'night' }[t]}.jpg`;
  }
  // 🎬 karakterli sahne görselleri: [mekan, buradakiler, dilimler (yoksa hepsi), dosya]; ilk uyan
  const FP_SCN = [['salon', ['mia', 'ava'], null, 'livingroom_mia_ava_sitting'], ['salon', ['ava'], null, 'livingroom_ava_sitting'], ['salon', ['mia'], [0], 'livingroom_mia_yoga'], ['salon', ['mia'], null, 'livingroom_mia_sitting'],
    ['mutfak', ['mia'], null, 'kitchen_mia'], ['mutfak', ['roxy'], null, 'kitchen_roxy'], ['banyo', ['mia'], null, 'bathroom_mia'], ['banyo', ['roxy'], null, 'bathroom_roxy'],
    ['roxyoda', ['roxy'], [3], 'room_roxy_sleep'], ['roxyoda', ['roxy'], null, 'room_roxy_read'], ['miaoda', ['mia'], [3], 'room_mia_sleep'],
    ['market', ['lily', 'mia'], [0, 1], 'market_day_lily_mia'], ['market', ['lily', 'ava'], [2], 'market_evening_lily_ava'], ['market', ['lily'], [2], 'market_evening_lily'], ['market', ['lily'], null, 'market_day_lily'],
    ['market', ['ava'], [2], 'market_evening_ava'], ['market', ['mia'], null, 'market_day_mia'], ['park', ['ash'], null, 'park_ash'], ['park', ['liza'], [3], 'park_night_liza'], ['park', ['liza'], null, 'park_day_liza'], ['park', ['roxy'], null, 'park_roxy'],
    ['kolej', ['mia', 'roxy', 'liza'], [0], 'college_all'], ['mudur', ['scarlett'], [2], 'college_cabinet_evening_scarlett'], ['mudur', ['scarlett'], null, 'college_cabinet_day_scarlett'],
    ['hastane', ['chloe'], [2], 'hospital_evening_chloe'], ['hastane', ['chloe'], null, 'hospital_day_chloe'], ['ofis', ['claire'], null, 'office_claire'], ['avaofis', ['ava'], null, 'office_cabinet_ava'],
    ['sahil', ['mia', 'ava'], null, 'beach_mia_ava'], ['sahil', ['lily', 'chloe'], null, 'beach_lily_chloe'], ['sahil', ['roxy', 'ash'], null, 'beach_roxy_ash'], ['sahil', ['claire', 'scarlett'], null, 'beach_claire_scarlett'],
    ...['ash', 'ava', 'chloe', 'claire', 'lily', 'liza', 'mia', 'roxy', 'scarlett'].map(id => ['sahil', [id], null, 'beach_' + id]), ['orman', ['luna'], null, 'house_witches_luna']];
  const fpSceneBg = (loc, slot, ids) => { const m = FP_SCN.find(([l, who, sl]) => l === loc && who.every(id => ids.includes(id)) && (!sl || sl.includes(slot))); return m ? `${FP_IMG}bg/${m[3]}.jpg` : ''; };
  // 🏠 karakterin sahneleri için evi (hikaye / tutku arka planı)
  const FP_HOME = { mia: 'miaoda', roxy: 'roxyoda', ava: 'avaev', lily: 'market', ash: 'park', chloe: 'hastane', liza: 'park', claire: 'ofis', scarlett: 'mudur', luna: 'orman', maeve: 'oda' };
  // 🎵 mekan → parça (Music/fp)
  const FP_MUS = { oda: 'house', salon: 'house', mutfak: 'house', banyo: 'house', roxyoda: 'house', miaoda: 'house', market: 'market', park: 'park', kolej: 'college', mudur: 'college', hastane: 'hospital', avaev: 'house_ava', ofis: 'office', avaofis: 'office', sahil: 'beach', orman: 'forest' };
  const fpSoundOn = v => { try { if (v != null) localStorage.setItem('amor-stories:fpsound', v ? '1' : '0'); return localStorage.getItem('amor-stories:fpsound') !== '0'; } catch (e) { return true; } };
  const fpMusic = id => { ui.fpMusic = id ? 'f:fp-' + id : ''; syncMusic(); };
  // 🔔 efekt sesleri: oyunun kendi sesleri (mods/dontstop/sfx)
  function fpSfx(name) { if (!fpSoundOn()) return; try { const a = new Audio(`${FP_IMG}sfx/${name}.ogg`); a.volume = .6; a.play().catch(() => {}); } catch (e) { /* ses yok */ } }
  // ⌨️ yazı sesi: her iki harfte kısa bir tık (Web Audio)
  let fpAC = null;
  function fpBlip() {
    if (!fpSoundOn()) return;
    try {
      fpAC = fpAC || new (window.AudioContext || window.webkitAudioContext)();
      const o = fpAC.createOscillator(), gn = fpAC.createGain(), t = fpAC.currentTime;
      o.type = 'triangle'; o.frequency.value = 520 + Math.random() * 90;
      gn.gain.setValueAtTime(.05, t); gn.gain.exponentialRampToValueAtTime(.0001, t + .045);
      o.connect(gn); gn.connect(fpAC.destination); o.start(t); o.stop(t + .05);
    } catch (e) { /* ses yok */ }
  }
  /* ⌨️ yavaş yazılan metin: kök içindeki [data-tw] öğeleri sırayla harf harf yazılır (sn'de ~35 harf), bu sırada .fp-after (düğmeler) gizli;
   * kutuya dokunmak hepsini anında tamamlar */
  function fpType(root, done) {
    clearTimeout(ui.fpTw);
    const els = [...root.querySelectorAll('[data-tw]')];
    if (!els.length) { if (done) done(); return; }
    const texts = els.map(e => e.textContent);
    els.forEach(e => { e.textContent = ''; });
    root.classList.add('fp-typing');
    let i = 0, k = 0;
    const finish = () => { clearTimeout(ui.fpTw); els.forEach((e, j) => { e.textContent = texts[j]; }); root.classList.remove('fp-typing'); root.onclick = null; if (done) done(); };
    const step = () => {
      if (!root.isConnected) return;
      if (i >= els.length) return finish();
      const t = texts[i];
      k++;
      els[i].textContent = t.slice(0, k);
      if (k % 2 && t[k - 1] !== ' ') fpBlip();
      if (k >= t.length) { i++; k = 0; ui.fpTw = setTimeout(step, 260); return; }
      ui.fpTw = setTimeout(step, /[.,!?…]/.test(t[k - 1]) ? 120 : 28);
    };
    root.onclick = e => { if (root.classList.contains('fp-typing') && !e.target.closest('button')) finish(); };
    step();
  }
  // ifade: istenenlerden ilk olan; 📷 ile elle seçilen (g.pic) önce gelir
  const fpMood = (c, wants) => (wants || []).find(m => (FP_MOODS[c.id] || []).includes(m)) || '';
  const fpPic = (g, c, mood) => { const list = ['', ...(FP_MOODS[c.id] || [])], m = mood != null ? mood : list[(g.pic[c.id] || 0) % list.length]; return `${FP_IMG}portrait_${c.id}${m ? '_' + m : ''}.png`; };
  const fpIcon = c => c.id === 'maeve' ? `${FP_IMG}portrait_maeve.png` : `${FP_IMG}icon_${c.id}.png`;
  const fpNow = g => `${g.day}:${g.slot}`;
  function fpTick(g, n = 1) { for (let i = 0; i < n; i++) { g.slot++; if (g.slot > 3) { g.slot = 0; g.day++; g.dow = g.dow % 7 + 1; } } }
  function fpAff(g, id, d) { const r = fpRel(g, id), was = fpStage(g, id); r.aff = Math.max(0, Math.min(100, r.aff + d)); const now = fpStage(g, id); if (now > was) notify(`💞 ${fpChar(id).name}: ${FP.STAGES[now][1]}`, '🔥'); }
  // ⭐ sıradaki hikaye sahnesi için gereken aff
  const FP_SCENE_AT = [15, 40, 65];
  // 🔥 tutku sahnesi: yer + giriş + olay kartları (anlatım, onun sözü) → 🔀 nasıl devam (FP.MOVES) → 💦 bitiş (FP.FINS)
  const fpBeats = P => [['sys', `📍 ${P.place}`], ['sys', P.intro], ...P.beats.flatMap(([ev, sys, say]) => [['ev', ev], ['sys', sys], ...(say ? [['c', say]] : [])])];
  function fpMove(c, mv) {
    const M = FP.MOVES[mv], out = [['me', M.label], ['c', (c.react || {})[mv] || '…']];
    M.evs.forEach((ev, i) => out.push(['ev', ev], ['sys', M.sys[i].replace('{n}', c.name)]));
    out.push(['ev', 'Orgazm'], ['c', 'Geliyorum… ahhh 💗']);
    return out;
  }
  const fpFin = (c, f) => { const F = FP.FINS[f], V = (FP.VOICE || {})[c.id] || {}, cin = (f === 'in' || f === 'anin') && (c.react || {}).cin;
    const one = x => Array.isArray(x) ? pick(x) : x, vs = (V.say || {})[f];
    // içe boşalmada kapanış: yarı yarıya react.cin ya da karakterin kendi kapanışları
    return [['c', vs ? one(vs) : pick(F.say)], ['cum', F.ev], ...pick(F.sys).map(t => ['sys', t]), ...(V.sys ? [['sys', one(V.sys)]] : []), ['c', (cin && (!V.after || Math.random() < .5)) ? cin : pick(V.after || FP.AFTER)]]; };
  // seçimden sonra ilk yeni satıra kaydır
  const fpScrollTo = n => setTimeout(() => { const el = view.querySelectorAll('.fp-scene .fp-l, .fp-scene .fx-ev')[n]; if (el) el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 60);
  // g.galAll: 🔑 kodla bütün sahneler galeride açık (oyun ilerlemesi değişmez)
  const fpSeen = (g, c) => g.galAll ? c.passions.length : Math.min((g.rel[c.id] || {}).ps || 0, c.passions.length);
  const FP_CODE = ['ateşli', 'atesli'];
  // i. tutku sahnesini başlat; replay: 🎬 Sahneler'den yeniden oynatma (ilerlemeyi değiştirmez)
  function fpPassStart(g, c, i, replay) {
    const P = c.passions[i], U = ui.fp = ui.fp || {};
    U.scene = { id: c.id, kind: 'passion', pi: i, replay, title: P.title, loc: P.loc, lines: fpBeats(P), step: c.call ? '' : 'move' };
    if (c.call) { U.scene.lines.push(['c', 'Kamerayı kapatmadan önce… teşekkürler 💋'], ['sys', '✨ Arama sona erdi.']); fpPassDone(g, c, U.scene); }
  }
  // biten tutku sahnesi sayılır (🎬 Sahneler'de açılır), zaman geçer
  function fpPassDone(g, c, S2) { if (S2.replay) return; const r = fpRel(g, c.id); r.ps = (r.ps || 0) + 1; r.pd = g.day; fpTick(g); }
  function fpAdopt(g, c) {
    const have = g.adopted[c.id] && byId(g.adopted[c.id]);
    if (have) return have;
    const d = Object.assign(blankChar(), { id: Store.uid(), created: Date.now(), name: c.name, age: c.age, city: 'Köy', job: c.title, bio: c.bio, about: c.pers, photo: fpPic(g, c, fpMood(c, ['smile'])), album: ['', ...(FP_MOODS[c.id] || [])].map(m => fpPic(g, c, m)) });
    chars().push(d);
    g.adopted[c.id] = d.id;
    return d;
  }
  function fpChat(g, c) {
    const d = fpAdopt(g, c), t = currentThread(d) || newThread(d, 'Fiery Passions');
    msgsOf(t).push({ id: Store.uid(), from: 'her', text: pick(['Dün geceyi düşünmeden duramıyorum 🔥', 'Köy çok sessiz… gel yanıma 😏', 'Bir daha ne zaman? 💋']), ts: Date.now() });
    save();
    location.hash = `#/chat/${t.id}`;
  }
  // 🎬 menü: başla / devam, yeni oyun, rehber, karakterler
  function renderFPMenu() {
    const g = fpData(), started = g.intro;
    view.innerHTML = `<div class="fp-site fp-menu">${appBar('ws', 'Fiery<i> Passions</i>', 'oyun', '#/oyun')}
      <div class="fp-title"><img src="${esc(FP_IMG + 'bg/main_menu.jpg')}" alt="" onerror="this.remove()"><img class="fp-tpor" src="${esc(FP_IMG + 'portrait_roxy_smile.png')}" alt="" onerror="this.remove()"><div><small>🔞 Adult visual novel · sandbox</small><h1>Fiery<br>Passions</h1><p>Erkeksiz bir köyde, unutulmaz bir yaz 🔥</p></div></div>
      <div class="ps-mbtns">
        <a class="ps-mb main" href="#/oyun/fp/play">${started ? `▶ Devam et <small>Gün ${g.day} · ${FP.DAYS[g.dow]} · ${FP.SLOTS[g.slot]}</small>` : '▶ Başla'}</a>
        ${started ? '<button type="button" class="ps-mb" id="fpNew">🆕 Yeni oyun</button>' : ''}
        <button type="button" class="ps-mb" id="fpHow">📖 Rehber kitap <small>zaman, mekanlar, program</small></button>
        <button type="button" class="ps-mb" id="fpCast">💞 Karakterler <small>${FP.CHARS.length}</small></button>
        <button type="button" class="ps-mb" id="fpGal">🎬 Sahneler <small>${FP.CHARS.reduce((n, c) => n + fpSeen(g, c), 0)}/${FP.CHARS.reduce((n, c) => n + c.passions.length, 0)} açık</small></button>
        <button type="button" class="ps-mb" id="fpSnd">${fpSoundOn() ? '🔊 Müzik ve sesler açık' : '🔇 Müzik ve sesler kapalı'}</button></div></div>`;
    fpMusic('main_menu');
    view.querySelectorAll('.ps-mb').forEach(b => b.addEventListener('click', () => fpSfx('click')));
    $('#fpHow').onclick = () => openBook(...bookIdx('Fiery Passions'));
    $('#fpCast').onclick = () => fpCastSheet(g);
    $('#fpGal').onclick = () => fpGallery(g);
    $('#fpSnd').onclick = () => { fpSoundOn(!fpSoundOn()); renderFPMenu(); };
    const nw = $('#fpNew');
    if (nw) nw.onclick = () => { if (!confirm('Yeni oyun başlasın mı? İlerleme silinir.')) return; delete S().game.fp; ui.fp = null; save(); location.hash = '#/oyun/fp/play'; };
  }
  function fpCastSheet(g) {
    sheet(`<div class="sheet-grip"></div><h3>💞 Karakterler</h3><div class="fp-cast">${FP.CHARS.map(c => { const r = g.rel[c.id] || {}, st = fpStage(g, c.id), loc = c.call ? '💻 dizüstünden (akşam / gece)' : (fpLoc(c.where(g.slot, g.dow)) || {}).name || '— şu an bilinmiyor';
      return `<div class="fp-cc" style="--cc:${c.color}"><img src="${esc(fpIcon(c))}" alt=""><div><b>${esc(c.name)}, ${c.age}</b><small>${esc(c.title)} · ${esc(c.pers)}</small>
        <span class="fp-bar"><i style="--w:${r.aff || 0}%"></i></span><small>${r.met ? `${FP.STAGES[st][1]} · ${r.aff || 0}/100 · ⭐ ${r.sc || 0}/3` : 'Henüz tanışmadınız'} · 📍 şimdi: ${esc(loc)}</small></div></div>`; }).join('')}</div>`, 'light');
  }
  // 🎬 Sahneler: izlenen tutku sahneleri yeniden oynatılır; kilitliler oyunda sırayla açılır
  function fpGallery(g) {
    const sh = sheet(`<div class="sheet-grip"></div><h3>🎬 Sahneler</h3><div class="fp-cast">${FP.CHARS.map(c => { const n = fpSeen(g, c);
      return `<div class="fp-cc" style="--cc:${c.color}"><img src="${esc(fpIcon(c))}" alt=""><div><b>${esc(c.name)}</b><small>${n}/${c.passions.length} sahne açık</small>
        <div class="fp-gal">${c.passions.map((P, i) => i < n ? `<button type="button" class="btn ghost sm" data-fpre="${c.id}:${i}">🔥 ${esc(P.title)}</button>`
          : `<button type="button" class="btn ghost sm" disabled>🔒 ${i > n ? '???' : n ? 'sıradaki' : '3 sahne + 90 aff'}</button>`).join('')}</div></div></div>`; }).join('')}</div>
      ${g.galAll ? '' : '<div class="fp-gal fp-code"><input type="text" id="fpCode" placeholder="🔑 Kod" autocomplete="off"><button type="button" class="btn ghost sm" id="fpCodeOk">Aç</button></div>'}`, 'light');
    sh.el.onclick = e => {
      if (e.target.closest('#fpCodeOk')) {
        if (!FP_CODE.includes($('#fpCode').value.trim().toLocaleLowerCase('tr'))) { notify('Kod yanlış', '🔑'); return; }
        g.galAll = 1; save(); sh.close(); notify('Bütün sahneler açıldı', '🎬'); renderFPMenu(); fpGallery(g); return;
      }
      const b = e.target.closest('[data-fpre]'); if (!b) return; const [id, i] = b.dataset.fpre.split(':'); fpSfx('click'); sh.close(); fpPassStart(g, fpChar(id), +i, true); ui.fp.map = false; location.hash = '#/oyun/fp/play'; };
  }
  // VN satırı: [kim, metin] → isim kutusu + yavaş yazılacak metin (typed: daha önce yazılmışsa anında)
  const fpLineHtml = (c, [w, t], typed) => w === 'ev' || w === 'cum' ? (() => { const e = evFind(t); return `<div class="fx-ev${w === 'cum' || t === 'Orgazm' ? ' cum' : ''}">${e && e.emojis ? evEmo(e) : (w === 'cum' ? '💦 ' : '📜 ')}${esc(e ? e.title : t)}</div>`; })()
    : `<p class="fp-l ${w}">${w === 'c' ? `<b class="fp-nm" style="--cc:${c.color}">${esc(c.name)}</b>` : w === 'me' ? '<b class="fp-nm me">Sen</b>' : ''}<span${typed ? '' : ' data-tw'}>${esc(t)}</span></p>`;
  function renderFP() {
    const g = fpData(), U = ui.fp = ui.fp || {};
    clearTimeout(ui.fpTw);
    // 🎬 giriş: Maeve'in araması + yolculuk (prolog görselleri) + pansiyona varış
    if (!g.intro) {
      const IN = [['sys', 'Şehirde bir yaz sabahı. Telefonun titriyor: Maeve.', 'prologue_1'], ['maeve', 'Bütün yazı dört duvar arasında geçirmek tuhaf olur. Seni köye, Mia\'nın pansiyonuna gönderiyorum. Kartına 300₺ yükledim.', 'laptop_talk'],
        ['sys', 'Saatlerce süren bir otobüs yolculuğu…', 'prologue_2'], ['sys', 'Köyün girişinde bir tabela: "Bizim köyde sadece kızlar ve kadınlar yaşıyor."', 'prologue_3'],
        ['mia', 'Geldiğine çok sevindim! Odanı çoktan hazırladım. Yerleş, kendini evinde hisset 🌸', 'hallway_day'], ['roxy', 'Sen de kimsin? Annemin "misafiri" mi? Banyoyu kilitlemeyi unutma 😤', 'hallway_day'],
        ['sys', 'Yaz başlıyor. Köyün bütün gözleri senin üzerinde…', 'room_me_day']];
      const i = U.introI || 0, [w, t, bg] = IN[i], c = fpChar(w);
      view.innerHTML = `<div class="fp-site">${appBar('ws', 'Fiery<i> Passions</i>', 'giriş', '#/oyun/fp')}
        <div class="fp-stage${c ? ' fp-vn' : ''}" style="--g1:#3a1010;--g2:#120505"><img class="fp-bg" src="${esc(FP_IMG + 'bg/' + bg + '.jpg')}" alt="">${c ? `<img class="fp-por" src="${esc(fpPic(g, c, fpMood(c, w === 'roxy' ? ['angry'] : ['smile'])))}" alt="">` : ''}</div>
        <div class="fp-box fp-tb">${c ? `<b class="fp-nm" style="--cc:${c.color}">${esc(c.name)}</b>` : ''}<p><span data-tw>${esc(t)}</span></p><div class="row-btns fp-after"><button type="button" class="btn primary" id="fpIn">${i < IN.length - 1 ? 'Devam ›' : 'Yaz başlasın 🔥'}</button></div></div></div>`;
      fpMusic(i === 1 ? '' : 'main_menu');
      if (i === 1) fpSfx('call_laptop');
      fpType(view.querySelector('.fp-box'));
      $('#fpIn').onclick = () => { fpSfx('click'); if (i < IN.length - 1) { U.introI = i + 1; return renderFP(); } g.intro = 1; ['mia', 'roxy'].forEach(id => { fpRel(g, id).met = 1; }); fpAff(g, 'mia', 3); U.introI = 0; save(); renderFP(); };
      return;
    }
    const L = fpLoc(g.loc) || fpLoc('oda'), here = fpHere(g, L.id), sel = U.sel && (here.find(c => c.id === U.sel) || (U.sel === 'maeve' && g.loc === 'oda' && g.slot >= 2 ? fpChar('maeve') : null));
    const hud = `<div class="fp-hud"><span>📅 Gün <b>${g.day}</b> · ${FP.DAYS[g.dow]}</span><span>${FP.SLOTS[g.slot]}</span><span>💰 <b>${g.money}</b>₺</span>
      <button type="button" class="fp-ib" id="fpSndB" aria-label="Ses">${fpSoundOn() ? '🔊' : '🔇'}</button><button type="button" class="fp-ib" id="fpBag" aria-label="Çanta">🎒</button><button type="button" class="fp-ib" id="fpCastB" aria-label="Karakterler">💞</button><button type="button" class="fp-ib on" id="fpMapB" aria-label="Harita">🗺️</button></div>`;
    let body, mus = FP_MUS[L.id] || 'house';
    if (U.map) {
      body = `<div class="fp-map">${FP.LOCS.map(l => { const open = l.open(g.slot, g.dow), who = open ? fpHere(g, l.id) : [], bg = fpLocBg(l.id, g.slot);
        return `<button type="button" class="fp-tile${open ? '' : ' shut'}${l.id === g.loc ? ' cur' : ''}" data-fpgo="${l.id}" style="--g1:${l.grad[0]};--g2:${l.grad[1]}">${bg ? `<img src="${esc(bg)}" alt="" loading="lazy">` : ''}<span class="fp-ti">${l.icon}</span><b>${esc(l.name)}</b>
          <small>${open ? (who.length ? who.map(c => esc(c.name)).join(', ') : 'boş') : '🔒 kapalı'}</small>${who.length ? `<span class="fp-tw">${who.map(c => `<img src="${esc(fpIcon(c))}" alt="">`).join('')}</span>` : ''}</button>`; }).join('')}</div>`;
    } else if (U.scene) {
      // ⭐ hikaye / 🔥 tutku sahnesi: arka plan karakterin evi (tutkuda gece), portre, satırlar sırayla yazılır
      const S2 = U.scene, c = fpChar(S2.id), typed = S2.typed || 0;
      const sbg = c.call ? FP_IMG + 'bg/laptop_call.jpg' : fpLocBg(S2.loc || FP_HOME[c.id] || L.id, S2.kind === 'passion' ? 3 : g.slot);
      if (S2.kind === 'passion') mus = 'sex' + (1 + FP.CHARS.indexOf(c) % 5);
      body = `<div class="fp-stage fp-vn" style="--g1:${L.grad[0]};--g2:${L.grad[1]}">${sbg ? `<img class="fp-bg" src="${esc(sbg)}" alt="">` : ''}<img class="fp-por" src="${esc(fpPic(g, c, fpMood(c, S2.kind === 'passion' ? ['flirty', 'smile'] : S2.pick != null ? ['smile', 'shy'] : ['shy', 'neutral', 'smile'])))}" alt=""></div>
        <div class="fp-box fp-tb fp-scene"><b class="fp-st" style="color:${c.color}">${S2.kind === 'passion' ? '🔥' : '⭐'} ${esc(S2.title)}</b>
          ${S2.lines.map((l, i) => fpLineHtml(c, l, i < typed)).join('')}
          <div class="fp-after">${S2.choice && S2.pick == null ? `<div class="ps-replies">${S2.choice.map((o, i) => `<button type="button" class="ps-rep" data-fpch="${i}">${esc(o[0])}</button>`).join('')}</div>`
            : S2.step === 'move' ? `<small class="fp-next">🔀 Nasıl devam edelim?</small><div class="ps-replies fp-fin">${Object.entries(FP.MOVES).map(([k, M]) => `<button type="button" class="ps-rep" data-fpmv="${k}">${M.label}</button>`).join('')}</div>`
            : S2.step === 'fin' ? `<small class="fp-next">💦 Nereye?</small><div class="ps-replies fp-fin">${FP.MOVES[S2.mv].fin.map(f => `<button type="button" class="ps-rep" data-fpfin="${f}">${FP.FINS[f].label}</button>`).join('')}</div>`
            : `<div class="row-btns">${S2.kind === 'passion' && !S2.replay ? '<button type="button" class="btn ghost" id="fpToChat">💬 Sohbete taşı</button>' : ''}<button type="button" class="btn primary" id="fpSceneOk">Devam ›</button></div>`}</div></div>`;
    } else {
      const acts = (L.acts || []).filter(a => !(a === 'work' && !(g.slot === 1 || g.slot === 2)) && !(a === 'laptop' && g.slot < 2));
      const ACT = { sleep: '😴 Uyu (sabaha)', rest: '⏭ Dinlen', laptop: '💻 Maeve\'i ara', cook: '🍳 Yemek pişir', shop: '🛒 Alışveriş', work: '📦 Lily\'ye yardım et (+80₺)', sell: '💱 Sat', fish: '🎣 Balık tut', mushroom: '🍄 Mantar topla' };
      // 🖼️ seçiliyse boş mekan + portresi; değilse buradakilerin sahne görseli (yoksa boş mekan); Maeve aramasında dizüstü
      const bgc = sel && sel.call ? FP_IMG + 'bg/laptop_talk.jpg' : sel ? fpLocBg(L.id, g.slot) : fpSceneBg(L.id, g.slot, here.map(c => c.id)) || fpLocBg(L.id, g.slot);
      body = `<div class="fp-stage${sel ? ' fp-vn' : ''}" style="--g1:${L.grad[0]};--g2:${L.grad[1]}">${bgc ? `<img class="fp-bg" src="${esc(bgc)}" alt="">` : `<span class="fp-big">${L.icon}</span>`}
          ${sel ? `<img class="fp-por" src="${esc(fpPic(g, sel, U.mood != null && !g.pic[sel.id] ? U.mood : undefined))}" alt="">` : ''}
          <div class="fp-lt"><b>${esc(L.name)}</b><small>${esc(L.desc)}</small></div>
          <div class="fp-here">${here.map(c => { const st = fpStage(g, c.id), busy = L.id === 'banyo'; return `<button type="button" class="fp-ch${U.sel === c.id ? ' on' : ''}" data-fpsel="${c.id}" style="--cc:${c.color}"><img src="${esc(fpIcon(c))}" alt="" onerror="this.remove()"><span><b>${esc(c.name)}</b><small>${busy ? '🚿 duşta' : FP.STAGES[st][1]}</small></span><i style="--w:${(g.rel[c.id] || {}).aff || 0}%"></i></button>`; }).join('') || '<small class="fp-none">Burada kimse yok.</small>'}</div></div>
        ${sel ? fpPanel(g, sel, L) : ''}
        <div class="fp-acts">${acts.map(a => `<button type="button" class="btn ghost sm" data-fpact="${a}">${ACT[a]}</button>`).join('')}${L.id !== 'oda' ? '<button type="button" class="btn ghost sm" data-fpact="rest">⏭ Zaman geçsin</button>' : ''}</div>`;
    }
    view.innerHTML = `<div class="fp-site">${appBar('ws', 'Fiery<i> Passions</i>', `${FP.DAYS[g.dow]} · ${FP.SLOTS[g.slot]}`, '#/oyun/fp')}${hud}${body}
      ${U.say ? `<div class="fp-toast">${U.say}</div>` : ''}<div class="ps-foot"><small>📍 ${esc(L.name)}</small><a class="btn ghost sm" href="#/oyun/fp">☰ Menü</a></div></div>`;
    U.say = '';
    fpMusic(mus);
    // ⌨️ yeni metinler yavaşça yazılır; sahnede yazılanlar sayılır
    const box = view.querySelector('.fp-tb, .fp-box');
    if (box) fpType(box, () => { if (U.scene) U.scene.typed = U.scene.lines.length; });
    const re = () => { save(); renderFP(); };
    view.querySelectorAll('button').forEach(b => b.addEventListener('click', () => fpSfx('click')));
    $('#fpSndB').onclick = () => { fpSoundOn(!fpSoundOn()); renderFP(); };
    $('#fpMapB').onclick = () => { U.map = !U.map; U.scene = null; renderFP(); };
    $('#fpCastB').onclick = () => fpCastSheet(g);
    $('#fpBag').onclick = () => sheet(`<div class="sheet-grip"></div><h3>🎒 Çanta · 💰 ${g.money}₺</h3><div class="fp-bag">${FP.ITEMS.filter(i => g.inv[i.id]).map(i => `<span>${i.icon} ${esc(i.name)} ×${g.inv[i.id]}</span>`).join('') || '<div class="empty">Çantan boş. Pazardan hediye alabilirsin.</div>'}</div>`, 'light');
    view.querySelectorAll('[data-fpgo]').forEach(b => b.onclick = () => { const l = fpLoc(b.dataset.fpgo); if (!l.open(g.slot, g.dow)) { notify(l.why || 'Kapalı', '🔒'); return; } if (l.id !== g.loc) fpSfx('door'); g.loc = l.id; U.map = false; U.sel = null; if (l.id === 'banyo' && fpHere(g, 'banyo').length) setTimeout(() => fpSfx('shower'), 400); re(); });
    view.querySelectorAll('[data-fpsel]').forEach(b => b.onclick = () => { U.sel = U.sel === b.dataset.fpsel ? null : b.dataset.fpsel; const r = fpRel(g, b.dataset.fpsel), c = fpChar(b.dataset.fpsel); if (!r.met) { r.met = 1; fpAff(g, c.id, 2); U.line = c.intro; U.mood = fpMood(c, ['angry', 'neutral', 'smile']); } else { U.line = ''; U.mood = fpMood(c, ['neutral', 'smile']); } re(); });
    view.querySelectorAll('[data-fpact]').forEach(b => b.onclick = () => fpAct(g, b.dataset.fpact, re));
    view.querySelectorAll('[data-fpdo]').forEach(b => b.onclick = () => fpDo(g, sel, b.dataset.fpdo, re));
    view.querySelectorAll('[data-fpch]').forEach(b => b.onclick = () => { const S2 = U.scene, o = S2.choice[+b.dataset.fpch]; S2.typed = S2.lines.length; S2.pick = +b.dataset.fpch; S2.lines.push(['me', o[0]], ['sys', o[2]]); fpAff(g, S2.id, o[1]); fpRel(g, S2.id).sc++; re(); });
    view.querySelectorAll('[data-fpmv]').forEach(b => b.onclick = () => { const S2 = U.scene, n = S2.typed = S2.lines.length; S2.mv = b.dataset.fpmv; S2.step = 'fin'; S2.lines.push(...fpMove(fpChar(S2.id), S2.mv)); re(); fpScrollTo(n); });
    view.querySelectorAll('[data-fpfin]').forEach(b => b.onclick = () => { const S2 = U.scene, n = S2.typed = S2.lines.length; S2.step = ''; S2.lines.push(...fpFin(fpChar(S2.id), b.dataset.fpfin)); fpPassDone(g, fpChar(S2.id), S2); sfx('orgasm'); re(); fpScrollTo(n); });
    const ok = $('#fpSceneOk'); if (ok) ok.onclick = () => { if (U.scene && fpChar(U.scene.id).call) fpSfx('end_laptop'); const back = U.scene && U.scene.replay; U.scene = null; if (back) { location.hash = '#/oyun/fp'; return; } re(); };
    const tc = $('#fpToChat'); if (tc) tc.onclick = () => { const c = fpChar(U.scene.id); U.scene = null; fpChat(g, c); };
  }
  // karakter paneli: VN kutusu + konuş / hediye / flört / hikaye / tutku / fotoğraf
  function fpPanel(g, c, L) {
    const U = ui.fp, r = fpRel(g, c.id), st = fpStage(g, c.id), now = fpNow(g), talked = r.t === now, shower = L.id === 'banyo';
    const scOk = r.sc < 3 && r.aff >= FP_SCENE_AT[r.sc], pass = r.sc >= 3 && r.aff >= 90, nextP = c.passions[(r.ps || 0) % c.passions.length];
    // söylediği satır bir kez seçilir; yeni satır yavaşça yazılır (aynısı yeniden çizilince anında)
    if (!U.line) U.line = shower ? '🚿 İçeriden su sesi geliyor…' : talked ? '…' : pick(c.talk);
    const line = U.line, typed = U.typedLine === c.id + line;
    U.typedLine = c.id + line;
    return `<div class="fp-box fp-tb"><div class="fp-bh"><img src="${esc(fpIcon(c))}" alt=""><span><b class="fp-nm" style="--cc:${c.color}">${esc(c.name)}</b><small>${esc(c.title)} · ${FP.STAGES[st][1]} ${r.aff}/100</small></span><button type="button" class="fp-pic" data-fpdo="pic" title="İfadeyi değiştir">🎭</button></div>
      <p><span${typed ? '' : ' data-tw'}>${esc(line)}</span></p>
      <div class="fp-do fp-after">${shower ? '<button type="button" class="btn ghost sm" data-fpdo="knock">🚪 Kapıyı çal</button>' : `<button type="button" class="btn ghost sm" data-fpdo="talk"${talked ? ' disabled' : ''}>💬 Konuş</button>
        <button type="button" class="btn ghost sm" data-fpdo="gift"${talked || c.call ? ' disabled' : ''}>🎁 Hediye</button><button type="button" class="btn ghost sm" data-fpdo="flirt"${talked || st < 1 ? ' disabled' : ''}>😘 Flört${st < 1 ? ' 🔒' : ''}</button>`}
        ${scOk ? `<button type="button" class="btn primary sm" data-fpdo="scene">⭐ ${esc(c.scenes[r.sc].title)}</button>` : r.sc < 3 ? `<small class="fp-next">⭐ sıradaki sahne: ${FP_SCENE_AT[r.sc]} aff</small>` : ''}
        ${pass ? (r.pd === g.day ? '<small class="fp-next">🔥 sıradaki tutku: yarın</small>' : `<button type="button" class="btn primary sm fp-hot" data-fpdo="passion">🔥 ${esc(nextP.title)}</button>`) : r.sc >= 3 ? '<small class="fp-next">🔥 tutku: 90 aff</small>' : ''}</div></div>`;
  }
  function fpDo(g, c, what, re) {
    const U = ui.fp, r = fpRel(g, c.id), st = fpStage(g, c.id);
    U.line = '';
    // 🎭 elle ifade seçimi: sıradaki portre (normal → ifadeler)
    if (what === 'pic') { g.pic[c.id] = (g.pic[c.id] || 0) + 1; U.mood = null; return re(); }
    if (g.pic[c.id]) g.pic[c.id] = 0;
    if (what === 'talk') { r.t = fpNow(g); fpAff(g, c.id, 3 + Math.floor(Math.random() * 3)); U.line = pick(c.talk); U.mood = fpMood(c, ['smile']); }
    if (what === 'flirt') { r.t = fpNow(g); const ok = Math.random() < .45 + r.aff / 200; fpAff(g, c.id, ok ? 7 : -2); U.line = pick(c.flirt[ok ? 0 : 1]); U.say = ok ? '💕 Flört işe yaradı (+7)' : '😬 Olmadı (−2)'; U.mood = fpMood(c, ok ? ['flirty', 'shy', 'smile'] : ['angry', 'neutral', 'shy']); }
    if (what === 'knock') { fpSfx('knock'); r.t = fpNow(g); fpAff(g, c.id, st >= 2 ? 4 : -2); U.line = c.knock ? c.knock[st >= 2 ? 1 : 0] : 'Meşgulüm!'; U.mood = fpMood(c, st >= 2 ? ['flirty', 'shy'] : ['angry', 'shy']); }
    if (what === 'scene') { const s = c.scenes[r.sc]; U.scene = { id: c.id, kind: 'story', title: s.title, lines: s.lines.slice(), choice: s.choice, pick: null }; }
    if (what === 'passion') fpPassStart(g, c, (r.ps || 0) % c.passions.length);
    if (what === 'gift') {
      const have = FP.ITEMS.filter(i => g.inv[i.id]);
      if (!have.length) { U.say = '🎒 Çantan boş. Pazardan hediye al.'; return re(); }
      const sh = sheet(`<div class="sheet-grip"></div><h3>🎁 ${esc(c.name)} için hediye</h3><div class="fp-gifts">${have.map(i => `<button type="button" class="btn ghost" data-fpg="${i.id}">${i.icon} ${esc(i.name)} ×${g.inv[i.id]}</button>`).join('')}</div>`, 'light');
      sh.el.onclick = e => {
        const b = e.target.closest('[data-fpg]');
        if (!b) return;
        const id = b.dataset.fpg, k = c.gifts.love.includes(id) ? 'love' : c.gifts.like.includes(id) ? 'like' : c.gifts.hate.includes(id) ? 'hate' : 'meh';
        g.inv[id]--; if (!g.inv[id]) delete g.inv[id];
        r.t = fpNow(g);
        fpAff(g, c.id, { love: 12, like: 6, meh: 2, hate: -5 }[k]);
        U.line = { love: 'Bunu nereden bildin?! Çok sevdim 😍', like: 'Ne düşünceli… teşekkürler 💕', meh: 'Hm, teşekkürler.', hate: 'Bunu… sevmem açıkçası 😒' }[k];
        U.say = { love: '😍 Bayıldı (+12)', like: '💕 Sevdi (+6)', meh: '🙂 (+2)', hate: '😒 Sevmedi (−5)' }[k];
        U.mood = fpMood(c, { love: ['smile', 'flirty'], like: ['smile'], meh: ['neutral', 'shy'], hate: ['angry', 'neutral'] }[k]);
        sh.close(); re();
      };
      return;
    }
    re();
  }
  // 📍 mekan eylemleri (çoğu zaman geçirir)
  function fpAct(g, a, re) {
    const U = ui.fp, add = (id, n) => { g.inv[id] = (g.inv[id] || 0) + n; };
    if (a === 'sleep') { g.slot = 3; fpTick(g); U.say = `🌅 Günaydın! ${FP.DAYS[g.dow]}, gün ${g.day}`; }
    else if (a === 'rest') { fpTick(g); U.say = `⏳ ${FP.SLOTS[g.slot]}`; }
    else if (a === 'laptop') { fpSfx('call_laptop'); U.sel = 'maeve'; U.line = ''; const r = fpRel(g, 'maeve'); if (!r.met) { r.met = 1; U.line = fpChar('maeve').intro; } }
    else if (a === 'cook') { fpSfx('cooking'); add('yemek', 1); fpTick(g); U.say = '🍲 Ev yemeği hazır (çantanda)'; const who = fpHere(g, 'mutfak')[0]; if (who) fpAff(g, who.id, 3); }
    else if (a === 'work') { if (!fpHere(g, 'market').some(c => c.id === 'lily')) { U.say = 'Lily burada değil.'; return re(); } g.money += 80; fpAff(g, 'lily', 3); fpTick(g); U.say = '📦 Kolileri taşıdın: +80₺, Lily +3'; }
    else if (a === 'fish') { fpSfx('fun_run'); const n = Math.floor(Math.random() * 3); add('balik', n); fpTick(g); U.say = n ? `🎣 ${n} balık tuttun` : '🎣 Hiç tutmadı…'; if (!n) delete g.inv.balik; }
    else if (a === 'mushroom') { const n = 1 + Math.floor(Math.random() * 3); add('mantar', n); fpTick(g); U.say = `🍄 ${n} mantar topladın`; }
    else if (a === 'sell') {
      const m = (g.inv.mantar || 0) * 15 + (g.inv.balik || 0) * 25;
      if (!m) { U.say = 'Satacak mantar ya da balık yok.'; return re(); }
      g.money += m; delete g.inv.mantar; delete g.inv.balik; U.say = `💱 Sattın: +${m}₺`;
    } else if (a === 'shop') {
      const sh = sheet(`<div class="sheet-grip"></div><h3>🛒 Pazar · 💰 ${g.money}₺</h3><div class="fp-gifts">${FP.ITEMS.filter(i => i.price).map(i => `<button type="button" class="btn ghost" data-fpbuy="${i.id}"${g.money < i.price ? ' disabled' : ''}>${i.icon} ${esc(i.name)} · ${i.price}₺</button>`).join('')}</div>`, 'light');
      sh.el.onclick = e => { const b = e.target.closest('[data-fpbuy]'); if (!b) return; const it = FP.ITEMS.find(i => i.id === b.dataset.fpbuy); if (g.money < it.price) return; g.money -= it.price; add(it.id, 1); fpSfx('drop'); sh.close(); U.say = `🛍️ ${it.icon} ${it.name} alındı`; re(); };
      return;
    }
    // zaman geçince bulunduğun mekan kapandıysa odana dönersin
    if (!(fpLoc(g.loc) || fpLoc('oda')).open(g.slot, g.dow)) { g.loc = 'oda'; U.say += ' · 🏠 odana döndün'; }
    if (!fpHere(g, g.loc).some(c => c.id === U.sel) && U.sel !== 'maeve') U.sel = null;
    re();
  }
  /* 🎬 CarmenFlix (#/flix, #/flix/<id>, #/flix/<id>/<bölüm>): Netflix gibi; film ve diziler yazışma olarak sırayla oynar.
   * v1116: hazır yapımlar sadece js/data/flix.js'teki elle yazılmış filmler (x.lines); FX_TROPE üreteci stüdyonun 🎲 doldurması için kalır.
   * Başrol: ilanlardan / karakterlerinden bir kadın (fotoğraf) + bir erkek adı. Senaryo konuya göre (FX_TROPE) ve genel havuzlardan
   * tohumla kurulur: aynı bölüm hep aynı. İzleme durumu bu tarayıcıda: amor-stories:flix { last: {id, ep}, seen: {id: [ep]}, list: [id] } */
  const FX_MEN = ['Kerem', 'Mert', 'Emre', 'Can', 'Burak', 'Ozan', 'Deniz', 'Arda', 'Kaan', 'Tolga', 'Cem', 'Onur', 'Barış', 'Selim', 'Efe'];
  const FX_TITLES = (Stories.FLIX || []).slice(); // 🍿 elle yazılmış filmler: js/data/flix.js
  const FX_GENRE = { lezbiyen: '👩‍❤️‍👩 Lezbiyen', rol: '🎭 Rol dizileri', grup: '👥 Grup & izleyici', aldatma: '💔 Aldatma', is: '💼 İş yerinde', fantezi: '🎭 Fantezi & kostüm', romantik: '🌹 Romantik', komsu: '🏠 Komşular & ev', yabanci: '🌙 Yabancılar' };
  const FX_TROPE = {
    komsu: { open: [[['b', 'Merhaba, ben yan daireden {b}. Kargonuz yanlışlıkla bana gelmiş 📦'], ['a', 'Aa teşekkürler! İçinde ne olduğunu sormadın değil mi? 🙈'], ['b', 'Kutunun üstünde "gizli paket" yazıyordu… merak etmedim desem yalan olur 😏'], ['a', 'Gel bir kahve iç, belki gösteririm ☕']],
      [['a', 'Komşu, gece müziğin çok yüksekti 😤'], ['b', 'Özür dilerim… senin sesin de çok yüksekti ama ben şikâyet etmedim 😏'], ['a', 'Duydun mu?! 😳'], ['b', 'Duvarlar ince {a}. Her şeyi duyuyorum.']]],
      twist: [[['a', 'Kocam bu hafta şehir dışında…'], ['b', 'Biliyorum. Arabası 3 gündür yok.']], [['b', 'Balkonda çamaşır asarken seni izledim, kızdın mı?'], ['a', 'Kızsam perdeyi kapatırdım 😈']]] },
    patron: { open: [[['b', '{a}, mesai bitti ama raporu bitirmeden gitmiyorsun.'], ['a', 'Herkes gitti efendim…'], ['b', 'Biliyorum. O yüzden kapıyı kilitledim 🔒'], ['a', 'Rapor bahaneydi değil mi? 😏']],
      [['a', 'Toplantıda bana bakıp durdunuz, sunumum o kadar mı kötüydü?'], ['b', 'Sunumun mükemmeldi. Eteğin daha da mükemmeldi.'], ['a', 'Bunu İK\'ya bildirmeliyim 😏'], ['b', 'Bildir. Ama önce odama gel.']]],
      twist: [[['a', 'Masanızdaki fotoğraftaki kadın… eşiniz mi?'], ['b', 'Evet. Fotoğrafı ters çevir.']], [['b', 'Terfi listesinde adın var.'], ['a', 'Bunu hak etmek için ne yapmam gerek? 😇']]] },
    hoca: { open: [[['a', 'Hocam, notum için konuşmaya geldim 🙈'], ['b', 'Kapıyı kapat {a}. Notunu konuşalım.'], ['a', 'Ne yapmam gerekiyorsa yaparım…'], ['b', 'Ekstra ödev mi istiyorsun?']],
      [['b', 'Derste sürekli dudağını ısırıyordun.'], ['a', 'Siz de sürekli bana bakıyordunuz hocam.'], ['b', 'Ofis saatim 18:00\'de başlıyor.'], ['a', 'Ben 17:59\'da oradayım 😈']]],
      twist: [[['a', 'Diğer öğrenciler fark ederse?'], ['b', 'Kampüs boş. Sadece biz ve bekçi var.']], [['b', 'Final sınavı yarın.'], ['a', 'Bu gece çalışalım o zaman… sizinle 📚']]] },
    doktor: { open: [[['a', 'Doktor bey, göğsümde bir ağrı var…'], ['b', 'Bluzunuzu çıkarın lütfen, dinlemem lazım 🩺'], ['a', 'Sütyeni de mi? 🙈'], ['b', 'Tam muayene, {a} hanım.']],
      [['b', 'Gece vardiyasında yalnız mısın?'], ['a', 'Koridorda sadece ikimiz varız doktor.'], ['b', 'Boş muayene odası var.'], ['a', 'Ben de tam yorgunluk muayenesi olacaktım 😏']]],
      twist: [[['a', 'Kalp atışım çok mu hızlı?'], ['b', 'Benimki daha hızlı. Dinle.']], [['b', 'Ateşin var gibi.'], ['a', 'Siz dokununca çıkıyor 🔥']]] },
    aldatma: { open: [[['a', 'Kocam alt katta. Sessiz olmalıyız 🤫'], ['b', 'Sen mi sessiz olacaksın? Hiç sanmıyorum 😏'], ['a', 'Deneyeceğim… söz veremem.'], ['b', 'Kapıyı kilitledin mi?']],
      [['b', 'Nişanlın bu gece nerede?'], ['a', 'Bekârlığa veda partisinde. Ben de kendi vedamı yapıyorum 😈'], ['b', 'Sabah ona ne diyeceksin?'], ['a', '"Seni çok özledim" diyeceğim. Doğru olacak.']]],
      twist: [[['a', 'Telefon çalıyor… o arıyor 😱'], ['b', 'Aç. Ben durmayacağım.']], [['b', 'Yüzüğünü çıkarmadın.'], ['a', 'Çıkarmayacağım. Bilsin istiyorum ki ona rağmen buradayım.']]] },
    yabanci: { open: [[['b', 'Asansör durdu galiba…'], ['a', 'Harika. Tanımadığım biriyle mahsur kaldım 🙄'], ['b', '{b}. Artık tanıyorsun.'], ['a', '{a}. Ve sıcak… çok sıcak burası.']],
      [['a', 'Bu koltuk boş mu? Tren çok kalabalık.'], ['b', 'Senin için boş. Gece treni uzun sürer.'], ['a', 'Kompartımanda başka kimse yok mu?'], ['b', 'Sabaha kadar sadece biz 🚆']]],
      twist: [[['a', 'Normalde yabancılarla konuşmam.'], ['b', 'Konuşmayalım o zaman.']], [['b', 'Adını bile bilmiyorum aslında.'], ['a', 'Bilme. Gizemli kalsın 😏']]] },
    eski: { open: [[['b', 'Yıllar sonra… hâlâ aynı parfümü kullanıyorsun.'], ['a', 'Sen de hâlâ aynı bakıyorsun bana.'], ['b', 'Neden ayrıldık biz?'], ['a', 'Hatırlamıyorum. Bu gece hatırlatmak ister misin?']],
      [['a', 'Düğünüme gelmeyecek misin?'], ['b', 'Gelirsem gelinle kaçarım 😏'], ['a', 'Belki bunu istiyorumdur…'], ['b', 'Düğünden önceki gece. Eski evimizde.']]],
      twist: [[['a', 'Bu bir hata.'], ['b', 'En güzel hatamızdın her zaman.']], [['b', 'Hâlâ o dövmen var mı?'], ['a', 'Gel kendin bak.']]] },
    tatil: { open: [[['a', 'Elektrik kesildi, sen de mi karanlıktasın? 🕯️'], ['b', 'Şömineyi yaktım. Gel, sıcak.'], ['a', 'Sadece ısınmak için geliyorum…'], ['b', 'Tabii. Battaniye tek ama ❄️']],
      [['b', 'Havuz gece kapalıymış.'], ['a', 'Duvar alçak. Atlayalım mı? 🏊'], ['b', 'Mayon yok ki.'], ['a', 'Kimin mayoya ihtiyacı var? 😈']]],
      twist: [[['a', 'Tatil bitince ne olacak?'], ['b', 'Tatil bitmedi daha.']], [['b', 'Otelin animatörü sana bakıyordu.'], ['a', 'Ben sana bakıyordum.']]] },
    kostum: { open: [[['a', 'Partiye kedi kostümüyle geldim 🐱'], ['b', 'Ben de kediler için tasmayla geldim 😏'], ['a', 'Miyav… dikkat et, tırmalarım.'], ['b', 'Tırmala. İz kalsın.']],
      [['b', 'Hemşire kostümü mü? Cadılar bayramı değil ki.'], ['a', 'Kim dedi bayram için giydim diye? 🩺'], ['b', 'Hastaya bakar mısın?'], ['a', 'Önce ateşini ölçeyim…']]],
      twist: [[['a', 'Maskemi çıkarmayacağım.'], ['b', 'Sadece maskeni.']], [['b', 'Kuyruğun gerçek mi?'], ['a', 'Çekip görsene 😈']]] },
    masaj: { open: [[['b', 'Masaj randevum vardı. {b}.'], ['a', 'Hoş geldin. Havluyla yüzüstü uzan lütfen 💆‍♀️'], ['b', 'Sadece havlu mu?'], ['a', 'İstersen havlu da olmaz.']],
      [['a', 'Sırtın çok gergin.'], ['b', 'Sadece sırtım değil 😳'], ['a', 'Bunu da çözeriz. Özel paket var.'], ['b', 'Neler içeriyor?']]],
      twist: [[['a', 'Masaj yağı ısınıyor 🔥'], ['b', 'Ben de.']], [['b', 'Ellerin büyülü.'], ['a', 'Daha dudaklarımı görmedin.']]] },
    oda: { open: [[['a', 'Banyo kapısını kilitlemeyi unuttum, sen de girdin 😳'], ['b', 'Buhardan görmedim… pek.'], ['a', 'Pek mi?! 🙈'], ['b', 'Ev arkadaşı olarak itiraf etmeliyim: çok güzelsin.']],
      [['b', 'Gece mutfakta ne yapıyorsun?'], ['a', 'Uyuyamadım. Sen?'], ['b', 'Seni düşünüyordum, uyuyamadım.'], ['a', 'Tezgâh soğuk ama… 😏']]],
      twist: [[['a', 'Diğer ev arkadaşımız uyanmasın.'], ['b', 'O uyusun, sen uyanık kal yeter.']], [['b', 'Kural vardı: ev arkadaşları arasında asla.'], ['a', 'Kurallar yıkılmak için var.']]] },
    otel: { open: [[['b', 'Oda servisi istemiştiniz?'], ['a', 'Şampanya istemiştim… ama sen de olur 🍾'], ['b', 'Menüde yokum.'], ['a', 'Gizli menü?']],
      [['a', 'Resepsiyon, 507\'deyim, jakuzi çalışmıyor.'], ['b', 'Hemen geliyorum hanımefendi.'], ['a', 'Acele et… su soğuyor 🛁'], ['b', 'Tamir için yanımda alet getirdim 😏']]],
      twist: [[['a', 'Kocam yan odada uyuyor.'], ['b', 'Ses yalıtımı iyidir bizim otelde.']], [['b', 'Kartını unutmuşsun.'], ['a', 'Bilerek unuttum.']]] },
    fantezi: { open: [[['a', 'Kulübe hoş geldin. Kural basit: maskeyi çıkarmak yok 🎭'], ['b', 'Başka kural?'], ['a', 'Hayır demek de yok. Bu gece.'], ['b', 'Kabul.']],
      [['b', 'Bu gece hangi rolü oynuyoruz?'], ['a', 'Ben polis, sen şüpheli 🚓'], ['b', 'Suçum ne?'], ['a', 'Fazla yakışıklı olmak. Kelepçe zamanı.']]],
      twist: [[['a', 'Kırmızı oda hazır.'], ['b', 'Neden kırmızı?'], ['a', 'İzler görünmesin diye 😈']], [['b', 'Gözlerini bağlayacağım.'], ['a', 'Sonra ne olacak?'], ['b', 'Sürpriz.']]] },
    spor: { open: [[['b', 'Son set. Bacakları biraz aç.'], ['a', 'Hocam bu egzersiz programda yok 😳'], ['b', 'Özel program.'], ['a', 'Kaç tekrar?']],
      [['a', 'Soyunma odasında kimse yok mu?'], ['b', 'Salon 10 dakika önce kapandı.'], ['a', 'Duşa beraber mi giriyoruz? 🚿'], ['b', 'Su tasarrufu.']]],
      twist: [[['a', 'Çok terledim.'], ['b', 'Daha terleyeceksin.']], [['b', 'Esneme hareketi yap.'], ['a', 'Böyle mi? 😏']]] }
  };
  /* 👥 kalabalık konular: konuşanlar a (o) · b (erkek) · c (2. kadın) · m (2. erkek) · k (koca). inter: pozisyonlar arasına giren satırlar,
   * end: doruktan sonra (yoksa genel sonrası), raid: koca evi basar (FX_RAID) */
  Object.assign(FX_TROPE, {
    grupK: { open: [[['a', '{b}, sana bir sürprizim var 😏'], ['b', 'Ne sürprizi?'], ['a', 'Kapıyı aç…'], ['c', 'Merhaba {b} 😈 ben {c}, en yakın arkadaşıyım'], ['b', 'İkiniz birden mi?!'], ['a', 'İkimiz birden 💋']],
      [['c', '{a} bana senden çok bahsetti…'], ['a', 'Ona söz verdim: bu gece seni paylaşacağız 😈'], ['b', 'Rüya mı görüyorum?'], ['c', 'Uyan o zaman… 🔥']]],
      twist: [[['a', 'Önce biz öpüşelim, sen izle 😏'], ['sys', '{a} ile {c} yavaşça öpüştü; {b} nefesini tuttu.']], [['c', 'Sıra kimde?'], ['a', 'Önce sen… sonra ben 😈']]],
      inter: [[['c', 'Şimdi ben… 🥵']], [['sys', '{c} onun göğüslerini öperken {b} ikisine de dokundu.']], [['a', '{c}, bak nasıl inliyorum 😈']], [['c', 'Ahh {b}… {a} izliyor bizi 🔥']], [['sys', 'Üçü birden yatakta; eller, dudaklar birbirine karıştı.']], [['c', 'Sen onu becer, ben de onu öpeyim 😏'], ['a', 'Ahhh {c}…']]],
      end: [['c', 'Bunu her hafta yapmalıyız 😈'], ['a', 'Her hafta mı? Her gece!'], ['b', 'Ben ölürüm 😅']] },
    grupE: { open: [[['a', 'Bu gece iki kişiyi birden istiyorum…'], ['b', 'Ciddi misin?'], ['a', '{m} da geliyor 😈'], ['m', 'Kapıdayım 🚪']],
      [['m', '{b}, karına iyi bakmıyormuşsun 😏'], ['b', 'O yüzden buradasın zaten'], ['a', 'Kavga etmeyin… ikinize de yetecek kadar azgınım 🔥']]],
      twist: [[['sys', '{a} iki adamın arasına uzandı.'], ['a', 'Biri önden, biri arkadan… 😳']], [['m', 'İlk ben mi?'], ['b', 'Birlikte.']]],
      inter: [[['m', 'Sıra bende 😈']], [['sys', '{b} ve {m} sırayla, sonra birlikte.']], [['a', 'İkiniz birden… ahhh 🥵']], [['b', '{m}, yavaş… o daha yeni ısındı'], ['a', 'Hayır, durma! 🔥']], [['sys', 'Ağzında biri, içinde diğeri; kendini tamamen bıraktı.']], [['m', 'Ne kadar dar…'], ['b', 'Söylemiştim 😏']]],
      end: [['a', 'Bacaklarımı hissetmiyorum 😵'], ['m', 'Bir tur daha?'], ['b', 'Önce bir su içelim 😅']] },
    izle: { open: [[['k', 'Bu gece ben sadece izleyeceğim'], ['a', 'Emin misin aşkım? 😳'], ['k', 'Hiç bu kadar emin olmamıştım'], ['b', 'Merhaba… ben {b}']],
      [['a', 'Kocam koltukta oturacak, biz yatakta 😈'], ['b', 'Bu… garip değil mi?'], ['k', 'Garip olan durman olur 😏']]],
      twist: [[['k', 'Yaklaş ona {b}'], ['a', 'Bak bana aşkım… başkasının ellerindeyim 😈']], [['sys', '{k} koltuğa yaslandı; gözleri karısının üzerindeydi.'], ['a', 'İzle beni {k}…']]],
      inter: [[['k', 'Daha yavaş… görmek istiyorum']], [['a', 'Aşkım bakıyor musun? 🥵'], ['k', 'Gözümü kırpmıyorum']], [['k', 'Onu bu kadar mutlu görmemiştim…']], [['sys', '{k} koltuktan kalkıp yatağın kenarına geldi.']], [['a', '{k}, dokun bana da… ikiniz 😈']], [['b', 'Karın harika {k}'], ['k', 'Biliyorum. Devam et.']]],
      end: [['k', 'Bu gece… hayatımızın gecesiydi'], ['a', 'Bir daha? 😏'], ['k', 'Haftaya, aynı saatte']] },
    basma: { open: FX_TROPE.aldatma.open, twist: FX_TROPE.aldatma.twist, raid: 1 }
  });
  // 🔑 koca evi basar (basma konusunda hep, aldatmada bazen)
  const FX_RAID = [[['sys', '🔑 Kapının kilidi döndü.'], ['a', 'Kocam! Erken geldi 😱'], ['k', '{a}?! Bu adam kim?!'], ['b', 'Ben… tesisatçıyım?'], ['k', 'Çıplak tesisatçı mı?!'], ['sys', '{b} pencereden balkona fırladı.']],
    [['sys', '🚪 Kapı hızla açıldı.'], ['k', 'Biliyordum! Biliyordum!'], ['a', '{k}, dinle beni…'], ['b', 'Ben gidiyorum…'], ['k', 'Hiçbir yere gitmiyorsun!'], ['sys', 'Oda bir anda buz kesti.']],
    [['sys', 'Merdivenlerde ayak sesleri…'], ['a', 'Saklan! Dolaba! 🙈'], ['sys', '{b} dolaba girdi; kapı açıldı.'], ['k', 'Neden nefes nefesesin?'], ['a', 'Spor… yaptım 😅'], ['sys', 'Dolaptan bir hapşırık sesi geldi.']],
    [['k', 'Demek böyle…'], ['a', 'Aşkım ilk kez… yani, ilk kez değil! Yani…'], ['k', 'Otur. İkiniz de.'], ['sys', 'Ve beklenmedik bir şey oldu: {k} gömleğinin düğmelerini açtı. 😳'], ['k', 'Madem öyle… ben de katılıyorum.']],
    [['sys', '📱 {k}: "Sürpriz! Kapıdayım, çiçek aldım 💐"'], ['a', 'HAYIR HAYIR HAYIR 😱'], ['sys', '{b} çarşafa sarınıp arka kapıya koştu; {k} çiçekle içeri girdi.'], ['k', 'Neden çarşaflar yerde?'], ['a', '…yıkayacaktım 😅']]];
  const FX_HUS = ['Murat', 'Serkan', 'Volkan', 'Hakan', 'Levent', 'Cenk', 'Tarık', 'Erkan'];
  const FX_FLIRT = [[['b', 'Bugün çok güzel görünüyorsun, biliyor musun?'], ['a', 'Biliyorum 😏 senin için giyindim']], [['a', 'Neden bana öyle bakıyorsun?'], ['b', 'Gözlerimi senden alamıyorum']],
    [['b', 'Dudakların çok davetkâr'], ['a', 'Davet edildin o zaman 💋']], [['a', 'Kalbim çok hızlı atıyor…'], ['b', 'Dokunayım mı?']], [['b', 'Sana dokunmak istiyorum'], ['a', 'Neden bekliyorsun?']],
    [['a', 'Bu yaptığımız çok yanlış'], ['b', 'O zaman neden bu kadar güzel hissettiriyor?']], [['b', 'Kokun aklımı başımdan alıyor'], ['a', 'Daha yakından kokla 😏']], [['a', 'Ellerin titriyor'], ['b', 'Senin yüzünden']],
    [['b', 'Bu elbiseyi kim için giydin?'], ['a', 'Çıkaracak kişi için 😈']], [['a', 'Bana yaklaşma… yoksa kendimi tutamam'], ['b', 'Tutma']], [['b', 'Sesini duymak istiyorum'], ['a', 'Duyacaksın… söz 🔥']], [['a', 'Hiç böyle hissetmemiştim'], ['b', 'Daha başlamadık bile']]];
  // 🎭 rol dizilerinin açılış / dönüm sahneleri (a: o, b: erkek)
  Object.assign(FX_TROPE, {
    rp_melek: { open: [[['sys', 'Gökten bir ışık çatıya düştü.'], ['b', 'Sen… iyi misin? Kanatların kanıyor'], ['a', 'Ölümlü… bana dokunma, yasak 😇'], ['b', 'Yarana bakmam lazım, kıpırdama']],
      [['a', 'Burası neresi? Neden bu kadar sıcak?'], ['b', 'Benim evim. Sen de… bir melek misin?'], ['a', 'Eskiden. Şimdi düştüm 🪽'], ['b', 'O zaman artık bizdensin']]],
      twist: [[['a', 'Kalbim neden böyle atıyor? Yukarıda kalp atmazdı'], ['b', 'Buna arzu derler']], [['a', 'Bana günahı öğret {b}'], ['b', 'Emin misin? Geri dönemezsin']]] },
    rp_kaptan: { open: [[['a', 'Yeni tayfa sen misin? Adın?'], ['b', '{b}, kaptanım'], ['a', 'Gemimde kurallar basit: emrime uy ⚓'], ['b', 'Her emrine mi?']],
      [['sys', 'Fırtına başladı; güverte sular altında.'], ['a', 'Kamaraya! Hemen!'], ['b', 'Sizinle mi kaptanım?'], ['a', 'Benimle. Kapıyı kilitle']]],
      twist: [[['a', 'Rom iç, ısın'], ['b', 'Isınmamın başka yolu da var kaptanım 😏']], [['a', 'Bu bir emir tayfa: soyun'], ['b', 'Emredersiniz']]] },
    rp_kral: { open: [[['a', 'Diz çök hizmetkâr 👑'], ['b', 'Emredin majesteleri'], ['a', 'Ayakkabılarımı çıkar. Yavaşça'], ['b', 'Her isteğiniz…']],
      [['a', 'Bütün saray uyuyor. Sen neden uyanıksın?'], ['b', 'Sizi beklemek benim görevim majesteleri'], ['a', 'Bu gece görevin değişiyor 😏'], ['b', 'Ne isterseniz']]],
      twist: [[['a', 'Bana bakmak yasak'], ['b', 'O halde gözlerimi kapatırım… ama ellerimi değil']], [['a', 'Tacımı çıkar. Bu gece kraliçe değilim'], ['b', 'Benim için hep kraliçesiniz']]] },
    rp_robot: { open: [[['a', 'Komutan. Görev tamamlandı 🤖'], ['b', 'İyi iş. Yaralandın mı?'], ['a', 'Hasar yok. Ama… sistemim tuhaf ısınıyor'], ['b', 'Göster bakayım']],
      [['sys', 'Sığınağın neon ışığı titredi.'], ['a', 'Komutan, duygu protokolüm hata veriyor'], ['b', 'Ne tür bir hata?'], ['a', 'Size bakınca… kapanmıyor']]],
      twist: [[['b', 'Göz bandını çıkar'], ['a', 'Emir mi bu komutan? 💙']], [['a', 'Yeni bir emir verin. Lütfen'], ['b', 'Öp beni']]] },
    rp_elf: { open: [[['a', 'Ölümlü bir şövalye… tapınağımda ne arıyorsun? 🧝‍♀️'], ['b', 'Sizi korumaya yemin ettim prensesim'], ['a', 'Bin yıldır kimse bana bu kadar yaklaşmadı'], ['b', 'Uzaklaşmamı ister misiniz?']],
      [['sys', 'Ay ormanın üstünde doğdu.'], ['a', 'Ay doğunca elfler yemin bozar, biliyor muydun?'], ['b', 'Hangi yemini?'], ['a', 'Ölümlülere dokunmama yeminini 😏']]],
      twist: [[['a', 'Zırhını çıkar şövalyem'], ['b', 'Sizi korurken çıkarmamalıyım']], [['a', 'Kulağımın ucunu öp… elfler orada hisseder'], ['b', 'Sonra?']]] },
    rp_hostes: { open: [[['sys', '🔔 Çağrı düğmesi yandı.'], ['a', 'Bir isteğiniz var mı efendim? ✈️'], ['b', 'Uyuyamıyorum'], ['a', 'Battaniye getireyim… ya da başka bir şey 😏']],
      [['a', 'Birinci sınıfta tek yolcu sizsiniz efendim'], ['b', 'Şanslı mıyım?'], ['a', 'Çok. Işıklar birazdan sönecek'], ['b', 'Sonra?']]],
      twist: [[['a', 'Lavabo arkada efendim… bir dakika sonra ben de gelirim'], ['b', 'Bekleyeceğim']], [['sys', '🔔 Türbülans. Kemerlerinizi bağlayın.'], ['a', 'Tutunun efendim… bana']]] },
    rp_rahibe: { open: [[['sys', 'Gece yarısı manastırın kapısı çalındı.'], ['a', 'Bu saatte kim? 🕯️'], ['b', 'Günah çıkarmam lazım rahibe'], ['a', 'İçeri gel… sessizce']],
      [['a', 'Günahını söyle evladım'], ['b', 'Sizi düşünüyorum rahibe. Her gece'], ['a', 'Bu… büyük bir günah 😳'], ['b', 'Kefareti nedir?']]],
      twist: [[['a', 'Başrahibe uyuyor mu emin misin?'], ['b', 'Mum söndü, kimse görmez']], [['a', 'Beni de günaha sokma'], ['b', 'Sen zaten içindesin']]] },
    rp_taksi: { open: [[['a', 'Atla! Nereye? 🚕'], ['b', 'Bilmiyorum. Sadece sür'], ['a', 'Gecenin bu saatinde amaçsız yolcu… ilginç'], ['b', 'Sen de gecenin bu saatinde kadın şoför']],
      [['a', 'Taksimetre çalışıyor, haberin olsun'], ['b', 'Bırak çalışsın'], ['a', 'Sahil yolundan gidelim mi? Kimse olmaz 😏'], ['b', 'Sen nereden istersen']]],
      twist: [[['sys', 'Taksi ıssız bir sahil yolunda durdu.'], ['a', 'Benzin bitti… ya da bitti diyelim']], [['a', 'Ön koltuğa geç'], ['b', 'Kurallara aykırı değil mi?']]] }
  });
  const FX_ESC = [[['sys', 'Kapı kapandı. Işıklar loş.'], ['a', 'Gel buraya…']], [['sys', 'Dudakları buluştu; önce yavaş, sonra açlıkla.'], ['b', 'Ne kadar zamandır bunu bekliyordum']],
    [['sys', 'Gömleğin düğmeleri teker teker açıldı.'], ['a', 'Acele etme… ya da et 😏']], [['sys', 'Elbise yere düştü.'], ['b', 'Vay…'], ['a', 'Beğendin mi?']],
    [['sys', 'Duvara yaslandılar, nefesleri birbirine karıştı.'], ['a', 'Daha sıkı tut beni']], [['sys', 'Yatağa düştüler.'], ['b', 'Seni istiyorum {a}'], ['a', 'Al o zaman']],
    [['sys', 'Parmakları tenini keşfetti.'], ['a', 'Ahh… orası…']], [['sys', 'Sütyeni kayıp gitti.'], ['b', 'Mükemmelsin']]];
  const FX_EVS = ['Kissing', 'Show Tits', 'Blowjob', 'Cunnilingus', '69', 'Missionary', 'Cowgirl', 'Doggy', 'Spooning', 'Standing', 'Ondesk', 'Full Nelson', 'Lap Sex', 'Standing doggy'];
  const FX_SEX = [[['a', 'Ahh… evet, böyle 🥵']], [['b', 'Çok güzelsin böyle']], [['a', 'Durma… sakın durma']], [['b', '{a}… beni deli ediyorsun']], [['a', 'Daha sert… lütfen']], [['a', 'Hissediyor musun? Tamamen seninim']],
    [['b', 'Sesini bastırma… kimse duymaz. Belki duyar 😏']], [['a', 'Ahhh {b}!']], [['b', 'Bana bak… gözlerini kapatma']], [['a', 'Bacaklarım titriyor…']], [['b', 'Biraz daha… dayan']], [['a', 'Ölüyorum… ahhh']]];
  // 💗 onun orgazmı (ortadaki pozisyondan sonra) ve 💦 boşalma: son pozisyona göre nereye; ardından miktar kartı
  const FX_ORG = [[['a', 'Geliyorum… ahhhh 💗'], ['sys', 'Bacakları titredi; orgazmı dalga dalga geldi.']], [['a', 'Durma… durma… ahhhh! 💦'], ['b', 'Hissediyorum… beni sıkıyorsun']],
    [['sys', 'Islaklığı çarşafa yayıldı, nefesi kesildi.'], ['a', 'Ne yaptın bana…']]];
  const FX_FIN = {
    inside: { ev: 'Vaginal Creampie', rows: [[['b', 'Geliyorum {a}… içine mi?'], ['a', 'İçime… hepsini istiyorum 🥵'], ['sys', 'Derinlere boşaldı; ikisi de titreyerek durdu.']],
      [['a', 'Çıkarma! İçimde bitir…'], ['b', 'Ahhh… 💦'], ['sys', 'Sıcaklığı içine yayıldı.']]] },
    pull: { ev: 'Leg Cumshot', rows: [[['a', 'Dışarı! Dışarı boşal…'], ['b', 'Ahhh… 💦'], ['sys', 'Son anda çıktı; bacaklarına boşaldı.']]] },
    tits: { ev: 'Tit Cumshot', rows: [[['a', 'Göğüslerime… hadi 😈'], ['b', 'Ahhh {a}…'], ['sys', 'Göğüslerine boşaldı; o gülümseyerek parmağını gezdirdi.']]] },
    face: { ev: 'Face Cumming', rows: [[['a', 'Yüzüme… istiyorum 😈'], ['b', 'Ahhh {a}!'], ['sys', 'Yüzüne boşaldı; o dudaklarını yaladı.']]] },
    oral: { ev: 'Oral Creampie', rows: [[['b', 'Geliyorum…'], ['a', 'Ağzıma… 😋'], ['sys', 'Ağzına boşaldı; son damlasına kadar yuttu.']]] },
    ass: { ev: 'Ass Cumshot', rows: [[['b', 'Kalçana…'], ['a', 'Evet! 🍑'], ['sys', 'Kalçasına boşaldı; sıcaklığı sırtına kadar aktı.']]] }
  };
  const FX_AMT = ['Normal Cumming', 'Thick White Cumming', 'Thick White Cumming', 'High Sperm Cumming', 'Watery Cumming', 'Low-volume Cumming'];
  const FX_CUM = new Set(['Orgazm', ...Object.values(FX_FIN).map(f => f.ev), ...FX_AMT]);
  const FX_AFTER = [[['a', 'Bu… inanılmazdı'], ['b', 'Bir daha?']], [['a', 'Kimse bilmemeli'], ['b', 'Bizim sırrımız 🤫']], [['b', 'Kalmak ister misin?'], ['a', 'Sabaha kadar 😌']],
    [['sys', 'Sessizlik. Sadece saatin tik takları.'], ['a', 'Şimdi ne olacak?']], [['a', 'Biraz daha sarıl bana'], ['b', 'Bırakmam']]];
  const FX_CLIFF = [[['sys', '📱 Telefon çaldı. Ekranda "Kocam" yazıyordu.']], [['sys', '🚪 Kapı çalındı. Üç kere. Hızlı.']], [['sys', 'Pencerenin önünde bir gölge belirdi…']], [['a', 'Bir şey söylemem lazım… hamileyim.']],
    [['sys', '📱 Bilinmeyen numaradan bir mesaj: "Her şeyi biliyorum."']], [['b', 'Sana söylemediğim bir şey var… evliyim.']]];
  const FX_CONT = [[['sys', 'Önceki bölümde: o gece hiçbir şey eskisi gibi olmadı.'], ['a', 'Dünü düşünmeden duramıyorum…'], ['b', 'Ben de. Bir daha olmamalı… değil mi?'], ['a', 'Olmamalı. Ama olacak 😏']],
    [['sys', 'Önceki bölümde: sır büyüyordu.'], ['b', 'Kimseye söylemedin değil mi?'], ['a', 'Söylesem kim inanır ki?']], [['sys', 'Önceki bölümde: neredeyse yakalanıyorlardı.'], ['a', 'Az kalsın 😱'], ['b', 'Az kalsın. Bu daha heyecanlı yapıyor']],
    [['sys', 'Bir hafta sonra.'], ['a', 'Bugün seni görmeden duramadım'], ['b', 'Ben de bütün gün telefonuma baktım']]];
  const FX_EPN = ['İlk Bakış', 'Sınır', 'Gece Yarısı', 'Kilitli Kapı', 'Yakalanma', 'İtiraf', 'Sır', 'Fırtına', 'Bedel'];
  const fxState = v => { try { if (v) localStorage.setItem('amor-stories:flix', JSON.stringify(v)); const s = JSON.parse(localStorage.getItem('amor-stories:flix') || '{}') || {}; return { last: s.last || null, seen: s.seen || {}, list: s.list || [] }; } catch (e) { return { last: null, seen: {}, list: [] }; } };
  // 🎨 Monia → 🍿 Flix stüdyosunda yazdıkların (MO().flix; own: true, eps = [{ name, lines: [[kim, metin]] }]) hazır yapımlarla birlikte
  const fxOwn = () => (MO().flix || []).map(x => ({ ...x, own: true, g: x.g && x.g.length ? x.g : ['romantik'] }));
  const fxAll = () => [...fxOwn(), ...FX_TITLES];
  const fxEps = x => x.own ? Math.max(1, (x.eps || []).length) : x.k === 'film' ? 1 : x.eps;
  const fxEpName = (x, i) => x.own ? ((x.eps[i - 1] || {}).name || (x.k === 'film' ? x.t : `Bölüm ${i}`)) : x.k === 'film' ? x.t : i === fxEps(x) ? 'Final' : i === 1 ? FX_EPN[0] : FX_EPN[1 + (i - 2 + +sysHash(x.id) % 3) % (FX_EPN.length - 1)];
  const fxLen = (x, i) => x.len || (x.k === 'film' ? `1 sa ${20 + +sysHash('fl' + x.id) % 40} dk` : `${22 + +sysHash(`fl${x.id}${i}`) % 18} dk`);
  const fxTx = (x, t) => String(t || '').replace(/\{([abcmk])\}/g, (_, k) => fxCast(x)[k]);
  function fxCast(x) {
    const all = cmAll(), cast = x.cast || {}, her = (cast.her && cmFind(cast.her)) || (all.length ? all[+sysHash('fxc' + x.id) % all.length] : null);
    // 👥 ikinci kadın (fotoğraflı), ikinci erkek ve koca: kalabalık konularda
    const rest = all.filter(o => o !== her), her2 = (cast.c && cmFind(cast.c)) || (rest.length ? rest[+sysHash('fxc2' + x.id) % rest.length] : null);
    const b = cast.b || FX_MEN[+sysHash('fxm' + x.id) % FX_MEN.length], men2 = FX_MEN.filter(n => n !== b);
    return { her, her2, a: her ? her.name.split(' ')[0] : 'Elif', b, c: her2 ? her2.name.split(' ')[0] : 'Selin',
      m: cast.m || men2[+sysHash('fxm2' + x.id) % men2.length], k: cast.k || FX_HUS[+sysHash('fxk' + x.id) % FX_HUS.length] };
  }
  // tohumlu rastgele: aynı film / bölüm hep aynı senaryo
  const fxRnd = s => { let h = +sysHash(s) || 1; return () => { h = (h + 0x6D2B79F5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  // raw: {a} / {b} yer tutucuları kalır (stüdyoda otomatik doldururken)
  function fxScript(x, ep, raw) {
    const c = fxCast(x), fill = t => raw ? t : t.replace(/\{([abcmk])\}/g, (_, k) => c[k]);
    if (x.own) return ((x.eps[ep - 1] || {}).lines || []).filter(l => l[1]).map(([w, t]) => [w, fill(t)]);
    if (x.lines) return x.lines.map(([w, t]) => [w, fill(t)]);
    const r = fxRnd(x.id + ':' + ep), pk = a => a[Math.floor(r() * a.length)], sh = a => a.map(v => [r(), v]).sort((p, q) => p[0] - q[0]).map(v => v[1]);
    const T = FX_TROPE[x.tr] || FX_TROPE.aldatma, film = x.k === 'film', out = [];
    const add = rows => rows.forEach(([w, t]) => out.push([w, fill(t)]));
    add([['sys', `📍 ${x.p || 'Bir yerde'} · 🕰️ ${pk(['19:05', '21:40', '22:00', '23:15', '00:30', '02:10'])}`]]);
    add(ep === 1 ? pk(T.open) : pk(FX_CONT));
    if (ep > 1 && r() < .6) add(pk(T.open).slice(2));
    sh(FX_FLIRT).slice(0, film ? 3 : 2).forEach(add);
    add(pk(T.twist));
    sh(FX_ESC).slice(0, 2).forEach(add);
    const evs = sh(FX_EVS.filter(t => t !== 'Kissing')).slice(0, film ? 5 : 3), sex = sh(FX_SEX);
    const inter = T.inter ? sh(T.inter) : [];
    ['Kissing', ...evs].forEach((t, i) => {
      out.push(['ev', t]); add(sex[i % sex.length]);
      if (i && inter.length) add(inter[(i - 1) % inter.length]);
      if (i === 2) { out.push(['ev', 'Orgazm']); add(pk(FX_ORG)); }
    });
    const last = evs[evs.length - 1], kind = ['Blowjob', '69'].includes(last) ? pk(['oral', 'face'])
      : /doggy/i.test(last) ? pk(['inside', 'ass', 'pull']) : pk(['inside', 'inside', 'pull', 'tits', 'face']);
    const fin = FX_FIN[kind], rows = pk(fin.rows);
    add([['sys', pk(['Sonuna geldiler.', 'Nefesleri hızlandı; artık dayanamıyordu.', 'Son hamleler…'])]]);
    add(rows.slice(0, 2));
    out.push(['ev', fin.ev]); out.push(['ev', pk(FX_AMT)]);
    add(rows.slice(2));
    // 🔑 basma konusunda hep, aldatmada %35: doruktan sonra koca evi basar
    const raid = T.raid || (x.tr === 'aldatma' && r() < .35);
    if (raid) add(pk(FX_RAID)); else add(T.end || pk(FX_AFTER));
    if (ep < fxEps(x)) add(raid ? [['sys', pk(['Devam edecek… 😱', '{k} telefonu eline aldı…', 'Kapı arkalarından çarparak kapandı.'])]] : pk(FX_CLIFF)); else out.push(['sys', '✨ Son']);
    return out;
  }
  const fxPoster = (x, cls = '') => { const c = fxCast(x), st = fxState(), seen = (st.seen[x.id] || []).length; return `<a class="fx-po ${cls}" href="#/flix/${x.id}" style="--mtbg:${esc(c.her ? grad(c.her) : 'linear-gradient(135deg,#e50914,#300)')}">
      ${c.her && c.her.photo ? `<img src="${esc(c.her.photo)}" alt="" loading="lazy" onerror="this.remove()">` : ''}<span class="fx-pt">${esc(x.t)}</span>
      ${x.k === 'dizi' ? '<em class="fx-tag">DİZİ</em>' : ''}${seen && seen < fxEps(x) ? `<i class="fx-pb" style="--w:${seen / fxEps(x) * 100}%"></i>` : ''}</a>`; };
  const fxRow = (title, list, cls) => list.length ? `<section class="fx-row"><h3>${title}</h3><div class="fx-scroll">${list.map((x, i) => cls === 'top' ? `<span class="fx-top"><b>${i + 1}</b>${fxPoster(x)}</span>` : fxPoster(x)).join('')}</div></section>` : '';
  const fxBar = back => `<div class="fx-bar"><a class="cm-back" href="${back}" aria-label="Geri">${ICON.arrowLeft}</a><a class="fx-logo" href="#/flix">CARMENFLIX</a><span></span>${ctxHelp('cm-back')}</div>`;
  // 🏠 ana sayfa: CarmenFlix film reklamları (her film bir afiş kartı)
  const FX_HOME_CSS = `<style>
    .fx-home { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(230px, 1fr); gap: 10px; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; padding-bottom: 4px; margin-bottom: 18px; }
    .fx-ad { position: relative; display: flex; flex-direction: column; justify-content: flex-end; min-height: 250px; padding: 14px; border-radius: 16px; overflow: hidden; color: #fff; text-decoration: none; scroll-snap-align: start; background: var(--mtbg, #300); box-shadow: 0 6px 18px rgba(0,0,0,.35); }
    .fx-ad > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
    .fx-ad::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,.15), rgba(0,0,0,.25) 35%, rgba(10,0,0,.92)); }
    .fx-ad > * { position: relative; z-index: 1; } .fx-ad > img { z-index: 0; }
    .fx-ad .fx-adtop { position: absolute; top: 10px; left: 12px; right: 12px; display: flex; justify-content: space-between; align-items: center; font: 900 11px system-ui; letter-spacing: .14em; color: #e50914; text-shadow: 0 1px 3px #000; }
    .fx-ad .fx-adtop em { font-style: normal; letter-spacing: .04em; color: #fff; background: rgba(0,0,0,.55); padding: 2px 8px; border-radius: 99px; font-weight: 700; }
    .fx-ad small { font: 700 11px system-ui; opacity: .85; } .fx-ad b { font: 900 24px/1.05 system-ui; margin: 3px 0 4px; text-transform: uppercase; letter-spacing: .02em; }
    .fx-ad p { margin: 0 0 10px; font-size: 13px; line-height: 1.35; opacity: .92; }
    .fx-ad .fx-adgo { align-self: flex-start; background: #fff; color: #111; font: 800 13px system-ui; padding: 6px 14px; border-radius: 6px; }
  </style>`;
  function fxHomeCard() {
    if (!FX_TITLES.length) return '';
    const st = fxState();
    return `${FX_HOME_CSS}<div class="hl-sec"><h3>🍿 Carmen<i>Flix</i> · şimdi yayında <em class="hl-news-nw">Reklam</em></h3><a href="#/flix">Tümü ›</a></div>
      <div class="fx-home">${FX_TITLES.map(x => { const c = fxCast(x), seen = (st.seen[x.id] || []).length; return `<a class="fx-ad" href="#/flix/${x.id}" style="--mtbg:${esc(c.her ? grad(c.her) : 'linear-gradient(135deg,#e50914,#300)')}">
        ${c.her && c.her.photo ? `<img src="${esc(c.her.photo)}" alt="" loading="lazy" onerror="this.remove()">` : ''}<span class="fx-adtop">CARMENFLIX<em>${seen ? '✓ izlendi' : '🆕 Yeni film'}</em></span>
        <small>${[...x.g.map(g => FX_GENRE[g]), fxLen(x, 1)].map(s => `<span>${esc(s)}</span>`).join(' · ')}</small><b>${esc(x.t)}</b><p>${esc(x.tag)}</p><span class="fx-adgo">▶ ${seen ? 'Tekrar izle' : 'Şimdi izle'}</span></a>`; }).join('')}</div>`;
  }
  function renderFlix(id, ep) {
    clearTimeout(ui.fxT);
    const ALL = fxAll(), x = id && ALL.find(t => t.id === id);
    if (x && ep != null) return renderFlixPlay(x, Math.max(1, Math.min(fxEps(x), +ep || 1)));
    if (x) return renderFlixTitle(x);
    const st = fxState(), day = Math.floor(Date.now() / 864e5), hero = FX_TITLES[day % FX_TITLES.length], hc = fxCast(hero);
    const cont = [st.last && ALL.find(t => t.id === st.last.id), ...ALL.filter(t => (st.seen[t.id] || []).length && (st.seen[t.id] || []).length < fxEps(t))].filter((t, i, a) => t && a.indexOf(t) === i);
    const top = [...ALL].sort((a, b) => +sysHash('top' + day + a.id) - +sysHash('top' + day + b.id)).slice(0, 10);
    view.innerHTML = `<div class="fx-site">${fxBar('#/booble')}
      <div class="fx-hero" style="--mtbg:${esc(hc.her ? grad(hc.her) : '#300')}">${hc.her && hc.her.photo ? `<img src="${esc(hc.her.photo)}" alt="" onerror="this.remove()">` : ''}
        <div class="fx-ht"><small>${hero.k === 'dizi' ? '🎞️ DİZİ' : '🎬 FİLM'} · ${hero.g.map(g => FX_GENRE[g]).join(' · ')}</small><h1>${esc(hero.t)}</h1><p>${esc(hero.tag)}</p>
          <div class="fx-acts"><a class="fx-play" href="#/flix/${hero.id}/${st.last && st.last.id === hero.id ? st.last.ep : 1}">▶ Oynat</a><a class="fx-info" href="#/flix/${hero.id}">ℹ️ Daha fazla bilgi</a></div></div></div>
      ${fxRow('▶️ İzlemeye devam et', cont)}
      ${fxRow('🎨 Senin yapımların <a class="fx-studio" href="#/monia/flix">✏️ Stüdyo</a>', fxOwn())}
      ${fxRow('➕ Listem', st.list.map(i => ALL.find(t => t.id === i)).filter(Boolean))}
      ${fxRow('🔥 Bugün Top 10', top, 'top')}
      ${fxRow('🎞️ Diziler', ALL.filter(t => t.k === 'dizi'))}
      ${fxRow('🎬 Filmler', ALL.filter(t => t.k === 'film'))}
      ${Object.entries(FX_GENRE).map(([g, l]) => fxRow(l, ALL.filter(t => t.g.includes(g)))).join('')}
      <footer class="cm-foot">© CarmenFlix · Bütün yapımlar kurgusaldır, 18+</footer></div>`;
  }
  function renderFlixTitle(x) {
    const c = fxCast(x), st = fxState(), seen = st.seen[x.id] || [], n = fxEps(x), next = st.last && st.last.id === x.id ? st.last.ep : (seen.length && seen.length < n ? Math.max(...seen) + 1 : 1), inList = st.list.includes(x.id);
    view.innerHTML = `<div class="fx-site">${fxBar('#/flix')}
      <div class="fx-hero fx-det" style="--mtbg:${esc(c.her ? grad(c.her) : '#300')}">${c.her && c.her.photo ? `<img src="${esc(c.her.photo)}" alt="" onerror="this.remove()">` : ''}
        <div class="fx-ht"><h1>${esc(x.t)}</h1><div class="fx-meta"><b>%${90 + +sysHash('m' + x.id) % 10} eşleşme</b><span>2026</span><em>18+</em><span>${x.k === 'film' ? fxLen(x, 1) : `${n} bölüm`}</span><em>HD</em></div></div></div>
      <div class="fx-body">
        <div class="fx-acts"><a class="fx-play" href="#/flix/${x.id}/${next}">▶ ${seen.length ? 'Devam et' : 'Oynat'}${x.k === 'dizi' ? ` · B${next}` : ''}</a>
          <button type="button" class="fx-info" id="fxList">${inList ? '✓ Listemde' : '➕ Listem'}</button>${c.her ? '<button type="button" class="fx-info" id="fxRole">💬 Rolü oyna</button>' : ''}</div>
        <p class="fx-desc">${esc(fxTx(x, x.desc))}</p>
        <p class="fx-cast"><small>Başrol:</small> ${esc(c.her ? c.her.name : c.a)}${(() => { const sp = new Set(Array.from({ length: fxEps(x) }, (_, i) => fxScript(x, i + 1)).flat().map(l => l[0])); return [(!x.lines || sp.has('b')) && c.b, sp.has('c') && (c.her2 ? c.her2.name : c.c), sp.has('m') && c.m, sp.has('k') && `${c.k} (koca 💍)`].filter(Boolean).map(n => ', ' + esc(n)).join(''); })()} · <small>Tür:</small> ${x.g.map(g => FX_GENRE[g]).join(', ')} · <small>Mekan:</small> ${esc(x.p)}</p>
        ${x.k === 'dizi' ? `<h3>Bölümler</h3><div class="fx-eps">${Array.from({ length: n }, (_, i) => i + 1).map(i => `<a class="fx-ep${seen.includes(i) ? ' seen' : ''}" href="#/flix/${x.id}/${i}">
          <b>${i}</b><span><strong>${esc(fxEpName(x, i))}</strong><small>${fxLen(x, i)}${seen.includes(i) ? ' · ✓ izlendi' : ''}</small><small>${esc((fxScript(x, i).find(l => l[0] === 'a' || l[0] === 'b') || [, ''])[1])}</small></span><i>▶</i></a>`).join('')}</div>` : ''}
        <h3>Benzer içerikler</h3><div class="fx-scroll">${fxAll().filter(t => t !== x && t.g.some(g => x.g.includes(g))).slice(0, 8).map(t => fxPoster(t)).join('')}</div>
      </div><footer class="cm-foot">© CarmenFlix · Bütün yapımlar kurgusaldır, 18+</footer></div>`;
    $('#fxList').onclick = () => { const s = fxState(); s.list = inList ? s.list.filter(i => i !== x.id) : [x.id, ...s.list]; fxState(s); renderFlixTitle(x); };
    const role = $('#fxRole');
    if (role) role.onclick = () => fxRolePlay(x, c);
  }
  // 💬 Rolü oyna: rol dizisinde sohbet o rolle ve kostümüyle başlar, diğerlerinde onun davetiyle
  function fxRolePlay(x, c) {
    if (x.rp) { const t = rpOpen(c.her, x.rp, { title: x.t, label: `🍿 ${x.t}` }); if (t) { sfx('match'); location.hash = `#/chat/${t.id}`; return; } }
    cmChat(c.her, x.t, `${x.tag} 😏 Bu gece "${x.t}" bizim hikayemiz olsun mu?`, true);
  }
  function renderFlixPlay(x, ep) {
    const c = fxCast(x), lines = fxScript(x, ep), n = fxEps(x), P = ui.fxP = { i: 0, speed: ui.fxSpeed || 1, paused: false };
    const st = fxState(); st.last = { id: x.id, ep }; fxState(st);
    view.innerHTML = `<div class="fx-site fx-player">${fxBar('#/flix/' + x.id)}
      <div class="fx-ph"><span class="fx-pa">${c.her ? avatar(c.her, 40) : '🎬'}</span><div><b>${esc(x.t)}</b><small>${x.k === 'dizi' ? `B${ep} · ${esc(fxEpName(x, ep))}` : esc(x.tag)}</small></div></div>
      <div class="fx-chat" id="fxChat"></div>
      <div class="fx-end" id="fxEnd" hidden></div>
      <div class="fx-ctl"><div class="fx-prog"><i id="fxProg"></i></div>
        <div class="fx-btns"><button type="button" data-fx="restart" aria-label="Baştan">⏮</button><button type="button" data-fx="pause" id="fxPause" aria-label="Duraklat">⏸</button>
          <button type="button" data-fx="speed" id="fxSpd">${P.speed}x</button><button type="button" data-fx="all" aria-label="Hepsini göster">⏭</button></div></div></div>`;
    const box = $('#fxChat');
    const bubble = ([w, t]) => w === 'sys' ? `<div class="fx-sys">${esc(t)}</div>` : w === 'ev' || w === 'cum' ? (() => { const e = evFind(t), cum = w === 'cum' || FX_CUM.has(t); return `<div class="fx-ev${cum ? ' cum' : ''}">${e && e.emojis ? evEmo(e) : `${cum ? (t === 'Orgazm' ? '💗' : '💦') : '📜'} `}${esc(e ? e.title : t)}</div>`; })()
      : `<div class="fx-b ${w}"><small>${esc(c[w] || c.b)}${w === 'k' ? ' 💍' : ''}</small>${esc(t)}</div>`;
    const prog = () => { const p = $('#fxProg'); if (p) p.style.width = (P.i / lines.length * 100) + '%'; };
    const end = () => {
      const s = fxState(); s.seen[x.id] = [...new Set([...(s.seen[x.id] || []), ep])]; if (ep < n) s.last = { id: x.id, ep: ep + 1 }; else s.last = null; fxState(s);
      const e = $('#fxEnd'); if (!e) return;
      e.hidden = false;
      if (ep < n) {
        let k = 6;
        e.innerHTML = `<b>Sonraki bölüm</b><span>B${ep + 1} · ${esc(fxEpName(x, ep + 1))}</span><a class="fx-play" href="#/flix/${x.id}/${ep + 1}">▶ Oynat <i id="fxCd">${k}</i></a><button type="button" class="fx-info" id="fxStop">İptal</button>`;
        const tick = () => { if (!$('#fxCd')) return; if (--k <= 0) { location.hash = `#/flix/${x.id}/${ep + 1}`; return; } $('#fxCd').textContent = k; ui.fxT = setTimeout(tick, 1000); };
        ui.fxT = setTimeout(tick, 1000);
        $('#fxStop').onclick = () => { clearTimeout(ui.fxT); $('#fxCd') && $('#fxCd').remove(); $('#fxStop').remove(); };
      } else e.innerHTML = `<b>✨ ${esc(x.t)} bitti</b><span>${x.rp ? '🎭 Şimdi sıra sende: rolü kostümüyle oyna' : 'Beğendin mi?'}</span><a class="fx-play" href="#/flix">Ana sayfa</a>${c.her ? `<button type="button" class="fx-info" id="fxRole2">${x.rp ? '🎭 Rolü oyna' : '💬 Rolü oyna'}</button>` : ''}`;
      const r2 = $('#fxRole2'); if (r2) r2.onclick = () => fxRolePlay(x, c);
    };
    const step = () => {
      if (!$('#fxChat') || P.paused) return;
      if (P.i >= lines.length) return end();
      const l = lines[P.i], typing = 'abcmk'.includes(l[0]);
      const show = () => {
        if (!$('#fxChat') || P.paused) return;
        box.querySelector('.fx-typing') && box.querySelector('.fx-typing').remove();
        box.insertAdjacentHTML('beforeend', bubble(l));
        P.i++; prog();
        box.scrollTop = box.scrollHeight;
        ui.fxT = setTimeout(step, (l[0] === 'ev' ? 1400 : 700 + Math.min(1600, l[1].length * 22)) / P.speed);
      };
      if (typing) { box.insertAdjacentHTML('beforeend', `<div class="fx-b ${l[0]} fx-typing"><span></span><span></span><span></span></div>`); box.scrollTop = box.scrollHeight; ui.fxT = setTimeout(show, 650 / P.speed); }
      else show();
    };
    view.querySelector('.fx-btns').onclick = e => {
      const b = e.target.closest('[data-fx]');
      if (!b) return;
      const a = b.dataset.fx;
      clearTimeout(ui.fxT);
      box.querySelector('.fx-typing') && box.querySelector('.fx-typing').remove();
      if (a === 'pause') { P.paused = !P.paused; $('#fxPause').textContent = P.paused ? '▶' : '⏸'; if (!P.paused) step(); return; }
      if (a === 'speed') { P.speed = ui.fxSpeed = P.speed >= 3 ? 1 : P.speed + 1; $('#fxSpd').textContent = P.speed + 'x'; }
      if (a === 'restart') { P.i = 0; box.innerHTML = ''; $('#fxEnd').hidden = true; P.paused = false; $('#fxPause').textContent = '⏸'; }
      if (a === 'all') { box.insertAdjacentHTML('beforeend', lines.slice(P.i).map(bubble).join('')); P.i = lines.length; prog(); box.scrollTop = box.scrollHeight; return end(); }
      if (!P.paused) step();
    };
    ui.fxT = setTimeout(step, 500);
  }

  /* 🎥 CarmenLive (#/canli, #/canli/<id>): canlı yayın. 📺 Yayın türü `lvType(c)` (günlük; sevdiği olaylara göre LV_TYPES'tan, 👯 arkadaşı
   * `knowsOf`, 💍 `isWed` kapılı), 💸 bahşiş menüsü (genel TIP_MENU + türün `tips`) olay tetikler (`ev` başlık / `re` → `lvEv`) ve 🎙️ anlatım
   * bandı (#lvNar) CarmenFans video satırlarını (`fnVidScript`, `FN_VID`) sırayla akıtır (kuyruk L.q). 🔥 Isı (L.heat) kıyafeti katman katman
   * çıkarır (LV_LAYERS), evreyi ilerletir (LV_PH) ve kilitli bahşişleri açar (`h`). 🎯 Kademeli hedef LV_GOALS (2. kademe = türün `prize`).
   * 🎲 Kendiliğinden olaylar `RAND`: kapı, oda arkadaşı, koca araması, tanıdık izleyici, 🗳️ anket, 👑 bahşiş düellosu, 🎡 çark, 🛑 moderatör,
   * 📵 bağlantı, 📳 başkasının titreşimi. LV_LEN tıkta (2,5 sn) 🌙 kapanış → yayın biter. 🔒 özel yayın = sohbet. Durum ui.live.
   * Ana sayfada `lvHomeCard` (akış bloklarının arasında, satırı döner) */
  const TIP_MENU = [
    { amt: 50, t: '👋 Selam ver', say: ['Teşekkürler canım 😘', 'Hoş geldin bebeğim 💋'] },
    { amt: 100, t: '💃 Dans et', say: ['Senin için dans ediyorum 💃', 'Bu şarkı senin için 🎶'], nar: ['Kalçamı ritme bıraktım, kollarım başımın üstünde dönüyorum', 'Kameraya yaklaşıp yavaşça kıvrılıyorum, saçlarım yüzüme düştü'] },
    { amt: 200, t: '🍒 Göğüslerini göster', ev: 'show tits', h: 20, say: ['Sadece senin için… 🙈', 'Beğendin mi? 😈'] },
    { amt: 250, t: '🍑 Kalçanı göster', ev: 'show ass', h: 20, say: ['Dönüyorum… yavaşça 😏', 'Böyle mi? 🍑'] },
    { amt: 400, t: '👗 Kostüm değiştir', cos: true, say: ['Hemen geliyorum… 😏', 'Bunu sen seçtin 😈'] },
    { amt: 600, t: '🍆 Oyuncakla oyna', ev: 'sex toys', h: 45, say: ['Oyuncağımı aldım… izle 🥵', 'Bunu sen istedin 😈'] },
    { amt: 1000, t: '🔒 Özel yayın', priv: true, say: ['Özel odaya geçiyoruz 😈'] }
  ];
  const LV_CHAT = ['çok güzelsin 😍', 'selam güzellik 👋', 'dans etsene 💃', '🔥🔥🔥', 'biraz dön bakalım', 'sesini duyalım', 'kostüm giy!', 'hedefe az kaldı 💸', 'bu akşam harikasın', 'özel yayın ne zaman? 😏', '😍😍', 'gülüşün 💘', 'nerelisin?', 'bir şarkı söyle 🎤', 'ilk kez izliyorum, bayıldım'];
  // 📺 yayın türleri: re → fnHay ile sevdiği olaylardan türe uyanlar; tips türe özel bahşişler (h: 🔥 ısı kilidi, nar: olay yoksa anlatım, vib: 📳 kademe)
  const LV_TYPES = [
    { k: 'chat', ic: '💬', n: 'Sohbet & soru-cevap', re: /kiss|flirt|tease|whisper|talk/,
      tips: [{ amt: 150, t: '❓ Soru sor', say: ['Sor bakalım, dürüst cevap veririm 😏', 'Hmm… bu soruyu kimse sormamıştı 🙈'], nar: ['Dizlerimi kendime çektim, çeneme dayadım; soruyu okurken dudağımı ısırıyorum', 'Cevabı söylerken gözlerimi kameradan kaçırıyorum, yanaklarım kızardı'] },
        { amt: 300, t: '🤫 Sırrını söyle', h: 15, say: ['Tamam ama kimseye söylemek yok 🤫', 'Bunu ilk kez anlatıyorum…'], nar: ['Kameraya yaklaşıp fısıldıyorum: ilk kez bir asansörde öpüşmüştüm, kapı açılınca bile durmadık', 'Sırrımı söyledim, sonra elimle yüzümü kapattım; parmaklarımın arasından sana bakıyorum'] }],
      prize: { t: '🤫 Utandıran itiraf', re: /kiss|tease|flirt/ },
      open: ['Selam canlarım 💬 bu akşam sohbet modundayım, sorun bakalım', 'Çayımı aldım, sorularınızı bekliyorum ☕'],
      chat: ['en utandığın an ne?', 'ilk öpücüğün?', 'sevgilin var mı?', 'en sevdiğin pozisyon? 😏', 'bir sır söyle'],
      nar: ['Bacaklarımı altıma topladım, kanepede kameraya yaslanıyorum', 'Saçımı parmağıma dolayıp soruları okuyorum', 'Askım omzumdan kaydı, düzeltmiyorum', 'Bir soruya kahkaha attım, göğüslerim sallandı'] },
    { k: 'dance', ic: '💃', n: 'Dans gecesi', re: /danc|twerk|strip|lap|pole/,
      tips: [{ amt: 150, t: '🎶 Şarkı seç', say: ['Bu şarkıya bayılırım 🎶', 'Sesi açıyorum! 🔊'], nar: ['Sesi sonuna kadar açtım, kalçam ritme ayak uydurdu', 'Kollarımı başımın üstüne kaldırdım, bedenimi dalga gibi kıvırıyorum'] },
        { amt: 350, t: '🍑 Twerk', h: 20, re: /twerk|\bass\b|butt/, say: ['Arkamı dönüyorum… hazır mısın? 🍑', 'Kamera tam kalçamda 😈'] }],
      prize: { t: '💃 Striptiz dansı', re: /strip|undress|danc/ },
      open: ['Müzik hazır 💃 bu gece sadece dans!', 'Topuklularımı giydim, pist benim 👠'],
      chat: ['twerk!! 🍑', 'şu şarkıyı aç', 'kalçalar 🔥', 'dans kraliçesi 👑', 'daha hızlı!'],
      nar: ['Kalçamı yavaş yavaş sağa sola sallıyorum, kamera alçakta', 'Topuklularımla döndüm, eteğim havalandı', 'Dizlerimi kırıp aşağı indim, yavaşça yeniden kalkıyorum', 'Saçlarımı savurdum, nefes nefese kaldım'] },
    { k: 'cos', ic: '🐰', n: 'Kostüm gecesi', re: /role|cosplay|costume|nurse|maid|bunny|uniform/,
      tips: [{ amt: 300, t: '🗳️ Kostüm oyla', cos: true, say: ['Oylar senden yana 😏 hemen giyiyorum', 'Bunu sen seçtin, karakterime giriyorum 🎭'] },
        { amt: 500, t: '🎭 Rol yap', h: 30, re: /role|cosplay|nurse|maid|teacher|bunny/, say: ['Rolümdeyim, karakterden çıkmak yok 🎭', 'Bugün ben senin… neyin olayım? 😈'] }],
      prize: { t: '🎭 Kostümlü rol', re: /role|cosplay|costume/ },
      open: ['Kostüm sandığım açık 🐰 hangisini giyeyim?', 'Bu gece her hedefte yeni kostüm 🎭'],
      chat: ['hemşire kostümü!!', 'tavşan kulakları 🐰', 'hizmetçi olsun', 'rol yap!', 'kostüm çok yakışmış'],
      nar: ['Kostümün eteğini düzeltiyorum, aslında daha da yukarı çekiyorum', 'Kulaklarımı taktım, aynada kendime bakıp göz kırptım', 'Karakterimin sesiyle konuşuyorum, kendime gülmemek zor', 'Çoraplarımı dizlerimin üstüne kadar çektim'] },
    { k: 'shower', ic: '🚿', n: 'Duştan sonra', re: /shower|bath|\boil|wet|soap|towel/,
      tips: [{ amt: 250, t: '🧴 Yağ sür', h: 10, re: /\boil|massage|lotion/, say: ['Losyonumu aldım… nereden başlayayım? 🧴', 'Tenim parlıyor ✨'] },
        { amt: 400, t: '🫧 Havluyu bırak', h: 25, say: ['Düşerse ben karışmam 🫧', 'Ups… kaydı 🙈'], nar: ['Havlunun düğümünü yavaşça çözdüm; kumaş tenimden kayıp ayaklarımın dibine düştü', 'Islak saçlarımdan damlalar göğüslerimin arasından aşağı süzülüyor'] }],
      prize: { t: '🚿 Duş şovu', re: /shower|bath/ },
      open: ['Duştan yeni çıktım 💦 havlu dışında bir şey yok', 'Saçlarım hâlâ ıslak, buhar kameraya vurdu 🚿'],
      chat: ['havluyu bırak 😏', 'ıslak saçlar 🔥', 'buharlı ayna 😍', 'tenine bayıldım', 'losyon sür!'],
      nar: ['Havlum göğsümde düğümlü, her hareketimde biraz daha gevşiyor', 'Saçlarımı tararken damlalar omzuma düşüyor', 'Bacaklarıma losyon sürüyorum, yavaşça uyluklarıma doğru', 'Ayna buğulandı, parmağımla kalp çizdim'] },
    { k: 'toy', ic: '📳', n: 'Oyuncak şovu', re: /dildo|vibrat|\btoy|plug|wand/,
      tips: [{ amt: 100, t: '📳 Titret · 10 sn', vib: 1, say: ['Ah! 📳 hissettim', 'Hıh… bir uyarsaydın 😩'] },
        { amt: 300, t: '📳📳 Dalga · 30 sn', vib: 2, h: 30, say: ['Dur… dur… yapma… devam et 😩', 'Bacaklarım titriyor 📳📳'] }],
      prize: { t: '💦 Oyuncakla doruk', re: /dildo|vibrat|squirt|wand/ },
      open: ['Oyuncağım içimde 📳 kumanda sizde, bahşişle titretin', 'Her bahşiş bir titreşim 😈 hazır mısınız?'],
      chat: ['titret onu 📳', 'en yükseğe al!', 'yüzü kızardı 😂', 'dayanamıyor 🔥', 'dalga modu!!'],
      nar: ['Oyuncak içimde sessizce bekliyor, her bildirim sesinde irkiliyorum', 'Dizlerimi birbirine bastırdım, bekleyiş çıldırtıcı', 'Kumandanın ışığı yanıp sönüyor, nefesimi tutuyorum', 'Bir titreşim daha… dudağımı ısırıp kameraya bakıyorum'] },
    { k: 'kitchen', ic: '🍳', n: 'Mutfakta', re: /kitchen|cook|food|cream|whip|honey|fruit/,
      tips: [{ amt: 150, t: '🍓 Çilek ye', say: ['Bu çilek çok tatlı 🍓', 'Kremaya batırayım mı? 😏'], nar: ['Çileği kremaya batırdım, dudaklarımın arasında yavaşça ısırıyorum', 'Parmağıma bulaşan kremayı yalıyorum, gözüm kamerada'] },
        { amt: 350, t: '🍯 Bal dök', h: 30, re: /cream|food|honey|whip/, say: ['Yapış yapış olacağım 🍯', 'Bunu sonra kim temizleyecek? 😈'] }],
      prize: { t: '🍰 Tezgâh şovu', re: /kitchen|cream|food/ },
      open: ['Mutfaktayım 🍳 önlüğümün altında pek bir şey yok', 'Bu gece yemek yapıyoruz… belki 😏'],
      chat: ['önlük çok yakışmış', 'krema sür 😏', 'tezgâha otur!', 'acıktım 😂', 'çilek! 🍓'],
      nar: ['Önlüğün ipini belimde bağladım, arkam tamamen açık', 'Tezgâha eğilip yumurta kırıyorum, kalçam kameraya dönük', 'Unlu ellerimi önlüğüme sildim, izler göğsümde kaldı', 'Tezgâhın üstüne oturdum, bacaklarım sallanıyor'] },
    { k: 'gym', ic: '🏋️', n: 'Spor yayını', re: /gym|yoga|stretch|sport|fitness|workout/,
      tips: [{ amt: 150, t: '🧘 Esne', re: /yoga|stretch/, say: ['Esneklik zamanı 🧘', 'Bacağım nereye kadar gider, görelim 😏'], nar: ['Bacağımı duvara dayayıp yavaşça açıyorum, taytım geriliyor', 'Öne eğilip avuçlarımı yere koydum, kalçam havada'] },
        { amt: 300, t: '💦 Terle', h: 15, say: ['Sıcak bastı, üstümü çıkarayım mı? 💦', 'Ter içindeyim 😮‍💨'], nar: ['Bir set squat daha; taytım her inişte biraz daha geriliyor', 'Ter boynumdan sütyenimin içine akıyor, nefes nefeseyim'] }],
      prize: { t: '🧘 Çıplak yoga', re: /yoga|stretch|gym/ },
      open: ['Isınma hareketleri başlıyor 🏋️ benimle çalışın', 'Taytım dar, mat hazır 🧘'],
      chat: ['squat! 🍑', 'o tayt 🔥', 'esnekliğe bak 😳', 'bir set daha', 'koçum ol'],
      nar: ['Mata yüzüstü uzanıp bacaklarımı açıyorum, kamera arkamda', 'Köprü pozisyonunda kalçamı havaya kaldırdım, titriyor', 'Ayak bileğimi tutup bacağımı başımın üstüne çektim', 'Squat yaparken kalçamı kameraya doğru indiriyorum'] },
    { k: 'asmr', ic: '🌙', n: 'ASMR & fısıltı', re: /whisper|moan|\bear\b|asmr|breath/,
      tips: [{ amt: 150, t: '👂 Fısılda', say: ['Kulaklığını tak… 👂', 'Şşş… sadece sen duy'], nar: ['Mikrofona dudaklarımı yaklaştırdım; adını fısıldıyorum, yavaşça, hece hece', 'Mikrofonu iki elimle tutup nefesimi üflüyorum, tüylerin ürperiyor mu?'] },
        { amt: 350, t: '😮‍💨 İnle', h: 30, say: ['Bunu sen istedin… 😮‍💨', 'Sesimi kısmayacağım'], nar: ['Gözlerimi kapattım, mikrofona doğru uzun uzun inliyorum', 'Nefesim hızlandı; mikrofon her sesi yakalıyor, utanmıyorum'] }],
      prize: { t: '🎧 Kulağına doruk', re: /masturb|finger|moan/ },
      open: ['Işıklar kısık 🌙 kulaklığını tak, fısıldayacağım', 'Bu gece sadece sesim var… ve biraz da ben 🎧'],
      chat: ['sesin çok güzel', 'fısılda 😍', 'tüylerim diken diken', 'ismimi söyle', 'kulaklıklar takılı'],
      nar: ['Mikrofonun yanına uzandım, çarşaf hışırdıyor', 'Parmak uçlarımla mikrofona dokunuyorum, tıkırtılar', 'Kulağına fısıldar gibi: bu gece uyutmayacağım seni', 'Dudaklarımı yalarken mikrofona çok yakınım'] },
    { k: 'bed', ic: '🛏️', n: 'Yatak yayını', re: /masturb|finger|\bsolo|\brub\b|pillow|squirt/,
      tips: [{ amt: 200, t: '🛏️ Örtüyü aç', h: 10, say: ['Çok sıcak zaten 🛏️', 'Altında ne var sence? 😏'], nar: ['Yorganı ayağımla yavaşça aşağı ittim; altında sadece incecik bir gecelik', 'Örtüyü kenara attım, çarşafın üstünde gerinip kameraya döndüm'] },
        { amt: 500, t: '🖐️ Kendine dokun', h: 40, re: /masturb|finger|\brub\b/, say: ['Bunu gerçekten mi istiyorsun… 🙈', 'Gözlerini ayırma 😩'] }],
      prize: { t: '💦 Yatakta doruk', re: /squirt|masturb|finger/ },
      open: ['Uykum yok 🛏️ yatağımdan selam', 'Gecelikle yayındayım, biri bana eşlik etsin 🌙'],
      chat: ['gecelik 😍', 'örtüyü aç!', 'uykusuzlar kulübü 🌙', 'yastığa sarıl', 'yanında olsam'],
      nar: ['Yastığa sarıldım, bacaklarımın arasına sıkıştırdım', 'Yan döndüm, geceliğim kalçamın üstüne kaydı', 'Yüzüstü uzanıp ayaklarımı havada sallıyorum', 'Çarşafın serinliği tenime iyi geliyor, gözlerim kapanıyor ama izlemenizi seviyorum'] },
    { k: 'duo', ic: '👯', n: 'Arkadaşıyla yayın', re: /lesbian|kiss|girl/, need: c => knowsOf(c).length > 0,
      tips: [{ amt: 300, t: '💋 Öpüşün', h: 20, re: /kiss|lesbian/, say: ['{f}, gel buraya 💋', 'İzleyiciler istedi… 😏'] },
        { amt: 600, t: '👭 Birbirinize dokunun', h: 45, re: /lesbian/, say: ['{f}, elini buraya koy 😈', 'Bunu çok istiyordum zaten 🙈'] }],
      prize: { t: '👭 İkili şov', re: /lesbian/ },
      open: ['Bu gece yalnız değilim 👯 {f} de burada!', '{f} ile yayındayız, ikimizi birden izleyin 😈'],
      chat: ['ikiniz çok güzelsiniz', 'öpüşün!! 💋', '{f} kim? 😍', 'ikili şov 🔥', 'kızlar 😳'],
      nar: ['{f} başını omzuma koydu, saçlarımla oynuyor', '{f} kulağıma bir şey fısıldadı, kahkahayı bastım', '{f} ile yan yana uzandık, bacaklarımız birbirine dolandı', '{f} sütyenimin askısını parmağıyla çekip bıraktı'] },
    { k: 'wed', ic: '💍', n: 'Kocası evde değilken', re: /affair|cheat|bull|hotwife|secret/, need: c => isWed(c),
      tips: [{ amt: 200, t: '🤫 Kocana mesaj at', say: ['Yazıyorum: "uyuyorum aşkım" 😇', 'Gönderdim 🤫'], nar: ['Telefonu kameraya gösterdim: "Uyuyorum aşkım ❤️" yazdım, sonra telefonu ters çevirdim', 'Mesajı yollarken bir elim bacaklarımın arasında 😇'] },
        { amt: 300, t: '💍 Yüzüğünü göster', h: 15, say: ['Evet, evliyim 💍 ve buradayım', 'Bu yüzük her şeyi daha heyecanlı yapıyor 😈'], nar: ['Alyanslı elimi göğsümün üstünde gezdiriyorum, yüzük ışıkta parlıyor', 'Yüzüğümü dudaklarıma götürdüm, sonra kameraya göz kırptım'] }],
      prize: { t: '🐍 Yasak şov', re: /affair|cheat|bull|hotwife/ },
      open: ['Kocam gece vardiyasında 💍 kimse bilmiyor', 'Evde yalnızım… ve yayındayım 🤫'],
      chat: ['kocan biliyor mu? 😳', 'yüzüğü göster 💍', 'yakalanacaksın 😂', 'şanslı adam', 'yaramaz eş 😈'],
      nar: ['Düğün fotoğrafımız arkada duvarda, yüzünü çevirdim', 'Kocamın gömleğini giydim, düğmeleri tek tek açıyorum', 'Telefon titredi, kocam mı? Bakmadım bile', 'Yatağımızın kendi tarafına uzandım, kameraya sırıtıyorum'] }
  ];
  // 🔥 ısı eşikleri: [ısı, etiket, geçiş anlatımı]
  const LV_LAYERS = [[0, '👗 Giyinik'], [25, '👚 Üstü çıktı', 'Üstümü başımdan sıyırıp kameranın arkasına fırlattım 👚'], [45, '👙 İç çamaşırıyla', 'Altımı kalçamdan aşağı kaydırdım; artık sadece iç çamaşırıyla buradayım 👙'],
    [65, '🍒 Üstsüz', 'Sütyenimin kopçasını açtım, askılar omuzlarımdan yavaşça düştü 🍒'], [85, '🔥 Çırılçıplak', 'Son parçayı da bacaklarımdan sıyırdım; kameraya tamamen çıplak döndüm 🔥']];
  const LV_PH = [[0, '🌅 Açılış'], [15, '🔥 Isınma', 'Yavaş yavaş ısınıyorum 🔥'], [40, '💃 Şov', 'Şov başlıyor, gözünü ayırma 😈'], [70, '💥 Doruk', 'Artık kendimi tutamıyorum 💥']];
  const LV_GOALS = [{ amt: 500, t: '💃 Twerk dansı', re: /twerk|danc|strip/ }, { amt: 1500 }, { amt: 3000, t: '👗 Kostümü sen seç', cos: true }, { amt: 5000, t: '💦 Büyük final', re: /squirt|orgasm|dildo|vibrat/ }];
  const LV_LOCK = ['Önce biraz ısıt beni 😏', 'Hemen olmaz, acele etme 🔥', 'Biraz daha bahşiş, biraz daha sabır 😈'];
  const LV_VIB = [['Oyuncak içimde kısaca titredi, irkilip dudağımı ısırdım 📳', 'Titreşim geldi, kalçam istemsizce kalktı 📳'], ['Dalga başladı; bacaklarım titriyor, sesimi tutamıyorum 📳📳', 'Otuz saniye… çarşafı avuçladım, gözlerim kapanıyor 📳📳']];
  const LV_BYE = ['Son birkaç dakika kaldı 🌙 bahşişler için teşekkürler', 'Yayını kapatmadan bir öpücük 💋'];
  const LV_LEN = 240;
  const lvDay = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
  // 📺 bugünkü yayın türü: kapısı açık türlerden sevdiği olaylara uyanlar (en az 2 varsa), yoksa hepsi
  function lvType(c) {
    const ok = LV_TYPES.filter(t => !t.need || t.need(c)), hay = feelEvents(c.likes || []).map(fnHay);
    const fav = ok.filter(t => t.need || hay.some(h => t.re.test(h)));
    const l = fav.length >= 2 ? fav : ok;
    return l[cmNum(c, 'lvt' + lvDay(), 997) % l.length];
  }
  const lvFriend = c => ((knowsOf(c)[0] || {}).name || 'Arkadaşım').split(' ')[0];
  // 🎬 bahşişin / hedefin olayı: başlık (ev) ya da desen (re: önce sevdiği olaylar, sonra hepsi)
  function lvEv(c, m) {
    if (!m) return null;
    if (m.ev) return evFind(m.ev) || null;
    if (!m.re) return null;
    const mine = feelEvents(c.likes || []).filter(e => m.re.test(fnHay(e))), l = mine.length ? mine : allEvents().filter(e => m.re.test(fnHay(e)));
    return l.length ? pick(l) : null;
  }
  const lvNow = c => { const T = lvType(c), f = lvFriend(c); return cmPicks(c, 'lvn' + new Date().getHours(), [...T.open, ...T.nar], 4).map(s => s.replace(/\{f\}/g, f)); };
  // 🏠 ana sayfa yayın kartı: tür, evre, kıyafet, hedef (saatlik sabit), "şu an" satırı data-lvn ile döner
  function lvHomeCard(c, pic, k1) {
    const T = lvType(c), hr = new Date().getHours(), h = cmNum(c, 'lvh' + hr, 100), ph = [...LV_PH].reverse().find(p => h >= p[0]), ly = [...LV_LAYERS].reverse().find(p => h >= p[0]);
    const g = LV_GOALS[cmNum(c, 'lvgi' + hr, LV_GOALS.length)], gp = 15 + cmNum(c, 'lvgp' + hr, 80), now = lvNow(c);
    return `<a class="hl-lv hl-s hl-s-live" href="#/canli/${esc(c.id)}" style="--mtbg:${esc(grad(c))}">
      <span class="hl-lv-pic">${pic}<em class="lv-on">🔴 CANLI</em><em class="lv-v">👁 ${k1(120 + cmNum(c, 'vw', 2400))}</em></span>
      <span class="hl-lv-t"><small>🎥 CarmenLive · ${T.ic} ${esc(T.n)}</small><b>${esc((c.name || 'İsimsiz').split(' ')[0])}${c.age ? `, ${esc(c.age)}` : ''}</b>
        <i class="hl-lv-now" data-lvn="${esc(now.join('|'))}">“${esc(now[0] || '')}”</i>
        <span class="hl-lv-m"><em>${ph[1]}</em><em>${ly[1]}</em></span>
        <span class="hl-lv-g"><small>🎯 ${cmTl(g.amt)} → ${esc(g.t || T.prize.t)}</small><span class="hl-lv-bar"><i style="width:${gp}%"></i></span></span>
        <span class="hl-lv-cta">🔴 Yayına katıl ›</span></span></a>`;
  }
  function renderLive(id) {
    clearInterval(ui.liveT);
    const c = id && cmFind(id);
    if (c) return renderLivePage(c);
    const list = cmAll().filter(cmOnline);
    view.innerHTML = wsPage('live', 'Carmen<i>Live</i>', 'carmenlive.com', '#/booble', `
      <div class="ws-hero"><h1>🔴 Şu an canlı</h1><p>${list.length} yayın · bahşiş gönder, istediğini yaptır</p></div>
      <div class="lv-grid">${list.map((c, i) => { const T = lvType(c); return `<a class="lv-card" href="#/canli/${c.id}" style="--i:${Math.min(i, 20)};--mtbg:${esc(grad(c))}">
        ${c.photo ? `<img src="${esc(c.photo)}" alt="" loading="lazy" onerror="this.remove()">` : ''}<em class="lv-on">🔴 CANLI</em><em class="lv-v">👁 ${120 + cmNum(c, 'vw', 2400)}</em>
        <span><b>${esc(c.name.split(' ')[0])}</b><small>${T.ic} ${esc(T.n)}</small></span></a>`; }).join('')}</div>`);
  }
  function renderLivePage(c) {
    clearInterval(ui.liveT);
    const L = ui.live && ui.live.id === c.id ? ui.live : (ui.live = { id: c.id, lines: [], q: [], nar: '', tips: cmNum(c, 'lvg', 300), me: 0, heat: 0, lay: 0, ph: 0, gi: 0, tk: 0, last: 0, away: 0, view: 120 + cmNum(c, 'vw', 2400), pic: 0, cos: '' });
    const T = lvType(c), fF = lvFriend(c), fill = s => String(s).replace(/\{f\}/g, fF).replace(/\{n\}/g, L.view);
    const pics = [c.photo, ...(c.album || [])].filter((u, i, a) => u && a.indexOf(u) === i), first = c.name.split(' ')[0];
    const tips = [...TIP_MENU.slice(0, -1), ...T.tips.map(m => ({ ...m, ty: 1 })), TIP_MENU[TIP_MENU.length - 1]].sort((a, b) => a.amt - b.amt);
    const goal = i => i === 1 ? { ...LV_GOALS[1], ...T.prize } : LV_GOALS[i];
    const vidPool = [...new Set(feelEvents(c.likes || []).flatMap(e => { const g = FN_DO.find(([re]) => re.test(fnHay(e))); return g && FN_VID[g[1]] || []; })), ...fnBodyLines(c, true).map(x => x.line)];
    const line = l => `<p class="lv-l${l.me ? ' me' : l.her ? ' her' : ''}"><b>${esc(l.who)}</b> ${esc(l.t)}</p>`;
    const evName = e => `${e.emojis || ''} ${e.title}`.trim();
    const goalHtml = () => { const g = L.gi < LV_GOALS.length && goal(L.gi), lo = L.gi ? LV_GOALS[L.gi - 1].amt : 0;
      return `<small>${g ? `🎯 ${L.gi + 1}/${LV_GOALS.length} · ${cmTl(L.tips)} / ${cmTl(g.amt)} → ${esc(g.t)}` : '🎯 Bütün hedefler tamam! 🎉'}</small>
        <div class="kl-bar"><i style="--w:${g ? Math.min(100, (L.tips - lo) / (g.amt - lo) * 100) : 100}%"></i></div>
        <div class="lv-steps">${LV_GOALS.map((x, i) => `<em${i < L.gi ? ' class="ok"' : ''}>${i < L.gi ? '✅' : '🎯'} ${cmTl(x.amt)}</em>`).join('')}</div>`; };
    const tipsHtml = () => tips.map((m, i) => { const lk = m.h && L.heat < m.h;
      return `<button type="button" data-tip="${i}" class="${m.ty ? 'ty' : ''}${lk ? ' lk' : ''}"${L.end ? ' disabled' : ''}><b>${m.amt} ₺</b><small>${esc(m.t)}</small>${lk ? `<i>🔒 🔥 ${m.h}</i>` : ''}</button>`; }).join('');
    const sideHtml = () => { let h = '';
      if (L.poll) { const P = L.poll, tot = P.o.reduce((t, x) => t + x.v, 0) || 1;
        h += `<div class="lv-poll"><small>🗳️ Anket · sıradaki ne olsun? · ⏳ ${Math.max(0, Math.round((P.end - L.tk) * 2.5))} sn · oy = 50 ₺</small>${P.o.map((x, i) => `<button type="button" data-pv="${i}"${P.mine === i ? ' class="on"' : ''}><i style="width:${x.v / tot * 100}%"></i><span>${esc(evName(x.e))}</span><b>${x.v}</b></button>`).join('')}</div>`; }
      if (L.riv) h += `<div class="lv-riv">👑 Bahşiş düellosu · <b>Sen ${cmTl(L.riv.me)}</b> · <b>${esc(L.riv.who)} ${cmTl(L.riv.sum)}</b> · ⏳ ${Math.max(0, Math.round((L.riv.end - L.tk) * 2.5))} sn</div>`;
      return h; };
    const cosTxt = () => `${LV_LAYERS[L.lay][1]}${L.cos ? ' · ' + L.cos : ''}`, phTxt = () => L.closing || L.end ? '🌙 Kapanış' : LV_PH[L.ph][1];
    if (!L.nar) L.nar = fill(pick(T.open));
    view.innerHTML = wsPage('live', 'Carmen<i>Live</i>', 'carmenlive.com/' + first.toLocaleLowerCase('tr'), '#/canli', `
      <div class="lv-stage${L.away ? ' away' : ''}" style="--mtbg:${esc(grad(c))}">${pics.length ? `<img id="lvPic" src="${esc(pics[L.pic % pics.length])}" alt="">` : ''}
        <em class="lv-on">🔴 CANLI</em><em class="lv-v" id="lvView">👁 ${L.view}</em><em class="lv-ty">${T.ic} ${esc(T.n)}</em><em class="lv-ph" id="lvPh">${phTxt()}</em>
        <em class="lv-cos" id="lvCos">${esc(cosTxt())}</em><div class="lv-fx" id="lvFx"></div>
        <div class="lv-name">${avatar(c, 36)}<b>${esc(first)}</b></div>
        ${L.end ? `<div class="lv-end"><b>⚫ Yayın bitti</b><small>💸 ${cmTl(L.me)} bahşiş · 🎯 ${L.gi}/${LV_GOALS.length} hedef</small><button type="button" class="btn" id="lvAgain">🔁 Yeni yayın</button><a href="#/fans/${esc(c.id)}">🫦 CarmenFans'ta izle ›</a></div>` : ''}</div>
      <p class="lv-nar" id="lvNar"><b>🎙️ ${esc(first)}</b> <span>${esc(L.nar)}</span></p>
      <div class="lv-heat"><small>🔥 Isı</small><div class="kl-bar"><i id="lvHeat" style="--w:${L.heat}%"></i></div><b id="lvHeatN">${Math.round(L.heat)}</b></div>
      <div class="lv-goal" id="lvGoal">${goalHtml()}</div>
      <div id="lvSide">${sideHtml()}</div>
      <div class="lv-tips" id="lvTips">${tipsHtml()}</div>
      <div class="lv-chat" id="lvChat">${L.lines.map(line).join('')}</div>`);
    const chat = $('#lvChat');
    const add = l => { L.lines.push(l); L.lines = L.lines.slice(-40); const el = $('#lvChat'); if (el) { el.insertAdjacentHTML('beforeend', line(l)); while (el.children.length > 40) el.firstChild.remove(); el.scrollTop = el.scrollHeight; } };
    chat.scrollTop = chat.scrollHeight;
    const ag = $('#lvAgain');
    if (ag) ag.onclick = () => { ui.live = null; renderLivePage(c); };
    if (L.end) return;
    const fx = t => { const el = $('#lvFx'); if (!el) return; el.innerHTML = `<span>${esc(t)}</span>`; el.classList.remove('go'); void el.offsetWidth; el.classList.add('go'); };
    const her = (t, d = 0) => setTimeout(() => add({ who: first, her: true, t: fill(t) }), d);
    const nar = s => { L.nar = fill(s); const el = $('#lvNar span'); if (el) { el.textContent = L.nar; el.classList.remove('on'); void el.offsetWidth; el.classList.add('on'); } };
    const upd = () => { const s = (id, v) => { const el = $(id); if (el) el.innerHTML = v; };
      s('#lvGoal', goalHtml()); s('#lvSide', sideHtml()); s('#lvTips', tipsHtml()); s('#lvPh', phTxt()); s('#lvCos', esc(cosTxt())); s('#lvHeatN', Math.round(L.heat));
      const h = $('#lvHeat'); if (h) h.style.setProperty('--w', L.heat + '%'); };
    const heat = d => { L.heat = Math.max(0, Math.min(100, L.heat + d));
      while (L.lay < LV_LAYERS.length - 1 && L.heat >= LV_LAYERS[L.lay + 1][0]) { L.lay++; L.q.unshift(LV_LAYERS[L.lay][2]); fx(LV_LAYERS[L.lay][1]); }
      let p = L.ph; while (p < LV_PH.length - 1 && L.heat >= LV_PH[p + 1][0]) p++;
      if (p > L.ph) { L.ph = p; her(LV_PH[p][2], 900); }
      upd(); };
    // 🎬 olay: başlık efekti + CarmenFans video satırları kuyruğa; olay yoksa türün / bahşişin anlatımı
    const trig = (e, paid, alt) => {
      if (!e) { L.q.push(alt && alt.length ? pick(alt) : pick(T.nar)); return; }
      fx(`📜 ${evName(e)}`);
      if (paid) { cmParam(c, 'şehvet', 5); fnSaveChar(c); }
      L.q.push(...fnVidScript(c, { ev: e, min: 6 }).filter(x => !/^🎬/.test(x.src)).slice(0, 5).map(x => x.line));
      L.q = L.q.slice(0, 12);
      heat(6); };
    const doCos = () => { const l = fnCostumes(c), x = l[(L.ci = (L.ci == null ? -1 : L.ci) + 1) % l.length];
      if (x) { c.wardrobe = [...new Set([...(c.wardrobe || []), ...Object.values(x.parts)])]; c.outfit = { ust: '', alt: '', elbise: '', sutyen: '', tanga: '', corap: '', ...x.parts }; L.cos = `${x.emoji} ${x.name}`; fx(`👗 ${L.cos}`); fnSaveChar(c); upd(); } };
    const goalCheck = () => { while (L.gi < LV_GOALS.length && L.tips >= LV_GOALS[L.gi].amt) { const g = goal(L.gi++);
      setTimeout(() => { add({ who: first, her: true, t: `🎯 Hedef tamam! Sürprizim: ${g.t}` }); fx(`🎁 ${g.t}`); if (g.cos) doCos(); else trig(lvEv(c, g), false); }, 1400); }
      upd(); };
    const away = (n, back) => { L.away = n; L.back = back; const st = view.querySelector('.lv-stage'); if (st) st.classList.add('away'); };
    function startPoll() {
      const seen = new Set(), o = [];
      for (const m of [T.prize, ...T.tips, ...tips.filter(x => x.ev || x.re)]) { const e = lvEv(c, m); if (e && !seen.has(e.id)) { seen.add(e.id); o.push({ e, v: Math.floor(Math.random() * 6) }); } if (o.length >= 3) break; }
      if (o.length < 2) return;
      L.poll = { o, end: L.tk + 10, mine: null }; fx('🗳️ Anket başladı'); her('Sıradakini siz seçin 🗳️ en çok oy alan olur!'); upd();
    }
    function startRiv() {
      L.riv = { who: pick(CM_WHO), sum: 0, me: 0, end: L.tk + 16 }; fx('👑 Bahşiş düellosu');
      add({ who: L.riv.who, t: '👑 bu yayının kralı benim' }); her('Ooo rekabet var 😈 kim kralım olacak?', 800); upd();
    }
    // 🎲 kendiliğinden olaylar (ok: kapı)
    const RAND = [
      { run: () => { fx('🚪 Kapı çaldı!'); her('Bir saniye… kapı çalıyor 😳'); nar('Çarşafı üstüme çekip kameradan kaçtım; kapıdan sesler geliyor…'); away(3, 'Kargocuymuş 😅 az kalsın böyle açacaktım kapıyı'); } },
      { run: () => { fx('👀 Oda arkadaşı girdi!'); add({ who: pick(CM_WHO), t: 'arkada biri var!! 😳' }); her('Ay! Kapıyı kapat!! 🙈', 700); L.q.unshift('Oda arkadaşım kapıda dondu kaldı… sonra gülüp kapıyı kapattı; yanaklarım alev alev 🙈'); L.view += 60; heat(8); } },
      { ok: () => isWed(c), run: () => { fx('📞 Kocası arıyor'); her('Şşş! Kocam arıyor, kimse yazmasın 🤫'); L.q.unshift('Telefon kulağımda: "Evet aşkım, evdeyim, uzanıyorum…" gözlerim kamerada 😇'); her('Kapattım 😈 bilmiyor ki şu an {n} kişi beni izliyor', 6000); heat(12); } },
      { ok: () => knowsOf(c).length > 0 && T.k !== 'duo', run: () => { const f = pick(knowsOf(c)).name.split(' ')[0]; fx(`🕵️ ${f} yayında!`); add({ who: f, t: 'kızım ne yapıyorsun sen 😳' }); her(`${f}?! Sen burada ne arıyorsun 🙈`, 900); L.q.unshift(`${f} beni izliyor… yanaklarım kızardı ama durmayacağım; izlesin bakalım 😏`); heat(6); } },
      { run: startPoll }, { run: startRiv },
      { run: () => { const m = pick(tips.filter(x => (x.ev || x.re || x.nar) && !x.priv)); fx('🎡 Çark dönüyor…'); add({ who: pick(CM_WHO), t: '🎡 çarkı çevirdi' });
          setTimeout(() => { if (!m || !$('#lvChat')) return; her(`🎡 Çark “${m.t}” dedi!`); trig(lvEv(c, m), false, m.nar); }, 2200); } },
      { run: () => { fx('🛑 Moderatör uyarısı'); add({ who: '🛡️ Moderatör', t: 'Kurallara dikkat lütfen ⚠️' }); her('Ups 🙊 biraz yavaşlıyorum… şimdilik', 800); heat(-10); } },
      { run: () => { fx('📵 Bağlantı koptu'); L.view = Math.max(50, L.view - 40); away(2, 'İnternet koptu 😩 hâlâ burada mısınız?'); } },
      { ok: () => T.k === 'toy', run: () => { const a = pick([100, 200]); add({ who: pick(CM_WHO), t: `💸 ${a} ₺ bahşiş · 📳` }); L.tips += a; L.q.unshift(pick(LV_VIB[a > 100 ? 1 : 0])); heat(5); goalCheck(); } }
    ];
    const tickSide = () => {
      const P = L.poll, R = L.riv;
      if (P) { if (Math.random() < .6) pick(P.o).v += 1 + Math.floor(Math.random() * 3);
        if (L.tk >= P.end) { const w = P.o.reduce((a, b) => b.v > a.v ? b : a); L.poll = null; her(`🗳️ Kazanan: ${evName(w.e)}!`); trig(w.e, P.mine === P.o.indexOf(w)); } }
      if (R) { if (Math.random() < .3) { const a = pick([100, 150, 200, 300, 400]); R.sum += a; L.tips += a; add({ who: R.who, t: `💸 ${a} ₺ · 👑` }); heat(a / 40); goalCheck(); }
        if (L.tk >= R.end) { L.riv = null;
          if (R.me > R.sum) { her('👑 Kazanan sensin! Bu geceki kralım sen 😘'); fx('👑 Kral sensin!'); cmParam(c, 'aşk', 1); fnSaveChar(c); } else her(`👑 Bu geceki kral ${R.who}… bir dahakine 😏`); } }
      if (P || R) { const el = $('#lvSide'); if (el) el.innerHTML = sideHtml(); } };
    if (!L.lines.length) her(L.nar, 400);
    ui.liveT = setInterval(() => {
      if (!$('#lvChat')) return clearInterval(ui.liveT);
      L.tk++;
      if (L.away) { if (!--L.away) { const st = view.querySelector('.lv-stage'); if (st) st.classList.remove('away'); her(L.back); } return; }
      if (Math.random() < .6) add({ who: pick(CM_WHO), t: fill(pick(Math.random() < .5 ? T.chat : LV_CHAT)) });
      if (Math.random() < .12) { const a = pick([50, 100, 100, 200]); L.tips += a; add({ who: pick(CM_WHO), t: `💸 ${a} ₺ bahşiş` }); heat(a / 50); goalCheck(); }
      if (L.q.length) nar(L.q.shift()); else if (Math.random() < .35) nar(pick(L.ph < 2 ? [...T.nar, ...FN_VID_SOFT] : [...T.nar, ...vidPool]));
      if (L.tk % 4 === 0 && L.heat > 0) heat(-1);
      tickSide();
      if (!L.poll && !L.riv && !L.closing && L.tk - L.last > 12 && Math.random() < .08) { const r = pick(RAND.filter(r => !r.ok || r.ok())); L.last = L.tk; r.run(); }
      if (L.tk === LV_LEN - 10) { L.closing = true; her(pick(LV_BYE)); L.q.push(pick(FN_VID_OUT)); upd(); }
      if (L.tk >= LV_LEN) { L.end = true; L.poll = L.riv = null; clearInterval(ui.liveT); return renderLivePage(c); }
      L.view = Math.max(50, L.view + Math.round((Math.random() - .45 + L.heat / 300) * 20));
      $('#lvView').textContent = '👁 ' + L.view;
      if (pics.length > 1 && Math.random() < .25) { L.pic++; const im = $('#lvPic'); if (im) im.src = pics[L.pic % pics.length]; }
    }, 2500);
    $('#lvSide').onclick = e => {
      const b = e.target.closest('[data-pv]');
      if (!b || !L.poll) return;
      if (!realPay(50, '🎥 CarmenLive · anket oyu')) return;
      const i = +b.dataset.pv, x = L.poll.o[i];
      x.v += 5; L.poll.mine = i; L.tips += 50; L.me += 50; if (L.riv) L.riv.me += 50;
      add({ who: 'Sen', me: true, t: `🗳️ 50 ₺ · ${x.e.title}` }); sfx('match'); goalCheck();
    };
    $('#lvTips').onclick = e => {
      const b = e.target.closest('[data-tip]');
      if (!b) return;
      const m = tips[+b.dataset.tip];
      if (m.h && L.heat < m.h) { her(pick(LV_LOCK)); fx(`🔒 🔥 ${m.h}`); return; }
      if (!realPay(m.amt, `🎥 CarmenLive · bahşiş`)) return;
      L.tips += m.amt; L.me += m.amt; if (L.riv) L.riv.me += m.amt;
      add({ who: 'Sen', me: true, t: `💸 ${m.amt} ₺ bahşiş · ${m.t}` });
      sfx('match');
      if (m.amt >= 200) cmParam(c, 'aşk', 1);
      heat(m.amt / 25);
      if (m.vib) { fx(m.vib > 1 ? '📳📳 Dalga' : '📳 Titreşim'); L.q.unshift(pick(LV_VIB[m.vib - 1])); }
      else if (m.cos) doCos();
      else if (m.ev || m.re) trig(lvEv(c, m), true, m.nar);
      else if (m.nar) L.q.unshift(pick(m.nar));
      fnSaveChar(c);
      her(pick(m.say), 700);
      goalCheck();
      if (m.priv) setTimeout(() => { clearInterval(ui.liveT); cmChat(c, 'CarmenLive', 'Özel yayına hoş geldin 😈 sadece ikimiz kaldık… ne yapmamı istersin?', true); }, 1200);
    };
  }
  /* 🎉 CarmenParty (#/parti): parti salonunda dans eden kadın kartları; dokununca konuşma paneli açılır. Her teklifin bir tonu var
   * (kibar, ilgi, romantik, komik, cömert, cesur, kaba, kibir); kişiliği tonu çarpar (PT_PERS), aynı teklif tekrarlandıkça etkisi düşer.
   * 💗 İlgi ve ⏳ Sabır: sabır biterse ya da kaba davranınca gider. 🏠 Eve gidelim mi? kabul → onun evinde yeni sohbet (📍 salon, 🕰️ 01:30),
   * ilgi yüksek ama ret → numarasını verir. Gece (06:00'da değişir) boyunca kim gitti / kim reddetti: localStorage amor-stories:party */
  const PT_DRINK = 350, PT_TAXI = 600, PULL_FINE = 1500; // 🌿 Gerçekçi Mod fiyatları (PULL_FINE: Pull-Out'a uymayınca sabah hapı + tazminat)
  const PT_ACTS = [
    { k: 'hi', ic: '👋', t: 'Selam ver', tone: 'kibar', g: 6, me: ['Selam, bu gece buranın en güzeli sensin galiba 🙂', 'Merhaba, yalnız mısın?', 'Selam! Müzik fena değil, değil mi?'],
      r: { good: ['Selam 😊 yalnız sayılmam ama… otur istersen', 'Merhaba! Sonunda biri konuştu benimle 😄', 'Selam yakışıklı 😊'], meh: ['Selam.', 'Hmm, merhaba.', 'Selam… arkadaşım birazdan gelir.'], bad: ['Arkadaşımı bekliyorum.', 'Şu an konuşmak istemiyorum.'] } },
    { k: 'drink', ic: '🍸', t: 'İçki ısmarla', tone: 'comert', g: 10, me: ['Sana bir içki ısmarlayabilir miyim?', 'Barmen, hanımefendiye ne isterse 🍸', 'Bardağın boşalmış, yenisini getireyim mi?'],
      r: { good: ['Ooo, centilmen 😏 bir margarita lütfen 🍹', 'Tam da istiyordum, teşekkürler 🥂', 'Şerefe… sana 🍸'], meh: ['Olur, bir tane.', 'Peki, teşekkürler.'], bad: ['Kendi içkimi kendim alırım.', 'İçki ile beni kazanacağını mı sanıyorsun?'] } },
    { k: 'compl', ic: '💐', t: 'İltifat et', tone: 'romantik', g: 10, me: ['Gülüşün bütün salonu aydınlatıyor', 'Gözlerinden bir türlü gözümü alamıyorum', 'Bu elbise sana çok yakışmış'],
      r: { good: ['Ay… kızardım şu an 🙈', 'Ne tatlısın 🥰', 'Bunu bana kimse böyle söylememişti 💕'], meh: ['Teşekkürler.', 'Bunu herkese söylüyorsun bence 😅'], bad: ['Klişe ama… sağ ol.', 'Bu lafları ezberlemişsin.'] } },
    { k: 'joke', ic: '😂', t: 'Espri yap', tone: 'komik', g: 9, me: ['DJ\'in tek bildiği şarkı bu galiba 😂', 'Dans edemiyorum ama bardağımı çok iyi tutuyorum', 'Buraya arkadaşım zorla getirdi, iyi ki getirmiş'],
      r: { good: ['Hahaha 😂 sen komiksin', 'Gülmekten içkimi döküyordum 🤣', 'Ahaha, tamam, kazandın 😄'], meh: ['Heh 🙂', 'Komikmiş… sayılır.'], bad: ['Bu mu espri? 😐', 'Hiç gülmedim.'] } },
    { k: 'ask', ic: '❓', t: 'Onu sor', tone: 'ilgi', g: 8, me: ['Ne iş yapıyorsun?', 'Buraya sık gelir misin?', 'Seni en çok ne mutlu eder?'],
      r: { good: ['{job} olarak çalışıyorum, ama bu gece işi unuttum 😊', 'Aslında {city} kızıyım, buraya ayda bir gelirim 💃', 'Sorduğun için teşekkürler, genelde kimse sormaz 🥺'], meh: ['Uzun hikaye…', 'Pek önemli değil.'], bad: ['Bu sorgu mu? 😒', 'Bunu neden bilmek istiyorsun?'] } },
    { k: 'dance', ic: '💃', t: 'Dansa kaldır', tone: 'cesur', g: 12, me: ['Bu şarkı bizim için çalıyor, gel 💃', 'Benimle dans eder misin?', 'Hadi pistte göster kendini'],
      r: { good: ['Hadi bakalım, ayağıma basma ama 😏💃', 'Bu şarkıya bayılırım! 🎶', '(Elini tutar, pistin ortasına çeker) 💃'], meh: ['Bir şarkılık, tamam.', 'Pek dans etmem ama… peki.'], bad: ['Dans etmek istemiyorum.', 'Hayır, teşekkürler.'] } },
    { k: 'flirt', ic: '😏', t: 'Flört et', tone: 'cesur', g: 12, me: ['Bu gece seni kimseye kaptırmam 😏', 'Sence de aramızda bir elektrik yok mu?', 'Seninle burada değil, daha sessiz bir yerde konuşmak isterdim'],
      r: { good: ['Belki vardır… belki 😏', 'Cüretkârsın, hoşuma gitti 😈', 'Dikkat et, alışırım 😘'], meh: ['Acele etme bence 🙂', 'Hmm… göreceğiz.'], bad: ['Biraz fazla hızlısın.', 'Bu repliklerle olmaz 😒'] } },
    { k: 'brag', ic: '💸', t: 'Hava at', tone: 'kibir', g: 6, me: ['Arabam kapıda, istersen bir tur atarız 😎', 'Bu kulübün sahibini tanırım', 'VIP locada masam var, gel'],
      r: { good: ['VIP loca mı? Göster bakalım 😍', 'Etkileyici 😏'], meh: ['İyi, güzel.', 'Hı hı.'], bad: ['Paranla değil, kendinle ilgilen.', 'Gösteriş yapanlardan hoşlanmam.'] } },
    { k: 'touch', ic: '🤚', t: 'Beline dokun', tone: 'kaba', g: 14, need: 40,
      me: ['(Elini yavaşça beline koyarsın)', '(Saçını kulağının arkasına atarsın)', '(Dans ederken onu kendine çekersin)', '(Parmaklarını sırtında yavaşça gezdirirsin)', '(Arkasından sarılıp kalçasına yaslanırsın)',
        '(Elini tutup parmaklarınızı kenetlersin)', '(Kulağına eğilip nefesini boynuna değdirirsin)', '(Bacağına hafifçe dokunursun)', '(Belinden tutup müziğe göre sallarsın)', '(Çenesini tutup yüzünü kendine çevirirsin)'],
      r: { good: ['(Geri çekilmez, sana daha çok yaklaşır) 😳', 'Ellerin sıcakmış… 😏', '(Kulağına) bırakma… 🔥', '(Kalçasını sana doğru bastırır) böyle mi? 😈', '(Gözlerini kapatıp başını omzuna yaslar) 🥴',
          'Biraz daha aşağı… şaka şaka 😏', '(Tüyleri diken diken olur) dur, herkes bakıyor… ama durma 🙈', '(Elini alıp kendi beline daha sıkı koyar) 🔥', 'Bu gece cesursun… hoşuma gitti 😘', '(Boynunu sana açar, gülümser) devam…',
          '(Parmaklarıyla senin göğsünde daire çizer) sıra bende 😏', 'Ellerinden kurtulmak istemiyorum ki 🥵'],
        meh: ['(Hafifçe gülümser ama elini çeker)', 'Yavaş ol 🙂', 'Henüz o kadar tanımıyoruz 😅', '(Elini beline değil, eline alır) şimdilik böyle 🙂', 'Hmm… bir şarkı daha, sonra bakarız 😏',
          '(Bir adım geri çekilir, ama gülümsüyor)', 'Elin hızlı, dilin yavaş 😄', 'Dans ederken olur, başka yerde değil 🙃'],
        bad: ['Ellerini çek lütfen!', 'Ne yaptığını sanıyorsun? 😠', '(Elini sertçe iter) dokunma bana!', 'Güvenliği mi çağırayım?', 'Seni tanımıyorum bile! 😡', '(Elindeki içkiyi üstüne döker) 🍸😤',
          'Bir daha dokunursan tokadı yersin.', 'Ayy, hiç hoş değil. Uzak dur.'] } },
    { k: 'crude', ic: '😈', t: 'Açık konuş', tone: 'kaba', g: 16, need: 55,
      me: ['Açık konuşayım: seni şu an çok istiyorum', 'Bu elbisenin altında ne var merak ediyorum 😈', 'Bu gece seninle sabahlamak istiyorum', 'Bütün gece seni nasıl soyacağımı düşündüm', 'Dudaklarını tatmak istiyorum, hem de şimdi',
        'Seni duvara yaslayıp öpmek istiyorum', 'Sesini yatakta duymak istiyorum 😏', 'Tuvalette beş dakika… ne dersin? 😈', 'Altına bir şey giydin mi yoksa? 👀', 'Bu gece seni yorgun düşürmek istiyorum'],
      r: { good: ['Ben de… ama bunu yüksek sesle söyleme 😈', 'Merak ediyorsan… belki görürsün 😏', '(Dudağını ısırır) öyle mi? 🔥', 'Giymedim. Şimdi ne yapacaksın? 😈', 'Sus… yoksa burada kendimi tutamam 🥵',
          'Ben de seni düşünüyordum, itiraf ediyorum 🙈', '(Kulağına) sesimi duymak için sabretmen lazım… ama değecek 😏', 'Duvar mı? Ben yatağı tercih ederim 😘', 'Beni yorgun düşürmek mi? Önce sen dayan bakalım 😈',
          'Bu kadar dobra olman hoşuma gitti 🔥', '(Bacağını bacağına sürter) devam et, dinliyorum 😏', 'Beş dakika az gelir bana 😈'],
        meh: ['Vay… dobrasın.', 'Biraz yavaş, daha gece başı 😅', 'Hmm, önce bir içki daha 😏', 'Söylemesi kolay… göreceğiz 🙂', 'Yüzün kızarmadan bunu nasıl söyledin? 😄',
          'Bu kadar acele etme, gece uzun 🙃', 'İlginç bir teklif… düşüneceğim 😏', 'Tuvalet mi? Hiç romantik değil 😅'],
        bad: ['İğrençsin.', 'Benimle böyle konuşamazsın! 😡', 'Ne sandın beni sen?', 'Kaba ve sıkıcı. Hoşça kal.', '(Yüzüne şaşkınca bakar) ciddi misin? Hayır.', 'Bunu her kıza mı söylüyorsun? Çok ucuz.',
          '(Arkadaşına döner) kızlar, gidiyoruz.', 'Terbiyesiz! 😠'] } }
  ];
  // kişilik → ton çarpanı (yoksa 1; eksi = ters teper)
  const PT_PERS = {
    'Neşeli': { komik: 1.5, cesur: 1.2 }, 'Utangaç': { cesur: .3, kaba: -1, kibar: 1.4, romantik: 1.2 }, 'Alaycı': { komik: 1.5, romantik: .5, kibir: -.5 },
    'Soğuk': { kibar: .6, ilgi: .6, romantik: .4, komik: .5, cesur: .6, kaba: -1, comert: 1 }, 'Flörtöz': { cesur: 1.6, kaba: 1, romantik: 1.2 }, 'Romantik': { romantik: 1.8, kaba: -1.2 },
    'Kıskanç': { romantik: 1.3, ilgi: 1.2 }, 'Asi': { cesur: 1.5, kibar: .7, kaba: .8, kibir: -.6 }, 'Sakin': { kibar: 1.3, ilgi: 1.2, cesur: .7 }, 'Gergin': { kaba: -1.2, komik: 1.3, cesur: .6 },
    'Meraklı': { ilgi: 1.6, komik: 1.2 }, 'Gizemli': { ilgi: .6, cesur: 1.1 }, 'Dürüst': { kibir: -1, kibar: 1.2 }, 'Sadık': { kibar: .8, romantik: .7, cesur: .5, kaba: -1.5 },
    'İnatçı': { kibir: -.5, cesur: .8 }, 'Şımarık': { comert: 1.8, kibir: 1.3 }, 'Olgun': { komik: .8, kaba: -1, ilgi: 1.4 }, 'Çocuksu': { komik: 1.6, cesur: 1.2 },
    'Kibirli': { comert: 1.4, romantik: 1.3, kibir: -.5 }, 'Alçakgönüllü': { kibir: -1.2, kibar: 1.3 }, 'Duygusal': { romantik: 1.6, ilgi: 1.3 }, 'Mantıklı': { ilgi: 1.3, kaba: -.8 },
    'Komik': { komik: 1.8 }, 'Ciddi': { komik: .4, ilgi: 1.3 }, 'Korumacı': { kibar: 1.2 }, 'Manipülatif': { comert: 1.5, kibir: 1.2 }, 'Güvensiz': { romantik: 1.5, kaba: -1.2 }, 'Özgüvenli': { cesur: 1.5, kibar: .8 },
    'Anaç': { kibar: 1.5, romantik: 1.3, kaba: -1.2, ilgi: 1.2 }
  };
  // 🏠 eve gitme teklifine kişiliğin etkisi
  const PT_HOME = { 'Flörtöz': .2, 'Asi': .1, 'Özgüvenli': .1, 'Çocuksu': .05, 'Utangaç': -.15, 'Soğuk': -.15, 'Sadık': -.25, 'Ciddi': -.1, 'Olgun': -.05, 'Romantik': -.1, 'Güvensiz': -.05, 'Mantıklı': -.05, 'Anaç': .05 };
  const PT_YES = ['Ben de tam bunu düşünüyordum… hadi çıkalım 😏', 'Benim ev yakın, taksi çağır 🚕', 'Tamam… ama sadece bir içki için, söz mü? 😉', 'Ceketimi alayım, kapıda buluşalım 🔥'];
  const PT_SOFT = ['Bu gece olmaz, ama numaramı al 😉', 'Daha yeni tanıştık… bana yaz, belki başka gece 💌', 'Acele etme… al numaramı, yarın ara 📱'];
  const PT_NO = ['Hayır, teşekkürler.', 'Ne? Hayır! Ben gidiyorum.', 'Seni yanlış anlamışım galiba. İyi geceler.', 'O kadar kolay biri değilim.'];
  const PT_BORED = ['Benim arkadaşlarımın yanına dönmem lazım.', 'Neyse… ben biraz dans edeceğim, görüşürüz.', 'Sıkıldım, iyi eğlenceler.'];
  const PT_GREET = ['Evime hoş geldin 😏 ayakkabılarını çıkarabilirsin…', 'Kusura bakma biraz dağınık… bir içki daha ister misin? 🍷', 'Sonunda yalnızız… partide bütün gece sana bakıyordum 😈', 'Müziği açayım mı, yoksa sessizlik mi? 😏'];
  const PT_VENUES = ['Neon Club', 'Velvet Lounge', 'Sky Roof', 'Red Room', 'Bass Hall', 'Moonlight Terrace', 'Club Carmen', 'Halloween Night', 'Kostüm Partisi'];
  /* 🎭 Kostüm partisi: herkes bir rol kostümüyle (RP_ROLES); beraber çıkınca ya da zarda kazanınca sohbet o rolle, kostümüyle başlar */
  const PT_COS = PT_VENUES.indexOf('Kostüm Partisi');
  const ptIsCos = n => n % PT_VENUES.length === PT_COS;
  const ptCosRole = (c, n) => cmPick({ id: fnRid(c) + n }, 'cos', RP_ROLES);
  function ptCosStart(ch, t, n, ts) {
    const r = ptCosRole(ch, n), e = fantEvByKey(r[0]);
    if (!e) return msgsOf(t).push({ id: Store.uid(), from: 'her', ts, text: pick(PT_GREET) });
    wearCos(ch, e);
    rpBegin(t, e, ts);
    const cos = clItem(outfitOf(ch).elbise);
    msgsOf(t).push({ id: Store.uid(), from: 'her', ts: ts + 1, text: [r[4], cos && cos.fant === r[0] ? pickOne(cos.t) : ''].filter(Boolean).join(' ') });
  }
