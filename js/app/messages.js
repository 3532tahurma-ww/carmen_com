  /* ---------- Mesajlar ---------- */
  // Geniş ekranda (≥1024px) mesaj listesi ve sohbet yan yana
  const wideMQ = window.matchMedia('(min-width: 1024px)');
  const wide = () => wideMQ.matches;

  // Karakter başına tek satır (son kaldığın sohbetin adı ve son mesajı) + her grup ayrı satır
  function msgRowsHtml(activeKey) {
    const rows = [
      ...chars().filter(c => mainThread(c)).map(c => ({ key: c.id, act: activity(mainThread(c)), html: a => msgRow(c, a) })),
      // 💍 kocasıyla sohbeti Mesajlar'da yok: sadece 👤 profil → 👭 İlişkileri
      ...groups().filter(t => !t.husb).map(t => ({ key: t.id, act: activity(t), html: a => groupRow(t, a) }))
    ];
    const pins = pinned();
    rows.sort((a, b) => {
      const pa = pins.indexOf(a.key), pb = pins.indexOf(b.key);
      if (pa !== -1 || pb !== -1) return (pa === -1 ? 99 : pa) - (pb === -1 ? 99 : pb);
      return b.act - a.act;
    });
    return rows.length ? rows.map((r, i) => r.html(r.key === activeKey).replace('class="msg-row', `style="--i:${Math.min(i, 12)}" class="msg-row`)).join('')
      : '<div class="empty"><span class="big">💌</span>Henüz sohbet yok.<br>Yukarıdan bir karaktere dokun ya da 👥 grup kur!</div>';
  }

  function groupRow(t, active) {
    const last = lastOf(t);
    const ms = membersOf(t);
    const who = !last ? '' : last.from === 'me' ? 'Sen: ' : last.from === 'sys' ? '📝 ' : `${(byId(last.who) || GHOST).name}: `;
    return `
      <button class="msg-row ${active ? 'active' : ''} ${isPinned(t.id) ? 'pinned' : ''}" data-gid="${t.id}"${t.scenario ? ' data-sc="1"' : ''}>
        ${groupAvatar(t, 62)}
        <div class="info">
          <div class="top"><span class="name">${esc(t.title)}</span><span class="time">${isPinned(t.id) ? '<span class="pin">📌</span>' : ''}${fmtTime(activity(t))}</span></div>
          <div class="last-chat">👥 <b>${esc(ms.map(m => m.name).join(', '))}</b></div>
          <div class="bottom">
            <div class="last">${last ? esc(who + preview(last)) : 'Henüz mesaj yok'}</div>
          </div>
        </div>
      </button>`;
  }

  function msgRow(c, active) {
    const t = mainThread(c);
    const last = lastOf(t);
    const n = threadsOf(c).filter(x => !skinOf(x)).length;
    const who = !last ? '' : last.from === 'me' ? 'Sen: ' : last.from === 'sys' ? '📝 ' : '';
    return `
      <button class="msg-row ${active ? 'active' : ''} ${isPinned(c.id) ? 'pinned' : ''}" data-id="${c.id}" data-src="${charSrc(c)}"${threadsOf(c).some(x => x.scenario) ? ' data-sc="1"' : ''}${threadsOf(c).some(isEsc) ? ' data-esc="1"' : ''}>
        ${avatar(c, 62)}
        <div class="info">
          <div class="top"><span class="name">${esc(c.name)}</span><span class="time">${isPinned(c.id) ? '<span class="pin">📌</span>' : ''}${fmtTime(activity(t))}</span></div>
          <div class="last-chat">💬 <b>${esc(t.title)}</b></div>
          <div class="bottom">
            <div class="last">${last ? esc(who + preview(last)) : 'Henüz mesaj yok'}</div>
            ${isEsc(t) ? '<span class="chip lv">🌹 esc</span>' : ''}
            ${n > 1 ? `<span class="chip lv">🗂️ ${n}</span>` : ''}
          </div>
        </div>
      </button>`;
  }

  /* ---------- Sabitleme (karakter ya da grup, en fazla 4) ---------- */
  const MAX_PINS = 4;
  // Önceki sürümde sohbet id'si saklanıyordu; karakter id'sine çevrilir (gruplar kendi id'siyle kalır)
  const pinned = () => (S().pinned = [...new Set((S().pinned || []).map(id => (threadById(id) || {}).charId || id))]
    .filter(id => byId(id) || (threadById(id) || {}).group));
  const isPinned = id => pinned().includes(id);

  function togglePin(id) {
    const pins = pinned();
    if (pins.includes(id)) {
      S().pinned = pins.filter(x => x !== id);
      notify('Sabitleme kaldırıldı', '📌');
    } else {
      if (pins.length >= MAX_PINS) { notify(`En fazla ${MAX_PINS} sohbet sabitlenebilir`, '📌'); return; }
      pins.push(id);
      notify('En üste sabitlendi', '📌');
    }
    save();
    refreshList();
  }

  function deleteThread(t) {
    if (!confirm(`“${t.title}” sohbeti ve tüm mesajları silinsin mi?`)) return false;
    S().threads = threads().filter(x => x.id !== t.id);
    delete S().chats[t.id];
    delete S().side[t.id];
    delete S().turns[t.id];
    save();
    return true;
  }

  function renameThread(t, done) {
    askTitle(t.title, 'Sohbetin adı', v => { t.title = v; save(); done(); });
  }

  // Aynı başlangıçtan farklı bir son yazmak için sohbetin kopyası
  function duplicateThread(t) {
    const c = byId(t.charId);
    const copy = newThread(c, `${t.title} (kopya)`);
    copy.created = t.created;
    S().chats[copy.id] = JSON.parse(JSON.stringify(msgsOf(t)));
    if (S().side[t.id]) S().side[copy.id] = S().side[t.id];
    if (S().turns[t.id] === false) S().turns[copy.id] = false;
    save();
    return copy;
  }

  // ➕ yeni sohbet: ad + mod (💬 Normal / 🪜 Kademeli Eğlence)
  function createThread(c) {
    let kd = false;
    const sh = sheet(`
      <div class="sheet-grip"></div>
      <h3>${esc(c.name)} ile yeni sohbet</h3>
      <form id="titleForm" autocomplete="off">
        <div class="field" style="margin-top:0"><input id="titleIn" maxlength="40" value="${esc(`Sohbet ${threadsOf(c).length + 1}`)}" placeholder="ör. 1. Bölüm: Yanlış numara"></div>
        <div class="kd-mode"><small>Mod</small><button type="button" class="on" data-kdm="0">💬 Normal</button><button type="button" data-kdm="1">🪜 Kademeli</button></div>
        <p class="kd-mode-tip" hidden>5 kademe: o kademeden bir olay yapıp boşalınca sonrakine geçilir; üst kademedeki bir şeyi isteyince yapmaz.</p>
        <button class="btn primary block" type="submit">Kaydet</button>
      </form>`, 'light');
    const input = sh.el.querySelector('#titleIn');
    setTimeout(() => { input.focus(); input.select(); }, 250);
    sh.el.querySelectorAll('[data-kdm]').forEach(b => b.onclick = () => {
      kd = b.dataset.kdm === '1';
      sh.el.querySelectorAll('[data-kdm]').forEach(x => x.classList.toggle('on', x === b));
      sh.el.querySelector('.kd-mode-tip').hidden = !kd;
    });
    sh.el.querySelector('#titleForm').onsubmit = e => {
      e.preventDefault();
      const v = input.value.trim();
      if (!v) return;
      sh.close();
      const t = newThread(c, v);
      if (kd) {
        t.kd = { lvl: 1, done: [] };
        msgsOf(t).push({ id: Store.uid(), from: 'sys', text: `🪜 Kademeli Eğlence: ${KD[0].ic} 1. kademe (${KD[0].name}) ile başlıyorsunuz. Bu kademeden bir olay yapıp boşalınca sonraki kademe açılır.`, ts: Date.now() });
        save();
      }
      location.hash = `#/chat/${t.id}`;
    };
  }

  function groupActions(t) {
    const sh = sheet(`
      <div class="sheet-grip"></div>
      <div class="row-act-head">${groupAvatar(t, 44)}<b>${esc(t.title)}</b></div>
      <button class="act" data-act="pin">📌 ${isPinned(t.id) ? 'Sabitlemeyi kaldır' : `En üste sabitle <small>(${pinned().length}/${MAX_PINS})</small>`}</button>
      <button class="act" data-act="edit">👥 Grubu düzenle</button>
      <button class="act danger" data-act="delete">🗑️ Grubu sil</button>`, 'light');
    sh.el.onclick = e => {
      const b = e.target.closest('[data-act]');
      if (!b) return;
      sh.close();
      const a = b.dataset.act;
      if (a === 'pin') togglePin(t.id);
      if (a === 'edit') groupSheet(t);
      if (a === 'delete' && deleteThread(t)) render();
    };
  }

  // Basılı tutunca / sağ tıklayınca açılan işlemler
  function rowActions(id) {
    const g = threadById(id);
    if (g && g.group) return groupActions(g);
    const c = byId(id);
    const sh = sheet(`
      <div class="sheet-grip"></div>
      <div class="row-act-head">${avatar(c, 44)}<b>${esc(c.name)}</b></div>
      <button class="act" data-act="pin">📌 ${isPinned(id) ? 'Sabitlemeyi kaldır' : `En üste sabitle <small>(${pinned().length}/${MAX_PINS})</small>`}</button>
      <button class="act" data-act="chats">🗂️ Sohbetleri düzenle <small>(${threadsOf(c).length})</small></button>
      <button class="act" data-act="new">➕ Yeni sohbet</button>
      <button class="act" data-act="profile">👤 Profili gör</button>`, 'light');
    sh.el.onclick = e => {
      const b = e.target.closest('[data-act]');
      if (!b) return;
      sh.close();
      const a = b.dataset.act;
      if (a === 'pin') togglePin(id);
      if (a === 'new') createThread(c);
      if (a === 'chats' || a === 'profile') { ui.profileTab = a === 'chats' ? 'chats' : 'profile'; location.hash = `#/p/${c.id}`; }
    };
  }

  // 💬 Mesaj listesi: arama + süzgeç (Tümü / Sabitli / Gruplar / Senaryo); süzme sayfayı yeniden çizmez
  const MSG_FILTERS = [['all', 'Tümü'], ['pin', '📌 Sabitli'], ['group', '👥 Gruplar'], ['sc', '🎬 Senaryo'], ['esc', '🌹 Esc']];
  // 🌐 Kaynak süzgeci: karakterin geldiği site (c.src; eski kayıtlar bayraklardan tahmin edilir), sadece listede olanlar gösterilir
  const MSG_SRC = [['cm', '🌹', 'Carmen.com'], ['gt', '🦇', 'Gothic'], ['ms', '🍓', 'Meisove'], ['tn', '💘', 'Eşleş'], ['fn', '🫦', 'Fans'], ['pt', '🎉', 'Party'],
    ['job', '💼', 'Jobs'], ['sc', '🎓', 'School'], ['sy', '🏨', 'Stay'], ['shop', '🛍️', 'Shop'], ['kl', '🩺', 'Klinik'], ['gi', '✨', 'Impact'], ['ga', '🎰', 'Gasino'], ['own', '✍️', 'Kendi']];
  const charSrc = c => c.src || (c.goth ? 'gt' : c.meisove ? 'ms' : c.klDoc ? 'kl' : /^genshin:/.test(c.set || '') ? 'gi' : c.cmRid ? 'cm' : 'own');
  const srcChips = () => {
    const have = new Set(chars().filter(c => mainThread(c)).map(charSrc)), s = ui.msgSrc || '';
    const list = MSG_SRC.filter(([k]) => have.has(k));
    return list.length > 1 ? `<div class="msg-filters msg-src" style="margin-top:6px">${list.map(([k, ic, l]) => `<button type="button" data-msrc="${k}" class="${s === k ? 'on' : ''}">${ic} <span>${l}</span></button>`).join('')}</div>` : '';
  };
  /* Sayfa başı (başlık kartı): fotoğraf + renkli perde + başlık + sayı çipleri. Chat / Monia / Oluştur ana sayfadaki kartın
   * fotoğrafını, diğer paneller resim havuzundan kendine sabit bir fotoğrafı kullanır. opts: { back, pic } */
  function pageHero(k, icon, title, chips, extra = '', opts = {}) {
    const i = { chat: 0, monia: 1, create: 2 }[k], pool = homePool();
    const pic = opts.pic || (i != null && (ui.homePics || [])[i]) || (pool.length ? pool[+sysHash(k) % pool.length] : '');
    return `<div class="pg-hero pg-${k}">
      ${pic ? `<img src="${esc(pic)}" alt="" onerror="this.remove()">` : ''}<span class="pg-shade"></span>
      <a class="icon-btn pg-back" href="${esc(opts.back || '#/home')}" aria-label="Geri">${ICON.arrowLeft}</a>${k.startsWith('kitap') ? '' : ctxHelp('icon-btn pg-ctx')}
      <div class="pg-txt">${icon ? `<span class="pg-ic">${icon}</span>` : ''}<b>${title}</b>
        <div class="pg-chips">${chips.filter(Boolean).map(c => `<span>${c}</span>`).join('')}</div></div>
      ${extra}</div>`;
  }
  // 💬 karakter şeridi: dokununca son sohbetine gider (sohbeti yoksa yenisi açılır)
  const charStrip = () => chars().length ? `<div class="ch-strip">
      ${editOn() ? '<a class="ch-ava ch-new" href="#/create"><span>＋</span><small>Yeni</small></a>' : ''}
      ${chars().filter(c => mainThread(c) || !currentThread(c)).sort((a, b) => (mainThread(b) ? activity(mainThread(b)) : b.created || 0) - (mainThread(a) ? activity(mainThread(a)) : a.created || 0))
        .map((c, i) => `<button type="button" class="ch-ava${mainThread(c) ? ' has' : ''}" data-cav="${c.id}" style="--i:${i}">${avatar(c, 56)}<small>${esc(c.name.split(' ')[0])}</small></button>`).join('')}
    </div>` : '';
  function messagesPanel(activeKey) {
    const f = ui.msgFilter || 'all';
    return `<div class="msg-panel">
      ${pageHero('chat', '💬', 'Chat', [`${threads().filter(t => !t.husb && !skinOf(t)).length} sohbet`, `${chars().length} karakter`, groups().some(t => !t.husb) ? `${groups().filter(t => !t.husb).length} grup` : ''],
        '<button class="btn primary sm pg-act" id="newGroup" type="button">👥 Yeni grup</button>')}
      ${charStrip()}
      <div class="page-pad">
        <label class="mo-search msg-search"><span>🔍</span><input type="search" id="msgSearch" placeholder="Kişi, sohbet ya da mesaj ara…" value="${esc(ui.msgQuery || '')}"></label>
        <div class="msg-filters">${MSG_FILTERS.map(([k, l]) => `<button type="button" data-mf="${k}" class="${f === k ? 'on' : ''}">${l}</button>`).join('')}</div>${srcChips()}</div>
      ${!S().user.name ? '<a class="notice" href="#/me" style="display:block">Adını yazarsan sohbetlerde senin adın görünür ✨</a>' : ''}
      ${(() => { const nl = fnNewList(); return nl.length ? `<a class="notice" href="#/fans/${esc(nl[0].c.id)}" style="display:block">🫦 Yeni gönderi: ${nl.slice(0, 3).map(x => `${esc(x.c.name.split(' ')[0])} (${x.n})`).join(', ')}${nl.length > 3 ? ` +${nl.length - 3}` : ''} · CarmenFans ›</a>` : ''; })()}
      <div class="pin-hint">📌 Sabitlemek için basılı tut · sohbetleri karakterin profilinden düzenle · ${pinned().length}/${MAX_PINS}</div>
      <div class="list" id="msgRows">${msgRowsHtml(activeKey)}</div>
      <div class="empty msg-none" id="msgNone" hidden><span class="big">🔍</span>Eşleşen sohbet yok</div></div>`;
  }
  function filterRows(root) {
    const q = (ui.msgQuery || '').toLocaleLowerCase('tr').trim(), f = ui.msgFilter || 'all', s = root.querySelector(`[data-msrc="${ui.msgSrc || ''}"]`) ? ui.msgSrc : '';
    let n = 0;
    root.querySelectorAll('.msg-row').forEach(r => {
      const kind = (f === 'all' || (f === 'pin' && r.classList.contains('pinned')) || (f === 'group' && r.dataset.gid) || (f === 'sc' && r.dataset.sc) || (f === 'esc' && r.dataset.esc))
        && (!s || r.dataset.src === s);
      const hit = kind && (!q || r.textContent.toLocaleLowerCase('tr').includes(q));
      r.hidden = !hit;
      if (hit) n++;
    });
    const none = root.querySelector('#msgNone');
    if (none) none.hidden = !!n || !root.querySelector('.msg-row');
  }

  function bindRows(root) {
    const ng = root.querySelector('#newGroup');
    if (ng) ng.onclick = () => groupSheet();
    root.querySelectorAll('[data-cav]').forEach(b => b.onclick = () => { const c = byId(b.dataset.cav), mt = mainThread(c); if (mt) location.hash = `#/chat/${mt.id}`; else openChat(c); });
    const ms = root.querySelector('#msgSearch');
    if (ms) ms.oninput = () => { ui.msgQuery = ms.value; filterRows(root); };
    root.querySelectorAll('[data-mf]').forEach(b => b.onclick = () => {
      ui.msgFilter = b.dataset.mf;
      root.querySelectorAll('[data-mf]').forEach(x => x.classList.toggle('on', x === b));
      filterRows(root);
    });
    // kaynak çipine tekrar dokununca süzgeç kalkar
    root.querySelectorAll('[data-msrc]').forEach(b => b.onclick = () => {
      ui.msgSrc = ui.msgSrc === b.dataset.msrc ? '' : b.dataset.msrc;
      root.querySelectorAll('[data-msrc]').forEach(x => x.classList.toggle('on', x.dataset.msrc === ui.msgSrc));
      filterRows(root);
    });
    filterRows(root);
    root.querySelectorAll('.msg-row').forEach(r => {
      const key = r.dataset.gid || r.dataset.id;
      let timer = null, long = false;
      const cancel = () => clearTimeout(timer);
      r.onpointerdown = () => { long = false; timer = setTimeout(() => { long = true; rowActions(key); }, 500); };
      r.onpointerup = cancel;
      r.onpointerleave = cancel;
      r.onpointercancel = cancel;
      r.oncontextmenu = e => { e.preventDefault(); cancel(); long = true; rowActions(key); };
      r.onclick = () => {
        if (long) { long = false; return; }
        const mt = !r.dataset.gid && mainThread(byId(key));
        if (r.dataset.gid) location.hash = `#/chat/${key}`; else if (mt) location.hash = `#/chat/${mt.id}`; else openChat(byId(key));
      };
    });
  }

  // Listede seçili satır: açık sohbetin karakteri ya da grubu
  const activeKey = () => { const t = ui.route.name === 'chat' && threadById(ui.route.id); return t ? (t.group ? t.id : t.charId) : null; };

  function refreshList() {
    const rows = $('#msgRows');
    if (!rows) return;
    rows.innerHTML = msgRowsHtml(activeKey());
    bindRows(rows.parentElement);
    const hint = $('.pin-hint');
    if (hint) hint.textContent = `📌 Sabitlemek için basılı tut · sohbetleri karakterin profilinden düzenle · ${pinned().length}/${MAX_PINS}`;
  }

  function renderMessages() {
    if (wide()) {
      view.innerHTML = `<div class="split"><aside class="split-list">${messagesPanel(null)}</aside>
        <section class="split-empty"><span>💌</span><b>Bir sohbet seç</b><small>Soldaki listeden birine tıkla ya da ana sayfadan bir karakterle yazmaya başla.</small></section></div>`;
      bindRows($('.split-list'));
      return;
    }
    view.innerHTML = messagesPanel(null);
    bindRows(view);
  }

  /* ---------- Profil ---------- */
  function renderProfile(c) {
    // 🖼️ portre modu: kapak ve albüm figür portreleri (figAl: büyütmede gösterilen liste)
    const fm = figUse(c), figAl = () => figAlbum(c).map(a => figShot(c, { ...a, size: figPx(Math.min(720, window.innerWidth || 420)) }));
    const cover = fm ? figCover(c) : c.album[0] || c.photo;
    const list = threadsOf(c);
    const kwN = keywords().filter(k => k.charId === c.id).length;
    const tabs = [['profile', 'Profil'], ['sum', '🌟 Özet'], ['wear', '👗 Giyim'], ['diary', '📔 Günlük'], ['chats', `Sohbetler (${list.length})`], ['rel', `👭 İlişkileri (${duoOf(c).length + (husbThreadOf(c) ? 1 : 0)})`], ['fam', `🌳 Aile (${famOf(c).length + (c.kids || []).length})`], ['mem', '🧠 Hafıza'], ['keys', `Kelimeler${kwN ? ` (${kwN})` : ''}`], ['album', 'Albüm']].filter(([k]) => editOn() || !['diary', 'mem', 'keys'].includes(k));
    if (!tabs.some(([k]) => k === ui.profileTab)) ui.profileTab = 'profile';
    const cur = list[0];

    view.innerHTML = `<div class="profile">
      <div class="cover" style="background:${grad(c)}">
        ${cover ? `<img class="cover-bg" src="${esc(cover)}" alt="" aria-hidden="true"><img class="cover-fg" src="${esc(cover)}" alt="" data-zoom="0">` : ''}
      </div>
      <a class="round-btn left" href="#/home" aria-label="Geri">${ICON.back}</a>
      ${ctxHelp('round-btn ctx-r')}
      <a class="round-btn right" href="#/create/${c.id}" aria-label="Düzenle">${ICON.edit}</a>

      <div class="pcard">
        ${avatar(c, 96)}
        <div class="pname">${esc(c.name)}</div>
        <div class="pbio">${esc(c.bio || '')}</div>
        <div class="chips">
          ${infoChips(c)}
          ${c.traits[0] ? `<span class="chip arch">💫 ${esc(c.traits[0])}</span>` : ''}
          ${(c.tags || []).map(t => `<button type="button" class="chip utag" data-tag="${esc(t)}" title="Kaldırmak için dokun">🏷️ ${esc(t)}</button>`).join('')}
          <button type="button" class="chip tag-add" id="tagAdd">+ etiket</button>
        </div>
        <div class="p-acts"><button type="button" class="chip" id="pClone">🧬 Klonla</button><button type="button" class="chip" id="pShare">📤 Paylaş</button></div>
        <div class="stats">
          <div><b>${list.length}</b><span>Sohbet</span></div>
          <div><b>${msgCount(c)}</b><span>Mesaj</span></div>
          <div><b>${c.album.length}</b><span>Fotoğraf</span></div>
        </div>
      </div>

      <div class="sheet-body">
        <div class="tabs dark">
          ${tabs.map(([k, t]) => `<button data-t="${k}" class="${ui.profileTab === k ? 'active' : ''}">${t}</button>`).join('')}
        </div>
        <div id="ptab">${profileTab(c)}</div>
      </div>

      <div class="cta-bar">
        <button class="follow" id="newChat" aria-label="Yeni sohbet">➕</button>
        <button class="btn primary" id="goChat">💬 ${cur ? `${esc(cur.title)} · devam et` : 'mesaj yaz'}</button>
      </div></div>`;

    const bindTab = () => {
      $('#ptab').querySelectorAll('[data-thread]').forEach(r => r.onclick = () => { location.hash = `#/chat/${r.dataset.thread}`; });
      const nb = $('#ptab').querySelector('#newChat2');
      if (nb) nb.onclick = () => createThread(c);
      // 👗 giydir
      const redrawWear = () => { if (ui.profileTab === 'wear') { $('#ptab').innerHTML = profileTab(c); bindTab(); } };
      $('#ptab').querySelectorAll('[data-dress]').forEach(b => b.onclick = () => {
        if (b.dataset.dress === 'rnd') { if (!(c.wardrobe || []).length) randWear(c); else c.outfit = randOutfit(c); save(); return redrawWear(); }
        dressSheet(c, redrawWear);
      });
      const ng = $('#ptab').querySelector('#newGroup2');
      if (ng) ng.onclick = () => groupSheet(null, c.id);
      const kb = $('#ptab').querySelector('#kwEdit');
      if (kb) kb.onclick = () => keywordSheet({ chars: [c.id], onChange: () => { ui.profileTab = 'keys'; refresh(); } });
      // Sohbet düzenleme: ad değiştir, kopyala, sil (sekme yerinde yenilenir)
      const redraw = () => { ui.profileTab = 'chats'; refresh(); };
      $('#ptab').querySelectorAll('[data-tact]').forEach(b => b.onclick = () => {
        const t = threadById(b.dataset.tid);
        const a = b.dataset.tact;
        if (a === 'rename') renameThread(t, redraw);
        if (a === 'copy') { duplicateThread(t); notify('Sohbetin kopyası oluşturuldu', '📄'); redraw(); }
        if (a === 'delete' && deleteThread(t)) redraw();
      });
    };
    view.querySelectorAll('[data-t]').forEach(b => b.onclick = () => {
      ui.profileTab = b.dataset.t;
      view.querySelectorAll('[data-t]').forEach(x => x.classList.toggle('active', x === b));
      $('#ptab').innerHTML = profileTab(c);
      bindTab();
    });
    bindTab();
    $('#newChat').onclick = () => createThread(c);
    $('#goChat').onclick = () => openChat(c);
    $('#pClone').onclick = () => cloneSheet(c);
    $('#pShare').onclick = () => shareChar(c);
    // Albümden profil fotoğrafı seç
    $('#ptab').addEventListener('click', e => {
      const fb = e.target.closest('[data-fpp]');
      if (fb) {
        const a = figAlbum(c)[+fb.dataset.fpp]; let m = {}; try { m = JSON.parse(figLS('amor-stories:figpose') || '{}'); } catch (er) { }
        m[c.id] = { ...(m[c.id] || {}), pose: a.pose, scene: a.scene, frame: (m[c.id] || {}).frame || 'head' }; figLS('amor-stories:figpose', m);
        notify('Profil fotoğrafı değişti', '👤'); ui.profileTab = 'album'; refresh(); return;
      }
      const b = e.target.closest('[data-pp]');
      if (!b) return;
      c.photo = c.album[+b.dataset.pp];
      save();
      notify('Profil fotoğrafı değişti', '👤');
      ui.profileTab = 'album';
      refresh();
    });

    // 🏷️ Etiketler: "+ etiket" yazarak ekler, etikete dokununca kaldırır
    function refresh() { const y = window.scrollY; renderProfile(c); window.scrollTo(0, y); }
    $('#tagAdd').onclick = () => {
      const btn = $('#tagAdd');
      const inp = document.createElement('input');
      inp.className = 'tag-in';
      inp.maxLength = 24;
      inp.placeholder = 'etiket yaz, Enter';
      btn.replaceWith(inp);
      inp.focus();
      const add = () => {
        const v = inp.value.trim().replace(/^#/, '');
        c.tags = c.tags || [];
        if (v && !c.tags.some(t => lower(t) === lower(v))) { c.tags.push(v); save(); }
        refresh();
      };
      inp.onkeydown = e => {
        if (e.key === 'Enter') { e.preventDefault(); add(); }
        if (e.key === 'Escape') refresh();
      };
      inp.onblur = () => { if (inp.value.trim()) add(); else refresh(); };
    };
    view.querySelectorAll('[data-tag]').forEach(b => b.onclick = () => {
      if (!confirm(`“${b.dataset.tag}” etiketi kaldırılsın mı?`)) return;
      c.tags = (c.tags || []).filter(t => t !== b.dataset.tag);
      save();
      refresh();
    });
    $('.profile', view).addEventListener('click', e => {
      const z = e.target.closest('[data-zoom]');
      if (z) lightbox(fm ? (z.classList.contains('cover-fg') ? [cover] : figAl()) : c.album.length ? c.album : [c.photo], +z.dataset.zoom);
      if (e.target.closest('#delChar')) removeChar(c);
      // 🧠 Hafıza: satırı sil
      const md = e.target.closest('[data-memdel]');
      if (md) { memDel(c, md.dataset.memdel); ui.profileTab = 'mem'; refresh(); return; }
      // 👭 tanıdıklar: ✕ ayır · 👯 ikisiyle grup · ➕ tanıştır (karakter seç)
      const kr = e.target.closest('[data-knrm]'), kg = e.target.closest('[data-kngrp]'), kd = e.target.closest('[data-knduo]');
      if (kd && byId(kd.dataset.knduo)) { location.hash = `#/chat/${duoThread(c, byId(kd.dataset.knduo)).id}`; return; }
      // ⏱️ karakterin Dayanıklılık'ı (ikili sohbette Zevk hızı): sırayla bir sonraki kademe
      if (e.target.closest('[data-cstam]')) { const L = Stories.STAMINA_LEVELS || []; c.stamina = L[(L.indexOf(charStam(c)) + 1) % L.length]; save(); ui.profileTab = 'rel'; refresh(); return; }
      if (kr) { knowLink(c, byId(kr.dataset.knrm), false); save(); refresh(); return; }
      // 🌳 aile: ➕ oluştur · ✕ ayır · 🔗 var olanı bağla (rol seç, yaş uygun olmalı)
      const fa = e.target.closest('[data-famadd]'), fr = e.target.closest('[data-famrm]');
      if (fa) { const o = famMake(c, fa.dataset.famadd); notify(o ? `${o.name} aileye katıldı` : 'Bu rol için yaş uygun değil', '🌳'); ui.profileTab = 'fam'; refresh(); return; }
      if (fr) { famUnlink(c, byId(fr.dataset.famrm)); save(); ui.profileTab = 'fam'; refresh(); return; }
      if (e.target.closest('[data-famdin]')) { ui.famSeat = ui.famSeat === c.id ? '' : c.id; ui.profileTab = 'fam'; refresh(); return; }
      const fs = e.target.closest('[data-famseat]');
      if (fs) { ui.famSeat = ''; location.hash = `#/chat/${famDinner(c, fs.dataset.famseat).id}`; return; }
      if (e.target.closest('[data-famlink]')) {
        const opts = chars().filter(o => o.id !== c.id && !isKin(c, o));
        if (!opts.length) { notify('Bağlanacak karakter yok', '🌳'); return; }
        const sh = sheet(`<div class="sheet-grip"></div><h3>🔗 Akraba seç · ${esc(c.name.split(' ')[0])}</h3>
          <div class="g-pick">${opts.map(o => `<button type="button" data-fampick="${o.id}">${avatar(o, 52)}<b>${esc(o.name)}</b><small>${famAge(o)} yaş</small></button>`).join('')}</div>`, 'light');
        sh.el.onclick = ev => {
          const pk = ev.target.closest('[data-fampick]'), o = pk && byId(pk.dataset.fampick);
          if (!o) return;
          const d = famAge(o) - famAge(c), ok = { anne: d >= 16 && famCan(c, 'anne'), kardeş: Math.abs(d) <= 15, kızı: d <= -16 };
          sh.el.innerHTML = `<div class="sheet-grip"></div><h3>🔗 ${esc(o.name)} → ${esc(c.name.split(' ')[0])}</h3><p class="muted" style="margin:0 4px 8px">Akrabalığı seç (yaş farkı: ${d > 0 ? '+' : ''}${d})</p>
            ${Object.entries(ok).filter(([, v]) => v).map(([r]) => `<button class="act" data-famrole="${r}">${FAM_ROLE[r][0]} ${FAM_ROLE[r][1]}</button>`).join('') || '<p class="muted">Yaş farkına uyan bir akrabalık yok</p>'}`;
          sh.el.onclick = ev2 => { const rb = ev2.target.closest('[data-famrole]'); if (!rb) return; famAdd(c, o, rb.dataset.famrole); save(); sh.close(); ui.profileTab = 'fam'; refresh(); notify(`${o.name} · ${c.name.split(' ')[0]}: ${FAM_ROLE[rb.dataset.famrole][1].toLocaleLowerCase('tr')}`, '🌳'); };
        };
        return;
      }
      if (kg && byId(kg.dataset.kngrp)) { location.hash = `#/chat/${knowGroup(c, byId(kg.dataset.kngrp)).id}`; return; }
      if (e.target.closest('#knAdd')) {
        const opts = chars().filter(o => o.id !== c.id && !(c.knows || []).includes(o.id) && !isKin(c, o));
        if (!opts.length) { notify('Herkesi tanıyor', '👭'); return; }
        const sh = sheet(`<div class="sheet-grip"></div><h3>👭 ${esc(c.name.split(' ')[0])} kimi tanısın?</h3>
          <div class="g-pick">${opts.map(o => `<button type="button" data-knpick="${o.id}">${avatar(o, 52)}<b>${esc(o.name)}</b></button>`).join('')}</div>`, 'light');
        sh.el.querySelectorAll('[data-knpick]').forEach(b => b.onclick = () => { knowLink(c, byId(b.dataset.knpick)); save(); sh.close(); refresh(); });
        return;
      }
      const tg = e.target.closest('[data-sttog]');
      if (tg) {
        if (!editOn()) { notify('Değiştirmek için ✏️ düzenleme modunu aç', '🔒'); return; }
        c.fields = c.fields || {};
        const on = c.fields[tg.dataset.sttog] = !c.fields[tg.dataset.sttog];
        save();
        tg.classList.toggle('on', on);
        tg.querySelector('em').textContent = on ? 'Evet' : 'Hayır';
      }
    });
  }

  /* 📔 günlük: bu karakterle bütün sohbetlerde neler yaşandı (olaylar ve önemli anlar), günlere ayrılmış, en yenisi üstte */
  function diaryOf(c) {
    const all = allEvents(), low = s => String(s || '').toLocaleLowerCase('tr'), items = [];
    threadsOf(c).forEach(t => {
      const ms = S().chats[t.id] || [];
      if (ms[0]) items.push({ ts: ms[0].ts || t.created || 0, ic: '💬', tx: `"${t.title}" sohbeti başladı`, t });
      ms.forEach(m => {
        if (m.ev) {
          const e = all.find(x => x.id === m.ev), title = (m.evc || {}).title || (e || {}).title || 'Olay';
          const big = e && (low(e.title) === 'orgazm' || (e.tags || []).some(x => low(x) === 'boşalma'));
          items.push({ ts: m.ts, ic: (m.evc || {}).emojis || (e && e.emojis) || '📜', tx: title, big, t });
        }
        (m.oc && m.oc.changes || []).forEach(x => { if (low(x.label).endsWith('hamile') && low(x.to) === 'evet') items.push({ ts: m.ts, ic: '🤰', tx: 'Hamile kaldı', big: true, t }); });
        if (m.from === 'sys' && /👶|🤰/.test(m.text || '')) items.push({ ts: m.ts, ic: '🍼', tx: String(m.text).replace(/^\S+\s/, ''), big: true, t });
      });
    });
    // 👭 arkadaşıyla kendi arasında: olaylar (kim → kim), 📍 mekan, 🎬 sahne; bitiş ve orgazm önemli an
    // 💍 kocasıyla olanlar da (olaylar, mekan, 🤰 not)
    [...duoOf(c), husbThreadOf(c)].filter(Boolean).forEach(t => {
      const ms = S().chats[t.id] || [], o = byId(t.members.find(id => id !== c.id)), oN = o ? o.name.split(' ')[0] : '?';
      if (ms[0]) items.push({ ts: ms[0].ts || t.created || 0, ic: t.husb ? '💍' : '👭', tx: t.husb ? `Kocası ${oN} ile sohbeti` : `${oN} ile kendi aralarında konuşmaya başladılar`, t });
      ms.forEach(m => { if (t.husb && m.from === 'sys' && /^🤰/.test(m.text || '')) items.push({ ts: m.ts, ic: '🤰', tx: String(m.text).replace(/^🤰\s*/, ''), big: true, t }); });
      ms.forEach(m => {
        if (m.ev && m.evc && !/^⚡/.test(m.evc.title || '')) {
          const e = all.find(x => x.id === m.ev), big = !!e && (low(e.title) === 'orgazm' || low(catOfEv(e).label) === 'lesbian finish');
          items.push({ ts: m.ts, ic: m.evc.emojis || '📜', tx: `${m.evc.title}${m.evc.tg ? ' · ' + m.evc.tg.replace(/^\S+\s*/, '') : ''}`, big, t });
        } else if (m.from === 'sys' && (m.scene || /^🎬/.test(m.text || ''))) items.push({ ts: m.ts, ic: m.scene ? m.scene.icon || '📍' : '🎬', tx: m.scene ? `${oN} ile ${m.scene.name}` : String(m.text).replace(/^🎬\s*/, ''), t });
      });
    });
    items.sort((a, b) => b.ts - a.ts);
    if (!items.length) return '<div class="empty">Henüz birlikte bir şey yaşanmadı 🙈</div>';
    const days = [];
    items.slice(0, 400).forEach(x => { const d = new Date(x.ts).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }); const g = days[days.length - 1]; if (g && g.d === d) g.xs.push(x); else days.push({ d, xs: [x] }); });
    const n = items.filter(x => x.big).length;
    return `<p class="kw-help" style="margin-top:4px">📔 ${esc(c.name.split(' ')[0])} ile ${items.length} an${n ? ` · ${n} önemli an` : ''}${c.births ? ` · 👶 ${c.births} bebek` : ''}</p>
      <div class="diary">${days.map(g => `<div class="dy-day"><div class="dy-d">${esc(g.d)}</div>${g.xs.map(x => `<div class="dy-it${x.big ? ' big' : ''}" data-thread="${esc(x.t.id)}"><span class="dy-ic">${esc(x.ic)}</span><span class="dy-tx">${esc(x.tx)}</span><small>${new Date(x.ts).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}</small></div>`).join('')}</div>`).join('')}</div>`;
  }
  // 👗 profil: şu an üstündekiler (yuva yuva) ve genelde giydikleri; 👗 Giydir ile değiştirilir
  function wearTab(c) {
    const o = outfitOf(c), w = (c.wardrobe || []).map(clItem).filter(Boolean);
    return `<div class="wear-now">${CL.slots.map(s => { const x = clItem(o[s.id]); return `<button type="button" class="wn-slot${x ? ' on' : ''}${x && x.style === 'i' ? ' bold' : ''}" data-dress="1"><span class="wn-ic">${x ? x.emoji : s.icon}</span><small>${esc(s.label)}</small><b>${x ? esc(x.name) : '—'}</b></button>`; }).join('')}</div>
      <div class="row-btns" style="margin:10px 0"><button type="button" class="btn primary" data-dress="1">👗 Giydir</button><button type="button" class="btn ghost" data-dress="rnd">🎲 Kombin</button></div>
      <p class="kw-help">⭐ Genelde giydikleri (${w.length}): ${w.length ? w.map(x => `${x.emoji} ${esc(x.name)}`).join(' · ') : 'henüz yok, 👗 Giydir → ⭐ Gardırop'}</p>
      <p class="kw-help">Bot modunda karakter giydiklerine göre konuşur: "Gömleğimin üst düğmelerini açtım…", "Tangamı kenara çektim…"</p>`;
  }
  /* 🧠 profil → Hafıza (v1087): senin hakkında öğrendikleri (c.memory) + 📔 anılar defteri (c.anilar); her satır 🗑️ ile silinir (data-memdel) */
  const AN_SOZ_LAB = { gorus: '🌙 Bu gece görüşmek', yarin: '📅 Yarın için plan', yarinyer: '📍 Yeri onun seçmesi', memleket: '🌍 Memleketine gitmek', memleketgit: '🌙 Orada baş başa kalmak',
    gelecek: '🏡 Birlikte bir gelecek', gelecekev: '🐱 Evimiz', oyun: '🎲 Cesaretlik', oyunsira: '💃 Onun dansı', hatira: '💭 Anıyı tekrarlamak', hatirayeni: '✨ Yeni bir şey denemek',
    kiz: '👭 Arkadaşını beğenmek', kizkiskan: '😤 Kıskanmalı mı', iz: '💜 İzini beğenmek', izyeni: '💜 Bir iz daha', saril: '🤗 Sarılmak', sarilkal: '🥱 Sarılı uyumak' };
  function memTab(c) {
    const m = c.memory || {}, A = anOf(c), d = Math.floor((Date.now() - A.start) / 864e5), nx = AN_YD.find(n => n > d);
    const del = k => `<button type="button" class="chip" data-memdel="${esc(k)}" aria-label="Sil" title="Sil">🗑️</button>`;
    const row = (ic, t, s, k) => `<div class="kw-row" style="display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid var(--line)"><span>${ic}</span><span style="flex:1;min-width:0"><b>${esc(t)}</b>${s ? `<br><small class="muted">${esc(s)}</small>` : ''}</span>${k ? del(k) : ''}</div>`;
    const sec = (h, rows, empty) => `<h4 style="margin:14px 0 4px">${h}</h4>${rows.length ? rows.join('') : `<p class="kw-help">${empty}</p>`}`;
    const F = [['ad', '👤', 'Adın'], ['yas', '🎂', 'Yaşın'], ['sehir', '📍', 'Şehrin'], ['is', '💼', 'İşin'], ['pet', '🐾', 'Evcil hayvanın'], ['dogum', '🎉', 'Doğum günün'], ['hobi', '🎸', 'Hobin']];
    const facts = [...F.filter(([k]) => m[k]).map(([k, ic, l]) => row(ic, `${l}: ${m[k]}`, '', 'f|' + k)),
      ...Object.entries(m.fav || {}).map(([k, v]) => row('⭐', `En sevdiğin ${k}: ${v}`, '', 'fav|' + k)),
      ...(m.sever || []).map(v => row('❤️', `Seviyorsun: ${v}`, '', 'sever|' + v)), ...(m.sevmez || []).map(v => row('💔', `Sevmiyorsun: ${v}`, '', 'sevmez|' + v)),
      ...(m.aile || []).map(v => row('👨‍👩‍👧', capTr(v), '', 'aile|' + v))];
    const ilk = AN_ILK.filter(([k]) => A.ilk[k]).map(([k, ic, l]) => { const x = A.ilk[k]; return row(ic, `${l}: ${x.t}`, [x.pl, anDay(x.at)].filter(Boolean).join(' · '), 'i|' + k); });
    const say = Object.entries(A.say).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([t, n]) => row('🔁', t, `${n} kez`, 's|' + t));
    const yer = Object.entries(A.yer).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([t, n]) => row('📍', t, `${n} olay`, 'y|' + t));
    const soz = A.soz.map((x, i) => row(x.yn === 'evet' ? '🤝' : '🙅', AN_SOZ_LAB[x.t] || x.t, `${x.yn === 'evet' ? 'evet dedin' : 'hayır dedin'} · ${anDay(x.at)} · ${x.done ? (x.yn === 'evet' ? '✅ tutuldu' : '😏 sonra yaptınız') : x.rem ? '🔔 hatırlattı' : '⏳ bekliyor'}`, 'z|' + i));
    const an = A.an.map((x, i) => row(x.ic, x.n, anDay(x.at), 'a|' + i));
    // ❓ sorularına verdiği cevaplar (qRemember, c.qmem): tekrar sorarsan aynısını söyler
    const qRules = Stories.BOT_RULES && Stories.BOT_RULES.rules || [];
    const qans = Object.entries(c.qmem || {}).sort((a, b) => b[1].at - a[1].at).slice(0, 12).map(([id, x]) => {
      const r = qRules.find(y => y.id === id);
      return row('❓', r ? String(r.name || id).split(' · ')[0] : id, `${String((x.p || [])[0] || '').replace(/\{[^}]*\}/g, '…')} · ${x.n || 1} kez`, 'q|' + id);
    });
    // 🌱 yaşayan karakter (c.lf)
    const L = lfOf(c), X = LF(), bar = v => `<span style="display:inline-block;width:90px;height:6px;border-radius:3px;background:var(--line);vertical-align:middle;overflow:hidden"><i style="display:block;height:100%;width:${v}%;background:var(--accent,#c2185b)"></i></span>`;
    const grow = (X.GROW || []).map(([k, ic, l]) => `<div class="kw-row" style="display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid var(--line)"><span>${ic}</span><span style="flex:1"><b>${esc(l)}</b></span>${bar(L.grow[k] || 0)}<small class="muted" style="width:28px;text-align:right">${L.grow[k] || 0}</small></div>`);
    const evo = (L.evo || []).map(x => row('🌱', `${x.f} → ${x.t}`, anDay(x.at)));
    const gCur = L.g && (X.GUNDEM || []).find(x => x.k === L.g.k);
    const gund = [...(gCur ? [row(gCur.icon, gCur.name, `${L.g.s} / ${gCur.steps.length} · sürüyor`)] : []),
      ...L.gdone.slice().reverse().slice(0, 6).map(d => { const g = (X.GUNDEM || []).find(x => x.k === d.k); return g ? row(g.icon, lfFill(d.no ? g.endNo || g.end : g.end, d.v || {}), anDay(d.at)) : ''; }).filter(Boolean),
      ...(L.chg || []).slice().reverse().slice(0, 8).map(x => { const g = (X.GUNDEM || []).find(y => y.k === x.k); return row((g || {}).icon || '✨', `✨ ${x.t}`, anDay(x.at)); }),
      ...(L.cat ? [row('🐱', `Kedisinin adı: ${L.cat}`, 'sen koydun', 'lc|cat')] : [])];
    const plans = L.plans.map((p, i) => row('🗓️', capTr(p.x), `${anDay(p.at)} · ${p.res ? '💬 ' + p.res : p.asked ? '❔ sordu' : '⏳ sorma günü: ' + anDay(p.due)}`, 'lp|' + i));
    const emo = L.emo.slice().reverse().map((x, i) => row({ kirgin: '💔', mutlu: '💞', baris: '🤝' }[x.k] || '💭', { kirgin: 'Kırıldı', mutlu: 'Mutlu oldu', baris: 'Barıştınız' }[x.k] || x.k, [x.t, anDay(x.at)].filter(Boolean).join(' · '), 'le|' + (L.emo.length - 1 - i)));
    const md = lfMood(c);
    const views = [...(X.DEEP || []).filter(q => L.views[q.k] || L.views['u_' + q.k]).map(q => row('💭', q.q[0], [L.views['u_' + q.k] && `sen: ${L.views['u_' + q.k]}`, L.views[q.k] && `onun: ${L.views[q.k]}`].filter(Boolean).join(' · '), 'lv|' + q.k)),
      ...(X.DILEMMA || []).filter(d => L.views['d_' + d[0]]).map(d => row('🔀', `${d[1]} / ${d[2]}`, `sen: ${L.views['d_' + d[0]]}`, 'lv|d_' + d[0]))];
    const fun = [...L.jokes.map(w => row('😂', w, 'iç şaka', 'lj|' + w)), ...(L.lakap ? [row('🏷️', `Lakabın: ${L.lakap}`, '', 'll|lakap')] : [])];
    const lifeHtml = `${sec('🌱 Kişilik gelişimi', [...grow, ...evo], '')}
      ${md ? `<p class="kw-help">${md.k === 'kirgin' ? '💔 Şu an sana kırgın · özür dileyebilirsin' : '💞 Şu an çok mutlu'}</p>` : ''}
      ${sec('📅 Gündemi', gund, 'Henüz kendi hayatından bir şey anlatmadı.')}
      ${sec('🗓️ Planların', plans, 'Sohbette "yarın sınavım var" gibi yazarsan sonra sorar.')}
      ${sec('💞 Duygusal anılar', emo, 'Henüz yok.')}
      ${sec('💭 Fikirleriniz', views, 'Derin sorular ve ikilemler burada birikir.')}
      ${sec('😂 Şakalar ve lakap', fun, 'Aynı kelimeyi sık kullanırsan iç şaka olur.')}`;
    return `<p class="kw-help" style="margin-top:4px">🧠 <span>${esc(c.name.split(' ')[0])} seni ${anDay(A.start)} gününden beri tanıyor</span> · <span>${d} gün</span>${nx ? ` · <span>sonraki yıldönümü: ${nx}. gün</span>` : ''}</p><p class="kw-help">Yanlış öğrendiği bir şeyi 🗑️ ile sil.</p>
      ${sec('🙋 Senin hakkında', facts, 'Henüz bir şey öğrenmedi. Sohbette "adım …", "… yaşındayım", "doğum günüm 14 şubat", "hobim …" yaz.')}
      ${sec('📔 İlkler', ilk, 'Henüz bir ilk yok.')}
      ${sec('🔁 En çok yaptıklarınız', say, 'Henüz olay yok.')}
      ${sec('📍 Mekânlarınız', yer, 'Henüz mekân yok.')}
      ${sec('🤝 Sözler', soz, 'Onun sorularına verdiğin cevaplar burada birikir.')}
      ${sec('🔗 Unutulmaz anlar', an, 'Kombolar burada birikir.')}
      ${sec('❓ Sana verdiği cevaplar', qans, 'Ona sorduğun sorular burada birikir; tekrar sorarsan aynı cevabı verir.')}
      ${lifeHtml}`;
  }
  function memDel(c, k) {
    const [t, ...r] = String(k).split('|'), v = r.join('|'), m = c.memory || {}, A = anOf(c), L = lfOf(c);
    if (t === 'lc') delete L.cat;
    if (t === 'lp') L.plans.splice(+v, 1);
    if (t === 'le') L.emo.splice(+v, 1);
    if (t === 'lv') { delete L.views[v]; delete L.views['u_' + v]; }
    if (t === 'lj') { L.jokes = L.jokes.filter(x => x !== v); L.wc[v] = -99; }
    if (t === 'll') delete L.lakap;
    if (t === 'f') delete m[v];
    if (t === 'fav') delete (m.fav || {})[v];
    if (['sever', 'sevmez', 'aile'].includes(t)) m[t] = (m[t] || []).filter(x => x !== v);
    if (t === 'i') delete A.ilk[v];
    if (t === 's') delete A.say[v];
    if (t === 'y') delete A.yer[v];
    if (t === 'z') A.soz.splice(+v, 1);
    if (t === 'a') A.an.splice(+v, 1);
    if (t === 'q') delete (c.qmem || {})[v];
    save();
  }
  /* 🌳 Aile sekmesi: kuşak kuşak ağaç (anne / teyze → o ve kardeşleri → kızı / yeğeni / 👶 bebek kayıtları),
   * 🧬 benzerlik, ➕ oluştur (famMake), 🔗 var olan karakteri bağla, ✕ ayır (✏️ düzenleme modunda) */
  const FAM_GEN = [['anne', 'teyze'], ['kardeş'], ['kızı', 'yeğen']];
  const famLike = (a, b) => [['Skin Tone', 'ten'], ['Eye Color', 'göz'], ['Hair Color', 'saç']].filter(([g]) => cmTrait(a, g) && cmTrait(a, g) === cmTrait(b, g)).map(([, l]) => l);
  function famTab(c) {
    const fam = famOf(c), first = esc(c.name.split(' ')[0]), ed = editOn();
    const node = (o, r) => { const lk = famLike(c, o);
      return `<div style="display:inline-flex;flex-direction:column;align-items:center;gap:3px;margin:4px 6px;max-width:96px;text-align:center">
        <a href="#/p/${o.id}" style="color:inherit;text-decoration:none">${avatar(o, 52)}</a>
        <small>${FAM_ROLE[r][0]} ${esc(FAM_ROLE[r][1])}</small><b style="font-size:13px">${esc(o.name.split(' ')[0])}</b><small class="muted">${famAge(o)} yaş</small>
        ${(st => st ? `<small class="muted">${st === 'sex' ? `🔥 seviştiniz · ${(c.famSeen || {})[o.id] >= o.sexAt ? '👁️ biliyor' : '🤫 bilmiyor'}` : '👋 tanıştınız'}</small>` : '')(famState(o))}
        ${lk.length ? `<small class="muted">🧬 ${esc(lk.join(', '))}</small>` : ''}${ed ? `<button type="button" class="btn ghost sm" data-famrm="${o.id}" title="Akrabalığı kaldır">✕</button>` : ''}</div>`; };
    const row = (lab, html) => html ? `<div style="text-align:center;padding:6px 0;border-bottom:1px dashed var(--line, #ddd)"><small class="muted">${lab}</small><div>${html}</div></div>` : '';
    const gen = rs => fam.filter(([, r]) => rs.includes(r)).map(([o, r]) => node(o, r)).join('');
    const me = `<div style="display:inline-flex;flex-direction:column;align-items:center;gap:3px;margin:4px 6px">${avatar(c, 60)}<b>${first}</b><small class="muted">${famAge(c)} yaş</small></div>`;
    const kids = (c.kids || []).map(k => `<span class="chip" title="Oyunda doğan bebek: karakter değil, sadece kayıt">${k.sex === 'erkek' ? '💙' : k.sex === 'kız' ? '🎀' : '👶'} ${esc(k.name || 'isimsiz')} · bebek</span>`).join('');
    const adds = [['anne', '👩 Annesi'], ['kardeş', '👭 Kız kardeşi'], ['kızı', '🌷 Kızı']].filter(([r]) => famCan(c, r));
    return `<div class="th-hint" style="margin-top:0">🌳 ${first} ve ailesi. Hepsi yetişkin karakterdir; aralarında cinsel içerik olmaz, aynı sohbette birlikteyken olaylar kapanır.</div>
      ${row('👩 Anneler', gen(FAM_GEN[0]))}
      ${row('👭 Kardeşler', me + gen(FAM_GEN[1]))}${row('🌷 Çocuklar', gen(FAM_GEN[2]) + (kids ? `<div style="margin-top:4px">${kids}</div>` : ''))}
      ${!fam.length && !kids ? '<div class="empty" style="padding:16px 10px">Henüz ailesinden kimse yok</div>' : ''}
      ${adds.length ? `<div class="sec-title">➕ Ailesinden biri</div><div class="chips">${adds.map(([r, l]) => `<button type="button" class="chip" data-famadd="${r}">${l}</button>`).join('')}</div>` : ''}
      <div class="chips" style="margin-top:6px"><button type="button" class="chip" data-famlink="1">🔗 Var olan karakteri bağla</button>${fam.length ? '<button type="button" class="chip" data-famdin="1">🍽️ Aile yemeği</button>' : ''}${c.famOath ? '<span class="chip" title="Our Secret: ailesine söylemeyeceğine yemin etti">🗝️ Sır yemini</span>' : ''}${c.famCrown && Date.now() - c.famCrown < 7 * 864e5 ? '<span class="chip" title="Aile turnuvasını kazandı: 7 gün akrabaları onunla olanları daha geç öğrenir">👑 Aile şampiyonu</span>' : ''}</div>
      ${ui.famSeat === c.id && fam.length ? `<div class="sec-title">🪑 Sofrada kimin yanına oturursun?</div><div class="chips">${[c, ...famOf(c).slice(0, 3).map(([o]) => o)].map(o => `<button type="button" class="chip" data-famseat="${o.id}">🪑 ${esc(o.name.split(' ')[0])}</button>`).join('')}<button type="button" class="chip" data-famseat="peace" title="Herkesin Rekabet'i −2, Kıskançlık biraz artar">🕊️ Barıştır</button><button type="button" class="chip" data-famseat="">🍽️ Ortaya otur</button></div><p class="muted" style="margin:4px;font-size:12px">Yanına oturduğun keyiflenir, diğerlerinin ona 🏆 Rekabet'i 1 artar.</p>` : ''}
      ${(rl => rl.length ? `<div class="sec-title">🏆 Rekabet</div><div class="chips">${rl.map(([o, v]) => `<a class="chip" href="#/p/${o.id}" title="${RV_TIER[v]} · 7 günde bir 1 azalır">🏆 ${esc(o.name.split(' ')[0])} ${v}/5 · ${RV_TIER[v]}</a>`).join('')}</div>` : +c.rival && !c.rv ? `<div class="chips"><span class="chip">🏆 Rekabet ${rvMax(c)}/5</span></div>` : '')(rvList(c))}
      <p class="muted" style="margin:10px 4px 0;font-size:12px">🧬 Yeni akraba aynı şehirden ve soyadından gelir; ten rengi, çoğu zaman göz ve saç rengi ortaktır. ❤️ Aşk 70'i geçince ailesinden biri kendiliğinden de katılabilir.</p>`;
  }
  function profileTab(c) {
    if (ui.profileTab === 'sum') return c3ProfSum(c);
    if (ui.profileTab === 'mem') return memTab(c);
    if (ui.profileTab === 'wear') return wearTab(c);
    if (ui.profileTab === 'diary') return diaryOf(c);
    if (ui.profileTab === 'fam') return famTab(c);
    // 👭 İlişkileri: arkadaşlarıyla kendi aralarındaki (ikili) sohbetler; tanıdığı ama konuşmadığı kızlar 💬 ile başlar
    if (ui.profileTab === 'rel') {
      const ts = duoOf(c).sort((a, b) => activity(b) - activity(a)), with_ = t => byId(t.members.find(id => id !== c.id));
      const idle = knowsOf(c).filter(o => !ts.some(t => t.members.includes(o.id)));
      const lowE = s => String(s || '').toLocaleLowerCase('tr');
      return `<div class="th-hint" style="margin-top:0">👭 ${esc(c.name.split(' ')[0])} arkadaşlarıyla kendi arasında konuşur; sen izler, 🎬 olay önerir ya da 🙋 katılırsın.</div>
        <div class="chips" style="margin-bottom:8px"><button type="button" class="chip" data-cstam="1" title="Dokun: değiştir · kendi aralarında 🥴 Zevk hızı">⏱️ Dayanıklılık: <b>${esc(charStam(c))}</b></button></div>
        ${(() => {
          const ht = isWed(c) && husbThread(c), h = ht && husbChar(c);
          if (!ht) return '';
          const ms = msgsOf(ht), last = ms.filter(m => m.from !== 'sys').slice(-1)[0], sp = allParams().find(x => x.id === 'suphe'), hot = !!(c.fields || {}).hotwife;
          return `<div class="sec-title">💍 Kocası <small>${hot ? 'Hotwife: her şeyi biliyor' : 'evli'}</small></div>
            <div class="thread-row"><button class="th-open" data-thread="${ht.id}">${avatar(h, 44)}
              <div class="info"><b>${esc(h.name)}</b>
                <small>${last ? esc(`${(byId(last.who) || {}).name ? byId(last.who).name.split(' ')[0] + ': ' : ''}${preview(last)}`) : 'Henüz mesaj yok'}</small>
                <small class="th-meta">${ms.length} mesaj · 📜 ${ms.filter(m => m.evc).length} olay · 📸 ${ms.filter(m => m.type === 'photo').length} fotoğraf · 💦 ${(ht.duoO || {})[h.id] || 0}${sp && !hot ? ` · 🕵️ Şüphe ${paramVal(c, sp)}` : ''}${(c.fields || {}).hamile ? ` · 🤰 ${pregWeek(c) || 1}. hafta${c.babyBy === 'hb' ? ` (${esc(h.name)})` : ''}` : ''}</small></div>
            </button></div>
            <div class="sec-title">👭 Arkadaşlarıyla</div>`;
        })()}
        ${ts.map(t => {
          const o = with_(t), ms = msgsOf(t), last = ms.filter(m => m.from !== 'sys').slice(-1)[0], evs = ms.filter(m => m.evc), O = t.duoO || {}, st = DUO_ST[t.duoS || 0] || DUO_ST[0];
          const fin = evs.filter(m => lowE(catOfEv(allEvents().find(e => e.id === m.ev) || {}).label) === 'lesbian finish').length;
          if (!o) return '';
          return `<div class="thread-row"><button class="th-open" data-thread="${t.id}">${avatar(o, 44)}
            <div class="info"><b>${esc(o.name)}</b>
              <small>${last ? esc(`${(byId(last.who) || {}).name ? byId(last.who).name.split(' ')[0] + ': ' : ''}${last.evc ? '📜 ' + last.evc.title : preview(last)}`) : 'Henüz mesaj yok'}</small>
              <small class="th-meta">${t.duoIn ? '🙋 sen de içindesin' : `${st.ic} ${esc(st.l)}`} · ${ms.length} mesaj · 📜 ${evs.length} olay · 🌊 ${fin} bitiş · 💦 ${esc(c.name.split(' ')[0])} ${O[c.id] || 0} / ${esc(o.name.split(' ')[0])} ${O[o.id] || 0}</small></div>
          </button></div>`;
        }).join('') || '<div class="empty" style="padding:24px 10px">Henüz kendi aralarında konuşmadılar</div>'}
        ${idle.length ? `<div class="sec-title">💬 Konuştur</div><div class="chips">${idle.map(o => `<button type="button" class="chip" data-knduo="${o.id}">${avatar(o, 22)} ${esc(o.name)}</button>`).join('')}</div>` : ''}
        ${chars().length > 1 ? '<div class="chips" style="margin-top:8px"><button type="button" class="chip" id="knAdd">➕ Tanıştır</button></div>' : ''}`;
    }
    if (ui.profileTab === 'album' && figUse(c)) {
      // 🖼️ portre albümü: her poz başka bir mekanda; "Profil yap" pozu ve mekanı profil fotoğrafı yapar
      const p = figPoseOf(c.id);
      return `<div class="album">${figAlbum(c).map((a, i) => { const on = (p.pose || 'smile') === a.pose && (p.scene || 'auto') === a.scene;
        return `<div class="al-item" style="background:${grad(c)}"><img src="${figShot(c, { ...a, size: figPx(200) })}" alt="" data-zoom="${i}">
          ${on ? '<span class="al-pp on">👤 Profil</span>' : `<button type="button" class="al-pp" data-fpp="${i}">👤 Profil yap</button>`}</div>`; }).join('')}</div>
        <small class="mc-hint">🖼️ Portre modu (🧪 Deneyler → 2D figür): fotoğraflar yerine figür portreleri. İlki şu an bulunduğu yerde; kapak seçili profil pozudur.</small>`;
    }
    if (ui.profileTab === 'album') {
      if (!c.album.length) return `<div class="empty">Albüm boş<br><a href="#/create/${c.id}" style="color:var(--pink)">Fotoğraf ekle</a></div>`;
      return `<div class="album">${c.album.map((src, i) => `<div class="al-item" style="background:${grad(c)}"><img src="${esc(src)}" alt="" loading="lazy" data-zoom="${i}">
          ${src === c.photo ? '<span class="al-pp on">👤 Profil</span>' : `<button type="button" class="al-pp" data-pp="${i}">👤 Profil yap</button>`}</div>`).join('')}</div>
        <small class="mc-hint">Bir fotoğrafı profil fotoğrafı yapmak için altındaki “Profil yap”a dokun. Avatar ortadan kırpılarak gösterilir.</small>`;
    }
    if (ui.profileTab === 'keys') {
      const ks = keywords().filter(k => k.charId === c.id);
      return `
        <p class="kw-help" style="margin-top:4px">${esc(c.name)} bu kelimeleri tüm sohbetlerinde (gruplar dahil) kaç kez söyledi?</p>
        ${ks.length ? ks.map(k => {
          const st = kwStats(k), f = fxById(k.effect);
          return `<div class="kw-row"><div class="info"><b>${esc(k.word)}</b><small>Sohbetlerinde toplam ${st.inChats} kez geçti${f ? ` · ${f.icon} ${esc(f.label)}` : ''}</small></div><span class="kw-count">${st.said}</span></div>`;
        }).join('') : '<div class="empty" style="padding:20px 10px">Henüz anahtar kelime yok</div>'}
        <button class="btn ghost block" id="kwEdit" style="margin-top:12px">🔑 Kelime ekle / düzenle</button>`;
    }
    if (ui.profileTab === 'chats') {
      const list = threadsOf(c);
      return `
        ${list.map((t, i) => {
          const last = lastOf(t);
          return `<div class="thread-row">
            <button class="th-open" data-thread="${t.id}">
              <span class="th-ico">${i === 0 ? '💬' : '🗂️'}</span>
              <div class="info"><b>${esc(t.title)}${i === 0 ? ' <em class="th-cur">son kaldığın</em>' : ''}</b>
                <small>${last ? esc((last.from === 'me' ? 'Sen: ' : '') + preview(last)) : 'Henüz mesaj yok'}</small>
                <small class="th-meta">${fmtTime(activity(t))} · ${msgsOf(t).length} mesaj</small></div>
            </button>
            <div class="th-tools">
              <button data-tact="rename" data-tid="${t.id}" aria-label="Adını değiştir" title="Adını değiştir">✏️</button>
              <button data-tact="copy" data-tid="${t.id}" aria-label="Kopyasını oluştur" title="Kopyasını oluştur">📄</button>
              <button data-tact="delete" data-tid="${t.id}" aria-label="Sil" title="Sil">🗑️</button>
            </div>
          </div>`;
        }).join('') || '<div class="empty" style="padding:24px 10px">Henüz sohbet yok</div>'}
        <div class="th-hint">✏️ adını değiştir · 📄 kopyasını oluştur (aynı başlangıçtan farklı bir son için) · 🗑️ sil</div>
        ${groupsOf(c).some(t => !t.duo && !t.husb) ? `<div class="sec-title">👥 Gruplar</div>${groupsOf(c).filter(t => !t.duo && !t.husb).map(t => {
          const last = lastOf(t);
          return `<div class="thread-row"><button class="th-open" data-thread="${t.id}">
            ${groupAvatar(t, 44)}
            <div class="info"><b>${esc(t.title)}</b>
              <small>${esc(membersOf(t).map(m => m.name).join(', '))}</small>
              <small class="th-meta">${fmtTime(activity(t))} · ${msgsOf(t).length} mesaj${last ? ` · ${esc(preview(last))}` : ''}</small></div>
          </button></div>`;
        }).join('')}` : ''}
        <button class="btn ghost block" id="newGroup2" style="margin-top:12px">👥 ${esc(c.name)} ile grup kur</button>
        <button class="btn ghost block" id="newChat2" style="margin-top:12px">➕ Yeni sohbet başlat</button>`;
    }
    const RL = regLikes(c), tgIc = t => `${((Stories.World || {}).TAG_IC || {})[t] || '🏷️'} ${t}`;
    const rows = [['🎂 Yaş', c.age], ['🏠 Memleket', c.city && cityFull(c.city)], ['💖 Sever', RL && RL.t.map(tgIc).join(' · ')], ['🙅 Pek sevmez', RL && RL.no.map(tgIc).join(' · ')], ['💼 Meslek', c.job], ['✦ Burç', c.zodiac],
      ...charFields().filter(f => f.type !== 'toggle' && !cmFieldKey(f)).map(f => [`${f.icon || '🧩'} ${f.label}`, cfValue(f, (c.fields || {})[f.id])]),
      ...allParams().filter(p => (c.params || {})[p.id] != null).map(p => [`${p.icon || '📊'} ${p.label}`, `${paramVal(c, p)} / ${p.max === '' || p.max == null ? 100 : p.max}`])].filter(r => r[1]);
    const group = g => g.values.filter(t => c.traits.includes(t)).map(t => g.items[g.values.indexOf(t)]);
    const custom = c.traits.filter(t => !T.all.includes(t));
    const chips = list => `<div class="chips">${list.map(t => `<span class="chip">💜 ${esc(t)}</span>`).join('')}</div>`;
    return `
      ${rows.length ? `<div class="sec-title" style="margin-top:4px">Profil</div>${rows.map(([k, v]) => `<div class="info-row"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}` : ''}
      <div class="sec-title">📏 Fiziksel özellikler <small>carmen.com profiliyle aynı</small></div>${cmBody(c).map(([ic, k, v]) => `<div class="info-row"><span>${ic} ${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}
      ${charFields().some(f => f.type === 'toggle') ? `<div class="sec-title">🔘 Durumlar <small>dokunarak değiştir · olayların sonuçları da değiştirir</small></div>
        <div class="st-togs">${charFields().filter(f => f.type === 'toggle').map(f => { const on = !!(c.fields || {})[f.id]; return `<button type="button" class="st-tog${on ? ' on' : ''}" data-sttog="${esc(f.id)}"${editOn() ? '' : ' aria-disabled="true" style="cursor:default" title="Değiştirmek için ✏️ düzenleme modunu aç"'}><span>${esc(f.icon || '🔘')}</span><b>${esc(f.label)}</b><em>${on ? 'Evet' : 'Hayır'}</em></button>`; }).join('')}</div>` : ''}
      ${T.groups.map(g => group(g).length ? `<div class="sec-title">${esc(g.label)}</div>${chips(group(g))}` : '').join('')}
      ${custom.length ? `<div class="sec-title">Diğer özellikler</div>${chips(custom)}` : ''}
      ${[...FEELS, ...PERMS].map(f => feelEvents(c[f.key]).length ? `<div class="sec-title">${f.icon} ${f.label}</div><div class="chips">${feelEvents(c[f.key]).map(e => `<span class="chip">${evEmo(e)}${esc(e.title)}</span>`).join('')}</div>` : '').join('')}
      <div class="sec-title">👭 Tanıdıkları <small>birbirini tanıyanlar grup önerir, birbirini kıskanır</small></div>
      <div class="chips">${knowsOf(c).map(o => `<span class="chip">${esc(o.name)} <button type="button" class="btn ghost sm" data-knduo="${o.id}" title="Kendi aralarında konuşsunlar (ikili sohbet)">💬</button><button type="button" class="btn ghost sm" data-kngrp="${o.id}" title="İkisiyle grup sohbeti">👯</button><button type="button" class="btn ghost sm" data-knrm="${o.id}" title="Tanışmıyorlar">✕</button></span>`).join('') || '<small class="none">Henüz kimseyi tanımıyor</small>'}
        ${chars().length > 1 ? '<button type="button" class="chip" id="knAdd">➕ Tanıştır</button>' : ''}</div>      ${c.about ? `<div class="sec-title">Hakkında</div><div class="about" style="white-space:pre-wrap">${esc(c.about)}</div>` : ''}
      <button class="btn ghost block" id="delChar" style="margin-top:22px;color:#ff2d55">Karakteri sil</button>`;
  }

  function removeChar(c) {
    if (!confirm(`${c.name} silinsin mi? Bütün sohbetleri de silinir.`)) return;
    famOf(c).forEach(([o]) => famUnlink(c, o));
    threadsOf(c).forEach(t => { delete S().chats[t.id]; delete S().side[t.id]; delete S().turns[t.id]; });
    S().threads = threads().filter(t => t.charId !== c.id);
    // Gruplardan çıkar; üyesi kalmayan grup silinir (mesajlarında "Silinmiş karakter" görünür)
    groups().forEach(t => {
      t.members = t.members.filter(id => id !== c.id);
      if (!t.members.length) { S().threads = threads().filter(x => x !== t); delete S().chats[t.id]; }
    });
    S().characters = chars().filter(x => x.id !== c.id);
    S().keywords = keywords().filter(k => k.charId !== c.id);
    save();
    ui.create = null;
    location.hash = '#/home';
  }

  /* ---------- Fotoğraf görüntüleyici ---------- */
  function lightbox(list, start = 0) {
    list = list.filter(Boolean);
    if (!list.length) return;
    let i = Math.min(start, list.length - 1);
    const el = document.createElement('div');
    el.className = 'lightbox';
    const draw = () => {
      el.innerHTML = `
        <img src="${esc(list[i])}" alt="">
        ${list.length > 1 ? `<button class="lb-nav prev" aria-label="Önceki">‹</button><button class="lb-nav next" aria-label="Sonraki">›</button>
        <div class="lb-count">${i + 1} / ${list.length}</div>` : ''}
        <button class="lb-close" aria-label="Kapat">✕</button>`;
    };
    el.onclick = e => {
      if (e.target.closest('.prev')) { i = (i - 1 + list.length) % list.length; draw(); return; }
      if (e.target.closest('.next')) { i = (i + 1) % list.length; draw(); return; }
      el.remove();
    };
    let x0 = null;
    el.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    el.addEventListener('touchend', e => {
      if (x0 === null || list.length < 2) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) { i = (i + (dx < 0 ? 1 : -1) + list.length) % list.length; draw(); }
      x0 = null;
    });
    draw();
    document.body.appendChild(el);
  }

