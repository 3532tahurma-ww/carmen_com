  /* 😣 acı / rahatlık (karakter parametresi "Acı"): dar karakterde büyük boyut (söylediğin santim ≥ 18), anal, Virgo ve sert Mode artırır;
   * Gentle, Foreplay ve Eat azaltır; 🕰️ her saat başı −10 */
  const painParam = () => (allParams().find(p => p.who !== 'me' && String(p.label).toLocaleLowerCase('tr') === 'acı') || {}).id;
  function painDelta(e, ch) {
    const low = s => String(s || '').toLocaleLowerCase('tr'), t = low(e.title), cat = low(catOfEv(e).label), tags = (e.tags || []).map(low), n = +S().user.size || 0;
    if (cat === 'cumming' || cat === 'cumming size' || cat === 'lactation') return 0;
    let d = 0;
    if (cat === 'mode') d += /rough|brutal/.test(t) ? 10 : /assertive|ağlatmalı/.test(t) ? 6 : /gentle/.test(t) ? -14 : /passionate/.test(t) ? -4 : 0;
    if (cat === 'foreplay') d -= 6;
    if (cat === 'eat') d -= 4;
    if (tags.includes('vajinal')) {
      const p = low(traitVal(ch, 'Pussy Size'));
      if (/tight/.test(p)) d += 4 + (n >= 18 ? 6 : 0) + (/very|extremely/.test(p) ? 3 : 0);
      if (traitVal(ch, 'Experience') === 'Virgo') d += 6;
    }
    if (tags.includes('anal')) d += 4 + (/tight/.test(low(traitVal(ch, 'Anal Size'))) ? 5 + (n >= 18 ? 4 : 0) : 0) + (/rough/.test(t) ? 5 : 0);
    return d;
  }
  /* 📍 mekana göre: sohbetin son mekan kartından (araba, duş, sinema…) bot cevapları ve pozisyon kısıtları.
   * block: olamayacak pozisyonlar · allow: sadece bunlar olabilir (kalabalık yerler) */
  const PLACE_KEY = { araba: 'araba', garaj: 'araba', banyo: 'dus', mutfak: 'mutfak', yatak: 'yatak', 'onun-evi': 'yatak', 'senin-evin': 'yatak', misafir: 'yatak', 'cati-kati': 'yatak',
    salon: 'koltuk', 'ev-sinema': 'koltuk', somine: 'somine', 'dag-evi': 'somine', balkon: 'balkon', teras: 'balkon', cati: 'balkon', sahil: 'sahil', tatil: 'sahil', yazlik: 'sahil',
    sinema: 'sinema', bar: 'bar', konser: 'bar', dans: 'bar', 'ev-partisi': 'parti', kamp: 'kamp', piknik: 'doga', park: 'doga', bahce: 'doga', vapur: 'vapur', kampus: 'ofis', is: 'ofis', calisma: 'ofis',
    kafe: 'kafe', restoran: 'kafe', kitapci: 'kafe', alisveris: 'kabin', giyinme: 'kabin', kilise: 'kilise', tuvalet: 'tuvalet', spor: 'spor', 'masaj-salonu': 'masaj', 'muayene-odasi': 'klinik',
    'perili-ev': 'perili', 'misir-labirenti': 'labirent', 'kostum-partisi': 'kostum', 'mezarlik-araba': 'mezarlik' };
  const PLACE_RULES = {
    araba: { icon: '🚗', block: ['standing', 'full nelson', 'standing doggy', 'standing anal', 'ondesk'], why: 'Arabada ayağa kalkacak yer yok' },
    mezarlik: { icon: '🪦', block: ['standing', 'full nelson', 'standing doggy', 'standing anal', 'ondesk', 'vampire bite', 'tombstone', 'shoulder mark', 'blood bath', 'milk bath'], why: 'Arabada ayağa kalkacak yer yok' },
    dus: { icon: '🚿', block: ['missionary', 'spooning', 'spooning anal', 'ondesk', 'lap sex', '69', 'facesitting'], why: 'Duşta uzanacak yer yok' },
    kabin: { icon: '👗', block: ['missionary', 'spooning', 'spooning anal', 'full nelson', 'ondesk', '69', 'facesitting'], why: 'Kabin çok dar' },
    bar: { icon: '🍸', block: ['missionary', 'spooning', 'spooning anal', '69', 'facesitting', 'full nelson'], why: 'Barın tuvaletinde yatacak yer yok' },
    sinema: { icon: '🎬', allow: ['kissing', 'lap kissing', 'front hugging', 'back hugging', 'show tits', 'handjob', 'blowjob', 'masturbation'], why: 'Sinemada herkes var, ancak gizlice' },
    kafe: { icon: '☕', allow: ['kissing', 'front hugging', 'back hugging', 'show tits', 'footjob', 'handjob'], why: 'Kafede ancak masanın altından' },
    vapur: { icon: '⛴️', allow: ['kissing', 'lap kissing', 'front hugging', 'back hugging', 'handjob'], why: 'Vapurda insanlar var' }
  };
  const placeBlock = (key, e) => {
    const r = PLACE_RULES[key];
    // mekânın kendi kategorisindeki olaylar (bar / sinema etiketi) hep serbest
    if (!r || !isPosEv(e) || (e.tags || []).some(x => lowTag(x) === key || (key === 'kafe' && ['restoran', 'kitap'].includes(lowTag(x))))) return '';
    const t = String(e.title).toLocaleLowerCase('tr');
    return (r.allow ? !r.allow.includes(t) : r.block.includes(t)) ? `${r.icon} ${r.why}` : '';
  };
  // 🔔 kısa efekt sesleri (Web Audio, dosya yok): eşleşme, orgazm, hamilelik, doğum; 📖 sayfa çevirme ayrıca açılır
  const sfxOn = v => { try { if (v != null) localStorage.setItem('amor-stories:sfx', v ? '1' : '0'); return localStorage.getItem('amor-stories:sfx') !== '0'; } catch (e) { return true; } };
  const pageSfxOn = v => { try { if (v != null) localStorage.setItem('amor-stories:booksfx', v ? '1' : '0'); return localStorage.getItem('amor-stories:booksfx') === '1'; } catch (e) { return false; } };
  // 💥 Ses efektleri eklentisi (ayrı aç/kapa): pozisyonda ten tene çarpma ('slap'), boşalmada kıvamlı fışkırma ('cum')
  const sexSfxOn = v => { try { if (v != null) localStorage.setItem('amor-stories:sexsfx', v ? '1' : '0'); return localStorage.getItem('amor-stories:sexsfx') !== '0'; } catch (e) { return true; } };
  const SEX_SFX = ['slap', 'cum'];
  let sfxCtx = null;
  function sfx(kind, opt = {}) {
    // opt.force: 🎧 Ben → Ayarlar'daki ses denemesi kapalı sesi de çalar
    if (!opt.force && (kind === 'page' ? !pageSfxOn() : SEX_SFX.includes(kind) ? !sexSfxOn() : !sfxOn())) return;
    try {
      sfxCtx = sfxCtx || new (window.AudioContext || window.webkitAudioContext)();
      const a = sfxCtx, t = a.currentTime;
      if (a.state !== 'running') a.resume();
      const noise = sec => { const n = Math.floor(a.sampleRate * sec), buf = a.createBuffer(1, n, a.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; return buf; };
      if (kind === 'slap') {
        // ten tene çarpma: kısa, boğuk gürültü patlaması + alçak "tok" vuruş; opt.n vuruş, opt.gap aralık (sert Mode'da hızlı)
        const n = opt.n || 4, gap = opt.gap || .42;
        for (let k = 0; k < n; k++) {
          const st = t + k * gap + Math.random() * .04, vol = (opt.vol || .55) * (.8 + Math.random() * .3);
          const s = a.createBufferSource(), fl = a.createBiquadFilter(), g = a.createGain();
          s.buffer = noise(.12); fl.type = 'bandpass'; fl.frequency.value = 1100 + Math.random() * 500; fl.Q.value = .9;
          g.gain.setValueAtTime(.0001, st); g.gain.exponentialRampToValueAtTime(vol, st + .004); g.gain.exponentialRampToValueAtTime(.0001, st + .09);
          s.connect(fl); fl.connect(g); g.connect(a.destination); s.start(st); s.stop(st + .13);
          const o = a.createOscillator(), og = a.createGain();
          o.frequency.setValueAtTime(140, st); o.frequency.exponentialRampToValueAtTime(55, st + .08);
          og.gain.setValueAtTime(.0001, st); og.gain.exponentialRampToValueAtTime(vol * .7, st + .005); og.gain.exponentialRampToValueAtTime(.0001, st + .1);
          o.connect(og); og.connect(a.destination); o.start(st); o.stop(st + .12);
        }
        return;
      }
      if (kind === 'cum') {
        // kıvamlı fışkırma: birden gelen, aşağı kayan ıslak gürültü atımları (her biri daha zayıf) + alçak "lop" sesi
        [[0, .32, .6], [.36, .26, .45], [.66, .22, .32], [.92, .18, .2]].forEach(([s0, d, vol]) => {
          const st = t + s0, s = a.createBufferSource(), fl = a.createBiquadFilter(), g = a.createGain();
          s.buffer = noise(d + .05); fl.type = 'bandpass'; fl.Q.value = 2.5;
          fl.frequency.setValueAtTime(1400, st); fl.frequency.exponentialRampToValueAtTime(260, st + d);
          g.gain.setValueAtTime(.0001, st); g.gain.exponentialRampToValueAtTime(vol, st + .015); g.gain.exponentialRampToValueAtTime(.0001, st + d);
          s.connect(fl); fl.connect(g); g.connect(a.destination); s.start(st); s.stop(st + d + .05);
          const o = a.createOscillator(), og = a.createGain();
          o.type = 'sine'; o.frequency.setValueAtTime(240, st); o.frequency.exponentialRampToValueAtTime(70, st + d * .8);
          og.gain.setValueAtTime(.0001, st); og.gain.exponentialRampToValueAtTime(vol * .5, st + .02); og.gain.exponentialRampToValueAtTime(.0001, st + d * .8);
          o.connect(og); og.connect(a.destination); o.start(st); o.stop(st + d);
        });
        return;
      }
      if (kind === 'page') {
        // kağıt hışırtısı: süzülmüş, sönen gürültü
        const n = Math.floor(a.sampleRate * .32), buf = a.createBuffer(1, n, a.sampleRate), d = buf.getChannelData(0);
        for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 1.6) * (.4 + .6 * Math.abs(Math.sin(i / n * 9)));
        const s = a.createBufferSource(), fl = a.createBiquadFilter(), g = a.createGain();
        fl.type = 'bandpass'; fl.frequency.value = 2600; fl.Q.value = .7; g.gain.value = .5;
        s.buffer = buf; s.connect(fl); fl.connect(g); g.connect(a.destination); s.start();
        return;
      }
      const tone = (f, s, d, type = 'sine', vol = .16) => {
        const o = a.createOscillator(), g = a.createGain();
        o.type = type; o.frequency.setValueAtTime(f, t + s);
        g.gain.setValueAtTime(.0001, t + s); g.gain.exponentialRampToValueAtTime(vol, t + s + .02); g.gain.exponentialRampToValueAtTime(.0001, t + s + d);
        o.connect(g); g.connect(a.destination); o.start(t + s); o.stop(t + s + d + .05);
      };
      ({ match: [[660, 0, .18], [880, .12, .22], [1320, .24, .4]], orgasm: [[523, 0, .3], [659, .1, .3], [784, .2, .35], [1047, .32, .6]],
        preg: [[784, 0, .35, 'triangle'], [988, .18, .35, 'triangle'], [1175, .36, .7, 'triangle']], baby: [[1047, 0, .2], [1319, .15, .2], [1568, .3, .2], [2093, .45, .7]],
        lock: [[440, 0, .1, 'square', .05]] }[kind] || []).forEach(x => tone(...x));
    } catch (e) { /* ses yok */ }
  }
  function fertAdjust(outs, chars) {
    const pr = (outs || []).filter(isPreg);
    if (!pr.length || (!charFields().some(f => f.id === FERT_ID) && !(chars || []).some(isTransF))) return outs;
    // 🩸 döngüdeki gün doğurganlığı çarpar (riskli gün ×1,8, regl ×0,15); ⚧♀ trans kadın 0
    const vals = (chars || []).map(c => { if (isTransF(c)) return 0; const v = (c.fields || {})[FERT_ID]; return Math.min(100, (v === '' || v == null ? 50 : +v) * CYCLE[cyclePhase(c)].mul); });
    const fert = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 50;
    const adj = new Map(pr.map(o => [o, Math.min(100, (+o.pct || 0) * fert / 50)]));
    let after = [...adj.values()].reduce((a, b) => a + b, 0);
    if (after > 100) { const k = 100 / after; adj.forEach((v, o) => adj.set(o, v * k)); after = 100; }
    const before = pr.reduce((n, o) => n + (+o.pct || 0), 0), rest = outs.filter(o => !adj.has(o)), restSum = rest.reduce((n, o) => n + (+o.pct || 0), 0);
    const restTarget = Math.max(0, Math.min(100, before + restSum) - after), r1 = x => Math.round(x * 10) / 10;
    return outs.map(o => adj.has(o) ? { ...o, pct: r1(adj.get(o)), fert: Math.round(fert) } : restSum ? { ...o, pct: r1((+o.pct || 0) * restTarget / restSum) } : o);
  }
  // 🎲 yüzdelere göre bir sonuç seç (toplam 100'den azsa kalan yüzde: sonuç yok)
  function rollOutcome(outs) {
    let r = Math.random() * 100;
    for (const o of outs || []) { if ((r -= +o.pct || 0) < 0) return o; }
    return null;
  }

  /* 📈 Sonuçların değiştirdiği parametreler: karakterin sayı / kaydırıcı / tek seçim alanları (🧩) ve tek seçimli özellik grupları
   * (ör. Experience). Sonuç: effects [{ p: 'f:<alan id>' | 't:<grup id>', d: +1 }] ya da sonuç metninde özel kelime:
   * {+Experience}, {-Güven}, {+5 Güven} (sohbette görünmez, sadece uygulanır) */
  // 📊 parametreler (Monia → 🎲 Sebep-sonuç): karakterde c.params[id], yoksa başlangıç değeri
  const allParams = () => MO().params || (Stories.SYSTEM || {}).params || MD.params || [];
  const paramVal = (c, p) => { const v = (c.params || {})[p.id]; return v == null || v === '' ? +p.start || 0 : +v; };
  // who: 'me' → senin değerin (S().user.params, ör. Zevk eşiği); yoksa her karakterin kendi değeri
  const isMine = p => !!(p && p.prm && p.prm.who === 'me');
  const paramsOf = who => allParams().filter(p => (p.who === 'me') === (who === 'me'));
  const pvBars = (c, who) => paramsOf(who).map(p => { const v = paramVal(c, p), lo = +p.min || 0, hi = p.max === '' || p.max == null ? 100 : +p.max; return `<span class="pv-bar" title="${esc(p.label)}: ${v}"><small>${esc(p.icon || '📊')}</small><i style="--w:${Math.max(0, Math.min(100, Math.round((v - lo) / ((hi - lo) || 1) * 100)))}%"></i><b>${v}</b></span>`; }).join('');
  // 🤖 bot kuralları (js/data/bot-rules.js) ve onlara bağlı sonuçlar (Sebep-sonuç → 🤖)
  const botRules = () => (Stories.BOT_RULES || {}).rules || [];
  const botOutsOf = id => (MO().botOuts || (Stories.SYSTEM || {}).botOuts || {})[id] || [];
  // 🔗 ortak sonuçlar: birden çok olay aynı sonuç listesini kullanır (MO().sharedOuts [{ id, title, evs: [olay id], outs }]); olayın kendi sonuçlarının yerine geçer
  const sharedOuts = () => MO().sharedOuts || (Stories.SYSTEM || {}).sharedOuts || [];
  // 🏷️ etikete göre ortak sonuç: g.tags olayın kendi etiketiyle, g.ctags kategorisinin etiketiyle eşleşir (büyük/küçük harf fark etmez)
  const lowTag = x => String(x).toLocaleLowerCase('tr');
  // 🏖️ mekân etiketi → [etiket, kesinti havuzu (FANT_INTERRUPTS), kesinti olasılığı]
  const PLACE_INT = [['havuz', 'yerhavuz', .2], ['araba', 'yeraraba', .15], ['asansör', 'yerasansor', .2], ['kamp', 'yerkamp', .1], ['plaj', 'yerplaj', .15], ['ofis', 'yerofis', .2], ['otel', 'yerotel', .1], ['okul', 'yerokul', .2],
    ['spor', 'yerspor', .15], ['bar', 'yerbar', .15], ['sinema', 'yersinema', .2], ['doğa', 'yerdoga', .15], ['restoran', 'yerrestoran', .2], ['çatı', 'yercati', .15],
    ['kitap', 'yerkitap', .2], ['lunapark', 'yerlunapark', .15], ['perili', 'yerperili', .2], ['sokak', 'yersokak', .15], ['masaj', 'yermasaj', .15], ['tedavi', 'yerklinik', .15],
    ['merdiven', 'yermerdiven', .1], ['çamaşır', 'yercamasir', .1], ['balkon', 'yerbalkon', .2]];
  // 👀 yakalanma riski olan mekân etiketleri → [etiket, kesinti havuzu, bildirim adı] (renderChat riskStep; 70 / 100 eşiğinde kesinti)
  const RISK_TAG = [['sinema', 'yersinema', '🎬 sinema'], ['bar', 'yerbar', '🍸 bar'], ['kilise', 'yerkilise', '⛪ kilise'], ['restoran', 'yerrestoran', '🍽️ restoran'], ['kitap', 'yerkitap', '📚 kitaplık']];
  // 📳 vibratör kademeleri (renderChat eventMessages, th.vib): 1–5
  const VIB_LV = ['kapalı', 'hafif titreşim', 'düzenli vızıltı', 'dalga dalga', 'güçlü', 'en yüksek'];
  // 📳 kademe cevabı: bot kuralı "=durum =vib<N>" (kişilik varyantı önce, stLine), yoksa bu yedek havuz; th.vibSay → sonraki cevabın başına
  const VIB_SAY = [[], ['Hmm… gıdıklıyor 😏', 'Bu kadar mı? 😌'], ['Ahh… şimdi hissediyorum 😳', 'Düzenli… çok düzenli 🥵'],
    ['Dalga dalga geliyor… ahh 😩', 'Bacaklarım titremeye başladı 😳'], ['Çok güçlü! Ahhh 😩', 'Dur… hayır durma 🥵'], ['En yüksekte! Dayanamıyorum ahhhh 😵‍💫', 'Geliyorum… geliyorum! 💥']];
  // 🤱 Nursing olayı id → [kesinti havuzu (FANT_INTERRUPTS), olasılık]; _ = diğer Nursing olayları
  const NURSE_INT = { mvnu14cover: ['nuortu', .3], mvnu10night: ['nugece', .2], mvnu18morning: ['nusabah', .2], _: ['nugenel', .06] };
  const sharedByTag = (g, e) => {
    const et = (e.tags || []).map(lowTag), cat = moCats().find(c => c.id === (e.cat || 'mine')) || {}, ct = (cat.tags || []).map(lowTag);
    return (g.tags || []).some(t => et.includes(lowTag(t))) || (g.ctags || []).some(t => ct.includes(lowTag(t)));
  };
  // sıra: olayı adıyla seçmiş ortak sonuç → olayın kendi sonuçları → etiketiyle eşleşen ortak sonuç
  const sharedOf = e => {
    const ids = [e.id, e.src, e.base].filter(Boolean);
    return sharedOuts().find(g => (g.evs || []).some(x => ids.includes(x))) || ((e.outcomes || []).length ? null : sharedOuts().find(g => sharedByTag(g, e))) || null;
  };
  // ⚡ eşik olayları: { id, p: parametre, op: '>=' | '<=', v: sınır, ev: olay } — değer sınırı geçince olay sıraya girer
  const allTriggers = () => MO().triggers || (Stories.SYSTEM || {}).triggers || [];
  /* 🎚️ Değere göre olay (Sebep-sonuç → 🎚️; MO().bandRules): bir kategorideki olay olunca, parametrenin o anki değerine göre
   * aralığı tutan olay ardından gelir. { id, when: kategori id | 'tag:<olay etiketi>', p: parametre, bands: [{ ev, min, max }] }
   * Değer olay olmadan önceki haliyle okunur (ör. Cumming'den önceki 💦 Cum → miktar) */
  const bandRules = () => (S().monia || {}).bandRules || (Stories.SYSTEM || {}).bandRules || [];
  // milk: 🐮 Cow Girl sürüyor → 🍼 Süt bandı hamile şartı olmadan da gelir
  function bandPicks(e, charIds, milk) {
    if (!e) return [];
    const ps = evParams(), all = allEvents(), out = [];
    bandRules().forEach(r => {
      const w = String(r.when || '');
      if (w.startsWith('tag:') ? !(e.tags || []).some(t => lowTag(t) === lowTag(w.slice(4))) : w !== (e.cat || 'mine')) return;
      const p = ps.find(x => x.id === r.p);
      if (!p || !p.prm) return;
      // 💧 damla boşalma (o gevşetti): miktarı olayın kendisi anlatır, 💦 Cum bandı gelmez
      if (lowTag(p.prm.label) === 'cum' && isDamla(e)) return;
      const ch = isMine(p) ? S().user : byId(charIds[0]);
      if (!ch) return;
      // 🔘 şart: karakterin aç/kapa durumu açıksa (ör. Hamile ise süt)
      if (r.if && !(milk && lowTag(p.prm.label) === 'süt')) { const who = byId(charIds[0]); if (!who || !(who.fields || {})[String(r.if).slice(2)]) return; }
      const v = paramVal(ch, p.prm), b = (r.bands || []).find(x => v >= +x.min && v <= +x.max), ev = b && all.find(x => x.id === b.ev);
      if (ev) out.push(ev);
    });
    return out;
  }
  /* 🕰️ Sohbet saati (Sebep-sonuç → 🕰️ Saat; MO().clock): sohbet başlangıç saatinde başlar, her mesajda step dakika ilerler.
   * rules: [{ id, every: 'msg' | 'hour' | 'at', from: 'SS:DD', to: 'SS:DD', p: parametre, d }] — msg: aralıktaki her mesajda,
   * hour: aralıktaki her saat başında, at: saat "from" olunca (günde bir kez) */
  const CLOCK_DEF = { on: true, start: '20:00', step: 5, rules: [] };
  const clockCfg = () => Object.assign({}, CLOCK_DEF, (S().monia || {}).clock || (Stories.SYSTEM || {}).clock || {});
  const hm = s => { const m = /^(\d{1,2}):(\d{2})/.exec(String(s || '')); return m ? (+m[1] % 24) * 60 + Math.min(59, +m[2]) : 0; };
  const hmText = min => { const d = ((min % 1440) + 1440) % 1440; return `${String(Math.floor(d / 60)).padStart(2, '0')}:${String(d % 60).padStart(2, '0')}`; };
  // aralık gece yarısını geçebilir (22:00 – 02:00); başı ve sonu aynıysa bütün gün
  const inWin = (min, from, to) => { const x = ((min % 1440) + 1440) % 1440, a = hm(from), b = hm(to); return a === b || (a < b ? x >= a && x < b : x >= a || x < b); };
  const clockIcon = min => { const h = Math.floor((((min % 1440) + 1440) % 1440) / 60); return h < 6 || h >= 22 ? '🌙' : h < 11 ? '🌅' : h < 18 ? '☀️' : '🌆'; };
  const evParams = () => [
    ...allParams().map(p => ({ id: 'p:' + p.id, name: p.label, label: `${p.icon || '📊'} ${p.label}${p.who === 'me' ? ' 🙋' : ''}`, prm: p })),
    ...charFields().filter(f => ['number', 'range', 'choice', 'toggle'].includes(f.type)).map(f => ({ id: 'f:' + f.id, name: f.label, label: `${f.icon || '🧩'} ${f.label}`, f, bool: f.type === 'toggle' })),
    ...T.groups.filter(g => g.single).map(g => ({ id: 't:' + g.id, name: g.label.replace(/^[^\p{L}\p{N}]+/u, '').trim(), label: g.label, g }))
  ];
  const PARAM_WORD = /\{([+-])(\d*)\s*([^{}]+?)\}/g;
  function paramStep(ch, p, dlt) {
    const step = (list, cur) => {
      const i = list.indexOf(cur), j = Math.max(0, Math.min(list.length - 1, (i < 0 ? (dlt > 0 ? -1 : 0) : i) + dlt));
      return list.length ? list[j] : cur;
    };
    // 🔘 aç/kapa durum (ör. Hamile): artış → Evet, azalış → Hayır
    if (p.bool) {
      ch.fields = ch.fields || {};
      const cur = !!ch.fields[p.f.id], nx = dlt > 0;
      ch.fields[p.f.id] = nx;
      return [cur ? 'Evet' : 'Hayır', nx ? 'Evet' : 'Hayır'];
    }
    if (p.prm) {
      const pr = p.prm, cur = paramVal(ch, pr), lo = pr.min === '' || pr.min == null ? 0 : +pr.min, hi = pr.max === '' || pr.max == null ? 100 : +pr.max;
      const nx = Math.max(lo, Math.min(hi, cur + dlt));
      ch.params = { ...(ch.params || {}), [pr.id]: nx };
      return [String(cur), String(nx)];
    }
    if (p.g) {
      const cur = ch.traits.find(t => p.g.values.includes(t)), nx = step(p.g.values, cur);
      if (nx !== cur) ch.traits = ch.traits.filter(t => t !== cur).concat(nx);
      const lb = v => v ? p.g.items[p.g.values.indexOf(v)] : '';
      return [lb(cur), lb(nx)];
    }
    const f = p.f, has = x => x !== '' && x != null;
    ch.fields = ch.fields || {};
    const cur = ch.fields[f.id];
    let nx;
    if (f.type === 'choice') nx = step(f.options || [], cur);
    else {
      const lo = has(f.min) ? +f.min : f.type === 'range' ? 0 : -Infinity, hi = has(f.max) ? +f.max : f.type === 'range' ? 10 : Infinity;
      nx = Math.max(lo, Math.min(hi, (has(cur) ? +cur : f.type === 'range' ? lo : 0) + dlt));
    }
    ch.fields[f.id] = nx;
    return [has(cur) ? String(cur) : '', String(nx)];
  }
  /* ⚡ eşiğin hedefi (tr.ev): olay id → olay olur · 'oc:<olay id>' → olay olmadan 🎲 sonuçları seçilir ·
   * 'grp:<id>' → 🔗 ortak sonuç · 'one:<olay id | grp:id>|<sonuç id>' → 🎯 tek bir sonuç kesin olur.
   * Sonuç hedefleri sohbete olay gibi giden geçici bir olaya çevrilir (sonuçları, şartları, ↪ / ⚡ zinciriyle) */
  function trSource(src) {
    if (src.startsWith('grp:')) { const g = sharedOuts().find(x => x.id === src.slice(4)); return g ? { title: g.title || 'Ortak sonuç', icon: '🔗', outs: g.outs || [] } : null; }
    const e = allEvents().find(x => x.id === src);
    if (!e) return null;
    const sg = sharedOf(e);
    return { title: e.title, icon: '🎲', emojis: e.emojis || '', color: e.color, outs: sg ? sg.outs : e.outcomes || [] };
  }
  // 🎯 'match:<kategori id>': o kategoriden, şu anki pozisyonla (trPos) ortak olay etiketi taşıyan bir olay (ör. anal → Anal Creampie)
  let trPos = null, trCh = null;
  // 🎯 sadece bitiş yeri etiketleri eşleşir (vajinal, kalça…); 🎃 temalı olaylar (halloween / kan / slime / tedavi / mekânlar) ancak pozisyon da o temadaysa:
  // vanilla Doggy → Vaginal Creampie, Red Bath / Visible Creampie değil; Blood Bath → Red Bath Creampie da olabilir
  const EV_THEME = ['halloween', 'kan', 'slime', 'tedavi', 'boşalma', 'duş', 'sauna', 'bull', 'küvet', 'havuz', 'araba', 'asansör', 'kamp', 'mutfak', 'merdiven', 'çamaşır', 'balkon', 'kamera', 'plaj', 'ofis', 'otel', 'okul', 'kilise', 'spor', 'bar', 'sinema', 'doğa', 'restoran', 'çatı', 'kitap', 'lunapark', 'perili', 'sokak', 'masaj', 'üçlü', 'aldatma', 'hamile', 'süt', 'tıpa'];
  // bir kategorideki (ör. Cumming) şu anki pozisyona uyan olayların hepsi (trTarget 'match:' ve olay seçicinin 🎯 Şimdi satırı)
  function matchFinishes(catId, pos) {
    const tags = ((pos || {}).tags || []).map(lowTag), spot = tags.filter(t => !EV_THEME.includes(t));
    // e.after: bitiş sadece bu başlıklı pozisyonlardan sonra (Lotus Creampie ← Slow Lotus)
    const pt = lowTag((pos || {}).title || '');
    const hits = spot.length ? allEvents().filter(e => {
      const et = (e.tags || []).map(lowTag);
      return (e.cat || 'mine') === catId && et.some(t => spot.includes(t)) && et.every(t => !EV_THEME.includes(t) || t === 'boşalma' || tags.includes(t))
        && (!(e.after || []).length || e.after.some(a => lowTag(a) === pt));
    }) : [];
    // 🤰 hamilelik pozisyonundan sonra: varsa pozisyona özel bitiş, yoksa hamilelik bitişleri (genel Vaginal Creampie değil)
    // 🤰 hamile / 🍼 süt pozisyonları: kendi bitişleri (genel Vaginal Creampie değil)
    const th = tags.includes('hamile') ? 'hamile' : tags.includes('süt') ? 'süt' : '';
    if (!th) return hits;
    // karna / göğse bitişler (göğüs) vajinal / anal pozisyonla bölge paylaşmaz: bu pozisyonlardan sonra onlar da aday
    const aft = e => !(e.after || []).length || e.after.some(a => lowTag(a) === pt);
    const out = [...hits, ...allEvents().filter(e => (e.cat || 'mine') === catId && !hits.includes(e) && aft(e) && [th, 'boşalma', 'göğüs'].every(t => (e.tags || []).map(lowTag).includes(t)))];
    const own = out.filter(e => (e.after || []).length), hm = out.filter(e => (e.tags || []).map(lowTag).includes(th));
    return own.length ? own : hm.length ? hm : out;
  }
  // 💧 o gevşetti mi: 💥 Mode gentle, gevşeten pozisyon (RELAX_POS) ya da onun 🔥 Şehvet'i 30'un altında → damla boşalma olabilir
  const RELAX_POS = ['cheek release', 'thighs open', 'slow release', 'slow circles only', 'leg shake'];
  const relaxedNow = () => {
    if (lowTag(zevkCtx.mode) === 'gentle' || (trPos && RELAX_POS.includes(lowTag(trPos.title)))) return true;
    const sp = trCh && allParams().find(x => x.who !== 'me' && lowTag(x.label) === 'şehvet');
    return !!sp && +paramVal(trCh, sp) < 30;
  };
  // 🌊 gür kapısı (otomatik bitiş): Cum'u yetmeyen ya da kıyafeti üstünde olmayan (trCh, e.wear) bitişler düşer; Cum 90+ iken gür bitiş %50 (90) – %80 (100) ihtimalle öne geçer
  // 💧 damla bitişler sadece o gevşediyse aday; öyleyse %45 ihtimalle gür'ün de önüne geçer
  const cumPick = hits => {
    const v = myCumV(), relax = relaxedNow();
    const ok = hits.filter(e => { const m = cumMin(e); return (relax || !isDamla(e)) && (m == null || v >= m) && !(trCh && (wearBlock(trCh, e) || toyBlock(trCh, e) || persBlock(trCh, e) || hairBlock(trCh, e) || skinBlock(trCh, e) || originBlock(trCh, e) || trBlock(trCh, e) || sleepBlock(trCh, e))); });
    if (!ok.length) return hits;
    const dm = ok.filter(isDamla), rest = ok.filter(e => !isDamla(e));
    if (dm.length && (!rest.length || Math.random() < .45)) return dm;
    const gur = rest.filter(e => cumMin(e) != null);
    return gur.length && gur.length < rest.length && Math.random() < .5 + (v - 90) * .03 ? gur : rest;
  };
  function trTarget(id) {
    id = String(id || '');
    if (id.startsWith('match:')) {
      // 👩‍❤️‍👩 lezbiyen ilişkide Zevk eşiği → rastgele bir Lesbian Finish
      // e.after: o bitiş sadece bu sürtünme / kıyafetli olaylardan sonra; şu anki olaya uyan bitiş %70 öne geçer
      if (trCh && lesWith(trCh)) {
        const pt = lowTag((trPos || {}).title || ''), aft = e => (e.after || []).some(a => lowTag(a) === pt);
        const lf = allEvents().filter(e => e.cat === LES_FIN && !pregBlock(trCh, e) && (!(e.after || []).length || aft(e))), own = lf.filter(aft);
        return lf.length ? pickOne(own.length && Math.random() < .7 ? own : lf) : null;
      }
      // ↩️ Pull-Out sözü varken önden pozisyondan sonra %60 dışarı (`çekme` bitişleri; Late Pull-Out bunların %15'i)
      if (trPull && ((trPos || {}).tags || []).map(lowTag).includes('vajinal') && Math.random() < .6) {
        const pf = allEvents().filter(e => (e.cat || 'mine') === id.slice(6) && (e.tags || []).map(lowTag).includes('çekme'));
        const late = pf.filter(e => lowTag(e.title) === 'late pull-out'), rest = pf.filter(e => !late.includes(e));
        const pk = late.length && (!rest.length || Math.random() < .15) ? late : rest;
        if (pk.length) return pickOne(pk);
      }
      const hits = cumPick(matchFinishes(id.slice(6), trPos));
      return hits.length ? pickOne(hits) : null;
    }
    const fake = (s, title, outs) => ({ id: 'tr:' + id, title, text: `⚡ ${title}`, cat: 'mine', emojis: s.emojis || '', ...(s.color ? { color: s.color } : {}), outcomes: outs });
    if (id.startsWith('oc:') || id.startsWith('grp:')) { const s = trSource(id.startsWith('oc:') ? id.slice(3) : id); return s && s.outs.length ? fake(s, `${s.icon} ${s.title}`, s.outs) : null; }
    if (id.startsWith('one:')) {
      const k = id.lastIndexOf('|'), s = trSource(id.slice(4, k)), o = s && s.outs.find(x => x.id === id.slice(k + 1));
      return o ? fake(s, `🎯 ${s.title}`, [{ ...o, pct: 100 }]) : null;
    }
    return allEvents().find(e => e.id === id) || null;
  }
  /* 🎯 Pozisyon → bitiş kurulumu (bir kez, S().posSetup): pozisyonlara ve Cumming olaylarına "bitiş yeri" etiketi,
   * "event" kategorileri için 🥴 Zevk artıran ortak sonuç, Zevk eşiği → şu anki pozisyona uyan Cumming olayı + Zevk sıfırlanır.
   * Var olanı silmez; bulamadığını atlar */
  const POS_TAGS = {
    vajinal: ['Missionary', 'Cowgirl', 'Ondesk', 'Full Nelson', 'Doggy', 'Spooning', 'Standing', 'Lap Sex', 'Vaginal Creampie'],
    anal: ['Cowgirl Anal', 'Standing Anal', 'Rough Anal', 'Spooning Anal', 'Standing doggy', 'Anal Creampie'],
    oral: ['Blowjob', 'Deepthroat', 'Oral Sex', '69', 'Oral Creampie', 'Mouth Cumming', 'Face Cumming'],
    'göğüs': ['Titfuck', 'Reverse Titfuck', 'Tit Cumshot'],
    bacak: ['Footjob', 'Legjob', 'Leg Cumshot', 'Legs Creampie'],
    'kalça': ['Buttjob', 'Hotdogging', 'Ass Cumshot'],
    el: ['Handjob', 'Masturbation', 'Face Cumming'],
    kondom: ['Condom Buttjob', 'Condom Hotdogging', 'Condom Titfuck', 'Condom Handjob', 'Condom Legjob', 'Condom Cumshot']
  };
  // her "olay|etiket" çifti bir kez verilir (S().posTagged): sonradan eklenen olay da etiketlenir, sonradan sildiğin etiket geri gelmez
  function tagPositions() {
    const mo = S().monia, low = s => String(s || '').toLocaleLowerCase('tr').trim();
    if (!mo || !(mo.events || []).length) return 0;
    const done = new Set(S().posTagged || []);
    let n = 0;
    Object.entries(POS_TAGS).forEach(([tag, titles]) => titles.forEach(t => {
      const key = low(t) + '|' + tag, evs = mo.events.filter(e => low(e.title) === low(t));
      if (done.has(key) || !evs.length) return;
      evs.forEach(e => { if (!(e.tags || []).some(x => low(x) === tag)) { e.tags = [...(e.tags || []), tag]; n++; } });
      done.add(key);
    }));
    S().posTagged = [...done];
    return n;
  }
  function setupPositions() {
    const mo = S().monia;
    if (!mo) return;
    const low = s => String(s || '').toLocaleLowerCase('tr').trim();
    // ilk kurulumda verilmiş çiftler (sonradan eklenenler hariç) yapılmış sayılır
    if (S().posSetup && !S().posTagged) S().posTagged = Object.entries(POS_TAGS).flatMap(([tag, ts]) => ts.filter(t => !['Mouth Cumming', 'Face Cumming', 'Handjob', 'Masturbation'].includes(t)).map(t => low(t) + '|' + tag));
    if (S().posSetup) { const n = tagPositions(); if (n) { save(); setTimeout(() => notify(`🎯 ${n} olaya bitiş etiketi verildi`, '🎯'), 800); } return; }
    const zevk = allParams().find(p => low(p.label) === 'zevk'), cum = moCats().find(c => low(c.label) === 'cumming');
    if (!zevk || !cum || !(mo.events || []).length) return;
    const tagged = tagPositions();
    const pid = 'p:' + zevk.id;
    // 🔗 pozisyonlar Zevk'i artırır (kendi sonucu olmayan "event" kategorisi olayları)
    if (!sharedOuts().some(g => (g.ctags || []).includes(CHAT_TOP_TAG) && (g.outs || []).some(o => (o.effects || []).some(f => f.p === pid)))) {
      mo.sharedOuts = [...sharedOuts(), { id: Store.uid(), title: 'Pozisyon zevki', evs: [], ctags: [CHAT_TOP_TAG], outs: [
        { id: Store.uid(), text: '', pct: 60, effects: [{ p: pid, d: 4 }] },
        { id: Store.uid(), text: '', pct: 30, effects: [{ p: pid, d: 7 }] },
        { id: Store.uid(), text: '', pct: 10, effects: [{ p: pid, d: 10 }] }] }];
    }
    // ⚡ Zevk ≥ 80 → şu anki pozisyona uyan Cumming olayı, Zevk −100
    const trs = JSON.parse(JSON.stringify(allTriggers())), tr = trs.find(x => x.p === pid && (x.op || '>=') === '>=');
    const fx = [{ p: pid, d: -100 }];
    if (tr) { tr.ev = 'match:' + cum.id; tr.effects = [...(tr.effects || []).filter(f => f.p !== pid && !(f.p === 'p:' + ((allParams().find(p => low(p.label) === 'cum') || {}).id) && +f.d <= -100)), ...fx]; }
    else trs.push({ id: Store.uid(), p: pid, op: '>=', v: 80, ev: 'match:' + cum.id, effects: fx });
    mo.triggers = trs;
    S().posSetup = 1;
    save();
    setTimeout(() => notify(`🎯 Pozisyon → bitiş kuruldu · ${tagged} olaya etiket, Zevk eşiği güncellendi`, '🎯'), 800);
  }
  /* 💦 Cumming → miktar + meni yoğunluğu kurulumu (bir kez, S().cumSetup):
   * gerçekten boşalan Cumming olaylarına "boşalma" etiketi ve ⚡ olunca 🔁 Cumming sayısı +1 (kendi sonucu olana 💦 Cum −30),
   * Cumming ortak sonucundaki rastgele miktar olayı kaldırılır; 🎚️ miktar 💦 Cum'a, yoğunluk 🔁 Cumming sayısına göre gelir;
   * 🕰️ her saat başı 💦 Cum +10 ve 🔁 Cumming sayısı −1 (toparlanma). Var olanı silmez, bulamadığını atlar */
  const CUM_HOLD = ['Holding', 'Cock Ring', 'Hard Holding', 'Still Inside', 'Stop-Start', 'Tease & Deny', 'Hold Together'];
  const CUM_VOLUME = [['Watery Cumming', 0, 14], ['Low-volume Cumming', 15, 39], ['Normal Cumming', 40, 69], ['Thick White Cumming', 70, 89], ['High Sperm Cumming', 90, 100]];
  const CUM_SPERM = [['Hyper-concentrated (4/4)', 0, 0], ['Polyzoospermia (3/4)', 1, 1], ['Normozoospermia (2/4)', 2, 2], ['Oligospermia (1/4)', 3, 4], ['Azoospermia (0/4)', 5, 20]];
  function setupCumming() {
    const mo = S().monia;
    if (!mo || S().cumSetup || !(mo.events || []).length) return;
    const low = s => String(s || '').toLocaleLowerCase('tr').trim();
    const cumCat = moCats().find(c => low(c.label) === 'cumming'), cumP = allParams().find(p => low(p.label) === 'cum');
    if (!cumCat || !cumP) return;
    const byTitle = t => mo.events.find(e => low(e.title) === low(t));
    let cnt = allParams().find(p => low(p.label) === 'cumming sayısı');
    if (!cnt) { cnt = { id: 'u' + Store.uid(), icon: '🔁', label: 'Cumming sayısı', min: 0, max: 20, start: 0, who: 'me' }; mo.params = [...allParams(), cnt]; }
    const cid = 'p:' + cnt.id, cumId = 'p:' + cumP.id, TAG = 'boşalma';
    // gerçekten boşalan olaylar: etiket + sayaç (kendi sonucu varsa ortak sonuç uygulanmaz, 💦 Cum burada düşer)
    mo.events.filter(e => e.cat === cumCat.id && !CUM_HOLD.some(t => low(t) === low(e.title))).forEach(e => {
      if (!(e.tags || []).some(t => low(t) === TAG)) e.tags = [...(e.tags || []), TAG];
      const on = (e.onEffects || []).filter(f => f.p !== cid);
      on.push({ p: cid, d: 1 });
      if ((e.outcomes || []).length && !on.some(f => f.p === cumId)) on.push({ p: cumId, d: -30 });
      e.onEffects = on;
    });
    // Cumming ortak sonucu: miktar olayı artık 🎚️ ile seçilir
    const sizeIds = new Set([...CUM_VOLUME, ...CUM_SPERM].map(([t]) => (byTitle(t) || {}).id).filter(Boolean));
    mo.sharedOuts = sharedOuts().map(g => (g.ctags || []).includes('result') ? { ...g, outs: (g.outs || []).map(o => sizeIds.has(o.next) ? { ...o, next: '' } : o) } : g);
    const bands = list => list.map(([t, min, max]) => ({ ev: (byTitle(t) || {}).id, min, max })).filter(b => b.ev);
    const vol = bands(CUM_VOLUME), sperm = bands(CUM_SPERM);
    mo.bandRules = [...bandRules(),
      ...(vol.length ? [{ id: Store.uid(), when: 'tag:' + TAG, p: cumId, bands: vol }] : []),
      ...(sperm.length ? [{ id: Store.uid(), when: 'tag:' + TAG, p: cid, bands: sperm }] : [])];
    const ck = clockCfg();
    mo.clock = { ...ck, rules: [...(ck.rules || []),
      { id: Store.uid(), every: 'hour', from: '00:00', to: '00:00', p: cumId, d: 10 },
      { id: Store.uid(), every: 'hour', from: '00:00', to: '00:00', p: cid, d: -1 }] };
    S().cumSetup = 1;
    save();
    setTimeout(() => notify('💦 Cumming → miktar ve meni yoğunluğu kuruldu (Sebep-Sonuç → 🎚️)', '💦'), 1600);
  }
  /* 💧 Pre-cumming (bir kez, S().preSetup): Zevk biraz artınca ön sıvı — ⚡ Zevk ≥ 25 / 45 / 65 → Low-volume / Normal / High-volume Pre-cumming
   * (boşalma eşiği 80'den önce; her biri yükselirken bir kez, Zevk'e dokunmaz). Var olan aynı hedefli eşik varsa eklemez */
  const PRE_CUM = [['Low-volume Pre-cumming', 25], ['Normal Pre-cumming', 45], ['High-volume Pre-cumming', 65]];
  function setupPreCum() {
    const mo = S().monia;
    if (!mo || S().preSetup || !(mo.events || []).length) return;
    const low = s => String(s || '').toLocaleLowerCase('tr').trim();
    const zevk = allParams().find(p => low(p.label) === 'zevk');
    if (!zevk) return;
    const pid = 'p:' + zevk.id, trs = JSON.parse(JSON.stringify(allTriggers()));
    let n = 0;
    PRE_CUM.forEach(([t, v]) => {
      const e = mo.events.find(x => low(x.title) === low(t));
      if (!e || trs.some(x => x.ev === e.id)) return;
      trs.push({ id: Store.uid(), p: pid, op: '>=', v, ev: e.id, effects: [] });
      n++;
    });
    mo.triggers = trs;
    S().preSetup = 1;
    save();
    if (n) setTimeout(() => notify(`💧 Zevk artınca ön sıvı: ${n} eşik eklendi (Sebep-Sonuç → ⚡)`, '💧'), 2000);
  }
  /* 🫙 Biriktirme (bir kez, S().cumHold1): engelleme (CUM_HOLD) olayları ⚡ olunca 💦 Cum +5;
   * ön sıvı miktarı 💦 Cum'a göre (⚡ şartlı eşikler: Zevk 25 bir kademe az, 45 aynı, 65 bir kademe fazla);
   * 💦 Cum 0–5 iken boşalma → Dry Orgasm (Watery 6–14'e daralır). Var olanı silmez, setupPreCum'ın şartsız eşiklerini değiştirir */
  const DRY_CUM = 'Dry Orgasm';
  function setupCumHold() {
    const mo = S().monia;
    if (!mo || S().cumHold1 || !(mo.events || []).length) return;
    const low = s => String(s || '').toLocaleLowerCase('tr').trim();
    const cumCat = moCats().find(c => low(c.label) === 'cumming'), cumP = allParams().find(p => low(p.label) === 'cum'), zevk = allParams().find(p => low(p.label) === 'zevk');
    if (!cumCat || !cumP || !zevk) return;
    const byTitle = t => mo.events.find(e => low(e.title) === low(t));
    const cumId = 'p:' + cumP.id, zId = 'p:' + zevk.id;
    mo.events.filter(e => e.cat === cumCat.id && CUM_HOLD.some(t => low(t) === low(e.title))).forEach(e => {
      if (!(e.onEffects || []).some(f => f.p === cumId)) e.onEffects = [...(e.onEffects || []), { p: cumId, d: 5 }];
    });
    const pre = PRE_CUM.map(([t]) => byTitle(t));
    if (pre.every(Boolean)) {
      const ids = pre.map(e => e.id), CB = [[0, 29], [30, 69], [70, 100]];
      const trs = allTriggers().filter(x => !(x.p === zId && ids.includes(x.ev) && !(x.conds || []).length));
      PRE_CUM.forEach(([, v], i) => CB.forEach(([a, b], j) => trs.push({ id: Store.uid(), p: zId, op: '>=', v, ev: ids[Math.max(0, Math.min(2, j + i - 1))], effects: [],
        conds: [{ k: 'p', p: cumId, op: '>=', v: a }, { k: 'p', p: cumId, op: '<=', v: b }] })));
      mo.triggers = trs;
    }
    let dry = byTitle(DRY_CUM);
    if (!dry) { dry = { id: 'u' + Store.uid(), title: DRY_CUM, cat: (moCats().find(c => low(c.label) === 'cumming size') || cumCat).id, text: '', steps: [], opener: '', starter: '', tones: [], note: '', part: '', when: '', place: '', mix: [], tags: [], desc: 'Kasılır, titrer ama hiçbir şey gelmez; tamamen boşaltılmışsın', color: '#b0bec5', emojis: '🫙💨' }; mo.events.push(dry); }
    const wat = byTitle(CUM_VOLUME[0][0]);
    mo.bandRules = bandRules().map(r => r.when !== 'tag:boşalma' || r.p !== cumId || (r.bands || []).some(b => b.ev === dry.id) ? r
      : { ...r, bands: [{ ev: dry.id, min: 0, max: 5 }, ...r.bands.map(b => wat && b.ev === wat.id && +b.min < 6 ? { ...b, min: 6 } : b)] });
    S().cumHold1 = 1;
    save();
    setTimeout(() => notify('🫙 Engelleme biriktirir: 💦 Cum +5 · ön sıvı doluluğa göre · Dry Orgasm eklendi', '🫙'), 2400);
  }
  /* 🌊 Patlama (bir kez, S().cumBurst1): Dry Orgasm 💧 Cumming Size kategorisine taşınır (miktar olayı);
   * ⚡ 💦 Cum ≥ 100 (dolu iken itilince de) ve 🥴 Zevk ≥ 60 → Untouched Burst. Gür kapısı pregBlock'ta (cumMin) */
  // 👭 v942: kayıtlı karakterlerin bir kısmı bir kez ikişer tanıştırılır (her çift %50); sonradan 👤 profil → 👭 Tanıdıkları'ndan değişir
  function setupKnows() {
    if (S().knows1) return;
    S().knows1 = 1;
    const cs = [...chars()].sort(() => Math.random() - .5);
    for (let i = 0; i + 1 < cs.length; i += 2) if (Math.random() < .5) knowLink(cs[i], cs[i + 1]);
    save();
  }
  // 👭 günde bir kez (%50) birbirini tanıyan iki kız kendi arasında ikili sohbet açar (ilk mesajı biri atar; Mesajlar'da görünür)
  function setupDuo() {
    const day = new Date().toDateString();
    if (S().duoDay === day) return;
    S().duoDay = day;
    if (Math.random() < .5) return;
    const pairs = [];
    chars().forEach(a => knowsOf(a).forEach(b => { if (a.id < b.id && !threads().some(t => t.duo && t.members.includes(a.id) && t.members.includes(b.id))) pairs.push([a, b]); }));
    const pr = pickOne(pairs);
    if (!pr) { save(); return; }
    const t = duoThread(pr[0], pr[1]);
    msgsOf(t).push({ id: Store.uid(), from: 'her', who: pr[0].id, text: pickOne(DUO_SAY.chat).replace(/\{o\}/g, pr[1].name.split(' ')[0]), ts: Date.now() });
    save();
  }
  // 🌈 yönelimi olmayan karakterlere (eski / ilan karakterleri) id'ye göre sabit: ~%40 Bisexual, gerisi Straight
  function setupOrient() {
    let n = 0;
    chars().forEach(c => { if (!orientOf(c)) { c.traits = [...(c.traits || []), `Orientation: ${+sysHash(c.id) % 100 < 40 ? 'Bisexual' : 'Straight'}`]; n++; } });
    if (n) save();
  }
  function setupCumBurst() {
    const mo = S().monia;
    if (!mo || S().cumBurst1 || !(mo.events || []).length) return;
    const low = s => String(s || '').toLocaleLowerCase('tr').trim();
    const cumP = allParams().find(p => low(p.label) === 'cum'), zevk = allParams().find(p => low(p.label) === 'zevk');
    const size = moCats().find(c => low(c.label) === 'cumming size'), byTitle = t => mo.events.find(e => low(e.title) === low(t));
    const burst = byTitle('Untouched Burst');
    if (!cumP || !zevk || !burst) return;
    const dry = byTitle(DRY_CUM);
    if (dry && size) dry.cat = size.id;
    const cumId = 'p:' + cumP.id, trs = JSON.parse(JSON.stringify(allTriggers()));
    if (!trs.some(x => x.ev === burst.id)) trs.push({ id: Store.uid(), p: cumId, op: '>=', v: 100, ev: burst.id, effects: [], conds: [{ k: 'p', p: 'p:' + zevk.id, op: '>=', v: 60 }] });
    mo.triggers = trs;
    S().cumBurst1 = 1;
    save();
    setTimeout(() => notify('🌊 Çok birikince patlama: gür bitişler 💦 Cum 90+ ister · Cum taşınca Untouched Burst', '🌊'), 2800);
  }
  /* 💗 Eat → karakterin orgazmı (bir kez, S().eatSetup): 👤 💗 Uyarılma ve 🍼 Süt parametreleri; Eat olayları ⚡ olunca Uyarılma ve 🔥 Şehvet artırır;
   * ⚡ Uyarılma ≥ 80 → "Orgazm" olayı (Lactation, 🏷️ orgazm), Uyarılma sıfırlanır; 🎚️ Woter şiddeti 🔥 Şehvet'e, Milk 🍼 Süt'e göre (🔘 Hamile ise);
   * 🕰️ her saat başı 🍼 Süt +5, 🔥 Şehvet −5. Var olanı silmez, bulamadığını atlar */
  const EAT_FX = { 'Cunnilingus': 25, 'Facesitting': 20, 'On Mouth': 15, 'Squirt': 40 };
  const EAT_WOTER = [['Drops Woter', 0, 19], ['Low-volume Woter', 20, 44], ['Normal Woter', 45, 69], ['High-volume Woter', 70, 89], ['Squirt Woter', 90, 100]];
  const EAT_MILK = [['Drops Milk', 10, 29], ['Low-volume Milk', 30, 49], ['Normal Milk', 50, 69], ['High-volume Milk', 70, 89], ['Squirt Milk', 90, 100]];
  function setupEat() {
    const mo = S().monia;
    if (!mo || S().eatSetup || !(mo.events || []).length) return;
    const low = s => String(s || '').toLocaleLowerCase('tr').trim();
    const eat = moCats().find(c => low(c.label) === 'eat'), lac = moCats().find(c => low(c.label) === 'lactation');
    const sehvet = allParams().find(p => low(p.label) === 'şehvet' && p.who !== 'me');
    if (!eat || !lac || !sehvet) return;
    const byTitle = t => mo.events.find(e => low(e.title) === low(t));
    const param = (label, icon, start) => {
      let p = allParams().find(x => low(x.label) === low(label) && x.who !== 'me');
      if (!p) { p = { id: 'u' + Store.uid(), icon, label, min: 0, max: 100, start }; mo.params = [...allParams(), p]; }
      return 'p:' + p.id;
    };
    const ua = param('Uyarılma', '💗', 0), sut = param('Süt', '🍼', 30), sh = 'p:' + sehvet.id;
    // Eat olayları: Uyarılma + Şehvet
    mo.events.filter(e => e.cat === eat.id).forEach(e => {
      const k = Object.keys(EAT_FX).find(t => low(t) === low(e.title)), on = (e.onEffects || []).filter(f => f.p !== ua && f.p !== sh);
      e.onEffects = [...on, { p: ua, d: k ? EAT_FX[k] : 20 }, { p: sh, d: 10 }];
    });
    // Orgazm olayı (kategorisi "event" etiketli olmayan Lactation: pozisyon sayılmaz)
    let org = byTitle('Orgazm');
    if (!org) { org = { id: Store.uid(), title: 'Orgazm', text: '', cat: lac.id, emojis: '💗', tags: ['orgazm'], desc: 'Karşı tarafın orgazmı (💗 Uyarılma eşiğinden gelir)' }; mo.events.push(org); }
    else if (!(org.tags || []).some(t => low(t) === 'orgazm')) org.tags = [...(org.tags || []), 'orgazm'];
    org.onEffects = [...(org.onEffects || []).filter(f => f.p !== sut), { p: sut, d: -30 }];
    const trs = JSON.parse(JSON.stringify(allTriggers()));
    if (!trs.some(t => t.p === ua)) trs.push({ id: Store.uid(), p: ua, op: '>=', v: 80, ev: org.id, effects: [{ p: ua, d: -100 }] });
    mo.triggers = trs;
    const bands = list => list.map(([t, min, max]) => ({ ev: (byTitle(t) || {}).id, min, max })).filter(b => b.ev);
    const woter = bands(EAT_WOTER), milk = bands(EAT_MILK);
    mo.bandRules = [...bandRules(),
      ...(woter.length ? [{ id: Store.uid(), when: 'tag:orgazm', p: sh, bands: woter }] : []),
      ...(milk.length ? [{ id: Store.uid(), when: 'tag:orgazm', p: sut, if: charFields().some(f => f.id === 'hamile') ? 'f:hamile' : '', bands: milk }].map(r => { if (!r.if) delete r.if; return r; }) : [])];
    const ck = clockCfg();
    mo.clock = { ...ck, rules: [...(ck.rules || []),
      { id: Store.uid(), every: 'hour', from: '00:00', to: '00:00', p: sut, d: 5 },
      { id: Store.uid(), every: 'hour', from: '00:00', to: '00:00', p: sh, d: -5 }] };
    S().eatSetup = 1;
    save();
    setTimeout(() => notify('💗 Eat → orgazm, Woter ve Milk kuruldu (Sebep-Sonuç)', '💗'), 2400);
  }
  /* 🍼 Süt kurulumu (bir kez, S().milkSetup1): 🥛 Süt Kalitesi parametresi (id sutkalite; system.js olayları p:sutkalite kullanır) ve ⚡ eşikler:
   * Süt ≥ 95 → Lactation – Overflow, Süt ≤ 5 → Dry Nipples, Kalite ≥ 85 → Golden Milk, Kalite ≤ 20 → Watery Milk. Var olanı silmez */
  function setupMilk() {
    const mo = S().monia;
    if (!mo || S().milkSetup1 || !(mo.events || []).length) return;
    const low = s => String(s || '').toLocaleLowerCase('tr').trim();
    const sut = allParams().find(p => p.who !== 'me' && low(p.label) === 'süt');
    if (!sut) return;
    if (!allParams().some(p => p.id === 'sutkalite')) mo.params = [...allParams(), { id: 'sutkalite', icon: '🥛', label: 'Süt Kalitesi', min: 0, max: 100, start: 50 }];
    const trs = JSON.parse(JSON.stringify(allTriggers()));
    [['p:' + sut.id, '>=', 95, 'mvlf15over'], ['p:' + sut.id, '<=', 5, 'mvlf16dry'], ['p:sutkalite', '>=', 85, 'mvlf17gold'], ['p:sutkalite', '<=', 20, 'mvlf18water']].forEach(([p, op, v, ev]) => {
      if (mo.events.some(e => e.id === ev) && !trs.some(t => t.ev === ev)) trs.push({ id: Store.uid(), p, op, v, ev, effects: [] });
    });
    mo.triggers = trs;
    S().milkSetup1 = 1;
    save();
  }
  /* 🐍 Affair / 💍 Bull Story kurulumu (bir kez, S().affairSetup1): 🕵️ Şüphe (suphe) ve 📜 Kural İhlali (ihlal) parametreleri,
   * ⚡ eşikler Şüphe ≥ 80 → Got Caught, Kural İhlali ≥ 3 → Husband Calls It Off. Var olanı silmez */
  function setupAffair() {
    const mo = S().monia;
    if (!mo || S().affairSetup1 || !(mo.events || []).length) return;
    const add = [{ id: 'suphe', icon: '🕵️', label: 'Şüphe', min: 0, max: 100, start: 0 }, { id: 'ihlal', icon: '📜', label: 'Kural İhlali', min: 0, max: 10, start: 0 }];
    if (mo.params && add.some(p => !mo.params.some(x => x.id === p.id))) mo.params = [...mo.params, ...add.filter(p => !mo.params.some(x => x.id === p.id))];
    const trs = JSON.parse(JSON.stringify(allTriggers()));
    [['p:suphe', 80, 'mvas13caught'], ['p:ihlal', 3, 'mvbs13calloff']].forEach(([p, v, ev]) => {
      if (mo.events.some(e => e.id === ev) && !trs.some(t => t.ev === ev)) trs.push({ id: Store.uid(), p, op: '>=', v, ev, effects: [] });
    });
    mo.triggers = trs;
    S().affairSetup1 = 1;
    save();
  }
  /* 🤱 Nursing kurulumu (bir kez, S().nurseSetup1): ⚡ "Süt ≥ 95 → Overflow" eşiği kalkar (sohbette önce emzirme ister, 6 mesajda olmazsa taşar: th.fullAt);
   * Teasing / Lap Nursing 💗 Uyarılma +30 (Breastfeeding gibi: Uyarılma ≥ 80 → onun Orgazm'ı). Var olanı silmez (sadece o eşiği) */
  function setupNursing() {
    const mo = S().monia;
    if (!mo || S().nurseSetup1 || !(mo.events || []).length) return;
    mo.triggers = allTriggers().filter(t => t.ev !== 'mvlf15over');
    const ua = allParams().find(p => p.who !== 'me' && String(p.label).toLocaleLowerCase('tr') === 'uyarılma');
    if (ua) mo.events.filter(e => ['mvnu12tease', 'mvnu07lap'].includes(e.id)).forEach(e => { e.onEffects = [...(e.onEffects || []).filter(f => f.p !== 'p:' + ua.id), { p: 'p:' + ua.id, d: 30 }]; });
    S().nurseSetup1 = 1;
    save();
  }
  /* 💞 İlişki kurulumu (bir kez, S().bondSetup): pozisyonlar (event kategorileri) ⚡ olunca 🫂 Samimiyet +1 ve 🤝 Güven +1,
   * Foreplay ayrıca ❤️ Aşk +2 ve Samimiyet +3, onun Orgazm'ı Aşk +5 ve Güven +2; 🕰️ her saat başı 😤 Kıskançlık −2 (söner).
   * 💔 sevmediği olay her seferinde Güven −3, Aşk −1 (eventMessages). Var olanı silmez */
  function setupBond() {
    const mo = S().monia;
    if (!mo || S().bondSetup || !(mo.events || []).length) return;
    const low = s => String(s || '').toLocaleLowerCase('tr').trim(), P = l => { const p = allParams().find(x => x.who !== 'me' && low(x.label) === l); return p ? 'p:' + p.id : ''; };
    const ask = P('aşk'), guv = P('güven'), sam = P('samimiyet'), kis = P('kıskançlık');
    if (!ask || !guv || !sam) return;
    const add = (e, fx) => { const on = (e.onEffects || []).filter(f => !fx.some(x => x.p === f.p)); e.onEffects = [...on, ...fx]; };
    mo.events.forEach(e => {
      const cat = moCats().find(c => c.id === e.cat);
      if (!cat || !(cat.tags || []).includes(CHAT_TOP_TAG)) return;
      add(e, low(cat.label) === 'foreplay' ? [{ p: sam, d: 3 }, { p: guv, d: 1 }, { p: ask, d: 2 }] : [{ p: sam, d: 1 }, { p: guv, d: 1 }]);
    });
    const org = mo.events.find(e => low(e.title) === 'orgazm');
    if (org) add(org, [{ p: ask, d: 5 }, { p: guv, d: 2 }]);
    if (kis) { const ck = clockCfg(); if (!(ck.rules || []).some(r => r.p === kis)) mo.clock = { ...ck, rules: [...(ck.rules || []), { id: Store.uid(), every: 'hour', from: '00:00', to: '00:00', p: kis, d: -2 }] }; }
    S().bondSetup = 1;
    save();
  }
  /* bir kez (S().evFix1): Missionary → Forward, Kissing → Foreplay (eski "Ekstra"dan; ilişki etkileri de eklenir);
   * Kondomlu Anal, Kondomlu Önden, Kondomsuz Önden silinir ve karakterlerin listelerinden çıkar */
  function fixEvents1() {
    const mo = S().monia;
    if (!mo || S().evFix1 || !(mo.events || []).length) return;
    const low = s => String(s || '').toLocaleLowerCase('tr').trim(), cat = l => (moCats().find(c => low(c.label) === l) || {}).id;
    const P = l => { const p = allParams().find(x => x.who !== 'me' && low(x.label) === l); return p ? 'p:' + p.id : ''; };
    const fwd = cat('forward'), fore = cat('foreplay');
    if (!fwd || !fore) return;
    const fx = (e, list) => { list = list.filter(f => f.p); e.onEffects = [...(e.onEffects || []).filter(f => !list.some(x => x.p === f.p)), ...list]; };
    mo.events.forEach(e => {
      if (low(e.title) === 'missionary' && e.cat !== fwd) { e.cat = fwd; fx(e, [{ p: P('samimiyet'), d: 1 }, { p: P('güven'), d: 1 }]); }
      if (low(e.title) === 'kissing' && e.cat !== fore) { e.cat = fore; fx(e, [{ p: P('samimiyet'), d: 3 }, { p: P('güven'), d: 1 }, { p: P('aşk'), d: 2 }]); }
    });
    const DEL = ['kondomlu anal', 'kondomlu önden', 'kondomsuz önden'], gone = mo.events.filter(e => DEL.includes(low(e.title))).map(e => e.id);
    mo.events = mo.events.filter(e => !gone.includes(e.id));
    chars().forEach(c => ['likes', 'dislikes', 'allows', 'denies'].forEach(k => { if (c[k]) c[k] = c[k].filter(x => !gone.includes(x)); }));
    S().evFix1 = 1;
    save();
  }
  /* 💐 iltifat / 💢 kabalık → 🎲 bot sonucu (Sebep-sonuç → 🤖, bir kez: S().botOutSetup1): r_cmp_* ❤️ Aşk +2 🫂 Samimiyet +1 ·
   * r_love* Aşk +3 · r_rude* 🤝 Güven −3, Aşk −1. Sonradan eklenen aynı önekli kurallar da açılışta alır; var olan sonuca dokunmaz */
  function setupBotOuts() {
    const mo = S().monia;
    if (!mo) return;
    const low = s => String(s || '').toLocaleLowerCase('tr'), P = l => { const p = allParams().find(x => x.who !== 'me' && low(x.label) === l); return p ? 'p:' + p.id : ''; };
    const ask = P('aşk'), sam = P('samimiyet'), guv = P('güven');
    if (!ask || !guv) return;
    // önek: genel kural (r_cmp) ve kişilik varyantları (r_cmp_flörtöz …)
    const FX = { r_cmp: [{ p: ask, d: 2 }, { p: sam, d: 1 }], r_love: [{ p: ask, d: 3 }], r_rude: [{ p: guv, d: -3 }, { p: ask, d: -1 }], r_hurt: [{ p: ask, d: -3 }, { p: guv, d: -1 }] };
    // eski "seni seviyorum" ve "özledim" kuralları; "Beni seviyor musun?" karşı sorusuna evet / hayır
    const AS = { r_seni_seviyorum: 'r_love', r_seviyorum_seni: 'r_love', r_seni_seviyorum_soguk: 'r_love', r_ozledim: 'r_cmp',
      r_ans_k_sevgi_evet: 'r_love', r_ans_k_sevgi_hayir: 'r_hurt',
      // 🍒 göğüs övgüleri de iltifat
      r_q3_meme_sev: 'r_cmp', r_q3_meme_sev_big: 'r_cmp', r_q3_meme_sev_mid: 'r_cmp', r_q3_meme_sev_small: 'r_cmp' };
    const outs = { ...(mo.botOuts || (Stories.SYSTEM || {}).botOuts || {}) };
    let n = 0;
    ((Stories.BOT_RULES || {}).rules || []).forEach(r => {
      const pre = AS[r.id] || Object.keys(FX).find(k => String(r.id).startsWith(k));
      if (!pre || (outs[r.id] || []).length) return;
      outs[r.id] = [{ id: Store.uid(), text: '', pct: 100, effects: FX[pre].filter(f => f.p) }];
      n++;
    });
    if (n) { mo.botOuts = outs; save(); }
  }
  /* 🥴 Zevk dengesi (bir kez, S().zevkFix1): pozisyonların ortak Zevk artışı azalır (+20 → +8; +10/20/30 → +4/7/10);
   * 💋 Foreplay Zevk'i çok az artırır (ortak sonuç "Foreplay ısınma": +1 / +2 / +3, kendi sonucu olanda en fazla +2),
   * karşılığında ❤️ Aşk +5 ve 🫂 Samimiyet +4 verir: öpüşerek boşalınmaz */
  function fixZevk1() {
    const mo = S().monia;
    if (!mo || S().zevkFix1 || !(mo.events || []).length) return;
    const low = s => String(s || '').toLocaleLowerCase('tr').trim();
    const zp = allParams().find(p => p.who === 'me' && low(p.label) === 'zevk');
    if (!zp) return;
    const pid = 'p:' + zp.id, P = l => { const p = allParams().find(x => x.who !== 'me' && low(x.label) === l); return p ? 'p:' + p.id : ''; };
    const zfx = (o, fn) => ({ ...o, effects: (o.effects || []).map(f => f.p === pid && +f.d > 0 ? { ...f, d: fn(+f.d) } : f) });
    mo.sharedOuts = sharedOuts().map(g => {
      if (!(g.ctags || []).includes(CHAT_TOP_TAG)) return g;
      const ds = (g.outs || []).flatMap(o => (o.effects || []).filter(f => f.p === pid && +f.d > 0).map(f => +f.d)).sort((a, b) => a - b);
      const map = ds.join() === '10,20,30' ? { 10: 4, 20: 7, 30: 10 } : null;
      return { ...g, outs: (g.outs || []).map(o => zfx(o, d => (map ? map[d] : d > 12 ? Math.round(d * .4) : d))) };
    });
    const fore = moCats().find(c => low(c.label) === 'foreplay');
    if (fore) {
      const evs = mo.events.filter(e => e.cat === fore.id), ask = P('aşk'), sam = P('samimiyet');
      const fx = [{ p: ask, d: 5 }, { p: sam, d: 4 }].filter(f => f.p);
      evs.forEach(e => {
        e.onEffects = [...(e.onEffects || []).filter(f => !fx.some(x => x.p === f.p)), ...fx];
        if ((e.outcomes || []).length) e.outcomes = e.outcomes.map(o => zfx(o, d => Math.min(d, 2)));
      });
      const free = evs.filter(e => !(e.outcomes || []).length).map(e => e.id);
      if (free.length && !mo.sharedOuts.some(g => g.title === 'Foreplay ısınma')) mo.sharedOuts = [{ id: Store.uid(), title: 'Foreplay ısınma', evs: free, ctags: [], outs: [
        { id: Store.uid(), text: '', pct: 60, effects: [{ p: pid, d: 1 }] },
        { id: Store.uid(), text: '', pct: 30, effects: [{ p: pid, d: 2 }] },
        { id: Store.uid(), text: '', pct: 10, effects: [{ p: pid, d: 3 }] }] }, ...mo.sharedOuts];
    }
    S().zevkFix1 = 1;
    save();
  }
  /* 🎭 rol yapma fantezileri (🏷️ roleplay) Fantesy kategorisine; her sürüm (S().roleV) sadece kendi yenilerini ekler,
   * aynı adlı olay varsa eklenmez. Sürüm 2: Kadın Hoca – Öğrenci (o hoca, sen öğrenci) */
  const ROLEPLAY2 = [['Kadın Hoca – Öğrenci (Üniversite)', '👩‍🏫', '#7e57c2', 'Kampüste, ofis saatinde: o hoca, sen öğrenci']];
  // Sürüm 3: CarmenCreative mesleklerinden
  const ROLEPLAY3 = [['Avukat – Müvekkil', '⚖️', '#455a64', 'Hukuk bürosunda, kapı kilitli: o avukat, sen ücretini ödeyemeyen müvekkil'],
    ['Psikolog – Danışan', '🛋️', '#8e24aa', 'Seans odasında, divanda: o psikolog, sen bastırdığı arzuları olan danışan'],
    ['Gardiyan – Mahkum', '🔒', '#37474f', 'Cezaevinde gece nöbeti, kameralar kapalı: o gardiyan, sen mahkum'],
    ['Pizza Kuryesi – Müşteri', '🍕', '#e53935', 'Kapında gece teslimatı: o pizza kuryesi, sen parası eksik müşteri']];
  // Sürüm 4
  const ROLEPLAY4 = [['Ressam – Çıplak Model', '🎨', '#f4511e', 'Atölyede, tuval başında: o ressam, sen çıplak poz veren model'],
    ['Dans Hocası – Öğrenci', '🩰', '#d81b60', 'Boş dans stüdyosunda, aynaların önünde: o dans hocası, sen özel ders alan öğrenci'],
    ['Fizyoterapist – Sporcu', '🦵', '#00897b', 'Tedavi odasında, masaj masasında: o fizyoterapist, sen sakatlanmış sporcu'],
    ['Taksi Şoförü – Gece Yolcusu', '🚕', '#fbc02d', 'Gece yarısı taksinin arka koltuğunda: o şoför, sen parası çıkmayan yolcu']];
  const ROLEPLAY = [['Patron – Sekreter', '💼', '#5c6bc0', 'Ofiste, mesai sonrası: o sekreter, sen patron'], ['Hoca – Öğrenci (Üniversite)', '🎓', '#8d6e63', 'Kampüste, ofis saatinde: o öğrenci, sen hoca'],
    ['Doktor – Hasta', '🩺', '#26a69a', 'Muayenehanede: o hasta, sen doktor'], ['Polis – Şüpheli', '🚓', '#1e88e5', 'Sorgu odasında: o şüpheli, sen polis'],
    ['Yeni Komşu', '🏠', '#ef6c00', 'Kapıya şeker istemeye gelen yeni komşu'], ['Hizmetçi – Ev Sahibi', '🧹', '#6d4c41', 'O hizmetçi, sen ev sahibi'], ['Masöz – Müşteri', '💆', '#ab47bc', 'Masaj salonunda: o masöz, sen müşteri']];
  function fixRole1() {
    const mo = S().monia, low = s => String(s || '').toLocaleLowerCase('tr').trim();
    const v = S().roleV || (S().roleSetup1 ? 1 : 0);
    if (!mo || v >= 4 || !(mo.events || []).length) return;
    const cat = moCats().find(c => low(c.label) === FANT_TAG);
    if (!cat) return;
    [...(v < 1 ? ROLEPLAY : []), ...(v < 2 ? ROLEPLAY2 : []), ...(v < 3 ? ROLEPLAY3 : []), ...ROLEPLAY4].forEach(([title, emojis, color, desc]) => {
      if (mo.events.some(e => low(e.title) === low(title))) return;
      mo.events.push({ id: Store.uid(), title, cat: cat.id, text: '', steps: [], opener: '', starter: '', tones: [], note: '', part: '', when: '', place: '', mix: [], tags: ['roleplay'], desc, color, emojis });
    });
    S().roleV = 4;
    save();
  }
  /* ✋ bir kez (S().holdSetup1): Holding / Hard Holding / Cock Ring kendi sonuçlarını alır ("Cumming" ortak sonucu artık uygulanmaz, Cum düşmez):
   * çoğu zaman tutarsın → 🥴 Zevk düşer, 💦 Cum artar, bazen 🔁 Cumming sayısı −1 (döl yoğunlaşır); az ihtimalle tutamazsın → Zevk +100 (eşik → pozisyona uyan boşalma) */
  const HOLD_OUTS = {
    'holding': [[55, '{ben} seni durdurdu, biraz daha biriktiriyorsun 😈', -20, 10, 0], [25, 'Son anda tuttun, dölün birikiyor 💦', -30, 15, -1], [20, 'Tutamadın… 😩', 100, 0, 0]],
    'hard holding': [[50, '{ben} seni sıkıca tuttu; geri çekildin, birikiyor 😈', -35, 20, -1], [35, 'Zor tuttun ama tuttun, döl yoğunlaşıyor 🥵', -30, 25, -1], [15, 'Bu kadar sıkıya dayanamadın… 😩', 100, 0, 0]],
    'cock ring': [[60, 'Halka seni tutuyor, boşalamıyorsun 😈', -25, 15, 0], [30, 'Halka sıkıyor, her şey içinde birikiyor 💦', -20, 20, -1], [10, 'Halkaya rağmen taştın… 😩', 100, 0, 0]]
  };
  function fixHold1() {
    const mo = S().monia;
    if (!mo || S().holdSetup1 || !(mo.events || []).length) return;
    const low = s => String(s || '').toLocaleLowerCase('tr'), P = l => (allParams().find(p => p.who === 'me' && low(p.label) === l) || {}).id;
    const zp = P('zevk'), cp = P('cum'), np = P('cumming sayısı');
    if (!zp || !cp) return;
    mo.events.forEach(e => {
      const outs = HOLD_OUTS[low(e.title)];
      if (!outs) return;
      e.outcomes = outs.map(([pct, text, z, cum, n]) => ({ id: Store.uid(), text, pct, next: '', effects: [{ p: 'p:' + zp, d: z }, ...(cum ? [{ p: 'p:' + cp, d: cum }] : []), ...(n && np ? [{ p: 'p:' + np, d: n }] : [])] }));
      // Cum düşüren "olunca" etkileri kalkar
      e.onEffects = (e.onEffects || []).filter(f => f.p !== 'p:' + cp);
    });
    S().holdSetup1 = 1;
    save();
  }
  // 🌭 bir kez (S().hotdogSetup1): yeni pozisyon "Hotdogging" (kalçanın iki yanağı arasında sürtme) Outercourse'a; 🏷️ kalça → bitişte Ass Cumshot
  function fixHotdog1() {
    const mo = S().monia, low = s => String(s || '').toLocaleLowerCase('tr');
    if (!mo || S().hotdogSetup1 || !(mo.events || []).length) return;
    const cat = moCats().find(c => low(c.label) === 'outercourse');
    if (!cat) return;
    if (!mo.events.some(e => low(e.title) === 'hotdogging'))
      mo.events.push({ id: Store.uid(), title: 'Hotdogging', cat: cat.id, text: '', steps: [], opener: '', starter: '', tones: [], note: '', part: '', when: '', place: '', mix: [], tags: ['kalça'],
        desc: 'Kalçanın iki yanağı arasında sürtme (🌭 sosisli gibi): içeri girmeden, kalçaların arasında', color: '#ff8a65', emojis: '🍑🌭' });
    S().hotdogSetup1 = 1;
    save();
  }
  // 🍼 bir kez (S().breastSetup1): Eat'e "Breastfeeding" (göğüslerini emersin): Uyarılma +30 → orgazma götürür; 🍼 Süt −10
  // 📖 3.0: açılışta oluşturulan olayların anlatımı (story) yoksa eklenir (🩺 Veri doğrulayıcı bulmuştu)
  const STORY3 = {
    'Avukat – Müvekkil': 'Hukuk bürosunun kapısı kilitli, dosyalar masaya dağılmış. O avukat, sen ücretini ödeyemeyen müvekkil; gözlüğünü indirip seni süzer. “Başka bir ödeme şekli konuşabiliriz” der ve sözleşmeyi kenara iter. Pazarlık masanın üstünde başlar.',
    'Psikolog – Danışan': 'Seans odası loş, divan yumuşak. O psikolog, sen bastırdığın arzuları anlatan danışan; not defterini bırakıp yanına oturur. “Bunu sadece konuşarak çözemeyiz” diye fısıldar. Seans terapinin sınırlarını aşar.',
    'Gardiyan – Mahkum': 'Cezaevinde gece nöbeti, kameralar kapalı, koridor sessiz. O gardiyan, sen mahkum; anahtarları şıngırdatarak hücreni açar. Kuralları o koyar, sen uyarsın. Sabah sayımına kadar kimse bir şey bilmeyecek.',
    'Pizza Kuryesi – Müşteri': 'Gece yarısı kapın çalar; elinde sıcak bir kutu, kaskının altından gülümseyen bir kurye. Parayı sayarken eksik çıkar, o da kapı eşiğine yaslanır. “Farkı başka türlü kapatabiliriz” der. Pizza soğurken içeri girer.',
    'Ressam – Çıplak Model': 'Atölyede terebentin kokusu var, tuvalin başında o; sen kürsüde çıplak poz veriyorsun. Fırçasını bırakıp vücudunun çizgisini ölçmek için yaklaşır. Parmakları seni boyadığından daha cesur dolaşır. Resim yarım kalır, poz değişir.',
    'Dans Hocası – Öğrenci': 'Boş dans stüdyosunda aynalar ikinizi çoğaltır. O dans hocası, sen özel ders alan öğrenci; kalçanı tutup ritmi bedeniyle gösterir. Her adımda biraz daha yakın, biraz daha yavaş. Müzik bitse de ders bitmez.',
    'Fizyoterapist – Sporcu': 'Tedavi odasında masaj masasına uzanmışsın, sakat bacağın onun ellerinde. O fizyoterapist; kaslarını gevşetirken parmakları uyluğunun yukarısına kayar. “Gerginlik burada birikmiş” der gülümseyerek. Tedavi beklediğinden çok daha iyi gelir.',
    'Taksi Şoförü – Gece Yolcusu': 'Gece yarısı taksinin arka koltuğundasın, taksimetre işliyor. Cebinden para çıkmayınca o aynadan sana bakıp arabayı ıssız bir sokağa çeker. Arka koltuğa geçip ücretin nasıl ödeneceğini kendisi söyler. Camlar buğulanır, taksimetre kapanır.',
    'Breastfeeding': 'Göğsünü avucuna verip başını kucağına yaslar. Dudakların meme ucunu bulunca nefesi titrer; hamileyse sıcak sütü diline akar. Her emişte uyarılması büyür, parmakları saçlarına gömülür. Bırakmanı istemez, sonunda kendini orgazma bırakır.',
    'Dry Orgasm': 'Son damlana kadar boşaltılmışsın, yine de doruğa ulaşırsın. Kasıkların kasılır, bedenin titrer ama hiçbir şey gelmez. O şaşkın ve gururlu bir gülüşle seni izler. “Seni tamamen kuruttum” diye fısıldar.'
  };
  // 🔤 3.0: aynı başlıklı olaylar ayrıldı (bar / sıkıştırma olanı aynı kaldı); kayıtta elle değişmiş olsa da id ile yeni başlık
  const TITLE3 = { mvgb12table: ['Under The Table', 'Under The Table Squeeze'], mvlc13dance: ['Dance Floor Grind', 'Dance Floor Girl Grind'], mvlg05leglock: ['Leg Lock Grind', 'Leg Lock Tribbing'] };
  function fixStory3() {
    const mo = S().monia;
    if (!mo || !(mo.events || []).length) return;
    let n = 0;
    mo.events.forEach(e => {
      if (!e.story && STORY3[e.title]) { e.story = STORY3[e.title]; n++; }
      const T = TITLE3[e.id];
      if (T && e.title === T[0]) { e.title = T[1]; n++; }
      // lezbiyen bitişlerinin after listesi de yeni başlığa
      if (/^mvl[cg]/.test(e.id) && Array.isArray(e.after)) e.after = e.after.map(t => { const r = Object.entries(TITLE3).find(([id, [o]]) => o === t && id !== 'mvgb12table'); if (r && t !== r[1][1]) { n++; return r[1][1]; } return t; });
    });
    if (n) save();
  }
  function fixBreast1() {
    const mo = S().monia, low = s => String(s || '').toLocaleLowerCase('tr');
    if (!mo || S().breastSetup1 || !(mo.events || []).length) return;
    const cat = moCats().find(c => low(c.label) === 'eat');
    if (!cat) return;
    if (!mo.events.some(e => low(e.title) === 'breastfeeding')) {
      const P = l => (allParams().find(p => p.who !== 'me' && low(p.label) === l) || {}).id;
      const fx = [['uyarılma', 30], ['şehvet', 10], ['aşk', 3], ['samimiyet', 2], ['güven', 1], ['süt', -10]].map(([l, d]) => P(l) && { p: 'p:' + P(l), d }).filter(Boolean);
      mo.events.push({ id: Store.uid(), title: 'Breastfeeding', cat: cat.id, text: '', steps: [], opener: '', starter: '', tones: [], note: '', part: '', when: '', place: '', mix: [], tags: [],
        onEffects: fx, desc: 'Göğüslerini emersin (hamileyse sütünü içersin): Uyarılma +30, onu orgazma götürür', color: '#f8a5c2', emojis: '🍼' });
    }
    S().breastSetup1 = 1;
    save();
  }
  /* 📝 her sürümde bir kez (S().descV): açıklaması boş olan bilinen olaylara açıklama (Breastfeeding / Hotdogging gibi); yazdığın açıklamaya dokunmaz */
  const EV_DESC = {
    // 💋 Foreplay
    'kissing': 'Dudak dudağa öpüşme: önce yumuşak, sonra aç; ısınmanın ilk adımı', 'lap kissing': 'Kucağına oturup öpüşür; kalçası kucağında kıpırdar',
    'front hugging': 'Yüz yüze sarılma: göğsüne sokulur, kollarını boynuna dolar', 'back hugging': 'Arkasından sarılırsın; başını omzuna yaslar',
    'show tits': 'Bluzunu / sütyenini açıp göğüslerini gösterir', 'show ass': 'Eğilip eteğini toplar, kalçasını gösterip sallar',
    // 👅 Eat (onu ısıt)
    'cunnilingus': 'Bacaklarını açar, dilinle onu yalarsın: Uyarılma +25', 'facesitting': 'Yüzüne oturur, kalçalarını döndürür: Uyarılma +20',
    'on mouth': 'Ağzına oturup sürtünür: Uyarılma +15', 'squirt': 'Fışkırtarak boşalır; ıslaklık her yere sıçrar: Uyarılma +40',
    // 🤲 Outercourse
    'handjob': 'Eliyle seni ağır ağır okşar', 'blowjob': 'Diz çöküp seni ağzına alır', 'oral sex': 'Ağızla sevişme: emme, yalama',
    'deepthroat': 'Seni boğazına kadar alır; gözleri yaşarır ama durmaz', 'titfuck': 'Göğüslerini birleştirip seni aralarında kaydırır',
    'reverse titfuck': 'Üstüne ters dönüp göğüsleriyle seni sıkar; kalçası yüzüne dönük', '69': 'Ters uzanırsınız: o seni, sen onu ağzınla',
    'footjob': 'Ayaklarıyla seni okşar', 'sex toys': 'Titreşimli oyuncaklar: onda, sende ya da ikinizde',
    // ❤️ Forward (önden)
    'missionary': 'Sırtüstü uzanır, sen üstündesin; yüz yüze, göz göze', 'cowgirl': 'Üstüne çıkar, ellerini göğsüne dayayıp ritmi kendisi tutar',
    'standing': 'Ayakta, bir bacağını beline dolayıp seni içine alır', 'ondesk': 'Masaya uzanır, bacaklarını omuzlarına koyar',
    'lap sex': 'Kucağında yüz yüze; kollarını boynuna dolayıp iner çıkar', 'full nelson': 'Bacaklarını kollarınla kilitleyip onu havada tutarsın; tamamen teslim',
    // 🍑 Backward (arkadan)
    'doggy': 'Dört ayak üstünde, kalçasını sana uzatır; belinden tutup arkadan girersin', 'standing doggy': 'Ayakta öne eğilir, ellerini dayar; arkadan girersin',
    'spooning': 'Yan yana uzanırsınız; arkasından sarılıp içine girersin', 'spooning anal': 'Yan yatarken arkadan, yavaş yavaş kalçasına',
    'cowgirl anal': 'Sırtını dönüp üstüne çıkar, seni kalçasına indirir', 'standing anal': 'Ayakta, kapıya / duvara yaslanmış; arkadan anal',
    'rough anal': 'Bileklerini arkada tutup sertçe anal; Acı artar',
    // 🎭 Mode
    'gentle': 'Nazik, yavaş, şefkatli tempo 💕', 'passionate': 'Tutkulu, öpüşmeli, sıcak tempo 🔥', 'assertive': 'Kontrolü biri ele alır; yönlendiren, kararlı tempo',
    'rough': 'Sert ve hızlı; saç çekme, şaplak', 'brutal': 'En sert hâli: vahşi, nefes kesen; Acı artar',
    'inletmeli': 'Onu inletmeye odaklı tempo', 'bağırtmalı': 'Onu bağırtacak kadar sert ve derin', 'ağlatmalı': 'Gözleri yaşarana kadar yoğun',
    // 🦄 Fantezi
    'cat girl': 'Kedi kulakları ve kuyruğuyla kedin olur: miyavlar, mırlar 🐱', 'cow girl': 'Boynuzlar, çan ve sütle dolu göğüsler: pozisyonda bile sütü akar, emzirmek ister 🐮🍼','bunny girl': 'Tavşan kulakları ve pamuk kuyruk 🐰',
    'fox girl': 'Kurnaz tilki kızı, kabarık kuyruklu 🦊', 'doggy girl': 'Tasmalı köpeğin olur; sana "efendim" der 🐶', 'unicorn girl': 'Parıltılı tek boynuzlu masal kızı 🦄',
    'wolf girl': 'Dolunayda vahşileşen kurt kızı; seni sürüsüne alır 🐺', 'demon girl': 'Boynuzlu, kuyruklu şeytan kızı; anlaşma teklif eder 😈', 'sheep girl': 'Yumuşacık yünlü, utangaç koyun kızı 🐑',
    'bondage': 'Elleri / bacakları iplerle bağlı; kıpırdayamaz', 'cheating': 'Gizli ve yasak: sevgilisi / kocası yakında; yakalanma riski (📱 kesintiler sıklaşır)',
    'belly bulge': 'O kadar derin ki karnında şeklin belli olur', 'cumflation': 'İçine o kadar çok boşalırsın ki karnı şişer',
    // 🛡️ Korunma
    'condom': 'Kondom takarsın', 'tight condom': 'Dar kondom: daha sıkı, daha az hissettirir', 'control pill': 'Doğum kontrol hapı kullanıyor',
    'morning-after pill': 'Sonra sabah hapı içer', 'pull-out method': 'Son anda çekip dışarı boşalırsın', 'nothing': 'Hiç korunma yok: içine boşalırsan hamilelik riski',
    // ✋ Tutmak
    'holding': 'Boşalmayı tutarsın: Zevk düşer, döl birikir (bazen tutamazsın)', 'hard holding': 'Sıkıca tutarak erteleme; daha çok birikir ama zor',
    'atlas holding': 'Onu kucağında tutarak erteleme', 'cock ring': 'Halka boşalmayı geciktirir, her şey içinde birikir',
    // 💦 Boşalma
    'vaginal creampie': 'İçine, vajinasına boşalırsın (korunmaya göre hamilelik ihtimali)', 'anal creampie': 'Kalçasının içine boşalırsın',
    'oral creampie': 'Ağzının içine boşalırsın', 'mouth cumming': 'Ağzına boşalırsın; yutabilir', 'face cumming': 'Yüzüne boşalırsın',
    'tit cumshot': 'Göğüslerine boşalırsın', 'ass cumshot': 'Kalçasına boşalırsın', 'leg cumshot': 'Bacaklarına boşalırsın', 'legs creampie': 'Bacaklarının arasına boşalırsın',
    'orgazm': 'Onun orgazmı: Uyarılma 80\'i geçince kendiliğinden gelir, Uyarılma sıfırlanır',
    // 💧 Miktar / yoğunluk (bilgi olayları)
    'watery cumming': 'Sulu, az döl (💦 Cum çok düşük)', 'low-volume cumming': 'Az miktarda döl', 'normal cumming': 'Normal miktarda döl',
    'thick white cumming': 'Koyu, bembeyaz ve bol döl', 'high sperm cumming': 'Çok bol döl (💦 Cum dolu)',
    'hyper-concentrated (4/4)': 'Turun ilk boşalması: döl en yoğun hâlinde', 'polyzoospermia (3/4)': 'İkinci boşalma: döl hâlâ çok yoğun',
    'normozoospermia (2/4)': 'Normal yoğunlukta döl', 'oligospermia (1/4)': 'Döl seyrelmiş (3–4. boşalma)', 'azoospermia (0/4)': 'Döl tükenmiş (5+ boşalma)',
    // 🤲 Outercourse (devam)
    'buttjob': 'Kalçasıyla seni okşar: kalçalarının arasında ya da üstünde sürtünür, içeri girmeden', 'legjob': 'Bacaklarının / uyluklarının arasında seni sıkıp sürter',
    'masturbation': 'Kendine dokunur: sen izlerken parmaklarıyla kendini okşar (ya da sen kendini)', 'paizuri': 'Göğüslerinin arasında seni kaydırır (Titfuck)',
    'breastfeeding': 'Göğüslerini emersin (hamileyse sütünü içersin): Uyarılma +30, onu orgazma götürür',
    // 🌟 Ekstra
    'vaginal': 'Önden, vajinal ilişki', 'anal': 'Arkadan, anal ilişki', 'huge dick': 'Çok büyük boyut: daha dolu, daha derin; Acı artabilir',
    'lactation': 'Göğüslerinden süt gelir (🍼 Süt)', 'creampie': 'İçine boşalırsın', 'cumshot': 'Dışarı, tenine boşalırsın',
    'female domination': 'O yönetir: emreder, sen itaat edersin', 'pregnant': 'Hamileyken ilişki', 'exhibitionism': 'Görülme heyecanı: açıkta, izlenebilecek bir yerde',
    'voyeurism': 'Gizlice izlemek / izlenmek', 'iseme': 'Çişini yapar; ıslak fantezi', 'tutma': 'Boşalmayı tutup ertelemek', 'virginity': 'İlk kez: bakireliğini sana verir',
    'public': 'Halka açık bir yerde, yakalanma riskiyle', 'bdsm': 'Bağlama, hükmetme, ceza ve teslimiyet oyunları',
    // 🍒 Lactation (onun ıslaklığı / sütü; miktar)
    'drops woter': 'Birkaç damla ıslaklık', 'low-volume woter': 'Az ıslaklık', 'normal woter': 'Normal ıslaklık', 'high-volume woter': 'Çok ıslak, akıyor',
    'squirt woter': 'Fışkırarak ıslanır (squirt)', 'drops milk': 'Göğüslerinden birkaç damla süt', 'low-volume milk': 'Az süt gelir', 'normal milk': 'Normal miktarda süt',
    'high-volume milk': 'Bol süt, göğüsleri taşıyor', 'squirt milk': 'Süt fışkırarak gelir',
    // 💧 Pre-cumming (ön sıvı)
    'low-volume pre-cumming': 'Biraz ön sıvı geliyor', 'normal pre-cumming': 'Normal miktarda ön sıvı', 'high-volume pre-cumming': 'Bol ön sıvı: boşalmaya yakınsın'
  };
  // ad → açıklama; "Sex toys 🍆", "Doggy Girl ( Submission )" gibi emoji / parantezli adlarda yalın hâline de bakar
  function evDescOf(title) {
    const k = String(title || '').toLocaleLowerCase('tr').trim();
    return EV_DESC[k] || EV_DESC[k.replace(/\(.*?\)/g, '').replace(/[^\p{L}\p{N}\s\-\/]/gu, '').replace(/\s+/g, ' ').trim()] || '';
  }
  // 📖 olayın uzun anlatımı (system.js "story", birkaç cümle); yoksa kısa açıklama. Olay Kitabı notları kullanır
  const evStoryOnly = title => { const e = allEvents().find(x => low(x.title) === low(title)); return szFill((e && e.story) || ''); };
  const evStoryOf = title => evStoryOnly(title) || evDescOf(title);
  /* 📖 evTell(e): olayın ayrıntılı anlatımı (düz metin, birkaç cümle) — açıklama + kategorinin anlamı + etiketlerin anlamı + 📈 etkiler +
   * 🔒 ne zaman olur + 🎲 sonuçlar + ⬅️➡️ akıştaki yeri. 📜 Olay rehberi, 🎓 CarmenEvents ve kitap tablolarının "Ne olur" sütunu kullanır */
  const EV_TELL_CAT = {
    'daily life': 'Gündelik bir an: seks yok, sadece birlikte yaşamak; ilişkiyi (Güven, Samimiyet, Aşk) büyütür, bazen 💔 kırgınlık ya da 💞 mutluluk bırakır.',
    forward: 'Önden bir pozisyon: yüz yüzesiniz ya da önden giriyorsun; olunca sohbette şu anki pozisyon olur ve ❤️ / 💔 listesine girebilir.',
    backward: 'Arkadan bir pozisyon: sen arkasındasın, o önünde; olunca sohbette şu anki pozisyon olur ve ❤️ / 💔 listesine girebilir.',
    foreplay: 'Ön sevişmenin bir parçası: acele yok, 💗 Uyarılma yavaş yavaş yükselir ve asıl ana zemin hazırlanır.',
    outercourse: 'Girişsiz sevişme: her şey sürtünme, baskı ve dokunuşla ilerler; ısı yükselir ama son adım bekletilir.',
    eat: 'Ağızla, dille yaşanan bir an: tempo, nefes ve göz teması bu olayın yarısıdır.',
    undress: 'Soyunma anı: kıyafetler tek tek çıkar ve 👗 soyunma durumu değişir; çıkan parça bir sonraki olayları da etkiler.',
    cumming: 'Bir bitiş: nereye boşaldığın o anki pozisyona bağlıdır, hemen ardından miktar (Cumming Size) gelir.',
    'cumming size': 'Boşalmanın miktarı: o an ne kadar birikmiş olduğuna (💦 Cum) göre belirlenir.',
    protection: 'Korunma seçimi: izin verdiyse rahatlar, vermediyse itiraz eder ya da şart koşar.',
    korunma: 'Korunma seçimi: izin verdiyse rahatlar, vermediyse itiraz eder ya da şart koşar.',
    drinks: 'Bir içki: 🍷 Sarhoşluk yükselir; dili çözülür, cesareti artar, sınırları gevşer.',
    mode: 'Tempo ve tarz: sevişmenin hızını ve sertliğini değiştirir, 💥 Zevk çarpanı buna göre işler.',
    treatment: 'Muayene ve tedavi oyunu: doktor, hasta ve klinik havası.',
    femdom: 'O yönetir: emreder, sınırı o çizer, sen itaat edersin.',
    fantesy: 'Bir fantezi: başka bir fantezi gelene kadar sürer ve bütün cevaplarına kendi tonunu verir.',
    lactation: 'Onun ıslaklığı ya da sütünün ne kadar geldiğini anlatır; şiddeti o anki değerlere bağlıdır.',
    'pre-cumming': 'Senin ön sıvın: boşalmaya ne kadar yaklaştığını ele verir.',
    massage: 'Masaj: yağlı eller, gevşeyen kaslar ve her dokunuşta biraz daha artan gerilim.',
    pee: 'Islak bir fantezi: çişi, utancı ya da cüreti bu anın merkezinde.',
    shower: 'Duşta: ıslak ten, buhar ve kayan eller.', sauna: 'Saunada: sıcak, buharlı, nefesler ağırlaşmış.',
    'cool down': 'Sonrası: nefesler yatışır, sarılma, konuşma ve sakinleşme.',
    bull: 'Bull oyunu: başka bir erkek, sen ve o arasında kuralları önceden konmuş bir oyun.', 'bull story': 'Bull hikâyesinin bir sahnesi: kurallar, raporlar ve izlenen anlar.',
    squeeze: 'Sıkıştırma: onu kavrayıp bastırdığın, tenin tene kilitlendiği anlar.', nursing: 'Emzirme: göğüslerinden süt emersin, yakın ve şefkatli bir an.',
    licking: 'Yalama: dilin bedeninin bir yerinde yavaşça dolaşır; acele yok, her yalayış 💗 Uyarılma\'yı biraz daha yükseltir.',
    biting: 'Isırma: dişlerin tenine hafifçe ya da sertçe geçer; acıyla zevkin arasındaki ince çizgide bir an.',
    'her licks and bites': 'Bu sefer o sana yapar: dili ve dişleriyle senin bedenini keşfeder, 🥴 Zevk\'in yükselir.',
    'dick slap': 'Aletle vurma: kalçasına, uyluğuna, göğüslerine ya da yüzüne şaplatırsın; ses ve sarsıntı 💗 Uyarılma\'yı yükseltir.',
    'dick touch': 'Aletle değdirme: vurmadan, sadece tenine değdirip gezdirirsin; girişe hiç yaklaşmadan bekletir, sabrını tüketirsin.',
    slurping: 'Hüpletme: klitorisini, dudaklarını ya da kalça arasını ağzına alıp içine çekersin; emmeyi bırakmazsan o gelir.',
    'hand grab': 'Elle sıkma: kalçasını avuçlar, yoğurur, kendine çekersin ya da uyluğunu sıkarsın; sert sıkışlar 💜 iz bırakabilir.',
    'hand spank': 'Elle şaplak: kalçasına ya da uyluğuna avucunla vurursun; her şaplakta 😣 Acı biraz artar, ovmak yatıştırır.',
    'grip sex': 'Sevişirken elleri bırakmamak: kalçasını ya da uyluğunu kavrayıp her itişte kendine çekersin.',
    'hair sex': 'Saçına göre sevişme: kısa saçta ense, uzun saçta perde ve battaniye, rengine göre küçük sürprizler. Sadece saçı uyan kızda açılır.',
    'hair wrap': 'Saçını aletine dolar: spiral, örgü, fiyonk ya da halka; ıslak, kremli ya da ipekle. Omuz hizası ya da daha uzun saç gerekir.',
    'sleep foreplay': 'O uyurken, önceden verdiği izinle: çarşafı indirir, tenine dokunur, öpersin. Sadece gece 23:00–07:00 arası.',
    'sleep sex': 'Uykusunda, çok yavaş sevişme. Her olayda kıpırdayabilir ya da uyanabilir; uyanınca kuralına göre katılır ya da durursun.',
    'sleep after': 'Ertesi sabah: gece olanları hatırlar, rüya mı gerçek mi, emin olamaz.',
    'fetish play': 'Fetiş oyunları: deri eldiven, yağ, ayna ya da yüzüne oturan bir kız; ısınma fetişin kendisiyle başlar.',
    'fetish sex': 'Fetişle sevişme: lateks, yağ, buz ve mum, ayna, gözlük, yırtık çorap ya da boy farkı; her biri kendi bitişine bağlanır.',
    'foot play': 'Ayakla oyun: iki tabanının arasında ya da masanın altından tırmanan çoraplı bir ayak.',
    'foot sex': 'Ayakların hep işin içinde olduğu sevişme: omuzlarında bilekler, göğsünde tabanlar, ağzında parmaklar.',
    'lingerie play': 'Sütyen, külot, mayo ya da tayt: indirilen bir kap, çekilen bir külot, soyulan ıslak bir mayo, takip edilen bir dikiş.',
    'lingerie sex': 'Üstündekiler çıkmadan sevişme: sütyen yerinde, külot dizlerde, mayo yana çekili, tayt yırtık; her birinin kendi bitişi var.',
    'lap positions': 'Sen oturuyorsun, o kucağında: koltukta, sallanan sandalyede, battaniye altında ya da küvette; yüz yüze, ters ya da yan.',
    'deep sex': 'Sonuna kadar kökleyen, gözleri dolduran ya da inleten seks; her olay ya vajinal ya anal, bitişler de aynı delikten sonra gelir.',
    'deep after': 'Yoğun bir sevişmenin ardından: gözyaşlarını silmek, kısılan sesi, titreyen bacakları, ertesi sabahki komşu notu.',
    'soft inside': 'Boşaldıktan sonra çıkmadan: içinde yarı sert kalmak, aşırı hassas yavaş hareketler, kayıp çıkmak ya da içinde yeniden sertleşmek.',
    'inside after': 'İçinde kaldıktan sonra: çıkarken gelen o minik ses, avucunda taşan sıcaklık, banyoya sekerek yürüyüş, çabukluğa gülümseme.',
    'filled pussy': 'İçi önceki yükle dolu, sevişme sürüyor: her girişte taşan sıcaklık, ıslak sesler, karnında hafif bir dolgunluk.',
    'filled ass': 'Arkası önceki yükle dolu, sevişme sürüyor: kayganlık, karın gurultusu, hiçbir damla kaçmasın diye sıkılan kalça.',
    'filled after': 'Dolu kaldıktan sonra: tıpayla gün boyu taşımak, çömelip boşaltmak, ayna karşısında izletmek, sabah hâlâ sızmak.',
    'cultural positions': 'Kültürlere özgü pozisyonlar: Kama Sutra, Edo\'nun 48 pozu, Taocu metinler, Ovidius, Kokulu Bahçe ve Mısır papirüsü. 📜 olanlar kaynakta gerçekten var, ✨ olanlar esinli kurgu.',
    'stroke styles': 'Vuruşun kendisi: tamamen çıkıp girmek, sadece zonklamak, kalçayı döndürmek, sayarak durmak, açıyı aramak ya da hiç vurmadan sürtünmek.',
    'position mix': 'Yeni açılar ve geçişler: yukarı kaymış misyoner, yataktan sarkan baş, makas, kaşıkta anal, delik değiştirme ve oyuncakla çift doluluk.',
    'oral & tit mix': 'Ağız ve göğüslerin çeşitlemeleri: boğazda tutmak, yanağı şişirmek, mırıldanmak, ağızda ısıtmak; göğüs altından girmek, göğüslerin arasından ağza almak.',
    'fantasy penetration': 'Gerçek dışı ve oyunbaz girişler: diz arkası, saç topuzu, çorap deliği, göbek, dirsek, jöle beden, kıvrılan oyuncak, büyüyle büyümek ve düğüm.',
    'clench inside': 'O içindeyken kaslarını bilerek kullanır: tek bir sıkma, dalga, kalp atışı, sayarak sıkma, düello; önüyle ya da arkasıyla.',
    'clench after': 'Boşaldıktan sonra sıkma: seni içinde tutmak, gülerek dışarı itmek ya da hiçbir şey taşmasın diye mühürlemek.',
    'limb rubbing': 'Giriş yok, bedeninin başka yerleri seni sarar: avuçlar, bilek, kürek kemikleri, köprücük çukuru, boyun kıvrımı, kasık çizgisi, topuklar ya da baldırlar.',
    'limb after': 'Uzuvlarla sürtmeden sonra: dokunulan her yeri sayarak yıkamak, sırta losyon, en sevilen yeri seçmek.',
    'hug sex': 'Sarılırken içindesin: koala gibi asılı, göğüs göğüse, kilitli kollarla, slow dansta ya da kapıda karşılarken.',
    'hug rubbing': 'Sarılma seni aranızda sıkıştırır: iki karnın, göğüslerinin ya da uyluklarının arasında; giriş yok.',
    'hug after': 'Sarılmadan ayrılamamak: beş dakika daha, yapışan karınlar, sarılma sayımı, sarılı uyuyakalmak.',
    'belly dance show': 'Oryantal gösteri: sadece senin için dans eder; pullar, peçe, zil ve kalça. Her gösteri 💃 Dans sayacını bir kademe ısıtır.',
    'belly dance sex': 'Dans ederken sevişme: kalça düşürme, shimmy, sekiz çizme, karın dalgası, darbuka temposu; önden ya da arkadan. Önce en az bir kez dans etmiş olmalı (💃).',
    'belly dance after': 'Gösteriden sonra: saçılan pulları toplamak, nane çayı, ağrıyan kalçalar, sana shimmy öğretme denemesi.'
  };
  const EV_TELL_TAG = {
    vajinal: 'Önden, vajinal bir an: korunmanız neyse tepkisi ona göre şekillenir; içine bitersen hamilelik zarı da atılır.',
    anal: 'Arkadan, anal bir an: Anal Size\'ı ve anali sevip sevmemesi tepkisini belirler; hazır değilse yavaşlamanı ister.',
    oral: 'Oral bir an: dudaklar, dil ve nefes; ağzının dolu olması cümlelerini de değiştirir.',
    göğüs: 'Odak göğüslerinde: boyutu ve hassasiyeti hem onun hem senin cümlelerine yansır.',
    kalça: 'Odak kalçasında: kalça boyutu onun ve senin cümlelerini değiştirir.', bacak: 'Bacakları işin içinde: uylukları, dizleri ya da bacaklarıyla kurduğu kilit.',
    boşalma: 'Bu bir bitiş: 💦 Cum boşalır ve ardından ne kadar geldiği anlatılır.',
    gür: 'Gür bir boşalma: ancak yeterince birikince olur, taşar ve her yere ulaşır.', damla: 'Damla damla, yavaş bir bitiş: gevşemiş, sakin bir anın sonu.',
    sıkıştır: 'Sıkıştırma var: onu sıkıca kavrar, bastırır, kaçamayacağı kadar yakın tutarsın.', sürtünme: 'Giriş yok, sürtünme var: ısıyı yükselten, bekleten bir an.',
    kıyafet: 'Kıyafetler çıkmadan olur: kumaşın üstünden sürtünme ya da kıyafetin üstüne bitiş.', engel: 'Boşalmayı engellediği, seni kenarda beklettiği bir an; biriken sonunda çok daha gür gelir.',
    lezbiyen: 'İki kadın arasında yaşanır.', iseme: 'Islak bir fantezi: çiş bu anın merkezinde.', üçlü: 'Üç kişilik bir an: grup sohbetinde ikisi birlikte katılır.',
    hamile: 'Hamileliğe özel: büyüyen karnı, hassaslaşan göğüsleri ve hormonları bu anı şekillendirir.', süt: 'Sütlü bir an: göğüslerinde yeterince süt olmalı.',
    tedavi: 'Muayene ve tedavi havasında geçer.', bdsm: 'Bağlama, hükmetme ve teslimiyet oyunu; güven ve sınırlar burada her şeydir.',
    roleplay: 'Rol yapma: kostüm ve karakterle oynanır.', femdom: 'O yönetir: emreder, sen itaat edersin.', aldatma: 'Gizli bir ilişki: yakalanma korkusu ve suçluluk heyecanı bir arada.',
    el: 'Elleriyle yapılır.', yalama: 'Dille, yalayarak.', ısırma: 'Dişlerle, ısırarak.', vurma: 'Aletinle şaplatarak.', elsık: 'Ellerinle sıkarak.', şaplak: 'Avucunla şaplak atarak.', değdirme: 'Aletini sadece değdirip gezdirerek.', yüz: 'Odak yüzünde: yanağı, dudakları ya da dili.', iz: 'İz bırakır: kızarıklık ya da mor bir işaret, ertesi gün de görünebilir.', kondom: 'Kondomla ilgili: kondomun durumu tepkisini doğrudan değiştirir.',
    halloween: 'Cadılar Bayramı havasında: kostümlü, ürpertici.', kan: 'Vampir ve kan teması.', slime: 'Yapışkan slime teması.',
    tıpa: 'Tıpa işin içinde: takılıyken her an 💎 Açılma\'yı artırır; arkası doluyken pozisyonlar daha dar, bitişler tıpaya göre seçilir.', oyuncak: 'Oyuncakla: 📳 titreşim kademesi, kumanda ve takılı oyuncaklar bu anı şekillendirir.',
    saç: 'Saçla: saçı sarılır, tutulur ya da saçına boşalırsın; saçının boyu ve rengi bu anı belirler.',
    ayak: 'Ayaklarıyla: tabanları, parmakları ya da bilekleri bu anın merkezinde.', sütyen: 'Sütyeniyle: kapları, askıları ya da kopçası bu anın parçası.', külot: 'Külotuyla: çekilen, indirilen ya da hiç çıkmayan bir külot.', mayo: 'Mayoyla: ıslak kumaş, bronz izleri ve havuz kokusu.', tayt: 'Taytla: tenine yapışık, gergin ve yırtılmaya hazır.', kucak: 'Kucağında: sen oturuyorsun, tempoyu onun kalçası belirliyor.',lateks: 'Lateks ya da deri: parlak, sıkı ve her harekette gıcırdayan.',
    kök: 'Sonuna kadar: dibe kadar girip orada kalmak.', gözyaşı: 'Zevkten dolan gözler: acıdan değil, taşmaktan.', inilti: 'Sesini tutamıyor: inleme, çığlık ya da kısık bir ah.',
    içinde: 'Boşaldıktan sonra çıkmazsın: içinde kalırsın, o da bırakmaz.', cılız: 'Boşaldıktan sonra yarı sert: aşırı hassas, yavaş ve hâlâ içinde.', girerken: 'Daha girerken: ilk itişte ya da yarı yolda dayanamazsın.', vuruşla: 'Soktukça boşalma: her vuruşta bir dalga daha; ancak 💦 Cum yeterince doluysa.', dolu: 'Dölle dolu: vajinası ya da bağırsağı önceki yüklerle dolmuş, her hareket bunu hissettirir.',
    vuruş: 'Vuruşun biçimi: hız, derinlik ya da açı bu anın konusu.', daralt: 'İçeriden sıkar: kaslarıyla seni sıkar, sağar ya da bırakmaz.', fantezi: 'Gerçek dışı bir fantezi: oyunbaz, büyülü ya da anime havasında.',
    uzuv: 'Bir uzvun ya da kıvrımın arasında sürtünme: giriş yok, hamilelik ihtimali yok.', kol: 'Kollarıyla: ön kolu, üst kolu ya da kürek kemikleri.', kıvrım: 'Bir kıvrımda: kasık çizgisi, kucağın kıvrımı ya da topuklarının üstü.', sarılma: 'Sarılarak: sarılmanın kendisi bu anın merkezi.',
    yağ: 'Yağlı: her şey kayar, hiçbir yer tutulmaz.', ısı: 'Sıcak ve soğuk: buz ya da mum damlası tenine değer.', ayna: 'Ayna karşısında: ikiniz de kendinizi izlersiniz.',
    gözlük: 'Gözlüğü takılı kalır.', naylon: 'Çoraplı: naylonun dokusu her şeyi değiştirir.', hakimiyet: 'Güç ve boy farkı: biri öbürünü taşır, oturur ya da yukarıdan izler.',
    uyku: 'O uyurken: önceden izin verdiyse ve gece 23:00–07:00 arasıysa; uyku derinliği 😴 3\'ten 0\'a iner, uyanınca kuralı geçerli.',
    kültür: 'Bir kültürün aşk geleneğinden: Roma, Edo Japonya, Hindistan, Çin, Arap ve Osmanlı dünyası ya da eski Mısır.',
    kaynak: '📜 Kaynakta gerçekten var: adı ve tarifi tarihi bir metinde ya da eserde geçer (Kama Sutra, Su Nü Jing, Ovidius, Kokulu Bahçe, shunga, papirüs).',
    esinli: '✨ Esinli kurgu: kültürden ilham alır ama bu haliyle hiçbir kaynakta geçmez.',
    oryantal: 'Oryantal dans: kalçası, pulları ve ritmi bu anın merkezi; 💃 Dans sayacı ısındıkça açılır.'
  };
  const EV_TELL_FX = ['Olduğu an {fx}.', 'Etkisi hemen hissedilir: {fx}.', 'Bu anın ardından {fx}.'];
  const EV_TELL_PREV = ['Genelde {a} sonrasında gelir.', 'Çoğu zaman {a} ardından yaşanır.', 'Akışta sırası genelde {a} sonrasıdır.'];
  const EV_TELL_NEXT = ['Ardından çoğu zaman {b} gelir.', 'Sonrasında doğal devamı {b} olur.', 'Buradan genelde {b} yoluna geçilir.'];
  let evTellMemo = null;
  function evTell(e) {
    if (!e) return '';
    const R = MO().events.length + ':' + (MO().cats || []).length;
    if (!evTellMemo || evTellMemo.R !== R) {
      const prev = new Map();
      Object.entries(NEXT_EV).forEach(([a, bs]) => bs.forEach(b => { const k = low(b); if (!prev.has(k)) prev.set(k, []); prev.get(k).push(a); }));
      evTellMemo = { R, prev, P: new Map(allParams().map(p => ['p:' + p.id, p])), by: new Map(allEvents().map(x => [low(x.title), x])), m: new Map() };
    }
    const M = evTellMemo;
    if (M.m.has(e.id)) return M.m.get(e.id);
    const h = k => +sysHash([e.id, k]), pick = (a, k) => a[h(k) % a.length], T = x => (M.by.get(low(x)) || {}).title || x;
    const t = low(e.title), cat = catOfEv(e), cl = low(cat.label || ''), tg = (e.tags || []).map(low), out = [];
    const d = szFill(String(e.story || e.desc || evDescOf(e.title) || '').trim());
    if (d) out.push(/[.!?…]["”]?$/.test(d) ? d : d + '.');
    out.push(EV_TELL_CAT[cl] || `${cat.icon || ''} ${cat.label || 'Bu'}${subTxt(e)} bölümünden bir an${(cat.tags || []).includes(CHAT_TOP_TAG) ? '; olunca sohbette şu anki pozisyon olur ve ❤️ / 💔 listesine girebilir' : ''}.`.trim());
    tg.filter(x => EV_TELL_TAG[x] && EV_TELL_TAG[x] !== EV_TELL_CAT[cl] && !(x === 'boşalma' && cl === 'cumming')).slice(0, 3).forEach(x => out.push(EV_TELL_TAG[x]));
    const pl = tg.filter(x => x !== 'boşalma' && x !== 'hamile' && x !== 'süt' && EV_THEME.includes(x) && !EV_TELL_TAG[x]);
    if (pl.length || e.place) out.push(`Geçtiği yer: ${[...pl, e.place].filter(Boolean).join(', ')}.`);
    const fx = (e.onEffects || []).filter(f => +f.d).map(f => { const p = M.P.get(f.p); return `${p ? `${p.icon || ''} ${p.label}`.trim() : f.p} ${f.d > 0 ? '+' : '−'}${Math.abs(+f.d)}`; });
    if (fx.length && !/[+−]\s?\d/.test(d)) out.push(pick(EV_TELL_FX, 'fx').replace('{fx}', fx.join(', ')));
    const gate = [];
    if (e.weeks || tg.includes('hamile')) { const [a, b] = e.weeks || [1, 40]; gate.push(`sadece hamileyken (${a}–${b}. hafta)`); }
    if (e.milk != null) gate.push(`göğüslerinde en az ${+e.milk} 🍼 Süt varken`);
    const cm = cumMin(e);
    if (cm != null) gate.push(`senin 💦 Cum en az ${cm} olunca`);
    if ((e.wear || []).length) {
      const ns = e.wear.map(w => w[0] === '@' ? `${({ kalca: 'kalça', bacak: 'bacak', gogus: 'göğüs' })[w.slice(1)] || w.slice(1)} kıyafeti` : (clItem(w) || {}).name).filter(Boolean).slice(0, 4);
      gate.push(`üstünde ${ns.join(' / ') || 'kıyafet'} çıkarılmamışken`);
    }
    if (isLesEv(e)) gate.push('sadece lezbiyen ilişkide');
    if (e.marks) gate.push(`teninde en az ${e.marks} 💜 iz varken`);
    if (e.markVis) gate.push('görünür bir 💜 iz varken (boyun, omuz, dekolte)');
    if (e.markOld) gate.push('solmaya başlamış bir iz varken');
    if (e.wed) gate.push('kocası bilmeyen evli bir kızda');
    if (gate.length) out.push(`Ancak ${gate.join(', ')} olur.`);
    const mk = [...(e.mark || []).map(s => MARK_NAME[s] || s), ...(e.markMe || []).map(s => `sende ${MARK_NAME[s] || s}`)];
    if (mk.length) out.push(`💜 İz bırakır: ${[...new Set(mk)].join(', ')}; durum kartında sayılır ve günler içinde solar.`);
    if (e.markFx === 'refresh') out.push('💜 Bütün izleri tazeler.');
    if (e.markFx === 'fade') out.push('💜 İzleri bir gün daha soluk yapar.');
    const oc = (e.outcomes || []).filter(o => String(o.text || '').trim());
    if (oc.length) { const top = oc.slice().sort((a, b) => (+b.pct || 0) - (+a.pct || 0))[0]; out.push(`${oc.length > 1 ? `${oc.length} farklı sonucu var; en olası` : 'Sonucu'}: “${String(top.text).trim()}”${+top.pct ? ` (%${+top.pct})` : ''}.`); }
    const pv = [...new Set(M.prev.get(t) || [])].slice(0, 3).map(T), nx = (NEXT_EV[t] || []).slice(0, 3).map(T);
    if (pv.length) out.push(pick(EV_TELL_PREV, 'pv').replace('{a}', pv.join(' / ')));
    if (nx.length) out.push(pick(EV_TELL_NEXT, 'nx').replace('{b}', nx.join(', ')));
    const s = out.join(' ');
    M.m.set(e.id, s);
    return s;
  }
  function fixDesc1() {
    const mo = S().monia;
    if (!mo || S().descV >= 2 || !(mo.events || []).length) return;
    mo.events.forEach(e => { const d = evDescOf(e.title); if (d && !String(e.desc || '').trim()) e.desc = d; });
    S().descV = 2;
    save();
  }
  // 👗 bir kez (S().wearSetup1): gardırobu olmayan kayıtlı karakterlere kişiliğine göre rastgele "genelde giydikleri" ve bir kombin
  function fixWear1() {
    if (S().wearSetup1 || !CL.items.length) return;
    chars().forEach(c => { if (!(c.wardrobe || []).length) randWear(c); });
    S().wearSetup1 = 1;
    save();
  }
  // 😣 bir kez (S().painSetup1): karakter parametresi "Acı" ve 🕰️ her saat başı −10
  function fixPain1() {
    const mo = S().monia;
    if (!mo || S().painSetup1) return;
    let p = allParams().find(x => x.who !== 'me' && String(x.label).toLocaleLowerCase('tr') === 'acı');
    if (!p) { p = { id: 'u' + Store.uid(), icon: '😣', label: 'Acı', min: 0, max: 100, start: 0 }; mo.params = [...allParams(), p]; }
    const ck = clockCfg(), pid = 'p:' + p.id;
    if (!(ck.rules || []).some(r => r.p === pid)) mo.clock = { ...ck, rules: [...(ck.rules || []), { id: Store.uid(), every: 'hour', from: '00:00', to: '00:00', p: pid, d: -10 }] };
    S().painSetup1 = 1;
    save();
  }
  // 🦄 bir kez (S().fantTag1): "Fantesy" kategorisine 'fantesy' etiketi (❤️/💔 listelerine girer, rastgelede en fazla 2)
  function fixFant1() {
    const mo = S().monia;
    if (!mo || S().fantTag1 || !Array.isArray(mo.cats)) return;
    mo.cats = mo.cats.map(c => String(c.label || '').toLocaleLowerCase('tr').trim() === FANT_TAG && !(c.tags || []).includes(FANT_TAG) ? { ...c, tags: [...(c.tags || []), FANT_TAG] } : c);
    S().fantTag1 = 1;
    save();
  }
  // yeni cihazda kurulumlar sistem dosyasından gelen kuralların üstüne bir daha eklenebilir: aynı 🎚️ ve 🕰️ kurallar bir kez kalır
  function dedupeAuto() {
    const mo = S().monia;
    if (!mo) return;
    let changed = false;
    const uniq = (arr, key) => {
      const seen = new Set(), out = arr.filter(x => { const k = key(x); if (seen.has(k)) return false; seen.add(k); return true; });
      if (out.length !== arr.length) changed = true;
      return out;
    };
    if (Array.isArray(mo.bandRules)) mo.bandRules = uniq(mo.bandRules, r => [r.when, r.p, r.if || ''].join('|'));
    if (mo.clock && Array.isArray(mo.clock.rules)) mo.clock = { ...mo.clock, rules: uniq(mo.clock.rules, r => [r.every, r.from, r.to || '', r.p, r.d].join('|')) };
    if (changed) save();
  }
  // ⚡ eşik tetiklenince: kendi 💬 mesajı / 📈 etkileri (varsa, geçici olay olarak) + hedefi. 🔒 şartları (📊 / 🔘) sınırı geçen karaktere bakar
  const trCondsOk = (tr, ch) => (tr.conds || []).every(cd => condOk(cd, { done: new Set(), chars: ch === S().user ? [] : [ch] }));
  function trFire(tr, label) {
    const out = [], t = tr.ev ? trTarget(tr.ev) : null;
    if (tr.text || (tr.effects || []).length) out.push({ id: 'trg:' + (tr.id || ''), title: `⚡ ${label}`, text: `⚡ ${label}`, cat: 'mine', outcomes: [{ id: 'trg', text: tr.text || '', effects: tr.effects || [], pct: 100 }] });
    if (t) out.push(t);
    return out;
  }
  // ⚡ eşik hedefi seçenekleri (Sebep-sonuç paneli): olaylar, olayların sonuçları, ortak sonuçlar, tek sonuçlar
  function trOptions(cur) {
    const opt = (v, l) => `<option value="${esc(v)}"${v === cur ? ' selected' : ''}>${esc(l)}</option>`, evs = allEvents();
    const srcs = [...evs.filter(e => !sharedOf(e) && (e.outcomes || []).length).map(e => ({ k: e.id, s: trSource(e.id) })), ...sharedOuts().map(g => ({ k: 'grp:' + g.id, s: trSource('grp:' + g.id) }))].filter(x => x.s && x.s.outs.length);
    const short = t => { t = String(t || '').trim(); return t.length > 40 ? t.slice(0, 39) + '…' : t; };
    return `<optgroup label="🎯 Şu anki pozisyona uyan olay (aynı etiket)">${moCats().map(c => opt('match:' + c.id, `🎯 ${c.icon} ${c.label} · pozisyonla aynı etiketli`)).join('')}</optgroup>`
      + `<optgroup label="📜 Olay olur">${evs.map(e => opt(e.id, (e.emojis ? e.emojis + ' ' : '') + e.title)).join('')}</optgroup>`
      + (srcs.length ? `<optgroup label="🎲 Sebep → Sonuç (olay olmadan sonucu)">${srcs.map(x => opt(x.k.startsWith('grp:') ? x.k : 'oc:' + x.k, `${x.s.icon} ${x.s.title}`)).join('')}</optgroup>
        <optgroup label="🎯 Tek sonuç (kesin olur)">${srcs.flatMap(x => x.s.outs.filter(o => o.id).map(o => opt(`one:${x.k}|${o.id}`, `🎯 ${x.s.title} → ${short(o.text || (o.next ? '↪ sonraki olay' : 'etki'))} %${+o.pct || 0}`))).join('')}</optgroup>` : '');
  }
  // sonucu uygula: özel kelimeleri metinden çıkar, parametreleri değiştir; { text, lines }
  function applyOutcome(out, charIds) {
    const params = evParams(), effs = [...(out.effects || [])];
    const text = String(out.text || '').replace(PARAM_WORD, (all, sign, num, name) => {
      const p = params.find(x => x.name.toLowerCase() === name.trim().toLowerCase());
      if (!p) return all;
      effs.push({ p: p.id, d: (sign === '-' ? -1 : 1) * (+num || 1) });
      return '';
    }).replace(/\s{2,}/g, ' ').trim();
    const lines = [], changes = [], fired = [];
    effs.forEach(ef => {
      const p = params.find(x => x.id === ef.p), dlt = +ef.d || 0;
      if (!p || !dlt) return;
      // 🙋 senin parametren bir kez, sende değişir
      (isMine(p) ? [S().user] : charIds.map(byId).filter(Boolean)).forEach(ch => {
        const nm = ch === S().user ? userName() : ch.name.split(' ')[0];
        // ⏱️ Dayanıklılık + 💥 Mode: senin 🥴 Zevk artışın ölçeklenir (dayanıklılık düşük / mod sert → daha çabuk boşalırsın)
        const dd = ch === S().user && dlt > 0 && String(p.name || '').trim().toLocaleLowerCase('tr') === 'zevk' ? Math.max(1, Math.round(dlt * staminaMul() * modeMul())) : dlt;
        const [a, b] = paramStep(ch, p, dd), stuck = a === b;
        // 🍼 verdiği süt (litre, 🩺 CarmenKlinik'te görünür): Süt düşüşü × göğüs kapasitesi
        if (ch !== S().user && +a > +b && isMilkP(p)) ch.milkL = Math.round(((+ch.milkL || 0) + (a - b) / 100 * milkCap(ch)) * 1000) / 1000;
        if (!stuck) {
          lines.push(`${dlt > 0 ? '📈' : '📉'} ${nm} · ${p.label}: ${a || '—'} → ${b}`);
          changes.push({ who: nm, label: p.label, from: a, to: b, up: dlt > 0 });
        }
        // ⚡ sınırı bu değişimle geçtiyse eşik olayı; değer sınırda takılıysa (ör. Zevk 100'deyken +10) o yöne itmek de tetikler
        const x = +a || 0, y = +b;
        allTriggers().forEach(tr => {
          if (tr.p !== p.id || isNaN(y)) return;
          const v = +tr.v, hit = tr.op === '<=' ? (x > v && y <= v) || (stuck && dlt < 0 && y <= v) : (x < v && y >= v) || (stuck && dlt > 0 && y >= v);
          if (!hit || !trCondsOk(tr, ch)) return;
          const label = `${p.label} ${tr.op === '<=' ? '≤' : '≥'} ${v}`;
          trFire(tr, label).forEach(ev => fired.push({ ev, who: nm, text: `⚡ ${nm} · ${label} → ${ev.title}` }));
        });
      });
    });
    return { text, lines, changes, fired };
  }
  // 🌸 "event" etiketli kategoriden bir olay olunca: 🔘 Bakire → Hayır, Experience: Virgo → bir üst kademe (sonuçtan sonra)
  const VIRGIN_FIELD = 'bakire', VIRGIN_ITEM = 'Virgo';
  function virginFx(evId, charIds) {
    const e = allEvents().find(x => x.id === evId);
    if (!e || !(catOfEv(e).tags || []).includes(CHAT_TOP_TAG)) return [];
    const ps = evParams(), f = ps.find(p => p.bool && p.f.id === VIRGIN_FIELD), g = ps.find(p => p.g && p.g.items.includes(VIRGIN_ITEM)), out = [];
    charIds.map(byId).filter(Boolean).forEach(ch => {
      const who = ch.name.split(' ')[0];
      if (f && (ch.fields || {})[VIRGIN_FIELD]) { const [a, b] = paramStep(ch, f, -1); out.push({ who, label: f.label, from: a, to: b, up: false }); }
      if (g && ch.traits.includes(g.g.values[g.g.items.indexOf(VIRGIN_ITEM)])) { const [a, b] = paramStep(ch, g, 1); if (a !== b) out.push({ who, label: g.name, from: a, to: b, up: true }); }
    });
    return out;
  }

  // 📖 kitaptaki örnek sohbet: [kim, metin] → me: sen · her: karakter · ev: 📜 olay kartı · note: açıklama
  // senin mesajlarında ▶ dene: Bot deneyini o mesajla açar
  // 📚 kitaplarda olay adı emojisiyle (başlıktan bulunur; yoksa sade ad)
  const bkEv = t => { const e = allEvents().find(x => x.title === t); return `${e && e.emojis ? esc(e.emojis) + ' ' : ''}${esc(t)}`; };
  const bkChat = (title, rows) => `<div class="bk-chat"><div class="bk-chat-h">${title}</div>${rows.map(([k, t]) => k === 'note' ? `<div class="bk-cn">✒️ ${t}</div>` : k === 'ev' ? `<div class="bk-cev">${t}</div>`
    : k === 'me' ? `<div class="bk-cb me">${t}<button type="button" class="bk-try" data-bktry="${esc(t)}" title="Bot deneyinde dene">▶ dene</button></div>` : `<div class="bk-cb ${k}">${t}</div>`).join('')}</div>`;
  // 💁‍♀️ Lia'nın kitaptaki kenar notları (bölüm adına göre)
  const BOOK_LIA = {
    'Sohbetin temelleri': '# yazmayı unutma, en hızlı yol o! Bir de alttaki ⚡ kısayollar var 😉',
    'Olaylar ve sonuçlar': 'Yüzdeleri toplam 100\'ü geçirme, yoksa bazıları hiç çıkmaz 🙈',
    'Parametreler ve durumlar': 'Barlar sağ üstte; artınca küçük "+5" uçar, izle 👀',
    'Ortak sonuçlar ve etiketler': 'Bir kez yaz, her yerde geçsin. Tembellerin en iyi dostu 😌',
    'Eşik olayları': 'Eşik tetiklenmiyorsa önce değerin gerçekten arttığına bak!',
    'Pozisyonlar ve bitiş': 'Yeni pozisyona bir bitiş etiketi ver, gerisi kendiliğinden 🎯',
    'Cumming: miktar ve meni': 'Arka arkaya ikinci tur? Cum düşük, döl sulu olur 😏',
    'Onun orgazmı': 'Önce onu ısıt. Lia\'nın sırrı: Eat → Eat → Orgazm 💗',
    'Sohbet saati': 'Gece yarısından sonra karakterler uykulu ama durmaz 🌙',
    'Korunma ve hamilelik': 'Riskli günlerde 🩸 kartta 🔥 görünür; dikkat!',
    'İzinler ve kurallar': 'Nothing\'e izin veren, hiçbir korunmayı reddetmez. Kural kural 📏',
    'İdeal bir seans': 'Acele etme; öpüşerek başla, sonra yavaş yavaş… 💋',
    'Bot modu: karakter nasıl cevap verir': 'Karakter anlamadıysa 🧪 Bot deneyinde 📭 Eksik cevaplar\'a bak!',
    'Bir seans, baştan sona': 'Bunu bir kere baştan sona dene, her şey yerine oturur ✨',
    'Örnek mesajlaşmalar': '▶ dene\'ye bas, cevapların hepsini gör 🧪',
    'Daha çok örnek': 'Aynı soruyu farklı karakterlere sor; kişilik her şeyi değiştirir 🎭',
    'Puan sistemi': 'Puan biriktirilmez! Sadece hangi cevabın kazandığını söyler 🎯',
    'Yeni dinamikler': 'Acı yükselirse Gentle\'a geç, rahatlar 💕',
    'Bot modu nedir?': 'Kurallar senin elinde; ne kadar çok yazarsan karakter o kadar canlı 🤖',
    'Kurallar nasıl eşleşir?': '"ahhhh" ile "ah" aynı sayılır, uzatmaktan korkma 😄',
    'Cevap yolları': 'Karakter soru sorduysa önce senin evet / hayır\'ına bakar!',
    'Durum baloncukları': 'Barları izle: Zevk 70\'i geçince "boşal" demeye başlar 😏',
    'Kural yazma rehberi': 'Önce 📭 eksik cevaplara bak; en çok tekrar edeni yaz ✍️',
    'Seans nedir?': 'Boşalmayı sen yazmazsın; değerler dolunca kendiliğinden gelir 💦',
    'Seans türleri': 'Bir türü tasarımcıda aç, sonra kendine göre değiştir 🧪',
    'Akıcı geçişler': 'Cowgirl\'den Missionary\'ye yuvarlanmak benim favorim 💞',
    'Kendi seansını tasarla': 'Puanı 80\'in üstüne çıkarabilir misin? 😉',
    'Değerleri okumak': 'Acı 30\'u geçtiyse Gentle; ben söylemiş olayım 💕',
    'Kayıt ve kurulumlar': 'Arada bir 💾 yedek al, içim rahat etsin 🙏',
    'Sohbetin dışındaki dünya': 'Bir otel ayarla, bir oyuncak sipariş et… gerisi sohbette 😏',
    'Seansı siteyle hazırla': 'Jakuzili süit + masaj yağı = benim favori seansım 🛁',
    'İnternet nedir?': 'İlan kızlarından biri gözüne çarptıysa bir mesaj yeter, artık senin karakterin 💌',
    'Carmen.com': 'Kondom şartını ilandan oku, sohbette sürpriz yaşama 🛡️',
    'CarmenFans': 'Haftanın kostümünü kaçırma; her pazartesi değişiyor 📢',
    'CarmenStay': 'Gece 22:00 rezervasyonu en romantiği 🌙',
    'CarmenFlix': 'Islak Boya\'yı 3x hızda izleme, tadını çıkar 🍿',
    'Carmentagram': 'Dün geceki sevişmeden sonra onun profiline bir bak 😏📸',
    'CarmenLive': 'Hedefi doldur, sürprizi gör 🎯',
    'CarmenParty': 'Utangaç bir kıza önce selam ver, sonra iltifat… dansa sonra kaldır 💃',
    'CarmenShop': 'Ekspres kargo bir dakika; sabırsızlara göre 📦',
    'CarmenJobs': 'Mülakatta ⚡ kısayoldaki rol olayına dokun, gerisi akar 💼',
    'CarmenKlinik': 'Riskli günlere bak, sonra karar ver 🩸',
    'Confessly': 'Maç itirafını okudun mu? Her gol sesinde… 😂⚽',
    'Nerede saklanır?': 'İlan kızları tarayıcıda; sevdiğini kaybetme, mesaj at 💾'
  };
  // bölüm adları ve takma adları kitapta bağlantı olur (her biri sayfada ilk geçtiği yerde)
  const BOOK_ALIAS = { 'Eşik olayları': ['eşikler', 'Eşik'], 'Puan sistemi': ['puan'], 'Sohbet saati': ['🕰️ saat'], 'Ortak sonuçlar ve etiketler': ['Ortak sonuç'], 'İdeal bir seans': ['ideal seans'],
    'Orgazm olayları': ['Uyarılma'], 'Korunma ve hamilelik': ['Condom'], 'İzinler ve kurallar': ['📏 Kurallar'], 'Cumming: miktar ve meni': ['döl miktarı'], 'Yeni dinamikler': ['Acı', 'döngü'] };
  /* 📘 sözlük: kitapta terime dokununca baloncuk (bölümde ilk geçtiği yer). ch: ayrıntılı bölüm */
  const GLOSS = [
    ['Zevk', '🥴 Senin boşalma isteğin. Pozisyonlar +8, Foreplay +1–3 artırır; 80\'i geçince pozisyona uyan boşalma gelir.', 'Pozisyonlar'],
    ['Uyarılma', '💗 Onun orgazma yakınlığı. Eat olayları artırır (Squirt +40); 80\'de Orgazm gelir ve sıfırlanır.', 'Orgazm olayları'],
    ['Şehvet', '🔥 Onun birikmiş arzusu. Her Eat +10; orgazmın ıslaklığını (Drops … Squirt Woter) belirler, saatte −5 söner.', 'Orgazm olayları'],
    ['Cumming sayısı', '🔁 Bu turda kaç kez boşaldığın. Döl yoğunluğunu belirler (0 → Hyper-concentrated, 5+ → Azoospermia); Holding −1 yapabilir.', 'Cumming: miktar ve meni'],
    ['Cum', '💦 Ne kadar boşalabileceğin (döl rezervi). Boşalma 10–50 düşürür, saat başı +10 dolar; miktarı (Watery … High Sperm) belirler.', 'Cumming: miktar ve meni'],
    ['boşalma', '🏷️ Gerçekten boşalan Cumming olaylarının etiketi. Holding, Hard Holding ve Cock Ring\'de yoktur; miktar ve yoğunluk olayları bunu bekler.', 'Boşalma olayları'],
    ['ortak sonuç', '🔗 Birçok olayın paylaştığı tek sonuç listesi (ör. "Etiket sonuçları": her pozisyonda Zevk +8). Bir kez yazılır, hepsinde geçer.', 'Ortak sonuçlar ve etiketler'],
    ['eşik', '⚡ Bir değer sınırı geçince kendiliğinden olan olay (Zevk ≥ 80 → boşalma, Uyarılma ≥ 80 → orgazm).', 'Eşik olayları'],
    ['Acı', '😣 Onun canının yanması. Dar + büyük, anal, Rough artırır; Gentle (−14), Foreplay ve Eat azaltır; 60+ "dur, acıtıyor".', 'Pozisyonlar'],
    ['Aşk', '❤️ Sana olan sevgisi. Foreplay, iltifat ve orgazm artırır; hitabı ("aşkım") ve ısrara razı olmasını belirler.', 'Parametreler ve durumlar'],
    ['Güven', '🤝 Sana güveni. 15 ve altında özel sorulara kaçamak cevap verir; izinsiz korunma düşürür.', 'Parametreler ve durumlar'],
    ['Samimiyet', '🫂 Yakınlık. Her pozisyon ve Foreplay artırır; cevapların sıcaklığını etkiler.', 'Parametreler ve durumlar'],
    ['Süt', '🍼 Hamileyken göğüslerindeki süt. Saat başı +5 dolar, orgazmda Milk olayı gelir ve −30.', 'Orgazm olayları'],
    ['Holding', '✋ Boşalmayı erteler: Zevk düşer, Cum birikir, bazen döl yoğunlaşır; %20 tutamazsın.', 'Boşalma olayları'],
    ['Woter', '💧 Onun orgazmındaki ıslaklık: Drops, Low-volume, Normal, High-volume, Squirt.', 'Orgazm olayları'],
    ['doğurganlık', '🌱 Karakterin hamile kalma yatkınlığı (0–100). Hamilelik yüzdesini ölçekler; döngü günü çarpar (riskli gün ×1,8).', 'Korunma ve hamilelik'],
    ['riskli gün', '🔥 Döngünün 11–16. günleri: hamilelik ihtimali ×1,8. Regl günlerinde ×0,15.', 'Yeni dinamikler'],
    ['Mode', '💥 Pozisyonun şiddeti: Gentle, Passionate, Assertive, Rough, Brutal, inletmeli, bağırtmalı, ağlatmalı. Acı\'yı ve cevapların tonunu değiştirir.', 'Pozisyonlar'],
    ['Outercourse', '🍌 İçeri girmeden pozisyonlar (oral, göğüs, kalça, bacak, el). Acı ve hamilelik yok.', 'Pozisyonlar'],
    ['Foreplay', '💋 Isınma: Kissing, Hugging, Show… Zevk az, Aşk ve Samimiyet çok artar; Acı −6.', 'Pozisyonlar'],
    ['etiket', '🏷️ Olaya verilen anahtar kelime (vajinal, anal, oral, göğüs…). Pozisyonun bitişini ve ortak sonuçları eşler.', 'Ortak sonuçlar ve etiketler'],
    ['durum baloncuğu', '📊 Ana cevabın altına gelen ek mesaj: Zevk, Acı, korunma, saat, ilişki gibi o anki duruma göre.', 'Durum baloncukları'],
    ['gevşek eşleşme', '🔓 Senin mesajında kelimeler başka sırada ya da biri eksik olsa da kuralın düşük puanla yarışa girmesi.', 'Kurallar nasıl eşleşir?'],
    ['ilan kızı', '🌹 Carmen.com\'daki rastgele kızlar. Mesaj, rezervasyon, sipariş ya da başvuru yapınca karakterlerine eklenir.', 'İnternet nedir?'],
    ['VIP', '👑 Carmen.com\'da seçkin ilanlar: fiyatlar 2,5 kat, puan yüksek; Fans aboneliği de pahalı.', 'Carmen.com'],
    ['kondom şartı', '🛡️ İlandaki kural: ✅ izinlerinde Nothing, hap, sabah hapı ya da dışarı boşalma yoksa kondomsuz görüşmez.', 'Carmen.com'],
    ['haftanın kostümü', '📢 CarmenFans\'ta her hafta değişen kostüm; sevdiği fanteziye uyan önce gelir.', 'CarmenFans'],
    ['bahşiş', '💸 CarmenLive\'da gönderdiğin para; tutara göre dans, Show, kostüm, oyuncak ya da özel yayın.', 'CarmenLive'],
    ['kargo', '📦 CarmenShop siparişi; süre dolunca teslim edilir, oyuncak ⚡ olay olur, giyim gardıroba girer.', 'CarmenShop']
  ];
  const glossOf = w => GLOSS.find(g => g[0].toLocaleLowerCase('tr') === String(w).toLocaleLowerCase('tr'));
  // ❓ bu ekranın kitap bölümü (sayfa başlıklarındaki düğme)
  const CTX_BOOK = { home: 'Sohbetin temelleri', messages: 'Sohbetin temelleri', chat: 'Sohbetin temelleri', esles: 'Sohbetin temelleri', create: 'İzinler ve kurallar', p: 'Parametreler ve durumlar',
    hikayeler: 'Olaylar ve sonuçlar', monia: 'Olaylar ve sonuçlar', senaryo: 'Olaylar ve sonuçlar', olay: 'Olaylar ve sonuçlar', sonuc: 'Olaylar ve sonuçlar', gruplar: 'Ortak sonuçlar ve etiketler', kategoriler: 'Ortak sonuçlar ve etiketler',
    kurallar: 'İzinler ve kurallar', izin: 'İzinler ve kurallar', bot: 'Kural yazma rehberi', deney: 'Bot deneyi ve eksik cevaplar', me: 'Kayıt ve kurulumlar',
    internet: 'İnternet nedir?', carmen: 'Carmen.com', fans: 'CarmenFans', otel: 'CarmenStay', canli: 'CarmenLive', parti: 'CarmenParty', shop: 'CarmenShop', is: 'CarmenJobs', klinik: 'CarmenKlinik', itiraf: 'Confessly', creative: 'CarmenCreative', flix: 'CarmenFlix', gram: 'Carmentagram', oyun: 'Problematic Subjects', choise: 'CarmenChoise',
    gothic: 'Gothic.com', meisove: 'Meisove.com', booble: 'Booble', okul: 'CarmenSchool', sehir: 'CarmenCity', kesinti: 'Kesintiler', halloween: 'Halloween', station: 'CarmenStation', hub: 'CarmenHub' };
  const ctxKey = () => { const r = ui.route || {}; if (r.name === 'monia') return r.id === 'flix' ? 'flix' : ['sonuc', 'gruplar', 'kategoriler', 'olay'].includes(r.id) ? r.id : r.id ? 'senaryo' : 'monia'; if (r.name === 'kurallar' && r.id === 'izin') return 'izin'; return r.name || 'home'; };
  const ctxHelp = () => ''; // ❓ kitap bölümü butonu kaldırıldı (v957)
  document.addEventListener('click', e => {
    if (!e.target.closest('[data-ctxhelp]')) return;
    e.preventDefault();
    const [id, i] = bookIdx(CTX_BOOK[ctxKey()] || 'Sohbetin temelleri');
    openBook(id, i);
  });
  /* 👤 "Senin karakterin" kutusu: bölümün konusuna göre seçili karakterin değerleri (karakter bu tarayıcıda hatırlanır) */
  const bookCharId = v => { try { if (v != null) localStorage.setItem('amor-stories:bookchar', v); return localStorage.getItem('amor-stories:bookchar') || ''; } catch (e) { return v || ''; } };
  const BOOK_ME = {
    'Pozisyonlar ve bitiş': ['body', 'love'], 'Pozisyonlar': ['body', 'love'], 'Akıcı geçişler': ['body', 'love'], 'Yeni dinamikler': ['perm', 'body'],
    'Cumming: miktar ve meni': ['cum', 'perm'], 'Boşalma olayları': ['cum', 'perm'], 'Onun orgazmı': ['org'], 'Orgazm olayları': ['org'],
    'Korunma ve hamilelik': ['perm'], 'İzinler ve kurallar': ['perm'], 'İzinlere göre tepkiler': ['perm'],
    'Parametreler ve durumlar': ['vals', 'cum'], 'Değerleri okumak': ['vals', 'cum'], 'Seans nedir?': ['vals', 'cum'], 'Durum baloncukları': ['vals', 'cum'], 'Eşik olayları': ['vals', 'cum'],
    'İdeal bir seans': ['love', 'body'], 'Seans türleri': ['love', 'body'], 'Bir seans, baştan sona': ['love', 'body'],
    'Kişilik, ton ve yazım': ['pers', 'love'], 'Sorular ve karşı sorular': ['pers', 'love'], 'Canlı karakter': ['pers', 'love'],
    'Carmen.com': ['perm', 'love'], 'CarmenKlinik': ['perm'], 'CarmenLive': ['vals'], 'CarmenFans': ['love']
  };
  function bookMeFacts(ch, kinds) {
    const low = s => String(s || '').toLocaleLowerCase('tr'), nm = esc(ch.name || 'Karakter'), out = [];
    const cp = l => { const p = allParams().find(x => x.who !== 'me' && low(x.label) === l); return p ? paramVal(ch, p) : null; };
    const mp = l => { const p = allParams().find(x => x.who === 'me' && low(x.label) === l); return p ? paramVal(S().user || {}, p) : null; };
    const band = (v, list) => list.find(([n]) => v <= n)[1];
    const titles = ids => feelEvents(ids || []).map(e => esc(e.title)).join(', ');
    const sg = n => (n > 0 ? '+' : '') + n;
    kinds.forEach(k => {
      if (k === 'body') {
        const tv = ['Pussy Size', 'Anal Size', 'Weight', 'Boob Size', 'Butt Size', 'Experience', 'Dominance'].map(g => traitVal(ch, g) && `${g}: <b>${esc(traitVal(ch, g))}</b>`).filter(Boolean);
        if (tv.length) out.push(`🧬 ${tv.join(' · ')}`);
        const pains = ['Missionary', 'Doggy', 'Spooning Anal', 'Rough Anal'].map(t => { const e = evByT(t); return e && `${t} ${sg(painDelta(e, ch))}`; }).filter(Boolean);
        if (pains.length) out.push(`😣 ${nm}'in her pozisyonda Acı'sı${(S().user || {}).size ? ` (senin ${+S().user.size} cm ile)` : ''}: <b>${pains.join(' · ')}</b>; Gentle −14, Foreplay −6`);
      }
      if (k === 'love') {
        if ((ch.likes || []).length) out.push(`❤️ Sevdikleri: ${titles(ch.likes)}`);
        if ((ch.dislikes || []).length) out.push(`💔 Sevmedikleri: ${titles(ch.dislikes)}`);
      }
      if (k === 'perm') {
        out.push(`✅ İzin verdikleri: ${titles(ch.allows) || '—'} · 🚫 Vermedikleri: ${titles(ch.denies) || '—'}`);
        if ((ch.fields || {}).hamile) out.push(`🤰 ${nm} hamile${pregWeek(ch) ? ` (${pregWeek(ch)}. hafta)` : ''}: içine boşalmak risk değil`);
        else {
          const ph = CYCLE[cyclePhase(ch)], f0 = (ch.fields || {})[FERT_ID], fert = Math.min(100, (f0 === '' || f0 == null ? 50 : +f0) * ph.mul);
          out.push(`🩸 Döngünün ${cycleDay(ch)}. günü: ${ph.icon} ${ph.label} · 🌱 doğurganlık ${f0 === '' || f0 == null ? 50 : +f0} → Vaginal Creampie'de korunmasız hamile kalma ihtimali <b>%${Math.round(Math.min(100, 50 * fert / 50))}</b> (Condom olursa %0)`);
        }
      }
      if (k === 'cum') {
        const z = mp('zevk'), c = mp('cum'), n = mp('cumming sayısı');
        if (z != null) out.push(`🥴 Senin Zevk'in <b>${z}</b>${z >= 80 ? ': boşalma eşiğinde' : `: boşalmaya ${80 - z} kaldı (~${Math.ceil((80 - z) / 8)} pozisyon)`}`);
        if (c != null) out.push(`💦 Cum <b>${c}</b> → şimdi boşalırsan <b>${band(c, [[14, 'Watery'], [39, 'Low-volume'], [69, 'Normal'], [89, 'Thick White'], [100, 'High Sperm']])}</b>`);
        if (n != null) out.push(`🔁 Cumming sayısı <b>${n}</b> → yoğunluk <b>${band(n, [[0, 'Hyper-concentrated'], [1, 'Polyzoospermia'], [2, 'Normozoospermia'], [4, 'Oligospermia'], [999, 'Azoospermia']])}</b>`);
      }
      if (k === 'org') {
        const u = cp('uyarılma'), s = cp('şehvet'), m = cp('süt');
        if (u != null) out.push(`💗 ${nm}'in Uyarılma'sı <b>${u}</b>${u >= 80 ? ': orgazm eşiğinde' : `: ${80 - u} kaldı (bir Cunnilingus +25, Squirt +40)`}`);
        if (s != null) out.push(`🔥 Şehvet <b>${s}</b> → şimdi orgazm olursa <b>${band(s, [[19, 'Drops'], [44, 'Low-volume'], [69, 'Normal'], [89, 'High-volume'], [100, 'Squirt']])} Woter</b>`);
        if (m != null && (ch.fields || {}).hamile) out.push(`🍼 Süt <b>${m}</b>${m < 10 ? ': süt gelmez' : ' → orgazmda Milk da gelir'}`);
      }
      if (k === 'vals') {
        const vs = allParams().filter(p => p.who !== 'me').map(p => `${p.icon || ''} ${esc(p.label)} <b>${paramVal(ch, p)}</b>`);
        if (vs.length) out.push(`📊 ${vs.join(' · ')}`);
      }
      if (k === 'pers') {
        const pers = (ch.traits || []).filter(t => !t.includes(':'));
        out.push(`🎭 Kişilik: ${pers.length ? pers.map(esc).join(', ') : '—'} · ❤️ Aşk <b>${cp('aşk') ?? 0}</b> · 🤝 Güven <b>${cp('güven') ?? 0}</b>${(cp('güven') ?? 0) <= 15 ? ' (özel sorulara kaçamak cevap verir)' : ''}`);
      }
    });
    return out;
  }
  /* 📖 Carmen Kitabı (🧭 CarmenGuide, #/guide): her bölüm bir sayfa; kaldığın bölüm bu tarayıcıda hatırlanır (amor-stories:book) */
  const BOOK = [
    { icon: '💬', title: 'Sohbetin temelleri', sub: 'kim yazar, olaylar nasıl girer', body: `
      <p>Carmen'de yapay zeka yok: hikayeyi sen yazarsın. Sohbette alttaki avatara ya da 🔁 Taraf'a dokunarak <b>kimin yazdığını</b> seçersin; ⇄ Sırayla açıksa taraf her mesajdan sonra kendiliğinden değişir. 📝 Not ortada bir anlatım satırıdır.</p>
      <p>Hikayeye üç yoldan <b>olay</b> girer:</p>
      <ul><li><b># ile</b>: mesaj kutusuna <code>#doggy</code> gibi yazıp olayı seç. Olay mesaj kutusunun üstünde 📜 bekler: istersen yanına metin yaz ("#Missionary aşkım sana köklüyorum şu an") ve gönder; metin senin mesajın olur, ardından olay yazılır (karakter olaya cevap verir). Kutu boşken Enter olayı hemen yazar, ✕ ile çıkarırsın. 🎲 sonucu karakterden gelir.</li>
        <li><b>🎬 Senaryo</b>: senaryonun olayları sırayla 📜 kart olarak gelir.</li>
        <li><b>Tetiklenme</b>: bir sonucun ↪ sonraki olayı, ⚡ eşikler, 🎚️ değere göre olaylar ve 🕰️ saat kendiliğinden olay getirir.</li></ul>
      <p>Bir olay olunca sırasıyla: 🎲 sonucu seçilir → 📈 etkileri uygulanır → ⚡ "olunca" etkileri uygulanır → zincirdeki olaylar (↪, ⚡, 🎚️) ardından gelir. Zincir en fazla <b>3 adım</b> derine iner (sonsuz döngü olmasın).</p>` },
    { icon: '🎲', title: 'Olaylar ve sonuçlar', sub: 'yüzdeler, şartlar, etkiler', body: `
      <p>Her olayın 🎲 <b>sonuçları</b> vardır (Monia → 🎲 Sebep-Sonuç ya da olay editörü). Olay olunca yüzdelere göre <b>bir</b> sonuç seçilir; toplam %100'den azsa kalan yüzde "sonuç yok"tur.</p>
      <ul><li><b>📈 Etki</b>: parametreyi artırır / azaltır ya da 🔘 durumu Evet / Hayır yapar. Sonuç metnine <code>{+Aşk}</code>, <code>{-10 Güven}</code> yazmak da etki ekler.</li>
        <li><b>🔒 Şart</b>: 📜 olduysa / 🚫 olmadıysa, 📊 parametre ≥ / ≤, 🔘 durum. Şart tutmazsa sonuç 🛡️ <b>olmadı</b> olarak görünür.</li>
        <li><b>⭐ Varsayılan</b>: seçilen sonucun şartı tutmazsa onun yerine bu olur.</li>
        <li><b>↪ Sonraki olay</b>: bu sonuç çıkarsa ardından gelecek olay (sonuç metnine <code>#</code> yazarak da seçilir).</li>
        <li><b>⚡ Olunca etkileri</b> (olay editörü): sonuç ne çıkarsa çıksın, olay olduğu için uygulanır.</li></ul>
      <p><b>"Olduysa" şartları harcanır:</b> Condom bir ilişkiyi korur. Şartta kullanılınca harcanır; sonraki ilişkiyi korumak için Condom yeniden olmalı.</p>` },
    { icon: '📊', title: 'Parametreler ve durumlar', sub: 'karakterin ve senin değerlerin', body: `
      <p>📊 <b>Parametreler</b> (Sebep-Sonuç → 📊) iki çeşittir:</p>
      <ul><li><b>👤 Karakterin</b>: her karakterin kendi değeri (Güven, Aşk, 🔥 Şehvet, 💗 Uyarılma, 🍼 Süt…). Sohbette 📊 durum kartında görünür.</li>
        <li><b>🙋 Senin</b>: bir tane, sende (🥴 Zevk, 💦 Cum, 🔁 Cumming sayısı). Sağ üstteki dikey barlarda görünür.</li></ul>
      <p>🔘 <b>Durumlar</b> (Hamile, Bakire, Korunma…) karakterin aç / kapa alanlarıdır; 📊 kartta dokunarak da değiştirebilirsin.</p>
      <p>Parametreler elle değişmez; sadece sonuçlar, ⚡ olunca etkileri, ⚡ eşikler ve 🕰️ saat kuralları değiştirir. Her parametrenin en az / en çok sınırı vardır, değer bu aralıkta kalır.</p>
      <p>🌱 <b>Doğurganlık</b>: hamile bırakan sonuçların yüzdesi karakterin doğurganlığıyla ölçeklenir: %50 olduğu gibi, %0 hiç, %100 iki katı.</p>` },
    { icon: '🔗', title: 'Ortak sonuçlar ve etiketler', sub: 'bir kez yaz, birçok olayda geçsin', body: `
      <p>🔗 <b>Ortak sonuç</b>: birden çok olay aynı sonuç listesini kullanır. Olayları tek tek seçebilir ya da <b>🏷️ olay etiketine</b> / <b>🗂️ kategori etiketine</b> bağlayabilirsin.</p>
      <p>Bir olayda hangi sonuçların geçerli olduğu şu sırayla belirlenir:</p>
      <ol><li>Olayı <b>adıyla</b> seçmiş ortak sonuç,</li><li>olayın <b>kendi</b> sonuçları,</li><li><b>etiketi</b> tutan ortak sonuç.</li></ol>
      <p>Örnek: "Etiket sonuçları" 🗂️ <code>event</code> kategorilerindeki her pozisyonda 🥴 Zevk +8 verir (💋 Foreplay'de "Foreplay ısınma" ile sadece +1–3); ama Vaginal Creampie gibi kendi sonucu olan olayda devre dışı kalır.</p>
      <p>Kategori etiketlerinin özel anlamları: <code>event</code> = pozisyon / sohbette üstte, sevdiği-sevmediği listeleri; <code>if</code> = ✅ izin verdiği / 🚫 vermediği; <code>result</code> = Cumming sonuçları.</p>` },
    { icon: '⚡', title: 'Eşik olayları', sub: 'bir değer sınırı geçince', body: `
      <p>⚡ <b>Eşik</b>: bir parametre sınırı geçince tetiklenir: <i>≥ yükselince</i> ya da <i>≤ düşünce</i>. Değer sınırda takılıysa (ör. Zevk 100'deyken +10) o yöne itmek de tetikler.</p>
      <p><b>Hedef</b> şunlardan biri olabilir:</p>
      <ul><li>🎯 <b>Şu anki pozisyona uyan olay</b>: seçilen kategoriden, en son olan pozisyonla <b>aynı etiketi</b> taşıyan olay.</li>
        <li>📜 bir <b>olay</b> olur,</li>
        <li>🎲 bir olayın <b>sonuçları</b> (olay olmadan), 🔗 bir <b>ortak sonuç</b> ya da 🎯 <b>tek bir sonuç</b> (kesin),</li>
        <li>— hedef yok: sadece eşiğin kendi mesajı / etkileri.</li></ul>
      <p><b>⋯</b> ile eşiğe 💬 mesaj, 📈 etki (ör. 🥴 Zevk −100) ve 🔒 şart (📊 / 🔘) eklenir. Sohbette önce eşiğin kendi mesajı ve etkileri, sonra hedefi gelir.</p>` },
    { icon: '🎯', title: 'Pozisyonlar ve bitiş', sub: 'Zevk yükselince hangi Cumming?', body: `
      <p>"Şu anki pozisyon" sohbette en son olan, 🗂️ <code>event</code> etiketli kategorideki olaydır (Forward, Backward, Foreplay, Outercourse, Eat). Pozisyonlar <b>bitiş yeri</b> etiketi taşır; Cumming olayları da aynısını:</p>
      <table class="bk-t"><tr><th>Etiket</th><th>Pozisyonlar</th><th>Bitiş</th></tr>
        <tr><td>vajinal</td><td>Missionary, Cowgirl, Doggy, Spooning, Standing, Lap Sex…</td><td>Vaginal Creampie</td></tr>
        <tr><td>anal</td><td>Cowgirl / Standing / Rough / Spooning Anal, Standing doggy</td><td>Anal Creampie</td></tr>
        <tr><td>oral</td><td>Blowjob, Deepthroat, Oral Sex, 69</td><td>Oral Creampie, Mouth / Face Cumming</td></tr>
        <tr><td>göğüs</td><td>Titfuck, Reverse Titfuck</td><td>Tit Cumshot</td></tr>
        <tr><td>bacak</td><td>Footjob, Legjob</td><td>Leg Cumshot, Legs Creampie</td></tr>
        <tr><td>kalça</td><td>Buttjob, Hotdogging</td><td>Ass Cumshot</td></tr>
        <tr><td>el</td><td>Handjob, Masturbation</td><td>Face Cumming</td></tr>
        <tr><td>kondom</td><td>Condom Buttjob, Hotdogging, Titfuck, Handjob, Legjob</td><td>Condom Cumshot</td></tr></table>
      <p><b>Akış:</b> her pozisyon 🥴 Zevk'i artırır → <b>Zevk ≥ 80</b> → 🎯 Cumming kategorisinden pozisyonla aynı etiketli olay (birden çok uyan varsa rastgele) → Zevk −100.</p>
      <p>Yeni pozisyon eklediğinde ona bir bitiş etiketi vermen yeter.</p>` },
    { icon: '💦', title: 'Cumming: miktar ve meni', sub: 'Cum rezervi ve Cumming sayısı', body: `
      <p>Gerçekten boşalan Cumming olayları 🏷️ <code>boşalma</code> taşır (Holding, Cock Ring, Hard Holding hariç). Böyle bir olay olunca ardından iki olay gelir; ikisi de <b>boşalmadan önceki</b> değere bakar:</p>
      <table class="bk-t"><tr><th>💦 Cum</th><th>Miktar</th></tr>
        <tr><td>0–5</td><td>Dry Orgasm</td></tr><tr><td>6–14</td><td>Watery</td></tr><tr><td>15–39</td><td>Low-volume</td></tr><tr><td>40–69</td><td>Normal</td></tr><tr><td>70–89</td><td>Thick White</td></tr><tr><td>90–100</td><td>High Sperm</td></tr></table>
      <table class="bk-t"><tr><th>🔁 Cumming sayısı</th><th>Meni yoğunluğu</th></tr>
        <tr><td>0</td><td>Hyper-concentrated (4/4)</td></tr><tr><td>1</td><td>Polyzoospermia (3/4)</td></tr><tr><td>2</td><td>Normozoospermia (2/4)</td></tr><tr><td>3–4</td><td>Oligospermia (1/4)</td></tr><tr><td>5+</td><td>Azoospermia (0/4)</td></tr></table>
      <p>Her boşalma 🔁 Cumming sayısını +1 yapar, "Cumming" ortak sonucu 💦 Cum'u 10–50 düşürür (Vaginal Creampie'de −30). 🕰️ her saat başı Cum +10 ve sayı −1 ile toparlanırsın.</p>
      <p>🫙 Biriktirme: Holding, Cock Ring, Hard Holding, Still Inside, Stop-Start, Tease &amp; Deny ve Hold Together her olduğunda 💦 Cum +5. Ne kadar uzun tutarsan boşalma o kadar gür olur.</p>
      <p>💧 Ön sıvı: Zevk 25 / 45 / 65'i geçince gelir; miktarı 💦 Cum'a bağlı (0–29 az, 30–69 normal, 70+ çok) ve Zevk yükseldikçe bir kademe artar.</p>
      <p>🌊 Patlama: 🏷️ gür bitişler sadece 💦 Cum 90+ iken gelir; Over Her Head, Wall Behind Her, Ceiling Shot ve Untouched Burst 100 ister. Cum 100'e ulaşınca (ya da 100'deyken bir tutma daha gelince) Zevk 60+ ise dokunmadan Untouched Burst olur.</p>
      <p>Aralıklar Sebep-Sonuç → 🎚️ <b>Değere göre olay</b>'da değişir.</p>` },
    { icon: '💗', title: 'Onun orgazmı', sub: 'Eat, Woter ve Milk', body: `
      <p>Eat olayları karakterin <b>💗 Uyarılma</b>'sını (Cunnilingus +25, Breastfeeding +30, Facesitting +20, On Mouth +15, Squirt +40) ve <b>🔥 Şehvet</b>'ini (+10) artırır. 🍼 <b>Breastfeeding</b>: göğüslerini emersin; hamileyse sütünü içersin (Süt −10), Aşk +3.</p>
      <p><b>Uyarılma ≥ 80</b> → 💗 <b>Orgazm</b> olayı, Uyarılma sıfırlanır. Ardından:</p>
      <table class="bk-t"><tr><th>🔥 Şehvet</th><th>Şiddet</th></tr>
        <tr><td>0–19</td><td>Drops Woter</td></tr><tr><td>20–44</td><td>Low-volume Woter</td></tr><tr><td>45–69</td><td>Normal Woter</td></tr><tr><td>70–89</td><td>High-volume Woter</td></tr><tr><td>90–100</td><td>Squirt Woter</td></tr></table>
      <p>🔘 <b>Hamile ise</b> ayrıca 🍼 Süt'e göre Milk gelir (10–29 Drops … 90–100 Squirt Milk; 10'un altında süt yok). Orgazm Süt'ü 30 azaltır.</p>
      <p>Şehvet her Eat'te birikir: aynı seansta orgazmlar güçlenir. 🕰️ her saat başı Süt +5 dolar, Şehvet −5 söner.</p>` },
    { icon: '🕰️', title: 'Sohbet saati', sub: 'mesaj başına ilerleyen zaman', body: `
      <p>Her sohbetin bir saati vardır (sol üstte, ör. 🌙 23:35 · 2. gün). Sohbet <b>başlangıç saatinde</b> başlar, her mesajda (senin ya da onun) <b>mesaj başına dakika</b> kadar ilerler. Saate dokunarak o sohbetin saatini, hızını değiştirebilir ya da kapatabilirsin.</p>
      <p>Saat kuralları (Sebep-Sonuç → 🕰️ Saat):</p>
      <ul><li><b>her mesajda</b>: aralıktaki her mesajda (ör. 22:00 – 02:00 → 🔥 Şehvet +1). Sessizdir, barlarda görünür.</li>
        <li><b>her saat başı</b>: aralıktaki her saat başında (ör. 00:00 – 00:00 = bütün gün → 💦 Cum +10).</li>
        <li><b>saat gelince</b>: günde bir kez (ör. 03:00 → 🤝 Güven −5).</li></ul>
      <p>Aralıklar gece yarısını geçebilir. Saatin değiştirdiği değerler de ⚡ eşikleri tetikler.</p>` },
    { icon: '🛡️', title: 'Korunma ve hamilelik', sub: 'Condom, Vaginal Creampie', body: `
      <p><b>Vaginal Creampie</b>'nin kendi sonucu: %50 "{ben} hamile kaldı" (🔘 Hamile → Evet), şartı <b>🚫 Condom olmadıysa</b>. Condom olduysa 🛡️ olmadı görünür ve Condom harcanır.</p>
      <p>Yüzde 🌱 doğurganlığa göre ölçeklenir. Hamile olunca 📊 kartta parlayan bir çip ve kutlama efekti çıkar; Hamile iken orgazmda süt de gelir.</p>
      <p>Bir olayın ⚡ olunca etkileri sonuç belirlendikten <b>sonra</b> uygulanır: şartlar olaydan önceki değere bakar.</p>
      <p><b>🎈💊 Bitiş korunma sonuçları</b> (hamile bırakabilen bitişlerde, hamile değilken; sonuç baloncuğu olarak gelir):</p>
      <table class="bk-t"><tr><th>Sonuç</th><th>Ne zaman</th><th>Ne olur</th></tr>
        <tr><td>💥 Kondom yırtık çıktı</td><td>kondom takılıyken %5</td><td>Korunma kalkar, 👶 açılır; ⚡ Morning-After Pill</td></tr>
        <tr><td>🎈 Kondom içeride kaldı</td><td>kondom takılıyken %3</td><td>Aynısı + Güven −5; ⚡ Pregnancy Test</td></tr>
        <tr><td>💊 Hap korudu</td><td>hap izni varken %96</td><td>👶 o bitişte gelmez (sessiz)</td></tr>
        <tr><td>💊 Hapı unuttu</td><td>hap izni varken %4</td><td>Hap korumaz, 👶 açılır; ⚡ Morning-After Pill</td></tr>
        <tr><td>💊 Sabah hapı</td><td>korunmasızken (Nothing / Try for Baby yok) %20</td><td>👶 o bitişte gelmez; ⚡ Morning-After Pill</td></tr></table>
      <p><b>🎲 Bitiş ek sonuçları</b> (bütün Cumming olaylarında, birbirinden bağımsız):</p>
      <table class="bk-t"><tr><th>Sonuç</th><th>Ne zaman</th><th>Ne olur</th></tr>
        <tr><td>😰 Gecikme korkusu</td><td>korunmasız içine bittiyse ve hamile kalmadıysa %15</td><td>"Ya tuttuysa?" · Güven −3; ⚡ Pregnancy Test</td></tr>
        <tr><td>🍼 Süt geldi</td><td>hamileyse ya da 🍼 Süt ≥ 60 ise %25</td><td>Süt +10; ⚡ Breastfeeding</td></tr>
        <tr><td>🧾 İz kaldı</td><td>boşaldığın yerde kıyafeti hâlâ giyiliyse %15</td><td>Parçada leke kalır, Get Dressed'te onu lekeli giyer; evliyse 🕵️ Şüphe +3</td></tr>
        <tr><td>🦵 Bacakları titriyor</td><td>💥 Mode Rough / Brutal iken %20</td><td>😣 Acı +5; ardından 🕊️ Gentle Mode gelir</td></tr></table>
      <p>Hepsini zar atıp görmek için: <a href="#/sonuc">🎲 Sonuç deneyi</a></p>` },
    { icon: '✅', title: 'İzinler ve kurallar', sub: 'Oluştur kuralları, ✅/🚫', body: `
      <p>Karakterin ✅ <b>izin verdiği</b> / 🚫 <b>vermediği</b> olaylar <code>if</code> etiketli kategorilerden (Protection) seçilir. Bir olay ya bir listede ya ötekinde olur.</p>
      <p><b>📏 Kurallar</b> (Oluştur → 📏, iki sekme): <i>"Eğer şu varsa → şunlar olamaz"</i>. Örn. ✅ Nothing → 🚫 hiçbir şey olamaz: Nothing'e izin veren hiçbir korunmayı reddetmez. Kurala aykırı seçenek seçilemez, 🎲 rastgele de seçmez; kayıtlı karakterlerin izinleri açılışta ve kayıtta kendiliğinden düzelir.</p>
      <p>✅ İzin kuralları sekmesinde (ya da Oluştur → ✅ İzinler → ⚙️) 🎲 rastgelede kaç ✅ / 🚫 seçileceğini de belirlersin.</p>` },
    { icon: '💞', title: 'İdeal bir seans', sub: 'hangi sırayla, neden', body: `
      <p>Lia sohbette bu sırayı izler; her aşamada o kategoriden (önce karakterin ❤️ sevdiklerinden, 💔 sevmediklerini atlayarak) öneri verir.</p>
      <table class="bk-t"><tr><th>Aşama</th><th>Kategori</th><th>Neden</th></tr>
        <tr><td>💋 Isınma</td><td>Foreplay</td><td>Öpüşme, sarılma; yakınlık kurulur</td></tr>
        <tr><td>👅 Onu ısıt</td><td>Eat</td><td>💗 Uyarılma ve 🔥 Şehvet birikir; ilk orgazmı gelir</td></tr>
        <tr><td>🤲 Dokunuş</td><td>Outercourse</td><td>🥴 Zevk'in yavaş yavaş artar</td></tr>
        <tr><td>🛡️ Korunma</td><td>Protection</td><td>Condom bir ilişkiyi korur, sonra harcanır</td></tr>
        <tr><td>❤️ Önden</td><td>Forward</td><td>Vajinal pozisyonlar</td></tr>
        <tr><td>🍑 Arkadan</td><td>Backward</td><td>İstersen anal pozisyonlar</td></tr>
        <tr><td>💦 Bitiş</td><td>Cumming</td><td>Zevk 80 → pozisyona uyan bitiş kendiliğinden gelir</td></tr>
        <tr><td>🤗 Sonrası</td><td>Foreplay</td><td>Sarılma; 🕰️ saat ilerledikçe Cum ve Süt toparlanır</td></tr></table>
      <p><b>Lia'nın anlık önerileri</b> sıradaki aşamanın önüne geçer:</p>
      <ul><li>💗 Uyarılma 55'i geçtiyse: bir Eat daha onu bitirir.</li>
        <li>🥴 Zevk 60'ı geçtiyse: uzatmak istersen Holding / Cock Ring.</li>
        <li>Önden ya da arkadan geçmeden: korunma yoksa Condom (Nothing'e izin veriyorsa önermez).</li>
        <li>Onun orgazmından ya da senin bitişinden sonra: sarılma ve dinlenme.</li></ul>
      <p>Tempo için Mode olaylarını (Gentle → Passionate → Rough) araya serpiştirebilirsin.</p>` },
    { icon: '🤖', title: 'Bot modu: karakter nasıl cevap verir', sub: 'olaylar, komutlar, sorular, durumlar', body: `
      <p>Bot modu her sohbette varsayılan açıktır (⋯ menüsünden kapatılır). Karakter senin mesajına ve yazdığın olaylara kurallardan (Ben → 💾 Veri → 🤖 Bot editörü) cevap verir.</p>
      <ul><li><b>Olaylara</b>: olayın adına, etiketine ve kategorisine göre. Zincirde boşalma ya da onun orgazmı varsa ona cevap verir; boşalmada pozisyona ve 💧 döl miktarına, orgazmda 💦 Woter / Milk şiddetine göre. Cumming Size ve Lactation olaylarının her birinin elle yazıldığında da kendi cevabı var.</li>
        <li><b>Özelliklerine göre</b>: Pussy / Anal / Boob / Butt Size, ⚖️ Weight, 👑 Dominance ve Experience cevabı değiştirir; ❤️ sevdiği olayda daha zevkli, 💔 sevmediğinde isteksizdir. Pozisyon, boşalma ve orgazmda bazen kilosuna göre bir baloncuk daha gelir ("Üstündeyim ama tüy gibiyim 🪶", "Beni kaldırabilecek misin? 😳").</li>
        <li><b>🗣️ Komutlar</b>: "daha sert", "yavaş", "dön", "üstüme gel", "gel buraya", "beni öp", "sarıl", "ağzına al", "bacaklarını aç", "arkadan", "soyun", "yüzüme otur", "memelerinle", "aç memeni", "kalçanı göster / kaldır", "diz çök", "ağzını aç", "yat", "içine girmek istiyorum", "memenin arasına sokmak istiyorum" → cevap verir ve uygun olay kendiliğinden olur (🚫 izin vermediği seçilmez, ❤️ sevdiği öne çıkar).</li>
        <li><b>❓ Sorular</b>: "memelerin kaç beden", "dar mısın", "arkan dar mı", "kalçan kaç beden", "daha önce hiç yaptın mı", "bakire misin", "ne seversin", "neyi sevmezsin", "korunuyor musun", "hamile misin", "kaç yaşındasın", "nerelisin" → kendi bilgileriyle. Ayrıca: en sevdiğin pozisyon, fantezin, nereye boşalayım (korunmasına göre), beni seviyor musun / güveniyor musun / özledin mi / evlenir misin (Aşk, Güven), kıskanır mısın, sevgilin var mı, bebek ister misin, hamile kalırsan, sütün var mı, ıslandın mı, sert mi yavaş mı, ilk seferin, kaç kişiyle oldun, seks / anal / oral sever misin, kondom, hap, en hassas yerin, burcun, mesleğin, ne giyiyorsun, kaç kez geldin / boşaldım (bu sohbette), adın ne, dokunabilir miyim, en çok neyimi seviyorsun, canın ne istiyor, "içine gireyim, dışarı boşalırım" (korunmasına göre), kondomsuz olur mu, benden iyisi oldu mu, boyutun ("18 santim…": sayıyı okur, darlığına ve deneyimine göre cevaplar, hatırlar), en son ne zaman, kaç kez gelebilirsin, yutar mısın, yüzüne boşalsam, hamile bırakayım mı, arkadan girebilir miyim, nerede yapmak istersin, mastürbasyon, oyuncak, bağlanma, tahrik ediyor muyum, nasıldı. Aynı soru farklı söylenişlerle ve Türkçe karakter olmadan da tanınır. 🤝 Güven 15 ve altındaysa özel sorulara kaçamak cevap verir; kişiliğine göre cevabı çerçeveler (Utangaç "S-söylemem gerekiyor mu? 🙈 …", Kibirli "… kıskandın mı? 💅"). Cevaptan sonra bazen karşı soru sorar ("Peki sen beni seviyor musun? 🥺"); evet / hayır'ın dinlenir.</li></ul>
      <p><b>📊 Ek baloncuk</b> (bir tane, öncelik sırasıyla): bitişte hamile kaldı / kondom korudu / hap / "hani çıkaracaktın" · aşama geçişi ("Artık hazırım… gir içime") · ilk kez / yine / hep bunu · önden pozisyonda Zevk 50+ iken korunmasına göre ("çıkar dışarı boşal", "merak etme hap alırım") · senin Zevk / Cum / Cumming sayın · onun Uyarılma 60+, 3+ orgazm, süt, Şehvet 80+ · 💞 ilişki · hamileyse.</p>
      <p><b>💞 İlişki</b>: karakterin ❤️ Aşk (40+ "sana karşı bir şeyler hissediyorum", 70+ "seni seviyorum"), 🤝 Güven (15 ve altı "sana güvenebilir miyim?", 70+ "sana tamamen güveniyorum"), 🫂 Samimiyet 60+ ve 😤 Kıskançlık 60+ değerleri. Normal sohbet mesajlarında en önde gelir. Pozisyonlar Samimiyet ve Güven'i +1, Foreplay ayrıca Aşk'ı +2, onun orgazmı Aşk'ı +5 artırır; 💔 sevmediği olay Güven −3, Aşk −1; Kıskançlık saatte −2 söner.</p>
      <p><b>🔁 Tekrar yok</b>: bir kuralın son seçilen cevapları (en fazla 10) bir daha seçilmez.</p>
      <p><b>❔ "Beğendin mi?"</b>: sevişirken karakter onay sorar ("Böyle iyi mi?", "Hoşuna gidiyor mu?"); "evet / çok / harika / devam…" dersen aynı pozisyonla devam edilir, "hayır / beğenmedim / başka…" dersen başka bir pozisyona (önce ❤️ sevdiklerine) geçilir.</p>
      <p><b>🧪 Bot deneyi</b> (ayrı sayfa: 🧭 CarmenGuide → 🧪 Bot deneyi): kendi deney karakterini kur (şablondan, 🎲 rastgele ya da boş; özellikler, ❤️ / 💔, ✅ / 🚫, değerler); 💬 bir mesaj yaz, 📜 bir olay seç (boşalmada pozisyonu da) ya da 📊 bir durum seç. Uyan bütün kurallar puanıyla, 🏆 kazananı ve o karakter için doldurulmuş bütün cevaplarıyla listelenir; ❤️ sever / 💔 sevmez ile o yolları da görürsün. Pozisyon / boşalma / orgazm seçince ⚖️ Weight'e göre kilo baloncuğunun bütün cümleleri de listelenir. Sohbete bir şey yazılmaz.</p>
      <p><b>❔ Karakterin soruları</b>: olaydan sonra bazen soru sorar ("Daha sert mi istiyorsun?", "Devam edelim mi?", "Ağzıma almamı ister misin?", "Arkadan denemek ister misin?", "Beni yalar mısın?", "İçime mi boşalacaksın?", bitişten sonra "Bir daha mı?"). Sonraki mesajın "evet / tamam / hadi…" ya da "hayır / istemem / olmaz…" ise ona göre cevap verir ve uygun olay olur (ör. evet → Rough, hayır → Gentle). "İçime mi?" sorusunun cevabı korunmasına göre değişir.</p>
      <p><b>💐 İltifat / 💢 kabalık</b>: "güzelsin, harikasın, tatlısın…" → ❤️ Aşk +2, 🫂 Samimiyet +1; "seni seviyorum" → Aşk +3; kaba söz → 🤝 Güven −3, Aşk −1 (Sebep-Sonuç → 🤖'den değiştirilir).</p>
      <p><b>💬 Hitap</b>: <code>{sen}</code> Aşk'a göre değişir: 30'un altında adın, 30–69 adın / canım / tatlım, 70+ aşkım / bebeğim. Soğuk ve Resmi konuşur karakterler hep adınla seslenir; adın için <code>{ad}</code>.</p>
      <p><b>🕰️ Saat</b>: normal sohbette gece (22–04) "gece yarısı konuşmaları en güzeli", sabah (05–10) "günaydın… dün gece harikaydı", akşam (18–21) selamı; sevişirken 01–05 arası "uykum geldi ama durma".</p>
      <p><b>🎭 Kişilik ve ⌨️ yazım tarzı</b>: kişilik cevaba bazen kendi ekini yapar (Flörtöz 😘, Kibirli "tabii ki 💅", Çocuksu "hihi 🙈", Gizemli "…belki 🤫"…); iltifat, "seni seviyorum" ve kabalığa kişiliğe göre ayrı cevaplar vardır. Utangaç, Flörtöz, Romantik, Soğuk, Kibirli, Alaycı, Neşeli, Duygusal, Çocuksu, Şımarık, Asi ve Özgüvenli karakterlerin sevişirken, boşalınca, orgazm olunca, hamileyken ve korunma anlarında kendi konuşmaları var ("🎭 Kişilik" kuralları; olaylarda yarı yarıya, durumlarda çoğu zaman öne geçer). Yazım tarzı her cevabı dönüştürür: hep küçük harf, emoji kullanmaz (Soğuk da), emoji sever, harf uzatır, noktalama kullanmaz, çok güler (sjsjsj), kısa yazar (tek baloncuk), argo, sesli mesaj 🎤, geç cevap verir (daha uzun "yazıyor…").</p>
      <p><b>🎭 Ton</b>: son Mode (Gentle 💕 … Brutal "*soluk soluğa*") ve süren fantezi (Cat Girl "miyav", Bondage "*ellerim bağlı*", Cheating "*fısıldayarak*") cevaplara eklenir.</p>
      <p><b>🦄 Fanteziler</b> (🏷️ <code>fantesy</code> kategorisi): her fantezinin kendi cevapları var; fantezi başka bir fantezi gelene kadar sohbette kalır, pozisyonlar, ön sevişme ve boşalma çoğu zaman o fanteziyle cevaplanır (Doggy Girl + arkadan "Dört ayak üstünde, efendim"), kişiliğe göre de değişir. Rastgele karakterde ❤️ / 💔 listelerine en fazla 2 fantezi girer.</p>
      <p>Cevaplarda yer tutucular: <code>{sen}</code> <code>{ben}</code> <code>{ö:Boob Size}</code> <code>{sever}</code> <code>{sevmez}</code> <code>{izin}</code> <code>{izinyok}</code> <code>{olay}</code> <code>{yaş}</code> <code>{cevap:yaş}</code> <code>{cevap:şehir}</code> <code>{cevap:hamile}</code>.</p>` },
    { icon: '🧭', title: 'Bir seans, baştan sona', sub: 'tetiklenmeler nasıl zincirlenir', body: `
      <ol><li>Saat 22:00. <code>#kissing</code> → 💋 Foreplay: ❤️ Aşk +5, 🫂 Samimiyet +4, 🥴 Zevk sadece +1–3 (öpüşerek boşalınmaz).</li>
        <li><code>#cunnilingus</code> → 💗 Uyarılma 25, 🔥 Şehvet 10; senin 🥴 Zevk'in +8.</li>
        <li>Birkaç Eat daha → Uyarılma 80'i geçer → ⚡ <b>Orgazm</b> → Şehvet 40 → <b>Low-volume Woter</b>; Hamile değilse süt yok.</li>
        <li>🥴 Zevk <b>boşalma isteğidir</b>, 💦 Cum <b>ne kadar boşalabileceğin</b>: Zevk yükseldikçe "boşal" der, Cum doluysa "çok birikmiş" der.</li>
        <li>Pozisyonlar Zevk +8 → yaklaşık 10 pozisyonda <code>#rough anal</code> 80'i geçer → ⚡ 🎯 <b>Anal Creampie</b> (anal etiketi) → Zevk −100.</li>
        <li>Anal Creampie 🏷️ boşalma → 💦 Cum 100 → <b>High Sperm</b>, 🔁 sayı 0 → <b>Hyper-concentrated</b>; sonra Cum düşer, sayı 1 olur.</li>
        <li>Saat ilerler; her saat başı Cum +10, sayı −1, Süt +5, Şehvet −5.</li>
        <li>Hemen ikinci tur: Cum düşük → Low-volume; sayı 1 → Polyzoospermia.</li></ol>
      <p>Bir şey tetiklenmiyorsa bak: değer gerçekten artıyor mu (barlar), eşik doğru parametrede mi, olayın etiketi var mı, 🔒 şart tutuyor mu?</p>` },
    { icon: '💌', title: 'Örnek mesajlaşmalar', sub: 'bot modunda neye nasıl cevap gelir', body: `
      <p>Aşağıdaki sohbetler bot modu açıkken gerçekten olabilecek akışlar. Cevaplar havuzdan rastgele seçilir; senin sohbetinde başka cümleler gelebilir.</p>
      ${bkChat('🍒 Soru sormak', [['me', 'memelerin kaç beden?'], ['her', '95… elin yeter mi bakalım? 😏🍒'], ['note', 'Boob Size: 95 olan bir karakter. 🤝 Güven 15 ve altındaysa kaçamak cevap verirdi.'], ['me', 'memeni emebilir miyim'], ['her', 'İkisine birden yetişebilecek misin? 😏🍒'], ['her', 'Peki sen benim neyimi seviyorsun? 👀'], ['note', 'Cevaptan sonra bazen karşı soru sorar; "evet / hayır"ın dinlenir.']])}
      ${bkChat('🗣️ Komut vermek', [['me', 'dön'], ['ev', '📜 🍑 Doggy'], ['her', 'Kalçamı kaldırdım, gel 😈'], ['note', 'Komut uygun olayı kendiliğinden yazar; 🚫 izin vermediği seçilmez, ❤️ sevdiği öne çıkar.']])}
      ${bkChat('💋 Isınma → onun orgazmı', [['ev', '📜 💋 Kissing'], ['her', 'Dudakların çok yumuşak 💗'], ['note', 'Foreplay ❤️ Aşk +5, 🫂 Samimiyet +4 verir; 🥴 Zevk sadece +1–3.'], ['ev', '📜 👅 Cunnilingus'], ['ev', '📜 💗 Orgazm · Normal Woter'], ['her', 'Ahhh! Geliyorum… geldim… 😵‍💫💦'], ['note', '💗 Uyarılma 80\'i geçti → Orgazm; 🔥 Şehvet\'e göre Woter.']])}
      ${bkChat('❔ Onay sorusu', [['ev', '📜 ❤️ Missionary'], ['her', 'Üstümde ağırlığını hissetmek çok güzel 💗'], ['her', 'Böyle iyi mi? 🥺'], ['me', 'evet çok'], ['ev', '📜 ❤️ Missionary'], ['note', '"Evet" → aynı pozisyonla devam; "hayır / başka" → önce ❤️ sevdiklerinden başka bir pozisyon.']])}
      ${bkChat('💦 Bitiş ve korunma', [['note', 'Pull-Out Method\'a ✅ izin veren karakter, 🥴 Zevk 50\'yi geçince:'], ['her', 'Hadi çıkar dışarı boşal… sakın içime 😳'], ['ev', '📜 💦 Vaginal Creampie · Thick White Cumming'], ['her', 'Gözlerimin içine bakarak içime boşaldın 😩💦'], ['her', 'Hani çıkaracaktın?! 😳'], ['note', 'Pozisyona göre bitiş cümlesi, 💦 Cum\'a göre döl miktarı, korunmasına göre ek baloncuk.']])}
      ${bkChat('🦄 Fantezi', [['ev', '📜 🐱 Cat Girl'], ['her', 'Miyav… bugün senin kedinim 🐱'], ['ev', '📜 🍑 Doggy'], ['her', 'Kuyruğumu kaldırdım, miyav 😼'], ['note', 'Fantezi başkası gelene kadar sürer; pozisyonlar ve "çok azdım" gibi sözler o fanteziyle cevaplanır.']])}
      ${bkChat('🎭 Rol yapma', [['ev', '📜 👩‍🏫 Kadın Hoca – Öğrenci (Üniversite)'], ['her', 'Öğrencim, ofis saatimde ne işin var? 😏🎓'], ['ev', '📜 ❤️ Cowgirl'], ['her', 'Öğrencim… Gözlerime bak, kim hoca kim öğrenci? 😈'], ['note', 'Rol sürerken sana rolüne göre hitap eder: Patronum, Hocam, Memur bey, Öğrencim…']])}
      ${bkChat('🎭 Kişilik farkı', [['me', 'güzelsin'], ['her', 'G-gerçekten mi? 🙈💗'], ['note', 'Utangaç bir karakter. Kibirli olsaydı:'], ['her', 'Biliyorum 💅 ama söylemen hoş'], ['note', 'İltifat ❤️ Aşk +2, 🫂 Samimiyet +1; kabalık 🤝 Güven −3.']])}
      <p>Devamı bir sonraki sayfada. Kendi denemelerin için 🧭 CarmenGuide → 🧪 <b>Bot deneyi</b>: deney karakterini kur, mesajı yaz, bütün olası cevapları gör.</p>` },
    { icon: '💬', title: 'Daha çok örnek', sub: 'sorular, ilişki, hamilelik, roller', body: `
      <p>Aynı karakter, farklı anlar. Her örnekte cevabı neyin seçtirdiği ✒️ notunda yazıyor.</p>
      ${bkChat('📏 Boyut sormak', [['me', '18 santim aletim var, hoşuna gider mi?'], ['her', '18 santim… ben çok darım, ikiye bölersin beni 😩'], ['note', 'Pussy Size: Tight. Sayıyı mesajdan okur ve hatırlar.'], ['me', 'kaç santim seversin'], ['her', '14-16 santim bana fazlasıyla yeter, darım 😳 Seninki 18, beni zorlar 😩']])}
      ${bkChat('🛡️ Kondomsuz olur mu?', [['me', 'kondom takmasak olur mu ya'], ['her', 'Hap içiyorum, olur 😏'], ['note', 'Control Pill\'e ✅ izin veriyor. Pull-Out\'a izin verseydi: "Olur ama dışarı boşalacaksın 😳"; hiçbirine vermeseydi: "Olmaz, kondomsuz asla 😣".']])}
      ${bkChat('🍼 Süt', [['me', 'sütün var mı?'], ['her', 'Göğüslerim taşıyor, sütüm var 🍼🥵'], ['me', 'sütünü içmek istiyorum'], ['her', 'Em de akıtayım ağzına 🥵🍼'], ['note', '🔘 Hamile ve 🍼 Süt 70. Hamile değilse: "Önce hamile bırakman lazım 😏🍼".']])}
      ${bkChat('🍑 Kalça', [['me', 'kalçanı yalamak istiyorum'], ['her', 'Kalçamı yala ama içeri yok 😣'], ['note', 'Anal\'i 💔 sevmiyor. Seviyor olsaydı: "Deliğimi yala, hazırla beni 🥵".']])}
      ${bkChat('💞 İlişki ilerledikçe', [['me', 'beni seviyor musun?'], ['her', 'Henüz bilmiyorum… 🤔'], ['note', '❤️ Aşk 10. Birkaç Foreplay ve iltifattan sonra Aşk 75:'], ['me', 'beni seviyor musun?'], ['her', 'Deli gibi seviyorum 💞'], ['note', 'Hitap da değişir: Aşk 70+ iken {sen} → "aşkım", "bebeğim".']])}
      ${bkChat('🔒 Güven düşükken', [['me', 'memelerin kaç beden'], ['her', 'Bunu sana söylemek için biraz erken 😏'], ['note', '🤝 Güven 15 ve altı: özel sorulara kaçamak cevap. Güven yükselince açıkça söyler.']])}
      ${bkChat('❔ Karakterin sorusu', [['ev', '📜 🍑 Doggy'], ['her', 'Arkadan çok derinsin 🥵'], ['her', 'Daha sert mi istiyorsun? 😈'], ['me', 'evet'], ['ev', '📜 💥 Rough'], ['her', 'Hırpala beni 🔥'], ['note', '"Hayır" deseydin 💥 Gentle olurdu.']])}
      ${bkChat('🤰 Hamile kaldı', [['ev', '📜 💦 Vaginal Creampie'], ['ev', '🎲 Sonuç · Ayla hamile kaldı · 🔘 Hamile: Evet'], ['her', 'Yoğun spermin yumurtama girdi sonunda… 🥺💗'], ['note', 'Korunması yoksa ve 🚫 Condom olmadıysa; yüzde 🌱 doğurganlığa göre.']])}
      ${bkChat('🔥 Zevk ve Cum', [['note', '🥴 Zevk 75, 💦 Cum 95:'], ['her', 'Boşalmak üzeresin ve çok dolusun… hepsini ver 🥵💦'], ['note', 'Zevk = boşalma isteği, Cum = ne kadar boşalabileceğin. Cum 15 olsaydı:'], ['her', 'Bu kadar istiyorsun ama sende pek bir şey kalmadı 😏']])}
      ${bkChat('💼 Patron – Sekreter', [['ev', '📜 💼 Patron – Sekreter'], ['her', 'Patronum, mesai bitti ama… işim bitmedi 😏💼'], ['ev', '📜 ❤️ Ondesk'], ['her', 'Patronum… Masanıza bastırın beni 🥵'], ['ev', '📜 💦 Vaginal Creampie'], ['her', 'Bonusumu aldım 😈💼']])}
      ${bkChat('🕰️ Saat', [['note', 'Sohbet saati 02:30, sevişirken:'], ['her', 'Uykum geldi ama… durma 🥱😩'], ['note', 'Normal sohbette 07:00 olsaydı: "Dün gece harikaydı… günaydın ☀️💗".']])}
      ${bkChat('👥 Grup sohbeti', [['me', 'azgın mısın?'], ['her', 'Sırılsıklamım 😩'], ['note', 'Cevap 💗 Uyarılma ve 🔥 Şehvet\'e göre. Grupta mesaja en yüksek puanlı kuralı tutan üye cevap verir; eşitse rastgele biri.']])}` },
    { icon: '🎯', title: 'Puan sistemi', sub: 'hangi cevap neden kazanır', body: `
      <p>Bir mesaja birden çok kural uyabilir. Kazananı <b>puan</b> belirler: puan, kuralın ne kadar özel olduğudur; biriktirilmez, tek mesaj yeter.</p>
      <table class="bk-t"><tr><th>Kuralda</th><th>Puan</th></tr>
        <tr><td>Her kelime şartı</td><td>+100</td></tr>
        <tr><td>Her özellik şartı (Utangaç, Boob Size: 95…)</td><td>+10</td></tr>
        <tr><td>Belirli karaktere bağlı</td><td>+20</td></tr>
        <tr><td>🔓 Kelimeler başka sırada</td><td>−30</td></tr>
        <tr><td>🔓 3+ kelimelik kuralda bir kelime eksik</td><td>eksik kelime sayılmaz, −60</td></tr></table>
      <p>Örnek: <code>meme · beden</code> (200) ile <code>meme · beden</code> + <i>Boob Size: 95</i> (210) aynı mesaja uyar; karakterin göğsü 95 ise 210 kazanır, değilse o kural hiç uymaz. En yüksek puanlılar eşitse aralarından <b>rastgele</b> biri seçilir.</p>
      ${bkChat('🎯 Sohbette puanı görmek', [['me', 'boşalayım mı içine'], ['her', 'İçime… hepsini istiyorum 🥵<br><small>🎯 Nereye boşalayım · 170 puan · 🔓 gevşek</small>'], ['note', 'Kuralın sırası "içine … boşal"; sen tersini yazdın → 200 − 30 = 170. Hiçbir kural tutmasaydı "yedek" yazardı.']])}
      <p><b>🎯 Bot puanları</b>: ⋯ Diğer → 🎯 ile açılır; her bot cevabının ilk baloncuğunun altında kazanan kuralın adı ve puanı görünür.</p>
      <p><b>Sıra</b>: puan yarışından önce bazı yollar öne geçer:</p>
      <ol><li>Karakter bir soru sorduysa ve sen <b>evet / hayır</b> dediysen önce o sorunun cevap kuralları.</li>
        <li>Olayı <b>❤️ seviyor / 💔 sevmiyorsa</b> önce sever / sevmez kuralları.</li>
        <li>Yarı yarıya <b>🎭 kişilik</b> kuralları (Utangaç, Kibirli…).</li>
        <li>Sonra bütün kurallar arasında en yüksek puan.</li>
        <li>Hiçbiri tutmazsa <b>yedek cevap</b> (olaylarda yedek yoktur, karakter sessiz kalır).</li></ol>
      <p><b>🔓 Gevşek eşleşme</b> sadece senin yazdığın mesajlarda geçerlidir; olaylar ve durumlar kesin eşleşir. Tam tutan bir kural varsa genelde o kazanır.</p>
      <p><b>Olaylarda</b> karaktere giden metin şuna benzer: <code>evt anal Backward Rough Anal fant fxkopek poz …</code>. Bu yüzden "Doggy Girl + arkadan" kuralı (4 kelime, 400) düz "arkadan" kuralını (2–3 kelime) geçer; fantezi anahtarı (<code>fxkopek</code>) pozisyon adlarına karışmasın diye özel yazılır.</p>
      <p>🧪 <b>Bot deneyi</b> sayfası her kuralı puanıyla, gruplarına ayrılmış hâlde (❤️/💔, 🎭 kişilik, normal, 🔓 gevşek) ve 🏆 kazananla gösterir.</p>` },
    { icon: '🌗', title: 'Yeni dinamikler', sub: 'acı, döngü, hamilelik, kesintiler, mekan', body: `
      <p><b>😣 Acı</b> karakterin bir değeri (📊 kartta). Dar karakterde büyük boyut (söylediğin santim 18+), anal, Virgo ve Rough / Brutal Mode artırır; Gentle, Foreplay ve Eat azaltır; her saat başı −10. Acı 30'u geçince "biraz yavaş…", 60'ı geçince "dur, acıtıyor 😣" der.</p>
      <p><b>🩸 Döngü takvimi</b>: her karakterin 28 günlük döngüsü 🕰️ sohbet saatiyle ilerler. 1–5 regl (doğurganlık ×0,15), 11–16 <b>riskli gün</b> (×1,8). 📊 kartta "🔥 13. gün · riskli gün" görünür; riskli günde korunmasız önden pozisyonda karakter uyarır, Lia da hatırlatır.</p>
      <p><b>🤰 Hamilelik zaman çizelgesi</b>: hamile kalınca haftalar sayılır (bir hafta = 2 saat sohbet zamanı). 12. haftadan sonra 🍼 Süt her hafta artar; 13. ve 27. haftada üç ay geçişi, 38–42. hafta arası 👶 doğum sahnesi, ardından 🩹 6 haftalık lohusa dönemi olur. Cevaplar ve 🌡️ ruh hali döneme göre değişir; ⏩ hafta çipinden zamanı atlayabilir ya da ⚡ hızlandırabilirsin. Ayrıntılar: <a href="#/kitap/hamile/7">🤰 Hamilelik Kitabı</a>.</p>
      <p><b>📱 Rastgele kesintiler</b>: pozisyondan sonra bazen telefon çalar, kapı çalınır, komşu duvara vurur, mesaj gelir (%6). Cheating fantezisi sürüyorsa daha sık (%22) ve "Sevgilim arıyor", "biri eve geliyor!" gibi yakalanma anları gelir. Karakter ona göre panikler ya da güler.</p>
      <p><b>📍 Mekan</b>: son mekan kartına göre (🚗 araba, 🚿 duş, 🎬 sinema, ☕ kafe…) bazı pozisyonlar olmaz ("Arabada ayağa kalkacak yer yok") ve karakter mekana özel konuşur. Lia o mekanda olamayacakları önermez.</p>
      <p><b>👗 Giyim</b>: karakterin "genelde giydikleri" (üst, alt, elbise, sütyen, tanga / külot, çorap / jartiyer; günlük ve 🔥 iddialı) Oluştur'da rastgele gelir. Profil → 👗 Giyim ya da sohbetteki 📊 kartta 👗 çipiyle istediğin gibi giydirirsin. Karakter giydiğine göre konuşur: "ne giyiyorsun?" sorusuna, Show Tits / Show Ass'te ("Gömleğimin üst düğmelerini açtım…"), ilk sevişmede soyunurken ("Mini eteğimi belime kadar sıyırdım"), "sütyenini çıkar", "tanga mı giydin" gibi mesajlarda.</p>
      <p>✨ Yeni parçalar: 🔥 iddialı dar mini elbise, kruvaze elbise, pul payetli parti elbisesi, kesikli body, şeffaf dantel teddy, babydoll gecelik (dantel kupa, şeffaf etek), örgü bacak ısıtıcı ve çizgili diz üstü çorap. 🫧 Transparan: tül gece elbisesi, file mini elbise, şeffaf dantel sabahlık, şeffaf tül etek, şeffaf gömlek ve file tulum; altındaki iç çamaşırı çizimde görünür. 🎭 Kostümler: kimono, denizci üniforması, hanbok, sari, dirndl, idol sahne kostümü, bale mayosu ve tütü, buz pateni elbisesi, Noel Baba kostümü, kunoichi, kayak tulumu ve sarı yağmurluk. Hazır kombinler: Parti gecesi, Babydoll gecesi, Şeffaf gece, File ve tül, Kimono, Denizci üniforması, İdol sahnesi, Bale, Noel hediyesi, Kayak evi.</p>
      <p>✨ Daha fazlası: 🔥 bandaj elbise, tek omuz mini elbise, korse elbise, halter yaka sırtı açık bluz, mikro mini etek, deri mini şort, kesik paça kot şort, yanları bağcıklı deri tayt, kırmızı vinil mini etek ve ⛓️ altın vücut zinciri (tasma yuvasında; soyununca da kalır). 🫧 Transparan: pullu çıplak elbise, çiçek işlemeli tül elbise, şifon gecelik ve sabahlık, şeffaf plaj kaftanı, file body, file crop top, fiyonklu organze bluz, şeffaf dantel tayt, şeffaf PVC mini etek, şeffaf PVC yağmurluk, şeffaf saten pijama ve fiyonklu tül külot. Hazır kombinler: Çıplak elbise, Bandaj gecesi, Korse elbise, Kulüp, File gece, Kesik şort, Plaj kaftanı, Şeffaf pijama, PVC yağmurluk.</p>
      <p>👙 Sütyenler: straplez, derin V (plunge), saten, ön kopçalı push-up, kafes, longline dantel, açık uçlu raf sütyen, kalp göğüs ucu bantları, altın zincir sütyen, leopar, tığ işi ve fırfırlı bralet. 🏖️ Bikiniler: tek omuz, çapraz bantlı, O-halkalı, underboob, tığ işi, fırfırlı, leopar, holografik, tokalı, zincir askılı, retro yüksek bel, şeffaf PVC ve ıslak beyaz; çoğunun kendi altı var ve hepsi plaj olaylarının bikini kapılarından geçer. 💧 Islak beyaz bikini sohbetteki ıslaklığa (💧 1–3) göre avatarda giderek şeffaflaşır. Hazır kombinler: 13 plaj kombini ve Kalp bantlar, Raf ve jartiyer, Longline gece, Altın zincirler.</p>
      <p>🔥 En iddialılar: 💧 ıslanınca şeffaflaşan beyaz tişört, beyaz erkek gömleği ve beyaz yazlık elbise; göğüs altı kesik, yanları açık bağcıklı, sırtı kalçaya kadar açık, altın zincir örgü, kurdele sargı, çift yırtmaçlı ve şeffaf panelli lateks elbise; mikro crop, düğümlü gömlek, kol oyukları derin tank top; kemer etek, alçak bel kot (tanga ipleri görünür), chaps; yüksek kesim, açık göğüslü ve jartiyerli body; arkası dikişli uyluk çorabı, uyluk ve göğüs harness. Hazır kombinler: Islak tişört, Senin gömleğin, Beyaz yazlık, Underboob gecesi, Açık sırt, Whale tail, Kemer etek, Kovboy gecesi, 80'ler aerobik, Açık göğüslü body, Jartiyerli body, Deri harness.</p>
      <p>🦇 Gothic gece gardırobu: Gothic.com'un her türü kendi kıyafetini giyer (kadife korse, file elbise, gevşek sargılar, tül gecelik, oyuklu lateks catsuit, yırtık deri, yapraklı mini, pullu body, lateks kedi body'si, vinil mini, önü açık cübbe) ve kendi görünüşüyle çizilir: saç, göz, ten, koyu ruj, ağır makyaj; succubus'ta boynuz, kanat ve kuyruk, kedide ve kurtta kulak ve kuyruk. Ortak parçalar: çivili choker, platform çizme, deri jartiyer, lateks pelerin.</p>
      <p>🕯️ Rahibe gardırobu: mini rahibe elbisesi, lateks cübbe, yanları bağcıklı cübbe, ıslanınca şeffaflaşan novis elbisesi, açık göğüslü günah gecesi body'si, sırtı açık, korseli ve düğmeli cübbeler; tespih kemer, haç kolye, beyaz dantel takım ve beyaz jartiyer. Rahibe olayı başlayınca gardırobundaki cübbelerden biri giyilir; CarmenChurch olaya göre kombin seçer.</p>
      <p>🌐 Sitelere özel: Gasino (krupiye yeleği, VIP bunny, kokteyl elbisesi, jackpot), Klinik (lateks hemşire, önü açık önlük, pembe scrubs, hasta önlüğü), School (yurt tişörtü, mezuniyet cüppesi, ders asistanı, amigo), Massage (spa havlusu, saten kimono, bambu bikini), Farm (kovboy, sütçü, ahır kızı; gardıroba girer), Secret (otel trençkotu, komşu sabahlığı, ofis sırrı), Fans (yayın seti, cosplay, iç çamaşırı haul'ü) ve Jobs (sekreter, avukat, barista). O sitenin ilanından gelen kız sitesinin kombinlerinden birini giyer, arada sitenin eski kostümüyle gelir.</p>
      <p>👚 Carmen Studio → Kıyafet: her yuvayı tek tek seçip giydirirsin ya da 👗 Style'a göre moduna geçip üst ve altı tarzdan aldırırsın. Kayıtlı bir karakter seçiliyse onun gerçek kıyafeti değişir.</p>
      <p><b>🎼 Moda göre müzik</b>: Mode olayı olunca uygun parça çalar (Gentle → Pembe Rüya, Rough → Tutku…). <b>🔔 Efekt sesleri</b>: eşleşme, orgazm, hamilelik ve doğumda kısa sesler. İkisi de ⋯ Diğer'den kapatılır.</p>
      <p><b>👆 Uzun bas</b>: olay kartında 🔁 bir daha / 📌 kısayola sabitle / ✏️ düzenle; karakterin avatarında profil, 📔 günlük, 🧬 klonla, 📤 paylaş; diğer mesajlarda hızlı tepki.</p>
      <p><b>📭 Eksik cevaplar</b>: bot modunda karakterin anlamadığı mesajlar 🧪 Bot deneyinde listelenir; en çok tekrarlananı yazarak başla.</p>
      <p><b>🔒 Kilit ve 🙈 Patron geldi</b>: Ben → ⚙️ Ayarlar'dan PIN (varsa yüz / parmak izi) kilidi; 🙈 düğmesi ya da <code>Esc</code> iki kez tek dokunuşla masum bir hesap makinesi ekranı açar, geri dönmek için "=" tuşuna uzun bas.</p>` },
    { icon: '🌐', title: 'Sohbetin dışındaki dünya', sub: 'İnternet siteleri sohbete nasıl bağlanır', body: `
      <p>Ana sayfadaki <b>🌐 İnternet</b> kartı on site açar. Siteler sohbetin yerine geçmez, sohbeti besler:</p>
      <ul><li><b>Yeni sohbet açanlar</b>: 🌹 Carmen.com (📞 Ön görüşme: seans + 📍 yer + 🕰️ saat), 🏨 CarmenStay (rezervasyon: 📍 mekan + 🕰️ saat), 💼 CarmenJobs (mülakat + 🎭 rol), 🫦 Fans ve 🎥 Live (sexting, özel yayın), 🍿 CarmenFlix (💬 Rolü oyna). İlk mesajı hep karakter atar.</li>
        <li><b>⚡ kısayola olay ekleyenler</b>: 🛍️ CarmenShop oyuncakları (kargo gelince) ve CarmenJobs rol olayı.</li>
        <li><b>👗 Gardırop</b>: Shop'tan iç çamaşırı / kostüm, Fans foto setleri, Live'da kostüm bahşişi.</li>
        <li><b>📊 Değerler</b>: Live bahşişleri ❤️ Aşk ve 🔥 Şehvet.</li>
        <li><b>Görünür yapan</b>: 🩺 CarmenKlinik döngü ve hamilelik zamanını gösterir.</li></ul>
      <p>Ayrıntılar 🌐 <b>İnternet Kitabı</b>'nda.</p>` },
    { icon: '💾', title: 'Kayıt ve kurulumlar', sub: 'sistem dosyası, cihazlar', body: `
      <p>Verilerin bu tarayıcıda saklanır. <b>Sistem kaydı</b> (Ben → 💾 Veri) açıkken ve uygulama <code>yerel-duzenleme.bat</code> ile açıldığında olaylar, sonuçlar, eşikler, saat, 🎚️ kurallar <code>js/data/system.js</code>'e yazılır; diğer cihazlar oradan alır.</p>
      <p>Pozisyon etiketleri, Cumming ve orgazm düzenleri uygulama açılınca <b>bir kez</b> kuruldu; var olan hiçbir şeyi silmez. Sonradan değiştirdiklerin korunur, sildiğin bir etiket geri gelmez. Listedeki adla yeni bir olay eklersen (ör. Mouth Cumming) etiketi kendiliğinden verilir.</p>` }
  ];
  /* 💞 seans türleri: sıra (olay adları; boşalma ve orgazm kendiliğinden gelir) */
  const SEANS_TYPES = [
    { id: 'romantik', icon: '🌹', name: 'Romantik ve yavaş', desc: 'Uzun ısınma, göz göze pozisyonlar, bol sarılma. ❤️ Aşk ve 🫂 Samimiyet en çok bu seansta artar; Acı neredeyse hiç olmaz.', seq: ['Kissing', 'Front Hugging', 'Gentle', 'Lap Kissing', 'Cunnilingus', 'Condom', 'Missionary', 'Spooning', 'Lap Sex', 'Cowgirl', 'Missionary', 'Full Nelson', 'Spooning', 'Missionary', 'Back Hugging'], tip: 'Ondesk ya da Full Nelson ile bitirirsen boşalma daha derinden gelir.' },
    { id: 'tutkulu', icon: '🔥', name: 'Tutkulu', desc: 'Hızlı ısınma, Passionate mod, karşılıklı oral, sonra pozisyonlar hızla değişir.', seq: ['Kissing', 'Show Tits', 'Passionate', 'Blowjob', 'Cunnilingus', 'Facesitting', 'Condom', 'Cowgirl', 'Missionary', 'Doggy', 'Standing', 'Standing doggy', 'Ondesk', 'Missionary', 'Back Hugging'], tip: 'Cowgirl\'den Missionary\'ye yuvarlanarak geçmek akışı bozmaz.' },
    { id: 'sert', icon: '⚡', name: 'Sert ve vahşi', desc: 'Rough / Brutal mod, arkadan ve ayakta pozisyonlar. Dar karakterde 😣 Acı yükselir: arada Gentle düşün.', seq: ['Kissing', 'Show Ass', 'Passionate', 'Deepthroat', 'Cunnilingus', 'Condom', 'Rough', 'Doggy', 'Standing doggy', 'Standing', 'Full Nelson', 'Ondesk', 'Missionary', 'Doggy', 'Standing', 'Back Hugging'], tip: 'Kişiliği Utangaç ya da Güvensiz ise önce Passionate ile başla.' },
    { id: 'oral', icon: '👅', name: 'Oral ağırlıklı', desc: 'Neredeyse hiç penetrasyon yok; ağız, dil ve el. Bitiş genelde Oral Creampie / Mouth Cumming olur.', seq: ['Kissing', 'Show Tits', 'Handjob', 'Blowjob', 'Cunnilingus', '69', 'Titfuck', 'Facesitting', 'Deepthroat', 'Oral Sex', 'Squirt', 'Blowjob', 'Deepthroat', 'Front Hugging'], tip: 'Eat olayları onun Uyarılma\'sını hızla 80\'e taşır; önce onu getir.' },
    { id: 'anal', icon: '🍑', name: 'Anal seansı', desc: 'Uzun hazırlık şart: ısınma, onu ısıtma, Gentle. Önce yan ve üstte pozisyonlar, sert olanlar en son.', seq: ['Kissing', 'Front Hugging', 'Gentle', 'Cunnilingus', 'Facesitting', 'Show Ass', 'Spooning Anal', 'Cowgirl Anal', 'Standing Anal', 'Standing doggy', 'Spooning Anal', 'Cowgirl Anal', 'Rough Anal', 'Standing Anal', 'Back Hugging'], tip: 'Anal\'den sonra önden\'e geçme; önden yapacaksan önce yap.' },
    { id: 'onu', icon: '💗', name: 'Onu memnun et', desc: 'Önce onun orgazmı (hatta iki kez), sonra sen. 🔥 Şehvet birikir, ikinci orgazmı daha güçlü gelir (Squirt Woter).', seq: ['Kissing', 'Lap Kissing', 'Cunnilingus', 'Facesitting', 'Front Hugging', 'On Mouth', 'Squirt', 'Condom', 'Missionary', 'Cowgirl', 'Lap Sex', 'Missionary', 'Spooning', 'Doggy', 'Back Hugging'], tip: 'İki Eat arasında bir sarılma koymak Aşk\'ı da artırır.' },
    { id: 'fantezi', icon: '🐱', name: 'Fantezi gecesi', desc: 'Fanteziyi başa koy: karakter kostümünü giyer ve bütün pozisyonları o fantezinin ağzından cevaplar.', seq: ['Cat Girl', 'Kissing', 'Show Ass', 'Blowjob', 'Cunnilingus', 'Condom', 'Doggy', 'Cowgirl', 'Missionary', 'Spooning', 'Doggy', 'Standing doggy', 'Cowgirl', 'Missionary', 'Back Hugging'], tip: 'Sevdiği fanteziyi seç: daha hevesli konuşur.' },
    { id: 'rol', icon: '💼', name: 'Rol yapma: ofiste', desc: 'Patron – Sekreter: sekreter kombini (saten gömlek, deri kalem etek, jartiyer), masa ve ayakta pozisyonlar.', seq: ['Patron – Sekreter', 'Kissing', 'Show Tits', 'Blowjob', 'Cunnilingus', 'Condom', 'Ondesk', 'Standing', 'Doggy', 'Standing doggy', 'Missionary', 'Full Nelson', 'Ondesk', 'Blowjob', 'Front Hugging'], tip: 'Ofis mekan kartı seçersen karakter mekana göre de konuşur.' },
    { id: 'sabah', icon: '☀️', name: 'Sabah seksi', desc: 'Yarı uykulu, yan yana. Saat 05–10 arasıysa karakter "günaydın" diye başlar.', seq: ['Back Hugging', 'Kissing', 'Gentle', 'Cunnilingus', 'Condom', 'Spooning', 'Missionary', 'Spooning', 'Cowgirl', 'Lap Sex', 'Missionary', 'Spooning', 'Doggy', 'Missionary', 'Front Hugging'], tip: 'Gece seansından sonra Cum toparlanmış olur.' },
    { id: 'gizli', icon: '🐍', name: 'Gizli / yasak', desc: 'Cheating fantezisi: 📱 kesintiler %22 olur (sevgilisi arar, biri eve gelir). Hızlı ve sessiz pozisyonlar.', seq: ['Cheating', 'Kissing', 'Handjob', 'Blowjob', 'Cunnilingus', 'Condom', 'Standing', 'Doggy', 'Standing doggy', 'Ondesk', 'Standing', 'Doggy', 'Missionary', 'Standing doggy', 'Front Hugging'], tip: 'Kesinti geldiğinde bir sonraki pozisyonda karakter paniğini anlatır.' },
    { id: 'hizli', icon: '⏱️', name: 'Hızlı (quickie)', desc: 'Az ısınma, ayakta ve hızlı. Boşalma için yine de 10 civarı pozisyon gerekir; arka arkaya hızlı pozisyonlarla gelir.', seq: ['Kissing', 'Condom', 'Rough', 'Standing', 'Doggy', 'Standing doggy', 'Ondesk', 'Full Nelson', 'Doggy', 'Standing', 'Standing doggy', 'Missionary', 'Doggy'], tip: 'Bitirmek istiyorsan Rough ekle ya da sayıyı artır.' },
    { id: 'hamile', icon: '🤰', name: 'Hamileyken', desc: 'Karın büyüdükçe yan ve üstte pozisyonlar; göğüsler hassas, süt gelebilir.', seq: ['Gentle', 'Kissing', 'Show Tits', 'Cunnilingus', 'Spooning', 'Cowgirl', 'Lap Sex', 'Spooning', 'Cowgirl', 'Doggy', 'Spooning', 'Lap Sex', 'Cowgirl', 'Back Hugging'], tip: '3. üç ayda Missionary yerine Spooning.' },
    { id: 'klinik', icon: '🩺', name: 'Klinik muayene', desc: 'Klinik Doktoru – Hasta rolü: o şefkatli doktor, sen utangaç hasta. Önce masaj ve sarılma terapisi, sonra muayene masasında yavaş pozisyonlar. 🩺 CarmenKlinik\'ten gelirsen 🎭 Role-play kendiliğinden açıktır.', seq: ['Klinik Doktoru – Hasta', 'Gentle', 'Front Hugging', 'Boob Grab', 'Kissing', 'Show Tits', 'Cunnilingus', 'Condom', 'Missionary', 'Spooning', 'Cowgirl', 'Ondesk', 'Missionary', 'Spooning', 'Back Hugging'], tip: 'Şikayete göre seçilen tedaviler ⚡ kısayollarda; sırayı onlarla kur.' },
    { id: 'vampir', icon: '🧛‍♀️', name: 'Halloween: vampir gecesi', desc: 'Vampir Kontes – Misafir: şatoda ısırık, kadeh ve kan pozisyonları (🩸 kan etiketi). Kan pozisyonundayken boşalırsan Vampire Kiss Finish gibi Halloween bitişleri gelir.', seq: ['Vampir Kontes – Misafir', 'Kissing', 'Vampire Bite', 'Neck Feast', 'Cunnilingus', 'Condom', 'Coffin Missionary', 'Jugular Ride', 'Full Moon Doggy', 'Shoulder Mark', 'Chalice', 'Coffin Missionary', 'Blood Pact', 'Back Hugging'], tip: '🎃 Halloween teması ve 📍 perili ev mekanıyla birlikte dene.' },
    { id: 'cadi', icon: '🧙‍♀️', name: 'Halloween: cadının çırağı', desc: 'Cadı – Çırak: kazan, kristal küre ve örümcek ağı. Oyunbaz ve büyülü; Halloween pozisyonlarının çoğu kendi cevabıyla gelir.', seq: ['Cadı – Çırak', 'Kissing', 'Candy Lick', 'Cunnilingus', 'Crystal Ball', 'Condom', 'Pumpkin Grind', 'Spider Web', 'Masquerade', 'Ghost Ride', 'Tombstone', 'Spider Web', 'Coffin Lid', 'Front Hugging'], tip: 'Pumpkin Grind ve Masquerade kıyafetli: kostümü üstünde kalır.' }
  ];
  /* 💞 Seans Kitabı'nın örnek seansları (g = bölüm: ev, disari, rol, oyun, ozel); fin = o seansa uyan bitiş olayları (elle seçilir).
   * Carmen.com ilan seansları sadece SEANS_TYPES'ı kullanır */
  const SEANS_MORE = [
    { g: 'ev', id: 'dus', icon: '🚿', name: 'Duşta', desc: 'Sıcak su, köpük ve kaygan bedenler. Önce birbirinizi sabunlarsınız (🫂 Samimiyet hızla artar), sonra duvara yaslanıp ayakta devam edersiniz. Bütün duş olayları kendi cevabıyla gelir.', seq: ['Turns On The Shower', 'Soapy Hug', 'Soap Her', 'Wash Me', 'Kissing', 'Soapy Handjob', 'Shower Blowjob', 'Cunnilingus', 'Condom', 'Shower Lift', 'Shower Doggy', 'Standing', 'Body Slide', 'Shower Doggy', 'Front Hugging'], fin: ['Shower Creampie', 'Shower Cumshot'], tip: 'Shower Anal eklemek istersen önüne Gentle koy; Shower Lift güçlü bir partner ister, hafif karakterde daha akıcıdır.' },
    { g: 'ev', id: 'kuvet', icon: '🛁', name: 'Köpük banyosu', desc: 'Yavaş, sıcak ve yakın. Küvette kucak kucağa: sohbet romantik tondan çıkmaz, pozisyonların çoğu oturarak ya da yan yatarak.', seq: ['Bubble Bath', 'Kissing', 'Lap Kissing', 'Lick Tits', 'Bubble Titjob', 'Jacuzzi Jets', 'Cunnilingus', 'Condom', 'Tub Ride', 'Tub Spooning', 'Lap Sex', 'Tub Ride', 'Spooning', 'Back Hugging'], fin: ['Tub Creampie', 'Bath Cumshot'], tip: 'Jacuzzi Jets onun Uyarılma\'sını yükseltir; Cunnilingus\'tan hemen önce koymak orgazmı öne çeker.' },
    { g: 'ev', id: 'sauna', icon: '🧖‍♀️', name: 'Sauna ve soğuk havuz', desc: 'Sıcaktan soğuğa iki perde: önce terli bedenler ve havlu, ortada Cold Plunge ile bir nefes, sonra ikinci tur. Sıcak – soğuk geçişi onu her seferinde yeniden uyandırır.', seq: ['Towel Drop', 'Sweaty Hug', 'Kissing', 'Sweaty Titjob', 'Blowjob', 'Cunnilingus', 'Condom', 'Bench Hotdogging', 'Cowgirl', 'Missionary', 'Cold Plunge', 'Ice Tease', 'Doggy', 'Standing', 'Rest Room'], fin: ['Sauna Cumshot'], tip: 'Rest Room seansı sarılma gibi kapatır; sonuna ayrıca Back Hugging de ekleyebilirsin.' },
    { g: 'ev', id: 'mutfak', icon: '🍳', name: 'Mutfakta', desc: 'Sadece önlük, krem şanti ve tezgâh. Oyunbaz başlar, tezgâhın üstünde ve önünde biter.', seq: ['Apron Only', 'Kissing', 'Whipped Cream', 'Lick Tits', 'Sits On The Counter', 'Cunnilingus', 'Blowjob', 'Condom', 'Counter Sex', 'Counter Doggy', 'Standing', 'Standing doggy', 'Counter Sex', 'Front Hugging'], fin: ['Counter Creampie', 'Kitchen Cumshot'], tip: 'Apron Only kıyafet olayıdır: önlük seans boyunca üstünde kalır.' },
    { g: 'ev', id: 'gecemutfak', icon: '🌙', name: 'Gece yarısı mutfakta', desc: 'Buzdolabının ışığında tişörtle başlar; tezgâhta dil, buzdolabına yaslanmak, masa ve ada. 🏠 Ev Kitabı\'ndaki mutfak olaylarının akıcı sırası.', seq: ['Midnight Snack', 'Kissing', 'Counter Licking', 'Kitchen Floor Blowjob', 'Condom', 'Fridge Press', 'Kitchen Table Missionary', 'Counter Doggy', 'Kitchen Table Missionary', 'Front Hugging'], fin: ['Counter Creampie', 'Kitchen Facial'], tip: 'Island Anal\'ı Counter Doggy\'nin yerine koyarsan Gentle ile ısıt; bitişi genel Anal Creampie olur.' },
    { g: 'ev', id: 'merdivende', icon: '🪜', name: 'Merdivende', desc: 'Yatak odasına varamazsınız: önünden çıkar, basamakta ağız hizası, kucakta, tırabzanda ve arkadan.', seq: ['Stair Tease', 'Kissing', 'Step Blowjob', 'Condom', 'Step Ride', 'Banister Standing', 'Stairs Doggy', 'Step Ride', 'Back Hugging'], fin: ['Stairs Creampie', 'Stairs Cumshot', 'Step Facial'], tip: 'Stair Tease 🎬 Yatağa Varamadan sahnesini açar: iki merdiven adımı yeter.' },
    { g: 'ev', id: 'camasirhane', icon: '🧺', name: 'Çamaşırhanede', desc: 'Senin gömleğinle başlar; makinenin üstünde dil, sıkmada üstte, kurutucuda arkadan. Titreşim tempoyu kendisi artırır.', seq: ['Wearing Your Shirt', 'Kissing', 'Washer Licking', 'Laundry Blowjob', 'Condom', 'Spin Cycle', 'Dryer Bent Over', 'Spin Cycle', 'Front Hugging'], fin: ['Laundry Creampie', 'Laundry Cumshot'], tip: 'Wearing Your Shirt → Washer Licking → Spin Cycle → Dryer Bent Over sırası 🎬 Çamaşır Günü sahnesini tamamlar.' },
    { g: 'ev', id: 'balkonda', icon: '🌇', name: 'Balkonda gece', desc: 'Bornoz rüzgârda açılır; korkuluğun arkasında diz çöker, sonra şezlong, duvar dibi ve korkuluk. Sesinizi bastırmanız gerekir.', seq: ['Robe At The Railing', 'Kissing', 'Balcony Blowjob', 'Condom', 'Lounger Cowgirl', 'Balcony Wall Standing', 'Railing Doggy', 'Lounger Cowgirl', 'Back Hugging'], fin: ['Balcony Creampie', 'Balcony Cumshot'], tip: 'Kesintiler açıkken %20 ihtimalle karşı balkonda ışık yanar; risk sever karakter daha istekli konuşur.' },
    { g: 'ev', id: 'kamera', icon: '🎥', name: 'Kamera önünde', desc: 'Kayıt tuşuna basılır, her şey POV. Gösterişli pozisyonlar ve sonunda kaydı birlikte izlemek.', seq: ['Start Recording', 'Kissing', 'Show Tits', 'POV Blowjob', 'Deepthroat', 'Cunnilingus', 'Condom', 'POV Cowgirl', 'Cowgirl', 'Selfie Doggy', 'Doggy', 'Missionary', 'Watch It Together', 'Back Hugging'], fin: ['Camera Cumshot'], tip: 'Utangaç karakterde Start Recording\'den önce bir sarılma koy; yoksa ilk cevapları çekingen olur.' },
    { g: 'ev', id: 'striptiz', icon: '💃', name: 'Striptiz ve soyunma', desc: 'Parça parça soyunma: üstü, sütyen, sonra külot. 👗 Soyunma olayları kıyafetin gerçekten çıkmasını sağlar; karakter neyin çıktığına göre konuşur.', seq: ['Striptease', 'Take Off Top', 'Take Off Bra', 'Show Tits', 'Kissing', 'Only Stockings', 'Handjob', 'Blowjob', 'Take Off Panties', 'Cunnilingus', 'Condom', 'Cowgirl', 'Missionary', 'Doggy', 'Back Hugging'], tip: 'Only Stockings ile çoraplar seans boyunca kalır; sonunda Get Dressed ile giydirebilirsin.' },
    { g: 'ev', id: 'sarap', icon: '🍷', name: 'Şarap gecesi', desc: 'Kadehler, vücuttan shot ve gevşeyen bir akşam. 🍷 İçkiler Sarhoşluk değerini yükseltir: biraz içmiş karakter daha cesur konuşur, çok içmiş olan dağılır.', seq: ['Red Wine', 'Kissing', 'Champagne', 'Body Shot', 'Lap Kissing', 'Show Tits', 'Cunnilingus', 'Mouth Shot', 'Blowjob', 'Condom', 'Missionary', 'Lap Sex', 'Cowgirl', 'Spooning', 'Water', 'Back Hugging'], tip: 'Sona Water koymak Sarhoşluk\'u düşürür; Passed Out\'a varmadan durmak için iki içkiden fazlasını yan yana koyma.' },
    { g: 'ev', id: 'tempo', icon: '🎚️', name: 'Tempo merdiveni', desc: 'Aynı gecede bütün tempolar: Gentle → Passionate → Assertive → Rough. Her basamakta iki pozisyon; 😣 Acı yavaş birikir, Zevk sona doğru hızlanır.', seq: ['Kissing', 'Gentle', 'Cunnilingus', 'Condom', 'Missionary', 'Spooning', 'Passionate', 'Cowgirl', 'Doggy', 'Assertive', 'Standing', 'Standing doggy', 'Rough', 'Prone Bone', 'Full Nelson', 'Back Hugging'], tip: 'Brutal\'ı sadece Rough\'ı seven ve Acı eşiği yüksek karakterde son basamak yap.' },
    { g: 'disari', id: 'araba', icon: '🚗', name: 'Arabada', desc: 'Buğulu camlar, dar alan ve aceleyle kayan kıyafetler. Önce arka koltuk, en son kaputun üstü.', seq: ['Climbs Into The Back Seat', 'Steamy Windows', 'Kissing', 'Backseat Blowjob', 'Cunnilingus', 'Condom', 'Front Seat Ride', 'Backseat Missionary', 'Cowgirl', 'Hood Doggy', 'Standing doggy', 'Backseat Missionary', 'Front Hugging'], fin: ['Backseat Creampie', 'Car Cumshot'], tip: 'Hood Doggy dışarıda: 👀 yakalanma riski olan mekanlarda karakter etrafı kollar.' },
    { g: 'disari', id: 'asansor', icon: '🛗', name: 'Asansörde (quickie)', desc: 'Acil durdurma düğmesi ve birkaç dakika. Hızlı, ayakta, duvara yaslı; kısa olduğu için Zevk\'i Rough toplar.', seq: ['Elevator Kiss', 'Emergency Stop', 'Pinned To The Wall', 'Elevator Blowjob', 'Condom', 'Rough', 'Elevator Quickie', 'Standing', 'Standing doggy', 'Holding', 'Standing', 'Elevator Quickie', 'Front Hugging'], fin: ['Elevator Cumshot'], tip: 'Cunnilingus yok: onun orgazmı bu seansta beklenmez. İstiyorsan Elevator Blowjob\'dan sonra ekle.' },
    { g: 'disari', id: 'kamp', icon: '⛺', name: 'Kamp gecesi', desc: 'Ateş başında sarılma, uyku tulumunda yan yana, yıldızların altında. Uzun ve sakin bir seans.', seq: ['Crawls Into The Tent', 'Campfire Cuddle', 'Kissing', 'Lap Kissing', 'Cunnilingus', 'Handjob', 'Condom', 'Sleeping Bag Spooning', 'Tent Cowgirl', 'Missionary', 'Under The Stars', 'Spooning', 'Doggy', 'Back Hugging'], fin: ['Camp Creampie', 'Campfire Cumshot'], tip: 'Gece saatinde (22–05) karakter yıldızlardan ve soğuktan söz eder.' },
    { g: 'disari', id: 'havuz', icon: '🏊‍♀️', name: 'Gece havuzu', desc: 'Çıplak yüzme, havuz kenarı, su altı ve jakuzi. 🏖️ Yaz Kitabı\'ndaki havuz olaylarının en akıcı sırası.', seq: ['Skinny Dip', 'Kissing', 'Pool Edge', 'Edge Facesitting', 'Underwater Oral', 'Poolside Blowjob', 'Condom', 'Float Missionary', 'Wall Pin', 'Jacuzzi Cowgirl', 'Pool Ladder Doggy', 'Night Swim Sex', 'Sunbed Doggy', 'Pool Stairs Spoon', 'Front Hugging'], fin: ['Pool Creampie', 'Jacuzzi Creampie', 'Poolside Facial'], tip: 'Lifeguard Chair\'i Pool Ladder Doggy\'nin yerine koyarsan seans daha riskli (👀) olur.' },
    { g: 'disari', id: 'plaj', icon: '🏖️', name: 'Gün batımında plaj', desc: 'Güneş kremi, kum, dalgalar ve koy. Gündüzden gün batımına uzanan bir seans; sonda ateş başında kaşık.', seq: ['Sunscreen Rub', 'Kissing', 'Lies On The Sand', 'Sand 69', 'Cunnilingus', 'Condom', 'Beach Towel Sex', 'Sunbed Cowgirl', 'Wave Sex', 'Shallow Water Doggy', 'Rock Cove Lift', 'Sunset Missionary', 'Bonfire Spoon', 'Back Hugging'], fin: ['Sunset Creampie', 'Beach Cumshot', 'Cove Creampie'], tip: 'Sunset Missionary\'de boşalırsan Sunset Creampie tam yerine oturur.' },
    { g: 'disari', id: 'piknik', icon: '🧺', name: 'Parkta piknik', desc: 'Battaniye, çimen ve ağacın arkası. Açık havada olduğu için karakter arada etrafa bakar; sakin ama heyecanlı.', seq: ['Kissing', 'Front Hugging', 'Picnic Blowjob', 'Cunnilingus', 'Condom', 'Blanket Missionary', 'Garden Bench Cowgirl', 'Grass Doggy', 'Behind the Tree Standing', 'Hammock Ride', 'Blanket Missionary', 'Back Hugging'], fin: ['Picnic Creampie', 'Grass Facial'], tip: 'Maze Wall Anal\'ı sona eklemek için önce Gentle koy.' },
    { g: 'disari', id: 'cati', icon: '🌃', name: 'Çatıda şehir ışıkları', desc: 'Korkuluk, şezlong ve şehrin ışıkları. Yükseklik heyecanı: Ledge Lift ve Railing Bent Over seansın doruğu.', seq: ['Kissing', 'Show Tits', 'Skyline Blowjob', 'Cunnilingus', 'Condom', 'Star Gazing Cowgirl', 'Lounge Chair Missionary', 'Railing Bent Over', 'City Lights Standing', 'Ledge Lift', 'Railing Bent Over', 'Front Hugging'], fin: ['Skyline Creampie', 'City Lights Cumshot', 'Rooftop Facial'], tip: 'Akşam saatinde başlat: karakter ışıkların yanmasından söz eder.' },
    { g: 'disari', id: 'kutuphane', icon: '📚', name: 'Kütüphanede sessizce', desc: 'Raflar arası, okuma masası ve merdiven. Her şey fısıltıyla; karakter ses çıkarmamak için kendini tutar.', seq: ['Kissing', 'Silent Blowjob', 'Cunnilingus', 'Condom', 'Between the Shelves Standing', 'Reading Table Bent Over', 'Ladder Hold', 'Gallery Bench Ride', 'Reading Table Bent Over', 'Gentle', 'Quiet Corner Anal', 'Front Hugging'], fin: ['Quiet Creampie', 'Page Facial'], tip: 'Quiet Corner Anal\'dan önce Gentle var; dar karakterde yine de Acı\'ya dikkat.' },
    { g: 'disari', id: 'lunapark', icon: '🎡', name: 'Lunapark', desc: 'Ödül standı, aşk tüneli, dönme dolap ve hayalet treni. Neşeli, gürültülü ve aceleci.', seq: ['Kissing', 'Prize Booth Blowjob', 'Cunnilingus', 'Condom', 'Tunnel of Love Lap', 'Ferris Wheel Ride', 'Ghost Train Doggy', 'Standing doggy', 'Ferris Wheel Ride', 'Gentle', 'Behind the Stalls Anal', 'Front Hugging'], fin: ['Ferris Creampie', 'Cotton Candy Facial'], tip: 'Dönme dolap tepedeyken boşalmak için Ferris Wheel Ride\'ı Zevk 70\'i geçtikten sonra koy.' },
    { g: 'disari', id: 'perili', icon: '👻', name: 'Perili evde', desc: 'Tozlu yatak, eski kapı, mum ışığı ve gıcırtılı merdiven. Perili Ev Rehberi rolüyle karakter sana evin hikâyesini anlatarak başlar.', seq: ['Perili Ev Rehberi – Ziyaretçi', 'Kissing', 'Ghost Story Blowjob', 'Cunnilingus', 'Condom', 'Dusty Bed Missionary', 'Against the Old Door', 'Candlelit Doggy', 'Cellar Stairs Ride', 'Dusty Bed Missionary', 'Gentle', 'Creaky Stairs Anal', 'Back Hugging'], fin: ['Midnight Creampie', 'Candlelight Facial'], tip: '🎃 Halloween temasıyla birlikte daha ürkütücü cevaplar gelir.' },
    { g: 'disari', id: 'yagmur', icon: '🌧️', name: 'Yağmurda sokak', desc: 'Sırılsıklam, tuğla duvar ve kapı aralığı. Kısa, ıslak ve tutkulu; otobüs durağında biter.', seq: ['Kissing', 'Pinned To The Wall', 'Kneeling in the Rain', 'Cunnilingus', 'Condom', 'Brick Wall Standing', 'Doorway Lift', 'Rain Soaked Doggy', 'Bus Stop Ride', 'Brick Wall Standing', 'Front Hugging'], fin: ['Wet Street Facial', 'Alley Creampie'], tip: 'Streetlight Anal ile bitirmek istersen önüne Gentle ekle.' },
    { g: 'disari', id: 'otel', icon: '🏨', name: 'Otel odası', desc: 'Kapı kapanır, oda servisi gelir, sonra yatak, ayna ve balkon. Rahat ve uzun bir seans.', seq: ['Enters The Room', 'Room Service', 'Kissing', 'Falls On The Bed', 'Cunnilingus', 'Blowjob', 'Condom', 'Missionary', 'Hotel Mirror', 'Balcony Sex', 'Cowgirl', 'Doggy', 'Missionary', 'Spooning', 'Back Hugging'], fin: ['Hotel Creampie'], tip: 'Balcony Sex dışarıdan görünür: risk sever karakter daha istekli konuşur.' },
    { g: 'rol', id: 'mesai', icon: '🏢', name: 'Fazla mesai (Patroniçe)', desc: 'Ofis – Patroniçe: herkes çıkmış, sadece ikiniz kalmışsınız. Masa altı oyunları, sonra masa, koltuk ve cam. 🏢 Ofis Kitabı\'ndaki olayların hepsi bu sırada kendi cevabıyla gelir.', seq: ['Ofis – Patroniçe', 'Late Night Overtime', 'Desk Tease', 'Under Desk Footsie', 'Kissing', 'Under The Desk', 'Desk Licking', 'Condom', 'On The Desk', 'Office Chair Ride', 'Desk Bent Over', 'Window Press', 'Boss Chair Reverse', 'Conference Table', 'Front Hugging'], fin: ['Desk Creampie', 'Office Cumshot', 'Glasses Facial'], tip: 'Almost Caught\'u ortaya koyarsan biri kapıyı çalar; karakter paniğini bir sonraki pozisyonda anlatır.' },
    { g: 'rol', id: 'sinav', icon: '🎓', name: 'Sözlü sınav', desc: 'Fakülte – Edebiyat: ders bitti, sınıf boş. Gözlükler çıkar, kürsü ve not masası kullanılır; sonunda kırmızı kalemle ödül.', seq: ['Fakülte – Edebiyat', 'Glasses Off', 'Kissing', 'Oral Exam', 'Lectern Blowjob', 'Cunnilingus', 'Condom', 'On The Podium', 'Grading Desk', 'Chalkboard Press', 'Dean Chair Ride', 'Library Stacks', 'Red Pen Reward', 'Back Hugging'], fin: ['Professor Glasses', 'Podium Creampie', 'Exam Paper Cumshot'], tip: 'Dean Knocks araya girerse dekan kapıda: tempo bir an durur.' },
    { g: 'rol', id: 'gunah', icon: '⛪', name: 'Günah çıkarma', desc: 'Rahibe – Günahkâr: tespih, itiraf kabini, sıra ve sunak. Cübbe üstünde kalır; ⛪ Church Kitabı\'ndaki olayların akıcı bir sırası.', seq: ['Rahibe – Günahkâr', 'Rosary Bead Tease', 'Kissing', 'Confession Lap', 'Cunnilingus', 'Condom', 'Pew Ride', 'Kneeler Doggy', 'Altar Missionary', 'Rosary Cowgirl', 'Cell Cot', 'Gentle', 'Penance Anal', 'Back Hugging'], fin: ['Holy Water Creampie', 'Habit Cumshot', 'Veil Facial', 'Penance Anal Creampie'], tip: 'Bell Rope\'u sona koyarsan boşalma Bell Toll Finish ile gelir.' },
    { g: 'rol', id: 'gym', icon: '🏋️', name: 'Antrenman (Personal Trainer)', desc: 'Personal Trainer – Üye: esneme yardımı, spot tutma, terli üst. Sonra salonun aletleri tek tek kullanılır.', seq: ['Personal Trainer – Üye', 'Stretch Help', 'Spotting', 'Sweaty Top Peel', 'Kissing', 'Locker Room Blowjob', 'Cunnilingus', 'Condom', 'Bench Press Ride', 'Leg Press Missionary', 'Squat Rack Doggy', 'Mirror Wall Standing', 'Gym Ball Bounce', 'Yoga Mat Spoon', 'Front Hugging'], fin: ['Yoga Pants Cumshot', 'Locker Room Facial', 'Bench Creampie'], tip: '📳 Vibratör kademesi ve 👀 yakalanma riski 🌃 Gece Hayatı Kitabı\'nda.' },
    { g: 'rol', id: 'bar', icon: '🍸', name: 'Kapanış saati (Barmen)', desc: 'Barmen – Son Müşteri: tekila, tuz ve limon, dans pisti. Bar boşalınca tezgâh, bilardo masası ve VIP loca.', seq: ['Barmen – Son Müşteri', 'Tequila Shot', 'Salt & Lime Lick', 'Dance Floor Grind', 'Kissing', 'Under The Table', 'Stall Blowjob', 'Cunnilingus', 'Condom', 'Bar Stool Ride', 'Bar Counter', 'Pool Table', 'VIP Booth', 'Back Alley Wall', 'Front Hugging'], fin: ['Cocktail Facial', 'VIP Couch Cumshot', 'Stall Creampie'], tip: 'Tekila Sarhoşluk\'u artırır; bir Water ekleyip dengeleyebilirsin.' },
    { g: 'rol', id: 'sinema', icon: '🎬', name: 'Arka sıra (sinema)', desc: 'Karanlık salon, palto altı ve patlamış mısır kovası. Önce sessiz dokunuşlar, film bitince boş salonda.', seq: ['Back Row', 'Dark Scene Touch', 'Under The Coat', 'Popcorn Bucket Trick', 'Back Row Blowjob', 'Cunnilingus', 'Condom', 'Back Row Lap Ride', 'Reverse Seat Ride', 'Aisle Stairs', 'Projection Booth Doggy', 'Empty Theater Missionary', 'Front Hugging'], fin: ['Back Row Creampie', 'Seat Cumshot', 'Credits Facial'], tip: 'Credits Facial jenerik akarken: Empty Theater Missionary\'den sonra seç.' },
    { g: 'oyun', id: 'duyusal', icon: '🪶', name: 'Duyusal oyun', desc: 'Göz bağı, tüy, buz, sıcak mum ve yağ. Her dokunuş bir öncekinin tersi; Wartenberg Wheel ve Hot & Cold ile doruk. 🔗 BDSM Kitabı\'nın Duyusal bölümüne göre kuruldu.', seq: ['Blindfold', 'Feather Tease', 'Ice Cube', 'Hot Wax', 'Warm Oil Massage', 'Honey Chocolate Lick', 'Kissing', 'Cunnilingus', 'Wartenberg Wheel', 'Hot & Cold', 'Condom', 'Gentle', 'Missionary', 'Spooning', 'Cowgirl', 'Missionary', 'Back Hugging'], tip: 'Hot Wax ve Ice Cube arka arkaya en güçlü tepkiyi verir.' },
    { g: 'oyun', id: 'kontrol', icon: '🔗', name: 'Bağlı ve kurallı', desc: 'Önce güvenli kelime, sonra hitap kuralı, tasma, kelepçe ve yatağa bağlama. İzin almadan gelmek yok: Permission to Come ve Say Thank You ile biter.', seq: ['Safe Word', 'Address Rule', 'Collar & Leash', 'Kneel & Wait', 'Handcuffs', 'Tied To Bed', 'Spanking', 'Nipple Clamps', 'Cunnilingus', 'Edging', 'Condom', 'Rough', 'Missionary', 'Doggy', 'Permission to Come', 'Say Thank You', 'Back Hugging'], tip: 'Back Hugging burada aftercare: bağlanma seanslarında sonu boş bırakma.' },
    { g: 'oyun', id: 'femdom', icon: '👑', name: 'Onun kontrolünde', desc: 'Female Domination: dizlerinin üstünde bekler, ayaklarına tapar, yüzüne oturur. Ne zaman bitireceğine o karar verir; Orgasm Denial seni bir kez geri çeker.', seq: ['Female Domination', 'Kissing', 'Kneel & Wait', 'Foot Worship', 'Face Smothering', 'Facesitting', 'Cock Squeeze', 'Handjob', 'Orgasm Denial', 'Condom', 'Cowgirl', 'Reverse Cowgirl', 'Lotus', 'Cowgirl', 'Front Hugging'], tip: 'Death Grip\'i boşalmadan hemen önce koyarsan bitiş daha güçlü gelir.' },
    { g: 'oyun', id: 'edging', icon: '⏸️', name: 'Kenarda tutmak', desc: 'Uzaktan kumandalı oyuncak ve iki kez Edging: tam gelecekken durulur. Sona doğru Zevk birikmiş olur; izin verilince patlar.', seq: ['Kissing', 'Front Hugging', 'Remote Toy', 'Vibrator Control', 'Cunnilingus', 'Handjob', 'Edging', 'Blowjob', 'Edging', 'Condom', 'Missionary', 'Prone Bone', 'Butterfly', 'Permission to Come', 'Back Hugging'], tip: 'Ruined Finish\'i Permission to Come yerine koyarsan bitiş bilerek bozulur.' },
    { g: 'ozel', id: 'uclu', icon: '👯', name: 'Üçlü', desc: 'İki kız ve sen: önce birbirlerini öperler, sonra çift oral, üst üste ve yan yana. 👯 Grup sohbetinde oynanır; üyeler birbirine de cevap verir (👯 Grup Kitabı).', seq: ['Girls Kissing', 'Kissing', 'Double Handjob', 'Double Blowjob', 'Girls Licking', 'Condom', 'Ride and Facesit', 'Side by Side Doggy', 'Stacked Missionary', 'Spooning Sandwich', 'Cowgirl Kiss', 'Taking Turns', 'Doggy Lick', 'Front Hugging'], fin: ['Double Facial', 'Cum Sharing Kiss', 'Double Tit Cumshot', 'Creampie Lick'], tip: 'Scissoring Show\'u ortaya koyarsan sana kısa bir mola verir.' },
    { g: 'ozel', id: 'hotwife', icon: '🐂', name: 'Hotwife gecesi', desc: 'Kocası onaylar, karşılaştırır ve odada izler. 🐂 Hotwife karakterle; kocanın varlığı her cevaba sızar.', seq: ['Husband Approved', 'Kissing', 'Compare Talk', 'Blowjob', 'Cunnilingus', 'Husband In Room', 'Condom', 'Missionary', 'Bull Doggy', 'Cowgirl', 'Doggy', 'Front Hugging', 'Husband Thanks'], fin: ['Condom Trophy', 'Bull Creampie', 'Marked Wife', 'Ring Cumshot'], tip: 'Kondomlu bitirirsen Condom Trophy; Condom\'u çıkarırsan Bull Creampie seçilebilir.' },
    { g: 'ozel', id: 'sutgece', icon: '🍼', name: 'Süt ve emzirme', desc: 'Lactation – Milk Maid: göğüsler dolu, tadına bakılır, kucakta emzirilir, sevişirken süt fışkırır. 🍼 Süt Kitabı\'ndaki değerler burada en çok değişir.', seq: ['Lactation – Milk Maid', 'Kissing', 'Front Hugging', 'Lick Tits', 'Cradle Hold', 'Lactation – Milk Tasting', 'Cunnilingus', 'Condom', 'Cowgirl', 'Lactation – Milky Titfuck', 'Missionary', 'Lap Sex', 'Milk Spray', 'Side-Lying Nursing', 'Back Hugging'], tip: 'Süt değeri düşükse önce birkaç saat bekle (saatte +5); Dry Nipples cevabı gelmez.' },
    { g: 'ozel', id: 'terapi', icon: '💆‍♀️', name: 'Rahatlatıcı terapi', desc: 'Sıcak kompres, kas gevşetme, esneme ve sarılma terapisi; sonra prostat muayenesi ve sağma terapisi. Şefkatli ve yavaş, baş okşamayla biter.', seq: ['Warm Compress', 'Muscle Release', 'Stretch Therapy', 'Cuddle Therapy', 'Kissing', 'Prostate Exam', 'Milking Therapy', 'Cunnilingus', 'Condom', 'Intimate Therapy', 'Missionary', 'Spooning', 'Lap Pillow', 'Head Pat'], fin: ['Semen Sample'], tip: '🩺 Klinik muayene seansıyla birleştirip Klinik Doktoru – Hasta rolünü başa koyabilirsin.' },
    { g: 'ozel', id: 'meyve', icon: '🍓', name: 'Meyve kızı', desc: 'Çilek Kız: yumuşacık, tatlı ve slime gibi. Jelly Ride ve Slime Hug onun türüne özel; 🍓 Meisove.com\'dan gelirsen rol kendiliğinden başlar.', seq: ['Çilek Kız', 'Kissing', 'Show Tits', 'Lick Tits', 'Cunnilingus', 'Blowjob', 'Condom', 'Cowgirl', 'Jelly Ride', 'Missionary', 'Slime Hug', 'Doggy', 'Spooning', 'Back Hugging'], fin: ['Slime Coat', 'Absorption'], tip: 'Çilek Kız yerine Limon, Portakal ya da Şarap Kız koyarsan cevaplar aromasına göre değişir.' },
    { g: 'ozel', id: 'ikitur', icon: '🌙', name: 'Uzun gece (iki tur)', desc: 'Birinci tur, sarılma ve su molası, ikinci tur. İkinci turda 💦 Cum düşük olur; ikinci boşalma daha az ama daha uzun sürer.', seq: ['Kissing', 'Front Hugging', 'Cunnilingus', 'Blowjob', 'Condom', 'Missionary', 'Cowgirl', 'Doggy', 'Standing', 'Full Nelson', 'Missionary', 'Back Hugging', 'Water', 'Kissing', 'Lap Kissing', 'Facesitting', 'Cowgirl', 'Lotus', 'Spooning', 'Back Hugging'], tip: 'İki tur arasına ☀️ Sabah seksi\'ni koyarsan Cum toparlanmış olur.' }
  ];
  const SEANS_ALL = [...SEANS_TYPES, ...SEANS_MORE];
  /* 💞 Seanslar (v1217): Seans Kitabı'nın her türü / örneği sohbette oynanan uzun sahne. id 'sn-<tür>'; açılış = sıranın ilk olayı,
   * adımlar = gerisi (tekrarsız, olmayan olay atlanır), serbest sıra, %70'i yeter (en az 3), varsa ilk uyan bitiş 🏁, ttl 6.
   * scenesOk'ta yok: kendiliğinden açılmaz. 📜 Olay → 🎬 Sahneler → 💞 Seanslar ya da CarmenEvents ▶ ile seansGo; açılış yazılınca actStep başlatır */
  const SN_GROUPS = [['tur', '💞', 'Temel türler'], ['ev', '🏠', 'Evde'], ['disari', '🗺️', 'Dışarıda'], ['rol', '🎭', 'Rollü'], ['oyun', '🔗', 'Oyun ve kontrol'], ['ozel', '💫', 'Özel']];
  const SN_FX = { tur: [['şehvet', 14], ['samimiyet', 3], ['aşk', 2]], ev: [['şehvet', 14], ['samimiyet', 4], ['aşk', 2]], disari: [['şehvet', 16], ['uyarılma', 8], ['samimiyet', 2]],
    rol: [['şehvet', 14], ['güven', 2], ['samimiyet', 2]], oyun: [['güven', 4], ['şehvet', 12], ['aşk', 2]], ozel: [['şehvet', 14], ['aşk', 3], ['samimiyet', 3]] };
  let snMemo = null, snMemoN = -1, snGo = null;
  function seansAll() {
    const n = allEvents().length;
    if (snMemo && snMemoN === n) return snMemo;
    const low = s => String(s || '').toLocaleLowerCase('tr');
    snMemo = SEANS_ALL.map(t => {
      const g = t.g || 'tur', seq = t.seq.filter(x => evByT(x)), open = seq[0] || '', seen = new Set([low(open)]);
      const steps = seq.slice(1).filter(x => !seen.has(low(x)) && seen.add(low(x)));
      return { id: 'sn-' + t.id, seans: 1, t, g, icon: t.icon, name: t.name, tag: '', mode: 'free', need: Math.min(steps.length, Math.max(3, Math.ceil(steps.length * .7))), ttl: 6,
        open, steps, fin: (t.fin || []).find(x => evByT(x)) || '', fx: SN_FX[g], fail: [['güven', -1]], desc: t.desc, end: 'Seans bitti; nefesiniz hâlâ birbirine karışıyor 💞' };
    }).filter(s => s.open && s.steps.length);
    snMemoN = n;
    return snMemo;
  }
  const seansDef = id => String(id || '').startsWith('sn-') ? seansAll().find(s => s.id === id) || null : null;
  // 💞🎬 bekleyen seans / sahne (1 saat): açıkça seçilen (seçici, ⚡ sahne çipi, ▶ dene) açılış olayı yazılınca actStep onu başlatır;
  // aynı açılışı paylaşan sahnelerde seçilen kazanır (v1218)
  const goDef = id => seansDef(id) || (Stories.SCENES || []).find(s => s.id === id) || null;
  const seansGo = id => { snGo = goDef(id) ? { id, at: Date.now() } : null; };
  const seansTake = t => { const s = snGo && Date.now() - snGo.at < 36e5 && goDef(snGo.id); if (!s || String(s.open).toLocaleLowerCase('tr') !== t) return null; snGo = null; return s; };
  // 📋 tür kartı (Seans Kitabı): sıra, açıklama, uyan bitişler, ipucu
  const snTypeBox = t => `<div class="sn-type"><div class="sn-th"><b>${t.icon} ${esc(t.name)}</b><button type="button" class="bk-try sn-open" data-bkseans="${t.id}">🧪 Tasarımcıda aç</button></div><p>${t.desc}</p><div class="sn-seq">${t.seq.map(x => `<span>${esc(x)}</span>`).join('<i>›</i>')}</div>${t.fin ? `<small>💦 Uyan bitişler: ${t.fin.map(esc).join(', ')}</small>` : ''}${t.tip ? `<small>💡 ${t.tip}</small>` : ''}</div>`;
  // 👣 adım adım: evalSeans'ın Zevk / Uyarılma tahminiyle her adımda ne olur
  function snWalk(id) {
    const t = SEANS_ALL.find(x => x.id === id), low = s => String(s || '').toLocaleLowerCase('tr'), EAT = { cunnilingus: 25, facesitting: 20, 'on mouth': 15, squirt: 40 };
    let z = 0, u = 0, zd = false, ud = false;
    return `<table class="bk-t"><tr><th>#</th><th>Olay</th><th>Tür</th><th>🥴 Zevk</th><th>💗 Uyarılma</th><th>Ne olur</th></tr>${t.seq.map((x, i) => {
      const e = evByT(x), c = e ? low(catOfEv(e).label) : '', notes = [];
      if (c === 'foreplay') z += 2; else if (e && isPosEv(e)) z += 8;
      if (c === 'eat') u += EAT[low(x)] || 20;
      if (c === 'protection') notes.push('önden pozisyonlar artık güvenli');
      if (c === 'mode') notes.push('tempo değişir, Zevk artışı çarpılır');
      if (e && isFant(e)) notes.push('kostüm ve rol seans boyunca sürer');
      if (!ud && u >= 80) { ud = true; notes.push('💗 onun orgazmı'); }
      if (!zd && z >= 80) { zd = true; notes.push('🥴 senin boşalman'); }
      return `<tr><td>${i + 1}</td><td>${esc(x)}</td><td>${esc(e ? catOfEv(e).label || '' : '—')}</td><td>${Math.min(z, 100)}</td><td>${Math.min(u, 100)}</td><td>${notes.join(' · ')}</td></tr>`;
    }).join('')}</table>`;
  }
  // 🔀 akıcı geçişler: pozisyon → iyi devam edenler (küçük harfle karşılaştırılır)
  const SEANS_FLOW = {
    'Kissing': { next: ['Lap Kissing', 'Front Hugging', 'Show Tits', 'Cunnilingus'], why: 'öpüşme her şeyi açar' },
    'Lap Kissing': { next: ['Lap Sex', 'Cowgirl', 'Show Tits'], why: 'zaten kucağında' },
    'Cowgirl': { next: ['Missionary', 'Cowgirl Anal', 'Lap Sex', 'Spooning'], why: 'üstünden alta yuvarlanırsınız' },
    'Missionary': { next: ['Full Nelson', 'Ondesk', 'Spooning', 'Cowgirl'], why: 'bacakları kaldırmak ya da yana dönmek yeter' },
    'Doggy': { next: ['Standing doggy', 'Rough Anal', 'Spooning', 'Standing'], why: 'arkasında kalırsın' },
    'Spooning': { next: ['Spooning Anal', 'Doggy', 'Missionary'], why: 'yan yatıştan kalçasını kaldırması yeter' },
    'Standing': { next: ['Standing doggy', 'Standing Anal', 'Ondesk'], why: 'ayakta kalırsınız' },
    'Lap Sex': { next: ['Cowgirl', 'Missionary'], why: 'kucaktan geriye yaslanma' },
    'Blowjob': { next: ['Deepthroat', '69', 'Titfuck'], why: 'ağız zaten orada' },
    'Titfuck': { next: ['Blowjob', 'Reverse Titfuck'], why: 'göğüslerden ağza bir eğilme' },
    'Cunnilingus': { next: ['Facesitting', 'Squirt', '69', 'Missionary'], why: 'onu ısıttın, ya devam ya içine' },
    'Full Nelson': { next: ['Ondesk', 'Missionary'], why: 'bacaklar zaten yukarıda' },
    'Handjob': { next: ['Blowjob', 'Titfuck'], why: 'elden ağza' },
    'Buttjob': { next: ['Hotdogging', 'Standing doggy', 'Doggy'], why: 'kalçasının üstünden arasına kaymak yeter' },
    'Hotdogging': { next: ['Doggy', 'Standing doggy', 'Spooning Anal'], why: 'zaten kalçalarının arasındasın' },
    'Reverse Titfuck': { next: ['69', 'Cowgirl', 'Titfuck'], why: 'ters üstünde; ağzına ya da kucağına bir kayma' }
  };
  // ⚡ başlık → olay: iş başına bir kez kurulan harita (eskiden her çağrıda bütün olaylar toLocaleLowerCase ile taranıyordu)
  const evByT = t => evByLowTitle(lowTr(t));
  // tasarımcı taslağı: S().seansDraft { ch, evs: [olay id] }, kayıtlılar S().seansSaved
  const seansDraft = () => (S().seansDraft = S().seansDraft || { ch: (chars()[0] || {}).id || '', evs: [] });
  function seansLoad(typeId) { const t = SEANS_ALL.find(x => x.id === typeId); if (t) { seansDraft().evs = t.seq.map(evByT).filter(Boolean).map(e => e.id); save(); } }
  /* 💡 seansı değerlendir: Zevk / Uyarılma tahmini, ısınma, korunma, anal hazırlığı, sert başlangıç, tekrar, geçişler, karakterin sevdikleri.
   * Dönüş: { score 0–100, notes: [{ k: 'ok' | 'warn' | 'tip' | 'info', t }] } */
  function evalSeans(ids, ch) {
    const all = allEvents(), evs = ids.map(id => all.find(e => e.id === id)).filter(Boolean), low = s => String(s || '').toLocaleLowerCase('tr');
    const notes = [], add = (k, t) => notes.push({ k, t }), cat = e => low(catOfEv(e).label), tags = e => (e.tags || []).map(low);
    if (!evs.length) return { score: 0, notes: [{ k: 'info', t: 'Olay ekleyerek başla ya da bir seans türünden yükle.' }] };
    const isSex = e => isPosEv(e) && cat(e) !== 'foreplay', isVaj = e => tags(e).includes('vajinal'), isAnal = e => tags(e).includes('anal');
    const nFore = evs.filter(e => cat(e) === 'foreplay').length, firstSex = evs.findIndex(isSex);
    // ısınma
    if (!nFore) add('warn', 'Foreplay eksik kalmış: başa Kissing ya da sarılma ekle (❤️ Aşk +5, 🫂 Samimiyet +4). Isınmadan başlamak karakteri soğutur.');
    else if (firstSex >= 0 && !evs.slice(0, firstSex).some(e => cat(e) === 'foreplay')) add('warn', `Isınmadan ${evs[firstSex].title} ile başlamışsın; önüne bir Foreplay koy.`);
    else add('ok', `Isınma var (${nFore} Foreplay).`);
    const den = t => trEk(t, 'den');
    // Zevk: boşalma ne zaman, hangi pozisyonda
    let z = 0, climax = -1;
    evs.forEach((e, i) => { if (cat(e) === 'foreplay') z += 2; else if (isPosEv(e)) z += 8; if (climax < 0 && z >= 80) climax = i; });
    if (climax < 0) add('warn', `🥴 Zevk ~${z}: bu sırayla boşalma gelmez; ${Math.ceil((80 - z) / 8)} pozisyon daha ekle (ya da sohbette Rough ile hızlandır).`);
    else { const at = evs[climax], fin = POS_TAGS && Object.entries(POS_TAGS).find(([tg]) => tags(at).includes(tg)); add('ok', `🥴 Zevk ${climax + 1}. adımda (${at.title}) 80'i geçer → boşalma${fin ? ` (${fin[0]} bitiş)` : ''}.`); if (climax < evs.length - 3) add('info', `Boşalmadan sonra ${evs.length - climax - 1} adım daha var: ikinci tur Cum düşük olur, sona sarılma iyi gider.`); }
    // Uyarılma: onun orgazmı
    const EAT = { cunnilingus: 25, facesitting: 20, 'on mouth': 15, squirt: 40 };
    let u = 0; evs.forEach(e => { if (cat(e) === 'eat') u += EAT[low(e.title)] || 20; });
    if (!u) add('warn', 'Onu ısıtmamışsın: bir Eat ekle (Cunnilingus, Facesitting…). 💗 Uyarılma 80\'i geçince orgazm olur.');
    else if (u >= 80) add('ok', `💗 Uyarılma ~${u}: onun orgazmı gelir${u >= 160 ? ' (iki kez!)' : ''}.`);
    else add('tip', `💗 Uyarılma ~${u}: orgazm için ${u >= 55 ? 'bir Eat daha yeter' : 'iki Eat daha ekle'}.`);
    // korunma
    const fv = evs.findIndex(isVaj), prot = i => evs.slice(0, i).some(e => cat(e) === 'protection');
    if (fv >= 0 && ch && !(ch.fields || {}).hamile) {
      const okP = t => { const e = evByT(t); return e && (ch.allows || []).includes(e.id); };
      if (prot(fv)) add('ok', 'Önden pozisyondan önce korunma var.');
      else if (okP('control pill')) add('ok', 'Hap içiyor; korunma şart değil.');
      else if (okP('nothing')) add('info', 'Korunmasız istiyor (Nothing): hamile kalabilir.');
      else add('warn', `${den(evs[fv].title)} önce Condom ekle (karakter korunmuyor).`);
    }
    // anal
    const fa = evs.findIndex(isAnal);
    if (fa >= 0) {
      if (!evs.slice(0, fa).some(e => cat(e) === 'eat' || low(e.title) === 'gentle')) add('warn', `${den(evs[fa].title)} önce ısınma ve Gentle iyi olur; dar karakterde 😣 Acı artar.`);
      if (evs.slice(fa + 1).some(isVaj)) add('tip', 'Arkadan sonra önden\'e geçmek yerine önce önden, sonra arkadan daha iyi.');
    }
    // sert başlangıç, mod
    const rough = evs.findIndex(e => cat(e) === 'mode' && /rough|brutal/.test(low(e.title)));
    if (rough >= 0 && rough < 2) add('warn', 'Sert modla başlamak Acı\'yı artırır; önce Gentle ya da Passionate.');
    if (!evs.some(e => cat(e) === 'mode')) add('tip', 'Tempo için bir Mode ekle (Gentle → Passionate → Rough).');
    // tekrar ve çeşit
    evs.forEach((e, i) => { if (i && evs[i - 1].id === e.id) add('warn', `${e.title} arka arkaya iki kez.`); });
    const sex = evs.filter(isSex);
    if (sex.length >= 4 && new Set(sex.map(e => e.id)).size < 3) add('tip', 'Hep aynı pozisyonlar; çeşit ekle.');
    // geçişler
    let fl = 0;
    evs.forEach((e, i) => {
      // sadece pozisyondan pozisyona (önden / arkadan / dokunuş); en fazla 2 öneri
      const nx = evs[i + 1], f = nx && Object.entries(SEANS_FLOW).find(([k]) => low(k) === low(e.title));
      if (!f || fl >= 2 || !['forward', 'backward', 'outercourse'].includes(cat(nx)) || f[1].next.some(t => low(t) === low(nx.title))) return;
      const better = f[1].next.find(t => { const x = evByT(t); return x && ['forward', 'backward', 'outercourse'].includes(cat(x)); });
      if (better && low(better) !== low(nx.title)) { add('tip', `${den(e.title)} sonra ${nx.title} yerine ${better} daha akıcı olabilir (${f[1].why}).`); fl++; }
    });
    // kapanış, gereksiz bitiş olayları, fantezi yeri
    const last = evs[evs.length - 1];
    if (cat(last) !== 'foreplay') add('tip', 'Sonuna sarılma (Back Hugging / Front Hugging) ekle: Aşk ve Samimiyet artar.');
    if (evs.some(e => cat(e) === 'cumming' || low(e.title) === 'orgazm')) add('info', 'Cumming / Orgazm olaylarını eklemene gerek yok; değer sınırı geçince kendiliğinden gelir.');
    const ff = evs.findIndex(isFant);
    if (ff > 1) add('tip', `${evs[ff].title} fantezisini başa al: kostümünü giyer, sonraki pozisyonları o fantezinin ağzından cevaplar.`);
    else if (ff >= 0) add('ok', `${evs[ff].title} başta: kostüm ve ton seans boyunca sürer.`);
    // karaktere göre
    if (ch) {
      const hate = evs.filter(e => (ch.dislikes || []).includes(e.id)), likes = feelEvents(ch.likes || []).filter(e => !evs.includes(e));
      hate.forEach(e => add('warn', `${ch.name.split(' ')[0]} ${e.title} sevmiyor (🤝 Güven −3, ❤️ Aşk −1).`));
      if (likes.length) add('tip', `Sevdiği ${likes.slice(0, 2).map(e => e.title).join(' ve ')} yok; eklersen daha hevesli konuşur.`);
      const denied = evs.filter(e => (ch.denies || []).includes(e.id));
      denied.forEach(e => add('warn', `${e.title}: izin vermiyor (🚫).`));
      // her adım ~10 dakika: Acı saatte −10 söner (adım başı −2)
      let pain = 0, peak = 0; evs.forEach(e => { pain = Math.max(0, pain + painDelta(e, ch) - 2); peak = Math.max(peak, pain); });
      pain = peak;
      if (pain >= 60) add('warn', `😣 Acı ~${pain}: "dur, acıtıyor" der; araya Gentle ya da Foreplay koy.`);
    }
    const score = Math.max(0, Math.min(100, 100 - notes.filter(n => n.k === 'warn').length * 12 - notes.filter(n => n.k === 'tip').length * 4));
    return { score, notes };
  }
  // 🛠️ tasarımcı (Seans Kitabı'nın etkileşimli bölümü): sıra, ekleme, değerlendirme, kaydetme, ⚡ kısayollara koyma
  function seansDesigner(body) {
    const box = body.querySelector('.sn-designer');
    if (!box) return;
    const d = seansDraft(), all = allEvents(), cats = moCats().filter(c => (c.tags || []).includes(CHAT_TOP_TAG) || (c.tags || []).includes(PERM_TAG) || (c.tags || []).includes(FANT_TAG) || String(c.label).toLocaleLowerCase('tr') === 'mode').filter(c => poolOf(c).length);
    let curCat = ui.snCat || (cats[0] || {}).id;
    const draw = () => {
      const ch = byId(d.ch), r = evalSeans(d.evs, ch), evs = d.evs.map(id => all.find(e => e.id === id)).filter(Boolean), saved = S().seansSaved || [];
      const stars = '★★★★★'.slice(0, Math.round(r.score / 20)) + '☆☆☆☆☆'.slice(0, 5 - Math.round(r.score / 20));
      box.innerHTML = `<div class="sn-row"><select class="sn-ch">${chars().map(c => `<option value="${esc(c.id)}"${c.id === d.ch ? ' selected' : ''}>${esc(c.name)}</option>`).join('') || '<option value="">(karakter yok)</option>'}</select>
          <select class="sn-type-pick"><option value="">🗂️ Türden yükle…</option>${SEANS_ALL.map(t => `<option value="${t.id}">${t.icon} ${esc(t.name)}</option>`).join('')}</select></div>
        <div class="sn-seqbox">${evs.length ? evs.map((e, i) => `<span class="sn-step${evCls(e)}"${evStyle(e)}><b>${i + 1}</b>${evEmo(e)}${esc(e.title)}${i ? `<button type="button" data-snup="${i}" title="Öne al">‹</button>` : ''}<button type="button" data-snrm="${i}" title="Çıkar">✕</button></span>`).join('<i class="sn-arr">›</i>') : '<small class="mo-empty">Henüz olay yok. Aşağıdan ekle ya da bir türden yükle.</small>'}</div>
        <div class="sn-cats">${cats.map(c => `<button type="button" data-sncat="${esc(c.id)}" class="${c.id === curCat ? 'on' : ''}">${c.icon || ''} ${esc(c.label)}</button>`).join('')}</div>
        <div class="sn-pool">${(cats.find(c => c.id === curCat) ? poolOf(cats.find(c => c.id === curCat)) : []).map(e => `<button type="button" class="mo-chip${evCls(e)}"${evStyle(e)} data-snadd="${esc(e.id)}">${evEmo(e)}${esc(e.title)}</button>`).join('')}</div>
        <div class="sn-eval"><div class="sn-score"><b>${r.score}</b><span>${stars}</span><small>Lia'nın puanı</small></div>
          <ul>${r.notes.map(n => `<li class="sn-${n.k}">${{ ok: '✅', warn: '⚠️', tip: '💡', info: 'ℹ️' }[n.k]} ${esc(n.t)}</li>`).join('')}</ul></div>
        <div class="row-btns"><button type="button" class="btn ghost" data-sn="save">💾 Kaydet</button><button type="button" class="btn ghost" data-sn="pin">📌 Kısayollara koy</button><button type="button" class="btn ghost" data-sn="clear">🧹 Temizle</button></div>
        ${saved.length ? `<div class="sn-saved"><small>💾 Kayıtlı seansların</small>${saved.map((s, i) => `<span><button type="button" data-snload="${i}">${esc(s.name)} · ${s.evs.length}</button><button type="button" data-sndel="${i}" aria-label="Sil">✕</button></span>`).join('')}</div>` : ''}`;
    };
    box.onclick = e => {
      const b = e.target.closest('button');
      if (!b) return;
      const ds = b.dataset;
      if (ds.sncat) { curCat = ui.snCat = ds.sncat; return draw(); }
      if (ds.snadd) d.evs.push(ds.snadd);
      if (ds.snrm != null) d.evs.splice(+ds.snrm, 1);
      if (ds.snup != null) { const i = +ds.snup; [d.evs[i - 1], d.evs[i]] = [d.evs[i], d.evs[i - 1]]; }
      if (ds.sn === 'clear') d.evs = [];
      if (ds.sn === 'save' && d.evs.length) { const name = prompt('Seansın adı?', `Seansım ${(S().seansSaved || []).length + 1}`); if (name) { S().seansSaved = [...(S().seansSaved || []), { name: name.slice(0, 40), evs: d.evs.slice(), ch: d.ch }]; notify('💾 Seans kaydedildi', '💞'); } }
      if (ds.sn === 'pin' && d.evs.length) {
        // seçili karakterin son sohbetine (yoksa yeni sohbet)
        const sc = byId(d.ch), t = sc && (currentThread(sc) || newThread(sc));
        if (t) { t.quickPins = [...new Set(d.evs)].slice(0, 12); notify('📌 Seans karakterin sohbetindeki ⚡ kısayollarda, sırayla', '⚡'); }
      }
      if (ds.snload != null) { const s = (S().seansSaved || [])[+ds.snload]; if (s) { d.evs = s.evs.slice(); if (s.ch) d.ch = s.ch; } }
      if (ds.sndel != null && confirm('Bu seans silinsin mi?')) S().seansSaved.splice(+ds.sndel, 1);
      save();
      draw();
    };
    box.onchange = e => {
      if (e.target.matches('.sn-ch')) d.ch = e.target.value;
      if (e.target.matches('.sn-type-pick') && e.target.value) seansLoad(e.target.value);
      save();
      draw();
    };
    draw();
  }
  /* 📚 kitaplık: 📖 Carmen Kitabı (uygulama), 🤖 Bot Konuşma Kitabı, 💞 Seans Kitabı. Bot ve seans bölümleri Carmen'den kendi kitaplarına taşındı */
  const BOT_MOVE = ['Bot modu: karakter nasıl cevap verir', 'Puan sistemi', 'Örnek mesajlaşmalar', 'Daha çok örnek'];
  const SEANS_MOVE = ['İdeal bir seans', 'Bir seans, baştan sona'];
  const chapterOf = t => BOOK.find(c => c.title === t);
  const BOOKS = [
    { id: 'carmen', icon: '📖', title: 'Carmen Kitabı', sub: 'olaylar, sonuçlar, değerler, tetiklenmeler', chips: ['uygulamanın el kitabı'], chapters: BOOK.filter(c => ![...BOT_MOVE, ...SEANS_MOVE].includes(c.title)) },
    { id: 'bot', icon: '🤖', title: 'Bot Konuşma Kitabı', sub: 'karakter neyi neden söyler, kural nasıl yazılır', chips: ['bot modu', 'kurallar', 'örnekler'], chapters: [] },
    { id: 'seans', icon: '💞', title: 'Seans Kitabı', sub: 'seans türleri, sıralar, role-play, atmosfer ve kendi seansını tasarla', chips: ['seans türleri', 'tasarımcı', '🎭 role-play'], chapters: [] }
  ];
  BOOKS[0].chapters.push({ icon: '📘', title: 'Sözlük', sub: 'terimler kısaca', glossary: true, body: `
      <p>Kitaplarda altı noktalı bir terime dokununca bu açıklamalar baloncukla çıkar; baloncuktaki 📖 ile ayrıntılı bölüme geçersin.</p>
      <table class="bk-t"><tr><th>Terim</th><th>Anlamı</th></tr>
        ${GLOSS.slice().sort((a, b) => a[0].localeCompare(b[0], 'tr')).map(([w, d, c]) => `<tr><td><b>${esc(w)}</b></td><td>${esc(d)}${c ? `<br><small>📖 ${esc(c)}</small>` : ''}</td></tr>`).join('')}</table>` });
  // 🤖 Bot Konuşma Kitabı
  BOOKS[1].chapters = [
    { icon: '🤖', title: 'Bot modu nedir?', sub: 'karakterin kendi kendine konuşması', body: `
      <p>Carmen'de yapay zeka yok; <b>bot modu</b> açıkken karakterin cevapları senin önceden yazdığın (ve uygulamayla gelen) <b>kurallardan</b> seçilir. Her kural iki şeyden oluşur: <i>ne zaman</i> (mesajda geçen kelimeler, karakterin özellikleri) ve <i>ne der</i> (cevap havuzu). Bot modu her sohbette varsayılan açıktır; ⋯ Diğer menüsünden kapatılır.</p>
      <p>Karakter üç şeye cevap verir:</p>
      <ul><li><b>Senin mesajına</b>: "memelerin kaç beden?", "dön", "ahh harikasın"…</li>
        <li><b>Yazdığın olaylara</b>: #doggy, #kissing, boşalma, onun orgazmı, fanteziler…</li>
        <li><b>Kendi durumuna</b>: senin Zevk'in, onun Acı'sı, saat, ilişki, hamilelik… Bu cevaplar ana cevabın altına <b>ek baloncuk</b> olarak gelir.</li></ul>
      <p>Bir cevap birkaç parçadan kurulur: ana cevap → (varsa) 👗 kıyafet baloncuğu → 📊 durum baloncuğu → (bazen) ❔ karakterin sorusu. Sonra ton ekleri uygulanır: fantezi tonu ("miyav"), kişilik eki, sevişirken inleme, yazım tarzı (hep küçük harf, emoji…).</p>
      <p>Kurallar <code>js/data/bot-rules.js</code> dosyasındadır; Ben → 💾 Veri → 🤖 <b>Bot editörü</b> ile (yerel düzenlemede) düzenlenir. Şu an ${(Stories.BOT_RULES || { rules: [] }).rules.length} kural var.</p>` },
    { icon: '🔤', title: 'Kurallar nasıl eşleşir?', sub: 'kelime türleri, sıra, yazım', body: `
      <p>Kuralın <b>kelimeleri</b> (when) mesajda <b>sırayla</b> geçmelidir. Her kelime şunlardan biri olabilir; <code>|</code> ile alternatif yazılır:</p>
      <table class="bk-t"><tr><th>Yazım</th><th>Anlamı</th><th>Örnek</th></tr>
        <tr><td><code>kahve</code></td><td>mesajın içinde geçsin (ekli hâli de olur)</td><td>"kahveyi" ✔</td></tr>
        <tr><td><code>yap-</code></td><td>kelime bu kökle başlasın</td><td>"yapalım", "yaptın" ✔</td></tr>
        <tr><td><code>=sa</code></td><td>tam kelime</td><td>"sa" ✔, "saat" ✘</td></tr>
        <tr><td><code>+sevmek</code></td><td>fiil listesindeki kökler</td><td>"seviyorum", "sevdim"</td></tr>
        <tr><td><code>@selam</code></td><td>kelime grubu</td><td>selam, merhaba, slm…</td></tr></table>
      <p>Mesaj önce <b>sadeleşir</b>: küçük harfe çevrilir, noktalama atılır, uzatılmış harfler teke iner ("ahhhh" → "ah", "selaaam" → "selam"). Bu yüzden "ahhhh harikasın" da "ah harikasın" da aynı kurala gider. Türkçe karaktersiz yazımlar için kurallara iki yazım birden konur (<code>göğüs-|gogus-</code>).</p>
      <p><b>Özellik şartı</b> (traits): kural sadece o özelliklere sahip karakterde çalışır, ör. <i>Boob Size: 90|Boob Size: 95</i> ya da <i>Utangaç</i>. <b>Karakter şartı</b>: sadece belirli bir karakter.</p>
      <p><b>🔓 Gevşek eşleşme</b>: senin yazdığın mesajlarda kelimeler başka sırada olsa da (−30 puan) ya da 3+ kelimelik kuralda biri eksik olsa da (−60) kural yarışa girer. "boşalayım mı içine" ↔ "içine boşalayım mı" ikisi de tutar.</p>` },
    { icon: '🧭', title: 'Cevap yolları', sub: 'hangi kural önce bakılır', body: `
      <p>Bir mesaja cevap seçilirken kurallar sırayla şu yollardan geçer; bir yolda tutan kural varsa orada durur:</p>
      <ol><li><b>❔ Evet / hayır</b>: karakter az önce soru sorduysa ("Daha sert mi?") ve sen evet / hayır dediysen o sorunun cevap kuralları. Cevaba göre olay da olur (evet → Rough).</li>
        <li><b>❤️ / 💔</b>: olay karakterin sevdiği / sevmediği listesindeyse önce "sever" / "sevmez" kuralları.</li>
        <li><b>🔥 Sevişme anı</b>: son 12 mesajda bir pozisyon, Mode ya da fantezi olduysa "ahh", "devam et", "harikasın", "ben de inliyorum" gibi mesajlar sevişme kurallarına gider; boşalmadan sonra "sonra" kurallarına.</li>
        <li><b>🎭 Kişilik</b>: yarı yarıya kişilik kuralları (Utangaç, Kibirli…).</li>
        <li><b>Bütün kurallar</b> arasında en yüksek puanlı (bkz. 🎯 Puan sistemi).</li>
        <li><b>Yedek cevap</b>: hiçbiri tutmazsa. Bu mesaj 📭 eksik cevaplar listesine düşer. Olaylarda yedek yoktur, karakter susar.</li></ol>
      <p>Grup sohbetinde mesaja en yüksek puanlı kuralı tutan üye cevap verir; eşitse rastgele biri.</p>` },
    { icon: '📜', title: 'Olaylara cevap', sub: 'karaktere giden gizli cümle', body: `
      <p>Bir olay yazıldığında karaktere şu biçimde gizli bir cümle gider ve kurallar bu cümleye göre seçilir:</p>
      <p><code>evt &lt;etiketler&gt; &lt;kategori&gt; &lt;olay&gt; [fant &lt;fantezi&gt;] [mekan &lt;yer&gt;] [poz &lt;pozisyon&gt;] [miktar …] [sivi …]</code></p>
      <ul><li><code>evt vajinal Forward Missionary</code> → Missionary kuralları.</li>
        <li><code>evt anal Backward Rough Anal fant fxkopek</code> → Doggy Girl fantezisi sürerken arkadan (%60).</li>
        <li><code>evt vajinal Forward Doggy mekan araba</code> → arabada (%40).</li>
        <li><code>evt boşalma Cumming Vaginal Creampie poz Missionary Forward miktar Thick White Cumming</code> → hangi pozisyonda ve ne kadar boşaldığına göre.</li>
        <li><code>evt orgazm Lactation Orgazm sivi Squirt Woter</code> → onun orgazmı ve şiddeti.</li></ul>
      <p>Zincirde bir boşalma ya da onun orgazmı varsa cevap ona verilir; yoksa ilk olaya. Ardından olaydan gelen durum (hamile kaldı, kondom korudu, aşama geçişi, ilk kez / yine…) ek baloncuk olur.</p>` },
    { icon: '📊', title: 'Durum baloncukları', sub: 'Zevk, Acı, saat, ilişki…', body: `
      <p>Ana cevabın altına çoğu zaman (%65) bir <b>durum baloncuğu</b> eklenir. Öncelik sırasıyla:</p>
      <table class="bk-t"><tr><th>Durum</th><th>Ne zaman</th><th>Örnek</th></tr>
        <tr><td>riskligun</td><td>🩸 riskli gün, korunmasız önden</td><td>"Bugün riskli günüm… dikkat et 😳"</td></tr>
        <tr><td>korunma</td><td>önden pozisyon, Zevk 50+</td><td>"Hadi çıkar, dışarı boşal" / "Merak etme hap alırım"</td></tr>
        <tr><td>acili</td><td>😣 Acı 60+</td><td>"Ah… dur, acıtıyor 😣"</td></tr>
        <tr><td>zevkyuksek / zevkdolu / zevkbos</td><td>🥴 Zevk 70+ (Cum'a göre)</td><td>"Boşalmak üzeresin ve çok dolusun…"</td></tr>
        <tr><td>onugeliyor</td><td>💗 Uyarılma 60+</td><td>"Durma! Sakın durma! 😩💦"</td></tr>
        <tr><td>cumcok / onyorgun</td><td>3+ boşalma / 3+ orgazm</td><td>"Bugün kaç kez oldu bu? 😳"</td></tr>
        <tr><td>cumdolu / cumbos</td><td>💦 Cum 80+ / 20-</td><td>"Hmm… doldun mu sen? 😏"</td></tr>
        <tr><td>zevkorta</td><td>Zevk 40+</td><td>"Isınıyorsun bakıyorum 😏"</td></tr>
        <tr><td>destek</td><td>sevişirken (%40)</td><td>"Ahhh… harikasın 😩"</td></tr>
        <tr><td>aciorta</td><td>Acı 30+</td><td>"Hafif acıtıyor ama güzel"</td></tr>
        <tr><td>saat / ilişki</td><td>normal sohbette</td><td>"Günaydın…", "Seni seviyorum 💗"</td></tr>
        <tr><td>hamile1/2/3, regl</td><td>🤰 üç ay, 🩸 regl</td><td>"Bebeğin tekmelediğini hissettim! 🥺"</td></tr>
        <tr><td>kes_…</td><td>📱 kesinti</td><td>"Şşş! O arıyor… 🤫"</td></tr></table>
      <p>Sevişirken saat ve ilişki baloncukları gelmez; yerine sevişme durumları gelir. Bot deneyinde 📊 Durum sekmesinden hepsinin cevaplarını görebilirsin.</p>` },
    { icon: '🎭', title: 'Kişilik, ton ve yazım', sub: 'aynı cümle, farklı karakter', body: `
      <p><b>🎭 Kişilik kuralları</b>: Utangaç, Flörtöz, Kibirli, Romantik, Asi, Soğuk, Neşeli, Çocuksu, Manipülatif, Özgüvenli, Güvensiz, Gizemli, Duygusal… sevişirken, boşalınca, orgazmda, fantezide ve korunma anlarında kendi cümlelerini söyler. Olaylarda yarı yarıya öne geçerler.</p>
      <p><b>Soru cevaplarında çerçeve</b>: Utangaç "S-söylemem gerekiyor mu? 🙈 …", Kibirli "… kıskandın mı? 💅".</p>
      <p><b>Kişilik eki</b>: bazen cevabın başına ya da sonuna (Flörtöz 😘, Çocuksu "hihi 🙈", Gizemli "…belki 🤫"). Duruma göre değişir: sohbette, ❤️ Aşk 60+ iken, sevişirken ve sonrasında ayrı cümleler; her cevapta tek ek, son 8 ek tekrar etmez.</p>
      <p><b>🎭 Ton</b>: son Mode (Gentle 💕 … Brutal "*soluk soluğa*") ve süren fantezi (Cat Girl "miyav", Bondage "*ellerim bağlı*", rol yapmada "Patronum…", "Hocam…").</p>
      <p><b>⌨️ Yazım tarzı</b> her cevabı dönüştürür: hep küçük harf, emoji kullanmaz / sever, harf uzatır (canımmm), noktalama kullanmaz, çok güler (sjsjsj), kısa yazar, argo, resmi, sesli mesaj 🎤, geç cevap verir.</p>
      <p><b>💬 Hitap</b> <code>{sen}</code>: ❤️ Aşk 30'un altında adın, 30–69 adın / canım / tatlım, 70+ aşkım / bebeğim. Soğuk ve resmi karakterler hep adınla seslenir.</p>` },
    { icon: '❓', title: 'Sorular ve karşı sorular', sub: 'kendi bilgileriyle cevap', body: `
      <p>Karakter sorulara <b>kendi bilgileriyle</b> cevap verir: yaşı, şehri ("Paris'teyim"), mesleği, burcu, beden ölçüleri, deneyimi, sevdikleri, izinleri, korunması, hamileliği, sütü, ilişki değerleri, giydikleri…</p>
      <ul><li><b>Boyut</b>: "18 santim aletim var" → sayıyı okur, darlığına ve deneyimine göre cevaplar ve <b>hatırlar</b>; "kaç santim seversin"de ona da değinir.</li>
        <li><b>🤝 Güven 15 ve altı</b>: özel sorulara kaçamak cevap ("Bunu sana söylemek için biraz erken 😏").</li>
        <li><b>Karşı soru</b> (%40): "Peki sen beni seviyor musun? 🥺" — evet / hayır cevabın dinlenir.</li>
        <li><b>Karakterin soruları</b>: olaydan sonra bazen sorar ("Daha sert mi istiyorsun?", "Beğendin mi?"). "Evet" → aynı pozisyon devam / Rough, "hayır" → başka pozisyon / Gentle.</li></ul>` },
    { icon: '🗣️', title: 'Komutlar', sub: 'söylediğin olay olur', body: `
      <p>Bazı mesajlar <b>komut</b>tur: cevap gelir ve uygun olay kendiliğinden yazılır. 🚫 izin vermediği seçilmez, ❤️ sevdiği öne çıkar.</p>
      <table class="bk-t"><tr><th>Sen</th><th>Olay</th></tr>
        <tr><td>dön · kalçanı kaldır</td><td>Doggy / Standing doggy</td></tr><tr><td>üstüme gel</td><td>Cowgirl</td></tr>
        <tr><td>ağzına al · diz çök</td><td>Blowjob / Deepthroat</td></tr><tr><td>bacaklarını aç · seni yalayayım</td><td>Cunnilingus</td></tr>
        <tr><td>arkadan</td><td>Standing / Spooning / Cowgirl Anal</td></tr><tr><td>aç memeni · memelerini göster</td><td>Show Tits</td></tr>
        <tr><td>yüzüme otur</td><td>Facesitting</td></tr><tr><td>memelerinle · memenin arasına</td><td>Titfuck</td></tr>
        <tr><td>kalçalarının arasına</td><td>Hotdogging</td></tr><tr><td>emzir beni · sütünü içeyim</td><td>Breastfeeding</td></tr><tr><td>ters dön memelerinle · reverse titfuck</td><td>Reverse Titfuck</td></tr>
        <tr><td>beni öp · sarıl</td><td>Kissing / Hugging</td></tr><tr><td>daha sert · yavaş</td><td>Rough / Gentle</td></tr></table>
      <p>"Soyun", "sütyenini çıkar", "tangını çıkar" gibi komutlarda karakter <b>giydiğine göre</b> soyunur ("Gömleğimin üst düğmelerini açtım…").</p>` },
    { icon: '😩', title: 'Sevişirken konuşma', sub: 'inleme, destek, boşalma', body: `
      <p>Sevişme anında (son 12 mesajda bir pozisyon / Mode / fantezi):</p>
      <ul><li>Senin <b>"ahh", "off", "mmm", "devam et", "durma", "harikasın", "ben de inliyorum"</b> mesajlarına sevişme cevapları gelir: "Ahhh… inlemen beni çıldırtıyor 🥵", "Durmuyorum… ahhh".</li>
        <li>Yaptığını yazdığında da cevap verir: <b>"emiyorum seni", "memelerini emiyorum", "sana sürtüyorum", "seni tüm gücümle beceriyorum", "köklüyorum", "kalçanı sıkıyorum", "memelerini sıkıyorum", "saçını çekiyorum", "boynunu öpüyorum", "parmağımı sokuyorum"</b>.</li>
        <li><b>"Boşalıcam, az kaldı"</b>: korunmasına göre cevap verir: hap / izin varsa "Hadi, içime boşal 😩", kondomda "Bırak kendini", Pull-Out'ta "Çık! Dışarı boşal 😰", korunmasızsa "Çık hemen!".</li>
        <li>Bütün cevaplara bazen başına <b>"Ahhh… / Off… / Mmmh…"</b>, sonuna <b>"… devam et ahhh 😩 / Harikasın 🥵"</b> eklenir.</li>
        <li>%40 ihtimalle ayrı bir <b>destek baloncuğu</b> ("Evet… evet, tam böyle 😩").</li>
        <li>Boşalmadan sonra: "Harikaydın… ahhh 😩", "Hâlâ titriyorum".</li></ul>
      <p>Bütün pozisyon ve boşalma havuzlarında bu tarzda cümleler vardır; ayrıca pozisyona, döl miktarına, korunmaya ve kişiliğe göre ayrı cümleler.</p>
      <p><b>🥛 Süt benzetmesi</b>: karakter senin dölünü sık sık <i>süt</i> diye anar: "Seni sağayım canım", "Sütünü yutacağım, ver ağzıma", "Bembeyaz sütünü götüme sal", "Memelerimin arasında yoğun sütünü istiyorum". Oral, Titfuck, Handjob ve bütün boşalma havuzlarında; fantezide de ("Kedine sıcak sütünü verdin 🐱🥛").</p>` },
    { icon: '🦄', title: 'Fanteziler, roller ve kıyafet', sub: 'tonu değiştiren her şey', body: `
      <p><b>🦄 Fantezi / 🎭 rol</b> olayı olunca karakter uygun <b>kostümü</b> giyer ("Kedi kostümümü giydim…", Sekreter kombini) ve başka bir fantezi gelene kadar pozisyonlar, ön sevişme ve boşalma çoğu zaman o fantezinin ağzından cevaplanır (%60): Doggy Girl + arkadan → "Dört ayak üstünde, efendim". Rolde sana rolüne göre seslenir.</p>
      <p><b>👗 Kıyafet</b>: "ne giyiyorsun?" giydiklerini anlatır; Show Tits / Show Ass, "aç memeni", "soyun" ve sohbetteki ilk sevişmede giydiği parçanın cümlesi gelir (göğüs ve kalça bir sohbette birer kez). Profilde ya da 📊 kartta 👗 ile giydirilir.</p>
      <p><b>🔗 Aksesuar</b>: ⛓️ Tasma, 💎 Anal tıpa ve 📳 Oyuncak / mandal ayrı yuvalardır. Soyunma komutları ve Get Dressed onlara dokunmaz, giyinik / çıplak durumu da onları saymaz. Butt Plug, Collar & Leash, Follow Me, Nipple Clamps ve Remote Toy olayları ilgili parçayı takar. Anal pozisyon tıpayı çıkarır. "Tasmanı tak" ya da "mandalları çıkar" gibi komutlarla da takıp çıkarırsın. Kostüm ya da hazır kombin giyince aksesuarlar da gider.</p>
      <p><b>📍 Mekan</b>: son mekan kartına göre (araba, duş, sinema…) özel cümleler (%40) ve olamayacak pozisyonlar.</p>` },
    { icon: '🛡️', title: 'İzinlere göre tepkiler', sub: 'korunma, giriş, hamilelik', body: `
      <p>Karakterin ✅ izin verdiği / 🚫 vermediği korunmalar konuşmasını baştan sona değiştirir:</p>
      <table class="bk-t"><tr><th>An</th><th>Tepki</th></tr>
        <tr><td>🛡️ Korunma olayı (Condom, Control Pill, Pull-Out, Nothing…)</td><td>izin verdiyse rahat ("Kondom takman çok iyi 😌"), vermediyse itiraz ("Kondom mu? Hissetmek istiyorum ama 😒", 🤝 Güven −3)</td></tr>
        <tr><td>💥 Condom Break · 🎈 Take It Off</td><td>Yırtılınca korunmasızsınız: hap yoksa "Dur! Kondom yırtıldı 😰" (⚡ kısayola Morning-After Pill gelir), hap varsa "Boş ver, hap içiyorum 😏". Kondomlu önden pozisyonda %2,5 (sert Mode'da %5) kendiliğinden olur. Take It Off: ikiniz de isterseniz (✅ izin, hap ya da Nothing) kondom çıkar, yoksa "Hayır, kondom kalıyor 😤" (Güven −2)</td></tr>
        <tr><td>🎈💊 Bitişte korunma</td><td>Kondom takılıyken %5 "Kondom yırtık çıktı! 💥", %3 "Kondom içeride kaldı! 😰" (Güven −5): korunma kalkar, hamilelik açılır. Hap içiyorsa %4 "hapını unutmuş"; hap yoksa ve korunmasızsa %20 "Sabah hapı alalım 💊" (hamilelik o bitişte olmaz)</td></tr>
        <tr><td>😰🍼🧾🦵 Bitişten sonra</td><td>Korunmasız bittiyse ve hamile kalmadıysa %15 "Ya tuttuysa?" (Güven −3, ⚡ Pregnancy Test) · hamileyse ya da Süt 60+ ise %25 süt gelir (Süt +10) · kıyafeti giyiliyse %15 iz kalır (evliyse Şüphe +3; Get Dressed'te lekeli giyer) · Rough / Brutal'da %20 bacakları titrer (Acı +5, Gentle'a geçer)</td></tr>
        <tr><td>🥺 Inside Please · 👶 Try for Baby</td><td>İçine izni o tur için açar (hap / Nothing / hamilelik gerekir). Try for Baby kondomu da çıkarır; o tur içine boşalırsan hamilelik sonucu çıkmadıysa %25 daha şans (Aşk +3, Samimiyet +2)</td></tr>
        <tr><td>😟 Pre-Cum Worry · 🧪 Pregnancy Test</td><td>Kondomsuz önden pozisyonda ön sıvı gelince %35 endişelenir: kondom / hap varsa rahat, Güven 60+ ise "Sana güveniyorum 🥺", değilse "Kondom tak 😟". Test hamileyse pozitif, değilse negatif çıkar</td></tr>
        <tr><td>↩️ Pull-Out bitişleri</td><td>Pull-Out sözü varken Zevk eşiğinde bitiş %60 dışarı olur (karın / sırt / uyluk: "Sözünü tuttun 🥰", Güven +2); bunların %15'i Late Pull-Out: "Çok geç çektin! 😠" (Güven −3, kondom yoksa %15 hamilelik)</td></tr>
        <tr><td>🚪 Turdaki ilk önden giriş</td><td>Pull-Out: "Kondomsuz giriyorsun… dışarı boşal tamam mı canım? 🥺" · izinsiz: "Kondom takmadın! Dur… 😣" (Güven −3) · hap: "Hap içiyorum, rahat ol 😏" · Nothing: "Kondomsuz, tam istediğim gibi 😈" · kondomlu: "Kondomu taktın, iyi çocuk 😏"</td></tr>
        <tr><td>🥴 Zevk 30 / 55 / 75 (içine istemeyen)</td><td>giderek ısrarcı: "Unutma… içime değil 😳" → "Sakın içime boşalma 😰" → "Çıkar! Şimdi çıkar! 😱" (55 ve 75'te her zaman)</td></tr>
        <tr><td>🙏 Israr ("lütfen içine boşalayım", "rahatlamak istiyorum")</td><td>Pull-Out: 1. "Hayır, tut! İçime değil 😣" → 2. "Lütfen… tut biraz, dışarı vereceksin 🥺" → 3. Aşk 70+ ise "Peki… bu seferlik… içimde rahatla 😩" (razı olursa o tur kızmaz) · sabah hapı 2. ısrarda razı · hap / Nothing: "Hadi rahatla, hak ettin bunu 😌"</td></tr>
        <tr><td>💦 İçine boşaldın, Pull-Out sözü vardı</td><td>"Hani çıkaracaktın?! 😡" (Güven −5)</td></tr>
        <tr><td>🤰 Hamile kaldı</td><td>Nothing'e izin verdiyse sevinir; vermediyse panik / kızgınlık: "Hamile mi kaldım?! Sana dışarı boşal demiştim! 😰" (Güven −8, Aşk −3); Romantik "Korkuyorum ama… seninle olursa belki 🥺"</td></tr></table>
      <p>Bir tur boşalmayla biter; sonraki ilk girişte tepki yeniden gelir.</p>` },
    { icon: '🧠', title: 'Canlı karakter', sub: 'hafıza, kıskançlık, kendiliğinden mesaj', body: `
      <p><b>🧠 Hafıza</b>: karakter senin mesajlarından öğrenir ve unutmaz: "adım Tolga", "27 yaşındayım", "İzmir'de yaşıyorum", "mimar olarak çalışıyorum", "kedim var", "en sevdiğim yemek mantı", "kahveyi çok severim", "soğanı sevmem". Yeni bir şey öğrenince bazen "İzmir'de… not ettim 📍" der. Adını öğrendiyse sana o adla seslenir. Kurallarda <code>{hatıra}</code> bunlardan birini anar: "Kahveyi sevdiğini unutmadım 😏". "Beni hatırlıyor musun?" sorusu da böyle cevaplanır.</p>
      <p><b>😤 Kıskançlık</b>: <i>Kıskanç</i> karakter (ya da 😤 Kıskançlık 50+ olan) başka bir karakterin adını ya da "eski sevgilim", "başka bir kız" gibi sözleri duyunca alınır: "Selin mi? O kim oluyor şimdi? 😤". Her seferinde Kıskançlık +6 (saatte −2 söner). Utangaç ve Kibirli kıskançlar kendi tarzında.</p>
      <p><b>💭 Kendiliğinden mesaj</b>: bot modu açıkken bir süre yazmazsan karakter yazar: ❤️ Aşk 70+ iken 1,5 dakikada ("Aşkım neredesin? Özledim bile 🥺💗"), 40+ iken 3, yoksa 5 dakikada ("Neredesin? 🥺"). Sohbet saati 23–06 arasıysa "Uyudun mu? 🌙". Bir sessizlikte bir kez; grup sohbetinde yok.</p>
      <p><b>🌙 Saat</b>: sabah "günaydın", gece "uyuyamadın mı?", akşam selamı; sevişirken 01–05 arası "uykum geldi ama durma".</p>
      <p><b>🎭 Kişilik ekleri</b>: Kıskanç ("…sadece benimsin 😠"), Sakin ("*sakince*"), Mantıklı ("Mantıklı düşünürsek…"), Ciddi ("Ciddiyim."), Alçakgönüllü ("…abartma ama 😅"), Olgun, Dürüst. ⌨️ <b>Uzun yazar</b> cevabına bir cümle daha ekler.</p>` },
    { icon: '🏷️', title: 'Yer tutucular', sub: 'cevabın içinde değişen kelimeler', body: `
      <table class="bk-t"><tr><th>Yazım</th><th>Yerine gelen</th></tr>
        <tr><td><code>{sen}</code></td><td>sana hitabı (adın / canım / aşkım)</td></tr><tr><td><code>{ben}</code> · <code>{ad}</code></td><td>karakterin adı · senin adın (öğrendiyse onu)</td></tr>
        <tr><td><code>{hatıra}</code></td><td>🧠 senin hakkında hatırladığı bir şey</td></tr><tr><td><code>{diger}</code></td><td>😤 kıskançlık kuralında anılan ad</td></tr>
        <tr><td><code>{ö:Boob Size}</code></td><td>özelliğin değeri (95)</td></tr><tr><td><code>{bd:Boy}</code> · <code>{bd:Saç}</code> · <code>{bd:Saç boyu}</code> · <code>{bd:Ten}</code> · <code>{bd:Vücut}</code> · <code>{bd:Göz}</code></td><td>📏 profil kartındaki değer, küçük harfle (163 cm, sarı, uzun…)</td></tr><tr><td><code>{sever}</code> · <code>{sevmez}</code></td><td>❤️ / 💔 listesinden 1-2 olay</td></tr>
        <tr><td><code>{izin}</code> · <code>{izinyok}</code></td><td>✅ / 🚫 olayları</td></tr><tr><td><code>{olay}</code></td><td>cevap verilen olayın adı</td></tr>
        <tr><td><code>{pozisyon}</code> · <code>{fantezi}</code> · <code>{mod}</code></td><td>sevdiği pozisyon / fantezi / mod</td></tr>
        <tr><td><code>{cevap:…}</code></td><td>hazır cevap: yaş, şehir, hamile, boşal, sevgi, güven, kıskanç, bebek, süt, sütiç, azgın, sertyavaş, ilk, geçmiş, seks, hassas, anal, oral, kondom, hap, burç, meslek, kıyafet, sütyen, altiç, boy, sevboy, memearası, memeem, memeyala, memedokun, memeısır, memeuç, kalçayala, kalçadokun, orgazmsay, boşalmasay…</td></tr></table>
      <p>Bir cevaba <code>||</code> yazınca ayrı baloncuk olur: <code>Ahh…||Durma 😩</code>.</p>` },
    { icon: '✍️', title: 'Kural yazma rehberi', sub: 'adım adım yeni kural', body: `
      <ol><li>🧪 <b>Bot deneyi</b>nde mesajı yaz; hangi kuralların tuttuğunu ve puanlarını gör. 📭 Eksik cevaplar listesi nereden başlayacağını söyler.</li>
        <li>🤖 <b>Bot editörü</b>nde yeni kural aç; kelimeleri sırayla yaz. Kök için <code>-</code>, tam kelime için <code>=</code>, alternatif için <code>|</code>.</li>
        <li>Cevaplara <b>20'ye yakın cümle</b> yaz (uygulamayla gelen her havuzda en az 20 var); tekrar olmasın diye son seçilenler bir süre gelmez.</li>
        <li>Belirli karakterlere özel olsun istiyorsan <b>özellik şartı</b> ekle (+10 puan, genel kuralı geçer).</li>
        <li>Deneyde tekrar dene: senin kuralın 🏆 olmalı. Başka kural geçiyorsa bir kelime daha ekle (+100) ya da kelimeyi daralt (<code>=tam</code>).</li>
        <li>Kurala 🎲 sonuç bağlamak istersen Sebep-Sonuç → 🤖 (ör. iltifat → Aşk +2).</li></ol>
      <p><b>İpuçları</b>: kısa kelimeleri (<code>em-</code>, <code>ah-</code>) dikkatli kullan, başka kelimelerin içinde de geçebilir. Olay kurallarında <code>=evt</code> ile başla; durum kurallarında <code>=durum</code>.</p>` },
    { icon: '🧪', title: 'Bot deneyi ve eksik cevaplar', sub: 'sohbete dokunmadan dene', body: `
      <p>🧭 CarmenGuide → 🧪 <b>Bot deneyi</b>: kendi <b>deney karakterini</b> kurarsın (kayıtlı birinden kopyala, 🎲 rastgele ya da boş): 🧬 özellikler, ❤️/💔, ✅/🚫, 👗 giyim, 📊 değerler.</p>
      <ul><li><b>💬 Mesaj</b>: yaz, uyan bütün kurallar puanıyla, gruplarına ayrılmış (❤️/💔, 🎭 kişilik, normal, 🔓 gevşek) ve 🏆 kazananla görünür; cevaplar karakter için doldurulmuş hâlde.</li>
        <li><b>📜 Olay</b>: seç; boşalmada hangi pozisyondayken, olaylarda hangi fanteziyken. 👗 kıyafet baloncuğunun bütün ihtimalleri de listelenir.</li>
        <li><b>📊 Durum</b>: bir durumun bütün cevapları.</li>
        <li><b>📭 Eksik cevaplar</b>: sohbette karakterin anlamadığı mesajlar, en çok tekrarlanan başta; dokununca deneyde açılır.</li></ul>
      <p>Kitaplardaki örnek sohbetlerde <b>▶ dene</b> o mesajı deneyde açar.</p>` },
    ...BOT_MOVE.map(chapterOf).filter(Boolean)
  ];
  // 💞 Seans Kitabı: seans türleri (SEANS_TYPES) ve tasarımcı
  BOOKS[2].chapters = [
    { icon: '💞', title: 'Seans nedir?', sub: 'aşamalar ve değerler', body: `
      <p>Bir <b>seans</b>, sohbette arka arkaya yazdığın olayların bütünüdür: ısınma, onu ısıtma, dokunuş, pozisyonlar, bitiş ve sonrası. İyi bir seansta değerler dengeli yükselir:</p>
      <table class="bk-t"><tr><th>Değer</th><th>Ne yükseltir</th><th>Ne olur</th></tr>
        <tr><td>🥴 Zevk (sen)</td><td>pozisyonlar +8, Foreplay +1–3</td><td>80'de pozisyona uyan boşalma</td></tr>
        <tr><td>💦 Cum (sen)</td><td>saat başı +10</td><td>döl miktarı (Watery … High Sperm)</td></tr>
        <tr><td>💗 Uyarılma (o)</td><td>Eat (+15 … +40)</td><td>80'de onun orgazmı</td></tr>
        <tr><td>🔥 Şehvet (o)</td><td>Eat +10</td><td>orgazmın şiddeti (Woter)</td></tr>
        <tr><td>❤️ Aşk · 🫂 Samimiyet</td><td>Foreplay, iltifat, orgazm</td><td>hitap ve cevapların sıcaklığı</td></tr>
        <tr><td>😣 Acı (o)</td><td>dar + büyük, anal, Rough</td><td>"dur, acıtıyor"; Gentle azaltır</td></tr></table>
      <p>Boşalma ve orgazm olaylarını yazmana gerek yok: değer sınırı geçince <b>kendiliğinden</b> gelirler. Senin işin sırayı kurmak.</p>` },
    ...SEANS_MOVE.map(chapterOf).filter(Boolean),
    { icon: '🗂️', title: 'Seans türleri', sub: 'romantikten serte, oraldan role', body: `
      <p>Her türün bir havası, bir sırası ve bir nedeni var. <b>🧪 Tasarımcıda aç</b> ile sırayı tasarımcıya alıp kendine göre değiştirebilirsin.</p>
      ${SEANS_TYPES.map(snTypeBox).join('')}
      <p>Bunlar temel türler. Mekâna, role, oyuna ve özel gecelere göre ${SEANS_MORE.length} örnek seans daha var: Evde seanslar, Dışarıda seanslar, Rollü seanslar, Oyun ve kontrol seansları, Özel seanslar.</p>` },
    { icon: '👣', title: 'Adım adım bir seans', sub: 'her olayda değerler nasıl değişir', get body() { return `
      <p>Bir seansı okumanın en iyi yolu her adımda değerleri izlemektir. Aşağıdaki tablo 🔥 Tutkulu seansı, tasarımcının kullandığı tahminle adım adım gösterir: her Foreplay 🥴 Zevk'e +2, her pozisyon +8 ekler; her Eat olayı onun 💗 Uyarılma'sını +15 … +40 yükseltir. İkisi de 80'i geçince boşalma ve orgazm <b>kendiliğinden</b> gelir.</p>
      ${snWalk('tutkulu')}
      <p><b>Okurken dikkat et:</b></p>
      <ul><li><b>Isınma</b> (Kissing, sarılma) Zevk'i az yükseltir ama ❤️ Aşk ve 🫂 Samimiyet'i artırır; ısınmasız başlanan seansta karakter soğuk konuşur.</li>
        <li><b>Onun orgazmı önce</b>: Eat olayları pozisyonlardan önce gelirse onun orgazmı seansın ortasında olur, 🔥 Şehvet birikir ve sonraki pozisyonlarda daha istekli konuşur.</li>
        <li><b>Korunma</b>: ilk önden pozisyondan önce Condom (ya da hap / Nothing izni) gerekir; yoksa tasarımcı uyarır.</li>
        <li><b>Mode</b> Zevk artışını çarpar: Gentle ×0.8 … Rough ×1.3, Brutal ×1.5. Sohbette ⏱️ Dayanıklılık da çarpana eklenir; tablo Average dayanıklılıkla hesaplanır.</li>
        <li><b>Boşalmadan sonra</b> kalan adımlar ikinci tura sayılır: 💦 Cum düşük olur. Sona bir sarılma koymak seansı sıcak kapatır.</li></ul>
      <p>Aynı tabloyu kendi sırana göre görmek için 🛠️ tasarımcıya bir tür yükle; altta puan ve öneriler çıkar.</p>
      <h4>🌙 İki turlu bir gece</h4>
      <p>Uzun seanslarda Zevk iki kez 80'i geçmez; tasarımcı tahmini ilk boşalmayı gösterir. Sohbette ise boşalmadan sonra Zevk sıfırlanır ve ikinci tur yeniden birikir:</p>
      ${snWalk('ikitur')}`; } },
    ...[['🏠', 'Evde seanslar', 'duş, küvet, sauna, mutfak, merdiven, çamaşırhane, balkon, kamera, striptiz, şarap, tempo', 'ev', 'Ev içinde, her odanın kendi olaylarıyla kurulmuş seanslar. Mekân olayları (duş, küvet, mutfak tezgâhı) karakterin cevabını değiştirir; mekâna uyan bitiş olayları kartın altında 💦 ile yazar. Bitişi elle seçmek istersen sohbette 📜 Olay → Cumming kategorisinden o olayı yaz.'],
      ['🗺️', 'Dışarıda seanslar', 'araba, asansör, kamp, havuz, plaj, park, çatı, kütüphane, lunapark, perili ev, yağmur, otel', 'disari', 'Ev dışındaki her mekân için akıcı bir sıra. Açık mekânlarda 👀 yakalanma riski vardır: karakter etrafı kollar, bazen bir kesinti gelir. Mekânların bütün olayları 🌃 Gece Hayatı Kitabı, 🏖️ Yaz Kitabı ve 🌳 Dışarıda Kitabı\'nda tek tek anlatılır.'],
      ['🎭', 'Rollü seanslar', 'patroniçe, sözlü sınav, günah çıkarma, personal trainer, barmen, sinema', 'rol', 'Bir rolle başlayan seanslar: ilk olay rolü ve kostümü açar, sonraki bütün pozisyonlar o rolün ağzından cevaplanır. Rollerin ayrıntıları 🏢 Ofis Kitabı, 🎓 School Kitabı, ⛪ Church Kitabı ve 🌃 Gece Hayatı Kitabı\'nda.'],
      ['🔗', 'Oyun ve kontrol seansları', 'duyusal oyun, bağlama, femdom, edging', 'oyun', 'Duyular, kurallar ve kontrol. Bu seanslarda sıra çok önemli: önce güvenli kelime ve hafif dokunuşlar, sert olanlar ortada, sonda mutlaka sarılma (aftercare). Rıza, güvenli kelime ve aksesuarlar 🔗 BDSM Kitabı\'nda.'],
      ['💫', 'Özel seanslar', 'üçlü, hotwife, süt, terapi, meyve kızı, iki tur', 'ozel', 'Belli bir karakter türü ya da sohbet gerektiren seanslar: üçlü için grup sohbeti, hotwife için 🐂 Hotwife karakter, süt için 🍼 Süt değeri olan karakter. Kartta neyin gerektiği yazar.']]
      .map(([icon, title, sub, g, intro]) => ({ icon, title, sub, body: `<p>${intro}</p><p>${SEANS_MORE.filter(t => t.g === g).length} seans. <b>🧪 Tasarımcıda aç</b> sırayı tasarımcıya alır; orada kendi karakterine göre puanını ve önerilerini görürsün.</p>${SEANS_MORE.filter(t => t.g === g).map(snTypeBox).join('')}` })),
    { icon: '🔀', title: 'Akıcı geçişler', sub: 'hangi pozisyondan hangisine', body: `
      <p>Bedenler bir pozisyondan ötekine kopmadan geçebiliyorsa seans akar. Önerilen geçişler:</p>
      <table class="bk-t"><tr><th>Şundan sonra</th><th>Akıcı</th><th>Neden</th></tr>
        ${Object.entries(SEANS_FLOW).map(([a, f]) => `<tr><td>${esc(a)}</td><td>${f.next.map(esc).join(', ')}</td><td>${esc(f.why)}</td></tr>`).join('')}</table>
      <p>Önden → arkadan → önden yerine <b>önce önden, sonra arkadan</b> daha iyidir. Anal'den önce ısınma ve Gentle, dar karakterde Acı'yı düşük tutar.</p>` },
    { icon: '🛏️', title: 'Pozisyonlar', sub: 'her kategori ne yapar, nerede biter', body: `
      <p>Pozisyonlar 🗂️ <code>event</code> etiketli kategorilerdedir. Her pozisyon <b>🥴 Zevk +8</b> verir (Foreplay hariç), 🫂 Samimiyet ve 🤝 Güven'i +1 artırır. Etiketi, Zevk 80'i geçince <b>hangi boşalmanın</b> geleceğini belirler; yeni pozisyon eklediğinde ona bir bitiş etiketi vermen yeter.</p>
      <h4>🔥 Forward · önden (vajinal)</h4>
      <table class="bk-t"><tr><th>Pozisyon</th><th>Nasıl</th><th>Not</th></tr>
        <tr><td>Missionary</td><td>o altta, sen üstte, yüz yüze</td><td>en romantik; Romantik karakter sever</td></tr>
        <tr><td>Cowgirl</td><td>o üstte, ritmi o tutar</td><td>Özgüvenli / Flörtöz kontrolü sever</td></tr>
        <tr><td>Doggy</td><td>dört ayak, sen arkasında</td><td>büyük kalçada ayrı cümleler; Doggy Girl ile "efendim"</td></tr>
        <tr><td>Spooning</td><td>yan yatmış, arkadan sarılarak</td><td>yavaş ve sıcak; hamileyken rahat</td></tr>
        <tr><td>Standing</td><td>ayakta, duvara yaslı</td><td>duş, kabin, balkonda olur</td></tr>
        <tr><td>Lap Sex</td><td>kucağında, oturarak</td><td>Lap Kissing'den doğal geçiş</td></tr>
        <tr><td>Full Nelson · Ondesk</td><td>bacakları yukarıda kilitli · masanın üstünde</td><td>derin; ofis rolünde Ondesk</td></tr></table>
      <p><b>Bitiş:</b> Vaginal Creampie. Dar amda ve 18 cm+'da 😣 Acı artar (+4…+13), Virgo'da +6.</p>
      <h4>🍑 Backward · arkadan (anal)</h4>
      <table class="bk-t"><tr><th>Pozisyon</th><th>Not</th></tr>
        <tr><td>Standing doggy</td><td>ayakta eğilmiş; Doggy'den geçiş</td></tr>
        <tr><td>Spooning Anal</td><td>en nazik anal başlangıç</td></tr>
        <tr><td>Cowgirl Anal</td><td>derinliği o ayarlar</td></tr>
        <tr><td>Standing Anal</td><td>ayakta, duvara</td></tr>
        <tr><td>Rough Anal</td><td>en sert; Acı +5 fazladan</td></tr></table>
      <p><b>Bitiş:</b> Anal Creampie. Her anal Acı +4, dar arkada +5 (+4 büyükte). Önce Foreplay / Eat ve Gentle.</p>
      <h4>🍌 Outercourse · içeri girmeden</h4>
      <table class="bk-t"><tr><th>Pozisyon</th><th>Etiket</th><th>Bitiş</th></tr>
        <tr><td>Blowjob · Deepthroat · Oral Sex · 69</td><td>oral</td><td>Oral Creampie, Mouth / Face Cumming</td></tr>
        <tr><td>Titfuck</td><td>göğüs</td><td>Tit Cumshot</td></tr>
        <tr><td>Reverse Titfuck</td><td>göğüs</td><td>Tit Cumshot · 69 gibi ters, penis göğüslerinin arasında, kalçası yüzünde</td></tr>
        <tr><td>Buttjob</td><td>kalça</td><td>Ass Cumshot · kalçasının üstünde sürtme</td></tr>
        <tr><td>Hotdogging</td><td>kalça</td><td>Ass Cumshot · kalçasının iki yanağı arasında kayma</td></tr>
        <tr><td>Footjob · Legjob</td><td>bacak</td><td>Leg Cumshot, Legs Creampie</td></tr>
        <tr><td>Condom Buttjob · Hotdogging · Titfuck · Handjob · Legjob</td><td>kondom</td><td>Condom Cumshot · kondom takılı sürtünme, döl haznede kalır</td></tr>
        <tr><td>Handjob · Masturbation</td><td>el</td><td>Face Cumming</td></tr></table>
      <p>Acı vermez, hamilelik riski yoktur. Boyuta göre (iri / küçük göğüs, dolgun / küçük kalça) ayrı cümleler gelir.</p>
      <h4>💋 Foreplay · 👅 Eat · 💥 Mode</h4>
      <ul><li><b>Foreplay</b> (Kissing, Lap Kissing, Hugging, Show Tits / Ass): Zevk sadece +1–3; ❤️ Aşk +5, 🫂 Samimiyet +4, Acı −6. Isınma ve mola içindir, kimse boşalmaz.</li>
        <li><b>Eat</b> (Cunnilingus +25, Breastfeeding +30, Facesitting +20, On Mouth +15, Squirt +40 💗 Uyarılma; hepsi 🔥 Şehvet +10, Acı −4): onu orgazma götüren yol. 🍼 Breastfeeding'de göğüslerini emersin; hamileyse sütünü içersin.</li>
        <li><b>Mode</b> pozisyonun şiddetini söyler: Gentle (Acı −14), Passionate (−4), Assertive (+6), Rough / Brutal (+10); inletmeli, bağırtmalı, ağlatmalı (+6) karakterin sesini değiştirir. Sohbette son Mode, sonraki pozisyon cevaplarının tonudur.</li></ul>` },
    { icon: '💦', title: 'Boşalma olayları', sub: 'Cumming: nerede, ne kadar, ne olur', body: `
      <p>Boşalmayı yazmana gerek yok: <b>🥴 Zevk 80</b>'i geçince 💦 Cumming kategorisinden <b>şu anki pozisyonla aynı etiketli</b> olay kendiliğinden gelir (birden çok uyan varsa rastgele), Zevk −100.</p>
      <table class="bk-t"><tr><th>Olay</th><th>Hangi pozisyondan</th><th>Ne olur</th></tr>
        <tr><td>Vaginal Creampie</td><td>Forward</td><td>Cum −30; 🚫 Condom yoksa %50 🤰 hamile (🌱 doğurganlık ve döngü gününe göre); Pull-Out sözü varsa karakter kızar</td></tr>
        <tr><td>Anal Creampie</td><td>Backward</td><td>hamilelik yok; "götüme sal" cümleleri</td></tr>
        <tr><td>Oral Creampie · Mouth Cumming</td><td>oral</td><td>yutar ya da ağzında tutar; 💗 sevdiyse "sütünü yuttum"</td></tr>
        <tr><td>Face Cumming</td><td>oral, el</td><td>yüzüne</td></tr>
        <tr><td>Tit Cumshot</td><td>Titfuck, Reverse Titfuck</td><td>göğüslerine; iri göğüste ayrı cümle</td></tr>
        <tr><td>Ass Cumshot</td><td>Buttjob, Hotdogging</td><td>kalçasına / kalçalarının arasına</td></tr>
        <tr><td>Leg Cumshot · Legs Creampie</td><td>Footjob, Legjob</td><td>bacaklarına / uylukların arasına</td></tr>
        <tr><td>Condom Cumshot</td><td>Condom Buttjob, Hotdogging, Titfuck, Handjob, Legjob</td><td>kondomun içine</td></tr></table>
      <p>Her boşalma: 🔁 Cumming sayısı +1, "Cumming" ortak sonucu 💦 Cum −10…−50. Ardından iki bilgi olayı gelir, boşalmadan <b>önceki</b> değerlere bakar:</p>
      <ul><li><b>Miktar</b> (💦 Cum): Watery · Low-volume · Normal · Thick White · High Sperm.</li>
        <li><b>Yoğunluk</b> (🔁 sayı): Hyper-concentrated (ilk) → Polyzoospermia → Normozoospermia → Oligospermia → Azoospermia (5+).</li></ul>
      <p><b>✋ Tutmak</b>: Zevk yükselirken bu üçünden biri boşalmayı erteler; Cum düşmez, aksine birikir:</p>
      <table class="bk-t"><tr><th>Olay</th><th>Tutarsın</th><th>Tutamazsın</th></tr>
        <tr><td>Holding</td><td>%55 Zevk −20, Cum +10 · %25 Zevk −30, Cum +15, sayı −1</td><td>%20 Zevk +100 → boşalma</td></tr>
        <tr><td>Hard Holding</td><td>%50 Zevk −35, Cum +20, sayı −1 · %35 Zevk −30, Cum +25, sayı −1</td><td>%15</td></tr>
        <tr><td>Cock Ring</td><td>%60 Zevk −25, Cum +15 · %30 Zevk −20, Cum +20, sayı −1</td><td>%10</td></tr></table>
      <p>"Sayı −1" dölü yoğunlaştırır: tutup biriktirdiğin boşalma hem daha bol (Thick White, High Sperm) hem daha yoğun gelir. Karakter tutarken kişiliğine ve korunmasına göre konuşur ("Tut, sonra hepsini içime 😈" / "Tut ve gelince çık 😰").</p>
      <p><b>Bot:</b> karakter boşalmaya pozisyona, miktara, korunmaya, kişiliğe ve fanteziye göre cevap verir; dölün çoğu zaman <i>süt</i>tür ("Bembeyaz sütünü içime saldın 🥛"). Sonra bazen yeni bir pozisyon ister ("İstersen bu kez arkama gir 😈").</p>
      <p>💡 Bitişi seçmek istiyorsan Zevk 60–70'teyken pozisyonu değiştir: 80'i hangi pozisyonda geçersen orada biter.</p>` },
    { icon: '💗', title: 'Orgazm olayları', sub: 'onun orgazmı, ıslaklık ve süt', body: `
      <p>Onun orgazmı da kendiliğinden gelir: <b>💗 Uyarılma 80</b>'i geçince 🍒 Lactation kategorisinden <b>Orgazm</b> olur, Uyarılma sıfırlanır. Uyarılma'yı en hızlı Eat olayları yükseltir (Squirt +40, Breastfeeding +30, Cunnilingus +25, Facesitting +20, On Mouth +15). Üç Breastfeeding onu tek başına orgazma götürür; hamileyse emdikçe sütü de gelir ("Em beni, sütüm sana aksın 🍼").</p>
      <p><b>Orgazm</b>: ❤️ Aşk +5, 🤝 Güven +2, 🍼 Süt −30. Ardından şiddeti gelir:</p>
      <table class="bk-t"><tr><th>🔥 Şehvet</th><th>Islaklık</th><th>Karakter</th></tr>
        <tr><td>0–19</td><td>Drops Woter</td><td>"Birkaç damla ama içim titredi 🫠"</td></tr>
        <tr><td>20–44</td><td>Low-volume Woter</td><td>"Bacaklarımın arası ıslandı 😩"</td></tr>
        <tr><td>45–69</td><td>Normal Woter</td><td>"Sırılsıklamım, senin yüzünden 💦"</td></tr>
        <tr><td>70–89</td><td>High-volume Woter</td><td>"Çarşaflar sırılsıklam 😵‍💫"</td></tr>
        <tr><td>90–100</td><td>Squirt Woter</td><td>"Fışkırdım! 😳💦"</td></tr></table>
      <p><b>🍼 Süt</b>: karakter 🔘 hamileyse ayrıca 🍼 Süt değerine göre Drops … Squirt Milk gelir (10'un altında süt yok): "Göğüslerimden süt fışkırdı 🍼". Süt her saat başı +5 dolar.</p>
      <ul><li><b>Şehvet</b> her Eat'te +10 birikir, saat başı −5 söner: aynı seansta ikinci orgazm birinciden güçlü olur.</li>
        <li><b>Birlikte gelmek</b>: onun Uyarılma'sı ve senin Zevk'in aynı anda 80'e yaklaşırsa ikisi aynı zincirde gelebilir; karakter o zincirdeki boşalmaya ya da orgazma cevap verir. Uyarılma 60+ iken "Durma! Sakın durma! 😩" baloncuğu çıkar.</li>
        <li><b>Yorgunluk</b>: bir sohbette 3+ orgazmdan sonra "Beni tükettin 😩" der.</li>
        <li><b>Kişilik</b>: Utangaç "S-sesli miydim? 🙈", Asi "Bağırdım, kim duyarsa duysun 😤", Duygusal "Gözyaşlarım aktı 😢"; Mode ağlatmalıysa gözyaşları, bağırtmalıysa çığlık.</li></ul>
      <p>💡 İdeal sıra: önce onu bir Eat ile 55–60'a getir, sonra pozisyona geç; böylece onun orgazmı pozisyonun ortasında, seninki sonunda gelir.</p>` },
    { icon: '🛠️', title: 'Kendi seansını tasarla', sub: 'sırala, Lia değerlendirsin', interactive: 'designer', body: `
      <p>Olayları sırayla ekle; Lia her değişiklikte seansını değerlendirir: Zevk ve Uyarılma ne zaman sınırı geçer, boşalma hangi pozisyonda gelir, korunma, ısınma, geçişler, karakterin sevdikleri… Beğendiğin seansı 💾 kaydet ya da 📌 sohbetteki ⚡ kısayollara koy.</p>
      <div class="sn-designer"></div>` },
    { icon: '📈', title: 'Değerleri okumak', sub: 'sohbette ne zaman ne yapmalı', body: `
      <ul><li><b>Zevk 60+</b>: boşalma yaklaşıyor. Uzatmak istersen <b>Holding</b> (Zevk −20…−30, Cum +10–15), <b>Hard Holding</b> (Zevk −30…−35, Cum +20–25, döl yoğunlaşır) ya da <b>Cock Ring</b>; Cum düşmez, biriktirirsin. Ama %10–20 tutamazsın ve pozisyona uyan boşalma gelir. Bitirmek istersen sevdiği bir pozisyon.</li>
        <li><b>Uyarılma 55+</b>: bir Eat daha onu getirir.</li>
        <li><b>Acı 30+</b>: Gentle ya da Foreplay araya; 60+ ise mutlaka.</li>
        <li><b>Cum 20-</b>: bu tur az olur; saat ilerlesin (her saat +10).</li>
        <li><b>🔥 Riskli gün</b> (📊 kart): önden pozisyondan önce Condom; hap içiyorsa gerek yok.</li>
        <li><b>❤️ Aşk düşük</b>: Foreplay ve iltifat; karakter daha sıcak konuşur, kaçamak cevapları biter (Güven).</li>
        <li><b>📱 Kesinti</b> geldiyse: bir sonraki pozisyonda karakter ona göre konuşur; Cheating'de daha sık.</li></ul>
      <p>Lia'nın sohbetteki önerileri (💁‍♀️) bu kurallara göre çalışır; ⋯ Diğer → 💡 ile aç / kapa.</p>` },
    { icon: '🏨', title: 'Seansı siteyle hazırla', sub: 'mekan, oyuncak, kostüm', body: `
      <p>Seansa başlamadan önce 🌐 İnternet'teki siteler sahneyi kurar:</p>
      <ul><li><b>🏨 CarmenStay</b>: jakuzili süit, kral dairesi, VIP loca… Rezervasyon sohbeti 📍 mekan kartı ve seçtiğin 🕰️ saatle açar. Saat 22:00 seçersen gece cevapları gelir.</li>
        <li><b>🛍️ CarmenShop</b>: vibratör, kelepçe, masaj yağı gibi oyuncaklar kargo gelince ⚡ kısayola olay olarak eklenir; seans sırasına tek dokunuşla koyarsın. Kayganlaştırıcı Acı'yı azaltır, masaj yağı Samimiyet'i artırır.</li>
        <li><b>🫦 CarmenFans</b> / <b>🎥 CarmenLive</b>: kostüm seti ya da bahşişle kostüm giydirirsen karakter fantezi tonunda konuşur; Fantezi gecesi seansıyla birlikte dene.</li>
        <li><b>💼 CarmenJobs</b>: mülakat Patron – Sekreter, Doktor, Hoca gibi rol olaylarıyla başlar; Rol yapma seansının hazır girişi.</li>
        <li><b>🩺 CarmenKlinik</b>: şikayetini seç, doktor 🥼 önlüğünü giyer; görüşme sohbete taşınır, saat 10:00'da muayene odasında başlar, tedaviler ⚡ kısayollara eklenir ve 🎭 Role-play açılır.</li>
        <li><b>🎃 Halloween</b> / <b>🦇 Gothic.com</b>: Halloween rolleri, 4 mekan (perili ev, mısır labirenti, kostüm partisi, mezarlık önünde araba) ve mum ışıklı tema.</li></ul>` },
    { icon: '🎭', title: 'Role-play seansları', sub: 'rolü sabitle, cevaplar rolün ağzından', body: `
      <p>Bir rol olayı (🦄 Fantesy: Patron – Sekreter, Klinik Doktoru – Hasta, Vampir Kontes – Misafir…) seansın başına konunca karakter kostümünü giyer ve başka bir fantezi gelene kadar rolde kalır. <b>⋯ Diğer → 🎭 Role-play</b> ile rolü sohbete <b>sabitlersen</b> daha da güçlü olur:</p>
      <table class="bk-t"><tr><th></th><th>Rol olayı</th><th>🎭 Role-play açık</th></tr>
        <tr><td>Rol ne kadar sürer</td><td>başka fantezi gelene kadar</td><td>sen kapatana kadar</td></tr>
        <tr><td>Pozisyon / boşalma</td><td>önce rolün cevapları</td><td>önce rolün cevapları</td></tr>
        <tr><td>Düz mesajın ("çok azdım")</td><td>rol kuralı ancak daha yüksek puanlıysa</td><td>rol kuralı tutarsa her zaman; kelime sırası farklı da olabilir</td></tr>
        <tr><td>🎭 Kişilik cevapları</td><td>arada araya girer</td><td>girmez</td></tr></table>
      <ul><li><b>🩺 Klinik</b>: CarmenKlinik görüşmesi Role-play'i kendiliğinden açar. Önce tedaviler (masaj, sıcak kompres, sarılma terapisi), sonra muayene masası; Gentle ve yavaş pozisyonlar rolün havasına uyar.</li>
        <li><b>🎃 Halloween</b>: sohbet Halloween temasındaysa Role-play listesinde Halloween rolleri başta gelir. Rolün kendi pozisyonlarını (ör. vampirde 🩸 kan pozisyonları) seçersen boşalmada Halloween bitişleri gelir.</li>
        <li><b>Mekan</b>: role uyan 📍 mekan kartı (ofis, muayene odası, perili ev) cevaplara bir katman daha ekler.</li>
        <li>Rolün 2 özel sorusu ve 🥚 easter egg'leri 🦄 Fantezi Kitabı'nda; Role-play açıkken düz mesajlarda daha kolay tutarlar.</li></ul>
      <p>💡 Rol değiştirmek için 🎭 Role-play'den yeni rolü seç; sohbete "🎭 rol" mesajı düşer ve karakter yeni kostüme geçer.</p>` },
    { icon: '🎧', title: 'Atmosfer', sub: 'tema, müzik, ses, saat', body: `
      <p>Değerler aynı kalsa da seansın havası bunlarla değişir:</p>
      <ul><li><b>🎨 Tema</b>: 🌗 Otomatik açık temada pastel, koyu temada Amor; romantik seansa 💖 Kalp teması, Halloween seansına 🎃 Halloween.</li>
        <li><b>🎼 Moda göre müzik</b>: Mode olayı olunca parça kendiliğinden değişir (Gentle rüya gibi, Rough / Brutal tutku, inletmeli gece, ağlatmalı yağmur).</li>
        <li><b>💥 Ses efektleri</b>: pozisyonda ten tene çarpma, boşalmada fışkırma sesi; şaplak olaylarında (Slap Ass / Slap Boob) şaplak sesi.</li>
        <li><b>🕰️ Sohbet saati</b>: gece 23–06 arası cevaplar fısıltılı; 01–05 arası sevişirken ayrı gece cümleleri, sabah 05–10 "günaydın". Saat ilerledikçe Cum dolar, Şehvet söner.</li>
        <li><b>📍 Mekan kartları</b>: pozisyonlarda arada mekana özel cevap gelir; arabada ayakta ve küvetli pozisyonlar olmaz.</li></ul>` },
    { icon: '🗣️', title: 'Senin ağzından', sub: 'olay mesajların, sarılma, boyut', body: `
      <p>Sohbet ⋮ → <b>🗣️ Olay mesajlarım</b> açıkken bir olay tetiklenince senin ağzından da otomatik bir mesaj gider (her olayda en az 10 seçenek). Bu mesajlar seansı tek yönlü olmaktan çıkarır:</p>
      <ul><li><b>🤗 Sarılma mesajları</b>: Doggy, Missionary, Spooning, kucakta, ayakta, Cowgirl ve Hotdogging'de ona tamamen sarıldığın mesajlar; göğüs ve kalça boyutuna göre değişir. Boşalırken de sarılma ve rahatlama mesajları gelir.</li>
        <li><b>🍆 Dick Size</b> (Ben → 👤 Profil): pozisyonda, oralde ve boşalmada karakter boyutuna göre tepki verir (%50). Büyükte dar karakterin 😣 Acı'sı daha hızlı artar; önce Gentle ve ısınma.</li>
        <li><b>⏱️ Dayanıklılık</b> (Ben → 👤 Profil): düşükse 🥴 Zevk'in daha hızlı dolar ve çabuk boşalırsın; karakter pozisyonda ve boşalmada buna göre konuşur (%40). Ayrıntı: 📖 Carmen Kitabı → Dayanıklılık, mod ve komutlar.</li>
        <li><b>🛡️ Kondom</b>: mesajların da kondoma göre değişir; Pull-Out sözü verdiysen boşalma mesajı ona uyar.</li></ul>
      <p>💡 Seansı daha konuşkan yapmak için olay aralarına kısa bir mesaj yaz ("yavaş yavaş…", "sana bayılıyorum"): bot ona da cevap verir, iltifat ❤️ Aşk'ı artırır.</p>` },
    { icon: '⚠️', title: 'Sık yapılan hatalar', sub: 'seansı bozan küçük şeyler', body: `
      <table class="bk-t"><tr><th>Hata</th><th>Ne olur</th><th>Yerine</th></tr>
        <tr><td>Isınmadan pozisyona geçmek</td><td>😣 Acı hızlı artar, cevaplar isteksiz</td><td>Kissing + bir Eat ile başla</td></tr>
        <tr><td>Anal'den sonra önden</td><td>akış kopar</td><td>önce önden, sonra arkadan</td></tr>
        <tr><td>Riskli günde kondomsuz önden</td><td>🤰 hamilelik ihtimali yüksek</td><td>📊 karttaki 🔥 riskli güne bak, Condom koy</td></tr>
        <tr><td>Hep aynı pozisyon</td><td>aynı cevap havuzu, boşalma hep aynı yerde</td><td>🔀 Akıcı geçişler tablosundan devam et</td></tr>
        <tr><td>Sevmediği olayı başa koymak</td><td>💔 isteksiz cevaplar, Aşk düşer</td><td>profilindeki ❤️ sevdikleriyle başla</td></tr>
        <tr><td>Acı 60+ iken Rough</td><td>"dur, acıtıyor", seans kesilir</td><td>Gentle ya da Foreplay araya</td></tr>
        <tr><td>Rol olayından sonra başka fantezi</td><td>rol biter, cevaplar yeni fanteziye geçer</td><td>🎭 Role-play ile rolü sabitle</td></tr>
        <tr><td>Bitişi şansa bırakmak</td><td>Zevk 80'i hangi pozisyonda geçerse orada biter</td><td>Zevk 60–70'te istediğin pozisyona geç ya da Holding</td></tr></table>` }
  ];
