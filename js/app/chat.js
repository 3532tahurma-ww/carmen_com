  /* ---------- Sohbet ----------
   * Alttaki avatara (ya da 🔁 Taraf) dokunarak kimin yazdığını seçersin: sen (sağda, pembe) ya da karakter (solda).
   * "Sırayla" açıksa her mesajdan sonra taraf kendiliğinden değişir. 📝 Not: ortada görünen anlatım satırı.
   * Mesaja dokununca: tepki, cevap ver, düzenle, taraf değiştir, araya ekle, taşı, sil. 📷: fotoğraf mesajı. */
  const REACTIONS = ['❤️', '😂', '😮', '😢', '😡', '👍'];

  /* ---------- 😊 Emoji kısayolları ve emoji efektleri (js/data/emojis.js) ----------
   * Panel listesi S().emojiBar (yoksa varsayılan), emoji → efekt değişiklikleri S().emojiFx ('' = efektsiz) */
  const EM = Stories.Emojis;
  const noVs = s => String(s || '').replace(/️/g, ''); // ❤ ile ❤️ aynı sayılsın
  const emojiBar = () => (S().emojiBar = S().emojiBar || EM.bar.slice());
  const emojiFxMap = () => Object.assign({}, EM.effects, S().emojiFx || {});
  const emojiFxLabel = id => (EM.list.find(x => x.id === id) || {}).label || '';

  // Mesajda geçen ilk efektli emojinin efekti
  function emojiFxOf(text) {
    const t = noVs(text);
    let best = null, at = Infinity;
    Object.entries(emojiFxMap()).forEach(([e, fx]) => {
      if (!fx) return;
      const i = t.indexOf(noVs(e));
      if (i !== -1 && i < at) { at = i; best = fx; }
    });
    return best;
  }
  // Emoji efektinin giriş animasyonunu baştan oynat
  function playEmojiFx(el) {
    if (!el || !el.classList.contains('efx')) return;
    el.classList.remove('eplay');
    void el.offsetWidth;
    el.classList.add('eplay');
  }

  /* ---------- Efektler ve anahtar kelimeler (js/data/effects.js) ---------- */
  const FX = Stories.Effects;
  const fxById = id => FX.bubble.concat(FX.screen).find(f => f.id === id);
  const isScreenFx = id => FX.screen.some(f => f.id === id);
  const keywords = () => (S().keywords = S().keywords || []);
  const lower = s => (s || '').toLocaleLowerCase('tr');

  // Kelimenin metinde kaç kez geçtiği (büyük/küçük harf ve ekler fark etmez: "kahve" → "Kahveyi" de sayılır)
  function countIn(text, word) {
    const t = lower(text), w = lower(word);
    if (!w) return 0;
    let n = 0, i = 0;
    while ((i = t.indexOf(w, i)) !== -1) { n++; i += w.length; }
    return n;
  }

  // Mesajı yazanın kimliği: 'me', karakter id'si ya da null (not)
  const speakerIdOf = (t, m) => m.from === 'me' ? 'me' : m.from === 'her' ? (t.group ? m.who : t.charId) : null;

  // Mesajın efekti: kendisine seçilen > anahtar kelimeden gelen; 'none' = efektsiz.
  // Karaktere özel kelime sadece o karakterin mesajlarına, genel (charId yok) kelime herkese uygulanır.
  function effectOf(m, sid) {
    if (m.from === 'sys' || m.effect === 'none') return null;
    if (m.effect) return fxById(m.effect) ? m.effect : null;
    const k = keywords().find(x => x.effect && (!x.charId || x.charId === sid) && countIn(m.text, x.word));
    if (k) return k.effect;
    const a = (FX.auto || []).find(x => x.re.test(m.text || ''));
    return a ? a.fx : null;
  }

  // Sayaç: karakterin kelimeyi kaç kez söylediği ve onunla olan sohbetlerde toplam kaç kez geçtiği
  function kwStats(k) {
    let said = 0, inChats = 0;
    threads().forEach(t => {
      if (k.charId && !(t.group ? t.members.includes(k.charId) : t.charId === k.charId)) return;
      msgsOf(t).forEach(m => {
        const n = countIn(m.text, k.word);
        if (!n) return;
        inChats += n;
        if (k.charId && speakerIdOf(t, m) === k.charId) said += n;
      });
    });
    return { said, inChats };
  }

  function burst(emojis, count = 22) {
    const layer = document.createElement('div');
    layer.className = 'burst';
    for (let i = 0; i < count; i++) {
      const s = document.createElement('span');
      s.textContent = emojis[i % emojis.length];
      s.style.left = Math.random() * 100 + '%';
      s.style.animationDelay = Math.random() * 0.8 + 's';
      s.style.fontSize = 18 + Math.random() * 24 + 'px';
      layer.appendChild(s);
    }
    document.body.appendChild(layer);
    setTimeout(() => layer.remove(), 3000);
  }

  // Efekti oynat: ekran efekti emoji yağdırır, baloncuk efekti animasyonu baştan başlatır
  function playFx(el, id) {
    if (!id) return;
    if (isScreenFx(id)) { burst(fxById(id).emojis); return; }
    if (!el) return;
    el.classList.remove('play');
    void el.offsetWidth;
    el.classList.add('play');
  }
  /* ⚡ durum efektleri: sohbet açıkken ekranın üstünde tek seferlik katman (css .sfx-<kind>).
   * finish 💦 bitiş flaşı · alarm 👀 kesinti (kırmızı kenar + titreşim) · undress 👗 kumaş kayması · mark 💜 iz */
  const SFX_ICON = { undress: '👗', mark: '💜' };
  function stateFx(kind) {
    if (!$('.chat')) return;
    const ov = document.createElement('div');
    ov.className = `sfx sfx-${kind}`;
    if (SFX_ICON[kind]) ov.innerHTML = `<span>${SFX_ICON[kind]}</span>`;
    document.body.appendChild(ov);
    if (kind === 'alarm' && navigator.vibrate) try { navigator.vibrate([90, 60, 90]); } catch (e) { /* desteklenmiyor */ }
    setTimeout(() => ov.remove(), 2600);
  }

  // Efekt seçici. opts: { title, auto: "Otomatik (anahtar kelime)" seçeneği gösterilsin mi }
  function fxSheet(cur, opts, cb) {
    const item = f => `<button type="button" data-fx="${f.id}" class="${cur === f.id ? 'on' : ''}"><span>${f.icon}</span>${esc(f.label)}</button>`;
    const sh = sheet(`
      <div class="sheet-grip"></div>
      <h3>✨ ${esc(opts.title)}</h3>
      <div class="sec-title" style="margin-top:0">Baloncuk efektleri</div>
      <div class="fx-grid">${FX.bubble.map(item).join('')}</div>
      <div class="sec-title">Ekran efektleri</div>
      <div class="fx-grid">${FX.screen.map(item).join('')}</div>
      <div class="fx-grid" style="margin-top:12px">
        ${opts.auto ? `<button type="button" data-fx="auto" class="${!cur ? 'on' : ''}"><span>🔑</span>Otomatik</button>` : ''}
        <button type="button" data-fx="none" class="${cur === 'none' || (!opts.auto && !cur) ? 'on' : ''}"><span>🚫</span>Efekt yok</button>
      </div>
      ${opts.auto ? '<small class="mc-hint">Otomatik: mesajda efekt bağlı bir anahtar kelime geçiyorsa onun efekti kullanılır.</small>' : ''}`, 'light');
    sh.el.onclick = e => {
      const b = e.target.closest('[data-fx]');
      if (!b) return;
      sh.close();
      cb(b.dataset.fx);
    };
  }

  // 🔑 Anahtar kelimeler (karaktere özel): ekle/sil, karakterin kaç kez söylediğini say, efekt bağla.
  // opts: { chars: [karakter id] (verilmezse hepsi + Genel), list, speakerId(m), onChange }
  //   list verilirse o sohbetteki sayı da görünür
  function keywordSheet(opts = {}) {
    const ids = (opts.chars || chars().map(c => c.id)).filter(byId);
    const showGeneral = !opts.chars;
    if (!ids.length) { notify('Önce bir karakter oluştur', '🔑'); return; }
    let target = ids[0];
    const single = ids.length === 1 && !showGeneral;
    const sh = sheet(`
      <div class="sheet-grip"></div>
      <h3>🔑 ${single ? `${esc(byId(ids[0]).name)} · ` : ''}Anahtar kelimeler</h3>
      <p class="kw-help">Her karakterin kendi kelimeleri var. Uygulama karakterin bu kelimeleri kaç kez söylediğini sayar; efekt bağlarsan o karakterin kelimeyi geçirdiği mesajlar efektli görünür.</p>
      ${single ? '' : '<div class="kw-target" id="kwTarget"></div>'}
      <form id="kwForm" class="kw-add" autocomplete="off">
        <input id="kwIn" maxlength="30">
        <button class="btn primary sm" type="submit">Ekle</button>
      </form>
      <div id="kwList"></div>`, 'light');
    const listEl = sh.el.querySelector('#kwList');
    const inp = sh.el.querySelector('#kwIn');

    const row = k => {
      const st = kwStats(k);
      const ch = k.charId && byId(k.charId);
      let here = '';
      if (opts.list) {
        const n = opts.list.reduce((x, m) => x + (!k.charId || opts.speakerId(m) === k.charId ? countIn(m.text, k.word) : 0), 0);
        here = `<small>Bu sohbette <b>${n}</b></small>`;
      }
      const f = fxById(k.effect);
      return `<div class="kw-row">
        <div class="info"><b>${esc(k.word)}</b>
          ${ch ? `<small>${esc(ch.name)} <b>${st.said}</b> kez söyledi · sohbetlerinde toplam ${st.inChats}</small>` : `<small>Tüm sohbetlerde <b>${st.inChats}</b> kez</small>`}${here}</div>
        <button type="button" class="kw-fx ${f ? 'on' : ''}" data-kfx="${k.id}">${f ? `${f.icon} ${esc(f.label)}` : '✨ Efekt ekle'}</button>
        <button type="button" class="kw-del" data-kdel="${k.id}" aria-label="Sil">✕</button>
      </div>`;
    };

    const draw = () => {
      const tg = sh.el.querySelector('#kwTarget');
      if (tg) tg.innerHTML = `<small>Kimin kelimesi?</small><div class="kw-chars">${ids.map(id => `<button type="button" data-kt="${id}" class="${id === target ? 'on' : ''}">${avatar(byId(id), 26)}<span>${esc(byId(id).name)}</span></button>`).join('')}</div>`;
      inp.placeholder = `${byId(target).name} için kelime ekle (ör. kahve)`;
      const groups = ids.map(id => [byId(id), keywords().filter(k => k.charId === id)]).filter(([, ks]) => ks.length);
      const general = showGeneral ? keywords().filter(k => !k.charId) : [];
      listEl.innerHTML = groups.map(([c, ks]) => `${single ? '' : `<div class="kw-sec">${avatar(c, 24)}<b>${esc(c.name)}</b></div>`}${ks.map(row).join('')}`).join('') +
        (general.length ? `<div class="kw-sec">🌐 <b>Genel</b> <small>(tüm karakterler)</small></div>${general.map(row).join('')}` : '') ||
        '<div class="empty" style="padding:18px">Henüz anahtar kelime yok</div>';
    };
    const changed = () => { save(); draw(); if (opts.onChange) opts.onChange(); };
    draw();
    sh.el.onclick = e => {
      const b = e.target.closest('[data-kt]');
      if (b) { target = b.dataset.kt; draw(); inp.focus(); }
    };
    sh.el.querySelector('#kwForm').onsubmit = e => {
      e.preventDefault();
      const w = inp.value.trim();
      if (!w) return;
      if (keywords().some(k => k.charId === target && lower(k.word) === lower(w))) { notify('Bu kelime zaten var', '🔑'); return; }
      keywords().push({ id: Store.uid(), charId: target, word: w, effect: '' });
      inp.value = '';
      changed();
    };
    listEl.onclick = e => {
      const d = e.target.closest('[data-kdel]');
      if (d) { S().keywords = keywords().filter(k => k.id !== d.dataset.kdel); changed(); return; }
      const fb = e.target.closest('[data-kfx]');
      if (!fb) return;
      const k = keywords().find(x => x.id === fb.dataset.kfx);
      fxSheet(k.effect || 'none', { title: `“${k.word}” için efekt${k.charId && byId(k.charId) ? ` · ${byId(k.charId).name}` : ''}` }, v => {
        k.effect = v === 'none' ? '' : v;
        changed();
        if (k.effect && isScreenFx(k.effect)) playFx(null, k.effect);
      });
    };
  }

  // Kelime özeti çipleri: "kahve 3 🎉". c verilirse sadece o karakterinkiler, yoksa karaktere göre gruplu
  function kwSummary(c) {
    const chip = k => {
      const st = kwStats(k), f = fxById(k.effect);
      return `<span class="chip kw-chip">${esc(k.word)} <b>${k.charId ? st.said : st.inChats}</b>${f ? ` ${f.icon}` : ''}</span>`;
    };
    if (c) return `<div class="chips">${keywords().filter(k => k.charId === c.id).map(chip).join('')}</div>`;
    const rows = chars().map(ch => [ch, keywords().filter(k => k.charId === ch.id)]).filter(([, ks]) => ks.length);
    const general = keywords().filter(k => !k.charId);
    return rows.map(([ch, ks]) => `<div class="kw-sum">${avatar(ch, 28)}<div class="chips">${ks.map(chip).join('')}</div></div>`).join('') +
      (general.length ? `<div class="kw-sum"><span class="kw-globe">🌐</span><div class="chips">${general.map(chip).join('')}</div></div>` : '');
  }

  /* Sohbet teması (js/data/themes.js): sohbetin kendi teması > karakterin varsayılanı > Amor */
  const TH = Stories.Themes;
  // Mekanlar: js/data/places.js + Monia'da eklediklerin (S().monia.places, etiketleri tags), etiketler: gruplar + S().monia.groups
  const BASE_PLACES = Stories.PLACES || [], BASE_GROUPS = Stories.PLACE_GROUPS || [];
  const allPlaces = () => [...BASE_PLACES, ...((S().monia || {}).places || [])];
  const allGroups = () => [...BASE_GROUPS, ...((S().monia || {}).groups || [])];
  const inGroup = (p, g) => p.group === g.id || (p.tags || []).includes(g.id);
  const groupOf = p => p.group || (p.tags || []).find(t => BASE_GROUPS.some(g => g.id === t)) || 'yol';
  // varsayılan: 🌗 Otomatik (açık temada Carmen neon, koyu temada Carmen neon gece)
  const themeOf = (th, c) => Object.assign({ bg: 'auto', bubble: 'auto' }, c.theme || {}, th.theme || {});
  const themeLive = t => { const d = document.documentElement.getAttribute('data-theme') === 'dark', fr = document.documentElement.dataset.skin === 'fr', an = document.documentElement.dataset.skin === 'anime', cf = document.documentElement.dataset.skin === 'fans';
    const au = fr ? (d ? 'francais-nuit' : 'francais') : an ? (d ? 'anime-gece' : 'anime') : cf ? (d ? 'carmenfans-gece' : 'carmenfans') : d ? 'carmen-neon-gece' : 'carmen-neon';
    const r = { ...t, bg: t.bg === 'auto' ? au : t.bg, bubble: t.bubble === 'auto' ? au : t.bubble };
    // 🌙 koyu modda açık temanın koyu karşılığı (themes.js `dark`)
    if (d) { const b = TH.backgrounds.find(x => x.id === r.bg), u = TH.bubbles.find(x => x.id === r.bubble); if (b && b.dark) r.bg = b.dark; if (u && u.dark) r.bubble = u.dark; }
    return r; };
  const DARK_BG = () => (TH.backgrounds.find(b => b.id === 'amor') || {}).css || '#160d2c';

  function bubbleVars(b, c) {
    const v = (k, val) => (val ? `--${k}:${val};` : '');
    return v('me-bg', b.me) + v('me-fg', b.meFg) + v('her-bg', b.her === 'char' ? grad(c) : b.her) + v('her-fg', b.herFg) +
      v('me-border', b.meBorder) + v('her-border', b.herBorder) + v('b-radius', b.radius) + v('b-tail', b.tail) +
      v('b-font', b.font) + v('b-shadow', b.shadow);
  }

  function themeCss(t, c) {
    const def = TH.backgrounds.find(b => b.id === t.bg) || TH.backgrounds[0];
    const bg = t.bg === 'img' && t.img
      // en altta Amor degradesi: şeffaf (PNG) fotoğrafların arkası boş kalmasın
      ? `linear-gradient(rgba(14, 8, 30, .45), rgba(14, 8, 30, .8)), url("${t.img}") center / cover no-repeat, ${DARK_BG()}`
      : def.cls ? '' : def.css;
    // Sınıfla tanımlı arka planlar (Amor'un .bg-ucan-kalpler gibi) için satır içi arka plan yazılmaz
    return (bg ? `background:${bg};` : '') + bubbleVars(TH.bubbles.find(b => b.id === t.bubble) || TH.bubbles[0], c);
  }
  // .chat üzerindeki tema sınıfları (arka plan .bg-*, baloncuk süsü .sbub-*)
  function themeClasses(el, t) {
    TH.backgrounds.forEach(b => { if (b.cls) el.classList.toggle(b.cls, t.bg === b.id); });
    TH.bubbles.forEach(b => { if (b.cls) el.classList.toggle(b.cls, t.bubble === b.id); });
  }

  /* 💬 Site mesaj kaplamaları (Themes.chatSkins): sohbet motoru aynı, başlık / kart / yazma alanı / araç çubuğu sitenin tasarımında.
   * #view öneki: dark.css'teki genel sohbet kurallarının üstüne çıkar. */
  const CSK_CSS = `<style>
    #view .csk .csk-tag{font-style:normal;font-size:11px;font-weight:700;letter-spacing:.3px;align-self:flex-start;padding:1px 8px;border-radius:999px;margin:1px 0}
    #view .csk .chat-head .who small{color:inherit;opacity:.8}
    #view .csk-amor .chat-head{background:linear-gradient(120deg,#ff5f8f,#e0457b 55%,#b83280);color:#fff;border-radius:0 0 22px 22px;box-shadow:0 6px 18px rgba(224,69,123,.35)}
    #view .csk-amor .chat-head .icon-btn{color:#fff}
    #view .csk-amor .csk-tag{background:rgba(255,255,255,.22);color:#fff}
    #view .csk-amor .hcard{background:linear-gradient(135deg,rgba(255,95,143,.14),rgba(184,50,128,.1));border:1px solid rgba(255,95,143,.35);border-radius:22px;position:relative}
    #view .csk-amor .hcard::after{content:"💝";position:absolute;right:12px;bottom:8px;font-size:20px;opacity:.5}
    #view .csk-amor .composer,#view .csk-amor .chat-tools{background:#fff0f5}
    #view .csk-amor .composer input{border:1.5px solid #ffb3cb;background:#fff;color:#5a1a35}
    #view .csk-amor .send-btn{background:linear-gradient(135deg,#ff5f8f,#b83280);box-shadow:0 4px 14px rgba(224,69,123,.45)}
    #view .csk-amor .ct-main button{color:#b83280}
    #view .csk-fans .chat-head{background:#fff;color:#1a1d24;border-bottom:1px solid #e6ebf0}
    #view .csk-fans .chat-head .icon-btn{color:#00aff0}
    #view .csk-fans .chat-head .who b::after{content:" ✔";color:#00aff0;font-size:.85em}
    #view .csk-fans .csk-tag{background:#00aff0;color:#fff}
    #view .csk-fans .hcard{background:#f2f8fc;border:1px solid #d6eaf6;border-radius:14px;color:#1a1d24}
    #view .csk-fans .composer,#view .csk-fans .chat-tools{background:#f7f9fb;border-top:1px solid #e6ebf0}
    #view .csk-fans .composer input{border:1px solid #d6e2ea;border-radius:12px;background:#fff;color:#1a1d24}
    #view .csk-fans .send-btn{background:#00aff0;border-radius:12px;box-shadow:none}
    #view .csk-fans .ct-main button{color:#0089c0}
    #view .csk-live .chat-head{background:#0d0d10;color:#fff;border-bottom:2px solid #ff2d55}
    #view .csk-live .chat-head .icon-btn{color:#fff}
    #view .csk-live .csk-tag{background:#ff2d55;color:#fff;animation:cskLive 1.6s ease-in-out infinite}
    #view .csk-live .chat-head .who .ava{box-shadow:0 0 0 2px #ff2d55}
    #view .csk-live .hcard{background:#16161c;border:1px solid #2a2a33;border-radius:10px;color:#eee}
    #view .csk-live .composer,#view .csk-live .chat-tools{background:#0d0d10;color:#aaa}
    #view .csk-live .composer input{background:#1c1c24;border:1px solid #333;border-radius:10px;color:#fff}
    #view .csk-live .composer input::placeholder{color:#777}
    #view .csk-live .send-btn{background:#ff2d55;border-radius:10px;box-shadow:0 0 12px rgba(255,45,85,.5)}
    #view .csk-live .ct-main button{color:#ddd}
    @keyframes cskLive{50%{box-shadow:0 0 0 4px rgba(255,45,85,.25)}}
    #view .csk-bumble .chat-head{background:#ffc629;color:#1c1c1c;border-radius:0 0 18px 18px}
    #view .csk-bumble .chat-head .icon-btn{color:#1c1c1c}
    #view .csk-bumble .csk-tag{background:#1c1c1c;color:#ffc629}
    #view .csk-bumble .hcard{background:#fff8e1;border:2px solid #ffc629;border-radius:18px;color:#1c1c1c}
    #view .csk-bumble .composer,#view .csk-bumble .chat-tools{background:#fffbea}
    #view .csk-bumble .composer input{background:#fff;border:2px solid #ffe08a;color:#1c1c1c}
    #view .csk-bumble .send-btn{background:#1c1c1c;box-shadow:none}#view .csk-bumble .send-btn svg{fill:#ffc629}
    #view .csk-bumble .ct-main button{color:#8a6500}
    #view .csk-secret .chat-head{background:#0b120c;color:#cfe8d0;border-bottom:1px solid #1e3a20}
    #view .csk-secret .chat-head .icon-btn{color:#66bb6a}
    #view .csk-secret .csk-tag{background:transparent;border:1px solid #2e7d32;color:#81c784}
    #view .csk-secret .csk-tag::before{content:"🔒 "}
    #view .csk-secret .hcard{background:#101a11;border:1px dashed #2e5a31;border-radius:8px;color:#cfe8d0}
    #view .csk-secret .hcard .thumbs{filter:blur(6px);transition:filter .3s}#view .csk-secret .hcard:hover .thumbs{filter:none}
    #view .csk-secret .composer,#view .csk-secret .chat-tools{background:#0b120c;color:#8fbf91}
    #view .csk-secret .composer input{background:#111a12;border:1px solid #2e5a31;border-radius:8px;color:#cfe8d0;font-family:ui-monospace,Consolas,monospace}
    #view .csk-secret .composer input::placeholder{color:#4f7a52}
    #view .csk-secret .send-btn{background:#1b5e20;border-radius:8px;box-shadow:none}
    #view .csk-secret .ct-main button{color:#81c784}
    #view .csk-gram .chat-head{background:#fff;color:#111;border-bottom:1px solid #efefef}
    #view .csk-gram .chat-head .icon-btn{color:#111}
    #view .csk-gram .chat-head .who .ava{box-shadow:0 0 0 2px #fff,0 0 0 4px #e1306c}
    #view .csk-gram .csk-tag{background:linear-gradient(45deg,#f58529,#dd2a7b,#8134af);color:#fff}
    #view .csk-gram .hcard{background:#fafafa;border:1px solid #efefef;border-radius:12px;color:#111}
    #view .csk-gram .composer,#view .csk-gram .chat-tools{background:#fff}
    #view .csk-gram .composer input{background:#fff;border:1px solid #dbdbdb;color:#111}
    #view .csk-gram .send-btn{background:linear-gradient(45deg,#f58529,#dd2a7b,#8134af);box-shadow:none}
    #view .csk-gram .ct-main button{color:#262626}
    html[data-theme=dark] #view .csk-bumble .hcard{background:#2a2410;color:#ffe9a8}
    html[data-theme=dark] #view .csk-bumble .composer,html[data-theme=dark] #view .csk-bumble .chat-tools{background:#1c1a12}
    html[data-theme=dark] #view .csk-bumble .composer input{background:#26231a;border-color:#5c4a12;color:#ffe9a8}
    html[data-theme=dark] #view .csk-bumble .ct-main button{color:#ffc629}
    html[data-theme=dark] #view .csk-gram .chat-head,html[data-theme=dark] #view .csk-gram .composer,html[data-theme=dark] #view .csk-gram .chat-tools{background:#000;color:#f5f5f5;border-color:#262626}
    html[data-theme=dark] #view .csk-gram .chat-head .icon-btn,html[data-theme=dark] #view .csk-gram .ct-main button{color:#f5f5f5}
    html[data-theme=dark] #view .csk-gram .chat-head .who .ava{box-shadow:0 0 0 2px #000,0 0 0 4px #e1306c}
    html[data-theme=dark] #view .csk-gram .hcard{background:#121212;border-color:#262626;color:#f5f5f5}
    html[data-theme=dark] #view .csk-gram .composer input{background:#121212;border-color:#363636;color:#f5f5f5}
    #view .csk-v .chat-head{background:var(--skh);color:var(--skhf);font-family:var(--skf,inherit)}
    #view .csk-v .chat-head .icon-btn{color:var(--skhf)}
    #view .csk-v .csk-tag{background:var(--ska);color:var(--skaf)}
    #view .csk-v .hcard{background:var(--skc);border:1px solid var(--skb);color:var(--skcf);font-family:var(--skf,inherit)}
    #view .csk-v .composer,#view .csk-v .chat-tools{background:var(--skbar)}
    #view .csk-v .composer input{background:var(--ski,#fff);border:1px solid var(--skb,transparent);color:var(--skcf,#2a1d36);font-family:var(--skf,inherit)}
    #view .csk-v .send-btn{background:var(--ska);box-shadow:none}
    #view .csk-v .ct-main button{color:var(--ska)}
    html[data-theme=dark] #view .csk-v .hcard{background:var(--skc-d,var(--skc));color:var(--skcf-d,var(--skcf));border-color:var(--skb-d,var(--skb))}
    html[data-theme=dark] #view .csk-v .composer,html[data-theme=dark] #view .csk-v .chat-tools{background:var(--skbar-d,var(--skbar))}
    html[data-theme=dark] #view .csk-v .composer input{background:var(--ski-d,var(--ski));color:var(--skcf-d,var(--skcf));border-color:var(--skb-d,var(--skb))}
    .sk-v .sk-row{background:var(--skc);border:1px solid var(--skb);color:var(--skcf);font-family:var(--skf,inherit)}.sk-v .sk-row b{color:var(--ska)}
    html[data-theme=dark] .sk-v .sk-row{background:var(--skc-d,var(--skc));color:var(--skcf-d,var(--skcf));border-color:var(--skb-d,var(--skb))}
    #view .csk-tinder .chat-head{background:linear-gradient(90deg,#fd267a,#ff6036);color:#fff}
    #view .csk-tinder .chat-head .icon-btn{color:#fff}
    #view .csk-tinder .csk-tag{background:#fff;color:#fd267a}
    #view .csk-tinder .hcard{background:linear-gradient(135deg,rgba(253,38,122,.1),rgba(255,96,54,.1));border:1px solid rgba(253,38,122,.3);border-radius:16px}
    #view .csk-tinder .composer,#view .csk-tinder .chat-tools{background:#fff}
    #view .csk-tinder .composer input{background:#f3f3f5;color:#21262e}
    #view .csk-tinder .send-btn{background:linear-gradient(135deg,#fd267a,#ff6036);box-shadow:0 4px 12px rgba(253,38,122,.4)}
    #view .csk-tinder .ct-main button{color:#fd267a}
    html[data-theme=dark] #view .csk-tinder .composer,html[data-theme=dark] #view .csk-tinder .chat-tools{background:#111418}
    html[data-theme=dark] #view .csk-tinder .composer input{background:#1d2229;color:#f0f0f0}
    #view .csk-gothic .chat-head{background:#0d0612;color:#e8dcef;border-bottom:2px solid #7a0019;font-family:Georgia,serif}
    #view .csk-gothic .chat-head .icon-btn{color:#c2185b}
    #view .csk-gothic .csk-tag{background:#3d0010;color:#ffb3c1;font-family:Georgia,serif}
    #view .csk-gothic .hcard{background:#140a1a;border:1px solid #3b1f4a;border-radius:4px;color:#e8dcef;font-family:Georgia,serif}
    #view .csk-gothic .composer,#view .csk-gothic .chat-tools{background:#0d0612;color:#b9a3c7}
    #view .csk-gothic .composer input{background:#1a0d22;border:1px solid #4a1d5c;border-radius:4px;color:#f3e5f5;font-family:Georgia,serif;font-style:italic}
    #view .csk-gothic .composer input::placeholder{color:#7d5a8c}
    #view .csk-gothic .send-btn{background:#7a0019;border-radius:4px;box-shadow:0 0 12px rgba(122,0,25,.6)}
    #view .csk-gothic .ct-main button{color:#d48fb0}
    #view .csk-carmen .chat-head{background:#160c10;color:#f3e6c8;border-bottom:1px solid #d4af37;font-family:Georgia,serif}
    #view .csk-carmen .chat-head .icon-btn{color:#d4af37}
    #view .csk-carmen .csk-tag{background:transparent;border:1px solid #d4af37;color:#d4af37}
    #view .csk-carmen .hcard{background:#1e1015;border:1px solid #5a4317;border-radius:10px;color:#f3e6c8}
    #view .csk-carmen .composer,#view .csk-carmen .chat-tools{background:#160c10;color:#c9b17a}
    #view .csk-carmen .composer input{background:#24141a;border:1px solid #5a4317;color:#f3e6c8}
    #view .csk-carmen .composer input::placeholder{color:#8a7346}
    #view .csk-carmen .send-btn{background:linear-gradient(135deg,#d4af37,#9c7a1c);box-shadow:none}
    #view .csk-carmen .ct-main button{color:#d4af37}
    #view :is(.csk-live,.csk-secret,.csk-gothic,.csk-carmen) .ct-more{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.1);box-shadow:none}
    .sk-tinder .sk-row{background:#fff;border:1px solid #ffd3e2;color:#21262e}.sk-tinder .sk-row .ava{box-shadow:0 0 0 2px #fd267a}
    html[data-theme=dark] .sk-tinder .sk-row{background:#1d2229;border-color:#3a2430;color:#f0f0f0}
    .sk-gothic .sk-row{background:#140a1a;border:1px solid #3b1f4a;border-radius:4px;color:#e8dcef;font-family:Georgia,serif}.sk-gothic .sk-row b::after{content:" 🦇"}
    .sk-carmen .sk-row{background:#1e1015;border:1px solid #5a4317;color:#f3e6c8}.sk-carmen .sk-row b{color:#d4af37;font-family:Georgia,serif}
    .sk-bumble .sk-row{background:#fff8e1;border:2px solid #ffe08a;color:#1c1c1c}.sk-bumble .sk-row b::before{content:"🐝 "}
    .sk-secret .sk-row{background:#0b120c;border:1px dashed #2e5a31;color:#cfe8d0}.sk-secret .sk-row small{filter:blur(3px)}.sk-secret .sk-row:hover small{filter:none}
    .sk-gram .sk-row{background:#fff;border:0;border-bottom:1px solid #efefef;border-radius:0;color:#111}.sk-gram .sk-row .ava{box-shadow:0 0 0 2px #fff,0 0 0 4px #e1306c}
    html[data-theme=dark] .sk-bumble .sk-row{background:#2a2410;border-color:#5c4a12;color:#ffe9a8}
    html[data-theme=dark] .sk-gram .sk-row{background:#000;border-color:#262626;color:#f5f5f5}
    html[data-theme=dark] #view .csk-amor .composer,html[data-theme=dark] #view .csk-amor .chat-tools{background:#241019}
    html[data-theme=dark] #view .csk-amor .composer input{background:#341827;border-color:#7a2d52;color:#ffe3ee}
    html[data-theme=dark] #view .csk-amor .ct-main button{color:#ff8fb6}
    html[data-theme=dark] #view .csk-fans .chat-head{background:#14181d;color:#e8eef3;border-bottom-color:#232a31}
    html[data-theme=dark] #view .csk-fans .hcard{background:#16202a;border-color:#1f3444;color:#e8eef3}
    html[data-theme=dark] #view .csk-fans .composer,html[data-theme=dark] #view .csk-fans .chat-tools{background:#101418;border-top-color:#232a31}
    html[data-theme=dark] #view .csk-fans .composer input{background:#1b2128;border-color:#2b343d;color:#e8eef3}
    html[data-theme=dark] #view .csk-fans .ct-main button{color:#3fc8ff}
    html[data-theme=dark] .sk-amor .sk-row{background:#241019;border-color:#4a1d33;color:#ffe3ee}html[data-theme=dark] .sk-amor .sk-row b{color:#ff8fb6}
    html[data-theme=dark] .sk-fans .sk-row{background:#14181d;border-color:#232a31;color:#e8eef3}
    .sk-box{padding:4px 12px 24px}.sk-row{display:flex;align-items:center;gap:12px;padding:10px;border-radius:14px;color:inherit;text-decoration:none}
    .sk-row+.sk-row{margin-top:4px}.sk-row .tx{flex:1;min-width:0;display:grid;gap:2px}.sk-row b{font-size:15px}
    .sk-row small{opacity:.75;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sk-row time{font-size:11.5px;opacity:.6;align-self:flex-start}
    .sk-amor .sk-row{background:#fff0f5;border:1px solid #ffd0e0;color:#5a1a35}.sk-amor .sk-row b{color:#c2306e}
    .sk-fans .sk-row{background:#fff;border:1px solid #e6ebf0;color:#1a1d24}.sk-fans .sk-row b::after{content:" ✔";color:#00aff0}
    .sk-live .sk-row{background:#111116;border:1px solid #2a2a33;color:#eee}.sk-live .sk-row .ava{box-shadow:0 0 0 2px #ff2d55}
    .sk-empty{padding:28px 16px;text-align:center;opacity:.75}
  </style>`;
  // 💬 sitenin gelen kutusu: yalnızca o sitenin kaplamasındaki sohbetler (son yazılan üstte)
  const SK_GROUPS = ['tinder', 'bumble'];
  function skInbox(id) {
    const sk = (Stories.Themes.chatSkins || []).find(s => s.id === id);
    const list = threads().filter(t => !t.group && byId(t.charId) && (skinOf(t) || {}).id === id).sort((a, b) => activity(b) - activity(a));
    const rows = list.map(t => { const c = byId(t.charId), last = lastOf(t);
      return `<a class="sk-row" href="#/chat/${t.id}">${avatar(c, 48)}<span class="tx"><b>${esc(c.name)}</b><small>${last ? esc((last.from === 'me' ? 'Sen: ' : '') + preview(last)) : 'Henüz mesaj yok'}</small></span><time>${fmtTime(activity(t))}</time></a>`; }).join('');
    // 👥 Tinder / Bumble: grup sohbetleri de buradan (g.gsrc; eski kaynaksız gruplar Tinder'da)
    const grp = SK_GROUPS.includes(id), gl = grp ? groups().filter(g => !g.duo && !g.husb && (g.gsrc === id || (id === 'tinder' && !g.gsrc))).sort((a, b) => activity(b) - activity(a)) : [];
    const grows = gl.map(t => { const last = lastOf(t), w = last && last.who && byId(last.who);
      return `<a class="sk-row" href="#/chat/${t.id}">${groupAvatar(t, 48)}<span class="tx"><b>${esc(t.title)}</b><small>${last ? esc((last.from === 'me' ? 'Sen: ' : w ? w.name.split(' ')[0] + ': ' : '') + preview(last)) : 'Henüz mesaj yok'}</small></span><time>${fmtTime(activity(t))}</time></a>`; }).join('');
    const gsec = grp ? `<h3 class="sk-gh" style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin:18px 4px 8px">👥 Gruplar <button type="button" class="btn ghost sm" id="skGrpNew">＋ Yeni grup</button></h3><div class="sk-box sk-${id}${sk.pal ? ' sk-v' : ''}" style="${esc(skVars(sk))}">${grows || '<div class="sk-empty">Henüz grup yok. İki eşleşmeni seçip grup kur 👯</div>'}</div>` : '';
    return { h: `${CSK_CSS}${spHero(`💬 ${sk.label} mesajları`, `${list.length} sohbet · ${esc(sk.tag)}`)}<div class="sk-box sk-${id}${sk.pal ? ' sk-v' : ''}" style="${esc(skVars(sk))}">${rows || `<div class="sk-empty">${esc(sk.empty)}</div>`}</div>${gsec}`,
      on: () => { const b = $('#skGrpNew'); if (b) b.onclick = () => groupSheet(null, null, id); } };
  }

  function renderChat(c, th) {
    th.opened = Date.now();
    openThread = th;
    // ⚙️ 3.0 sohbete özel ayar (th.opt): yoksa genel ayar (Ben → ⚙️ Ayarlar) geçerli
    const optOn = (k, g) => th.opt && th.opt[k] != null ? !!th.opt[k] : g();
    const optSet = (k, v) => { th.opt = Object.assign({}, th.opt, { [k]: v ? 1 : 0 }); save(); };
    // 📜 hikâye sahnesi sürerken: ⚡ kısayollar, 💡 Lia, 🔮 tahmin, 🎬 sahne / 📖 bölüm açma ve teklifleri kapalı
    const hkOn = () => !!(th.site && th.site.k === 'hk' && !th.site.done);
    if (th.amor && !th.group && c) amChatOpen(c, th);
    save();
    const group = !!th.group;
    const list = msgsOf(th);
    const members = () => membersOf(th);
    const look = group ? { theme: null, colors: (members()[0] || {}).colors, name: th.title } : c; // tema için
    const speaker = m => (m.from !== 'her' ? null : group ? byId(m.who) : c) || GHOST;
    const nameOf = m => m.from === 'me' ? userName() : m.from === 'her' ? speaker(m).name : 'Not';
    // Grupta üyeye özel baloncuk rengi (th.memberColors[karakter id] = TH.memberColors sırası)
    const memberColor = ch => { const i = (th.memberColors || {})[ch.id]; return i == null ? null : TH.memberColors[i]; };
    const sidOf = m => speakerIdOf(th, m);
    const fxOf = m => effectOf(m, sidOf(m));
    const ctx = { list, group, speaker, memberColor, sid: sidOf, query: '' };

    // Kim yazıyor: 'me' ya da karakter id'si (grupta üyelerden biri). 'sys' = not.
    const order = () => ['me', ...(group ? th.members.filter(byId) : [c.id])];
    const saved = S().side[th.id];
    const cs = { side: 'me', who: null, before: null, mode: null, reply: null, playing: false, nextFx: null };
    const setKey = k => { if (k === 'me' || k === 'sys') { cs.side = k; } else { cs.side = 'her'; cs.who = k; } };
    // ✏️ düzenleme modu kapalıyken grupta hep sen yazarsın (konuşan seçici gizli)
    if (group) setKey(editOn() && order().includes(saved) ? saved : 'me');
    else setKey(saved === 'her' ? c.id : 'me');
    const keyOf = () => cs.side === 'her' ? cs.who : cs.side;
    const curChar = () => cs.side === 'her' ? (byId(cs.who) || GHOST) : null;
    // ✏️ düzenleme modu kapalıyken ⇄ sırayla yazma hep kapalı (düğmesi gizli)
    const turns = () => editOn() && S().turns[th.id] !== false;

    ui.undo = ui.undo || {};
    const stack = ui.undo[th.id] = ui.undo[th.id] || [];

    const sk = skinOf(th), skTag = sk ? `<i class="csk-tag">${sk.icon} ${esc(sk.tag)}</i>` : '';
    const head = group
      ? `<button class="who" type="button" id="groupHead">${groupAvatar(th, 40)}
          <div><b>${esc(th.title)}</b><small id="chatStatus"></small></div></button>`
      : `<a class="who" href="#/p/${c.id}">${avatar(c, 40)}
          <div><b>${esc(c.name)}</b>${skTag}<small id="chatStatus"></small></div></a>`;
    const meta = c ? [c.age, c.city, c.job, c.zodiac].filter(Boolean).map(esc).join(' | ') : '';
    const hcard = group
      ? `<div class="hcard group">
          <div class="g-members">${members().map(m => m.husb ? `<span class="gm">${avatar(m, 44)}<small>💍 ${esc(m.name)}</small></span>` : `<a class="gm" href="#/p/${m.id}">${avatar(m, 44)}<small>${esc(m.name)}</small></a>`).join('')}</div>
          <button class="mood-btn" id="groupBtn" type="button">👥<small>Düzenle</small></button>
        </div>`
      : `<div class="hcard">
          ${avatar(c, 58)}
          <div class="info">
            <div class="nm">${esc(c.name.toLocaleUpperCase('tr').split('').join(' '))}</div>
            <div class="meta">${meta || esc(c.bio || '')}</div>
            ${c.traits.length ? `<div class="meta traits">${esc(c.traits.slice(0, 4).join(' · '))}</div>` : ''}
            ${c.album.length ? `<div class="thumbs">${c.album.slice(0, 4).map((s, i) => `<img src="${esc(s)}" alt="" data-zoom="${i}">`).join('')}</div>` : ''}
          </div>
          <button class="mood-btn" id="threadBtn" type="button">🗂️<small>${esc(th.title)}</small></button>
        </div>`;

    // 🤖 bot modu varsayılan açık: hiç açılıp kapatılmamış sohbette açılır (kapattığın sohbet kapalı kalır)
    if (th.bot === undefined || !editOn()) th.bot = true; // ✏️ düzenleme modu kapalıyken 🤖 bot hep açık
    // 🗣️ düzenleme modu kapalıyken olay mesajlarım varsayılan açık (⋮'dan kapattığın sohbet kapalı kalır)
    if (th.meAdd === undefined && !editOn()) th.meAdd = true;
    const chatHtml = `${sk ? CSK_CSS : ''}
      <div class="chat${editOn() ? '' : ' no-edit'}${(th.duo || th.husb) && !th.duoIn ? ' duo-watch' : ''}${sk ? ` csk csk-${sk.id}${sk.pal ? ' csk-v' : ''}` : ''}"${sk && sk.pal ? ` style="${esc(skVars(sk))}"` : ''}>
        <div class="chat-head">
          <a class="icon-btn" href="${ui.chatBack ? esc(ui.chatBack) : th.husb ?`#/p/${th.members[0]}` : sk ? `#/${skHome(sk)}/x-mesaj` : th.group && !th.duo && (!th.gsrc || SK_GROUPS.includes(th.gsrc)) ? `#/${th.gsrc || 'tinder'}/x-mesaj` : '#/sehir'}" aria-label="Geri">${ICON.arrowLeft}</a>
          ${head}
          ${ctxHelp()}
          <button class="icon-btn st-btn${statsOn() ? ' on' : ''}" id="statBtn" aria-label="Durumlar ve parametreler" title="📊 Durumlar ve parametreler">📊</button>
          <button class="icon-btn" id="heroBtn" aria-label="Büyük fotoğraf">${ICON.photo}</button>
          <button class="icon-btn" id="searchBtn" aria-label="Sohbette ara">${ICON.search}</button>
          <button class="icon-btn" id="moreBtn" aria-label="Menü">${ICON.more}</button>
        </div>
        <div class="hero" id="hero" hidden></div>
        <div class="search-bar" id="searchBar" hidden>
          <input id="sq" type="search" placeholder="Sohbette ara…" autocomplete="off">
          <span id="sCount"></span>
          <button type="button" id="sPrev" aria-label="Önceki">↑</button>
          <button type="button" id="sNext" aria-label="Sonraki">↓</button>
          <button type="button" id="sClose" aria-label="Aramayı kapat">✕</button>
        </div>

        ${hcard}
        ${th.kd ? '<button type="button" class="kd-bar" id="kdBar"></button>' : ''}
        ${th.job && !group ? '<button type="button" class="kd-bar" id="jobBar"></button>' : ''}
        <div class="st-card" id="stCard" hidden></div>
        ${c3Recap(c, th, list)}

        <div class="msgs-wrap">
          <div class="msgs" id="msgs"></div>
          <button type="button" class="chat-clock" id="chatClock" title="Sohbet saati" hidden></button>
          <div class="me-hud" id="meHud" hidden></div>
          <button type="button" class="undo-pill" id="undoBtn" hidden></button>
        </div>

        <div class="lia-bar" id="liaBar" hidden></div>
        <div class="mode-bar" id="modeBar" hidden></div>
        <div class="reply-bar" id="replyBar" hidden></div>
        ${group && editOn() ? '<div class="spk-row" id="spkRow"></div>' : ''}
        ${group ? '<div class="spk-row" id="tgtRow" aria-label="Olay kime"></div>' : ''}
        <div class="side-hint" id="sideHint"${editOn() ? '' : ' hidden'}></div>
        ${(!group || (th.site && th.site.k === 'hk')) && th.site && !th.site.done && SITE_CHAT[th.site.k] ? `<style>.site-bar{padding:6px 10px 2px;display:grid;gap:6px}.site-steps{all:unset;cursor:pointer;display:flex;align-items:center;gap:4px;font-size:12.5px;padding:7px 12px;border-radius:12px;background:color-mix(in srgb,var(--pink) 12%,transparent)}
          .site-steps i{margin-left:auto;font-style:normal;font-size:16px}.site-qa{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}.site-qa button{flex:none;font:inherit;font-size:12.5px;padding:5px 11px;border-radius:999px;border:1px solid color-mix(in srgb,var(--pink) 40%,transparent);background:transparent;color:inherit;cursor:pointer}
          .site-qa button.hot{background:color-mix(in srgb,var(--pink) 20%,transparent);font-weight:700}.site-qa small{opacity:.7;font-weight:400}.site-sum{padding:0 4px;font-size:12px;opacity:.8}</style>
          <div class="site-bar" id="siteBar"></div>` : ''}
        ${th.duo || th.husb ? `<style>.chat.duo-watch :is(#composer,#evQuick,#evPend,#tahminBar,#tgtRow,#liaBar,#emojiPanel,#sideHint){display:none!important}
          .duo-bar{padding:6px 10px;display:flex;flex-wrap:wrap;align-items:center;gap:6px}.duo-bar[hidden]{display:none}.duo-bar small{flex:1 1 100%;opacity:.75;font-size:12px}
          .duo-bar button{font:inherit;font-size:13px;padding:6px 12px;border-radius:999px;border:1px solid color-mix(in srgb,var(--pink) 40%,transparent);background:transparent;color:inherit;cursor:pointer}
          .duo-bar button.hot{background:color-mix(in srgb,var(--pink) 20%,transparent);font-weight:700}
          .duo-ms{flex:1 1 100%;display:flex;gap:8px}.duo-m{flex:1;font-size:12px;display:grid;grid-template-columns:auto auto 1fr auto;align-items:center;gap:4px}
          .duo-m i{height:5px;border-radius:3px;background:linear-gradient(90deg,var(--pink) var(--v),color-mix(in srgb,var(--pink) 15%,transparent) var(--v))}</style>
          <div class="duo-bar" id="duoBar"${th.duoIn ? ' hidden' : ''}></div>` : ''}
        <div class="ev-quick" id="evQuick" hidden></div>
        <div class="ev-pend" id="evPend" hidden></div>
        <div class="ev-quick" id="tahminBar" hidden></div>
        <form class="composer" id="composer" autocomplete="off">
          <button type="button" class="side-btn" id="sideBtn" aria-label="Kimin yazdığını değiştir"${editOn() ? '' : ' hidden'}></button>
          <input id="msgInput" type="text" enterkeyhint="send" maxlength="1000">
          <button class="send-btn" type="submit" aria-label="Gönder">${ICON.send}</button>
        </form>
        <div class="emoji-panel" id="emojiPanel" hidden></div>
        <div class="chat-tools" id="chatTools">
          <div class="ct-more" id="ctMore" hidden>
            <small class="ct-sec">✍️ Yaz</small>
            <button type="button" data-tool="note"><span>📝</span>Not</button>
            <button type="button" data-tool="fx"><span>✨</span>Efekt</button>
            ${editOn() ? '<button type="button" data-tool="turns"><span>⇄</span>Sırayla</button>' : ''}
            <button type="button" data-tool="rp" class="${th.rp ? 'on' : ''}"><span>🎭</span>Role-play</button>
            <button type="button" data-tool="interrupts" class="${optOn('int', interruptsOn) ? 'on' : ''}"><span>📱</span>Kesintiler · bu sohbet</button>
            <button type="button" data-tool="simple3" class="${optOn('simple', simpleOn) ? 'on' : ''}"><span>🧘</span>Sade mesajlar · bu sohbet</button>
            <button type="button" data-tool="skip3"><span>⏩</span>Sabaha geç</button>
            <button type="button" data-tool="stnote" class="${stNoteLvl() ? 'on' : ''}"><span>📰</span>${['Durum kartları: Kapalı', 'Durum kartları: Az', 'Durum kartları: Çok'][stNoteLvl()]}</button>
            <small class="ct-sec">🎨 Görünüm ve ses</small>
            <button type="button" data-tool="theme"><span>🎨</span>Tema</button>
            ${MU ? `<button type="button" data-tool="music" class="${th.music ? 'on' : ''}"><span>🎵</span>Müzik</button>` : ''}
            ${MU ? `<button type="button" data-tool="modemusic" class="${modeMusicOn() ? 'on' : ''}"><span>🎼</span>Moda göre müzik</button>` : ''}
            <button type="button" data-tool="sfx" class="${sfxOn() ? 'on' : ''}"><span>🔔</span>Efekt sesleri</button>
            <button type="button" data-tool="sexsfx" class="${sexSfxOn() ? 'on' : ''}"><span>💥</span>Ses efektleri</button>
            <button type="button" data-tool="places" class="${placesOn() ? 'on' : ''}"><span>🗺️</span>Mekan kartları</button>
            <small class="ct-sec">💡 Yardımcılar</small>
            <button type="button" data-tool="lia" class="${liaOn() ? 'on' : ''}"><span>💡</span>Lia önerileri</button>
            <button type="button" data-tool="quick" class="${quickOn() ? 'on' : ''}"><span>⚡</span>Kısayollar</button>
            <button type="button" data-tool="tahmin" class="${tahminOn() ? 'on' : ''}"><span>🔮</span>Tahmin modu</button>
            <button type="button" data-tool="chg" class="${chgOn() ? 'on' : ''}"><span>📈</span>Değer değişimleri</button>
            <button type="button" data-tool="score" class="${scoreOn() ? 'on' : ''}"><span>🎯</span>Bot puanları</button>
            <button type="button" data-tool="boss"><span>🙈</span>Patron geldi</button>
          </div>
          <div class="ct-main"${(th.amor || (sk && sk.tool)) && !group ? '' : ' style="grid-template-columns:repeat(4,1fr)"'}>
            <button type="button" data-tool="photo"><span>📷</span>Fotoğraf</button>
            <button type="button" data-tool="event"><span>📜</span>Olay</button>
            <button type="button" data-tool="place"><span>📍</span>Mekan</button>
            ${th.amor && !group ? '<button type="button" data-tool="gift"><span>🎁</span>Hediye</button>' : sk && sk.tool ? `<button type="button" data-tool="${sk.tool[0]}"><span>${sk.tool[1]}</span>${sk.tool[2]}</button>` : ''}
            <button type="button" data-tool="more" aria-label="Diğer araçlar"><span>⋯</span>Diğer</button>
          </div>
        </div>
        <div class="play-bar" id="playBar" hidden>
          <button class="btn ghost sm" id="playSpeed">1x</button>
          <button class="btn pink sm" id="playStop">■ Durdur</button>
        </div>
      </div>`;

    if (wide()) {
      view.innerHTML = `<div class="split"><aside class="split-list">${messagesPanel(group ? th.id : c.id)}</aside>${chatHtml}</div>`;
      bindRows($('.split-list'));
    } else {
      view.innerHTML = chatHtml;
    }

    const input = $('#msgInput');
    const box = $('#msgs');
    const draw = target => { drawMessages(ctx, cs, target); markHits(); drawStats(); drawClock(); drawLia(); drawQuick(); idleArm(); if (chatThemeHook === applyTheme) applyTheme(); };
    /* 💭 kendiliğinden mesaj: bot modu açıkken bir süre yazmazsan karakter yazar ("neredesin? 🥺").
     * ❤️ Aşk 70+ → 1,5 dk · 40+ → 3 dk · yoksa 5 dk; gece (sohbet saati 23–06) "uyudun mu?". Bir sessizlikte bir kez; grupta yok */
    function idleArm() {
      clearTimeout(ui.idleT);
      if (!th.bot || group || cs.playing || !c) return;
      const last = list[list.length - 1];
      if (last && last.idle) return;
      const a = relV(c, 'aşk');
      ui.idleT = setTimeout(idlePing, (a >= 70 ? 90 : a >= 40 ? 180 : 300) * 1000);
    }
    function idlePing() {
      if (location.hash !== `#/chat/${th.id}` || document.hidden || cs.playing || !th.bot) return;
      const hr = clockOn() ? Math.floor((((clockNow() % 1440) + 1440) % 1440) / 60) : new Date().getHours();
      const st = hr >= 23 || hr < 6 ? 'sessizgece' : relV(c, 'aşk') >= 70 ? 'sessizask' : 'sessiz';
      const rules = Stories.BOT_RULES || { rules: [] }, only = { ...rules, rules: (rules.rules || []).filter(r => (r.when || []).includes('=' + st)) };
      const m = only.rules.length && BOT.best(only, `durum ${st}`, c);
      if (!m || m.fallback) return;
      const parts = BOT.reply(m.rule, { sen: hitapOf(c), ben: c.name.split(' ')[0] }).map(p => fillTraits(p, c, {}));
      personaParts(parts, c, false, { recent: th.persRecent = th.persRecent || [] });
      parts.forEach((p, i) => list.push({ id: Store.uid(), from: 'her', text: p, ts: nowTs() + 1 + i, idle: 1 }));
      save(); draw(); refreshList();
      sfx('match');
    }

    /* 📊 Üstteki durum kartı: karakterlerin 🔘 durumları (dokununca değişir), 📊 parametreleri ve 🙋 senin parametrelerin */
    // önceki değerler: değişince efekt oynar (ilk çizimde oynamaz)
    const fxPrev = { bools: null, hud: null };
    function drawStats() {
      const el = $('#stCard');
      if (!el) return;
      const bools = charFields().filter(f => f.type === 'toggle'), mine = paramsOf('me'), single = T.groups.filter(g => g.single);
      // 🤰 Hamile "Evet" olunca: emoji yağmuru + kartta parlayan çip
      const nowB = {}, popped = new Set();
      members().filter(ch => ch && ch !== GHOST).forEach(ch => bools.forEach(f => { nowB[ch.id + '|' + f.id] = !!(ch.fields || {})[f.id]; }));
      if (fxPrev.bools) Object.keys(nowB).forEach(k => {
        if (!nowB[k] || fxPrev.bools[k] !== false) return;
        const [cid, fid] = k.split('|'), fx = BOOL_FX[fid];
        if (!fx) return;
        popped.add(k);
        burst(fx.emojis, 34);
        notify(fx.text.replace('{o}', (byId(cid) || GHOST).name.split(' ')[0]), fx.emojis[0]);
      });
      fxPrev.bools = nowB;
      const rows = members().filter(ch => ch && ch !== GHOST).map(ch => {
        const tr = single.map(g => ch.traits.find(t => g.values.includes(t))).filter(Boolean);
        return `<div class="st-row">${avatar(ch, 28)}<div class="st-body"><b>${esc(ch.name.split(' ')[0])}</b>
          <div class="st-vals">${bools.map(f => { const on = !!(ch.fields || {})[f.id], k = ch.id + '|' + f.id; return `<button type="button" class="st-bool f-${esc(f.id)}${on ? ' on' : ''}${popped.has(k) ? ' pop' : ''}" data-stb="${esc(k)}" title="Dokun: değiştir">${esc(f.icon || '🔘')} ${esc(f.label)}<i>${on ? 'Evet' : 'Hayır'}</i></button>`; }).join('')}
            ${tr.map(t => `<span class="st-tr">${esc(t)}</span>`).join('')}
            ${charFields().some(f => f.id === FERT_ID) ? (v => `<span class="st-tr st-fert">🌱 %${v} ${fertWord(v)}</span>`)((ch.fields || {})[FERT_ID] == null || (ch.fields || {})[FERT_ID] === '' ? 50 : ch.fields[FERT_ID]) : ''}
            ${(ch.fields || {}).hamile ? `<span class="st-tr st-preg" data-stpreg="${esc(ch.id)}" role="button" style="cursor:pointer" title="Dokun: ⏩ zamanı ileri al · ${babyDad(ch)} · ${HORM[hormOf(ch)][1]}${bellyOf(ch) ? ` · ${BELLY[bellyOf(ch)]}` : ''}">🤰 ${Math.max(1, pregWeek(ch))}. hafta ${HORM[hormOf(ch)][0]} · ${babyDad(ch, 1)} ⏩${timeX(ch) > 1 ? ` ⚡×${timeX(ch)}` : ''}</span>` : ch.postAt != null ? `<span class="st-tr st-preg" data-stpreg="${esc(ch.id)}" role="button" style="cursor:pointer" title="Dokun: ⏩ zamanı ileri al · 🩺 doktor kontrolü">🩹 Lohusa ${postWeek(ch)}/${POST_WEEKS}. hafta ⏩${timeX(ch) > 1 ? ` ⚡×${timeX(ch)}` : ''}</span>` : (ph => `<span class="st-tr st-cyc c-${ph}" title="Döngü günü">${CYCLE[ph].icon} ${cycleDay(ch)}. gün · ${CYCLE[ph].label}</span>`)(cyclePhase(ch))}${((n, m) => n || m ? `<span class="st-tr st-mark" data-stmark="${esc(ch.id)}" role="button" style="cursor:pointer" title="Dokun: izlerin listesi">💜 ${n} iz${m ? ` · sende ${m}` : ''}</span>` : '')(marksOf(ch).length, marksOf(ch, true).length)}${toyChip(ch)}${wetChip()}${cntChip(ch)}</div>
          ${paramsOf().length ? `<div class="pv-bars">${pvBars(ch)}</div>` : ''}${feelBlock(ch)}
          <button type="button" class="st-feel st-wear" data-stwear="${esc(ch.id)}" title="Giydir · ✓ üstünde, ✗ bu sohbette çıktı">👗 ${(rs => rs.length ? `<b>${esc(dressState(ch, (th.undress || {})[ch.id]))}</b> · ${rs.map(r => r.off ? `<s>${esc(r.x.name)}</s>` : esc(r.x.name)).join(' · ')}` : esc((ch.wardrobe || []).length ? 'çıplak 🫣' : 'giydir'))(dressRows(ch, (th.undress || {})[ch.id]))}</button>
          <span class="st-tr st-mode" title="Son Mode: 🥴 Zevk'in ×${modeMulOf(th.mode)} artar">💥 ${esc(th.mode || 'mod yok')}</span></div></div>`;
      });
      el.hidden = !statsOn() || !rows.length;
      el.innerHTML = rows.join('');
      // 🙋 senin parametrelerin: sağ üstte oyunlardaki can barı gibi
      const hud = $('#meHud');
      hud.hidden = !mine.length;
      hud.classList.toggle('closed', !hudOn());
      // dikey barlar: aşağıdan yukarı dolar; 🙋 düğmesiyle açılıp kapanır
      // barlar önceki yüksekliğinden yeni değere kayar; artınca "+5" uçar
      const pct = p => { const v = paramVal(S().user, p), lo = +p.min || 0, hi = p.max === '' || p.max == null ? 100 : +p.max; return { v, hi, w: Math.max(0, Math.min(100, Math.round((v - lo) / ((hi - lo) || 1) * 100))) }; };
      const prevH = fxPrev.hud || {}, nowH = {};
      hud.innerHTML = `<button type="button" class="hud-tog" id="hudTog" title="${hudOn() ? 'Barları gizle' : 'Barları göster'}">🙋<small>${hudOn() ? '▾' : '▸'}</small></button>
        <div class="hud-bars">${mine.map(p => {
          const { v, hi, w } = pct(p), was = prevH[p.id], up = was && v > was.v, down = was && v < was.v;
          nowH[p.id] = { v, w };
          return `<div class="hud-bar${w >= 80 ? ' hi' : w <= 20 ? ' lo' : ''}${up ? ' up' : down ? ' down' : ''}" data-hp="${esc(p.id)}" title="${esc(p.label)}: ${v} / ${hi}"><b>${v}</b>
            <div class="hud-track"><i style="height:${was ? was.w : w}%"></i></div><span class="hud-ic">${esc(p.icon || '📊')}</span><small>${esc(p.label)}</small>
            ${up || down ? `<em class="hud-float">${up ? '+' : ''}${v - was.v}</em>` : ''}</div>`;
        }).join('')}</div>`;
      requestAnimationFrame(() => mine.forEach(p => { const i = hud.querySelector(`[data-hp="${CSS.escape(p.id)}"] .hud-track i`); if (i) i.style.height = nowH[p.id].w + '%'; }));
      // 🥴 Zevk: yükseldikçe ekran kenarları pembe parlar, kalp atışı hızlanır; artınca kalpler uçuşur
      const zp = mine.find(p => lower(p.label).startsWith(ZEVK_LABEL)), chat = $('.chat');
      if (chat) {
        const z = zp ? nowH[zp.id].w / 100 : 0;
        chat.style.setProperty('--zv', z.toFixed(2));
        chat.style.setProperty('--zbeat', `${(2.4 - 1.8 * z).toFixed(2)}s`);
        chat.classList.toggle('zevk-on', z > 0);
        chat.classList.toggle('zevk-max', z >= 0.8);
        if (zp && prevH[zp.id] && nowH[zp.id].v > prevH[zp.id].v) burst(z >= 0.8 ? ['💗', '💦', '🔥', '🥵'] : ['💗', '💕', '✨'], Math.round(4 + 22 * z));
      }
      fxPrev.hud = nowH;
      $('#hudTog').onclick = () => { hudOn(!hudOn()); drawStats(); };
    }

    function setStatus(text, cls = '') {
      const el = $('#chatStatus');
      el.textContent = text;
      el.className = cls;
    }

    function drawComposer() {
      const side = cs.side;
      const ch = curChar();
      const who = ch ? ch.name : side === 'me' ? userName() : 'Not';
      $('#composer').className = `composer as-${side}`;
      $('#sideBtn').innerHTML = side === 'sys' ? '<span class="note-ico">📝</span>' : ch ? avatar(ch, 40) : userAvatar(40);
      input.placeholder = side === 'sys' ? 'Anlatım / not yaz…' : side === 'me' && sk && sk.ph ? `${sk.ph} (# olay)` : `${who} olarak yaz… (# olay)`;
      $('#sideHint').innerHTML = side === 'sys'
        ? '📝 Not yazıyorsun · ortada görünür'
        : `<b class="${side}">${esc(who)}</b> yazıyor${side === 'her' ? ' · solda' : ' · sağda'}${turns() ? ' · ⇄ sırayla' : ''}`;
      // 🎯 olay kime: hedef kız (dokununca değişir, 🔀 notu düşer)
      if (group && $('#tgtRow')) {
        const tg = grpTarget();
        $('#tgtRow').innerHTML = `<small style="align-self:center;white-space:nowrap">🎯 Olay kime:</small>` + members().filter(m => m && m !== GHOST).map(m =>
          `<button type="button" data-tgt="${m.id}" class="${tg && tg.id === m.id ? 'on' : ''}">${avatar(m, 26)}<span>${esc(m.name.split(' ')[0])}</span></button>`).join('');
      }
      if (group && $('#spkRow')) {
        $('#spkRow').innerHTML = order().map(k => {
          const m = k === 'me' ? null : byId(k);
          return `<button type="button" data-spk="${k}" class="${keyOf() === k ? 'on' : ''}">${m ? avatar(m, 26) : userAvatar(26)}<span>${esc(m ? m.name : userName())}</span></button>`;
        }).join('');
      }
      if ($('[data-tool=turns]')) $('[data-tool=turns]').classList.toggle('on', turns());
      $('[data-tool=note]').classList.toggle('on', side === 'sys');
      // ✨ sonraki mesajın efekti
      const nf = fxById(cs.nextFx);
      $('[data-tool=fx]').classList.toggle('on', !!nf);
      $('#composer .send-btn').classList.toggle('fx-armed', !!nf);
      if (nf) $('#sideHint').innerHTML += ` · <span class="fx-next">${nf.icon} ${esc(nf.label)} ile gidecek <button type="button" id="fxClear" aria-label="Efekti kaldır">✕</button></span>`;
      if (th.autoAdd) $('#sideHint').innerHTML += ` · <span class="add-on">🪄 Ekler açık <button type="button" id="addOff" aria-label="Otomatik ekleri kapat">✕</button></span>`;
      const ao = $('#addOff');
      if (ao) ao.onclick = () => { th.autoAdd = false; save(); drawComposer(); };
      if (th.bot && editOn()) $('#sideHint').innerHTML += ` · <span class="bot-on">🤖 Bot açık <button type="button" id="botOff" aria-label="Bot modunu kapat">✕</button></span>`;
      const bo = $('#botOff');
      if (bo) bo.onclick = () => { th.bot = false; save(); clearTimeout(botTimer); drawComposer(); };
      const fc = $('#fxClear');
      if (fc) fc.onclick = () => { cs.nextFx = null; drawComposer(); };
      const n = list.filter(m => m.from !== 'sys').length;
      setStatus(group ? `${members().map(m => m.name).join(', ')} · ${n} mesaj` : `${th.title} · ${n} mesaj`);
    }

    function setSide(k) {
      setKey(k);
      if (k !== 'sys') { S().side[th.id] = group ? k : (k === 'me' ? 'me' : 'her'); save(); }
      drawComposer();
    }
    // Sıradaki konuşan: sen → karakter (grupta sen → üye 1 → üye 2 → …)
    const nextKey = k => { const o = order(); return o[(o.indexOf(k) + 1) % o.length]; };

    function drawMode() {
      const bar = $('#modeBar');
      if (!cs.mode) { bar.hidden = true; return; }
      const m = list.find(x => x.id === cs.mode.id);
      bar.hidden = false;
      bar.innerHTML = `<span>${cs.mode.type === 'edit' ? (m && m.type === 'photo' ? '✏️ Fotoğraf açıklaması düzenleniyor' : '✏️ Mesaj düzenleniyor') : `➕ “${esc(m ? preview(m) : '')}” mesajının üstüne ekleniyor`}</span><button type="button" id="cancelMode" aria-label="Vazgeç">✕</button>`;
      $('#cancelMode').onclick = cancelMode;
    }

    function drawReply() {
      const bar = $('#replyBar');
      const m = cs.reply && list.find(x => x.id === cs.reply);
      if (!m) { cs.reply = null; bar.hidden = true; return; }
      bar.hidden = false;
      bar.innerHTML = `<div class="rq"><b>↩️ ${esc(nameOf(m))}</b><span>${esc(preview(m))}</span></div><button type="button" id="cancelReply" aria-label="Cevabı iptal et">✕</button>`;
      $('#cancelReply').onclick = () => { cs.reply = null; drawReply(); };
    }

    function cancelMode() {
      if (cs.mode && cs.mode.type === 'edit') input.value = '';
      cs.mode = null;
      drawMode();
      draw();
    }

    /* ---------- Geri alma (↶): her değişiklikten önce mesajların kopyası saklanır ---------- */
    function snap(label) {
      stack.push({ label, msgs: deepCopy(list) });
      if (stack.length > 40) stack.shift();
      drawUndo();
    }
    function drawUndo() {
      const b = $('#undoBtn');
      if (!b) return;
      const last = stack[stack.length - 1];
      b.hidden = !last || cs.playing || !editOn();
      if (last) b.innerHTML = `↶ Geri al <small>· ${esc(last.label)}</small>`;
    }
    function undo() {
      const s = stack.pop();
      if (!s) { notify('Geri alınacak bir şey yok', '↶'); return; }
      list.splice(0, list.length, ...s.msgs);
      cs.mode = null;
      cs.reply = null;
      input.value = '';
      save();
      drawMode(); drawReply(); drawComposer(); draw(); drawUndo(); refreshList();
      notify(`Geri alındı: ${s.label}`, '↶');
    }

    function setWho(m) {
      if (cs.side === 'her' && group) m.who = cs.who; else delete m.who;
    }

    // Yeni mesaj ekler ya da düzenlenen mesajı günceller. extra: fotoğraf için { type, src }
    function send(text, extra) {
      const editing = cs.mode && cs.mode.type === 'edit';
      if (!editing && !extra && cs.side === 'me') c3PhrAdd(text); // 🧠 3.0 öğrenen cümleler
      let newId = null;
      snap(editing ? 'Mesaj düzenlendi' : extra ? 'Fotoğraf gönderildi' : cs.side === 'sys' ? 'Not eklendi' : 'Mesaj gönderildi');
      let target = null;
      if (editing) {
        const m = list.find(x => x.id === cs.mode.id);
        if (m) {
          m.text = text;
          if (!(m.type === 'photo' && cs.side === 'sys')) { m.from = cs.side; setWho(m); }
          target = m.id;
        }
        cs.mode = null;
      } else {
        const m = Object.assign({ id: Store.uid(), from: cs.side, text, ts: Date.now() }, extra || {});
        setWho(m);
        if (cs.nextFx && cs.side !== 'sys') { m.effect = cs.nextFx; cs.nextFx = null; }
        newId = m.id;
        if (cs.reply) m.reply = cs.reply;
        cs.reply = null;
        if (cs.mode) {
          // Üstüne ekleme modu açık kalır; art arda eklenenler sırayla hedefin üstüne dizilir
          const i = list.findIndex(x => x.id === cs.mode.id);
          if (i >= 0) m.ts = list[i].ts;
          list.splice(i < 0 ? list.length : i, 0, m);
          target = m.id;
        } else list.push(m);
        applyAddons(m);
      }
      save();
      // 🤖 Bot modu: kullanıcının (sona eklenen) mesajına karakter kurallardan cevap verir; taraf "Sen"de kalır
      const botTurn = th.bot && cs.side === 'me' && newId && !target && !cs.noBot;
      if (cs.side === 'sys') setSide(cs.before || 'me');
      else if (turns() && !editing && !botTurn) setSide(nextKey(keyOf()));
      else drawComposer();
      drawMode();
      drawReply();
      draw(target);
      refreshList();
      if (group) drawHero();
      if (newId) {
        const m = list.find(x => x.id === newId), el = box.querySelector(`[data-id="${newId}"]`);
        playFx(el, m && fxOf(m));
        playEmojiFx(el);
      }
      // 📜 hikâye sahnesi: bot kuralları, otomatik sahne / mekân / saat yok; cevabı hikâye verir
      if (hkOn()) { if (newId && !target && cs.side === 'me') hkSay(th, siteApi); }
      else if (botTurn) botReply(list.find(x => x.id === newId));
      else if (newId && !target) autoScene();
    }

    /* ---------- 🪄 Otomatik ekler: karakterin mesajında kelime/fiil geçerse sonuna ek ya da ayrı mesaj ----------
     * Bot modundan bağımsız; sohbet ⋮ menüsünden açılır (th.autoAdd). Tanımlar: js/data/bot-rules.js → addons */
    function applyAddons(m) {
      if (!th.autoAdd || m.from !== 'her' || m.type) return;
      const ch = byId(group ? m.who : c.id);
      if (!ch) return;
      const res = Stories.Bot.addons(Stories.BOT_RULES || {}, m.text, ch);
      const vars = { sen: userName(), ben: ch.name.split(' ')[0] };
      const roll = a => a && Math.random() * 100 < (a.chance == null ? 100 : +a.chance);
      const text = a => (roll(a) ? Stories.Bot.addText(a, vars).trim() : '');
      const pre = text(res.prepend), post = text(res.append);
      if (pre && !m.text.trim().startsWith(pre)) m.text = `${pre} ${m.text.trim()}`;
      if (post && !m.text.trim().endsWith(post)) m.text = `${m.text.trim()} ${post}`;
      // Ayrı mesajlar: önce (bu mesajın üstüne) ve sonra (altına)
      const extra = (t, after) => {
        if (!t) return;
        const x = { id: Store.uid(), from: 'her', text: t, ts: after ? m.ts + 1 : m.ts };
        if (group) x.who = m.who;
        list.splice(list.indexOf(m) + (after ? 1 : 0), 0, x);
      };
      extra(text(res.before), false);
      extra(text(res.message), true);
    }

    /* ---------- 🤖 Bot modu (kurallar: js/data/bot-rules.js, motor: js/bot.js) ---------- */
    const BOT = Stories.Bot;
    /* 📊 bot için senin durumun (🙋 parametrelerinden), öncelik sırasıyla:
     * zevkyuksek / zevkdolu / zevkbos (Zevk ≥ 70; Cum ≥ 80 / ≤ 20 ile) · cumcok (Cumming sayısı ≥ 3) · cumdolu (Cum ≥ 80 ve Zevk ≥ 20) · cumbos (Cum ≤ 20) · zevkorta (Zevk ≥ 40)
     * 🥴 Zevk = boşalma isteği, 💦 Cum = ne kadar boşalabileceği */
    // 🗣️ komut kuralının olayı (CMD_EV): varsa önce karakterin ❤️ sevdiği, 🚫 izin vermediği atlanır
    function cmdEvent(ruleId, ch) {
      // 🔥 "seni sikmek istiyorum" (r_hz_sik*) da "gir" komutu gibi pozisyonu başlatır
      // 💋 Carmen 2.0 teklifleri (öp / masaj / banyo / yatak) kişilik sürümleriyle aynı olaylara gider
      // 🎁 "Beni şaşırt" (r_cmd_sasirt*): rastgele bir pozisyon ya da fantezi
      //    sasirtfav (en sevdiğin) / sasirtyeni (hiç yapmadığımız) / sasirtfan (fantezi) / sasirtpoz (sen seç) / sasirtzar (zar at)
      const sm = /^r_cmd_sasirt(fav|yeni|fan|poz)?/.exec(String(ruleId || ''));
      if (sm) return surpriseEv(ch, sm[1]);
      // ▶️ "Bir önceki pozisyona dön" (r_cmd_devamonceki) / "Baştan başla" (r_cmd_devambas) / "Bitirme, uzat" (r_cmd_devamuzat)
      const dm = /^r_cmd_devam(onceki|bas|uzat)/.exec(String(ruleId || ''));
      if (dm) return pastPosEv(dm[1]);
      // 👗 soyunma / giyinme komutu → 👗 Undress olayı (eski r_cmd_sutyen / r_cmd_tanga da)
      const dc = DRESS_CMD_RE.exec(String(ruleId || '')) || /^r_cmd_(sutyen|tanga)(?:_|$)/.exec(String(ruleId || ''));
      if (dc) return dressEvOf(dc[1] || dc[2]);
      return pickByTitles(CMD_EV[cmdKey(ruleId)], ch);
    }
    /* 🎁 sürpriz olay: %50 fantezi, yoksa sevişme pozisyonu (SEX_CATS); şu anki pozisyon, 💔 sevmediği ve 🚫 izin vermediği atlanır,
     * %60 ❤️ sevdiklerinden. mode: fav = yalnız ❤️ sevdikleri, yeni = bu sohbette hiç olmamış, fan = fantezi, poz = pozisyon */
    function surpriseEv(ch, mode) {
      const low = s => String(s || '').toLocaleLowerCase('tr'), cur = posNow(), all = allEvents(), c = ch || {};
      const done = mode === 'yeni' ? new Set(list.map(m => m.ev).filter(Boolean)) : null;
      const ok = e => e !== cur && !(c.denies || []).includes(e.id) && !(c.dislikes || []).includes(e.id) && !(done && done.has(e.id));
      const pos = all.filter(e => isPosEv(e) && SEX_CATS.includes(low(catOfEv(e).label)) && ok(e)), fan = all.filter(e => isFant(e) && ok(e));
      const pool = mode === 'fan' && fan.length ? fan : mode === 'poz' && pos.length ? pos : mode === 'fav' ? [...pos, ...fan]
        : fan.length && (Math.random() < .5 || !pos.length) ? fan : pos;
      const fav = pool.filter(e => (c.likes || []).includes(e.id));
      return pickOne(fav.length && (mode === 'fav' || Math.random() < .6) ? fav : pool) || null;
    }
    // ▶️ bu sohbetteki pozisyonlar (SEX_CATS, sırayla): onceki = şimdikinden önceki farklı olan, bas = ilki, uzat = şimdiki / sonuncusu
    function pastPosEv(kind) {
      const low = s => String(s || '').toLocaleLowerCase('tr'), all = allEvents(), cur = posNow();
      const ps = list.filter(m => m.from === 'me' && m.ev).map(m => all.find(y => y.id === m.ev))
        .filter(e => e && isPosEv(e) && SEX_CATS.includes(low(catOfEv(e).label)));
      if (kind === 'bas') return ps[0] || null;
      if (kind === 'uzat') return cur || ps[ps.length - 1] || null;
      const last = cur || ps[ps.length - 1];
      return ps.slice().reverse().find(e => e !== last) || null;
    }
    /* ▶️ "Devam et / tekrar / bir daha" (yalnız bu sözler): mevcut olay tekrarlanır. Son 12 mesajdaki pozisyon (posNow) önce,
     * yoksa son olay; boşalma, orgazm ve Mode tekrarlanmaz */
    const DEVAM_RE = /^(hadi )?(devam|devam et|devam edelim|devam ediyoruz|durma|durmadan devam|boyle devam|aynen devam|aynen boyle devam|tekrar|tekrarla|tekrar yap|tekrar et|bir daha|bir daha yap|bir kez daha|yine|yine yap|devam devam)( (lutfen|bebegim|askim|canim|hadi|o zaman))?$/;
    function repeatEv(text) {
      const t = evbFold(text).replace(/[^a-z\s]/g, ' ').replace(/\s+/g, ' ').trim();
      if (!DEVAM_RE.test(t)) return null;
      const low = s => String(s || '').toLocaleLowerCase('tr'), all = allEvents();
      const recent = list.filter(m => m.from !== 'sys').slice(-12).map(m => m.from === 'me' && m.ev && all.find(y => y.id === m.ev)).filter(Boolean)
        .filter(e => !(e.tags || []).some(x => low(x) === 'boşalma') && low(e.title) !== 'orgazm' && low(catOfEv(e).label) !== 'mode' && low(catOfEv(e).label) !== 'cumming');
      const p = posNow();
      return p && recent.includes(p) ? p : recent.pop() || null;
    }
    // ❔ şimdi sorulabilecek bir soru konusu (BOT_ASK): bitişten sonra "tekrar", önden pozisyonda Zevk yüksekse çoğu zaman "icine"
    function askTopic(opts) {
      const low = s => String(s || '').toLocaleLowerCase('tr'), pos = posNow();
      const zp = allParams().find(x => x.who === 'me' && low(x.label) === 'zevk');
      const ptag = t => !!pos && (pos.tags || []).some(x => low(x) === t);
      const ctx = { cat: pos ? low(catOfEv(pos).label) : '', vaj: ptag('vajinal'), zevk: zp ? paramVal(S().user, zp) : 0, done: !!opts.climax, sq: ptag('sıkıştır'), bacak: ptag('bacak'), gogus: ptag('göğüs') };
      // 🛡️ korunma (v921): kon = kondom şartı · cond = kondom takılı · raw = hap / Nothing / hamile · bare = Nothing (hamile değil) · pull = Pull-Out sözü · risk = korumasız
      const kch = byId(chatCharIds()[0]);
      if (kch) {
        const kp = protOf(kch), hm = !!(kch.fields || {}).hamile;
        Object.assign(ctx, { kon: protGet(kch).kon === 'var', cond: !!kp.condom, raw: !!(kp.pill || kp.nothing || hm), bare: !!kp.nothing && !hm,
          pull: !!kp.pullout && !kp.condom && !kp.pill && !kp.nothing && !hm, risk: !kp.condom && !kp.pill && !hm,
          lip: cmTrait(kch, 'Lip Shape'), legs: cmTrait(kch, 'Legs'), waist: cmTrait(kch, 'Waist'),
          style: cmTrait(kch, 'Style'), rel: cmTrait(kch, 'Relationship'), agr: cmTrait(kch, 'Age') });
        const kt = t => (kch.traits || []).some(x => t.includes(x));
        Object.assign(ctx, { eye: cmTrait(kch, 'Eye Color'), acc: kt(['Choker', 'Hoop Earrings', 'Earrings', 'Anklet']), care: kt(['Heavy Makeup', 'Light Makeup', 'Long Nails', 'Manicure', 'Perfume Lover']),
          hab: kt(['Social Drinker', 'Party Lover', 'Gamer', 'Bookworm', 'Gym Regular', 'Coffee Addict', 'Early Bird', 'Night Owl']), smoke: kt(['Smoker', 'Vaper']) });
      }
      // 👩‍❤️‍👩 lezbiyen ilişkide sadece ls* konuları (ve fantezi sorusu); bitişten sonra bir tur daha / lekeler / sarılalım
      ctx.les = !!kch && !group && lesWith(kch);
      if (ctx.les) {
        if (ctx.done) return pickOne(['lstekrar', 'lsleke', 'saril']);
        if (fantRecent() && Math.random() < .35) return 'fsor';
        const lk = Object.keys(BOT_ASK).filter(k => k.startsWith('ls') && BOT_ASK[k].ok(ctx));
        if (BOT_ASK.lsbirlikte.ok(ctx) && Math.random() < .45) return 'lsbirlikte';
        if (BOT_ASK.lsdil.ok(ctx) && Math.random() < .4) return 'lsdil';
        return lk.length ? pickOne(lk) : '';
      }
      // 💦 bitişten sonra: anal sevmiyorsa / bakireyse arkası sorulmaz · 🗜️ sıkıştırmayla bittiyse %45 "kalanını da sıkayım mı?"
      // 🧪 önden ve korunmasız bittiyse %35 "test yapalım mı?"
      if (ctx.done) {
        if (ctx.sq && Math.random() < .45) return 'sqkalan';
        if (BOT_ASK.testyap.ok(ctx) && Math.random() < .35) return 'testyap';
        if (BOT_ASK.gsigara.ok(ctx) && Math.random() < .3) return 'gsigara';
        const ch = byId(chatCharIds()[0]) || {}, anal = !dislikesTag(ch, 'anal') && traitVal(ch, 'Experience') !== 'Virgo';
        const r = Math.random();
        return anal && r < .35 ? 'arkaistek' : r < .6 ? 'pozistek' : r < .82 ? 'tekrar' : 'saril';
      }
      // 🦄 fantezi sürerken %35 o fanteziye özel soru
      if (fantRecent() && Math.random() < .35) return 'fsor';
      // ↩️ Pull-Out sözü varken Zevk'in 60'ı geçince %50 "çekince nereye?"
      if (BOT_ASK.cekyer.ok(ctx) && Math.random() < .5) return 'cekyer';
      if (BOT_ASK.icine.ok(ctx) && Math.random() < .6) return 'icine';
      // 🥛 uyluk sıkıştırması sürerken Zevk'in yüksekse çoğu zaman "sütünü bacaklarımda sağıcam"
      if (BOT_ASK.sqsag.ok(ctx) && Math.random() < .55) return 'sqsag';
      // 💥 Zevk'in yüksekken sertleştirmeyi teklif eder (en sert moddaysa sormaz)
      if (BOT_ASK.modsert.ok(ctx) && MODE_RANK[String(th.mode || '').toLocaleLowerCase('tr')] !== 4 && Math.random() < .4) return 'modsert';
      if (BOT_ASK.begen.ok(ctx) && Math.random() < .4) return 'begen';
      // 👗 "üstümdekileri çıkarayım mı?" sadece üstünde bir şey varken
      const ch0 = byId(chatCharIds()[0]), naked = !ch0 || dressState(ch0, (th.undress || {})[ch0.id]) === 'çıplak';
      const ok = Object.keys(BOT_ASK).filter(k => !['tekrar', 'icine', 'begen', 'arkaistek', 'pozistek', 'modsert', 'saril', 'sqkalan', 'testyap'].includes(k) && !(k === 'kiyafet' && naked) && BOT_ASK[k].ok(ctx));
      return ok.length ? pickOne(ok) : '';
    }
    /* 😤 kıskançlık sorusunun alt konusu (senin değerlerin): bitişten sonra kscum (Cumming sayısı ≥ 3 → kscumcok) · Zevk ≥ 70 kszevkyuksek ·
     * ≥ 40 kszevk · Cumming sayısı ≥ 3 kscumcok · Cum ≤ 20 kscumbos ("başkasıyla mı boşaldın?") · yoksa ksgenel. Hepsinde evet = "başkası da…" */
    function ksSub(done) {
      const low = s => String(s || '').toLocaleLowerCase('tr').trim();
      const v = l => { const p = allParams().find(x => x.who === 'me' && low(x.label) === l); return p ? paramVal(S().user, p) : null; };
      const z = v('zevk'), cum = v('cum'), n = v('cumming sayısı');
      if (done) return n != null && n >= 3 ? 'kscumcok' : 'kscum';
      if (z != null && z >= 70) return 'kszevkyuksek';
      if (z != null && z >= 40) return 'kszevk';
      if (n != null && n >= 3) return 'kscumcok';
      if (cum != null && cum <= 20) return 'kscumbos';
      return 'ksgenel';
    }
    /* 💬 yedek cevapta sorulacak soru: { parts, ask } ya da null.
     * sevişirken: %40 ❤️ sevdiği bir pozisyon ("=sor =sevdigim", {olay}), yoksa askTopic · bitişten sonra: tekrar / sarılalım / bir dahakine
     * normal sohbette İsteklilik'e göre: Yüksek+ → %55 sevdiği bir olay, yoksa istek / boyut / dayan / görüşelim / öpüşelim;
     * Orta → %40 sevdiği ön sevişme olayı, yoksa görüşelim / öpüşelim / tanışma; Düşük / İstemiyor → sadece tanışma soruları (olaysız) */
    function fbAsk(ch, vars) {
      const low = s => String(s || '').toLocaleLowerCase('tr'), w = willOf(ch, th), sx = sexPhase(), R = Stories.BOT_RULES || { rules: [] };
      const liked = cats => feelEvents(ch.likes || []).filter(e => !(ch.denies || []).includes(e.id) && cats.includes(low(catOfEv(e).label)));
      let t = '', ev = null;
      const tryLiked = (cats, p) => { const l = liked(cats); if (l.length && Math.random() < p) { ev = pickOne(l); t = 'sevdigim'; } };
      // 👩‍❤️‍👩 lezbiyen ilişkide: sevdiği lezbiyen olay, ls* konuları; boyut / dayanıklılık yerine "hiç bir kızla oldun mu?"
      const les = !group && lesWith(ch), LSC = ['lesbian foreplay', 'lesbian sex'];
      // 💬 sevişmiyorken %35 sohbet sorusu (hatıra, mekân, saat, arkadaşı, yarın, iz, oyun, gelecek, memleket, ikili seçim)
      if (!sx && w >= 1 && Math.random() < .35) { const ca = chatAsk(ch, vars); if (ca) return ca; }
      if (les && sx === 'sexnow') { tryLiked(LSC, .4); if (!t) t = askTopic({}) || 'lsmakas'; }
      else if (les && sx === 'sexsonra') t = pickOne(['lstekrar', 'lsleke', 'saril']);
      else if (les && w >= 3) { tryLiked(LSC, .55); if (!t) t = pickOne(['lstecrube', 'gorus', 'opus']); }
      else if (sx === 'sexnow') { tryLiked(SEX_CATS, .4); if (!t) t = askTopic({}) || 'pozdegis'; }
      else if (sx === 'sexsonra') t = pickOne(['tekrar', 'saril', 'pozistek']);
      else if (w >= 3) { tryLiked([...SEX_CATS, 'foreplay'], .55); if (!t) t = pickOne(['istek', 'boyut', 'dayan', 'gorus', 'opus']); }
      else if (w === 2) { tryLiked(['foreplay'], .4); if (!t) t = pickOne(['gorus', 'opus', 'tanis', 'tanis']); }
      else t = 'tanis';
      const only = { ...R, rules: (R.rules || []).filter(r => (r.when || []).includes('=sor') && (r.when || []).includes('=' + t)) };
      const qm = only.rules.length && BOT.best(only, `sor ${t}`, ch);
      if (!qm || qm.fallback) return null;
      const parts = BOT.reply(qm.rule, vars, botRecent(qm.rule.id)).map(p => ev ? p.replace(/\{olay\}/g, ev.title) : p);
      return { parts, ask: ev ? { t, ev: ev.id } : { t } };
    }
    // 💭 bu sohbette olmuş, şimdi de olabilecek bir olay (sevişme / ön sevişme; 🚫 / 💔 / fantezi hariç; ❤️ sevdiği önce)
    function pastEv(ch) {
      const low = s => String(s || '').toLocaleLowerCase('tr'), all = allEvents(), at = lastDone(), no = new Set([...(ch.denies || []), ...(ch.dislikes || [])]);
      const l = Object.keys(at).map(id => all.find(e => e.id === id)).filter(e => e && !no.has(e.id) && !isFant(e) && [...SEX_CATS, 'foreplay'].includes(low(catOfEv(e).label)));
      // 📔 bu sohbette yoksa anılar defterinden (başka sohbetlerde yaşananlar, sayaca göre)
      if (!l.length && ch.id && ch !== GHOST) Object.keys(anOf(ch).say).forEach(t => { const e = all.find(x => x.title === t); if (e && !no.has(e.id) && !isFant(e) && [...SEX_CATS, 'foreplay'].includes(low(catOfEv(e).label))) l.push(e); });
      const lk = l.filter(e => (ch.likes || []).includes(e.id));
      return lk.length && Math.random() < .6 ? pickOne(lk) : l.length ? pickOne(l) : null;
    }
    /* 💬 sohbet sorusu (v1086): sevişmiyorken, tekli sohbette, şu an uyan konulardan biri → { parts, ask } ya da null.
     * hatira: bu sohbette olay olduysa · yersor: mekân kartı varsa · saatsor: sohbet saati gece (23–05) / sabah (06–10) · kiz: 👭 tanıdığı kız ·
     * yarin: ❤️ Aşk ≥ 40 · iz: 💜 tenimde iz · oyun: Aşk ≥ 30 ve İsteklilik Orta+ · gelecek: Aşk ≥ 60 · memleket: şehri bir bölgede · sec: İsteklilik Orta+, iki ön sevişme olayı */
    function chatAsk(ch, vars) {
      if (!ch || group || sexPhase()) return null;
      const low = s => String(s || '').toLocaleLowerCase('tr'), a = relV(ch, 'aşk'), w = willOf(ch, th), no = new Set([...(ch.denies || []), ...(ch.dislikes || [])]);
      const h = Math.floor((((thMin(th) % 1440) + 1440) % 1440) / 60), C = [];
      const pe = pastEv(ch); if (pe) C.push(['hatira', { ev: pe }]);
      if (placeKey()) C.push(['yersor', {}]);
      if (h >= 23 || h < 5) C.push(['saatsor', { tok: 'gece' }]); else if (h >= 6 && h < 10) C.push(['saatsor', { tok: 'sabah' }]);
      const fr = knowsOf(ch); if (fr.length) C.push(['kiz', { d: pickOne(fr).name.split(' ')[0] }]);
      if (a >= 40) C.push(['yarin', {}]);
      if (marksOf(ch).length) C.push(['iz', {}]);
      if (a >= 30 && w >= 2) C.push(['oyun', {}]);
      if (a >= 60) C.push(['gelecek', {}]);
      if (ch.city && BOT.originTrait(ch.city)) C.push(['memleket', {}]);
      const fp = w >= 2 ? allEvents().filter(e => !no.has(e.id) && !isFant(e) && low(catOfEv(e).label) === 'foreplay') : [];
      if (fp.length >= 2) C.push(['sec', {}]);
      if (!C.length) return null;
      const [t, o] = pickOne(C);
      if (t === 'sec') {
        const lk = fp.filter(e => (ch.likes || []).includes(e.id)), A = lk.length ? pickOne(lk) : pickOne(fp), B = pickOne(fp.filter(e => e !== A));
        const q = `${A.title} ${qMi(A.title)}, ${B.title} ${qMi(B.title)}?`;
        return { parts: [pickOne(SEC_SAY).replace('{q}', q)], ask: { t: 'istek', w: 'ikili', idea: 1, opts: [A, B].map(e => ({ t: 'istek', w: 'sevdigi', ev: e.id, idea: 1, n: e.title })) } };
      }
      const R = Stories.BOT_RULES || { rules: [] };
      const only = { ...R, rules: (R.rules || []).filter(r => (r.when || []).includes('=sor') && (r.when || []).includes('=' + t)) };
      const qm = only.rules.length && BOT.best(only, `sor ${t}${o.tok ? ' ' + o.tok : ''}`, ch);
      if (!qm || qm.fallback) return null;
      const fill = s => String(s).replace(/\{olay\}/g, o.ev ? o.ev.title : '').replace(/\{diger\}/g, o.d || '').replace(/\{sehir\}/g, ch.city || '');
      return { parts: BOT.reply(qm.rule, vars, botRecent(qm.rule.id)).map(fill), ask: { t, ...(o.ev ? { ev: o.ev.id } : {}), ...(o.d ? { d: o.d } : {}), ...(o.tok ? { tok: o.tok } : {}) } };
    }
    /* 💡 kendi isteği (BOT_WANT): en az 8 mesaj arayla, şans %6 + İsteklilik×%3 (+%5 Dominant). Dominant %60 / Switch ya da Çok Yüksek %30 /
     * Submissive %0 / diğerleri %10 sormadan yapar (olay ya da mekan kartı hemen); yoksa sorar. Döner: baloncuklar ya da null */
    function wantNow(ch, force, doIt) {
      const w = willOf(ch, th), lv = domLv(ch), n = list.length;
      if (!force && (n - (th.wantAt == null ? -99 : th.wantAt) < 8 || Math.random() >= .06 + w * .03 + (lv === 'dom' ? .05 : 0) + ((((ch || {}).lf || {}).grow || {}).cesur >= 60 ? .03 : 0))) return null;
      const low = s => String(s || '').toLocaleLowerCase('tr'), all = allEvents();
      const drunk = list.slice(-12).some(m => { const e = m.ev && all.find(x => x.id === m.ev); return !!e && low(catOfEv(e).label) === 'drinks'; });
      // 🦄 süren fantezi (sevişirken / hemen sonra) · 🌍 memleket · 🎭 kişilik (WANT_FX / WANT_REG / WANT_PER)
      const sx = sexPhase(), fr = sx && fantRecent(), fx = fr ? fantKey(fr) : '', reg = regKeyOf(ch);
      const pers = (ch.traits || []).filter(t => WANT_PER[t]), per = pers.length ? WANT_PER[pickOne(pers)] : null;
      // ❤️ sevdiği olaylar (🚫 hariç): fantezi olanlar ayrı; olmayanlar faza göre (sevişirken pozisyon · değilse ön sevişme, İsteklilik Yüksek+ ise pozisyon da)
      const fav = feelEvents(ch.likes || []).filter(e => !(ch.denies || []).includes(e.id));
      const cats = sx === 'sexnow' ? SEX_CATS : w >= 3 || sx ? ['foreplay', ...SEX_CATS] : ['foreplay'];
      const liked = fav.filter(e => !isFant(e) && cats.includes(low(catOfEv(e).label)) && e !== posNow()), likedFx = fav.filter(isFant);
      // 🙋 merak: bu sohbette henüz sorulmamış boyut / dayanıklılık (normal sohbette ❤️ Aşk ≥ 20 ya da İsteklilik Yüksek+)
      const merak = (lesWith(ch) ? [] : ['boyut', 'dayan']).filter(t => !(th.merak || {})[t] && (sx || w >= 3 || relV(ch, 'aşk') >= 20));
      // 🤱 sütü dolu (🍼 Süt ≥ 80 ya da hamile ve ≥ 50): emzirme isteği; Süt ≥ 90 ise çoğu zaman o
      const sut = relV(ch, 'süt'), milk = sut >= 80 || (!!(ch.fields || {}).hamile && sut >= 50);
      const ctx = { sx, w, naked: dressState(ch, (th.undress || {})[ch.id]) === 'çıplak', drunk, fx, liked: liked.length, likedFx: likedFx.length, dom: lv === 'dom', merak: merak.length, milk,
        friend: knowsOf(ch).length, grp: !!group };
      const ks = Object.keys(BOT_WANT).filter(x => BOT_WANT[x].ok(ctx));
      const k = typeof force === 'string' ? force : milk && sut >= 90 && ks.includes('emzir') && Math.random() < .6 ? 'emzir' : pickOne([...ks, ...ks.filter(x => per && (per.like || []).includes(x)), ...(milk ? ['emzir'] : [])]), wt = k && BOT_WANT[k];
      if (!wt) return null;
      // 🙋 merak: kural soruları ("=sor =boyut|dayan"; cevabı senin 🍆 / ⏱️ değerine bakar)
      if (wt.rule) {
        const t = pickOne(merak), R = Stories.BOT_RULES || { rules: [] };
        const only = { ...R, rules: (R.rules || []).filter(r => (r.when || []).includes('=sor') && (r.when || []).includes('=' + t)) };
        const qm = only.rules.length && BOT.best(only, `sor ${t}`, ch);
        if (!qm || qm.fallback) return null;
        th.wantAt = n; th.merak = { ...(th.merak || {}), [t]: 1 }; th.botAsk = { t };
        return BOT.reply(qm.rule, { sen: hitapOf(ch), ben: ch.name.split(' ')[0] }, botRecent(qm.rule.id));
      }
      const fL = (WANT_FX[fx] || {})[k], pL = per && per[k], rL = (WANT_REG[reg] || {})[k];
      // cümle: fantezi %70 → kişilik %50 → memleket %50 → genel (i: 0 soru, 1 kendisi yapınca)
      const line = (i, base) => fL && Math.random() < .7 ? fL[i] : pL && Math.random() < .5 ? pL[i] : rL && Math.random() < .5 ? rL[i] : pickOne(base);
      let ev = null, pl = null, frd = null;
      // 🍷 içki: memleketinin içkisi önce (%70)
      if (k === 'grup') { frd = pickOne(knowsOf(ch)); if (!frd) return null; }
      else if (wt.ev) { ev = (k === 'icki' && reg && WANT_REG[reg] && Math.random() < .7 && pickByTitles(WANT_REG[reg].ev, ch)) || pickByTitles(wt.ev, ch); if (!ev) return null; }
      else if (wt.pick) { ev = wt.pick === 'liked' ? pickOne(liked) : wt.pick === 'fant' ? pickOne(likedFx) : wt.pick === 'nurse' ? nursePick(ch) : otherPosition(ch); if (!ev) return null; }
      else {
        const cur = ((lastScene() || {}).scene || {}).place, h = new Date().getHours(), sexy = w >= 3 || !!ctx.sx;
        const pool = allPlaces().filter(p => p.id !== cur && inHours(p.hours, h) && (!sexy || (p.lv || 0) >= 3));
        const p = pickOf(pool.length ? pool : allPlaces().filter(p => p.id !== cur));
        if (!p) return null;
        pl = { place: p.id, icon: p.icon, name: p.name, hint: pickOf(p.hints) };
      }
      th.wantAt = n;
      const fill = s => { s = String(s || '').replace(/\{olay\}/g, ev ? ev.title : '').replace(/\{fr\}/g, frd ? frd.name.split(' ')[0] : ''); return pl ? s.replace(/\{pl\}/g, pl.name).replace(/\{ic\}/g, pl.icon) : s; };
      // sormadan yapma: Dominance + kişilik (per.do; Submissive hep sorar) · 👑 pozisyonu Dominant %85 kendisi değiştirir
      const doP = k === 'grup' ? 0 : doIt ? 1 : k === 'poz' ? .85 : lv === 'sub' ? 0 : Math.max(0, (lv === 'dom' ? .6 : lv === 'switch' || w >= 4 ? .3 : .1) + ((per && per.do) || 0));
      if (Math.random() >= doP) {
        th.botAsk = ev ? { t: 'istek', w: k, ev: ev.id } : frd ? { t: 'istek', w: k, fr: frd.id } : { t: 'istek', w: k, pl };
        return [fill(line(0, wt.ask))];
      }
      const say = [fill(line(1, wt.do))];
      snap('İstek');
      if (ev) { eventMessages(ev); const ds = (th.dressSay || {})[ch.id]; if (ds) { delete th.dressSay[ch.id]; if (ds.t) say.push(ds.t); } }
      else list.push(sceneMsg(pl));
      clockTick(); save(); draw(); refreshList();
      return say;
    }
    // "beğenmedim" → şu ankinden farklı bir pozisyon: önce ❤️ sevdikleri, yoksa aynı / yakın kategoriden rastgele (💔 ve 🚫 atlanır)
    function otherPosition(ch) {
      const low = s => String(s || '').toLocaleLowerCase('tr'), cur = posNow();
      const ok = e => e !== cur && SEX_CATS.includes(low(catOfEv(e).label)) && !((ch || {}).dislikes || []).includes(e.id) && !((ch || {}).denies || []).includes(e.id);
      const liked = feelEvents((ch || {}).likes || []).filter(ok);
      if (liked.length) return pickOne(liked);
      const same = cur && allEvents().filter(e => ok(e) && e.cat === cur.cat);
      return same && same.length ? pickOne(same) : pickOne(allEvents().filter(ok)) || null;
    }
    // 🛡️ korunma durumu kelimesi (korkondom · korpullout · korhap · korsabah · koricine · kordikkat)
    function korToken(ch) {
      // 🙏 ısrara razı olduysa bu tur "içime"
      if (th.izinVerdi) return 'koricine';
      const p = protOf(ch);
      return p.condom ? 'korkondom' : p.pullout ? 'korpullout' : p.pill ? 'korhap' : p.morning ? 'korsabah' : p.nothing ? 'koricine' : 'kordikkat';
    }
    // adlarıyla verilen olaylardan biri: 🚫 izin vermediği atlanır, ❤️ sevdiği öne çıkar
    function pickByTitles(titles, ch) {
      if (!(titles || []).length) return null;
      const low = s => String(s || '').toLocaleLowerCase('tr'), all = allEvents();
      // 👩‍❤️‍👩👗 lezbiyen / kıyafet kapısı (pregBlock) tutmayan olay seçilmez (ör. taytı yokken Leggings Scissor)
      const evs = titles.map(t => all.find(e => low(e.title) === low(t))).filter(Boolean).filter(e => !((ch || {}).denies || []).includes(e.id) && !(ch && pregBlock(ch, e)));
      const fav = evs.filter(e => ((ch || {}).likes || []).includes(e.id));
      return (fav.length ? pickOne(fav) : evs.length ? pickOne(evs) : null);
    }
    // 🎭 son Mode ile yakın zamandaki fantezilerin tonu cevaba eklenir (FLAVOR)
    function flavorParts(parts) {
      if (!parts.length) return;
      const all = allEvents(), low = s => String(s || '').toLocaleLowerCase('tr').trim(), msgs = list.filter(m => m.from !== 'sys');
      // olay en son kaç mesaj önce oldu (hiç olmadıysa Infinity)
      const ago = id => { for (let i = msgs.length - 1; i >= 0; i--) if (msgs[i].ev === id) return msgs.length - 1 - i; return Infinity; };
      const lt = all.map(e => low(e.title)), md = all.map(e => low(catOfEv(e).label) === 'mode');
      const hits = FLAVOR.map(f => {
        const evs = all.filter((e, i) => f.mode ? md[i] && lt[i] === f.key : lt[i].startsWith(f.key));
        return { f, a: Math.min(Infinity, ...evs.map(e => ago(e.id))) };
      }).filter(h => h.a !== Infinity);
      // Mode'lardan ve fantezilerden sadece en sonuncusu geçerli (fantezi başkası gelene kadar sürer)
      const lastMode = hits.filter(h => h.f.mode).sort((x, y) => x.a - y.a)[0];
      const fr = fantRecent(), lastFant = fr && hits.find(h => !h.f.mode && low(fr.title).startsWith(h.f.key));
      hits.filter(h => h === lastFant || h === lastMode).forEach(({ f }) => {
        if (Math.random() > (f.p || .5)) return;
        // cevap zaten aynı sözle başlıyorsa (ör. "Şşş…") ön ek eklenmez
        const p = f.pre && pickOne(f.pre), w = p && p.trim().split(/[\s,…]/)[0];
        if (p && !parts[0].startsWith(w)) parts[0] = p + parts[0];
        if (f.add) parts[parts.length - 1] += pickOne(f.add);
      });
    }
    // 🛡️ karakterin korunma izinleri (✅ listesi) ve şu an takılı bir kondom var mı (olmuş, henüz harcanmamış)
    function protOf(ch) {
      const all = allEvents(), low = s => String(s || '').toLocaleLowerCase('tr').trim(), byT = t => all.find(e => low(e.title) === t);
      const ok = t => { const e = byT(t); return !!e && ((ch || {}).allows || []).includes(e.id); };
      const done = condCtx(chatCharIds()).done, on = t => { const e = byT(t); return !!e && done.has(e.id); };
      return { condom: on('condom') || on('tight condom'), pullout: ok('pull-out method'), pill: ok('control pill'), morning: ok('morning-after pill'), nothing: ok('nothing') };
    }
    /* önce: önden pozisyonda Zevk ≥ 50 ise karakterin korunmasına göre (korkondom · korpullout "dışarı boşal" · korhap "hap alırım" ·
     * korsabah · koricine · kordikkat "sakın içime"); sonra sırayla: zevkyuksek · onugeliyor (onun Uyarılma ≥ 60) · cumcok ·
     * onyorgun (bu sohbette 3+ orgazm) · cumdolu · sutdolu (hamile, Süt ≥ 70) · onazgin (Şehvet ≥ 80) · cumbos · zevkorta · ilişki · hamile.
     * 💞 ilişki (karakterin Aşk / Güven / Samimiyet / Kıskançlık): kiskanc · askyuksek · guvendusuk · askorta · samimi · guvenyuksek.
     * talk: normal sohbet mesajı (olay / komut değil) → ilişki durumu en önde */
    function botState(ch, talk) {
      const low = s => String(s || '').toLocaleLowerCase('tr').trim();
      const v = l => { const p = allParams().find(x => x.who === 'me' && low(x.label) === l); return p ? paramVal(S().user, p) : null; };
      const cv0 = l => { const p = ch && allParams().find(x => x.who !== 'me' && low(x.label) === l); return p ? paramVal(ch, p) : null; };
      const ask = cv0('aşk'), guv = cv0('güven'), sam = cv0('samimiyet'), kis = cv0('kıskançlık');
      // 🍷 sarhoşluk (🍷 Drinks olayları artırır, su / kahve düşürür): 30 çakırkeyif · 60 sarhoş · 85 zil zurna; sohbette de sevişirken de yarı yarıya
      const sar = cv0('sarhoşluk');
      if (sar != null && sar >= 30 && Math.random() < .5) return 'sarhos' + (sar >= 85 ? 3 : sar >= 60 ? 2 : 1);
      const rel = kis != null && kis >= 60 ? 'kiskanc' : ask != null && ask >= 70 ? 'askyuksek' : guv != null && guv <= 15 ? 'guvendusuk'
        : ask != null && ask >= 40 ? 'askorta' : sam != null && sam >= 60 ? 'samimi' : guv != null && guv >= 70 ? 'guvenyuksek' : '';
      // 🕰️ sohbet saati: gece (22–04) · sabah (05–10) · akşam (18–21); sevişirken 01–05 arası "uykum geldi"
      const hr = clockOn() ? Math.floor((((clockNow() % 1440) + 1440) % 1440) / 60) : -1;
      const tm = hr < 0 ? '' : hr >= 22 || hr <= 4 ? 'saatgece' : hr <= 10 ? 'saatsabah' : hr >= 18 ? 'saataksam' : '';
      // 🔥 sohbette isteğine göre (🌿 Gerçekçi Mod): "=istekyoksoz" · "=istekdusuksoz" · "=istekyuksoz" · "=istekcoksoz"
      if (talk && ch && !group && realOn() && Math.random() < .2) { const k = ['istekyoksoz', 'istekdusuksoz', '', 'istekyuksoz', 'istekcoksoz'][willOf(ch, th)]; if (k) return k; }
      if (talk && rel) return rel;
      if (talk && tm) return tm;
      const z = v('zevk'), cum = v('cum'), n = v('cumming sayısı');
      const pos = posNow(), vaj = pos && (pos.tags || []).some(t => low(t) === 'vajinal');
      // 🩸 riskli günde önden pozisyonda (hap ya da kondom yoksa) bazen uyarır
      if (ch && vaj && z != null && z >= 30 && !(ch.fields || {}).hamile && cyclePhase(ch) === 'riskli' && Math.random() < .35) { const p = protOf(ch); if (!p.pill && !p.condom) return 'riskligun'; }
      // 🛡️ önden pozisyonda korunmasına göre: içine istemeyen (Pull-Out, sabah hapı, korunmasız) Zevk 30 / 55 / 75'te giderek ısrarcı ("korpullout1…3")
      if (ch && z != null && vaj && !(ch.fields || {}).hamile) {
        const k = korToken(ch);
        if (['korpullout', 'korsabah', 'kordikkat'].includes(k) && z >= 30) return k + (z >= 75 ? 3 : z >= 55 ? 2 : 1);
        if (z >= 50) return k;
      }
      // 😣 acı
      const aci = cv0('acı');
      if (aci != null && aci >= 60) return 'acili';
      // 💗 onun değerleri (👤 karakter parametreleri) ve bu sohbetteki orgazm sayısı
      const cv = l => { const p = ch && allParams().find(x => x.who !== 'me' && low(x.label) === l); return p ? paramVal(ch, p) : null; };
      const ua = cv('uyarılma'), sh = cv('şehvet'), sut = cv('süt'), preg = ch && (ch.fields || {}).hamile;
      const org = allEvents().find(e => low(e.title) === 'orgazm'), orgN = org ? list.filter(m => m.ev === org.id).length : 0;
      // 🥴 Zevk = boşalma isteği · 💦 Cum = ne kadar boşalabileceği (miktar); ikisi birlikte: "gelmek üzeresin ve çok dolusun"
      if (z != null && z >= 70) return cum != null && cum >= 80 && Math.random() < .5 ? 'zevkdolu' : cum != null && cum <= 20 && Math.random() < .5 ? 'zevkbos' : 'zevkyuksek';
      if (ua != null && ua >= 60) return 'onugeliyor';
      if (n != null && n >= 3) return 'cumcok';
      if (orgN >= 3) return 'onyorgun';
      // Cum dolu sadece miktarı söyler; Zevk ortadayken çoğu zaman isteği (zevkorta) öne çıkar
      if (cum != null && cum >= 80 && z != null && z >= 20 && (z < 40 || Math.random() < .35)) return 'cumdolu';
      if (preg && sut != null && sut >= 70) return 'sutdolu';
      if (sh != null && sh >= 80) return 'onazgin';
      if (cum != null && cum <= 20) return 'cumbos';
      if (z != null && z >= 40) return 'zevkorta';
      if (aci != null && aci >= 30 && Math.random() < .5) return 'aciorta';
      // 😩 sevişirken bazen inleyen, destekleyen bir baloncuk ("ahhh harikasın", "devam et…")
      if (sexPhase() === 'sexnow' && Math.random() < .4) return 'destek';
      if (hr >= 1 && hr <= 5) return 'saatgecesex';
      if (rel) return rel;
      // 🤰 hamilelikte üç aya göre (bazen genel hamile cevapları)
      if (preg) { const w = pregWeek(ch); return Math.random() < .3 ? 'hamile' : w >= 27 ? 'hamile3' : w >= 13 ? 'hamile2' : 'hamile1'; }
      if (talk && ch && cyclePhase(ch) === 'regl' && Math.random() < .3) return 'regl';
      return '';
    }
    // 👯 grupta mesajda adı geçen üye (ilk ad, kelime başı; "Ayşe'ye" de olur) → id; ikisi de geçiyorsa ya da hiçbiri yoksa ''
    function grpAddressee(text) {
      const n = BOT.norm(text), hit = members().filter(k => k && k !== GHOST && k.name && n.includes(' ' + BOT.norm(k.name.split(' ')[0]).trim()));
      return hit.length === 1 ? hit[0].id : '';
    }
    // events: olaya cevap (sadece olay kuralı tutarsa; yedek cevap verilmez, uyarı çıkmaz)
    function botReply(userMsg, opts = {}) {
      clearTimeout(botTimer);
      const old = $('#botTyping');
      if (old) old.remove();
      const typedText = userMsg.text;
      if (!opts.events) userMsg = { ...userMsg, text: BOT.fromEn(typedText) };   // 🌐 İngilizce mesaj: kurallar Türkçe okur, saklanan mesaj değişmez
      if (sessGate(userMsg, opts)) return;
      if (realGate(userMsg, opts)) return;
      // 💬 site görüşmesi (SITE_CHAT[k].say): siteye özel cevap varsa bot kuralları yerine o
      const siteSc = !opts.events && !group && th.site && !th.site.done && SITE_CHAT[th.site.k];
      const siteHers = siteSc && siteSc.say(c, th, userMsg.text, siteApi);
      if (siteHers) { save(); siteLines(siteHers); drawSite(); return; }
      // 📸 foto isteği / sürpriz: komut ve kurallardan önce; önce mesajı, sonra metin fotoğraf
      const phD = !opts.events && !group && !siteSc && phDetect(typedText);
      if (phD && (phD.why === 'ask' || phD.why === 'surprise')) { const r = phTurn(c, th, phD, list.length, !!sexPhase()); if (r) { save(); phSay(r); return; } }
      // 👗 "şunu giy": belirli parçayı giyer (kurallardan önce)
      const wc = !opts.events && !group && !siteSc && c !== GHOST && wearCmd(c, typedText);
      if (wc) { wearSay(wc); return; }
      const rules0 = Stories.BOT_RULES || { rules: [] };
      // 👯 grup komutları (r_gc_*) tek kişilik sohbette yok
      const rules = group ? rules0 : { ...rules0, rules: (rules0.rules || []).filter(r => !String(r.id).startsWith('r_gc_')) };
      // Grupta kuralı en iyi eşleşen üye cevap verir (eşitlikte rastgele)
      // ❔ karakter bir soru sorduysa ve bu mesaj "evet / hayır" ise önce o sorunun cevap kuralları ("=cevap" + konu)
      // 🔁 teyit sorusuna onay ("evet", "doğru", "onu dedim"…): asıl mesaj o kural tutmuş gibi baştan işlenir (komut, emir, durum hepsi); "hayır" → netleştirme
      const pend0 = !opts.events && th.botAsk, tyn = pend0 && pend0.t === 'teyit' ? teyitYn(userMsg.text) : '';
      const teyitOk = tyn === 'evet' ? pend0 : null;
      if (teyitOk && teyitOk.txt) userMsg = { ...userMsg, text: teyitOk.txt };
      let pend = teyitOk ? null : pend0, yn = !pend ? '' : pend.t === 'teyit' ? tyn : yesNo(userMsg.text) || ynLead(userMsg.text);
      // 🤝 "evet ama önce duş alalım": "ama …" kısmı şart, cevabın sonuna onay baloncuğu (akLine "askcvp sart evet|hayir")
      const sart = pend && yn && pend.t !== 'teyit' && !group ? askSart(userMsg.text) : '';
      // 💭 iki seçenekli fikir ("Banyo mu, yatak mı?"): seçilen seçenek evet sayılır
      const ip = !opts.events && ideaPick(pend, userMsg.text);
      if (ip) { pend = ip; yn = 'evet'; }
      if (!opts.events) th.botAsk = null;
      // 🧠 senin mesajından öğrendikleri (ad, sevdiklerin, şehir…): her üye kendi hafızasına yazar; yeni bir şeyse "not ettim" cümlesi
      const memAck = {};
      let lfForce = '';
      if (!opts.events) (group ? members() : [c]).forEach(k => {
        if (!k || k === GHOST) return;
        const a = learnFacts(k, userMsg.text), h = !group ? lfHear(k, userMsg.text) : null;
        if (h && h.force) lfForce = h.t; else if (a || h) memAck[k.id] = a || h.t;
      });
      // 🌱 açık sorusuna (derin soru, ikilem, gündem, plan) ya da teklifine (gündelik olay, lakap) cevabın: kendi tepkisi, kural aranmaz
      if (!opts.events && !group && c && c !== GHOST && pend && /^lf/.test(pend.t)) {
        const lr = lfAnswer(c, pend, userMsg.text, yn);
        if (lr) {
          if (lfForce) lr.parts.unshift(lfForce);
          if (lr.ev) { snap('Olay'); eventMessages(lr.ev); clockTick(); const ls = lfEvSay(c, lr.ev.id); if (ls) lr.parts.push(ls); }
          if (lr.ask) th.botAsk = lr.ask;
          save(); draw(); refreshList(); lfSay(lr.parts.filter(Boolean));
          return;
        }
      }
      // 🤔 sorusuna kısa kararsız cevap ("belki", "bilmem") ya da "sen?" → kendi tepkisi ("askcvp belki|sen"), soru bir kez daha açık kalır (pend.again)
      const ak = !opts.events && !group && c && c !== GHOST && pend && !yn && !ip && !pend.again && !pend.opts && pend.t !== 'teyit' && !/^lf/.test(pend.t) ? askRead(userMsg.text) : '';
      const akp = ak && akLine(c, `askcvp ${ak}`, { sen: hitapOf(c), ben: c.name.split(' ')[0] });
      if (akp && akp.length) {
        if (lfForce) akp.unshift(lfForce);
        th.botAsk = { ...pend, again: 1 };
        save(); draw(); refreshList(); lfSay(akp);
        return;
      }
      // ❓ "neden?" az önceki cevabına: son cevabın kural id'si + metni (th.whyCtx) "=nedencvp" kurallarına (r_why_*) gider; üst üste 3. "neden" → r_why_tekrar
      const why = !opts.events && th.whyCtx && WHY_RE.test(BOT.norm(userMsg.text).trim()) ? th.whyCtx : null;
      // 🔀 grupta "diğerine / öbürüne / ötekine geç", "sıra sende / onda": hedef öbür kız olur
      const swapTo = group && !opts.events && !yn && SWAP_RE.test(BOT.norm(userMsg.text)) ? ((members().find(k => k && k !== GHOST && k.id !== (grpTarget() || {}).id)) || {}).id || '' : '';
      if (!opts.events) th.whyN = why ? (th.whyN || 0) + 1 : 0;
      // ❤️ / 💔 olayı seviyor / sevmiyorsa önce "=sever" / "=sevmez" içeren kurallar (yoksa normal kurallar)
      const moodBest = ch => {
        if (teyitOk) {
          const r = (rules.rules || []).find(x => x.id === teyitOk.rid);
          if (r && BOT.fits(r, ch)) return { rule: r, score: BOT.score(r), fallback: false };
        }
        if (swapTo && ch.id === swapTo) {
          const only = { ...rules, rules: (rules.rules || []).filter(r => (r.when || []).includes('=grupgecis')) };
          const m = only.rules.length && BOT.best(only, 'grupgecis', ch);
          if (m && !m.fallback) return m;
        }
        // 🛡️ korunma olayında genel olay cevabı yerine sadece izne göre tepki (izin verdiği / vermediği / nötr)
        if (opts.events && /^izin_/.test(opts.state || '')) return { rule: { id: '_durum', reply: [] }, score: 0, fallback: false };
        // 🦄 fantezi / rol sürerken ("… fant fxkedi …") önce o fantezinin kuralları: genel pozisyon / boşalma metinlerinin önüne geçer
        if (opts.events && / fant fx\w+/.test(userMsg.text) && opts.mood === 'sevmez') {
          // 💔 sevmediği olay: önce fanteziye özel "=sevmez" kuralı; yoksa aşağıdaki genel 💔 cevap (neşeli fantezi cevabı gelmez)
          const only = { ...rules, rules: (rules.rules || []).filter(r => (r.when || []).includes('=sevmez') && (r.when || []).includes('=fant')) };
          const m = only.rules.length && BOT.best(only, `${userMsg.text} sevmez`, ch);
          if (m && !m.fallback) return m;
        } else if (opts.events && / fant fx\w+/.test(userMsg.text)) {
          // 🥚 pozisyon / boşalma easter egg'i (r_fe_* + "=evt"): bulunmadıysa hep, bulunduysa %25
          const eggs = { ...rules, rules: (rules.rules || []).filter(r => String(r.id).startsWith('r_fe_') && (r.when || []).includes('=evt')) };
          const em = eggs.rules.length && BOT.best(eggs, userMsg.text, ch);
          if (em && !em.fallback && (!fantEggOpen(em.rule) || Math.random() < .25)) return em;
          const only = { ...rules, rules: (rules.rules || []).filter(r => (r.when || []).includes('=fant')) };
          const m = only.rules.length && BOT.best(only, userMsg.text, ch);
          if (m && !m.fallback) return m;
        }
        // 🔁 teyit sorusuna "hayır" → netleştirme (evet yukarıda: teyitOk)
        if (yn === 'hayir' && pend.t === 'teyit') return { rule: { id: '_teyityok', reply: TEYIT_NO }, score: 0, fallback: false };
        if (yn) {
          const only = { ...rules, rules: (rules.rules || []).filter(r => (r.when || []).includes('=cevap') && (r.when || []).includes('=' + pend.t)) };
          const m = only.rules.length && BOT.best(only, `cevap ${pend.t} ${yn} ${korToken(ch)}${pend.fx ? ' ' + pend.fx : ''}${pend.ks ? ' ' + pend.ks : ''}${pend.tok ? ' ' + pend.tok : ''}`, ch);
          if (m && !m.fallback) return m;
        }
        if (why) {
          const only = { ...rules, rules: (rules.rules || []).filter(r => (r.when || []).includes('=nedencvp')) };
          const m = only.rules.length && BOT.best(only, th.whyN >= 3 ? 'nedencvp tekrarneden' : `nedencvp ${why.id} ${why.t}`, ch);
          if (m && !m.fallback) return m;
        }
        // 🔥😤 başkasıyla seks anlatınca ("Ayşe ile çok iyi seviştik", "Selin beni çok iyi boşalttı"): kıskançsa "=kiskancsex", değilse "=digersex" (+ =sxbosal|sxoral|sxsevis)
        const osx = !opts.events && otherSexMention(userMsg.text, ch);
        if (osx) {
          const k = jealousOf(ch) ? 'kiskancsex' : 'digersex';
          const only = { ...rules, rules: (rules.rules || []).filter(r => (r.when || []).includes('=' + k)) };
          const m = only.rules.length && BOT.best(only, `${k} ${osx.act}`, ch);
          if (m && !m.fallback) return { ...m, other: osx.name, otherSex: k };
        }
        // 😤 başka bir kızdan / karakterden bahsedince kıskanç karakter alınır ("=kiskanc" kuralları, {diger} = anılan ad)
        const other = !opts.events && otherMention(userMsg.text, ch);
        if (other && jealousOf(ch)) {
          const only = { ...rules, rules: (rules.rules || []).filter(r => (r.when || []).includes('=kiskanc')) };
          const m = only.rules.length && BOT.best(only, 'kiskanc', ch);
          if (m && !m.fallback) return { ...m, other };
        }
        // ❓ olay sorusu: 🚫 / 💔 / ❤️ listesine göre cevap, olay başlamaz
        const eq = !opts.events && !th.rp && evqOf(typedText, ch);   // yazılan hâli: bot-en "blowjob"u komut kelimesine çevirir
        if (eq) {
          const only = { ...rules, rules: (rules.rules || []).filter(r => (r.when || []).includes('=' + eq.s)) };
          const m = only.rules.length && BOT.best(only, `evq ${eq.s}`, ch);
          if (m && !m.fallback) return { ...m, evq: eq.title, evqFav: eq.fav };
        }
        // 🎯 olayın kendi cevap havuzu varsa (r_ev_/r_pc_/r_cm_/r_dl_/r_dr_: pozisyon, boşalma, boyut, içki) genel ❤️/💔 ve kişilik cevapları onu çoğu zaman ezmesin
        const ownEv = opts.events ? BOT.best(rules, userMsg.text, ch, false) : null;
        const specific = !!(ownEv && !ownEv.fallback && /^r_(ev|pc|cm|dl|dr)_/.test(ownEv.rule.id) && !(ownEv.rule.when || []).includes('=fant'));
        if (opts.mood && !(specific && Math.random() < .65)) {
          const only = { ...rules, rules: (rules.rules || []).filter(r => (r.when || []).includes('=' + opts.mood)) };
          const m = only.rules.length && BOT.best(only, `${userMsg.text} ${opts.mood}`, ch);
          if (m && !m.fallback) return m;
        }
        // 🙏 izin sorusu ("içine / götüne boşalabilir miyim?"): =sexnow / =sexsonra kurallarından önce r_hz_bosal*
        if (!opts.events && CUM_ASK_RE.test(evbFold(userMsg.text))) {
          const f = fantRecent(), fk = f && `=${fantKey(f)}`;
          const only = { ...rules, rules: (rules.rules || []).filter(r => /^r_hz_bosal/.test(r.id) && (r.when || []).every(t => !/^=fx\w+$/.test(t) || t === fk)) };
          const m = only.rules.length && BOT.best(only, `${userMsg.text}${f ? ` fant ${fantKey(f)}` : ''}`, ch, false);
          if (m && !m.fallback) return m;
        }
        // 🔥 sevişirken ("ahh harikasın", "devam et", "ben de inliyorum") önce "=sexnow", az önce biri bitirdiyse "=sexsonra" kuralları
        const sx = !opts.events && sexPhase();
        if (sx) {
          const only = { ...rules, rules: (rules.rules || []).filter(r => (r.when || []).includes('=' + sx)) };
          const m = only.rules.length && BOT.best(only, `${userMsg.text} ${sx}`, ch, true);
          if (m && !m.fallback) return m;
        }
        // 🎭 kişiliği varsa yarı yarıya önce kişilik kuralları (r_pk_*: sevişme, ısınma, boşalma, onun orgazmı)
        // kendi cevabı zaten kişiliğe göre değişen olaylar (🍼 Breastfeeding) hariç
        const own = ownEv || BOT.best(rules, userMsg.text, ch, false);
        // 🔥 azgın sözler ("çok azdım", "çok seksisin", "seni sikmek istiyorum", "içine boşalmak istiyorum"): r_hz_* kuralları;
        // süren fantezi varsa ona özel olanlar ("… fant fxkedi"), yoksa kişiliğe göre. Daha özel bir kural (ör. göğüs iltifatı, ısrar) tutarsa o kalır
        if (!opts.events) {
          // 🦄 fantezi sürerken ona özel soru-cevaplar (r_fq_*) ve easter egg'ler (r_fe_*) de burada yarışır
          // başka fantezinin anahtarını (=fx…) taşıyan kurallar yarışmaz: gevşek eşleşme (bir kelime eksik) =fxkedi'yi atlayıp Rahibe'de Cat Girl cevabı veriyordu
          const f = fantRecent(), fk = f && `=${fantKey(f)}`;
          const only = { ...rules, rules: (rules.rules || []).filter(r => /^r_(hz|fq|fe)_/.test(r.id) && (r.when || []).every(t => !/^=fx\w+$/.test(t) || t === fk)) };
          // 🎭 Role-play'de rol kuralları gevşek de tutar ve puan farkına bakmadan kazanır
          // gevşek eşleşme sadece en az 2 içerik kelimesi olan kurallarda: ["kaç yaş", =fant, =fx…] gibi kurallarda eksik kelime içeriğin kendisi olur, her soruyu yakalardı
          const strict = only.rules.length && BOT.best(only, `${userMsg.text}${f ? ` fant ${fantKey(f)}` : ''}`, ch, false);
          const lm = th.rp && (!strict || strict.fallback) && BOT.best(only, `${userMsg.text}${f ? ` fant ${fantKey(f)}` : ''}`, ch, true);
          const m = lm && !lm.fallback && (lm.rule.when || []).filter(t => !/^=(fant|fx\w+)$/.test(t)).length >= 2 ? lm : strict;
          if (m && !m.fallback && th.rp && f && (m.rule.when || []).includes('=' + fantKey(f))) return m;
          if (m && !m.fallback && (!own || own.fallback || own.score < m.score ||/^r_(cmp(_(?!bd)|$)|cmd_gir$|q2_bosal$|q2_azgin$)/.test(own.rule.id))) return m;
        }
        if (!th.rp && Math.random() < (specific ? .2 : .5) && !(own && PK_OWN.has(own.rule.id))) {
          const only = { ...rules, rules: (rules.rules || []).filter(r => String(r.id).startsWith('r_pk_') && !(r.when || []).includes('=durum')) };
          const m = only.rules.length && BOT.best(only, userMsg.text, ch, !opts.events);
          if (m && !m.fallback && !m.loose) return m;
        }
        // 🔓 senin mesajında gevşek eşleşme: sırası farklı ya da bir kelimesi eksik kurallar da tutar (daha düşük puanla)
        if (opts.events) return BOT.best(rules, userMsg.text, ch, false);
        const fk = fantRecent() ? `=${fantKey(fantRecent())}` : '';
        const pool = { ...rules, rules: (rules.rules || []).filter(r => (r.when || []).every(t => !/^=fx\w+$/.test(t) || t === fk)) };
        const fm = BOT.best(pool, userMsg.text, ch, true);
        // 🔁 yönlendirici: hiçbir kural tutmadıysa yazım / ek / Türkçe harf farkıyla en yakın kural (BOT.near).
        // ≥ 0.75 sessizce o kural · 0.45–0.75 teyit sorusu (grupta yok) · altı yedek cevap
        if (fm && fm.fallback) {
          const nr = BOT.near(pool, `${userMsg.text}${sx ? ' ' + sx : ''}`, ch, nearSkip);
          if (nr && nr.sim >= .75) return { rule: nr.rule, score: BOT.score(nr.rule), fallback: false, near: nr };
          if (nr && nr.sim >= .45 && !group) {
            const w = String(nr.rule.name || '').split(' · ')[0].toLocaleLowerCase('tr') || nr.typo.slice(0, 2).join(' ');
            if (w) return { rule: { id: '_teyit', reply: TEYIT_ASK.map(x => x.replace('{w}', w)) }, score: 0, fallback: false, near: nr, teyit: nr.rule.id };
          }
        }
        return fm;
      };
      let cands = (group ? members() : [c]).map(ch => ({ ch, m: moodBest(ch) })).filter(x => x.m && !(opts.events && x.m.fallback));
      // olayın kendi kuralı yoksa ama bir durumu varsa (ör. 🛡️ Pull-Out'a izin, 🚪 ilk giriş) sadece durum baloncuğu gelir
      // 👑 Femdom olaylarının kuralı olmasa da kendi cevabı var (domEvPool)
      // 👗 soyunma / giyinme olayının kuralı yok: cevap wearPart'taki parça cümlesi (th.dressSay)
      if (!cands.length && opts.events && (opts.state || domEvPool(group ? byId(chatCharIds()[0]) : c, opts.olay) || Object.keys(th.dressSay || {}).length
        || allEvents().some(x => x.title === opts.olay && SPOT_SAY[x.id]))) cands = [{ ch: group ? byId(chatCharIds()[0]) : c, m: { rule: { id: '_durum', reply: [] }, score: 0, fallback: false } }];
      if (!cands.length) { if (!opts.events) notify('🤖 Bu karakter için uygun kural yok (Ben → 💾 Veri → 🤖 Bot editörü)', '🤖'); return; }
      const topScore = Math.max(...cands.map(x => x.m.score + (x.m.fallback ? 0 : 1000)));
      let win = cands.filter(x => x.m.score + (x.m.fallback ? 0 : 1000) === topScore);
      // 👯 grupta hitap: mesajda bir üyenin adı geçiyorsa ("Ayşe sen domal") o cevap verir; komut isimsizse ("domal") son konuşan kız
      // 🎯 olay cevabını önce hedef kız verir (öbürü extra'da)
      if (group && opts.events && !isTrioEv(allEvents().find(e => e.title === opts.olay))) { const tg = grpTarget(), own = tg && cands.find(x => x.ch.id === tg.id); if (own) win = [own]; }
      // 🔀 "diğerine geç": hedef öbür kıza geçer, şu anki pozisyon onunla sürer, cevabı o verir ("=grupgecis" kuralları)
      const named = group && !opts.events && !yn && !swapTo ? grpAddressee(userMsg.text) : '';
      if (swapTo) { const own = cands.find(x => x.ch.id === swapTo); if (own) win = [own]; }
      // adı geçen kız yedek cevapta bile cevap verir (ona hitap edildi)
      // 👯 adıyla emir ("Lucie domal"): kazanan cevabı komut değilse (ör. sevişirken =sexnow cevabı) komut kuralları ayrıca aranır, varsa o kazanır
      else if (named) {
        const own = cands.find(x => x.ch.id === named);
        const isCmd = x => x && !x.m.fallback && !!CMD_EV[cmdKey(x.m.rule.id)];
        if (own && !isCmd(own)) {
          const only = { ...rules, rules: (rules.rules || []).filter(r => CMD_EV[cmdKey(r.id)]) };
          const cm = only.rules.length && BOT.best(only, userMsg.text, own.ch, true);
          win = [cm && !cm.fallback ? { ch: own.ch, m: cm } : own];
        } else if (own) win = [own];
      }
      else if (group && !opts.events && !yn) {
        const cmdLike = x => /^r_(cmd|c2|c3|gc|israr)_/.test(String(x.m.rule.id)) || !!CMD_EV[cmdKey(x.m.rule.id)];
        const lastHer = (list.slice().reverse().find(x => x.from === 'her' && x.who) || {}).who;
        const pick = win.some(cmdLike) && !grupKomut(userMsg.text) ? lastHer : null;
        const own = pick && cands.find(x => x.ch.id === pick && !x.m.fallback);
        if (own) win = [own];
      }
      const { ch, m } = win[Math.floor(Math.random() * win.length)];
      // 🥚 fantezi easter egg'i bulundu: 🦄 Fantezi Kitabı'nda açılır
      if (String(m.rule.id).startsWith('r_fe_')) fantEggFound(m.rule);
      // 📭 yedek cevaba düşen mesaj: Bot deneyindeki eksik cevap raporuna
      if (m.fallback && !opts.events && !yn) botMiss(typedText, ch);
      // 🔁 yönlendirilen / teyit sorulan mesaj da rapora (en yakın kural + benzerlik); teyit → evet / hayır beklenir
      if (m.near) botMiss(typedText, ch, m.near);
      if (m.teyit) th.botAsk = { t: 'teyit', rid: m.teyit, txt: userMsg.text };
      // 🙏 izin dışı ısrar: kaçıncı ısrar; razı olursa bu tur içine istiyormuş gibi (uyarı yok, boşalınca kızmaz)
      const kor0 = ch ? korToken(ch) : '';
      if (String(m.rule.id).startsWith('r_israr')) {
        th.israr = (th.israr || 0) + 1;
        const n = th.israr, a = relV(ch, 'aşk');
        if ((kor0 === 'korpullout' && n >= 3 && a >= 70) || (kor0 === 'korsabah' && n >= 2) || (kor0 === 'kordikkat' && n >= 3 && a >= 80)) th.izinVerdi = true;
      }
      // 🗣️ komut kuralı (ör. "dön" → Doggy): olay hemen olur, cevap ardından gelir
      let cmdAdded = null;
      const ask = yn && BOT_ASK[pend.t], ansList = ask && ask[yn === 'evet' ? 'yes' : 'no'];
      // 📔 sözler: sohbet / takip sorusuna cevabın (olay sonradan olursa tutuldu ya da "hani hayır demiştin?")
      if (yn && pend && !group) anSoz(ch, pend.t, yn, pend.ev ? (allEvents().find(e => e.id === pend.ev) || {}).title : '');
      const ansEv = ansList === '@pos' ? posNow() : ansList === '@other' ? otherPosition(ch) : ansList === '@harder' ? harderMode(ch)
        : ansList === '@ask' ? allEvents().find(e => e.id === pend.ev && !(ch.denies || []).includes(e.id)) || null : ask && pickByTitles(ansList, ch);
      // 👗 "Üstümdekileri çıkarayım mı?" → evet: hepsi bu sohbette çıkar (çorap hariç)
      if (yn === 'evet' && pend.t === 'kiyafet') { const und = th.undress = th.undress || {}; und[ch.id] = { ...(und[ch.id] || {}), ust: 1, alt: 1, ic: 1 }; }
      // 💡 "{yer} gidelim mi?" → evet: mekan kartı
      if (yn === 'evet' && pend.t === 'istek' && pend.pl) { snap('Mekan değişti'); list.push(sceneMsg(pend.pl)); save(); draw(); refreshList(); }
      // 📋 mini plana evet: mekân kartı + ⚡ plan şeridi (sıradaki adım: sahnenin açılışı)
      if (yn === 'evet' && pend.w === 'plan' && actDef(pend.plan)) { th.plan = { act: pend.plan, pl: pend.pl.place, name: pend.pl.name, icon: pend.pl.icon }; save(); drawQuick(); }
      // 👑 emrin ("dön", "soyun", "şunu iç"…): Dominant çoğu zaman kafa tutar, olay olmaz; "şunu iç" 🍷 Drinks'ten bir içki olur
      const ordK = !opts.events && !yn ? domOrder(userMsg.text, m.rule.id) : '', defy = !!ordK && domLv(ch) === 'dom' && Math.random() < .55;
      const drink = ordK === 'ic' && !defy ? pickByTitles(allEvents().filter(e => String(catOfEv(e).label).toLocaleLowerCase('tr') === 'drinks').map(e => e.title), ch) : null;
      const dPos = !opts.events && !yn && domLv(ch) === 'dom' && sexPhase() === 'sexnow' && DOM_CUM_RE.test(evbFold(userMsg.text)) && Math.random() < .45 ? posNow() : null;
      const deny = dPos && pickByTitles(['forward', 'backward'].includes(String(catOfEv(dPos).label).toLocaleLowerCase('tr')) ? ['Orgasm Denial'] : ['Death Grip'], ch);
      // 💥 sevişirken "boşalmak istiyorum / geliyorum": %50 modu bir kademe sertleştirip seni bitirmeye çalışır (engellemediyse)
      const hardEv = !opts.events && !yn && !deny && !ordK && !ansEv && sexPhase() === 'sexnow' && CUM_WANT_RE.test(evbFold(userMsg.text)) && Math.random() < .5 ? harderMode(ch) : null;
      // ▶️ "Devam et / bir daha": mevcut olay tekrarlanır
      const contEv = !opts.events && !yn && !ordK && !deny && !ansEv ? repeatEv(userMsg.text) : null;
      const cmdEv = !opts.events && !defy && (deny || ansEv || contEv || cmdEvent(m.rule.id, ch) || drink || hardEv || (swapTo ? posNow() : null));
      // 🎯 grupta emir / geçiş: olay kime uygulanacaksa o hedef olur (değişince 🔀 notu); adıyla verilen emirde hep o kız (olay olmasa da)
      if (group && (swapTo || cmdEv || (named && ordK))) setTarget(swapTo || named || ch.id);
      // 🔥 isteksiz karakter (🌿 Gerçekçi Mod · İstemiyor / Düşük): özel soruya soğuk cevap ("=durum =isteksoruyok|isteksorudusuk"), ısrar ve cinsel mesaja tersleme ("=istektersyok|istektersdusuk"; Düşük %50)
      if (!cmdEv && !opts.events && !yn && !group && realOn() && willOf(ch, th) < 2) {
        const wv = willOf(ch, th), rid = String(m.rule.id), wq = QPRIVATE.some(p => rid.startsWith(p)) || /^r_q2_(azgin|son|yer)/.test(rid);
        if (wq || (WILL_PUSH.test(rid) && (wv === 0 || Math.random() < .5))) {
          sessSay(stLine(ch, `istek${wq ? 'soru' : 'ters'}${wv ? 'dusuk' : 'yok'}`, [wq ? 'Bunu konuşmak istemiyorum 😒' : 'Yapma, istemiyorum 😒'], fxNow()));
          return;
        }
      }
      if (cmdEv) {
        const n0 = list.length;
        snap('Komut');
        eventMessages(cmdEv);
        clockTick();
        save(); draw(); refreshList();
        cmdAdded = list.slice(n0);
        opts = { ...opts, olay: cmdEv.title };
      }
      // {sen} ilişkiye göre hitap (adın · canım · aşkım)
      const vars = { sen: hitapOf(ch), ben: ch.name.split(' ')[0] };
      let parts = m.rule.id === '_durum' ? [] : BOT.reply(m.rule, vars, botRecent(m.rule.id));
      const p0 = parts.slice();
      // 🫂 DeepHugging: derin mesajlar açıkken olay cevabının ilk cümlesi %45 kalıptan
      if (opts.events && opts.olay && th.dhOn && !group && parts.length && Math.random() < .45) {
        const dE = allEvents().find(x => x.title === opts.olay), dh = dE && !isLesEv(dE) ? dhGen('her', dE, ch, { hug: th.hugMode, sen: vars.sen, pos: posNow() }) : '';
        if (dh) parts[0] = dh;
      }
      // 💬 yedek cevap cümleleri (teklif / istek gelirse atılır)
      const fbTxt = new Set(m.fallback ? parts : []);
      // 💡 kendi isteğine "hayır" → %60 hemen başka bir teklif (döngü)
      const wantMore = yn === 'hayir' && pend && pend.t === 'istek' && Math.random() < .6;
      // 💭 fikrine "hayır" → hemen başka bir fikir (ideaOffer, zorla)
      const ideaMore = yn === 'hayir' && pend && pend.idea;
      // 👑 emre itaat / kafa tutma; kuralı yoksa (ör. "şunu iç") cevap tamamen buradan. Kafa tutarsa %60 karşı emir verir
      const lv = domLv(ch);
      if (ordK && lv) {
        if (defy) parts = [pickOne(domDefyPool(ordK))];
        else if (m.fallback) parts = [pickOne(domSayPool(lv, ordK))];
        else if (Math.random() < (lv === 'sub' ? .6 : lv === 'dom' ? .5 : .3)) parts.unshift(pickOne(domSayPool(lv, ordK)));
      }
      // 👑 onun emrine evet / hayır
      if (yn && pend && /^emir_/.test(pend.t)) parts = [pickOne(domAnsPool(ch, pend.t, yn))];
      // 🏆 "Ondan daha iyi miyim?" cevabı
      if (yn && pend && pend.t === 'rvsor' && ch) { const ra = rvAnswer(ch, pend, yn); if (ra) parts = [ra]; }
      // 💡 kendi isteğine evet / hayır
      if (yn && pend && pend.t === 'istek' && BOT_WANT[pend.w]) parts = [pickOne(BOT_WANT[pend.w][yn === 'evet' ? 'yes' : 'no'])];
      // 👯 "{arkadaşı} da gelsin mi?" → evet: ikisiyle grup sohbeti açılır, birazdan oraya geçilir
      const grFr = yn && pend && pend.t === 'istek' && pend.w === 'grup' && byId(pend.fr);
      if (grFr) {
        parts = parts.map(p => p.replace(/\{fr\}/g, grFr.name.split(' ')[0]));
        if (yn === 'evet') {
          const g = knowGroup(ch, grFr), here = location.hash;
          list.push({ id: Store.uid(), from: 'sys', text: `👯 ${grFr.name.split(' ')[0]} da geliyor · grup sohbeti açıldı: “${g.title}”`, ts: Date.now() });
          notify(`👯 ${g.title} grubu açıldı`, '👯');
          setTimeout(() => { if (location.hash === here) location.hash = `#/chat/${g.id}`; }, 3500);
        }
      }
      // 👑 Femdom olayı (kuralı yoksa ya da hep ardından); boşalmanı engellediyse cevap sadece onun havuzundan
      if (deny) parts = [pickOne(domEvPool(ch, deny.title))];
      const dEv = opts.events && domEvPool(ch, opts.olay);
      if (dEv) parts.push(pickOne(dEv));
      // ☕ gündelik olay: cevap r_ev_dl_* kuralından; life.js EV cümlesi %50 ikinci baloncuk (kural tutmazsa tek cevap). Gelişim eşiği cümlesi hep eklenir
      const lfGr = opts.events && !group && ((ch || {}).lf || {}).evGrow, lfE = opts.events && !group && opts.ev0 ? lfEvSay(ch, opts.ev0) : '';
      if (lfE) parts = m.fallback ? [lfE] : [...parts.slice(0, 2), ...(Math.random() < .5 || lfGr ? [lfE] : [])];
      if (hardEv && cmdEv === hardEv) parts.push(pickOne(HARD_SAY));
      if (m.evq) parts = parts.map(p => p.replace(/\{olay\}/g, m.evq));
      // 💬 sohbet sorusuna cevapta {diger} (sorulan arkadaş) · {sehir} · {olay} (hatıra)
      if (yn && pend) { const pe = pend.ev && allEvents().find(e => e.id === pend.ev); parts = parts.map(p => p.replace(/\{diger\}/g, pend.d || '').replace(/\{sehir\}/g, ch.city || '').replace(/\{olay\}/g, pe ? pe.title : '{olay}')); }
      // 💭 senin sohbet soruların (r_q9_*): {olay} bu sohbetten bir olay (yoksa o cümle yerine HAFIZA_NONE) · {diger} 👭 tanıdığı kız
      if (/^r_q9_/.test(m.rule.id)) {
        const pe = pastEv(ch), fr = knowsOf(ch)[0];
        parts = parts.map(p => /\{olay\}/.test(p) && !pe ? pickOne(HAFIZA_NONE) : p.replace(/\{olay\}/g, pe ? pe.title : '').replace(/\{diger\}/g, fr ? fr.name.split(' ')[0] : 'bir arkadaşım').replace(/\{sehir\}/g, ch.city || ''));
        // 📔 hatıra sorusunda %40 defterden bir anı daha (ilk öpüşme, en çok yapılan…)
        const al = /^r_q9_hafiza/.test(m.rule.id) && Math.random() < .4 && anLine(ch);
        if (al) parts.push(al);
      }
      // 🍑 pozisyon grubu sorusunda en sevdiği pozisyon
      if (m.evqFav && Math.random() < .7) parts.push(pickOne(['En çok {f} 😈', 'Özellikle {f}… 🥵', '{f} en sevdiğim 😏']).replace('{f}', m.evqFav));
      // 😤 kıskançlık: anılan ad cevaba girer, 😤 Kıskançlık +6 (başkasıyla seks: kıskançsa +10, değilse +4)
      if (m.other) {
        parts = parts.map(p => p.replace(/\{diger\}/g, capTr(m.other)));
        const kp = allParams().find(x => x.who !== 'me' && String(x.label).toLocaleLowerCase('tr') === 'kıskançlık');
        if (kp) applyOutcome({ text: '', effects: [{ p: 'p:' + kp.id, d: m.otherSex === 'kiskancsex' ? 10 : m.otherSex ? 4 : 6 }] }, [ch.id]);
        // 👭 anılan kız onun tanıdığıysa: ek tepki + 😤 Kıskançlık +4
        const fo = !group && knowsOf(ch).find(o => o.name.split(' ')[0].toLocaleLowerCase('tr') === String(m.other).toLocaleLowerCase('tr'));
        if (fo) { parts.push(pickOne(KNOW_NAME).replace(/\{d\}/g, fo.name.split(' ')[0])); kisBump(ch, 4); }
      }
      // 👭 arkadaşının seninle seviştiğini öğrenir (tekli sohbet, her sevişme bir kez)
      if (!group && !yn && ch) { const kj = knowJealous(ch); if (kj) parts.unshift(kj); }
      // 🌳 akrabasının seninle seviştiğini öğrenir · ❤️ Aşk 70+ iken bir kez ailesinden biri katılır
      if (!group && !yn && ch) {
        const fj = famTalk(ch, userMsg.text); if (fj) parts.unshift(fj);
        // 🏆 Rekabet 2+ akrabası varsa bazen "Ondan daha iyi miyim?" · 📒 Choise sözünü hatırlatır
        const rq = !fj && !opts.events && !pend && rvAsk(ch);
        if (rq) { parts.push(rq.line); th.botAsk = { t: 'rvsor', o: rq.o }; }
        const cr = !opts.events && chRemind(ch); if (cr) parts.push(cr);
        const fi = !opts.events && famIntro(ch);
        if (fi) { parts.push(fi.line); list.push({ id: Store.uid(), from: 'sys', text: fi.note, ts: nowTs() + 5 }); }
      }
      // 👭 ikili sohbette arkadaşıyla seviştiyse sana bir kez anlatır ("sen yokken X ile…")
      if (!group && !yn && ch && !opts.events && Math.random() < .6) { const dt = duoTell(ch); if (dt) parts.push(dt); }
      // 💍 kocasıyla sohbette olanı (şüphe / hotwife raporu) sana bir kez anlatır
      if (!group && !yn && ch && !opts.events && Math.random() < .6) { const ht = husbTell(ch); if (ht) parts.push(ht); }
      // 👯 grupta {diger} = öbür üye (👯 komut / olay cevapları)
      if (group) { const o = members().find(k => k && k !== GHOST && k.id !== ch.id); if (o) parts = parts.map(p => p.replace(/\{diger\}/g, o.name.split(' ')[0])); }
      // 🧘 ana cevap (Sade mesajlar: bundan sonra eklenen baloncuklar "ek" sayılır, simpleParts)
      const mainSet = new Set(parts.filter(p => !fbTxt.has(p)));
      // 😤 kıskançlık sorusuna "evet" (başkası da…) → Kıskançlık +8 · "hayır" → ❤️ Aşk +3
      if (yn && pend.t === 'kiskansor') {
        const kp = allParams().find(x => x.who !== 'me' && String(x.label).toLocaleLowerCase('tr') === (yn === 'evet' ? 'kıskançlık' : 'aşk'));
        if (kp) applyOutcome({ text: '', effects: [{ p: 'p:' + kp.id, d: yn === 'evet' ? 8 : 3 }] }, [ch.id]);
      }
      // 🧠 yeni bir şey öğrendiyse "not ettim"
      if (memAck[ch.id] && Math.random() < .7) parts.push(memAck[ch.id]);
      // 🌱 kabalığa kırgın / özre affetme cümlesi (kabalığa kural zaten cevap verdiyse eklenmez)
      if (lfForce && (m.fallback || !(LF().EMO.kaba || []).includes(lfForce))) { parts = parts.filter(p => !fbTxt.has(p)); parts.unshift(lfForce); }
      // ❓ soruya cevap: 🤝 Güven ≤ 15 iken özel sorulara kaçamak cevap ("=durum =kacamak")
      const qid = String(m.rule.id), isQ = qid.startsWith('r_q');
      if (isQ) questAsk(qid, m.rule.name);
      const intimate = isQ && QPRIVATE.some(p => qid.startsWith(p)) && relV(ch, 'güven') <= 15;
      if (intimate) {
        const only = { ...rules, rules: (rules.rules || []).filter(r => (r.when || []).includes('=kacamak')) };
        const km = only.rules.length && BOT.best(only, 'durum kacamak', ch);
        if (km && !km.fallback) parts = BOT.reply(km.rule, vars, botRecent(km.rule.id));
      }
      // 🧠 aynı soruyu tekrar sorduysan ilk cevabını hatırlar: aynı cevap + "söylemiştim" (qRemember, c.qmem)
      const qr = isQ && !intimate && !group && !opts.events && ch !== GHOST ? qRemember(ch, qid, p0) : null;
      if (qr) parts = [...qr, ...parts.filter(x => !p0.includes(x))];
      // 👗 kıyafete göre (gömleğin düğmeleri, eteği sıyırmak, tangayı kenara çekmek…)
      const wl = wearPart(ch, opts, qid);
      if (wl) parts.push(wl);
      const al = accCmd(ch, qid, userMsg.text);
      if (al) parts.push(al);
      const jl = jobPart(ch, opts, userMsg.text, isQ);
      if (jl) parts.push(jl);
      const sl = sitePart(ch, opts, userMsg.text, isQ);
      if (sl) parts.push(sl);
      // 📊 durumuna göre bir baloncuk daha (ör. Zevk yüksekse "boşal, rahatla"): "=durum" + durum kelimesi.
      // Olaydan gelen durum (opts.state: hamile kaldı, geçiş, ilk kez…) opts.stateP olasılıkla (yoksa her zaman), tutmazsa
      // ya da yoksa senin / onun değerlerinden gelen durum çoğu zaman
      // 📱🦄 fantezi kesintisine cevap (js/data/fant-interrupts.js): o turda durum baloncuğunun yerine geçer
      if (opts.fint) parts.push(...BOT.reply({ reply: opts.fint }, vars, botRecent('r_fint')));
      let st = !opts.fint && opts.state && Math.random() < (opts.stateP == null ? 1 : opts.stateP) ? opts.state : '';
      const fromEvent = !!st;
      // sevişirken normal sohbet baloncukları (saat, ilişki) yerine sevişme durumları
      if (!st && !isQ && !m.teyit) st = botState(ch, !opts.events && !cmdEv && !sexPhase());
      // 🛡️ ısrarcı korunma uyarıları (seviye 2–3) her zaman gelir
      if (st && (fromEvent || /^kor\w+[23]$/.test(st) || Math.random() < .65)) {
        // 🎭 durumun kişilik varyantı (r_pk_*) çoğu zaman öne geçer, bazen genel cevap gelsin diye dışarıda kalır
        const pk = Math.random() < .7;
        // kuralı yoksa genel hâline düşer: "korpullout3" → "korpullout", "izin_red_hap" → "izin_red"
        const pickSt = s => [s, s.replace(/\d$/, ''), s.replace(/_[^_]+$/, '')].find(x => (rules.rules || []).some(r => (r.when || []).includes('=' + x))) || s;
        const st2 = pickSt(st), fx = fxNow();
        const only = { ...rules, rules: (rules.rules || []).filter(r => hasSt(r, st2) && fxOk(r, fx) &&(pk || !String(r.id).startsWith('r_pk_'))) };
        const sm = only.rules.length && BOT.best(only, `durum ${st2}${fx ? ' fant ' + fx : ''}`, ch);
        // 🤰 hamilelik sonucu (kaldı / korundu / riskli…) ilk baloncuk olur: ✂️ 3 baloncuk sınırı ve "Kısa yazar" onu kesmesin
        if (sm && !sm.fallback) parts[PREG_ST.test(st2) ? 'unshift' : 'push'](...BOT.reply(sm.rule, vars, botRecent(sm.rule.id)));
        // 🚫 izin vermediği olay: itiraz iki baloncuk
        if (sm && !sm.fallback && /^izinsiz_/.test(st2)) parts.push(...BOT.reply(sm.rule, vars, botRecent(sm.rule.id)));
      }
      // 🎂 pozisyon / boşalma / orgazm olaylarında çoğu zaman yaşa göre bir baloncuk daha ("=yas" + olay kelimeleri, traits "Yaş: …").
      // Olayın kendi cevap havuzu yerinde kalır; bu sadece ardına eklenir
      let agePushed = false;
      if (opts.events && BOT.ageTrait(ch.age) && Math.random() < .6) {
        const only = { ...rules, rules: (rules.rules || []).filter(r => (r.when || []).includes('=yas')) };
        const am = only.rules.length && BOT.best(only, `yas ${userMsg.text}`, ch);
        if (am && !am.fallback) { parts.push(...BOT.reply(am.rule, vars, botRecent(am.rule.id))); agePushed = true; }
      }
      // 🌍 memlekete göre bir baloncuk ("=memleket", traits "Memleket: …"): pozisyon / boşalma / orgazmda (yaş baloncuğu gelmediyse)
      // ve soru cevabında ("=soru" + karşı soru konusu: k_dar, k_buyuk…; kaçamak cevapta değil)
      if (BOT.originTrait && BOT.originTrait(ch.city) && (opts.events ? !agePushed && Math.random() < .5 : isQ && !intimate && Math.random() < .45)) {
        const t = !opts.events && (QCOUNTER.find(([p]) => qid.startsWith(p)) || [])[1];
        const only = (opts.events || t) && { ...rules, rules: (rules.rules || []).filter(r => (r.when || []).includes('=memleket') && (opts.events ? !(r.when || []).includes('=soru') : (r.when || []).includes('=' + t))) };
        const om = only && only.rules.length && BOT.best(only, opts.events ? `memleket ${userMsg.text}` : `memleket soru ${t}`, ch);
        if (om && !om.fallback) parts.push(...BOT.reply(om.rule, vars, botRecent(om.rule.id)));
      }
      // ⚖️ pozisyon / boşalma / orgazmda bazen kiloya göre bir baloncuk (Weight özelliği; bkz. weightLine)
      if (opts.events && traitVal(ch, 'Weight') && Math.random() < .35) {
        const orgasm = String(opts.olay || '').toLocaleLowerCase('tr') === 'orgazm', wp = posNow();
        const wl = (opts.climax || (wp && wp.title === opts.olay)) && weightLine(ch, wp, opts.climax && !orgasm, orgasm);
        if (wl) parts.push(wl);
      }
      // 📏 pozisyon / oral / boşalma / orgazmda bazen görünüşe göre bir baloncuk (Height, Body Type, saç, ten, ✨ Marks; bkz. looksLine)
      if (opts.events && Math.random() < .3) {
        const orgasm = String(opts.olay || '').toLocaleLowerCase('tr') === 'orgazm', lp = posNow(), le = allEvents().find(x => x.title === opts.olay);
        const sexy = opts.climax || (le && (isPosEv(le) || (le.tags || []).some(x => /oral|vajinal|anal/i.test(x)) || /blowjob|deepthroat|licking|cunnilingus/i.test(le.title)));
        const ll = sexy && looksLine(ch, opts.climax ? (orgasm ? null : lp) : lp && lp.title === opts.olay ? lp : le, opts.climax && !orgasm, orgasm);
        if (ll) parts.push(ll);
      }
      // 🍒🍑 sıkma / şaplakta bazen onun göğüs / kalça bedenine göre bir baloncuk (Boob / Butt Size; bkz. sizeLine)
      if (opts.events && !opts.climax && Math.random() < .5) {
        const sl = sizeLine(ch, allEvents().find(x => x.title === opts.olay));
        if (sl) parts.push(sl);
      }
      // ✂️ kısa saçlıysa "saçımı çek" cümleleri düşer
      if (lkShortHair(ch)) for (let i = parts.length - 1; i >= 0; i--) if (parts.length > 1 && typeof parts[i] === 'string' && /saçım(ı|dan) (çek|tut)/i.test(parts[i])) parts.splice(i, 1);
      // 🍆 pozisyon / oral / boşalmada bazen senin Dick Size'ına göre bir baloncuk (Ben → Profil; bkz. dickLine)
      if (opts.events && dickKind() && Math.random() < .5) {
        const dp = posNow(), oe = allEvents().find(x => x.title === opts.olay);
        const dl = dickLine(ch, opts.climax ? oe : dp && dp.title === opts.olay ? dp : oe, !!opts.climax && String(opts.olay || '').toLocaleLowerCase('tr') !== 'orgazm');
        if (dl) parts.push(dl);
      }
      // ⏱️ pozisyon / boşalmada bazen senin Dayanıklılık'ına göre bir baloncuk (Ben → Profil; bkz. staminaLine)
      if (opts.events && staminaKind() && Math.random() < .4) {
        const sp = posNow(), scum = !!opts.climax && String(opts.olay || '').toLocaleLowerCase('tr') !== 'orgazm';
        const szp = allParams().find(x => x.who === 'me' && String(x.label || '').toLocaleLowerCase('tr') === 'zevk');
        const sk = scum ? 'cum' : !opts.climax && sp && sp.title === opts.olay ? (szp && paramVal(S().user, szp) >= 60 ? 'near' : 'in') : '';
        const sl = sk && staminaLine(ch, sk);
        if (sl) parts.push(sl);
      }
      // 🌸 lezbiyen olayında bazen senin Tecrübe'ne göre, bitişte bazen ⏱️ Dayanıklılık'ına göre bir baloncuk
      if (opts.events && meFemale()) {
        const xe = allEvents().find(x => x.title === opts.olay);
        if (xe && isLesEv(xe)) {
          const xl = Math.random() < .4 && expLine(xe), xs = xe.cat === LES_FIN && !opts.climax && staminaKind() && Math.random() < .4 && staminaLine(ch, 'cum');
          if (xl) parts.push(xl);
          if (xs) parts.push(xs);
        }
      }
      // 📍 pozisyondayken bazen bulunduğun mekana göre bir baloncuk (PLACE_FLOW.say, {yer})
      if (opts.events && !opts.climax && Math.random() < .25) {
        const F = placeFx(fxNow()), pe = allEvents().find(x => x.title === opts.olay);
        const pl = F && Math.random() < .5 ? F.say : PLACE_FLOW.say[placeKey()] || (lastScene() ? PLACE_FLOW.say._ : null);
        if (pe && isPosEv(pe) && pl) parts.push(pickOne(pl));
      }
      // 👀 açık mekanda gerilim eşiği geçildiyse onun cümlesi en başa · 🤫 "şşş / sessiz ol": gerilim −30
      if (th.riskSay) { parts.unshift(th.riskSay); th.riskSay = null; }
      // 📳 vibratör kademesine göre onun cümlesi (th.vibSay, eventMessages)
      if (th.vibSay) { parts.unshift(th.vibSay); th.vibSay = null; }
      // 🎬 sahne anına göre onun cümlesi (th.actSay, actStep)
      if (th.actSay) { parts.unshift(th.actSay); th.actSay = null; }
      if (!opts.events && th.risk && th.risk.v > 0 && PLACE_FLOW.quiet.test(String(userMsg.text || '').toLocaleLowerCase('tr'))) {
        th.risk.v = Math.max(0, th.risk.v - 30);
        notify(`🤫 Gerilim ${th.risk.v}/100`, '🤫');
      }
      // 💥 senin boşalmanda bazen sohbetin moduna göre bir baloncuk ("=modcum" + mdnaz|mdtutku|…|mdvahsi; bkz. MODE_KEY_OF)
      const mck = opts.events && opts.climax && String(opts.olay || '').toLocaleLowerCase('tr') !== 'orgazm' && MODE_KEY_OF[String(th.mode || '').toLocaleLowerCase('tr')];
      if (mck && Math.random() < .45) {
        const only = { ...rules, rules: (rules.rules || []).filter(r => (r.when || []).includes('=modcum')) };
        const mm = only.rules.length && BOT.best(only, `modcum ${mck}`, ch);
        if (mm && !mm.fallback) parts.push(...BOT.reply(mm.rule, vars, botRecent(mm.rule.id)));
      }
      const ask0 = th.botAsk;
      // 🗺️ mekan önerisi (placeOffer): gerilim dolunca hep; bitişten sonra / gün dilimi değişince / aynı mekanda çok olayda bazen. Önerdiyse bu tur başka soru yok
      // 💭 yoksa onun fikri (ideaOffer): 🎉 sahne bittiğinde, bitişten sonra, bu mekânda 7+ olayda, hiç gidilmemiş mekân varsa
      if (!isQ && !cmdEv && !ordK && !why && !m.teyit && !ideaMore && (!yn || wantMore)) { const po = placeOffer(ch, opts) || ideaOffer(ch, opts); if (po) parts.push(...po); }
      // ❔ olaydan sonra bazen karakter bir soru sorar ("=sor" + konu); senin sonraki "evet / hayır"ın ona göre cevaplanır
      // boşalmadan sonra daha sık (%60): yeni pozisyon isteği
      if (opts.events && th.botAsk === ask0 && Math.random() < (opts.climax ? .6 : .3)) {
        // 😤 kıskanç karakter %25 senin Zevk / Cum / Cumming sayısı'na göre kıskançlık sorusu sorar ("=sor =kiskansor" + =ks…)
        const ks = !group && jealousOf(ch) && Math.random() < .25 ? ksSub(opts.climax) : '';
        const t = ks ? 'kiskansor' : askTopic(opts), fx = t === 'fsor' && fantRecent() ? fantKey(fantRecent()) : '';
        const only = t && { ...rules, rules: (rules.rules || []).filter(t === 'fsor' ? FSOR_Q : r => (r.when || []).includes('=sor') && (r.when || []).includes('=' + t)) };
        const qm = only && only.rules.length && BOT.best(only, t === 'fsor' ? `fsor ${fx}` : `sor ${t}${ks ? ' ' + ks : ''}`, ch);
        if (qm && !qm.fallback) { parts.push(...BOT.reply(qm.rule, vars, botRecent(qm.rule.id))); th.botAsk = fx ? { t, fx } : ks ? { t, ks } : { t }; }
      }
      // 🦄 fantezi sürerken sohbette yazdığına da bazen (%12) o fanteziye özel bir soru
      const fr = !opts.events && !isQ && !cmdEv && !yn && !group && !m.teyit && th.botAsk === ask0 && sexPhase() && fantRecent();
      if (fr && Math.random() < .12) {
        const fx = fantKey(fr), only = { ...rules, rules: (rules.rules || []).filter(FSOR_Q) };
        const qm = only.rules.length && BOT.best(only, `fsor ${fx}`, ch);
        if (qm && !qm.fallback) { parts.push(...BOT.reply(qm.rule, vars, botRecent(qm.rule.id))); th.botAsk = { t: 'fsor', fx }; }
      }
      // 💬 yedek cevaba düştüyse (hiçbir kural tutmadı) boşluk yerine hep teklif / istek: %50 kendi isteği (wantNow, zorla), yoksa soru (fbAsk: istekliliğine
      // ve ❤️ sevdiklerine göre), o da yoksa yine istek; biri geldiyse yedek cümle atılır
      // 🌱 %45 önce yaşayan karakter (lfFallback): zamanı gelen plan, gündem, derin soru, ikilem, yankı ("{kelime} mi?"), bağlam havuzu (tekrarsız); kırgınsa soğuk
      // 🧩 önce yedek besteci (ydCompose): art arda 1. yedekte mesajın niyetine / konusuna cevap, 2.'de konu yoksa netleştirme; 3.'den sonra aşağıdaki teklif akışı
      // 💬 onun sorusuna açık uçlu cevap (evet / hayır değil, kural tutmadı): "ycevap" ile cevabına döner, netleştirme sayılmaz
      const pendAns = !!(pend0 && !teyitOk && pend0.t !== 'teyit' && !yn && !/\?\s*$/.test(userMsg.text));
      if (!opts.events) th.fbN = m.fallback && !pendAns ? (th.fbN || 0) + 1 : 0;
      const yd = m.fallback && !opts.events && !yn && !cmdEv && !ordK && !group && !lfForce && th.botAsk === ask0 && ch !== GHOST && !sexPhase()
        ? ydCompose(ch, userMsg.text, vars, pendAns ? 1 : th.fbN, pendAns) : null;
      if (yd && yd.length) parts = [...parts.filter(p => !fbTxt.has(p)), ...yd];
      const lfb = !yd && m.fallback && !opts.events && !yn && !cmdEv && !ordK && !group && !lfForce && th.botAsk === ask0 && ch !== GHOST && Math.random() < .45
        ? lfFallback(ch, { sx: sexPhase(), night: (h => h >= 23 || h < 5)(Math.floor((((thMin(th) % 1440) + 1440) % 1440) / 60)), text: userMsg.text, vars, flirt: relV(ch, 'aşk') >= 60 }) : null;
      if (lfb && lfb.parts && lfb.parts.length) { parts = [...parts.filter(p => !fbTxt.has(p)), ...lfb.parts]; if (lfb.ask) th.botAsk = lfb.ask; }
      else if (!yd && m.fallback && !opts.events && !yn && !cmdEv && !ordK && !group && th.botAsk === ask0) {
        // 💭 %50 önce onun fikri (ideaOffer: mekân / sahne / olay, iki seçenek ya da mini plan)
        const so = Math.random() < .5 ? ideaOffer(ch, opts, true) : null;
        const wn = !so && Math.random() < .5 ? wantNow(ch, true) : null, fb = !so && !wn && fbAsk(ch, vars), alt = !so && !wn && !fb ? wantNow(ch, true) : null;
        const add = so || wn || (fb && fb.parts) || alt;
        if (add) { parts = [...parts.filter(p => !fbTxt.has(p)), ...add]; if (fb) th.botAsk = fb.ask; }
      }
      if (sart && !opts.events) { const sl = akLine(ch, `askcvp sart ${yn}`, vars, { sart }); if (sl) parts.push(...sl); }
      // 🔗 sorusuna cevap verdin: %45 takip sorusu (ASK_FOLLOW; ör. görüşelim mi → evet → "Ne giyeyim?"), arkadaş / saat / şehir bilgisi taşınır
      const fw = yn && pend && !opts.events && !group && th.botAsk === ask0 && (ASK_FOLLOW[pend.t] || {})[yn];
      if (fw && Math.random() < .45) {
        const only = { ...rules, rules: (rules.rules || []).filter(r => (r.when || []).includes('=sor') && (r.when || []).includes('=' + fw)) };
        const qm = only.rules.length && BOT.best(only, `sor ${fw}${pend.tok ? ' ' + pend.tok : ''}`, ch);
        if (qm && !qm.fallback) {
          parts.push(...BOT.reply(qm.rule, vars, botRecent(qm.rule.id)).map(p => p.replace(/\{diger\}/g, pend.d || '').replace(/\{sehir\}/g, ch.city || '')));
          th.botAsk = { t: fw, ...(pend.d ? { d: pend.d } : {}), ...(pend.tok ? { tok: pend.tok } : {}) };
        }
      }
      // ❓ soruya cevap verdiyse bazen karşı soru ("=sor" + k_konu); senin evet / hayır'ın dinlenir
      if (isQ && !intimate && Math.random() < .4) {
        const t = (QCOUNTER.find(([p]) => qid.startsWith(p)) || [, 'k_genel'])[1];
        const only = { ...rules, rules: (rules.rules || []).filter(r => (r.when || []).includes('=sor') && (r.when || []).includes('=' + t)) };
        const qm = only.rules.length && BOT.best(only, `sor ${t}`, ch);
        if (qm && !qm.fallback) { parts.push(...BOT.reply(qm.rule, vars, botRecent(qm.rule.id))); th.botAsk = { t }; }
      }
      // 🙋 normal sohbette bazen senin hakkında soru (boyutun, dayanıklılığın): %8, ❤️ Aşk ≥ 30, bu tur başka soru yoksa
      if (!opts.events && !isQ && !cmdEv && !yn && !group && !m.teyit && th.botAsk === ask0 && !sexPhase() && relV(ch, 'aşk') >= 30 && Math.random() < .1) {
        // 😤 kıskançsa %35 "Benden başka biriyle de yatıyor musun?" (ksSub: değerlerine göre) · 💬 yoksa %60 sohbet sorusu (chatAsk)
        const ks = jealousOf(ch) && Math.random() < .35 ? ksSub(false) : '';
        const ca = !ks && Math.random() < .6 ? chatAsk(ch, vars) : null;
        if (ca) { parts.push(...ca.parts); th.botAsk = ca.ask; }
        else {
          const t = ks ? 'kiskansor' : pickOne(lesWith(ch) ? ['lstecrube', 'gorus'] : ['boyut', 'dayan', 'gorus']);
          const only = { ...rules, rules: (rules.rules || []).filter(r => (r.when || []).includes('=sor') && (r.when || []).includes('=' + t)) };
          const qm = only.rules.length && BOT.best(only, `sor ${t}${ks ? ' ' + ks : ''}`, ch);
          if (qm && !qm.fallback) { parts.push(...BOT.reply(qm.rule, vars, botRecent(qm.rule.id))); th.botAsk = ks ? { t, ks } : { t }; }
        }
      }
      // 📔 kendiliğinden anma (anOffer): sevişmiyorken, en az 10 mesaj arayla; çelişki / doğum günü / yıldönümü varsa %60, yoksa %6 (söz ya da anı)
      if (!opts.events && !isQ && !cmdEv && !yn && !group && !m.teyit && th.botAsk === ask0 && !sexPhase() && ch !== GHOST && list.length - (th.anAt == null ? -99 : th.anAt) >= 10) {
        const A = anOf(ch), d = Math.floor((Date.now() - A.start) / 864e5), md = String((ch.memory || {}).dogum || '').toLocaleLowerCase('tr');
        const due = A.celiski || AN_YD.some(n => n <= d && !A.yd.includes(n)) || (md && md === new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' }).toLocaleLowerCase('tr') && A.bday !== new Date().getFullYear());
        if (Math.random() < (due ? .6 : .06)) { const l = anOffer(ch, th); if (l) { parts.push(l); th.anAt = list.length; } }
      }
      // 🌱 kendiliğinden (lfOffer): sevişmiyorken, en az 8 mesaj arayla; zamanı gelen plan / lakap / gündem varsa %50, yoksa %7 (gündem, söylenti, duygusal anı, derin soru, ikilem)
      if (!opts.events && !isQ && !cmdEv && !yn && !group && !m.teyit && !m.fallback && th.botAsk === ask0 && !sexPhase() && ch !== GHOST && th.anAt !== list.length
        && list.length - (th.lfAt == null ? -99 : th.lfAt) >= 8 && Math.random() < (lfDue(ch) ? .5 : .07)) {
        const lo = lfOffer(ch, vars);
        if (lo && lo.parts && lo.parts.length) { parts = [...parts.slice(0, 2), ...lo.parts]; if (lo.ask) th.botAsk = lo.ask; th.lfAt = list.length; }
      }
      // 💔 kırgınken cevabın başına bazen soğuk bir ek · 💞 mutluyken bazen mutlu ek
      const lmd = !opts.events && !group && ch !== GHOST && !lfForce ? lfMood(ch) : null;
      if (lmd && parts.length && Math.random() < .3) { const s = lfPick(ch, lmd.k === 'kirgin' ? LF().EMO.soguk : LF().EMO.mutlu); if (s && !parts.includes(s)) parts[lmd.k === 'kirgin' ? 'unshift' : 'push'](s); }
      // 👑 onun emri (bu tur başka soru sorulmadıysa): kafa tuttuysa %60, olaydan sonra Dominant %35 / Switch %15, sevişirken sohbette Dominant %20
      const dc = lv && lv !== 'sub' && !m.teyit && th.botAsk === ask0 ? (defy ? .6 : opts.events ? (lv === 'dom' ? .35 : .15) : lv === 'dom' && sexPhase() === 'sexnow' ? .2 : 0) : 0;
      if (dc && Math.random() < dc) {
        const lowC = s => String(s || '').toLocaleLowerCase('tr'), pz = posNow(), zp = allParams().find(x => x.who === 'me' && lowC(x.label) === 'zevk');
        const o = pickOne(domOrdersFor(ch, { cat: pz ? lowC(catOfEv(pz).label) : '', done: !!opts.climax, zevk: zp ? paramVal(S().user, zp) : 0 }));
        if (o) { parts.push(pickOne(o.say)); th.botAsk = { t: o.t }; }
      }
      // 🎲 Öngörülemezlik (🌿 Gerçekçi Mod, tek kişilik): %7 beklenen cevap yerine yarı yarıya sormadan kendisi bir olay başlatır (wantNow, doIt)
      // ya da kendi sorusu / konusuyla cevap verir (fbAsk); ikisi de karakterin kurallarından. İki öngörülemez tur arası en az 8 mesaj (th.ongoru)
      if (realOn() && !opts.events && !isQ && !cmdEv && !yn && !ordK && !why && !group && !th.rp && !m.fallback && !m.teyit && !m.near && th.botAsk === ask0
        && list.length - (th.ongoru == null ? -99 : th.ongoru) >= 8 && Math.random() < .07) {
        const wn = Math.random() < .5 ? wantNow(ch, true, true) : null, fb = !wn && fbAsk(ch, vars);
        const alt = wn || (fb && fb.parts);
        if (alt) { parts = alt; if (fb) th.botAsk = fb.ask; th.ongoru = list.length; }
      }
      // 💡 bu tur soru / emir yoksa bazen kendi isteği (içki, soyunma, mekan, öpüşme): sorar ya da kendisi yapar; son baloncuk(lar) olarak kalır
      if (!opts.events && !isQ && !cmdEv && (!yn || wantMore || ideaMore) && !ordK && !why && !group && !m.teyit && th.botAsk === ask0) {
        const wn = ideaMore ? ideaOffer(ch, opts, true) || wantNow(ch, true) : wantNow(ch, wantMore);
        if (wn) parts = [...parts.slice(0, 3 - wn.length), ...wn];
      }
      // 🍼 taşma (th.fullAt): 🍼 Süt ≥ 95 → önce emzirme ister; 6 mesaj içinde emzirilmezse (Süt hâlâ ≥ 95) Lactation – Overflow kendiliğinden
      if (!group && ch && ch !== GHOST) {
        if (relV(ch, 'süt') < 95) th.fullAt = null;
        else if (th.fullAt == null) {
          if (!opts.events && !isQ && !cmdEv && !why && th.botAsk === ask0) { const wn = wantNow(ch, 'emzir'); if (wn) { th.fullAt = list.length; parts = [...parts.slice(0, 3 - wn.length), ...wn]; } }
        } else if (list.length - th.fullAt >= 6) {
          const ov = allEvents().find(e => e.id === 'mvlf15over');
          th.fullAt = null;
          if (ov) { parts.push(pickOne(['Ahh… geç kaldın, taşıyor! 😣🍼', 'Söylemiştim… her yer süt oldu 🙈🍼', 'Dayanamadım, kendiliğinden fışkırıyor 😩🍼'])); eventMessages(ov); clockTick(); save(); draw(); refreshList(); }
        }
      }
      // 🔀 pozisyon geçişi: geçiş baloncuğu pozisyon cevabının önüne
      if (opts.trans) {
        const only = { ...rules, rules: (rules.rules || []).filter(r => (r.when || []).includes('=gecispoz')) };
        const tm = only.rules.length && BOT.best(only, opts.trans, ch);
        if (tm && !tm.fallback) parts.unshift(...BOT.reply(tm.rule, vars, botRecent(tm.rule.id)));
      }
      botRecent();
      // yer tutucular: {ö:Boob Size} {sever} {cevap:…} … (bu sohbetteki orgazm / boşalma sayılarıyla)
      const lowA = s => String(s || '').toLocaleLowerCase('tr'), allE = allEvents(), evOf = x => x.ev && allE.find(e => e.id === x.ev);
      // 🙏 izin dışı ısrar ("lütfen içine boşalayım"): bu turda kaçıncı ısrar ve korunma durumu {cevap:ısrar}'a gider
      const fctx = { kor: kor0, israr: th.israr || 0, olay: opts.olay, pos: posNow(), text: opts.events ? '' : userMsg.text, orgN: list.filter(x => lowA((evOf(x) || {}).title) === 'orgazm').length,
        cumN: list.filter(x => x.from === 'me' && ((evOf(x) || {}).tags || []).includes('boşalma')).length };
      // 🧘 Sade mesajlar: ana cevap + en fazla 1 ek (önce bu turun sorusu / emri, sonra öne konan önemli ek, yoksa %50 diğerlerinden biri)
      const simple = optOn('simple', simpleOn);
      if (simple && parts.length > 1) parts = simpleParts(parts, mainSet, th.botAsk !== ask0);
      if (!parts.length) return;
      parts.forEach((p, i) => { parts[i] = fillTraits(fillYer(p), ch, fctx); });
      if (!group) c3Tone(ch, parts); // 🎭 3.0 ruh hâline göre ton
      th.whyCtx = opts.events && /^izinsiz_/.test(opts.state || '') && th.ikna ? { id: 'ret' + th.ikna.k, t: '' } : { id: qid, t: parts.join(' ').slice(0, 300) };
      // 🎭 soru cevabında kişiliğe göre çerçeve (Utangaç "S-söylemem gerekiyor mu? 🙈 …", Kibirli "… kıskandın mı? 💅")
      // 🧘 cümle içi ekler (soru çerçevesi, hitap, canım, inleme, kişilik eki): Sade mesajlarda turda biri
      let inl = simple ? 1 : 9, sg = parts.join('\u0001');
      const used = () => { const s = parts.join('\u0001'); if (s !== sg) { inl--; sg = s; } };
      if (isQ && !intimate && Math.random() < .6) {
        const fr = (ch.traits || []).map(t => QFRAME[t]).filter(Boolean);
        const f = fr.length && pickOne(fr);
        if (f && f.pre) parts[0] = pickOne(f.pre) + parts[0];
        if (f && f.add) parts[0] += pickOne(f.add);
        used();
      }
      // 💞 senin "aşkım / bitanem / bebeğim…" hitabına kişiliğine ve vücuduna göre karşılık (petReply)
      if (inl > 0 && !group && ch !== GHOST && !opts.events && userMsg && !qid.startsWith('r_rude')) { petReply(parts, ch, userMsg.text, m.fallback, fctx, !!sexPhase(), simple); used(); }
      // 🎭 Mode / fantezi tonu (Cat Girl → miyav, Bondage → *ellerim bağlı* …), sonra kişilik ve yazım tarzı
      flavorParts(parts);
      sg = parts.join('\u0001');
      // 💕 canım / aşkım / bebeğim
      if (inl > 0 && !qid.startsWith('r_rude')) { petParts(parts, ch); used(); }
      // 😩 sevişirken ve hemen sonrasında bütün cevaplara bazen inleme / destek ("Ahhh… ", "… devam et 😩"); soru cevabı ve kırgın cevapta yok
      if (inl > 0 && !isQ && !qid.startsWith('r_rude')) { moanParts(parts, sexPhase()); used(); }
      // kabalığa kırgın cevapta ve soru cevabında (kişiliği çerçeve verdi) kişilik eki yok; yazım tarzı yine uygulanır
      const pctx = { phase: sexPhase(), recent: th.persRecent = th.persRecent || [] };
      personaParts(parts, ch, String(m.rule.id).startsWith('r_rude') || isQ || inl <= 0, pctx);
      // 🧘 kişilik eki ayrı baloncuk eklediyse yine 2 sınırı
      if (simple && parts.length > 2) parts = th.botAsk && th.botAsk !== ask0 ? [parts[0], parts[parts.length - 1]] : parts.slice(0, 2);
      // ✂️ bir turda en fazla 3 baloncuk; bu tur soru / emir geldiyse (th.botAsk) o son baloncuk olarak kalır
      if (parts.length > 3) parts = th.botAsk && th.botAsk !== ask0 ? [...parts.slice(0, 2), parts[parts.length - 1]] : parts.slice(0, 3);
      // 👯 grup seks: "ikiniz birden / sırayla / hanginiz" → diğer üyeler de birer baloncuk ("=grupkomut" + gk…);
      // sevişirken / bitişten sonra bazen bir üye daha araya girer ("=grupsx" + gs…, {diger} = cevap veren üye)
      const extra = [];
      // 📸 övgüye ya da yüksek Şehvet / Uyarılma'ya kendiliğinden metin fotoğraf (cevabından sonra)
      // 📸 gündemle değiştiyse (saç, estetik, piercing…) önce o değişimin fotoğrafı (lfChgPhoto)
      const lcp = !group && !opts.events && ch !== GHOST ? lfChgPhoto(ch, th, list.length) : null;
      if (lcp) extra.push({ ch, parts: [lcp.lead, lcp.tph.t], tph: lcp.tph });
      else if (!group && !opts.events && !yn) { const ph = phTurn(ch, th, phD && phD.why === 'praise' ? phD : null, list.length, !!sexPhase()); if (ph) extra.push({ ch, parts: [ph.lead, ph.tph.t], tph: ph.tph }); }
      if (group && !yn) {
        const others = members().filter(k => k && k !== GHOST && k.id !== ch.id), gk = !opts.events && (grupKomut(userMsg.text) || (String(m.rule.id).startsWith('r_gc_') ? 'gkbirden' : '')), sp = sexPhase();
        const line = (o, base, key, gm0) => {
          const only = !gm0 && { ...rules, rules: (rules.rules || []).filter(r => (r.when || []).includes('=' + base)) };
          const gm = gm0 || (only.rules.length && BOT.best(only, `${base} ${key}`, o));
          if (!gm || gm.fallback) return;
          const ps = BOT.reply(gm.rule, { sen: hitapOf(o), ben: o.name.split(' ')[0] }, botRecent(gm.rule.id)).slice(0, 2)
            .map(p => fillTraits(p.replace(/\{diger\}/g, ch.name.split(' ')[0]), o, fctx));
          personaParts(ps, o, false, pctx);
          if (key === 'gskiskanc') { const kp = allParams().find(x => x.who !== 'me' && String(x.label).toLocaleLowerCase('tr') === 'kıskançlık'); if (kp) applyOutcome({ text: '', effects: [{ p: 'p:' + kp.id, d: 3 }] }, [o.id]); }
          extra.push({ ch: o, parts: ps });
        };
        if (gk) others.slice(0, 2).forEach(o => line(o, 'grupkomut', gk));
        // 📜 olay olunca öbür kız her zaman cevap verir: 👯 üçlü olayda %55 olayın kendi kuralından (r_ev_*, ikisi de içinde),
        // hedefe olan olayda hep izleyen / eşlik eden ağzından (grupsx / gsolay): olay kuralı hedefin ağzından yazılı (ör. Condom "kondomlu da olsa hissediyorum")
        else if (others.length && (opts.events || (sp && Math.random() < (sp === 'sexsonra' ? .7 : .45)))) {
          const o = pickOne(others), zp = allParams().find(x => x.who === 'me' && String(x.label).toLocaleLowerCase('tr') === 'zevk'), z = zp ? paramVal(S().user, zp) : 0;
          const evm = opts.events && isTrioEv(allEvents().find(e => e.title === opts.olay)) && Math.random() < .55 ? BOT.best(rules, userMsg.text, o, false) : null;
          const key = opts.climax || sp === 'sexsonra' ? 'gscum' : !sp ? 'gsolay' : jealousOf(o) && Math.random() < .5 ? 'gskiskanc' : z >= 60 && Math.random() < .5 ? 'gsyaris' : pickOne(['gsizle', 'gsdestek']);
          line(o, 'grupsx', key, evm && !evm.fallback && /^r_(ev|pc|cm|dl|dr)_/.test(evm.rule.id) ? evm : null);
          if (!extra.length) line(o, 'grupsx', key);
        }
        // 👩‍❤️‍👩 iki Bisexual kız: bazen biri öbürüne lezbiyen olay yapar; yapanın cümlesi ME_EV_LINES, öbürü olayın =lezbiyen kuralından cevap verir
        const bis = members().filter(k => k && k !== GHOST && orientOf(k) === 'Bisexual');
        const bp = sp === 'sexnow' ? .35 : sp === 'sexsonra' ? .15 : .12;
        if (bis.length >= 2 && !gk && (th.biLesAt == null || list.length - th.biLesAt >= 8) && Math.random() < bp) {
          const a = pickOne(bis), b = bis.find(k => k.id !== a.id), aN = a.name.split(' ')[0], bN = b.name.split(' ')[0], ME = Stories.ME_EV_LINES || {};
          const cats = sp === 'sexsonra' ? ['lesbian after'] : sp === 'sexnow' ? ['lesbian foreplay', 'lesbian sex', 'lesbian finish'] : ['lesbian foreplay'];
          const le = pickOne(allEvents().filter(e => isLesEv(e) && !e.wear && cats.includes(lowTag(catOfEv(e).label)) && (ME[e.title] || []).length));
          if (le) {
            let ps = [];
            lesForce = true;
            try {
              const only = { ...rules, rules: (rules.rules || []).filter(r => (r.when || []).includes('=evt') && (r.when || []).includes('=lezbiyen')) };
              const lm = only.rules.length && BOT.best(only, `evt ${(le.tags || []).join(' ')} ${catOfEv(le).label || ''} ${le.title}`, b);
              if (lm && !lm.fallback) ps = BOT.reply(lm.rule, { sen: aN, ben: bN }, botRecent(lm.rule.id)).slice(0, 2).map(p => fillTraits(p, b, fctx));
            } finally { lesForce = false; }
            if (ps.length) {
              th.biLesAt = list.length;
              const aL = pickOne(ME[le.title]).replace(/\{o\}/g, bN).replace(/\{\w+\}/g, '').replace(/\s{2,}/g, ' ').trim();
              extra.push({ sys: `👩‍❤️‍👩 ${aN} → ${bN}: ${le.emojis || ''} ${le.title}` }, { ch: a, parts: [aL] }, { ch: b, parts: ps });
              const up = allParams().find(x => x.who !== 'me' && lowTag(x.label) === 'uyarılma');
              if (up) applyOutcome({ text: '', effects: [{ p: 'p:' + up.id, d: 5 }] }, [a.id, b.id]);
            }
          }
        }
      }
      const slow = ((ch.traits || []).includes('Geç cevap verir') ? 2.5 : 1) * c3TypeK(ch); // ⌨️ 3.0: kişiliğe göre hız
      // 👯 ardından diğer üyelerin baloncukları, en son finish
      const stepX = (k, i) => {
        const x = extra[k];
        if (!x) return finish();
        if (x.sys) { list.push({ id: Store.uid(), from: 'sys', text: x.sys, ts: Math.max(Date.now(), (list[list.length - 1] || {}).ts + 1 || 0) }); save(); draw(); return stepX(k + 1, 0); }
        if (i >= x.parts.length) return stepX(k + 1, 0);
        box.insertAdjacentHTML('beforeend', `<div class="msg her" id="botTyping">${avatar(x.ch, 36)}<div class="bubble"><span class="typing-dots"><i></i><i></i><i></i></span></div></div>`);
        box.scrollTop = box.scrollHeight;
        setStatus(`${x.ch.name} yazıyor…`, 'typing');
        botTimer = setTimeout(() => {
          const t = $('#botTyping');
          if (t) t.remove();
          const msg = { id: Store.uid(), from: 'her', ...(group ? { who: x.ch.id } : {}), text: x.parts[i], ...(x.tph && i === x.parts.length - 1 ? { tph: x.tph } : {}), ts: Math.max(Date.now(), (list[list.length - 1] || {}).ts + 1 || 0) };
          list.push(msg);
          applyAddons(msg);
          save(); draw(); refreshList(); drawHero(x.ch.id);
          playFx(box.querySelector(`[data-id="${msg.id}"]`), fxOf(msg));
          botTimer = setTimeout(() => stepX(k, i + 1), 350);
        }, Math.min(2600, 700 + x.parts[i].length * 35));
      };
      const step = i => {
        if (i >= parts.length) return stepX(0, 0);
        step1(i);
      };
      const finish = () => {
        lockInput(false);
        botOutcome(ch, m.rule); drawComposer();
        // komutun olayı bir bitiş getirdiyse ona da cevap
        const low = s => String(s || '').toLocaleLowerCase('tr');
        const climax = (cmdAdded || []).some(x => x.from === 'me' && x.ev && (ev => ev && (low(ev.title) === 'orgazm' || (ev.tags || []).some(t => low(t) === 'boşalma')))(allEvents().find(y => y.id === x.ev)));
        if (climax) botEventReply(cmdAdded); else autoScene();
      };
      const step1 = i => {
        box.insertAdjacentHTML('beforeend', `<div class="msg her" id="botTyping">${avatar(ch, 36)}<div class="bubble"><span class="typing-dots"><i></i><i></i><i></i></span></div></div>`);
        box.scrollTop = box.scrollHeight;
        setStatus(group ? `${ch.name} yazıyor…` : !i && Math.random() < .12 ? 'yazdı, sildi… yeniden yazıyor' : 'yazıyor…', 'typing'); // ⌨️ 3.0: bazen yazıp siler
        botTimer = setTimeout(() => {
          const t = $('#botTyping');
          if (t) t.remove();
          if (i === 0) snap('Bot cevabı');
          if (gest && gest.at === i) list.push({ id: Store.uid(), from: 'sys', text: gest.text, st: { k: 'gest' }, ts: Math.max(Date.now(), (list[list.length - 1] || {}).ts + 1 || 0) });
          const msg = { id: Store.uid(), from: 'her', text: parts[i], ts: Math.max(Date.now(), (list[list.length - 1] || {}).ts + 1 || 0) };
          if (group) msg.who = ch.id;
          if (i === 0) msg.bsc = { n: m.rule.name || m.rule.id, s: m.score, l: m.loose ? 1 : 0, f: m.fallback ? 1 : 0 };
          list.push(msg);
          applyAddons(msg);
          save();
          draw();
          refreshList();
          if (group) drawHero(ch.id);
          playFx(box.querySelector(`[data-id="${msg.id}"]`), fxOf(msg));
          botTimer = setTimeout(() => step(i + 1), 350);
        }, Math.min(2600, 700 + parts[i].length * 35) * slow);
      };
      // 📰 onun hareketi (stGest): soru / istekte son baloncuğun, övgü / kendiliğinden ilk baloncuğun önüne sys notu
      const gest = !opts.events && !group ? stGest(ch, m.rule, th.botAsk && th.botAsk !== ask0 ? th.botAsk : null) : null;
      if (gest && gest.at < 0) gest.at = parts.length - 1;
      // ⏳ o yazarken sen yazamazsın
      lockInput(true, ch.name.split(' ')[0]);
      botTimer = setTimeout(() => step(0), 500);
    }

    // 🎲 bot kuralının sonucu (Monia → Sebep-sonuç → 🤖): karakterden sonuç mesajı; ↪ sonraki olay ve ⚡ eşik olayları ardından gelir
    function botOutcome(ch, rule) {
      const outs = botOutsOf(rule.id);
      if (!outs.length) return;
      const ids = [ch.id], sc = { chars: ids };
      trPos = posNow(); trCh = c;
      const ctx = condCtx(ids), res = resolveOutcome(outs.map(x => ({ ...x, text: x.text ? evText({ text: x.text }, sc, true) : '' })), ctx);
      spendConds(outs, ctx);
      if (!res) return;
      const who = group ? { who: ch.id } : {}, ts = Math.max(Date.now(), ((list[list.length - 1] || {}).ts || 0) + 1), title = `🤖 ${rule.name || 'Bot'}`, chain = [];
      if (res.blocked) list.push({ id: Store.uid(), from: 'her', ...who, text: res.blocked.text || '🎲 Sonuç', oc: { pct: res.blocked.pct, blocked: res.blocked.why, ev: title }, ts });
      else {
        const out = res.out, r = applyOutcome(out, ids);
        if (r.text || r.changes.length || r.fired.length || res.fallback) list.push({ id: Store.uid(), from: 'her', ...who, text: r.text || '🎲 Sonuç',
          oc: { pct: out.pct, changes: r.changes, fired: r.fired.map(f => f.text), ev: title, ...(out.fert != null ? { fert: out.fert } : {}), ...(res.fallback ? { fallback: res.fallback } : {}) }, ts });
        const nx = out.next && allEvents().find(x => x.id === out.next);
        if (nx) chain.push(nx);
        r.fired.forEach(f => chain.push(f.ev));
      }
      chain.slice(0, 1).forEach(x => eventMessages(x, undefined, 1));
      save(); draw(); refreshList();
    }

    /* ---------- 📍 Mekan ve ipuçları (js/data/places.js): başta bir mekan kartı, sonra her HINT_EVERY mesajda bir ipucu ----------
     * Kart bir nottur (from: 'sys') + scene: { place, icon, name, kind: 'hint' = aynı yerde sıradaki an } */
    const HINT_EVERY = 8;
    const herFirst = () => (group ? members()[Math.floor(Math.random() * members().length)] || GHOST : c).name.split(' ')[0];
    const fillHint = s => String(s || '').replace(/\{o\}/g, herFirst());
    const inHours = (hr, h) => !hr || (hr[0] <= hr[1] ? h >= hr[0] && h < hr[1] : h >= hr[0] || h < hr[1]);
    const pickOf = a => a[Math.floor(Math.random() * a.length)];
    function pickPlace(exclude) {
      const h = new Date().getHours();
      let pool = allPlaces().filter(p => inHours(p.hours, h) && p.id !== exclude);
      if (!pool.length) pool = allPlaces();
      const p = pickOf(pool);
      return { place: p.id, icon: p.icon, name: p.name, hint: pickOf(p.hints) };
    }
    // Hikaye ilerler: aynı yerin sıradaki ipucu, bitince birkaç küçük an, sonra başka bir yer
    // sohbetin karakterleri (olaylardaki {ben} ve 📈 parametreler için)
    // 🎯 grupta hedef kız (th.target: şu an penetre olunan / olayın uygulandığı üye; yoksa ilk üye) hep başta gelir
    const grpTarget = () => { if (!group) return null; const ms = members().filter(x => x && x !== GHOST && x.id); return ms.find(x => x.id === th.target) || ms[0] || null; };
    const chatCharIds = () => {
      const ids = (group ? members() : [c]).filter(x => x && x !== GHOST && x.id).map(x => x.id), t = grpTarget();
      return t ? [t.id, ...ids.filter(id => id !== t.id)] : ids;
    };
    // 🔀 hedef değişince sohbete not düşer ("🔀 Artık Selin ile")
    function setTarget(id) {
      if (!group || !id || !members().some(x => x && x.id === id)) return;
      const prev = grpTarget();
      th.target = id;
      if (prev && prev.id !== id) list.push({ id: Store.uid(), from: 'sys', text: `🔀 Artık ${byId(id).name.split(' ')[0]} ile`, ts: Math.max(Date.now(), ((list[list.length - 1] || {}).ts || 0) + 1) });
      save();
    }
    const isTrioEv = e => ((e || {}).tags || []).some(t => String(t).toLocaleLowerCase('tr') === 'üçlü');
    const lastScene = () => { let i = list.length - 1; while (i >= 0 && !list[i].scene) i--; return list[i]; };
    // 🧠 olay hafızası (MEM_RULES): e yazılmadan önceki olaylarına bakar; tur = son boşalmandan sonrası. Tutan ilk kural ya da null
    const memTur = () => {
      const all = allEvents(), seq = list.filter(m => m.from === 'me' && m.ev).map(m => all.find(y => y.id === m.ev)).filter(Boolean);
      let k = seq.length;
      while (k > 0 && !memCum(seq[k - 1])) k--;
      return { seq, k, tur: seq.slice(k) };
    };
    const memKey = (e, ch) => memCached(() => memRule(memTur().seq, e, ch && ch.lastTop));
    // bu hikayede olmuş olaylar (🔒 şartlar için): th.evDone + eski olay mesajları
    // th.evAt: olayın en son ne zaman olduğu · th.evSpent: 🔒 şartta en son ne zaman harcandığı
    const nowTs = () => Math.max(Date.now(), (list[list.length - 1] || {}).ts || 0);
    const markDone = (...idsDone) => {
      const ids = idsDone.filter(Boolean), t = nowTs();
      th.evDone = [...new Set([...(th.evDone || []), ...ids])];
      th.evAt = th.evAt || {};
      ids.forEach(id => { th.evAt[id] = t; });
      evNewSeen(ids);
    };
    const lastDone = () => {
      const last = {};
      (th.evDone || []).forEach(id => { last[id] = Math.max(last[id] || 0, (th.evAt || {})[id] || 1); });
      list.forEach(m => { if (m.ev) last[m.ev] = Math.max(last[m.ev] || 0, m.ts || 1); });
      return last;
    };
    // 🎯 şu anki pozisyon: en son olmuş, "event" etiketli kategorideki olay (eşleşen olay hedefi için)
    const posNow = () => {
      const at = lastDone(), all = allEvents();
      let best = null, bt = -1;
      Object.keys(at).forEach(id => { const e = all.find(x => x.id === id); if (e && at[id] > bt && (catOfEv(e).tags || []).includes(CHAT_TOP_TAG)) { best = e; bt = at[id]; } });
      return best;
    };
    // 🕰️ sohbet saati: th.clock { start: dakika (mesaj 0'ın saati), step: bu sohbete özel (yoksa genel), done: işlenmiş mesaj sayısı, off }
    const msgCount = () => list.filter(m => m.from !== 'sys').length;
    const clockOn = () => clockCfg().on !== false && !(th.clock && th.clock.off);
    const clockStep = () => { const s = th.clock && th.clock.step; return s !== '' && s != null ? +s : +clockCfg().step || 0; };
    const clockInit = () => { if (!th.clock) th.clock = { start: hm(clockCfg().start) - (+clockCfg().step || 0) * msgCount(), done: msgCount() }; };
    const clockNow = () => { clockInit(); return th.clock.start + clockStep() * msgCount(); };
    /* ⏳ ilan seansı süresi (🌿 Gerçekçi Mod, th.paid; bkz. sessSet): süre dolunca normal cevap yerine ters cevap.
     * Seks sırasında dolarsa "hadi boşal"; 3 mesajda boşalmazsan "çık, bu kadardı". Dönüş: true → cevap verildi */
    function sessGate(userMsg, opts) {
      const P = th.paid;
      // 🤰 hamile kalan ilan kızında süre sınırı yok (bkz. botEventReply hamilekaldi)
      if (!P || group || !realOn() || !c || (c.fields || {}).hamile) return false;
      // 🤖 cümle bot kurallarından ("=durum =esc<durum>", kişiliğe göre; 🧪 deneyde 📊 Durum → esc…), yoksa SESS_TX
      const ST = { up: 'sure', hurry: 'acele', out: 'cik', done: 'bitti', after: 'sonra' };
      const low = s => String(s || '').toLocaleLowerCase('tr'), say = arr => sessSay(sessLine(c, ST[Object.keys(SESS_TX).find(k => SESS_TX[k] === arr)], arr));
      if (P.st === 'done') { if (!opts.events || !P.saidDone) { P.saidDone = 1; say(SESS_TX.done); } return true; }
      const step = (clockOn() && clockStep()) || 5, used = (msgCount() - P.from) * step;
      const cum = opts.events && low(userMsg.text).includes('boşalma');
      if (P.st === 'cum') {
        if (cum) { P.st = 'done'; save(); setTimeout(() => { if (th.paid && th.paid.st === 'done' && !$('#botTyping')) sessSay(sessLine(c, 'sonra', SESS_TX.after)); }, 6000); return false; }
        P.n = (P.n || 0) + 1;
        if (P.n >= 3) { P.st = 'done'; say(SESS_TX.out); } else say(SESS_TX.hurry);
        return true;
      }
      if (used < P.mins) return false;
      const isPos = id => { const e = id && allEvents().find(y => y.id === id); return !!e && (catOfEv(e).tags || []).includes(CHAT_TOP_TAG); };
      const inSex = opts.events || list.slice(-10).some(m => m.from === 'me' && isPos(m.ev));
      if (cum) { P.st = 'done'; save(); return false; }
      if (inSex) { P.st = 'cum'; P.n = 0; say(SESS_TX.hurry); } else { P.st = 'done'; P.saidDone = 1; say(SESS_TX.up); }
      return true;
    }
    /* 🌿 Gerçekçi Mod · sert tepki (th.dis: bu sohbette sevmediği olay sayısı):
     * 💔 sevmediği olay (güven −3 / aşk −2) ya da 🚫 izinsiz olay: her seferinde bot cevabıyla uyarır ("=durum =sertsevmez" / izinsiz cevabı); olay bitirilmez. Dönüş: true → cevap verildi */
    function realGate(userMsg, opts) {
      if (!realOn() || group || !c) return false;
      if (th.stop) { delete th.stop; save(); }
      if (!opts.events && th.ikna && iknaTry(userMsg)) return true;
      if (!opts.events) return false;
      const bad = opts.mood === 'sevmez', forced = /^izinsiz_/.test(opts.state || '');
      if (!bad && !forced) return false;
      if (th.iknaOk) return false;   // 🙏 bir kez ikna olduysa bu sohbette bir daha uyarmaz / bitirmez
      if (bad) { cmParam(c, 'güven', -3); cmParam(c, 'aşk', -2); }
      th.dis = (th.dis || 0) + 1;
      th.ikna = { k: forced ? (opts.state === 'izinsiz_kondom' ? 'kondom' : 'icine') : 'sevmez', ev: opts.ev0 || '', n: 0, w: 0 };
      th.whyCtx = { id: 'ret' + th.ikna.k, t: '' };
      save();
      if (forced) return false;   // izinsiz: uyarıyı kendi "=izinsiz_*" cevabı verir
      sessSay(stLine(c, 'sertsevmez', ['Hayır! Bundan hoşlanmıyorum, dur 😠'], fxNow()));
      return true;
    }
    /* 🙏 ikna (th.ikna { k: sevmez|kondom|icine|stop, ev, n: deneme, w: iknasız mesaj }): uyarı / olayı bitirmeden sonra "lütfen", "bir kere", "söz"… yazınca
     * şans = (Güven + Aşk) / 200 × 0.6 (kondom ×0.8, stop ×0.7) + her denemede +0.12 (en çok %85). Razı olursa: sevmez → o olay bu sohbette sevmez sayılmaz (th.iknaEv),
     * kondom → bu sohbette kondomsuz izinsiz sayılmaz (th.iknaRaw), icine → affeder (güven +4), stop → yatışır. Her başarıda th.iknaOk: realGate bu sohbette bir daha uyarmaz / bitirmez. 3. başarısızlıkta keser (güven −2). İkna kelimesi olmayan 4. mesajda unutulur.
     * Cevaplar: "=durum =iknaok<k>" / "=iknared" / "=iknason". Dönüş: true → cevap verildi */
    function iknaTry(userMsg) {
      const I = th.ikna, nm = c.name.split(' ')[0];
      if (!IKNA_RE.test(' ' + BOT.norm(userMsg.text))) { if (++I.w > 3) delete th.ikna; save(); return false; }
      const p = Math.min(.85, (relV(c, 'güven') + relV(c, 'aşk')) / 200 * .6 * ({ kondom: .8, stop: .7 }[I.k] || 1) + .12 * I.n);
      I.n++;
      if (Math.random() < p) {
        delete th.ikna; th.dis = 0; th.iknaOk = 1;
        if (I.k === 'sevmez' && I.ev) (th.iknaEv = th.iknaEv || {})[I.ev] = 1;
        if (I.k === 'kondom') th.iknaRaw = 1;
        if (I.k === 'icine') cmParam(c, 'güven', 4);
        if (I.k === 'stop') delete th.stop;
        notify(`🙏 ${nm} ikna oldu`, '🙏');
        save();
        sessSay(stLine(c, 'iknaok' + I.k, ['Peki… tamam, ikna oldum 😮‍💨'], fxNow()));
        return true;
      }
      if (I.n >= 3) { delete th.ikna; cmParam(c, 'güven', -2); notify(`🙅 ${nm} ikna olmadı`, '🙅'); }
      save();
      sessSay(stLine(c, I.n >= 3 ? 'iknason' : 'iknared', I.n >= 3 ? ['Yeter, bu konu kapandı 😠'] : ['Hayır, ikna olmadım 😒'], fxNow()));
      return true;
    }
    function sessSay(text) {
      const nm = (c.name || '').split(' ')[0];
      lockInput(true, nm);
      box.insertAdjacentHTML('beforeend', `<div class="msg her" id="botTyping">${avatar(c, 36)}<div class="bubble"><span class="typing-dots"><i></i><i></i><i></i></span></div></div>`);
      box.scrollTop = box.scrollHeight;
      botTimer = setTimeout(() => {
        const t = $('#botTyping'); if (t) t.remove();
        list.push({ id: Store.uid(), from: 'her', text, ts: Math.max(Date.now(), (list[list.length - 1] || {}).ts + 1 || 0) });
        save(); draw(); refreshList(); lockInput(false); drawComposer();
      }, 900);
    }
    // 🌱 birkaç baloncuk sırayla ("yazıyor…" arada)
    function lfSay(parts) {
      if (!parts.length) return;
      const nm = (c.name || '').split(' ')[0], dots = () => { box.insertAdjacentHTML('beforeend', `<div class="msg her" id="botTyping">${avatar(c, 36)}<div class="bubble"><span class="typing-dots"><i></i><i></i><i></i></span></div></div>`); box.scrollTop = box.scrollHeight; };
      let i = 0;
      const next = () => {
        const t = $('#botTyping'); if (t) t.remove();
        list.push({ id: Store.uid(), from: 'her', text: parts[i++], ts: Math.max(Date.now(), (list[list.length - 1] || {}).ts + 1 || 0) });
        save(); draw(); refreshList();
        if (i < parts.length) { dots(); botTimer = setTimeout(next, 1100); } else { lockInput(false); drawComposer(); }
      };
      lockInput(true, nm);
      dots();
      botTimer = setTimeout(next, 900);
    }
    // 📸 foto isteğine / sürprize cevap: önce mesajı, sonra metin fotoğraf kartı (m.tph)
    function phSay(r) {
      const nm = (c.name || '').split(' ')[0], dots = () => { box.insertAdjacentHTML('beforeend', `<div class="msg her" id="botTyping">${avatar(c, 36)}<div class="bubble"><span class="typing-dots"><i></i><i></i><i></i></span></div></div>`); box.scrollTop = box.scrollHeight; };
      const put = (text, tph) => { const t = $('#botTyping'); if (t) t.remove(); list.push({ id: Store.uid(), from: 'her', text, ...(tph ? { tph } : {}), ts: Math.max(Date.now(), (list[list.length - 1] || {}).ts + 1 || 0) }); save(); draw(); refreshList(); };
      lockInput(true, nm);
      dots();
      botTimer = setTimeout(() => { put(r.lead); dots(); botTimer = setTimeout(() => { put(r.tph.t, r.tph); lockInput(false); drawComposer(); }, 1500); }, 900);
    }
    // yeni mesajlar için saat kuralları: parametreler değişir, ⚡ eşikleri olay olarak gelir
    function clockTick() {
      if (!clockOn()) return false;
      clockInit();
      const ck = th.clock, n = msgCount(), rules = clockCfg().rules || [];
      if (n <= ck.done) { ck.done = n; return false; }
      const step = clockStep(), ids = chatCharIds(), shown = [], chain = [];
      let any = false;
      trPos = posNow(); trCh = c;
      for (let k = ck.done + 1; k <= n; k++) {
        const t = ck.start + step * k, prev = t - step;
        rules.forEach(r => {
          let times = 0;
          if (r.every === 'hour') { for (let h = Math.floor(prev / 60) + 1; h <= Math.floor(t / 60); h++) if (inWin(h * 60, r.from, r.to)) times++; }
          else if (r.every === 'at') { const a = hm(r.from); for (let d = Math.floor(prev / 1440); d <= Math.floor(t / 1440); d++) { const x = d * 1440 + a; if (x > prev && x <= t) times++; } }
          else if (inWin(t, r.from, r.to)) times = 1;
          for (let i = 0; i < times; i++) {
            const res = applyOutcome({ text: '', effects: [{ p: r.p, d: +r.d || 0 }] }, ids);
            if (res.changes.length) any = true;
            if (r.every !== 'msg') shown.push(...res.changes.map(x => `${x.label} ${x.from} → ${x.to}`));
            res.fired.forEach(f => chain.push(f.ev));
          }
        });
      }
      // 🩸🤰 karakterlerin zamanı da ilerler (döngü günü, hamilelik haftası, doğum)
      const dt = step * (n - ck.done);
      ids.forEach(id => { const c0 = byId(id); if (c0) bodyTick(c0, dt, txt => list.push({ id: Store.uid(), from: 'sys', text: txt, ts: nowTs() + 1 })); });
      // 🌅 gün dilimi değişti (th.dilim): sys notu; bir sonraki cevabında o saate uyan bir mekan önerebilir (th.dilimNew → placeOffer)
      const dk = dayKey(Math.floor((((ck.start + step * n) % 1440) + 1440) % 1440 / 60));
      if (th.dilim && th.dilim !== dk[0]) { const sq = stNoteLvl() && !group && (ST_SAY['saat_' + dk[0]] || []).length ? pickOf(ST_SAY['saat_' + dk[0]]).split('|') : null; list.push({ id: Store.uid(), from: 'sys', text: sq ? `${sq[0]} "${sq[1]}"` : pickOf(dk[2]), st: { k: 'saat' }, ts: nowTs() + 1 }); th.dilimNew = dk[0]; any = true; }
      th.dilim = dk[0];
      ck.done = n;
      if (shown.length) notify(`${hmText(clockNow())} · ${shown.slice(0, 3).join(' · ')}`, '🕰️');
      chain.slice(0, 1).forEach(x => eventMessages(x, undefined, 1));
      save();
      return any || chain.length > 0;
    }
    function drawClock() {
      const el = $('#chatClock');
      if (!el) return;
      el.hidden = clockCfg().on === false;
      if (el.hidden) return;
      const now = clockNow(), day = Math.floor(now / 1440) + 1, off = !!th.clock.off;
      el.classList.toggle('off', off);
      el.innerHTML = off ? '🕰️' : `${clockIcon(now)} <b>${hmText(now)}</b>${day > 1 ? `<small>${day}. gün</small>` : ''}`;
    }
    /* 💁‍♀️ Lia önerileri: anlık durum (orgazm sonrası, onun Uyarılma'sı, senin Zevk'in, korunma) önce, sonra 💞 ideal seansın sıradaki aşaması.
     * Öneriler karakterin ❤️ sevdiklerinden başlar, 💔 sevmediklerini atlar. Dönüş: { say, evs } */
    function liaTips() {
      const all = allEvents(), low = s => String(s || '').toLocaleLowerCase('tr').trim(), at = lastDone();
      const cat = name => moCats().find(c => low(c.label) === name);
      const ch = byId(chatCharIds()[0]) || {}, name = ch.name ? ch.name.split(' ')[0] : 'O';
      const likes = new Set(ch.likes || []), dislikes = new Set(ch.dislikes || []);
      const pick = (c, n = 2) => {
        if (!c) return [];
        const pk = placeKey(), evs = all.filter(e => e.cat === c.id && !dislikes.has(e.id) && !placeBlock(pk, e));
        return [...sample(evs.filter(e => likes.has(e.id)), n), ...sample(evs.filter(e => !likes.has(e.id)), n)].slice(0, n);
      };
      const byT = t => all.find(e => low(e.title) === low(t));
      const val = (mine, label) => { const p = allParams().find(x => low(x.label) === label && (x.who === 'me') === mine); return p ? paramVal(mine ? S().user : ch, p) : null; };
      // en son pozisyon ve ondan sonra biri bitirdi mi (en son ne zaman olduğuna göre)
      const lastT = f => Object.keys(at).reduce((m, id) => { const e = all.find(x => x.id === id); return e && f(e) ? Math.max(m, at[id]) : m; }, 0);
      const pos = posNow(), posCat = pos ? low(catOfEv(pos).label) : '', posT = pos ? at[pos.id] || 0 : 0;
      const phaseI = LIA_PHASES.findIndex(p => p.cat === posCat);
      const done = new Set(Object.keys(at).map(id => (all.find(e => e.id === id) || {}).cat).filter(Boolean));
      const ua = val(false, 'uyarılma'), zevk = val(true, 'zevk'), cum = val(true, 'cum');
      const cumT = lastT(e => (e.tags || []).some(t => low(t) === 'boşalma')), orgT = lastT(e => low(e.title) === 'orgazm');
      // 1) az önce biri bitirdiyse (ondan sonra yeni pozisyon yok)
      if (cumT && cumT >= posT && cumT >= orgT) return { say: `💦 Bitti${cum != null ? ` · Cum ${cum}` : ''}. Dinlenin, sarılın; 🕰️ saat ilerledikçe toparlanırsın.`, evs: pick(cat('foreplay'), 3) };
      if (orgT && orgT >= posT) return { say: `💗 ${esc(name)} az önce orgazm oldu. Biraz sarılın, sonra devam edebilirsiniz.`, evs: [...pick(cat('foreplay'), 2), ...pick(cat('eat'), 1)] };
      // 2) onun ya da senin sınırına yakınsa
      if (ua != null && ua >= 55) return { say: `💗 ${esc(name)} çok yakın (Uyarılma ${ua}). Bir Eat daha onu bitirir.`, evs: pick(cat('eat'), 3) };
      if (zevk != null && zevk >= 60) return { say: `🥴 Zevk'in ${zevk}: 80'de bitireceksin. Uzatmak istersen tut.`, evs: CUM_HOLD.map(byT).filter(Boolean).slice(0, 3) };
      // 3) 💞 sıradaki aşama
      let next = phaseI >= 0 ? LIA_PHASES[phaseI + 1] : LIA_PHASES.find(p => !done.has((cat(p.cat) || {}).id)) || LIA_PHASES[0];
      if (!next) return { say: `🔥 Son aşamadasınız. Tempoyu Mode ile artır; 🥴 Zevk 80'de bitiş kendiliğinden gelir.`, evs: [...pick(cat('mode'), 2), ...pick(cat(posCat), 1)] };
      const evs = pick(cat(next.cat), 3);
      // 🛡️ penetrasyondan önce korunma (Nothing'e izin veriyorsa önermez)
      const condom = byT('Condom'), nothing = byT('Nothing');
      if (['forward', 'backward'].includes(next.cat) && condom && !(nothing && (ch.allows || []).includes(nothing.id)) && !condCtx(chatCharIds()).done.has(condom.id)) evs.unshift(condom);
      // 👗 altı hâlâ üstündeyse sevişmeden önce soyunma önerisi
      const dressed = ch.id && outfitItems(ch).length && UNDRESS_CMD.tanga.some(s => clItem(outfitOf(ch)[s]) && !slotOff((th.undress || {})[ch.id] || {}, s));
      if (dressed && SEX_CATS.includes(next.cat)) { const u = pickOne(['Undress Her', 'Striptease', 'Take Off Panties'].map(byT).filter(e => e && !dislikes.has(e.id))); if (u) evs.unshift(u); }
      // 📍 ısınırken bulunduğun mekana özel bir an (Odaya girdi, Masaya uzandı…)
      if (!pos) evs.unshift(...sample(all.filter(e => spotFits(e, (lastScene() || {}).scene || null) && !dislikes.has(e.id)), 1));
      return { say: `${next.icon} <b>${next.name}</b> · ${LIA_PHASES.indexOf(next) + 1}/${LIA_PHASES.length} — ${next.say}`, evs: evs.slice(0, 4) };
    }
    /* 📜 olay seçici bağlamı (poolPicker opts.ctx): açılış aşaması (bitti → Sonrası, pozisyonda Zevk ≥ 60 → Bitiş, ısınmadan sonra Ön sevişme…),
     * 🎯 Şimdi: pozisyona uyan bitişler + Lia önerileri + aynı yerde geçilecek pozisyonlar; 💔 / 🚫 olaylar önerilmez */
    function pickerCtx() {
      const all = allEvents(), low = s => String(s || '').toLocaleLowerCase('tr').trim(), at = lastDone();
      const ch = byId(chatCharIds()[0]) || {};
      const likes = new Set(ch.likes || []), dislikes = new Set(ch.dislikes || []), denies = new Set(ch.denies || []);
      const lastT = f => Object.keys(at).reduce((m, id) => { const e = all.find(x => x.id === id); return e && f(e) ? Math.max(m, at[id]) : m; }, 0);
      const pos = posNow(), posT = pos ? at[pos.id] || 0 : 0, ps = pos ? pkStageOf(catOfEv(pos)) : '';
      const cumT = lastT(e => (e.tags || []).some(t => low(t) === 'boşalma'));
      const zp = allParams().find(x => x.who === 'me' && low(x.label) === 'zevk'), zevk = zp ? +paramVal(S().user, zp) || 0 : 0;
      const sexy = ps === 'poz' || ps === 'mekan';
      // 📍 bulunduğun mekana uyan Mekân kategorileri (Car, Shower…): 🔥 Pozisyon yerine 📍 Mekân sekmesi açılır, olayları 🎯 Şimdi'ye gelir
      const sc = (lastScene() || {}).scene || null, here = moCats().filter(c => placeFits(placeEvOf(c), sc)).map(c => c.id);
      let stage = cumT && cumT >= posT ? 'son' : !pos ? 'isin' : sexy ? (zevk >= 60 ? 'bit' : ps) : ps === 'isin' ? 'on' : ps === 'on' ? 'poz' : ps || 'all';
      if (here.length && stage === 'poz') stage = 'mekan';
      const ok = e => !!e && !denies.has(e.id) && !dislikes.has(e.id) && (group || !pregBlock(ch, e));
      const lf = evs => [...evs.filter(e => likes.has(e.id)), ...evs.filter(e => !likes.has(e.id))];
      const lia = liaTips(), now = [], nu = nurseTips(ch, sc);
      if (nu.evs.length && stage !== 'bit') now.push(...lf(nu.evs.filter(ok)).slice(0, 3));
      // 💡 🤰 hamile / 💍 evliyse 🎯 Şimdi'de o olaylar (bitiş aşamasında matchFinishes kendi bitişlerini verir)
      if (!group && stage !== 'bit' && stage !== 'son') now.push(...lf(sample(all.filter(e => focusEv(ch, e) && ok(e)), 6)).slice(0, 3));
      if (stage === 'bit' && pos) { const cc = moCats().find(c => low(c.label) === 'cumming'); if (cc) now.push(...lf(matchFinishes(cc.id, pos).filter(ok)).slice(0, 4)); }
      if (stage !== 'son' && stage !== 'bit') now.push(...lf(sample(all.filter(e => (here.includes(e.cat) || spotFits(e, sc)) && (!pos || e.id !== pos.id) && ok(e)), 6)).slice(0, 3));
      now.push(...lia.evs);
      if (pos && sexy) now.push(...lf(sample(all.filter(e => e.cat === pos.cat && e.id !== pos.id && ok(e)), 6)).slice(0, 3));
      // 🔗 son olayın devamı (NEXT_EV / NEXT_CAT) → seçicide "Buradan gidilir" rafı
      const lastId = Object.keys(at).reduce((m, id) => (m && at[m] >= at[id] ? m : id), ''), lastE = lastId && all.find(e => e.id === lastId);
      const next = lastE ? nextEvs(ch, lastE).filter(ok).slice(0, 6) : [];
      return { now: now.filter((e, i) => ok(e) && now.indexOf(e) === i).slice(0, 8), next, last: lastE || null, stage, place: sc, likes, dislikes, denies, say: (nu.say && stage !== 'bit' ? nu.say + ' · ' : '') + String(lia.say || '').replace(/<[^>]+>/g, '') };
    }
    // 🤱 emzirme isteğinin olayı: 👑 Dominant → Dominant Nursing, Flörtöz → Teasing (%50), yoksa nurseTips, yoksa temel tutuşlar
    function nursePick(ch) {
      const tr = ch.traits || [], ok = e => !!e && !(ch.denies || []).includes(e.id) && !(ch.dislikes || []).includes(e.id);
      const by = t => pickByTitles([t], ch);
      if (domLv(ch) === 'dom' && Math.random() < .5 && ok(by('Dominant Nursing'))) return by('Dominant Nursing');
      if (tr.includes('Flörtöz') && Math.random() < .5 && ok(by('Teasing Nursing'))) return by('Teasing Nursing');
      const evs = nurseTips(ch, (lastScene() || {}).scene || null).evs.filter(ok);
      return evs.length ? pickOne(evs) : pickByTitles(['Cradle Hold', 'Side-Lying Nursing', 'Lap Nursing', 'Laid-Back Nursing'], ch);
    }
    /* 🤱 Nursing önerileri (🎯 Şimdi): 🍼 Süt ≥ 80 (ya da hamile / nursing kıyafeti), 🕰️ saat (gece / sabah), 📍 mekân (banyo / dışarı / yatak),
     * ruh hali (yorgun · üzgün · 🤝 Güven < 25 → Comfort, 😤 Kıskançlık ≥ 60 → Dominant). Süt < 20 ve hamile değilse sadece Comfort / Lullaby */
    function nurseTips(ch, sc) {
      const low = s => String(s || '').toLocaleLowerCase('tr').trim();
      const nc = moCats().find(c => low(c.label) === 'nursing');
      if (!nc || !ch || !ch.id) return { evs: [], say: '' };
      const nev = id => allEvents().find(e => e.id === id && e.cat === nc.id);
      const sut = relV(ch, 'süt'), preg = !!(ch.fields || {}).hamile, bra = nurseWear(ch);
      const hr = clockOn() ? Math.floor((((clockNow() % 1440) + 1440) % 1440) / 60) : new Date().getHours();
      const place = (sc || {}).place || '';
      const lastMe = low(((list.slice().reverse().find(m => m.from === 'me' && !m.ev)) || {}).text);
      const sad = /yorgun|üzgün|kötüyüm|moralim|stres|bunald|ağlı|ağla|canım sıkkın|bitkin/.test(lastMe) || relV(ch, 'güven') < 25;
      const ids = [], says = [];
      if (sad) { ids.push('mvnu16comfort', 'mvnu15lullaby'); says.push('🫂 Teselli ister gibisin'); }
      if (relV(ch, 'kıskançlık') >= 60) { ids.push('mvnu13dom'); says.push('😤 Kıskanç, seni göğsüne bastırmak istiyor'); }
      const milky = sut >= 80 || (preg && sut >= 50) || bra;
      if (milky || sut >= 20 || preg) {
        if (sut >= 80) { ids.push('mvnu18morning', 'mvnu17tandem', 'mvnu09pump'); says.push('🍼 Göğüsleri dolu'); }
        if (hr >= 22 || hr < 5) { ids.push('mvnu10night'); says.push('🌙 Gece'); }
        else if (hr >= 5 && hr < 11) { ids.push('mvnu18morning'); says.push('🌅 Sabah'); }
        if (place === 'banyo') ids.push('mvnu11bath');
        else if (['yatak', 'misafir', 'dag-evi', 'yazlik', 'onun-evi', 'senin-evin'].includes(place)) ids.push('mvnu02side', 'mvnu01cradle');
        else if (['salon', 'ev-sinema', 'somine'].includes(place)) ids.push('mvnu07lap', 'mvnu04laidback');
        else if (NURSE_OUT.includes(place)) { ids.push('mvnu14cover'); says.push('🧣 Dışarıdasınız'); }
        if (bra) { ids.push('mvnu01cradle', 'mvnu08switch'); says.push('👚 Emzirme kıyafeti üstünde'); }
      }
      const evs = [...new Set(ids)].map(nev).filter(Boolean);
      return { evs: (milky || sad) ? evs : evs.filter(e => ['mvnu16comfort', 'mvnu15lullaby', 'mvnu13dom', 'mvnu10night', 'mvnu14cover'].includes(e.id)).slice(0, 2), say: evs.length ? '🤱 ' + says.slice(0, 2).join(', ') : '' };
    }
    function drawLia() {
      const el = $('#liaBar');
      if (!el) return;
      el.hidden = hkOn() || !liaOn() || cs.playing || !allEvents().length;
      if (el.hidden) return;
      const t = liaTips();
      el.innerHTML = `<span class="lia-ava">${liaAva()}</span>
        <div class="lia-body"><p>${t.say}</p>
          <div class="lia-chips">${t.evs.filter(e => !evAway(e, (lastScene() || {}).scene || null)).map(e => `<button type="button" class="mo-chip${evCls(e)}"${evStyle(e)} data-liaev="${esc(e.id)}">${evEmo(e)}${esc(e.title)}</button>`).join('')}<button type="button" class="lia-more" data-lia="book">📖 İdeal seans</button></div></div>
        <button type="button" class="lia-x" data-lia="off" aria-label="Lia önerilerini kapat">✕</button>`;
    }
    /* 👗 kıyafete göre bir baloncuk: göster komutları / Show Tits / Show Ass → "show", soyun komutu ve bu sohbetteki ilk sevişme → "off",
     * ön sevişmede bazen ne giydiğinden bahseder ("t"). Bir bölge (göğüs / kalça) bu sohbette bir kez açılır (th.undress) */
    // 💼 mesleğine göre ara sıra bir baloncuk (normal sohbette; olay / sevişme / soru cevabında değil). İşten söz edince daha sık
    function jobPart(ch, opts, text, isQ) {
      const g = ch && ch.job && !opts.events && !isQ && !sexPhase() && Stories.Pools.jobGroupOf(ch.job);
      if (!g) return '';
      const work = /\biş|meslek|napıyo|ne yapıyo|n'apıyo|yorgun|mesai|çalış|vardiya|nöbet/.test(String(text || '').toLocaleLowerCase('tr'));
      if (Math.random() >= (work ? .6 : .12)) return '';
      const own = ((window.Amor || {}).JOBS || []).find(j => j.title === ch.job);
      const doing = [...(own ? own.doing : []), ...g.doing];
      return work && Math.random() < .5 ? `Şu an ${pickOne(doing)} ${g.ic}` : pickOne(g.talk);
    }
    // 🌐 geldiği siteye göre ara sıra bir baloncuk (ch.src → SITE_TALK; normal sohbette). Siteden / tanışmadan söz edince daha sık
    function sitePart(ch, opts, text, isQ) {
      const pool = ch && !opts.events && !isQ && !sexPhase() && SITE_TALK[ch.src];
      if (!pool) return '';
      return Math.random() < (siteMention(ch, text) ? .5 : .1) ? pickOne(pool) : '';
    }
    /* 👗 soyunma / giyinme (komut ya da 👗 Undress olayı): k = UNDRESS_CMD / DRESS_CMD anahtarı; durumu th.undress'e yazar, giydiği parçalara göre cümle döner.
     * 🗣️ "Üstünü / Altını / İç çamaşırlarını çıkar" + "Sütyenini / Tangayı / Çoraplarını çıkar", "Striptiz yap" · 👚 "Giyin / Üstünü / Altını / İç çamaşırını giy" */
    function dressDo(ch, k) {
      const und = th.undress = th.undress || {}, u = und[ch.id] = und[ch.id] || {};
      if (DRESS_CMD[k]) {
        // 💥 yırtılan parça (Tear Off Panties) bu sohbette geri gelmez
        const torn = DRESS_CMD[k].some(s => (u.torn || {})[s]), slots = DRESS_CMD[k].filter(s => !(u.torn || {})[s]);
        const back = slots.filter(s => slotOff(u, s)).map(s => clItem(outfitOf(ch)[s])).filter(Boolean);
        dressSlots(u, slots);
        save();
        if (!outfitItems(ch).length) return '';
        const tornSay = torn ? ' ' + pickOne(['Külotum yırtık ama, altım çıplak kaldı 😏', 'Yırttığın külotu giyemem ki, onsuz idare ediyorum 😈']) : '';
        if (!back.length) return pickOne(['Zaten giyiniğim 😏', 'Hiç çıkarmadım ki 😇', 'Üstümde zaten, bak 🙈']) + tornSay;
        const DRESS_L = ['{K} yine üstümde 🙈', 'Giydim işte: {k} 😏', '{K} yerine döndü, mutlu musun? 😇', 'Toparlandım… {k} dahil 😌', '{K} tekrar üstümde, ama aklım sende 😏'];
        return back.slice(-2).map(x => clFill(pickOne(DRESS_L), x)).join(' ') + tornSay;
      }
      // 🤏 One-Hand Unhook: %40 kopça açılmaz, hiçbir şey çıkmaz
      if (k === 'tekel' && !slotOff(u, 'sutyen') && Math.random() < .4) return outfitItems(ch).length ? pickOne(TEKEL_FAIL) : '';
      const ALREADY = ['Zaten çıkardım, bakmıyor musun? 😏', 'Üstümde öyle bir şey kalmadı ki 🙈', 'Onu çoktan çıkardım 😈'];
      const z = UNDRESS_ZONE[k];
      if (z) {
        const was = slotOff(u, z === 'gogus' ? 'sutyen' : 'tanga');
        u[z] = 1;
        save();
        if (!was) stateFx('undress');
        return !outfitItems(ch).length ? '' : pickOne(was ? ALREADY : ZONE_SAY[k]);
      }
      // 🎲 Strip Drinking Game: üstünde kalan parçalardan biri
      const slots = k === 'oyun' ? [pickOne(WEAR_BASE.filter(s => !slotOff(u, s) && clItem(outfitOf(ch)[s])))].filter(Boolean) : UNDRESS_CMD[k];
      if (!slots) return '';
      const xs = slots.filter(s => !slotOff(u, s)).map(s => clItem(outfitOf(ch)[s])).filter(Boolean);
      undressSlots(u, slots);
      if (k === 'yirt') u.torn = { ...(u.torn || {}), tanga: 1 };
      save();
      if (xs.length) stateFx('undress');
      if (!outfitItems(ch).length) return '';
      if (KEY_SAY[k] && xs.length) return clFill(pickOne(KEY_SAY[k]), xs[xs.length - 1]);
      const pre = k === 'oyun' ? pickOne(['Kaybettim 🙈', 'Yine mi kaybettim? 😤', 'Kural kural… 😏']) + ' ' : '';
      if (!xs.length) return pre + pickOne(k === 'oyun' ? ['Çıkaracak bir şeyim kalmadı ki 😈', 'Üstümde hiçbir şey yok, başka ceza bul 😏'] : ALREADY);
      const line = x => { const g = genLines(x, 'off'); return pickOne(g.length && Math.random() < .4 ? g : x.off || x.t) || ''; };
      // 💃 striptiz: dıştan içe ilk üç parça, aralarında "…"
      return pre + (k === 'striptiz' ? xs.slice(0, 3).map(line).filter(Boolean).join(' … ') : xs.slice(-2).map(line).filter(Boolean).join(' '));
    }
    // 🔗 aksesuar: ACC_EV olayı parçayı takar (yuvada parça yoksa varsayılanı; gardıroba da girer), anal pozisyon tıpayı çıkarır
    // 💎📳 durum kartı oyuncak çipi: Açılma, takılı tıpa / oyuncak, titreşim + mod, pil, kumanda, mühür, boncuk, Ben Wa; dokununca toySheet
    function toyChip(ch) {
      const u = (th.undress || {})[ch.id] || {}, o = outfitOf(ch), on = s => !!clItem(o[s]) && !slotOff(u, s), b = [];
      if (ch.stretch) b.push(`💎 Açılma ${ch.stretch}`);
      if (on('tipa')) b.push(clItem(o.tipa).emoji);
      if (on('oyuncak')) b.push(clItem(o.oyuncak).emoji);
      if (th.vib) b.push(`📳 ${th.vib}/${VIB_LV.length - 1}${th.vibMode === 'dalga' ? ' 🌊' : th.vibMode === 'rastgele' ? ' 🎲' : ''}`);
      if (th.batt != null && th.batt < 100) b.push(`🔋 %${th.batt}`);
      if (th.vibBy === 'o') b.push('📲 onda');
      if (th.sealed) b.push('🔒');
      if (th.beads) b.push(`📿 ${th.beads}`);
      if (th.benwa) b.push(`🔮 ${th.benwa}`);
      return b.length ? `<span class="st-tr st-toy" data-sttoy="${esc(ch.id)}" role="button" style="cursor:pointer" title="Dokun: oyuncaklar">${b.join(' · ')}</span>` : '';
    }
    // 💧 ıslaklık çipi (kurudukça kaybolur)
    function wetChip() {
      const w = wetOf(th);
      return w ? `<span class="st-tr st-wet" title="Islaklık: her üç mesajlaşmada bir seviye kurur">💧 ${WET_LV[w]}</span>` : '';
    }
    // 🔢 durum sayaçları çipi: sadece sıfır olmayanlar (yük, içinde, sarılma, sıkma, teknik)
    function cntChip(ch) {
      const b = Object.keys(CNT).map(k => [k, cntOf(th, k)]).filter(([, v]) => v).map(([k, v]) => `${CNT[k].ic} ${cntLv(k, v)}`);
      if (th.stroke) b.push(`🎚️ ${STROKE_L[th.stroke]}`);
      if (ch && +ch.kegel) b.push(`💪 ${+ch.kegel}`);
      return b.length ? `<span class="st-tr st-cnt" title="Durum sayaçları: bazı olaylar bunlara göre açılır (Olay Kitabı · Durum sayaçları)">${b.join(' · ')}</span>` : '';
    }
    function toySheet(ch) {
      const u = (th.undress || {})[ch.id] || {}, o = outfitOf(ch), first = String(ch.name || '').split(' ')[0], st = ch.stretch || 0, now = ch.life || 0;
      const worn = ['tipa', 'oyuncak'].map(s => [s, clItem(o[s])]).filter(([s, x]) => x && !slotOff(u, s));
      const mins = s => { const at = s === 'tipa' ? u.plugAt : u.toyAt; return at == null ? '' : ` · ${Math.max(0, now - at)} dk`; };
      const nx = [25, 50, 75, 100].find(k => k > st), mine = toysOf(ch);
      const li = t => `<li>${t}</li>`;
      sheet(`<div class="sheet-grip"></div><h3>💎📳 Oyuncaklar · ${esc(first)}</h3>
        <ul>${li(`💎 Açılma ${st}/100${nx ? ` · ${nx}'te: ${esc(STRETCH_SAY[nx])}` : ''}`)}
        ${worn.length ? worn.map(([s, x]) => li(`${x.emoji} ${esc(x.name)} takılı${mins(s)}`)).join('') : li('🔗 Takılı tıpa / oyuncak yok')}
        ${li(`📳 Titreşim ${th.vib || 0}/${VIB_LV.length - 1} · ${esc(VIB_LV[th.vib || 0])}${th.vibMode ? ` · ${th.vibMode === 'dalga' ? '🌊 dalga' : '🎲 rastgele'}` : ''}`)}
        ${li(`📲 Kumanda ${th.vibBy === 'o' ? 'onda' : 'sende'} · 🔋 Pil %${th.batt == null ? 100 : th.batt}`)}
        ${th.sealed ? li('🔒 Mühürlü: ön tıpa çıkana kadar içinde') : ''}${th.beads ? li(`📿 ${th.beads}/5 boncuk içinde`) : ''}${th.benwa ? li(`🔮 Ben Wa ile ${th.benwa} adım`) : ''}</ul>
        <h4>🧰 Koleksiyon</h4><div class="chips">${Object.entries(TOYS).map(([k, [ic, nm]]) => `<span class="chip"${mine.includes(k) ? '' : ' style="opacity:.4"'}>${ic} ${esc(nm)}</span>`).join('')}</div>
        <p class="muted" style="margin:8px 4px 0">Soluk olanlar yok: 🛒 Toy Shopping olayı ya da CarmenShop siparişi ekler.</p>`, 'light');
    }
    function accWear(ch, e) {
      const und = th.undress = th.undress || {}, u = und[ch.id] = und[ch.id] || {}, a = ACC_EV[e.title], o = outfitOf(ch);
      if (a) {
        const [s, id, force] = a;
        if (!clItem(o[s]) || (force && clItem(id))) ch.outfit = { ...o, [s]: id };
        const x = clItem(ch.outfit[s]);
        if (!x || (o[s] === x.id && !slotOff(u, s))) return;
        if (u.off) delete u.off[s];
        if (s === 'tipa') u.plugAt = ch.life || 0;
        if (s === 'oyuncak') { u.toyAt = ch.life || 0; delete th.benwa; }
        if (!(ch.wardrobe || []).includes(x.id)) ch.wardrobe = [...(ch.wardrobe || []), x.id];
        notify(`${x.emoji} ${x.name} takıldı`, '🔗');
        return;
      }
      const tp = clItem(o.tipa);
      if (tp && !slotOff(u, 'tipa') && isPosEv(e) && (e.tags || []).some(t => lowTag(t) === (tp.id === 'onplug' ? 'vajinal' : 'anal'))) {
        undressSlots(u, ['tipa']);
        notify(`${tp.emoji} ${tp.name} çıkarıldı`, '🔗');
      }
    }
    // 🗣️ aksesuar komutu: tak = o parça (yoksa gardırobundaki / varsayılan) takılır, gardıroba girer · çıkar = o yuva çıkar (bu sohbette)
    function accCmd(ch, rid, text) {
      const m = /^r_cmd_acc(tak|cikar)/.exec(rid || ''), low = String(text || '').toLocaleLowerCase('tr');
      const hit = m && ch && ACC_WORDS.find(([re]) => re.test(low));
      if (!hit) return '';
      const [, s, id0] = hit, und = th.undress = th.undress || {}, u = und[ch.id] = und[ch.id] || {}, o = outfitOf(ch), cur = clItem(o[s]), w = ch.wardrobe || [];
      if (m[1] === 'cikar') {
        if (!cur || slotOff(u, s)) return pickOne(['Takılı değil ki 😏', 'Onu zaten çıkardım 🙈', 'Üstümde öyle bir şey yok 😇']);
        undressSlots(u, [s]);
        save();
        return pickOne(cur.off) || '';
      }
      const id = id0 || (cur ? cur.id : (w.map(clItem).find(x => x && x.slot === s) || {}).id || ACC_DEF[s]), x = clItem(id);
      if (!x) return '';
      if (cur && cur.id === id && !slotOff(u, s)) return pickOne(['Zaten takılı, bak 😏', 'Hiç çıkarmadım ki 😈', 'Takılı duruyor 🙈']);
      ch.outfit = { ...o, [s]: id };
      if (u.off) delete u.off[s];
      if (!w.includes(id)) ch.wardrobe = [...w, id];
      save();
      return pickOne(x.t) || '';
    }
    /* 👗 "kalem eteğini giy", "kırmızı elbiseni giyer misin": giyme emri + clothes.js'teki bir parçanın adı → o parça giyilir (bu sohbette çıkmışsa geri gelir).
     * Adın son kelimesi (isim) mesajda geçmeli; en çok kelimesi tutan, eşitlikte gardırobundaki / şu an giydiği önce. Dönüş: cevap ya da '' */
    const WEAR_RE = /(^|[\s,.!?'’])giy(?=$|[\s,.!?]|sene|siene|er ?mi|ebilir|meni|meyi|in(?=$|[\s,.!?])|iver)/;
    function wearCmd(ch, text) {
      const low = String(text || '').toLocaleLowerCase('tr');
      if (!ch || !ch.id || !WEAR_RE.test(low) || /giy(me|mi)(?!ni|yi)/.test(low)) return '';
      const ws = low.replace(/[^a-zçğıöşü0-9\s]/g, ' ').split(/\s+/).filter(Boolean);
      const stem = w => w.length > 3 ? w.slice(0, -1) : w, has = w => ws.some(x => x.startsWith(stem(w)));
      const o = outfitOf(ch), wr = ch.wardrobe || [];
      const hits = CL.items.map(x => { const nw = x.name.toLocaleLowerCase('tr').replace(/[^a-zçğıöşü0-9\s]/g, ' ').split(/\s+/).filter(w => w.length > 1); return { x, nw, n: nw.filter(has).length }; })
        .filter(h => h.nw.length && has(h.nw[h.nw.length - 1]))
        .map(h => ({ ...h, sc: h.n * 10 + (h.n === h.nw.length ? 5 : 0) + (wr.includes(h.x.id) ? 2 : 0) + (o[h.x.slot] === h.x.id ? 1 : 0) }));
      if (!hits.length) return '';
      const top = Math.max(...hits.map(h => h.sc)), x = pickOne(hits.filter(h => h.sc === top)).x, s = x.slot;
      const und = th.undress = th.undress || {}, u = und[ch.id] = und[ch.id] || {};
      if (o[s] === x.id && !slotOff(u, s)) return pickOne(['Zaten üstümde, bak 😏', `${x.name} hâlâ üstümde 🙈`, 'Onu zaten giyiyorum 😇']);
      ch.outfit = { ...o, [s]: x.id, ...(s === 'elbise' ? { ust: '', alt: '' } : ['ust', 'alt'].includes(s) && o.elbise ? { elbise: '' } : {}) };
      dressSlots(u, [s]);
      if (u.torn) delete u.torn[s];
      if (!wr.includes(x.id)) ch.wardrobe = [...wr, x.id];
      save();
      return [pickOne(['Tamam, hemen 😏', 'Senin için 😇', 'Peki, değiştiriyorum 🙈', 'Bir dakika… 😌']), pickOne(x.t) || `${x.emoji} ${x.name} üstümde`].join(' ');
    }
    function wearSay(text) {
      lockInput(true, (c.name || '').split(' ')[0]);
      box.insertAdjacentHTML('beforeend', `<div class="msg her" id="botTyping">${avatar(c, 36)}<div class="bubble"><span class="typing-dots"><i></i><i></i><i></i></span></div></div>`);
      box.scrollTop = box.scrollHeight;
      botTimer = setTimeout(() => {
        const t = $('#botTyping'); if (t) t.remove();
        list.push({ id: Store.uid(), from: 'her', text, ts: Math.max(Date.now(), (list[list.length - 1] || {}).ts + 1 || 0) });
        save(); draw(); refreshList(); drawHero(); lockInput(false); drawComposer();
      }, 900);
    }
    // 👗 penetrasyonlu pozisyon (vajinal / anal) için alt taraf hâlâ giyiliyse önce yazılacak soyunma olayı (yoksa null)
    function undressFirst(e, ch) {
      if (!ch || !isPosEv(e) || !(e.tags || []).some(t => ['vajinal', 'anal'].includes(lowTag(t))) || !outfitItems(ch).length) return null;
      const u = (th.undress || {})[ch.id] || {}, o = outfitOf(ch);
      if (!UNDRESS_CMD.tanga.some(s => clItem(o[s]) && !slotOff(u, s))) return null;
      return allEvents().find(x => x.title === 'Take Off Panties') || null;
    }
    const CLOTHED_SAY = ['{K} hâlâ üstümde ama her şeyi hissediyorum 🥵', '{K} o kadar ince ki… sanki hiç yok 😩', 'Çıkarmadan, {k} üstünden… daha da tahrik edici 😈',
      '{K} ıslanmaya başladı, fark ettin mi? 🙈💦', '{K} sürtündükçe yanıyorum 🔥', 'Sakın çıkarma, {k} böyle kalsın 😏'];
    function wearPart(ch, opts, rid) {
      if (!ch) return '';
      const und = th.undress = th.undress || {}, u = und[ch.id] = und[ch.id] || {}, low = s => String(s || '').toLocaleLowerCase('tr');
      const t = low(opts.olay), e = t && allEvents().find(x => low(x.title) === t);
      // 🎭 fantezi / rol olunca uygun kostüm (gardırobundaki önce) ya da hazır kombin giyilir; bu sohbette yeniden soyunabilir
      // (fantezinin kendi soyunma olayı, ör. Rahibe – Cübbe Altı: kostüm yeniden giyilmez, aşağıda dressSay cümlesi)
      if (opts.events && e && isFant(e) && !DRESS_EV[e.title]) {
        const key = fantKey(e), w = ch.wardrobe || [], cos = CL.items.filter(x => x.fant === key), mine = cos.filter(x => w.includes(x.id));
        const x = pickOne(mine.length ? mine : cos), cb = (CL.combos || []).find(k => k.fant === key);
        if (x) ch.outfit = { ...outfitOf(ch), ust: '', alt: '', elbise: x.id };
        else if (cb) ch.outfit = { ust: '', alt: '', elbise: '', sutyen: '', tanga: '', corap: '', ...cb.parts };
        else return '';
        und[ch.id] = {};
        save();
        return x ? pickOne(x.t) : pickOne(cb.say);
      }
      // 👗 bu turda yazılan soyunma / giyinme olayının parça parça cümlesi (eventMessages → dressDo); komutla geldiyse de bu söylenir
      const ds = (th.dressSay || {})[ch.id];
      if (ds) delete th.dressSay[ch.id];
      // eski "Sütyenini / Tangını çıkar" kuralları (r_cmd_sutyen / r_cmd_tanga): cevapları zaten parçayı anlatır ({cevap:…}); burada sadece durum
      const old = /^r_cmd_(sutyen|tanga)(_|$)/.exec(rid || '');
      if (old) { if (!ds) { undressSlots(u, UNDRESS_CMD[old[1]]); save(); } return ''; }
      const uc = DRESS_CMD_RE.exec(rid || '');
      // kıyafeti tanımlı değilse: komutun kendi cevabı yeter, olayda genel bir cümle
      if (ds) return ds.t || (uc ? '' : pickOne(DRESS_CMD[ds.k] ? ['Toparlanıyorum… ama aklım hâlâ sende 😌', 'Giyindim işte, mutlu musun? 😇', 'Üstümü düzelttim 🙈']
        : ['Yavaş yavaş soyunuyorum, gözüm sende 😏', 'Bak, hepsi yerde 🙈', 'Beğendin mi? 😈', 'Üstümde bir şey kalmıyor… 🥵']));
      if (uc) return dressDo(ch, uc[1] || uc[2]);
      // 📍 Mekanda olayı (Odaya girdi, Masaya uzandı…): kendi kuralı yok, mekana göre bir cümle
      if (opts.events && e && SPOT_SAY[e.id]) return pickOne(SPOT_SAY[e.id]);
      if (!outfitItems(ch).length) return '';
      // 👗 giyinikken pozisyona geçince (o bölge hiç açılmadıysa): "Etek hâlâ üstümde 😳" (+ %50 soyunma cümlesi)
      const RUSH = ['{K} hâlâ üstümde 😳 Bu kadar mı sabırsızsın?', 'Üstümde {k} varken mi? 😳', 'Dur! {K} yırtılacak, sabırsız 😈', 'Bir dakika… {k} daha üstümde 🙈',
        'Soymadan mı başlıyorsun? {K} bile yerinde 😏', '{K} üstümdeyken… ay, bu kadar mı azdın? 🥵', 'Hiç soymadın beni, {k} hâlâ yerinde 😳'];
      const once = (zone, kind, pos) => {
        if (u[zone]) return '';
        const x = pos && dressedAt(ch, zone, u), rush = x && x.style !== 'k' && clFill(pickOne(RUSH), x);
        u[zone] = 1;
        return rush ? [rush, Math.random() < .5 ? wearLine(ch, kind, zone) : ''].filter(Boolean).join(' ') : wearLine(ch, kind, zone);
      };
      if (/^r_cmd_meme/.test(rid)) return once('gogus', 'show');
      if (/^r_cmd_(kalca|kaldir)/.test(rid)) return once('kalca', 'show');
      if (rid === 'r_cmd_goster') return [once('gogus', 'off'), once('kalca', 'off')].filter(Boolean).join(' ');
      if (!t) return '';
      if (t === 'show tits') return once('gogus', 'show');
      if (t === 'show ass') return once('kalca', 'show');
      const dz = { 'dressed tit cumshot': 'gogus', 'dressed ass cumshot': 'kalca', 'dressed leg cumshot': 'bacak' }[t];
      if (dz) return cumWearLine(ch, dz);
      // 💦 diğer boşalmalar: o bölgede hâlâ üstündeyse parçaya göre (%85)
      if (e && catOfEv(e).label === 'Cumming') {
        const cz = cumZoneOf(t), x = cz && dressedAt(ch, cz, u);
        return x && Math.random() < .85 ? cumWearOf(x, cz, 'hers') : '';
      }
      // 🤱 Nursing: göğüs kendiliğinden açılır (emzirme kıyafetinde "show" cümlesi)
      if (e && low(catOfEv(e).label) === 'nursing') return once('gogus', 'show');
      if (!e || !isPosEv(e)) return '';
      const cat = low(catOfEv(e).label), tags = (e.tags || []).map(low);
      if (cat === 'foreplay') return !u.gogus && !u.kalca && Math.random() < .3 ? wearLine(ch, 't', 'any') : '';
      // 👖 kıyafetli sürtme: soyulmaz, üstündeki parçanın adıyla bir cümle
      if (tags.includes('kıyafet')) { const x = dressedAt(ch, tags.includes('bacak') ? 'bacak' : 'kalca', u); return x && Math.random() < .5 ? clFill(pickOne(CLOTHED_SAY), x) : ''; }
      if (tags.includes('göğüs')) return once('gogus', 'off', true);
      if (tags.includes('vajinal') || tags.includes('anal') || tags.includes('kalça') || cat === 'eat') return once('kalca', 'off', true);
      return '';
    }
    const MOAN = {
      pre: ['Ahhh… ', 'Ahh ', 'Off… ', 'Mmmh… ', 'Ohh… ', 'Ahhh evet… ', 'Of of… ', 'Hmmm… '],
      now: [' Devam et… ahhh 😩', ' Harikasın 🥵', ' Durma… 😩', ' Ben de inliyorum… 🥵', ' Off, harikasın 😩', ' Çok iyisin… ahh', ' Evet… tam böyle 😩', ' Sakın durma 😵‍💫', ' Mmm, bayılıyorum 🥵', ' Ahh {sen}… 😩'],
      sonra: [' Harikaydın… ahhh 😩', ' Off… ne güzeldi 🥵', ' Hâlâ titriyorum 😵‍💫', ' Mmm… harikasın 💗', ' Nefesim hâlâ kesik… 😩']
    };
    function moanParts(parts, phase) {
      if (!phase || !parts.length) return;
      const vars = { sen: hitapOf(byId(chatCharIds()[0]) || {}) }, low = s => String(s || '').toLocaleLowerCase('tr');
      if (phase === 'sexnow' && Math.random() < .3 && !/^(ah|of|mm|oh|hm)/.test(low(parts[0]))) parts[0] = pickOne(MOAN.pre) + parts[0];
      else if (Math.random() < .28) { const last = parts.length - 1, tail = pickOne(MOAN[phase === 'sexnow' ? 'now' : 'sonra']).replace('{sen}', vars.sen); if (!low(parts[last]).includes(low(tail).trim().split(/[ …,]/)[0])) parts[last] += tail; }
    }
    /* 🔥 sevişme anı: son 12 mesajdaki en son olay bir pozisyon / Mode / fantezi ise 'sexnow', boşalma ya da orgazm ise 'sexsonra', yoksa '' */
    const sexPhase = () => {
      const ms = list.filter(m => m.from !== 'sys').slice(-12), all = allEvents(), low = s => String(s || '').toLocaleLowerCase('tr');
      for (let i = ms.length - 1; i >= 0; i--) {
        const e = ms[i].ev && all.find(x => x.id === ms[i].ev);
        if (!e) continue;
        if (low(e.title) === 'orgazm' || (e.tags || []).some(t => low(t) === 'boşalma')) return 'sexsonra';
        if (isPosEv(e) || isFant(e) || low(catOfEv(e).label) === 'mode') return 'sexnow';
      }
      return '';
    };
    // 📍 sohbetin şu anki mekanı (son mekan kartı) → PLACE_KEY anahtarı
    const placeKey = () => { const s = lastScene(); return (s && PLACE_KEY[s.scene.place]) || ''; };
    // yazılan olaylarda bir Mekân olayı varsa ve şimdiki mekan ona uymuyorsa geçilecek mekan kartı (yoksa null)
    const placeMove = picked => {
      const s = lastScene(), pe = picked.map(x => placeEvOf(catOfEv(x.e))).find(Boolean);
      if (!pe || placeFits(pe, s && s.scene)) return null;
      const p = pe.to.place && allPlaces().find(x => x.id === pe.to.place);
      return p ? { place: p.id, icon: p.icon, name: p.name, hint: pickOf(p.hints) } : pe.to.place ? null : { ...pe.to };
    };
    /* 🗺️ Mekan akışı (PLACE_FLOW): onun mekan önerisi (placeOffer), durunca ipucu (idleHint), {yer} (fillYer), gün dilimi (dayKey, clockTick),
     * açık mekanda gerilim (riskStep, th.risk), * ile / ⚡ çubuğundan mekan seçme (plSug, goPlace) */
    const plLow = s => { s = String(s || ''); return s.charAt(0).toLocaleLowerCase('tr') + s.slice(1); };
    const yerText = () => { const s = lastScene(); return s && s.scene.name ? plLow(s.scene.name) : 'burada'; };
    const fillYer = s => { s = String(s || ''); const up = s.startsWith('{yer}'); s = s.replace(/\{yer\}/g, yerText()); return up ? s.charAt(0).toLocaleUpperCase('tr') + s.slice(1) : s; };
    // buraya gelindiği kart (ipucu olmayan son mekan kartı) · sohbet saati (saat kapalıysa gerçek saat) · gün dilimi (PLACE_FLOW.day)
    const arriveIdx = () => { for (let i = list.length - 1; i >= 0; i--) if (list[i].scene && !list[i].scene.kind) return i; return -1; };
    const plHour = () => clockOn() ? Math.floor((((clockNow() % 1440) + 1440) % 1440) / 60) : new Date().getHours();
    const dayKey = h => { const D = PLACE_FLOW.day; return h >= 21 || h < 6 ? D[0] : h < 11 ? D[1] : h < 17 ? D[2] : D[3]; };
    const plCard = p => ({ place: p.id, icon: p.icon, name: p.name, hint: pickOf(p.hints) });
    const plOk = () => { const cur = ((lastScene() || {}).scene || {}).place, h = plHour(); return p => !!p && p.id !== cur && inHours(p.hours, h); };
    const plIds = (ids, ok) => (ids || []).map(id => allPlaces().find(p => p.id === id)).filter(ok);
    // önerilecek mekan: aday listesi (zincir / gün dilimi / güvenli) ile kişiliğin sevdikleri kesişirse çoğu zaman o; şu anki ve bu saatte olmayanlar hariç
    function plPick(ids, ch) {
      const ok = plOk(), a = plIds(ids, ok), b = plIds(((ch || {}).traits || []).flatMap(t => PLACE_FLOW.per[t] || []), ok), both = a.filter(p => b.includes(p));
      return both.length && Math.random() < .7 ? pickOf(both) : b.length && Math.random() < (a.length ? .3 : .5) ? pickOf(b) : a.length ? pickOf(a) : pickOf(allPlaces().filter(ok)) || null;
    }
    /* 💡 onun mekan önerisi (evet → mekan kartı): gerilim dolduysa hep (risk, güvenli yerler) · en az 10 mesaj arayla: bitişten sonra %35 (sonra, chain),
     * gün dilimi değiştiyse %50 (saat) · bu mekanda 7+ olay olduysa %30 (tekdur). Döner: baloncuklar ya da null */
    function placeOffer(ch, opts) {
      if (!ch || ch === GHOST || group || cs.playing) return null;
      const n = list.length, cool = n - (th.plAskAt == null ? -99 : th.plAskAt) >= 10;
      // 🦄 süren fantezi: sevdiği mekanlar adaylara karışır (risk hariç %50 yalnız onlar), cümle %50 fanteziden (fant nedeninde hep)
      const F = placeFx(fxNow()), here = ((lastScene() || {}).scene || {}).place, fev = opts.events && allEvents().find(e => e.title === opts.olay);
      let why = '', ids = null;
      if (th.riskMove) { why = 'risk'; ids = PLACE_FLOW.safe; th.riskMove = false; }
      else if (!cool) return null;
      else if (opts.climax && Math.random() < .35) { why = 'sonra'; ids = PLACE_FLOW.chain[placeKey()] || PLACE_FLOW.chain._; }
      else if (th.dilimNew) { const d = PLACE_FLOW.day.find(x => x[0] === th.dilimNew); th.dilimNew = null; if (d && Math.random() < .5) { why = 'saat'; ids = d[3]; } }
      if (!why && F && fev && isFant(fev) && !F.pl.includes(here) && Math.random() < .4) { why = 'fant'; ids = F.pl; }
      if (!why && opts.events && !opts.climax && list.slice(arriveIdx() + 1).filter(m => m.from === 'me' && m.ev).length >= 7 && Math.random() < .3) why = 'tekdur';
      if (!why) return null;
      if (F && why !== 'risk' && why !== 'fant') ids = Math.random() < .5 ? F.pl : [...F.pl, ...(ids || [])];
      const p = plPick(ids, ch);
      if (!p) return null;
      th.plAskAt = n;
      th.botAsk = { t: 'istek', w: 'mekan', pl: plCard(p) };
      const pers = why === 'tekdur' ? (ch.traits || []).map(t => (WANT_PER[t] || {}).mekan).filter(Boolean) : [];
      const line = F && why !== 'risk' && (why === 'fant' || Math.random() < .5) ? pickOf(F.ask)
        : pers.length && Math.random() < .4 ? pickOf(pickOf(pers)) : pickOf(PLACE_FLOW.ask[why]);
      return [line.replace(/\{pl\}/g, plLow(p.name)).replace(/\{ic\}/g, p.icon)];
    }
    // 💤 sohbet durunca (son olaydan / karttan beri 4+ mesaj, sevişmiyorken) bulunduğun mekandan bir ipucu notu ya da küçük an; en az 8 mesaj arayla
    function idleHint() {
      const s = lastScene(), p = s && allPlaces().find(x => x.id === s.scene.place);
      if (!p || cs.playing || sexPhase() === 'sexnow') return false;
      const n = msgCount();
      if (th.idleAt != null && n - th.idleAt < 10) return false;
      let k = list.length - 1;
      while (k >= 0 && !list[k].ev && !list[k].scene) k--;
      if (list.slice(k + 1).filter(m => m.from !== 'sys').length < 4) return false;
      const used = new Set(list.slice(Math.max(0, arriveIdx())).filter(m => m.scene).map(m => m.scene.hint));
      const left = p.hints.filter(h => !used.has(h)), mo = (Stories.MOMENTS || []).filter(h => !used.has(h));
      const hint = left.length && (!mo.length || Math.random() < .6) ? pickOf(left) : mo.length ? pickOf(mo) : '';
      if (!hint) return false;
      th.idleAt = n;
      list.push(sceneMsg({ place: s.scene.place, icon: s.scene.icon, name: s.scene.name, hint, kind: 'hint' }));
      return true;
    }
    /* 📰 durum kartları (stNoteLvl 0 kapalı / 1 az / 2 çok): olaydan önce stSnap, sonra stateStep farkı karta çevirir (from 'sys' + st { k, ch: çipler }).
     * Eşik geçilince bir kez: 💦 bitiş özeti · 👗 soyunma · 🥴 Zevk 50/80/95 · 💥 mod · 💜 yeni iz · 🔋 pil 20/0 · 🤝❤️ Güven/Aşk 25/50/75/100 · 🕰️ 3+ saat ara.
     * Az: tur başına 1 kart, en az 3 mesaj arayla (bitiş hep) · Çok: tur başına 2, arasız. Sıra = ST_ORDER. Dokununca 📊 durum kartı açılır */
    const stP = l => allParams().find(p => lowTag(p.label) === l);
    function stSnap() {
      const z = stP('zevk'), cu = stP('cum'), g = stP('güven'), a = stP('aşk'), me = S().user || {};
      // karakter değerleri: 🍷 sarhoşluk · 😤 kıskançlık · 🕵️ şüphe · 📜 kural ihlali · 🍼 süt; 🤰 hamile / hafta, 🩸 döngü evresi
      const PV = { dr: stP('sarhoşluk'), kc: stP('kıskançlık'), su: stP('şüphe'), ih: stP('kural ihlali') || allParams().find(p => p.id === 'ihlal'), mi: stP('süt') };
      return { ts: (list[list.length - 1] || {}).ts || 0, z: z ? paramVal(me, z) : null, cum: cu ? paramVal(me, cu) : null, mode: th.mode || '', batt: th.batt == null ? 100 : th.batt, sleep: th.sleep,
        ch: members().filter(ch => ch && ch !== GHOST).map(ch => { const u = (th.undress || {})[ch.id], o = { id: ch.id, off: dressRows(ch, u).filter(r => r.off).map(r => r.x.name), st: dressState(ch, u), mk: marksOf(ch).length, g: g ? paramVal(ch, g) : null, a: a ? paramVal(ch, a) : null,
          preg: !!(ch.fields || {}).hamile, pw: (ch.fields || {}).hamile ? pregWeek(ch) : 0, cyc: (ch.fields || {}).hamile ? '' : cyclePhase(ch) };
          Object.keys(PV).forEach(k => { o[k] = PV[k] ? paramVal(ch, PV[k]) : null; });
          return o; }) };
    }
    function stateStep(s0, evs, n0) {
      const lvl = stNoteLvl();
      if (!lvl || !s0 || cs.playing) return;
      const s1 = stSnap(), out = [], nm = id => String((byId(id) || GHOST).name || '').split(' ')[0];
      const up = (a, b, t) => a != null && b != null && a < t && b >= t, down = (a, b, t) => a != null && b != null && a >= t && b < t;
      const add = (k, text, ch) => out.push({ k, text, ch: (ch || []).filter(Boolean) });
      // 💬 onun ağzından: ST_SAY[k] "emoji|cümle" ({x} = çıkan parça), grupta başında adı
      const herSay = (k, id, x) => { const [ic, ln] = pickOf(ST_SAY[k]).split('|'), s = ln.replace(/\{x\}/g, x || ''); return `${ic} ${group && id ? nm(id) + ': ' : ''}"${s.charAt(0).toLocaleUpperCase('tr') + s.slice(1)}"`; };
      const her0 = (s1.ch[0] || {}).id;
      const fin = evs.filter(e => (e.tags || []).some(t => lowTag(t) === 'boşalma'));
      // 💦 bitiş: kondom yırtıldıysa / hap varsa ona göre, yoksa içine · dışarı · genel
      if (fin.length) {
        const oc = list.slice(n0).map(m => m.scene && m.scene.outcome && !m.scene.outcome.blocked && m.scene.outcome.text).filter(Boolean).join(' '), tg = fin[fin.length - 1].tags || [];
        const fk = /💥|yırt/i.test(oc) ? 'finYirtik' : /💊|hap/i.test(oc) ? 'finHap' : tg.some(t => /içine|creampie/i.test(t)) || /creampie|inside/i.test(fin[fin.length - 1].title) ? 'finIcine' : 'fin';
        add('fin', herSay(fk, (s1.ch[0] || {}).id));
      }
      s1.ch.forEach(c1 => {
        const c0 = s0.ch.find(x => x.id === c1.id);
        if (!c0) return;
        const gone = c1.off.filter(x => !c0.off.includes(x));
        if (gone.length) add('und', herSay(c1.st === 'çıplak' ? 'undCiplak' : 'undYari', c1.id, gone[gone.length - 1].toLocaleLowerCase('tr')));
        if (c1.mk > c0.mk) add('mk', herSay('mk', c1.id));
        // 🤝❤️ "Artık sana daha çok güveniyorum"
        ['g', 'a'].forEach(f => {
          const t = [100, 75, 50, 25].find(t => up(c0[f], c1[f], t)), d = [25, 50, 75, 100].find(t => down(c0[f], c1[f], t));
          if (t || d) add('feel', herSay(f + (t ? 'Up' : 'Dn'), c1.id));
        });
        // 🍷 😤 🕵️ 30 / 60 / 90 · 📜 ihlal arttı · 🍼 süt 80 / 95
        [['dr', 'drunk'], ['kc', 'jeal'], ['su', 'sus']].forEach(([f, k]) => { const t = [90, 60, 30].find(t => up(c0[f], c1[f], t)); if (t) add(k, herSay(k + t, c1.id)); });
        if (c1.ih != null && c0.ih != null && c1.ih > c0.ih) add('sus', herSay('ihlal', c1.id));
        const mt = [95, 80].find(t => up(c0.mi, c1.mi, t));
        if (mt) add('milk', herSay('milk' + mt, c1.id));
        // 🤰 yeni hamile · hafta ilerleyince üç dönemden biri (az: sadece dönem değişince) · 🩸 döngü evresi değişince
        if (c1.preg && !c0.preg) add('preg', herSay('pregNew', c1.id));
        else if (c1.preg && c1.pw > c0.pw) { const tri = w => w >= 27 ? 3 : w >= 13 ? 2 : 1; if (lvl > 1 || tri(c1.pw) !== tri(c0.pw)) add('preg', herSay('preg' + tri(c1.pw), c1.id)); }
        if (c1.cyc && c0.cyc && c1.cyc !== c0.cyc) add('cyc', herSay('cyc_' + c1.cyc, c1.id));
      });
      // 😴 uyku derinliği azaldı / uyandı · 💇‍♀️ saç olayı · 🧠 olay hafızası tuttu (th.memLast)
      if (s0.sleep > 0 && !s1.sleep) add('sleep', herSay('sleepWake', her0));
      else if (s0.sleep > 0 && s1.sleep < s0.sleep) add('sleep', herSay('sleepStir', her0));
      if (evs.some(e => (e.tags || []).some(t => lowTag(t) === 'saç'))) add('hair', herSay('hair', her0));
      if (th.memLast) add('mem', herSay('mem', her0));
      // 🔁 bu karakterle ilk kez (pozisyon / fantezi / bitiş; c.stFirst ilk kullanımda bu sohbetin olaylarıyla dolar) · ❤️ / 💔 olay (sohbet başına bir kez, th.stLk) · 🦄 fantezi bu sohbette ilk kez
      const hc = byId(her0);
      if (hc && hc !== GHOST && !group) {
        if (!hc.stFirst) hc.stFirst = [...new Set(list.slice(0, n0).map(m => m.ev).filter(Boolean))];
        const nw = evs.filter(e => (isPosEv(e) || isFant(e) || fin.includes(e)) && !hc.stFirst.includes(e.id));
        evs.forEach(e => { if (!hc.stFirst.includes(e.id)) hc.stFirst.push(e.id); });
        if (nw.length && Math.random() < .5) add('first', herSay('first', her0));
        const seen = th.stLk = th.stLk || [], lk = evs.find(e => (hc.likes || []).includes(e.id) && !seen.includes(e.id)), dk = evs.find(e => (hc.dislikes || []).includes(e.id) && !seen.includes(e.id));
        if (lk) { seen.push(lk.id); add('like', herSay('like', her0)); }
        else if (dk) { seen.push(dk.id); add('like', herSay('dislike', her0)); }
        const fe = evs.find(e => isFant(e) && !list.slice(0, n0).some(m => m.ev === e.id));
        if (fe) add('fant', herSay('fant', her0));
      }
      // 🥴 senin Zevk'in: o fark eder ("Dayanamıyorsun, değil mi?") · 💥 mod: çarpan arttıysa sertleşti · 🔋 pil
      const zt = [95, 80, 50].find(t => up(s0.z, s1.z, t));
      if (zt && !fin.length) add('z', herSay('z' + zt, her0));
      if (s1.mode && s1.mode !== s0.mode) add('mode', herSay(modeMulOf(s1.mode) >= modeMulOf(s0.mode) ? 'modeUp' : 'modeDn', her0));
      if (s0.batt > 0 && s1.batt === 0) add('batt', herSay('battOff', her0));
      else if (s0.batt > 20 && s1.batt <= 20) add('batt', herSay('battLow', her0));
      // 🍒🍑 pozisyonda bedenine göre ("Kalçam her darbede dalgalanıyor"): en az 6 mesaj arayla, az %20 / çok %35
      const bd = her0 && evs.some(isPosEv) && (th.bodyAt == null || list.length - th.bodyAt >= 6) && Math.random() < (lvl > 1 ? .35 : .2) ? stBody(byId(her0)) : [];
      if (bd.length) { th.bodyAt = list.length; const [ic, ln] = pickOf(ST_BODY[pickOf(bd)].sx).split('|'); add('body', `${ic} ${group ? nm(her0) + ': ' : ''}"${ln}"`); }
      if (s0.ts && Date.now() - s0.ts > 3 * 3600e3) add('ara', herSay('ara', her0));
      if (!out.length) return;
      const n = list.length, cool = lvl > 1 || th.stAt == null || n - th.stAt >= 3;
      out.sort((a, b) => ST_ORDER.indexOf(a.k) - ST_ORDER.indexOf(b.k))
        .filter(x => cool || x.k === 'fin').slice(0, lvl > 1 ? 2 : 1)
        .forEach((x, i) => { list.push({ id: Store.uid(), from: 'sys', text: x.text, st: { k: x.k, ch: x.ch }, ts: nowTs() + 1 + i }); th.stAt = n; });
    }
    /* 📰 onun hareketi (botReply): soru / istek / mekân önerisi sorarken (son baloncuğun önünde), 💐 iltifat ve 🔥 azgın söze tepki,
     * 🔥 Şehvet / 💗 Uyarılma ≥ 60 iken sevişmeden önce bazen kendiliğinden (ilk baloncuğun önünde). Havuz ST_GEST; çıplaksa / sevişirken ayrı havuz.
     * Az: en az 4 mesaj arayla, kendiliğinden %15 · Çok: 2 mesaj, %30. Döner: { at: 0 | -1 (son), text } ya da null */
    function stGest(ch, rule, ask) {
      const lvl = stNoteLvl();
      if (!lvl || !ch || ch === GHOST || cs.playing) return null;
      const n = list.length, sp = sexPhase(), cat = lowTag((rule || {}).category || ''), rude = String((rule || {}).id || '').startsWith('r_rude');
      const rv = l => { const p = stP(l); return p ? paramVal(ch, p) : 0; }, hot = Math.max(rv('şehvet'), rv('uyarılma'));
      const cool = th.gestAt == null || n - th.gestAt >= (lvl > 1 ? 2 : 4);
      if (!cool) return null;
      let k = '', at = 0;
      const rid = String((rule || {}).id || '');
      // ❔ onun sorusu: konusuna göre onun ağzından (ST_QHER) · ❓ senin soruna: bölümüne / 🔒 özel oluşuna göre (ST_QME), cevabının önünde
      if (ask && ask.t !== 'istek') { th.gestAt = n; return { at: -1, text: stQuote(stPick(ch, 'qher', ST_QHER[stAskGrp(ask.t)] || ST_QHER.soru)) }; }
      if (!ask && /^r_q\d?_/.test(rid)) { th.gestAt = n; return { at: 0, text: stQuote(stPick(ch, 'qme', ST_QME[stQmeGrp(rid)] || ST_QME.hayat)) }; }
      if (ask) { k = ['mekan', 'plan', 'sahne'].includes(ask.w) ? 'mekan' : 'istek'; at = -1; }
      else if (!rude && /iltifat/.test(cat)) k = hot >= 50 ? 'sicak' : 'ovgu';
      else if (!rude && cat === 'azgın konuşma') k = 'azgin';
      else if (!sp && hot >= 60 && Math.random() < (lvl > 1 ? .3 : .15)) k = 'sicak';
      // 🌍 memleketinden bir şey (sevişmeden, kendiliğinden): az %8 / çok %15
      if (!k && !sp && !rude && Math.random() < (lvl > 1 ? .15 : .08)) { const L = ST_ORIGIN[regKeyOf(ch)]; if (L) { th.gestAt = n; return { at: 0, text: stQuote(pickOf(L)) }; } }
      if (!k) return null;
      const bare = dressState(ch, (th.undress || {})[ch.id]) !== 'giyinik';
      const pool = (sp === 'sexnow' && ST_GEST[k + '_sx']) || (bare && ST_GEST[k + '_ciplak']) || ST_GEST[k];
      th.gestAt = n;
      // 🍒🍑 iltifat / kendiliğinden (sevişmeden): %35 bedenine göre ("Göğüslerim çok sallanıyor yürüdükçe")
      const bd = (k === 'sicak' || k === 'ovgu') && sp !== 'sexnow' ? stBody(ch) : [];
      if (bd.length && Math.random() < .35) return { at, text: stQuote(pickOf(ST_BODY[pickOf(bd)].gen)) };
      return { at, text: stQuote(stPick(ch, k, pool)) };
    }
    /* 👀 açık mekanda gerilim (th.risk { at: varış kartı id, v 0–100 }): pozisyon +18, fantezi +10, Mode +8 (sert modlar +14), diğer olay +5.
     * 40 / 70'te not + onun cümlesi (th.riskSay, bir sonraki cevabının başında), 100'de yakalanırsınız: gerilim sıfırlanır, güvenli bir yere kaçmayı önerir (th.riskMove).
     * Yer değişince sıfırdan başlar; "şşş / sessiz ol" −30 (botReply).
     * 👀 RISK_TAG (Cinema / Bar / Church olayları): mekân açık olmasa da gerilim işler, olay başına +6 fazla; 70 / 100 eşiğinde 📱 kesintiler açıksa
     * o mekânın kesinti havuzundan (FANT_INTERRUPTS.yersinema / yerbar / yerkilise) bir kesinti gelir, cevabı th.fantInt ile */
    const isPublic = sc => !!sc && (PLACE_FLOW.public.includes(sc.place) || (!sc.place && PLACE_FLOW.public.includes(sc.name)));
    const riskTag = e => RISK_TAG.find(([t]) => (e.tags || []).some(x => lowTag(x) === t));
    function riskStep(evs) {
      const ai = arriveIdx(), sc = ai >= 0 ? list[ai].scene : null, rt = evs.map(riskTag).filter(Boolean).pop();
      if (group || (!isPublic(sc) && !rt)) return;
      const at = ai >= 0 ? list[ai].id : 'tag';
      const r = th.risk && th.risk.at === at ? th.risk : (th.risk = { at, v: 0 });
      const low = s => String(s || '').toLocaleLowerCase('tr'), HARD = ['rough', 'brutal', 'bağırtmalı', 'ağlatmalı', 'inletmeli'];
      const d = evs.reduce((a, e) => a + (low(catOfEv(e).label) === 'mode' ? (HARD.includes(low(e.title)) ? 14 : 8) : isPosEv(e) ? 18 : isFant(e) ? 10 : 5) + (riskTag(e) ? 6 : 0), 0);
      const v0 = r.v;
      r.v = Math.min(100, v0 + d);
      const hit = PLACE_FLOW.risk.filter(([t]) => v0 < t && r.v >= t).pop();
      if (!hit) { if (d) notify(`👀 Gerilim ${r.v}/100 · ${rt ? rt[2] : 'açık mekân'}`, '👀'); return; }
      const fp = rt && hit[0] >= 70 && optOn('int', interruptsOn) && !cs.playing && (Stories.FANT_INTERRUPTS || {})[rt[1]];
      if (fp && fp.length) {
        const i = Math.floor(Math.random() * fp.length);
        if (hit[0] === 100) list.push({ id: Store.uid(), from: 'sys', text: pickOf(hit[1]), ts: nowTs() + 1 });
        list.push({ id: Store.uid(), from: 'sys', text: `${fp[i].g} · 👀 ${r.v}/100`, ts: nowTs() + 1 });
        th.interrupt = null; th.fantInt = [rt[1], i]; th.intAt = msgCount();
      } else {
        // 📰 40 / 70: onun ağzından durum notu (ST_SAY.risk40 / risk70); 100'de ya da notlar kapalıyken eski not
        const rq = hit[0] < 100 && stNoteLvl() && ST_SAY['risk' + hit[0]];
        list.push({ id: Store.uid(), from: 'sys', text: rq ? stQuote(pickOf(rq)) : pickOf(hit[1]), ...(rq ? { st: { k: 'risk' } } : {}), ts: nowTs() + 1 });
        th.riskSay = pickOf(hit[2]);
      }
      stateFx('alarm');
      if (c && c !== GHOST) cmParam(c, 'uyarılma', hit[0] === 100 ? -10 : 6);
      if (hit[0] === 100) { r.v = 0; th.riskMove = true; }
    }
    // ⚡ / * önerilen mekanlar: bitişten sonraysa zincir, kişiliğin sevdikleri, gün dilimi, sonra kalanlar (karışık); kart / dilim / faz değişene kadar aynı liste
    let plSugKey = null, plSugList = [];
    function plSug(max) {
      const s = lastScene(), sx = sexPhase(), dk = dayKey(plHour()), fx = fxNow(), key = `${s ? s.id : ''}|${dk[0]}|${sx}|${fx}`;
      if (key !== plSugKey) {
        const ok = plOk(), ch = byId(chatCharIds()[0]) || {}, per = (ch.traits || []).flatMap(t => PLACE_FLOW.per[t] || []), F = placeFx(fx);
        // 🦄 süren fantezinin mekanları en önde
        const pre = [...(F ? sample(F.pl, F.pl.length) : []), ...(sx === 'sexsonra' ? PLACE_FLOW.chain[placeKey()] || PLACE_FLOW.chain._ : []), ...sample(per, per.length), ...sample(dk[3], dk[3].length)];
        plSugList = [...new Set([...plIds(pre, ok), ...sample(allPlaces().filter(ok), allPlaces().length)])];
        plSugKey = key;
      }
      return plSugList.slice(0, max);
    }
    // 📍 * ile ya da ⚡ çubuğundan seçilen mekan: kart düşer, bot açıksa o mekanda ilk cümlesi (PLACE_FLOW.arrive)
    function goPlace(sc) {
      if (cs.busy || cs.playing || !sc) return;
      addScene(sc, 'Mekan değişti');
      notify(`${sc.icon} ${sc.name}`, '📍');
      const F = placeFx(fxNow());
      if (th.bot && !group && c && c !== GHOST) sessSay(fillYer(pickOf(F && Math.random() < .5 ? F.say : PLACE_FLOW.arrive)));
    }
    // 🦄 sohbetteki en son fantezi: başka bir fantezi gelene kadar sürer
    // 🎭 Role-play açıksa sabit rol, yoksa son fantezi
    const rpEv = () => th.rp ? allEvents().find(e => e.id === th.rp) || null : null;
    const fantRecent = () => { const all = allEvents(); return rpEv() || list.filter(m => m.from !== 'sys').map(m => m.ev && all.find(y => y.id === m.ev)).filter(isFant).pop() || null; };
    // 🦄 süren fantezinin anahtarı (grupta yok): ret / korunma / ikna durum cevapları fanteziye özel kuralı önce dener
    const fxNow = () => { if (group) return ''; const f = fantRecent(); return f ? fantKey(f) : ''; };
    // 🎼 Mode olayı olunca ona uygun parça kendiliğinden çalar (⋯ Diğer → 🎼 ile kapatılır)
    const MODE_MUSIC = { gentle: 'ruya', passionate: 'kalp', assertive: 'tutku', rough: 'tutku', brutal: 'tutku', inletmeli: 'gece', 'bağırtmalı': 'tutku', 'ağlatmalı': 'yagmur' };
    function modeMusic(e) {
      if (!MU || !modeMusicOn() || String(catOfEv(e).label).toLocaleLowerCase('tr') !== 'mode') return;
      const id = MODE_MUSIC[String(e.title).toLocaleLowerCase('tr')], tr = id && MU.byId(id);
      if (!tr || th.music === id) return;
      th.music = id;
      syncMusic(true);
      notify(`🎼 ${tr.icon} ${tr.name}`, '🎵');
      const b = $('[data-tool="music"]');
      if (b) b.classList.add('on');
    }
    // 🎨 fantezi olayı olunca sohbet teması ona uyana geçer (Stories.Themes.fantasy); sohbetin teması olarak kalır, 🎨 Tema'dan yine değiştirilebilir
    function fantTheme(e) {
      const ft = isFant(e) && (TH.fantasy || {})[fantKey(e)], cur = themeOf(th, look);
      if (!ft || (cur.bg === ft[0] && cur.bubble === ft[1])) return;
      th.theme = { ...(th.theme || {}), bg: ft[0], bubble: ft[1] };
      applyTheme();
      notify('Sohbet teması fanteziye göre değişti', '🎨');
    }
    /* 📱 rastgele kesintiler (⋯ Diğer → 📱 Kesintiler ile açılıp kapanır): pozisyon ya da fantezi olayından sonra bazen telefon çalar,
     * kapı çalınır, komşu duyar… (%6; bir fantezi sürüyorsa %12; Cheating fantezisi sürüyorsa %22 ve "yakalanma" hâlleri).
     * Karakter "=durum =kes_<tür>" kurallarıyla cevap verir; arka arkaya 8 mesaj içinde bir daha gelmez */
    const INTERRUPTS = [
      { k: 'telefon', n: '📱 Telefon çaldı…', g: '📱 Telefon çaldı… ekranda "Sevgilim ❤️" yazıyor' },
      { k: 'kapi', n: '🚪 Kapı çalındı!', g: '🚪 Kapı çalındı… "Aşkım, anahtarımı unuttum!"' },
      { k: 'komsu', n: '🏠 Duvara vuruldu: "Biraz sessiz olun!"', g: '🏠 Koridorda ayak sesleri… komşu duydu galiba' },
      { k: 'bildirim', n: '🔔 Telefonuna bir mesaj geldi', g: '🔔 Mesaj geldi: "Neredesin? Eve ne zaman geliyorsun?"' },
      { k: 'eve', only: true, g: '🔑 Kapıda anahtar sesi… biri eve geliyor!' }
    ];
    function maybeInterrupt(e) {
      // 🤱 Nursing olayları da kesilebilir (NURSE_INT: Covered → biri geliyor, Night → telefon, Morning → alarm)
      const nk = NURSE_INT[e.id] || (lowTag(catOfEv(e).label) === 'nursing' ? NURSE_INT._ : null);
      const et = (e.tags || []).map(lowTag), af = et.includes('aldatma');
      if (!optOn('int', interruptsOn) || !(isPosEv(e) || isFant(e) || nk || af) || cs.playing) return;
      const n = msgCount();
      if (th.intAt && n - th.intAt < 8) return;
      // 👶 küçük bebeği varsa (2 yaşından küçük) bazen bebek uyanır: %12, cevap FANT_INTERRUPTS.bebek
      const bc = c || byId(chatCharIds()[0]), bp = (Stories.FANT_INTERRUPTS || {}).bebek;
      if (bc && bp && bp.length && kidYoung(bc) && Math.random() < .12) {
        const i = Math.floor(Math.random() * bp.length);
        list.push({ id: Store.uid(), from: 'sys', text: bp[i].g, ts: nowTs() + 1 });
        th.interrupt = null; th.fantInt = ['bebek', i]; th.intAt = n;
        return;
      }
      const fr = fantRecent(), fk = af ? 'fxgizli' : fr && fantKey(fr), gizli = fk === 'fxgizli';
      // 🏖️ açık mekân olayları (havuz, araba, asansör, kamp): "biri görecek" riski, kesinti daha sık ve mekâna özel (FANT_INTERRUPTS.yer…)
      const pl = PLACE_INT.find(([t]) => et.includes(t));
      // 🕵️ gizli ilişkide Şüphe arttıkça kesinti sıklaşır: %22 + Şüphe/4 (en çok %47)
      if (Math.random() >= (nk ? nk[1] : gizli ? .22 + ptParam(c || byId(chatCharIds()[0]) || {}, 'şüphe') / 400 : pl ? pl[2] : fr ? .12 : .06)) return;
      // 🦄 süren fantezinin kendi kesintisi (%70, js/data/fant-interrupts.js): karakter cevabı th.fantInt = [fantezi, sıra] ile gelir
      const ik = nk ? nk[0] : pl ? pl[1] : fk, fp = ik && (Stories.FANT_INTERRUPTS || {})[ik];
      if (fp && fp.length && (nk || Math.random() < .7)) {
        const i = Math.floor(Math.random() * fp.length);
        list.push({ id: Store.uid(), from: 'sys', text: fp[i].g, ts: nowTs() + 1 });
        th.interrupt = null;
        th.fantInt = [ik, i];
        th.intAt = n;
        return;
      }
      const it = pickOne(INTERRUPTS.filter(x => gizli || !x.only));
      list.push({ id: Store.uid(), from: 'sys', text: gizli ? it.g : it.n, ts: nowTs() + 1 });
      th.interrupt = it.k + (gizli ? '_gizli' : '');
      th.intAt = n;
    }
    // ⚡ kısayollar: en son kullandığın olaylar, mesaj kutusunun hemen üstünde (dokununca olay yazılır)
    /* ⚡ kısayol önerileri: bu sohbette son olan olayın kategorisi + bulunduğun mekânın olayları (Mekân kategorileri, spotFits);
     * son olay ya da mekân değişene kadar aynı liste kalır (her draw'da karışmasın). Hiçbiri yoksa son kullanılanlar */
    /* ⚡ v929 puanlı: devamı (nextEvs) +3, bitiş zamanı +3, aşamaya uygun (pickerCtx stage) +2, mekân +2, durum +1.5, ❤️ +1.5,
     * aynı tür +1, 🎯 Şimdi +1, son 5 olaydan biri −2; en iyi 6. quickWhy[id] = çipin title'ındaki neden */
    let quickKey = null, quickList = [], quickActs = [], quickSn = [], quickWhy = {};
    function quickSuggest(all) {
      const at = lastDone(), lastId = Object.keys(at).reduce((m, id) => (m && at[m] >= at[id] ? m : id), '');
      const ch = byId(chatCharIds()[0]) || {}, likes = new Set(ch.likes || []), bad = new Set([...(ch.dislikes || []), ...(ch.denies || [])]);
      // 🤰 hamilelik olayları sadece hamileyken ve kendi haftasında (hafta değişince liste yenilenir)
      const sc = (lastScene() || {}).scene || null, key = `${lastId}|${sc ? sc.place + '/' + sc.name : ''}|${group ? '' : `${pregWeek(ch) || ((ch.fields || {}).hamile ? 1 : 0)}${(ch.fields || {}).evli ? 'e' : ''}${lesWith(ch) ? 'l' : ''}${ch.postAt != null ? 'p' : ''}`}|w${wetOf(th)}`;
      if (key === quickKey) return quickList;
      const pk = placeKey(), ok = e => !bad.has(e.id) && e.id !== lastId && !placeBlock(pk, e) && (group || !pregBlock(ch, e));
      const here = sc ? moCats().filter(c => placeFits(placeEvOf(c), sc)).map(c => c.id) : [];
      const isPl = e => !!sc && (here.includes(e.cat) || spotFits(e, sc));
      // 📍 okul/ofis mekanındaysa (SITE_SPOTS) oranın fantezileri ve olayları
      const sp = spotOf(sc), spot = sp ? spotEvs(sp, ch).filter(ok).slice(0, 5) : [];
      const last = lastId && all.find(e => e.id === lastId), nx = nextEvs(ch, last);
      // 💡 🤰 hamile / 💍 evli karakterde durum olayları (focusEv)
      const foc = e => !group && focusEv(ch, e), hm = !group && hormOf(ch);
      const ctx = pickerCtx(), st = ctx.stage, stOf = e => pkStageOf(catOfEv(e));
      const fin = new Set(st === 'bit' ? ctx.now.filter(e => stOf(e) === 'bit').map(e => e.id) : []);
      const rec = Object.keys(at).sort((a, b) => at[b] - at[a]).slice(0, 5), nw = evNewSet();
      // 👩‍❤️‍👩 kadın profilde lezbiyen olayları: Zevk ≥ 60 iken Lesbian Finish, altında Lesbian Foreplay öne çıkar
      const les = !group && lesWith(ch), zp = les && allParams().find(x => x.who === 'me' && lowTag(x.label) === 'zevk'), lesHot = !!zp && +paramVal(S().user, zp) >= 60;
      const pool = new Set([...spot, ...nx, ...ctx.now, ...sample(all.filter(isPl), 12), ...sample(all.filter(e => last && e.cat === last.cat), 8),
        ...sample(all.filter(foc), 6), ...sample(all.filter(e => st && stOf(e) === st), 12), ...(les ? sample(all.filter(isLesEv), 12) : []),
        ...sample(all.filter(e => regEv(ch, e) > 0 && (!st || stOf(e) === st)), 8),
        ...(wetOf(th) ? sample(all.filter(e => e.wetMin && e.wetMin <= wetOf(th)), 6) : []),
        ...sample(all.filter(e => nw.has(e.id) && (!st || stOf(e) === st)), 6)]);
      const why = {}, score = e => {
        const r = [];
        let s = Math.random() * .5;
        const add = (v, w) => { s += v; r.push([v, w]); };
        if (nx.includes(e)) add(3, 'Son olayın devamı');
        if (fin.has(e)) add(3, 'Bitiş zamanı');
        else if (st && stOf(e) === st) add(2, 'Aşamaya uygun');
        if (spot.includes(e)) add(2.5, 'Bu mekânın');
        else if (isPl(e)) add(2, 'Mekâna uygun');
        if (foc(e)) add(1.5, 'Duruma uygun');
        if (hm === 'libido' && isPregEv(e)) add(1.5, '🔥 Hormonları coştu');
        else if ((hm === 'yorgun' || hm === 'lohusa') && !isPenEv(e) && (isPregEv(e) || stOf(e) !== 'bit')) add(1, hm === 'yorgun' ? '💤 Şefkat istiyor' : '😴 Nazik bir şey');
        if (hm === 'bulanti' && isPenEv(e)) s -= 1.5;
        // 💧 ıslakken ıslaklık olayları; sırılsıklamken beyaz / file bikini şeffaf
        if (e.wetMin && wetOf(th) >= e.wetMin) add(1.5, '💧 Islak');
        if (e.id === 'mvbe22wetwhite' && wetOf(th) >= 3) add(2, '🤍 Bikinisi şeffaf');
        // 🔢 sayacı tutan olay (dolu, cılız, sarılı, sıkıyor, teknik) öne çıkar
        if (ch) { const cr = cntRule(e); if (cr && (cr.min || cr.any || cr.need) && !cntBlock(ch, e)) add(1.8, '🔢 Durum uygun'); }
        if (les && isLesEv(e)) { add(2.5, '👩‍❤️‍👩 Lezbiyen ilişki'); if ((e.cat === LES_FIN) === lesHot) add(1.5, lesHot ? 'Bitiş zamanı' : 'Isınma zamanı'); }
        if (likes.has(e.id)) add(1.5, '❤️ Sevdiği');
        if (nw.has(e.id)) add(1.2, '🆕 Yeni olay');
        const rg = regEv(ch, e);
        if (rg > 0) add(1.2, '🌍 Memleketi sever');
        else if (rg < 0) s -= 1;
        if (last && e.cat === last.cat) add(1, 'Son olayla aynı tür');
        if (ctx.now.includes(e)) s += 1;
        if (rec.includes(e.id)) s -= 2;
        why[e.id] = r.sort((a, b) => b[0] - a[0]).slice(0, 2).map(x => x[1]).join(' · ');
        return s;
      };
      const ranked = [...pool].filter(ok).map(e => [e, score(e)]).filter(x => x[1] >= 1).sort((a, b) => b[1] - a[1]).map(x => x[0]);
      // 🎬 sahne önerisi (2): açılışı bu mekâna uyan, 🚫/💔 olmayanlar; mekânın kendi sahneleri önce
      const fit = e => isPl(e) || foc(e);
      const acts = sample(scenesOk().map(d => ({ d, e: actEv(d.open) })).filter(x => x.e && ok(x.e) && !evAway(x.e, sc) && (!x.d.hw || (!group && (ch.fields || {}).hotwife)) && (!x.d.grp || group)), 99);
      // 🌐 karakterin geldiği sitenin sahneleri (d.site === ch.src) en önde; sevdiği açılışlar onların da önünde
      const src = !group && ch.src, own = x => !!src && x.d.site === src, mine = acts.filter(own);
      quickActs = [...mine.filter(x => likes.has(x.e.id)), ...mine.filter(x => !likes.has(x.e.id)), ...acts.filter(x => !own(x) && fit(x.e)), ...acts.filter(x => !own(x) && !fit(x.e))].slice(0, 2);
      // 💞 seans önerisi (1): bütün adımları 🚫/💔/mekân/hamilelik engeline takılmayan; grupta 👯 Üçlü, mekândaysa adımı mekâna uyan önce
      const okE = y => !y || (!bad.has(y.id) && !placeBlock(pk, y) && !evAway(y, sc) && (group || !pregBlock(ch, y)));
      const sns = sample(seansAll().map(d => ({ d, e: evByT(d.open) })).filter(x => x.e && okE(x.e) && x.d.steps.every(t => okE(evByT(t))) && (group || x.d.t.id !== 'uclu') && (x.d.t.id !== 'hotwife' || (!group && (ch.fields || {}).hotwife))), 99);
      const snHere = x => x.d.steps.some(t => { const y = evByT(t); return y && isPl(y); });
      quickSn = [...sns.filter(x => group && x.d.t.id === 'uclu'), ...sns.filter(snHere), ...sns].slice(0, 1);
      quickKey = key;
      quickWhy = why;
      quickList = ranked.slice(0, 6);
      return quickList;
    }
    // 📍 önerilen mekan çipleri (⚡ ve boş 🔮 çubuğu): dokununca mekan değişir (goPlace)
    const plChips = (pls, attr) => pls.map(p => `<button type="button" class="mo-chip" data-${attr}="${esc(p.id)}" title="Mekana geç">📍${p.icon} ${esc(p.name)}</button>`).join('');
    // 📌 bu sohbetin sabitleri (olay kartına uzun bas) önce, sonra mekân + son olayın kategorisi (yoksa bu sohbette son olanlar)
    function quickEvents() {
      const all = allEvents(), pins = (th.quickPins || []).map(id => all.find(e => e.id === id)).filter(Boolean);
      const sug = quickSuggest(all), at = lastDone();
      const mine = Object.keys(at).sort((a, b) => at[b] - at[a]).map(id => all.find(e => e.id === id)).filter(Boolean);
      return Object.assign([...pins, ...(sug.length ? sug : mine).filter(e => !pins.includes(e)).slice(0, 6)].slice(0, 12), { pins, sug });
    }
    function drawQuick() {
      const el = $('#evQuick');
      if (!el) return;
      // ⚡ yazarken 🔮 çubuğu görünürken bu çubuk gizli: hiçbir şey hesaplamadan çık (her tuşta çalışıyordu)
      const tb = $('#tahminBar');
      if (hkOn() || !quickOn() || cs.playing || (tb && !tb.hidden)) { el.hidden = true; return; }
      const evs = quickEvents(), { pins, sug } = evs, sc = (lastScene() || {}).scene, sps = !group && sc && SITE_SPOTS[sc.place] || [];
      // 📍 okul/ofisteyken aynı yerin diğer mekanları (sıradaki 3), dışarısı için 1 genel mekan
      const si = sps.findIndex(x => x.n === sc.name), near = sps.length ? [1, 2, 3].map(i => sps[(si + i + sps.length) % sps.length]).filter(x => x.n !== sc.name) : [];
      const pls = group ? [] : plSug(near.length ? 1 : 3);
      // yazarken birleşik 🔮⚡ çubuğu (drawTahmin) görünür; bu çubuk o sırada gizli
      const ad = th.act && actDef(th.act.id), act = ad ? actBar(ad, th.act) : '', acts = ad ? [] : quickActs;
      // 📋 mini plan: sahne başlamadan mekân değiştiyse plan düşer
      if (th.plan && (!actDef(th.plan.act) || (!ad && actPl() !== th.plan.pl))) th.plan = null;
      const pd = th.plan && actDef(th.plan.act), plan = pd ? planBar(pd, th.plan) : '';
      el.hidden = hkOn() || !quickOn() || cs.playing || (!evs.length && !pls.length && !near.length && !act && !plan && !acts.length) || !!(tb && !tb.hidden);
      if (el.hidden) return;
      el.classList.toggle('has-act', !!(act || plan));
      const evChip = e => { const w = [actOpen(e) && '🎬 Sahne açar: ' + actOpen(e).name, pins.includes(e) ? '📌 Sabit' : quickWhy[e.id]].filter(Boolean).join(' · '); return `<button type="button" class="mo-chip${evCls(e)}"${evStyle(e)} data-qev="${esc(e.id)}"${w ? ` title="${esc(w)}"` : ''}>${pins.includes(e) ? '📌' : ''}${isNewEv(e) ? '🆕' : ''}${actOpen(e) ? '🎬' : ''}${evEmo(e)}${esc(e.title)}</button>`; };
      const more = `<button type="button" class="mo-chip" data-q="more" title="Tüm olaylar">⋯</button>`;
      // 🎬 sahne sürerken sahne çubuğu + sahneyi bozmayan 2 ⚡ (başka sahne açmaz, temaya/mekâna uyar, ttl dolmadan); sahne bitince tam ⚡ geri gelir
      if (act || plan) {
        const a = ad && th.act, ts = ad ? [ad.open, ...ad.steps, ad.fin].filter(Boolean).map(actLow) : [];
        const side = a && a.idle < (ad.ttl || 4) - 1 ? evs.filter(e => !ts.includes(actLow(e.title)) && !actOpen(e) && !evAway(e, sc) && actTh(e).every(x => x === ad.tag)).slice(0, 2) : [];
        el.innerHTML = plan + act + (side.length ? `<span class="eq-ic" title="Sahneye uyar">⚡</span><div class="eq-row">${side.map(evChip).join('')}${more}</div>` : '');
        return;
      }
      // 📖 süren bölüm: sıradaki sahnenin açılışı en önde
      const ex = !group && epCur(c), es = ex && epSc(ex, c.ep.i), ee = es && actEv(es.open);
      const epChip = ee ? `<button type="button" class="mo-chip eq-next${evCls(ee)} ch-sc"${evStyle(ee)} data-qev="${esc(ee.id)}" data-qsc="${esc(es.id)}" title="📖 ${esc(ex.name)} · ${c.ep.i}/${ex.scenes.length} · 🎬 ${esc(es.open)}">📖${ex.icon} ${es.icon} ${esc(es.name)}</button>` : '';
      el.innerHTML = `<span class="eq-ic" title="${sug.length ? 'Devam, aşama, mekân ve sevdiklerine göre' : 'Son kullanılan olaylar'}">⚡</span><div class="eq-row">${epChip}${acts.map(x => `<button type="button" class="mo-chip${evCls(x.e)} ch-sc"${evStyle(x.e)} data-qev="${esc(x.e.id)}" data-qsc="${esc(x.d.id)}" title="🎬 Sahne başlat: ${esc(x.d.open)}">🎬${x.d.icon} ${esc(x.d.name)}</button>`).join('')}${ad ? '' : quickSn.map(x => `<button type="button" class="mo-chip${evCls(x.e)} ch-sn"${evStyle(x.e)} data-qev="${esc(x.e.id)}" data-qsc="${esc(x.d.id)}" title="💞 Seans başlat: ${esc(x.d.open)} · ${x.d.steps.length} adım">💞${x.d.icon} ${esc(x.d.name)}</button>`).join('')}${evs.map(evChip).join('')}${near.map(s => `<button type="button" class="mo-chip" data-qsp="${esc(s.k)}" title="Mekana geç">📍${s.ic} ${esc(s.n)}</button>`).join('')}${plChips(pls, 'qpl')}${more}</div>
        <button type="button" class="eq-x" data-q="off" aria-label="Kısayolları kapat">✕</button>`;
    }
    /* 🎬 Sahneler (Stories.SCENES): açılış olayı sahneyi açar (th.act = { id, done: [adım sırası], idle, pl, skip, ready }), adımlar sayılır;
     * need dolunca 🏁 bitiş açılır (bitiş yoksa ödül hemen). Mekân değişimi, başka mekânın olayı ya da ttl kadar adımsız olay bozar (fail);
     * bitiş erken gelirse ödülsüz kapanır. Zincirle gelen olaylar (depth > 0) yalnızca adım / bitiş olarak sayılır, sahneyi bozmaz */
    // ⚡ önbellekli küçük harf (toLocaleLowerCase her tuşta binlerce kez çağrılıyordu)
    const actLow = s => lowTr(s);
    const actDef = id => (Stories.SCENES || []).find(s => s.id === id) || seansDef(id);
    const actNeed = d => d.need || d.steps.length;
    // ⚡ küçük harfli başlık → ilk olay / açılışı o olay olan ilk sahne (tık içinde bir kez kurulur)
    const evSig = () => { const mo = MO(); return [mo.events, mo.events.length, ...catSig()]; };
    const firstBy = (list, key) => { const m = new Map(); list.forEach(x => { const k = key(x); if (!m.has(k)) m.set(k, x); }); return m; };
    const actEv = t => evByLowTitle(lowTr(t));
    // açılış → sahne; aynı açılışı paylaşan sahnelerden karakterin sitesininki, sonra onunla en az tamamlanmış olan (eşitse listede önce gelen)
    const actOpens = () => tickGet('actOpens', () => { const m = new Map(); scenesOk().forEach(s => { const k = actLow(s.open); if (!m.has(k)) m.set(k, []); m.get(k).push(s); }); return m; }, [...evSig(), meG(), Stories.SCENES, (Stories.SCENES || []).length]);
    const actOpen = e => {
      const L = actOpens().get(actLow(e.title));
      if (!L || L.length < 2) return L && L[0];
      const k = (!group && c) || {}, own = s => s.site && s.site === k.src ? 1 : 0, n = s => (k.acts || {})[s.id] || 0;
      return L.reduce((b, s) => own(s) > own(b) || (own(s) === own(b) && n(s) < n(b)) ? s : b);
    };
    const actPl = () => ((lastScene() || {}).scene || {}).place || '';
    const actTh = e => (e.tags || []).map(actLow).filter(t => EV_THEME.includes(t) && t !== 'boşalma' && t !== 'üçlü');
    // 🎬 onun sahne cümlesi (ACT_SAY): sahneye özel %75, kural "=durum =sahne<id><an>" / "=durum =sahne<an>" önce
    const actLine = (ch, d, k) => {
      const own = ((Stories.SCENE_SAY || {})[d.id] || {})[k], s = own && own.length && Math.random() < .75 ? stLine(ch, 'sahne' + d.id + k, own, fxNow()) : stLine(ch, 'sahne' + k, ACT_SAY[k] || ACT_SAY.step, fxNow());
      return s.replace(/\{sahne\}/g, d.name).replace(/\{ic\}/g, d.icon);
    };
    /* 💭 onun fikri: sahne / mekân / olay adayları tek havuzda puanlanır: ❤️ sevdikleri, bu mekâna uyan, saat (gün dilimi), Zevk / İsteklilik,
     * süren fantezinin mekânları, daha önce bitirdiği sahneler (ch.acts), son olayın devamı (nextEvs). why: '' · sahne (🎉 sahne bitti) · sonra (bitişten sonra) ·
     * tekdur (bu mekânda 7+ olay) · yeni (hiç gidilmemiş mekân; sadece mekânlar) */
    function ideaPool(ch, why) {
      const low = actLow, w = willOf(ch, th), sx = sexPhase(), sc = (lastScene() || {}).scene || null, out = [];
      const no = new Set([...(ch.denies || []), ...(ch.dislikes || [])]), like = new Set(ch.likes || []);
      const zp = allParams().find(x => x.who === 'me' && low(x.label) === 'zevk'), zevk = zp ? paramVal(S().user, zp) : 0;
      const F = placeFx(fxNow()), dk = dayKey(plHour()), per = (ch.traits || []).flatMap(t => PLACE_FLOW.per[t] || []);
      const seen = new Set(list.filter(m => m.scene && m.scene.place).map(m => m.scene.place)), RL = regLikes(ch);
      if (sx !== 'sexnow' || F || why === 'sonra') {
        const chain = sx === 'sexsonra' || why === 'sonra' || why === 'sahne' ? PLACE_FLOW.chain[placeKey()] || PLACE_FLOW.chain._ : [];
        allPlaces().filter(plOk()).forEach(p => {
          if (why === 'yeni' && seen.has(p.id)) return;
          const s = (per.includes(p.id) ? 2 : 0) + (dk[3].includes(p.id) ? 1 : 0) + (F && F.pl.includes(p.id) ? 2 : 0) + (chain.includes(p.id) ? 2.5 : 0)
            + (seen.has(p.id) ? 0 : why === 'yeni' ? 3 : .5) + (why === 'tekdur' ? 1 : 0) + (w >= 3 && (p.lv || 0) >= 3 ? .5 : 0) + (RL && RL.pl.includes(p.id) ? 1.5 : 0);
          if (s > 0) out.push({ k: 'mekan', pl: plCard(p), s });
        });
      }
      if (why === 'yeni' || why === 'sonra') return out;
      if (!th.act && (sx || w >= 3)) scenesOk().forEach(d => {
        const e = actEv(d.open);
        if (!e || no.has(e.id) || d.id === th.actOff || placeAway(catOfEv(e), sc) || pregBlock(ch, e)) return;
        const fav = [d.open, ...d.steps, d.fin].some(t => { const x = t && actEv(t); return !!x && like.has(x.id); });
        const fit = !!sc && moCats().some(c => c.id === e.cat && placeFits(placeEvOf(c), sc));
        // 💡 🤰 hamile / 💍 evli karakter kendi durumunun sahnelerini daha çok teklif eder
        out.push({ k: 'sahne', d, e, s: 1 + (fav ? 2 : 0) + (fit ? 1.5 : 0) + (!group && focusEv(ch, e) ? 2 : 0) + Math.min(2, (ch.acts || {})[d.id] || 0) * .75 + (zevk >= 50 ? .5 : 0) + regEv(ch, e) });
      });
      if (sx || w >= 2) {
        const cats = sx === 'sexnow' ? SEX_CATS : w >= 3 || sx ? ['foreplay', ...SEX_CATS] : ['foreplay'], pos = posNow();
        const ok = e => !no.has(e.id) && e !== pos && !evAway(e, sc) && !pregBlock(ch, e);
        feelEvents(ch.likes || []).filter(e => ok(e) && (isFant(e) ? !F && (w >= 2 || sx) : cats.includes(low(catOfEv(e).label))))
          .forEach(e => out.push({ k: 'olay', e, like: 1, s: 2 + (zevk >= 60 && SEX_CATS.includes(low(catOfEv(e).label)) ? .5 : 0) }));
        const at = lastDone(), lastId = Object.keys(at).reduce((m, id) => (m && at[m] >= at[id] ? m : id), ''), last = lastId && allEvents().find(e => e.id === lastId);
        nextEvs(ch, last).filter(ok).forEach(e => { const o = out.find(x => x.e === e); if (o) o.s += 1.5; else out.push({ k: 'olay', e, s: 1.5 }); });
        // 🌍 memleketinin sevdiği etiketlerden 3 olay aday
        if (RL) sample(allEvents().filter(e => ok(e) && regEv(ch, e) > 0 && !isFant(e) && cats.includes(low(catOfEv(e).label))), 3)
          .forEach(e => { const o = out.find(x => x.e === e); if (o) o.s += 1; else out.push({ k: 'olay', e, s: 1.5 }); });
        // 💡 🤰 hamile / 💍 evli: durumunun olaylarından 3'ü de aday
        if (!group) sample(allEvents().filter(e => focusEv(ch, e) && ok(e)), 3).forEach(e => { const o = out.find(x => x.e === e); if (o) o.s += 1; else out.push({ k: 'olay', e, s: 1.5 }); });
      }
      return out;
    }
    const qMi = s => ({ a: 'mı', 'ı': 'mı', e: 'mi', i: 'mi', o: 'mu', u: 'mu', 'ö': 'mü', 'ü': 'mü' })[(String(s).toLocaleLowerCase('tr').match(/[aıeioöuü](?=[^aıeioöuü]*$)/) || ['e'])[0]];
    const ideaLab = x => x.k === 'mekan' ? plLow(x.pl.name) : x.k === 'sahne' ? x.d.name : x.e.title;
    /* 💭 onun fikri mesaj olarak: force (yedek cevap / "hayır"dan sonra) ya da tetikleyici (🎉 sahne bitti th.ideaWhy %60, bitişten sonra %25, bu mekânda 7+ olay %20,
     * sohbette hiç gidilmemiş mekân %8; en az 6 mesaj arayla). %20 mini plan (mekân + oraya uyan sahne), %40 iki seçenek ("Banyoda mı, yatak odasında mı?"),
     * yoksa tek teklif; 👑 Dominant %50 / Switch %15 (+ kişilik do) tek teklifi sormadan yapar. th.botAsk.idea = 1 → "hayır" deyince hemen başka fikir */
    function ideaOffer(ch, opts, force) {
      if (!ch || ch === GHOST || group || cs.playing || hkOn()) return null;
      const n = list.length, sx = sexPhase(), cool = n - (th.ideaAt == null ? -99 : th.ideaAt) >= 6;
      let why = th.ideaWhy || '';
      th.ideaWhy = null;
      const eo = (cool || force) && !th.act && !th.plan && epOffer(ch, force);
      if (eo) return eo;
      if (!force) {
        if (!cool) return null;
        if (why === 'sahne') { if (Math.random() >= .6) return null; }
        else if (opts.climax) { if (Math.random() >= .25) return null; why = 'sonra'; }
        else if (opts.events && list.slice(arriveIdx() + 1).filter(m => m.from === 'me' && m.ev).length >= 7 && Math.random() < .2) why = 'tekdur';
        else if (!opts.events && !sx && Math.random() < .08) why = 'yeni';
        else return null;
      } else if (why !== 'sahne') why = '';
      const pool = ideaPool(ch, why);
      if (!pool.length) return null;
      const rank = pool.map(x => ({ ...x, r: x.s + Math.random() * 1.5 })).sort((a, b) => b.r - a.r), top = rank[0];
      const lv = domLv(ch), pers = (ch.traits || []).map(t => WANT_PER[t]).filter(Boolean), per = pers.length ? pickOne(pers) : null, tone = per && per.idea;
      const fill = (s, x) => String(s || '').replace(/\{pl\}/g, x.pl ? plLow(x.pl.name) : '').replace(/\{ic\}/g, x.pl ? x.pl.icon : x.d ? x.d.icon : '')
        .replace(/\{sahne\}/g, x.d ? x.d.name : '').replace(/\{olay\}/g, x.e ? x.e.title : '');
      const ask1 = x => x.k === 'mekan' ? { t: 'istek', w: 'mekan', pl: x.pl, idea: 1 } : { t: 'istek', w: x.k === 'sahne' ? 'sahne' : x.like ? 'sevdigi' : 'devam', ev: x.e.id, idea: 1 };
      th.ideaAt = th.wantAt = n;
      // 📋 mini plan: önce mekân, orada sahne (açılışı o mekâna bağlı olan)
      if ((!why || why === 'tekdur') && sx !== 'sexnow' && !th.act && !th.plan && (sx || willOf(ch, th) >= 3) && Math.random() < .2) {
        const no = new Set([...(ch.denies || []), ...(ch.dislikes || [])]);
        for (const p of rank.filter(x => x.k === 'mekan').slice(0, 4)) {
          const ds = scenesOk().map(d => ({ d, e: actEv(d.open) }))
            .filter(y => y.e && !no.has(y.e.id) && moCats().some(c => c.id === y.e.cat && !!placeEvOf(c) && placeFits(placeEvOf(c), p.pl)));
          if (!ds.length) continue;
          const y = pickOne(ds), x = { k: 'plan', pl: p.pl, d: y.d, e: y.e };
          th.botAsk = { t: 'istek', w: 'plan', pl: p.pl, plan: y.d.id, idea: 1 };
          return [fill(pickOf(IDEA_SAY.plan), x)];
        }
      }
      // 🔀 iki seçenek (aynı türden ikinci aday)
      const two = rank.find(x => x !== top && x.k === top.k && ideaLab(x) !== ideaLab(top));
      if (two && Math.random() < .4) {
        const A = ideaLab(top), B = ideaLab(two), q = `${capTr(A)} ${qMi(A)}, ${B} ${qMi(B)}?`;
        const tpl = tone && tone.ikili && Math.random() < .5 ? pickOf(tone.ikili) : lv === 'dom' ? pickOf(IDEA_SAY.ikiliDom) : pickOf(IDEA_SAY.ikili[top.k]);
        th.botAsk = { t: 'istek', w: 'ikili', idea: 1, opts: [top, two].map(x => ({ ...ask1(x), n: ideaLab(x) })) };
        return [tpl.replace('{q}', q)];
      }
      // 👑 sormadan yapar
      const doP = lv === 'sub' ? 0 : Math.max(0, (lv === 'dom' ? .5 : lv === 'switch' ? .15 : 0) + ((per && per.do) || 0));
      if (doP && Math.random() < doP) {
        snap('İstek');
        if (top.pl) list.push(sceneMsg(top.pl)); else eventMessages(top.e);
        clockTick(); save(); draw(); refreshList();
        return [fill(pickOf(IDEA_SAY.do[top.k]), top)];
      }
      if (top.k === 'sahne') { th.actOff = top.d.id; seansGo(top.d.id); }
      th.botAsk = ask1(top);
      const M = IDEA_SAY.mekan, pm = top.k === 'mekan' && !why ? pers.map(p => p.mekan).filter(Boolean) : [];
      let s = top.k === 'mekan' ? pickOf(M[why] || (pm.length && Math.random() < .4 ? pickOf(pm) : BOT_WANT.mekan.ask))
        : top.k === 'sahne' ? (why === 'sahne' ? pickOf(IDEA_SAY.sahne) : actLine(ch, top.d, 'ask'))
        : pickOf(top.like ? BOT_WANT.sevdigi.ask : IDEA_SAY.devam);
      s = fill(s, top);
      // 🎭 kişiliğe göre ton (Utangaç "Ş-şey… …istersen? 🙈")
      if (tone && tone.pre && Math.random() < .5) s = pickOf(tone.pre) + s.charAt(0).toLocaleLowerCase('tr') + s.slice(1);
      if (tone && tone.post && Math.random() < .35) s += pickOf(tone.post);
      return [s];
    }
    // 💭 iki seçenekli fikre cevap: "ilki / ikincisi", seçeneğin adı ("banyo"), "fark etmez" (rastgele) ya da "evet" (ilki) → o seçenek; yoksa null
    const IDEA_ORD = [/\b(ilk|ilki|ilkini|ilkine|birinci|birincisi|1|onceki)\b/, /\b(ikinci|ikincisi|ikinciyi|ikinciye|2|sonraki|digeri|digerini|oteki|otekini)\b/];
    function ideaPick(p, text) {
      if (!p || p.w !== 'ikili' || (p.opts || []).length < 2) return null;
      const t = evbFold(text), stems = s => evbFold(s).split(/[^a-z0-9]+/).filter(w => w.length >= 4).map(w => w.slice(0, Math.max(3, Math.min(5, w.length - 2))));
      let i = IDEA_ORD.findIndex(r => r.test(t));
      if (i < 0) { const hit = p.opts.map(o => stems(o.n).some(s => t.includes(s))); i = hit[0] !== hit[1] ? hit.indexOf(true) : -1; }
      if (i < 0 && /\b(fark etmez|farketmez|sen sec|sen bilirsin|ikisi de|hangisi olursa)\b/.test(t)) i = Math.random() < .5 ? 0 : 1;
      if (i < 0 && yesNo(text) === 'evet') i = 0;
      const o = i >= 0 && p.opts[i];
      return o ? { t: 'istek', w: o.w, ev: o.ev, pl: o.pl, idea: 1 } : null;
    }
    // ➡️ son olayın devamı: NEXT_EV (başlıkla), yoksa NEXT_CAT (kategoriyle, 3 rastgele); 🚫/💔 ve bu mekâna uymayanlar hariç
    function nextEvs(ch, last) {
      if (!last) return [];
      const no = new Set([...(ch.dislikes || []), ...(ch.denies || [])]), sc = (lastScene() || {}).scene || null;
      const ok = e => !!e && e.id !== last.id && !no.has(e.id) && !evAway(e, sc);
      const t = NEXT_EV[actLow(last.title)];
      if (t) return [...new Set(t.map(actEv).filter(ok))];
      const nc = NEXT_CAT[actLow(catOfEv(last).label)];
      return nc ? sample(allEvents().filter(e => ok(e) && !isFant(e) && nc.includes(actLow(catOfEv(e).label))), 3) : [];
    }
    // 📋 mini plan şeridi (th.plan = { act, pl, name, icon }): ① mekân ✓ ② sahne (açılış çipi) ③ sahnenin bitişi; sahne sürerken altında sahne şeridi
    function planBar(d, p) {
      const a = th.act && th.act.id === d.id ? th.act : null, e = actEv(d.open), fe = d.fin && actEv(d.fin), k = a ? 2 : 1;
      const open = !a && e ? `<button type="button" class="mo-chip eq-next${evCls(e)}"${evStyle(e)} data-qev="${esc(e.id)}" title="🎬 Sahne başlat: ${esc(d.open)}">🎬${d.icon} ${esc(d.name)}</button>` : `<span class="eq-at">🎬 ${esc(d.name)} ✓</span>`;
      return `<div class="eq-act"><span class="eq-at">📋 Plan <b>${'●'.repeat(k)}${'○'.repeat(3 - k)} ${k}/3</b></span>
        <div class="eq-row"><span class="eq-at">${p.icon} ${esc(p.name)} ✓</span>${open}<span class="eq-at">🏁 ${esc(fe ? fe.title : d.name)}</span></div>
        <button type="button" class="eq-x" data-qplan="x" aria-label="Planı bırak" title="Planı bırak">✕</button></div>`;
    }
    function actBar(d, a) {
      const need = actNeed(d), n = Math.min(a.done.length, need), want = d.mode === 'seq' ? d.steps.findIndex((s, i) => !a.done.includes(i)) : -1;
      const chip = (t, i) => {
        const e = actEv(t);
        // ✓ tamamlanan adım gizli (sıradakilere kolay tıklansın); ilerleme ●○ sayacında
        return !e || a.done.includes(i) ? '' : `<button type="button" class="mo-chip${evCls(e)}${i === want ? ' eq-next' : ''}"${evStyle(e)} data-qev="${esc(e.id)}">${evEmo(e)}${esc(e.title)}</button>`;
      };
      const fe = d.fin && actEv(d.fin);
      return `<div class="eq-act"><span class="eq-at ${d.seans ? 'ch-sn' : 'ch-sc'}" title="${esc(d.desc || '')}">${d.seans ? '💞' : '🎬'} ${d.icon} ${esc(d.name)} <b>${'●'.repeat(n)}${'○'.repeat(need - n)} ${n}/${need}</b></span>
        <div class="eq-row">${d.steps.map(chip).join('')}${fe ? `<button type="button" class="mo-chip${a.ready ? ' eq-next' : ' eq-lock'}"${a.ready ? ` data-qev="${esc(fe.id)}"` : ' disabled title="Önce adımları tamamla"'}>${a.ready ? '🏁' : '🔒'} ${esc(fe.title)}</button>` : ''}</div>
        <button type="button" class="eq-x" data-qact="x" aria-label="Sahneyi bitir" title="Sahneyi bitir">✕</button></div>`;
    }
    // 📖 bölüm ilerlemesi: biten sahne süren bölümün sıradaki sahnesiyse ilerler; bölüm yoksa ilk sahnesi bu olan, kapısı açık, bitmemiş bölüm başlar
    function epStep(ch, d, say, pay) {
      if (!ch || ch === GHOST) return;
      const done = ch.eps || [];
      let x = epCur(ch);
      if (ch.ep && !x) ch.ep = null;
      if (x) {
        if (x.scenes[ch.ep.i] !== d.id) return;
        ch.ep.i++;
      } else {
        x = epAll().find(y => y.scenes[0] === d.id && !done.includes(y.id) && epOk(ch, y));
        if (!x) return;
        ch.ep = { id: x.id, i: 1 };
        if (!(ch.epSeen || []).includes(x.id)) ch.epSeen = [...(ch.epSeen || []), x.id];
      }
      const n = x.scenes.length, s = epSc(x, ch.ep.i);
      if (s) { say(`📖 ${ch.ep.i === 1 ? 'Bölüm başladı: ' : ''}${x.icon} ${x.name} · ${ch.ep.i}/${n} · sıradaki sahne: ${s.icon} ${s.name}`); return; }
      ch.ep = null;
      ch.eps = [...done, x.id];
      pay(x.fx);
      say(`🎉 📖 Bölüm tamamlandı: ${x.icon} ${x.name} · ${memFx({ fx: x.fx })}${x.end ? ' · ' + x.end : ''}`);
      notify(`📖 ${x.name} tamamlandı`, '🎉');
    }
    // 📖 bölüm teklifi (ideaOffer başında, 6 mesaj arayla): kapısı ilk açılan bölüm bir kez (ask → ilk sahnenin açılışı) · süren bölümün sıradaki sahnesi (next) %12, zorla %50
    function epOffer(ch, force) {
      if (sexPhase() === 'sexnow') return null;
      const no = new Set([...(ch.denies || []), ...(ch.dislikes || [])]), seen = ch.epSeen || [], cur = epCur(ch);
      let x = cur, k = 'next';
      if (cur) { if (Math.random() >= (force ? .5 : .12)) return null; }
      else { x = epAll().find(y => !seen.includes(y.id) && !(ch.eps || []).includes(y.id) && epOk(ch, y)); k = 'ask'; }
      const d = x && epSc(x, cur ? ch.ep.i : 0), e = d && actEv(d.open);
      if (!e || no.has(e.id) || pregBlock(ch, e)) return null;
      if (k === 'ask') { ch.epSeen = [...seen, x.id]; notify(`📖 Yeni bölüm açıldı: ${x.name}`, x.icon); }
      th.ideaAt = th.wantAt = list.length;
      th.actOff = d.id;
      seansGo(d.id);
      th.botAsk = { t: 'istek', w: 'sahne', ev: e.id, idea: 1 };
      return [pickOf(x[k] || x.ask)];
    }
    function actStep(e, depth, ids, evc) {
      if (hkOn()) return;
      const say = (t, st) => list.push({ id: Store.uid(), from: 'sys', text: t, ...(st ? { st: { k: 'scene' } } : {}), ts: nowTs() + 1 });
      // 💬 onun sahne cümlesi → bir sonraki cevabının başına (th.actSay, botReply); adımlarda %50
      // 📰 sahne durum notu (scNotePool): adımlarda az %20 / çok %50, diğer anlarda hep; grupta yok
      const scNote = (d, k) => { const lvl = stNoteLvl(), L = lvl && !group ? scNotePool(d, k) : []; if (L.length && (k !== 'step' || Math.random() < (lvl > 1 ? .5 : .2))) say(stQuote(pickOf(L)), 1); };
      const her = (d, k) => { scNote(d, k); const hc = byId(ids[0]) || c; if (hc && (k !== 'step' || Math.random() < .5)) th.actSay = actLine(hc, d, k); };
      const pay = fx => {
        const f = fx.map(([l, v]) => { const p = allParams().find(x => x.who !== 'me' && actLow(x.label) === l); return p && { p: 'p:' + p.id, d: v }; }).filter(Boolean);
        const r = f.length && applyOutcome({ text: '', effects: f }, ids);
        if (r && r.changes.length) evc.changes = [...(evc.changes || []), ...r.changes];
      };
      const end = (d, a) => {
        th.act = null;
        const fx = a.skip ? d.fx.map(([l, v]) => [l, Math.round(v / 2)]) : d.fx;
        pay(fx);
        ids.forEach(cid => { const k = byId(cid); if (k) (k.acts = k.acts || {})[d.id] = (k.acts[d.id] || 0) + 1; });
        notify(`🎬 ${d.name} tamamlandı${a.skip ? ' (ödül yarım)' : ''} · ${memFx({ fx })}`, '🎉');
        her(d, 'end');
        if (ids.length === 1) epStep(byId(ids[0]) || c, d, say, pay);
        // 📋 plan tamam (+2 Aşk +1 Samimiyet) · 💭 sıradaki fikir (sahne / mekân) bir sonraki cevapta
        if (th.plan && th.plan.act === d.id) { const pf = [['aşk', 2], ['samimiyet', 1]]; th.plan = null; pay(pf); notify(`Plan tamamlandı · ${memFx({ fx: pf })}`, '📋'); }
        th.actOff = d.id;
        th.ideaWhy = 'sahne';
      };
      const planOff = d => { if (th.plan && th.plan.act === d.id) { th.plan = null; notify('Plan yarım kaldı', '📋'); } };
      const brk = (d, why) => {
        th.act = null;
        if (d.fail) pay(d.fail);
        notify(`${d.name} bozuldu: ${why}${d.fail ? ' · ' + memFx({ fx: d.fail }) : ''}`, '💔');
        her(d, 'fail');
        planOff(d);
      };
      const t = actLow(e.title), a = th.act, d = a && actDef(a.id), pl = actPl();
      if (a && !d) th.act = null;
      // 💞 seçilmiş seansın açılışı: süren sahne yarım kalır, seans başlar
      const sg = !depth && seansTake(t);
      if (sg) {
        if (d) { notify(`${d.name} yarım kaldı`, '🔀'); planOff(d); }
        th.act = { id: sg.id, done: [], idle: 0, pl };
        notify(sg.seans ? `💞 ${sg.icon} ${sg.name} · seans: ${actNeed(sg)} / ${sg.steps.length} adım${sg.fin ? ' + 🏁 ' + sg.fin : ''} · ⚡ şeritten seç`
          : `${sg.icon} ${sg.name} · ${sg.mode === 'seq' ? 'sırayla ' : ''}${actNeed(sg)} adım${sg.fin ? ' + 🏁 ' + sg.fin : ''} · ⚡ şeritten seç`, '🎬');
        her(sg, 'open');
        return;
      }
      if (d) {
        if (!a.pl) a.pl = pl;
        if (pl && pl !== a.pl) brk(d, 'mekân değişti');
        else {
          const si = d.steps.findIndex(s => actLow(s) === t), need = actNeed(d);
          if (si >= 0) {
            if (a.done.includes(si)) return;
            if (d.mode === 'seq' && si !== d.steps.findIndex((s, i) => !a.done.includes(i))) a.skip = true;
            a.done.push(si);
            a.idle = 0;
            const n = a.done.length;
            if (a.ready || n < need) { if (!a.ready) her(d, 'step'); return; }
            if (!d.fin) return end(d, a);
            a.ready = true;
            notify(`${d.name}: adımlar tamam · sıra bitişte: ${d.fin}`, '🏁');
            her(d, 'ready');
            return;
          }
          if (d.fin && t === actLow(d.fin)) {
            if (a.ready) return end(d, a);
            th.act = null;
            notify(`${d.name} erken bitti (${a.done.length}/${need}) · sahne ödülü yok`, '⏩');
            her(d, 'early');
            planOff(d);
            return;
          }
          if (depth || t === actLow(d.open)) return;
          if (actOpen(e)) { th.act = null; notify(`${d.name} yarım kaldı`, '🔀'); planOff(d); }
          else {
            const why = actTh(e).some(x => x !== d.tag) ? 'başka mekânın olayı' : ++a.idle > (d.ttl || 4) ? 'uzun süre sahneye dönmedin' : '';
            if (why) brk(d, why);
            return;
          }
        }
      }
      const nd = !depth && actOpen(e);
      if (!nd) return;
      th.act = { id: nd.id, done: [], idle: 0, pl };
      notify(`${nd.icon} ${nd.name} · ${nd.mode === 'seq' ? 'sırayla ' : ''}${actNeed(nd)} adım${nd.fin ? ' + 🏁 ' + nd.fin : ''} · ⚡ şeritten seç`, '🎬');
      her(nd, 'open');
    }
    // olmuş sayılan: harcandıktan sonra yeniden olmuş olaylar
    const condCtx = charIds => {
      const last = lastDone(), spent = th.evSpent || {};
      const done = new Set(Object.keys(last).filter(id => last[id] > (spent[id] || 0)));
      // 🎈 kondom çeşitleri (Tight / Ribbed / Ultra Thin / Delay) de Condom sayılır: hamilelik şartı "Condom olmadıysa" onlarla da tutmaz
      const cid = protEvId('condom');
      if (cid && !done.has(cid) && CONDOM_T.some(t => done.has(protEvId(t)))) done.add(cid);
      return { done, chars: charIds.map(byId).filter(Boolean) };
    };
    // 🎈 takılı kondom (hangi çeşit olursa) çıkar: Condom Break, Take It Off, Try for Baby ya da kondomu harcayan bir sonuç
    const condomOff = () => {
      const last = lastDone(), sp = th.evSpent = th.evSpent || {};
      CONDOM_T.forEach(t => { const id = protEvId(t); if (id && last[id]) sp[id] = last[id]; });
    };
    // 🔒 "olduysa / olmadıysa" şartlarındaki olay, sonuç belirlenince harcanır: Condom bir ilişkiyi korur, sonrakini korumak için yeniden olmalı
    const spendConds = (outs, ctx) => {
      const last = lastDone(), cid = protEvId('condom');
      (outs || []).forEach(o => (o.conds || []).forEach(cd => {
        if ((cd.k === 'had' || cd.k === 'not') && ctx.done.has(cd.ev)) {
          (th.evSpent = th.evSpent || {})[cd.ev] = last[cd.ev];
          if (cd.ev === cid) condomOff();
        }
      }));
    };
    const MAX_CHAIN = 3; // ↪ / ⚡ ile art arda tetiklenen olay sınırı (sonsuz döngü olmasın)
    // olay kartı: 🎲 neden → sonuç biri seçilir; 🔒 şartı tutmazsa 🛡️ engellenir; 📈 parametreler uygulanır;
    // "sonraki olay" ve ⚡ eşik olayları next(olay) ile hemen ardından gelir
    function eventScene(e, at, ev, charIds, next) {
      at = at || {};
      const o = { place: e.place || at.place || '', icon: e.icon || at.icon || '🎬', name: e.name || at.name || th.title, hint: e.text, kind: 'hint', ev };
      if (e.color) o.color = e.color;
      if (e.emojis) o.emojis = e.emojis;
      if (e.level) o.level = e.level;
      markDone(e.evId, e.subId);
      trPos = posNow(); trCh = c;
      const bands = bandPicks(allEvents().find(x => x.id === e.evId), charIds);
      const ctx = condCtx(charIds), res = resolveOutcome(e.outcomes, ctx);
      spendConds(e.outcomes, ctx);
      // ⚡ olunca etkileri sonuç belirlendikten sonra (şartlar eski değere baksın: Condom → Korunma, Creampie onu tüketir)
      const onFx = () => {
        bands.forEach(b => next(b));
        if ((e.onEffects || []).length) {
          const r2 = applyOutcome({ text: '', effects: e.onEffects }, charIds);
          if (r2.changes.length) o.onChanges = r2.changes;
          r2.fired.forEach(f => next(f.ev));
        }
        const vc = virginFx(e.evId, charIds);
        if (vc.length) o.onChanges = [...(o.onChanges || []), ...vc];
        // 🤱 art arda 3 Nursing (araya başka olay girmeden): 🫂 Samimiyet +5, ❤️ Aşk +3 (her 3'te bir)
        const ne = allEvents().find(x => x.id === e.evId);
        // 💜 iz bırakan / izi değiştiren olay
        if (ne && (ne.mark || ne.markMe || ne.markFx)) charIds.map(byId).filter(Boolean).forEach(k => {
          const a = marksOf(k).length, b = marksOf(k, true).length;
          markApply(k, ne);
          const n = marksOf(k).length, m = marksOf(k, true).length, who = k.name.split(' ')[0];
          if (n !== a || ne.markFx) o.onChanges = [...(o.onChanges || []), { who, label: '💜 İz', from: String(a), to: String(n), up: n >= a }];
          if (n > a) stateFx('mark');
          if (m !== b) o.onChanges = [...(o.onChanges || []), { who: 'Sen', label: '💜 İz', from: String(b), to: String(m), up: true }];
        });
        // 💎 tutulan öz (Taocu): held +n, heldFx 'reset' bırakır; bıraktığında her tutuş 🔥 Şehvet +5 (en fazla 3); th.heldMax rozet için
        if (ne && (ne.held || ne.heldFx)) {
          const a = +th.held || 0;
          th.held = ne.heldFx === 'reset' ? 0 : Math.min(9, a + (+ne.held || 0));
          th.heldMax = Math.max(+th.heldMax || 0, th.held);
          o.onChanges = [...(o.onChanges || []), { who: 'Sen', label: '💎 Tutulan öz', from: String(a), to: String(th.held), up: th.held >= a }];
          if (ne.heldFx === 'reset' && a) {
            const r4 = applyOutcome({ text: '', effects: [{ p: 'p:sehvet', d: 5 * Math.min(3, a) }] }, charIds);
            if (r4.changes.length) o.onChanges = [...o.onChanges, ...r4.changes];
            if (a >= 3) setTimeout(() => notify('🌊 Üç kez tuttun: baraj taşkın! 🔥 Şehvet +15', '🌊'), 1200);
          }
        }
        // 💧 ıslaklık: wet +/− ya da wetFx 'dry' (kurulandı)
        if (ne && (ne.wet || ne.wetFx)) {
          const a = wetOf(th), b = wetSet(th, ne.wetFx === 'dry' ? 0 : a + (+ne.wet || 0));
          if (b !== a) o.onChanges = [...(o.onChanges || []), { who: String((c || {}).name || '').split(' ')[0] || 'O', label: '💧 Islaklık', from: WET_LV[a], to: WET_LV[b], up: b >= a }];
        }
        // 🔢 durum sayaçları (yük, içinde kalma, sarılma, sıkma, teknik)
        if (ne) { const cc = cntApply(th, ne, c, !!protEvId('condom') && ctx.done.has(protEvId('condom'))); if (cc.length) o.onChanges = [...(o.onChanges || []), ...cc]; }
        if (ne && String(catOfEv(ne).label).toLocaleLowerCase('tr') === 'nursing') {
          th.nurseRun = (th.nurseRun || 0) + 1;
          charIds.map(byId).filter(Boolean).forEach(k => { k.lastNurse = Date.now(); k.nurseN = (+k.nurseN || 0) + 1; });
          if (th.nurseRun % 3 === 0) {
            const r3 = applyOutcome({ text: '', effects: [{ p: 'p:samimiyet', d: 5 }, { p: 'p:ask', d: 3 }] }, charIds);
            if (r3.changes.length) o.onChanges = [...(o.onChanges || []), ...r3.changes];
            setTimeout(() => notify('🤱 Üç emzirme art arda: 🫂 Samimiyet +5, ❤️ Aşk +3', '🤱'), 1200);
          }
        } else if (ne && !['lactation', 'lactation fantasy'].includes(String(catOfEv(ne).label).toLocaleLowerCase('tr'))) th.nurseRun = 0;
        return o;
      };
      if (!res) return onFx();
      if (res.blocked) { o.outcome = { text: res.blocked.text, pct: res.blocked.pct, blocked: res.blocked.why }; return onFx(); }
      const out = res.out, r = applyOutcome(out, charIds);
      // 🎲 sonuç kartın altında ayrı kutuda görünür (⭐ varsayılana düştüyse olmayan sonuç da yazılır)
      if (r.text || r.changes.length || r.fired.length || res.fallback) o.outcome = { text: r.text, pct: out.pct, changes: r.changes, fired: r.fired.map(f => f.text), ...(res.fallback ? { fallback: res.fallback } : {}) };
      const nx = out.next && allEvents().find(x => x.id === out.next);
      if (nx) next(nx);
      r.fired.forEach(f => next(f.ev));
      return onFx();
    }
    // 📜 sohbete doğrudan seçilen olay: sen mesaj olarak yazarsın, 🎲 sonucu (📈 parametre değişimleriyle) karakterden mesaj olarak gelir.
    // Sonucun "sonraki olay"ı ve ⚡ eşik olayları hemen ardından aynı şekilde gelir (en fazla MAX_CHAIN adım)
    // 🔗 zincir: ↪ sonraki olay / ⚡ eşik / 🎚️ değere göre gelen olaylar ayrı mesaj olarak kalır (boşalma sayısı, miktar, fantezi onlara bakar)
    // ama chain: <kök mesaj id> ve why ile işaretlenir; sohbette kök olayın kartında tek "an kartı" olarak çizilir (itemHtml)
    function modeTitleNow() {
      const all = allEvents(), md = list.filter(m => m.from !== 'sys').slice(-20).map(m => m.ev && all.find(y => y.id === m.ev)).filter(x => x && String(catOfEv(x).label).toLocaleLowerCase('tr') === 'mode').pop();
      return md ? md.title : '';
    }
    zevkCtx.mode = th.mode || '';
    // 💥 bir kademe sert Mode (Gentle → Passionate → Assertive → Rough → Brutal; mod yoksa Rough; en sertteyse null). 🚫 izin vermediği atlanır
    function harderMode(ch) {
      const r = MODE_RANK[String(th.mode || '').toLocaleLowerCase('tr')];
      for (const t of MODE_LADDER.slice(r == null ? 3 : r + 1)) { const e = pickByTitles([t], ch); if (e) return e; }
      return null;
    }
    function eventMessages(e, subId, depth = 0, root = null, why = '') {
      // 🎯 grupta olay (etkiler, sonuç, hamilelik) sadece hedef kıza; 👯 üçlü olaylar ikisine
      const trio = group && isTrioEv(e), ids = group && !trio ? chatCharIds().slice(0, 1) : chatCharIds(), sc = { chars: ids }, live = withSub(evLive(e), subId), ev = scEventOut(live, sc);
      // 👗 penetrasyonlu pozisyondan önce alt taraf giyiliyse önce soyunma olayı; soyunma / giyinme olayı durumu yazar, cümlesi bot cevabına (th.dressSay)
      const dch = byId(ids[0]);
      // 👭 tanıdık kıskançlığı: tekli sohbette pozisyon / boşalma anı (arkadaşı sonradan öğrenir, knowJealous)
      if (dch && !group && !depth && (isPosEv(e) || (e.tags || []).some(t => lowTag(t) === 'boşalma'))) dch.sexAt = Date.now();
      // 🗝️ Our Secret: ailesine söylemeyeceğine yemin etti (famTalk: akrabaları %10 öğrenir)
      if (dch && !group && e.id === 'mvfm33oursecret') dch.famOath = 1;
      const pre = undressFirst(e, dch);
      if (pre && pre.id !== e.id) eventMessages(pre, null, depth, root, why);
      if (dch && DRESS_EV[e.title]) (th.dressSay = th.dressSay || {})[dch.id] = { t: dressDo(dch, DRESS_EV[e.title]), k: DRESS_EV[e.title] };
      if (dch) accWear(dch, e);
      const ts = Math.max(Date.now(), ((list[list.length - 1] || {}).ts || 0) + 1);
      // evc / oc: sohbette olay ve sonuç kartı olarak çizilir; grupta tg = kime (🎯 ad ya da 👯 ikisi)
      const evc = { title: live.title, emojis: live.emojis || '', color: ev.color || '', level: ev.level || '', ...(live.subOf ? { sub: live.subOf } : {}), ...(root && why ? { why } : {}),
        ...(group ? { tg: trio ? '👯 ikisi' : '🎯 ' + ((byId(ids[0]) || {}).name || '').split(' ')[0] + chatCharIds().slice(1).map(id => ' · 💞 ' + ((byId(id) || {}).name || '').split(' ')[0]).join('') } : {}) };
      const mid = Store.uid();
      // 🔀 pozisyon geçişi: kartta önceki pozisyondan oklu zincir
      const pp = isPosEv(e) && posNow();
      if (pp && pp.id !== e.id) evc.prev = { t: pp.title, emo: pp.emojis || '' };
      const ctx = condCtx(ids);
      // 🧠 olay hafızası: yazdığın olayda (zincirle gelen boşalmada da) sıra / sayı kuralı; boşalmada turun en çok yapılan pozisyonu karaktere (lastTop)
      const mem = !depth || memCum(e) ? memKey(e, dch) : null, memT = memCum(e) && memTop(memTur().tur);
      if (!depth) { th.memLast = null; th.krSay = null; }
      if (mem) th.memLast = mem.k;
      // 📔 defter yoksa olay eklenmeden kurulsun (geriye dönük doldurma bu olayı iki kez saymasın)
      ids.forEach(id => { const k = byId(id); if (k && k !== GHOST) anOf(k); });
      list.push({ id: mid, from: 'me', text: evText(live, sc, true), ts, ev: e.id, evc, ...(root ? { chain: root } : {}) });
      // 📔 anılar defteri: olay (ilkler, sayaç), mekân, tutan kombo (kmb_*)
      const anK = mem && /^kmb_/.test(mem.k) ? MEM_RULES.find(r => r.k === mem.k) : null, anPl = anPlName((lastScene() || {}).scene);
      ids.forEach(id => anRecord(byId(id), e, anPl, anK));
      // 💥 sohbetin modu: son 20 mesajdaki son Mode olayı (yoksa boş); 🥴 Zevk çarpanı için zevkCtx
      th.mode = modeTitleNow();
      zevkCtx.mode = th.mode;
      // 🗣️ olay mesajlarım: senin ağzından otomatik mesaj (js/data/me-lines.js)
      // 🎾 vajinal olayda kondom durumu (bu ilişkide Condom / Tight Condom olduysa): kondomlu boşalmada yalnızca kondom mesajları
      // zincirle kendiliğinden gelen olaylarda da (⚡ eşik / ↪ sonraki: ör. Zevk dolunca Vaginal Creampie)
      // 🤗 sarılma modu (th.hugMode): yalnızca sarılma mesajları (olay mesajlarım kapalı olsa da)
      let meL = (th.meAdd || th.hugMode) && ((Stories.ME_EV_LINES || {})[e.title] || []);
      const meVag = (e.tags || []).some(t => String(t).toLocaleLowerCase('tr') === 'vajinal');
      const had = t => allEvents().some(x => x.title === t && ctx.done.has(x.id)), tight = meVag && had('Tight Condom'), rub = meVag && (tight || had('Condom'));
      // 🛡️ vajinal boşalmada kondom takılı mıydı (sonuç kondomu harcamadan önce): bot tepkisi "kondomkorudu" olsun
      if (meVag && catOfEv(e).label === 'Cumming') th.cumRub = rub;
      if (meL && meVag && Stories.ME_VAG_LINES) {
        const vl = Stories.ME_VAG_LINES[tight ? 'tight' : rub ? 'condom' : 'raw'] || Stories.ME_VAG_LINES.condom;
        meL = catOfEv(e).label === 'Cumming' ? (rub ? vl.cum : meL.concat(vl.cum)) : meL.concat(vl.pos);
      }
      // 🍒🍑 karakterin göğüs / kalça boyutuna göre ek mesajlar (grupta hedef kızın; 👯 üçlü olayda iki kızdan biri, {o} de onun adı)
      const meCh = (trio ? byId(pick(ids)) : byId(ids[0])) || c;
      if (meL && meCh) Object.values(Stories.ME_BODY_LINES || {}).forEach(b => {
        const sz = b.events.includes(e.title) && b.size[traitVal(meCh, b.trait)];
        if (sz && b[sz]) meL = meL.concat(b[sz]);
      });
      // 🤗 tam sarılma mesajı (%50): Doggy / Missionary ve boşalma olayları; pos: o anki pozisyon şartı, rub: kondomluyken bunlar
      // {gogus} {kalca} {gogusHis} {kalcaHis} boyuta göre (yoksa orta)
      const curPos = posNow();
      const hug = meL && Object.values(Stories.ME_HUG_LINES || {}).find(h => h.events.includes(e.title) && (!h.pos || (curPos && h.pos.includes(curPos.title))));
      if (th.hugMode && !hug) meL = [];
      let hugOn = false;
      if (hug && (th.hugMode || Math.random() < .5)) {
        // 🛏️ yatağa bastırma mesajları (bed / bedRub): ayakta, masada, küvette olan olay / pozisyonda yok
        const bedOk = !(Stories.ME_BED_SKIP || []).includes(e.title) && !(curPos && (Stories.ME_BED_SKIP || []).includes(curPos.title));
        meL = (rub && hug.rub ? hug.rub : hug.lines).concat(bedOk ? (rub && hug.bedRub ? hug.bedRub : hug.bed) || [] : []);
        hugOn = true;
        // 🎭🤗 süren rolde sarılma (ME_RP_HUG_LINES[fantKey][hug.rp]): Role-play açıkken %70, değilse %45; kondomluyken yok
        const hf = !rub && hug.rp && fantRecent(), rh = hf && ((Stories.ME_RP_HUG_LINES || {})[fantKey(hf)] || {})[hug.rp];
        if (rh && rh.length && Math.random() < (th.rp ? .7 : .45)) meL = rh;
      }
      // 🎭 rol (ME_RP_LINES: Role-play açıkken %70, değilse %45) · 🎚️ son Mode (ME_MODE_LINES) · 📊 değerler (ME_STATE_LINES, %40): sarılma seçilmediyse
      if (meL && meL.length && !hugOn) {
        const isCum = catOfEv(e).label === 'Cumming', posE = isPosEv(e) && !isCum, lowT = x => String(x || '').toLocaleLowerCase('tr');
        const fr = fantRecent(), rl = fr && (Stories.ME_RP_LINES || {})[fantKey(fr)], rpl = rl && (isCum ? rl.cum : posE ? rl.pos : null);
        if (rpl && rpl.length && Math.random() < (th.rp ? .7 : .45)) meL = rpl;
        else if (posE) {
          const allE = allEvents(), md = list.map(m => m.ev && allE.find(y => y.id === m.ev)).filter(x => x && lowT(catOfEv(x).label) === 'mode').pop();
          const ml = md && md.id !== e.id && (Stories.ME_MODE_LINES || {})[lowT(md.title)];
          if (ml) meL = meL.concat(ml, ml);
          const SL = Stories.ME_STATE_LINES || {}, pv = (who, l) => { const p = allParams().find(x => (x.who === 'me') === (who === 'me') && lowT(x.label) === l); return p ? paramVal(who === 'me' ? S().user : meCh, p) : null; };
          const z = pv('me', 'zevk'), ac = meCh && pv('her', 'acı'), ua = meCh && pv('her', 'uyarılma');
          const st = [...(z >= 60 ? SL.zevk || [] : []), ...(ac >= 30 ? SL.aci || [] : []), ...(ua >= 60 ? SL.uyarilma || [] : [])];
          if (st.length && Math.random() < .4) meL = st;
        }
      }
      if (mem && mem.me && meL && meL.length && !hugOn && Math.random() < .4) meL = mem.me;
      const bl = Stories.ME_BODY_LINES || {}, bw = Stories.ME_BODY_WORDS || {};
      const szOf = b => (b && meCh && b.size[traitVal(meCh, b.trait)]) || 'mid';
      // 🍆 senin Dick Size'ın (Ben → Profil; yoksa orta): {sik} {sikHis}; 🤗 sarılmada her zaman, içerideyken %35 bir cümle daha
      const DK = Stories.ME_DICK || { size: {}, words: {}, his: {}, hug: {} }, dk = DK.size[S().user.dick] || 'mid', dkSet = !!DK.size[S().user.dick];
      const meFill = t => t.replace(/\{(gogus|kalca)(His)?\}/g, (m, p, h) => { const w = (bw[p + (h || '')] || {})[szOf(p === 'gogus' ? bl.boob : bl.butt)]; return w && w.length ? pick(w) : m; })
        .replace(/\{sik\}/g, () => pick(DK.words[dk] || ['sert'])).replace(/\{sikHis\}/g, () => pick(DK.his[dk] || ['']));
      // sarılma vurgusu "içinde" der: dışarıda (Hotdogging, dışarı boşalma, tutma) yok; içe boşalma (Creampie) dahil
      const inside = meVag || (e.tags || []).some(t => String(t).toLocaleLowerCase('tr') === 'anal') || /creampie/i.test(e.title);
      // 💦 içeride boşalma: her zaman dölün uca hücumu / içine akışı (sarılmalı boşalmada da sarılma vurgusu yerine)
      const dkCum = catOfEv(e).label === 'Cumming' && (DK.cum || {})[dk];
      // 💦 sürtünmeli / dışarı boşalma (Titfuck, Buttjob, Hotdogging, … Cumshot): her zaman, {yer} pozisyona göre göğüs / kalça / ten
      const dkRub = dkSet && !inside && dickRubSpot(e, curPos);
      // ✋ tutma · 💍 Cock Ring · 🛡️ korunma: her zaman, boyuta göre
      const dkSp = dkSet && dickSpecial(DK, e.title, dk);
      const dkAdd = dkSp && (dkSp.pool || []).length ? dickFill(DK, e.title)(pick(dkSp.pool)) : dkRub ? pick(DK.rub[dk] || ['']).replace(/\{yer\}/g, () => pick((DK.rubSpots || {})[dkRub] || ['üstüne']))
        : !dkSet || !inside ? '' : dkCum && dkCum.length ? pick(dkCum) : hugOn && (DK.hug[dk] || []).length ? pick(DK.hug[dk]) : inside && catOfEv(e).label !== 'Cumming' && Math.random() < .35 ? capTr(pick(DK.his[dk] || [''])) + ' 🍆' : '';
      // 👗💦 boşalırken o bölgede hâlâ giydiği parça varsa mesajın ona göre (%75; Dressed olaylarında hep giyinik sayılır; kondomluyken yok)
      if (meL && meL.length && meCh && !rub && catOfEv(e).label === 'Cumming') {
        const cz = cumZoneOf(e.title), dressedEv = /^dressed /i.test(e.title);
        const wx = cz && dressedAt(meCh, cz, dressedEv ? {} : ((th.undress || {})[meCh.id] || {}));
        const wl = wx && cumWearOf(wx, cz, 'me');
        if (wl && Math.random() < .75) meL = [wl];
      }
      // 👩‍❤️‍👩 lezbiyen olayında yalnızca olayın kendi cümleleri (kondom / sarılma / rol / kıyafete boşalma ekleri yok)
      if (meL && !th.hugMode && isLesEv(e)) meL = (Stories.ME_EV_LINES || {})[e.title] || [];
      // ✂️ senin ağzından art arda en fazla 3 mesaj (olay kartları / sonuçlar sayılmaz; onun bir cevabı sayacı sıfırlar): zincirle gelen olaylarda yığılmasın
      let meRun = 0;
      for (let i = list.length - 1; i >= 0; i--) { const x = list[i]; if (x.from === 'her' && !x.oc) break; if (x.from === 'me' && !x.ev) meRun++; }
      if (meRun >= 3) meL = null;
      // 👯 grupta hedef pozisyondayken %45 öbür kız da mesajıma girer ("Bu arada Selin boynumu öpüyor 💋")
      const o2 = group && !trio && isPosEv(e) && byId(chatCharIds()[1]);
      // {gogus2} {kalca2} (+His): öbür kızın kendi göğüs / kalça boyutuna göre
      const sz2 = b => (b && o2 && b.size[traitVal(o2, b.trait)]) || 'mid';
      const grpAdd = o2 && Math.random() < .45 ? pick(GRP_ME_ADD).replace(/\{o2\}/g, o2.name.split(' ')[0])
        .replace(/\{(gogus|kalca)2(His)?\}/g, (x, p, h) => { const w = (bw[p + (h || '')] || {})[sz2(p === 'gogus' ? bl.boob : bl.butt)]; return w && w.length ? pick(w) : ''; }) : '';
      // 🫂 DeepHugging: derin mesajlar açıkken %45 (olay mesajı yoksa her zaman) kalıptan; sarılma modu / sarılma seçildiyse sarılma temaları
      const dhT = th.dhOn && meRun < 3 && !isLesEv(e) && (!(meL && meL.length) || Math.random() < .45) ? dhGen('me', e, meCh, { hug: th.hugMode || hugOn, pos: curPos }) : '';
      if (dhT) list.push({ id: Store.uid(), from: 'me', text: dhT, ts, dh: 1, ...(meCh ? { ml: adLang(meCh) } : {}) });
      else if (meL && meL.length) list.push({ id: Store.uid(), from: 'me', text: [meFill(pick(meL)), isLesEv(e) ? '' : dkAdd, grpAdd].filter(Boolean).join(' ').replace(/\{o\}/g, ((meCh || {}).name || '').split(' ')[0]), ts, ...(meCh ? { ml: adLang(meCh) } : {}) });
      markDone(e.id, live.subId);
      trPos = posNow(); trCh = c;
      // ↩️ Pull-Out sözü (kondom / hap / Nothing / hamilelik / ısrara razı olma yoksa): Zevk eşiğinde bitiş çoğu zaman dışarı (trTarget)
      trPull = !!dch && !(dch.fields || {}).hamile && !th.izinVerdi && (p => p.pullout && !p.condom && !p.pill && !p.nothing)(protOf(dch));
      // 🐮 Cow Girl sürüyor: hamile olmasa da orgazmda süt gelir, her pozisyonda 🍼 Süt +12
      const cowF = fantRecent(), cowOn = !!cowF && fantKey(cowF) === 'fxinek';
      const bands = bandPicks(allEvents().find(x => x.id === e.id) || e, ids, cowOn);
      if (!depth) useEvents([e.id]);
      // 🎈💊 bitiş korunma sonucu (finProtRoll): 💥 yırtık / 🎈 içeride kaldı → korunma kalkar, hamilelik şansı açılır; 💊 sabah hapı → hamilelik sonucu bu bitişte çıkmaz
      let pcOuts = ev.outcomes, pcCtx = ctx, pcOc = null, pcRisk = false;
      const pcCh = byId(ids[0]), pcWasH = !!(pcCh && (pcCh.fields || {}).hamile);
      const pcLow = s => String(s || '').toLocaleLowerCase('tr'), pcEvT = t => allEvents().find(x => pcLow(x.title) === t), pcNm = pcCh ? String(pcCh.name || '').split(' ')[0] : '';
      const pcPar = l => (allParams().find(x => x.who !== 'me' && pcLow(x.label) === l) || {}).id;
      if (pcCh) {
        const kp = protOf(pcCh), nm = pcNm, low = pcLow, evT = pcEvT;
        const pk = finProtRoll(ev.outcomes, { ...kp, hamile: pcWasH, baby: !!th.babyTry });
        // 😰 gecikme korkusu için: bu bitişte gerçekten korunmasız içine (yırtık / kaydı / hap unutuldu ya da hiç korunma yok)
        pcRisk = ['tear', 'slip', 'forgot'].includes(pk) || (pk === '' && finProtOn(ev.outcomes, { ...kp, hamile: pcWasH, baby: !!th.babyTry }) && !kp.condom && !kp.pill);
        if (pk === 'pillok') pcOuts = ev.outcomes.filter(o => !isPreg(o));
        else if (pk === 'forgot') {
          pcOc = { text: `💊 ${nm} hapını unutmuş! Bu sefer hap korumadı · 💊 Morning-After Pill`, pct: 4, ev: 'Forgot Pill' };
          quickPin(evT('morning-after pill'), th);
        }
        if (pk === 'tear' || pk === 'slip') { condomOff(); pcCtx = condCtx(ids); }
        if (pk === 'tear') {
          pcOc = { text: `💥 Kondom yırtık çıktı! ${nm} korunmasız kaldı · 💊 Morning-After Pill`, pct: 5, ev: 'Condom Break' };
          quickPin(evT('morning-after pill'), th);
        } else if (pk === 'slip') {
          const gp = (allParams().find(x => x.who !== 'me' && low(x.label) === 'güven') || {}).id;
          pcOc = { text: `🎈 Kondom içeride kaldı! ${nm} panikledi 😰 · 🧪 Pregnancy Test`, pct: 3, ev: 'Condom Slip', fx: gp ? [{ p: 'p:' + gp, d: -5 }] : [] };
          quickPin(evT('pregnancy test'), th);
        } else if (pk === 'pill') {
          pcOuts = ev.outcomes.filter(o => !isPreg(o));
          pcOc = { text: `💊 "Sabah hapı alalım" · ${nm} risk almak istemiyor, hamilelik olmayacak`, pct: 20, ev: 'Morning-After Pill' };
          quickPin(evT('morning-after pill'), th);
        }
      }
      if (pcOc) {
        const r8 = applyOutcome({ text: '', effects: pcOc.fx || [] }, ids);
        list.push({ id: Store.uid(), from: 'her', ...(group && ids[0] ? { who: ids[0] } : {}), text: pcOc.text, oc: { pct: pcOc.pct, changes: r8.changes, fired: [], ev: pcOc.ev }, ts: ts + 1 });
      }
      const res = resolveOutcome(pcOuts, pcCtx), chain = [];
      spendConds(pcOuts, pcCtx);
      const who = group && ids[0] ? { who: ids[0] } : {};
      if (res && res.blocked) list.push({ id: Store.uid(), from: 'her', ...who, text: res.blocked.text || '🎲 Sonuç', oc: { pct: res.blocked.pct, blocked: res.blocked.why, ev: live.title }, ts: ts + 1 });
      else if (res) {
        const out = res.out, r = applyOutcome(out, ids);
        if (r.text || r.changes.length || r.fired.length || res.fallback) list.push({ id: Store.uid(), from: 'her', ...who, text: r.text || '🎲 Sonuç',
          oc: { pct: out.pct, changes: r.changes, fired: r.fired.map(f => f.text), ev: live.title, ...(out.fert != null ? { fert: out.fert } : {}), ...(res.fallback ? { fallback: res.fallback } : {}) }, ts: ts + 1 });
        const nx = out.next && allEvents().find(x => x.id === out.next);
        if (nx) chain.push([nx, 'next']);
        r.fired.forEach(f => chain.push([f.ev, f.text]));
      }
      // 🎲 bitiş ek sonuçları (finExtraRoll): 😰 gecikme korkusu · 🍼 süt geldi · 🧾 iz kaldı · 🦵 bacakları titriyor
      if (pcCh && pcLow(catOfEv(e).label) === 'cumming') {
        const cz = cumZoneOf(e.title), wx = cz && dressedAt(pcCh, cz, /^dressed /i.test(e.title) ? {} : ((th.undress || {})[pcCh.id] || {}));
        const hmNow = !!(pcCh.fields || {}).hamile, evli = !!(pcCh.fields || {}).evli;
        const xs = finExtraRoll({ risk: pcRisk, preg: !pcWasH && hmNow, hamile: pcWasH, milk: milkV(pcCh), dressed: !!wx, rough: /rough|brutal/.test(pcLow(th.mode)) });
        xs.forEach(k => {
          const fx = [], P = pcPar;
          let text = '';
          if (k === 'scare') { if (P('güven')) fx.push({ p: 'p:' + P('güven'), d: -3 }); quickPin(pcEvT('pregnancy test'), th); text = `😰 ${pcNm} endişeli: "Ya tuttuysa?" · 🧪 Pregnancy Test`; }
          else if (k === 'milk') { if (P('süt')) fx.push({ p: 'p:' + P('süt'), d: 10 }); quickPin(pcEvT('breastfeeding'), th); text = `🍼 ${pcNm}: göğüslerinden süt geldi · 🍼 Breastfeeding`; }
          else if (k === 'stain') {
            (th.stain = th.stain || {})[pcCh.id] = wx.name || 'kıyafet';
            if (evli && P('şüphe')) fx.push({ p: 'p:' + P('şüphe'), d: 3 });
            text = `🧾 ${wx.name || 'Kıyafeti'} üstünde iz kaldı${evli ? ' · kocası fark edebilir 🕵️' : ''}`;
          } else if (k === 'shaky') {
            const pid = painParam(), gen = pcEvT('gentle');
            if (pid) fx.push({ p: 'p:' + pid, d: 5 });
            if (gen) chain.push([gen, '🦵 bacakları titriyor']);
            text = `🦵 ${pcNm}'in bacakları titriyor, biraz yavaşlamak istiyor · 🕊️ Gentle`;
          }
          const r9 = applyOutcome({ text: '', effects: fx }, ids);
          list.push({ id: Store.uid(), from: 'her', ...who, text, oc: { pct: FIN_EXTRA[k].pct, changes: r9.changes, fired: [], ev: FIN_EXTRA[k].label }, ts: ts + 1 });
        });
      }
      // ⚡ olunca etkileri (sonuçtan sonra): olay kartında görünür
      // 👯 grupta olunca etkileri hedef olmayan kıza da (o da orada, dahil); 🎲 sonuç (hamilelik vb.) sadece hedefte kalır
      const allIds = group ? chatCharIds() : ids;
      if ((ev.onEffects || []).length) {
        const r2 = applyOutcome({ text: '', effects: ev.onEffects }, allIds);
        if (r2.changes.length) evc.changes = r2.changes;
        r2.fired.forEach(f => chain.push([f.ev, f.text]));
      }
      // 👀 öbür kız izliyor / eşlik ediyor: pozisyonda onun 🔥 Uyarılma'sı da +6
      const side = allIds.filter(id => !ids.includes(id)), uyP = side.length && isPosEv(e) && (allParams().find(x => x.who !== 'me' && String(x.label).toLocaleLowerCase('tr') === 'uyarılma') || {}).id;
      if (uyP) {
        const r5 = applyOutcome({ text: '', effects: [{ p: 'p:' + uyP, d: 6 }] }, side);
        if (r5.changes.length) evc.changes = [...(evc.changes || []), ...r5.changes];
        r5.fired.forEach(f => chain.push([f.ev, f.text]));
      }
      const vc = virginFx(e.id, ids);
      if (vc.length) evc.changes = [...(evc.changes || []), ...vc];
      // 💧 ıslaklık + 🔢 durum sayaçları (v1324: ikisi de önceden sadece senaryo yolunda eventScene'de işliyordu)
      { const ne = allEvents().find(x => x.id === e.id) || e, k = byId(ids[0]), who = String((k || {}).name || '').split(' ')[0] || 'O';
        if (ne.wet || ne.wetFx) { const a = wetOf(th), b = wetSet(th, ne.wetFx === 'dry' ? 0 : a + (+ne.wet || 0)); if (b !== a) evc.changes = [...(evc.changes || []), { who, label: '💧 Islaklık', from: WET_LV[a], to: WET_LV[b], up: b >= a }]; }
        const cc = cntApply(th, ne, k, !!protEvId('condom') && ctx.done.has(protEvId('condom')));
        if (cc.length) evc.changes = [...(evc.changes || []), ...cc]; }
      if (mem && mem.fx.length) {
        const fx = mem.fx.map(([l, d]) => { const p = allParams().find(x => x.who !== 'me' && memLow(x.label) === l); return p && { p: 'p:' + p.id, d }; }).filter(Boolean);
        const r6 = fx.length ? applyOutcome({ text: '', effects: fx }, ids) : null;
        if (r6 && r6.changes.length) evc.changes = [...(evc.changes || []), ...r6.changes];
        if (r6) r6.fired.forEach(f => chain.push([f.ev, f.text]));
        notify(`🧠 ${mem.icon} ${mem.name}`, '🧠');
      }
      if (memT) ids.forEach(cid => { const k0 = byId(cid); if (k0) k0.lastTop = memT.title; });
      // 💔 sevmediği olay: o karakterin 🤝 Güven −3, ❤️ Aşk −1
      const lowT = s => String(s || '').toLocaleLowerCase('tr'), relP = l => (allParams().find(x => x.who !== 'me' && lowT(x.label) === l) || {}).id;
      const hate = ids.filter(cid => ((byId(cid) || {}).dislikes || []).includes(e.id)), guvP = relP('güven'), askP = relP('aşk');
      if (hate.length && guvP && askP) {
        const r3 = applyOutcome({ text: '', effects: [{ p: 'p:' + guvP, d: -3 }, { p: 'p:' + askP, d: -1 }] }, hate);
        if (r3.changes.length) evc.changes = [...(evc.changes || []), ...r3.changes];
      }
      const sutP = relP('süt');
      if (cowOn && sutP && isPosEv(e) && catOfEv(e).label !== 'Cumming') {
        const r4 = applyOutcome({ text: '', effects: [{ p: 'p:' + sutP, d: 12 }] }, ids);
        if (r4.changes.length) evc.changes = [...(evc.changes || []), ...r4.changes];
      }
      // 🐮 Cow Girl olunca 🍼 Breastfeeding ⚡ kısayollara: emzirmek ister
      if (lowT(e.title) === 'cow girl') { const bf = allEvents().find(x => lowT(x.title) === 'breastfeeding'); if (bf) quickPin(bf, th); }
      if (!depth) {
        // 😣 acı / rahatlık
        ids.forEach(cid => {
          const c0 = byId(cid), d = c0 && painDelta(e, c0), pid = painParam();
          if (!d || !pid) return;
          const r4 = applyOutcome({ text: '', effects: [{ p: 'p:' + pid, d }] }, [cid]);
          if (r4.changes.length) evc.changes = [...(evc.changes || []), ...r4.changes];
        });
        modeMusic(e);
        fantTheme(e);
      }
      if (lowT(e.title) === 'orgazm') sfx('orgasm');
      // 💥 Ses efektleri: boşalma / Squirt → fışkırma; önden / arkadan pozisyon → ten tene çarpma (sert Mode'larda hızlı)
      if ((e.tags || []).some(x => lowT(x) === 'boşalma') || lowT(e.title) === 'squirt') sfx('cum');
      else if (/^slap /.test(lowT(e.title))) sfx('slap', { n: 1, vol: .85 });
      else if (['forward', 'backward'].includes(lowT(catOfEv(e).label))) {
        const md = list.slice(-20).map(m => m.ev && allEvents().find(y => y.id === m.ev)).filter(x => x && lowT(catOfEv(x).label) === 'mode').pop(), mt = md ? lowT(md.title) : '';
        sfx('slap', /rough|brutal|bağırtmalı|ağlatmalı/.test(mt) ? { n: 7, gap: .24, vol: .7 } : /gentle/.test(mt) ? { n: 3, gap: .6, vol: .4 } : {});
      }
      ids.forEach(cid => { const c0 = byId(cid); if (c0) bodyTick(c0, 0, txt => list.push({ id: Store.uid(), from: 'sys', text: txt, ts: nowTs() + 1 })); });
      // ⏸️ edging sayacı (th.edge, en çok 5): Edging +1; sayaç doluyken izinsiz orgazm (⚡ Uyarılma eşiği) tutulur.
      // Permission to Come biriken turları bonusla verir ve Orgazm'ı getirir; Ruined Finish turları boşa harcar, orgazm olmaz
      const edT = lowT(e.title), edN = th.edge || 0, EDGE_MAX = 5;
      const edSys = t => list.push({ id: Store.uid(), from: 'sys', text: t, ts: nowTs() + 1 });
      const edFx = fx => { const r7 = applyOutcome({ text: '', effects: fx }, ids); if (r7.changes.length) evc.changes = [...(evc.changes || []), ...r7.changes]; };
      if (edT === 'edging') { th.edge = Math.min(EDGE_MAX, edN + 1); edSys(`⏸️ Sınırda tutuluyor: ${th.edge}/${EDGE_MAX} · izin vermeden gelemez`); }
      else if (edT === 'permission to come') {
        if (edN) {
          th.edge = 0;
          edFx([{ p: 'p:sehvet', d: 4 * edN }, { p: 'p:ask', d: edN }, { p: 'p:guven', d: edN }]);
          const org = allEvents().find(x => lowT(x.title) === 'orgazm');
          if (org && !chain.some(([x]) => x.id === org.id)) chain.push([org, `🙏 ${edN} tur sonra izin`]);
          edSys(`💥 ${edN} tur sınırda tuttun, şimdi izin verdin: Şehvet +${4 * edN}, Aşk +${edN}, Güven +${edN}`);
        } else edSys('🙏 Bekleyen tur yok · önce ⏸️ Edging: her tur izinle gelen orgazmı büyütür');
      } else if (edT === 'ruined finish') {
        if (edN) { th.edge = 0; edFx([{ p: 'p:sehvet', d: 3 * edN }, { p: 'p:guven', d: -1 }]); edSys(`💔 ${edN} tur boşa gitti: zirveye vardı ama gelemedi · Şehvet +${3 * edN}, Güven −1`); }
        else edSys('💔 Sayaç boştu · önce ⏸️ Edging ile sınıra getir');
      }
      // 📳 vibratör seviyesi (th.vib 0–5): Vibrator Control / Remote Toy her yazılışta +1, Uyarılma +3×seviye; 5'te Orgazm gelir
      // (edging sayacı doluysa aşağıda tutulur). Orgazm ya da bir boşalma olayı seviyeyi sıfırlar
      // 🌊🎲📲🔋 titreşim modu (th.vibMode dalga / rastgele), kumanda (th.vibBy sen / o), pil (th.batt 0–100, yoksa 100): olay alanları vibMode, remote, charge
      const VMAX = VIB_LV.length - 1, vibSet = edT === 'vibrator control' || edT === 'remote toy' || e.vib != null;
      if (e.vibMode != null) th.vibMode = e.vibMode;
      if (e.remote) { th.vibBy = e.remote; edSys(e.remote === 'o' ? '📲 Kumanda artık onda: titreşimi o yönetiyor' : '📲 Kumanda sende'); }
      if (e.charge) { th.batt = 100; edSys('🔋 Şarj edildi · %100'); }
      if (!vibSet && th.vib > 0 && th.vib < VMAX && (th.vibMode || th.vibBy === 'o')) {
        let nv = th.vib;
        if (th.vibMode === 'dalga') { th.vibDir = th.vibDir || 1; nv += th.vibDir; if (nv >= VMAX - 1 || nv <= 1) th.vibDir = -th.vibDir; }
        else if (th.vibMode === 'rastgele') nv = 1 + Math.floor(Math.random() * (VMAX - 1));
        else nv += 1;
        nv = Math.max(1, Math.min(VMAX, nv));
        if (nv !== th.vib) {
          th.vib = nv;
          edSys(`📳 ${th.vibMode === 'dalga' ? '🌊 dalga' : th.vibMode === 'rastgele' ? '🎲 rastgele' : '📲 o artırdı'} · Titreşim ${nv}/${VMAX} · ${VIB_LV[nv]}`);
          const org = nv === VMAX && allEvents().find(x => lowT(x.title) === 'orgazm');
          if (org && !chain.some(([x]) => x.id === org.id)) chain.push([org, '📳 en yüksek kademe']);
        }
      }
      if (edT === 'vibrator control' || edT === 'remote toy' || e.vib > 0) {
        if (!th.vibBy) th.vibBy = 'sen';
        const v = th.vib = Math.min(VIB_LV.length - 1, (th.vib || 0) + (e.vib || 1));
        edFx([{ p: 'p:umvjzd17hys1oy', d: 3 * v }]);
        edSys(`📳 Titreşim ${v}/${VIB_LV.length - 1} · ${VIB_LV[v]} · Uyarılma +${3 * v}`);
        const vch = byId(ids[0]);
        th.vibSay = vch ? stLine(vch, 'vib' + v, VIB_SAY[v], fxNow()) : null;
        const org = v === VIB_LV.length - 1 && allEvents().find(x => lowT(x.title) === 'orgazm');
        if (org && !chain.some(([x]) => x.id === org.id)) chain.push([org, '📳 en yüksek kademe']);
      } else if (th.vib && (edT === 'orgazm' || e.vib === 0 || (e.tags || []).some(x => lowT(x) === 'boşalma'))) th.vib = 0;
      if (e.battOff) th.batt = 0;
      else if (th.vib > 0) {
        th.batt = Math.max(0, (th.batt == null ? 100 : th.batt) - 3 * th.vib);
        if (!th.batt) {
          th.vib = 0; edSys('🔋 Pil bitti: titreşim sustu · 🔌 Charge It ile şarj et');
          const bd = allEvents().find(x => lowT(x.title) === 'battery dies');
          if (bd && bd.id !== e.id && !chain.some(([x]) => x.id === bd.id)) chain.push([bd, '🔋 pil bitti']);
        }
      }
      if (!th.vib) { delete th.vibMode; delete th.vibDir; }
      // 💎📳 oyuncaklar (Tur 20): c.stretch 💎 Açılma 0–100 (tıpa takılıyken her olay +1, anal +3, e.stretchUp); e.seal → th.sealed (önde tıpa çıkana kadar içinde);
      // e.unseal siler; e.accOff yuvaları çıkarır. Tıpa başka yoldan çıktıysa mühür de kalkar
      const tc = byId(ids[0]);
      if (tc) {
        const tu = (th.undress = th.undress || {})[tc.id] = (th.undress || {})[tc.id] || {};
        (e.accOff || []).forEach(s => { const x = clItem(outfitOf(tc)[s]); if (x && !slotOff(tu, s)) { undressSlots(tu, [s]); edSys(`${x.emoji} ${x.name} çıkarıldı`); } });
        const tpi = clItem(outfitOf(tc).tipa), plugIn = !!tpi && !slotOff(tu, 'tipa');
        const sadd = (e.stretchUp || 0) + ((e.tags || []).some(x => lowT(x) === 'anal') ? 3 : 0) + (plugIn && tpi.id !== 'onplug' ? 1 : 0);
        if (sadd) {
          const was = tc.stretch || 0, now = tc.stretch = Math.min(100, was + sadd), m = [25, 50, 75, 100].find(k => was < k && now >= k);
          if (m) edSys(`💎 Açılma ${now}/100 · ${STRETCH_SAY[m]}`);
        }
        if (e.seal) { th.sealed = { at: tc.life || 0 }; edSys('🔒 İçi mühürlendi: tıpa çıkana kadar hepsi içinde kalır'); }
        else if (th.sealed && (e.unseal || !(plugIn && tpi.id === 'onplug'))) { delete th.sealed; if (e.unseal) edSys('🌊 Mühür açıldı: tutulan her şey dışarı aktı'); }
        // 📿 boncuk (th.beads 0–5): e.bead +n; e.beadPull hepsini çeker, Uyarılma +6 × boncuk
        if (e.bead) { th.beads = Math.min(5, (th.beads || 0) + e.bead); edSys(`📿 Boncuk ${th.beads}/5 içinde`); }
        if (e.beadPull && th.beads) { edFx([{ p: 'p:umvjzd17hys1oy', d: 6 * th.beads }]); edSys(`📿 ${th.beads} boncuk tek hamlede çıktı · Uyarılma +${6 * th.beads}`); th.beads = 0; }
        // 🔮 Ben Wa adımı (th.benwa): toplar takılıyken her olay +1, e.benwaUp +n; 8'de kendiliğinden Ben Wa Slip
        const toyNow = clItem(outfitOf(tc).oyuncak), toyIn = !!toyNow && !slotOff(tu, 'oyuncak');
        if (toyIn && toyNow.id === 'benwa') {
          th.benwa = (th.benwa || 0) + (e.benwaUp || 1);
          if (e.benwaUp) edSys(`🔮 Ben Wa · ${th.benwa} adım`);
          const sl = th.benwa >= 8 && allEvents().find(x => lowT(x.title) === 'ben wa slip');
          if (sl && sl.id !== e.id && !chain.some(([x]) => x.id === sl.id)) chain.push([sl, '🔮 çok yürüdü']);
        } else delete th.benwa;
        // ⛓️ mandal süresi (u.toyAt): Clamp Release (e.clampFx) Uyarılma + süre / 2 dk (en çok 30)
        if (e.clampFx && toyIn && toyNow.id === 'mandal') {
          const mn = Math.max(0, (tc.life || 0) - (tu.toyAt == null ? tc.life || 0 : tu.toyAt)), b = Math.min(30, Math.round(mn / 2));
          if (b) { edFx([{ p: 'p:umvjzd17hys1oy', d: b }]); edSys(`⛓️ ${mn} dakikadır takılıydı · Uyarılma +${b}`); }
          undressSlots(tu, ['oyuncak']); edSys(`${toyNow.emoji} ${toyNow.name} çıkarıldı`);
        }
        // 🧰 oyuncak koleksiyonu (c.toys): e.toyBuy eksik bir oyuncak ekler
        if (e.toyBuy) { const nx = toyBuy(tc); edSys(nx ? `🛒 Yeni oyuncak: ${TOYS[nx][0]} ${TOYS[nx][1]}` : '🛒 Koleksiyon tam, her oyuncak var'); }
      }
      // 😴 uyku (Tur 29): th.sleep derinliği 3 derin → 0 uyanık (th.sleepN = hangi gece). Uyku olayında (bitiş hariç) zar:
      // uyur / kıpırdar (−1) / uyanır (0). Uyanınca c.sleepOk.join ise Wake & Join zincirlenir, değilse durursun
      const slc = e.sleep && byId(ids[0]);
      if (slc) {
        const snm = String(slc.name || '').split(' ')[0], sn = sleepNight(thMin(th));
        if (th.sleepN !== sn) { delete th.sleep; th.sleepN = sn; }
        if (e.sleep === 'ask') { slc.sleepOk = { join: Math.random() < .7 }; edSys(`🔑 ${snm} uyurken izin verdi · uyanırsa: ${slc.sleepOk.join ? '"devam et"' : '"dur"'}`); }
        else if (e.sleep === 'morning') { delete slc.sleptWith; delete th.sleep; }
        else if (e.sleep !== 'night') {
          slc.sleptWith = true;
          if (e.wake || e.fake) { th.sleep = 0; edSys(e.fake ? `😏 ${snm} aslında uyanıkmış` : `👀 ${snm} uyandı`); }
          else if (!(e.tags || []).some(x => ['boşalma', 'orgazm'].includes(lowT(x)))) {
            const was = th.sleep == null ? 3 : th.sleep, r = Math.random();
            th.sleep = r < (was <= 1 ? .35 : .12) ? 0 : r < .45 ? Math.max(1, was - 1) : was;
            if (!th.sleep) {
              const join = (slc.sleepOk || {}).join !== false, wj = join && allEvents().find(x => lowT(x.title) === 'wake & join');
              edSys(join ? `👀 ${snm} uyandı, gülümsedi: "Durma"` : `👀 ${snm} uyandı · kuralı "uyanırsam dur": durdun, sarılıp uyudunuz`);
              if (wj && wj.id !== e.id && !chain.some(([x]) => x.id === wj.id)) chain.push([wj, '👀 uyandı']);
            } else edSys(`😴 Uyku ${th.sleep}/3 · ${th.sleep < was ? `${snm} kıpırdadı` : th.sleep === 3 ? 'derin uykuda' : 'hafif uykuda'}`);
          }
        }
      }
      // 🛡️✋ korunma / tutma olayları (v921): kondom yırtılır / çıkar, içine izni, bebek denemesi, ön sıvı, test, birlikte tutma.
      // Cevaptaki durum baloncuğu th.krSay ile gider (botEventReply)
      const kc = byId(ids[0]);
      if (kc) {
        const kp = protOf(kc), hm = !!(kc.fields || {}).hamile, nm = String(kc.name || '').split(' ')[0];
        const raw = kp.pill || kp.nothing || hm || !!((kc.chDeal || {}).rawFree);
        const al = (kc.allows || []).includes(e.id), dn = (kc.denies || []).includes(e.id), evT = t => allEvents().find(x => lowT(x.title) === t);
        const tg = t => (e.tags || []).some(x => lowT(x) === t), isCumE = lowT(catOfEv(e).label) === 'cumming';
        // 🧾 bitişte kıyafetinde iz kaldıysa Get Dressed'te onu yine giyer
        if (edT === 'get dressed' && (th.stain || {})[kc.id]) { edSys(`🧾 ${nm} lekeli ${String(th.stain[kc.id]).toLocaleLowerCase('tr')} parçasını yine giydi; iz hâlâ duruyor 😳`); delete th.stain[kc.id]; }
        if (edT === 'condom break') {
          if (kp.condom) {
            condomOff();
            th.krSay = hm ? 'yirtik_hamile' : raw ? 'yirtik_rahat' : 'yirtik_panik';
            edSys(`💥 Kondom yırtıldı! Artık korunmasızsınız${raw ? '' : ' · içine boşalırsan hamilelik riski var (💊 Morning-After Pill)'}`);
            const mp = !raw && evT('morning-after pill');
            if (mp) quickPin(mp, th);
          } else { th.krSay = 'yirtik_yok'; edSys('🎈 Takılı kondom yoktu'); }
        } else if (edT === 'take it off') {
          if (!kp.condom) { th.krSay = 'cikar_yok'; edSys('🎈 Takılı kondom yok'); }
          else if (!dn && (al || raw)) { condomOff(); th.iknaRaw = 1; th.krSay = 'cikar_ok'; edSys(`🎈 ${nm} kondomu çıkardı; ikiniz de istediniz, artık kondomsuzsunuz`); }
          else { th.krSay = 'cikar_red'; edSys(`🚫 ${nm} kondomu çıkarmak istemiyor, kondom yerinde kalıyor`); }
        } else if (edT === 'inside please') {
          if (!dn && (al || raw || kp.morning)) { th.izinVerdi = true; th.krSay = 'icine_ok'; edFx([{ p: 'p:umvjzd17hys1oy', d: 10 }]); edSys(`🥺 ${nm} içine boşalmanı istiyor · bu tur içine izin var`); }
          else { th.krSay = 'icine_red'; edSys(`🚫 ${nm} içine boşalmana izin vermiyor (hap / Nothing yok)`); }
        } else if (edT === 'try for baby') {
          if (hm) { th.krSay = 'bebek_hamile'; edSys(`🤰 ${nm} zaten hamile`); }
          else if (!dn && (al || kp.nothing)) {
            if (kp.condom) condomOff();
            th.izinVerdi = true; th.iknaRaw = 1; th.babyTry = 1; th.krSay = 'bebek_ok';
            edFx([{ p: 'p:ask', d: 3 }, { p: 'p:samimiyet', d: 2 }]);
            edSys('👶 Bebek için deniyorsunuz: kondom yok; bu tur içine boşalırsan hamilelik ihtimali artar');
          } else { th.krSay = 'bebek_red'; edSys(`🚫 ${nm} bebeğe hazır değil (Nothing izni yok)`); }
        } else if (edT === 'pre-cum worry') {
          const gp = allParams().find(x => x.who !== 'me' && lowT(x.label) === 'güven');
          th.krSay = kp.condom ? 'onsivi_kondom' : raw ? 'onsivi_rahat' : gp && paramVal(kc, gp) >= 60 ? 'onsivi_guven' : 'onsivi_endise';
        } else if (edT === 'pregnancy test') { th.krSay = hm ? 'test_pozitif' : 'test_negatif'; edSys(hm ? `🧪 İki çizgi: ${nm} hamile 🤰` : `🧪 Tek çizgi: ${nm} hamile değil`); }
        else if (tg('çekme')) {
          if (edT !== 'late pull-out') th.krSay = 'cekmebitti';
          else { th.krSay = raw ? 'gecekme_rahat' : 'gecekme'; const pt = !raw && evT('pregnancy test'); if (pt) quickPin(pt, th); }
        }
        // 🤝 Hold Together: ikiniz de tuttuysanız sonraki boşalma birlikte orgazm (Aşk +3); 💔 Ruined Hold bozar
        if (edT === 'hold together' && res && !res.blocked && res.out && /^mvkr17o1$/.test(res.out.id)) { th.together = 1; edSys('🤝 İkiniz de tuttunuz: sonraki bitiş birlikte orgazm'); }
        if (edT === 'ruined hold') th.together = 0;
        else if (th.together && tg('boşalma')) {
          th.together = 0;
          edFx([{ p: 'p:ask', d: 3 }]);
          const org = allEvents().find(x => lowT(x.title) === 'orgazm');
          if (org && !chain.some(([x]) => x.id === org.id)) chain.push([org, '🤝 birlikte']);
          edSys('💞 Birlikte geldiniz · Aşk +3');
        }
        // 👶 bebek denemesi: içine boşalınca (kondom yoksa) hamilelik sonucu çıkmadıysa %25 daha
        if (th.babyTry && isCumE && tg('vajinal') && tg('boşalma')) {
          th.babyTry = 0;
          if (!(kc.fields || {}).hamile && !isTransF(kc) && !protOf(kc).condom && Math.random() < .25) { edFx([{ p: 'f:hamile', d: 1 }]); th.babyHit = 1; edSys(`👶 Denediniz ve tuttu: ${nm} hamile kaldı 🤰`); }
        }
        // 💥 kondomlu önden pozisyonda bazen yırtılır (sert Mode'da daha sık) · 💧 korunmasızken ön sıvı gelince bazen endişelenir
        const posVag = isPosEv(e) && !isCumE && tg('vajinal'), md = lowT(th.mode || '');
        const brk = posVag && kp.condom && Math.random() < (/rough|brutal/.test(md) ? .05 : .025) && evT('condom break');
        if (brk) chain.push([brk, '💥 kondom yırtıldı']);
        const pcw = / pre-cumming$/.test(edT) && !kp.condom && !raw && ((trPos || {}).tags || []).some(x => lowT(x) === 'vajinal') && Math.random() < .35 && evT('pre-cum worry');
        if (pcw) chain.push([pcw, '💧 ön sıvı']);
      }
      actStep(e, depth, ids, evc);
      if ((th.edge || edT === 'ruined finish') && edT !== 'permission to come') {
        let held = false;
        for (let i = chain.length - 1; i >= 0; i--) if (lowT(chain[i][0].title) === 'orgazm') { chain.splice(i, 1); held = true; }
        if (held && th.edge) edSys(`⏸️ Gelmek üzereydi ama izin yok (${th.edge}/${EDGE_MAX}) · 🙏 Permission to Come ile izin ver`);
      }
      chain.push(...bands.map(b => [b, 'band']));
      if (depth) return;
      chain.slice(0, 1).forEach(([x, w]) => eventMessages(x, undefined, depth + 1, root || mid, w || 'next'));
    }
    function nextScene() {
      const last = lastScene();
      // 🎬 Monia senaryosu: sıradaki olay
      const scn = th.scenario;
      if (scn && scn.i < scn.events.length) {
        // olayın kendi mekanı varsa hikaye oraya geçer
        const n = scn.i++, e = typeof scn.events[n] === 'string' ? { text: scn.events[n] } : scn.events[n];
        const sc0 = MO().scenarios.find(s => s.id === scn.id) || {}, ids = scn.chars || sc0.chars || [];
        // ↪ / ⚡ ile gelen olay "now": hemen ardından kart olur (autoScene)
        let at0 = scn.i;
        const o = eventScene(e, last && last.scene, '', ids.length ? ids : chatCharIds(), nx => { scn.events.splice(at0++, 0, { ...scEventOut(nx, { ...sc0, chars: ids }), now: true }); });
        o.ev = `${n + 1}/${scn.events.length}`;
        return o;
      }
      if (!last) return pickPlace();
      let i = list.lastIndexOf(last);
      // buraya gelindiği kart (ipucu olmayan son mekan kartı) ve sonrası
      let j = i;
      while (j > 0 && !(list[j].scene && !list[j].scene.kind)) j--;
      const here = list.slice(j).filter(m => m.scene), used = new Set(here.map(m => m.scene.hint));
      const p = allPlaces().find(x => x.id === last.scene.place), sc = last.scene;
      const left = p ? p.hints.filter(h => !used.has(h)) : [];
      if (left.length) return { ...sc, hint: pickOf(left), kind: 'hint' };
      const moments = (Stories.MOMENTS || []).filter(h => !used.has(h));
      if ((!p || p.moments !== false) && here.length < (p ? p.hints.length : 1) + 3 && moments.length) return { ...sc, hint: pickOf(moments), kind: 'hint' };
      return pickPlace(sc.place);
    }
    function sceneMsg(sc) {
      const { hint, ...rest } = sc;
      if (!rest.kind) delete rest.kind;
      return { id: Store.uid(), from: 'sys', text: fillHint(hint), scene: { ...rest, hint }, ts: Math.max(Date.now(), ((list[list.length - 1] || {}).ts || 0) + 1) };
    }
    function addScene(sc, label) {
      if (label) snap(label);
      list.push(sceneMsg(sc));
      placeNote(sc);
      save(); draw(); refreshList();
    }
    // 📍 mekâna gelince onun ağzından not (ST_PLACE: mekan id'si, yoksa grubu); ipucu kartında ve grupta yok, az'da %50 / çok'ta hep
    function placeNote(sc) {
      const lvl = stNoteLvl(), ch = byId(chatCharIds()[0]) || c;
      if (!lvl || group || !sc || sc.kind || !ch || ch === GHOST || Math.random() > (lvl > 1 ? 1 : .5)) return;
      const p = allPlaces().find(x => x.id === sc.place), L = ST_PLACE[sc.place] || (p && ST_PLACE['g_' + groupOf(p)]);
      if (L) list.push({ id: Store.uid(), from: 'sys', text: stQuote(pickOf(L)), st: { k: 'place' }, ts: nowTs() + 1 });
    }
    // 🗺️ mekan kartları kapalıysa sadece senaryo olayları kart olarak gelir
    function autoScene() {
      if (cs.playing) return;
      if (clockTick()) { draw(); refreshList(); }
      else drawClock();
      const scn = th.scenario, scEv = scn && scn.i < scn.events.length;
      // sıradaki 📜 olay (bir sonucun "sonraki olay"ı): son olay mesajından HINT_EVERY mesaj sonra
      if ((th.evQueue || []).length) {
        let k = list.length - 1;
        while (k >= 0 && !list[k].ev) k--;
        if (k < 0 || list.slice(k + 1).filter(m => m.from !== 'sys').length >= HINT_EVERY) {
          const qe = allEvents().find(x => x.id === th.evQueue.shift());
          if (qe) eventMessages(qe);
          save(); draw(); refreshList();
          return;
        }
      }
      if (!scEv && idleHint()) { save(); draw(); refreshList(); return; }
      if (!scEv && (!placesOn() || !allPlaces().length)) return;
      let i = list.length - 1;
      while (i >= 0 && !list[i].scene) i--;
      if (!scEv && i >= 0) return;   // otomatik ipucu kartı yok: sadece baştaki mekan kartı
      if (i >= 0 && list.slice(i + 1).filter(m => m.from !== 'sys').length < HINT_EVERY) return;
      addScene(nextScene());
      flushNow();
    }
    // senaryoda ↪ / ⚡ ile tetiklenen olaylar beklemeden kart olur
    function flushNow() {
      const scn = th.scenario;
      for (let g = 0; g < MAX_CHAIN && scn && scn.i < scn.events.length && scn.events[scn.i].now; g++) addScene(nextScene());
    }
    // m: değiştirilecek kart; yoksa sona yeni bir mekan kartı (hikaye başka yere geçer)
    // 🔍 sheet içi arama + kategori çipleri: [data-sft] öğeler (aranan metin), [data-sfg] kategorileri ('|' ile); boş .sf-sec gizlenir
    const sfLow = (...a) => a.filter(Boolean).map(x => `${x} ${Stories.I18n.t(String(x))}`).join(' ').toLocaleLowerCase('tr');
    const sfBar = (ph, cats) => `<div class="sf-bar"><label class="mo-search sf-q"><span>🔍</span><input type="search" placeholder="${esc(ph)}" autocomplete="off"></label>
      ${cats.length > 1 ? `<div class="sf-cats"><button type="button" data-sfc="" class="on">Tümü</button>${cats.map(([k, l]) => `<button type="button" data-sfc="${esc(k)}">${esc(l)}</button>`).join('')}</div>` : ''}</div>`;
    // ⭐ mekân / rol sabitleme (MO().plPins / MO().rpPins): düğme köşesindeki ☆ (data-pin="anahtar:id")
    const pinOn = (k, id) => (MO()[k] || []).includes(id);
    const pinStar = (k, id) => `<i data-pin="${k}:${esc(id)}" role="button" title="Sabitle" aria-label="Sabitle" style="position:absolute;top:2px;right:4px;font-style:normal;font-size:.8rem;line-height:1;opacity:${pinOn(k, id) ? 1 : .45}">${pinOn(k, id) ? '⭐' : '☆'}</i>`;
    // ☆ tıklanırsa sabitle/çıkar, rafı (box) yeniden çiz, aramayı yeniden uygula → true
    function pinClick(e, el, box, shelf) {
      const pn = e.target.closest('[data-pin]');
      if (!pn) return false;
      e.stopPropagation();
      const [k, id] = pn.dataset.pin.split(/:(.*)/), a = MO()[k] || [];
      MO()[k] = a.includes(id) ? a.filter(x => x !== id) : [id, ...a];
      save();
      box.innerHTML = shelf();
      el.querySelectorAll(`[data-pin="${CSS.escape(pn.dataset.pin)}"]`).forEach(x => { x.outerHTML = pinStar(k, id); });
      const q = el.querySelector('.sf-q input');
      if (q) q.dispatchEvent(new Event('input'));
      return true;
    }
    function sheetFilter(el) {
      const q = el.querySelector('.sf-q input'), none = el.querySelector('.sf-none');
      let cat = '';
      const run = () => {
        const s = q.value.trim().toLocaleLowerCase('tr');
        let n = 0;
        el.querySelectorAll('[data-sft]').forEach(b => {
          const ok = (!cat || (b.dataset.sfg || '').split('|').includes(cat)) && (!s || b.dataset.sft.includes(s));
          b.classList.toggle('sf-hide', !ok); n += ok;
        });
        el.querySelectorAll('.sf-sec').forEach(x => x.classList.toggle('sf-hide', !x.querySelector('[data-sft]:not(.sf-hide)')));
        if (none) none.classList.toggle('sf-hide', !!n);
      };
      q.oninput = run;
      el.querySelectorAll('[data-sfc]').forEach(b => b.onclick = () => {
        cat = b.dataset.sfc;
        el.querySelectorAll('[data-sfc]').forEach(x => x.classList.toggle('on', x === b));
        run();
      });
    }

    function placeSheet(m) {
      const cur = m ? { ...m.scene, hint: m.text } : (() => { const p = pickPlace(); return { ...p, hint: fillHint(p.hint) }; })();
      const origPlace = cur.place;
      const gs = allGroups();
      const plBtn = (p, gid) => `<button type="button" data-pl="${p.id}" class="${p.id === cur.place ? 'on' : ''}" data-sfg="${esc(gid)}" data-sft="${esc(sfLow(p.name, p.icon, ...gs.filter(g => inGroup(p, g)).map(g => g.name), ...(p.tags || [])))}" style="position:relative">${pinStar('plPins', p.id)}<span>${p.icon}</span><small>${esc(p.name)}</small></button>`;
      // 📌 raf: ⭐ sabitlenen · 🔗 buradan gidilir (PLACE_FLOW.chain) · 🕘 bu sohbette son mekanlar
      const plShelf = () => {
        const P = allPlaces(), by = id => P.find(p => p.id === id), here = ((lastScene() || {}).scene || {}).place;
        const rec = [...new Set(list.filter(x => x.scene && x.scene.place).map(x => x.scene.place).reverse())].filter(id => id !== here).map(by).filter(Boolean).slice(0, 6);
        const sec = (t, ps) => ps.length ? `<div class="sf-sec"><div class="sec-title">${t}</div><div class="pl-grid">${ps.map(p => plBtn(p, gs.filter(g => inGroup(p, g)).map(g => g.id).join('|'))).join('')}</div></div>` : '';
        return sec('⭐ Sabitlenenler', (MO().plPins || []).map(by).filter(Boolean)) + sec('🔗 Buradan gidilir', plIds(PLACE_FLOW.chain[placeKey()] || [], plOk()).slice(0, 6)) + sec('🕘 Son mekanlar', rec);
      };
      const sh = sheet(`
        <div class="sheet-grip"></div>
        <h3>📍 ${m ? 'Mekanı değiştir' : 'Yeni mekan'}</h3>
        ${sfBar('Mekan ara… (ör. mutfak, plaj)', gs.map(g => [g.id, `${g.icon} ${g.name}`]))}
        <div class="chips mo-filter"><button type="button" class="chip mo-pick" id="plRnd">🎲 Sürpriz</button></div>
        <div id="plShelf">${plShelf()}</div>
        ${gs.map(g => `<div class="sf-sec"><div class="sec-title">${g.icon} ${esc(g.name)}</div>
          <div class="pl-grid">${allPlaces().filter(p => inGroup(p, g)).map(p => plBtn(p, g.id)).join('')}</div></div>`).join('')}
        <p class="sf-none sf-hide">Sonuç yok</p>
        <div class="sec-title">Kendi mekanın (isteğe bağlı)</div>
        <div class="pl-own"><input id="plIcon" maxlength="4" placeholder="📍"><input id="plName" maxlength="40" placeholder="ör. Büyükannesinin bahçesinde"></div>
        <div class="sec-title">İpucu <button type="button" class="pl-roll" id="plRoll" aria-label="Başka bir ipucu">🎲</button></div>
        <textarea id="plHint" rows="3" maxlength="300" placeholder="Şuradasınız, şunu yapıyorsunuz…">${esc(cur.hint || '')}</textarea>
        <button type="button" class="btn pink block" id="plSave">${m ? 'Kaydet' : 'Mekanı ekle'}</button>`, 'light');
      sheetFilter(sh.el);
      const hintEl = sh.el.querySelector('#plHint');
      const roll = () => {
        const p = allPlaces().find(x => x.id === cur.place);
        if (!p) return;
        const left = p.hints.map(fillHint).filter(h => h !== hintEl.value);
        hintEl.value = pickOf(left.length ? left : p.hints.map(fillHint));
      };
      sh.el.onclick = e => {
        if (pinClick(e, sh.el, sh.el.querySelector('#plShelf'), plShelf)) return;
        if (e.target.closest('#plRnd')) {
          const p = plPick(PLACE_FLOW.chain[placeKey()] || PLACE_FLOW.chain._, byId(chatCharIds()[0]));
          const b = p && sh.el.querySelector(`[data-pl="${CSS.escape(p.id)}"]:not(.sf-hide)`) || p && sh.el.querySelector(`[data-pl="${CSS.escape(p.id)}"]`);
          if (b) { b.click(); b.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
          return;
        }
        const b = e.target.closest('[data-pl]');
        if (b) {
          const p = allPlaces().find(x => x.id === b.dataset.pl);
          Object.assign(cur, { place: p.id, icon: p.icon, name: p.name });
          sh.el.querySelectorAll('[data-pl]').forEach(x => x.classList.toggle('on', x.dataset.pl === b.dataset.pl));
          roll();
          return;
        }
        if (e.target.closest('#plRoll')) { roll(); return; }
        if (!e.target.closest('#plSave')) return;
        const own = sh.el.querySelector('#plName').value.trim(), ownIcon = sh.el.querySelector('#plIcon').value.trim();
        const sc = { place: own ? '' : cur.place, icon: ownIcon || (own ? '📍' : cur.icon), name: own || cur.name, hint: hintEl.value.trim() };
        sh.close();
        if (m) {
          snap('Mekan değişti');
          m.text = sc.hint;
          m.scene = { place: sc.place, icon: sc.icon, name: sc.name, hint: sc.hint };
          if (cur.kind && !own && sc.place === origPlace) m.scene.kind = cur.kind;
          save(); draw(m.id); refreshList();
        } else addScene(sc, 'Mekan eklendi');
      };
    }

    $('#composer').onsubmit = e => {
      e.preventDefault();
      if (cs.busy) return;
      const t = input.value.trim();
      const editingPhoto = cs.mode && cs.mode.type === 'edit' && (list.find(x => x.id === cs.mode.id) || {}).type === 'photo';
      // 📜 # ile seçilip bekleyen olaylar: yazdığın metin önce mesaj olur (karakter ona ayrıca cevap vermez), sonra olaylar yazılır
      // 📍 * ile seçilip bekleyen mekan: metinden sonra mekan kartı (olay da varsa olaylar onun ardından, cevap olaya)
      const pend = cs.pend || [], ppl = cs.pendPl;
      if ((pend.length || ppl) && !cs.playing && !(cs.mode && cs.mode.type === 'edit')) {
        input.value = '';
        cs.pend = [];
        cs.pendPl = null;
        drawPend();
        if (t) { cs.noBot = true; send(t); cs.noBot = false; }
        if (ppl && !pend.length) goPlace(ppl);
        else if (ppl) { list.push(sceneMsg(ppl)); notify(`${ppl.icon} ${ppl.name}`, '📍'); save(); draw(); refreshList(); }
        if (pend.length) writeEvents(pend);
        input.focus();
        return;
      }
      if ((!t && !editingPhoto) || cs.playing) return;
      input.value = '';
      send(t);
      input.focus();
    };
    // 📎 bekleyen olay şeridi (✕ ile çıkar)
    function drawPend() {
      const bar = $('#evPend'), p = cs.pend || [], pl = cs.pendPl;
      if (!bar) return;
      bar.hidden = !p.length && !pl;
      bar.innerHTML = p.length || pl ? `<span class="ev-pend-h">${pl && !p.length ? '📍' : '📜'}</span>${pl ? `<button type="button" class="ev-pend-it" data-pendpl="1">${pl.icon} ${esc(pl.name)} <b>✕</b></button>` : ''}${p.map((x, i) => { const look = x.sub ? withSub(x.e, x.sub) : x.e; return `<button type="button" class="ev-pend-it${evCls(look)}"${evStyle(look)} data-pendx="${i}">${evEmo(look)}${esc(look.title)} <b>✕</b></button>`; }).join('')}<small>yazıp gönder · boşken Enter olayı yazar</small>` : '';
    }
    $('#evPend').onclick = e => {
      if (e.target.closest('[data-pendpl]')) { cs.pendPl = null; drawPend(); input.focus(); return; }
      const b = e.target.closest('[data-pendx]'); if (!b) return; cs.pend.splice(+b.dataset.pendx, 1); drawPend(); input.focus();
    };
    // 🪜 Kademeli Eğlence çubuğu: geçilen / şu anki / kilitli kademeler; dokununca kademelerin olayları
    function drawKd() {
      const bar = $('#kdBar'), k = th.kd;
      if (!bar || !k) return;
      bar.innerHTML = KD.map((x, i) => `<span class="${i + 1 < k.lvl ? 'done' : i + 1 === k.lvl ? 'cur' : 'lock'}"><i>${i + 1 > k.lvl ? '🔒' : x.ic}</i><small>${esc(x.name)}</small></span>`).join('');
    }
    drawKd();
    // 💼 iş çubuğu: hangi iş · şu anki tahmini ücret · dokununca döküm, ✅ İşi bitir (bakiyeye yatar) / ✖ Bırak
    function drawJob() {
      const bar = $('#jobBar');
      if (!bar || !th.job) return;
      const p = gigPay(th, c);
      bar.innerHTML = `<span class="cur"><i>${p.g.ic}</i><small>${esc(p.g.name)}</small></span><span class="done"><i>💰</i><small>~${p.total.toLocaleString('tr-TR')}₺</small></span><span class="done"><i>✅</i><small>İşi bitir</small></span>`;
    }
    drawJob();
    // 💬 site görüşmesi (th.site, SITE_CHAT): adım şeridi + hazır cevaplar; say(me, hers, then) = senin mesajın (bot cevaplamaz) + onun cevapları sırayla
    // (hers içinde { sys } = not satırı, beklemeden), hepsi bitince then()
    const siteApi = {
      say: (me, hers, then) => { if (me) { cs.noBot = true; send(me); cs.noBot = false; } else save(); siteLines(hers || [], then); drawSite(); },
      redraw: () => drawSite(), render: () => render(), draw: () => { draw(); drawSite(); }, events: evs => askSubs(evs, writeEvents),
      // 📜 hikâye akışı: peek() sıradaki mesaj (yoksa null), take(m) onu kuyruktan düşer; onunkiler "yazıyor…" ile, notlar okuma süresiyle; sayfadan çıkınca durur, kalan mesaj kuyrukta bekler
      flow: (peek, take, done) => {
        if (cs.busy) return;
        cs.busy = true;
        const go = () => {
          if (!box.isConnected) { cs.busy = false; return; }
          const m = peek();
          if (!m) { cs.busy = false; drawSite(); if (done) done(); drawQuick(); drawLia(); return; }
          const put = () => {
            const ty = $('#botTyping'); if (ty) ty.remove();
            if (!box.isConnected) { cs.busy = false; return; }
            take(m);
            list.push({ id: Store.uid(), ts: Math.max(Date.now(), ((list[list.length - 1] || {}).ts || 0) + 1), ...m });
            save(); draw(); refreshList(); go();
          };
          if (m.from === 'her') {
            const sp = (m.who && byId(m.who)) || c || GHOST;
            box.insertAdjacentHTML('beforeend', `<div class="msg her" id="botTyping">${avatar(sp, 36)}<div class="bubble"><span class="typing-dots"><i></i><i></i><i></i></span></div></div>`);
            box.scrollTop = box.scrollHeight;
            botTimer = setTimeout(put, 700 + Math.min(1500, String(m.text).length * 14));
          } else botTimer = setTimeout(put, m.from === 'me' ? 300 : 500 + Math.min(2200, String(m.text).length * 9));
        };
        drawSite(); go();
      } };
    function siteLines(hers, then) {
      if (!hers.length) { if (then) setTimeout(then, 600); return; }
      const [h, ...rest] = hers;
      if (typeof h === 'object') { list.push({ id: Store.uid(), from: 'sys', text: h.sys, ts: Math.max(Date.now(), ((list[list.length - 1] || {}).ts || 0) + 1) }); save(); draw(); refreshList(); siteLines(rest, then); }
      else { sessSay(h); setTimeout(() => siteLines(rest, then), 1100); }
    }
    function drawSite() {
      const bar = $('#siteBar'), sc = th.site && SITE_CHAT[th.site.k];
      if (!bar || !sc) return;
      bar.innerHTML = th.site.done ? '' : sc.bar(c, th);
      bar.hidden = !!th.site.done || !bar.innerHTML;
    }
    drawSite();
    if (th.site && !th.site.done && SITE_CHAT[th.site.k] && SITE_CHAT[th.site.k].open) setTimeout(() => SITE_CHAT[th.site.k].open(c, th, siteApi), 400);
    if ($('#siteBar')) $('#siteBar').onclick = e => { const b = e.target.closest('[data-sact]'); if (b && !cs.busy) SITE_CHAT[th.site.k].act(c, th, b.dataset.sact, b.dataset.v, siteApi); };
    if ($('#jobBar')) $('#jobBar').onclick = () => {
      const p = gigPay(th, c);
      const sh = sheet(`<div class="sheet-grip"></div><h3>${p.g.ic} ${esc(p.g.name)} <small class="cm-mute">· ${esc(p.g.co)}</small></h3>
        <p class="kd-mode-tip">${esc(p.g.desc)}</p>
        <div class="ws-list">${p.lines.map(([l, v]) => `<div class="ws-row"><span class="ws-rin"><b>${esc(l)}</b></span><b>${v >= 0 ? '+' : ''}${v.toLocaleString('tr-TR')}₺</b></div>`).join('')}</div>
        <div class="ws-btns" style="margin-top:10px"><button type="button" class="btn primary" id="jobEnd">✅ İşi bitir · +${p.total.toLocaleString('tr-TR')}₺</button><button type="button" class="btn ghost" id="jobQuit">✖ Bırak (ödemesiz)</button></div>`, 'light');
      const end = paid => {
        if (paid && p.total) bankAdd(p.total, `${p.g.ic} ${p.g.co} · ${p.g.name} · ${c.name}`, p.g.id);
        list.push({ id: Store.uid(), from: 'sys', ts: Date.now(), text: paid ? `💰 İş bitti: ${p.g.name} · +${p.total.toLocaleString('tr-TR')}₺ CarmenBank'a yattı (bakiye ${money()})` : `💼 İş bırakıldı: ${p.g.name} · ödeme yok` });
        delete th.job;
        save();
        sh.close();
        if (paid && p.total) notify(`+${p.total.toLocaleString('tr-TR')}₺ · ${p.g.name}`, '💰');
        render();
      };
      sh.el.querySelector('#jobEnd').onclick = () => end(true);
      sh.el.querySelector('#jobQuit').onclick = () => end(false);
    };
    if ($('#kdBar')) $('#kdBar').onclick = () => {
      const k = th.kd, evs = n => PS_POS.filter(p => psTier(p.tier) + 1 === n).map(p => `<em${k.done.includes(p.t) ? ' class="ok"' : ''}>${esc(p.t)}</em>`).join('');
      sheet(`<div class="sheet-grip"></div><h3>🪜 Kademeli Eğlence</h3>
        <p class="kd-mode-tip">Şu an ${KD[k.lvl - 1].ic} ${k.lvl}. kademe. Bu kademeden bir olay yapıp boşalınca sonraki açılır; kilitli kademedeki olayı yapmaz. Listede olmayan olaylar her zaman serbest.</p>
        ${KD.map((x, i) => `<div class="kd-row${i + 1 > k.lvl ? ' lock' : ''}"><b>${i + 1 > k.lvl ? '🔒' : x.ic} ${i + 1}. ${esc(x.name)}</b><div>${evs(i + 1)}</div></div>`).join('')}`, 'light');
    };
    // kilitli kademedeki olaylar çıkarılır, kadın reddeder; kalanlar kademeye işlenir, boşalma varsa kademe atlar (yeni kademe mesajı döner)
    function kdApply(picked) {
      const k = th.kd;
      if (!k) return { picked, up: '' };
      const no = picked.filter(x => kdTier(x.e) > k.lvl);
      if (no.length) {
        const w = Math.max(...no.map(x => kdTier(x.e)));
        list.push({ id: Store.uid(), from: 'her', text: pick(KD_NO[w]).replace(/\{e\}/g, no[0].e.title).replace(/\{k\}/g, KD[k.lvl - 1].name), ts: Date.now() });
        picked = picked.filter(x => !no.includes(x));
      }
      picked.forEach(x => { if (kdTier(x.e) === k.lvl && !k.done.includes(x.e.title)) k.done.push(x.e.title); });
      return { picked };
    }
    // zincirde (seçilen ya da otomatik gelen) boşalma varsa ve bu kademeden olay yapıldıysa kademe atlar; yeni kademe mesajı ya da ''
    function kdUp(added) {
      const k = th.kd, all = allEvents();
      if (!k || !added.some(m => m.ev && kdCum(all.find(e => e.id === m.ev)))) return '';
      if (!k.done.some(t => kdTier({ title: t }) === k.lvl)) return '';
      if (k.lvl < KD.length) { k.lvl++; k.done = []; return `${pick(KD_UP[k.lvl])}\n\n🪜 ${KD[k.lvl - 1].ic} ${k.lvl}. kademe açıldı: ${KD[k.lvl - 1].name}`; }
      if (!k.top) { k.top = true; return pick(KD_TOP); }
      return '';
    }
    input.onkeydown = e => {
      if (e.key !== 'Escape') return;
      if (cs.mode) cancelMode();
      else if (cs.reply) { cs.reply = null; drawReply(); }
    };
    // 📜 # ile olay: "#fore" yazınca üstte benzer olaylar çıkar, seçince olay mesaj olarak yazılır (alt derece adıyla da bulunur)
    /* ⏳ karşı taraf yazarken (olay zinciri gelirken ya da bot cevap verirken) mesaj kutusu kilitli; 40 sn sonra kendiliğinden açılır */
    const lockInput = (on, who) => {
      cs.busy = !!on;
      clearTimeout(ui.lockT);
      input.disabled = !!on;
      const sb = $('#composer .send-btn');
      if (sb) sb.disabled = !!on;
      $('#composer').classList.toggle('busy', !!on);
      if (on) { input.placeholder = `${who || 'O'} yazıyor… bekle ⏳`; ui.lockT = setTimeout(() => lockInput(false), 40000); }
      else drawComposer();
    };
    /* 🐂 Bull olayları: yalnızca 💍 Evli ya da 🐂 Hotwife karakterde. Hotwife ya da bu sohbette Husband Approved = kocası biliyor.
     * Evli ve izin yoksa: kocabilir etiketli olaylar (kocası görür / duyar) olmaz, diğerlerinin önüne bir kez 🐍 Cheating girer */
    const bullGate = picked => {
      const low = s => String(s || '').toLocaleLowerCase('tr'), tg = (e, t) => (e.tags || []).some(x => low(x) === t);
      const ch = c || byId(chatCharIds()[0]);
      // 🐍 Affair olayları (aldatma etiketi): bu sohbette Cheating olmadıysa önüne bir kez Cheating girer (sevgilisi var)
      const cheat0 = allEvents().find(e => e.title === 'Cheating');
      if (cheat0 && picked.some(x => tg(x.e, 'aldatma')) && !picked.some(x => x.e.id === cheat0.id) && !lastDone()[cheat0.id]) picked = [{ e: cheat0 }, ...picked];
      if (!ch || !picked.some(x => tg(x.e, 'bull'))) return picked;
      const f = ch.fields || {}, first = String(ch.name || '').split(' ')[0];
      if (!f.evli && !f.hotwife) { notify(`💍 ${first} evli değil: Bull olayları Evli ya da Hotwife karakterde açılır`, '🐂'); return picked.filter(x => !tg(x.e, 'bull')); }
      const last = lastDone(), okd = !!f.hotwife || picked.some(x => x.e.title === 'Husband Approved') || allEvents().some(e => e.title === 'Husband Approved' && last[e.id]);
      if (okd) return picked;
      const no = picked.filter(x => tg(x.e, 'kocabilir'));
      if (no.length) { notify(`🐂 Kocası bilmiyor: ${no.map(x => x.e.title).join(', ')} için önce Husband Approved`, '💍'); picked = picked.filter(x => !no.includes(x)); }
      const cheat = allEvents().find(e => e.title === 'Cheating');
      return picked.some(x => tg(x.e, 'bull')) && cheat && !last[cheat.id] && !picked.some(x => x.e.id === cheat.id) ? [{ e: cheat }, ...picked] : picked;
    };
    const writeEvents = picked => {
      if (cs.busy) { notify('Biraz bekle, karşı taraf yazıyor… ⏳', '⏳'); return; }
      if (hkOn()) { notify('📜 Hikâye sahnesi sürüyor: olaylar sohbet çubuğundan gelir', '📜'); return; }
      // 📍 mekan kısıtı: bu mekanda olamayacak pozisyonlar yazılmaz
      const pk = placeMove(picked) ? '' : placeKey(), no = picked.filter(x => placeBlock(pk, x.e));
      if (no.length) {
        notify(`${placeBlock(pk, no[0].e)}: ${no.map(x => x.e.title).join(', ')} olmaz`, '📍');
        picked = picked.filter(x => !no.includes(x));
        if (!picked.length) return;
      }
      picked = bullGate(picked);
      // 👯 iki kızlı (üçlü etiketli) olaylar sadece grup sohbetinde
      const trio = !group && picked.filter(x => (x.e.tags || []).some(t => lowTag(t) === 'üçlü'));
      if (trio && trio.length) { notify(`👯 ${trio.map(x => x.e.title).join(', ')} sadece 2 kişilik grup sohbetinde olur`, '👯'); picked = picked.filter(x => !trio.includes(x)); }
      // 👗 kıyafet şartı önce sağlanır (gereken parçayı giyer / çıkanı geri giyer), sonra olay yazılır
      if (!group && c) picked.forEach(x => { if (blockNoWear(c, x.e)) return; const w = wearFix(c, x.e, th); if (w) { list.push({ id: Store.uid(), from: 'sys', ts: Math.max(Date.now(), ((list[list.length - 1] || {}).ts || 0) + 1), text: `👗 ${w}` }); notify(`👗 ${w}`, '👗'); } });
      // 🤰 hamilelik olayları sadece hamile karakterde, kendi hafta aralığında
      const preg = !group && c && picked.filter(x => pregBlock(c, x.e));
      if (preg && preg.length) { const ic = isPregEv(preg[0].e) ? '🤰' : (preg[0].e.pers || []).length ? '🤱' : (preg[0].e.hair || []).length ? '💇‍♀️' : preg[0].e.sleep ? '😴' : (preg[0].e.wear || []).length ? '👗' : '🍼'; notify(`${ic} ${preg.map(x => x.e.title).join(', ')}: ${pregBlock(c, preg[0].e)}`, ic); picked = picked.filter(x => !preg.includes(x)); }
      if (!picked.length) return;
      if (picked.length > 1) { notify('Tek seferde bir olay yazılır', '☝️'); picked = picked.slice(0, 1); }
      // 🥶 CarmenAmor: hediye teklifini reddettiysen küs, sevişmek istemez (özür dile ya da gönlünü hediyeyle al)
      if (th.amor && !group && c && amCold(c)) {
        sessSay(pick(AM_COLD_SEX[amType(c)]));
        notify(`🥶 ${c.name.split(' ')[0]} sana küs · özür dile ya da hediyeyle gönlünü al`, '🥶');
        return;
      }
      snap('Olay');
      // 📍 Mekân olayı (Car, Shower…) uymayan bir mekanda yazılırsa önce o mekanın kartı gelir
      const pmv = placeMove(picked);
      if (pmv) { list.push(sceneMsg(pmv)); placeNote(pmv); notify(`${pmv.icon} ${pmv.name}`, '📍'); }
      // 🪜 kademe: kilitli olay reddedilir (ret mesajı hemen görünür)
      const kd = kdApply(picked);
      picked = kd.picked;
      if (!picked.length) { save(); draw(); refreshList(); drawKd(); drawJob(); return; }
      const n0 = list.length, st0 = stNoteLvl() ? stSnap() : null;
      picked.forEach(x => eventMessages(x.e, x.sub));
      riskStep(picked.map(x => x.e));
      maybeInterrupt(picked[picked.length - 1].e);
      clockTick();
      stateStep(st0, picked.map(x => x.e), n0);
      // ⏳ zincirdeki mesajlar (olay, sonuç, ⚡ boşalma, miktar…) birer birer gelir; karşı taraftan önce "yazıyor…"
      const added = list.splice(n0), who = byId(chatCharIds()[0]) || c;
      lockInput(true, who && who.name.split(' ')[0]);
      const done = () => {
        const up = kdUp(added);
        if (up) list.push({ id: Store.uid(), from: 'her', text: up, ts: Date.now() });
        save(); draw(); refreshList(); drawKd(); drawJob(); lockInput(false); if (th.bot) botEventReply(added); else { th.interrupt = th.fantInt = th.memLast = th.riskSay = th.riskMove = th.vibSay = th.actSay = null; th.dressSay = {}; }
      };
      let k = 0;
      const next = () => {
        const tp = $('#evTyping');
        if (tp) tp.remove();
        if (k >= added.length) return done();
        list.push(added[k++]);
        save(); draw();
        const nx = added[k];
        if (!nx) return done();
        if (nx.from === 'her') {
          const sp = (nx.who && byId(nx.who)) || who;
          box.insertAdjacentHTML('beforeend', `<div class="msg her" id="evTyping">${sp ? avatar(sp, 36) : ''}<div class="bubble"><span class="typing-dots"><i></i><i></i><i></i></span></div></div>`);
          box.scrollTop = box.scrollHeight;
        }
        ui.revealT = setTimeout(next, nx.from === 'me' ? 500 : nx.from === 'sys' ? 900 : 1100);
      };
      next();
    };
    /* 🤖 Bot modunda olaya cevap: zincirde onun orgazmı ya da senin boşalman varsa ona, yoksa ilk olaya.
     * Bot kuralına giden metin: "evt <etiketler> <kategori> <olay adı>" (kurallar ör. =evt, =anal, =backward) */
    function botEventReply(added) {
      const all = allEvents(), low = s => String(s || '').toLocaleLowerCase('tr');
      const evs0 = added.filter(m => m.from === 'me' && m.ev).map(m => all.find(e => e.id === m.ev)).filter(Boolean);
      // 👗 pozisyondan önce kendiliğinden gelen soyunma olayı: cevap pozisyona (soyunma cümlesi wearPart'tan yine gelir)
      const evs = evs0.some(x => !DRESS_EV[x.title]) ? evs0.filter(x => !DRESS_EV[x.title]) : evs0;
      const e = evs.find(x => low(x.title) === 'orgazm' || (x.tags || []).some(t => low(t) === 'boşalma')) || evs[0];
      if (!e) return;
      // zincirde karakterin sevdiği bir olay varsa daha zevkli, ilk olayı sevmiyorsa isteksiz cevaplar
      const ch = group ? byId(chatCharIds()[0]) : c, has = k => evs.some(x => ((ch || {})[k] || []).includes(x.id));
      // 👑 Choise'da kondomsuz söz verdiyse (chDeal.rawFree) kondomsuz önden pozisyon izinsiz ya da sevmediği sayılmaz, olayı bitirmez
      const rawOk = !!((ch || {}).chDeal || {}).rawFree;
      const mood = has('likes') ? 'sever' : ((ch || {}).dislikes || []).includes(evs[0].id) && !(th.iknaEv || {})[evs[0].id] && !(rawOk && (evs[0].tags || []).some(t => low(t) === 'vajinal')) ? 'sevmez' : '';
      // 💦 boşalmada hangi pozisyondayken olduğu da gider: "… poz <pozisyon> <kategorisi>" (kurallar ör. =poz, doggy)
      // 🦄 fantezi olayında da şu anki pozisyon gider ("evt fantesy Cat Girl poz Doggy Backward")
      const cum = (e.tags || []).some(t => low(t) === 'boşalma'), fan = isFant(e), pos = (cum || fan) && posNow();
      // 🦄 bir fantezi olduysa (başka fantezi gelene kadar) pozisyon / boşalma onunla gider: "… <olay> fant fxkedi poz …"
      const fmsgs = list.slice(0, Math.max(0, list.indexOf(added[0]))).filter(m => m.from !== 'sys').slice(-30);
      const fnow = !fan && (rpEv() || list.slice(0, Math.max(0, list.indexOf(added[0]))).map(m => m.from !== 'sys' && m.ev && all.find(y => y.id === m.ev)).filter(isFant).pop() || null);
      // 📍 pozisyonda bazen mekan da gider: "… mekan araba" (kurallar =mekan, =araba)
      const mk = isPosEv(e) && !cum && placeKey(), mekan = mk && Math.random() < .4 ? ` mekan ${mk}` : '';
      // 💥 son Mode pozisyonun şiddetini belirler (%70): "… mod mdinlet" (inletmeli), mdbagir, mdaglat, mdsert, mdvahsi, mdnaz, mdtutku, mdbaskin
      const MODE_KEY = { gentle: 'mdnaz', passionate: 'mdtutku', assertive: 'mdbaskin', rough: 'mdsert', brutal: 'mdvahsi', inletmeli: 'mdinlet', 'bağırtmalı': 'mdbagir', 'ağlatmalı': 'mdaglat' };
      const lastMode = isPosEv(e) && !cum && low(catOfEv(e).label) !== 'foreplay' && fmsgs.slice(-20).map(m => m.ev && all.find(y => y.id === m.ev)).filter(x => x && low(catOfEv(x).label) === 'mode').pop();
      const modq = lastMode && MODE_KEY[low(lastMode.title)] && Math.random() < .7 ? ` mod ${MODE_KEY[low(lastMode.title)]}` : '';
      // 🛡️🤰 önden bitişten sonra: hamile kaldı · zaten hamile · kondom korudu · hap / sabah hapı · çıkarmadın · içime istedi · riskli
      // 📱 az önce bir kesinti olduysa (telefon, kapı…) önce ona cevap
      let state = th.interrupt ? 'kes_' + th.interrupt : '';
      th.interrupt = null;
      const fint = th.fantInt && ((Stories.FANT_INTERRUPTS || {})[th.fantInt[0]] || [])[th.fantInt[1]];
      th.fantInt = null;
      if (cum && (e.tags || []).some(t => low(t) === 'vajinal') && ch) {
        // değişimin etiketi alanın simgesiyle gelir ("🧩 Hamile")
        // 👶 Try for Baby'nin ek şansı tuttuysa (th.babyHit) da hamile kaldı sayılır
        const preg = !!th.babyHit || added.some(m => m.oc && (m.oc.changes || []).some(x => low(x.label).trim().endsWith('hamile') && low(x.to) === 'evet'));
        th.babyHit = 0;
        // 🎲 hamilelik sonucu çıkmazsa Condom şartı hiç sınanmaz; kondom takılıysa yine de korudu sayılır (th.cumRub)
        const shield = !!th.cumRub || added.some(m => m.oc && /condom/i.test(String(m.oc.blocked || '') + String((m.oc.fallback || {}).why || '')));
        delete th.cumRub;
        const p = protOf(ch);
        // 🤰 hamile kaldı: Nothing'e izin verdiyse sevinir, yoksa istememiştir (panik / kızgınlık)
        // 🙏 ısrara razı olduysa kızmaz (hamile kalırsa da istemiş sayılır)
        const ok = p.nothing || th.izinVerdi;
        state = preg ? (ok ? 'hamilekaldi' : 'hamilekaldi_istemedi') : (ch.fields || {}).hamile ? 'hamileyken' : shield ? 'kondomkorudu'
          : p.pill ? 'haplakorundu' : th.izinVerdi ? 'icineistedi' : p.morning ? 'sabahhap' : p.pullout ? 'pulloutkacti' : p.nothing ? 'icineistedi' : 'riskli';
        // 🚫 içe izin vermiyorsa (kondom şartı / içe izin yok) korunmasız içe boşalma daha sert
        if (['pulloutkacti', 'riskli'].includes(state) && protGet(ch).ice !== 'var' && protGet(ch).kon && !rawOk) state = 'izinsiz_icine';
        th.izinVerdi = false;
        // ⏳🤰 ilan seansında hamile kaldıysa saat sınırı kalkar, özel mesajla
        // cümle kişiliğe göre: bot kuralı "=durum =eschamile" (istediyse) / "=eschamilered" (istemediyse), yoksa PREG_FREE
        if (preg && th.paid && !group) { const pl = sessLine(ch, ok ? 'hamile' : 'hamilered', PREG_FREE); delete th.paid; save(); setTimeout(() => { if (!$('#botTyping')) sessSay(pl); }, 6500); }
        // bir sonraki önden girişte yine "kondomsuz giriyorsun" tepkisi gelebilir
        if (th.giris) delete th.giris[ch.id];
        th.israr = 0;
      }
      // 🛡️✋ v921 korunma olayları (eventMessages th.krSay): yırtılma, çıkarma, içine / bebek, ön sıvı, test, çekme; geç çekmede hamile kaldıysa istememiştir
      if (th.krSay) {
        const ks = th.krSay;
        th.krSay = null;
        const pg = ks === 'gecekme' && added.some(m => m.oc && (m.oc.changes || []).some(x => low(x.label).trim().endsWith('hamile') && low(x.to) === 'evet'));
        if (!state && ch) state = pg ? 'hamilekaldi_istemedi' : ks;
      }
      // 🔀 aşama değişti mi (önceki pozisyon başka kategorideyse: gecisforward, gecisbackward…) · 🧠 bu olay bu sohbette kaçıncı kez
      let stateP = 1;
      const isPos = x => (catOfEv(x).tags || []).includes(CHAT_TOP_TAG), i0 = list.indexOf(added[0]);
      // 🛡️ korunma olayı (Condom, Control Pill, Pull-Out…): izin verdiyse rahat, vermediyse itiraz ("izin_ok_kondom", "izin_red_hap"…)
      if (!state && ch && (catOfEv(e).tags || []).includes(PERM_TAG)) {
        const t = low(e.title), key = /condom/.test(t) ? 'kondom' : /control/.test(t) ? 'hap' : /morning/.test(t) ? 'sabah' : /pull/.test(t) ? 'pullout' : t === 'nothing' ? 'nothing' : 'diger';
        const ok = (ch.allows || []).includes(e.id) || (key === 'nothing' && rawOk), red = (ch.denies || []).includes(e.id);
        state = `izin_${ok ? 'ok' : red ? 'red' : 'notr'}_${key}`;
      }
      // ✋ Holding / Hard Holding / Cock Ring: korunmasına göre ("hold_pullout": "Tut… sakın içime gelme 😳", "hold_icine": "Tut, sonra hepsini içime ver 😈")
      if (!state && ch && (HOLD_OUTS[low(e.title)] || HOLD_NEW.includes(low(e.title)))) {
        const p = protOf(ch);
        state = 'hold_' + ((ch.fields || {}).hamile ? 'icine' : p.condom ? 'kondom' : p.nothing ? 'icine' : p.pill ? 'hap' : p.pullout ? 'pullout' : p.morning ? 'sabah' : 'dikkat');
      }
      // 🚫 kondom şartı varken kondomsuz her önden pozisyon (ilk girişle sınırlı değil; ısrara razı olduysa yok)
      if (!state && ch && evs[0] && isPos(evs[0]) && (evs[0].tags || []).some(t => low(t) === 'vajinal') && !(ch.fields || {}).hamile
        && protGet(ch).kon === 'var' && !protOf(ch).condom && !th.izinVerdi && !th.iknaRaw && !rawOk) {
        state = 'izinsiz_kondom';
        (th.giris = th.giris || {})[ch.id] = 1;
      }
      // 🚪 bu turda ilk önden giriş: korunmasına göre ("Kondomsuz giriyorsun… dışarı boşal tamam mı canım? 🥺")
      if (!state && ch && evs[0] && isPos(evs[0]) && (evs[0].tags || []).some(t => low(t) === 'vajinal') && !(ch.fields || {}).hamile) {
        const gd = th.giris = th.giris || {};
        if (!gd[ch.id]) {
          gd[ch.id] = 1;
          const p = protOf(ch);
          state = p.condom ? 'giriskondomlu' : p.nothing ? 'girisicine' : p.pill ? 'girishap' : p.pullout ? 'girispullout' : p.morning ? 'girissabah' : 'girisdikkat';
        }
      }
      // 💔 izinsiz / istenmeyen olanlar güveni sarsar
      const HURT = { hamilekaldi_istemedi: [['güven', -8], ['aşk', -3]], izinsiz_icine: [['güven', -8], ['aşk', -3]], izinsiz_kondom: [['güven', -6]], pulloutkacti: [['güven', -5]], girisdikkat: [['güven', -3]], riskli: [['güven', -2]],
        gecekme: [['güven', -3]], cikar_red: [['güven', -2]], icine_red: [['güven', -2]], bebek_red: [['güven', -2]], cekmebitti: [['güven', 2]] };
      const hurt = HURT[state] || (/^izin_red_/.test(state) ? [['güven', -3]] : null);
      if (/^izinsiz_/.test(state) && ch) notify(`🚫 ${ch.name} ${state === 'izinsiz_kondom' ? 'kondomsuz' : 'içine boşalmana'} izin vermiyor!`, '🚫');
      if (hurt && ch) {
        const fx = hurt.map(([l, d]) => { const pp = allParams().find(x => x.who !== 'me' && low(x.label) === l); return pp && { p: 'p:' + pp.id, d }; }).filter(Boolean);
        if (fx.length) applyOutcome({ text: '', effects: fx }, [ch.id]);
      }
      // 🌿 Gerçekçi Mod · Pull-Out'ta içine boşaldın: bedeli var. Sabah hapı + "ceza" bakiyeden düşer (yetmezse olanı, aşk −3 fazladan),
      // sohbete 💸 sistem notu, cevabının ardından kişiliğine göre hesap sorar ("=durum =pulloutbedel")
      if (state === 'pulloutkacti' && ch && !group && realOn()) {
        const u = S().user, bal = Math.max(0, u.money != null ? +u.money : START_MONEY), cost = PULL_FINE, paid = Math.min(bal, cost);
        if (paid) bankAdd(-paid, `💊 ${ch.name.split(' ')[0]} · sabah hapı ve bedel`);
        if (paid < cost) cmParam(ch, 'aşk', -3);
        list.push({ id: Store.uid(), from: 'sys', ts: Math.max(Date.now(), ((list[list.length - 1] || {}).ts || 0) + 1), text: `💸 Bedel: Pull-Out'a uymadın · 💊 sabah hapı ve tazminat −${paid.toLocaleString('tr-TR')}₺${paid < cost ? ` (${(cost - paid).toLocaleString('tr-TR')}₺ eksik, aşk −3)` : ''} · bakiye ${money()}` });
        save();
        setTimeout(() => { if (!$('#botTyping')) sessSay(stLine(ch, 'pulloutbedel', ['Söz vermiştin! Sabah hapının parasını sen ödüyorsun 😠'])); }, 5500);
      }
      let prev = null;
      if (evs[0] && isPos(evs[0]) && i0 > 0) for (let i = i0 - 1; i >= 0 && !prev; i--) { const x = list[i].ev && all.find(y => y.id === list[i].ev); if (x && isPos(x)) prev = x; }
      const cc = evs[0] ? low(catOfEv(evs[0]).label) : '', pc = prev ? low(catOfEv(prev).label) : '';
      if (!state && prev && pc !== cc && LIA_PHASES.some(p => p.cat === cc)) state = 'gecis' + cc;
      // 🔀 başka bir pozisyona geçiş: pozisyon cevabından önce geçiş baloncuğu ("=gecispoz" + eski ve yeni kategori, süren fantezi)
      const trans = prev && prev.id !== evs[0].id && [pc, cc].every(k => LIA_PHASES.some(p => p.cat === k)) ? `durum gecispoz ${pc} ${cc}${fnow ? ` fant ${fantKey(fnow)}` : ''}` : '';
      // 🔥 İsteklilik (🌿 Gerçekçi Mod): pozisyonda bazen isteğine göre cevap ("=istekyok" reddetmez, isteksizce katlanır: "çabuk bitir"; "=istekdusuk", "=istekyuksek", "=istekcok")
      const wk = ch && !group && realOn() ? ['istekyok', 'istekdusuk', '', 'istekyuksek', 'istekcok'][willOf(ch, th)] : '';
      if (!state && wk && isPos(e) && !cum && Math.random() < ({ istekyok: .75, istekdusuk: .6 }[wk] || .4)) state = wk;
      if (!state && wk === 'istekyok' && cum && Math.random() < .6) state = 'istekyokbitti';
      if (!state && (isPos(e) || cum || low(e.title) === 'orgazm') && i0 >= 0) {
        const n = list.slice(0, i0).filter(x => x.ev === e.id).length;
        state = n === 0 ? 'ilkkez' : n >= 2 ? 'hepbunu' : 'yine';
        stateP = .5;
      }
      // 💧 ardından gelen miktar / yoğunluk olayları da gider: "… miktar Thick White Cumming Hyper-concentrated (4/4)"
      // 💧 boyut tek başına gelirse (boşalmadan sonraki mesajda) sohbetteki son boşalmana bağlanır: "evt vajinal boşalma Cumming Vaginal Creampie miktar Cauldron Overflow"
      const sizeOnly = !cum && evs.length > 0 && evs.every(x => low(catOfEv(x).label) === 'cumming size');
      const lc = sizeOnly ? list.slice(0, Math.max(0, i0)).map(m => m.from === 'me' && m.ev && all.find(y => y.id === m.ev)).filter(x => x && (x.tags || []).some(t => low(t) === 'boşalma')).pop() : null;
      const sizes = cum || sizeOnly ? evs.filter(x => low(catOfEv(x).label) === 'cumming size').map(x => x.title) : [];
      const head = sizeOnly ? `evt ${(lc ? lc.tags : ['boşalma']).join(' ')} ${lc ? catOfEv(lc).label || 'Cumming' : 'Cumming'} ${lc ? lc.title : ''}` : `evt ${(e.tags || []).join(' ')} ${catOfEv(e).label || ''} ${e.title}`;
      // 😈 Succubus laneti: Succubus (Gothic türü ya da süren Succubus rolü) bu sohbette 3. boşalmandan sonra enerjini fazla emer, son boşalman kırmızı gelir
      const cumN = cum ? list.slice(0, Math.max(0, i0)).filter(m => m.from === 'me' && m.ev && (((all.find(y => y.id === m.ev) || {}).tags) || []).some(t => low(t) === 'boşalma')).length : 0;
      if (cum && cumN >= 2 && !sizes.some(s => low(s) === 'succubus curse') && ((ch || {}).gtType === 'succubus' || (fnow && fantKey(fnow) === 'fxrpsuccubus'))) sizes.push('Succubus Curse');
      // 🫠 Slime büyümesi: Slime Girl (Gothic türü ya da süren Slime Girl rolü) bu sohbette 3. boşalmandan sonra seni fazla emer ve büyür
      if (cum && cumN >= 2 && !sizes.some(s => low(s) === 'slime growth') && ((ch || {}).gtType === 'slime' || (fnow && fantKey(fnow) === 'fxrpslime'))) sizes.push('Slime Growth');
      // 💦 onun orgazmında ardından gelen Woter / Milk da gider: "… sivi Squirt Woter Normal Milk"
      // 🍼 Lactation tek başına gelirse (Milk Spray, Let-down…): "evt sivi Milk Spray"; sohbette önceden onun orgazmı olduysa ona bağlanır ("evt orgazm Orgazm sivi …")
      const fluidOnly = !cum && low(e.title) !== 'orgazm' && evs.length > 0 && evs.every(x => low(catOfEv(x).label) === 'lactation');
      const fluids = low(e.title) === 'orgazm' || fluidOnly ? evs.filter(x => (fluidOnly || x !== e) && low(catOfEv(x).label) === 'lactation').map(x => x.title) : [];
      // 🩸 lanetliyken süt pembe-kırmızı gelir: bu sohbette Succubus Curse olduysa ya da Vampir / Succubus (tür ya da rol) bir 🩸 kan olayı yaşadıysa
      const before = list.slice(0, Math.max(0, i0)).map(m => m.from === 'me' && m.ev && all.find(y => y.id === m.ev)).filter(Boolean);
      const vs = (ch || {}).gtType === 'vampir' || (ch || {}).gtType === 'succubus' || (fnow && ['fxrpvampir', 'fxrpsuccubus'].includes(fantKey(fnow)));
      if (fluids.some(t => / milk$|^milk |let-down/i.test(t)) && !fluids.includes('Crimson Milk') && (before.some(x => low(x.title) === 'succubus curse') || (vs && before.some(x => (x.tags || []).some(t => low(t) === 'kan'))))) fluids.push('Crimson Milk');
      // ✨ fanteziye özel süt: Lactation Fantasy olayında ya da süt sıvısında süren (Lactation dışı) fanteziye / Gothic türüne göre ("sivi Farm Fresh Milk")
      const lacF = ['lactation fantasy', 'nursing'].includes(low(catOfEv(e).label)), milky = lacF || fluids.some(t => / milk$|^milk |let-down/i.test(t));
      if (ch && milky) {
        const fb = rpEv() || before.filter(x => isFant(x) && fantKey(x) !== 'fxlac').pop(), sp = SP_MILK[fb ? fantKey(fb) : ch.gtType ? 'fxrp' + ch.gtType : ''];
        if (sp && !fluids.includes(sp)) fluids.push(sp);
      }
      // 👗 üstü giyinikken "giyinik": Milk Drip kıyafeti ıslatır ("bluzum ıslandı")
      const o = ch ? outfitOf(ch) : {}, dressed = fluids.length && (o.ust || o.elbise) ? ' giyinik' : '';
      const fhead = fluidOnly ? `evt${before.some(x => low(x.title) === 'orgazm') ? ' orgazm Orgazm' : ''}` : head;
      // 🫠 Slime Growth: göğüs ve kalça bir beden büyür (en büyükteyse büyüyemez); cevap "slbuyume_meme / _kalca / _max" ile gider, yeni beden {ö:Boob Size}
      let grow = '';
      if (ch && sizes.some(s => low(s) === 'slime growth')) {
        ch.traits = ch.traits || [];
        const up = (g, a) => { const i = ch.traits.findIndex(t => t.startsWith(g + ':')), v = i >= 0 ? ch.traits[i].replace(/^[^:]+:\s*/, '') : '', k = a.indexOf(v);
          if (k < 0 || k >= a.length - 1) return null; ch.traits[i] = `${g}: ${a[k + 1]}`; return [v, a[k + 1]]; };
        const b = up('Boob Size', ['70', '75', '80', '85', '90', '95']), z = up('Butt Size', ['XS', 'S', 'M', 'M/L', 'L', 'XL']);
        grow = b || z ? `${b ? ' slbuyume_meme' : ''}${z ? ' slbuyume_kalca' : ''}` : ' slbuyume_max';
        if (b || z) { save(); notify(`🫠 Büyüdü: ${[b && `🍒 ${b[0]} → ${b[1]}`, z && `🍑 ${z[0]} → ${z[1]}`].filter(Boolean).join(' · ')}`, '🫠'); }
      }
      botReply({ text: `${fhead}${fnow ? ` fant ${fantKey(fnow)}` : ''}${mekan}${modq}${pos ? ` poz ${pos.title} ${catOfEv(pos).label || ''}` : ''}${sizes.length ? ` miktar ${sizes.join(' ')}` : ''}${grow}${fluids.length ? ` sivi ${fluids.join(' ')}${dressed}` : ''}` }, { events: true, mood, state, stateP, trans, olay: e.title, ev0: evs[0].id, fint: fint && fint.r, climax: cum || sizeOnly || low(e.title) === 'orgazm' });
      // 🍼 süt miktarı / kalitesine göre ikinci baloncuk ("=durum =sutbos|sutaz|sutdolu|suttasma|sutsulu|sutkrema|sutaltin"): boş / taşma hep, diğerleri %55
      if (ch && !group && milky) {
        const ak = milkAmt(ch), qk = milkTier(ch)[1], hard = ak === 'sutbos' || ak === 'suttasma';
        const key = hard ? ak : (qk !== 'sutnormal' && (!ak || Math.random() < .5)) ? qk : ak;
        if (key && (hard || Math.random() < .55)) setTimeout(() => { if (!$('#botTyping')) sessSay(stLine(ch, key, MILK_SAY[key])); }, 6000);
      }
      // 🧠 olay hafızası: sıraya / sayıya göre ikinci baloncuk ("=durum =hfz_…", yoksa MEM_RULES say)
      const mm = th.memLast && MEM_RULES.find(r => r.k === th.memLast);
      th.memLast = null;
      if (ch && !group && mm && Math.random() < .75) setTimeout(() => { if (!$('#botTyping')) sessSay(stLine(ch, mm.k, mm.say)); }, 4500);
    }
    // 💁‍♀️ Lia önerisine dokununca olay yazılır; 📖 kitabın "İdeal bir seans" bölümü; ✕ kapatır
    $('#evQuick').onclick = e => {
      const b = e.target.closest('[data-qev], [data-q], [data-qpl], [data-qsp], [data-qact], [data-qplan]');
      if (!b || cs.playing) return;
      if (b.dataset.qplan) { th.plan = null; save(); drawQuick(); notify('📋 Plan bırakıldı', '📋'); return; }
      if (b.dataset.qact) { const d = th.act && actDef(th.act.id); th.act = null; save(); drawQuick(); if (d) notify(`🎬 ${d.name} bitirildi · ödül yok`, '🎬'); return; }
      if (b.dataset.qsp) { const sc = (lastScene() || {}).scene, s = sc && (SITE_SPOTS[sc.place] || []).find(x => x.k === b.dataset.qsp); if (s) goPlace(spotScene(sc.place, s)); return; }
      if (b.dataset.qpl) { const p = allPlaces().find(x => x.id === b.dataset.qpl); if (p) goPlace(plCard(p)); return; }
      if (b.dataset.q === 'more') { const tb = $('[data-tool="event"]'); if (tb) tb.click(); return; }
      if (b.dataset.q === 'off') { quickOn(false); const tb = $('[data-tool="quick"]'); if (tb) tb.classList.remove('on'); drawQuick(); notify('Kısayollar kapalı · ⋯ Diğer → ⚡ ile aç', '⚡'); return; }
      const ev = allEvents().find(x => x.id === b.dataset.qev);
      if (ev && b.dataset.qsc) seansGo(b.dataset.qsc);
      if (ev) askSubs([ev], writeEvents);
    };
    $('#liaBar').onclick = e => {
      const b = e.target.closest('[data-liaev], [data-lia]');
      if (!b || cs.playing) return;
      if (b.dataset.liaev) { const ev = allEvents().find(x => x.id === b.dataset.liaev); if (ev) askSubs([ev], writeEvents); return; }
      if (b.dataset.lia === 'book') return openBook(...bookIdx('İdeal bir seans'));
      if (b.dataset.lia === 'off') { liaOn(false); const tb = $('[data-tool="lia"]'); if (tb) tb.classList.remove('on'); drawLia(); notify('Lia önerileri kapalı · ⋯ Diğer → 💡 ile aç', '💁‍♀️'); }
    };
    // seçilen olay hemen yazılmaz, mesaj kutusunun üstünde bekler: istersen yanına metin yaz ("#Missionary aşkım sana köklüyorum şu an")
    hashSuggest(input, (e, sub) => {
      if (cs.playing) return;
      const add = items => { cs.pend = items.slice(0, 1); drawPend(); input.focus(); };
      if (sub) add([{ e, sub }]);
      else askSubs([e], add);
      input.focus();
    }, { scenes: true, hide: e => evAway(e, (lastScene() || {}).scene || null) });
    /* 📍 * ile mekan seç (# olay gibi): "*mut" → Mutfakta; seçilen mekan kutunun üstünde bekler, gönderince metnin → mekan kartı → # olaylar.
     * Boş * önerilen mekanları (plSug) gösterir; *eylem* yazarken Enter mesajı gönderir, mekanı sadece aranan kelime varken Enter / her zaman Tab / dokunma seçer */
    let plPop = null;
    (() => {
      let items = [], cur = 0;
      const query = () => {
        const pos = input.selectionStart == null ? input.value.length : input.selectionStart, m = input.value.slice(0, pos).match(/(?:^|\s)\*([^*\n]*)$/);
        return m ? { q: m[1], from: pos - m[1].length - 1, to: pos } : null;
      };
      const close = () => { if (plPop) plPop.remove(); plPop = null; items = []; };
      const pick = p => {
        const qq = query();
        if (qq) input.value = (input.value.slice(0, qq.from) + input.value.slice(qq.to)).replace(/\s{2,}/g, ' ').replace(/^\s+/, '');
        close();
        cs.pendPl = plCard(p);
        drawPend();
        input.focus();
      };
      const show = () => {
        const qq = query();
        if (!qq || cs.playing) return close();
        const q = evbFold(qq.q).trim();
        items = q ? allPlaces().filter(p => evbFold(p.name).split(/\s+/).some(w => w.startsWith(q)) || evbFold(p.id).startsWith(q)).slice(0, 8) : plSug(6);
        if (!items.length) return close();
        cur = Math.max(0, Math.min(cur, items.length - 1));
        if (!plPop) {
          plPop = document.createElement('div');
          plPop.className = 'hs-pop';
          document.body.appendChild(plPop);
          plPop.onmousedown = ev => ev.preventDefault();
          plPop.onclick = ev => { const b = ev.target.closest('[data-hpl]'); if (b) pick(items[+b.dataset.hpl]); };
        }
        const here = ((lastScene() || {}).scene || {}).place, gr = p => allGroups().find(g => inGroup(p, g));
        plPop.innerHTML = `<div class="hs-head">📍 Mekanlar <small>${q ? '↑↓ · Enter' : '↑↓ · Tab'}</small></div>` + items.map((p, i) => {
          const g = gr(p);
          return `<button type="button" class="hs-it${i === cur ? ' on' : ''}" data-hpl="${i}"><span class="hs-t">${p.icon} ${esc(p.name)}</span><small class="hs-c">${p.id === here ? '📍 ' : ''}${g ? `${g.icon} ${esc(g.name)}` : ''}</small></button>`;
        }).join('');
        const r = input.getBoundingClientRect(), w = Math.min(window.innerWidth - 16, Math.max(r.width, 260));
        plPop.style.width = `${w}px`;
        plPop.style.left = `${Math.max(8, Math.min(r.left, window.innerWidth - w - 8))}px`;
        if (r.top > 220) { plPop.style.top = ''; plPop.style.bottom = `${window.innerHeight - r.top + 6}px`; }
        else { plPop.style.bottom = ''; plPop.style.top = `${r.bottom + 6}px`; }
        const on = plPop.querySelector('.hs-it.on');
        if (on) on.scrollIntoView({ block: 'nearest' });
      };
      input.addEventListener('input', () => { cur = 0; show(); });
      input.addEventListener('keydown', ev => {
        if (!plPop) return;
        const qq = query();
        if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') { ev.preventDefault(); cur = (cur + (ev.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length; show(); }
        else if (ev.key === 'Tab' || (ev.key === 'Enter' && qq && qq.q.trim())) { ev.preventDefault(); ev.stopImmediatePropagation(); pick(items[cur]); }
        else if (ev.key === 'Escape') { ev.preventDefault(); ev.stopImmediatePropagation(); close(); }
        else if (ev.key === 'Enter') close();
      }, true);
      input.addEventListener('blur', () => setTimeout(close, 150));
      window.addEventListener('hashchange', close, { once: true });
    })();
    /* 🔮⚡ birleşik öneri çubuğu (kutu odaktayken; ⚡ #evQuick o sırada gizli): kutu boşken ⚡ kısayol olayları + 💬 duruma göre cümleler,
     * yazarken 🔮 tamamlamalar + yazdığına benzeyen olaylar (tahminEvents). Tab / tıkla = tamamla, ↑↓ = seç (sadece metinler), Esc = gizle */
    let tItems = [], tEvs = [], tCur = 0, tHide = false, tStage = null;
    let tScK = '', tScV = [];
    function drawTahmin() {
      const el = $('#tahminBar');
      if (!el) return;
      const pos = input.selectionStart == null ? input.value.length : input.selectionStart, before = input.value.slice(0, pos);
      tItems = []; tEvs = []; let tSc = [];
      if ((tahminOn() || quickOn()) && !hkOn() && !tHide && !cs.playing && !cs.busy && !plPop && document.activeElement === input && !/(?:^|\s)#[^#\n]*$/.test(before)) {
        const empty = !input.value.trim();
        if (tahminOn()) {
          const n = msgsOf(th).length;
          if (!tStage || tStage.n !== n) { let st = 'isin'; try { st = pickerCtx().stage; } catch (e) { /* aşama bulunamazsa ısınma */ } tStage = { n, st }; }
          const ids = chatCharIds();
          const extra = [
            ...(TAHMIN_CTX[tStage.st] || TAHMIN_CTX.isin).map(d => ({ d, n: 1000, ic: '💬', ctx: true })),
            ...keywords().filter(k => k.word && (!k.charId || ids.includes(k.charId))).map(k => ({ d: k.word, n: 500, ic: '✨' }))
          ];
          tItems = tahminFor(before, extra, ['poz', 'mekan', 'bit'].includes(tStage.st));
        }
        if (quickOn()) tEvs = empty ? quickEvents().slice(0, 8) : tahminEvents(before, byId(chatCharIds()[0]), group, () => { if (document.activeElement === input) drawTahmin(); });
        // 🎬💞 son kelime (4+ harf; "yap" gibi kısa kelimeler her şeye uyuyordu) bir sahne / seans adına uyuyorsa en iyi 2'si
        const lw = (before.match(/[\p{L}]+$/u) || [''])[0];
        if (quickOn() && lw.length >= 4) {
          const k = `${lw}|${list.length}`;
          if (tScK !== k) { tScK = k; const sc = (lastScene() || {}).scene || null; tScV = scSearch(lw, e => evAway(e, sc)).filter(x => x.score < 1.2).sort((a, b) => a.score - b.score).slice(0, 2); }
          tSc = tScV;
        }
      }
      tCur = Math.max(0, Math.min(tCur, tItems.length - 1));
      el.hidden = !tItems.length && !tEvs.length && !tSc.length;
      drawQuick();
      if (el.hidden) return;
      const evChips = tSc.map(x => `<button type="button" class="mo-chip${evCls(x.e)} ${x.sc.seans ? 'ch-sn' : 'ch-sc'}"${evStyle(x.e)} data-thev="${esc(x.e.id)}" data-thsc="${esc(x.sc.id)}" title="${x.sc.seans ? '💞 Seans' : '🎬 Sahne'} başlat: ${esc(x.sc.open)}">${x.sc.seans ? '💞' : '🎬'}${x.sc.icon} ${esc(x.sc.name)}</button>`).join('')
        + tEvs.map(e => `<button type="button" class="mo-chip${evCls(e)}"${evStyle(e)} data-thev="${esc(e.id)}">📜${evEmo(e)}${esc(e.title)}</button>`).join('')
        + (quickOn() && !group && !input.value.trim() ? plChips(plSug(3), 'thpl') : '');
      const txChips = tItems.map((o, i) => `<button type="button" class="mo-chip${i === tCur ? ' on' : ''}" data-th="${i}">${o.ic} ${esc(o.d)}</button>`).join('');
      const html = `<span class="eq-ic" title="Tab: tamamla · ↑↓: seç">${tItems.length ? '🔮' : '⚡'}</span><div class="eq-row">${!input.value.trim() ? evChips + txChips : txChips + evChips}</div>
        <button type="button" class="eq-x" data-th="off" aria-label="Önerileri kapat">✕</button>`;
      // ⚡ öneriler değişmediyse DOM'a dokunma (yeniden çizim, çeviri ve kaydırma her tuşta tetikleniyordu)
      if (el._th === html) return;
      el._th = html;
      el.innerHTML = html;
      // yeni çizilen satır zaten baştan başlar: yazarken ilk öneri seçiliyse kaydırma (yerleşim hesabı) gerekmez
      const on = (tCur > 0 || !input.value.trim()) && el.querySelector('.mo-chip.on');
      if (on) on.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
    const tahminPick = o => {
      const pos = input.selectionStart == null ? input.value.length : input.selectionStart, after = input.value.slice(pos).replace(/^\S*/, '');
      const head = input.value.slice(0, o.from) + o.d + ' ';
      input.value = (head + after.replace(/^\s+/, '')).slice(0, 1000);
      input.setSelectionRange(head.length, head.length);
      tCur = 0;
      input.focus();
      drawTahmin();
    };
    $('#tahminBar').onmousedown = e => e.preventDefault();   // kutu odağını kaybetmesin
    $('#tahminBar').onclick = e => {
      const pb = e.target.closest('[data-thpl]');
      if (pb && !cs.playing) { const p = allPlaces().find(x => x.id === pb.dataset.thpl); if (p) goPlace(plCard(p)); return; }
      const ev = e.target.closest('[data-thev]');
      if (ev && !cs.playing) {
        // 📜 olay: kutu boşsa hemen yazılır (⚡ kısayol gibi), yazı varsa kutunun üstünde bekler, metninle birlikte gider
        const x = allEvents().find(y => y.id === ev.dataset.thev);
        if (!x) return;
        if (ev.dataset.thsc) seansGo(ev.dataset.thsc);
        if (!input.value.trim()) askSubs([x], writeEvents);
        else askSubs([x], items => { cs.pend = items.slice(0, 1); drawPend(); input.focus(); });
        return;
      }
      const b = e.target.closest('[data-th]');
      if (!b) return;
      if (b.dataset.th === 'off') {
        tahminOn(false); quickOn(false);
        ['tahmin', 'quick'].forEach(k => { const tb = $(`[data-tool="${k}"]`); if (tb) tb.classList.remove('on'); });
        drawTahmin(); notify('Öneriler kapalı · ⋯ Diğer → ⚡ / 🔮 ile aç', '⚡'); return;
      }
      if (tItems[+b.dataset.th]) tahminPick(tItems[+b.dataset.th]);
    };
    input.addEventListener('input', () => { tCur = 0; tHide = false; drawTahmin(); });
    // ⚡ tahmin sözlüğü ilk tuşu beklemeden, tarayıcı boşken kurulur
    if (window.requestIdleCallback) requestIdleCallback(() => { try { tahminVocab(); } catch (e) { /* sözlük ilk tuşta kurulur */ } }, { timeout: 3000 });
    input.addEventListener('focus', () => drawTahmin());
    input.addEventListener('blur', () => setTimeout(drawTahmin, 150));
    input.addEventListener('keydown', ev => {
      if (!tItems.length || $('#tahminBar').hidden) return;
      if (ev.key === 'Tab') { ev.preventDefault(); tahminPick(tItems[tCur]); }
      else if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') { ev.preventDefault(); tCur = (tCur + (ev.key === 'ArrowDown' ? 1 : -1) + tItems.length) % tItems.length; drawTahmin(); }
      else if (ev.key === 'Escape') { ev.preventDefault(); ev.stopImmediatePropagation(); tHide = true; drawTahmin(); }
    }, true);
    $('#composer').addEventListener('submit', () => setTimeout(() => { tCur = 0; drawTahmin(); }, 0));

    $('#sideBtn').onclick = () => { setSide(nextKey(cs.side === 'sys' ? (cs.before || 'me') : keyOf())); input.focus(); };
    if (group && $('#tgtRow')) $('#tgtRow').onclick = e => { const b = e.target.closest('[data-tgt]'); if (b) { setTarget(b.dataset.tgt); draw(); refreshList(); drawComposer(); } };
    if (group && $('#spkRow')) $('#spkRow').onclick = e => { const b = e.target.closest('[data-spk]'); if (b) { setSide(b.dataset.spk); input.focus(); } };
    $('#chatTools').onclick = e => {
      const b = e.target.closest('[data-tool]');
      if (!b) return;
      const t = b.dataset.tool;
      // ⋯ Diğer: açıp kapatılan ayarlar dışında bir araç seçilince menü kapanır
      if (b.closest('#ctMore') && !['turns', 'places', 'modemusic', 'interrupts', 'simple3', 'sfx', 'lia', 'quick', 'tahmin', 'chg', 'score'].includes(t)) { $('#ctMore').hidden = true; $('[data-tool=more]').classList.remove('on'); }
      if (t === 'theme') themeSheet();
      if (t === 'rp') rpSheet();
      if (t === 'turns') {
        S().turns[th.id] = !turns();
        save();
        drawComposer();
        notify(turns() ? 'Sırayla: her mesajdan sonra sıradaki kişi yazar' : 'Sırayla kapalı: konuşan sen değiştirene kadar aynı kalır', '⇄');
      }
      if (t === 'note') {
        if (cs.side === 'sys') setSide(cs.before || 'me');
        else { cs.before = keyOf(); setSide('sys'); }
        input.focus();
      }
      if (t === 'photo') photoSheet();
      // 💝 CarmenAmor hediyesi: teşekkür + sahne mesajları, karşılığı olay varsa sohbet onu yazar
      if (t === 'gift' && c) amSheet(c, th, g => {
        if (cs.busy) { notify('Biraz bekle, karşı taraf yazıyor… ⏳', '⏳'); return; }
        const of = th.site && th.site.offer, r = amGift(c, g, th, of && of.g === g.id ? of.p : 0);
        if (!r) return;
        draw();
        if (r.e) setTimeout(() => askSubs([r.e], writeEvents), 700);
      });
      // 💸 Fans bahşişi / 🔴 Live özel istek: ödeme + teşekkür (+ fotoğraf / anlatım), karşılığı olay varsa sohbet onu yazar
      if (sk && sk.tool && t === sk.tool[0] && c) skTipSheet(c, skActs(sk.id), esc(sk.sheet.replace('{}', c.name.split(' ')[0])), m => {
        if (cs.busy) { notify('Biraz bekle, karşı taraf yazıyor… ⏳', '⏳'); return; }
        const r = skTip(c, th, m, sk.label);
        if (!r) return;
        draw();
        if (r.e) setTimeout(() => askSubs([r.e], writeEvents), 700);
      });
      if (t === 'score') { scoreOn(!scoreOn()); b.classList.toggle('on', scoreOn()); draw(); notify(scoreOn() ? '🎯 Bot puanları görünüyor' : '🎯 Bot puanları gizli', '🤖'); }
      if (t === 'interrupts') { optSet('int', !optOn('int', interruptsOn)); b.classList.toggle('on', optOn('int', interruptsOn)); notify(optOn('int', interruptsOn) ? '📱 Bu sohbette kesintiler açık · telefon, kapı, komşu… fantezilerde daha sık' : '📱 Bu sohbette kesintiler kapalı', '📱'); }
      if (t === 'skip3') { if (cs.busy) { notify('Biraz bekle, karşı taraf yazıyor… ⏳', '⏳'); return; } if (c3SkipChat(th, group ? null : c)) { draw(); refreshList(); } }
      if (t === 'simple3') { optSet('simple', !optOn('simple', simpleOn)); b.classList.toggle('on', optOn('simple', simpleOn)); notify(optOn('simple', simpleOn) ? '🧘 Bu sohbette sade mesajlar: en fazla 2 baloncuk' : '🧘 Bu sohbette zengin mesajlar', '🧘'); }
      if (t === 'stnote') { const v = (stNoteLvl() + 1) % 3, lb = ['Durum kartları: Kapalı', 'Durum kartları: Az', 'Durum kartları: Çok'][v]; stNoteLvl(v); b.classList.toggle('on', !!v); b.innerHTML = `<span>📰</span>${lb}`; notify(`📰 ${lb}`, '📰'); }
      if (t === 'modemusic') { modeMusicOn(!modeMusicOn()); b.classList.toggle('on', modeMusicOn()); notify(modeMusicOn() ? '🎼 Mode olunca müzik kendiliğinden değişir' : '🎼 Moda göre müzik kapalı', '🎵'); }
      if (t === 'sfx') { sfxOn(!sfxOn()); b.classList.toggle('on', sfxOn()); notify(sfxOn() ? '🔔 Efekt sesleri açık' : '🔔 Efekt sesleri kapalı', '🔔'); if (sfxOn()) sfx('match'); }
      if (t === 'sexsfx') { sexSfxOn(!sexSfxOn()); b.classList.toggle('on', sexSfxOn()); notify(sexSfxOn() ? '💥 Ses efektleri açık: ten tene çarpma ve boşalma' : '💥 Ses efektleri kapalı', '💥'); if (sexSfxOn()) sfx('slap', { n: 2 }); }
      if (t === 'boss') bossKey();
      if (t === 'chg') { chgOn(!chgOn()); b.classList.toggle('on', chgOn()); draw(); notify(chgOn() ? '📈 Değer değişimleri mesajlarda görünüyor' : '📈 Değer değişimleri gizli (barlar ve 📊 kart yine gösterir)', '📈'); }
      if (t === 'quick') { quickOn(!quickOn()); b.classList.toggle('on', quickOn()); drawQuick(); notify(quickOn() ? '⚡ Kısayollar açık' : '⚡ Kısayollar kapalı', '⚡'); }
      if (t === 'tahmin') { tahminOn(!tahminOn()); b.classList.toggle('on', tahminOn()); drawTahmin(); notify(tahminOn() ? 'Tahmin modu açık' : 'Tahmin modu kapalı', '🔮'); }
      if (t === 'lia') { liaOn(!liaOn()); b.classList.toggle('on', liaOn()); drawLia(); notify(liaOn() ? 'Lia önerileri açık' : 'Lia önerileri kapalı', '💁‍♀️'); }
      if (t === 'place') placeSheet(null);
      // 🤰 hamilelik olayları sadece hamileyken (kendi haftasında) listelenir
      if (t === 'event') poolPicker({ title: '📜 Olay yaz', catFirst: CHAT_TOP_TAG, fold: true, single: true, ctx: pickerCtx(), skip: group || !c ? [] : allEvents().filter(e => blockNoWear(c, e)).map(e => e.title) }, evs => {
        if (!evs.length) return;
        askSubs(evs, writeEvents);
      });
      if (t === 'more') {
        const m = $('#ctMore');
        m.hidden = !m.hidden;
        b.classList.toggle('on', !m.hidden);
      }
      if (t === 'music') {
        const sh = sheet(`
          <div class="sheet-grip"></div>
          <h3>🎵 Bu sohbetin müziği</h3>
          <div class="about" style="margin-bottom:10px">Sohbet açıkken döngüde çalar. Sohbetten çıkınca menü müziğine döner.</div>
          <div class="mu-list">
            <button type="button" class="mu-row mu-pick${th.music ? '' : ' on'}" data-chmu=""><span class="mu-ic">🔇</span><div class="mu-info"><b>Müzik yok</b><small>sessiz sohbet</small></div></button>
            ${MU.list().map(x => `<button type="button" class="mu-row mu-pick${th.music === x.id ? ' on' : ''}" data-chmu="${esc(x.id)}"><span class="mu-ic">${esc(x.icon)}</span><div class="mu-info"><b>${esc(x.name)}</b><small>${esc(MU.info(x))}</small></div></button>`).join('')}
          </div>`, 'light');
        sh.el.onclick = e => {
          const p = e.target.closest('[data-chmu]');
          if (!p) return;
          if (p.dataset.chmu) th.music = p.dataset.chmu; else delete th.music;
          save();
          b.classList.toggle('on', !!th.music);
          sh.close();
          musicUnlocked = true;
          syncMusic(true);
          notify(th.music ? `🎵 ${MU.byId(th.music).name}` : 'Bu sohbette müzik kapalı', '🎵');
        };
      }
      if (t === 'places') {
        placesOn(!placesOn());
        b.classList.toggle('on', placesOn());
        notify(placesOn() ? 'Mekan kartları açık' : 'Mekan kartları kapalı (senaryo olayları yine gelir)', '🗺️');
        if (placesOn()) autoScene();
      }
      if (t === 'fx') fxSheet(cs.nextFx, { title: 'Sonraki mesajın efekti' }, v => { cs.nextFx = v === 'none' || v === 'auto' ? null : v; drawComposer(); input.focus(); });
      if (t === 'emoji') {
        cs.emojiOpen = !cs.emojiOpen;
        cs.emojiEdit = false;
        drawEmoji();
      }
    };
    $('.hcard').onclick = e => {
      const z = e.target.closest('[data-zoom]');
      if (z && c) lightbox(c.album, +z.dataset.zoom);
      if (e.target.closest('#threadBtn')) threadSheet();
      if (e.target.closest('#groupBtn')) groupSheet(th);
    };
    if (group) $('#groupHead').onclick = () => groupSheet(th);
    $('#moreBtn').onclick = e => { e.stopPropagation(); toggleMenu(); };
    $('#undoBtn').onclick = undo;
    $('#statBtn').onclick = () => { statsOn(!statsOn()); $('#statBtn').classList.toggle('on', statsOn()); drawStats(); };
    // 🕰️ saate dokununca: bu sohbetin şu anki saati, mesaj başına dakika, aç / kapat
    $('#chatClock').onclick = () => {
      if (!editOn()) return; // ✏️ saat/dakika ayarı sadece düzenleme modunda
      clockInit();
      const ck = th.clock;
      const sh = sheet(`
        <div class="sheet-grip"></div>
        <h3>🕰️ Sohbet saati</h3>
        <div class="field" style="margin-top:0"><label>Şu an saat</label><input type="time" id="ckNow" value="${hmText(clockNow())}"></div>
        <div class="field"><label>Mesaj başına dakika <small>· boş bırakırsan genel ayar (${+clockCfg().step || 0} dk)</small></label><input type="number" id="ckStep" min="0" max="240" value="${ck.step != null && ck.step !== '' ? esc(ck.step) : ''}"></div>
        <button class="btn primary block" type="button" id="ckSave" style="margin-top:12px">Kaydet</button>
        <button class="btn ghost block" type="button" id="ckOff" style="margin-top:8px">${ck.off ? '🕰️ Bu sohbette saati aç' : 'Bu sohbette saati kapat'}</button>
        <div class="mo-vars" style="margin-top:10px">Başlangıç saati ve saate bağlı kurallar: Monia → 🎲 Sebep-Sonuç → 🕰️ Saat.</div>`, 'light');
      sh.el.querySelector('#ckSave').onclick = () => {
        const v = sh.el.querySelector('#ckStep').value, day = Math.floor(clockNow() / 1440) * 1440;
        if (v === '') delete ck.step; else ck.step = Math.max(0, +v || 0);
        ck.start = day + hm(sh.el.querySelector('#ckNow').value) - clockStep() * msgCount();
        save(); sh.close(); drawClock();
      };
      sh.el.querySelector('#ckOff').onclick = () => { ck.off = !ck.off; if (!ck.off) ck.done = msgCount(); save(); sh.close(); drawClock(); };
    };
    $('#stCard').onclick = e => {
      // ❤️ 💔 ✅ 🚫 özeti: dokununca listeler açılır / kapanır
      const f = e.target.closest('[data-stfeel]');
      if (f) { const s = ui.stFeel || (ui.stFeel = new Set()); s.has(f.dataset.stfeel) ? s.delete(f.dataset.stfeel) : s.add(f.dataset.stfeel); drawStats(); return; }
      // 👗 kıyafet çipi: giydir; değişince bu sohbette yeniden soyunabilir
      const wr = e.target.closest('[data-stwear]');
      if (wr) { const c0 = byId(wr.dataset.stwear); if (c0) dressSheet(c0, () => { if (th.undress) delete th.undress[c0.id]; save(); drawStats(); }); return; }
      // 💎📳 oyuncak çipi
      const tyc = e.target.closest('[data-sttoy]');
      if (tyc) { const c0 = byId(tyc.dataset.sttoy); if (c0) toySheet(c0); return; }
      // 💜 iz çipi: onda ve sende kalan izler (yer · taze / mor / soluk)
      const mk = e.target.closest('[data-stmark]');
      if (mk) {
        const c0 = byId(mk.dataset.stmark);
        if (!c0) return;
        const first = String(c0.name || '').split(' ')[0], row = (m, mine) => `<li>${esc(markTxt(c0, m))}${MARK_VIS.includes(m.s) ? ' · 👀 görünür' : ' · 🙈 gizli'}</li>`;
        const a = marksOf(c0), b = marksOf(c0, true);
        sheet(`<div class="sheet-grip"></div><h3>💜 İzler · ${esc(first)}</h3><p class="muted" style="margin:0 4px 8px">Sohbet saatiyle solar: 🔴 taze (6 saat) → 💜 mor (2 gün) → 💛 soluk (4 gün). Görünür izleri kocası ve tanıdıkları fark edebilir.</p>
          ${a.length ? `<h4>${esc(first)} üstünde</h4><ul>${a.map(m => row(m)).join('')}</ul>` : ''}${b.length ? `<h4>Sende</h4><ul>${b.map(m => row(m, 1)).join('')}</ul>` : ''}`, 'light');
        return;
      }
      // ⏩ hamilelik haftası çipi: zamanı ileri al (+1 hafta / sonraki dönem / doğum); notlar, süt ve doğum bodyTick'ten geçer
      const pg = e.target.closest('[data-stpreg]');
      if (pg) {
        const c0 = byId(pg.dataset.stpreg), preg = !!(c0 && (c0.fields || {}).hamile);
        if (!c0 || (!preg && c0.postAt == null)) return;
        if (preg && c0.pregAt == null) bodyTick(c0, 0, txt => list.push({ id: Store.uid(), from: 'sys', text: txt, ts: nowTs() + 1 }));
        const w = preg ? pregWeek(c0) || 1 : postWeek(c0), nx = preg && [13, 27, 36].find(k => k > w), first = String(c0.name || '').split(' ')[0], tx = timeX(c0);
        const speed = `<p class="muted" style="margin:12px 4px 6px">⚡ Zaman hızı: sohbet saati ilerledikçe ${preg ? 'hamilelik' : 'lohusa dönemi'} bu kat hızlı akar</p>
          <div style="display:flex;gap:6px;margin:0 4px">${TIME_X.map(k => `<button class="act" data-px="${k}" style="flex:1;${k === tx ? 'font-weight:700;outline:2px solid currentColor' : ''}">×${k}</button>`).join('')}</div>`;
        const hm = HORM[hormOf(c0)], kid = !preg && (c0.kids || []).slice(-1)[0], bn = preg ? c0.babyName : kid && kid.name;
        const sx = preg ? c0.babySex : kid && kid.sex;
        const mood = `<p class="muted" style="margin:0 4px 8px">${hm[0]} ${hm[1]}${bellyOf(c0) ? ` · 🫄 ${BELLY[bellyOf(c0)]}` : ''} · 🍼 ${bn ? esc(bn) : 'henüz isim yok'}${sx ? ` · ${sx === 'kız' ? '🎀 kız' : '💙 erkek'}` : ''}${preg && w >= 36 ? ' · 🏥 doğum her an olabilir (38–42. hafta)' : ''}</p>
          ${preg || (kid && !kid.name) ? `<button class="act" data-pname="1">🍼 İsim öner</button>` : ''}`;
        const sh = sheet(preg ? `<div class="sheet-grip"></div><h3>⏩ ${esc(first)} · ${w}. hafta</h3><p class="muted" style="margin:0 4px 8px">${babyDad(c0)} · zaman atlayınca sohbet saati değişmez, sadece hamilelik ilerler</p>
          ${mood}<button class="act" data-pk="1">⏭️ +1 hafta</button>
          ${nx && nx - w > 1 ? `<button class="act" data-pk="${nx - w}">⏩ ${nx}. haftaya geç (${nx === 13 ? 'ikinci üç ay' : nx === 27 ? 'son üç ay' : 'doğum yaklaşıyor'})</button>` : ''}
          <button class="act" data-pk="${Math.max(1, dueOf(c0) - w)}">👶 Doğuma kadar git</button>${speed}`
          : `<div class="sheet-grip"></div><h3>🩹 ${esc(first)} · lohusa ${w}/${POST_WEEKS}. hafta</h3><p class="muted" style="margin:0 4px 8px">Vajinal / anal pozisyonlar kapalı; ön sevişme, emzirme ve yakınlık açık. ${POST_WEEKS}. haftanın sonunda 🩺 doktor onayı gelir.</p>
          ${mood}${w < POST_WEEKS ? '<button class="act" data-pk="1">⏭️ +1 hafta</button>' : ''}
          <button class="act" data-pk="${POST_WEEKS + 1 - w}">🩺 Doktor kontrolüne kadar git</button>${speed}`, 'light');
        sh.el.onclick = ev => {
          const sp = ev.target.closest('[data-px]');
          if (sp) { c0.timeX = +sp.dataset.px; if (c0.timeX === 1) delete c0.timeX; sh.close(); save(); drawStats(); notify(`Zaman ×${timeX(c0)} hızla akıyor`, '⚡'); return; }
          if (ev.target.closest('[data-pname]')) {
            sh.close();
            const ns = sheet(`<div class="sheet-grip"></div><h3>🍼 İsim öner</h3><p class="muted" style="margin:0 4px 8px">${esc(first)} beğenirse bebeğin adı olur; ❤️ Aşk yüksekse daha kolay kabul eder</p>
              <input id="pnIn" maxlength="24" placeholder="Bebeğin adı" style="width:100%;box-sizing:border-box;margin:0 0 8px"><button class="act" id="pnGo">💗 Öner</button>`, 'light');
            const go = () => {
              const n = capTr(String(ns.el.querySelector('#pnIn').value || '').trim().replace(/\s+/g, ' '));
              if (!n) return;
              ns.close();
              const no = c0.nameNo || (c0.nameNo = []), ok = !no.includes(lowTag(n)) && Math.random() < Math.min(.85, Math.max(.2, .45 + relV(c0, 'aşk') / 250));
              list.push({ id: Store.uid(), from: 'me', text: `Bebeğin adı ${n} olsun mu? 🍼`, ts: nowTs() });
              if (ok) { if (preg) c0.babyName = n; else if (kid) kid.name = n; } else no.push(lowTag(n));
              list.push({ id: Store.uid(), from: 'her', who: c0.id, text: pickOne(ok ? NAME_YES : NAME_NO).replace(/\{n\}/g, n), ts: nowTs() + 1 });
              save(); draw();
            };
            ns.el.querySelector('#pnGo').onclick = go;
            ns.el.querySelector('#pnIn').onkeydown = k => { if (k.key === 'Enter') go(); };
            ns.el.querySelector('#pnIn').focus();
            return;
          }
          const b = ev.target.closest('[data-pk]');
          if (!b) return;
          sh.close();
          const n = Math.max(1, +b.dataset.pk || 1), to = w + n;
          if (preg) c0.pregAt -= n * PREG_WEEK; else c0.postAt -= n * PREG_WEEK;
          list.push({ id: Store.uid(), from: 'sys', text: !preg || to >= dueOf(c0) ? `⏩ ${n} hafta geçti` : `⏩ ${n} hafta geçti · ${first} ${to}. haftada`, ts: nowTs() });
          bodyTick(c0, 0, txt => list.push({ id: Store.uid(), from: 'sys', text: txt, ts: nowTs() + 1 }));
          save(); draw();
        };
        return;
      }
      const b = e.target.closest('[data-stb]');
      if (!b) return;
      const [cid, fid] = b.dataset.stb.split('|'), ch = byId(cid);
      if (!ch) return;
      ch.fields = ch.fields || {};
      ch.fields[fid] = !ch.fields[fid];
      save(); drawStats();
    };

    /* ---------- 🔍 Arama ---------- */
    const sr = { hits: [], cur: -1 };
    function openSearch() {
      $('#searchBar').hidden = false;
      $('#sq').focus();
      $('#sq').select();
    }
    function closeSearch() {
      $('#searchBar').hidden = true;
      $('#sq').value = '';
      ctx.query = '';
      sr.hits = [];
      draw();
    }
    function runSearch() {
      const q = $('#sq').value.trim().toLocaleLowerCase('tr');
      ctx.query = q;
      sr.hits = q ? list.filter(m => (m.text || '').toLocaleLowerCase('tr').includes(q)).map(m => m.id) : [];
      sr.cur = sr.hits.length - 1; // en yeniden başla
      drawMessages(ctx, cs);
      markHits(true);
    }
    function markHits(jump) {
      const cnt = $('#sCount');
      if (!ctx.query) { cnt.textContent = ''; return; }
      cnt.textContent = sr.hits.length ? `${sr.cur + 1}/${sr.hits.length}` : '0 sonuç';
      box.querySelectorAll('.hit-cur').forEach(x => x.classList.remove('hit-cur'));
      const el = sr.hits.length && box.querySelector(`[data-id="${sr.hits[sr.cur]}"]`);
      if (el) { el.classList.add('hit-cur'); if (jump) el.scrollIntoView({ block: 'center' }); }
    }
    const step = d => { if (!sr.hits.length) return; sr.cur = (sr.cur + d + sr.hits.length) % sr.hits.length; markHits(true); };
    $('#searchBtn').onclick = () => ($('#searchBar').hidden ? openSearch() : closeSearch());

    /* ---------- 🖼️ Büyük fotoğraf: sohbetin üstünde karakterin fotoğrafı ----------
     * Tekli: karakterin fotoğrafı; dokununca albümde sıradakine geçer (seçim sohbete kaydedilir).
     * Grup: üyeler yan yana; son yazan (Oynat'ta o an yazan) öne çıkar. */
    // 👗 figür açıksa ilk kare: bu sohbetteki kıyafeti (soyunma / ıslaklık dahil), boydan
    const heroPics = ch => [...(figUse(ch) ? ['fig'] : []), ...new Set([ch.photo, ...ch.album].filter(Boolean))];
    // _nude: Studio gibi sansürsüz (çıkan yuvaya figure.js otomatik iç çamaşırı eklemez)
    const heroFig = ch => { const p = figPoseOf(ch.id), d = figDressed(ch, th); return figShot({ ...d, outfit: { ...(d.outfit || {}), _nude: 1 } }, { pose: p.pose || figDefPose(ch), frame: 'full', scene: p.scene, size: figPx(420), expr: figExpr(ch, p) }); };
    const heroImg = (ch, src) => src === 'fig' ? `<img src="${heroFig(ch)}" alt="" draggable="false" style="object-fit:contain;background:${esc(grad(ch))}">` : `<img src="${esc(src)}" alt="" draggable="false">`;
    function drawHero(activeId) {
      const el = $('#hero');
      const on = !!th.hero;
      el.hidden = !on;
      $('.hcard').hidden = on;
      $('#heroBtn').classList.toggle('on', on);
      if (!on) return;
      el.style.height = th.heroH ? clampHero(th.heroH) + 'px' : '';
      const grip = '<div class="hero-grip" aria-hidden="true"><i></i></div>';
      if (!group) {
        const pics = heroPics(c);
        const i = Math.max(0, pics.indexOf(th.heroImg));
        el.className = 'hero';
        el.innerHTML = (pics.length
          ? `${heroImg(c, pics[i])}
             <div class="hero-cap"><b>${esc(c.name)}</b>${pics.length > 1 ? `<small>${i + 1}/${pics.length} · dokun: değiştir · sürükle: boyut</small>` : '<small>sürükle: boyut</small>'}</div>`
          : `<div class="hero-empty" style="background:${esc(grad(c))}">${initial(c.name)}<small>Fotoğraf yok</small></div>`) + grip;
        return;
      }
      const ms = members();
      const lastHer = [...list].reverse().find(m => m.from === 'her');
      const act = activeId || (lastHer && lastHer.who);
      el.className = 'hero group';
      el.innerHTML = ms.map(m => {
        const p = heroPics(m)[0];
        return `<a class="hero-m${m.id === act ? ' on' : ''}" href="#/p/${m.id}" style="background:${esc(grad(m))}">
          ${p ? heroImg(m, p) : `<span class="hero-ini">${initial(m.name)}</span>`}<b>${esc(m.name)}</b></a>`;
      }).join('') + grip;
    }

    // Parmakla (ya da fareyle) aşağı/yukarı sürükleyerek yükseklik ayarı; sadece dokunmak eskisi gibi çalışır
    const clampHero = h => Math.round(Math.max(110, Math.min(h, $('.chat').clientHeight - 230)));
    let drag = null, dragged = false;
    $('#hero').addEventListener('pointerdown', e => {
      if (e.button > 0) return;
      drag = { y: e.clientY, h: $('#hero').offsetHeight, id: e.pointerId };
      dragged = false;
    });
    $('#hero').addEventListener('pointermove', e => {
      if (!drag || e.pointerId !== drag.id) return;
      const dy = e.clientY - drag.y;
      if (!dragged && Math.abs(dy) < 8) return;
      if (!dragged) {
        dragged = true;
        try { $('#hero').setPointerCapture(e.pointerId); } catch (err) { /* parmak bu arada kalkmış olabilir */ }
        $('#hero').classList.add('resizing');
      }
      $('#hero').style.height = clampHero(drag.h + dy) + 'px';
    });
    const endDrag = () => {
      if (!drag) return;
      drag = null;
      $('#hero').classList.remove('resizing');
      if (dragged) { th.heroH = $('#hero').offsetHeight; save(); }
    };
    $('#hero').addEventListener('pointerup', endDrag);
    $('#hero').addEventListener('pointercancel', endDrag);
    // Sürüklemeden sonra gelen tıklama fotoğrafı değiştirmesin / profile gitmesin
    $('#hero').addEventListener('click', e => { if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; } }, true);    $('#heroBtn').onclick = () => { th.hero = !th.hero; save(); drawHero(); if (!th.hero) box.scrollTop = box.scrollHeight; };
    $('#hero').onclick = e => {
      if (group) return; // grupta üyeye dokununca profili açılır
      const pics = heroPics(c);
      if (pics.length < 2) return;
      th.heroImg = pics[(Math.max(0, pics.indexOf(th.heroImg)) + 1) % pics.length];
      save();
      drawHero();
    };
    $('#sq').oninput = runSearch;
    $('#sq').onkeydown = e => {
      if (e.key === 'Enter') { e.preventDefault(); step(e.shiftKey ? 1 : -1); }
      if (e.key === 'Escape') closeSearch();
    };
    $('#sPrev').onclick = () => step(-1);
    $('#sNext').onclick = () => step(1);
    $('#sClose').onclick = closeSearch;

    // Ctrl+Z: geri al, Ctrl+F: ara
    ui.chatKeys = e => {
      const mod = e.ctrlKey || e.metaKey;
      if (!mod || cs.playing) return;
      const k = e.key.toLowerCase();
      if (k === 'z' && editOn() && !(document.activeElement === input && input.value) && document.activeElement !== $('#sq')) { e.preventDefault(); undo(); }
      if (k === 'f') { e.preventDefault(); openSearch(); }
    };

    /* ---------- 😊 Emoji paneli: kısayollar; efektli emojiler noktayla işaretli ---------- */
    function drawEmoji() {
      const el = $('#emojiPanel');
      el.hidden = !cs.emojiOpen;
      $('[data-tool=emoji]')?.classList.toggle('on', !!cs.emojiOpen);
      if (!cs.emojiOpen) return;
      const map = emojiFxMap(), edit = cs.emojiEdit;
      el.innerHTML = `<div class="ep-grid">${emojiBar().map((e, i) => `<button type="button" class="ep-e${edit ? ' edit' : ''}" data-e="${i}" title="${map[e] ? 'Efekt: ' + esc(emojiFxLabel(map[e])) : ''}">${e}${map[e] ? '<i class="ep-dot"></i>' : ''}${edit ? `<b class="ep-x" data-ex="${i}">✕</b>` : ''}</button>`).join('')}
          ${edit ? '<input class="ep-add" id="epAdd" placeholder="+ emoji yapıştır, Enter" maxlength="40">' : ''}</div>
        <div class="ep-foot"><small>${edit ? 'Emojiye dokun: efektini seç · ✕ kaldır' : 'Noktalı emojiler baloncuğa efekt verir'}</small>
          ${edit ? '<button type="button" id="epReset">Varsayılan</button>' : ''}
          <button type="button" id="epEdit">${edit ? '✓ Bitti' : '✏️ Düzenle'}</button></div>`;
    }

    // Emojiye efekt seç (S().emojiFx: '' = efektsiz; kayıt silinirse varsayılana döner)
    function emojiFxSheet(e) {
      const cur = emojiFxMap()[e] || '';
      const sh = sheet(`
        <div class="sheet-grip"></div>
        <h3>${e} için efekt</h3>
        <div class="fx-grid">${EM.list.map(f => `<button type="button" data-ef="${f.id}" class="${cur === f.id ? 'on' : ''}"><span>${f.icon}</span>${esc(f.label)}</button>`).join('')}
          <button type="button" data-ef="" class="${!cur ? 'on' : ''}"><span>🚫</span>Efekt yok</button></div>
        ${EM.effects[e] !== undefined ? `<button class="btn ghost block" data-ef="default" style="margin-top:12px">Varsayılana dön (${esc(emojiFxLabel(EM.effects[e]) || 'yok')})</button>` : ''}`, 'light');
      sh.el.onclick = ev => {
        const b = ev.target.closest('[data-ef]');
        if (!b) return;
        sh.close();
        S().emojiFx = S().emojiFx || {};
        if (b.dataset.ef === 'default') delete S().emojiFx[e]; else S().emojiFx[e] = b.dataset.ef;
        save();
        drawEmoji();
        draw();
      };
    }

    $('#emojiPanel').addEventListener('click', e => {
      const x = e.target.closest('[data-ex]');
      if (x) { emojiBar().splice(+x.dataset.ex, 1); save(); drawEmoji(); return; }
      if (e.target.closest('#epEdit')) { cs.emojiEdit = !cs.emojiEdit; drawEmoji(); if (cs.emojiEdit) $('#epAdd').focus(); return; }
      if (e.target.closest('#epReset')) {
        if (!confirm('Emoji listesi ve efekt seçimleri varsayılana dönsün mü?')) return;
        S().emojiBar = EM.bar.slice(); S().emojiFx = {}; save(); drawEmoji(); draw(); return;
      }
      const b = e.target.closest('[data-e]');
      if (!b) return;
      const emo = emojiBar()[+b.dataset.e];
      if (cs.emojiEdit) { emojiFxSheet(emo); return; }
      // Yazma alanına imlecin olduğu yere ekle
      const s = input.selectionStart == null ? input.value.length : input.selectionStart;
      const en = input.selectionEnd == null ? s : input.selectionEnd;
      input.setRangeText(emo, s, en, 'end');
      input.focus();
    });
    $('#emojiPanel').addEventListener('keydown', e => {
      if (e.key !== 'Enter' || e.target.id !== 'epAdd') return;
      e.preventDefault();
      const v = e.target.value.trim();
      if (!v) return;
      // Yapıştırılan birden çok emojiyi tek tek ayır
      const parts = window.Intl && Intl.Segmenter ? [...new Intl.Segmenter('tr', { granularity: 'grapheme' }).segment(v)].map(x => x.segment) : [v];
      parts.filter(p => p.trim() && !emojiBar().includes(p)).forEach(p => emojiBar().push(p));
      save();
      drawEmoji();
      $('#epAdd').focus();
    });

    // 📷 Fotoğraf: cihazdan ya da albümlerden. Yazma alanındaki metin açıklama olur.
    function photoSheet() {
      if (cs.side === 'sys') setSide(cs.before || 'me');
      if (cs.mode && cs.mode.type === 'edit') cancelMode();
      const ch = curChar();
      const who = ch ? ch.name : userName();
      const albums = (ch ? [ch] : group ? members() : [c]).filter(m => m.album.length);
      const srcs = [];
      const sh = sheet(`
        <div class="sheet-grip"></div>
        <h3>📷 Fotoğraf gönder</h3>
        <div class="photo-who">${esc(who)} olarak gönderilecek${input.value.trim() ? ' · yazdığın metin açıklama olur' : ''}</div>
        <label class="btn ghost block photo-up">📁 Cihazdan seç<input type="file" accept="image/*" id="phFile" hidden></label>
        ${GAL ? `<button type="button" class="btn ghost block photo-up" id="phGal">🖼️ ${esc(GAL.name)}'den seç</button>` : ''}
        ${albums.map(m => `<div class="sec-title">${esc(m.name)} albümü</div>
          <div class="pick-photos">${m.album.map(s => `<button type="button" data-ph="${srcs.push(s) - 1}"><img src="${esc(s)}" alt="" loading="lazy"></button>`).join('')}</div>`).join('')}`, 'light');
      const go = src => {
        sh.close();
        const caption = input.value.trim();
        input.value = '';
        send(caption, { type: 'photo', src });
      };
      sh.el.querySelector('#phFile').onchange = async e => {
        const f = e.target.files[0];
        if (!f) return;
        try { go(await readPhoto(f, 720, false)); } catch (err) { notify('Fotoğraf okunamadı', '⚠️'); }
      };
      sh.el.querySelectorAll('[data-ph]').forEach(b => b.onclick = () => go(srcs[+b.dataset.ph]));
      const pg = sh.el.querySelector('#phGal');
      if (pg) pg.onclick = () => { sh.close(); galleryPicker({ title: `${who} olarak fotoğraf gönder` }, ([u]) => go(u)); };
    }

    /* 🎭 Role-play: sohbete bir rol sabitlenir (th.rp = rol olayı id). Açıkken rol başka fantezi gelse de sürer,
     * düz mesajlarda o rolün kuralları (r_hz/fq/fe … fant fxrp…) puan farkına bakmadan öne geçer ve 🎭 kişilik kuralları araya girmez.
     * 🎃 Halloween temalı sohbette Halloween rolleri başta gelir; 🩺 CarmenKlinik görüşmesi kendiliğinden açar */
    function rpSheet() {
      const hw = themeOf(th, look).bg === 'halloween', isHw = e => (e.tags || []).some(x => lowTag(x) === 'halloween');
      const roles = fantPool().filter(e => fantKey(e).startsWith('fxrp')).sort((a, b) => hw ? isHw(b) - isHw(a) : 0);
      const catOf = e => { const k = fantKey(e).slice(4); return isHw(e) ? 'hw' : (RP_CATS.find(c => c[2].includes(k)) || ['diger'])[0]; };
      const cats = [...RP_CATS, ['diger', '🎭 Diğer']].filter(c => roles.some(e => catOf(e) === c[0]));
      const rpBtn = e => { const ct = cats.find(c => c[0] === catOf(e)); return `<button type="button" data-rp="${e.id}" class="${th.rp === e.id ? 'on' : ''}" data-sfg="${ct[0]}" data-sft="${esc(sfLow(e.title, e.emojis, ct[1], ...(e.tags || [])))}" style="position:relative;background:var(--chip);color:var(--text);text-shadow:none">${pinStar('rpPins', e.id)}<b>${esc(e.emojis || '🎭')} ${esc(e.title)}</b></button>`; };
      // 📌 raf: ⭐ sabitlenen roller · 🕘 bu sohbette son roller
      const rpShelf = () => {
        const by = id => roles.find(e => e.id === id);
        const rec = [...new Set(list.filter(x => x.ev && by(x.ev)).map(x => x.ev).reverse())].filter(id => id !== th.rp).map(by).slice(0, 6);
        const sec = (t, es) => es.length ? `<div class="sf-sec"><div class="sec-title">${t}</div><div class="preset-row">${es.map(rpBtn).join('')}</div></div>` : '';
        return sec('⭐ Sabitlenenler', (MO().rpPins || []).map(by).filter(Boolean)) + sec('🕘 Son roller', rec);
      };
      const sh = sheet(`
        <div class="sheet-grip"></div>
        <h3>🎭 Role-play</h3>
        <p style="margin:0 0 10px;opacity:.75;font-size:.9rem">Seçilen rol sohbet boyunca sürer; cevaplarda o rolün metinleri öncelik alır.</p>
        ${sfBar('Rol ara… (ör. doktor, vampir)', cats)}
        <div class="chips mo-filter"><button type="button" class="chip mo-pick" id="rpRnd">🎲 Sürpriz</button></div>
        <div id="rpShelf">${rpShelf()}</div>
        <div class="preset-row">${roles.map(rpBtn).join('')}</div>
        <p class="sf-none sf-hide">Sonuç yok</p>
        ${th.rp ? '<button type="button" class="btn ghost sm" id="rpOff" style="margin-top:12px">✖ Role-play\'i kapat</button>' : ''}`, 'light');
      sheetFilter(sh.el);
      const done = () => { const b = $('[data-tool="rp"]'); if (b) b.classList.toggle('on', !!th.rp); save(); draw(); sh.close(); };
      sh.el.onclick = ev => {
        if (pinClick(ev, sh.el, sh.el.querySelector('#rpShelf'), rpShelf)) return;
        const b = ev.target.closest('#rpRnd') ? { dataset: { rp: (pickOf(roles.filter(x => x.id !== th.rp)) || {}).id } } : ev.target.closest('[data-rp]');
        if (!b) return;
        const e = roles.find(x => x.id === b.dataset.rp);
        if (!e) return;
        th.rp = e.id;
        list.push({ id: Store.uid(), from: 'me', ts: nowTs(), text: `🎭 ${e.title}`, ev: e.id, evc: { title: e.title, emojis: e.emojis || '', color: e.color || '', level: '' } });
        done();
        fantTheme(e);
        notify(`🎭 Role-play: ${e.title}`, '🎭');
      };
      const off = sh.el.querySelector('#rpOff');
      if (off) off.onclick = () => { th.rp = null; done(); notify('🎭 Role-play kapalı', '🎭'); };
    }

    // 🎨 Tema: arka plan (renk, karakter fotoğrafları ya da yüklenen fotoğraf) ve baloncuk stili
    function themeSheet() {
      const cur = () => themeOf(th, look);
      const albums = group ? members().flatMap(m => m.album) : c.album;
      const imgs = [...new Set([look.theme && look.theme.img, th.theme && th.theme.img, ...albums].filter(Boolean))];
      const t0 = cur();
      const sh = sheet(`
        <div class="sheet-grip"></div>
        <h3>🎨 Sohbet teması</h3>
        ${(TH.presets || []).length ? `<div class="sec-title" style="margin-top:0">Hazır temalar</div>
        <div class="preset-row">${TH.presets.map(p => `<button type="button" data-preset="${p.id}" class="${p.bg ? (TH.backgrounds.find(b => b.id === p.bg) || {}).cls || '' : ''}${t0.bg === p.bg && t0.bubble === p.bubble ? ' on' : ''}"${p.css ? ` style="background:${p.css}"` : ''} title="${esc(p.note || '')}"><b>${p.icon} ${esc(p.label)}</b></button>`).join('')}</div>` : ''}
        ${(TH.sites || []).length ? `<div class="sec-title">🌐 Site temaları</div>
        <div class="preset-row">${TH.sites.map(p => { const b = TH.backgrounds.find(x => x.id === p.bg) || {}; return `<button type="button" data-site="${p.id}" class="${b.cls || ''}${t0.bg === p.bg && t0.bubble === p.bubble ? ' on' : ''}"${b.css ? ` style="background:${b.css}"` : ''}><b${b.light ? ' style="color:#222;text-shadow:none"' : ''}>${p.icon} ${esc(p.label)}</b></button>`; }).join('')}</div>` : ''}
        <div class="sec-title"${(TH.presets || []).length ? '' : ' style="margin-top:0"'}>Arka plan</div>
        <div class="bg-grid">
          ${TH.backgrounds.filter(b => !b.site && !b.hide).map(b => `<button type="button" data-bg="${b.id}" class="${b.cls || ''}${t0.bg === b.id ? ' on' : ''}"${b.css ? ` style="background:${b.css}"` : ''}><span>${esc(b.label)}</span></button>`).join('')}
          ${imgs.map((src, i) => `<button type="button" data-img="${i}" class="${t0.bg === 'img' && t0.img === src ? 'on' : ''}" style="background:url('${esc(src)}') center / cover no-repeat, ${DARK_BG()}"><span>📷</span></button>`).join('')}
          <label class="up">➕<span>Fotoğraf yükle</span><input type="file" accept="image/*" id="bgFile" hidden></label>
          ${GAL ? `<button type="button" class="up" id="bgGal">🖼️<span>${esc(GAL.name)}</span></button>` : ''}
        </div>
        <div class="sec-title">Baloncuklar</div>
        <div class="bub-grid">
          ${TH.bubbles.filter(b => !b.site && !b.hide).map(b => `<button type="button" data-bub="${b.id}" class="${t0.bubble === b.id ? 'on' : ''}">
            <div class="mini" style="${esc(bubbleVars(b, look))}"><i class="h">Selam 👋</i><i class="m">Merhaba!</i></div><span>${esc(b.id === 'char' && group ? 'Her üye kendi rengi' : b.label)}</span></button>`).join('')}
        </div>
        <label class="flt-row"><span>🌡️ Ruh hâli: Zevk'in arttıkça kenarlar kızarır</span><input type="checkbox" id="thMood"${t0.mood ? ' checked' : ''}></label>
        ${group ? `<div class="sec-title">Üye renkleri</div>
          <div class="mc-list">${members().map(m => {
            const ci = (th.memberColors || {})[m.id];
            return `<div class="mc-row">${avatar(m, 32)}<b>${esc(m.name)}</b><div class="mc-sw">
              <button type="button" class="def ${ci == null ? 'on' : ''}" data-mc="${m.id}" data-ci="-1" title="Baloncuk stiline göre">–</button>
              ${TH.memberColors.map((p, i) => `<button type="button" class="${ci === i ? 'on' : ''}" data-mc="${m.id}" data-ci="${i}" style="background:linear-gradient(135deg,${p[0]},${p[1]})" aria-label="Renk ${i + 1}"></button>`).join('')}
            </div></div>`;
          }).join('')}</div>
          <small class="mc-hint">Seçtiğin renk, baloncuk stilinden bağımsız olarak o üyenin baloncuklarına uygulanır. “–” stile geri döner.</small>`
          : `<label class="flt-row"><span>${esc(c.name)} ile açılacak yeni sohbetlerde de kullan</span><input type="checkbox" id="thDef" checked></label>`}`, 'light');
      const el = sh.el;
      el.querySelectorAll('[data-mc]').forEach(b => b.onclick = () => {
        const id = b.dataset.mc, ci = +b.dataset.ci;
        th.memberColors = th.memberColors || {};
        if (ci < 0) delete th.memberColors[id]; else th.memberColors[id] = ci;
        save();
        el.querySelectorAll(`[data-mc="${id}"]`).forEach(x => x.classList.toggle('on', x === b));
        draw();
      });
      const set = patch => {
        th.theme = Object.assign(cur(), patch);
        const def = el.querySelector('#thDef');
        if (def && def.checked) c.theme = Object.assign({}, th.theme);
        save();
        applyTheme();
        el.querySelectorAll('[data-bg], [data-img]').forEach(b => b.classList.toggle('on',
          b.dataset.bg ? th.theme.bg === b.dataset.bg : th.theme.bg === 'img' && th.theme.img === imgs[+b.dataset.img]));
        el.querySelectorAll('[data-bub]').forEach(b => b.classList.toggle('on', th.theme.bubble === b.dataset.bub));
        el.querySelectorAll('[data-preset]').forEach(b => {
          const p = TH.presets.find(x => x.id === b.dataset.preset);
          b.classList.toggle('on', th.theme.bg === p.bg && th.theme.bubble === p.bubble);
        });
        el.querySelectorAll('[data-site]').forEach(b => {
          const p = TH.sites.find(x => x.id === b.dataset.site);
          b.classList.toggle('on', th.theme.bg === p.bg && th.theme.bubble === p.bubble);
        });
      };
      el.querySelectorAll('[data-site]').forEach(b => b.onclick = () => {
        const p = TH.sites.find(x => x.id === b.dataset.site);
        set({ bg: p.bg, bubble: p.bubble });
      });
      el.querySelectorAll('[data-bg]').forEach(b => b.onclick = () => set({ bg: b.dataset.bg }));
      el.querySelector('#thMood').onchange = e => set({ mood: e.target.checked ? 1 : 0 });
      const bgGal = el.querySelector('#bgGal');
      if (bgGal) bgGal.onclick = () => { sh.close(); galleryPicker({ title: 'Sohbet arka planı' }, ([u]) => { set({ bg: 'img', img: u }); notify('Arka plan ayarlandı', '🎨'); }); };
      el.querySelectorAll('[data-img]').forEach(b => b.onclick = () => set({ bg: 'img', img: imgs[+b.dataset.img] }));
      el.querySelectorAll('[data-bub]').forEach(b => b.onclick = () => set({ bubble: b.dataset.bub }));
      el.querySelectorAll('[data-preset]').forEach(b => b.onclick = () => {
        const p = TH.presets.find(x => x.id === b.dataset.preset);
        set({ bg: p.bg, bubble: p.bubble });
      });
      el.querySelector('#bgFile').onchange = async e => {
        const f = e.target.files[0];
        if (!f) return;
        try { set({ bg: 'img', img: await readPhoto(f, 1080, false) }); sh.close(); notify('Arka plan değişti', '🎨'); }
        catch (err) { notify('Fotoğraf okunamadı', '⚠️'); }
      };
    }

    function applyTheme() {
      const el = $('.chat');
      if (!el) return;
      const t0 = themeOf(th, look), t = themeLive(t0);
      // 🗺️ Mekâna göre / 🕰️ Saate göre: o anki mekânın (TH.places) ya da sohbet saatinin (TH.hours) arka planı; koyu karşılığa dönmez
      const ab = (TH.backgrounds.find(b => b.id === t0.bg) || {}).auto;
      if (ab === 'place') { const ai = arriveIdx(), sc = ai >= 0 ? list[ai].scene : null; t.bg = (sc && (TH.places || {})[sc.place || sc.name]) || themeLive({ bg: 'auto' }).bg; }
      if (ab === 'hour') { const h = Math.floor((clockNow() % 1440) / 60); t.bg = ((TH.hours || []).filter(x => h >= x[0]).pop() || [0, 'night'])[1]; }
      // site kaplamasının renk değişkenleri (pal) tema stiliyle silinmesin: giriş kutusu yazısı görünür kalsın
      const skv = skVars(skinOf(th));
      el.style.cssText = themeCss(t, look) + (skv ? ';' + skv : '');
      themeClasses(el, t);
      // 🌡️ Ruh hâli: senin Zevk'in arttıkça kenarlardan kızıl ışık (--zv 0–1), bitişte Zevk düşünce söner
      const zp = t0.mood && allParams().find(x => x.who === 'me' && String(x.label || '').toLocaleLowerCase('tr') === 'zevk');
      el.classList.toggle('mood', !!zp);
      if (zp) el.style.setProperty('--zv', Math.max(0, Math.min(1, (+paramVal(S().user, zp) || 0) / (+zp.max || 100))).toFixed(2));
      // 🫨 titreşim açıkken (th.vib) son baloncuklar ürperir
      el.classList.toggle('st-vib', !!th.vib);
      // ☁️ açık arka plan: sohbet yazıları koyu
      el.classList.toggle('chat-light', t.bg !== 'img' && !!(TH.backgrounds.find(b => b.id === t.bg) || {}).light);
      // grupta "Karakter rengi": her üyenin baloncuğu kendi renginde
      el.classList.toggle('sbub-char', group && t.bubble === 'char');
    }
    chatThemeHook = applyTheme;

    // Bu karakterin diğer sohbetleri
    function threadSheet() {
      const sh = sheet(`
        <div class="sheet-grip"></div>
        <h3>🗂️ ${esc(c.name)} ile sohbetler</h3>
        ${threadsOf(c).map(t => `<button class="act ${t.id === th.id ? 'cur' : ''}" data-th="${t.id}">${t.id === th.id ? '💬' : '🗂️'} ${esc(t.title)} <small>· ${msgsOf(t).length} mesaj</small></button>`).join('')}
        ${groupsOf(c).map(t => `<button class="act" data-th="${t.id}">👥 ${esc(t.title)} <small>· grup</small></button>`).join('')}
        <button class="act" data-th="new">➕ Yeni sohbet</button>
        <button class="act" data-th="group">👥 ${esc(c.name)} ile grup kur</button>
        <button class="act" data-th="rename">✏️ Bu sohbetin adını değiştir</button>`, 'light');
      sh.el.onclick = e => {
        const b = e.target.closest('[data-th]');
        if (!b) return;
        sh.close();
        const v = b.dataset.th;
        if (v === 'new') createThread(c);
        else if (v === 'group') groupSheet(null, c.id);
        else if (v === 'rename') renameThread(th, render);
        else if (v !== th.id) location.hash = `#/chat/${v}`;
      };
    }

    // Konuşanı değiştir (grupta: sen ya da üyelerden biri)
    function speakerSheet(m) {
      const cur = m.from === 'me' ? 'me' : m.who;
      const sh = sheet(`
        <div class="sheet-grip"></div>
        <h3>👤 Bu mesajı kim yazsın?</h3>
        ${order().map(k => {
          const ch = k === 'me' ? null : byId(k);
          return `<button class="act spk-act ${k === cur ? 'cur' : ''}" data-k="${k}">${ch ? avatar(ch, 32) : userAvatar(32)} ${esc(ch ? ch.name : userName())}</button>`;
        }).join('')}`, 'light');
      sh.el.onclick = e => {
        const b = e.target.closest('[data-k]');
        if (!b) return;
        sh.close();
        if (b.dataset.k === cur) return;
        snap('Konuşan değişti');
        if (b.dataset.k === 'me') { m.from = 'me'; delete m.who; } else { m.from = 'her'; m.who = b.dataset.k; }
        save(); draw(m.id); refreshList();
      };
    }

    /* 👆 uzun basınca hızlı menü: olay kartı (bir daha / kısayola sabitle / düzenle), karakterin avatarı (profil, günlük, klonla, paylaş),
     * diğer mesajlar (hızlı tepki). Basılı tutup bırakınca normal dokunuş menüsü açılmaz */
    let lpT = null, lpXY = null, lpFired = false;
    box.addEventListener('pointerdown', e => {
      const el = e.target.closest('[data-id]');
      if (!el || cs.playing) return;
      lpXY = [e.clientX, e.clientY];
      lpFired = false;
      clearTimeout(lpT);
      lpT = setTimeout(() => { lpFired = true; if (navigator.vibrate) navigator.vibrate(15); longMenu(e.target, el); }, 520);
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => box.addEventListener(t, () => clearTimeout(lpT)));
    box.addEventListener('pointermove', e => { if (lpXY && Math.hypot(e.clientX - lpXY[0], e.clientY - lpXY[1]) > 10) clearTimeout(lpT); });
    box.addEventListener('contextmenu', e => { if (e.target.closest('[data-id]')) e.preventDefault(); });
    function longMenu(target, el) {
      const m = list.find(x => x.id === el.dataset.id);
      if (!m) return;
      const ch = m.from === 'her' && ctx.speaker(m);
      if (ch && ch !== GHOST && target.closest('.ava')) return charMenu(ch);
      const e = m.ev && allEvents().find(x => x.id === m.ev);
      if (e) {
        const pins = th.quickPins || [], pinned = pins.includes(e.id);
        const sh = sheet(`<div class="sheet-grip"></div><h3>${esc(evEmo(e))}${esc(e.title)}</h3>
          <button class="act" data-lm="again">🔁 Bir daha</button>
          <button class="act" data-lm="pin">📌 ${pinned ? 'Kısayoldan çıkar' : 'Kısayola sabitle'}</button>
          <button class="act" data-lm="edit">✏️ Olayı düzenle</button>`, 'light');
        sh.el.onclick = ev => {
          const b = ev.target.closest('[data-lm]');
          if (!b) return;
          sh.close();
          if (b.dataset.lm === 'again') askSubs([e], writeEvents);
          if (b.dataset.lm === 'pin') { th.quickPins = pinned ? pins.filter(x => x !== e.id) : [e.id, ...pins].slice(0, 8); save(); drawQuick(); notify(pinned ? 'Kısayoldan çıkarıldı' : '📌 Kısayola sabitlendi', '⚡'); }
          if (b.dataset.lm === 'edit') { ui.moReturn = location.hash; location.hash = `#/monia/olay/${encodeURIComponent(e.id)}`; }
        };
        return;
      }
      if (m.from === 'sys' || m.scene) return;
      // hızlı tepki: baloncuğun üstünde küçük bir şerit
      document.querySelectorAll('.lp-react').forEach(x => x.remove());
      const r = el.getBoundingClientRect(), bar = document.createElement('div');
      bar.className = 'lp-react';
      bar.innerHTML = REACTIONS.map(x => `<button type="button" data-r="${x}" class="${m.react === x ? 'on' : ''}">${x}</button>`).join('');
      bar.style.top = `${Math.max(8, r.top - 52)}px`;
      bar.style.left = `${Math.max(8, Math.min(window.innerWidth - 290, m.from === 'me' ? r.right - 280 : r.left + 40))}px`;
      document.body.appendChild(bar);
      const off = ev => { if (!bar.contains(ev.target)) { bar.remove(); document.removeEventListener('pointerdown', off, true); } };
      setTimeout(() => document.addEventListener('pointerdown', off, true), 0);
      bar.onclick = ev => {
        const b = ev.target.closest('[data-r]');
        if (!b) return;
        if (m.react === b.dataset.r) delete m.react; else m.react = b.dataset.r;
        bar.remove();
        save(); draw(m.id);
      };
    }
    // Mesaja dokununca: tepki, cevap ver, düzenle, konuşanı değiştir, araya ekle, taşı, sil
    box.onclick = e => {
      if (lpFired) { lpFired = false; return; }
      if (cs.playing) return;
      if (e.target.closest('[data-stnote]')) { if (!statsOn()) { statsOn(true); $('#statBtn').classList.add('on'); } drawStats(); const sc = $('#stCard'); if (sc) { sc.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); sc.classList.remove('st-flash'); void sc.offsetWidth; sc.classList.add('st-flash'); } return; }
      const q = e.target.closest('[data-q]');
      if (q) {
        let o = box.querySelector(`[data-id="${q.dataset.q}"]`);
        if (!o && list.some(x => x.id === q.dataset.q)) { drawMessages(ctx, cs, q.dataset.q); o = box.querySelector(`[data-id="${q.dataset.q}"]`); }
        if (o) { o.scrollIntoView({ block: 'center', behavior: 'smooth' }); o.classList.add('flash'); setTimeout(() => o.classList.remove('flash'), 1200); }
        return;
      }
      const el = e.target.closest('[data-id]');
      if (!el) return;
      const m = list.find(x => x.id === el.dataset.id);
      const i = list.indexOf(m);
      const photo = m.type === 'photo';
      // Efekt rozetine dokununca efekt yeniden oynar; görünmez mürekkep ilk dokunuşta açılır
      if (e.target.closest('.fx-tag')) { playFx(el, fxOf(m)); return; }
      if (el.classList.contains('fx-ink') && !el.classList.contains('shown')) { el.classList.add('shown'); return; }
      const fxNow = fxOf(m), fxDef = fxById(fxNow);
      const flipLabel = group ? '👤 Konuşanı değiştir' : `🔁 ${m.from === 'me' ? `${esc(c.name)} yazsın` : 'Ben yazayım'}`;
      const sh = sheet(`
        <div class="sheet-grip"></div>
        <div class="row-act-head msg-prev">${photo ? `<img class="prev-img" src="${esc(m.src)}" alt="">` : ''}${m.from !== 'sys' && group ? `<b>${esc(nameOf(m))}:</b> ` : ''}${esc(m.text)}</div>
        ${m.from !== 'sys' ? `<div class="react-row">${REACTIONS.map(r => `<button type="button" data-react="${r}" class="${m.react === r ? 'on' : ''}">${r}</button>`).join('')}</div>` : ''}
        ${m.from !== 'sys' ? '<button class="act" data-act="reply">↩️ Cevap ver</button>' : ''}
        ${photo ? '<button class="act" data-act="zoom">🔍 Fotoğrafı büyüt</button>' : ''}
        ${m.from !== 'sys' ? `<button class="act" data-act="fx">✨ Efekt${fxDef ? `: ${fxDef.icon} ${esc(fxDef.label)}${m.effect ? '' : ' <small>(anahtar kelime)</small>'}` : ''}</button>` : ''}
        ${fxDef ? '<button class="act" data-act="fxplay">▶️ Efekti oynat</button>' : ''}
        ${m.scene ? '<button class="act" data-act="sc-pick">📍 Mekanı değiştir</button><button class="act" data-act="sc-roll">🎲 Başka bir yer</button>' : ''}
        <button class="act" data-act="edit">✏️ ${photo ? 'Açıklamayı düzenle' : m.scene ? 'İpucunu düzenle' : 'Düzenle'}</button>
        ${m.from !== 'sys' && editOn() ? `<button class="act" data-act="flip">${flipLabel}</button>` : ''}
        <button class="act" data-act="insert">➕ Üstüne mesaj ekle</button>
        ${i > 0 ? '<button class="act" data-act="up">⬆️ Yukarı taşı</button>' : ''}
        ${i < list.length - 1 ? '<button class="act" data-act="down">⬇️ Aşağı taşı</button>' : ''}
        <button class="act danger" data-act="del">🗑️ Sil <small>(↶ ile geri alınabilir)</small></button>`, 'light');
      sh.el.onclick = ev => {
        const rb = ev.target.closest('[data-react]');
        if (rb) {
          sh.close();
          snap('Tepki');
          if (m.react === rb.dataset.react) delete m.react; else m.react = rb.dataset.react;
          save();
          draw(m.id);
          return;
        }
        const b = ev.target.closest('[data-act]');
        if (!b) return;
        sh.close();
        const a = b.dataset.act;
        if (a === 'zoom') { lightbox([m.src]); return; }
        if (a === 'sc-pick') { placeSheet(m); return; }
        if (a === 'sc-roll') {
          snap('Mekan değişti');
          const n = sceneMsg(pickPlace(m.scene.place));
          m.text = n.text; m.scene = n.scene;
        }
        if (a === 'fxplay') { playFx(box.querySelector(`[data-id="${m.id}"]`), fxNow); return; }
        if (a === 'fx') {
          fxSheet(m.effect || null, { title: 'Mesaj efekti', auto: true }, v => {
            snap('Efekt');
            if (v === 'auto') delete m.effect; else m.effect = v;
            save();
            draw(m.id);
            playFx(box.querySelector(`[data-id="${m.id}"]`), fxOf(m));
          });
          return;
        }
        if (a === 'reply') {
          cs.reply = m.id;
          if (cs.mode && cs.mode.type === 'edit') { cs.mode = null; input.value = ''; drawMode(); }
          // Kendi mesajına cevap yazmasın: sıradaki kişiye geç
          const mk = m.from === 'me' ? 'me' : (group ? m.who : c.id);
          if (turns() && keyOf() === mk) setSide(nextKey(mk));
          drawReply(); input.focus();
          return;
        }
        if (a === 'edit') {
          cs.mode = { type: 'edit', id: m.id };
          cs.reply = null; drawReply();
          if (m.from === 'sys') cs.before = cs.side === 'sys' ? cs.before : keyOf();
          setSide(m.from === 'sys' ? 'sys' : m.from === 'me' ? 'me' : (group ? m.who : c.id));
          input.value = m.text;
          drawMode(); draw(m.id); input.focus();
          return;
        }
        if (a === 'insert') {
          if (cs.mode && cs.mode.type === 'edit') input.value = '';
          cs.mode = { type: 'insert', id: m.id };
          drawMode(); draw(m.id); input.focus();
          return;
        }
        if (a === 'flip') {
          if (group) { speakerSheet(m); return; }
          snap('Konuşan değişti');
          m.from = m.from === 'me' ? 'her' : 'me';
        }
        if (a === 'up' || a === 'down') {
          snap('Mesaj taşındı');
          const j = a === 'up' ? i - 1 : i + 1;
          const ts = list[i].ts;
          list[i].ts = list[j].ts;
          list[j].ts = ts;
          [list[i], list[j]] = [list[j], list[i]];
        }
        if (a === 'del') {
          snap('Mesaj silindi');
          list.splice(i, 1);
          if (cs.mode && cs.mode.id === m.id) { cs.mode = null; input.value = ''; drawMode(); }
          if (cs.reply === m.id) cs.reply = null;
          drawReply();
        }
        save();
        drawComposer();
        draw(a === 'del' ? null : m.id);
        refreshList();
      };
    };

    function clearAll() {
      if (!list.length || !confirm('Bu sohbetteki tüm mesajlar silinsin mi? (↶ ile geri alınabilir)')) return;
      snap('Sohbet temizlendi');
      list.splice(0, list.length);
      cs.mode = null; cs.reply = null;
      save(); drawMode(); drawReply(); drawComposer(); draw(); refreshList();
    }

    function toggleMenu() {
      const old = $('.menu');
      if (old) { old.remove(); return; }
      const menu = document.createElement('div');
      menu.className = 'menu';
      const pinKey = group ? th.id : c.id;
      menu.innerHTML = (group
        ? '<button data-a="group">👥 Grubu düzenle</button>'
        : `<button data-a="profile">👤 Profili gör</button>
          <button data-a="threads">🗂️ ${esc(c.name)} ile sohbetler</button>
          <button data-a="new">➕ Yeni sohbet</button>
          <button data-a="rename">✏️ Sohbetin adını değiştir</button>
          <button data-a="job">💼 İş için: ${th.job ? esc(gigOf(th.job.id).name) : 'kapalı'}</button>`) + `
        <button data-a="autoadd">🪄 Otomatik ekler: </button>
        <button data-a="meadd">🗣️ Olay mesajlarım: ${th.meAdd ? 'açık' : 'kapalı'}</button>
        <button data-a="hugmode">🤗 Sarılma modu: ${th.hugMode ? 'açık' : 'kapalı'}</button>
        <button data-a="dhmode">🫂 Derin mesajlar: ${th.dhOn ? 'açık' : 'kapalı'}</button>
        <button data-a="bot">🤖 Bot modu: </button>
        <button data-a="hero">🖼️ Büyük fotoğrafı </button>
        <button data-a="search">🔍 Sohbette ara</button>
        <button data-a="keywords">🔑 Anahtar kelimeler</button>
        ${stack.length && editOn() ? `<button data-a="undo">↶ Geri al · ${esc(stack[stack.length - 1].label)}</button>` : ''}
        <button data-a="pin">📌 ${isPinned(pinKey) ? 'Sabitlemeyi kaldır' : 'En üste sabitle'}</button>
        <button data-a="play">▶️ Sohbeti oynat</button>
        <button data-a="copy">📋 Metin olarak kopyala</button>
        <button data-a="clear" class="danger">🧹 Mesajları temizle</button>
        <button data-a="delete" class="danger">🗑️ ${group ? 'Grubu sil' : 'Sohbeti sil'}</button>`;
      $('.chat').appendChild(menu);
      menu.onclick = e => {
        const b = e.target.closest('button');
        const a = b && b.dataset.a;
        if (a === 'profile') location.hash = `#/p/${c.id}`;
        if (a === 'group') groupSheet(th);
        if (a === 'threads') threadSheet();
        if (a === 'new') createThread(c);
        if (a === 'rename') renameThread(th, render);
        // 💼 iş: açıksa çubuktaki döküm (bitir / bırak), değilse iş seç → bu sohbet işe bağlanır
        if (a === 'job') { if (th.job) $('#jobBar').click(); else gigSheet(c, g => { gigStart(th, c, g); render(); }); }
        if (a === 'search') openSearch();
        if (a === 'hero') $('#heroBtn').click();
        if (a === 'autoadd') {
          th.autoAdd = !th.autoAdd;
          save();
          if (th.autoAdd) notify('Otomatik ekler açık: karakter mesajlarına kelimeye göre ek yapılır', '🪄');
          drawComposer();
        }
        if (a === 'meadd') {
          th.meAdd = !th.meAdd;
          save();
          notify(th.meAdd ? 'Olay mesajlarım açık: olay tetikleyince senin ağzından mesaj yazılır' : 'Olay mesajlarım kapalı', '🗣️');
        }
        if (a === 'dhmode') {
          th.dhOn = !th.dhOn;
          save();
          notify(th.dhOn ? 'Derin mesajlar açık: olaylarda senin ve onun mesajlarının bir kısmı 🫂 DeepHugging kalıplarından' : 'Derin mesajlar kapalı', '🫂');
        }
        if (a === 'hugmode') {
          th.hugMode = !th.hugMode;
          save();
          notify(th.hugMode ? 'Sarılma modu açık: olay tetikleyince yalnızca sarılma mesajları yazılır' : 'Sarılma modu kapalı', '🤗');
        }
        if (a === 'bot') {
          th.bot = !th.bot;
          save();
          if (th.bot) { setSide('me'); notify(`Bot modu açık: sen yaz, ${group ? 'üyeler' : c.name.split(' ')[0]} kurallardan cevap versin`, '🤖'); }
          else clearTimeout(botTimer);
          drawComposer();
        }
        if (a === 'keywords') keywordSheet({ chars: group ? th.members : [c.id], list, speakerId: sidOf, onChange: () => draw() });
        if (a === 'undo') undo();
        if (a === 'pin') togglePin(pinKey);
        if (a === 'play') play();
        if (a === 'copy') copyText(`${group ? th.title : `${c.name} · ${th.title}`}\n\n` + list.map(m => m.from === 'sys' ? `[${m.text}]` : `${nameOf(m)}: ${m.type === 'photo' ? '[📷 Fotoğraf] ' : m.tph ? `[📸 Fotoğraf: ${m.tph.d}] ` : ''}${m.text}`).join('\n'));
        if (a === 'clear') clearAll();
        if (a === 'delete' && deleteThread(th)) location.hash = group ? (th.gsrc === 'city' || th.duo || th.husb ? '#/sehir' : `#/${th.gsrc || 'tinder'}/x-mesaj`) : `#/p/${c.id}`;
        menu.remove();
      };
      setTimeout(() => document.addEventListener('click', function off() { menu.remove(); document.removeEventListener('click', off); }), 0);
    }

    /* Oynat: sohbet baştan, karakter "yazıyor…" diye tek tek gelir. Ekrana dokunmak hızlandırır. */
    function play() {
      if (!list.length) { notify('Oynatmak için önce birkaç mesaj yaz', '▶️'); return; }
      clearTimeout(botTimer);
      if (!$('#searchBar').hidden) closeSearch();
      const all = list.slice();
      cs.playing = true;
      cs.mode = null;
      cs.reply = null;
      drawMode();
      drawReply();
      drawUndo();
      let i = 0, speed = 1, typingEl = null;
      const dock = ['#composer', '#chatTools', '#sideHint', '#spkRow', '#tgtRow'].map(s => $(s)).filter(Boolean);
      $('#emojiPanel').hidden = true;
      dock.forEach(el => { el.hidden = true; });
      $('#playBar').hidden = false;
      $('#playSpeed').textContent = '1x';
      box.innerHTML = '';

      const reveal = () => {
        clearTimeout(playTimer);
        if (typingEl) { typingEl.remove(); typingEl = null; }
        box.insertAdjacentHTML('beforeend', itemHtml(ctx, all[i], all[i - 1]));
        if (group && all[i].from === 'her') drawHero(all[i].who);
        playFx(box.querySelector(`[data-id="${all[i].id}"]`), fxOf(all[i]));
        playEmojiFx(box.querySelector(`[data-id="${all[i].id}"]`));
        i++;
        setStatus(`${i} / ${all.length}`);
        box.scrollTop = box.scrollHeight;
        playTimer = setTimeout(next, 650 / speed);
      };
      const next = () => {
        if (i >= all.length) return stop();
        const m = all[i];
        if (m.from === 'her' && !typingEl) {
          const ch = speaker(m);
          box.insertAdjacentHTML('beforeend', `<div class="msg her" id="typingRow">${avatar(ch, 36)}<div class="bubble"><span class="typing-dots"><i></i><i></i><i></i></span></div></div>`);
          typingEl = $('#typingRow');
          setStatus(group ? `${ch.name} yazıyor…` : 'yazıyor…', 'typing');
          box.scrollTop = box.scrollHeight;
          playTimer = setTimeout(reveal, Math.min(2600, 600 + (m.type === 'photo' ? 40 : m.text.length * 40)) / speed);
        } else playTimer = setTimeout(reveal, (m.from === 'me' ? 500 : 300) / speed);
      };
      function stop() {
        clearTimeout(playTimer);
        cs.playing = false;
        dock.forEach(el => { el.hidden = false; });
        $('#emojiPanel').hidden = !cs.emojiOpen;
        $('#playBar').hidden = true;
        drawComposer();
        draw();
        drawUndo();
        drawHero();
      }
      box.onpointerdown = () => { if (cs.playing && i < all.length) reveal(); };
      $('#playStop').onclick = stop;
      $('#playSpeed').onclick = () => { speed = speed === 1 ? 2 : speed === 2 ? 4 : 1; $('#playSpeed').textContent = speed + 'x'; };
      playTimer = setTimeout(next, 500);
    }

    /* ---------- 👭 İkili sohbet: iki kız kendi arasında (sen izlersin; 🎬 olay önerir, 🙋 katılırsın) ----------
     * Konuşan cümlesi DUO_SAY (sohbet / flört) ya da ME_EV_LINES (olay); öbürü bot kurallarından cevap verir (olayda =evt =lezbiyen, lesForce) */
    const duoWatch = () => (th.duo || th.husb) && !th.duoIn;
    /* 💍 karı-koca sohbetinde bir tur: konu (th.hbNext önerilen ya da duruma göre) → kocanın sözü, karısının cevabı (kişilik eki).
     * 🐍 yalan: 🕵️ Şüphe +6 (seninle son sohbetten beri seviştiyse +12; ⚡ 80 → yakalandı) · 🐂 hotwife: seninle seviştiyse rapor */
    function husbTurn() {
      const pr = duoPair();
      if (!pr) return [];
      const [w, h] = pr, wN = w.name.split(' ')[0], hot = !!(w.fields || {}).hotwife;
      // 🌙 gece sürüyorsa sıradaki olay kartı
      if (th.hbNight) return husbNightStep(w, h);
      const fr = knowsOf(w)[0], fresh = w.sexAt && w.sexAt > (th.hbSeen || 0), duoF = Object.keys(w.duoAt || {}).find(id => byId(id));
      const alb = (w.album || []).filter(Boolean);
      let k = th.hbNext || '';
      th.hbNext = '';
      // 💜 görünür yeni iz: kocası bir kez sorar (evli → 🕵️ Şüphe, 🐂 hotwife → görmek ister)
      const vis = marksVis(w), newIz = vis.length && Math.max(...vis.map(m => m.at)) > (w.hbIzAt != null ? w.hbIzAt : -1);
      if (!k && newIz && Math.random() < .6) k = hot ? 'hwiz' : 'iz';
      if (k === 'iz' || k === 'hwiz') w.hbIzAt = vis.length ? Math.max(...vis.map(m => m.at)) : w.life || 0;
      if (!k) {
        const r0 = Math.random();
        if (fresh) k = hot ? 'hwrapor' : 'yalan';
        else if (duoAdult(w) && r0 < .15) k = 'gece';
        else if (alb.length && r0 < .3) k = hot && Math.random() < .5 ? 'hwfoto' : 'foto';
        else if (r0 < .45 && hbOz(w).length) k = 'oz';
        else {
          const r = Math.random();
          k = duoF && r < .12 ? 'kiz' : hot ? (r < .4 ? 'hw' : r < .7 ? 'gun' : 'ask') : (r < .2 ? 'yalan' : r < .65 ? 'gun' : 'ask');
        }
      }
      if (k === 'gece' && !duoAdult(w)) k = 'ask';
      if ((k === 'foto' || k === 'hwfoto') && !alb.length) k = 'gun';
      if (fresh) th.hbSeen = w.sexAt;
      const T = (k === 'oz' && hbOz(w)) || HB_TOPICS[k] || HB_TOPICS.gun, d = (byId(duoF) || fr || { name: 'Selin' }).name.split(' ')[0];
      const fill = s => s.replace(/\{h\}/g, h.name).replace(/\{w\}/g, wN).replace(/\{sen\}/g, userName()).replace(/\{d\}/g, d);
      // kişilik / yönelim ekleri sana yazılmış, kocaya uymaz: sadece yazım tarzı (serious)
      const say = pair => { const ws = [fill(pickOne(pair[1]))]; personaParts(ws, w, true, {}); return [{ ch: h, parts: [fill(pair[0])] }, { ch: w, parts: ws }]; };
      // son 4 soru tekrar seçilmez
      const rec = th.hbRec = th.hbRec || [], fresh2 = T.filter(p => !rec.includes(p[0])), pair = pickOne(fresh2.length ? fresh2 : T);
      rec.push(pair[0]); if (rec.length > 4) rec.shift();
      // 📸 fotoğraf: karısı albümünden bir fotoğraf atar (son 3'ü tekrar etmez), kocası cevap verir
      if (k === 'foto' || k === 'hwfoto') {
        const pr3 = th.hbPh = th.hbPh || [], src = pickOne(alb.filter(s => !pr3.includes(s)).length ? alb.filter(s => !pr3.includes(s)) : alb);
        pr3.push(src); if (pr3.length > 3) pr3.shift();
        return [{ ch: w, parts: [fill(pickOne(pair[1]))], photo: src }, { ch: h, parts: [fill(pickOne(HB_PHOTO_R[hot ? 'hot' : 'married']))] }];
      }
      const out = say(pair);
      // 🌙 yatağa: mekan kartı + gece planı (ön sevişme → iki pozisyon → kocanın boşalması), sonraki turlarda olay kartlarıyla
      if (k === 'gece') { th.hbNight = { plan: husbPlan(w) }; th.duoZ = {}; th.duoCame = []; duoPlace(pr, 'yatak'); }
      if (k === 'yalan' && !hot) {
        const r = applyOutcome({ text: '', effects: [{ p: 'p:suphe', d: fresh ? 12 : 6 }] }, [w.id]);
        w.hbNews = { k: 'suphe', ts: Date.now() };
        if (r.fired.length) {
          w.hbNews = { k: 'yakalandi', ts: Date.now() };
          out.push({ sys: `🕵️ ${h.name} şüpheleniyor: Şüphe ≥ 80` }, ...say(pickOne(HB_TOPICS.yakalandi)));
        }
      }
      if (k === 'iz' && !hot) {
        const r = applyOutcome({ text: '', effects: [{ p: 'p:suphe', d: Math.min(24, 8 * Math.max(1, vis.length)) }] }, [w.id]);
        w.hbNews = { k: 'iz', ts: Date.now() };
        if (r.fired.length) {
          w.hbNews = { k: 'yakalandi', ts: Date.now() };
          out.push({ sys: `🕵️ ${h.name} şüpheleniyor: Şüphe ≥ 80` }, ...say(pickOne(HB_TOPICS.yakalandi)));
        }
      }
      if (k === 'hwiz') w.hbNews = { k: 'hwiz', ts: Date.now() };
      if (k === 'hwrapor' || (k === 'hw' && Math.random() < .5)) w.hbNews = { k: 'hw', ts: Date.now() };
      // 🪝 kanca: sıradan konuşmada (gün / aşk / hotwife) kelime yakalanırsa kocası sorar; evet → 🌙 gece, planın başında o olay
      if (['gun', 'ask', 'hw'].includes(k) && out.length === 2) out.push(...husbHook(pr, out));
      return out;
    }
    // 💍 kanca (%40, 3 tur bekleme, 18+): karısı %70 evet (reddedilen kelime bu sohbette bir daha sorulmaz); mekan gecenin ilk adımında
    function husbHook(pr, out) {
      const [w, h] = pr, wN = w.name.split(' ')[0];
      if ((th.hbHookAt || 0) > 0) { th.hbHookAt--; return []; }
      if (Math.random() >= .4 || !duoAdult(w)) return [];
      const f = hookFind(out.map(x => (x.parts || []).join(' ')).join(' '));
      if (!f) return [];
      const ok = Math.random() < .7, hk = { ...f.h };
      th.hbHookAt = 3; hookMark(f.h.k, ok);
      const res = [{ ch: h, parts: [pickOne(f.h.hq || f.h.q).replace(/\{o\}/g, wN)] }, { ch: w, parts: [pickOne(DUO_HOOK_YN[ok ? 'yes' : 'no']).replace(/\{o\}/g, h.name)] }];
      if (!ok) return res;
      th.hbNight = { plan: husbPlan(w, hk), pl: ['yatak', 'salon', 'banyo'].includes(f.h.pl) ? f.h.pl : 'yatak' }; th.duoZ = {}; th.duoCame = [];
      res.push({ sys: `🪝 Kanca: "${f.w}" → ${hk.e ? `${hk.e.emojis || ''} ${hk.e.title}` : '🌙 Yatağa'}` });
      return res;
    }
    /* 🌙 karı-koca gecesi: Foreplay → iki pozisyon (Forward / Backward) → Cumming; lezbiyen, fantezi, 🐂 bull, grup / üçlü, aldatma, kıyafetli olaylar
     * ve karısının 🚫 / 💔 olayları seçilmez; ❤️ sevdikleri %50 öne; kocanın cümlesi ME_EV_LINES'tan olmalı */
    function husbPlan(w, hk) {
      const all = allEvents(), BAN = ['bull', 'üçlü', 'grup', 'aldatma', 'lezbiyen'];
      // 🤰 hamilelik olayları sadece hamileyken (hafta kapısı), 💦 Cum eşikli (gür) olaylar senin değerine bakar: hiç seçilmez
      const pw = pregWeek(w) || ((w.fields || {}).hamile ? 1 : 0), pregOk = e => !isPregEv(e) || (pw && pw >= ((e.weeks || [1])[0]) && pw <= ((e.weeks || [1, 40])[1]));
      const ok = e => !isFant(e) && !(e.tags || []).some(t => BAN.includes(lowTag(t))) && !(e.wear || []).length && cumMin(e) == null && pregOk(e)
        && ![...(w.denies || []), ...(w.dislikes || [])].includes(e.id) && ((Stories.ME_EV_LINES || {})[e.title] || []).length;
      const of = l => all.filter(e => lowTag(catOfEv(e).label) === l && ok(e));
      const fav = xs => { const f = xs.filter(e => (w.likes || []).includes(e.id)); return pickOne(f.length && Math.random() < .5 ? f : xs); };
      const pos = [...of('forward'), ...of('backward')];
      // 🪝 kanca: kelimeye uyan ön sevişme (yoksa pozisyon) planın başına; hk.e = seçilen olay
      const hfp = hk && of('foreplay').filter(e => hookEvOk(hk, e)), hpos = hk && !(hfp || []).length && pos.filter(e => hookEvOk(hk, e));
      const fp0 = hfp && hfp.length ? fav(hfp) : fav(of('foreplay')), p1 = hpos && hpos.length ? fav(hpos) : fav(pos), p2 = fav(pos.filter(e => e !== p1));
      if (hk) hk.e = hfp && hfp.length ? fp0 : hpos && hpos.length ? p1 : null;
      // 💦 boşalma: %65 vajinal (🎲 sonucuna göre hamile kalabilir: doğurganlık + döngü, korunma şartları)
      const cum = of('cumming'), vag = cum.filter(e => (e.tags || []).some(t => lowTag(t) === 'vajinal'));
      return [fp0, p1, p2, fav(vag.length && Math.random() < .65 ? vag : cum)].filter(Boolean).map(e => e.id);
    }
    // 🌙 gecenin bir adımı: (gerekirse 👗 soyunma) → 📜 olay kartı (koca → karısı, 🎲 sonuç ve ⚡ zincir ona) → kocanın cümlesi, karısının cevabı
    function husbNightStep(w, h) {
      const n = th.hbNight, id = n.plan.shift(), e = id && allEvents().find(x => x.id === id), wN = w.name.split(' ')[0], out = [];
      if (n.pl) { duoPlace([w, h], n.pl); n.pl = ''; }
      const fill = s => s.replace(/\{h\}/g, h.name).replace(/\{w\}/g, wN);
      if (!e) {
        th.hbNight = null;
        return [{ ch: w, parts: [fill(pickOne(HB_AFTER.w))] }, { ch: h, parts: [fill(pickOne(HB_AFTER.h))] }];
      }
      const cl = lowTag(catOfEv(e).label), stk = cl === 'foreplay' ? 'fp' : cl === 'cumming' ? 'fin' : 'sex';
      if (stk !== 'fp') out.push(...duoUndress([w, h]));
      const was = !!(w.fields || {}).hamile;
      duoEvent(e, h, w, stk);
      // 🤰 bu olayın sonucuyla hamile kaldıysa: not + bebeğin babası kocası (c.babyBy) + sana anlatır (husbTell)
      if (!was && (w.fields || {}).hamile) {
        w.babyBy = 'hb';
        w.hbNews = { k: 'hamile', ts: Date.now() };
        list.push({ id: Store.uid(), from: 'sys', ts: nowTs() + 1, text: `🤰 ${wN} hamile kaldı · 💍 ${h.name}'in bebeği` });
      }
      const ml = (Stories.ME_EV_LINES || {})[e.title] || [];
      const hL = ml.length ? pickOne(ml).replace(/\{o\}/g, wN).replace(/\{\w+\}/g, '').replace(/\s{2,}/g, ' ').trim() : '';
      const ps = duoAnswer(`evt ${(e.tags || []).join(' ')} ${catOfEv(e).label || ''} ${e.title}`, w, h.name, true, true).filter(p => !hL || BOT.norm(p).trim() !== BOT.norm(hL).trim());
      if (ps.length) personaParts(ps, w, true, {});
      if (hL) out.push({ ch: h, parts: [hL] });
      if (ps.length) out.push({ ch: w, parts: ps });
      return out;
    }
    const duoPair = () => { const ms = members().filter(k => k && k !== GHOST); return ms.length === 2 ? ms : null; };
    const duoStage = () => DUO_ST[th.duoS || 0] || DUO_ST[0];
    // 👗 kıyafetli olay: ikisinin de üstünde o parça olmalı (wearBlock; kıyafeti tanımsız kızda hep açık)
    const duoEvOk = (e, a, b, auto) => e && isLesEv(e) && !(auto && (e.wear || []).length && (wearBlock(a, e) || wearBlock(b, e))) && [a, b].every(k => !(k.denies || []).includes(e.id));
    const evByTitle = t => t && allEvents().find(x => lowTag(x.title) === lowTag(t));
    // 👗 alt tarafı hâlâ giyili mi (çıplak sürtünme / bitişten önce soyunma kartı gelir)
    const duoDressed = ch => { const u = (th.undress || {})[ch.id] || {}, o = outfitOf(ch); return outfitItems(ch).length > 0 && UNDRESS_CMD.tanga.some(s => clItem(o[s]) && !slotOff(u, s)); };
    // 👗 soyunma kartı: ikisi de giyiliyse Undress Each Other, biri giyiliyse Undress Her (öbürü soyar); cümlesi soyulan kızdan
    function duoUndress(pr) {
      const dr = pr.filter(duoDressed);
      if (!dr.length) return [];
      const both = dr.length === 2, e = evByTitle(both ? 'Undress Each Other' : 'Undress Her') || evByTitle('Get Naked');
      if (!e) return [];
      const b = both ? pickOne(pr) : dr[0], a = pr.find(k => k !== b);
      duoEvent(e, a, b, 'x');
      return (both ? [b, a] : [b]).map(k => ({ ch: k, parts: [dressDo(k, 'soyben')].filter(Boolean) })).filter(x => x.parts.length);
    }
    // 🎬 sahne: açılış (ön sevişme) → adımlar (free: need kadar karışık, seq: hepsi sırayla) → bitiş; olaylar yoksa / 🚫 / kıyafet tutmuyorsa seçilmez
    function duoScenePick(a, b) {
      const ids = ((Stories.SCENE_CATS || []).find(x => x.id === 'lezbiyen') || {}).ids || [];
      const ok = t => { const e = evByTitle(t); return !!e && [a, b].every(k => !(k.denies || []).includes(e.id)) && (!(e.wear || []).length || (!wearBlock(a, e) && !wearBlock(b, e))); };
      // açılışı bitiş / After olan sahne (Lekeler) ön sevişmede açılmaz
      const early = t => !['lesbian finish', 'lesbian after'].includes(lowTag(catOfEv(evByTitle(t) || {}).label));
      const sc = pickOne((Stories.SCENES || []).filter(s => ids.includes(s.id) && ok(s.open) && early(s.open) && (s.steps || []).filter(ok).length >= (s.mode === 'free' ? s.need || 1 : (s.steps || []).length) && (!s.fin || ok(s.fin))));
      if (!sc) return null;
      const st = (sc.steps || []).filter(ok);
      return { id: sc.id, open: sc.open, steps: sc.mode === 'free' ? st.sort(() => Math.random() - .5).slice(0, sc.need || 2) : st, fin: sc.fin || '' };
    }
    function duoSceneEnd(pr) {
      const s = (Stories.SCENES || []).find(x => x.id === (th.duoSc || {}).id);
      th.duoSc = null;
      if (!s) return;
      const fx = (s.fx || []).map(([l, d]) => { const p = allParams().find(x => x.who !== 'me' && lowTag(x.label) === l); return p && { p: 'p:' + p.id, d }; }).filter(Boolean);
      if (fx.length) applyOutcome({ text: '', effects: fx }, pr.map(k => k.id));
      duoPush(null, `🎬 ${s.icon} ${s.name} tamamlandı · ${s.end || ''}`.trim());
    }
    // 📍 mekan kartı (sohbetteki mekan kartıyla aynı: from sys + scene)
    function duoPlace(pr, pid) {
      const row = DUO_PLACES.find(x => x[0] === pid) || pickOne(DUO_PLACES.slice(0, 4)), p = allPlaces().find(x => x.id === row[0]) || { icon: '📍', name: 'Bir yerde' };
      const [a, b] = Math.random() < .5 ? pr : [pr[1], pr[0]], hint = pickOne(row[1]).replace(/\{a\}/g, a.name.split(' ')[0]).replace(/\{b\}/g, b.name.split(' ')[0]);
      th.duoPlace = row[0];
      const d = new Date();
      list.push({ id: Store.uid(), from: 'sys', ts: nowTs() + 1, text: `🕰️ ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')} · ${hint}`, scene: { place: row[0], icon: p.icon, name: p.name, hint } });
    }
    // 💥 Mode kartı (sevişme başlarken %50): Gentle / Passionate çoğunlukla, bazen Assertive / Rough; 🚫 izin vermediği atlanır
    function duoMode(a, b) {
      const ts = Math.random() < .65 ? ['Gentle', 'Passionate'] : ['Assertive', 'Rough'], e = pickOne(ts.map(evByTitle).filter(x => x && [a, b].every(k => !(k.denies || []).includes(x.id))));
      if (e) duoEvent(e, a, b, 'x');
    }
    /* 🥴 çiftin Zevk'i th.duoZ[id] (0–100; 80+ → bitiş) · 💦 orgazm th.duoO[id] · bu turda gelenler th.duoCame · bitişi alan th.duoRecv.
     * Olay normal sohbetteki gibi: 📜 kart (a → b), 🎲 sonuç (b), ⚡ olunca etkileri (b), ↪ / ⚡ zincir (en fazla MAX_CHAIN). Olaydaki 🙋 senin
     * parametrelerin (Zevk…) sana değil çifte: Zevk artışı alana tam, yapana yarı (yoksa aşamaya göre: ön sevişme 8, sevişme 14) */
    const DUO_GAIN = { fp: 8, sex: 14 };
    function duoCome(ch) {
      const o = th.duoO = th.duoO || {}, z = th.duoZ = th.duoZ || {}, cm = th.duoCame = th.duoCame || [];
      o[ch.id] = (o[ch.id] || 0) + 1; z[ch.id] = 0;
      if (!cm.includes(ch.id)) cm.push(ch.id);
    }
    function duoEvent(e, a, b, stk, root, why, depth = 0) {
      const sc = { chars: [b.id] }, live = evLive(e), ev = scEventOut(live, sc), ctx = condCtx([b.id]), ps = evParams();
      const pOf = f => ps.find(x => x.id === f.p), mine = f => { const p = pOf(f); return !!p && isMine(p); };
      const zOf = effs => (effs || []).filter(mine).reduce((s, f) => s + (lowTag(String(pOf(f).name || '')).trim() === 'zevk' && +f.d > 0 ? +f.d : 0), 0);
      const ts = nowTs() + 1, mid = Store.uid(), aN = a.name.split(' ')[0], bN = b.name.split(' ')[0];
      accWear(b, e);
      const evc = { title: live.title, emojis: live.emojis || '', color: ev.color || '', level: ev.level || '', tg: `${th.husb ? '💍' : '👩‍❤️‍👩'} ${aN} → ${bN}`, ...(root && why ? { why } : {}) };
      list.push({ id: mid, from: 'her', who: a.id, text: evText(live, sc, true), ts, ev: e.id, evc, ...(root ? { chain: root } : {}) });
      markDone(e.id);
      const chain = [];
      let gain = 0;
      const res = resolveOutcome(ev.outcomes, ctx);
      spendConds(ev.outcomes, ctx);
      if (res && res.blocked) list.push({ id: Store.uid(), from: 'her', who: b.id, text: res.blocked.text || '🎲 Sonuç', oc: { pct: res.blocked.pct, blocked: res.blocked.why, ev: live.title }, ts: ts + 1 });
      else if (res) {
        const out = res.out, r = applyOutcome({ ...out, effects: (out.effects || []).filter(f => !mine(f)) }, [b.id]);
        gain += zOf(out.effects);
        if (r.text || r.changes.length || r.fired.length || res.fallback) list.push({ id: Store.uid(), from: 'her', who: b.id, text: r.text || '🎲 Sonuç',
          oc: { pct: out.pct, changes: r.changes, fired: r.fired.map(f => f.text), ev: live.title, ...(out.fert != null ? { fert: out.fert } : {}), ...(res.fallback ? { fallback: res.fallback } : {}) }, ts: ts + 1 });
        const nx = out.next && allEvents().find(x => x.id === out.next);
        if (nx) chain.push([nx, 'next', b]);
        r.fired.forEach(f => chain.push([f.ev, f.text, b]));
      }
      if ((ev.onEffects || []).length) {
        gain += zOf(ev.onEffects);
        const r2 = applyOutcome({ text: '', effects: ev.onEffects.filter(f => !mine(f)) }, [b.id]);
        if (r2.changes.length) evc.changes = r2.changes;
        r2.fired.forEach(f => chain.push([f.ev, f.text, b]));
      }
      // 💗 yapanın da Uyarılma'sı +4 (eşiği geçerse onun ⚡ olayı, ör. Orgazm, ona olur)
      const up = !depth && stk !== 'af' && allParams().find(x => x.who !== 'me' && lowTag(x.label) === 'uyarılma');
      if (up) {
        const r5 = applyOutcome({ text: '', effects: [{ p: 'p:' + up.id, d: 4 }] }, [a.id]);
        if (r5.changes.length) evc.changes = [...(evc.changes || []), ...r5.changes];
        r5.fired.forEach(f => chain.push([f.ev, f.text, a]));
      }
      // 🥴 Zevk ve 💦 orgazm: bitişte alan gelir ("Together / Birlikte" ikisi de); ⚡ Orgazm olayı da sayılır (bu turda gelmediyse)
      // ⏱️ her kızın Dayanıklılık'ı ve 💥 son Mode (modeTitleNow) Zevk hızını değiştirir
      const z = th.duoZ = th.duoZ || {}, g = gain || DUO_GAIN[stk] || 0, mm = modeMulOf(modeTitleNow());
      if (g) {
        z[b.id] = Math.min(100, (z[b.id] || 0) + Math.max(1, Math.round(g * stamMulOf(b) * mm)));
        z[a.id] = Math.min(100, (z[a.id] || 0) + Math.max(1, Math.round(g / 2 * stamMulOf(a) * mm)));
      }
      const came = th.duoCame = th.duoCame || [];
      if (lowTag(catOfEv(e).label) === 'lesbian finish') { duoCome(b); if (/together|birlikte/i.test(e.title)) duoCome(a); }
      // 💍 kocanın boşalması (Cumming: yapan gelir)
      else if (lowTag(catOfEv(e).label) === 'cumming') duoCome(a);
      else if (lowTag(e.title) === 'orgazm' && !came.includes(b.id)) duoCome(b);
      if (depth < MAX_CHAIN) chain.forEach(([nx, w, rc]) => { if (nx) duoEvent(nx, rc === a ? b : a, rc, stk, root || mid, w, depth + 1); });
      return mid;
    }
    const duoPush = (ch, text, extra) => list.push({ id: Store.uid(), from: ch ? 'her' : 'sys', who: ch ? ch.id : undefined, text, ts: Math.max(Date.now(), ((list[list.length - 1] || {}).ts || 0) + 1), ...(extra || {}) });
    // cevap: kural tutarsa onun cümlesi (en fazla 2 baloncuk), yoksa yedek
    // male: 💍 kocasıyla olay (=lezbiyen olmayan =evt kuralları, erkeğe yönelik satırlar açık)
    function duoAnswer(text, b, aN, evt, male) {
      const R = Stories.BOT_RULES || { rules: [] };
      let ps = [];
      if (male) maleForce = true; else lesForce = true;
      try {
        const only = { ...R, rules: (R.rules || []).filter(r => evt ? (r.when || []).includes('=evt') && (male ? !(r.when || []).includes('=lezbiyen') : (r.when || []).includes('=lezbiyen'))
          : !/^r_(cmd|c2|c3|gc|israr|ev|pc|cm|dl|dr)_/.test(r.id) && !(r.when || []).some(t => /^=(evt|durum|sor|cevap|memleket|fant|fx\w+|sexnow|sexsonra)$/.test(t))) };
        const m = only.rules.length && BOT.best(only, text, b, !evt);
        if (m && !m.fallback) ps = BOT.reply(m.rule, { sen: aN, ben: b.name.split(' ')[0] }, botRecent(m.rule.id)).slice(0, 2).map(p => fillTraits(p.replace(/\{diger\}/g, aN), b, {}));
      } finally { lesForce = false; maleForce = false; }
      return ps;
    }
    // 🪝 kanca: metinde DUO_HOOK kelimesi (son 4 kanca ve bu sohbette reddedilenler atlanır) → { h, w: yakalanan kelime }
    function hookFind(text) {
      const low = String(text || '').toLocaleLowerCase('tr'), skip = [...(th.hookRec || []), ...(th.hookNo || [])];
      const h = pickOne(DUO_HOOK.filter(x => x.re.test(low) && !skip.includes(x.k)));
      return h ? { h, w: (low.match(h.re) || [''])[0].trim() } : null;
    }
    const hookEvOk = (h, e) => h.ev.test(`${e.title} ${e.desc || ''} ${(e.tags || []).join(' ')}`.toLocaleLowerCase('tr'));
    const hookMark = (k, ok) => { const r = th.hookRec = th.hookRec || []; r.push(k); if (r.length > 4) r.shift(); if (!ok) (th.hookNo = th.hookNo || []).push(k); };
    /* 👭 yedek cevaptan sonra (%40, 4 tur bekleme, ikisi de 18+): kelime a'nın cümlesindeyse b sorar, değilse a · evet → th.duoEv + aşama (💬 Konu aç gibi),
     * mekan th.duoHookPl ile olay turunda · Straight cevaplayan %35, flörtte %80, sohbette %60 evet · null = kanca yok */
    function duoHook(pr, a, b, lineA, lineB, st) {
      if ((th.duoHookAt || 0) > 0) { th.duoHookAt--; return null; }
      if (Math.random() >= .4 || !pr.every(duoAdult)) return null;
      const f = hookFind(`${lineA} ${lineB}`);
      if (!f) return null;
      const evs = allEvents().filter(e => duoEvOk(e, a, b, true) && ['lesbian foreplay', 'lesbian sex'].includes(lowTag(catOfEv(e).label)) && hookEvOk(f.h, e));
      if (!evs.length) return null;
      const fav = evs.filter(e => pr.some(k => (k.likes || []).includes(e.id))), e = pickOne(fav.length && Math.random() < .5 ? fav : evs);
      const inA = f.h.re.test(String(lineA).toLocaleLowerCase('tr')), ask = inA ? b : a, ans = inA ? a : b;
      const fill = (s, k) => s.replace(/\{o\}/g, k.name.split(' ')[0]);
      const ok = Math.random() < (orientOf(ans) === 'Straight' ? .35 : st.k === 'flirt' ? .8 : .6);
      th.duoHookAt = 4; hookMark(f.h.k, ok);
      const out = [{ ch: ask, parts: [fill(pickOne(f.h.q), ans)] }, { ch: ans, parts: [fill(pickOne(DUO_HOOK_YN[ok ? 'yes' : 'no']), ask)] }];
      if (!ok) return { out, ok };
      th.duoEv = e.id; th.duoS = DUO_ST.findIndex(s => s.cat === lowTag(catOfEv(e).label)); th.duoT = 0; th.duoHookPl = f.h.pl || '';
      out.push({ sys: `🪝 Kanca: "${f.w}" → ${e.emojis || ''} ${e.title}` });
      return { out, ok };
    }
    // bir tur: konuşan (a) bir şey söyler / yapar, öbürü (b) cevap verir
    function duoTurn() {
      const pr = duoPair();
      if (!pr) return [];
      let st = duoStage();
      // olay aşamasında bitişi / sırayı alan kız (th.duoRecv) alan taraf olur
      const rv = st.cat && th.duoRecv && pr.find(k => k.id === th.duoRecv);
      const [a, b] = rv ? [pr.find(k => k !== rv), rv] : Math.random() < .5 ? pr : [pr[1], pr[0]], aN = a.name.split(' ')[0], bN = b.name.split(' ')[0];
      const out = [];
      // 🔞 olay aşamasına geçiş kapısı: ikisi de 18+ (yaş girilmiş) olmalı; Straight kız ilk iki teklifte %50 geri çekilir
      if (st.cat && !th.duoEv && th.duoT === 0 && th.duoS === 2) {
        if (!pr.every(duoAdult)) { th.duoS = 0; th.duoT = 0; if (!th.duoAgeNote) { th.duoAgeNote = 1; out.push({ sys: '🔞 Yakınlaşma için ikisinin de yaşı 18+ girilmeli (profil → düzenle)' }); } st = duoStage(); }
        else {
          const sh = pr.find(k => orientOf(k) === 'Straight');
          if (sh && (th.duoNo || 0) < 2 && Math.random() < .5) {
            th.duoNo = (th.duoNo || 0) + 1; th.duoS = 0; th.duoT = 0;
            const o = pr.find(k => k !== sh);
            return [{ ch: o, parts: [pickOne(DUO_SAY.flirt).replace(/\{o\}/g, sh.name.split(' ')[0])] }, { ch: sh, parts: [pickOne(DUO_SAY.no).replace(/\{o\}/g, o.name.split(' ')[0])] }];
          }
          if (sh) out.push({ ch: sh, parts: [pickOne(DUO_SAY.yes).replace(/\{o\}/g, pr.find(k => k !== sh).name.split(' ')[0])] });
        }
      }
      if (!st.cat) {
        const line = pickOne(DUO_SAY[st.k]).replace(/\{o\}/g, bN);
        let ps = duoAnswer(line, b, aN, false);
        const fb = !ps.length;
        if (fb) ps = [pickOne(DUO_SAY.back[st.k]).replace(/\{o\}/g, aN)];
        personaParts(ps, b, false, { recent: th.persRecent = th.persRecent || [] });
        out.push({ ch: a, parts: [line] }, { ch: b, parts: ps });
        // 🪝 yedek cevap → kanca sorusu; evet ise aşama zaten kuruldu (duoNext atlanır)
        const hk = fb && duoHook(pr, a, b, line, ps.join(' '), st);
        if (hk) { out.push(...hk.out); if (hk.ok) return out; }
      } else {
        const all = allEvents(), sug = th.duoEv && all.find(e => e.id === th.duoEv);
        th.duoEv = null;
        // son 6 olay tekrar seçilmez (havuz yetmezse hepsi)
        const rec = th.duoRec = th.duoRec || [];
        const pool0 = all.filter(e => duoEvOk(e, a, b, true) && lowTag(catOfEv(e).label) === st.cat), pool = pool0.filter(e => !rec.includes(e.id)).length ? pool0.filter(e => !rec.includes(e.id)) : pool0;
        const fav = pool.filter(e => (b.likes || []).includes(e.id));
        // 🪝 kancayla gelen olayın mekanı
        if (sug && th.duoHookPl) duoPlace(pr, th.duoHookPl);
        th.duoHookPl = '';
        // 📍 yakınlaşmanın ilk turu: mekan kartı, %45 bir lezbiyen 🎬 sahnesi (mekanı sahneye göre)
        if (st.k === 'fp' && th.duoT === 0 && !sug && !th.duoSc) {
          th.duoSc = Math.random() < .45 ? duoScenePick(a, b) : null;
          const s = th.duoSc && (Stories.SCENES || []).find(x => x.id === th.duoSc.id);
          duoPlace(pr, s ? DUO_SC_PLACE[s.id] : '');
          if (s) duoPush(null, `🎬 Sahne: ${s.icon} ${s.name} · ${s.desc || ''}`);
        }
        // 💥 sevişme başlarken %50 Mode kartı
        if (st.k === 'sex' && th.duoT === 0 && Math.random() < .5) duoMode(a, b);
        // 🎬 sahne sürüyorsa sıradaki olayı: açılış → adımlar → bitiş
        const sc = !sug && th.duoSc;
        const scE = sc && (st.k === 'fp' && !sc.opened ? (sc.opened = true, evByTitle(sc.open)) : st.k === 'sex' && sc.opened && sc.steps.length ? evByTitle(sc.steps.shift()) : st.k === 'fin' && sc.fin ? evByTitle(sc.fin) : null);
        const le = sug || scE || pickOne(fav.length && Math.random() < .6 ? fav : pool);
        if (!le) { th.duoT = st.n - 1; return out.concat(duoNext(pr, st)); }
        rec.push(le.id); if (rec.length > 6) rec.shift();
        // 👗 çıplak sürtünme / bitişten önce giyili olan soyulur (kıyafetli olaylarda soyunma yok)
        if ((st.k === 'sex' || st.k === 'fin') && !(le.wear || []).length && !(le.tags || []).some(t => lowTag(t) === 'kıyafet')) out.push(...duoUndress(pr));
        // 📜 olay kartı + 🎲 sonuç + ⚡ zincir hemen listeye (duoRun çizer); ardından yapanın cümlesi ve alanın cevabı
        duoEvent(le, a, b, st.k);
        if (st.k === 'fin' && th.duoSc && scE) duoSceneEnd(pr);
        const ml = (Stories.ME_EV_LINES || {})[le.title] || [];
        const aL = ml.length ? pickOne(ml).replace(/\{o\}/g, bN).replace(/\{\w+\}/g, '').replace(/\s{2,}/g, ' ').trim() : '';
        let ps = duoAnswer(`evt ${(le.tags || []).join(' ')} ${catOfEv(le).label || ''} ${le.title}`, b, aN, true).filter(p => !aL || BOT.norm(p).trim() !== BOT.norm(aL).trim());
        if (ps.length) personaParts(ps, b, false, { phase: st.k === 'af' ? 'sexsonra' : 'sexnow', recent: th.persRecent = th.persRecent || [] });
        if (aL) out.push({ ch: a, parts: [aL] });
        if (ps.length) out.push({ ch: b, parts: ps });
        if (st.k === 'fin') { const ts = Date.now(); [[a, b], [b, a]].forEach(([x, y]) => { (x.duoAt = x.duoAt || {})[y.id] = ts; }); }
      }
      return out.concat(duoNext(pr, st));
    }
    /* aşama ilerler: ön sevişme / sevişmede biri 🥴 80+ → onun bitişi · sevişme bitince Zevk'i yüksek olanın bitişi ·
     * bitişten sonra öbürü bu turda gelmediyse "sıra sende" (sevişme, alan o) · After'dan sonra sohbete döner (tur sıfırlanır) */
    function duoNext(pr, st) {
      const z = th.duoZ || {}, came = th.duoCame || [], out = [], FIN = DUO_ST.findIndex(s => s.k === 'fin'), SEX = DUO_ST.findIndex(s => s.k === 'sex');
      const go = (i, recv) => { th.duoS = i; th.duoT = 0; th.duoRecv = recv ? recv.id : null; };
      th.duoT = (th.duoT || 0) + 1;
      // "sıra sende" turunda (⚡ Orgazm ile) ikisi de geldiyse doğrudan After
      if (st.k === 'sex' && pr.every(k => came.includes(k.id))) { th.duoSc = null; go(FIN + 1); return out; }
      // 🎬 sahne: açılıştan sonra hemen sevişme; adımlar bitince bitiş
      const sc = th.duoSc;
      if (sc && st.k === 'fp' && sc.opened) { go(SEX); return out; }
      if (sc && st.k === 'sex' && !sc.steps.length) { go(FIN, pr.slice().sort((x, y) => (z[y.id] || 0) - (z[x.id] || 0))[0]); return out; }
      if (sc && st.k === 'sex' && !pr.some(k => (z[k.id] || 0) >= 80)) return out;
      if ((st.k === 'fp' || st.k === 'sex') && pr.some(k => (z[k.id] || 0) >= 80)) { go(FIN, pr.slice().sort((x, y) => (z[y.id] || 0) - (z[x.id] || 0))[0]); return out; }
      if (th.duoT < st.n) return out;
      if (st.k === 'sex') go(FIN, pr.slice().sort((x, y) => (z[y.id] || 0) - (z[x.id] || 0))[0]);
      else if (st.k === 'fin') {
        const left = pr.find(k => !came.includes(k.id));
        if (left) {
          go(SEX, left);
          const o = pr.find(k => k !== left);
          out.push({ ch: left, parts: [pickOne(['Sıra bende {o} 😏', 'Bitmedi ama… ben daha gelmedim 😈', 'Şimdi sen bana yap {o} 🥵', 'Bir tur daha, bu sefer benim için 💜']).replace(/\{o\}/g, o.name.split(' ')[0])] });
        } else go(FIN + 1);
      } else if (st.k === 'af') {
        // 👚 giyinirler (kıyafeti tanımlıysa), mekan kapanır, tur sıfırlanır
        const gd = evByTitle('Get Dressed');
        if (gd && pr.some(k => outfitItems(k).length)) {
          duoEvent(gd, pr[0], pr[1], 'af');
          pr.forEach(k => { const l = dressDo(k, 'giyin'); if (l) out.push({ ch: k, parts: [l] }); });
        }
        go(0); th.duoCame = []; th.duoZ = {}; th.duoPlace = null; th.duoSc = null;
      }
      else go(((th.duoS || 0) + 1) % DUO_ST.length);
      return out;
    }
    function duoRun(now) {
      clearTimeout(botTimer);
      if (!duoWatch() || th.duoPause || !duoPair()) return drawDuo();
      botTimer = setTimeout(() => {
        // bir turdaki hata döngüyü durdurmasın (konsola yazılır, sonraki tur denenir)
        let steps = [];
        try { steps = th.husb ? husbTurn() : duoTurn(); } catch (err) { console.error('duo turn', err); }
        save();
        draw();
        drawDuo();
        const spd = th.duoSpd || 1;
        const stepX = (k, i) => {
          const x = steps[k];
          if (!x) { botTimer = setTimeout(() => duoRun(), 2600 / spd); return; }
          if (x.sys) { duoPush(null, x.sys); save(); draw(); return stepX(k + 1, 0); }
          if (i >= x.parts.length) return stepX(k + 1, 0);
          box.insertAdjacentHTML('beforeend', `<div class="msg her" id="botTyping">${avatar(x.ch, 36)}<div class="bubble"><span class="typing-dots"><i></i><i></i><i></i></span></div></div>`);
          box.scrollTop = box.scrollHeight;
          setStatus(`${x.ch.name} yazıyor…`, 'typing');
          botTimer = setTimeout(() => {
            const t = $('#botTyping');
            if (t) t.remove();
            duoPush(x.ch, x.parts[i], i === 0 && x.photo ? { type: 'photo', src: x.photo } : null);
            save(); draw(); refreshList(); drawHero(x.ch.id); setStatus('');
            botTimer = setTimeout(() => stepX(k, i + 1), 350 / spd);
          }, Math.min(2600, 700 + x.parts[i].length * 35) / spd);
        };
        stepX(0, 0);
      }, now ? 300 : 1800 / (th.duoSpd || 1));
    }
    function drawDuo() {
      const el = $('#duoBar');
      if (!el) return;
      el.hidden = !duoWatch();
      if (el.hidden) return;
      if (th.husb) {
        const w = duoPair() && duoPair()[0], sp = w && allParams().find(x => x.id === 'suphe'), sv = sp ? paramVal(w, sp) : null;
        const z = th.duoZ || {}, o = th.duoO || {}, pg = w && (w.fields || {}).hamile ? pregWeek(w) || 1 : 0;
        const meter = th.hbNight ? `<div class="duo-ms">${duoPair().map(k => `<span class="duo-m"><b>${esc(k.name.split(' ')[0])}</b> 🥴 ${z[k.id] || 0}<i style="--v:${z[k.id] || 0}%"></i> 💦 ${o[k.id] || 0}</span>`).join('')}</div>` : '';
        el.innerHTML = `<small>👀 İzliyorsun · 💍 ${w && (w.fields || {}).hotwife ? 'Hotwife: kocası her şeyi biliyor' : 'Evli'}${sv != null && !(w.fields || {}).hotwife ? ` · 🕵️ Şüphe ${sv}` : ''}${th.hbNight ? ' · 🌙 Yatakta' : ''}${pg ? ` · 🤰 ${pg}. hafta` : ''}</small>${meter}
          <button type="button" data-duo="pause">${th.duoPause ? '▶️ Devam' : '⏸ Durdur'}</button>
          <button type="button" data-duo="spd">⏩ ${th.duoSpd || 1}x</button>
          <button type="button" data-duo="topic">💬 Konu aç</button>`;
        return;
      }
      const st = duoStage(), pr = duoPair(), z = th.duoZ || {}, o = th.duoO || {};
      const meter = pr ? pr.map(k => `<span class="duo-m" title="⏱️ Dayanıklılık: ${esc(charStam(k))}"><b>${esc(k.name.split(' ')[0])}</b> 🥴 ${z[k.id] || 0}<i style="--v:${z[k.id] || 0}%"></i> 💦 ${o[k.id] || 0}</span>`).join('') : '';
      const pl = th.duoPlace && allPlaces().find(x => x.id === th.duoPlace), sc = th.duoSc && (Stories.SCENES || []).find(x => x.id === th.duoSc.id), md = modeTitleNow();
      el.innerHTML = `<small>👀 İzliyorsun · ${st.ic} ${esc(st.l)}${pl ? ` · ${pl.icon} ${esc(pl.name)}` : ''}${sc ? ` · 🎬 ${esc(sc.name)}` : ''}${md ? ` · 💥 ${esc(md)}` : ''}${pr ? '' : ' · üyelerden biri silinmiş'}</small>${meter ? `<div class="duo-ms">${meter}</div>` : ''}
        <button type="button" data-duo="pause">${th.duoPause ? '▶️ Devam' : '⏸ Durdur'}</button>
        <button type="button" data-duo="spd">⏩ ${th.duoSpd || 1}x</button>
        <button type="button" data-duo="ev">🎬 Olay öner</button>
        <button type="button" class="hot" data-duo="join">🙋 Sohbete katıl</button>`;
    }
    function duoPick() {
      const pr = duoPair();
      if (!pr) return;
      if (!pr.every(duoAdult)) { notify('🔞 İkisinin de yaşı 18+ girilmeli', '👭'); return; }
      const all = allEvents(), cats = DUO_ST.filter(s => s.cat);
      const sh = sheet(`<div class="sheet-grip"></div><h3>🎬 ${esc(th.title)}: olay öner</h3>${cats.map(s => {
        const evs = all.filter(e => duoEvOk(e, pr[0], pr[1]) && lowTag(catOfEv(e).label) === s.cat);
        return evs.length ? `<div class="sec-title">${s.ic} ${esc(s.l)}</div><div class="chips">${evs.map(e => `<button type="button" class="chip" data-duoev="${e.id}">${esc(e.emojis || '')} ${esc(e.title)}</button>`).join('')}</div>` : '';
      }).join('')}`, 'light');
      sh.el.querySelectorAll('[data-duoev]').forEach(b => b.onclick = () => {
        const e = all.find(x => x.id === b.dataset.duoev);
        th.duoEv = e.id; th.duoS = DUO_ST.findIndex(s => s.cat === lowTag(catOfEv(e).label)); th.duoT = 0; th.duoPause = false;
        save(); sh.close(); duoRun(true);
      });
    }
    if (th.duo || th.husb) {
      $('#duoBar').addEventListener('click', e => {
        const a = (e.target.closest('[data-duo]') || {}).dataset;
        if (!a) return;
        // 💍 konu aç: sıradaki tur o konuda
        if (a.duo === 'topic') {
          const w = (duoPair() || [])[0], hot = !!(w && (w.fields || {}).hotwife);
          if (th.hbNight) { notify('🌙 Şu an yataktalar, gece bitince', '💍'); return; }
          const TP = [['gun', '🏠 Günlük işler'], ['ask', '💕 Sevgi'], hot ? ['hw', '🐂 Seni sorsun'] : ['yalan', '🐍 Neredeydin?'], ...(knowsOf(w || {}).length ? [['kiz', '👭 Kız arkadaşı']] : []),
            ...(w && duoAdult(w) ? [['gece', '🌙 Yatağa']] : []), ...((w && (w.album || []).length) ? [[hot ? 'hwfoto' : 'foto', '📸 Fotoğraf']] : [])];
          const sh = sheet(`<div class="sheet-grip"></div><h3>💬 ${esc(th.title)}: konu aç</h3><div class="chips">${TP.map(([k, l]) => `<button type="button" class="chip" data-hbk="${k}">${esc(l)}</button>`).join('')}</div>`, 'light');
          sh.el.querySelectorAll('[data-hbk]').forEach(b => b.onclick = () => { th.hbNext = b.dataset.hbk; th.duoPause = false; save(); sh.close(); duoRun(true); });
          return;
        }
        if (a.duo === 'pause') { th.duoPause = !th.duoPause; save(); duoRun(); }
        if (a.duo === 'spd') { th.duoSpd = th.duoSpd === 2 ? 4 : th.duoSpd === 4 ? 1 : 2; save(); drawDuo(); }
        if (a.duo === 'ev') duoPick();
        if (a.duo === 'join') {
          clearTimeout(botTimer);
          const t = $('#botTyping');
          if (t) t.remove();
          th.duoIn = true;
          const pr = duoPair();
          duoPush(null, `🙋 ${userName()} sohbete katıldı`);
          if (pr) duoPush(pickOne(pr), pickOne(['Aa {sen}! Tam zamanında geldin 😏', '{sen}? Ne zamandır izliyorsun? 🙈', 'Sonunda! Biz de seni konuşuyorduk 😈', 'Gel otur {sen}, yer var 😏👭']).replace(/\{sen\}/g, userName()));
          save();
          $('.chat').classList.remove('duo-watch');
          drawDuo(); drawComposer(); draw(); refreshList();
        }
      });
    }

    applyTheme();
    drawHero();
    autoScene();
    drawComposer();
    draw();
    drawUndo();
    if (th.duo || th.husb) duoRun();
  }

