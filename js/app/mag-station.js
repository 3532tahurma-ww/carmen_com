  /* 📖 CarmenMag (v1112): erotik dergi bayii, Stories.MAGS (js/data/mags.js). #/dergi bayi · #/dergi/<k>-<no> okuyucu · #/dergi/egitim · #/dergi/devam
   * Gerçek dergi gibi: geniş ekranda çift sayfa (yaprağın arkası sol sayfa), dar ekranda tek sayfa; kenara dokun / kaydır / ← → ile yaprak döner.
   * Sayı içeriği sayı anahtarıyla sabit (sysHash): kapak kızı Fans gibi anlatımlı kareler (phMake), röportaj, seans (scenesOk), pozisyon (olay story), eğitim, site reklamları, kişisel ilanlar */
  const MG = () => Stories.MAGS || { titles: [], edu: [], talk: [], ads: {}, hi: ['📖'], shoots: [''], ed: { open: [''], a: [''], b: [''], close: [''] }, pos: { tip: [''], who: [''], lv: ['', '', ''] } };
  const MG_MON = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'], MG_M0 = 2024 * 12;
  const mgState = v => {
    try {
      if (v) localStorage.setItem('amor-stories:mags', JSON.stringify(v));
      const s = JSON.parse(localStorage.getItem('amor-stories:mags') || '{}') || {};
      return { last: s.last || {}, read: s.read || {}, at: s.at || '' };
    } catch (e) { return { last: {}, read: {}, at: '' }; }
  };
  const mgN = (k, m) => +sysHash(['mg', k]) % Math.max(1, m);
  const mgPk = (k, a) => a[mgN(k, a.length)];
  const mgSort = (k, a) => a.map((x, i) => [+sysHash(['mg', k, x && typeof x === 'object' ? x.cmRid || x.id || x.k || i : x]), x]).sort((u, v) => u[0] - v[0]).map(z => z[1]);
  const mgNow = () => { const d = new Date(); return d.getFullYear() * 12 + d.getMonth(); };
  const mgIssue = (m, mi) => ({ m, mi, no: mi - MG_M0 + m.base, y: Math.floor(mi / 12), mo: mi % 12, id: `${m.k}-${mi - MG_M0 + m.base}`, now: mi === mgNow() });
  const MG_FROM = 2026 * 12, mgOld = () => Math.min(MG_FROM, mgNow() - 5);
  const mgIssues = m => Array.from({ length: mgNow() - mgOld() + 1 }, (_, j) => mgIssue(m, mgNow() - j));
  const mgFind = id => { const [k, no] = String(id || '').split('-'), m = MG().titles.find(x => x.k === k), mi = m ? +no - m.base + MG_M0 : NaN; return m && mi <= mgNow() && mi >= Math.min(mgOld(), mgNow() - 11) ? mgIssue(m, mi) : null; };
  const mgDate = is => `<span>${MG_MON[is.mo]}</span> <span>${is.y}</span>`;
  const mgVars = m => `--m1:${m.c[0]};--m2:${m.c[1]};--mp:${m.c[2]};--mi:${m.c[3]}`;
  const mgGirls = key => mgSort(key, cmAll().filter(c => c.photo && !c.husb));
  const mgPics = c => c ? [...new Set([c.photo, ...(c.album || [])].filter(Boolean))] : [];
  const mgImg = (src, cls = '') => src ? `<img class="${cls}" src="${esc(src)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'">` : '';
  const mgName = m => `<bdi class="no-i18n">${esc(m.n)}</bdi>`;
  const mgFirst = c => String((c && c.name) || 'İsimsiz').split(' ')[0];
  const mgSplit = s => String(s || '').replace(/([.!?])\s+/g, '$1\u0001').split('\u0001').map(x => `<span>${esc(x)}</span>`).join(' ');
  const mgHref = c => c.goth ? `#/gothic/${c.id}` : c.meisove || String(c.id).startsWith('ms') ? `#/meisove/${c.id}` : `#/carmen/${c.id}`;
  const mgShot = ph => { const pl = PT().places.find(p => p.id === ph.pl) || {}; return `<div class="mg-shot"><small>📷 ${esc(pl.ic || '')} ${esc(pl.n || '')} · ${'🔥'.repeat(ph.lv || 1)}</small><b>${esc(ph.t)}</b><p>${mgSplit(ph.d)}</p></div>`; };
  const mgEduH = (a, w) => `<div class="mg-kick">🎓 Seks eğitimi</div><h2 class="mg-h">${a.ic} ${esc(a.t)}</h2><p class="mg-deck">${esc(a.lead)}</p>
    ${w ? `<div class="mg-mod">${avatar(w, 36)}<span><small>Yazan</small><b>${esc(w.name || '')}</b><small>Cinsel sağlık editörü</small></span></div>` : ''}
    <div class="mg-cols">${a.p.map(p => `<p>${esc(p)}</p>`).join('')}</div>
    <div class="mg-box"><b>✅ Kısaca</b><ul>${a.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>`;
  const mgAdH = (x, j, next) => {
    const s = x.ads[j % Math.max(1, x.ads.length)];
    if (!s) return '';
    const b = SITE_BRAND[s.k] || ['#e91e63', '#ff8a80', '#1a0610'], t = MG().ads[s.k] || [bbPlain(s.logo), s.desc], c = x.g(5 + j);
    return `<a class="mg-ad" href="${s.href}" style="--a1:${b[0]};--a2:${b[1]};--a3:${b[2]}"><small class="mg-adl">Reklam</small>${mgImg(mgPics(c)[0], 'mg-adi')}
      ${next ? `<span class="mg-next"><small>Gelecek sayı</small> <b>${MG_MON[(next.mo + 1) % 12]}</b></span>` : ''}
      <span class="mg-adw"><span class="mg-adlogo">${s.ic} ${s.logo}</span><b>${esc(t[0])}</b><span>${esc(t[1])}</span><em>Hemen gir ›</em><small>${esc(s.url)}</small></span></a>`;
  };
  // 📄 bir sayfa: { ty, title, sub, h } · ty = plan adımı, j = o türün kaçıncısı
  function mgPage(m, is, x, ty, j) {
    const D = MG(), key = is.id;
    if (ty === 'toc') return { ty, title: 'İçindekiler', sub: '', h: '' };
    if (ty === 'cover') {
      const c = x.cov, lines = [[`${x.pos.length} yeni pozisyon`, x.pos.slice(0, 2).map(e => e.title).join(' · ')], x.ses[0] && ['Seans', `${x.ses[0].icon} ${x.ses[0].name}`],
        x.edu[0] && ['Seks eğitimi', `${x.edu[0].ic} ${x.edu[0].t}`], ['Röportaj', `${mgFirst(c)} ile baş başa`]].filter(Boolean);
      return { ty, title: 'Kapak', sub: c.name || '', h: `<div class="mg-cv">${mgImg(mgPics(c)[0], 'mg-cvi')}<div class="mg-cvs"></div>
        <div class="mg-mast">${mgName(m)}</div><div class="mg-tagl">${esc(m.tag)}</div><div class="mg-iss"><span>Sayı ${is.no}</span><span>${mgDate(is)}</span><span>${m.price} ₺</span></div>
        <ul class="mg-cl">${lines.map(([a, b], i) => `<li class="l${i}"><b>${esc(a)}</b><small>${esc(b)}</small></li>`).join('')}</ul>
        <div class="mg-cvn"><small>Kapakta</small><b>${esc(c.name || '')}</b>${c.age ? `<small>${esc(c.age)}${c.city ? ` · ${esc(c.city)}` : ''}</small>` : ''}</div>
        <i class="mg-18">18+</i><i class="mg-bc"><span></span><small>86${String(is.no).padStart(4, '0')}${m.price}</small></i></div>` };
    }
    if (ty === 'ed') {
      const c = x.ed, E = D.ed;
      return { ty, title: 'Editörden', sub: c.name || '', h: `<div class="mg-kick">Editörden</div><h2 class="mg-h">Editörün mektubu</h2>
        <p>${esc(mgPk(key + 'e0', E.open))}</p><p>${esc(mgPk(key + 'e1', E.a))}</p><p>${esc(mgPk(key + 'e2', E.b))}</p><p><i>${esc(mgPk(key + 'e3', E.close))}</i></p>
        <div class="mg-sig">${avatar(c, 52)}<span><b>${esc(c.name || '')}</b><small>Genel Yayın Yönetmeni</small></span></div>` };
    }
    if (ty === 'ad' || ty === 'back') { const h = mgAdH(x, ty === 'back' ? 7 : j, ty === 'back' && is); const s = x.ads[(ty === 'back' ? 7 : j) % Math.max(1, x.ads.length)]; return h ? { ty, title: ty === 'back' ? 'Arka kapak' : 'Reklam', sub: s ? bbPlain(s.logo) : '', h } : null; }
    if (ty === 'shoot' || ty === 'face') {
      const face = ty === 'face', c = face ? x.face : x.cov, pics = mgPics(c), pic = pics[(face ? 0 : 1 + j) % Math.max(1, pics.length)];
      const kinds = face ? [['ayna', 2], ['bacak', 2]] : j ? [['gogus', 2], ['ciplak', 3]] : [['kiyafet', 1], ['ic', 1]], seen = [];
      const shots = kinds.map(([k, lv], n) => { const ph = PT().kinds[k] ? phMake(c, k, lv, { seed: `${key}:${ty}${j}${n}`, seen }) : null; if (ph) seen.push(ph.key); return ph; }).filter(Boolean);
      const name = mgPk(key + ty + j, D.shoots);
      return { ty, title: face ? 'Ayın yüzü' : 'Kapak çekimi', sub: `${name} · ${c.name || ''}`, h: `<div class="mg-sh${j % 2 ? ' alt' : ''}"><div class="mg-shp">${mgImg(pic)}<span class="mg-shc"><small>${face ? 'Ayın yüzü' : `Kapak çekimi · ${j + 1}`}</small><b>${esc(name)}</b><i>${esc(c.name || '')}</i></span></div>
        <div class="mg-shots">${shots.map(mgShot).join('')}</div>${face || j ? `<a class="mg-cta" href="#/fans/${esc(c.id)}">🫦 Setin tamamı CarmenFans'ta ›</a>` : ''}</div>` };
    }
    if (ty === 'talk') {
      const c = x.cov, f = mgFirst(c), qs = mgSort(key + ':q', D.talk).slice(0, 4), body = cmBody(c).filter(r => ['Boy', 'Vücut', 'Saç', 'Göz', 'Göğüs', 'Kalça', 'Bel'].includes(r[1]));
      return { ty, title: 'Röportaj', sub: `${f} ile baş başa`, h: `<div class="mg-kick">Röportaj</div><h2 class="mg-h">${esc(f + ' ile baş başa')}</h2>
        <div class="mg-tk">${avatar(c, 60)}<p class="mg-deck">Kapak kızımız çekimden sonra sorularımızı yanıtladı.</p></div>
        <dl class="mg-dl">${body.map(r => `<div><dt>${r[0]} ${esc(r[1])}</dt><dd>${esc(r[2])}</dd></div>`).join('')}</dl>
        ${qs.map(([q, A], i) => `<p class="mg-q">${esc(q)}</p><p class="mg-a"><b>${esc(f)}:</b> <span>${esc(mgPk(key + 'a' + i, A))}</span></p>`).join('')}
        <button type="button" class="mg-cta" data-mgchat="${esc(c.id)}">💬 Ona yaz</button>` };
    }
    if (ty === 'ses') {
      const s = x.ses[j];
      if (!s) return null;
      const c = x.g(8 + j), evs = [s.open, ...(s.steps || []), s.fin].filter(Boolean);
      return { ty, title: 'Seans', sub: `${s.icon} ${s.name}`, h: `<div class="mg-kick">🎬 Seans</div><h2 class="mg-h">${s.icon} ${esc(s.name)}</h2><p class="mg-deck">${esc(s.desc || '')}</p>
        <div class="mg-mod">${avatar(c, 40)}<span><small>Modelimiz</small><b>${esc(c.name || '')}</b></span></div>
        <ol class="mg-st">${evs.map((t, i) => { const e = evFind(t); return `<li${e ? ` data-mgev="${esc(e.id)}"` : ''}><i>${i + 1}</i><div><b>${esc((e && e.emojis) || '')} ${esc(t)}</b>${e && (e.story || e.desc) ? `<p>${esc(e.story || e.desc)}</p>` : ''}</div></li>`; }).join('')}</ol>
        <div class="mg-box"><b>🎉 Sonunda</b> <span>${esc(memFx(s))}</span></div>
        <button type="button" class="mg-cta" data-mgses="${esc(s.id)}" data-cid="${esc(c.id)}">💬 Bu seansı onunla yaşa</button><a class="mg-cta ghost" href="#/events/sahne-${esc(s.id)}">🎓 Ders</a>` };
    }
    if (ty === 'pos') {
      const L = x.pos.slice(j * 3, j * 3 + 3);
      if (!L.length) return null;
      const t = j ? 'Okurların favorileri' : 'Bu ayın pozisyonları';
      return { ty, title: 'Pozisyonlar', sub: t, h: `<div class="mg-kick">🧭 Pozisyonlar</div><h2 class="mg-h">${t}</h2><div class="mg-pos">${L.map(e => { const lv = mgN(key + e.id + 'lv', 3);
        return `<article data-mgev="${esc(e.id)}"><span class="mg-pe">${esc(e.emojis || '💞')}</span><div><b>${esc(e.title)}</b><p>${esc(e.story || e.desc)}</p>
          <span class="mg-pm"><span class="mg-lv l${lv}"><i></i><i></i><i></i></span><small>Zorluk</small> <b>${esc(D.pos.lv[lv])}</b> · <small>${esc(mgPk(key + e.id + 'w', D.pos.who))}</small></span>
          <p class="mg-tip">💡 <span>${esc(mgPk(key + e.id + 't', D.pos.tip))}</span></p></div></article>`; }).join('')}</div>` };
    }
    if (ty === 'edu') { const a = x.edu[j]; return a ? { ty, title: 'Seks eğitimi', sub: a.t, h: mgEduH(a, x.wr) } : null; }
    if (ty === 'class') {
      const L = x.cls;
      return L.length ? { ty, title: 'Kişisel ilanlar', sub: `${L.length} yeni ilan`, h: `<div class="mg-kick">Kişisel ilanlar</div><h2 class="mg-h">Seni bekleyenler</h2><p class="mg-deck">Dokun, ilanı aç; sohbet onun sayfasından başlar.</p>
        <div class="mg-cls">${L.map(c => `<a href="${mgHref(c)}"><span>${mgImg(c.photo)}</span><b>${esc(mgFirst(c))}${c.age ? `, ${esc(c.age)}` : ''}</b><small>${esc(c.city || c.job || '')}</small><i>${esc(cmPick(c, 'hsl', c.goth ? HOME_HOT_GT : HOME_HOT))}</i></a>`).join('')}</div>` } : null;
    }
    return null;
  }
  const mgToc = P => `<div class="mg-kick">İçindekiler</div><h2 class="mg-h">Bu sayıda</h2><ol class="mg-toc">${P.map((p, i) => ['toc', 'cover'].includes(p.ty) ? '' : `<li data-mggo="${i}"><b>${i + 1}</b><span><span>${esc(p.title)}</span>${p.sub ? `<small>${esc(p.sub)}</small>` : ''}</span></li>`).join('')}</ol>`;
  // 📚 sayının bütün sayfaları (çift sayıda: arka kapak son yaprağın arkası olur)
  function mgBuild(m, is) {
    const D = MG(), key = is.id, G = mgGirls(key), g = i => G.length ? G[i % G.length] : null;
    if (!G.length) return [];
    const SC = scenesOk().filter(s => evFind(s.open)), scp = SC.filter(s => !m.scat || m.scat.includes(scCatId(s)));
    const ep = D.edu.filter(a => !a.only || a.only === m.k);
    const x = { g, cov: g(0), face: g(1), ed: g(2), wr: g(3), cls: G.length > 4 ? G.slice(4, 12) : G.slice(0, 8),
      ses: mgSort(key + ':s', scp.length >= 2 ? scp : SC).slice(0, 2),
      pos: mgSort(key + ':p', allEvents().filter(e => (m.pcat || []).includes(e.cat) && (e.story || e.desc))).slice(0, 6),
      edu: [...ep.filter(a => a.k === m.edu), ...mgSort(key + ':e', ep.filter(a => a.k !== m.edu))].slice(0, 3),
      ads: mgSort(key + ':a', netSites().filter(s => D.ads[s.k])) };
    const cnt = {}, P = [];
    m.plan.forEach(ty => { const j = cnt[ty] = (cnt[ty] || 0) + 1, pg = mgPage(m, is, x, ty, j - 1); if (pg) P.push(pg); });
    if (P.length % 2) { const ad = mgPage(m, is, x, 'ad', 5); if (ad) P.splice(P.length - 1, 0, ad); }
    const toc = P.find(p => p.ty === 'toc');
    if (toc) toc.h = mgToc(P);
    return P;
  }
  const mgPg = (p, i, m, is) => p ? `<div class="mg-p mg-p-${p.ty}"><div class="mg-pc">${p.h}</div>${['cover', 'ad', 'back', 'ncover', 'ntitle', 'nblank', 'nback'].includes(p.ty) ? '' : p.fo != null ? `<header class="mg-nrh">${p.fo}</header><footer class="mg-nfo">${i + 1}</footer>` : `<footer class="mg-fo"><span>${mgName(m)}</span><span>${mgDate(is)}</span><b>${i + 1}</b></footer>`}</div>` : '<div class="mg-p mg-blank"></div>';
  // 📕 raftaki kapak (bayi + ana sayfa kartı)
  const mgCov = (is, big, st) => { const c = mgGirls(is.id)[0], lp = st.last[is.id];
    return `<a class="mg-rk${big ? ' big' : ''} mg-${is.m.k}" href="#/dergi/${is.id}" style="${mgVars(is.m)}"><span class="mg-mini">${mgImg(mgPics(c)[0])}<b>${mgName(is.m)}</b><small>Sayı ${is.no}</small>${is.now ? '<em>Yeni sayı</em>' : ''}${st.read[is.id] ? `<i>${lp ? `🔖 s. ${lp + 1}` : '✓'}</i>` : ''}</span><small>${mgDate(is)}</small></a>`; };
  // 🏠 ana sayfa kartı: bu ayın dört kapağı + kaldığın yer
  function mgHomeCard() {
    const T = MG().titles, st = mgState(), at = mgFind(st.at), unread = T.filter(m => !st.read[mgIssues(m)[0].id]).length;
    if (!T.length || !cmAll().some(c => c.photo)) return '';
    return `${MG_CSS}<div class="hl-sec"><h3>📖 Carmen<i>Mag</i> · bu ayın sayıları${unread ? ` · <em class="hl-news-nw">${unread} yeni</em>` : ''}</h3><a href="#/dergi">Bayi ›</a></div>
      <div class="mg-home"><div class="mg-hrow">${mgSort('home:' + new Date().toDateString(), T).sort((a, b) => !!st.read[mgIssues(a)[0].id] - !!st.read[mgIssues(b)[0].id]).slice(0, 2).map(m => mgCov(mgIssues(m)[0], false, st)).join('')}</div>
        <div class="mg-hfoot"><span>Sayfaları gerçek dergi gibi çevir: seanslar, pozisyonlar, seks eğitimi</span>${at ? `<a class="btn primary sm" href="#/dergi/devam">🔖 Kaldığın yerden: ${mgName(at.m)} · Sayı ${at.no}</a>` : '<a class="btn primary sm" href="#/dergi">📖 Bayiye git</a>'}</div></div>`;
  }
  // 🫂 DeepHugging (v1178): js/data/deephug.js Stories.DH yuvalı kalıplar → betimlemeli mesaj. Site #/deephug (hub / atolye / koleksiyon / sira),
  // sohbet ⋮ → 🫂 Derin mesajlar (th.dhOn): olayda senin (eventMessages) ve onun (botReply) mesajı %45 buradan. Kayıt amor-stories:deephug. Sadece Türkçe
  const DH = () => Stories.DH || { K: [], S: {}, PH: {}, SP: {}, TH: {}, YER: {}, YER_HER: {} };
  const DH_KEY = 'amor-stories:deephug';
  function dhSt() {
    let s = null;
    try { s = JSON.parse(localStorage.getItem(DH_KEY) || 'null'); } catch (e) { s = null; }
    s = s && typeof s === 'object' ? s : {};
    return { saved: Array.isArray(s.saved) ? s.saved : [], like: s.like || {}, use: s.use || {}, off: s.off || {} };
  }
  const dhPut = s => { try { localStorage.setItem(DH_KEY, JSON.stringify(s)); } catch (e) { } };
  const dhLow = x => String(x || '').toLocaleLowerCase('tr');
  const DH_SKIP = /mode|daily|drink|undress|dress|condom|protect|pill|test|pregnan|role|interrupt|place/;
  function dhPhase(e) {
    if (!e) return '';
    const l = dhLow(catOfEv(e).label), tg = (e.tags || []).map(dhLow);
    if (l === 'cumming' || tg.includes('boşalma')) return 'cum';
    if (tg.includes('gündelik') || DH_SKIP.test(l)) return '';
    if (isPosEv(e)) return 'pos';
    return /after|cool/.test(l) ? 'af' : 'fp';
  }
  function dhSpot(e) {
    const t = dhLow(e && e.title), tg = ((e && e.tags) || []).map(dhLow);
    if (/oral|mouth|throat|swallow|facial|face|blowjob/.test(t)) return 'oral';
    if (tg.includes('vajinal') || tg.includes('anal') || /creampie|inside|cumflation|filled|internal/.test(t)) return 'in';
    return 'out';
  }
  const dhYerK = e => { const z = e ? cumZoneOf(e.title) : '', t = dhLow(e && e.title); return ['gogus', 'kalca', 'bacak'].includes(z) ? z : /tit|boob|chest/.test(t) ? 'gogus' : /ass|butt|back/.test(t) ? 'kalca' : /leg|thigh/.test(t) ? 'bacak' : 'ten'; };
  const dhSaat = () => { const m = worldNow().min; return m < 360 ? 'gecenin bu saatinde' : m < 720 ? 'sabahın ışığında' : m < 1080 ? 'gün ortasında' : 'akşamın loşluğunda'; };
  // {yuva} doldurma: aynı mesajda bir yuvadan aynı parça iki kez gelmez; {o} / {sen} sona kalır (dhName)
  function dhFill(t, x) {
    const D = DH(), used = {}, bw = Stories.ME_BODY_WORDS || {};
    const sz = p => (x.ch && szOfCh(x.ch, p === 'gogus' ? 'boob' : 'butt')) || 'mid';
    const body = (p, h) => { const w = (bw[p + (h || '')] || {})[sz(p)]; return w && w.length ? pick(w) : h ? '' : p === 'gogus' ? 'yumuşacık' : 'dolgun'; };
    // 🍆🌸 boyutlu yuva (D.SZK): dk → x.dk · hole → x.hole + x.hsz (yoksa vag / mid)
    const pool = k => { const v = D.S[k], z = (D.SZK || {})[k]; if (Array.isArray(v) || !v) return v || []; const key = z === 'dk' ? x.dk || 'mid' : (x.hole || 'vag') + (x.hsz || 'mid'); return v[key] || v.mid || v.vagmid || []; };
    const slot = k => { const a = pool(k).filter(s => !(used[k] || []).includes(s)); if (!a.length) return ''; const s = pick(a); (used[k] = used[k] || []).push(s); return s; };
    let out = String(t), n = 0;
    while (/\{(?!o\}|sen\})[a-zA-Z]+\}/.test(out) && n++ < 6) out = out.replace(/\{([a-zA-Z]+)\}/g, (m, k) => {
      if (k === 'o' || k === 'sen') return m;
      if (k === 'gogus' || k === 'kalca') return body(k);
      if (k === 'gogusHis' || k === 'kalcaHis') return body(k.slice(0, -3), 'His');
      if (k === 'saat') return dhSaat();
      if (k === 'yer') return pick((x.side === 'her' ? D.YER_HER : D.YER)[x.yer || 'ten'] || D.YER.ten || ['teninin']);
      return slot(k);
    });
    return out.replace(/\s+([,.…;])/g, '$1').replace(/\s{2,}/g, ' ').trim().replace(/(^|[.!?]\s+)([a-zçğıöşü])/g, (m, a, b) => a + b.toLocaleUpperCase('tr'));
  }
  let dhRecent = [];
  // kalıp şablonları: dizi ya da { pos: [], cum: [] } (faza göre) · dhTsAll: hepsi (Parçalar sayfası)
  const dhTs = (k, ph) => Array.isArray(k.t) ? k.t : k.t[ph] || Object.values(k.t)[0] || [];
  const dhTsAll = k => Array.isArray(k.t) ? k.t : Object.values(k.t).flat();
  // 🐕🛏️🍑 pozisyon: Misyoner (anal değil) · Anal Doggy = arkadan anal (misyoner / cowgirl / kucak değil) · Doggy
  function dhPosK(pe, hole) {
    if (!pe) return '';
    const t = dhLow(pe.title), h = dhHole(pe) || hole;
    // 🍒🍑🦵 sürtünme (girişsiz): meme arası · arkadan kalça arası · bacak arası (başlıkta arkadan izi yoksa önden)
    if (/titfuck|titjob|tit job|paizuri|boob ?job/.test(t)) return 'rmeme';
    if (/hotdog|buttjob|butt job/.test(t)) return 'rkalca';
    if (/legjob|leg job|thighjob|thigh job|thigh slide|intercrural/.test(t)) return /back|behind|doggy|spoon|reverse|bent|standing|bench/.test(t) ? 'rbacakArka' : 'rbacakOn';
    if (/missionary/.test(t) && h !== 'anal') return 'mis';
    if (h === 'anal' && !/missionary|cowgirl|reverse|ride|riding|lap|face|spoon|amazon/.test(t)) return 'analdoggy';
    return /doggy|from behind|bent/.test(t) ? 'doggy' : '';
  }
  // 🧱 ayakta: yatak yok listesi (ME_BED_SKIP) ya da başlıkta duvar / ayakta / duş / masa…; yoksa 🛏️ yatakta
  const DH_STAND = /standing|wall|shower|desk|counter|railing|stairs|table|hood|sink|ladder|booth|stall|lift|against/;
  const dhStand = (...evs) => evs.some(x => x && ((Stories.ME_BED_SKIP || []).includes(x.title) || DH_STAND.test(dhLow(x.title)))) ? 'ayakta' : 'yatak';
  // x: { side, ph, sp, ch, hug, th, kid, yer, any } → { k, text } (text içinde {o} / {sen} ham)
  function dhMake(x) {
    const D = DH(), st = dhSt();
    const ok = k => k.side === x.side && k.ph.includes(x.ph) && (!k.sp || !x.sp || k.sp.includes(x.sp)) && (x.any || !st.off[k.id]) && (!x.th || k.th === x.th) && (!x.kid || k.id === x.kid) && (!k.hole || !!x.hole)
      && (!k.pk || k.pk === x.pk) && (!k.st || k.st === (x.st || 'yatak'));
    let ks = D.K.filter(ok);
    if (x.hug && !x.th && !x.kid) { const hk = ks.filter(k => k.th === 'sarilma' || k.th === 'dalga'); if (hk.length) ks = hk; }
    // 🐕🛏️🍑 pozisyona özel kalıp varsa çoğunlukla o (sarılmada daha da çok)
    // 🍒🍑🦵 sürtünmede içeri giriş anlatan genel kalıplar yok: ön sevişme / seksde yalnız o sürtünmenin kalıbı, boşalmada o + pozisyonsuz dışarı boşalma kalıpları
    const rubK = /^r/.test(x.pk || '');
    if (rubK && !x.kid) ks = ks.filter(k => k.pk === x.pk || (x.ph === 'cum' && !k.pk && !k.hole));
    if (x.pk && !x.kid) { const pk = ks.filter(k => k.pk); if (pk.length && Math.random() < (rubK ? .7 : x.hug ? .75 : .6)) ks = pk; }
    if (!ks.length) return null;
    const w = ks.map(k => 1 + Math.min(5, +st.like[k.id] || 0));
    let r = Math.random() * w.reduce((a, b) => a + b, 0), k = ks[ks.length - 1];
    for (let i = 0; i < ks.length; i++) { r -= w[i]; if (r <= 0) { k = ks[i]; break; } }
    let text = '';
    const ts = dhTs(k, x.ph);
    for (let i = 0; i < 4; i++) { text = dhFill(pick(ts), x); if (!dhRecent.includes(text)) break; }
    dhRecent = [text, ...dhRecent].slice(0, 20);
    return { k, text };
  }
  // 🍆 senin Dick Size'ın → small / mid / big / huge · 🌸🍑 olayın deliği (vajinal / anal etiketi) + onun Pussy / Anal Size'ı → tight / mid / loose
  const dhDk = () => ((Stories.ME_DICK || {}).size || {})[S().user.dick] || 'mid';
  const dhHole = e => { const tg = ((e && e.tags) || []).map(dhLow); return tg.includes('anal') ? 'anal' : tg.includes('vajinal') ? 'vag' : ''; };
  const dhHsz = (ch, hole) => (ch && hole && (DH().HOLE_SZ || {})[traitVal(ch, hole === 'anal' ? 'Anal Size' : 'Pussy Size')]) || 'mid';
  const dhName = (t, ch, sen) => String(t).replace(/\{o\}/g, String((ch || {}).name || '').split(' ')[0] || 'o').replace(/\{sen\}/g, sen || 'canım');
  // 💬 sohbet: olay → mesaj ('' = bu olaya uymuyor). ⭐ koleksiyondakiler %35 önce; kadın profilde sadece ön sevişme / sonrası
  function dhGen(side, e, ch, o = {}) {
    const ph = dhPhase(e);
    if (!ph || (meFemale() && ph !== 'fp' && ph !== 'af')) return '';
    const sp = ph === 'cum' ? dhSpot(e) : '', st = dhSt();
    const sv = st.saved.filter(s => s.side === side && s.ph === ph && (!s.sp || !sp || s.sp === sp));
    let text = '';
    if (sv.length && Math.random() < .35) text = pick(sv).text;
    else {
      // o.pos: sohbetteki o anki pozisyon (boşalmada hangi pozisyonda olduğunuz)
      // 🍒🍑🦵 sürtünme olayı (pozisyon kategorisinde olmasa da) kendi adından; değilse pozisyon olayı ya da o anki pozisyon
      const pe = isPosEv(e) || /^r/.test(dhPosK(e, '')) ? e : o.pos || null, hole = dhHole(e) || (ph === 'cum' && sp === 'in' ? dhHole(pe) : '');
      const r = dhMake({ side, ph, sp, ch, hug: o.hug, yer: dhYerK(e), dk: dhDk(), hole, hsz: dhHsz(ch, hole), pk: dhPosK(pe, hole), st: dhStand(e, pe) });
      if (!r) return '';
      text = r.text;
      st.use[r.k.id] = (+st.use[r.k.id] || 0) + 1;
      dhPut(st);
    }
    return dhName(text, ch, o.sen);
  }
  const DH_CSS = `<style>
    .ws-dh,html:has(.ws-dh){--dh1:#d97a00;--dh2:#e0336f;--dhb:#fff7f2;--dhc:#ffffff;--dhl:#f0d9de;--dht:#2a1630;--dhm:#7d6683;--dhs:rgba(42,22,48,.06)}
    html[data-theme=dark] .ws-dh,html[data-theme=dark]:has(.ws-dh){--dh1:#ffb020;--dh2:#ff5d8f;--dhb:#140b16;--dhc:#1f1424;--dhl:#3a2740;--dht:#f6eef7;--dhm:#b9a8bd;--dhs:rgba(255,255,255,.06)}
    .ws-dh{background:var(--dhb);color:var(--dht);min-height:100vh;min-height:100dvh}
    html:has(.ws-dh),body:has(.ws-dh),#view:has(.ws-dh){background:var(--dhb)}
    .ws-dh .dh{max-width:980px;margin:0 auto}
    .ws-dh .dh-hero{border:1px solid var(--dhl);border-radius:14px;padding:18px 16px;margin-bottom:14px;background:linear-gradient(135deg,rgba(255,176,32,.14),rgba(255,93,143,.14))}
    .ws-dh .dh-hero h1{margin:0 0 6px;font-size:1.5rem;background:linear-gradient(90deg,var(--dh1),var(--dh2));-webkit-background-clip:text;background-clip:text;color:transparent}
    .ws-dh .dh-hero p{margin:0 0 6px}.ws-dh .dh-hero small{display:block;color:var(--dhm);margin-bottom:10px}
    .ws-dh .dh-filters{display:flex;gap:6px;overflow-x:auto;padding-bottom:6px;margin-bottom:4px}
    .ws-dh .dh-chip{flex:none;border:1px solid var(--dhl);background:var(--dhc);color:var(--dht);border-radius:999px;padding:5px 11px;font:inherit;font-size:.85rem;cursor:pointer}
    .ws-dh .dh-chip.on{border-color:var(--dh1);background:rgba(255,176,32,.18)}
    .ws-dh .dh-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px;margin-top:10px}
    .ws-dh .dh-card{background:var(--dhc);border:1px solid var(--dhl);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px;min-width:0}
    .ws-dh .dh-card.off{opacity:.5}
    .ws-dh .dh-card header{display:flex;gap:10px;align-items:center}.ws-dh .dh-ic{font-size:1.6rem}
    .ws-dh .dh-card header b{display:block}.ws-dh .dh-card header small{color:var(--dhm);font-family:monospace;font-size:.78rem}
    .ws-dh .dh-tags{display:flex;flex-wrap:wrap;gap:4px}.ws-dh .dh-tags span{font-size:.72rem;border-radius:6px;padding:2px 6px;background:var(--dhs);color:var(--dhm)}
    .ws-dh .dh-out{margin:0;font-size:.92rem;line-height:1.45;border-left:3px solid var(--dh2);padding:6px 10px;background:rgba(255,93,143,.07);border-radius:0 8px 8px 0;overflow-wrap:anywhere}
    .ws-dh .dh-card footer,.ws-dh .dh-acts{display:flex;gap:6px;align-items:center;flex-wrap:wrap;font-size:.82rem;color:var(--dhm)}
    .ws-dh .dh-card footer button,.ws-dh .dh-acts button{border:1px solid var(--dhl);background:transparent;color:var(--dht);border-radius:8px;padding:4px 9px;font:inherit;cursor:pointer}
    .ws-dh .dh-form{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;background:var(--dhc);border:1px solid var(--dhl);border-radius:12px;padding:12px}
    .ws-dh .dh-form label{display:flex;flex-direction:column;gap:4px;font-size:.8rem;color:var(--dhm)}
    .ws-dh .dh-form select{background:var(--dhb);color:var(--dht);border:1px solid var(--dhl);border-radius:8px;padding:7px;font:inherit;min-width:0}
    .ws-dh .dh-gen{margin:12px 0;width:100%}
    .ws-dh .dh-res{display:flex;flex-direction:column;gap:10px}
    .ws-dh .dh-res article{background:var(--dhc);border:1px solid var(--dhl);border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px}
    .ws-dh .dh-res small{color:var(--dhm)}
    .ws-dh .dh-empty{color:var(--dhm);text-align:center;padding:24px 8px}
    .ws-dh .dh-rank{width:100%;border-collapse:collapse;font-size:.88rem}
    .ws-dh .dh-rank td,.ws-dh .dh-rank th{padding:8px 6px;border-bottom:1px solid var(--dhl);text-align:left}
    .ws-dh .dh-rank th{color:var(--dhm);font-weight:600}.ws-dh .dh-rank td:first-child{color:var(--dh1);font-weight:700}
    .ws-dh .dh-out i{color:var(--dh1);font-style:normal}
    .ws-dh .dh-q{width:100%;box-sizing:border-box;margin:6px 0 10px;padding:9px 12px;border-radius:10px;border:1px solid var(--dhl);background:var(--dhc);color:var(--dht);font:inherit}
    .ws-dh .dh-sls{display:flex;flex-direction:column;gap:8px}
    .ws-dh .dh-sl{background:var(--dhc);border:1px solid var(--dhl);border-radius:12px;padding:0 12px}
    .ws-dh .dh-sl summary{cursor:pointer;padding:11px 0;display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 10px;list-style:none}
    .ws-dh .dh-sl summary::-webkit-details-marker{display:none}
    .ws-dh .dh-sl summary span{font-weight:600}.ws-dh .dh-sl summary small{color:var(--dhm);font-family:monospace;font-size:.78rem}
    .ws-dh .dh-sl ul{margin:0 0 10px;padding-left:18px;display:flex;flex-direction:column;gap:5px;font-size:.9rem;line-height:1.4}
    .ws-dh .dh-sl li{overflow-wrap:anywhere}.ws-dh .dh-sl li::marker{color:var(--dh2)}
    .ws-dh .dh-sl h4{margin:8px 0 6px;font-size:.85rem;color:var(--dh1)}.ws-dh .dh-sl h4 small{color:var(--dhm);font-weight:400}
    .ws-dh .dh-use{margin:0 0 12px;font-size:.78rem;color:var(--dhm);border-top:1px dashed var(--dhl);padding-top:8px}
  </style>`;
  const dhSideL = s => s === 'me' ? '🗣️ Ben' : '💬 O';
  const dhSample = k => { const ph = k.ph[0], r = dhMake({ side: k.side, ph, sp: ph === 'cum' ? (k.sp || ['in'])[0] : '', kid: k.id, yer: 'ten', any: true, dk: dhDk(), hole: k.pk === 'analdoggy' ? 'anal' : 'vag', pk: k.pk, st: k.st }); return r ? dhName(r.text, { name: (chars()[0] || {}).name || 'Carmen' }, 'aşkım') : ''; };
  function dhCard(k, st) {
    const D = DH(), th = D.TH[k.th] || ['✨', k.th], off = !!st.off[k.id];
    return `<article class="dh-card${off ? ' off' : ''}" data-dhk="${esc(k.id)}"><header><span class="dh-ic">${k.ic}</span><div><b>${esc(k.n)}</b><small>deephug/${esc(k.id.replace(/^dh_/, ''))}</small></div></header>
      <div class="dh-tags"><span>${dhSideL(k.side)}</span>${k.ph.map(p => `<span>${D.PH[p] || p}</span>`).join('')}${(k.sp || []).map(s => `<span>${D.SP[s] || s}</span>`).join('')}${k.pk ? `<span>${(D.PK || {})[k.pk] || k.pk}</span>` : ''}${k.st ? `<span>${(D.ST || {})[k.st] || k.st}</span>` : ''}<span>${th[0]} ${esc(th[1])}</span></div>
      <p class="dh-out">${esc(dhSample(k))}</p>
      <footer><button type="button" data-dhlike="${esc(k.id)}">❤️ ${+st.like[k.id] || 0}</button><span>⬇️ ${+st.use[k.id] || 0}</span><button type="button" data-dhtry="${esc(k.id)}">🧪 Dene</button><button type="button" data-dhoff="${esc(k.id)}">${off ? '▶️ Aç' : '⏸️ Kapat'}</button></footer></article>`;
  }
  const dhRaw = t => esc(t).replace(/\{o\}/g, '<i>‹adı›</i>').replace(/\{sen\}/g, '<i>‹hitap›</i>');
  function renderDeepHug(id) {
    const D = DH(), st = dhSt();
    const page = (url, body) => { view.innerHTML = DH_CSS + wsPage('dh', 'Deep<i>Hugging</i>', 'deephugging.co' + url, id ? '#/deephug' : '#/booble', `<div class="page-pad dh">${body}</div>`); };
    if (id === 'atolye') return renderDeepHugLab();
    if (id === 'koleksiyon') {
      page('/koleksiyon', `<div class="dh-hero"><h1>⭐ Koleksiyonum</h1><p>Atölyede kaydettiğin ${st.saved.length} mesaj.</p><small>🫂 Derin mesajlar açıkken sohbette önce bunlar denenir (%35). ‹adı› ve ‹hitap› sohbette doldurulur.</small></div>
        <div class="dh-res">${st.saved.map((s, i) => `<article><small>${dhSideL(s.side)} · ${D.PH[s.ph] || s.ph}${s.sp ? ' · ' + (D.SP[s.sp] || s.sp) : ''}</small><p class="dh-out">${dhRaw(s.text)}</p><div class="dh-acts"><button type="button" data-dhdel="${i}">🗑️ Sil</button></div></article>`).join('') || '<p class="dh-empty">Henüz kayıt yok. 🧪 Atölyede üret, beğendiklerini ⭐ kaydet.</p>'}</div>`);
      view.querySelectorAll('[data-dhdel]').forEach(b => b.onclick = () => { const s = dhSt(); s.saved.splice(+b.dataset.dhdel, 1); dhPut(s); renderDeepHug('koleksiyon'); });
      return;
    }
    // 🧩 cümle parçaları: her yuva (D.S) başlıklı ve sayılı, boyutlu yuvalar alt gruplu (D.SZL), kullanan kalıplar, arama
    if (id === 'parcalar') {
      const pf = ui.dhPF = ui.dhPF || { side: '', q: '' }, SL = D.SL || {}, SZL = D.SZL || {};
      const uses = k => D.K.filter(x => dhTsAll(x).some(t => t.includes('{' + k + '}')));
      const li = a => `<ul>${a.map(s => `<li>${dhRaw(s)}</li>`).join('')}</ul>`;
      const keys = Object.keys(D.S).filter(k => !pf.side || (SL[k] || ['diger'])[0] === pf.side);
      const n = k => { const v = D.S[k]; return Array.isArray(v) ? v.length : Object.values(v).reduce((a, b) => a + b.length, 0); };
      const chip = (v, l) => `<button type="button" class="dh-chip${pf.side === v ? ' on' : ''}" data-dhps="${v}">${l}</button>`;
      page('/parcalar', `<div class="dh-hero"><h1>🧩 Cümle parçaları</h1><p>${Object.keys(D.S).length} yuva · ${Object.keys(D.S).reduce((a, k) => a + n(k), 0)} parça</p>
          <small>Kalıplardaki her {yuva} buradaki listeden rastgele bir parçayla dolar; bir mesajda aynı parça iki kez gelmez. 🍆🌸 boyutlu yuvalar Dick Size ve Pussy / Anal Size'a göre alt listeden seçilir.</small></div>
        <div class="dh-filters">${chip('', 'Hepsi')}${chip('me', '🗣️ Ben')}${chip('her', '💬 O')}</div>
        <input class="dh-q" id="dhQ" type="search" placeholder="🔍 Parçalarda ara (ör. zevkten, sarıl, daracık)" value="${esc(pf.q)}">
        <div class="dh-sls">${keys.map(k => {
          const v = D.S[k], m = SL[k] || ['diger', '🧩', k], u = uses(k);
          const body = Array.isArray(v) ? li(v) : Object.entries(v).map(([z, a]) => `<h4>${esc(SZL[z] || z)} <small>${a.length}</small></h4>${li(a)}`).join('');
          return `<details class="dh-sl"><summary><span>${m[1]} ${esc(m[2])}</span><small>${dhSideL(m[0])} · {${esc(k)}} · ${n(k)}</small></summary>${body}
            ${u.length ? `<p class="dh-use">Kullanan kalıplar: ${u.map(x => `${x.ic} ${esc(x.n)}`).join(' · ')}</p>` : ''}</details>`;
        }).join('')}</div>`);
      view.querySelectorAll('[data-dhps]').forEach(b => b.onclick = () => { pf.side = b.dataset.dhps; renderDeepHug('parcalar'); });
      const q = $('#dhQ'), flt = () => {
        const s = dhLow(q.value.trim());
        pf.q = q.value;
        view.querySelectorAll('.dh-sl').forEach(d => {
          let hit = 0;
          d.querySelectorAll('li').forEach(l => { const ok = !s || dhLow(l.textContent).includes(s); l.hidden = !ok; hit += ok; });
          d.querySelectorAll('h4').forEach(h => { const ul = h.nextElementSibling; h.hidden = !!s && ![...ul.children].some(l => !l.hidden); });
          d.hidden = !!s && !hit;
          d.open = !!s && hit > 0;
        });
      };
      q.oninput = flt;
      if (pf.q) flt();
      return;
    }
    if (id === 'sira') {
      const ks = D.K.slice().sort((a, b) => ((+st.like[b.id] || 0) * 3 + (+st.use[b.id] || 0)) - ((+st.like[a.id] || 0) * 3 + (+st.use[a.id] || 0)));
      page('/sira', `<div class="dh-hero"><h1>📊 Sıralama</h1><p>En çok beğenilen ve sohbette en çok kullanılan kalıplar.</p></div>
        <table class="dh-rank"><thead><tr><th>#</th><th>Kalıp</th><th>Taraf</th><th>❤️</th><th>⬇️</th></tr></thead><tbody>${ks.map((k, i) => `<tr><td>${i + 1}</td><td>${k.ic} ${esc(k.n)}</td><td>${dhSideL(k.side)}</td><td>${+st.like[k.id] || 0}</td><td>${+st.use[k.id] || 0}</td></tr>`).join('')}</tbody></table>`);
      return;
    }
    const f = ui.dhF = ui.dhF || { side: '', ph: '', th: '' };
    const ks = D.K.filter(k => (!f.side || k.side === f.side) && (!f.ph || k.ph.includes(f.ph)) && (!f.th || k.th === f.th));
    const chip = (key, v, l) => `<button type="button" class="dh-chip${f[key] === v ? ' on' : ''}" data-dhf="${key}:${v}">${l}</button>`;
    const parts = Object.values(D.S).reduce((a, x) => a + x.length, 0);
    page('', `<div class="dh-hero"><h1>🫂 DeepHugging</h1><p>Daha etkili, daha betimlemeli mesajlar · ${D.K.length} kalıp · ${parts} cümle parçası · ⭐ ${st.saved.length} kayıtlı</p>
        <small>Sohbette ⋮ → 🫂 Derin mesajlar açıkken olaylarda senin ve onun mesajlarının bir kısmı buradan üretilir. Beğendiğin kalıp daha sık seçilir, kapattığın hiç seçilmez.</small>
        <a class="btn primary sm" href="#/deephug/atolye">🧪 Atölyeye git</a> <a class="btn sm" href="#/deephug/parcalar">🧩 Cümle parçaları</a></div>
      <div class="dh-filters">${chip('side', '', 'Hepsi')}${chip('side', 'me', '🗣️ Ben')}${chip('side', 'her', '💬 O')}</div>
      <div class="dh-filters">${chip('ph', '', 'Tüm fazlar')}${Object.entries(D.PH).map(([k, l]) => chip('ph', k, l)).join('')}</div>
      <div class="dh-filters">${chip('th', '', 'Tüm temalar')}${Object.entries(D.TH).map(([k, t]) => chip('th', k, t[0] + ' ' + t[1])).join('')}</div>
      <div class="dh-grid">${ks.map(k => dhCard(k, st)).join('') || '<p class="dh-empty">Bu filtrede kalıp yok.</p>'}</div>`);
    view.querySelectorAll('[data-dhf]').forEach(b => b.onclick = () => { const [k, v] = b.dataset.dhf.split(':'); f[k] = v; renderDeepHug(); });
    view.querySelectorAll('[data-dhlike]').forEach(b => b.onclick = () => { const s = dhSt(), k = b.dataset.dhlike; s.like[k] = (+s.like[k] || 0) + 1; dhPut(s); b.textContent = '❤️ ' + s.like[k]; });
    view.querySelectorAll('[data-dhoff]').forEach(b => b.onclick = () => {
      const s = dhSt(), k = b.dataset.dhoff;
      if (s.off[k]) delete s.off[k]; else s.off[k] = 1;
      dhPut(s);
      b.textContent = s.off[k] ? '▶️ Aç' : '⏸️ Kapat';
      b.closest('.dh-card').classList.toggle('off', !!s.off[k]);
    });
    view.querySelectorAll('[data-dhtry]').forEach(b => b.onclick = () => { ui.dhTry = b.dataset.dhtry; location.hash = '#/deephug/atolye'; });
  }
  function renderDeepHugLab() {
    const D = DH(), w = ui.dhW = ui.dhW || { side: 'me', ph: 'cum', sp: 'in', th: '', kid: '', ch: '', hole: 'vag', dk: '', hsz: '' };
    if (w.hole === undefined) Object.assign(w, { hole: 'vag', dk: '', hsz: '' });
    if (ui.dhTry) { const k = D.K.find(x => x.id === ui.dhTry); if (k) Object.assign(w, { kid: k.id, side: k.side, ph: k.ph[0], th: '', sp: k.sp ? k.sp[0] : w.sp, pk: k.pk || '', st: k.st || 'yatak' }); ui.dhTry = null; }
    const ch = chars().find(c => c.id === w.ch) || null, sen = ch ? hitapOf(ch) : 'aşkım';
    const opt = (v, l, cur) => `<option value="${esc(v)}"${v === cur ? ' selected' : ''}>${esc(l)}</option>`;
    if (/^r/.test(w.pk || '') && w.ph === 'cum') w.sp = 'out';
    const holeOn = w.ph === 'pos' || (w.ph === 'cum' && w.sp === 'in');
    if (w.pk === undefined) Object.assign(w, { pk: '', st: 'yatak' });
    const rubW = /^r/.test(w.pk || ''), pkOn = w.ph === 'fp' ? rubW : w.ph === 'pos' || w.ph === 'cum';
    const pk = pkOn ? w.pk : '', st = w.st || 'yatak';
    if (pk === 'analdoggy') w.hole = 'anal'; else if (pk && !rubW && w.hole !== 'vag') w.hole = 'vag';
    const hole = holeOn && !rubW ? w.hole : '';
    const dk = w.dk || dhDk(), hsz = w.hsz || dhHsz(ch, hole);
    const kOpts = D.K.filter(k => k.side === w.side && k.ph.includes(w.ph) && (!k.sp || w.ph !== 'cum' || k.sp.includes(w.sp)) && (!k.hole || !!hole) && (!k.pk || k.pk === pk) && (!k.st || k.st === st));
    if (w.kid && !kOpts.some(k => k.id === w.kid)) w.kid = '';
    view.innerHTML = DH_CSS + wsPage('dh', 'Deep<i>Hugging</i>', 'deephugging.co/atolye', '#/deephug', `<div class="page-pad dh">
      <div class="dh-hero"><h1>🧪 Atölye</h1><p>Olayı ve kızı seç, 5 varyant üret; beğendiğini ⭐ kaydet.</p><small>Kayıtlar 🫂 Derin mesajlar açıkken sohbette öncelikli kullanılır.</small></div>
      <div class="dh-form">
        <label>Taraf<select data-dhw="side">${opt('me', '🗣️ Ben (benim mesajım)', w.side)}${opt('her', '💬 O (karakterin cevabı)', w.side)}</select></label>
        <label>Faz<select data-dhw="ph">${Object.entries(D.PH).map(([k, l]) => opt(k, l, w.ph)).join('')}</select></label>
        ${w.ph === 'cum' ? `<label>Boşalma yeri<select data-dhw="sp">${Object.entries(D.SP).map(([k, l]) => opt(k, l, w.sp)).join('')}</select></label>` : ''}
        <label>Tema<select data-dhw="th">${opt('', 'Hepsi', w.th)}${Object.entries(D.TH).map(([k, t]) => opt(k, t[0] + ' ' + t[1], w.th)).join('')}</select></label>
        <label>Kalıp<select data-dhw="kid">${opt('', 'Rastgele', w.kid)}${kOpts.map(k => opt(k.id, k.ic + ' ' + k.n, w.kid)).join('')}</select></label>
        <label>Kız<select data-dhw="ch">${opt('', 'Örnek (Carmen)', w.ch)}${chars().map(c => opt(c.id, c.name, w.ch)).join('')}</select></label>
        ${w.ph !== 'af' ? `<label>Pozisyon<select data-dhw="pk">${opt('', 'Fark etmez', w.pk)}${Object.entries(D.PK || {}).filter(([k]) => w.ph !== 'fp' || /^r/.test(k)).map(([k, l]) => opt(k, l, w.pk)).join('')}</select></label>` : ''}
        ${holeOn && !rubW ? `<label>Yer<select data-dhw="st">${Object.entries(D.ST || {}).map(([k, l]) => opt(k, l, st)).join('')}</select></label>` : ''}
        ${holeOn && !rubW ? `<label>Delik<select data-dhw="hole">${opt('vag', '🌸 Vajinal', w.hole)}${opt('anal', '🍑 Anal', w.hole)}${opt('', 'Yok (sürtünme vb.)', w.hole)}</select></label>
        <label>Darlık<select data-dhw="hsz">${opt('', 'Kızdan (' + ({ tight: 'dar', mid: 'orta', loose: 'geniş' }[dhHsz(ch, w.hole)] || 'orta') + ')', w.hsz)}${opt('tight', 'Dar', w.hsz)}${opt('mid', 'Orta', w.hsz)}${opt('loose', 'Geniş', w.hsz)}</select></label>` : ''}
        <label>🍆 Alet<select data-dhw="dk">${opt('', 'Profilden (' + ({ small: 'küçük', mid: 'orta', big: 'büyük', huge: 'dev' }[dhDk()]) + ')', w.dk)}${opt('small', 'Küçük', w.dk)}${opt('mid', 'Orta', w.dk)}${opt('big', 'Büyük', w.dk)}${opt('huge', 'Dev', w.dk)}</select></label>
      </div>
      <button type="button" class="btn primary dh-gen" id="dhGo">🎲 5 varyant üret</button>
      <div class="dh-res" id="dhRes"></div></div>`);
    view.querySelectorAll('[data-dhw]').forEach(s => s.onchange = () => { w[s.dataset.dhw] = s.value; renderDeepHugLab(); });
    const box = $('#dhRes'), sp = w.ph === 'cum' ? w.sp : '';
    const go = () => {
      const out = [];
      for (let i = 0; i < 12 && out.length < 5; i++) {
        const r = dhMake({ side: w.side, ph: w.ph, sp, ch, th: w.th, kid: w.kid, yer: 'ten', any: true, dk, hole, hsz, pk, st });
        if (r && !out.some(x => x.text === r.text)) out.push(r);
      }
      ui.dhOut = out;
      box.innerHTML = out.map((r, i) => `<article><small>${r.k.ic} ${esc(r.k.n)}</small><p class="dh-out">${esc(dhName(r.text, ch || { name: 'Carmen' }, sen))}</p>
        <div class="dh-acts"><button type="button" data-dhsave="${i}">⭐ Kaydet</button><button type="button" data-dhcopy="${i}">📋 Kopyala</button></div></article>`).join('')
        || '<p class="dh-empty">Bu seçimde kalıp yok: tema ya da boşalma yerini değiştir.</p>';
      box.querySelectorAll('[data-dhsave]').forEach(b => b.onclick = () => {
        const r = ui.dhOut[+b.dataset.dhsave], s = dhSt();
        s.saved.unshift({ text: r.text, side: w.side, ph: w.ph, sp, k: r.k.id, at: Date.now() });
        s.saved = s.saved.slice(0, 200);
        dhPut(s);
        b.disabled = true; b.textContent = '⭐ Kaydedildi';
      });
      box.querySelectorAll('[data-dhcopy]').forEach(b => b.onclick = () => {
        const t = dhName(ui.dhOut[+b.dataset.dhcopy].text, ch || { name: 'Carmen' }, sen);
        try { navigator.clipboard.writeText(t).then(() => notify('Kopyalandı', '📋'), () => { }); } catch (e) { }
      });
    };
    $('#dhGo').onclick = go;
    go();
  }
  function renderMag(id) {
    const T = MG().titles;
    if (id === 'devam') { const at = mgState().at, is = mgNovFind(at) ? { id: at } : mgFind(at) || (T[0] && mgIssues(T[0])[0]); location.replace(is ? `#/dergi/${is.id}` : '#/dergi'); return; }
    const nb = mgNovFind(id);
    if (nb) return renderNovel(nb);
    if (id === 'egitim') return renderMagEdu();
    const is = id && mgFind(id);
    if (is) return renderMagRead(is);
    const st = mgState(), at = mgFind(st.at), atN = mgNovFind(st.at), cov = (is, big) => mgCov(is, big, st), NV = mgNovels();
    view.innerHTML = MG_CSS + wsPage('mag', 'Carmen<i>Mag</i>', 'carmenmag.com', '#/booble', `<div class="page-pad">
      <div class="mg-hero"><h1>📖 Dergi bayii</h1><p>${T.length} dergi · her ay yeni sayı · sayfaları gerçek dergi gibi çevir</p>${at ? `<a class="btn primary sm" href="#/dergi/devam">🔖 Kaldığın yerden: ${mgName(at.m)} · Sayı ${at.no}</a>` : atN ? `<a class="btn primary sm" href="#/dergi/devam">🔖 Kaldığın yerden: <bdi class="no-i18n">${esc(atN.t)}</bdi></a>` : ''}</div>
      ${NV.length ? `<section class="mg-shelf"><header><b>📚 Romanlar</b><small>Kitap gibi oku: ciltli kapak, bölümler, sayfa sayfa</small><span>${NV.length} roman</span></header><div class="mg-row mg-nrow">${NV.map(b => mgNovCov(b, st)).join('')}</div></section>` : ''}
      ${T.map(m => `<section class="mg-shelf" style="${mgVars(m)}"><header><b>${m.ic} ${mgName(m)}</b><small>${esc(m.tag)}</small><span>${m.price} ₺</span></header><div class="mg-row">${mgIssues(m).map((is, i) => cov(is, !i)).join('')}</div></section>`).join('')}
      <a class="mg-edulink" href="#/dergi/egitim"><span>🎓 Seks eğitimi arşivi</span> · <span>${MG().edu.length} yazı</span> ›</a></div>`);
  }
  function renderMagEdu() {
    const E = MG().edu, m = MG().titles.find(x => x.k === 'ten') || MG().titles[0];
    view.innerHTML = MG_CSS + wsPage('mag', 'Carmen<i>Mag</i>', 'carmenmag.com/egitim', '#/dergi', `<div class="page-pad narrow">
      <div class="mg-hero"><h1>🎓 Seks eğitimi</h1><p>Dergilerimizin eğitim köşelerindeki bütün yazılar. Bilmek, hazzı büyütür.</p></div>
      <div class="mg-elist">${E.map((a, i) => `<button type="button" class="mg-eit" data-mgedu="${i}"><span>${a.ic}</span><div><b>${esc(a.t)}</b><small>${esc(a.lead)}</small></div></button>`).join('')}</div></div>`);
    view.querySelectorAll('[data-mgedu]').forEach(b => b.onclick = () => sheet(`<div class="sheet-grip"></div>${MG_CSS}<div class="mg-sheetp" style="${m ? mgVars(m) : ''}">${mgEduH(E[+b.dataset.mgedu])}</div>`, 'light'));
  }
  function renderMagRead(is) {
    const m = is.m, P = mgBuild(m, is);
    if (!P.length) { view.innerHTML = MG_CSS + wsPage('mag', 'Carmen<i>Mag</i>', 'carmenmag.com', '#/dergi', '<div class="page-pad"><p class="mg-hint">Dergide çekim yapacak model yok: önce bir karakter ya da ilan gerekli.</p></div>'); return; }
    mgReader(m, is, P, `<b>${m.ic} ${mgName(m)}</b><span>Sayı ${is.no}</span><span>${mgDate(is)}</span>`, `carmenmag.com/${m.k}/${is.no}`);
  }
  // 📚 romanlar (v1115): Stories.MAGS.novels, #/dergi/roman-<k> → aynı okuyucu, kitap görünümü (.mg-nov). Metin çevrilmez (.no-i18n), sadece Türkçe
  const mgNovels = () => MG().novels || [];
  const mgNovFind = id => /^roman-/.test(id || '') ? mgNovels().find(b => b.k === id.slice(6)) : null;
  function mgNovPages(b) {
    const P = [{ ty: 'ncover', title: '', h: `<div class="mg-ncv"><small>${esc(b.au)}</small><b>${esc(b.t)}</b><i>${b.ic}</i><span>${esc(b.tag)}</span><em>CarmenMag Yayınları</em></div>` },
      { ty: 'ntitle', title: '', h: `<div class="mg-ntp"><small>${esc(b.au)}</small><h1>${esc(b.t)}</h1><span>Roman</span><p>${esc(b.epi)}</p><em>CarmenMag Yayınları · 18+</em></div>` }];
    b.ch.forEach(([t, ps], i) => { for (let j = 0; j < ps.length; j += 2) P.push({ ty: 'nch', title: j ? '' : `${i + 1}. ${t}`, fo: esc(b.t), h: `${j ? '' : `<div class="mg-nch"><small>Bölüm ${i + 1}</small><h2>${esc(t)}</h2></div>`}<div class="mg-ntx${j ? '' : ' first'}">${ps.slice(j, j + 2).map(p => `<p>${esc(p)}</p>`).join('')}</div>${j + 2 >= ps.length && i === b.ch.length - 1 ? '<div class="mg-nend">— Son —</div>' : ''}` }); });
    if (P.length % 2 === 0) P.push({ ty: 'nblank', title: '', h: '' });
    P.push({ ty: 'nback', title: '', h: `<div class="mg-nbk"><b>${esc(b.t)}</b><p>${esc(b.blurb)}</p><small>${esc(b.au)}</small><em>CarmenMag Yayınları · 18+</em><i class="mg-bc"><span></span><small>978605${String(+sysHash(b.k) % 1e6).padStart(6, '0')}</small></i></div>` });
    return P;
  }
  // 📕 raftaki roman (sırtı olan ciltli kitap)
  const mgNovCov = (b, st) => { const id = 'roman-' + b.k, lp = st.last[id];
    return `<a class="mg-nb" href="#/dergi/${id}" style="--m1:${b.c[0]};--m2:${b.c[1]}"><span class="mg-nbc no-i18n"><small>${esc(b.au)}</small><b>${esc(b.t)}</b><i>${b.ic}</i>${st.read[id] ? `<em>${lp ? `🔖 s. ${lp + 1}` : '✓'}</em>` : ''}</span><small class="no-i18n">${esc(b.tag)}</small></a>`; };
  function renderNovel(b) {
    mgReader({ k: 'nov', n: b.t, c: b.c, ic: b.ic }, { id: 'roman-' + b.k }, mgNovPages(b), `<b class="no-i18n">${b.ic} ${esc(b.t)}</b><span class="no-i18n">${esc(b.au)}</span>`, `carmenmag.com/roman/${b.k}`);
  }
  // 📖 ortak okuyucu (dergi sayısı + roman): üst satır, sahne, alt kontroller, içindekiler, klavye / yeniden boyut
  function mgReader(m, is, P, head, url) {
    const st = mgState(), nov = m.k === 'nov';
    st.read[is.id] = 1; st.at = is.id; mgState(st);
    view.innerHTML = MG_CSS + wsPage('mag', 'Carmen<i>Mag</i>', url, '#/dergi', `<div class="mg-rd mg-${m.k}" style="${mgVars(m)}">
      <div class="mg-hd">${head}<button type="button" class="btn ghost sm" id="mgToc">📑 İçindekiler</button></div>
      <div class="mg-stage" id="mgStage"><div class="mg-book${nov ? ' no-i18n' : ''}" id="mgBook"></div></div>
      <div class="mg-ctl"><button type="button" id="mgPrev" aria-label="Önceki sayfa">‹</button><input type="range" id="mgRng" min="1" max="${P.length}" value="1" aria-label="Sayfa"><span id="mgNo"></span><button type="button" id="mgNext" aria-label="Sonraki sayfa">›</button></div>
      <small class="mg-hint">Sayfanın kenarına dokun, kaydır ya da ← → tuşlarını kullan</small></div>`);
    $('#mgToc').onclick = () => { const sh = sheet(`<div class="sheet-grip"></div>${MG_CSS}<div class="mg-sheetp${nov ? ' mg-nov' : ''}" style="${mgVars(m)}">${nov ? `<div class="mg-kick">İçindekiler</div><ol class="mg-toc no-i18n">${P.map((p, i) => p.title ? `<li data-mggo="${i}"><b>${i + 1}</b><span><span>${esc(p.title)}</span></span></li>` : '').join('')}</ol>` : mgToc(P)}</div>`, 'light');
      sh.el.onclick = e => { const g = e.target.closest('[data-mggo]'); if (g) { sh.close(); ui.mgGoP && ui.mgGoP(+g.dataset.mggo); } }; };
    mgBook(m, is, P, st.last[is.id] || 0);
    if (!ui.mgWired) {
      ui.mgWired = 1;
      let tm;
      addEventListener('resize', () => { clearTimeout(tm); tm = setTimeout(() => { if ($('#mgBook') && ui.mgRe) ui.mgRe(); }, 180); });
      document.addEventListener('keydown', e => {
        if (!$('#mgBook') || !ui.mgStep || /INPUT|TEXTAREA|SELECT/.test((e.target && e.target.tagName) || '') || document.querySelector('.sheet-wrap')) return;
        if (e.key === 'ArrowRight') ui.mgStep(1); else if (e.key === 'ArrowLeft') ui.mgStep(-1);
      });
    }
  }  // 📖 kitap: yapraklar üst üste; çevrilen yaprak sol kenarından −180° döner (çift sayfada arkası sol sayfa olur)
  function mgBook(m, is, P, start) {
    const book = $('#mgBook'), stage = $('#mgStage');
    if (!book || !stage) return;
    const dim = () => {
      const aw = stage.clientWidth, two = aw >= 760;
      if (!two) return [two, Math.floor(aw)];
      const below = [...stage.parentNode.children].filter(x => x !== stage && x.offsetTop > stage.offsetTop).reduce((s, x) => s + x.offsetHeight, 0) + 28 + (parseFloat(getComputedStyle(view).paddingBottom) || 0);
      const ah = Math.max(260, innerHeight - stage.getBoundingClientRect().top - below);
      return [two, Math.floor(Math.min(aw / 2 - 8, ah * .7))];
    };
    const n = P.length, [two, w] = dim(), h = Math.floor(w / .7), L = two ? Math.ceil(n / 2) : n;
    ui.mgDim = [two, w];
    book.style.cssText = `--pw:${w}px;--ph:${h}px;--fs:${Math.max(12, Math.min(15.5, w / 27)).toFixed(1)}px`;
    book.className = `mg-book${two ? ' two' : ''}${w >= 430 ? ' wide' : ''}${book.classList.contains('no-i18n') ? ' no-i18n' : ''}`;
    stage.classList.toggle('one', !two);
    book.innerHTML = Array.from({ length: L }, (_, j) => { const a = two ? 2 * j : j, b = two ? 2 * j + 1 : -1;
      return `<div class="mg-lf"><div class="mg-fc fr">${mgPg(P[a], a, m, is)}</div><div class="mg-fc bk">${b >= 0 && P[b] ? mgPg(P[b], b, m, is) : mgPg(null)}</div></div>`; }).join('');
    const lfs = [...book.children], maxF = two ? L : L - 1, rng = $('#mgRng'), no = $('#mgNo');
    const fOf = p => two ? Math.ceil(p / 2) : p, cur = () => two ? Math.max(0, 2 * f - 1) : f;
    let f = Math.min(maxF, fOf(Math.max(0, start)));
    const draw = () => {
      lfs.forEach((el, j) => { el.classList.toggle('on', j < f); el.style.zIndex = j < f ? j + 1 : L - j; el.style.display = j >= f - (two ? 2 : 1) && j <= f + 1 ? '' : 'none'; });
      book.classList.toggle('cf', two && f === 0); book.classList.toggle('cb', two && f === L);
      const p = cur(), q = two && f > 0 && f < L && 2 * f < n ? 2 * f : -1;
      no.textContent = `${p + 1}${q > 0 ? `–${q + 1}` : ''} / ${n}`;
      rng.value = p + 1; $('#mgPrev').disabled = f <= 0; $('#mgNext').disabled = f >= maxF;
      const st = mgState(); st.last[is.id] = p; mgState(st);
      fit();
    };
    const fit = () => {
      if (two) return;
      book.style.height = '';
      const pc = lfs[f] && lfs[f].querySelector('.mg-fc.fr .mg-pc');
      if (pc && getComputedStyle(pc).overflowY !== 'hidden' && pc.scrollHeight > pc.clientHeight) book.style.height = book.offsetHeight + pc.scrollHeight - pc.clientHeight + 'px';
    };
    if (book._fit) book.removeEventListener('load', book._fit, true);
    book._fit = fit; book.addEventListener('load', fit, true);
    const go = nf => {
      nf = Math.max(0, Math.min(maxF, nf));
      if (nf === f) return;
      const a = Math.min(f, nf), b = Math.max(f, nf), fwd = nf > f;
      lfs.slice(a, b).forEach((el, k) => { el.classList.add('mv'); el.style.transitionDelay = (fwd ? k : b - a - 1 - k) * 70 + 'ms'; clearTimeout(el._t); el._t = setTimeout(() => { el.classList.remove('mv'); el.style.transitionDelay = ''; }, 850 + (b - a) * 70); });
      f = nf; draw(); sfx('page');
      if (!two && stage.getBoundingClientRect().top < 0) stage.scrollIntoView({ block: 'start', behavior: 'smooth' });
    };
    ui.mgStep = d => go(f + d);
    ui.mgGoP = p => go(fOf(p));
    ui.mgRe = () => { const [two2, w2] = dim(); if (two2 !== ui.mgDim[0] || Math.abs(w2 - ui.mgDim[1]) > 12) mgBook(m, is, P, cur()); };
    $('#mgPrev').onclick = () => go(f - 1);
    $('#mgNext').onclick = () => go(f + 1);
    rng.oninput = () => go(fOf(+rng.value - 1));
    let sx = null, sy = 0, swiped = false;
    stage.onpointerdown = e => { sx = e.clientX; sy = e.clientY; swiped = false; };
    stage.onpointercancel = () => { sx = null; };
    stage.onpointerup = e => { if (sx == null) return; const dx = e.clientX - sx, dy = e.clientY - sy; sx = null; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) { swiped = true; go(f + (dx < 0 ? 1 : -1)); } };
    book.onclick = e => {
      if (swiped) { swiped = false; return; }
      const g = e.target.closest('[data-mggo]'), ss = e.target.closest('[data-mgses]'), ch = e.target.closest('[data-mgchat]'), ev = e.target.closest('[data-mgev]');
      if (g) return go(fOf(+g.dataset.mggo));
      if (ss) { const s = (Stories.SCENES || []).find(y => y.id === ss.dataset.mgses), c = cmFind(ss.dataset.cid); if (s && c) { const t = cmChat(c, 'CarmenMag', `Dergide ${s.name} seansımı okudun mu? 😏 ${actDemo(s, 'ask', 0)}`, true); seansGo(s.id); quickPin(evFind(s.open), t); save(); } return; }
      if (ch) { const c = cmFind(ch.dataset.mgchat); if (c) cmChat(c, 'CarmenMag', pickOne(MG().hi), true); return; }
      if (e.target.closest('a, button, input')) return;
      const r = book.getBoundingClientRect(), xr = (e.clientX - r.left) / r.width;
      if (xr > (two ? .86 : .78)) return go(f + 1);
      if (xr < (two ? .14 : .22)) return go(f - 1);
      if (ev) { const y = allEvents().find(z => z.id === ev.dataset.mgev); if (y) evWin(y); }
    };
    draw();
  }
  const MG_CSS = `<style>
    .mg-hero { text-align: center; padding: 20px 14px 14px; border-radius: 18px; margin: 12px 0; background: linear-gradient(135deg, #1a0609, #3b0d1a 60%, #6b1530); color: #fbe9d0; border: 1px solid rgba(212, 175, 55, .35); }
    .mg-hero h1 { margin: 0 0 6px; font: 800 26px/1.15 Georgia, 'Times New Roman', serif; letter-spacing: .5px; } .mg-hero p { margin: 0 0 10px; opacity: .85; font-size: 13.5px; }
    .mg-shelf { margin: 14px 0 22px; content-visibility: auto; contain-intrinsic-size: auto 300px; } .mg-shelf header { display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; margin-bottom: 8px; }
    .mg-shelf header b { font: 800 19px Georgia, serif; } .mg-shelf header small { color: var(--muted); } .mg-shelf header span { margin-left: auto; font-weight: 800; font-size: 12px; color: var(--muted); }
    .mg-row { display: flex; gap: 14px; overflow-x: auto; padding: 8px 6px 20px; scroll-snap-type: x mandatory; background: linear-gradient(transparent calc(100% - 14px), #6d4c33 calc(100% - 14px), #3e281b); border-radius: 4px; }
    .mg-rk { flex: 0 0 auto; width: 112px; scroll-snap-align: start; color: inherit; text-decoration: none; text-align: center; } .mg-rk.big { width: 150px; }
    .mg-mini { position: relative; display: block; aspect-ratio: .7; border-radius: 2px 4px 4px 2px; overflow: hidden; background: var(--m1); box-shadow: inset 5px 0 6px -3px rgba(0,0,0,.5), 0 8px 14px rgba(0,0,0,.4); transform: perspective(600px) rotateY(-10deg); transition: transform .25s; }
    .mg-rk:hover .mg-mini, .mg-rk:focus-visible .mg-mini { transform: perspective(600px) rotateY(0) translateY(-5px); }
    .mg-mini img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
    .mg-mini b { position: absolute; left: 0; right: 0; top: 6px; font: 900 22px/1 Georgia, serif; letter-spacing: 1px; color: #fff; text-shadow: 0 2px 8px rgba(0,0,0,.7); text-transform: uppercase; } .mg-rk.big .mg-mini b { font-size: 28px; }
    .mg-mini small { position: absolute; left: 6px; bottom: 6px; font: 700 10px system-ui; color: #fff; background: rgba(0,0,0,.5); padding: 1px 6px; border-radius: 99px; }
    .mg-mini em { position: absolute; right: -26px; top: 14px; transform: rotate(35deg); background: var(--m2); color: #111; font: 900 9px system-ui; padding: 2px 26px; font-style: normal; text-transform: uppercase; }
    .mg-mini i { position: absolute; right: 6px; bottom: 6px; font: 700 10px system-ui; font-style: normal; color: #fff; background: var(--m1); padding: 1px 6px; border-radius: 99px; }
    .mg-rk > small { display: block; margin-top: 7px; font-size: 11.5px; color: var(--muted); }
    .mg-home { padding: 14px 12px 12px; border-radius: 18px; margin-bottom: 18px; background: linear-gradient(135deg, #1a0609, #3b0d1a 60%, #6b1530); color: #fbe9d0; border: 1px solid rgba(212, 175, 55, .35); }
    .mg-hrow { display: grid; grid-template-columns: repeat(2, minmax(0, 170px)); justify-content: center; gap: 10px; padding: 4px 2px 16px; background: linear-gradient(transparent calc(100% - 10px), #6d4c33 calc(100% - 10px), #3e281b); border-radius: 4px; }
    .mg-hrow .mg-rk { width: auto; } .mg-hrow .mg-mini b { font-size: clamp(18px, 6vw, 26px); } .mg-hrow .mg-rk > small { color: rgba(251, 233, 208, .75); font-size: 10.5px; }
    .mg-hfoot { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; justify-content: space-between; margin-top: 10px; font-size: 12.5px; } .mg-hfoot span { opacity: .85; }
    .mg-nrow { gap: 18px; } .mg-nb { flex: 0 0 auto; width: 128px; color: inherit; text-decoration: none; text-align: center; scroll-snap-align: start; }
    .mg-nbc { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; aspect-ratio: .68; padding: 14px 10px; box-sizing: border-box; border-radius: 3px 6px 6px 3px; color: var(--m2);
      background: var(--m1) repeating-linear-gradient(45deg, rgba(255,255,255,.035) 0 2px, transparent 2px 4px); box-shadow: inset 7px 0 0 rgba(0,0,0,.28), inset 9px 0 6px -2px rgba(255,255,255,.12), inset 0 0 0 4px var(--m1), inset 0 0 0 5px var(--m2), 0 8px 16px rgba(0,0,0,.45); transform: perspective(600px) rotateY(-12deg); transition: transform .25s; }
    .mg-nb:hover .mg-nbc { transform: perspective(600px) rotateY(0) translateY(-5px); } .mg-nbc small { font: 700 9px system-ui; letter-spacing: .18em; text-transform: uppercase; opacity: .85; }
    .mg-nbc b { font: italic 800 17px/1.1 Georgia, serif; } .mg-nbc i { font-style: normal; font-size: 26px; } .mg-nbc em { position: absolute; right: 6px; bottom: 6px; font: 700 10px system-ui; font-style: normal; color: #fff; background: rgba(0,0,0,.45); padding: 1px 6px; border-radius: 99px; }
    .mg-nb > small { display: block; margin-top: 8px; font-size: 11.5px; color: var(--muted); }
    .mg-nov .mg-p { font: 1em/1.6 Georgia, 'Times New Roman', serif; } .mg-nov .mg-fc.fr::before { background: linear-gradient(315deg, rgba(0,0,0,0) 48%, rgba(0,0,0,.2) 50%, #eee3cc 54%, #fbf6ea 80%); }
    .mg-p-nch .mg-pc, .mg-p-ntitle .mg-pc, .mg-p-nblank .mg-pc { inset: 2.4em 0 2.4em; padding: .2em 1.8em; }
    .mg-nrh { position: absolute; top: 1em; left: 0; right: 0; text-align: center; font: italic .72em Georgia, serif; letter-spacing: .08em; opacity: .55; } .mg-nfo { position: absolute; bottom: .9em; left: 0; right: 0; text-align: center; font: .75em Georgia, serif; opacity: .6; }
    .mg-nch { text-align: center; margin: 2.2em 0 1.6em; } .mg-nch small { display: block; font: 600 .7em system-ui; letter-spacing: .3em; text-transform: uppercase; color: var(--m1); } .mg-nch h2 { margin: .3em 0 0; font: italic 700 1.6em/1.15 Georgia, serif; }
    .mg-nch h2::after { content: '❦'; display: block; margin-top: .4em; font-size: .6em; color: var(--m2); }
    .mg-ntx p { margin: 0; text-align: justify; text-indent: 1.5em; -webkit-hyphens: auto; hyphens: auto; } .mg-ntx.first p:first-child { text-indent: 0; }
    .mg-ntx.first p:first-child::first-letter { float: left; font: 700 3.1em/.82 Georgia, serif; color: var(--m1); padding: .06em .08em 0 0; }
    .mg-nend { margin-top: 1.6em; text-align: center; font: italic 1em Georgia, serif; letter-spacing: .2em; opacity: .7; }
    .mg-ncv, .mg-nbk { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: .8em; padding: 2em 1.6em; text-align: center; color: var(--m2);
      background: var(--m1) repeating-linear-gradient(45deg, rgba(255,255,255,.035) 0 2px, transparent 2px 4px); box-shadow: inset 0 0 0 .9em var(--m1), inset 0 0 0 1em var(--m2), inset 0 0 0 1.35em var(--m1), inset 0 0 0 1.42em var(--m2); }
    .mg-ncv small { font: 700 .75em system-ui; letter-spacing: .3em; text-transform: uppercase; } .mg-ncv b { font: italic 800 2.4em/1.05 Georgia, serif; text-shadow: 0 1px 0 rgba(0,0,0,.35); } .mg-ncv i { font-style: normal; font-size: 3em; }
    .mg-ncv span { font: italic .9em Georgia, serif; opacity: .85; } .mg-ncv em, .mg-nbk em { position: absolute; bottom: 2.2em; font: 700 .6em system-ui; font-style: normal; letter-spacing: .25em; text-transform: uppercase; opacity: .8; }
    .mg-nbk b { font: italic 800 1.5em Georgia, serif; } .mg-nbk p { margin: 0; font: italic .95em/1.55 Georgia, serif; color: #f3e9d2; } .mg-nbk small { font: 700 .7em system-ui; letter-spacing: .2em; text-transform: uppercase; } .mg-nbk .mg-bc { bottom: 3.6em; right: 2em; }
    .mg-ntp { display: flex; flex-direction: column; align-items: center; text-align: center; gap: .6em; padding-top: 3em; } .mg-ntp small { font: 700 .72em system-ui; letter-spacing: .3em; text-transform: uppercase; opacity: .7; }
    .mg-ntp h1 { margin: 0; font: italic 800 2em/1.1 Georgia, serif; color: var(--m1); } .mg-ntp span { font: .8em system-ui; letter-spacing: .4em; text-transform: uppercase; opacity: .6; }
    .mg-ntp p { margin: 2.4em 0 0; font: italic .95em Georgia, serif; opacity: .8; } .mg-ntp em { margin-top: 3em; font: 700 .6em system-ui; font-style: normal; letter-spacing: .25em; text-transform: uppercase; opacity: .55; }
    .mg-edulink { display: block; text-align: center; padding: 12px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); color: inherit; text-decoration: none; font-weight: 700; margin: 6px 0 16px; }
    .mg-rd { padding: 6px 8px 4px; } .mg-hd { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; padding: 4px 4px 8px; font-size: 13px; } .mg-hd b { font: 800 17px Georgia, serif; } .mg-hd span { color: var(--muted); } .mg-hd button { margin-left: auto; }
    .mg-stage { position: relative; display: flex; justify-content: center; touch-action: pan-y; user-select: none; -webkit-user-select: none; padding: 4px 0 12px; } .mg-stage.one { overflow: hidden; }
    .mg-book { position: relative; width: var(--pw); height: var(--ph); perspective: 2400px; transition: transform .6s cubic-bezier(.45,.05,.3,1); font-size: var(--fs); }
    .mg-book.two { width: calc(var(--pw) * 2); } .mg-book.two.cf { transform: translateX(-25%); } .mg-book.two.cb { transform: translateX(25%); }
    .mg-lf { position: absolute; top: 0; left: 0; width: var(--pw); height: 100%; transform-origin: left center; transform-style: preserve-3d; transition: transform .8s cubic-bezier(.45,.05,.3,1); }
    .mg-book.two .mg-lf { left: 50%; } .mg-lf.on { transform: rotateY(-180deg); } .mg-lf.mv { z-index: 900 !important; }
    .mg-fc { position: absolute; inset: 0; backface-visibility: hidden; -webkit-backface-visibility: hidden; overflow: hidden; border-radius: 0 4px 4px 0; box-shadow: 0 8px 22px rgba(0,0,0,.35); }
    .mg-fc.bk { transform: rotateY(180deg); border-radius: 4px 0 0 4px; }
    .mg-lf.mv .mg-fc::after { content: ''; position: absolute; inset: 0; pointer-events: none; z-index: 7; animation: mgSh .8s ease; }
    .mg-lf.mv .fr::after { background: linear-gradient(90deg, rgba(0,0,0,.4), rgba(0,0,0,0) 45%, rgba(255,255,255,.18) 80%, rgba(0,0,0,.1)); } .mg-lf.mv .bk::after { background: linear-gradient(270deg, rgba(0,0,0,.4), rgba(0,0,0,0) 45%, rgba(255,255,255,.18) 80%); }
    @keyframes mgSh { 0%, 100% { opacity: 0; } 50% { opacity: 1; } }
    .mg-book.two .fr .mg-p::after, .mg-book.two .bk .mg-p::after { content: ''; position: absolute; top: 0; bottom: 0; width: 26px; pointer-events: none; z-index: 6; }
    .mg-book.two .fr .mg-p::after { left: 0; background: linear-gradient(90deg, rgba(0,0,0,.28), transparent); } .mg-book.two .bk .mg-p::after { right: 0; background: linear-gradient(270deg, rgba(0,0,0,.28), transparent); }
    .mg-fc.fr::before { content: ''; position: absolute; right: 0; bottom: 0; width: 28px; height: 28px; z-index: 8; pointer-events: none; background: linear-gradient(315deg, rgba(0,0,0,0) 48%, rgba(0,0,0,.25) 50%, #efe6d8 54%, #fff 80%); border-top-left-radius: 6px; transition: width .2s, height .2s; }
    .mg-stage:hover .mg-fc.fr::before { width: 40px; height: 40px; }
    .mg-p { position: absolute; inset: 0; background: var(--mp) radial-gradient(rgba(0,0,0,.035) 1px, transparent 1px) 0 0 / 4px 4px; color: var(--mi); font: 1em/1.5 Georgia, 'Times New Roman', serif; }
    .mg-pc { position: absolute; inset: 0 0 2.3em 0; overflow-y: auto; overflow-x: hidden; scrollbar-width: none; padding: 1.4em 1.35em .6em; box-sizing: border-box; } .mg-pc::-webkit-scrollbar { display: none; }
    .mg-p-cover .mg-pc, .mg-p-ad .mg-pc, .mg-p-back .mg-pc { inset: 0; padding: 0; overflow: hidden; }
    .mg-pc p { margin: 0 0 .75em; }
    .mg-fo { position: absolute; left: 1.35em; right: 1.35em; bottom: .75em; display: flex; gap: .8em; font: 600 .62em/1 system-ui, sans-serif; letter-spacing: .12em; text-transform: uppercase; opacity: .6; border-top: 1px solid currentColor; padding-top: .55em; } .mg-fo b { margin-left: auto; font-size: 1.2em; }
    .mg-kick { font: 800 .68em/1 system-ui, sans-serif; letter-spacing: .22em; text-transform: uppercase; color: var(--m1); border-bottom: 2px solid var(--m1); display: inline-block; padding-bottom: .35em; margin-bottom: .6em; }
    .mg-h { font: 900 1.75em/1.08 Georgia, 'Times New Roman', serif; margin: .1em 0 .45em; letter-spacing: -.01em; } .mg-deck { font-style: italic; font-size: 1.02em; opacity: .85; margin: 0 0 .9em; }
    .mg-cols p:first-child::first-letter { float: left; font: 900 3.2em/.8 Georgia, serif; color: var(--m1); padding: .08em .1em 0 0; } .mg-book.wide .mg-cols { column-count: 2; column-gap: 1.2em; }
    .mg-box { background: color-mix(in srgb, var(--m1) 10%, var(--mp)); border-left: 4px solid var(--m1); padding: .7em .9em; margin: .9em 0; font: .9em/1.45 system-ui, sans-serif; } .mg-box ul { margin: .4em 0 0; padding-left: 1.1em; }
    .mg-mod, .mg-sig { display: flex; align-items: center; gap: .6em; margin: .2em 0 .9em; font-family: system-ui, sans-serif; } .mg-mod > span, .mg-sig > span { display: flex; flex-direction: column; line-height: 1.2; }
    .mg-mod small, .mg-sig small { font-size: .7em; opacity: .7; text-transform: uppercase; letter-spacing: .1em; } .mg-sig { margin-top: 1.2em; } .mg-sig b { font: italic 700 1.35em Georgia, serif; }
    .mg-cta { display: inline-block; margin: .6em .4em 0 0; padding: .55em 1em; border-radius: 99px; border: 0; background: var(--m1); color: #fff; font: 700 .85em system-ui, sans-serif; text-decoration: none; cursor: pointer; }
    .mg-cta.ghost { background: transparent; color: var(--m1); box-shadow: inset 0 0 0 1.5px var(--m1); }
    .mg-cv { position: absolute; inset: 0; color: #fff; background: var(--m1); overflow: hidden; font-family: system-ui, sans-serif; }
    .mg-cvi { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; } .mg-cvs { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,.5), rgba(0,0,0,0) 30%, rgba(0,0,0,0) 52%, rgba(0,0,0,.75)); }
    .mg-mast { position: absolute; top: .12em; left: 0; right: 0; text-align: center; font: 900 4.3em/1 Didot, 'Bodoni MT', Georgia, serif; letter-spacing: .04em; text-transform: uppercase; text-shadow: 0 3px 14px rgba(0,0,0,.45); }
    .mg-tagl { position: absolute; top: 6.2em; left: 0; right: 0; text-align: center; font: 700 .6em system-ui; letter-spacing: .3em; text-transform: uppercase; opacity: .92; }
    .mg-iss { position: absolute; top: 8em; left: 0; right: 0; display: flex; justify-content: center; gap: .9em; font: 700 .58em system-ui; letter-spacing: .15em; text-transform: uppercase; }
    .mg-cl { position: absolute; left: .9em; top: 40%; list-style: none; margin: 0; padding: 0; width: 56%; display: grid; gap: .65em; }
    .mg-cl b { display: block; font: 900 1.02em/1.05 system-ui, sans-serif; text-transform: uppercase; color: var(--m2); text-shadow: 0 2px 8px rgba(0,0,0,.7); } .mg-cl .l0 b { font-size: 1.55em; }
    .mg-cl small { display: block; font-size: .72em; font-weight: 600; text-shadow: 0 1px 6px rgba(0,0,0,.9); }
    .mg-cvn { position: absolute; left: .9em; bottom: .9em; right: 5.6em; } .mg-cvn small { display: block; font: 700 .6em system-ui; letter-spacing: .22em; text-transform: uppercase; opacity: .88; } .mg-cvn b { display: block; font: italic 900 1.9em/1.02 Georgia, serif; }
    .mg-18 { position: absolute; right: .9em; bottom: 4em; width: 2.5em; height: 2.5em; border-radius: 50%; display: grid; place-items: center; background: var(--m1); border: 2px solid #fff; font: 900 .72em system-ui; font-style: normal; }
    .mg-bc { position: absolute; right: .9em; bottom: .9em; width: 4.4em; height: 2.6em; background: #fff; padding: .25em; box-sizing: border-box; display: flex; flex-direction: column; font-style: normal; }
    .mg-bc span { flex: 1; background: repeating-linear-gradient(90deg, #111 0 1px, transparent 1px 3px, #111 3px 5px, transparent 5px 6px, #111 6px 7px, transparent 7px 9px); } .mg-bc small { font: 600 .42em/1.2 monospace; color: #111; text-align: center; }
    .mg-velvet .mg-mast { color: var(--m2); font-style: italic; text-transform: none; letter-spacing: .01em; }
    .mg-ates .mg-mast { top: 0; background: var(--m1); padding: .06em 0 .1em; font-family: Impact, 'Arial Black', system-ui, sans-serif; letter-spacing: .08em; } .mg-ates .mg-tagl { top: 5.3em; } .mg-ates .mg-iss { top: 7.2em; }
    .mg-ates .mg-cl b { display: inline; background: var(--m2); color: #111; padding: 0 .2em; text-shadow: none; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
    .mg-noir .mg-cvi { filter: grayscale(.85) contrast(1.15); } .mg-noir .mg-mast { color: var(--m1); letter-spacing: .3em; } .mg-noir .mg-cl b { color: #fff; } .mg-noir .mg-cl .l0 b { color: var(--m1); }
    .mg-ten .mg-mast { font-family: 'Trebuchet MS', system-ui, sans-serif; font-weight: 300; text-transform: lowercase; letter-spacing: .14em; } .mg-ten .mg-cl b { color: #fff; } .mg-ten .mg-cl .l0 b { color: #ffd1dc; }
    .mg-sir .mg-mast { color: var(--m2); font-style: italic; letter-spacing: .4em; text-shadow: 0 0 .4em rgba(0,0,0,.6); } .mg-sir .mg-cvi { filter: saturate(.8) brightness(.92); } .mg-sir .mg-cl b { color: #fff; } .mg-sir .mg-cl .l0 b { color: var(--m2); }
    .mg-sh { display: flex; flex-direction: column; gap: .8em; } .mg-shp { position: relative; margin: -1.4em -1.35em 0; height: calc(var(--ph, 520px) * .56); background: var(--m1); overflow: hidden; }
    .mg-shp img { width: 100%; height: 100%; object-fit: cover; display: block; } .mg-shc { position: absolute; left: 0; right: 0; bottom: 0; padding: 2.4em 1em .8em; background: linear-gradient(transparent, rgba(0,0,0,.78)); color: #fff; display: flex; flex-direction: column; }
    .mg-shc small { font: 700 .6em system-ui; letter-spacing: .25em; text-transform: uppercase; opacity: .85; } .mg-shc b { font: italic 900 1.7em/1.05 Georgia, serif; } .mg-shc i { font: 600 .8em system-ui; font-style: normal; opacity: .9; } .mg-sh.alt .mg-shc { text-align: right; }
    .mg-shot { border-top: 1px solid color-mix(in srgb, var(--mi) 20%, transparent); padding-top: .6em; } .mg-shot small { display: block; font: 700 .64em system-ui; letter-spacing: .08em; opacity: .65; margin-bottom: .2em; }
    .mg-shot b { display: block; font-size: 1.02em; margin-bottom: .2em; } .mg-shot p { margin: 0; font-size: .92em; }
    .mg-tk { display: flex; gap: .8em; align-items: center; } .mg-tk .mg-deck { margin: 0; }
    .mg-dl { display: grid; grid-template-columns: repeat(auto-fill, minmax(7.2em, 1fr)); gap: .35em .8em; margin: .8em 0; padding: .6em .8em; background: color-mix(in srgb, var(--m2) 16%, var(--mp)); font: .78em/1.3 system-ui, sans-serif; border-radius: 4px; }
    .mg-dl dt { opacity: .7; } .mg-dl dd { margin: 0; font-weight: 700; } .mg-q { font: 800 .95em/1.35 system-ui, sans-serif; color: var(--m1); margin: .9em 0 .25em !important; } .mg-a b { font-style: italic; }
    .mg-st { list-style: none; margin: 0; padding: 0; } .mg-st li { display: flex; gap: .6em; padding: .5em 0; border-top: 1px dashed color-mix(in srgb, var(--mi) 25%, transparent); cursor: pointer; }
    .mg-st li > i { flex: 0 0 1.7em; height: 1.7em; border-radius: 50%; background: var(--m1); color: #fff; display: grid; place-items: center; font: 800 .8em system-ui; font-style: normal; }
    .mg-st b { display: block; font-family: system-ui, sans-serif; } .mg-st p { margin: .15em 0 0; font-size: .9em; }
    .mg-pos { display: grid; gap: .8em; } .mg-pos article { display: flex; gap: .7em; padding: .7em; border-radius: 6px; background: color-mix(in srgb, var(--m1) 8%, var(--mp)); cursor: pointer; }
    .mg-pe { font-size: 1.6em; line-height: 1; } .mg-pos b { font-family: system-ui, sans-serif; } .mg-pos p { margin: .25em 0; font-size: .9em; }
    .mg-pm { display: flex; align-items: center; gap: .35em; flex-wrap: wrap; font: .72em system-ui, sans-serif; } .mg-lv { display: inline-flex; gap: 2px; } .mg-lv i { width: .6em; height: .6em; border-radius: 50%; background: color-mix(in srgb, var(--mi) 22%, transparent); }
    .mg-lv.l0 i:nth-child(1), .mg-lv.l1 i:nth-child(-n+2), .mg-lv.l2 i { background: var(--m1); } .mg-tip { font: italic .86em/1.4 Georgia, serif; opacity: .9; }
    .mg-cls { display: grid; grid-template-columns: repeat(2, 1fr); gap: .55em; font-family: system-ui, sans-serif; }
    .mg-cls a { display: grid; grid-template-columns: 2.8em 1fr; column-gap: .5em; padding: .45em; border: 1px solid color-mix(in srgb, var(--mi) 22%, transparent); color: inherit; text-decoration: none; font-size: .78em; line-height: 1.25; }
    .mg-cls a > span { grid-row: span 3; width: 2.8em; height: 2.8em; border-radius: 4px; overflow: hidden; background: var(--m1); } .mg-cls img { width: 100%; height: 100%; object-fit: cover; } .mg-cls small { opacity: .7; } .mg-cls i { font-size: .92em; opacity: .85; }
    .mg-toc { list-style: none; margin: 0; padding: 0; } .mg-toc li { display: flex; gap: .8em; align-items: baseline; padding: .5em 0; border-bottom: 1px solid color-mix(in srgb, var(--mi) 15%, transparent); cursor: pointer; }
    .mg-toc li > b { font: 900 1.5em/1 Georgia, serif; color: var(--m1); min-width: 1.6em; } .mg-toc li > span { display: flex; flex-direction: column; } .mg-toc small { opacity: .65; font-size: .8em; }
    .mg-ad { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: flex-end; background: radial-gradient(120% 80% at 50% 0%, var(--a1), var(--a3) 75%); color: #fff; text-decoration: none; overflow: hidden; font-family: system-ui, sans-serif; }
    .mg-adi { position: absolute; top: 0; left: 0; width: 100%; height: 66%; object-fit: cover; -webkit-mask-image: linear-gradient(#000 60%, transparent); mask-image: linear-gradient(#000 60%, transparent); }
    .mg-adl { position: absolute; top: .6em; right: .8em; z-index: 1; font: 700 .58em system-ui; letter-spacing: .2em; text-transform: uppercase; opacity: .75; }
    .mg-adw { position: relative; padding: 1.2em 1.3em 1.6em; display: flex; flex-direction: column; gap: .35em; } .mg-adlogo { font: 900 1.45em/1 system-ui; color: var(--a2); } .mg-adlogo i { font-style: normal; color: #fff; }
    .mg-adw b { font: 900 1.6em/1.08 Georgia, serif; } .mg-adw em { align-self: flex-start; margin-top: .4em; padding: .5em 1.1em; border-radius: 99px; background: var(--a1); font: 800 .85em system-ui; font-style: normal; box-shadow: 0 4px 14px rgba(0,0,0,.35); } .mg-adw small { opacity: .7; font-size: .7em; }
    .mg-next { position: absolute; top: .8em; left: .8em; z-index: 1; background: rgba(0,0,0,.55); padding: .35em .7em; border-radius: 4px; font-size: .78em; }
    .mg-ctl { display: flex; align-items: center; gap: 10px; justify-content: center; padding: 4px 8px; }
    .mg-ctl button { width: 40px; height: 40px; flex: 0 0 40px; border-radius: 50%; border: 1px solid var(--line); background: var(--card); color: var(--text); font-size: 22px; line-height: 1; cursor: pointer; } .mg-ctl button:disabled { opacity: .35; cursor: default; }
    .mg-ctl input { flex: 1; min-width: 0; max-width: 340px; accent-color: var(--m1); } .mg-ctl span { min-width: 64px; text-align: center; font: 700 13px system-ui; color: var(--muted); }
    .mg-hint { display: block; text-align: center; color: var(--muted); font-size: 11.5px; margin-top: 2px; }
    .mg-elist { display: grid; gap: 10px; } .mg-eit { display: flex; gap: 12px; text-align: left; padding: 12px 14px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); color: inherit; cursor: pointer; font: inherit; }
    .mg-eit > span { font-size: 28px; } .mg-eit b { display: block; font: 800 16px Georgia, serif; } .mg-eit small { color: var(--muted); font-size: 12.5px; line-height: 1.4; }
    .mg-sheetp { position: relative; padding: 1.2em; border-radius: 12px; font: 15px/1.55 Georgia, serif; background: var(--mp); color: var(--mi); } .mg-sheetp p { margin: 0 0 .75em; }
    @media (prefers-reduced-motion: reduce) { .mg-lf, .mg-book, .mg-mini { transition-duration: .01s; } .mg-lf.mv .mg-fc::after { animation: none; } }
  </style>`;
  // 📚 CarmenHub (#/hub): js/data/hub.js Stories.HUB sarılma hikayeleri. hub = liste (etiket filtresi ui.hubT), hub/<id> = okuma, hub/favori. Kayıt amor-stories:hub {like{}, read{}}
  const HUB = () => Stories.HUB || { tags: {}, stories: [] };
  const HUB_KEY = 'amor-stories:hub';
  function hubSt() {
    let s = null;
    try { s = JSON.parse(localStorage.getItem(HUB_KEY) || 'null'); } catch (e) { s = null; }
    s = s && typeof s === 'object' ? s : {};
    s.like = s.like || {}; s.read = s.read || {};
    return s;
  }
  const hubPut = s => { try { localStorage.setItem(HUB_KEY, JSON.stringify(s)); } catch (e) {} };
  const HUB_CSS = `<style>
    .ws-hub,html:has(.ws-hub){--hb1:#c2185b;--hb2:#ff8a00;--hbb:#fff8f5;--hbc:#fff;--hbl:#f1dbe2;--hbt:#2b1520;--hbm:#7a6070}
    html[data-theme=dark] .ws-hub,html[data-theme=dark]:has(.ws-hub){--hb1:#ff5d8f;--hb2:#ffb020;--hbb:#120a10;--hbc:#1d1219;--hbl:#3a2633;--hbt:#f7edf2;--hbm:#b8a1ae}
    .ws-hub{background:var(--hbb);color:var(--hbt);min-height:100vh;min-height:100dvh}
    html:has(.ws-hub),body:has(.ws-hub),#view:has(.ws-hub){background:var(--hbb)}
    .ws-hub .chb{min-width:0;max-width:100%}.ws-hub .chb-filters{max-width:100%}
    .ws-hub .chb-read{max-width:780px;margin:0 auto}
    @media(min-width:900px){.ws-hub .chb-filters{flex-wrap:wrap;overflow:visible}}
    .ws-hub .chb-hero{border:1px solid var(--hbl);border-radius:14px;padding:18px 16px;margin-bottom:12px;background:linear-gradient(135deg,rgba(194,24,91,.14),rgba(255,138,0,.12))}
    .ws-hub .chb-hero h1{margin:0 0 6px;font-size:1.5rem;background:linear-gradient(90deg,var(--hb1),var(--hb2));-webkit-background-clip:text;background-clip:text;color:transparent}
    .ws-hub .chb-hero p{margin:0}.ws-hub .chb-hero small{display:block;color:var(--hbm);margin-top:6px}
    .ws-hub .chb-filters{display:flex;gap:6px;overflow-x:auto;padding-bottom:6px}
    .ws-hub .chb-chip{flex:none;border:1px solid var(--hbl);background:var(--hbc);color:var(--hbt);border-radius:999px;padding:5px 11px;font:inherit;font-size:.85rem;cursor:pointer}
    .ws-hub .chb-chip.on{border-color:var(--hb1);background:rgba(194,24,91,.15)}
    .ws-hub .chb-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px;margin-top:10px}
    .ws-hub .chb-card{background:var(--hbc);border:1px solid var(--hbl);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px;color:inherit;text-decoration:none}
    .ws-hub .chb-card header{display:flex;gap:10px;align-items:center}.ws-hub .chb-ic{font-size:1.7rem}
    .ws-hub .chb-card b{display:block}.ws-hub .chb-card small,.ws-hub .chb-meta{color:var(--hbm);font-size:.8rem}
    .ws-hub .chb-card p{margin:0;font-size:.9rem;line-height:1.4}
    .ws-hub .chb-tags{display:flex;flex-wrap:wrap;gap:4px}.ws-hub .chb-tags span{font-size:.72rem;border-radius:6px;padding:2px 6px;background:rgba(194,24,91,.08);color:var(--hbm)}
    .ws-hub .chb-read{background:var(--hbc);border:1px solid var(--hbl);border-radius:14px;padding:18px 16px}
    .ws-hub .chb-read h1{margin:0 0 4px;font-size:1.45rem}
    .ws-hub .chb-read p.chb-p{font:16px/1.7 Georgia,serif;margin:0 0 1em}
    .ws-hub .chb-read p.chb-p:first-of-type::first-letter{float:left;font-size:2.6em;line-height:.9;padding:4px 6px 0 0;color:var(--hb1)}
    .ws-hub .chb-intro{border-left:3px solid var(--hb1);background:rgba(194,24,91,.07);border-radius:0 10px 10px 0;padding:10px 14px;margin:0 0 18px}
    .ws-hub .chb-intro b{display:block;color:var(--hb1);font-size:.85rem;margin-bottom:4px}.ws-hub .chb-intro p{margin:0;font:italic 15px/1.65 Georgia,serif}
    .ws-hub .chb-acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
    .ws-hub .chb-empty{color:var(--hbm);text-align:center;padding:24px 8px}
  </style>`;
  // 📤 dışa aktarma: Desktop\CarmenHub uygulamasının 📥 İçe aktar biçimi {stories:[{id, title, category, characters, tags, summary, date, text}]}
  const hubJson = list => JSON.stringify({ stories: list.map(s => ({
    id: 'carmen-' + s.id, title: s.ic + ' ' + s.t, category: s.cat || 'deephug', characters: s.who.replace(/\s·.*$/, '').split(' ve ').map(w => w.replace(/,\s*\d+$/, '')),
    tags: s.tags.map(t => (HUB().tags[t] || t).replace(/^\S+\s/, '')).concat(s.ev), summary: s.sub, date: new Date().toISOString().slice(0, 10), text: (s.intro ? '👩 ' + s.who + '\n' + s.intro + '\n\n— — —\n\n' : '') + s.p.join('\n\n')
  })) }, null, 2);
  function hubExport(list, name) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([hubJson(list)], { type: 'application/json' }));
    a.download = name + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  const hubCopy = (list, b) => { const done = () => { b.textContent = '✅ Kopyalandı'; }; try { navigator.clipboard.writeText(hubJson(list)).then(done, () => { b.textContent = '⚠️ Kopyalanamadı'; }); } catch (e) { b.textContent = '⚠️ Kopyalanamadı'; } };
  const hubExpBtns = () => `<div class="chb-acts"><button type="button" class="btn sm" id="hbExp">📤 Dışa aktar (.json)</button><button type="button" class="btn sm" id="hbCopy">📋 JSON kopyala</button></div>`;
  const hubExpOn = (list, name) => { $('#hbExp').onclick = () => hubExport(list, name); $('#hbCopy').onclick = e => hubCopy(list, e.currentTarget); };
  const hubMin = s => Math.max(1, Math.round(s.p.join(' ').split(/\s+/).length / 180));
  function hubCard(s, st) {
    const T = HUB().tags;
    return `<a class="chb-card" href="#/hub/${esc(s.id)}"><header><span class="chb-ic">${s.ic}</span><div><b>${esc(s.t)}</b><small>${esc(s.who)} · ⏱️ ${hubMin(s)} dk${st.read[s.id] ? ' · ✅ okundu' : ''}${st.like[s.id] ? ' · ❤️' : ''}</small></div></header>
      <p>${esc(s.sub)}</p><div class="chb-tags">${s.tags.map(t => `<span>${esc(T[t] || t)}</span>`).join('')}</div></a>`;
  }
  function renderHub(id) {
    const H = HUB(), st = hubSt();
    const page = (url, body) => { view.innerHTML = HUB_CSS + wsPage('hub', 'Carmen<i>Hub</i>', 'carmenhub.com' + url, id ? '#/hub' : '#/booble', `<div class="page-pad chb no-i18n">${body}</div>`); };
    const s = id && H.stories.find(x => x.id === id);
    if (s) {
      if (!st.read[s.id]) { st.read[s.id] = Date.now(); hubPut(st); }
      const i = H.stories.indexOf(s), nx = H.stories[(i + 1) % H.stories.length];
      page('/' + s.id, `<article class="chb-read"><h1>${s.ic} ${esc(s.t)}</h1><p class="chb-meta">${esc(s.who)} · ⏱️ ${hubMin(s)} dk okuma</p>
        <div class="chb-tags" style="margin:8px 0 14px">${s.ev.map(e => `<span>🫂 ${esc(e)}</span>`).join('')}</div>
        ${s.intro ? `<aside class="chb-intro"><b>👩 Tanış: ${esc(s.who)}</b><p>${esc(s.intro)}</p></aside>` : ''}
        ${s.p.map(x => `<p class="chb-p">${esc(x)}</p>`).join('')}
        <div class="chb-acts"><button type="button" class="btn sm" id="hbLike">${st.like[s.id] ? '❤️ Favoride' : '🤍 Favorilere ekle'}</button><a class="btn primary sm" href="#/hub/${esc(nx.id)}">Sıradaki: ${nx.ic} ${esc(nx.t)} →</a></div>${hubExpBtns()}</article>`);
      $('#hbLike').onclick = () => { const t = hubSt(); if (t.like[s.id]) delete t.like[s.id]; else t.like[s.id] = 1; hubPut(t); renderHub(s.id); };
      hubExpOn([s], 'carmenhub-' + s.id);
      return;
    }
    if (id === 'favori') {
      const fav = H.stories.filter(x => st.like[x.id]);
      page('/favori', `<div class="chb-hero"><h1>❤️ Favorilerim</h1><p>${fav.length} hikaye</p>${fav.length ? hubExpBtns() : ''}</div>
        <div class="chb-grid">${fav.map(x => hubCard(x, st)).join('') || '<p class="chb-empty">Henüz favori yok. Bir hikayenin sonunda 🤍 ile ekle.</p>'}</div>`);
      if (fav.length) hubExpOn(fav, 'carmenhub-favoriler');
      return;
    }
    const tf = ui.hubT || '', list = H.stories.filter(x => !tf || (tf.startsWith('c:') ? (x.cat || 'deephug') === tf.slice(2) : x.tags.includes(tf)));
    const HUB_CATS = { deephug: '🫂 DeepHugging', surtme: '🔥 Sürtme & Okşama', olay: '🎭 Olaylar', romantik: '💜 Romantik', parti: '🎉 Parti', sohbet: '💬 Mesajlaşma', korunma: '🎾 Prezervatif', icerde: '🫙 İçeride', onsevisme: '💋 Ön sevişme', masaj: '💆 Masaj & Bakım', yasak: '🐍 Yasak ilişki', hamilelik: '🤰 Hamilelik', hakimiyet: '👑 Hakimiyet', fetis: '🖤 Fetiş', riskli: '🛗 Riskli mekan', gunluk: '☕ Gündelik', saklambac: '🚪 Saklambaç', eskort: '💎 Eskort', fantastik: '🌌 Fantastik', adim: '🪜 Adım Adım', oyun: '🎮 Oyun Dünyaları', kizlar: '👯 Kızlar Anlaşması', sikisma: '🧱 Alanda Sıkışma', pembegaz: '🩷 Pembe Gaz', buyume: '🍑 Doldukça Büyüme', kondomkural: '🎈 Kondom Anlaşması', meisove: '🍷 Meisove', tukenmez: '♾️ Tükenmez', gosteri: '👀 Gösteri', genshin: '🌠 Genshin Impact', tedavi: '🩺 Tedavi', selale: '🌊 Şelale', gazino: '🎰 Gazino', rekabet: '🏆 Rekabet', ego: '🥊 Ego', rolplay: '🎬 Rol Oyunu', kirmizi: '🏮 Kırmızı Işık', izleme: '🕶️ İzleme', boga: '🐂 Boğa', tayt: '🩱 Tayt', bacak: '🦵 Bacak & Kalça Arası', dus: '🚿 Duş & Su', kasik: '🥄 Kaşık & Battaniye', ofis: '🗂️ Ofis & Mesai', ders: '📚 Özel Ders', dans: '💃 Dans', kulup: '🎧 Kulüp', ikili: '👭 İkili', tatil: '🏖️ Kızlarla Tatil', rahibe: '🔔 Sessizlik Yemini', karakol: '🚓 Karakol Oyunu', mulakat: '📋 Mülakat Oyunu', islakoyun: '💦 Islak Oyun', sut: '🥛 Süt', mitoloji: '🔱 Mitler', sukkubus: '📜 Sukkubus Sözleşmesi', olcu: '📏 Ölçü Defteri', dikis: '👗 Dar Gelen Kıyafet', anlasma: '🤝 Anlaşma' };
    const cats = Object.entries(HUB_CATS).filter(([k]) => H.stories.some(x => (x.cat || 'deephug') === k));
    const tagsUsed = Object.entries(H.tags).filter(([k]) => H.stories.filter(x => x.tags.includes(k)).length > 1);
    const chip = (v, l) => `<button type="button" class="chb-chip${tf === v ? ' on' : ''}" data-hbt="${esc(v)}">${esc(l)}</button>`;
    page('', `<div class="chb-hero"><h1>📚 CarmenHub</h1><p>Sarılma olaylarından doğan hikayeler · ${H.stories.length} hikaye · ✅ ${Object.keys(st.read).length} okundu</p>
        <small>Sımsıkı sarılıp boşalma, boşaldıkça sarılma, içeride bir kez daha. Her hikayenin altında dayandığı olaylar yazar.</small>${list.length ? hubExpBtns() : ''}</div>
      <div class="chb-filters">${chip('', 'Hepsi')}${cats.map(([k, l]) => chip('c:' + k, l)).join('')}</div>
      <div class="chb-filters">${tagsUsed.map(([k, l]) => chip(k, l)).join('')}</div>
      <div class="chb-grid">${list.map(x => hubCard(x, st)).join('') || '<p class="chb-empty">Bu etikette hikaye yok.</p>'}</div>`);
    view.querySelectorAll('[data-hbt]').forEach(b => b.onclick = () => { ui.hubT = b.dataset.hbt; renderHub(); });
    if (list.length) hubExpOn(list, 'carmenhub-' + (tf || 'hepsi'));
  }
  // 🔗 site bağlantıları: ilk sonucun altında [etiket, bağlantı, (ui ayarı: sitedeki filtre)]
  const BB_LINKS = {
    carmen: [['👑 VIP', '#/carmen', { cmF: 'vip' }], ['✨ Yeni ilanlar', '#/carmen', { cmF: 'new' }], ['● Çevrimiçi', '#/carmen', { cmF: 'on' }], ['🔥 Kondomsuz', '#/carmen', { cmF: 'raw' }]],
    gothic: [['👑 VIP', '#/gothic', { gtF: 'vip' }], ['✨ Yeni ilanlar', '#/gothic', { gtF: 'new' }], ['● Uyanık', '#/gothic', { gtF: 'on' }], ['🔥 Kondomsuz', '#/gothic', { gtF: 'raw' }]],
    meisove: [['👑 VIP', '#/meisove', { msF: 'vip' }], ['✨ Yeni ilanlar', '#/meisove', { msF: 'new' }], ['● Taze', '#/meisove', { msF: 'on' }], ['🔥 Kondomsuz', '#/meisove', { msF: 'raw' }]],
    fans: [['🫦 Tüm hesaplar', '#/fans', { fnTab: 'all' }], ['⭐ Aboneliklerim', '#/fans', { fnTab: 'subs' }]],
    jobs: [['💼 Tüm ilanlar', '#/is'], ['🏢 Ofis İlanları', '#/is/ofis'], ['🏋️ Spor Salonu İlanları', '#/is/spor']],
    doodle: [['🎨 Bugünün doodle\'ı', '#/doodle'], ['🗓️ Doodle takvimi', '#/doodle']],
    deal: [['📋 Anlaşma maddeleri', '#/deal'], ['💎 Değer sistemi', '#/deal/deger'], ['👑 Vajinal kondomsuz', '#/deal/vajinal'], ['🤝 Örnek anlaşmalar', '#/deal/ornek']],
    health: [['🛡️ Korunma yöntemleri', '#/saglik/korunma'], ['🚨 Kondom yırtıldı', '#/saglik/acil'], ['🦠 Enfeksiyonlar', '#/saglik/cybe'], ['❓ Bilgi testi', '#/saglik/quiz']],
    mag: [['📚 Dergi bayii', '#/dergi'], ['🔖 Kaldığım yer', '#/dergi/devam'], ['🎓 Seks eğitimi', '#/dergi/egitim']],
    station: [['🛒 Mağaza', '#/station'], ['🌱 Meisove Bahçesi & Bar', '#/station/bahce'], ['💆 Spa Tycoon', '#/station/spa'], ['🫦 Fans Ajansı', '#/station/ajans'], ['📚 Kütüphane', '#/station/kutuphane']],
    deephug: [['🫂 Kalıplar', '#/deephug'], ['🧩 Cümle parçaları', '#/deephug/parcalar'], ['🧪 Atölye', '#/deephug/atolye'], ['⭐ Koleksiyonum', '#/deephug/koleksiyon']],
    hub: [['📚 Tüm hikayeler', '#/hub', { hubT: '' }], ['🔁 İçeride tekrar', '#/hub', { hubT: 'tekrar' }], ['❤️ Favorilerim', '#/hub/favori']],
    belly: [['🪙 Gazino Gecesi', '#/dans', { odF: 'gazino' }], ['👑 Saray Gösterisi', '#/dans', { odF: 'saray' }], ['🩰 Dans Dersi', '#/dans', { odF: 'ders' }], ['🪬 Tüm dansözler', '#/dans', { odF: '' }]],
    secret: [['🔑 Gizli Buluşma', '#/gizli', { seF: 'gizli' }], ['🥂 Yıldönümü Sapağı', '#/gizli', { seF: 'yil' }], ['💍 Hotwife', '#/gizli', { seF: 'hw' }], ['🐍 Tüm ilanlar', '#/gizli', { seF: '' }]]
  };
  // ✏️ "Şunu mu demek istediniz": site adı / adresi / anahtarı arasında en yakın yazım (Levenshtein)
  function bbDidYouMean(q) {
    const n = bbNorm(q).replace(/ /g, '');
    if (n.length < 3) return null;
    const lev = (a, b) => { let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[b.length]; };
    let best = null;
    netSites().forEach(s => [bbPlain(s.logo), s.url.replace(/\.com$/, ''), s.k].forEach(c => {
      const d = lev(n, bbNorm(c).replace(/ /g, ''));
      if (!best || d < best.d) best = { d, s, t: bbPlain(s.logo) };
    }));
    return best && best.d > 0 && best.d <= Math.max(2, Math.floor(n.length / 3)) ? best : null;
  }
  // 📢 sponsorlu ilanlar: sorgu ilanın adı / mesleği / şehri / özellikleri / sitesiyle eşleşirse (VIP ve çevrimiçi önde) en çok 2
  function bbAds(q) {
    const n = bbNorm(q);
    if (!n) return [];
    const words = n.split(' '), seed = [...n].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) | 0, 7);
    const pool = new Map();
    [...cmAll(), ...gtAds(), ...msAds()].forEach(c => c && c.id && !pool.has(c.id) && pool.set(c.id, c));
    const site = c => c.goth ? ['Gothic.com', `#/gothic/${c.id}`] : c.meisove || String(c.id).startsWith('ms') ? ['Meisove.com', `#/meisove/${c.id}`] : ['Carmen.com', `#/carmen/${c.id}`];
    return [...pool.values()].filter(c => {
      const t = bbNorm(`${c.name || ''} ${c.job || ''} ${c.city || ''} ${(c.traits || []).join(' ')} ${site(c)[0]}`);
      return words.every(w => t.includes(w));
    }).map(c => ({ c, r: (cmVip(c) ? 2 : 0) + (cmOnline(c) ? 1 : 0) + (((seed ^ cmNum(c, 'bb', 997)) >>> 0) % 997) / 1000 }))
      .sort((a, b) => b.r - a.r).slice(0, 2).map(({ c }) => ({ c, site: site(c)[0], href: site(c)[1] }));
  }
  function renderBooble() {
    const q = ui.bbQ || '', sites = netSites(), dd = bbDoodle();
    const L = dd ? ['B', `<b class="bb-dd">${dd[2][0]}</b>`, `<b class="bb-dd">${dd[2][1]}</b>`, 'b', 'l', 'e'] : [...'Booble'];
    const logo = `${dd && dd[5] ? `<style>${DS_CSS}</style>` : ''}<span class="bb-logo${dd ? ' doodle' : ''}${bbDs(dd)}"${dd ? ` role="button" tabindex="0" title="${esc(dd[3])}"` : ''}>${L.map(x => `<i>${x}</i>`).join('')}</span>${dd ? `<small class="bb-ddt">${esc(dd[3])}</small>` : ''}`;
    const pics = cmAll().filter(c => c.photo), pic = s => pics.length ? pics[[...s.k].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) >>> 0, 7) % pics.length] : null;
    const thumb = s => { const c = pic(s); return c ? `<span class="bb-th" style="--mtbg:${esc(grad(c))}"><img src="${esc(c.photo)}" alt="" onerror="this.remove()"></span>` : ''; };
    const result = (s, i) => `<div class="bb-hit"><a class="bb-res" href="${s.href}">${thumb(s)}
          <span class="bb-site"><span class="bb-fav">${s.ic}</span><span><b>${esc(bbPlain(s.logo))}</b><small>https://${esc(s.url)}</small></span></span>
          <span class="bb-title">${s.logo}</span><span class="bb-desc">${esc(s.desc)}</span></a>
          ${!i && BB_LINKS[s.k] ? `<div class="bb-sl">${BB_LINKS[s.k].map((l, j) => `<a href="${l[1]}" data-bbl="${s.k}:${j}">${esc(l[0])}</a>`).join('')}</div>` : ''}</div>`;
    const ad = ({ c, site, href }) => `<a class="bb-ad" href="${href}" style="--mtbg:${esc(grad(c))}">
          <span class="bb-adp">${c.photo ? `<img src="${esc(c.photo)}" alt="">` : `<span>${esc((c.name || '?')[0])}</span>`}</span>
          <span class="bb-adt"><small><b class="bb-spn">Sponsorlu</b> · ${esc(site)}</small>
          <b class="bb-title">${esc((c.name || 'İsimsiz').split(' ')[0])}${c.age ? `, ${esc(c.age)}` : ''}${c.job ? ` – ${esc(c.job)}` : ''}${cmVip(c) ? ' 👑' : ''}</b>
          <span class="bb-desc">${esc(cmPick(c, 'hsl', c.goth ? HOME_HOT_GT : HOME_HOT))} · ⭐ ${cmStars(c)}${cmOnline(c) ? ' · <em class="bb-on">●</em>' : ''}</span></span></a>`;
    const results = () => {
      const q2 = ui.bbQ || '', all = q2.trim() === '*', h = bbSearch(q2);
      if (!bbNorm(q2) && !all) return '';
      const ads = all ? [] : bbAds(q2), dym = all || h.length ? null : bbDidYouMean(q2);
      const fix = dym ? `<div class="bb-dym">Şunu mu demek istediniz: <button type="button" data-bbq="${esc(dym.t)}">${esc(dym.t)}</button></div>` : '';
      return `${fix}${ads.map(ad).join('')}${h.length
        ? `<small class="bb-cnt">Yaklaşık ${h.length} sonuç (0,${String(Math.floor(Math.random() * 40) + 10)} saniye)</small>${h.map(result).join('')}`
        : `<div class="bb-none"><b>"${esc(q2)}"</b> ile eşleşen site bulunamadı.<small>Öneriler: farklı kelimeler dene ya da site adını yaz (ör. <i>tinder</i>, <i>fans</i>, <i>carmen.com</i>).</small></div>`}`;
    };
    view.innerHTML = `<div class="bb-site${bbNorm(q) ? ' has-q' : ''}">
      <div class="bb-bar"><a class="cm-back" href="#/" aria-label="Geri">${ICON.arrowLeft}</a><span class="cm-url">🔒 booble.com${bbNorm(q) ? '/search?q=' + esc(encodeURIComponent(q)) : ''}</span></div>
      <div class="bb-home"><span class="bb-lw">${logo}</span>
        <form class="bb-form" id="bbForm"><span>🔍</span><input id="bbQ" type="search" placeholder="Booble'da ara ya da site adı yaz" value="${esc(q)}" autocomplete="off" enterkeyhint="search"></form>
        <div class="bb-btns"><button type="submit" form="bbForm" class="btn ghost sm">Booble'da ara</button><button type="button" class="btn ghost sm" id="bbLucky">Şansımı deneyeceğim</button></div>      </div>
      <div class="bb-results" id="bbRes">${results()}</div>
      <footer class="bb-foot">Booble · <button type="button" class="bb-all" data-bbq="*">Tüm siteler</button> · <a href="#/doodle">🎨 Doodle'lar</a> · Gizli sekme 🕶️</footer></div>`;
    const inp = $('#bbQ'), res = $('#bbRes'), site = view.querySelector('.bb-site');
    const upd = () => { ui.bbQ = inp.value; site.classList.toggle('has-q', !!bbNorm(inp.value) || inp.value.trim() === '*'); res.innerHTML = results(); };
    view.querySelector('.bb-all').onclick = () => { inp.value = '*'; upd(); };
    inp.oninput = () => { if (!inp.value.trim()) upd(); };
    $('#bbForm').onsubmit = e => { e.preventDefault(); upd(); };
    $('#bbLucky').onclick = () => { const h = bbSearch(inp.value); location.hash = (h[0] || sites[Math.floor(Math.random() * sites.length)]).href; };
    res.onclick = e => {
      const f = e.target.closest('[data-bbq]'), l = e.target.closest('[data-bbl]');
      if (f) { inp.value = f.dataset.bbq; upd(); inp.focus(); }
      if (l) { const [k, j] = l.dataset.bbl.split(':'), p = BB_LINKS[k][+j][2]; if (p) Object.assign(ui, p); }
    };
    const lg = view.querySelector('.bb-logo.doodle');
    if (lg) lg.onclick = lg.onkeydown = e => {
      if (e.type === 'keydown' && e.key !== 'Enter') return;
      if (dd[4]) location.hash = dd[4]; else $('#bbLucky').click();
    };
    if (!bbNorm(q)) inp.focus();
  }
  function netSites() {
    return [
      { k: 'carmen', href: '#/carmen', ic: '🌹', logo: 'Carmen<i>.com</i>', url: 'carmen.com', desc: 'Şehrin en seçkin ilanları: profiller, seanslar, kondom kuralları ve yorumlar.', chips: [`${cmAll().length} ilan`, `👑 ${cmAll().filter(cmVip).length} VIP`] },
      { k: 'gothic', href: '#/gothic', ic: '🦇', logo: 'Gothic<i>.com</i>', url: 'gothic.com', desc: 'Carmen.com\'un karanlık kardeşi: vampir, cadı, succubus… Halloween fantezilerini seven kızlar, gece görüşmesi ve perili mekanlar.', chips: [`${gtAll().length} ilan`, '🎃 Halloween'] },
      { k: 'meisove', href: '#/meisove', ic: '🍓', logo: 'Meisove<i>.com</i>', url: 'meisove.com', desc: 'Meyve kızlarının ilan sitesi: slime gibi yumuşacık ama aromalı 🍋 Limon, 🍓 Çilek, 🍊 Portakal, 🍷 Şarap, 🍸 Vodka, 🍯 Bal, 🌵 Tekila, 🍾 Şampanya, 🥛 Süt Kız. Tadına bak, sohbet doğrudan fanteziyle başlar.', chips: [`${msAll().length} ilan`, '🎭 doğrudan fantezi'] },
      { k: 'tinder', href: '#/tinder', ic: '🔥', logo: 'Carmen<i>Tinder</i>', url: 'carmentinder.com', desc: 'Kaydır, eşleş, yaz: sağa kaydırırsan sohbet açılır ve ilk selamı o verir. 💘 Seni beğenenler ilk mesajlarını çoktan yazmış. ⭐ süper beğeni, filtreler, geri al.', chips: [`💘 ${chars().length} eşleşme`, '👆 kaydır'] },
      { k: 'bumble', href: '#/bumble', ic: '🐝', logo: 'Carmen<i>Bumble</i>', url: 'carmenbumble.com', desc: 'Tinder\'ın ateşli kardeşi: kızlar şehvetli, profilleri açık sözlü ("şu an çıplağım", "favori pozisyonum…"). İlk mesajı hep o atar.', chips: [`🐝 ${chars().filter(x => x.src === 'bm').length} eşleşme`, '🔥 18+'] },
      { k: 'fans', href: '#/fans', ic: '🫦', logo: 'Carmen<i>Fans</i>', url: 'carmenfans.com', desc: 'Abone ol, kilitli gönderileri aç; haftanın kostümü ve özel içerikler.', chips: [`${Object.keys(fnState().subs).length} abonelik`, '📢 haftalık kostüm'] },
      { k: 'mag', href: '#/dergi', ic: '📖', logo: 'Carmen<i>Mag</i>', url: 'carmenmag.com', desc: 'Erotik dergi bayii: Velvet, Ateş, Noir, Ten ve Sır. Sayfaları gerçek dergi gibi çevir; kapak kızlarının anlatımlı fotoğraf setleri, röportajlar, seanslar, pozisyon önerileri, seks eğitimi ve site reklamları. Dergi, magazin.', chips: [`📖 ${MG().titles.length} dergi`, '🆕 her ay yeni sayı'] },
      { k: 'deephug', href: '#/deephug', ic: '🫂', logo: 'Deep<i>Hugging</i>', url: 'deephugging.co', desc: 'Daha etkili, daha betimlemeli mesajlar: olay ve durumlara göre kalıplar. Senin ve onun mesajları; boşalma akışı, hisler, sımsıkı sarılıp boşalma, boşaldıkça sarılma. Atölyede üret, kaydet, sohbette kullan.', chips: [`🫂 ${DH().K.length} kalıp`, `⭐ ${dhSt().saved.length} kayıt`] },
      { k: 'hub', href: '#/hub', ic: '📚', logo: 'Carmen<i>Hub</i>', url: 'carmenhub.com', desc: 'Sarılma olaylarından yazılmış erotik hikayeler: koala, kalp ritmi, slow dans, kilitli kollar, battaniye altı… Sımsıkı sarılıp boşalma, boşaldıkça sarılma, içeride bir kez daha. Hikaye, okuma, sarılma.', chips: [`📚 ${HUB().stories.length} hikaye`, `✅ ${Object.keys(hubSt().read).length} okundu`] },
      { k: 'station', href: '#/station', ic: '🎮', logo: 'Carmen<i>Station</i>', url: 'carmenstation.com', desc: 'Steam gibi oyun mağazası: yetişkin tycoon ve idle oyunlar. Kütüphane, oynama süresi, başarımlar, istek listesi. Oyunlar: 🌱 Meisove Bahçesi & Bar (meyve kızlarını dik, sık, mahzende yıllandır, barda kokteyl sat) 💆 Spa Tycoon (masözleri işe al, kabinleri doldur, salonunu zincire çevir) ve 🫦 Fans Ajansı (idle clicker: dokun, beğeni topla, kızını açtır). Oyun, game, spa, masaj, clicker.', chips: [`🎮 ${CST_GAMES.filter(g => !g.soon).length} oyun`, `🔜 ${CST_GAMES.filter(g => g.soon).length} yakında`] },
      { k: 'stay', href: '#/otel', ic: '🏨', logo: 'Carmen<i>Stay</i>', url: 'carmenstay.com', desc: 'Otel odası, jakuzili süit, VIP loca… rezervasyon yap, sohbet orada başlasın.', chips: [`${SY_VENUES.length} mekan`, `🗓️ ${syRes().length} rezervasyon`] },
      { k: 'gram', href: '#/gram', ic: '📸', logo: 'Carmen<i>tagram</i>', url: 'carmentagram.com', desc: 'Instagram gibi: akış, hikayeler, profiller. Beğen, yorum yap (o da cevap verir), takip et, DM at.', chips: [`${cmAll().length} hesap`, `➕ ${Object.keys(grState().follow).length} takip`] },
      { k: 'flix', href: '#/flix', ic: '🍿', logo: 'Carmen<i>Flix</i>', url: 'carmenflix.com', desc: 'Netflix gibi: filmler yazışma olarak oynar. Lezbiyen, aldatma, grup; olay olay, güçlü anlatımla.', chips: [`${fxAll().filter(t => t.k === 'film').length} film`, '👩‍❤️‍👩 Lezbiyen'] },
      { k: 'live', href: '#/canli', ic: '🎥', logo: 'Carmen<i>Live</i>', url: 'carmenlive.com', desc: 'Canlı yayınlar: bahşiş gönder, dans ettir, kostüm değiştirt, özel yayına geç.', chips: [`🔴 ${cmAll().filter(cmOnline).length} canlı`, '🎯 bahşiş hedefi'] },
      { k: 'shop', href: '#/shop', ic: '🛍️', logo: 'Carmen<i>Shop</i>', url: 'carmenshop.com', desc: 'Oyuncak, iç çamaşırı, kostüm. Kargo gelince sohbette "Paketin geldi, açayım mı? 😏"', chips: [`${shopProds().length} ürün`, `📦 ${shopData().orders.filter(o => !o.done).length} yolda`] },
      { k: 'jobs', href: '#/is', ic: '💼', logo: 'Carmen<i>Jobs</i>', url: 'carmenjobs.com', desc: 'Onun iş yerine başvur: mülakat Patron – Sekreter, Doktor, Hoca gibi rol fantezileriyle başlar.', chips: [`${cmAll().filter(c => c.job).length} ilan`, '🎭 rol hazır'] },
      { k: 'school', href: '#/okul', ic: '🎓', logo: 'Carmen<i>School</i>', url: 'carmenschool.com', desc: 'Ders bitti, sınıf boş: hocalar ve öğrenciler. Birine dokun, sohbet doğrudan Hoca – Öğrenci, Kadın Hoca ya da Dans Hocası fantezisiyle başlar.', chips: [`🎓 ${cmAll().length} kişi`, '🎭 hoca fantezisi'] },
      { k: 'impact', href: '#/impact', ic: '✨', logo: 'Carmen<i>Impact</i>', url: 'carmenimpact.com', desc: 'Genshin kadınları: 🎲 Yelan, ⚔️ Clorinde, 🔥 Mavuika, ☁️ Xianyun. Her birinin iki olayı var; dokun, sohbet doğrudan onun sahnesiyle ve kendi ağzıyla başlar. 🌠 Dilek tut, rastgele biri gelsin.', chips: ['✨ 4 karakter', '🌠 dilek'] },
      { k: 'gasino', href: '#/gasino', ic: '🎰', logo: 'Carmen<i>Gasino</i>', url: 'carmengasino.com', desc: 'Gazinonun Bunny Girl\'leri: rulet, blackjack, kokteyl servisi, jackpot süiti, kulis ve strip poker. Bir masaya otur, sohbet o sahneyle, tavşan kostümüyle ve onun ağzıyla başlar. 🎰 Jackpot çevir, rastgele biri gelsin.', chips: ['🐰 6 masa', '🎰 jackpot'] },
      { k: 'church', href: '#/kilise', ic: '⛪', logo: 'Carmen<i>Church</i>', url: 'carmenchurch.com', desc: 'Manastırın ilanları: rahibeler ve başrahibeler. Dua sırası, tespih bağı, kutsal su banyosu, bahçede yasak meyve, itiraf kabini, sunak önü… Birine dokun, sohbet o sahneyle ve cübbesiyle başlar.', chips: [`🕯️ ${cmAll().length} ilan`, '🔔 gece yarısı'] },
      { k: 'farm', href: '#/ciftlik', ic: '🚜', logo: 'Carmen<i>Farm</i>', url: 'carmenfarm.com', desc: 'Hayvan fantezisi ilanları: kedi, inek, tavşan, tilki, köpek, unicorn, kurt ve koyun kızlar. Kulak, kuyruk, çan, tasma; hepsi kostüm ve rol. Birine dokun, sohbet onun sahnesiyle başlar.', chips: [`🐾 ${cmAll().length} ilan`, `🚜 ${Object.keys(FM_T).length} hayvan`] },
      { k: 'massage', href: '#/masaj', ic: '💆', logo: 'Carmen<i>Massage</i>', url: 'carmenmassage.com', desc: 'Masöz ilanları: yağlı masaj, nuru, masaj masası ve mutlu son. Bir paket seç, sohbet Masaj salonunda, masöz önlüğüyle ve o paketin sahnesiyle başlar.', chips: [`💆 ${cmAll().length} masöz`, `🧴 ${Object.keys(MZ_P).length} paket`] },
      { k: 'belly', href: '#/dans', ic: '🪬', logo: 'Carmen<i>Oryantal</i>', url: 'carmenoryantal.com', desc: 'Dansöz ilanları: gazino kulisi, saray gösterisi, locada shimmy, göbek dansı ve birebir dans dersi. Bir paket seç, sohbet o sahnede, oryantal kostümüyle ve paketin gösterisiyle başlar. Dansöz, oryantal, belly dance.', chips: [`🪬 ${cmAll().length} dansöz`, `🎟️ ${Object.keys(OD_P).length} paket`] },
      { k: 'secret', href: '#/gizli', ic: '🐍', logo: 'Carmen<i>Secret</i>', url: 'carmensecret.com', desc: 'Gizli ilişki ilanları: sevgilisi ya da kocası olan kızlar. Sahte mazeret, yıldönümü sapağı; hotwife\'larda kocanın kuralları ve izleyen koca. Birine dokun, sohbet o buluşmanın sahnesiyle başlar.', chips: [`🐍 ${cmAll().length} ilan`, `🔑 ${Object.keys(SE_P).length} buluşma`] },
      { k: 'amor', href: '#/amor', ic: '💝', logo: 'Carmen<i>Amor</i>', url: 'carmenamor.com', desc: 'Kızlar sana flört ediyor: biriyle sohbet aç, sohbette hediye gönder, kalbini kazan. Gülden pırlanta kolyeye, şiir kitabından Paris seyahatine.', chips: [`💗 ${Object.keys(amData().love).length} kalp`, `🎁 ${AM_GIFTS.length} hediye`] },
      { k: 'clinic', href: '#/klinik', ic: '🩺', logo: 'Carmen<i>Klinik</i>', url: 'carmenklinik.com', desc: 'Rahatsızsan doktora git: şikayetini seç, muayene ve tedavi sohbette; tam check-up ve mesai sonrası muayene sahneleri. Ayrıca döngü takvimi, hamilelik haftası, ultrason notları.', chips: [`👩‍⚕️ ${klAll().length} doktor`, `🤰 ${chars().filter(c => pregWeek(c)).length} hamile`] },
      { k: 'health', href: '#/saglik', ic: '📗', logo: 'Carmen<i>Sağlık</i>', url: 'carmensaglik.org', desc: 'Tamamen eğitim amaçlı cinsel sağlık rehberi: rıza, anatomi, korunma yöntemleri, kondom yırtılınca ya da hap unutulunca ne yapılır, cinsel yolla bulaşan enfeksiyonlar, adet döngüsü, gebelik, sık yaşanan sorunlar ve nereye başvurulur. Bilgi testi ve döngü hesaplayıcı.', chips: [`📚 ${HS().topics.length} konu`, '🎓 eğitim'] },
      { k: 'deal', href: '#/deal', ic: '🤝', logo: 'Carmen<i>Deal</i>', url: 'carmendeal.com', desc: 'Anlaşma rehberi: yakınlaşmadan önce neler konuşulur? Öpüşmeden penetrasyona, kondomdan posta sayısına bütün maddeler, her birinin değeri ve değeri neyin değiştirdiği.', chips: [`📋 ${DEAL().terms.length} madde`, '💎 değer sistemi'] },
      { k: 'conf', href: '#/itiraf',ic: '🎭', logo: 'Confess<i>ly</i>', url: 'confessly.com', desc: 'İsimsiz aldatma itirafları: kocası maç izlerken üst katta, düğünden önceki gece, balayında spa\'da… Kadın da erkek de yazar.', chips: [`${CF_POOL.length} itiraf`, '🔥😂😳'] },
      { k: 'cr', href: '#/creative', ic: '✨', logo: 'Carmen<i>Creative</i>', url: 'carmencreative.com', desc: 'Yeni pozisyon ve olay üret: her olayın mekan, tempo, rol, açı… türevleri, yepyeni fikirler ve 🎲 fikir makinesi. Beğendiğini Monia\'ya ekle.', chips: [`${CR_IDEAS.length} yeni fikir`, `🔬 ${CR_LENS.length + 1} mercek`] },
      { k: 'ch', href: '#/choise', ic: '👑', logo: 'Carmen<i>Choise</i>', url: 'carmenchoise.com', desc: '4, 8, 16 ya da 32 kız: her turda ikisi seni ikna etmeye çalışır, teklifler yağdırır. Birini tercih et, onayla; diğeri elenir. Kazananla sohbet başlar.', chips: [`👥 ${cmAll().length} aday`, ui.ch ? (ui.ch.champ ? '🏆 şampiyon belli' : `🏆 ${chRoundName(ui.ch.n0)}`) : '⚔️ eleme turnuvası'] },
      { k: 'studio', href: '#/figur', ic: '🧍', logo: 'Carmen<i>Studio</i>', url: 'carmenstudio.com', desc: '2D figür stüdyosu: karakterlerini çizilmiş figür olarak gör; poz, ifade, kıyafet ve çizim stilini alttaki butonlarla değiştir, kendi karakterini oluştur, profil portresini seç.', chips: [`🧍 ${Stories.Fig ? new Set([...Stories.Fig.POSES, ...Stories.Fig.PORTRAIT]).size : 0} poz`, '🎌 anime'] },
      { k: 'events', href: '#/events', ic: '🎓', logo: 'Carmen<i>Events</i>', url: 'carmenevents.com', desc: 'Olaylar okulu: bütün olaylar kategorilere göre ders ders anlatılır. Her kategorinin bir hocası var; ne olduğunu, nasıl tetiklendiğini ve sonunda ne olduğunu öğretir, istersen pratiği onunla yaparsın.', chips: [`📚 ${allEvents().length} olay`, `👩‍🏫 ${Math.min(EVN_N, cmAll().length)} hoca`] },
      { k: 'news', href: '#/news', ic: '📰', logo: 'Carmen<i>News</i>', url: 'carmennews.com', desc: 'Lia\'nın gazetesi: her yeni sürümün haberi burada. Başlık kartlarından birine tıkla, haberin uzun anlatımını oku; her haber ilgili siteye, sahneye ya da kitap bölümüne götürür. Haber, yeni, güncelleme, gazete.', chips: [`📰 ${HOME_NEWS.length} haber`, newsUnseen() ? `🆕 ${newsUnseen()} yeni` : '✅ hepsi okundu'] },
      { k: 'doodle', href: '#/doodle', ic: '🎨', logo: 'Doodle<i>Booble</i>', url: 'doodlebooble.com', desc: 'Booble\'ın özel gün logoları tek sayfada: bugünün doodle\'ı, sıradaki için geri sayım ve ay ay doodle takvimi. Her doodle ilgili siteye ya da yeni olaylara götürür.', chips: [`🎨 ${BB_DOODLES.length} doodle`, bbDoodle() ? '🟢 bugün yayında' : '🗓️ takvim'] },
      { k: 'guide', href: '#/guide', ic: '🧭', logo: 'Carmen<i>Guide</i>', url: 'carmenguide.com', desc: 'Yardım sitesi: kitaplık, olay rehberi, bot deneyi ve benim mesajlarım. Bir şey nasıl yapılır, buradan bak.', chips: [`📚 ${BOOKS.length} kitap`, '🧪 bot deneyi'] }
    ].filter(s => editOn() || !EDIT_SITES.includes(s.k));
  }
  // ✏️ sadece düzenleme modunda listelenen siteler (Booble, ana sayfa, Ben); adresleri yine açılır
  const EDIT_SITES = [];
  // 🧭 sitedeyken alt butonlar: 🔍 Booble + sitenin kendi butonları [ic, ad, href, ui yaması] + 💬 Mesaj (listede olmayan site: site girişi + 🏠)
  const SITE_NAV = {
    // 🧍 Carmen Studio: butonlar sayfayı yeniden kurmaz, yalnız paneli değiştirir (ui.siteNavSwap)
    figur: [['🧍', 'Poz', '#/figur', { figT: '' }], ['😊', 'İfade', '#/figur', { figT: 'ex' }], ['👗', 'Görünüm', '#/figur', { figT: 'look' }], ['👚', 'Kıyafet', '#/figur', { figT: 'giy' }], ['✏️', 'Oluştur', '#/figur', { figT: 'yap' }], ['📸', 'Portre', '#/figur', { figT: 'port' }], ['🚶', 'Sokak', '#/figur', { figT: 'sokak' }]],
    carmen: [['🌹', 'İlanlar', '#/carmen', { cmF: '' }], ['⭐', 'Yorumlar', '#/carmen/x-yorum'], ['📊', 'Karşılaştır', '#/carmen/x-kars'], ['🏷️', 'Ajanslar', '#/carmen/x-ajans'], ['💬', 'Mesajlar', '#/carmen/x-mesaj']],
    gothic: [['🦇', 'İlanlar', '#/gothic', { gtF: '' }], ['🌕', 'Bu gece', '#/gothic/x-ay'], ['🕯️', 'Ritüel', '#/gothic/x-rituel'], ['💬', 'Mesajlar', '#/gothic/x-mesaj']],
    tinder: [['🔥', 'Kaydır', '#/tinder'], ['💬', 'Mesajlar', '#/tinder/x-mesaj']],
    meisove: [['🍓', 'Vitrin', '#/meisove', { msF: '' }], ['🍃', 'Mevsim', '#/meisove/x-mevsim'], ['🎮', 'Oyun', '#/station/bahce'], ['🧺', 'Sepet', '#/meisove/x-sepet']],
    okul: [['🎓', 'İlanlar', '#/okul'], ['📅', 'Program', '#/okul/x-program'], ['🎭', 'Kulüpler', '#/okul/x-kulup']],
    impact: [['✨', 'Karakterler', '#/impact'], ['🌠', 'Dilek', '#/impact/x-dilek'], ['🗺️', 'Bölgeler', '#/impact/x-bolge']],
    gasino: [['🎰', 'Salon', '#/gasino'], ['🪙', 'Kasa', '#/gasino/x-kasa'], ['👑', 'VIP', '#/gasino/x-vip']],
    ciftlik: [['🐾', 'İlanlar', '#/ciftlik', { fmF: '' }], ['🗺️', 'Harita', '#/ciftlik/x-harita'], ['🥕', 'Bakım', '#/ciftlik/x-bakim']],
    saglik: [['📚', 'Konular', '#/saglik'], ['🛡️', 'Korunma', '#/saglik/korunma'], ['❓', 'Bilgi testi', '#/saglik/quiz'], ['📞', 'Nereye?', '#/saglik/yardim']],
    deal: [['📋', 'Maddeler', '#/deal'], ['💎', 'Değer', '#/deal/deger'], ['🤝', 'Örnek anlaşmalar', '#/deal/ornek'], ['✅', 'Seçim', '#/deal/sec']],
    klinik: [['🩺', 'Klinik', '#/klinik'], ['📋', 'Muayene', '#/klinik/x-form'], ['🏥', 'Bölümler', '#/klinik/x-bolum'], ['💊', 'Kür', '#/klinik/x-kur']],
    fans: [['🫦', 'Keşfet', '#/fans', { fnTab: '' }], ['⭐', 'Abonelik', '#/fans', { fnTab: 'subs' }], ['🔖', 'Kaydedilen', '#/fans', { fnTab: 'saved' }], ['💬', 'Mesajlar', '#/fans/x-mesaj']],
    amor: [['💝', 'İstekler', '#/amor'], ['💬', 'Mesajlar', '#/amor/x-mesaj']],
    canli: [['🔴', 'Yayınlar', '#/canli'], ['💬', 'Mesajlar', '#/canli/x-mesaj']],
    shop: [['🧸', 'Oyuncak', '#/shop', { shTab: 'toy' }], ['🎭', 'Kostüm', '#/shop', { shTab: 'cos' }], ['📦', 'Siparişler', '#/shop', { shTab: 'orders' }]],
    is: [['💼', 'İlanlar', '#/is'], ['🏢', 'Ofis', '#/is/ofis'], ['🎤', 'Mülakat', '#/is/x-mulakat'], ['📄', 'CV', '#/is/x-cv']],
    gram: [['🏠', 'Akış', '#/gram'], ['🔎', 'Keşfet', '#/gram/kesfet'], ['💬', 'Mesajlar', '#/gram/x-mesaj']],
    bumble: [['🐝', 'Eşleş', '#/bumble'], ['💬', 'Mesajlar', '#/bumble/x-mesaj']],
    events: [['📚', 'Dersler', '#/events'], ['🎬', 'Sahneler', '#/events/sahneler'], ['📖', 'Bölümler', '#/events/bolumler'], ['📜', 'Hikâye', '#/events/hikaye']],
    dergi: [['📚', 'Bayi', '#/dergi'], ['🔖', 'Kaldığım yer', '#/dergi/devam'], ['🎓', 'Eğitim', '#/dergi/egitim']],
    station: [['🛒', 'Mağaza', '#/station'], ['📚', 'Kütüphane', '#/station/kutuphane'], ['♡', 'İstek', '#/station/istek']],
    deephug: [['🫂', 'Kalıplar', '#/deephug'], ['🧩', 'Parçalar', '#/deephug/parcalar'], ['🧪', 'Atölye', '#/deephug/atolye'], ['⭐', 'Koleksiyon', '#/deephug/koleksiyon'], ['📊', 'Sıralama', '#/deephug/sira']],
    hub: [['📚', 'Hikayeler', '#/hub', { hubT: '' }], ['🔁', 'Tekrar', '#/hub', { hubT: 'tekrar' }], ['❤️', 'Favoriler', '#/hub/favori']],
    kilise: [['🕯️', 'İlanlar', '#/kilise', { kcF: '' }], ['🙏', 'İtiraf', '#/kilise/x-itiraf'], ['📅', 'Ayinler', '#/kilise/x-ayin']],
    masaj: [['💆', 'Masözler', '#/masaj', { mzF: '' }], ['📅', 'Randevu', '#/masaj/x-randevu'], ['🎟️', 'Spa kartı', '#/masaj/x-kart']],
    dans: [['🪬', 'Dansözler', '#/dans', { odF: '' }], ['🪙', 'Gazino', '#/dans', { odF: 'gazino' }], ['🩰', 'Ders', '#/dans', { odF: 'ders' }]],
    gizli: [['🐍', 'İlanlar', '#/gizli', { seF: '' }], ['🔐', 'Kutu', '#/gizli/x-kutu'], ['🕵️', 'Şüphe', '#/gizli/x-iz'], ['💬', 'Mesajlar', '#/gizli/x-mesaj']]
  };
  function drawSiteNav(site) {
    const nav = $('#nav');
    if (!nav) return;
    let box = nav.querySelector('.nav-site');
    if (!box) {
      // ⚡ sitelerde ekran dışındaki ilan kartlarının düzeni / boyaması atlanır (görünür olunca çizilir, boyutu hatırlanır)
      document.head.insertAdjacentHTML('beforeend', `<style>html[data-site] #view [class*=grid] > *, html[data-site] #view [class*=vrow] > * { content-visibility: auto; contain-intrinsic-size: auto 220px; }</style>`);
      document.head.insertAdjacentHTML('beforeend', `<style>.nav-site{display:none}.app.site-nav .nav-site{display:contents}.app.site-nav .nav>a[data-tab]{display:none!important}
        .nav-site a b{font-size:24px;line-height:28px;height:28px;transition:transform .2s}.nav-site a.active b{transform:scale(1.12)}</style>`);
      box = document.createElement('span');
      box.className = 'nav-site';
      nav.appendChild(box);
      box.addEventListener('click', e => {
        const a = e.target.closest('a[data-sn]');
        if (!a) return;
        const p = (ui.siteNav || [])[+a.dataset.sn];
        if (p && p[3]) Object.assign(ui, p[3]);
        if (location.hash === a.getAttribute('href')) { e.preventDefault(); if (ui.siteNavSwap) ui.siteNavSwap(); else render(); }
      });
      // sayfa içi sekmeler (data-cmf vb.) render() çağırmadan çizer: aktif butonu tıklamadan sonra yenile
      document.addEventListener('click', () => setTimeout(siteNavMark, 0));
    }
    const on = !!site && site !== 'booble';
    app.classList.toggle('site-nav', on);
    if (!on) { box.innerHTML = ''; ui.siteNav = null; return; }
    const s = netSites().find(x => x.href.split('/')[1] === site);
    // alt bar yalnızca sitenin kendi bölümleri (Booble / Mesaj / Ana sayfa yok)
    // 🎮 CarmenStation: oyunun içindeyken alt bar oyunun kendi bölümleri (CST_GAMES[].nav)
    const gm = site === 'station' && ui.route && ui.route.extra === 'oyna' && cstGame(ui.route.id);
    const btns = ui.siteNav = (gm && gm.nav) || SITE_NAV[site] || [[s ? s.ic : '🌐', 'Site', `#/${site}`]];
    box.innerHTML = btns.map((b, i) => `<a href="${b[2]}" data-sn="${i}"><b>${b[0]}</b><span>${esc(b[1])}</span></a>`).join('');
    siteNavMark();
  }
  function siteNavMark() {
    const btns = ui.siteNav;
    if (!btns) return;
    const shop = ui.route.name === 'shop' && !ui.shTab; // CarmenShop varsayılan sekmesi toy
    const act = b => location.hash === b[2] && Object.entries(b[3] || {}).every(([k, v]) => (ui[k] || '') === v);
    document.querySelectorAll('.nav-site a[data-sn]').forEach(a => { const i = +a.dataset.sn; a.classList.toggle('active', act(btns[i]) || (shop && !i)); });
  }

  /* 🌟 Site artısı (SP, v1099): her ilan sitesine kendi mekaniği + görünümü.
   * Özellik sayfaları #/<site>/x-<k> → spPage (render()'da switch'ten önce), SP_PAGES[site][k] = [başlık, () => ({ h, on })].
   * Ana sayfa / ilan sayfası durum bandı + kart eklentileri: spWatch (view MutationObserver) → SP_BAND / SP_DECO.
   * Görünüm: SP_CSS, html[data-site="<site>"] altında site başına; neon temada (html:not([data-skin])) ortak neon şerit + parıltı.
   * Durum: localStorage amor-stories:siteplus (spSt / spSet) */
  const spSt = v => { try { if (v) localStorage.setItem('amor-stories:siteplus', JSON.stringify(v)); return v || JSON.parse(localStorage.getItem('amor-stories:siteplus') || '{}') || {}; } catch (e) { return v || {}; } };
  const spSet = f => { const s = spSt(); f(s); spSt(s); return s; };
  const spDay = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
  const spThr = title => threads().filter(t => t.title === title);
  const spFirst = c => esc(((c && c.name) || 'İsimsiz').split(' ')[0]);
  const spRid = c => c && (c.cmRid || c.id);
  const spOpts = (list, cur) => list.map(c => `<option value="${esc(c.id)}"${c.id === cur ? ' selected' : ''}>${esc(c.name || 'İsimsiz')}${c.age ? ', ' + esc(c.age) : ''}</option>`).join('');
  const spHero = (t, p) => `<div class="sp-hero"><h1>${t}</h1><p>${p}</p></div>`;
  const spMin = m => m >= 60 ? `${Math.floor(m / 60)} sa ${m % 60} dk` : `${m} dk`;
  function spRedo() { const r = ui.route; if (r && r.id && r.id.startsWith('x-')) spPage(r.name, r.id.slice(2)); else render(); }

  // 🌹 Carmen.com: yorumlar, doğrulama, ajanslar
  // yorumlar profildeki sistemle ortak: cmReviews (üretilen) + cmMyRev (amor-stories:carmen-reviews, rid → [{ who, s, t }])
  const cmRevs = c => cmReviews(c);
  const cmMyRevs = c => cmMyRev()[spRid(c)] || [];
  const cmAvg = c => { const r = [...cmRevs(c), ...cmMyRevs(c)].map(x => x.s); return r.reduce((a, b) => a + b, 0) / r.length; };
  const cmVerified = c => cmVip(c) || cmNum(c, 'dgr', 3) > 0;
  const SP_AG = [{ k: 'rose', n: 'Rose Agency', ic: '🌹', d: 'Klasik ve seçkin. Ev seansı yok, sadece otel; ön görüşme şart.', off: 10 },
    { k: 'velvet', n: 'Velvet Club', ic: '🖤', d: 'Gece kuşları. 22:00 sonrası, kostümlü ve rol seansları.', off: 15 },
    { k: 'sunny', n: 'Sunny Girls', ic: '☀️', d: 'Neşeli ve spontane. İlk seans indirimli, gündüz de müsait.', off: 20 },
    { k: 'indie', n: 'Bağımsız', ic: '🦋', d: 'Ajanssız; kurallarını kendi koyar, pazarlık olur.', off: 0 }];
  const cmAgency = c => SP_AG[cmNum(c, 'agc', SP_AG.length)];
  const spRevRow = (who, s, t, ago, del) => `<div class="sp-rev"><b>${'★'.repeat(s)}<i>${'★'.repeat(5 - s)}</i> · ${who}</b><p>${esc(t)}</p><small>${ago}${del != null ? ` · <button type="button" class="sp-link" data-rvdel="${del}">Sil</button>` : ''}</small></div>`;

  // 🦇 Gothic: gece kilidi + ay evresi + ritüel
  const SP_MOON = [['🌑', 'Yeni ay'], ['🌒', 'Hilal'], ['🌓', 'İlk dördün'], ['🌔', 'Şişkin ay'], ['🌕', 'Dolunay'], ['🌖', 'Azalan şişkin ay'], ['🌗', 'Son dördün'], ['🌘', 'Azalan hilal']];
  const spMoon = () => { const L = 29.530589, a = (((Date.now() - Date.UTC(2000, 0, 6, 18, 14)) / 864e5) % L + L) % L, i = Math.floor(a / L * 8 + .5) % 8; return { a, i, ic: SP_MOON[i][0], n: SP_MOON[i][1] }; };
  const gtAwake = () => { const h = new Date().getHours(); return h >= 22 || h < 6; };
  const SP_RIT = { mum: [['🕯️', 'Kırmızı mum', 'tutku'], ['🖤', 'Siyah mum', 'gizem'], ['🤍', 'Beyaz mum', 'masumiyet']],
    ick: [['🍷', 'Kan kırmızısı şarap'], ['🧪', 'Absent'], ['🍯', 'Bal likörü']], kos: [['🕸️', 'Dantel peçe'], ['🖤', 'Siyah korse'], ['🧛‍♀️', 'Kadife pelerin']] };

  // 🍓 Meisove: mevsim + sepet
  const SP_FRUIT = ['🍊 Mandalina', '🍊 Portakal', '🍋 Limon', '🍓 Çilek', '🍓 Çilek', '🍒 Kiraz', '🍑 Şeftali', '🍉 Karpuz', '🍇 Üzüm', '🍎 Elma', '🍐 Armut', '🥝 Kivi'];
  const msFresh = c => cmNum(c, 'fr' + spDay(), 6) === 0;

  // 💼 Jobs: mülakat, terfi, CV, mesai
  const SP_JQ = [['Neden bu iş?', [['Para için, açık konuşayım 💸', 1], ['Ekibe gerçekten katkı sağlamak istiyorum 🤝', 2], ['Patronunuzu etkilemek için 😏', 3]]],
    ['En büyük zayıflığın ne?', [['Fazla çalışmak 😅', 1], ['Mesaiyi uzatmayı severim 🌙', 3], ['Kurallara pek uymam 😈', 2]]],
    ['5 yıl sonra kendini nerede görüyorsun?', [['Senin koltuğunda 👑', 3], ['Aynı masada, mutlu ☕', 1], ['Köşe ofiste, kapısı kapalı 🚪', 2]]],
    ['Mesai sonrası toplantıya kalır mısın?', [['Hayır, 18:00\'de çıkarım', 1], ['Tabii, kim varsa 😏', 3], ['Kahve ısmarlarsan 🙂', 2]]],
    ['Kıyafet kuralı hakkında ne düşünürsün?', [['Takım elbise şart 👔', 1], ['Ne kadar az o kadar iyi 😈', 3], ['Rahat ama şık 👗', 2]]],
    ['Bir sırrı saklayabilir misin?', [['Mezara kadar 🤐', 3], ['Duruma göre 🤷', 2], ['Ben dedikoduyu severim 🗣️', 1]]]];
  const SP_JL = [['🧑‍💼', 'Stajyer', 750], ['💼', 'Çalışan', 1500], ['📈', 'Müdür', 4000], ['👑', 'Patron', 10000]];
  const jbShift = () => { const d = new Date(), h = d.getHours(), wk = d.getDay() > 0 && d.getDay() < 6; return wk && h >= 9 && h < 18 ? 'on' : wk && h >= 18 && h < 22 ? 'after' : 'off'; };

  // 🎓 School: ders programı, kulüpler, sınav haftası, diploma
  const SP_SLOTS = [9, 11, 14, 16], SP_DAYS = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum'];
  const scWeek = () => Math.floor(spDay() / 7);
  const scLesson = (d, s) => SC_FAC[(d * 4 + s + scWeek()) % SC_FAC.length];
  const scNow = () => { const n = new Date(), d = n.getDay() - 1, h = n.getHours(), s = SP_SLOTS.findIndex(x => h >= x && h < x + 2); return d >= 0 && d < 5 && s >= 0 ? scLesson(d, s) : null; };
  const scExam = () => { const d = new Date().getDate(); return d >= 15 && d <= 21; };
  const SP_CLUB = [{ k: 'tiyatro', ic: '🎭', n: 'Tiyatro Kulübü', room: 'Sahne arkası', hint: 'Prova bitti, kulis boş; kostümler askıda, ışıklar loş' },
    { k: 'dans', ic: '💃', n: 'Dans Kulübü', room: 'Aynalı salon', hint: 'Müzik hâlâ açık, aynalar buğulu; herkes çıktı, o esneme yapıyor' },
    { k: 'kutup', ic: '📚', n: 'Kütüphane Gönüllüleri', room: 'Arşiv katı', hint: 'Tozlu raflar, tek lamba; kapanış saati geçti, anahtar onda' },
    { k: 'voley', ic: '🏐', n: 'Voleybol Takımı', room: 'Soyunma odası', hint: 'Antrenman bitti, duşlardan buhar yükseliyor; dolaplar açık' }];

  // ✨ Impact: dilek (gacha), bölgeler, görevler, element uyumu
  const giStar = p => +sysHash(p.key) % 3 === 0 ? 5 : 4;
  const giRegion = g => (g[4] || '').split('·').pop().trim() || 'Teyvat';
  const giElem = g => (g[4] || '').split('·')[0].trim();
  const SP_GIW = ['🗡️ Soğuk Çelik', '🏹 Kara Yay', '📘 Sihirli Rehber', '🔱 Beyaz Mızrak', '⚔️ Eski Kılıç'];
  function giGems() { return spSet(s => { const g = s.gi = s.gi || { gems: 1600, pity: 0, col: {}, q: {} }; if (g.day !== spDay()) { if (g.day != null) g.gems += 160; g.day = spDay(); } }).gi; }

  // 🎰 Gasino: fiş, rulet, VIP, vardiya
  const SP_RED = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];
  const gaShift = () => { const h = new Date().getHours(); return h >= 18 ? ['🌆', 'Akşam vardiyası'] : h < 6 ? ['🌙', 'Gece vardiyası'] : ['☀️', 'Gündüz vardiyası']; };
  const gaChips = () => (spSt().ga || {}).chips || 0;

  // ⛪ Church: itiraf, ayin takvimi, tespih
  const SP_AYIN = [[7, '🌅', 'Sabah duası'], [12, '☀️', 'Öğle ayini'], [19, '🌇', 'Akşam ayini'], [23, '🌙', 'Gece nöbeti']];
  const kcAyin = () => { const n = new Date(), h = n.getHours(), m = h * 60 + n.getMinutes(), cur = SP_AYIN.find(a => h === a[0]);
    const nx = SP_AYIN.find(a => a[0] * 60 > m) || SP_AYIN[0], left = (nx[0] * 60 - m + 1440) % 1440; return { cur, nx, left }; };
  const SP_KCR = ['Günahını duydum evladım… ama bu kadar ayrıntıya gerek var mıydı? 😏', 'Tanrı affeder. Ben önce bir kefaret isterim 📿', 'Bu itiraf beni de günaha soktu… kapımı gece çal 🕯️', 'Diz çök ve tekrar anlat. Bu sefer yavaş 🙏', 'Böyle bir günahı tek başına taşıyamazsın; yükünü paylaşalım 😇'];

  // 🚜 Farm: harita, bakım, pazar
  const SP_FMZ = [{ k: 'ev', ic: '🏡', n: 'Çiftlik evi' }, { k: 'ahir', ic: '🛖', n: 'Ahır' }, { k: 'cayir', ic: '🌾', n: 'Çayır' }, { k: 'agil', ic: '🐑', n: 'Ağıl' }, { k: 'gol', ic: '🦆', n: 'Göl kenarı' }];
  const fmZone = c => SP_FMZ[Object.keys(FM_T).indexOf(fmType(c)) % SP_FMZ.length] || SP_FMZ[0];
  const fmCare = c => ((spSt().fm || {})[spRid(c)] || { n: 0 });

  // 💆 Massage: randevu, yağ, spa kartı, masöz seviyesi
  const SP_OIL = [['💜', 'Lavanta yağı', 0], ['🥥', 'Hindistan cevizi', 100], ['🪨', 'Sıcak taş', 250], ['🍯', 'Bal & badem', 150]];
  const SP_DUR = [[1, 'Standart'], [1.5, '+%50 uzun'], [2, 'Çift seans']];
  const mzLevel = c => { const n = spThr('CarmenMassage').filter(t => spRid(byId(t.charId)) === spRid(c)).length; return n >= 5 ? ['👑', 'Baş masöz'] : n >= 2 ? ['⭐', 'Usta'] : ['🌱', 'Çırak']; };
  const mzStamps = () => (spSt().mz || {}).st || 0;

  // 🐍 Secret: kod adı, şifreli kutu, şüphe, iz silme
  const SP_SEM = ['{k}, bu akşam 21:00. Arka kapı açık 🔑', '{k}… kocam şehir dışında. Yalnızım 🐍', 'Kimse sormasın diye telefonumu kapattım. Gel {k} 🤫', '{k}, kırmızı ruj sürdüm. Görmeden olmaz 💋', 'Otel 304. Anahtarı resepsiyona bıraktım, {k} adına 🏨', 'Bu mesaj silinecek {k}. Ama beni unutamayacaksın 😈'];
  function seSuspicion() {
    const wk = Date.now() - 7 * 864e5, s = spSt().se || {}, n = spThr('CarmenSecret').filter(t => t.created > wk).length;
    return Math.max(0, Math.min(100, n * 15 + ((s.read || {})[spDay()] || 0) * 4 - (s.clean || []).filter(x => x > wk).length * 35));
  }

  // 🩺 Klinik: muayene formu, bölümler, tahlil, kür
  const SP_KLC = [['🤒', 'Ateş ve halsizlik', 'Dahiliye'], ['💓', 'Çarpıntı ve nefes darlığı', 'Kardiyoloji'], ['🤰', 'Hamilelik kontrolü', 'Kadın Doğum'], ['🧪', 'Donörlük testi', 'Androloji'], ['🦴', 'Bel ve sırt ağrısı', 'Fizik Tedavi'], ['😴', 'Uykusuzluk ve stres', 'Psikiyatri']];
  const klDept = c => cmNum(c, 'kld', SP_KLC.length);

  /* 🌱 Meisove Bahçesi & Bar (CarmenStation oyunu, #/station/bahce/oyna): idle tycoon.
   * Meyve kız dik → olgunlaşır → sık (öz) → 🛢️ mahzende fıçıla (içki kızlar açılır) → 🍸 barda kokteyl karıştır → bar zamanla satar.
   * Durum amor-stories:mvgarden; bkz. ProjectMemory/proposals/meisove-bahce.md */
  const GDN_KEY = 'amor-stories:mvgarden', GDN_FRUIT = ['limon', 'cilek', 'portakal', 'bal', 'sut'], GDN_DRINK = ['sarap', 'vodka', 'tekila', 'sampanya'];
  const GDN_REC = [
    { id: 'limonata', ic: '🍋', n: 'Limonata', need: { limon: 3 }, p: 12 },
    { id: 'cilekkrem', ic: '🍓', n: 'Çilek Kreması', need: { cilek: 3 }, p: 14 },
    { id: 'portakal', ic: '🍊', n: 'Taze Portakal', need: { portakal: 3 }, p: 12 },
    { id: 'balserbet', ic: '🍯', n: 'Bal Şerbeti', need: { bal: 3 }, p: 15 },
    { id: 'sutbardak', ic: '🥛', n: 'Sıcak Süt', need: { sut: 3 }, p: 13 },
    { id: 'tropik', ic: '🍹', n: 'Tropik Kokteyl', need: { limon: 2, portakal: 2 }, p: 26 },
    { id: 'milkshake', ic: '🥤', n: 'Çilekli Milkshake', need: { cilek: 2, sut: 2 }, p: 28 },
    { id: 'ballilimon', ic: '🫖', n: 'Ballı Limon', need: { limon: 2, bal: 2 }, p: 27 },
    { id: 'gunbatimi', ic: '🌅', n: 'Gün Batımı', need: { portakal: 2, cilek: 2 }, p: 27 },
    { id: 'balsut', ic: '🍮', n: 'Ballı Süt', need: { bal: 2, sut: 2 }, p: 29 },
    { id: 'margarita', ic: '🧂', n: 'Margarita', need: { limon: 2, tekila: 2 }, p: 48 },
    { id: 'screwdriver', ic: '🪛', n: 'Screwdriver', need: { portakal: 2, vodka: 2 }, p: 46 },
    { id: 'beyazrus', ic: '🤍', n: 'Beyaz Rus', need: { sut: 2, vodka: 2 }, p: 46 },
    { id: 'sicaksarap', ic: '♨️', n: 'Ballı Şarap', need: { sarap: 2, bal: 2 }, p: 44 },
    { id: 'cileksampanya', ic: '🥂', n: 'Çilekli Şampanya', need: { cilek: 2, sampanya: 2 }, p: 60 },
    { id: 'sangria', ic: '🍷', n: 'Sangria', need: { sarap: 2, portakal: 1, limon: 1 }, p: 58 },
    { id: 'pembepanter', ic: '🩷', n: 'Pembe Panter', need: { cilek: 2, vodka: 2 }, p: 55, hid: 1 },
    { id: 'altinbal', ic: '✨', n: 'Altın Bal', need: { bal: 2, sampanya: 2 }, p: 70, hid: 1 },
    { id: 'beyazkaktus', ic: '❄️', n: 'Beyaz Kaktüs', need: { sut: 2, tekila: 2 }, p: 52, hid: 1 }];
  // 🛢️ fıçılar: özler yıllanır → içki özü; ilk kez açılan fıçı o içki kızını mahzene getirir
  const GDN_CASK = {
    sarap: { ic: '🍷', n: 'Meyve Şarabı', need: { cilek: 4, bal: 2 }, h: 3, out: 5 },
    vodka: { ic: '🍸', n: 'Narenciye Votkası', need: { limon: 4, portakal: 2 }, h: 3, out: 5 },
    tekila: { ic: '🌵', n: 'Agave Tekilası', need: { bal: 3, limon: 3 }, h: 4, out: 5 },
    sampanya: { ic: '🍾', n: 'Şampanya', need: { sarap: 3, bal: 2 }, h: 6, out: 4, req: 'sarap' } };
  const GDN_UP = {
    sera: { ic: '🏡', n: 'Sera', max: 5, c: 40, d: 'Olgunlaşma her seviyede %15 hızlanır' },
    saksi: { ic: '🪴', n: 'Saksı', max: 4, c: 60, d: 'Bir saksı daha: bir kız daha dikebilirsin' },
    pres: { ic: '🗜️', n: 'Pres', max: 3, c: 80, d: 'Öz verimi her seviyede +%50', lv: ['El presi', 'Mengene', 'Altın pres', 'Kristal pres'] },
    bar: { ic: '🍸', n: 'Bar', max: 5, c: 70, d: 'Bar her seviyede daha hızlı ve daha pahalı satar' },
    fici: { ic: '🛢️', n: 'Fıçı', max: 2, c: 150, d: 'Mahzende bir fıçı daha' },
    mese: { ic: '🪵', n: 'Meşe', max: 4, c: 120, d: 'Fıçılar ve loca her seviyede %15 hızlanır' },
    loca: { ic: '🛋️', n: 'Loca', max: 3, c: 200, d: 'Mahzende bir içki kızı daha' } };
  // 🎨 dekor / tema süitleri: o türlerin özü +%25, seans o mekanda açılır
  const GDN_DECO = [
    { id: 'tezgah', ic: '🍋', n: 'Limon Tezgâhı', ty: ['limon'], c: 150 },
    { id: 'yatak', ic: '🍓', n: 'Pembe Yatak Odası', ty: ['cilek'], c: 150 },
    { id: 'bahce', ic: '🍊', n: 'Portakal Bahçesi', ty: ['portakal'], c: 150 },
    { id: 'kovan', ic: '🍯', n: 'Bal Kovanı Süiti', ty: ['bal'], c: 150 },
    { id: 'ciftlik', ic: '🥛', n: 'Çiftlik Evi', ty: ['sut'], c: 150 },
    { id: 'mahzen', ic: '🍷', n: 'Şarap Mahzeni Süiti', ty: GDN_DRINK, c: 300 }];
  // 🌞 mevsim: bu ayın türleri +%50 öz
  const GDN_SEASON = [['❄️ Kış', ['sut', 'sarap']], ['🌸 İlkbahar', ['cilek', 'bal']], ['☀️ Yaz', ['limon', 'portakal', 'tekila']], ['🍂 Sonbahar', ['sarap', 'portakal', 'bal']]];
  const gdnSeason = () => GDN_SEASON[Math.floor(((new Date().getMonth() + 1) % 12) / 3)];
  // 🎲 rastgele olaylar: o türden bir kız bahçede / mahzende olmalı; kabul edersen öz + onun sohbeti
  const GDN_EV = [
    { id: 'ari', ic: '🐝', n: 'Arı istilası', ty: 'bal', d: 'Arılar Bal Kız\'ın etrafında vızıldıyor; yatıştır, kovanın balı senin.', say: ['Arılar her yerimde 🐝 Gel, bal yapışan yerlerimi sen temizle… 🍯', 'Vızz vızz… kurtar beni, karşılığında ballı bir öpücük 🍯😘'] },
    { id: 'mantar', ic: '🍾', n: 'Mantar patladı', ty: 'sampanya', d: 'Şampanya Kız\'ın mantarı patladı, köpük her yerde.', say: ['Pat! 🍾 Köpük göğüslerimden süzülüyor… yalamaya gel 💦', 'Mantar uçtu, ben de sırılsıklamım 🥂 kurulamak sende'] },
    { id: 'tuz', ic: '🧂', n: 'Tuz yağmuru', ty: 'limon', d: 'Limon Kız tuzluğu devirdi; tuz boynunda, göğsünde.', say: ['Tuz döküldü her yerime 🧂 yalaman şart, kuralım bu 🍋', 'Boynum tuzlu, dudaklarım ekşi… sırayla mı alırsın? 😏'] },
    { id: 'sut', ic: '🥛', n: 'Süt taştı', ty: 'sut', d: 'Süt Kız\'ın göğüsleri taştı; sağmak gerek.', say: ['Göğüslerim taştı 🥛 sağmaya gelir misin? Acele et 💦', 'Bluzum sırılsıklam oldu 🥛 bu sefer sen sağ…'] },
    { id: 'krema', ic: '🍓', n: 'Çilek festivali', ty: 'cilek', d: 'Çilek Kız festival için kremaya bulandı.', say: ['Festival için kremaya bulandım 🍓🍦 temizle beni', 'Yanaklarım kıpkırmızı, üstüm krema… nereden başlarsın? 🍓'] },
    { id: 'tekila', ic: '🌵', n: 'Shot düellosu', ty: 'tekila', d: 'Tekila Kız barda shot düellosu istiyor.', say: ['Shot düellosu 🌵 kaybeden giysisini çıkarır 😈', 'Tuz, limon, ben… sıra sende 🥃'] }];
  const GDN_ACH = [
    ['ilk', '🧃', 'İlk damla', 'İlk kez bir kızı sık', s => s.sq >= 1],
    ['kokteyl', '🍸', 'Açılış gecesi', 'Barda ilk kokteyl satılsın', s => s.sold >= 1],
    ['barmen', '💯', 'Barmen', '100 kokteyl sat', s => s.sold >= 100],
    ['altin', '🌟', 'Altın kız', 'Bir kızı 10. seviyeye çıkar', s => s.gold >= 1],
    ['fici', '🛢️', 'İlk fıçı', 'Mahzende bir fıçı aç', s => s.open.length >= 1],
    ['tambar', '🍾', 'Tam bar', 'Dört içki kızını da aç', s => GDN_DRINK.every(t => s.open.includes(t))],
    ['ikili', '👭', 'İkili tarif', 'İki meyveli bir tarifi karıştır', s => s.rec.length >= 1],
    ['gizli', '❓', 'Gizli şef', 'Üç gizli tarifi de bul', s => GDN_REC.filter(r => r.hid).every(r => s.found.includes(r.id))],
    ['dekor', '🎨', 'Dekoratör', 'Bütün dekorları al', s => GDN_DECO.every(d => s.deco.includes(d.id))],
    ['yaris', '👑', 'Tadım şampiyonu', 'Haftalık tadım yarışmasını kazan', s => s.wins >= 1],
    ['zengin', '💰', 'Meyve baronu', 'Toplam 5000 💰 kazan', s => s.earned >= 5000],
    ['hasat', '🏆', 'Hasat', 'İlk Hasat\'ı yap', s => s.star >= 1]];
  const gdnNew = () => ({ coin: 0, rep: 0, at: Date.now(), plots: [], cel: [], casks: [], ess: {}, stock: {}, up: { sera: 0, saksi: 0, pres: 0, bar: 0, fici: 0, mese: 0, loca: 0 },
    rec: [], found: [], open: [], deco: [], sold: 0, sq: 0, gold: 0, earned: 0, wins: 0, star: 0, ev: null, evNext: 0, wk: -1, play: 0 });
  const gdnSt = v => { try { if (v) localStorage.setItem(GDN_KEY, JSON.stringify(v)); if (v) return v; const s = Object.assign(gdnNew(), JSON.parse(localStorage.getItem(GDN_KEY) || 'null') || {}); s.up = Object.assign(gdnNew().up, s.up); return s; } catch (e) { return v || gdnNew(); } };
  const gdnChar = id => msFind(id) || chars().find(c => c.cmRid === id);
  const gdnIc = t => (MS_TYPES.find(x => x.id === t) || {}).ic || '🍹';
  const gdnTn = t => (MS_TYPES.find(x => x.id === t) || {}).name || t;
  const gdnCost = (k, lv) => Math.round(GDN_UP[k].c * Math.pow(2.2, lv));
  const gdnRipeMs = (s, cel) => (cel ? 72e5 * Math.pow(0.85, s.up.mese) : 36e5 * Math.pow(0.85, s.up.sera));
  const gdnCaskMs = (s, k) => GDN_CASK[k].h * 36e5 * Math.pow(0.85, s.up.mese);
  const gdnSellMs = s => 6e5 * Math.pow(0.8, s.up.bar);
  const gdnFri = () => new Date().getDay() === 5;
  const gdnHasDrink = r => Object.keys(r.need).some(t => GDN_DRINK.includes(t));
  const gdnPrice = (s, r) => Math.round(r.p * (1 + s.up.bar * 0.25) * (1 + s.star * 0.5) * (gdnFri() && gdnHasDrink(r) ? 2 : 1));
  const gdnLv = p => Math.min(10, 1 + Math.floor((p.xp || 0) / 3));
  const gdnFresh = p => Math.min(100, (p.fr == null ? 100 : p.fr) + (Date.now() - (p.ft || 0)) / 36e5 * 10);
  const gdnRipe = (s, p, cel) => Math.min(1, (Date.now() - p.t) / gdnRipeMs(s, cel));
  const gdnDeco = (s, t) => GDN_DECO.find(d => s.deco.includes(d.id) && d.ty.includes(t));
  const gdnYield = (s, p, t) => Math.max(1, Math.round(3 * (1 + s.up.pres * 0.5) * (1 + (gdnLv(p) - 1) * 0.1) * (gdnLv(p) >= 10 ? 2 : 1) * Math.max(0.3, gdnFresh(p) / 100)
    * (gdnDeco(s, t) ? 1.25 : 1) * (gdnSeason()[1].includes(t) ? 1.5 : 1) * (1 + s.star * 0.5)));
  const gdnOpenT = (s, t) => GDN_FRUIT.includes(t) || s.open.includes(t);
  const gdnRecOk = (s, r) => Object.keys(r.need).every(t => gdnOpenT(s, t)) && (!r.hid || s.found.includes(r.id));
  const gdnCan = (s, need) => Object.keys(need).every(t => (s.ess[t] || 0) >= need[t]);
  const gdnGirls = s => [...s.plots, ...s.cel].map(p => gdnChar(p.c)).filter(Boolean);
  const gdnAch = s => GDN_ACH.filter(a => a[4](s));
  function gdnTick(s) {
    const now = Date.now(), step = gdnSellMs(s), left = () => GDN_REC.filter(r => (s.stock[r.id] || 0) > 0);
    let n = Math.floor((now - (s.at || now)) / step), coin = 0, sold = 0;
    while (n > 0) { const r = left()[0]; if (!r) break; s.stock[r.id]--; coin += gdnPrice(s, r); sold++; n--; }
    s.at = left().length ? (s.at || now) + sold * step : now;
    s.coin += coin; s.earned += coin; s.rep += sold; s.sold += sold;
    // 🎲 olay: süresi dolanı kaldır, zamanı gelince uygun bir olay seç
    if (s.ev && now > s.ev.until) s.ev = null;
    if (!s.ev && now > (s.evNext || 0)) {
      const gs = gdnGirls(s), ok = GDN_EV.map(e => [e, gs.find(c => msType(c).id === e.ty)]).filter(x => x[1]);
      if (ok.length) { const [e, c] = ok[Math.floor(Math.random() * ok.length)]; s.ev = { id: e.id, c: c.id, until: now + 27e5 }; }
      s.evNext = now + (ok.length ? 36e5 + Math.random() * 36e5 : 18e5);
    }
    return { sold, coin };
  }
  // oyun ekranını yerinde yeniden çiz (render() sayfayı başa kaydırır ve açık pencereleri kapatır)
  const gdnRedo = () => { const r = ui.route; if (r && r.name === 'station' && r.extra === 'oyna') renderStation(r.id, r.extra); };
  function gdnSqueeze(cel, i, chat) {
    const s = gdnSt(), L = cel ? s.cel : s.plots, p = L[i]; if (!p || gdnRipe(s, p, cel) < 1) return;
    const c = gdnChar(p.c); if (!c) return;
    const ty = msType(c), lv0 = gdnLv(p), n = gdnYield(s, p, ty.id) * (chat ? (lv0 >= 5 ? 3 : 2) : 1);
    s.ess[ty.id] = (s.ess[ty.id] || 0) + n; s.sq++; p.xp = (p.xp || 0) + 1; p.fr = Math.max(0, gdnFresh(p) - 25); p.ft = p.t = Date.now();
    const lv = gdnLv(p); if (lv >= 10 && lv0 < 10) s.gold++;
    gdnSt(s); notify(`+${n} ${ty.name} özü`, ty.ic);
    if (lv > lv0) notify(lv >= 10 ? `${msFirst(c)} Altın oldu: öz ×2` : lv === 5 ? `${msFirst(c)} seviye 5: özel seans açıldı` : `${msFirst(c)} seviye ${lv} oldu`, lv >= 10 ? '🌟' : '⭐');
    if (!chat) return gdnRedo();
    const d = gdnDeco(s, ty.id), g = ty.greet[Math.floor(Math.random() * ty.greet.length)];
    sfx('match'); cmChat(c, 'Meisove', d ? `📍 ${d.n}: ${g}` : g, false);
  }
  function gdnGroup(r) {
    const s = gdnSt(), gs = gdnGirls(s), cs = Object.keys(r.need).map(t => gs.find(c => msType(c).id === t));
    if (cs.some(c => !c)) return notify('Bu tarifin bütün kızları bahçende ya da mahzeninde olmalı', '🌱');
    const ms = cs.map(c => cmAdopt(c)), now = Date.now(), t = { id: Store.uid(), group: true, members: ms.map(m => m.id), title: `${r.ic} ${r.n}`, created: now, opened: 0 };
    threads().push(t);
    const rest = ms.slice(1).map(m => m.name.split(' ')[0]).join(' ve ');
    msgsOf(t).push({ id: Store.uid(), from: 'her', who: ms[0].id, ts: now, text: ms.length > 2 ? `${r.n} hazır ${r.ic} ${rest} da burada… üçümüzün özü aynı sürahide, hangimizden başlayacaksın? 😈` : `${r.n} hazır ${r.ic} ${rest} ile ikimizin özü aynı bardakta… şimdi ikimizi birden tatmaya ne dersin? 😏` });
    save(); sfx('match'); location.hash = '#/chat/' + t.id;
  }
  // ❔ oyun rehberi: Oyun Kitabı bölümü ve oyundaki ? penceresi aynı metni kullanır
  function gdnGuide() {
    const up = Object.values(GDN_UP).map(u => `<tr><td>${u.ic} ${esc(u.n)}</td><td>${esc(u.d)} (en çok ${u.max})</td></tr>`).join('');
    return `<p><a href="#/station/bahce">🌱 Meisove Bahçesi & Bar</a>, <a href="#/station">🎮 CarmenStation</a>'ın ilk oyunu: zamanla büyüyen bir meyve bahçesi, mahzen ve bar. Zincir: <b>🌱 Bahçe → 🧃 Sıkma → 🛢️ Mahzen → 🍸 Bar</b>. Oyun kapalıyken de zaman akar; bar sen yokken satar, döndüğünde "kokteyl satıldı" bildirimi gelir.</p>
      <ul><li><b>🌱 Bahçe</b>: saksıya Meisove'den bir meyve kızı dik (🍋 Limon, 🍓 Çilek, 🍊 Portakal, 🍯 Bal, 🥛 Süt). 🟢 ham → 🟡 tatlı → 🔴 olgun; ilk saksılarda 1 saat.</li>
        <li><b>🧃 Sık</b>: olgun kızdan öz alırsın. <b>💦 Seansla</b> iki kat öz verir ve onunla sohbeti açar; 5. seviyeden sonra <b>💋 Özel seans</b> üç kat verir. Dekoru alınmış türlerde seans o mekanda açılır.</li>
        <li><b>😊 Tazelik</b>: her sıkma −25, saatte +10 geri gelir; yorgun kız daha az öz verir.</li>
        <li><b>⭐ Seviye</b>: her 3 sıkmada bir; 5'te ✨, 10'da 🌟 <b>Altın</b> (öz ×2).</li>
        <li><b>🛢️ Mahzen</b>: özleri fıçıla; süre dolunca 🍾 Aç. İlk açılan fıçı o içkinin kızını mahzene getirir: ${Object.keys(GDN_CASK).map(k => `${GDN_CASK[k].ic} ${esc(GDN_CASK[k].n)}`).join(', ')}. İçki kızları 🛋️ locada dinlenir, kıvamına gelince 🥃 Dök.</li>
        <li><b>🍸 Bar</b>: ${GDN_REC.filter(r => !r.hid).length} tarif + ${GDN_REC.filter(r => r.hid).length} gizli. Karıştırdığın kokteyl stoğa girer, bar her 10 dakikada (Bar seviyesiyle daha sık) birini satar: 💰 ve 👑 itibar.</li>
        <li><b>👭👯 Grup sahnesi</b>: iki ya da üç meyveli bir tarifi ilk kez karıştırınca o kızlarla grup sohbeti açılır (ör. 🧂 Margarita: Limon + Tekila, 🍷 Sangria: Şarap + Portakal + Limon).</li>
        <li><b>🧪 Deneme</b>: iki farklı özden 2'şer koy; gizli tarifse 📖 Tarif Defteri'ne yazılır.</li></ul>
      <table class="bk-t"><tr><th>Olay</th><th>Ne olur</th></tr>
        ${GDN_EV.map(e => `<tr><td>${e.ic} ${esc(e.n)}</td><td>${esc(e.d)} Koşarsan +4 öz ve onunla sohbet.</td></tr>`).join('')}
        <tr><td>🌵 Tekila Gecesi</td><td>Cuma günleri içkili kokteyller ×2 fiyatına satılır.</td></tr>
        <tr><td>🌞 Mevsim</td><td>${GDN_SEASON.map(x => `${x[0]}: ${x[1].map(gdnIc).join('')}`).join(' · ')}; bu türlerin özü +%50.</td></tr>
        <tr><td>👑 Tadım yarışması</td><td>Haftada bir, stoktan bir kokteyl gönder; pahalı tarif ve itibar şansı artırır.</td></tr></table>
      <table class="bk-t"><tr><th>Yükseltme</th><th>Etkisi</th></tr>${up}
        ${GDN_DECO.map(d => `<tr><td>${d.ic} ${esc(d.n)}</td><td>${d.ty.map(gdnIc).join('')} özü +%25 (💰 ${d.c})</td></tr>`).join('')}</table>
      <p><b>🏆 Hasat</b>: dört kız 🌟 Altın olunca her şey sıfırlanır, kalıcı 🌟 Meisove Yıldızı kazanırsın (her yıldız öz ve fiyat +%50). Bulduğun tarifler ve başarımlar kalır. ${GDN_ACH.length} başarım CarmenStation'daki oyun sayfasında.</p>`;
  }
  function gdnView() {
    const s = gdnSt(), out = gdnTick(s); gdnSt(s);
    if (out.sold) notify(`${out.sold} kokteyl satıldı, +${out.coin} 💰`, '🍸');
    const min = m => spMin(Math.max(1, Math.ceil(m / 6e4))), used = new Set([...s.plots, ...s.cel].map(p => p.c));
    const free = c => !used.has(c.id) && !used.has(c.cmRid), all = msAll();
    const pool = all.filter(c => GDN_FRUIT.includes(msType(c).id) && free(c)), dpool = all.filter(c => s.open.includes(msType(c).id) && free(c));
    const slots = 2 + s.up.saksi, cslots = s.open.length ? 1 + s.up.loca : 0, kslots = 1 + s.up.fici, sea = gdnSeason();
    const card = (p, i, cel) => {
      const c = gdnChar(p.c); if (!c) return '';
      const ty = msType(c), rp = gdnRipe(s, p, cel), lv = gdnLv(p), fr = Math.round(gdnFresh(p)), k = cel ? 'c' : 'g';
      const st = rp >= 1 ? (cel ? '🔴 Kıvamında' : '🔴 Olgun') : rp >= 0.33 ? (cel ? '🟡 Dinleniyor' : '🟡 Tatlı') : (cel ? '🟢 Taze dolum' : '🟢 Ham');
      return `<div class="gdn-plot${lv >= 10 ? ' gold' : ''}">${avatar(c, 56)}<b>${spFirst(c)}${lv >= 10 ? ' 🌟' : lv >= 5 ? ' ✨' : ''}</b><small>${esc(ty.ic)} ${esc(ty.name)} · ⭐ Sv ${lv}${sea[1].includes(ty.id) ? ' · 🌞' : ''}</small>
        <div class="gdn-bar"><i style="width:${Math.round(rp * 100)}%"></i></div><small>${st}${rp < 1 ? ` · ${min((1 - rp) * gdnRipeMs(s, cel))}` : ''} · 😊 %${fr}</small>
        ${rp >= 1 ? `<div class="gdn-btns"><button type="button" class="btn primary sm" data-gsq="${k}${i}">${cel ? '🥃 Dök' : '🧃 Sık'}</button><button type="button" class="btn ghost sm" data-gch="${k}${i}">${lv >= 5 ? '💋 Özel seans' : '💦 Seansla'}</button></div>` : ''}
        <button type="button" class="gdn-x" data-gdel="${k}${i}" title="Çıkar">✕</button></div>`;
    };
    const empty = (n, list, k) => Array.from({ length: Math.max(0, n) }, () => `<div class="gdn-plot empty"><span class="gdn-pot">${k === 'c' ? '🛋️' : '🪴'}</span>${list.length ? `<select class="sp-sel" data-gsel>${spOpts(list, list[0].id)}</select><button type="button" class="btn primary sm" data-gdik="${k}">${k === 'c' ? '🛋️ Locaya al' : '🌱 Dik'}</button>` : `<small>${k === 'c' ? 'Locaya alınacak içki kızı yok' : 'Dikilecek meyve kızı kalmadı'}</small>`}</div>`).join('');
    const need = nd => Object.keys(nd).map(t => `${gdnIc(t)}×${nd[t]}`).join(' ');
    const ev = s.ev && GDN_EV.find(e => e.id === s.ev.id), evc = ev && gdnChar(s.ev.c);
    const cask = (x, i) => { const K = GDN_CASK[x.k], rp = Math.min(1, (Date.now() - x.t) / gdnCaskMs(s, x.k));
      return `<div class="gdn-plot"><span class="gdn-pot">${K.ic}</span><b>${esc(K.n)}</b><div class="gdn-bar"><i style="width:${Math.round(rp * 100)}%"></i></div>
        <small>${rp >= 1 ? '🔴 Yıllandı' : `⏳ ${min((1 - rp) * gdnCaskMs(s, x.k))}`}</small>${rp >= 1 ? `<button type="button" class="btn primary sm" data-gcopen="${i}">🍾 Aç</button>` : ''}</div>`; };
    const caskPick = Object.keys(GDN_CASK).map(k => { const K = GDN_CASK[k], lock = K.req && !s.open.includes(K.req), ok = !lock && gdnCan(s, K.need) && s.casks.length < kslots;
      return `<div class="ws-row"><span class="gdn-ric">${K.ic}</span><span class="ws-rin"><b>${esc(K.n)}${s.open.includes(k) ? '' : ` · 🔓 ${esc(gdnTn(k))}`}</b><small>${lock ? `🔒 Önce ${esc(GDN_CASK[K.req].n)}` : `${need(K.need)} · ⏳ ${min(gdnCaskMs(s, k))} · ×${K.out}`}</small></span>
        <button type="button" class="btn ${ok ? 'primary' : 'ghost'} sm" data-gcask="${k}"${ok ? '' : ' disabled'}>🛢️ Fıçıla</button></div>`; }).join('');
    const rec = r => { const n = Object.keys(r.need).length, ok = gdnRecOk(s, r), can = ok && gdnCan(s, r.need), open = s.rec.includes(r.id);
      return `<div class="ws-row gdn-rec${ok ? '' : ' off'}"><span class="gdn-ric">${r.ic}</span><span class="ws-rin"><b>${esc(r.n)}${r.hid ? ' ❓' : ''}${gdnFri() && gdnHasDrink(r) ? ' 🌵×2' : ''}</b><small>${need(r.need)} · 💰 ${gdnPrice(s, r)} · stok ${s.stock[r.id] || 0}${ok ? '' : ' · 🔒 mahzende aç'}</small></span>
        <button type="button" class="btn ${can ? 'primary' : 'ghost'} sm" data-gmix="${r.id}"${can ? '' : ' disabled'}>🍸 Karıştır</button>${n > 1 ? `<button type="button" class="btn ghost sm" data-ggrp="${r.id}"${open ? '' : ' disabled title="Önce bir kez karıştır"'}>${open ? (n > 2 ? '👯' : '👭') : '🔒'}</button>` : ''}</div>`; };
    const hidN = GDN_REC.filter(r => r.hid).length, have = [...GDN_FRUIT, ...GDN_DRINK].filter(t => (s.ess[t] || 0) >= 2);
    const up = k => { const u = GDN_UP[k], lv = s.up[k], max = lv >= u.max, cost = gdnCost(k, lv);
      return `<div class="ws-row"><span class="gdn-ric">${u.ic}</span><span class="ws-rin"><b>${esc(u.n)} · Sv ${lv}${u.lv ? ` · ${esc(u.lv[lv])}` : ''}</b><small>${esc(u.d)}</small></span>
        <button type="button" class="btn ${!max && s.coin >= cost ? 'primary' : 'ghost'} sm" data-gup="${k}"${max || s.coin < cost ? ' disabled' : ''}>${max ? 'En üst' : `💰 ${cost}`}</button></div>`; };
    const deco = d => { const own = s.deco.includes(d.id);
      return `<div class="ws-row"><span class="gdn-ric">${d.ic}</span><span class="ws-rin"><b>${esc(d.n)}</b><small>${d.ty.map(gdnIc).join('')} özü +%25 · seans bu mekanda</small></span>
        <button type="button" class="btn ${own ? 'ghost' : s.coin >= d.c ? 'primary' : 'ghost'} sm" data-gdeco="${d.id}"${own || s.coin < d.c ? ' disabled' : ''}>${own ? '✓ Senin' : `💰 ${d.c}`}</button></div>`; };
    const wk = Math.floor(spDay() / 7), inStock = GDN_REC.filter(r => (s.stock[r.id] || 0) > 0);
    const gold = [...s.plots, ...s.cel].filter(p => gdnLv(p) >= 10).length;
    const stock = GDN_REC.reduce((a, r) => a + (s.stock[r.id] || 0), 0);
    const tab = ['', 'mahzen', 'bar', 'gelisim'].includes(ui.gdnTab || '') ? ui.gdnTab || 'bahce' : 'bahce';
    return { h: `<div class="gdn-root gdn-t-${tab}">
      <div class="gdn-stats"><button type="button" class="gdn-help" id="gHelp" title="Nasıl oynanır?" aria-label="Nasıl oynanır?">?</button><span>💰 <b>${s.coin}</b></span><span>👑 <b>${s.rep}</b> itibar</span><span>🍸 <b>${s.sold}</b> satış</span>${s.star ? `<span>🌟 <b>${s.star}</b> yıldız</span>` : ''}<span>${sea[0]}: ${sea[1].map(gdnIc).join('')} +%50</span></div>
      ${gdnFri() ? '<div class="gdn-ban">🌵 <b>Tekila Gecesi</b>: bugün cuma, içkili kokteyller ×2 fiyatına satılıyor</div>' : ''}
      ${ev && evc ? `<div class="gdn-ban ev">${ev.ic} <b>${esc(ev.n)}</b>: ${esc(ev.d)} <small>⏳ ${min(s.ev.until - Date.now())}</small><button type="button" class="btn primary sm" id="gEvGo">${ev.ic} ${spFirst(evc)}: yanına koş · +4 ${gdnIc(ev.ty)}</button></div>` : ''}
      <section class="ws-sec" data-gt="bahce"><h3>🌱 Bahçe <small>· ${s.plots.length}/${slots} saksı</small></h3><div class="gdn-grid">${s.plots.map((p, i) => card(p, i, false)).join('')}${empty(slots - s.plots.length, pool, 'g')}</div></section>
      <section class="ws-sec" data-gt="bahce mahzen bar"><h3>🧃 Özler</h3><div class="gdn-ess">${[...GDN_FRUIT, ...GDN_DRINK].filter(t => GDN_FRUIT.includes(t) || s.open.includes(t)).map(t => `<span>${gdnIc(t)} <b>${s.ess[t] || 0}</b></span>`).join('')}</div></section>
      <section class="ws-sec" data-gt="mahzen"><h3>🛢️ Mahzen <small>· ${s.casks.length}/${kslots} fıçı${cslots ? ` · ${s.cel.length}/${cslots} loca` : ''}</small></h3>
        ${s.casks.length ? `<div class="gdn-grid">${s.casks.map(cask).join('')}</div>` : ''}<div class="ws-list">${caskPick}</div>
        ${cslots ? `<h3>🛋️ Loca · içki kızları</h3><div class="gdn-grid">${s.cel.map((p, i) => card(p, i, true)).join('')}${empty(cslots - s.cel.length, dpool, 'c')}</div>` : '<p class="cm-mute">İlk fıçıyı açınca o içkinin kızı mahzene gelir; locada dinlenir, kıvamına gelince dökülür.</p>'}</section>
      <section class="ws-sec" data-gt="bar"><h3>🍸 Bar <small>· stok ${stock} · ${stock ? `her ${min(gdnSellMs(s))} bir satış` : 'stok boş, kokteyl karıştır'}</small></h3><div class="ws-list">${GDN_REC.filter(r => !r.hid || s.found.includes(r.id)).map(rec).join('')}</div>
        <p class="cm-mute">👭 İki, 👯 üç meyveli bir tarifi ilk kez karıştırınca o kızlarla grup sahnesi açılır.</p></section>
      <section class="ws-sec" data-gt="bar"><h3>🧪 Deneme · Tarif Defteri <small>· ❓ ${s.found.length}/${hidN} gizli tarif</small></h3>
        ${have.length >= 2 ? `<div class="gdn-mix"><select class="sp-sel" id="gT1">${have.map(t => `<option value="${t}">${gdnIc(t)} ${esc(gdnTn(t))}</option>`).join('')}</select> + <select class="sp-sel" id="gT2">${have.map((t, i) => `<option value="${t}"${i === 1 ? ' selected' : ''}>${gdnIc(t)} ${esc(gdnTn(t))}</option>`).join('')}</select>
          <button type="button" class="btn primary sm" id="gTry">🧪 Dene (2 + 2 öz)</button></div>` : '<p class="cm-mute">Denemek için en az iki türden 2\'şer öz gerekir.</p>'}</section>
      <section class="ws-sec" data-gt="bar"><h3>👑 Haftalık tadım yarışması</h3>${s.wk === wk ? `<p>Bu haftanın yarışmasına katıldın${s.lastWin ? ' ve 🏆 kazandın' : ''}. Gelecek hafta yeniden.</p>` : inStock.length ? `<div class="gdn-mix"><select class="sp-sel" id="gCup">${inStock.map(r => `<option value="${r.id}">${r.ic} ${esc(r.n)} · 💰 ${gdnPrice(s, r)}</option>`).join('')}</select><button type="button" class="btn primary sm" id="gCupGo">👑 Yarışmaya gönder</button></div><p class="cm-mute">Pahalı tarif ve yüksek itibar şansı artırır. Ödül: 💰 ${150 * (1 + s.star)}.</p>` : '<p class="cm-mute">Yarışmaya göndermek için stokta bir kokteyl olmalı.</p>'}</section>
      <section class="ws-sec" data-gt="gelisim"><h3>🔧 Yükseltmeler</h3><div class="ws-list">${Object.keys(GDN_UP).map(up).join('')}</div></section>
      <section class="ws-sec" data-gt="gelisim"><h3>🎨 Dekor · tema süitleri</h3><div class="ws-list">${GDN_DECO.map(deco).join('')}</div></section>
      <section class="ws-sec" data-gt="gelisim"><h3>🏆 Hasat <small>· 🌟 ${gold}/4 altın kız</small></h3><p>Dört kız 🌟 Altın olunca Hasat yapabilirsin: bahçe, mahzen, para, yükseltme ve dekor sıfırlanır; kalıcı 🌟 Meisove Yıldızı her yıldızda öz ve fiyatı +%50 artırır. Bulduğun tarifler kalır.</p>
        <button type="button" class="btn ${gold >= 4 ? 'primary' : 'ghost'}" id="gHarvest"${gold >= 4 ? '' : ' disabled'}>🏆 Hasat yap</button></section></div>`,
      on: () => {
        const act = f => { const s = gdnSt(); gdnTick(s); if (f(s) !== false) { gdnSt(s); gdnRedo(); } };
        const at = v => [v[0] === 'c', +v.slice(1)];
        view.querySelectorAll('[data-gdik]').forEach(b => b.onclick = () => act(s => { const id = b.parentNode.querySelector('[data-gsel]').value, cel = b.dataset.gdik === 'c'; if (!id) return false;
          (cel ? s.cel : s.plots).push({ c: id, t: Date.now(), xp: 0, fr: 100, ft: Date.now() }); }));
        view.querySelectorAll('[data-gdel]').forEach(b => b.onclick = () => { if (!confirm('Çıkarırsan bu kızın seviyesi sıfırlanır. Emin misin?')) return; const [cel, i] = at(b.dataset.gdel); act(s => { (cel ? s.cel : s.plots).splice(i, 1); }); });
        view.querySelectorAll('[data-gsq]').forEach(b => b.onclick = () => { const [cel, i] = at(b.dataset.gsq); gdnSqueeze(cel, i, false); });
        view.querySelectorAll('[data-gch]').forEach(b => b.onclick = () => { const [cel, i] = at(b.dataset.gch); gdnSqueeze(cel, i, true); });
        view.querySelectorAll('[data-gcask]').forEach(b => b.onclick = () => act(s => { const k = b.dataset.gcask, K = GDN_CASK[k];
          if ((K.req && !s.open.includes(K.req)) || !gdnCan(s, K.need) || s.casks.length >= 1 + s.up.fici) return false;
          Object.keys(K.need).forEach(t => { s.ess[t] -= K.need[t]; }); s.casks.push({ k, t: Date.now() }); }));
        view.querySelectorAll('[data-gcopen]').forEach(b => b.onclick = () => act(s => { const i = +b.dataset.gcopen, x = s.casks[i]; if (!x || Date.now() - x.t < gdnCaskMs(s, x.k)) return false;
          const K = GDN_CASK[x.k], n = Math.round(K.out * (1 + s.up.mese * 0.25) * (1 + s.star * 0.5)); s.casks.splice(i, 1); s.ess[x.k] = (s.ess[x.k] || 0) + n; notify(`+${n} ${K.n}`, K.ic);
          if (!s.open.includes(x.k)) { s.open.push(x.k); notify(`${gdnTn(x.k)} mahzene geldi: locaya al`, K.ic); } }));
        view.querySelectorAll('[data-gmix]').forEach(b => b.onclick = () => act(s => { const r = GDN_REC.find(x => x.id === b.dataset.gmix); if (!r || !gdnRecOk(s, r) || !gdnCan(s, r.need)) return false;
          Object.keys(r.need).forEach(t => { s.ess[t] -= r.need[t]; }); s.stock[r.id] = (s.stock[r.id] || 0) + 1;
          if (Object.keys(r.need).length > 1 && !s.rec.includes(r.id)) { s.rec.push(r.id); notify(`Yeni grup tarifi: ${r.n}`, Object.keys(r.need).length > 2 ? '👯' : '👭'); } }));
        view.querySelectorAll('[data-ggrp]').forEach(b => b.onclick = () => { const r = GDN_REC.find(x => x.id === b.dataset.ggrp); if (r) gdnGroup(r); });
        view.querySelectorAll('[data-gup]').forEach(b => b.onclick = () => act(s => { const k = b.dataset.gup, cost = gdnCost(k, s.up[k]); if (s.up[k] >= GDN_UP[k].max || s.coin < cost) return false;
          s.coin -= cost; s.up[k]++; notify(`${GDN_UP[k].n} seviye ${s.up[k]}`, GDN_UP[k].ic); }));
        view.querySelectorAll('[data-gdeco]').forEach(b => b.onclick = () => act(s => { const d = GDN_DECO.find(x => x.id === b.dataset.gdeco); if (!d || s.deco.includes(d.id) || s.coin < d.c) return false;
          s.coin -= d.c; s.deco.push(d.id); notify(d.n, d.ic); }));
        const tr = $('#gTry'); if (tr) tr.onclick = () => act(s => { const a = $('#gT1').value, b = $('#gT2').value; if (a === b) { notify('İki farklı öz seç', '🧪'); return false; }
          if ((s.ess[a] || 0) < 2 || (s.ess[b] || 0) < 2) return false; s.ess[a] -= 2; s.ess[b] -= 2;
          const r = GDN_REC.find(x => x.hid && Object.keys(x.need).length === 2 && x.need[a] && x.need[b]);
          if (r && !s.found.includes(r.id)) { s.found.push(r.id); s.stock[r.id] = (s.stock[r.id] || 0) + 1; notify(`Gizli tarif bulundu: ${r.n}`, r.ic); }
          else notify(r ? `${r.n} oldu, ama bu tarifi zaten biliyordun` : 'Tadı tuhaf oldu, tarif çıkmadı', '🧪'); });
        const cg = $('#gCupGo'); if (cg) cg.onclick = () => act(s => { const r = GDN_REC.find(x => x.id === $('#gCup').value); if (!r || !(s.stock[r.id] > 0)) return false;
          s.stock[r.id]--; s.wk = Math.floor(spDay() / 7); s.lastWin = Math.random() < Math.min(0.9, 0.25 + gdnPrice(s, r) / 150 + s.rep / 2000);
          if (s.lastWin) { const p = 150 * (1 + s.star); s.coin += p; s.earned += p; s.wins++; notify(`Tadım yarışmasını ${r.n} kazandı: +${p} 💰`, '👑'); } else notify(`${r.n} bu hafta kazanamadı`, '🥈'); });
        const eg = $('#gEvGo'); if (eg) eg.onclick = () => { const s = gdnSt(), e = s.ev && GDN_EV.find(x => x.id === s.ev.id), c = e && gdnChar(s.ev.c); if (!c) return;
          s.ess[e.ty] = (s.ess[e.ty] || 0) + 4; s.ev = null; gdnSt(s); sfx('match'); cmChat(c, 'Meisove', e.say[Math.floor(Math.random() * e.say.length)], false); };
        const help = () => { const sh = sheet(`<div class="gdn-guide"><h2>❔ Nasıl oynanır?</h2>${gdnGuide()}<p><button type="button" class="btn primary" data-gclose>Anladım, oynayalım 🌱</button></p></div>`, 'gdn-sheet');
          sh.el.querySelector('[data-gclose]').onclick = sh.close; };
        $('#gHelp').onclick = help;
        if (!s.help) { const s2 = gdnSt(); s2.help = 1; gdnSt(s2); help(); }
        const hv = $('#gHarvest'); if (hv) hv.onclick = () => { if (!confirm('Hasat: bahçe, mahzen, para, yükseltmeler ve dekor sıfırlanır; 🌟 Meisove Yıldızı kazanırsın. Emin misin?')) return;
          const o = gdnSt(), n = gdnNew(); ['rec', 'found', 'sold', 'sq', 'gold', 'earned', 'wins', 'play', 'wk', 'lastWin', 'help'].forEach(k => { n[k] = o[k]; }); n.star = o.star + 1; gdnSt(n); notify(`Hasat tamam: 🌟 ${n.star} yıldız`, '🏆'); gdnRedo(); };
        clearInterval(ui.gdnIv);
        ui.gdnIv = setInterval(() => { if (!document.querySelector('.gdn-root:not(.spa-root):not(.fnc-root)')) return clearInterval(ui.gdnIv);
          if (!document.hidden) { const s = gdnSt(); s.play = (s.play || 0) + 15e3; gdnSt(s); }
          const a = document.activeElement; if (a && a.tagName === 'SELECT') return; gdnRedo(); }, 15000);
      } };
  }

  /* 💆 Spa Tycoon (CarmenStation oyunu, #/station/spa/oyna): CarmenMassage masözlerini (cmAll) işe al, kabinlere (MZ_P paketleri) yerleştir;
   * kabinler kendi kendine seans yapar, doluluk ve puanla ₺ kazanılır (çevrimdışı en çok 8 saat). 💆 Seansı sen al → mzGo (masaj salonu sohbeti).
   * Durum amor-stories:spa; bkz. ProjectMemory/proposals/spa-tycoon.md */
  const SPA_KEY = 'amor-stories:spa', SPA_CAP = 8 * 36e5;
  const SPA_ROOM = { yagli: { min: 8, open: 0 }, nuru: { min: 12, open: 4000 }, masa: { min: 15, open: 12000 } };
  const SPA_UP = {
    yag: { ic: '🧴', n: 'Isıtılmış yağ', max: 5, c: 1500, d: 'Seans fiyatı her seviyede +%15' },
    amb: { ic: '🕯️', n: 'Ambiyans', max: 3, c: 2500, d: 'Seans başına puan +%50; müfettiş sorun çıkarmaz' },
    rek: { ic: '📣', n: 'Reklam', max: 5, c: 2000, d: 'Doluluk her seviyede +%5' },
    egt: { ic: '⏱️', n: 'Eğitim', max: 5, c: 3000, d: 'Seans süresi her seviyede %10 kısalır' },
    kab: { ic: '🚪', n: 'Kabin', max: 4, c: 5000, d: 'Bir kabin daha (en çok 6)' } };
  const SPA_EV = [
    { id: 'unlu', ic: '🌟', n: 'Ünlü müşteri', d: 'Ünlü bir müşteri gizlice VIP randevu istiyor; en iyi masözünü gönder.', need: 1, btn: 'En iyi masözü gönder' },
    { id: 'mufettis', ic: '🕵️', n: 'Müfettiş', d: 'Sağlık müfettişi kapıda. Ambiyans en az 1 ise her şey yolunda; değilse 1500 ₺ ceza.', need: 0, btn: 'Kapıyı aç' },
    { id: 'veda', ic: '💐', n: 'Bekarlığa veda', d: 'Bir gelin ve arkadaşları grup paketi istiyor: iki masözle grup seansı.', need: 2, btn: 'Grup seansını başlat' },
    { id: 'yorgun', ic: '😮‍💨', n: 'Yorgun iş adamı', d: 'Gece yarısı gelen bir iş adamı "ne olursa" diyor; bahşişi bol.', need: 1, btn: 'Bir masöz gönder' }];
  const SPA_ACH = [
    ['ilk', '💆', 'İlk müşteri', 'İlk seansı tamamla', s => s.ses >= 1],
    ['yuz', '💯', 'Dolu salon', '100 seans', s => s.ses >= 100],
    ['bin', '🏅', 'Efsane salon', '1000 seans', s => s.ses >= 1000],
    ['nuru', '🧴', 'Nuru odası', 'Nuru odasını aç', s => s.open.includes('nuru')],
    ['vip', '🛏️', 'VIP odası', 'VIP odasını aç', s => s.open.includes('masa')],
    ['ekip', '👩‍👩‍👧', 'Ekip', '5 masöz çalıştır', s => s.staff.length >= 5],
    ['usta', '🌟', 'Usta masöz', 'Bir masözü 10. seviyeye çıkar', s => s.gold >= 1],
    ['unlu', '📸', 'Gizli ünlü', 'Bir ünlü müşteriyi ağırla', s => s.celeb >= 1],
    ['patron', '🕴️', 'Patron denetimi', '10 kez seansı kendin al', s => s.me >= 10],
    ['servet', '💰', 'Spa baronu', 'Toplam 100.000 ₺ kazan', s => s.earned >= 1e5],
    ['zincir', '🏨', 'Zincir', 'İkinci şubeyi aç', s => s.star >= 1]];
  const spaNew = () => ({ coin: 3000, rep: 0, at: Date.now(), staff: [], rooms: [{ k: 'yagli', c: '', t: Date.now() }], open: ['yagli'], up: { yag: 0, amb: 0, rek: 0, egt: 0, kab: 0 },
    ses: 0, earned: 0, run: 0, gold: 0, celeb: 0, me: 0, star: 0, ev: null, evNext: 0, play: 0, day: -1, cand: [] });
  const spaSt = v => { try { if (v) { localStorage.setItem(SPA_KEY, JSON.stringify(v)); return v; } const s = Object.assign(spaNew(), JSON.parse(localStorage.getItem(SPA_KEY) || 'null') || {}); s.up = Object.assign(spaNew().up, s.up); return s; } catch (e) { return v || spaNew(); } };
  const spaChar = id => cmFind(id) || chars().find(c => c.cmRid === id);
  const spaLv = m => Math.min(10, 1 + Math.floor((m.xp || 0) / 5));
  const spaCost = (k, lv) => Math.round(SPA_UP[k].c * Math.pow(2.2, lv));
  const spaHire = s => s.staff.length ? 1000 * s.staff.length : 0;
  const spaDur = (s, k) => SPA_ROOM[k].min * 6e4 * Math.pow(0.9, s.up.egt);
  const spaOcc = s => Math.min(0.95, 0.35 + s.rep / 500 + s.up.rek * 0.05);
  const spaStaff = (s, id) => s.staff.find(m => m.c === id);
  const spaEarn = (s, k, m) => Math.round(MZ_P[k].price * spaOcc(s) * (1 + s.up.yag * 0.15) * (1 + (spaLv(m) - 1) * 0.08) * (1 + s.star * 0.5));
  const spaFits = (c, k) => { try { return mzKeys(c).includes(k); } catch (e) { return k === 'yagli'; } };
  function spaTick(s) {
    const now = Date.now(); let coin = 0, n = 0;
    s.rooms.forEach(r => {
      const m = r.c && spaStaff(s, r.c);
      if (!m) { r.t = now; return; }
      const D = spaDur(s, r.k), from = Math.max(r.t, now - SPA_CAP), k = Math.floor((now - from) / D);
      if (k > 0) { const lv0 = spaLv(m); for (let i = 0; i < k; i++) { coin += spaEarn(s, r.k, m); m.xp = (m.xp || 0) + 1; s.rep += 1 + s.up.amb * 0.5; } n += k; if (spaLv(m) >= 10 && lv0 < 10) s.gold++; }
      r.t = from + k * D;
    });
    s.coin += coin; s.earned += coin; s.run += coin; s.ses += n;
    if (s.ev && now > s.ev.until) s.ev = null;
    if (!s.ev && now > (s.evNext || 0)) {
      const ok = SPA_EV.filter(e => s.staff.length >= e.need);
      if (ok.length) s.ev = { id: ok[Math.floor(Math.random() * ok.length)].id, until: now + 27e5 };
      s.evNext = now + 36e5 + Math.random() * 36e5;
    }
    return { n, coin };
  }
  // ❔ oyun rehberi: Oyun Kitabı bölümü ve oyundaki ? penceresi aynı metni kullanır
  function spaGuide() {
    return `<p><a href="#/station/spa">💆 Spa Tycoon</a>: CarmenMassage'ın masözleriyle kendi spa salonunu büyüt. Kabinler sen yokken de çalışır (en çok 8 saat birikir); döndüğünde kazancın bildirilir.</p>
      <ul><li><b>👩 Personel</b>: her gün ${6} aday gelir; işe al (ilki ücretsiz). Her masöz kendi paketlerini yapar: ${Object.values(MZ_P).map(a => `${a.ic} ${esc(a.n)}`).join(', ')}. 5 seansta bir seviye atlar (en çok 10, 🌟 usta); seviye fiyatı artırır.</li>
        <li><b>🛏️ Kabinler</b>: kabine paketine uyan bir masöz yerleştir; seans bitince yenisi başlar. Süreler: ${Object.keys(SPA_ROOM).map(k => `${MZ_P[k].ic} ${SPA_ROOM[k].min} dk`).join(', ')}. 🧴 Nuru (${SPA_ROOM.nuru.open} ₺) ve 🛏️ VIP odası (${SPA_ROOM.masa.open} ₺) Gelişim'den açılır.</li>
        <li><b>📊 Doluluk</b>: kazanç = paket fiyatı × doluluk. Doluluk ⭐ puanla ve 📣 Reklamla artar (en çok %95). Her seans puan getirir.</li>
        <li><b>💆 Seansı sen al</b>: patron denetimi. Masözle o kabinin paketiyle sohbet açılır; masöz +2 deneyim, salon +3 puan kazanır. Her kabinde 30 dakikada bir.</li></ul>
      <table class="bk-t"><tr><th>Olay</th><th>Ne olur</th></tr>${SPA_EV.map(e => `<tr><td>${e.ic} ${esc(e.n)}</td><td>${esc(e.d)}</td></tr>`).join('')}</table>
      <table class="bk-t"><tr><th>Yükseltme</th><th>Etkisi</th></tr>${Object.values(SPA_UP).map(u => `<tr><td>${u.ic} ${esc(u.n)}</td><td>${esc(u.d)} (en çok ${u.max})</td></tr>`).join('')}</table>
      <p><b>🏨 Zincir</b>: bir şubede 50.000 ₺ kazanınca yeni şube aç: salon, personel, para ve yükseltmeler sıfırlanır; her şube kazancı kalıcı olarak +%50 artırır. ${SPA_ACH.length} başarım CarmenStation'daki oyun sayfasında.</p>`;
  }
  function spaView() {
    const s = spaSt(), out = spaTick(s);
    const day = spDay(); if (s.day !== day) { s.day = day; const hired = new Set(s.staff.map(m => m.c)); s.cand = cmAll().filter(c => !hired.has(c.id)).sort((a, b) => cmNum(a, 'spa' + day, 997) - cmNum(b, 'spa' + day, 997)).slice(0, 6).map(c => c.id); }
    spaSt(s);
    if (out.n) notify(`${out.n} seans tamamlandı, +${out.coin.toLocaleString('tr-TR')} ₺`, '💆');
    const tl = v => `${Math.round(v).toLocaleString('tr-TR')} ₺`, min = m => spMin(Math.max(1, Math.ceil(m / 6e4))), slots = 2 + s.up.kab;
    const used = new Set(s.rooms.map(r => r.c).filter(Boolean)), ev = s.ev && SPA_EV.find(e => e.id === s.ev.id);
    const room = (r, i) => {
      const m = r.c && spaStaff(s, r.c), c = m && spaChar(m.c), a = MZ_P[r.k], D = spaDur(s, r.k), rp = m ? Math.min(1, (Date.now() - r.t) / D) : 0;
      const fit = s.staff.filter(x => !used.has(x.c) || x.c === r.c).map(x => [x.c, spaChar(x.c)]).filter(x => x[1] && spaFits(x[1], r.k));
      const cd = r.me && Date.now() - r.me < 18e5;
      return `<div class="gdn-plot">${c ? avatar(c, 56) : `<span class="gdn-pot">${a.ic}</span>`}<b>${a.ic} ${esc(a.room)}</b><small>${esc(a.n)} · ${SPA_ROOM[r.k].min} dk</small>
        ${c ? `<small>👩 ${spFirst(c)} · ⭐ Sv ${spaLv(m)}</small><div class="gdn-bar"><i style="width:${Math.round(rp * 100)}%"></i></div><small>⏳ ${min((1 - rp) * D)} · ${tl(spaEarn(s, r.k, m))}</small>
          <div class="gdn-btns"><button type="button" class="btn ${cd ? 'ghost' : 'primary'} sm" data-sme="${i}"${cd ? ` disabled title="${min(18e5 - (Date.now() - r.me))}"` : ''}>💆 Seansı sen al</button><button type="button" class="btn ghost sm" data-sout="${i}">↩️ Çıkar</button></div>`
          : fit.length ? `<select class="sp-sel" data-ssel>${fit.map(([id, x]) => `<option value="${esc(id)}">${esc(x.name || 'İsimsiz')}</option>`).join('')}</select><button type="button" class="btn primary sm" data-sput="${i}">👩 Yerleştir</button>` : `<small>${s.staff.length ? 'Bu paketi yapan boş masöz yok' : 'Önce 👩 Personel\'den masöz al'}</small>`}</div>`;
    };
    const staff = m => { const c = spaChar(m.c); if (!c) return ''; const r = s.rooms.find(x => x.c === m.c), lv = spaLv(m);
      return `<div class="ws-row">${avatar(c, 46)}<span class="ws-rin"><b>${spFirst(c)}${lv >= 10 ? ' 🌟' : ''} · ⭐ Sv ${lv}</b><small>${mzKeys(c).map(k => MZ_P[k].ic).join('')} · ${r ? `${MZ_P[r.k].ic} ${esc(MZ_P[r.k].room)}` : '☕ boşta'} · ${m.xp || 0} seans</small></span>
        <a class="btn ghost sm" href="#/masaj/${esc(c.id)}">İlan</a><button type="button" class="btn ghost sm" data-sfire="${esc(m.c)}">Kov</button></div>`; };
    const cand = s.cand.filter(id => !spaStaff(s, id)).map(id => [id, spaChar(id)]).filter(x => x[1]), hc = spaHire(s);
    const up = k => { const u = SPA_UP[k], lv = s.up[k], max = lv >= u.max, cost = spaCost(k, lv);
      return `<div class="ws-row"><span class="gdn-ric">${u.ic}</span><span class="ws-rin"><b>${esc(u.n)} · Sv ${lv}</b><small>${esc(u.d)}</small></span>
        <button type="button" class="btn ${!max && s.coin >= cost ? 'primary' : 'ghost'} sm" data-sup="${k}"${max || s.coin < cost ? ' disabled' : ''}>${max ? 'En üst' : tl(cost)}</button></div>`; };
    const tab = ['', 'personel', 'gelisim'].includes(ui.spaTab || '') ? ui.spaTab || 'salon' : 'salon';
    return { h: `<div class="gdn-root spa-root gdn-t-${tab}">
      <div class="gdn-stats"><button type="button" class="gdn-help" id="sHelp" title="Nasıl oynanır?" aria-label="Nasıl oynanır?">?</button><span>💰 <b>${tl(s.coin)}</b></span><span>⭐ <b>${Math.round(s.rep)}</b> puan</span><span>📊 %${Math.round(spaOcc(s) * 100)} doluluk</span><span>💆 <b>${s.ses}</b> seans</span>${s.star ? `<span>🏨 <b>${s.star + 1}</b>. şube</span>` : ''}</div>
      ${ev ? `<div class="gdn-ban ev">${ev.ic} <b>${esc(ev.n)}</b>: ${esc(ev.d)} <small>⏳ ${min(s.ev.until - Date.now())}</small><button type="button" class="btn primary sm" id="sEvGo">${ev.ic} ${esc(ev.btn)}</button></div>` : ''}
      <section class="ws-sec" data-gt="salon"><h3>🛏️ Kabinler <small>· ${s.rooms.length}/${slots}</small></h3><div class="gdn-grid">${s.rooms.map(room).join('')}</div>
        ${s.rooms.length < slots ? `<div class="gdn-mix">${s.open.map(k => `<button type="button" class="btn ghost sm" data-sadd="${k}">➕ ${MZ_P[k].ic} ${esc(MZ_P[k].room)}</button>`).join('')}</div>` : ''}</section>
      <section class="ws-sec" data-gt="personel"><h3>👩 Masözlerin <small>· ${s.staff.length}</small></h3>${s.staff.length ? `<div class="ws-list">${s.staff.map(staff).join('')}</div>` : '<p class="cm-mute">Henüz masözün yok; aşağıdaki adaylardan birini işe al.</p>'}</section>
      <section class="ws-sec" data-gt="personel"><h3>📋 Bugünün adayları <small>· işe alma ${hc ? tl(hc) : 'ücretsiz'}</small></h3>${cand.length ? `<div class="ws-list">${cand.map(([id, c]) => `<div class="ws-row">${avatar(c, 46)}<span class="ws-rin"><b>${spFirst(c)}${c.age ? `, ${esc(c.age)}` : ''}</b><small>${mzKeys(c).map(k => `${MZ_P[k].ic} ${esc(MZ_P[k].n)}`).join(' · ')}</small></span>
        <button type="button" class="btn ${s.coin >= hc ? 'primary' : 'ghost'} sm" data-shire="${esc(id)}"${s.coin >= hc ? '' : ' disabled'}>İşe al</button></div>`).join('')}</div>` : '<p class="cm-mute">Bugünün adayları bitti, yarın yenileri gelir.</p>'}</section>
      <section class="ws-sec" data-gt="gelisim"><h3>🚪 Odalar</h3><div class="ws-list">${Object.keys(SPA_ROOM).filter(k => SPA_ROOM[k].open).map(k => { const on = s.open.includes(k), c = SPA_ROOM[k].open;
        return `<div class="ws-row"><span class="gdn-ric">${MZ_P[k].ic}</span><span class="ws-rin"><b>${esc(MZ_P[k].room)} · ${esc(MZ_P[k].n)}</b><small>${tl(MZ_P[k].price)} paket · ${SPA_ROOM[k].min} dk</small></span>
          <button type="button" class="btn ${!on && s.coin >= c ? 'primary' : 'ghost'} sm" data-sopen="${k}"${on || s.coin < c ? ' disabled' : ''}>${on ? '✓ Açık' : tl(c)}</button></div>`; }).join('')}</div></section>
      <section class="ws-sec" data-gt="gelisim"><h3>🔧 Yükseltmeler</h3><div class="ws-list">${Object.keys(SPA_UP).map(up).join('')}</div></section>
      <section class="ws-sec" data-gt="gelisim"><h3>🏨 Zincir <small>· bu şubede ${tl(s.run)} / ${tl(5e4)}</small></h3><p>50.000 ₺ kazanınca yeni şube açabilirsin: salon, personel, para ve yükseltmeler sıfırlanır; her şube kazancı kalıcı olarak +%50 artırır.</p>
        <button type="button" class="btn ${s.run >= 5e4 ? 'primary' : 'ghost'}" id="sChain"${s.run >= 5e4 ? '' : ' disabled'}>🏨 Yeni şube aç</button></section></div>`,
      on: () => {
        const act = f => { const s = spaSt(); spaTick(s); if (f(s) !== false) { spaSt(s); gdnRedo(); } };
        view.querySelectorAll('[data-sput]').forEach(b => b.onclick = () => act(s => { const r = s.rooms[+b.dataset.sput], id = b.parentNode.querySelector('[data-ssel]').value; if (!r || !id) return false; r.c = id; r.t = Date.now(); }));
        view.querySelectorAll('[data-sout]').forEach(b => b.onclick = () => act(s => { const r = s.rooms[+b.dataset.sout]; if (!r) return false; r.c = ''; }));
        view.querySelectorAll('[data-sadd]').forEach(b => b.onclick = () => act(s => { if (s.rooms.length >= 2 + s.up.kab) return false; s.rooms.push({ k: b.dataset.sadd, c: '', t: Date.now() }); }));
        view.querySelectorAll('[data-shire]').forEach(b => b.onclick = () => act(s => { const id = b.dataset.shire, hc = spaHire(s); if (spaStaff(s, id) || s.coin < hc) return false; s.coin -= hc; s.staff.push({ c: id, xp: 0 });
          const c = spaChar(id); if (c) notify(`${msFirst(c)} ekibe katıldı`, '👩'); }));
        view.querySelectorAll('[data-sfire]').forEach(b => b.onclick = () => { if (!confirm('Bu masözü kovarsan seviyesi kaybolur. Emin misin?')) return; act(s => { const id = b.dataset.sfire; s.staff = s.staff.filter(m => m.c !== id); s.rooms.forEach(r => { if (r.c === id) r.c = ''; }); }); });
        view.querySelectorAll('[data-sup]').forEach(b => b.onclick = () => act(s => { const k = b.dataset.sup, cost = spaCost(k, s.up[k]); if (s.up[k] >= SPA_UP[k].max || s.coin < cost) return false; s.coin -= cost; s.up[k]++; notify(`${SPA_UP[k].n} seviye ${s.up[k]}`, SPA_UP[k].ic); }));
        view.querySelectorAll('[data-sopen]').forEach(b => b.onclick = () => act(s => { const k = b.dataset.sopen, c = SPA_ROOM[k].open; if (s.open.includes(k) || s.coin < c) return false; s.coin -= c; s.open.push(k); notify(`${MZ_P[k].room} açıldı`, MZ_P[k].ic); }));
        view.querySelectorAll('[data-sme]').forEach(b => b.onclick = () => { const s = spaSt(); spaTick(s); const r = s.rooms[+b.dataset.sme], m = r && r.c && spaStaff(s, r.c), c = m && spaChar(m.c);
          if (!c || (r.me && Date.now() - r.me < 18e5)) return; r.me = Date.now(); m.xp = (m.xp || 0) + 2; s.rep += 3; s.me++; spaSt(s); mzGo(c, r.k); });
        const eg = $('#sEvGo'); if (eg) eg.onclick = () => { const s = spaSt(), e = s.ev && SPA_EV.find(x => x.id === s.ev.id); if (!e) return;
          const top = s.staff.slice().sort((a, b) => (b.xp || 0) - (a.xp || 0)), c = top[0] && spaChar(top[0].c); s.ev = null;
          if (e.id === 'mufettis') { if (s.up.amb >= 1) notify('Müfettiş memnun ayrıldı: her şey yolunda', '🕵️'); else { s.coin = Math.max(0, s.coin - 1500); notify('Müfettiş 1500 ₺ ceza yazdı; Ambiyans al', '🕵️'); } spaSt(s); return gdnRedo(); }
          if (e.id === 'veda') { const c2 = top[1] && spaChar(top[1].c); if (!c || !c2) return; const p = 2500 * (1 + s.star); s.coin += p; s.earned += p; s.run += p; s.rep += 8; spaSt(s);
            const ms = [c, c2].map(x => cmAdopt(x, 'mz')), now = Date.now(), t = { id: Store.uid(), group: true, members: ms.map(m => m.id), title: '💐 Bekarlığa veda', created: now, opened: 0 };
            threads().push(t); msgsOf(t).push({ id: Store.uid(), from: 'her', who: ms[0].id, ts: now, text: `Gelin ve arkadaşları gitti, ${ms[1].name.split(' ')[0]} ile yağlar hâlâ sıcak 🫗 Patron, son seansı sana yapalım mı? İkimiz birden 😏` });
            save(); sfx('match'); location.hash = '#/chat/' + t.id; return; }
          if (!c) return; const p = (e.id === 'unlu' ? 3000 : 1800) * (1 + s.star); s.coin += p; s.earned += p; s.run += p; s.rep += e.id === 'unlu' ? 10 : 5; if (e.id === 'unlu') s.celeb++; top[0].xp = (top[0].xp || 0) + 2;
          spaSt(s); notify(`${msFirst(c)} ${e.n.toLocaleLowerCase('tr')} ağırladı: +${p.toLocaleString('tr-TR')} ₺`, e.ic); gdnRedo(); };
        const ch = $('#sChain'); if (ch) ch.onclick = () => { if (!confirm('Yeni şube: salon, personel, para ve yükseltmeler sıfırlanır; kazanç kalıcı olarak +%50. Emin misin?')) return;
          const o = spaSt(), n = spaNew(); ['ses', 'earned', 'gold', 'celeb', 'me', 'play', 'help'].forEach(k => { n[k] = o[k]; }); n.star = o.star + 1; spaSt(n); notify(`${n.star + 1}. şube açıldı`, '🏨'); gdnRedo(); };
        const help = () => { const sh = sheet(`<div class="gdn-guide"><h2>❔ Nasıl oynanır?</h2>${spaGuide()}<p><button type="button" class="btn primary" data-gclose>Anladım, salonu açalım 💆</button></p></div>`, 'gdn-sheet');
          sh.el.querySelector('[data-gclose]').onclick = sh.close; };
        $('#sHelp').onclick = help;
        if (!s.help) { const s2 = spaSt(); s2.help = 1; spaSt(s2); help(); }
        clearInterval(ui.spaIv);
        ui.spaIv = setInterval(() => { if (!document.querySelector('.spa-root')) return clearInterval(ui.spaIv);
          if (!document.hidden) { const s = spaSt(); s.play = (s.play || 0) + 15e3; spaSt(s); }
          const a = document.activeElement; if (a && a.tagName === 'SELECT') return; gdnRedo(); }, 15000);
      } };
  }

  /* 🫦 Fans Ajansı (CarmenStation idle clicker, #/station/ajans/oyna): yıldız kızın fotoğrafına dokun → 💗 beğeni; ekip (FNC_GEN) beğeniyi kendisi üretir.
   * Aktif kızın 👥 takipçisi kademeleri (FNC_TIER) açar: fotoğraf / kıyafet değişir, 10 bin → CarmenFans aboneliği, 100 bin → hediye özel içerik, 1 milyon → 💬 özel mesaj.
   * ✨ altın kalp (×7), 🔥 viral ısı (tıklama ×3), 📈 Yeni Platform prestiji (💎). Durum amor-stories:fansclick (bellekte fncS, 1,5 sn'de bir yazılır); bkz. proposals/fans-ajansi.md */
  const FNC_KEY = 'amor-stories:fansclick', FNC_CAP = 8 * 36e5;
  const FNC_GEN = [
    { id: 'selfie', ic: '🤳', n: 'Selfie', d: 'Kız kendi kendine paylaşır', c: 15, r: 0.1 },
    { id: 'foto', ic: '📸', n: 'Fotoğrafçı', d: 'Profesyonel çekim', c: 100, r: 1 },
    { id: 'makyoz', ic: '💄', n: 'Makyöz', d: 'Her karenin kalitesi artar', c: 1100, r: 8 },
    { id: 'video', ic: '🎥', n: 'Video ekibi', d: 'Kısa, sıcak videolar', c: 12000, r: 47 },
    { id: 'studyo', ic: '🏠', n: 'Stüdyo', d: 'İç çamaşırı ve kostüm setleri', c: 130000, r: 260 },
    { id: 'canli', ic: '🔴', n: 'Canlı yayın', d: 'CarmenLive\'da bağış yağmuru', c: 1.4e6, r: 1400 },
    { id: 'viral', ic: '🌐', n: 'Viral ağ', d: 'Paylaşımlar bütün ağa yayılır', c: 2e7, r: 7800 }];
  const FNC_MS = [10, 25, 50, 100];
  const FNC_TIER = [
    { f: 0, ic: '👕', n: 'Günlük', d: 'Kot şort ve dar bir tişört; kameraya göz kırpıyor.' },
    { f: 1e3, ic: '👙', n: 'Bikini', d: 'Havuz kenarında minicik bir bikini; ıslak saçlarını savuruyor.' },
    { f: 1e4, ic: '👗', n: 'İç çamaşırı', d: 'Dantel sütyen ve külot, yatağın kenarında; askısı omzundan kaymış.', gift: 'Bu kızın 🫦 CarmenFans aboneliği ücretsiz açılır' },
    { f: 1e5, ic: '🎭', n: 'Kostüm', d: 'Abonelerin seçtiği kostüm; dar, kısa ve bir şeyleri zor saklıyor.', gift: 'Özel içeriklerinden biri (foto seti ya da video) hediye' },
    { f: 1e6, ic: '🔥', n: 'Üstsüz', d: 'Sadece külot ve bir gülümseme; elleriyle göğüslerini zar zor kapatıyor.', gift: '💬 Özel mesaj: sohbet Fans yıldızın olarak başlar' }];
  const FNC_ACH = [
    ['tik', '👆', 'İlk dokunuş', 'İlk kez dokun', s => s.taps >= 1],
    ['bin', '💅', 'Parmak ustası', '1000 kez dokun', s => s.taps >= 1000],
    ['ekip', '📸', 'Ekip kuruldu', 'İlk üreticiyi al', s => FNC_GEN.some(g => s.gen[g.id] > 0)],
    ['yuz', '🏭', 'Prodüksiyon', 'Toplam 100 üretici', s => FNC_GEN.reduce((a, g) => a + (s.gen[g.id] || 0), 0) >= 100],
    ['altin', '✨', 'Altın kalp', 'Bir altın kalp yakala', s => s.gold >= 1],
    ['viral', '🔥', 'Viral!', 'Isı barını doldur', s => s.viral >= 1],
    ['t1', '👙', 'Bin takipçi', 'Bir kızı 1 bin takipçiye taşı', s => s.girls.some(g => (g.top || 0) >= 1)],
    ['t2', '🫦', 'Abone', 'Bir kızı 10 bin takipçiye taşı', s => s.girls.some(g => (g.top || 0) >= 2)],
    ['t3', '🎭', 'Yüz bin', 'Bir kızı 100 bin takipçiye taşı', s => s.girls.some(g => (g.top || 0) >= 3)],
    ['t4', '🔥', 'Milyoner', 'Bir kızı 1 milyon takipçiye taşı', s => s.girls.some(g => (g.top || 0) >= 4)],
    ['kadro', '👩‍👩‍👧', 'Ajans', '3 kızlık kadro', s => s.girls.length >= 3],
    ['platform', '💎', 'Yeni Platform', 'İlk kez platform değiştir', s => s.gems >= 1],
    ['milyar', '💗', 'Milyar beğeni', 'Toplam 1 milyar beğeni', s => s.earned >= 1e9]];
  const fncNew = () => ({ likes: 0, earned: 0, run: 0, at: Date.now(), gen: {}, clk: 0, girls: [], act: '', gems: 0, taps: 0, gold: 0, viral: 0, play: 0, day: -1, cand: [], help: 0 });
  let fncS = null, fncT = 0;
  const fncSt = () => { if (fncS) return fncS; try { fncS = Object.assign(fncNew(), JSON.parse(localStorage.getItem(FNC_KEY) || 'null') || {}); } catch (e) { fncS = fncNew(); } return fncS; };
  const fncSave = now => { clearTimeout(fncT); const w = () => { try { localStorage.setItem(FNC_KEY, JSON.stringify(fncSt())); } catch (e) {} }; if (now) w(); else fncT = setTimeout(w, 1500); };
  const fncChar = id => cmFind(id) || chars().find(c => c.cmRid === id);
  const fncFmt = n => { n = n < 10 ? Math.floor(n * 10) / 10 : Math.floor(n); const u = [[1e12, 'Tr'], [1e9, 'Mr'], [1e6, 'Mn'], [1e3, 'bin']].find(x => n >= x[0]); return u ? `${(n / u[0]).toLocaleString('tr-TR', { maximumFractionDigits: n / u[0] < 100 ? 1 : 0 })} ${u[1]}` : n.toLocaleString('tr-TR', { maximumFractionDigits: 1 }); };
  const fncCost = (g, n) => Math.ceil(g.c * Math.pow(1.15, n));
  const fncMul = n => Math.pow(2, FNC_MS.filter(m => n >= m).length);
  const fncFz = () => ui.fncFz && Date.now() < ui.fncFz ? 7 : 1;
  const fncLps = s => FNC_GEN.reduce((a, g) => a + g.r * (s.gen[g.id] || 0) * fncMul(s.gen[g.id] || 0), 0) * (1 + s.gems * 0.1);
  const fncGirl = s => s.girls.find(g => g.c === s.act) || s.girls[0];
  const fncTier = f => FNC_TIER.reduce((t, x, i) => (f >= x.f ? i : t), 0);
  const fncClick = s => { const g = fncGirl(s); return ((1 + (g ? fncTier(g.f || 0) : 0)) * Math.pow(2, s.clk) + fncLps(s) * 0.01 * s.clk) * (1 + s.gems * 0.1); };
  const fncClkCost = lv => Math.round(50 * Math.pow(8, lv));
  const fncHire = s => (s.girls.length ? Math.round(5000 * Math.pow(20, s.girls.length - 1)) : 0);
  // beğeni ekle: aktif kız 1/5'i kadar takipçi kazanır; yeni kademe → ödül (bir kez, g.top)
  function fncGain(s, n) {
    s.likes += n; s.earned += n; s.run += n;
    const g = fncGirl(s); if (!g) return false;
    g.f = (g.f || 0) + n * 0.2;
    const t = fncTier(g.f); if (t <= (g.top || 0)) return false;
    for (let i = (g.top || 0) + 1; i <= t; i++) fncReward(g, i);
    g.top = t; return true;
  }
  function fncReward(g, i) {
    const c = fncChar(g.c), T = FNC_TIER[i]; if (!c) return;
    notify(`${msFirst(c)} ${fncFmt(T.f)} takipçi: ${T.ic} ${T.n}`, T.ic);
    try {
      const st = fnState(), rid = fnRid(c);
      if (i === 2 && !st.subs[rid]) { st.subs[rid] = Date.now(); fnState(st); notify(`${msFirst(c)}: CarmenFans aboneliği açıldı`, '🫦'); }
      if (i === 3) { const l = st.bought[rid] = st.bought[rid] || [], x = fnItems(c).filter(y => !l.includes(y.k) && !y.chat && !y.cos).sort((a, b) => (b.pset ? 1 : 0) - (a.pset ? 1 : 0))[0];
        if (x) { l.push(x.k); fnState(st); g.gift = x.name; notify(`Hediye: ${x.name}`, '💎'); } }
      if (i === 4) g.dm = 1;
    } catch (e) { console.warn('fncReward', e); }
  }
  function fncTick(s) {
    const now = Date.now(), dt = Math.min(FNC_CAP, Math.max(0, now - (s.at || now))) / 1e3; s.at = now;
    const n = fncLps(s) * dt * (dt < 5 ? fncFz() : 1);
    return { n, up: n > 0 && fncGain(s, n) };
  }
  function fncGuide() {
    return `<p><a href="#/station/ajans">🫦 Fans Ajansı</a> bir idle clicker: CarmenFans'ın kızlarından bir kadro kur, yıldızını parlat. Ekip sen yokken de beğeni üretir (en çok 8 saat birikir).</p>
      <ul><li><b>💗 Dokun</b>: ortadaki fotoğrafa her dokunuş beğeni getirir. Aktif kız beğenilerin beşte biri kadar 👥 takipçi kazanır.</li>
        <li><b>🔥 Isı</b>: hızlı dokununca ısı barı dolar; dolunca 10 saniye <b>Viral!</b>: dokunuşlar ×3.</li>
        <li><b>✨ Altın kalp</b>: arada bir ekranda süzülür; yakalarsan 30 saniye bütün üretim ×7.</li>
        <li><b>🏭 Ekip</b>: beğeniyle üretici al; her biri saniyede beğeni üretir, fiyatı her alımda %15 artar. ${FNC_MS.join(', ')} adette verimi ikiye katlanır. <b>💅 Dokunuş gücü</b> dokunuşu ikiye katlar ve üretimin %1'ini ekler.</li>
        <li><b>👩 Kadro</b>: her gün 6 aday; ilki ücretsiz, sonrakiler beğeniyle. ⭐ Aktif yaptığın kız takipçi toplar; her kızın kendi kademeleri var.</li></ul>
      <table class="bk-t"><tr><th>Takipçi</th><th>Ne açılır</th></tr>${FNC_TIER.map(t => `<tr><td>${t.ic} ${fncFmt(t.f)}</td><td><b>${esc(t.n)}</b>: ${esc(t.d)}${t.gift ? ` <b>🎁 ${esc(t.gift)}</b>.` : ''} Dokunuş ×${FNC_TIER.indexOf(t) + 1}.</td></tr>`).join('')}</table>
      <table class="bk-t"><tr><th>Üretici</th><th>Beğeni / sn</th></tr>${FNC_GEN.map(g => `<tr><td>${g.ic} ${esc(g.n)}</td><td>${g.r.toLocaleString('tr-TR')} · ${esc(g.d)} (${fncFmt(g.c)} 💗)</td></tr>`).join('')}</table>
      <p><b>📈 Yeni Platform</b>: bu platformda 10 milyon beğeni toplayınca taşın: beğeni, ekip ve takipçiler sıfırlanır, 💎 Elmas kazanırsın (her elmas bütün üretim +%10). Kadro ve açtığın içerikler kalır. ${FNC_ACH.length} başarım CarmenStation'daki oyun sayfasında.</p>`;
  }
  function fncView() {
    const s = fncSt(), off = fncTick(s).n;
    const day = spDay(); if (s.day !== day) { s.day = day; const have = new Set(s.girls.map(g => g.c)); s.cand = cmAll().filter(c => !have.has(c.id)).sort((a, b) => cmNum(a, 'fnc' + day, 997) - cmNum(b, 'fnc' + day, 997)).slice(0, 6).map(c => c.id); }
    if (off > 1 && !ui.fncSeen) notify(`Sen yokken +${fncFmt(off)} beğeni`, '💗');
    ui.fncSeen = 1; fncSave();
    const tab = ['', 'ekip', 'icerik', 'kadro'].includes(ui.fncTab || '') ? ui.fncTab || 'tikla' : 'tikla';
    const g = fncGirl(s), c = g && fncChar(g.c), t = g ? fncTier(g.f || 0) : 0, T = FNC_TIER[t], nx = FNC_TIER[t + 1];
    const pics = c ? [c.photo, ...(c.album || [])].filter((u, i, a) => u && a.indexOf(u) === i) : [], pic = pics.length ? pics[Math.min(t, pics.length - 1)] : '';
    const cand = s.cand.filter(id => !s.girls.some(x => x.c === id)).map(id => [id, fncChar(id)]).filter(x => x[1]), hc = fncHire(s);
    const gen = x => { const n = s.gen[x.id] || 0, cost = fncCost(x, n), nm = FNC_MS.find(m => n < m);
      return `<div class="ws-row"><span class="gdn-ric">${x.ic}</span><span class="ws-rin"><b>${esc(x.n)} · ${n}</b><small>${esc(x.d)} · ${(x.r * fncMul(n)).toLocaleString('tr-TR', { maximumFractionDigits: 1 })} 💗/sn${nm ? ` · ${nm} adette ×2` : ''}</small></span>
        <button type="button" class="btn ${s.likes >= cost ? 'primary' : 'ghost'} sm" data-fbuy="${x.id}" data-fc="${cost}"${s.likes >= cost ? '' : ' disabled'}>💗 ${fncFmt(cost)}</button></div>`; };
    const girlRow = x => { const cc = fncChar(x.c); if (!cc) return ''; const tt = fncTier(x.f || 0), on = x.c === (g && g.c);
      return `<div class="ws-row">${avatar(cc, 46)}<span class="ws-rin"><b>${spFirst(cc)}${on ? ' ⭐' : ''} · ${FNC_TIER[tt].ic} ${esc(FNC_TIER[tt].n)}</b><small>👥 ${fncFmt(x.f || 0)} takipçi · en yüksek ${FNC_TIER[x.top || 0].ic}</small></span>
        <a class="btn ghost sm" href="#/fans/${esc(cc.id)}">Fans</a>${on ? '' : `<button type="button" class="btn primary sm" data-fact="${esc(x.c)}">⭐ Aktif yap</button>`}</div>`; };
    const lps = fncLps(s), runOk = s.run >= 1e7, gain = Math.floor(Math.sqrt(s.run / 1e6));
    return { h: `<div class="gdn-root fnc-root gdn-t-${tab}">
      <div class="gdn-stats"><button type="button" class="gdn-help" id="fHelp" title="Nasıl oynanır?" aria-label="Nasıl oynanır?">?</button><span>💗 <b id="fcL">${fncFmt(s.likes)}</b></span><span><b id="fcR">${fncFmt(lps)}</b>/sn</span>${s.gems ? `<span>💎 <b>${s.gems}</b> · +%${s.gems * 10}</span>` : ''}</div>
      <section class="ws-sec fnc-play" data-gt="tikla">${c ? `
        <div class="fnc-stage" id="fcStage"><img src="${esc(pic)}" alt="" draggable="false" onerror="this.remove()"><span class="fnc-tag">${T.ic} ${esc(T.n)}</span><span class="fnc-name">${spFirst(c)}</span></div>
        <div class="fnc-info"><span>👆 dokunuş <b id="fcC">${fncFmt(fncClick(s))}</b></span><span>👥 <b id="fcF">${fncFmt(g.f || 0)}</b> takipçi</span></div>
        <div class="fnc-heat"><i id="fcH" style="width:${ui.fncHeat || 0}%"></i><small id="fcHt">${ui.fncVir && Date.now() < ui.fncVir ? '🔥 Viral! ×3' : '🔥 Isı'}</small></div>
        ${nx ? `<div class="fnc-next"><small>Sonraki: ${nx.ic} ${esc(nx.n)} · ${fncFmt(nx.f)} takipçi${nx.gift ? ` · 🎁 ${esc(nx.gift)}` : ''}</small><div class="gdn-bar"><i id="fcN" style="width:${Math.min(100, ((g.f || 0) - T.f) / (nx.f - T.f) * 100)}%"></i></div></div>` : '<p class="cm-mute">🔥 Bütün kademeler açık. Yeni bir kız parlatmak için 👩 Kadro.</p>'}
        <p class="cm-mute fnc-desc">${esc(T.d)}</p>`
        : `<p>Ajansın boş. Önce 👩 Kadro'dan yıldızını seç; ilki ücretsiz.</p><button type="button" class="btn primary" data-fgo="kadro">👩 Kadroya git</button>`}</section>
      <section class="ws-sec" data-gt="ekip"><h3>💅 Dokunuş gücü <small>· Sv ${s.clk}</small></h3><div class="ws-list"><div class="ws-row"><span class="gdn-ric">💅</span><span class="ws-rin"><b>Dokunuş ×2</b><small>Her seviye dokunuşu ikiye katlar ve üretimin %1'ini ekler</small></span>
        ${s.clk >= 10 ? '<button type="button" class="btn ghost sm" disabled>En üst</button>' : `<button type="button" class="btn ${s.likes >= fncClkCost(s.clk) ? 'primary' : 'ghost'} sm" id="fClk" data-fc="${fncClkCost(s.clk)}"${s.likes >= fncClkCost(s.clk) ? '' : ' disabled'}>💗 ${fncFmt(fncClkCost(s.clk))}</button>`}</div></div></section>
      <section class="ws-sec" data-gt="ekip"><h3>🏭 Ekip <small>· ${fncFmt(lps)} 💗/sn</small></h3><div class="ws-list">${FNC_GEN.map(gen).join('')}</div></section>
      <section class="ws-sec" data-gt="icerik"><h3>🔓 İçerik${c ? ` · ${spFirst(c)}` : ''}</h3>${c ? `<div class="ws-list">${FNC_TIER.map((x, i) => { const open = i <= (g.top || 0);
        return `<div class="ws-row${open ? '' : ' fnc-lock'}"><span class="gdn-ric">${open ? x.ic : '🔒'}</span><span class="ws-rin"><b>${esc(x.n)} · ${fncFmt(x.f)} takipçi</b><small>${esc(x.d)}${x.gift ? ` · 🎁 ${esc(x.gift)}` : ''}${i === 3 && g.gift ? ` · ✓ ${esc(g.gift)}` : ''}</small></span>
          ${open && pics[Math.min(i, pics.length - 1)] ? `<button type="button" class="btn ghost sm" data-fpic="${i}">🖼️</button>` : ''}${open && i === 2 ? `<a class="btn ghost sm" href="#/fans/${esc(c.id)}">🫦 Kanal</a>` : ''}${open && i === 3 ? '<button type="button" class="btn ghost sm" data-fppv>💎 Aç</button>' : ''}${open && i === 4 ? '<button type="button" class="btn primary sm" id="fDm">💬 Özel mesaj</button>' : ''}</div>`; }).join('')}</div>` : '<p class="cm-mute">Önce kadrona bir kız al.</p>'}</section>
      <section class="ws-sec" data-gt="kadro"><h3>👩 Kadron <small>· ${s.girls.length}/6</small></h3>${s.girls.length ? `<div class="ws-list">${s.girls.map(girlRow).join('')}</div>` : '<p class="cm-mute">Henüz kimse yok; aşağıdan yıldızını seç.</p>'}</section>
      <section class="ws-sec" data-gt="kadro"><h3>📋 Bugünün adayları <small>· ${hc ? `💗 ${fncFmt(hc)}` : 'ilki ücretsiz'}</small></h3>${s.girls.length >= 6 ? '<p class="cm-mute">Kadro dolu.</p>' : cand.length ? `<div class="ws-list">${cand.map(([id, x]) => `<div class="ws-row">${avatar(x, 46)}<span class="ws-rin"><b>${spFirst(x)}${x.age ? `, ${esc(x.age)}` : ''}${cmVip(x) ? ' ✔' : ''}</b><small>${esc(fnHandle(x))}</small></span>
        <button type="button" class="btn ${s.likes >= hc ? 'primary' : 'ghost'} sm" data-fhire="${esc(id)}"${s.likes >= hc ? '' : ' disabled'}>İşe al</button></div>`).join('')}</div>` : '<p class="cm-mute">Bugünün adayları bitti, yarın yenileri gelir.</p>'}</section>
      <section class="ws-sec" data-gt="kadro"><h3>📈 Yeni Platform <small>· bu platformda ${fncFmt(s.run)} / ${fncFmt(1e7)}</small></h3><p>10 milyon beğeniden sonra yeni platforma taşın: beğeni, ekip ve takipçiler sıfırlanır; ${runOk ? `<b>💎 ${gain}</b>` : '💎'} Elmas kazanırsın (her biri üretim +%10). Kadro ve açtığın içerikler kalır.</p>
        <button type="button" class="btn ${runOk ? 'primary' : 'ghost'}" id="fPlat"${runOk ? '' : ' disabled'}>📈 Taşın</button></section></div>`,
      on: () => {
        const $v = q => view.querySelector(q);
        const upd = () => { const s = fncSt(), g = fncGirl(s), t = g ? fncTier(g.f || 0) : 0, T = FNC_TIER[t], nx = FNC_TIER[t + 1], set = (q, v) => { const e = $v(q); if (e) e.textContent = v; };
          set('#fcL', fncFmt(s.likes)); set('#fcR', fncFmt(fncLps(s) * fncFz())); set('#fcC', fncFmt(fncClick(s) * (ui.fncVir && Date.now() < ui.fncVir ? 3 : 1))); if (g) set('#fcF', fncFmt(g.f || 0));
          const n = $v('#fcN'); if (n && nx) n.style.width = Math.min(100, ((g.f || 0) - T.f) / (nx.f - T.f) * 100) + '%';
          view.querySelectorAll('[data-fc]').forEach(b => { const ok = s.likes >= +b.dataset.fc; b.disabled = !ok; b.classList.toggle('primary', ok); b.classList.toggle('ghost', !ok); });
          const h = $v('#fcH'), ht = $v('#fcHt'), vir = ui.fncVir && Date.now() < ui.fncVir; if (h) h.style.width = (vir ? 100 : ui.fncHeat || 0) + '%'; if (ht) ht.textContent = vir ? '🔥 Viral! ×3' : '🔥 Isı'; };
        const st = $v('#fcStage');
        if (st) st.onpointerdown = e => { e.preventDefault(); const s = fncSt(), vir = ui.fncVir && Date.now() < ui.fncVir, n = fncClick(s) * (vir ? 3 : 1);
          s.taps++; const up = fncGain(s, n); fncSave();
          if (!vir) { ui.fncHeat = Math.min(100, (ui.fncHeat || 0) + 4); if (ui.fncHeat >= 100) { ui.fncVir = Date.now() + 1e4; ui.fncHeat = 0; s.viral++; notify('Viral! 10 saniye dokunuş ×3', '🔥'); } }
          const r = st.getBoundingClientRect(), p = document.createElement('span'); p.className = 'fnc-pop'; p.textContent = `+${fncFmt(n)} 💗`;
          p.style.left = (e.clientX - r.left) + 'px'; p.style.top = (e.clientY - r.top) + 'px'; st.appendChild(p); setTimeout(() => p.remove(), 900);
          st.classList.remove('hit'); void st.offsetWidth; st.classList.add('hit');
          if (up) return gdnRedo(); upd(); };
        const act = f => { const s = fncSt(); fncTick(s); if (f(s) !== false) { fncSave(true); gdnRedo(); } };
        view.querySelectorAll('[data-fbuy]').forEach(b => b.onclick = () => act(s => { const x = FNC_GEN.find(y => y.id === b.dataset.fbuy), n = s.gen[x.id] || 0, cost = fncCost(x, n); if (s.likes < cost) return false; s.likes -= cost; s.gen[x.id] = n + 1;
          if (FNC_MS.includes(n + 1)) notify(`${x.n} ${n + 1} adet: verim ×2`, x.ic); }));
        const ck = $v('#fClk'); if (ck) ck.onclick = () => act(s => { const cost = fncClkCost(s.clk); if (s.likes < cost || s.clk >= 10) return false; s.likes -= cost; s.clk++; });
        view.querySelectorAll('[data-fhire]').forEach(b => b.onclick = () => act(s => { const id = b.dataset.fhire, hc = fncHire(s); if (s.girls.length >= 6 || s.likes < hc || s.girls.some(x => x.c === id)) return false;
          s.likes -= hc; s.girls.push({ c: id, f: 0, top: 0 }); if (!s.act) s.act = id; const c = fncChar(id); if (c) notify(`${msFirst(c)} ajansa katıldı`, '🫦'); if (s.girls.length === 1) ui.fncTab = ''; }));
        view.querySelectorAll('[data-fact]').forEach(b => b.onclick = () => act(s => { s.act = b.dataset.fact; ui.fncTab = ''; }));
        view.querySelectorAll('[data-fgo]').forEach(b => b.onclick = () => { ui.fncTab = b.dataset.fgo; render(); });
        view.querySelectorAll('[data-fpic]').forEach(b => b.onclick = () => { const s = fncSt(), g = fncGirl(s), c = g && fncChar(g.c); if (!c) return; const ps = [c.photo, ...(c.album || [])].filter((u, i, a) => u && a.indexOf(u) === i).slice(0, (g.top || 0) + 1); lightbox(ps, Math.min(+b.dataset.fpic, ps.length - 1)); });
        const pv = $v('[data-fppv]'); if (pv) pv.onclick = () => { const s = fncSt(), g = fncGirl(s), c = g && fncChar(g.c); if (c) { ui.fnPTab = 'ppv'; location.hash = '#/fans/' + c.id; } };
        const dm = $v('#fDm'); if (dm) dm.onclick = () => { const s = fncSt(), g = fncGirl(s), c = g && fncChar(g.c); if (!c) return; sfx('match');
          cmChat(c, 'CarmenFans', pick([`Bir milyon takipçi 🔥 Hepsi senin sayende… Kimseye göstermediğimi sana göstereyim mi? 😈`, `Patronum 💋 Kanalım patladı; bu gece özel çekim sadece sana. Kamera kapalı, ben açığım 😏`, `Üstsüz kare viral oldu 🙈 Ama asıl çekimi sana sakladım… yaz bana 🫦`]), true); };
        const pl = $v('#fPlat'); if (pl) pl.onclick = () => { const s = fncSt(); if (s.run < 1e7 || !confirm('Yeni platform: beğeni, ekip ve takipçiler sıfırlanır; 💎 Elmas kazanırsın. Emin misin?')) return;
          const gain = Math.floor(Math.sqrt(s.run / 1e6)); s.gems += gain; s.likes = 0; s.run = 0; s.gen = {}; s.clk = 0; s.girls.forEach(x => { x.f = 0; }); fncSave(true); notify(`Yeni platform: +${gain} 💎`, '📈'); gdnRedo(); };
        const help = () => { const sh = sheet(`<div class="gdn-guide"><h2>❔ Nasıl oynanır?</h2>${fncGuide()}<p><button type="button" class="btn primary" data-gclose>Anladım, dokunalım 💗</button></p></div>`, 'gdn-sheet');
          sh.el.querySelector('[data-gclose]').onclick = sh.close; };
        $v('#fHelp').onclick = help;
        if (!s.help) { s.help = 1; fncSave(true); help(); }
        // ⏱️ saniyede bir: üretim + ısı soğuması + altın kalp (sayfa yeniden çizilmez)
        clearInterval(ui.fncIv);
        ui.fncIv = setInterval(() => {
          if (!document.querySelector('.fnc-root')) { fncSave(true); ui.fncSeen = 0; return clearInterval(ui.fncIv); }
          const s = fncSt(); if (!document.hidden) s.play = (s.play || 0) + 1e3;
          const up = fncTick(s).up; fncSave();
          ui.fncHeat = Math.max(0, (ui.fncHeat || 0) - 8);
          if (up) { fncSave(true); return gdnRedo(); }
          const stg = $v('#fcStage');
          if (stg && !stg.querySelector('.fnc-gold') && Math.random() < 1 / 90) { const gd = document.createElement('button'); gd.type = 'button'; gd.className = 'fnc-gold'; gd.textContent = '✨💛';
            gd.style.left = (10 + Math.random() * 70) + '%'; gd.style.top = (10 + Math.random() * 60) + '%';
            gd.onpointerdown = e => { e.stopPropagation(); e.preventDefault(); ui.fncFz = Date.now() + 3e4; fncSt().gold++; fncSave(true); gd.remove(); notify('Altın kalp: 30 saniye üretim ×7', '✨'); };
            stg.appendChild(gd); setTimeout(() => gd.remove(), 8e3); }
          upd();
        }, 1000);
      } };
  }

  /* 🎮 CarmenStation (#/station): Steam gibi oyun mağazası. Mağaza / kütüphane / oyun sayfası (#/station/<id>) / oyna (#/station/<id>/oyna).
   * Oyunlar CST_GAMES; yakında gelenler soon: 1 (istek listesi). Kayıt amor-stories:station { lib, wish, last } */
  const CST_KEY = 'amor-stories:station';
  const cstSt = v => { try { if (v) localStorage.setItem(CST_KEY, JSON.stringify(v)); return v || Object.assign({ lib: [], wish: [], last: {} }, JSON.parse(localStorage.getItem(CST_KEY) || 'null') || {}); } catch (e) { return v || { lib: [], wish: [], last: {} }; } };
  const CST_GAMES = [
    { id: 'bahce', ic: '🌱', n: 'Meisove Bahçesi & Bar', dev: 'Meisove Studios', date: 'Kasım 2026', col: ['#ff7a59', '#7bd389'], tags: ['Tycoon', 'Idle', 'Yönetim', '18+', 'Meyve kızları'],
      d: 'Meisove\'nin meyve kızlarını bahçene dik, olgunlaşınca sık, özlerini mahzende yıllandır, barda kokteyl yap. Bar sen yokken de satar.',
      feat: [['🌱', 'Bahçe', '🍋 Limon, 🍓 Çilek, 🍊 Portakal, 🍯 Bal, 🥛 Süt Kız saksıda olgunlaşır; sık ya da onunla seansa gir.'],
        ['🛢️', 'Mahzen ve içki kızlar', 'Özleri fıçıla: 🍷 Şarap, 🍸 Vodka, 🌵 Tekila, 🍾 Şampanya Kız mahzene gelir, locada kıvamına gelir.'],
        ['🍸', 'Bar ve grup sahneleri', `${GDN_REC.length} tarif; Margarita, Sangria… İki ya da üç kızın özü bir bardakta buluşunca 👭👯 grup sahnesi açılır.`],
        ['🧪', 'Gizli tarifler', 'Özleri karıştırıp dene; Tarif Defteri\'ne yaz.'],
        ['🎲', 'Olaylar', '🐝 arı istilası, 🍾 mantar patladı, 🌵 Tekila Gecesi, 🌞 mevsimler, 👑 haftalık tadım yarışması.'],
        ['🏆', 'Hasat', 'Dört Altın kızla sıfırla, kalıcı 🌟 Meisove Yıldızı kazan.']],
      nav: [['🌱', 'Bahçe', '#/station/bahce/oyna', { gdnTab: '' }], ['🛢️', 'Mahzen', '#/station/bahce/oyna', { gdnTab: 'mahzen' }], ['🍸', 'Bar', '#/station/bahce/oyna', { gdnTab: 'bar' }], ['🔧', 'Gelişim', '#/station/bahce/oyna', { gdnTab: 'gelisim' }], ['🎮', 'Station', '#/station']],
      st: () => gdnSt(), ach: s => GDN_ACH.map(a => [a[1], a[2], a[3], a[4](s)]), play: s => s.play || 0, view: gdnView },
    { id: 'spa', ic: '💆', n: 'Spa Tycoon', dev: 'Carmen Games', date: 'Kasım 2026', col: ['#26a69a', '#ab47bc'], tags: ['Tycoon', 'Idle', 'Masaj', '18+'],
      d: 'CarmenMassage\'ın masözlerini işe al, kabinlere yerleştir, salonunu büyüt. Kabinler sen yokken de çalışır; istersen seansı kendin al.',
      feat: [['👩', 'Personel', 'Her gün yeni masöz adayları; her biri kendi paketlerini yapar, seans yaptıkça ustalaşır.'],
        ['🛏️', 'Kabinler', '🫗 Lavanta odasında yağlı masaj, 🧴 Nuru odası, kapısı kilitli 🛏️ VIP odası.'],
        ['💆', 'Seansı sen al', 'Patron denetimi: masözle o kabinin paketiyle sohbet doğrudan masaj salonunda başlar.'],
        ['🎲', 'Olaylar', '🌟 ünlü müşteri, 🕵️ müfettiş, 💐 bekarlığa veda grubu, 😮‍💨 yorgun iş adamı.'],
        ['🔧', 'Gelişim', 'Isıtılmış yağ, ambiyans, reklam, eğitim ve yeni kabinler.'],
        ['🏨', 'Zincir', '50.000 ₺ kazanınca yeni şube aç, kazancın kalıcı olarak artsın.']],
      nav: [['🛏️', 'Salon', '#/station/spa/oyna', { spaTab: '' }], ['👩', 'Personel', '#/station/spa/oyna', { spaTab: 'personel' }], ['🔧', 'Gelişim', '#/station/spa/oyna', { spaTab: 'gelisim' }], ['🎮', 'Station', '#/station']],
      st: () => spaSt(), ach: s => SPA_ACH.map(a => [a[1], a[2], a[3], a[4](s)]), play: s => s.play || 0, view: spaView },
    { id: 'kulup', soon: 1, ic: '🪩', n: 'Gece Kulübü Patronu', dev: 'Carmen Games', date: 'Yakında', col: ['#7c4dff', '#ff4081'], tags: ['Yönetim', 'Gece', '18+'], d: 'DJ, bar, VIP loca; gece büyüyen bir kulüp ve kapanıştan sonra personelle özel anlar.' },
    { id: 'ajans', ic: '🫦', n: 'Fans Ajansı', dev: 'CarmenFans', date: 'Kasım 2026', col: ['#ff4081', '#7c4dff'], tags: ['Idle', 'Clicker', 'İçerik', '18+'],
      d: 'Yıldız kızın fotoğrafına dokun, beğeni topla, ekibini büyüt. Takipçi arttıkça kız açılır: bikini, iç çamaşırı, kostüm, üstsüz; CarmenFans aboneliği, hediye özel içerik ve özel mesaj.',
      feat: [['💗', 'Dokun', 'Her dokunuş beğeni; hızlı dokun, ısı barı dolsun, 🔥 Viral! modunda dokunuş ×3.'],
        ['🏭', 'Ekip', 'Selfie, fotoğrafçı, makyöz, video ekibi, stüdyo, canlı yayın, viral ağ; sen yokken de beğeni üretirler.'],
        ['🔓', 'Kademeler', '1 bin takipçide bikini, 10 bin\'de iç çamaşırı + Fans aboneliği, 100 bin\'de kostüm + hediye içerik, 1 milyonda üstsüz + 💬 özel mesaj.'],
        ['✨', 'Altın kalp', 'Ekranda süzülen altın kalbi yakala: 30 saniye üretim ×7.'],
        ['👩', 'Kadro', 'CarmenFans kızlarından altı kişilik ajans; her birinin kendi takipçi kademeleri.'],
        ['📈', 'Yeni Platform', '10 milyon beğeniden sonra taşın, 💎 Elmas kazan; kadro ve açtığın içerikler kalır.']],
      nav: [['💗', 'Dokun', '#/station/ajans/oyna', { fncTab: '' }], ['🏭', 'Ekip', '#/station/ajans/oyna', { fncTab: 'ekip' }], ['🔓', 'İçerik', '#/station/ajans/oyna', { fncTab: 'icerik' }], ['👩', 'Kadro', '#/station/ajans/oyna', { fncTab: 'kadro' }], ['🎮', 'Station', '#/station']],
      st: () => fncSt(), ach: s => FNC_ACH.map(a => [a[1], a[2], a[3], a[4](s)]), play: s => s.play || 0, view: fncView },
    { id: 'hamam', soon: 1, ic: '🧖', n: 'Hamam & Sauna', dev: 'Carmen Games', date: 'Yakında', col: ['#8d6e63', '#ffcc80'], tags: ['Tycoon', 'Buhar', '18+'], d: 'Kurna, kese, buhar odası; köpüğün içinde zamanla büyüyen bir hamam.' }];
  const cstGame = id => CST_GAMES.find(g => g.id === id);
  const cstHrs = ms => ms >= 36e5 ? `${(ms / 36e5).toFixed(1)} saat` : `${Math.round(ms / 6e4)} dk`;
  const cstCover = (g, big) => `<div class="cst-cover${big ? ' big' : ''}" style="--c1:${g.col[0]};--c2:${g.col[1]}"><span>${g.ic}</span><b>${esc(g.n)}</b>${g.soon ? '<em>Yakında</em>' : ''}</div>`;
  const CST_CSS = `<style>
    .ws-cst{--cst-bg:#1b2838;--cst-card:#16202d;--cst-line:#2a475e;--cst-acc:#66c0f4;--cst-txt:#c7d5e0;--cst-mute:#8f98a0;background:var(--cst-bg);color:var(--cst-txt);min-height:100%}
    html:not([data-theme="dark"]) .ws-cst{--cst-bg:#eef3f8;--cst-card:#fff;--cst-line:#c9d6e3;--cst-acc:#1a73b8;--cst-txt:#1b2838;--cst-mute:#5c6b7a}
    .cst{padding:12px 16px 90px;max-width:960px;margin:0 auto}.cst a{color:var(--cst-acc)}.cst h2{font-size:1.05rem;margin:18px 0 10px;text-transform:uppercase;letter-spacing:.06em;color:var(--cst-mute)}
    .cst-tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px}.cst-tabs a{padding:7px 14px;border-radius:4px;background:var(--cst-card);border:1px solid var(--cst-line);text-decoration:none;color:var(--cst-txt);font-weight:700;font-size:.85rem}.cst-tabs a.on{background:var(--cst-acc);color:#0b1520;border-color:var(--cst-acc)}
    .cst-cover{position:relative;display:flex;flex-direction:column;justify-content:flex-end;gap:2px;aspect-ratio:16/9;padding:10px;border-radius:6px;background:linear-gradient(135deg,var(--c1),var(--c2));color:#fff;overflow:hidden;text-shadow:0 1px 4px rgba(0,0,0,.5)}
    .cst-cover span{position:absolute;top:8px;right:12px;font-size:2.6rem}.cst-cover.big span{font-size:4.5rem}.cst-cover b{font-size:1rem;line-height:1.2}.cst-cover.big b{font-size:1.6rem}.cst-cover em{position:absolute;top:8px;left:8px;font-style:normal;font-size:.7rem;padding:2px 8px;border-radius:3px;background:rgba(0,0,0,.55)}
    .cst-hero{display:grid;grid-template-columns:2fr 1fr;gap:12px;padding:12px;border-radius:8px;background:var(--cst-card);border:1px solid var(--cst-line);text-decoration:none;color:inherit}.cst-hero p{margin:6px 0;font-size:.88rem;line-height:1.45}
    .cst-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px}.cst-card{display:flex;flex-direction:column;gap:6px;padding:8px;border-radius:8px;background:var(--cst-card);border:1px solid var(--cst-line);text-decoration:none;color:inherit}
    .cst-card small,.cst-mute{color:var(--cst-mute);font-size:.78rem}.cst-tags{display:flex;flex-wrap:wrap;gap:4px}.cst-tags i{font-style:normal;font-size:.7rem;padding:2px 7px;border-radius:3px;background:rgba(102,192,244,.15);color:var(--cst-acc)}
    .cst-btn{display:inline-flex;align-items:center;gap:6px;padding:9px 18px;border-radius:4px;border:0;font:inherit;font-weight:800;cursor:pointer;text-decoration:none;background:linear-gradient(90deg,#5c7e10,#75b022);color:#fff}.cst-btn.alt{background:var(--cst-line);color:var(--cst-txt)}
    .cst-feat{display:grid;gap:8px}.cst-feat div{display:flex;gap:10px;padding:10px;border-radius:6px;background:var(--cst-card);border:1px solid var(--cst-line)}.cst-feat span{font-size:1.5rem}.cst-feat p{margin:2px 0 0;font-size:.85rem;color:var(--cst-mute)}
    .cst-ach{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:8px}.cst-ach div{display:flex;gap:10px;align-items:center;padding:8px 10px;border-radius:6px;background:var(--cst-card);border:1px solid var(--cst-line)}.cst-ach .off{opacity:.4;filter:grayscale(1)}.cst-ach span{font-size:1.4rem}.cst-ach small{display:block;color:var(--cst-mute);font-size:.74rem}
    .cst-lib{display:flex;gap:12px;align-items:center;padding:10px;border-radius:8px;background:var(--cst-card);border:1px solid var(--cst-line)}.cst-lib .cst-cover{width:140px;flex:0 0 140px}.cst-lib div{flex:1;min-width:0}
    .cst-prog{height:6px;border-radius:6px;background:var(--cst-line);overflow:hidden;margin:6px 0}.cst-prog i{display:block;height:100%;background:var(--cst-acc)}
    .gdn-root .ws-sec{background:var(--cst-card);border:1px solid var(--cst-line);border-radius:8px;padding:12px;margin:10px 0}.gdn-root h3{margin:0 0 8px}.gdn-root h3 small{font-weight:400;color:var(--cst-mute)}
    .gdn-stats{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:8px 0}.gdn-help{width:34px;height:34px;flex:0 0 34px;border-radius:50%;border:2px solid var(--cst-acc);background:none;color:var(--cst-acc);font:900 1.05rem system-ui;cursor:pointer}
    .gdn-root [data-gt]{display:none}.gdn-t-bahce [data-gt~=bahce],.gdn-t-mahzen [data-gt~=mahzen],.gdn-t-bar [data-gt~=bar],.gdn-t-gelisim [data-gt~=gelisim],.gdn-t-salon [data-gt~=salon],.gdn-t-personel [data-gt~=personel],.gdn-t-tikla [data-gt~=tikla],.gdn-t-ekip [data-gt~=ekip],.gdn-t-icerik [data-gt~=icerik],.gdn-t-kadro [data-gt~=kadro]{display:block}
    .fnc-stage{position:relative;max-width:420px;margin:0 auto;aspect-ratio:3/4;border-radius:14px;overflow:hidden;cursor:pointer;user-select:none;-webkit-user-select:none;touch-action:manipulation;background:linear-gradient(135deg,#ff4081,#7c4dff);box-shadow:0 8px 30px rgba(255,64,129,.35)}
    .fnc-stage img{width:100%;height:100%;object-fit:cover;pointer-events:none}.fnc-stage.hit{animation:fncHit .18s ease-out}@keyframes fncHit{50%{transform:scale(.97)}}
    .fnc-tag,.fnc-name{position:absolute;left:10px;padding:4px 10px;border-radius:999px;background:rgba(0,0,0,.55);color:#fff;font-weight:800;font-size:.85rem}.fnc-tag{top:10px}.fnc-name{bottom:10px}
    .fnc-pop{position:absolute;transform:translate(-50%,-50%);color:#fff;font-weight:900;text-shadow:0 2px 6px rgba(0,0,0,.6);pointer-events:none;animation:fncPop .9s ease-out forwards}@keyframes fncPop{to{transform:translate(-50%,-180%);opacity:0}}
    .fnc-gold{position:absolute;z-index:2;border:0;background:none;font-size:2rem;cursor:pointer;animation:fncGold 1.6s ease-in-out infinite;filter:drop-shadow(0 0 8px gold)}@keyframes fncGold{50%{transform:translateY(-12px) scale(1.15)}}
    .fnc-info{display:flex;justify-content:center;flex-wrap:wrap;gap:14px;margin:10px 0 6px}.fnc-heat{position:relative;height:16px;border-radius:999px;background:rgba(127,127,127,.25);overflow:hidden;max-width:420px;margin:0 auto}
    .fnc-heat i{display:block;height:100%;background:linear-gradient(90deg,#ffb347,#ff5277,#ff1744);transition:width .3s}.fnc-heat small{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:.7rem;font-weight:800;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.6)}
    .fnc-next{max-width:420px;margin:10px auto 0}.fnc-desc{text-align:center}.fnc-lock{opacity:.55}
    .sheet.gdn-sheet{background:#1b2838;color:#c7d5e0;border-top:2px solid #66c0f4}.gdn-sheet a{color:#66c0f4}.gdn-sheet b,.gdn-sheet h2,.gdn-sheet th{color:#fff}
    html:not([data-theme="dark"]) .sheet.gdn-sheet{background:#fff;color:#1b2838;border-top-color:#1a73b8}html:not([data-theme="dark"]) .gdn-sheet a{color:#1a73b8}html:not([data-theme="dark"]) :is(.gdn-sheet b,.gdn-sheet h2,.gdn-sheet th){color:#0b1520}
    .gdn-guide{max-height:75vh;overflow-y:auto;line-height:1.5}.gdn-guide h2{margin:0 0 8px}.gdn-guide table{width:100%;border-collapse:collapse;margin:8px 0;font-size:.85rem}.gdn-guide td,.gdn-guide th{padding:5px 6px;border-bottom:1px solid rgba(127,127,127,.25);text-align:left;vertical-align:top}.gdn-stats span,.gdn-ess span{padding:6px 12px;border-radius:999px;background:rgba(102,192,244,.12)}
    .gdn-ban{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:10px 12px;border-radius:8px;margin:8px 0;background:linear-gradient(90deg,rgba(117,176,34,.25),rgba(102,192,244,.15))}.gdn-ban.ev{background:linear-gradient(90deg,rgba(255,122,89,.3),rgba(255,82,119,.2))}.gdn-ban .btn{margin-left:auto}
    .gdn-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin-bottom:8px}.gdn-plot{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;padding:12px 8px;border-radius:10px;border:2px solid var(--cst-line);text-align:center}
    .gdn-plot.gold{border-color:#f5b700;box-shadow:0 0 12px rgba(245,183,0,.4)}.gdn-plot.empty{border-style:dashed;justify-content:center}.gdn-plot .sp-sel{max-width:100%}.gdn-pot{font-size:2rem}
    .gdn-plot small{font-size:.72rem;opacity:.85}.gdn-bar{width:100%;height:8px;border-radius:8px;background:rgba(127,127,127,.25);overflow:hidden}.gdn-bar i{display:block;height:100%;background:linear-gradient(90deg,#7bd389,#ffb347,#ff5277)}
    .gdn-btns{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.gdn-x{position:absolute;top:6px;right:8px;background:none;border:0;color:inherit;opacity:.5;cursor:pointer}
    .gdn-ess{display:flex;flex-wrap:wrap;gap:8px}.gdn-ric{font-size:1.5rem;flex:0 0 auto}.gdn-rec.off{opacity:.5}.gdn-root .btn[disabled]{opacity:.45}.gdn-mix{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
    @media (max-width:640px){.cst-hero{grid-template-columns:1fr}.cst-lib{flex-wrap:wrap}.cst-lib .cst-cover{width:100%;flex-basis:100%}}
  </style>`;
  function renderStation(id, extra) {
    const st = cstSt(), tabs = cur => `<nav class="cst-tabs">${[['', '🛒 Mağaza'], ['kutuphane', '📚 Kütüphane'], ['istek', '♡ İstek listesi']].map(([k, l]) => `<a href="#/station${k ? '/' + k : ''}" class="${cur === k ? 'on' : ''}">${l}</a>`).join('')}</nav>`;
    const page = (url, body, back) => { view.innerHTML = CST_CSS + wsPage('cst', 'Carmen<i>Station</i>', 'carmenstation.com' + url, back || '#/booble', `<div class="cst">${body}</div>`); };
    const card = g => `<a class="cst-card" href="#/station/${g.id}">${cstCover(g)}<b>${esc(g.n)}</b><small>${esc(g.dev)} · ${esc(g.date)}</small><div class="cst-tags">${g.tags.map(t => `<i>${esc(t)}</i>`).join('')}</div><small>${g.soon ? (st.wish.includes(g.id) ? '♥ İstek listende' : '♡ İstek listesine ekle') : st.lib.includes(g.id) ? '✓ Kütüphanende' : 'Ücretsiz oyna'}</small></a>`;
    const wishOn = () => view.querySelectorAll('[data-cwish]').forEach(b => b.onclick = () => { const s = cstSt(), k = b.dataset.cwish; s.wish = s.wish.includes(k) ? s.wish.filter(x => x !== k) : [...s.wish, k]; cstSt(s); render(); });
    const g = id && cstGame(id);
    if (g && extra === 'oyna' && !g.soon) {
      if (!st.lib.includes(g.id)) st.lib.push(g.id); st.last[g.id] = Date.now(); cstSt(st);
      const out = g.view();
      page(`/${g.id}/oyna`, `<div class="cst-play"><a href="#/station/${g.id}">‹ ${esc(g.n)}</a></div>${out.h}`, '#/station/' + g.id);
      return out.on && out.on();
    }
    if (g) {
      const s = g.soon ? null : g.st(), ach = s ? g.ach(s) : [], got = ach.filter(a => a[3]).length, own = st.lib.includes(g.id);
      page('/' + g.id, `${tabs('-')}${cstCover(g, true)}<h1>${g.ic} ${esc(g.n)}</h1><p class="cst-mute">${esc(g.dev)} · ${esc(g.date)}</p><div class="cst-tags">${g.tags.map(t => `<i>${esc(t)}</i>`).join('')}</div><p>${esc(g.d)}</p>
        <p>${g.soon ? `<button type="button" class="cst-btn alt" data-cwish="${g.id}">${st.wish.includes(g.id) ? '♥ İstek listende' : '♡ İstek listesine ekle'}</button>` : `<a class="cst-btn" href="#/station/${g.id}/oyna">${own ? '▶ Oyna' : '➕ Ücretsiz oyna'}</a>${own ? ` <span class="cst-mute">⏱️ ${cstHrs(g.play(s))} oynandı · 🏆 ${got}/${ach.length}</span>` : ''}`}</p>
        ${g.feat ? `<h2>Özellikler</h2><div class="cst-feat">${g.feat.map(f => `<div><span>${f[0]}</span><span><b>${esc(f[1])}</b><p>${esc(f[2])}</p></span></div>`).join('')}</div>` : ''}
        ${ach.length ? `<h2>Başarımlar · ${got}/${ach.length}</h2><div class="cst-ach">${ach.map(a => `<div class="${a[3] ? '' : 'off'}"><span>${a[0]}</span><span><b>${esc(a[1])}</b><small>${esc(a[2])}</small></span></div>`).join('')}</div>` : ''}`, '#/station');
      return wishOn();
    }
    if (id === 'kutuphane') {
      const L = CST_GAMES.filter(x => st.lib.includes(x.id) && !x.soon);
      page('/kutuphane', `${tabs('kutuphane')}${L.length ? L.map(x => { const s = x.st(), a = x.ach(s), got = a.filter(y => y[3]).length;
        return `<div class="cst-lib">${cstCover(x)}<div><b>${esc(x.n)}</b><div class="cst-mute">⏱️ ${cstHrs(x.play(s))} · son oynama ${st.last[x.id] ? new Date(st.last[x.id]).toLocaleDateString('tr-TR') : '-'}</div><div class="cst-prog"><i style="width:${Math.round(got / a.length * 100)}%"></i></div><small class="cst-mute">🏆 ${got}/${a.length} başarım</small></div><a class="cst-btn" href="#/station/${x.id}/oyna">▶ Oyna</a></div>`; }).join('')
        : '<p class="cst-mute">Kütüphanen boş. Mağazadan ücretsiz bir oyun ekle.</p>'}`, '#/station');
      return;
    }
    if (id === 'istek') {
      const L = CST_GAMES.filter(x => st.wish.includes(x.id));
      page('/istek', `${tabs('istek')}${L.length ? `<div class="cst-grid">${L.map(card).join('')}</div>` : '<p class="cst-mute">İstek listen boş. Yakında gelecek oyunlarda ♡ ile ekle.</p>'}`, '#/station');
      return;
    }
    const top = CST_GAMES.find(x => !x.soon);
    page('', `${tabs('')}<h2>Öne çıkan</h2><a class="cst-hero" href="#/station/${top.id}">${cstCover(top, true)}<div><b>${top.ic} ${esc(top.n)}</b><p>${esc(top.d)}</p><div class="cst-tags">${top.tags.map(t => `<i>${esc(t)}</i>`).join('')}</div><p><span class="cst-btn">Ücretsiz oyna</span></p></div></a>
      <h2>Oyunlar</h2><div class="cst-grid">${CST_GAMES.filter(x => !x.soon).map(card).join('')}</div>
      <h2>Yakında</h2><div class="cst-grid">${CST_GAMES.filter(x => x.soon).map(card).join('')}</div>`);
  }

  const SP_PAGES = {
    carmen: {
      mesaj: ['💬 Mesajlar', () => skInbox('carmen')],
      yorum: ['⭐ Yorumlar', () => {
        const all = cmAll(), my = cmMyRev(), mine = Object.entries(my).flatMap(([rid, l]) => l.map((x, i) => ({ ...x, rid, i, c: all.find(c => spRid(c) === rid) }))).filter(x => x.c), st = ui.spStar || 5, top = all.slice().sort((a, b) => cmAvg(b) - cmAvg(a) || cmVip(b) - cmVip(a)).slice(0, 10);
        return { h: `${spHero('⭐ Müşteri yorumları', `Gerçek deneyimler ve senin notların · ${mine.length} yorumun var`)}
          <section class="ws-sec"><h3>✍️ Yorum yaz</h3><select class="sp-sel" id="spRvC">${spOpts(all, ui.spRvC)}</select>
            <div class="sp-stars">${[1, 2, 3, 4, 5].map(n => `<button type="button" data-st="${n}" class="${n <= st ? 'on' : ''}">★</button>`).join('')}</div>
            <textarea class="sp-ta" id="spRvT" rows="3" placeholder="Nasıldı? Dakik miydi, fotoğraflarına benziyor muydu?">${esc(ui.spRvTxt || '')}</textarea>
            <button type="button" class="btn primary" id="spRvGo">Yorumu yayınla</button></section>
          ${mine.length ? `<section class="ws-sec"><h3>📝 Yorumlarım</h3>${mine.map((x, k) => spRevRow(`${spFirst(x.c)} · ${esc(x.who || 'Anonim')}`, x.s, x.t, `<a href="#/carmen/${esc(x.c.id)}">ilanı aç ›</a>`, k)).join('')}</section>` : ''}
          <section class="ws-sec"><h3>🏆 En yüksek puanlılar</h3><div class="ws-list">${top.map(c => `<a class="ws-row" href="#/carmen/${esc(c.id)}">${avatar(c, 46)}<span class="ws-rin"><b>${spFirst(c)} ${cmVerified(c) ? '<i class="sp-tick">✔</i>' : ''} · ${cmAvg(c).toFixed(1)} ★</b><small>“${esc(cmRevs(c)[0].t)}”</small></span><i class="ws-go">›</i></a>`).join('')}</div></section>`,
          on: () => {
            $('#spRvC').onchange = e => { ui.spRvC = e.target.value; };
            $('#spRvT').oninput = e => { ui.spRvTxt = e.target.value; };
            view.querySelectorAll('[data-st]').forEach(b => b.onclick = () => { ui.spStar = +b.dataset.st; spRedo(); });
            view.querySelectorAll('[data-rvdel]').forEach(b => b.onclick = () => { const x = mine[+b.dataset.rvdel], m = cmMyRev(); (m[x.rid] || []).splice(x.i, 1); cmMyRev(m); spRedo(); });
            $('#spRvGo').onclick = () => {
              const t = (ui.spRvTxt || '').trim(), c = cmFind(ui.spRvC || (all[0] || {}).id);
              if (!t || !c) return notify('Önce birkaç kelime yaz', '✍️');
              const m = cmMyRev(); (m[spRid(c)] = m[spRid(c)] || []).push({ who: S().user.name || 'Anonim', s: st, t }); cmMyRev(m); ui.spRvTxt = ''; notify('Yorumun yayında', '⭐'); spRedo();
            };
          } };
      }],
      kars: ['📊 Karşılaştır', () => {
        const all = cmAll(), ids = ui.spCmp || all.slice(0, 2).map(c => c.id), cs = ids.map(cmFind).filter(Boolean);
        const row = (l, f) => `<tr><th>${l}</th>${cs.map(c => `<td>${f(c)}</td>`).join('')}</tr>`, bd = c => Object.fromEntries(cmBody(c).map(([, k, x]) => [k, x]));
        return { h: `${spHero('📊 Karşılaştır', 'İki ya da üç ilanı yan yana koy, farkı tek bakışta gör')}
          <section class="ws-sec sp-cmpsel">${[0, 1, 2].map(i => `<select class="sp-sel" data-cmp="${i}"><option value="">${i === 2 ? '+ Üçüncü ilan (isteğe bağlı)' : 'İlan seç'}</option>${spOpts(all, ids[i])}</select>`).join('')}</section>
          ${cs.length ? `<div class="sp-tblw"><table class="sp-tbl"><tr><th></th>${cs.map(c => `<td><a href="#/carmen/${esc(c.id)}">${avatar(c, 52)}<b>${spFirst(c)}</b></a></td>`).join('')}</tr>
            ${row('🎂 Yaş', c => esc(c.age || '?'))}${row('📍 Şehir', c => esc(c.city || 'Gizli'))}${row('📏 Boy', c => esc(bd(c).Boy || '?'))}${row('⚖️ Kilo', c => esc(bd(c).Kilo || '?'))}
            ${row('🍒 Göğüs', c => esc(bd(c)['Göğüs'] || '?'))}${row('🍑 Kalça', c => esc(bd(c)['Kalça'] || '?'))}${row('💇‍♀️ Saç', c => esc(bd(c)['Saç'] || '?'))}
            ${row('⭐ Puan', c => cmAvg(c).toFixed(1))}${row('👑 VIP', c => cmVip(c) ? '✔' : '–')}${row('✅ Doğrulanmış', c => cmVerified(c) ? '✔' : '–')}
            ${row('🛡️ Kondom', c => cmProt(c).need ? 'Şart' : 'İsteğe bağlı')}${row('🏷️ Ajans', c => `${cmAgency(c).ic} ${esc(cmAgency(c).n)}`)}${row('● Durum', c => cmOnline(c) ? 'Çevrimiçi' : 'Çevrimdışı')}</table></div>` : '<div class="cm-empty">İlan seç</div>'}`,
          on: () => view.querySelectorAll('[data-cmp]').forEach(s => s.onchange = () => { const a = [...ids]; a[+s.dataset.cmp] = s.value; ui.spCmp = a.filter(Boolean); spRedo(); }) };
      }],
      ajans: ['🏷️ Ajanslar', () => {
        const all = cmAll();
        return `${spHero('🏷️ Ajanslar', 'Her ajansın kendi kuralı, kendi indirimi')}
          ${SP_AG.map(a => { const cs = all.filter(c => cmAgency(c) === a); return `<section class="ws-sec sp-ag sp-ag-${a.k}"><h3>${a.ic} ${esc(a.n)} <small>· ${cs.length} ilan${a.off ? ` · %${a.off} ilk seans indirimi` : ''}</small></h3><p>${esc(a.d)}</p>
            <div class="sp-avs">${cs.slice(0, 8).map(c => `<a href="#/carmen/${esc(c.id)}" title="${esc(c.name)}">${avatar(c, 48)}<small>${spFirst(c)}</small></a>`).join('')}</div></section>`; }).join('')}`;
      }]
    },
    gothic: {
      mesaj: ['💬 Mesajlar', () => skInbox('gothic')],
      ay: ['🌕 Bu gece', () => {
        const m = spMoon(), all = gtAll(), key = 'ay' + spDay(), n = m.i === 4 ? 8 : 4;
        const cs = all.slice().sort((a, b) => cmNum(a, key, 997) - cmNum(b, key, 997)).slice(0, n), hidden = m.i === 0;
        return { h: `<div class="sp-hero sp-moonhero"><div class="sp-moon">${m.ic}</div><h1>${m.n}</h1><p>${m.i === 4 ? 'Dolunay gecesi: bütün kızlar uyanık, özel ilanlar açık' : hidden ? 'Yeni ay: yüzler gölgede; dokun ve kim olduğunu gör' : `Ayın ${Math.round(m.a)}. günü · dolunaya ${Math.round((14.77 - m.a + 29.53) % 29.53)} gün`}</p></div>
          <section class="ws-sec"><h3>${m.i === 4 ? '🌕 Dolunay kızları' : hidden ? '🌑 Gölgedekiler' : `${m.ic} Bu gecenin ilanları`}</h3><div class="sp-gtgrid">${cs.map(c => `<a class="sp-gtc${hidden && !(ui.spSeen || {})[c.id] ? ' hid' : ''}" href="#/gothic/${esc(c.id)}" data-gtid="${esc(c.id)}">${c.photo ? `<img src="${esc(c.photo)}" alt="" loading="lazy" onerror="this.remove()">` : ''}<b>${spFirst(c)}</b><small>${esc(gtType(c).ic)} ${esc(gtType(c).name)}</small></a>`).join('')}</div></section>`,
          on: () => view.querySelectorAll('.sp-gtc.hid').forEach(a => a.onclick = e => { e.preventDefault(); ui.spSeen = { ...(ui.spSeen || {}), [a.dataset.gtid]: 1 }; a.classList.remove('hid'); a.onclick = null; }) };
      }],
      rituel: ['🕯️ Ritüel', () => {
        const all = gtAll(), r = ui.spRit = ui.spRit || { mum: 0, ick: 0, kos: 0, c: (all[0] || {}).id };
        const grp = (k, t) => `<h3>${t}</h3><div class="sp-pick">${SP_RIT[k].map((x, i) => `<button type="button" data-rk="${k}" data-ri="${i}" class="${r[k] === i ? 'on' : ''}">${x[0]} ${esc(x[1])}</button>`).join('')}</div>`;
        return { h: `${spHero('🕯️ Ritüel kur', 'Mumu yak, kadehi doldur, kostümü seç; sohbet o temayla açılır')}
          <section class="ws-sec">${grp('mum', '🕯️ Mum')}${grp('ick', '🍷 Kadeh')}${grp('kos', '🖤 Kostüm')}<h3>🦇 Kiminle?</h3><select class="sp-sel" id="spRitC">${spOpts(all, r.c)}</select>
            <button type="button" class="btn primary" id="spRitGo">🩸 Ritüeli başlat</button></section>`,
          on: () => {
            view.querySelectorAll('[data-rk]').forEach(b => b.onclick = () => { r[b.dataset.rk] = +b.dataset.ri; spRedo(); });
            $('#spRitC').onchange = e => { r.c = e.target.value; };
            $('#spRitGo').onclick = () => { const c = gtFind(r.c); if (!c) return; const m = SP_RIT.mum[r.mum], k = SP_RIT.ick[r.ick], o = SP_RIT.kos[r.kos]; sfx('match');
              cmChat(c, 'Gothic', `${m[0]} ${m[1]} yandı, ${m[2]} için… ${k[0]} ${k[1]} kadehlerde, üstümde ${o[1].toLocaleLowerCase('tr')} var ${o[0]} Ritüel başladı. Yaklaş 🦇`, true); };
          } };
      }]
    },
    meisove: {
      mevsim: ['🍃 Mevsim', () => {
        const all = msAll(), mo = new Date().getMonth(), fr = SP_FRUIT[mo], vit = all.slice().sort((a, b) => cmNum(a, 'mv' + mo, 991) - cmNum(b, 'mv' + mo, 991)).slice(0, 6), fresh = all.filter(msFresh);
        const tile = c => `<a class="sp-mstile" href="#/meisove/${esc(c.id)}">${avatar(c, 64)}<b>${spFirst(c)}</b><small>${esc(msType(c).ic)} ${esc(msType(c).name)}</small></a>`;
        return { h: `${spHero(`${fr.split(' ')[0]} ${fr.split(' ').slice(1).join(' ')} mevsimi`, 'Vitrin her ay değişir; taze gelenler 24 saat rozetli')}
          <section class="ws-sec"><h3>🧺 Bu ayın vitrini</h3><div class="sp-msrow">${vit.map(tile).join('')}</div></section>
          <section class="ws-sec"><h3>🆕 Taze teslim · bugün katılanlar</h3>${fresh.length ? `<div class="sp-msrow">${fresh.map(tile).join('')}</div>` : '<p class="cm-mute">Bugün yeni meyve yok, yarın tekrar bak 🍃</p>'}</section>
          <section class="ws-sec"><h3>🍹 Meyve tipleri</h3><div class="sp-pick">${MS_TYPES.map(t => `<button type="button" data-mst="${esc(t.id)}">${t.ic} ${esc(t.name)} · ${all.filter(c => msType(c).id === t.id).length}</button>`).join('')}</div></section>`,
          on: () => view.querySelectorAll('[data-mst]').forEach(b => b.onclick = () => { ui.msT = b.dataset.mst; location.hash = '#/meisove'; }) };
      }],
      sepet: ['🧺 Sepet', () => {
        const cs = (spSt().bask || []).map(msFind).filter(Boolean);
        return { h: `${spHero('🧺 Sepetin', 'En fazla 4 meyve; ikiden fazlasıyla grup sohbeti açılır')}
          <section class="ws-sec">${cs.length ? `<div class="ws-list">${cs.map(c => `<div class="ws-row">${avatar(c, 46)}<span class="ws-rin"><b>${spFirst(c)}</b><small>${esc(msType(c).ic)} ${esc(msType(c).name)}</small></span><button type="button" class="btn ghost sm" data-bkdel="${esc(c.id)}">Çıkar</button></div>`).join('')}</div>
            <button type="button" class="btn primary" id="spBkGo" style="margin-top:12px">${cs.length > 1 ? `🍓 ${cs.length} kızla grup sohbeti başlat` : '🍓 Profiline git'}</button>` : '<div class="cm-empty">Sepet boş<br><small>Vitrindeki kartlarda 🧺 ile ekle</small></div>'}</section>`,
          on: () => {
            view.querySelectorAll('[data-bkdel]').forEach(b => b.onclick = () => { spSet(s => { s.bask = (s.bask || []).filter(x => x !== b.dataset.bkdel); }); spRedo(); });
            const go = $('#spBkGo'); if (!go) return;
            go.onclick = () => {
              if (cs.length === 1) { location.hash = '#/meisove/' + cs[0].id; return; }
              const ms = cs.map(c => cmAdopt(c)), now = Date.now(), t = { id: Store.uid(), group: true, members: ms.map(m => m.id), title: '🧺 ' + ms.map(m => m.name.split(' ')[0]).join(' & '), created: now, opened: 0 };
              threads().push(t);
              msgsOf(t).push({ id: Store.uid(), from: 'her', who: ms[0].id, ts: now, text: `Sepetinde ${ms.length} meyve var 🧺 ${ms.slice(1).map(m => m.name.split(' ')[0]).join(' ve ')} da burada… hangimizi önce tadacaksın? 🍓` });
              save(); spSet(s => { s.bask = []; }); sfx('match'); location.hash = '#/chat/' + t.id;
            };
          } };
      }]
    },
    is: {
      mulakat: ['🎤 Mülakat', () => {
        const j = spSt().job || { lvl: -1, cv: [] }, done = j.day === spDay(), qs = cmPicks({ id: 'jq' }, 'q' + spDay(), SP_JQ, 3), a = ui.spJa || [], next = SP_JL[Math.min(3, j.lvl + 1)];
        if (done) return `${spHero('🎤 Bugünkü mülakat bitti', `Şu anki unvanın: ${j.lvl >= 0 ? SP_JL[j.lvl][0] + ' ' + SP_JL[j.lvl][1] : 'yok'} · yarın yeni sorular`)}<section class="ws-sec"><a class="btn primary" href="#/is/x-cv">📄 CV'ne bak</a> <a class="btn ghost" href="#/is/ofis">🏢 Ofis ilanları</a></section>`;
        return { h: `${spHero(`🎤 ${next[0]} ${next[1]} mülakatı`, `3 soru · iyi cevaplar terfi ve ${next[2].toLocaleString('tr-TR')}₺ maaş getirir`)}
          ${qs.map(([q, ops], i) => `<section class="ws-sec"><h3>${i + 1}. ${esc(q)}</h3><div class="sp-pick col">${ops.map(([t, p], k) => `<button type="button" data-jq="${i}" data-ja="${k}" class="${a[i] === k ? 'on' : ''}">${esc(t)}</button>`).join('')}</div></section>`).join('')}
          <section class="ws-sec"><button type="button" class="btn primary" id="spJbGo"${a.filter(x => x != null).length < 3 ? ' disabled' : ''}>📨 Cevapları gönder</button></section>`,
          on: () => {
            view.querySelectorAll('[data-jq]').forEach(b => b.onclick = () => { const x = [...a]; x[+b.dataset.jq] = +b.dataset.ja; ui.spJa = x; spRedo(); });
            const go = $('#spJbGo'); if (go) go.onclick = () => {
              const sc = qs.reduce((t, [, ops], i) => t + ops[a[i]][1], 0), ok = sc >= 6;
              spSet(s => { const jj = s.job = s.job || { lvl: -1, cv: [] }; jj.day = spDay(); if (ok) { jj.lvl = Math.min(3, jj.lvl + 1); jj.cv.unshift({ t: SP_JL[jj.lvl][1], at: Date.now(), sc }); } else jj.cv.unshift({ t: 'Ret', at: Date.now(), sc }); });
              ui.spJa = [];
              if (ok) { bankAdd(next[2], `💼 CarmenJobs · ${next[1]} maaşı`, true); sfx('match'); notify(`Tebrikler! Artık ${next[1]}sin · +${next[2].toLocaleString('tr-TR')}₺`, next[0]); }
              else notify(`Puanın ${sc}/9 · bu sefer olmadı, yarın tekrar dene`, '📭');
              spRedo();
            };
          } };
      }],
      cv: ['📄 CV', () => {
        const j = spSt().job || { lvl: -1, cv: [] }, sh = jbShift(), earned = (S().user.bank || []).filter(b => /CarmenJobs/.test(b.label || '')).reduce((t, b) => t + b.amt, 0);
        return `${spHero(`📄 ${esc(S().user.name || 'Sen')}`, j.lvl >= 0 ? `${SP_JL[j.lvl][0]} ${SP_JL[j.lvl][1]} · CarmenJobs` : 'Henüz unvan yok · ilk mülakatına gir')}
          <section class="ws-sec"><h3>📈 Kariyer basamakları</h3><div class="sp-steps">${SP_JL.map((l, i) => `<div class="${i <= j.lvl ? 'on' : ''}"><b>${l[0]}</b><small>${l[1]}</small><i>${l[2].toLocaleString('tr-TR')}₺</i></div>`).join('')}</div>
            <p class="cm-mute">${j.lvl >= 2 ? '🔓 Müdür odası ve toplantı salonu buluşmaları senin.' : j.lvl >= 0 ? '🔒 Müdür olunca kapalı kapı toplantıları açılır.' : ''}${j.lvl === 3 ? ' 👑 Patron koltuğu senin: bütün ofis seni dinliyor.' : ''}</p></section>
          <section class="ws-sec"><h3>🕘 Mesai</h3><p>${sh === 'on' ? '🟢 Mesai saati (09–18): ofis ilanları masasında' : sh === 'after' ? '🌆 Mesai bitti (18–22): 18:30 buluşmaları için en iyi saat' : '🌙 Ofis kapalı: hafta sonu ya da gece'}</p></section>
          <section class="ws-sec"><h3>🗂️ Geçmiş</h3>${j.cv.length ? `<div class="ws-list">${j.cv.slice(0, 12).map(x => `<div class="ws-row"><span class="ws-rin"><b>${x.t === 'Ret' ? '📭 Mülakat · olumsuz' : `✅ ${esc(x.t)} oldun`}</b><small>${new Date(x.at).toLocaleDateString('tr-TR')} · puan ${x.sc}/9</small></span></div>`).join('')}</div>` : '<p class="cm-mute">Henüz mülakat yok.</p>'}
            <p class="cm-mute">💰 CarmenJobs'tan toplam kazanç: <b>${earned.toLocaleString('tr-TR')}₺</b></p></section>`;
      }]
    },
    okul: {
      program: ['📅 Program', () => {
        const now = scNow(), dip = {};
        spThr('CarmenSchool').forEach(t => { const c = byId(t.charId); if (c) { const f = scFac(c); dip[f.k] = (dip[f.k] || 0) + 1; } });
        return `${spHero('📅 Haftalık ders programı', `${now ? `Şu an: ${now.ic} ${esc(now.n)}` : 'Şu an ders yok · kampüs serbest'}${scExam() ? ' · 📝 Sınav haftası!' : ''}`)}
          <div class="sp-tblw"><table class="sp-tbl sp-prog"><tr><th></th>${SP_DAYS.map(d => `<th>${d}</th>`).join('')}</tr>${SP_SLOTS.map((h, s) => `<tr><th>${hh2(h)}</th>${SP_DAYS.map((_, d) => { const f = scLesson(d, s); return `<td class="${now === f && new Date().getDay() - 1 === d ? 'on' : ''}">${f.ic}<small>${esc(f.n.replace(/ Fakültesi$/, ''))}</small></td>`; }).join('')}</tr>`).join('')}</table></div>
          ${scExam() ? '<section class="ws-sec sp-exam"><h3>📝 Sınav haftası</h3><p>Kütüphane gece yarısına kadar açık, herkes stresli. Sohbetlerde "ders çalışalım mı?" teklifleri daha çok.</p></section>' : ''}
          <section class="ws-sec"><h3>🎓 Diplomalar</h3><p class="cm-mute">Bir fakülteden 3 buluşma = diploma</p><div class="sp-dips">${SC_FAC.map(f => `<div class="${(dip[f.k] || 0) >= 3 ? 'on' : ''}"><b>${f.ic}</b><small>${esc(f.n)}</small><i>${Math.min(3, dip[f.k] || 0)}/3</i></div>`).join('')}</div></section>`;
      }],
      kulup: ['🎭 Kulüpler', () => {
        const all = cmAll();
        return { h: `${spHero('🎭 Kulüpler', 'Ders bitince kampüsün asıl hayatı başlar; bir kulübe katıl, üyelerle buluş')}
          ${SP_CLUB.map(k => { const ms = all.slice().sort((a, b) => cmNum(a, 'kl' + k.k, 997) - cmNum(b, 'kl' + k.k, 997)).slice(0, 4);
            return `<section class="ws-sec sp-club"><h3>${k.ic} ${esc(k.n)} <small>· 📍 ${esc(k.room)}</small></h3><p>${esc(k.hint)}</p>
              <div class="sp-avs">${ms.map(c => `<button type="button" data-club="${k.k}" data-cid="${esc(c.id)}">${avatar(c, 48)}<small>${spFirst(c)}</small></button>`).join('')}</div></section>`; }).join('')}`,
          on: () => view.querySelectorAll('[data-club]').forEach(b => b.onclick = () => { const k = SP_CLUB.find(x => x.k === b.dataset.club), c = cmFind(b.dataset.cid); if (k && c) scStart(c, { k: 'club-' + k.k, ic: k.ic, n: k.room, hint: `${k.n} · ${k.hint}`, fx: [], ev: [] }); }) };
      }]
    },
    impact: {
      dilek: ['🌠 Dilek', () => {
        const g = giGems(), ps = (giMod().characters || []).filter(giInfo), res = ui.spGiRes || [];
        return { h: `<div class="sp-hero sp-gihero"><h1>🌠 Yıldız Dileği</h1><p>💎 <b>${g.gems.toLocaleString('tr-TR')}</b> Yıldız Taşı · her gün +160 · 5★ garantisine ${90 - g.pity} dilek</p>
            <div class="sp-gibtn"><button type="button" class="btn" data-wish="1"${g.gems < 160 ? ' disabled' : ''}>1 dilek · 160 💎</button><button type="button" class="btn primary" data-wish="10"${g.gems < 1600 ? ' disabled' : ''}>10 dilek · 1600 💎</button><button type="button" class="btn ghost" id="spGiBuy">💳 1600 💎 · 300₺</button></div></div>
          ${res.length ? `<section class="ws-sec"><h3>✨ Sonuçlar</h3><div class="sp-gires">${res.map(x => x.p ? `<button type="button" class="sp-gi s${x.st}" data-gip="${esc(x.p.key)}"><img src="${esc(x.p.photo)}" alt="" onerror="this.remove()"><b>${'★'.repeat(x.st)}</b><small>${esc(x.p.name)}</small></button>` : `<div class="sp-gi s3"><b>★★★</b><small>${esc(x.w)}</small></div>`).join('')}</div><p class="cm-mute">Karaktere dokun, hikâyesi başlasın</p></section>` : ''}
          <section class="ws-sec"><h3>📜 Koleksiyon · ${Object.keys(g.col).length}/${ps.length}</h3><div class="sp-avs">${ps.map(p => `<span class="${g.col[p.key] ? '' : 'off'}" title="${esc(p.name)}"><img src="${esc(p.photo)}" alt="" onerror="this.remove()"><small>${giStar(p)}★ ${esc(p.name)}${g.col[p.key] > 1 ? ` C${Math.min(6, g.col[p.key] - 1)}` : ''}</small></span>`).join('')}</div></section>`,
          on: () => {
            view.querySelectorAll('[data-wish]').forEach(b => b.onclick = () => {
              const n = +b.dataset.wish, out = [];
              spSet(s => { const gg = s.gi; if (gg.gems < n * 160) return; gg.gems -= n * 160;
                for (let i = 0; i < n; i++) { gg.pity++; const r = Math.random(), five = gg.pity >= 90 || r < .016, four = !five && (r < .13 || (i === n - 1 && n === 10 && !out.some(x => x.p)));
                  const pool = ps.filter(p => giStar(p) === (five ? 5 : 4)), p = (five || four) && pick(pool.length ? pool : ps);
                  if (five) gg.pity = 0;
                  if (p) { gg.col[p.key] = (gg.col[p.key] || 0) + 1; out.push({ p, st: giStar(p) }); } else out.push({ w: pick(SP_GIW) }); } });
              ui.spGiRes = out.sort((a, b) => (b.st || 3) - (a.st || 3)); sfx('match'); spRedo();
            });
            $('#spGiBuy').onclick = () => { if (realPay(300, '✨ CarmenImpact · 1600 Yıldız Taşı')) { spSet(s => { s.gi.gems += 1600; }); spRedo(); } };
            view.querySelectorAll('[data-gip]').forEach(b => b.onclick = () => { const p = ps.find(x => x.key === b.dataset.gip), g2 = p && giInfo(p); if (g2) giGo(p, pick(g2[9]), true); });
          } };
      }],
      bolge: ['🗺️ Bölgeler', () => {
        const ps = (giMod().characters || []).filter(giInfo), g = giGems(), el = g.el || '', regs = [...new Set(ps.map(p => giRegion(giInfo(p))))], els = [...new Set(ps.map(p => giElem(giInfo(p))))];
        return { h: `${spHero('🗺️ Teyvat haritası', 'Bölge bölge karakterler, görev zincirleri ve element uyumu')}
          <section class="ws-sec"><h3>🔮 Senin elementin</h3><div class="sp-pick">${els.map(e => `<button type="button" data-giel="${esc(e)}" class="${el === e ? 'on' : ''}">${esc(e)}</button>`).join('')}</div><p class="cm-mute">Aynı elementteki karakterlerde ⚡ uyum rozeti görünür.</p></section>
          ${regs.map(rg => `<section class="ws-sec sp-region"><h3>🏔️ ${esc(rg)}</h3>${ps.filter(p => giRegion(giInfo(p)) === rg).map(p => { const gi = giInfo(p), steps = gi[9] || [], dn = steps.filter(t => (g.q || {})[t]).length;
            return `<div class="sp-giq"><img src="${esc(p.photo)}" alt="" onerror="this.remove()"><div><b>${gi[1]} ${esc(p.name)} ${giElem(gi) === el ? '<i class="sp-tick">⚡ uyum</i>' : ''}</b><small>${esc(gi[3])} · ${esc(giElem(gi))}</small>
              <div class="sp-qs">${steps.map((t, i) => `<button type="button" data-giq="${esc(p.key)}" data-gt="${esc(t)}" class="${(g.q || {})[t] ? 'on' : ''}">${(g.q || {})[t] ? '✅' : i + 1 + '.'} ${esc(t.replace(/^.*? – /, ''))}</button>`).join('')}</div>
              <small>${dn === steps.length && steps.length ? '🏆 Hikâye tamamlandı' : `Görev ${dn}/${steps.length}`}</small></div></div>`; }).join('')}</section>`).join('')}`,
          on: () => {
            view.querySelectorAll('[data-giel]').forEach(b => b.onclick = () => { spSet(s => { s.gi.el = b.dataset.giel; }); spRedo(); });
            view.querySelectorAll('[data-giq]').forEach(b => b.onclick = () => { const p = ps.find(x => x.key === b.dataset.giq); if (!p) return; spSet(s => { s.gi.q = { ...(s.gi.q || {}), [b.dataset.gt]: 1 }; }); giGo(p, b.dataset.gt); });
          } };
      }]
    },
    gasino: {
      kasa: ['🪙 Kasa', () => {
        const ga = spSt().ga || { chips: 0, won: 0 }, res = ui.spGaRes, bet = ui.spGaBet || 50;
        return { h: `<div class="sp-hero sp-gahero"><h1>🪙 ${ga.chips.toLocaleString('tr-TR')} fiş</h1><p>1 fiş = 1₺ · toplam kazanç ${(ga.won || 0).toLocaleString('tr-TR')} · 👑 VIP için 1.000 kazanç</p>
            <div class="sp-gibtn">${[100, 500, 1000].map(n => `<button type="button" class="btn" data-gabuy="${n}">+${n} fiş</button>`).join('')}</div></div>
          <section class="ws-sec sp-roul"><h3>🎡 Rulet</h3><div class="sp-wheel${res ? ' spun' : ''}">${res ? `<b class="${res.n === 0 ? 'g' : SP_RED.includes(res.n) ? 'r' : 'k'}">${res.n}</b>` : '🎡'}</div>
            ${res ? `<p class="sp-gares">${res.win ? `🎉 Kazandın: +${res.win} fiş` : '💸 Kaybettin'}</p>` : ''}
            <div class="sp-pick">${[10, 50, 100, 250].map(n => `<button type="button" data-gabet="${n}" class="${bet === n ? 'on' : ''}">${n} fiş</button>`).join('')}</div>
            <div class="sp-gibtn"><button type="button" class="btn sp-r" data-gacol="r">🔴 Kırmızı ×2</button><button type="button" class="btn sp-k" data-gacol="k">⚫ Siyah ×2</button><button type="button" class="btn sp-g" data-gacol="g">🟢 Sıfır ×14</button></div>
            ${res && res.bunny ? '<button type="button" class="btn primary" id="spGaBunny">🐰 Bir Bunny masana geldi · sohbet et</button>' : ''}</section>`,
          on: () => {
            view.querySelectorAll('[data-gabuy]').forEach(b => b.onclick = () => { const n = +b.dataset.gabuy; if (realPay(n, `🎰 CarmenGasino · ${n} fiş`)) { spSet(s => { s.ga = s.ga || { chips: 0, won: 0 }; s.ga.chips += n; }); spRedo(); } });
            view.querySelectorAll('[data-gabet]').forEach(b => b.onclick = () => { ui.spGaBet = +b.dataset.gabet; spRedo(); });
            view.querySelectorAll('[data-gacol]').forEach(b => b.onclick = () => {
              if (ga.chips < bet) return notify('Fişin yetmiyor, kasadan al', '🪙');
              const n = Math.floor(Math.random() * 37), col = b.dataset.gacol, hit = col === 'g' ? n === 0 : n !== 0 && (col === 'r') === SP_RED.includes(n), win = hit ? bet * (col === 'g' ? 14 : 2) : 0;
              spSet(s => { s.ga.chips += win - bet; if (win) s.ga.won = (s.ga.won || 0) + win - bet; });
              ui.spGaRes = { n, win, bunny: win >= 200 || (hit && col === 'g') }; sfx(win ? 'match' : 'send'); spRedo();
            });
            const bn = $('#spGaBunny'); if (bn) bn.onclick = () => { const x = pick(gaTonight()); ui.spGaRes = null; if (x) gaGo(x.c, pick(gaTitles()), true); };
          } };
      }],
      vip: ['👑 VIP', () => {
        const ga = spSt().ga || { chips: 0, won: 0 }, open = (ga.won || 0) >= 1000, vs = cmAll().filter(cmVip).slice(0, 8), sh = gaShift(), night = gaTonight(), cr = night[new Date().getHours() % Math.max(1, night.length)];
        return { h: `${spHero('👑 VIP Salonu', open ? 'Kadife perde açıldı: yüksek masalar ve VIP Bunny\'ler' : `Kapıda güvenlik var: ${(1000 - (ga.won || 0)).toLocaleString('tr-TR')} fiş daha kazan`)}
          <section class="ws-sec"><h3>${sh[0]} ${sh[1]}</h3>${cr ? `<div class="ws-row">${avatar(cr.c, 46)}<span class="ws-rin"><b>🃏 Krupiye: ${spFirst(cr.c)}</b><small>Masada dağıtıyor · ${esc(GA_EV[cr.t].spot)}</small></span></div>` : ''}</section>
          <section class="ws-sec${open ? '' : ' sp-lock'}"><h3>🥂 VIP Bunny'ler</h3><div class="sp-avs">${vs.map(c => `<button type="button" data-gavip="${esc(c.id)}"${open ? '' : ' disabled'}>${avatar(c, 52)}<small>${spFirst(c)}</small></button>`).join('')}</div>${open ? '' : '<p class="cm-mute">🔒 Rulette kazandıkça kapı açılır</p>'}</section>`,
          on: () => view.querySelectorAll('[data-gavip]').forEach(b => b.onclick = () => { const c = cmFind(b.dataset.gavip); if (c) gaGo(c, pick(gaTitles()), true); }) };
      }]
    },
    kilise: {
      itiraf: ['🙏 İtiraf', () => {
        const ts = kcTitles(), r = ui.spKc;
        return { h: `${spHero('🙏 Günah çıkarma kabini', 'Perdenin ardında bir rahibe dinliyor. Anlat; o da sana bir kefaret verecek')}
          <section class="ws-sec sp-booth"><h3>📿 Günahın</h3><select class="sp-sel" id="spKcT">${ts.map(t => `<option value="${esc(t)}"${ui.spKcT === t ? ' selected' : ''}>${esc(t.replace(/^.*? – /, ''))}</option>`).join('')}</select>
            <textarea class="sp-ta" id="spKcX" rows="4" placeholder="Beni affet, çünkü günah işledim…">${esc(ui.spKcTxt || '')}</textarea><button type="button" class="btn primary" id="spKcGo">🕯️ İtiraf et</button></section>
          ${r ? (c => `<section class="ws-sec sp-booth ans"><div class="ws-row">${avatar(c, 52)}<span class="ws-rin"><b>Rahibe ${spFirst(c)} perdenin ardından:</b><small>“${esc(r.say)}”</small></span></div>
            <p>📜 Kefaretin: <b>${esc(r.t.replace(/^.*? – /, ''))}</b></p><button type="button" class="btn primary" id="spKcPen">🔔 Kefareti öde · kapısını çal</button></section>`)(cmFind(r.id) || {}) : ''}`,
          on: () => {
            $('#spKcT').onchange = e => { ui.spKcT = e.target.value; };
            $('#spKcX').oninput = e => { ui.spKcTxt = e.target.value; };
            $('#spKcGo').onclick = () => { const t = ui.spKcT || ts[0], all = cmAll(), txt = (ui.spKcTxt || '').trim(); if (!txt) return notify('Önce günahını yaz', '📿'); if (!t || !all.length) return;
              const c = all[+sysHash(txt) % all.length]; ui.spKc = { id: c.id, t, say: SP_KCR[+sysHash(txt + 'r') % SP_KCR.length] }; spSet(s => { s.kc = s.kc || {}; s.kc.conf = (s.kc.conf || 0) + 1; }); spRedo(); };
            const p = $('#spKcPen'); if (p) p.onclick = () => { const c = cmFind(r.id); ui.spKc = null; ui.spKcTxt = ''; if (c) kcGo(c, r.t, true); };
          } };
      }],
      ayin: ['📅 Ayinler', () => {
        const a = kcAyin(), kc = spSt().kc || {}, tes = kc.tes || 0;
        return { h: `${spHero('📅 Ayin takvimi', a.cur ? `🔔 Şu an: ${a.cur[1]} ${a.cur[2]}` : `Sıradaki: ${a.nx[1]} ${a.nx[2]} · ${spMin(a.left)} sonra`)}
          <section class="ws-sec"><div class="ws-list">${SP_AYIN.map(x => `<div class="ws-row${a.cur === x ? ' on' : ''}"><span class="ws-rin"><b>${x[1]} ${hh2(x[0])} · ${x[2]}</b><small>${a.cur === x ? '🔔 Çanlar çalıyor, kapılar açık' : 'Kilise olayları bu saatte öne çıkar'}</small></span></div>`).join('')}</div></section>
          <section class="ws-sec"><h3>📿 Tespih · ${Math.min(33, tes)}/33</h3><div class="sp-beads">${Array.from({ length: 33 }, (_, i) => `<i class="${i < tes ? 'on' : ''}"></i>`).join('')}</div>
            <p class="cm-mute">${tes >= 33 ? '👑 Tespih doldu: Başrahibe seni bekliyor.' : 'Her gün kiliseye uğra, bir boncuk ilerle. 33 olunca Başrahibe kapısı açılır.'}</p>${tes >= 33 ? '<button type="button" class="btn primary" id="spKcBas">⛪ Başrahibelere git</button>' : ''}</section>`,
          on: () => { const b = $('#spKcBas'); if (b) b.onclick = () => { ui.kcF = 'bas'; location.hash = '#/kilise'; }; } };
      }]
    },
    ciftlik: {
      harita: ['🗺️ Harita', () => {
        const all = cmAll(), z = ui.spFmZ || SP_FMZ[1].k, zs = all.filter(c => fmZone(c).k === z);
        return { h: `${spHero('🗺️ Çiftlik haritası', 'Bir yere dokun, orada kim varsa gör')}
          <div class="sp-farm">${SP_FMZ.map(x => { const n = all.filter(c => fmZone(c) === x); return `<button type="button" class="sp-fz sp-fz-${x.k}${z === x.k ? ' on' : ''}" data-fz="${x.k}"><b>${x.ic}</b><span>${esc(x.n)}</span><small>${n.length} kız</small></button>`; }).join('')}</div>
          <section class="ws-sec"><h3>${SP_FMZ.find(x => x.k === z).ic} ${esc(SP_FMZ.find(x => x.k === z).n)}</h3><div class="ws-list">${zs.slice(0, 24).map(c => { const a = FM_T[fmType(c)], cr = fmCare(c);
            return `<div class="ws-row">${avatar(c, 46)}<span class="ws-rin"><b>${a.ic} ${spFirst(c)} · ${esc(a.who)}</b><small>${'❤️'.repeat(Math.min(5, cr.n))}${'🤍'.repeat(Math.max(0, 5 - cr.n))}${cr.n >= 3 ? ' · 💞 sana alıştı' : ''}</small></span>
              <button type="button" class="btn ghost sm" data-fmfeed="${esc(c.id)}"${cr.d === spDay() ? ' disabled' : ''}>🥕</button><a class="btn ghost sm" href="#/ciftlik/${esc(c.id)}">›</a></div>`; }).join('') || '<div class="cm-empty">Burada kimse yok</div>'}</div></section>`,
          on: () => {
            view.querySelectorAll('[data-fz]').forEach(b => b.onclick = () => { ui.spFmZ = b.dataset.fz; spRedo(); });
            view.querySelectorAll('[data-fmfeed]').forEach(b => b.onclick = () => { const c = cmFind(b.dataset.fmfeed); if (!c) return; spSet(s => { s.fm = s.fm || {}; const x = s.fm[spRid(c)] = s.fm[spRid(c)] || { n: 0 }; if (x.d !== spDay()) { x.n++; x.d = spDay(); } }); notify(`${spFirst(c)} karnını doyurdun 🥕`, FM_T[fmType(c)].ic); spRedo(); });
          } };
      }],
      bakim: ['🥕 Bakım', () => {
        const all = cmAll(), fm = spSt().fm || {}, cs = all.filter(c => fm[spRid(c)]).sort((a, b) => fm[spRid(b)].n - fm[spRid(a)].n), sun = new Date().getDay() === 0, mk = all.slice().sort((a, b) => cmNum(a, 'pz' + spDay(), 991) - cmNum(b, 'pz' + spDay(), 991)).slice(0, 3);
        return { h: `${spHero('🥕 Bakım defteri', 'Her gün besle; 3 kalpte sana alışır ve seni ahıra çağırır')}
          ${sun ? `<section class="ws-sec sp-market"><h3>🌾 Pazar günü · bugün kuruldu</h3><p>Pazara özel üç ilan; çitin önünde seni bekliyorlar.</p><div class="sp-avs">${mk.map(c => `<button type="button" data-fmgo="${esc(c.id)}">${avatar(c, 52)}<small>${FM_T[fmType(c)].ic} ${spFirst(c)}</small></button>`).join('')}</div></section>` : '<section class="ws-sec"><p class="cm-mute">🌾 Pazar her pazar günü kurulur.</p></section>'}
          <section class="ws-sec"><h3>📒 Baktıkların</h3>${cs.length ? `<div class="ws-list">${cs.map(c => { const x = fm[spRid(c)]; return `<div class="ws-row">${avatar(c, 46)}<span class="ws-rin"><b>${FM_T[fmType(c)].ic} ${spFirst(c)}</b><small>${'❤️'.repeat(Math.min(5, x.n))}${'🤍'.repeat(Math.max(0, 5 - x.n))} · ${x.d === spDay() ? 'bugün beslendi' : '🥕 bugün aç'}</small></span>${x.n >= 3 ? `<button type="button" class="btn primary sm" data-fmgo="${esc(c.id)}">💞 Ahıra git</button>` : ''}</div>`; }).join('')}</div>` : '<div class="cm-empty">Henüz kimseyi beslemedin<br><small>🗺️ Haritada 🥕 ile başla</small></div>'}</section>`,
          on: () => view.querySelectorAll('[data-fmgo]').forEach(b => b.onclick = () => { const c = cmFind(b.dataset.fmgo); if (c) fmGo(c, fmType(c), true); }) };
      }]
    },
    masaj: {
      randevu: ['📅 Randevu', () => {
        const all = cmAll(), f = ui.spMz = ui.spMz || { c: (all[0] || {}).id, day: 0, h: null, oil: 0, dur: 0 }, c = cmFind(f.c) || all[0];
        if (!c) return '<div class="cm-empty">Salon boş</div>';
        const ks = mzKeys(c); if (!ks.includes(f.k)) f.k = ks[0];
        const now = new Date(), hs = Array.from({ length: 13 }, (_, i) => 10 + i).filter(h => f.day || h > now.getHours()), a = MZ_P[f.k], lv = mzLevel(c);
        const free = mzStamps() % 5 === 4, price = free ? 0 : Math.round((a.price + SP_OIL[f.oil][2]) * SP_DUR[f.dur][0]);
        const ap = (spSt().mz || {}).ap || [];
        return { h: `${spHero('📅 Randevu al', 'Masöz, paket, gün, saat ve yağ; fiyat seçtikçe değişir')}
          <section class="ws-sec sp-form"><label>💆 Masöz<select class="sp-sel" data-mzf="c">${all.map(x => `<option value="${esc(x.id)}"${x.id === c.id ? ' selected' : ''}>${esc(x.name)} · ${mzLevel(x)[1]}</option>`).join('')}</select></label>
            <label>🧴 Paket<select class="sp-sel" data-mzf="k">${ks.map(k => `<option value="${k}"${k === f.k ? ' selected' : ''}>${MZ_P[k].ic} ${esc(MZ_P[k].n)} · ${MZ_P[k].min} dk · ${MZ_P[k].price}₺</option>`).join('')}</select></label>
            <h3>📆 Gün</h3><div class="sp-pick">${['Bugün', 'Yarın'].map((d, i) => `<button type="button" data-mzd="${i}" class="${f.day === i ? 'on' : ''}">${d}</button>`).join('')}</div>
            <h3>🕐 Saat</h3><div class="sp-pick">${hs.map(h => `<button type="button" data-mzh="${h}" class="${f.h === h ? 'on' : ''}">${hh2(h)}</button>`).join('') || '<small class="cm-mute">Bugün boş saat kalmadı, yarını seç</small>'}</div>
            <h3>💧 Yağ</h3><div class="sp-pick">${SP_OIL.map((o, i) => `<button type="button" data-mzo="${i}" class="${f.oil === i ? 'on' : ''}">${o[0]} ${o[1]}${o[2] ? ` +${o[2]}₺` : ''}</button>`).join('')}</div>
            <h3>⏱️ Süre</h3><div class="sp-pick">${SP_DUR.map((d, i) => `<button type="button" data-mzu="${i}" class="${f.dur === i ? 'on' : ''}">${d[1]}</button>`).join('')}</div>
            <div class="sp-total"><span>${lv[0]} ${spFirst(c)} · ${lv[1]}</span><b>${free ? '🎟️ Bedava (spa kartı)' : price.toLocaleString('tr-TR') + '₺'}</b></div>
            <button type="button" class="btn primary" id="spMzGo"${f.h == null || !hs.includes(f.h) ? ' disabled' : ''}>📅 Randevuyu onayla</button></section>
          ${ap.length ? `<section class="ws-sec"><h3>🗓️ Randevularım</h3><div class="ws-list">${ap.map((x, i) => { const m = cmFind(x.id), left = Math.round((x.at - Date.now()) / 6e4); return m ? `<div class="ws-row">${avatar(m, 46)}<span class="ws-rin"><b>${MZ_P[x.k].ic} ${spFirst(m)} · ${new Date(x.at).toLocaleString('tr-TR', { weekday: 'short', hour: '2-digit', minute: '2-digit' })}</b><small>${SP_OIL[x.oil][0]} ${SP_OIL[x.oil][1]} · ${left > 0 ? `⏳ ${spMin(left)} sonra` : '⏰ Zamanı geldi'}</small></span><button type="button" class="btn ${left <= 15 ? 'primary' : 'ghost'} sm" data-mzap="${i}">${left <= 15 ? '▶ Başlat' : 'Erken gel'}</button></div>` : ''; }).join('')}</div></section>` : ''}`,
          on: () => {
            view.querySelectorAll('[data-mzf]').forEach(s => s.onchange = () => { f[s.dataset.mzf] = s.value; spRedo(); });
            [['mzd', 'day'], ['mzh', 'h'], ['mzo', 'oil'], ['mzu', 'dur']].forEach(([d, k]) => view.querySelectorAll(`[data-${d}]`).forEach(b => b.onclick = () => { f[k] = +b.dataset[d]; spRedo(); }));
            const go = $('#spMzGo'); if (go) go.onclick = () => {
              if (!realPay(price, `💆 CarmenMassage · ${a.n}`)) return;
              const at = new Date(); at.setDate(at.getDate() + f.day); at.setHours(f.h, 0, 0, 0);
              spSet(s => { s.mz = s.mz || {}; s.mz.st = (s.mz.st || 0) + 1; (s.mz.ap = s.mz.ap || []).push({ id: c.id, k: f.k, at: +at, oil: f.oil }); s.mz.ap.sort((x, y) => x.at - y.at); });
              f.h = null; sfx('match'); notify(`Randevun alındı · ${hh2(at.getHours())}`, '📅'); spRedo();
            };
            view.querySelectorAll('[data-mzap]').forEach(b => b.onclick = () => { const x = ap[+b.dataset.mzap], m = x && cmFind(x.id); spSet(s => { s.mz.ap.splice(+b.dataset.mzap, 1); }); if (m) mzGo(m, x.k, true); });
          } };
      }],
      kart: ['🎟️ Spa kartı', () => {
        const st = mzStamps(), cur = st % 5, all = cmAll(), lv = all.map(c => [c, mzLevel(c)]).filter(x => x[1][1] !== 'Çırak');
        return `${spHero('🎟️ Spa kartın', `${st} seans · ${cur === 4 ? 'sıradaki randevu bedava!' : `bedavaya ${4 - cur} randevu kaldı`}`)}
          <section class="ws-sec"><div class="sp-card"><b>CarmenMassage · Spa Club</b><div>${Array.from({ length: 5 }, (_, i) => `<i class="${i < cur ? 'on' : ''}">${i === 4 ? '🎁' : '💆'}</i>`).join('')}</div><small>Her 5. seans bizden</small></div></section>
          <section class="ws-sec"><h3>⭐ Masöz seviyeleri</h3><p class="cm-mute">🌱 Çırak (0–1 seans) · ⭐ Usta (2–4) · 👑 Baş masöz (5+). Seviye seninle yaptığı seanslarla artar.</p>
            ${lv.length ? `<div class="ws-list">${lv.map(([c, l]) => `<a class="ws-row" href="#/masaj/${esc(c.id)}">${avatar(c, 46)}<span class="ws-rin"><b>${l[0]} ${spFirst(c)}</b><small>${l[1]}</small></span><i class="ws-go">›</i></a>`).join('')}</div>` : '<p class="cm-mute">Henüz usta masözün yok.</p>'}</section>`;
      }]
    },
    gizli: {
      mesaj: ['💬 Mesajlar', () => skInbox('secret')],
      kutu: ['🔐 Kutu', () => {
        const s = spSt().se || {}, kod = s.name || '', day = spDay(), all = cmAll(), cs = all.slice().sort((a, b) => cmNum(a, 'sk' + day, 997) - cmNum(b, 'sk' + day, 997)).slice(0, 3), op = s.open || {}, gone = s.gone || {};
        return { h: `${spHero('🔐 Şifreli kutu', 'Her gün 3 mesaj. Açtığın mesaj 15 saniye sonra kendini imha eder')}
          <section class="ws-sec"><h3>🎭 Kod adın</h3><div class="sp-row"><input class="sp-sel" id="spSeN" maxlength="18" placeholder="ör. Gölge, Kurt, 007" value="${esc(kod)}"><button type="button" class="btn ghost" id="spSeNs">Kaydet</button></div></section>
          <section class="ws-sec"><div class="ws-list">${cs.map((c, i) => { const id = day + '-' + i, txt = SP_SEM[cmNum(c, 'sm' + day, SP_SEM.length)].replace('{k}', kod || 'Yabancı');
            return gone[id] ? `<div class="ws-row sp-gone"><span class="ws-rin"><b>🔥 Mesaj imha edildi</b><small>${spFirst(c)} · iz yok</small></span>${op[id] ? `<button type="button" class="btn ghost sm" data-sego="${esc(c.id)}">🐍 Buluş</button>` : ''}</div>`
              : op[id] ? `<div class="ws-row sp-open">${avatar(c, 46)}<span class="ws-rin"><b>${spFirst(c)}</b><small>${esc(txt)}</small></span><button type="button" class="btn primary sm" data-sego="${esc(c.id)}">🐍 Buluş</button></div>`
              : `<button type="button" class="ws-row sp-enc" data-seop="${id}"><span class="ws-rin"><b>🔒 ${'•'.repeat(6 + i)} · ${hh2(20 + i)}</b><small>${btoa(unescape(encodeURIComponent(txt))).slice(0, 34)}…</small></span><i class="ws-go">🔓</i></button>`; }).join('')}</div></section>`,
          on: () => {
            $('#spSeNs').onclick = () => { spSet(x => { x.se = x.se || {}; x.se.name = $('#spSeN').value.trim(); }); notify('Kod adın kaydedildi', '🎭'); spRedo(); };
            view.querySelectorAll('[data-seop]').forEach(b => b.onclick = () => { const id = b.dataset.seop; spSet(x => { x.se = x.se || {}; x.se.open = { ...(x.se.open || {}), [id]: 1 }; x.se.read = { [spDay()]: ((x.se.read || {})[spDay()] || 0) + 1 }; }); spRedo();
              setTimeout(() => { spSet(x => { x.se.gone = { ...(x.se.gone || {}), [id]: 1 }; }); if ((ui.route || {}).id === 'x-kutu') spRedo(); }, 15000); });
            view.querySelectorAll('[data-sego]').forEach(b => b.onclick = () => { const c = cmFind(b.dataset.sego); if (c) seGo(c, seType(c), true); });
          } };
      }],
      iz: ['🕵️ Şüphe', () => {
        const sus = seSuspicion(), wk = Date.now() - 7 * 864e5, used = ((spSt().se || {}).clean || []).filter(x => x > wk).length;
        return { h: `${spHero('🕵️ Şüphe göstergesi', 'Son 7 gündeki gizli buluşmalar ve açılan mesajlar şüpheyi artırır')}
          <section class="ws-sec"><div class="sp-gauge"><i style="--v:${sus}"></i></div><p class="sp-gv"><b>%${sus}</b> · ${sus >= 70 ? '🚨 Çok yüksek: bazı ilanlar kendini sakladı' : sus >= 40 ? '⚠️ Dikkat: biri bir şeylerden şüpheleniyor' : '🟢 Sakin: kimse bir şey bilmiyor'}</p></section>
          <section class="ws-sec"><h3>🧹 İzleri sil</h3><p>Mesaj geçmişi, konum kaydı, otel faturası… Her temizlik şüpheyi %35 düşürür. Haftada en fazla 3 kez.</p>
            <button type="button" class="btn primary" id="spSeClean"${used >= 3 || !sus ? ' disabled' : ''}>🧹 Temizle · 500₺ (${3 - used} hak)</button></section>`,
          on: () => { const b = $('#spSeClean'); if (b) b.onclick = () => { if (realPay(500, '🐍 CarmenSecret · iz silme')) { spSet(x => { x.se = x.se || {}; (x.se.clean = x.se.clean || []).push(Date.now()); }); sfx('match'); spRedo(); } }; } };
      }]
    },
    klinik: {
      form: ['📋 Muayene', () => {
        const docs = klAll(), i = ui.spKl, res = ui.spKlRes;
        return { h: `${spHero('📋 Muayene formu', 'Şikâyetini seç, uygun doktor eşleşsin, randevu kartın oluşsun')}
          <section class="ws-sec"><div class="sp-pick col">${SP_KLC.map((x, k) => `<button type="button" data-klc="${k}" class="${i === k ? 'on' : ''}">${x[0]} ${esc(x[1])} <small>· ${esc(x[2])}</small></button>`).join('')}</div>
            <button type="button" class="btn primary" id="spKlGo"${i == null ? ' disabled' : ''}>🩺 Doktor eşleştir</button></section>
          ${res ? (d => d ? `<section class="ws-sec sp-appt"><h3>🗂️ Randevu kartı</h3><div class="ws-row">${avatar(d, 56)}<span class="ws-rin"><b>Dr. ${spFirst(d)} · ${esc(SP_KLC[res.i][2])}</b><small>${SP_KLC[res.i][0]} ${esc(SP_KLC[res.i][1])} · ${hh2((new Date().getHours() + 1) % 24)} · Oda ${100 + cmNum(d, 'oda', 300)}</small></span></div>
            <div class="sp-lab"><b>🧪 Tahlil sonuçları</b>${res.lab.map(([k, v, ok]) => `<div><span>${k}</span><i class="${ok ? '' : 'hi'}">${v}</i></div>`).join('')}</div>
            <div class="sp-gibtn"><button type="button" class="btn primary" id="spKlIn">🚪 Muayeneye gir</button><button type="button" class="btn ghost" id="spKlRx">💊 7 günlük kür başlat</button></div></section>` : '')(klFind(res.d)) : ''}`,
          on: () => {
            view.querySelectorAll('[data-klc]').forEach(b => b.onclick = () => { ui.spKl = +b.dataset.klc; spRedo(); });
            const go = $('#spKlGo'); if (go) go.onclick = () => { const ok = docs.filter(d => klDept(d) === i), d = pick(ok.length ? ok : docs); if (!d) return notify('Şu an nöbetçi doktor yok', '🩺');
              const r = n => Math.floor(Math.random() * n);
              ui.spKlRes = { i, d: d.id, lab: [['Nabız', `${70 + r(50)} /dk`, r(3) > 0], ['Tansiyon', `${11 + r(4)}/${7 + r(2)}`, true], ['Hemoglobin', `${12 + r(4)}.${r(10)} g/dL`, true], ['Ateş', `${36 + r(2)}.${r(10)} °C`, r(4) > 0], ['Heyecan', pick(['Normal', 'Yüksek 🔥', 'Çok yüksek 🔥🔥']), r(2) > 0], ['Doktor notu', pick(['Yakından bakmak gerek', 'Kontrole tekrar gel', 'Tedaviye hemen başlayalım']), true]] };
              spRedo(); };
            const inn = $('#spKlIn'); if (inn) inn.onclick = () => { const d = klFind(res.d); if (d) klStart(d); };
            const rx = $('#spKlRx'); if (rx) rx.onclick = () => { spSet(s => { s.kl = { rx: { n: SP_KLC[res.i][1], ic: SP_KLC[res.i][0], d: res.d, start: spDay(), took: [] } }; }); notify('Kür başladı · 7 gün', '💊'); location.hash = '#/klinik/x-kur'; };
          } };
      }],
      bolum: ['🏥 Bölümler', () => {
        const docs = klAll();
        return `${spHero('🏥 Bölümler', `${docs.length} doktor · ${SP_KLC.length} bölüm`)}
          ${SP_KLC.map((x, k) => { const ds = docs.filter(d => klDept(d) === k); return `<section class="ws-sec sp-dept"><h3>${x[0]} ${esc(x[2])} <small>· ${ds.length} doktor</small></h3><p class="cm-mute">${esc(x[1])}</p>
            <div class="sp-avs">${ds.slice(0, 8).map(d => `<a href="#/klinik/dr/${esc(d.id)}">${avatar(d, 48)}<small>Dr. ${spFirst(d)}</small></a>`).join('') || '<small class="cm-mute">Nöbetçi yok</small>'}</div></section>`; }).join('')}`;
      }],
      kur: ['💊 Kür', () => {
        const rx = (spSt().kl || {}).rx, day = rx ? spDay() - rx.start + 1 : 0, took = rx ? rx.took : [], done = took.length >= 7, d = rx && klFind(rx.d);
        if (!rx) return `${spHero('💊 Kür takibi', 'Aktif kürün yok')}<section class="ws-sec"><a class="btn primary" href="#/klinik/x-form">📋 Muayene ol</a></section>`;
        return { h: `${spHero(`💊 ${rx.ic} ${esc(rx.n)}`, done ? '🏆 Kür tamamlandı, kontrole gel' : `Gün ${Math.min(day, 7)}/7 · ${took.length} doz alındı`)}
          <section class="ws-sec"><div class="sp-pills">${Array.from({ length: 7 }, (_, i) => `<i class="${took.includes(rx.start + i) ? 'on' : rx.start + i < spDay() ? 'miss' : ''}">${took.includes(rx.start + i) ? '✅' : rx.start + i < spDay() ? '✖' : '💊'}</i>`).join('')}</div>
            ${done ? `<p>Sonuç: ${pick(['Tamamen iyileştin 💪', 'Değerler mükemmel 🧪', 'Doktorun seni kutlamak istiyor 😏'])}</p>${d ? '<button type="button" class="btn primary" id="spKlCtl">🩺 Kontrole git</button>' : ''}`
              : `<button type="button" class="btn primary" id="spKlTake"${took.includes(spDay()) ? ' disabled' : ''}>${took.includes(spDay()) ? '✅ Bugünün dozu alındı' : '💊 Bugünün ilacını aldım'}</button>`}
            <button type="button" class="btn ghost" id="spKlEnd">Kürü bitir</button></section>`,
          on: () => {
            const t = $('#spKlTake'); if (t) t.onclick = () => { spSet(s => { s.kl.rx.took.push(spDay()); }); spRedo(); };
            const c = $('#spKlCtl'); if (c) c.onclick = () => { spSet(s => { delete s.kl.rx; }); klStart(d); };
            $('#spKlEnd').onclick = () => { spSet(s => { delete s.kl.rx; }); spRedo(); };
          } };
      }]
    },
    // 💬 site gelen kutuları (Themes.chatSkins)
    amor: { mesaj: ['💬 Mesajlar', () => skInbox('amor')] },
    fans: { mesaj: ['💬 Mesajlar', () => skInbox('fans')] },
    canli: { mesaj: ['💬 Mesajlar', () => skInbox('live')] },
    bumble: { mesaj: ['💬 Mesajlar', () => skInbox('bumble')] },
    gram: { mesaj: ['💬 Mesajlar', () => skInbox('gram')] },
    tinder: { mesaj: ['💬 Mesajlar', () => skInbox('tinder')] }
  };
  // 💬 her site kaplamasına gelen kutusu (#/<route>/x-mesaj) + alt menüde 💬 Mesajlar (menüsü olmayan siteye: site girişi + Mesajlar)
  (Stories.Themes.chatSkins || []).forEach(s => {
    const r = skHome(s), href = `#/${r}/x-mesaj`;
    (SP_PAGES[r] = SP_PAGES[r] || {}).mesaj = ['💬 Mesajlar', () => skInbox(s.id)];
    const nav = SITE_NAV[r] = SITE_NAV[r] || [[s.icon, 'Site', `#/${r}`]];
    if (!nav.some(b => b[2] === href)) nav.push(['💬', 'Mesajlar', href]);
  });
  function spPage(site, k) {
    const [title, fn] = SP_PAGES[site][k], info = (ui.siteInfo || {})[site] || {}, out = fn() || '', h = typeof out === 'string' ? out : out.h;
    view.innerHTML = SP_CSS + OF_CSS + wsPage(`sp sp-${site}`, info.logo || title, `${info.url || site}/${k}`, '#/' + site, `<div class="sp-page">${h}</div>`);
    if (out.on) out.on();
  }
  function spGothicSleep() {
    const m = spMoon(), now = new Date(), t = new Date(now); t.setHours(22, 0, 0, 0); if (t < now) t.setDate(t.getDate() + 1);
    view.innerHTML = SP_CSS + OF_CSS + wsPage('sp sp-gothic', 'Gothic<i>.com</i>', 'gothic.com', '#/booble', `<div class="sp-sleep"><div class="sp-moon">${m.ic}</div><h1>Uyuyoruz…</h1>
      <p>Gothic.com sadece gece yaşar. Kapılar <b>22:00</b>'de açılır, şafakta <b>06:00</b>'da kapanır.</p><p class="sp-cd">⏳ ${spMin(Math.round((t - now) / 6e4))} kaldı · ${m.ic} <bdi>${m.n}</bdi></p>
      <button type="button" class="btn primary" id="spWake">🕯️ Mum yak, yine de içeri sız</button></div>`);
    $('#spWake').onclick = () => { ui.gtWake = true; render(); };
  }

  // 📣 ana / ilan sayfası bandı (yalnızca site sayfalarında, özellik sayfalarında değil)
  const SP_BAND = {
    carmen: r => { const c = r.id && cmFind(r.id); if (c) { const a = cmAgency(c); return `⭐ ${cmAvg(c).toFixed(1)} · ${cmRevs(c).length + cmMyRevs(c).length} yorum${cmVerified(c) ? ' · <b>✅ Doğrulanmış</b>' : ''} · ${a.ic} ${esc(a.n)}${a.off ? ` · %${a.off} ilk seans` : ''}`; }
      const all = cmAll(); return `✅ ${all.filter(cmVerified).length} doğrulanmış ilan · 🏷️ ${SP_AG.length} ajans · <a href="#/carmen/x-yorum">⭐ Yorumlar</a> · <a href="#/carmen/x-kars">📊 Karşılaştır</a>`; },
    gothic: () => { const m = spMoon(); return `${m.ic} <bdi>${m.n}</bdi> · 🕯️ Kapılar 22:00–06:00 açık${m.i === 4 ? ' · <b>🌕 Dolunay gecesi: özel ilanlar</b>' : ''} · <a href="#/gothic/x-ay">Bu gece ›</a>`; },
    meisove: () => { const n = (spSt().bask || []).length; return `${SP_FRUIT[new Date().getMonth()]} mevsimi · 🆕 ${msAll().filter(msFresh).length} taze · <a href="#/meisove/x-sepet">🧺 Sepet (${n})</a>`; },
    is: () => { const j = spSt().job || { lvl: -1 }, sh = jbShift(); return `${sh === 'on' ? '🟢 Mesai saati' : sh === 'after' ? '🌆 Mesai sonrası · 18:30 buluşmaları' : '🌙 Ofis kapalı'} · ${j.lvl >= 0 ? `${SP_JL[j.lvl][0]} ${SP_JL[j.lvl][1]}` : 'Unvan yok'} · <a href="#/is/x-mulakat">🎤 Mülakat</a>`; },
    okul: () => { const n = scNow(); return `${n ? `📚 Şu an ${n.ic} ${esc(n.n)} dersi` : '🎒 Ders yok, kampüs serbest'}${scExam() ? ' · <b>📝 Sınav haftası</b>' : ''} · <a href="#/okul/x-program">📅 Program</a>`; },
    impact: () => { const g = giGems(); return `💎 ${g.gems.toLocaleString('tr-TR')} Yıldız Taşı · 📜 ${Object.keys(g.col).length} karakter · <a href="#/impact/x-dilek">🌠 Dilek tut</a>`; },
    gasino: () => { const s = gaShift(); return `🪙 ${gaChips().toLocaleString('tr-TR')} fiş · ${s[0]} ${s[1]} · <a href="#/gasino/x-kasa">🎡 Rulet</a>`; },
    kilise: () => { const a = kcAyin(), tes = spSet(s => { s.kc = s.kc || {}; if (s.kc.d !== spDay()) { s.kc.d = spDay(); s.kc.tes = (s.kc.tes || 0) + 1; } }).kc.tes;
      return `${new Date().getMinutes() < 5 ? '<i class="sp-bell">🔔</i> ' : ''}${a.cur ? `<b>${a.cur[1]} ${a.cur[2]} sürüyor</b>` : `${a.nx[1]} ${a.nx[2]} · ${spMin(a.left)} sonra`} · 📿 ${Math.min(33, tes)}/33 · <a href="#/kilise/x-itiraf">🙏 İtiraf</a>`; },
    ciftlik: () => `${new Date().getDay() === 0 ? '<b>🌾 Bugün pazar kuruldu</b> · ' : ''}🥕 ${Object.keys(spSt().fm || {}).length} kıza bakıyorsun · <a href="#/ciftlik/x-harita">🗺️ Harita</a>`,
    masaj: () => { const ap = ((spSt().mz || {}).ap || [])[0], m = ap && cmFind(ap.id), left = ap ? Math.round((ap.at - Date.now()) / 6e4) : 0;
      return `${ap && m ? (left <= 15 ? `<b>⏰ ${spFirst(m)} seni bekliyor</b> · <a href="#/masaj/x-randevu">Başlat ›</a>` : `📅 Sıradaki: ${spFirst(m)} · ${spMin(left)} sonra`) : '📅 Randevun yok'} · 🎟️ ${mzStamps() % 5}/5 · <a href="#/masaj/x-randevu">Randevu al</a>`; },
    gizli: () => { const s = seSuspicion(); return `<span class="sp-mini"><i style="--v:${s}"></i></span> Şüphe %${s} · 🎭 ${esc((spSt().se || {}).name || 'Kod adı yok')} · <a href="#/gizli/x-kutu">🔐 Kutu</a>`; },
    klinik: () => { const rx = (spSt().kl || {}).rx; return `${rx ? `💊 ${rx.ic} kür: ${rx.took.length}/7${rx.took.includes(spDay()) ? '' : ' · <b>bugünün dozu bekliyor</b>'}` : '🩺 Nöbetçi doktorlar hazır'} · <a href="#/klinik/x-form">📋 Muayene ol</a>`; }
  };
  // 🃏 kart / sayfa eklentileri (rozetler, sepet, şüphe gizleme, yorumlar)
  const SP_DECO = {
    carmen: r => {
      if (r.id) return;
      view.querySelectorAll('a.cm-card[href^="#/carmen/"]').forEach(a => { const c = cmFind(a.getAttribute('href').split('/')[2]), b = a.querySelector('.cm-meta b'); if (c && b && cmVerified(c)) b.insertAdjacentHTML('beforeend', ' <i class="sp-tick" title="Doğrulanmış">✔</i>'); });
    },
    meisove: r => { if (r.id) return; const bk = spSt().bask || [];
      view.querySelectorAll('a.cm-card[href^="#/meisove/"]').forEach(a => { const id = a.getAttribute('href').split('/')[2], c = msFind(id); if (!c) return;
        a.insertAdjacentHTML('beforeend', `<button type="button" class="sp-bask${bk.includes(id) ? ' on' : ''}" title="Sepete ekle">🧺</button>${msFresh(c) ? '<em class="sp-fresh">🆕 Taze</em>' : ''}`);
        a.querySelector('.sp-bask').onclick = e => { e.preventDefault(); e.stopPropagation(); let on = false; spSet(s => { const l = s.bask = s.bask || []; if (l.includes(id)) s.bask = l.filter(x => x !== id); else if (l.length < 4) { l.push(id); on = true; } else notify('Sepet dolu (en fazla 4)', '🧺'); }); e.currentTarget.classList.toggle('on', on); const bd = view.querySelector('.sp-band'); if (bd) bd.innerHTML = SP_BAND.meisove(r); }; }); },
    okul: r => { const n = scNow(); if (r.id || !n) return; view.querySelectorAll('a.cm-card[href^="#/okul/"]').forEach(a => { const c = cmFind(a.getAttribute('href').split('/')[2]), p = a.querySelector('.cm-pic'); if (c && p && scFac(c) === n) p.insertAdjacentHTML('beforeend', '<em class="sp-fresh">📚 Derste</em>'); }); },
    masaj: r => { if (r.id) return; view.querySelectorAll('a.cm-card[href^="#/masaj/"]').forEach(a => { const c = cmFind(a.getAttribute('href').split('/')[2]), p = a.querySelector('.cm-pic'); if (c && p) { const l = mzLevel(c); p.insertAdjacentHTML('beforeend', `<em class="sp-fresh">${l[0]} ${l[1]}</em>`); } }); },
    gizli: r => { if (r.id || seSuspicion() < 70) return; view.querySelectorAll('a.cm-card[href^="#/gizli/"]').forEach(a => { const c = cmFind(a.getAttribute('href').split('/')[2]); if (c && cmNum(c, 'hide' + spDay(), 2) === 0) { a.classList.add('sp-hid'); a.insertAdjacentHTML('beforeend', '<span class="sp-hidov">🔒 Şüphe yüksek<br><small>bu ilan saklandı</small></span>'); } }); },
    ciftlik: r => { if (r.id) return; view.querySelectorAll('a.cm-card[href^="#/ciftlik/"]').forEach(a => { const c = cmFind(a.getAttribute('href').split('/')[2]), p = a.querySelector('.cm-pic'); if (c && p) { const z = fmZone(c), cr = fmCare(c); p.insertAdjacentHTML('beforeend', `<em class="sp-fresh">${z.ic} ${esc(z.n)}${cr.n ? ` · ${'❤️'.repeat(Math.min(3, cr.n))}` : ''}</em>`); } }); }
  };
  let spObs = null;
  function spDecorate() {
    const site = document.documentElement.dataset.site, r = ui.route || {};
    if (!site || !SP_BAND[site] || r.name !== site || (r.id && r.id.startsWith('x-')) || r.extra || view.querySelector('.sp-band, .sp-sleep')) return;
    const bar = view.querySelector('.cm-bar, .ws-bar'), root = view.querySelector('.cm-site, .ws-site') || view.firstElementChild;
    if (!root) return;
    if (!view.querySelector('#spCss')) view.insertAdjacentHTML('afterbegin', SP_CSS);
    const h = `<div class="sp-band">${SP_BAND[site](r)}</div>`;
    if (bar) bar.insertAdjacentHTML('afterend', h); else root.insertAdjacentHTML('afterbegin', h);
    try { if (SP_DECO[site]) SP_DECO[site](r); } catch (e) { console.warn('spDeco', e); }
  }
  function spWatch() {
    if (spObs) return;
    spObs = new MutationObserver(() => { try { spDecorate(); } catch (e) { console.warn('spBand', e); } });
    spObs.observe(view, { childList: true });
  }
  const SP_NEON = 'linear-gradient(90deg,#A65EBB,#B57FD6,#D77BAF,#F18B83,#F6A667)';
  const SP_CSS = `<style id="spCss">
    .sp-band{margin:10px 12px 4px;padding:9px 14px;border-radius:14px;font-size:.86rem;line-height:1.5;background:rgba(255,255,255,.75);border:1px solid rgba(166,94,187,.35);backdrop-filter:blur(6px)}
    .sp-band a{font-weight:700;text-decoration:none;color:inherit;border-bottom:1px dashed currentColor}
    [data-theme="dark"] .sp-band{background:rgba(25,16,30,.75);color:#eee}
    .sp-page{padding:4px 0 24px}.sp-hero{margin:12px;padding:22px 18px;border-radius:20px;color:#fff;background:${SP_NEON};box-shadow:0 10px 30px -12px rgba(166,94,187,.7)}
    .sp-hero h1{margin:0 0 6px;font-size:1.45rem}.sp-hero p{margin:0;opacity:.92}
    .sp-sel,.sp-ta{width:100%;box-sizing:border-box;padding:10px 12px;border-radius:12px;border:1px solid rgba(0,0,0,.15);font:inherit;margin:6px 0;background:#fff;color:#222}
    [data-theme="dark"] :is(.sp-sel,.sp-ta){background:#1c1620;color:#eee;border-color:#3a2d42}
    .sp-row{display:flex;gap:8px;align-items:center}.sp-form label{display:block;font-weight:700;margin:6px 0}
    .sp-pick{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px}.sp-pick.col{flex-direction:column}
    .sp-pick button,.sp-stars button,.sp-qs button{border:1px solid rgba(0,0,0,.14);background:rgba(255,255,255,.8);border-radius:999px;padding:7px 12px;font:inherit;cursor:pointer;color:#333;text-align:left}
    .sp-pick button.on,.sp-qs button.on{background:#A65EBB;color:#fff;border-color:transparent;box-shadow:0 0 12px rgba(215,123,175,.6)}
    .sp-stars{display:flex;gap:4px;margin:6px 0}.sp-stars button{font-size:1.4rem;padding:2px 8px;color:#ccc}.sp-stars button.on{color:#f5a623}
    .sp-rev{padding:10px 0;border-bottom:1px dashed rgba(0,0,0,.12)}.sp-rev b{color:#f5a623}.sp-rev b i{color:#ddd;font-style:normal}.sp-rev p{margin:4px 0}.sp-rev small{opacity:.7}
    .sp-link{background:none;border:0;color:#c2185b;cursor:pointer;font:inherit;padding:0}
    .sp-tick{display:inline-block;font-style:normal;font-size:.72rem;background:#1d9bf0;color:#fff;border-radius:999px;padding:1px 6px;vertical-align:middle}
    .sp-revs{margin:12px;padding:12px 16px;border-radius:16px;background:rgba(255,255,255,.7)}[data-theme="dark"] .sp-revs{background:rgba(30,20,30,.7)}
    .sp-tblw{overflow-x:auto;margin:0 12px}.sp-tbl{border-collapse:collapse;width:100%;font-size:.86rem}.sp-tbl th,.sp-tbl td{padding:7px 8px;border-bottom:1px solid rgba(0,0,0,.08);text-align:center}
    .sp-tbl th{text-align:left;white-space:nowrap}.sp-tbl td a{display:flex;flex-direction:column;align-items:center;gap:4px;text-decoration:none;color:inherit}
    .sp-prog td{font-size:1.2rem}.sp-prog td small{display:block;font-size:.62rem}.sp-prog td.on{background:${SP_NEON};color:#fff;border-radius:10px}
    .sp-avs{display:flex;flex-wrap:wrap;gap:10px}.sp-avs>*{display:flex;flex-direction:column;align-items:center;gap:3px;text-decoration:none;color:inherit;background:none;border:0;cursor:pointer;font:inherit;width:64px}
    .sp-avs small{display:block;max-width:100%;font-size:.7rem;text-align:center;line-height:1.2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sp-avs>*>img{width:56px;height:56px;border-radius:50%;object-fit:cover}.sp-avs .ava{flex:0 0 auto}.sp-avs .off{opacity:.3;filter:grayscale(1)}
    .sp-ag p,.sp-club p,.sp-dept p{margin:4px 0 10px}
    .sp-msrow{display:flex;gap:10px;overflow-x:auto;padding-bottom:6px}.sp-mstile{flex:0 0 96px;display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 6px;border-radius:18px;background:#fff6ee;text-decoration:none;color:#4a2b1d}
    .sp-mstile small{font-size:.68rem;text-align:center}
    .sp-bask{position:absolute;right:8px;bottom:8px;z-index:3;width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.9);font-size:1.15rem;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.2);opacity:.75}
    .sp-bask.on{opacity:1;background:#ff7a59;box-shadow:0 0 14px #ff7a59}.cm-card{position:relative}
    .sp-fresh{position:absolute;left:8px;bottom:8px;z-index:2;font-style:normal;font-size:.7rem;font-weight:700;background:rgba(0,0,0,.6);color:#fff;padding:3px 8px;border-radius:999px}
    .sp-steps,.sp-dips{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:8px}.sp-steps>div,.sp-dips>div{padding:10px 6px;border-radius:14px;text-align:center;background:rgba(0,0,0,.05);opacity:.55}
    .sp-steps>div.on,.sp-dips>div.on{opacity:1;background:${SP_NEON};color:#fff}.sp-steps b,.sp-dips b{display:block;font-size:1.4rem}.sp-steps small,.sp-dips small{display:block;font-size:.7rem}.sp-steps i,.sp-dips i{font-style:normal;font-size:.72rem}
    .sp-gibtn{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
    .sp-gires{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}.sp-gi{border:0;border-radius:12px;padding:6px 2px;display:flex;flex-direction:column;align-items:center;gap:2px;font:inherit;cursor:pointer;color:#fff;background:#4b5a8a}
    .sp-gi img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:8px}.sp-gi small{font-size:.6rem}.sp-gi.s4{background:linear-gradient(160deg,#7b52c7,#4a2e8a);box-shadow:0 0 12px #a77bff}.sp-gi.s5{background:linear-gradient(160deg,#e0a440,#9b5d12);box-shadow:0 0 16px #ffc24d}
    .sp-giq{display:flex;gap:10px;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.1)}.sp-giq>img{width:64px;height:64px;border-radius:14px;object-fit:cover}.sp-giq b,.sp-giq small{display:block}.sp-qs{display:flex;flex-wrap:wrap;gap:4px;margin:4px 0}.sp-qs button{font-size:.75rem;padding:4px 9px}
    .sp-wheel{width:120px;height:120px;margin:8px auto;border-radius:50%;display:grid;place-items:center;font-size:2.6rem;background:conic-gradient(#c62828 0 10%,#111 0 20%,#c62828 0 30%,#111 0 40%,#c62828 0 50%,#111 0 60%,#c62828 0 70%,#111 0 80%,#c62828 0 90%,#1b8f3a 0);border:6px solid #d4af37;box-shadow:0 0 24px rgba(212,175,55,.6)}
    .sp-wheel.spun{animation:spSpin .9s cubic-bezier(.2,.8,.2,1)}.sp-wheel b{width:64px;height:64px;border-radius:50%;display:grid;place-items:center;font-size:1.6rem;color:#fff;border:3px solid #d4af37}.sp-wheel b.r{background:#c62828}.sp-wheel b.k{background:#111}.sp-wheel b.g{background:#1b8f3a}
    @keyframes spSpin{from{transform:rotate(-720deg)}to{transform:none}}.sp-gares{text-align:center;font-weight:800;font-size:1.1rem}
    .btn.sp-r{background:#c62828;color:#fff}.btn.sp-k{background:#111;color:#fff}.btn.sp-g{background:#1b8f3a;color:#fff}
    .sp-lock{opacity:.6}.sp-beads{display:flex;flex-wrap:wrap;gap:5px}.sp-beads i{width:14px;height:14px;border-radius:50%;background:rgba(0,0,0,.12)}.sp-beads i.on{background:radial-gradient(circle at 35% 35%,#ffe7a3,#b8860b);box-shadow:0 0 6px #e3b341}
    .sp-bell{display:inline-block;font-style:normal;animation:spBell 1s ease-in-out infinite}@keyframes spBell{50%{transform:rotate(18deg)}}
    .sp-farm{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px;padding:12px;border-radius:22px;background:repeating-linear-gradient(45deg,#9cc46b 0 14px,#8fb95f 14px 28px);box-shadow:inset 0 0 0 6px #7a5230}
    .sp-fz{border:3px dashed rgba(255,255,255,.7);border-radius:16px;background:rgba(255,248,225,.88);padding:10px 4px;cursor:pointer;font:inherit;display:flex;flex-direction:column;align-items:center;color:#4e342e}
    .sp-fz b{font-size:1.8rem}.sp-fz small{font-size:.7rem}.sp-fz.on{border-style:solid;border-color:#ff9800;box-shadow:0 0 14px #ffb74d}.sp-fz-ev{grid-column:span 2}.sp-fz-gol{background:rgba(187,222,251,.9)}
    .sp-total{display:flex;justify-content:space-between;align-items:center;margin:12px 0;padding:12px 14px;border-radius:14px;background:rgba(0,0,0,.05)}.sp-total b{font-size:1.2rem}
    .sp-card{padding:18px;border-radius:18px;color:#fff;background:linear-gradient(135deg,#6b8f71,#a3c4a8);text-align:center;box-shadow:0 10px 24px -10px rgba(60,90,60,.6)}
    .sp-card div{display:flex;justify-content:center;gap:8px;margin:12px 0}.sp-card i{width:44px;height:44px;display:grid;place-items:center;border-radius:50%;border:2px dashed rgba(255,255,255,.8);font-style:normal;opacity:.45}.sp-card i.on{opacity:1;background:rgba(255,255,255,.3);border-style:solid}
    .sp-enc{width:100%;text-align:left;border:0;font:inherit;cursor:pointer;background:transparent;color:inherit}.sp-enc small{font-family:ui-monospace,Consolas,monospace;filter:blur(2px)}
    .sp-open{animation:spFade 15s linear forwards}@keyframes spFade{85%{opacity:1}to{opacity:.15}}.sp-gone{opacity:.55}
    .sp-gauge{height:18px;border-radius:999px;background:rgba(0,0,0,.12);overflow:hidden}.sp-gauge i,.sp-mini i{display:block;height:100%;width:calc(var(--v)*1%);background:linear-gradient(90deg,#43a047,#fdd835,#e53935);background-size:calc(10000%/max(var(--v),1)) 100%}
    .sp-mini{display:inline-block;width:60px;height:8px;border-radius:999px;background:rgba(0,0,0,.15);overflow:hidden;vertical-align:middle}.sp-gv{text-align:center;margin-top:8px}
    a.cm-card.sp-hid{pointer-events:none}a.cm-card.sp-hid>:not(.sp-hidov){filter:blur(8px) grayscale(1)}.sp-hidov{position:absolute;inset:0;display:grid;place-content:center;text-align:center;color:#fff;font-weight:800;z-index:4;background:rgba(20,0,30,.45);border-radius:inherit}
    .sp-lab{margin:10px 0;padding:12px;border-radius:12px;background:#f4f9ff;font-family:ui-monospace,Consolas,monospace;font-size:.82rem;color:#123}.sp-lab div{display:flex;justify-content:space-between;border-bottom:1px dotted #9bb}.sp-lab i{font-style:normal}.sp-lab i.hi{color:#d32f2f;font-weight:700}
    .sp-pills{display:flex;gap:6px;justify-content:center;margin:8px 0 14px}.sp-pills i{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;font-style:normal;background:rgba(0,0,0,.06)}.sp-pills i.on{background:#e3f2fd}.sp-pills i.miss{opacity:.4}
    .sp-sleep{min-height:70vh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;color:#e8dbe8;background:radial-gradient(circle at 50% 20%,#2a1430,#07040a 70%)}
    .sp-moon{font-size:4.5rem;filter:drop-shadow(0 0 22px rgba(255,240,200,.55));animation:spGlow 4s ease-in-out infinite}@keyframes spGlow{50%{filter:drop-shadow(0 0 34px rgba(255,240,200,.8))}}
    .sp-sleep h1{font-family:'Palatino Linotype','Book Antiqua',Georgia,serif;letter-spacing:4px;margin:10px 0}.sp-cd{font-weight:700;color:#d77baf}
    .sp-gtgrid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}.sp-gtc{position:relative;aspect-ratio:3/4;border-radius:12px;overflow:hidden;text-decoration:none;color:#fff;background:#1a0d1d;border:1px solid #6b1d2e;display:flex;flex-direction:column;justify-content:flex-end;padding:8px}
    .sp-gtc img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:0}.sp-gtc b,.sp-gtc small{position:relative;z-index:1;text-shadow:0 1px 6px #000}.sp-gtc.hid img{filter:brightness(.08) blur(6px)}.sp-gtc.hid b{filter:blur(5px)}
    .sp-moonhero{text-align:center}.sp-moonhero .sp-moon{font-size:3.6rem}
    /* 💜 neon tema sitelerde: bar altında 5 renkli şerit, kartlarda neon parıltı, aktif alt butonda ışık */
    html:not([data-skin])[data-site] :is(.cm-bar,.ws-bar,.fn-bar,.sy-bar){background-image:${SP_NEON};background-size:100% 3px;background-position:bottom;background-repeat:no-repeat}
    :where(html:not([data-skin])[data-site]) :is(.cm-card,.gi-card,.ga-card,.ws-row){box-shadow:0 0 0 1px rgba(181,127,214,.28),0 8px 22px -12px rgba(215,123,175,.6)}
    html:not([data-skin])[data-site] .sp-band{border-image:${SP_NEON} 1;border-width:0 0 0 4px;border-style:solid;border-radius:0 14px 14px 0}
    html:not([data-skin]) .app.site-nav .nav-site a.active b{filter:drop-shadow(0 0 7px #D77BAF)}
    html:not([data-skin])[data-site] :is(.cm-tabs,.ws-tabs) button.on{box-shadow:0 0 14px rgba(215,123,175,.55)}

    /* 🌹 Carmen.com: bordo + altın, serif, güvenilir ajans */
    /* açık temada .cm-site'ın koyu değişkenleri (stories.css) açık renge çevrilir; koyu temada sitenin kendi koyu görünümü */
    html:not([data-theme="dark"])[data-site="carmen"] .cm-site{--cm-bg:#fff7f2;--cm-card:#fff;--cm-line:rgba(194,24,91,.18);--cm-gold:#a8791a;--cm-txt:#3a1029;--cm-mute:#8a6a77;background:linear-gradient(180deg,#fff8f3,#fbeff3 60%);color:var(--cm-txt)}
    html:not([data-theme="dark"])[data-site="carmen"] .ws-site{background:linear-gradient(180deg,#fff8f3,#fbeff3 60%);color:#3a1029}
    html:not([data-theme="dark"])[data-site="carmen"] .cm-bar{background:rgba(255,248,243,.94)}html:not([data-theme="dark"])[data-site="carmen"] .cm-bar .cm-url{color:#8a6a77}
    html:not([data-theme="dark"])[data-site="carmen"] .cm-hero{background:linear-gradient(135deg,#fde3ee,#fff1e4);color:#7a1f4b;border-radius:0 0 28px 28px}
    html:not([data-theme="dark"])[data-site="carmen"] .cm-hero input{background:#fff;color:#3a1029}
    html:not([data-theme="dark"])[data-site="carmen"] .sp-hero{background:linear-gradient(135deg,#c2185b,#e0607e 60%,#f6a667)}
    html[data-site="carmen"] :is(.cm-hero h1,.cm-meta b,.sp-hero h1,.cm-sec h3){font-family:Georgia,'Times New Roman',serif}
    html[data-site="carmen"] .cm-card{border-radius:14px;border:1px solid #f0d9c4;background:#fff}
    html[data-site="carmen"] .sp-band{background:#fffaf3;border-color:#e8c9a0;color:#5a2a3c}
    html[data-theme="dark"][data-site="carmen"] .ws-site{background:linear-gradient(180deg,#1b0f15,#120a0f)}html[data-theme="dark"][data-site="carmen"] .cm-card{background:#22141b;border-color:#4a2a36}html[data-theme="dark"][data-site="carmen"] .sp-band{background:#22141b;color:#f3dbe4}
    html[data-theme="dark"][data-site="carmen"] .sp-hero{background:linear-gradient(135deg,#3a1029,#7a1f4b,#c2185b)}
    /* 🦇 Gothic: açıkta fildişi + kan kırmızısı, koyuda siyah; her iki temada çift çerçeve ve gri fotoğraflar */
    html[data-site="gothic"] :is(.cm-hero h1,.sp-hero h1,.cm-meta b,h3){font-family:'Palatino Linotype','Book Antiqua',Georgia,serif;letter-spacing:1px}
    html[data-site="gothic"] .cm-card{border-radius:4px;outline-offset:3px}
    html[data-site="gothic"] .cm-card img{filter:grayscale(.85) contrast(1.1);transition:filter .4s}html[data-site="gothic"] .cm-card:hover img{filter:none}
    html:not([data-theme="dark"])[data-site="gothic"] .cm-site{--cm-bg:#f5efee;--cm-card:#fffdfb;--cm-line:rgba(122,26,46,.25);--cm-gold:#8b1a2b;--cm-txt:#1f1218;--cm-mute:#6e5560;color:var(--cm-txt)}
    html:not([data-theme="dark"])[data-site="gothic"] :is(.cm-site,.ws-site){background:radial-gradient(circle at 50% 0,#f3e1e5,#f5efee 55%);color:#1f1218}
    html:not([data-theme="dark"])[data-site="gothic"] .cm-bar{background:rgba(245,239,238,.94)}
    html:not([data-theme="dark"])[data-site="gothic"] .cm-card{background:#fffdfb;border:1px solid #8b1a2b;outline:1px solid rgba(139,26,43,.35);color:#1f1218}
    html:not([data-theme="dark"])[data-site="gothic"] :is(.sp-hero,.cm-hero){background:linear-gradient(160deg,#f1dde2,#e6c9d0);color:#5a0f1e;border-bottom:1px solid #8b1a2b}
    html:not([data-theme="dark"])[data-site="gothic"] .sp-band{background:#fffdfb;border-color:#8b1a2b;color:#5a0f1e}
    html:not([data-theme="dark"])[data-site="gothic"] .sp-pick button.on{background:#8b1a2b}
    html:not([data-theme="dark"])[data-site="gothic"] .sp-sleep{background:radial-gradient(circle at 50% 20%,#f6e9f0,#e2cfdc 70%);color:#2a1430}
    html[data-theme="dark"][data-site="gothic"] :is(.cm-site,.ws-site){background:radial-gradient(circle at 50% 0,#2a1020,#0b070c 60%);color:#e9dce6}
    html[data-theme="dark"][data-site="gothic"] .cm-card{background:#140b12;border:1px solid #5a1424;outline:1px solid #2b0b14;color:#e9dce6}
    html[data-theme="dark"][data-site="gothic"] :is(.sp-hero,.cm-hero){background:linear-gradient(160deg,#3b0a17,#120609);color:#f1d7de;border-bottom:1px solid #7a1a2e}
    html[data-theme="dark"][data-site="gothic"] .sp-band{background:#160a12;border-color:#7a1a2e;color:#e7c9d3}html[data-theme="dark"][data-site="gothic"] .ws-sec{color:#e9dce6}
    html[data-theme="dark"][data-site="gothic"] .sp-pick button{background:#1d0f18;color:#f0d7e0;border-color:#5a1424}html[data-theme="dark"][data-site="gothic"] .sp-pick button.on{background:#8b0000}
    /* 🍓 Meisove: şeftali + nane, yuvarlak ve oyuncu */
    html:not([data-theme="dark"])[data-site="meisove"] .cm-site{--cm-bg:#fff6ee;--cm-card:#fff;--cm-line:rgba(255,122,89,.25);--cm-gold:#e0602f;--cm-txt:#4a2b1d;--cm-mute:#9a6b55;color:var(--cm-txt)}
    html:not([data-theme="dark"])[data-site="meisove"] .cm-bar{background:rgba(255,246,238,.94)}html:not([data-theme="dark"])[data-site="meisove"] .cm-hero input{background:#fff;color:#4a2b1d}
    html:not([data-theme="dark"])[data-site="meisove"] .cm-hero p{color:#fff;text-shadow:0 1px 4px rgba(120,40,10,.45)}
    html[data-site="meisove"] :is(.cm-site,.ws-site){background:linear-gradient(180deg,#fff3e8,#f1fff4)}
    html[data-site="meisove"] .cm-card{border-radius:24px;background:#fff;border:2px solid #ffd5c2;transition:transform .25s}html[data-site="meisove"] .cm-card:hover{transform:rotate(-1.2deg) scale(1.02)}
    html[data-site="meisove"] .cm-hero,html[data-site="meisove"] .sp-hero{background:linear-gradient(135deg,#ff7a59,#ffb347 50%,#7bd389);border-radius:0 0 32px 32px;color:#fff}
    html[data-site="meisove"] .sp-band{background:#fff;border:2px dashed #ffb199;color:#7a3a22;border-radius:20px}
    html[data-theme="dark"][data-site="meisove"] :is(.cm-site,.ws-site){background:linear-gradient(180deg,#24160f,#0f1a12)}html[data-theme="dark"][data-site="meisove"] .cm-card{background:#2a1c15;border-color:#6b3b28}
    /* 💼 Jobs: kurumsal mavi, köşeli kartlar */
    html[data-site="is"] .ws-site{background:#f3f2ef;font-family:'Segoe UI',system-ui,sans-serif}html[data-site="is"] :is(.ws-hero,.sp-hero){background:linear-gradient(135deg,#0a66c2,#004182);border-radius:8px}
    html[data-site="is"] .cm-card,html[data-site="is"] .ws-row{border-radius:8px;background:#fff;border:1px solid #dcdcdc}html[data-site="is"] .sp-band{background:#fff;border:1px solid #c7d7ea;border-left:4px solid #0a66c2;color:#1d2226;border-radius:8px}
    html[data-site="is"] .sp-pick button.on{background:#0a66c2}html[data-theme="dark"][data-site="is"] .ws-site{background:#1b1f23}html[data-theme="dark"][data-site="is"] :is(.cm-card,.ws-row,.sp-band){background:#24292e;border-color:#38414a;color:#e6edf3}
    /* 🎓 School: çizgili defter, mor kalem, bantlı kartlar */
    html[data-site="okul"] .ws-site{background:repeating-linear-gradient(#fdfcf7 0 27px,#d6e4f5 27px 28px);font-family:'Comic Sans MS','Segoe Print','Segoe UI',sans-serif}
    html[data-site="okul"] .cm-card{background:#fff;border-radius:4px;transform:rotate(-.6deg);box-shadow:2px 3px 0 rgba(94,53,177,.25)}html[data-site="okul"] .cm-card:nth-child(even){transform:rotate(.7deg)}
    html[data-site="okul"] .cm-card::before{content:'';position:absolute;top:-8px;left:50%;width:60px;height:18px;margin-left:-30px;background:rgba(255,235,130,.85);z-index:3;transform:rotate(-3deg)}
    html[data-site="okul"] :is(.ws-hero,.sp-hero){background:#5e35b1;border-radius:6px;box-shadow:4px 4px 0 #311b92}html[data-site="okul"] .sp-band{background:#fffde7;border:1px solid #e6d36a;color:#4a3c00;border-radius:4px}
    html[data-theme="dark"][data-site="okul"] .ws-site{background:repeating-linear-gradient(#17161d 0 27px,#262a3a 27px 28px)}html[data-theme="dark"][data-site="okul"] .cm-card{background:#211e2b}
    /* ✨ Impact: yıldızlı lacivert, altın çerçeve */
    html[data-site="impact"] :is(.gi-card,.ws-row,.ws-sec){border-color:#d3bc8e}html[data-site="impact"] .gi-card{border:1px solid #d3bc8e;box-shadow:inset 0 0 0 3px rgba(211,188,142,.15)}
    html[data-site="impact"] .sp-hero{background:linear-gradient(135deg,#283a78,#6a4fb3 60%,#d3bc8e);border:1px solid #d3bc8e}
    html:not([data-theme="dark"])[data-site="impact"] .ws-site{background:radial-gradient(1.5px 1.5px at 20% 30%,#d3bc8e 50%,transparent 51%),radial-gradient(1px 1px at 70% 60%,#b9a3e3 50%,transparent 51%),linear-gradient(180deg,#f6f3ff,#efe9fb 60%,#f8f1e3);background-size:180px 180px,240px 240px,auto;color:#1d2550}
    html:not([data-theme="dark"])[data-site="impact"] .sp-band{background:#fffdf6;border-color:#d3bc8e;color:#3a2f12}
    html[data-theme="dark"][data-site="impact"] .ws-site{background:radial-gradient(1px 1px at 20% 30%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 70% 60%,#fff 50%,transparent 51%),radial-gradient(1.5px 1.5px at 40% 80%,#ffe9a8 50%,transparent 51%),linear-gradient(180deg,#0f1630,#1d2550 60%,#2c2457);background-size:180px 180px,240px 240px,300px 300px,auto;color:#eef}
    html[data-theme="dark"][data-site="impact"] .sp-band{background:rgba(15,22,48,.8);border-color:#d3bc8e;color:#f4e6c3}
    /* 🎰 Gasino: açıkta krem + altın + yeşil çuha şeridi, koyuda yeşil çuha + Vegas ışığı */
    html[data-site="gasino"] .ga-card,html[data-site="gasino"] .ws-row{border:1px solid #d4af37;border-radius:14px}
    html[data-site="gasino"] .sp-hero{background:linear-gradient(135deg,#0b3a22,#1f7a4a 55%,#d4af37);border:2px solid #d4af37;text-shadow:0 0 12px rgba(255,213,79,.6)}
    html:not([data-theme="dark"])[data-site="gasino"] .ws-site{background:linear-gradient(180deg,#f3f8f1,#fbf6e6);color:#14301f}
    html:not([data-theme="dark"])[data-site="gasino"] :is(.ga-card,.ws-row){background:#fffdf5;color:#14301f;box-shadow:inset 4px 0 0 #1f7a4a}
    html:not([data-theme="dark"])[data-site="gasino"] .sp-band{background:#fffdf5;border:1px solid #d4af37;color:#5a4300}
    html[data-theme="dark"][data-site="gasino"] .ws-site{background:radial-gradient(circle at 50% 0,#1f7a4a,#0b3a22 55%,#06200f);color:#f6eccd}
    html[data-theme="dark"][data-site="gasino"] :is(.ga-card,.ws-row){background:rgba(0,0,0,.35);color:#f6eccd}
    html[data-theme="dark"][data-site="gasino"] .sp-band{background:#0d2a19;border:1px solid #d4af37;color:#ffe08a;box-shadow:0 0 14px rgba(212,175,55,.35)}
    /* ⛪ Church: taş + parşömen, kemerli kartlar, mum ışığı */
    html[data-site="kilise"] .ws-site{background:linear-gradient(180deg,#efe6d4,#d9ccb3);font-family:Georgia,'Times New Roman',serif;color:#3b2f22}
    html[data-site="kilise"] .cm-card{border-radius:50% 50% 10px 10px/22% 22% 10px 10px;background:#fbf6ea;border:1px solid #b8a27a;overflow:hidden}
    html[data-site="kilise"] .sp-hero{background:linear-gradient(180deg,#3b2a1a,#6b4a22);border-radius:50% 50% 16px 16px/18% 18% 16px 16px;text-align:center}
    html[data-site="kilise"] .sp-band{background:#fbf6ea;border-color:#b8a27a;color:#4a3820;box-shadow:0 0 18px rgba(255,190,90,.35)}
    html[data-theme="dark"][data-site="kilise"] .ws-site{background:linear-gradient(180deg,#1f1a14,#120f0b);color:#e8dcc4}html[data-theme="dark"][data-site="kilise"] :is(.cm-card,.sp-band){background:#2a2219;color:#e8dcc4}
    /* 🚜 Farm: saman + ahşap tabela */
    html[data-site="ciftlik"] .ws-site{background:linear-gradient(180deg,#fff4d6,#f3e2b3)}html[data-site="ciftlik"] .cm-card{border-radius:10px;background:#fffaf0;border:3px solid #a1744a;box-shadow:0 4px 0 #6d4c2f}
    html[data-site="ciftlik"] .cm-rules{background:repeating-linear-gradient(0deg,#b07c4f 0 22px,#a36f43 22px 24px);color:#fff6e0;padding:12px;border-radius:8px;border:3px solid #6d4c2f}
    html[data-site="ciftlik"] .sp-hero{background:linear-gradient(135deg,#8d6e3f,#c49a5a);border:3px solid #6d4c2f}html[data-site="ciftlik"] .sp-band{background:#fff8e1;border:2px solid #a1744a;color:#5d4037}
    html[data-theme="dark"][data-site="ciftlik"] .ws-site{background:linear-gradient(180deg,#221b10,#15110a)}html[data-theme="dark"][data-site="ciftlik"] .cm-card{background:#2b2216}
    /* 💆 Massage: adaçayı + pastel, çok yumuşak */
    html[data-site="masaj"] .ws-site{background:linear-gradient(180deg,#eef5ef,#f7f1ea)}html[data-site="masaj"] .cm-card{border-radius:28px;background:#fff;border:0;box-shadow:0 12px 28px -14px rgba(80,120,90,.45)}
    html[data-site="masaj"] .sp-hero{background:linear-gradient(135deg,#6b8f71,#a3c4a8 60%,#e8d5c4);border-radius:28px}html[data-site="masaj"] .sp-band{background:#fff;border:0;color:#3d5a43;border-radius:999px;box-shadow:0 6px 18px -10px rgba(80,120,90,.6)}
    html[data-site="masaj"] .sp-pick button.on{background:#6b8f71}html[data-theme="dark"][data-site="masaj"] .ws-site{background:linear-gradient(180deg,#121a14,#1a1612)}html[data-theme="dark"][data-site="masaj"] :is(.cm-card,.sp-band){background:#1d261f;color:#d7e8da}
    /* 🐍 Secret: koyu mor, bulanık fotoğraflar, mono kodlar */
    html[data-site="gizli"] .cm-card{border-radius:12px}html[data-site="gizli"] .cm-card img{filter:blur(5px) saturate(.7);transition:filter .3s}html[data-site="gizli"] .cm-card:hover img{filter:none}
    html[data-site="gizli"] .sp-hero{background:linear-gradient(135deg,#2a0f3d,#5b1f6e);font-family:ui-monospace,Consolas,monospace}html[data-site="gizli"] .sp-band{font-family:ui-monospace,Consolas,monospace}
    html:not([data-theme="dark"])[data-site="gizli"] .ws-site{background:linear-gradient(180deg,#f6f0fb,#efe6f6);color:#2a1438}
    html:not([data-theme="dark"])[data-site="gizli"] .cm-card{background:#fff;border:1px solid #d9c3ef;color:#2a1438}
    html:not([data-theme="dark"])[data-site="gizli"] .sp-band{background:#fff;border-color:#b48fd6;color:#4a2266}
    html:not([data-theme="dark"])[data-site="gizli"] .ws-row{background:#fbf8fe;color:#2a1438;border-color:#e2d2f0}
    html[data-theme="dark"][data-site="gizli"] .ws-site{background:linear-gradient(180deg,#130a1c,#07040b);color:#e6dcf0}
    html[data-theme="dark"][data-site="gizli"] .cm-card{background:#1a1024;border:1px solid #3d2257;color:#e6dcf0}
    html[data-theme="dark"][data-site="gizli"] .sp-band{background:#1a1024;border-color:#5b1f6e;color:#d9c3ef}
    html[data-theme="dark"][data-site="gizli"] .ws-row{background:#1a1024;color:#e6dcf0;border-color:#3d2257}
    /* 🩺 Klinik: steril beyaz-mavi, sol mavi şerit */
    html[data-site="klinik"] .ws-site{background:#f5f9fc}html[data-site="klinik"] :is(.cm-card,.ws-row){background:#fff;border:1px solid #dbe7f1;border-left:5px solid #1e88e5;border-radius:6px}
    html[data-site="klinik"] .sp-hero{background:linear-gradient(135deg,#1565c0,#42a5f5);border-radius:8px}html[data-site="klinik"] .sp-band{background:#fff;border:1px solid #bbdefb;border-left:5px solid #1e88e5;color:#0d3c61;border-radius:6px;font-family:ui-monospace,Consolas,monospace}
    html[data-theme="dark"][data-site="klinik"] .ws-site{background:#0f1720}html[data-theme="dark"][data-site="klinik"] :is(.cm-card,.ws-row,.sp-band){background:#17222e;color:#d6e6f5;border-color:#24425e}
  </style>`;

