/*
 * Amor Stories - Arayüz
 * ---------------------
 * Amor'un ekranları; karakterler sadece "Oluştur" ekranından gelir ve sohbette iki tarafı da kullanıcı yazar.
 * Hash tabanlı yönlendirme (GitHub Pages ile uyumlu):
 *   #/home  #/messages  #/create  #/create/<id>  #/monia  #/monia/<senaryo id>  #/me  #/p/<id>  #/chat/<id>
 */
  const Store = Stories.Store;
  const T = Stories.Traits;
  const S = () => Store.state;
  const $ = (sel, root = document) => root.querySelector(sel);
  const view = $('#view');
  const app = $('#app');

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const chars = () => S().characters;
  // 💍 "hb:<karakter id>" = o evli karakterin kocası (husbChar; gerçek karakter değil, sadece karı-koca sohbetinde)
  const byId = id => chars().find(c => c.id === id) || (String(id || '').startsWith('hb:') ? husbChar(byId(String(id).slice(3))) : undefined);

  const ui = { homeTab: 'all', profileTab: 'profile', route: null, create: null };
  let playTimer = null;
  let botTimer = null; // 🤖 bot cevabı bekleniyor

  /* ---------- İkonlar ---------- */
  const ICON = {
    back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
    arrowLeft: '<svg viewBox="0 0 24 24"><path d="M20 12H5M11 5l-7 7 7 7"/></svg>',
    more: '<svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="12" cy="19" r="1.3"/></svg>',
    edit: '<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L20 20"/></svg>',
    photo: '<svg viewBox="0 0 24 24"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="M4 17l5-4.5 3.5 3 3-2.5L20 17"/></svg>',
    send: '<svg viewBox="0 0 24 24"><path d="M3.4 11.1 19.6 3.6c.9-.4 1.8.5 1.4 1.4l-7.5 16.2c-.4.9-1.7.8-2-.1l-1.6-5.4a1 1 0 0 0-.6-.6L3.9 13.5c-.9-.3-1-1.6-.1-2z"/></svg>',
    chat: '<svg viewBox="0 0 24 24"><path d="M4 6.5A3.5 3.5 0 0 1 7.5 3h9A3.5 3.5 0 0 1 20 6.5v6a3.5 3.5 0 0 1-3.5 3.5H11l-4.3 3.4c-.6.5-1.5 0-1.5-.7V16A3.5 3.5 0 0 1 4 12.5z"/><circle cx="9.5" cy="9.5" r="1.2" fill="#fff"/><circle cx="14.5" cy="9.5" r="1.2" fill="#fff"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
  };

  /* ---------- Yardımcılar ---------- */
  // Telefonda avatarlar biraz daha küçük
  const avaSize = size => Math.round(window.innerWidth < 768 ? size * 0.8 : size);
  const initial = name => esc((name || '?').trim().charAt(0).toLocaleUpperCase('tr') || '?');
  const grad = c => { const [a, b] = c.colors || T.colors[0]; return `linear-gradient(135deg,${a},${b})`; };

  // 🖼️ profil fotoğrafı yerine figür portresi (🧪 Deneyler → 2D figür → 📸 Profil pozu; amor-stories:figava = '1'); poz / kadraj karakter başına amor-stories:figpose { id: { pose, frame } }
  const figLS = (k, v) => { try { if (v !== undefined) localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v)); return localStorage.getItem(k); } catch (e) { return null; } };
  // 🎌 çizim stili (v1242): 'anime' (varsayılan), 'kyo' (🎐 zarif anime, v1329) ya da 'real', bu tarayıcıda (amor-stories:figstyle); 🧪 #/figur'dan değişir
  const figStyle = v => { if (v) figLS('amor-stories:figstyle', v); const s = figLS('amor-stories:figstyle') || 'kyo'; if (Stories.Fig && Stories.Fig.setStyle) Stories.Fig.setStyle(s); return s; };
  figStyle();
  // v1235: fotoğraflar kaldırıldı → portre her zaman açık
  const figAvaOn = () => true;
  const figPoseOf = id => { try { return JSON.parse(figLS('amor-stories:figpose') || '{}')[id] || {}; } catch (e) { return {}; } };
  const figAvaCache = new Map();
  // 🏞️ arka plan: seçilen sahne ya da (auto) karakterin şu an şehirde bulunduğu mekan; gece / gündüz şehir saatinden
  function figPlace(c, scene) {
    let place = '', night = false;
    try { const h = Math.floor(worldNow().min / 60) % 24; night = h < 7 || h >= 20; } catch (e) { }
    if (!scene || scene === 'auto') { try { const cs = chars().filter(x => !x.husb), w = ccPlan(cs, ccHomes(cs), Math.floor(worldNow().min / 60) % 24).find(x => x.c === c); place = (w && w.k) || ''; } catch (e) { } }
    return { place, scene: scene && scene !== 'auto' ? scene : '', night };
  }
  // 🔍 çözünürlük: ekrandaki boyut (CSS px) × ekran yoğunluğu, önbellek için kademeye yuvarlanır (bulanık görünmesin)
  const figPx = css => { const n = Math.max(160, (css || 200) * Math.min(3, window.devicePixelRatio || 1)); return [192, 256, 384, 512, 768, 1024].find(b => b >= n) || 1024; };
  // portre (data URL, önbellekli): o = { pose, frame, scene, size }
  function figShot(c, o) {
    const pl = figPlace(c, o.scene), key = [c.id, o.pose, o.frame, o.size, o.expr || '', Stories.Fig.style ? Stories.Fig.style() : '', pl.scene || pl.place, pl.night ? 'n' : 'd', JSON.stringify(c.outfit || {}), (c.traits || []).join('|'), (c.colors || []).join(), (c.fields || {}).hamile ? 1 : 0].join('§');
    let u = figAvaCache.get(key);
    if (u === undefined) { try { u = Stories.Fig.portrait(Stories.Fig.look(c), { pose: o.pose || 'smile', frame: o.frame || 'head', size: o.size || 256, scene: pl.scene, place: pl.place, night: pl.night, expr: o.expr, seed: c.id }).toDataURL('image/jpeg', .9); } catch (e) { u = ''; } figAvaCache.set(key, u); }
    return u;
  }
  /* 😊 ruh hâli → portre ifadesi (seçili profil ifadesi yoksa avatar + kapak): 💔 kırgın → üzgün, 😴 uyuyor → uykulu,
   * 🥴 onun Zevk'i yüksek → kızarmış / baştan çıkarıcı, 💞 çok mutlu → kahkaha; yoksa pozun kendi ifadesi */
  function figMood(c) {
    try {
      const md = lfMood(c);
      if (md && md.k === 'kirgin') return 'sad';
      const th = mainThread(c);
      if (th && th.sleep) return 'sleepy';
      const zp = allParams().find(x => x.who !== 'me' && String(x.label || '').toLocaleLowerCase('tr') === 'zevk'), z = zp ? paramVal(c, zp) / (+zp.max || 100) : 0;
      if (z >= .75) return 'flushed';
      if (z >= .45) return 'flirt';
      if (md && md.k === 'mutlu') return 'laugh';
    } catch (e) { }
    return '';
  }
  const figExpr = (c, p) => p.expr && p.expr !== 'auto' ? p.expr : figMood(c);
  // 🎲 profil pozu seçilmemişse karaktere göre sabit ama çeşitli poz (çekici pozlar dahil): ana sayfa / kartlar hep aynı pozda olmasın
  const FIG_DEF = ['smile', 'hip', 'hair', 'kiss', 'selfie', 'twirl', 'blow', 'peace', 'laugh', 'pinup', 'arch', 'tease', 'legup', 'bendkiss', 'over', 'lean', 'think', 'shy', 'heart', 'three', 'threehair', 'back', 'sidestand', 'sidearch'];
  const figDefPose = c => FIG_DEF[Math.abs([...String(c.id || c.name || '')].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) | 0, 17)) % FIG_DEF.length];
  // 👗 sohbette soyunduysa (th.undress + slotOff) portrede de: çıkan yuvalar figure.js'e c.outfit._off olarak gider (iç çamaşırı kuralı yine geçerli)
  const FIG_UND_SLOTS = ['elbise', 'ust', 'alt', 'sutyen', 'tanga', 'corap'];
  function figDressed(c, th0) {
    try {
      const th = th0 || (c && c.id && mainThread(c)), u = th && th.undress && th.undress[c.id], wt = th ? wetOf(th) : 0;
      // 💧 v1300 ıslaklık: ıslanınca şeffaflaşan parçalar (figure.js outfitOf _wet)
      const off = u ? FIG_UND_SLOTS.filter(s => slotOff(u, s)) : [];
      return off.length || wt ? { ...c, outfit: { ...(c.outfit || {}), ...(off.length ? { _off: off } : {}), ...(wt ? { _wet: wt } : {}) } } : c;
    } catch (e) { return c; }
  }
  const figAvatar = (c, css) => { const p = figPoseOf(c.id); return figShot(figDressed(c), { pose: p.pose || figDefPose(c), frame: p.frame || 'head', scene: p.scene, size: figPx(css || 64), expr: figExpr(c, p) }); };
  const figUse = c => !!(c && c.id && c.traits && Stories.Fig && figAvaOn() && c.mod !== 'vroid');
  // 📔 portre albümü: her profil pozu farklı bir mekanda (ilki şu anki yer), profil kapağı seçili pozun bel üstü portresi
  // 📔 albüm: 16 kare; ilki profil pozu (ya da karaktere özgü varsayılan), gerisi bütün pozlardan karaktere göre farklı bir dizi (her kız başka pozlarda)
  function figAlbum(c) {
    const S = Stories.Fig.SCENES.filter(s => s !== 'studio'), h = Math.abs([...String(c.id)].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) | 0, 7));
    const first = figPoseOf(c.id).pose || figDefPose(c), rest = Stories.Fig.PORTRAIT.filter(p => p !== first), seq = [first];
    for (let i = 0; seq.length < 16 && i < rest.length * 3; i++) { const p = rest[(h + i * 7) % rest.length]; if (!seq.includes(p)) seq.push(p); }
    return seq.map((pose, i) => ({ pose, frame: i % 3 === 2 ? 'full' : 'half', scene: i === 0 ? 'auto' : S[(h + i * 7) % S.length] }));
  }
  const figCover = c => { const p = figPoseOf(c.id); return figShot(figDressed(c), { pose: p.pose || figDefPose(c), frame: 'half', scene: p.scene, size: figPx(Math.min(560, window.innerWidth || 420)), expr: figExpr(c, p) }); };
  /* 🖼️ fotoğraf yerine portre (her yerde): sayfaya giren <img> bir karakterin profil / albüm fotoğrafıysa o karakterin portresi olur (albüm sırası → poz + mekan, profil → seçili profil pozu);
   * sahibi bilinmeyen yerel fotoğraf (characters/, mods/) → adından türetilen sabit figür; style="background:url(…)" yerel fotoğraf → mekan sahnesi. Sohbet fotoğrafları, ana sayfa kartları, siteler, büyütme penceresi hepsi buradan geçer. */
  const PH_RE = /(^|\/)(characters|mods)\//;
  // 📁 aynı kişinin fotoğrafları aynı klasörde (characters/<set>/, mods/<mod>/<kişi>/): klasör → sahibi; sitelerdeki albüm dışı fotoğraflar da aynı karaktere bağlanır
  const phDir = s => { const m = /((?:characters|mods)\/.*)\/[^/]*$/.exec(String(s).split('?')[0]); return m ? m[1] : ''; };
  let phIdx = null, phDirs = null, phAt = 0, phAdK = '';
  // 🦇 ilan siteleri (Gothic.com, Carmen.com, Meisove.com, klinik): ilan kızlarının fotoğrafları da kendi kızlarına bağlanır (yoksa aynı klasördeki hepsi tek kişi olurdu)
  const PH_ADS = ['gtAds', 'cmAds', 'msAds', 'klAds'], phAdKey = () => PH_ADS.map(k => (ui[k] || []).length + ':' + ((ui[k] || [])[0] || {}).id).join('|');
  function phIndex() {
    if (phIdx && Date.now() - phAt < 3000 && phAdK === phAdKey()) return phIdx;
    phIdx = new Map(); phDirs = new Map(); phAt = Date.now(); phAdK = phAdKey();
    const add = (c, src, i) => { if (typeof src !== 'string' || !src) return; if (!phIdx.has(src)) phIdx.set(src, [c, i]); const d = phDir(src); if (d && !phDirs.has(d)) phDirs.set(d, c); };
    try { chars().forEach(c => { add(c, c.photo, -1); (c.album || []).forEach((s, i) => add(c, s, i)); }); } catch (e) { }
    try { PH_ADS.forEach(k => (ui[k] || []).forEach(c => { add(c, c.photo, -1); (c.album || []).forEach((s, i) => add(c, s, i)); })); } catch (e) { }
    try { const u = S().user; if (u && u.photo) add({ id: 'me', name: u.name || 'Sen', traits: u.traits || [], colors: u.colors || ['#0089c4', '#c2185b'], male: (u.gender || '♂') !== '♀' }, u.photo, -1); } catch (e) { }
    return phIdx;
  }
  const phHash = s => Math.abs([...String(s)].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) | 0, 9));
  // sahibi bilinmeyen klasör → klasöre sabit tek kişi (aynı klasördeki bütün fotoğraflar aynı kadın)
  const phPseudo = key => { const h = phHash(key), C = (Stories.Traits || {}).colors || [['#a65ebb', '#d77baf']]; return { id: 'ph' + h, name: '', traits: [], colors: C[h % C.length] }; };
  /* 📖 CarmenMag kapağı (kapak + raf resmi): çekici poz, çekim kıyafeti (iç çamaşırı + jartiyer / bikini / mini elbise / kendi kıyafeti), stüdyo / otel / plaj / yatak odası;
   * kapak kızına ve resmine göre sabit (her sayının kapak kızı farklı olduğundan kapaklar da farklı) */
  const MG_POSE = ['pinup', 'arch', 'tease', 'back', 'sidearch', 'legup', 'bendkiss', 'threehair', 'kneelarch', 'squat', 'backarch', 'sidestand', 'three', 'sidesquat', 'pinup', 'arch'];
  const MG_OUT = [{ sutyen: 'dantelsutyen', tanga: 'dantelkulot', corap: 'jartiyer', shoe: 'heels', _bare: 1 }, { sutyen: 'ucgenbikini', tanga: 'iplialt', shoe: 'barefoot', _bare: 1 }, { elbise: 'minielbise', shoe: 'heels' }, null];
  const MG_FULL = new Set(['back', 'backarch', 'sidearch', 'sidestand', 'legup', 'squat', 'kneelarch', 'pinup', 'sidesquat']);
  function mgCovShot(c, key, size) {
    const h = phHash(key + ':' + c.id), pose = MG_POSE[h % MG_POSE.length], of = MG_OUT[(h >> 3) % MG_OUT.length];
    return figShot(of ? { ...c, outfit: { ...of } } : c, { pose, frame: MG_FULL.has(pose) ? 'full' : 'half', scene: ['studio', 'hotel', 'beach', 'bedroom'][(h >> 5) % 4], size });
  }
  function phShotFor(src, size, big, mag, belly) {
    const o = phIndex().get(src);
    // 🪬 CarmenOryantal: ilan / profil fotoğrafları paketin oryantal kostümüyle, kostüm görünsün diye bel üstü kadraj
    if (belly && o) { const [c0, i] = o, c = odDress(c0), p = figPoseOf(c0.id); if (i < 0) return figShot(c, { pose: p.pose || figDefPose(c0), frame: 'half', scene: 'club', size, expr: figExpr(c0, p) }); return figShot(c, { ...figAlbum(c0)[i % 12], size }); }
    if (mag) { const c = o ? o[0] : PH_RE.test(src) ? phDirs.get(phDir(src)) || phPseudo(phDir(src) || src) : null; return c ? mgCovShot(c, src, size) : ''; }
    if (o) { const [c, i] = o; if (i < 0) { const p = figPoseOf(c.id); return figShot(figDressed(c), { pose: p.pose || figDefPose(c), frame: big ? 'half' : p.frame || 'head', scene: p.scene, size, expr: figExpr(c, p) }); } const a = figAlbum(c)[i % 12]; return figShot(c, { ...a, size }); }
    if (!PH_RE.test(src)) return '';
    const d = phDir(src) || src, c = phDirs.get(d) || phPseudo(d), h = phHash(src), F = Stories.Fig;
    // aynı kişi, fotoğrafa göre değişen poz / mekan (dosya adından sabit)
    const a = figAlbum(c)[h % 12];
    return figShot(c, { ...a, frame: big ? a.frame : 'head', size });
  }
  /* 🎨 Carmen çizimleri (kitap bölümleri, haberler; fotoğraf yerine): senin karakterlerinden biri (yoksa üretilmiş bir kız), başlığa göre sabit poz,
   * konuya göre mekân. <img data-fig="anahtar|ipucu" src="PIX"> ekrana girince çizilir (figLazy) */
  const FIG_PIX = 'data:image/gif;base64,R0lGODlhAQABAAAAACw=';
  const ILL_POSE = ['smile', 'hip', 'pinup', 'three', 'threehair', 'tease', 'sidestand', 'arch', 'hair', 'over', 'lean', 'twirl', 'blow', 'sidearch', 'back', 'legup', 'kiss', 'heart', 'peace', 'selfie', 'laugh', 'chin'];
  const ILL_SC = [[/plaj|havuz|deniz|yaz kitab|bikini|mayo/i, 'beach'], [/ofis|patron|mesai|office/i, 'office'], [/okul|fakülte|öğrenci|hoca/i, 'school'], [/otel/i, 'hotel'], [/spor|fitness|trainer/i, 'gym'],
    [/kilise|rahibe|cübbe/i, 'church'], [/masaj|spa/i, 'spa'], [/klinik|doktor|hastane|tedavi|donör/i, 'hospital'], [/kulüp|gece hayatı|parti|dans|kokteyl|meisove|şarap|vodka/i, 'club'], [/kafe|kahve/i, 'cafe'],
    [/mutfak|yemek|pasta/i, 'kitchen'], [/banyo|duş|küvet/i, 'bathroom'], [/şehir|sokak|park|dışarı|doğa/i, 'park'], [/gazino|kumar/i, 'casino'], [/sinema|film|flix/i, 'cinema'], [/çiftlik|süt/i, 'farm'],
    [/araba|taksi/i, 'car'], [/yatak|seans|sevişme|seks|pozisyon|uyku|gece/i, 'bedroom']];
  function figIllus(key, hint, size) {
    const h = phHash(key), cs = chars().filter(c => c.traits && !c.husb), C = (Stories.Traits || {}).colors || [['#a65ebb', '#d77baf']];
    const c = cs.length ? cs[h % cs.length] : { id: 'il' + h, name: '', traits: [], colors: C[h % C.length] };
    const sc = (ILL_SC.find(([re]) => re.test(hint || key)) || [0, ['studio', 'home', 'bedroom', 'hotel'][h % 4]])[1];
    return figShot(c, { pose: ILL_POSE[(h >> 2) % ILL_POSE.length], frame: 'half', scene: sc, size });
  }
  let figIO = null;
  function figLazy(root) {
    if (!Stories.Fig) return;
    const imgs = (root || document).querySelectorAll('img[data-fig]');
    const fill = img => { const v = img.dataset.fig; if (!v) return; delete img.dataset.fig; const [k, hint] = v.split('|'); try { const u = figIllus(k, hint, figPx(phCss(img, true))); if (u) img.src = u; } catch (e) { } };
    if (!window.IntersectionObserver) { imgs.forEach(fill); return; }
    figIO = figIO || new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { figIO.unobserve(e.target); fill(e.target); } }), { rootMargin: '300px' });
    imgs.forEach(i => figIO.observe(i));
  }
  // ekrandaki boyutu ölç (henüz yerleşmediyse ebeveyn, o da yoksa tahmin)
  function phCss(img, big) {
    let r = img.getBoundingClientRect(), w = Math.max(r.width, r.height);
    if (!w && img.parentElement) { r = img.parentElement.getBoundingClientRect(); w = Math.max(r.width, r.height); }
    return w || (big ? 420 : 200);
  }
  function phSwap(img) {
    const src = img.getAttribute('src');
    if (!src || src.startsWith('data:image/jpeg') && !phIndex().has(src)) return;
    const big = img.classList.contains('ph') || !!img.closest('.lightbox, .cover, [class*="cover"], .album, .bubble, .fn-media');
    if (src.startsWith('fig:tph:')) {
      const p = src.split(':'); let u = '';
      try { u = figTph(byId(decodeURIComponent(p[2])), JSON.parse(decodeURIComponent(p[3])), figPx(phCss(img, true))); } catch (e) { }
      if (u) { img.removeAttribute('loading'); img.src = u; }
      return;
    }
    if (!phIndex().has(src) && !PH_RE.test(src)) return;
    // 📖 dergi: kapak, raf ve iç sayfalardaki bütün kız resimleri çekici çekim (resme göre farklı poz / kıyafet / mekân)
    const mag = !!img.closest('.mg-cv, .mg-mini, .mg-p'), belly = !mag && !!img.closest('.ws-belly');
    const u = phShotFor(src, figPx(phCss(img, big || mag || belly)), big, mag, belly);
    if (u) { img.removeAttribute('loading'); img.removeAttribute('srcset'); img.src = u; }
  }
  const phBgCache = new Map();
  function phBg(el) {
    const st = el.getAttribute && el.getAttribute('style');
    if (!st || st.indexOf('url(') < 0 || !/url\(['"]?[^)'"]*(characters|mods)\//.test(st)) return;
    el.setAttribute('style', st.replace(/url\(['"]?([^)'"]*(?:characters|mods)\/[^)'"]*)['"]?\)/g, (m, u) => {
      let d = phBgCache.get(u); if (!d) { const F = Stories.Fig, h = phHash(u); d = F.backdrop(F.SCENES[h % F.SCENES.length], 720, 1080).toDataURL('image/jpeg', .82); phBgCache.set(u, d); }
      return `url('${d}')`;
    }));
  }
  function phScan(root) {
    if (!root || root.nodeType !== 1) return;
    if (root.tagName === 'IMG') phSwap(root); else root.querySelectorAll('img').forEach(phSwap);
    phBg(root); root.querySelectorAll('[style*="url("]').forEach(phBg);
  }
  if (Stories.Fig && window.MutationObserver) {
    new MutationObserver(ms => ms.forEach(m => {
      if (m.type === 'attributes') { if (m.attributeName === 'src' && m.target.tagName === 'IMG') phSwap(m.target); else if (m.attributeName === 'style') phBg(m.target); }
      else m.addedNodes.forEach(phScan);
    })).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['src', 'style'] });
  }
  function avatar(c, size = 56, opts = {}) {
    size = avaSize(size);
    const fsrc = figUse(c) ? figAvatar(c, size) : '';
    const inner = fsrc ? `<img src="${fsrc}" alt="${esc(c.name)}">` : c.photo ? `<img src="${esc(c.photo)}" alt="${esc(c.name)}" loading="lazy">` : initial(c.name);
    const unread = opts.unread ? `<b class="unread">${opts.unread}</b>` : '';
    return `<div class="ava" style="width:${size}px;height:${size}px;font-size:${Math.round(size * 0.42)}px;background:${grad(c)}">${inner}${unread}</div>`;
  }

  function userAvatar(size = 56) {
    const u = S().user;
    return avatar({ name: u.name || 'Sen', photo: u.photo, colors: u.colors || ['#0089c4', '#c2185b'] }, size);
  }
  const userName = () => S().user.name || 'Sen';

  function fmtTime(ts) {
    const d = new Date(ts), now = new Date();
    const hm = d.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
    if (d.toDateString() === now.toDateString()) return hm;
    return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')} ${hm}`;
  }

  /* Sohbetler: bir karakterin birden çok adlı sohbeti (thread) olabilir; mesajlar S().chats[sohbet id] */
  const threads = () => S().threads;
  const threadById = id => threads().find(t => t.id === id);
  const threadsOf = c => threads().filter(t => !t.group && t.charId === c.id).sort((a, b) => activity(b) - activity(a));
  // Grup sohbetleri: { group: true, members: [karakter id], title }; mesajlarda konuşan üye m.who
  const groups = () => threads().filter(t => t.group);
  const groupsOf = c => groups().filter(t => t.members.includes(c.id)).sort((a, b) => activity(b) - activity(a));
  const membersOf = t => (t.group ? t.members : [t.charId]).map(byId).filter(Boolean);
  const GHOST = { name: 'Silinmiş karakter', photo: '', colors: ['#8b8b99', '#5a5a6a'], album: [] };
  const msgsOf = t => (S().chats[t.id] = S().chats[t.id] || []);
  const lastOf = t => { const m = S().chats[t.id]; return m && m.length ? m[m.length - 1] : null; };
  const activity = t => Math.max(t.opened || 0, t.created || 0, (lastOf(t) || {}).ts || 0);
  const currentThread = c => threadsOf(c)[0] || null; // son kalınan sohbet
  const msgCount = c => threadsOf(c).reduce((n, t) => n + msgsOf(t).length, 0);
  const preview = m => m.type === 'photo' ? `📷 ${m.text || 'Fotoğraf'}` : m.tph ? `📸 ${m.text}` : m.text;

  function newThread(c, title) {
    const t = { id: Store.uid(), charId: c.id, title: title || `Sohbet ${threadsOf(c).length + 1}`, created: Date.now(), opened: 0 };
    if (c.theme) t.theme = Object.assign({}, c.theme); // karakterin varsayılan teması
    else { const r = (ui.route || {}).name, st = (Stories.Themes.sites || []).find(s => s.routes.includes(r)); if (st) t.theme = { bg: st.bg, bubble: st.bubble }; } // 🌐 siteden açıldıysa site teması
    const sk = (Stories.Themes.chatSkins || []).find(s => [].concat(s.route).includes((ui.route || {}).name) || skTitle(s, t, c));
    if (sk) t.sk = sk.id; // 💬 site mesaj kaplaması
    threads().push(t);
    save();
    return t;
  }
  // 💬 sohbetin site kaplaması (t.sk; eski sohbetler: Amor bayrağı ya da başlıktan)
  // başlık eşleşmesi: '*' her başlık, '/…' düzenli ifade; src varsa karakterin kaynağı (charSrc) da tutmalı
  const skTitle = (s, t, c) => [].concat(s.title || []).some(x => x === '*' || x === t.title || (x[0] === '/' && new RegExp(x.slice(1)).test(t.title || ''))) && (!s.src || (!!c && charSrc(c) === s.src));
  // 💬 ana Mesajlar'da görünen sohbet: siteye ait olmayan en son sohbet (site sohbetleri sadece sitenin gelen kutusunda)
  const mainThread = c => threadsOf(c).find(t => !skinOf(t)) || null;
  const skHome = s => [].concat(s.route)[0]; // sitenin gelen kutusu adresi #/<route>/x-mesaj
  // ortak kaplama (pal): renkler CSS değişkeni olarak .chat / .sk-box üstüne yazılır (CSK_CSS .csk-v / .sk-v)
  const skVars = s => { const p = s && s.pal; if (!p) return ''; const d = p.dk || {};
    return Object.entries({ skh: p.h, skhf: p.hf, ska: p.a, skaf: p.af, skc: p.c, skcf: p.cf, skbar: p.bar, ski: p.i, skb: p.b, skf: p.f, 'skc-d': d.c, 'skcf-d': d.cf, 'skbar-d': d.bar, 'ski-d': d.i, 'skb-d': d.b })
      .filter(([, v]) => v).map(([k, v]) => `--${k}:${v}`).join(';'); };
  const skinOf = t => { const L = Stories.Themes.chatSkins || []; return !t || t.group ? null : L.find(s => s.id === t.sk) || (t.amor ? L.find(s => s.id === 'amor') : L.find(s => skTitle(s, t, byId(t.charId)))) || null; };
  function groupAvatar(t, size) {
    const ms = membersOf(t);
    if (ms.length < 2) return avatar(ms[0] || { name: '👥', colors: T.colors[1] }, size);
    const s = avaSize(size), inner = Math.round(size * 0.68);
    return `<div class="gava" style="width:${s}px;height:${s}px">${avatar(ms[0], inner)}${avatar(ms[1], inner)}${ms.length > 2 && size >= 50 ? `<b class="gmore">+${ms.length - 2}</b>` : ''}</div>`;
  }

  // Grup oluştur / düzenle: ad + tam 2 üye (👯 şimdilik iki kadın)
  const GROUP_MAX = 2;
  // src: site kaplaması id'si (tinder / bumble) → üyeler o sitenin eşleşmeleri, grup g.gsrc = src (o sitenin gelen kutusunda listelenir)
  function groupSheet(t, preId, src) {
    const ssk = src && (Stories.Themes.chatSkins || []).find(s => s.id === src), pool = ssk && ssk.src ? chars().filter(c => charSrc(c) === ssk.src) : chars();
    if (pool.length < 2) { notify(ssk ? `Grup için ${ssk.label}'da en az 2 eşleşme gerekli` : 'Grup için en az 2 karakter gerekli', '👥'); return; }
    const sel = new Set((t ? t.members.filter(byId) : preId ? [preId] : []).slice(0, GROUP_MAX));
    const sh = sheet(`
      <div class="sheet-grip"></div>
      <h3>👥 ${t ? 'Grubu düzenle' : 'Yeni grup'}</h3>
      <form id="gForm" autocomplete="off">
        <div class="field" style="margin-top:0"><input id="gTitle" maxlength="40" value="${esc(t ? t.title : '')}" placeholder="Grup adı (ör. Ofis 💼)"></div>
        <div class="sec-title">Üyeler <small id="gCount"></small></div>
        <div class="g-pick">${(t ? chars() : pool).map(c => `<button type="button" data-m="${c.id}" class="${sel.has(c.id) ? 'on' : ''}">${avatar(c, 52)}<b>${esc(c.name)}</b></button>`).join('')}</div>
        <button class="btn primary block" type="submit">${t ? 'Kaydet' : 'Grubu oluştur'}</button>
      </form>`, 'light');
    const el = sh.el;
    const count = () => { el.querySelector('#gCount').textContent = `(${sel.size} / ${GROUP_MAX} seçili)`; };
    count();
    el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => {
      const id = b.dataset.m;
      if (sel.has(id)) sel.delete(id);
      else if (sel.size >= GROUP_MAX) { notify(`Grupta şimdilik en fazla ${GROUP_MAX} kişi olabilir`, '👯'); return; }
      else sel.add(id);
      b.classList.toggle('on', sel.has(id));
      count();
    });
    el.querySelector('#gForm').onsubmit = e => {
      e.preventDefault();
      if (sel.size !== GROUP_MAX) { notify(`${GROUP_MAX} üye seç`, '👥'); return; }
      // seçim sırası değil, karakter listesindeki sıra
      const members = chars().filter(c => sel.has(c.id)).map(c => c.id);
      const title = el.querySelector('#gTitle').value.trim() || members.slice(0, 3).map(id => byId(id).name).join(', ');
      if (kinIn(members)) notify('Aile üyeleri aynı grupta: sadece sohbet ve gündelik olaylar', '🌳');
      sh.close();
      if (t) {
        t.title = title;
        t.members = members;
        save();
        render();
      } else {
        const g = { id: Store.uid(), group: true, members, title, created: Date.now(), opened: 0, ...(ssk ? { gsrc: ssk.id } : {}) };
        threads().push(g);
        save();
        location.hash = `#/chat/${g.id}`;
      }
    };
  }

  // Karakterin son kaldığın sohbetini aç (hiç yoksa yeni bir tane)
  const openChat = c => { location.hash = `#/chat/${(currentThread(c) || newThread(c)).id}`; };

  // Sohbet adı sorma penceresi
  function askTitle(title, heading, cb) {
    const sh = sheet(`
      <div class="sheet-grip"></div>
      <h3>${esc(heading)}</h3>
      <form id="titleForm" autocomplete="off">
        <div class="field" style="margin-top:0"><input id="titleIn" maxlength="40" value="${esc(title)}" placeholder="ör. 1. Bölüm: Yanlış numara"></div>
        <button class="btn primary block" type="submit">Kaydet</button>
      </form>`, 'light');
    const input = sh.el.querySelector('#titleIn');
    setTimeout(() => { input.focus(); input.select(); }, 250);
    sh.el.querySelector('#titleForm').onsubmit = e => {
      e.preventDefault();
      const v = input.value.trim();
      if (!v) return;
      sh.close();
      cb(v);
    };
  }

  // ⚡ art arda kayıtlar tek yazmaya toplanır (tüm durum JSON'a çevrildiği için pahalı); sayfa gizlenince hemen yazılır
  let saveT = 0;
  const flushSave = () => { if (!saveT) return; clearTimeout(saveT); saveT = 0; if (!Store.save()) notify('Depolama dolu! Albümden fotoğraf silmeyi dene.', '⚠️'); };
  addEventListener('pagehide', flushSave);
  addEventListener('beforeunload', flushSave);
  document.addEventListener('visibilitychange', () => { if (document.hidden) flushSave(); });
  // ⚡ aynı görev (tık) içindeki tekrar hesaplar bir kez yapılır (allEvents / moCats); save() ve sonraki tık temizler
  let tickMemo = null;
  const tickGet = (k, f, sig = []) => {
    if (!tickMemo) { tickMemo = new Map(); setTimeout(() => { tickMemo = null; }, 0); }
    const m = tickMemo.get(k);
    if (m && m.sig.length === sig.length && m.sig.every((x, i) => x === sig[i])) return m.v;
    const v = f();
    tickMemo.set(k, { sig, v });
    return v;
  };
  // ⚡ toLocaleLowerCase('tr') Safari'de çok yavaş: sonuç önbellekte; başlık → ilk olay haritası iş başına bir kez kurulur
  const lowTrMemo = new Map();
  const lowTr = s => {
    s = String(s || '');
    let v = lowTrMemo.get(s);
    if (v === undefined) { v = s.toLocaleLowerCase('tr').trim(); if (lowTrMemo.size > 50000) lowTrMemo.clear(); lowTrMemo.set(s, v); }
    return v;
  };
  // ⚡ harita tıklar arasında da saklanır (her tuşta 2400+ olayla yeniden kuruluyordu); imza değişince ya da save() ile (olay düzenleme) yenilenir
  let evLowP = null;
  const evByLowTitle = t => {
    const mo = MO(), sig = [mo.events, mo.events.length, ...catSig()];
    if (!evLowP || evLowP.sig.length !== sig.length || !evLowP.sig.every((x, i) => x === sig[i])) {
      const m = new Map();
      allEvents().forEach(e => { const k = lowTr(e.title); if (!m.has(k)) m.set(k, e); });
      evLowP = { sig, m };
    }
    return evLowP.m.get(t);
  };
  function save() {
    tickMemo = null;
    evLowP = null;
    // tarayıcı boşalınca yazılır (yazarken / cevap gelirken araya girmez); en geç ~2 sn
    if (!saveT) saveT = setTimeout(() => { const run = () => { saveT = -1; flushSave(); }; if (window.requestIdleCallback) requestIdleCallback(run, { timeout: 1600 }); else run(); }, 400);
    if (sysCfg().on) { clearTimeout(sysTimer); sysTimer = setTimeout(() => sysPush().catch(() => notify('Sistem kaydı yapılamadı', '⚠️')), 1500); }
  }

  /* ---------- 💾 Sistem kaydı: yerelde (yerel-duzenleme.bat) eklediklerin js/data/system.js'e yazılır ----------
   * Dosyadakiler her cihazda bir kez "hazır" olarak eklenir (S().sysSeen: eklenenler; silersen geri gelmez).
   * Ayar bu tarayıcıda: { on, types: { events, places, scenarios, characters } } */
  const SYS_TYPES = [
    { k: 'events', label: '🎬 Kalıp olaylar ve olay grupları', on: true },
    { k: 'places', label: '📍 Mekanlar ve etiketleri', on: true },
    { k: 'scenarios', label: '📜 Senaryolar', on: true },
    { k: 'tags', label: '🏷️ Etiketler (senaryo, olay ve mekan etiketleri)', on: true },
    { k: 'cats', label: '🗂️ Olay kategorileri (sırası, eklediklerin, adları), 📶 dereceler, 📊 parametreler, ⚡ eşik olayları, 🤖 bot sonuçları, 📏 Oluştur kuralları, ⚙️ izin ayarları ve 🕰️ saat', on: true },
    { k: 'charFields', label: '🧩 Karakterlerin ek özellik alanları', on: true },
    { k: 'characters', label: '👤 Karakterler (cihazdan yüklenen fotoğraflar dosyayı büyütür)', on: false }
  ];
  // etiketler: hazır olanlar (js/data/monia.js) dışında eklediğin / kullandığın tüm senaryo ve olay etiketleri
  const sysTags = () => {
    const mo = S().monia || {}, uniq = (list, base) => [...new Set(list)].filter(t => t && !(base || []).includes(t));
    const inFile = (Stories.SYSTEM || {}).tags || {};
    return {
      scenario: uniq([...(inFile.scenario || []), ...(mo.scTagList || []), ...(mo.scenarios || []).flatMap(s => s.tags || [])], (Stories.MONIA || {}).scTags),
      event: uniq([...(inFile.event || []), ...(mo.evTagList || []), ...(mo.events || []).flatMap(e => e.tags || [])], (Stories.MONIA || {}).evTags)
    };
  };
  const sysSource = k => k === 'characters' ? S().characters : k === 'charFields' ? S().charFields || [] : k === 'tags' ? sysTags() : (S().monia || {})[k] || [];
  let sysTimer = null, sysLast = null, sysLocal = null, sysToldOnce = false, sysPulled = false;
  function sysCfg(v) {
    try {
      if (v) localStorage.setItem('amor-stories:system', JSON.stringify(v));
      const c = JSON.parse(localStorage.getItem('amor-stories:system')) || {};
      return { on: !!c.on, types: Object.assign(Object.fromEntries(SYS_TYPES.map(t => [t.k, t.on])), c.types) };
    } catch (e) { return { on: false, types: {} }; }
  }
  // yalnızca yerel sunucu (tools/bot-server.ps1) üzerinden açıldıysa yazılabilir
  async function sysCheck() {
    if (sysLocal !== null) return sysLocal;
    if (!/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return (sysLocal = false);
    try { const r = await fetch('/api/ping', { cache: 'no-store' }); sysLocal = r.ok && (await r.json()).local === true; }
    catch (e) { sysLocal = false; }
    return sysLocal;
  }
  async function sysPush(force) {
    const cfg = sysCfg();
    if ((!cfg.on && !force) || !(await sysCheck())) return false;
    // ilk yazmadan önce dosyadakiler buraya çekilir: burada olmayanlar dosyadan silinmez, kopya da oluşmaz
    if (!sysPulled) await sysPull(true);
    const file = await (await fetch('/api/system', { cache: 'no-store' })).json();
    const out = Object.assign({}, file);
    SYS_TYPES.forEach(t => { if (cfg.types[t.k]) out[t.k] = sysSource(t.k); });
    if (cfg.types.places || cfg.types.tags) out.groups = (S().monia || {}).groups || [];
    if (cfg.types.cats) {
      const mo = S().monia || {};
      out.catEdits = Object.assign({}, file.catEdits || {}, mo.catEdits || {});
      if (mo.catOrder) out.catOrder = mo.catOrder;
      if (mo.levels) out.levels = mo.levels;
      if (mo.params) out.params = mo.params;
      if (mo.triggers) out.triggers = mo.triggers;
      if (mo.clock) out.clock = mo.clock;
      if (mo.bandRules) out.bandRules = mo.bandRules;
      if (mo.botOuts) out.botOuts = mo.botOuts;
      if (mo.crRules) out.crRules = mo.crRules;
      if (mo.permCfg) out.permCfg = mo.permCfg;
      if (mo.sharedOuts) out.sharedOuts = mo.sharedOuts;
    }
    if (cfg.types.events) out.evGroups = (S().monia || {}).evGroups || [];
    const body = JSON.stringify(out, null, 1);
    if (!force && body === sysLast) return false;
    const r = await (await fetch('/api/system', { method: 'POST', body })).json();
    sysLast = body;
    if (r.ok && (force || !sysToldOnce)) { sysToldOnce = true; notify(r.changed ? 'Sisteme kaydedildi (js/data/system.js)' : 'Sistem dosyası zaten güncel', '💾'); }
    return r.ok;
  }
  /* 📥 Birleştirme: başka yerden gelen Monia verisi (system.js ya da başka cihazdan dışa aktarılan dosya) kopya yaratmadan eklenir.
   * Aynı kimlik: prefer 'incoming' ise gelen, 'local' ise buradaki kalır. Kimliği farklı ama içeriği aynıysa (moKey) eklenmez. */
  const MONIA_KEYS = ['cats', 'groups', 'places', 'events', 'evGroups', 'scenarios'];
  function moKey(k, x) {
    const n = lowTr;
    if (k === 'evGroups') return n(x.title);
    if (k === 'charFields') return n(x.label);
    if (k === 'events') return [x.cat || 'mine', n(x.title), n(x.text), (x.mix || []).join('+')].join('|');
    if (k === 'scenarios') return [n(x.title), (x.events || []).map(e => n(e.title)).join('+'), n(x.desc)].join('|');
    if (k === 'characters') return [n(x.name), x.set || ''].join('|');
    return n(x.name || x.label);
  }
  function mergeInto(list, items, k, prefer, r, fix) {
    (items || []).forEach(x0 => {
      if (!x0 || !x0.id) return;
      const x = fix ? fix(x0) : JSON.parse(JSON.stringify(x0));
      const hit = list.find(y => y.id === x.id);
      if (hit) {
        if (prefer === 'incoming' && JSON.stringify(hit) !== JSON.stringify(x)) { Object.keys(hit).forEach(kk => delete hit[kk]); Object.assign(hit, x); r.updated++; }
        else r.same++;
        return;
      }
      if (list.some(y => moKey(k, y) === moKey(k, x))) { r.same++; return; }
      list.push(x); r.added++;
    });
  }
  function mergeMonia(data, prefer, fixScenario) {
    const mo = S().monia = S().monia || {}, r = { added: 0, updated: 0, same: 0 };
    MONIA_KEYS.forEach(k => mergeInto(mo[k] = mo[k] || [], data[k], k, prefer, r, k === 'scenarios' ? fixScenario : null));
    if (data.characters) mergeInto(S().characters, data.characters, 'characters', prefer, r);
    if (data.charFields) mergeInto(S().charFields = S().charFields || [], data.charFields, 'charFields', prefer, r);
    ['levels', 'catOrder', 'params', 'triggers', 'botOuts', 'crRules', 'permCfg', 'sharedOuts', 'clock', 'bandRules'].forEach(k => { if (data[k] && (prefer === 'incoming' || !mo[k])) mo[k] = JSON.parse(JSON.stringify(data[k])); });
    if (data.catEdits) mo.catEdits = prefer === 'incoming' ? Object.assign({}, mo.catEdits, data.catEdits) : Object.assign({}, data.catEdits, mo.catEdits);
    const tg = data.tags || {};
    if (tg.scenario) mo.scTagList = [...new Set([...(mo.scTagList || []), ...tg.scenario])];
    if (tg.event) mo.evTagList = [...new Set([...(mo.evTagList || []), ...tg.event])];
    return r;
  }
  // 🧹 aynı içerikli kopyaları siler (ilk eklenen kalır)
  function dedupeMonia() {
    const mo = S().monia || {};
    let n = 0;
    MONIA_KEYS.forEach(k => {
      const seen = new Set();
      mo[k] = (mo[k] || []).filter(x => { const key = moKey(k, x); if (seen.has(key)) { n++; return false; } seen.add(key); return true; });
    });
    return n;
  }
  // 📥 system.js'teki her şeyi buraya çek (eksikler eklenir; buradaki düzenlemelerin korunur)
  async function sysPull(quiet) {
    if (!(await sysCheck())) return null;
    const file = await (await fetch('/api/system', { cache: 'no-store' })).json();
    const r = mergeMonia(file, 'local');
    sysPulled = true;
    Store.save();
    if (!quiet) notify(`Sistemden çekildi: ${r.added} yeni${r.same ? `, ${r.same} zaten vardı` : ''}`, '📥');
    return r;
  }

  // js/data/system.js'teki hazırlar bu cihaza eklenir (bir kez)
  // Dosyada sonradan değişen bir kayıt (ör. olaya renk / emoji verildi) bu cihazda da güncellenir; ama burada
  // kendin değiştirdiysen seninki kalır. S().sysVer: kayıt -> en son dosyadan gelen halinin özeti.
  const sysHash = x => { const s = JSON.stringify(x); let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 + s.charCodeAt(i)) | 0; return String(h >>> 0); };
  function adoptSystem() {
    const SYS = Stories.SYSTEM || {};
    const seen = S().sysSeen = S().sysSeen || [];   // eski sürüm: sadece "eklendi" bilgisi (özet yok)
    const ver = S().sysVer = S().sysVer || {};
    const mo = S().monia = S().monia || {};
    let changed = false;
    ['cats', 'events', 'evGroups', 'places', 'groups', 'scenarios', 'characters', 'charFields'].forEach(k => {
      const target = k === 'characters' ? S().characters : k === 'charFields' ? (S().charFields = S().charFields || []) : (mo[k] = mo[k] || []);
      (SYS[k] || []).forEach(x => {
        if (!x || !x.id) return;
        const key = `${k}:${x.id}`, h = sysHash(x), before = ver[key];
        if (before === h) return;                        // dosyadaki hali değişmemiş
        const known = before != null || seen.includes(key);
        const i = target.findIndex(y => y.id === x.id);
        if (!known) {
          if (i < 0 && !target.some(y => moKey(k, y) === moKey(k, x))) target.push(JSON.parse(JSON.stringify(x)));
          seen.push(key);
        } else if (i >= 0 && (before == null || sysHash(target[i]) === before)) {
          // dosyadaki hali yenilenmiş, burada elle değiştirilmemiş: güncelle (burada sildiysen geri gelmez)
          target[i] = JSON.parse(JSON.stringify(x));
        }
        ver[key] = h;
        changed = true;
      });
    });
    // 📖 uzun anlatım: kayıtta değişmiş (güncellenmeyen) olaylar da system.js'teki "story"yi alsın
    const byEv = new Map((mo.events || []).map(y => [y.id, y]));
    (SYS.events || []).forEach(x => { const y = x && x.story && byEv.get(x.id); if (y && !y.story) { y.story = x.story; changed = true; } });
    if (changed) Store.save();
  }

  function notify(text, icon = '💜') {
    // 🔔 3.0 bildirim merkezi: son 60 bildirim (sayfasıyla) kaydedilir
    try { const L = JSON.parse(localStorage.getItem('amor-stories:notif') || '[]') || []; L.unshift({ t: String(text), ic: icon, ts: Date.now(), h: location.hash }); localStorage.setItem('amor-stories:notif', JSON.stringify(L.slice(0, 60))); } catch (e) {}
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<span style="font-size:28px">${icon}</span><div class="info"><b>${esc(text)}</b></div>`;
    $('#toasts').appendChild(el);
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 300); }, 2600);
  }

  function sheet(html, cls = '') {
    const wrap = document.createElement('div');
    wrap.className = 'sheet-wrap';
    wrap.innerHTML = `<div class="sheet ${cls}">${html}</div>`;
    wrap.addEventListener('click', e => { if (e.target === wrap) close(); });
    document.body.appendChild(wrap);
    requestAnimationFrame(() => wrap.classList.add('open'));
    function close() { wrap.classList.remove('open'); setTimeout(() => wrap.remove(), 250); }
    return { el: wrap.firstElementChild, close };
  }

  // Fotoğrafı küçültür (localStorage'a sığsın diye). square: ortadan kare kırpar
  function readPhoto(file, max, square) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        let sx = 0, sy = 0, sw = img.width, sh = img.height;
        if (square) { const s = Math.min(sw, sh); sx = (sw - s) / 2; sy = (sh - s) / 2; sw = sh = s; }
        const k = Math.min(1, max / Math.max(sw, sh));
        const cv = document.createElement('canvas');
        cv.width = Math.round(sw * k);
        cv.height = Math.round(sh * k);
        cv.getContext('2d').drawImage(img, sx, sy, sw, sh, 0, 0, cv.width, cv.height);
        URL.revokeObjectURL(url);
        resolve(cv.toDataURL('image/jpeg', .85));
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(); };
      img.src = url;
    });
  }

  /* ---------- Yönlendirme ---------- */
  function parseRoute() {
    const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    const [name = 'home', id, extra] = parts;
    return { name, id, extra };
  }

  function render() {
    // ✨ bir siteye girip çıkarken (veya siteler arası geçişte) Carmen yükleme ekranı
    if (!ui.siteSet) { const ns = netSites(); ui.siteSet = new Set(['booble', 'halloween', ...ns.map(s => s.href.split('/')[1])]); ui.siteInfo = Object.fromEntries(ns.map(s => [s.href.split('/')[1], s])); }
    const rn = parseRoute().name, site = ui.siteSet.has(rn) ? rn : '';
    // 🏷️ siteye girerken yükleme ekranında o sitenin logosu (çıkarken Carmen)
    // ⚡ önce yükleme ekranı belirir (opaklık geçişi .5 sn), sayfa ~320 ms sonra onun arkasında kurulur: dokununca eski sayfa donuk kalmaz.
    // Yükleme ekranı zaten 900 / 1400 ms sürdüğü için toplam süre uzamaz.
    if (ui.lastSite !== undefined && site !== ui.lastSite) {
      const sp = $('#splash'), shown = sp && !sp.classList.contains('hide');
      splashBrand(site); splashWhile(new Promise(res => setTimeout(res, site ? 1400 : 900)), site ? (ui.siteInfo[site] || SITE_EXTRA[site] || {}).url : '');
      ui.lastSite = site;
      const h = location.hash;
      setTimeout(() => { if (location.hash === h) render(); }, shown ? 0 : 320);
      return;
    }
    ui.lastSite = site;
    const r = ui.route = parseRoute();
    if (r.name !== 'figur' && Stories.Fig && Stories.Fig.style && Stories.Fig.style() === 'det') { figStyle(); figAvaCache.clear(); }
    const t = r.name === 'chat' ? threadById(r.id) : null;
    const c = t ? (t.group ? null : byId(t.charId)) : r.id ? byId(r.id) : null;
    ui.chatKeys = null;
    ui.siteNavSwap = null;
    view.onclick = null;
    view.onchange = null;
    const full = ['p', 'chat'].includes(r.name) || (r.name === 'create' && r.id);
    app.classList.toggle('no-nav', !!full);
    document.querySelectorAll('.nav a').forEach(a => a.classList.toggle('active', a.dataset.tab === r.name && !full));
    app.classList.toggle('no-edit', !editOn()); // ✏️ kapalıyken 📖 Monia sekmesi gizli
    document.querySelectorAll('.sheet-wrap, .lightbox').forEach(el => el.remove());
    clearTimeout(playTimer);
    clearTimeout(botTimer);
    window.scrollTo(0, 0);
    // sayfa değişince yumuşak geçiş (aynı sayfanın yeniden çizilmesinde değil)
    if (ui.lastPage !== location.hash) {
      ui.prevPage = ui.lastPage;
      ui.lastPage = location.hash;
      if (!full && r.name !== 'p') ui.chatBack = location.hash;
      // ⚡ yeni sayfanın çocukları yeni öğeler: animasyon kendiliğinden başlar (eski sayfayı zorla yeniden düzenlemeye gerek yok)
      view.classList.add('page-in');
    }
    drawSiteNav(site);
    applySkin(site);

    if ((r.name === 'p' && (!c || c.husb)) || (r.name === 'chat' && !(t && (t.group || c)))) { location.hash = '#/home'; return; }
    // kayıtlı karakterin düzenleme taslağı sayfadan çıkınca bırakılır; yeniden açınca güncel hâli gelir (sohbette değişen Hamile vb.)
    if (['chat', 'p', 'home', 'messages', 'esles', 'tinder', 'bumble'].includes(r.name) && ui.create && ui.create.key !== 'new') ui.create = null;
    syncMusic();
    // 🤖 bot editöründen çıkınca kaydedilen kurallar uygulamaya gelir
    if (ui.lastRoute === 'bot' && r.name !== 'bot') reloadBotRules().then(ok => { if (ok && ui.route.name === 'monia' && ui.route.id === 'sonuc') renderMonia('sonuc'); });
    ui.lastRoute = r.name;
    histPush(location.hash);
    try { questSync(r.name !== 'me'); } catch (e) { console.warn('questSync', e); }
    try { c3Tick(); } catch (e) { console.warn('c3Tick', e); }
    if (r.id) setTimeout(() => { try { if (ui.route === r) c3SiteBadge(r); } catch (e) {} }, 60);
    // 📇 alt menüde Rehber rozeti: okunmamış sohbetler + yeni bildirimler
    try { const nb = $('#navRh'), n = r.name === 'rehber' ? 0 : c3NCount(); if (nb) { nb.hidden = !n; nb.textContent = n > 9 ? '9+' : n; } } catch (e) {}
    drawHelper(false);
    // 🌟 site artısı: özellik sayfaları + Gothic gece kilidi + bant izleyici
    spWatch();
    if (r.id && r.id.startsWith('x-') && SP_PAGES[r.name] && SP_PAGES[r.name][r.id.slice(2)]) return spPage(r.name, r.id.slice(2));
    if (r.name === 'gothic' && !gtAwake() && !ui.gtWake) return spGothicSleep();
    switch (r.name) {
      case 'bot': return renderBot();
      case 'kurallar': return r.id === 'izin' ? renderPermRulesPage() : renderRulesPage();
      case 'deneyler': return renderLabHub();
      case 'ara': return renderSearch();
      case 'rehber': return renderRehber();
      case 'hikaye': return renderStory(r.id);
      case 'ag': return renderNet();
      case 'sahneyap': return renderSceneMaker();
      case 'botsaglik': return renderBotHealth();
      case 'duman': return renderSmokeLab();
      case 'dogrula': return renderCheckLab();
      case 'figur': return renderFigLab();
      case 'deney': return renderBotLab();
      case 'kesinti': return renderFantIntLab();
      case 'durum': return renderStateLab();
      case 'gundem': return renderAgendaLab();
      case 'lezbiyen': return renderLesLab();
      case 'kombo': return renderComboLab();
      case 'sonuc': return renderOutcomeLab();
      case 'sahne': return renderSceneLab();
      case 'kiyafet': return renderClothesLab();
      case 'ilankural': return renderAdRulesLab();
      case 'fansfoto': return renderFansLab();
      case 'fotodeney': return renderPhotoLab();
      case 'esles': case 'tinder': case 'bumble': return renderMatch();
      case 'booble': return renderBooble();
      case 'doodle': return renderDoodle();
      case 'saglik': return renderHealth(r.id);
      case 'deal': return renderDeal(r.id);
      case 'dergi': return renderMag(r.id);
      case 'deephug': return renderDeepHug(r.id);
      case 'hub': return renderHub(r.id);
      case 'station': return renderStation(r.id, r.extra);
      case 'carmen': return renderCarmen(r.id, r.extra);
      case 'gothic': return renderGothic(r.id, r.extra);
      case 'meisove': return renderMeisove(r.id);
      case 'internet': return renderBooble();
      case 'news': return renderNews(r.id);
      case 'haberler': location.replace('#/news'); return;
      case 'olaylar': return renderEvGuide();
      case 'events': return renderEvents(r.id);
      case 'guide': return renderGuide();
      case 'mesajlarim': return renderMeLines();
      case 'halloween': return renderHalloween();
      case 'shop': return renderShop();
      case 'klinik': return renderClinic(r.id, r.extra);
      case 'is': return renderJobs(r.id);
      case 'okul': return renderSchool(r.id);
      case 'sehir': return renderCity();
      case 'impact': return renderImpact();
      case 'gasino': return renderGasino();
      case 'kilise': return renderChurch(r.id);
      case 'ciftlik': return renderFarm(r.id);
      case 'masaj': return renderMassage(r.id);
      case 'dans': return renderBelly(r.id);
      case 'gizli': return renderSecret(r.id);
      case 'amor': return renderAmor();
      case 'itiraf': return renderConfess();
      case 'creative': return renderCreative();
      case 'choise': return renderChoise();
      case 'flix': return renderFlix(r.id, r.extra);
      case 'gram': return renderGram(r.id, r.extra);
      case 'oyun': location.replace('#/home'); return; // 🎮 CarmenPlay kaldırıldı (v1159)
      case 'canli': return renderLive(r.id);
      case 'parti': return renderParty();
      case 'fans': return renderFans(r.id);
      case 'otel': return renderStay(r.id);
      // #/kitap/<kitap>/<bölüm> (eski #/kitap/<bölüm> Carmen Kitabı; dağıtılan kitapçıklar BOOK_OLD ile bölümün yeni yerine)
      case 'kitap':
        if (BOOK_PARTS[r.id]) { const [v, j] = bookPos(r.id, r.extra == null ? null : +r.extra || 0); location.replace(`#/kitap/${v}/${j}`); return; }
        if (BOOK_OLD[r.id]) {
          const oc = BOOK_OLD[r.id][+r.extra || 0], ob = oc && BOOKS.find(b => b.chapters.includes(oc));
          location.replace(ob ? `#/kitap/${ob.id}/${ob.chapters.indexOf(oc)}` : '#/news');
          return;
        }
        if (r.id != null && !isNaN(+r.id)) { location.replace(`#/kitap/carmen/${+r.id}`); return; }
        return renderBook(r.id == null ? 'rehber' : r.id, r.extra == null ? NaN : +r.extra);
      case 'hikayeler': return renderHomeMonia();
      case 'messages': location.replace('#/rehber'); return;
      case 'me': if (r.id) ui.meTab = r.id; return renderMe();
      case 'monia':
        if (!editOn()) { notify('Monia için Ben → ⚙️ Ayarlar → ✏️ Düzenleme modunu aç', '✏️'); ui.meTab = 'ayar'; location.replace('#/me'); return; }
        return renderMonia(r.id, r.extra);
      case 'p': return renderProfile(c);
      case 'chat': return renderChat(c, t);
      // ✨ Oluştur sadece ✏️ Düzenleme modunda (Ben → ⚙️ Ayarlar)
      case 'create':
        if (!editOn()) { notify('Oluştur için Ben → ⚙️ Ayarlar → ✏️ Düzenleme modunu aç', '✏️'); ui.meTab = 'ayar'; location.replace('#/me'); return; }
        return renderCreate(r.id && byId(r.id) ? r.id : null);
      default: return renderHome();
    }
  }

  /* ---------- 🤖 Bot editörü: yerel düzenlemede (yerel-duzenleme.bat) tools/bot-editor.html uygulamanın içinde açılır ---------- */
  async function reloadBotRules() {
    try {
      const r = await fetch('/api/bot-rules', { cache: 'no-store' });
      if (!r.ok) return false;
      Stories.BOT_RULES = await r.json();
      Stories.I18n.add(Stories.Bot.enDict(Stories.BOT_RULES.en));
      return true;
    } catch (e) { return false; }
  }
  function renderBot() {
    view.innerHTML = `<div class="page-pad bot-page">
      ${pageHero('bot', '🤖', 'Bot editörü', [botRules().length + ' kural', 'yerel düzenleme'], '<a class="btn primary sm pg-act" href="#/monia/sonuc">🎲 Sebep-sonuç</a>', { back: '#/me' })}
      ${(S().botMiss || []).length ? `<a class="about card bot-miss" href="#/deney">📭 <b>${S().botMiss.length} eksik cevap</b>: sohbette karakterin anlamadığı mesajlar. En çok tekrarlananlar: ${S().botMiss.slice().sort((a, b) => b.n - a.n).slice(0, 3).map(x => `"${esc(x.t)}" ×${x.n}`).join(', ')} → 🧪 Bot deneyinde gör</a>` : ''}
      <div id="botBody" class="about card">Yerel sunucu kontrol ediliyor…</div></div>`;
    sysCheck().then(ok => {
      const b = $('#botBody');
      if (!b) return;
      if (!ok) { b.innerHTML = '⚪ Bot editörü sadece <b>yerel-duzenleme.bat</b> ile açınca çalışır (kurallar <b>js/data/bot-rules.js</b> dosyasına yazılır).'; return; }
      b.outerHTML = '<iframe class="bot-frame" src="tools/bot-editor.html" title="Bot editörü"></iframe>';
    });
  }

  /* ---------- 🚀 Carmen 3.0: dünya saati, takvim, hava, doğum günleri, Bugün paneli, 🔎 arama, 🎟️ haftalık görevler, 🏅 rozetler ---------- */
  // veri js/data/c3.js (Stories.C3); durum S().user.c3 (hesaba özel), 📚 okunan sayfalar amor-stories:bookread (bu tarayıcı)
  const C3 = Stories.C3 || { SEASONS: [['son', '🍂', 'Sonbahar', [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]]], WX: {}, WX_W: {}, TEMP: {}, WX_SAY: {}, WX_NEWS: {}, WEEKLY: [], BADGES: [], HOME_SECS: [] };
  // 📅 tarih metni uygulamanın dilinde (EN: en-GB, TR: tr-TR)
  const c3Date = (d, o) => d.toLocaleDateString(Stories.I18n && Stories.I18n.lang() === 'en' ? 'en-GB' : 'tr-TR', o || { day: 'numeric', month: 'long' });
  const c3DateW = d => c3Date(d, { day: 'numeric', month: 'long', weekday: 'long' }), c3DateY = d => c3Date(d, { day: 'numeric', month: 'long', year: 'numeric' });
  const c3H = s => +sysHash(s);
  const c3Day = (d = new Date()) => Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5); // yerel gün numarası
  const c3Week = () => Math.floor((c3Day() + 3) / 7); // haftalar pazartesi başlar
  const c3Season = (d = new Date()) => C3.SEASONS.find(s => s[3].includes(d.getMonth())) || C3.SEASONS[0];
  // ⛅ günün havası: mevsimin ağırlıklarından tarihe göre sabit (aynı gün herkes aynı havayı görür)
  function c3Wx(day = c3Day()) {
    const se = c3Season(new Date(day * 864e5 + 12 * 36e5)), W = C3.WX_W[se[0]] || { sun: 1 }, ks = Object.keys(W), tot = ks.reduce((n, k) => n + W[k], 0);
    let r = c3H('wx' + day) % tot, k = ks[0];
    for (const x of ks) { if (r < W[x]) { k = x; break; } r -= W[x]; }
    const [lo, hi] = C3.TEMP[se[0]] || [10, 20], [ic, n] = C3.WX[k] || ['☀️', 'Güneşli'];
    return { k, ic, n, temp: lo + c3H('tp' + day) % (hi - lo + 1) + (k === 'hot' ? 3 : k === 'rain' || k === 'storm' ? -2 : 0) };
  }
  // 🧵 dünya saati: gün / mevsim / hava gerçek tarihten, saat şehirden (Stories.City.clock; şehir hiç açılmadıysa gerçek saat)
  function worldNow() {
    const d = new Date(), ck = Stories.City && Stories.City.clock ? Stories.City.clock() : { gm: d.getHours() * 60 + d.getMinutes(), real: true };
    return { d, day: c3Day(d), min: Math.floor(ck.gm), hm: hhmm(ck.gm), season: c3Season(d), wx: c3Wx(c3Day(d)), real: !!ck.real };
  }
  function c3St() {
    const u = S().user;
    u.c3 = u.c3 || {};
    const D = { start: c3Day(), last: 0, days: 0, wx: {}, zones: {}, nZone: 0, shifts: {}, nShift: 0, bd: {}, nBd: 0, wk: null, weeks: 0, search: 0 };
    for (const k in D) if (u.c3[k] == null) u.c3[k] = D[k];
    return u.c3;
  }
  // 🎂 doğum günü: c.bday ("A-G") yoksa karaktere göre sabit bir gün
  const BD_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const bdayOf = c => { if (/^\d{1,2}-\d{1,2}$/.test(c.bday || '')) return c.bday.split('-').map(Number); const m = 1 + cmNum(c, 'bdm', 12); return [m, 1 + cmNum(c, 'bdd', BD_DAYS[m - 1])]; };
  const bdayTxt = c => { const [m, d] = bdayOf(c); return c3Date(new Date(2000, m - 1, d)); };
  const bdayIn = c => { const [m, d] = bdayOf(c), n = new Date(); n.setHours(0, 0, 0, 0); const t = new Date(n.getFullYear(), m - 1, d); if (t < n) t.setFullYear(t.getFullYear() + 1); return Math.round((t - n) / 864e5); };
  // yaş büyüyünce 🎂 Age özelliği aralığına uymuyorsa sıradaki aralığa geçer
  function c3AgeTrait(c) {
    const cur = cmTrait(c, 'Age'), a = +c.age;
    if (!cur || !AGE_R[cur] || (a >= AGE_R[cur][0] && (a <= AGE_R[cur][1] || cur === '36+'))) return;
    const nx = Object.keys(AGE_R).find(k => a >= AGE_R[k][0] && a <= AGE_R[k][1]) || '36+';
    c.traits = c.traits.map(t => t.startsWith('Age:') ? `Age: ${nx}` : t);
  }
  // 📅 günde bir kez (render): gün sayacı, görülen hava, doğum günleri (yaş +1), haftalık görevler
  function c3Tick() {
    const u = S().user;
    if (!u || !u.name) return;
    const st = c3St(), day = c3Day();
    if (st.last === day) return;
    st.last = day; st.days++;
    st.wx[c3Wx(day).k] = 1;
    const d = new Date(), y = d.getFullYear();
    chars().forEach(c => {
      const [m, dd] = bdayOf(c);
      if (c.husb || m !== d.getMonth() + 1 || dd !== d.getDate() || st.bd[c.id] === y) return;
      st.bd[c.id] = y; st.nBd++;
      const a = parseInt(c.age, 10), grow = a >= 18 && a < 99;
      if (grow) { c.age = typeof c.age === 'number' ? a + 1 : String(a + 1); c3AgeTrait(c); }
      notify(grow ? `🎂 Bugün ${c.name.split(' ')[0]}'in doğum günü · artık ${a + 1} yaşında` : `🎂 Bugün ${c.name.split(' ')[0]}'in doğum günü`, '🎂');
    });
    c3WeekSync();
    save();
  }
  // 📚 okunan kitap sayfaları (bu tarayıcıda): { cilt: [sayfa…] }
  function c3Read(vol, j) {
    let s = {};
    try { s = JSON.parse(localStorage.getItem('amor-stories:bookread') || '{}') || {}; } catch (e) {}
    if (vol != null && !(s[vol] = s[vol] || []).includes(j)) { s[vol].push(j); try { localStorage.setItem('amor-stories:bookread', JSON.stringify(s)); } catch (e) {} }
    return { s, n: Object.values(s).reduce((n, a) => n + a.length, 0) };
  }
  // 🎟️ haftalık görevler: her pazartesi tarihe göre 3 görev; ilerleme = ölçünün hafta başından beri artışı
  function c3Metric(m) {
    const st = c3St(), sites = netSites();
    if (m === 'msg') return threads().reduce((n, t) => n + msgsOf(t).filter(x => x.from === 'me').length, 0);
    if (m === 'ev') return questCtx().evN;
    if (m === 'site') return Object.entries(meHist().sites).filter(([k]) => sites.some(s => s.href === '#/' + k)).reduce((n, [, v]) => n + v, 0);
    if (m === 'shift') return st.nShift;
    if (m === 'page') return c3Read().n;
    if (m === 'zone') return st.nZone;
    if (m === 'meet') return threads().filter(t => t.city).length;
    if (m === 'char') return chars().length;
    return 0;
  }
  function c3WeekSync() {
    const st = c3St(), w = c3Week();
    if (st.wk && st.wk.w === w) return st.wk;
    const ids = C3.WEEKLY.slice().sort((a, b) => c3H(a[0] + w) - c3H(b[0] + w)).slice(0, 3).map(x => x[0]);
    st.wk = { w, ids, base: Object.fromEntries(ids.map(id => [id, c3Metric(C3.WEEKLY.find(x => x[0] === id)[4])])), paid: {} };
    save();
    return st.wk;
  }
  const c3WeekRows = () => { const wk = c3WeekSync(); return wk.ids.map(id => C3.WEEKLY.find(x => x[0] === id)).filter(Boolean).map(([id, ic, t, d, m, n, pay]) => {
    const cur = Math.max(0, Math.min(n, c3Metric(m) - (wk.base[id] || 0))); return { id, ic, t, d, n, pay, cur, done: cur >= n, paid: !!wk.paid[id] }; }); };
  function c3WeekPay(id) {
    const st = c3St(), wk = c3WeekSync(), rows = c3WeekRows(), q = rows.find(r => r.id === id && r.done && !r.paid);
    if (!q) return;
    wk.paid[id] = 1;
    bankAdd(q.pay, `🎟️ Haftalık görev: ${q.t}`);
    notify(`+${q.pay.toLocaleString('tr-TR')}₺ · haftalık görev`, '🎟️');
    if (rows.every(r => r.paid || r.id === id) && !wk.star) { wk.star = 1; st.weeks++; notify('🎟️ Haftanın 3 görevini de bitirdin · 🏅 Haftanın yıldızı', '🏅'); }
    save();
  }
  const c3Stats = () => { const st = c3St(); return { days: st.days, wx: Object.keys(st.wx).length, zones: Object.keys(st.zones).length, shifts: st.nShift, bdays: st.nBd, pages: c3Read().n, weeks: st.weeks, search: st.search }; };
  // 🏙️ şehirden gelenler: semt değişti / vardiya
  function c3Zone(z) { const st = c3St(); st.zones[z] = 1; st.nZone++; save(); }
  function c3Shift(k, pay, name) {
    const st = c3St(), day = c3Day(), key = day + ':' + k;
    if (st.shifts[key]) { notify(`Bugün ${name} vardiyanı yaptın, yarın gel`, '💼'); return false; }
    Object.keys(st.shifts).forEach(x => { if (+x.split(':')[0] < day) delete st.shifts[x]; });
    st.shifts[key] = 1; st.nShift++;
    bankAdd(pay, `💼 Vardiya: ${name}`);
    notify(`+${pay.toLocaleString('tr-TR')}₺ · ${name} vardiyası bitti (4 saat)`, '💼');
    return true;
  }
  // 🏠 ana sayfa bölümlerini gizle (⚙️, bu tarayıcıda)
  const homeHide = v => { try { if (v) localStorage.setItem('amor-stories:homehide', JSON.stringify(v)); return JSON.parse(localStorage.getItem('amor-stories:homehide') || '{}') || {}; } catch (e) { return v || {}; } };
  function homeEditSheet() {
    const h = homeHide();
    const sh = sheet(`<div class="sheet-grip"></div><h3>⚙️ Ana sayfayı düzenle</h3><p class="about">Görmek istemediğin bölümleri kapat. Ayar bu tarayıcıda kalır.</p>
      ${C3.HOME_SECS.map(([k, n]) => `<label class="flt-row"><span><b>${esc(n)}</b></span><input type="checkbox" data-hsec="${k}"${h[k] ? '' : ' checked'}></label>`).join('')}
      <button type="button" class="btn primary block" data-hdone style="margin-top:12px">Tamam</button>`, 'light');
    sh.el.onchange = e => { const b = e.target.closest('[data-hsec]'); if (!b) return; const v = homeHide(); v[b.dataset.hsec] = !b.checked; homeHide(v); };
    sh.el.onclick = e => { if (e.target.closest('[data-hdone]')) { sh.close(); renderHome(); } };
  }
  // 📅 ana sayfanın 3.0 parçaları (v1154): ince Bugün başlığı + şerit, 💬 Kaldığın yerden, 💡 öneriler (3 büyük kart), ☀️ Günün kızı (gündüz; gece 🌙 Gecenin kızı renderHome'da)
  const C3_HOME_CSS = `<style>
      .c3-head { margin: 10px 0 2px; display: flex; flex-direction: column; gap: 6px; }
      .c3-t-head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 8px; font-size: 13px; }
      .c3-t-head b { font-size: 15px; }
      .c3-t-head small, .c3-sug small, .c3-ct small { color: var(--muted); }
      .c3-chips, .c3-conts, .c3-media { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; padding-bottom: 4px; scroll-snap-type: x proximity; }
      .c3-chips::-webkit-scrollbar, .c3-conts::-webkit-scrollbar, .c3-media::-webkit-scrollbar { display: none; }
      .c3-media + .c3-media { margin-top: 10px; }
      .c3-media.c3-m2 { display: grid; grid-template-columns: 1fr 1fr; overflow: visible; }
      .c3-media.c3-m2 > .c3-m { width: auto; min-width: 0; }
      .c3-chips > * { flex: none; padding: 5px 10px; border-radius: 999px; background: var(--chip); border: 1px solid var(--line); font-size: 12px; color: inherit; text-decoration: none; white-space: nowrap; }
      .c3-chips .on { border-color: #ff4d8d; }
      .c3-ct { flex: none; width: 92px; scroll-snap-align: start; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 10px 6px; border-radius: 14px; background: var(--chip); border: 1px solid var(--line); color: inherit; text-decoration: none; text-align: center; position: relative; }
      .c3-ct b { font-size: 13px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .c3-ct small { font-size: 11px; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .c3-ct.dim { opacity: .65; }
      .c3-ct .c3-dot { position: absolute; top: 8px; right: 10px; width: 10px; height: 10px; border-radius: 50%; background: #2f8cff; box-shadow: 0 0 0 2px var(--card, #fff); }
      .c3-ct .c3-tag { position: absolute; top: 6px; left: 8px; font-size: 13px; }
      .c3-ct.more { justify-content: center; font-weight: 800; }
      .c3-sugs { display: grid; grid-template-columns: 1fr; gap: 8px; margin: 0 12px; }
      @media (min-width: 768px) { .c3-sugs { grid-template-columns: repeat(3, 1fr); max-width: 916px; margin: 0 auto; } }
      .c3-sug { --tc: #ff4d8d; display: flex; align-items: center; gap: 12px; padding: 12px 12px 12px 14px; border-radius: 14px; background: color-mix(in srgb, var(--tc) 8%, var(--chip)); border: 1px solid color-mix(in srgb, var(--tc) 25%, var(--line)); border-left: 4px solid var(--tc); color: inherit; text-decoration: none; min-width: 0; transition: transform .12s; }
      .c3-sug:active { transform: scale(.98); }
      .c3-sug.t-gd { --tc: #f5a623; } .c3-sug.t-pr { --tc: #9b5cff; } .c3-sug.t-bl { --tc: #2f8cff; } .c3-sug.t-gr { --tc: #22b573; } .c3-sug.t-or { --tc: #ff7a2f; }
      .c3-sug > i { font-style: normal; font-size: 22px; flex: none; width: 42px; height: 42px; border-radius: 50%; display: grid; place-items: center; background: color-mix(in srgb, var(--tc) 18%, transparent); }
      .c3-sug span { display: flex; flex-direction: column; min-width: 0; flex: 1; gap: 2px; }
      .c3-sug b { font-size: 14px; overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
      .c3-sug small { font-size: 12px; overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
      .c3-sug::after { content: '›'; flex: none; font-size: 22px; font-weight: 700; color: var(--tc); opacity: .8; }
      .c3-spot { display: flex; position: relative; min-height: 190px; border-radius: 16px; overflow: hidden; background: var(--mtbg); color: #fff; text-decoration: none; margin: 8px 0; }
      .c3-spot img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
      .c3-spot::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0) 30%, rgba(0,0,0,.75)); }
      .c3-spot > span { position: relative; z-index: 1; align-self: flex-end; padding: 14px 16px; display: flex; flex-direction: column; gap: 3px; }
      .c3-spot small { opacity: .9; font-size: 12px; } .c3-spot b { font-size: 20px; } .c3-spot i { font-style: normal; font-size: 14px; }
      .c3-spot em { font-style: normal; font-size: 11px; opacity: .8; margin-top: 4px; }
      .c3-m { flex: none; width: 150px; scroll-snap-align: start; border-radius: 14px; overflow: hidden; background: var(--chip); border: 1px solid var(--line); color: inherit; text-decoration: none; display: flex; flex-direction: column; position: relative; }
      .c3-m.c3-mn { padding: 12px; gap: 6px; width: 210px; }
      .c3-m.c3-mn > span:first-child { font-size: 26px; }
      .c3-m.c3-mn b { font-size: 13px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
      .c3-m.c3-mn small { color: var(--muted); font-size: 12px; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
      .c3-m em { position: absolute; top: 8px; right: 8px; font-style: normal; font-size: 10px; font-weight: 800; padding: 2px 6px; border-radius: 6px; background: #ff2d55; color: #fff; z-index: 2; }
      .c3-m.c3-mg { width: 130px; } .c3-m.c3-mg > * { width: 100%; }
      .c3-m.c3-mf { width: 170px; min-height: 230px; background: var(--mtbg); color: #fff; justify-content: flex-end; }
      .c3-m.c3-mf img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
      .c3-m.c3-mf::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,.1), rgba(0,0,0,.8)); }
      .c3-m.c3-mf > span { position: relative; z-index: 1; padding: 10px; display: flex; flex-direction: column; gap: 2px; }
      .c3-m.c3-mf small { font-size: 10px; letter-spacing: .08em; color: #e50914; font-weight: 900; } .c3-m.c3-mf b { font-size: 14px; } .c3-m.c3-mf i { font-style: normal; font-size: 11px; opacity: .85; }
      .home.hl-t-sabah { background-image: linear-gradient(180deg, rgba(255, 196, 120, .22), transparent 360px); }
      .home.hl-t-gun { background-image: linear-gradient(180deg, rgba(120, 190, 255, .16), transparent 360px); }
      .home.hl-t-aksam { background-image: linear-gradient(180deg, rgba(255, 120, 90, .2), transparent 360px); }
      .home.hl-t-gece { background-image: linear-gradient(180deg, rgba(60, 50, 140, .28), transparent 360px); }
      .c3-new { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 12px; background: linear-gradient(135deg, #6a1b9a, #ff4d8d); color: #fff; }
      .c3-new a { color: #fff; font-weight: 800; flex: 1; text-decoration: none; }
      .c3-new button { background: none; border: 0; color: #fff; font-size: 16px; cursor: pointer; }
    </style>`;
  // 📅 ince başlık: tarih · hava · şehir saati · gün + şerit (manşet, doğum günleri, şehrin programı) + 🚀 karşılama bandı
  function c3Head() {
    const W = worldNow(), st = c3St(), cs = chars().filter(c => !c.husb), h = Math.floor(W.min / 60) % 24, fn = c => esc(c.name.split(' ')[0]);
    const bd = cs.map(c => [c, bdayIn(c)]).filter(x => x[1] <= 7).sort((a, b) => a[1] - b[1]).slice(0, 3);
    const evs = Stories.City && Stories.City.today ? Stories.City.today() : [], on = e => (h >= e.h[0] && h < e.h[1]) || (h + 24 >= e.h[0] && h + 24 < e.h[1]), hh2 = x => String(x % 24).padStart(2, '0') + ':00';
    let seen = false; try { seen = !!localStorage.getItem('amor-stories:c3seen'); } catch (e) {}
    return `<div class="c3-head">
        ${seen ? '' : '<div class="c3-new"><a href="#/kitap/carmen3/2">🚀 Carmen 3.0 geldi! Yenilikleri Carmen 3.0 Kitabı\'nda oku ›</a><button type="button" data-c3x aria-label="Kapat">✕</button></div>'}
        <div class="c3-t-head"><b>📅 ${c3DateW(W.d)}</b><small>${W.wx.ic} ${esc(W.wx.n)} ${W.wx.temp}° · 🏙️ ${W.hm}</small><small>· Carmen'de ${Math.max(1, st.days)}. günün</small></div>
        <div class="c3-chips"><span>📰 ${esc(C3.WX_NEWS[W.wx.k] || '')}</span>${bd.map(([c, n]) => `<a href="#/p/${c.id}"${n ? '' : ' class="on"'}>🎂 ${fn(c)} · ${n ? `${n} gün sonra` : 'bugün'}</a>`).join('')}${evs.map(e => `<a href="#/sehir"${on(e) ? ' class="on"' : ''}>${e.ic} ${hh2(e.h[0])} ${esc(e.n)}${on(e) ? ' 🔴' : ''}</a>`).join('')}</div>
      </div>`;
  }
  // 💬 Kaldığın yerden: son 8 sohbet (🔵 okunmamış, 👀 izleme sohbetleri soluk) + 📇 Rehber
  function c3Cont() {
    const act = threads().filter(t => msgsOf(t).length).sort((a, b) => activity(b) - activity(a)).slice(0, 8);
    if (!act.length) return '';
    return `<div class="hl-sec"><h3>💬 Kaldığın yerden</h3><a href="#/rehber">Rehber ›</a></div>
      <div class="c3-conts">${act.map(t => { const mb = membersOf(t), c = mb[0] || GHOST, m = lastOf(t), w = c3Watch(t);
        const nm = t.group ? String(t.title || 'Grup').replace(/^\S+\s/, '') : c.name.split(' ')[0];
        return `<a class="c3-ct${w ? ' dim' : ''}" href="#/chat/${t.id}">${w ? '<span class="c3-tag">👀</span>' : t.group ? '<span class="c3-tag">👥</span>' : ''}${!w && c3Unread(t) ? '<span class="c3-dot"></span>' : ''}
          ${avatar(c, 56)}<b>${esc(nm)}</b><small>${m ? esc(String(preview(m) || '').slice(0, 40)) : ''}</small><small>${m ? fmtTime(m.ts) : ''}</small></a>`; }).join('')}
        <a class="c3-ct more" href="#/rehber">📇<b>Rehber</b><small>herkes</small></a></div>`;
  }
  // 💡 Şimdi ne yapsam? (en fazla 3 büyük kart; sohbetler 💬 Kaldığın yerden şeridinde olduğu için burada yok)
  function c3Sugs() {
    const W = worldNow(), cs = chars().filter(c => !c.husb), h = Math.floor(W.min / 60) % 24, sug = [];
    const evs = Stories.City && Stories.City.today ? Stories.City.today() : [], on = e => (h >= e.h[0] && h < e.h[1]) || (h + 24 >= e.h[0] && h + 24 < e.h[1]), hh2 = x => String(x % 24).padStart(2, '0') + ':00';
    try { const hq = hkTracked(), hs = hq && hkStepOf(hq); if (hq) sug.push(['📜', `Hikâye: ${hq.ic} ${hq.t}`, hs && hs.go ? `🗺️ ${hs.t}` : '💬 Sahneye dön', '#/hikaye/go']); } catch (e) {}
    if (!cs.length) sug.push(['💘', 'Biriyle eşleş', 'CarmenTinder\'da sağa kaydır, ilk mesajı o atar', '#/tinder']);
    cs.filter(c => !bdayIn(c)).forEach(c => { const t = currentThread(c); sug.push(['🎂', `Bugün ${c.name.split(' ')[0]}'in doğum günü`, 'Ona bir mesaj at', t ? `#/chat/${t.id}` : `#/p/${c.id}`]); });
    const epc = cs.find(c => c.ep && c.ep.id), E = epc && (Stories.EPISODES || []).find(e => e.id === epc.ep.id);
    if (E) sug.push(['📖', `${E.icon} ${E.name} sürüyor`, `${epc.name.split(' ')[0]} ile · ${Math.min((epc.ep.i || 0) + 1, E.scenes.length)}/${E.scenes.length}. sahne`, currentThread(epc) ? `#/chat/${currentThread(epc).id}` : `#/p/${epc.id}`]);
    const got = S().user.quests || {}, unpaid = QUESTS.filter(q => got[q.id] && !got[q.id].paid).length;
    const wr = c3WeekRows(), wOpen = wr.find(r => !r.done), wPay = wr.find(r => r.done && !r.paid);
    if (unpaid || wPay) sug.push(['🎁', 'Görev ödülün seni bekliyor', 'Ben → 🗺️ Görevler', '#/me/gorev']);
    else if (wOpen) sug.push(['🎟️', `Haftalık: ${wOpen.t}`, `${wOpen.d} · ${wOpen.cur}/${wOpen.n}`, '#/me/gorev']);
    const en = evs.find(on), enx = evs.find(e => e.h[0] > h);
    if (en) sug.push(['🎉', `Şehirde şimdi: ${en.ic} ${en.n}`, 'tavlama şansı yüksek', '#/sehir']);
    else if (enx) sug.push(['🗓️', `${hh2(enx.h[0])} · ${enx.ic} ${enx.n}`, 'bugün şehirde', '#/sehir']);
    if (sug.length < 3 && cs.length) { const de = c3DayEvent(); if (de) sug.push(['🎲', `Günün olayı: ${de.title}`, String(de.desc || '').slice(0, 70), 'ev:' + de.id]); }
    if (sug.length < 3) { const x = questCtx(), q = QUESTS.find(q => !got[q.id] && q.need.every(n => got[n])); if (q) { const [a, b] = q.c(x); sug.push(['🗺️', `Görev: ${q.t}`, `${q.d} · ${Math.min(a, b)}/${b}`, q.go || '#/me/gorev']); } }
    // 🧭 v1324 keşif: hiç uğramadığın bir site (gün boyu aynı)
    if (sug.length < 3) { const un = c3Unseen(); if (un.length) { const x = un[c3H('un' + W.day) % un.length]; sug.push(['🧭', `Henüz uğramadın: ${siteName(x)}`, String(x.desc || '').slice(0, 70), x.href]); } }
    if (!sug.length) return '';
    const tone = { '🎁': 'gd', '🎟️': 'gd', '🎉': 'pr', '🗓️': 'pr', '📖': 'bl', '📜': 'bl', '🗺️': 'gr', '🎲': 'or', '🧭': 'gr' };
    return `<div class="hl-sec"><h3>💡 Şimdi ne yapsam?</h3></div><div class="c3-sugs">${sug.slice(0, 3).map(([ic, t, s, href]) => `<a class="c3-sug${tone[ic] ? ' t-' + tone[ic] : ''}" ${href.startsWith('ev:') ? `href="#/home" data-c3ev="${esc(href.slice(3))}"` : `href="${esc(href)}"`}><i>${ic}</i><span><b>${esc(t)}</b>${s ? `<small>${esc(s)}</small>` : ''}</span></a>`).join('')}</div>`;
  }
  // ☀️ Günün kızı (gündüz vitrini): büyük fotoğraf, havaya göre cümlesi, altında gecenin sloganı
  function c3Spot(slogan) {
    const W = worldNow(), all = cmAll(), gk = all.length ? all[c3H('gk' + W.day) % all.length] : null, says = C3.WX_SAY[W.wx.k] || [''];
    if (!gk) return '';
    return `<a class="c3-spot" href="${byId(gk.id) ? `#/p/${esc(gk.id)}` : `#/carmen/${esc(gk.id)}`}" style="--mtbg:${esc(grad(gk))}">${gk.photo ? `<img src="${esc(gk.photo)}" alt="" loading="lazy" onerror="this.remove()">` : ''}
      <span><small>☀️ Günün kızı · ${W.wx.ic} ${W.wx.temp}°</small><b>${esc(gk.name || 'İsimsiz')}${gk.age ? `, ${esc(gk.age)}` : ''}</b><i>“${esc(says[c3H('gs' + W.day) % says.length])}”</i>${slogan ? `<em>🔞 ${esc(slogan)}</em>` : ''}</span></a>`;
  }
  const c3Night = () => { const h = Math.floor(worldNow().min / 60) % 24; return h >= 20 || h < 6; };
  // 🕰️ saate göre ana sayfa (şehir saati): sabah öneriler ve haberler önde, gece 🌙 Gecenin kızı önde
  const c3Part = () => { const h = Math.floor(worldNow().min / 60) % 24; return h >= 6 && h < 11 ? 'sabah' : h >= 11 && h < 17 ? 'gun' : h >= 17 && h < 20 ? 'aksam' : 'gece'; };
  const C3_ORDER = { sabah: ['c3', 'sug', 'cont', 'media', 'spot', 'meet'], gun: ['c3', 'cont', 'sug', 'spot', 'meet', 'media'], aksam: ['c3', 'cont', 'spot', 'sug', 'meet', 'media'], gece: ['c3', 'spot', 'cont', 'sug', 'meet', 'media'] };
  const C3_HELLO = { sabah: '☀️ Günaydın', gun: '🌤️ İyi günler', aksam: '🌇 İyi akşamlar', gece: '🌙 İyi geceler' };
  // 📰📖🍿 tek şerit: son 2 haber + bu ayın 2 dergisi + filmler
  function c3Media() {
    const news = [], mags = [], flix = [];
    try { const nw = newsUnseen(); HOME_NEWS.slice(0, 2).forEach(([ic, t, d], i) => news.push(`<a class="c3-m c3-mn" href="#/news/${newsNo(i)}"><span>${ic}</span>${i < nw ? '<em>Yeni</em>' : ''}<b>${esc(t)}</b><small>${esc(d)}</small></a>`)); } catch (e) {}
    let mg = '';
    try { const T = MG().titles, st = mgState(); if (T.length && cmAll().some(c => c.photo)) { mg = MG_CSS; mgSort('home:' + new Date().toDateString(), T).sort((a, b) => !!st.read[mgIssues(a)[0].id] - !!st.read[mgIssues(b)[0].id]).slice(0, 2).forEach(m => mags.push(`<div class="c3-m c3-mg">${mgCov(mgIssues(m)[0], false, st)}</div>`)); } } catch (e) {}
    try { const st = fxState(); FX_TITLES.slice(0, 2).forEach(x => { const c = fxCast(x), seen = (st.seen[x.id] || []).length; flix.push(`<a class="c3-m c3-mf" href="#/flix/${x.id}" style="--mtbg:${esc(c.her ? grad(c.her) : 'linear-gradient(135deg,#e50914,#300)')}">${c.her && c.her.photo ? `<img src="${esc(c.her.photo)}" alt="" loading="lazy" onerror="this.remove()">` : ''}${seen ? '' : '<em>Yeni</em>'}<span><small>CARMENFLIX</small><b>${esc(x.t)}</b><i>▶ ${seen ? 'Tekrar izle' : 'Şimdi izle'}</i></span></a>`); }); } catch (e) {}
    const rows = [[news, ''], [mags, ' c3-m2'], [flix, ' c3-m2']].filter(r => r[0].length);
    if (!rows.length) return '';
    return `${mg}<div class="hl-sec"><h3>📰 Haber · 📖 Dergi · 🍿 Flix</h3><a href="#/news">Haberler ›</a></div>${rows.map(([r, k]) => `<div class="c3-media${k}">${r.join('')}</div>`).join('')}`;
  }
  /* 🔎 Global arama (#/ara): karakterler, ilanlar, olaylar, sahneler, bölümler, siteler, kitap sayfaları ve deneyler tek kutuda (Türkçe harfsiz de bulur) */
  function renderSearch() {
    const st = c3St();
    view.innerHTML = `<div class="page-pad narrow">${pageHero('ara', '🔎', 'Arama', ['karakter', 'olay', 'sahne', 'site', 'kitap'], '', { back: ui.prevPage || '#/home' })}
      <form class="bk-search" id="c3F" style="margin-top:12px;display:flex;gap:8px"><input id="c3Q" type="search" placeholder="🔎 Karakter, olay, sahne, site, kitap sayfası…" autocomplete="off" value="${esc(ui.c3Q || '')}" style="flex:1;min-width:0"><button class="btn" type="submit">🔎 Arat</button></form>
      <div id="c3Res"></div></div>`;
    const q = $('#c3Q'), res = $('#c3Res'), f = evbFold, evs = allEvents();
    const groupsOf = s => {
      const has = (...xs) => xs.some(x => f(x).includes(s)), G = [];
      const add = (h, rows) => { if (rows.length) G.push([h, rows, rows.length]); };
      add('👩 Karakterlerin', chars().filter(c => !c.husb && has(c.name, c.job || '', c.city || '')).map(c => [`#/p/${c.id}`, avatar(c, 32), c.name, [c.age, c.city, c.job].filter(Boolean).join(' · ')]));
      add('🌹 İlanlar', cmAds().filter(c => has(c.name, c.city || '')).map(c => [`#/carmen/${c.id}`, avatar(c, 32), c.name, [c.age, c.city].filter(Boolean).join(' · ')]));
      add('📜 Olaylar', evs.filter(e => has(e.title, e.desc || '')).map(e => [`ev:${e.id}`, '<i>' + evEmo(e) + '</i>', e.title, e.desc || '']));
      add('🎬 Sahneler', (Stories.SCENES || []).filter(c => has(c.name || '', c.desc || '')).map(c => [`#/events/sahne-${c.id}`, `<i>${c.icon || '🎬'}</i>`, c.name, c.desc || '']));
      add('📖 Bölümler', (Stories.EPISODES || []).filter(c => has(c.name || '', c.desc || '')).map(c => [`#/events/bolum-${c.id}`, `<i>${c.icon || '📖'}</i>`, c.name, c.desc || '']));
      add('🌐 Siteler', netSites().filter(x => has(x.logo.replace(/<[^>]+>/g, ''), x.desc || '')).map(x => [x.href, `<i>${x.ic}</i>`, x.logo.replace(/<[^>]+>/g, ''), x.desc || '']));
      add('📚 Kitap sayfaları', BOOKS.flatMap(b => b.chapters.map((c, j) => [b, c, j])).filter(([, c]) => !c.toc && has(c.title, c.sub || '')).map(([b, c, j]) => [`#/kitap/${b.id}/${j}`, `<i>${c.icon}</i>`, c.title, `${b.icon} ${b.title} · s. ${j + 1}`]));
      add('🧪 Deneyler', LABS.filter(l => has(l[2], l[4])).map(l => [`#/${l[0]}`, `<i>${l[1]}</i>`, l[2], l[4]]));
      return G;
    };
    const draw = () => {
      const s = f(q.value.trim());
      ui.c3Q = q.value;
      if (s.length < 2) { res.innerHTML = '<div class="about card" style="margin-top:12px">En az 2 harf yaz. Karakter adı, olay (ör. Doggy), sahne, site (ör. Fans), kitap sayfası ya da deney bulunur.</div>'; return; }
      if (!st.search) { st.search = 1; save(); }
      const G = groupsOf(s);
      res.innerHTML = G.length ? G.map(([h, rows, n]) => `<div class="sec-title">${h} <small>· ${n}</small></div><div class="card" style="padding:4px 8px">${rows.map(([href, ic, t, sub]) => `<a class="me-hist c3-hit" ${href.startsWith('ev:') ? `href="#/ara" data-c3ev="${esc(href.slice(3))}"` : `href="${esc(href)}"`}>${ic}<span><b>${esc(t)}</b>${sub ? `<small>${esc(String(sub).slice(0, 90))}</small>` : ''}</span></a>`).join('')}</div>`).join('')
        : '<div class="about card" style="margin-top:12px">Bulunamadı</div>';
    };
    $('#c3F').onsubmit = e => { e.preventDefault(); q.blur(); draw(); };
    res.onclick = e => { const b = e.target.closest('[data-c3ev]'); if (!b) return; e.preventDefault(); const ev = evs.find(x => x.id === b.dataset.c3ev); if (ev) evWin(ev); };
    if (ui.c3Q) draw();
    else res.innerHTML = '<div class="about card" style="margin-top:12px">Aramak istediğini yaz ve 🔎 Arat\'a bas.</div>';
    q.focus();
  }
  // 🌟 profil → Özet (düzenleme modu kapalıyken de): doğum günü, tanışıklık, ilkler, en çok yaşananlar, yerler, süren bölüm
  function c3ProfSum(c) {
    const A = anOf(c), days = Math.max(1, Math.round((Date.now() - A.start) / 864e5)), n = bdayIn(c), d0 = new Date(A.start);
    const ilk = Object.entries(A.ilk || {}).sort((a, b) => a[1].at - b[1].at), say = Object.entries(A.say || {}).sort((a, b) => b[1] - a[1]).slice(0, 5), yer = Object.entries(A.yer || {}).sort((a, b) => b[1] - a[1]).slice(0, 3);
    const E = c.ep && (Stories.EPISODES || []).find(e => e.id === c.ep.id), done = (c.eps || []).length;
    const row = (ic, t, s) => `<div class="me-hist"><span><b>${ic} ${t}</b>${s ? `<small>${s}</small>` : ''}</span></div>`;
    const a = c3ArcSync(c), wh = c3Where(c), D = c3DreamOf(c), dp = D ? D.st.p : 0;
    return `<div class="card" style="margin-top:8px">
        ${row(a.ic, `İlişkiniz: ${esc(a.n)}${a.kriz ? ' · 💔 kırgın' : ''}`, a.next ? `Sıradaki ${esc(a.next)}` : 'En derin aşamadasınız')}
        ${wh ? row('📍', `Şu an: ${esc(wh)}`, 'şehir saatine göre') : ''}
        ${D ? `<div class="me-hist"><span style="flex:1"><b>${D.ic} Hayali: ${esc(D.t)}</b><small>${D.st.done ? '✨ Gerçekleşti!' : `%${dp} · destek ${Math.max(200, Math.round(D.cost / 5)).toLocaleString('tr-TR')}₺`}</small>
          <span class="qs-bar" style="display:block;height:6px;border-radius:3px;background:var(--chip);overflow:hidden;margin-top:4px"><span style="display:block;height:100%;width:${dp}%;background:linear-gradient(90deg,#7b1fa2,#ff4d8d)"></span></span></span>${D.st.done ? '' : `<button type="button" class="btn ghost sm" data-c3dream="${esc(c.id)}">💝 Destekle</button>`}</div>` : ''}
        <div class="me-hist"><span><b>🌐 Siteleri</b>${c3SiteRow(c)}</span></div>
        ${row('🎂', `Doğum günü: ${bdayTxt(c)}`, n ? `${n} gün sonra` : '🎉 Bugün!')}
        ${msgCount(c) ? row('🗓️', `${c3DateY(d0)} tarihinde tanıştınız`, `${days} gün · ${msgCount(c)} mesaj`) : row('🌱', 'Henüz tanışmadınız', 'İlk mesajı yaz, hikâyeniz başlasın')}
        ${E ? row('📖', `${esc(E.icon)} ${esc(E.name)} sürüyor`, `${Math.min((c.ep.i || 0) + 1, E.scenes.length)}/${E.scenes.length}. sahne`) : ''}${done ? row('🏁', `${done} bölüm bitirdiniz`, '') : ''}
        ${ilk.length ? `<div class="sec-title">✨ İlkleriniz <small>· ${ilk.length}</small></div>${ilk.slice(0, 8).map(([k, v]) => { const L = AN_ILK.find(x => x[0] === k) || [k, '✨', k]; return row(L[1], esc(L[2]), `${esc(v.t)}${v.pl ? ` · ${esc(v.pl)}` : ''}`); }).join('')}` : ''}
        ${say.length ? `<div class="sec-title">🔁 En çok yaşadıklarınız</div>${say.map(([t, k]) => row('•', esc(t), `×${k}`)).join('')}` : ''}
        ${yer.length ? `<div class="sec-title">📍 Yerleriniz</div>${yer.map(([t, k]) => row('•', esc(t), `×${k}`)).join('')}` : ''}
        ${c3LookHist(c)}
        <a class="btn ghost block sm" href="#/kitap/carmen3/${BOOK_C3_STORY}" style="margin-top:10px">📕 Benim hikâyem</a>
      </div>`;
  }
  // 📊 Ben → Özet: saat ısı haritası, en sevdiğin olay kategorileri ve mekânlar
  function c3StatsCard() {
    const hrs = Array(24).fill(0), cats = {}, evMap = new Map(allEvents().map(e => [e.id, e])), catOf = new Map(moCats().map(c => [c.id, c])), yer = {};
    threads().forEach(t => msgsOf(t).forEach(m => { if (m.from === 'me' && m.ts) hrs[new Date(m.ts).getHours()]++; const e = m.ev && evMap.get(m.ev); if (e) cats[e.cat] = (cats[e.cat] || 0) + 1; }));
    chars().forEach(c => { const A = c.anilar; if (A && A.yer) Object.entries(A.yer).forEach(([k, n]) => { yer[k] = (yer[k] || 0) + n; }); });
    const mx = Math.max(1, ...hrs), top = (o, n) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, n);
    const tc = top(cats, 3), ty = top(yer, 3);
    return `<div class="card" style="margin-top:12px">
        <div class="sec-title" style="margin-top:0">🕰️ Ne zaman yazıyorsun? <small>· mesajlarının saatleri</small></div>
        <div style="display:flex;align-items:flex-end;gap:2px;height:64px">${hrs.map((n, i) => `<span title="${String(i).padStart(2, '0')}:00 · ${n}" style="flex:1;border-radius:3px 3px 0 0;background:linear-gradient(180deg,var(--pink, #ff4d8d),var(--purple, #7b1fa2));opacity:${n ? .35 + .65 * n / mx : .12};height:${Math.max(4, Math.round(n / mx * 64))}px"></span>`).join('')}</div>
        <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--muted)"><span>00</span><span>06</span><span>12</span><span>18</span><span>23</span></div>
        ${tc.length ? `<div class="sec-title">🔥 En sevdiğin olay türleri</div>${tc.map(([k, n], i) => { const c = catOf.get(k) || {}; return `<div class="me-hist"><span><b>${['🥇', '🥈', '🥉'][i]} ${esc(c.icon || '')} ${esc(c.label || k)}</b><small>${n} olay</small></span></div>`; }).join('')}` : ''}
        ${ty.length ? `<div class="sec-title">📍 En çok buluştuğunuz yerler</div>${ty.map(([k, n], i) => `<div class="me-hist"><span><b>${['🥇', '🥈', '🥉'][i]} ${esc(k)}</b><small>${n} olay</small></span></div>`).join('')}` : ''}
      </div>`;
  }
  // 🧭 v1324 keşif: siteler rota önekine göre sayılır (meHist().sites, histPush); hiç açılmayanlar önerilere ve Ben → Özet'e
  const siteName = x => String(x.logo || x.k || '').replace(/<[^>]+>/g, '');
  const c3Unseen = () => { const s = meHist().sites; return netSites().filter(x => !s[x.href.split('/')[1]]); };
  function c3ExploreCard() {
    const s = meHist().sites, all = netSites(), key = x => x.href.split('/')[1], un = c3Unseen();
    const top = all.filter(x => s[key(x)]).sort((a, b) => s[key(b)] - s[key(a)]).slice(0, 5), pct = all.length ? Math.round((all.length - un.length) / all.length * 100) : 0;
    return `<div class="card" style="margin-top:12px">
        <div class="sec-title" style="margin-top:0">🧭 Keşif <small>· ${all.length - un.length}/${all.length} site</small></div>
        <div style="height:8px;border-radius:4px;background:color-mix(in srgb,var(--pink, #ff4d8d) 15%,transparent)"><div style="width:${pct}%;height:100%;border-radius:4px;background:linear-gradient(90deg,var(--pink, #ff4d8d),var(--purple, #7b1fa2))"></div></div>
        ${un.length ? `<div class="sec-title">🔍 Henüz uğramadıkların</div><div style="display:flex;flex-wrap:wrap;gap:6px">${un.map(x => `<a class="chip" href="${esc(x.href)}" title="${esc(x.desc || '')}">${x.ic} ${esc(siteName(x))}</a>`).join('')}</div>` : '<p class="about">🏆 Bütün siteleri gezdin.</p>'}
        ${top.length ? `<div class="sec-title">⭐ En çok gezdiklerin</div>${top.map((x, i) => `<a class="me-hist" href="${esc(x.href)}"><span><b>${['🥇', '🥈', '🥉', '4.', '5.'][i]} ${x.ic} ${esc(siteName(x))}</b><small>${s[key(x)]} kez</small></span></a>`).join('')}` : ''}
      </div>`;
  }
  // 📕 Benim hikâyem (Carmen 3.0 Kitabı): her karakterle ilk tanışma, süre, ilkler, en çok yaşananlar, yerler; 🖨️ yazdırılabilir
  function c3StoryBody() {
    const cs = chars().filter(c => !c.husb && msgCount(c)).sort((a, b) => msgCount(b) - msgCount(a));
    if (!cs.length) return '<p>Henüz yazılacak bir hikâyen yok. Bir karakterle sohbet et, olaylar yaşa; bu sayfa her açılışta senin geçmişinden yeniden yazılır.</p>';
    const dt = ts => c3DateY(new Date(ts));
    return `<p>Bu sayfa senin hikâyen: Carmen'de tanıştığın herkes, ne zaman tanıştığınız, ilk'leriniz ve en çok nerede buluştuğunuz. Her açılışta güncel verinden yeniden yazılır.</p>
      <p><button type="button" class="btn ghost sm" data-bkprint>🖨️ Yazdır / PDF olarak kaydet</button></p>
      ${cs.slice(0, 20).map(c => {
        const A = anOf(c), days = Math.max(1, Math.round((Date.now() - A.start) / 864e5));
        const ilk = Object.entries(A.ilk || {}).sort((a, b) => a[1].at - b[1].at).slice(0, 8), say = Object.entries(A.say || {}).sort((a, b) => b[1] - a[1]).slice(0, 5), yer = Object.entries(A.yer || {}).sort((a, b) => b[1] - a[1]).slice(0, 3);
        return `<h4>${esc(c.icon || '')} ${esc(c.name)}</h4>
          <p>${dt(A.start)} tarihinde tanıştınız · ${days} gün · ${msgCount(c)} mesaj · 🎂 ${bdayTxt(c)}${c.age ? ` · ${esc(c.age)} yaşında` : ''}</p>
          ${ilk.length ? `<p><b>✨ İlkleriniz</b></p><ul>${ilk.map(([k, v]) => { const L = AN_ILK.find(x => x[0] === k) || [k, '✨', k]; return `<li>${L[1]} ${esc(L[2])}: <b>${esc(v.t)}</b>${v.pl ? ` · ${esc(v.pl)}` : ''} <small>(${dt(v.at)})</small></li>`; }).join('')}</ul>` : ''}
          ${say.length ? `<p><b>🔁 En çok yaşadıklarınız:</b> ${say.map(([t, n]) => `${esc(t)} ×${n}`).join(', ')}</p>` : ''}
          ${yer.length ? `<p><b>📍 Yerleriniz:</b> ${yer.map(([t, n]) => `${esc(t)} ×${n}`).join(', ')}</p>` : ''}`;
      }).join('')}`;
  }

  /* ---------- 🚀 Carmen 3.0 (3): 🎨🌍 ten / köken kapıları, 🪞 görünüm geçmişi, ⏩ sabaha geç, 🧠 öğrenen cümleler,
   * 🤖 bot eşleşme sayacı + 🩺 bot sağlığı, 🎭 ruh hâline göre ton ---------- */
  // 🎨 ten kapısı: e.skin = Skin Tone anahtarları (Pale…Dark); özellik yoksa görünen tenden (ccSkin) bulunur
  const c3SkinKey = c => cmTrait(c, 'Skin Tone') || Object.keys(CM_SKIN).find(k => CM_SKIN[k] === ccSkin(c)) || '';
  const skinBlock = (c, e) => { if (!c || !e || !(e.skin || []).length || c.husb) return ''; const k = c3SkinKey(c); return !k || e.skin.includes(k) ? '' : `sadece ${e.skin.map(v => String(CM_SKIN[v] || v).toLocaleLowerCase('tr')).join(' / ')} tenli kızda olur`; };
  // 🌍 köken kapısı: e.origin = World.REGIONS anahtarları (tr, latin…); karakterin şehrinden bölge (World.regionOf)
  const c3Region = c => { const W = Stories.World || {}, lb = W.regionOf ? W.regionOf((c || {}).city) : ''; return Object.keys(W.REGIONS || {}).find(k => W.REGIONS[k] === lb) || ''; };
  const originBlock = (c, e) => { if (!c || !e || !(e.origin || []).length || c.husb) return ''; const R = (Stories.World || {}).REGIONS || {}; return e.origin.includes(c3Region(c)) ? '' : `sadece ${e.origin.map(k => R[k] || k).join(' / ')} kökenli kızda olur`; };
  // 🪞 görünüm geçmişi (🌟 Özet): gündem değişimleri (c.lf.chg; 3.0'dan beri o anki fotoğrafla)
  function c3LookHist(c) {
    const H = ((c.lf || {}).chg || []).slice().reverse();
    if (!H.length) return '';
    return `<div class="sec-title">🪞 Görünüm geçmişi <small>· ${H.length} değişim</small></div>
      <div class="c3-lk">${H.slice(0, 10).map(x => `<div class="c3-lk-r">${x.ph ? `<img src="${esc(x.ph)}" alt="" loading="lazy" onerror="this.remove()">` : '<span class="c3-lk-n">🪞</span>'}<span><b>${esc(x.t)}</b><small>${c3DateY(new Date(x.at))}${x.ph && x.ph !== c.photo ? ' · önceki fotoğraf' : ''}</small></span></div>`).join('')}
        ${c.photo ? `<div class="c3-lk-r"><img src="${esc(c.photo)}" alt=""><span><b>Şimdi</b><small>${esc([cmHairC(c), cmHlen(c)].filter(Boolean).join(' · '))}</small></span></div>` : ''}</div>`;
  }
  { const st = document.createElement('style'); st.textContent = '.c3-lk{display:flex;flex-direction:column;gap:6px}.c3-lk-r{display:flex;gap:10px;align-items:center}.c3-lk-r img,.c3-lk-n{width:44px;height:44px;border-radius:10px;object-fit:cover;flex:none;display:grid;place-items:center;background:var(--chip)}.c3-lk-r span{display:flex;flex-direction:column;min-width:0}.c3-lk-r small{color:var(--muted)}'; document.head.appendChild(st); }
  // ⏩ sohbette sabaha geç: sohbet saati bir sonraki 08:00'e atlar, 🌅 özet notu yazılır (saat kapalıysa olmaz)
  function c3SkipChat(th, c) {
    const cf = clockCfg();
    if (cf.on === false || (th.clock && th.clock.off)) { notify('Sohbet saati kapalı: saat açıkken sabaha geçilir', '⏩'); return false; }
    const cur = thMin(th), d = ((480 - (((cur % 1440) + 1440) % 1440)) + 1440) % 1440 || 1440, ck = th.clock;
    const n = msgsOf(th).filter(m => m.from !== 'sys').length, s = ck && ck.step !== '' && ck.step != null ? +ck.step : +cf.step || 0;
    th.clock = Object.assign({}, ck, { start: (ck ? ck.start : cur - s * n) + d, done: n });
    const nm = c ? c.name.split(' ')[0] : '', L = C3.SKIP || [''], md = c && lfMood(c);
    if (c && md && md.k === 'kirgin') c.lf.mood = null; // bir gece uyuyunca kırgınlık geçer
    msgsOf(th).push({ id: Store.uid(), from: 'sys', ts: Date.now(), text: `🌅 ${hhmm(cur + d)} · ⏩ ${Math.round(d / 60)} saat sonra · Sabah oldu${nm ? `\n${pickOne(L).replace(/\{o\}/g, nm)}` : ''}${md && md.k === 'kirgin' ? `\n🕊️ ${nm}'in kırgınlığı geçti` : ''}` });
    c3St().skips = (c3St().skips || 0) + 1;
    save();
    return true;
  }
  // ⏩ şehirde sabaha geçince (city.js api.skip): kaçırdığın etkinlikler + günün havası özeti
  function c3CitySkip(hours, missed) {
    const W = worldNow();
    c3St().skips = (c3St().skips || 0) + 1; save();
    const sh = sheet(`<div class="sheet-grip"></div><h3>🌅 Sabah oldu</h3><p class="about">⏩ ${hours} saat geçti. Şehir saati 08:00.</p>
      <div class="me-hist"><span><b>${W.wx.ic} Bugün ${esc(W.wx.n)}, ${W.wx.temp}°</b><small>${esc(C3.WX_NEWS[W.wx.k] || '')}</small></span></div>
      ${missed.length ? `<div class="sec-title">🎉 Kaçırdıkların</div>${missed.map(e => `<div class="me-hist"><span><b>${e.ic} ${esc(e.n)}</b><small>${String(e.h[0] % 24).padStart(2, '0')}:00</small></span></div>`).join('')}` : ''}
      ${chars().filter(c => !c.husb && !bdayIn(c)).map(c => `<div class="me-hist"><span><b>🎂 Bugün ${esc(c.name.split(' ')[0])}'in doğum günü</b></span></div>`).join('')}
      <button type="button" class="btn primary block" data-skok style="margin-top:12px">Günaydın ☀️</button>`, 'light');
    sh.el.onclick = e => { if (e.target.closest('[data-skok]')) sh.close(); };
  }
  // 🧠 öğrenen cümleler: sohbette sık yazdıkların (bu tarayıcıda) 🔮 Tahmin önerilerinin başına gelir (2+ kez yazılmış)
  const c3Phr = v => { try { if (v) localStorage.setItem('amor-stories:myphr', JSON.stringify(v)); return JSON.parse(localStorage.getItem('amor-stories:myphr') || '{}') || {}; } catch (e) { return v || {}; } };
  function c3PhrAdd(t) {
    const d = String(t || '').trim();
    if (d.length < 4 || d.length > 60 || /^[#*]/.test(d)) return;
    const P = c3Phr(), f = tFold(d);
    P[f] = { d, n: ((P[f] || {}).n || 0) + 1, at: Date.now() };
    const ks = Object.keys(P);
    if (ks.length > 300) ks.sort((a, b) => P[a].n - P[b].n || P[a].at - P[b].at).slice(0, ks.length - 300).forEach(k => delete P[k]);
    c3Phr(P);
  }
  // 🤖 hangi kural kaç kez kazandı (sadece sohbette, bu tarayıcıda) → 🩺 Bot sağlığı
  let c3HitMem = null, c3HitT = 0;
  const c3Hits = () => { if (!c3HitMem) { try { c3HitMem = JSON.parse(localStorage.getItem('amor-stories:bothits') || '{}') || {}; } catch (e) { c3HitMem = {}; } } return c3HitMem; };
  if (Stories.Bot && Stories.Bot.best && !Stories.Bot.best.c3) {
    const best0 = Stories.Bot.best;
    Stories.Bot.best = function (...a) {
      const m = best0.apply(this, a);
      try {
        if (m && !m.fallback && m.rule && m.rule.id && ui.route && ui.route.name === 'chat') {
          const H = c3Hits(); H[m.rule.id] = (H[m.rule.id] || 0) + 1; if (!H._at) H._at = Date.now();
          clearTimeout(c3HitT); c3HitT = setTimeout(() => { try { localStorage.setItem('amor-stories:bothits', JSON.stringify(H)); } catch (e) {} }, 1500);
        }
      } catch (e) {}
      return m;
    };
    Stories.Bot.best.c3 = 1;
  }
  // 🎭 ruh hâline göre ton: 😤 kırgınken soğuk başlar, kalpler düşer · 😊 mutluyken arada bir gülümseme
  function c3Tone(ch, parts) {
    const md = ch && lfMood(ch);
    if (!md || !parts.length || typeof parts[0] !== 'string') return parts;
    if (md.k === 'kirgin' && Math.random() < .5) parts[0] = pickOne(['Hmm. ', 'Peki. ', 'Neyse. ', 'Tamam. ']) + parts[0].replace(/\s*[❤️💕💖😘🥰😍💗💞]+/gu, '');
    else if (md.k === 'mutlu' && Math.random() < .3 && !/[😊☺️✨]$/u.test(parts[parts.length - 1])) parts[parts.length - 1] += ' 😊';
    return parts;
  }
  /* 🩺 Bot sağlığı (#/botsaglik): eşleşme sayaçları, hiç kazanmayan kurallar, aynı şartlı (gölgelenen) kurallar, aynı cevaplı kurallar, boş kurallar, 📭 eksik cevaplar */
  function renderBotHealth() {
    const R = botRules(), H = c3Hits(), since = H._at, key = r => JSON.stringify([(r.when || []).map(w => String(w).toLocaleLowerCase('tr')), (r.traits || []).slice().sort(), (r.chars || []).slice().sort(), r.gender || '']);
    const grp = f => { const m = new Map(); R.forEach(r => { const k = f(r); if (!k) return; m.set(k, [...(m.get(k) || []), r]); }); return [...m.values()].filter(a => a.length > 1); };
    const same = grp(r => (r.when || []).length ? key(r) : ''), dupRep = grp(r => (r.reply || []).length >= 2 ? JSON.stringify((r.reply || []).slice().sort()) : '');
    const empty = R.filter(r => !(r.reply || []).some(x => String(x).trim())), hit = R.filter(r => H[r.id]), top = [...hit].sort((a, b) => H[b.id] - H[a.id]).slice(0, 15);
    const cats = {}; R.forEach(r => { const c = r.category || '—'; cats[c] = cats[c] || [0, 0]; cats[c][0]++; if (H[r.id]) cats[c][1]++; });
    const miss = (S().botMiss || []).slice().sort((a, b) => b.n - a.n).slice(0, 12);
    const rl = r => `<div class="me-hist"><span><b>${esc(r.name || r.id)}</b><small class="no-i18n">${esc(r.id)} · ${esc((r.when || []).join(' '))}</small></span>${H[r.id] ? `<time>×${H[r.id]}</time>` : ''}</div>`;
    view.innerHTML = `<div class="page-pad narrow monia">${pageHero('deneyler', '🩺', 'Bot sağlığı', [`${R.length} kural`, `${hit.length} kazandı`, since ? `${c3DateY(new Date(since))}'den beri` : 'sayım yeni başladı'], '<button type="button" class="btn ghost sm pg-act" id="bhReset">↺</button>', { back: '#/deneyler' })}${labNav('botsaglik')}
      <div class="about card" style="margin-top:10px">Sohbette kazanan her kural bu tarayıcıda sayılır (3.0'dan beri). Az kullanılan, birbirini gölgeleyen ya da aynı cevabı veren kuralları bul; düzeltmeyi 🤖 Bot editöründe yap.</div>
      <div class="card" style="margin-top:10px"><div class="sec-title" style="margin-top:0">🏆 En çok kazananlar</div>${top.length ? top.map(rl).join('') : '<div class="about">Henüz sayım yok: biraz sohbet et.</div>'}</div>
      <div class="card" style="margin-top:10px"><div class="sec-title" style="margin-top:0">🗂️ Kategoriler <small>· kazanan / toplam</small></div>
        ${Object.entries(cats).sort((a, b) => b[1][0] - a[1][0]).slice(0, 30).map(([c, [n, h]]) => `<div class="me-hist"><span style="flex:1"><b>${esc(c)}</b><span class="qs-bar" style="display:block;height:6px;border-radius:3px;background:var(--chip);overflow:hidden;margin-top:4px"><span style="display:block;height:100%;width:${Math.round(h / n * 100)}%;background:linear-gradient(90deg,#7b1fa2,#ff4d8d)"></span></span></span><time>${h}/${n}</time></div>`).join('')}</div>
      ${[['💤', 'Hiç kazanmamış kurallar', R.filter(r => !H[r.id]), 'Sayım başladığından beri sohbette hiç seçilmedi. Şartı çok dar olabilir ya da başka bir kural önüne geçiyor.', 0],
        ['👥', 'Aynı şartlı kurallar', same, 'Kelimeleri, özellikleri ve karakterleri aynı: aynı yarışa girer, biri ötekini gölgeler. Birleştirmek iyi olur.', 1],
        ['🔁', 'Aynı cevaplı kurallar', dupRep, 'Cevap havuzu birebir aynı: kopya olabilir.', 1],
        ['🕳️', 'Cevabı boş kurallar', empty, 'Kazanırsa karakter hiçbir şey demez.', 0]].map(([ic, t, L, hint, isG]) => `<details class="card" style="margin-top:10px"><summary style="cursor:pointer"><b>${L.length ? '⚠️' : '✅'} ${ic} ${esc(t)}</b> <small>· ${L.length}</small></summary><p class="about">${esc(hint)}</p>
          ${L.slice(0, 40).map(x => isG ? `<div style="border-left:3px solid var(--line);padding-left:8px;margin:6px 0">${x.map(rl).join('')}</div>` : rl(x)).join('')}${L.length > 40 ? `<p class="about">… +${L.length - 40}</p>` : ''}</details>`).join('')}
      <div class="card" style="margin-top:10px"><div class="sec-title" style="margin-top:0">📭 Eksik cevaplar <small>· karakterin anlamadığı mesajlar</small></div>${miss.length ? miss.map(x => `<a class="me-hist" href="#/deney" data-bhtry="${esc(x.t)}"><span><b>“${esc(x.t)}”</b><small>×${x.n} · 🧪 Bot deneyinde dene</small></span></a>`).join('') : '<div class="about">Yok 🎉</div>'}</div></div>`;
    $('#bhReset').onclick = () => { if (!confirm('Eşleşme sayaçları sıfırlansın mı?')) return; c3HitMem = {}; try { localStorage.removeItem('amor-stories:bothits'); } catch (e) {} renderBotHealth(); };
    view.onclick = e => { const b = e.target.closest('[data-bhtry]'); if (b) ui.botLabText = b.dataset.bhtry; };
  }

  /* ---------- 🚀 Carmen 3.0 (2): 📇 Rehber, 💞 ilişki aşaması, 🕸️ ilişki ağı, ✨ hayaller, 🌐 siteler arası kimlik, 🔔 bildirim merkezi,
   * 📖 sohbet özeti, ⌨️ yazma hızı, 🎲 günün olayı, ✏️ sahne editörü ---------- */
  { const st = document.createElement('style'); st.textContent = '.c3-sites{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}.c3-sites a{font-size:11px;padding:2px 8px;border-radius:999px;background:var(--chip);border:1px solid var(--line);color:inherit;text-decoration:none}'
    + '.nav a[data-tab="rehber"]{position:relative}.nav-badge{position:absolute;top:2px;left:calc(50% + 6px);min-width:16px;height:16px;padding:0 4px;border-radius:8px;background:#ff2d55;color:#fff;font:700 10px/16px system-ui;font-style:normal;text-align:center;pointer-events:none}.nav-badge[hidden]{display:none}'; document.head.appendChild(st); }
  const c3Watch = t => !!(t && (t.husb || t.duo)); // 💍 / 👭 izleme sohbeti (sana yazmazlar)
  const c3Unread = t => { const m = lastOf(t); return !!m && m.from !== 'me' && m.from !== 'sys' && (m.ts || 0) > (t.opened || 0); };
  // 💞 ilişki aşaması: mesaj sayısı + ilkler (📔 anılar) + tanışıklık günü; 😤 kırgınsa 💔 kriz
  function c3Arc(c) {
    const A = anOf(c), n = msgCount(c), il = Object.keys(A.ilk || {}).length, d = (Date.now() - A.start) / 864e5, ARC = C3.ARC || [['🌱', 'Tanışma', 0, 0, 0]];
    let i = 0;
    ARC.forEach(([, , m, f, dd], k) => { if (n >= m && il >= f && d >= dd) i = k; });
    const nx = ARC[i + 1], md = lfMood(c);
    return { i, ic: ARC[i][0], n: ARC[i][1], kriz: !!(md && md.k === 'kirgin'), next: nx ? `${nx[0]} ${nx[1]}: ${Math.max(0, nx[2] - n)} mesaj${nx[3] > il ? ` · ${nx[3] - il} ilk` : ''}` : '' };
  }
  function c3ArcSync(c) {
    const a = c3Arc(c);
    if (c.arc3 == null) { c.arc3 = a.i; save(); }
    else if (a.i > c.arc3) { c.arc3 = a.i; save(); notify(`${c.name.split(' ')[0]} ile ilişkiniz ${a.ic} ${a.n} aşamasına geçti`, '💞'); }
    return a;
  }
  // 📍 şu an nerede (şehir saatine göre şehirdeki rutini)
  function c3Where(c) {
    try {
      const cs = chars().filter(x => !x.husb), H = ccHomes(cs), w = ccPlan(cs, H, Math.floor(worldNow().min / 60) % 24).find(x => x.c === c);
      if (!w) return '';
      const B = [...((Stories.City || {}).BLD || []), ...((Stories.City || {}).AREAS || [])].find(b => b.k === w.k);
      return `${B ? `${B.ic} ${B.n}` : /^ev\d|^apt$/.test(w.k || '') ? '🏠 Evinde' : '📍 Şehirde'}${w.doing ? ` · ${w.doing}` : ''}`;
    } catch (e) { return ''; }
  }
  // 🌐 aynı kız hangi sitelerde (Carmen.com ilanı, CarmenFans, Carmentagram, çevrimiçiyse CarmenLive)
  const c3Sites = c => [['🌹', 'Carmen.com', `#/carmen/${c.id}`], ['🫦', 'Fans', `#/fans/${c.id}`], ['📸', 'Gram', `#/gram/${c.id}`], ...(cmOnline(c) ? [['🔴', 'Live', `#/canli/${c.id}`]] : [])];
  const c3SiteRow = c => `<span class="c3-sites">${c3Sites(c).map(([ic, n, h]) => `<a href="${h}">${ic} ${n}</a>`).join('')}</span>`;
  // 🌐 bir sitede tanıdığın kızın sayfasındaysan üstte "tanıyorsun" bandı
  function c3SiteBadge(r) {
    if (!r.id || !ui.siteSet || !ui.siteSet.has(r.name) || $('.c3-know')) return;
    const c = byId(String(r.id).replace(/^of-/, ''));
    if (!c || c.husb) return;
    const t = currentThread(c), b = document.createElement('a');
    b.className = 'c3-know'; b.href = t ? `#/chat/${t.id}` : `#/p/${c.id}`;
    b.style.cssText = 'display:flex;gap:8px;align-items:center;margin:8px 12px;padding:8px 12px;border-radius:12px;background:linear-gradient(135deg,#6a1b9a,#ff4d8d);color:#fff;font-weight:700;font-size:13px;text-decoration:none;position:relative;z-index:5';
    b.innerHTML = `<span>💬</span><span style="flex:1">${esc(c.name.split(' ')[0])} seni tanıyor · ${msgCount(c)} mesaj · ${esc(c3Arc(c).n)}</span><span>›</span>`;
    view.prepend(b);
  }
  // ✨ hayal: karaktere göre sabit, 💝 Destekle (maliyetin %20'si) → %100'de gerçekleşir
  const c3DreamOf = c => { const D = C3.DREAMS || []; if (!D.length) return null; const d = D[cmNum(c, 'dream', D.length)]; return { id: d[0], ic: d[1], t: d[2], cost: d[3], st: c.dream3 && c.dream3.k === d[0] ? c.dream3 : { k: d[0], p: 0 } }; };
  function c3DreamPay(c) {
    const D = c3DreamOf(c);
    if (!D || D.st.done) return;
    const amt = Math.max(200, Math.round(D.cost / 5)), u = S().user;
    if ((u.money != null ? +u.money : START_MONEY) < amt) { notify(`Bunun için ${amt.toLocaleString('tr-TR')}₺ gerekiyor`, '💸'); return; }
    bankAdd(-amt, `✨ ${c.name.split(' ')[0]}: ${D.t}`);
    c.dream3 = { k: D.id, p: Math.min(100, D.st.p + 20) };
    if (c.dream3.p >= 100) { c.dream3.done = Date.now(); notify(`✨ ${c.name.split(' ')[0]}'in hayali gerçekleşti: ${D.t}!`, D.ic); }
    else notify(`💝 ${D.t} · %${c.dream3.p}`, D.ic);
    save();
  }
  // 🔔 bildirim merkezi: notify() son 60 bildirimi kaydeder (bu tarayıcıda) + 🔔 çekmecede "şimdi" satırları
  const c3NLog = v => { try { if (v) localStorage.setItem('amor-stories:notif', JSON.stringify(v.slice(0, 60))); return JSON.parse(localStorage.getItem('amor-stories:notif') || '[]') || []; } catch (e) { return v || []; } };
  const c3NSeen = v => { try { if (v != null) localStorage.setItem('amor-stories:notifseen', String(v)); return +localStorage.getItem('amor-stories:notifseen') || 0; } catch (e) { return 0; } };
  function c3NowRows() {
    const R = [];
    threads().filter(t => !c3Watch(t) && c3Unread(t)).sort((a, b) => activity(b) - activity(a)).slice(0, 6).forEach(t => {
      const c = t.group ? null : byId(t.charId), m = lastOf(t);
      R.push(['💬', `${t.group ? t.title || 'Grup' : c ? c.name.split(' ')[0] : '?'} sana yazdı`, String(preview(m) || '').slice(0, 60), `#/chat/${t.id}`]);
    });
    try { const nl = fnNewList(); if (nl.length) R.push(['🫦', `CarmenFans · ${nl.reduce((n, x) => n + x.n, 0)} yeni gönderi`, nl.slice(0, 3).map(x => x.c.name.split(' ')[0]).join(', '), `#/fans/${nl[0].c.id}`]); } catch (e) {}
    const on = chars().filter(c => !c.husb && cmOnline(c)).slice(0, 3);
    if (on.length) R.push(['🔴', `CarmenLive · ${on.map(c => c.name.split(' ')[0]).join(', ')} yayında`, 'Tanıdığın kızlar şu an canlı', `#/canli/${on[0].id}`]);
    try { const nw = newsUnseen(); if (nw) R.push(['📰', `CarmenNews · ${nw} yeni haber`, '', '#/news']); } catch (e) {}
    chars().filter(c => !c.husb && !bdayIn(c)).forEach(c => R.push(['🎂', `Bugün ${c.name.split(' ')[0]}'in doğum günü`, 'Ona bir mesaj at', `#/p/${c.id}`]));
    return R;
  }
  // 🔔 Rehber'in en üstü: ⚡ Şimdi + son bildirimler (ilk 4, gerisi katlı); açılınca görüldü sayılır
  function c3NotifHtml() {
    const L = c3NLog(), seen = c3NSeen(), now = c3NowRows();
    const row = ([ic, t, s, h]) => `<a class="me-hist" href="${esc(h || '#/home')}"><span style="font-size:20px;flex:none">${ic}</span><span><b>${esc(t)}</b>${s ? `<small>${esc(s)}</small>` : ''}</span></a>`;
    const lrow = n => `<a class="me-hist" href="${esc(n.h || '#/home')}"><span style="font-size:20px;flex:none">${n.ic}</span><span><b>${esc(n.t)}</b><small>${n.ts > seen ? '🆕 · ' : ''}${fmtTime(n.ts)}</small></span></a>`;
    c3NSeen(Date.now());
    return `<div class="sec-title">🔔 Bildirimler</div><div class="card" style="padding:4px 8px">
        ${now.length ? now.map(row).join('') : ''}
        ${L.length ? `${L.slice(0, 4).map(lrow).join('')}${L.length > 4 ? `<details><summary style="cursor:pointer;padding:6px 4px"><small>🕘 ${L.length - 4} bildirim daha</small></summary>${L.slice(4).map(lrow).join('')}</details>` : ''}
          <button type="button" class="btn ghost sm" data-nclear style="margin:6px 4px">🧹 Temizle</button>` : now.length ? '' : '<div class="about">Henüz bildirim yok.</div>'}</div>`;
  }
  // 📇 alt menü rozeti: okunmamış sohbet + bugün doğum günü olanlar (diğer bildirimler Rehber'de 🆕 ile)
  const c3NCount = () => threads().filter(t => !c3Watch(t) && c3Unread(t)).length + chars().filter(c => !c.husb && !bdayIn(c)).length;
  // 📖 uzun sohbetin başında "Şimdiye kadar" özeti (60+ mesaj; ✕ ile bu oturumda gizlenir)
  function c3Recap(c, th, list) {
    if (!c || th.group || list.length < 60 || (ui.c3Rc || {})[th.id]) return '';
    const all = allEvents(), evs = [];
    for (let i = list.length - 1; i >= 0 && evs.length < 4; i--) { const e = list[i].ev && all.find(x => x.id === list[i].ev); if (e && !evs.includes(e.title)) evs.push(e.title); }
    const A = anOf(c), d = Math.max(1, Math.round((Date.now() - (list[0].ts || Date.now())) / 864e5)), il = Object.entries(A.ilk || {}).sort((a, b) => b[1].at - a[1].at)[0], a = c3Arc(c);
    const yer = Object.entries(A.yer || {}).sort((x, y) => y[1] - x[1])[0];
    return `<details class="c3-recap" style="margin:6px 10px 0;padding:8px 12px;border-radius:12px;background:var(--chip);border:1px solid var(--line);font-size:13px">
      <summary style="cursor:pointer"><b>📖 Şimdiye kadar</b> <small>· ${list.length} mesaj · ${d} gün · ${a.ic} ${esc(a.n)}</small></summary>
      <div style="margin-top:6px;display:flex;flex-direction:column;gap:3px">${evs.length ? `<span>🔁 Son olaylar: ${evs.map(esc).join(', ')}</span>` : ''}${il ? `<span>✨ Son ilk: ${esc((AN_ILK.find(x => x[0] === il[0]) || [, , il[0]])[2])} · ${esc(il[1].t)}</span>` : ''}${yer ? `<span>📍 En çok: ${esc(yer[0])}</span>` : ''}
        <button type="button" class="btn ghost sm" data-c3rc="${esc(th.id)}" style="align-self:flex-start;margin-top:4px">✕ Gizle</button></div></details>`;
  }
  document.addEventListener('click', e => { const b = e.target.closest('[data-c3dream]'); if (!b) return; const c = byId(b.dataset.c3dream), p = $('#ptab'); if (!c) return; c3DreamPay(c); if (p) p.innerHTML = c3ProfSum(c); });
  document.addEventListener('click', e => { const b = e.target.closest('[data-c3rc]'); if (!b) return; (ui.c3Rc = ui.c3Rc || {})[b.dataset.c3rc] = 1; const d = b.closest('.c3-recap'); if (d) d.remove(); });
  // ⌨️ yazma hızı: kişiliğe göre çarpan (C3.TYPE_K, en yavaş olanı)
  const c3TypeK = ch => { const ks = ((ch && ch.traits) || []).map(t => (C3.TYPE_K || {})[t]).filter(Boolean); return ks.length ? Math.max(...ks) : 1; };
  // 🎲 günün olayı: hiç yaşamadığın olaylardan tarihe göre biri (📅 Bugün paneli)
  function c3DayEvent() {
    const done = new Set();
    threads().forEach(t => { (t.evDone || []).forEach(id => done.add(id)); msgsOf(t).forEach(m => { if (m.ev) done.add(m.ev); }); });
    const pool = allEvents().filter(e => !done.has(e.id) && e.story && !(e.tags || []).includes('roleplay'));
    return pool.length ? pool[c3H('dev' + c3Day()) % pool.length] : null;
  }
  // ✏️ kendi sahnelerin (S().myScenes): açılışta ve kaydedince Stories.SCENES'e eklenir, 🎬 kategori ✏️ Benim sahnelerim
  function c3LoadScenes() {
    const SC = Stories.SCENES, CATS = Stories.SCENE_CATS;
    if (!SC || !CATS) return;
    for (let i = SC.length - 1; i >= 0; i--) if (SC[i].mine) SC.splice(i, 1);
    let cat = CATS.find(x => x.id === 'benim');
    if (!cat) { cat = { id: 'benim', icon: '✏️', name: 'Benim sahnelerim', ids: [] }; CATS.push(cat); }
    cat.ids = [];
    (S().myScenes || []).forEach(s => { SC.push(Object.assign({ tag: '', ttl: 4, fx: [['şehvet', 6], ['samimiyet', 2]], fail: [['güven', -1]] }, s, { mine: 1 })); cat.ids.push(s.id); });
  }
  function renderSceneMaker() {
    const evs = allEvents(), tl = new Map(evs.map(e => [String(e.title).toLocaleLowerCase('tr'), e.title])), my = S().myScenes = S().myScenes || [];
    const d = ui.scMk = ui.scMk || { id: '', name: '', icon: '🎬', mode: 'free', need: 3, open: '', steps: [], fin: '', desc: '' };
    const fix = t => tl.get(String(t || '').trim().toLocaleLowerCase('tr')) || '';
    view.innerHTML = `<div class="page-pad narrow monia">${pageHero('deneyler', '✏️', 'Sahne yap', [`${my.length} sahnen`, `${evs.length} olay`], '', { back: '#/deneyler' })}${labNav('sahneyap')}
      <datalist id="scEvs">${evs.map(e => `<option value="${esc(e.title)}">`).join('')}</datalist>
      <div class="card" style="margin-top:10px">
        <div class="sec-title" style="margin-top:0">${d.id ? '✏️ Sahneyi düzenle' : '➕ Yeni sahne'}</div>
        <div class="field"><label>Ad</label><input id="mkName" maxlength="40" value="${esc(d.name)}" placeholder="ör. Balkonda Gece"></div>
        <div class="field"><label>Simge</label><input id="mkIcon" maxlength="4" value="${esc(d.icon)}"></div>
        <div class="field"><label>🚪 Açılış olayı</label><input id="mkOpen" list="scEvs" value="${esc(d.open)}" placeholder="olay adı yaz, listeden seç"></div>
        <div class="field"><label>👣 Adımlar <small>· en az 1</small></label><div class="presets" id="mkSteps">${d.steps.map((s, i) => `<button type="button" data-mkdel="${i}">${esc(s)} ✕</button>`).join('')}</div>
          <div style="display:flex;gap:6px;margin-top:6px"><input id="mkStep" list="scEvs" placeholder="adım ekle" style="flex:1"><button type="button" class="btn ghost sm" id="mkAdd">＋</button></div></div>
        <div class="field"><label>🏁 Bitiş olayı <small>· isteğe bağlı</small></label><input id="mkFin" list="scEvs" value="${esc(d.fin)}"></div>
        <div class="field"><label>Sıra</label><div class="presets">${[['free', '🔀 Serbest'], ['seq', '➡️ Sırayla']].map(([k, l]) => `<button type="button" data-mkmode="${k}" class="${d.mode === k ? 'on' : ''}">${l}</button>`).join('')}</div></div>
        ${d.mode === 'free' ? `<div class="field"><label>Kaç adım yeter?</label><input id="mkNeed" inputmode="numeric" maxlength="1" value="${esc(d.need)}"></div>` : ''}
        <div class="field"><label>📝 Açıklama</label><input id="mkDesc" maxlength="120" value="${esc(d.desc)}"></div>
        <button type="button" class="btn primary block" id="mkSave">💾 Kaydet</button>
        ${d.id ? '<button type="button" class="btn ghost block" id="mkNew" style="margin-top:8px">➕ Yeni sahneye başla</button>' : ''}
      </div>
      <div class="sec-title">🎬 Sahnelerin</div>
      ${my.length ? my.map(s => `<div class="card" style="margin-top:8px"><b>${esc(s.icon)} ${esc(s.name)}</b><p class="about">${esc(s.open)} → ${s.steps.map(esc).join(', ')}${s.fin ? ` → 🏁 ${esc(s.fin)}` : ''}</p>
        <div style="display:flex;gap:6px;flex-wrap:wrap"><a class="btn ghost sm" href="#/events/sahne-${esc(s.id)}">🎓 CarmenEvents'te aç</a><button type="button" class="btn ghost sm" data-mked="${esc(s.id)}">✏️ Düzenle</button><button type="button" class="btn ghost sm" data-mkrm="${esc(s.id)}">🗑️ Sil</button></div></div>`).join('')
        : '<div class="about card">Henüz kendi sahnen yok. Yukarıda bir açılış olayı, adımlar ve isteğe bağlı bir bitiş seç; sahne sohbette 🎬 şeridinde ve 🎓 CarmenEvents\'te ✏️ Benim sahnelerim altında görünür.</div>'}</div>`;
    const keep = () => { d.name = $('#mkName').value; d.icon = $('#mkIcon').value || '🎬'; d.open = $('#mkOpen').value; d.fin = $('#mkFin').value; d.desc = $('#mkDesc').value; if ($('#mkNeed')) d.need = Math.max(1, Math.min(9, +$('#mkNeed').value || 3)); };
    const addStep = () => { const t = fix($('#mkStep').value); if (!t) { notify('Böyle bir olay yok, listeden seç', '⚠️'); return; } keep(); d.steps.push(t); renderSceneMaker(); };
    $('#mkAdd').onclick = addStep;
    $('#mkStep').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); addStep(); } };
    view.onclick = e => {
      const b = e.target.closest('[data-mkdel],[data-mkmode],[data-mked],[data-mkrm]');
      if (!b) return;
      if (b.dataset.mkdel != null) { keep(); d.steps.splice(+b.dataset.mkdel, 1); }
      if (b.dataset.mkmode) { keep(); d.mode = b.dataset.mkmode; }
      if (b.dataset.mked) { const s = my.find(x => x.id === b.dataset.mked); if (s) ui.scMk = JSON.parse(JSON.stringify(s)); }
      if (b.dataset.mkrm && confirm('Bu sahne silinsin mi?')) { S().myScenes = my.filter(x => x.id !== b.dataset.mkrm); save(); c3LoadScenes(); if (ui.scMk && ui.scMk.id === b.dataset.mkrm) ui.scMk = null; }
      renderSceneMaker();
    };
    if ($('#mkNew')) $('#mkNew').onclick = () => { ui.scMk = null; renderSceneMaker(); };
    $('#mkSave').onclick = () => {
      keep();
      const open = fix(d.open), fin = d.fin.trim() ? fix(d.fin) : '';
      if (!d.name.trim()) return notify('Sahneye bir ad ver', '⚠️');
      if (!open) return notify('Açılış olayı bulunamadı, listeden seç', '⚠️');
      if (!d.steps.length) return notify('En az bir adım ekle', '⚠️');
      if (d.fin.trim() && !fin) return notify('Bitiş olayı bulunamadı', '⚠️');
      const s = { id: d.id || 'my' + Store.uid(), icon: d.icon, name: d.name.trim(), mode: d.mode, ...(d.mode === 'free' ? { need: Math.min(d.need, d.steps.length) } : {}), open, steps: d.steps.slice(), ...(fin ? { fin } : {}), desc: d.desc.trim() || `${open} ile başlar; ${d.steps.length} adım${fin ? ', sonra bitiş' : ''}.`, end: `${d.name.trim()} tamamlandı 🎬` };
      const i = my.findIndex(x => x.id === s.id);
      if (i >= 0) my[i] = s; else my.push(s);
      save(); c3LoadScenes(); ui.scMk = null;
      notify(`🎬 ${s.name} kaydedildi`, '✏️');
      renderSceneMaker();
    };
  }
  /* 📇 Rehber (#/rehber, eski #/messages): tanıdığın herkes; aşama, şu an nerede, son sohbet, siteleri; gruplar ve izlediğin sohbetler */
  function renderRehber() {
    const q = ui.rhQ || '', f = evbFold, cs = chars().filter(c => !c.husb && (!q || f(c.name).includes(f(q)))).sort((a, b) => (currentThread(b) ? activity(currentThread(b)) : 0) - (currentThread(a) ? activity(currentThread(a)) : 0));
    const gs = threads().filter(t => t.group && !c3Watch(t)).sort((a, b) => activity(b) - activity(a)), ws = threads().filter(c3Watch).sort((a, b) => activity(b) - activity(a));
    const tRow = t => { const m = lastOf(t); return `<a class="me-hist" href="#/chat/${t.id}">${avatar(membersOf(t)[0] || GHOST, 36)}<span><b>${esc(t.title || 'Grup')}${c3Unread(t) ? ' 🔵' : ''}</b><small>${m ? esc(String(preview(m) || '').slice(0, 60)) : 'henüz mesaj yok'}</small></span>${m ? `<time>${fmtTime(m.ts)}</time>` : ''}</a>`; };
    view.innerHTML = `<style>.c3-sites{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}.c3-sites a{font-size:11px;padding:2px 8px;border-radius:999px;background:var(--chip);border:1px solid var(--line);color:inherit;text-decoration:none}
        .rh-row{display:flex;gap:10px;align-items:flex-start;padding:10px 0;border-bottom:1px solid var(--line)}.rh-row:last-child{border:0}.rh-in{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.rh-in small{color:var(--muted)}.rh-acts{display:flex;flex-direction:column;gap:4px}</style>
      <div class="page-pad narrow">${pageHero('rehber', '📇', 'Rehber', [`${chars().filter(c => !c.husb).length} kişi`, `${gs.length} grup`, `${ws.length} izlenen`], '<a class="btn ghost sm pg-act" href="#/ag">🕸️ İlişki ağı</a>', { back: '#/home' })}
      ${q ? '' : c3NotifHtml()}
      <div class="bk-search" style="margin-top:12px"><input id="rhQ" type="search" placeholder="🔍 İsimle ara…" value="${esc(q)}" autocomplete="off"></div>
      <div class="sec-title">👩 Tanıdıkların</div>
      <div class="card" style="padding:4px 12px">${cs.length ? cs.map(c => { const t = currentThread(c), a = c3ArcSync(c), m = t && lastOf(t), wh = c3Where(c);
        return `<div class="rh-row">${avatar(c, 46)}<div class="rh-in"><b>${esc(c.name)}${t && c3Unread(t) ? ' 🔵' : ''}</b>
          <small>${a.ic} ${esc(a.n)}${a.kriz ? ' · 💔 kırgın' : ''}${m ? ` · 💬 ${fmtTime(m.ts)}` : ''}</small>${wh ? `<small>📍 ${esc(wh)}</small>` : ''}${c3SiteRow(c)}</div>
          <div class="rh-acts"><a class="btn primary sm" href="${t ? `#/chat/${t.id}` : `#/p/${c.id}`}">💬</a><a class="btn ghost sm" href="#/p/${c.id}">👤</a></div></div>`; }).join('') : '<div class="about">Henüz kimseyi tanımıyorsun. 🏙️ Şehirde ya da 🔥 Tinder\'da biriyle tanış.</div>'}</div>
      ${gs.length ? `<div class="sec-title">👥 Gruplar</div><div class="card" style="padding:4px 8px">${gs.map(tRow).join('')}</div>` : ''}
      ${ws.length ? `<div class="sec-title">👀 İzlediğin sohbetler <small>· 💍 karı-koca ve 👭 ikili; sana yazmazlar</small></div><div class="card" style="padding:4px 8px">${ws.map(tRow).join('')}</div>` : ''}</div>`;
    const qi = $('#rhQ'), nc = view.querySelector('[data-nclear]');
    if (nc) nc.onclick = () => { c3NLog([]); renderRehber(); };
    qi.oninput = () => { ui.rhQ = qi.value; const p = qi.selectionStart; renderRehber(); const n = $('#rhQ'); n.focus(); n.setSelectionRange(p, p); };
  }
  /* 🕸️ İlişki ağı (#/ag): karakterlerin birbirleriyle ilişkisi (🤝 arkadaş = c.knows, 💍 koca, 👭 ikili sohbet, c.rel3 türleri); iki kişiye dokun → türü seç */
  function renderNet() {
    const cs = chars().filter(c => !c.husb).slice(0, 24), N = cs.length, R = 150, cx = 180, cy = 180, pos = new Map(cs.map((c, i) => [c.id, [cx + R * Math.cos(i / Math.max(1, N) * 2 * Math.PI - Math.PI / 2), cy + R * Math.sin(i / Math.max(1, N) * 2 * Math.PI - Math.PI / 2)]]));
    const T = C3.REL3 || {}, E = [], key = (a, b) => [a, b].sort().join('|'), seen = new Set();
    cs.forEach(a => {
      (a.knows || []).forEach(id => { const k = key(a.id, id); if (pos.has(id) && !seen.has(k)) { seen.add(k); E.push([a.id, id, ((a.rel3 || {})[id]) || 'arkadas']); } });
      Object.entries(a.rel3 || {}).forEach(([id, ty]) => { const k = key(a.id, id); if (pos.has(id) && !seen.has(k)) { seen.add(k); E.push([a.id, id, ty]); } });
    });
    threads().filter(t => t.duo).forEach(t => { const [a, b] = t.members, k = key(a, b); if (pos.has(a) && pos.has(b) && !seen.has(k)) { seen.add(k); E.push([a, b, 'duo']); } });
    const col = { arkadas: '#2fd6a0', ev: '#4fc3ff', akraba: '#ffb74d', rakip: '#ff5252', eski: '#ba68c8', duo: '#ff4d8d' }, sel = ui.netSel || [];
    const lbl = ty => ty === 'duo' ? '👭 İkili sohbet' : (T[ty] || ['🔗', ty]).join(' ');
    view.innerHTML = `<div class="page-pad narrow">${pageHero('rehber', '🕸️', 'İlişki ağı', [`${N} kişi`, `${E.length} bağ`], '', { back: '#/rehber' })}
      <div class="about card" style="margin-top:10px">İki kişiye sırayla dokun, aralarındaki ilişkiyi seç. 🤝 Arkadaş olanlar birbirini tanır: kıskançlık, söylenti ve grup davetleri bu bağa bakar. 💍 kocalar profillerinde, 👭 ikili sohbetler kendiliğinden çizilir.</div>
      ${N < 2 ? '<div class="about card" style="margin-top:10px">Ağ için en az 2 karakter gerekli.</div>' : `<div class="card" style="margin-top:10px;padding:6px"><svg viewBox="0 0 360 360" style="width:100%;max-width:440px;display:block;margin:auto" id="netSvg">
        ${E.map(([a, b, ty]) => { const [x1, y1] = pos.get(a), [x2, y2] = pos.get(b); return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col[ty] || '#999'}" stroke-width="3" stroke-linecap="round" opacity=".8"${ty === 'eski' || ty === 'rakip' ? ' stroke-dasharray="6 5"' : ''}/>`; }).join('')}
        ${cs.map(c => { const [x, y] = pos.get(c.id), on = sel.includes(c.id), [g1, g2] = c.colors || ['#a65ebb', '#d77baf']; return `<g data-net="${esc(c.id)}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="${on ? 21 : 18}" fill="${g1}" stroke="${on ? '#fff' : g2}" stroke-width="${on ? 4 : 2}"/>
          <text x="${x}" y="${y + 5}" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">${esc((c.name || '?')[0])}</text><text x="${x}" y="${y + 34}" text-anchor="middle" font-size="11" fill="currentColor">${esc(c.name.split(' ')[0])}</text></g>`; }).join('')}
      </svg><div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;font-size:12px">${[...Object.keys(T), 'duo'].map(k => `<span><i style="display:inline-block;width:14px;height:3px;background:${col[k]};vertical-align:middle"></i> ${lbl(k)}</span>`).join('')}</div></div>`}
      ${E.length ? `<div class="sec-title">🔗 Bağlar</div><div class="card" style="padding:4px 8px">${E.map(([a, b, ty]) => `<div class="me-hist"><span><b>${esc(byId(a).name.split(' ')[0])} ↔ ${esc(byId(b).name.split(' ')[0])}</b><small>${lbl(ty)}</small></span></div>`).join('')}</div>` : ''}</div>`;
    const svg = $('#netSvg');
    if (svg) svg.onclick = e => {
      const g = e.target.closest('[data-net]');
      if (!g) return;
      const id = g.dataset.net, s = (ui.netSel || []).filter(x => x !== id);
      if (s.length === (ui.netSel || []).length) s.push(id);
      ui.netSel = s.slice(-2);
      if (ui.netSel.length < 2) return renderNet();
      const [a, b] = ui.netSel.map(byId), cur = (a.rel3 || {})[b.id] || ((a.knows || []).includes(b.id) ? 'arkadas' : '');
      const sh = sheet(`<div class="sheet-grip"></div><h3>🔗 ${esc(a.name.split(' ')[0])} ↔ ${esc(b.name.split(' ')[0])}</h3>
        ${Object.entries(T).map(([k, [ic, n]]) => `<button class="act${cur === k ? ' on' : ''}" data-rel="${k}">${ic} ${esc(n)}${cur === k ? ' ✓' : ''}</button>`).join('')}
        <button class="act" data-rel="">🚫 Bağ yok</button>`, 'light');
      sh.el.onclick = ev => {
        const r = ev.target.closest('[data-rel]');
        if (!r) return;
        const ty = r.dataset.rel;
        [[a, b], [b, a]].forEach(([x, y]) => { x.rel3 = x.rel3 || {}; if (ty) x.rel3[y.id] = ty; else delete x.rel3[y.id]; });
        knowLink(a, b, ty === 'arkadas' || ty === 'ev' || ty === 'akraba');
        save(); ui.netSel = []; sh.close(); renderNet();
        notify(ty ? `${a.name.split(' ')[0]} ↔ ${b.name.split(' ')[0]}: ${lbl(ty)}` : 'Bağ kaldırıldı', '🕸️');
      };
    };
  }

