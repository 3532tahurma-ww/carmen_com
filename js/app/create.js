  /* ---------- Karakter oluştur / düzenle ---------- */
  const MAX_ALBUM = 8;
  /* 🧩 Karakterlerin ek özellik alanları (S().charFields, sistem dosyasındakiler de gelir):
   * { id, icon, label, type: number | range | toggle | choice | multi | text, options: [], min, max, unit }; değerler c.fields[id] */
  const CF_TYPES = [['number', '🔢 Sayı'], ['range', '🎚️ Kaydırıcı'], ['toggle', '🔘 Aç / kapa'], ['choice', '🔽 Tek seçim'], ['multi', '☑️ Çoklu seçim'], ['text', '✏️ Yazı']];
  // 🔘 hazır aç/kapa durumlar: bir kez eklenir (silersen geri gelmez); sonuçlar → Evet / → Hayır yapabilir
  // v: hangi sürümde eklendi (yeni hazır durumlar eski kayıtlara da bir kez eklenir)
  const CF_SEED = [{ id: 'hamile', icon: '🤰', label: 'Hamile', type: 'toggle', v: 1 }, { id: 'bakire', icon: '🌸', label: 'Bakire', type: 'toggle', v: 1 },
    { id: 'korunma', icon: '🛡️', label: 'Korunma', type: 'toggle', v: 2 },
    { id: 'dogurganlik', icon: '🌱', label: 'Doğurganlık', type: 'range', min: 0, max: 100, start: 50, unit: '%', v: 3 }];
  const CF_SEED_V = 3;
  // 🌱 doğurganlık: %0 kısır … %100 çok doğurgan; hamile bırakan sonuçların yüzdesini ölçekler (fertAdjust)
  const FERT_ID = 'dogurganlik';
  const fertWord = v => { v = +v; return v <= 0 ? 'Kısır' : v < 25 ? 'Düşük' : v < 60 ? 'Normal' : v < 90 ? 'Yüksek' : 'Çok doğurgan'; };
  const charFields = () => {
    const s = S();
    s.charFields = s.charFields || [];
    if ((s.cfSeeded || 0) < CF_SEED_V) {
      const from = s.cfSeeded || 0;
      s.cfSeeded = CF_SEED_V;
      CF_SEED.filter(f => f.v > from).forEach(({ v, ...f }) => { if (!s.charFields.some(x => x.id === f.id || String(x.label).toLocaleLowerCase('tr') === f.label.toLocaleLowerCase('tr'))) s.charFields.push(f); });
    }
    return s.charFields;
  };
  function cfInput(f, v) {
    const head = `<span class="cf-l">${esc(f.icon || '🧩')} ${esc(f.label)}</span>`, id = esc(f.id), opts = f.options || [];
    if (f.type === 'number') return `<label class="cf">${head}<span class="cf-in"><input type="number" data-cf="${id}"${f.min !== '' && f.min != null ? ` min="${+f.min}"` : ''}${f.max !== '' && f.max != null ? ` max="${+f.max}"` : ''} value="${v == null ? '' : esc(v)}">${f.unit ? `<small>${esc(f.unit)}</small>` : ''}</span></label>`;
    if (f.type === 'range') { const lo = f.min === '' || f.min == null ? 0 : +f.min, hi = f.max === '' || f.max == null ? 10 : +f.max, val = v == null || v === '' ? (f.start != null ? f.start : f.id === FERT_ID ? 50 : lo) : v;
      return `<label class="cf${f.id === FERT_ID ? ' cf-fert' : ''}">${head}<span class="cf-in"><input type="range" data-cf="${id}" min="${lo}" max="${hi}" value="${esc(val)}"><b data-cfv="${id}">${esc(val)}</b>${f.unit ? `<small>${esc(f.unit)}</small>` : ''}${f.id === FERT_ID ? `<em data-cffert>${fertWord(val)}</em>` : ''}</span></label>`; }
    if (f.type === 'toggle') return `<div class="cf">${head}<button type="button" class="cf-tog${v ? ' on' : ''}" data-cftog="${id}">${v ? 'Evet' : 'Hayır'}</button></div>`;
    if (f.type === 'choice' || f.type === 'multi') {
      const on = x => f.type === 'multi' ? Array.isArray(v) && v.includes(x) : v === x;
      return `<div class="cf cf-wide">${head}<div class="presets">${opts.map(x => `<button type="button" class="${on(x) ? 'on' : ''}" data-${f.type === 'multi' ? 'cfmu' : 'cfch'}="${id}" data-v="${esc(x)}">${esc(x)}</button>`).join('') || '<small>Seçenek yok (⚙️)</small>'}</div></div>`;
    }
    return `<label class="cf cf-wide">${head}<input type="text" data-cf="${id}" maxlength="120" value="${esc(v || '')}"></label>`;
  }
  // profilde görünen hali (boşsa null)
  function cfValue(f, v) {
    if (v == null || v === '' || (Array.isArray(v) && !v.length)) return f.type === 'toggle' && v === false ? null : null;
    if (f.type === 'toggle') return v ? '✅ Evet' : null;
    if (Array.isArray(v)) return v.join(', ');
    if (f.id === FERT_ID) return `%${v} · ${fertWord(v)}`;
    if (f.type === 'range') return `${v}${f.max !== '' && f.max != null ? ` / ${f.max}` : ''}${f.unit ? ' ' + f.unit : ''}`;
    return `${v}${f.unit ? ' ' + f.unit : ''}`;
  }
  function charFieldSheet(done) {
    const row = f => `<div class="cfm-row" data-fid="${esc(f.id)}">
      <div class="cfm-top"><span class="cat-mv"><button type="button" data-fup aria-label="Yukarı">▲</button><button type="button" data-fdown aria-label="Aşağı">▼</button></span>
        <input class="cfm-ic" maxlength="4" value="${esc(f.icon || '')}" placeholder="🧩"><input class="cfm-lb" maxlength="30" value="${esc(f.label)}" placeholder="Alan adı">
        <button type="button" class="icon-btn" data-fdel aria-label="Sil">🗑️</button></div>
      <div class="cfm-opts"><select class="cfm-ty">${CF_TYPES.map(([k, l]) => `<option value="${k}"${f.type === k ? ' selected' : ''}>${l}</option>`).join('')}</select>
        <input class="cfm-op" placeholder="Seçenekler: virgülle (ör. Mavi, Yeşil, Kahve)" value="${esc((f.options || []).join(', '))}">
        <input class="cfm-mn" type="number" placeholder="en az" value="${f.min == null ? '' : esc(f.min)}"><input class="cfm-mx" type="number" placeholder="en çok" value="${f.max == null ? '' : esc(f.max)}">
        <input class="cfm-un" maxlength="10" placeholder="birim (cm, kg…)" value="${esc(f.unit || '')}"></div></div>`;
    const sh = sheet(`
      <div class="sheet-grip"></div>
      <h3>🧩 Karakter ek özellikleri</h3>
      <div class="about" style="margin-bottom:10px">Bütün karakterlerde görünecek alanlar. Türü seç: sayı, kaydırıcı (en az / en çok), aç-kapa, tek ya da çoklu seçim (seçenekleri virgülle yaz), yazı.</div>
      <div class="cfm-list">${charFields().map(row).join('')}</div>
      <div class="pl-own" style="margin-top:10px"><input id="cfNewIc" maxlength="4" placeholder="🧩"><input id="cfNewLb" maxlength="30" placeholder="Yeni alan (ör. Boy)"><button type="button" class="btn ghost sm" id="cfAdd">Ekle</button></div>
      <button class="btn primary block" id="cfSave" style="margin-top:12px">Kaydet</button>`, 'light');
    const el = sh.el, list = el.querySelector('.cfm-list');
    const sync = r => { const ty = r.querySelector('.cfm-ty').value; r.dataset.type = ty; };
    el.querySelectorAll('.cfm-row').forEach(sync);
    el.onchange = e => { const r = e.target.closest('.cfm-row'); if (r) sync(r); };
    topSave(sh, () => el.querySelector('#cfSave').click());
    el.onclick = e => {
      const r = e.target.closest('.cfm-row'), ds = (e.target.closest('button') || {}).dataset || {};
      if (r && 'fup' in ds && r.previousElementSibling) return list.insertBefore(r, r.previousElementSibling);
      if (r && 'fdown' in ds && r.nextElementSibling) return list.insertBefore(r.nextElementSibling, r);
      if (r && 'fdel' in ds) { if (confirm('Bu alan silinsin mi? (Karakterlerdeki değerleri de gizlenir)')) r.remove(); return; }
      if (e.target.closest('#cfAdd')) {
        const label = el.querySelector('#cfNewLb').value.trim();
        if (!label) return;
        list.insertAdjacentHTML('beforeend', row({ id: 'f:' + Store.uid(), icon: el.querySelector('#cfNewIc').value.trim(), label, type: 'number', options: [] }));
        sync(list.lastElementChild);
        el.querySelector('#cfNewLb').value = ''; el.querySelector('#cfNewIc').value = '';
        return;
      }
      if (!e.target.closest('#cfSave')) return;
      const num = v => v === '' ? '' : +v;
      S().charFields = [...el.querySelectorAll('.cfm-row')].map(r => ({
        id: r.dataset.fid, icon: r.querySelector('.cfm-ic').value.trim(), label: r.querySelector('.cfm-lb').value.trim() || 'Alan',
        type: r.querySelector('.cfm-ty').value, options: r.querySelector('.cfm-op').value.split(',').map(s => s.trim()).filter(Boolean),
        min: num(r.querySelector('.cfm-mn').value), max: num(r.querySelector('.cfm-mx').value), unit: r.querySelector('.cfm-un').value.trim()
      }));
      save(); sh.close(); notify('Alanlar kaydedildi', '🧩'); if (done) done();
    };
  }

  const blankChar = () => ({
    id: null, set: '', name: '', gender: '♀', age: '', city: '', job: '', zodiac: '', bio: '', traits: [], tags: [], about: '',
    photo: '', album: [], colors: T.colors[chars().length % T.colors.length], created: 0
  });

  /* Hazır karakterler: characters/<set>/ klasörlerindeki fotoğraf setleri (js/data/photos.js) */
  const SETS = Stories.PHOTO_SETS || [];
  const P = Stories.Pools;
  const photoUrl = (s, file) => `characters/${encodeURIComponent(s.id)}/${s.dir}${encodeURIComponent(file)}`;
  const setName = s => { const n = s.id.replace(/[_\-\s]*\d+$/, '').replace(/[_-]+/g, ' ').trim(); return n.charAt(0).toLocaleUpperCase('tr') + n.slice(1); };
  const usedSets = d => new Set(chars().filter(c => c.set && c.id !== d.id).map(c => c.set));

  const pick = a => a[Math.floor(Math.random() * a.length)];
  const sample = (a, n) => [...a].sort(() => Math.random() - 0.5).slice(0, n);
  function applySet(d, s) {
    const prev = SETS.find(x => x.id === d.set);
    // İsim boşsa ya da önceki setten geldiyse yeni setin adını al
    if (!d.name || (prev && d.name === setName(prev))) d.name = setName(s);
    d.set = s.id;
    d.mod = 'amor';
    d.photo = photoUrl(s, s.profile);
    d.album = [s.profile, ...s.photos].slice(0, MAX_ALBUM).map(f => photoUrl(s, f));
  }

  /* 🖼️ Galeriden fotoğraf seç (js/gallery.js): albüm sekmeleri + fotoğraflar. multi: birden çok seçim (max adede kadar) */
  const GAL = Stories.Gallery;
  // ✨ yükleme ekranı: açılıştaki Carmen efekti (style.css .splash.busy), iş bitene kadar nabız atar
  let splashN = 0;
  function splashWhile(p, subText) {
    const sp = $('#splash'), sub = sp && sp.querySelector('.splash-sub');
    if (!sp) return p;
    if (!splashN++) { sub.textContent = subText || 'Yükleniyor…'; sp.classList.remove('hide'); sp.classList.add('busy'); }
    const done = () => { if (--splashN) return; sp.classList.add('hide'); setTimeout(() => { if (!splashN) { sp.classList.remove('busy'); sub.textContent = 'kendi hikayeni yaz'; splashBrand(''); } }, 550); };
    return Promise.resolve(p).then(v => { done(); return v; }, e => { done(); throw e; });
  }
  /* 🏷️ site logosu yükleme ekranında: [renk 1, renk 2, arka plan, alt yazı rengi]; netSites dışındaki iki site SITE_EXTRA'da.
   * Siteye girerken logo + simge + adres, iş bitince Carmen'e döner. CSS burada (style.css'e girmez, dark.css yeniden üretilmez) */
  const SITE_EXTRA = { booble: { k: 'booble', ic: '🔍', logo: 'Booble', url: 'booble.com' }, halloween: { k: 'halloween', ic: '🎃', logo: 'Hallo<i>ween</i>', url: 'carmen.com/halloween' } };
  const SITE_BRAND = {
    carmen: ['#e91e63', '#ff8a80', '#1a0610'], gothic: ['#c62828', '#7e57c2', '#0b0710'], meisove: ['#ff5277', '#ffb74d', '#2a0d14'], tinder: ['#fd297b', '#ff655b', '#1c0710'],
    bumble: ['#ffc629', '#ff9800', '#1d1600'], fans: ['#ff4081', '#7c4dff', '#14081c'], stay: ['#c9a227', '#f5e6b3', '#0f1620'], gram: ['#f58529', '#dd2a7b', '#1a0b18'],
    flix: ['#e50914', '#ff5a5f', '#000000'], live: ['#ff1744', '#ff9100', '#120606'], shop: ['#00bfa5', '#64ffda', '#06171a'], jobs: ['#1e88e5', '#64b5f6', '#07121e'],
    school: ['#5c6bc0', '#9fa8da', '#0a0d1f'], impact: ['#ffd54f', '#4fc3f7', '#0d1424'], gasino: ['#ffd700', '#ff1744', '#140a00'], church: ['#d4af37', '#f5f0e1', '#120f0a'],
    farm: ['#8bc34a', '#ffeb3b', '#0d1406'], massage: ['#26a69a', '#b2dfdb', '#06140f'], belly: ['#d4a017', '#e91e63', '#1a0610'], secret: ['#00e676', '#1de9b6', '#04120a'], amor: ['#ff4f81', '#ffb3c6', '#1a0710'],
    clinic: ['#29b6f6', '#b3e5fc', '#05131c'], health: ['#26a69a', '#a5d6a7', '#061a17'], deal: ['#f5a623', '#ffd9a0', '#170e04'], conf: ['#ab47bc', '#ce93d8', '#12071a'], cr: ['#ff6f00', '#ffca28', '#1a0d00'], ch: ['#ffd54f', '#ff8a65', '#1a1006'],
    events: ['#5c6bc0', '#ef5350', '#0b0d1c'], news: ['#212121', '#8d6e63', '#f5f1e8', '#5d4037'], doodle: ['#4285f4', '#ea4335', '#ffffff', '#5f6368'], guide: ['#00897b', '#4db6ac', '#061412'],
    play: ['#7c4dff', '#00e5ff', '#0a0618'], mag: ['#d4af37', '#e0607e', '#140609'], deephug: ['#ffb020', '#ff5d8f', '#140b16'], hub: ['#ff5d8f', '#ff8a00', '#120a10'],station: ['#66c0f4', '#75b022', '#171a21'], booble: ['#4285f4', '#34a853', '#ffffff', '#5f6368'], studio: ['#ff5fa2', '#8c7bff', '#120a1e'], halloween: ['#ff6d00', '#8e24aa', '#0d0610']
  };
  function splashBrand(site) {
    const sp = $('#splash'), lg = sp && sp.querySelector('.logo');
    if (!lg) return;
    if (!document.getElementById('spBrandCss')) document.head.insertAdjacentHTML('beforeend', `<style id="spBrandCss">.splash.site-brand .logo{font-size:clamp(34px,11vw,64px);letter-spacing:-1px;text-align:center;padding:0 16px;background:none;-webkit-background-clip:border-box;background-clip:border-box;-webkit-text-fill-color:currentColor;color:var(--sb1);filter:none;text-shadow:0 0 22px var(--sb1),0 2px 0 rgba(0,0,0,.25)}
      .splash.site-brand .logo small{color:var(--sb2);text-shadow:0 0 12px var(--sb2)}
      .splash.site-brand .logo small,.splash.site-brand .logo b{display:block;line-height:1.05}.splash.site-brand .logo small{font-size:.32em;letter-spacing:6px;text-transform:uppercase;opacity:.8;margin-bottom:2px}.splash.site-brand .logo b{font-weight:900}
      .splash.site-brand .logo,.splash.site-brand.busy:not(.hide) .logo{animation:none;opacity:1;transform:none}.splash.site-brand.hide .logo{animation:carmenOut .55s cubic-bezier(.5,0,.9,.4) forwards}
      .splash.site-brand .splash-ic2{animation:spPop .4s cubic-bezier(.2,1.4,.4,1) both}.splash.site-brand.busy:not(.hide) .splash-ic2{animation:spPop .4s cubic-bezier(.2,1.4,.4,1) both,carmenBeat 1.1s ease-in-out .4s infinite}.splash.site-brand.hide .splash-ic2{animation:carmenOut .55s cubic-bezier(.5,0,.9,.4) forwards}
      .splash.site-brand .splash-sub{animation:carmenSub .4s ease .2s both}@keyframes spPop{from{transform:scale(.5);opacity:0}to{transform:scale(1);opacity:1}}.splash.site-brand .splash-sub{color:var(--sbf);letter-spacing:.5px}.splash-ic2{font-size:64px;line-height:1;margin-bottom:8px;filter:drop-shadow(0 6px 18px var(--sb1));animation:carmenPulse 1.7s cubic-bezier(.3,1.3,.5,1) both}
      .splash.busy:not(.hide) .splash-ic2{animation:carmenPulse 1.7s cubic-bezier(.3,1.3,.5,1) both,carmenBeat 1.1s ease-in-out 1.7s infinite}.splash.hide .splash-ic2{animation:carmenOut .55s cubic-bezier(.5,0,.9,.4) forwards}
      @media (prefers-reduced-motion: reduce){.splash-ic2,.splash.busy:not(.hide) .splash-ic2,.splash.hide .splash-ic2,.splash.site-brand.site-brand .logo,.splash.site-brand.site-brand .splash-ic2,.splash.site-brand.busy.busy:not(.hide) .logo,.splash.site-brand.busy.busy:not(.hide) .splash-ic2{animation:none}}</style>`);
    const s = site && ((ui.siteInfo || {})[site] || SITE_EXTRA[site]), b = s && SITE_BRAND[s.k];
    let ic = sp.querySelector('.splash-ic2');
    if (!s || !b) { lg.textContent = 'Carmen'; sp.classList.remove('site-brand'); sp.removeAttribute('style'); if (ic) ic.remove(); return; }
    if (!ic) { ic = document.createElement('div'); ic.className = 'splash-ic2'; sp.insertBefore(ic, lg); }
    ic.textContent = s.ic || '';
    // "Carmen<i>Fans</i>" → küçük CARMEN + büyük Fans (site adı öne çıkar); "Gothic<i>.com</i>", "Confess<i>ly</i>" tek parça
    const m = /^(.*?)<i>(.*)<\/i>$/.exec(s.logo || '');
    lg.innerHTML = m && m[1] === 'Carmen' && !m[2].startsWith('.') ? `<small>Carmen</small><b>${m[2]}</b>` : `<b>${m ? m[1] + m[2] : s.logo}</b>`;
    sp.classList.add('site-brand');
    sp.style.cssText = `--sb1:${b[0]};--sb2:${b[1]};--sbf:${b[3] || 'rgba(255,255,255,.75)'};background:radial-gradient(circle at 50% 42%,${b[0]}40,transparent 72%),${b[2]}`;
  }
  function galleryPicker(opts, cb) {
    if (!GAL) return;
    const sel = [];
    const sh = sheet(`
      <div class="sheet-grip"></div>
      <h3>🖼️ ${esc(opts.title || GAL.name)}</h3>
      <div class="gal-body"><div class="empty" style="padding:24px">Galeri yükleniyor…</div></div>`, 'light');
    const body = sh.el.querySelector('.gal-body');
    const draw = g => {
      const albums = g.albums;
      if (!albums.length) { body.innerHTML = '<div class="empty" style="padding:24px">Galeride fotoğraf yok</div>'; return; }
      const cur = albums.find(a => a.name === ui.galAlbum) || albums[0];
      ui.galAlbum = cur.name;
      body.innerHTML = `
        <div class="gal-albums">${albums.map(a => `<button type="button" class="gal-alb${a === cur ? ' on' : ''}" data-alb="${esc(a.name)}">
          <img src="${esc(a.cover)}" alt="" loading="lazy"><span>${esc(a.name)}</span><small>${a.photos.length}</small></button>`).join('')}</div>
        ${cur.category || cur.tags.length ? `<div class="gal-meta">${esc([cur.category, ...cur.tags.map(t => '#' + t)].filter(Boolean).join(' · '))}</div>` : ''}
        <div class="pick-photos gal-grid">${cur.photos.map(u => `<button type="button" data-gu="${esc(u)}" class="${sel.includes(u) ? 'on' : ''}"><img src="${esc(u)}" alt="" loading="lazy"></button>`).join('')}</div>
        <div class="gal-foot">
          <button type="button" class="btn ghost sm" id="galRef">🔄 Yenile</button>
          ${opts.multi ? `<button type="button" class="btn primary sm" id="galAdd"${sel.length ? '' : ' disabled'}>Ekle${sel.length ? ` (${sel.length})` : ''}</button>` : ''}
          <a class="btn ghost sm" href="${esc(GAL.site)}" target="_blank" rel="noopener">Galeriyi aç ↗</a>
        </div>`;
    };
    const fail = e => { body.innerHTML = `<div class="empty" style="padding:24px">⚠️ ${esc(e.message || 'Galeri okunamadı')}<br><button type="button" class="btn ghost sm" id="galRef" style="margin-top:10px">🔄 Tekrar dene</button></div>`; };
    (GAL.cached() ? GAL.load() : splashWhile(GAL.load())).then(draw, fail);
    sh.el.onclick = e => {
      const alb = e.target.closest('[data-alb]');
      if (alb) { ui.galAlbum = alb.dataset.alb; draw(GAL.cached()); return; }
      if (e.target.closest('#galRef')) { body.innerHTML = '<div class="empty" style="padding:24px">Yenileniyor…</div>'; splashWhile(GAL.load(true)).then(draw, fail); return; }
      if (e.target.closest('#galAdd')) { sh.close(); cb(sel); return; }
      const ph = e.target.closest('[data-gu]');
      if (!ph) return;
      const u = ph.dataset.gu;
      if (!opts.multi) { sh.close(); cb([u]); return; }
      const i = sel.indexOf(u);
      if (i >= 0) sel.splice(i, 1);
      else if (!opts.max || sel.length < opts.max) sel.push(u);
      else { notify(`En fazla ${opts.max} fotoğraf`, '🖼️'); return; }
      draw(GAL.cached());
    };
  }

  /* Modlar (js/data/mods.js): her modun hazır karakter listesi { id, name, thumb, apply(d) } */
  const MODS = Stories.MODS || [];
  const modOf = id => MODS.find(m => m.id === id) || MODS[0];
  const modIcon = m => /^mods\//.test(m.icon) ? `<img class="mi" src="${esc(m.icon)}" alt="">` : `<span class="mi">${m.icon}</span>`;

  // Mod karakteri: profil, kişilik, albüm ve sohbet arka planı hazır gelir
  function applyPreset(d, m, p) {
    Object.assign(d, {
      set: `${m.id}:${p.key}`, mod: m.id, name: p.name, gender: p.gender, age: p.age, city: p.city, job: p.job,
      zodiac: p.zodiac, bio: p.bio, traits: [...p.traits], about: p.about, photo: p.photo,
      album: p.album.slice(0, MAX_ALBUM), colors: p.colors
    });
    if (p.bg) d.theme = { bg: 'img', img: p.bg, bubble: 'amor' };
  }

  // 🖼️ Lara Gallery albümü (js/gallery.js) bir karakter seti olur: kapak profil, ilk fotoğraflar albüm
  function applyGallery(d, a) {
    if (!d.name || (d.set || '').startsWith('lara:')) d.name = a.name;
    d.set = `lara:${a.name}`;
    d.mod = 'lara';
    d.photo = a.cover;
    d.album = [a.cover, ...a.photos.filter(p => p !== a.cover)].slice(0, MAX_ALBUM);
  }

  function presets(modId) {
    if (modId === 'amor') return SETS.map(s => ({ id: s.id, name: setName(s), thumb: photoUrl(s, s.profile), apply: d => applySet(d, s) }));
    const m = modOf(modId);
    if (m.gallery) {
      const g = GAL && GAL.cached();
      return g ? g.albums.map(a => ({ id: `lara:${a.name}`, name: a.name, thumb: a.cover, apply: d => applyGallery(d, a) })) : [];
    }
    return (m.characters || []).map(p => ({ id: `${m.id}:${p.key}`, name: p.name, thumb: p.photo || p.album[0], colors: p.colors, apply: d => applyPreset(d, m, p) }));
  }

  /* İsim havuzu (js/data/pools.js ← Amor'un havuzu): ismin dönemi yaşı, yaş mesleği belirler */
  const randInt = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
  const eraOf = name => Object.keys(P.eras || {}).find(k => P.eras[k].includes(name));
  function randName(gender) {
    if (gender === '♀' && P.eras) return pick(P.eras[pick(Object.keys(P.eras))]); // önce dönem, sonra isim (dönemler eşit gelsin)
    return pick(P.names[gender] || P.names['♀']);
  }
  // 🌍 isim memlekete göre (js/data/world.js): Türkiye ya da bilinmeyen şehir → Türk isim havuzu
  const W = Stories.World;
  function worldName(d) {
    const c = W && W.countryOf(d.city);
    const g = d.gender === '⚧♀' ? '♀' : d.gender;
    return (c && c.id !== 'tr' && W.randName(c, g)) || randName(g);
  }
  function randAge(name) {
    const r = P.eraAge[eraOf(name)] || P.age;
    return String(randInt(r[0], r[1]));
  }
  // 🧩 sadece genel meslek gruplarından: önce yaşa uygun grup (gruplar eşit gelsin), sonra meslek
  function randJob(age) {
    const a = +age || 25;
    const ok = P.jobGroups.filter(g => (!g.min || a >= g.min) && (!g.max || a <= g.max));
    return pick(pick(ok.length ? ok : P.jobGroups).jobs);
  }
  // 🎀 Süslü isim (Amor'un ekran adları gibi): BÜYÜK, küçük, uzatma, parantez, takma ad + emoji/sembol süsü
  function fancyName(base) {
    const up = s => s.toLocaleUpperCase('tr'), low = s => s.toLocaleLowerCase('tr');
    const total = P.styles.reduce((a, s) => a + s[1], 0);
    let r = Math.random() * total;
    const style = (P.styles.find(s => (r -= s[1]) < 0) || [''])[0];
    let n = base;
    if (style === 'upper') n = up(base);
    else if (style === 'lower') n = low(base);
    else if (style === 'stretch') n = base + base.slice(-1).repeat(randInt(1, 2));
    else if (style === 'paren') { const b = pick(P.brackets); n = b[0] + up(base) + b[1]; }
    else if (style === 'az') n = base.replace(/e/g, 'ə') + base.slice(-1);
    else if (style === 'nick' && P.nicknames.length) n = pick(P.nicknames).replace(/\{name\}/g, base).replace(/\{low\}/g, low(base).replace(/\s+/g, ''));
    if (P.decos.length && (n === base || Math.random() < 0.5)) {
      const [a, b, tight] = pick(P.decos);
      n = tight ? a + n + b : [a, n, b].filter(Boolean).join(' ');
    }
    return n;
  }

  // 🎲: tek alanı ya da ('all') hepsini rastgele belirler
  /* 📏 Oluştur kuralları: { id, ifs: [şartlar — hepsi tutmalı], not: [olamayacaklar] } (eski kayıtlarda tek şart: if)
   * Oluştur → 📏 Kurallar'dan düzenlenir (MO().crRules; yoksa sistem dosyasındaki).
   * not içinde küme de olabilir: '*a' diğer tüm ✅ izinler, '*d' diğer tüm 🚫 reddedişler, 'g:<grup id>' grubun diğer seçenekleri
   * ("diğer" = şartlarda olmayanlar; sonradan eklenen olay / seçenek de kümeye girer) */
  const crRules = () => (S().monia || {}).crRules || (Stories.SYSTEM || {}).crRules || [];
  const crIfs = r => r.ifs || (r.if ? [r.if] : []);
  // şartlar arası bağlaç: ops[j] = ifs[j] ile ifs[j+1] arası ('and' | 'or'). "ve"ler grup olur, gruplardan biri tutarsa kural geçerli
  const crGroups = r => { const ifs = crIfs(r), out = [[]]; ifs.forEach((x, j) => { if (j && (r.ops || [])[j - 1] === 'or') out.push([]); out[out.length - 1].push(x); }); return ifs.length ? out : []; };
  const crMatch = (r, d) => crGroups(r).some(g => g.every(x => crHas(d, x)));
  const permPool = () => tagCats(PERM_TAG).flatMap(poolOf).filter(e => !PERM_SKIP.includes(String(e.title || '').toLocaleLowerCase('tr').trim()));
  // kümeleri tek tek değerlere açar
  const crExpand = r => {
    const ifs = crIfs(r), out = [];
    (r.not || []).forEach(v => {
      if (v === '*a' || v === '*d') permPool().forEach(e => { const x = (v === '*a' ? 'a:' : 'd:') + e.id; if (!ifs.includes(x)) out.push(x); });
      else if (String(v).startsWith('g:')) { const g = T.groups.find(x => x.id === v.slice(2)); (g ? g.values : []).forEach(x => { if (!ifs.includes(x)) out.push(x); }); }
      else out.push(v);
    });
    return out;
  };
  // kuraldaki değer: özellik ('Experience: Virgo'), 'f:<aç/kapa>', ✅ 'a:<olay id>' izin verdiği, 🚫 'd:<olay id>' izin vermediği
  const CR_EV = { 'a:': { key: 'allows', icon: '✅', other: 'denies', o: 'd:' }, 'd:': { key: 'denies', icon: '🚫', other: 'allows', o: 'a:' } };
  const crEv = x => CR_EV[String(x).slice(0, 2)];
  const crHas = (d, x) => { const ev = crEv(x); if (ev) return (d[ev.key] || []).includes(x.slice(2)); return String(x).startsWith('f:') ? !!(d.fields || {})[x.slice(2)] : (d.traits || []).includes(x); };
  const crLabel = x => {
    if (x === '*a') return '✅ Diğer tüm izinler';
    if (x === '*d') return '🚫 Diğer tüm reddedişler';
    if (String(x).startsWith('g:')) { const g = T.groups.find(y => y.id === x.slice(2)); return `🧺 ${g ? g.label.replace(/^[^\p{L}\p{N}]+/u, '').trim() : x.slice(2)} (diğerleri)`; }
    const ev = crEv(x);
    if (ev) { const e = allEvents().find(y => y.id === x.slice(2)); return `${ev.icon} ${e ? e.title : '?'}`; }
    if (!String(x).startsWith('f:')) return x; const f = charFields().find(y => y.id === x.slice(2)); return `🔘 ${f ? f.label : x.slice(2)}`;
  };
  // şu an olamayacaklar: Map(değer → engelleyen şartların yazısı)
  const crText = r => crGroups(r).map(g => g.map(crLabel).join(' + ')).join(' veya ');
  /* ✅/🚫 bölümünün kendi ayarları (Oluştur → ✅ İzinler → ⚙️; MO().permCfg, yoksa sistem dosyasındaki):
   * allow / deny: 🎲 rastgelede [en az, en çok] kaç olay · rules: sadece bu bölümün kuralları (crRules biçiminde, tek şart) */
  const PERM_DEF = { allow: [1, 3], deny: [1, 3], rules: [] };
  const permCfg = () => Object.assign({}, PERM_DEF, (S().monia || {}).permCfg || (Stories.SYSTEM || {}).permCfg || {});
  // ✅/🚫 dışında bir şey içermeyen kural (genel kurallardan izin paneline taşınabilir)
  const permOnly = r => [...crIfs(r), ...(r.not || [])].every(v => /^(a:|d:|\*a$|\*d$)/.test(v));
  // 🛡️ sadece ✅/🚫'den oluşan kurallar sayılmaz: korunma olaylarının tutarlılığını artık 🛡️ Korunma & boşalma kademeleri sağlar (protSet)
  function crBlocked(d) {
    const m = new Map();
    // 💉 silikonluysa kilo kuralları (w_*) göğüs / kalça bedenini engellemez
    const imp = ['Breast Implants', 'Butt Implants'].map((t, i) => (d.traits || []).includes(t) && ['Boob Size: ', 'Butt Size: '][i]).filter(Boolean);
    const impSkip = (r, v) => /^(w|b)_/.test(r.id || '') && imp.some(p => v.startsWith(p) || crIfs(r).some(x => String(x).startsWith(p)));
    [...crRules(), ...permCfg().rules, ...(T.rules || [])].filter(r => !permOnly(r)).forEach(r => { if (crMatch(r, d)) crExpand(r).forEach(v => { if (!m.has(v) && !impSkip(r, v)) m.set(v, crText(r)); }); });
    // 🌍 memlekette hiç görülmeyen ten (ORIGIN_LOOK ağırlığı 0) seçilemez
    const sw = lookW(d, 'skin'), sg = sw && T.groups.find(g => g.id === 'skin');
    if (sg) sg.values.forEach((v, n) => { if (!sw[n] && !m.has(v)) m.set(v, '🌍 ' + Stories.World.regionOf(d.city)); });
    return m;
  }
  // kurala aykırıları düzeltir (repick: tek seçimli grupta yerine izinli biri gelir); ✅ olamayan olay 🚫'ye, 🚫 olamayan ✅'ye geçer
  // çıkanların yazısını döndürür
  function crFix(d, repick) {
    const bl = crBlocked(d), gone = (d.traits || []).filter(t => bl.has(t));
    d.traits = (d.traits || []).filter(t => !bl.has(t));
    if (repick) gone.forEach(t => { const g = T.groups.find(x => x.single && x.values.includes(t)), ok = g ? g.values.filter(v => !bl.has(v)) : []; if (ok.length) d.traits.push(pick(ok)); });
    return [...gone, ...crFixPerms(d)].map(crLabel);
  }
  // sadece ✅/🚫 listeleri (ör. ✅ Nothing → 🚫 hiçbiri): olamayan olay diğer listeye geçer. Değişenleri döndürür ('a:<id>' / 'd:<id>')
  function crFixPerms(d) {
    const bl = crBlocked(d), moved = [];
    Object.entries(CR_EV).forEach(([pre, ev]) => (d[ev.key] || []).filter(id => bl.has(pre + id)).forEach(id => {
      d[ev.key] = d[ev.key].filter(x => x !== id);
      if (!bl.has(ev.o + id)) d[ev.other] = [...new Set([...(d[ev.other] || []), id])];
      moved.push(pre + id);
    }));
    return moved;
  }
  // kayıtlı tüm karakterlerin ✅/🚫 listelerini kurallara uydurur (kural sonradan eklendiyse); düzelen karakter sayısı
  const crFixAllPerms = () => chars().filter(c => crFixPerms(c).length).length;
  /* ⚙️ İzin ayarları (Oluştur → ✅ İzinler): 🎲 kaç olay seçilir + bu bölümün kendi kuralları.
   * Genel 📏 kurallardaki sadece ✅/🚫 içeren kurallar ilk açılışta buraya gelir, 💾 Kaydet'te oradan taşınır. done(): kaydedince
   * Aynı panel 📏 Kurallar sayfasında "✅ İzin kuralları" sekmesi olarak da açılır (renderPermRulesPage) */
  function permCfgSheet(done) {
    const sh = sheet(`
      <div class="sheet-grip"></div>
      <h3>⚙️ İzin ayarları</h3>
      <div id="pcHost"></div>`, 'light');
    const save = permCfgUI(sh.el.querySelector('#pcHost'), () => { sh.close(); if (done) done(); });
    topSave(sh, save);
  }
  // panel host'a çizilir; dönüş: kaydet fonksiyonu
  function permCfgUI(host, done) {
    const cur = permCfg(), moved = cur.rules.length || (S().monia || {}).permCfg ? [] : crRules().filter(permOnly);
    const dr = { allow: [...cur.allow], deny: [...cur.deny], rules: JSON.parse(JSON.stringify([...cur.rules, ...moved])).map(r => ({ id: r.id, ifs: crIfs(r).slice(0, 1), not: r.not || [] })) };
    const evs = permPool(), max = evs.length;
    const evOpts = (skip, sets) => Object.entries(CR_EV).map(([pre, ev]) => `<optgroup label="${ev.icon} ${ev.key === 'allows' ? 'İzin verdiği' : 'İzin vermediği'}">${evs.filter(e => !skip.includes(pre + e.id)).map(e => `<option value="${esc(pre + e.id)}">${ev.icon} ${esc((e.emojis ? e.emojis + ' ' : '') + e.title)}</option>`).join('')}</optgroup>`).join('')
      + (sets ? `<optgroup label="🧺 Küme">${['*a', '*d'].filter(v => !skip.includes(v)).map(v => `<option value="${v}">${esc(crLabel(v))}</option>`).join('')}</optgroup>` : '');
    const range = (k, icon, label) => `<div class="pc-range"><span>${icon} ${label}</span>
      <label>en az <input type="number" min="0" max="${max}" data-pcn="${k}:0" value="${dr[k][0]}"></label>
      <label>en çok <input type="number" min="0" max="${max}" data-pcn="${k}:1" value="${dr[k][1]}"></label></div>`;
    const body = () => `
      <div class="sec-title" style="margin-top:0">🎲 Rastgelede kaç tane</div>
      ${range('allow', '✅', 'İzin verdiği')}
      ${range('deny', '🚫', 'İzin vermediği')}
      <div class="mo-vars">Havuzda ${max} olay var. Kurallar sayıdan önce gelir: kurala aykırı olacak olay seçilmez (ör. ✅ Nothing çıkarsa 🚫 boş kalır).</div>
      <div class="sec-title">📏 Bu bölümün kuralları <small>· "Eğer şu varsa → şunlar olamaz"</small></div>
      ${moved.length ? `<div class="mo-vars">📦 ${moved.length} kural genel 📏 Oluştur kurallarından buraya alındı; kaydedince oradan taşınır.</div>` : ''}
      <div class="pc-rules">${dr.rules.map((r, i) => `<div class="pc-rule" data-pr="${i}">
        <div class="pc-if"><small>Eğer</small><select data-prif>${r.ifs[0] ? '' : '<option value="">şart seç…</option>'}${evOpts([]).replace(`value="${esc(r.ifs[0] || '')}"`, `value="${esc(r.ifs[0] || '')}" selected`)}</select><button type="button" class="icon-btn" data-prrm aria-label="Sil">🗑️</button></div>
        <div class="pc-not"><small>🚫 olamaz</small>${r.not.map((v, j) => `<button type="button" class="chip mo-pick on${v[0] === '*' ? ' cr-set' : ''}" data-prnrm="${j}">${esc(crLabel(v))} ✕</button>`).join('')}
          <select data-prnot><option value="">➕ ekle…</option>${evOpts([...r.ifs, ...r.not], true)}</select></div>
      </div>`).join('') || '<div class="about">Henüz kural yok. ör. Eğer ✅ Nothing → 🚫 olamaz: 🚫 Diğer tüm reddedişler.</div>'}</div>
      <button type="button" class="btn ghost block" data-pradd style="margin-top:8px">➕ Kural ekle</button>`;
    host.innerHTML = `
      <div id="pcBody">${body()}</div>
      <button type="button" class="btn primary block" id="pcSave" style="margin-top:12px">💾 Kaydet</button>`;
    const box = host.querySelector('#pcBody'), draw = () => { box.innerHTML = body(); };
    box.onchange = e => {
      const t = e.target, row = t.closest('[data-pr]'), r = row && dr.rules[+row.dataset.pr];
      if (t.dataset.pcn) { const [k, j] = t.dataset.pcn.split(':'); dr[k][+j] = Math.max(0, Math.min(max, Math.round(+t.value || 0))); if (dr[k][0] > dr[k][1]) dr[k][+j ? 0 : 1] = dr[k][+j]; return draw(); }
      if ('prif' in t.dataset && t.value) { r.ifs = [t.value]; r.not = r.not.filter(v => v !== t.value); }
      if ('prnot' in t.dataset && t.value) r.not = [...new Set([...r.not, t.value])];
      draw();
    };
    box.onclick = e => {
      const b = e.target.closest('button');
      if (!b) return;
      const row = b.closest('[data-pr]'), r = row && dr.rules[+row.dataset.pr];
      if ('pradd' in b.dataset) { dr.rules.push({ id: Store.uid(), ifs: [], not: [] }); return draw(); }
      if ('prrm' in b.dataset) { dr.rules.splice(+row.dataset.pr, 1); return draw(); }
      if (b.dataset.prnrm != null) { r.not.splice(+b.dataset.prnrm, 1); return draw(); }
    };
    const saveCfg = () => {
      const mo = S().monia = S().monia || {};
      mo.permCfg = { allow: dr.allow, deny: dr.deny, rules: dr.rules.filter(r => r.ifs.length && r.not.length) };
      if (moved.length) mo.crRules = crRules().filter(r => !moved.some(x => x.id === r.id));
      const fixed = crFixAllPerms();
      save();
      notify(fixed ? `İzin ayarları kaydedildi · ${fixed} karakterin izinleri düzeldi` : 'İzin ayarları kaydedildi', '⚙️');
      if (done) done();
    };
    host.querySelector('#pcSave').onclick = saveCfg;
    return saveCfg;
  }

  // 📏 Kurallar sayfasının sekmeleri: genel kurallar · ✅ izin kuralları (#/kurallar/izin)
  const crTabs = k => `<nav class="mo-tabs"><a href="#/kurallar"${k ? '' : ' class="on"'}>📏 Genel kurallar <span class="sc-badge">${crRules().length}</span></a><a href="#/kurallar/izin"${k ? ' class="on"' : ''}>✅ İzin kuralları <span class="sc-badge">${permCfg().rules.length}</span></a></nav>`;
  function renderPermRulesPage() {
    if (ui.prevPage && !ui.prevPage.startsWith('#/kurallar')) ui.crBack = ui.prevPage;
    view.onclick = view.onchange = null;
    view.innerHTML = `
      <div class="page-pad narrow monia">
        ${pageHero('kurallar', '📏', 'Oluştur kuralları', [`${crRules().length + permCfg().rules.length} kural`, 'tüm karakterler için'], '', { back: ui.crBack || '#/me' })}
        ${crTabs('izin')}
        <div class="mo-top sticky pg-bar"><button type="button" class="btn primary sm" id="pcTopSave">💾 Kaydet</button></div>
        <div class="about card">✅ İzin verdiği / 🚫 vermediği olayların kendi kuralları ve 🎲 rastgelede kaç tane seçileceği. Oluştur → ✅ İzinler → ⚙️ ile de açılır.</div>
        <div class="card" id="pcHost"></div>
      </div>`;
    $('#pcTopSave').onclick = permCfgUI($('#pcHost'), () => renderPermRulesPage());
  }

  // 📏 Oluştur kuralları paneli (#/kurallar): tüm karakterler için geçerli. Taslak: ui.crDraft (💾 Kaydet'e kadar)
  function renderRulesPage() {
    const rules = ui.crDraft || (ui.crDraft = JSON.parse(JSON.stringify(crRules())));
    if (ui.prevPage && !ui.prevPage.startsWith('#/kurallar')) ui.crBack = ui.prevPage;
    // ✅ / 🚫 olaylar: 'if' etiketli kategorilerden (izin verdiği / vermediği)
    const permEvs = permPool();
    rules.forEach(r => { if (!r.ifs) { r.ifs = crIfs(r); delete r.if; } });
    const evOpts = (cur, skip) => Object.entries(CR_EV).map(([pre, ev]) => permEvs.length ? `<optgroup label="${ev.icon} ${ev.key === 'allows' ? 'İzin verdiği' : 'İzin vermediği'}">${permEvs.filter(e => !(skip || []).includes(pre + e.id)).map(e => `<option value="${esc(pre + e.id)}"${pre + e.id === cur ? ' selected' : ''}>${ev.icon} ${esc((e.emojis ? e.emojis + ' ' : '') + e.title)}</option>`).join('')}</optgroup>` : '').join('');
    const opts = (cur, skip) => T.groups.filter(g => g.items.length).map(g => `<optgroup label="${esc(g.label)}">${g.values.filter(v => !(skip || []).includes(v)).map(v => `<option value="${esc(v)}"${v === cur ? ' selected' : ''}>${esc(g.single ? g.items[g.values.indexOf(v)] : v)}</option>`).join('')}</optgroup>`).join('') + evOpts(cur, skip);
    const toggles = cur => { const fs = charFields().filter(f => f.type === 'toggle'); return fs.length ? `<optgroup label="🔘 Durumlar (açıksa)">${fs.map(f => `<option value="f:${esc(f.id)}"${'f:' + f.id === cur ? ' selected' : ''}>🔘 ${esc(f.label)}</option>`).join('')}</optgroup>` : ''; };
    // kurala şu an uymayan karakterler
    const broken = r => chars().filter(c => crMatch(r, c) && crExpand(r).some(v => crHas(c, v)));
    // 🧺 küme düğmeleri: tek tıkla bir grubun ya da izin listesinin "diğerleri"
    const sets = r => [
      ...(permEvs.length ? ['*a', '*d'] : []),
      ...T.groups.filter(g => g.single && g.items.length).map(g => 'g:' + g.id)
    ].filter(v => !(r.not || []).includes(v));
    const draw = () => { const y = window.scrollY; renderRulesPage(); window.scrollTo(0, y); };
    view.innerHTML = `
      <div class="page-pad narrow monia">
        ${pageHero('kurallar', '📏', 'Oluştur kuralları', [`${rules.length} kural`, 'tüm karakterler için'], '', { back: ui.crBack || '#/me' })}
        ${crTabs('')}
        <div class="mo-top sticky pg-bar"><button type="button" class="btn primary sm" id="crSave">💾 Kaydet</button></div>
        <div class="about card">Tüm karakterler için geçerli: bir özellik seçiliyse bazı özellikler olamaz (ör. <b>Experience: Virgo</b> → 🚫 <b>Pussy Size: Loose</b>). İzin verdiği / vermediği olaylar da olur: <b>Experience: Virgo</b> → 🚫 <b>✅ Nothing</b> (izin veremez, izin vermediklerine geçer). "Eğer"e birden çok şart ekleyebilirsin; aradaki <b>ve</b>'ye dokununca <b>veya</b> olur ("ve"ler birlikte tutmalı, "veya" ile ayrılan gruplardan biri yeter). 🧺 Küme düğmeleri bir grubun ya da izin listesinin "diğerlerini" tek seferde ekler; sonradan eklenenler de kümeye girer. Oluştur'da seçilemez, 🎲 rastgele de seçmez. ✅/🚫 izinlerin kendi kuralları ve 🎲 sayıları <a href="#/kurallar/izin"><b>✅ İzin kuralları</b></a> sekmesinde.</div>
        <div class="cr-grid">${rules.map((r, i) => { const bad = broken(r); return `<div class="card cr-row" data-ri="${i}">
          <div class="cr-if"><span class="cr-n">${i + 1}</span><small>Eğer</small>${r.ifs.map((v, j) => `${j ? `<button type="button" class="cr-and${(r.ops || [])[j - 1] === 'or' ? ' or' : ''}" data-crop="${j - 1}" title="Dokun: ve ⇄ veya">${(r.ops || [])[j - 1] === 'or' ? 'veya' : 've'}</button>` : ''}<button type="button" class="chip mo-pick on cr-ifc" data-crirm="${j}">${esc(crLabel(v))} ✕</button>`).join('')}
            <select data-crif><option value="">${r.ifs.length ? '➕ ve…' : '➕ şart seç…'}</option>${toggles('')}${opts('', r.ifs)}</select><button type="button" class="icon-btn" data-crrm aria-label="Sil">🗑️</button></div>
          <div class="cr-not"><small>🚫 olamaz</small>${(r.not || []).map((v, j) => `<button type="button" class="chip mo-pick on${/^(\*|g:)/.test(v) ? ' cr-set' : ''}" data-crnrm="${j}">${esc(crLabel(v))} ✕</button>`).join('')}
            <select data-crnot><option value="">➕ ekle…</option>${opts('', [...r.ifs, ...(r.not || [])])}</select></div>
          ${sets(r).length ? `<div class="cr-sets"><small>🧺 Küme</small>${sets(r).map(v => `<button type="button" class="chip cr-setb" data-crset="${esc(v)}">${esc(crLabel(v))}</button>`).join('')}${(r.not || []).length ? '<button type="button" class="chip cr-clear" data-crclr>✕ Temizle</button>' : ''}</div>` : ''}
          ${bad.length ? `<div class="cr-bad">⚠️ Uymayan: ${bad.map(c => esc(c.name)).join(', ')}</div>` : ''}</div>`; }).join('')
          || '<div class="empty"><span class="big">📏</span>Henüz kural yok.<br>➕ Kural ekle ile başla.</div>'}</div>
        <button type="button" class="btn ghost block" id="crAdd" style="margin-top:10px">➕ Kural ekle</button>
      </div>`;
    view.onchange = e => {
      const row = e.target.closest('[data-ri]');
      if (!row) return;
      const r = rules[+row.dataset.ri];
      if ('crif' in e.target.dataset && e.target.value && !r.ifs.includes(e.target.value)) { r.ifs = [...r.ifs, e.target.value]; r.ops = [...(r.ops || []), 'and'].slice(0, r.ifs.length - 1); r.not = (r.not || []).filter(v => !r.ifs.includes(v)); }
      if ('crnot' in e.target.dataset && e.target.value) r.not = [...new Set([...(r.not || []), e.target.value])];
      draw();
    };
    view.onclick = e => {
      const b = e.target.closest('button');
      if (!b) return;
      const row = b.closest('[data-ri]'), r = row && rules[+row.dataset.ri];
      if (b.id === 'crAdd') { rules.push({ id: Store.uid(), ifs: [T.all.find(v => v.endsWith(': ' + VIRGIN_ITEM)) || T.all[0]].filter(Boolean), not: [] }); return draw(); }
      if ('crrm' in b.dataset) { rules.splice(+row.dataset.ri, 1); return draw(); }
      if (b.dataset.crirm != null) { const j = +b.dataset.crirm; r.ifs.splice(j, 1); if (r.ops) r.ops.splice(Math.max(0, j - 1), 1); return draw(); }
      if (b.dataset.crop != null) { r.ops = r.ops || []; r.ops[+b.dataset.crop] = r.ops[+b.dataset.crop] === 'or' ? 'and' : 'or'; return draw(); }
      if (b.dataset.crnrm != null) { r.not.splice(+b.dataset.crnrm, 1); return draw(); }
      if (b.dataset.crset) { r.not = [...(r.not || []), b.dataset.crset]; return draw(); }
      if ('crclr' in b.dataset) { r.not = []; return draw(); }
      if (b.id === 'crSave') {
        MO().crRules = rules.filter(x => x.ifs.length && (x.not || []).length).map(x => ({ id: x.id, ifs: x.ifs, ...((x.ops || []).includes('or') ? { ops: x.ops.slice(0, x.ifs.length - 1) } : {}), not: x.not }));
        ui.crDraft = null;
        const fixed = crFixAllPerms();
        save(); notify(fixed ? `Kurallar kaydedildi · ${fixed} karakterin izinleri düzeldi` : 'Kurallar kaydedildi', '📏'); draw();
      }
    };
    view.querySelector('.pg-back').onclick = () => { ui.crDraft = null; };
  }

  function randomize(d, k) {
    const mod = ui.createMod || 'amor';
    if ((k === 'all' || k === 'set') && mod !== 'amor') {
      // Mod karakterleri tam profil olarak gelir; sadece hangisi olacağı rastgele
      const list = presets(mod);
      const used = usedSets(d);
      const free = list.filter(p => !used.has(p.id) && p.id !== d.set);
      if (list.length) pick(free.length ? free : list).apply(d);
      return;
    }
    if (k === 'all') { delete d.theme; d.traits = []; d.about = ''; d.gender = Math.random() < TRANS_F_RATE ? '⚧♀' : '♀'; }
    if (k === 'all' || k === 'set') {
      if (SETS.length) {
        const used = usedSets(d);
        const free = SETS.filter(s => !used.has(s.id) && s.id !== d.set);
        if (k === 'all') d.name = '';
        applySet(d, pick(free.length ? free : SETS));
      }
      if (k === 'set') return;
      // Amor gibi: fotoğraf seti + isim havuzundan isim; 🌍 önce memleket (ülke → şehir), isim o ülkeye göre
      d.city = W ? W.randCity(W.randCountry()) : pick(P.cities);
      d.name = worldName(d);
    }
    if (k === 'name') d.name = worldName(d);
    if (k === 'all' || k === 'age') d.age = randAge(d.name);
    { const r = k === 'age' && AGE_R[cmTrait(d, 'Age')]; if (r && !ageOk('Age: ' + cmTrait(d, 'Age'), d.age)) d.age = String(randInt(r[0], r[1])); }
    if (k === 'place') d.city = W ? W.randCity(W.countryOf(d.city) || W.randCountry()) : pick(P.cities);
    if (k === 'all' || k === 'place') d.job = randJob(d.age);
    if (k === 'all' || k === 'zodiac') d.zodiac = pick(T.zodiacs);
    if (k === 'all' || k === 'bio') d.bio = pick(P.bios);
    T.groups.forEach(g => {
      if (k !== 'all' && k !== g.id) return;
      const n = g.single ? 1 : g.id === 'personality' ? 2 + Math.floor(Math.random() * 2) : g.id === 'aesthetic' ? +(Math.random() < .15) : 1 + Math.floor(Math.random() * 2);
      d.traits = d.traits.filter(t => !g.values.includes(t));
      // 📏 kurala göre olamayacaklar seçilmez
      // 🏠 Yaşam: evliyse Kocasıyla Yaşıyor, değilse tek / ev arkadaşı
      const bl = crBlocked(d), ok = g.values.filter(v => !bl.has(v) && (g.id !== 'living' || (v === LIVE_KOCA) === ccWed(d))
        && (g.id !== 'relationship' || (v === REL_WED) === ccWed(d)) && (g.id !== 'agerange' || ageOk(v, d.age)));
      // 🌍 Skin Tone / Hair Color memlekete göre ağırlıklı (ORIGIN_LOOK)
      // 🌍 Boy / Göğüs / Kalça da memlekete göre ağırlıklı (ORIGIN_LOOK height / boob / butt)
      const pool = ok.length ? ok : g.values, lk = g.single && { skin: 'skin', haircolor: 'hair', eyecolor: 'eye', height: 'height', boob: 'boob', butt: 'butt', eyeshape: 'eyes', hairtexture: 'htex', nose: 'nose', faceshape: 'face', lips: 'lips', brows: 'brows', cheeks: 'cheeks' }[g.id], lw = lk && lookW(d, lk);
      if (lw) {
        const ks = g.items, ws = pool.map(v => lw[ks.indexOf(v.replace(/^[^:]+:\s*/, ''))] || 0);
        if (ws.some(Boolean)) { d.traits = d.traits.concat(pool[wPick(ws, Math.random())]); return; }
      }
      d.traits = d.traits.concat(sample(pool, n));
    });
    if (d.traits) crFix(d, true);
    if (k === 'all' || k === 'color') d.colors = pick(T.colors);
    // 🛡️ korunma & boşalma önce seçilir (📏 kurallara uyanlardan); ❤️/💔 onun sınırlarına göre gelir
    if (k === 'all' || k === 'perm') protRand(d);
    // ❤️/💔 sadece 'event' etiketli kategorilerden; aynı olay iki listede olmaz
    // ❤️ 4–6 sevdiği, 💔 2–3 sevmediği (havuz yetmezse ikisi de küçülür; üst sınır 7 / 3 → Store FEEL_MAX)
    if (k === 'all' || k === 'feel') {
      const nl = 4 + Math.floor(Math.random() * 3), nd = 2 + Math.floor(Math.random() * 2);
      const pool = sample(feelPool().map(e => e.id), nl + nd);
      const n = Math.min(nl, Math.ceil(pool.length * nl / (nl + nd)));
      d.likes = pool.slice(0, n);
      d.dislikes = pool.slice(n);
      // 🦄 0–2 fantezi, çoğu ❤️
      sample(fantPool().map(e => e.id), Math.floor(Math.random() * 3)).forEach(id => (Math.random() < .7 ? d.likes : d.dislikes).push(id));
    }
    // 💦 korunma sınırı: içe izin yoksa içe boşalma ❤️ olamaz (💔'ye geçer, yoksa yarı yarıya biri 💔 olur); izin varsa yarı yarıya biri ❤️
    if (k === 'all' || k === 'feel' || k === 'perm') {
      protFixFeel(d);
      const inside = feelPool().filter(e => isInsideCum(e) && !(d.likes || []).includes(e.id) && !(d.dislikes || []).includes(e.id));
      const no = protGet(d).ice !== 'var', has = feelEvents(no ? d.dislikes : d.likes).some(isInsideCum);
      if (inside.length && !has && Math.random() < .5) (no ? d.dislikes : d.likes).push(pick(inside).id);
    }
    // 👗 genelde giydikleri (kişiliğe göre günlük / iddialı) ve şu anki kombin
    if (k === 'all' || k === 'wear') randWear(d);
    // 🌱 doğurganlık: çoğu normal civarı, uçlar seyrek
    if ((k === 'all' || k === 'fert') && charFields().some(f => f.id === FERT_ID)) {
      const v = Math.round((Math.random() + Math.random() + Math.random()) / 3 * 20) * 5;
      d.fields = { ...(d.fields || {}), [FERT_ID]: v };
    }
    // 📏 izin kuralları (ör. Virgo → ✅ X olamaz) seçilen olaylara da uygulanır
    if (d.traits) crFix(d, true);
  }

  /* Oluştur ekranı: üstte sekmeler (CR_PANES, aynı anda tek bölüm), özellik kartları başlığa dokununca katlanır (data-fold;
   * katlıyken seçilenler başlıkta görünür, bu tarayıcıda hatırlanır) */
  const CR_PANES = [['temel', '👤 Temel'], ['kisilik', '💫 Kişilik'], ['vucut', '🍑 Vücut'], ['gorunus', '📏 Görünüş'],
    ['olay', '❤️ Olaylar'], ['izin', '🛡️ İzinler'], ['giyim', '👗 Giyim'], ['ek', '🧩 Ek']];
  const CR_GROUP_PANE = {
    pussy: 'vucut', anal: 'vucut', weight: 'vucut', boob: 'vucut', butt: 'vucut', aesthetic: 'vucut',
    height: 'gorunus', bodytype: 'gorunus', haircolor: 'gorunus', hairlength: 'gorunus', skin: 'gorunus', lips: 'gorunus', legs: 'gorunus',
    waist: 'gorunus', fashion: 'gorunus', marks: 'gorunus', eyecolor: 'gorunus', accessory: 'gorunus', care: 'gorunus', habit: 'gorunus',
    faceshape: 'gorunus', eyeshape: 'gorunus', nose: 'gorunus', brows: 'gorunus', cheeks: 'gorunus', chin: 'gorunus', hairtexture: 'gorunus', hairstyle: 'gorunus'
  };
  const CR_FOLD_DEF = ['job', 'zodiac'];   // uzun listeler ilk açılışta katlı
  const FOLD_KEY = 'amor-stories:create-fold';
  const createFolds = v => { try { if (v) localStorage.setItem(FOLD_KEY, JSON.stringify(v)); return JSON.parse(localStorage.getItem(FOLD_KEY) || '{}'); } catch (e) { return v || {}; } };
  function polishCreate() {
    const nav = $('#crNav');
    if (!nav) return;
    const head = view.querySelector('.create .editor-head');
    nav.style.top = head.offsetHeight + 'px';
    // 📑 sekmeler: aynı anda tek bölüm görünür; sayaç o bölümde seçili olanları gösterir
    const counts = () => nav.querySelectorAll('[data-tab]').forEach(b => {
      const n = b.dataset.tab === 'temel' || b.dataset.tab === 'ek' ? 0 : view.querySelectorAll(`.cr-pane[data-pane="${b.dataset.tab}"] .presets button.on`).length;
      b.querySelector('.cr-cnt').textContent = n || '';
    });
    const show = k => {
      const i = CR_PANES.findIndex(p => p[0] === k);
      if (i < 0) return;
      ui.create.tab = k;
      view.querySelectorAll('.cr-pane').forEach(p => { p.hidden = p.dataset.pane !== k; });
      nav.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('on', b.dataset.tab === k));
      const on = nav.querySelector('.on');
      if (on) nav.scrollTo({ left: on.offsetLeft - nav.clientWidth / 2 + on.offsetWidth / 2, behavior: 'smooth' });
      const [pb, nb] = view.querySelectorAll('.cr-step [data-step]');
      pb.disabled = !i; pb.querySelector('span').textContent = i ? CR_PANES[i - 1][1] : '';
      nb.disabled = i >= CR_PANES.length - 1; nb.querySelector('span').textContent = i < CR_PANES.length - 1 ? CR_PANES[i + 1][1] : '';
      view.querySelector('.cr-step > span').textContent = `${i + 1} / ${CR_PANES.length}`;
      const top = nav.getBoundingClientRect().top + window.scrollY - head.offsetHeight;
      if (window.scrollY > top) window.scrollTo({ top, behavior: 'smooth' });
    };
    nav.onclick = e => { const b = e.target.closest('[data-tab]'); if (b) show(b.dataset.tab); };
    view.querySelectorAll('.cr-step [data-step]').forEach(b => b.onclick = () => {
      const i = CR_PANES.findIndex(p => p[0] === ui.create.tab) + +b.dataset.step;
      if (CR_PANES[i]) show(CR_PANES[i][0]);
    });
    counts();
    view.querySelector('.create').addEventListener('click', e => { if (e.target.closest('.presets')) setTimeout(counts); });
    const folds = createFolds();
    view.querySelectorAll('.cr-fold').forEach(card => {
      const head = card.querySelector('.row2 > span');
      const sum = () => {
        let el = head.querySelector('.fold-sum');
        if (!el) { el = document.createElement('em'); el.className = 'fold-sum'; head.appendChild(el); }
        const on = [...card.querySelectorAll('.presets button.on')].map(b => b.textContent.replace(' ✕', '').trim());
        el.textContent = on.length ? on.slice(0, 3).join(', ') + (on.length > 3 ? ` +${on.length - 3}` : '') : '';
      };
      const fk = card.dataset.fold;
      card.classList.toggle('folded', fk in folds ? !!folds[fk] : CR_FOLD_DEF.includes(fk));
      sum();
      head.onclick = () => {
        card.classList.toggle('folded');
        const f = createFolds();
        f[card.dataset.fold] = card.classList.contains('folded');
        createFolds(f);
      };
      card.addEventListener('click', e => { if (e.target.closest('.presets')) setTimeout(sum); });
    });
  }

  // 📚 Hazır karakterlerin fotoğraf setleri: ayrı panelde albüm gibi ızgara; dokununca o set uygulanır
  function setAlbumSheet(mod, list, used, curId, pick) {
    const card = p => `<button type="button" class="al-card${p.id === curId ? ' on' : ''}${used.has(p.id) ? ' used' : ''}" data-alset="${esc(p.id)}" data-q="${esc((p.name || '').toLocaleLowerCase('tr'))}">
      <span class="al-img">${p.thumb ? `<img src="${esc(p.thumb)}" alt="" loading="lazy">` : `<span class="set-ph" style="background:${esc(grad(p))}">${initial(p.name)}</span>`}
        ${used.has(p.id) ? '<em class="al-badge">kullanımda</em>' : ''}${p.id === curId ? '<em class="al-badge on">✓ seçili</em>' : ''}</span>
      <b>${esc(p.name)}</b></button>`;
    const sh = sheet(`
      <div class="sheet-grip"></div>
      <div class="al-head"><h3>📚 ${esc(mod.name)} albümü <small>${list.length} set</small></h3></div>
      <label class="mo-search al-search"><span>🔍</span><input type="search" id="alQ" placeholder="İsim ara…"></label>
      <div class="al-grid">${list.map(card).join('')}</div>`, 'light album-sheet');
    const el = sh.el;
    el.querySelector('#alQ').oninput = e => {
      const q = e.target.value.toLocaleLowerCase('tr').trim();
      el.querySelectorAll('[data-alset]').forEach(b => { b.hidden = !!q && !b.dataset.q.includes(q); });
    };
    el.onclick = e => {
      const b = e.target.closest('[data-alset]');
      if (!b) return;
      b.classList.add('picked');
      setTimeout(() => { sh.close(); pick(list.find(p => p.id === b.dataset.alset)); }, 160);
    };
    const on = el.querySelector('.al-card.on');
    if (on) setTimeout(() => on.scrollIntoView({ block: 'center' }), 60);
  }

  function renderCreate(id) {
    const key = id || 'new';
    if (!ui.create || ui.create.key !== key) {
      const orig = id && byId(id);
      const d = orig ? JSON.parse(JSON.stringify(orig)) : blankChar();
      if (orig) ui.createMod = orig.mod || 'amor';
      else randomize(d, 'all'); // Amor gibi: yeni karakter hazır bir öneriyle başlar
      ui.create = { key, d };
    }
    const d = ui.create.d;
    const mod = modOf(ui.createMod || 'amor');
    const list = presets(mod.id);
    const back = id ? `#/p/${id}` : '#/home';
    const preset = (val, on, attr) => `<button type="button" ${attr}="${esc(val)}" class="${on ? 'on' : ''}">${esc(val)}</button>`;
    const dice = k => `<button type="button" class="dice-btn" data-dice="${k}" aria-label="Rastgele">🎲</button>`;
    const custom = d.traits.filter(t => !T.all.includes(t));
    const used = usedSets(d);
    const crBl = crBlocked(d);
    const tab = CR_PANES.some(p => p[0] === ui.create.tab) ? ui.create.tab : 'temel', tabI = CR_PANES.findIndex(p => p[0] === tab);

    view.innerHTML = `
      <div class="create">
        ${pageHero('create', id ? '✏️' : '✨', id ? 'Karakteri Düzenle' : 'Karakter Oluştur', [d.name ? esc(d.name) : '', `${chars().length} karakter`, `${crRules().length} kural`], '', { back, pic: id ? d.photo || d.album[0] : '' })}
        <div class="editor-head pg-bar">
          <a class="chip" href="#/kurallar" title="Oluştur kuralları">📏 Kurallar</a>
          <button class="chip dice-all" id="allDice">🎲 Hepsi</button>
          <button class="btn primary sm" id="saveTop">${id ? '💾 Kaydet' : '✨ Oluştur'}</button>
        </div>

        <nav class="cr-nav" id="crNav">${CR_PANES.map(([k, l]) => `<button type="button" data-tab="${k}" class="${k === tab ? 'on' : ''}">${l}<em class="cr-cnt"></em></button>`).join('')}</nav>

        <div class="cr-pane" data-pane="temel"${tab === 'temel' ? '' : ' hidden'}>
        <div class="preview cr-pv" id="pv">${previewHtml(d)}</div>

        <div class="ctrl">
          <div class="row2"><span>⭐ Hazır karakterler</span>${dice('set')}</div>
          <div class="mod-tabs">${MODS.map(m => `<button type="button" data-mod="${m.id}" class="${m.id === mod.id ? 'on' : ''}">${modIcon(m)}${esc(m.name)}</button>`).join('')}</div>
          <small class="mod-desc">${esc(mod.desc || '')}</small>
          ${list.length ? (() => { const curSet = list.find(p => p.id === d.set), peek = [curSet, ...list.filter(p => p !== curSet)].filter(Boolean).slice(0, 4); return `
          <button type="button" class="set-open" id="setOpen">
            <span class="set-stack">${peek.map(p => p.thumb ? `<img src="${esc(p.thumb)}" alt="" loading="lazy">` : `<span class="set-ph" style="background:${esc(grad(p))}">${initial(p.name)}</span>`).join('')}</span>
            <span class="set-open-t"><b>📚 Fotoğraf albümünü aç</b><small>${list.length} set${used.size ? ` · ${list.filter(p => used.has(p.id)).length} kullanımda` : ''}${curSet ? ` · seçili: ${esc(curSet.name)}` : ''}</small></span>
            <span class="set-open-go">›</span>
          </button>`; })() : `<div class="empty" style="padding:16px">${mod.gallery && !GAL.cached() ? 'Galeri yükleniyor…' : 'Bu modda karakter yok'}</div>`}
          ${mod.gallery ? `<button type="button" class="btn ghost sm" id="galSets" style="margin-top:8px">🔄 Albümleri yenile</button> <a class="btn ghost sm" href="${esc(GAL.site)}" target="_blank" rel="noopener" style="margin-top:8px">Galeriyi aç ↗</a>` : ''}
          ${!id && mod.id !== 'amor' && list.some(p => !used.has(p.id)) ? `<button type="button" class="btn ghost block" id="addAll" style="margin-top:10px">➕ Tüm ${esc(mod.name)} karakterlerini ekle (${list.filter(p => !used.has(p.id)).length})</button>` : ''}
        </div>

        <div class="ctrl">
          <div class="row2"><span>📸 Profil fotoğrafı</span><small>kare kırpılır</small></div>
          <div class="photo-pick">
            <label class="pp">${avatar(Object.assign({}, d, { name: d.name || '+' }), 96)}<span class="cam">📷</span>
              <input type="file" accept="image/*" id="photoIn" hidden></label>
            <div class="pp-side">
              <small>Mesajlarda ve profilde görünür.</small>
              ${GAL ? `<button type="button" class="chip" id="galPP">🖼️ ${esc(GAL.name)}'den seç</button>` : ''}
              ${d.photo ? '<button type="button" class="chip" id="rmPhoto">Fotoğrafı kaldır</button>' : ''}
            </div>
          </div>
        </div>

        <div class="ctrl">
          <div class="row2"><span>🖼️ Albüm</span><small>${d.album.length}/${MAX_ALBUM} · ilki kapak olur</small></div>
          <div class="album-strip">
            ${d.album.map((src, i) => `<div class="ph${src === d.photo ? ' is-pp' : ''}"><img src="${esc(src)}" alt=""><button type="button" class="rm" data-rm="${i}" aria-label="Sil">✕</button>
              <button type="button" class="pp" data-setpp="${i}" title="Profil fotoğrafı yap">${src === d.photo ? '👤 Profil' : '👤'}</button></div>`).join('')}
            ${d.album.length < MAX_ALBUM ? '<label class="ph add">+<input type="file" accept="image/*" multiple id="albumIn" hidden></label>' : ''}
            ${d.album.length < MAX_ALBUM && GAL ? `<button type="button" class="ph add gal" id="galAlbum" title="${esc(GAL.name)}'den ekle">🖼️</button>` : ''}
          </div>
        </div>

        <div class="ctrl">
          <div class="row2"><span>✍️ İsim</span><span class="dice-pair"><button type="button" class="dice-btn" id="fancyBtn" title="Süslü isim (✨Elif✨, ELİF, Eliff, ((ELİF)), Küçük Elif…)">🎀</button>${dice('name')}</span></div>
          <input type="text" id="cName" maxlength="40" value="${esc(d.name)}" placeholder="ör. Elif">
        </div>

        <div class="ctrl">
          <div class="row2"><span>👤 Cinsiyet ve yaş</span>${dice('age')}</div>
          <div class="presets">${preset('♀', d.gender === '♀', 'data-gender')}${preset('♂', d.gender === '♂', 'data-gender')}<button type="button" data-gender="⚧♀" class="${d.gender === '⚧♀' ? 'on' : ''}" title="Trans Kadın">⚧️ Trans Kadın</button></div>
          <input type="text" id="cAge" inputmode="numeric" maxlength="3" value="${esc(d.age)}" placeholder="Yaş">
        </div>

        <div class="ctrl">
          <div class="row2"><span>📍 Şehir ve meslek</span>${dice('place')}</div>
          <input type="text" id="cCity" maxlength="30" value="${esc(d.city)}" placeholder="Memleket (ör. İzmir, Tokyo, Paris)">
        </div>

        <div class="ctrl cr-fold" data-fold="job">
          <div class="row2"><span>💼 Meslek <small>gruplara göre</small></span></div>
          ${[...P.jobGroups, ...(d.job && !P.jobGroups.some(g => g.jobs.includes(d.job)) ? [{ ic: (P.jobGroupOf(d.job) || { ic: '💼' }).ic, name: 'Diğer', jobs: [d.job] }] : [])]
            .map(g => `<div class="mo-sub">${g.ic} ${esc(g.name)}</div><div class="presets">${g.jobs.map(j => `<button type="button" data-job="${esc(j)}" class="${d.job === j ? 'on' : ''}">${esc(j)}</button>`).join('')}</div>`).join('')}
        </div>

        <div class="ctrl cr-fold" data-fold="zodiac">
          <div class="row2"><span>✦ Burç</span>${dice('zodiac')}</div>
          <div class="presets">${T.zodiacs.map(z => preset(z, d.zodiac === z, 'data-zodiac')).join('')}</div>
        </div>

        <div class="ctrl">
          <div class="row2"><span>💬 Durum <small>profilde görünen kısa söz</small></span>${dice('bio')}</div>
          <input type="text" id="cBio" maxlength="80" value="${esc(d.bio)}" placeholder="ör. kahvesiz konuşmam ☕">
        </div>

        <div class="ctrl">
          <div class="row2"><span>🎨 Renk <small>fotoğraf yoksa avatar ve kapak</small></span>${dice('color')}</div>
          <div class="swatches">${T.colors.map((p, i) => `<button type="button" class="sw ${p.join() === (d.colors || []).join() ? 'on' : ''}" data-color="${i}" style="background:linear-gradient(135deg,${p[0]},${p[1]})" aria-label="Renk ${i + 1}"></button>`).join('')}</div>
        </div>
        </div>

        ${['kisilik', 'vucut', 'gorunus'].map(pn => `<div class="cr-pane cr-grid" data-pane="${pn}"${tab === pn ? '' : ' hidden'}>${T.groups.filter(g => g.items.length && (CR_GROUP_PANE[g.id] || 'kisilik') === pn).map(g => `
          <div class="ctrl cr-fold${g.single ? ' cr-one' : ''}" data-fold="${esc(g.id)}">
            <div class="row2"><span>${esc(g.label)} <small>${g.single ? 'birini seç' : 'birden çok seçebilirsin'}</small></span>${dice(g.id)}</div>
            <div class="presets">${g.items.map((t, i) => `<button type="button" data-trait="${esc(g.values[i])}" data-tg="${esc(g.id)}" class="${d.traits.includes(g.values[i]) ? 'on' : ''}${crBl.has(g.values[i]) ? ' blocked' : ''}">${esc(t)}</button>`).join('')}</div>
          </div>`).join('')}</div>`).join('')}

        <div class="cr-pane" data-pane="ek"${tab === 'ek' ? '' : ' hidden'}>
        <div class="ctrl">
          <div class="row2"><span>➕ Diğer özellikler</span></div>
          ${custom.length ? `<div class="presets">${custom.map(t => `<button type="button" class="on x" data-trait="${esc(t)}">${esc(t)}</button>`).join('')}</div>` : ''}
          <input type="text" id="cCustom" maxlength="30" placeholder="Özellik yaz ve Enter'a bas">
        </div>
        <div class="ctrl">
          <div class="row2"><span>🏷️ Etiketler</span><small>profilde ve ana sayfada görünür</small></div>
          ${(d.tags || []).length ? `<div class="presets">${d.tags.map(t => `<button type="button" class="on x" data-tagrm="${esc(t)}">🏷️ ${esc(t)}</button>`).join('')}</div>` : ''}
          <input type="text" id="cTag" maxlength="24" placeholder="Etiket yaz ve Enter'a bas (ör. ex sevgili, iş arkadaşı)">
        </div>

        <div class="ctrl">
          <div class="row2"><span>🧩 Ek özellikler <small>kendi alanların: sayı, kaydırıcı, aç/kapa, seçim…</small></span><button type="button" class="chip" id="cfEdit">⚙️ Alanları düzenle</button></div>
          <div id="cfBox">${charFields().length ? charFields().map(f => cfInput(f, (d.fields || {})[f.id])).join('') : '<small class="mo-empty">Henüz alan yok. ⚙️ ile ekle (ör. 📏 Boy: sayı, 💍 Evli mi: aç/kapa, 👀 Göz rengi: seçim).</small>'}</div>
        </div>

        <div class="ctrl">
          <div class="row2"><span>📝 Hakkında</span><small>geçmişi, sırları, ilişkileri</small></div>
          <textarea id="cAbout" rows="4" maxlength="2000" placeholder="Nasıl konuşur, neyi sever, kimden hoşlanır...">${esc(d.about)}</textarea>
        </div>
        </div>

        <div class="cr-pane" data-pane="olay"${tab === 'olay' ? '' : ' hidden'}>
        <div class="ctrl" id="feelBox">
          <div class="row2"><span>❤️ Sevdiği / 💔 Sevmediği olaylar <small>"${CHAT_TOP_TAG}" etiketli kategorilerden</small></span>${dice('feel')}</div>
          ${FEELS.map(f => `<div class="mo-sub">${f.icon} ${f.label}</div>
            <div class="presets">${feelEvents(d[f.key]).map(e => `<button type="button" class="on x" data-feelrm="${f.key}" data-id="${esc(e.id)}">${evEmo(e)}${esc(e.title)}</button>`).join('')}
              <button type="button" class="chip" data-feeladd="${f.key}">➕ Seç</button></div>`).join('')}
        </div>

        </div>

        <div class="cr-pane" data-pane="izin"${tab === 'izin' ? '' : ' hidden'}>
        <div class="ctrl feel-box" id="permBox">
          <div class="row2"><span>🛡️ Korunma & boşalma <small>✅/🚫 izinler seçimlere göre dolar · kademeler kuraldır</small></span><button type="button" class="dice-btn" id="permCfgBtn" aria-label="İzin ayarları">⚙️</button>${dice('perm')}</div>
          ${protBox(d)}
        </div>

        </div>

        <div class="cr-pane" data-pane="giyim"${tab === 'giyim' ? '' : ' hidden'}>
        <div class="ctrl">
          <div class="row2"><span>👗 Giyim <small>genelde giydikleri · profilde istediğin gibi giydirirsin</small></span><button type="button" class="dice-btn" id="wearEdit" aria-label="Düzenle">✏️</button>${dice('wear')}</div>
          ${CL.slots.map(s => { const its = (d.wardrobe || []).map(clItem).filter(x => x && x.slot === s.id); return `<div class="mo-sub">${s.icon} ${esc(s.label)}</div>
            <div class="presets">${its.map(x => `<button type="button" class="on x${x.style === 'i' ? ' bold' : ''}" data-wrm="${esc(x.id)}">${x.emoji} ${esc(x.name)}${x.style === 'i' ? ' 🔥' : ''}</button>`).join('') || '<small class="mo-empty">—</small>'}</div>`; }).join('')}
        </div>
        </div>

        <div class="cr-step">
          <button type="button" class="btn ghost sm" data-step="-1"${tabI ? '' : ' disabled'}>‹ <span>${tabI ? CR_PANES[tabI - 1][1] : ''}</span></button>
          <span>${tabI + 1} / ${CR_PANES.length}</span>
          <button type="button" class="btn ghost sm" data-step="1"${tabI < CR_PANES.length - 1 ? '' : ' disabled'}><span>${tabI < CR_PANES.length - 1 ? CR_PANES[tabI + 1][1] : ''}</span> ›</button>
        </div>

        <div class="actions" style="padding-bottom:calc(20px + var(--safe-b))">
          ${id ? '<button class="btn ghost" id="delBtn" style="color:#ff2d55">🗑️ Sil</button>' : '<button class="btn ghost" id="clearBtn">Temizle</button>'}
          <button class="btn primary" id="saveBtn">${id ? '💾 Kaydet' : '✨ Oluştur'}</button>
        </div>
      </div>`;


    const redraw = () => { const y = window.scrollY; renderCreate(id); window.scrollTo(0, y); };
    polishCreate();
    // 👗 gardırop: ✕ ile çıkar, ✏️ ile seç (genelde giydikleri); kombin gardıroptan kurulur
    view.querySelectorAll('[data-wrm]').forEach(b => b.onclick = () => { d.wardrobe = (d.wardrobe || []).filter(x => x !== b.dataset.wrm); d.outfit = randOutfit(d); redraw(); });
    $('#wearEdit').onclick = () => dressSheet(d, () => { d.outfit = randOutfit(d); redraw(); }, true);
    // 🖼️ Lara Gallery: albümler gelince listeyi yenile; profil / albüm için galeriden seçim
    if (mod.gallery && !GAL.cached()) splashWhile(GAL.load()).then(() => { if (ui.createMod === mod.id && ui.route.name === 'create') redraw(); }, e => notify(e.message, '⚠️'));
    if ($('#galSets')) $('#galSets').onclick = () => splashWhile(GAL.load(true)).then(() => { redraw(); notify('Albümler yenilendi', '🖼️'); }, e => notify(e.message, '⚠️'));
    if ($('#galPP')) $('#galPP').onclick = () => galleryPicker({ title: 'Profil fotoğrafı' }, ([u]) => {
      d.photo = u;
      if (!d.album.includes(u) && d.album.length < MAX_ALBUM) d.album.unshift(u);
      redraw();
    });
    if ($('#galAlbum')) $('#galAlbum').onclick = () => galleryPicker({ title: 'Albüme ekle', multi: true, max: MAX_ALBUM - d.album.length }, us => {
      us.forEach(u => { if (!d.album.includes(u) && d.album.length < MAX_ALBUM) d.album.push(u); });
      if (!d.photo && d.album.length) d.photo = d.album[0];
      redraw();
    });
    if ($('#setOpen')) $('#setOpen').onclick = () => setAlbumSheet(mod, list, used, d.set, p => { p.apply(d); redraw(); });
    view.querySelectorAll('[data-mod]').forEach(b => b.onclick = () => {
      if (ui.createMod === b.dataset.mod) return;
      ui.createMod = b.dataset.mod;
      // yeni karakterde o moddan baştan bir öneri getir
      if (!id) { ui.create.d = blankChar(); randomize(ui.create.d, 'all'); }
      redraw();
    });
    if ($('#addAll')) $('#addAll').onclick = () => {
      const used0 = usedSets({});
      const fresh = list.filter(p => !used0.has(p.id));
      fresh.forEach(p => { const c = blankChar(); p.apply(c); c.id = Store.uid(); c.created = Date.now(); chars().push(c); });
      save();
      ui.create = null;
      notify(`${fresh.length} ${mod.name} karakteri eklendi`, '✨');
      location.hash = '#/home';
    };
    view.querySelectorAll('[data-dice]').forEach(b => b.onclick = () => { randomize(d, b.dataset.dice); redraw(); });
    $('#allDice').onclick = () => { randomize(d, 'all'); redraw(); };
    const pv = () => { $('#pv').innerHTML = previewHtml(d); };
    const bindText = (sel, k, fn) => { const el = $(sel); el.oninput = () => { d[k] = fn ? fn(el) : el.value; }; el.onchange = pv; };
    bindText('#cName', 'name');
    // 🎀 her basışta aynı sade isimden yeni bir süslü hâl (isim elle değiştiyse yeni hâli esas alınır)
    $('#fancyBtn').onclick = () => {
      const st = ui.create;
      const base = st.fancy === d.name && st.base ? st.base : d.name.trim();
      if (!base) { notify('Önce bir isim yaz ya da 🎲 ile seç', '🎀'); return; }
      st.base = base;
      st.fancy = d.name = fancyName(base);
      redraw();
    };
    bindText('#cAge', 'age', el => (el.value = el.value.replace(/\D/g, '')));
    { const a = $('#cAge'), ch = a.onchange; a.onchange = () => { if (a.value && +a.value < 18) d.age = a.value = '18'; ch(); }; }   // 🔞 alt sınır 18
    bindText('#cCity', 'city');
    // 🌍 memleket değişince o memlekette olamayan ten yerine uygun biri gelir
    $('#cCity').onchange = () => { const gone = crFix(d, true); if (gone.length) { notify(`📏 Kurala göre çıkarıldı: ${gone.join(', ')}`, '📏'); redraw(); } else pv(); };
    view.querySelectorAll('[data-job]').forEach(b => b.onclick = () => {
      d.job = d.job === b.dataset.job ? '' : b.dataset.job;
      view.querySelectorAll('[data-job]').forEach(x => x.classList.toggle('on', x.dataset.job === d.job));
      pv();
    });
    bindText('#cBio', 'bio');
    bindText('#cAbout', 'about');

    $('#photoIn').onchange = async e => {
      const f = e.target.files[0];
      if (!f) return;
      try { d.photo = await readPhoto(f, 320, true); d.set = ''; redraw(); } catch (err) { notify('Fotoğraf okunamadı', '⚠️'); }
    };
    if ($('#rmPhoto')) $('#rmPhoto').onclick = () => { d.photo = ''; d.set = ''; redraw(); };
    if ($('#albumIn')) $('#albumIn').onchange = async e => {
      for (const f of [...e.target.files].slice(0, MAX_ALBUM - d.album.length)) {
        try { d.album.push(await readPhoto(f, 720, false)); } catch (err) { notify('Fotoğraf okunamadı', '⚠️'); }
      }
      redraw();
    };
    view.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { d.album.splice(+b.dataset.rm, 1); redraw(); });
    view.querySelectorAll('[data-setpp]').forEach(b => b.onclick = () => { d.photo = d.album[+b.dataset.setpp]; redraw(); });

    view.querySelectorAll('[data-gender]').forEach(b => b.onclick = () => {
      d.gender = b.dataset.gender;
      view.querySelectorAll('[data-gender]').forEach(x => x.classList.toggle('on', x === b));
      pv();
    });
    view.querySelectorAll('[data-zodiac]').forEach(b => b.onclick = () => {
      d.zodiac = d.zodiac === b.dataset.zodiac ? '' : b.dataset.zodiac;
      view.querySelectorAll('[data-zodiac]').forEach(x => x.classList.toggle('on', x.dataset.zodiac === d.zodiac));
      pv();
    });
    view.querySelectorAll('[data-trait]').forEach(b => b.onclick = () => {
      const t = b.dataset.trait;
      const g = T.groups.find(x => x.id === b.dataset.tg);
      const was = d.traits.includes(t), bl0 = crBlocked(d);
      // 📏 kural: bu özellik şu an olamaz
      if (!was && bl0.has(t)) { notify(`📏 ${bl0.get(t)} varken ${t} olamaz`, '📏'); return; }
      if (g && g.single) d.traits = d.traits.filter(x => !g.values.includes(x));
      d.traits = was ? d.traits.filter(x => x !== t) : d.traits.concat(t);
      const gone = crFix(d);
      if (gone.length) notify(`📏 Kurala göre çıkarıldı: ${gone.join(', ')}`, '📏');
      if (!T.all.includes(t) || crRules().length || (T.rules || []).length) return redraw();
      view.querySelectorAll('[data-trait]').forEach(x => { if (x.dataset.tg) x.classList.toggle('on', d.traits.includes(x.dataset.trait)); });
      pv();
    });
    $('#cCustom').onkeydown = e => {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      const t = e.target.value.trim();
      if (t && !d.traits.includes(t)) { d.traits.push(t); redraw(); $('#cCustom').focus(); }
    };
    $('#cTag').onkeydown = e => {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      const t = e.target.value.trim().replace(/^#/, '');
      d.tags = d.tags || [];
      if (t && !d.tags.some(x => lower(x) === lower(t))) { d.tags.push(t); redraw(); $('#cTag').focus(); }
    };
    view.querySelectorAll('[data-tagrm]').forEach(b => b.onclick = () => { d.tags = d.tags.filter(t => t !== b.dataset.tagrm); redraw(); });
    view.querySelectorAll('[data-color]').forEach(b => b.onclick = () => {
      d.colors = T.colors[+b.dataset.color];
      redraw();
    });
    if ($('#clearBtn')) $('#clearBtn').onclick = () => { ui.create = { key: 'new', d: blankChar() }; renderCreate(null); window.scrollTo(0, 0); };
    if ($('#delBtn')) $('#delBtn').onclick = () => removeChar(byId(id));

    $('#saveTop').onclick = () => $('#saveBtn').click();
    // 🧩 ek özellikler: yazılanlar sayfa yeniden çizilmeden kaydedilir, seçimler yeniden çizer
    d.fields = d.fields || {};
    $('#cfEdit').onclick = () => charFieldSheet(redraw);
    // ❤️/💔 olaylar: bir olay ya sevilen ya sevilmeyen listesinde olur
    // ❤️/💔 ve ✅/🚫 listeleri: bir olay çiftin ya birinde ya diğerinde olur
    $('#feelBox').onclick = $('#permBox').onclick = e => {
      const rm = e.target.closest('[data-feelrm]'), add = e.target.closest('[data-feeladd]'), pb = e.target.closest('[data-prot]');
      // 🛡️ korunma: kondom yok → içe izin yok, içe izin var → hap alıyor varsayılır
      if (pb) {
        const p = protGet(d), k = pb.dataset.prot, v = pb.dataset.v;
        if (k === 'kon') Object.assign(p, v === 'var' ? { kon: 'var', ice: '', hap: '' } : { kon: 'yok', ice: p.ice || 'yok' });
        if (k === 'ice') Object.assign(p, { ice: v, hap: v === 'var' ? p.hap || 'var' : '' });
        if (k === 'hap') p.hap = v;
        if (!protEvId(p.kon === 'var' ? 'condom' : p.ice === 'yok' ? 'pull-out method' : 'nothing')) { notify(`Önce "${PERM_TAG}" etiketli kategoride korunma olayları olmalı (Condom, Nothing, Pull-Out Method, Control Pill)`, '🛡️'); return; }
        protSet(d, p);
        const gone = [...crFix(d), ...protFixFeel(d).map(t => '💔 ' + t)];
        if (gone.length) notify(`📏 Kurala göre değişti: ${gone.join(', ')}`, '📏');
        redraw();
        return;
      }
      if (rm) { d[rm.dataset.feelrm] = (d[rm.dataset.feelrm] || []).filter(x => x !== rm.dataset.id); redraw(); }
      if (!add) return;
      const key = add.dataset.feeladd, set = feelSet(key), f = set.list.find(x => x.key === key), other = set.list.find(x => x.key !== key).key;
      const fcats = [...tagCats(set.tag), ...(set.tag === CHAT_TOP_TAG ? tagCats(FANT_TAG) : [])];
      if (!fcats.flatMap(poolOf).length) { notify(`Önce bir kategoriye "${set.tag}" etiketi ver (Monia → 🗂️ Kategoriler)`, '🗂️'); return; }
      poolPicker({ title: `${f.icon} ${f.label}`, noGroups: true, cats: fcats.map(c => c.id),
        skip: [...feelEvents([...(d[key] || []), ...(d[other] || [])]).map(x => x.title), ...(set.tag === PERM_TAG ? allEvents().filter(x => PERM_SKIP.includes(String(x.title || '').toLocaleLowerCase('tr').trim())).map(x => x.title) : [])] }, evs => {
        // 📏 kural: bu listeye giremeyen olaylar eklenmez
        const pre = Object.keys(CR_EV).find(p => CR_EV[p].key === key), bl = crBlocked(d);
        const no = pre ? evs.filter(x => bl.has(pre + x.id)) : [], ids = evs.filter(x => !no.includes(x)).map(x => x.id);
        if (no.length) notify(`📏 ${bl.get(pre + no[0].id)} varken ${no.map(x => x.title).join(', ')} ${key === 'allows' ? 'izinli' : 'izinsiz'} olamaz`, '📏');
        // 🛡️ içe izin yoksa içe boşalma olayı ❤️ olamaz
        const noIn = key === 'likes' && protGet(d).ice !== 'var' ? evs.filter(x => isInsideCum(x) && ids.includes(x.id)) : [];
        if (noIn.length) { notify(`🛡️ İçe izin yokken ${noIn.map(x => x.title).join(', ')} ❤️ olamaz`, '🛡️'); noIn.forEach(x => ids.splice(ids.indexOf(x.id), 1)); }
        d[key] = [...new Set([...(d[key] || []), ...ids])];
        d[other] = (d[other] || []).filter(x => !ids.includes(x));
        const gone = crFix(d);
        if (gone.length) notify(`📏 Kurala göre değişti: ${gone.join(', ')}`, '📏');
        redraw();
      });
    };
    $('#permCfgBtn').onclick = e => { e.stopPropagation(); permCfgSheet(() => { crFixPerms(d); redraw(); }); };
    const cfBox = $('#cfBox');
    cfBox.oninput = e => {
      const t = e.target, fid = t.dataset.cf;
      if (!fid) return;
      d.fields[fid] = t.type === 'number' || t.type === 'range' ? (t.value === '' ? '' : +t.value) : t.value;
      const out = cfBox.querySelector(`[data-cfv="${CSS.escape(fid)}"]`);
      if (out) out.textContent = t.value;
      const fw = fid === FERT_ID && cfBox.querySelector('[data-cffert]');
      if (fw) fw.textContent = fertWord(t.value);
    };
    cfBox.onclick = e => {
      const b = e.target.closest('button');
      if (!b) return;
      const ds = b.dataset;
      if (ds.cftog) { const bl0 = crBlocked(d); if (!d.fields[ds.cftog] && bl0.has('f:' + ds.cftog)) { notify(`📏 ${bl0.get('f:' + ds.cftog)} varken ${crLabel('f:' + ds.cftog)} olamaz`, '📏'); return; }
        d.fields[ds.cftog] = !d.fields[ds.cftog]; const gone = crFix(d); if (gone.length) notify(`📏 Kurala göre çıkarıldı: ${gone.join(', ')}`, '📏'); redraw(); }
      if (ds.cfch) { d.fields[ds.cfch] = d.fields[ds.cfch] === ds.v ? '' : ds.v; redraw(); }
      if (ds.cfmu) { const a = Array.isArray(d.fields[ds.cfmu]) ? d.fields[ds.cfmu] : []; d.fields[ds.cfmu] = a.includes(ds.v) ? a.filter(x => x !== ds.v) : [...a, ds.v]; redraw(); }
    };
    $('#saveBtn').onclick = () => {
      d.name = d.name.trim();
      if (!d.name) { notify('Karaktere bir isim ver', '✍️'); $('#cName').focus(); return; }
      const moved = crFixPerms(d);
      if (moved.length) notify(`📏 Kurala göre değişti: ${moved.map(crLabel).join(', ')}`, '📏');
      let c = id && byId(id);
      if (c) Object.assign(c, d);
      else {
        c = Object.assign(d, { id: Store.uid(), created: Date.now() });
        chars().push(c);
      }
      save();
      ui.create = null;
      ui.profileTab = 'profile';
      notify(id ? 'Kaydedildi' : `${c.name} oluşturuldu`, '✨');
      location.hash = `#/p/${c.id}`;
    };
  }

  function previewHtml(d) {
    const cover = d.album[0] || d.photo;
    return `
      <div class="pv-photo" style="background:${grad(d)}">
        ${cover ? `<img src="${esc(cover)}" alt="">` : `<div class="pv-letter">${initial(d.name || '?')}</div>`}
        <div class="pv-over">
          <b>${esc(d.name || 'İsim')}</b>
          <div class="chips">${infoChips(d)}${d.job ? `<span class="chip">${esc(d.job)}</span>` : ''}</div>
        </div>
      </div>
      <div class="pv-body">
        ${d.bio ? `<div class="pv-bio">“${esc(d.bio)}”</div>` : ''}
        <div class="chips">${d.traits.map(t => `<span class="chip">💜 ${esc(t)}</span>`).join('') || '<span class="chip">Henüz özellik seçilmedi</span>'}</div>
        ${d.about ? `<div class="about" style="margin-top:10px;white-space:pre-wrap">${esc(d.about)}</div>` : ''}
      </div>`;
  }

