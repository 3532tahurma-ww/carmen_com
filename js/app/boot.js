  /* ---------- Telefona yükleme (PWA) ---------- */
  let installPrompt = null;
  const standalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
      // yerel düzenleme: eski sürümü göstermesin diye çevrimdışı önbellek kaldırılır
      navigator.serviceWorker.getRegistrations().then(rs => rs.forEach(r => r.unregister())).catch(() => {});
      if (window.caches) caches.keys().then(ks => ks.forEach(k => caches.delete(k))).catch(() => {});
    } else {
      window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
      // yeni sürüm devreye girince sayfa bir kez kendini yeniler (eski dosyalarla kalmasın)
      let reloaded = false;
      const hadController = !!navigator.serviceWorker.controller;
      navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadController && !reloaded) { reloaded = true; location.reload(); } });
    }
  }
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    installPrompt = e;
    if (ui.route && ui.route.name === 'me') renderMe();
  });

  function installCard() {
    if (standalone() || !installPrompt) return '';
    return `<div class="card install"><span>📲</span><div><b>Carmen'i telefonuna yükle</b><small>Ana ekrandan uygulama gibi açılır, internetsiz de çalışır.</small></div><button class="btn sm pink" id="installBtn">Yükle</button></div>`;
  }

  /* ---------- 📜 Hikâye Modu (js/data/story.js Stories.STORY): Taréque'nin Carmen'deki ilk dönemi ----------
   * GTA gibi: görev adımları şehirde (go → city.js 📜 işareti, varınca api.questIn = hkCityIn) ve sohbette (sc → th.site.k 'hk', SITE_CHAT.hk) ilerler.
   * Hikâye karakterleri gerçek karakterdir (c.story = id, ilk sahnede hkChar ile oluşur); sahne onunla sohbette (2+ kişi: hikâye grubu) akar.
   * Görev günlüğü Ben → 📜 Hikâyeler (hkQuestCard), dersleri CarmenEvents → 📜 Hikâye (renderEventsStory).
   * Durum: S().user.story { done, at (görev → adım), sc (izlenen sahne), aff, heat, flags, pics, ids (hikâye id → karakter id), track, live } */
  const HK = () => Stories.STORY || { CHARS: {}, HEAT: [], CH: [], QUESTS: [], SCENES: {} };
  function hkSt() {
    const u = S().user;
    if (!u.story || typeof u.story !== 'object') u.story = {};
    const st = u.story;
    ['done', 'at', 'sc', 'aff', 'heat', 'flags', 'pics', 'ids'].forEach(k => { if (!st[k] || typeof st[k] !== 'object') st[k] = {}; });
    return st;
  }
  const hkQ = id => HK().QUESTS.find(q => q.id === id);
  const hkOpen = q => (q.need || []).every(n => hkSt().done[n]);
  const hkQOf = sid => HK().QUESTS.find(q => q.steps.some(s => s.sc === sid));
  const hkChOf = q => HK().CH.find(c => c.id === q.ch) || {};
  const hkStepOf = q => q.steps[hkSt().at[q.id] || 0] || null;
  const hkAvail = () => HK().QUESTS.filter(q => !hkSt().done[q.id] && hkOpen(q));
  const hkTracked = () => { const st = hkSt(), a = hkAvail(); return a.find(q => q.id === st.track) || a[0] || null; };
  const hkAff = id => Math.min(10, hkSt().aff[id] || 0);
  const hkHeat = id => Math.min(6, hkSt().heat[id] || 0);
  const hkHeatTag = id => { const h = HK().HEAT[hkHeat(id)] || ['', '']; return `${h[1]} ${h[0]}`; };
  const hkInH = (h, w) => !w || (w[0] <= w[1] ? h >= w[0] && h < w[1] : h >= w[0] || h < w[1]);
  const hkWhen = w => w.f ? !!hkSt().flags[w.f] : w.h ? hkHeat(w.h[0]) >= w.h[1] : w.a ? hkAff(w.a[0]) >= w.a[1] : true;
  const hkGoTxt = s => s ? (s.go ? `🗺️ ${s.t}` : `💬 ${(HK().SCENES[s.sc] || {}).t || ''}`) : '';
  // 🖼️ fotoğraf seti: CHARS.set ile aynı adlı set varsa o, yoksa karakterlerde kullanılmayan bir set (bir kez seçilir, sabit kalır)
  function hkPic(id) {
    const st = hkSt(), C = HK().CHARS[id] || {};
    let s = SETS.find(x => x.id === (st.pics[id] || C.set));
    if (!s && SETS.length) {
      const used = new Set([...chars().map(c => c.set).filter(Boolean), ...Object.values(st.pics)]);
      const free = SETS.filter(x => !used.has(x.id)), pool = free.length ? free : SETS;
      let h = 0; for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
      s = pool[h % pool.length]; st.pics[id] = s.id; save();
    }
    return s ? { photo: photoUrl(s, s.profile), album: [s.profile, ...(s.photos || [])].filter(Boolean).slice(0, 8).map(f => photoUrl(s, f)) } : { photo: '', album: [] };
  }
  // 🧍 hikâye karakterinin sabit görünüşü (story.js look): look trait'leri her açılışta zorlanır (aynı gruptaki başka değer silinir, diğer trait'ler kalır);
  // renk + kıyafet look değişince (c.hkLook imzası) yeniden yazılır
  function hkLook(c, C) {
    const L = C && C.look;
    if (!c || !L) return false;
    const grp = t => (/^([^:]+):/.exec(t) || [])[1], gs = new Set(L.traits.map(grp).filter(Boolean));
    const tr = (c.traits || []).filter(t => !gs.has(grp(t)) && !L.traits.includes(t)).concat(L.traits);
    let ch = tr.length !== (c.traits || []).length || tr.some((t, i) => t !== c.traits[i]);
    if (ch) c.traits = tr;
    const sig = JSON.stringify([L.colors, L.outfit]);
    if (c.hkLook !== sig) { if (L.colors) c.colors = L.colors.slice(); if (L.outfit) c.outfit = { ...L.outfit }; c.hkLook = sig; ch = true; }
    return ch;
  }
  function hkSync() {
    const D = HK().CHARS;
    if (chars().filter(c => c.story && hkLook(c, D[c.story])).length) save();
  }
  // 👤 hikâye karakteri = gerçek karakter (Rehber'de, şehirde, profilde); ilk sahnede oluşur
  function hkChar(id) {
    const st = hkSt(), C = HK().CHARS[id];
    let c = st.ids[id] && byId(st.ids[id]);
    if (c) { if (hkLook(c, C)) save(); return c; }
    c = chars().find(x => x.story === id);
    if (!c && C) {
      const P = hkPic(id);
      c = Object.assign(blankChar(), { id: Store.uid(), name: C.n, age: String(C.age), city: 'Carmen', job: C.role.split(' · ').pop(), bio: C.about, about: C.about,
        photo: P.photo, album: P.album, mod: 'amor', set: st.pics[id] || '', story: id, src: 'hikaye', created: Date.now() });
      chars().push(c);
    }
    if (c) { hkLook(c, C); st.ids[id] = c.id; save(); }
    return c;
  }
  // 💬 sahnenin sohbeti: tek kişi → onun 📜 Hikâye sohbeti, 2+ → hikâye grubu
  function hkThread(ids) {
    const cs = ids.map(hkChar).filter(Boolean);
    if (cs.length === 1) { const c = cs[0]; let t = threadsOf(c).find(x => x.hk); if (!t) { t = newThread(c, '📜 Hikâye'); t.hk = 1; } return t; }
    const mem = cs.map(c => c.id);
    let t = groups().find(g => g.gsrc === 'hikaye' && g.members.length === mem.length && mem.every(m => g.members.includes(m)));
    if (!t) { t = { id: Store.uid(), group: true, gsrc: 'hikaye', hk: 1, members: mem, title: `📜 ${cs.map(c => c.name.split(' ')[0]).join(' & ')}`, created: Date.now(), opened: 0 }; threads().push(t); }
    return t;
  }
  function hkStart(sid) {
    const D = HK(), sc = D.SCENES[sid];
    if (!sc) return;
    const q = hkQOf(sid), t = hkThread(sc.who && sc.who.length ? sc.who : [q.who]), st = hkSt();
    if (!(t.site && t.site.k === 'hk' && t.site.sid === sid && !t.site.done))
      t.site = { k: 'hk', sid, qid: q ? q.id : '', q: JSON.parse(JSON.stringify(sc.s)), i: 0, out: [{ from: 'sys', text: `📜 ${q ? `${q.ic} ${q.t} · ` : ''}🎬 ${sc.t}\n🕰️ ${sc.time} · ${sc.at}` }], wait: null, ev: null, end: 0 };
    st.live = t.id; if (q) st.track = q.id;
    t.act = null; t.plan = null; // hikâye sohbetinde 🎬 normal sahne / 📋 plan kalmasın
    save();
    if (location.hash === `#/chat/${t.id}`) render(); else location.hash = `#/chat/${t.id}`;
  }
  // etki: a yakınlık +, h arzu + (bölüm sınırına kadar), hm arzu en az, f bayrak → not satırı
  function hkFx(fx, cap) {
    // cap: { n: bölüm sınırı, per: { karakter: sınır } } (CH.cap / CH.capc)
    const st = hkSt(), C = HK().CHARS, H = HK().HEAT, nm = k => (C[k] || {}).n || k, out = [];
    const lim = k => !cap ? 6 : cap.per && cap.per[k] != null ? cap.per[k] : cap.n == null ? 6 : cap.n;
    Object.entries(fx.a || {}).forEach(([k, v]) => { const b = hkAff(k); st.aff[k] = Math.min(10, b + v); if (st.aff[k] > b) out.push(`💗 ${nm(k)} +${st.aff[k] - b}`); });
    Object.entries(fx.h || {}).forEach(([k, v]) => { const b = hkHeat(k), n = Math.max(b, Math.min(lim(k), b + v)); if (n > b) { st.heat[k] = n; out.push(`${H[n][1]} ${nm(k)} · ${H[n][0]}`); } });
    Object.entries(fx.hm || {}).forEach(([k, v]) => { const b = hkHeat(k); if (b < v) { st.heat[k] = v; out.push(`${H[v][1]} ${nm(k)} · ${H[v][0]}`); } });
    [].concat(fx.f || []).forEach(f => { st.flags[f] = 1; });
    return out;
  }
  const hkCap = S => { const q = hkQ(S.qid), ch = q && hkChOf(q); return ch ? { n: ch.cap, per: ch.capc } : null; };
  const hkVis = o => !o.w || hkWhen(o.w); // seçenek kapısı (w: { f } | { h } | { a })
  const hkNote = (S, fx) => { const o = hkFx(fx, hkCap(S)); if (o.length) S.out.push({ from: 'sys', text: o.join(' · ') }); };
  function hkMsg(t, s) {
    const [k, x] = s, D = HK();
    if (k === 'n') return { from: 'sys', text: x };
    if (k === 'cut') return { from: 'sys', text: `📱 ${x}` };
    if (k === 'm') return { from: 'me', text: x };
    const id = hkSt().ids[k], mem = t.group ? t.members : [t.charId];
    if (id && mem.includes(id)) return { from: 'her', ...(t.group ? { who: id } : {}), text: x };
    return { from: 'sys', text: `🗨️ ${(D.CHARS[k] || {}).n || k}: “${x}”` };
  }
  // ▶ kuyruk: görünür mesaj, seçim (wait), olay teklifi (ev) ya da son gelene kadar ilerler
  function hkFill(t) {
    const S = t.site;
    while (!S.out.length && !S.wait && !S.ev && !S.end) {
      if (S.i >= S.q.length) { hkEnd(t); break; }
      const s = S.q[S.i];
      if (s && s.when) { S.q.splice(S.i, 1, ...(hkWhen(s.when) ? s.s || [] : s.e || [])); continue; }
      S.i++;
      if (!s) continue;
      if (s.fx) { hkNote(S, s.fx); continue; }
      if (s.q) { S.wait = s; break; }
      if (s.ev) { if (evFind(s.ev)) S.ev = s; continue; }
      S.out.push(hkMsg(t, s));
    }
    return S.out[0] || null;
  }
  function hkEnd(t) {
    const S = t.site, st = hkSt(), q = hkQ(S.qid), D = HK();
    S.end = 1; st.sc[S.sid] = Date.now();
    if (!q) return;
    const i = q.steps.findIndex(s => s.sc === S.sid);
    if ((st.at[q.id] || 0) <= i) st.at[q.id] = i + 1;
    const nx = q.steps[st.at[q.id]];
    if (nx && nx.sc) { S.chain = nx.sc; S.out.push({ from: 'sys', text: `🎬 ${D.SCENES[S.sid].t} bitti · sıradaki sahne: ${D.SCENES[nx.sc].t}` }); return; }
    if (nx && nx.go) { S.out.push({ from: 'sys', text: `🗺️ Sıradaki: ${nx.t} · 🏙️ şehirde 📜 işaretine git` }); return; }
    st.done[q.id] = Date.now();
    if (q.pay) bankAdd(q.pay, `📜 Hikâye: ${q.t}`);
    const nq = hkTracked(); st.track = nq ? nq.id : '';
    const chEnd = !D.QUESTS.some(x => x.ch === q.ch && !st.done[x.id]);
    const nch = D.CH.find(c => c.id === q.ch + 1);
    S.out.push({ from: 'sys', text: `✅ Görev tamamlandı: ${q.ic} ${q.t}${q.pay ? ` · 💰 +${q.pay.toLocaleString('tr-TR')}₺` : ''}${chEnd ? `\n🏁 ${hkChOf(q).n} bitti${nch ? ` · ${nch.ic} ${nch.n}: ${nch.t}${nch.soon ? ' yakında' : ' başladı'}` : ''}` : ''}${nq ? `\n🗺️ Sıradaki görev: ${nq.ic} ${nq.t} · ${hkGoTxt(hkStepOf(nq))}` : ''}` });
    notify(`Görev tamamlandı: ${q.t}`, '📜');
  }
  // 💬 sohbet çubuğu (SITE_CHAT.hk): görev → sahne şeridi, seçimler, olay teklifi, devam
  function hkBar(th) {
    const S = th.site, D = HK(), sc = D.SCENES[S.sid] || {}, q = hkQ(S.qid);
    const head = `<button type="button" class="site-steps" data-sact="info">📜 <b>${esc(q ? q.t : 'Hikâye')}</b> → <span>🎬 ${esc(sc.t || '')}</span><i>›</i></button>`;
    if (S.wait) return `${head}<div class="site-sum">❔ ${esc(S.wait.q)}</div><div class="site-qa">${S.wait.o.map((o, i) => hkVis(o) ? `<button type="button" class="hot" data-sact="pick" data-v="${i}">${esc(o.x)}</button>` : '').join('')}</div>`;
    if (S.ev) { const e = evFind(S.ev.ev); return `${head}<div class="site-qa"><button type="button" class="hot" data-sact="ev">🎬 ${esc(S.ev.x || 'Olay')}: ${e ? `${evEmo(e)}${esc(e.title)}` : esc(S.ev.ev)}</button><button type="button" data-sact="go">▸ Devam</button></div>`; }
    if (S.end && !S.out.length) return S.chain ? `${head}<div class="site-qa"><button type="button" class="hot" data-sact="chain">▸ Sonraki sahne: ${esc((D.SCENES[S.chain] || {}).t || '')}</button></div>` : '';
    return `${head}<div class="site-qa"><button type="button" class="hot" data-sact="go">▸ Devam</button></div>`;
  }
  function hkPlay(th, api) {
    api.flow(() => hkFill(th), () => { th.site.out.shift(); }, () => {
      const S = th.site;
      if (S.end && !S.out.length) {
        if (!S.chain) S.done = 1;
        else setTimeout(() => { if (th.site === S && !S.done && openThread === th && ui.route.name === 'chat') { S.done = 1; hkStart(S.chain); } }, 1800);
      }
      save(); api.redraw();
    });
  }
  function hkAct(th, a, v, api) {
    const S = th.site;
    if (a === 'info') { location.hash = '#/me/hikaye'; return; }
    if (a === 'chain') { const n = S.chain; S.done = 1; save(); hkStart(n); return; }
    if (a === 'pick' && S.wait) {
      const o = S.wait.o[+v];
      if (!o || !hkVis(o)) return;
      S.wait = null;
      S.out.push({ from: 'me', text: o.x });
      hkNote(S, o);
      if (o.r) S.q.splice(S.i, 0, ...JSON.parse(JSON.stringify(o.r)));
    }
    // 🎬 olay teklifi: olay sistemi çalışmaz (bot cevabı, mekân, sahne yok); sohbete olay kartı + sahneye özel satırlar (s.r) + etkiler (s.fx)
    if (a === 'ev' && S.ev) {
      const s = S.ev, e = evFind(s.ev);
      S.ev = null;
      if (e) S.out.push({ from: 'me', text: `${e.emojis ? e.emojis + ' ' : ''}${e.title}`, ev: e.id, evc: { title: e.title, emojis: e.emojis || '', color: e.color || '', level: '' }, hk: 1 });
      hkNote(S, s);
      if (s.r) S.q.splice(S.i, 0, ...JSON.parse(JSON.stringify(s.r)));
    }
    if (a === 'go') S.ev = null;
    save();
    hkPlay(th, api);
  }
  // ✍️ sahne sırasında yazdığına sahnenin baş karakteri kendi ağzıyla kısa cevap verir (CHARS.hold), sonra sahne kaldığı yerden sürer
  function hkSay(th, api) {
    const S = th.site, D = HK(), sc = D.SCENES[S.sid] || {}, st = hkSt();
    const k = (sc.who || []).find(x => st.ids[x] && (th.group ? th.members : [th.charId]).includes(st.ids[x])), C = k && D.CHARS[k];
    if (C && (C.hold || []).length) { S.hi = (S.hi || 0) + 1; S.out.push({ from: 'her', ...(th.group ? { who: st.ids[k] } : {}), text: C.hold[S.hi % C.hold.length] }); }
    save();
    setTimeout(() => hkPlay(th, api), 300);
  }
  const hkChatOpen = (th, api) => { const S = th.site; if (S && !S.done && !S.wait && !S.ev && (S.out.length || !S.end)) hkPlay(th, api); };

  // 🏙️ şehir: işaretler + takip edilen hedef (hud); varınca adım ilerler, sıradaki sahne sohbette başlar
  function hkCity(h) {
    const tr = hkTracked(), list = [];
    hkAvail().forEach(q => { const s = hkStepOf(q); if (s && s.go) list.push({ k: s.go, ic: q.ic, t: s.t, tr: !!tr && tr.id === q.id, ok: hkInH(h, s.h), hn: s.hn || '' }); });
    let hud = null;
    if (tr) { const s = hkStepOf(tr); hud = s && s.go ? { k: s.go, t: `${tr.t}: ${s.t}`, ok: hkInH(h, s.h), hn: s.hn || '' } : { k: null, t: `${tr.t}: 💬 sahneye dön` }; }
    return { list, hud };
  }
  function hkCityIn(k, h) {
    const st = hkSt(), a = hkAvail().filter(q => { const s = hkStepOf(q); return s && s.go === k; });
    if (!a.length) return false;
    const tr = hkTracked(), q = a.find(x => tr && x.id === tr.id) || a[0], s = hkStepOf(q);
    if (!hkInH(h, s.h)) { notify(`⏰ ${s.hn || 'Şimdi değil'}`, '📜'); return false; }
    st.at[q.id] = (st.at[q.id] || 0) + 1; st.track = q.id; save();
    const nx = hkStepOf(q);
    if (nx && nx.sc) { notify(`${q.ic} ${q.t}`, '📜'); setTimeout(() => hkStart(nx.sc), 500); }
    return true;
  }
  function hkCityGo() {
    const st = hkSt(), t = st.live && threadById(st.live);
    if (t && t.site && t.site.k === 'hk' && !t.site.done) { location.hash = `#/chat/${t.id}`; return; }
    const tr = hkTracked(), s = tr && hkStepOf(tr);
    if (s && s.sc) hkStart(s.sc); else location.hash = '#/sehir';
  }
  // #/hikaye/t-<görev> takip et → şehir · #/hikaye/go kaldığın yer · gerisi → Ben → 📜 Hikâyeler
  function renderStory(id) {
    const r = String(id || '');
    if (r.startsWith('t-') && hkQ(r.slice(2))) { hkSt().track = r.slice(2); save(); location.replace('#/sehir'); return; }
    if (r === 'go') { const tr = hkTracked(), s = tr && hkStepOf(tr); if (!s || s.go) location.replace('#/sehir'); else hkCityGo(); return; }
    ui.meTab = 'hikaye';
    location.replace('#/me/hikaye');
  }
  // 📜 Ben → Hikâyeler: hikâye kapakları + altında görev günlüğü (hkQuestCard)
  function meStories() {
    const D = HK(), st = hkSt(), tr = hkTracked(), n = D.QUESTS.length, nDone = D.QUESTS.filter(q => st.done[q.id]).length;
    const ts = tr && hkStepOf(tr), go = tr ? '#/hikaye/go' : '#/me/hikaye', toLog = `onclick="document.getElementById('hkLog').scrollIntoView({ behavior: 'smooth' })"`;
    return `<style>
        .me-body[data-tab="hikaye"] .me-sec[data-sec="hikaye"] { display: block; }
        .st-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 12px; }
        .st-card { display: flex; flex-direction: column; border: 1px solid var(--line); border-radius: 16px; overflow: hidden; background: var(--chip); }
        .st-cover { display: block; width: 100%; aspect-ratio: 2 / 3; object-fit: cover; background: #1a0620; }
        .st-body { display: flex; flex-direction: column; gap: 6px; padding: 12px; }
        .st-body small { color: var(--muted); }
      </style>
      <div class="card" style="margin-bottom:12px">
        <div class="sec-title" style="margin-top:0">📜 Hikâyeler</div>
        <div class="about">GTA gibi oynanan hikâyeler: görevler 🏙️ şehirde başlar, sahneler kızlarla 💬 sohbette akar. Görev günlüğü aşağıda.</div>
      </div>
      <div class="st-list">
        <div class="st-card">
          <a href="${go}"${tr ? '' : ` ${toLog}`}><img class="st-cover" src="icons/hikaye-1-kapak.jpg" alt="Carmen'e Hoş Geldin" loading="lazy"></a>
          <div class="st-body">
            <b>📜 Carmen'e Hoş Geldin</b>
            <small>Taréque, kadınların çoğunlukta olduğu Carmen'e üniversite okumaya geldi.</small>
            <small>✅ ${nDone}/${n} görev</small>
            <div class="qs-bar"><span style="width:${n ? Math.round(nDone / n * 100) : 0}%"></span></div>
            ${tr ? `<small>⭐ ${esc(tr.ic)} ${esc(tr.t)} · ${esc(hkGoTxt(ts))}</small>` : ''}
            ${tr ? `<a class="btn primary block" href="${go}">▶️ Devam et</a>` : `<button type="button" class="btn primary block" ${toLog}>🗺️ Görev seç</button>`}
            <a class="btn ghost block" href="#/events/hikaye">🎓 Nasıl oynanır</a>
          </div>
        </div>
      </div>
      <div id="hkLog" style="margin-top:12px">${hkQuestCard()}</div>`;
  }
  // 📜 Ben → Hikâyeler: hikâye görev günlüğü (meStories altında)
  function hkQuestCard() {
    const D = HK(), st = hkSt(), tr = hkTracked(), nDone = D.QUESTS.filter(q => st.done[q.id]).length;
    const row = q => {
      const done = !!st.done[q.id], open = hkOpen(q), s = hkStepOf(q), on = !!tr && tr.id === q.id;
      return `<div class="qs-row qs-${done ? 'paid' : open ? 'open' : 'lock'}"${on ? ' style="border-color:var(--pink)"' : ''}><i class="qs-ic">${open || done ? q.ic : '🔒'}</i>
        <div class="qs-info"><b>${esc(q.t)}</b><small>${esc(done || !open ? q.d : hkGoTxt(s))}</small>${open && !done ? `<small>👤 ${esc((D.CHARS[q.who] || {}).n || '')}${s && s.hn ? ` · ⏰ ${esc(s.hn)}` : ''}</small>` : ''}</div>
        ${done ? '<span class="qs-ok">✅</span>' : open ? `<a class="btn ${on ? 'primary' : 'ghost'} sm" href="#/hikaye/t-${q.id}">${on ? '🗺️ Şehirde' : '⭐ Takip et'}</a>` : `<small class="qs-pay">💰 ${(q.pay || 0).toLocaleString('tr-TR')}₺</small>`}</div>`;
    };
    const people = Object.keys(D.CHARS).map(k => [k, D.CHARS[k], st.ids[k] && byId(st.ids[k])]).filter(x => x[2]);
    const ts = tr && hkStepOf(tr);
    return `<div class="card" style="margin-bottom:12px">
      <div class="sec-title" style="margin-top:0">📜 Hikâye: Carmen'e Hoş Geldin <small>· ${nDone}/${D.QUESTS.length}</small></div>
      <div class="about">Taréque, kadınların çoğunlukta olduğu Carmen'e üniversite okumaya geldi. Görevler şehirde başlar: 🏙️ Şehir'de sarı 📜 işaretine git, sahne o kızla sohbette akar. Seçimler 💗 yakınlığı ve 🔥 arzuyu değiştirir. 🎓 <a href="#/events/hikaye">CarmenEvents → 📜 Hikâye</a></div>
      ${tr ? `<p style="margin:10px 0 0"><b>⭐ ${esc(tr.ic)} ${esc(tr.t)}</b> <small>· ${esc(hkGoTxt(ts))}</small><br><small>${esc(tr.story)}</small></p>
        <a class="btn primary block" style="margin-top:8px" href="#/hikaye/go">${ts && ts.go ? '🗺️ Şehirde hedefe git' : '💬 Sahneye dön'}</a>` : ''}
      ${D.CH.map(ch => { const qs = D.QUESTS.filter(q => q.ch === ch.id); return `<div class="sec-title">${ch.ic} ${esc(ch.n)} · ${esc(ch.t)}${ch.soon ? ' <small>· 🔜 yakında</small>' : ''}</div>${qs.length ? `<div class="qs-grid">${qs.map(row).join('')}</div>` : ''}`; }).join('')}
      ${people.length ? `<div class="sec-title">💞 Karakterler</div><div class="qs-grid">${people.map(([k, C, c]) => `<a class="qs-row" href="#/p/${c.id}" style="text-decoration:none;color:inherit"><span style="display:flex;gap:8px;align-items:center">${avatar(c, 36)}<b>${esc(C.n)}</b></span><small>💗 ${hkAff(k)}/10 · ${esc(hkHeatTag(k))}</small></a>`).join('')}</div>` : ''}
    </div>`;
  }

  // 🎓 CarmenEvents → 📜 Hikâye: bölümler, görevler (şehir adımı + sahneler), sahne dersleri (#/events/hk-<sahne>)
  const hkPlace = k => { const b = Stories.City && [...(Stories.City.BLD || []), ...(Stories.City.AREAS || [])].find(x => x.k === k); return b ? `${b.ic} ${b.n}` : k; };
  function renderEventsStory() {
    const D = HK(), st = hkSt();
    const card = (sid, n) => { const sc = D.SCENES[sid] || {}, seen = !!st.sc[sid];
      return `<a class="evn-cat" href="#/events/hk-${esc(sid)}"><span>${sc.ic || '🎬'}</span><div><b>${n}. ${esc(sc.t || sid)}</b><small>${esc(sc.at || '')} · ${esc(sc.time || '')}</small><small>👤 ${(sc.who || []).map(k => esc((D.CHARS[k] || {}).n || k)).join(', ')} · ${seen ? '✅ izlendi' : '🔒 henüz değil'}</small></div></a>`; };
    view.innerHTML = EVN_CSS + wsPage('events', 'Carmen<i>Events</i>', 'carmenevents.com/hikaye', '#/events', `
      <div class="evn-hero"><h1>📜 Hikâye: Carmen'e Hoş Geldin</h1><p>Taréque'nin Carmen'deki ilk dönemi. Görevler 🏙️ şehirde sarı 📜 işaretle başlar, sahneler o kızla 💬 sohbette akar; seçimler ve olaylar sohbet çubuğundadır. Bu sahneler ⚡ kısayollara ve 🎬 Sahneler'e karışmaz.</p></div>
      <article class="evn-ls"><h3>🎮 Nasıl oynanır</h3><ul>
        <li>📜 Ben → Hikâyeler'de bir görevi <b>⭐ takip et</b>; şehirde üstte hedef şeridi çıkar, ona dokununca rota çizilir.</li>
        <li>📜 İşarete varınca (ya da binaya girince) sahne başlar. Bazı görevlerin <b>⏰ saati</b> var; şehirde saati ilerlet ya da sonra gel.</li>
        <li>💬 Sahne sohbette mesaj mesaj akar. ❔ Seçimler ve 🎬 olay teklifleri sohbet çubuğundadır; olayı seçersen sohbete olay kartı düşer ve sahne onu kendine özel anlatır (bot cevabı, mekân, başka sahne yok).</li>
        <li>💗 Yakınlık kalbi, 🔥 arzu bedeni ölçer. Her bölümün bir arzu sınırı var: ${D.CH.filter(c => c.cap != null).map(c => `${esc(c.n)} ${esc((D.HEAT[c.cap] || [''])[0])}${c.capc ? ` (yeni gelenler ${esc((D.HEAT[Object.values(c.capc)[0]] || [''])[0])})` : ''}`).join(', ')}.</li>
        <li>🔐 Bazı seçenekler yalnızca arzu ya da yakınlık yeterliyse görünür (Vize Gecesi'nin sonu gibi).</li></ul></article>
      ${D.CH.map(ch => { const qs = D.QUESTS.filter(q => q.ch === ch.id);
        return `<div class="sec-title">${ch.ic} ${esc(ch.n)} · ${esc(ch.t)} <small>· ${esc(ch.sub)}</small></div>${qs.map(q => `<article class="evn-ls"><h3>${q.ic} ${esc(q.t)} <small>· 👤 ${esc((D.CHARS[q.who] || {}).n || '')} · 💰 ${(q.pay || 0).toLocaleString('tr-TR')}₺ ${st.done[q.id] ? '· ✅' : ''}</small></h3>
          <p class="about">${esc(q.story)}</p>
          <ul>${q.steps.filter(s => s.go).map(s => `<li>🗺️ <b>${esc(hkPlace(s.go))}</b>: ${esc(s.t)}${s.hn ? ` <small>· ⏰ ${esc(s.hn)}</small>` : ''}</li>`).join('')}</ul>
          <div class="evn-grid">${q.steps.filter(s => s.sc).map((s, i) => card(s.sc, i + 1)).join('')}</div></article>`).join('')}`; }).join('')}`);
  }
  function renderEventsStoryScene(sid) {
    const D = HK(), sc = D.SCENES[sid];
    if (!sc) return renderEventsStory();
    const st = hkSt(), q = hkQOf(sid), seen = !!st.sc[sid], evs = [], picks = [];
    const nm = k => k === 'm' ? D.hero || 'Taréque' : (D.CHARS[k] || {}).n || k;
    const fxT = o => [...Object.entries(o.a || {}).map(([k, v]) => `💗 ${nm(k)} +${v}`), ...Object.entries(o.h || {}).map(([k, v]) => `🔥 ${nm(k)} +${v}`), ...Object.entries(o.hm || {}).map(([k, v]) => `🔥 ${nm(k)} ≥ ${(D.HEAT[v] || [''])[0]}`)].join(' · ');
    const walk = a => (a || []).forEach(s => { if (!s) return; if (s.ev) evs.push(s); if (s.q) { picks.push(s); s.o.forEach(o => walk(o.r)); } if (s.when) { walk(s.s); walk(s.e); } });
    walk(sc.s);
    // 📖 tam metin: seçim dalları ve koşullu satırlar iç içe
    const wTxt = w => w.f ? `bayrak: ${w.f}` : w.h ? `${nm(w.h[0])} arzu ≥ ${(D.HEAT[w.h[1]] || [''])[0]}` : w.a ? `${nm(w.a[0])} yakınlık ≥ ${w.a[1]}` : '';
    const txt = a => (a || []).map(s => {
      if (!s) return '';
      if (Array.isArray(s)) { const [k, x] = s; return k === 'n' ? `<li><i>${esc(x)}</i></li>` : k === 'cut' ? `<li>📱 ${esc(x)}</li>` : `<li><b>${esc(nm(k))}:</b> ${esc(x)}</li>`; }
      if (s.q) return `<li>❔ <b>${esc(s.q)}</b><ul>${s.o.map(o => `<li>▸ <b>${esc(o.x)}</b>${o.w ? ` <small>· 🔐 ${esc(wTxt(o.w))}</small>` : ''}${fxT(o) ? ` <small>· ${esc(fxT(o))}</small>` : ''}${o.r ? `<ul>${txt(o.r)}</ul>` : ''}</li>`).join('')}</ul></li>`;
      if (s.when) return `<li>🔀 <b>Eğer ${esc(wTxt(s.when))}</b><ul>${txt(s.s)}</ul>${s.e && s.e.length ? `<b>Değilse</b><ul>${txt(s.e)}</ul>` : ''}</li>`;
      if (s.ev) { const e = evFind(s.ev); return `<li>🎬 Olay teklifi: ${esc(s.x || '')} · ${e ? `${evEmo(e)}${esc(e.title)}` : esc(s.ev)}${fxT(s) ? ` <small>· ${esc(fxT(s))}</small>` : ''}${s.r ? `<ul>${txt(s.r)}</ul>` : ''}</li>`; }
      return '';
    }).join('');
    const lines = txt(sc.s);
    view.innerHTML = EVN_CSS + wsPage('events', 'Carmen<i>Events</i>', 'carmenevents.com/hikaye/' + sid, '#/events/hikaye', `
      <article class="evn-ls"><h3>${sc.ic} ${esc(sc.t)} <small>· ${q ? `${q.ic} ${esc(q.t)}` : ''}</small></h3>
        <ul><li>📍 ${esc(sc.at)} · 🕰️ ${esc(sc.time)}</li><li>👤 ${(sc.who || []).map(k => esc(nm(k))).join(', ')} · 💬 ${(sc.who || []).length > 1 ? 'hikâye grubu' : 'onun 📜 Hikâye sohbeti'}</li>
          ${q ? q.steps.filter(s => s.go).map(s => `<li>🗺️ Başlar: <b>${esc(hkPlace(s.go))}</b>${s.hn ? ` · ⏰ ${esc(s.hn)}` : ''}</li>`).join('') : ''}<li>${seen ? '✅ İzledin' : '🔒 Henüz izlemedin'}</li></ul>
        ${picks.length ? `<b>❔ Seçimler</b><ul>${picks.map(p => `<li><b>${esc(p.q)}</b><ul>${p.o.map(o => `<li>${esc(o.x)}${fxT(o) ? ` <small>· ${esc(fxT(o))}</small>` : ''}</li>`).join('')}</ul></li>`).join('')}</ul>` : ''}
        ${evs.length ? `<b>🎬 Olay teklifleri</b><ul>${evs.map(s => { const e = evFind(s.ev); return `<li>${esc(s.x || '')}: ${e ? `${evEmo(e)}<b>${esc(e.title)}</b> <small>${esc(e.desc || '')}</small>` : esc(s.ev)}</li>`; }).join('')}</ul>` : ''}
        <b>📖 Sahne metni</b> <small>(seçim dalları ve koşullu satırlar iç içe)</small><ul>${lines}</ul>
      </article>`);
  }

  /* ---------- Başlat ---------- */
  /* 🔊 Tıklama sesi: düğmelere dokununca kısa bir "blink" (Ben → ayar; bu tarayıcıda hatırlanır) */
  const musicOn = v => { try { if (v != null) localStorage.setItem('amor-stories:music', v ? '1' : '0'); return localStorage.getItem('amor-stories:music') !== '0'; } catch (e) { return true; } };
  const clickOn = v => { try { if (v != null) localStorage.setItem('amor-stories:click', v ? '1' : '0'); return localStorage.getItem('amor-stories:click') !== '0'; } catch (e) { return true; } };
  // 🗺️ sohbette otomatik mekan / ipucu kartları (sohbet → ⋯ Diğer ya da Ben → ayar); varsayılan kapalı
  // 📊 sohbetin üstündeki durum kartı açık mı (varsayılan açık)
  const statsOn = v => { try { if (v != null) localStorage.setItem('amor-stories:stats', v ? '1' : '0'); return localStorage.getItem('amor-stories:stats') !== '0'; } catch (e) { return true; } };
  // 🔘 durum "Evet" olunca oynayan efektler (alan id → emojiler, bildirim; {o} = karakterin adı)
  const BOOL_FX = { hamile: { emojis: ['🤰', '👶', '🍼', '💗', '✨'], text: '🤰 {o} hamile!' } };
  const ZEVK_LABEL = 'zevk'; // 🙋 bu adla başlayan parametre yükseldikçe sohbet parlar
  const hudOn = v => { try { if (v != null) localStorage.setItem('amor-stories:hud', v ? '1' : '0'); return localStorage.getItem('amor-stories:hud') !== '0'; } catch (e) { return true; } };
  const placesOn = v => { try { if (v != null) localStorage.setItem('amor-stories:places', v ? '1' : '0'); return localStorage.getItem('amor-stories:places') === '1'; } catch (e) { return false; } };
  let audioCtx = null;
  function blink() {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      // Gracie Web'in bildirim sesi (js/notify.js playDing): iki tonlu yumuşak "ding"
      const t = audioCtx.currentTime;
      [[880, 0], [1318.5, 0.09]].forEach(([freq, delay]) => {
        const o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.type = 'sine'; o.frequency.value = freq;
        g.gain.setValueAtTime(0.0001, t + delay);
        g.gain.exponentialRampToValueAtTime(0.16, t + delay + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t + delay + 0.38);
        o.connect(g).connect(audioCtx.destination);
        o.start(t + delay); o.stop(t + delay + 0.42);
      });
    } catch (e) {}
  }
  document.addEventListener('pointerdown', e => {
    if (e.button || !clickOn()) return;
    if (e.target.closest('button, a[href], .nav a, label.flt-row, [role="button"], .chip')) blink();
  }, true);

  /* 🎵 Hangi müzik çalsın: sohbet dışında 🏠 menü müziği (Ben → Ses), sohbette o sohbetin müziği (⋯ → 🎵, yoksa sessiz).
   * Sadece menü ↔ sohbet geçişinde karar verir; elle başlattığın parça sayfalar arasında sürer.
   * Tarayıcılar sesi dokunmadan başlatmadığı için ilk dokunuşa kadar bekler. */
  let musicUnlocked = false;
  function syncMusic(force) {
    if (!MU || !musicUnlocked) return;
    if (!musicOn()) { ui.musicCtx = ''; return; }
    const r = ui.route || {}, th = r.name === 'chat' && threadById(r.id);
    // 🔥 Fiery Passions: mekana göre kendi parçası (oyundaki 🔊 kapalıysa sessiz)
    const fp = r.name === 'oyun' && r.id === 'fp', key = th ? 'chat:' + th.id : fp ? 'fp:' + (fpSoundOn() ? ui.fpMusic || '' : '') : 'menu';
    if (!force && ui.musicCtx === key) return;
    ui.musicCtx = key;
    const bg = MU.background(), want = th ? th.music || '' : fp ? (fpSoundOn() ? ui.fpMusic || '' : '') : bg.on ? bg.id : '', now = MU.playing();
    if (!want) { if (now && (th || fp || ui.musicFrom === 'chat' || ui.musicFrom === 'fp')) MU.stop(); ui.musicFrom = ''; return; }
    if (!now || now.id !== want) MU.play(want);
    ui.musicFrom = th ? 'chat' : fp ? 'fp' : 'menu';
  }
  // iOS dokunmada pointerdown ses izni vermez, touchend verir
  const unlockMusic = e => {
    if (musicUnlocked || (e.type === 'pointerdown' && e.pointerType !== 'mouse')) return;
    musicUnlocked = true; syncMusic(true);
  };
  ['pointerdown', 'touchend', 'keydown'].forEach(t => document.addEventListener(t, unlockMusic, true));

  // v1117: çalan müzik düğmesi (mini-mu) ve Lia köşe balonu kaldırıldı; müzik Ben → Ses'ten yönetilir

  adoptSystem();
  setupPositions();
  setupCumming();
  setupPreCum();
  setupCumHold();
  setupCumBurst();
  setupKnows();
  setupDuo();
  setupLive();
  setupHusb();
  setupOrient();
  setupEat();
  setupMilk();
  setupAffair();
  setupNursing();
  setupBond();
  fixEvents1();
  fixZevk1();
  fixFant1();
  fixRole1();
  fixPain1();
  fixWear1();
  fixHold1();
  fixHotdog1();
  fixBreast1();
  fixDesc1();
  setupBotOuts();
  initLock();
  dedupeAuto();
  fixStory3();
  hkSync();
  c3LoadScenes();
  // 🔞 kayıtlı / içe aktarılan karakterlerde de alt sınır 18
  { const young = chars().filter(c => c.age && +c.age < 18); young.forEach(c => { c.age = '18'; }); if (young.length) save(); }
  // 📏 kural sonradan eklendiyse kayıtlı karakterlerin ✅/🚫 listeleri de uysun
  if (crFixAllPerms()) save();
  window.addEventListener('hashchange', render);
  // 📦 CarmenShop kargoları zamanı gelince teslim edilir
  shopTick();
  setInterval(shopTick, 15000);
  document.addEventListener('keydown', e => { if (ui.chatKeys) ui.chatKeys(e); });
  wideMQ.addEventListener('change', () => { if (['messages', 'chat'].includes(ui.route.name)) render(); });
  render();
  // 👥 adı olmayan hesap önce hesap oluşturmadan geçer; eski hesaplara başlangıç parası
  if (!S().user.name || loggedOut()) authScreen();
  if (S().user.name && S().user.money == null) { S().user.money = START_MONEY; save(); }
  // ✨ açılış: Carmen yazısı büyüyüp küçülür (style.css carmenPulse), sonra büyüyerek kaybolur
  // 🏷️ uygulama doğrudan bir sitede açıldıysa açılış ekranında da o sitenin logosu
  if (ui.lastSite) { splashBrand(ui.lastSite); const sub = $('#splash .splash-sub'), si = (ui.siteInfo || {})[ui.lastSite] || SITE_EXTRA[ui.lastSite]; if (sub && si) sub.textContent = si.url; }
  setTimeout(() => { if (!splashN) { $('#splash').classList.add('hide'); setTimeout(() => { if (!splashN) { splashBrand(''); const sub = $('#splash .splash-sub'); if (sub) sub.textContent = 'kendi hikayeni yaz'; } }, 550); } }, 1800);
