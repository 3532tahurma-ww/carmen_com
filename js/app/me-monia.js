  /* ---------- Ben ---------- */
  /* ---------- 🎬 Monia Paneli: senaryo (zaman + mekan + olaylar) üret, hikayeyi onunla başlat ----------
   * Veriler: js/data/monia.js (zamanlar, hazır olay havuzu), js/data/places.js (mekanlar), S().monia (senin senaryo ve kalıpların) */
  const MD = Stories.MONIA || { parts: [], days: [], seasons: [], cats: [] };
  const MO = () => S().monia;
  const pickOne = a => a[Math.floor(Math.random() * a.length)];
  const MINE = { id: 'mine', icon: '✍️', label: 'Kalıplarım' };
  // 🗂️ Kategoriler: hazırlar (adı / simgesi değiştirilebilir: catEdits, sistem dosyasındakiler önce) + eklediklerin (monia.cats)
  const catEdits = () => Object.assign({}, ((Stories.SYSTEM || {}).catEdits) || {}, MO().catEdits || {});
  // sıra: monia.catOrder (yoksa sistem dosyasındaki); listede olmayanlar sona
  const catOrder = () => MO().catOrder || (Stories.SYSTEM || {}).catOrder || [];
  // ⚡ sıralı liste girdileri (hesap, kategoriler, düzenlemeler, sıra) değişmedikçe önbellekten; catOfEv binlerce kez çağrılıyor
  let catMemo = null;
  const catSig = () => { const mo = MO(); return [mo, mo.cats, (mo.cats || []).length, mo.catEdits, mo.catOrder, MD.cats.length]; };
  const moCats = () => tickGet('moCats', moCats0, catSig()).slice();
  const moCats0 = () => {
    const mo = MO(), mc = mo.cats || [], ed = catEdits(), ord = catOrder();
    const sig = MD.cats.length + '|' + mc.map(c => [c.id, c.label, c.icon, (c.tags || []).join(';')].join(':')).join(',') + '|' + ord.join(',') + '|' + JSON.stringify(ed);
    if (catMemo && catMemo.mo === mo && catMemo.sig === sig) return catMemo.list.slice();
    const ix = new Map();
    ord.forEach((id, i) => { if (!ix.has(id)) ix.set(id, i); });
    const at = c => ix.has(c.id) ? ix.get(c.id) : 1e6;
    const list = [...MD.cats, ...mc, MINE].map((c, i) => ({ c: ed[c.id] ? { ...c, ...ed[c.id] } : c, i }))
      .sort((a, b) => at(a.c) - at(b.c) || a.i - b.i).map(x => x.c);
    catMemo = { mo, sig, list, byId: new Map() };
    list.forEach(c => { if (!catMemo.byId.has(c.id)) catMemo.byId.set(c.id, c); });
    return list.slice();
  };
  // Kategorideki olaylar: hazırlar (b:...) + senin kalıpların (cat'e göre)
  function poolOf(cat, over, mine) {
    const raw = cat.items || [];
    const built = [...new Set(raw)].map(x => typeof x === 'string' ? { title: x, text: '' } : { title: x.title, text: x.text || '' })
      .map(x => ({ id: `b:${cat.id}:${x.title}`, ...x, desc: evDescOf(x.title), cat: cat.id, builtin: true }));
    // detaylandırdığın hazır olay (base) hazırın yerine geçer
    if (!(over instanceof Set)) over = new Set(MO().events.map(e => e.base).filter(Boolean));
    return [...built.filter(b => !over.has(b.id)), ...(mine instanceof Map ? mine.get(cat.id) || [] : MO().events.filter(e => (e.cat || 'mine') === cat.id))];
  }
  // ⚡ kalıp olaylar tek geçişte kategorilere dağıtılır (kategori başına tüm olayları taramak yerine)
  const allEvents = () => { const mo = MO(), cs = catSig(); return tickGet('allEvents', allEvents0, [mo.events, mo.events.length, ...cs]).slice(); };
  const allEvents0 = () => {
    const evs = MO().events, over = new Set(evs.map(e => e.base).filter(Boolean)), mine = new Map();
    evs.forEach(e => { const k = e.cat || 'mine'; if (!mine.has(k)) mine.set(k, []); mine.get(k).push(e); });
    return moCats().flatMap(c => poolOf(c, over, mine));
  };
  /* 🗂️ alt-kategoriler (js/data/subcats.js, Stories.SUBCATS[kategori id]): kurallar sırayla, ilk tutan kazanır; şartsız kural = geri kalanlar.
   * subGroups(cat, evs) → [{ s, evs }] (kural sırasıyla) ya da kategorinin alt-kategorisi yoksa null */
  const SUB_ELSE = { id: 'diger', icon: '📦', label: 'Diğer' };
  const subRules = cat => (Stories.SUBCATS || {})[typeof cat === 'string' ? cat : (cat || {}).id] || [];
  const subOf = (e, rs = subRules(e.cat || 'mine')) => {
    const tg = (e.tags || []).map(x => String(x).toLocaleLowerCase('tr'));
    return rs.find(r => (!r.tags && !r.re && !r.ids) || (r.tags || []).some(t => tg.includes(t)) || (r.re && r.re.test(e.title || '')) || (r.ids && r.ids.test(e.id || ''))) || (rs.length ? SUB_ELSE : null);
  };
  const subGroups = (cat, evs) => {
    const rs = subRules(cat);
    if (!rs.length) return null;
    const m = new Map();
    evs.forEach(e => { const s = subOf(e, rs); if (!m.has(s)) m.set(s, []); m.get(s).push(e); });
    return [...rs, SUB_ELSE].filter(s => m.has(s)).map(s => ({ s, evs: m.get(s) }));
  };
  const subTxt = e => { const s = subOf(e); return s ? ` › ${s.icon} ${s.label}` : ''; };
  // ❤️/💔 karakterin sevdiği / sevmediği olaylar: sadece 'event' etiketli kategorilerden seçilir (c.likes / c.dislikes = olay id'leri)
  const EVENT_TAG = 'Event';
  const FEELS = [{ key: 'likes', icon: '❤️', label: 'Sevdiği olaylar' }, { key: 'dislikes', icon: '💔', label: 'Sevmediği olaylar' }];
  // kategori etiketi harfi harfine (küçük harf 'event'; büyük harfli 'Event' sayılmaz)
  const tagCats = t => moCats().filter(c => (c.tags || []).includes(t));
  const feelPool = () => tickGet('feelPool', () => tagCats(CHAT_TOP_TAG).flatMap(poolOf), gtSig()).slice();
  // 🦄 fanteziler ('fantesy' etiketli kategoriler) de ❤️/💔 listelerine girer; rastgelede en fazla 2 tane
  const FANT_TAG = 'fantesy';
  const fantPool = () => tickGet('fantPool', () => tagCats(FANT_TAG).flatMap(poolOf), gtSig()).slice();
  // bot sorgusunda süren fantezi bir anahtarla gider ("fant fxkopek"): adındaki "Doggy" gibi kelimeler pozisyon kurallarını tutmasın
  const FANT_KEYS = [['cat girl', 'fxkedi'], ['cow girl', 'fxinek'],['bunny girl', 'fxtavsan'], ['fox girl', 'fxtilki'], ['doggy girl', 'fxkopek'], ['unicorn girl', 'fxunikorn'],
    ['wolf girl', 'fxkurt'], ['demon girl', 'fxseytan'], ['sheep girl', 'fxkoyun'],
    ['bondage', 'fxbag'], ['cheating', 'fxgizli'], ['sex toys', 'fxtoy'], ['belly bulge', 'fxkarin'], ['cumflation', 'fxdolum'],
    ['klinik doktoru', 'fxrpklinik'], ['kadın hoca', 'fxrpprof'], ['patron', 'fxrpofis'], ['hoca', 'fxrpkampus'], ['doktor', 'fxrpmuayene'], ['polis', 'fxrpsorgu'], ['yeni komşu', 'fxrpkapi'], ['hizmetçi', 'fxrpev'], ['masöz', 'fxrpmasaj'],
    ['avukat', 'fxrpavukat'], ['psikolog', 'fxrppsikolog'], ['gardiyan', 'fxrpgardiyan'], ['pizza kuryesi', 'fxrppizza'],
    ['ressam', 'fxrpressam'], ['dans hocası', 'fxrpdans'], ['fizyoterapist', 'fxrpfizyo'], ['taksi şoförü', 'fxrptaksi'],
    ['melek', 'fxrpmelek'], ['kaptan kadın', 'fxrpkaptan'], ['kraliçe', 'fxrpkral'], ['android', 'fxrprobot'], ['elf prensesi', 'fxrpelf'], ['hostes', 'fxrphostes'], ['rahibe', 'fxrprahibe'], ['başrahibe', 'fxrpbasrahibe'],
    ['personal trainer', 'fxrptrainer'], ['barmen', 'fxrpbarmen'],
    ['ayna karşısında', 'fxayna'],
    // 🍼 Lactation Fantasy kategorisi (başlık "Lactation – …")
    ['lactation', 'fxlac'],
    // ✨ Genshin karakterleri (başlık "Yelan – …" diye başlar; karakter başına birden çok olay aynı anahtara gider)
    ['yelan', 'fxrpyelan'], ['clorinde', 'fxrpclorinde'], ['mavuika', 'fxrpmavuika'], ['xianyun', 'fxrpxianyun'],
    // 🎰 CarmenGasino (başlık "Gazino Bunny – …"; 'bunny girl' ile çakışmaz)
    ['gazino bunny', 'fxrpgazino'],
    // 🏢 Ofis rolleri (başlık "Ofis – …"; Patron – Sekreter ayrı: fxrpofis)
    ['ofis –', 'fxrpplaza'],
    // 🏛️ Fakülte rolleri (başlık "Fakülte – …", CarmenSchool hocaları)
    ['fakülte –', 'fxrpfakulte'],
    // 🎃 Halloween rolleri ('perili ev' 'peri'den önce: başlık başıyla eşleşir)
    ['vampir', 'fxrpvampir'], ['cadı', 'fxrpcadi'], ['falcı', 'fxrpfalci'], ['perili ev', 'fxrpperili'], ['maskeli', 'fxrpmaske'], ['kara kedi', 'fxrpkarakedi'],
    ['mumya', 'fxrpmumya'], ['succubus', 'fxrpsuccubus'], ['hayalet', 'fxrphayalet'], ['peri', 'fxrpperi'], ['deniz kızı', 'fxrpdenizkizi'], ['slime girl', 'fxrpslime'],
    // 🍓 Meisove (meyve) kızları
    ['limon kız', 'fxrplimon'], ['çilek kız', 'fxrpcilek'], ['portakal kız', 'fxrpportakal'], ['şarap kız', 'fxrpsarap'], ['vodka kız', 'fxrpvodka'],
    ['bal kız', 'fxrpbal'], ['tekila kız', 'fxrptekila'], ['şampanya kız', 'fxrpsampanya'], ['süt kız', 'fxrpsut']];
  const fantKey = e => { const s = lowTr(e.title); return (FANT_KEYS.find(([t]) => s.startsWith(t)) || [, 'fxdiger'])[1]; };
  const isFant = e => !!e &&((catOfEv(e).tags || []).includes(FANT_TAG) || String(catOfEv(e).label || '').toLocaleLowerCase('tr') === FANT_TAG);
  // ✅/🚫 karakterin izin verdiği / vermediği olaylar: 'if' etiketli kategorilerden (c.allows / c.denies)
  const PERM_TAG = 'if';
  const PERMS = [{ key: 'allows', icon: '✅', label: 'İzin verdiği olaylar' }, { key: 'denies', icon: '🚫', label: 'İzin vermediği olaylar' }];
  /* 🛡️ korunma & boşalma: kondom şartı → (yoksa) içe izin → (varsa) hap; ✅/🚫 listelerindeki korunma olaylarına yazılır
   * var: ✅ Condom · 🚫 Nothing, Pull-Out | içe yok: ✅ Pull-Out · 🚫 Nothing | içe var: ✅ Nothing + hap ✅/🚫 Control Pill */
  const PROT_T = ['condom', 'nothing', 'pull-out method', 'control pill', 'morning-after pill', 'tight condom'];
  // 🎈 takılınca kondom sayılan olaylar (condCtx / condomOff / protOf)
  const CONDOM_T = ['condom', 'tight condom', 'ribbed condom', 'ultra thin condom', 'delay condom'];
  // 🛡️✋ v921: korunma izin listesine girmeyen kaza / durum olayları ve yeni tutma olayları
  const PERM_SKIP = ['condom break'];
  const HOLD_NEW = ['still inside', 'stop-start', 'tease & deny', 'hold together'];
  // ↩️ Pull-Out sözü varken önden pozisyondan sonra bitiş (trTarget): `çekme` etiketli bitişler
  let trPull = false;
  const protEvId = t => (allEvents().find(e => String(e.title || '').toLocaleLowerCase('tr').trim() === t) || {}).id;
  function protGet(d) {
    const a = t => (d.allows || []).includes(protEvId(t)), n = t => (d.denies || []).includes(protEvId(t));
    if (a('nothing') || a('control pill') || a('morning-after pill')) return { kon: 'yok', ice: 'var', hap: a('control pill') ? 'var' : n('control pill') ? 'yok' : '' };
    if (a('pull-out method')) return { kon: 'yok', ice: 'yok', hap: '' };
    if (a('condom') || n('nothing')) return { kon: 'var', ice: '', hap: '' };
    return { kon: '', ice: '', hap: '' };
  }
  function protSet(d, p) {
    const [con, not, pull, pill, morn, tight] = PROT_T.map(protEvId);
    const allow = p.kon === 'var' ? [con] : p.ice === 'yok' ? [pull] : [not, p.hap === 'yok' ? null : pill];
    const deny = p.kon === 'var' ? [not, pull] : p.ice === 'yok' ? [not] : p.hap === 'yok' ? [pill] : [];
    // yönetilenler sıfırlanır; sabah hapı sadece içe izin yokken ✅'den çıkar
    const own = [con, not, pull, pill, tight, ...(p.ice === 'var' ? [] : [morn])].filter(Boolean);
    d.allows = [...(d.allows || []).filter(x => !own.includes(x)), ...allow.filter(Boolean)];
    d.denies = [...(d.denies || []).filter(x => !own.includes(x)), ...deny.filter(Boolean)];
  }
  const protRow = (k, label, cur, opts) => `<div class="presets"><small>${label}</small>${opts.map(([v, t]) => `<button type="button" class="${cur === v ? 'on' : ''}" data-prot="${k}" data-v="${v}">${t}</button>`).join('')}</div>`;
  function protBox(d) {
    const p = protGet(d);
    return `${protRow('kon', '🛡️ Kondom şartı', p.kon, [['var', 'Var'], ['yok', 'Yok']])}
      ${p.kon === 'yok' ? protRow('ice', '💦 İçe boşalma', p.ice, [['var', 'İzin veriyor'], ['yok', 'İzin vermiyor']]) : ''}
      ${p.ice === 'var' && !isTransF(d) ? protRow('hap', '💊 Doğum kontrol hapı', p.hap, [['var', 'Alıyor'], ['yok', 'Almıyor']]) : ''}
      ${isTransF(d) ? '<small class="about">⚧️ Trans kadın: hamile kalamaz; kondomu sadece sağlık için ister 🩺</small>' : ''}`;
  }
  // 🎲 rastgele korunma: sadece 📏 kurallara uyanlar arasından (hiçbiri uymazsa en az aykırı olan); ağırlıklar kondom şartı %35 · içe izin yok %30 · hap %25 · hapsız %10
  const PROT_OPTS = [[.35, { kon: 'var' }], [.3, { kon: 'yok', ice: 'yok' }], [.25, { kon: 'yok', ice: 'var', hap: 'var' }], [.1, { kon: 'yok', ice: 'var', hap: 'yok' }]];
  const protBad = (d, p) => { const x = { ...d, allows: [], denies: [] }; protSet(x, p); const bl = crBlocked(x); return x.allows.filter(id => bl.has('a:' + id)).length + x.denies.filter(id => bl.has('d:' + id)).length; };
  function protRand(d) {
    d.allows = []; d.denies = [];
    const opts = isTransF(d) ? PROT_OPTS.map(([w, p]) => [w, p.hap ? { ...p, hap: 'yok' } : p]) : PROT_OPTS;
    const sc = opts.map(([w, p]) => ({ w, p, bad: protBad(d, p) })), min = Math.min(...sc.map(x => x.bad)), ok = sc.filter(x => x.bad === min);
    let r = Math.random() * ok.reduce((a, x) => a + x.w, 0);
    protSet(d, (ok.find(x => (r -= x.w) < 0) || ok[0]).p);
  }
  // 💦 içe boşalma olayı (vajinal + boşalma etiketli): içe izin yoksa ❤️ olamaz, 💔'ye geçer. Geçenlerin adları
  const isInsideCum = e => { const tg = (e.tags || []).map(low); return tg.includes('vajinal') && tg.includes('boşalma'); };
  function protFixFeel(d) {
    if (protGet(d).ice === 'var') return [];
    const bad = feelEvents(d.likes).filter(isInsideCum), ids = bad.map(e => e.id);
    d.likes = (d.likes || []).filter(x => !ids.includes(x));
    d.dislikes = [...new Set([...(d.dislikes || []), ...ids])];
    return bad.map(e => e.title);
  }
  // 🤖 bot kurallarında özellik gibi eşleşir (js/bot.js fits): "Kondom: Var|Yok", "İçe: İzin var|İzin yok", "Hap: Alıyor|Almıyor"
  Stories.protTraits = ch => {
    const p = protGet(ch || {});
    return [p.kon && 'Kondom: ' + (p.kon === 'var' ? 'Var' : 'Yok'), p.ice && 'İçe: ' + (p.ice === 'var' ? 'İzin var' : 'İzin yok'),
      p.hap && 'Hap: ' + (p.hap === 'var' ? 'Alıyor' : 'Almıyor'),
      // 🍆 senin Dick Size'ın (Ben → Profil): "Dick Size: Small"…
      (S().user || {}).dick && 'Dick Size: ' + S().user.dick,
      // ⏱️ senin Dayanıklılık'ın: "Dayanıklılık: Low"…
      (S().user || {}).stamina && 'Dayanıklılık: ' + S().user.stamina,
      // 🍼 sütü var mı (memeAns ile aynı: hamile ve 🍼 Süt ≥ 50)
      ((ch || {}).fields || {}).hamile && relV(ch, 'süt') >= 50 ? 'Süt: Var' : 'Süt: Yok',
      // 💞 "biz neyiz?" / gelecek cevapları için ❤️ Aşk kovası (r_q9_*): ≥ 70 Yüksek · ≥ 30 Orta · altı Düşük
      ch && ch.id ? 'Aşk: ' + (a => a >= 70 ? 'Yüksek' : a >= 30 ? 'Orta' : 'Düşük')(relV(ch, 'aşk')) : '',
      // 👭 "arkadaşların kim?" (r_q9_kim): tanıdığı kız var mı
      ch && ch.id ? 'Arkadaş: ' + (knowsOf(ch).length ? 'Var' : 'Yok') : '',
      // 💍 "evli misin?" cevapları için
      ((ch || {}).fields || {}).hotwife ? 'Evli: Hotwife' : ((ch || {}).fields || {}).evli ? 'Evli: Evet' : 'Evli: Hayır',
      // 🏠 "kiminle yaşıyorsun?" cevapları için (şehirdeki hanesiyle aynı)
      (l => l && 'Yaşam: ' + { tek: 'Tek Yaşıyor', ev: 'Ev Arkadaşıyla', koca: 'Kocasıyla Yaşıyor' }[l])(Stories.liveOf(ch)),
      // ⚧️ trans kadın karakter: hamilelik / kondom cevapları ayrı (bot.js "Cinsiyet:" kuralları öne geçer)
      isTransF(ch) && 'Cinsiyet: Trans Kadın'].filter(Boolean);
  };
  const feelSet = key => FEELS.some(f => f.key === key) ? { list: FEELS, tag: CHAT_TOP_TAG } : { list: PERMS, tag: PERM_TAG };
  const evById = () => { const mo = MO(); return tickGet('evById', () => { const m = new Map(); allEvents().forEach(e => { if (!m.has(e.id)) m.set(e.id, e); }); return m; }, [mo.events, mo.events.length, ...catSig()]); };
  const feelEvents = ids => { const m = evById(); return (ids || []).map(id => m.get(id)).filter(Boolean); };
  const partOf = sc => MD.parts.find(p => p.id === sc.part);
  const placeOfSc = sc => allPlaces().find(p => p.id === sc.place);
  const scPlaceName = sc => sc.placeName || (placeOfSc(sc) || {}).name || '';
  const scPlaceIcon = sc => sc.placeIcon || (placeOfSc(sc) || {}).icon || '📍';
  const timeLabel = sc => [sc.day, sc.season, (partOf(sc) || {}).label, sc.timeNote].filter(Boolean).join(', ');
  const scChars = sc => (sc.chars || []).map(byId).filter(Boolean);
  // olay metni: değişkenler doldurulur; metni olmayan hazır olay başlığıyla görünür.
  // short: sadece anlatım (senaryo notu için); değilse akış, açılış repliği ve ton da eklenir
  // olayın kendi zamanı / mekanı (yoksa senaryonunki geçerli)
  const evPlace = ev => ev.place ? allPlaces().find(p => p.id === ev.place) : null;
  const evTime = ev => [(MD.parts.find(p => p.id === ev.part) || {}).label, ev.when].filter(Boolean).join(', ');
  function evText(ev, sc, short) {
    const ms = scChars(sc || {}), ben = ms.length ? ms.map(m => m.name.split(' ')[0]).join(' ve ') : 'O';
    // 🧩 tek satırda birden çok ekleme: "A + B + C", açıklama altında
    const mix = (ev.mix || []).filter(Boolean);
    let t = ev.text || (mix.length ? '' : `${(moCats().find(c => c.id === ev.cat) || MINE).icon} ${ev.title}`);
    if (mix.length) t = `🧩 ${mix.join(' + ')}${t ? (short ? ' — ' : '\n') + t : ''}`;
    const ep = evPlace(ev), et = evTime(ev);
    if (short && (ep || et)) t += ` (${[et && `🕰️ ${et}`, ep && `${ep.icon} ${ep.name}`].filter(Boolean).join(' · ')})`;
    if (!short && et) t = `🕰️ ${et}\n${t}`;
    if (!short) {
      const steps = (ev.steps || []).filter(Boolean);
      if (steps.length) t += '\n' + steps.map(s => `• ${s}`).join('\n');
      if (ev.opener) t += `\n💬 ${ev.starter === 'ben' ? '{ben}: ' : ev.starter === 'sen' ? '{sen}: ' : ''}"${ev.opener}"`;
      if ((ev.tones || []).length) t += `\n🎭 ${ev.tones.join(' · ')}`;
    }
    sc = sc || {};
    return szFill(t, ms[0]).replace(/\{ben\}/g, ben).replace(/\{sen\}/g, userName()).replace(/\{mekan\}/g, (ep && ep.name) || scPlaceName(sc) || 'Bir yerde')
      .replace(/\{zaman\}/g, et || timeLabel(sc) || 'bir gün');
  }
  const EV_FIELDS = ['title', 'text', 'cat', 'steps', 'opener', 'starter', 'tones', 'note', 'part', 'when', 'place', 'mix', 'tags', 'desc', 'color', 'emojis', 'level', 'outcomes', 'subs', 'sub', 'onEffects'];
  // 🎨 olayın rengi ve en fazla iki emojisi (çiplerde, listelerde ve sohbetteki kartta)
  const EV_COLORS = ['#e0457f', '#ff5f5f', '#ff8a65', '#ffb72b', '#34c77b', '#2fb6c7', '#5f8bff', '#8b5cf6', '#c2185b', '#8b8b99'];
  const isHex = c => /^#[0-9a-f]{6}$/i.test(c || '');
  function twoEmojis(s) {
    const parts = window.Intl && Intl.Segmenter ? [...new Intl.Segmenter('tr', { granularity: 'grapheme' }).segment(String(s || ''))].map(x => x.segment) : [...String(s || '')];
    return parts.filter(g => /\p{Extended_Pictographic}/u.test(g)).slice(0, 2).join('');
  }
  const evEmo = e => e && e.emojis ? `${esc(e.emojis)} ` : '';
  // 📶 dereceler: yüksek derece daha canlı, düşük daha sönük renk (vivid 0-100). Sıra = düşükten yükseğe
  // eski hazır 3 kademe değiştirilmeden kaydedildiyse yeni 5 kademeye geçilir
  const OLD_LEVELS = 'low:Low-volume:35|mid:Volume:70|high:High-volume:100';
  const evLevels = () => {
    const mo = MO();
    if (mo.levels && mo.levels.map(l => `${l.id}:${l.label}:${l.vivid}`).join('|') === OLD_LEVELS) delete mo.levels;
    return mo.levels || (Stories.SYSTEM || {}).levels || MD.levels || [];
  };
  // 📶 derece ve canlılık sadece alt derecelerde (withSub subId verir); olayın kendi eski derecesi yok sayılır
  const levelOf = e => e && e.subId && e.level ? evLevels().find(l => l.id === e.level) : null;
  function vividHex(hex, vivid) {
    if (!isHex(hex)) return hex;
    const v = Math.max(0, Math.min(100, vivid == null ? 100 : +vivid)) / 100;
    const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
    const g = c[0] * .3 + c[1] * .59 + c[2] * .11;
    // gri tona yaklaştır, sönükleştikçe biraz da açılsın
    return '#' + c.map(x => { const y = g + (x - g) * v; return Math.round(y + (210 - y) * (1 - v) * .35); }).map(x => Math.max(0, Math.min(255, x)).toString(16).padStart(2, '0')).join('');
  }
  // canlılık: olayın / alt derecenin kendi vivid'i (0 sönük … 100 tam renk), yoksa 📶 derecesininki
  const vividOf = e => e.subId && e.vivid !== undefined && e.vivid !== '' && e.vivid !== null ? +e.vivid : (levelOf(e) || {}).vivid;
  const evColor = e => e && isHex(e.color) ? vividHex(e.color, vividOf(e)) : '';
  const evStyle = e => evColor(e) ? ` style="--evc:${evColor(e)}"` : '';
  const evCls = e => evColor(e) ? ' has-color' : '';
  // 🏷️ olay etiketleri: js/data/monia.js evTags + olaylarında kullandıkların
  const allEvTags = () => [...new Set([...(MD.evTags || []), ...(((Stories.SYSTEM || {}).tags || {}).event || []), ...(MO().evTagList || []), ...MO().events.flatMap(e => e.tags || [])])];
  // 🧩 eklemeler satırı (düzenleyicilerde): çipler ✕ ile çıkar, ➕ havuzdan / yazarak eklenir
  const mixRow = mix => `<div class="mo-chips mo-mix">${(mix || []).map((x, i) => `<span class="mo-chip on">${esc(x)}<button type="button" data-mixrm="${i}" aria-label="Çıkar">✕</button></span>`).join('')}
    <button type="button" class="mo-chip" data-mixadd>➕ Havuzdan</button></div>
    <div class="pl-own" style="margin-top:6px"><input class="mo-mixin" maxlength="40" placeholder="ya da kendin yaz ve Enter'a bas"></div>`;
  // senaryodaki kopya, havuzdaki aslının (src, eski kopyalarda aynı başlık) güncel rengini / emojisini / derecesini kullanır
  function evLive(e) {
    if (!e) return e;
    const all = allEvents(), live = (e.src && all.find(x => x.id === e.src)) || all.find(x => x.title === e.title && (x.cat || 'mine') === (e.cat || 'mine'));
    return live ? { ...e, color: live.color || e.color, emojis: live.emojis || e.emojis, level: live.level || e.level, outcomes: (e.outcomes || []).length ? e.outcomes : live.outcomes, subs: (e.subs || []).length ? e.subs : live.subs, sub: e.sub || live.sub, onEffects: (e.onEffects || []).length ? e.onEffects : live.onEffects } : e;
  }
  const evCopy = e => {
    const o = { id: Store.uid() };
    if (e.id && !String(e.id).startsWith('tmp')) o.src = e.id;
    EV_FIELDS.forEach(k => { if (e[k] != null && e[k] !== '') o[k] = Array.isArray(e[k]) ? [...e[k]] : e[k]; });
    o.text = o.text || ''; o.cat = o.cat || 'mine';
    return o;
  };

  // Rastgele senaryo: zaman, o saate uyan bir mekan, 3-5 olay
  function randomScenario() {
    const part = pickOne(MD.parts), h = part ? part.hour : new Date().getHours();
    const inH = hr => !hr || (hr[0] <= hr[1] ? h >= hr[0] && h < hr[1] : h >= hr[0] || h < hr[1]);
    const places = allPlaces().filter(p => inH(p.hours));
    const pl = pickOne(places.length ? places : allPlaces()) || {};
    const pool = allEvents(), events = [];
    for (let n = 3 + Math.floor(Math.random() * 3); events.length < n && events.length < pool.length;) {
      const e = pickOne(pool);
      if (!events.some(x => x.title === e.title)) events.push(evCopy(e));
    }
    const ch = chars().length ? [pickOne(chars()).id] : [];
    return { id: Store.uid(), title: `${pl.icon || '🎬'} ${pl.name || 'Senaryo'}`, chars: ch, part: part ? part.id : '', day: Math.random() < .6 ? pickOne(MD.days) : '',
      season: Math.random() < .4 ? pickOne(MD.seasons) : '', timeNote: '', place: pl.id || '', placeName: '', placeIcon: '', events, created: Date.now() };
  }
  function addScenario(sc) { MO().scenarios.unshift(sc); save(); location.hash = `#/monia/${sc.id}`; }

  // 🏷️ senaryo etiketleri: hazırlar (js/data/monia.js scTags) + senaryolarda kullandıkların
  // + sistem dosyasındaki (js/data/system.js tags) ve eklediğin etiketler (kullanılmasa da kalır)
  const SYS_TAGS = (Stories.SYSTEM || {}).tags || {};
  const allScTags = () => [...new Set([...(MD.scTags || []), ...(SYS_TAGS.scenario || []), ...(MO().scTagList || []), ...MO().scenarios.flatMap(s => s.tags || [])])];
  const keepTag = (k, t) => { const l = MO()[k] = MO()[k] || []; if (!l.includes(t)) l.push(t); };
  const tagChips = (list, on, attr = 'data-stag') => list.map(t => `<button type="button" class="chip mo-pick${on.includes(t) ? ' on' : ''}" ${attr}="${esc(t)}">🏷️ ${esc(t)}</button>`).join('');
  // senaryodan başlatılan sohbetler ve en son ne zaman oynandığı
  const scThreads = sc => threads().filter(t => t.scenario && t.scenario.id === sc.id).sort((a, b) => activity(b) - activity(a));
  const scPlayed = sc => { const t = scThreads(sc)[0]; return t ? activity(t) : 0; };

  /* 📤📥 Senaryoları JSON olarak dışa / içe aktar (tüm uygulama yedeğinden ayrı).
   * Dosya: { format: 'amor-stories-monia', version: 1, scenarios, events, places, groups } — kendi kalıpların, mekanların ve etiketlerin de içinde */
  function downloadJson(obj, name) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' }));
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  function exportScenarios(list) {
    const placeIds = new Set(list.flatMap(s => [s.place, ...s.events.map(e => e.place)]).filter(Boolean));
    const places = list.length === MO().scenarios.length ? MO().places : MO().places.filter(p => placeIds.has(p.id));
    const groupIds = new Set(places.flatMap(p => p.tags || []));
    const day = new Date().toISOString().slice(0, 10);
    downloadJson({ format: 'amor-stories-monia', version: 1, exported: day,
      scenarios: list.map(s => { const c = JSON.parse(JSON.stringify(s)); c.charNames = scChars(s).map(m => m.name); return c; }),
      events: MO().events, places, groups: MO().groups.filter(g => groupIds.has(g.id)) },
      list.length === 1 ? `monia-${(list[0].title || 'senaryo').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '').toLowerCase()}-${day}.json` : `monia-senaryolar-${day}.json`);
    notify(`${list.length} senaryo dışa aktarıldı`, '📤');
  }
  // 📤 Tüm Monia verisi (senaryolar, kalıp olaylar, mekanlar, etiketler, kategoriler): başka cihaza / yerel düzenleyiciye taşımak için
  function exportAllMonia() {
    const mo = MO(), day = new Date().toISOString().slice(0, 10);
    downloadJson({ format: 'amor-stories-monia', version: 2, exported: day,
      scenarios: mo.scenarios.map(s => { const c = JSON.parse(JSON.stringify(s)); c.charNames = scChars(s).map(m => m.name); return c; }),
      events: mo.events, evGroups: mo.evGroups || [], places: mo.places, groups: mo.groups, cats: mo.cats || [], catEdits: mo.catEdits || {},
      catOrder: mo.catOrder, levels: mo.levels, params: mo.params, triggers: mo.triggers, charFields: S().charFields || [], tags: sysTags() },
      `monia-tumu-${day}.json`);
    notify('Monia verisi dışa aktarıldı', '📤');
  }
  function importScenarios() {
    const inp = document.createElement('input');
    inp.type = 'file'; inp.accept = '.json,application/json';
    inp.onchange = async () => {
      const f = inp.files[0];
      if (!f) return;
      try {
        const data = JSON.parse(await f.text());
        if (!data || data.format !== 'amor-stories-monia' || !Array.isArray(data.scenarios)) throw new Error('format');
        // aynı kimlikli kayıt güncellenir, aynı içerikli kopya eklenmez
        const r = mergeMonia(data, 'incoming', s => {
          const c = JSON.parse(JSON.stringify({ ...s, tags: s.tags || [], events: s.events || [], created: s.created || Date.now() }));
          // karakterler bu cihazda yoksa adlarından bulunur, bulunamazsa boş kalır (başlatırken seçersin)
          c.chars = (s.chars || []).map((id, i) => byId(id) ? id : (chars().find(m => m.name === (s.charNames || [])[i]) || {}).id).filter(Boolean);
          delete c.charNames;
          return c;
        });
        save();
        notify(`İçe aktarıldı: ${r.added} yeni, ${r.updated} güncellendi${r.same ? `, ${r.same} zaten vardı` : ''}`, '📥');
        render();
      } catch (e) { notify('Bu dosya bir Monia senaryo dosyası değil', '⚠️'); }
    };
    inp.click();
  }

  // Senaryoda karakter yoksa başlatırken seçilir (bir ya da birkaç; birden fazlası grup sohbeti olur)
  function pickCharsSheet(sc, cb) {
    if (!chars().length) { notify('Önce Oluştur sekmesinden bir karakter oluştur', '👥'); return; }
    const sel = new Set();
    const sh = sheet(`
      <div class="sheet-grip"></div>
      <h3>👥 Kiminle oynayacaksın?</h3>
      <div class="about" style="margin-bottom:10px">"${esc(sc.title)}" senaryosunda karakter yok; bu hikaye için seç.</div>
      <div class="g-pick">${chars().map(c => `<button type="button" data-m="${c.id}">${avatar(c, 52)}<b>${esc(c.name)}</b></button>`).join('')}</div>
      <button class="btn pink block" id="pcGo">▶️ Başlat</button>`, 'light');
    sh.el.onclick = e => {
      const b = e.target.closest('[data-m]');
      if (b) { sel.has(b.dataset.m) ? sel.delete(b.dataset.m) : sel.add(b.dataset.m); b.classList.toggle('on', sel.has(b.dataset.m)); return; }
      if (!e.target.closest('#pcGo')) return;
      if (!sel.size) { notify('En az bir karakter seç', '👥'); return; }
      sh.close();
      cb(chars().filter(c => sel.has(c.id)).map(c => c.id));
    };
  }

  // Hikaye kartları (Ana sayfa → 🎬 Monia)
  function storyCard(s) {
    const ths = scThreads(s), ms = scChars(s);
    // kapak yoksa: karakterin fotoğrafı, o da yoksa resim havuzundan (senaryoya göre hep aynı) bir fotoğraf
    const pool = homePool(), cover = s.cover || (ms.find(c => c.photo) || {}).photo || (pool.length ? pool[+sysHash(s.id) % pool.length] : '');
    return `<div class="story-card card${ths.length ? ' played' : ''}" data-sc="${s.id}">
      <div class="st-cover"${cover ? ` style="background-image:url('${esc(cover)}')"` : ''}>${cover ? '' : `<span>${esc(scPlaceIcon(s))}</span>`}
        <span class="st-place">${esc(scPlaceIcon(s))} ${esc(scPlaceName(s) || 'Mekan yok')}</span>
        ${ths.length ? '<span class="st-badge">💬 Devam ediyor</span>' : ''}
        ${ms.length ? `<div class="st-avas">${ms.slice(0, 3).map(c => avatar(c, 30)).join('')}</div>` : ''}</div>
      <div class="st-body">
        <b>${esc(s.title || 'Adsız senaryo')}</b>
        ${s.desc ? `<p>${esc(s.desc)}</p>` : ''}
        <div class="chips">${(s.tags || []).map(t => `<span class="chip">🏷️ ${esc(t)}</span>`).join('')}</div>
        <small>${esc([timeLabel(s), `${s.events.length} olay`].filter(Boolean).join(' · '))}</small>
        <div class="st-acts">
          <button type="button" class="btn pink sm" data-st-play>▶️ ${ths.length ? 'Yeniden başlat' : 'Başlat'}</button>
          ${ths.length ? `<button type="button" class="btn primary sm" data-st-cont>💬 Devam et${ths.length > 1 ? ` (${ths.length})` : ''}</button>` : ''}
          <button type="button" class="btn ghost sm" data-st-edit>✏️</button>
        </div>
      </div></div>`;
  }
  function renderHomeMonia() {
    const sorts = [['all', 'Tümü'], ['played', 'Son oynanan'], ['new', 'Yeni']];
    const sort = ui.storySort || 'all', tag = ui.storyTag || '';
    let list = MO().scenarios.filter(s => !tag || (s.tags || []).includes(tag));
    if (sort === 'played') list = list.filter(scPlayed).sort((a, b) => scPlayed(b) - scPlayed(a));
    if (sort === 'new') list = [...list].sort((a, b) => b.created - a.created);
    const used = [...new Set(MO().scenarios.flatMap(s => s.tags || []))];
    view.innerHTML = `
      ${pageHero('monia', '🎬', 'Hikayeler', [`${MO().scenarios.length} senaryo`, `${MO().scenarios.filter(scPlayed).length} oynandı`, `${allEvents().length} olay`])}
      <div class="page-pad home stories">
        <div class="banners">
          <button class="banner gold" id="hmRandom"><b>Senaryo üret</b><small>zaman + mekan + olaylar</small><span class="art">🎲</span></button>
          <a class="banner green" href="#/monia"><b>Monia Paneli</b><small>${MO().scenarios.length} senaryo · ${allEvents().length} olay</small><span class="art">🎬</span></a>
        </div>
        <div class="tabs-row"><div class="tabs">${sorts.map(([k, t]) => `<button data-sort="${k}" class="${sort === k ? 'active' : ''}">${t}</button>`).join('')}</div></div>
        ${used.length ? `<div class="chips mo-filter">${tagChips(used, tag ? [tag] : [], 'data-ftag')}</div>` : ''}
        <div class="story-list">${list.length ? list.map((s, i) => storyCard(s).replace('class="story-card card"', `class="story-card card" style="--i:${Math.min(i, 12)}"`)).join('')
          : `<div class="empty"><span class="big">🎬</span>${MO().scenarios.length ? 'Bu filtrede hikaye yok' : 'Henüz hikaye yok.<br>🎲 ile bir senaryo üret ya da Monia Paneli\'nden kur.'}</div>`}</div>
      </div>`;
    $('#hmRandom').onclick = () => addScenario(randomScenario());
    view.querySelectorAll('[data-sort]').forEach(b => b.onclick = () => { ui.storySort = b.dataset.sort; renderHomeMonia(); });
    view.querySelectorAll('[data-ftag]').forEach(b => b.onclick = () => { ui.storyTag = ui.storyTag === b.dataset.ftag ? '' : b.dataset.ftag; renderHomeMonia(); });
    view.querySelectorAll('.story-card').forEach(card => card.onclick = e => {
      const s = MO().scenarios.find(x => x.id === card.dataset.sc);
      if (!s) return;
      if (e.target.closest('[data-st-play]')) return startScenario(s);
      if (e.target.closest('[data-st-cont]')) return continueStory(s);
      location.hash = `#/monia/${s.id}`;
    });
  }
  // bir senaryodan başlatılmış sohbete dön (birden çoksa seç)
  function continueStory(s) {
    const ths = scThreads(s);
    if (ths.length === 1) { location.hash = `#/chat/${ths[0].id}`; return; }
    const sh = sheet(`
      <div class="sheet-grip"></div>
      <h3>💬 ${esc(s.title)}</h3>
      ${ths.map(t => { const ms = membersOf(t), l = lastOf(t); return `<button class="act" data-th="${t.id}">${esc(ms.map(m => m.name).join(', '))} · ${esc(t.title)}<small> · ${(S().chats[t.id] || []).length} mesaj${l ? ' · ' + fmtTime(l.ts) : ''}</small></button>`; }).join('')}`, 'light');
    sh.el.onclick = e => { const b = e.target.closest('[data-th]'); if (b) { sh.close(); location.hash = `#/chat/${b.dataset.th}`; } };
  }

  // Monia sekmeleri: ana panel · 🎲 Sebep-sonuç (📊 parametreler + ⚡ eşik olayları) · 🧺 Olay grupları
  const MO_TABS = [['', '🎬 Senaryo & Olaylar'], ['sonuc', '🎲 Sebep-Sonuç'], ['gruplar', '🧺 Olay grupları'], ['flix', '🍿 Flix stüdyosu']];
  const moTabs = cur => `<div class="mo-tabs">${MO_TABS.map(([k, l]) => `<a href="#/monia${k ? '/' + k : ''}" class="${cur === k ? 'on' : ''}">${l}</a>`).join('')}</div>`;

  /* 🎲 Sebep-sonuç paneli: parametreler ve eşik olayları burada düzenlenir (💾 Kaydet), olayların sonuçları özetlenir
   * (✏️ ile olay editörüne gider, kaydedince buraya döner). Düzenleme taslağı: ui.paramDraft */
  function renderCausePage() {
    ui.moBack = '#/monia/sonuc';
    const dr = ui.paramDraft || (ui.paramDraft = { params: JSON.parse(JSON.stringify(allParams())), triggers: JSON.parse(JSON.stringify(allTriggers())) });
    dr.outs = dr.outs || {};
    const evs = allEvents(), withOut = evs.filter(e => (e.outcomes || []).length || (e.onEffects || []).length || dr.outs[e.id]);
    // 🤖 bot kuralları da sebep olabilir: kural cevap verince sonucu seçilir (MO().botOuts[kural id])
    const botOuts = MO().botOuts || (Stories.SYSTEM || {}).botOuts || {};
    const botEv = r => ({ id: 'bot:' + r.id, title: r.name || (r.when || []).join(', ') || 'Yedek cevap', emojis: '🤖', outcomes: botOuts[r.id] || [], bot: r });
    botRules().filter(r => (botOuts[r.id] || []).length || dr.outs['bot:' + r.id]).forEach(r => withOut.push(botEv(r)));
    // 🔗 ortak sonuçlar (taslak: dr.grps)
    dr.grps = dr.grps || JSON.parse(JSON.stringify(sharedOuts()));
    const grpEv = g => ({ id: 'grp:' + g.id, title: g.title || 'Ortak sonuç', emojis: '🔗', outcomes: g.outs || [], grp: g });
    dr.grps.forEach(g => withOut.push(grpEv(g)));
    const grpOfEv = e => dr.grps.find(g => (g.evs || []).some(x => [e.id, e.src, e.base].includes(x))) || ((e.outcomes || []).length ? null : dr.grps.find(g => sharedByTag(g, e)));
    const evTagOpts = allEvTags(), catTagOpts = [...new Set(moCats().flatMap(c => c.tags || []))];
    // 🏷️ ortak sonucun etiketleri: olay etiketi / kategori etiketi; eşleşen (kendi sonucu olmayan) olay sayısı
    const grpTags = g => { const has = (g.tags || []).length || (g.ctags || []).length, n = has ? evs.filter(x => !(x.outcomes || []).length && sharedByTag(g, x)).length : 0;
      return `<div class="cs-grp-evs cs-grp-tags"><small>🏷️ Etikete göre · olayın ya da kategorisinin etiketi tutarsa (kendi sonucu olmayan olaylar)</small>
        ${(g.tags || []).map((t, k) => `<button type="button" class="mo-chip" data-csgtrm="${k}" title="Çıkar">🏷️ ${esc(t)} ✕</button>`).join('')}${(g.ctags || []).map((t, k) => `<button type="button" class="mo-chip" data-csgctrm="${k}" title="Çıkar">🗂️ ${esc(t)} ✕</button>`).join('')}
        <select data-csgtag><option value="">🏷️ Olay etiketi…</option>${evTagOpts.filter(t => !(g.tags || []).includes(t)).map(t => `<option value="${esc(t)}">${esc(t)}</option>`).join('')}</select>
        <select data-csgctag><option value="">🗂️ Kategori etiketi…</option>${catTagOpts.filter(t => !(g.ctags || []).includes(t)).map(t => `<option value="${esc(t)}">${esc(t)}</option>`).join('')}</select>
        ${has ? `<em class="cs-tagn">${n} olay eşleşiyor</em>` : ''}</div>`; };
    const evById = id => evs.find(x => x.id === id);
    // olayların sonuçlarının düzenleme taslağı (💾 Kaydet'te olaylara yazılır)
    const draftOuts = e => {
      const list = (dr.outs[e.id] || (dr.outs[e.id] = { list: JSON.parse(JSON.stringify(e.outcomes || [])) })).list;
      list.forEach(o => { if (!o.id) o.id = Store.uid(); });
      return list;
    };
    // sonucun ⋯ seçenekleri (etki, sonraki olay, şart, ⭐/⧉/📋/✕) sadece açılınca görünür
    const csOpen = ui.csOpen || (ui.csOpen = new Set()), trOpen = ui.trOpen || (ui.trOpen = new Set());
    // 🕰️ saat ayarları taslağı ve saat kurallarının değiştirebileceği sayısal parametreler
    dr.clock = dr.clock || JSON.parse(JSON.stringify(clockCfg()));
    dr.clock.rules = dr.clock.rules || [];
    const ckParams = evParams().filter(p => !p.bool);
    // 🎚️ değere göre olay taslağı (sadece 📊 parametreler)
    dr.bands = dr.bands || JSON.parse(JSON.stringify(bandRules()));
    const bandParams = evParams().filter(p => p.prm);
    const numParams = [...dr.params.filter(p => p.label).map(p => ({ id: 'p:' + p.id, label: `${p.icon || '📊'} ${p.label}` })),
      ...charFields().filter(f => ['number', 'range'].includes(f.type)).map(f => ({ id: 'f:' + f.id, label: `${f.icon || '🧩'} ${f.label}` }))];
    const opt = (v, cur, l) => `<option value="${esc(v)}"${v === cur ? ' selected' : ''}>${esc(l)}</option>`;
    const num = v => v == null ? '' : esc(v);
    const effSel = attr => evParams().length ? `<select ${attr}>${evParams().map(p => p.bool ? `<option value="${esc(p.id)}|1">🔘 ${esc(p.f.label)} → Evet</option><option value="${esc(p.id)}|0">🔘 ${esc(p.f.label)} → Hayır</option>` : `<option value="${esc(p.id)}">${esc(p.label)}</option>`).join('')}</select>` : '';
    // bir olayın (ya da 🤖 bot kuralının) sonuçları: yüzde, metin, etkiler, 🔒 şartlar, ↪ sonraki olay
    function csItem(e, ei) {
      const outs = draftOuts(e), sum = outs.reduce((n, o) => n + (+o.pct || 0), 0), skip = e.bot || e.grp ? '' : e.id, sg = !e.bot && !e.grp && grpOfEv(e);
      return `<div class="cs-item${e.grp ? ' cs-grp' : ''}${sg ? ' cs-shared' : ''}${dr.outs[e.id] && dr.outs[e.id].dirty ? ' dirty' : ''}" data-ei="${ei}">
        ${e.grp ? `<div class="cs-grp-h"><span>🔗</span><input class="cs-gt" data-csgt maxlength="40" value="${esc(e.grp.title || '')}" placeholder="Ortak sonucun adı"><button type="button" class="cs-x" data-csgdel title="Ortak sonucu sil">🗑️</button></div>
          <div class="cs-grp-evs"><small>Kullanan olaylar</small>${(e.grp.evs || []).map(id => { const x = evById(id); return `<button type="button" class="mo-chip${x ? evCls(x) : ''}"${x ? evStyle(x) : ''} data-csgrm="${esc(id)}" title="Çıkar">${x ? evEmo(x) + esc(x.title) : '?'} ✕</button>`; }).join('')}
            <button type="button" class="chip" data-csgadd>➕ Olay</button><input class="hs-in cs-gin" placeholder="# ekle"></div>${grpTags(e.grp)}`
        : `<button type="button" class="cs-ev mo-chip${evCls(e)}"${evStyle(e)} data-csed="${esc(e.id)}">${evEmo(e)}${esc(e.title)} <small>${e.bot ? esc((e.bot.when || []).join(' · ') || 'yedek') : '✏️'}</small></button>
          ${e.bot ? '' : sg ? `<div class="cs-note">🔗 <b>${esc(sg.title || 'Ortak sonuç')}</b> kullanıyor · aşağıdaki kendi sonuçları kullanılmaz</div>` : '<button type="button" class="chip cs-share" data-csshare title="Bu sonuçları başka olaylarla paylaş">🔗 Paylaş</button>'}`}
        ${(e.onEffects || []).length ? `<div class="cs-on"><small>⚡ olunca</small>${e.onEffects.map(ef => `<em class="cs-eff ${+ef.d > 0 ? 'up' : 'down'}">${esc(effLabel(ef))}</em>`).join('')}</div>` : ''}
        <div class="cs-outs">${outs.map((o, j) => { const ck = o._ck || 'not', open = csOpen.has(o.id), nx = o.next && evById(o.next); return `<div class="cs-out${open ? ' open' : ''}" data-oj="${j}" data-oid="${esc(o.id)}">
          <label class="cs-bar"><i style="width:${Math.min(100, +o.pct || 0)}%"></i><input type="number" min="0" max="100" data-csp value="${+o.pct || 0}"><b>%</b></label>
          <div class="cs-body">
            <div class="cs-line"><input class="cs-t" data-cst maxlength="200" value="${esc(o.text || '')}" placeholder="Sonuç (ör. {ben} hamile kaldı) · # ile sonraki olay">
              <button type="button" class="cs-more" data-csmore title="${open ? 'Seçenekleri kapat' : 'Etki, şart, sonraki olay…'}" aria-expanded="${open}">${open ? '▴' : '⋯'}</button></div>
            ${o.def || (o.effects || []).length || (o.conds || []).length || nx ? `<div class="cs-tags">${o.def ? '<em class="cs-defb" title="Şart tutmazsa bu olur">⭐ varsayılan</em>' : ''}${(o.effects || []).map((ef, k) => `<button type="button" class="cs-eff ${+ef.d > 0 ? 'up' : 'down'}" data-cserm="${k}" title="Kaldır">${esc(effLabel(ef))} ✕</button>`).join('')}${(o.conds || []).map((cd, k) => `<button type="button" class="cs-cond" data-cscrm="${k}" title="Kaldır">${esc(condText(cd))} ✕</button>`).join('')}${nx ? `<em class="cs-nxb">↪ ${evEmo(nx)}${esc(nx.title)}</em>` : ''}</div>` : ''}
            ${open ? `<div class="cs-tools">
            <div class="cs-acts">
              <button type="button" class="${o.def ? 'on' : ''}" data-csdef title="Şart tutmazsa bu olur">⭐ Varsayılan</button>
              <button type="button" data-csdup>⧉ Çoğalt</button>
              <button type="button" data-cscopy title="Başka olaya yapıştırmak için">📋 Kopyala</button>
              <button type="button" class="danger" data-csorm>✕ Sil</button></div>
            ${evParams().length ? `<div class="cs-add"><span class="cs-lbl">📈 Etki</span>${effSel('data-csesel')}<input type="number" data-csedl value="1" step="1" title="Miktar"><button type="button" class="chip" data-cseadd>Ekle</button></div>` : ''}
            <div class="cs-add"><span class="cs-lbl">↪ Sonra</span><select data-csnx class="cs-nx"><option value="">sonraki olay yok</option>${evOptions(CHAT_TOP_TAG, o.next || '', skip)}</select></div>
            <div class="cs-add cs-conds"><span class="cs-lbl">🔒 Şart</span>
              <select data-csck title="Şart türü"><option value="not"${ck === 'not' ? ' selected' : ''}>🚫 olmadıysa</option><option value="had"${ck === 'had' ? ' selected' : ''}>📜 olduysa</option>${condParams().length ? `<option value="p"${ck === 'p' ? ' selected' : ''}>📊 parametre</option>` : ''}${condBools().length ? `<option value="b"${ck === 'b' ? ' selected' : ''}>🔘 durum</option>` : ''}</select>
              ${ck === 'p' ? `<select data-cscp>${condParams().map(p => `<option value="${esc(p.id)}">${esc(p.label)}</option>`).join('')}</select><select data-cscop><option value=">=">≥</option><option value="<=">≤</option></select><input type="number" data-cscv value="50">`
                : ck === 'b' ? `<select data-cscb>${condBools().map(p => `<option value="${esc(p.id)}">${esc(p.label)}</option>`).join('')}</select><select data-cscbv><option value="1">ise (Evet)</option><option value="0">değilse (Hayır)</option></select>`
                : `<select data-csce class="cond-ev">${evOptions('if', '', skip)}</select>`}
              <button type="button" class="chip" data-cscadd>Ekle</button></div>
            </div>` : ''}
          </div></div>`; }).join('')}
          ${sum < 100 ? `<div class="cs-out none"><div class="cs-bar"><i style="width:${100 - sum}%"></i><b>%${100 - sum}</b></div><div class="cs-body"><span>sonuç yok</span></div></div>` : sum > 100 ? `<div class="cs-warn">Toplam %${sum} · 100'ü geçmesin</div>` : ''}
          <div class="mo-ev-btns"><button type="button" class="btn ghost sm cs-new" data-csnew>➕ Sonuç</button>${ui.ocClip ? `<button type="button" class="btn ghost sm" data-cspaste title="${esc(ui.ocClip.text || '')}">📥 Yapıştır</button>` : ''}</div></div></div>`;
    }
    view.innerHTML = `
      <div class="page-pad narrow monia">
        ${pageHero('sonuc', '🎲', 'Sebep-Sonuç', [`${dr.params.length} parametre`, `${dr.triggers.length} eşik`, `${withOut.filter(e => !e.bot && !e.grp).length} olay`, dr.grps.length ? `${dr.grps.length} ortak` : ''], '', { back: '#/monia' })}
        <div class="mo-top sticky pg-bar"><button type="button" class="btn primary sm" id="prSave">💾 Kaydet</button></div>
        ${moTabs('sonuc')}

        <div class="card">
          <div class="sec-title" style="margin-top:0">📊 Parametreler <small>· 👤 her karakterin sana karşı değerleri ya da 🙋 senin değerlerin (ör. Zevk eşiği); olayların sonuçları artırır / azaltır</small></div>
          <div class="pr-list">${dr.params.map((p, i) => `<div class="pr-row" data-pi="${i}">
            <span class="cat-mv"><button type="button" data-pup aria-label="Yukarı">▲</button><button type="button" data-pdown aria-label="Aşağı">▼</button></span>
            <input class="pr-ic" data-pf="icon" maxlength="4" value="${esc(p.icon || '')}" placeholder="📊">
            <input class="pr-lb" data-pf="label" maxlength="24" value="${esc(p.label || '')}" placeholder="Parametre adı (ör. Aşk)">
            <select class="pr-who" data-pf="who" title="Kimin değeri"><option value="">👤 Karakter</option><option value="me"${p.who === 'me' ? ' selected' : ''}>🙋 Ben</option></select>
            <label class="pr-n"><small>en az</small><input type="number" data-pf="min" value="${num(p.min)}"></label>
            <label class="pr-n"><small>en çok</small><input type="number" data-pf="max" value="${num(p.max)}"></label>
            <label class="pr-n"><small>başlangıç</small><input type="number" data-pf="start" value="${num(p.start)}"></label>
            <button type="button" class="icon-btn" data-prm aria-label="Sil">🗑️</button></div>`).join('')}</div>
          <div class="mo-ev-btns"><button type="button" class="btn ghost sm" id="prAdd">➕ Parametre ekle</button>${MO().params ? '<button type="button" class="btn ghost sm" id="prReset">↺ Hazırlara dön</button>' : ''}</div>
          <div class="mo-vars">Olay editöründe her sonuca <b>📈 parametre</b> ekleyebilir ya da sonuç metnine özel kelime yazabilirsin: <code>{+Aşk}</code>, <code>{-Güven}</code>, <code>{+10 Şehvet}</code>.</div>
        </div>

        <div class="card">
          <div class="sec-title" style="margin-top:0">⚡ Eşik olayları <small>· bir değer sınırı geçince 📜 olay olur, ya da olay olmadan 🎲 olayın sonuçları, 🔗 ortak sonuç veya 🎯 tek bir sonuç tetiklenir</small></div>
          <div class="tr-list">${dr.triggers.map((t, i) => {
            if (!t.id) t.id = Store.uid();
            const open = trOpen.has(t.id), has = t.text || (t.effects || []).length || (t.conds || []).length;
            let tk = t._ck || (condParams().length ? 'p' : 'b');
            if (tk === 'p' && !condParams().length) tk = 'b';
            return `<div class="tr-row${open ? ' open' : ''}" data-ti="${i}">
            <select data-tf="p">${numParams.map(p => opt(p.id, t.p, p.label)).join('')}</select>
            <select data-tf="op">${opt('>=', t.op || '>=', '≥ yükselince')}${opt('<=', t.op, '≤ düşünce')}</select>
            <input type="number" data-tf="v" value="${num(t.v)}">
            <span class="tr-arrow">→</span>
            <select data-tf="ev" class="tr-ev"><option value="">— hedef yok (sadece mesaj / etki)</option>${trOptions(t.ev)}</select>
            <button type="button" class="cs-more" data-trmore title="${open ? 'Seçenekleri kapat' : 'Mesaj, etki, şart'}" aria-expanded="${open}">${open ? '▴' : '⋯'}</button>
            <button type="button" data-trm aria-label="Sil">✕</button>
            ${has ? `<div class="tr-sum">${(t.conds || []).map((cd, k) => `<button type="button" class="cs-cond" data-trcrm="${k}" title="Kaldır">${esc(condText(cd))} ✕</button>`).join('')}${t.text ? `<em class="tr-msg">💬 ${esc(t.text)}</em>` : ''}${(t.effects || []).map((ef, k) => `<button type="button" class="cs-eff ${+ef.d > 0 ? 'up' : 'down'}" data-trerm="${k}" title="Kaldır">${esc(effLabel(ef))} ✕</button>`).join('')}</div>` : ''}
            ${open ? `<div class="cs-tools tr-tools">
              <div class="cs-add"><span class="cs-lbl">💬 Mesaj</span><input class="tr-text" data-tf="text" maxlength="200" value="${esc(t.text || '')}" placeholder="Karakterden gelir (ör. {ben} sana bağlandı)"></div>
              ${evParams().length ? `<div class="cs-add"><span class="cs-lbl">📈 Etki</span>${effSel('data-tresel')}<input type="number" data-tredl value="1" step="1" title="Miktar"><button type="button" class="chip" data-treadd>Ekle</button></div>` : ''}
              ${condParams().length || condBools().length ? `<div class="cs-add"><span class="cs-lbl">🔒 Şart</span>
                <select data-trck>${condParams().length ? `<option value="p"${tk === 'p' ? ' selected' : ''}>📊 parametre</option>` : ''}${condBools().length ? `<option value="b"${tk === 'b' ? ' selected' : ''}>🔘 durum</option>` : ''}</select>
                ${tk === 'p' ? `<select data-trcp>${condParams().map(p => `<option value="${esc(p.id)}">${esc(p.label)}</option>`).join('')}</select><select data-trcop><option value=">=">≥</option><option value="<=">≤</option></select><input type="number" data-trcv value="50">`
                  : `<select data-trcb>${condBools().map(p => `<option value="${esc(p.id)}">${esc(p.label)}</option>`).join('')}</select><select data-trcbv><option value="1">ise (Evet)</option><option value="0">değilse (Hayır)</option></select>`}
                <button type="button" class="chip" data-trcadd>Ekle</button></div>` : ''}
            </div>` : ''}</div>`; }).join('') || '<small class="mo-empty">Henüz yok. Ör. ❤️ Aşk ≥ 80 → İtiraf</small>'}</div>
          <div class="mo-ev-btns"><button type="button" class="btn ghost sm" id="trAdd"${numParams.length && evs.length ? '' : ' disabled'}>➕ Eşik olayı ekle</button></div>
        </div>

        <div class="card">
          <div class="sec-title" style="margin-top:0">🕰️ Saat <small>· sohbet başlangıç saatinde başlar, her mesajda ilerler; saate göre parametreler artar / azalır (⚡ eşikleri de tetikler)</small></div>
          <div class="ck-set">
            <label class="ck-on"><input type="checkbox" data-ckf="on"${dr.clock.on !== false ? ' checked' : ''}> Açık</label>
            <label>Başlangıç <input type="time" data-ckf="start" value="${esc(dr.clock.start || '20:00')}"></label>
            <label>Mesaj başına <input type="number" min="0" max="240" data-ckf="step" value="${num(dr.clock.step)}"> dk</label>
          </div>
          <div class="tr-list">${dr.clock.rules.map((r, i) => `<div class="tr-row ck-row" data-ci="${i}">
            <select data-ckr="every">${opt('msg', r.every || 'msg', 'her mesajda')}${opt('hour', r.every, 'her saat başı')}${opt('at', r.every, 'saat gelince')}</select>
            <input type="time" data-ckr="from" value="${esc(r.from || '22:00')}">${r.every === 'at' ? '' : `<span class="tr-arrow">–</span><input type="time" data-ckr="to" value="${esc(r.to || '02:00')}">`}
            <span class="tr-arrow">→</span>
            <select data-ckr="p" class="ck-p">${ckParams.map(p => opt(p.id, r.p, p.label)).join('')}</select>
            <input type="number" data-ckr="d" value="${num(r.d)}" step="1" title="Miktar (− azaltır)">
            <button type="button" data-ckrm aria-label="Sil">✕</button></div>`).join('') || '<small class="mo-empty">Henüz kural yok. Ör. her mesajda 22:00 – 02:00 → 🔥 Şehvet +1 · her saat başı 00:00 – 06:00 → 💦 Cum +10 · saat gelince 03:00 → 🤝 Güven −5</small>'}</div>
          <div class="mo-ev-btns"><button type="button" class="btn ghost sm" id="ckAdd"${ckParams.length ? '' : ' disabled'}>➕ Saat kuralı ekle</button></div>
          <div class="mo-vars">Sohbette sol üstteki saate dokunarak o sohbetin saatini ve hızını değiştirebilirsin.</div>
        </div>

        <div class="card">
          <div class="sec-title" style="margin-top:0">🎚️ Değere göre olay <small>· bir kategoriden olay olunca, parametrenin o anki değerine göre aralığı tutan olay ardından gelir (ör. Cumming → 💦 Cum'a göre miktar)</small></div>
          <div class="bd-list">${dr.bands.map((r, i) => `<div class="bd-rule" data-bi="${i}">
            <div class="bd-h"><select data-bdf="when"><optgroup label="🗂️ Kategoriden olay olunca">${moCats().map(c => opt(c.id, r.when, `${c.icon} ${c.label} olunca`)).join('')}</optgroup>
              <optgroup label="🏷️ Bu etiketli olay olunca">${evTagOpts.map(t => opt('tag:' + t, r.when, `🏷️ ${t} olunca`)).join('')}</optgroup></select>
              <select data-bdf="p">${bandParams.map(p => opt(p.id, r.p, `${p.label} değerine göre`)).join('')}</select>
              <select data-bdf="if" title="Şart"><option value="">şart yok</option>${charFields().filter(f => f.type === 'toggle').map(f => opt('f:' + f.id, r.if || '', `🔘 ${f.label} ise`)).join('')}</select>
              <button type="button" class="icon-btn" data-bdrm aria-label="Kuralı sil">🗑️</button></div>
            <div class="bd-bands">${(r.bands || []).map((b, j) => `<div class="bd-band" data-bj="${j}">
              <input type="number" data-bdb="min" value="${num(b.min)}" title="en az"><span>–</span><input type="number" data-bdb="max" value="${num(b.max)}" title="en çok">
              <span class="tr-arrow">→</span><select data-bdb="ev" class="ck-p">${evs.map(e => opt(e.id, b.ev, (e.emojis ? e.emojis + ' ' : '') + e.title)).join('')}</select>
              <button type="button" data-bdbrm aria-label="Aralığı sil">✕</button></div>`).join('')}</div>
            <button type="button" class="chip" data-bdbadd>➕ Aralık</button></div>`).join('') || '<small class="mo-empty">Henüz kural yok. Ör. Cumming olunca · 💦 Cum: 0–14 → Watery, 90–100 → High Sperm</small>'}</div>
          <div class="mo-ev-btns"><button type="button" class="btn ghost sm" id="bdAdd"${bandParams.length && evs.length ? '' : ' disabled'}>➕ Kural ekle</button></div>
        </div>

        <div class="card">
          <div class="sec-title" style="margin-top:0">🎲 Sebep → Sonuç <small>(${withOut.filter(e => !e.bot && !e.grp).length} olay)</small></div>
          <div class="mo-ev-btns" style="margin-bottom:6px"><button type="button" class="btn ghost sm" id="csAdd">➕ Bir olaya sonuç ekle</button></div>
          <input class="pk-search" id="csHash" placeholder="# yaz, olaya sonuç ekle…" autocomplete="off" style="margin-bottom:8px">
          <div class="mo-vars" style="margin:0 0 8px">Yüzdeleri, metni, 📈 parametre / 🔘 durum etkilerini ve 🔒 şartları burada değiştirip üstteki <b>💾 Kaydet</b>'e bas. ⧉ çoğaltır, 📋 kopyalar; kopyaladığını başka bir olaya 📥 yapıştırabilirsin.</div>
          <div class="cs-list">${withOut.map((e, ei) => e.bot || e.grp ? '' : csItem(e, ei)).join('') || '<div class="about">Henüz sonucu olan olay yok. ➕ ile bir olay seç; olay editöründe 🎲 Sonuçlar kartından ekle.</div>'}</div>
        </div>

        <div class="card">
          <div class="sec-title" style="margin-top:0">🔗 Ortak sonuçlar <small>· birden çok olay aynı sonuçları paylaşır; burada bir kez düzenlersin, hepsinde geçerli olur. Olayları tek tek seçebilir ya da 🏷️ olay / 🗂️ kategori etiketine bağlayabilirsin</small></div>
          <div class="mo-ev-btns" style="margin-bottom:6px"><button type="button" class="btn ghost sm" id="csGrpAdd">➕ Ortak sonuç</button><button type="button" class="btn ghost sm" id="csTagAdd">🏷️ Etikete göre sonuç</button></div>
          <div class="cs-list">${withOut.map((e, ei) => e.grp ? csItem(e, ei) : '').join('') || '<div class="about">Henüz yok. ➕ ile olayları seç ya da bir olayın 🔗 Paylaş düğmesine bas.</div>'}</div>
        </div>

        <div class="card">
          <div class="sec-title" style="margin-top:0">🤖 Bot mesajı → Sonuç <small>· bot modunda bu kural cevap verince sonucu seçilir</small></div>
          <div class="mo-ev-btns" style="margin-bottom:6px"><button type="button" class="btn ghost sm" id="csBotAdd"${botRules().length ? '' : ' disabled'}>➕ Bot kuralına sonuç ekle</button><a class="btn ghost sm" href="#/bot">🤖 Bot editörü</a></div>
          <div class="cs-list">${withOut.map((e, ei) => e.bot ? csItem(e, ei) : '').join('') || `<div class="about">${botRules().length ? 'Henüz sonucu olan bot kuralı yok.' : 'Henüz bot kuralı yok. Yerel düzenlemede Ben → 💾 Veri → 🤖 Bot editörü.'}</div>`}</div>
        </div>

        <div class="card">
          <div class="sec-title" style="margin-top:0">👥 Karakterlerin değerleri</div>
          ${allParams().some(p => p.who === 'me') ? `<div class="pv-char">${userAvatar(34)}<b>${esc(userName())}</b><div class="pv-bars">${pvBars(S().user, 'me')}</div>
            <button type="button" class="icon-btn" data-pvreset="me" title="Başlangıca döndür">↺</button></div>` : ''}
          ${chars().map(c => `<div class="pv-char">${avatar(c, 34)}<b>${esc(c.name)}</b>
            <div class="pv-bars">${pvBars(c)}</div>
            <button type="button" class="icon-btn" data-pvreset="${c.id}" title="Başlangıca döndür">↺</button></div>`).join('') || '<div class="about">Henüz karakter yok.</div>'}
        </div>
      </div>`;
    const draw = () => { const y = window.scrollY; renderCausePage(); window.scrollTo(0, y); };
    view.querySelectorAll('[data-pf]').forEach(inp => inp.oninput = () => {
      const p = dr.params[+inp.closest('[data-pi]').dataset.pi], f = inp.dataset.pf;
      p[f] = ['min', 'max', 'start'].includes(f) ? (inp.value === '' ? '' : +inp.value) : inp.value;
    });
    view.querySelectorAll('[data-tf]').forEach(inp => inp.onchange = () => {
      const t = dr.triggers[+inp.closest('[data-ti]').dataset.ti], f = inp.dataset.tf;
      t[f] = f === 'v' ? +inp.value : inp.value;
    });
    // sonuç taslağı: hangi olayın hangi sonucu
    const at = el => {
      const it = el.closest('[data-ei]'), e = withOut[+it.dataset.ei], ent = dr.outs[e.id], oj = el.closest('[data-oj]');
      return { e, ent, o: oj ? ent.list[+oj.dataset.oj] : null, j: oj ? +oj.dataset.oj : -1 };
    };
    const touch = el => { const { ent } = at(el); ent.dirty = true; el.closest('.cs-item').classList.add('dirty'); };
    view.querySelectorAll('[data-cst]').forEach(i => {
      i.oninput = () => { at(i).o.text = i.value; touch(i); };
      // "#olay" yazınca seçilen olay ↪ sonraki olay olur (yazıdan silinir)
      hashSuggest(i, ev => { const { o } = at(i); o.text = i.value; o.next = ev.id; touch(i); draw(); }, { noSubs: true });
    });
    // seçilen olaylara boş bir sonuç ekler (sonuçları yoksa listeye gelirler)
    const addOutsTo = list => {
      let last = '';
      list.forEach(e => { const ent = dr.outs[e.id] || (dr.outs[e.id] = { list: JSON.parse(JSON.stringify(e.outcomes || [])) }); const o = { id: Store.uid(), text: '', pct: Math.max(0, 100 - ent.list.reduce((n, x) => n + (+x.pct || 0), 0)) }; ent.list.push(o); ent.dirty = true; last = o.id; });
      draw();
      // yeni sonuca kay, metnini yazmaya başla
      const row = last && view.querySelector(`[data-oid="${last}"]`);
      if (row) { row.scrollIntoView({ behavior: 'smooth', block: 'center' }); row.querySelector('.cs-t').focus({ preventScroll: true }); }
    };
    hashSuggest($('#csHash'), ev => addOutsTo([ev]), { whole: true, noSubs: true });
    view.querySelectorAll('[data-csp]').forEach(i => i.oninput = () => { at(i).o.pct = Math.max(0, Math.min(100, +i.value || 0)); touch(i); i.parentNode.querySelector('i').style.width = `${at(i).o.pct}%`; });
    view.querySelectorAll('[data-csnx]').forEach(i => i.onchange = () => { at(i).o.next = i.value; touch(i); });
    view.querySelectorAll('[data-csck]').forEach(i => i.onchange = () => { at(i).o._ck = i.value; draw(); });
    view.querySelectorAll('[data-ckf]').forEach(i => i.onchange = () => { const f = i.dataset.ckf; dr.clock[f] = f === 'on' ? i.checked : f === 'step' ? (i.value === '' ? '' : +i.value) : i.value; });
    view.querySelectorAll('[data-ckr]').forEach(i => i.onchange = () => {
      const r = dr.clock.rules[+i.closest('[data-ci]').dataset.ci], f = i.dataset.ckr;
      r[f] = f === 'd' ? +i.value || 0 : i.value;
      if (f === 'every') draw();
    });
    view.querySelectorAll('[data-bdf], [data-bdb]').forEach(i => i.onchange = () => {
      const r = dr.bands[+i.closest('[data-bi]').dataset.bi];
      if (i.dataset.bdf) { r[i.dataset.bdf] = i.value; return; }
      const b = r.bands[+i.closest('[data-bj]').dataset.bj], f = i.dataset.bdb;
      b[f] = f === 'ev' ? i.value : +i.value || 0;
    });
    view.querySelectorAll('[data-trck]').forEach(i => i.onchange = () => { dr.triggers[+i.closest('[data-ti]').dataset.ti]._ck = i.value; draw(); });
    hashSelects(view);
    // 🔗 ortak sonuca olay ekle (bir olay tek bir ortak sonuçta olur)
    const grpAdd = (g, ids) => {
      dr.grps.forEach(x => { if (x !== g) x.evs = (x.evs || []).filter(id => !ids.includes(id)); });
      g.evs = [...new Set([...(g.evs || []), ...ids])];
      dr.grpDirty = true;
    };
    view.querySelectorAll('[data-csgt]').forEach(i => i.oninput = () => { at(i).e.grp.title = i.value; dr.grpDirty = true; });
    view.querySelectorAll('[data-csgtag], [data-csgctag]').forEach(s => s.onchange = () => {
      if (!s.value) return;
      const g = at(s).e.grp, k = 'csgtag' in s.dataset ? 'tags' : 'ctags';
      g[k] = [...new Set([...(g[k] || []), s.value])]; dr.grpDirty = true; draw();
    });
    view.querySelectorAll('.cs-gin').forEach(i => hashSuggest(i, ev => { grpAdd(at(i).e.grp, [ev.id]); draw(); }, { whole: true, noSubs: true }));
    // seçip "📈 Ekle"ye basmadan kaydedersen de eklenir
    view.querySelectorAll('[data-csesel], [data-csedl]').forEach(i => i.addEventListener(i.tagName === 'SELECT' ? 'change' : 'input', () => {
      const box = i.closest('.cs-add'), { o } = at(i);
      o._pend = { sel: box.querySelector('[data-csesel]').value, dl: +box.querySelector('[data-csedl]').value || 0 };
      touch(i);
    }));
    const addEff = (o, sel, dl) => {
      if (!sel) return;
      if (sel.includes('|')) (o.effects = o.effects || []).push({ p: sel.split('|')[0], d: sel.endsWith('|1') ? 1 : -1 });
      else if (dl) (o.effects = o.effects || []).push({ p: sel, d: dl });
      delete o._pend;
    };
    // olayın sonuçlarını yaz: kendi olayıysa günceller, hazır olaysa detaylı hali (base) oluşturur
    const setOutcomes = (e, outs) => {
      if (e.bot) { const bo = MO().botOuts = MO().botOuts || { ...botOuts }; if (outs.length) bo[e.bot.id] = outs; else delete bo[e.bot.id]; return; }
      if (e.grp) { e.grp.outs = outs; dr.grpDirty = true; return; }
      const own = MO().events.find(x => x.id === e.id);
      if (own) { own.outcomes = outs; return; }
      const copy = { id: Store.uid(), base: e.id };
      EV_FIELDS.forEach(k => { if (e[k] != null && e[k] !== '') copy[k] = JSON.parse(JSON.stringify(e[k])); });
      MO().events.push({ ...copy, text: e.text || '', cat: e.cat || 'mine', outcomes: outs });
    };
    view.onclick = e => {
      const b = e.target.closest('button');
      if (!b) return;
      const ds = b.dataset, pr = b.closest('[data-pi]'), tr = b.closest('[data-ti]');
      if (b.id === 'prAdd') { dr.params.push({ id: 'u' + Store.uid(), icon: '📊', label: '', min: 0, max: 100, start: 0 }); draw(); const ins = view.querySelectorAll('.pr-lb'); ins[ins.length - 1].focus(); return; }
      if (pr && 'prm' in ds) { dr.params.splice(+pr.dataset.pi, 1); return draw(); }
      if (pr && ('pup' in ds || 'pdown' in ds)) {
        const i = +pr.dataset.pi, j = 'pup' in ds ? i - 1 : i + 1;
        if (j >= 0 && j < dr.params.length) [dr.params[i], dr.params[j]] = [dr.params[j], dr.params[i]];
        return draw();
      }
      if (b.id === 'prReset') { if (!confirm('Hazır parametrelere dönülsün mü?')) return; delete MO().params; save(); ui.paramDraft = null; return draw(); }
      if (b.id === 'trAdd') { dr.triggers.push({ id: Store.uid(), p: numParams[0].id, op: '>=', v: 80, ev: evs[0].id }); return draw(); }
      if (tr && 'trm' in ds) { dr.triggers.splice(+tr.dataset.ti, 1); return draw(); }
      if (b.id === 'bdAdd') { dr.bands.push({ id: Store.uid(), when: (moCats()[0] || {}).id, p: bandParams[0].id, bands: [{ ev: evs[0].id, min: 0, max: 100 }] }); return draw(); }
      const bdr = b.closest('[data-bi]');
      if (bdr) {
        const r = dr.bands[+bdr.dataset.bi];
        if ('bdrm' in ds) { dr.bands.splice(+bdr.dataset.bi, 1); return draw(); }
        if ('bdbrm' in ds) { r.bands.splice(+b.closest('[data-bj]').dataset.bj, 1); return draw(); }
        if ('bdbadd' in ds) { const last = r.bands[r.bands.length - 1], lo = last ? +last.max + 1 : 0; r.bands.push({ ev: evs[0].id, min: lo, max: lo + 19 }); return draw(); }
      }
      if (b.id === 'ckAdd') { dr.clock.rules.push({ id: Store.uid(), every: 'msg', from: '22:00', to: '02:00', p: ckParams[0].id, d: 1 }); return draw(); }
      if ('ckrm' in ds) { dr.clock.rules.splice(+b.closest('[data-ci]').dataset.ci, 1); return draw(); }
      if (tr) {
        const t = dr.triggers[+tr.dataset.ti];
        if ('trmore' in ds) { trOpen.has(t.id) ? trOpen.delete(t.id) : trOpen.add(t.id); return draw(); }
        if (ds.trerm != null) { t.effects.splice(+ds.trerm, 1); return draw(); }
        if (ds.trcrm != null) { t.conds.splice(+ds.trcrm, 1); return draw(); }
        if ('treadd' in ds) { const box = b.closest('.cs-add'); addEff(t, box.querySelector('[data-tresel]').value, +box.querySelector('[data-tredl]').value || 0); return draw(); }
        if ('trcadd' in ds) {
          const box = b.closest('.cs-add'), q = s => box.querySelector(`[${s}]`), k = q('data-trck').value;
          (t.conds = t.conds || []).push(k === 'p' ? { k, p: q('data-trcp').value, op: q('data-trcop').value, v: +q('data-trcv').value || 0 } : { k, p: q('data-trcb').value, v: q('data-trcbv').value === '1' });
          return draw();
        }
      }
      if (ds.csed) {
        if (ds.csed.startsWith('bot:')) { location.hash = '#/bot'; return; }
        ui.moReturn = null; ui.evDraft = null; location.hash = `#/monia/olay/${encodeURIComponent(ds.csed)}`; return;
      }
      if (b.id === 'csBotAdd') {
        // 🤖 sonucu olmayan bot kuralları: seçince boş bir sonuçla listeye gelir
        const free = botRules().filter(r => !withOut.some(x => x.id === 'bot:' + r.id));
        if (!free.length) { notify('Bütün bot kurallarının sonucu var', '🤖'); return; }
        const sh = sheet(`<div class="sheet-grip"></div><h3>🤖 Hangi bot kuralı?</h3>
          <div class="mo-chips">${free.map(r => `<button type="button" class="mo-chip" data-botr="${esc(r.id)}" title="${esc((r.reply || []).join(' / '))}">🤖 ${esc(botEv(r).title)} <small>${esc((r.when || []).join(' · ') || 'yedek')}</small></button>`).join('')}</div>`, 'light');
        sh.el.onclick = ev => {
          const x = ev.target.closest('[data-botr]');
          if (!x) return;
          const e2 = botEv(free.find(r => r.id === x.dataset.botr));
          dr.outs[e2.id] = { list: [{ id: Store.uid(), text: '', pct: 100 }], dirty: true };
          sh.close(); draw();
        };
        return;
      }
      if (b.id === 'csAdd') return poolPicker({ title: '🎲 Sonuç eklenecek olay', noGroups: true, top: 'if' }, addOutsTo);
      if (b.id === 'csGrpAdd') return poolPicker({ title: '🔗 Aynı sonucu paylaşacak olaylar', noGroups: true }, list => {
        if (!list.length) return;
        const g = { id: Store.uid(), title: list.length > 1 ? list.map(x => x.title).slice(0, 3).join(' / ') : `${list[0].title} sonuçları`, evs: [], outs: [] };
        dr.grps.push(g);
        grpAdd(g, list.map(x => x.id));
        dr.outs['grp:' + g.id] = { list: [{ id: Store.uid(), text: '', pct: 100 }], dirty: true };
        draw();
      });
      if (b.id === 'csTagAdd') {
        const g = { id: Store.uid(), title: 'Etiket sonuçları', evs: [], tags: [], ctags: [], outs: [] };
        dr.grps.push(g); dr.grpDirty = true;
        dr.outs['grp:' + g.id] = { list: [{ id: Store.uid(), text: '', pct: 100 }], dirty: true };
        notify('🏷️ Olay ya da 🗂️ kategori etiketi seç, sonuçları yaz', '🏷️');
        return draw();
      }
      if (b.closest('[data-ei]') && (ds.csgtrm != null || ds.csgctrm != null)) {
        const g = at(b).e.grp, k = ds.csgtrm != null ? 'tags' : 'ctags';
        g[k].splice(+(ds.csgtrm != null ? ds.csgtrm : ds.csgctrm), 1); dr.grpDirty = true;
        return draw();
      }
      if (b.closest('[data-ei]') && ('csgdel' in ds || ds.csgrm || 'csgadd' in ds || 'csshare' in ds)) {
        const { e } = at(b);
        if ('csgdel' in ds) {
          if (!confirm(`“${e.grp.title || 'Ortak sonuç'}” silinsin mi? (Olaylar kendi sonuçlarına döner)`)) return;
          dr.grps.splice(dr.grps.indexOf(e.grp), 1); delete dr.outs[e.id]; dr.grpDirty = true;
        } else if (ds.csgrm) { e.grp.evs = e.grp.evs.filter(id => id !== ds.csgrm); dr.grpDirty = true; }
        else if ('csgadd' in ds) {
          return poolPicker({ title: '🔗 Bu ortak sonucu kullanacak olaylar', noGroups: true, skip: (e.grp.evs || []).map(id => (evById(id) || {}).title).filter(Boolean) }, list => { grpAdd(e.grp, list.map(x => x.id)); draw(); });
        } else {
          // 🔗 Paylaş: olayın sonuçlarından ortak sonuç kurulur, sonra başka olaylar eklenir
          const list = JSON.parse(JSON.stringify(draftOuts(e)));
          const g = { id: Store.uid(), title: `${e.title} sonuçları`, evs: [], outs: [] };
          dr.grps.push(g);
          grpAdd(g, [e.id]);
          dr.outs['grp:' + g.id] = { list, dirty: true };
          notify('Ortak sonuç kuruldu · 🔗 Ortak sonuçlar kartından olay ekle', '🔗');
        }
        return draw();
      }
      if (b.closest('[data-ei]') && !ds.csed) {
        const { e, ent, o, j } = at(b);
        if ('csmore' in ds) { csOpen.has(o.id) ? csOpen.delete(o.id) : csOpen.add(o.id); return draw(); }
        if ('csnew' in ds) ent.list.push({ id: Store.uid(), text: '', pct: Math.max(0, 100 - ent.list.reduce((n, x) => n + (+x.pct || 0), 0)) });
        else if ('csorm' in ds) ent.list.splice(j, 1);
        else if ('csdup' in ds) { const cp = JSON.parse(JSON.stringify(o)); cp.id = Store.uid(); delete cp.def; ent.list.splice(j + 1, 0, cp); csOpen.add(cp.id); }
        else if ('cscopy' in ds) { ui.ocClip = JSON.parse(JSON.stringify(o)); delete ui.ocClip.def; notify('Sonuç kopyalandı · başka bir olayda 📥 Yapıştır', '📋'); return draw(); }
        else if ('cspaste' in ds) { if (!ui.ocClip) return; ent.list.push({ ...JSON.parse(JSON.stringify(ui.ocClip)), id: Store.uid() }); }
        else if (ds.cscrm != null) o.conds.splice(+ds.cscrm, 1);
        else if ('cscadd' in ds) {
          const box = b.closest('.cs-conds'), q = s => box.querySelector(`[${s}]`), k = o._ck || 'not';
          const cd = k === 'p' ? { k, p: q('data-cscp').value, op: q('data-cscop').value, v: +q('data-cscv').value || 0 }
            : k === 'b' ? { k, p: q('data-cscb').value, v: q('data-cscbv').value === '1' } : { k, ev: (q('data-csce') || {}).value };
          if ((k === 'had' || k === 'not') && !cd.ev) return;
          (o.conds = o.conds || []).push(cd);
        }
        else if ('csdef' in ds) { const on = !o.def; ent.list.forEach(x => { delete x.def; }); if (on) o.def = true; }
        else if (ds.cserm != null) o.effects.splice(+ds.cserm, 1);
        else if ('cseadd' in ds) { const box = b.closest('.cs-add'); addEff(o, box.querySelector('[data-csesel]').value, +box.querySelector('[data-csedl]').value || 0); }
        else return;
        ent.dirty = true;
        return draw();
      }
      if (ds.pvreset) { const c = ds.pvreset === 'me' ? S().user : byId(ds.pvreset); if (c && confirm(`${c === S().user ? userName() : c.name} için parametreler başlangıca dönsün mü?`)) { delete c.params; save(); draw(); } return; }
      if (b.id === 'prSave') {
        MO().params = dr.params.filter(p => String(p.label || '').trim()).map(p => ({ id: p.id || 'u' + Store.uid(), icon: String(p.icon || '').trim() || '📊', label: String(p.label).trim(),
          min: p.min === '' ? 0 : +p.min, max: p.max === '' ? 100 : +p.max, start: p.start === '' ? 0 : +p.start, ...(p.who === 'me' ? { who: 'me' } : {}) }));
        MO().bandRules = dr.bands.filter(r => r.when && r.p && (r.bands || []).length)
          .map(r => ({ id: r.id || Store.uid(), when: r.when, p: r.p, ...(r.if ? { if: r.if } : {}), bands: r.bands.filter(x => x.ev).map(x => ({ ev: x.ev, min: +x.min || 0, max: +x.max || 0 })).sort((x, y) => x.min - y.min) }));
        const ck = dr.clock;
        MO().clock = { on: ck.on !== false, start: ck.start || '20:00', step: ck.step === '' || ck.step == null ? 5 : Math.max(0, +ck.step || 0),
          rules: ck.rules.filter(r => r.p && +r.d).map(r => ({ id: r.id || Store.uid(), every: r.every || 'msg', from: r.from || '00:00', ...(r.every === 'at' ? {} : { to: r.to || '00:00' }), p: r.p, d: +r.d })) };
        MO().triggers = dr.triggers.filter(t => t.p && (t.ev || String(t.text || '').trim() || (t.effects || []).length) && !isNaN(+t.v)).map(t => {
          const x = { id: t.id, p: t.p, op: t.op || '>=', v: +t.v, ev: t.ev || '' };
          if (String(t.text || '').trim()) x.text = String(t.text).trim();
          if ((t.effects || []).length) x.effects = t.effects;
          if ((t.conds || []).length) x.conds = t.conds;
          return x;
        });
        // değiştirilen olay sonuçları
        let n = 0;
        for (const id of Object.keys(dr.outs)) {
          const ent = dr.outs[id], e = withOut.find(x => x.id === id) || evs.find(x => x.id === id);
          if (!ent.dirty || !e) continue;
          ent.list.forEach(o => { if (o._pend) addEff(o, o._pend.sel, o._pend.dl); });
          const outs = ent.list.map(o => ({ id: o.id || Store.uid(), text: String(o.text || '').trim(), pct: +o.pct || 0, next: o.next || '',
            ...((o.effects || []).length ? { effects: o.effects } : {}), ...((o.conds || []).length ? { conds: o.conds } : {}), ...(o.def ? { def: true } : {}) }))
            .filter(o => o.text || o.next || o.effects);
          if (outs.reduce((s, o) => s + o.pct, 0) > 100) { notify(`“${e.title}”: sonuçların toplamı %100'ü geçmesin`, '🎲'); return; }
          setOutcomes(e, outs);
          n++;
        }
        // 🔗 ortak sonuçlar: olayı kalmayanlar silinir
        if (dr.grpDirty) MO().sharedOuts = dr.grps.filter(g => (g.evs || []).length || (g.tags || []).length || (g.ctags || []).length)
          .map(g => ({ id: g.id, title: String(g.title || '').trim() || 'Ortak sonuç', evs: g.evs || [], ...((g.tags || []).length ? { tags: g.tags } : {}), ...((g.ctags || []).length ? { ctags: g.ctags } : {}), outs: g.outs || [] }));
        save(); ui.paramDraft = null; notify(`Kaydedildi${n ? ` · ${n} olayın sonuçları` : ''}`, '💾'); draw();
      }
    };
  }

  // 🧺 Olay grupları paneli
  function renderGroupsPage() {
    const gs = evGroups(), draw = () => renderGroupsPage();
    view.innerHTML = `
      <div class="page-pad narrow monia">
        ${pageHero('gruplar', '🧺', 'Olay grupları', [`${gs.length} grup`, `${gs.reduce((n, g) => n + groupEvents(g).length, 0)} olay`], '<button type="button" class="btn primary sm pg-act" id="grNew">➕ Yeni grup</button>', { back: '#/monia' })}
        ${moTabs('gruplar')}
        <div class="about card">Birden çok olayı tek grupta topla. Senaryoya ya da sohbete eklerken grubu seçince içindeki olayların hepsi gelir.</div>
        <div class="gr-grid">${gs.map(g => { const list = groupEvents(g); return `<button type="button" class="gr-card" data-gr="${esc(g.id)}">
          <div class="gr-h"><span class="gr-ic">${evEmo(g) || '🧺'}</span><span class="gr-t"><b>${esc(g.title)}</b><small>${list.length} olay</small></span><span class="gr-go">✏️</span></div>
          <div class="gr-evs">${list.slice(0, 10).map(e => `<span class="mo-chip${evCls(e)}"${evStyle(e)}>${evEmo(e)}${esc(e.title)}</span>`).join('')}${list.length > 10 ? `<span class="mo-chip">+${list.length - 10}</span>` : ''}</div></button>`; }).join('')
          || '<div class="empty"><span class="big">🧺</span>Henüz grup yok.<br>➕ Yeni grup ile olayları seçip bir grup kur.</div>'}</div>
      </div>`;
    $('#grNew').onclick = () => poolPicker({ title: '🧺 Gruptaki olayları seç', noGroups: true }, evs => evGroupSheet(null, draw, evs.map(x => x.id)));
    view.querySelectorAll('[data-gr]').forEach(b => b.onclick = () => evGroupSheet(evGroups().find(g => g.id === b.dataset.gr), draw));
  }

  /* 🍿 Flix stüdyosu (#/monia/flix, #/monia/flix/<id>): CarmenFlix için kendi film / dizilerin (MO().flix).
   * Her bölüm satırlardan oluşur: [kim, metin] kim = a (o) · b (erkek) · sys (anlatım) · ev (📜 olay) · cum (💦 boşalma); {a} {b} adlarla dolar */
  const FS_WHO = [['a', '👩 O'], ['b', '👨 Erkek'], ['c', '👩 2. kadın'], ['m', '👨 2. erkek'], ['k', '💍 Koca'], ['sys', '📝 Anlatım'], ['ev', '📜 Olay'], ['cum', '💦 Boşalma']];
  const FS_TROPE = { grupK: '👩‍❤️‍👩 İki kadın + erkek', grupE: '👥 Kadın + iki erkek', izle: '👀 Kocası izler', basma: '🔑 Koca evi basar', aldatma: '💔 Aldatma', komsu: '🏠 Komşu', patron: '💼 Patron', hoca: '👩‍🏫 Hoca', doktor: '🩺 Doktor', yabanci: '🌙 Yabancı', eski: '💌 Eski sevgili',
    tatil: '🏖️ Tatil', kostum: '🐱 Kostüm', masaj: '💆 Masaj', oda: '🛋️ Ev arkadaşı', otel: '🏨 Otel', fantezi: '🎭 Fantezi', spor: '🏋️ Spor' };
  // hazır senaryodan satırlar ({a} {b} kalır; boşalma / orgazm kartları 💦 olur)
  const fsAuto = (src, ep) => fxScript(src, ep, true).map(([w, t]) => [w === 'ev' && FX_CUM.has(t) ? 'cum' : w, t]);
  function renderFlixStudio(id) {
    const list = MO().flix = MO().flix || [], x = id && list.find(f => f.id === id);
    if (id && !x) { location.hash = '#/monia/flix'; return; }
    if (x) return renderFlixEditor(x);
    view.innerHTML = `<div class="page-pad narrow monia">
      ${pageHero('flix-studio', '🍿', 'Flix stüdyosu', [`${list.length} yapım`, 'CarmenFlix\'te oynar'], '<button type="button" class="btn primary sm pg-act" id="fsNew">➕ Yeni yapım</button>', { back: '#/monia' })}
      ${moTabs('flix')}
      <div class="about card">CarmenFlix için kendi film ve dizilerini yaz. Her bölüm yazışma satırlarından oluşur (o, erkek, anlatım, 📜 olay, 💦 boşalma); 🎲 ile bir konudan otomatik başlatıp sonra düzenleyebilirsin. Yapımların CarmenFlix'te <b>🎨 Senin yapımların</b> satırında ve türlerinde görünür.</div>
      <div class="fs-grid">${list.map(f => { const c = fxCast({ ...f, own: true }); return `<a class="fs-card" href="#/monia/flix/${f.id}" style="--mtbg:${esc(c.her ? grad(c.her) : '#300')}">
        ${c.her && c.her.photo ? `<img src="${esc(c.her.photo)}" alt="" loading="lazy" onerror="this.remove()">` : ''}<span><b>${esc(f.t || 'Adsız')}</b><small>${f.k === 'dizi' ? `🎞️ ${f.eps.length} bölüm` : '🎬 Film'} · ${f.eps.reduce((n, e) => n + (e.lines || []).length, 0)} satır</small></span></a>`; }).join('')
        || '<div class="empty"><span class="big">🍿</span>Henüz yapımın yok.<br>➕ Yeni yapım ya da aşağıdan hazır bir yapımı kopyala.</div>'}</div>
      <div class="card fs-copy"><div class="sec-title" style="margin-top:0">📋 Hazır yapımdan kopyala</div>
        <div class="mo-chips">${FX_TITLES.map(t => `<button type="button" class="mo-chip" data-fscopy="${t.id}">${t.k === 'dizi' ? '🎞️' : '🎬'} ${esc(t.t)}</button>`).join('')}</div></div></div>`;
    const open = f => { list.unshift(f); save(); ui.fsEp = 0; location.hash = `#/monia/flix/${f.id}`; };
    $('#fsNew').onclick = () => open({ id: 'own' + Store.uid(), k: 'film', t: 'Yeni film', tag: '', desc: '', g: ['romantik'], p: '', cast: { her: '', b: '' }, eps: [{ name: '', lines: [['sys', '📍 Bir yerde · 🕰️ 22:00'], ['a', 'Merhaba {b}…']] }], created: Date.now() });
    view.querySelectorAll('[data-fscopy]').forEach(b => b.onclick = () => {
      const y = FX_TITLES.find(t => t.id === b.dataset.fscopy);
      open({ id: 'own' + Store.uid(), k: y.k, t: y.t + ' (benim)', tag: y.tag, desc: y.desc, g: y.g.slice(), p: y.p, tr: y.tr, cast: { her: '', b: '' }, created: Date.now(),
        eps: Array.from({ length: fxEps(y) }, (_, i) => ({ name: y.k === 'dizi' ? fxEpName(y, i + 1) : '', lines: fsAuto(y, i + 1) })) });
    });
  }
  function renderFlixEditor(x) {
    const ep = ui.fsEp = Math.min(ui.fsEp || 0, x.eps.length - 1), E = x.eps[ep], who = cmAll();
    const lineRow = ([w, t], i) => `<div class="fs-line fs-${w}"><select data-li="${i}" data-k="w">${FS_WHO.map(([k, l]) => `<option value="${k}"${k === w ? ' selected' : ''}>${l}</option>`).join('')}</select>
      <input data-li="${i}" data-k="t" value="${esc(t)}"${w === 'ev' || w === 'cum' ? ' list="fsEvs"' : ''} placeholder="${w === 'ev' ? 'olay adı (ör. Cowgirl)' : w === 'cum' ? 'ör. Vaginal Creampie' : w === 'sys' ? 'anlatım satırı' : 'mesaj'}">
      <button type="button" data-lu="${i}" aria-label="Yukarı">↑</button><button type="button" data-ld="${i}" aria-label="Sil">✕</button></div>`;
    view.innerHTML = `<div class="page-pad narrow monia fs-ed">
      ${pageHero('flix-studio', '🍿', esc(x.t || 'Adsız'), [x.k === 'dizi' ? `🎞️ ${x.eps.length} bölüm` : '🎬 Film', `${E.lines.length} satır`], `<a class="btn primary sm pg-act" href="#/flix/${x.id}/${ep + 1}">▶ İzle</a>`, { back: '#/monia/flix' })}
      <div class="card fs-meta">
        <label>Ad<input data-fs="t" value="${esc(x.t)}" maxlength="60"></label>
        <div class="fs-two"><label>Tür<select data-fs="k"><option value="film"${x.k === 'film' ? ' selected' : ''}>🎬 Film</option><option value="dizi"${x.k === 'dizi' ? ' selected' : ''}>🎞️ Dizi</option></select></label>
          <label>Mekan<input data-fs="p" value="${esc(x.p || '')}" placeholder="ör. Otel Lumière"></label></div>
        <label>Slogan<input data-fs="tag" value="${esc(x.tag || '')}" maxlength="80" placeholder="tek satırlık merak cümlesi"></label>
        <label>Açıklama<textarea data-fs="desc" rows="2" maxlength="300">${esc(x.desc || '')}</textarea></label>
        <div class="fs-two"><label>👩 Başrol<select data-fs="her"><option value="">🎲 Otomatik</option>${who.map(c => `<option value="${esc(c.id)}"${(x.cast || {}).her === c.id ? ' selected' : ''}>${esc(c.name)}</option>`).join('')}</select></label>
          <label>👨 Erkek adı<input data-fs="b" value="${esc((x.cast || {}).b || '')}" placeholder="ör. Kerem"></label></div>
        <div class="fs-three"><label>👩 2. kadın<select data-fs="c"><option value="">🎲 Otomatik</option>${who.map(c => `<option value="${esc(c.id)}"${(x.cast || {}).c === c.id ? ' selected' : ''}>${esc(c.name)}</option>`).join('')}</select></label>
          <label>👨 2. erkek<input data-fs="m" value="${esc((x.cast || {}).m || '')}" placeholder="ör. Kaan"></label>
          <label>💍 Koca<input data-fs="k" value="${esc((x.cast || {}).k || '')}" placeholder="ör. Murat"></label></div>
        <div class="mo-chips">${Object.entries(FX_GENRE).map(([g, l]) => `<button type="button" class="mo-chip${(x.g || []).includes(g) ? ' on' : ''}" data-fsg="${g}">${l}</button>`).join('')}</div>
      </div>
      ${x.k === 'dizi' ? `<div class="fs-eps">${x.eps.map((e, i) => `<button type="button" data-fsep="${i}" class="${i === ep ? 'on' : ''}">B${i + 1}${e.name ? ' · ' + esc(e.name) : ''}</button>`).join('')}<button type="button" data-fsep="add">➕ Bölüm</button></div>` : ''}
      <div class="card fs-script">
        ${x.k === 'dizi' ? `<label>Bölüm adı<input data-fse="name" value="${esc(E.name || '')}" placeholder="ör. Kilitli Kapı"></label>` : ''}
        <div class="fs-auto"><select id="fsTrope">${Object.entries(FS_TROPE).map(([k, l]) => `<option value="${k}"${x.tr === k ? ' selected' : ''}>${l}</option>`).join('')}</select><button type="button" class="btn ghost sm" id="fsAuto">🎲 Otomatik yaz</button></div>
        <small class="cm-mute">{a} onun, {b} erkeğin, {c} 2. kadının, {m} 2. erkeğin, {k} kocanın adıyla dolar. 📜 olay ve 💦 boşalma satırları kart olarak görünür.</small>
        <div class="fs-lines">${E.lines.map(lineRow).join('') || '<div class="empty">Boş bölüm</div>'}</div>
        <div class="fs-add">${FS_WHO.map(([k, l]) => `<button type="button" class="mo-chip" data-la="${k}">＋ ${l}</button>`).join('')}</div>
      </div>
      <div class="row-btns">${x.k === 'dizi' && x.eps.length > 1 ? '<button type="button" class="btn ghost" id="fsEpDel">🗑 Bu bölümü sil</button>' : ''}<button type="button" class="btn ghost" id="fsDel">🗑 Yapımı sil</button></div>
      <datalist id="fsEvs">${[...new Set([...allEvents().map(e => e.title), ...FX_AMT])].map(t => `<option value="${esc(t)}">`).join('')}</datalist></div>`;
    const re = () => renderFlixEditor(x), box = view.querySelector('.fs-ed');
    box.oninput = e => {
      const t = e.target;
      if (t.dataset.fs && t.tagName !== 'SELECT') { if (['b', 'm', 'k'].includes(t.dataset.fs)) (x.cast = x.cast || {})[t.dataset.fs] = t.value; else x[t.dataset.fs] = t.value; }
      if (t.dataset.fse) E[t.dataset.fse] = t.value;
      if (t.dataset.k === 't') E.lines[+t.dataset.li][1] = t.value;
      save();
    };
    box.onchange = e => {
      const t = e.target;
      if (t.tagName !== 'SELECT' || !(t.dataset.fs || t.dataset.k)) return;
      if (t.dataset.fs === 'her' || t.dataset.fs === 'c') (x.cast = x.cast || {})[t.dataset.fs] = t.value;
      else if (t.dataset.fs === 'k') { x.k = t.value; if (x.k === 'film') { x.eps = x.eps.slice(0, 1); ui.fsEp = 0; } }
      else if (t.dataset.k === 'w') E.lines[+t.dataset.li][0] = t.value;
      save(); re();
    };
    box.onclick = e => {
      const b = e.target.closest('button');
      if (!b) return;
      const d = b.dataset;
      if (d.fsg) { x.g = (x.g || []).includes(d.fsg) ? x.g.filter(g => g !== d.fsg) : [...(x.g || []), d.fsg]; }
      else if (d.fsep === 'add') { x.eps.push({ name: '', lines: [] }); ui.fsEp = x.eps.length - 1; }
      else if (d.fsep != null) ui.fsEp = +d.fsep;
      else if (d.la) E.lines.push([d.la, d.la === 'cum' ? 'Vaginal Creampie' : '']);
      else if (d.lu != null) { const i = +d.lu; if (i > 0) [E.lines[i - 1], E.lines[i]] = [E.lines[i], E.lines[i - 1]]; }
      else if (d.ld != null) E.lines.splice(+d.ld, 1);
      else if (b.id === 'fsAuto') {
        if (E.lines.length > 2 && !confirm('Bu bölümün satırları otomatik senaryoyla değişsin mi?')) return;
        x.tr = $('#fsTrope').value;
        E.lines = fsAuto({ id: x.id + ':' + Date.now(), tr: x.tr, k: x.k, eps: x.eps.length, p: x.p }, ep + 1);
      }
      else if (b.id === 'fsEpDel') { if (!confirm('Bu bölüm silinsin mi?')) return; x.eps.splice(ep, 1); ui.fsEp = Math.max(0, ep - 1); }
      else if (b.id === 'fsDel') { if (!confirm(`"${x.t}" silinsin mi?`)) return; MO().flix = MO().flix.filter(f => f !== x); save(); location.hash = '#/monia/flix'; return; }
      else return;
      save(); re();
    };
  }

  function renderMonia(id, extra) {
    ['places', 'groups', 'events', 'scenarios'].forEach(k => { MO()[k] = MO()[k] || []; });
    if (id === 'olay') return renderEventEditor(extra);
    if (id === 'kategoriler') return renderCatPage();
    if (id === 'sonuc') return renderCausePage();
    if (id === 'gruplar') return renderGroupsPage();
    if (id === 'flix') return renderFlixStudio(extra);
    ui.moBack = null;
    if (!id) ui.paramDraft = null;
    const sc = id && MO().scenarios.find(s => s.id === id);
    if (id && !sc) { location.hash = '#/monia'; return; }
    if (sc) return renderScenario(sc, extra);
    const usedTags = [...new Set(MO().scenarios.flatMap(s => s.tags || []))];
    const list = MO().scenarios.filter(s => !ui.storyTag || (s.tags || []).includes(ui.storyTag));
    view.innerHTML = `
      <div class="page-pad narrow monia">
        ${pageHero('monia-panel', '🎬', 'Monia Paneli', [`${MO().scenarios.length} senaryo`, `${allEvents().length} olay`, `${moCats().length} kategori`], '<a class="btn primary sm pg-act" href="#/hikayeler">📚 Hikayeler</a>')}
        ${moTabs('')}
        <div class="home-hero mo-hero">
          <button class="hb hb-chat on" id="moRandom"><span class="hb-ic">🎲</span><b>Senaryo üret</b><small>zaman + mekan + olaylar</small></button>
          <button class="hb hb-monia on" id="moNew"><span class="hb-ic">✍️</span><b>Boş senaryo</b><small>kendin kur</small></button>
        </div>
        <div class="mo-stats">
          <a href="#mo-sc"><b>${MO().scenarios.length}</b><small>senaryo</small></a>
          <a href="#mo-pool"><b>${allEvents().length}</b><small>olay</small></a>
          <button type="button" id="moStatCats"><b>${moCats().length}</b><small>kategori</small></button>
          <button type="button" id="moStatGrp"><b>${evGroups().length}</b><small>grup</small></button>
        </div>
        <div class="mo-head" id="mo-sc"><div class="sec-title">Senaryolar <small>(${list.length})</small></div>
          <div class="mo-head-act">
            <button type="button" class="icon-chip" id="moExport"${MO().scenarios.length ? '' : ' disabled'} title="Dışa aktar (JSON)">📤</button>
            <button type="button" class="icon-chip" id="moImport" title="İçe aktar">📥</button>
          </div></div>
        ${usedTags.length ? `<div class="chips mo-filter">${tagChips(usedTags, ui.storyTag ? [ui.storyTag] : [], 'data-ftag')}</div>` : ''}
        ${list.length ? `<div class="mo-list">${list.map(s => `<a class="card mo-sc" href="#/monia/${s.id}">
            ${s.cover ? `<img class="mo-sc-cover" src="${esc(s.cover)}" alt="">` : `<div class="mo-sc-ic">${esc(scPlaceIcon(s))}</div>`}
            <div class="mo-sc-body"><b>${esc(s.title || 'Adsız senaryo')}</b>
              ${s.desc ? `<small class="mo-sc-desc">${esc(s.desc)}</small>` : ''}
              <small>${esc([scPlaceName(s), timeLabel(s)].filter(Boolean).join(' · ') || 'Zaman / mekan yok')}</small>
              <small>${s.events.length} olay${scChars(s).length ? ' · ' + esc(scChars(s).map(c => c.name).join(', ')) : ''}${(s.tags || []).length ? ' · 🏷️ ' + esc(s.tags.join(', ')) : ''}</small></div>
            <div class="mo-sc-avas">${scChars(s).slice(0, 3).map(c => avatar(c, 34)).join('')}</div></a>`).join('')}</div>`
          : '<div class="about card">Henüz senaryo yok. 🎲 ile rastgele üret ya da boş bir senaryo kur: zamanı, mekanı ve olayları seç, sonra ▶️ ile hikayeyi başlat. Olaylar sohbet ilerledikçe sırayla 📜 kart olarak gelir.</div>'}
        <div class="mo-head" id="mo-pool"><div class="sec-title">Olay havuzu <small>(${allEvents().length})</small></div></div>
        <div class="mo-tools">
          <button type="button" class="mo-tool primary" id="moEvNew"><span>➕</span>Yeni olay</button>
          <button type="button" class="mo-tool" id="moCats"><span>🗂️</span>Kategoriler</button>
          <button type="button" class="mo-tool" id="moLevels"><span>📶</span>Dereceler</button>
          <button type="button" class="mo-tool" id="moGroupNew"><span>🧺</span>Olay grupları</button>
        </div>
        <div class="mo-pool-bar">
          <label class="mo-search"><span>🔍</span><input type="search" id="moSearch" placeholder="Olay ara…" value="${esc(ui.moQuery || '')}"></label>
          <button type="button" class="icon-chip${ui.poolList ? ' on' : ''}" id="moPoolView" title="${ui.poolList ? 'Çip görünümü' : 'Açıklamalarla göster'}">${ui.poolList ? '🔘' : '≣'}</button>
          <button type="button" class="icon-chip${ui.catGroup ? ' on' : ''}" id="moCatGroup" title="${ui.catGroup ? 'Sırayla' : 'Etikete göre grupla'}">🏷️</button>
          <button type="button" class="icon-chip" id="moFoldAll" title="Hepsini katla / aç">⊟</button>
        </div>
        ${allEvTags().length ? `<div class="chips mo-filter" style="margin-top:10px">${tagChips(allEvTags(), ui.evTag ? [ui.evTag] : [], 'data-evf')}</div>` : ''}
        ${(ui.catGroup ? catGroups(moCats()).flatMap(g => g.cats.map((c, i) => ({ c, head: i ? null : g.tag ? `🏷️ ${g.tag}` : '📂 Etiketsiz' }))) : moCats().map(c => ({ c }))).map(({ c: cat, head }) => { const evs = poolOf(cat).filter(e => !ui.evTag || (e.tags || []).includes(ui.evTag)); return (head ? `<div class="mo-tagsec">${esc(head)}</div>` : '') + (evs.length || ((cat.id === 'mine' || cat.id.startsWith('c:')) && !ui.evTag) ? `
          <div class="mo-cat${moCatFold()[cat.id] ? ' folded' : ''}" data-cat="${esc(cat.id)}"><button type="button" class="mo-cat-head">${cat.icon} ${esc(cat.label)} <small>${evs.length}</small><i class="mo-chev">▾</i></button>
            ${ui.poolList && evs.length
              ? `<div class="mo-evlist">${evs.map(e => `<button type="button" class="mo-evrow${e.builtin ? '' : ' mine'}${evCls(e)}"${evStyle(e)} data-ev="${esc(e.id)}"><b>${evEmo(e)}${esc(e.title)}${levelOf(e) ? ` <em class="mo-tag">📶 ${esc(levelOf(e).label)}</em>` : ''}${(e.outcomes || []).length ? ' <em class="mo-tag">🎲</em>' : ''}</b>${e.desc || e.text ? `<small>${esc(e.desc || e.text)}</small>` : '<small class="none">açıklama yok · ekle</small>'}</button>`).join('')}</div>`
              : `<div class="mo-chips">${evs.map(e => `<button type="button" class="mo-chip${e.builtin ? '' : ' mine'}${e.desc ? ' has-desc' : ''}${evCls(e)}"${evStyle(e)} data-ev="${esc(e.id)}" title="${esc(e.desc || e.text || e.title)}">${evEmo(e)}${esc(e.title)}${(e.subs || []).length ? ` <small class="sub-n">🪜${e.subs.length}</small>` : ''}${(e.outcomes || []).length ? ' <small class="sub-n">🎲</small>' : ''}</button>`).join('') || '<small class="mo-empty">Bu kategoriye olay eklemek için ➕ Kalıp olay oluştur</small>'}</div>`}</div>` : ''); }).join('')}
      </div>`;
    $('#moRandom').onclick = () => addScenario(randomScenario());
    $('#moNew').onclick = () => addScenario({ id: Store.uid(), title: 'Yeni senaryo', chars: [], part: '', day: '', season: '', timeNote: '', place: '', placeName: '', placeIcon: '', events: [], created: Date.now() });
    $('#moEvNew').onclick = () => { ui.moReturn = null; location.hash = '#/monia/olay/yeni'; };
    $('#moCats').onclick = () => catSheet(render);
    $('#moLevels').onclick = () => levelSheet(render);
    $('#moGroupNew').onclick = () => { location.hash = '#/monia/gruplar'; };
    $('#moPoolView').onclick = () => { const y = window.scrollY; ui.poolList = !ui.poolList; render(); window.scrollTo(0, y); };
    $('#moCatGroup').onclick = () => { const y = window.scrollY; ui.catGroup = !ui.catGroup; render(); window.scrollTo(0, y); };
    $('#moExport').onclick = () => exportScenarios(list.length ? list : MO().scenarios);
    $('#moImport').onclick = importScenarios;
    view.querySelectorAll('[data-ftag]').forEach(b => b.onclick = () => { ui.storyTag = ui.storyTag === b.dataset.ftag ? '' : b.dataset.ftag; render(); });
    view.querySelectorAll('[data-evf]').forEach(b => b.onclick = () => { const y = window.scrollY; ui.evTag = ui.evTag === b.dataset.evf ? '' : b.dataset.evf; render(); window.scrollTo(0, y); });
    view.querySelectorAll('[data-ev]').forEach(b => b.onclick = () => { ui.moReturn = null; location.hash = `#/monia/olay/${encodeURIComponent(b.dataset.ev)}`; });
    $('#moStatCats').onclick = () => catSheet(render);
    $('#moStatGrp').onclick = () => { location.hash = '#/monia/gruplar'; };
    view.querySelectorAll('.mo-stats a').forEach(a => a.onclick = e => { e.preventDefault(); const t = $(a.getAttribute('href')); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    // kategoriler başlığa dokununca katlanır (bu tarayıcıda hatırlanır)
    view.querySelectorAll('.mo-cat[data-cat] > .mo-cat-head').forEach(h => h.onclick = () => {
      const box = h.parentNode, f = moCatFold();
      box.classList.toggle('folded');
      f[box.dataset.cat] = box.classList.contains('folded');
      moCatFold(f);
    });
    $('#moFoldAll').onclick = () => {
      const boxes = [...view.querySelectorAll('.mo-cat[data-cat]')], fold = boxes.some(b => !b.classList.contains('folded')), f = {};
      boxes.forEach(b => { b.classList.toggle('folded', fold); f[b.dataset.cat] = fold; });
      moCatFold(f);
    };
    // 🔍 olay arama: sayfa yeniden çizilmeden süzer, eşleşen kategoriler açılır
    const search = () => {
      const q = (ui.moQuery || '').toLocaleLowerCase('tr').trim();
      view.querySelectorAll('.mo-cat[data-cat]').forEach(box => {
        let n = 0;
        box.querySelectorAll('[data-ev]').forEach(b => { const hit = !q || b.textContent.toLocaleLowerCase('tr').includes(q); b.hidden = !hit; if (hit) n++; });
        box.hidden = !!q && !n;
        box.classList.toggle('searching', !!q);
      });
      view.querySelectorAll('.mo-tagsec').forEach(s => { let x = s.nextElementSibling, any = false; while (x && !x.classList.contains('mo-tagsec')) { if (!x.hidden) any = true; x = x.nextElementSibling; } s.hidden = !any; });
    };
    $('#moSearch').oninput = e => { ui.moQuery = e.target.value; search(); };
    if (ui.moQuery) search();
  }
  const moCatFold = v => { try { if (v) localStorage.setItem('amor-stories:monia-catfold', JSON.stringify(v)); return JSON.parse(localStorage.getItem('amor-stories:monia-catfold') || '{}'); } catch (e) { return v || {}; } };

  // ✍️ Olay editörü (#/monia/olay/<id | yeni>): başlık, kategori, ton, anlatım, olay akışı, açılış repliği, yazar notu.
  // Hazır bir olayı kaydedince detaylı hali onun yerine geçer (base); ui.moReturn = senaryo id -> kaydedince o senaryoya da eklenir.
  function renderEventEditor(rawId) {
    const id = rawId ? decodeURIComponent(rawId) : 'yeni';
    const base = id === 'yeni' ? null : allEvents().find(e => e.id === id) || MO().events.find(e => e.id === id);
    if (id !== 'yeni' && !base) { location.hash = '#/monia'; return; }
    const mine = base && !base.builtin;
    const back = ui.moReturn && MO().scenarios.some(s => s.id === ui.moReturn) ? `#/monia/${ui.moReturn}/olaylar` : ui.moBack || '#/monia';
    const d = ui.evDraft && ui.evDraft.for === id ? ui.evDraft : (ui.evDraft = {
      for: id, title: base ? base.title : '', cat: base ? base.cat || 'mine' : 'mine', text: base ? base.text || '' : '',
      steps: base && base.steps ? [...base.steps] : [], opener: base ? base.opener || '' : '', starter: base ? base.starter || '' : '',
      tones: base && base.tones ? [...base.tones] : [], note: base ? base.note || '' : '',
      part: base ? base.part || '' : '', when: base ? base.when || '' : '', place: base ? base.place || '' : '',
      mix: base && base.mix ? [...base.mix] : [], tags: base && base.tags ? [...base.tags] : [], desc: base ? base.desc || '' : '',
      color: base ? base.color || '' : '', emojis: base ? base.emojis || '' : '', level: base ? base.level || '' : '',
      outcomes: base && base.outcomes ? JSON.parse(JSON.stringify(base.outcomes)) : [],
      subs: base && base.subs ? JSON.parse(JSON.stringify(base.subs)) : [], sub: base ? base.sub || '' : '',
      onEffects: base && base.onEffects ? JSON.parse(JSON.stringify(base.onEffects)) : [] });
    d.onEffects = d.onEffects || [];
    d.subs = d.subs || []; d.sub = d.sub || '';
    d.desc = d.desc || ''; d.color = d.color || ''; d.emojis = d.emojis || ''; d.level = d.level || ''; d.outcomes = d.outcomes || [];
    const pctSum = () => d.outcomes.reduce((n, o) => n + (+o.pct || 0), 0);
    d.mix = d.mix || []; d.tags = d.tags || [];
    const draw = () => renderEventEditor(rawId);
    const chip = (attr, val, label, on) => `<button type="button" class="chip mo-pick${on ? ' on' : ''}" ${attr}="${esc(val)}">${label}</button>`;
    const preview = () => evText(d, null).replace(/\n/g, '<br>');
    view.innerHTML = `
      <div class="page-pad narrow monia">
        <div class="mo-top sticky"><a class="icon-btn" href="${back}" id="evBack" aria-label="Geri">${ICON.arrowLeft}</a>
          <input id="evTitle" maxlength="50" value="${esc(d.title)}" placeholder="Olayın adı (ör. Sürpriz ziyaret)">
          <button type="button" class="btn primary sm" id="evSaveTop">💾 Kaydet</button></div>
        ${base && base.builtin ? '<div class="about card">Hazır olay. Kaydedince detaylı hali havuzda bunun yerine geçer (istersen sonra hazır haline dönebilirsin).</div>' : ''}

        <div class="card">
          <div class="sec-title" style="margin-top:0">🎨 Renk ve emoji <small>· en fazla iki emoji</small></div>
          <div class="ev-look">
            <span class="mo-chip ev-sample${evCls(d)}"${evStyle(d)}>${evEmo(d)}${esc(d.title || 'Olay')}</span>
            <input id="evEmo" maxlength="16" value="${esc(d.emojis)}" placeholder="🔥💋" inputmode="text">
          </div>
          <div class="ev-colors">${EV_COLORS.map(c => `<button type="button" class="ev-sw${d.color === c ? ' on' : ''}" data-ecolor="${c}" style="background:${c}" aria-label="Renk ${c}"></button>`).join('')}
            <label class="ev-sw ev-custom${d.color && !EV_COLORS.includes(d.color) ? ' on' : ''}" title="Kendi rengin"${d.color && !EV_COLORS.includes(d.color) ? ` style="background:${d.color}"` : ''}>🎨<input type="color" id="evColor" value="${isHex(d.color) ? d.color : '#8b5cf6'}"></label>
            <button type="button" class="ev-sw ev-none${d.color ? '' : ' on'}" data-ecolor="" aria-label="Renksiz">✕</button></div>
        </div>

        <div class="card">
          <div class="sec-title" style="margin-top:0">🪜 Alt dereceler <button type="button" class="pl-roll" id="evLevels" aria-label="📶 Dereceleri düzenle" title="📶 Dereceleri düzenle">✏️</button> <small>· aynı olayın çeşitleri (ör. Low-volume / Normal / High-volume); seçince olayın adı, metni, rengi ve 📶 canlılığı bu olur</small></div>
          <div class="mo-subs">${d.subs.map((s, i) => `<div class="mo-sub-row" data-sbi="${i}"${isHex(s.color) ? ` style="--sbc:${s.color}"` : ''}><span class="sb-n">${i + 1}</span><input class="sb-t" data-sbt="${i}" maxlength="60" value="${esc(s.title || '')}" placeholder="Alt derece adı (ör. Low-volume pre-cumming)"><input class="sb-x" data-sbx="${i}" maxlength="300" value="${esc(s.text || '')}" placeholder="Metni (boşsa olayın metni)"><button type="button" data-sbrm aria-label="Sil">✕</button>
            <div class="sb-look"><input class="sb-e" data-sbe="${i}" maxlength="16" value="${esc(s.emojis || '')}" placeholder="${esc(d.emojis || '🙂')}" title="Emoji (boşsa olayınki)">
              ${EV_COLORS.map(c => `<button type="button" class="ev-sw sm${s.color === c ? ' on' : ''}" data-sbcol="${c}" style="background:${c}" aria-label="Renk ${c}"></button>`).join('')}
              <label class="ev-sw sm ev-custom${s.color && !EV_COLORS.includes(s.color) ? ' on' : ''}"${s.color && !EV_COLORS.includes(s.color) ? ` style="background:${s.color}"` : ''} title="Kendi rengin">🎨<input type="color" data-sbc="${i}" value="${isHex(s.color) ? s.color : isHex(d.color) ? d.color : '#8b5cf6'}"></label>
              <button type="button" class="ev-sw sm ev-none${s.color ? '' : ' on'}" data-sbcol="" title="Olayın rengi">✕</button></div>
            ${(() => { const col = s.color || d.color, lvl = evLevels().find(l => l.id === s.level), auto = s.vivid == null || s.vivid === '', v = auto ? (lvl ? +lvl.vivid : 100) : +s.vivid; return `<div class="sb-viv">
              <span class="sb-lvs">${[{ id: '', label: 'Derecesiz', vivid: 100 }, ...evLevels()].map(l => `<button type="button" class="chip mo-pick lv-chip${(s.level || '') === l.id ? ' on' : ''}" data-sblvc="${esc(l.id)}"${isHex(col) ? ` style="--lvc:${vividHex(col, l.vivid)}"` : ''}>${l.id ? '📶 ' : ''}${esc(l.label)}</button>`).join('')}</span>
              <span class="sb-sample" data-sbs="${i}"${isHex(col) ? ` style="background:${vividHex(col, v)}"` : ''}></span>
              <label class="sb-range"><small>${auto ? 'canlılık: dereceden' : 'canlılık'}</small><input type="range" min="0" max="100" step="5" data-sbv="${i}" value="${v}"><b data-sbvv="${i}">%${v}</b></label>
              ${auto ? '' : '<button type="button" class="sb-auto" data-sbauto title="Dereceye göre">↺</button>'}</div>`; })()}</div>`).join('')}</div>
          <div class="mo-ev-btns"><button type="button" class="btn ghost sm" id="evSub">➕ Alt derece ekle</button></div>
          ${d.subs.length ? `<div class="sec-title">Varsayılan <small>· senaryoda ve sohbette; istersen eklerken yine seçebilirsin</small></div>
          <div class="chips"><button type="button" class="chip mo-pick${d.sub ? '' : ' on'}" data-sbdef="">🎲 Rastgele</button>${d.subs.map((s, i) => `<button type="button" class="chip mo-pick sb-chip${d.sub === s.id ? ' on' : ''}" data-sbdef="${esc(s.id)}"${evColor(withSub(d, s.id)) ? ` style="--sbc:${evColor(withSub(d, s.id))}"` : ''}>${esc(s.emojis ? s.emojis + ' ' : '')}${esc(s.title || `${i + 1}. derece`)}</button>`).join('')}</div>` : ''}
        </div>

        <div class="card">
          <div class="sec-title" style="margin-top:0">⚡ Olay olunca <small>· bu olay her gerçekleştiğinde uygulanır (sonuçtan sonra); ör. Condom → 🔘 Korunma → Evet, Creampie → 🔘 Korunma → Hayır</small></div>
          <div class="oc-eff on-eff">${d.onEffects.map((ef, j) => `<button type="button" class="chip mo-pick on" data-onrm="${j}" title="Kaldır">${esc(effLabel(ef))} ✕</button>`).join('')}
            ${evParams().length ? `<select data-onsel>${evParams().map(p => p.bool ? `<option value="${esc(p.id)}|1">🔘 ${esc(p.f.label)} → Evet</option><option value="${esc(p.id)}|0">🔘 ${esc(p.f.label)} → Hayır</option>` : `<option value="${esc(p.id)}">${esc(p.label)}</option>`).join('')}</select><input type="number" data-ondl value="1" step="1" title="Miktar (aç/kapa durumlarda kullanılmaz)"><button type="button" class="chip" data-onadd>⚡ Ekle</button>` : ''}</div>
        </div>

        <div class="card">
          <div class="sec-title" style="margin-top:0">🎲 Sonuçlar <small>· neden → sonuç; olay sohbette gelince yüzdelere göre biri seçilir</small></div>
          ${base && sharedOf(base) ? `<div class="cs-note" style="margin-bottom:8px">🔗 Bu olay <b>${esc(sharedOf(base).title)}</b> ortak sonucunu kullanıyor; aşağıdakiler yerine o geçerli. <a href="#/monia/sonuc">Sebep-sonuç'ta düzenle</a></div>` : ''}
          <div class="mo-outs">${d.outcomes.map((o, i) => `<div class="mo-out" data-oi="${i}">
            <input class="oc-text" data-oc="${i}" maxlength="200" value="${esc(o.text || '')}" placeholder="Sonuç (ör. {ben} hamile kaldı)">
            <span class="oc-pct"><input type="number" class="oc-p" data-op="${i}" min="0" max="100" value="${+o.pct || 0}">%</span>
            <select class="oc-next" data-on="${i}"><option value="">↪ sonraki olay yok</option>${allEvents().filter(x => x.id !== (base && base.id)).map(x => `<option value="${esc(x.id)}"${o.next === x.id ? ' selected' : ''}>↪ ${esc((x.emojis ? x.emojis + ' ' : '') + x.title)}</option>`).join('')}</select>
            <button type="button" data-orm aria-label="Sil">✕</button>
            <button type="button" data-odup="${i}" title="Çoğalt">⧉</button>
            <button type="button" data-ocopy="${i}" title="Kopyala (başka olaya yapıştırmak için)">📋</button>
            <button type="button" class="chip oc-def${o.def ? ' on' : ''}" data-odef="${i}" title="Çıkan sonucun şartı tutmazsa bu sonuç olur">⭐ ${o.def ? 'Varsayılan sonuç' : 'Varsayılan yap'}</button>
            <div class="oc-eff">${(o.effects || []).map((ef, j) => `<button type="button" class="chip mo-pick on" data-erm="${i}:${j}" title="Kaldır">${esc(effLabel(ef))} ✕</button>`).join('')}
              ${evParams().length ? `<select data-epar="${i}">${evParams().map(p => p.bool ? `<option value="${esc(p.id)}|1">🔘 ${esc(p.f.label)} → Evet</option><option value="${esc(p.id)}|0">🔘 ${esc(p.f.label)} → Hayır</option>` : `<option value="${esc(p.id)}">${esc(p.label)}</option>`).join('')}</select><input type="number" data-edel="${i}" value="1" step="1" title="Miktar (aç/kapa durumlarda kullanılmaz)"><button type="button" class="chip" data-eadd="${i}">📈 Ekle</button>` : ''}</div>
            <div class="oc-cond">${(o.conds || []).map((cd, j) => `<button type="button" class="chip mo-pick on cond-chip ${cd.k}" data-crm="${i}:${j}" title="Kaldır">${esc(condText(cd))} ✕</button>`).join('')}
              <select data-ck="${i}" title="Şart türü"><option value="not"${(o._ck || 'not') === 'not' ? ' selected' : ''}>🚫 olmadıysa</option><option value="had"${o._ck === 'had' ? ' selected' : ''}>📜 olduysa</option>${condParams().length ? `<option value="p"${o._ck === 'p' ? ' selected' : ''}>📊 parametre</option>` : ''}${condBools().length ? `<option value="b"${o._ck === 'b' ? ' selected' : ''}>🔘 durum</option>` : ''}</select>
              ${o._ck === 'p' ? `<select data-cp="${i}">${condParams().map(p => `<option value="${esc(p.id)}">${esc(p.label)}</option>`).join('')}</select><select data-cop="${i}"><option value=">=">≥</option><option value="<=">≤</option></select><input type="number" data-cv="${i}" value="50">`
                : o._ck === 'b' ? `<select data-cb="${i}">${condBools().map(p => `<option value="${esc(p.id)}">${esc(p.label)}</option>`).join('')}</select><select data-cbv="${i}"><option value="1">ise (Evet)</option><option value="0">değilse (Hayır)</option></select>`
                : `<select data-cev="${i}" class="cond-ev">${evOptions('if', '', base && base.id)}</select>`}
              <button type="button" class="chip" data-cadd="${i}">🔒 Şart ekle</button></div></div>`).join('')}</div>
          <div class="mo-ev-btns"><button type="button" class="btn ghost sm" id="evOut">➕ Sonuç ekle</button>${ui.ocClip ? `<button type="button" class="btn ghost sm" id="evPaste" title="${esc(ui.ocClip.text || '')}">📥 Yapıştır</button>` : ''}
            ${d.outcomes.length ? `<span class="oc-sum${pctSum() > 100 ? ' bad' : ''}" id="ocSum">Toplam %${pctSum()}${pctSum() < 100 ? ` · kalan %${100 - pctSum()}: sonuç yok` : pctSum() > 100 ? ' · 100\'ü geçmesin' : ''}</span>` : ''}</div>
          <div class="mo-vars">"↪ sonraki olay" seçersen o sonuç çıkınca seçtiğin olay hemen ardından tetiklenir.<br>🔒 Şart: sonuç ancak şartlar tutarsa olur, tutmazsa 🛡️ engellenir (ör. Hamile kaldı · 🚫 Condom olmadıysa). "Olduysa / olmadıysa" bu sohbette daha önce olan olaylara bakar.<br>
            📈 Parametre: sonuç çıkınca karakterin değeri artar / azalır (sayı ve seçim alanları 🧩, tek seçimli özellikler). Sonuç metnine özel kelime de yazabilirsin: ${evParams().slice(0, 2).map(p => `<code>{+${esc(p.name)}}</code>`).join(', ') || '<code>{+Experience}</code>'}, <code>{-2 Ad}</code>.</div>
        </div>

        <div class="card">
          <div class="sec-title" style="margin-top:0">📝 Açıklama <small>· bu olay nedir, nasıl kullanılır; sohbette görünmez, havuzda ve seçerken görünür</small></div>
          <textarea class="mo-area" id="evDesc" rows="3" maxlength="1000" placeholder="ör. İlk buluşmanın sonunda, ikisi de çekingenken kullan.">${esc(d.desc)}</textarea>
        </div>

        <div class="card">
          <div class="sec-title" style="margin-top:0">🗂️ Kategori <button type="button" class="pl-roll" id="evCats" aria-label="Kategorileri düzenle">✏️</button></div>
          <div class="chips">${moCats().map(c => chip('data-cat', c.id, `${c.icon} ${esc(c.label)}`, d.cat === c.id)).join('')}</div>
          <div class="sec-title">🏷️ Etiketler</div>
          <div class="chips">${[...new Set([...allEvTags(), ...d.tags])].map(t => chip('data-etag', t, `🏷️ ${esc(t)}`, d.tags.includes(t))).join('')}</div>
          <div class="pl-own" style="margin-top:6px"><input class="mo-evtagin" maxlength="24" placeholder="Yeni etiket yaz ve Enter'a bas"></div>
          <div class="sec-title">🎭 Ton</div>
          <div class="chips">${(MD.tones || []).map(t => chip('data-tone', t, esc(t), d.tones.includes(t))).join('')}</div>
        </div>

        <div class="card">
          <div class="sec-title" style="margin-top:0">🧩 Eklemeler <small>· bu olayda birlikte olacaklar (tek satırda); açıklamasını aşağıya yaz</small></div>
          ${mixRow(d.mix)}
        </div>

        <div class="card">
          <div class="sec-title" style="margin-top:0">🕰️ Zaman ve 📍 Mekan <small>· isteğe bağlı; boşsa senaryonunki geçerli</small></div>
          <div class="chips">${MD.parts.map(p => chip('data-epart', p.id, `${p.icon} ${esc(p.label)}`, d.part === p.id)).join('')}</div>
          <div class="field"><input id="evWhen" maxlength="60" value="${esc(d.when)}" placeholder="Zaman notu (ör. ertesi sabah, iki saat sonra)"></div>
          <div class="field"><select id="evPlace" class="mo-select"><option value="">📍 Senaryonun mekanı</option>
            ${allGroups().map(g => { const ps = allPlaces().filter(p => inGroup(p, g)); return ps.length ? `<optgroup label="${esc(g.icon + ' ' + g.name)}">${ps.map(p => `<option value="${esc(p.id)}"${d.place === p.id ? ' selected' : ''}>${esc(p.icon + ' ' + p.name)}</option>`).join('')}</optgroup>` : ''; }).join('')}
          </select></div>
        </div>

        <div class="card">
          <div class="sec-title" style="margin-top:0">📖 Olay metni <small>· sohbette 📜 kartta görünür</small></div>
          <textarea class="mo-area" id="evText" rows="6" maxlength="2000" placeholder="Ne oluyor? Ortam, his, ayrıntılar… ör. {ben} haber vermeden kapıda beliriyor; elinde bir şişe şarap var, yüzü kızarmış.">${esc(d.text)}</textarea>
          <div class="mo-vars">Değişkenler: <code>{ben}</code> karakter · <code>{sen}</code> sen · <code>{mekan}</code> · <code>{zaman}</code></div>
        </div>

        <div class="card">
          <div class="sec-title" style="margin-top:0">🪜 Olay akışı <small>· adım adım ne olacak</small></div>
          <div class="mo-steps">${d.steps.map((s, i) => `<div class="mo-step" data-si="${i}"><span class="n">${i + 1}</span>
            <input data-step="${i}" maxlength="300" value="${esc(s)}" placeholder="ör. {sen} kapıyı açıyor">
            ${i > 0 ? '<button type="button" data-sup aria-label="Yukarı">⬆️</button>' : ''}<button type="button" data-srm aria-label="Sil">✕</button></div>`).join('')}</div>
          <button type="button" class="btn ghost sm" id="evStep">➕ Adım ekle</button>
        </div>

        <div class="card">
          <div class="sec-title" style="margin-top:0">💬 Açılış</div>
          <div class="chips">${[['ben', '👤 Karakter başlar'], ['sen', '🙋 Sen başlarsın'], ['', '📝 Anlatım']].map(([k, l]) => chip('data-starter', k, l, d.starter === k)).join('')}</div>
          <div class="field"><input id="evOpener" maxlength="300" value="${esc(d.opener)}" placeholder="İlk replik (ör. kapıyı açacak mısın yoksa burada mı bekleyeyim?)"></div>
        </div>

        <div class="card">
          <div class="sec-title" style="margin-top:0">🔒 Yazar notu <small>· sadece burada görünür</small></div>
          <textarea class="mo-area" id="evNote" rows="3" maxlength="1000" placeholder="Kendine hatırlatma, fikirler…">${esc(d.note)}</textarea>
        </div>

        <div class="card">
          <div class="sec-title" style="margin-top:0">👁️ Sohbette böyle görünecek</div>
          <div class="scene-card sc-hint mo-prev${evCls(d)}"${evStyle(d)}><div class="sc-ic">${esc(d.emojis || '📜')}</div><div class="sc-body"><small>📜 Olay · ${esc(d.title || 'Adsız')}${evPlace(d) ? ` · ${esc(evPlace(d).icon + ' ' + evPlace(d).name)}` : ''}</small><span id="evPrev">${preview()}</span></div></div>
        </div>

        <button class="btn primary block" id="evSave" style="margin-top:6px">${mine ? 'Kaydet' : ui.moReturn ? 'Kaydet ve senaryoya ekle' : 'Havuza ekle'}</button>
        ${mine && base.base ? '<button class="btn ghost block" id="evReset" style="margin-top:8px">↩️ Hazır haline dön</button>' : ''}
        ${mine ? '<button class="btn ghost block" id="evDel" style="margin-top:8px;color:#ff2d55">🗑️ Olayı sil</button>' : ''}
      </div>`;

    hashSelects(view);
    const live = () => { const p = $('#evPrev'); if (p) p.innerHTML = preview(); };
    const bindIn = (sel, k) => { $(sel).oninput = e => { d[k] = e.target.value; live(); }; };
    bindIn('#evDesc', 'desc');
    // sadece emojiler kalır, en fazla iki. Sayfayı yeniden çizmeden günceller (yoksa hemen ardından Kaydet'e basınca tıklama kaçıyordu)
    const look = () => {
      const s = $('.ev-sample'), p = $('.mo-prev');
      [s, p].forEach(el => { el.classList.toggle('has-color', !!evColor(d)); el.style.setProperty('--evc', evColor(d)); });
      s.textContent = `${d.emojis ? d.emojis + ' ' : ''}${d.title || 'Olay'}`;
      p.querySelector('.sc-ic').textContent = d.emojis || '📜';
    };
    $('#evEmo').oninput = e => { d.emojis = twoEmojis(e.target.value); look(); };
    $('#evEmo').onchange = e => { e.target.value = d.emojis; };
    $('#evColor').oninput = e => { d.color = e.target.value; look(); };
    $('#evColor').onchange = e => { d.color = e.target.value; look(); view.querySelectorAll('.ev-sw').forEach(b => b.classList.toggle('on', b.classList.contains('ev-custom'))); };
    $('#evCats').onclick = () => catSheet(draw);
    $('#evLevels').onclick = () => levelSheet(draw, isHex(d.color) ? d.color : '#ff5f5f');
    // 🎲 sonuçlar: yazarken sayfa yeniden çizilmez
    const sumEl = () => { const el = $('#ocSum'), s = pctSum(); if (el) { el.textContent = `Toplam %${s}${s < 100 ? ` · kalan %${100 - s}: sonuç yok` : s > 100 ? " · 100'ü geçmesin" : ''}`; el.classList.toggle('bad', s > 100); } };
    view.querySelectorAll('[data-oc]').forEach(i => i.oninput = () => { d.outcomes[+i.dataset.oc].text = i.value; });
    view.querySelectorAll('[data-sbt]').forEach(i => i.oninput = () => { d.subs[+i.dataset.sbt].title = i.value; });
    view.querySelectorAll('[data-sbx]').forEach(i => i.oninput = () => { d.subs[+i.dataset.sbx].text = i.value; });
    view.querySelectorAll('[data-sbe]').forEach(i => i.oninput = () => { d.subs[+i.dataset.sbe].emojis = i.value; });
    view.querySelectorAll('[data-sbc]').forEach(i => i.onchange = () => { d.subs[+i.dataset.sbc].color = i.value; draw(); });
    // canlılık kaydırıcısı sayfayı yeniden çizmeden örnek rengi günceller
    view.querySelectorAll('[data-sbv]').forEach(i => i.oninput = () => {
      const k = +i.dataset.sbv, s = d.subs[k], col = s.color || d.color;
      s.vivid = +i.value;
      view.querySelector(`[data-sbvv="${k}"]`).textContent = `%${i.value}`;
      const sm = view.querySelector(`[data-sbs="${k}"]`);
      if (sm && isHex(col)) sm.style.background = vividHex(col, +i.value);
    });
    view.querySelectorAll('[data-sbv]').forEach(i => i.onchange = () => draw());
    view.querySelectorAll('[data-op]').forEach(i => i.oninput = () => { d.outcomes[+i.dataset.op].pct = Math.max(0, Math.min(100, +i.value || 0)); sumEl(); });
    view.querySelectorAll('[data-on]').forEach(i => i.onchange = () => { d.outcomes[+i.dataset.on].next = i.value; });
    view.querySelectorAll('[data-ck]').forEach(i => i.onchange = () => { d.outcomes[+i.dataset.ck]._ck = i.value; draw(); });
    // ⚡ olunca etkisi: seçip Ekle'ye basmadan kaydedersen de eklenir
    const onNow = () => ({ sel: ($('[data-onsel]') || {}).value, dl: +($('[data-ondl]') || {}).value || 0 });
    const addOnFx = (pd = onNow()) => {
      d._onPend = null;
      if (!pd.sel) return;
      if (pd.sel.includes('|')) d.onEffects.push({ p: pd.sel.split('|')[0], d: pd.sel.endsWith('|1') ? 1 : -1 });
      else if (pd.dl) d.onEffects.push({ p: pd.sel, d: pd.dl });
    };
    view.querySelectorAll('[data-onsel], [data-ondl]').forEach(i => i.addEventListener(i.tagName === 'SELECT' ? 'change' : 'input', () => { d._onPend = onNow(); }));
    // parametreyi seçip "📈 Ekle"ye basmadan kaydedersen de eklenir
    view.querySelectorAll('[data-epar], [data-edel]').forEach(i => i.addEventListener(i.tagName === 'SELECT' ? 'change' : 'input', () => {
      const k = i.dataset.epar || i.dataset.edel;
      d.outcomes[+k]._pend = { sel: view.querySelector(`[data-epar="${k}"]`).value, dl: +view.querySelector(`[data-edel="${k}"]`).value || 0 };
    }));
    bindIn('#evTitle', 'title'); bindIn('#evText', 'text'); bindIn('#evOpener', 'opener'); bindIn('#evNote', 'note'); bindIn('#evWhen', 'when');
    $('#evPlace').onchange = e => { d.place = e.target.value; draw(); };
    const tagIn = view.querySelector('.mo-evtagin');
    tagIn.onkeydown = e => {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      const v = tagIn.value.trim();
      const t = v && (allEvTags().find(x => x.toLocaleLowerCase('tr') === v.toLocaleLowerCase('tr')) || v);
      if (t && !d.tags.includes(t)) { keepTag('evTagList', t); save(); d.tags.push(t); draw(); view.querySelector('.mo-evtagin').focus(); }
    };
    const mixIn = view.querySelector('.mo-mixin');
    mixIn.onkeydown = e => {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      const v = mixIn.value.trim();
      if (v && !d.mix.includes(v)) { d.mix.push(v); draw(); view.querySelector('.mo-mixin').focus(); }
    };
    view.querySelectorAll('[data-step]').forEach(inp => inp.oninput = () => { d.steps[+inp.dataset.step] = inp.value; live(); });
    $('#evBack').onclick = () => { ui.evDraft = null; };
    view.onclick = e => {
      const b = e.target.closest('button');
      if (!b) return;
      const ds = b.dataset;
      if (ds.cat) { d.cat = ds.cat; return draw(); }
      if ('ecolor' in ds) { d.color = ds.ecolor; return draw(); }
      if (b.id === 'evOut') { d.outcomes.push({ id: Store.uid(), text: '', pct: Math.max(0, 100 - pctSum()), next: '' }); draw(); const ins = view.querySelectorAll('[data-oc]'); ins[ins.length - 1].focus(); return; }
      if ('orm' in ds) { d.outcomes.splice(+b.closest('[data-oi]').dataset.oi, 1); return draw(); }
      if (ds.odup != null) { const cp = JSON.parse(JSON.stringify(d.outcomes[+ds.odup])); cp.id = Store.uid(); delete cp.def; d.outcomes.splice(+ds.odup + 1, 0, cp); return draw(); }
      if (ds.ocopy != null) { ui.ocClip = JSON.parse(JSON.stringify(d.outcomes[+ds.ocopy])); delete ui.ocClip.def; notify('Sonuç kopyalandı · başka bir olayda 📥 Yapıştır', '📋'); return draw(); }
      if (b.id === 'evPaste' && ui.ocClip) { d.outcomes.push({ ...JSON.parse(JSON.stringify(ui.ocClip)), id: Store.uid() }); return draw(); }
      if (b.id === 'evSub') { d.subs.push({ id: Store.uid(), title: '', text: '' }); draw(); const ins = view.querySelectorAll('[data-sbt]'); ins[ins.length - 1].focus(); return; }
      if ('sbrm' in ds) { const s = d.subs.splice(+b.closest('[data-sbi]').dataset.sbi, 1)[0]; if (s && d.sub === s.id) d.sub = ''; return draw(); }
      if ('sbdef' in ds) { d.sub = ds.sbdef; return draw(); }
      if (ds.onrm != null) { d.onEffects.splice(+ds.onrm, 1); return draw(); }
      if ('onadd' in ds) { addOnFx(); return draw(); }
      if ('sbcol' in ds) { d.subs[+b.closest('[data-sbi]').dataset.sbi].color = ds.sbcol; return draw(); }
      if ('sblvc' in ds) { const s = d.subs[+b.closest('[data-sbi]').dataset.sbi]; s.level = ds.sblvc; delete s.vivid; return draw(); }
      if ('sbauto' in ds) { delete d.subs[+b.closest('[data-sbi]').dataset.sbi].vivid; return draw(); }
      if (ds.eadd != null) {
        const o = d.outcomes[+ds.eadd], sel = view.querySelector(`[data-epar="${ds.eadd}"]`).value, dl = +view.querySelector(`[data-edel="${ds.eadd}"]`).value || 0;
        // 🔘 aç/kapa: "f:hamile|1" → Evet, "|0" → Hayır
        if (sel.includes('|')) (o.effects = o.effects || []).push({ p: sel.split('|')[0], d: sel.endsWith('|1') ? 1 : -1 });
        else if (dl) (o.effects = o.effects || []).push({ p: sel, d: dl });
        delete o._pend;
        return draw();
      }
      if (ds.erm) { const [i, j] = ds.erm.split(':').map(Number); d.outcomes[i].effects.splice(j, 1); return draw(); }
      if (ds.odef != null) { const i = +ds.odef, on = !d.outcomes[i].def; d.outcomes.forEach(o => { delete o.def; }); if (on) d.outcomes[i].def = true; return draw(); }
      if (ds.crm) { const [i, j] = ds.crm.split(':').map(Number); d.outcomes[i].conds.splice(j, 1); return draw(); }
      if (ds.cadd != null) {
        const i = ds.cadd, o = d.outcomes[+i], k = o._ck || 'not', q = s => view.querySelector(`[${s}="${i}"]`);
        const cd = k === 'p' ? { k, p: q('data-cp').value, op: q('data-cop').value, v: +q('data-cv').value || 0 }
          : k === 'b' ? { k, p: q('data-cb').value, v: q('data-cbv').value === '1' } : { k, ev: (q('data-cev') || {}).value };
        if ((k === 'had' || k === 'not') && !cd.ev) return;
        (o.conds = o.conds || []).push(cd);
        return draw();
      }
      if (ds.epart) { d.part = d.part === ds.epart ? '' : ds.epart; return draw(); }
      if (ds.etag) { d.tags = d.tags.includes(ds.etag) ? d.tags.filter(t => t !== ds.etag) : [...d.tags, ds.etag]; return draw(); }
      if (ds.mixrm != null) { d.mix.splice(+ds.mixrm, 1); return draw(); }
      if ('mixadd' in ds) return poolPicker({ title: '🧩 Eklemeler', skip: [...d.mix, d.title] }, evs => { evs.forEach(x => { if (!d.mix.includes(x.title)) d.mix.push(x.title); }); draw(); });
      if (ds.tone) { d.tones = d.tones.includes(ds.tone) ? d.tones.filter(t => t !== ds.tone) : [...d.tones, ds.tone]; return draw(); }
      if ('starter' in ds) { d.starter = ds.starter; return draw(); }
      if (b.id === 'evStep') { d.steps.push(''); draw(); const ins = view.querySelectorAll('[data-step]'); ins[ins.length - 1].focus(); return; }
      const row = b.closest('[data-si]');
      if (row) {
        const i = +row.dataset.si;
        if ('srm' in ds) d.steps.splice(i, 1);
        if ('sup' in ds) [d.steps[i - 1], d.steps[i]] = [d.steps[i], d.steps[i - 1]];
        return draw();
      }
    };
    $('#evSave').onclick = () => {
      if (d._onPend) addOnFx(d._onPend);
      d.outcomes.forEach(o => {
        const p = o._pend;
        if (!p || !p.sel) return;
        if (p.sel.includes('|')) (o.effects = o.effects || []).push({ p: p.sel.split('|')[0], d: p.sel.endsWith('|1') ? 1 : -1 });
        else if (p.dl) (o.effects = o.effects || []).push({ p: p.sel, d: p.dl });
        delete o._pend;
      });
      const data = { title: d.title.trim(), cat: d.cat, text: d.text.trim(), steps: d.steps.map(s => s.trim()).filter(Boolean),
        opener: d.opener.trim(), starter: d.starter, tones: d.tones, note: d.note.trim(), part: d.part, when: (d.when || '').trim(), place: d.place, mix: d.mix, tags: d.tags, desc: d.desc.trim(), color: isHex(d.color) ? d.color : '', emojis: twoEmojis(d.emojis), level: '',
        outcomes: d.outcomes.map(o => ({ id: o.id || Store.uid(), text: String(o.text || '').trim(), pct: +o.pct || 0, next: o.next || '', ...((o.effects || []).length ? { effects: o.effects } : {}), ...((o.conds || []).length ? { conds: o.conds } : {}), ...(o.def ? { def: true } : {}) })).filter(o => o.text || o.next || o.effects),
        subs: d.subs.map(s => ({ id: s.id || Store.uid(), title: String(s.title || '').trim(), text: String(s.text || '').trim(),
          ...(isHex(s.color) ? { color: s.color } : {}), ...(twoEmojis(s.emojis) ? { emojis: twoEmojis(s.emojis) } : {}),
          ...(s.level ? { level: s.level } : {}), ...(s.vivid != null && s.vivid !== '' ? { vivid: +s.vivid } : {}) })).filter(s => s.title) };
      data.sub = data.subs.some(s => s.id === d.sub) ? d.sub : '';
      data.onEffects = d.onEffects;
      if (data.outcomes.reduce((n, o) => n + o.pct, 0) > 100) { notify("Sonuçların toplamı %100'ü geçmesin", '🎲'); return; }
      if (!data.title && !data.text && !data.mix.length) { notify('Bir başlık, olay ya da ekleme yaz', '✍️'); return; }
      data.title = data.title || (data.mix.length ? data.mix.join(' + ') : data.text.replace(/\{\w+\}/g, '').trim().slice(0, 30));
      let saved;
      if (mine) saved = Object.assign(MO().events.find(x => x.id === base.id), data);
      else {
        saved = { id: Store.uid(), ...data };
        if (base && base.builtin) saved.base = base.id;
        MO().events.push(saved);
      }
      const sc = ui.moReturn && MO().scenarios.find(s => s.id === ui.moReturn);
      if (sc && !mine) sc.events.push(evCopy(saved));
      save();
      ui.evDraft = null;
      notify(sc && !mine ? 'Olay kaydedildi ve senaryoya eklendi' : 'Olay kaydedildi', '🎬');
      location.hash = sc ? `#/monia/${sc.id}/olaylar` : ui.moBack || '#/monia';
    };
    $('#evSaveTop').onclick = () => $('#evSave').click();
    const del = $('#evDel'), reset = $('#evReset');
    const remove = msg => () => {
      if (!confirm(msg)) return;
      MO().events = MO().events.filter(x => x.id !== base.id);
      save(); ui.evDraft = null; location.hash = back;
    };
    if (del) del.onclick = remove('Bu olay silinsin mi? (Senaryolardaki kopyaları kalır)');
    if (reset) reset.onclick = remove('Detaylı hali silinip hazır olay geri gelsin mi?');
  }

  // 🗂️ Olay kategorilerini yönet: hazırların adı / simgesi değişir, yenileri eklenir / silinir (olayları "Kalıplarım"a geçer)
  // Pencerenin üstüne sabit bir "Kaydet" çubuğu koyar (aşağıdaki kaydet düğmesiyle aynı işi yapar)
  function topSave(sh, fn, label = '💾 Kaydet') {
    const bar = document.createElement('div');
    bar.className = 'top-save';
    bar.innerHTML = `<button type="button" class="btn primary sm">${label}</button>`;
    sh.el.insertBefore(bar, sh.el.firstChild);
    bar.firstChild.onclick = fn;
  }

  // 🗂️ Kategoriler paneli (#/monia/kategoriler): kategoriler ilk etiketlerine göre gruplu görünür.
  // Etiket ekleme / silme, yeni kategori ve silme hemen kaydedilir; ad ve simge 💾 Kaydet ile.
  const catGroups = cats => {
    const out = [];
    cats.forEach(c => {
      const k = (c.tags || [])[0] || '';
      let g = out.find(x => x.tag === k);
      if (!g) out.push(g = { tag: k, cats: [] });
      g.cats.push(c);
    });
    return out.sort((a, b) => !a.tag - !b.tag);
  };
  const allCatTags = () => [...new Set(moCats().flatMap(c => c.tags || []))];
  function catSheet() {
    ui.catReturn = location.hash || '#/monia';
    location.hash = '#/monia/kategoriler';
  }
  function renderCatPage() {
    const base = [...MD.cats, MINE];
    const back = ui.catReturn && ui.catReturn !== '#/monia/kategoriler' ? ui.catReturn : '#/monia';
    const row = c => `<div class="cat-row" data-cid="${esc(c.id)}">
      <span class="cat-mv"><button type="button" data-catup aria-label="Yukarı">▲</button><button type="button" data-catdown aria-label="Aşağı">▼</button></span>
      <input class="cat-ic" maxlength="4" value="${esc(c.icon)}"><input class="cat-lb" maxlength="30" value="${esc(c.label)}">
      ${base.some(b => b.id === c.id) ? '<small>hazır</small>' : '<button type="button" class="icon-btn" data-catdel aria-label="Sil">🗑️</button>'}
      <div class="cat-tags">${(c.tags || []).map(t => `<button type="button" class="chip mo-pick on" data-tagrm="${esc(t)}" title="Kaldır">🏷️ ${esc(t)} ✕</button>`).join('')}
        <input class="cat-tgin" maxlength="24" list="catTagList" placeholder="+ etiket, Enter"></div>
      <small class="cat-n">${poolOf(c).length} olay</small></div>`;
    view.innerHTML = `
      <div class="page-pad narrow monia">
        ${pageHero('kategoriler', '🗂️', 'Kategoriler', [`${moCats().length} kategori`, `${allCatTags().length} etiket`, `${allEvents().length} olay`], '', { back })}
        <div class="mo-top sticky pg-bar"><button type="button" class="btn primary sm" id="catSave">💾 Kaydet</button></div>
        <div class="about card">Adını, simgesini, 🏷️ etiketlerini ve ▲▼ ile sırasını değiştir. Kategoriler <b>ilk etiketlerine göre</b> gruplanır. Sistem kaydı açıksa bunlar da <b>js/data/system.js</b>'e yazılır.</div>
        <datalist id="catTagList">${[...new Set([EVENT_TAG, ...allCatTags()])].map(t => `<option value="${esc(t)}">`).join('')}</datalist>
        ${catGroups(moCats()).map(g => `<div class="card cat-sec">
          <div class="mo-cat-head">${g.tag ? `🏷️ ${esc(g.tag)}` : '📂 Etiketsiz'} <small>${g.cats.length}</small></div>
          <div class="cat-list">${g.cats.map(row).join('')}</div></div>`).join('')}
        <div class="card cat-sec">
          <div class="mo-cat-head">➕ Yeni kategori</div>
          <div class="pl-own"><input id="catNewIc" maxlength="4" placeholder="🗂️"><input id="catNewLb" maxlength="30" placeholder="ör. Ofis olayları"></div>
          <input id="catNewTg" maxlength="60" list="catTagList" placeholder="🏷️ etiketler (virgülle, ör. ${EVENT_TAG})" style="margin-top:8px;width:100%">
          <button type="button" class="btn ghost block" id="catAdd" style="margin-top:8px">Ekle</button>
        </div>
      </div>`;
    const el = view;
    const draw = (focusId) => {
      const y = window.scrollY;
      renderCatPage();
      window.scrollTo(0, y);
      const inp = focusId && view.querySelector(`.cat-row[data-cid="${CSS.escape(focusId)}"] .cat-tgin`);
      if (inp) inp.focus();
    };
    const apply = () => {
      const mo = MO();
      mo.cats = mo.cats || []; mo.catEdits = mo.catEdits || {};
      el.querySelectorAll('.cat-row').forEach(r => {
        const id = r.dataset.cid, icon = r.querySelector('.cat-ic').value.trim() || '🗂️', label = r.querySelector('.cat-lb').value.trim() || 'Adsız';
        const pending = r.querySelector('.cat-tgin').value.split(',').map(t => t.trim());
        const tags = [...new Set([...[...r.querySelectorAll('[data-tagrm]')].map(b => b.dataset.tagrm), ...pending].filter(Boolean))];
        const own = mo.cats.find(c => c.id === id), orig = base.find(c => c.id === id);
        if (own) Object.assign(own, { icon, label, tags });
        else if (orig) {
          if (icon === orig.icon && label === orig.label && tags.join('|') === (orig.tags || []).join('|')) delete mo.catEdits[id];
          else mo.catEdits[id] = { icon, label, tags };
        }
      });
      mo.catOrder = [...el.querySelectorAll('.cat-row')].map(r => r.dataset.cid);
    };
    el.querySelectorAll('.cat-tgin').forEach(inp => inp.onkeydown = e => {
      if (e.key !== 'Enter' && e.key !== ',') return;
      e.preventDefault();
      if (!inp.value.trim()) return;
      apply(); save(); draw(inp.closest('.cat-row').dataset.cid);
    });
    el.onclick = e => {
      const mv = e.target.closest('[data-catup], [data-catdown]');
      if (mv) {
        const r = mv.closest('.cat-row');
        if ('catup' in mv.dataset && r.previousElementSibling) r.parentNode.insertBefore(r, r.previousElementSibling);
        if ('catdown' in mv.dataset && r.nextElementSibling) r.parentNode.insertBefore(r.nextElementSibling, r);
        return;
      }
      const rm = e.target.closest('[data-tagrm]');
      if (rm) { const cid = rm.closest('.cat-row').dataset.cid; rm.remove(); apply(); save(); draw(cid); return; }
      if (e.target.closest('#catAdd')) {
        const label = el.querySelector('#catNewLb').value.trim();
        if (!label) { notify('Kategoriye bir ad ver', '🗂️'); return; }
        apply();
        const tags = [...new Set(el.querySelector('#catNewTg').value.split(',').map(t => t.trim()).filter(Boolean))];
        MO().cats.push({ id: 'c:' + Store.uid(), icon: el.querySelector('#catNewIc').value.trim() || '🗂️', label, tags });
        save(); draw();
        return;
      }
      const del = e.target.closest('[data-catdel]');
      if (del) {
        const id = del.closest('.cat-row').dataset.cid, n = MO().events.filter(x => x.cat === id).length;
        if (!confirm(`Kategori silinsin mi?${n ? ` İçindeki ${n} olay "Kalıplarım"a geçer.` : ''}`)) return;
        apply();
        MO().cats = MO().cats.filter(c => c.id !== id);
        MO().events.forEach(x => { if (x.cat === id) x.cat = 'mine'; });
        save(); draw();
        return;
      }
      if (e.target.closest('#catSave')) { apply(); save(); notify('Kategoriler kaydedildi', '🗂️'); location.hash = back; }
    };
  }

  // 🧺 Olay grupları: birden çok olay tek grupta; senaryoya grup eklenince içindeki olayların hepsi gelir
  const evGroups = () => MO().evGroups = MO().evGroups || [];
  const groupEvents = g => (g.items || []).map(id => allEvents().find(x => x.id === id)).filter(Boolean);
  function evGroupSheet(g, done, items) {
    const cur = g ? { ...g, items: [...(g.items || [])] } : { id: 'g:' + Store.uid(), title: '', emojis: '', items: items || [] };
    const sh = sheet(`
      <div class="sheet-grip"></div>
      <h3>🧺 ${g ? 'Olay grubunu düzenle' : 'Yeni olay grubu'}</h3>
      <div class="pl-own"><input id="egEmo" maxlength="16" placeholder="🧺" value="${esc(cur.emojis || '')}"><input id="egTitle" maxlength="40" placeholder="Grubun adı (ör. Ön sevişme seti)" value="${esc(cur.title)}"></div>
      <div class="sec-title">Gruptaki olaylar <small id="egCount"></small></div>
      <div class="mo-chips" id="egItems"></div>
      <button type="button" class="btn ghost sm" id="egAdd" style="margin-top:8px">➕ Olay ekle</button>
      <button class="btn primary block" id="egSave" style="margin-top:14px">Kaydet</button>
      ${g ? '<button class="btn ghost block" id="egDel" style="margin-top:8px;color:#ff2d55">🗑️ Grubu sil</button>' : ''}`, 'light');
    const el = sh.el;
    const drawItems = () => {
      const evs = groupEvents(cur);
      el.querySelector('#egItems').innerHTML = evs.map(e => `<span class="mo-chip on${evCls(e)}"${evStyle(e)}>${evEmo(e)}${esc(e.title)}<button type="button" data-egrm="${esc(e.id)}" aria-label="Çıkar">✕</button></span>`).join('') || '<small class="mo-empty">Henüz olay yok</small>';
      el.querySelector('#egCount').textContent = `(${evs.length})`;
    };
    drawItems();
    topSave(sh, () => el.querySelector('#egSave').click());
    el.onclick = e => {
      const rm = e.target.closest('[data-egrm]');
      if (rm) { cur.items = cur.items.filter(id => id !== rm.dataset.egrm); drawItems(); return; }
      if (e.target.closest('#egAdd')) { poolPicker({ title: '🧺 Gruba olay ekle', skip: groupEvents(cur).map(x => x.title), noGroups: true }, evs => { evs.forEach(x => { if (!cur.items.includes(x.id)) cur.items.push(x.id); }); drawItems(); }); return; }
      if (e.target.closest('#egDel')) {
        if (!confirm('Bu grup silinsin mi? (İçindeki olaylar havuzda kalır)')) return;
        MO().evGroups = evGroups().filter(x => x.id !== cur.id); save(); sh.close(); if (done) done(); return;
      }
      if (!e.target.closest('#egSave')) return;
      cur.title = el.querySelector('#egTitle').value.trim();
      cur.emojis = twoEmojis(el.querySelector('#egEmo').value);
      if (!cur.title) { notify('Gruba bir ad ver', '🧺'); return; }
      if (!cur.items.length) { notify('Gruba en az bir olay ekle', '🧺'); return; }
      const i = evGroups().findIndex(x => x.id === cur.id);
      if (i >= 0) evGroups()[i] = cur; else evGroups().push(cur);
      save(); sh.close(); notify('Olay grubu kaydedildi', '🧺'); if (done) done();
    };
  }

  // 📶 Olay dereceleri: ad, canlılık (renk ne kadar canlı) ve sıra (düşükten yükseğe)
  function levelSheet(done, sample = '#ff5f5f') {
    const row = l => `<div class="lv-row" data-lid="${esc(l.id)}">
      <span class="cat-mv"><button type="button" data-lvup aria-label="Yukarı">▲</button><button type="button" data-lvdown aria-label="Aşağı">▼</button></span>
      <input class="lv-lb" maxlength="24" value="${esc(l.label)}">
      <span class="lv-sw" style="background:${vividHex(sample, l.vivid)}"></span>
      <input class="lv-vv" type="range" min="0" max="100" step="5" value="${+l.vivid || 0}" aria-label="Canlılık">
      <button type="button" class="icon-btn" data-lvdel aria-label="Sil">🗑️</button></div>`;
    const sh = sheet(`
      <div class="sheet-grip"></div>
      <h3>📶 Olay dereceleri</h3>
      <div class="about" style="margin-bottom:10px">Düşükten yükseğe sırala. Kaydırıcı rengin canlılığı: sağa doğru daha canlı, sola doğru daha sönük. Olayın rengi seçtiğin dereceye göre değişir.</div>
      <div class="lv-list">${evLevels().map(row).join('')}</div>
      <div class="pl-own" style="margin-top:10px"><input id="lvNew" maxlength="24" placeholder="Yeni derece (ör. Extreme)"><button type="button" class="btn ghost sm" id="lvAdd">Ekle</button></div>
      <button class="btn ghost block" id="lvReset" style="margin-top:10px">↩️ Hazır derecelere dön</button>
      <button class="btn primary block" id="lvSave" style="margin-top:8px">Kaydet</button>`, 'light');
    const el = sh.el, list = el.querySelector('.lv-list');
    const read = () => [...el.querySelectorAll('.lv-row')].map(r => ({ id: r.dataset.lid, label: r.querySelector('.lv-lb').value.trim() || 'Derece', vivid: +r.querySelector('.lv-vv').value }));
    topSave(sh, () => el.querySelector('#lvSave').click());
    el.oninput = e => { const r = e.target.closest('.lv-row'); if (r && e.target.classList.contains('lv-vv')) r.querySelector('.lv-sw').style.background = vividHex(sample, e.target.value); };
    el.onclick = e => {
      const r = e.target.closest('.lv-row'), ds = (e.target.closest('button') || {}).dataset || {};
      if (r && 'lvup' in ds && r.previousElementSibling) return list.insertBefore(r, r.previousElementSibling);
      if (r && 'lvdown' in ds && r.nextElementSibling) return list.insertBefore(r.nextElementSibling, r);
      if (r && 'lvdel' in ds) { if (confirm('Bu derece silinsin mi? (Bu derecedeki olayların derecesi boş kalır)')) r.remove(); return; }
      if (e.target.closest('#lvAdd')) {
        const label = el.querySelector('#lvNew').value.trim();
        if (!label) return;
        list.insertAdjacentHTML('beforeend', row({ id: 'l:' + Store.uid(), label, vivid: 100 }));
        el.querySelector('#lvNew').value = '';
        return;
      }
      if (e.target.closest('#lvReset')) { if (!confirm('Hazır derecelere dönülsün mü?')) return; delete MO().levels; save(); sh.close(); levelSheet(done, sample); return; }
      if (e.target.closest('#lvSave')) { MO().levels = read(); save(); sh.close(); notify('Dereceler kaydedildi', '📶'); if (done) done(); }
    };
  }

  // Havuzdan çoklu seçim. opts.merge: "tek satırda birleştir" seçeneği; cb(seçilen olaylar, birleştirilsin mi)
  // 🕘 son kullanılan olaylar (önerilen): MO().recent = olay id'leri, en yenisi başta
  const RECENT_MAX = 12;
  const recentIds = () => MO().recent || [];
  function useEvents(ids) {
    const r = [...new Set([...ids.filter(Boolean), ...recentIds()])].slice(0, RECENT_MAX);
    MO().recent = r;
  }
  const recentEvents = () => { const pool = allEvents(); return recentIds().map(id => pool.find(e => e.id === id)).filter(Boolean); };
  const catOfEv = e => { tickGet('moCats', moCats0, catSig()); return catMemo.byId.get(e.cat || 'mine') || MINE; };

  /* # ile olay ara: başlık ve alt derece adlarında; başta geçenler, sonra 🕘 son kullanılanlar ve "event" etiketli kategoriler öne çıkar.
   * Dönüş: [{ e, sub }] (sub: alt derecenin id'si ya da undefined) */
  function evSearch(q, opts = {}) {
    const n = s => lower(s).trim(), qq = n(q), rec = recentIds(), top = new Set(tagCats(CHAT_TOP_TAG).map(c => c.id));
    const pool = allEvents().filter(e => (!opts.cats || opts.cats.includes(e.cat || 'mine')) && !(opts.skip || []).includes(e.title) && !(opts.hide && opts.hide(e)));
    const rank = t => { const s = n(t); return !qq ? 3 : s.startsWith(qq) ? 0 : s.split(/\s+/).some(w => w.startsWith(qq)) ? 1 : s.includes(qq) ? 2 : -1; };
    const out = [];
    pool.forEach(e => {
      const r = rank(e.title), bonus = (rec.includes(e.id) ? -0.5 + rec.indexOf(e.id) / 100 : 0) + (top.has(e.cat) ? 0 : 0.2);
      if (r >= 0) out.push({ e, score: r + bonus });
      if (!qq || opts.noSubs) return;
      (e.subs || []).filter(s => s.title).forEach(s => { const rs = rank(s.title); if (rs >= 0) out.push({ e, sub: s.id, score: rs + bonus + 0.1 }); });
    });
    return out.sort((a, b) => a.score - b.score || a.e.title.localeCompare(b.e.title, 'tr'));
  }
  // 🎬 # ile sahne ara (ad / id; "sahne" yazınca hepsi): seçince açılış olayı gelir, sahneyi o açar
  // ⚡ arama dizini (sahneler + 💞 seanslar): ad, kelimeler, kategori kelimeleri ve açılış olayı bir kez hazırlanır;
  // sahne / kategori / olay sayısı ya da hesabın cinsiyeti (sceneHide) değişince yeniden kurulur. Her tuşta sadece karşılaştırma
  let scIdxM = null, scIdxK = '';
  function scIdx() {
    const k = `${(Stories.SCENES || []).length}:${(Stories.SCENE_CATS || []).length}:${allEvents().length}:${meG()}`;
    if (scIdxM && scIdxK === k) return scIdxM;
    const SC = Stories.sceneGroups ? Stories.sceneGroups().flatMap(g => g.ss) : (Stories.SCENES || []), cats = new Map();
    (Stories.SCENE_CATS || []).forEach(c => c.ids.forEach(id => { if (!cats.has(id)) cats.set(id, c); }));
    const ent = (s, t, w, cw, kw, id, b) => ({ s, e: evByT(s.open), t, w, cw, kw, id, b });
    scIdxM = [...SC.map(s => { const t = lowTr(s.name); return ent(s, t, t.split(/\s+/), lowTr((cats.get(s.id) || {}).name || '').split(/[\s&]+/).filter(Boolean), 'sahne', s.id, -0.3); }),
      ...seansAll().map(s => { const t = lowTr(s.name); return ent(s, t, t.split(/[\s/():]+/), lowTr((SN_GROUPS.find(g => g[0] === s.g) || [])[2] || '').split(/\s+/).filter(Boolean), 'seans', s.t.id, -0.25); })].filter(x => x.e);
    scIdxK = k;
    return scIdxM;
  }
  function scSearch(q, hide) {
    const qq = lowTr(q);
    if (!qq) return [];
    const out = [];
    scIdx().forEach(x => {
      const r = x.t.startsWith(qq) ? 0 : x.w.some(w => w.startsWith(qq)) ? 1 : x.t.includes(qq) || x.id.startsWith(qq) ? 2 : qq.length >= 3 && x.kw.startsWith(qq) ? 1.5 : qq.length >= 2 && x.cw.some(w => w.startsWith(qq)) ? 2.5 : -1;
      if (r >= 0 && !(hide && hide(x.e))) out.push({ e: x.e, sc: x.s, score: r + x.b });
    });
    return out;
  }
  /* Yazarken üstte benzer olaylar (IDE gibi): ↑↓ seç, Enter / Tab ekle, Esc kapat.
   * opts.whole: kutunun tamamı aranır ("#" isteğe bağlı); yoksa imleçten önceki "#kelime" aranır ve seçince yazıdan silinir.
   * onPick(olay, altDereceId) */
  function hashSuggest(input, onPick, opts = {}) {
    let pop = null, items = [], cur = 0;
    const query = () => {
      const pos = input.selectionStart == null ? input.value.length : input.selectionStart, v = input.value.slice(0, pos);
      if (opts.whole) return { q: v.replace(/^#/, ''), from: 0, to: input.value.length };
      const m = v.match(/(?:^|\s)#([^#\n]*)$/);
      return m ? { q: m[1], from: pos - m[1].length - 1, to: pos } : null;
    };
    const close = () => { if (pop) pop.remove(); pop = null; items = []; };
    const pick = it => {
      const qq = query();
      if (qq) input.value = (input.value.slice(0, qq.from) + input.value.slice(qq.to)).replace(/\s{2,}/g, ' ').replace(/^\s+/, '');
      close();
      // 🎬💞 sahne / seans sonucu: açılış yazılınca tam bu sahne (aynı açılışlı başkası değil) ya da seans başlar
      if (it.sc) seansGo(it.sc.id);
      onPick(it.e, it.sub);
    };
    const show = () => {
      const qq = query();
      if (!qq || (opts.whole && !qq.q.trim() && !input.value.startsWith('#'))) return close();
      items = (opts.scenes ? [...scSearch(qq.q, opts.hide), ...evSearch(qq.q, opts)].sort((a, b) => a.score - b.score) : evSearch(qq.q, opts)).slice(0, 8);
      if (!items.length) return close();
      cur = Math.max(0, Math.min(cur, items.length - 1));
      if (!pop) {
        pop = document.createElement('div');
        pop.className = 'hs-pop';
        document.body.appendChild(pop);
        pop.onmousedown = ev => ev.preventDefault(); // kutu odağını kaybetmesin
        pop.onclick = ev => { const b = ev.target.closest('[data-hs]'); if (b) pick(items[+b.dataset.hs]); };
      }
      const rec = recentIds();
      pop.innerHTML = `<div class="hs-head">📜 Olaylar <small>↑↓ · Enter</small></div>` + items.map((it, i) => {
        if (it.sc) return `<button type="button" class="hs-it${i === cur ? ' on' : ''}${evCls(it.e)} ${it.sc.seans ? 'ch-sn' : 'ch-sc'}"${evStyle(it.e)} data-hs="${i}">
          <span class="hs-t">${it.sc.seans ? '💞' : '🎬'} ${it.sc.icon} ${esc(it.sc.name)}<small> · ${esc(it.e.title)}</small></span>
          <small class="hs-c">${it.sc.seans ? (g => `💞 ${g[1]} ${esc(g[2])}`)(SN_GROUPS.find(g => g[0] === it.sc.g) || SN_GROUPS[0]) : (c => `🎬 ${c.icon} ${esc(c.name)}`)(Stories.sceneCat ? Stories.sceneCat(it.sc.id) : { icon: '', name: 'Sahne' })}</small></button>`;
        const look = it.sub ? withSub(it.e, it.sub) : it.e, c = catOfEv(it.e);
        return `<button type="button" class="hs-it${i === cur ? ' on' : ''}${evCls(look)}"${evStyle(look)} data-hs="${i}">
          <span class="hs-t">${evEmo(look)}${esc(look.title)}${it.sub ? `<small> · ${esc(it.e.title)}</small>` : ''}</span>
          <small class="hs-c">${rec.includes(it.e.id) ? '🕘 ' : ''}${c.icon} ${esc(c.label)}</small></button>`;
      }).join('');
      const r = input.getBoundingClientRect(), w = Math.min(window.innerWidth - 16, Math.max(r.width, 260));
      pop.style.width = `${w}px`;
      pop.style.left = `${Math.max(8, Math.min(r.left, window.innerWidth - w - 8))}px`;
      // yer varsa kutunun üstünde, yoksa altında
      if (r.top > 220) { pop.style.top = ''; pop.style.bottom = `${window.innerHeight - r.top + 6}px`; }
      else { pop.style.bottom = ''; pop.style.top = `${r.bottom + 6}px`; }
      const on = pop.querySelector('.hs-it.on');
      if (on) on.scrollIntoView({ block: 'nearest' });
    };
    input.addEventListener('input', () => { cur = 0; show(); });
    input.addEventListener('keydown', ev => {
      if (!pop) return;
      if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') { ev.preventDefault(); cur = (cur + (ev.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length; show(); }
      else if (ev.key === 'Enter' || ev.key === 'Tab') { ev.preventDefault(); ev.stopImmediatePropagation(); pick(items[cur]); }
      else if (ev.key === 'Escape') { ev.preventDefault(); ev.stopImmediatePropagation(); close(); }
    }, true);
    input.addEventListener('blur', () => setTimeout(close, 150));
    window.addEventListener('hashchange', close);
  }
  // olay seçim kutularının (select) önüne "# ara" kutusu: seçince kutuda o olay seçilir
  function hashSelects(root) {
    root.querySelectorAll('select.cond-ev, select.cs-nx, select.oc-next, select.tr-ev').forEach(s => {
      if (s.previousElementSibling && s.previousElementSibling.classList.contains('hs-in')) return;
      const inp = document.createElement('input');
      inp.className = 'hs-in';
      inp.placeholder = '# ara';
      inp.autocomplete = 'off';
      s.before(inp);
      hashSuggest(inp, e => {
        if (![...s.options].some(o => o.value === e.id)) { notify('Bu olay burada seçilemez', '📜'); return; }
        s.value = e.id;
        s.dispatchEvent(new Event('change', { bubbles: true }));
        inp.value = '';
      }, { whole: true, noSubs: true });
    });
  }

  // 🪜 olay seçicinin aşama sekmeleri: [anahtar, simge, ad, kategori adları (küçük harf)]; listede olmayan kategoriler sadece 📚 Tümü'de
  const PK_STAGES = [
    ['gun', '☕', 'Gündelik', ['daily life']],
    ['ick', '🍷', 'Drinks', ['drinks']],
    ['isin', '💋', 'Isınma', ['foreplay', 'massage', 'protection']],
    ['soy', '👗', 'Soyunma', ['undress']],
    ['on', '👅', 'Ön sevişme', ['eat', 'outercourse', 'squeeze', 'pregnancy foreplay', 'after birth', 'nurturing foreplay', 'pee rubbing', 'held pee rubbing', 'held titfuck pee', 'licking', 'biting', 'her licks and bites', 'dick slap', 'dick touch', 'slurping', 'plug play', 'toy play', 'hand grab', 'hand spank', 'hair wrap', 'sleep foreplay', 'donor room', 'fetish play', 'foot play', 'lingerie play', 'limb rubbing', 'hug rubbing', 'belly dance show']],
    ['sut', '🍼', 'Lactation', ['lactation', 'nursing', 'lactation fantasy', 'milky foreplay']],
    ['poz', '🔥', 'Pozisyon', ['forward', 'backward', 'threesome', 'pregnancy', 'back together', 'family ties', 'milky sex', 'nurturing sex', 'mode', 'pre-cumming', 'anal pee', 'heavy anal pee', 'held anal pee', 'plugged sex', 'grip sex', 'hair sex', 'sleep sex', 'donor sex', 'fetish sex', 'foot sex', 'lingerie sex', 'lap positions', 'deep sex', 'soft inside', 'filled pussy', 'filled ass', 'cultural positions', 'stroke styles', 'position mix', 'oral & tit mix', 'clench inside', 'hug sex', 'belly dance sex']],
    ['mekan', '📍', 'Mekân', ['mekanda', 'shower', 'sauna', 'bathtub', 'pool', 'car', 'elevator', 'camping', 'kitchen', 'stairs', 'laundry', 'balcony', 'camera', 'beach', 'office', 'hotel', 'school', 'church', 'gym', 'bar', 'cinema', 'outdoors', 'restaurant', 'rooftop', 'library', 'fair', 'haunted', 'street', 'massage salon', 'clinic', 'pee']],
    ['fant', '🦄', 'Fantezi', ['fantesy', 'meisove', 'femdom', 'bdsm', 'bull', 'affair', 'affair story', 'heavy pee', 'toys out', 'fantasy penetration']],
    ['bit', '💦', 'Bitiş', ['cumming', 'cumming size']],
    ['son', '🌙', 'Sonrası', ['cool down', 'treatment', 'bull story', 'milky after', 'toy after', 'nurturing after', 'sleep after', 'deep after', 'inside after', 'filled after', 'clench after', 'limb after', 'hug after', 'belly dance after']]
  ];
  // 📍 Mekân kategorileri ↔ mekan kartları: ids = uyan mekanlar (places.js), to = o olay yazılınca geçilen mekan (places.js id'si ya da kendi kartı)
  const PLACE_EV = {
    shower: { ids: ['banyo'], to: { place: 'banyo' } },
    bathtub: { ids: ['banyo'], to: { place: 'banyo' } },
    sauna: { ids: [], to: { place: '', icon: '🧖‍♀️', name: 'Saunada', hint: 'Sıcak buhar, tahta banklar; tenleriniz terden parlıyor.' } },
    pool: { ids: ['tatil', 'yazlik'], to: { place: '', icon: '🏊', name: 'Havuz başında', hint: 'Su ışıl ışıl, şezlonglar boş; sadece ikiniz varsınız.' } },
    car: { ids: ['araba', 'garaj', 'mezarlik-araba'], to: { place: 'araba' } },
    elevator: { ids: [], to: { place: '', icon: '🛗', name: 'Asansörde', hint: 'Aynalı duvarlar, kat numaraları akıyor; kapı her an açılabilir.' } },
    camping: { ids: ['kamp'], to: { place: 'kamp' } },
    kitchen: { ids: ['mutfak', 'kahvalti'], to: { place: 'mutfak' } },
    stairs: { ids: ['onun-evi', 'senin-evin', 'dag-evi', 'yazlik', 'cati-kati'], to: { place: '', icon: '🪜', name: 'Merdivende', hint: 'Yatak odası üst katta ama oraya varamadınız; ahşap basamaklar her adımda gıcırdıyor.' } },
    laundry: { ids: ['banyo', 'onun-evi', 'senin-evin'], to: { place: '', icon: '🧺', name: 'Çamaşırhanede', hint: 'Makine sıkmaya geçti, oda deterjan kokuyor; sepette senin gömleğin duruyor.' } },
    balcony: { ids: ['balkon', 'teras'], to: { place: 'balkon' } },
    beach: { ids: ['sahil', 'tatil'], to: { place: 'sahil' } },
    office: { ids: ['ofis', 'calisma', 'is'], to: { place: 'ofis' } },
    hotel: { ids: ['otel', 'tatil'], to: { place: 'otel' } },
    school: { ids: ['kampus'], to: { place: 'kampus' } },
    church: { ids: ['kilise'], to: { place: 'kilise' } },
    gym: { ids: ['spor'], to: { place: 'spor' } },
    bar: { ids: ['bar', 'dans', 'konser'], to: { place: 'bar' } },
    cinema: { ids: ['sinema'], to: { place: 'sinema' } },
    outdoors: { ids: ['park', 'piknik', 'bahce', 'misir-labirenti'], to: { place: 'park' } },
    restaurant: { ids: ['restoran', 'kafe'], to: { place: 'restoran' } },
    rooftop: { ids: ['cati', 'teras', 'balkon'], to: { place: 'cati' } },
    library: { ids: ['kitapci', 'sergi'], to: { place: 'kitapci' } },
    fair: { ids: ['lunapark'], to: { place: 'lunapark' } },
    haunted: { ids: ['perili-ev', 'kiler'], to: { place: 'perili-ev' } },
    street: { ids: ['yagmur', 'gece-yuruyusu'], to: { place: 'yagmur' } },
    'massage salon': { ids: ['masaj-salonu'], to: { place: 'masaj-salonu' } },
    clinic: { ids: ['muayene-odasi'], to: { place: 'muayene-odasi' } },
    pee: { ids: ['tuvalet', 'banyo'], to: { place: 'tuvalet' } }
  };
  const placeEvOf = cat => PLACE_EV[String((cat || {}).label || '').toLocaleLowerCase('tr').trim()];
  const placeFits = (pe, sc) => !!pe && !!sc && (pe.ids.includes(sc.place) || (!pe.to.place && sc.name === pe.to.name));
  // sohbet seçicisinde Mekân kategorisi sadece o mekandayken görünür (eşlemesi olmayanlar, ör. Camera, hep görünür)
  const placeAway = (cat, sc) => { const pe = placeEvOf(cat); return !!pe && !placeFits(pe, sc); };
  // 📍 Mekanda kategorisi (system.js c:mvatplace01x): olay id → olabileceği mekanlar (places.js id); sadece oradayken görünür
  const HOME_ROOMS = ['yatak', 'misafir', 'onun-evi', 'senin-evin', 'dag-evi', 'yazlik'];
  const SPOT_EV = {
    mvap01enter: [...HOME_ROOMS, 'calisma', 'giyinme', 'salon', 'cati-kati', 'ofis', 'otel'], mvap02desk: ['calisma', 'kampus', 'ofis'], mvap03bed: [...HOME_ROOMS, 'otel'],
    mvap04counter: ['mutfak', 'kahvalti'], mvap05sofa: ['salon', 'ev-sinema', 'misafir', 'onun-evi', 'senin-evin'],
    mvap06wall: [...HOME_ROOMS, 'salon', 'banyo', 'giyinme', 'kapi', 'garaj', 'kiler'], mvap07mirror: ['banyo', 'giyinme', 'yatak', 'otel'],
    mvap08window: ['balkon', 'teras', 'cati-kati', 'cati', 'salon', 'otel', 'ofis'], mvap09fire: ['somine', 'dag-evi'], mvap10backseat: ['araba', 'mezarlik-araba', 'garaj'],
    mvap11tent: ['kamp'], mvap12sand: ['sahil', 'tatil'], mvap13shower: ['banyo'], mvap14table: ['mutfak', 'kahvalti', 'yazlik'],
    mvap15lock: [...HOME_ROOMS, 'banyo', 'calisma', 'giyinme', 'ofis', 'otel'], mvap16curtain: ['alisveris', 'giyinme'], mvap17bar: ['bar', 'ev-partisi', 'konser', 'dans'],
    mvap18backrow: ['sinema', 'ev-sinema']
  };
  // 📍 Mekanda olaylarına onun cevabı (kuralları yok; wearPart ekler)
  const SPOT_SAY = {
    mvap01enter: ['Kapıyı kapattım… artık sadece ikimiz varız 😏', 'Gel buraya, beklettin beni 🙈', 'Işığı kısayım mı? 😈'],
    mvap02desk: ['Kâğıtlar umurumda değil, gel 😈', 'Masa soğuk… ısıt beni 🥵', 'Burada çalışacağını sanıyordun değil mi? 😏'],
    mvap03bed: ['Çek beni yanına 🥰', 'Yatak bizi bekliyordu 😏', 'Gel, sarıl bana önce 🤍'],
    mvap04counter: ['Tezgah tam boyumda 😈', 'Gel aramıza, yemek bekleyebilir 😏', 'Bacaklarım belinde… şimdi ne yapacaksın? 🥵'],
    mvap05sofa: ['Kucağın en rahat yer 😌', 'Film bitti sayılır 😏', 'Bırakma beni 🤍'],
    mvap06wall: ['Duvarla senin aranda kaldım 😳', 'Bileklerimi bırakma… 🥵', 'Nefesim kesiliyor 😩'],
    mvap07mirror: ['Aynada bize bak 😏', 'Gözlerimin içine bak, aynadan 🥵', 'Ne kadar yakışıyoruz 😈'],
    mvap08window: ['Görürlerse? 😳', 'Şehir bizi izliyor 😈', 'Cam soğuk, sen sıcaksın 🥵'],
    mvap09fire: ['Ateş kadar sıcaksın 🔥', 'Halı yumuşacık, gel 🤍', 'Işıkta tenim nasıl görünüyor? 😏'],
    mvap10backseat: ['Camlar buğulandı bile 😏', 'Arkası daha geniş, gel 😈', 'Biri gelirse? 😳'],
    mvap11tent: ['Tulum ikimize yeter 😌', 'Dışarısı soğuk, ısıt beni 🥶', 'Şşş, yan çadır duyar 🤫'],
    mvap12sand: ['Kum her yere giriyor ama umurumda değil 😏', 'Dalgaların sesi… ve sen 🌊', 'Yağımı sürer misin? 😈'],
    mvap13shower: ['Su tam ayarında, gel 🚿', 'Sırtımı sabunlar mısın? 😏', 'Buhar her şeyi saklar 🥵'],
    mvap14table: ['Tatlıyı ben getirdim 😈', 'Masa bize kaldı 😏', 'Tabaklar kırılırsa senin suçun 🙈'],
    mvap15lock: ['Kimse rahatsız etmeyecek artık 😏', 'Anahtar bende, kaçamazsın 😈', 'Şimdi tamamen benimsin 🤍'],
    mvap16curtain: ['Şşş, dışarıda biri var 🤫', 'Bunu da dene bakalım… üstümde 😏', 'Perde ince, sessiz ol 😳'],
    mvap17bar: ['Bir içki daha? Ya da başka bir şey 😏', 'Buradakilerin hepsi bize bakıyor 😈', 'Kadehimi bitir benim için 🍸'],
    mvap18backrow: ['Film kimin umurunda 😏', 'Şşş, ön sıra duyar 🤫', 'Elin dizimde kalsın 🥵']
  };
  const spotFits = (e, sc) => !!SPOT_EV[e.id] && !!sc && SPOT_EV[e.id].includes(sc.place);
  // bu mekanda gizli olay: uymayan Mekân kategorisi ya da uymayan 📍 Mekanda olayı
  const evAway = (e, sc) => placeAway(catOfEv(e), sc) || (!!SPOT_EV[e.id] && !spotFits(e, sc));
  // 🤰 boşalma sonrası hamilelik durumları (bot cevabında ilk baloncuk)
  const PREG_ST = /^(hamilekaldi|hamileyken|kondomkorudu|haplakorundu|sabahhap|pulloutkacti|icineistedi|riskli)/;
  /* 🆕 yeni olaylar: tarayıcı ilk gördüğü olay kimliğini zamanıyla amor-stories:evnew'e yazar ({ at: { id: ts }, p: { id: 1 } }).
   * İlk açılışta hepsi eski (ts 0) sayılır, EV_NEW_CATS / EV_NEW_IDS (son dalga) hariç. Yeni = EVN_DAYS gün içinde gelmiş ve hiç oynanmamış (p) */
  const EVN_KEY = 'amor-stories:evnew', EVN_DAYS = 30;
  const EV_NEW_CATS = /^c:mv(bellyplay|bellysex|bellyaf)01x$/, EV_NEW_IDS = /^mvoq\d/;
  let evnMem = null, evnSig = '', evnSetC = new Set();
  function evnSt() {
    if (!evnMem) { try { evnMem = JSON.parse(localStorage.getItem(EVN_KEY) || 'null'); } catch (e) {} if (!evnMem || !evnMem.at) evnMem = null; }
    return evnMem;
  }
  const evnSave = () => { try { localStorage.setItem(EVN_KEY, JSON.stringify(evnMem)); } catch (e) {} };
  function evNewSet() {
    const evs = allEvents(), first = !evnSt(), st = evnMem || (evnMem = { at: {}, p: {} }), now = Date.now();
    const sig = `${evs.length}:${Object.keys(st.p).length}:${Math.floor(now / 864e5)}`;
    if (sig === evnSig) return evnSetC;
    let ch = first;
    evs.forEach(e => { if (e.id && !(e.id in st.at)) { st.at[e.id] = first && !EV_NEW_CATS.test(e.cat || '') && !EV_NEW_IDS.test(e.id) ? 0 : now; ch = true; } });
    if (ch) evnSave();
    const lim = now - EVN_DAYS * 864e5;
    evnSetC = new Set(evs.filter(e => st.at[e.id] > lim && !st.p[e.id]).map(e => e.id));
    evnSig = sig;
    return evnSetC;
  }
  const isNewEv = e => !!e && evNewSet().has(e.id);
  function evNewSeen(ids) {
    const st = evnSt();
    if (!st) return;
    let ch = false;
    ids.forEach(id => { if (id && st.at[id] && !st.p[id]) { st.p[id] = 1; ch = true; } });
    if (ch) evnSave();
  }
  const pkStageOf = cat => (PK_STAGES.find(x => x[3].includes(String((cat || {}).label || '').toLocaleLowerCase('tr').trim())) || [''])[0];
  function poolPicker(opts, cb) {
    const sel = [];
    // opts.ctx (sohbetten): { now: [olay], stage, place, likes, dislikes, denies } → 🎯 Şimdi satırı, 🪜 aşama sekmeleri, ❤️ / 💔 / 🚫 işaretleri
    const cx = opts.ctx || null;
    const away = cat => !!cx && placeAway(cat, cx.place), awayEv = e => !!cx && evAway(e, cx.place);
    const rec = recentEvents().filter(e => (!opts.cats || opts.cats.includes(e.cat || 'mine')) && !(opts.skip || []).includes(e.title) && !awayEv(e));
    if (cx) cx.now = cx.now.filter(e => !awayEv(e));
    const stOf = pkStageOf;
    const off = e => !!cx && (cx.denies.has(e.id) || cx.dislikes.has(e.id));
    const mark = e => (isNewEv(e) ? '🆕 ' : '') + (!cx ? '' : cx.denies.has(e.id) ? '🚫 ' : cx.likes.has(e.id) ? '❤️ ' : cx.dislikes.has(e.id) ? '💔 ' : '');    const stl = e => { const c = evColor(e), d = off(e); return c || d ? ` style="${c ? `--evc:${c};` : ''}${d ? 'opacity:.45' : ''}"` : ''; };
    const likeFirst = evs => cx ? [...evs.filter(e => cx.likes.has(e.id)), ...evs.filter(e => !cx.likes.has(e.id) && !off(e)), ...evs.filter(off)] : evs;
    const chipOf = e => `<button type="button" class="mo-chip${evCls(e)}"${stl(e)} data-pick="${esc(e.id)}" data-tags="${esc((e.tags || []).join('|'))}" data-desc="${esc((cx && cx.denies.has(e.id) ? '🚫 İzin vermiyor · ' : '') + (e.desc || e.text || ''))}" title="${esc(e.desc || e.text || '')}">${mark(e)}${evEmo(e)}${esc(e.title)}</button>`;
    // 🗂️ çok olaylı kategoride olaylar alt-kategori başlıklarıyla (subGroups)
    const subChips = (cat, evs) => { const g = subGroups(cat, evs); return g ? g.map(({ s, evs: xs }) => `<small class="pk-subh" style="width:100%;margin-top:4px;opacity:.75"${opts.fold ? ` data-pksub="${esc(`${cat.id}:${s.id}`)}" role="button"` : ''}><b>${s.icon} ${esc(s.label)}</b> · ${xs.length}</small>${xs.map(chipOf).join('')}`).join('') : evs.map(chipOf).join(''); };
    // ⭐ sabitlenen olaylar (MO().pins): her seçicide en üstte; açıklama satırındaki ☆ ile eklenir/çıkar
    const pinOk = e => (!opts.cats || opts.cats.includes(e.cat || 'mine')) && !(opts.skip || []).includes(e.title) && !awayEv(e);
    const pinEvs = () => { const pool = allEvents(); return (MO().pins || []).map(id => pool.find(e => e.id === id)).filter(e => e && pinOk(e)); };
    const pinRow = () => { const p = pinEvs(); return p.length ? `<div class="mo-sub pk-top">⭐ Sabitlenenler <small>· ☆ ile ekle/çıkar</small></div><div class="mo-chips">${p.map(chipOf).join('')}</div>` : ''; };
    const nextE = cx ? (cx.next || []).filter(e => pinOk(e) && !off(e)) : [];
    // 🆕 oynanmamış yeni olaylar (evNewSet): sohbette aşamaya uyanlar önce, en çok 10
    const newE = cx ? (() => { const xs = allEvents().filter(e => isNewEv(e) && pinOk(e) && !off(e)), on = e => !!cx.stage && stOf(catOfEv(e)) === cx.stage; return [...xs.filter(on), ...xs.filter(e => !on(e))].slice(0, 10); })() : [];
    let stage = cx ? cx.stage || 'all' : 'all';
    // opts.fold: akordeon, kategoriler kapalı başlar, aynı anda biri açık (son açılan ui.pkFold)
    const foldAt = key => opts.fold ? ` data-pkfold="${esc(key)}" role="button"` : '';
    const foldEnd = n => opts.fold ? `<small class="pk-n">${n}</small><b class="pk-cnt" hidden></b>` : '';
    const sh = sheet(`
      <div class="sheet-grip"></div>
      <h3>${esc(opts.title)}</h3>
      <input class="pk-search" id="pkSearch" placeholder="# yaz, olay ara…" autocomplete="off">
      ${cx ? '<div class="ch-legend"><span>📜 Olay</span><span class="ch-sc">🎬 Sahne</span><span class="ch-sn">💞 Seans</span></div>' : ''}
      <div id="pkPins">${pinRow()}</div>
      ${nextE.length ? `<div class="mo-sub pk-top">🔗 Buradan gidilir <small>· son olay: ${esc(cx.last ? cx.last.title : '')}</small></div><div class="mo-chips">${nextE.map(chipOf).join('')}</div>` : ''}
      ${cx && (cx.now.length || nextE.length) ? `<div class="chips mo-filter"><button type="button" class="chip mo-pick" data-pkrnd="1">🎲 Sürpriz</button></div>` : ''}
      ${cx && cx.now.length ? `<div class="mo-sub pk-top">🎯 Şimdi <small>· ${esc(cx.say || 'sohbetin şu anına göre')}</small></div><div class="mo-chips">${cx.now.map(chipOf).join('')}</div>` : ''}
      ${newE.length ? `<div class="mo-sub pk-top">🆕 Yeni olaylar <small>· henüz denemediklerin · ${evNewSet().size}</small></div><div class="mo-chips">${newE.map(chipOf).join('')}</div>` : ''}
      ${cx ? `<div class="chips mo-filter">${[...PK_STAGES, ['sahne', '🎬', 'Sahneler'], ['all', '📚', 'Tümü']].map(([k, ic, t]) => `<button type="button" class="chip mo-pick${k === stage ? ' on' : ''}" data-pkstage="${k}">${ic} ${t}</button>`).join('')}</div>` : ''}
      ${rec.length ? `<div class="mo-sub pk-rec">🕘 Önerilen <small>· son kullandıkların</small></div><div class="mo-chips">${rec.map(chipOf).join('')}</div>` : ''}
      ${!opts.fold && allEvTags().length ? `<div class="chips mo-filter">${tagChips(allEvTags(), [], 'data-pf')}</div>` : ''}
      ${!opts.noGroups && evGroups().length ? `<div class="mo-sub" data-pkst=""${foldAt('grp')}>🧺 Olay grupları <small>· seçince içindeki tüm olaylar gelir</small>${foldEnd(evGroups().length)}</div>
        <div class="mo-chips">${evGroups().map(g => `<button type="button" class="mo-chip mo-grp" data-pick="grp:${esc(g.id)}" data-tags="" data-desc="${esc(groupEvents(g).map(x => x.title).join(' + '))}">${evEmo(g) || '🧺 '}${esc(g.title)} <small>${groupEvents(g).length}</small></button>`).join('')}</div>` : ''}
      ${(() => {
        // opts.top: bu etiketi taşıyan olaylar (ya da kategorileri) en üstte ayrı bölümde
        if (!opts.top) return '';
        const top = allEvents().filter(e => hasTag(e, opts.top, opts.topExact) && !(opts.skip || []).includes(e.title) && (!opts.cats || opts.cats.includes(e.cat || 'mine')));
        return top.length ? `<div class="mo-sub pk-top">⭐ ${esc(opts.top)} <small>· ${top.length} olay</small></div>
          <div class="mo-chips">${top.map(chipOf).join('')}</div>` : '';
      })()}
      ${(opts.onlyTop ? [] : opts.catFirst ? [...tagCats(opts.catFirst), ...moCats().filter(c => !(c.tags || []).includes(opts.catFirst))] : moCats()).filter(cat => (!opts.cats || opts.cats.includes(cat.id)) && !away(cat)).map(cat => { const evs = likeFirst(poolOf(cat).filter(e => !(opts.skip || []).includes(e.title) && !awayEv(e) &&!(opts.top && hasTag(e, opts.top, opts.topExact)))); const star = opts.catFirst && (cat.tags || []).includes(opts.catFirst); return evs.length ? `<div class="mo-sub${star ? ' pk-top' : ''}" data-pkst="${stOf(cat)}"${foldAt(cat.id)}>${star ? '⭐ ' : ''}${cat.icon} ${esc(cat.label)}${cx && placeFits(placeEvOf(cat), cx.place) ? ' <small>📍 buradasın</small>' : ''}${foldEnd(evs.length)}</div>
        <div class="mo-chips">${subChips(cat, evs)}</div>` : ''; }).join('')}
      ${cx ? (() => {
        // 🎬 sohbette sahneler: açılış olayını seçer (yazılınca sahne açılır); bu mekâna uymayanlar gizli
        const all = allEvents(), scs = (Stories.sceneGroups ? Stories.sceneGroups().flatMap(g => g.ss) : (Stories.SCENES || [])).map(s => ({ s, e: all.find(x => lower(x.title) === lower(s.open)) })).filter(x => x.e && !awayEv(x.e) && !(opts.skip || []).includes(x.e.title));
        const scCatOf = s => Stories.sceneCat ? Stories.sceneCat(s.id) : null;
        return scs.length ? `<div class="mo-sub" data-pkst="sahne"${foldAt('sahne')}>🎬 Sahneler <small>· açılış olayı sahneyi başlatır</small>${foldEnd(scs.length)}</div>
        <div class="mo-chips">${scs.map(({ s, e }, i) => `${(c => c && (!i || scCatOf(scs[i - 1].s) !== c) ? `<small style="width:100%;margin-top:4px;opacity:.75"><b>${c.icon} ${esc(c.name)}</b></small>` : '')(scCatOf(s))}<button type="button" class="mo-chip${evCls(e)} ch-sc"${stl(e)} data-pick="sc:${esc(s.id)}" data-tags="" data-desc="${esc(`${s.desc || ''} ${s.open} → ${s.steps.join(s.mode === 'seq' ? ' → ' : ', ')}${s.fin ? ` → 🏁 ${s.fin}` : ''}`)}" title="${esc(s.desc || '')}">${mark(e)}🎬 ${s.icon} ${esc(s.name)}</button>`).join('')}</div>` : '';
      })() : ''}
      ${cx ? (() => {
        // 💞 seanslar (sahnenin uzunu): seçince açılış olayı yazılır ve seans başlar (seansGo)
        const all = allEvents(), sns = seansAll().map(s => ({ s, e: all.find(x => lower(x.title) === lower(s.open)) })).filter(x => x.e && !awayEv(x.e));
        return sns.length ? `<div class="mo-sub" data-pkst="sahne"${foldAt('seans')}>💞 Seanslar <small>· sahnenin uzunu</small>${foldEnd(sns.length)}</div>
        <div class="mo-chips">${SN_GROUPS.map(([g, ic, n]) => { const xs = sns.filter(x => x.s.g === g); return xs.length ? `<small style="width:100%;margin-top:4px;opacity:.75"><b>${ic} ${esc(n)}</b></small>${xs.map(({ s, e }) => `<button type="button" class="mo-chip${evCls(e)} ch-sn"${stl(e)} data-pick="sn:${esc(s.id)}" data-tags="" data-desc="${esc(`${s.desc} · ${s.open} → ${s.steps.length} adım (${s.need} yeter)${s.fin ? ` → 🏁 ${s.fin}` : ''}`)}" title="${esc(s.desc)}">💞 ${s.icon} ${esc(s.name)}</button>`).join('')}` : ''; }).join('')}</div>` : '';
      })() : ''}
      <div class="mo-pool-foot">
        <div class="mo-pick-info" id="poolInfo" hidden></div>
        ${opts.merge ? '<label class="mo-check"><input type="checkbox" id="poolMerge"> 🧩 Seçtiklerimi tek satırda birleştir (tek olay + açıklama)</label>' : ''}
        <div style="display:flex;gap:8px"><button class="btn primary block" id="poolAdd" style="flex:1">Ekle</button><button type="button" class="btn ghost" id="poolI" title="Olayı tanıt" aria-label="Olayı tanıt" disabled style="flex:none;width:48px;font-weight:700">ⓘ</button></div>
      </div>`, 'light');
    const btn = sh.el.querySelector('#poolAdd'), iBtn = sh.el.querySelector('#poolI');
    // ⓘ: son dokunulan olayın tanıtım penceresi (evWin); ⭐ orada değişirse seçicideki ⭐ / ☆ işaretleri de yenilenir
    let lastPid = '';
    iBtn.onclick = () => evWin(allEvents().find(x => x.id === lastPid), id => sh.el.querySelectorAll(`[data-pkpin="${CSS.escape(id)}"]`).forEach(x => { x.textContent = (MO().pins || []).includes(id) ? '⭐ Sabitlendi' : '☆ Sabitle'; }));
    let ptag = '';
    // aşama sekmesinde kapattığın başlıklar (sekmede hepsi açık başlar, tek tek kapanır)
    const shut = new Set();
    // 🪜 aşama sekmesi: sadece o aşamanın kategorileri görünür (hepsi açık, başlığa dokununca kapanır); 📚 Tümü eski akordeon
    const stageSync = () => {
      if (!cx) return;
      sh.el.querySelectorAll('[data-pkstage]').forEach(x => x.classList.toggle('on', x.dataset.pkstage === stage));
      sh.el.querySelectorAll('[data-pkst]').forEach(h => { const show = stage === 'all' || h.dataset.pkst === stage; h.hidden = !show; h.nextElementSibling.hidden = !show; });
    };
    stageSync();
    // etiket seçiliyken eşleşenlerin hepsi açık; kapalı kategoride seçili olay sayısı rozette
    const foldSync = () => sh.el.querySelectorAll('[data-pkfold]').forEach(h => {
      const open = !!ptag || (cx && stage !== 'all' ? !shut.has(h.dataset.pkfold) : h.dataset.pkfold === ui.pkFold), n = h.nextElementSibling.querySelectorAll('.mo-chip.on').length, cnt = h.querySelector('.pk-cnt');
      h.classList.toggle('open', open);
      h.nextElementSibling.classList.toggle('pk-shut', !open);
      cnt.hidden = !n;
      cnt.textContent = n;
    }) || sh.el.querySelectorAll('[data-pksub]').forEach(h => {
      // 🗂️ alt-kategoriler de kapalı başlar, başlığa dokununca açılır (etiket seçiliyken hepsi açık)
      const open = !!ptag || subOpen.has(h.dataset.pksub);
      h.classList.toggle('open', open);
      for (let n = h.nextElementSibling; n && !n.classList.contains('pk-subh'); n = n.nextElementSibling) n.classList.toggle('pk-subx', !open);
    });
    const subOpen = new Set();
    foldSync();
    sh.el.onclick = e => {
      const st = e.target.closest('[data-pkstage]');
      if (st) { stage = st.dataset.pkstage; stageSync(); foldSync(); return; }
      const pn = e.target.closest('[data-pkpin]');
      if (pn) {
        const id = pn.dataset.pkpin, p = (MO().pins || []).filter(x => x !== id), was = p.length !== (MO().pins || []).length;
        MO().pins = was ? p : [id, ...p];
        save();
        pn.textContent = was ? '☆ Sabitle' : '⭐ Sabitlendi';
        const box = sh.el.querySelector('#pkPins');
        box.innerHTML = pinRow();
        sel.forEach(x => box.querySelectorAll(`[data-pick="${CSS.escape(x)}"]`).forEach(c => c.classList.add('on')));
        return;
      }
      if (e.target.closest('[data-pkrnd]')) {
        // 🎲 Şimdi + devamı arasından seçili olmayan bir olay
        const c = [...nextE, ...cx.now].filter(x => !off(x) && !sel.includes(x.id));
        const r = c.length && sh.el.querySelector(`[data-pick="${CSS.escape(pickOne(c).id)}"]`);
        if (r) { r.click(); r.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
        return;
      }
      const sb = e.target.closest('[data-pksub]');
      if (sb) {
        if (ptag) return;
        const k = sb.dataset.pksub;
        subOpen.has(k) ? subOpen.delete(k) : subOpen.add(k);
        foldSync();
        return;
      }
      const fh = e.target.closest('[data-pkfold]');
      if (fh) {
        if (ptag) return;
        const k = fh.dataset.pkfold;
        if (cx && stage !== 'all') { shut.has(k) ? shut.delete(k) : shut.add(k); foldSync(); return; }
        ui.pkFold = ui.pkFold === k ? '' : k;
        foldSync();
        fh.scrollIntoView({ block: 'start', behavior: 'smooth' });
        return;
      }
      const f = e.target.closest('[data-pf]');
      if (f) {
        // etikete göre süz: seçili etiketi taşımayan olaylar gizlenir
        ptag = ptag === f.dataset.pf ? '' : f.dataset.pf;
        sh.el.querySelectorAll('[data-pf]').forEach(x => x.classList.toggle('on', x.dataset.pf === ptag));
        sh.el.querySelectorAll('[data-pick]').forEach(x => { x.hidden = !!ptag && !x.dataset.tags.split('|').includes(ptag); });
        sh.el.querySelectorAll('.pk-subh').forEach(h => { let n = h.nextElementSibling, any = false; while (n && !n.classList.contains('pk-subh')) { if (!n.hidden) any = true; n = n.nextElementSibling; } h.hidden = !any; });
        sh.el.querySelectorAll('.mo-chips').forEach(c => { const s = c.previousElementSibling; if (s && s.classList.contains('mo-sub')) s.hidden = c.hidden = ![...c.children].some(x => !x.hidden); });
        foldSync();
        return;
      }
      const b = e.target.closest('[data-pick]');
      if (b) {
        const i = sel.indexOf(b.dataset.pick);
        if (i < 0 && opts.single && sel.length) { sel.forEach(p => sh.el.querySelectorAll(`[data-pick="${CSS.escape(p)}"]`).forEach(x => x.classList.remove('on'))); sel.length = 0; }
        i >= 0 ? sel.splice(i, 1) : sel.push(b.dataset.pick);
        sh.el.querySelectorAll(`[data-pick="${CSS.escape(b.dataset.pick)}"]`).forEach(x => x.classList.toggle('on', i < 0));
        btn.textContent = sel.length ? `Ekle (${sel.length})` : 'Ekle';
        foldSync();
        // dokunduğun olayın açıklaması altta görünür
        const info = sh.el.querySelector('#poolInfo');
        const pid = b.dataset.pick, canPin = !/^(grp|sn|sc):/.test(pid), pinned = (MO().pins || []).includes(pid);
        lastPid = canPin ? pid : '';
        iBtn.disabled = !lastPid;
        info.hidden = i >= 0 || (!b.dataset.desc && !canPin);
        info.innerHTML = `${canPin ? `<button type="button" class="chip mo-pick" data-pkpin="${esc(pid)}" style="float:right">${pinned ? '⭐ Sabitlendi' : '☆ Sabitle'}</button>` : ''}<b>${esc(b.textContent)}</b>${b.dataset.desc ? ` · ${esc(b.dataset.desc)}` : ''}`;
        return;
      }
      if (!e.target.closest('#poolAdd') || !sel.length) return;
      const pool = allEvents(), m = sh.el.querySelector('#poolMerge'), out = [];
      // gruplar içindeki olaylara açılır (aynı olay iki kez gelmez)
      sel.forEach(id => {
        const sn = /^(sn|sc):/.test(id) && goDef(id.slice(3));
        if (sn) { seansGo(sn.id); id = (evByT(sn.open) || {}).id || ''; }
        const g = id.startsWith('grp:') && evGroups().find(x => x.id === id.slice(4));
        (g ? groupEvents(g) : [pool.find(x => x.id === id)]).forEach(x => { if (x && !out.includes(x)) out.push(x); });
      });
      useEvents(out.map(x => x.id));
      save();
      sh.close();
      cb(out, !!(m && m.checked));
    };
    // # ile ara: seçilen olay işaretlenir ve görünür yere kayar
    hashSuggest(sh.el.querySelector('#pkSearch'), e => {
      const b = sh.el.querySelector(`[data-pick="${CSS.escape(e.id)}"]`);
      if (!b) return;
      if (!b.classList.contains('on')) b.click();
      const fh = b.parentElement.previousElementSibling;
      // aradığın olay başka bir aşamadaysa o aşamaya geç
      if (cx && fh && fh.hidden && fh.dataset.pkst != null) { stage = fh.dataset.pkst || 'all'; stageSync(); }
      if (fh && fh.dataset.pkfold) shut.delete(fh.dataset.pkfold);
      if (fh && fh.dataset.pkfold) { ui.pkFold = fh.dataset.pkfold; foldSync(); }
      b.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }, { whole: true, noSubs: true, cats: opts.cats, skip: opts.skip, hide: awayEv, scenes: !!cx });
    topSave(sh, () => sh.el.querySelector('#poolAdd').click(), '➕ Ekle');
  }

  // Zaman / Mekan panellerinin açık-kapalı hali: { time: kapalı mı, place: kapalı mı }
  function moFold(v) {
    try {
      if (v) localStorage.setItem('amor-stories:monia-fold', JSON.stringify(v));
      return JSON.parse(localStorage.getItem('amor-stories:monia-fold')) || {};
    } catch (e) { return v || {}; }
  }

  // Mekan ekle / düzenle: ad, simge, etiketler (Evde, Dışarıda… ya da kendi etiketin), ipuçları
  function placeEditSheet(p, done) {
    const tags = new Set(p ? p.tags || [] : []);
    const sh = sheet(`
      <div class="sheet-grip"></div>
      <h3>${p ? '✏️ Mekanı düzenle' : '➕ Mekan ekle'}</h3>
      <form id="plForm" autocomplete="off">
        <div class="pl-own"><input id="peIcon" maxlength="4" placeholder="📍" value="${esc(p ? p.icon : '')}"><input id="peName" maxlength="40" placeholder="Mekanın adı (ör. Ofiste, Spor salonunda)" value="${esc(p ? p.name : '')}"></div>
        <div class="sec-title">🏷️ Etiketler</div>
        <div class="chips" id="peTags">${allGroups().map(g => `<button type="button" class="chip mo-pick${tags.has(g.id) ? ' on' : ''}" data-tag="${g.id}">${g.icon} ${esc(g.name)}</button>`).join('')}</div>
        <div class="pl-own" style="margin-top:8px"><input id="ptIcon" maxlength="4" placeholder="🏷️"><input id="ptName" maxlength="24" placeholder="Yeni etiket (ör. İş yerinde)"><button type="button" class="btn ghost sm" id="ptAdd">Ekle</button></div>
        <div class="sec-title">💡 İpuçları <small>· her satır bir ipucu, {o} = onun adı (isteğe bağlı)</small></div>
        <div class="field" style="margin-top:0"><textarea id="peHints" rows="4" maxlength="2000" placeholder="{o} masasında dosyalara gömülmüş, seni görünce gülümsüyor.">${esc(p ? (p.hints || []).join('\n') : '')}</textarea></div>
        <button class="btn primary block" type="submit" style="margin-top:12px">${p ? 'Kaydet' : 'Mekanı ekle'}</button>
        ${p ? '<button class="btn ghost block" type="button" id="peDel" style="margin-top:8px;color:#ff2d55">🗑️ Mekanı sil</button>' : ''}
      </form>`, 'light');
    const el = sh.el;
    el.querySelector('#peTags').onclick = e => {
      const b = e.target.closest('[data-tag]');
      if (!b) return;
      tags.has(b.dataset.tag) ? tags.delete(b.dataset.tag) : tags.add(b.dataset.tag);
      b.classList.toggle('on', tags.has(b.dataset.tag));
    };
    el.querySelector('#ptAdd').onclick = () => {
      const name = el.querySelector('#ptName').value.trim();
      if (!name) return;
      let g = allGroups().find(x => x.name.toLocaleLowerCase('tr') === name.toLocaleLowerCase('tr'));
      if (!g) { g = { id: 't:' + Store.uid(), icon: el.querySelector('#ptIcon').value.trim() || '🏷️', name }; MO().groups.push(g); save(); }
      tags.add(g.id);
      el.querySelector('#peTags').insertAdjacentHTML('beforeend', el.querySelector(`[data-tag="${g.id}"]`) ? '' : `<button type="button" class="chip mo-pick on" data-tag="${g.id}">${esc(g.icon)} ${esc(g.name)}</button>`);
      el.querySelector(`[data-tag="${g.id}"]`).classList.add('on');
      el.querySelector('#ptName').value = ''; el.querySelector('#ptIcon').value = '';
    };
    topSave(sh, () => el.querySelector('#plForm').requestSubmit());
    el.querySelector('#plForm').onsubmit = e => {
      e.preventDefault();
      const name = el.querySelector('#peName').value.trim();
      if (!name) { notify('Mekana bir ad ver', '📍'); return; }
      if (!tags.size) { notify('En az bir etiket seç (Evde, Dışarıda…)', '🏷️'); return; }
      const hints = el.querySelector('#peHints').value.split('\n').map(s => s.trim()).filter(Boolean);
      const data = { icon: el.querySelector('#peIcon').value.trim() || '📍', name, tags: [...tags],
        hints: hints.length ? hints : [`${name}, {o} ile baş başasınız.`] };
      let saved;
      if (p) saved = Object.assign(MO().places.find(x => x.id === p.id), data);
      else { saved = { id: 'u:' + Store.uid(), ...data }; MO().places.push(saved); }
      save(); sh.close();
      notify(p ? 'Mekan kaydedildi' : 'Mekan eklendi', '📍');
      done(saved);
    };
    const del = el.querySelector('#peDel');
    if (del) del.onclick = () => {
      if (!confirm(`"${p.name}" silinsin mi? (Başlattığın sohbetlerdeki kartlar kalır)`)) return;
      MO().places = MO().places.filter(x => x.id !== p.id);
      save(); sh.close(); done(null);
    };
  }

  // Senaryo sayfası: 📋 Senaryo (kapak, zaman, mekan…) · 📜 Olaylar (#/monia/<id>/olaylar, zaman çizelgesi)
  function renderScenario(sc, extra) {
    const evTab = extra === 'olaylar', base = `#/monia/${sc.id}`;
    const draw = () => renderScenario(sc, extra);
    const autoTitle = () => `${scPlaceIcon(sc)} ${scPlaceName(sc)}`;
    // ad hâlâ mekandan geliyorsa mekanla birlikte değişir
    const set = patch => { const auto = sc.title === autoTitle(); Object.assign(sc, patch); if (auto && scPlaceName(sc)) sc.title = autoTitle(); save(); draw(); };
    const chip = (attr, val, label, on) => `<button type="button" class="chip mo-pick${on ? ' on' : ''}" ${attr}="${esc(val)}">${label}</button>`;
    // Zaman / Mekan panelleri açılıp kapanır (tercih bu cihazda hatırlanır)
    const fold = moFold();
    const foldHead = (k, title, sum) => `<button type="button" class="mo-fold${fold[k] ? ' closed' : ''}" data-fold="${k}">
      <span class="sec-title">${title}</span><small>${esc(sum)}</small><i>${fold[k] ? '▸' : '▾'}</i></button>`;
    const ms = scChars(sc);
    view.innerHTML = `
      <div class="page-pad narrow monia sc-page">
        <div class="mo-top"><a class="icon-btn" href="#/monia" aria-label="Geri">${ICON.arrowLeft}</a>
          <input id="scTitle" maxlength="50" value="${esc(sc.title)}" placeholder="Senaryo adı">
          <button type="button" class="btn pink sm" data-start>▶️ Başlat</button></div>
        <div class="sc-sum">
          <button type="button" data-goto="time"><i>🕰️</i><span>${esc(timeLabel(sc) || 'Zaman seçilmedi')}</span></button>
          <button type="button" data-goto="place"><i>${esc(scPlaceName(sc) ? scPlaceIcon(sc) : '📍')}</i><span>${esc(scPlaceName(sc) || 'Mekan seçilmedi')}</span></button>
          <button type="button" data-goto="chars"><i>${ms.length ? ms.slice(0, 3).map(c => avatar(c, 22)).join('') : '👥'}</i><span>${ms.length ? esc(ms.map(c => c.name.split(' ')[0]).join(', ')) : 'Başlatırken seçilir'}</span></button>
        </div>
        <nav class="mo-tabs sc-tabs"><a href="${base}"${evTab ? '' : ' class="on"'}>📋 Senaryo</a><a href="${base}/olaylar"${evTab ? ' class="on"' : ''}>📜 Olaylar <span class="sc-badge">${sc.events.length}</span></a></nav>
        ${evTab ? eventsPanel() : infoPanel()}
        <button class="btn pink block" data-start style="margin-top:14px">▶️ Hikayeyi başlat</button>
        ${evTab ? '' : `<div class="mo-ev-btns" style="margin-top:8px">
          <button class="btn ghost sm" id="scReroll">🎲 Hepsini yeniden üret</button>
          <button class="btn ghost sm" id="scCopy">📄 Kopyasını al</button>
          <button class="btn ghost sm" id="scExport">📤 Dışa aktar</button>
          <button class="btn ghost sm" id="scDel" style="color:#ff2d55">🗑️ Sil</button>
        </div>`}
      </div>`;

    function infoPanel() {
      return `
        <div class="mo-cover${sc.cover ? '' : ' empty'}"${sc.cover ? ` style="background-image:url('${esc(sc.cover)}')"` : ''}>
          <button type="button" class="btn ghost sm" id="scCover">🖼️ ${sc.cover ? 'Kapağı değiştir' : 'Kapak ekle'}</button>
          ${sc.cover ? '<button type="button" class="btn ghost sm" id="scCoverRm">✕</button>' : ''}
        </div>
        <div class="card">
          <div class="sec-title" style="margin-top:0">📝 Açıklama</div>
          <textarea class="mo-area" id="scDesc" rows="3" maxlength="1000" placeholder="Bu hikaye ne anlatıyor? (sohbetin başında senaryo notunda da görünür)">${esc(sc.desc || '')}</textarea>
        </div>

        <div class="card">
          <div class="sec-title" style="margin-top:0">🏷️ Etiketler</div>
          <div class="chips">${tagChips(allScTags(), sc.tags || [])}</div>
          <div class="pl-own" style="margin-top:8px"><input id="scTagIn" maxlength="24" placeholder="Yeni etiket (ör. Yaz tatili)"><button type="button" class="btn ghost sm" id="scTagAdd">Ekle</button></div>
        </div>

        <div class="card" id="scGo-chars">
          <div class="sec-title" style="margin-top:0">👥 Karakterler <small>· isteğe bağlı; seçmezsen başlatırken sorulur</small></div>
          ${chars().length ? `<div class="g-pick">${chars().map(c => `<button type="button" data-ch="${c.id}" class="${sc.chars.includes(c.id) ? 'on' : ''}">${avatar(c, 46)}<b>${esc(c.name)}</b></button>`).join('')}</div>`
            : '<div class="about">Önce <a href="#/create"><b>Oluştur</b></a> sekmesinden bir karakter oluştur.</div>'}
        </div>

        <div class="card" id="scGo-time">
          ${foldHead('time', '🕰️ Zaman', timeLabel(sc) || 'seçilmedi')}
          <div class="mo-fold-body"${fold.time ? ' hidden' : ''}>
          <div class="chips">${MD.parts.map(p => chip('data-part', p.id, `${p.icon} ${esc(p.label)}`, sc.part === p.id)).join('')}</div>
          <div class="chips">${MD.days.map(d => chip('data-day', d, esc(d), sc.day === d)).join('')}</div>
          <div class="chips">${MD.seasons.map(d => chip('data-season', d, esc(d), sc.season === d)).join('')}</div>
          <div class="field"><input id="scTime" maxlength="60" value="${esc(sc.timeNote || '')}" placeholder="Ek zaman notu (ör. 3 yıl sonra, ilk buluşmadan bir hafta önce)"></div>
          </div>
        </div>

        <div class="card" id="scGo-place">
          ${foldHead('place', '📍 Mekan', scPlaceName(sc) ? `${scPlaceIcon(sc)} ${scPlaceName(sc)}` : 'seçilmedi')}
          <div class="mo-fold-body"${fold.place ? ' hidden' : ''}>
          <div class="mo-ev-btns"><button type="button" class="btn ghost sm" id="scPlRoll">🎲 Rastgele mekan</button><button type="button" class="btn ghost sm" id="scPlAdd">➕ Mekan ekle</button></div>
          ${allGroups().map(g => { const ps = allPlaces().filter(p => inGroup(p, g)); return ps.length ? `<div class="mo-sub">${g.icon} ${esc(g.name)}</div>
            <div class="pl-grid">${ps.map(p => `<button type="button" data-pl="${p.id}" class="${p.id === sc.place && !sc.placeName ? 'on' : ''}${p.id.startsWith('u:') ? ' mine' : ''}"><span>${p.icon}</span><small>${esc(p.name)}</small></button>`).join('')}</div>` : ''; }).join('')}
          ${MO().places.length ? '<div class="mo-vars">Eklediğin bir mekanı düzenlemek için seçiliyken bir kez daha dokun.</div>' : ''}
          <div class="pl-own" style="margin-top:10px"><input id="scPlIcon" maxlength="4" placeholder="📍" value="${esc(sc.placeIcon || '')}"><input id="scPlName" maxlength="40" placeholder="Sadece bu senaryoya özel mekan (kaydedilmez)" value="${esc(sc.placeName || '')}"></div>
          </div>
        </div>`;
    }

    // 📜 Olaylar paneli: dikey zaman çizelgesi; karta dokun → ayrıntı, ⠿ sürükle → sırala, ＋ → araya ekle
    function eventsPanel() {
      const evs = sc.events.map(evLive), n = evs.length, open = ui.scOpen || (ui.scOpen = new Set()), fresh = ui.scNew || new Set();
      ui.scNew = null;
      const scPl = scPlaceName(sc) ? `${scPlaceIcon(sc)} ${scPlaceName(sc)}` : '';
      let curPl = scPl;
      const ins = i => `<div class="tl-ins"><button type="button" data-ins="${i}" aria-label="Buraya olay ekle">＋</button></div>`;
      const ocName = o => o.text || '↪ ' + ((allEvents().find(x => x.id === o.next) || {}).title || '');
      const rows = evs.map((e, i) => {
        const raw = sc.events[i], look = e.sub && e.sub !== '§rnd' ? withSub(e, e.sub) : e;
        const p = evPlace(e), pl = p ? `${p.icon} ${p.name}` : '', t = evTime(e), lv = levelOf(look);
        const subs = (e.subs || []).filter(s => s.title), ocs = e.outcomes || [], isOpen = open.has(raw.id);
        const moved = pl && pl !== curPl;
        if (moved) curPl = pl;
        // kart metni: başlıkla ve zaman etiketiyle aynı olan satırlar tekrar edilmez
        const lines = evText(look, sc).split('\n');
        if (t && lines[0] === `🕰️ ${t}`) lines.shift();
        if (!look.text && !(look.mix || []).length) lines.shift();
        const body = lines.join('\n').trim();
        return `${ins(i)}${moved ? `<div class="tl-move"><span>📍 ${esc(pl)}</span></div>` : ''}
          <div class="tl-ev${evCls(look)}${isOpen ? ' open' : ''}${fresh.has(raw.id) ? ' fresh' : ''}"${evStyle(look)} data-i="${i}">
            <div class="tl-node">${look.emojis ? esc(look.emojis) : i + 1}</div>
            <div class="tl-card" data-tog>
              <div class="tl-head"><span class="tl-n">${i + 1}</span><b>${esc(look.title || 'Olay')}</b>${raw.sub === '§rnd' ? '<em class="tl-rnd" title="Alt derece rastgele">🎲</em>' : ''}
                <button type="button" class="tl-grip" data-drag aria-label="Sürükleyerek sırala">⠿</button></div>
              ${t || p || lv || subs.length || ocs.length ? `<div class="tl-meta">${t ? `<em>🕰️ ${esc(t)}</em>` : ''}${p ? `<em>${esc(pl)}</em>` : ''}${lv ? `<em>📶 ${esc(lv.label)}</em>` : ''}${subs.length ? `<em>🪜 ${subs.length}</em>` : ''}${ocs.length ? `<em>🎲 ${ocs.length} sonuç</em>` : ''}</div>` : ''}
              ${body ? `<div class="tl-text">${esc(body)}</div>` : ''}
              ${isOpen ? `<div class="tl-more">
                ${e.desc ? `<div class="tl-desc">📝 ${esc(e.desc)}</div>` : ''}
                ${ocs.length ? `<div class="tl-ocs">${ocs.map(o => `<div class="tl-oc"><i style="width:${Math.max(0, Math.min(100, +o.pct || 0))}%"></i><span>${esc(ocName(o))}</span><b>%${esc(o.pct)}</b></div>`).join('')}</div>` : ''}
                ${subs.length ? `<label class="tl-subrow">🪜 Alt derece <select class="mo-subsel" data-subsel="${i}"><option value="">Varsayılan</option><option value="§rnd"${raw.sub === '§rnd' ? ' selected' : ''}>🎲 Rastgele</option>${subs.map(s => `<option value="${esc(s.id)}"${raw.sub === s.id ? ' selected' : ''}>${esc(s.title)}</option>`).join('')}</select></label>` : ''}
                <div class="tl-acts">
                  ${i > 0 ? '<button type="button" data-up>⬆️ Yukarı</button>' : ''}${i < n - 1 ? '<button type="button" data-down>⬇️ Aşağı</button>' : ''}
                  <button type="button" data-edit>✏️ Düzenle</button><button type="button" data-dup>⧉ Çoğalt</button><button type="button" data-swap>🎲 Değiştir</button><button type="button" data-rm class="danger">✕ Kaldır</button>
                </div></div>` : ''}
            </div>
          </div>`;
      }).join('');
      const count = f => evs.filter(f).length;
      return `
        <div class="tl-stats">
          <div><b>${n}</b><small>olay</small></div>
          <div><b>${count(e => evPlace(e))}</b><small>mekanlı</small></div>
          <div><b>${count(e => (e.outcomes || []).length)}</b><small>sonuçlu</small></div>
          <div><b>${count(e => (e.subs || []).some(s => s.title))}</b><small>alt dereceli</small></div>
        </div>
        <div class="tl-add">
          <button type="button" id="scPool"><i>➕</i><b>Havuzdan</b><small>bir ya da birkaç</small></button>
          <button type="button" id="scWrite"><i>✍️</i><b>Kendin yaz</b><small>bu senaryoya özel</small></button>
          <button type="button" id="scRand"><i>🎲</i><b>Rastgele</b><small>havuzdan bir olay</small></button>
        </div>
        <input class="pk-search" id="scHash" placeholder="# yaz, olay ekle…" autocomplete="off">
        <div class="tl${n ? '' : ' empty'}" id="scTl">
          <div class="tl-cap"><i>🎬</i><span><b>Başlangıç</b><small>${esc([timeLabel(sc), scPl].filter(Boolean).join(' · ') || 'zaman ve mekan 📋 Senaryo sekmesinde')}</small></span></div>
          ${rows || `<div class="tl-empty"><b>Henüz olay yok</b><small>Olaylar sohbette sırayla 📜 kart olarak gelir. Yukarıdan ekle.</small></div>`}
          ${n ? ins(n) : ''}
          <div class="tl-cap end"><i>🏁</i><span><b>Son</b><small>sonra sohbet serbestçe sürer</small></span></div>
        </div>
        ${n ? `<div class="tl-tools"><small>Karta dokun: ayrıntılar · ⠿ sürükle: sırala · ＋ araya ekle</small>
          <button type="button" class="chip" id="scOpenAll">${open.size && evs.every((e, i) => open.has(sc.events[i].id)) ? '▴ Hepsini kapat' : '▾ Hepsini aç'}</button>
          <button type="button" class="chip" id="scClear">🧹 Hepsini kaldır</button></div>` : ''}`;
    }

    $('#scTitle').onchange = e => { sc.title = e.target.value.trim() || 'Adsız senaryo'; save(); };
    view.querySelectorAll('[data-start]').forEach(b => { b.onclick = () => startScenario(sc); });
    if (evTab) return bindEvents();
    // 🕰️ / 📍 / 👥 özetine dokununca o bölüm açılır ve ona kayar
    if (ui.scGoto) {
      const el = $(`#scGo-${ui.scGoto}`);
      ui.scGoto = null;
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    }
    $('#scDesc').onchange = e => { sc.desc = e.target.value.trim(); save(); };
    $('#scExport').onclick = () => exportScenarios([sc]);
    const addTag = () => {
      const v = $('#scTagIn').value.trim();
      if (!v) return;
      const t = allScTags().find(x => x.toLocaleLowerCase('tr') === v.toLocaleLowerCase('tr')) || v;
      keepTag('scTagList', t);
      set({ tags: [...new Set([...(sc.tags || []), t])] });
    };
    $('#scTagAdd').onclick = addTag;
    $('#scTagIn').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); addTag(); } };
    if ($('#scCoverRm')) $('#scCoverRm').onclick = () => set({ cover: '' });
    // kapak: seçili karakterlerin (yoksa tüm karakterlerin) fotoğraflarından ya da cihazdan
    $('#scCover').onclick = () => {
      const from = scChars(sc).length ? scChars(sc) : chars();
      const pics = [...new Set(from.flatMap(c => [c.photo, ...(c.album || [])]).filter(Boolean))];
      const sh = sheet(`
        <div class="sheet-grip"></div>
        <h3>🖼️ Senaryo kapağı</h3>
        <label class="btn ghost block photo-up">📁 Cihazdan seç<input type="file" accept="image/*" id="cvFile" hidden></label>
        ${GAL ? `<button type="button" class="btn ghost block photo-up" id="cvGal">🖼️ ${esc(GAL.name)}'den seç</button>` : ''}
        ${pics.length ? `<div class="sec-title">${scChars(sc).length ? 'Karakterlerin fotoğrafları' : 'Tüm karakterler'}</div>
          <div class="pick-photos">${pics.map((s, i) => `<button type="button" data-cv="${i}"><img src="${esc(s)}" alt="" loading="lazy"></button>`).join('')}</div>`
          : '<div class="about">Karakterlerin fotoğrafı yok; cihazından seçebilirsin.</div>'}`, 'light');
      sh.el.onclick = e => {
        if (e.target.closest('#cvGal')) { sh.close(); galleryPicker({ title: 'Senaryo kapağı' }, ([u]) => set({ cover: u })); return; }
        const b = e.target.closest('[data-cv]'); if (b) { sh.close(); set({ cover: pics[+b.dataset.cv] }); }
      };
      sh.el.querySelector('#cvFile').onchange = async e => {
        const f = e.target.files[0];
        if (!f) return;
        try { const src = await readPhoto(f, 900); sh.close(); set({ cover: src }); } catch (err) { notify('Fotoğraf okunamadı', '⚠️'); }
      };
    };
    $('#scTime').onchange = e => { sc.timeNote = e.target.value.trim(); save(); draw(); };
    $('#scPlName').onchange = e => set({ placeName: e.target.value.trim() });
    $('#scPlIcon').onchange = e => set({ placeIcon: e.target.value.trim() });
    $('#scPlRoll').onclick = () => set({ place: pickOne(allPlaces().filter(p => p.id !== sc.place)).id, placeName: '', placeIcon: '' });
    $('#scPlAdd').onclick = () => placeEditSheet(null, p => set({ place: p.id, placeName: '', placeIcon: '' }));
    view.onclick = e => {
      const b = e.target.closest('button');
      if (!b) return;
      const d = b.dataset;
      if (d.goto) { ui.scGoto = d.goto; if (fold[d.goto]) { fold[d.goto] = false; moFold(fold); } return draw(); }
      if (d.fold) { fold[d.fold] = !fold[d.fold]; moFold(fold); return draw(); }
      if (d.stag) { const tg = sc.tags || []; return set({ tags: tg.includes(d.stag) ? tg.filter(x => x !== d.stag) : [...tg, d.stag] }); }
      if (d.pl && d.pl === sc.place && !sc.placeName && d.pl.startsWith('u:')) {
        return placeEditSheet(MO().places.find(p => p.id === d.pl), p => set(p ? { place: p.id } : { place: '' }));
      }
      if (d.ch) { const has = sc.chars.includes(d.ch); set({ chars: has ? sc.chars.filter(x => x !== d.ch) : [...sc.chars, d.ch] }); return; }
      if (d.part) return set({ part: sc.part === d.part ? '' : d.part });
      if (d.day) return set({ day: sc.day === d.day ? '' : d.day });
      if (d.season) return set({ season: sc.season === d.season ? '' : d.season });
      if (d.pl) return set({ place: d.pl, placeName: '', placeIcon: '' });
    };
    $('#scReroll').onclick = () => {
      const r = randomScenario();
      set({ part: r.part, day: r.day, season: r.season, place: r.place, placeName: '', placeIcon: '', events: r.events, chars: sc.chars.length ? sc.chars : r.chars });
    };
    $('#scCopy').onclick = () => addScenario({ ...JSON.parse(JSON.stringify(sc)), id: Store.uid(), title: sc.title + ' (kopya)', created: Date.now() });
    $('#scDel').onclick = () => {
      if (!confirm('Bu senaryo silinsin mi? (Başlattığın sohbetler kalır)')) return;
      MO().scenarios = MO().scenarios.filter(s => s.id !== sc.id);
      save(); location.hash = '#/monia';
    };

    // 📜 Olaylar panelinin düğmeleri; at: araya ekleme sırası (yoksa sona)
    function bindEvents() {
      const addAt = (list, at) => {
        if (!list.length) return;
        sc.events.splice(at == null ? sc.events.length : at, 0, ...list);
        ui.scNew = new Set(list.map(x => x.id));
        save(); draw();
      };
      const randomEv = () => {
        const pool = allEvents().filter(e => !sc.events.some(x => x.title === e.title));
        if (!pool.length) { notify('Havuzda eklenmemiş olay kalmadı', '🎲'); return null; }
        return evCopy(pickOne(pool));
      };
      // havuzdan: ayrı ayrı olay olarak ya da 🧩 tek satırda birleşik (açıklaması sonra yazılır)
      const fromPool = at => poolPicker({ title: '➕ Havuzdan olay ekle', merge: true }, (evs, merged) => {
        if (merged && evs.length > 1) {
          const ev = { id: Store.uid(), title: evs.map(e => e.title).join(' + '), text: '', cat: 'mine', mix: evs.map(e => e.title) };
          addAt([ev], at); writeEvent(ev);
          return;
        }
        addAt(evs.map(evCopy), at);
      });
      const addRandom = at => { const x = randomEv(); if (x) addAt([x], at); };
      $('#scPool').onclick = () => fromPool();
      $('#scWrite').onclick = () => writeEvent(null);
      $('#scRand').onclick = () => addRandom();
      hashSuggest($('#scHash'), (e, sub) => {
        const x = evCopy(e);
        if (sub) x.sub = sub;
        useEvents([e.id]);
        addAt([x]);
        $('#scHash').focus();
      }, { whole: true });
      view.querySelectorAll('[data-subsel]').forEach(s => { s.onclick = e => e.stopPropagation(); s.onchange = () => { const ev = sc.events[+s.dataset.subsel]; if (s.value) ev.sub = s.value; else delete ev.sub; save(); draw(); }; });
      const open = ui.scOpen;
      if ($('#scOpenAll')) $('#scOpenAll').onclick = () => {
        const all = sc.events.every(e => open.has(e.id));
        sc.events.forEach(e => all ? open.delete(e.id) : open.add(e.id));
        draw();
      };
      if ($('#scClear')) $('#scClear').onclick = () => {
        if (!confirm(`${sc.events.length} olayın hepsi bu senaryodan kaldırılsın mı?`)) return;
        sc.events = []; save(); draw();
      };
      view.onclick = e => {
        const b = e.target.closest('button'), d = b ? b.dataset : {};
        if (d.goto) { ui.scGoto = d.goto; if (fold[d.goto]) { fold[d.goto] = false; moFold(fold); } location.hash = base; return; }
        if (d.ins != null) return insertSheet(+d.ins);
        const row = e.target.closest('.tl-ev');
        if (!row || 'drag' in d) return;
        const i = +row.dataset.i, ev = sc.events[i];
        if (!b) { if (e.target.closest('[data-tog]') && !e.target.closest('.tl-more')) { open.has(ev.id) ? open.delete(ev.id) : open.add(ev.id); draw(); } return; }
        if ('up' in d || 'down' in d) { const j = 'up' in d ? i - 1 : i + 1; [sc.events[i], sc.events[j]] = [sc.events[j], sc.events[i]]; ui.scNew = new Set([ev.id]); save(); draw(); }
        if ('edit' in d) writeEvent(ev);
        if ('dup' in d) { const x = { ...JSON.parse(JSON.stringify(ev)), id: Store.uid() }; open.add(x.id); addAt([x], i + 1); }
        if ('swap' in d) { const x = randomEv(); if (x) { sc.events.splice(i, 1); open.add(x.id); addAt([x], i); } }
        if ('rm' in d) {
          row.classList.add('gone');
          setTimeout(() => { sc.events.splice(sc.events.indexOf(ev), 1); open.delete(ev.id); save(); draw(); }, 220);
        }
      };
      // ＋ araya ekle: aynı üç yol, o sıraya
      function insertSheet(at) {
        const sh = sheet(`
          <div class="sheet-grip"></div>
          <h3>＋ ${at + 1}. sıraya olay ekle</h3>
          <div class="tl-add">
            <button type="button" data-insk="pool"><i>➕</i><b>Havuzdan</b></button>
            <button type="button" data-insk="write"><i>✍️</i><b>Kendin yaz</b></button>
            <button type="button" data-insk="rand"><i>🎲</i><b>Rastgele</b></button>
          </div>`, 'light');
        sh.el.onclick = e => {
          const b = e.target.closest('[data-insk]');
          if (!b) return;
          sh.close();
          const k = b.dataset.insk;
          if (k === 'pool') fromPool(at); else if (k === 'write') writeEvent(null, at); else addRandom(at);
        };
      }
      // ⠿ sürükle-bırak sıralama (fare ve dokunma)
      const tl = $('#scTl');
      tl.addEventListener('pointerdown', e => {
        const g = e.target.closest('[data-drag]');
        if (!g) return;
        e.preventDefault();
        const row = g.closest('.tl-ev'), from = +row.dataset.i, top0 = row.getBoundingClientRect().top;
        tl.classList.add('drag-on');
        const rows = [...tl.querySelectorAll('.tl-ev')], mids = rows.map(r => { const r0 = r.getBoundingClientRect(); return r0.top + r0.height / 2; });
        const fix = top0 - row.getBoundingClientRect().top, y0 = e.clientY;
        tl.style.setProperty('--sh', `${row.offsetHeight + 10}px`);
        row.classList.add('dragging');
        let to = from;
        g.setPointerCapture(e.pointerId);
        const move = ev => {
          const y = ev.clientY;
          row.style.transform = `translateY(${y - y0 + fix}px)`;
          to = from;
          mids.forEach((m, j) => { if (j < from && y < m) to = Math.min(to, j); if (j > from && y > m) to = Math.max(to, j); });
          rows.forEach((r, j) => { r.classList.toggle('shift-down', j >= to && j < from); r.classList.toggle('shift-up', j > from && j <= to); });
        };
        const end = () => {
          g.removeEventListener('pointermove', move);
          if (to !== from) { const [x] = sc.events.splice(from, 1); sc.events.splice(to, 0, x); ui.scNew = new Set([x.id]); save(); }
          draw();
        };
        g.addEventListener('pointermove', move);
        g.addEventListener('pointerup', end, { once: true });
        g.addEventListener('pointercancel', end, { once: true });
      });
    }

    // tek seferlik olay yaz / düzenle (kalıp olarak da kaydedilebilir); at: yeni olayın sırası
    function writeEvent(ev, at) {
      const sh = sheet(`
        <div class="sheet-grip"></div>
        <h3>${ev ? '✏️ Olayı düzenle' : '✍️ Olay yaz'}</h3>
        <form id="wForm" autocomplete="off">
          <div class="field" style="margin-top:0"><textarea id="wText" rows="3" maxlength="400" placeholder="{ben} sana bir sır veriyor… (eklemeler varsa: açıklaması)">${esc(ev ? ev.text || ((ev.mix || []).length ? '' : ev.title) : '')}</textarea></div>
          <div class="mo-vars">Değişkenler: <code>{ben}</code> · <code>{sen}</code> · <code>{mekan}</code> · <code>{zaman}</code></div>
          <div class="field"><label>📝 Açıklama <small>· sohbette görünmez</small></label><input id="wDesc" maxlength="1000" value="${esc(ev ? ev.desc || '' : '')}" placeholder="Bu olay nedir, ne zaman kullanılır?"></div>
          <div class="field"><label>🧩 Eklemeler <small>· tek satırda birlikte olacaklar; üstteki metin sohbette altında görünür</small></label><div id="wMix"></div></div>
          <div class="field"><label>🕰️ Zaman</label><select id="wPart"><option value="">Senaryonun zamanı</option>
            ${MD.parts.map(p => `<option value="${p.id}"${ev && ev.part === p.id ? ' selected' : ''}>${p.icon} ${esc(p.label)}</option>`).join('')}</select></div>
          <div class="field"><input id="wWhen" maxlength="60" value="${esc(ev ? ev.when || '' : '')}" placeholder="Zaman notu (ör. ertesi sabah)"></div>
          <div class="field"><label>📍 Mekan</label><select id="wPlace"><option value="">Senaryonun mekanı</option>
            ${allGroups().map(g => { const ps = allPlaces().filter(p => inGroup(p, g)); return ps.length ? `<optgroup label="${esc(g.icon + ' ' + g.name)}">${ps.map(p => `<option value="${esc(p.id)}"${ev && ev.place === p.id ? ' selected' : ''}>${esc(p.icon + ' ' + p.name)}</option>`).join('')}</optgroup>` : ''; }).join('')}</select></div>
          <div class="field"><label>Havuza da ekle</label><select id="wKeep"><option value="">Hayır, sadece bu senaryoda</option>
            ${moCats().map(c => `<option value="${c.id}">${c.icon} ${esc(c.label)} kategorisine</option>`).join('')}</select></div>
          <button class="btn primary block" type="submit" style="margin-top:12px">Kaydet</button>
          ${ev ? '' : '<button class="btn ghost block" type="button" id="wFull" style="margin-top:8px">📝 Detaylı editörde yaz</button>'}
        </form>`, 'light');
      setTimeout(() => sh.el.querySelector('#wText').focus(), 250);
      const mix = ev && ev.mix ? [...ev.mix] : [];
      const drawMix = () => {
        sh.el.querySelector('#wMix').innerHTML = mixRow(mix);
        const inp = sh.el.querySelector('.mo-mixin');
        inp.onkeydown = e => {
          if (e.key !== 'Enter') return;
          e.preventDefault();
          const v = inp.value.trim();
          if (v && !mix.includes(v)) { mix.push(v); drawMix(); sh.el.querySelector('.mo-mixin').focus(); }
        };
      };
      drawMix();
      sh.el.querySelector('#wMix').onclick = e => {
        const rm = e.target.closest('[data-mixrm]');
        if (rm) { mix.splice(+rm.dataset.mixrm, 1); drawMix(); return; }
        if (e.target.closest('[data-mixadd]')) poolPicker({ title: '🧩 Eklemeler', skip: mix }, evs => { evs.forEach(x => { if (!mix.includes(x.title)) mix.push(x.title); }); drawMix(); });
      };
      const full = sh.el.querySelector('#wFull');
      if (full) full.onclick = () => {
        sh.close();
        ui.moReturn = sc.id;
        ui.evDraft = { for: 'yeni', title: '', cat: 'mine', text: sh.el.querySelector('#wText').value, steps: [], opener: '', starter: '', tones: [], note: '',
          part: sh.el.querySelector('#wPart').value, when: sh.el.querySelector('#wWhen').value, place: sh.el.querySelector('#wPlace').value, mix: [...mix], tags: [], desc: sh.el.querySelector('#wDesc').value };
        location.hash = '#/monia/olay/yeni';
      };
      topSave(sh, () => sh.el.querySelector('#wForm').requestSubmit());
      sh.el.querySelector('#wForm').onsubmit = e => {
        e.preventDefault();
        const text = sh.el.querySelector('#wText').value.trim();
        if (!text && !mix.length) return;
        const title = mix.length ? mix.join(' + ') : text.replace(/\{\w+\}/g, '').trim().slice(0, 30) || 'Olay';
        const keep = sh.el.querySelector('#wKeep').value;
        const wt = { part: sh.el.querySelector('#wPart').value, when: sh.el.querySelector('#wWhen').value.trim(), place: sh.el.querySelector('#wPlace').value, mix: [...mix], desc: sh.el.querySelector('#wDesc').value.trim() };
        if (ev) Object.assign(ev, { text, title: ev.title && ev.text && !ev.mix ? ev.title : title }, wt);
        else { const x = { id: Store.uid(), title, text, cat: keep || 'mine', ...wt }; sc.events.splice(at == null ? sc.events.length : at, 0, x); ui.scNew = new Set([x.id]); }
        if (keep) MO().events.push({ ...evCopy(ev || { title, text, ...wt }), cat: keep });
        save(); sh.close(); draw();
      };
    }
  }

  // Hikayeyi başlat: yeni sohbet + mekan/zaman kartı + senaryo notu; olaylar sohbette sırayla 📜 kart olur
  function startScenario(sc0, chosen) {
    // karakter seçilmemişse şimdi sorulur (senaryoya kaydedilmez)
    if (!chosen && !scChars(sc0).length) { pickCharsSheet(sc0, ids => startScenario(sc0, ids)); return; }
    const sc = chosen ? { ...sc0, chars: chosen } : sc0;
    const ms = scChars(sc);
    let t;
    if (ms.length === 1) t = newThread(ms[0], sc.title);
    else { t = { id: Store.uid(), group: true, members: ms.map(m => m.id), title: sc.title, created: Date.now(), opened: 0 }; threads().push(t); }
    const pl = placeOfSc(sc), first = ms[0].name.split(' ')[0];
    const hint = pl && !sc.placeName ? pickOne(pl.hints).replace(/\{o\}/g, first) : '';
    const now = Date.now(), list = msgsOf(t), tl = timeLabel(sc);
    if (pl || sc.placeName) list.push({ id: Store.uid(), from: 'sys', ts: now, text: [tl, hint].filter(Boolean).join(' · '),
      scene: { place: sc.placeName ? '' : sc.place, icon: scPlaceIcon(sc), name: scPlaceName(sc), hint } });
    else if (tl) list.push({ id: Store.uid(), from: 'sys', ts: now, text: `🕰️ ${tl}` });
    const evs = sc.events.map(e => scEventOut(evLive(e), sc));
    const plan = sc.events.map((e, i) => `${i + 1}) ${evText(e, sc, true)}`).join('  ');
    if (evs.length || sc.desc) list.push({ id: Store.uid(), from: 'sys', ts: now + 1,
      text: `🎬 ${sc.title}${sc.desc ? `\n${sc.desc}` : ''}${evs.length ? `\n📜 ${plan}` : ''}` });
    t.scenario = { id: sc.id, events: evs, i: 0, chars: sc.chars };
    save();
    location.hash = `#/chat/${t.id}`;
  }

  // Sohbete giden olay: metin (değişkenler dolu), mekan, derecesine göre ayarlı renk, emoji, olası sonuçlar
  // 🪜 alt derece: seçilen (subId, yoksa olayın varsayılanı) ya da rastgele; olayın adı ve metni onunla değişir
  function withSub(e, subId) {
    const subs = (e.subs || []).filter(s => s.title);
    if (!subs.length) return e;
    const id = subId !== undefined ? subId : e.sub;
    const s = subs.find(x => x.id === id) || pickOne(subs);
    return { ...e, title: s.title, text: s.text || e.text, color: s.color || e.color, emojis: s.emojis || e.emojis, level: s.level || '',
      vivid: s.vivid != null && s.vivid !== '' ? s.vivid : undefined, subOf: e.title, subId: s.id, subs: [] };
  }
  // birden çok olay seçildiyse alt derecesi olanlar için sırayla sorar; done(seçilenler: [{ e, sub }])
  function askSubs(evs, done, out = []) {
    const i = out.length;
    if (i >= evs.length) return done(out);
    const e = evs[i], subs = (e.subs || []).filter(s => s.title);
    if (!subs.length) return askSubs(evs, done, [...out, { e, sub: undefined }]);
    const sh = sheet(`
      <div class="sheet-grip"></div>
      <h3>🪜 ${evEmo(e)}${esc(e.title)} <small>· alt derece</small></h3>
      <div class="sub-pick">
        <button type="button" class="sub-opt rnd" data-subpick="">🎲<b>Rastgele</b><small>${subs.length} dereceden biri</small></button>
        ${subs.map((s, j) => `<button type="button" class="sub-opt${e.sub === s.id ? ' def' : ''}" data-subpick="${esc(s.id)}"${evColor(withSub(e, s.id)) ? ` style="--sbc:${evColor(withSub(e, s.id))}"` : ''}><em>${esc(s.emojis || '') || j + 1}</em><b>${esc(s.title)}</b>${s.text ? `<small>${esc(s.text)}</small>` : ''}${e.sub === s.id ? '<i>varsayılan</i>' : ''}</button>`).join('')}
      </div>`, 'light');
    sh.el.onclick = ev => {
      const b = ev.target.closest('[data-subpick]');
      if (!b) return;
      sh.close();
      askSubs(evs, done, [...out, { e, sub: b.dataset.subpick || '§rnd' }]);
    };
  }

  function scEventOut(e, sc) {
    e = withSub(e);
    const p = evPlace(e), o = p ? { text: evText(e, sc), place: p.id, icon: p.icon, name: p.name } : { text: evText(e, sc) };
    if (evColor(e)) o.color = evColor(e);
    if (e.emojis) o.emojis = e.emojis;
    if (levelOf(e)) o.level = levelOf(e).label;
    const shared = sharedOf(e), outs = shared ? shared.outs : e.outcomes;
    if ((outs || []).length) o.outcomes = outs.map(x => ({ text: x.text ? evText({ text: x.text }, sc, true) : '', pct: +x.pct || 0, next: x.next || '', effects: x.effects || [], conds: x.conds || [], ...(x.def ? { def: true } : {}) }));
    // ⚡ olay olunca uygulanan etkiler (sonuçtan sonra)
    if ((e.onEffects || []).length) o.onEffects = e.onEffects;
    // hangi olay olduğu (🔒 "olduysa / olmadıysa" şartları için)
    o.evId = e.src || e.id || '';
    if (e.subId) o.subId = e.subId;
    // senaryodaki karakter bu olayı seviyor / sevmiyor mu
    const ids = [e.id, e.src, e.base].filter(Boolean);
    const FEEL_SAY = { likes: 'bunu sever', dislikes: 'bunu sevmez', allows: 'buna izin verir', denies: 'buna izin vermez' };
    const feel = scChars(sc).flatMap(m => [...FEELS, ...PERMS].filter(f => (m[f.key] || []).some(x => ids.includes(x))).map(f => `${f.icon} ${m.name.split(' ')[0]} ${FEEL_SAY[f.key]}`));
    if (feel.length) o.text += '\n' + feel.join(' · ');
    return o;
  }
  /* 🔒 sonuç şartları (hepsi tutmalı): { k: 'had', ev } bu hikayede o olay olduysa · { k: 'not', ev } olmadıysa ·
   * { k: 'p', p: parametre, op: '>=' | '<=', v } karakterin değeri. Tutmazsa sonuç 🛡️ engellenir.
   * ctx: { done: Set(olmuş olay id'leri), chars: [karakterler] } */
  const condParams = () => evParams().filter(p => p.prm || (p.f && !['choice', 'toggle'].includes(p.f.type)));
  const condBools = () => evParams().filter(p => p.bool);
  // olay ya da kategorisi bu etiketi taşıyor mu (ör. 'if' → şartlarda üstte, 'Event' → sohbette üstte)
  // exact: sadece olayın kendi etiketi, harfi harfine (ör. sohbette 'event'; kategorilerdeki 'Event' sevdiği/sevmediği içindir)
  const hasTag = (e, t, exact) => {
    if (exact) return (e.tags || []).includes(t);
    const low = x => String(x).toLocaleLowerCase('tr'), tt = low(t), cat = moCats().find(c => c.id === (e.cat || 'mine')) || {};
    return [...(e.tags || []), ...(cat.tags || [])].some(x => low(x) === tt);
  };
  const CHAT_TOP_TAG = 'event';
  // olay seçim listesi: etiketliler üstte ayrı grupta
  const evOptions = (tag, cur, skip) => {
    const evs = allEvents().filter(x => x.id !== skip), top = evs.filter(x => hasTag(x, tag)), rest = evs.filter(x => !hasTag(x, tag));
    const op = x => `<option value="${esc(x.id)}"${x.id === cur ? ' selected' : ''}>${esc((x.emojis ? x.emojis + ' ' : '') + x.title)}</option>`;
    return top.length ? `<optgroup label="🏷️ ${esc(tag)}">${top.map(op).join('')}</optgroup><optgroup label="Diğer olaylar">${rest.map(op).join('')}</optgroup>` : rest.map(op).join('');
  };
  // sonuç etkisinin yazısı: 📈 Aşk +10 · 🔘 Hamile → Evet
  const effLabel = ef => {
    const p = evParams().find(x => x.id === ef.p);
    if (p && p.bool) return `🔘 ${p.label} → ${+ef.d > 0 ? 'Evet' : 'Hayır'}`;
    return `${+ef.d > 0 ? '📈' : '📉'} ${p ? p.label : ef.p} ${+ef.d > 0 ? '+' : ''}${+ef.d}`;
  };
  function condText(cd) {
    if (cd.k === 'p') { const p = evParams().find(x => x.id === cd.p); return `📊 ${p ? p.label : cd.p} ${cd.op === '<=' ? '≤' : '≥'} ${cd.v}`; }
    if (cd.k === 'b') { const p = evParams().find(x => x.id === cd.p); return `🔘 ${p ? p.f.label : cd.p} ${cd.v ? 'ise' : 'değilse'}`; }
    const ev = allEvents().find(x => x.id === cd.ev);
    return `${cd.k === 'had' ? '📜' : '🚫'} ${ev ? ev.title : '?'} ${cd.k === 'had' ? 'olduysa' : 'olmadıysa'}`;
  }
  function condOk(cd, ctx) {
    if (cd.k === 'had') return ctx.done.has(cd.ev);
    if (cd.k === 'not') return !ctx.done.has(cd.ev);
    if (cd.k === 'b') { const id = String(cd.p).slice(2); return (ctx.chars.length ? ctx.chars : [{}]).some(ch => !!(ch.fields || {})[id] === !!cd.v); }
    if (cd.k === 'p') {
      const p = evParams().find(x => x.id === cd.p);
      if (!p) return true;
      return (isMine(p) ? [S().user] : ctx.chars.length ? ctx.chars : [{}]).some(ch => {
        const v = p.prm ? paramVal(ch, p.prm) : +((ch.fields || {})[p.f.id]) || 0;
        return cd.op === '<=' ? v <= +cd.v : v >= +cd.v;
      });
    }
    return true;
  }
  // tutmayan ilk şart (yoksa null)
  const outcomeBlock = (out, ctx) => (out.conds || []).find(cd => !condOk(cd, ctx)) || null;
  /* sonucu belirle: { out } · şart tutmadıysa ⭐ varsayılan sonuç { out, fallback } · o da yoksa { blocked } · hiç çıkmadıysa null */
  function resolveOutcome(outs, ctx) {
    outs = fertAdjust(outs, ctx.chars);
    const out = rollOutcome(outs);
    if (!out) return null;
    const block = outcomeBlock(out, ctx);
    if (!block) return { out };
    const miss = { text: String(out.text || '').replace(PARAM_WORD, '').trim(), why: condText(block), pct: out.pct };
    const def = (outs || []).find(o => o.def && o !== out && !outcomeBlock(o, ctx));
    return def ? { out: def, fallback: miss } : { blocked: miss };
  }

  /* 🌱 doğurganlık: hamile bırakan sonuçların (🔘 Hamile → Evet ya da {+Hamile}) yüzdesi karakterin doğurganlığıyla ölçeklenir:
   * %50 olduğu gibi, %0 kısır = hiç, %100 = iki katı. Aradaki fark diğer sonuçlara oranla dağılır (toplam aynı kalır).
   * Değer girilmemişse %50 sayılır; grupta karakterlerin ortalaması */
  const isPreg = o => (o.effects || []).some(ef => ef.p === 'f:hamile' && +ef.d > 0) || /\{\+\d*\s*hamile\}/i.test(o.text || '');
  /* 🎈💊 bitiş korunma sonucu (hamilelik sonucu olan bitişte, hamile değilken): kondom takılıysa %5 💥 yırtık / %3 🎈 içeride kalır,
   * hap izni varsa %96 hap korur (👶 gelmez) / %4 💊 hapı unuttu, korunmasızsa (Nothing / bebek denemesi yok) %20 💊 sabah hapı.
   * p: { hamile, condom, pill, nothing, baby } → 'tear' | 'slip' | 'pillok' | 'forgot' | 'pill' (sabah hapı) | '' */
  const FIN_PROT = { tear: { pct: 5, ic: '💥', label: 'Kondom yırtık çıktı' }, slip: { pct: 3, ic: '🎈', label: 'Kondom içeride kaldı' },
    forgot: { pct: 4, ic: '💊', label: 'Hapı unuttu' }, pillok: { pct: 96, ic: '💊', label: 'Hap korudu' }, pill: { pct: 20, ic: '💊', label: 'Sabah hapı alındı' } };
  const finProtOn = (outs, p) => !p.hamile && (outs || []).some(isPreg) && (p.condom || p.pill || (!p.nothing && !p.baby));
  const finProtRoll = (outs, p) => {
    if (!finProtOn(outs, p)) return '';
    const r = Math.random() * 100;
    return p.condom ? (r < FIN_PROT.tear.pct ? 'tear' : r < FIN_PROT.tear.pct + FIN_PROT.slip.pct ? 'slip' : '') : p.pill ? (r < FIN_PROT.forgot.pct ? 'forgot' : 'pillok') : r < FIN_PROT.pill.pct ? 'pill' : '';
  };
  /* 🎲 bitiş ek sonuçları (Cumming olaylarında, birbirinden bağımsız): s = { risk (korunmasız içine), preg (bu bitişte hamile kaldı), hamile, milk (🍼 Süt), dressed, rough } */
  const FIN_EXTRA = { scare: { pct: 15, ic: '😰', label: 'Gecikme korkusu', when: 'korunmasız bitişte hamile kalmadıysa' }, milk: { pct: 25, ic: '🍼', label: 'Süt geldi', when: 'hamileyse ya da Süt ≥ 60' },
    stain: { pct: 15, ic: '🧾', label: 'İz kaldı', when: 'kıyafet giyiliyken bitişte' }, shaky: { pct: 20, ic: '🦵', label: 'Bacakları titriyor', when: 'Rough / Brutal Mode' } };
  const finExtraOn = (k, s) => k === 'scare' ? !!s.risk && !s.preg && !s.hamile : k === 'milk' ? !!s.hamile || +s.milk >= 60 : k === 'stain' ? !!s.dressed : k === 'shaky' ? !!s.rough : false;
  const finExtraRoll = s => Object.keys(FIN_EXTRA).filter(k => finExtraOn(k, s) && Math.random() * 100 < FIN_EXTRA[k].pct);
  /* 🩸 döngü takvimi ve 🤰 hamilelik zaman çizelgesi: karakterin "yaşadığı" sohbet dakikaları (c.life; 🕰️ saat ilerledikçe artar).
   * 28 günlük döngü: 1–5 regl, 11–16 riskli (doğurganlık ×1,8), gerisi düşük. Hamilelikte bir hafta = 2 saat sohbet zamanı (⚡ c.timeX ile hızlanır), 38–42. haftada doğum (dueOf) */
  const PREG_WEEK = 120;
  const cycleDay = c => Math.floor((c.life || 0) / 1440 + (c.cycleOff != null ? +c.cycleOff : +sysHash('cyc' + (c.id || c.name)) % 28)) % 28 + 1;
  const cyclePhase = c => { const d = cycleDay(c); return d <= 5 ? 'regl' : d >= 11 && d <= 16 ? 'riskli' : d <= 10 ? 'erken' : 'gec'; };
  const CYCLE = { regl: { mul: .15, icon: '🩸', label: 'regl' }, erken: { mul: .7, icon: '🌸', label: 'düşük risk' }, riskli: { mul: 1.8, icon: '🔥', label: 'riskli gün' }, gec: { mul: .5, icon: '🌙', label: 'düşük risk' } };
  const pregWeek = c => (c.fields || {}).hamile && c.pregAt != null ? Math.floor(((c.life || 0) - c.pregAt) / PREG_WEEK) + 1 : 0;
  /* 🩹 lohusa dönemi: doğumda c.postAt = c.life; 6 hafta vajinal / anal olaylar kapalı, sonra 🩺 doktor onayı. 👶 c.kids [{ by, at }].
   * ⚡ c.timeX: hamilelik / lohusa zamanı sohbet saatine göre ×1–×8 hızlı akar */
  const POST_WEEKS = 6, TIME_X = [1, 2, 4, 8];
  const postWeek = c => c.postAt != null ? Math.floor(((c.life || 0) - c.postAt) / PREG_WEEK) + 1 : 0;
  const timeX = c => TIME_X.includes(+c.timeX) ? +c.timeX : 1;
  // 🏥 doğum haftası: hamilelik başında 38–42 arası rastgele (en sık 40), c.dueW
  const dueOf = c => c.dueW || (c.dueW = pickOne([38, 39, 39, 40, 40, 40, 41, 41, 42]));
  const kidYoung = c => c.kids ? c.kids.some(k => (c.life || 0) - k.at < 104 * PREG_WEEK) : (c.births || 0) > 0;
  const isPenEv = e => ((e || {}).tags || []).some(t => ['vajinal', 'anal'].includes(String(t).toLocaleLowerCase('tr')));
  /* 🌡️ hormon dalgası: 1–12 bulantı, 13–26 hormon coşkusu, 27+ yorgunluk / şefkat, 🩹 lohusa uykusuz. Etkisi: ⚡ kısayol puanı + cevap ekleri (HORM_LINES).
   * 🤰 karın boyutu 0–4: 13 / 20 / 27 / 36. haftada büyür (çip, ⏩ penceresi, görünüş balonu BELLY_LINES) */
  const hormOf = c => !c ? '' : c.postAt != null ? 'lohusa' : !(c.fields || {}).hamile ? '' : (w => w <= 12 ? 'bulanti' : w <= 26 ? 'libido' : 'yorgun')(pregWeek(c) || 1);
  const HORM = { bulanti: ['🤢', 'bulantı, midesi hassas'], libido: ['🔥', 'hormonları coştu, sürekli istiyor'], yorgun: ['💤', 'çabuk yoruluyor, şefkat istiyor'], lohusa: ['😴', 'uykusuz, hassas'] };
  const bellyOf = c => (w => !w ? 0 : w < 13 ? 0 : w < 20 ? 1 : w < 27 ? 2 : w < 36 ? 3 : 4)(pregWeek(c || {}));
  const BELLY = ['', 'hafif kabarık', 'belirgin karın', 'büyük karın', 'kocaman karın'];
  // 🍼 isim oylaması: c.babyName (doğumda c.kids'e geçer), reddedilenler c.nameNo; kabul şansı ❤️ Aşk'a göre
  const NAME_YES = ['{n}… çok güzel. Evet, {n} olsun 🥹💗', '{n}! Söyleyince içim ısındı, tamam 🥰', 'Karnıma "{n}" diye fısıldadım, tekmeledi; kabul etti galiba 🦶💗'];
  const NAME_NO = ['{n} mi? Hmm… hiç içime sinmedi, başka söyle 🙈', 'Olmaz, {n} eski sevgilimin kuzeninin adı 😅', '{n}… yok, bebeğimize yakışmadı. Bir daha dene 🥺'];
  /* 👨 bebeğin babası: c.babyBy 'hb' kocası (kendi sohbetlerinde), yoksa sen; s = kısa (çip) */
  const babyDad = (c, s) => c.babyBy === 'hb' ? `💍 ${s ? 'kocasından' : `Baba: kocası ${esc(((husbChar(c) || {}).name || '').split(' ')[0])}`}` : `💗 ${s ? 'senden' : 'Baba: sen'}`;
  const kidsLine = c => { const k = c.kidsBy || {}, nm = (c.kids || []).map(x => x.name).filter(Boolean); return k.me || k.hb ? ` (${[k.me ? `💗 ${k.me}` : '', k.hb ? `💍 ${k.hb}` : '', nm.length ? `👶 ${esc(nm.join(', '))}` : ''].filter(Boolean).join(' · ')})` : ''; };
  // 🤰 'hamile' etiketli olay kapısı: hamile değilse ya da hafta e.weeks [min, max] dışındaysa sebep döner ('' = olur)
  const isPregEv = e => ((e || {}).tags || []).some(t => String(t).toLocaleLowerCase('tr') === 'hamile');
  // 💡 karakterin durumuna göre öne çıkan olaylar (⚡ / 🎯 Şimdi / 💭 teklif): 🤰 hamileyse hamilelik, 💍 evliyse 🐂 Bull + 💍 Bull Story (bitişler hariç)
  const focusEv = (c, e) => {
    const f = (c || {}).fields || {}, tg = ((e || {}).tags || []).map(t => String(t).toLocaleLowerCase('tr'));
    if (!e || tg.includes('boşalma')) return false;
    return !!(f.hamile && tg.includes('hamile') || f.evli && (tg.includes('bull') || e.cat === 'c:mvbullstory01x')
      || c.postAt != null && tg.includes('lohusa') || c.clearedAt != null && (c.life || 0) - c.clearedAt < 4 * PREG_WEEK && tg.includes('onay'));
  };
  // 🍼 süt kapısı da burada: e.milk (Milk & Cum olayları) → onun 🍼 Süt değeri en az bu kadar olmalı
  const milkV = c => { const p = allParams().find(x => x.who !== 'me' && String(x.label).toLocaleLowerCase('tr') === 'süt'); return p ? +paramVal(c || {}, p) || 0 : 0; };
  // 🌊 gür kapısı: 'gür' etiketli bitiş için senin 💦 Cum'un en az 90 (e.cum varsa o) olmalı
  const cumMin = e => e && e.cum != null ? +e.cum : ((e || {}).tags || []).some(t => String(t).toLocaleLowerCase('tr') === 'gür') ? 90 : null;
  const isDamla = e => ((e || {}).tags || []).some(t => String(t).toLocaleLowerCase('tr') === 'damla');
  const myCumV = () => { const p = allParams().find(x => x.who === 'me' && String(x.label).toLocaleLowerCase('tr') === 'cum'); return p ? +paramVal(S().user, p) || 0 : 100; };
  // 👗 kıyafet kapısı da burada: e.wear (parça id'leri ya da '@kalca' / '@bacak' / '@gogus' bölgesi) → kıyafeti tanımlıysa biri üstünde ve çıkarılmamış olmalı
  // soyunma durumu açık sohbetten (renderChat → openThread), değilse son sohbetten
  let openThread = null;
  // 👯 grup sohbetinde açık grup thread'i kullanılır; üçlü olayda kıyafet her üyede aranır (ikisi de giymiş olmalı)
  let wearSkip = 0;
  const wearBlock = (c, e) => {
    if (wearSkip || !c || !e || !(e.wear || []).length) return '';
    const gt = openThread && openThread.group && (openThread.members || []).includes(c.id) ? openThread : null;
    if (gt && (e.tags || []).some(t => String(t).toLocaleLowerCase('tr') === 'üçlü')) {
      const ms = membersOf(gt);
      for (const m of ms) { const r = wearOne(m, e, gt); if (r) return ms.length > 1 ? `${m.name}: ${r}` : r; }
      return '';
    }
    return wearOne(c, e, gt || (openThread && threadsOf(c).includes(openThread) ? openThread : currentThread(c)));
  };
  const wearOne = (c, e, th) => {
    if (!outfitItems(c).length) return '';
    const o = outfitOf(c), u = ((th || {}).undress || {})[c.id] || {};
    if (e.wear.some(w => w[0] === '@' ? dressedAt(c, w.slice(1), u) : WEAR_ORDER.some(s => o[s] === w && !slotOff(u, s)))) return '';
    const ns = e.wear.filter(w => w[0] !== '@').map(clItem).filter(Boolean).slice(0, 3).map(x => x.name.toLocaleLowerCase('tr'));
    return ns.length ? `üstünde ${ns.join(' / ')} yok` : 'üstünde kıyafet yok';
  };
  /* 👗 olayı sen tetikleyince kıyafet şartı önce sağlanır: gereken parça üstündeyse ama çıktıysa geri giyilir, yoksa (önce gardırobundan) giyilir;
   * '@bölge' şartında o bölgenin çıkan parçaları geri gelir. Dönen metin = ne giydiği (şart zaten sağlanıyorsa ya da sağlanamadıysa '') */
  function wearFix(c, e, th) {
    if (!c || !e || !(e.wear || []).length) return '';
    th = th || (openThread && threadsOf(c).includes(openThread) ? openThread : currentThread(c));
    if (!wearOne(c, e, th)) return '';
    const U = th ? (th.undress = th.undress || {}) : null, u = U ? (U[c.id] = U[c.id] || {}) : null;
    const on = s => { if (u && slotOff(u, s)) dressSlots(u, [s]); };
    const ids = e.wear.filter(w => w[0] !== '@'), wd = c.wardrobe || [];
    let put = null, again = false;
    if (ids.length) {
      const worn = WEAR_ORDER.find(s => ids.includes(outfitOf(c)[s]));
      const x = worn ? clItem(outfitOf(c)[worn]) : clItem(ids.find(id => wd.includes(id) && clItem(id)) || ids.find(clItem));
      if (x) {
        if (!worn) {
          const o = { ...outfitOf(c), [x.slot]: x.id };
          if (x.slot === 'elbise') { o.ust = ''; o.alt = ''; } else if (x.slot === 'ust' || x.slot === 'alt') o.elbise = '';
          c.outfit = o; c.wardrobe = [...new Set([...wd, x.id])];
        }
        on(x.slot); put = x; again = !!worn;
      }
    } else e.wear.forEach(w => ({ gogus: ['elbise', 'ust', 'sutyen'], kalca: ['elbise', 'alt', 'tanga'], bacak: ['corap', 'alt', 'elbise'], icine: ['tanga', 'alt', 'elbise'] }[w.slice(1)] || []).forEach(on));
    if (wearOne(c, e, th)) return '';
    const first = String(c.name || '').split(' ')[0];
    return put ? `${first} ${again ? 'yeniden' : 'önce'} ${put.emoji || '👗'} ${put.name.toLocaleLowerCase('tr')} giydi` : `${first} önce giyindi`;
  }
  // 👩‍❤️‍👩 lezbiyen ilişki: sen ♀ (hesap oluştururken / Ben → Profil); karakterler hep kadın. 'lezbiyen' etiketli olaylar sadece burada; burada da penisli olaylar / Cumming gizli
  const LES_FIN = 'c:mvlesfin01x', LES_AF = 'c:mvlesaf01x';
  // ⚧️ hesap cinsiyeti: ♂ Erkek · ♀ Kadın · ⚧♀ Trans Kadın (penisli, kadın hitabı) · ⚧♂ Trans Erkek (penissiz, erkek hitabı)
  // meFemale = anatomi (penis yok → lezbiyen yolu, penisli olaylar gizli) · meFemAddr = hitap (kadın)
  const meG = () => (S().user || {}).gender || '♂';
  const meFemale = () => ['♀', '⚧♂'].includes(meG());
  const meFemAddr = () => ['♀', '⚧♀'].includes(meG());
  const meTransF = () => meG() === '⚧♀';
  Stories.meG = meG;
  const GENDER_L = { '♂': ['♂️', 'Erkek'], '♀': ['♀️', 'Kadın'], '⚧♀': ['⚧️', 'Trans Kadın'], '⚧♂': ['⚧️', 'Trans Erkek'] };
  // ⚧♀ trans kadın karakter: hamile kalamaz; kondomu sadece sağlık için ister (bot: "Cinsiyet: Trans Kadın")
  const isTransF = c => (c || {}).gender === '⚧♀';
  const TRANS_F_RATE = .05;
  // 🤖 bot.js: kadın profilde erkeğe yönelik kurallar / satırlar düşer (rule.gender, MALE_RE)
  // lesForce: grupta iki kız arasındaki lezbiyen olayda karşı kızın cevabı ♀ kurallardan seçilsin (biLes)
  let lesForce = false;
  // maleForce: 💍 karı-koca sohbetinde karısının cevabı (kocasına) kadın hesapta da erkeğe yönelik kurallardan seçilsin
  let maleForce = false;
  Stories.lesNow = () => !maleForce && (lesForce || meFemale());
  const lesWith = c => meFemale() && !!c;
  const isLesEv = e => ((e || {}).tags || []).some(t => String(t).toLocaleLowerCase('tr') === 'lezbiyen');
  // ⚧♀ trans kadın: penisli yol + lezbiyen ön sevişme / sonrası da açık
  const lesExtra = e => meTransF() && ['c:mvlesfp01x', LES_AF].includes((e || {}).cat);
  const LES_NO_TAG = ['vajinal', 'anal', 'kondom', 'çekme', 'gür', 'damla', 'boşalma'];
  const LES_NO_RE = /blowjob|deepthroat|handjob|titfuck|titjob|footjob|legjob|buttjob|hotdog|cum|creampie|condom|cock|dick|pull-out|bulge|size comparison|unplug flood|keep it in overnight|milked by toy/i;
  // lezbiyen ilişkide gizlenen olay mı (🧪 #/lezbiyen ve 📚 Lezbiyen Kitabı da sayar)
  // penisli kategoriler: Cumming, sperm ölçüsü (Cumming Size), onu sıkıştırma (Squeeze), kuru sürtünme (Outercourse)
  const LES_NO_CAT = ['Cumming', 'Cumming Size', 'Squeeze', 'Outercourse', 'Her Licks And Bites', 'Dick Slap', 'Dick Touch', 'Slurping', 'Plugged Sex', 'Grip Sex', 'Nurturing Sex', 'Hair Sex', 'Hair Wrap', 'Sleep Sex', 'Donor Room', 'Donor Sex', 'Fetish Play', 'Fetish Sex', 'Foot Play', 'Foot Sex', 'Lingerie Sex', 'Lap Positions', 'Deep Sex', 'Deep After', 'Soft Inside', 'Inside After', 'Filled Pussy', 'Filled Ass', 'Filled After', 'Cultural Positions', 'Stroke Styles', 'Position Mix', 'Oral & Tit Mix', 'Fantasy Penetration', 'Clench Inside', 'Clench After', 'Limb Rubbing', 'Limb After', 'Hug Sex', 'Hug Rubbing', 'Hug After', 'Belly Dance Show', 'Belly Dance Sex', 'Belly Dance After', 'After Birth', 'Back Together', 'Family Ties'];
  const lesNo = e => (e.tags || []).some(t => LES_NO_TAG.includes(String(t).toLocaleLowerCase('tr'))) || LES_NO_RE.test(e.title || '') || LES_NO_CAT.includes(catOfEv(e).label);
  // 🎬 sahne cinsiyete göre: kadın hesapta penisli olay (lesNo) içeren sahne, erkek hesapta lezbiyen olay içeren sahne gizli.
  // Sonuç hesap cinsiyeti + olay sayısına göre önbellekte; scenes.js sceneGroups da Stories.sceneHide ile süzer
  let scNoMemo = { k: '', m: new Map() };
  const sceneNo = s => {
    if (!s) return true;
    // ⚡ anahtar allEvents() kurmadan: her sahnede tüm olayları yeniden kurmak sohbeti / siteleri kasıyordu
    const k = meG() + MO().events.length + ':' + (MO().cats || []).length + ':' + Object.keys(MO().catEdits || {}).length;
    if (scNoMemo.k !== k) {
      const by = new Map(allEvents().map(e => [String(e.title).toLocaleLowerCase('tr'), e]));
      scNoMemo = { k, m: new Map(), by };
    }
    if (!scNoMemo.m.has(s.id)) {
      const se = [s.open, ...(s.steps || []), s.fin].filter(Boolean).map(t => scNoMemo.by.get(String(t).toLocaleLowerCase('tr'))).filter(Boolean);
      scNoMemo.m.set(s.id, meFemale() ? se.some(lesNo) : se.some(e => isLesEv(e) && !lesExtra(e)));
    }
    return scNoMemo.m.get(s.id);
  };
  const scenesOk = () => (Stories.SCENES || []).filter(s => !sceneNo(s));
  /* 📖 Bölümler (Stories.EPISODES, episodes.js): sahnelerin sırayla birleşimi. Kapı = kademe need + bölüm need (karakter parametresi en az) + after;
   * durum karakterde c.ep = { id, i } · c.eps (biten) · c.epSeen (teklif edilen). Sohbet: epStep (actStep sahne bitince) / epOffer (ideaOffer) */
  const epSc = (x, i) => (Stories.SCENES || []).find(s => s.id === x.scenes[i]);
  const epAll = () => { const ok = new Set(scenesOk().map(s => s.id)); return (Stories.EPISODES || []).filter(x => x.scenes.every(id => ok.has(id))); };
  const epTier = x => (Stories.EP_TIERS || []).find(t => t.n === x.tier) || { n: x.tier, icon: '📖', name: '', need: {} };
  const epNeed = x => Object.entries({ ...epTier(x).need, ...(x.need || {}) });
  const epPv = (c, l) => { const p = allParams().find(y => y.who !== 'me' && String(y.label).toLocaleLowerCase('tr') === l); return p ? paramVal(c, p) : 0; };
  // 🔐 izin kapısı: sahnelerden birinin olayına izin vermiyorsa, Bull olayları evli / Hotwife değilse, hamilelik olayları hamile değilse bölüm açılmaz
  const epEvs = x => x.scenes.flatMap(id => { const s = (Stories.SCENES || []).find(y => y.id === id); return s ? [s.open, ...(s.steps || []), s.fin] : []; }).filter(Boolean).map(t => evByLowTitle(lowTr(t))).filter(Boolean);
  const epBlock = (c, x) => {
    if (!c) return '';
    const evs = epEvs(x), f = c.fields || {}, has = (e, t) => (e.tags || []).some(y => lowTr(y) === t);
    const no = evs.find(e => (c.denies || []).includes(e.id));
    if (no) return `${no.title} olayına izin vermiyor`;
    if (evs.some(e => has(e, 'bull')) && !f.evli && !f.hotwife) return 'Bull olayları sadece Evli ya da Hotwife karakterde';
    if (evs.some(isPregEv) && !(pregWeek(c) || f.hamile)) return 'sadece hamileyken açılır';
    if (x.scenes.some(id => ((Stories.SCENES || []).find(y => y.id === id) || {}).baby)) {
      if (isTransF(c)) return 'hamilelik bu karakterde olmaz';
      if (pregWeek(c) || f.hamile) return 'zaten hamile';
    }
    return '';
  };
  const epOk = (c, x) => !!c && epNeed(x).every(([l, v]) => epPv(c, l) >= v) && (x.after || []).every(id => (c.eps || []).includes(id)) && !epBlock(c, x);
  const epCur = c => c && c.ep && epAll().find(y => y.id === c.ep.id);
  Stories.sceneHide = sceneNo;
  const lesBlock = (c, e) => {
    if (isLesEv(e)) return lesWith(c) || (c && lesExtra(e)) ? '' : 'sadece lezbiyen ilişkide (ikiniz de kadın)';
    if (!lesWith(c)) return '';
    return lesNo(e) ? 'lezbiyen ilişkide olmaz' : '';
  };
  /* 💜 izler: c.marks = onda senin bıraktıkların, c.myMarks = sende onun bıraktıkları; [{ s: yer, at: c.life }].
   * Sohbet saatiyle (c.life dakika) solar: 6 saat 🔴 taze, 2 gün 💜 mor, 4 gün 💛 soluk, sonra yok. Boyun / omuz / dekolte görünür.
   * Olay alanları: mark / markMe (yer listesi ekler), markFx 'refresh' | 'fade', kapılar marks (en az n), markVis, markOld, wed */
  const MARK_VIS = ['boyun', 'omuz', 'dekolte'];
  const MARK_NAME = { boyun: 'boyun', omuz: 'omuz', dekolte: 'dekolte', gogus: 'göğüs', gogusalti: 'göğüs altı', kalca: 'kalça', icbacak: 'iç bacak', uyluk: 'uyluk' };
  const MARK_ST = [[360, '🔴', 'taze'], [2880, '💜', 'mor'], [5760, '💛', 'soluk']];
  const markSt = (c, m) => MARK_ST.find(x => (c.life || 0) - m.at < x[0]) || null;
  const marksOf = (c, mine) => { if (!c) return []; const k = mine ? 'myMarks' : 'marks'; if (!(c[k] || []).length) return []; c[k] = c[k].filter(m => markSt(c, m)); return c[k]; };
  const marksVis = (c, mine) => marksOf(c, mine).filter(m => MARK_VIS.includes(m.s));
  const markTxt = (c, m) => { const st = markSt(c, m) || MARK_ST[2]; return `${st[1]} ${MARK_NAME[m.s] || m.s} · ${st[2]}`; };
  function markApply(c, e) {
    const now = c.life || 0, ms = c.marks = marksOf(c), mm = c.myMarks = marksOf(c, true);
    if (e.markFx === 'refresh') ms.forEach(m => { m.at = now; });
    if (e.markFx === 'fade') ms.forEach(m => { m.at -= 1440; });
    (e.mark || []).forEach(s => ms.push({ s, at: now }));
    (e.markMe || []).forEach(s => mm.push({ s, at: now }));
    if (ms.length > 12) ms.splice(0, ms.length - 12);
    if (mm.length > 12) mm.splice(0, mm.length - 12);
  }
  const markBlock = (c, e) => {
    if (!e) return '';
    if (e.marks && marksOf(c).length < e.marks) return e.marks > 1 ? `en az ${e.marks} iz olmalı` : 'teninde iz yok';
    if (e.markVis && !marksVis(c).length) return 'görünür bir iz yok (boyun, omuz, dekolte)';
    if (e.markOld && !marksOf(c).some(m => (markSt(c, m) || [])[2] === 'soluk')) return 'solmaya başlamış bir iz yok';
    if (e.wed && !(isWed(c) && !((c || {}).fields || {}).hotwife)) return 'sadece kocası bilmeyen evli kızda';
    return '';
  };
  // 💎📳 oyuncak kapısı (Tur 20): e.toy = aksesuar id'leri ('@tipa' / '@oyuncak' = o yuvada herhangi biri) takılı ve çıkarılmamış olmalı;
  // e.stretch c.stretch (💎 Açılma) en az; e.sealed th.sealed; e.plugFor tıpa en az n dakikadır takılı (c.life); e.vibMin th.vib en az
  const toyBlock = (c, e) => {
    if (!c || !e || !(e.toy || e.stretch || e.sealed || e.plugFor || e.vibMin || e.vib > 0 || e.own || e.remoteBy || e.beadsMin || e.bead || e.benwaMin)) return '';
    const th = (openThread && threadsOf(c).includes(openThread) ? openThread : currentThread(c)) || {}, u = (th.undress || {})[c.id] || {}, o = outfitOf(c);
    if ((e.toy || []).length && !e.toy.some(w => w[0] === '@' ? !!clItem(o[w.slice(1)]) && !slotOff(u, w.slice(1)) : WEAR_ORDER.some(s => o[s] === w && !slotOff(u, s)))) {
      const ns = e.toy.filter(w => w[0] !== '@').map(clItem).filter(Boolean).slice(0, 3).map(x => x.name.toLocaleLowerCase('tr'));
      return ns.length ? `${ns.join(' / ')} takılı değil` : e.toy.includes('@tipa') ? 'tıpası takılı değil' : 'oyuncağı takılı değil';
    }
    if (e.stretch && (c.stretch || 0) < e.stretch) return `henüz alışmadı, 💎 Açılma en az ${e.stretch} olmalı (şu an ${c.stretch || 0})`;
    if (e.sealed && !th.sealed) return 'içi mühürlü değil (önce Plug It In)';
    if (e.plugFor && (c.life || 0) - (u.plugAt == null ? c.life || 0 : u.plugAt) < e.plugFor) return `tıpa en az ${e.plugFor} dakikadır takılı olmalı`;
    if (e.vibMin && (th.vib || 0) < e.vibMin) return `📳 titreşim en az ${e.vibMin}. kademede olmalı`;
    if (e.vib > 0 && th.batt === 0) return '🔋 pil bitti, önce 🔌 Charge It';
    if (e.remoteBy && (th.vibBy || 'sen') !== e.remoteBy) return e.remoteBy === 'sen' ? '📲 kumanda sende değil, onda' : '📲 kumanda onda değil';
    if ((e.own || []).length && !(e.own.includes('*') ? toysOf(c).length : e.own.some(k => toysOf(c).includes(k))))
      return `🧰 ${e.own.includes('*') ? 'hiç oyuncağı yok' : e.own.map(k => TOYS[k] ? TOYS[k][1].toLocaleLowerCase('tr') : k).join(' / ') + ' yok'} (🛒 Toy Shopping ya da CarmenShop)`;
    if (e.bead && (th.beads || 0) >= 5) return '📿 boncukların hepsi zaten içinde';
    if (e.beadsMin && (th.beads || 0) < e.beadsMin) return `📿 içinde en az ${e.beadsMin} boncuk olmalı`;
    if (e.benwaMin && (th.benwa || 0) < e.benwaMin) return `🔮 Ben Wa ile en az ${e.benwaMin} adım yürümeli (şu an ${th.benwa || 0})`;
    return '';
  };
  // 🤱 kişilik kapısı: e.pers = kişilikler (biri yeterli), ör. Anaç olayları
  const persBlock = (c, e) => !c || !e || !(e.pers || []).length || e.pers.some(p => (c.traits || []).includes(p)) ? '' : `sadece ${e.pers.join(' / ')} kişilikte olur`;
  // 💇‍♀️ saç kapısı: e.hair = Hair Length / Hair Color değerleri (her grupta biri yeterli); özelliği olmayan kızda açık
  const hairBlock = (c, e) => {
    if (!c || !e || !(e.hair || []).length) return '';
    for (const [g, map] of [['Hair Length', CM_HLEN], ['Hair Color', CM_HAIR]]) {
      const want = e.hair.filter(v => map[v]), has = cmTrait(c, g);
      if (want.length && has && !want.includes(has)) return `sadece ${want.map(v => map[v].toLocaleLowerCase('tr')).join(' / ')} saçlı kızda olur`;
    }
    return '';
  };
  // 👁️ göz kapısı: e.eye = Eye Color anahtarları (özellik yoksa profil kartındaki göz) · 👓💅🚬 e.acc / e.care / e.habit = çoklu özellik değerleri (biri yeterli; hiçbiri yoksa kapalı)
  const eyeKey = c => cmTrait(c, 'Eye Color') || Object.keys(CM_EYE_T).find(k => CM_EYE_T[k] === (cmBody(c).find(r => r[1] === 'Göz') || [])[2]) || '';
  const trBlock = (c, e) => {
    if (!c || !e || c.husb) return '';
    if ((e.eye || []).length) { const k = eyeKey(c); if (k && !e.eye.includes(k)) return `sadece ${e.eye.map(v => (CM_EYE_T[v] || v).toLocaleLowerCase('tr')).join(' / ')} gözlü kızda olur`; }
    for (const [f, ic, map] of [['acc', '👓', CM_ACC], ['care', '💅', CM_CARE], ['habit', '🚬', CM_HABIT]])
      if ((e[f] || []).length && !e[f].some(v => (c.traits || []).includes(v))) return `${ic} şart: ${e[f].map(v => map[v] || v).join(' / ')}`;
    return '';
  };
  // 😴 uyku kapısı (Tur 29): e.sleep 'ask' izin olayı · 1 uyurken (izin + gece + uyanmamış) · 'wake' uyanış (izin + gece) ·
  // 'night' sadece gece · 'morning' gece uykuda bir şey olduysa sabah 06–13. Saat sohbet saatinden (th.clock), gece 23:00–07:00
  const thMin = th => {
    const cf = clockCfg(), ck = th && th.clock;
    if (cf.on === false || (ck && ck.off)) { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); }
    if (!ck) return hm(cf.start);
    const s = ck.step !== '' && ck.step != null ? +ck.step : +cf.step || 0;
    return ck.start + s * msgsOf(th).filter(m => m.from !== 'sys').length;
  };
  /* 💧 ıslaklık (th.wet 0–3): olay alanı `wet` (+/−) ya da `wetFx: 'dry'` değiştirir; her 6 mesajda (≈ 3 karşılıklı) bir seviye kurur.
   * Kapı: `wetMin` / `wetMax`. 3'te beyaz / file bikini şeffaf sayılır (kısayol puanı) */
  const WET_LV = ['Kuru', 'Nemli', 'Islak', 'Sırılsıklam'];
  const wetN = th => msgsOf(th).filter(m => m.from !== 'sys').length;
  const wetOf = th => (!th || !th.wet ? 0 : Math.max(0, Math.min(3, th.wet - Math.floor((wetN(th) - (+th.wetAt || 0)) / 6))));
  const wetSet = (th, v) => { th.wet = Math.max(0, Math.min(3, v)); th.wetAt = wetN(th); return th.wet; };
  const wetBlock = (c, e) => {
    if (!c || !e || (!e.wetMin && e.wetMax == null)) return '';
    const w = wetOf((openThread && threadsOf(c).includes(openThread) ? openThread : currentThread(c)) || {});
    if (e.wetMin && w < e.wetMin) return `önce ıslanmalı (💧 ${WET_LV[w]}, en az ${WET_LV[e.wetMin]})`;
    if (e.wetMax != null && w > e.wetMax) return `zaten ıslak (💧 ${WET_LV[w]})`;
    return '';
  };
  /* 🔢 v1324 durum sayaçları (Tur 40 / 41 / 43 / 44 / 47; önceden `after` listeleriyle geçiştiriliyordu): th.cnt = { k: { v, at } }, th.stroke = teknik.
   * CNT: seviyeler, üst sınır, decay (kaç mesajda bir seviye düşer; yoksa düşmez). CNT_EV: olay başlığı → up (+n), set (=n), min (en az), any (yüklerden biri ≥ 1),
   * stroke (tekniği seçer), need (tekniği şart koşar), kegel (karakterin c.kegel'i +n). Etikete göre otomatik: cntAuto. Olay verisine (system.js) dokunmaz. */
  const CNT = {
    vLoad: { ic: '🍑🫙', l: 'Önü dolu', lv: ['boş', '1 yük', '2 yük', 'ağzına kadar'], max: 3, need: 'önce önüne boşalmalısın' },
    aLoad: { ic: '🍩🫙', l: 'Arkası dolu', lv: ['boş', '1 yük', '2 yük', 'ağzına kadar'], max: 3, need: 'önce arkasına boşalmalısın' },
    inside: { ic: '🔩', l: 'İçinde', lv: ['dışarıda', 'içinde'], max: 1, need: 'önce boşalıp içinde kalmalısın' },
    soft: { ic: '🫠', l: 'Sertlik', lv: ['sert', 'cılız', 'kayıyor'], max: 2, need: 'önce içinde cılızlaşmalısın' },
    spurt: { ic: '🔢', l: 'Vuruşla boşalma', max: 9, need: 'önce vuruşla boşalmalısın' },
    hug: { ic: '🫂', l: 'Sarılma', lv: ['yok', 'gevşek', 'sıkı', 'kilit'], max: 3, decay: 6, need: 'önce sımsıkı sarılmalısınız' },
    clench: { ic: '🫦', l: 'Sıkma', max: 5, decay: 6, need: 'önce seni içinde sıkmalı' },
    dance: { ic: '💃', l: 'Dans', lv: ['durgun', 'ısınıyor', 'kıvrak', 'trans'], max: 3, decay: 8, need: 'önce onun için dans etmeli' }
  };
  const STROKE_L = { full: 'tam boy', pulse: 'zonklama', circle: 'dairesel', stop: 'dur-kalk', rise: 'hızlanan', angle: 'açı arama', edge: 'uçta', her: 'onun temposu', grind: 'kasık sürtme' };
  const cntLv = (k, v) => (CNT[k].lv || [])[v] || String(v);
  const cntOf = (th, k) => {
    const x = th && th.cnt && th.cnt[k];
    if (!x || !x.v) return 0;
    const d = CNT[k].decay;
    return d ? Math.max(0, x.v - Math.floor((wetN(th) - (+x.at || 0)) / d)) : x.v;
  };
  const cntSet = (th, k, v) => { (th.cnt = th.cnt || {})[k] = { v: Math.max(0, Math.min(CNT[k].max, v)), at: wetN(th) }; return th.cnt[k].v; };
  const CNT_EV = (() => {
    const m = {};
    const put = (ts, r) => ts.split('|').forEach(t => {
      const k = t.toLocaleLowerCase('tr'), o = m[k] = m[k] || {};
      Object.entries(r).forEach(([f, v]) => { o[f] = v && typeof v === 'object' && !Array.isArray(v) ? Object.assign(o[f] || {}, v) : v; });
    });
    // 🫙 Tur 41 dolu dolu (yükler: içine bitişlerde cntAuto +1)
    put('Top It Up', { min: { vLoad: 1 } }); put('Third Time Inside|Brim Full', { min: { vLoad: 2 } });
    put('Sloppy Seconds Ride|Squish Squish|Creamy Missionary|Push It Back In|Belly Press|Walk Around Full|Clench Seal', { min: { vLoad: 1 } });
    put('Full Belly Spoon', { min: { vLoad: 3 } });
    put('Anal Top Up', { min: { aLoad: 1 } }); put('Three Loads Deep|Gut Brim', { min: { aLoad: 2 } });
    put('Sloppy Anal|Anal Belly Bulge|Squeeze And Ride|Anal Belly Rub|Plug It Full|Keep It All Day', { min: { aLoad: 1 } });
    put('Gut Gurgle', { min: { aLoad: 3 } });
    put('Both Holes Full|Double Leak|Full Body Warm', { min: { vLoad: 1, aLoad: 1 } });
    put('Slow Pour|Squat And Push|Mirror Drain|Fingers Scoop', { min: { vLoad: 1 }, set: { vLoad: 0 } });
    put('Anal Pour|Anal Squat Push|Unplug Gush', { min: { aLoad: 1 }, set: { aLoad: 0 } });
    put('Shower Drain|Heavy Belly Nap|Towel Underneath|Still Leaking Morning|Count The Loads|Panty Soaked|Warm Inside All Day', { any: 1, set: { vLoad: 0, aLoad: 0 } });
    // 🫠 Tur 40 içinde kal / cılız kal
    put('Half Hard Inside|Lazy Grind|Squeeze To Keep|Anal Half Hard', { min: { inside: 1 }, set: { soft: 1 } });
    put('Slipping Out Slowly|Anal Slip Out', { min: { inside: 1 }, set: { soft: 2, inside: 0 } });
    put('Hard Again Inside|Anal Hard Again', { min: { inside: 1 }, set: { soft: 0 } });
    put('Soft Second Load|Aftershock Pulse|Milked While Soft|Trickle Inside|Anal Soft Second|Anal Aftershock|Anal Milk Out', { min: { soft: 1 } });
    put('The Pop|Hand Under|Bathroom Walk', { min: { inside: 1 }, set: { inside: 0, soft: 0 } });
    put('Still Connected', { min: { inside: 1 } });
    put('Overflow Count', { min: { spurt: 1 }, set: { spurt: 0 } });
    // 🎚️ Tur 43 vuruş teknikleri → tekniğe göre bitişler
    Object.entries({ 'Full Length Strokes': 'full', 'Pulse Only': 'pulse', 'Corkscrew Hips': 'circle', 'Stop And Count': 'stop', 'Rising Tempo': 'rise', 'Angle Hunt': 'angle', 'Edge And Hold': 'edge', 'Her Pace': 'her', 'Grind Not Thrust': 'grind' })
      .forEach(([t, s]) => put(t, { stroke: s }));
    Object.entries({ 'Pulse Finish': ['pulse'], 'Full Pull Last Stroke': ['full'], 'Stop Count Spill': ['stop'], 'Grind Together': ['grind', 'her'], 'Edge Spill': ['edge'] })
      .forEach(([t, s]) => put(t, { need: s }));
    // 🔒 Tur 44 sıkma (seks olayları cntAuto +1, bitişler ≥ 1)
    put('Not Letting Go|Pushed Out', { min: { clench: 1 }, set: { clench: 0 } });
    put('Clench Seal', { set: { clench: 0 } });
    put('Training Session', { kegel: .5 });
    put('Duel Lost|Count Lost', { min: { clench: 2 } });
    // 🫂 Tur 47 sarılma (sarılma olayları cntAuto +1, bitişler ≥ 1)
    put('Front Hugging|Back Hugging', { up: { hug: 1 } });
    put('Hug Tighter Finish', { min: { hug: 3 } });
    put('Five More Minutes|Sticky Unhug|Hug Count|Fall Asleep Hugging', { min: { hug: 1 }, set: { hug: 0 } });
    // 🪬 oryantal (gösteri ve seks olayları cntAuto +1; seks ve bitişler ≥ 1; sonrası soğutur)
    put('Coin Hunt|Mint Tea|Sore Hips Rub|Teach Me Shimmy', { set: { dance: 0 } });
    return m;
  })();
  const CNT_OUT_RE = /pull|cumshot|condom|facial|outside|dışarı/i;
  // olayın sayaç kuralı: tablo + etiketlerden gelenler (olay nesnesine göre önbellekli; dönen nesne değiştirilmez)
  const cntCache = new WeakMap();
  function cntRule(e) {
    if (!e || typeof e !== 'object') return null;
    if (cntCache.has(e)) return cntCache.get(e);
    const r = cntRule0(e);
    cntCache.set(e, r);
    return r;
  }
  function cntRule0(e) {
    const tg = (e.tags || []).map(x => String(x).toLocaleLowerCase('tr')), has = t => tg.includes(t), t = String(e.title || '').toLocaleLowerCase('tr');
    const r = JSON.parse(JSON.stringify(CNT_EV[t] || {})), fin = has('boşalma');
    const tbl = CNT_EV[t] || {};
    if (fin && (has('vajinal') || has('anal')) && !has('çekme') && !CNT_OUT_RE.test(e.title) && e.cat !== LES_FIN) r.load = { v: has('vajinal'), a: has('anal') };
    if (fin && has('vuruşla')) r.up = Object.assign(r.up || {}, { spurt: 3 });
    if (has('sarılma') && !fin && !(tbl.set || {}).hasOwnProperty('hug')) r.up = Object.assign(r.up || {}, { hug: 1 });
    if (has('sarılma') && fin) r.min = Object.assign({ hug: 1 }, r.min || {});
    if (has('daralt') && !fin && !has('içinde') && !has('dolu')) r.up = Object.assign(r.up || {}, { clench: 1 });
    if (has('daralt') && fin) r.min = Object.assign({ clench: 1 }, r.min || {});
    if (has('oryantal') && !fin && !(tbl.set || {}).hasOwnProperty('dance')) r.up = Object.assign(r.up || {}, { dance: 1 });
    if (has('oryantal') && (fin || has('vajinal') || has('anal'))) r.min = Object.assign({ dance: 1 }, r.min || {});
    // yeni pozisyon (vajinal / anal, bitiş değil, cılız değil): içeride kalma, cılızlık ve teknik biter
    if (!fin && (has('vajinal') || has('anal')) && !has('cılız') && !tbl.min) r.pos = true;
    return Object.keys(r).length ? r : null;
  }
  const cntThread = c => (openThread && threadsOf(c).includes(openThread) ? openThread : currentThread(c)) || {};
  const cntBlock = (c, e) => {
    const r = c && cntRule(e);
    if (!r) return '';
    const th = cntThread(c);
    if (r.any && !cntOf(th, 'vLoad') && !cntOf(th, 'aLoad')) return 'önce içine boşalmalısın (🫙 ikisi de boş)';
    for (const [k, n] of Object.entries(r.min || {})) {
      const v = cntOf(th, k);
      if (v < n) return `${CNT[k].need} (${CNT[k].ic} ${cntLv(k, v)}, en az ${cntLv(k, n)})`;
    }
    if (r.need && !r.need.includes(th.stroke)) return `önce bu tekniği kullanmalısın: 🎚️ ${r.need.map(s => STROKE_L[s]).join(' / ')}`;
    return '';
  };
  // olay olunca: sayaçları değiştir, kartta görünen değişimleri döndür (onChanges biçiminde)
  function cntApply(th, e, c, condom) {
    const r = cntRule(e), out = [];
    if (!r || !th) return out;
    const who = String((c || {}).name || '').split(' ')[0] || 'O', bef = {};
    Object.keys(CNT).forEach(k => { bef[k] = cntOf(th, k); });
    const sb = th.stroke || '';
    if (r.pos) { if (bef.inside) cntSet(th, 'inside', 0); if (bef.soft) cntSet(th, 'soft', 0); if (!r.stroke) th.stroke = ''; }
    if (r.load) {
      if (r.load.v && !condom) cntSet(th, 'vLoad', cntOf(th, 'vLoad') + 1);
      if (r.load.a && !condom) cntSet(th, 'aLoad', cntOf(th, 'aLoad') + 1);
      if (!(r.set || {}).hasOwnProperty('inside')) cntSet(th, 'inside', 1);
    }
    Object.entries(r.up || {}).forEach(([k, n]) => cntSet(th, k, cntOf(th, k) + n + (k === 'clench' && c && +c.kegel >= 5 ? 1 : 0)));
    Object.entries(r.set || {}).forEach(([k, n]) => cntSet(th, k, n));
    if (r.stroke) th.stroke = r.stroke;
    if (r.kegel && c) { const a = +c.kegel || 0; c.kegel = Math.min(10, a + r.kegel); out.push({ who, label: '💪 Kegel', from: String(a), to: String(c.kegel), up: true }); }
    Object.keys(CNT).forEach(k => {
      const a = bef[k], b = cntOf(th, k);
      if (a !== b) out.push({ who: k === 'spurt' ? 'Sen' : who, label: `${CNT[k].ic} ${CNT[k].l}`, from: cntLv(k, a), to: cntLv(k, b), up: b >= a });
    });
    if ((th.stroke || '') !== sb) out.push({ who: 'Sen', label: '🎚️ Teknik', from: STROKE_L[sb] || '—', to: STROKE_L[th.stroke] || '—', up: !!th.stroke });
    return out;
  }
  // 🩺 sahne / seans adımlarını sayaçlarla sırayla dener (kondomsuz, düşüşsüz): takılan ilk adım ya da ''. Adım dizi ise seçeneklerden biri yeter
  function cntSim(steps, byT) {
    const s = { stroke: '' }, val = k => s[k] || 0;
    const ok = r => !r || ((!r.any || val('vLoad') || val('aLoad')) && Object.entries(r.min || {}).every(([k, n]) => val(k) >= n) && (!r.need || r.need.includes(s.stroke)));
    const put = (k, v) => { s[k] = Math.max(0, Math.min(CNT[k].max, v)); };
    for (const st of steps) {
      const alts = [].concat(st || []).filter(x => typeof x === 'string'), evs = alts.map(t => byT.get(String(t).toLocaleLowerCase('tr'))).filter(Boolean);
      if (!evs.length) continue;
      const e = evs.find(x => ok(cntRule(x)));
      if (!e) return alts.join(' / ');
      const r = cntRule(e);
      if (!r) continue;
      if (r.pos) { s.inside = 0; s.soft = 0; if (!r.stroke) s.stroke = ''; }
      if (r.load) { if (r.load.v) put('vLoad', val('vLoad') + 1); if (r.load.a) put('aLoad', val('aLoad') + 1); if (!(r.set || {}).hasOwnProperty('inside')) put('inside', 1); }
      Object.entries(r.up || {}).forEach(([k, n]) => put(k, val(k) + n));
      Object.entries(r.set || {}).forEach(([k, n]) => put(k, n));
      if (r.stroke) s.stroke = r.stroke;
    }
    return '';
  }  const sleepNight = m => Math.floor((m - 420) / 1440);
  const sleepBlock = (c, e) => {
    if (!c || !e || !e.sleep) return '';
    const th = (openThread && threadsOf(c).includes(openThread) ? openThread : currentThread(c)) || {}, m = thMin(th), h = Math.floor((((m % 1440) + 1440) % 1440) / 60);
    if (e.sleep === 'ask') return c.sleepOk ? 'uyurken iznini zaten verdi' : '';
    if (e.sleep === 'morning') return !c.sleptWith ? 'gece uykusunda bir şey olmadı' : h >= 6 && h < 13 ? '' : 'sadece sabah 06:00–13:00 arası olur';
    if (!(h >= 23 || h < 7)) return 'sadece gece 23:00–07:00 arası olur';
    if (e.sleep === 'night') return '';
    if (e.sleep === 1 && th.sleep === 0 && th.sleepN === sleepNight(m)) return 'uyandı, artık uyurken olmaz';
    return '';
  };
  const pregBlock = (c, e) => {
    // 🌳 aile: aynı sohbette iki akraba varken sadece ☕ gündelik / 🍷 içki olayları
    if (c && e && openThread && openThread.group && (openThread.members || []).includes(c.id) && kinIn(openThread.members)) {
      const st = pkStageOf(catOfEv(e));
      if (st !== 'gun' && st !== 'ick') return 'aile üyeleri aynı sohbetteyken olmaz';
    }
    const pb = persBlock(c, e) || hairBlock(c, e) || skinBlock(c, e) || originBlock(c, e) || trBlock(c, e) || sleepBlock(c, e);
    if (pb) return pb;
    const lb = e ? lesBlock(c, e) : '';
    if (lb) return lb;
    const fmb = famBlock(c, e);
    if (fmb) return fmb;
    const tb = toyBlock(c, e);
    if (tb) return tb;
    const mb = markBlock(c, e);
    if (mb) return mb;
    if (c && e && e.heldMin) {
      const th = (openThread && threadsOf(c).includes(openThread) ? openThread : currentThread(c)) || {};
      if ((+th.held || 0) < e.heldMin) return `önce özünü tutmalısın (💎 ${+th.held || 0}/${e.heldMin})`;
    }
    const wtb = wetBlock(c, e);
    if (wtb) return wtb;
    const cnb = cntBlock(c, e);
    if (cnb) return cnb;
    const wb = wearBlock(c, e);
    if (wb) return wb;
    if (e && e.milk != null && milkV(c) < e.milk) return `göğüsleri boş, Süt en az ${e.milk} olmalı`;
    const cm = cumMin(e);
    if (cm != null && myCumV() < cm) return `yeterince birikmedi, 💦 Cum en az ${cm} olmalı`;
    if (c && c.postAt != null && isPenEv(e)) return `lohusa dönemi (${postWeek(c)}/${POST_WEEKS}. hafta), doktor onayına kadar olmaz`;
    // 👶 After Birth kapıları: 'lohusa' sadece lohusa döneminde, 'anne' çocuğu varsa, 'onay' doktor onayından sonraki 4 hafta
    const abt = ((e || {}).tags || []).map(t => String(t).toLocaleLowerCase('tr'));
    if (abt.includes('lohusa') && (!c || c.postAt == null)) return 'sadece doğumdan sonraki lohusa döneminde olur';
    if (abt.includes('anne') && !(c && ((c.kids || []).length || c.births))) return 'sadece çocuğu olunca olur';
    if (abt.includes('onay') && !(c && c.clearedAt != null && (c.life || 0) - c.clearedAt < 4 * PREG_WEEK)) return 'sadece doktor onayından sonraki 4 haftada olur';
    if (!isPregEv(e)) return '';
    const w = pregWeek(c || {}) || ((c || {}).fields || {}).hamile && 1;
    if (!w) return 'sadece hamileyken olur';
    const [a, b] = e.weeks || [1, 40];
    return w < a ? `${a}. haftadan önce olmaz` : Math.min(w, 40) > b ? `${b}. haftadan sonra olmaz` : '';
  };
  // 👗 kıyafet kapısı hariç kilit: seçicide kıyafet şartlı olaylar da seçilebilir (yazınca wearFix önce giydirir)
  const blockNoWear = (c, e) => { wearSkip++; try { return pregBlock(c, e); } finally { wearSkip--; } };
  // saat ilerleyince (dt dakika): hamilelik haftası, 🍼 Süt artışı, üç ay geçişleri ve doğum; note(metin) sohbete not yazar
  function bodyTick(c, dt, note) {
    if (c.life != null && typeof c.life !== 'number') lfOf(c);
    c.life = (c.life || 0) + dt;
    const f = c.fields || (c.fields = {}), first = String(c.name || '').split(' ')[0], x = timeX(c) - 1;
    if (x && dt) { if (c.pregAt != null) c.pregAt -= dt * x; if (c.postAt != null) c.postAt -= dt * x; }
    if (c.postAt != null && postWeek(c) > POST_WEEKS) {
      delete c.postAt; c.clearedAt = c.life; note(`🩺 Doktor kontrolü: ${first} tamamen iyileşti, onay çıktı · artık her şey serbest`);
      // 🫙 lohusa birikimi: 6 hafta bekleyen senin 💦 Cum'un dolup taşar (gür bitişler açılır)
      const cp = allParams().find(p => p.who === 'me' && String(p.label).toLocaleLowerCase('tr') === 'cum');
      if (cp) { applyOutcome({ text: '', effects: [{ p: 'p:' + cp.id, d: 60 }] }, [c.id]); note('🫙 6 hafta bekledin: 💦 Cum dolup taştı · 👶 Back Together olayları 4 hafta açık'); }
    }
    if (f.hamile && c.pregAt == null) { c.pregAt = c.life; c.pregW = 1; delete c.dueW; dueOf(c); if (!c.babyBy) c.babyBy = 'me'; note(`🤰 ${first} hamile · ${babyDad(c)}`); sfx('preg'); }
    if (!f.hamile) { delete c.pregAt; delete c.pregW; delete c.babyBy; delete c.dueW; return; }
    const w = pregWeek(c), was = c.pregW || 1;
    if (w <= was) return;
    c.pregW = w;
    const herP = l => allParams().find(p => p.who !== 'me' && String(p.label).toLocaleLowerCase('tr') === l);
    const sut = herP('süt');
    if (sut && w >= 12) applyOutcome({ text: '', effects: [{ p: 'p:' + sut.id, d: 2 * (w - Math.max(was, 11)) }] }, [c.id]);
    // 🌡️ hormon dalgası her geçen hafta Uyarılma'yı değiştirir (en çok 3 hafta sayılır)
    const uy = herP('uyarılma'), hd = { bulanti: -3, libido: 4, yorgun: -2 }[hormOf(c)] || 0;
    if (uy && hd) applyOutcome({ text: '', effects: [{ p: 'p:' + uy.id, d: hd * Math.min(3, w - was) }] }, [c.id]);
    const pd = pregDress(c);
    if (pd.length) note(`👗 Dar kıyafetler artık olmuyor (${pd.join(', ')}); ${first} hamile kıyafetlerine geçti 🤰`);
    // 🏥 klinik kontrolleri: 8 ilk ultrason, 20 detaylı ultrason (cinsiyet), 32 son kontrol
    if (was < 20 && w >= 20 && !c.babySex) c.babySex = Math.random() < .5 ? 'kız' : 'erkek';
    [[8, () => `🏥 Klinik · ilk ultrason: kalp atışı duyuldu, ekranda minicik bir nokta · ${first} ağlamaklı gülümsüyor`],
      [20, () => `🏥 Klinik · detaylı ultrason: her şey yolunda, ${c.babySex === 'kız' ? '🎀 bir kız' : '💙 bir erkek'} bebek geliyor`],
      [32, () => `🏥 Klinik · son kontrol: bebek baş aşağı döndü, doktor "hazırlıklara başlayın" dedi`]].forEach(([k, t]) => { if (was < k && w >= k) note(t()); });
    if (w >= dueOf(c)) {
      const hb = c.babyBy === 'hb', dad = babyDad(c), hus = hb ? ((husbChar(c) || {}).name || 'kocası').split(' ')[0] : 'sen';
      f.hamile = false; delete c.pregAt; delete c.pregW; delete c.babyBy; delete c.dueW; c.births = (c.births || 0) + 1;
      const kb = c.kidsBy || (c.kidsBy = {}); kb[hb ? 'hb' : 'me'] = (kb[hb ? 'hb' : 'me'] || 0) + 1;
      const nm = c.babyName || '', sx = c.babySex || (Math.random() < .5 ? 'kız' : 'erkek'); delete c.babyName; delete c.nameNo; delete c.babySex;
      (c.kids || (c.kids = [])).push({ by: hb ? 'hb' : 'me', at: c.life, sex: sx, ...(nm ? { name: nm } : {}) }); c.postAt = c.life;
      // 🏥 doğum sahnesi: su gelir → hastane yolu → doğumhane → doğum → ilk kucaklama
      note(`💦 ${w}. hafta · su geldi! ${first} karnını tutuyor: "Sanırım vakit geldi…"`);
      note(`🚕 Hastane yolu: çanta haftalardır kapının yanında hazırdı, yol hiç bitmedi`);
      note(`🏥 Doğumhane: ${4 + Math.floor(Math.random() * 12)} saat süren sancı · elini ${hb ? `${hus} tuttu` : 'hiç bırakmadın'}`);
      note((hb ? `👶 ${first} doğum yaptı! Kocasının bebeği dünyaya geldi · ${dad}` : `👶 ${first} doğum yaptı! Bebeğiniz dünyaya geldi 💗 · ${dad}`) + ` · ${sx === 'kız' ? '🎀 kız' : '💙 erkek'}${nm ? ` · 🍼 ${nm}` : ''}`); sfx('baby');
      note(`🤱 İlk kucaklama: minicik parmaklar annesinin parmağını sımsıkı tuttu · ${first} sevinçten ağlıyor`);
      note(`🩹 ${POST_WEEKS} haftalık lohusa dönemi başladı: vajinal / anal kapalı; ön sevişme, emzirme ve yakınlık açık`); return;
    }
    [[13, '🤰 İkinci üç ay başladı · 🔥 bulantı geçti, hormonları coşuyor'], [20, '🫄 Karnı artık belirgin'], [27, '🤰 Son üç ay başladı, karnı iyice büyüdü · 💤 çabuk yoruluyor, şefkat istiyor'], [36, '🤰 Doğum yaklaşıyor']].forEach(([k, t]) => { if (was < k && w >= k) note(`${t} · ${first} ${w}. haftada`); });
  }
  /* 👤 karakter menüsü (sohbette avatara uzun bas): profil, günlük, klonla, paylaş */
  function charMenu(c) {
    const sh = sheet(`<div class="sheet-grip"></div><h3>${avatar(c, 32)} ${esc(c.name)}</h3>
      <button class="act" data-cm="p">👤 Profil</button><button class="act" data-cm="diary">📔 Günlük</button>
      <button class="act" data-cm="clone">🧬 Klonla / varyant</button><button class="act" data-cm="share">📤 Paylaş (dosya / kod)</button>`, 'light');
    sh.el.onclick = e => {
      const b = e.target.closest('[data-cm]');
      if (!b) return;
      sh.close();
      const a = b.dataset.cm;
      if (a === 'p' || a === 'diary') { ui.profileTab = a === 'diary' ? 'diary' : 'profile'; location.hash = `#/p/${c.id}`; }
      if (a === 'clone') cloneSheet(c);
      if (a === 'share') shareChar(c);
    };
  }
  /* 📤 karakter kartı: dosya (.carmen.json, fotoğraflar dahil) ya da kod (metin; cihazdan eklenmiş fotoğraflar hariç).
   * ❤️/💔/✅/🚫 olayları adlarıyla da taşınır, öbür cihazda kimlik yoksa adından bulunur */
  const CHAR_KIND = 'carmen-char';
  function charPack(c, lite) {
    const d = JSON.parse(JSON.stringify(c));
    ['id', 'life', 'lf', 'pregAt', 'pregW', 'postAt', 'created', 'fam', 'famSeen', 'knows', 'knowSeen', 'famMetSaid', 'famTold', 'famDinner', 'famOath', 'rival'].forEach(k => delete d[k]);
    if (lite) { if (/^data:/.test(d.photo || '')) d.photo = ''; d.album = (d.album || []).filter(u => !/^data:/.test(u)); }
    const names = {};
    ['likes', 'dislikes', 'allows', 'denies'].forEach(k => { names[k] = feelEvents(d[k] || []).map(e => e.title); });
    return { kind: CHAR_KIND, v: 1, char: d, names };
  }
  const b64 = s => btoa(unescape(encodeURIComponent(s)));
  const unb64 = s => decodeURIComponent(escape(atob(s)));
  function shareChar(c) {
    const code = 'CARMEN:' + b64(JSON.stringify(charPack(c, true)));
    const sh = sheet(`<div class="sheet-grip"></div><h3>📤 ${esc(c.name)} paylaş</h3>
      <button class="act" data-sh="file">💾 Dosya olarak indir <small>(fotoğraflar dahil)</small></button>
      <button class="act" data-sh="code">📋 Kodu kopyala <small>(${Math.round(code.length / 1024)} KB · cihazdan eklenen fotoğraflar hariç)</small></button>
      <textarea class="share-code" readonly rows="3">${esc(code)}</textarea>`, 'light');
    sh.el.onclick = e => {
      const b = e.target.closest('[data-sh]');
      if (!b) return;
      if (b.dataset.sh === 'file') {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([JSON.stringify(charPack(c, false))], { type: 'application/json' }));
        a.download = `${(c.name || 'karakter').replace(/[^\p{L}\p{N}]+/gu, '_')}.carmen.json`;
        a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
        notify('Dosya indirildi', '💾');
      }
      if (b.dataset.sh === 'code') {
        const ta = sh.el.querySelector('.share-code');
        (navigator.clipboard ? navigator.clipboard.writeText(code) : Promise.reject()).then(() => notify('Kod kopyalandı', '📋'), () => { ta.select(); document.execCommand('copy'); notify('Kod kopyalandı', '📋'); });
      }
    };
  }
  // 📥 içe aktar: dosya ya da kod → yeni karakter (yeni kimlikle)
  function importChar(raw) {
    let p;
    try { const s = String(raw || '').trim(); p = JSON.parse(s.startsWith('CARMEN:') ? unb64(s.slice(7)) : s); } catch (e) { p = null; }
    if (!p || p.kind !== CHAR_KIND || !p.char) { notify('Geçerli bir karakter kartı değil', '⚠️'); return null; }
    const c = Object.assign(blankChar(), p.char, { id: Store.uid(), created: Date.now() });
    const all = allEvents(), low = s => String(s || '').toLocaleLowerCase('tr');
    ['likes', 'dislikes', 'allows', 'denies'].forEach(k => {
      const ids = (c[k] || []).filter(id => all.some(e => e.id === id));
      const byName = ((p.names || {})[k] || []).map(t => (all.find(e => low(e.title) === low(t)) || {}).id).filter(Boolean);
      c[k] = [...new Set([...ids, ...byName])];
    });
    c.album = c.album || []; c.traits = c.traits || [];
    if (chars().some(x => x.name === c.name)) c.name += ' (yeni)';
    chars().push(c);
    save();
    notify(`${c.name} eklendi`, '📥');
    return c;
  }
  function importSheet() {
    const sh = sheet(`<div class="sheet-grip"></div><h3>📥 Karakter içe aktar</h3>
      <button class="act" data-im="file">📂 Dosya seç (.carmen.json)</button>
      <textarea class="share-code" id="imCode" rows="4" placeholder="ya da CARMEN:… kodunu yapıştır"></textarea>
      <button class="btn primary block" data-im="code">📥 Kodu içe aktar</button>`, 'light');
    sh.el.onclick = e => {
      const b = e.target.closest('[data-im]');
      if (!b) return;
      const done = c => { if (c) { sh.close(); location.hash = `#/p/${c.id}`; } };
      if (b.dataset.im === 'code') done(importChar(sh.el.querySelector('#imCode').value));
      if (b.dataset.im === 'file') {
        const inp = document.createElement('input');
        inp.type = 'file'; inp.accept = '.json,application/json';
        inp.onchange = () => { const f = inp.files[0]; if (!f) return; const rd = new FileReader(); rd.onload = () => done(importChar(rd.result)); rd.readAsText(f); };
        inp.click();
      }
    };
  }
  /* 🧬 klonla: aynısı, farklı kişilik ya da farklı beden (Pussy / Anal / Weight / Boob / Butt Size); sohbetler kopyalanmaz */
  function cloneSheet(c) {
    const sh = sheet(`<div class="sheet-grip"></div><h3>🧬 ${esc(c.name)} klonla</h3>
      <button class="act" data-cl="same">👯 Aynısı</button>
      <button class="act" data-cl="pers">🎭 Farklı kişilik</button>
      <button class="act" data-cl="body">📏 Farklı beden</button>
      <button class="act" data-cl="feel">❤️ Farklı sevdikleri</button>`, 'light');
    sh.el.onclick = e => {
      const b = e.target.closest('[data-cl]');
      if (!b) return;
      sh.close();
      const d = JSON.parse(JSON.stringify(c)), k = b.dataset.cl, mod = ui.createMod;
      ['life', 'lf', 'pregAt', 'pregW', 'births', 'kids', 'kidsBy', 'postAt', 'dueW', 'clearedAt', 'babyName', 'babySex', 'nameNo', 'babyBy', 'fam', 'famSeen', 'famIntro', 'noSex', 'knows', 'knowSeen', 'famMetSaid', 'famTold', 'famDinner', 'famOath', 'rival', 'sexAt'].forEach(x => delete d[x]);
      Object.assign(d, { id: Store.uid(), created: Date.now() });
      ui.createMod = 'amor';
      if (k === 'pers') randomize(d, 'personality');
      if (k === 'body') ['pussy', 'anal', 'weight', 'boob', 'butt'].forEach(g => randomize(d, g));
      if (k === 'feel') randomize(d, 'feel');
      ui.createMod = mod;
      d.name = `${c.name} ${{ same: '✦', pers: '🎭', body: '📏', feel: '❤️' }[k]}`;
      chars().push(d);
      save();
      notify(`${d.name} oluşturuldu`, '🧬');
      location.hash = `#/p/${d.id}`;
    };
  }
  const EVFX = { drop: '💦', fire: '🔥', heart: '❤️' };
  const FLASHED = new Set(); // 💦 bitiş flaşı bir kez (mesaj id)
  function evFxKind(id) {
    const e = id && allEvents().find(x => x.id === id);
    if (!e) return '';
    const low = s => String(s || '').toLocaleLowerCase('tr'), cat = low(catOfEv(e).label), t = low(e.title);
    if ((e.tags || []).some(x => low(x) === 'boşalma') || cat === 'cumming size' || cat === 'lactation') return 'drop';
    if (t === 'orgazm' || cat === 'foreplay') return 'heart';
    if ((cat === 'mode' && /rough|brutal|passionate|assertive/.test(t)) || isFant(e)) return 'fire';
    return '';
  }
  /* 🔒 uygulama kilidi (bu cihazda, localStorage amor-stories:lock): 4–6 haneli PIN ve isteğe bağlı yüz / parmak izi (WebAuthn, cihazın kendi doğrulaması).
   * Açılışta ve uygulama 30 sn'den uzun arka planda kaldıktan sonra sorulur */
  const lockCfg = v => { try { if (v !== undefined) { if (v) localStorage.setItem('amor-stories:lock', JSON.stringify(v)); else localStorage.removeItem('amor-stories:lock'); } return JSON.parse(localStorage.getItem('amor-stories:lock') || 'null'); } catch (e) { return null; } };
  const pinHash = p => sysHash('carmen-pin:' + p);
  const bioOk = () => !!(window.PublicKeyCredential && window.isSecureContext && navigator.credentials);
  const toB64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf)));
  const fromB64 = s => Uint8Array.from(atob(s), ch => ch.charCodeAt(0));
  async function bioAdd() {
    const cfg = lockCfg();
    if (!cfg || !bioOk()) return false;
    try {
      const cr = await navigator.credentials.create({ publicKey: { challenge: crypto.getRandomValues(new Uint8Array(32)), rp: { name: 'Carmen' }, user: { id: crypto.getRandomValues(new Uint8Array(16)), name: 'carmen', displayName: 'Carmen' },
        pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }], authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'required' }, timeout: 60000 } });
      lockCfg({ ...cfg, bio: toB64(cr.rawId) });
      return true;
    } catch (e) { return false; }
  }
  async function bioCheck() {
    const cfg = lockCfg();
    if (!cfg || !cfg.bio || !bioOk()) return false;
    try { await navigator.credentials.get({ publicKey: { challenge: crypto.getRandomValues(new Uint8Array(32)), allowCredentials: [{ type: 'public-key', id: fromB64(cfg.bio) }], userVerification: 'required', timeout: 60000 } }); return true; } catch (e) { return false; }
  }
  function showLock(then) {
    const cfg = lockCfg();
    if (!cfg || document.getElementById('lockScreen')) { if (!cfg && then) then(); return; }
    const el = document.createElement('div');
    el.id = 'lockScreen';
    el.className = 'lock-scr';
    let pin = '';
    const draw = (bad) => {
      el.innerHTML = `<div class="lk-box${bad ? ' bad' : ''}"><div class="lk-logo">🔒</div><h2>Carmen</h2><small>PIN'ini gir</small>
        <div class="lk-dots">${Array.from({ length: cfg.len || 4 }, (_, i) => `<i class="${i < pin.length ? 'on' : ''}"></i>`).join('')}</div>
        <div class="lk-pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button type="button" data-k="${n}">${n}</button>`).join('')}
          ${cfg.bio && bioOk() ? '<button type="button" data-k="bio" aria-label="Yüz / parmak izi">🫆</button>' : '<span></span>'}<button type="button" data-k="0">0</button><button type="button" data-k="del" aria-label="Sil">⌫</button></div></div>`;
    };
    const open = () => { el.classList.add('out'); setTimeout(() => el.remove(), 250); if (then) then(); };
    el.onclick = async e => {
      const b = e.target.closest('[data-k]');
      if (!b) return;
      const k = b.dataset.k;
      if (k === 'bio') { if (await bioCheck()) open(); return; }
      if (k === 'del') pin = pin.slice(0, -1); else if (pin.length < (cfg.len || 4)) pin += k;
      sfx('lock');
      if (pin.length === (cfg.len || 4)) {
        if (pinHash(pin) === cfg.h) return open();
        pin = ''; draw(true); if (navigator.vibrate) navigator.vibrate([40, 40, 40]); return;
      }
      draw();
    };
    draw();
    document.body.appendChild(el);
    if (cfg.bio && bioOk()) setTimeout(async () => { if (el.isConnected && await bioCheck()) open(); }, 300);
  }
  let hiddenAt = 0;
  function initLock() {
    if (lockCfg()) showLock();
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) hiddenAt = Date.now();
      else if (lockCfg() && hiddenAt && Date.now() - hiddenAt > 30000) showLock();
    });
    // ⎋ Esc iki kez (0,6 sn içinde) → 🙈 patron geldi
    let escAt = 0;
    document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (Date.now() - escAt < 600) { escAt = 0; bossKey(); } else escAt = Date.now(); });
  }
  function lockSheet(done) {
    const cfg = lockCfg();
    const sh = sheet(`<div class="sheet-grip"></div><h3>🔒 Uygulama kilidi</h3>
      <p class="kw-help">${cfg ? `Kilit açık (${cfg.len || 4} haneli PIN${cfg.bio ? ' · 🫆 yüz / parmak izi' : ''}).` : 'Açılışta ve uygulama 30 sn arka planda kaldıktan sonra PIN sorulur.'} PIN'i unutursan uygulamayı bu cihazda açamazsın; yedeğin olsun.</p>
      <input type="password" inputmode="numeric" maxlength="6" id="lkPin" placeholder="Yeni PIN (4–6 rakam)" class="share-code">
      <input type="password" inputmode="numeric" maxlength="6" id="lkPin2" placeholder="Yeni PIN tekrar" class="share-code">
      <button class="btn primary block" data-lk="set">${cfg ? '🔁 PIN\'i değiştir' : '🔒 Kilidi aç'}</button>
      ${cfg && bioOk() ? `<button class="act" data-lk="bio">🫆 ${cfg.bio ? 'Yüz / parmak izini yenile' : 'Yüz / parmak izi ekle'}</button>` : ''}
      ${cfg ? '<button class="act danger" data-lk="off">🔓 Kilidi kaldır</button>' : ''}`, 'light');
    sh.el.onclick = async e => {
      const b = e.target.closest('[data-lk]');
      if (!b) return;
      const a = b.dataset.lk;
      if (a === 'set') {
        const p1 = sh.el.querySelector('#lkPin').value.trim(), p2 = sh.el.querySelector('#lkPin2').value.trim();
        if (!/^\d{4,6}$/.test(p1)) return notify('PIN 4–6 rakam olmalı', '⚠️');
        if (p1 !== p2) return notify('PIN\'ler aynı değil', '⚠️');
        lockCfg({ ...(cfg || {}), h: pinHash(p1), len: p1.length });
        notify('🔒 Kilit açık', '🔒');
      }
      if (a === 'bio') notify(await bioAdd() ? '🫆 Yüz / parmak izi eklendi' : 'Eklenemedi (cihaz desteklemiyor ya da iptal edildi)', '🫆');
      if (a === 'off') { if (!confirm('Kilit kaldırılsın mı?')) return; lockCfg(null); notify('🔓 Kilit kaldırıldı', '🔓'); }
      sh.close();
      if (done) done();
    };
  }
  /* 🙈 Patron geldi: tek dokunuşla masum bir hesap makinesi; müzik durur, sekme adı değişir. "=" tuşuna uzun basınca geri döner (kilit varsa PIN sorulur) */
  function bossKey() {
    if (document.getElementById('bossScreen')) return;
    if (MU && MU.playing()) MU.stop(true);
    const title = document.title, el = document.createElement('div');
    el.id = 'bossScreen';
    el.className = 'boss-scr';
    document.title = 'Hesap Makinesi';
    let cur = '0', acc = null, op = null, fresh = true;
    const keys = ['C', '±', '%', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '0', ',', '='];
    const draw = () => { el.innerHTML = `<div class="bs-calc"><div class="bs-out">${esc(cur.replace('.', ','))}</div><div class="bs-keys">${keys.map(k => `<button type="button" data-c="${k}" class="${/[÷×−+=]/.test(k) ? 'op' : /[C±%]/.test(k) ? 'fn' : ''}${k === '0' ? ' zero' : ''}">${k}</button>`).join('')}</div></div>`; };
    const calc = (a, b, o) => ({ '+': a + b, '−': a - b, '×': a * b, '÷': b ? a / b : 0 })[o];
    el.onclick = e => {
      const b = e.target.closest('[data-c]');
      if (!b) return;
      const k = b.dataset.c, v = parseFloat(cur);
      if (/\d/.test(k)) { cur = fresh || cur === '0' ? k : cur + k; fresh = false; }
      else if (k === ',') { if (!cur.includes('.')) cur += '.'; fresh = false; }
      else if (k === 'C') { cur = '0'; acc = null; op = null; fresh = true; }
      else if (k === '±') cur = String(-v);
      else if (k === '%') cur = String(v / 100);
      else if (k === '=') { if (op != null && acc != null) { cur = String(+calc(acc, v, op).toFixed(10)); acc = null; op = null; fresh = true; } }
      else { if (op != null && acc != null && !fresh) cur = String(+calc(acc, v, op).toFixed(10)); acc = parseFloat(cur); op = k; fresh = true; }
      draw();
    };
    // "=" uzun bas → çık
    let t = null;
    el.addEventListener('pointerdown', e => { if (e.target.closest('[data-c="="]')) t = setTimeout(() => { el.remove(); document.title = title; showLock(); }, 800); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(x => el.addEventListener(x, () => clearTimeout(t)));
    draw();
    document.body.appendChild(el);
  }
  /* 👗 giyim (js/data/clothes.js): c.wardrobe = genelde giydikleri (kıyafet kimlikleri), c.outfit = { ust, alt, elbise, sutyen, tanga, corap } şu an üstündekiler.
   * Elbise giyilince üst ve alt boşalır. Rastgelede kişiliğe göre iddialı parça oranı değişir (Flörtöz / Özgüvenli daha çok, Utangaç daha az) */
  const CL = Stories.CLOTHES || { slots: [], items: [] };
  const clItem = id => id && CL.items.find(x => x.id === id);
  const WEAR_BASE = ['elbise', 'ust', 'alt', 'sutyen', 'tanga', 'corap'];
  // 🔗 aksesuar yuvaları (clothes.js acc): soyunma / giyinme komutları dokunmaz, giyinik / çıplak özetine sayılmaz
  const ACC_SLOTS = CL.slots.filter(s => s.acc).map(s => s.id);
  const WEAR_ORDER = [...WEAR_BASE, ...ACC_SLOTS];
  // 🔗 BDSM olayı → taktığı aksesuar [yuva, varsayılan parça]; o yuvada zaten bir parça varsa onu takar
  // 🗣️ "X tak / X çıkar" (r_cmd_acctak / r_cmd_acccikar): mesajdaki kelime → [yuva, parça ('' = gardırobundaki ya da ACC_DEF)]; özel olan önce
  const ACC_DEF = { tasma: 'derttasma', tipa: 'plug', oyuncak: 'uzakvibe' };
  const ACC_WORDS = [[/choker/, 'tasma', 'choker'], [/[çc]anl[ıi]/, 'tasma', 'cantasma'], [/çelik|celik|halka/, 'tasma', 'halkatasma'], [/tasma/, 'tasma', ''],
    [/kuyru/, 'tipa', 'kuyrukplug'], [/silikon/, 'tipa', 'siliplug'], [/cam t[ıi]pa/, 'tipa', 'camplug'], [/büyük t[ıi]pa/, 'tipa', 'buyukplug'],
    [/titre[şs]imli t[ıi]pa/, 'tipa', 'vibplug'], [/ön t[ıi]pa/, 'tipa', 'onplug'], [/titre[şs]imli k[üu]lot/, 'oyuncak', 'kulot'], [/t[ıi]pa|plug/, 'tipa', ''],
    [/mandal/, 'oyuncak', 'mandal'], [/vibrat/, 'oyuncak', 'uzakvibe'], [/ben ?wa/, 'oyuncak', 'benwa']];
  // 3. eleman true = o yuvadaki parçayı bu parçayla değiştirir (Size Up büyük tıpaya geçer)
  const ACC_EV = { 'Butt Plug': ['tipa', 'plug'], 'Collar & Leash': ['tasma', 'derttasma'], 'Follow Me': ['tasma', 'derttasma'], 'Nipple Clamps': ['oyuncak', 'mandal'], 'Remote Toy': ['oyuncak', 'uzakvibe'],
    'Plug Training': ['tipa', 'siliplug'], 'Size Up': ['tipa', 'buyukplug', true], 'Tail Wag': ['tipa', 'kuyrukplug', true], 'Warm Glass': ['tipa', 'camplug', true], 'Cold Glass': ['tipa', 'camplug', true],
    'Buzzing Plug': ['tipa', 'vibplug', true], 'Plug It In': ['tipa', 'onplug', true], 'Gym Plug': ['tipa', 'siliplug'], 'Plug In Public': ['tipa', 'plug'],
    'Ben Wa Walk': ['oyuncak', 'benwa', true], 'Restaurant Remote': ['oyuncak', 'kulot', true], 'Office Remote': ['oyuncak', 'kulot', true], 'Text Me Level': ['oyuncak', 'uzakvibe', true] };
  // 💎 Açılma eşikleri (c.stretch); onplug önde takılır: vajinal pozisyon çıkarır, anal pozisyon çıkarmaz (accWear)
  // 🧰 el oyuncakları koleksiyonu (c.toys, karakter başına): ilk bakışta karakterin id'sine göre 1–4 tanesi gelir; CarmenShop teslimatı ve Toy Shopping ekler. Olay kapısı e.own
  const TOYS = { vib: ['📳', 'Vibratör'], wand: ['🪄', 'Wand masaj aleti'], rabbit: ['🐰', 'Tavşan vibratör'], dildo: ['🍆', 'Dildo'], vantuz: ['🪟', 'Vantuzlu dildo'], boncuk: ['📿', 'Anal boncuk'], sagma: ['🫙', 'Masturbator'] };
  const SHOP_TOY_MAP = { vib: ['vib'], wand: ['wand'], dildo: ['dildo', 'vantuz'], set: ['vib', 'dildo'], rabbit: ['rabbit'], beads: ['boncuk'], stroker: ['sagma'] };
  const SHOP_ACC_MAP = { remote: 'uzakvibe', plug: 'plug' };
  function toysOf(c) {
    if (!c) return [];
    if (!Array.isArray(c.toys)) { const ks = Object.keys(TOYS), h = +sysHash(['toys', c.id]) || 0; c.toys = ks.filter((k, i) => (h >> i) & 1).slice(0, 4); if (!c.toys.length) c.toys = ['vib']; }
    return c.toys;
  }
  function toyBuy(c) {
    const miss = Object.keys(TOYS).filter(k => !toysOf(c).includes(k));
    if (!miss.length) return '';
    const k = miss[Math.floor(Math.random() * miss.length)];
    c.toys.push(k);
    return k;
  }
  const STRETCH_SAY = { 25: 'küçük tıpaya alıştı, ⚫ Size Up açıldı', 50: 'Swap Holes ve Toy And You açıldı', 75: 'arkası iyice rahatladı', 100: 'tamamen alıştı' };
  const boldOf = c => {
    const tr = c.traits || [];
    let p = .35;
    if (tr.some(t => ['Flörtöz', 'Özgüvenli', 'Asi', 'Şımarık', 'Kibirli', 'Manipülatif'].includes(t))) p += .3;
    if (tr.some(t => ['Utangaç', 'Ciddi', 'Olgun', 'Güvensiz', 'Alçakgönüllü'].includes(t))) p -= .2;
    return Math.max(.05, Math.min(.9, p));
  };
  function randWear(d) {
    const p = boldOf(d), w = [];
    CL.slots.forEach(s => {
      const n = s.acc ? (Math.random() < p * .4 ? 1 : 0) : s.id === 'corap' ? (Math.random() < .6 ? 1 : 0) : 2, pool = CL.items.filter(x => x.slot === s.id && x.style !== 'k' && (!NURSE_WEAR.includes(x.id) || (d.fields || {}).hamile));
      for (let i = 0; i < n; i++) {
        const st = Math.random() < p ? 'i' : 'g', free = pool.filter(x => !w.includes(x.id)), pref = free.filter(x => x.style === st);
        const x = pickOne(pref.length ? pref : free);
        if (x) w.push(x.id);
      }
    });
    // 🎭 sevdiği fantezilerin kostümleri de gardıroba girer
    feelEvents(d.likes || []).filter(isFant).forEach(e => CL.items.filter(x => x.fant === fantKey(e)).forEach(x => { if (!w.includes(x.id)) w.push(x.id); }));
    // 🔗 sevdiği BDSM olaylarının aksesuarı da gardıroba girer
    feelEvents(d.likes || []).forEach(e => { const a = ACC_EV[e.title]; if (a && !w.includes(a[1])) w.push(a[1]); });
    d.wardrobe = w;
    d.outfit = randOutfit(d);
  }
  // rastgele kombin: gardıroptan (kostümler hariç)
  function randOutfit(c) {
    const w = (c.wardrobe || []).map(clItem).filter(x => x && x.style !== 'k'), of = s => { const xs = w.filter(x => x.slot === s); return xs.length ? pickOne(xs).id : ''; };
    const dress = !!of('elbise') && Math.random() < .35;
    const r = { ust: dress ? '' : of('ust'), alt: dress ? '' : of('alt'), elbise: dress ? of('elbise') : '', sutyen: of('sutyen'), tanga: of('tanga'), corap: Math.random() < .5 ? of('corap') : '',
      ...Object.fromEntries(ACC_SLOTS.map(s => [s, Math.random() < .3 ? of(s) : ''])) };
    // v1301: gardıropta üst / alt yoksa elbise; o da yoksa dış yuvalar yazılmaz (figür boş yazılmış yuvayı "bilerek çıkarılmış" sayar, yazılmamışı tarzdan giydirir)
    if (!r.ust && !r.alt && !r.elbise) { r.elbise = of('elbise'); if (!r.elbise) { delete r.ust; delete r.alt; delete r.elbise; } }
    return r;
  }
  const outfitOf = c => c.outfit || {};
  const outfitItems = c => WEAR_ORDER.map(s => clItem(outfitOf(c)[s])).filter(Boolean);
  // 🤰 karın belirgin (bellyOf ≥ 2): dar parçaları (clothes.js tight) çıkarır, yerine hamile parçaları; çıkanların adlarını döner
  const pregDress = c => {
    if (!c.outfit || bellyOf(c) < 2) return [];
    const o = c.outfit, out = [];
    WEAR_BASE.forEach(s => { const it = clItem(o[s]); if (it && it.tight) { out.push(it.name); o[s] = ''; } });
    if (out.length && !o.elbise) { if (!o.ust && !o.alt) o.elbise = 'hamileelbise'; else { if (!o.alt) o.alt = 'hamiletayt'; if (!o.ust) o.ust = 'tisort'; } }
    return out;
  };
  // 🤱 emzirme kıyafetleri (clothes.js): rastgele gardıroba sadece hamileyse girer; giyiliyse Nursing olayları 🎯 Şimdi'de öne çıkar
  const NURSE_WEAR = ['emzirmebluz', 'emzirmesutyen'];
  const NURSE_OUT = ['park', 'kafe', 'restoran', 'alisveris', 'sinema', 'sahil', 'piknik', 'vapur', 'araba', 'kampus', 'sergi', 'kitapci', 'lunapark', 'is'];
  const nurseWear = c => Object.values(outfitOf(c)).some(id => NURSE_WEAR.includes(id));
  // bölgeye göre giydiği bir parçanın cümlesi: gogus (elbise / üst / sütyen), kalca (elbise / alt / tanga / çorap), any; çoğu zaman dış katman
  function wearLine(c, kind, zone) {
    const o = outfitOf(c), order = zone === 'gogus' ? ['elbise', 'ust', 'sutyen'] : zone === 'kalca' ? ['elbise', 'alt', 'tanga', 'corap'] : WEAR_ORDER;
    const xs = order.map(s => clItem(o[s])).filter(Boolean);
    if (!xs.length) return '';
    const x = Math.random() < .7 ? xs[0] : pickOne(xs);
    // 🔁 %40 parçanın adıyla ortak cümle (clothes.js GEN; kostüm ve "-sız" parçalarda yok)
    const g = genLines(x, kind);
    return pickOne(g.length && Math.random() < .4 ? g : x[kind] || x.t) || '';
  }
  const clFill = (s, x) => s.replace(/\{K\}/g, x.name).replace(/\{k\}/g, x.name.toLocaleLowerCase('tr'));
  function genLines(x, kind) {
    if (!x || x.style === 'k' || /s[iıuü]z$/i.test(x.name)) return [];
    return (((CL.gen || {})[x.slot] || {})[kind] || []).map(s => clFill(s, x));
  }
  /* 💦 boşalma olayının bölgesi: gogus · kalca · bacak · icine (Creampie) · '' (yüz, ağız, kondom…: kıyafetsiz) */
  function cumZoneOf(title) {
    const t = String(title || '').toLocaleLowerCase('tr');
    const dz = { 'dressed tit cumshot': 'gogus', 'dressed ass cumshot': 'kalca', 'dressed leg cumshot': 'bacak', 'dry creampie': 'kalca' }[t];
    if (dz) return dz;
    if (!/cumshot|creampie|cumflation/.test(t) || /oral|mouth|face|condom|ring|chalice/.test(t)) return '';
    if (/creampie|cumflation/.test(t)) return 'icine';
    if (/tit|boob|chest/.test(t)) return 'gogus';
    if (/ass|butt|back/.test(t)) return 'kalca';
    if (/leg|feet|foot/.test(t)) return 'bacak';
    return 'gogus';
  }
  /* 👗 bu sohbette çıkan parça mı (th.undress[charId]): gogus / kalca = o bölge açıldı (olaylar), ust / alt / ic = 🗣️ "Üstünü / Altını /
   * İç çamaşırlarını çıkar" komutları; u.off = { parça: 1 } tek tek çıkanlar (sütyen / tanga / çorap / striptiz) ve 👚 giyinince kalan durum (dressSlots) */
  const slotOff = (u, s) => !!u && (!!(u.off || {})[s] || !!({ elbise: u.gogus || u.kalca || u.ust || u.alt, ust: u.gogus || u.ust, sutyen: u.gogus || u.ic, alt: u.kalca || u.alt, tanga: u.kalca || u.ic })[s]);
  const undressSlots = (u, slots) => { u.off = u.off || {}; slots.forEach(s => { u.off[s] = 1; }); };
  // 👗 soyunma komutları → çıkan parçalar ("Sadece iç çamaşırınla kal" ickal / "Sadece çoraplarınla kal" corapkal / "Seni ben soyacağım" soyben)
  const UNDRESS_CMD = { ust: ['elbise', 'ust'], alt: ['elbise', 'alt'], ic: ['elbise', 'ust', 'alt', 'sutyen', 'tanga'], sutyen: ['elbise', 'ust', 'sutyen'],
    tanga: ['elbise', 'alt', 'tanga'], corap: ['corap'], striptiz: ['elbise', 'ust', 'alt', 'sutyen', 'tanga', 'corap'],
    ickal: ['elbise', 'ust', 'alt'], corapkal: ['elbise', 'ust', 'alt', 'sutyen', 'tanga'], soyben: ['elbise', 'ust', 'alt', 'sutyen', 'tanga'],
    // 📿 Rahibe – Cübbe Altı: cübbe kalır, altındakiler gider
    cubbealti: ['sutyen', 'tanga'], fermuar: ['elbise', 'alt'],
    // 🧩 üstündeki kalır / 🤲 senin elinden (tekel: %60 açılır, yirt: külot bu sohbette giyilemez)
    sutyenalt: ['sutyen'], kulotalt: ['tanga'], cep: ['tanga'], dis: ['tanga'], tekel: ['sutyen'], yirt: ['tanga'] };
  const KEY_SAY = {
    sutyenalt: ['Gömleğim üstümde ama {k} artık sende 😏', 'Kolumdan çektim… {k} yok artık, fark ettin mi? 🙈', 'Sihirbaz gibi: {k} çıktı, gömlek yerinde 😈'],
    kulotalt: ['Eteğim yerinde ama altında {k} yok artık 😏', 'Eteğimin altından {k} kaydı… kimse anlamaz 🙈', '{K} ayak bileğimde, etek hâlâ üstümde 😈'],
    cep: ['{K} cebinde, akşama kadar sende kalsın 😏', 'Cebine koydum; her dokunduğunda beni düşün 🙈', '{K} sende, ben de böyle geziyorum 😈'],
    dis: ['Dişlerinle mi? {K} aşağı iniyor… ahh 🥵', 'Nefesin tenimde, {k} dizlerimde 😩', 'Ellerini kullanmadan… {k} gitti 😈'],
    tekel: ['Tek elle! Usta mısın sen? 😏 {K} düştü', '{K} tek hamlede açıldı… etkilendim 😳', 'Tek parmak, tek hamle… {k} yerde 🥵'],
    yirt: ['{K} yırtıldı! Bunu ödeyeceksin 😤😈', 'Sabırsız… {k} paramparça 🥵', 'Yırttın mı? Ah… o {k} çok seksiydi 😳'] };
  const TEKEL_FAIL = ['Hâlâ uğraşıyor musun? 😂 Dur, ben açayım… ama sonra 😏', 'Tek elle olmadı mı? 😆 Kopça kazandı', 'Ahaha, kopça senden güçlü çıktı 🙈', 'Pratik lazım sana 😂 Bir daha dene'];
  // 👗 çıkarmadan açılan bölge (th.undress gogus / kalca): Top Down / Skirt Up / Panties Aside
  const UNDRESS_ZONE = { ustasagi: 'gogus', etekyukari: 'kalca', kenara: 'kalca' };
  const ZONE_SAY = {
    ustasagi: ['Üstümü aşağı çektim, bak 🙈', 'Çıkarmaya gerek yok, böyle de olur 😏', 'Göğüslerim açıkta, üstüm belimde 😈'],
    etekyukari: ['Eteğimi belime kadar sıvadım 😏', 'Çıkarmıyorum, sadece yukarı 🙈', 'Eteğim belimde, gerisi senin 😈'],
    kenara: ['Külotumu kenara çektim, çıkarmaya sabrım yok 😈', 'Sadece kenara… böyle daha heyecanlı 🙈', 'Parmağımla kenarda tutuyorum, hadi 😏'] };
  // 👚 giyinme komutları → geri gelen parçalar
  const DRESS_CMD = { giyin: WEAR_BASE, ustgiy: ['elbise', 'ust', 'sutyen'], altgiy: ['elbise', 'alt', 'tanga'], icgiy: ['sutyen', 'tanga'] };
  // komut kuralı → anahtar (kişilik sürümleri _flortoz / _utangac dahil)
  const DRESS_CMD_RE = /^r_cmd_(?:(ust|alt|ic|sutyen|tanga|corap)cikar|(striptiz|ickal|corapkal|soyben|giyin|ustgiy|altgiy|icgiy))/;
  // 👗 Undress kategorisinin olayları (system.js c:mvundress01x) → anahtar; komut da aynı olayı yazar (cmdEvent)
  const DRESS_EV = { 'Take Off Top': 'ust', 'Take Off Bottom': 'alt', 'Take Off Bra': 'sutyen', 'Take Off Panties': 'tanga', 'Take Off Stockings': 'corap',
    'Strip To Underwear': 'ickal', 'Only Stockings': 'corapkal', 'Get Naked': 'ic', 'Undress Her': 'soyben', 'Striptease': 'striptiz',
    'Get Dressed': 'giyin', 'Put Top On': 'ustgiy', 'Put Bottom On': 'altgiy', 'Put Underwear On': 'icgiy', 'Rahibe – Cübbe Altı': 'cubbealti',
    'Unzip Dress': 'fermuar', 'Unbutton Shirt': 'ust', 'Skirt Up': 'etekyukari', 'Top Down': 'ustasagi', 'Panties Aside': 'kenara', 'Bra Toss': 'sutyen',
    'Mirror Strip': 'striptiz', 'Lap Strip': 'soyben', 'Undress Each Other': 'soyben', 'Shy Undress': 'ic',
    'Bra Under Shirt': 'sutyenalt', 'Panties Under Skirt': 'kulotalt', 'Pocket Panties': 'cep', 'Teeth Strip': 'dis', 'One-Hand Unhook': 'tekel', 'Tear Off Panties': 'yirt',
    // 🍷 Drinks + soyunma
    'Spilled Wine': 'ust', 'Strip Drinking Game': 'oyun', 'Ice In Bra': 'sutyen' };
  const dressEvOf = k => { const t = Object.keys(DRESS_EV).find(x => DRESS_EV[x] === k); return t ? allEvents().find(e => e.title === t) || null : null; };
  // 👚 giyin: şu anki durum u.off'a yazılır, bölge / komut bayrakları silinir (o bölge yeniden açılabilir), istenen parçalar geri gelir
  function dressSlots(u, slots) {
    const off = {};
    WEAR_ORDER.forEach(s => { if (slotOff(u, s)) off[s] = 1; });
    ['gogus', 'kalca', 'ust', 'alt', 'ic'].forEach(k => delete u[k]);
    slots.forEach(s => delete off[s]);
    u.off = off;
  }
  // 👗 parça parça durum: [{ s, x, off }] (sadece giydikleri) ve özet: giyinik · yarı çıplak · çıplak
  const dressRows = (c, u) => WEAR_ORDER.map(s => ({ s, x: clItem(outfitOf(c)[s]) })).filter(r => r.x).map(r => ({ ...r, off: slotOff(u, r.s) }));
  function dressState(c, u) {
    const rs = dressRows(c, u).filter(r => r.s !== 'corap' && !ACC_SLOTS.includes(r.s));
    return !rs.length || rs.every(r => r.off) ? 'çıplak' : rs.some(r => r.off) ? 'yarı çıplak' : 'giyinik';
  }
  // o bölgede hâlâ üstünde olan dış parça; und: bu sohbette açılan bölgeler / çıkan parçalar (slotOff)
  function dressedAt(c, zone, und = {}) {
    const o = outfitOf(c), gone = s => slotOff(und, s);
    const order = { gogus: ['elbise', 'ust', 'sutyen'], kalca: ['elbise', 'alt', 'tanga'], bacak: ['corap', 'alt', 'elbise'], icine: ['tanga', 'alt', 'elbise'] }[zone] || [];
    return order.filter(s => !gone(s)).map(s => clItem(o[s])).find(Boolean) || null;
  }
  // 💦 parçaya göre boşalma cümlesi: who 'hers' (onun baloncuğu) | 'me' (senin mesajın); icine: tanga → kenara, etek / elbise → sıyrık
  function cumWearOf(x, zone, who) {
    const W = (CL.cumw || {})[who] || {}, z = zone === 'icine' ? (x.slot === 'tanga' ? 'aside' : 'up') : zone;
    const by = (W[z] || []).map(s => clFill(s, x));
    if (who === 'hers' && zone !== 'icine' && (x.cum || []).length && Math.random() < .6) return pickOne(x.cum);
    return by.length ? pickOne(by) : '';
  }
  // 💦 giyinikken boşalma (Dressed Tit / Ass / Leg Cumshot): o bölgede en üstteki parçanın adıyla bir cümle
  function cumWearLine(c, zone) {
    const o = outfitOf(c), order = zone === 'gogus' ? ['elbise', 'ust', 'sutyen'] : zone === 'kalca' ? ['elbise', 'alt', 'tanga'] : ['corap', 'alt', 'elbise'];
    const x = order.map(s => clItem(o[s])).find(Boolean);
    if (!x) return '';
    const N = x.name, n = N.toLocaleLowerCase('tr');
    const by = {
      gogus: [`${N} sırılsıklam oldu, göğüslerime yapıştı 🥵💦`, `Bak, ${n} bembeyaz lekelendi 😳`, `${N} mahvoldu… umurumda değil 😈`, `${N} ıslandı, uçlarım belli oluyor şimdi 🙈`],
      kalca: [`${N} arkadan sırılsıklam oldu 🥵💦`, `${N} kalçama yapıştı, sıcacık 😩`, `${N} bembeyaz lekelendi, dönüp bakamıyorum 🙈`, `${N} mahvoldu… yine de giyeceğim 😈`],
      bacak: [`${N} sırılsıklam oldu, bacaklarıma yapıştı 🥵💦`, `${N} boyunca süzülüyor 😩`, `${N} bembeyaz lekelendi 😳`, `${N} mahvoldu, çıkarsam mı artık? 😏`]
    }[zone];
    // kıyafetin kendi cümleleri (js/data/clothes.js CUM) çoğu zaman önde
    return pickOne((x.cum || []).length && Math.random() < .8 ? x.cum : by);
  }
  const slotLine = (c, slot, kind) => { const x = clItem(outfitOf(c)[slot]); return x ? pickOne(x[kind]) : ''; };
  // 👗 giydir: her yuva için parça seç (⭐ genelde giydikleri önde); ⭐ düğmesiyle gardırop düzenlenir. done() değişince çağrılır
  function dressSheet(c, done, wardrobeOnly) {
    let wmode = !!wardrobeOnly;
    const sh = sheet(`<div class="sheet-grip"></div><h3>👗 ${esc(String(c.name || 'Karakter').split(' ')[0])} · ${wardrobeOnly ? 'genelde giydikleri' : 'giydir'}</h3>
      <div class="row-btns">${wardrobeOnly ? '<button class="btn ghost" data-dr="rndw">🎲 Rastgele gardırop</button>' : '<button class="btn ghost" data-dr="rnd">🎲 Kombin</button><button class="btn ghost" data-dr="naked">🫣 Hepsini çıkar</button><button class="btn ghost" data-dr="wmode">⭐ Gardırop</button>'}</div>
      <p class="kw-help dr-help"></p>
      <div class="dr-h" style="margin-top:6px">🧥 Hazır kombinler</div><div class="dr-items dr-combos">${(CL.combos || []).map(k => `<button type="button" class="dr-it" data-dc="${k.id}">${k.emoji} ${esc(k.name)}${k.fant ? ' 🎭' : ''}</button>`).join('')}</div>
      <div class="dr-body"></div>`, 'light');
    const draw = () => {
      const o = outfitOf(c), w = new Set(c.wardrobe || []), big = bellyOf(c) >= 2;
      sh.el.querySelector('.dr-help').textContent = wmode ? 'Dokun: genelde giydiklerine ekle / çıkar (⭐). 🔥 iddialı parçalar.' : 'Dokun: giydir. ⭐ genelde giydikleri önde, 🔥 iddialı. Elbise giyince üst ve alt çıkar.';
      const wb = sh.el.querySelector('[data-dr="wmode"]');
      if (wb) wb.classList.toggle('primary', wmode);
      sh.el.querySelector('.dr-body').innerHTML = CL.slots.map(s => {
        const cur = clItem(o[s.id]), its = CL.items.filter(x => x.slot === s.id).sort((a, b) => w.has(b.id) - w.has(a.id));
        return `<div class="dr-slot"><div class="dr-h">${s.icon} ${esc(s.label)}${!wmode && cur ? ` · <b>${esc(cur.name)}</b>` : ''}</div><div class="dr-items">
          ${wmode ? '' : `<button type="button" class="dr-it${cur ? '' : ' on'}" data-ds="${s.id}" data-di="">🚫 Yok</button>`}
          ${its.map(x => `<button type="button" class="dr-it${(wmode ? w.has(x.id) : cur === x) ? ' on' : ''}${x.style === 'i' ? ' bold' : ''}${x.style === 'k' ? ' kost' : ''}"${!wmode && x.tight && big ? ' style="opacity:.45" title="Karnı büyüdü, dar geliyor"' : ''} data-ds="${s.id}" data-di="${x.id}">${x.emoji} ${esc(x.name)}${w.has(x.id) ? ' ⭐' : ''}${x.style === 'i' ? ' 🔥' : x.style === 'k' ? ' 🎭' : ''}${x.preg && (c.fields || {}).hamile ? ' 🤰' : ''}${!wmode && x.tight && big ? ' 🚫' : ''}</button>`).join('')}</div></div>`;
      }).join('');
    };
    sh.el.onclick = e => {
      const b = e.target.closest('[data-ds],[data-dr],[data-dc]');
      if (!b) return;
      const a = b.dataset.dr;
      // 🧥 hazır kombin: giydirir (gardırop modunda parçalarını genelde giydiklerine ekler)
      const cb = b.dataset.dc && (CL.combos || []).find(k => k.id === b.dataset.dc);
      if (cb) {
        if (wmode) c.wardrobe = [...new Set([...(c.wardrobe || []), ...Object.values(cb.parts)])];
        else c.outfit = { ust: '', alt: '', elbise: '', sutyen: '', tanga: '', corap: '', ...cb.parts };
      }
      if (a === 'wmode') { wmode = !wmode; return draw(); }
      if (a === 'rnd') c.outfit = randOutfit((c.wardrobe || []).length ? c : { wardrobe: CL.items.map(x => x.id) });
      if (a === 'rndw') randWear(c);
      if (a === 'naked') c.outfit = { ust: '', alt: '', elbise: '', sutyen: '', tanga: '', corap: '' };
      if (b.dataset.ds) {
        const s = b.dataset.ds, id = b.dataset.di;
        if (!wmode && bellyOf(c) >= 2 && (clItem(id) || {}).tight) return notify('Karnı büyüdü, bu artık dar geliyor', '🤰');
        if (wmode) { const w = c.wardrobe || []; c.wardrobe = w.includes(id) ? w.filter(x => x !== id) : [...w, id]; }
        else {
          const o = c.outfit = { ...outfitOf(c), [s]: id };
          if (s === 'elbise' && id) { o.ust = ''; o.alt = ''; }
          if ((s === 'ust' || s === 'alt') && id) o.elbise = '';
        }
      }
      if (!wmode) pregDress(c);
      if (!wardrobeOnly) save();
      draw();
      if (done) done();
    };
    draw();
  }
  /* 🔤 özel isme Türkçe ek (ünlü uyumu ve sertleşme): trEk('Paris', 'de') → "Paris'te", trEk('Ankara', 'li') → "Ankara'lı", 'den' → "İzmir'den" */
  function trEk(word, kind) {
    const w = String(word || '').trim(), lw = w.toLocaleLowerCase('tr').split(/\s+/).pop(), v = (lw.match(/[aeıioöuü]/g) || ['e']).pop();
    const back = 'aıou'.includes(v), hard = /[çfhkpsşt]$/.test(lw);
    const ek = kind === 'li' ? 'l' + ({ a: 'ı', ı: 'ı', o: 'u', u: 'u', e: 'i', i: 'i', ö: 'ü', ü: 'ü' })[v]
      : (hard ? 't' : 'd') + (back ? 'a' : 'e') + (kind === 'den' ? 'n' : '');
    return `${w}'${ek}`;
  }
  // 🌍 "Tokyo" → "Tokyo, Japonya 🇯🇵" (yurt dışı şehirlerde; Türkiye ve bilinmeyen şehir olduğu gibi)
  function cityFull(city) {
    const c = Stories.World && Stories.World.countryOf(city);
    return c && c.id !== 'tr' && !String(city).includes(',') ? `${city}, ${c.name} ${c.flag}` : city;
  }
  // 📭 eksik cevap raporu: bot modunda hiçbir kural tutmayıp yedek cevaba düşen mesajlar (S().botMiss, en fazla 300; aynı mesaj sayılır)
  // near (🔁 yönlendirici): { rule, sim } → kayda near: [kural id, benzerlik]
  function botMiss(text, ch, near) {
    const k = Stories.Bot.norm(text).trim();
    if (!k) return;
    const L = S().botMiss = S().botMiss || [], x = L.find(m => m.k === k), nr = near ? { near: [near.rule.id, near.sim] } : {};
    if (x) Object.assign(x, { n: x.n + 1, at: Date.now(), ch: ch.name }, nr);
    else L.unshift({ k, t: String(text).slice(0, 200), n: 1, at: Date.now(), ch: ch.name, ...nr });
    if (L.length > 300) L.length = 300;
  }
  // pozisyon: 🗂️ event etiketli kategorideki olay
  const isPosEv = e => !!e && (catOfEv(e).tags || []).includes(CHAT_TOP_TAG);
