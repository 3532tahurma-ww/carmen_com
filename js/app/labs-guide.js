  /* 🧪 Bot deneyi sayfası (#/deney, 🧭 CarmenGuide'dan): seçilen karaktere bir mesaj, olay ya da durum verilir; uyan bütün kurallar
   * puanıyla ve karakter için doldurulmuş bütün cevaplarıyla listelenir. Sohbete hiçbir şey yazılmaz, değerler değişmez */
  function renderBotLab() {
    const D = Stories.BOT_RULES || { rules: [] }, B = Stories.Bot, low = s => String(s || '').toLocaleLowerCase('tr');
    const states = [...new Set(D.rules.map(r => r.when || []).filter(w => w[0] === '=durum' && w[1]).map(w => w[1].slice(1)))].sort();
    const evs = allEvents().slice().sort((a, b) => a.title.localeCompare(b.title, 'tr'));
    const lab = ui.botLab || (ui.botLab = { mode: 'msg', text: '', ev: '', st: states[0] || '', mood: '', poz: '', sec: 'tr' });
    // 🧪 deney karakteri: kayıtlı karakterlere dokunmadan burada kurulur (şablondan, rastgele ya da boş)
    const labFrom = c => JSON.parse(JSON.stringify({ name: c.name || 'Deney', age: c.age || '', city: c.city || '', job: c.job || '', src: c.src || '', traits: c.traits || [], likes: c.likes || [], dislikes: c.dislikes || [], allows: c.allows || [], denies: c.denies || [], fields: c.fields || {}, params: c.params || {}, wardrobe: c.wardrobe || [], outfit: c.outfit || {} }));
    const labRandom = () => { const d = blankChar(), mod = ui.createMod; ui.createMod = 'amor'; randomize(d, 'all'); ui.createMod = mod; return labFrom(d); };
    if (!lab.fake) lab.fake = chars()[0] ? labFrom(chars()[0]) : labRandom();
    if (lab.dick == null) lab.dick = S().user.dick || '';
    view.innerHTML = `<div class="page-pad narrow monia">${pageHero('deney', '🧪', 'Bot deneyi', [`${D.rules.length} kural`, 'kendi deney karakterin'], '', { back: '#/deneyler' })}${labNav('deney')}
      <div class="card lab-char" id="labChar"></div>
      <div class="card" id="labBody"></div>
      <div class="card lab-miss" id="labMiss"></div></div>`;
    const body = $('#labBody'), cbox = $('#labChar'), mbox = $('#labMiss');
    // 📖 kitaptaki "▶ dene" bu mesajla gelir
    if (ui.botLabText) { lab.mode = 'msg'; lab.text = ui.botLabText; ui.botLabText = null; }
    // 📭 eksik cevap raporu: sohbette yedek cevaba düşen mesajlar, en çok tekrarlanan başta
    // 📥 kurala eklenecekler (S().ruleQueue): ➕ ile eksik cevaplardan taşınır, not yazılır, 📋 kopyala / ⬇️ indir ile toplu kural yazmaya verilir
    const rqText = () => (S().ruleQueue || []).map((x, i) => `${i + 1}. "${x.t}" ×${x.n}${x.ch ? ` · ${x.ch}` : ''}${x.q ? ` · [${x.q}]` : ''}${x.near ? ` · ≈ ${x.near[0]} (${Math.round(x.near[1] * 100)}%)` : ''}${x.note ? `\n   → ${x.note}` : ''}`).join('\n');
    const drawMiss = () => {
      const L = (S().botMiss || []).slice().sort((a, b) => b.n - a.n || b.at - a.at), Q = S().ruleQueue || [];
      mbox.innerHTML = `<div class="sec-title" style="margin-top:0">📥 Kurala eklenecekler <small>· ➕ ile topladıkların (${Q.length})</small></div>
        ${Q.length ? `<div class="lab-mlist">${Q.map(x => `<div class="lab-mrow" style="flex-wrap:wrap"><button type="button" class="lab-mtx" data-qtry="${esc(x.k)}"><b>${esc(x.t)}</b><small>×${x.n} · ${esc(x.ch || '')}${x.q ? ` · 🧩 ${esc(x.q)}` : ''}${x.near ? ` · 🔁 ≈ ${esc(x.near[0])}` : ''}</small></button><button type="button" class="lab-mx" data-qdel="${esc(x.k)}" aria-label="Sil">✕</button>
            <input type="text" class="lab-qnote" data-qnote="${esc(x.k)}" value="${esc(x.note || '')}" placeholder="Nasıl cevap versin? (isteğe bağlı not)" style="flex:1 1 100%;margin-top:4px"></div>`).join('')}</div>
          <div class="row" style="display:flex;gap:6px;margin-top:8px"><button type="button" class="btn sm" data-qcopy="1" style="flex:1">📋 Kopyala</button><button type="button" class="btn ghost sm" data-qdl="1" style="flex:1">⬇️ İndir</button><button type="button" class="btn ghost sm" data-qclear="1">🧹</button></div>
          <p class="kw-help" style="margin-top:6px">Listeyi kopyalayıp ya da indirip kural yazılırken ver; eklenen kuralları buradan sil.</p>`
        : '<div class="about">Henüz yok. Aşağıdaki eksik cevaplardan ➕ ile buraya topla; her birine nasıl cevap vermesini istediğini not edebilirsin.</div>'}
        <div class="sec-title">📭 Eksik cevaplar <small>· sohbette hiçbir kural tutmayıp yedek cevaba düşen mesajlar (${L.length})</small></div>
        ${L.length ? `<div class="lab-mlist">${L.map(x => `<div class="lab-mrow"><button type="button" class="lab-mtx" data-mtry="${esc(x.k)}"><b>${esc(x.t)}</b><small>×${x.n} · ${esc(x.ch || '')} · ${esc(fmtTime(x.at))}${x.near ? ` · 🔁 ≈ ${esc(x.near[0])} (${Math.round(x.near[1] * 100)}%)` : ''}</small></button><button type="button" class="lab-mx" data-madd="${esc(x.k)}" aria-label="Kurala ekle" title="Kurala eklenecekler listesine al">➕</button><button type="button" class="lab-mx" data-mdel="${esc(x.k)}" aria-label="Sil">✕</button></div>`).join('')}</div>
          <div class="row" style="display:flex;gap:6px;margin-top:8px"><button type="button" class="btn ghost sm" data-maddall="1" style="flex:1">➕ Hepsini listeye al</button><button type="button" class="btn ghost sm" data-mclear="1" style="flex:1">🧹 Listeyi temizle</button></div>`
        : '<div class="about">Henüz yok. Bot modunda karakterin anlamadığı (yedek cevap verdiği) mesajlar burada toplanır; dokununca burada denersin, ➕ ile kurala eklenecekler listesine alırsın.</div>'}`;
    };
    const rqAdd = keys => {
      const Q = S().ruleQueue = S().ruleQueue || [], M = S().botMiss || [];
      keys.forEach(k => {
        const x = M.find(m => m.k === k); if (!x) return;
        const it = ydIntent(x.t, 1), old = Q.find(q => q.k === k);
        if (old) old.n += x.n; else Q.push({ k, t: x.t, n: x.n, ch: x.ch || '', at: Date.now(), ...(x.near ? { near: x.near } : {}), ...(it ? { q: it.q.replace(/^ydcvp ?/, '') } : {}) });
      });
      S().botMiss = M.filter(m => !keys.includes(m.k));
      save(); drawMiss();
    };
    mbox.onclick = e => {
      const tr = e.target.closest('[data-mtry],[data-qtry]'), dl = e.target.closest('[data-mdel]'), cl = e.target.closest('[data-mclear]'), ad = e.target.closest('[data-madd]'), aa = e.target.closest('[data-maddall]');
      const qd = e.target.closest('[data-qdel]'), qc = e.target.closest('[data-qcopy]'), qdl = e.target.closest('[data-qdl]'), qcl = e.target.closest('[data-qclear]');
      if (tr) { const k = tr.dataset.mtry || tr.dataset.qtry, x = [...(S().botMiss || []), ...(S().ruleQueue || [])].find(m => m.k === k); lab.mode = 'msg'; lab.text = x ? x.t : k; draw(); window.scrollTo({ top: body.offsetTop - 80, behavior: 'smooth' }); return; }
      if (ad) return rqAdd([ad.dataset.madd]);
      if (aa) return rqAdd((S().botMiss || []).map(m => m.k));
      if (qd) { S().ruleQueue = (S().ruleQueue || []).filter(m => m.k !== qd.dataset.qdel); save(); drawMiss(); }
      if (qc) { const t = rqText(); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => notify('📋 Liste kopyalandı', '📋'), () => prompt('Kopyala:', t)); }
      if (qdl) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ at: new Date().toISOString(), items: S().ruleQueue || [] }, null, 2)], { type: 'application/json' })); a.download = 'kural-istekleri.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }
      if (qcl && confirm('Kurala eklenecekler listesi temizlensin mi?')) { S().ruleQueue = []; save(); drawMiss(); }
      if (dl) { S().botMiss = (S().botMiss || []).filter(m => m.k !== dl.dataset.mdel); save(); drawMiss(); }
      if (cl && confirm('Eksik cevap listesi temizlensin mi?')) { S().botMiss = []; save(); drawMiss(); }
    };
    mbox.onchange = e => {
      const n = e.target.closest('[data-qnote]'); if (!n) return;
      const x = (S().ruleQueue || []).find(m => m.k === n.dataset.qnote);
      if (x) { x.note = n.value.trim().slice(0, 300); save(); }
    };
    const opt = (v, cur, l) => `<option value="${esc(v)}"${v === cur ? ' selected' : ''}>${esc(l)}</option>`;
    const drawChar = () => {
      const f = lab.fake, has = v => f.traits.includes(v), hamile = charFields().some(x => x.id === 'hamile');
      const feelIc = id => f.likes.includes(id) ? '❤️' : f.dislikes.includes(id) ? '💔' : '', permIc = id => f.allows.includes(id) ? '✅' : f.denies.includes(id) ? '🚫' : '';
      const chips = (evs, ic, attr) => evs.map(e => { const s = ic(e.id); return `<button type="button" class="lab-chip${s ? ' on' : ''}" ${attr}="${esc(e.id)}">${s ? s + ' ' : ''}${esc(e.title)}</button>`; }).join('');
      const SECS = [['tr', '🧬 Özellikler'], ['fe', '❤️ Sever / 💔'], ['pm', '✅ İzin / 🚫'], ['wr', '👗 Giyim'], ['pv', '📊 Değerler']];
      const o = f.outfit || {};
      const wearHtml = () => `<div class="lab-chips" style="margin:6px 0 10px"><button type="button" class="lab-chip" data-labw="rnd">🎲 Kombin</button><button type="button" class="lab-chip" data-labw="naked">🫣 Hepsini çıkar</button>
          ${(CL.combos || []).map(k => `<button type="button" class="lab-chip" data-labw="${k.id}">${k.emoji} ${esc(k.name)}${k.fant ? ' 🎭' : ''}</button>`).join('')}</div>
        ${CL.slots.map(s => `<div class="lab-row"><small>${s.icon} ${esc(s.label)}</small><select data-labwear="${s.id}"><option value="">🚫 Yok</option>${CL.items.filter(x => x.slot === s.id).map(x => opt(x.id, o[s.id] || '', `${x.emoji} ${x.name}${x.style === 'i' ? ' 🔥' : x.style === 'k' ? ' 🎭' : ''}`)).join('')}</select></div>`).join('')}`;
      cbox.innerHTML = `<details class="lab-chd"${lab.charOpen === false ? '' : ' open'}><summary style="cursor:pointer"><b>👤 Deney karakteri</b> <small>· ${esc(f.name)}${f.age ? `, ${esc(f.age)}` : ''} · 🧬 ${f.traits.length} · ❤️ ${f.likes.length} · 💔 ${f.dislikes.length} · ✅ ${f.allows.length} · 🚫 ${f.denies.length}</small></summary>
        <div class="lab-ch-h"><input id="labName" maxlength="40" value="${esc(f.name)}" aria-label="Ad">
          <input id="labAge" class="lab-age" inputmode="numeric" maxlength="2" value="${esc(f.age || '')}" placeholder="🎂 Yaş" aria-label="Yaş" title="${esc(B.ageTrait(f.age) || 'Yaş yok: yaşa göre kurallar tutmaz')}">
          <button type="button" class="btn ghost sm" data-labc="rnd">🎲 Rastgele</button><button type="button" class="btn ghost sm" data-labc="blank">↺ Boş</button></div>
        <div class="field"><select id="labTpl"><option value="">📋 Kayıtlı karakterden kopyala…</option>${chars().map(c => opt(c.id, '', c.name)).join('')}</select></div>
        <div class="lab-seg sm">${SECS.map(([k, l]) => `<button type="button" data-labsec="${k}" class="${lab.sec === k ? 'on' : ''}">${l}</button>`).join('')}</div>
        <div class="lab-sec">${lab.sec === 'tr' ? `<div class="lab-row"><small>🌍 Memleket <b>${esc(B.originTrait(f.city) || 'yok: memlekete göre kurallar tutmaz')}</b></small><select data-labcity="1"><option value="">(yok)</option>${f.city && !(Stories.World && Stories.World.countryOf(f.city)) ? opt(f.city, f.city, f.city) : ''}${(Stories.World ? Stories.World.countries : []).map(c => `<optgroup label="${esc(`${c.flag} ${c.name} · ${Stories.World.REGIONS[c.r]}`)}">${c.cities.map(x => opt(x, f.city, x)).join('')}</optgroup>`).join('')}</select></div>`
          + `<div class="lab-row"><small>💼 Meslek</small><select data-labjob="1"><option value="">(yok)</option>${f.job && !Stories.Pools.jobGroupOf(f.job) ? opt(f.job, f.job, f.job) : ''}${Stories.Pools.jobGroups.map(g => `<optgroup label="${esc(g.ic + ' ' + g.name)}">${g.jobs.map(j => opt(j, f.job, j)).join('')}</optgroup>`).join('')}${f.job && Stories.Pools.jobGroupOf(f.job) && !Stories.Pools.jobGroups.some(g => g.jobs.includes(f.job)) ? opt(f.job, f.job, `${f.job} (${Stories.Pools.jobGroupOf(f.job).name})`) : ''}</select></div>`
          + `<div class="lab-row"><small>🌐 Geldiği site <b>${esc(B.siteTrait(f.src) || 'yok: siteye göre kurallar tutmaz')}</b></small><select data-labsite="1"><option value="">(yok)</option>${Object.entries(B.SITES).map(([k, n]) => opt(k, f.src || '', n)).join('')}</select></div>`
          + `<div class="lab-row"><small>🍆 Dick Size (senin; profilin değişmez)</small><select data-labdick="1"><option value="">(yok)</option>${DICK_SIZES.map(v => opt(v, lab.dick, v)).join('')}</select></div>` + T.groups.map(g => g.single
          ? `<div class="lab-row"><small>${esc(g.label)}</small><select data-labtr="${esc(g.id)}"><option value="">(yok)</option>${g.values.map((v, i) => opt(v, f.traits.find(x => g.values.includes(x)) || '', g.items[i])).join('')}</select></div>`
          : `<div class="lab-row"><small>${esc(g.label)}</small><div class="lab-chips">${g.values.map(v => `<button type="button" class="lab-chip${has(v) ? ' on' : ''}" data-labtg="${esc(v)}">${esc(v)}</button>`).join('')}</div></div>`).join('')
          + (hamile ? `<label class="flt-row"><span><b>🤰 Hamile</b></span><input type="checkbox" id="labPreg"${f.fields.hamile ? ' checked' : ''}></label>` : '')
        : lab.sec === 'fe' ? `<small class="lab-hint">Dokun: ❤️ → 💔 → hiçbiri</small><div class="lab-chips">${chips([...feelPool(), ...fantPool()], feelIc, 'data-labfe')}</div>`
        : lab.sec === 'pm' ? `<small class="lab-hint">Dokun: ✅ → 🚫 → hiçbiri</small><div class="lab-chips">${chips(permPool(), permIc, 'data-labpm')}</div>`
        : lab.sec === 'wr' ? wearHtml()
        : allParams().filter(p => p.who !== 'me').map(p => `<div class="lab-row"><small>${esc(p.icon || '')} ${esc(p.label)} <b data-labpv="${esc(p.id)}">${paramVal(f, p)}</b></small><input type="range" min="${+p.min || 0}" max="${p.max == null ? 100 : +p.max}" value="${paramVal(f, p)}" data-labp="${esc(p.id)}"></div>`).join('')}</div></details>`;
    };
    // 👤 panel açık / kapalı kalır (toggle kabarcıklanmaz: capture)
    cbox.addEventListener('toggle', e => { if (e.target.classList.contains('lab-chd')) lab.charOpen = e.target.open; }, true);
    const refresh = () => { drawChar(); draw(); };
    cbox.onclick = e => {
      const f = lab.fake, b = e.target.closest('[data-labc],[data-labsec],[data-labtg],[data-labfe],[data-labpm],[data-labw]');
      if (!b) return;
      // 👗 kombin / hepsini çıkar / hazır kombin
      const lw = b.dataset.labw, cb = lw && (CL.combos || []).find(k => k.id === lw);
      if (lw === 'rnd') f.outfit = randOutfit((f.wardrobe || []).length ? f : { wardrobe: CL.items.map(x => x.id) });
      if (lw === 'naked') f.outfit = {};
      if (cb) f.outfit = { ...cb.parts };
      const cyc = (id, a, z) => { if (f[a].includes(id)) { f[a] = f[a].filter(x => x !== id); f[z].push(id); } else if (f[z].includes(id)) f[z] = f[z].filter(x => x !== id); else f[a].push(id); };
      if (b.dataset.labc === 'rnd') lab.fake = labRandom();
      if (b.dataset.labc === 'blank') lab.fake = labFrom({ name: 'Deney' });
      if (b.dataset.labsec) { lab.sec = b.dataset.labsec; return drawChar(); }
      if (b.dataset.labtg) { const v = b.dataset.labtg; f.traits = f.traits.includes(v) ? f.traits.filter(x => x !== v) : [...f.traits, v]; }
      if (b.dataset.labfe) cyc(b.dataset.labfe, 'likes', 'dislikes');
      if (b.dataset.labpm) cyc(b.dataset.labpm, 'allows', 'denies');
      refresh();
    };
    cbox.onchange = e => {
      const t = e.target, f = lab.fake;
      if (t.id === 'labName') f.name = t.value.trim() || 'Deney';
      if (t.id === 'labAge') { const a = t.value.replace(/\D/g, ''); t.value = f.age = a && +a < 18 ? '18' : a; }
      if (t.id === 'labTpl' && t.value) lab.fake = labFrom(byId(t.value));
      if (t.id === 'labPreg') f.fields.hamile = t.checked;
      if (t.dataset.labjob) f.job = t.value;
      if (t.dataset.labcity) f.city = t.value;
      if (t.dataset.labsite) f.src = t.value;
      if (t.dataset.labdick) lab.dick = t.value;
      if (t.dataset.labtr) { const g = T.groups.find(x => x.id === t.dataset.labtr); f.traits = [...f.traits.filter(x => !g.values.includes(x)), ...(t.value ? [t.value] : [])]; }
      if (t.dataset.labp) f.params[t.dataset.labp] = +t.value;
      if (t.dataset.labwear) {
        const s = t.dataset.labwear, o2 = f.outfit = { ...(f.outfit || {}), [s]: t.value };
        if (s === 'elbise' && t.value) { o2.ust = ''; o2.alt = ''; }
        if ((s === 'ust' || s === 'alt') && t.value) o2.elbise = '';
      }
      refresh();
    };
    cbox.oninput = e => { const t = e.target; if (t.dataset.labp) { const o = cbox.querySelector(`[data-labpv="${CSS.escape(t.dataset.labp)}"]`); if (o) o.textContent = t.value; } };
    // mesaj / olay / durum için sorgu ve aday kurallar
    const query = () => {
      if (lab.mode === 'msg') return lab.text;
      if (lab.mode === 'st') return `durum ${lab.st}`;
      const e = evs.find(x => x.id === lab.ev);
      if (!e) return '';
      const pos = lab.poz && evs.find(x => x.id === lab.poz), fn = !isFant(e) && lab.fant && evs.find(x => x.id === lab.fant);
      return `evt ${(e.tags || []).join(' ')} ${catOfEv(e).label || ''} ${e.title}${fn ? ` fant ${fantKey(fn)}` : ''}${pos ? ` poz ${pos.title} ${catOfEv(pos).label || ''}` : ''}`;
    };
    // 👗 kıyafet baloncuğu: bu mesaj / olayda karakterin giydiklerine göre söyleyebileceği bütün cümleler (sohbette biri rastgele)
    const wearLab = (ch, hit) => {
      const o = ch.outfit || {};
      const zone = z => (z === 'gogus' ? ['elbise', 'ust', 'sutyen'] : z === 'kalca' ? ['elbise', 'alt', 'tanga', 'corap'] : WEAR_ORDER).map(s => clItem(o[s])).filter(Boolean);
      const list = (z, k) => zone(z).flatMap(x => (x[k] || []).map(l => `${x.emoji} ${l}`));
      let title = '', lines = [];
      if (lab.mode === 'msg') {
        const ids = hit.map(r => String(r.id));
        if (ids.some(i => /^r_cmd_meme/.test(i))) { title = 'göster (göğüs)'; lines = list('gogus', 'show'); }
        else if (ids.some(i => /^r_cmd_(kalca|kaldir)/.test(i))) { title = 'göster (kalça)'; lines = list('kalca', 'show'); }
        else if (ids.includes('r_cmd_goster')) { title = 'soyun'; lines = [...list('gogus', 'off'), ...list('kalca', 'off')]; }
      } else if (lab.mode === 'ev') {
        const e = evs.find(x => x.id === lab.ev);
        if (!e) return '';
        const t = low(e.title), cat = low(catOfEv(e).label), tags = (e.tags || []).map(low);
        if (isFant(e)) {
          const key = fantKey(e), cos = CL.items.filter(x => x.fant === key), cb = (CL.combos || []).find(k => k.fant === key);
          title = 'fantezi: kostümünü giyer';
          lines = cos.length ? cos.flatMap(x => x.t.map(l => `${x.emoji} ${l}`)) : cb ? cb.say.map(l => `${cb.emoji} ${l}`) : [];
        } else if (t === 'show tits') { title = 'Show Tits'; lines = list('gogus', 'show'); }
        else if (t === 'show ass') { title = 'Show Ass'; lines = list('kalca', 'show'); }
        else if (isPosEv(e) && cat === 'foreplay') { title = 'ön sevişmede bahseder (%30)'; lines = list('any', 't'); }
        else if (isPosEv(e) && tags.includes('göğüs')) { title = 'sohbette ilk kez soyunur (göğüs)'; lines = list('gogus', 'off'); }
        else if (isPosEv(e) && (tags.includes('vajinal') || tags.includes('anal') || tags.includes('kalça') || cat === 'eat')) { title = 'sohbette ilk kez soyunur (kalça)'; lines = list('kalca', 'off'); }
      }
      if (!title) return '';
      return `<div class="sec-title">👗 Kıyafet baloncuğu · ${esc(title)} <small>(${lines.length})</small></div><div class="lab-rule"><ol>${lines.map(l => `<li>${esc(l)}</li>`).join('') || '<li>Üstünde bu bölgede bir şey yok (👗 Giyim\'den giydir)</li>'}</ol><small class="lab-w">sohbette biri rastgele gelir (çoğu zaman dış katman); her bölge bir sohbette bir kez</small></div>`;
    };
    // ⚖️ kilo baloncuğu: pozisyon / boşalma / orgazmda sohbetteki gibi (%35) kiloya göre olası cümleler (boşalmada seçili pozisyonla)
    const weightLab = ch => {
      const e = lab.mode === 'ev' && evs.find(x => x.id === lab.ev);
      if (!e) return '';
      const orgasm = low(e.title) === 'orgazm', climax = !orgasm && (e.tags || []).some(t => low(t) === 'boşalma');
      if (!orgasm && !climax && !isPosEv(e)) return '';
      const w = traitVal(ch, 'Weight'), wp = weightPool(ch, climax ? lab.poz && evs.find(x => x.id === lab.poz) : orgasm ? null : e, climax, orgasm);
      const head = `<div class="sec-title">⚖️ Kilo baloncuğu${wp ? ` · ${esc(w)} · ${esc(W_SIT[wp.k])}` : ''} <small>(${wp ? wp.pool.length : 0})</small></div>`;
      if (!wp) return `${head}<div class="about">${w ? `${esc(w)}: kiloya göre ek baloncuk yok.` : '🧬 Özellikler → ⚖️ Weight seç: kiloya göre ek baloncuk.'}</div>`;
      return `${head}<div class="lab-rule"><ol>${wp.pool.map(l => `<li>${esc(l)}</li>`).join('')}</ol><small class="lab-w">sohbette %35 ihtimalle biri cevabın ardına eklenir</small></div>`;
    };
    // 🍆 Dick Size: 📜 pozisyon / oral / boşalmada onun baloncuğu (%50) ve benim mesajlarıma eklenenler (deneydeki boyutla)
    const dickLab = ch => {
      const e = lab.mode === 'ev' && evs.find(x => x.id === lab.ev);
      if (!e) return '';
      if (!lab.dick) return `<div class="sec-title">🍆 Dick Size</div><div class="about">🧬 Özellikler → 🍆 Dick Size seç: boyutuna göre onun baloncuğu ve benim mesajlarıma ek cümle.</div>`;
      const p = dickPreview(ch, e, lab.dick), ol = (xs, note) => `<div class="lab-rule"><ol>${xs.map(l => `<li>${esc(l)}</li>`).join('')}</ol><small class="lab-w">${esc(note)}</small></div>`;
      if (!p.her && !p.me) return `<div class="sec-title">🍆 Dick Size · ${esc(lab.dick)}</div><div class="about">Bu olayda boyuta göre ek cümle yok${DK_KIND[lab.dick] === 'mid' ? ' (Average: onun baloncuğu yok)' : ''}.</div>`;
      return (p.her ? `<div class="sec-title">🍆 Onun baloncuğu · ${esc(lab.dick)} · ${esc(DK_SIT[p.her.k])} <small>(${p.her.pool.length})</small></div>${ol(p.her.pool, 'sohbette %50 ihtimalle biri cevabın ardına eklenir')}` : '')
        + (p.me ? `<div class="sec-title">🍆 Benim mesajıma eklenen · ${esc(lab.dick)} <small>(${p.me.pool.length})</small></div>${ol(p.me.pool, p.me.t + ' · 🗣️ Olay mesajlarım açıkken')}` : '');
    };
    // 💼 meslek baloncuğu: 💬 normal sohbette sohbetteki gibi (%12, işten söz edince %60) mesleğine göre olası cümleler
    const jobLab = (ch, hit) => {
      if (lab.mode !== 'msg' || !lab.text.trim() || hit.some(r => String(r.id).startsWith('r_q'))) return '';
      const g = ch.job && Stories.Pools.jobGroupOf(ch.job);
      if (!g) return `<div class="sec-title">💼 Meslek baloncuğu</div><div class="about">${ch.job ? `${esc(ch.job)}: hiçbir meslek grubuna uymuyor, ek baloncuk yok.` : '🧬 Özellikler → 💼 Meslek seç: mesleğine göre ek baloncuk.'}</div>`;
      const work = /\biş|meslek|napıyo|ne yapıyo|n'apıyo|yorgun|mesai|çalış|vardiya|nöbet/.test(low(lab.text));
      const own = ((window.Amor || {}).JOBS || []).find(j => j.title === ch.job), doing = [...(own ? own.doing : []), ...g.doing];
      const ol = xs => `<ol>${xs.map(l => `<li>${esc(l)}</li>`).join('')}</ol>`;
      return `<div class="sec-title">💼 Meslek baloncuğu · ${g.ic} ${esc(g.name)} · ${esc(ch.job)} <small>(%${work ? 60 : 12}${work ? ', işten söz ettin' : ''})</small></div>
        <div class="lab-rule">${work ? `<b>yarı yarıya: şu an ne yapıyor</b>${ol(doing.map(x => `Şu an ${x} ${g.ic}`))}<b>ya da mesleğinden bahseder</b>` : ''}${ol(g.talk)}<small class="lab-w">sohbette cevabın ardına eklenir; olaylarda, sevişirken ve soru cevaplarında gelmez</small></div>`;
    };
    // 🌐 site baloncuğu: 💬 normal sohbette (%10, siteden / tanışmadan söz edince %50) geldiği siteye göre olası cümleler + "Site:" kuralları
    const siteLab = (ch, hit) => {
      if (lab.mode !== 'msg' || !lab.text.trim() || hit.some(r => String(r.id).startsWith('r_q'))) return '';
      const pool = SITE_TALK[ch.src];
      if (!pool) return `<div class="sec-title">🌐 Site baloncuğu</div><div class="about">🧬 Özellikler → 🌐 Geldiği site seç: siteye göre ek baloncuk ve "Site: …" özellikli kurallar.</div>`;
      const m = siteMention(ch, lab.text), sr = hit.filter(r => (r.traits || []).some(x => /^site:/i.test(x)));
      return `<div class="sec-title">🌐 Site baloncuğu · ${esc(B.SITES[ch.src])} <small>(%${m ? 50 : 10}${m ? ', siteden söz ettin' : ''})</small></div>
        <div class="lab-rule"><ol>${pool.map(l => `<li>${esc(l)}</li>`).join('')}</ol><small class="lab-w">sohbette cevabın ardına eklenir; olaylarda, sevişirken ve soru cevaplarında gelmez${sr.length ? ` · siteye özel kural tuttu: ${esc(sr.map(r => r.name || r.id).join(', '))}` : ''}</small></div>`;
    };
    // 🛡️ "içine / götüne boşalabilir miyim", "nereye boşalayım": korunmasına ve anal tercihine göre bütün cevaplar (sevişirken de =sexnow'dan önce)
    const cumLab = (ch, hit) => {
      if (lab.mode !== 'msg') return '';
      const ids = hit.map(r => String(r.id)), ask = CUM_ASK_RE.test(evbFold(lab.text));
      const arka = ids.some(i => /^r_hz_bosal_arka/.test(i)), ice = ids.some(i => /^r_(hz_bosal|q2_bosal)$|^r_hz_bosal_(?!arka)/.test(i));
      if (!arka && !ice) return '';
      const ol = (xs, note) => `<div class="lab-rule"><ol>${xs.map(l => `<li>${esc(l)}</li>`).join('')}</ol>${note ? `<small class="lab-w">${esc(note)}</small>` : ''}</div>`;
      const K = { hamile: '🤰 hamile', hap: '💊 hap alıyor', ice: '💦 korunmuyor, içine izin', sabah: '🌅 sabah hapı', pullout: '↩️ geri çekilme', kondom: '🛡️ kondom', yok: '🚫 korunma yok' };
      const note = ask ? 'izin sorusu: sevişirken de sevişme kurallarından önce cevaplar' : '';
      if (arka) {
        const a = arkaAskPool(ch, null), S = { sever: '❤️ seviyor', sevmez: '💔 sevmiyor', yasak: '🚫 yasak', ilk: '🌱 hiç denemedi (Experience Virgo)', notr: 'nötr' };
        return `<div class="sec-title">🍑 Arkasına · ${esc(S[a.k])} <small>(${a.pool.length})</small></div>${ol(a.pool, note)}`
          + (a.k === 'yasak' || a.k === 'sevmez' ? '' : `<div class="sec-title">🍑 Anal pozisyondayken <small>(${ARKA_ASK.icinde.length})</small></div>${ol(ARKA_ASK.icinde, '')}`);
      }
      const p = cumAskPool(ch);
      return `<div class="sec-title">🛡️ İçine · ${esc(K[p.k])} <small>(${p.pool.length})</small></div>${ol(p.pool, note)}`
        + (p.alt.length ? `<div class="sec-title">🍑 Çekinince önerdiği yer <small>(%50 · ${p.alt === CUM_ASK.arka ? 'anal ❤️ / nötr → arkası' : 'anal 💔 / 🚫 → ağız / göğüs'})</small></div>${ol(p.alt, 'yarı yarıya yukarıdakilerin yerine bu gelir')}` : '');
    };
    // 👑 baskınlık: 💬 emrine tepkisi (itaat / kafa tutma, karşı emir) · 📜 Femdom olayının cevabı ve olaydan sonra verebileceği emirler
    const domLab = (ch, hit) => {
      const lv = domLv(ch), LV = { sub: 'Submissive', switch: 'Switch', dom: 'Dominant' }[lv];
      const ol = (xs, note) => `<div class="lab-rule"><ol>${xs.map(l => `<li>${esc(l)}</li>`).join('')}</ol>${note ? `<small class="lab-w">${esc(note)}</small>` : ''}</div>`;
      const orders = c => domOrdersFor(ch, c).map(o => `<div class="lab-rule"><b>${esc(o.t)}</b> → evet: ${esc(o.yes.join(' / '))}<ol>${o.say.map(l => `<li>${esc(l)}</li>`).join('')}</ol></div>`).join('');
      if (lab.mode === 'msg') {
        const k = domOrder(lab.text, (hit.find(r => /^r_cmd_/.test(r.id)) || {}).id);
        if (DOM_CUM_RE.test(evbFold(lab.text))) return lv === 'dom' ? `<div class="sec-title">👑 Boşalmanı engeller · Dominant %45 <small>(sevişirken; önden / arkadan → Orgasm Denial, diğerlerinde Death Grip)</small></div>${ol(domEvPool(ch, 'Orgasm Denial'), 'Orgasm Denial')}${ol(domEvPool(ch, 'Death Grip'), 'Death Grip')}` : '';
        if (!k) return '';
        const head = `<div class="sec-title">👑 Emrine tepki · ${esc(k)}${LV ? ` · ${LV}` : ''}</div>`;
        if (!lv) return `${head}<div class="about">🧬 Özellikler → 👑 Dominance seç: emre itaat eder ya da kafa tutar.</div>`;
        const say = ol(domSayPool(lv, k), lv === 'sub' ? 'kural tuttuysa %60 başa eklenir, tutmadıysa cevap bu' : lv === 'switch' ? 'kural tuttuysa %30 başa eklenir' : 'kafa tutmazsa: kural tuttuysa %50 başa eklenir');
        if (lv !== 'dom') return head + say + (k === 'ic' ? '<small class="lab-w">🍷 Drinks\'ten bir içki olayı olur</small>' : '');
        const co = orders({ cat: '', done: false, zevk: 0 });
        return `${head}<div class="sec-title">%55 kafa tutar (olay olmaz)</div>${ol(domDefyPool(k))}${co ? `<div class="sec-title">ardından %60 karşı emir</div>${co}` : ''}<div class="sec-title">%45 yapar</div>${say}`;
      }
      const e = lab.mode === 'ev' && evs.find(x => x.id === lab.ev);
      if (!e) return '';
      const fe = domEvPool(ch, e.title), orgasm = low(e.title) === 'orgazm', done = orgasm || (e.tags || []).some(t => low(t) === 'boşalma');
      const pz = done ? lab.poz && evs.find(x => x.id === lab.poz) : isPosEv(e) ? e : null;
      const co = lv && lv !== 'sub' ? orders({ cat: pz ? low(catOfEv(pz).label) : '', done, zevk: 50 }) : '';
      if (!fe && !co) return lv ? '' : (DOM_EV[low(e.title)] ? '<div class="about">🧬 Özellikler → 👑 Dominance: Dominant buyurgan cevap verir.</div>' : '');
      return (fe ? `<div class="sec-title">👑 Femdom cevabı · ${LV === 'Dominant' ? 'Dominant' : 'diğerleri'}</div>${ol(fe)}` : '')
        + (co ? `<div class="sec-title">👑 Olaydan sonra emri · ${LV} %${lv === 'dom' ? 35 : 15} <small>(evet → olay, hayır → geri adım)</small></div>${co}` : '');
    };
    const run = () => {
      const ch = lab.fake, q = query(), msg = B.norm(lab.mood ? `${q} ${lab.mood}` : q);
      const hit = q ? D.rules.filter(r => (r.reply || []).length && B.fits(r, ch) && (r.when || []).length && B.inOrder(msg, r.when, D)) : [];
      // sohbetteki yolları ayrı göster: ❤️/💔 kuralları, 🎭 kişilik (olaylarda yarı yarıya), sonra normal
      // 🦄 fantezi / rol sürerken sohbette önce onun kuralları yarışır (🥚 bulunmamış egg önde), tutmazsa normal kurallar
      const fq = lab.mode === 'ev' && / fant fx\w+/.test(q), fHit = fq ? hit.filter(r => r.when.includes('=fant')) : [];
      const fEgg = fHit.filter(r => String(r.id).startsWith('r_fe_') && r.when.includes('=evt'));
      const groups = [
        ['🥚 Easter egg (fantezi sürerken önce bu; bulunduysa %25)', fEgg],
        ['🦄 Fantezi / rol sürerken önce bunlar: sohbette bunlardan biri kazanır', fHit.filter(r => !fEgg.includes(r))],
        ['❤️ / 💔 önce bunlara bakılır', hit.filter(r => lab.mood && r.when.includes('=' + lab.mood) && !fHit.includes(r))],
        ['🎭 kişilik (olaylarda yarı yarıya önce)', lab.mode !== 'st' ? hit.filter(r => String(r.id).startsWith('r_pk_') && !r.when.includes('=durum') && !fHit.includes(r)) : []],
        [fHit.length ? 'Normal (fantezi kuralı tutmazsa; en yüksek puan kazanır, eşitse rastgele)' : 'Normal (en yüksek puan kazanır, eşitse rastgele)', hit.filter(r => !fHit.includes(r) && !(lab.mood && r.when.includes('=' + lab.mood)) && !(lab.mode !== 'st' && String(r.id).startsWith('r_pk_')))]
      ];
      const fill = s => fillTraits(String(s).replace(/\{sen\}/gi, hitapOf(ch)).replace(/\{ben\}/gi, (ch.name || '').split(' ')[0]), ch, { olay: (evs.find(x => x.id === lab.ev) || {}).title, text: lab.text, orgN: 0, cumN: 0 });
      // 🔓 mesajda gevşek eşleşenler (sırası farklı / bir kelimesi eksik), düşük puanla
      const lsc = new Map(lab.mode === 'msg' && q ? D.rules.filter(r => (r.reply || []).length && B.fits(r, ch) && (r.when || []).length && !hit.includes(r)).map(r => [r, B.looseScore(msg, r, D)]).filter(([, s]) => s > 0) : []);
      groups.push(['🔓 Gevşek eşleşme (sırası farklı ya da bir kelimesi eksik)', [...lsc.keys()]]);
      // 🎂 olaylarda sohbetteki gibi "yas …" sorgusuyla yaşa göre ek baloncuk (%60); deney karakterinin yaşı yoksa tutmaz
      const ymsg = B.norm(`yas ${q}`);
      groups.push(['🎂 Yaşa göre ek baloncuk (olaylarda %60)', lab.mode === 'ev' && q ? D.rules.filter(r => (r.reply || []).length && (r.when || []).includes('=yas') && B.fits(r, ch) && B.inOrder(ymsg, r.when, D)) : []]);
      // 🌍 memlekete göre ek baloncuk: olaylarda "memleket …" (yaş baloncuğu gelmediyse %50), soru cevabında konusuna göre (%45, kaçamakta değil)
      const mem = r => (r.reply || []).length && (r.when || []).includes('=memleket') && B.fits(r, ch);
      const qts = lab.mode === 'msg' ? [...new Set(hit.map(r => (QCOUNTER.find(([p]) => String(r.id).startsWith(p)) || [])[1]).filter(Boolean))] : [];
      groups.push([`🌍 Memlekete göre ek baloncuk (${lab.mode === 'ev' ? 'olaylarda, yaş baloncuğu gelmediyse %50' : 'soru cevabında %45'})${B.originTrait(ch.city) ? '' : ' · memleket yok'}`,
        lab.mode === 'ev' && q ? D.rules.filter(r => mem(r) && !r.when.includes('=soru') && B.inOrder(B.norm(`memleket ${q}`), r.when, D))
          : D.rules.filter(r => mem(r) && qts.some(t => r.when.includes('=' + t)))]);
      const scOf = r => (lsc.has(r) ? lsc.get(r) : B.score(r));
      // cevap listeleri açılır / kapanır; sadece kazanan açık gelir
      const card = (r, top) => `<details class="lab-rule${top ? ' win' : ''}"${top ? ' open' : ''}><summary class="lab-h"><b>${esc(r.name || r.id)} <small>(${r.reply.length})</small></b><small>${esc(r.category || '')} · ${scOf(r)} puan${(r.traits || []).length ? ' · ' + esc(r.traits.join(', ')) : ''}${top ? ' · 🏆' : ''}</small></summary>
        <ol>${r.reply.map(x => `<li>${esc(fill(x)).replace(/\|\|/g, '<i> ‖ </i>')}</li>`).join('')}</ol><small class="lab-w">when: ${esc((r.when || []).join(' , '))}</small></details>`;
      // fantezi kuralı tuttuysa sohbette normal kurallara sıra gelmez: 🏆 orada gösterilmez
      const out = groups.filter(([, rs]) => rs.length).map(([t, rs]) => { const top = Math.max(...rs.map(scOf)), sorted = rs.slice().sort((a, b) => scOf(b) - scOf(a)), lose = fHit.length && !rs.some(r => fHit.includes(r)) && !t.startsWith('🎂') && !t.startsWith('🌍');
        return `<div class="sec-title">${esc(t)} <small>(${rs.length})</small></div>${sorted.map(r => card(r, !lose && scOf(r) === top)).join('')}`; }).join('');
      const fb = lab.mode === 'msg' && !hit.length && !lsc.size ? D.rules.filter(r => !(r.when || []).length && (r.reply || []).length && B.fits(r, ch)) : [];
      const wl = wearLab(ch, hit) + weightLab(ch) + dickLab(ch) + jobLab(ch, hit) + siteLab(ch, hit) + domLab(ch, hit) + cumLab(ch, hit);
      if (!q) return '<div class="about">Bir şey yaz ya da seç.</div>';
      const none = `<div class="about">${lab.mode === 'ev' ? 'Bu olaya cevap veren kural yok: karakter sessiz kalır.' : 'Uyan kural yok.'}</div>`;
      const rulesHtml = out || (fb.length ? `<div class="sec-title">Hiçbir kural tutmadı → yedek cevap</div>${fb.map(r => card(r, true)).join('')}` : none);
      // 🏆 özet: sohbetteki sırayla ilk dolu grup (🥚, 🦄, ❤️ / 💔, 🎭, normal, gevşek), hiçbiri yoksa yedek cevap
      const wg = groups.slice(0, 6).find(([, rs]) => rs.length), wr = wg ? wg[1].slice().sort((a, b) => scOf(b) - scOf(a))[0] : fb[0];
      const nAll = groups.reduce((a, [, rs]) => a + rs.length, 0) || fb.length, nEx = (wl.match(/class="sec-title"/g) || []).length;
      const sample = wr ? wr.reply.slice(0, 3).map(x => `<li>${esc(fill(x)).replace(/\|\|/g, '<i> ‖ </i>')}</li>`).join('') : '';
      const sum = wr ? `<div class="lab-rule win"><div class="lab-h"><b>🏆 ${esc(wr.name || wr.id)}</b><small>${esc(wr.category || '')} · ${scOf(wr)} puan · ${esc(wg ? wg[0] : 'hiçbir kural tutmadı → yedek cevap')}</small></div>
          <ol>${sample}</ol><small class="lab-w">${wr.reply.length} cevaptan biri rastgele gelir${wr.reply.length > 3 ? '; hepsi 📋 Bütün kurallar\'da' : ''}</small></div>
        ${wg === groups[3] && lab.mode === 'ev' && groups[4][1].length ? '<p class="about">🎭 Kişilik kuralı olaylarda yarı yarıya öne geçer; öbür yarısında Normal gruptaki en yüksek puanlı kural kazanır.</p>' : ''}
        <p class="about">📋 ${nAll} kural yarışıyor · 💬 ${nEx} ek baloncuk. Ayrıntılar yukarıdaki sekmelerde.</p>` : none;
      const ot = lab.otab || 'ozet';
      return `<div class="lab-seg sm">${[['ozet', '🏆 Özet'], ['kural', `📋 Bütün kurallar (${nAll})`], ['ek', `💬 Ek baloncuklar (${nEx})`]].map(([k, l]) => `<button type="button" data-labot="${k}" class="${ot === k ? 'on' : ''}">${l}</button>`).join('')}</div>`
        + (ot === 'kural' ? rulesHtml : ot === 'ek' ? (wl || '<div class="about">Bu mesajda / olayda ek baloncuk yok.</div>') : sum);
    };
    const draw = () => {
      const posEvs = evs.filter(e => (catOfEv(e).tags || []).includes(CHAT_TOP_TAG)), cur = evs.find(x => x.id === lab.ev), cum = cur && (cur.tags || []).some(t => low(t) === 'boşalma');
      // 🦄 fanteziler ve 🎭 roller (🏷️ roleplay) ayrı listelerde; ikisi de "şu an süren" fanteziyi seçer
      const isRole = e => (e.tags || []).some(t => low(t) === 'roleplay'), fants = evs.filter(e => isFant(e) && !isRole(e)), roles = evs.filter(e => isFant(e) && isRole(e));
      const fsel = (id, label, list, ph) => `<div class="field"><label>${label}</label><select id="${id}"><option value="">${ph}</option>${list.map(e => opt(e.id, lab.fant, `${e.emojis ? e.emojis + ' ' : ''}${e.title}`)).join('')}</select></div>`;
      const fantNow = lab.fant && evs.find(x => x.id === lab.fant);
      // 🔍 olay araması: her kelime adda, kategoride ya da bir etikette geçmeli; "#etiket" sadece o etiketi arar
      const evTags = [...new Set(evs.flatMap(e => (e.tags || []).map(low)))].sort((a, b) => a.localeCompare(b, 'tr'));
      const words = low(lab.evq || '').split(/\s+/).filter(Boolean);
      const evHit = e => { const tg = (e.tags || []).map(low), hay = `${low(e.title)} ${low(catOfEv(e).label + subTxt(e))} ${tg.join(' ')}`;
        return words.every(w => w[0] === '#' ? tg.includes(w.slice(1)) : hay.includes(w)); };
      const evList = words.length ? evs.filter(e => evHit(e) || e.id === lab.ev) : evs;
      const evLabel = e => `${e.title} · ${catOfEv(e).label || ''}${(e.tags || []).length ? ` · 🏷️ ${e.tags.join(', ')}` : ''}`;
      // 🗂️ liste kategori › alt-kategori başlıklarıyla (optgroup)
      const evOpts = list => { const by = new Map(); list.forEach(e => { const c = catOfEv(e); if (!by.has(c.id)) by.set(c.id, { c, xs: [] }); by.get(c.id).xs.push(e); });
        return [...by.values()].map(({ c, xs }) => (subGroups(c, xs) || [{ s: null, evs: xs }]).map(({ s, evs: ys }) => `<optgroup label="${esc(`${c.icon || ''} ${c.label || ''}${s ? ` › ${s.icon} ${s.label}` : ''}`)}">${ys.map(e => opt(e.id, lab.ev, evLabel(e))).join('')}</optgroup>`).join('')).join(''); };
      body.innerHTML = `
        <div class="lab-seg" style="margin-top:0">${[['msg', '💬 Mesaj'], ['ev', '📜 Olay'], ['st', '📊 Durum']].map(([k, l]) => `<button type="button" data-labm="${k}" class="${lab.mode === k ? 'on' : ''}">${l}</button>`).join('')}</div>
        ${lab.mode === 'msg' ? `<div class="field"><input id="labText" maxlength="200" value="${esc(lab.text)}" placeholder="ör. memelerin kaç beden · aç memeni · 18 santim aletim var"></div>` : ''}
        ${lab.mode === 'ev' ? `<div class="field"><input id="labEvQ" maxlength="60" value="${esc(lab.evq || '')}" placeholder="🔍 Olay ara: ad, kategori ya da etiket (ör. vampire · #halloween backward)" autocomplete="off"></div>
          <div class="lab-chips" style="margin:-4px 0 8px">${evTags.map(t => `<button type="button" class="lab-chip${words.includes('#' + t) ? ' on' : ''}" data-labtag="${esc(t)}">🏷️ ${esc(t)}</button>`).join('')}${words.length ? '<button type="button" class="lab-chip" data-labtag="">✕ temizle</button>' : ''}</div>
          <div class="field"><select id="labEv"><option value="">${words.length ? `Olay seç… (${evList.filter(e => evHit(e)).length} sonuç)` : 'Olay seç…'}</option>${evOpts(evList)}</select></div>
          ${cum || isFant(cur) ? `<div class="field"><label>${isFant(cur) ? 'Rol / fantezi hangi pozisyonun ortasında başladı?' : 'Hangi pozisyondayken?'}</label><select id="labPoz"><option value="">(yok)</option>${posEvs.map(e => opt(e.id, lab.poz, e.title)).join('')}</select></div>` : ''}
          ${isFant(cur) ? `<small class="lab-hint">Bu, ${esc(cur.title)} <b>başlarken</b> söyledikleri. Rol sürerken bir pozisyona ne dediğini görmek için olay olarak pozisyonu seç, aşağıdan rolü seç.${lab.poz ? '' : ' Önce bir pozisyon seçersen tek dokunuşla çevirebilirsin.'}</small>
            ${lab.poz ? `<button type="button" class="btn ghost block sm" data-labswap="1" style="margin:6px 0 10px">🔁 ${esc((evs.find(x => x.id === lab.poz) || {}).title || '')} olsun, ${esc(cur.title)} sürüyor olsun</button>` : ''}` : ''}
          ${cur && !isFant(cur) ? `${fsel('labRole', '🎭 Hangi rol sürüyor?', roles, '(rol yok)')}${fsel('labFant', '🦄 Hangi fantezi sürüyor?', fants, '(fantezi yok)')}
            ${fantNow ? `<small class="lab-hint">${fantNow.emojis || '🦄'} <b>${esc(fantNow.title)}</b> sürüyor: sohbette önce onun kuralları yarışır (aşağıda en üstte). <button type="button" class="lab-chip" data-labfx="1">✕ kaldır</button></small>` : ''}` : ''}` : ''}
        ${lab.mode === 'st' ? `<div class="field"><select id="labSt">${states.map(s => opt(s, lab.st, s)).join('')}</select></div>` : ''}
        ${lab.mode !== 'st' ? `<div class="lab-seg sm">${[['', 'Normal'], ['sever', '❤️ sever'], ['sevmez', '💔 sevmez']].map(([k, l]) => `<button type="button" data-labmood="${k}" class="${lab.mood === k ? 'on' : ''}">${l}</button>`).join('')}</div>` : ''}
        <div class="lab-out">${run()}</div>`;
      const on = (sel, ev, fn) => { const el = body.querySelector(sel); if (el) el[ev] = fn; };
      on('#labEv', 'onchange', e => { lab.ev = e.target.value; lab.poz = ''; draw(); });
      on('#labPoz', 'onchange', e => { lab.poz = e.target.value; draw(); });
      on('#labFant', 'onchange', e => { lab.fant = e.target.value; draw(); });
      on('#labRole', 'onchange', e => { lab.fant = e.target.value; draw(); });
      // 🔍 yazdıkça süzülür; imleç kutuda kalır. Tek sonuç kalınca o olay seçilir
      on('#labEvQ', 'oninput', e => {
        const v = e.target.value, at = e.target.selectionStart;
        lab.evq = v;
        draw();
        const n = body.querySelector('#labEvQ');
        if (n) { n.focus(); n.selectionStart = n.selectionEnd = at; }
        const sel = body.querySelector('#labEv'), hits = sel ? [...sel.options].filter(o => o.value) : [];
        if (hits.length === 1 && lab.ev !== hits[0].value) { lab.ev = hits[0].value; lab.poz = ''; draw(); const m = body.querySelector('#labEvQ'); if (m) { m.focus(); m.selectionStart = m.selectionEnd = at; } }
      });
      on('#labSt', 'onchange', e => { lab.st = e.target.value; draw(); });
      on('#labText', 'onchange', e => { lab.text = e.target.value; draw(); });
      const t = body.querySelector('#labText');
      if (t) t.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); lab.text = t.value; draw(); setTimeout(() => { const n = body.querySelector('#labText'); if (n) { n.focus(); n.selectionStart = n.selectionEnd = n.value.length; } }, 0); } };
    };
    body.onclick = e => {
      const m = e.target.closest('[data-labm]'), md = e.target.closest('[data-labmood]');
      // 🔁 seçili pozisyon olay olur, seçili rol / fantezi "süren" olur
      if (e.target.closest('[data-labswap]')) { lab.fant = lab.ev; lab.ev = lab.poz; lab.poz = ''; draw(); }
      if (e.target.closest('[data-labfx]')) { lab.fant = ''; draw(); }
      // 🏷️ etiket çipi aramaya "#etiket" ekler / çıkarır; boş çip aramayı temizler
      const tg = e.target.closest('[data-labtag]');
      if (tg) {
        const t = tg.dataset.labtag, ws = low(lab.evq || '').split(/\s+/).filter(Boolean);
        lab.evq = !t ? '' : ws.includes('#' + t) ? ws.filter(w => w !== '#' + t).join(' ') : [...ws, '#' + t].join(' ');
        draw();
      }
      if (m) { lab.mode = m.dataset.labm; draw(); }
      if (md) { lab.mood = md.dataset.labmood; draw(); }
      const ot = e.target.closest('[data-labot]');
      if (ot) { lab.otab = ot.dataset.labot; draw(); }
    };
    drawChar();
    draw();
    drawMiss();
  }
  /* 🧪 Deneyler: hepsi tek listede (#/deneyler merkezi, her deneyin üstünde ortak sekme çubuğu + ❓ nasıl kullanılır).
   * [rota, ikon, ad, grup, kısa, adımlar, ne zaman, ilgili kitap kısımları (BOOK_PARTS id)] */
  const LAB_GROUPS = [['konus', '🤖 Konuşma'], ['olay', '🎬 Olaylar'], ['kar', '👗 Kıyafet ve ilan'], ['bakim', '⚙️ Bakım ve test']];
  const LABS = [
    ['deney', '🧪', 'Bot deneyi', 'konus', 'Bir mesaj, olay ya da durum ver; karakterin söyleyebileceği bütün cevapları ve sohbette hangisinin kazanacağını gör.',
      ['Üstte 👤 deney karakterini kur: kayıtlı birinden kopyala, 🎲 rastgele ya da ↺ boş başla. 🧬 Özellikler, ❤️ / 💔, ✅ / 🚫, 👗 Giyim ve 📊 Değerler sekmelerinden değiştir. Kayıtlı karakterin değişmez.',
        '💬 Mesaj yaz (Enter), 📜 olay seç (bir fantezi ya da rol sürüyorsa onu da seç) ya da 📊 bir durum seç. ❤️ sever / 💔 sevmez ile karakterin o olaya bakışını değiştir.',
        'Sonuç üç sekmede: 🏆 Özet sohbette büyük ihtimalle kazanacak kuralı ve örnek cevabı, 📋 Bütün kurallar puanlarıyla yarışan her kuralı, 💬 Ek baloncuklar kıyafet, kilo, boyut, meslek, site ve baskınlık eklerini gösterir.',
        'En altta 📭 Eksik cevaplar: sohbette hiçbir kuralın tutmadığı mesajların. Dokun, burada dene; sonra Bot editöründe kuralını yaz.'],
      'Karakter beklemediğin bir şey dediğinde, yeni bir kural yazmadan önce ya da bir özelliğin cevabı nasıl değiştirdiğini görmek istediğinde.', ['bot', 'yedek', 'kisilik']],
    ['botsaglik', '🩺', 'Bot sağlığı', 'konus', 'Hangi kural sohbette kaç kez kazandı, hangileri hiç kazanmadı, hangileri aynı şartla birbirini gölgeliyor ya da aynı cevabı veriyor.',
      ['Sohbet ettikçe kazanan kurallar sayılır (bu tarayıcıda). 🏆 en çok kazananlar ve 🗂️ kategorilere göre oran.', '💤 hiç kazanmayan, 👥 aynı şartlı, 🔁 aynı cevaplı ve 🕳️ boş kuralları aç; düzeltmeyi 🤖 Bot editöründe yap.', '📭 Eksik cevaplar: karakterin anlamadığı mesajlar; dokun, 🧪 Bot deneyinde dene. ↺ sayacı sıfırlar.'],
      'Kural yazmadan ya da silmeden önce, botun neden hep aynı şeyi söylediğini merak ettiğinde.', ['bot', 'yedek']],
    ['gundem', '📅', 'Gündem deneyi', 'konus', 'Onun gündemi: hayatındaki konular adım adım nasıl ilerler, ne sorar, hangi gündelik ana davet eder ve ✨ değişim gündemleri karakterini nasıl değiştirir (saç, estetik, evlilik, boşanma…).',
      ['Üstten bir karakter seç: hangi konuların ona uygun olduğu (✅) ya da şartı tutmadığı (🚫) görünür. Karakterin değişmez, deney bir kopyada çalışır.',
        '🎭 Soru tarzı karakterin kişiliğinden gelir; başka bir tarzı denemek için 🎭 listesinden seç. ✨ adımlarının altında 📸 değişim fotoğrafı.',
        'Bir konuya dokun: bütün adımları, onun cümleleri, ❔ / 🗳️ soruları ve ☕ davetleriyle açılır.',
        '🗳️ Hayır de anahtarını aç: değişim adımında vazgeçişi gör. 🎨 saç rengi seç: önerdiğin renge boyatır.',
        '✨ adımlarında özelliğin önce / sonra değeri yazar. Altta seçili karakterin süren gündemi ve gündemle değişenleri.'],
      'Karakterinin kendi hayatında neler yaşayabileceğini, bir değişimin (ör. göğüs estetiği) ne zaman ve nasıl olacağını görmek istediğinde.', ['hafiza', 'kisilik']],
    ['mesajlarim', '🗣️', 'Benim mesajlarım', 'konus', 'Bir olayı tetikleyince olay kartının altına senin ağzından yazılan otomatik mesajlar.',
      ['Sohbette ⋮ → 🗣️ Olay mesajlarım açık olmalı; kapalıysa bu mesajlar yazılmaz.', '🔍 kutusuna olay adını yaz, karta dokun: o olayda yazılabilecek bütün mesajlar açılır.',
        '{o} karakterin adı; {gogus} {kalca} onun boyutuna, {sik} senin 🍆 Dick Size\'ına göre dolar.'],
      'Olay kartının altına ne yazılacağını önceden görmek istediğinde.', ['olay', 'seans']],
    ['olaylar', '📜', 'Olay rehberi', 'olay', 'Bütün olaylar tek sayfada: her biri nasıl tetiklenir, sonuçları neler.',
      ['🔍 kutusuna olay ya da kategori adı yaz (Türkçe harfsiz de olur).', 'Her kartta tetikleyiciler yazar: 📜 elle, 🗣️ komut, ❔ karakterin sorusu, 🔄 başka bir pozisyondan, 💡 Lia.',
        'Karta dokun: sonuç metinleri açılır. 🗣️ düğmesi o olaydaki senin mesajlarını gösterir.'],
      'Bir olayı nasıl başlatacağını ya da ne yaptığını bilmediğinde.', ['olay', 'komut', 'hafiza']],
    ['kombo', '🔗', 'Kombo deneyi', 'olay', 'Olayları sırayla dizip hangi adımda hangi 🔗 kombonun ya da 🧠 hafıza kuralının tutacağını gör.',
      ['🔗 Kombolar kartında bir komboya dokun: o komboyu tutturan rastgele bir örnek dizi kurulur (tekrar dokun, başka örnek).',
        'Ya da 🔍 kutusuna olay adı yaz, sonuca dokun: olay dizinin sonuna eklenir. ✕ ile adımı sil, ↺ ile baştan başla.',
        'Her adımın yanında o anda tutan kural, etkisi ve karakterin cümlesi yazar. 🔗 Kombolar kartında her kombo için kaçıncı adımda olduğun ve sıradaki adım görünür.'],
      'Bir komboyu sohbette denemeden önce sırasını görmek ya da beklediğin kombo neden tutmadı diye bakmak istediğinde.', ['hafiza', 'seans']],
    ['sahne', '🎬', 'Sahne deneyi', 'olay', 'Bir 🎬 sahne seç, adımlarını tıklayarak oyna; sayaç, sıra cezası, bozulma ve 🏁 bitiş ödülü sohbetteki gibi hesaplanır.',
      ['Üstten bir sahne seç.', 'Önce açılış olayına dokun, sonra adımlara ve 🏁 bitişe. Sıralı sahnede sırayı karıştırırsan ödül yarıya iner.',
        '✳️ Alakasız olay, 🏷️ Başka mekânın olayı ve 🗺️ Mekân değişti düğmeleriyle sahnenin nasıl bozulduğunu dene. ↺ ile baştan başla.',
        '⚠️ işaretli adımın olayı bulunamadı demektir: o sahne sohbette tamamlanamaz.',
        'Her satırın altında 💗 onun o anki cümlesi yazar; 💬 Onun cümleleri kutusunda teklifi ve sahneye özel cümleleri var.'],
      'Yeni bir sahneyi sohbette denemeden önce ya da bir sahne neden bozuldu diye bakmak istediğinde.', ['hafiza']],
    ['kesinti', '📱', 'Kesinti deneyi', 'olay', 'Fantezi sürerken gelen özel kesintiler (süt devrildi, kocası arıyor…) ve karakterin cevapları.',
      ['Bir fantezi seç.', '🎲 Kesinti oldur: o fanteziye ait rastgele bir durum ve karakterin cevabı.', 'Altta o fantezinin bütün durumları; dokun, bütün cevaplar açılır.'],
      'Kesintilerin nasıl geldiğini merak ettiğinde. Sohbette ⋯ Diğer → 📱 Kesintiler açık olmalı.', ['fantezi', 'gece']],
    ['durum', '📰', 'Durum deneyi', 'olay', 'Sohbete düşen 📰 durum notları: eşik geçince gelenler (bitiş, soyunma, Zevk, mod, iz, pil, Güven / Aşk, ara) ve onun 👀 hareketleri (sorarken, önerirken, övünce, kendiliğinden).',
      ['📊 Eşik notları kartında bir türe dokun: sohbetteki gibi örnek bir not gelir; yeniden dokun, başka örnek.',
        '🎚️ Eşik dene: 🥴 Zevk, 🤝 Güven ve ❤️ Aşk için önce / sonra değerini yaz; hangi eşiğin geçildiği ve gelecek not hemen görünür.',
        '👀 Hareketler: bir durum seç, 🫣 çıplak ve 🔥 sevişirken anahtarlarını aç kapa, 🎲 Dene. Altta o durumun bütün hareketleri.',
        'Üstteki düğmeyle sohbetteki 📰 Durum kartları ayarını (Kapalı / Az / Çok) buradan da değiştirirsin.'],
      'Durum notlarının ne zaman ve nasıl geldiğini görmek ya da Az / Çok ayarına karar vermek istediğinde.', ['carmen']],
    ['lezbiyen', '👩‍❤️‍👩', 'Lezbiyen deneyi', 'olay', 'Kadın profilinde lezbiyen olayları: senin mesajların, onun 🌸 Tecrübe\'ne ve ⏱️ Dayanıklılık\'ına göre cevapları ve 🥴 Zevk hızı.',
      ['🌸 Tecrübe ve ⏱️ Dayanıklılık seç (profilin değişmez).', '💋 Ön sevişme ya da 🌊 bitiş olaylarından birine dokun.',
        '🎲 Dene: o olayda senin bir mesajın ve onun cevabı. Altında bütün mesajlar ve cevaplar listelenir.'],
      'Kadın profiliyle sohbete başlamadan önce ya da Tecrübe / Dayanıklılık seçiminin cevapları nasıl değiştirdiğini görmek istediğinde.', ['lezbiyen', 'seans']],
    ['kiyafet', '👗', 'Kıyafet deneyi', 'kar', 'Bir kombin ya da kostüm giydir; giyince, gösterince, çıkarınca ve boşalınca gelen cümleleri dene.',
      ['🧥 Giydir: 🎲 rastgele kombin, karakterinin kıyafeti, 🎭 fantezi kostümü ya da parça parça.', 'Göğüs ya da kalça bu sohbette açıldıysa (soyunduysa) işaretle.',
        '🎲 Dene: ne giyiyorsun, göster, çıkar ya da bir boşalma seç; o anki kıyafete göre onun ve senin cümlen gelir.', 'Altta giyilen her parçanın bütün cümleleri.'],
      'Kıyafetin sohbeti nasıl değiştirdiğini görmek istediğinde.', ['carmen', 'bdsm', 'seans']],
    ['ilankural', '📋', 'İlan kuralı deneyi', 'kar', 'Carmen.com, Gothic.com ve Meisove.com ilanlarındaki 📋 Kurallar yazıları.',
      ['Site seç.', '🛡️ Korunma iznini ve 💦 içe boşalma isteğini seç (Carmen.com\'da 💍 Hotwife ilanı da).', '🎲 Başka bir kız: aynı seçimle başka bir ilanın yazacağı satırlar.'],
      'Bir ilandaki kuralların neden öyle yazdığını merak ettiğinde.', ['internet', 'seans']],
    ['fansfoto', '📸', 'CarmenFans foto deneyi', 'kar', 'CarmenFans gönderilerinin altındaki "📸 ne yapıyorum" satırları: hangi fotoğrafa hangi satır geldi, satır nereden geldi.',
      ['Üstten bir üretici seç ya da 🎲 Başka bir kız.', '📷 Gönderiler: sıra, 🆓 ücretsiz, 🔁 tekrar kullanılan fotoğraf, 📝 yazı gönderisi; her satırın altında ↳ kaynağı.',
        '🧩 Satır havuzu: sevdiği olay türleri (hangi olaylardan), göğüs / kalça bedeni, haftanın kostümü, hotwife; 💤 tetiklenmeyen türler.',
        '🎥 Video altyazıları: her 💎 videonun zamana bağlı satırları ve kaynağı; ▶ Oynat ile izle.'],
      'Bir CarmenFans gönderisinin altındaki satırın neden öyle yazdığını merak ettiğinde.', ['internet']],
    ['fotodeney', '📸', 'Foto Deneyleri', 'kar', 'Sohbette resim yerine gelen anlatımlı fotoğraflar: hangi mesaj foto ister, seviye nasıl hesaplanır, hangi mekan ve beden cümlesi gelir.',
      ['Üstten bir karakter seç: kişiliği ve değerleri 🔥 seviyesini gösterir.', 'Tür, seviye, sebep (istek, sürpriz, övgü…) ve mekan seç, 📸 Çek.', '💬 Mesaj dene: yazdığın şey foto isteği mi, sürpriz mi, övgü mü; hangi tür.', 'Altta bütün türler, kareler, mekanlar ve fotoğraftan önceki mesajlar.'],
      'Sohbette gelen bir fotoğrafın neden öyle olduğunu ya da foto istemek için ne yazacağını merak ettiğinde.', ['carmen', 'seans']],
    ['sonuc', '🎲', 'Sonuç deneyi', 'olay', 'Bir olayın bütün sonuçları: yüzdeleri, 🔒 şartları, 📈 etkileri ve ↪ ardından gelen olay. Neler olursa ne sonuçlanır, zar atıp gör.',
      ['Üstten bir karakter seç: 🌱 doğurganlığı ve 🩸 döngü günü hamilelik yüzdesini, 📊 değerleri şartları değiştirir (karakterin değişmez).',
        '🔍 kutusuna olay adı yaz ya da 👶 / 🎈 önerilerinden birine dokun.',
        'Şartlarda geçen olayları 📜 oldu / olmadı diye aç kapa: hangi sonucun açılıp kapandığı hemen görünür.',
        '🎲 Zar at: sohbetteki gibi tek sonuç. 🔁 1000 kez at: her sonucun gerçekte ne sıklıkla geldiği.'],
      'Bir olayın (ör. Vaginal Creampie) ne zaman hamile bıraktığını, kondomun neyi engellediğini ya da bir sonucun neden hiç gelmediğini görmek istediğinde.', ['olay', 'seans']],
    ['sahneyap', '✏️', 'Sahne yap', 'olay', 'Kendi 🎬 sahneni kur: açılış olayı, adımlar ve bitiş. Sohbette 🎬 şeridinde ve 🎓 CarmenEvents\'te ✏️ Benim sahnelerim altında görünür.',
      ['Ad ve simge yaz.', '🚪 Açılış olayını listeden seç (yazmaya başla, öneriler çıkar).', '👣 Adımları tek tek ekle; ✕ ile çıkar. İstersen 🏁 bitiş olayı seç.', '🔀 Serbest: kaç adım yeteceğini yaz · ➡️ Sırayla: adımların hepsi sırayla.', '💾 Kaydet. 🎓 CarmenEvents\'te aç ile sahne sayfasını gör; ✏️ Düzenle ve 🗑️ Sil.'],
      'Hazır sahnelerde istediğin sırayı bulamadığında.', ['hafiza', 'c3']],
    ['duman', '🧯', 'Duman testi', 'bakim', 'Uygulamanın ana sayfalarını, sitelerini, kitaplarını ve deneylerini sırayla açar; hata veren ya da boş kalan sayfaları raporlar.',
      ['🧯 Testi başlat\'a dokun. Sayfalar kendiliğinden sırayla açılır, alttaki şeritte ilerleme görünür. ⏹️ ile durdurabilirsin.',
        'Bitince bu sayfaya dönülür: ✅ sorunsuz, ❌ hata veren sayfalar ve hata mesajları.', 'Sohbet sayfaları açılmaz; karakterlerin ve sohbetlerin değişmez.'],
      'Bir güncellemeden sonra ya da bir sayfa bozuk göründüğünde.', ['c3']],
    ['dogrula', '🩺', 'Veri doğrulayıcı', 'bakim', 'Olay, sahne, bölüm ve bot verisini tarar: tekrarlar, kırık bağlantılar, eksik anlatımlar ve eksik İngilizce.',
      ['Sayfa açılınca tarama yapılır. Her kontrol bir kart: ✅ temiz ya da ⚠️ kaç sorun olduğu.', 'Karta dokun: sorunlu kayıtların listesi (ilk 60) açılır.', '🔄 ile yeniden tara (Monia\'da olay ekledikten sonra).'],
      'Yeni olay ya da sahne ekledikten sonra, ya da bir olay sohbette hiç gelmiyorsa.', ['c3', 'olay', 'hafiza']],
    ['figur', '🧍', '2D figür', 'kar', 'Deneysel: karakterler kare fotoğraf yerine çizilmiş yüzü ve vücut hatlarıyla 2D figür; yürür, el sallar, telefona bakar, içer, dans eder, oturur.',
      ['Üstten bir karakter seç: boy, vücut tipi, kilo, göğüs, kalça, bel, bacak, ten, saç, göz, dudak, tarz, makyaj, izler ve aksesuarlar özelliklerinden; kıyafet renkleri karakterin renklerinden gelir.', 'Poz seç; ↔ ile yönünü çevir, 🔍 Yakın ile yüze yaklaş, 🐢 Hız ile animasyonu yavaşlat. 🎞️ Bütün pozlar şeridinde aynı karakter her pozda.',
        '✏️ Kendi karakterim: cinsiyet, her özellik, ön saç, kıyafet renkleri, izler / aksesuarlar ve 🤰 hamileliği tek tek seç; 🎲 Rastgele ya da ↺ Sıfırla. Kayıtlı bir karakteri seçip ✏️ Bu karakteri düzenle ile kopyasından başlayabilirsin.',
        '🚶 Sokak: rastgele karakterler yürür ve durur; 🎲 ile başkaları gelir.', '🏙️ Şehirde dene anahtarını açarsan şehirde de kare yerine 2D figür çizilir (bu tarayıcıda).'],
      'Şehrin daha canlı görünmesini denemek istediğinde.', []]
  ];
  const labPartLink = id => { const p = BOOK_PARTS[id]; if (!p) return ''; const [v, j] = bookPos(id); return `<a href="#/kitap/${v}/${j}">${p.icon} ${esc(p.title)}</a>`; };
  // ortak üst kısım: bütün deneyler arasında sekme + bu deneyin ❓ nasıl kullanılır kutusu
  function labNav(cur) {
    const L = LABS.find(x => x[0] === cur);
    return `<div class="lab-chips" style="margin:10px 0 0;flex-wrap:nowrap;overflow-x:auto;padding-bottom:2px"><a class="lab-chip" href="#/deneyler" style="flex:none">🧪 Bütün deneyler</a>${LABS.map(([r, ic, t]) => `<a class="lab-chip${r === cur ? ' on' : ''}" href="#/${r}" style="flex:none">${ic} ${esc(t)}</a>`).join('')}</div>
      ${L ? `<details class="card" style="margin-top:10px"><summary style="cursor:pointer"><b>❓ Nasıl kullanılır</b> <small>· ${esc(L[4])}</small></summary>
        <ol>${L[5].map(s => `<li>${s}</li>`).join('')}</ol><p><b>📌 Ne zaman:</b> ${L[6]}</p>${L[7].length ? `<p><b>📚 İlgili:</b> ${L[7].map(labPartLink).filter(Boolean).join(' · ')}</p>` : ''}<small class="lab-hint">Deneyler sohbetlerini ve karakterlerini değiştirmez.</small></details>` : ''}`;
  }
  // 🧪 Deney merkezi (#/deneyler)
  function renderLabHub() {
    view.innerHTML = `<div class="page-pad narrow monia">${pageHero('deneyler', '🧪', 'Deneyler', [`${LABS.length} deney`, 'sohbete dokunmaz'], '', { back: '#/guide' })}
      <div class="about card" style="margin-top:10px">Deneylerde bir şeyi sohbete yazmadan önce denersin: karakterin ne cevap vereceği, bir olayın nasıl başladığı, kıyafetin ve ilanın ne söylediği. Sohbetlerin ve karakterlerin hiç değişmez. Her deneyin üstündeki çubukla ötekine geçebilirsin.</div>
      ${LAB_GROUPS.map(([g, h]) => `<div class="sec-title">${h}</div>${LABS.filter(x => x[3] === g).map(([r, ic, t, , s, steps, when, parts]) => `<div class="card" style="margin-top:10px">
        <div class="sec-title" style="margin-top:0">${ic} ${esc(t)}</div><p>${s}</p><p class="about"><b>📌 Ne zaman:</b> ${when}</p>
        <details><summary style="cursor:pointer"><b>👣 Adım adım</b></summary><ol>${steps.map(x => `<li>${x}</li>`).join('')}</ol></details>
        ${parts.length ? `<p class="about">📚 ${parts.map(labPartLink).filter(Boolean).join(' · ')}</p>` : ''}
        <a class="btn primary block sm" href="#/${r}">${ic} ${esc(t)} aç ›</a></div>`).join('')}`).join('')}</div>`;
  }
  /* 🧍 2D figür deneyi (#/figur): js/figure.js Stories.Fig; 🏙️ anahtarı localStorage amor-stories:fig2d (city.js okur) */
  // figürü belirleyen özellik grupları (traits.js id) ve kullanılan çoklu özellikler; olmayan "🎲" (id'ye göre sabit tahmin)
  const FIG_GS = ['height', 'bodytype', 'weight', 'boob', 'butt', 'waist', 'legs', 'skin', 'haircolor', 'hairlength', 'hairtexture', 'hairstyle', 'hairdye', 'eyecolor', 'faceshape', 'eyeshape', 'nose', 'brows', 'cheeks', 'chin', 'lips', 'fashion'];
  const FIG_MULTI = ['Breast Implants', 'Butt Implants', 'Freckles', 'Dimples', 'Beauty Mark', 'Tattoo', 'Nose Piercing', 'Navel Piercing', 'Nipple Piercing', 'Septum Piercing', 'Lip Piercing', 'Eyebrow Piercing', 'Cartilage Piercing', 'Glasses', 'Braces', 'Earrings', 'Hoop Earrings', 'Drop Earrings', 'Pearl Earrings', 'Ear Cuff', 'Necklace', 'Pearl Necklace', 'Initial Necklace', 'Locket', 'Layered Chains', 'Statement Necklace', 'Choker', 'Bracelet', 'Watch', 'Belly Chain', 'Navel Dangle', 'Nipple Rings', 'Nipple Chain', 'Hair Clip', 'Hair Ribbon', 'Hair Flower', 'Hairpins', 'Heavy Makeup', 'Light Makeup', 'No Makeup', 'Lash Extensions'];
  const figGroup = g => g.label.replace(/^[^\p{L}\p{N}]+/u, '').trim();
  const figGroups = () => FIG_GS.map(id => Stories.Traits.groups.find(g => g.id === id)).filter(Boolean);
  const figInfo = c => `${figGroups().map(g => { const v = cmTrait(c, figGroup(g)); return `<span class="lab-chip${v ? ' on' : ''}">${esc(figGroup(g))}: ${esc(v || '🎲')}</span>`; }).join('')}${(c.traits || []).filter(x => FIG_MULTI.includes(x)).map(x => `<span class="lab-chip on">${esc(x)}</span>`).join('')}${Object.values(c.outfit || {}).map(id => ((Stories.CLOTHES || { items: [] }).items.find(i => i.id === id))).filter(Boolean).map(i => `<span class="lab-chip on">${i.emoji} ${esc(i.name)}</span>`).join('')}`;
  const FIG_POSE = { idle: '🧍 Duruyor', walk: '🚶 Yürüyor', wave: '👋 El sallıyor', phone: '📱 Telefonda', drink: '☕ İçiyor', dance: '💃 Dans', sit: '🪑 Oturuyor',
    smile: '😊 Gülümse', hip: '💁 Elini beline', hair: '💇 Saçına dokun', chin: '🤔 Eli çenede', kiss: '😘 Öpücük', shy: '☺️ Utangaç', cross: '🙅 Kollar bağlı', selfie: '🤳 Selfie',
    lean: '🧱 Duvara yaslan', head: '🙆 Eller başın arkasında', over: '↪️ Omzunun üstünden', twirl: '🌀 Saçıyla oyna', blow: '💋 Öpücük gönder', heart: '🫶 Kalp', peace: '✌️ Barış',
    laugh: '😂 Kahkaha', think: '💭 Düşünceli', bend: '🙇 Öne eğil', stretch: '🙌 Gerin', kneel: '🧎 Diz çök', floor: '🧘 Bağdaş', lie: '🛏️ Uzan',
    pinup: '💋 Pin-up', arch: '🔥 Kavis', tease: '😏 Omuzdan bakış', squat: '🧎‍♀️ Çömel', kneelarch: '🌹 Dizüstü kavis', lounge: '🛋️ Uzanmış', bendkiss: '😘 Eğilip öpücük', legup: '🦩 Bacak kaldır',
    sidestand: '👤 Yandan duruş', sidearch: '🔥 Yandan kavis', sidesquat: '👤 Yandan çömel', sidekneel: '👤 Yandan diz çök', sidesit: '👤 Yerde yaslan', sidelean: '👤 Yandan eğil',
    back: '🔙 Arkadan bakış', backarch: '🔙 Arkadan kavis', backkneel: '🔙 Arkadan diz çök', three: '↗️ ¾ duruş', threehair: '↗️ ¾ saçta el',
    bendlook: '🙇‍♀️ Eğilip bak', selfiehigh: '🤳 Yukarıdan selfie', mirror: '🪞 Ayna selfiesi', table: '🍽️ Masaya eğil', prone: '🛏️ Yüzüstü uzan', wall: '🧱 Ayağı duvarda' };
  // 🧪 #/figur poz grupları (grupta olmayan yeni poz ilk gruba eklenir)
  const FIG_PG = [['🚶 Hareket', ['idle', 'walk', 'wave', 'phone', 'drink', 'dance', 'sit']],
    ['💁 Jest', ['smile', 'hip', 'hair', 'chin', 'kiss', 'shy', 'cross', 'selfie', 'selfiehigh', 'mirror', 'lean', 'head', 'over', 'twirl', 'blow', 'heart', 'peace', 'laugh', 'think', 'stretch']],
    ['🧎 Yerde', ['kneel', 'floor', 'lie', 'squat', 'prone', 'bend', 'bendlook', 'table']],
    ['💋 Seksi', ['pinup', 'arch', 'tease', 'kneelarch', 'lounge', 'bendkiss', 'legup', 'wall']],
    ['👤 Yandan / arkadan', ['sidestand', 'sidearch', 'sidesquat', 'sidekneel', 'sidesit', 'sidelean', 'back', 'backarch', 'backkneel', 'three', 'threehair']]];
  // 👙 soyunma (lab testleri): çıkarılan yuvalar figure.js outfitOf'ta c.outfit._off ile silinir; bikini = sütyen + tanga yuvasında bikini parçaları
  const FIG_UND = [['', '👗 Giyinik'], ['top', '👚 Üstünü çıkar'], ['bot', '👖 Altını çıkar'], ['under', '🩲 İç çamaşırı'], ['bikini', '👙 Bikini'], ['nude', '🫥 Çıplak']];
  const figUnd = (c, k) => {
    if (!c || !k) return c;
    const o = { ...(c.outfit || {}) }, isB = id => /bikini|brezilya|yuksekbel|alt$|bandeau|halterbikini/.test(id || '');
    const off = o._off || [], out = k === 'nude' ? { corap: o.corap, tasma: o.tasma, shoe: 'barefoot', _bare: 1, _nude: 1 } : k === 'top' ? { ...o, _off: [...off, 'ust', 'elbise'] } : k === 'bot' ? { ...o, _off: [...off, 'alt', 'elbise'] } : k === 'under' ? { ...o, _off: [...off, 'ust', 'alt', 'elbise'] }
      : { sutyen: isB(o.sutyen) ? o.sutyen : 'ucgenbikini', tanga: isB(o.tanga) ? o.tanga : 'iplialt', shoe: 'barefoot', _bare: 1 };
    return { ...c, outfit: out };
  };
  const FIG_EX = { auto: '🎭 Ruh hâline göre', neutral: '😐 Sakin', smile: '😊 Gülümseme', soft: '🙂 Hafif gülümseme', laugh: '😂 Kahkaha', smirk: '😏 Yarım gülüş', wink: '😉 Göz kırpma', pout: '😗 Dudak büzme',
    kiss: '😘 Öpücük', surprised: '😮 Şaşkın', shy: '☺️ Utangaç', sad: '😔 Üzgün', cry: '😢 Ağlıyor', angry: '😠 Kızgın', sleepy: '😴 Uykulu', flirt: '😌 Baştan çıkarıcı', tongue: '😜 Dil çıkarma',
    flushed: '🥵 Kızarmış', yawn: '🥱 Esneme' };
  const FIG_FR = { head: '🙂 Baş-omuz', half: '👗 Bel üstü', full: '🧍 Boy' };
  const FIG_SC = { auto: '📍 Bulunduğu yer', studio: '📷 Stüdyo', home: '🏠 Ev', bedroom: '🛏️ Yatak odası', bathroom: '🛁 Banyo', kitchen: '🍳 Mutfak', car: '🚗 Araba', hotel: '🏨 Otel', cafe: '☕ Kafe', office: '🏢 Ofis', school: '🏫 Okul', gym: '🏋️ Spor salonu', spa: '💆 Spa', hospital: '🏥 Hastane', police: '🚓 Karakol',
    mall: '🛍️ AVM', pub: '🍺 Pub', club: '🪩 Gece kulübü', casino: '🎰 Gazino', cinema: '🎬 Sinema', church: '⛪ Kilise', park: '🌳 Park', beach: '🏖️ Sahil', fair: '🎡 Lunapark', farm: '🚜 Çiftlik' };
  const FIG_HF = [['', '🎲'], ['-', '—'], ['bangs', 'Kâkül'], ['side', 'Yandan'], ['middle', 'Ortadan'], ['curtain', 'Perde kâkül'], ['swept', 'Yana tarama'], ['wispy', 'Seyrek kâkül']];
  const figCity = v => { try { if (v !== undefined) localStorage.setItem('amor-stories:fig2d', v ? '1' : '0'); return localStorage.getItem('amor-stories:fig2d') !== '0'; } catch (e) { return true; } };
  // ✏️ kendi karakterin (bu tarayıcıda): { traits, colors, male, hamile, hf }
  const figCustom = v => { try { if (v) localStorage.setItem('amor-stories:figcustom', JSON.stringify(v)); return JSON.parse(localStorage.getItem('amor-stories:figcustom')) || null; } catch (e) { return v || null; } };
  const figBlank = () => ({ traits: [], colors: ['#ff6fa8', '#3f51b5'], male: false, hamile: false, hf: '' });
  // — (hiçbir şey): özellikte rastgele tahmin yerine nötr değer (ya da hiç), kıyafette o yuva boş, ayakkabıda yalınayak, ön saçta geriye taranmış
  const FIG_NONE = { Height: 'Average', 'Skin Tone': 'Fair', 'Hair Color': 'Brown', 'Hair Length': 'Shoulder', 'Hair Texture': 'Straight', Hairstyle: 'Loose', 'Eye Color': 'Brown',
    'Face Shape': 'Oval', 'Eye Shape': 'Almond', Nose: 'Straight', Brows: 'Natural', 'Lip Shape': 'Natural', Style: 'Casual' };
  const figNoneT = ts => ts.flatMap(x => { const m = /^([^:]+):\s*-$/.exec(x); return !m ? [x] : FIG_NONE[m[1]] ? [`${m[1]}: ${FIG_NONE[m[1]]}`] : []; });
  // sütyen / külotta "—" (boş) da yok demek: tarzın varsayılan iç çamaşırı eklenmez
  // v1301: '' (🎲) yazılmaz — figür yazılmış boş yuvayı "bilerek çıkarılmış" sayar, 🎲 tarzdan gelsin
  const figNoneO = o => { const r = {}, off = []; Object.entries(o || {}).forEach(([k, v]) => { if (v === '') return; if (v !== '-') r[k] = v; else if (k === 'shoe') r.shoe = 'barefoot'; else off.push(k); });
    ['sutyen', 'tanga'].forEach(k => { if (!r[k]) off.push(k); }); if (off.length) r._off = [...(r._off || []), ...off];
    // sütyen / külot "—" ise üst / alt çıkınca altında iç çamaşırı belirmez (çıplak)
    if (!r.sutyen && !r.tanga) r._nude = 1; return r; };
  const figChar = u => ({ id: 'fig-custom', name: 'Kendi karakterim', traits: figNoneT(u.traits), colors: u.colors, male: u.male, hairFront: u.hf === '-' ? 'slick' : u.hf || undefined, fields: { hamile: u.hamile }, outfit: figNoneO(u.outfit) });
  // 👗 kıyafet: clothes.js yuvaları (c.outfit ile aynı); üst / alt / elbise boşsa 👗 Style'dan, ayakkabı figure.js'den
  const FIG_SLOTS = ['ust', 'alt', 'elbise', 'sutyen', 'tanga', 'corap', 'tasma'];
  const FIG_SHOE = { sneakers: 'Spor ayakkabı', heels: 'Topuklu', boots: 'Bot', flats: 'Babet', barefoot: 'Yalınayak' };
  // 👚 Studio Kıyafet paneli kayıtlı karakteri giydirince uygulama kaydı (renderFigLab içindeki save Studio'nun kendi kaydı)
  const figSaveApp = () => save();
  const FIG_CLS = [['g', '👕 Günlük'], ['i', '🔥 İddialı'], ['k', '🎭 Kostüm']];
  const figClothes = () => { const C = Stories.CLOTHES || { slots: [], items: [] }; return FIG_SLOTS.map(id => { const s = C.slots.find(x => x.id === id); return s && [id, `${s.icon} ${s.label}`, C.items.filter(i => i.slot === id)]; }).filter(Boolean); };
  function renderFigLab() {
    const F = Stories.Fig, list = chars(), st = ui.fig = ui.fig || { pose: 'walk', dir: 1, id: '', speed: 1, zoom: false };
    let cu = st.cu = st.cu || figCustom() || figBlank();
    if (st.id && !list.some(c => c.id === st.id)) st.id = '';
    const allP = [...F.POSES, ...F.PORTRAIT.filter(p => !F.POSES.includes(p))], inG = new Set(FIG_PG.flatMap(x => x[1]));
    const pg = FIG_PG.map(([l, ps], i) => [l, [...ps.filter(p => allP.includes(p)), ...(i ? [] : allP.filter(p => !inG.has(p)))]]);
    if (st.pg === undefined) st.pg = Math.max(0, pg.findIndex(x => x[1].includes(st.pose)));
    const cur = () => figUnd(st.id ? list.find(c => c.id === st.id) : figChar(cu), st.und);
    const builder = () => `<div class="lab-chips" style="margin:0 0 8px">${[[false, '♀ Kadın'], [true, '♂ Erkek']].map(([m, l]) => `<button type="button" class="lab-chip${!!cu.male === m ? ' on' : ''}" data-fgm="${m ? 1 : 0}">${l}</button>`).join('')}</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px">${figGroups().map(g => { const v = cmTrait({ traits: cu.traits }, figGroup(g)); return `<label class="no-i18n" style="display:flex;flex-direction:column;gap:3px;font-size:12px"><b>${esc(g.label)}</b><select data-fgg="${esc(figGroup(g))}"><option value="">🎲</option><option value="-"${v === '-' ? ' selected' : ''}>—</option>${g.items.map(x => `<option${x === v ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select></label>`; }).join('')}
        <label style="display:flex;flex-direction:column;gap:3px;font-size:12px"><b>💇 Ön saç</b><select id="fgHf">${FIG_HF.map(([k, l]) => `<option value="${k}"${(cu.hf || '') === k ? ' selected' : ''}>${l}</option>`).join('')}</select></label>
        <label style="display:flex;flex-direction:column;gap:3px;font-size:12px"><b>🧥 Hazır kombin</b><select id="fgCombo"><option value="">—</option>${((Stories.CLOTHES || {}).combos || []).map(c => `<option value="${esc(c.id)}">${c.emoji} ${esc(c.name)}</option>`).join('')}</select></label>
        ${figClothes().map(([k, l, items]) => `<label style="display:flex;flex-direction:column;gap:3px;font-size:12px"><b>${l}</b><select data-fgo="${k}"><option value="">${['ust', 'alt', 'elbise'].includes(k) ? '👗 Style' : '—'}</option>${['ust', 'alt', 'elbise'].includes(k) ? `<option value="-"${(cu.outfit || {})[k] === '-' ? ' selected' : ''}>—</option>` : ''}${items.map(it => `<option value="${esc(it.id)}"${(cu.outfit || {})[k] === it.id ? ' selected' : ''}>${it.emoji} ${esc(it.name)}</option>`).join('')}</select></label>`).join('')}
        <label style="display:flex;flex-direction:column;gap:3px;font-size:12px"><b>👟 Ayakkabı</b><select data-fgo="shoe"><option value="">👗 Style</option><option value="-"${(cu.outfit || {}).shoe === '-' ? ' selected' : ''}>—</option>${Object.entries(FIG_SHOE).map(([v, n]) => `<option value="${v}"${(cu.outfit || {}).shoe === v ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
        <label style="display:flex;flex-direction:column;gap:3px;font-size:12px"><b>👕 Üst renk</b><input type="color" id="fgC1" value="${esc(cu.colors[0])}"></label>
        <label style="display:flex;flex-direction:column;gap:3px;font-size:12px"><b>👖 Alt renk</b><input type="color" id="fgC2" value="${esc(cu.colors[1])}"></label></div>
      <div class="lab-chips no-i18n" style="margin:10px 0">${FIG_MULTI.map(x => `<button type="button" class="lab-chip${cu.traits.includes(x) ? ' on' : ''}" data-fgx="${esc(x)}">${esc(x)}</button>`).join('')}</div>
      <label style="display:flex;gap:8px;align-items:center;cursor:pointer"><input type="checkbox" id="fgPreg"${cu.hamile ? ' checked' : ''}> 🤰 Hamile</label>
      <div class="lab-chips" style="margin-top:10px"><button type="button" class="lab-chip" id="fgRnd">🎲 Rastgele</button><button type="button" class="lab-chip" id="fgRst">↺ Sıfırla</button></div>`;
    // 🎬 Carmen Studio: kaydırmasız tam ekran; üstte karakter, ortada sahne, altta yalnız seçili panel (alt bardaki SITE_NAV.figur → ui.figT)
    const PK = ui.figT || '', pane = (k, html) => `<div data-fgpane="${k}"${PK === k ? '' : ' hidden'}>${html}</div>`;
    view.innerHTML = `<div style="display:flex;flex-direction:column;height:calc(100dvh - var(--nav-h) - var(--safe-b) - 12px);min-height:420px;box-sizing:border-box;padding:calc(var(--safe-t) + 8px) 12px 0;gap:8px;max-width:760px;margin:0 auto">
      <div style="display:flex;gap:8px;align-items:center;flex:none">
        <a href="#/deneyler" class="btn ghost sm" aria-label="Geri" style="flex:none">‹</a>
        <b style="flex:none;font-size:17px;letter-spacing:-.3px">Carmen<i style="color:#ff5fa2">Studio</i></b>
        <select id="fgC" class="no-i18n" style="flex:1;min-width:0"><option value="">✏️ Kendi karakterim</option>${list.map(c => `<option value="${esc(c.id)}"${c.id === st.id ? ' selected' : ''}>${esc(c.name)}</option>`).join('')}</select></div>
      <div style="position:relative;flex:1 1 auto;min-height:170px;border-radius:16px;overflow:hidden;background:#2b2352;box-shadow:0 6px 20px rgba(40,20,60,.22)">
        <canvas id="fgCv" width="560" height="440" style="position:absolute;inset:0;width:100%;height:100%;display:block"></canvas>
        <div style="position:absolute;left:8px;right:8px;bottom:8px;display:flex;gap:6px;align-items:center;padding:4px 8px;border-radius:999px;background:rgba(20,12,36,.5);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);color:#fff;font-size:12px">
          ${[['fgPause', st.pause ? '▶️' : '⏸️', 'Duraklat'], ['fgDir', '↔', 'Yönü çevir'], ['fgZoom', '🔍', 'Yakın']].map(([id, ic, t]) => `<button type="button" id="${id}" title="${t}" aria-label="${t}" style="background:${id === 'fgZoom' && st.zoom ? 'rgba(255,255,255,.3)' : 'none'};border:0;color:inherit;font-size:15px;padding:2px 6px;border-radius:999px;cursor:pointer">${ic}</button>`).join('')}
          <input type="range" id="fgSpd" min="0.1" max="2" step="0.05" value="${st.speed}" style="flex:1;min-width:0" aria-label="Hız"><span id="fgSpdV" style="min-width:34px;text-align:right">${st.speed}×</span></div></div>
      <div id="fgPanel" style="flex:none;max-height:${st.det ? 28 : ['yap', 'port', 'giy'].includes(PK) ? 55 : 40}%;overflow-y:auto;overscroll-behavior:contain;padding:2px 0 8px">
        ${pane('', `<div class="lab-chips" style="margin:0 0 6px;flex-wrap:nowrap;overflow-x:auto">${pg.map(([l], i) => `<button type="button" class="lab-chip${i === st.pg ? ' on' : ''}" data-fgpg="${i}" style="flex:none">${l}</button>`).join('')}</div>
          ${pg.map(([, ps], i) => `<div class="lab-chips" data-fgpgl="${i}"${i === st.pg ? '' : ' hidden'}>${ps.map(p => `<button type="button" class="lab-chip${p === st.pose ? ' on' : ''}" data-fgp="${p}">${FIG_POSE[p] || p}</button>`).join('')}</div>`).join('')}`)}
        ${pane('ex', `<div class="lab-chips">${['', ...F.EXPRS].map(e => `<button type="button" class="lab-chip${(st.ex || '') === e ? ' on' : ''}" data-fgex="${e}">${e ? FIG_EX[e] : '🎬 Pozun ifadesi'}</button>`).join('')}</div>`)}
        ${pane('look', `<div class="lab-chips">${FIG_UND.map(([k, l]) => `<button type="button" class="lab-chip${(st.und || '') === k ? ' on' : ''}" data-fgun="${k}">${l}</button>`).join('')}</div>
          <div class="lab-chips" style="margin-top:8px">${[['anime', '🎌 Anime'], ['kyo', '🎐 Zarif anime'], ['real', '📷 Gerçekçi'], ['det', '🔬 Ayrıntılı (deney)']].map(([k, l]) => `<button type="button" class="lab-chip${(st.det ? 'det' : figStyle()) === k ? ' on' : ''}" data-fgst="${k}">${l}</button>`).join('')}</div>
          <p class="about" style="margin:10px 0 4px">Figür bu özelliklerden çizilir; 🎲 olanlar seçilmemiş, karaktere göre sabit tahmin.</p>
          <div class="lab-chips no-i18n" id="fgInfo"></div>`)}
        ${pane('giy', '<div id="fgG"></div>')}
        ${pane('yap', `<button type="button" class="btn ghost sm" id="fgEdit"${st.id ? '' : ' hidden'}>✏️ Bu karakteri düzenle</button>
          <div id="fgBuild"${st.id ? ' hidden' : ''}><p class="about" style="margin-top:0">Her özelliği tek tek değiştir, figürde hemen gör. Kayıtlı karakterlerin değişmez; bu karakter sadece bu tarayıcıda kalır.</p><div id="fgB"></div></div>`)}
        ${pane('port', `<p class="about" style="margin-top:0">Fotoğraf yerine kullanılacak portre. Kadrajı seç, bir poza dokun: bu karakterin profil pozu olur (bu tarayıcıda). Seçtiğin poz yukarıda canlı da oynar.</p>
          <div class="lab-chips">${Object.keys(F.FRAMES).map(k => `<button type="button" class="lab-chip" data-fgfr="${k}">${FIG_FR[k]}</button>`).join('')}</div>
          <div class="lab-chips" style="margin-top:6px">${['auto', ...F.SCENES].map(k => `<button type="button" class="lab-chip" data-fgsc="${k}">${FIG_SC[k]}</button>`).join('')}</div>
          <div class="lab-chips" style="margin-top:6px">${['auto', ...F.EXPRS].map(k => `<button type="button" class="lab-chip" data-fgpx="${k}">${FIG_EX[k]}</button>`).join('')}</div>
          <div id="fgPort" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px;margin-top:8px"></div>
          <p class="about" style="margin-top:12px">🖼️ Uygulamada fotoğraf yok: profil resimleri, kapak, 📔 Albüm, sohbet fotoğrafları ve kartlar bu portrelerle gösterilir. Arka plan seçilen mekan ya da 📍 karakterin şu an şehirde bulunduğu yer (gece / gündüz şehir saatine göre). Pozu seçilmeyen karakter 😊 Gülümse · 🙂 Baş-omuz kullanır.</p>`)}
        ${pane('sokak', `<div style="text-align:right;margin-bottom:6px"><button type="button" class="btn ghost sm" id="fgMix">🎲</button></div>
          <canvas id="fgSt" width="720" height="240" style="width:100%;border-radius:14px;display:block"></canvas>
          <p class="about" style="margin:10px 0 0">🏙️ Şehirde karakterler giydikleriyle bu figürlerle, gerçek ölçüde (arabaya göre) yürür, oturur, dans eder. <a href="#/sehir">🏙️ Şehre git ›</a></p>`)}
      </div></div>`;
    // 🔬 v1337 Ayrıntılı (deney): yalnız Studio'da, kaydedilmez (render() Studio dışında kayıtlı stile döner)
    if (st.det) F.setStyle('det');
    const cv = $('#fgCv'), g = cv.getContext('2d'), h = $('#fgSt').getContext('2d');
    let L = F.look(cur());
    // 📸 portre ızgarası: seçili karakterin her profil pozu; seçim kayıtlı karakterde amor-stories:figpose, kendi karakterinde cu.pp
    const ppOf = () => st.id ? figPoseOf(st.id) : cu.pp || {};
    const ppSet = p => { if (st.id) { let m = {}; try { m = JSON.parse(figLS('amor-stories:figpose') || '{}'); } catch (e) { } m[st.id] = p; figLS('amor-stories:figpose', m); } else { cu.pp = p; st.cu = cu; figCustom(cu); } };
    let portT = 0;
    const ports = () => { clearTimeout(portT); portT = setTimeout(() => {
      const el = $('#fgPort'); if (!el) return;
      const p = ppOf(), fr = p.frame || 'head', sc = p.scene || 'auto', px = p.expr || 'auto', ex = st.id ? figExpr(cur(), p) : px === 'auto' ? '' : px, pl = st.id ? figPlace(cur(), sc) : { scene: sc === 'auto' ? 'studio' : sc, place: '', night: false };
      view.querySelectorAll('[data-fgfr]').forEach(b => b.classList.toggle('on', b.dataset.fgfr === fr));
      view.querySelectorAll('[data-fgsc]').forEach(b => b.classList.toggle('on', b.dataset.fgsc === sc));
      view.querySelectorAll('[data-fgpx]').forEach(b => b.classList.toggle('on', b.dataset.fgpx === px));
      el.innerHTML = F.PORTRAIT.map(q => `<button type="button" data-fgpp="${q}" style="border:3px solid ${(p.pose || 'smile') === q ? '#ff3d8b' : 'transparent'};border-radius:14px;padding:0;background:none;cursor:pointer;color:inherit"><img data-fgq="${q}" src="${FIG_PIX}" alt="" style="width:100%;aspect-ratio:1;border-radius:11px;display:block;background:rgba(127,127,127,.15)"><small>${FIG_POSE[q]}</small></button>`).join('');
      // ⚡ portreler kare başına ~12 ms'lik dilimlerle çizilir (sayfa donmaz); yeni seçimde eski iş durur
      const tok = portT = portT + .5, imgs = [...el.querySelectorAll('img[data-fgq]')]; let n = 0;
      const step = () => { if (!el.isConnected || portT !== tok) return; const t0 = performance.now();
        while (n < imgs.length && performance.now() - t0 < 12) { const im = imgs[n++]; im.src = F.portrait(L, { pose: im.dataset.fgq, frame: fr, size: 128, scene: pl.scene, place: pl.place, night: pl.night, expr: ex || undefined, seed: st.id }).toDataURL('image/jpeg', .85); }
        if (n < imgs.length) requestAnimationFrame(step); };
      requestAnimationFrame(step);
      el.querySelectorAll('[data-fgpp]').forEach(b => b.onclick = () => { ppSet({ ...ppOf(), pose: b.dataset.fgpp }); st.from = st.pose; st.at = performance.now() / 1000; st.pose = b.dataset.fgpp; view.querySelectorAll('[data-fgp]').forEach(x => x.classList.toggle('on', x.dataset.fgp === st.pose)); ports(); });
    }, 120); };
    // ⚡ portre ızgarası yalnız 📸 Portre paneli açıkken çizilir (panele geçince ui.siteNavSwap çizer)
    const info = () => { $('#fgInfo').innerHTML = figInfo(cur() || {}); L = F.look(cur()); if ((ui.figT || '') === 'port') ports(); };
    ui.siteNavSwap = () => {
      const k = ui.figT || '', pn = $('#fgPanel'); if (!pn) return render();
      view.querySelectorAll('[data-fgpane]').forEach(x => { x.hidden = x.dataset.fgpane !== k; });
      pn.style.maxHeight = (st.det ? 28 : ['yap', 'port', 'giy'].includes(k) ? 55 : 40) + '%'; pn.scrollTop = 0;
      if (k === 'port') ports();
      if (k === 'giy') bindG();
    };
    // ✏️ oluşturucu: her değişiklikte kaydet, figürü ve özellik listesini yenile
    const save = () => { st.cu = cu; figCustom(cu); info(); };
    const setT = (grp, v) => { cu.traits = cu.traits.filter(x => !x.startsWith(grp + ':')); if (v) cu.traits.push(`${grp}: ${v}`); save(); };
    const bindB = () => {
      $('#fgB').innerHTML = builder();
      view.querySelectorAll('[data-fgm]').forEach(b => b.onclick = () => { cu.male = b.dataset.fgm === '1'; save(); bindB(); });
      view.querySelectorAll('[data-fgg]').forEach(s => s.onchange = () => setT(s.dataset.fgg, s.value));
      view.querySelectorAll('[data-fgx]').forEach(b => b.onclick = () => {
        const x = b.dataset.fgx, mk = ['Heavy Makeup', 'Light Makeup', 'No Makeup'];
        cu.traits = cu.traits.includes(x) ? cu.traits.filter(y => y !== x) : [...cu.traits.filter(y => !(mk.includes(x) && mk.includes(y))), x];
        save(); bindB();
      });
      $('#fgHf').onchange = e => { cu.hf = e.target.value; save(); };
      // elbise giyilince üst / alt boşalır, üst ya da alt seçilince elbise çıkar (Giyim ile aynı kural)
      view.querySelectorAll('[data-fgo]').forEach(s => s.onchange = () => {
        const k = s.dataset.fgo, o = { ...(cu.outfit || {}), [k]: s.value };
        delete o.top; delete o.bot;
        const on = s.value && s.value !== '-';
        if (k === 'elbise' && on) { delete o.ust; delete o.alt; } else if ((k === 'ust' || k === 'alt') && on) delete o.elbise;
        cu.outfit = o; save(); bindB();
      });
      $('#fgCombo').onchange = e => { const c = ((Stories.CLOTHES || {}).combos || []).find(x => x.id === e.target.value); if (!c) return; cu.outfit = { ...c.parts, shoe: (cu.outfit || {}).shoe }; save(); bindB(); };
      $('#fgC1').oninput = e => { cu.colors = [e.target.value, cu.colors[1]]; save(); };
      $('#fgC2').oninput = e => { cu.colors = [cu.colors[0], e.target.value]; save(); };
      $('#fgPreg').onchange = e => { cu.hamile = e.target.checked; save(); };
      $('#fgRnd').onclick = () => {
        const one = a => a[Math.floor(Math.random() * a.length)];
        cu = { ...figBlank(), male: cu.male, traits: [...figGroups().map(g => `${figGroup(g)}: ${one(g.items)}`), ...FIG_MULTI.filter(x => !/Makeup/.test(x) && Math.random() < .15), one(['Heavy Makeup', 'Light Makeup', 'No Makeup'])],
          colors: one(Stories.Traits.colors).slice(), hf: one(['bangs', 'side', 'middle', 'curtain', 'swept', 'wispy']), outfit: (() => { const C = Stories.CLOTHES, it = s => one(C.items.filter(i => i.slot === s && i.style !== 'k')).id, sh = one(Object.keys(FIG_SHOE));
            if (Math.random() < .4 && C.combos.length) return { ...one(C.combos).parts, shoe: sh };
            return { ...(Math.random() < .35 ? { elbise: one(C.items.filter(i => i.slot === 'elbise')).id } : { ust: it('ust'), alt: it('alt') }), sutyen: it('sutyen'), tanga: it('tanga'), ...(Math.random() < .3 ? { corap: it('corap') } : {}), shoe: sh }; })() };
        save(); bindB();
      };
      $('#fgRst').onclick = () => { cu = figBlank(); save(); bindB(); };
    };
    /* 👚 Kıyafet paneli: 👗 Style'a göre (c.outfit._sty: figür üst / alt / elbiseyi tarzdan çizer, seçimler saklı kalır) ya da 🎯 Kıyafet seç (yuva yuva).
     * Kendi karakterinde cu.outfit ('' = Style, '-' = yok); kayıtlı karakterde gerçek c.outfit ('' = yok) değişir, parça gardıroba da girer */
    const bindG = () => {
      const el = $('#fgG'); if (!el) return;
      const ch = st.id ? list.find(c => c.id === st.id) : null, C = Stories.CLOTHES || { items: [], combos: [] }, o = (ch ? ch.outfit : cu.outfit) || {}, sty = !!o._sty;
      const fg = Stories.Traits.groups.find(g => g.id === 'fashion'), sv = fg ? cmTrait(ch || { traits: cu.traits }, figGroup(fg)) : '';
      const none = ch ? [['', '—']] : [['', '👗 Style'], ['-', '—']];
      const lab = (b, inner) => `<label style="display:flex;flex-direction:column;gap:3px;font-size:12px"><b>${b}</b>${inner}</label>`;
      const slotSel = ([k, l, items]) => lab(l, `<select data-fgw="${k}">${(['ust', 'alt', 'elbise'].includes(k) ? none : ch ? none : [['', '—']]).map(([v, n]) => `<option value="${v}"${(o[k] || '') === v ? ' selected' : ''}>${n}</option>`).join('')}
        ${FIG_CLS.map(([s, n]) => { const its = items.filter(i => (i.style || 'g') === s); return its.length ? `<optgroup label="${n}">${its.map(it => `<option value="${esc(it.id)}"${o[k] === it.id ? ' selected' : ''}>${it.emoji} ${esc(it.name)}</option>`).join('')}</optgroup>` : ''; }).join('')}</select>`);
      el.innerHTML = `<div class="lab-chips" style="margin:0 0 6px">${[[1, '👗 Style\'a göre'], [0, '🎯 Kıyafet seç']].map(([v, l]) => `<button type="button" class="lab-chip${+sty === v ? ' on' : ''}" data-fgsty="${v}">${l}</button>`).join('')}</div>
        <p class="about" style="margin:0 0 8px">${ch ? `👤 <b class="no-i18n">${esc(ch.name)}</b> <span>seçtiğin parçalar onun gerçek kıyafeti olur (sohbette de giyer).</span>` : '✏️ <span>Kendi karakterin (bu tarayıcıda).</span>'} <span>${sty ? 'Üst / alt / elbise seçilen tarzdan çizilir; iç çamaşırı, çorap ve tasma aşağıdan.' : 'Her yuvayı kendin seç; elbise seçince üst / alt çıkar.'}</span></p>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px">
          ${sty && fg ? lab(esc(fg.label), `<select id="fgSty"><option value="">🎲</option>${fg.items.map(x => `<option${x === sv ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select>`) : ''}
          ${sty ? '' : lab('🧥 Hazır kombin', `<select id="fgWc"><option value="">—</option>${(C.combos || []).map(c => `<option value="${esc(c.id)}">${c.emoji} ${esc(c.name)}</option>`).join('')}</select>`)}
          ${figClothes().filter(([k]) => !sty || !['ust', 'alt', 'elbise'].includes(k)).map(slotSel).join('')}
          ${lab('👟 Ayakkabı', `<select data-fgw="shoe"><option value="">👗 Style</option><option value="-"${o.shoe === '-' ? ' selected' : ''}>—</option>${Object.entries(FIG_SHOE).map(([v, n]) => `<option value="${v}"${o.shoe === v ? ' selected' : ''}>${n}</option>`).join('')}</select>`)}</div>`;
      const put = n => {
        if (ch) {
          ch.outfit = n; const ids = Object.entries(n).filter(([k, v]) => k !== 'shoe' && k[0] !== '_' && typeof v === 'string' && v && v !== '-').map(([, v]) => v);
          ch.wardrobe = [...new Set([...(ch.wardrobe || []), ...ids])]; figSaveApp(); figAvaCache.clear(); info();
        } else { cu.outfit = n; save(); bindB(); }
        bindG();
      };
      el.querySelectorAll('[data-fgsty]').forEach(b => b.onclick = () => { const n = { ...o }; if (b.dataset.fgsty === '1') n._sty = 1; else delete n._sty; put(n); });
      const sS = $('#fgSty'); if (sS) sS.onchange = () => { const v = sS.value, g = figGroup(fg), f = ts => [...ts.filter(x => !x.startsWith(g + ':')), ...(v ? [`${g}: ${v}`] : [])];
        if (ch) { ch.traits = f(ch.traits || []); put({ ...o }); } else { cu.traits = f(cu.traits); put({ ...o }); } };
      const wc = $('#fgWc'); if (wc) wc.onchange = () => { const c = (C.combos || []).find(x => x.id === wc.value); if (c) put({ ...(ch ? { ust: '', alt: '', elbise: '', sutyen: '', tanga: '', corap: '', tasma: '' } : {}), ...c.parts, ...(o.shoe ? { shoe: o.shoe } : {}) }); };
      el.querySelectorAll('[data-fgw]').forEach(s => s.onchange = () => {
        const k = s.dataset.fgw, n = { ...o, [k]: s.value }, on = s.value && s.value !== '-';
        delete n.top; delete n.bot;
        if (k === 'elbise' && on) { if (ch) { n.ust = ''; n.alt = ''; } else { delete n.ust; delete n.alt; } } else if ((k === 'ust' || k === 'alt') && on) { if (ch) n.elbise = ''; else delete n.elbise; }
        if (!ch && k !== 'shoe' && !s.value) delete n[k];
        put(n);
      });
    };
    bindB(); info(); bindG();
    $('#fgC').onchange = e => { st.id = e.target.value; $('#fgBuild').hidden = !!st.id; $('#fgEdit').hidden = !st.id; info(); bindG(); };
    $('#fgEdit').onclick = () => {
      const c = cur(); if (!c) return;
      cu = { traits: (c.traits || []).slice(), colors: (c.colors || figBlank().colors).slice(0, 2), male: !!c.husb, hamile: !!(c.fields && c.fields.hamile), hf: '', outfit: { ...(c.outfit || {}) } };
      st.id = ''; $('#fgC').value = ''; $('#fgBuild').hidden = false; $('#fgEdit').hidden = true; save(); bindB();
      $('#fgBuild').scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    const tsec = () => performance.now() / 1000;
    view.querySelectorAll('[data-fgp]').forEach(b => b.onclick = () => {
      if (b.dataset.fgp !== st.pose) { st.from = st.pose; st.at = tsec(); st.pose = b.dataset.fgp; }
      view.querySelectorAll('[data-fgp]').forEach(x => x.classList.toggle('on', x === b));
    });
    $('#fgDir').onclick = () => { st.dir = -st.dir; };
    $('#fgZoom').onclick = e => { st.zoom = !st.zoom; e.currentTarget.style.background = st.zoom ? 'rgba(255,255,255,.3)' : 'none'; };
    $('#fgPause').onclick = e => { st.pause = !st.pause; e.currentTarget.textContent = st.pause ? '▶️' : '⏸️'; };
    view.querySelectorAll('[data-fgpg]').forEach(b => b.onclick = () => {
      st.pg = +b.dataset.fgpg;
      view.querySelectorAll('[data-fgpg]').forEach(x => x.classList.toggle('on', x === b));
      view.querySelectorAll('[data-fgpgl]').forEach(x => { x.hidden = +x.dataset.fgpgl !== st.pg; });
    });
    $('#fgSpd').oninput = e => { st.speed = +e.target.value; $('#fgSpdV').textContent = st.speed + '×'; };
    view.querySelectorAll('[data-fgfr]').forEach(b => b.onclick = () => { ppSet({ ...ppOf(), frame: b.dataset.fgfr }); ports(); });
    view.querySelectorAll('[data-fgsc]').forEach(b => b.onclick = () => { ppSet({ ...ppOf(), scene: b.dataset.fgsc }); ports(); });
    view.querySelectorAll('[data-fgpx]').forEach(b => b.onclick = () => { ppSet({ ...ppOf(), expr: b.dataset.fgpx }); ports(); });
    // 👙 soyunma: canlı figür + portre ızgarası + özellik listesi soyulmuş kıyafetle (kayıtlı karakter değişmez)
    view.querySelectorAll('[data-fgun]').forEach(b => b.onclick = () => { st.und = b.dataset.fgun; view.querySelectorAll('[data-fgun]').forEach(x => x.classList.toggle('on', x === b)); info(); });
    // 🎌 çizim stili değişince bütün portreler yeniden çizilir
    view.querySelectorAll('[data-fgst]').forEach(b => b.onclick = () => { const k = b.dataset.fgst; st.det = k === 'det'; if (st.det) F.setStyle('det'); else figStyle(k); figAvaCache.clear(); $('#fgPanel').style.maxHeight = (st.det ? 28 : ['yap', 'port', 'giy'].includes(ui.figT || '') ? 55 : 40) + '%'; view.querySelectorAll('[data-fgst]').forEach(x => x.classList.toggle('on', x === b)); info(); crowd.forEach(a => { a.L = F.look(a.c); }); });
    view.querySelectorAll('[data-fgex]').forEach(b => b.onclick = () => { st.ex = b.dataset.fgex; view.querySelectorAll('[data-fgex]').forEach(x => x.classList.toggle('on', x === b)); });    let crowd = [];
    const mix = () => {
      const pool = list.slice().sort(() => Math.random() - .5).slice(0, 7), still = F.POSES.filter(p => p !== 'walk');
      crowd = pool.map((c, i) => { const w = Math.random() < .6, d = Math.random() < .5 ? 1 : -1; return { c, L: F.look(c), x: 40 + i * 100 + Math.random() * 40, d, v: w ? 105 : 0, pose: w ? 'walk' : pickOne(still) }; });
    };
    $('#fgMix').onclick = mix; mix();
    const bg = (c, W, H, grd) => {
      const sk = c.createLinearGradient(0, 0, 0, H); sk.addColorStop(0, '#2a2250'); sk.addColorStop(1, '#8a5a9e'); c.fillStyle = sk; c.fillRect(0, 0, W, H);
      for (let i = 0; i < W; i += 70) { const bh = 60 + (i * 37 % 90); c.fillStyle = i % 140 ? '#3b2f5c' : '#45386a'; c.fillRect(i, H - grd - bh, 62, bh); c.fillStyle = 'rgba(255,220,140,.55)'; for (let y = H - grd - bh + 10; y < H - grd - 14; y += 18) for (let x = i + 8; x < i + 54; x += 16) if ((x * y) % 3) c.fillRect(x, y, 7, 9); }
      c.fillStyle = '#5b5068'; c.fillRect(0, H - grd, W, grd); c.fillStyle = '#6e6280'; c.fillRect(0, H - grd, W, 4);
    };
    // 🎬 sahne kutusu doldurur: tuval gerçek piksel boyunda, çizim 440 birim yükseklikte (LW genişlik orana göre); arka plan boyut değişince bir kez çizilir
    let SW = 0, SH = 0, LW = 560, stageBg = null;
    const GY = 400, mkBg = () => {
      const c = document.createElement('canvas'); c.width = SW; c.height = SH; const x = c.getContext('2d'), k = SH / 440, H = 440; x.scale(k, k);
      const sk = x.createLinearGradient(0, 0, 0, GY); sk.addColorStop(0, '#2b2352'); sk.addColorStop(1, '#a46aa8'); x.fillStyle = sk; x.fillRect(0, 0, LW, H);
      const city = document.createElement('canvas'); city.width = LW; city.height = H; bg(city.getContext('2d'), LW, H, H - GY);
      x.save(); x.globalAlpha = .45; x.filter = 'blur(3px)'; x.drawImage(city, 0, 0, LW, GY, 0, 0, LW, GY); x.restore();
      const spot = x.createRadialGradient(LW / 2, GY - 120, 10, LW / 2, GY - 120, 260); spot.addColorStop(0, 'rgba(255,230,245,.38)'); spot.addColorStop(1, 'rgba(255,230,245,0)'); x.fillStyle = spot; x.fillRect(0, 0, LW, H);
      const fl = x.createLinearGradient(0, GY, 0, H); fl.addColorStop(0, '#6a5579'); fl.addColorStop(1, '#3d3049'); x.fillStyle = fl; x.fillRect(0, GY, LW, H - GY);
      x.fillStyle = 'rgba(255,255,255,.12)'; x.fillRect(0, GY, LW, 2);
      const vg = x.createRadialGradient(LW / 2, H / 2, H * .35, LW / 2, H / 2, Math.max(LW, H) * .85); vg.addColorStop(0, 'rgba(10,5,20,0)'); vg.addColorStop(1, 'rgba(10,5,20,.45)'); x.fillStyle = vg; x.fillRect(0, 0, LW, H);
      return c;
    };
    const fit = () => {
      const r = cv.getBoundingClientRect(); if (!r.width || !r.height) return false;
      const d = Math.min(2, devicePixelRatio || 1), w = Math.round(r.width * d), hh = Math.round(r.height * d);
      if (w !== SW || hh !== SH) { SW = cv.width = w; SH = cv.height = hh; LW = 440 * SW / SH; stageBg = mkBg(); }
      return true;
    };
    let last = performance.now(), tt = 0, fc = 0;
    const frame = now => {
      if (!cv.isConnected) return;
      const dt = Math.min(.05, (now - last) / 1000); last = now; if (!st.pause) tt += dt * st.speed;
      const from = st.from ? { pose: st.from, k: (tsec() - st.at) / (.35 / Math.max(.2, st.speed)) } : null;
      if (fit()) {
        g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(stageBg, 0, 0); g.setTransform(SH / 440, 0, 0, SH / 440, 0, 0);
        if (st.zoom) F.draw(g, LW / 2, GY + 540, 900, { pose: st.pose, from, t: tt, dir: st.dir, look: L, expr: st.ex || undefined, ol: true });
        // 🔬 det: beden sahnenin tüm yüksekliğini doldurur (tepeden ayağa, boy özelliğine göre ölçek)
        else if (st.det) F.draw(g, LW / 2, 434, 405 / (L.h || 1), { pose: st.pose, from, t: tt, dir: st.dir, look: L, expr: st.ex || undefined, ol: true });
        else F.draw(g, LW / 2, GY + 16, 380, { pose: st.pose, from, t: tt, dir: st.dir, look: L, expr: st.ex || undefined, ol: true });
        g.setTransform(1, 0, 0, 1, 0, 0);
      }
      // ⚡ sokak şeridi iki karede bir; paneli kapalıysa hiç çizilmez (ana figür her karede)
      crowd.forEach(a => { a.x += a.v * a.d * dt * st.speed; if (a.x > 760) a.x = -40; if (a.x < -40) a.x = 760; });
      if ((fc = (fc + 1) % 2) === 0) {
        const vis = el => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };
        if (vis(h.canvas)) { bg(h, 720, 240, 50); crowd.slice().sort((a, b) => a.v - b.v).forEach((a, i) => (F.drawCached || F.draw)(h, a.x, 232 - (i % 2) * 8, 150, { pose: a.pose, t: tt + i, dir: a.d, look: a.L })); }
      }
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }
  /* 🧯 Duman testi (#/duman): sayfaları sırayla açar, window hata / reddedilen söz / console.error / boş sayfa yakalar; sonuç ui.smoke (oturumda) */
  function smokeRoutes() {
    const R = ['#/home', '#/ara', '#/rehber', '#/ag', '#/sehir', '#/me', '#/me/ozet', '#/me/gorev', '#/guide', '#/deneyler', '#/olaylar', '#/events', '#/events/sahneler', '#/events/bolumler', '#/events/tarih', '#/news', '#/dergi', '#/booble', '#/flix'];
    netSites().forEach(s => R.push(s.href));
    BOOKS.forEach(b => R.push(`#/kitap/${b.id}/0`, `#/kitap/${b.id}/${b.chapters.length - 1}`));
    LABS.forEach(l => { if (l[0] !== 'duman') R.push('#/' + l[0]); });
    const c = chars().find(x => !x.husb);
    if (c) R.push(`#/p/${c.id}`);
    return [...new Set(R)];
  }
  function smokeRun(R) {
    const errs = [], res = [], t0 = Date.now(), ce = console.error;
    let cur = '', i = 0;
    const onErr = e => errs.push({ h: cur, m: String((e.reason && (e.reason.message || e.reason)) || e.message || 'hata') + (e.filename ? ` (${e.filename.split('/').pop()}:${e.lineno})` : '') });
    console.error = (...a) => { errs.push({ h: cur, m: 'console.error: ' + a.map(x => (x && x.message) || String(x)).join(' ').slice(0, 200) }); ce.apply(console, a); };
    window.addEventListener('error', onErr); window.addEventListener('unhandledrejection', onErr);
    const ov = document.createElement('div');
    ov.style.cssText = 'position:fixed;left:8px;right:8px;bottom:calc(env(safe-area-inset-bottom) + 8px);z-index:99999;display:flex;gap:8px;align-items:center;padding:10px 12px;border-radius:12px;background:rgba(20,12,40,.92);color:#fff;font:600 13px system-ui';
    ov.innerHTML = '<span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"></span><button type="button" style="background:#ff4d8d;color:#fff;border:0;border-radius:8px;padding:6px 10px">⏹️ Durdur</button>';
    document.body.appendChild(ov);
    let stop = false;
    ov.querySelector('button').onclick = () => { stop = true; };
    const done = () => {
      console.error = ce; window.removeEventListener('error', onErr); window.removeEventListener('unhandledrejection', onErr); ov.remove();
      ui.smoke = { at: Date.now(), ms: Date.now() - t0, res, n: R.length, stopped: stop };
      location.hash = '#/duman';
    };
    const next = () => {
      if (i > 0) {
        const h = R[i - 1], be = document.getElementById('bootErr'), m = errs.filter(x => x.h === h).map(x => x.m);
        if (!view.textContent.trim() && !view.querySelector('canvas, img')) m.push('sayfa boş');
        if (be && be.offsetParent) m.push('bootErr: ' + be.textContent.slice(0, 200));
        res.push({ h, m: [...new Set(m)] });
      }
      if (i >= R.length || stop) return done();
      cur = R[i++];
      ov.firstElementChild.textContent = `🧯 ${i}/${R.length} · ${cur}`;
      const site = ui.siteSet && (ui.siteSet.has(cur.split('/')[1]) || ui.siteSet.has(location.hash.split('/')[1]));
      location.hash = cur;
      setTimeout(next, site ? 2000 : 700);
    };
    next();
  }
  function renderSmokeLab() {
    const R = smokeRoutes(), L = ui.smoke, bad = L ? L.res.filter(r => r.m.length) : [];
    view.innerHTML = `<div class="page-pad narrow monia">${pageHero('deneyler', '🧯', 'Duman testi', [`${R.length} sayfa`, 'sohbete dokunmaz'], '', { back: '#/deneyler' })}${labNav('duman')}
      <div class="card" style="margin-top:10px"><p>Ana sayfa, şehir, Ben, ${netSites().length} site, ${BOOKS.length} kitap ve ${LABS.length - 1} deney sırayla açılır (~${Math.round(R.length * 1.2)} sn). Her sayfada çıkan hata, reddedilen söz, <code>console.error</code> ya da boş sayfa yakalanır.</p>
        <button type="button" class="btn primary block" id="smGo">🧯 Testi başlat</button></div>
      ${L ? `<div class="card" style="margin-top:12px"><div class="sec-title" style="margin-top:0">${bad.length ? `❌ ${bad.length} sorunlu sayfa` : '✅ Bütün sayfalar sorunsuz'} <small>· ${L.res.length}/${L.n} sayfa · ${Math.round(L.ms / 1000)} sn${L.stopped ? ' · ⏹️ durduruldu' : ''} · ${fmtTime(L.at)}</small></div>
        ${bad.map(r => `<div class="me-hist"><span><b>❌ <a class="no-i18n" href="${esc(r.h)}">${esc(r.h)}</a></b>${r.m.map(x => `<small>${esc(x)}</small>`).join('')}</span></div>`).join('')}
        <details${bad.length ? '' : ' open'}><summary style="cursor:pointer"><b>✅ Sorunsuz sayfalar</b> · ${L.res.length - bad.length}</summary><div class="about no-i18n">${L.res.filter(r => !r.m.length).map(r => esc(r.h)).join(' · ')}</div></details></div>` : ''}</div>`;
    $('#smGo').onclick = () => smokeRun(R);
  }
  /* 🩺 Veri doğrulayıcı (#/dogrula): olay / sahne / bölüm / bot verisini tarar */
  function checkData() {
    const evs = allEvents(), low = s => String(s || '').toLocaleLowerCase('tr'), out = [];
    const add = (ic, t, list, hint) => out.push({ ic, t, list, hint });
    const dups = keys => { const m = new Map(); keys.filter(Boolean).forEach(k => m.set(k, (m.get(k) || 0) + 1)); return [...m].filter(([, n]) => n > 1).map(([k, n]) => `${k} ×${n}`); };
    const titles = new Set(evs.map(e => low(e.title))), has = t => titles.has(low(t)), cats = new Set(moCats().map(c => c.id));
    add('🆔', 'Tekrarlanan olay kimliği', dups(evs.map(e => e.id)), 'Aynı id iki olayda: biri ötekini ezer.');
    add('🔤', 'Tekrarlanan olay başlığı', dups(evs.map(e => low(e.title))), 'Başlıklar anahtar olarak kullanılır (sahneler, after, i18n).');
    add('📖', 'Anlatımı (story) olmayan olay', evs.filter(e => !e.story).map(e => e.title), 'Her yeni olay 3–4 cümlelik story ile gelmeli.');
    add('↪️', 'after: olmayan olaya işaret', evs.flatMap(e => (e.after || []).filter(t => !has(t)).map(t => `${e.title} → ${t}`)), 'Bitiş sadece bu pozisyonlardan sonra açılır; yanlış başlık bitişi kilitler.');
    add('🗂️', 'Kategorisi olmayan olay', evs.filter(e => e.cat && !cats.has(e.cat)).map(e => `${e.title} (${e.cat})`), 'Olay seçicide görünmez.');
    const SC = Stories.SCENES || [], scIds = new Set(SC.map(s => s.id));
    add('🎬', 'Sahne: bulunamayan adım', SC.flatMap(s => [s.open, ...(s.steps || []), s.fin].flatMap(x => [].concat(x || [])).filter(t => typeof t === 'string' && !has(t)).map(t => `${s.id}: ${t}`)), 'Bu adım sohbette hiç gelmez; sahne tamamlanamaz.');
    add('🆔', 'Tekrarlanan sahne kimliği', dups(SC.map(s => s.id)), '');
    add('🗃️', 'Kategorisiz sahne', Stories.sceneCat ? SC.filter(s => Stories.sceneCat(s.id).id === 'diger').map(s => s.id) : [], 'CarmenEvents\'te ✨ Diğer altında kalır.');
    { const m = new Map(); SC.forEach(s => { const k = low(s.open); m.set(k, [...(m.get(k) || []), s.id]); });
      add('👯', 'Aynı açılışlı sahneler', [...m].filter(([, v]) => v.length > 1).map(([k, v]) => `${k}: ${v.join(' / ')}`), 'Bilgi: açılış yazılınca karakterin sitesinin sahnesi, sonra onunla en az tamamlanmış olan açılır; seçici, ⚡ çip ya da arama ile seçilen sahne kesin o açılır.'); out[out.length - 1].info = 1; }
    { const byT = new Map(evs.map(e => [low(e.title), e]));
      add('🔢', 'Sahne / seans: durum sayacında takılan adım', [...SC.map(s => [s.id, [s.open, ...(s.steps || []), s.fin]]), ...SEANS_ALL.map(t => [t.name, [...t.seq, ...(t.fin || [])]])]
        .map(([id, st]) => [id, cntSim(st, byT)]).filter(x => x[1]).map(([id, b]) => `${id}: ${b}`), 'Bu adım sohbette sayaç kapısına takılır (ör. önce sarılma / içine boşalma gerekir): sahneye önce sayacı dolduran bir adım ekle ya da adımı değiştir.'); }
    add('💞', 'Seans: bulunamayan olay', SEANS_ALL.flatMap(t => [...t.seq, ...(t.fin || [])].filter(x => !has(x)).map(x => `${t.name}: ${x}`)), 'Seans Kitabı sırasında olmayan olay: seansta atlanır, kitapta adı görünür.');
    add('📖', 'Bölüm: olmayan sahne', (Stories.EPISODES || []).flatMap(e => (e.scenes || []).filter(id => !scIds.has(id)).map(id => `${e.id}: ${id}`)), 'Bölüm o sahnede takılır.');
    const used = new Set();
    { SC.forEach(s => [s.open, ...(s.steps || []), s.fin].flatMap(x => [].concat(x || [])).forEach(t => used.add(low(t))));
      add('💤', 'Hiçbir sahnede olmayan olay', evs.filter(e => !used.has(low(e.title)) && !(e.tags || []).includes('roleplay')).map(e => e.title), 'Hata değil: bu olaylar sadece elle, komutla ya da önerilerle gelir. Yeni sahnelere aday (✏️ Sahne yap).'); out[out.length - 1].info = 1; }
    add('🤖', 'Tekrarlanan bot kuralı kimliği', dups(((Stories.BOT_RULES || {}).rules || []).map(r => r.id)), 'Editör son kaydı tutar; biri kaybolur.');
    const I = Stories.I18n, miss = s => { if (!s || !I || !I.translate) return false; const r = I.translate(s); return !r || r === s; };
    add('🇬🇧', 'İngilizcesi olmayan olay açıklaması', I && I.translate ? evs.filter(e => e.desc && miss(e.desc)).map(e => e.title) : [], 'EN modunda Türkçe görünür (js/data/i18n-en-events.js).');
    add('🇬🇧', 'İngilizcesi olmayan olay anlatımı', I && I.translate ? evs.filter(e => e.story && miss(e.story)).map(e => e.title) : [], 'js/data/i18n-en-stories.js (tools/apply-stories.ps1).');
    // 🧩 olay entegrasyonu: 🗣️ me-lines, 🤖 kendi bot kuralı (r_ev_<id> ya da adı başlıkla biten r_ev_/r_rp_ kuralı), 🎬 sahne.
    // 🆕 yeni dalga (son EVN_DAYS günde gelen + EV_NEW_CATS / EV_NEW_IDS) eksikleri uyarı; bütün katalog bilgi
    const ME = Stories.ME_EV_LINES || {}, RR = ((Stories.BOT_RULES || {}).rules || []).filter(r => /^r_(ev|rp)_/.test(r.id || ''));
    const rIds = new Set(RR.map(r => r.id.replace(/_/g, ''))), rNames = RR.map(r => low(r.name).trim());
    const hasMe = e => !!(ME[e.title] || []).length, rp = e => (e.tags || []).includes('roleplay');
    const ownRule = e => rIds.has('rev' + String(e.id || '').slice(2)) || rNames.some(n => n === low(e.title) || n.endsWith(' ' + low(e.title)));
    evNewSet();
    const st = evnSt(), lim = Date.now() - EVN_DAYS * 864e5;
    const wave = evs.filter(e => e.cat !== 'mine' && ((st && st.at[e.id] > lim) || EV_NEW_CATS.test(e.cat || '') || EV_NEW_IDS.test(e.id || '')));
    const gaps = e => [!e.story && '📖 story', !hasMe(e) && '🗣️ me-lines', !ownRule(e) && '🤖 bot kuralı', !rp(e) && !used.has(low(e.title)) && '🎬 sahne', e.desc && miss(e.desc) && '🇬🇧 EN'].filter(Boolean);
    add('🧩', `Yeni dalga entegrasyonu · ${wave.length} olay`, wave.map(e => [e, gaps(e)]).filter(x => x[1].length).map(([e, g]) => `${e.title}: ${g.join(', ')}`),
      'Yeni dalga bu listede eksiksiz olmadan kapanmaz. Dalga: son ' + EVN_DAYS + ' günde gelen olaylar + app.js EV_NEW_CATS / EV_NEW_IDS (her dalgada güncelle).');
    add('🗣️', 'me-lines olmayan olay', evs.filter(e => e.cat !== 'mine' && !hasMe(e)).map(e => e.title), 'Bilgi: 🗣️ Ben de yazayım açıkken bu olaylarda senin cümlen gelmez (js/data/me-lines.js).'); out[out.length - 1].info = 1;
    add('🤖', 'Kendi bot kuralı olmayan olay', evs.filter(e => e.cat !== 'mine' && !rp(e) && !ownRule(e)).map(e => e.title), 'Bilgi: bot bu olaya genel kurallarla cevap verir (r_ev_<kısa id> ya da adı olay başlığıyla biten kural yok).'); out[out.length - 1].info = 1;
    return { out, n: evs.length, sc: SC.length };
  }
  function renderCheckLab() {
    const t0 = performance.now(), R = checkData(), ms = Math.round(performance.now() - t0), bad = R.out.filter(x => x.list.length && !x.info);
    view.innerHTML = `<div class="page-pad narrow monia">${pageHero('deneyler', '🩺', 'Veri doğrulayıcı', [`${R.n} olay`, `${R.sc} sahne`, `${ms} ms`], '<button type="button" class="btn ghost sm pg-act" id="ckAgain">🔄</button>', { back: '#/deneyler' })}${labNav('dogrula')}
      <div class="about card" style="margin-top:10px">${bad.length ? `⚠️ ${R.out.length} kontrolden ${bad.length} tanesinde sorun var.` : `✅ ${R.out.length} kontrolün hepsi temiz.`} Listeler ilk 60 kaydı gösterir.</div>
      ${R.out.map(x => `<details class="card" style="margin-top:10px"${x.list.length && x.list.length < 6 ? ' open' : ''}><summary style="cursor:pointer"><b>${x.info ? '💡' : x.list.length ? '⚠️' : '✅'} ${x.ic} ${esc(x.t)}</b> <small>· ${x.list.length}</small></summary>
        ${x.hint ? `<p class="about">${esc(x.hint)}</p>` : ''}${x.list.length ? `<div class="about">${x.list.slice(0, 60).map(esc).join(' · ')}${x.list.length > 60 ? ` · … +${x.list.length - 60}` : ''}</div>` : ''}</details>`).join('')}</div>`;
    $('#ckAgain').onclick = renderCheckLab;
  }
  /* 🎲 Sonuç deneyi (#/sonuc): bir olayın bütün sonuçları (yüzde, 🔒 şart, 📈 etki, ↪ sonraki), seçilen karaktere göre 🌱 doğurganlık ayarı
   * ve şart durumu; 🎲 tek zar / 🔁 1000 zar dağılımı (resolveOutcome, sohbetteki hesap). Sohbete ve karaktere dokunmaz; seçim bu oturumda (ui.ocLab) */
  function renderOutcomeLab() {
    const lab = ui.ocLab || (ui.ocLab = { q: '', ev: '', ch: '', done: [], roll: null });
    const all = allEvents(), evById = id => all.find(x => x.id === id);
    const outsOf = e => { const s = sharedOf(e); return ((s ? s.outs : e.outcomes) || []).filter(o => o && (o.text || (o.effects || []).length || o.next || +o.pct)); };
    const condomCd = o => (o.conds || []).some(cd => cd.k !== 'p' && cd.k !== 'b' && CONDOM_T.includes(lowTag((evById(cd.ev) || {}).title || '').trim()));
    const icOf = o => isPreg(o) ? '👶' : condomCd(o) ? '🎈' : '🎲';
    // 🎲 bitiş ek sonuçları her Cumming olayında olduğundan sonucu olmayan bitişler de listelenir
    const isFin = e => lowTag(catOfEv(e).label).trim() === 'cumming';
    const withOuts = all.filter(e => outsOf(e).length || isFin(e));
    const pregS = withOuts.filter(e => outsOf(e).some(o => isPreg(o) || condomCd(o))), finS = withOuts.filter(e => isFin(e) && !pregS.includes(e));
    const sugg = [...pregS.slice(0, 7), ...finS.filter(e => cumZoneOf(e.title)).slice(0, 4), ...finS.filter(e => !cumZoneOf(e.title)).slice(0, 3)];
    view.innerHTML = `<div class="page-pad narrow monia">${pageHero('deneyler', '🎲', 'Sonuç deneyi', [`${withOuts.length} sonuçlu olay`, 'sohbete dokunmaz'], '', { back: '#/deneyler' })}${labNav('sonuc')}
      <div class="about card">Sohbette bir olay olunca 🎲 zar atılır ve sonuçlarından biri gelir. Burada bir olayın bütün sonuçlarını, hangi şartta açıldığını ve ne değiştirdiğini görürsün. 👶 hamilelik, 🎈 korunma sonucudur. Karakterin ve sohbetlerin değişmez.</div>
      <div class="card"><div class="field"><label>👤 Karakter</label><select id="ocCh"><option value="">(karaktersiz · 🌱 %50)</option>${chars().map(k => `<option value="${esc(k.id)}"${k.id === lab.ch ? ' selected' : ''}>${esc(k.name)}</option>`).join('')}</select></div>
        <div class="field"><input id="ocQ" type="search" placeholder="🔍 Olay adı… (ör. creampie)" value="${esc(lab.q)}"></div><div class="lab-chips" id="ocRes" style="margin-top:8px"></div></div>
      <div id="ocBody"></div></div>`;
    const chip = e => `<button type="button" class="lab-chip${e.id === lab.ev ? ' on' : ''}" data-ocev="${e.id}">${e.emojis || catOfEv(e).icon || ''} ${esc(e.title)} <small>· ${outsOf(e).length ? outsOf(e).length + ' sonuç' : '🎲 bitiş'}</small></button>`;
    const drawRes = () => {
      const q = memLow(lab.q.trim());
      const hits = q ? withOuts.filter(x => memLow(x.title).includes(q) || memLow(catOfEv(x).label).includes(q)).slice(0, 14) : sugg;
      $('#ocRes').innerHTML = (q ? '' : '<small class="lab-hint">👶 / 🎈 sonucu olan olaylar ve 🎲 bitişler:</small> ') + (hits.map(chip).join('') || '<small class="lab-hint">Sonucu olan olay bulunamadı.</small>');
    };
    const draw = () => {
      const e = evById(lab.ev), box = $('#ocBody');
      if (!e) { box.innerHTML = ''; return; }
      const ch = byId(lab.ch), sc = { chars: ch ? [ch.id] : [] }, done = new Set(lab.done);
      const cid = protEvId('condom');
      if (cid && CONDOM_T.some(t => done.has(protEvId(t)))) done.add(cid);
      const ctx = { done, chars: ch ? [ch] : [] }, raw = outsOf(e), outs = fertAdjust(raw, ctx.chars);
      const cdEvs = [...new Set(raw.flatMap(o => (o.conds || []).filter(cd => cd.k === 'had' || cd.k === 'not').map(cd => cd.ev)))].map(evById).filter(Boolean);
      const fill = t => { try { return evText({ text: t }, sc, true); } catch (x) { return t; } };
      const fert = outs.find(o => o.fert != null);
      // 🎈💊 bitiş korunma sonucu (sohbetteki finProtRoll): kondom = 📜 Condom oldu, hap / Nothing = karakterin izni
      const okCh = t => !!ch && (ch.allows || []).includes(protEvId(t));
      const fp = { condom: !!cid && done.has(cid), pill: okCh('control pill'), nothing: okCh('nothing'), hamile: !!(ch && (ch.fields || {}).hamile), baby: false };
      const fpOn = finProtOn(raw, fp), fpRow = k => `${FIN_PROT[k].ic} ${FIN_PROT[k].label}`;
      const fpCtx = { done: new Set([...done].filter(id => !CONDOM_T.some(t => protEvId(t) === id))), chars: ctx.chars };
      const fpRes = k => k === 'pill' || k === 'pillok' ? resolveOutcome(raw.filter(o => !isPreg(o)), ctx) : k === 'tear' || k === 'slip' ? resolveOutcome(raw, fpCtx) : resolveOutcome(raw, ctx);
      // 🎲 bitiş ek sonuçları (sohbetteki finExtraRoll, Cumming olaylarında): 👗 giyinik ve 💥 sert Mode deneyde elle açılır
      const isCumL = lowTag(catOfEv(e).label).trim() === 'cumming';
      const xsBase = { hamile: fp.hamile, milk: ch ? milkV(ch) : 0, dressed: !!lab.dressed && !!cumZoneOf(e.title), rough: !!lab.rough };
      const fpRisk = pk => ['tear', 'slip', 'forgot'].includes(pk) || (pk === '' && fpOn && !fp.condom && !fp.pill);
      const xsRoll = (pk, x) => isCumL ? finExtraRoll({ ...xsBase, risk: fpRisk(pk), preg: !!(x && x.out && isPreg(x.out)) }) : [];
      const xRow = k => `${FIN_EXTRA[k].ic} ${FIN_EXTRA[k].label}`;
      const xOn = k => k === 'scare' ? fpOn : finExtraOn(k, xsBase);
      const row = (o, i) => {
        const r0 = raw[i], blk = outcomeBlock(o, ctx), nx = o.next && evById(o.next);
        return `<div class="card" style="margin-top:8px${blk ? ';opacity:.55' : ''}"><b>${icOf(o)} %${+o.pct}${+o.pct !== +r0.pct ? ` <small>(yazılı %${+r0.pct})</small>` : ''}</b>${o.def ? ' <small>· ⭐ varsayılan</small>' : ''}
          <div>${o.text ? esc(fill(o.text)) : '<small class="lab-hint">(metinsiz)</small>'}</div>
          ${(o.effects || []).length ? `<small>${o.effects.map(effLabel).map(esc).join(' · ')}</small><br>` : ''}
          ${nx ? `<small>↪ Ardından: ${esc(nx.emojis || '')} ${esc(nx.title)}</small><br>` : ''}
          ${(o.conds || []).map(cd => `<small>${condOk(cd, ctx) ? '✅' : '❌'} ${esc(condText(cd))}</small>`).join('<br>')}
          ${blk ? `<br><small>🔒 Şimdi gelmez: ${esc(condText(blk))}</small>` : ''}</div>`;
      };
      const r = lab.roll && lab.roll.ev === e.id ? lab.roll : null;
      let res = '';
      const blkIc = why => /condom|kondom/i.test(why || '') ? '🎈' : '🛡️';
      if (r && r.one) res = (r.fp ? `<div><b>${fpRow(r.fp)}</b></div>` : '') + (r.xs || []).map(k => `<div><b>${xRow(k)}</b></div>`).join('') + (r.one.blocked ? `${blkIc(r.one.blocked.why)} Olmadı · ${esc(r.one.blocked.why)}` : `${icOf(r.one.out)} ${esc(fill(r.one.out.text || '(metinsiz)'))}${r.one.fallback ? ` <small>· ⭐ varsayılana düştü (${esc(r.one.fallback.why)})</small>` : ''}`);
      if (r && r.dist) res = Object.entries(r.fpDist || {}).map(([k, n]) => `<div><b>${fpRow(k)}</b> — <b>%${(n / 10).toFixed(1)}</b></div>`).join('') + Object.entries(r.xDist || {}).map(([k, n]) => `<div><b>${xRow(k)}</b> — <b>%${(n / 10).toFixed(1)}</b></div>`).join('') + Object.entries(r.dist).sort((a, b) => b[1] - a[1]).map(([k, n]) => `<div>${k.startsWith('x') ? `${blkIc(k)} Olmadı · ${esc(k.slice(2))}` : k === '-' ? '∅ Sonuç yok (sohbette sonuç baloncuğu gelmez)' : `${icOf(raw[+k])} ${esc(String(fill(raw[+k].text || '(metinsiz)')).slice(0, 80))}`} — <b>%${(n / 10).toFixed(1)}</b></div>`).join('');
      box.innerHTML = `<div class="card"><div class="sec-title" style="margin-top:0">${esc(e.emojis || '📜')} ${esc(e.title)} <small>· ${esc(catOfEv(e).label || '')}</small></div>
        ${fert ? `<p class="about">🌱 Doğurganlık %${fert.fert}${ch ? ` · ${CYCLE[cyclePhase(ch)].icon} ${CYCLE[cyclePhase(ch)].label} (döngü ${cycleDay(ch)}. gün)` : ''}: 👶 sonuçların yüzdesi buna göre ayarlandı.</p>` : ''}
        ${(e.onEffects || []).length ? `<p class="about">⚡ Olunca her zaman: ${e.onEffects.map(effLabel).map(esc).join(' · ')}</p>` : ''}
        ${raw.some(isPreg) ? `<p class="about">🎈💊 Bitiş korunma: ${fp.hamile ? 'hamile, çıkmaz' : fp.condom ? `${fpRow('tear')} %${FIN_PROT.tear.pct} · ${fpRow('slip')} %${FIN_PROT.slip.pct} (korunma kalkar, 👶 açılır)` : fp.pill ? `${fpRow('pillok')} %${FIN_PROT.pillok.pct} (👶 gelmez) · ${fpRow('forgot')} %${FIN_PROT.forgot.pct} (👶 açılır)` : fpOn ? `${fpRow('pill')} %${FIN_PROT.pill.pct} (👶 bu bitişte gelmez)` : 'Nothing var, çıkmaz'}</p>` : ''}
        ${isCumL ? `<p class="about">🎲 Bitiş ek sonuçları: ${Object.keys(FIN_EXTRA).map(k => `${xOn(k) ? '✅' : '❌'} ${xRow(k)} %${FIN_EXTRA[k].pct} (${FIN_EXTRA[k].when})`).join(' · ')}</p>
          <div class="lab-chips"><button type="button" class="lab-chip${lab.dressed ? ' on' : ''}" data-ocx="dressed">👗 Giyinik</button><button type="button" class="lab-chip${lab.rough ? ' on' : ''}" data-ocx="rough">💥 Rough / Brutal Mode</button></div>` : ''}
        ${cdEvs.length ? `<div class="lab-chips">${cdEvs.map(x => `<button type="button" class="lab-chip${lab.done.includes(x.id) ? ' on' : ''}" data-ocdone="${x.id}">📜 ${esc(x.title)} ${lab.done.includes(x.id) ? 'oldu' : 'olmadı'}</button>`).join('')}</div>` : ''}
        <div class="lab-chips" style="margin-top:8px"><button type="button" class="btn primary sm" data-ocroll="1">🎲 Zar at</button><button type="button" class="btn ghost sm" data-ocroll="1000">🔁 1000 kez at</button></div>
        ${res ? `<div class="card" style="margin-top:8px">${res}</div>` : ''}</div>
        <div class="sec-title">${outs.length} sonuç</div>${outs.map(row).join('')}`;
      box.onclick = ev => {
        const d = ev.target.closest('[data-ocdone]'), rb = ev.target.closest('[data-ocroll]'), xb = ev.target.closest('[data-ocx]');
        if (xb) { lab[xb.dataset.ocx] = !lab[xb.dataset.ocx]; lab.roll = null; draw(); }
        if (d) { const id = d.dataset.ocdone; lab.done = lab.done.includes(id) ? lab.done.filter(x => x !== id) : [...lab.done, id]; lab.roll = null; draw(); }
        if (rb) {
          if (rb.dataset.ocroll === '1') { const pk = finProtRoll(raw, fp), x = fpRes(pk); lab.roll = { ev: e.id, fp: pk, xs: xsRoll(pk, x), one: x || { blocked: { why: 'hiçbir sonuç çıkmadı' } } }; }
          else {
            const dist = {}, fpDist = {}, xDist = {};
            for (let i = 0; i < 1000; i++) { const pk = finProtRoll(raw, fp); if (pk) fpDist[pk] = (fpDist[pk] || 0) + 1; const x = fpRes(pk); xsRoll(pk, x).forEach(q => { xDist[q] = (xDist[q] || 0) + 1; }); const k =!x ? '-' : x.blocked ? 'x:' + x.blocked.why : String(outs.findIndex(o => o.text === x.out.text && +o.pct === +x.out.pct && o.next === x.out.next)); dist[k] = (dist[k] || 0) + 1; }
            lab.roll = { ev: e.id, dist, fpDist, xDist };
          }
          draw();
        }
      };
    };
    $('#ocQ').oninput = ev => { lab.q = ev.target.value; drawRes(); };
    $('#ocCh').onchange = ev => { lab.ch = ev.target.value; lab.roll = null; draw(); };
    $('#ocRes').onclick = ev => { const b = ev.target.closest('[data-ocev]'); if (!b) return; lab.ev = b.dataset.ocev; lab.roll = null; drawRes(); draw(); };
    drawRes(); draw();
  }
  /* 🔗 Kombo deneyi (#/kombo): olay dizisi kur, her adımda memRule'un (sohbetteki 🧠 olay hafızası) seçtiği kural. Sohbete dokunmaz; dizi bu oturumda kalır (ui.kbLab) */
  function renderComboLab() {
    const KB = MEM_RULES.filter(r => r.seq), lab = ui.kbLab || (ui.kbLab = { seq: [], q: '' });
    view.innerHTML = `<div class="page-pad narrow monia">${pageHero('kombo', '🔗', 'Kombo deneyi', [`${KB.length} kombo`, `${MEM_RULES.length - KB.length} hafıza kuralı`], '', { back: '#/deneyler' })}${labNav('kombo')}
      <div class="about card">Sohbette arka arkaya yazdığın olaylar 🔗 kombo olabilir. Burada olayları sırayla diz; her adımda sohbette tutacak kural aynı hesapla gösterilir. Sohbetlerin değişmez. Ayrıntı: <a href="#/kitap/hafiza/4">🔗 Kombolar</a>.</div>
      <div class="card" id="kbList"></div>
      <div class="card"><div class="sec-title" style="margin-top:0">🔍 Olay ekle</div><div class="field"><input id="kbQ" type="search" placeholder="🔍 Olay ya da kategori adı… (ör. kissing)" value="${esc(lab.q)}"></div><div class="lab-chips" id="kbRes" style="margin-top:8px"></div></div>
      <div class="card" id="kbSeq"></div></div>`;
    const all = allEvents(), byId = id => all.find(x => x.id === id);
    const drawRes = () => {
      const q = memLow(lab.q.trim());
      const hits = q ? all.filter(x => memLow(x.title).includes(q) || memLow(catOfEv(x).label).includes(q)).slice(0, 12) : [];
      $('#kbRes').innerHTML = hits.map(x => `<button type="button" class="lab-chip" data-kbadd="${x.id}">${x.emojis || catOfEv(x).icon || ''} ${esc(x.title)} <small>· ${esc(catOfEv(x).label)}</small></button>`).join('') || (q ? '<small class="lab-hint">Olay bulunamadı.</small>' : '');
    };
    const draw = () => memCached(draw0);
    const draw0 = () => {
      const seq = lab.seq.map(byId).filter(Boolean);
      $('#kbList').innerHTML = `<div class="sec-title" style="margin-top:0">🔗 Kombolar <small>· dokun: örnek dizi</small></div>${KB.map(r => {
        const n = kmbHit(r, seq) ? r.seq.length : kmbProg(r, seq);
        return `<button type="button" class="card" data-kbex="${r.k}" style="display:block;width:100%;text-align:left;margin-top:8px;cursor:pointer">
          <b>${r.icon} ${esc(r.name)}</b> <small>· ${esc(memFx(r))}</small><br><small>${esc(kmbSteps(r))}</small>
          <br><small>${n === r.seq.length ? '✅ Son adımda tuttu' : n ? `⏳ ${n}/${r.seq.length} · sıradaki: <b>${esc(kmbTokTr(r.seq[n]))}</b>` : `0/${r.seq.length} · ilk adım: ${esc(kmbTokTr(r.seq[0]))}`}</small></button>`;
      }).join('')}`;
      $('#kbSeq').innerHTML = `<div class="sec-title" style="margin-top:0">📜 Dizi <small>· ${seq.length} olay</small></div>
        ${seq.map((e, i) => {
          const r = memRule(seq.slice(0, i), e, null);
          return `<div style="display:flex;gap:8px;align-items:flex-start;padding:8px 0;border-top:1px solid rgba(127,127,127,.2)"><b style="min-width:22px;opacity:.6">${i + 1}.</b>
            <div style="flex:1">${e.emojis || ''} <b>${esc(e.title)}</b> <small>· ${esc(catOfEv(e).label)}</small>
              ${r ? `<br><span>${r.seq ? '🔗' : '🧠'} <b>${r.icon} ${esc(r.name)}</b> <small>· ${esc(memFx(r))}</small></span><br><small>💗 "${esc(r.say[0].replace(/\{sen\}/g, 'canım'))}"</small>` : '<br><small class="lab-hint">kural yok</small>'}</div>
            <button type="button" class="btn ghost sm" data-kbdel="${i}">✕</button></div>`;
        }).join('') || '<p class="about">Henüz olay yok: bir komboya dokun ya da 🔍 ile olay ekle.</p>'}
        ${seq.length ? '<button type="button" class="btn block sm" data-kbclr="1" style="margin-top:8px">↺ Baştan başla</button>' : ''}`;
    };
    $('#kbQ').oninput = e => { lab.q = e.target.value; drawRes(); };
    $('#kbRes').onclick = e => { const b = e.target.closest('[data-kbadd]'); if (b) { lab.seq.push(b.dataset.kbadd); draw(); } };
    $('#kbList').onclick = e => {
      const b = e.target.closest('[data-kbex]'), r = b && KB.find(x => x.k === b.dataset.kbex);
      if (!r) return;
      const s = kmbExample(r);
      if (s) { lab.seq = s.map(x => x.id); draw(); } else notify('Bu kombo için örnek dizi bulunamadı', '🔗');
    };
    $('#kbSeq').onclick = e => {
      const d = e.target.closest('[data-kbdel]');
      if (d) { lab.seq.splice(+d.dataset.kbdel, 1); draw(); }
      if (e.target.closest('[data-kbclr]')) { lab.seq = []; draw(); }
    };
    drawRes();
    draw();
  }
  /* 🎬 Sahne deneyi (#/sahne): Stories.SCENES sahnesini adım adım oynatır; hesap chat actStep ile aynı (değişince güncelle). Sohbete dokunmaz; dizi ui.scLab'da */
  function renderSceneLab() {
    const SC = Stories.SCENES || [], lab = ui.scLab || (ui.scLab = { id: (SC[0] || {}).id, seq: [] });
    view.innerHTML = `<div class="page-pad narrow monia">${pageHero('sahne', '🎬', 'Sahne deneyi', [`${SC.length} sahne`, 'sohbete dokunmaz'], '', { back: '#/deneyler' })}${labNav('sahne')}
      <div class="about card">Bir sahne seç ve adımlarını sırayla dokunarak oyna; her dokunuşta sohbette çıkacak sistem mesajı ve 💗 onun cümlesi yazar. Ayrıntı: <a href="#/kitap/hafiza/5">🎬 Sahneler</a>.</div>
      <div class="card"><div class="lab-chips" id="scList"></div></div>
      <div class="card" id="scRun"></div></div>`;
    const low = s => String(s || '').toLocaleLowerCase('tr'), all = allEvents();
    const evOf = t => all.find(x => low(x.title) === low(t));
    const sim = (d, seq) => {
      const need = d.need || d.steps.length, log = [];
      let a = null;
      const end = () => { const fx = a.skip ? d.fx.map(([l, v]) => [l, Math.round(v / 2)]) : d.fx; log.push([`🎉 ${d.icon} ${d.name} tamamlandı${a.skip ? ' (sıra karıştı, ödül yarım)' : ''} · ${memFx({ fx })}${d.end ? ' · ' + d.end : ''}`, 'end']); a = null; };
      const brk = why => { log.push([`💔 ${d.icon} ${d.name} bozuldu: ${why}${d.fail ? ' · ' + memFx({ fx: d.fail }) : ''}`, 'fail']); a = null; };
      seq.forEach(k => {
        if (!a) {
          if (k === 'open') { a = { done: [], idle: 0, skip: false, ready: false }; log.push([`🎬 Sahne başladı: ${d.icon} ${d.name} · ${d.mode === 'seq' ? 'sırayla ' : ''}${need} adım${d.fin ? ' + 🏁 ' + d.fin : ''}`, 'open']); }
          else log.push('· sahne kapalı: etkisi yok');
          return;
        }
        if (k === 'pl') return brk('mekân değişti');
        if (k === 'th') return brk('başka mekânın olayı');
        if (k === 'open') return log.push('· açılış tekrar: etkisi yok');
        if (k === 'x') return ++a.idle > (d.ttl || 4) ? brk('uzun süre sahneye dönmedin') : log.push(`· alakasız olay (${a.idle}/${d.ttl || 4})`);
        if (k === 'fin') {
          if (a.ready) return end();
          log.push([`⏩ ${d.icon} ${d.name} erken bitti (${a.done.length}/${need}) · sahne ödülü yok`, 'early']);
          a = null;
          return;
        }
        const si = +k;
        if (a.done.includes(si)) return log.push('· bu adım zaten yapıldı');
        if (d.mode === 'seq' && si !== d.steps.findIndex((s, i) => !a.done.includes(i))) a.skip = true;
        a.done.push(si);
        a.idle = 0;
        const n = a.done.length;
        if (a.ready || n < need) return log.push(a.ready ? `· ekstra adım: ${d.steps[si]}` : [`${d.icon} ${d.name} · ${n}/${need}`, 'step']);
        if (!d.fin) return end();
        a.ready = true;
        log.push([`🏁 ${d.icon} ${d.name}: ${n}/${need} adım tamam · sıra bitişte: ${d.fin}`, 'ready']);
      });
      return { a, log, need };
    };
    const draw = () => {
      const d = SC.find(s => s.id === lab.id) || SC[0];
      const scChip = s => `<button type="button" class="lab-chip${s === d ? ' on' : ''}" data-scid="${s.id}">${s.icon} ${esc(s.name)}</button>`;
      $('#scList').innerHTML = Stories.sceneGroups ? Stories.sceneGroups().map(({ c, ss }) => `<div style="width:100%;margin-top:6px"><small><b>${c.icon} ${esc(c.name)}</b> · ${ss.length}</small></div>${ss.map(scChip).join('')}`).join('') : SC.map(scChip).join('');
      if (!d) { $('#scRun').innerHTML = '<p class="about">Sahne yok.</p>'; return; }
      const { a, log, need } = sim(d, lab.seq), n = a ? Math.min(a.done.length, need) : 0;
      const want = a && d.mode === 'seq' ? d.steps.findIndex((s, i) => !a.done.includes(i)) : -1;
      const chip = (t, k, extra, pre) => { const e = evOf(t); return `<button type="button" class="lab-chip${extra || ''}" data-sck="${k}">${pre || ''}${e ? e.emojis || '' : '⚠️'} ${esc(t)}</button>`; };
      $('#scRun').innerHTML = `<div class="sec-title" style="margin-top:0">${d.icon} ${esc(d.name)} <small>· ${d.mode === 'seq' ? 'sıralı' : 'serbest'} · ${need} adım · ttl ${d.ttl || 4}${d.tag ? ' · 📍 ' + esc(d.tag) : ''}</small></div>
        <p class="about">${esc(d.desc || '')}<br><b>Ödül:</b> ${esc(memFx({ fx: d.fx }))}${d.fail ? ` · <b>Bozulursa:</b> ${esc(memFx({ fx: d.fail }))}` : ''}</p>
        <details><summary style="cursor:pointer"><b>💬 Onun cümleleri</b> <small>· sahneye özel ${((Stories.SCENE_SAY || {})[d.id] ? 'var' : 'yok')}</small></summary>
          <p class="about">🙋 <b>Teklifi</b> (yedek cevapta %35; evet → açılış olayı): ${[0, 1].map(i => `"${esc(actDemo(d, 'ask', i))}"`).join(' · ')}</p>
          <table class="bk-t"><tr><th>An</th><th>Sahneye özel (%75)</th></tr>${[['open', '▶️ Başladı'], ['end', '🎉 Tamamlandı']].map(([k, n]) => `<tr><td>${n}</td><td>${((((Stories.SCENE_SAY || {})[d.id] || {})[k]) || []).map(x => `"${esc(x)}"`).join('<br>') || '—'}</td></tr>`).join('')}</table>
          <small class="lab-hint">Adım, bitiş açıldı, bozuldu ve erken bitti anlarında genel havuz kullanılır; adımlarda cümle yarı yarıya gelir. Bot kuralı "=durum =sahne${esc(d.id)}&lt;an&gt;" hepsini ezer.</small></details>
        <p><b>${a ? `${'●'.repeat(n)}${'○'.repeat(need - n)} ${n}/${need}${a.ready ? ' · 🏁 bitiş açık' : ''}` : '○ sahne kapalı'}</b></p>
        <div class="lab-chips">${chip(d.open, 'open', a ? '' : ' on')}${d.steps.map((t, i) => chip(t, i, i === want ? ' on' : '', a && a.done.includes(i) ? '✓ ' : '')).join('')}${d.fin ? chip(d.fin, 'fin', a && a.ready ? ' on' : '', '🏁 ') : ''}</div>
        <div class="lab-chips" style="margin-top:8px"><button type="button" class="lab-chip" data-sck="x">✳️ Alakasız olay</button><button type="button" class="lab-chip" data-sck="th">🏷️ Başka mekânın olayı</button><button type="button" class="lab-chip" data-sck="pl">🗺️ Mekân değişti</button>${lab.seq.length ? '<button type="button" class="lab-chip" data-sck="clr">↺ Baştan</button>' : ''}</div>
        <div style="margin-top:10px">${log.map((l, i) => { const [t, k] = Array.isArray(l) ? l : [l];
          return `<div style="padding:6px 0;border-top:1px solid rgba(127,127,127,.2)"><b style="opacity:.6">${i + 1}.</b> ${esc(t)}${k ? `<br><span>💗 O: "${esc(actDemo(d, k, i))}"</span>${k === 'step' ? ' <small class="lab-hint">· sohbette yarı yarıya</small>' : ''}` : ''}</div>`; }).join('') || '<p class="about">Açılış olayına dokunarak başla.</p>'}</div>`;
    };
    $('#scList').onclick = e => { const b = e.target.closest('[data-scid]'); if (b) { lab.id = b.dataset.scid; lab.seq = []; draw(); } };
    $('#scRun').onclick = e => {
      const b = e.target.closest('[data-sck]');
      if (!b) return;
      if (b.dataset.sck === 'clr') lab.seq = []; else lab.seq.push(b.dataset.sck);
      draw();
    };
    draw();
  }
  /* 🧭 CarmenGuide (#/guide): eski Ben → ❓ Yardım bölümü site olarak. Kitaplık, olay rehberi, bot deneyi, benim mesajlarım, nasıl çalışır */
  /* 📅 Gündem deneyi (#/gundem): life.js GUNDEM konuları; seçilen karakterin kopyasında adımlar (lfGNeed şartı, lfGFx etkisi, 🗳️ vazgeçme, 🎨 renk).
   * Sohbete ve karaktere dokunmaz; seçim bu oturumda (ui.agLab) */
  const AG_TONE = { shy: '🙈 Utangaç', stub: '😤 İnatçı', dom: '👑 Dominant', cold: '🧊 Soğuk', flirt: '😏 Flörtöz', sly: '🙄 Alaycı', warm: '💗 Romantik', fun: '😜 Neşeli' };
  function renderAgendaLab() {
    const X = LF(), G = X.GUNDEM || [], lab = ui.agLab || (ui.agLab = { ch: (chars()[0] || {}).id || '', k: '', no: false, color: '' });
    const nFx = G.filter(g => g.steps.some(s => s.fx)).length;
    view.innerHTML = `<div class="page-pad narrow monia">${pageHero('deneyler', '📅', 'Gündem deneyi', [`${G.length} konu`, `${nFx} ✨ değişim`, 'sohbete dokunmaz'], '', { back: '#/deneyler' })}${labNav('gundem')}
      <div class="about card">Sohbette yazdığını anlamadığında ya da sohbet sakinken bazen kendi hayatından bir konu açar; konu günler içinde 3 adımda ilerler (yeni konu son bitenden 20 saat ya da 30 mesaj sonra, sonraki adım 6 saat ya da 25 mesaj sonra). ✨ değişim gündemleri bitince karakterin özellikleri gerçekten değişir. Burada bir kopyada dene; karakterin değişmez.</div>
      <div class="card"><div class="field"><label>👤 Karakter</label><select id="agCh"><option value="">(özelliksiz)</option>${chars().map(k => `<option value="${esc(k.id)}"${k.id === lab.ch ? ' selected' : ''}>${esc(k.name)}</option>`).join('')}</select></div>
        <div class="lab-chips" style="margin-top:8px"><button type="button" class="lab-chip${lab.no ? ' on' : ''}" data-agno="1">🗳️ Hayır de</button>
          <select id="agCol" style="margin-left:6px"><option value="">🎨 Rastgele renk</option>${LF_HAIR.map(h => `<option value="${h}"${lab.color === h ? ' selected' : ''}>🎨 ${esc(CM_HAIR[h])}</option>`).join('')}</select>
          <select id="agTone" style="margin-left:6px"><option value="">🎭 Karakterin tarzı</option>${Object.entries(AG_TONE).map(([k, l]) => `<option value="${k}"${lab.tone === k ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select></div></div>
      <div class="card"><div class="sec-title" style="margin-top:0">📅 Konular</div><div class="lab-chips" id="agPick"></div></div>
      <div id="agBody"></div></div>`;
    const body = $('#agBody'), pickBox = $('#agPick');
    const src = () => byId(lab.ch) || { id: 'lab', name: 'Deney', traits: [] };
    const draw = () => {
      const c = src();
      pickBox.innerHTML = G.map(g => `<button type="button" class="lab-chip${lab.k === g.k ? ' on' : ''}" data-agk="${g.k}">${lfGNeed(c, g) ? '' : '🚫 '}${g.icon} ${esc(g.name)}${g.steps.some(s => s.fx) ? ' ✨' : ''}</button>`).join('');
      const g = G.find(x => x.k === lab.k);
      let html = '';
      if (g) {
        const k = JSON.parse(JSON.stringify(c)), gs = { k: g.k, no: lab.no ? 1 : 0, pick: lab.color }, v = {}, tn = lab.tone ? (X.VOTE_TONE || []).find(x => x.k === lab.tone) : lfTone(c);
        const need = g.need ? [g.need.has && `biri: ${g.need.has.join(' / ')}`, g.need.not && `hiçbiri: ${g.need.not.join(' / ')}`, g.need.ask && `❤️ Aşk ≥ ${g.need.ask}`].filter(Boolean).join(' · ') : 'herkes';
        const rows = [];
        for (let i = 0; i < g.steps.length; i++) {
          const st = g.steps[i], fl = s => esc(lfFill(s, { isim: 'Pamuk', ...v }));
          let fxh = '';
          if (st.fx) {
            if (gs.no && st.no) { rows.push(`<div style="padding:8px 0;border-top:1px solid var(--line)"><b>${i + 1}. 🗳️ vazgeçti</b>${st.no.map(s => `<p style="margin:4px 0">💗 ${fl(s)}</p>`).join('')}<small class="muted">Konu burada biter: “${esc(lfFill(g.endNo || g.end, v))}”. (İnatçı / Asi / Şımarık / Kibirli %40 yine yapar.)</small></div>`); break; }
            const fr = lfGFx(k, st.fx, gs);
            Object.assign(v, fr.v);
            const ph = g.ph && fr.log.length && lfPhMake(k, g, v), LD = LF().CHG_PH_LEAD || {};
            fxh = `<p style="margin:4px 0">✨ <b>${fr.log.length ? esc(fr.log.join(' · ')) : 'değişen yok (zaten öyle)'}</b></p>
              ${ph ? `<p style="margin:4px 0">📸 ${esc(pickOne([...(LD[phPers(k)] || []), ...(LD.def || [])]))}</p>${phCard(ph, '', k)}` : ''}`;
          }
          const tq = st.vote && tn ? tn.q.map(s => lfFill(s, { q: st.ask[0] })) : st.ask ? [st.ask[0]] : [];
          rows.push(`<div style="padding:8px 0;border-top:1px solid var(--line)"><b>${i + 1}. adım</b>${st.say.map(s => `<p style="margin:4px 0">💗 ${fl(s)}</p>`).join('')}
            ${tq.map(s => `<p style="margin:4px 0">${st.vote ? '🗳️' : st.color ? '🎨' : st.name ? '🐱' : '❔'} ${esc(s)}${st.vote ? ' <small class="muted">(evet / hayır)</small>' : st.color ? ' <small class="muted">(cevabındaki renk)</small>' : ''}</p>`).join('')}
            ${st.vote && tn ? `<p style="margin:4px 0"><small class="muted">✅ ${esc(tn.yes[0])} · 🙅 ${esc(tn.no[0])}</small></p>` : ''}
            ${st.ev ? `<p style="margin:4px 0">☕ Davet: <b>${esc(st.ev)}</b></p>` : ''}${fxh}</div>`);
        }
        const last = rows.length === g.steps.length;
        html = `<div class="card"><div class="sec-title" style="margin-top:0">${g.icon} ${esc(g.name)}</div>
          <p class="about">🔒 Şart: ${esc(need)} · ${lfGNeed(c, g) ? '✅ bu karaktere uygun' : '🚫 bu karakterde açılmaz'}</p>
          <p class="about">🎭 Soru tarzı: <b>${esc(tn ? AG_TONE[tn.k] || tn.k : 'Varsayılan')}</b> <small>(kişiliğe göre: ${Object.values(AG_TONE).join(' · ')})</small></p>${rows.join('')}
          ${last ? `<p style="margin-top:8px">📔 Sonunda: <b>${esc(lfFill(g.end, v))}</b></p>` : ''}</div>`;
      }
      const L = (c.lf || {}), cur = L.g && G.find(x => x.k === L.g.k);
      html += `<div class="card"><div class="sec-title" style="margin-top:0">👤 ${esc(c.name)} · gerçek gündemi</div>
        <p>${cur ? `${cur.icon} <b>${esc(cur.name)}</b> · ${L.g.s} / ${cur.steps.length} adım${L.g.no ? ' · 🗳️ hayır dedin' : ''}` : 'Şu an süren bir konu yok.'}</p>
        ${(L.gdone || []).length ? `<p class="about">✅ Biten: ${L.gdone.map(d => { const x = G.find(y => y.k === d.k); return x ? `${x.icon} ${esc(x.name)}${d.no ? ' (vazgeçti)' : ''}` : ''; }).filter(Boolean).join(' · ')}</p>` : ''}
        ${(L.chg || []).length ? `<p class="about">✨ Değişenler: ${L.chg.map(x => `${esc(x.t)} <small>(${anDay(x.at)})</small>`).join(' · ')}</p>` : ''}</div>`;
      body.innerHTML = html;
    };
    $('#agCh').onchange = e => { lab.ch = e.target.value; draw(); };
    $('#agCol').onchange = e => { lab.color = e.target.value; draw(); };
    $('#agTone').onchange = e => { lab.tone = e.target.value; draw(); };
    view.querySelector('[data-agno]').onclick = e => { lab.no = !lab.no; e.currentTarget.classList.toggle('on', lab.no); draw(); };
    pickBox.onclick = e => { const b = e.target.closest('[data-agk]'); if (!b) return; lab.k = lab.k === b.dataset.agk ? '' : b.dataset.agk; draw(); };
    draw();
  }
  /* 📱 Kesinti deneyi (#/kesinti): fantezilere özel kesintiler (js/data/fant-interrupts.js). Fantezi seç → 🎲 Dene ile bir durum + bir cevap,
   * altında bütün durumlar ve cevapları. Sohbete dokunmaz; seçim bu oturumda kalır (ui.fiLab) */
  function renderFantIntLab() {
    const FI = Stories.FANT_INTERRUPTS || {}, fs = FANT_BOOK.filter(([k]) => (FI[k] || []).length);
    const nS = fs.reduce((a, [k]) => a + FI[k].length, 0), nR = fs.reduce((a, [k]) => a + FI[k].reduce((b, x) => b + x.r.length, 0), 0);
    const lab = ui.fiLab || (ui.fiLab = { k: (fs[0] || [])[0] || '', try: null });
    view.innerHTML = `<div class="page-pad narrow monia">${pageHero('kesinti', '📱', 'Kesinti deneyi', [`${fs.length} fantezi`, `${nS} durum`, `${nR} cevap`], '', { back: '#/deneyler' })}${labNav('kesinti')}
      <div class="about card">Sohbette ⋯ Diğer → <b>📱 Kesintiler</b> açıksa, pozisyon ya da fantezi olayından sonra bazen bir kesinti olur. Bir fantezi sürüyorsa (%12, Cheating'de %22) bu kesintilerin çoğu (%70) o fanteziye özeldir; bot modunda karakter aşağıdaki cevaplardan biriyle karşılık verir. Burada dene; sohbetlerin değişmez.</div>
      <div class="card"><div class="sec-title" style="margin-top:0">🦄 Fantezi</div><div class="lab-chips" id="fiPick">${fs.map(([k, ic, t]) => `<button type="button" class="lab-chip${lab.k === k ? ' on' : ''}" data-fik="${k}">${ic} ${esc(t)}</button>`).join('')}</div></div>
      <div class="card" id="fiTry"></div>
      <div id="fiList"></div></div>`;
    const tbox = $('#fiTry'), lbox = $('#fiList');
    const draw = () => {
      const f = fs.find(([k]) => k === lab.k), L = (f && FI[f[0]]) || [], t = lab.try && L[lab.try[0]];
      tbox.innerHTML = `<div class="sec-title" style="margin-top:0">🎲 Dene <small>· ${f ? `${f[1]} ${esc(f[2])} · ${esc(f[3])}` : ''}</small></div>
        ${t ? `<p style="text-align:center;font-style:italic;opacity:.8;margin:8px 0">${esc(t.g)}</p><p style="margin:6px 0"><b>💬</b> ${esc(t.r[lab.try[1]])}</p>` : '<p class="about">Dokun: rastgele bir kesinti ve karakterin cevabı.</p>'}
        <button type="button" class="btn primary block sm" data-fitry="1">🎲 Kesinti oldur</button>`;
      lbox.innerHTML = L.map((x, i) => `<details class="card" style="margin-top:10px"${t && lab.try[0] === i ? ' open' : ''}><summary style="cursor:pointer"><b>${esc(x.g)}</b> <small>· ${x.r.length} cevap</small></summary>
        ${x.r.map((y, j) => `<div style="display:flex;gap:8px;padding:6px 0;border-top:1px solid rgba(127,127,127,.2)"><b style="min-width:22px;opacity:.6">${j + 1}.</b><span>${esc(y)}</span></div>`).join('')}</details>`).join('');
    };
    $('#fiPick').onclick = e => {
      const b = e.target.closest('[data-fik]');
      if (!b) return;
      lab.k = b.dataset.fik; lab.try = null;
      $('#fiPick').querySelectorAll('[data-fik]').forEach(x => x.classList.toggle('on', x === b));
      draw();
    };
    tbox.onclick = e => {
      if (!e.target.closest('[data-fitry]')) return;
      const L = FI[lab.k] || [];
      if (!L.length) return;
      const i = Math.floor(Math.random() * L.length);
      lab.try = [i, Math.floor(Math.random() * L[i].r.length)];
      draw();
    };
    draw();
  }
  /* 📰 Durum deneyi (#/durum): eşik notlarından örnek (renderChat stateStep ile aynı biçim), Zevk / Güven / Aşk önce → sonra eşik hesabı,
   * 👀 hareketler (ST_GEST, stGest'teki _ciplak / _sx seçimi). Sohbete dokunmaz; seçim bu oturumda (ui.stLab) */
  function renderStateLab() {
    const lab = ui.stLab || (ui.stLab = { k: '', note: '', z: [45, 82], g: [40, 55], a: [60, 45], gk: 'istek', bare: false, sx: false, try: '', q: ['her', 'sx'], qTry: '' });
    if (!ST_GEST[lab.gk]) lab.gk = 'istek';
    if (!lab.q) lab.q = ['her', 'sx'];
    const QH = [['sx', '🔥', 'Sevişirken'], ['kor', '🛡️', 'Korunma / içine'], ['sonra', '💦', 'Bitişten sonra'], ['sen', '🙋', 'Senin hakkında'], ['tanis', '😊', 'Tanışma'], ['sq', '🗜️', 'Sıkıştırma'], ['ls', '👩‍❤️‍👩', 'Lezbiyen'], ['fant', '🦄', 'Fantezi'], ['soru', '❔', 'Diğer']];
    const QM = [['istek', '🔥', 'İstek ve seks'], ['poz', '🍑', 'Pozisyon ve olay'], ['vucut', '👙', 'Vücut'], ['deneyim', '🧠', 'Deneyim'], ['kor', '🛡️', 'Korunma'], ['ls', '👩‍❤️‍👩', 'Lezbiyen'], ['hayat', '💞', 'Hayatı'], ['ozel', '🔒', 'Özel sorular']];
    const qPool = () => (lab.q[0] === 'her' ? ST_QHER : ST_QME)[lab.q[1]] || [];
    const nm = String((chars()[0] || {}).name || 'Ayşe').split(' ')[0], LV = ['Kapalı', 'Az', 'Çok'];
    const sysN = t => `<div class="sys" style="color:inherit;background:rgba(127,127,127,.12);margin:8px auto">${esc(t)}</div>`;
    const feelN = (k, x) => { const [ic, ln] = pickOne(ST_SAY[k]).split('|'), s = ln.replace(/\{x\}/g, x || ''); return `${ic} "${s.charAt(0).toLocaleUpperCase('tr') + s.slice(1)}"`; };
    // [tür, simge, ad, ne zaman, örnek üretici]
    const KINDS = [
      ['fin', '💦', 'Bitiş', 'boşalma etiketli bir olaydan sonra (Az\'da da beklemesiz); içine, kondom yırtılınca, hap varken ayrı', () => feelN(pickOne(['fin', 'finIcine', 'finYirtik', 'finHap']))],
      ['und', '👗', 'Soyunma', 'bir parça çıkınca; hepsi çıktıysa ayrı cümle', () => Math.random() < .3 ? feelN('undCiplak') : feelN('undYari', pickOne(['bluz', 'etek', 'sütyen', 'tanga', 'elbise']))],
      ['z', '🥴', 'Zevk', 'senin Zevk\'in 50 / 80 / 95\'i geçince; o fark eder', () => feelN('z' + pickOne([50, 80, 95]))],
      ['mode', '💥', 'Mod', 'Mode değişince: sertleşti ya da yumuşadı', () => feelN(pickOne(['modeUp', 'modeDn']))],
      ['mk', '💜', 'İz', 'yeni bir iz kalınca', () => feelN('mk')],
      ['batt', '🔋', 'Pil', 'oyuncak pili %20\'nin altına inince / bitince', () => feelN(pickOne(['battLow', 'battOff']))],
      ['feel', '🤝', 'Güven / Aşk', '25 / 50 / 75 / 100 eşiğinde, iki yönde de', () => feelN(pickOne(['gUp', 'gDn', 'aUp', 'aDn']))],
      ['ara', '🕰️', 'Ara', '3 saatten uzun aradan sonraki ilk olayda', () => feelN('ara')],
      ['saat', '🌙', 'Gün dilimi', 'sohbet saati gece / sabah / öğle / akşama geçince', () => feelN(pickOne(['saat_gece', 'saat_sabah', 'saat_ogle', 'saat_aksam']))],
      ['drunk', '🍷', 'Sarhoşluk', 'onun 🍷 Sarhoşluk\'u 30 / 60 / 90\'ı geçince', () => feelN('drunk' + pickOne([30, 60, 90]))],
      ['jeal', '😤', 'Kıskançlık', 'onun 😤 Kıskançlık\'ı 30 / 60 / 90\'ı geçince', () => feelN('jeal' + pickOne([30, 60, 90]))],
      ['sus', '🕵️', 'Şüphe / kural', 'evliyken 🕵️ Şüphe 30 / 60 / 90\'ı geçince ya da 📜 Kural İhlali artınca', () => feelN(pickOne(['sus30', 'sus60', 'sus90', 'ihlal']))],
      ['milk', '🍼', 'Süt', 'onun 🍼 Süt\'ü 80 / 95\'i geçince', () => feelN('milk' + pickOne([80, 95]))],
      ['preg', '🤰', 'Hamilelik', 'hamile kalınca ve haftası ilerleyince (Az\'da sadece dönem değişince: 13. ve 27. hafta)', () => feelN(pickOne(['pregNew', 'preg1', 'preg2', 'preg3']))],
      ['cyc', '🩸', 'Döngü', 'döngü evresi değişince (regl, düşük risk, riskli gün)', () => feelN(pickOne(['cyc_regl', 'cyc_erken', 'cyc_riskli', 'cyc_gec']))],
      ['sleep', '😴', 'Uyku', 'uyurken kıpırdayınca ya da uyanınca', () => feelN(pickOne(['sleepStir', 'sleepWake']))],
      ['hair', '💇‍♀️', 'Saç', 'saç etiketli bir olayda', () => feelN('hair')],
      ['mem', '🧠', 'Hafıza', '🧠 olay hafızası bir kuralı tutunca', () => feelN('mem')],
      ['first', '🔁', 'İlk kez', 'bu karakterle bir pozisyon, fantezi ya da bitiş ilk kez olunca (%50)', () => feelN('first')],
      ['like', '❤️', 'Sevdiği / sevmediği', '❤️ sevdiği ya da 💔 sevmediği bir olay olunca (sohbet başına olay başı bir kez)', () => feelN(pickOne(['like', 'dislike']))],
      ['fant', '🦄', 'Fantezi', 'bir fantezi / rol bu sohbette ilk kez başlayınca', () => feelN('fant')],
      ['risk', '👀', 'Açık mekân', 'açık mekânda 👀 gerilim 40 / 70\'e gelince', () => feelN(pickOne(['risk40', 'risk70']))],
      ['place', '📍', 'Mekan', 'bir mekâna gelince (Az\'da %50); mekana ya da grubuna göre', () => stQuote(pickOne(ST_PLACE[pickOne(Object.keys(ST_PLACE))]))],
      ['scene', '🎬', 'Sahne', 'bir 🎬 sahne açılınca, adımlarda (bazen), bitişe hazır olunca, tamamlanınca ya da bozulunca; sahnenin kategorisine göre', () => (s => s ? stQuote(pickOne(scNotePool(s, pickOne(['open', 'step', 'ready', 'end', 'fail'])))) + ` · ${s.icon} ${s.name}` : '')(pickOne(Stories.SCENES || []))],
      ['origin', '🌍', 'Memleket', 'sevişmeden, kendiliğinden ara sıra (Az %8 / Çok %15); 9 bölge', () => stQuote(pickOne(ST_ORIGIN[pickOne(Object.keys(ST_ORIGIN))]))]];
    const GK = [['istek', '🤲', 'Bir şey isterken'], ['mekan', '🚪', 'Mekan / plan önerirken'], ['ovgu', '💐', 'Övünce'], ['sicak', '👚', 'Övünce, istekliyken / kendiliğinden'], ['azgin', '🔥', 'Azgın sözde']];
    const gPool = () => (lab.sx && ST_GEST[lab.gk + '_sx']) || (lab.bare && ST_GEST[lab.gk + '_ciplak']) || ST_GEST[lab.gk] || [];
    view.innerHTML = `<div class="page-pad narrow monia" id="stLab">${pageHero('durum', '📰', 'Durum deneyi', [`${KINDS.length} eşik notu`, `${Object.values(ST_GEST).reduce((a, x) => a + x.length, 0)} hareket`], '', { back: '#/deneyler' })}${labNav('durum')}
      <div class="about card">Bir olay bir değeri bir eşiğin öbür yanına geçirince ya da o sana bir şey sorunca, iltifat edince sohbete kesintiler gibi küçük bir <b>📰 durum notu</b> düşer. Burada dene; sohbetlerin değişmez.
        <button type="button" class="btn ghost block sm" id="stLv" style="margin-top:8px">📰 Durum kartları: ${LV[stNoteLvl()]} · değiştir</button></div>
      <div class="card"><div class="sec-title" style="margin-top:0">📊 Eşik notları</div><div class="lab-chips" id="stKinds"></div><div id="stNote"></div></div>
      <div class="card" id="stTh"></div>
      <div class="card"><div class="sec-title" style="margin-top:0">❔ Sorular</div><div id="stQ"></div></div>
      <div class="card"><div class="sec-title" style="margin-top:0">👀 Hareketler</div><div class="lab-chips" id="stG"></div><div id="stGTry"></div></div>
      <div class="card"><div class="sec-title" style="margin-top:0">🎭 Kişilik ve 🍒 beden</div><div id="stPB"></div></div></div>`;
    const draw = () => {
      $('#stKinds').innerHTML = KINDS.map(([k, ic, t]) => `<button type="button" class="lab-chip${lab.k === k ? ' on' : ''}" data-stk="${k}">${ic} ${esc(t)}</button>`).join('');
      const K = KINDS.find(x => x[0] === lab.k);
      $('#stNote').innerHTML = K ? `<p class="about" style="margin:8px 0 0">📌 ${esc(K[3])}</p>${sysN(lab.note)}` : '<p class="about">Bir türe dokun: örnek not.</p>';
      // 🎚️ önce → sonra: geçilen eşik ve gelecek not (stateStep ile aynı eşikler)
      const row = (f, ic, lb, ths) => {
        const [a, b] = lab[f], t = ths.slice().reverse().find(x => a < x && b >= x), d = ths.find(x => a >= x && b < x);
        const q = k => `${ST_SAY[k][0].replace('|', ' "')}"`, note = f === 'z' ? (t ? q('z' + t) : '') : t ? q(f + 'Up') : d ? q(f + 'Dn') : '';
        return `<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:8px 0"><b style="min-width:84px">${ic} ${esc(lb)}</b>
          <input type="number" min="0" max="100" value="${a}" data-sth="${f}|0" style="width:64px"> → <input type="number" min="0" max="100" value="${b}" data-sth="${f}|1" style="width:64px">
          <small class="about">${t ? `⬆️ ${t} geçildi` : d ? `⬇️ ${d} altına indi` : 'eşik yok · not gelmez'}${f === 'z' && d ? ' (Zevk düşüşü not getirmez)' : ''}</small></div>${note && !(f === 'z' && !t) ? sysN(note) : ''}`;
      };
      $('#stTh').innerHTML = `<div class="sec-title" style="margin-top:0">🎚️ Eşik dene</div>${row('z', '🥴', 'Zevk', [50, 80, 95])}${row('g', '🤝', 'Güven', [25, 50, 75, 100])}${row('a', '❤️', 'Aşk', [25, 50, 75, 100])}`;
      // ❔ onun sorusundan önce (ST_QHER) · ❓ senin soruna cevabından önce (ST_QME)
      const qChips = (side, L) => L.map(([k, ic, t]) => `<button type="button" class="lab-chip${lab.q[0] === side && lab.q[1] === k ? ' on' : ''}" data-stq="${side}|${k}">${ic} ${esc(t)}</button>`).join('');
      const QP = qPool();
      $('#stQ').innerHTML = `<p class="about" style="margin:0">❔ <b>Onun soruları</b>: sormadan hemen önce</p><div class="lab-chips">${qChips('her', QH)}</div>
        <p class="about" style="margin:8px 0 0">❓ <b>Senin soruların</b>: cevabından önce (🔒 özel sorularda yarı yarıya özel tepki)</p><div class="lab-chips">${qChips('me', QM)}</div>
        ${lab.qTry ? sysN(lab.qTry) : ''}<button type="button" class="btn primary block sm" data-stqtry="1">🎲 Dene</button>
        <details style="margin-top:8px"><summary style="cursor:pointer"><b>Bütün cümleler</b> <small>· ${QP.length}</small></summary>${QP.map(x => `<div style="padding:6px 0;border-top:1px solid rgba(127,127,127,.2)">${esc(stQuote(x))}</div>`).join('')}</details>`;
      $('#stG').innerHTML = `${GK.map(([k, ic, t]) => `<button type="button" class="lab-chip${lab.gk === k ? ' on' : ''}" data-stg="${k}">${ic} ${esc(t)}</button>`).join('')}
        <button type="button" class="lab-chip${lab.bare ? ' on' : ''}" data-stx="bare">🫣 Çıplak</button><button type="button" class="lab-chip${lab.sx ? ' on' : ''}" data-stx="sx">🔥 Sevişirken</button>`;
      const P = gPool();
      $('#stGTry').innerHTML = `${lab.try ? sysN(lab.try) : '<p class="about">🎲 Dene: o durumda gelebilecek bir hareket.</p>'}<button type="button" class="btn primary block sm" data-stgtry="1">🎲 Dene</button>
        <details style="margin-top:8px"><summary style="cursor:pointer"><b>Bütün hareketler</b> <small>· ${P.length}</small></summary>${P.map(x => `<div style="padding:6px 0;border-top:1px solid rgba(127,127,127,.2)">${esc(stQuote(x))}</div>`).join('')}</details>`;
      // 🎭 kişilik (ST_PERS) · 🍒🍑 beden (ST_BODY): seçilenin bütün cümleleri
      const KL = { ovgu: '💐 Övünce', azgin: '🔥 Azgın sözde', sicak: '👚 İstekliyken', istek: '🤲 İsterken', mekan: '🚪 Önerirken', qme: '❓ Senin sorunda', qher: '❔ Onun sorusunda' };
      const BL = [['boobBig', '🍒 Büyük göğüs (90+)'], ['boobSmall', '🍒 Küçük göğüs (75 ve altı)'], ['buttBig', '🍑 Büyük kalça (L, XL)'], ['buttSmall', '🍑 Küçük kalça (XS, S)']];
      const line = x => `<div style="padding:6px 0;border-top:1px solid rgba(127,127,127,.2)">${esc(stQuote(x))}</div>`;
      const pk = lab.pk || 'Utangaç', P2 = ST_PERS[pk] ? Object.entries(ST_PERS[pk]).map(([k, L]) => `<p class="about" style="margin:8px 0 0"><b>${esc(KL[k] || k)}</b></p>${L.map(line).join('')}`).join('')
        : ST_BODY[pk] ? `<p class="about" style="margin:8px 0 0"><b>Sevişmeden</b> (kendiliğinden / iltifatta %35)</p>${ST_BODY[pk].gen.map(line).join('')}<p class="about" style="margin:8px 0 0"><b>Pozisyonda</b> (az %20 / çok %35, 6 mesaj arayla)</p>${ST_BODY[pk].sx.map(line).join('')}` : '';
      $('#stPB').innerHTML = `<p class="about" style="margin:0">🎭 Karakterde bu kişilik varsa notların yarısı bu cümlelerden gelir.</p><div class="lab-chips">${Object.keys(ST_PERS).map(t => `<button type="button" class="lab-chip${pk === t ? ' on' : ''}" data-stpk="${esc(t)}">${esc(t)}</button>`).join('')}</div>
        <p class="about" style="margin:8px 0 0">🍒🍑 Bedenine göre</p><div class="lab-chips">${BL.map(([k, t]) => `<button type="button" class="lab-chip${pk === k ? ' on' : ''}" data-stpk="${k}">${esc(t)}</button>`).join('')}</div>${P2}`;
    };
    const root = $('#stLab');
    root.onclick = e => {
      const k = e.target.closest('[data-stk]'), g = e.target.closest('[data-stg]'), x = e.target.closest('[data-stx]');
      if (e.target.closest('#stLv')) { const v = (stNoteLvl() + 1) % 3; stNoteLvl(v); $('#stLv').textContent = `📰 Durum kartları: ${LV[v]} · değiştir`; notify(`📰 Durum kartları: ${LV[v]}`, '📰'); return; }
      if (k) { lab.k = k.dataset.stk; lab.note = KINDS.find(y => y[0] === lab.k)[4](); draw(); }
      if (g) { lab.gk = g.dataset.stg; lab.try = ''; draw(); }
      if (x) { lab[x.dataset.stx] = !lab[x.dataset.stx]; lab.try = ''; draw(); }
      if (e.target.closest('[data-stgtry]')) { lab.try = stQuote(pickOne(gPool())); draw(); }
      const pb = e.target.closest('[data-stpk]');
      if (pb) { lab.pk = pb.dataset.stpk; draw(); }
      const q = e.target.closest('[data-stq]');
      if (q) { lab.q = q.dataset.stq.split('|'); lab.qTry = stQuote(pickOne(qPool())); draw(); }
      if (e.target.closest('[data-stqtry]')) { lab.qTry = stQuote(pickOne(qPool())); draw(); }
    };
    root.onchange = e => {
      const h = e.target.closest('[data-sth]');
      if (!h) return;
      const [f, i] = h.dataset.sth.split('|');
      lab[f][+i] = Math.max(0, Math.min(100, +h.value || 0));
      draw();
    };
    draw();
  }
  /* 👩‍❤️‍👩 Lezbiyen deneyi (#/lezbiyen): Lesbian Foreplay / Finish olayları; seçilen 🌸 Tecrübe ve ⏱️ Dayanıklılık'la (profil değişmez)
   * benim mesajlarım (ME_EV_LINES), onun baloncukları (EXP_LINES, ST_LINES_F) ve Zevk hızı (ST_MUL). Seçim bu oturumda kalır (ui.lsLab) */
  function renderLesLab() {
    const u = S().user, evs = allEvents().filter(isLesEv), fp = evs.filter(e => e.cat !== LES_FIN), fin = evs.filter(e => e.cat === LES_FIN);
    const lab = ui.lsLab || (ui.lsLab = { exp: u.exp || '', st: u.stamina || '', id: (evs[0] || {}).id || '', try: null });
    const ME = Stories.ME_EV_LINES || {}, nMe = evs.reduce((a, e) => a + (ME[e.title] || []).length, 0), hid = allEvents().filter(e => !isLesEv(e) && lesNo(e)).length;
    const e = evs.find(x => x.id === lab.id) || evs[0], isFin = !!e && e.cat === LES_FIN, isAf = !!e && e.cat === LES_AF, nm = 'Selin';
    const XL = isAf ? [] : ((Stories.EXP_LINES || {})[(Stories.EXP_KIND || {})[lab.exp]] || {})[isFin ? 'fin' : 'fp'] || [];
    const SL = (Stories.ST_LINES_F || {})[ST_KIND[lab.st]] || {}, sIn = isFin || isAf ? [] : SL.in || [], sNear = isFin || isAf ? [] : SL.near || [], sCum = isFin ? SL.cum || [] : [];
    const mine = e ? (ME[e.title] || []).map(x => x.replace(/\{o\}/g, nm)) : [];
    const chip = (attr, v, cur, l) => `<button type="button" class="lab-chip${cur === v ? ' on' : ''}" data-${attr}="${esc(v)}">${esc(l || v || 'yok')}</button>`;
    const li = l => l.length ? `<ol>${l.map(x => `<li>${esc(x)}</li>`).join('')}</ol>` : '<p class="about">Yok.</p>';
    view.innerHTML = `<div class="page-pad narrow monia">${pageHero('lezbiyen', '👩‍❤️‍👩', 'Lezbiyen deneyi', [`${evs.length} olay`, `${nMe} mesaj`, `${hid} gizlenen`], '', { back: '#/deneyler' })}${labNav('lezbiyen')}
      <div class="about card">${meTransF() ? '⚧️ Profilin trans kadın: 💋 Lesbian Foreplay ve 🌙 Lesbian After olayları sohbette çıkar, penisli olaylar da açık.' : meFemale() ? `${GENDER_L[meG()][0]} Profilin ${GENDER_L[meG()][1].toLocaleLowerCase('tr')}: her sohbetin penissiz (lezbiyen) ilişki. Bu olaylar 📜 Olay yaz ve ⚡ Kısayollarda çıkar; ${hid} olay (penisli olaylar ve Cumming) gizlenir.` : '♂️ Profilin erkek: bu olaylar sohbette görünmez, sadece ♀ Kadın açılan hesaplarda çıkar. Burada yine de deneyebilirsin.'} Deney profilini değiştirmez.</div>
      <div class="card" id="lsPick"><div class="sec-title" style="margin-top:0">🌸 Tecrübe <small>· onun cevabı (Average: yok)</small></div>
        <div class="lab-chips">${chip('lsexp', '', lab.exp)}${EXP_LEVELS.map(v => chip('lsexp', v, lab.exp)).join('')}</div>
        <div class="sec-title">⏱️ Dayanıklılık <small>· 🥴 Zevk hızı ×${ST_MUL[lab.st] || 1} · onun cevabı (Average: yok)</small></div>
        <div class="lab-chips">${chip('lsst', '', lab.st)}${STAMINA_LEVELS.map(v => chip('lsst', v, lab.st)).join('')}</div>
        ${[['💋 Lesbian Foreplay', 'c:mvlesfp01x'], ['✂️ Lesbian Sex', 'c:mvlessex01x']].map(([l, c]) => `<div class="sec-title">${l}</div><div class="lab-chips">${fp.filter(x => x.cat === c).map(x => chip('lsev', x.id, e && e.id, `${x.emojis || ''} ${x.title}`)).join('')}</div>`).join('')}
        <div class="sec-title">🌊 Lesbian Finish</div><div class="lab-chips">${fin.map(x => chip('lsev', x.id, e && e.id, `${x.emojis || ''} ${x.title}`)).join('')}</div>
        <div class="sec-title">🌙 Lesbian After</div><div class="lab-chips">${fp.filter(x => x.cat === LES_AF).map(x => chip('lsev', x.id, e && e.id, `${x.emojis || ''} ${x.title}`)).join('')}</div></div>
      ${e ? `<div class="card"><div class="sec-title" style="margin-top:0">${e.emojis || ''} ${esc(e.title)}</div><p>${esc(e.desc || '')}</p>
        <p class="about">${isAf ? '🌙 Sonrası: bitişten sonra elle yazılır, kendiliğinden gelmez. 🥴 Zevk vermez; 🤝 Samimiyet ve ❤️ Aşk getirir.' : isFin ? '🌊 Bitiş: elle yazılır ya da 🥴 Zevk 80\'e gelince bitişlerden biri kendiliğinden (rastgele) gelir; Zevk sıfırlanır.' : `💋 Ön sevişme pozisyon gibi sayılır: her olayda 🥴 Zevk +4 / +7 / +10 × Dayanıklılık ×${ST_MUL[lab.st] || 1}. Zevk 80\'e gelince kendiliğinden bir 🌊 bitiş gelir.`}</p>
        ${lab.try ? `<div style="margin:8px 0"><p><b>🗣️ Sen:</b> ${esc(lab.try[0] || '')}</p>${lab.try[1] ? `<p><b>💗 ${nm}:</b> ${esc(lab.try[1])}</p>` : ''}</div>` : ''}
        <button type="button" class="btn primary block sm" data-lstry="1">🎲 Dene</button></div>
      <details class="card" open><summary style="cursor:pointer"><b>🗣️ Benim mesajlarım</b> <small>· ${mine.length}</small></summary>${li(mine)}</details>
      <details class="card"><summary style="cursor:pointer"><b>🌸 Onun cevabı · Tecrübe</b> <small>· ${esc(lab.exp || 'seçilmemiş')} · %40</small></summary>${li(XL)}</details>
      <details class="card"><summary style="cursor:pointer"><b>⏱️ Onun cevabı · Dayanıklılık</b> <small>· ${esc(lab.st || 'seçilmemiş')} · %40</small></summary>
        ${isAf ? li([]) : isFin ? li(sCum) : `<p class="about">Isınırken</p>${li(sIn)}<p class="about">🥴 Zevk ≥ 60</p>${li(sNear)}`}</details>` : ''}</div>`;
    const redraw = () => { const y = window.scrollY; renderLesLab(); window.scrollTo(0, y); };
    $('#lsPick').onclick = ev => {
      const b = ev.target.closest('[data-lsexp],[data-lsst],[data-lsev]');
      if (!b) return;
      if (b.dataset.lsexp != null) lab.exp = b.dataset.lsexp;
      if (b.dataset.lsst != null) lab.st = b.dataset.lsst;
      if (b.dataset.lsev != null) lab.id = b.dataset.lsev;
      lab.try = null; redraw();
    };
    const tb = view.querySelector('[data-lstry]');
    if (tb) tb.onclick = () => {
      const her = [...XL, ...(isFin ? sCum : sIn)];
      lab.try = [mine.length ? pickOne(mine) : '', her.length ? pickOne(her) : ''];
      redraw();
    };
  }
  /* 📋 İlan kuralı deneyi (#/ilankural): Carmen.com / Gothic.com / Meisove.com ilanlarının 📋 Kurallar satırları (cmRules / gtRules / msRules).
   * Site, korunma, içe boşalma isteği, 3. satır ve 💍 Hotwife seç → 🎲 ile başka bir ilan kızının satırları. Karakterlere dokunmaz; seçim bu oturumda kalır (ui.irLab) */
  function renderAdRulesLab() {
    const SITES = [['carmen', '🌹 Carmen.com', cmRules], ['gothic', '🦇 Gothic.com', gtRules], ['meisove', '🍓 Meisove.com', msRules]];
    const PROTS = [['need', '🛡️ Kondom şart', []], ['pill', '💊 Hap', ['control pill']], ['morning', '🌅 Sabah hapı', ['morning-after pill']], ['pull', '↩️ Dışarı boşalma', ['pull-out method']], ['nothing', '🔥 Hiçbir şey', ['nothing']]];
    const lab = ui.irLab || (ui.irLab = { s: 'carmen', p: 'need', lv: 1, r3: 1, hw: 0, seed: 1 });
    // satırlar ilan id'sinden sabit (cmNum / cmPick): istenen 3. satır ve isteklilikle eşleşen sahte bir id aranır
    const fake = () => {
      const allows = PROTS.find(x => x[0] === lab.p)[2].map(protEvId).filter(Boolean), fields = lab.s === 'carmen' && lab.hw ? { hotwife: 1 } : {};
      for (let i = 0; i < 500; i++) {
        const c = { id: `irlab${lab.seed}_${i}`, allows, fields };
        if (cmNum(c, 'r3', 3) > 0 === !!lab.r3 && cmNum(c, 'insT', 3) === lab.lv) return c;
      }
      return { id: 'irlab' + lab.seed, allows, fields };
    };
    const chips = (k, opts) => `<div class="lab-chips">${opts.map(([v, t]) => `<button type="button" class="lab-chip${String(lab[k]) === String(v) ? ' on' : ''}" data-irk="${k}" data-v="${v}">${esc(t)}</button>`).join('')}</div>`;
    view.innerHTML = `<div class="page-pad narrow monia">${pageHero('ilankural', '📋', 'İlan kuralı deneyi', ['3 site', `${PROTS.length} korunma`], '', { back: '#/deneyler' })}${labNav('ilankural')}
      <div class="about card">İlan sitelerindeki 📋 Kurallar yazıları karakterin ✅ korunma izinlerinden (Condom, Control Pill, Morning-After Pill, Pull-Out Method, Nothing) ve içe boşalma isteğinden gelir. Burada seç, 🎲 ile başka bir kızın yazacağı satırları gör; karakterlerin değişmez.</div>
      <div id="irBox"></div></div>`;
    const box = $('#irBox');
    const draw = () => {
      const site = SITES.find(x => x[0] === lab.s), inside = !['need', 'pull'].includes(lab.p), hw = lab.s === 'carmen' && lab.hw;
      box.innerHTML = `<div class="card"><div class="sec-title" style="margin-top:0">🌐 Site</div>${chips('s', SITES)}
        <div class="sec-title">🛡️ Korunma</div>${chips('p', PROTS)}
        ${inside && lab.s !== 'meisove' ? `<div class="sec-title">💦 İçe boşalma isteği</div>${chips('lv', [[0, '😅 Razı'], [1, '😌 Nötr'], [2, '🥵 Çok istekli']])}` : ''}
        ${lab.s !== 'meisove' && !hw ? `<div class="sec-title">➕ Üçüncü satır</div>${chips('r3', [[1, 'Var'], [0, 'Yok']])}` : ''}
        ${lab.s === 'carmen' ? `<div class="sec-title">💍 Hotwife ilanı</div>${chips('hw', [[0, 'Hayır'], [1, 'Evet']])}` : ''}</div>
        <div class="card"><div class="sec-title" style="margin-top:0">📋 Kurallar <small>· ${esc(site[1])}</small></div>
        ${site[2](fake()).map(([ic, a, b]) => `<p style="margin:8px 0"><b>${ic} ${esc(a)}</b><br><span style="opacity:.8">${esc(b)}</span></p>`).join('')}
        <button type="button" class="btn primary block sm" data-irtry="1">🎲 Başka bir kız</button></div>`;
    };
    box.onclick = e => {
      const b = e.target.closest('[data-irk]');
      if (b) { const k = b.dataset.irk; lab[k] = ['lv', 'r3', 'hw'].includes(k) ? +b.dataset.v : b.dataset.v; draw(); return; }
      if (e.target.closest('[data-irtry]')) { lab.seed++; draw(); }
    };
    draw();
  }
  /* 👗 Kıyafet deneyi (#/kiyafet): kombin / kostüm / karakterin kıyafeti seç, açılan bölgeleri işaretle, giyme · gösterme · çıkarma ·
   * boşalma (onun ve senin) cümlelerini dene. Sohbete ve karaktere dokunmaz; seçim bu oturumda kalır (ui.clLab) */
  function renderClothesLab() {
    const lab = ui.clLab || (ui.clLab = { o: {}, und: {}, out: [] });
    const fake = { get outfit() { return lab.o; } }, cos = CL.items.filter(x => x.style === 'k'), wearers = chars().filter(c => outfitItems(c).length);
    const fname = k => { const f = FANT_BOOK.find(([x]) => x === k); return f ? `${f[1]} ${f[2]}` : k; };
    const nLines = CL.items.reduce((a, x) => a + x.t.length + x.show.length + x.off.length + (x.cum || []).length + ['t', 'show', 'off'].reduce((b, k) => b + genLines(x, k).length, 0), 0);
    const ZONES = [['gogus', '👚 Göğüs'], ['kalca', '🍑 Kalça']];
    const CUMS = ['Tit Cumshot', 'Ass Cumshot', 'Leg Cumshot', 'Vaginal Creampie', 'Anal Creampie', 'Dressed Tit Cumshot', 'Dressed Ass Cumshot', 'Dressed Leg Cumshot', 'Dry Creampie'];
    view.innerHTML = `<div class="page-pad narrow monia">${pageHero('kiyafet', '👗', 'Kıyafet deneyi', [`${CL.items.length} parça`, `${cos.length} kostüm`, `${nLines} cümle`], '', { back: '#/deneyler' })}${labNav('kiyafet')}
      <div class="about card">Sohbette karakter giydiği parçaya göre konuşur: "ne giyiyorsun?", Show Tits / Show Ass, ilk sevişmede soyunma ve <b>boşalma</b>. Boşalmada o bölgede hâlâ bir parça varsa (açılmadıysa) hem onun cevabı hem senin mesajın o parçaya göre gelir; Creampie'de tanga kenara çekilir, etek sıyrılır. Fantezi olunca uygun kostüm kendiliğinden giyilir. Burada dene; karakterlerin değişmez.</div>
      <div class="card"><div class="sec-title" style="margin-top:0">🧥 Giydir</div>
        <div class="row-btns"><button class="btn ghost sm" data-cl="rnd">🎲 Rastgele kombin</button><button class="btn ghost sm" data-cl="naked">🫣 Hepsini çıkar</button></div>
        ${wearers.length ? `<label class="lab-row" style="display:block;margin-top:8px">👤 Karakterin kıyafeti <select id="clChar"><option value="">—</option>${wearers.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></label>` : ''}
        <label class="lab-row" style="display:block;margin-top:8px">🎭 Fantezi kostümü <select id="clCos"><option value="">—</option>${cos.map(x => `<option value="${x.id}">${x.emoji} ${esc(x.name)}${x.fant ? ` · ${esc(fname(x.fant))}` : ''}</option>`).join('')}</select></label>
        <div id="clSlots" style="margin-top:8px"></div>
        <div class="lab-chips" id="clUnd" style="margin-top:8px"></div></div>
      <div class="card" id="clTry"></div>
      <div id="clList"></div></div>`;
    const sbox = $('#clSlots'), ubox = $('#clUnd'), tbox = $('#clTry'), lbox = $('#clList');
    const say = (who, s) => s ? `<p style="margin:6px 0"><b>${who === 'me' ? '🗣️ Sen' : '💬 O'}</b> ${esc(s)}</p>` : '';
    const lineList = (h, L) => L.length ? `<div class="sec-title" style="font-size:.9em">${h} <small>· ${L.length}</small></div>${L.map(s => `<div style="padding:4px 0;border-top:1px solid rgba(127,127,127,.2)">${esc(s)}</div>`).join('')}` : '';
    const draw = () => {
      sbox.innerHTML = CL.slots.map(s => `<label class="lab-row" style="display:block;margin:4px 0">${s.icon} ${esc(s.label)} <select data-cls="${s.id}"><option value="">—</option>${CL.items.filter(x => x.slot === s.id).map(x => `<option value="${x.id}"${lab.o[s.id] === x.id ? ' selected' : ''}>${x.emoji} ${esc(x.name)}${x.style === 'i' ? ' 🔥' : x.style === 'k' ? ' 🎭' : ''}</option>`).join('')}</select></label>`).join('');
      ubox.innerHTML = '<small style="opacity:.7;width:100%">Bu sohbette açıldı (soyundu):</small>' + ZONES.map(([z, l]) => `<button type="button" class="lab-chip${lab.und[z] ? ' on' : ''}" data-clu="${z}">${l}</button>`).join('');
      const worn = outfitItems(fake);
      tbox.innerHTML = `<div class="sec-title" style="margin-top:0">🎲 Dene</div>
        <div class="lab-chips">${[['t', '💬 Ne giyiyorsun'], ['show:gogus', '👀 Göğsünü göster'], ['show:kalca', '👀 Kalçanı göster'], ['off:gogus', '👚 Üstünü çıkar'], ['off:kalca', '👖 Altını çıkar']].map(([k, l]) => `<button type="button" class="lab-chip" data-clt="${k}">${l}</button>`).join('')}</div>
        <div class="sec-title" style="font-size:.9em">💦 Boşalma</div>
        <div class="lab-chips">${CUMS.map(t => `<button type="button" class="lab-chip" data-clc="${esc(t)}">${esc(t)}</button>`).join('')}</div>
        <div style="margin-top:8px">${worn.length ? lab.out.join('') || '<p class="about">Dokun: o anki kıyafete göre cümle.</p>' : '<p class="about">Önce bir şey giydir.</p>'}</div>`;
      lbox.innerHTML = worn.map(x => `<details class="card" style="margin-top:10px"><summary style="cursor:pointer"><b>${x.emoji} ${esc(x.name)}</b> <small>· ${esc((CL.slots.find(s => s.id === x.slot) || {}).label || '')}${x.fant ? ` · 🎭 ${esc(fname(x.fant))}` : ''}</small></summary>
        ${lineList('💬 Giyince', x.t)}${lineList('👀 Gösterince', x.show)}${lineList('👗 Çıkarınca', x.off)}${lineList('💦 Boşalınca', x.cum || [])}
        ${lineList('🔁 Ortak · giyince', genLines(x, 't'))}${lineList('🔁 Ortak · gösterince', genLines(x, 'show'))}${lineList('🔁 Ortak · çıkarınca', genLines(x, 'off'))}
        ${['gogus', 'kalca', 'bacak', 'icine'].map(z => lineList(`💦 ${{ gogus: 'Göğüs', kalca: 'Kalça', bacak: 'Bacak', icine: 'İçine' }[z]} · senin mesajın`, (((CL.cumw || {}).me || {})[z === 'icine' ? (x.slot === 'tanga' ? 'aside' : 'up') : z] || []).map(s => clFill(s, x).replace(/\{o\}/g, '')))).join('')}</details>`).join('');
    };
    const setO = o => { lab.o = { ust: '', alt: '', elbise: '', sutyen: '', tanga: '', corap: '', ...o }; lab.out = []; draw(); };
    view.querySelector('.card [data-cl="rnd"]').onclick = () => {
      const of = s => { const xs = CL.items.filter(x => x.slot === s && x.style !== 'k'); return xs.length ? pickOne(xs).id : ''; }, dress = Math.random() < .35;
      setO({ ust: dress ? '' : of('ust'), alt: dress ? '' : of('alt'), elbise: dress ? of('elbise') : '', sutyen: of('sutyen'), tanga: of('tanga'), corap: Math.random() < .5 ? of('corap') : '' });
    };
    view.querySelector('.card [data-cl="naked"]').onclick = () => setO({});
    const cs = $('#clChar');
    if (cs) cs.onchange = () => { const c = byId(cs.value); if (c) setO({ ...outfitOf(c) }); };
    $('#clCos').onchange = e => { const x = clItem(e.target.value); if (x) setO({ ...lab.o, ust: '', alt: '', elbise: x.id }); };
    sbox.onchange = e => {
      const s = e.target.dataset.cls;
      if (!s) return;
      lab.o[s] = e.target.value;
      if (s === 'elbise' && lab.o.elbise) lab.o.ust = lab.o.alt = '';
      if ((s === 'ust' || s === 'alt') && lab.o[s]) lab.o.elbise = '';
      lab.out = [];
      draw();
    };
    ubox.onclick = e => { const b = e.target.closest('[data-clu]'); if (!b) return; lab.und[b.dataset.clu] = !lab.und[b.dataset.clu]; lab.out = []; draw(); };
    tbox.onclick = e => {
      const b = e.target.closest('[data-clt],[data-clc]');
      if (!b || !outfitItems(fake).length) return;
      if (b.dataset.clt) {
        const [k, z] = b.dataset.clt.split(':');
        lab.out = [`<p style="opacity:.6;margin:4px 0">${esc(b.textContent)}</p>`, say('her', wearLine(fake, k, z || 'any') || 'Bu bölgede bir şey giymiyor.')];
      } else {
        const t = b.dataset.clc, cz = cumZoneOf(t), dressedEv = /^dressed /i.test(t), x = cz && dressedAt(fake, cz, dressedEv ? {} : lab.und);
        lab.out = [`<p style="opacity:.6;margin:4px 0">💦 ${esc(t)}${x ? ` · ${x.emoji} ${esc(x.name)}` : ''}</p>`,
          x ? say('her', dressedEv ? cumWearLine(fake, cz) : cumWearOf(x, cz, 'hers')) + say('me', cumWearOf(x, cz, 'me').replace(/\{o\}/g, '')) : '<p class="about">Bu bölgede üstünde bir şey yok (ya da açıldı): normal boşalma cümleleri gelir.</p>'];
      }
      draw();
    };
    draw();
  }
  function renderGuide() {
    const tool =(href, ic, t, d) => `<a class="ws-row" href="${href}"><span class="ws-ric jb-ic">${ic}</span><span class="ws-rin"><b>${t}</b><small>${d}</small></span><i class="ws-go">›</i></a>`;
    // 👩‍❤️‍👩 lezbiyen olayları ve sahneleri ayrı bölüm (kadın profilde en üstte); kategoriler Lezbiyen Kitabı sayfalarına, sahneler tanıtımlarına
    const lEvs = allEvents().filter(isLesEv), lSc = (((Stories.SCENE_CATS || []).find(c => c.id === 'lezbiyen') || {}).ids || []).map(id => (Stories.SCENES || []).find(s => s.id === id)).filter(Boolean);
    const lRow = (n, ic, l, evs) => tool(`#/kitap/lezbiyen/${n}`, ic, l, `${evs.length} olay · ${esc(evs.slice(0, 4).map(e => e.title).join(', '))}…`);
    const lesSec = `<section class="ws-sec"><h3>👩‍❤️‍👩 Lezbiyen <small>· ${lEvs.length} olay · ${lSc.length} sahne · ${meFemale() ? `profilin ${GENDER_L[meG()][0]} ${GENDER_L[meG()][1].toLocaleLowerCase('tr')}` : 'sadece ♀ kadın / ⚧ trans erkek profilde'}</small></h3>
      <div class="ws-list">${[[1, '💋', 'Lesbian Foreplay', 'c:mvlesfp01x'], [5, '✂️', 'Lesbian Sex', 'c:mvlessex01x'], [2, '🌊', 'Lesbian Finish', LES_FIN], [7, '🌙', 'Lesbian After', LES_AF]].map(([n, ic, l, c]) => lRow(n, ic, l, lEvs.filter(e => e.cat === c))).join('')}
        ${lRow(6, '👗', 'Kıyafetli', lEvs.filter(e => (e.tags || []).some(t => lowTag(t) === 'kıyafet')))}
        ${tool('#/kitap/lezbiyen/9', '❔', 'Lezbiyen soruları', 'senin ona soruların ve onun sana soruları')}
        ${tool('#/lezbiyen', '🧪', 'Lezbiyen deneyi', 'Tecrübe ve Dayanıklılık seç, olayları dene')}</div>
      ${meFemale() ? `<h4 style="margin:14px 2px 6px">🎬 Lezbiyen sahneleri</h4>
      <div class="ws-list">${lSc.filter(s => !sceneNo(s)).map(s => tool(`#/events/sahne-${s.id}`, s.icon, esc(s.name), `${esc(s.open)} ile başlar · ${esc(s.desc || '')}`)).join('')}</div>` : ''}</section>`;
    view.innerHTML = wsPage('guide', 'Carmen<i>Guide</i>', 'carmenguide.com', '#/booble', `
      <div class="ws-hero"><h1>Nasıl yapılır? 🧭</h1><p>${BOOKS.length} kitap · ${BOOKS.reduce((a, b) => a + b.chapters.length, 0)} sayfa · araçlar ve rehberler</p></div>
      ${meFemale() ? lesSec : ''}
      <section class="ws-sec book-card"><h3>📚 Kitaplık <small>· dokun, kaldığın yerden açılır</small></h3>
        ${BOOK_SHELVES.map(([h, d, ids]) => `<h4 style="margin:14px 2px 6px">${h} <small style="opacity:.7;font-weight:600">· ${d}</small></h4>
        <div class="shelf" style="grid-template-columns:repeat(2,1fr)">${BOOKS.filter(b => ids.includes(b.id)).map(b => { const at = bookAt(b.id); return `<button type="button" class="bk-cover c-${b.id}" data-bookopen="${b.id}"${b.c1 ? ` style="--c1:${b.c1};--c2:${b.c2}"` : ''}>
          <span class="bc-spine"></span><span class="bc-ic">${b.icon}</span><b>${esc(b.title)}</b><small>${esc(b.sub)}</small>
          <em>${(b.parts || []).length} kısım · ${b.chapters.length} sayfa${at ? ` · s. ${at + 1}` : ''}</em></button>`; }).join('')}</div>
        <div class="shelf-plank"></div>`).join('')}</section>
      <div class="ws-list">
        ${tool('#/deneyler', '🧪', 'Deneyler', `${LABS.length} deney, gruplara ayrılmış; her birinin ne işe yaradığı ve adım adım nasıl kullanıldığı`)}
        ${LAB_GROUPS.map(([g, h]) => `<h4 style="margin:12px 2px 4px">${h}</h4>${LABS.filter(x => x[3] === g).map(([r, ic, t, , s]) => tool('#/' + r, ic, esc(t), s)).join('')}`).join('')}
        ${tool('#/news', '📰', 'CarmenNews', 'bütün yenilikler')}
      </div>
      ${meFemale() ? '' : lesSec}
      <section class="ws-sec"><h3>Carmen nasıl çalışır?</h3>
        <p>Burada yapay zeka yok, hikayeyi sen yazarsın.</p>
        <ul><li><b>Oluştur</b> sekmesinden karakterini fotoğrafı, albümü ve kişilik özellikleriyle oluştur.</li>
          <li>Sohbette alttaki avatara (ya da 🔁 Taraf) dokunarak <b>kimin yazdığını</b> seç: sen sağda, karakter solda.</li>
          <li><b>⇄ Sırayla</b> açıksa her mesajdan sonra taraf kendiliğinden değişir.</li>
          <li><b>📝 Not</b> ortada görünen bir anlatım satırı ekler.</li>
          <li>Bir karakterle birden çok <b>adlı sohbet</b> açabilirsin: profilinde ➕ ya da sohbette 🗂️. Ana sayfadaki 💬 son kaldığın sohbeti açar.</li>
          <li>Bir mesaja dokunarak ❤️ tepki verebilir, ↩️ cevaplayabilir, düzenleyebilir, tarafını değiştirebilir, üstüne mesaj ekleyebilir ya da taşıyabilirsin.</li>
          <li><b>📷 Fotoğraf</b>: cihazından ya da karakterin albümünden fotoğraf mesajı gönder.</li>
          <li><b>▶️ Oynat</b> sohbeti baştan, karakter "yazıyor…" diye tek tek gösterir.</li>
          <li>Tüm veriler sadece bu tarayıcıda (<code>localStorage</code>) saklanır. Başka cihaza taşımak için Ben → 💾 Veri → <b>Yedekle</b>.</li></ul></section>`);
    view.querySelectorAll('[data-bookopen]').forEach(b => b.onclick = () => openBook(b.dataset.bookopen));
  }
  // 🍆 senin Dick Size'ın (Ben → Profil; Pussy / Anal Size gibi tek seçim): onun baloncukları (dickLine) ve benim mesajlarım (ME_DICK)
  const DICK_SIZES = Stories.DICK_SIZES;   // js/data/user-lines.js
  const EXP_LEVELS = Stories.EXP_LEVELS || [];   // 🌸 Tecrübe (kadın profili)
  /* 👥 Hesaplar: ilk açılışta (adı yoksa) ve ➕ Yeni hesapta soru soru hesap oluşturma. Her hesabın kendi profili,
   * 💰 parası ve sohbetleri var; karakterler ortak (Store.accounts) */
  const START_MONEY = 1000;
  const money = (u = S().user) => `${(u.money != null ? +u.money : START_MONEY).toLocaleString('tr-TR')}₺`;
  function switchAccount(id) { if (Store.switchAccount(id)) { location.replace('#/home'); location.reload(); } else notify('Hesap değiştirilemedi', '⚠️'); }
  /* 🔐 Giriş / Kayıt: ilk açılışta ve 🚪 Çıkış yaptıktan sonra. Hesaplar yine bu cihazda (Store.accounts);
   * kullanıcı adı / e-posta / şifre (hash) hesabın user'ında: login, email, pass. Kayıt sonrası Lia (onboard) devam eder.
   * amor-stories:out = '1' çıkış yapıldı, 'temp' = "Beni hatırla" kapalı (oturum kapanınca tekrar sorulur) */
  const AUTH_OUT = 'amor-stories:out';
  const pwHash = s => { let h = 5381; for (const c of 'carmen:' + s) h = (Math.imul(h, 33) ^ c.charCodeAt(0)) >>> 0; return h.toString(36); };
  const loggedOut = () => { try { const v = localStorage.getItem(AUTH_OUT); return v === '1' || (v === 'temp' && !sessionStorage.getItem(AUTH_OUT)); } catch (e) { return false; } };
  const setOut = v => { try { if (v) localStorage.setItem(AUTH_OUT, v); else localStorage.removeItem(AUTH_OUT); if (v === 'temp') sessionStorage.setItem(AUTH_OUT, '1'); } catch (e) {} };
  function logout() { if (!confirm('Çıkış yapılsın mı?')) return; flushSave(); setOut('1'); location.replace('#/home'); location.reload(); }
  const AU_ID_RE = /^[\wçğıöşüÇĞİÖŞÜ.]{3,20}$/, AU_MAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  // skip: bu hesap hariç (🔐 Profil'de kendi adını / e-postasını "alınmış" saymasın)
  const accFind = (v, skip) => { v = (v || '').trim().toLocaleLowerCase('tr'); return v && Store.accounts().filter(a => a.user.name && a.id !== skip).find(a => [a.user.login, a.user.email, a.user.name].some(x => x && x.toLocaleLowerCase('tr') === v)); };
  // 🎨 fotoğraf yoksa avatar rengi (u.colors)
  const U_COLORS = [['#0089c4', '#c2185b'], ['#ff4f9a', '#7b2ff7'], ['#ff8a00', '#e52e71'], ['#11998e', '#38ef7d'], ['#3a1c71', '#d76d77'], ['#232526', '#5c6370']];
  // 👤 profil kartı (kayıt sonu + Ben → Profil önizleme)
  const meCard = d => `<div class="ob-card">${d.photo ? `<img src="${esc(d.photo)}" alt="">` : avatar({ name: d.name || 'Sen', colors: d.colors || U_COLORS[0] }, 56)}
    <div><b>${esc(d.name || 'İsimsiz')}</b>${d.bio ? `<small>${esc(d.bio)}</small>` : ''}
      <div class="ob-tags">${[[(GENDER_L[d.gender] || GENDER_L['♂'])[0], (GENDER_L[d.gender] || [])[1] || ''], ['🎂', d.age], ['📍', d.city], ['📏', d.height && d.height + ' cm'], ['🍆', d.dick], ['🌸', d.exp], ['⏱️', d.stamina], ['❤️', (d.likes || []).length && (d.likes || []).length + ' olay']].filter(x => x[1]).map(([ic, v]) => `<span>${ic} ${esc(v)}</span>`).join('')}</div></div></div>`;
  // 🖼️ kayıt arka planı: hazır karakter fotoğraflarından kayan sütunlar (+ karartma .au-scr::after)
  const auBg = () => {
    const pics = SETS.map(s => s.profile && photoUrl(s, s.profile)).filter(Boolean).sort(() => Math.random() - .5);
    if (!pics.length) return '';
    const col = n => { const p = Array.from({ length: 6 }, (_, k) => pics[(n * 6 + k) % pics.length]); return `<div class="au-col">${[...p, ...p].map(u => `<img src="${esc(u)}" alt="" loading="lazy" onerror="this.remove()">`).join('')}</div>`; };
    return [0, 1, 2, 3].map(col).join('');
  };
  // el: overlay; içine sabit arka plan + değişen içerik (.au-wrap); kayıt → profil adımlarında aynı el kullanılır
  const auShell = el => { el.innerHTML = `<div class="au-bg" aria-hidden="true">${auBg()}</div><div class="au-wrap"></div>`; return el.querySelector('.au-wrap'); };
  const auSteps = n => `<div class="au-steps">${['Hesap', 'Profil', 'Başla'].map((x, k) => `<span class="${k < n ? 'ok' : k === n ? 'on' : ''}"><i>${k < n ? '✓' : k + 1}</i>${x}</span>`).join('<b></b>')}</div>`;
  function authScreen(tab, pre, host) {
    if (!host && document.getElementById('auScreen')) return;
    const accs = () => Store.accounts().filter(a => a.user.name);
    const findAcc = v => accFind(v);
    // 🌐 dil değişince sayfa yenilenir; sekme ve yazılanlar sessionStorage'da kalır
    let keep = null;
    try { keep = JSON.parse(sessionStorage.getItem('amor-stories:au') || 'null'); sessionStorage.removeItem('amor-stories:au'); } catch (e) {}
    const st = { tab: (keep && keep.tab) || tab || (accs().length ? 'in' : 'up'), show: false, f: { ...(keep && keep.f), ...pre }, hint: {}, terms: false };
    // alan altı kontrol (sadece Kayıt ol): [tamam mı, mesaj]
    const check = k => {
      const v = (st.f[k] || '').trim();
      if (k === 'id') return !AU_ID_RE.test(v) ? [0, 'Kullanıcı adı 3-20 karakter olmalı (harf, rakam, _ .)'] : findAcc(v) ? [0, 'Bu kullanıcı adı alınmış'] : [1, 'Müsait'];
      if (k === 'mail') return !AU_MAIL_RE.test(v) ? [0, 'Geçerli bir e-posta yaz'] : findAcc(v) ? [0, 'Bu e-postayla zaten bir hesap var'] : [1, 'Geçerli'];
      if (k === 'pw') return (st.f.pw || '').length < 6 ? [0, 'Şifre en az 6 karakter olmalı'] : [1, ''];
      if (k === 'pw2') return st.f.pw2 !== st.f.pw ? [0, 'Şifreler eşleşmiyor'] : [1, 'Şifreler eşleşiyor'];
    };
    const hint = k => { const h = st.hint[k]; return `<small class="au-hint${h ? (h[0] ? ' ok' : ' bad') : ''}" data-hint="${k}">${h && h[1] ? (h[0] ? '✓ ' : '⚠️ ') + esc(h[1]) : ''}</small>`; };
    const setHint = k => { if (st.tab !== 'up' || !check(k)) return; st.hint[k] = check(k); const s = el.querySelector(`[data-hint="${k}"]`); if (s) s.outerHTML = hint(k); };
    const el = host || document.createElement('div');
    el.id = 'auScreen';
    el.className = 'ob-scr au-scr' + (host ? ' in' : '');
    const wrap = host ? el.querySelector('.au-wrap') : auShell(el);
    const field = (k, label, type, ph, extra = '') => `<label class="au-f"><span>${label}</span><span class="au-inw">
      <input name="${k}" type="${type === 'password' && st.show ? 'text' : type}" placeholder="${esc(ph)}" value="${esc(st.f[k] || '')}" autocomplete="off" ${extra}>
      ${type === 'password' ? `<button type="button" class="au-eye" data-au="eye" aria-label="Şifreyi göster">${st.show ? '🙈' : '👁️'}</button>` : ''}</span>${st.tab === 'up' ? hint(k) : ''}</label>`;
    const TERMS = ['🔞 Sadece 18 yaş ve üstü içindir.', '🎭 Tüm karakterler, olaylar ve mekanlar kurgudur; gerçek kişilerle ilgisi yoktur.',
      '🔒 Hesapların, şifren ve sohbetlerin sadece bu cihazda saklanır; hiçbir sunucuya gönderilmez.', '🧹 Tarayıcı verilerini silersen hesapların da silinir.'];
    const strength = p => !p ? 0 : Math.min(4, (p.length >= 6) + (p.length >= 10) + /\d/.test(p) + (/[A-ZÇĞİÖŞÜ]/.test(p) && /[a-zçğıöşü]/.test(p)) + /[^\w\sçğıöşüÇĞİÖŞÜ]/.test(p));
    const STR = ['', 'Zayıf', 'Orta', 'İyi', 'Güçlü'];
    // fk: hatalı alan (odaklanır); hata varsa kutu sallanır
    const draw = (err, fk) => {
      const t = st.tab, list = accs(), L = Stories.I18n.lang();
      wrap.innerHTML = `<div class="au-box ${err ? 'au-shake' : 'ob-anim'}">
        <div class="au-lang no-i18n">${[['en', '🇬🇧 EN'], ['tr', '🇹🇷 TR']].map(([k, l]) => `<button type="button" data-au="lang:${k}" class="${L === k ? 'on' : ''}">${l}</button>`).join('')}</div>
        <div class="ob-logo">carm<span>e</span>n</div>
        ${t === 'forgot' ? '<p class="au-tag">Şifreni mi unuttun? Sorun değil 🔑</p>'
          : '<h2 class="au-slogan">Her mesaj bir hikâye,<em>her gece bir macera.</em></h2><p class="au-tag">Bu gece hikâyeyi sen yazıyorsun 💋</p>'}
        ${t === 'forgot' ? '' : `<div class="au-tabs"><button type="button" data-au="tab:in" class="${t === 'in' ? 'on' : ''}">Giriş yap</button><button type="button" data-au="tab:up" class="${t === 'up' ? 'on' : ''}">Kayıt ol</button></div>`}
        ${t === 'up' ? auSteps(0) : ''}
        ${t === 'in' && list.length ? `<div class="au-recent"><small>Bu cihazdaki hesaplar</small><div>${list.map(a => `<button type="button" data-auacc="${a.id}">${avatar({ name: a.user.name, photo: a.user.photo, colors: a.user.colors || U_COLORS[0] }, 40)}<span>${esc(a.user.login || a.user.name)}</span></button>`).join('')}</div></div>` : ''}
        <form class="au-form" novalidate>
          ${t === 'in' ? field('id', 'Kullanıcı adı veya e-posta', 'text', 'kullaniciadi') + field('pw', 'Şifre', 'password', '••••••')
            + `<div class="au-row"><label class="au-chk"><input type="checkbox" name="rem" ${st.f.rem === false ? '' : 'checked'}> Beni hatırla</label><button type="button" class="au-link" data-au="tab:forgot">Şifremi unuttum</button></div>`
          : t === 'up' ? field('id', 'Kullanıcı adı', 'text', 'kullaniciadi', 'maxlength="20"') + field('mail', 'E-posta', 'email', 'ornek@mail.com', 'maxlength="60"') + field('pw', 'Şifre', 'password', 'En az 6 karakter', 'maxlength="40"')
            + `<div class="au-str s${strength(st.f.pw)}"><i></i><i></i><i></i><i></i><small>${STR[strength(st.f.pw)]}</small></div>`
            + field('pw2', 'Şifre tekrar', 'password', '••••••', 'maxlength="40"')
            + `<label class="au-chk"><input type="checkbox" name="ok" ${st.f.ok ? 'checked' : ''}> <span>18 yaşından büyüğüm ve Kullanım Koşulları'nı kabul ediyorum</span></label>`
            + `<button type="button" class="au-link au-terms-btn" data-au="terms">📜 ${st.terms ? 'Koşulları gizle' : 'Koşulları oku'}</button>`
            + (st.terms ? `<ul class="au-terms">${TERMS.map(x => `<li>${x}</li>`).join('')}</ul>` : '')
          : field('mail', 'Hesabının e-postası', 'email', 'ornek@mail.com') + field('pw', 'Yeni şifre', 'password', 'En az 6 karakter', 'maxlength="40"')}
          <div class="au-caps" hidden>⇪ Caps Lock açık</div>
          <div class="ob-err">${err ? esc(err) : ''}</div>
          <button type="submit" class="btn primary block">${t === 'in' ? 'Giriş yap' : t === 'up' ? 'Hesap oluştur' : 'Şifreyi yenile'}</button>
        </form>
        <p class="au-foot">${t === 'in' ? 'Hesabın yok mu? <button type="button" class="au-link" data-au="tab:up">Kayıt ol</button>'
          : t === 'up' ? 'Zaten hesabın var mı? <button type="button" class="au-link" data-au="tab:in">Giriş yap</button>'
          : '<button type="button" class="au-link" data-au="tab:in">‹ Girişe dön</button>'}</p>
        <p class="au-legal">🔒 Hesapların ve verilerin sadece bu cihazda saklanır · 🔞 18+</p>
      </div>`;
      const f = el.querySelector('form');
      f.oninput = e => {
        const n = e.target.name; if (!n) return; st.f[n] = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        if (n === 'pw' && t === 'up') { const s = strength(st.f.pw), b = el.querySelector('.au-str'); b.className = 'au-str s' + s; b.querySelector('small').textContent = STR[s]; }
        // önceden uyarı verilmiş alan yazarken düzelince hemen ✓; şifre tekrarı her tuşta
        if (st.hint[n] || (n === 'pw2' && st.f.pw2)) setHint(n);
        if (n === 'pw' && st.f.pw2) setHint('pw2');
      };
      f.addEventListener('focusout', e => { const n = e.target.name; if (n && n !== 'ok' && (st.f[n] || '').trim()) setHint(n); });
      const caps = e => { if (!e.getModifierState || !/^pw/.test(e.target.name || '')) return; el.querySelector('.au-caps').hidden = !e.getModifierState('CapsLock'); };
      f.onkeyup = caps; f.onkeydown = caps;
      f.onsubmit = e => { e.preventDefault(); submit(); };
      const first = (fk && f.querySelector(`[name="${fk}"]`)) || [...f.querySelectorAll('input:not([type=checkbox])')].find(x => !x.value);
      if (first && (fk || !matchMedia('(pointer:coarse)').matches)) first.focus();
    };
    const close = then => { el.classList.remove('in'); setTimeout(() => { el.remove(); if (then) then(); }, 600); };
    const submit = () => {
      const f = st.f, id = (f.id || '').trim(), mail = (f.mail || '').trim(), pw = f.pw || '';
      if (st.tab === 'in') {
        if (!id) return draw('Kullanıcı adını yaz', 'id');
        const a = findAcc(id);
        if (!a) return draw('Bu kullanıcı adıyla bir hesap bulunamadı', 'id');
        if (a.user.pass && a.user.pass !== pwHash(pw)) { st.f.pw = ''; return draw('Şifre yanlış 🙈', 'pw'); }
        setOut(f.rem === false ? 'temp' : '');
        if (a.active) { close(() => { render(); notify(`Tekrar hoş geldin ${a.user.name} 💘`, '👋'); }); return; }
        switchAccount(a.id);
        return;
      }
      if (st.tab === 'forgot') {
        const a = findAcc(mail);
        if (!a || !a.user.email) return draw('Bu e-postayla kayıtlı hesap yok', 'mail');
        if (pw.length < 6) return draw('Yeni şifre en az 6 karakter olmalı', 'pw');
        a.user.pass = pwHash(pw); save();
        st.tab = 'in'; st.f = { id: a.user.login || a.user.name };
        notify('Şifren yenilendi, şimdi giriş yapabilirsin', '🔑');
        return draw();
      }
      for (const k of ['id', 'mail', 'pw', 'pw2']) { st.hint[k] = check(k); if (!st.hint[k][0]) { if (k === 'pw2') st.f.pw2 = ''; return draw(st.hint[k][1], k); } }
      if (!f.ok) return draw('Devam etmek için 18 yaş ve koşulları onayla');
      onboard(!!S().user.name, { login: id, email: mail, pass: pwHash(pw) }, el);
    };
    el.onclick = e => {
      const r = e.target.closest('[data-auacc]');
      if (r) { const a = accs().find(x => x.id === r.dataset.auacc); st.f.id = a.user.login || a.user.name; st.f.pw = ''; draw(); if (!a.user.pass) submit(); else el.querySelector('[name=pw]').focus(); return; }
      const b = e.target.closest('[data-au]');
      if (!b) return;
      const a = b.dataset.au;
      if (a === 'eye') { st.show = !st.show; draw(); }
      if (a === 'terms') { st.terms = !st.terms; draw(); }
      if (a.startsWith('lang:') && a.slice(5) !== Stories.I18n.lang()) {
        try { sessionStorage.setItem('amor-stories:au', JSON.stringify({ tab: st.tab, f: { id: st.f.id, mail: st.f.mail, ok: st.f.ok } })); } catch (er) {}
        Stories.I18n.lang(a.slice(5)); location.reload();
      }
      if (a.startsWith('tab:')) { st.tab = a.slice(4); st.f = { id: st.f.id, mail: st.f.mail }; st.hint = {}; draw(); }
    };
    if (!host) document.body.appendChild(el);
    draw();
    if (!host) requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('in')));
  }
  // host: kayıt ekranının el'i (aynı arka planla devam eder, ana sayfa arada görünmez)
  function onboard(add, auth, host) {
    if (!host && document.getElementById('obScreen')) return;
    const d = { name: auth ? auth.login : '', gender: '', age: '', city: '', height: '', dick: '', exp: '', stamina: '', bio: '', photo: '', colors: U_COLORS[0], likes: [] };
    let likePool = [];
    try { likePool = feelPool().slice(0, 14); } catch (e) {}
    // fields: tek ekranda birden çok alan (k, etiket, placeholder, max, sayı mı); check → hata metni ya da ''
    // ♂/♀ cinsiyet: ♂ → 🍆 Dick Size, ♀ → 🌸 Tecrübe adımı (when); cinsiyet seçilince steps yeniden süzülür
    const allSteps = [
      { k: 'name', q: () => auth ? 'Hesabın hazır! Ben <b>Lia</b> 💁‍♀️ Profilini birlikte dolduralım. Önce, sana ne diyelim?'
        : `Selam, ben <b>Lia</b> 💁‍♀️ Seni ${add ? 'yeni hesabına' : 'Carmen\'e'} ben kaydedeceğim. Önce, sana ne diyelim?`, ph: 'Adın', max: 20 },
      { k: 'gender', q: () => `${esc(d.name)}, sen kadın mısın erkek mi? 💁‍♀️ Kızlar sana ona göre yaklaşır`, opts: ['♂', '♀', '⚧♀', '⚧♂'], hints: { '♂': 'Erkek', '♀': 'Kadın · 👩‍❤️‍👩 lezbiyen ilişkiler', '⚧♀': 'Trans Kadın · sana kadın gibi hitap eder, 🍆 penisli olaylar açık', '⚧♂': 'Trans Erkek · sana erkek gibi hitap eder, penissiz olaylar' } },
      { k: 'basic', q: () => `Memnun oldum ${esc(d.name)}! 😊 Biraz seni tanıyayım 🎂`, fields: [['age', '🎂 Yaşın', 'ör. 25', 2, 1], ['city', '📍 Şehrin', 'ör. İstanbul', 20], ['height', '📏 Boyun (cm)', 'ör. 175', 3, 1]],
        check: () => !d.age ? 'Yaşını yaz 🎂' : !(+d.age >= 18 && +d.age <= 99) ? 'Üzgünüm, 18 yaşından büyük olmalısın 🙈' : d.height && !(+d.height >= 120 && +d.height <= 230) ? 'Boyunu cm olarak yaz 😅' : '' },
      { k: 'dick', q: () => 'Peki… boyutu ne kadar canım? 😏 Aramızda kalacak', opts: DICK_SIZES, skip: true, when: () => !['♀', '⚧♂'].includes(d.gender) },
      { k: 'exp', q: () => 'Peki… kızlarla ne kadar tecrüben var? 😏 Aramızda kalacak', opts: EXP_LEVELS, skip: true, when: () => ['♀', '⚧♂'].includes(d.gender) },
      { k: 'stamina', q: () => 'Peki ne kadar dayanırsın? Kızlar merak ediyor 😈', opts: STAMINA_LEVELS, hints: STAMINA_HINT, skip: true },
      { k: 'bio', q: () => 'Kendini bir cümleyle anlat, kızlara ben okurum ✨', ph: 'Hakkımda', max: 80, skip: true },
      { k: 'photo', q: () => 'Son olarak bir fotoğraf? Güzel bir tane seç 📷', photo: true, skip: true }
    ];
    const actSteps = () => allSteps.filter(s => !s.when || s.when());
    let steps = actSteps();
    // ekrandaki yazı alanlarını d'ye al (Devam ve ‹ Geri'de; geri dönünce yazılan kaybolmasın)
    const grab = () => el.querySelectorAll('[data-obk]').forEach(x => { d[x.dataset.obk] = x.value.trim(); });
    const lia = html => `<div class="ob-lia"><span class="ob-lia-ava">${liaAva()}</span><div class="ob-say"><small>Lia</small><p>${html}</p></div></div>`;
    let i = 0;
    const el = host || document.createElement('div');
    el.id = 'obScreen';
    el.className = 'ob-scr au-scr' + (host ? ' in' : '');
    const wrap = host ? el.querySelector('.au-wrap') : auShell(el);
    // err: aynı adımda uyarı (geçişsiz); yoksa yeni adım fade ile gelir
    const draw = err => {
      const s = steps[i];
      wrap.innerHTML = i < steps.length ? `<div class="ob-box${err ? '' : ' ob-anim'}">
        <div class="ob-top">${i || auth ? '<button type="button" class="ob-x" data-ob="back" aria-label="Geri">‹</button>' : '<span></span>'}
          <div><div class="ob-prog"><i style="width:${Math.round(i / steps.length * 100)}%"></i></div><small class="ob-step">${i + 1} / ${steps.length}</small></div>
          ${add || auth ? '<button type="button" class="ob-x" data-ob="cancel" aria-label="Vazgeç">✕</button>' : '<span></span>'}</div>
        <div class="ob-logo">carm<span>e</span>n</div>
        ${auth ? auSteps(1) : ''}
        ${lia(s.q())}
        ${s.opts ? `<div class="ob-opts">${s.opts.map(v => `<button type="button" data-obopt="${esc(v)}" class="${d[s.k] === v ? 'on' : ''}">${esc(v)}${s.hints ? `<small>${esc(s.hints[v])}</small>` : ''}</button>`).join('')}</div>`
          : s.likes ? `<div class="ob-opts">${likePool.map(e => `<button type="button" data-oblike="${esc(e.id)}" class="${d.likes.includes(e.id) ? 'on' : ''}">${evEmo(e)}${esc(e.title)}</button>`).join('')}</div>`
          : s.fields ? `<div class="ob-fields">${s.fields.map(([k, l, ph, max, num]) => `<label class="ob-fl"><span>${l}</span><input class="ob-in" data-obk="${k}" maxlength="${max}" ${num ? 'inputmode="numeric"' : ''} placeholder="${esc(ph)}" value="${esc(d[k])}" autocomplete="off"></label>`).join('')}</div>`
          : s.photo ? `<label class="ob-pic" style="background:${grad(d)}">${d.photo ? `<img src="${esc(d.photo)}" alt="">` : `<span><b class="ob-pic-in">${esc(initial(d.name))}</b>📷<small>Fotoğraf seç</small></span>`}<input type="file" accept="image/*" id="obPhoto" hidden></label>
            ${d.photo ? '<button type="button" class="ob-skip" data-ob="nophoto">Fotoğrafı kaldır</button>' : `<small class="ob-sub">ya da fotoğraf yerine bir renk seç</small>
            <div class="ob-cols">${U_COLORS.map((c, n) => `<button type="button" data-obcol="${n}" style="background:${grad({ colors: c })}" class="${d.colors.join() === c.join() ? 'on' : ''}" aria-label="Renk ${n + 1}"></button>`).join('')}</div>`}`
          : `<input class="ob-in" id="obIn" data-obk="${s.k}" maxlength="${s.max}" ${s.num ? 'inputmode="numeric"' : ''} placeholder="${esc(s.ph)}" value="${esc(d[s.k])}" autocomplete="off">`}
        <div class="ob-err">${err ? esc(err) : ''}</div>
        <button type="button" class="btn primary block" data-ob="next">${i === steps.length - 1 ? 'Bitir' : s.likes && d.likes.length ? `Devam (${d.likes.length})` : 'Devam'}</button>
        ${s.skip ? '<button type="button" class="ob-skip" data-ob="skip">Şimdilik geç</button>' : ''}
      </div>` : `<div class="ob-box ob-anim">
        <div class="ob-top"><button type="button" class="ob-x" data-ob="back" aria-label="Geri">‹</button>
          <div class="ob-prog"><i style="width:100%"></i></div><span></span></div>
        <div class="ob-logo">carm<span>e</span>n</div>
        ${auth ? auSteps(2) : ''}
        ${lia(`Hazırsın ${esc(d.name)}! 🎉 Hesabına para da yükledim, dikkatli harca 😉`)}
        ${meCard(d)}
        <div class="ob-money">💰 Bakiyen <b>${START_MONEY.toLocaleString('tr-TR')}₺</b></div>
        <small class="ob-sub">Nereden başlayalım?</small>
        <div class="ob-go">${[['#/sehir', '🏙️', 'Şehri gez', 'kızlar şu an nerede?'], ['#/home', '🏠', 'Ana sayfa', 'siteler, haberler, ilanlar']]
          .map(([h, ic, t, s], n) => `<button type="button" class="${n ? '' : 'on'}" data-ob="done:${h}"><i>${ic}</i><span><b>${t}</b><small>${s}</small></span></button>`).join('')}</div>
        <small class="ob-sub">🗺️ İlk görevlerin Ben → Görevler'de, ödülleriyle seni bekliyor</small>
      </div>`;
      el.querySelectorAll('[data-obk]').forEach(x => { x.onkeydown = e => { if (e.key === 'Enter') next(); }; });
      const inp = el.querySelector('[data-obk]');
      if (inp) inp.focus();
      const ph = el.querySelector('#obPhoto');
      if (ph) ph.onchange = async e => { const f = e.target.files[0]; if (!f) return; try { d.photo = await readPhoto(f, 320, true); draw(); } catch (er) { draw('Fotoğraf okunamadı'); } };
    };
    const next = () => {
      const s = steps[i];
      grab();
      if (s.check) { const er = s.check(); if (er) return draw(er); return go(1); }
      if (!s.skip && !d[s.k]) return draw('Bunu boş bırakma 🥺');
      if (d[s.k] && s.ok && !s.ok(d[s.k])) return draw(s.err);
      go(1);
    };
    // adım geçişi: eski kutu söner, yenisi belirir
    let busy = false;
    const go = n => {
      if (busy) return;
      busy = true;
      const box = el.querySelector('.ob-box');
      if (box) box.classList.add('ob-leave');
      setTimeout(() => { i += n; busy = false; draw(); }, 220);
    };
    const close = then => { el.classList.remove('in'); setTimeout(() => { el.remove(); if (then) then(); }, 600); };
    // to: son karttaki seçim (💘 eşleşme / 👩 karakterler / 🌐 siteler)
    const done = (to = '#/home') => {
      const user = { ...d, ...(['♀', '⚧♂'].includes(d.gender) ? { dick: '' } : { exp: '' }), ...(auth && { login: auth.login, email: auth.email, pass: auth.pass }), likes: [...d.likes], money: START_MONEY };
      if (auth) setOut('');
      if (add) { if (!Store.addAccount(user)) return notify('Hesap açılamadı (depolama dolu olabilir)', '⚠️'); close(() => { location.replace(to); location.reload(); }); return; }
      Object.assign(S().user, user); save();
      if (location.hash !== to) location.hash = to; else render();
      close();
    };
    el.onclick = e => {
      const o = e.target.closest('[data-obopt]'), lk = e.target.closest('[data-oblike]'), cl = e.target.closest('[data-obcol]'), b = e.target.closest('[data-ob]');
      if (o) { d[steps[i].k] = o.dataset.obopt; if (steps[i].k === 'gender') steps = actSteps(); o.classList.add('on'); go(1); return; }
      if (lk) { const id = lk.dataset.oblike; d.likes = d.likes.includes(id) ? d.likes.filter(x => x !== id) : [...d.likes, id]; lk.classList.toggle('on'); el.querySelector('[data-ob="next"]').textContent = d.likes.length ? `Devam (${d.likes.length})` : 'Devam'; return; }
      if (cl) { d.colors = U_COLORS[+cl.dataset.obcol]; draw(); return; }
      if (!b) return;
      const a = b.dataset.ob;
      if (a === 'next') next();
      if (a === 'skip') { const s = steps[i]; if (s.likes) d.likes = []; else if (s.photo) d.photo = ''; else d[s.k] = ''; go(1); }
      if (a === 'nophoto') { d.photo = ''; draw(); }
      // kayıttan geldiyse ilk adımda ‹ / ✕ aynı ekranda Kayıt ol'a döner
      if (a === 'back' && (i || !auth)) { grab(); go(-1); return; }
      if (a === 'back' || a === 'cancel') { if (auth) authScreen('up', { id: auth.login, mail: auth.email, ok: true }, el); else close(); return; }
      if (a.startsWith('done')) done(a.slice(5) || undefined);
    };
    if (!host) document.body.appendChild(el);
    draw();
    if (!host) requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('in')));
  }

  const ME_TABS = [['profil', '👤 Profil'], ['ozet', '📊 Özet'], ['gorev', '🗺️ Görevler'], ['hikaye', '📜 Hikâyeler'], ['ses', '🎵 Ses'], ['ayar', '⚙️ Ayarlar'], ['veri', '💾 Veri'], ['yardim', '❓ Yardım']];
  const MU = Stories.Music;
  // 🕘 geçmiş (bu tarayıcıda): son 15 sayfa + site başına ziyaret sayısı (🧭 Gezgin rozeti)
  function meHist(v) { try { if (v) localStorage.setItem('amor-stories:hist', JSON.stringify(v)); const s = JSON.parse(localStorage.getItem('amor-stories:hist') || '{}') || {}; return { list: s.list || [], sites: s.sites || {} }; } catch (e) { return { list: [], sites: {} }; } }
  function histPush(h) {
    if (!h || /^#?\/?(home|me)?$/.test(h)) return;
    const s = meHist(), k = h.split('/')[1];
    s.list = [{ h, t: Date.now() }, ...s.list.filter(x => x.h !== h)].slice(0, 15);
    s.sites[k] = (s.sites[k] || 0) + 1;
    meHist(s);
  }
  function histLabel(h, sites) {
    const [, k, id] = h.split('/'), site = sites.find(s => s.href === '#/' + k);
    const base = site ? `${site.ic} ${site.logo.replace(/<[^>]+>/g, '')}` : ({ oyun: '🎮 CarmenPlay', haberler: '📰 Haberler', chat: '💬 Sohbet', p: '👤 Profil', messages: '💬 Sohbetler', monia: '📖 Monia', hikayeler: '📖 Hikayeler', create: '✏️ Karakter', booble: '🔍 Booble' })[k] || `🔗 ${k}`;
    const t = k === 'chat' && id ? threadById(id) : null, who = t ? byId(t.charId) : id ? cmFind(id) : null;
    return [base, who && who.name ? who.name : ''];
  }
  // 📊 Özet sekmesi: istatistikler, 🏅 rozetler, 🕘 geçmiş
  function meSummary() {
    const cs = chars(), msgs = cs.reduce((n, c) => n + msgCount(c), 0), subs = Object.keys(fnState().subs).length, follow = Object.keys(grState().follow).length;
    const ps = psData(), fp = fpData(), preg = cs.filter(c => pregWeek(c)).length, orders = shopData().orders.length, res = syRes().length, hist = meHist(), sites = netSites();
    const longest = threads().reduce((n, t) => Math.max(n, msgsOf(t).length), 0), top = [...cs].sort((a, b) => msgCount(b) - msgCount(a)).filter(c => msgCount(c)).slice(0, 3);
    const STATS = [['👩', cs.length, 'karakter'], ['💬', threads().length, 'sohbet'], ['✉️', msgs, 'mesaj'], ['📜', longest, 'en uzun sohbet'], ['👥', groups().length, 'grup'],
      ['🫦', subs, 'abonelik'], ['➕', follow, 'takip'], ['🤰', preg, 'hamile'], ['🗂️', ps.level, 'PS bölümü'], ['🔥', fp.day, 'FP günü'], ['📦', orders, 'sipariş'], ['🏨', res, 'rezervasyon']];
    const BADGES = [['💘', 'İlk eşleşme', 'ilk karakterin', cs.length >= 1], ['💬', 'Sohbetçi', '100 mesaj', msgs >= 100], ['📚', 'Romancı', '1000 mesaj', msgs >= 1000],
      ['👥', 'Kalabalık', 'bir grup sohbeti kur', groups().length >= 1], ['🫦', 'Abone', 'CarmenFans\'ta abone ol', subs >= 1], ['➕', 'Takipçi', '5 hesap takip et', follow >= 5],
      ['🧭', 'Gezgin', '5 farklı site gez', Object.keys(hist.sites).filter(k => sites.some(s => s.href === '#/' + k)).length >= 5], ['🤰', 'Baba adayı', 'biri hamile kalsın', preg >= 1],
      ['🎮', 'Oyuncu', 'PS bölüm 3 ya da FP gün 7', ps.level >= 3 || fp.day >= 7], ['🛍️', 'Müşteri', 'CarmenShop\'tan sipariş ver', orders >= 1], ['🏨', 'Rezervasyon', 'CarmenStay\'de oda tut', res >= 1]];
    // 🏺 kültür rozetleri: sohbetlerin th.evDone birleşimi + th.heldMax
    const evd = new Set(threads().flatMap(t => t.evDone || [])), heldMax = threads().reduce((n, t) => Math.max(n, +t.heldMax || 0), 0);
    const CU_LAND = [['mvcu01hector', 'mvcu02ovid', 'mvcu03lioness'], ['mvcu04chausu', 'mvcu05matsuba', 'mvcu06shunga', 'mvcu33kimono'], ['mvcu07bamboo', 'mvcu08indrani', 'mvcu09yabyum', 'mvcu30vadavaka'],
      ['mvcu10ninedeep', 'mvcu11dragon', 'mvcu12tiger', 'mvcu13cicada', 'mvcu31jade'], ['mvcu14peg', 'mvcu15pounding'], ['mvcu16chariot']];
    const cuSrc = allEvents().filter(e => (e.tags || []).includes('kaynak')).map(e => e.id);
    BADGES.push(['🪷', 'Kama Sutra Ustası', 'Splitting The Bamboo, Indrani ve Vadavaka', ['mvcu07bamboo', 'mvcu08indrani', 'mvcu30vadavaka'].every(id => evd.has(id))],
      ['🐉', 'Taocu Usta', 'bir sohbette 💎 özünü 3 kez tut', heldMax >= 3],
      ['🏺', 'Dünya Turu', 'altı kültürün her birinden bir 📜 olay', CU_LAND.every(g => g.some(id => evd.has(id)))],
      ['📜', 'Tarihçi', 'kaynakta olan 📜 olayların hepsi', cuSrc.length > 0 && cuSrc.every(id => evd.has(id))]);
    // 🚀 3.0 rozetleri (js/data/c3.js)
    const c3s = c3Stats();
    C3.BADGES.forEach(([ic, n, d, m, k]) => BADGES.push([ic, n, d, (c3s[m] || 0) >= k]));
    const got = BADGES.filter(b => b[3]).length;
    return `<div class="card">
        <div class="sec-title" style="margin-top:0">📊 İstatistikler</div>
        <div class="me-stats">${STATS.map(([ic, v, l]) => `<span><i>${ic}</i><b>${v}</b><small>${l}</small></span>`).join('')}</div>
        ${top.length ? `<div class="sec-title">🏆 En çok yazıştıkların</div>${top.map((c, i) => `<a class="me-hist" href="#/p/${c.id}">${avatar(c, 36)}<span><b>${['🥇', '🥈', '🥉'][i]} ${esc(c.name)}</b><small>${msgCount(c)} mesaj</small></span></a>`).join('')}` : ''}
      </div>
      ${c3StatsCard()}
      ${c3ExploreCard()}
      <div class="card" style="margin-top:12px">
        <div class="sec-title" style="margin-top:0">🏅 Rozetler <small>· ${got}/${BADGES.length}</small></div>
        <div class="me-badges">${BADGES.map(([ic, n, d, ok]) => `<span class="me-badge${ok ? ' on' : ''}" title="${esc(d)}"><i>${ok ? ic : '🔒'}</i><b>${esc(n)}</b><small>${esc(d)}</small></span>`).join('')}</div>
      </div>
      <div class="card" style="margin-top:12px">
        <div class="sec-title" style="margin-top:0">🕘 Geçmiş <small>· son gezdiğin sayfalar</small></div>
        ${hist.list.length ? hist.list.map(x => { const [b, w] = histLabel(x.h, sites); return `<a class="me-hist" href="${esc(x.h)}"><span><b>${esc(b)}</b>${w ? `<small>${esc(w)}</small>` : ''}</span><time>${fmtTime(x.t)}</time></a>`; }).join('')
          + '<button type="button" class="btn ghost block" id="histClear" style="margin-top:10px">🧹 Geçmişi temizle</button>' : '<div class="about">Henüz bir şey gezmedin.</div>'}
      </div>`;
  }
  // 🗺️ Görevler (Ben → Görevler): dallanan görev ağacı. İlerleme mevcut veriden hesaplanır (olaylar: th.evDone + m.ev, ❓ sorular: u.qAsk);
  // biten görev u.quests[id] = { at, paid } olarak kalır (veri silinse de açılan dal kapanmaz), alt görevler need[] bitince açılır, 🎁 ödül bankAdd ile
  const QC = { poz: 'c:mvglvwdtam0h7', anal: 'c:mvgm9ihwda8f5', son: 'c:mvgu3rsuko7km', fant: 'c:mvgwj75108lqd', meyve: 'c:mvmeisove01x', bdsm: 'c:mvbdsm01x',
    femdom: 'c:mvfemdom01x', uclu: 'c:mvthreesome01x', soyun: 'c:mvundress01x', dus: 'c:mvshower01x', sauna: 'c:mvsauna01x', kuvet: 'c:mvtub01x', havuz: 'c:mvpool01x',
    araba: 'c:mvcar01x', asansor: 'c:mvlift01x', kamp: 'c:mvcamp01x', mutfak: 'c:mvkitchen01x', kamera: 'c:mvcam01x',
    plaj: 'c:mvbeach01x', ofis: 'c:mvoffice01x', otel: 'c:mvhotel01x', gym: 'c:mvgym01x', bar: 'c:mvbar01x', sinema: 'c:mvcinema01x',
    merdiven: 'c:mvstairs01x', camasir: 'c:mvlaundry01x', balkon: 'c:mvbalcony01x', affair: 'c:mvaffair01x', affst: 'c:mvaffairstory01x', bullst: 'c:mvbullstory01x', sq: 'c:mvsqueeze01x' };
  const QPLACES = ['dus', 'sauna', 'kuvet', 'havuz', 'araba', 'asansor', 'kamp', 'mutfak', 'plaj', 'ofis', 'otel', 'gym', 'bar', 'sinema', 'merdiven', 'camasir', 'balkon'];
  const QBODY = /^r_q(_boob|_butt|_pussy|_anal|3_|4_boob|4_butt|4_dar|4_arka|5_)/, QEXP = /^r_q(_exp|_virgin|4_exp|4_dom|2_ilk|2_gecmis|2_son|2_cilgin|2_yakalan|2_kadin)/;
  const QBR = [['ilk', '🌱', 'Tanışma', 'ilk adımlar'], ['soru', '❓', 'Merak', 'sorular sor, onu tanı'], ['yakin', '💋', 'Yakınlaşma', 'öpücükten ilk geceye'],
    ['poz', '🔥', 'Pozisyonlar', 'klasiklerden akrobasiye'], ['final', '💦', 'Bitiş', 'boşalma, korunma, hamilelik'], ['mekan', '🗺️', 'Mekanlar', 'duştan arabaya'],
    ['fant', '🦄', 'Fanteziler', 'fantezi, sınırlar, kalabalık'], ['dunya', '🌐', 'Dünya', 'siteler, alışveriş, oyunlar'], ['usta', '👑', 'Ustalık', 'bütün dalları bitirince']];
  const qn = (n, m = 1) => [n, m];
  const QUESTS = [
    ['tanis', 'ilk', '🌱', 'İlk tanışma', 'Bir karakter edin ve onunla sohbet aç', [], x => qn(x.chars && x.threads ? 1 : 0), '#/home', 300],
    ['sohbet', 'ilk', '💬', 'Buzları erit', 'Bir sohbette 10 mesaj yaz', ['tanis'], x => qn(x.maxMe, 10), '#/sehir', 300],
    ['q3', 'soru', '❓', 'Meraklı', '3 farklı soru sor: "Kaç yaşındasın?", "Memelerin kaç beden?"…', ['sohbet'], x => qn(x.q, 3), '#/sehir', 300],
    ['q10', 'soru', '🔎', 'Sorgu', '10 farklı soru sor', ['q3'], x => qn(x.q, 10), '#/sehir', 500],
    ['qbody', 'soru', '👙', 'Vücut haritası', '5 farklı vücut sorusu sor: göğüs, kalça, darlık, kilo…', ['q3'], x => qn(x.qBody, 5), '#/sehir', 500],
    ['qexp', 'soru', '🧠', 'Geçmişini öğren', '3 farklı deneyim sorusu sor: ilk seferin, kaç kişiyle oldun…', ['q3'], x => qn(x.qExp, 3), '#/sehir', 500],
    ['q25', 'soru', '🗝️', 'Sırdaş', '25 farklı soru sor', ['q10', 'qbody', 'qexp'], x => qn(x.q, 25), '#/sehir', 1500],
    ['opus', 'yakin', '💋', 'İlk öpücük', 'Kissing ya da Lap Kissing', ['sohbet'], x => qn(x.ev('Kissing', 'Lap Kissing')), '#/sehir', 300],
    ['saril', 'yakin', '🤗', 'Sıcak bir sarılma', 'Back Hugging ya da Front Hugging', ['opus'], x => qn(x.ev('Back Hugging', 'Front Hugging')), '#/sehir', 300],
    ['goster', 'yakin', '👀', 'Göster bakalım', 'Show Tits ya da Show Ass', ['opus'], x => qn(x.ev('Show Tits', 'Show Ass')), '#/sehir', 400],
    ['soy', 'yakin', '👗', 'Soyun', 'Bir 👗 soyunma olayı: Take Off Top, Striptease…', ['goster'], x => qn(x.cat('soyun')), '#/sehir', 400],
    ['ona', 'yakin', '🍌', 'Sıra onda', 'Blowjob, Handjob ya da Titfuck', ['soy'], x => qn(x.ev('Blowjob', 'Handjob', 'Titfuck')), '#/sehir', 500],
    ['sana', 'yakin', '👅', 'Sıra sende', 'Cunnilingus ya da Facesitting', ['soy'], x => qn(x.ev('Cunnilingus', 'Facesitting')), '#/sehir', 500],
    ['derin', 'yakin', '😮', 'Daha derine', 'Deepthroat', ['ona'], x => qn(x.ev('Deepthroat')), '#/sehir', 600],
    ['squirt', 'yakin', '💧', 'Fışkırt', 'Onu Squirt\'e kadar götür', ['sana'], x => qn(x.ev('Squirt')), '#/sehir', 600],
    ['altm', 'yakin', '♋', 'Karşılıklı', '69', ['ona', 'sana'], x => qn(x.ev('69')), '#/sehir', 600],
    ['gece', 'yakin', '🌙', 'İlk gece', 'Missionary', ['ona', 'sana'], x => qn(x.ev('Missionary')), '#/sehir', 800],
    ['klasik', 'poz', '🛏️', 'Klasikler', 'Missionary, Cowgirl, Doggy, Spooning: 3 tanesi', ['gece'], x => qn(x.ev('Missionary', 'Cowgirl', 'Doggy', 'Spooning'), 3), '#/sehir', 800],
    ['tempo', 'poz', '💥', 'Tempo', 'Bir mod olayı: Gentle, Passionate, Rough…', ['klasik'], x => qn(x.ev('Gentle', 'Passionate', 'Assertive', 'Rough', 'Brutal')), '#/sehir', 500],
    ['akro', 'poz', '🤸', 'Akrobat', 'Full Nelson, Standing, Lap Sex, Spider Web, Standing Missionary: 2 tanesi', ['klasik'], x => qn(x.ev('Full Nelson', 'Standing', 'Lap Sex', 'Spider Web', 'Standing Missionary'), 2), '#/sehir', 800],
    ['yeniaci', 'poz', '🔄', 'Yeni açılar', 'Reverse Cowgirl, Prone Bone, Lotus, Butterfly: 2 tanesi', ['klasik'], x => qn(x.ev('Reverse Cowgirl', 'Prone Bone', 'Lotus', 'Butterfly'), 2), '#/sehir', 800],
    ['anal1', 'poz', '🍑', 'Arka kapı', 'Bir 🍑 anal olay', ['klasik'], x => qn(x.cat('anal')), '#/sehir', 800],
    ['anal3', 'poz', '🍑', 'Arka kapı ustası', '3 farklı 🍑 anal olay', ['anal1'], x => qn(x.cat('anal'), 3), '#/sehir', 1200],
    ['sikistir', 'poz', '🗜️', 'Sıkıştırıldın', 'Bir 🗜️ Squeeze olayı: Wall Pin Grind, Thigh Vise, Cheek Pulse…', ['klasik'], x => qn(x.cat('sq')), '#/kitap/olay/38', 600],
    ['mengene', 'poz', '🦵', 'Mengene', 'Thigh Vise, Cheek Clamp, Leg Lock Grind, Knee Squeeze: 2 tanesi', ['sikistir'], x => qn(x.ev('Thigh Vise', 'Cheek Clamp', 'Leg Lock Grind', 'Knee Squeeze'), 2), '#/kitap/olay/38', 800],
    ['sikistir10', 'poz', '🗜️', 'Sıkıştırma ustası', '10 farklı 🗜️ Squeeze olayı', ['mengene'], x => qn(x.cat('sq'), 10), '#/kitap/olay/39', 1500],
    ['sagim', 'final', '🥛', 'Sağım saati', 'Bir 🥛 sağma bitişi: Thigh Milked, Slow Milking, Count The Pumps, Milked Twice…', ['sikistir'], x => qn(x.ev('Thigh Milked', 'Squeeze Per Shot', 'Milk Every Drop', 'Slow Milking', 'Fast Pump Milking', 'Count The Pumps', 'Double Milking', 'Milked Twice', 'Milk And Hold', 'Milking Stool')), '#/kitap/olay/42', 800],
    ['sicrat', 'final', '💥', 'Ne kadar uzağa?', '2 farklı sıçrayan bitiş: Window, Wall, Mirror, Headboard Splash, How Far?…', ['sikistir'], x => qn(x.ev('Window Splash', 'Wall Splash', 'Mirror Splash', 'Door Splash', 'Headboard Splash', 'Her Own Belly', 'Her Chin', 'How Far?', 'Thigh Gap Burst', 'Milking Splash'), 2), '#/kitap/olay/39', 800],
    ['kalemetek', 'mekan', '👔', 'Kalem etek', 'Ofiste 2 sıkıştırma: Pencil Skirt Thigh Lock, Skirt Hike Cheek Squeeze, Three Buttons Open, Under Desk Leg Lock…', ['mesai'], x => qn(x.ev('Pencil Skirt Thigh Lock', 'Slit Squeeze', 'Leather Skirt Squeeze', 'Pantyhose Thigh Grip', 'Under Desk Leg Lock', 'Skirt Hike Cheek Squeeze', 'Three Buttons Open', 'Blouse Tucked Titfuck', 'Blazer Closed Titfuck'), 2), '#/kitap/olay/41', 1000],
    ['engel1', 'poz', '🛑', 'Daha değil', 'Bir 🛑 engelleme olayı: Cheek Release, Hip Freeze, Thighs Open, Leg Shake…', ['sikistir'], x => qn(x.ev('Cheek Release', 'Step Forward', 'Hip Freeze', 'Turn Around', 'Skirt Down', 'Panty Back Up', 'Spank Stop', 'Slow Circles Only', 'Twerk Pause', 'Cheek Tip Tap', 'Thighs Open', 'Knee Squeeze Pause', 'Ankle Cross Lock', 'Tip Out', 'Stocking Barrier', 'Pussy Slide Stop', 'Leg Shake', 'Pantyhose Pinch', 'Pencil Skirt Trap', 'Thigh Ice', 'Rub But Don\'t Come', 'Ten Strokes Then Stop', 'Only When I Squeeze', 'Don\'t Wet My Skirt', 'Ask My Thighs', 'Grind Countdown', 'Precum Trail')), '#/kitap/olay/43', 600],
    ['engel5', 'poz', '🚫', 'Sabır taşı', '5 farklı 🛑 engelleme olayı', ['engel1'], x => qn(x.ev('Cheek Release', 'Step Forward', 'Hip Freeze', 'Turn Around', 'Skirt Down', 'Panty Back Up', 'Spank Stop', 'Slow Circles Only', 'Twerk Pause', 'Cheek Tip Tap', 'Thighs Open', 'Knee Squeeze Pause', 'Ankle Cross Lock', 'Tip Out', 'Stocking Barrier', 'Pussy Slide Stop', 'Leg Shake', 'Pantyhose Pinch', 'Pencil Skirt Trap', 'Thigh Ice', 'Rub But Don\'t Come', 'Ten Strokes Then Stop', 'Only When I Squeeze', 'Don\'t Wet My Skirt', 'Ask My Thighs', 'Grind Countdown', 'Precum Trail'), 5), '#/kitap/olay/43', 1200],
    ['kural', 'poz', '🗣️', 'Kurallara uy', 'Kurallı bir sürtünme: Rub But Don\'t Come, Ten Strokes Then Stop, Grind Countdown…', ['engel1'], x => qn(x.ev('Rub But Don\'t Come', 'Ten Strokes Then Stop', 'Only When I Squeeze', 'Don\'t Wet My Skirt', 'Ask My Thighs', 'Grind Countdown')), '#/kitap/olay/43', 800],
    ['izin', 'final', '✅', 'Sonunda izin', 'Finally On Her Ass ya da Finally Between Thighs', ['engel1'], x => qn(x.ev('Finally On Her Ass', 'Finally Between Thighs')), '#/kitap/olay/43', 800],
    ['sel', 'final', '🌊', 'Sel gibi', '3 farklı 🌊 gür fışkırma: Thigh Flood, Everywhere, Rope After Rope…', ['engel1'], x => qn(x.ev('Thigh Flood', 'Calf Splash', 'Down To Her Ankles', 'Feet Painted', 'Stocking Soaked', 'Arm Splash', 'Hand Full', 'Knee Pit Pool', 'Ass Flood', 'Up Her Spine', 'Over Her Shoulder', 'Hair Reached', 'Lower Back Lake', 'Back Of Neck', 'Through To Her Belly', 'Up To Her Tits', 'Chin And Lips', 'Full Face', 'Glasses Coated', 'Over Her Head', 'Everywhere', 'Rope After Rope', 'Head To Toe', 'Pulsing Fountain', 'Splash Radius', 'Wall Behind Her', 'Ceiling Shot'), 3), '#/kitap/olay/44', 1200],
    ['tavan', 'final', '⬆️', 'Tavana kadar', 'En nadiri: Ceiling Shot', ['sel'], x => qn(x.ev('Ceiling Shot')), '#/kitap/olay/44', 2000],
    ['kama', 'poz', '📖', 'Kama Sutra', '🔥 Pozisyonlar kategorisinden 10 farklı olay', ['akro', 'tempo'], x => qn(x.cat('poz'), 10), '#/sehir', 2500],
    ['bitir', 'final', '💦', 'Bitiriş', 'Bir 💦 boşalma sonucu', ['gece'], x => qn(x.cat('son')), '#/sehir', 500],
    ['kondom', 'final', '🎾', 'Güvenli oyun', 'Condom ya da Tight Condom ile seviş', ['bitir'], x => qn(x.ev('Condom', 'Tight Condom')), '#/sehir', 500],
    ['baba', 'final', '🤰', 'Baba adayı', 'Biri hamile kalsın', ['bitir'], x => qn(x.preg), '#/sehir', 1500],
    ['son5', 'final', '🎯', 'Koleksiyoncu', '5 farklı 💦 boşalma sonucu', ['bitir'], x => qn(x.cat('son'), 5), '#/sehir', 1000],
    ['son15', 'final', '🏆', 'Nişancı', '15 farklı 💦 boşalma sonucu', ['son5'], x => qn(x.cat('son'), 15), '#/sehir', 2500],
    ['dus', 'mekan', '🧼', 'Duşta', 'Bir 🧼 duş olayı', ['gece'], x => qn(x.cat('dus')), '#/sehir', 500],
    ['su', 'mekan', '🛁', 'Suya gir', 'Bir 🛁 küvet ya da 🏖️ havuz olayı', ['dus'], x => qn(x.cat('kuvet') + x.cat('havuz')), '#/sehir', 600],
    ['ter', 'mekan', '🧖‍♀️', 'Terle', 'Bir 🧖‍♀️ sauna olayı', ['dus'], x => qn(x.cat('sauna')), '#/sehir', 600],
    ['risk', 'mekan', '🚗', 'Yakalanma riski', 'Bir 🚗 araba ya da 🛗 asansör olayı', ['dus'], x => qn(x.cat('araba') + x.cat('asansor')), '#/sehir', 800],
    ['kamp', 'mekan', '🏕️', 'Ev dışı ev içi', 'Bir 🏕️ kamp ya da 🍳 mutfak olayı', ['risk'], x => qn(x.cat('kamp') + x.cat('mutfak')), '#/sehir', 600],
    ['kayit', 'mekan', '🎥', 'Kayıtta', 'Bir 🎥 kamera olayı', ['risk'], x => qn(x.cat('kamera')), '#/sehir', 800],
    ['kumda', 'mekan', '🏝️', 'Kumda', 'Bir 🏝️ plaj olayı', ['su'], x => qn(x.cat('plaj')), '#/sehir', 600],
    ['mesai', 'mekan', '🏢', 'Mesai sonrası', 'Bir 🏢 ofis olayı', ['risk'], x => qn(x.cat('ofis')), '#/sehir', 800],
    ['otelgece', 'mekan', '🏨', 'Rahatsız etmeyin', 'Bir 🏨 otel olayı', ['kamp'], x => qn(x.cat('otel')), '#/sehir', 600],
    ['spor', 'mekan', '🏋️', 'Ter atma', 'Bir 🏋️ Gym olayı', ['mesai'], x => qn(x.cat('gym')), '#/is/spor', 800],
    ['barda', 'mekan', '🍸', 'Son kadeh', 'Bir 🍸 Bar olayı', ['risk'], x => qn(x.cat('bar')), '#/sehir', 800],
    ['sinemada', 'mekan', '🎬', 'Arka sıra', 'Bir 🎬 Cinema olayı', ['risk'], x => qn(x.cat('sinema')), '#/sehir', 800],
    ['yakalan', 'mekan', '👀', 'Az kalsın', '🍸 Bar ve 🎬 Cinema\'dan 5 farklı olay (gerilim 70\'te kesinti gelir)', ['barda', 'sinemada'], x => qn(x.cat('bar') + x.cat('sinema'), 5), '#/sehir', 1500],
    ['merdiven', 'mekan', '🪜', 'Yatağa varamadan', 'Bir 🪜 merdiven olayı', ['kamp'], x => qn(x.cat('merdiven')), '#/sehir', 600],
    ['camasir', 'mekan', '🧺', 'Çamaşır günü', 'Bir 🧺 çamaşırhane olayı', ['kamp'], x => qn(x.cat('camasir')), '#/sehir', 600],
    ['balkon', 'mekan', '🌇', 'Komşular uyurken', 'Bir 🌇 balkon olayı', ['risk'], x => qn(x.cat('balkon')), '#/sehir', 800],
    ['evturu', 'mekan', '🏠', 'Evin her köşesi', '🍳 mutfak, 🪜 merdiven, 🧺 çamaşırhane ve 🌇 balkonun hepsinde bir olay', ['merdiven', 'camasir', 'balkon'], x => qn(['mutfak', 'merdiven', 'camasir', 'balkon'].filter(k => x.cat(k)).length, 4), '#/kitap/ev/0', 1500],
    ['gezgin', 'mekan', '🧭', 'Gezgin âşık', '5 farklı mekanda olay: duş, sauna, küvet, havuz, araba, asansör, kamp, mutfak, plaj, ofis, otel, spor salonu, bar, sinema, merdiven, çamaşırhane, balkon',['su', 'ter', 'kamp'], x => qn(x.places, 5), '#/sehir', 2500],
    ['f1', 'fant', '🦄', 'Hayal gücü', 'Bir 🦄 fantezi başlat', ['klasik'], x => qn(x.cat('fant')), '#/sehir', 600],
    ['meyve', 'fant', '🍓', 'Meyve tabağı', 'Bir 🍓 Meisove kızı fantezisi', ['f1'], x => qn(x.cat('meyve')), '#/sehir', 600],
    ['bagli', 'fant', '🔗', 'Bağlı', 'Bir 🔗 BDSM olayı', ['f1'], x => qn(x.cat('bdsm')), '#/sehir', 800],
    ['kralice', 'fant', '👑', 'Kraliçe', 'Bir 👑 Femdom olayı', ['bagli'], x => qn(x.cat('femdom')), '#/sehir', 800],
    ['kumanda', 'fant', '📳', 'Kumanda sende', 'Vibrator Control ve Remote Toy: kademe 5\'te orgazm gelir', ['bagli'], x => qn(x.ev('Vibrator Control', 'Remote Toy'), 2), '#/kitap/gece/8', 800],
    ['antrenor', 'fant', '🏋️', 'Kişisel antrenör', 'Personal Trainer – Üye rolünü başlat', ['f1'], x => qn(x.ev('Personal Trainer – Üye')), '#/is/spor', 600],
    ['sonmusteri', 'fant', '🍸', 'Son müşteri', 'Barmen – Son Müşteri rolünü başlat', ['f1'], x => qn(x.ev('Barmen – Son Müşteri')), '#/sehir', 600],
    ['guvenli', 'fant', '🛑', 'Güvenli kelime', 'Safe Word ve 3 farklı 🔗 BDSM olayı', ['bagli'], x => qn(x.ev('Safe Word') ? x.cat('bdsm') : 0, 4), '#/sehir', 1200],
    ['gizli1', 'fant', '🐍', 'Gizli ilişki', 'Bir 🐍 Affair olayı: Second Phone, Spare Key, Thin Wall…', ['f1'], x => qn(x.cat('affair') + x.cat('affst')), '#/sehir', 600],
    ['izsiz', 'fant', '🌸', 'İz bırakma', '🕵️ Şüphe\'yi düşüren 3 olay: Fake Alibi, Perfume Swap, Delete History', ['gizli1'], x => qn(x.ev('Fake Alibi', 'Perfume Swap', 'Delete History'), 3), '#/sehir', 800],
    ['yakalandin', 'fant', '🚨', 'Yakalandın', 'Got Caught olsun (🕵️ Şüphe 80\'e çıkınca kendiliğinden gelir)', ['gizli1'], x => qn(x.ev('Got Caught')), '#/sehir', 800],
    ['sonkarar', 'fant', '⚖️', 'Son karar', 'Bir aldatma sonu: Confession, Choose Me, Back To Him ya da Open Secret', ['izsiz'], x => qn(x.ev('Confession', 'Choose Me', 'Back To Him', 'Open Secret')), '#/sehir', 1200],
    ['anlasma', 'fant', '📜', 'Anlaşma', 'House Rules ve 3 farklı 💍 Bull Story olayı', ['f1'], x => qn(x.ev('House Rules') ? x.cat('bullst') : 0, 4), '#/sehir', 1000],
    ['ucyuzuk', 'fant', '💍', 'Üçüncü yüzük', 'Third Ring: kocası sana da yüzük versin', ['anlasma'], x => qn(x.ev('Third Ring')), '#/sehir', 1500],
    ['f5', 'fant', '🎭', 'Fantezi koleksiyonu', '5 farklı 🦄/🍓 fantezi', ['meyve'], x => qn(x.cat('fant') + x.cat('meyve'), 5), '#/sehir', 2000],
    ['grup', 'fant', '👥', 'Kalabalık', 'Bir grup sohbeti kur', ['klasik'], x => qn(x.groups), '#/sehir', 600],
    ['uclu', 'fant', '👯', 'Üçlü', 'Grupta bir 👯 threesome olayı', ['grup'], x => qn(x.cat('uclu')), '#/sehir', 1200],
    ['gez3', 'dunya', '🧭', 'Meraklı gezgin', '3 farklı site gez', ['tanis'], x => qn(x.sites, 3), '#/home', 300],
    ['abone', 'dunya', '🫦', 'Abone', 'CarmenFans\'ta abone ol', ['gez3'], x => qn(x.subs), '#/home', 500],
    ['alis', 'dunya', '🛍️', 'Müşteri', 'CarmenShop\'tan sipariş ver', ['gez3'], x => qn(x.orders), '#/home', 500],
    ['otel', 'dunya', '🏨', 'Rezervasyon', 'CarmenStay\'de oda tut', ['gez3'], x => qn(x.res), '#/home', 500],
    ['oyun', 'dunya', '🎮', 'Oyuncu', 'PS bölüm 3 ya da FP gün 7', ['gez3'], x => qn(x.game), '#/home', 800],
    ['gez8', 'dunya', '🌍', 'Dünya turu', '8 farklı site gez', ['abone', 'alis', 'otel'], x => qn(x.sites, 8), '#/home', 1500],
    ['usta', 'usta', '👑', 'Carmen ustası', 'Her dalın son görevini bitir', ['q25', 'kama', 'anal3', 'son15', 'gezgin', 'kayit', 'f5', 'kralice', 'uclu', 'gez8', 'oyun'], () => qn(1), '', 10000],
    ['yuz', 'usta', '💯', 'Yüz olay', '100 farklı olay yaşa', ['usta'], x => qn(x.evN, 100), '#/sehir', 20000]
  ].map(([id, br, ic, t, d, need, c, go, pay]) => ({ id, br, ic, t, d, need, c, go, pay }));
  // ❓ sorulan soru (kural adının " · " öncesi, ör. "Dar mısın") → u.qAsk
  function questAsk(id, name) {
    const u = S().user, k = String(name || id).split(' · ')[0];
    u.qAsk = u.qAsk || {};
    if (!u.qAsk[k]) u.qAsk[k] = id;
  }
  function questCtx() {
    const evMap = new Map(allEvents().map(e => [e.id, e])), evs = new Map();
    threads().forEach(t => [...(t.evDone || []), ...msgsOf(t).map(m => m.ev)].forEach(id => { const e = id && evMap.get(id); if (e) evs.set(e.id, e); }));
    const titles = new Set([...evs.values()].map(e => String(e.title).toLocaleLowerCase('tr')));
    const cat = k => [...evs.values()].filter(e => e.cat === QC[k]).length;
    const u = S().user, cs = chars(), hist = meHist(), sites = netSites(), qa = Object.values(u.qAsk || {}), ps = psData(), fp = fpData();
    return {
      ev: (...ts) => ts.filter(t => titles.has(t.toLocaleLowerCase('tr'))).length, cat, places: QPLACES.filter(k => cat(k)).length, evN: evs.size,
      q: qa.length, qBody: qa.filter(id => QBODY.test(id)).length, qExp: qa.filter(id => QEXP.test(id)).length,
      chars: cs.length, threads: threads().length, groups: groups().length, maxMe: threads().reduce((n, t) => Math.max(n, msgsOf(t).filter(m => m.from === 'me').length), 0),
      sites: Object.keys(hist.sites).filter(k => sites.some(s => s.href === '#/' + k)).length, subs: Object.keys(fnState().subs).length,
      orders: shopData().orders.length, res: syRes().length, preg: cs.filter(c => pregWeek(c)).length, game: ps.level >= 3 || fp.day >= 7 ? 1 : 0
    };
  }
  // biten görevleri yazar (açılan alt görev de aynı anda bitmiş olabilir: döngü); say: sayfa değişince 🗺️ bildirimi
  function questSync(say) {
    const u = S().user;
    if (!u || !u.name) return null;
    const got = u.quests || {}, x = questCtx(), fresh = [];
    for (let more = true; more;) {
      more = false;
      QUESTS.forEach(q => {
        if (got[q.id] || !q.need.every(n => got[n])) return;
        const [a, b] = q.c(x);
        if (a >= b) { got[q.id] = { at: Date.now() }; fresh.push(q); more = true; }
      });
    }
    if (fresh.length) {
      u.quests = got; save();
      if (say) notify(fresh.length === 1 ? `Görev tamamlandı: ${fresh[0].t} · Ben → 🗺️ Görevler` : `${fresh.length} görev tamamlandı · Ben → 🗺️ Görevler`, '🗺️');
    }
    return x;
  }
  function meQuests() {
    const x = questSync(false) || questCtx(), got = S().user.quests || {}, by = id => QUESTS.find(q => q.id === id), fmt = n => n.toLocaleString('tr-TR');
    const unpaid = QUESTS.filter(q => got[q.id] && !got[q.id].paid), nDone = QUESTS.filter(q => got[q.id]).length;
    const row = q => {
      const d = got[q.id], open = q.need.every(n => got[n]), [a, b] = q.c(x), cur = Math.min(a, b);
      const st = d ? (d.paid ? 'paid' : 'done') : open ? 'open' : 'lock';
      return `<div class="qs-row qs-${st}">
        <i class="qs-ic">${st === 'lock' ? '🔒' : q.ic}</i>
        <div class="qs-info"><b>${esc(q.t)}</b><small>${esc(q.d)}</small>
          ${st === 'lock' ? `<small class="qs-need">↳ ${q.need.map(n => `<span>${esc(by(n).t)}</span>`).join(' + ')}</small>`
            : st === 'open' ? `<div class="qs-bar"><span style="width:${Math.round(cur / b * 100)}%"></span></div><small class="qs-num">${cur}/${b}</small>` : ''}</div>
        ${st === 'done' ? `<button type="button" class="btn primary sm" data-qpay="${q.id}">🎁 ${fmt(q.pay)}₺</button>`
          : st === 'paid' ? '<span class="qs-ok">✅</span>'
          : st === 'open' && q.go ? `<a class="btn ghost sm" href="${q.go}">Git</a>` : `<small class="qs-pay">💰 ${fmt(q.pay)}₺</small>`}
      </div>`;
    };
    return `<style>
        .me-body[data-tab="gorev"] .me-sec[data-sec="gorev"] { display: block; }
        .qs-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; }
        .qs-row { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; padding: 12px; border: 1px solid var(--line); border-radius: 14px; background: var(--chip); min-width: 0; }
        .qs-row > .btn, .qs-row > .qs-ok, .qs-row > .qs-pay { margin-top: auto; }
        .qs-done, .qs-paid { border-color: rgba(47, 214, 160, .45); }
        .qs-ic { font-style: normal; font-size: 20px; width: 36px; height: 36px; flex: none; display: grid; place-items: center; border-radius: 50%; background: var(--line); }
        .qs-done .qs-ic, .qs-paid .qs-ic { background: rgba(47, 214, 160, .22); }
        .qs-lock { opacity: .5; }
        .qs-info { width: 100%; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
        .qs-info small { color: var(--muted); }
        .qs-need span { font-weight: 600; }
        .qs-bar { height: 6px; border-radius: 3px; background: var(--chip); overflow: hidden; margin-top: 4px; }
        .qs-bar span { display: block; height: 100%; background: linear-gradient(90deg, var(--purple), var(--pink)); }
        .qs-num, .qs-pay { font-size: 11px; white-space: nowrap; }
        .qs-ok { font-size: 18px; }
      </style>
      <div class="card">
        <div class="sec-title" style="margin-top:0">🗺️ Görevler <small>· ${nDone}/${QUESTS.length}</small></div>
        <div class="about">Görevler olayları ve uygulamadaki her şeyi denemen için. Bir görevi bitirince altındaki dallar açılır. Olayları sohbette # ile ya da 💡 Lia önerileriyle başlatabilirsin.</div>
        ${unpaid.length > 1 ? `<button type="button" class="btn primary block" data-qpay="*" style="margin-top:10px">🎁 <span>Hepsini al</span> · ${fmt(unpaid.reduce((n, q) => n + q.pay, 0))}₺</button>` : ''}
      </div>
      ${(() => { const W = c3WeekRows(), d0 = new Date(), left = 7 - ((d0.getDay() + 6) % 7);
        return `<div class="card" style="margin-top:12px">
        <div class="sec-title" style="margin-top:0">🎟️ Bu haftanın görevleri <small>· her pazartesi yenilenir · ${left} gün kaldı</small></div>
        <div class="qs-grid">${W.map(r => `<div class="qs-row qs-${r.paid ? 'paid' : r.done ? 'done' : 'open'}"><i class="qs-ic">${r.ic}</i>
          <div class="qs-info"><b>${esc(r.t)}</b><small>${esc(r.d)}</small>${r.done ? '' : `<div class="qs-bar"><span style="width:${Math.round(r.cur / r.n * 100)}%"></span></div><small class="qs-num">${r.cur}/${r.n}</small>`}</div>
          ${r.paid ? '<span class="qs-ok">✅</span>' : r.done ? `<button type="button" class="btn primary sm" data-wpay="${r.id}">🎁 ${fmt(r.pay)}₺</button>` : `<small class="qs-pay">💰 ${fmt(r.pay)}₺</small>`}</div>`).join('')}</div></div>`; })()}
      ${QBR.map(([k, ic, t, sub]) => {
        const qs = QUESTS.filter(q => q.br === k), n = qs.filter(q => got[q.id]).length;
        return `<div class="card" style="margin-top:12px">
          <div class="sec-title" style="margin-top:0">${ic} ${esc(t)} <small><span>${esc(sub)}</span> · ${n}/${qs.length}</small></div>
          <div class="qs-grid">${qs.map(row).join('')}</div>
        </div>`;
      }).join('')}`;
  }
  // 🎵 Ben → Ses: parça listesi, çalan parçanın görselleştiricisi, ses düzeyi, arka plan müziği
  function bindMusic() {
    if (!MU || !$('#muList')) return;
    const draw = () => {
      const now = MU.playing(), bg = MU.background();
      $('#muList').innerHTML = MU.list().map(t => `<div class="mu-row${now && now.id === t.id ? ' on' : ''}" data-mu="${esc(t.id)}">
        <button type="button" class="mu-play" data-muplay aria-label="${now && now.id === t.id ? 'Durdur' : 'Çal'}">${now && now.id === t.id ? '■' : '▶'}</button>
        <span class="mu-ic">${esc(t.icon)}</span>
        <div class="mu-info"><b>${esc(t.name)}</b><small>${esc(MU.info(t))}${t.gen ? ' · 🎲 üretildi' : ''}</small></div>
        ${now && now.id === t.id ? '<span class="mu-eq"><i></i><i></i><i></i><i></i><i></i></span>' : ''}
        <button type="button" class="mu-bg${bg.id === t.id ? ' on' : ''}" data-mubg title="Menü müziği yap">🔁</button>
        <button type="button" class="mu-bg mu-dl${ui.muDl === t.id ? ' busy' : ''}" data-mudl title="${t.file ? 'İndir (mp3)' : 'İndir (wav)'}">${ui.muDl === t.id ? '⏳' : '⬇️'}</button>
        ${t.gen ? '<button type="button" class="mu-rm" data-murm title="Sil">🗑️</button>' : ''}</div>`).join('');
      const bgT = bg.id && MU.byId(bg.id);
      $('#muNow').innerHTML = now ? `<span class="mu-now-ic">${esc(now.icon)}</span><div><small>Şimdi çalıyor</small><b>${esc(now.name)}</b></div><button type="button" class="btn ghost sm" id="muStop">■ Durdur</button>`
        : `<small>${bgT ? `🏠 Menü müziği: <b>${esc(bgT.name)}</b>` : 'Bir parçaya ▶ ile dokun'}</small>`;
      const st = $('#muStop');
      if (st) st.onclick = () => MU.stop();
    };
    draw();
    // sayfa yeniden çizilince eski abonelik ve döngü kendini bırakır
    const tok = ui.muTok = {}, alive = () => ui.muTok === tok && $('#muList');
    const off = MU.onChange(() => { if (!alive()) return off(); draw(); });
    $('#muList').onclick = e => {
      const row = e.target.closest('[data-mu]');
      if (!row) return;
      const id = row.dataset.mu, now = MU.playing();
      if (e.target.closest('[data-muplay]') || e.target.closest('.mu-info, .mu-ic')) { now && now.id === id ? MU.stop() : MU.play(id); return; }
      if (e.target.closest('[data-mubg]')) { const bg = MU.background(); MU.background(bg.id === id ? '' : id, bg.id === id ? false : true); $('#muBg').checked = MU.background().on; draw(); notify(bg.id === id ? 'Menü müziği kaldırıldı' : 'Menü müziği seçildi', '🔁'); return; }
      if (e.target.closest('[data-murm]') && confirm('Bu müzik silinsin mi?')) { MU.remove(id); draw(); }
      // ⬇️ indir: üretilen parça önce dosyaya işlenir (birkaç saniye)
      if (e.target.closest('[data-mudl]') && !ui.muDl) {
        const t = MU.byId(id);
        ui.muDl = id; draw();
        if (!t.file) notify(`${t.icon} ${t.name} hazırlanıyor…`, '⬇️');
        MU.exportTrack(id).then(r => {
          const a = document.createElement('a');
          a.href = URL.createObjectURL(r.blob); a.download = r.name;
          document.body.appendChild(a); a.click(); a.remove();
          setTimeout(() => URL.revokeObjectURL(a.href), 4000);
          notify(`İndirildi: ${r.name}`, '⬇️');
        }, err => notify(err.message || 'İndirilemedi', '⚠️')).finally(() => { ui.muDl = null; if (alive()) draw(); });
      }
    };
    $('#muGen').onclick = () => { const t = MU.generate(); MU.play(t); notify(`${t.icon} ${t.name} üretildi`, '🎲'); };
    $('#muVol').oninput = e => MU.volume(e.target.value / 100);
    $('#muBg').onchange = e => {
      const bg = MU.background();
      if (e.target.checked && !bg.id) { const t = MU.playing() || MU.list()[0]; MU.background(t.id, true); }
      else MU.background(undefined, e.target.checked);
      if (e.target.checked && !MU.playing()) MU.play(MU.background().id);
      if (!e.target.checked && MU.playing() && MU.playing().id === MU.background().id) MU.stop();
      draw();
    };
    // görselleştirici çubukları
    const eq = () => {
      if (!alive()) return;
      const bars = view.querySelectorAll('.mu-eq i');
      if (bars.length) MU.levels(bars.length).forEach((v, i) => { bars[i].style.transform = `scaleY(${.15 + v * .85})`; });
      requestAnimationFrame(eq);
    };
    requestAnimationFrame(eq);
  }

  function renderMe() {
    const u = S().user, fem = meFemale();
    // ✏️ düzenleme modu kapalıyken 🎵 Ses, 💾 Veri ve ❓ Yardım sekmeleri gizli (🎵 çalan müzik düğmesi Ses'i yine açar)
    const tabs = editOn() ? ME_TABS : ME_TABS.filter(([k]) => !['ses', 'veri', 'yardim'].includes(k));
    if (!editOn() && ['veri', 'yardim'].includes(ui.meTab)) ui.meTab = 'profil';
    const meTab = ui.meTab || 'profil';
    const chatsCount = threads().length;
    const totalMsgs = chars().reduce((n, c) => n + msgCount(c), 0);

    view.innerHTML = `
      ${pageHero('me', '', esc(u.name || 'İsimsiz'), [`💰 ${money(u)}`, u.age ? `🎂 ${esc(u.age)}` : '', `📍 ${esc(u.city || 'Türkiye')}`, u.height ? `📏 ${esc(u.height)} cm` : '', `❤️ ${(u.likes || []).length}`, `${chars().length} karakter`, `${chatsCount} sohbet`, `${totalMsgs} mesaj`],
        `<label class="me-photo pg-act" title="Fotoğrafını değiştir">${userAvatar(64)}<span class="cam">📷</span><input type="file" accept="image/*" id="uPhoto" hidden></label>`, { pic: u.photo || '' })}

      <div class="me-tabs" id="meTabs">${tabs.map(([k, l]) => `<button type="button" data-metab="${k}" class="${meTab === k ? 'on' : ''}">${l}</button>`).join('')}</div>
      <input type="file" id="restoreIn" accept=".json,application/json" hidden>

      <div class="page-pad narrow me-body" data-tab="${meTab}">
        <section class="me-sec" data-sec="profil">
          <div class="card me-prev" id="uPrev"></div>
          ${installCard()}
          <div class="card" id="uPersonal">
            <div class="sec-title" style="margin-top:0">👤 Kişisel bilgiler</div>
            <div class="field"><label>Adın</label><input id="uName" maxlength="20" value="${esc(u.name)}" placeholder="Sohbetlerde senin adın"></div>
            <div class="field" id="uGenT"><label>Cinsiyetin <small>· ♀ Kadın: 🌸 Tecrübe ve kadın karakterlerle 👩‍❤️‍👩 lezbiyen olayları · ⚧ Trans Kadın: kadın hitabı + 🍆 penisli olaylar · ⚧ Trans Erkek: erkek hitabı + penissiz olaylar</small></label><div class="presets">${[['♂', '♂️ Erkek'], ['♀', '♀️ Kadın'], ['⚧♀', '⚧️ Trans Kadın'], ['⚧♂', '⚧️ Trans Erkek']].map(([k, l]) => `<button type="button" data-ugen="${k}" class="${(u.gender || '♂') === k ? 'on' : ''}">${l}</button>`).join('')}</div></div>
            <div class="field"><label>Yaşın</label><input id="uAge" inputmode="numeric" maxlength="2" value="${esc(u.age)}"></div>
            <div class="field"><label>Şehrin</label><input id="uCity" maxlength="20" value="${esc(u.city)}"></div>
            <div class="field"><label>📝 Hakkımda</label><input id="uBio" maxlength="80" value="${esc(u.bio || '')}" placeholder="Kendini bir cümleyle anlat"></div>
            ${u.photo ? '' : `<div class="field"><label>🎨 Avatar rengi <small>· fotoğrafın yokken</small></label><div class="ob-cols me-cols">${U_COLORS.map((c, n) => `<button type="button" data-ucol="${n}" style="background:${grad({ colors: c })}" class="${(u.colors || U_COLORS[0]).join() === c.join() ? 'on' : ''}" aria-label="Renk ${n + 1}"></button>`).join('')}</div></div>`}
            ${editOn() ? `<div class="field"><label>💰 Bakiye (₺) <small>· ✏️ düzenleme modu</small></label><input id="uMoney" inputmode="numeric" maxlength="9" value="${esc(u.money != null ? u.money : START_MONEY)}">
              <div id="uMoneyAdd" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">${[1000, 10000, 100000, 1000000].map(n => `<button type="button" class="btn ghost" data-madd="${n}">+${n.toLocaleString('tr-TR')}₺</button>`).join('')}</div></div>` : ''}
            ${u.photo ? '<button class="btn ghost block" id="uPhotoRm" style="margin-top:12px">Fotoğrafımı kaldır</button>' : ''}
          </div>
          <div class="card" id="uBody">
            <div class="sec-title" style="margin-top:0">${fem ? '🌸' : '🍆'} Vücut</div>
            <div class="field"><label>📏 Boyun (cm)</label><input id="uHeight" inputmode="numeric" maxlength="3" value="${esc(u.height || '')}" placeholder="ör. ${fem ? 165 : 180}"></div>
            ${fem ? `<div class="sec-title" id="uExpT">🌸 Tecrübe <small>· tek seçim, tekrar dokununca kalkar · 👩‍❤️‍👩 lezbiyen olaylarında onun cevaplarına yansır</small></div>
            <div class="presets">${EXP_LEVELS.map(v => `<button type="button" data-uexp="${esc(v)}" class="${u.exp === v ? 'on' : ''}">${esc(v)}</button>`).join('')}</div>`
            : `<div class="sec-title" id="uDickT">🍆 Dick Size <small>· tek seçim, tekrar dokununca kalkar · onun cevaplarına ve 🗣️ benim mesajlarıma (özellikle 🤗 sarılma) yansır</small></div>
            <div class="presets">${DICK_SIZES.map(v => `<button type="button" data-udick="${esc(v)}" class="${u.dick === v ? 'on' : ''}">${esc(v)}</button>`).join('')}</div>`}
            <div class="sec-title" id="uStamT">⏱️ Dayanıklılık <small>· ${fem ? 'orgazma karşı; düşükse 🥴 Zevk\'in daha hızlı dolar, çabuk gelirsin' : 'boşalmaya karşı; düşükse 🥴 Zevk\'in daha hızlı dolar, çabuk boşalırsın'} · onun cevaplarına yansır</small></div>
            <div class="presets">${STAMINA_LEVELS.map(v => `<button type="button" data-ustam="${esc(v)}" class="${u.stamina === v ? 'on' : ''}">${esc(v)}</button>`).join('')}</div>
          </div>
          <div class="card" id="uAcc">
            <div class="sec-title" style="margin-top:0">🔐 Hesap bilgileri <small>· giriş ekranında kullanılır</small></div>
            <div class="field"><label>Kullanıcı adı</label><input id="uLogin" maxlength="20" value="${esc(u.login || '')}" placeholder="kullaniciadi" autocomplete="off"></div>
            <div class="field"><label>E-posta</label><input id="uEmail" type="email" maxlength="60" value="${esc(u.email || '')}" placeholder="ornek@mail.com" autocomplete="off"></div>
            <div class="sec-title">🔑 ${u.pass ? 'Şifreyi değiştir' : 'Şifre belirle'}</div>
            ${u.pass ? '<div class="field"><input id="uPwOld" type="password" maxlength="40" placeholder="Mevcut şifre" autocomplete="off"></div>' : ''}
            <div class="field"><input id="uPwNew" type="password" maxlength="40" placeholder="Yeni şifre (en az 6 karakter)" autocomplete="off"></div>
            <div class="field"><input id="uPwNew2" type="password" maxlength="40" placeholder="Yeni şifre tekrar" autocomplete="off"></div>
            <button type="button" class="btn primary block" id="uPwSave">${u.pass ? 'Şifreyi değiştir' : 'Şifre belirle'}</button>
          </div>
          <div class="card">
            <div class="sec-title" style="margin-top:0">👥 Hesaplar <small>· karakterler ortak; profil, 💰 para ve sohbetler her hesapta ayrı</small></div>
            <div class="acc-list">${Store.accounts().map(a => `<div class="acc-row${a.active ? ' on' : ''}">
              <button type="button" class="acc-go" data-acc="${a.id}"${a.active ? ' disabled' : ''}>${avatar({ name: a.user.name || 'İsimsiz', photo: a.user.photo, colors: a.user.colors || U_COLORS[0] }, 36)}
                <span><b>${esc(a.user.name || 'İsimsiz')}</b><small>💰 ${money(a.user)}${a.active ? ' · ✓ aktif' : ''}</small></span></button>
              <button type="button" class="acc-del" data-accdel="${a.id}" aria-label="Hesabı sil">🗑️</button></div>`).join('')}</div>
            <button class="btn ghost block" id="accOut" style="margin-top:10px">🚪 Çıkış yap</button>
          </div>
        </section>

        <section class="me-sec" data-sec="ozet">${meSummary()}</section>

        <section class="me-sec" data-sec="gorev">${meQuests()}</section>
        <section class="me-sec" data-sec="hikaye">${(() => { try { return meStories(); } catch (e) { console.warn('hikayeler', e); return ''; } })()}</section>

        <section class="me-sec" data-sec="ses">
          <div class="card music-card">
            <div class="mu-head"><div><div class="sec-title" style="margin:0">🎵 Müzikler</div><small>dosyasız, çalarken üretilir · ${MU ? MU.list().length : 0} parça</small></div>
              <button type="button" class="btn primary sm" id="muGen">🎲 Yeni müzik üret</button></div>
            <div class="mu-now" id="muNow"></div>
            <label class="mu-vol"><span>🔉</span><input type="range" id="muVol" min="0" max="100" value="${Math.round((MU ? MU.volume() : .6) * 100)}"><span>🔊</span></label>
            <div class="mu-list" id="muList"></div>
          </div>
          <div class="card" style="margin-top:12px">
            <div class="sec-title" style="margin-top:0">🔊 Sesler</div>
            <label class="flt-row"><span><b>🏠 Menü müziği</b> <small>🔁 ile seçtiğin parça ana menüde ve sohbet dışındaki sayfalarda çalar · sohbetlere ⋯ Diğer → 🎵 ile ayrı müzik seçebilirsin</small></span><input type="checkbox" id="muBg"${MU && MU.background().on ? ' checked' : ''}></label>
            <label class="flt-row"><span><b>👆 Tıklama sesi</b> <small>düğmelere dokununca kısa bir ses</small></span><input type="checkbox" id="clickOn"${clickOn() ? ' checked' : ''}></label>
          </div>
        </section>

        <section class="me-sec" data-sec="ayar">
          <div class="card" style="margin-bottom:12px">
            <label class="flt-row"><span><b>✏️ Düzenleme modu</b> <small>✨ Oluştur, 📖 Monia, 🕰️ saat ayarı, 👤 profildeki Evet / Hayır alanları (Hamile, Hotwife…) ve sohbetteki detaylı görünümler (📊 durumlar, 📈 değer değişimleri, 🎯 bot puanları, ✨ efekt, ⇄ sırayla…) sadece bu modda</small></span><input type="checkbox" id="editOn"${editOn() ? ' checked' : ''}></label>
            <label class="flt-row"><span><b>🧘 Sade mesajlar</b> <small>cevaplar en fazla 2 baloncuk, ekler azalır · kapatınca zengin hâl</small></span><input type="checkbox" id="simpleOn"${simpleOn() ? ' checked' : ''}></label>
            ${editOn() ? `<label class="flt-row"><span><b>🌿 Gerçekçi Mod</b> <small>Düzenleme modu kapalıyken hep açık</small></span><input type="checkbox" id="realOn"${realOn() ? ' checked' : ''}></label>` : ''}
            ${editOn() ? `<div class="sec-title">✨ Oluştur</div>
            <a class="btn primary block" href="#/create">✨ Karakter oluştur</a>
            <a class="btn ghost block" href="#/kurallar" style="margin-top:8px">📏 Oluştur kuralları</a>
            <div class="sec-title">🔄 Fabrika ayarları</div>
            <button type="button" class="btn ghost block" id="factoryReset" style="color:#ff2d55">🔄 Uygulamayı baştan başlat <small>(hesaplar, karakterler, sohbetler, ayarlar silinir)</small></button>` : ''}
          </div>
          <div class="card">
            <div class="sec-title no-i18n" style="margin-top:0">🌐 Language · Dil</div>
            <div class="theme-pick no-i18n" id="langPick">${[['en', '🇬🇧 English'], ['tr', '🇹🇷 Türkçe']].map(([k, l]) => `<button type="button" data-lang-set="${k}" class="${Stories.I18n.lang() === k ? 'on' : ''}">${l}</button>`).join('')}</div>
            <div class="sec-title">🌙 Tema</div>
            <div class="theme-pick" id="themePick">${[['light', '☀️ Açık'], ['dark', '🌙 Koyu'], ['auto', '📱 Sistem']].map(([k, l]) => `<button type="button" data-theme-set="${k}" class="${themePref() === k ? 'on' : ''}">${l}</button>`).join('')}</div>
            <div class="sec-title">🎨 Renk Teması</div>
            <div class="theme-pick" id="homeThemePick">${[['carmen', '🌈 Carmen'], ['fr', '🇫🇷 Français'], ['anime', '🎌 Anime'], ['fans', '💙 CarmenFans']].map(([k, l]) => `<button type="button" data-home-theme="${k}" class="${homeThemePref() === k ? 'on' : ''}">${l}</button>`).join('')}</div>
            <div class="sec-title">💬 Sohbet</div>
            <label class="flt-row"><span><b>💡 Lia önerileri</b> <small>sohbette sıradaki adımı ve tetiklenen olaylara göre öneriler</small></span><input type="checkbox" id="liaOn"${liaOn() ? ' checked' : ''}></label>
            <label class="flt-row"><span><b>🎵 Müzik</b> <small>menü, sohbet ve oyun müzikleri · kapatınca hiç müzik çalmaz</small></span><input type="checkbox" id="musicOn"${musicOn() ? ' checked' : ''}></label>
            <label class="flt-row"><span><b>🔔 Efekt sesleri</b> <small>eşleşme, orgazm, hamilelik ve doğumda kısa sesler</small></span><input type="checkbox" id="sfxOn"${sfxOn() ? ' checked' : ''}></label>
            <label class="flt-row"><span><b>💥 Ses efektleri</b> <small>önden / arkadan pozisyonda ten tene çarpma, boşalmada fışkırma sesi</small></span><input type="checkbox" id="sexSfxOn"${sexSfxOn() ? ' checked' : ''}></label>
            <div class="sfx-test"><small>🎧 Sesleri dene <i>(kapalı olsa da çalar)</i></small>
              <div>${[['slap', '👏 Ten tene', '{}'], ['slap', '🌸 Gentle', '{"n":3,"gap":0.6,"vol":0.4}'], ['slap', '💥 Rough', '{"n":7,"gap":0.24,"vol":0.7}'], ['cum', '💦 Boşalma', '{}'],
                ['orgasm', '💗 Orgazm', '{}'], ['match', '💘 Eşleşme', '{}'], ['preg', '🤰 Hamilelik', '{}'], ['baby', '👶 Doğum', '{}'], ['page', '📖 Sayfa', '{}']].map(([k, l, o]) => `<button type="button" class="btn ghost sm" data-sfxtry="${k}" data-sfxopt="${esc(o)}">${l}</button>`).join('')}</div></div>
            <label class="flt-row"><span><b>🎼 Moda göre müzik</b> <small>Mode olayı olunca uygun parça kendiliğinden çalar</small></span><input type="checkbox" id="modeMuOn"${modeMusicOn() ? ' checked' : ''}></label>
            <div class="sec-title">🔒 Gizlilik</div>
            <button type="button" class="btn ghost block" id="lockBtn">🔒 Uygulama kilidi${lockCfg() ? ' · açık' : ''}</button>
            <button type="button" class="btn ghost block" id="bossBtn" style="margin-top:8px">🙈 Patron geldi ekranını dene <small>(Esc iki kez · çıkmak için = tuşuna uzun bas)</small></button>
          </div>
        </section>

        <section class="me-sec" data-sec="veri">
          <div class="me-menu card">
            <a role="button" data-act="backup"><span class="mi">💾</span>Yedekle</a>
            <a role="button" data-act="restore"><span class="mi">📂</span>Yedekten yükle</a>
            <a role="button" data-act="charimport"><span class="mi">📥</span>Karakter içe aktar</a>
          </div>
        <div class="card" style="margin-top:12px">
          <div class="sec-title" style="margin-top:0">💾 Sistem kaydı <small>· yerel düzenleme</small></div>
          <div class="about">Açıkken eklediklerin tarayıcının yanında <b>js/data/system.js</b> dosyasına da yazılır; GitHub'a yükleyince her cihazda hazır gelir. Sadece <b>yerel-duzenleme.bat</b> ile açınca çalışır.</div>
          <div class="sys-stat" id="sysStat">Yerel sunucu kontrol ediliyor…</div>
          <label class="flt-row"><span><b>Sistem kaydı açık</b></span><input type="checkbox" id="sysOn"${sysCfg().on ? ' checked' : ''}></label>
          ${SYS_TYPES.map(t => `<label class="flt-row sys-type"><span>${esc(t.label)}</span><input type="checkbox" data-systype="${t.k}"${sysCfg().types[t.k] ? ' checked' : ''}></label>`).join('')}
          <a class="btn ghost block" href="#/bot" style="margin-top:10px">🤖 Bot editörü</a>
          <button class="btn ghost block" id="sysCats" style="margin-top:8px">🗂️ Olay kategorilerini ekle / düzenle</button>
          <button class="btn ghost block" id="sysPull" style="margin-top:8px">📥 Sistemdekileri buraya çek (system.js)</button>
          <button class="btn ghost block" id="sysNow" style="margin-top:8px">💾 Şimdi sisteme kaydet</button>
          <div class="sec-title">🔄 Uygulamalar arası taşıma</div>
          <div class="about">Telefondaki / yayındaki uygulamada eklediklerini düzenleyiciye getirmek için orada <b>📤 Dışa aktar</b>, burada <b>📥 İçe aktar</b>. Aynı kayıtlar güncellenir, kopya oluşmaz.</div>
          <div class="mo-ev-btns" style="margin-top:8px">
            <button class="btn ghost sm" id="moAllOut">📤 Monia verisini dışa aktar</button>
            <button class="btn ghost sm" id="moAllIn">📥 İçe aktar (birleştir)</button>
            <button class="btn ghost sm" id="moDedupe">🧹 Kopyaları temizle</button>
          </div>
        </div>

        <button class="btn ghost block" id="resetAll" style="margin-top:14px;color:#ff2d55">Tüm verileri sıfırla</button>
        </section>

        <section class="me-sec" data-sec="ayar">
        ${editOn() ? `<div class="card" style="margin-top:12px">
          <div class="sec-title" style="margin-top:0">📏 Oluştur kuralları <small>· tüm karakterler için: bir özellik varken olamayacaklar</small></div>
          ${crRules().length ? `<div class="cr-list">${crRules().map(r => `<span class="cr-rule"><b>${esc(crText(r))}</b> → 🚫 ${esc((r.not || []).map(crLabel).join(', '))}</span>`).join('')}</div>` : '<div class="about">Henüz kural yok. ör. Experience: Virgo → 🚫 Pussy Size: Loose. Oluştur\'da seçilemez, 🎲 rastgele de seçmez.</div>'}
          ${(T.rules || []).length ? `<div class="about" style="margin-top:10px">⚖️ Hazır kilo kuralları (her zaman geçerli):</div><div class="cr-list">${T.rules.map(r => `<span class="cr-rule"><b>${esc(crText(r))}</b> → 🚫 ${esc(r.not.map(crLabel).join(', '))}</span>`).join('')}</div>` : ''}
          <a class="btn ghost block" href="#/kurallar" style="margin-top:12px">📏 Kurallar panelini aç</a>
        </div>` : ''}
        <div class="card" style="margin-top:12px">
          <div class="sec-title" style="margin-top:0">🔑 Anahtar kelimeler</div>
          ${keywords().length ? kwSummary(null)
            : '<div class="about">Her karaktere takip etmek istediğin kelimeleri ekle; uygulama karakterin onları kaç kez söylediğini sayar, istersen geçtikleri mesajlara efekt ekler.</div>'}
          <button class="btn ghost block" id="kwBtn" style="margin-top:12px">🔑 Anahtar kelimeleri düzenle</button>
        </div>
        </section>

        <section class="me-sec" data-sec="yardim">
        <div class="card">
          <div class="sec-title" style="margin-top:0">🧭 CarmenGuide <small>· yardım artık bir site: 📚 kitaplık, 📜 olay rehberi, 🧪 bot deneyi, 🗣️ benim mesajlarım</small></div>
          <a class="btn primary block" href="#/guide">🧭 carmenguide.com'u aç</a>
        </div>
        </section>
      </div>`;
    view.querySelectorAll('[data-metab]').forEach(b => b.onclick = () => {
      ui.meTab = b.dataset.metab;
      view.querySelectorAll('[data-metab]').forEach(x => x.classList.toggle('on', x === b));
      const body = view.querySelector('.me-body');
      body.dataset.tab = ui.meTab;
      body.classList.remove('page-in'); void body.offsetWidth; body.classList.add('page-in');
    });
    const hc = $('#histClear');
    if (hc) hc.onclick = () => { meHist({ list: [], sites: meHist().sites }); renderMe(); };
    // 🎁 görev ödülü (* = hepsi)
    view.querySelectorAll('[data-qpay]').forEach(b => b.onclick = () => {
      const got = S().user.quests || {}, k = b.dataset.qpay;
      const qs = QUESTS.filter(q => got[q.id] && !got[q.id].paid && (k === '*' || q.id === k)), sum = qs.reduce((n, q) => n + q.pay, 0);
      if (!qs.length) return;
      qs.forEach(q => { got[q.id].paid = true; });
      bankAdd(sum, qs.length === 1 ? `🗺️ Görev: ${qs[0].t}` : `🗺️ ${qs.length} görev ödülü`);
      notify(`+${sum.toLocaleString('tr-TR')}₺ · görev ödülü`, '🎁');
      renderMe();
    });
    view.querySelectorAll('[data-wpay]').forEach(b => b.onclick = () => { c3WeekPay(b.dataset.wpay); renderMe(); });
    bindMusic();

    const ib = $('#installBtn');
    if (ib) ib.onclick = async () => { installPrompt.prompt(); await installPrompt.userChoice; installPrompt = null; renderMe(); };
    // 👀 önizleme + profil doluluğu; eksik çipine dokununca o alana gider
    const PROF = [['name', 'Ad', '#uName'], ['age', 'Yaş', '#uAge'], ['city', 'Şehir', '#uCity'], ['bio', 'Hakkımda', '#uBio'], ['photo', 'Fotoğraf', '#uPhoto'],
      ['height', 'Boy', '#uHeight'], fem ? ['exp', 'Tecrübe', '#uExpT'] : ['dick', 'Dick Size', '#uDickT'], ['stamina', 'Dayanıklılık', '#uStamT']];
    const drawPrev = () => {
      const miss = PROF.filter(([k]) => !u[k]), pct = Math.round((PROF.length - miss.length) / PROF.length * 100);
      $('#uPrev').innerHTML = `<div class="sec-title" style="margin-top:0">👀 Kızlar seni böyle görüyor</div>${meCard(u)}
        <div class="me-fill"><div class="ob-prog"><i style="width:${pct}%"></i></div><small>Profilin %${pct} dolu</small></div>
        ${miss.length ? `<div class="presets">${miss.map(([, l, sel]) => `<button type="button" data-pgo="${sel}">➕ ${l}</button>`).join('')}</div>` : '<small>🎉 Profilin eksiksiz</small>'}`;
    };
    drawPrev();
    $('#uPrev').onclick = e => {
      const b = e.target.closest('[data-pgo]'), t = b && $(b.dataset.pgo);
      if (!t) return;
      if (t.type === 'file') return t.click();
      t.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (t.tagName === 'INPUT') t.focus({ preventScroll: true });
    };
    const bind = (sel, k) => $(sel).onchange = () => { u[k] = $(sel).value.trim(); save(); notify('Kaydedildi', '✓'); const y = window.scrollY; renderMe(); window.scrollTo(0, y); };
    bind('#uName', 'name'); bind('#uAge', 'age'); bind('#uCity', 'city'); bind('#uHeight', 'height'); bind('#uBio', 'bio');
    view.querySelectorAll('[data-ucol]').forEach(b => b.onclick = () => { u.colors = U_COLORS[+b.dataset.ucol]; save(); const y = window.scrollY; renderMe(); window.scrollTo(0, y); });
    // 🔐 kullanıcı adı / e-posta: giriş ekranıyla aynı kurallar; başka hesapta varsa geri alınır
    const myAcc = (Store.accounts().find(a => a.active) || {}).id;
    const accSet = (sel, k, re, bad, taken) => $(sel).onchange = () => {
      const v = $(sel).value.trim();
      if (v === (u[k] || '')) return;
      if (!re.test(v)) { $(sel).value = u[k] || ''; return notify(bad, '⚠️'); }
      if (accFind(v, myAcc)) { $(sel).value = u[k] || ''; return notify(taken, '⚠️'); }
      u[k] = v; save(); notify('Kaydedildi', '✓');
    };
    accSet('#uLogin', 'login', AU_ID_RE, 'Kullanıcı adı 3-20 karakter olmalı (harf, rakam, _ .)', 'Bu kullanıcı adı alınmış');
    accSet('#uEmail', 'email', AU_MAIL_RE, 'Geçerli bir e-posta yaz', 'Bu e-postayla zaten bir hesap var');
    $('#uPwSave').onclick = () => {
      const n = $('#uPwNew').value;
      if (u.pass && pwHash($('#uPwOld').value) !== u.pass) return notify('Mevcut şifre yanlış', '⚠️');
      if (n.length < 6) return notify('Şifre en az 6 karakter olmalı', '⚠️');
      if (n !== $('#uPwNew2').value) return notify('Şifreler eşleşmiyor', '⚠️');
      u.pass = pwHash(n); save(); notify('Şifren kaydedildi', '🔑'); const y = window.scrollY; renderMe(); window.scrollTo(0, y);
    };
    // 🍆 Dick Size: tek seçim (aynısına dokununca kalkar)
    view.querySelectorAll('[data-udick]').forEach(b => b.onclick = () => {
      u.dick = u.dick === b.dataset.udick ? '' : b.dataset.udick;
      save(); drawPrev();
      view.querySelectorAll('[data-udick]').forEach(x => x.classList.toggle('on', x.dataset.udick === u.dick));
    });
    // 🌸 Tecrübe (kadın): tek seçim (aynısına dokununca kalkar)
    view.querySelectorAll('[data-uexp]').forEach(b => b.onclick = () => {
      u.exp = u.exp === b.dataset.uexp ? '' : b.dataset.uexp;
      save(); drawPrev();
      view.querySelectorAll('[data-uexp]').forEach(x => x.classList.toggle('on', x.dataset.uexp === u.exp));
    });
    // ♂/♀ Cinsiyet: kadınken Dick Size saklanır (u.dickM; hiçbir yerde etkisi olmaz), erkeğe dönünce geri gelir
    view.querySelectorAll('[data-ugen]').forEach(b => b.onclick = () => {
      const g = b.dataset.ugen;
      if ((u.gender || '♂') === g) return;
      if (['♀', '⚧♂'].includes(g)) { u.dickM = u.dick || u.dickM || ''; u.dick = ''; } else { u.dick = u.dickM || u.dick || ''; delete u.dickM; }
      u.gender = g; save(); notify('Kaydedildi', '✓');
      const y = window.scrollY; renderMe(); window.scrollTo(0, y);
    });
    // ⏱️ Dayanıklılık: tek seçim (aynısına dokununca kalkar)
    view.querySelectorAll('[data-ustam]').forEach(b => b.onclick = () => {
      u.stamina = u.stamina === b.dataset.ustam ? '' : b.dataset.ustam;
      save(); drawPrev();
      view.querySelectorAll('[data-ustam]').forEach(x => x.classList.toggle('on', x.dataset.ustam === u.stamina));
    });
    $('#uPhoto').onchange = async e => {
      const f = e.target.files[0];
      if (!f) return;
      try { u.photo = await readPhoto(f, 320, true); save(); renderMe(); } catch (err) { notify('Fotoğraf okunamadı', '⚠️'); }
    };
    if ($('#uPhotoRm')) $('#uPhotoRm').onclick = () => { u.photo = ''; save(); renderMe(); };
    if ($('#uMoney')) $('#uMoney').onchange = () => { u.money = Math.max(0, parseInt($('#uMoney').value, 10) || 0); save(); renderMe(); };
    // 🧪 sandbox: düzenleme modunda tek dokunuşla para ekle (🏦 hareketlere de yazılır)
    if ($('#uMoneyAdd')) $('#uMoneyAdd').onclick = e => { const b = e.target.closest('[data-madd]'); if (!b) return; bankAdd(+b.dataset.madd, '🧪 Sandbox'); notify(`+${(+b.dataset.madd).toLocaleString('tr-TR')}₺ eklendi`, '💰'); const y = window.scrollY; renderMe(); window.scrollTo(0, y); };
    $('#accOut').onclick = logout;
    view.querySelectorAll('[data-acc]').forEach(b => b.onclick = () => switchAccount(b.dataset.acc));
    view.querySelectorAll('[data-accdel]').forEach(b => b.onclick = () => {
      const a = Store.accounts().find(x => x.id === b.dataset.accdel);
      if (!a || !confirm(`${a.user.name || 'İsimsiz'} hesabı ve sohbetleri silinsin mi?${a.active ? ' (Şu an açık olan hesap; ' + (Store.accounts().length > 1 ? 'diğer hesaba geçilir)' : 'yeni hesap oluşturulur)') : ''}`)) return;
      Store.removeAccount(a.id);
      if (a.active) { location.replace('#/home'); location.reload(); } else renderMe();
    });

    sysCheck().then(ok => {
      const el = $('#sysStat');
      if (!el) return;
      el.className = 'sys-stat ' + (ok ? 'ok' : 'off');
      el.textContent = ok ? '✅ Yerel sunucu bağlı: kayıtlar js/data/system.js dosyasına gider.' : '⚪ Yerel sunucu yok (bu ayar burada çalışmaz). yerel-duzenleme.bat ile aç.';
      $('#sysNow').disabled = !ok;
      $('#sysPull').disabled = !ok;
    });
    $('#sysOn').onchange = e => {
      const c = sysCfg(); c.on = e.target.checked; sysCfg(c);
      if (c.on) sysPush(true).catch(() => notify('Sistem kaydı yapılamadı', '⚠️'));
    };
    view.querySelectorAll('[data-systype]').forEach(cb => cb.onchange = () => { const c = sysCfg(); c.types[cb.dataset.systype] = cb.checked; sysCfg(c); });
    $('#clickOn').onchange = e => { clickOn(e.target.checked); if (e.target.checked) blink(); };
    $('#musicOn').onchange = e => { musicOn(e.target.checked); if (MU && !e.target.checked && MU.playing()) MU.stop(); syncMusic(true); };
    $('#sfxOn').onchange = e => { sfxOn(e.target.checked); if (e.target.checked) sfx('match'); };
    $('#sexSfxOn').onchange = e => { sexSfxOn(e.target.checked); if (e.target.checked) sfx('cum'); };
    view.querySelectorAll('[data-sfxtry]').forEach(b => b.onclick = () => sfx(b.dataset.sfxtry, { ...JSON.parse(b.dataset.sfxopt || '{}'), force: true }));
    $('#modeMuOn').onchange = e => modeMusicOn(e.target.checked);
    $('#lockBtn').onclick = () => lockSheet(() => { const b = $('#lockBtn'); if (b) b.textContent = `🔒 Uygulama kilidi${lockCfg() ? ' · açık' : ''}`; });
    $('#bossBtn').onclick = () => bossKey();
    $('#liaOn').onchange = e => liaOn(e.target.checked);
    // ✏️ düzenleme modu açılınca ⇄ sırayla tüm sohbetlerde yeniden açık başlar
    $('#editOn').onchange = e => { editOn(e.target.checked); if (e.target.checked) { S().turns = {}; save(); } const y = window.scrollY; renderMe(); window.scrollTo(0, y); };
    if ($('#realOn')) $('#realOn').onchange = e => realOn(e.target.checked);
    if ($('#simpleOn')) $('#simpleOn').onchange = e => simpleOn(e.target.checked);
    // 🌐 dil değişince sayfa yeniden yüklenir (çevrilmiş metinler geri dönsün)
    $('#langPick').onclick = e => { const b = e.target.closest('[data-lang-set]'); if (!b || b.dataset.langSet === Stories.I18n.lang()) return; Stories.I18n.lang(b.dataset.langSet); location.reload(); };
    $('#themePick').onclick = e => { const b = e.target.closest('[data-theme-set]'); if (!b) return; themePref(b.dataset.themeSet); applyTheme(); $('#themePick').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); };
    $('#homeThemePick').onclick = e => { const b = e.target.closest('[data-home-theme]'); if (!b) return; homeThemePref(b.dataset.homeTheme); applySkin(''); $('#homeThemePick').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
      // 🎌 Anime teması kendi menü müziğini getirir (music.js f:anime); başka temaya geçince menü müziği hâlâ oysa varsayılana döner
      if (MU) { const bg = MU.background(); if (b.dataset.homeTheme === 'anime') MU.background('f:anime', true); else if (bg.id === 'f:anime') MU.background('f:paperbacks'); syncMusic(true); } };
    $('#sysCats').onclick = () => catSheet();
    $('#sysPull').onclick = () => sysPull().then(r => { if (!r) notify('Yerel sunucu yok: yerel-duzenleme.bat ile aç', '⚠️'); }, () => notify('Sistem dosyası okunamadı', '⚠️'));
    $('#moAllOut').onclick = exportAllMonia;
    $('#moAllIn').onclick = importScenarios;
    $('#moDedupe').onclick = () => { const n = dedupeMonia(); save(); notify(n ? `${n} kopya silindi` : 'Kopya bulunamadı', '🧹'); };
    $('#sysNow').onclick = () => sysPush(true).then(ok => { if (!ok) notify('Yerel sunucu yok: yerel-duzenleme.bat ile aç', '⚠️'); }, () => notify('Sistem kaydı yapılamadı', '⚠️'));
    $('#kwBtn').onclick = () => keywordSheet({ onChange:() => { const y = window.scrollY; renderMe(); window.scrollTo(0, y); } });
    $('[data-act=backup]').onclick = () => {
      const blob = new Blob([JSON.stringify({ format: 'amor-stories-backup', version: 1, state: S() })], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `amor-stories-yedek-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    };
    $('[data-act=restore]').onclick = () => $('#restoreIn').click();
    $('[data-act=charimport]').onclick = () => importSheet();
    $('#restoreIn').onchange = async e => {
      const f = e.target.files[0];
      if (!f) return;
      try {
        const data = JSON.parse(await f.text());
        if (!data || data.format !== 'amor-stories-backup' || !data.state) throw new Error('format');
        if (!confirm('Yedek yüklensin mi? Bu cihazdaki karakterlerin ve sohbetlerin yedektekilerle değiştirilir.')) return;
        if (!Store.replace(data.state)) notify('Depolama dolu, yedek tam yüklenemedi', '⚠️');
        else notify('Yedek yüklendi', '📂');
        location.hash = '#/home';
        render();
      } catch (err) {
        notify('Bu dosya bir Carmen yedeği değil', '⚠️');
      }
    };
    $('#resetAll').onclick = () => {
      if (!confirm('Tüm karakterler ve sohbetler silinsin mi? Bu geri alınamaz.')) return;
      Store.reset();
      ui.create = null;
      location.hash = '#/home';
      render();
    };
    const fr = $('#factoryReset');
    if (fr) fr.onclick = async () => {
      if (!confirm('Uygulama ilk açılış haline dönsün mü? Tüm hesaplar, karakterler, sohbetler ve ayarlar silinir. Bu geri alınamaz.')) return;
      clearTimeout(saveT); saveT = 0;
      Store.save = () => true;
      try { Object.keys(localStorage).filter(k => k.startsWith('amor-stories')).forEach(k => localStorage.removeItem(k)); } catch (e) {}
      try { sessionStorage.clear(); } catch (e) {}
      try { if (window.caches) await Promise.all((await caches.keys()).map(k => caches.delete(k))); } catch (e) {}
      try { if (navigator.serviceWorker) await Promise.all((await navigator.serviceWorker.getRegistrations()).map(r => r.unregister())); } catch (e) {}
      location.replace(location.pathname);
    };
  }

