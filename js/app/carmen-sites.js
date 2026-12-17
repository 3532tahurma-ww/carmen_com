  /* 💘 Seni beğenenler (#/tinder üstündeki şerit, oturum boyunca): seni önceden sağa kaydırmış 3–6 kız, her birinin ilk mesajı hazır
   * (kişiliğine göre TN_FIRST + aynı şehir / hakkında yazın / ⭐ süper beğeni). Eşleşince sohbet onun mesajlarıyla başlar */
  const TN_FIRST = {
    'Flörtöz': ['Profiline bakmaktan kendimi alamadım 😏 Yazmasam olmazdı', 'Sağa kaydırdım, sıra sende 😘', 'Bu gülüşle kaç kişiyi kaydırdın? 😏', 'Seni beğendim… bakalım sen de beni beğenecek misin 😈'],
    'Utangaç': ['S-selam… seni beğendim, umarım rahatsız etmiyorum 🙈', 'İlk kez ben yazıyorum… 😳 Merhaba', 'Bunu yazmak için çok cesaret topladım 🥺'],
    'Kibirli': ['Seni beğendim. Şanslı günündesin 💅', 'Normalde ben yazmam ama… istisna yaptım 💅', 'Beğenmem zordur, bilmen iyi olur 😌'],
    'Romantik': ['Profilin içimi ısıttı 💗 Tanışalım mı?', 'Bazen bir fotoğraf yeter… merhaba 🌹', 'Seni görünce içimden bir ses "yaz" dedi 💌'],
    'Neşeli': ['Selaaam! 😄 Sağa kaydırdım, kaçış yok', 'Hey! Kahve mi, dondurma mı? 🍦😆', 'Seni beğendim ve bunu kutluyorum 🎉'],
    'Soğuk': ['Merhaba.', 'Beğendim. Konuşalım.', 'Profilin fena değil.'],
    'Asi': ['Kuralları sevmem, o yüzden önce ben yazdım 😈', 'Sıkıcı biri değilsin umarım 🤘'],
    'Alaycı': ['Profil fotoğrafın iddialı… bakalım gerçekten öyle misin 😏', 'Sağa kaydırdım, sakın sıkıcı çıkma 🙄'],
    'Duygusal': ['Gözlerinde bir şey var… merhaba 🥺', 'Seni görünce bir his geldi, yazmak istedim 💗'],
    'Özgüvenli': ['Seni beğendim, beklemeyi sevmem. Selam 😎', 'Beğendiğimi söylemekten çekinmem: merhaba 😏'],
    'Anaç': ['Merhaba canım 🫶 Bugün yemek yedin mi?', 'Profiline bakınca biraz yorgun göründün… gel, anlat bana 🥰'],
    'Şımarık': ['Ben seni beğendim, sen de beni beğenmek zorundasın 😤💗', 'Hemen cevap ver ama 🥺'],
    gen: ['Selam 👋 seni beğendim', 'Merhaba! Profilin çok hoş 😊', 'Hey, tanışalım mı? 😊', 'Seni beğendim, umarım sen de beğenirsin 🙈', 'Selam yakışıklı 😏']
  };
  function tnFirst(c, star) {
    const p = persOf(c).find(t => TN_FIRST[t]), u = S().user || {}, out = [pick(TN_FIRST[p] || TN_FIRST.gen)];
    if (star) out.unshift(pick(['Süper beğeni attım, fark ettin mi? ⭐', 'Sana yıldız gönderdim ⭐🙈', 'Normalde süper beğeni atmam ama… ⭐']));
    if (u.city && c.city === u.city && Math.random() < .6) out.push(pick(['Aynı şehirdeyiz bu arada 📍', `Ben de ${trEk(c.city, 'de')} yaşıyorum, yakınız 📍`]));
    else if (u.bio && Math.random() < .4) out.push(pick(['Hakkında yazdığın çok hoşuma gitti ✨', 'Biyografin beni güldürdü 😄']));
    return out.slice(0, 2);
  }
  const tnLikes = bm => {
    const k = bm ? 'bmLikes' : 'tnLikes';
    if (!ui[k]) ui[k] = Array.from({ length: 3 + Math.floor(Math.random() * 4) }, () => {
      const x = blankChar(), mod = ui.createMod;
      ui.createMod = 'amor'; randomize(x, 'all'); ui.createMod = mod;
      const star = Math.random() < .2;
      if (bm) x.hot = bmHot(x);
      return { c: x, star, first: bm ? bmFirst(x, star) : tnFirst(x, star), ago: 5 + Math.floor(Math.random() * 600) };
    });
    return ui[k];
  };
  const tnAgo = m => m < 60 ? `${m} dk önce` : `${Math.floor(m / 60)} sa önce`;
  function matchStart(m, star, first) {
    const bm = ui.route.name === 'bumble', c = Object.assign(m, { id: Store.uid(), created: Date.now(), src: bm ? 'bm' : 'tn' });
    // ⭐ süper beğeni: ❤️ Aşk +20 ile başlar
    if (star) { const p = allParams().find(x => x.who !== 'me' && String(x.label).toLocaleLowerCase('tr') === 'aşk'); if (p) { c.params = c.params || {}; c.params[p.id] = Math.min(+p.max || 100, (+p.start || 0) + 20); } }
    chars().push(c);
    const t = newThread(c, star ? 'Süper eşleşme' : 'Eşleşme');
    // 💘 seni beğenmiş biriyse: onun ilk mesajları (sen eşleşmeden önce yazmış)
    if (first && first.length) {
      const t0 = Date.now() - first.length * 1000;
      first.forEach((x, i) => msgsOf(t).push({ id: Store.uid(), from: 'her', text: x, ts: t0 + i * 1000 }));
      save(); sfx('match');
      return t;
    }
    if (bm) msgsOf(t).push({ id: Store.uid(), from: 'her', text: pick(['Eşleştik… ve şu an üstümde hiçbir şey yok 🫦', 'Sonunda! Seni bekliyordum, sabırsızım 😈', 'İlk mesaj benden: ne zaman geliyorsun? 🔥',
      'Beğendin demek… göster bakalım ne kadar 😏', ...(c.hot || []).slice(0, 1).map(h => `Profilimde yazdığım doğru: ${h}`)]), ts: Date.now() });
    else msgsOf(t).push({ id: Store.uid(), from: 'her', text: star ? pick(['Süper beğeni mi?! 😳💗', 'Vay, yıldız mı attın bana? ⭐🙈', 'Bu kadar mı beğendin beni? 🥺💘', 'Süper beğeni… etkilendim 😏⭐'])
      : pick([`Selam 👋 ben ${c.name.split(' ')[0]}`, 'Heyy, eşleştik 😊', `Merhaba! ${c.city ? trEk(c.city, 'den') + ' ' : ''}yazıyorum 🙈`, 'Sağa kaydırdın demek 😏', 'Sonunda biri cesaret etti 💘', 'Profilime uzun baktın galiba 🙈']), ts: Date.now() });
    save();
    sfx('match');
    return t;
  }
  function matchFilterSheet(done) {
    const f = matchF(), opt = (v, cur, l) => `<option value="${esc(v)}"${v === cur ? ' selected' : ''}>${esc(l)}</option>`, g = id => T.groups.find(x => x.id === id) || { values: [], items: [] };
    const cities = [...new Set([...(P.cities || []), ...(Stories.World ? Stories.World.countries.flatMap(c => c.cities) : [])])].sort((a, b) => a.localeCompare(b, 'tr'));
    const sh = sheet(`<div class="sheet-grip"></div><h3>🔎 Eşleş filtreleri</h3>
      <div class="mt-f"><label>Yaş<span><input type="number" id="mfMin" min="18" max="99" placeholder="en az" value="${esc(f.ageMin || '')}"> – <input type="number" id="mfMax" min="18" max="99" placeholder="en çok" value="${esc(f.ageMax || '')}"></span></label>
        <label>Şehir<select id="mfCity"><option value="">Hepsi</option>${cities.map(c => opt(c, f.city, c)).join('')}</select></label>
        <label>Kişilik<select id="mfPers"><option value="">Hepsi</option>${g('personality').values.map(v => opt(v, f.pers, v)).join('')}</select></label>
        <label>🍒 Göğüs<select id="mfBoob"><option value="">Hepsi</option>${g('boob').values.map((v, i) => opt(v, f.boob, g('boob').items[i])).join('')}</select></label>
        <label>🍑 Kalça<select id="mfButt"><option value="">Hepsi</option>${g('butt').values.map((v, i) => opt(v, f.butt, g('butt').items[i])).join('')}</select></label></div>
      <div class="row-btns"><button class="btn ghost" data-mf="clear">Temizle</button><button class="btn primary" data-mf="ok">Uygula</button></div>`, 'light');
    sh.el.onclick = e => {
      const b = e.target.closest('[data-mf]');
      if (!b) return;
      const v = b.dataset.mf === 'clear' ? {} : { ageMin: sh.el.querySelector('#mfMin').value, ageMax: sh.el.querySelector('#mfMax').value, city: sh.el.querySelector('#mfCity').value,
        pers: sh.el.querySelector('#mfPers').value, boob: sh.el.querySelector('#mfBoob').value, butt: sh.el.querySelector('#mfButt').value };
      matchF(v);
      ui.matchDeck = ui.bmDeck = null;
      sh.close();
      done();
    };
  }
  function renderMatch() {
    const bm = ui.route.name === 'bumble', pk = bm ? 'bmPrev' : 'matchPrev';
    const deck = matchDeck(bm ? 'bmDeck' : 'matchDeck'), hamile = c => (c.fields || {}).hamile;
    const info = c => {
      const sz = ['Weight', 'Boob Size', 'Butt Size', 'Experience'].map(g => { const t = c.traits.find(x => x.startsWith(g + ':')); return t ? `<em>${esc(t.replace(/^[^:]+:\s*/, g === 'Experience' ? '✨ ' : g === 'Boob Size' ? '🍒 ' : g === 'Weight' ? '⚖️ ' : '🍑 '))}</em>` : ''; }).join('');
      const likes = feelEvents(c.likes || []).slice(0, 5);
      return `${c.bio ? `<p>${esc(c.bio)}</p>` : ''}<div class="mt-tags">${sz}${c.zodiac ? `<em>${esc(c.zodiac)}</em>` : ''}${hamile(c) ? '<em>🤰 Hamile</em>' : ''}</div>
        ${likes.length ? `<div class="mt-likes"><small>❤️ Sever</small>${likes.map(e => `<span class="st-fe${evCls(e)}"${evStyle(e)}>${evEmo(e)}${esc(e.title)}</span>`).join('')}</div>` : ''}`;
    };
    const card = (c, i) => `<div class="mt-card${i ? ' back' : ' top'}${ui.matchInfo && !i ? ' open' : ''}" ${i ? '' : 'id="mtTop"'} style="--mtbg:${esc(grad(c))}">
        ${c.photo ? `<img src="${esc(c.photo)}" alt="" draggable="false" onerror="this.remove()">` : `<span class="mt-ini">${esc((c.name || '?')[0])}</span>`}
        <span class="mt-stamp yes">LIKE 💘</span><span class="mt-stamp no">NOPE ✕</span>
        <div class="mt-info"><b>${esc(c.name || 'Yeni biri')}${c.age ? `<span>, ${esc(c.age)}</span>` : ''}</b>
          <small>${esc([c.city, c.job].filter(Boolean).join(' · '))}</small>
          ${c.hot ? `<div class="bm-hot">${c.hot.map(h => `<span>${esc(h)}</span>`).join('')}</div>` : ''}
          <div class="mt-tr">${persOf(c).map(t => `<em>${esc(t)}</em>`).join('')}</div>
          ${!i && ui.matchInfo ? info(c) : ''}</div></div>`;
    const fN = Object.values(matchF()).filter(Boolean).length, likes = tnLikes(bm);
    // 🔥 CarmenTinder (#/tinder, eski #/esles): site görünümünde aynı kaydırma destesi; üstte 💘 seni beğenenler. 🐝 #/bumble: aynısı, ateşli deste
    view.innerHTML = `<div class="tn-site${bm ? ' bm-site' : ''}">${bm ? appBar('bm', 'Carmen<i>Bumble</i>', 'carmenbumble.com', '#/') : appBar('tn', 'Carmen<i>Tinder</i>', 'carmentinder.com', '#/')}
      <div class="page-pad narrow mt-page">
      <div class="tn-top"><span>${bm ? `🐝 ${chars().filter(x => x.src === 'bm').length} eşleşme · ilk mesajı hep o atar` : `🔥 ${chars().length} eşleşme · sağa kaydır → sohbet`}</span><button type="button" class="btn ghost sm" id="mtFilter">🔎 Filtre${fN ? ` · ${fN}` : ''}</button></div>
      ${likes.length ? `<div class="tn-likes"><small>💘 Seni beğenenler · ${likes.length} <span>· dokun, mesajını oku</span></small>
        <div class="tn-lk-row">${likes.map((l, i) => `<button type="button" class="tn-lk${l.star ? ' star' : ''}" data-lk="${i}">${avatar(l.c, 58)}${l.star ? '<i>⭐</i>' : '<i>💬</i>'}<b>${esc(String(l.c.name || '').split(' ')[0])}</b><small>${esc(l.first[l.first.length - 1])}</small></button>`).join('')}</div></div>` : ''}
      <div class="mt-stack">${deck.slice(0, 2).reverse().map(c => card(c, deck.indexOf(c))).join('')}</div>
      <div class="mt-acts">
        <button type="button" class="mt-btn undo" data-mt="undo" aria-label="Geri al"${ui[pk] ? '' : ' disabled'}>↶</button>
        <button type="button" class="mt-btn no" data-mt="no" aria-label="Geç">✕</button>
        <button type="button" class="mt-btn star" data-mt="star" aria-label="Süper beğeni">⭐</button>
        <button type="button" class="mt-btn yes" data-mt="yes" aria-label="Beğen">💘</button>
        <button type="button" class="mt-btn info${ui.matchInfo ? ' on' : ''}" data-mt="info" aria-label="Bilgi">ℹ️</button>
      </div></div></div>`;
    $('#mtFilter').onclick = () => matchFilterSheet(renderMatch);
    const top = $('#mtTop');
    const decide = (yes, star) => {
      if (!top || top.dataset.gone) return;
      top.dataset.gone = 1;
      top.style.transition = 'transform .35s ease-in, opacity .35s';
      top.style.transform = star ? 'translateY(-130%) scale(.9)' : `translateX(${yes ? 140 : -140}%) rotate(${yes ? 24 : -24}deg)`;
      top.style.opacity = '0';
      const m = deck.shift();
      ui.matchInfo = false;
      // ↶ sadece son geçilen kart geri alınır
      if (!yes) { ui[pk] = m; return setTimeout(() => { if (['esles', 'tinder', 'bumble'].includes(ui.route.name)) renderMatch(); }, 280); }
      ui[pk] = null;
      matchOv(m, matchStart(m, star), star);
    };
    // 💘 eşleşme ekranı, sonra sohbet (seni önceden beğendiyse: "seni zaten beğenmişti" + ilk mesajı)
    function matchOv(m, t, star, first) {
      const ov = document.createElement('div');
      ov.className = 'mt-match' + (star ? ' star' : '');
      ov.innerHTML = `<div><h2>${star ? '⭐ Süper eşleşme!' : '💘 Eşleştiniz!'}</h2><div class="mt-pair">${avatar(m, 84)}<span>💞</span>${S().user.photo ? `<img class="mt-me" src="${esc(S().user.photo)}" alt="">` : '<span class="mt-me">🙋</span>'}</div><p>${esc(m.name)} ${first ? 'seni zaten beğenmişti' : 'seni de beğendi'}</p>${first ? `<p class="mt-first">💬 ${esc(first[first.length - 1])}</p>` : ''}<small>Sohbet açılıyor…</small></div>`;
      document.body.appendChild(ov);
      const go = () => { ov.remove(); location.hash = `#/chat/${t.id}`; };
      ov.onclick = go;
      setTimeout(() => { if (ov.isConnected) go(); }, first ? 2200 : 1600);
    }
    // 💘 seni beğenenlerden birine dokun: profili ve ilk mesajı; Eşleş → sohbet onun mesajlarıyla açılır, Geç → listeden çıkar
    const lkRow = view.querySelector('.tn-lk-row');
    if (lkRow) lkRow.onclick = e => {
      const b = e.target.closest('[data-lk]'), l = b && likes[+b.dataset.lk];
      if (!l) return;
      const c = l.c, sz = ['Boob Size', 'Butt Size'].map(g => traitVal(c, g) && `${g === 'Boob Size' ? '🍒' : '🍑'} ${traitVal(c, g)}`).filter(Boolean);
      const sh = sheet(`<div class="sheet-grip"></div><div class="tn-lk-sh">${avatar(c, 96)}<h3>${esc(c.name || 'Yeni biri')}${c.age ? `, ${esc(c.age)}` : ''}</h3>
        <small>${esc([c.city, c.job].filter(Boolean).join(' · '))}</small>
        ${c.hot ? `<div class="bm-hot">${c.hot.map(h => `<span>${esc(h)}</span>`).join('')}</div>` : ''}
        <div class="mt-tr">${[...persOf(c), ...sz].map(t => `<em>${esc(t)}</em>`).join('')}</div>
        ${c.bio ? `<p class="about">${esc(c.bio)}</p>` : ''}
        <div class="tn-lk-msg"><small>${l.star ? '⭐ Süper beğeni · ' : '💘 Seni beğendi · '}${tnAgo(l.ago)}</small>${l.first.map(x => `<p>${esc(x)}</p>`).join('')}</div></div>
        <div class="row-btns"><button class="btn ghost" data-lka="no">✕ Geç</button><button class="btn primary" data-lka="yes">💘 Eşleş ve cevapla</button></div>`, 'light');
      sh.el.onclick = ev => {
        const a = ev.target.closest('[data-lka]');
        if (!a) return;
        likes.splice(likes.indexOf(l), 1);
        sh.close();
        if (a.dataset.lka === 'no') return renderMatch();
        matchOv(c, matchStart(c, l.star, l.first), l.star, l.first);
      };
    };
    view.querySelector('.mt-acts').onclick = e => {
      const b = e.target.closest('[data-mt]');
      if (!b) return;
      if (b.dataset.mt === 'info') { ui.matchInfo = !ui.matchInfo; return renderMatch(); }
      if (b.dataset.mt === 'undo') { if (ui[pk]) { deck.unshift(ui[pk]); ui[pk] = null; renderMatch(); } return; }
      decide(b.dataset.mt !== 'no', b.dataset.mt === 'star');
    };
    if (!top) return;
    // 👆 sürükle: yeterince sağa / sola gidince karar, yoksa geri döner; kısa dokunuş bilgiyi açar
    let x0 = null, y0 = 0, dx = 0;
    top.onpointerdown = e => { x0 = e.clientX; y0 = e.clientY; dx = 0; top.setPointerCapture(e.pointerId); top.style.transition = 'none'; };
    top.onpointermove = e => {
      if (x0 == null) return;
      dx = e.clientX - x0;
      top.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`;
      top.style.setProperty('--yes', Math.max(0, Math.min(1, dx / 100)));
      top.style.setProperty('--no', Math.max(0, Math.min(1, -dx / 100)));
    };
    const end = e => {
      if (x0 == null) return;
      const tap = Math.abs(dx) < 6 && Math.abs(e.clientY - y0) < 6;
      x0 = null;
      if (Math.abs(dx) > 100) return decide(dx > 0);
      top.style.transition = 'transform .25s ease-out';
      top.style.transform = '';
      top.style.setProperty('--yes', 0); top.style.setProperty('--no', 0);
      if (tap) { ui.matchInfo = !ui.matchInfo; renderMatch(); }
    };
    top.onpointerup = end;
    top.onpointercancel = end;
  }
  /* 🌹 Carmen.com (#/carmen): kayıtlı karakterler bir ilan sitesindeki gibi kartlarla; kart → #/carmen/<id> profil sayfası
   * (hakkımda, 📏 fiziksel, 🫦 iyi yaptıkları, 🛡️ kondom şartı, seanslar). İlanlar = kayıtlı karakterler + bu tarayıcıda üretilmiş
   * ilan kızları (localStorage amor-stories:carmen-ads; mesaj atınca kaydedilir). Puan / boy / ücret / çevrimiçi id'den sabit üretilir */
  // cmRid: ilan kızı kaydedilince eski ilan id'si; puan / ücret / yorumlar değişmesin
  const cmNum = (c, k, n) => +sysHash((c.cmRid || c.id) + ':' + k) % n;
  const cmPick = (c, k, a) => a[cmNum(c, k, a.length)];
  // ⚡ hash her öğe için bir kez (karşılaştırmada her seferinde değil); sıra aynı
  const cmPicks = (c, k, a, n) => { const p = (c.cmRid || c.id) + k; return [...a].map((x, i) => [+sysHash(p + x), i, x]).sort((u, v) => u[0] - v[0] || u[1] - v[1]).slice(0, n).map(z => z[2]); };
  const CM_N = 100;
  // her ilanın kendi fotoğraf seti var: kayıtlı karakterlerin ve diğer ilanların setleri / fotoğrafları kullanılmaz
  const CM_KEY = 'amor-stories:carmen-ads2';
  function cmAds(fresh) {
    if (!ui.cmAds || fresh) {
      let a = [];
      try { localStorage.removeItem('amor-stories:carmen-ads'); if (!fresh) a = JSON.parse(localStorage.getItem(CM_KEY) || '[]') || []; } catch (e) { a = []; }
      const charSets = new Set(chars().map(c => c.set).filter(Boolean)), charPics = new Set(chars().flatMap(c => [c.photo, ...(c.album || [])]).filter(Boolean));
      a = a.filter((x, i) => !charSets.has(x.set) && !charPics.has(x.photo) && a.findIndex(y => y.id === x.id) === i);
      // 🍓 Meisove.com da aynı setlerden beslenir: önce onun kullanmadığı setler, setler bitince 🔁 yüzler tekrar eder (başka isim / yaş / vücut)
      let msSets;
      try { msSets = new Set((ui.msAds || JSON.parse(localStorage.getItem(MS_KEY) || '[]') || []).map(x => x.set).filter(Boolean)); } catch (e) { msSets = new Set(); }
      const cap = CM_N, ok = SETS.filter(s => !charSets.has(s.id) && !charPics.has(photoUrl(s, s.profile)));
      a = a.slice(0, cap);
      a.forEach(cmFix);
      const used = new Set(a.map(x => x.set)), fresh1 = sample(ok.filter(s => !used.has(s.id) && !msSets.has(s.id)), cap);
      const free = [...fresh1, ...Array.from({ length: Math.max(0, cap - a.length - fresh1.length) }, (_, i) => ok.length ? ok[(i + Math.floor(Math.random() * ok.length)) % ok.length] : null).filter(Boolean)];
      const mod = ui.createMod;
      ui.createMod = 'amor';
      while (a.length < cap && free.length) {
        const x = blankChar();
        randomize(x, 'all');
        applySet(x, free.shift());
        Object.assign(x, { id: 'cm' + Store.uid(), created: Date.now() - Math.floor(Math.random() * 40) * 864e5, cmVip: Math.random() < .3, age: Math.max(18, +x.age || 18) });
        a.push(cmFix(x));
      }
      ui.createMod = mod;
      ui.cmAds = a;
      try { localStorage.setItem(CM_KEY, JSON.stringify(a)); } catch (e) {}
    }
    return ui.cmAds;
  }
  // ilan kızları: Blowjob / Missionary / Doggy hep ❤️; %70'i kondom şartlı (kondomsuz izinler ✅'den 🚫'ye), id'den sabit
  const CM_MUST = ['blowjob', 'missionary', 'doggy'], CM_RAW = ['nothing', 'control pill', 'morning-after pill', 'pull-out method'];
  // 🆕 yeni olay temaları: her ilan kızına bir kez (x.newEv1) temaya göre ihtimalle 2'şer olay ❤️ olur, id'den sabit; 💔 ve 🚫'ler atlanır
  const CM_NEW_EV = {
    kondom: ['Condom Buttjob', 'Condom Hotdogging', 'Condom Titfuck', 'Condom Handjob', 'Condom Legjob'],
    dus: ['Soapy Hug', 'Soap Her', 'Wash Me', 'Soapy Handjob', 'Soapy Titjob', 'Soapy Hotdogging', 'Soapy Thighjob', 'Body Slide', 'Shower Blowjob', 'Shower Lift', 'Shower Doggy', 'Shower Anal'],
    sauna: ['Towel Drop', 'Sweaty Hug', 'Sweaty Titjob', 'Bench Hotdogging', 'Cold Plunge', 'Ice Tease', 'Snow Roll', 'Rest Room'],
    iseme: ['Islak Fantezi', 'Golden Shower', 'Pee On Her', 'Hotdogging Pee', 'Shower Pee', 'Wet Panties', 'Watching Her Pee'],
    // 2. dalga (x.newEv2): mekân kategorileri
    kuvet: ['Bubble Bath', 'Jacuzzi Jets', 'Tub Ride', 'Tub Spooning', 'Bubble Titjob'],
    havuz: ['Skinny Dip', 'Pool Edge', 'Floating Sex', 'Sunbed Doggy', 'Poolside Blowjob'],
    araba: ['Steamy Windows', 'Front Seat Ride', 'Backseat Missionary', 'Hood Doggy', 'Backseat Blowjob'],
    asansor: ['Emergency Stop', 'Elevator Kiss', 'Elevator Quickie', 'Elevator Blowjob'],
    kamp: ['Campfire Cuddle', 'Sleeping Bag Spooning', 'Tent Cowgirl', 'Under The Stars'],
    mutfak: ['Apron Only', 'Whipped Cream', 'Counter Sex', 'Counter Doggy'],
    kamera: ['Start Recording', 'POV Blowjob', 'POV Cowgirl', 'Selfie Doggy', 'Watch It Together'],
    // 3. dalga (x.newEv3): yeni pozisyonlar, BDSM eklemeleri, plaj / ofis / otel
    poz2: ['Reverse Cowgirl', 'Prone Bone', 'Lotus', 'Butterfly', 'Missionary Anal', 'Reverse Cowgirl Anal'],
    bdsm2: ['Blindfold', 'Collar & Leash', 'Spanking', 'Butt Plug', 'Nipple Clamps', 'Ball Gag', 'Safe Word'],
    plaj: ['Sunscreen Rub', 'Beach Towel Sex', 'Wave Sex'],
    ofis: ['Under The Desk', 'Office Chair Ride', 'Copy Room Quickie'],
    otel: ['Room Service', 'Balcony Sex', 'Hotel Mirror'],
    // 4. dalga (x.newEv4): BDSM darbe, duyusal, bağlama
    bdsm3: ['Paddle', 'Riding Crop', 'Flogger', 'Feather Tease', 'Wartenberg Wheel', 'Hot & Cold', 'Handcuffs', 'Shibari', 'Spreader Bar', 'Hands Behind Back'],
    // 5. dalga (x.newEv5): BDSM kontrol ve kurallar
    bdsm4: ['Permission to Come', 'Kneel & Wait', 'Say Thank You', 'Follow Me', 'Ruined Finish', 'Lipstick Marks', 'Sensory Deprivation'],
    // 6. dalga (x.newEv6): ofis gelişiyor
    ofis2: ['Desk Bent Over', 'On The Desk', 'Boss Chair Reverse', 'Window Press', 'Conference Table', 'Supply Closet', 'Desk Anal', 'Boss Chair Blowjob', 'Desk Licking', 'Stairwell Quickie',
      'Desk Tease', 'Under Desk Footsie', 'Panties In Drawer', 'Elevator Glance', 'Late Night Overtime', 'Almost Caught', 'Performance Review'],
    // 7. dalga (x.newEv7): 🎓 School
    okul: ['On The Podium', 'Grading Desk', 'Dean Chair Ride', 'Back Row Spooning', 'Chalkboard Press', 'Library Stacks', 'Under The Lectern', 'Lectern Blowjob', 'Oral Exam', 'Detention Anal',
      'Ballet Barre', 'Studio Mirror', 'Glasses Off', 'Red Pen Reward', 'Dean Knocks', 'Grade Appeal', 'Stretch Together'],
    // 8. dalga (x.newEv8): 🌃 Gym / Bar / Cinema
    gym: ['Bench Press Ride', 'Squat Rack Doggy', 'Yoga Mat Spoon', 'Leg Press Missionary', 'Pull-Up Bar Lift', 'Mirror Wall Standing', 'Locker Room Bench', 'Gym Ball Bounce', 'Squat Rack Anal',
      'Locker Room Blowjob', 'Stretch Help', 'Spotting', 'Sweaty Top Peel'],
    bar: ['Bathroom Stall', 'Bar Counter', 'VIP Booth', 'Pool Table', 'Back Alley Wall', 'Bar Stool Ride', 'Stall Anal', 'Stall Blowjob', 'Dance Floor Grind', 'Salt & Lime Lick', 'Under The Table'],
    sinema: ['Back Row Lap Ride', 'Reverse Seat Ride', 'Aisle Stairs', 'Projection Booth Doggy', 'Empty Theater Missionary', 'Projection Booth Anal', 'Back Row Blowjob', 'Under The Coat',
      'Popcorn Bucket Trick', 'Dark Scene Touch'],
    // 9. dalga (x.newEv9): 🏖️ Havuz / 🏝️ Plaj gelişiyor
    havuz2: ['Pool Ladder Doggy', 'Wall Pin', 'Jacuzzi Cowgirl', 'Underwater Oral', 'Edge Facesitting', 'Float Missionary', 'Night Swim Sex', 'Cabana Reverse', 'Pool Stairs Spoon', 'Lifeguard Chair'],
    plaj2: ['Sand Dune Doggy', 'Sunbed Cowgirl', 'Sunset Missionary', 'Beach Hut Standing', 'Rock Cove Lift', 'Shallow Water Doggy', 'Nude Beach Sex', 'Bonfire Spoon', 'Sand 69', 'Beach Shower Sex', 'Boat Deck Sex'],
    // 10. dalga (x.newEv10): 🍳🪜🧺🌇 ev köşeleri
    mutfak2: ['Midnight Snack', 'Fridge Press', 'Kitchen Table Missionary', 'Counter Licking', 'Kitchen Floor Blowjob', 'Island Anal'],
    merdiven: ['Stair Tease', 'Stairs Doggy', 'Step Ride', 'Banister Standing', 'Step Blowjob', 'Stairs Anal'],
    camasir: ['Wearing Your Shirt', 'Spin Cycle', 'Dryer Bent Over', 'Washer Licking', 'Laundry Blowjob'],
    balkon: ['Robe At The Railing', 'Railing Doggy', 'Lounger Cowgirl', 'Balcony Wall Standing', 'Balcony Blowjob'],
    // 11. dalga (x.newEv11): 🗜️ sıkıştırma, sağma, ofis kombini
    sikistir: ['Wall Pin Grind', 'Door Pin', 'Corner Trap', 'Closet Squeeze', 'Thigh Vise', 'Cheek Clamp', 'Leg Lock Grind', 'Body Press Hug', 'Bear Hug Grind',
      'Thigh Pulse', 'Side-Lying Scissor', 'Lying Leg Press', 'Cheek Pulse', 'Reverse Seat Squeeze', 'Twerk Squeeze', 'Tit Pulse', 'Deep Cleavage Lock', 'Tip Peek'],
    sagma: ['Thigh Milking', 'Slow Release', 'Hold Still', 'Stocking Thigh Squeeze', 'Who Lasts Longer', 'Ten Squeezes'],
    ofis3: ['Pencil Skirt Thigh Lock', 'Under Desk Leg Lock', 'Skirt Hike Cheek Squeeze', 'Boss Chair Reverse Squeeze', 'Three Buttons Open', 'Glasses On Titfuck', 'Lunch Break Titfuck', 'Lanyard Pull'],
    // 12. dalga (x.newEv12): 🛑 engelleme
    engel: ['Cheek Release', 'Hip Freeze', 'Turn Around', 'Twerk Pause', 'Slow Circles Only', 'Thighs Open', 'Knee Squeeze Pause', 'Ankle Cross Lock', 'Tip Out', 'Leg Shake', 'Thigh Ice'],
    kural: ['Rub But Don\'t Come', 'Ten Strokes Then Stop', 'Only When I Squeeze', 'Ask My Thighs', 'Grind Countdown']
  };
  const CM_NEW_ODDS = { kondom: 2, dus: 2, sauna: 3, iseme: 5, kuvet: 3, havuz: 4, araba: 4, asansor: 5, kamp: 4, mutfak: 4, kamera: 5, poz2: 2, bdsm2: 5, plaj: 4, ofis: 4, otel: 4, bdsm3: 4, bdsm4: 4, ofis2: 3, okul: 3, gym: 3, bar: 3, sinema: 4, havuz2: 3, plaj2: 3, mutfak2: 3, merdiven: 4, camasir: 4, balkon: 4, sikistir: 2, sagma: 4, ofis3: 3, engel: 3, kural: 4 };   // 1/n ilan
  const CM_NEW_V2 = ['kuvet', 'havuz', 'araba', 'asansor', 'kamp', 'mutfak', 'kamera'];
  const CM_NEW_V3 = ['poz2', 'bdsm2', 'plaj', 'ofis', 'otel'];
  const CM_NEW_V4 = ['bdsm3'];
  const CM_NEW_V5 = ['bdsm4'];
  const CM_NEW_V6 = ['ofis2'];
  const CM_NEW_V7 = ['okul'];
  const CM_NEW_V8 = ['gym', 'bar', 'sinema'];
  const CM_NEW_V9 = ['havuz2', 'plaj2'];
  const CM_NEW_V10 = ['mutfak2', 'merdiven', 'camasir', 'balkon'];
  const CM_NEW_V11 = ['sikistir', 'sagma', 'ofis3'];
  const CM_NEW_V12 = ['engel', 'kural'];
  const cmNewEvs = (k, x) => {
    const no = new Set([...(x.dislikes || []), ...(x.denies || [])]);
    return [].concat(CM_NEW_EV[k] || k).map(t => evByLowTitle(lowTr(t))).filter(e => e && !no.has(e.id));
  };
  // 💍 "Kocamın izniyle" ilanları: 6 ilandan biri bir kez (x.hw1) Evli + Hotwife olur, 2 Bull olayı ❤️
  const CM_HW_EV = ['Bull Doggy', 'Compare Talk', 'Husband In Room'];
  function cmHwFix(x) {
    if (x.hw1) return;
    x.hw1 = 1;
    if (cmNum(x, 'hw', 6)) return;
    x.fields = { ...(x.fields || {}), evli: true, hotwife: true };
    x.likes = [...new Set([...(x.likes || []), ...cmPicks(x, 'hwp', cmNewEvs(CM_HW_EV, x).map(e => e.id), 2)])];
  }
  function cmNewEv(x) {
    cmHwFix(x);
    const add = k => { if (!cmNum(x, 'nw' + k, CM_NEW_ODDS[k])) x.likes = [...new Set([...(x.likes || []), ...cmPicks(x, 'nwp' + k, cmNewEvs(k, x).map(e => e.id), 2)])]; };
    if (!x.newEv1) { x.newEv1 = 1; Object.keys(CM_NEW_EV).filter(k => !CM_NEW_V2.includes(k) && !CM_NEW_V3.includes(k) && !CM_NEW_V4.includes(k) && !CM_NEW_V5.includes(k) && !CM_NEW_V6.includes(k) && !CM_NEW_V7.includes(k) && !CM_NEW_V8.includes(k) && !CM_NEW_V9.includes(k) && !CM_NEW_V10.includes(k) && !CM_NEW_V11.includes(k) && !CM_NEW_V12.includes(k)).forEach(add); }
    // 🏖️ mekânlar sonradan geldi: kayıtlı ilanlar da bir kez alır
    if (!x.newEv2) { x.newEv2 = 1; CM_NEW_V2.forEach(add); }
    if (!x.newEv3) { x.newEv3 = 1; CM_NEW_V3.forEach(add); }
    if (!x.newEv4) { x.newEv4 = 1; CM_NEW_V4.forEach(add); }
    if (!x.newEv5) { x.newEv5 = 1; CM_NEW_V5.forEach(add); }
    if (!x.newEv6) { x.newEv6 = 1; CM_NEW_V6.forEach(add); }
    if (!x.newEv7) { x.newEv7 = 1; CM_NEW_V7.forEach(add); }
    if (!x.newEv8) { x.newEv8 = 1; CM_NEW_V8.forEach(add); }
    if (!x.newEv9) { x.newEv9 = 1; CM_NEW_V9.forEach(add); }
    if (!x.newEv10) { x.newEv10 = 1; CM_NEW_V10.forEach(add); }
    if (!x.newEv11) { x.newEv11 = 1; CM_NEW_V11.forEach(add); }
    if (!x.newEv12) { x.newEv12 = 1; CM_NEW_V12.forEach(add); }
    return x;
  }
  function cmFix(x) {
    const low = lowTr, byT = evByLowTitle;
    x.likes = x.likes || []; x.dislikes = x.dislikes || [];
    CM_MUST.map(byT).filter(Boolean).forEach(e => { x.dislikes = x.dislikes.filter(id => id !== e.id); if (!x.likes.includes(e.id)) x.likes.push(e.id); });
    if (cmNum(x, 'raw', 10) > 2) {
      const raw = new Set(CM_RAW.map(byT).filter(Boolean).map(e => e.id));
      const out = (x.allows || []).filter(id => raw.has(id));
      x.allows = (x.allows || []).filter(id => !raw.has(id));
      x.denies = [...new Set([...(x.denies || []), ...out])];
    }
    // 🎭 rol ilanı (Meisove ilanları hariç: onlar da cmFix'ten geçer)
    if (!x.meisove && !String(x.id || '').startsWith('ms')) rpAdFix(x, 'cm');
    return adWill(cmNewEv(x));
  }
  // 🔥 ilan kızının isteği hep Yüksek (bkz. willOf)
  const adWill = x => { x.traits = [...(x.traits || []).filter(t => !/^İsteklilik: /.test(t)), 'İsteklilik: Yüksek']; return x; };
  // 🔁 ilanlar arasında yüz tekrarı olabilir; sadece kayıtlı karakterinle aynı fotoğraftaki ilan gizlenir
  const cmAll = () => { const cs = chars(), pics = new Set(cs.map(c => c.photo).filter(Boolean)); return [...cs, ...cmAds().filter(x => !x.photo || !pics.has(x.photo))]; };
  const cmFind = id => byId(id) || cmAds().find(x => x.id === id);
  /* 👯 grup ilanı (v942): kaydedilmemiş ilanların ~1/4'ü (cmNum 'grp') ilan sırasına göre ikişer eşleşir; ilan listesi değişince yeniden hesaplanır.
   * "İkimizle buluş" ikisini de kaydeder, tanıştırır (knowLink) ve ikisiyle grup sohbeti açar */
  let cmPairMemo = { a: null, n: -1, m: new Map() };
  const cmPairOf = x => {
    const ads = cmAds();
    if (cmPairMemo.a !== ads || cmPairMemo.n !== ads.length) {
      const m = new Map(), p = ads.filter(a => cmNum(a, 'grp', 4) === 0);
      for (let i = 0; i + 1 < p.length; i += 2) { m.set(p[i].id, p[i + 1]); m.set(p[i + 1].id, p[i]); }
      cmPairMemo = { a: ads, n: ads.length, m };
    }
    return (x && cmPairMemo.m.get(x.id)) || null;
  };
  const CM_GRP_HI = [['İlanımızı görmüşsün 😏 Ben {a}, yanımdaki {b}', 'Merhaba 💋 ikimiz birden, tek fiyat 😈'], ['Biz hep birlikte çalışırız 👯 Hazır mısın?', '{a} senden çok hoşlandı, ben de 😏'],
    ['Selam yakışıklı 😘 Bu gece iki kişiyiz', 'Ben {b}… {a}\'nın en yakın arkadaşı 😈'], ['İki kişiyle başa çıkabilir misin? 😏👯', 'Biz paylaşmayı çok severiz 💋']];
  function cmGroupStart(x) {
    const o = cmPairOf(x);
    if (!o) return;
    const a = cmAdopt(x), b = cmAdopt(o), [l1, l2] = pickOne(CM_GRP_HI), f = s => s.replace(/\{a\}/g, a.name.split(' ')[0]).replace(/\{b\}/g, b.name.split(' ')[0]);
    knowLink(a, b);
    location.hash = `#/chat/${knowGroup(a, b, [[a, f(l1)], [b, f(l2)]]).id}`;
  }
  const cmVip = c => c.cmVip != null ? !!c.cmVip : cmNum(c, 'vip', 4) === 0;
  const cmOnline = c => cmNum(c, 'on', 3) > 0;
  const cmStars = c => (cmVip(c) ? 4.6 + cmNum(c, 'st', 5) / 10 : 4 + cmNum(c, 'st', 10) / 10).toFixed(1);
  // 🌐 ilan dili: memleketi Türk olanın ilanı Türkçe, diğerlerininki İngilizce (uygulama dilinden bağımsız; js/i18n.js data-lang)
  const adLang = c => Stories.I18n.lang() !== 'en' || (Stories.World && Stories.World.regionOf(c.city) === 'Türk') ? 'tr' : 'en';
  // değişken içeren ilan cümleleri sözlükle çevrilemez: İngilizce ilanlarda burada kurulur; havuz cümleleri adT ile tek tek çevrilir
  const adT = (c, s) => (adLang(c) === 'en' && s && Stories.I18n.translate(s)) || s;
  const adCap = s => String(s).charAt(0).toUpperCase() + String(s).slice(1);
  const adIntroEn = (c, body, me, look) => `${c.age ? `${look ? 'I look' : "I'm"} ${c.age}` : ''}${c.city ? `${c.age ? ' and' : 'I'} live in ${c.city}` : ''}${c.age || c.city ? '. ' : ''}${adCap(adT(c, body.Saç).toLowerCase())} hair, ${adT(c, body.Vücut).toLowerCase()} body${me ? '; ' + adT(c, me) : ''}.`;
  const cmBadge = c => Date.now() - (c.created || 0) < 3 * 864e5 ? 'YENİ' : '';
  // 📏 fiziksel özellikler: göğüs / kalça / dar-geniş / deneyim özelliklerden, boy-kilo-saç-göz id'den
  const CM_SIZE = { 'Extremely Tight': 'Çok çok dar', 'Very Tight': 'Çok dar', Tight: 'Dar', Average: 'Normal', Relaxed: 'Rahat', Loose: 'Geniş', 'Very Loose': 'Çok geniş' };
  const CM_EXP = { Virgo: 'Bakire', Little: 'Az', Some: 'Biraz', Medium: 'Orta', Much: 'Çok', 'A lot': 'Epey', Great: 'Uzman' };
  const CM_CUP = { 70: 'A', 75: 'B', 80: 'C', 85: 'D', 90: 'DD', 95: 'E' };
  const CM_WEIGHT = { 'Very Thin': 'Çok zayıf', Thin: 'Zayıf', Slim: 'İnce', Average: 'Normal', Curvy: 'Balık etli', Chubby: 'Tombul', Overweight: 'Kilolu' };
  const CM_BMI = { 'Very Thin': 16.8, Thin: 18.2, Slim: 19.8, Average: 22, Curvy: 24.6, Chubby: 27.5, Overweight: 31.5 };
  const cmTrait = (c, g) => { const t = (c.traits || []).find(x => x.startsWith(g + ':')); return t ? t.replace(/^[^:]+:\s*/, '') : ''; };
  const CM_HEIGHT = { 'Very Short': [146, 7], Short: [153, 7], Average: [160, 8], Tall: [168, 8], 'Very Tall': [176, 8] };
  const CM_BTYPE = { Petite: 'Minyon', Athletic: 'Atletik', Toned: 'Fit', Hourglass: 'Kum saati', Pear: 'Armut', Muscular: 'Kaslı' };
  const CM_HAIR = { Black: 'Siyah', Brown: 'Kahverengi', Blonde: 'Sarı', Red: 'Kızıl', Ginger: 'Turuncu kızıl', Platinum: 'Platin sarı', Dyed: 'Boyalı' };
  const CM_HLEN = { Pixie: 'Pixie', Short: 'Kısa', Shoulder: 'Omuz hizası', Long: 'Uzun', 'Very Long': 'Çok uzun' };
  const CM_SKIN = { Pale: 'Porselen', Fair: 'Beyaz', Olive: 'Buğday', Tan: 'Bronz', Brown: 'Esmer', Dark: 'Koyu esmer' };
  const CM_EYE = ['Kahverengi', 'Ela', 'Yeşil', 'Mavi', 'Siyah', 'Bal rengi'];
  // 🌍 köken → görünüş: ten / saç rengi / göz memlekete (World.regionOf) göre ağırlıklı; sıra CM_SKIN / CM_HAIR anahtarları ve CM_EYE
  const ORIGIN_LOOK = {
    'Türk': { skin: [1, 4, 4, 2, 1, 0], hair: [4, 5, 1, 0, 0, 0, 1], eye: [5, 3, 1, 1, 1, 1] },
    'Latin': { skin: [0, 2, 3, 4, 3, 1], hair: [5, 5, 1, 0, 0, 0, 1], eye: [6, 2, 1, 0, 2, 1] },
    'Akdeniz': { skin: [0, 3, 5, 3, 1, 0], hair: [5, 5, 1, 0, 0, 0, 1], eye: [5, 3, 2, 1, 1, 1] },
    'Fransız': { skin: [2, 5, 2, 1, 1, 1], hair: [2, 5, 3, 1, 0, 1, 1], eye: [3, 2, 2, 3, 0, 1] },
    'Slav': { skin: [4, 5, 1, 0, 0, 0], hair: [1, 4, 4, 1, 1, 1, 1], eye: [2, 1, 3, 4, 0, 1] },
    'Kuzey Avrupa': { skin: [6, 4, 0, 0, 0, 0], hair: [0, 2, 6, 1, 1, 3, 1], eye: [1, 1, 2, 6, 0, 0] },
    'Anglo': { skin: [2, 5, 1, 1, 1, 1], hair: [1, 4, 4, 1, 2, 1, 1], eye: [3, 1, 2, 4, 0, 1] },
    'Doğu Asya': { skin: [3, 5, 2, 1, 0, 0], hair: [8, 2, 0, 0, 0, 0, 1], eye: [5, 0, 0, 0, 5, 1] },
    'Arap': { skin: [0, 2, 4, 4, 2, 0], hair: [7, 3, 0, 0, 0, 0, 1], eye: [6, 2, 1, 0, 2, 1] }
  };
  // 📏🍒🍑 boy / göğüs / kalça ağırlıkları (sıra traits.js Height / Boob Size / Butt Size); sadece 🎲 rastgele ve özelliksiz boy gösterimi
  const ORIGIN_SIZE = {
    'Türk': { height: [1, 3, 4, 2, 1], boob: [1, 2, 4, 4, 2, 1], butt: [1, 2, 4, 4, 2, 1] },
    'Latin': { height: [2, 4, 4, 1, 1], boob: [1, 2, 3, 4, 3, 2], butt: [0, 1, 2, 4, 4, 3] },
    'Akdeniz': { height: [1, 3, 4, 2, 1], boob: [1, 2, 4, 4, 2, 1], butt: [1, 2, 4, 4, 2, 1] },
    'Fransız': { height: [1, 2, 4, 3, 1], boob: [2, 4, 4, 2, 1, 1], butt: [1, 3, 4, 3, 1, 1] },
    'Slav': { height: [1, 1, 3, 4, 2], boob: [1, 2, 3, 4, 3, 2], butt: [1, 2, 4, 3, 2, 1] },
    'Kuzey Avrupa': { height: [0, 1, 3, 4, 3], boob: [1, 2, 4, 4, 2, 1], butt: [1, 3, 4, 3, 1, 1] },
    'Anglo': { height: [1, 2, 4, 3, 1], boob: [1, 2, 3, 4, 3, 2], butt: [1, 2, 4, 3, 2, 1] },
    'Doğu Asya': { height: [3, 5, 3, 1, 0], boob: [4, 5, 3, 1, 1, 0], butt: [3, 5, 3, 1, 1, 0] },
    'Arap': { height: [2, 4, 4, 2, 1], boob: [1, 2, 3, 4, 3, 2], butt: [1, 2, 3, 4, 3, 2] }
  };
  Object.keys(ORIGIN_SIZE).forEach(k => Object.assign(ORIGIN_LOOK[k], ORIGIN_SIZE[k]));
  // 👁️〰️👃🙂💋🤨✨ göz şekli / saç dokusu / burun / yüz / dudak / kaş / elmacık ağırlıkları (sıra traits.js Eye Shape / Hair Texture / Nose / Face Shape / Lip Shape / Brows / Cheekbones)
  // 🎲 rastgele oluşturma + 🧍 figür çizimi (özellik seçilmemişse figure.js look → Stories.originW); kalıp değil eğilim: her kökende her şekil çıkabilir
  const ORIGIN_FACE = {
    'Doğu Asya': { eyes: [2, 1, 2, 4, 1, 7], htex: [8, 2, 0, 0], nose: [4, 4, 2, 0, 1, 1], face: [3, 4, 2, 1, 0, 2], lips: [2, 4, 2, 1, 1, 1, 0], brows: [1, 3, 1, 1, 4], cheeks: [3, 2, 3] },
    'Arap': { eyes: [6, 2, 3, 1, 2, 0], htex: [3, 4, 3, 1], nose: [1, 0, 3, 4, 1, 0], face: [4, 1, 2, 1, 2, 2], lips: [0, 3, 4, 2, 1, 1, 0], brows: [0, 2, 6, 3, 1], cheeks: [3, 2, 2] },
    'Türk': { eyes: [5, 3, 2, 2, 2, 0], htex: [4, 4, 2, 0], nose: [1, 1, 4, 3, 1, 1], lips: [1, 4, 3, 2, 1, 1, 0], brows: [0, 3, 4, 3, 1] },
    'Latin': { eyes: [5, 4, 1, 2, 2, 0], htex: [3, 4, 3, 1], nose: [2, 2, 3, 1, 2, 1], face: [3, 3, 2, 1, 1, 1], lips: [0, 2, 4, 4, 1, 2, 0], brows: [0, 3, 4, 3, 1] },
    'Akdeniz': { eyes: [5, 3, 2, 2, 2, 0], htex: [3, 4, 2, 0], nose: [1, 1, 4, 3, 1, 1], lips: [1, 3, 4, 2, 1, 1, 0], brows: [0, 3, 4, 3, 1] },
    'Fransız': { htex: [5, 4, 1, 0], nose: [2, 2, 3, 1, 0, 3], face: [4, 1, 3, 1, 2, 1], lips: [2, 4, 2, 1, 2, 1, 0] },
    'Slav': { eyes: [3, 4, 2, 3, 1, 1], htex: [6, 3, 1, 0], nose: [2, 3, 3, 1, 0, 3], face: [3, 2, 2, 1, 1, 4], brows: [2, 4, 1, 2, 2], cheeks: [5, 1, 1] },
    'Kuzey Avrupa': { eyes: [3, 4, 2, 2, 2, 0], htex: [6, 3, 1, 0], nose: [1, 2, 5, 1, 0, 2], face: [3, 1, 2, 3, 3, 1], lips: [3, 4, 1, 1, 1, 1, 0], brows: [3, 4, 1, 1, 2], cheeks: [4, 2, 1] },
    'Anglo': { htex: [5, 3, 2, 0], nose: [2, 3, 3, 1, 0, 3], lips: [2, 4, 2, 1, 1, 1, 0] }
  };
  Object.keys(ORIGIN_LOOK).forEach(k => Object.assign(ORIGIN_LOOK[k], { eyes: [4, 3, 2, 2, 2, 0], htex: [5, 3, 2, 0], nose: [2, 1, 4, 1, 1, 1], face: [4, 2, 2, 1, 1, 1], lips: [1, 4, 2, 1, 1, 1, 0], brows: [1, 4, 1, 2, 1], cheeks: [2, 3, 2] }, ORIGIN_FACE[k] || {}));
  const lookW = (c, g) => (ORIGIN_LOOK[(Stories.World && c && Stories.World.regionOf(c.city)) || ''] || {})[g];
  Stories.originW = lookW;
  const wPick = (w, r) => { let x = r * w.reduce((a, b) => a + b, 0); const i = w.findIndex(v => (x -= v) < 0); return i < 0 ? w.length - 1 : i; };
  // kökene göre sabit (id hash'li) değer: map dizi ise değerin kendisi, nesne ise Türkçe karşılığı; köken yoksa ''
  const cmLookV = (c, g, map) => { const w = lookW(c, g); if (!w) return ''; const ks = Array.isArray(map) ? map : Object.keys(map), k = ks[wPick(w, cmNum(c, 'lk' + g, 1000) / 1000)]; return Array.isArray(map) ? k : map[k]; };
  const CM_MARKS = { Freckles: 'Çil', Dimples: 'Gamze', 'Beauty Mark': 'Güzellik beni', Tattoo: 'Dövme', 'Nose Piercing': 'Burun piercing', 'Navel Piercing': 'Göbek piercing', 'Nipple Piercing': 'Meme piercing', 'Tongue Piercing': 'Dil piercing', 'Septum Piercing': 'Septum piercing', 'Lip Piercing': 'Dudak piercing', 'Eyebrow Piercing': 'Kaş piercing', 'Cartilage Piercing': 'Kıkırdak piercing', Glasses: 'Gözlük', Braces: 'Diş teli' };
  const CM_LIPS = { Thin: 'İnce', Natural: 'Doğal', Full: 'Dolgun', Plump: 'Etli', 'Heart-shaped': 'Kalp şeklinde', Wide: 'Yayvan', Filler: 'Dolgulu' };
  const CM_LEGS = { Slim: 'İnce', Toned: 'Fit', 'Thick Thighs': 'Kalın butlu', Long: 'Uzun' };
  const CM_WAIST = { Tiny: 'Daracık', Slim: 'İnce', Average: 'Normal', Wide: 'Kalın' };
  const CM_STYLE = { Casual: 'Gündelik', Elegant: 'Şık', Sporty: 'Sportif', Goth: 'Gotik', Girly: 'Feminen', Business: 'İş kadını' };
  // 👁️👓💅🚬 (traits.js eyecolor / accessory / care / habit)
  const CM_EYE_T = { Brown: 'Kahverengi', Hazel: 'Ela', Green: 'Yeşil', Blue: 'Mavi', Black: 'Siyah', Honey: 'Bal rengi' };
  const CM_ACC = { Earrings: 'Küpe', 'Hoop Earrings': 'Halka küpe', 'Drop Earrings': 'Sallantılı küpe', 'Pearl Earrings': 'İnci küpe', 'Ear Cuff': 'Kulak kafesi', Necklace: 'Kolye', 'Pearl Necklace': 'İnci kolye', 'Initial Necklace': 'Harf kolye',
    Locket: 'Kalp madalyon', 'Layered Chains': 'Katmanlı zincir', 'Statement Necklace': 'Gösterişli gerdanlık', Choker: 'Choker', Bracelet: 'Bilezik', Anklet: 'Halhal', Rings: 'Yüzükler', Watch: 'Kol saati',
    'Belly Chain': 'Göbek zinciri', 'Navel Dangle': 'Sallantılı göbek piercing', 'Nipple Rings': 'Meme ucu halkası', 'Nipple Chain': 'Meme ucu zinciri', 'Hair Clip': 'Saç tokası', 'Hair Ribbon': 'Saç kurdelesi', 'Hair Flower': 'Saçta çiçek', Hairpins: 'Saç firketeleri' };
  const CM_CARE = { Manicure: 'Manikürlü', 'Long Nails': 'Uzun tırnak', 'Natural Nails': 'Doğal tırnak', 'Heavy Makeup': 'Yoğun makyaj', 'Light Makeup': 'Hafif makyaj', 'No Makeup': 'Makyajsız', 'Lash Extensions': 'Kirpik uzatma', 'Skincare Routine': 'Cilt bakımı', 'Perfume Lover': 'Parfüm tutkunu' };
  const CM_HABIT = { Smoker: 'Sigara içer', Vaper: 'Elektronik sigara', 'Social Drinker': 'Sosyal içici', 'Non-Drinker': 'İçki içmez', 'Coffee Addict': 'Kahve bağımlısı', 'Gym Regular': 'Spor salonu müdavimi', Gamer: 'Oyun sever', Bookworm: 'Kitap kurdu', 'Party Lover': 'Parti sever', 'Early Bird': 'Sabahçı', 'Night Owl': 'Gece kuşu' };
  const cmMulti = (c, map) => (c.traits || []).filter(t => map[t]).map(t => map[t]).join(' · ');
  // 🙂 yüz + 💇 saç dokusu / modeli (v1238, traits.js faceshape … hairstyle): profil kartında seçiliyse gösterilir
  const CM_FACE = { 'Face Shape': { Oval: 'Oval yüz', Round: 'Yuvarlak yüz', Heart: 'Kalp yüz', Square: 'Köşeli yüz', Long: 'Uzun yüz', Diamond: 'Elmas yüz' },
    'Eye Shape': { Almond: 'Badem göz', Round: 'İri göz', Hooded: 'Düşük kapak', Upturned: 'Çekik uçlu göz', Downturned: 'Düşük uçlu göz', Monolid: 'Tek kapak' },
    Nose: { Small: 'Küçük burun', Button: 'Kalkık uçlu küçük burun', Straight: 'Düz burun', Roman: 'Kemerli burun', Wide: 'Geniş burun', Upturned: 'Kalkık burun' },
    Brows: { Thin: 'İnce kaş', Natural: 'Doğal kaş', Thick: 'Kalın kaş', Arched: 'Kavisli kaş', Straight: 'Düz kaş' },
    Cheekbones: { High: 'Belirgin elmacık', Soft: 'Yumuşak elmacık', Full: 'Dolgun yanak' },
    Chin: { Pointed: 'Sivri çene', Round: 'Yuvarlak çene', Square: 'Köşeli çene', Cleft: 'Gamzeli çene' } };
  const CM_HTEX = { Straight: 'Düz', Wavy: 'Dalgalı', Curly: 'Kıvırcık', Coily: 'Sık kıvırcık' };
  const CM_HSTY = { Loose: 'Açık saç', Ponytail: 'At kuyruğu', 'High Ponytail': 'Yüksek at kuyruğu', Bun: 'Topuz', Braid: 'Örgü', 'Half-up': 'Yarım toplu', Pigtails: 'İki yandan',
    Afro: 'Afro', 'Box Braids': 'İnce örgüler', 'Space Buns': 'İki topuz', 'Twin Tails': 'Yüksek iki yandan', 'Side Ponytail': 'Yandan at kuyruğu',
    'Drill Curls': 'Burgu bukleler', 'Crown Braid': 'Taç örgü', 'Fishtail Braid': 'Balık sırtı örgü', 'Hime Cut': 'Hime kesim', 'Wolf Cut': 'Wolf cut', 'Bubble Ponytail': 'Balon at kuyruğu', 'Wet Slicked': 'Islak, geriye taranmış', 'Messy Bun': 'Çubuklu dağınık topuz' };
  const CM_HDYE = { Ombre: 'Ombre uçlar', 'Two-tone': 'İki renkli saç', Peekaboo: 'Alt katı boyalı', Streaks: 'Renkli röfle' };
  const cmFace = c => Object.keys(CM_FACE).map(g => CM_FACE[g][cmTrait(c, g)]).filter(Boolean).join(' · ');
  const cmHairSt = c => [CM_HTEX[cmTrait(c, 'Hair Texture')], CM_HSTY[cmTrait(c, 'Hairstyle')], CM_HDYE[cmTrait(c, 'Hair Dye')]].filter(Boolean).join(' · ');
  // 🎂 Age özelliği → yaş aralığı; 🎲 rastgele yaşla uyumlu seçer
  const AGE_R = { '18–21': [18, 21], '22–25': [22, 25], '26–30': [26, 30], '31–35': [31, 35], '36+': [36, 45] };
  // 🦵⏳ seçilmediyse kiloya uygun (W_RULES'a aykırı olmayan), id'ye göre sabit değer
  const CM_LEGS_W = { 'Very Thin': ['Slim', 'Long', 'Toned'], Thin: ['Slim', 'Long', 'Toned'], Curvy: ['Thick Thighs', 'Toned', 'Long'], Chubby: ['Thick Thighs', 'Long', 'Toned'], Overweight: ['Thick Thighs', 'Long', 'Toned'] };
  const CM_WAIST_W = { 'Very Thin': ['Tiny', 'Slim', 'Average'], Thin: ['Tiny', 'Slim', 'Average'], Curvy: ['Slim', 'Average'], Chubby: ['Average', 'Wide', 'Slim'], Overweight: ['Average', 'Wide'] };
  const cmLegs = c => CM_LEGS[cmTrait(c, 'Legs')] || CM_LEGS[cmPick(c, 'bc', CM_LEGS_W[cmTrait(c, 'Weight')] || Object.keys(CM_LEGS))];
  const cmWaist = c => CM_WAIST[cmTrait(c, 'Waist')] || CM_WAIST[cmPick(c, 'bl', CM_WAIST_W[cmTrait(c, 'Weight')] || Object.keys(CM_WAIST))];
  // 💇‍♀️ saç rengi / ✂️ saç boyu: özellik, yoksa köken ağırlıklı / id'ye göre sabit değer (profil kartı ve şehir aynı)
  const cmHairC = c => CM_HAIR[cmTrait(c, 'Hair Color')] || cmLookV(c, 'hair', CM_HAIR) || cmPick(c, 'sa', ['Sarı', 'Kumral', 'Siyah', 'Kızıl', 'Açık kahve', 'Koyu kahve', 'Platin sarı', 'Bal köpüğü']);
  const cmHlen = c => CM_HLEN[cmTrait(c, 'Hair Length')] || CM_HLEN[cmPick(c, 'sb', ['Short', 'Shoulder', 'Long', 'Long', 'Very Long'])];
  const ageOk = (v, a) => { const r = AGE_R[String(v).replace(/^[^:]+:\s*/, '')]; return !a || !r || (+a >= r[0] && +a <= r[1]); };
  // 🧩 karakterin ek alanları (Boy, Kilo, Göz rengi…) kartta özellik/rastgele değerin önüne geçer
  const CM_FIELD = { boy: 'Boy', kilo: 'Kilo', 'göz': 'Göz', 'göz rengi': 'Göz', 'saç': 'Saç', 'saç rengi': 'Saç', 'saç boyu': 'Saç boyu', ten: 'Ten', 'ten rengi': 'Ten', 'vücut': 'Vücut', 'vücut tipi': 'Vücut' };
  const cmFieldKey = f => f.type !== 'toggle' && CM_FIELD[String(f.label || '').toLocaleLowerCase('tr').trim()];
  const cmFields = c => {
    const o = {};
    if (c.fields) charFields().forEach(f => { const k = cmFieldKey(f), v = k && cfValue(f, c.fields[f.id]); if (v) o[k] = /^\d+(\.\d+)?$/.test(v) && (k === 'Boy' || k === 'Kilo') ? `${v} ${k === 'Boy' ? 'cm' : 'kg'}` : v; });
    return o;
  };
  function cmBody(c) {
    const fd = cmFields(c), fh = parseInt(fd.Boy, 10);
    const hr = CM_HEIGHT[cmTrait(c, 'Height') || cmLookV(c, 'height', Object.keys(CM_HEIGHT))], h = fh > 0 ? fh : hr ? hr[0] + cmNum(c, 'boy', hr[1]) : 155 + cmNum(c, 'boy', 26), boob = +cmTrait(c, 'Boob Size') || 0, butt = cmTrait(c, 'Butt Size'), pus = cmTrait(c, 'Pussy Size'), an = cmTrait(c, 'Anal Size'), ex = cmTrait(c, 'Experience');
    const big = ['L', 'XL'].includes(butt), small = ['XS', 'S'].includes(butt), w = cmTrait(c, 'Weight');
    // ⚖️ Weight seçildiyse kilo ondan (vücut kitle endeksi × boy²), yoksa boy ve bedenden tahmin
    const kg = CM_BMI[w] ? Math.round(CM_BMI[w] * (h / 100) ** 2 + cmNum(c, 'kg', 5) - 2) : Math.round(h - 112 + (boob ? (boob - 80) / 4 : 0) + (big ? 5 : small ? -4 : 0) + cmNum(c, 'kg', 7) - 3);
    const hl = cmHlen(c), mk = (c.traits || []).filter(t => CM_MARKS[t]).map(t => CM_MARKS[t]), imB = (c.traits || []).includes('Breast Implants'), imK = (c.traits || []).includes('Butt Implants');
    const shape = CM_BTYPE[cmTrait(c, 'Body Type')] || CM_WEIGHT[w] || (boob >= 90 || big ? 'Kıvrımlı' : small && boob && boob <= 75 ? 'Minyon' : cmPick(c, 'vu', ['Fit', 'İnce', 'Atletik', 'Balık etli', 'Kum saati']));
    const rows = [['📏', 'Boy', h + ' cm'], ['⚖️', 'Kilo', kg + ' kg'], ['✨', 'Vücut', shape],
      ['💇‍♀️', 'Saç', cmHairC(c)], hl && ['✂️', 'Saç boyu', hl], (v => v && ['🎀', 'Saç modeli', v])(cmHairSt(c)), (v => v && ['🙂', 'Yüz', v])(cmFace(c)),
      ['👁️', 'Göz', CM_EYE_T[cmTrait(c, 'Eye Color')] || cmLookV(c, 'eye', CM_EYE) || cmPick(c, 'go', CM_EYE)], ['🧴', 'Ten', CM_SKIN[cmTrait(c, 'Skin Tone')] || cmLookV(c, 'skin', CM_SKIN) || cmPick(c, 'te', ['Beyaz', 'Buğday', 'Bronz', 'Esmer', 'Porselen'])],
      (v => v && ['💋', 'Dudak', v])(CM_LIPS[cmTrait(c, 'Lip Shape')]), ['🦵', 'Bacak', cmLegs(c)],
      ['⏳', 'Bel', cmWaist(c)], (v => v && ['👗', 'Tarz', v])(CM_STYLE[cmTrait(c, 'Style')]),
      mk.length && ['✨', 'Detay', mk.join(' · ')],
      (v => v && ['👓', 'Aksesuar', v])(cmMulti(c, CM_ACC)), (v => v && ['💅', 'Bakım', v])(cmMulti(c, CM_CARE)), (v => v && ['🚬', 'Alışkanlık', v])(cmMulti(c, CM_HABIT)),
      (boob || imB) && ['🍒', 'Göğüs', [boob && `${boob} ${CM_CUP[boob] || ''}`.trim(), imB && '💉 Silikon'].filter(Boolean).join(' · ')], (butt || imK) && ['🍑', 'Kalça', [butt, imK && '💉 Silikon'].filter(Boolean).join(' · ')], pus && ['🌸', 'Vajina', CM_SIZE[pus] || pus], an && ['🍑', 'Anal', CM_SIZE[an] || an],
      ex && ['🔥', 'Deneyim', CM_EXP[ex] || ex],
      (c.fields || {}).hamile && ['🤰', 'Karın', `${BELLY[bellyOf(c)] || 'henüz belli değil'} · ${Math.max(1, pregWeek(c))}. hafta`],
      (c.kids || []).length && ['👶', 'Çocuk', c.kids.map(k => `${k.sex === 'erkek' ? '💙' : k.sex === 'kız' ? '🎀' : '👶'} ${k.name || 'isimsiz'}`).join(' · ')]].filter(Boolean).map(r => fd[r[1]] ? [r[0], r[1], fd[r[1]]] : r);
    if (fd['Saç boyu'] && !rows.some(r => r[1] === 'Saç boyu')) rows.splice(rows.findIndex(r => r[1] === 'Saç') + 1, 0, ['✂️', 'Saç boyu', fd['Saç boyu']]);
    return rows;
  }
  // 🛡️ kondom şartı: ✅ izinlerden (Nothing / hap / sabah hapı / dışarı boşalma yoksa kondom şart)
  function cmProt(c) {
    const low = s => String(s || '').toLocaleLowerCase('tr').trim(), a = t => feelEvents(c.allows || []).some(e => low(e.title) === t);
    const nothing = a('nothing'), pill = a('control pill'), morning = a('morning-after pill'), pull = a('pull-out method');
    return { need: !nothing && !pill && !morning && !pull, inside: nothing || pill || morning, nothing, pill, morning, pull };
  }
  // kondom şartlılar içe boşalmadan hiç bahsetmez: iki ayrı kondom kuralı satırı
  const CM_KON = [['Kondom şartım vardır.', 'Kondomsuz görüşme yapmıyorum, sağlığım her şeyden önce gelir.'], ['Kondomsuz asla.', 'Bu konuda pazarlık yok, ısrar edenle görüşmem biter.'],
    ['Kondom olmadan olmaz.', 'Kendime de sana da saygım var; korunmadan hiçbir şey yapmam.'], ['Güvenli olmayan ilişkiye girmem.', 'Kuralım net: kondom her zaman, her pozisyonda.'],
    ['Kondom benim kırmızı çizgim.', 'Gerisini konuşuruz ama bunu değil 🛡️'], ['Önce kondom, sonra keyif.', 'Takılmadan başlamıyoruz, sonrası tamamen senin 😏'],
    ['Korunmasız görüşme yok.', 'Ne kadar ücret teklif edersen et, kuralım değişmez.'], ['Sağlığım her şeyden önemli.', 'Kondomsuz teklifler hiç cevapsız kalır.'],
    ['Kondomu ben getiririm.', 'Çantamda her zaman var; senin düşünmene bile gerek yok 💋'], ['Kondom şart, tartışmaya kapalı.', 'Bunu kabul eden beyler benimle çok mutlu ayrılır.'],
    ['Kurallarım temiz ve net.', 'Kondom takılmadan tek adım atmam, buna uyan herkese kapım açık.'], ['Kondom = huzur.', 'İkimizin de aklı rahat olsun, keyfimiz ona göre artsın 😘'],
    ['Kondomsuz isteyenler yazmasın.', 'Mesajı görür görmez engellerim, kusura bakma 🙅‍♀️'],
    ['Kondom olmadan kapımı açmam.', 'Önce kondomu görürüm, sonra seni içeri alırım 😏'], ['Korunma benim için pazarlık konusu değil.', 'İstediğin kadar fiyat artır, cevabım aynı.'],
    ['Kondomsuz seans yok, hiç olmadı.', 'Yıllardır bu işi yapıyorum ve kuralımı hiç bozmadım.'], ['Kondom şart, sevgilim bile olsan.', 'Kimseye ayrıcalık yok, kusura bakma 💋'],
    ['Güvenlik önce gelir.', 'Kondom takılı değilse ben de soyunmam.'], ['Kondomsuz olmaz tatlım.', 'Ama kondomla yapamayacağım şey yok, söz 😈']];
  const CM_KON2 = [['Kondomu ben takarım.', 'Ağzımla takmamı istersen o ayrı bir keyif 😈'], ['Her seansta yeni kondom.', 'Pozisyon değiştirdikçe değiştirmeyi bile isterim, titizimdir.'],
    ['Oralda da kondom isterim.', 'Kuralım baştan sona aynı, istisnası yok.'], ['Kondom çeşitlerim var.', 'Çilekli, ince, tırtıklı… seçim senin 🍓'],
    ['Çıkarmaya kalkarsan seans biter.', 'Gizlice çıkarmak gibi numaralar bende tutmaz.'], ['Kondomla da çok iyiyim.', 'Merak etme, hiçbir şeyi hissetmeden geçmeyeceksin 🔥'],
    ['Kendi kondomunu getirebilirsin.', 'Ama açılmamış olsun, kontrol ederim 😏'], ['Lateks alerjin varsa söyle.', 'Lateksiz kondom da bulundururum, sorun değil.'],
    ['Kondom takmak ön sevişmenin parçası.', 'Bunu da bir oyuna çeviririm, sıkılmazsın 😘'], ['Hijyen benim için şart.', 'Duş, temiz çarşaf, kondom; üçü de olmazsa olmaz.'],
    ['İkinci tur da kondomla.', 'Her seferinde yenisi, buna dikkat ederim.'],
    ['Kondomlu ama doyumsuz.', 'Lastik araya girer, tutku girmez 🔥'], ['Isıtıcı jelli kondom getiririm.', 'Hissetmediğini söyleyen olmadı 😏'],
    ['Kondomu dişlerimle açarım.', 'O küçük gösteriyi seveceksin 😈'], ['Kondom bitince seans da biter.', 'Yanında yedek getir, uzun sürsün istiyorsan 😉'],
    ['Geciktiricili kondomlarım var.', 'Daha uzun dayanırsın, ikimiz de kazanırız 🥵'], ['Kondomla da çılgınca severim.', 'Merak etme, sınır sadece o; gerisi serbest.']];
  // 🛡️ kondomla final: kondomun içine boşalma (2. ve 3. satır havuzuna karışır)
  const CM_KONC = [['Kondoma doldur neyin varsa.', 'Son damlana kadar, ben de içimde hissederim 😈'], ['İçimde kondomuma doldurabilirsin.', 'Çıkmana gerek yok, en derinde kal 🥵'],
    ['Hamileliğimi engellerken istediğin kadar rahatla.', 'Kondom görevini yapar, sen keyfine bak 😏'], ['Kondomun içine boşal, korkma.', 'İçimde zonkladığını hissetmeye bayılırım 💦'],
    ['Kondomlu ama sonuna kadar içimde.', 'Son anda çıkmak yok, kondom var zaten 😘'], ['Kondomu doldurduğunu görmek isterim.', 'Sonra çıkarıp sana gösteririm 😈'],
    ['Kondom sayesinde dışarı çıkmana gerek yok.', 'En derinde bitir, gerisini düşünme.'], ['Her turda yeni kondom, her turda dolu dolu.', 'Kaç tane dolduracaksın bakalım? 😏'],
    ['İçimde boşalırken kondom seni korur, ben seni sararım.', 'İkimiz de rahat, ikimiz de mutlu 💋'], ['Kondomu doldur, sonra ağzımla temizlerim.', 'Hiçbir şey boşa gitmesin 😈'],
    ['Kondomlu creampie benim özel hizmetim.', 'Hissettirir, ama riske atmaz 🛡️'], ['Bırak kondom dolsun, ben hiç kıpırdamam.', 'Bacaklarımla seni bırakmam 🥵'],
    ['Kondomun içine istediğin kadar.', 'Ne kadar çok o kadar iyi, gururlanırım 😏'], ['Kondom takılıyken en derine boşal.', 'Hamilelik derdi yok, sadece zevk 💦'],
    ['Dolu kondomu bağlayıp hatıra veririm.', 'Şaka… belki de değil 😈'], ['Kondom sayesinde içimde patlayabilirsin.', 'O sıcaklığı lastiğin arkasından bile hissederim 🔥']];
  // 🛡️ üçüncü kural satırı (kondom şartlılar): hijyen, sınırlar, tarz; içe boşalmadan bahsetmez
  const CM_KON3 = [['Önce duş, sonra her şey.', 'Temizliğe çok önem veririm; havlu ve şampuan bende.'], ['Düzenli test yaptırırım.', 'Sonuçlarım temiz; senden de aynı özeni beklerim.'],
    ['Öpüşmek serbest.', 'Kondom aşağıda, dudaklarım yukarıda; ikisi de seni bekliyor 💋'], ['Sarhoş müşteri kabul etmem.', 'Bir kadeh tamam, fazlası seansı bitirir.'],
    ['Kayıt ve fotoğraf yok.', 'Gizlilik ikimiz için de önemli 🤫'], ['Geç kalırsan süre senden düşer.', 'Dakik beyleri ödüllendiririm 😏'],
    ['Sert olabilir, kaba olamaz.', 'Saç çekmek serbest, saygısızlık değil.'], ['Dokunmak serbest, iz bırakmak yok.', 'Morluk ve ısırık izi istemem, anlayışın için teşekkürler.'],
    ['Mekan temiz ve güvenli olmalı.', 'Ev ya da otel; çarşaflar tertemiz olsun.'], ['Ödeme seanstan önce.', 'Sonra kafamız rahat, sadece keyfe bakarız 💋'],
    ['Parfüm ve temiz nefes şart.', 'Ben mis gibi kokarım, sen de öyle gel 😘'], ['Hayır dediğimde durursun.', 'Gerisinde çok cömertim, söz veriyorum.']];
  // 🔥 kondomsuz olanların ilk satırı: önlemine göre (hap / sabah hapı / dışarı boşalma / hiçbir şey)
  const CM_NOKON = {
    pill: [['Kondom şartım yoktur.', 'Doğum kontrol hapı kullanıyorum, içi rahat olsun.'], ['Kondoma gerek yok.', 'Hapımı her gün aksatmadan içiyorum 💊'], ['Kondomsuz görüşürüm.', 'Hap kullanıyorum, tenini tenimde hissetmek istiyorum.'],
      ['Lastik yok, sadece biz.', 'Doğum kontrolüm var, kafana takma 😏'], ['Kondom mu? Hiç sevmem.', 'Hap içiyorum, doğalı her zaman daha güzel 🔥']],
    morning: [['Kondom şartım yoktur.', 'Gerekirse ertesi sabah hap alırım.'], ['Kondomsuz olur.', 'Sabah hapım çantamda, risk almam.'], ['Kondoma gerek yok.', 'Sonrasını ben hallederim, sen sadece keyfine bak 😘'],
      ['Doğal severim.', 'Ertesi sabah bir hap, mesele kalmaz.'], ['Kondomsuz, rahat.', 'Acil durum hapım her zaman yanımda 💊']],
    pull: [['Kondom şartım yoktur.', 'Kondomsuz olur ama sonunda dışarı boşalman şartıyla.'], ['Kondomsuz görüşürüm.', 'Tek kuralım: son anda çık 😏'], ['Lastik istemem.', 'Ama zamanlamana güveniyorum, dışarıya bırak.'],
      ['Kondomsuz, ama dikkatli.', 'Yaklaştığında söyle, gerisini ben ayarlarım.'], ['Doğal olsun.', 'Sonunda karnıma ya da göğsüme, sen seç 😈'],
      ['Kondom yok, kontrol sende.', 'Son anda çekilmeyi bilen beyleri tercih ederim 😉'], ['Doğal ama sorumlu.', 'Lastiksiz olur; boşalırken dışarıda olacaksın.'],
      ['Tenime boşalmak serbest.', 'İçime değil; kondomsuzluğun tek şartı bu 💦'], ['Kondomsuz, son anda dışarı.', 'Bunu yapabileceğine eminsen buyur 😏']],
    nothing: [['Kondom şartım yoktur.', 'Hiçbir şey kullanmasan da olur 😈'], ['Hiçbir önlem istemem.', 'Ne kondom ne başka bir şey, sadece sen ve ben 🔥'], ['Kondom mu? Unut onu.', 'Tamamen çıplak, tamamen doğal 😈'],
      ['Kuralım yok.', 'Kondomsuz, hapsız; ne olacaksa olsun 🥵'], ['Tenimle tenin arasında hiçbir şey olmasın.', 'Böylesi çok daha güzel, sen de göreceksin 😏']]
  };
  const CM_NOIN = [['İçe boşalmaya izin vermiyorum.', 'Lütfen ısrar etmeyin, bu konuda kesinim.'], ['İçime boşalmak yok.', 'Son anda çıkmazsan seans orada biter.'], ['İçime asla.', 'Kondomsuz olur ama final hep dışarıda 😏'],
    ['İçe boşalma kırmızı çizgim.', 'Yüzüme, göğsüme, ağzıma… ama içime değil.'], ['Dışarı boşalman şart.', 'Bunu baştan söylüyorum ki sonra sürpriz olmasın.'], ['İçime bırakırsan bir daha görüşmeyiz.', 'Kuralım net, gerisi serbest 💋'],
    ['Final dışarıda, istisnasız.', 'Göğsüme, karnıma, kalçama; nereyi seçersen orası senin 😏'], ['İçim sadece bana ait.', 'Kondomsuz görüşürüm ama içime bırakmak bir ayrıcalık, kimseye vermem.'],
    ['Son anda çekilmeyi bilmiyorsan yazma.', 'Kontrolüne güvenmediğim beyle görüşmem 🙅‍♀️'], ['Gelmeden önce haber ver.', 'Ben çekilirim, sen de ağzıma ya da göğsüme bitirirsin 💋'],
    ['İçime boşalma ücretle bile yok.', 'Bazı şeyler satılık değil, kusura bakma.'], ['Dışarı boşal, ben izlerim.', 'Tenimde parlarken görmek bana yeter 😈'],
    ['Yüzüm serbest, içim kapalı.', 'Hangisini seçeceğini çok merak ediyorum 😏'], ['Kazara içime olursa seans biter.', '"Kaçırdım" bahanesini çok duydum, inanmıyorum.'],
    ['İçime değil, üstüme.', 'Sıcaklığını tenimde hissetmek de çok güzel 💦'], ['Kalçamın üstüne bitir.', 'Arkadan gelirken son anda çık; orası en sevdiğim yer 🍑']];
  // 🔥 kondomsuz, içe izin vermeyenlerin üçüncü satırı
  const CM_FREE3 = [['Düzenli test yaptırırım.', 'Kondomsuz görüştüğüm için sağlığıma çok dikkat ederim.'], ['Senden de temiz sonuç isterim.', 'Güven karşılıklı olmalı 😘'],
    ['Önce duş, sonra her şey.', 'Temizlik benim için kondom kadar önemli.'], ['Dışarı boşalınca temizlerim.', 'Islak mendil ve havlu hep yanımda.'], ['Ağzıma boşalmak serbest.', 'İçime değil ama oraya istediğin kadar 😈'],
    ['Kayıt ve fotoğraf yok.', 'Gizlilik ikimiz için de önemli 🤫'],
    ['Göğüslerime boşalmayı severim.', 'Sonra ellerimle yayarım, izle 😈'], ['Yüzüme boşalmak serbest.', 'Gözlerimi kapatırım, gerisi senin eserin 💦'],
    ['Islak mendil benden.', 'Dışarı boşaldıktan sonra temizlik de keyfin parçası.'], ['Son anda ağzıma alırım.', 'Çekildiğin an dudaklarım hazırda bekler 💋'],
    ['Sırtıma bırakabilirsin.', 'Arkadan bitirirken çıkıp belime dök 🍑'], ['Ayaklarıma da olur.', 'Fetişin varsa çekinme, söyle yeter 😏']];
  // 💦 içe izin verenlerin üçüncü satırı: istekliliğe göre (0 razı, 1 nötr, 2 çok istekli)
  const CM_INS3 = [
    [['İçimden akarsa biraz bekle.', 'Toparlanmam için bana bir dakika ver 🙈'], ['Sonrasında hemen duşa girerim.', 'Alınma, alışkanlık 😅'], ['Bir seansta bir kere yeter.', 'İkinci turda başka yeri tercih ederim.'],
      ['Önceden söylersen hazırlanırım.', 'Sürprizleri pek sevmem bu konuda.'], ['Ekstra ücreti var.', 'Benim için özel bir şey, karşılığını bekliyorum 💅'],
      ['Sonrasında bir süre dokunma.', 'Hassaslaşırım, biraz nefes almam lazım 🙈'], ['Mendil ve havlu hazır olsun.', 'İçimden akınca telaşlanıyorum, alışık değilim 😅'],
      ['Sadece son turda içime.', 'Öncekiler dışarıda olsun, finali içime bırak.'], ['Gelince yavaşla.', 'Ani olunca irkiliyorum, nazik bitir 🥺']],
    [['İçime boşalınca acele etme.', 'Bir süre öyle kalabiliriz, sorun değil.'], ['Ekstra ücret yok.', 'İçe boşalma seansa dahil.'], ['Kaç tur istersen.', 'Her seferinde içime olabilir, kafana takma.'],
      ['Sonrasında bir duş yeter.', 'Gerisi bende, rahat ol.'], ['Testlerim temiz, önlemim var.', 'İkimizin de içi rahat olsun.'],
      ['İçime boşaldıktan sonra sohbet ederiz.', 'Sarılıp biraz konuşmak seansın parçası 😌'], ['Akarsa da sorun değil.', 'Çarşafı değiştiririz, büyütmeye gerek yok.'],
      ['Her tur içime olabilir.', 'Dinlenip yeniden başlarız, acele yok.'], ['İçime bırakırken durma.', 'Ritmini bozmadan bitirmen en güzeli 😏']],
    [['İçimden taşarken izlemeni isterim.', 'O görüntü beni yeniden tahrik ediyor 😈'], ['Doldurduktan sonra çıkma.', 'İçimde yumuşamanı hissetmek istiyorum 🥵'], ['Kaç tur dayanırsan o kadar.', 'Her damlası içime, bütün gece 💦'],
      ['Sonra külotumu öyle giyerim.', 'Eve senin izinle dönerim 😏'], ['Boşalırken beni öp.', 'O anı dudaklarında yaşamak istiyorum 💋'], ['İçime bırakıp bırakmamayı sorma.', 'Cevap her zaman evet 😈'],
      ['Taşanı parmağımla toplarım.', 'Sonra gözlerinin içine bakarak yalarım 😈'], ['İçimden akmasına izin verme.', 'Bitince kalçamı kaldırırım, hepsi içimde kalsın 🥵'],
      ['Gece boyu dolu kalmak isterim.', 'Sabaha kadar her uyandığında yine içime 💦'], ['Son damlayı bile isterim.', 'Çıkmadan önce bir kez daha it, hepsini ver 😩']]];
  // 💦 içe boşalma: 0 pek istekli değil ama razı, 1 nötr, 2 çok istekli (id'den sabit)
  const CM_INS = [
    [['İçime boşalabilirsin… ama.', 'Pek sevdiğim bir şey değil açıkçası; yine de istersen hayır demem.'], ['İçime boşalabilirsin, mecbursan.', 'İlk tercihim değil ama seni kırmak istemem 🙈'],
      ['Olur, içime bırakabilirsin.', 'Çok hevesli değilim, önceden söylersen hazırlanırım.'], ['İçime boşalmana izin veririm.', 'Sonrasında biraz mızmızlanabilirim, kusura bakma 😅'],
      ['İstersen içime, ama bir kere.', 'İkinci turda başka yere boşalmanı tercih ederim.'], ['İçime boşalabilirsin, yavaş ol yeter.', 'Alışık değilim, biraz gerilirim ama idare ederim.'],
      ['Tamam, içime olabilir.', 'Açıkçası dışarıyı tercih ederim ama ısrar edersen razıyım.'], ['İçime bırakmana razıyım.', 'Bunu bir iyilik olarak düşün, karşılığında beni şımart 😏'],
      ['İçime boşalabilirsin, ama söyle önce.', 'Habersiz olunca hoşuma gitmiyor, uyarırsan sorun yok.'],
      ['İçime bırakabilirsin… sanırım.', 'Henüz çok alışık değilim ama senin için denerim 🙈'], ['Olur ama nazik ol.', 'Son anda sert olursan canım yanıyor, yavaş bitir.'],
      ['İçime, ama sadece bir kez.', 'Sonrasında ağzıma ya da göğsüme olsun, olur mu?'], ['Razıyım, ama sonra sarıl.', 'Böyle anlarda biraz duygusallaşırım 🥺'],
      ['İçime boşalman ekstra.', 'Pek yapmadığım bir şey, o yüzden özel 💅'], ['Tamam, bırak içime.', 'Ama bunu sık sık beklemeyesin 😅'],
      ['Mecbursan içime.', 'Yine de dışarısı benim için daha rahat.'], ['İçime olabilir, kondomsuz değil mi?', 'Peki… bu seferlik, sırf sen olduğun için.'],
      ['İçime olabilir, ama acele etme.', 'Hazır olduğumu hissettirdiğimde bitir, yeter.'], ['Bir kere içime, o kadar.', 'Benim için büyük bir adım, değerini bil 🙈'],
      ['İçime bırakırsan sonra sarılacaksın.', 'Bu şartı kabul edersen tamam 🥺']],
    [['İçime boşalabilirsin.', 'Merak etme, önlemimi alırım.'], ['İçe boşalma serbest.', 'Benim için sorun değil, rahat ol.'],
      ['İçime de olur, dışarı da.', 'Hangisi hoşuna giderse; ben ikisine de tamamım.'], ['İçime bırakabilirsin.', 'Bu konuda bir kuralım yok, keyfine bak.'],
      ['İçe boşalmaya açığım.', 'Önlemim var, kafana takma.'], ['İçime boşalman sorun değil.', 'Sonrasında bir duş yeter, gerisi bende.'],
      ['İstersen içime.', 'Ne sen ne ben bir şey kaybederiz 😌'], ['İçe boşalma dahildir.', 'Ekstra ücret yok, seans fiyatına dahil.'],
      ['İçime boşalabilirsin, önemli değil.', 'Bunu büyük bir mesele yapmam, sen nasıl istersen.'],
      ['İçe de dışa da, tercih senin.', 'Ben iki türlü de memnunum 😊'], ['İçime bırakabilirsin, gerek yok sormana.', 'Bu konuda rahatım, sen de rahat ol.'],
      ['İçe boşalma serbest, her turda.', 'Kaç kere istersen, kuralım yok.'], ['İçime boşalınca bir süre kal.', 'Acele etmeye gerek yok, sarılırız.'],
      ['İstersen içime, istersen yüzüme.', 'Son kararı sana bırakıyorum 😏'], ['İçime boşalmak dahil.', 'Kimseye ayrı ücret ödetmem.'],
      ['Benim için normal bir şey.', 'İçime boşal, sonra bir duş alırız beraber 🚿'], ['İçe boşalmada sorun yok.', 'Doktor kontrolüm düzenli, içim rahat.'],
      ['İçime de dışıma da açığım.', 'Seans senin, son karar da senin 😌'], ['İçime boşalmak sorun olmaz.', 'Önlemim tam, konuşmaya bile gerek yok.'],
      ['İçime bırak, rahatla.', 'Bunu bir hizmet değil, keyif olarak görüyorum.']],
    [['İçime boşalabilirsin.', 'Bunu çok severim, hiç çekinme 😏'], ['Lütfen içime boşal 🥵', 'İçimde hissetmek kadar sevdiğim bir şey yok.'],
      ['İçimden başka yere boşalma!', 'Dışarı boşalırsan küserim, ciddiyim 😤💦'], ['Her damlasını içime istiyorum.', 'Son anda bacaklarımla seni bırakmam 😈'],
      ['İçime bırak, sonra bir daha.', 'Bir turla yetinmem, beni doldurana kadar devam 🥵'], ['İçime boşalırken gözlerime bak.', 'O an yüzündeki ifadeyi görmek beni bitiriyor 😍'],
      ['Ne kadar çok o kadar iyi 💦', 'İçimden taşana kadar doldur beni.'], ['İçime boşalman en sevdiğim final.', 'Seansın en güzel anı o, kaçırmak istemem 😏'],
      ['Beni içimden doldur.', '"İçime bırak" diye yalvaracağım, şimdiden söyleyeyim 🙈'],
      ['İçime boşalmazsan seans sayılmaz 😤', 'Bunu bir kural olarak düşün, benim kuralım 💦'], ['Sıcaklığını içimde hissetmeye bayılırım.', 'O an bütün bedenim titriyor 🥵'],
      ['Doldur beni, taşana kadar.', 'Sonra parmaklarımla sana göstereceğim 😈'], ['Her seferinde içime, en derine.', 'Kalçamı tut ve hiç çıkma.'],
      ['İçime bırakırken adımı söyle.', 'O an kulağımda sesini duymak istiyorum 💗'], ['Hamile kalma fantezim var 🙈', 'İçime boşalırken kulağıma fısılda, delirtirsin beni.'],
      ['Dışarı boşalmak bende yasak 😈', 'Son damlasına kadar içime, istisnası yok.'], ['İçime boşal, sonra yine sertleştiririm.', 'İkinci tur da içime olacak, söz 🥵'],
      ['Önden de arkadan da, içime.', 'İkisini de doldurman beni çok mutlu eder 😏'],
      ['İçime boşalmadan gitme.', 'Kapıdan çıkmadan önce beni doldurmuş olacaksın 😈'], ['Her pozisyonda içime.', 'Hangisinde patlarsan patla, yeter ki içimde olsun 🥵'],
      ['İçimi sıcacık doldur.', 'O sıcaklık yayılırken ben de geliyorum 💦']]];
  // 💍 Hotwife ilanlarının kuralları: kararlar cmProt / insT ile aynı, dili kocalı; CM_HW_OPT / CM_HW_TROPHY olay 💔 ya da 🚫 ise çıkmaz
  const CM_HW_KON = [['Kocamın tek şartı kondom.', 'Bana izin verirken bunun sözünü aldı, ben de sözümü tutarım 💍'], ['Kondom, kocamla anlaşmamız.', 'Kondomsuz olursa bu izin biter, pazarlık yok.'],
    ['Çıplak olanı sadece kocam bilir.', 'Sana kondomlusu kalır, ama inan şikayet etmeyeceksin 😏'], ['Kondomsuz sadece evde.', 'O ayrıcalık kocamın; sen lastikle keyfine bak.'],
    ['Kocam sorar, yalan söylemem.', 'Kondom taktı mı diye sorduğunda evet demek istiyorum.'], ['Kondom takmadan başlamam.', 'Kocamın yanına temiz dönmek ikimize de borcum 💋'],
    ['Kuralı kocamla beraber koyduk.', 'Kondom şart; ikimiz de bu sayede rahatız.'], ['Lastik yoksa ben de yokum.', 'Kocam bana güveniyor, o güveni kimseye harcatmam.']];
  const CM_HW_TROPHY = { 'Condom Trophy': [['Kondomu çöpe atma.', 'Düğümleyip çantama koyarım; kocam eve neyle döndüğümü görmek ister 😈'], ['Kullandığın kondom bende kalır.', 'Kocama götüreceğim küçük bir hediye o 🎈']] };
  const CM_HW_NOKON = {
    pill: [['Kocam hapımı bilir.', 'Kondomsuz görüşürüm; bunu onunla konuşup karar verdik 💊'], ['Kondomsuz, kocamın onayıyla.', 'Hapımı içiyorum, o da içi rahat evde bekliyor.'], ['Lastiğe gerek yok.', 'Hapımı kocam bile hatırlatır, evde bu işler düzenlidir 😏']],
    morning: [['Kondomsuz olur, kocam biliyor.', 'Ertesi sabah hapımı alırım, o da yanımda olur 💊'], ['Kondom istemem.', 'Ertesi sabahı kocamla hallederiz, sen keyfine bak.'], ['Kocam çantama hapı kendi koyar.', 'Kondomsuz görüşmeme izin veriyor, gerisi bizim meselemiz 😘']],
    pull: [['Kondomsuz, ama içim kocamın.', 'Anlaşmamız bu: sonunda dışarı çıkacaksın 💍'], ['Lastik yok, son anda çıkarsın.', 'Kocama sözüm var, onu bozdurma.'], ['Kondomsuz görüşürüm, çizgim belli.', 'Kocamın izni dışarı boşalmana kadar, ötesi yok 😏'],
      ['Kondom yok, içim kocamın.', 'Son anda dışarı; anlaşma bu 💍'], ['Lastiksiz, ama sınırlı.', 'Kocam tenime izin verdi, içime değil.']],
    nothing: [['Kocam da ben de önlem istemiyoruz.', 'Kondom yok, hap yok; kararı beraber verdik 🔥'], ['Kondom yok, kocam da istemiyor.', 'Tenimi teninle nasıl hissettiğimi ona da anlatacağım 😈'], ['Hiçbir önlem yok.', 'Ne olursa olsun kocam arkamda, sen rahat ol.']]
  };
  const CM_HW_NOIN = [['İçime boşalmak yok, o kocamın.', 'Sadece ona ait tek şey bu, dokunma 💍'], ['Kocamla tek kırmızı çizgimiz bu.', 'İçime değil; her yere olur, oraya olmaz.'], ['İçim evde kalır.', 'Karnıma ya da göğsüme, gerisini kocama ben anlatırım 😏'],
    ['İçime bırakırsan izin biter.', 'Kocamla sözümüz var, seans da orada biter.'], ['Dışarı boşalman şart.', 'Kocama verdiğim sözü senin yüzünden bozamam.'],
    ['İçimi kocama saklarım.', 'Dışarı boşal; o geceyi onunla tamamlarım 💍'], ['Kocamın tek yasağı bu.', 'Göğsüme, yüzüme, nereye istersen; içime değil.'],
    ['Karnıma bırak, kocam görsün.', 'İz tenimde kalsın, içimde değil 😏'], ['Son anda çık, yüzüğüme dikkat.', 'Kocama verdiğim söz içime boşalmamak 💍']];
  // içe boşalma: 0 razı, 1 nötr, 2 çok istekli (CM_INS ile aynı seviye)
  const CM_HW_INS = [
    [['Kocamla konuştuk, içime olabilir.', 'Bana kalsa dışarısı, ama bu seferlik razıyım 🙈'], ['İçime olabilir, kocam biliyor.', 'Çok hevesli değilim, yine de hayır demem.'], ['İçime bir kere.', 'Kocamla bir kerede anlaştık, ikinci tur başka yere.'],
      ['Kocam izin verdi, ben biraz çekingenim.', 'İçime olabilir ama yavaş ve bir kere 🙈'], ['İçime, ama kocama söyleyeceğim.', 'Bilmesini ister, ben de saklamam.']],
    [['İçe boşalma serbest, kocam biliyor.', 'Önlemim var, onunla da konuştuk.'], ['İçime bırakabilirsin.', 'Kocamla aramızda bu konu sorun değil 😌'], ['Bizim evde bu normal.', 'İçime boşal, sonra duş alır eve dönerim.'],
      ['Kocamla konuştuk, içime olur.', 'Bu bizim için yeni değil, rahat ol 😌'], ['İçe boşalma anlaşmamızda var.', 'Önlemim tam, kocam da biliyor.']],
    [['Eve dolu dönmek isterim.', 'Kocam anlamasın diye değil, anlasın diye 😈'], ['İçime boşal, kocam sorar.', 'Ne kadar bıraktığını ona ben anlatacağım 🥵'], ['Sen bırak, o bulsun.', 'Kocama böyle gitmeyi ikimiz de seviyoruz 💦'],
      ['Beni kocama dolu gönder.', 'Kapıdan girince ilk bakacağı yer orası 😈'], ['İçime boşal, gerisi kocamda.', 'Eve dönünce kalanını o halleder, bilmiş ol 😏']]];
  const CM_HW_RULE = [['Yüzüğüm parmağımda kalır.', 'Evli olduğumu unutmanı istemem, o da oyunun parçası 💍'], ['Kocamla iletişim kurma.', 'Bu iş benimle; onu aramak ya da ona yazmak yok.'], ['Her şeyi kocama anlatırım.', 'Gizlim saklım yok; sen de bunu bilerek gel 😏'],
    ['Sabaha kalacaksam kocama haber veririm.', 'Beni merak etmesin, habersiz kalmam.'], ['Kocam arayınca açarım.', 'Bir dakika sürer, sonra kaldığımız yerden devam 😘'], ['Boynuma iz yok.', 'Kocamla dışarı çıkıyoruz, görünen yere iz istemem.'], ['Kıskançlık yok.', 'Ben evliyim ve mutluyum; bana âşık olma 💋']];
  const CM_HW_OPT = { 'Husband In Room': [['Kocam odada olabilir.', 'Köşedeki koltukta oturur, karışmaz; önceden söylerim 💍'], ['Kocam izlemek isterse izler.', 'Sana da sorarım, sen rahat ol 😏']], 'Compare Talk': [['Sizi kıyaslarım, alınma.', 'Kocamla seni yatakta yüksek sesle karşılaştırırım 😈']] };
  // sysHash benzer id'lerde satırları birbirine bağlıyor (aynı ikili tekrar eder): karıştırıp seç
  const cmHwPick = (c, k, a) => { let h = +sysHash((c.cmRid || c.id) + ':' + k); h = Math.imul(h ^ (h >>> 15), 2246822519); h = Math.imul(h ^ (h >>> 13), 3266489917); return a[((h ^ (h >>> 16)) >>> 0) % a.length]; };
  function cmHwRules(c, p, lv) {
    const no = new Set(feelEvents([...(c.dislikes || []), ...(c.denies || [])]).map(e => e.title)), opt = m => Object.keys(m).filter(t => !no.has(t)).flatMap(t => m[t]);
    const ring = ['💍', ...cmHwPick(c, 'hwr', [...CM_HW_RULE, ...opt(CM_HW_OPT)])];
    if (p.need) return [['🛡️', ...cmHwPick(c, 'hwk', [...CM_HW_KON, ...opt(CM_HW_TROPHY)])], ['🛡️', ...cmHwPick(c, 'hwk2', [...CM_KON2, ...CM_KONC])], ring];
    return [['🔥', ...cmHwPick(c, 'hwn', CM_HW_NOKON[p.pill ? 'pill' : p.morning ? 'morning' : p.pull ? 'pull' : 'nothing'])],
      p.inside ? ['💦', ...cmHwPick(c, 'hwi', CM_HW_INS[lv])] : ['🚫', ...cmHwPick(c, 'hwo', CM_HW_NOIN)], ring];
  }
  function cmRules(c) {
    // 3'te 2'si üçüncü bir kural satırı da yazar (id'den sabit)
    const p = cmProt(c), three = cmNum(c, 'r3', 3) > 0, lv = cmNum(c, 'insT', 3);
    if ((c.fields || {}).hotwife) return cmHwRules(c, p, lv);
    if (p.need) { const k2 = cmPick(c, 'kon2', [...CM_KON2, ...CM_KONC]); return [cmPick(c, 'kon', CM_KON), k2, ...(three ? [cmPick(c, 'kon3', [...CM_KON3, ...CM_KONC].filter(x => x !== k2))] : [])].map(([a, b]) => ['🛡️', a, b]); }
    return [['🔥', ...cmPick(c, 'nk', CM_NOKON[p.pill ? 'pill' : p.morning ? 'morning' : p.pull ? 'pull' : 'nothing'])],
      p.inside ? ['💦', ...cmPick(c, 'ins', CM_INS[lv])] : ['🚫', ...cmPick(c, 'noin', CM_NOIN)],
      ...(three ? [p.inside ? ['💦', ...cmPick(c, 'ins3', CM_INS3[lv])] : ['🔥', ...cmPick(c, 'fr3', CM_FREE3)]] : [])];
  }
  /* 📋 Ayrıntılı kurallar ve izinler (v1099): ilan profillerinde kısa kural satırlarının altında madde madde açıklama.
   * İçe boşalmaya izin vermeyenlerde en ayrıntılısı (nereye, nasıl haber verilir, neden, bozulursa ne olur, ikinci tur, pazarlık, sonrası);
   * kondom şartlılarda kondom ayrıntıları; içe izin verenlerde önlem; 🚫 izin vermediği her olay için bir gerekçe. Hepsi id'den sabit (cmPick). */
  const CM_NI_SPOT = ['karnıma', 'göğüslerime', 'kalçamın üstüne', 'sırtıma', 'uyluklarıma', 'yüzüme', 'ağzıma', 'göbeğimin üstüne', 'boynuma ve göğsümün arasına', 'ayaklarıma'];
  const CM_NI_SIG = ['Yaklaştığında "geliyorum" demen yeter; ben kendimi geri çekerim, sen de tenime bitirirsin.', 'Omzuma iki kere hafifçe vur; o işaret "son an" demek, gerisini ben ayarlarım.',
    'Saçımı hafifçe çek, anlarım. Konuşmana gerek yok; ben kalçamı geri alırım.', 'Adımı söyle. Adımı duyduğum an çekilirim, sen de nereyi seçtiysen oraya bırakırsın.',
    'Gözlerime bak ve başını salla; son anı ikimiz beraber yönetelim.', 'Haber vermeden gelme. Son 10 saniyede söylemen yeterli, ama mutlaka söyle.'];
  const CM_NI_WHY = ['Hap kullanmıyorum ve hamilelik riskini hiçbir koşulda almam. Bu konuda şansa yer yok.', 'İçim sadece bir gün sevdiğim adama ait olacak. Kalan her şey serbest, o kısım değil.',
    'Sağlığım benim için her şeyden önce gelir; kondomsuz görüşsem bile içe boşalma, test sonuçlarına rağmen bende yok.', 'Bir kere kötü bir sürpriz yaşadım, ertesi sabah hap aradım. O günden beri kuralım kesin.',
    'Bu benim sınırım ve açıklama borçlu değilim. Sınırıma saygı duyan beyle her şey çok güzel geçer.', 'İçime boşalmak bana göre çok mahrem bir şey; parayla ya da tek gecelik bir ilişkiyle verilecek bir şey değil.'];
  const CM_NI_WHY_HW = ['Kocamla anlaşmamızın tek kırmızı çizgisi bu. İçim ona ait; gerisi için izin verdi.', 'Kocam bana güveniyor ve bu güvenin tek şartı içime kimsenin bırakmaması.',
    'Evde bunu konuştuk: tenime olur, içime olmaz. Eve dönünce ona dürüstçe "kuralı bozmadık" diyebilmek istiyorum.'];
  const CM_NI_BREAK = ['Kazara bile olsa seans orada biter; kalan sürenin ücreti iade edilmez ve bir daha görüşmeyiz.', 'İçime bırakırsan ertesi sabah hapı sen alırsın, sonra numaran engellenir. Ajansa da bildiririm.',
    'Kuralı bozan beyi kara listeye alırım; diğer kızlarla da paylaşırım. Bu sektörde haber hızlı yayılır.', 'Bozarsan kondomsuz seçenek senin için kalıcı olarak kapanır; bir daha ancak lastikle görüşürüz.',
    '"Kaçırdım", "duramadım" bahanelerini çok duydum. Olursa seans biter, açıklama dinlemem.'];
  const CM_NI_TWO = ['İkinci tur olursa kural aynı: yine dışarı.', 'İkinci tur ancak kondomla; ilk tur dışarıya, ikincisi lastikle.', 'İkinci tur yok; bir kere ve dışarı. Sonra sarılıp sohbet ederiz.', 'İkinci turda ağzıma bitirebilirsin; o ayrıcalığı ancak kurala uyana veririm.'];
  const CM_NI_ASK = ['Ekstra ücret teklif etme; içe boşalma bende satılık değil, teklif bile kırıcı.', 'Seans ortasında "bir kerecik" diye ısrar etme; ısrar ettiğin an keyfim kaçar.',
    'Sarhoşken de, çok heyecanlıyken de cevap aynı: hayır. Bunu baştan kabul et.', 'Kural ön görüşmede konuşulur, yatakta değil. Orada "tamam" dediysen yatakta da tamamdır.'];
  const CM_NI_AFTER = ['Islak mendil ve havlu hep yanımda; beni sen temizlersen çok hoşuma gider.', 'Bitince birlikte duşa gireriz; bunu seansın bir parçası say.', 'Tenimde biraz kalsın, sonra ben silerim. Fotoğraf yok ama 😏', 'Sonrasında 5 dakika sarılmadan gitme; kural koyan ben, ama kalpsiz değilim.'];
  const CM_K_WHO = ['Kondomu ben getiririm; marka ve beden seçimi bende, kendi paketin varsa önce göster.', 'Kendi kondomunu getirebilirsin ama kapalı paketini önümde açacaksın.', 'Komodinin çekmecesinde her bedenden var; beden sorun olmaz.'];
  const CM_K_SLIP = ['Kondom kayarsa ya da yırtılırsa hemen dururuz; ertesi sabah hap senin hesabına.', 'Yırtılırsa söylemek zorundasın; saklarsan bir daha asla görüşmeyiz.', 'Kayarsa yenisini takarız, sorun değil; ama fark ettiğin an söyle.'];
  const CM_K_OFF = ['Gizlice çıkarmaya çalışırsan seans o an biter ve ücret iade edilmez.', 'Kondom ağız dahil her şeyde şart; "sadece ağız" diye pazarlık yok.', 'Kondomu çıkarmak için ısrar etme; ısrar eden beyle bir daha görüşmem.'];
  const CM_IN_PREP = { pill: 'Doğum kontrol hapı kullanıyorum, düzenli. İçime boşalabilirsin; hapımı aksatmam.', morning: 'Hap kullanmıyorum; içime bırakırsan ertesi sabah acil hapımı alırım, yanımda hep var.', nothing: 'Hiçbir önlem kullanmıyorum. İçime boşalırsan ne olacağını ikimiz de biliyoruz; bunu bilerek gel.', pull: 'Önlemim yok; bu yüzden kararı son anda birlikte veririz.' };
  const CM_IN_MORE = ['Kaç tur istersen; her seferinde içime olabilir.', 'İçime boşaldıktan sonra hemen çıkma, biraz içimde kal.', 'Önce haber ver, sonra bırak; o anı hissetmek istiyorum.'];
  const CM_DENY_WHY = ['Bu benim için kesin hayır; ön görüşmede bile açma.', 'Bir kere denedim, sevmedim. Tekrar teklif etme.', 'Bunu sadece çok güvendiğim biriyle düşünürüm; ilk görüşmede asla.',
    'Fiziksel olarak rahatsız ediyor; ne kadar yavaş olursa olsun hayır.', 'Bu fantezi bana göre değil; başka her şeyi konuşabiliriz.', 'Israr edersen seansı orada bitiririm.', 'Ekstra ücretle bile yok; bazı şeyler pazarlık konusu değil.'];
  function cmRuleDetail(c) {
    const p = cmProt(c), hw = (c.fields || {}).hotwife, no = feelEvents(c.denies || []).slice(0, 8), rows = [];
    const noIn = !p.need && !p.inside;
    if (noIn) rows.push(['📍', 'Nereye boşalabilirsin', [...cmPicks(c, 'nis', CM_NI_SPOT, 3), 'Seçim senin; tek yasak yer içim.']],
      ['📣', 'Nasıl haber vereceksin', cmPick(c, 'nisg', CM_NI_SIG)], ['🧭', 'Neden içime değil', cmPick(c, 'niw', hw ? CM_NI_WHY_HW : CM_NI_WHY)],
      ['⚠️', 'Kural bozulursa', cmPick(c, 'nib', CM_NI_BREAK)], ['🔁', 'İkinci tur', cmPick(c, 'nit', CM_NI_TWO)], ['🙅', 'Pazarlık', cmPick(c, 'nia', CM_NI_ASK)], ['🧻', 'Sonrası', cmPick(c, 'nif', CM_NI_AFTER)]);
    else if (p.need) rows.push(['🛡️', 'Kondomu kim getirir', cmPick(c, 'kw', CM_K_WHO)], ['🔄', 'Kayarsa ya da yırtılırsa', cmPick(c, 'ks', CM_K_SLIP)], ['⚠️', 'Çıkarmaya çalışırsan', cmPick(c, 'ko', CM_K_OFF)]);
    else rows.push(['💊', 'Önlemim', CM_IN_PREP[p.pill ? 'pill' : p.morning ? 'morning' : p.pull ? 'pull' : 'nothing']], ['💦', 'İçime boşalırken', cmPick(c, 'inm', CM_IN_MORE)]);
    no.forEach(e => rows.push(['🚫', e.title, cmPick(c, 'dnw' + e.id, CM_DENY_WHY)]));
    // her parça ayrı <bdi>: i18n metin düğümlerini tek tek çevirir (<span> değil: .cm-rules span ikon boyutunda, 18px)
    return `<div class="cm-rules cm-rdet"><h4 style="margin:12px 0 2px;font-size:14px;font-weight:800"><bdi>📋 Ayrıntılı kurallar</bdi>${noIn ? ' · <bdi>🚫 içe boşalma yok</bdi>' : ''}</h4>${rows.map(([ic, t, d]) => `<div class="${ic === '🚫' || ic === '⚠️' || ic === '🙅' ? 'no' : 'ok'}"><span>${ic}</span><p><b>${esc(t)}</b>: ${[].concat(d).map(x => `<bdi>${esc(x)}</bdi>`).join(', ')}</p></div>`).join('')}</div>`;
  }
  // 💎 seanslar: kısa / standart / uzun / gece + sevdiklerine uyan seans tipleri (SEANS_TYPES); VIP 2.5 kat; kondom şartı yoksa kondomsuz +%40
  function cmSessions(c) {
    const base = (1500 + cmNum(c, 'pr', 12) * 250) * (cmVip(c) ? 2.5 : 1), r = n => Math.round(n / 50) * 50, p = cmProt(c);
    const liked = new Set(feelEvents(c.likes || []).map(e => String(e.title).toLocaleLowerCase('tr')));
    const themed = SEANS_TYPES.filter(s => s.id !== 'hamile' || (c.fields || {}).hamile).map(s => ({ s, n: s.seq.filter(t => liked.has(t.toLocaleLowerCase('tr'))).length }))
      .filter(x => x.n).sort((a, b) => b.n - a.n).slice(0, 3).map(({ s }) => [s.icon, s.name + ' seansı', '1,5 saat', 1.6, s.desc.split(/[.:]/)[0]]);
    return [['⏱️', 'Kısa seans', '30 dk', .6, 'Hızlı ve tutkulu bir kaçamak'], ['🕐', 'Standart seans', '1 saat', 1, 'Isınma, sohbet ve tam bir keyif'],
      ['🕑', 'Uzun seans', '2 saat', 1.8, 'Acele yok, her pozisyonun tadını çıkarırız'], ...themed, ['🌙', 'Gece seansı', 'sabaha kadar', 5, 'Sabah kahvaltısı dahil 😉']]
      .map(([ic, name, dur, m, desc]) => ({ ic, name, dur, desc, kon: r(base * m), raw: p.need ? 0 : r(base * m * 1.4) }));
  }
  const cmTl = n => n.toLocaleString('tr-TR') + ' ₺';
  // 👑 CarmenChoise sözleriyle seans fiyatı (bkz. chKeep): kondomsuz ek ücretsiz → kondomlu fiyatı, indirim %, bir sonraki yarı fiyat
  const cmDealPrice = (c, s, raw) => { const d = c.chDeal || {}, pc = (d.ses || {})[s.name], r = n => Math.round(n / 50) * 50;
    let p = raw && !d.rawFree ? s.raw : s.kon; if (pc) p = r(p * (100 - pc) / 100); if (d.half) p = r(p / 2); return p; };
  /* ⏳ İlan seansı süresi (🌿 Gerçekçi Mod): sohbet saati anlaşılan süreyi geçince ters cevap verir.
   * th.paid { mins, from: başlangıçtaki mesaj sayısı, st: '' | 'cum' (seks sırasında bitti, boşalman bekleniyor) | 'done', n: uyarı sayısı } */
  const SESS_TX = {
    up: ['Tamam, zamanın doldu 🙄', 'Süren bitti tatlım, kapı orada 🚪', 'Saat doldu. Daha istiyorsan yeni seans al 💸', 'Zaman doldu, anlaşma anlaşmadır 😒'],
    hurry: ['Hadi boşal, zamanın tükendi ⏰', 'Hadi ama, süren bitti… boşal artık 😤', 'Zaman doldu, hadi bitir şunu 🥵', 'Saat geçti, hadi boşal 😮‍💨'],
    out: ['Çık, bu kadardı 😒', 'Yeter, bu kadardı. Giyin ve çık 🚪', 'Süren çoktan bitti, çık artık 🙄'],
    done: ['Zamanın doldu dedim 🙄', 'Yeni seans almadan konuşmam 💸', 'Çıkışı biliyorsun 🚪', 'Süren bitti, ısrar etme 😒', '…'],
    after: ['Güzeldi 😘 ama zamanın doldu, hadi giyin', 'Tam zamanında 😏 süren bitti, çıkışa', 'Ohh… tamam, zamanın doldu tatlım 🚪']
  };
  // 🤰 ilan kızı seansta hamile kalınca: süre sınırı kalkar
  const PREG_FREE = ['Ahhh içime bıraktın hamileyim 🤰', 'Ahhh içime bıraktın hamileyim 🤰 saate bakma artık, istediğin kadar kal 💕', 'Ahhh içime bıraktın hamileyim 🤰 artık süre yok, sen benimsin 🥺'];
  // "30 dk" / "1 saat" / "1,5 saat" / "sabaha kadar" → dakika (sabaha kadar: 07:00'a dek)
  // karaktere göre esc cümlesi: bot kuralı "=durum =esc<st>" (kişilik varyantı önce), yoksa yedek havuz
  const sessLine = (ch, st, fb) => stLine(ch, 'esc' + st, fb);
  // "=durum =<st>" bot kuralından karaktere göre bir cümle (kişilik varyantı önce), yoksa yedek havuz
  // 🦄 durum kuralı süren fanteziye uyuyor mu: başka bir "=fx…" anahtarı taşıyan kural elenir (fx: süren fantezinin anahtarı ya da '')
  const fxOk = (r, fx) => !(r.when || []).some(w => /^=fx/.test(w) && w !== '=' + fx);
  // kural bu durumu taşıyor mu ("=izinsiz_kondom|=izinsiz_icine" gibi seçenekli terim de sayılır)
  const hasSt = (r, st) => (r.when || []).some(w => String(w).split('|').includes('=' + st));
  const stLine = (ch, st, fb, fx) => {
    const D = Stories.BOT_RULES || { rules: [] }, only = { ...D, rules: (D.rules || []).filter(r => hasSt(r, st) && fxOk(r, fx)) };
    const m = only.rules.length && Stories.Bot.best(only, `durum ${st}${fx ? ' fant ' + fx : ''}`, ch), rs = m && !m.fallback && (m.rule.reply || []).filter(x => String(x).trim() && !(meFemale() && m.rule.gender !== '♀' && Stories.Bot.maleLine(x)));
    const s = rs && rs.length ? pick(rs) : pick(fb);
    return fillTraits(String(s).replace(/\{sen\}/gi, hitapOf(ch)).replace(/\{ben\}/gi, (ch.name || '').split(' ')[0]), ch, {}).replace(/\s*\|\|\s*/g, ' ');
  };
  const sessMins = (dur, hour) => { const s = String(dur || ''), h = /(\d+(?:,\d+)?)\s*saat/.exec(s), m = /(\d+)\s*dk/.exec(s);
    return h ? Math.round(parseFloat(h[1].replace(',', '.')) * 60) : m ? +m[1] : /hafta/i.test(s) ? 2880 : ((420 - (hour || 0) * 60) + 1440) % 1440 || 1440; };
  // 🌹 esc: ilan sitelerinden (Carmen / Gothic / Meisove / Stay) açılan sohbet; listede rozet + filtre (eski sohbetler başlığından tanınır)
  const isEsc = t => !!t && (!!t.esc || /^(Carmen|Gothic|Meisove)\.com$/.test(t.title || ''));
  // 🔥 İsteklilik (🌿 sadece Gerçekçi Mod): 0 İstemiyor · 1 Düşük · 2 Orta (seçilmemişse de) · 3 Yüksek · 4 Çok Yüksek; ilan kızı / ilan sohbeti en az Yüksek
  const WILL = ['İstemiyor', 'Düşük', 'Orta', 'Yüksek', 'Çok Yüksek'];
  const willOf = (c, t) => { const x = c || {}, i = WILL.indexOf(String((x.traits || []).find(s => /^İsteklilik: /.test(s)) || '').replace('İsteklilik: ', '')), v = i < 0 ? 2 : i;
    return x.cmRid || x.goth || x.meisove || x.klDoc || isEsc(t) ? Math.max(3, v) : v; };
  const sessSet = (t, dur, hour) => { t.esc = 1; t.paid = { mins: sessMins(dur, hour), from: msgsOf(t).filter(m => m.from !== 'sys').length, st: '', n: 0 }; };
  // 💌 hakkımda: flörtöz açılış + kişilik + vücut + sevdiği + kapanış
  const CM_OPEN = ['Merhaba canım, ben {ad} 💋', 'Selam yakışıklı, ben {ad}…', 'Hoş geldin, ben {ad}; seni bekliyordum 😏', 'Ben {ad}, bu gecenin en güzel sürprizi 🌹', 'Merhaba beyefendi, ben {ad} 💄'];
  const CM_FLIRT = ['Sana unutamayacağın mutlu anlar yaşatıyorum.', 'Zevk kadınınız olmaya hazırım.', 'Benimle geçen her dakika ayrı bir keyif.', 'Kapıdan girdiğin andan itibaren bütün stresini unutturacağım.',
    'Gerçek bir sevgili deneyimi arıyorsan doğru yerdesin.', 'Temizliğe ve gizliliğe çok önem veririm; aramızda kalır.', 'Acele etmem, her anın tadını birlikte çıkarırız.', 'Sınırlarını zorlamayı seven beyler için biçilmiş kaftanım.',
    'Kibar, bakımlı ve cömert beyleri çok severim.', 'Yanımda kendini bir kral gibi hissedeceksin.', 'Tatlı bir sohbetle başlar, tutkulu bir finalle biteriz.', 'Bir kez gelen bir daha gelir 😉',
    'Dokunuşlarım seni benden başka hiçbir şey düşünemez hâle getirecek.', 'Fantezilerini anlat, gerçeğe dönüştüreyim.', 'Seni memnun etmek benim en büyük zevkim.', 'Ses tonum bile seni tahrik etmeye yeter 🔥'];
  const CM_PERS = { 'Utangaç': 'İlk başta biraz utangacımdır ama ısındım mı durdurulamam 🙈', 'Flörtöz': 'Flört etmeye bayılırım; bakışlarımla bile seni tahrik ederim.', 'Neşeli': 'Gülmeyi ve güldürmeyi severim, benimle asla sıkılmazsın.',
    'Romantik': 'Mum ışığı, şarap ve yavaş dokunuşlar… romantik bir ruhum var.', 'Soğuk': 'Dışarıdan soğuk görünürüm ama yatakta buzlar erir ❄️🔥', 'Asi': 'Kurallara pek uymam; biraz yaramaz, biraz asiyim.',
    'Sakin': 'Sakin ve huzurlu bir ortam yaratırım, kendini bana bırak.', 'Gizemli': 'Biraz gizemliyim; beni keşfetmek sana kalmış.', 'Şımarık': 'Biraz şımarığımdır, beni şımartan beyleri asla unutmam 💅',
    'Olgun': 'Olgun ve tecrübeli bir kadınım; ne istediğini anlamam bir bakış sürer.', 'Çocuksu': 'İçimdeki yaramaz kız seni çok eğlendirecek.', 'Kibirli': 'Pahalı zevklerim var ve buna fazlasıyla değerim.',
    'Komik': 'Esprilerime gülmeden kapıdan çıkamazsın 😄', 'Özgüvenli': 'Vücudumla barışığım ve bunu sana göstermekten zevk alırım.', 'Güvensiz': 'Bana nazik davranırsan karşılığını fazlasıyla alırsın.',
    'Duygusal': 'Bağ kurduğum adama her şeyimi veririm.', 'Manipülatif': 'Ne istediğini sen söylemeden bilirim… ve sana istediğimi yaptırırım 😈', 'Korumacı': 'Yanımda kendini güvende hissedeceksin.', 'Anaç': 'Seni yedirir, yıkar, sararım; yanımdan dinlenmiş gidersin 🫶',
    'Sadık': 'Düzenli görüştüğüm beylere çok bağlıyımdır.', 'Meraklı': 'Yeni şeyler denemeye her zaman açığım.', 'Alaycı': 'Dilim biraz sivridir ama tatlıdır 😏', 'Dürüst': 'Ne vaat ediyorsam o; sürpriz yok, sadece zevk var.',
    'Ciddi': 'Profesyonelimdir; dakik ve özenli.', 'Mantıklı': 'Her şey net: kurallar belli, keyif garanti.', 'Gergin': 'İlk dakikalar heyecanlanırım ama sonra ikimiz de uçarız.', 'İnatçı': 'İstediğimi alana kadar bırakmam 😏',
    'Kıskanç': 'Benimleyken sadece bana bakacaksın 😘', 'Alçakgönüllü': 'Gösterişi sevmem; sade, sıcak ve içten bir kadınım.' };
  const CM_CLOSE = ['Hemen yaz, seni bekliyorum 💌', 'Mesajını bekliyorum yakışıklı 😘', 'Randevu için mesaj at, gerisini bana bırak 🌹', 'Bu gece müsaitim… geç kalma 😉'];
  // 🫦 sevdikleri: "bunları çok iyi yaparım"
  const CM_GOOD = ['💋 {e} benim uzmanlık alanım.', '🔥 {e} konusunda çok iddialıyım, denemeden bilemezsin.', '😈 {e} yaparken kendimi kaybederim.', '✨ {e} yaptığımda kimse unutamıyor.',
    '💦 {e} en sevdiğim, en iyi yaptığım şey.', '🌹 {e} için bana gelen bir daha gelir.', '🥵 {e} yaparken sesimi bastıramıyorum.', '👑 {e} deyince akla ilk ben gelirim.', '🫦 {e}… bunu sana göstermek için sabırsızlanıyorum.', '💯 {e} mi? Bunu çok iyi yaparım.',
    '😏 {e} dendi mi gözlerim parlar.', '🔥 {e} konusunda yorumlarıma bir bak, ben söylemeyeyim.', '💋 {e} yaparken acele etmem, her saniyesinin tadını çıkarırım.', '🌶️ {e} benim imza hareketim.',
    '😈 {e} yaparken seni tamamen kontrol ederim.', '✨ {e}? Bir kez dene, sonra konuşuruz.', '🥵 {e} sırasında nefesin kesilecek, şimdiden söyleyeyim.', '💦 {e} için en çok tekrar gelen müşterilerim var.',
    '👑 {e} benim krallığım.', '🫦 {e} yaparken yüzüme bakmanı isterim.', '🌹 {e} yavaş başlar, sen yalvarana kadar sürer.', '💎 {e} konusunda VIP\'lerden bile iyiyim.',
    '🔥 {e} yaptıktan sonra kimse saatine bakmıyor.', '😳 {e} yaparken utanmayı unuturum.', '💋 {e} için özel bir tekniğim var, sürpriz olsun.', '🥂 {e} benim en sevdiğim ikramım.',
    '🎯 {e}: tam isabet, her seferinde.', '🌙 {e} gece seansının yıldızıdır.', '😇 {e} yaparken masum görünürüm ama hiç değilim.', '💯 {e} mi? Gözlerini kapat ve bana bırak.'];
  // olaya özel "iyi yaparım" cümleleri (başlık küçük harfle); listede olmayan olay CM_GOOD'dan genel cümle alır
  const CM_GOOD_EV = {
    'kissing': ['💋 Öpüşmem bile başlı başına bir seans; dudaklarımdan ayrılmak istemeyeceksin.', '😘 Yavaş, ıslak, derin öpüşürüm; gerisi kendiliğinden gelir.', '🫦 Dudaklarını ısırarak öpmeyi severim, nefesin kesilir.'],
    'lap kissing': ['🪑 Kucağına oturup öpüşürken kalçamı yavaşça hareket ettiririm 😏', '💋 Kucağında, kollarım boynunda… dakikalarca öpüşürüz.'],
    'front hugging': ['🤗 Sımsıkı sarılırım; göğüslerim göğsüne yaslanınca kalbin hızlanır.', '💞 Önden sarılınca bırakmam, tenini tenimde hissedersin.'],
    'back hugging': ['🫂 Arkadan sarılmana bayılırım; boynuma nefesin değince eriyorum.', '💕 Arkamdan sarıl, ellerini istediğin yere koy 😏'],
    'show tits': ['🍒 Göğüslerimi yavaş yavaş açarım, gözlerini ayıramazsın.', '👀 Sütyenimi senin önünde çıkarırım, acele etmeden…'],
    'show ass': ['🍑 Kalçamı yavaşça sana doğru çeviririm; bakmaya doyamazsın.', '😈 Eteğimi sıyırıp kalçamı gösterdiğimde aklın gider.'],
    'foreplay ısınma': ['🔥 Ön sevişmede acele etmem; sen dayanamaz hâle gelene kadar sürer.', '✨ Isınmayı uzun tutarım, dokunuşlarım tenini yakar.'],
    'handjob': ['✋ Ellerim çok becerikli; ritmi tam istediğin gibi tutarım.', '💦 Yağlı ellerimle yavaş başlar, hızlanırım… dayanabilirsen 😏'],
    'blowjob': ['👅 Ağzımla yaptıklarımı unutamayacaksın; dilim hiç durmaz.', '💋 Diz çöküp gözlerinin içine bakarak alırım ağzıma 😈', '🫦 Yavaş yavaş, derine kadar… ağzımın tadına bakan bir daha gelir.'],
    'deepthroat': ['😮 Boğazım çok derin; sonuna kadar alırım, hiç zorlanmam.', '🥵 Derine aldığımda gözlerim dolar ama durmam, devam ederim.'],
    'oral sex': ['👅 Oral konusunda gerçekten iddialıyım; ağzım bir sanat eseri 😏', '💋 Ağzımla başlarım, sen “dur” diyene kadar devam ederim.'],
    'cunnilingus': ['😳 Bacaklarımı açıp yüzünü aralarına çekerim; dilinin her hareketine inlerim.', '💦 Beni yalarken nasıl titrediğimi görmen lazım.'],
    '69': ['🔄 69\'da ikimiz de aynı anda… ben ağzımı hiç durdurmam.', '😈 Üstüne çıkıp 69 yaparız, kim önce dayanamayacak görelim.'],
    'facesitting': ['👑 Yüzüne otururum, kontrol bende; nefesini ben ayarlarım 😈', '😏 Yüzüne oturup kalçamı yavaşça hareket ettiririm, kaçış yok.'],
    'titfuck': ['🍒 Göğüslerimin arasına alıp sıkıştırırım; bir de ağzımla karşılarım 😈', '💦 Göğüslerimle yaptıklarım ayrı bir dünya, yağla daha da iyi.'],
    'reverse titfuck': ['🔁 Ters titfuck: göğüslerim sana dönük, kalçam yüzüne… iki manzara bir arada.', '😳 Ters dönüp göğüslerimle sıkıştırırım; bunu çok az kız bilir.'],
    'footjob': ['🦶 Ayaklarım bakımlıdır; ayaklarımla nasıl oynadığımı görünce şaşıracaksın.', '💅 Ayak tabanlarımla yavaş yavaş… fetişin varsa doğru adrestesin.'],
    'legjob': ['🦵 Bacaklarımın arasında sıkıştırırım; çoraplı da olur, çıplak da.', '🔥 Uzun bacaklarımla yaptığım legjob\'u kimse unutmuyor.'],
    'buttjob': ['🍑 Kalçamın arasında kayarsın; ben de yavaşça sürterim 😏', '😈 Kalçamla yaptığım buttjob seni sınırına getirir.'],
    'hotdogging': ['🌭 Kalçamın arasına yerleştirip yavaşça sürtünürüm, içeri almadan çıldırtırım.', '🍑 Hotdogging benim gizli silahım; kalçam her şeyi halleder.'],
    'bull doggy': ['🐂 Dört ayak üstünde, alyansım parmağımda seni beklerim.', '💍 Kocam bilir, sen arkamdan gelirsin; ben telefondan ona bakarım.'],
    'compare talk': ['🤫 Kulağına kocamla seni kıyaslarım; kim kazandı, söylemem.', '😏 Yatakta ona anlatamayacağım şeyleri sana fısıldarım.'],
    'husband in room': ['🪑 Kocam köşede oturur, ben gözlerimi sana dikerim.', '💍 İzleyen biri olunca daha çok ısınırım.'],
    // 🏖️ mekânlar
    'bubble bath': ['🛁 Köpük banyosunu ben hazırlarım; mumlar yanar, ayağım göğsünde.', '🫧 Köpüğe gömülüp sana bakarım, suyun soğumasına izin vermem.'],
    'jacuzzi jets': ['💦 Jakuzide jetlere yaslanırım, sen arkamdan tutarsın; gerisini su halleder.', '🛁 Jakuzili otel odası buldun mu? Gerisi bende 😏'],
    'tub ride': ['🛁 Küvette kucağına otururum; su taşar, umurumda olmaz.', '🌊 Suyun içinde ritmi ben tutarım.'],
    'tub spooning': ['🥄 Sıcak suda yan yatıp sırtımı sana yaslarım; yavaş ve uzun.', '🛁 Küvette arkamdan sarıl, acele etmeyiz.'],
    'bubble titjob': ['🫧 Köpüklü göğüslerimle yaptığım titjob kayganlığıyla meşhur.', '🍒 Küvetin kenarına otur, köpüğü ben getiririm.'],
    'skinny dip': ['🌙 Gece havuzuna çırılçıplak atlamaya hep varım.', '🏖️ Havuzu olan bir yer ayarlarsan mayoyu unuturum 😏'],
    'pool edge': ['🏖️ Havuz kenarına otururum, sen sudan gelirsin; ay ışığı da bizde.', '💦 Islak taşın üstünde bacaklarımı omuzlarına koyarım.'],
    'floating sex': ['🌊 Suyun içinde kucağına alırsın, ben boynuna sarılırım; hafif ve derin.', '💏 Havuzda bacaklarımı beline dolarım, su bizi taşır.'],
    'sunbed doggy': ['🏖️ Şezlongda dizlerimin üstünde, ıslak tenimle beklerim.', '🍑 Güneşlenirken bile aklım şezlongda başka şeylerde.'],
    'poolside blowjob': ['👄 Sen kenarda otur, ben sudan sana uzanırım.', '💦 Islak dudaklarım havuz kenarında başka güzel.'],
    'steamy windows': ['🌫️ Arabada öpüşürken camları buğulandırmak benim işim.', '🚗 Issız bir park yeri bul, gerisi bende 😏'],
    'front seat ride': ['🚗 Ön koltukta kucağına geçerim; direksiyon sırtımda, umurumda değil.', '😈 Dar yer beni durdurmaz, tersine.'],
    'backseat missionary': ['🚗 Arka koltukta ayağımı cama dayarım; lise yılları gibi.', '💏 Arka koltuk dar ama ben sığdırırım.'],
    'hood doggy': ['🚗 Kaputa eğilmeye bayılırım; gece, ılık metal, sen arkamda.', '🍑 Biri görebilir diye daha çok heyecanlanırım.'],
    'backseat blowjob': ['👄 Park eder etmez kemerini ben çözerim.', '🚗 Koltuğu geri yatır, acelem yok 😏'],
    'emergency stop': ['🛑 Asansörde kırmızı düğmeye basmaktan korkmam.', '🛗 Katlar arasında kalmak benim fantezim.'],
    'elevator kiss': ['💋 Asansörde seni aynaya yaslar, kat bitene kadar öperim.', '🛗 Kat numaraları akarken dudaklarım sende.'],
    'elevator quickie': ['🛗 Kısa ve hızlı: kapı açılmadan bitiririz… belki 😈', '🔔 Ding sesi gelene kadar her saniyeyi kullanırım.'],
    'elevator blowjob': ['👄 Gözüm kat göstergesinde, ağzım sende; acele etmeyi bilirim.', '🛗 Kapı açılırsa ayağa fırlarım, sen gülümse 😏'],
    'campfire cuddle': ['🔥 Ateş başında tek battaniyenin altına girmeyi severim.', '🏕️ Kampta yıldızlara bakıp sarılmak bana yeter… ya da yetmez 😏'],
    'sleeping bag spooning': ['🏕️ Tek uyku tulumu, ikimiz; dar ve sıcak.', '🥄 Tulumda arkamdan sarıl, çadır sallanmasın.'],
    'tent cowgirl': ['⛺ Çadırda üstüne çıkarım; başım tavana değse de durmam.', '🔦 Feneri kapatırım, gölgemiz kimseye görünmez… umarım.'],
    'under the stars': ['🌌 Yıldızların altında, battaniyede; en romantik halim.', '🌠 Kayan yıldızı birlikte görürsek dilek benden.'],
    'apron only': ['🍳 Sadece önlükle yemek yaparım; arkam tamamen açık.', '😏 Akşam yemeğini ben yaparım, tatlıyı da ben olurum.'],
    'whipped cream': ['🍦 Şanti krema bende; nereye sıkacağımı sen seç.', '👅 Kremayı yalarken dilinin her hareketini hissederim.'],
    'counter sex': ['🍳 Tezgâha oturup bacaklarımı açarım; tabaklar şıngırdasın.', '🔥 Mutfak tezgâhı en sevdiğim mobilya.'],
    'counter doggy': ['🍑 Tezgâha eğilirim, önlüğün ipleri belimde.', '🍳 Yemek pişene kadar vaktimiz var 😈'],
    'start recording': ['🎥 Kamerayı ben açarım, açıyı ben ayarlarım; kayıt sadece bizde kalır.', '🔴 Kırmızı ışık yanınca daha da açılırım.'],
    'pov blowjob': ['🎥 Telefon sende, gözüm kamerada; bu açıdan çok güzel çıkarım.', '👄 POV benim uzmanlık alanım 😏'],
    'pov cowgirl': ['🎥 Telefonu sen tut, ben üstüne çıkarım; ekranda her şey görünür.', '😈 Kamera açıkken daha iyi zıplarım.'],
    'selfie doggy': ['🤳 Dört ayak üstünde telefonu kendim tutup ikimizi çekerim.', '📸 Selfie çekmeyi severim, ama bu kimseye gitmez 🤫'],
    'watch it together': ['📱 Sonra videoyu birlikte izleriz; saklamaya ben karar veririm.', '🙈 Kendimizi izlemek beni yeniden ısıtır.'],
    'condom buttjob': ['🎈 Kondomunu takar, lastiği kalçamda kaydırırım; içeri almadan bitiririm.', '🍑 Kondomla buttjob benim işim; kalçam seni orada tutar.'],
    'condom hotdogging': ['🎈 Kondomla yanaklarımın arasında kayarsın; içeri girmeden sınırına getiririm.', '🌭 Lastikli hotdogging bende başka; kalçalarımı sıkınca kaçamazsın.'],
    'condom titfuck': ['🎈 Kondom takılıyken göğüslerimin arasında sıkıştırırım.', '🍒 Lastik göğüslerimde kayarken gözlerine bakarım.'],
    'condom handjob': ['🎈 Kondomu sana ben geçiririm, sonra avucumla devralırım.', '✋ Lastiğin üstünden bile ne yapacağımı çok iyi bilirim.'],
    'condom legjob': ['🎈 Kondomla uyluklarımın arasına alır, sıkıştırıp sürterim.', '🦵 Bacaklarımı kapatınca lastik bile dayanamaz.'],
    'soapy hug': ['🧼 Duşta köpüklü bedenimle sarılırım; ellerin tenimde kayar.', '🤗 Köpüklü sarılmam yüzünden duştan çıkmak istemeyeceksin.'],
    'soap her': ['🧼 Beni köpüklemene bayılırım; her yerimi yavaşça yıkamanı isterim.', '👐 Sabunu eline veririm, gerisini ellerine bırakırım.'],
    'wash me': ['🧼 Seni baştan aşağı ben köpüklerim; en çok da orada oyalanırım.', '😏 Sırtını döner dönmez ellerim işe başlar.'],
    'soapy handjob': ['🧼 Köpüklü avucumla suyun altında okşarım; ritmi ben tutarım.', '✋ Sabunlu elimden sağ kurtulan olmadı.'],
    'soapy titjob': ['🧼 Göğüslerimi köpükler, seni aralarında kaydırırım.', '🍒 Köpükle göğüslerimin arası bambaşka bir kayganlık.'],
    'soapy hotdogging': ['🧼 Köpüklü kalçalarımın arasında kayarsın, ellerim duvarda.', '🍑 Suyun altında kalçalarımı sıkarım; içeri girmeden çıldırırsın.'],
    'soapy thighjob': ['🧼 Köpüklü uyluklarımın arasına alıp sıkıştırırım.', '🦵 Sırtım göğsünde, sen bacaklarımın arasında; suyun altında en sevdiğim bu.'],
    'body slide': ['🫧 Bütün köpüklü bedenimi seninkinde kaydırırım; bunu çok az kız bilir.', '🔥 Body slide yaparken göğüslerim karnından yukarı çıkar.'],
    'shower blowjob': ['🚿 Su sırtımdan akarken önünde diz çökerim.', '👅 Suyun altında ağzıma alırım; saçlarımı toplamak sana kalır.'],
    'shower lift': ['🚿 Beni kaldır, sırtım duvarda, bacaklarım belinde.', '🔥 Kucağında suyun altında sevişmek en sevdiğim şey.'],
    'shower doggy': ['🚿 Ellerimi fayansa koyup belimi bükerim; gerisi sende.', '🍑 Duşta arkadan gelmene bayılırım, sesim banyoda yankılanır.'],
    'shower anal': ['🚿 Duvara yaslanırım, köpükle yavaş yavaş gelirsin.', '🍑 Suyun altında anal için sabrın varsa beni çok mutlu edersin.'],
    'towel drop': ['🧖‍♀️ Saunada havlumu gözlerinin önünde yavaşça açarım.', '😏 Havlum düşerken bakışını izlemeye bayılırım.'],
    'sweaty hug': ['♨️ Saunada terli tenimle sarılırım; sıcaklık başına vurur.', '🤗 Terli bedenimiz birbirine yapışınca ayrılmak zor olur.'],
    'sweaty titjob': ['♨️ Terli göğüslerimin arasında kayarsın; yağa gerek kalmaz.', '🍒 Alt sekide önünde diz çöker, göğüslerimle sıkıştırırım.'],
    'bench hotdogging': ['♨️ Sekiye eğilip kalçalarımı birleştiririm; içeri girmeden kayarsın.', '🍑 Tahta seki gıcırdarken kalçalarımla seni bitiririm.'],
    'cold plunge': ['❄️ Saunadan sonra soğuk havuza elini tutup atlarım.', '😱 Çığlığımı duyacaksın, ama sonra seni ben ısıtırım.'],
    'ıce tease': ['🧊 Kızgın tenimde buz gezdirmeni isterim; titrememi izlersin.', '❄️ Buz tenimde eridikçe dudaklarınla toplamana bayılırım.'],
    'snow roll': ['❄️ Saunadan fırlayıp karda yuvarlanmaya varım; gülmekten ölürüz.', '😂 Beni karda kovalarsan içeride ödülünü alırsın.'],
    'rest room': ['🧖‍♀️ Sauna arasında havluya sarınıp başımı omzuna koyarım.', '💧 Dinlenme odasında suyumu paylaşır, sohbet ederim.'],
    'ıslak fantezi': ['💦 Islak fantezilerimi senden saklamam; istersen birlikte denerim.', '😳 Utanırım ama gözlerine bakarak bırakırım kendimi.'],
    'golden shower': ['🚿 İstersen üstünde dururum; sen söylemeden başlamam.', '💛 Golden shower denemek istersen doğru kişiyim.'],
    'pee on her': ['🧎‍♀️ İstersem önünde diz çökerim; ne zaman duracağını ben söylerim.', '💦 Bu fanteziyi benimle güvenle yaşayabilirsin.'],
    'hotdogging pee': ['🌭 Kalçalarımı sıkar, seni aralarına alırım; gerisini ikimiz biliriz.', '💦 Bu benim en gizli isteğim, kimseye söyleme.'],
    'shower pee': ['🚿 Duşta suyun altında bırakmaya varım; kimse anlamaz.', '😏 Bir kere denersen duş bambaşka olur.'],
    'wet panties': ['🩲 Gözlerine bakarak külotumu çıkarmadan ıslatırım.', '😳 Bu kadar yaramaz olduğumu ilk görüşte anlamazsın.'],
    'watching her pee': ['🚪 Kapıyı açık bırakırım; bakmak serbest.', '👀 Beni izlemene izin verdiğim az kişi var.'],
    'missionary': ['❤️ Missionary\'de gözlerinin içine bakarım; bacaklarımı beline dolarım.', '💞 Klasik ama bende başka: altında inlerken tırnaklarımı sırtına geçiririm.', '🌹 Sırtüstü uzanıp seni üstüme çekerim; her vuruşta adını söylerim.'],
    'cowgirl': ['🤠 Üstte olmayı severim; ritmi ben belirlerim, sen sadece izlersin.', '🔥 Üstüne çıkıp kalçamı döndürürüm, göğüslerim yüzünün önünde zıplar.'],
    'spooning': ['🛏️ Yan yatıp arkadan sarılırsın, ben de kalçamı sana yaslarım; yavaş ve derin.', '💤 Spooning\'de boynumu öpmeni severim, sabaha kadar böyle kalabiliriz.'],
    'doggy': ['🐾 Dört ayak üstüne geçip kalçamı sana uzatırım; belimden kavra.', '😈 Doggy\'de saçımı çekmene izin veririm, sesimi bastıramam.', '🍑 Kalçamı yukarı kaldırıp beklerim… arkadan gelmeni çok severim.'],
    'standing doggy': ['🧍‍♀️ Masaya eğilirim, eteğimi sen sıyırırsın; ayakta arkadan çok derin.', '🔥 Duvara yaslanıp kalçamı sana uzatırım, bacaklarım titreyene kadar.'],
    'doggy girl ( submission )': ['🐶 İtaatkâr köpek kız rolünde sana tamamen teslim olurum.', '⛓️ Emirlerini bekler, söylediğin her şeyi yaparım 🙇‍♀️'],
    'standing': ['🧱 Ayakta, duvara yaslanmış; bir bacağımı kaldırırsın, ben sana tutunurum.', '🔥 Ayakta sevişmek için yeterince esneğim, merak etme 😏'],
    'ondesk': ['🗂️ Masanın üstüne otururum, bacaklarımı açarım; kâğıtlar yere düşsün.', '💼 Masaya uzanırım, sen ayakta… ofis fantezin varsa tam bana göre.'],
    'lap sex': ['🪑 Kucağına oturup yüz yüze sevişiriz; dudaklarım dudaklarında kalır.', '💞 Kucağında inip kalkarken boynuna sarılırım, bırakmam seni.'],
    'full nelson': ['🤸‍♀️ Full Nelson\'da bacaklarım tamamen açık; derinliğe hazır ol.', '😳 Bacaklarımı başımın arkasında tutarsın, ben sadece inlerim.'],
    'spooning anal': ['🍑 Yan yatıp arkadan, yavaş yavaş… anal için en sevdiğim yol.', '😌 Spooning anal\'de acele etmem, her santimini hissederim.'],
    'cowgirl anal': ['😈 Üstte ama arkadan; kendimi yavaşça oturturum, kontrol bende.', '🍑 Cowgirl anal\'de ne kadar derine alacağıma ben karar veririm.'],
    'standing anal': ['🧱 Ayakta, duvara yaslanmış, arkadan… bunu çok az kız kaldırır.', '🔥 Ayakta anal\'de bacaklarım titrese de durma.'],
    'rough anal': ['⚡ Sert anal benim olayım; acıma, ben de acımam 😈', '🥵 Saçımı çekip arkadan sert gelmeni isterim, bağırmamı kimse duymasın.'],
    'rough': ['⚡ Sert severim; tokat, saç çekme, hepsi serbest.', '🔥 Beni hırpalamandan korkma, ne kadar sert o kadar iyi 😈'],
    'brutal': ['💥 Vahşi ve kontrolsüz… sınırlarını benimle zorlarsın.', '😈 Brutal seanslarım için güçlü beyleri tercih ederim.'],
    'gentle': ['🌸 Yavaş, nazik, şefkatli; her dokunuşu hissettiririm.', '🕯️ Nazik sevişmeyi severim, sanki ilk gecemizmiş gibi.'],
    'passionate': ['🔥 Tutkulu sevişirim; tırnaklar, ısırıklar, terli çarşaflar…', '💋 Tutku bende hiç bitmez; her seferinde ilk kezmiş gibi.'],
    'holding': ['🤲 Sevişirken sımsıkı tutulmayı severim, beni bırakma.', '💞 Ellerini belimde hissetmek beni çok tahrik eder.'],
    'hard holding': ['💪 Beni sertçe tut, kaçmama izin verme 😈', '🔒 Bileklerimi tutup beni yatağa bastırırsan çok severim.'],
    'assertive': ['👠 Kontrol bende; ne zaman, nasıl, ne kadar… ben söylerim.', '😏 Baskın kadınlardan hoşlanıyorsan tam aradığın benim.'],
    'bondage': ['⛓️ Bağlanmayı da bağlamayı da bilirim; iplerim hazır.', '🎀 Ellerimi bağla, gözlerimi kapat… gerisi senin hayal gücüne kalmış.'],
    'sex toys 🍆': ['🍆 Oyuncak koleksiyonum geniştir; hangisini istersen getiririm.', '📳 Vibratörle başlar, seninle bitiririz 😈'],
    'masturbation': ['🙈 Karşında kendime dokunurum; sen sadece izle.', '💦 Kendimi nasıl tatmin ettiğimi görmek ister misin? 😏'],
    'squirt': ['💦 Squirt yaparım, çarşaflar ıslanır, uyarmadı deme 😳', '🌊 Doğru yere dokunursan fışkırırım; bunu çok az kız yapabiliyor.'],
    'exhibitionism': ['👀 Görülme ihtimali beni deli eder; perdeyi açık bırakırım.', '🌃 Balkonda, arabada, asansörde… yakalanma riski benim afrodizyağım.'],
    'cheating': ['🤫 Sevgilim olduğu hâlde buradayım; bu yasak tat beni çok tahrik ediyor.', '💍 Yüzüğümü çıkarmadan sevişmek… biraz kötü kızım 😈'],
    'cat girl': ['🐱 Kedi kulaklarımı takarım, mırlarım, tırmalarım 😼', '🐾 Kedi kız rolünde sürtünür, yalar, şımarırım.'],
    'cow girl': ['🐮 Boynuzlarımı ve çanımı takarım; göğüslerim sütle dolu, sağılmayı beklerim 🍼', '🍼 Sevişirken bile sütüm akar; seni emzirmeden bırakmam.'],
    'bunny girl': ['🐰 Tavşan kostümümle zıplarım, kuyruğum da var 😏', '🎀 Bunny girl kostümü giyince bambaşka biri olurum.'],
    'fox girl ( cunning )': ['🦊 Kurnaz tilki kız: seni oyuna getirir, sonunda istediğimi alırım 😏', '🦊 Tilki kuyruğumla seni kandırırım, haberin bile olmaz.'],
    'unicorn girl': ['🦄 Tek boynuzlu at kızı: nadir, büyülü ve biraz yaramaz.', '✨ Unicorn girl rolünde rüya gibi bir gece yaşatırım.'],
    'wolf girl': ['🐺 Kurt kız: dolunayda vahşileşirim, sürümün alfası sen olursun.', '🌕 Kulaklarım, kuyruğum ve dişlerimle seni işaretlerim.'],
    'demon girl': ['😈 Şeytan kız: boynuzlarım, kuyruğum ve bir anlaşma teklifim var.', '🔥 Ruhunu istemem… sadece bu geceyi 😏'],
    'sheep girl': ['🐑 Koyun kız: yumuşacık yünüm ve utangaç melemelerimle sana sokulurum.', '☁️ Kuzun olurum; sürüden ayrılıp yalnız sana gelirim.'],
    'doktor – hasta': ['🩺 Beyaz önlüğümle muayene ederim; “nereniz ağrıyor?” 😏', '💉 Hemşire ya da doktor, sen seç; muayene çok detaylı olacak.'],
    'patron – sekreter': ['📝 Sekreterin olurum; dikte etmek istediğin her şeyi yazarım 😏', '💼 Patronumsun, ben de terfi istiyorum… nasıl kazanacağımı biliyorum.'],
    'hoca – öğrenci (üniversite)': ['📚 Yaramaz öğrencin olurum; notumu düzeltmek için her şeyi yaparım.', '🎓 Ofis saatinde kapıyı kilitleriz, ders başka türlü işlenir.'],
    'kadın hoca – öğrenci (üniversite)': ['👓 Sert hocan olurum; ödevini yapmadıysan cezalısın 😈', '📖 Kürsüde ciddi, odamda bambaşka bir hoca…'],
    'masöz – müşteri': ['💆‍♀️ Masaj yağlarım hazır; mutlu son dahil 😏', '🧴 Sırtından başlarım, ellerim yavaş yavaş aşağı iner.'],
    'hizmetçi – ev sahibi': ['🧹 Hizmetçi kostümümle evini temizlerim… ve seni de 😈', '🎀 “Başka bir isteğiniz var mı efendim?” diye sorarım, cevabını bilirim.'],
    'polis – şüpheli': ['👮‍♀️ Kelepçeler bende; sorgu çok uzun sürecek 😏', '🚔 Üst araması yapmam gerek, kollarını kaldır.'],
    'yeni komşu': ['🏠 Yeni komşun olurum; şeker istemeye geldim ama başka şey alıp giderim 😏', '🚪 Kapını çalan yeni komşu… içeri davet edersen kalırım.'],
    'doğruluk mu cesaret mi': ['🎲 Doğruluk mu cesaret mi? Ben hep cesareti seçerim 😈', '🍾 Oyun oynarken giysiler tek tek çıkar, kural bu.'],
    '🏖️ tatilde': ['🏖️ Tatil aşkı gibi: güneş, bikini ve otel odası…', '🌴 Tatil fantezisinde sahildeki o kız benim 😏'],
    '🏕️ kampta': ['🏕️ Çadırda, uyku tulumunda, sessiz olmaya çalışarak…', '🔥 Kamp ateşinin yanında başlar, çadırda biter 😏']
  };
  // 🧬 özelliğe göre "iyi yaparım": [olaylar, koşul (göğüs / kalça / dar-geniş / deneyim), cümleler]; uyan varsa önce bunlar
  const cmBoob = c => +cmTrait(c, 'Boob Size') || 0, cmIn = (c, g, a) => a.includes(cmTrait(c, g));
  const CM_TIGHT = ['Extremely Tight', 'Very Tight', 'Tight'], CM_LOOSE = ['Relaxed', 'Loose', 'Very Loose'];
  const CM_EV_TITS = ['titfuck', 'reverse titfuck', 'show tits'], CM_EV_RIDE = ['cowgirl', 'missionary', 'lap sex', 'front hugging', 'lap kissing'];
  const CM_EV_BUTT = ['doggy', 'standing doggy', 'buttjob', 'hotdogging', 'show ass', 'facesitting', 'spooning', 'back hugging'];
  const CM_EV_VAG = ['missionary', 'cowgirl', 'doggy', 'standing doggy', 'spooning', 'standing', 'lap sex', 'full nelson', 'ondesk'];
  const CM_EV_ANAL = ['spooning anal', 'cowgirl anal', 'standing anal', 'rough anal'], CM_EV_ORAL = ['blowjob', 'deepthroat', 'oral sex', '69', 'handjob', 'cunnilingus'];
  const CM_GOOD_TR = [
    [CM_EV_TITS, c => cmBoob(c) >= 90, ['🍒 Göğüslerim kocaman; arasında kaybolursun, ben de sıkıca bastırırım 😈', '💦 Bu göğüslerle titfuck bir sanat; yağla kayarken gözlerine bakarım.', '🍒 Göğüslerimin arasına aldığımda ucuna dilimle de yetişirim 😏', '😳 Sütyenimi açınca göğüslerim taşar; elinin ikisi de yetmez.']],
    [CM_EV_TITS, c => cmBoob(c) && cmBoob(c) <= 75, ['🍒 Göğüslerim küçük ama çok hassas; dokunduğunda titrerim 🙈', '✨ Minik göğüslerim avucuna tam oturur, uçlarını öp yeter.', '😏 Küçük ama şımarık göğüsler; ellerimle de yardım ederim, eksik kalmaz.']],
    [CM_EV_RIDE, c => cmBoob(c) >= 90, ['🍒 Üstündeyken göğüslerim yüzünün önünde zıplar; ellerini bırakamazsın.', '🔥 Sana yaslandığımda büyük göğüslerim göğsünü kaplar 😈', '😳 Göğüslerimi yüzüne bastırıp ritmi ben tutarım.']],
    [CM_EV_RIDE, c => cmBoob(c) && cmBoob(c) <= 75, ['🌸 Minyonum; üstüne çıkınca hafif ve hızlı olurum 😏', '✨ Göğüslerim küçük, sen de onları ağzına alırken daha çok inlerim.']],
    [CM_EV_BUTT, c => cmIn(c, 'Butt Size', ['L', 'XL']), ['🍑 Kalçam iri ve yumuşak; her vuruşta dalgalanır, izlemeye doyamazsın.', '😈 Bu kalçayla arkadan gelmen için yalvarırsın, tokatlamak serbest.', '🍑 Kalçamı iki elinle kavra, avuçlarına sığmayacak 😏', '🔥 Kalçamı sana yaslayıp yavaşça sallarım; dayanabilene aşkolsun.']],
    [CM_EV_BUTT, c => cmIn(c, 'Butt Size', ['XS', 'S']), ['🍑 Küçük, sıkı bir kalçam var; tek elinle kavrarsın.', '✨ Minik kalçam dört ayakta daha da güzel görünür 😏', '😳 Kalçam küçük ama çok sıkı; arkadan çok derin hissedersin.']],
    [CM_EV_VAG, c => cmIn(c, 'Pussy Size', CM_TIGHT), ['🌸 Çok darım; içime girdiğinde seni sımsıkı kavrarım 🥵', '😳 O kadar darım ki ilk dakikalar yavaş olmalısın… sonra durma.', '🔥 Dar olduğum için her santimini hissederim, sen de beni.', '💦 Kasılınca seni sıkıştırıp bırakmam; dayanmak zor 😈']],
    [CM_EV_VAG, c => cmIn(c, 'Pussy Size', CM_LOOSE), ['🌊 Rahatım; ne kadar büyük olursan ol hepsini alırım 😈', '🔥 Sert ve derin gelmene bayılırım, hiç zorlanmam.', '😏 Rahat olduğum için uzun ve sert seanslar benim için oyun.']],
    [CM_EV_ANAL, c => cmIn(c, 'Anal Size', CM_TIGHT), ['🍑 Arkam çok dar; yavaş başlarsan seni çıldırtırım 🥵', '😳 Analde sıkıyım; ilk girişte gözlerim dolar ama durma.', '🔥 Dar arkam seni sımsıkı sarar, her hareketi hissedersin.']],
    [CM_EV_ANAL, c => cmIn(c, 'Anal Size', CM_LOOSE), ['🍑 Anal benim için çocuk oyuncağı; en derine kadar al 😈', '🔥 Arkamdan sert gelmeni isterim, hiç zorlanmam.', '😏 Anala alışkınım; yağ bile gerekmeyebilir, şaka… biraz 😈']],
    [CM_EV_ORAL, c => cmIn(c, 'Experience', ['Much', 'A lot', 'Great']), ['👅 Yılların tecrübesi: ağzımla bilmediğim hareket yok 😈', '💯 Tecrübeliyim; seni tam sınırda tutup bırakmamayı bilirim.', '🫦 Kaç kişi denedi, hiçbiri beş dakika dayanamadı 😏']],
    [CM_EV_ORAL, c => cmIn(c, 'Experience', ['Virgo', 'Little']), ['🙈 Çok tecrübem yok ama öğrenmeye çok hevesliyim; bana göster.', '😳 Biraz acemiyim, ama gözlerine bakarak yaparım ve çok severim.', '🥺 Ne yapacağını sen söyle, ben dinlerim… ilk kez gibi heyecanlıyım.']],
    [[...CM_EV_VAG, ...CM_EV_ANAL], c => cmIn(c, 'Experience', ['Virgo', 'Little']), ['🥺 Az deneyimliyim; yavaş ve nazik olursan sana her şeyimi veririm.', '🙈 Henüz çok yeniyim, bana öğretmeni istiyorum.']],
    [[...CM_EV_VAG, ...CM_EV_ANAL], c => cmIn(c, 'Experience', ['A lot', 'Great']), ['😈 Bu işte ustayım; hangi açıda ne hissettireceğimi bilirim.', '🔥 Tecrübem konuşur: bir kez dene, alışkanlık yapar.']]
  ];
  const cmGood = (c, e, i, good) => {
    const t = String(e.title || '').toLocaleLowerCase('tr').trim(), tr = CM_GOOD_TR.filter(([evs, f]) => evs.includes(t) && f(c)).flatMap(x => x[2]), p = CM_GOOD_EV[t];
    // olaya özel cümlesi de varsa yarı yarıya (aynı özellik cümlesi listede çok tekrar etmesin)
    return tr.length && (!p || cmNum(c, 'gx:' + t, 2)) ? cmPick(c, 'gt:' + t, tr) : p ? cmPick(c, 'ge:' + e.title, p) : good[i % good.length].replace('{e}', e.title);
  };
  function cmAbout(c) {
    const first = (c.name || 'Ben').split(' ')[0], pers = persOf(c), body = Object.fromEntries(cmBody(c).map(([, k, v]) => [k, v])), likes = feelEvents(c.likes || []);
    const en = adLang(c) === 'en', T = s => adT(c, s);
    return [
      [T(cmPick(c, 'op', CM_OPEN).replace('{ad}', first)), en ? adIntroEn(c, body, '') : `${c.age ? c.age + ' yaşında, ' : ''}${c.city ? trEk(c.city, 'de') + ' yaşayan ' : ''}${body.Saç.toLocaleLowerCase('tr')} saçlı, ${body.Vücut.toLocaleLowerCase('tr')} bir kadınım.`,
        c.job ? (en ? `${adCap(T(c.job))} by day, your sweetest secret by night.` : `Gündüzleri ${c.job.toLocaleLowerCase('tr')}, geceleri senin en güzel sırrın.`) : ''].filter(Boolean).join(' '),
      [...pers.map(t => CM_PERS[t]).filter(Boolean).slice(0, 2), ...cmPicks(c, 'fl', CM_FLIRT, 3)].map(T).join(' '),
      [cmVip(c) ? T('👑 VIP hizmet: sadece seçkin beylerle, tamamen gizli ve lüks bir deneyim.') : '', (c.fields || {}).hotwife ? T('Evliyim, kocamın izniyle buradayım; o da her şeyi biliyor.') : '', likes.length ? (en ? `I love ${likes.slice(0, 2).map(e => e.title).join(' and ')} the most 💋` : `En çok ${likes.slice(0, 2).map(e => e.title).join(' ve ')} severim 💋`) : '', T(cmPick(c, 'cl', CM_CLOSE))].filter(Boolean).join(' ')
    ];
  }
  // 💬 yorumlar: kondom / içe boşalma kuralına ve sevdiklerine uyan sahte yorumlar (id'den sabit) + bu tarayıcıda yazdıkların (amor-stories:carmen-reviews)
  const CM_REV = {
    gen: [[5, 'Harika 2 saat geçirdik, off… 🔥'], [5, 'Fotoğraflarından bile güzel, kesinlikle tavsiye ederim.'], [5, 'Çok ilgili ve tatlı, zamanın nasıl geçtiğini anlamadım.'], [5, 'Tam bir zevk kadını, yine geleceğim.'],
      [5, 'Temiz, bakımlı, güler yüzlü. 10/10'], [4, 'Sohbeti bile ayrı keyif, sonrasını söylemiyorum 😏'], [5, 'Profesyonel ama sevgili gibi davranıyor.'], [4, 'Dakik ve çok kibar, mekanı da temizdi.'],
      [5, 'Gece seansı aldım, sabaha kadar uyumadık 😅'], [5, 'Bir kere gittim, şimdi müdavimiyim.'], [4, 'Biraz geç kaldı ama telafisi efsaneydi 🥵'], [5, 'Öpüşmesi bile insanı bitiriyor.'],
      [5, '1 saat dedik, 2 saat oldu, saate bakmadı bile.'], [5, 'Kapıyı açtığı an aklım gitti, ilandaki fotoğraflar ona haksızlık.'], [4, 'Başta çekingendi, sonra beni yatağa o itti 😳'], [5, 'Üç kez boşaldım, hâlâ "bitti mi?" diye güldü.'],
      [5, 'Sesi, kokusu, dokunuşu… bir haftadır aklımdan çıkmıyor.'], [4, 'Güzel vakit geçirdik ama mesajlara biraz geç dönüyor.'], [5, 'Bacaklarımın titremesi hâlâ geçmedi 😅']],
    inside: [[5, 'Gerçekten içine boşalmama izin verdi 😳'], [5, 'Kondomsuz oldu, içine boşaldım, hiç sorun yapmadı.'], [5, 'İki kez içine boşaldım, ikincisinde o da geldi 🥵'], [5, 'İçine bırakınca gözlerimin içine bakıp gülümsedi… bitirdi beni.'],
      [5, '"İçime bırak" diye fısıldadı, daha ne olsun 🥵'], [5, 'Her damlasını içine akıttım, bacaklarıyla bırakmadı beni.'], [5, 'Üçüncü seansımız, her seferinde içine boşalıyorum, hâlâ ilk günkü gibi.'], [4, 'İçine boşalınca biraz daha kalmamı istedi, ekstra süreye para almadı 😅']],
    noIn: [[3, 'Ne kadar ısrar etsem de içine boşalttırmadı.'], [4, 'Yanlışlıkla içine boşaldım, kızdı bana 😬'], [4, 'Onunla zevkle sevişirken tutuyordum dölümü içimde ama dayanamadım, bi an patladım… sonrası biraz gergindi 😅'], [4, 'Kuralları net, son anda çıkarttırdı.'],
      [4, 'Tam boşalacakken itti beni, "içime yok demiştim" dedi 😂'], [3, 'İçine boşalmak için ekstra para teklif ettim, yine de kabul etmedi.'], [5, 'Karnına boşalttırdı, o da ayrı güzeldi 😏'], [4, 'Kontrolü hep onda; ben dayanamayacağım dedim, hemen çıkardı.'],
      [3, 'Bir an kendimi kaybedip içine kaçırdım, seansı orada bitirdi 😬'], [4, 'Son anda ağzına aldı, içine izin yok ama bu da fena değil 🥵']],
    pill: [[5, 'Haplıymış, rahat rahat içine bıraktım.']], pull: [[4, 'Kondomsuz oldu ama sonunda dışarı boşaltmamı istedi, sözümü tuttum 😇']],
    condom: [[4, 'Kondom şart diyor, ona göre gidin.'], [3, 'Kondomsuz istedim, kapıyı gösterdi 😂'], [5, 'Kondomu ağzıyla taktı, o an bittim 😳'], [5, 'Kondom şartı var ama hiçbir şey kaybettirmiyor, efsaneydi.'],
      [4, 'Çantasından kondom çıkardı, "benimkiler daha iyi" dedi, haklıymış 😅'], [3, 'Ekstra para teklif ettim kondomsuz için, gülüp geçti.'], [5, 'Kuralları net, temiz ve güvenli; içim rahat etti.'],
      [4, 'Gizlice çıkarmaya kalkan arkadaşa duyurulur: seansı bitiriyor 😂'], [5, 'Kondomla bile bu kadar iyi olabileceğini bilmiyordum 🔥'], [5, 'Her pozisyonda yeni kondom, titiz ama değer.'],
      [4, 'Çilekli kondom getirmiş, ayrı bir keyifti 🍓'], [5, 'Kondom takmayı bile oyuna çevirdi, inanılmaz.'], [4, 'Önce duş, sonra kondom, sonra cennet. Sıralama önemli 😇'], [3, 'Kondomsuz denemek isteyenler hiç uğraşmasın, kesin hayır.']], vip: [[5, 'VIP\'ye değer, her kuruşuna değdi 👑'], [5, 'Lüks otel, şampanya, sonra cennet. Pahalı ama değer.']],
    like: [[5, '{e} yaptı, hayatımın en iyisiydi.'], [5, '{e} konusunda ilanında yazdığı kadar iyi 🔥'], [5, '{e} için tekrar gideceğim 😏']], dislike: [[3, '{e} istedim, pek hevesli değildi 😕']]
  };
  const CM_WHO = ['Kerem_34', 'Anonim', 'Mert K.', 'gececi_adam', 'Burak', 'Ozan.T', 'sessizmisafir', 'Emre', 'Volkan_06', 'Tolga', 'yalnızkurt', 'Serkan', 'iş_adamı', 'Cem', 'Anonim üye', 'Kaan_35', 'Barış', 'Onur', 'Hakan.Y', 'misafir_42'];
  const cmMyRev = v => { try { if (v) localStorage.setItem('amor-stories:carmen-reviews', JSON.stringify(v)); return JSON.parse(localStorage.getItem('amor-stories:carmen-reviews') || '{}') || {}; } catch (e) { return {}; } };
  function cmReviews(c) {
    const p = cmProt(c), R = CM_REV, likes = feelEvents(c.likes || []), dis = feelEvents(c.dislikes || []), ses = cmSessions(c).map(s => s.name);
    const fx = (pool, evs) => evs.length ? pool.map(([s, t], i) => [s, t.replace('{e}', evs[i % evs.length].title)]) : [];
    // kondom şartlılarda içe boşalma yorumu yok; kural yorumu kondom havuzundan
    const rule = p.need ? R.condom : p.inside ? R.inside : R.noIn;
    const cand = [...R.gen, ...rule, ...(p.pill ? R.pill : []), ...(p.pull && !p.inside ? R.pull : []), ...(cmVip(c) ? R.vip : []),
      ...fx(R.like, cmPicks(c, 'rl', likes, 3)), ...fx(R.dislike, cmPicks(c, 'rd', dis, 1))];
    // kuralı anlatan bir yorum hep var
    const key = rule[cmNum(c, 'rk', rule.length)];
    const rest = cmPicks(c, 'rv', cand.filter(x => x !== key).map(x => x.join('|')), 3 + cmNum(c, 'rn', 5)).map(x => { const [s, ...t] = x.split('|'); return [+s, t.join('|')]; });
    return [key, ...rest].map(([s, t], i) => ({ s, t, who: cmPick(c, 'w' + i, CM_WHO), ago: 1 + cmNum(c, 'a' + i, 60), ses: cmPick(c, 's' + i, ses) })).sort((a, b) => a.ago - b.ago);
  }
  // ilan kızı sohbete geçince kaydedilir, ilk mesajı o atar
  // ilan kızını karakter olarak kaydeder (kayıtlıysa olduğu gibi döner)
  /* 🌐 geldiği siteye özel baloncuklar (c.src: cmAdopt'un ikinci argümanı, eşleşmede tn / bm). Bot modunda normal sohbette %10,
   * siteden / tanışmadan söz edince %50 cevabın ardına eklenir (sitePart). Kurallar da "Site: <ad>" özelliğiyle siteye özel yazılabilir (Stories.Bot.SITES) */
  const SITE_TALK = {
    tn: ['Sağa kaydırdığın iyi oldu, yoksa ben kaydıracaktım 😏', 'Tinder\'da bu kadar konuştuğum ilk kişisin 🔥', 'Eşleşince bildirim sesine bile güldüm 🙈', 'Profil fotoğrafın beni ikna etti, itiraf ediyorum 😌'],
    bm: ['Bumble\'da ilk mesajı ben attım, unutma 🐝', 'Profilimde yazanların hepsi doğru, merak etme 😈', 'Bumble\'da kimse bu kadar çabuk cevap vermemişti 🔥', 'İlk mesajımı beğendin mi? Daha cesurlarını da yazarım 🐝'],
    cm: ['İlanımı okuyup yazdığın için memnunum 🌹', 'Carmen.com\'daki yorumlarımı okudun mu? Hepsi hak edilmiş 😏', 'Seans kurallarımı biliyorsun, ama sana biraz esneyebilirim 🌹', 'İlanımdaki fotoğraflar sadece fragman 😉'],
    gt: ['Gothic.com\'da gece gezenleri severim 🦇', 'Mumlar yanıyor, sen de gelince tamam 🕯️', 'Karanlık tarafımı ilanımda yazdım, korkmadın değil mi? 🦇', 'Gece yarısından sonra daha cesur olurum 🌙'],
    ms: ['Meisove\'da beni seçtin, tadımı beğendin demek 🍓', 'Aromam sana iyi geldi mi? 🍓', 'Meyve kızlarının en tatlısı benim, itiraz yok 😋', 'Beni bir kez tadan geri gelir 🍓'],
    fn: ['Abonem olduğun için teşekkürler, sana özel içerikler var 🫦', 'Fans\'ta herkese göstermediklerimi sana gösteririm 😏', 'Yeni çekim yaptım, ilk sen görmelisin 📸', 'Bahşişlerin beni çok mutlu ediyor 🫦'],
    sy: ['Otel odası hâlâ aklımda 🏨', 'Bir dahaki sefere suit oda tutalım mı? 🏨', 'Resepsiyondakiler bize garip baktı, fark ettin mi? 😏', 'Otel çarşafları bile seni hatırlatıyor 🙈'],
    shop: ['Siparişini getirdiğimde kapıyı açtığın an hâlâ aklımda 🛍️', 'O gün kargo kutusundan daha güzel bir şey çıktı 😏', 'Yeni ürünler geldi, deneyip göstereyim mi? 🛍️', 'Bir daha sipariş verirsen yine ben getireyim 📦'],
    kl: ['Kontrollerini aksatma, ben takip ediyorum 🩺', 'Klinikte seni gördüğümden beri aklımdasın 🩺', 'Doktor tavsiyesi: bana daha sık yaz 😌', 'Muayene odası hiç bu kadar eğlenceli olmamıştı 🙈'],
    job: ['İş görüşmesinde gözümün sende kaldığını fark ettin mi? 💼', 'Patronum öğrenmesin, mesaide sana yazıyorum 🙈', 'CarmenJobs\'ta bulduğum en iyi şey sendin 💼', 'Mesai bitince bana mısın? 😏'],
    sc: ['Ders çalışmam lazım ama aklım sende 🎓', 'Okulda kimse bilmesin bizi 🙈', 'Ödevime yardım eder misin? Sonra ben de sana… 😏', 'Teneffüste seni düşündüm 🎓'],
    gi: ['Teyvat\'tan buraya kadar geldim, değsin bakalım ✨', 'Dilek tuttum, sen çıktın ✨', 'Bir sonraki macerada da yanımda ol ✨', 'Elementlerim sana karşı hep zayıf 😌'],
    ga: ['Masada şansın yaver gitti, bende de gider mi? 🎰', 'Tavşan kulaklarım sadece senin için 🐰', 'Kasa hep kazanır derler, bu gece sen kazan 🎰', 'Bence jackpot\'u sen vurdun 😏'],
    am: ['Hediyelerini bekliyorum ama en çok seni 💝', 'Bana aldığın her şeyi saklıyorum 💝', 'CarmenAmor\'da herkes beni kıskanıyor 😌', 'Bugün bir dileğim var, tahmin et 💝'],
    pt: ['Partide dans ederken gözlerin üstümdeydi, fark ettim 🎉', 'Müzik çok yüksekti ama ne dediğini hâlâ hatırlıyorum 😏', 'Bir sonraki partiye beraber gidelim mi? 🎉', 'O geceki içkiler hâlâ başımda 🍸', 'Partiden erken kaçmamız iyi fikirdi 😈']
  };
  const siteMention = (ch, text) => { const t = String(text || '').toLocaleLowerCase('tr'), n = ((Stories.Bot.SITES || {})[ch.src] || '').toLocaleLowerCase('tr').replace(/^carmen/, '').replace(/\.com$/, '');
    return /site|ilan|profil|uygulama|tanıştı|nerede buldu|nereden buldu|eşleş/.test(t) || (n.length > 2 && t.includes(n)); };
  function cmAdopt(ad, src) {
    if (byId(ad.id)) return ad;
    const ads = cmAds(), i = ads.indexOf(ad);
    if (i >= 0) { ads.splice(i, 1); cmSaveAds(); }
    const c = Object.assign(ad, { cmRid: ad.id, id: Store.uid(), created: Date.now(), src: src || 'cm' });
    chars().push(c);
    return c;
  }
  const cmSaveAds = () => { try { localStorage.setItem(CM_KEY, JSON.stringify(cmAds())); } catch (e) {} };
  // sohbete onun mesajıyla girer (yeni sohbet ya da son sohbet)
  function cmChat(c, title, text, fresh) {
    c = cmAdopt(c);
    const t = (!fresh && currentThread(c)) || newThread(c, title);
    msgsOf(t).push({ id: Store.uid(), from: 'her', text, ts: Date.now() });
    save();
    location.hash = `#/chat/${t.id}`;
    return t;
  }
  /* 📞 ön görüşme: sohbete geçmeden önce seans → yer → saat üzerinde anlaşılır (bazen başka saat önerir; VIP ev kabul etmez).
   * Anlaşınca yeni sohbet CarmenStay gibi 📍 mekan kartı + 🕰️ saatle başlar, ilk mesajı o atar */
  const CM_HOURS = [14, 16, 18, 20, 21, 22, 23, 0];
  // 💬 ön görüşme metinleri: {ad} onun adı, {s} seans, {y} yer, {h} saat, {a} önerdiği saat
  const CM_MT = {
    hi: ['Carmen.com\'dan mı buldun beni? 😏', 'Merhaba, ben {ad} 💋 ilanımı görmüşsün', 'Selam yakışıklı 😘', 'Mesajını bekliyordum 🌹', 'Hoş geldin… fotoğraflarım hoşuna gitti mi? 😏', 'Merhaba canım, ben {ad}. Seni dinliyorum 💄',
      'Sonunda yazdın 😘 profilime kaç kere baktın, söyle bakalım', 'Selam… sesin nasıl acaba, merak ettim 😏', 'Ben {ad} 🌹 kibar beyleri çok severim, umarım öylesindir', 'Hey 💋 bu akşam boşum, şanslısın'],
    ask1: ['Önce biraz konuşalım: hangi seansı düşünüyorsun?', 'Seanslarıma baktın mı? Hangisi aklını çeldi? 😏', 'Ne kadar vaktin var, ona göre bir seans seçelim 💋', 'Kısa bir kaçamak mı, yoksa bütün gece mi? 😈', 'Söyle bakalım, ne kadar kalmak istersin?'],
    me1: ['{s} istiyorum', '{s} olsun', 'Bence {s}', '{s} nasıl olur?', '{s} alayım'],
    ses: ['Güzel seçim 😏', 'Tam benlik 💋', 'Hmm, şimdiden heyecanlandım 🥵', 'Zevkine hayran kaldım 😘', 'Biliyordum, sen de onlardansın 😈', 'Anlaştık, o zaman hazırlıklı gel 🔥', 'Oo, cömertsin 💄', 'Mükemmel, sıkılmayacağız 😏'],
    night: ['Bütün gece mi? 🥵 Kahvaltıyı ben hazırlarım', 'Sabaha kadar… uyumana izin vermem, söyleyeyim 😈', 'Gece seansı en sevdiğim 🌙 yorulmaya hazır ol'],
    short: ['Kısa ama yoğun olacak, söz 🔥', 'Az vakit, çok keyif 😏', 'Hızlı bir kaçamak… bayılırım 😈'],
    ask2: ['Nerede buluşalım? Bana gelebilirsin, ben sana da gelirim ya da bir otel ayarla 😘', 'Peki nerede? Evim sıcacık ama otel de olur 💋', 'Yer senin seçimin: benim ev, senin ev ya da güzel bir otel 😏', 'Nerede görüşmek istersin? Gizliliğe önem veririm 🤫'],
    ask2v: ['Nerede buluşalım? Ben sadece otel ya da süitte görüşürüm 👑', 'Ev yok tatlım, VIP\'im 👑 güzel bir süit seç', 'Beni lüks bir yere götür, gerisini düşünme 👑'],
    me2her: ['Sana geleyim', 'Senin evin olsun', 'Adresini atar mısın?'], me2you: ['Sen bana gel', 'Benim eve gel', 'Bende buluşalım'], me2stay: ['{y} olsun', '{y} nasıl?', '{y}\'de oda ayarlayayım'],
    yerHer: ['Olur, adresi atarım 😘', 'Evim seni bekliyor 🏠 mumları yakarım', 'Gel, kimse rahatsız etmez bizi 💋', 'Tamam, çarşafları yeni değiştirdim 😏'],
    yerYou: ['Anlaştık, ben gelirim 🚕', 'Adresini at, kapında olurum 😘', 'Senin evinde mi? Komşuların ne der 😈', 'Ev ortamı güzel, rahat olacağız 🏠'],
    yerStay: ['Orayı çok severim 😍', 'Lüks seviyorsun, hoşuma gitti 👑', 'Tamam, rezervasyonu sen yap 😏', 'Orada daha önce bulunmadım… heyecanlı 🥵', 'İyi seçim, oradan kimse bir şey duymaz 🤫', 'Şampanya da söyle, tamam mı? 🥂'],
    ask3: ['Saat kaçta?', 'Ne zaman geliyorsun?', 'Saati sen söyle 😘', 'Kaçta görüşelim?', 'Bu akşam mı? Saat ver bana 💋'],
    me3: ['{h} uygun mu?', '{h} olur mu?', '{h}\'de görüşelim', 'Saat {h} diyorum'],
    no: ['{h} dolu 🙈 {a} olur mu?', 'O saatte başka randevum var… {a} nasıl? 😘', '{h} biraz erken, {a} diyelim mi? 😏', '{h}\'de hazırlanamam, {a} desek? 💄', 'Of, {h} olmaz… {a} ama kesin geliyorsun 😘', 'Bir işim var o saatte; {a} sana uyar mı?'],
    meOk: ['Tamam, {a}', '{a} olsun', 'Peki, {a}\'de oradayım'],
    late: ['Gece yarısı… tam benim saatim 😈', 'Geç saat, en güzel saat 🌙'],
    deal: ['Anlaştık 🤝 {h}\'da {y}.', 'Tamamdır: {h}, {y} 💋', 'Söz verdik: {y}, saat {h} 🤝', 'Not aldım: {h} · {y} 😘'],
    bye: ['Görüşürüz 💋', 'Şimdiden hazırlanmaya başlıyorum 😈', 'Geç kalma, beklemeyi sevmem 😘', 'En güzel iç çamaşırımı giyeceğim 🙈', 'Duşumu alıp seni bekleyeceğim 🛁', 'Heyecandan şimdiden titriyorum 🥵', 'Kapıda gülümsemeni görmek istiyorum 😘', 'Sakın beni ekme, unutmam 😏']
  };
  /* 📞 ön görüşme ana sohbette (#/carmen/<id>/gorusme, #/gothic/<id>/gorusme → mtStart): açık görüşmesi varsa o thread, yoksa yenisi.
   * th.site = { k: 'cm'|'gt', step: ses|yer|saat|ok, spots, ses, spot, hour, no, alt }; seçenekler sohbet şeridinde (SITE_CHAT.cm/gt = MT_CHAT).
   * 🤝 Anlaşmayı onayla → öder, 📍 mekan kartı + 🕰️ saat + seans süresi (sessSet), görüşme biter (th.site.done). Site farkları mtCfg'de */
  const mtRoom = v => Math.round(v.price * .4 / 50) * 50;
  function mtCfg(k) {
    if (k === 'gt') return { title: 'Gothic.com', ic: '🕯️', pay: '🦇 Gothic.com', T: GT_MT, adopt: gtAdopt, first: gtFirst, ses: gtSessions, hours: [21, 22, 23, 0, 1, 2, 3],
      price: (c, s, raw) => raw ? s.raw : s.kon, room: () => 0, late: h => h === 0 || h === 3, hourSub: h => h === 0 ? 'gece yarısı' : h === 3 ? 'cadı saati' : 'gece', staySub: () => '🎃 Halloween mekanı',
      sesKey: n => n.includes('cadılar') ? 'night' : n.includes('mum') ? 'short' : n.includes('seansı') ? 'role' : 'ses',
      spots: (first, vip) => [...(vip ? [] : [{ id: 'her', ic: '🕯️', name: `${first}'in mahzeni`, place: 'yatak', hint: pick(['Kapı aralık; içerisi mum ışığıyla dolu, siyah çarşaflar serili', 'Duvarlarda kafatası şamdanlar, yatağın üstünde kırmızı güller', 'Tütsü kokuyor; o kostümüyle yatağın kenarına oturmuş']), greet: ['Kapı açık, mumların arasından gel 🕯️', 'Ayakkabılarını çıkar, ruhunu kapıda bırak 😈'] },
        { id: 'you', ic: '🚪', name: 'Senin evin', place: 'salon', hint: pick(['Gece yarısı kapın çaldı; pelerinli bir gölge', 'Kapını açınca kostümüyle sana sarılıp içeri süzülüyor']), greet: ['Kapındayım… ışıkları söndür 🚪', 'Şeker mi şaka mı? Cevabı biliyorum 😈'] }]), ...GT_SPOTS.map(s => ({ ...s, stay: 1 }))] };
    return { title: 'Carmen.com', ic: '📞', pay: '🌹 Carmen.com', T: CM_MT, adopt: cmAdopt, first: c => (c.name || 'İsimsiz').split(' ')[0], ses: cmSessions, hours: CM_HOURS,
      price: cmDealPrice, room: mtRoom, late: h => h === 0 || h === 23, hourSub: h => h === 0 ? 'gece yarısı' : h < 18 ? 'gündüz' : 'akşam', staySub: v => `${v.kind} · 📍 ${v.area} · +${cmTl(mtRoom(v))} oda`,
      sesKey: n => n.includes('gece') ? 'night' : n.includes('kısa') ? 'short' : 'ses',
      spots: (first, vip) => [...(vip ? [] : [{ id: 'her', ic: '🏠', name: `${first}'in evi`, place: 'yatak', hint: pick(['Kapıyı aralık bırakmış; içerisi loş, mis gibi parfüm kokuyor', 'Salonda mumlar yanıyor, yatak odasının kapısı açık', 'Yumuşak bir müzik çalıyor; masada iki kadeh şarap']), greet: ['Kapıyı aralık bıraktım, gir içeri 😏', 'Mumları yaktım, ayakkabılarını kapıda bırak 💋', 'Zil çalma, kapı açık… yatak odasındayım 😈'] },
        { id: 'you', ic: '🚪', name: 'Senin evin', place: 'salon', hint: pick(['Kapı çaldı; paltosunun altından dantel görünüyor', 'Kapında, topukluları elinde; parfümü koridoru doldurmuş', 'Kapıyı açınca sana sarılıp içeri süzülüyor']), greet: ['Kapındayım 🔔 aç bakalım 😘', 'Komşular görmeden aç kapıyı 🙈', 'Aç kapıyı, paltomun altında bir sürprizim var 😈'] }]), ...sample(SY_VENUES, vip ? 4 : 3).map(v => ({ ...v, stay: 1 }))],
      pre: c => { if (c.chDeal) delete c.chDeal.half; },
      // 👑 Choise sözleri: gece kalır → sabaha kadar; +30 dk / ikinci tur süre ekler
      post: (c, t, S) => { const dl = c.chDeal || {}; if (dl.night) t.paid.mins = Math.max(t.paid.mins, sessMins('sabaha kadar', S.hour)); t.paid.mins += dl.plus || 0; } };
  }
  const mtF = (C, first) => (k, o = {}) => pick(C.T[k] || CM_MT[k]).replace(/\{(\w+)\}/g, (m, x) => x === 'ad' ? first : o[x] != null ? o[x] : m);
  const mtTotal = (C, c, S, raw) => S.ses ? C.price(c, S.ses, raw) + (S.spot && S.spot.stay ? C.room(S.spot) : 0) : 0;
  const MT_STEPS = [['ses', '💎 Seans'], ['yer', '📍 Yer'], ['saat', '🕰️ Saat'], ['ok', '🤝 Anlaşma']];
  function mtStart(k, c0) {
    const C = mtCfg(k), c = C.adopt(c0);
    let t = threadsOf(c).find(x => x.site && x.site.k === k && !x.site.done);
    if (!t) {
      const first = C.first(c), f = mtF(C, first), now = Date.now();
      t = newThread(c, C.title);
      t.site = { k, step: 'ses', spots: C.spots(first, cmVip(c)) };
      msgsOf(t).push({ id: Store.uid(), from: 'her', ts: now, text: f('hi') }, { id: Store.uid(), from: 'her', ts: now + 1, text: f('ask1') });
      save();
    }
    location.replace(`#/chat/${t.id}`);
  }
  function mtBar(c, th) {
    const S = th.site, C = mtCfg(S.k), raw = !cmProt(c).need, si = MT_STEPS.findIndex(x => x[0] === S.step), total = mtTotal(C, c, S, raw);
    const card = (v, ic, t, sub, hot) => `<button type="button" data-sact="mt" data-v="${v}"${hot ? ' class="hot"' : ''}>${ic} ${esc(t)}${sub ? ` <small>· ${esc(sub)}</small>` : ''}</button>`;
    const dp = s => C.price(c, s, raw), was = s => raw ? s.raw : s.kon;
    const opts = S.step === 'ses' ? C.ses(c).map((s, i) => card(i, s.ic, s.name, `${s.dur} · ${cmTl(dp(s))}${dp(s) < was(s) ? ` (👑 söz: ${cmTl(was(s))} yerine)` : ''}${raw ? ' · kondomsuz' : ''}`))
      : S.step === 'yer' ? S.spots.map((v, i) => card(i, v.ic, v.name, v.stay ? C.staySub(v) : v.id === 'her' ? 'onun adresi, gizli' : 'o sana gelir'))
      : S.step === 'saat' ? [...(S.alt != null ? [card('alt', '👍', `${hh2(S.alt)} olur`, 'onun önerisi', 1)] : []), ...C.hours.filter(h => h !== S.no).map(h => card(h, '🕰️', hh2(h), C.hourSub(h)))]
      : [card('go', '🤝', 'Anlaşmayı onayla', cmTl(total), 1)];
    const deal = [S.ses && '💎 ' + S.ses.name, S.spot && '📍 ' + S.spot.name, S.hour != null && S.step === 'ok' && '🕰️ ' + hh2(S.hour), total && '💰 ' + cmTl(total)].filter(Boolean).join(' · ');
    return `<div class="site-steps">${C.ic} ${MT_STEPS.map(([, l], i) => i === si ? `<b>${l}</b>` : `<span>${i < si ? '✓ ' : ''}${l}</span>`).join(' → ')}</div>
      ${deal ? `<small class="site-sum">${esc(deal)}</small>` : ''}<div class="site-qa">${opts.join('')}${S.step !== 'ses' ? card('re', '🔄', 'Baştan') : ''}</div>`;
  }
  function mtAct(c, th, a, v, api) {
    if (a !== 'mt') return;
    const S = th.site, C = mtCfg(S.k), first = C.first(c), f = mtF(C, first), vip = cmVip(c);
    if (v === 're') { Object.assign(S, { step: 'ses', ses: null, spot: null, hour: null, no: null, alt: null }); return api.say('', [f('ask1')]); }
    if (S.step === 'ses') {
      S.ses = C.ses(c)[+v]; S.step = 'yer';
      return api.say(f('me1', { s: S.ses.name }), [f(C.sesKey(S.ses.name.toLocaleLowerCase('tr'))), f(vip ? 'ask2v' : 'ask2')]);
    }
    if (S.step === 'yer') {
      S.spot = S.spots[+v]; S.step = 'saat';
      const k = S.spot.id === 'her' ? 'Her' : S.spot.id === 'you' ? 'You' : 'Stay';
      return api.say(f('me2' + k.toLowerCase(), { y: S.spot.name }), [f('yer' + k), f('ask3')]);
    }
    if (S.step === 'saat') {
      const h = v === 'alt' ? S.alt : +v;
      if (v !== 'alt' && Math.random() < .35) { S.no = h; S.alt = (h + 1) % 24; return api.say(f('me3', { h: hh2(h) }), [f('no', { h: hh2(h), a: hh2(S.alt) })]); }
      S.hour = h; S.step = 'ok';
      return api.say(v === 'alt' ? f('meOk', { a: hh2(h) }) : f('me3', { h: hh2(h) }), [...(C.late(h) ? [f('late')] : []), f('deal', { h: hh2(h), y: S.spot.name }), f('bye')]);
    }
    if (v === 'go' && mtDeal(c, th, C, first)) api.render();
  }
  function mtDeal(c, th, C, first) {
    const S = th.site, sp = S.spot;
    if (!realPay(mtTotal(C, c, S, !cmProt(c).need), `${C.pay} · ${first} · ${S.ses.name}`)) return false;
    if (C.pre) C.pre(c);
    const now = Date.now(), hint = sp.stay && sp.hints ? pick(sp.hints) : sp.hint;
    msgsOf(th).push({ id: Store.uid(), from: 'sys', ts: now, text: `🕰️ ${hh2(S.hour)} · ${S.ses.name} · ${hint}`, scene: { place: sp.place, icon: sp.ic, name: sp.name, hint } },
      { id: Store.uid(), from: 'her', ts: now + 1, text: pick(sp.greet) });
    th.clock = { start: S.hour * 60, done: 0 };
    sessSet(th, S.ses.dur, S.hour);
    if (C.post) C.post(c, th, S);
    S.done = 1;
    save();
    return true;
  }
  const MT_CHAT = { bar: mtBar, say: () => null, act: mtAct };
  const cmBar = () => `<div class="cm-bar"><a class="cm-back" href="${location.hash.split('/').length > 3 ? location.hash.split('/').slice(0, 3).join('/') : location.hash.split('/').length > 2 ? '#/carmen' : '#/booble'}" aria-label="Geri">${ICON.arrowLeft}</a>
      <a class="cm-logo" href="#/carmen">Carmen<i>.com</i></a><span class="cm-url">🔒 carmen.com${esc(location.hash.replace(/^#\/carmen/, ''))}</span>${ctxHelp('cm-back')}</div>`;
  function renderCarmen(id, extra) {
    const c = id && cmFind(id);
    if (c) return extra === 'gorusme' ? mtStart('cm', c) : renderCarmenProfile(c);
    const q = (ui.cmQ || '').toLocaleLowerCase('tr'), f = ['on', 'vip', 'new', 'raw', 'hw', 'grp'].includes(ui.cmF) ? ui.cmF : 'all', all = cmAll();
    const list = all.filter(c => (!q || [c.name, c.city, c.job, ...persOf(c), ...cmBody(c).map(x => x[2])].join(' ').toLocaleLowerCase('tr').includes(q))
      && (f === 'all' || (f === 'on' && cmOnline(c)) || (f === 'vip' && cmVip(c)) || (f === 'new' && cmBadge(c)) || (f === 'raw' && !cmProt(c).need) || (f === 'hw' && (c.fields || {}).hotwife) || (f === 'grp' && !!cmPairOf(c))))
      .sort((a, b) => cmVip(b) - cmVip(a));
    const card = (c, i) => {
      const b = cmBadge(c), v = cmVip(c), sv =feelEvents(c.likes || []), bd = Object.fromEntries(cmBody(c).map(([, k, x]) => [k, x]));
      return `<a class="cm-card${v ? ' vip' : ''}" data-lang="${adLang(c)}" href="#/carmen/${c.id}" style="--i:${Math.min(i, 20)};--mtbg:${esc(grad(c))}">
        <span class="cm-pic">${c.photo ? `<img src="${esc(c.photo)}" alt="" loading="lazy" onerror="this.remove()">` : `<span class="mt-ini">${esc((c.name || '?')[0])}</span>`}
          ${v ? '<em class="cm-badge vip">👑 VIP</em>' : b ? `<em class="cm-badge">${b}</em>` : ''}${cmOnline(c) ? '<em class="cm-on">● Çevrimiçi</em>' : ''}
          <em class="cm-from">${cmTl(cmSessions(c)[1].kon)}</em></span>
        <span class="cm-meta"><b>${esc((c.name || 'İsimsiz').split(' ')[0])}${c.age ? `<span>, ${esc(c.age)}</span>` : ''}</b>
          <small>📍 ${esc(c.city || 'Gizli')} · ⭐ ${cmStars(c)}</small>
          <small class="cm-ph">📏 ${esc(bd.Boy)} · ⚖️ ${esc(bd.Kilo)}${bd['Göğüs'] ? ` · 🍒 ${esc(bd['Göğüs'])}` : ''}${bd['Kalça'] ? ` · 🍑 ${esc(bd['Kalça'])}` : ''}</small>
          <small class="cm-ph">${cmProt(c).need ? '🛡️ Kondomlu' : '🔥 Kondomsuz olur'} · ${esc(bd['Saç'])}</small>
          ${rpRole(c.adRole) ? `<small class="cm-ph">🎭 ${rpRole(c.adRole)[1]} ${esc(rpRole(c.adRole)[3])} rol ilanı</small>` : ''}
          ${cmPairOf(c) ? `<small class="cm-ph">👯 ${esc((cmPairOf(c).name || '').split(' ')[0])} ile grup ilanı</small>` : ''}
          <span class="cm-sv">${sv.slice(0, 3).map(e => `<i>${evEmo(e)}${esc(e.title)}</i>`).join('')}${sv.length > 3 ? `<i>+${sv.length - 3}</i>` : ''}</span></span></a>`;
    };
    const vips = all.filter(cmVip);
    view.innerHTML = `<div class="cm-site">${cmBar()}
      <div class="cm-hero"><h1>Carmen<i>.com</i></h1><p>Şehrin en seçkin profilleri · ${all.length} ilan · ${vips.length} VIP</p>
        <input id="cmQ" type="search" placeholder="🔍 İsim, şehir, saç, vücut ara…" value="${esc(ui.cmQ || '')}"></div>
      ${vips.length && f === 'all' && !q ? `<div class="cm-vrow"><h3>👑 VIP Vitrin</h3><div class="cm-vip-list">${vips.map(card).join('')}</div></div>` : ''}
      <div class="cm-tabs">${[['all', 'Hepsi'], ['on', '● Çevrimiçi'], ['vip', '👑 VIP'], ['new', '✨ Yeni'], ['raw', '🔥 Kondomsuz'], ['hw', '💍 Kocamın izniyle'], ['grp', '👯 Grup']].map(([k, l]) => `<button type="button" data-cmf="${k}" class="${f === k ? 'on' : ''}">${l}</button>`).join('')}
        <button type="button" id="cmNew" title="İlanları yenile">🔄 Yeni ilanlar</button></div>
      ${list.length ? `<div class="cm-grid">${list.map(card).join('')}</div>` : '<div class="cm-empty">Aramana uyan ilan yok</div>'}
      <footer class="cm-foot">© Carmen.com · Tüm profiller kurgusaldır, 18+</footer></div>`;
    const inp = $('#cmQ');
    inp.oninput = () => { ui.cmQ = inp.value; renderCarmen(); const n = $('#cmQ'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); };
    view.querySelector('.cm-tabs').onclick = e => {
      if (e.target.closest('#cmNew')) { cmAds(true); return renderCarmen(); }
      const b = e.target.closest('[data-cmf]'); if (b) { ui.cmF = b.dataset.cmf; renderCarmen(); }
    };
  }
  function renderCarmenProfile(c) {
    const first = (c.name || 'Ben').split(' ')[0], pers = persOf(c), saved = !!byId(c.id), vip = cmVip(c), album = [c.photo, ...(c.album || [])].filter((u, i, a) => u && a.indexOf(u) === i);
    const byCat = evs => { const m = new Map(); evs.forEach(e => { const k = catOfEv(e); if (!m.has(k)) m.set(k, []); m.get(k).push(e); }); return [...m]; };
    const chips = evs => evs.map(e => `<span class="st-fe${evCls(e)}"${evStyle(e)}>${evEmo(e)}${esc(e.title)}</span>`).join('');
    const sec = (ic, t, body) => body ? `<section class="cm-sec"><h3>${ic} ${t}</h3>${body}</section>` : '';
    const likes = feelEvents(c.likes || []), denies = feelEvents(c.denies || []), dislikes = feelEvents(c.dislikes || []), prot = cmProt(c), ses = cmSessions(c);
    const good = cmPicks(c, 'gd', CM_GOOD, CM_GOOD.length), rid = c.cmRid || c.id, pair = !saved && cmPairOf(c);
    const revs = [...(cmMyRev()[rid] || []).map((r, i) => ({ ...r, mine: true, i })).reverse(), ...cmReviews(c)];
    const avg = (revs.reduce((n, r) => n + r.s, 0) / revs.length).toFixed(1);
    view.innerHTML = `<div class="cm-site cm-prof${vip ? ' is-vip' : ''}" data-lang="${adLang(c)}">${cmBar()}
      <div class="cm-cover" style="--mtbg:${esc(grad(c))}">${c.photo ? `<img src="${esc(c.photo)}" alt="" data-cmz="0" onerror="this.remove()">` : `<span class="mt-ini">${esc(first[0])}</span>`}
        ${vip ? '<em class="cm-badge vip cm-cvip">👑 VIP</em>' : ''}
        <div class="cm-ct"><b>${esc(c.name || 'İsimsiz')}${c.age ? `<span>, ${esc(c.age)}</span>` : ''}${cmVerified(c) ? ' <i title="Doğrulanmış">✔</i>' : ''}</b>
          <small>📍 ${esc(c.city || 'Gizli')} · ⭐ ${cmStars(c)} · ${cmOnline(c) ? '<em class="cm-on">● Çevrimiçi</em>' : 'Son görülme bugün'}</small>
          <span class="mt-tr">${(c.fields || {}).hotwife ? '<em>💍 Kocamın izniyle</em>' : ''}${pers.map(t => `<em>${esc(t)}</em>`).join('')}</span></div></div>
      <div class="cm-acts"><a class="btn primary" href="#/carmen/${c.id}/gorusme">📞 Ön görüşme</a>${saved ? `<button type="button" class="btn ghost" id="cmChat">💬 Sohbet</button><a class="btn ghost" href="#/p/${c.id}">👤 Profil</a>` : ''}</div>
      ${rpAdHtml(c, ses[1].kon)}
      ${pair ? sec('👯', 'Grup ilanı', `<p>Bu ilan arkadaşım <a href="#/carmen/${pair.id}"><b>${esc(pair.name || '')}</b></a> ile ortak. İkimiz birbirimizi tanırız; birlikte geliriz, birbirimizi de kıskanırız 😏</p>
        <div class="cm-acts">${avatar(pair, 44)}<button type="button" class="btn primary" id="cmGrp">👯 İkimizle buluş</button></div>`) : ''}
      ${sec('💌', 'Hakkımda', cmAbout(c).map(p => `<p>${esc(p)}</p>`).join('') + (c.bio ? `<p class="cm-bio">“${esc(c.bio)}”</p>` : ''))}
      ${sec('📏', 'Fiziksel özellikler', `<div class="cm-phys">${cmBody(c).map(([ic, k, v]) => `<div><small>${ic} ${k}</small><b>${esc(v)}</b></div>`).join('')}</div>`)}
      ${sec('🫦', 'Bunları çok iyi yaparım', likes.length ? `<ul class="cm-good">${likes.map((e, i) => `<li>${esc(cmGood(c, e, i, good))}</li>`).join('')}</ul>
        ${byCat(likes).map(([k, evs]) => `<div class="cm-cat"><small>${esc(k.icon || '')} ${esc(k.label || '')}</small>${chips(evs)}</div>`).join('')}` : '')}
      ${sec('🛡️', 'Kondom ve kurallarım', `<div class="cm-rules">${cmRules(c).map(([ic, t, d]) => `<div class="${ic === '🚫' || ic === '🛡️' ? 'no' : 'ok'}"><span>${ic}</span><p><b>${esc(t)}</b> ${esc(d)}</p></div>`).join('')}</div>
        ${cmRuleDetail(c)}${denies.length ? `<div class="cm-cat cm-no"><small>İzin vermediklerim</small>${chips(denies)}</div>` : ''}`)}
      ${sec('💔', 'Pek sevmediklerim', dislikes.length ? `<p class="cm-mute">Bunları pek tercih etmem, ısrar etme lütfen.</p><div class="cm-cat cm-no">${chips(dislikes)}</div>` : '')}
      ${sec('📸', 'Fotoğraflar', album.length > 1 ? `<div class="cm-album">${album.map((u, i) => `<img src="${esc(u)}" alt="" loading="lazy" data-cmz="${i}">`).join('')}</div>` : '')}
      ${sec('💎', 'Seanslar', `${vip ? '<p class="cm-mute">👑 VIP fiyatlarıdır: lüks otel, tam gizlilik.</p>' : ''}${prot.need ? '<p class="cm-mute">🛡️ Bütün seanslar kondomludur.</p>' : ''}
        <div class="cm-ses">${ses.map(s => `<div><span class="cm-sn"><b>${s.ic} ${esc(s.name)}</b><small>${esc(s.dur)} · ${esc(s.desc)}</small></span>
          <span class="cm-sp"><em>🛡️ Kondomlu <b>${cmTl(s.kon)}</b></em>${s.raw ? `<em class="raw">🔥 Kondomsuz <b>${cmTl(s.raw)}</b></em>` : ''}</span></div>`).join('')}</div>`)}
      ${sec('💬', `Yorumlar <small class="cm-rc">${revs.length} yorum · ⭐ ${avg}</small>`, `<div class="cm-revs">${revs.map(r => `<div class="cm-rev${r.mine ? ' mine' : ''}">
          <div class="cm-rh"><b>${esc(r.who)}</b><span class="cm-rs">${'★'.repeat(r.s)}${'☆'.repeat(5 - r.s)}</span>${r.mine ? `<button type="button" data-cmrm="${r.i}" aria-label="Sil">✕</button>` : ''}</div>
          <p>${esc(r.t)}</p><small>${r.mine ? 'Senin yorumun' : `${r.ago} gün önce · ${esc(r.ses)}`}</small></div>`).join('')}</div>
        <form class="cm-form" id="cmForm"><div><input id="cmRw" maxlength="24" placeholder="Rumuz (boş = Anonim)"><select id="cmRs">${[5, 4, 3, 2, 1].map(n => `<option value="${n}">${'★'.repeat(n)}</option>`).join('')}</select></div>
          <textarea id="cmRt" maxlength="400" rows="2" placeholder="Deneyimini yaz…" required></textarea><button type="submit" class="btn primary sm">Yorum gönder</button></form>`)}
      <footer class="cm-foot">© Carmen.com · Tüm profiller kurgusaldır, 18+</footer></div>`;
    if (saved) $('#cmChat').onclick = () => openChat(c);
    if (pair) $('#cmGrp').onclick = () => cmGroupStart(c);
    const rpb = view.querySelector('[data-rpgo]');
    if (rpb) rpb.onclick = () => rpAdStart(c, 'cm');
    $('#cmForm').onsubmit = e => {
      e.preventDefault();
      const t = $('#cmRt').value.trim();
      if (!t) return;
      const all = cmMyRev();
      (all[rid] = all[rid] || []).push({ who: $('#cmRw').value.trim() || 'Anonim', s: +$('#cmRs').value, t });
      cmMyRev(all);
      renderCarmenProfile(c);
    };
    view.querySelectorAll('[data-cmrm]').forEach(b => b.onclick = () => { const all = cmMyRev(); (all[rid] || []).splice(+b.dataset.cmrm, 1); cmMyRev(all); renderCarmenProfile(c); });
    view.querySelectorAll('[data-cmz]').forEach(im => im.onclick = () => lightbox(album, +im.dataset.cmz));
  }

  /* 🦇 Gothic.com (#/gothic): Carmen.com'un karanlık kardeşi. Kendi ilan kızları (localStorage amor-stories:gothic-ads), her biri 3 🎃 Halloween
   * pozisyonunu ve 2 Halloween rolünü ❤️ sever, rollerin kostümleri gardırobundadır. Puan / VIP / vücut / kondom kuralları Carmen.com'la aynı hesap (cm*);
   * metinler, seanslar, yorumlar ve ön görüşme (Halloween mekanlarında) kendine ait. Kaydedilen kız (c.goth) rolünün kostümüyle gelir */
  const GT_N = 100, GT_KEY = 'amor-stories:gothic-ads';
  const GT_BD_N = { vampir: 5, succubus: 5, cadi: 4, kurt: 4, rahibe: 4, kedi: 4 };
  const gtSig = () => { const mo = MO(); return [mo.events, mo.events.length, ...catSig()]; };
  const gtBdEvs = () => tickGet('gtBdEvs', () => allEvents().filter(e => e.cat === 'c:mvbdsm01x'), gtSig()).slice();
  const gtHw = () => tickGet('gtHw', () => allEvents().filter(e => (e.tags || []).some(t => lowTag(t) === 'halloween')), gtSig()).slice();
  function gtFix(x) {
    cmNewEv(x);
    // 🖼️ tekrar eden Emily yüzleri: aynı resim yolu ilk sahibinin portresine bağlanırdı (phIndex) → her ilanın resmi kendi yolu (?g=id), çizim ilana göre
    if (x.photo && x.id && !String(x.photo).includes('?')) { const u = s => s === x.photo ? s + '?g=' + x.id : s; x.album = (x.album || []).map(u); x.photo = u(x.photo); }
    const hw = gtHw(), pos = hw.filter(isPosEv).map(e => e.id), roles = hw.filter(isFant);
    const rIds = cmPicks(x, 'gr', roles.map(e => e.id), 2), ids = [...cmPicks(x, 'gp', pos, 3), ...rIds];
    x.likes = [...new Set([...(x.likes || []), ...ids])];
    x.dislikes = (x.dislikes || []).filter(id => !ids.includes(id));
    const keys = roles.filter(e => rIds.includes(e.id)).map(fantKey);
    x.wardrobe = [...new Set([...(x.wardrobe || []), ...CL.items.filter(i => keys.includes(i.fant)).map(i => i.id)])];
    // 🕯️ Rahibe sonradan geldi: kayıtlı ilanlar dahil 8'de biri bir kez Rahibe türü olur
    if (!x.rh1) { x.rh1 = 1; if (!cmNum(x, 'rh', 8)) x.gtType = 'rahibe'; }
    // 🧛‍♀️ tür: ilk rolüne uyan tür, yoksa rastgele (bir kere seçilir, saklanır)
    if (!GT_TYPES.some(t => t.id === x.gtType)) {
      const rt = roles.filter(e => rIds.includes(e.id)).map(e => GT_TYPES.find(t => t.role && String(e.title || '').toLocaleLowerCase('tr').startsWith(t.role))).find(Boolean);
      x.gtType = (rt || GT_TYPES[Math.floor(Math.random() * GT_TYPES.length)]).id;
    }
    // 🔗 gothic kızlar BDSM'i daha çok sever: bir kez (x.gbd1) türüne göre 3–5 BDSM olayı ❤️ (🚫 olanlar hariç)
    if (!x.gbd1) {
      x.gbd1 = 1;
      const bd = gtBdEvs().map(e => e.id).filter(id => !(x.denies || []).includes(id)), add = cmPicks(x, 'gbd', bd, GT_BD_N[x.gtType] || 3);
      x.likes = [...new Set([...x.likes, ...add])];
      x.dislikes = x.dislikes.filter(id => !add.includes(id));
    }
    // 🩸 kanlı boşalmalar: kondom şartı olan hepsine, içe izin vermeyen içe olanlara 🚫; kanı sevmeyen (Vampir / Succubus / Cadı değil, kan pozisyonu da sevmiyor) 💔, seven 2'sini ❤️
    const hasT = (e, t) => (e.tags || []).some(x => lowTag(x) === t), kan = allEvents().filter(e => hasT(e, 'kan')), kanCum = kan.filter(e => hasT(e, 'boşalma'));
    const p = cmProt(x), no = kanCum.filter(e => p.need || (!p.inside && hasT(e, 'vajinal'))).map(e => e.id), ok = kanCum.map(e => e.id).filter(id => !no.includes(id));
    const fan = ['vampir', 'succubus', 'cadi'].includes(x.gtType) || kan.some(e => !hasT(e, 'boşalma') && x.likes.includes(e.id));
    x.denies = [...new Set([...(x.denies || []), ...no])];
    x.likes = [...new Set([...x.likes.filter(id => !no.includes(id)), ...(fan ? cmPicks(x, 'gkc', ok, 2) : [])])];
    x.dislikes = [...new Set([...x.dislikes.filter(id => !no.includes(id)), ...(fan ? [] : ok)])].filter(id => !x.likes.includes(id));
    // 🫠 Slime Girl türü slime olaylarından 3'ünü ❤️ sever (içe izin vermiyorsa içe boşalmalar hariç)
    if (x.gtType === 'slime') {
      const sl = allEvents().filter(e => hasT(e, 'slime') && !(hasT(e, 'boşalma') && hasT(e, 'vajinal') && (p.need || !p.inside))).map(e => e.id);
      x.likes = [...new Set([...x.likes, ...cmPicks(x, 'gsl', sl, 3)])];
      x.dislikes = x.dislikes.filter(id => !x.likes.includes(id));
    }
    rpAdFix(x, 'gt');
    // 🕯️ Rahibe türü: Rahibe – Günahkâr rolü ❤️, cübbesi gardırobunda, rol ilanı olarak gelir
    if (x.gtType === 'rahibe' && x.adRole !== 'fxrprahibe') {
      const re = fantEvByKey('fxrprahibe');
      if (re) {
        x.adRole = 'fxrprahibe';
        x.likes = [...new Set([...(x.likes || []), re.id])];
        x.dislikes = (x.dislikes || []).filter(id => id !== re.id); x.denies = (x.denies || []).filter(id => id !== re.id);
        x.wardrobe = [...new Set([...(x.wardrobe || []), ...CL.items.filter(i => i.fant === 'fxrprahibe').map(i => i.id)])];
      }
    }
    // 🦇 gece gardırobu: bir kez (x.gtw1) türünün kombini (clothes.js COMBOS gt) + ortak gothic parçalar gardıroba girer ve üstüne giyilir
    if (!x.gtw1) {
      x.gtw1 = 1;
      const cbs = (CL.combos || []).filter(k => k.gt === x.gtType), cb = cbs.length ? cmPick(x, 'gtw', cbs) : null;
      if (cb) {
        x.wardrobe = [...new Set([...(x.wardrobe || []), ...Object.values(cb.parts), 'civichoker', 'platformcizme', 'derijartiyer', 'lakpelerin'].filter(Boolean))];
        x.outfit = { ust: '', alt: '', elbise: '', sutyen: '', tanga: '', corap: '', ...cb.parts };
      }
    }
    x.goth = 1;
    return x;
  }
  function gtAds(fresh) {
    if (!ui.gtAds || fresh) {
      let a = [];
      try { if (!fresh) a = JSON.parse(localStorage.getItem(GT_KEY) || '[]') || []; } catch (e) { a = []; }
      // 🔪 ilanlar Emily modunun karakterleri (tek resim, sayko kişilik); eski (Amor setli) ilanlar atılır
      const em = ((Stories.MODS || []).find(m => m.id === 'emily') || {}).characters || [], emIds = new Set(em.map(p => 'emily:' + p.key));
      const charSets = new Set(chars().map(c => c.set).filter(Boolean));
      a = a.filter((x, i) => emIds.has(x.set) && !charSets.has(x.set) && a.findIndex(y => y.id === x.id) === i).slice(0, GT_N);
      a.forEach(gtFix);
      // önce kullanılmamış Emily karakterleri; bitince 🔁 yüzler tekrar eder (tekrarda isim / bio rastgele, resim ve kişilik aynı)
      const ok = em.filter(p => !charSets.has('emily:' + p.key)), used = new Set(a.map(x => x.set)), fresh1 = sample(ok.filter(p => !used.has('emily:' + p.key)), GT_N);
      const free = [...fresh1.map(p => [p, 0]), ...Array.from({ length: Math.max(0, GT_N - a.length - fresh1.length) }, (_, i) => ok.length ? [ok[(i + Math.floor(Math.random() * ok.length)) % ok.length], 1] : null).filter(Boolean)];
      const mod = ui.createMod, pv = T.groups.filter(g => g.id === 'personality' || g.id === 'style').flatMap(g => g.values);
      ui.createMod = 'amor';
      while (a.length < GT_N && free.length) {
        const x = blankChar(), [p, rep] = free.shift();
        randomize(x, 'all');
        // vücut / olaylar rastgele; isim, resim, bio, hakkında ve kişilik Emily'den (tekrar eden yüzde isim ve bio rastgele kalır)
        Object.assign(x, { set: 'emily:' + p.key, mod: 'emily', photo: p.photo, album: [p.photo], colors: p.colors, ...(rep ? {} : { name: p.name, bio: p.bio, about: p.about }),
          traits: [...x.traits.filter(t => !pv.includes(t)), ...p.traits.filter(t => !x.traits.includes(t))] });
        Object.assign(x, { id: 'gt' + Store.uid(), created: Date.now() - Math.floor(Math.random() * 40) * 864e5, cmVip: Math.random() < .3, age: Math.max(18, +x.age || 18) });
        adWill(x);
        a.push(gtFix(x));
      }
      ui.createMod = mod;
      ui.gtAds = a;
      gtSaveAds();
    }
    return ui.gtAds;
  }
  const gtSaveAds = () => { try { localStorage.setItem(GT_KEY, JSON.stringify(ui.gtAds || [])); } catch (e) {} };
  const gtAll = () => [...chars().filter(c => c.goth), ...gtAds()];
  const gtFind = id => byId(id) || gtAds().find(x => x.id === id);
  const gtRoles = c => feelEvents(c.likes || []).filter(e => isFant(e) && (e.tags || []).some(t => lowTag(t) === 'halloween')), gtFirst = c => (c.name || 'İsimsiz').split(' ')[0];
  // kaydedilince sohbete rolünün kostümüyle gelir
  function gtAdopt(ad) {
    if (byId(ad.id)) return ad;
    const ads = gtAds(), i = ads.indexOf(ad);
    if (i >= 0) { ads.splice(i, 1); gtSaveAds(); }
    const c = Object.assign(ad, { cmRid: ad.id, id: Store.uid(), created: Date.now(), goth: 1, src: 'gt' }), cos = (c.wardrobe || []).map(clItem).find(x => x && x.fant);
    if (cos && !c.gtw1) c.outfit = { ...outfitOf(c), ust: '', alt: '', elbise: cos.id };
    chars().push(c);
    return c;
  }
  const GT_OPEN = ['Gece yarısı geldin, ben {ad} 🦇', 'Karanlığa hoş geldin, adım {ad} 🕯️', 'Ben {ad}; mezarlıkta tanışsaydık daha romantik olurdu 🖤', 'Işıkları söndür, ben {ad} 😈', 'Selam ölümlü, ben {ad} 🩸', 'Kapımı çalan cesur sen misin? Ben {ad} 🚪'];
  const GT_FLIRT = ['Dudaklarım siyah ruj, dişlerim sivri; ikisini de boynunda hissedeceksin.', 'Sıradan sevişmeden sıkıldım: beni mum ışığında, kostümle ve biraz da acıyla al.', 'Tırnaklarımı sırtına geçirip seni kendime işaretlerim.',
    'Cadılar Bayramı benim için her gece; kostümüm hazır, sen de hazır ol.', 'Sert severim, ısırırım, inlerim; komşular evimi perili sanıyor.', 'Beni bağla ya da ben seni bağlayayım, ama sabaha kadar çözmek yok.', 'Mezar taşına yaslanıp sevişmek benim romantizm anlayışım.',
    'Kanını değil, son damlanı isterim 😈', 'Ayinlerim çıplak yapılır; katılmak istersen soyun.', 'Kara büyü mü? Hayır tatlım, bu sadece benim kalçam.', 'Işığı söndür, gözlerim karanlıkta seni bulur.', 'Çığlık atmaktan korkmayan beyleri severim; ben çok bağırırım.',
    'Bir gece benimle kalan, rüyalarında bile benimle uyanır.', 'Çarşaflarım siyah, lekeler görünmez… ama ben hepsini hatırlarım 😏', 'Boynunu uzat, gerisini dişlerime bırak.', 'Beni korkutmaya çalışma; seni ben korkuturum, sonra da sakinleştiririm 😈'];
  // 🧛‍♀️ türler: her ilan kızı bir tür; açılış, flört, kapanış, kurallar ve yorumlar türüne özgü (role: o türün Halloween rolü)
  const GT_TYPES = [
    { id: 'vampir', ic: '🧛‍♀️', name: 'Vampir', me: 'bir vampirim', role: 'vampir kontes',
      open: ['Ben {ad}; üç yüz yıldır uyumadım, senin için uyanık kalırım 🧛‍♀️', 'Selam ölümlü, ben {ad}; damarların buradan bile atıyor 🩸', 'Ben {ad}, davet edilmeden giremem… beni davet et 🚪'],
      flirt: ['Kanını değil, son damlanı isterim 😈', 'Boynunu uzat, gerisini dişlerime bırak.', 'Aynalarda görünmem; o yüzden beni sadece ellerinle tanıyacaksın.', 'Tenim buz gibi, ama içim cehennem kadar sıcak.', 'Şatomda tabutum iki kişilik, yalnız uyumaktan sıkıldım.'],
      close: ['Gün batınca yaz, uyanmış olurum 🌇', 'Pencereni açık bırak, gelirim 🦇', 'Boynunu temiz tut 🩸'],
      rule: [['🩸', 'Isırık serbest.', 'Boynuma da kalçama da; iz kalırsa gururla taşırım.'], ['🧄', 'Sarımsak yasak.', 'Nefesinde sarımsak varsa kapım açılmaz.'], ['☀️', 'Gün doğmadan biter.', 'Güneş doğunca tabutuma dönerim, kahvaltı bekleme.'], ['🚪', 'Önce davet.', 'Kapında "içeri gel" demeden eşiği geçemem; dedikten sonra da çıkmam.']],
      rev: [[5, 'Boynumda üç gündür onun izi var, çıkmasın istiyorum 🩸'], [5, 'Aynada sadece ben görünüyordum ama yatakta ikimiz vardık… ürperdim 🪞']] },
    { id: 'cadi', ic: '🧙‍♀️', name: 'Cadı', me: 'bir cadıyım', role: 'cadı',
      open: ['Ben {ad}; kazanım kaynıyor, sen de kaynayacaksın 🧙‍♀️', 'Süpürgemi kapıya bıraktım, ben {ad} 🧹', 'Ben {ad}; seni kürede çoktan gördüm 🔮'],
      flirt: ['Kara büyü mü? Hayır tatlım, bu sadece benim kalçam.', 'Aşk iksirim tutmazsa dudaklarım tutar.', 'Ayinlerim çıplak yapılır; katılmak istersen soyun.', 'Seni kurbağaya çevirmem, ama dizlerinin üstüne çökertirim.', 'Büyü kitabımda senin adının yazdığı bir sayfa var 😈'],
      close: ['Dolunay doğmadan yaz bana 🌕', 'Kazanı ateşe koydum, mesajını bekliyorum 🔥', 'Adını üç kere fısılda, gelirim 🕯️'],
      rule: [['🕯️', 'Mum ışığı şart.', 'Elektrik ışığında sevişmem, büyü bozulur.'], ['🧪', 'İksirimi içeceksin.', 'Tadı tatlı, etkisi sabaha kadar 😏'], ['⭕', 'Çemberi bozma.', 'Tuz çemberinin içinde sevişiriz; dışına çıkan büyüyü kaçırır.'], ['🐈‍⬛', 'Kedim izler.', 'Kara kedim odadan çıkmaz, alışacaksın.']],
      rev: [[5, 'Cadı kostümüyle kapıyı açtı, büyülendim, ciddiyim'], [5, 'Bir iksir içirdi, sonrasını hatırlamıyorum ama bacaklarım hâlâ titriyor 🧪']] },
    { id: 'mumya', ic: '🧟‍♀️', name: 'Mumya', me: 'bin yıllık bir mumyayım', role: 'mumya kraliçe',
      open: ['Ben {ad}; bin yıl lahitte bekledim, biraz daha bekletme 🏺', 'Firavunların kızı {ad}, emrine amade… şimdilik 👑', 'Ben {ad}; sargılarım çözülmeye hazır 🧻'],
      flirt: ['Sargılarımı tek tek çözersin; altındaki ten bin yıldır dokunulmadı.', 'Lanetim basit: bana dokunan bir daha başkasını istemez.', 'Kraliçeyim; diz çökmeyi bilen kâşifleri severim.', 'Bin yıllık açlığım tek gecede doymaz, uyarayım.', 'Piramidimin gizli odası yatak odam; haritası bende.'],
      close: ['Lahdimin kapağı aralık, yaz 🏺', 'Kum fırtınası dinmeden mesaj at 🏜️', 'Kraliçen seni bekliyor 👑'],
      rule: [['🧻', 'Sargılar yavaş çözülür.', 'Acele edip yırtarsan lanetlenirsin.'], ['👑', 'Kraliçeye diz çökülür.', 'Önce eğil, sonra dokun.'], ['🏺', 'Hazineme dokunma.', 'Bana istediğin kadar, eşyalarıma asla.'], ['🌑', 'Karanlıkta uyanırım.', 'Işık açarsan tekrar lahdime çekilirim.']],
      rev: [[5, 'Sargılarını çözmek bir saat sürdü, her dakikasına değdi 🧻'], [4, '"Kraliçene diz çök" dedi; dizlerim hâlâ morarık ama şikâyetim yok 👑']] },
    { id: 'hayalet', ic: '👻', name: 'Hayalet', me: 'evine musallat olan bir hayaletim', role: 'hayalet',
      open: ['Ben {ad}; yüz yıldır bu evdeyim, sen ilk misafirsin 👻', 'Işık titrediyse benim, ben {ad} 🕯️', 'Ben {ad}; soğuk bir nefes hissettin mi? 🤍'],
      flirt: ['Yüz yıldır kimse dokunmadı bana; ilk sen olacaksın.', 'Duvarlardan geçerim ama senin yatağında dururum.', 'Tenim soğuk, nefesim buz; beni ısıtmak senin işin.', 'Gece kapın kendiliğinden açılırsa korkma, benim.', 'Beyaz tül geceliğimden başka bir şey giymem.'],
      close: ['Saat 3\'te kapı gıcırdarsa benim 🚪', 'Mumu yak, yanına gelirim 🕯️', 'Beni çağırmak için adımı fısılda 👻'],
      rule: [['🌫️', 'Işıklar kapalı.', 'Aydınlıkta görünmez olurum, karanlıkta bütünüm.'], ['🤍', 'Soğuğa hazır ol.', 'İlk dokunuşum buz gibidir, ikincisi değil.'], ['🚪', 'Bu evden çıkmam.', 'Ya sen gelirsin ya kimse; dışarıda buluşma yok.'], ['🕰️', 'Saat 3 benim saatim.', 'Gece üçte en somut halimdeyim.']],
      rev: [[5, 'Gün doğarken kayboldu, sanki hiç gelmemiş gibi… sadece çarşaflar ıslaktı'], [4, 'İlk dokunuşu buz gibiydi, sonra yandım 🤍']] },
    { id: 'succubus', ic: '😈', name: 'Succubus', me: 'rüyalardan çıkan bir succubusum', role: 'succubus',
      open: ['Ben {ad}; dün gece rüyanda neden ıslak uyandığını biliyorum 😈', 'Cehennemden izinli çıktım, ben {ad} 🔥', 'Ben {ad}; ruhunu değil, enerjini istiyorum 😈'],
      flirt: ['Rüyana girerim; sabah ıslak çarşaflarla uyanırsın.', 'Enerjini son damlasına kadar emerim, sonra yeniden doldururum.', 'Boynuzlarımdan tut, kuyruğum belinde dolansın.', 'Arzunun kokusunu kilometrelerce öteden alırım.', 'Bir gece benimle kalan, rüyalarında bile benimle uyanır.'],
      close: ['Uyumadan önce beni düşün, gelirim 🌙', 'Gözlerini kapat, yazmana gerek yok… ama yaz 😈', 'Cehennem sıcak, ben daha sıcak 🔥'],
      rule: [['🔥', 'Doymadan bırakmam.', 'Enerjini bitene kadar alırım; dinlen, sonra yine.'], ['🌙', 'Rüyada da sayılır.', 'Gece rüyana girersem seans başlamış demektir 😈'], ['📜', 'Sözleşme yok.', 'Ruhunu istemem, sadece bedenini.'], ['😈', 'Kuyruğuma dokunmak ekstra.', 'Çok hassastır; dokunursan sorumluluk sende.']],
      rev: [[5, 'Rüyamda gördüğüm kadının aynısıydı, gerçeği daha iyi 😈'], [5, 'Sabah kalkacak enerjim kalmadı, işe gidemedim 🔥']] },
    { id: 'kurt', ic: '🐺', name: 'Kurt Kadın', me: 'dolunayda dönüşen bir kurt kadınım', role: '',
      open: ['Ben {ad}; dolunay yaklaşıyor, sabrım azalıyor 🐺', 'Kokunu aldım, ben {ad} 🌕', 'Ben {ad}; ısırırım, tırmalarım, ulurum 🐾'],
      flirt: ['Dolunayda dört ayak üstüne geçerim; saçımı çek, ulumamı dinle.', 'Evcil değilim, vahşiyim; kalçamı tut ve acıma.', 'Tırnaklarımı sırtına geçirip seni sürüme işaretlerim.', 'Ormanda koşup terlemeden sevişmem.', 'Komşular gece uluma duyuyor; köpek sanıyorlar 😏'],
      close: ['Dolunay doğmadan yaz bana 🌕', 'Ormanın kenarında bekliyorum 🌲', 'Kokunu takip ederim zaten 🐺'],
      rule: [['🌕', 'Dolunayda daha vahşiyim.', 'O gece kontrol bende değil; tırnak izlerine hazır ol.'], ['🐾', 'Tırnak izi garantili.', 'Sırtına, kalçana, göğsüne; şikâyet kabul etmem.'], ['🥩', 'Önce yemek.', 'Aç kurtla sevişilmez; bir porsiyon et getir.'], ['🔗', 'Tasma bende.', 'Taktırırım ama ipini ben tutarım.']],
      rev: [[5, 'Tırnak izleri sırtımda, eşime ne diyeceğimi bilmiyorum 😅'], [5, 'Dolunay gecesi gittim; uludu, ısırdı, sonra kucağımda uyudu 🐺']] },
    { id: 'peri', ic: '🧚‍♀️', name: 'Karanlık Peri', me: 'ormandan gelen karanlık bir periyim', role: 'peri',
      open: ['Ben {ad}; mantar halkasına bastın, artık benimsin 🍄', 'Kanatlarımı topladım, ben {ad} 🧚‍♀️', 'Ben {ad}; peri tozumla seni sarhoş edeceğim ✨'],
      flirt: ['Halkama basan gezgine bir dilek hakkı veririm… bedenimle.', 'Peri tozum değdiği yeri saatlerce titretir.', 'Küçük görünürüm ama ormanın en yaramazıyım.', 'Bana bir isim verme; peri adı bilinirse esir olur.', 'Ay ışığında çıplak dans ederim, izlemeye gel.'],
      close: ['Ormanın derinliğinde bekliyorum 🌲', 'Bir dilek tut ve yaz ✨', 'Ay ışığında yaz bana 🌙'],
      rule: [['🍄', 'Bana teşekkür etme.', 'Periye teşekkür eden borçlanır; sadece gülümse.'], ['✨', 'Peri tozu serbest.', 'Her yerine serperim; etkisi sabaha kadar sürer.'], ['🔩', 'Demir yasak.', 'Kemer tokasını kapıda çıkar, demir tenimi yakar.'], ['🌙', 'Ay ışığında buluşma.', 'Güneş altında kanatlarım solar.']],
      rev: [[5, 'Peri tozunu üstüme serpti, üç saat havada uçtuğumu sandım ✨'], [4, 'Kemer tokası yüzünden azar yedim, sonra affetti 😏']] },
    { id: 'denizkizi', ic: '🧜‍♀️', name: 'Deniz Kızı', me: 'karanlık sulardan çıkan bir deniz kızıyım', role: 'deniz kızı',
      open: ['Ben {ad}; şarkımı duyan denizci geri dönmez 🧜‍♀️', 'Dalgaların arasından çıktım, ben {ad} 🌊', 'Ben {ad}; tenim tuzlu, dudaklarım değil 💋'],
      flirt: ['Şarkımı duyan denizci geri dönmez; sen de dönmeyeceksin.', 'Islak kayalarda, dalgaların arasında… beni ağına al.', 'Küvetin varsa daha iyi; suda bambaşkayım.', 'Pullarım kalçamda parlar, dokununca titrerim.', 'Seni derinlere çekerim, nefesini bende tutarsın.'],
      close: ['Gelgit dönmeden yaz 🌊', 'Kayalıklarda bekliyorum 🪨', 'Şarkımı duyunca gel 🎶'],
      rule: [['🛁', 'Su şart.', 'Küvet, duş ya da deniz; kuru yatakta pek sevişmem.'], ['🎶', 'Şarkımı dinleyeceksin.', 'Başlamadan önce şarkı söylerim, kaçamazsın.'], ['🧂', 'Tuzlu tenimi yala.', 'Deniz kokusu benim parfümüm.'], ['🌊', 'Derin severim.', 'Yüzeyde kalmak bana göre değil.']],
      rev: [[5, 'Küvette başladık, koridorda bitirdik; ev göl oldu 🛁'], [5, 'Şarkısını söyledi, ne zaman soyunduğumu hatırlamıyorum 🎶']] },
    { id: 'kedi', ic: '🐈‍⬛', name: 'Kara Kedi', me: 'dokuz canlı bir kara kedi kadınım', role: 'kara kedi',
      open: ['Ben {ad}; miyav dedim, duydun mu? 🐈‍⬛', 'Yolunu kestim, artık şansın bende, ben {ad} 🐾', 'Ben {ad}; mırlarım, sonra tırmalarım 😼'],
      flirt: ['Kucağına kıvrılır, mırlar, sonra tırmalarım.', 'Dokuz canım var; her birinde seninle ayrı bir gece isterim.', 'Kuyruğumu kaldırırım, gerisini sen anlarsın.', 'Sütümü ver, tasmamı tak… miyav 😈', 'Beni sevmezsen bile kapına her gece gelirim.'],
      close: ['Pencerenin pervazında bekliyorum 🐾', 'Miyavla yaz 😼', 'Gece çatıda buluşalım 🌙'],
      rule: [['🐾', 'Tırmalarım.', 'Okşarken ters yöne gidersen pençemi hissedersin.'], ['🥛', 'Önce süt.', 'Kapıda bir kase süt yoksa küserim 😼'], ['🔔', 'Tasma şart.', 'Zilli tasmamı sen takarsın; her hareketimde çalar.'], ['😼', 'Ben gelirim, sen çağırmazsın.', 'Ne zaman kucağına geleceğime ben karar veririm.']],
      rev: [[5, 'Kara kedi gibi mırladı, sonra tırmaladı, sonra yine mırladı 🐈‍⬛'], [4, 'Zilli tasması bütün gece çaldı, komşular kedi besliyorum sanıyor 🔔']] },
    { id: 'slime', ic: '🫠', name: 'Slime Girl', me: 'kavanozdan kaçmış yarı saydam bir slime girlüm', role: 'slime girl',
      open: ['Ben {ad}; kavanozumu açan sen misin? 🫠', 'Laboratuvardan sızdım, ben {ad} 💚', 'Ben {ad}; yapışırım, sararım, bırakmam 🧪'],
      flirt: ['Yarı saydamım; içime girersen dışarıdan görünür.', 'Kalıbım yok, istediğin şekle girerim; göğüs mü kalça mı, sen seç.', 'Her yerine yapışırım, sabah ayrılmak zor olur.', 'Kayganlaştırıcıya hiç gerek yok, ben zaten kayganım.', 'Boşaldığın her damlayı emerim; bende hiç iz kalmaz.'],
      close: ['Kavanozun kapağı açık, yaz 🫠', 'Laboratuvarın ışığı yanıyorsa oradayım 🧪', 'Yapışmaya hazırım 💚'],
      rule: [['🧂', 'Tuz yasak.', 'Tuzlu bir şey getirirsen kururum, kapıdan dönersin.'], ['🧪', 'Kavanoza geri koymak yok.', 'Bir kere çıktım, bir daha girmem.'], ['💦', 'Su şart.', 'Bir bardak su ver, kıvamım bozulmasın.'], ['🫠', 'Yapışırım.', 'Gittiğinde üstünde biraz ben kalırsam şikâyet etme.']],
      rev: [[5, 'Her yerime yapıştı, sabah duşta hâlâ yeşil parlıyordum 🫠'], [5, 'İçinde kendimi gördüm, tuhaf ve inanılmazdı 💚']] },
    { id: 'rahibe', ic: '🕯️', name: 'Rahibe', me: 'karanlık bir manastırdan kaçmış bir rahibeyim', role: 'rahibe',
      open: ['Ben {ad}; gece yarısı manastırın kapısını çalan sen miydin? 🕯️', 'Rahibe {ad}… günahlarını dinlemeye hazırım 📿', 'Ben {ad}; yeminlerim ağır, bozması daha tatlı 😈'],
      flirt: ['Cübbemin altında kimsenin görmediği bir ten var; ilk sen göreceksin.', 'Tespihimi sayarken adını fısıldıyorum, dua değil bu.', 'Mum ışığında itiraf et, kefaretini dizlerimin üstünde vereceğim.', 'Masum görünürüm; manastırın en karanlık günahı benim.', 'Başörtümü sen çöz; saçlarım bin yemine bedel.'],
      close: ['Mum yanıyorsa oradayım, yaz 🕯️', 'Gece duasından sonra mesaj at 📿', 'Günahını getir, kapım açık 😈'],
      rule: [['🕯️', 'Sadece mum ışığı.', 'Elektrik ışığında cübbem çıkmaz.'], ['📿', 'Önce itiraf.', 'Günahını anlatmadan bana dokunamazsın.'], ['🤫', 'Fısıltıyla.', 'Manastırda sesli inlemek yasak… ama ben yine de inlerim.'], ['🙏', 'Diz çökülür.', 'Önce ben dua ederim, sonra sen.']],
      rev: [[5, 'Cübbesini mum ışığında çıkardı, dizlerim titredi 🕯️'], [5, '"Affet beni" diye inledi, ben de affettim… üç kere 📿']] }];
  // 🔪 Emily kızları sayko: takıntılı flört satırı ve kuralı
  const GT_PSY = ['Bir kere benim olursan bırakamazsın; denersen seni bulurum.', 'Başka bir kızın adını ağzına alırsan gülümserim… bu iyi bir işaret değil.', 'Telefonunu karıştırırım; buna sevgi diyorum.',
    'Senden önce gelenlerin hiçbiri bir daha aramadı. Merak etme, sen farklısın 🖤', 'Adını defterime yüz kere yazdım, kanla değil… henüz.', 'Uyurken seni izlemek en sevdiğim şey.'];
  const GT_PSY_RULE = [['🔪', 'Başka kız yok.', 'Benimleyken başkasına bakarsan seans biter, sen bitmezsin… ama keşke bitseydin dersin.'], ['👁️', 'Cevapsız bırakma.', 'Mesajıma bir saat cevap vermezsen kapında olurum.'],
    ['🖤', 'Benden ayrılmak yok.', 'Gelebilirsin, gidebilirsin; ama hep geri dönersin.'], ['🔒', 'Kapıyı ben kilitlerim.', 'Anahtar bende kalır, ne zaman çıkacağına ben karar veririm 😈']];
  const gtPsy = c => c.mod === 'emily';
  const gtType = c => GT_TYPES.find(t => t.id === c.gtType) || GT_TYPES[cmNum(c, 'gty', GT_TYPES.length)];
  const GT_CLOSE = ['Dolunay doğmadan yaz bana 🌕', 'Mumları yaktım, mesajını bekliyorum 🕯️', 'Kapımı üç kere çal, açarım 🚪', 'Gece yarısı müsaitim… her gece 🦇', 'Cesaretin varsa yaz 💀'];
  const GT_GOOD = ['🩸 {e}: boynunda iz bırakmadan bitirmem.', '🦇 {e} benim gece yarısı ayinim.', '🕯️ {e} mum ışığında, gölgelerimiz duvarda sevişirken.', '😈 {e} yaparken gözlerim kıpkırmızı parlar.', '⛓️ {e}… istersen bağlı, istersen bağlayarak.',
    '🖤 {e} için bana gelen bir daha güneşi görmek istemez.', '🔮 {e}: kürede gördüğüm en sıcak kehanet.', '💀 {e} yaparken çığlığımı mezarlıktakiler bile duyar.', '🌕 {e} dolunayda iki kat vahşi.', '🎃 {e}… şeker değil şaka; ve şakam çok sert.',
    '🕸️ {e} yaparken seni ağıma dolarım, kaçış yok.', '⚰️ {e} sonrası tabuttan çıkmış gibi bitkin olacaksın.'];
  const GT_GOOD_EV = {
    'vampire bite': ['🧛 Arkandan sarılıp boynuna dişlerimi geçirirken içimde zıplatırsın beni; ısırık izim bir hafta geçmez.', '🩸 Vampire Bite benim imzam: sen derine girdikçe ben daha sert ısırırım.'],
    'full moon doggy': ['🌕 Dolunayda dört ayak üstüne geçerim; saçımı çek, ulumamı dinle 🐺', '🐺 Full Moon Doggy\'de evcil değilim, vahşiyim; kalçamı tut ve acıma.'],
    'coffin missionary': ['⚰️ Dar bir yerde, üst üste, kıpırdayamadan… nefesini yüzümde istiyorum.', '🖤 Coffin Missionary: tabut kadar dar, cehennem kadar sıcak.'],
    'pumpkin grind': ['🎃 Kucağında kalçamı balkabağı gibi çeviririm; kostümün içinde dayanamazsın.', '👖 Pumpkin Grind\'da çıkarmadan bitiren çok oldu, utanma 😈'],
    'spider web': ['🕸️ Bileklerimi tut, bacaklarımı ağ gibi aç; avın olmaya bayılırım.', '🕷️ Spider Web\'de kıpırdayamam, sadece inlerim… sen istediğini yaparsın.'],
    'crystal ball': ['🔮 Göğüslerimi kristal küre gibi birleştiririm; kehanetim bembeyaz bir son.', '🍒 Crystal Ball: geleceğini göğüslerimin arasında okurum.'],
    'masquerade': ['🎭 Maskem yüzümde, kostümüm üstümde; kim olduğumu bilmeden sürtünürsün.', '🎭 Masquerade\'de adımı sorma, sadece hisset.'],
    'candy lick': ['🍬 Göğüslerime karamel sürerim, sen temizlersin; şeker mi şaka mı?', '🍭 Candy Lick: her yerim tatlı, her yerimi yalayacaksın.'],
    'tombstone': ['🪦 Sırtım soğuk mezar taşında, bacağım belinde… ürpertiden mi zevkten mi titrediğimi bilemezsin.', '🪦 Tombstone: mezarlıkta ayakta, gece yarısı.'],
    'coffin lid': ['⚰️ Bacaklarımı tabut kapağı gibi kapatıp dimdik kaldırırım; o kadar dar olur ki çığlık atarsın.', '🦵 Coffin Lid benim gizli silahım: dar, derin, karanlık.'],
    'neck feast': ['🧛 Arkamdan sarıl, boynuma kapan; her vuruşta biraz daha iç beni.', '🩸 Neck Feast\'te kaşık gibi sarılırız ama hiç masum değiliz.'],
    'jugular ride': ['🩸 Üstüne otururum, öne eğilir boynuna kapanırım; seni sürerken içerim.', '🧛‍♀️ Jugular Ride: nabzın dudaklarımda hızlandıkça ben de hızlanırım.'],
    'wrist offering': ['🔪 Bileğini dudaklarıma uzat; emerken içime gir, aklım gitsin.', '🩸 Wrist Offering benim en sevdiğim adak: cömert kurbanları severim.'],
    'thigh bite': ['🦷 İç bacağımı ısır, sonra diline dön; acı ve zevk birlikte.', '🩸 Thigh Bite izini kimse görmez, ama ben bir hafta hissederim.'],
    'shoulder mark': ['🦷 Beni duvara yasla, omzuma dişlerini geçir; işaretli dönmek isterim.', '🧱 Shoulder Mark: ayakta, taş duvar soğuk, sen yakıcı.'],
    'chalice': ['🍷 Göğüslerimi kadeh gibi birleştiririm, arasına şarap dökerim; dibine kadar iç.', '🍒 Chalice benim kutsal kadehim, sadece seçtiklerim içer.'],
    'red fountain': ['🍷 Karnıma kırmızı şarap dök, aşağı akarken peşinden git.', '👅 Red Fountain\'da tek damla kaçarsa yeniden dökeriz.'],
    'communion': ['🍷 Aynı kadehten içer, şarabı ağzından ağzıma aktarırız; küçük ayinimiz.', '💋 Communion: öpüşün tadı kan kırmızısı şarap.'],
    'blood bath': ['🛁 Kırmızı sulu küvette kucağına otururum; kontes gibi yıkanırım, seninle.', '🩸 Blood Bath\'ten gençleşerek çıkarım, sen bitkin.'],
    'bottoms up': ['🍷 Dört ayak üstüne geçerim, kalçamdan şarap dökerim; şerefe, dibine kadar.', '🍑 Bottoms Up: kadehin benim götüm, utanma iç.'],
    'sacrifice': ['🔪 Beni sunağa bağla, avucuma küçük bir kesik at; damlalar göğsüme düşerken al beni.', '🕯️ Sacrifice ayinimde kurban benim, ama ayini sen tamamlarsın.'],
    'blood pact': ['🤝 Avuçlarımızı keser, birleştiririz; sonra kucağında yüz yüze yemin ederiz.', '🩸 Blood Pact\'ten sonra benden kurtuluş yok, imzaladın 🖤'],
    'ghost ride': ['👻 Beyaz tülümle üstüne süzülürüm, sırtım sana dönük; hayaletin seni sürer.', '👻 Ghost Ride\'da ağırlığımı hissetmezsin, sadece kalçamı.'],
    'vampir kontes – misafir': ['🧛‍♀️ Kontes olurum: şatoma gelirsin, kapı arkandan kilitlenir, sabaha kadar misafirimsin.', '🩸 Vampir kontes rolünde sana pelerinimin altını gösteririm, sonra boynunu isterim.'],
    'cadı – çırak': ['🧙‍♀️ Cadın olurum: aşk iksiri içirir, büyümü kalçamla yaparım.', '🔮 Çırağım olursan sana kazanı karıştırmayı… başka türlü öğretirim.'],
    'falcı – müşteri': ['🔮 Falına bakarım; kürede gördüğüm her şeyi sana yaşatırım.', '🃏 Kartları açarım: Aşıklar, sonra Şeytan… sonra ikimiz.'],
    'perili ev rehberi – ziyaretçi': ['🏚️ Turun son durağı benim yatak odam; kapılar kendiliğinden kilitlenir.', '🕯️ Fenerimi söndürürüm, karanlıkta beni ellerinle bulursun.'],
    'maskeli yabancı – kostüm partisi': ['🎭 Adımı hiç söylemem; maskemle partiden kaçırırım seni.', '🎭 Gece yarısına kadar maskem düşmez, gerisi düşer.'],
    'kara kedi – sahibi': ['🐈‍⬛ Kara kedin olurum: kucağına kıvrılır, mırlar, sonra tırmalarım.', '🐾 Tasmamı tak, sütümü ver… miyav 😈'],
    'mumya kraliçe – kâşif': ['🏺 Sargılarımı tek tek çözersin; bin yıllık açlığımı sende doyururum.', '👑 Kraliçen olurum, sen kâşifim; lahdimin içine davetlisin.'],
    'succubus – rüya': ['😈 Rüyana girerim; sabah ıslak çarşaflarla uyanırsın.', '🔥 Succubus olurum: enerjini son damlasına kadar emerim.'],
    'hayalet – evin yeni sahibi': ['👻 Yüz yıldır kimse dokunmadı bana; ilk sen olacaksın.', '🤍 Tül geceliğimle yatağına süzülürüm, soğuk tenimi ısıtırsın.'],
    'peri – ormandaki gezgin': ['🧚‍♀️ Mantar halkasına basan gezgine bir dilek hakkı veririm… bedenimle.', '✨ Kanatlarımla üstüne süzülür, peri tozumla seni sarhoş ederim.'],
    'deniz kızı – denizci': ['🧜‍♀️ Şarkımı duyan denizci geri dönmez; sen de dönmeyeceksin.', '🌊 Islak kayalarda, dalgaların arasında… deniz kızını ağına al.'],
    'slime girl – laborant': ['🫠 Slime girl olurum: her yerini jöle gibi sararım, içimde ne olduğu dışarıdan görünür.', '💚 Kavanozumu açtın laborant; şimdi ben seni içime alıyorum.']
  };
  const gtGood = (c, e, i) => { const t = String(e.title || '').toLocaleLowerCase('tr').trim(), p = GT_GOOD_EV[t] || CM_GOOD_EV[t]; return p ? cmPick(c, 'gg:' + t, p) : GT_GOOD[(i + cmNum(c, 'gg', GT_GOOD.length)) % GT_GOOD.length].replace('{e}', e.title); };
  // 🕯️ gothic kural satırı (Carmen.com'un kondom kurallarının önüne)
  const GT_RULE = [['🩸', 'Isırık serbest.', 'Boynuma da kalçama da; iz kalırsa gururla taşırım.'], ['⛓️', 'Bağlanmak serbest.', 'İplerim ve kelepçelerim çantamda; güvenli kelimem "dolunay".'],
    ['🕯️', 'Mum ışığı şart.', 'Elektrik ışığında sevişmem, büyü bozulur.'], ['🎭', 'Kostüm zorunlu.', 'Ya ben giyerim ya sen; ikimiz de sıradan gelirsek kapı açılmaz 😈'],
    ['💀', 'Gün doğmadan biter.', 'Güneş doğunca kaybolurum, kahvaltı bekleme.'], ['🌕', 'Dolunayda daha vahşiyim.', 'O gece kontrol bende değil; tırnak izlerine hazır ol.']];
  // ⛓️ kondom / boşalma kuralları: Carmen.com'la aynı karar (cmProt, içe isteklilik), gothic dille
  const GT_KON = [['Kondom benim muskam.', 'Takılmadan ayin başlamaz; büyü ancak lastikle korunur 🛡️'], ['Kondomsuz kapım açılmaz.', 'Vampirler bile kurala uyar, sen de uyacaksın 🧛‍♀️'],
    ['Lateks olmadan dokunamazsın.', 'Siyah kondomlarım var; karanlıkta bile görünmezler 🖤'], ['Kondom şart, pazarlık yok.', 'Ruhunu alırım ama riskini almam 😈'],
    ['Korunmasız ayin yapmam.', 'Kurallarım mezar taşına kazınmış gibi kalıcıdır 🪦'], ['Önce kondom, sonra cehennem.', 'Takarsın, sonra seni kendimden geçiririm 🔥'],
    ['Kondomu dişlerimle açarım.', 'Sivri dişlerim için en zevkli iş bu 🩸'], ['Kondomsuz isteyeni mezarlığa gömerim.', 'Şaka… ama kapıyı yüzüne kapatırım 💀']];
  const GT_KON2 = [['Kondomu ağzımla takarım.', 'Siyah rujum lastikte iz bırakır, hatıra kalsın 💋'], ['Her ayinde yeni kondom.', 'Pozisyon değişince lastik de değişir, ritüelim bu 🕯️'],
    ['Kondomla da vahşiyim.', 'Lastik araya girer, tırnaklarım girmez 😈'], ['Kondomu doldur, sonra göster bana.', 'Dolu lastiği mum ışığında izlemek bir zevk 🕯️'],
    ['Kondomun içine istediğin kadar.', 'Ben içimde zonkladığını hissederim, o bana yeter 🥵'], ['Çıkarmaya kalkarsan lanetlenirsin.', 'Gizlice çıkaran ölümlüyü bir daha mahzenime almam 🦇'],
    ['Isıtıcı jelli kondomlarım var.', 'Soğuk tenime sıcacık gelsin diye 🔥'], ['Kondom bitince ayin biter.', 'Gece uzunsa yanında yedek getir 😏']];
  const GT_KON3 = [['Önce kutsal duş.', 'Tütsülü suyla yıkanmadan yatağıma girilmez 🕯️'], ['Kayıt yok, fotoğraf yok.', 'Aynalar bile beni göstermez, kameralar hiç 🪞'],
    ['Bağlamak serbest, iz bırakmak benim hakkım.', 'Isırık izlerini ben bırakırım, sen değil 🩸'], ['Sarhoş ölümlü almam.', 'Bir kadeh kırmızı şarap tamam, fazlası ayini bozar 🍷'],
    ['"Dolunay" dediğimde durursun.', 'Güvenli kelimem bu; gerisinde sınırsızım 🌕']];
  const GT_NOKON = {
    pill: [['Lastik istemem.', 'Hapımı her gün içerim; tenimle teninin arasına hiçbir şey girmez 💊'], ['Kondomsuz ayin.', 'Doğum kontrolüm var, sen sadece kanını kaynat 🩸'],
      ['Çıplak ve korunmuş.', 'Hap benim muskam, lastiğe gerek yok 😈']],
    morning: [['Kondom yok.', 'Sabah olunca küçük bir hap; gün doğmadan her şey unutulur 🌅'], ['Lastiksiz severim.', 'Acil hapım çantamda, büyümün yanında 💊'],
      ['Doğal olsun.', 'Sonrasını ben hallederim, sen gece yarısını düşün 🌙']],
    pull: [['Kondomsuz olur.', 'Ama son anda çıkacaksın; içime değil, tenime bırak 🖤'], ['Lastiksiz, ama dikkatli.', 'Gelirken söyle; karnıma ya da göğsüme, sen seç 😈'],
      ['Tenime dökül.', 'Kondom yok ama içime de yok; siyah çarşaflarım ne de olsa 🦇'],
      ['Lastiksiz ayin, dışarıda final.', 'İçime değil, karnıma bırak 🌙'], ['Kondom yok, ama içim mühürlü.', 'Son anda çekil, tenime dök 🕸️']],
    nothing: [['Hiçbir önlem yok.', 'Ne lastik ne hap; sadece sen, ben ve karanlık 😈'], ['Kurallarım yok, sadece lanetim var.', 'Çıplak gel, çıplak git 🔥'],
      ['Tenimle tenin arasında hiçbir şey olmasın.', 'Ölümsüzler korunmaz 🧛‍♀️']]
  };
  const GT_NOIN = [['İçime boşalmak yok.', 'Kanımı karıştırmam; finali tenime yap 🩸'], ['İçime bırakırsan lanetlenirsin.', 'Son anda çık, gerisi serbest 😈'],
    ['İçime asla.', 'Göğsüme, yüzüme, siyah dantelime… ama içime değil 🖤'], ['Dışarı boşalman şart.', 'Gün doğmadan bunu unutursan bir daha mahzenimi göremezsin 🦇'],
    ['İçim mühürlü.', 'Kara büyüyle kapalı; finali siyah dantelime yap 🕸️'], ['Tenime dök, ben yalarım.', 'Ritüelin sonu dudaklarımda biter 😈'],
    ['Son anda geri çekil.', 'Çekilmezsen mumlar söner, ben de giderim 🕯️'], ['İçime değil, sunağıma.', 'Göğsüm senin sunağın; son damlayı oraya bırak 🖤'],
    ['Ay ışığında dışarı boşal.', 'Tenimde parlaması bir büyü gibi 🌙']];
  const GT_FREE3 = [['Tenime boşalınca yalarım.', 'Hiçbir damla israf olmaz 😋'], ['Ağzıma boşalmak serbest.', 'İçime değil ama oraya istediğin kadar 😈'],
    ['Siyah çarşaflarım hazır.', 'Lekeler görünmez, ben hatırlarım 🖤'], ['Düzenli test yaptırırım.', 'Lastiksiz olduğum için sağlığım benim muskam.'],
    ['Kolyemin üstüne boşal.', 'Pentagramım parlasın 😈'], ['Yüzüme boşal, makyajım aksın.', 'Siyah gözyaşları gibi görünür, bayılırım 🖤'],
    ['Sırtıma dökül.', 'Dövmemin üstünde parlasın 🦇']];
  const GT_INS = [
    [['İçime boşalabilirsin… bir kere.', 'Pek sevdiğim bir şey değil ama dolunay hatrına 🌕'], ['İçime bırakabilirsin, söylersen.', 'Habersiz olursa tırnaklarımı geçiririm 😈'],
      ['Razıyım, ama sonra sarıl.', 'Karanlıkta yalnız kalmak istemem 🥺'], ['İçime olabilir, yavaş bitir.', 'Son anda sertleşirsen seni ısırırım 🩸'],
      ['İçime bir kez, ritüelin sonunda.', 'Gerisi tenime; kurallarım bu 🕯️'], ['İçime olabilir… korkarak.', 'Elimi tut, karanlıkta bitir 🥺']],
    [['İçime boşalabilirsin.', 'Önlemim var; ayinin sonu nasıl istersen 🕯️'], ['İçe boşalma serbest.', 'Ekstra ücret yok, ritüelin parçası 😏'],
      ['İçime de olur, tenime de.', 'İkisi de büyü için iyi 🔮'], ['İstersen içime, istersen dudaklarıma.', 'Son kararı sana bırakıyorum, ölümlü 😈'],
      ['İçime boşal, büyüyü tamamla.', 'Ayin böyle biter; ne fazlası ne azı 🔮'], ['İçe boşalma dahil.', 'Mahzenimde kural yok, sadece gece var 🦇']],
    [['İçime boşal, her damlasını.', 'Kanından tatlı, sıcaklığını içimde istiyorum 🩸'], ['Dışarı boşalırsan lanetlenirsin 😤', 'Son damlasına kadar içime, istisnası yok 💦'],
      ['Doldur beni, taşana kadar.', 'Sonra mum ışığında taşmasını izleriz 🕯️'], ['İçime boşalırken boynumu ısır.', 'İkisi aynı anda olunca ben de gelirim 😈'],
      ['Bacaklarımla seni bırakmam.', 'Son anda çıkmaya kalkarsan örümcek ağı gibi sararım 🕸️'],
      ['İçime boşalırken adımı fısılda.', 'Lanetim o anda tamamlanır 😈'], ['Beni doldur, mühürle.', 'İçimdeki sıcaklık senin imzan olsun 🩸'],
      ['Doldurmadan çıkma, ölümlü.', 'Çıkarsan ısırırım, sonra yine içime 😈']]];
  const GT_INS3 = [['İçimden taşarken izle.', 'O görüntü beni yeniden uyandırıyor 😈'], ['Doldurduktan sonra çıkma.', 'Gün doğana kadar içimde kal 🌑'],
    ['Sonra siyah dantelimi öyle giyerim.', 'Eve senin izinle dönerim 🖤'], ['Kaç tur dayanırsan.', 'Her seferinde içime; gece uzun 🦇'],
    ['Taşanı siyah rujumla öperim.', 'Sonra o dudaklarla seni öperim 🖤'], ['İçimdeyken mumları söndür.', 'Karanlıkta zonklamanı hissetmek istiyorum 🕯️'],
    ['Gece boyunca dolu kalırım.', 'Her uyandığında yine içime 🦇']];
  // 🩸 içe izin verenlerin kanlı kural satırı
  const GT_INS_KAN = [['Pact Seal: el ele, içime.', 'Avuçlarımızı kesip birleştiririz; yeminimizi içime boşalarak mühürlersin 🤝'],
    ['Blood Moon Creampie.', 'Kan ayı doğduğunda içime boşal; o anda boynunu ısırırım, ikimiz aynı anda geliriz 🌕'],
    ['Red Bath Creampie serbest.', 'Kırmızı küvette, suyun içinde içime bırak; kontes banyosu böyle biter 🛁'],
    ['Kanımız karışınca içime.', 'Önce kan antlaşması, sonra son damlana kadar içimde 🩸']];
  // 🔗 sevdiği BDSM olaylarından kural satırları (en çok 2; "Kurallarım"da tür kurallarından sonra)
  const GT_BD_RULE = {
    'vibrator control': ['📳', 'Kumanda bende kalmaz.', 'Vibratörü sana veririm; kademeyi sen seçersin, ben her birinde başka türlü kıvranırım.'],
    'remote toy': ['📲', 'Dışarıda da oyun sürer.', 'Restoranda bile iç çamaşırımda oyuncak olur; kumanda cebinde, kimse fark etmemeli.'],
    'honey chocolate lick': ['🍫', 'Tatlıyı tenimden yersin.', 'Erimiş çikolata ve bal tenime dökülür; tek damla bırakmadan yalarsın.'],
    'ice cube': ['🧊', 'Buz serbest.', 'Soğuk tenime buz gezdir; ürpermemi izlemek senin hakkın.'],
    'hot wax': ['🕯️', 'Mum damlası serbest.', 'Sadece düşük ısılı masaj mumu; yakından damla yakar, uzaktan okşar.'],
    'warm oil massage': ['🫗', 'Önce yağ, sonra ayin.', 'Ilık yağla bütün bedenime masaj yapmadan sahne başlamaz.'],
    'edging': ['⏸️', 'Hemen gelmek yok.', 'Sınıra getir, durdur, yeniden başla; yalvarmadan bitirmem.'],
    'tied to bed': ['🪢', 'Yatağa bağlanmayı severim.', 'Bileklerim ve ayak bileklerim dört köşeye; ipleri sık kontrol edersin.'],
    'address rule': ['👑', 'Hitap kuralı.', 'Sahne boyunca "Efendim" ya da "Hanımefendi"; unutan düzeltilir.'],
    'blindfold': ['🖤', 'Gözlerim bağlı olacak.', 'İpek bantla; karanlık zaten benim evim, dokunuşların sürpriz olsun.'],
    'collar & leash': ['⛓️', 'Tasmam çantamda.', 'Deri tasmamı boynuma takarsın; ucunu çektiğin yere gelirim.'],
    'spanking': ['✋', 'Şaplak serbest.', 'Kalçama vur, ben sayarım; kızaran yeri sonra öpersin.'],
    'butt plug': ['💎', 'Tıpam takılı gelirim.', 'Mücevherli tıpam akşam boyunca içimde; seansta sen çıkarırsın.'],
    'nipple clamps': ['⛓️', 'Mandallar serbest.', 'Göğüs uçlarıma zincirli mandal; zinciri yavaşça çekersin.'],
    'ball gag': ['🔴', 'Tıkaç serbest, mendil elimde.', 'Konuşamam, sadece inlerim; mendili düşürürsem durursun.'],
    'safe word': ['🛑', 'Önce güvenli kelime.', 'Kelimemiz "dolunay"; söylediğim an her şey durur. Gerisinde sınırsızım.'],
    'paddle': ['🏓', 'Deri kürek serbest.', 'Kalçamda iz kalırsa gururla taşırım; güvenli kelime her zaman geçerli.'],
    'riding crop': ['🏇', 'Binici kırbacı çantamda.', 'Önce ucuyla okşa, sonra nokta atışı; iç bacağım en sevdiğim yer.'],
    'flogger': ['🪶', 'Kırbaç yağmuru.', 'Çok şeritli kırbaç sırtıma yağmur gibi; ritmini bozma.'],
    'feather tease': ['🪶', 'Tüyle işkence serbest.', 'Gıdıklanırım, kıvranırım ama durma.'],
    'wartenberg wheel': ['⚙️', 'Dikenli tekerlek serbest.', 'Tenimde yuvarla; batmaz ama her diken ayrı ayrı hissedilir.'],
    'hot & cold': ['🍵', 'Sıcak ve soğuk.', 'Ağzında önce sıcak çay, sonra buz; dilin sırayla yakar ve üşütür.'],
    'handcuffs': ['🔗', 'Kelepçe serbest.', 'Pelüş kelepçeyle karyolaya; anahtar komodinde, ikimizin de gözü önünde.'],
    'shibari': ['🪢', 'Kırmızı ip ayini.', 'Göğüslerimin etrafında süs düğümleri; acele eden ölümlüye ipimi vermem.'],
    'spreader bar': ['📏', 'Çubuk serbest.', 'Ayak bileklerime çubuk takarsın; bacaklarım kapanmaz, her şey sana açık.'],
    'hands behind back': ['🎀', 'Bileklerim arkada.', 'İpek kurdeleyle bağla; ellerim yok, gerisini sen yaparsın.'],
    'permission to come': ['🙏', 'İzin almadan gelmem.', 'Sınıra her geldiğimde sorarım; sen "şimdi" demeden bırakmam.'],
    'kneel & wait': ['🧎‍♀️', 'Kapıda diz çöker beklerim.', 'Başım eğik, ellerim dizlerimde; sen gelene kadar kıpırdamam.'],
    'say thank you': ['🙇‍♀️', 'Her darbeye teşekkür.', 'Her şaplaktan sonra sayıyı söyler, teşekkür ederim; unutursam baştan.'],
    'follow me': ['🐾', 'Tasmayla gezdirilirim.', 'Ucunu tut, odadan odaya yürüt; durduğun yerde dururum.'],
    'ruined finish': ['💔', 'Son anda bırakmak serbest.', 'Zirvede durdurursan kızarım ama bir sonrakinde iki katını isterim.'],
    'lipstick marks': ['💄', 'Tenime rujla yaz.', '"Senin" yaz, çentik at; aynada okuturum ama ertesi güne kadar silmem.'],
    'sensory deprivation': ['🎧', 'Göz bağı ve kulaklık.', 'Ne görürüm ne duyarım; sadece dokunuşun kalır, ara sıra elimi sık.']
  };
  const gtBdRules = c => cmPicks(c, 'gbr', feelEvents(c.likes || []).filter(e => e.cat === 'c:mvbdsm01x').map(e => GT_BD_RULE[String(e.title || '').toLocaleLowerCase('tr').trim()]).filter(Boolean), 2);
  Object.assign(GT_GOOD_EV, {
    'vibrator control': ['📳 Kumandayı sana veririm; her kademede başka bir çığlık duyarsın.'], 'remote toy': ['📲 Mum ışıklı bir restoranda, iç çamaşırımda titreyen oyuncak; yüzüm kıpırdamaz, bacaklarım titrer.'],
    'honey chocolate lick': ['🍫 Siyah dantelimin üstünden çikolata akar; dilinle temizlersin.'], 'ice cube': ['🧊 Buz zaten soğuk tenimde erimez; ürpertimi izle.'],
    'hot wax': ['🕯️ Kırmızı mum tenime damlar; her damla bir mühür.'], 'warm oil massage': ['🫗 Yağlı ellerin sunağımda; sonra ayin başlar.'],
    'edging': ['⏸️ Beni sınırda tut; yalvarışım mezarlıktan duyulur.'], 'tied to bed': ['🪢 Tabutum değil, yatağım; bileklerim dört köşede.'],
    'address rule': ['👑 Bu gece bana "Hanımefendi" diyeceksin, ölümlü.'], 'blindfold': ['🖤 Gözlerim bağlı; karanlıkta seni kokundan bulurum.'],
    'collar & leash': ['⛓️ Deri tasmam boynumda, ucu elinde; ya da tam tersi 😈'], 'spanking': ['✋ Kalçama şaplak, sayarım; on üçe kadar, uğursuz sayı.'],
    'butt plug': ['💎 İçimde kırmızı taşlı bir tıpa; bütün gece benimle.'], 'nipple clamps': ['⛓️ Göğüslerimde gümüş zincir; çekince çan gibi inlerim.'],
    'ball gag': ['🔴 Ağzımda kırmızı top; sadece gözlerim konuşur.'], 'safe word': ['🛑 Kelimem "dolunay"; söylemedikçe durma.'],
    'paddle': ['🏓 Deri kürek kalçamda; iz bir hafta kalır.'], 'riding crop': ['🏇 Binici kırbacının ucu iç bacağımda; nokta atışı.'],
    'flogger': ['🪶 Kırbaç şeritleri sırtımda yağmur gibi; ritmi sen tut.'], 'feather tease': ['🪶 Kuzgun tüyüyle beni gıdıkla; kıvranmamı izle.'],
    'wartenberg wheel': ['⚙️ Dikenli tekerlek tenimde; küçük bir işkence aleti, büyük bir zevk.'], 'hot & cold': ['🍵 Sıcak çay, buz, dilin; ateşle buz arasında kaybolurum.'],
    'handcuffs': ['🔗 Kelepçelerim çantamda; anahtarı kaybedersen sabaha kadar seninim.'], 'shibari': ['🪢 Kırmızı ip göğüslerimde örülür; bir sanat eseri, bir ayin.'],
    'spreader bar': ['📏 Çubuk ayak bileklerimde; bacaklarımı kapatamam, istemem de.'], 'hands behind back': ['🎀 Bileklerim arkada siyah kurdeleyle; gerisi senin.'],
    'permission to come': ['🙏 Gelmek için senden izin dilerim; yalvarışım bir dua gibi.'], 'kneel & wait': ['🧎‍♀️ Mum ışığında kapında diz çökmüş beklerim; gece yarısına kadar.'],
    'say thank you': ['🙇‍♀️ Her şaplağa teşekkür ederim; on üçüncüsünde sesim kısılır.'], 'follow me': ['🐾 Tasmanın ucu elinde, mahzenden yatak odasına peşinden gelirim.'],
    'ruined finish': ['💔 Zirvede bırakırsan lanetimi hak edersin; ama yine isterim.'], 'lipstick marks': ['💄 Siyah rujla tenime "senin" yaz; mühür gibi taşırım.'],
    'sensory deprivation': ['🎧 Ne görürüm ne duyarım; karanlıkta yalnızca senin dokunuşun.']
  });
  function gtRules(c) {
    const p = cmProt(c), three = cmNum(c, 'r3', 3) > 0, lv = cmNum(c, 'insT', 3);
    if (p.need) return [cmPick(c, 'gk', GT_KON), cmPick(c, 'gk2', GT_KON2), ...(three ? [cmPick(c, 'gk3', GT_KON3)] : [])].map(([a, b]) => ['🛡️', a, b]);
    return [['🔥', ...cmPick(c, 'gnk', GT_NOKON[p.pill ? 'pill' : p.morning ? 'morning' : p.pull ? 'pull' : 'nothing'])],
      p.inside ? ['💦', ...cmPick(c, 'gins', GT_INS[lv])] : ['🚫', ...cmPick(c, 'gnoin', GT_NOIN)],
      ...(p.inside ? [['🩸', ...cmPick(c, 'ginsk', GT_INS_KAN)]] : []),
      // 🩸 taşmayı izletme satırı sadece çok istekli (lv 2) olanlarda
      ...(three && (!p.inside || lv === 2) ? [p.inside ? ['🩸', ...cmPick(c, 'gins3', GT_INS3)] : ['🖤', ...cmPick(c, 'gfr3', GT_FREE3)]] : [])];
  }
  function gtAbout(c) {
    const first = gtFirst(c), body = Object.fromEntries(cmBody(c).map(([, k, v]) => [k, v])), roles = gtRoles(c), pers = persOf(c), ty = gtType(c);
    const en = adLang(c) === 'en', T = s => adT(c, s);
    return [
      [T(cmPick(c, 'gop', ty.open).replace('{ad}', first)), en ? adIntroEn(c, body, ty.me, true) : `${c.age ? c.age + ' yaşında görünürüm, ' : ''}${c.city ? trEk(c.city, 'de') + ' gece yaşayan ' : ''}${body.Saç.toLocaleLowerCase('tr')} saçlı, ${body.Vücut.toLocaleLowerCase('tr')} ${ty.me}.`,
        c.job ? (en ? `${adCap(T(c.job))} by day, your nightmare after midnight.` : `Gündüzleri ${c.job.toLocaleLowerCase('tr')}, gece yarısından sonra senin kâbusun.`) : ''].filter(Boolean).join(' '),
      [...pers.map(t => CM_PERS[t]).filter(Boolean).slice(0, 1), ...cmPicks(c, 'gfl', ty.flirt, 2), ...(gtPsy(c) ? [cmPick(c, 'gpsy', GT_PSY)] : []), ...cmPicks(c, 'gfl2', GT_FLIRT.filter(x => !GT_TYPES.some(t => t.flirt.includes(x)) && !/diş|boyn|kanını|ayin|kara büyü/i.test(x)), 1)].map(T).join(' '),
      [cmVip(c) ? T('👑 VIP Gothic: şato gibi süitler, kırmızı şarap ve tamamen gizli bir gece.') : '', roles.length ? (en ? `I love being ${roles.map(e => T(e.title.split(' – ')[0])).join(' and ')} the most 🎭` : `En çok ${roles.map(e => e.title.split(' – ')[0]).join(' ve ')} olmayı severim 🎭`) : '', T(cmPick(c, 'gcl', [...ty.close, ...GT_CLOSE.slice(0, 2)]))].filter(Boolean).join(' ')
    ];
  }
  // 💎 seanslar: Carmen.com'un fiyat temeli, gothic adlar; sevdiği roller için rol seansı
  function gtSessions(c) {
    const base = (1500 + cmNum(c, 'pr', 12) * 250) * (cmVip(c) ? 2.5 : 1), r = n => Math.round(n / 50) * 50, p = cmProt(c);
    const roles = gtRoles(c).slice(0, 2).map(e => [e.emojis || '🎭', `${e.title.split(' – ')[0]} seansı`, '1,5 saat', 1.6, e.desc || 'Kostümle, rolde']);
    return [['🕯️', 'Mum ışığı', '30 dk', .6, 'Kısa, karanlık ve yakıcı'], ['🦇', 'Gece yarısı', '1 saat', 1, 'Isırık, tırnak ve tam bir ayin'],
      ['🩸', 'Kan ayı', '2 saat', 1.8, 'Acele yok: bağlarız, ısırırız, bağırırız'], ...roles, ['🌑', 'Cadılar gecesi', 'gün doğana kadar', 5, 'Güneş doğunca kaybolurum, acele etme 😈']]
      .map(([ic, name, dur, m, desc]) => ({ ic, name, dur, desc, kon: r(base * m), raw: p.need ? 0 : r(base * m * 1.4) }));
  }
  const GT_REV = {
    gen: [[5, 'Boynumda üç gündür onun izi var, çıkmasın istiyorum 🩸'], [5, 'Mum ışığında kostümle geldi, sabaha kadar vampir oyunu… efsane'], [5, 'Mezarlığın önünde arabada… hayatımın en korkunç ve en güzel gecesi'],
      [4, 'Tırnak izleri sırtımda, eşime ne diyeceğimi bilmiyorum 😅'], [5, 'Çığlıklarından komşular polis çağırdı, değdi 😂'], [5, 'Cadı kostümüyle kapıyı açtı, büyülendim, ciddiyim'], [4, 'Biraz fazla sert ama ben de tam bunu istiyordum 🥵'],
      [5, 'Gözlerimi bağladı, sonrasını hatırlamıyorum ama bacaklarım hâlâ titriyor'], [5, 'Gün doğarken kayboldu, sanki hiç gelmemiş gibi… sadece çarşaflar ıslaktı'], [5, 'Siyah ruju her yerimde. Her yerimde diyorum 😳'],
      [4, 'Perili ev turuna gittik; tur bitmedi, biz bittik'], [5, 'Bir gece için geldim, ruhumu bırakıp gittim 🦇'], [5, 'Kara kedi gibi mırladı, sonra tırmaladı, sonra yine mırladı 🐈‍⬛'], [4, 'Mumlardan biri çarşafı yaktı, durmadık bile 🔥']],
    like: [[5, '{e} yaptı, dolunay bile kıskandı 🌕'], [5, '{e} için tekrar gideceğim, bu sefer ben de kostümle 🎃'], [5, '{e}… hâlâ rüyalarımda']],
    vip: [[5, 'VIP Gothic: şato gibi süit, mumlar, kırmızı şarap… ve o 👑']],
    // kuralı anlatan yorumlar (kondom şartı / içe izin / içe yok)
    condom: [[4, 'Kondomu dişleriyle açtı, sivri dişleri lastiğe değince bittim 🩸'], [3, 'Kondomsuz dedim, "lanetlenirsin" deyip kapıyı gösterdi 😂'], [5, 'Siyah kondom getirmiş, karanlıkta bile şık 🖤'],
      [5, 'Kondom şartı var ama tırnakları ve dişleri her şeyi unutturuyor'], [4, 'Gizlice çıkarmaya kalkan arkadaşa duyurulur: mahzenden kovuyor 💀']],
    inside: [[5, '"Dışarı boşalırsan lanetlenirsin" dedi, ben de lanetlenmedim 😈'], [5, 'İçine boşalırken boynumu ısırdı, aynı anda geldik 🩸'], [5, 'Mum ışığında taşmasını izletti… unutamıyorum'],
      [5, 'Bacaklarıyla örümcek gibi sardı, çıkamadım, çıkmak da istemedim 🕸️']],
    noIn: [[4, 'Son anda itti, "içime yok, tenime" dedi; siyah dantelin üstü bembeyaz oldu 🖤'], [3, 'İçine kaçırdım, tırnaklarını geçirip seansı bitirdi 😬'],
      [5, 'Göğsüne boşalttırdı, sonra parmağıyla yaladı 😳'], [4, 'Kuralı net: "kanımı karıştırmam", ama gerisi çok vahşiydi']]
  };
  const gtMyRev = v => { try { if (v) localStorage.setItem('amor-stories:gothic-reviews', JSON.stringify(v)); return JSON.parse(localStorage.getItem('amor-stories:gothic-reviews') || '{}') || {}; } catch (e) { return {}; } };
  function gtReviews(c) {
    const p = cmProt(c), likes = feelEvents(c.likes || []), ses = gtSessions(c).map(s => s.name), rule = p.need ? GT_REV.condom : p.inside ? GT_REV.inside : GT_REV.noIn;
    const fx = (pool, evs) => evs.length ? pool.map(([s, t], i) => [s, t.replace('{e}', evs[i % evs.length].title)]) : [];
    const cand = [...gtType(c).rev, ...GT_REV.gen.filter(x => !GT_TYPES.some(t => t.rev.some(r => r[1] === x[1]))), ...rule.slice(0, 4), ...(cmVip(c) ? GT_REV.vip : []), ...fx(GT_REV.like, cmPicks(c, 'grl', likes.map(e => e.id), 3).map(id => likes.find(e => e.id === id)))];
    const key = rule[cmNum(c, 'grk', rule.length)];
    const rest = cmPicks(c, 'grv', cand.filter(x => x !== key).map(x => x.join('|')), 3 + cmNum(c, 'grn', 5)).map(x => { const [s, ...t] = x.split('|'); return [+s, t.join('|')]; });
    return [key, ...rest].map(([s, t], i) => ({ s, t, who: cmPick(c, 'gw' + i, ['Kontun_Gölgesi', 'Anonim', 'gece_yarısı', 'Kurt_Adam34', 'sessiz_misafir', 'Ölümlü_06', 'Hayalet_Avcısı', 'Cem', 'Kara_Ruh', 'Emre.V', 'dolunay_35', 'Anonim üye']), ago: 1 + cmNum(c, 'ga' + i, 60), ses: cmPick(c, 'gs' + i, ses) })).sort((a, b) => a.ago - b.ago);
  }
  const GT_CSS = `<style>.cm-site.gt-site{--cm-bg:#0b0610;--cm-card:#170d1f;--cm-line:rgba(255,122,24,.28);--cm-gold:#ff7a18;--cm-txt:#efe3ff;--cm-mute:#a993bd;
      background:radial-gradient(circle at 8% 100%,rgba(255,140,40,.14),transparent 28%),radial-gradient(circle at 92% 0,rgba(123,31,162,.32),transparent 42%),var(--cm-bg)}
    .gt-site .cm-bar{background:rgba(11,6,16,.92)}.gt-site .cm-hero{background:radial-gradient(ellipse at top,rgba(123,31,162,.5),transparent 70%)}
    .gt-site .cm-hero h1,.gt-site .cm-logo{font-family:Georgia,'Times New Roman',serif;letter-spacing:2px}.gt-site .cm-card:hover{box-shadow:0 12px 30px rgba(255,122,24,.25)}
    .gt-site .cm-badge{background:#7b1fa2}.gt-site .cm-badge.vip{background:var(--cm-gold)}
    .gt-roles{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;padding:0 14px 12px}
    .gt-roles button{padding:6px 12px;border-radius:999px;border:1px solid var(--cm-line);background:transparent;color:var(--cm-txt);font-size:12.5px;font-weight:700}
    .gt-roles button.on{background:#7b1fa2;border-color:#7b1fa2;color:#fff}</style>`;
  const gtBar = () => `<div class="cm-bar"><a class="cm-back" href="${location.hash.split('/').length > 3 ? location.hash.split('/').slice(0, 3).join('/') : location.hash.split('/').length > 2 ? '#/gothic' : '#/booble'}" aria-label="Geri">${ICON.arrowLeft}</a>
      <a class="cm-logo" href="#/gothic">Gothic<i>.com</i></a><span class="cm-url">🔒 gothic.com${esc(location.hash.replace(/^#\/gothic/, ''))}</span>${ctxHelp('cm-back')}</div>`;
  const GT_FOOT = '<footer class="cm-foot">© Gothic.com · Karanlığı sevenler için · Tüm profiller kurgusaldır, 18+</footer>';
  function renderGothic(id, extra) {
    const c = id && gtFind(id);
    if (c) return extra === 'gorusme' ? mtStart('gt', c) : renderGothicProfile(c);
    const q = (ui.gtQ || '').toLocaleLowerCase('tr'), f = ['on', 'vip', 'new', 'raw'].includes(ui.gtF) ? ui.gtF : 'all', all = gtAll(), roles = [...gtHw().filter(isFant), ...RP_ROLES.filter(r => r[8].split(' ').includes('gt')).map(r => fantEvByKey(r[0])).filter(Boolean)];
    const list = all.filter(c => (!q || [c.name, c.city, c.job, gtType(c).name, ...persOf(c), ...cmBody(c).map(x => x[2]), ...feelEvents(c.likes || []).map(e => e.title)].join(' ').toLocaleLowerCase('tr').includes(q))
      && (!ui.gtR || (c.likes || []).includes(ui.gtR)) && (!ui.gtT || gtType(c).id === ui.gtT) && (f === 'all' || (f === 'on' && cmOnline(c)) || (f === 'vip' && cmVip(c)) || (f === 'new' && cmBadge(c)) || (f === 'raw' && !cmProt(c).need)))
      .sort((a, b) => cmVip(b) - cmVip(a));
    const card = (c, i) => {
      const b = cmBadge(c), v = cmVip(c), hw = new Set(gtHw().map(e => e.id)), sv = feelEvents(c.likes || []).sort((x, y) => hw.has(y.id) - hw.has(x.id)), bd = Object.fromEntries(cmBody(c).map(([, k, x]) => [k, x]));
      return `<a class="cm-card${v ? ' vip' : ''}" data-lang="${adLang(c)}" href="#/gothic/${c.id}" style="--i:${Math.min(i, 20)};--mtbg:${esc(grad(c))}">
        <span class="cm-pic">${c.photo ? `<img src="${esc(c.photo)}" alt="" loading="lazy" onerror="this.remove()">` : `<span class="mt-ini">${esc((c.name || '?')[0])}</span>`}
          ${v ? '<em class="cm-badge vip">👑 VIP</em>' : b ? `<em class="cm-badge">${b}</em>` : ''}${cmOnline(c) ? '<em class="cm-on">● Uyanık</em>' : ''}
          <em class="cm-from">${cmTl(gtSessions(c)[1].kon)}</em></span>
        <span class="cm-meta"><b>${esc(gtFirst(c))}${c.age ? `<span>, ${esc(c.age)}</span>` : ''}</b>
          <small>📍 ${esc(c.city || 'Gizli')} · ⭐ ${cmStars(c)}</small>
          <small class="cm-ph">${gtType(c).ic} ${esc(gtType(c).name)}</small>
          <small class="cm-ph">🎭 ${esc([...(rpRole(c.adRole) ? [rpRole(c.adRole)[3]] : []), ...gtRoles(c).map(e => e.title.split(' – ')[0])].join(' · ') || 'gizemli')}</small>
          <small class="cm-ph">${cmProt(c).need ? '🛡️ Kondomlu' : '🔥 Kondomsuz olur'} · ${esc(bd['Saç'])}</small>
          <span class="cm-sv">${sv.slice(0, 3).map(e => `<i>${evEmo(e)}${esc(e.title)}</i>`).join('')}${sv.length > 3 ? `<i>+${sv.length - 3}</i>` : ''}</span></span></a>`;
    };
    const vips = all.filter(cmVip);
    view.innerHTML = `${GT_CSS}<div class="cm-site gt-site">${gtBar()}
      <div class="cm-hero"><h1>Gothic<i>.com</i></h1><p>🦇 Karanlığı, kostümleri ve gece yarısını sevenler · ${all.length} ilan · ${vips.length} VIP</p>
        <input id="gtQ" type="search" placeholder="🔍 İsim, şehir, rol, pozisyon ara… (ör. vampir)" value="${esc(ui.gtQ || '')}"></div>
      ${vips.length && f === 'all' && !q && !ui.gtR && !ui.gtT ? `<div class="cm-vrow"><h3>👑 Gece yarısı vitrini</h3><div class="cm-vip-list">${vips.map(card).join('')}</div></div>` : ''}
      <div class="gt-roles">${GT_TYPES.map(t => `<button type="button" data-gtt="${t.id}" class="${ui.gtT === t.id ? 'on' : ''}">${t.ic} ${esc(t.name)}</button>`).join('')}</div>
      <div class="gt-roles">${roles.map(e => `<button type="button" data-gtr="${e.id}" class="${ui.gtR === e.id ? 'on' : ''}">${e.emojis || '🎭'} ${esc(e.title.split(' – ')[0])}</button>`).join('')}</div>
      <div class="cm-tabs">${[['all', 'Hepsi'], ['on', '● Uyanık'], ['vip', '👑 VIP'], ['new', '✨ Yeni'], ['raw', '🔥 Kondomsuz']].map(([k, l]) => `<button type="button" data-gtf="${k}" class="${f === k ? 'on' : ''}">${l}</button>`).join('')}
        <button type="button" id="gtNew" title="İlanları yenile">🔄 Yeni ilanlar</button></div>
      ${list.length ? `<div class="cm-grid">${list.map(card).join('')}</div>` : '<div class="cm-empty">Karanlıkta kimse yok… aramayı değiştir 🕯️</div>'}
      ${GT_FOOT}</div>`;
    const inp = $('#gtQ');
    inp.oninput = () => { ui.gtQ = inp.value; renderGothic(); const n = $('#gtQ'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); };
    view.querySelector('.gt-site').onclick = e => {
      if (e.target.closest('#gtNew')) { gtAds(true); return renderGothic(); }
      const b = e.target.closest('[data-gtf]'), r = e.target.closest('[data-gtr]'), t = e.target.closest('[data-gtt]');
      if (b) { ui.gtF = b.dataset.gtf; renderGothic(); }
      if (t) { ui.gtT = ui.gtT === t.dataset.gtt ? '' : t.dataset.gtt; renderGothic(); }
      if (r) { ui.gtR = ui.gtR === r.dataset.gtr ? '' : r.dataset.gtr; renderGothic(); }
    };
  }
  function renderGothicProfile(c) {
    const first = gtFirst(c), pers = persOf(c), saved = !!byId(c.id), vip = cmVip(c), album = [c.photo, ...(c.album || [])].filter((u, i, a) => u && a.indexOf(u) === i);
    const chips = evs => evs.map(e => `<span class="st-fe${evCls(e)}"${evStyle(e)}>${evEmo(e)}${esc(e.title)}</span>`).join('');
    const sec = (ic, t, body) => body ? `<section class="cm-sec"><h3>${ic} ${t}</h3>${body}</section>` : '';
    const likes = feelEvents(c.likes || []), hwIds = new Set(gtHw().map(e => e.id)), dark = likes.filter(e => hwIds.has(e.id) && !isFant(e)), roles = gtRoles(c), other = likes.filter(e => !hwIds.has(e.id));    const denies = feelEvents(c.denies || []), dislikes = feelEvents(c.dislikes || []), prot = cmProt(c), ses = gtSessions(c), rid = c.cmRid || c.id;
    const revs = [...(gtMyRev()[rid] || []).map((r, i) => ({ ...r, mine: true, i })).reverse(), ...gtReviews(c)], avg = (revs.reduce((n, r) => n + r.s, 0) / revs.length).toFixed(1);
    const cos = k => CL.items.filter(i => i.fant === k).map(i => `${i.emoji} ${i.name}`).join(', ');
    view.innerHTML = `${GT_CSS}<div class="cm-site gt-site cm-prof${vip ? ' is-vip' : ''}" data-lang="${adLang(c)}">${gtBar()}
      <div class="cm-cover" style="--mtbg:${esc(grad(c))}">${c.photo ? `<img src="${esc(c.photo)}" alt="" data-gtz="0" onerror="this.remove()">` : `<span class="mt-ini">${esc(first[0])}</span>`}
        ${vip ? '<em class="cm-badge vip cm-cvip">👑 VIP</em>' : ''}
        <div class="cm-ct"><b>${esc(c.name || 'İsimsiz')}${c.age ? `<span>, ${esc(c.age)}</span>` : ''}${cmVerified(c) ? ' <i title="Doğrulanmış">✔</i>' : ''}</b>
          <small>📍 ${esc(c.city || 'Gizli')} · ⭐ ${cmStars(c)} · ${cmOnline(c) ? '<em class="cm-on">● Uyanık</em>' : 'Gün ışığında uyuyor'}</small>
          <span class="mt-tr"><em>${gtType(c).ic} ${esc(gtType(c).name)}</em>${pers.map(t => `<em>${esc(t)}</em>`).join('')}</span></div></div>
      <div class="cm-acts"><a class="btn primary" href="#/gothic/${c.id}/gorusme">🕯️ Gece görüşmesi</a>${!c.adRole && roles.length ? `<button type="button" class="btn ghost" data-rpgo="1">🎭 ${esc(roles[0].title.split(' – ')[0])} olarak başla · ${cmTl(ses[1].kon)}</button>` : ''}${saved ? `<button type="button" class="btn ghost" id="gtChat">💬 Sohbet</button><a class="btn ghost" href="#/p/${c.id}">👤 Profil</a>` : ''}</div>
      ${rpAdHtml(c, ses[1].kon)}
      ${sec('🖤', 'Hakkımda', [...gtAbout(c), ...(gtPsy(c) ? String(c.about || '').split('\n').filter(Boolean) : [])].map(p => `<p>${esc(p)}</p>`).join('') + (c.bio ? `<p class="cm-bio">“${esc(c.bio)}”</p>` : ''))}
      ${sec('🎭', 'Rollerim', roles.length ? `<ul class="cm-good">${roles.map((e, i) => `<li>${esc(gtGood(c, e, i))}<br><small class="cm-mute">👗 ${esc(cos(fantKey(e)) || 'kendi kostümüm')}</small></li>`).join('')}</ul>` : '')}
      ${sec('🦇', 'Karanlıkta en iyi yaptıklarım', dark.length || other.length ? `<ul class="cm-good">${[...dark, ...other.slice(0, 3)].map((e, i) => `<li>${esc(gtGood(c, e, i + 2))}</li>`).join('')}</ul>
        <div class="cm-cat"><small>🎃 Halloween</small>${chips(dark)}</div>${other.length ? `<div class="cm-cat"><small>Diğer sevdiklerim</small>${chips(other)}</div>` : ''}` : '')}
      ${sec('📏', 'Fiziksel özellikler', `<div class="cm-phys">${cmBody(c).map(([ic, k, v]) => `<div><small>${ic} ${k}</small><b>${esc(v)}</b></div>`).join('')}</div>`)}
      ${sec('⛓️', 'Kurallarım', `<div class="cm-rules">${[...cmPicks(c, 'gru', gtType(c).rule, 2), ...(gtPsy(c) ? [cmPick(c, 'gpr', GT_PSY_RULE)] : []), ...gtBdRules(c), ...gtRules(c)].map(([ic, t, d]) => `<div class="${ic === '🚫' || ic === '🛡️' ? 'no' : 'ok'}"><span>${ic}</span><p><b>${esc(t)}</b> ${esc(d)}</p></div>`).join('')}</div>
        ${cmRuleDetail(c)}${denies.length ? `<div class="cm-cat cm-no"><small>İzin vermediklerim</small>${chips(denies)}</div>` : ''}`)}
      ${sec('💔', 'Gün ışığı kadar sevmediklerim', dislikes.length ? `<div class="cm-cat cm-no">${chips(dislikes)}</div>` : '')}
      ${sec('📸', 'Fotoğraflar', album.length > 1 ? `<div class="cm-album">${album.map((u, i) => `<img src="${esc(u)}" alt="" loading="lazy" data-gtz="${i}">`).join('')}</div>` : '')}
      ${sec('💎', 'Seanslar', `${vip ? '<p class="cm-mute">👑 VIP Gothic fiyatlarıdır: şato gibi süit, tam gizlilik.</p>' : ''}${prot.need ? '<p class="cm-mute">🛡️ Bütün seanslar kondomludur.</p>' : ''}
        <div class="cm-ses">${ses.map(s => `<div><span class="cm-sn"><b>${s.ic} ${esc(s.name)}</b><small>${esc(s.dur)} · ${esc(s.desc)}</small></span>
          <span class="cm-sp"><em>🛡️ Kondomlu <b>${cmTl(s.kon)}</b></em>${s.raw ? `<em class="raw">🔥 Kondomsuz <b>${cmTl(s.raw)}</b></em>` : ''}</span></div>`).join('')}</div>`)}
      ${sec('💬', `Yorumlar <small class="cm-rc">${revs.length} yorum · ⭐ ${avg}</small>`, `<div class="cm-revs">${revs.map(r => `<div class="cm-rev${r.mine ? ' mine' : ''}">
          <div class="cm-rh"><b>${esc(r.who)}</b><span class="cm-rs">${'★'.repeat(r.s)}${'☆'.repeat(5 - r.s)}</span>${r.mine ? `<button type="button" data-gtrm="${r.i}" aria-label="Sil">✕</button>` : ''}</div>
          <p>${esc(r.t)}</p><small>${r.mine ? 'Senin yorumun' : `${r.ago} gece önce · ${esc(r.ses)}`}</small></div>`).join('')}</div>
        <form class="cm-form" id="gtForm"><div><input id="gtRw" maxlength="24" placeholder="Rumuz (boş = Anonim)"><select id="gtRs">${[5, 4, 3, 2, 1].map(n => `<option value="${n}">${'★'.repeat(n)}</option>`).join('')}</select></div>
          <textarea id="gtRt" maxlength="400" rows="2" placeholder="Karanlıkta ne oldu? Yaz…" required></textarea><button type="submit" class="btn primary sm">Yorum gönder</button></form>`)}
      ${GT_FOOT}</div>`;
    if (saved) $('#gtChat').onclick = () => openChat(c);
    view.querySelectorAll('[data-rpgo]').forEach(b => b.onclick = () => rpAdStart(c, 'gt'));
    $('#gtForm').onsubmit = e => {
      e.preventDefault();
      const t = $('#gtRt').value.trim();
      if (!t) return;
      const all = gtMyRev();
      (all[rid] = all[rid] || []).push({ who: $('#gtRw').value.trim() || 'Anonim', s: +$('#gtRs').value, t });
      gtMyRev(all);
      renderGothicProfile(c);
    };
    view.querySelectorAll('[data-gtrm]').forEach(b => b.onclick = () => { const all = gtMyRev(); (all[rid] || []).splice(+b.dataset.gtrm, 1); gtMyRev(all); renderGothicProfile(c); });
    view.querySelectorAll('[data-gtz]').forEach(im => im.onclick = () => lightbox(album, +im.dataset.gtz));
  }
  // 🕯️ gece görüşmesi: seans → yer (onun mahzeni / senin evin / 🎃 Halloween mekanları; VIP eve gelmez) → saat; sohbet o mekanda başlar
  const GT_MT = {
    hi: ['Gothic.com\'dan mı buldun beni? Cesursun 🦇', 'Gece yarısı yazan ölümlü… ben {ad} 🕯️', 'Selam karanlığın misafiri 😈', 'Mesajını bekliyordum, mumlar çoktan yandı 🕯️', 'Ben {ad}; ısırmam… çok 🩸', 'Kapımı çaldın, şimdi geri dönüş yok 🚪'],
    ask1: ['Söyle bakalım, hangi ayini istiyorsun?', 'Seanslarıma baktın mı? Hangisi kanını kaynattı? 🩸', 'Mum ışığı mı, yoksa gün doğana kadar mı? 😈', 'Ne kadar dayanırsın, ona göre seçelim 🦇'],
    ses: ['Güzel seçim, şimdiden dişlerim sızlıyor 🩸', 'Tam benlik… kostümümü hazırlıyorum 🎭', 'Hmm, mumları çoğaltmam lazım 🕯️', 'Cesursun, bayıldım 😈', 'O seansta kimse çığlık atmadan çıkmadı 💀'],
    role: ['Rolümü seçtin… kostümüm hazır, sen de hazır ol 🎭', 'Demek o rolde istiyorsun beni 😈 karakterden hiç çıkmam', 'Kostümü giyince ben de değişirim, uyarayım 🖤'],
    night: ['Gün doğana kadar mı? 🌑 Güneş doğunca kaybolurum, son dakikaya kadar kullan', 'Bütün gece… uyumana izin vermem, ısırırım 😈'],
    short: ['Kısa ama yakıcı olacak 🕯️', 'Bir mumun eriyişi kadar… ama unutamayacağın kadar 😏'],
    ask2: ['Nerede buluşalım? Mahzenime gel, ya da daha korkunç bir yer seç 😈', 'Yer seçimi senin: benim mahzen, senin evin, ya da perili bir yer 🏚️', 'Mezarlık mı, perili ev mi, yoksa benim yatağım mı? 🖤'],
    ask2v: ['VIP\'im tatlım, eve gelmem 👑 karanlık ve özel bir yer seç', 'Mahzenim sadece benim; beni korkunç ve lüks bir yere götür 👑'],
    me2her: ['Sana geleyim', 'Mahzenine geleyim', 'Adresini at'], me2you: ['Sen bana gel', 'Benim eve gel'], me2stay: ['{y} olsun', '{y} nasıl?', '{y}\'de buluşalım'],
    yerHer: ['Mahzenimde mumlar yanıyor, kapıyı aralık bırakırım 🕯️', 'Gel… çarşaflarım siyah, lekeler görünmez 😈', 'Evimin kapısında kara kedim seni karşılar 🐈‍⬛'],
    yerYou: ['Kapını gece yarısı çalarım 🚪', 'Senin evinde mi? Işıkları önceden söndür 😈', 'Kostümümle geliyorum, komşular kaçsın 🎃'],
    yerStay: ['Orayı çok severim, en güzel çığlıklarımı orada attım 😈', 'Mükemmel seçim, kimse duymaz… ya da duysunlar 🖤', 'Ürpertici… bayıldım 🦇', 'Tamam, kostümümü ona göre seçerim 🎭'],
    late: ['Gece yarısı… benim saatim 🦇', 'Üçte… cadı saati, en güçlü olduğum an 😈'],
    bye: ['Görüşürüz, sakın ışıkları açık bırakma 🕯️', 'Boynunu temiz tut, ısıracağım 🩸', 'Geç kalırsan seni ben bulurum 😈', 'Kostümümü giyip bekliyorum 🎭', 'Dolunay şahit olsun 🌕']
  };
  const GT_SPOTS = [
    { id: 'perili-ev', ic: '🏚️', name: 'Perili ev', place: 'perili-ev', hint: 'Kapılar arkanızdan kilitlendi; mumlar titriyor, merdivenler gıcırdıyor.', greet: ['Tur bitti, kapılar kilitlendi… ikimiz kaldık 🕯️', 'Yukarı gel, yatak odası en korkunç oda 😈'] },
    { id: 'kostum-partisi', ic: '🎭', name: 'Kostüm partisi', place: 'kostum-partisi', hint: 'Herkes maskeli, müzik yüksek; o kalabalığın içinden sana el sallıyor.', greet: ['Beni maskemden tanıdın mı? 🎭', 'Merdivenlerin başında bekliyorum, yukarıda boş bir oda var 😈'] },
    { id: 'mezarlik-araba', ic: '🪦', name: 'Mezarlık önünde, arabada', place: 'mezarlik-araba', hint: 'Farlar sönük, sis mezar taşlarının arasından yükseliyor; o arka koltuğa geçiyor.', greet: ['Farları söndür… arka koltuktayım 🪦', 'Bir baykuş öttü, sarıl bana 😳'] },
    { id: 'misir-labirenti', ic: '🌽', name: 'Mısır labirenti', place: 'misir-labirenti', hint: 'Mısır sapları başınızın üstünde; uzaktan çığlıklar geliyor, o elini tutuyor.', greet: ['Kaybolduk… çok güzel 🌽', 'Labirentin ortasında bekliyorum, korkuluk bizi izliyor 😈'] }];

  /* 🍓 Meisove.com (#/meisove): Carmen.com gibi ilan sitesi, ama sadece Meisove (meyve) kızları: slime gibi yumuşacık, aromalı.
   * Kendi ilan kızları (localStorage amor-stories:meisove-ads, fotoğraflar Carmen.com ilanlarında olmayan setlerden); her biri bir tür (MS_TYPES).
   * Puan / VIP / vücut / kondom Carmen.com'la aynı hesap (cm*); metinler, seanslar, yorumlar kendine ait. Ön görüşme yok:
   * 🍓 Tadına bak → sohbet doğrudan türünün rol fantezisiyle (🎭 th.rp) başlar */
  const MS_N = 100, MS_KEY = 'amor-stories:meisove-ads';
  const MS_TYPES = [
    { id: 'limon', ic: '🍋', name: 'Limon Kız', me: 'sapsarı, ekşi bir limon kızıyım', place: 'salon', spot: 'Mutfak tezgâhı',
      hint: 'Tezgâhta limonlar ve buzlu bardaklar; o tezgâha oturmuş, sapsarı tenine damlalar süzülüyor',
      open: ['Ben {ad}; ekşiyim ama sıkınca tatlanırım 🍋', 'Selam, ben {ad}… bir ısırık, yüzün buruşur, sonra bir daha istersin 😏', 'Ben {ad}, Meisove\'nin en sulu limonu 💛'],
      flirt: ['Tenim jöle gibi yumuşacık; bastırınca geri gelirim, sıkınca fışkırırım.', 'Dudaklarım ekşi; öpünce dilin karıncalanır, bırakamazsın.', 'Boynuma tuz serp, yala, sonra beni ısır… tekila gecesi gibi.', 'Yatakta suyum çarşafları limon kokulu yapar, haberin olsun.'],
      close: ['Limonata hazır, yaz bana 🍋🧊', 'Sıkılmaya hazırım, sen? 💛'],
      rule: [['🧂', 'Tuz serbest.', 'Boynuma, göğsüme… nereye istersen; yalaman şartıyla.'], ['🍋', 'Son damlaya kadar.', 'Sıkmaya başladıysan yarım bırakmak yok.'], ['😖', 'Surat buruşturmak serbest.', 'Herkes ilk ısırıkta buruşturur; ikincisinde bağımlı olur.']],
      rev: [[5, 'Dudakları gerçekten ekşi, dilim hâlâ karıncalanıyor 🍋'], [5, 'Her vuruşta suyu fışkırdı, yatak limonata oldu 😂']],
      greet: ['Limonatayı hazırladım… ama önce beni sık 🍋😏', 'Tuzu getirdin mi? Tekila bende, limon da ben 🧂'] },
    { id: 'cilek', ic: '🍓', name: 'Çilek Kız', me: 'kıpkırmızı, utangaç bir çilek kızıyım', place: 'yatak', spot: 'Pembe yatak odası',
      hint: 'Pembe çarşaflı yatak, başucunda bir kâse çilek ve şanti krema; o yanakları kızarmış bekliyor',
      open: ['Ben {ad}; kıpkırmızıyım ve çok tatlıyım 🍓', 'Selam… ben {ad}, şimdiden kızardım 🙈', 'Ben {ad}; üstüme biraz krema, gerisi sende 🍦'],
      flirt: ['Tenim reçel gibi kokar; ısırmamak için kendini zor tutacaksın.', 'Bastırırsan ezilirim, o yüzden yavaş ama derin severim.', 'Göğüslerime krema sıkıp yalamanı hayal ediyorum… sürekli.', 'Minik tohumlarım tenini gıdıklar; gülmeden dayanabilirsen ödülün var.'],
      close: ['Krema bende, sen gel 🍓🍦', 'Kızarmaya hazırım… yaz 🙈'],
      rule: [['🍦', 'Krema şart.', 'Kremasız çilek olmaz; şanti de olur, seninki de 😳'], ['🤏', 'Ezmek yok.', 'Yumuşacığım; sert tutarsan reçel olurum.'], ['🍫', 'Çikolata serbest.', 'Batır, yala, bitir.']],
      rev: [[5, 'Kremayla geldi, kremasız gitmedi 🍓🍦'], [5, 'Utangaç ama yatakta reçel gibi aktı, inanamadım']],
      greet: ['Kremayı buzdolabından aldım… nereye sıkacaksın? 🙈🍦', 'Kızarmadım, sen öyle sanıyorsun 🍓😳'] },
    { id: 'portakal', ic: '🍊', name: 'Portakal Kız', me: 'güneş gibi enerjik, sulu bir portakal kızıyım', place: 'salon', spot: 'Güneşli balkon',
      hint: 'Güneşli bir balkon, hamakta turuncu yastıklar; o bir dilim portakalı dudaklarına götürüyor',
      open: ['Ben {ad}; vitamin deposuyum, enerjim hiç bitmez 🍊', 'Selam güneşim, ben {ad} ☀️', 'Ben {ad}; kabuğumu soyan şanslı kişi sen misin? 😏'],
      flirt: ['Kabuğumu yavaşça soy; içim dilim dilim, sulu sulu.', 'Sabaha kadar yorulmam; sen yorulursan seni taze sıkılmış suyla diriltirim.', 'Tenim portakal çiçeği kokar, yastığına sinince beni unutamazsın.', 'Üstte olmayı severim; her zıplayışta bir dilim suyum akar.'],
      close: ['Kahvaltıya taze sıkılmış ben 🍊', 'Güneş batmadan yaz ☀️'],
      rule: [['☀️', 'Gündüz de olur.', 'Güneşte olgunlaştım, ışık açık sevişirim.'], ['🍊', 'Soymak senden.', 'Kabuğumu ben çıkarmam, sen soyacaksın.'], ['💪', 'Mola yok.', 'Enerjim bitmez; mola isteyen portakal suyu içer, devam eder.']],
      rev: [[5, 'Sabaha kadar üstümde zıpladı, enerjisi bitmedi 🍊'], [5, 'Yastığım üç gündür portakal kokuyor, yıkamıyorum']],
      greet: ['Balkon güneşli, kabuğumu soymaya geldin mi? 🍊😏', 'Taze sıktım… kendimi. Bir bardak ister misin? 🥤'] },
    { id: 'sarap', ic: '🍷', name: 'Şarap Kız', me: 'bordo, yıllanmış bir şarap kızıyım', place: 'bar', spot: 'Şarap mahzeni',
      hint: 'Taş duvarlı bir şarap mahzeni, fıçıların arasında mum ışığı; o kadehini yavaşça çeviriyor',
      open: ['Ben {ad}; acele etmem, iyi şarap beklemeyi bilir 🍷', 'İyi akşamlar, ben {ad}. Bir kadeh? 🥂', 'Ben {ad}; yıllandıkça daha tatlı oldum 😏'],
      flirt: ['Beni kadehte çevir, kokla, sonra yudum yudum iç.', 'Dudaklarım bordo; nereyi öpersem iz kalır, saklayamazsın.', 'Bir gece benimle, sabah başın döner… ama pişman olmazsın.', 'Mum ışığında, yavaş ve derin; sarhoş olana kadar.'],
      close: ['Mahzende bir şişe açtım, gel 🍷', 'Kadehin hazır, yaz 🥂'],
      rule: [['🍷', 'Yavaş iç.', 'Beni bir dikişte içen kadehini kaybeder.'], ['🕯️', 'Mum ışığı.', 'Floresan altında tadım kaçar.'], ['🥂', 'Şerefe şart.', 'Her pozisyondan önce kadeh tokuştururuz.']],
      rev: [[5, 'Bütün gece başım döndü, bir yudum bile içmedim 🍷'], [5, 'Gömleğimde bordo dudak izleri, kuru temizleme bile çıkaramadı 😅']],
      greet: ['Şişeyi açtım, nefes alması lazım… sen de nefes al 🍷😏', 'Kadehini tut, önce şerefe 🥂'] },
    { id: 'vodka', ic: '🍸', name: 'Vodka Kız', me: 'Rusya\'dan gelen buz gibi bir vodka kızıyım', place: 'salon', spot: 'Karlı dağ evi',
      hint: 'Karla kaplı bir dağ evi, şöminede ateş, masada buzlu vodka şişesi; o kürk battaniyeye sarınmış',
      open: ['Privet, ben {ad}; Moskova\'dan geldim, buz gibiyim ❄️', 'Ben {ad}. Da, Rus kızı. Korkma 😏', 'Ben {ad}; bir shot, boğazın yanar, gerisini ben hallederim 🍸'],
      flirt: ['Tenim buz gibi ve şeffaf; ama içimde Sibirya kadar uzun bir gece var.', 'Rus kızları yorulmaz, moy dorogoy; sen yorulursan bir shot daha.', 'Matruşka gibiyim: katman katman soy, her katmanda daha ateşli bir ben.', '"Davay" dediğimde durmak yok, anladın mı?'],
      close: ['Na zdorovye! Yaz bana 🍸', 'Buzum erimeden gel ❄️'],
      rule: [['🥃', 'Tek dikiş.', 'Shot yudumlanmaz; beni de yarım bırakma.'], ['❄️', 'Buz serbest.', 'Buzu tenimde gezdir, ben de seninkinde gezdiririm.'], ['🇷🇺', 'Rusça öğreneceksin.', '"Da" ve "davay" yeter; gerisini ben inlerim.']],
      rev: [[5, 'Buz gibi başladı, sabah yatak yanıyordu 🍸🔥'], [5, '"Davay davay" diye bağırdı, komşular Rusça öğrendi 😂']],
      greet: ['Privet! Şömine yanıyor, şişe buzda… ve ben 🍸❄️', 'Davay, içeri gir, kapıyı kapat, soğuk kaçıyor 🇷🇺'] },
    { id: 'bal', ic: '🍯', name: 'Bal Kız', me: 'altın sarısı, yapış yapış bir bal kızıyım', place: 'yatak', spot: 'Yayla evi',
      hint: 'Ahşap bir yayla evi, raflarda bal kavanozları ve petekler; o yatağa uzanmış, altın sarısı tenine bal damlatıyor',
      open: ['Ben {ad}; tatlıyım ama dikkat, yapışırım 🍯', 'Selam tatlım, ben {ad}… parmağını batırmak ister misin? 😏', 'Ben {ad}; Meisove\'nin en yapışkan kızı 🐝'],
      flirt: ['Tenim süzme bal gibi; bir kere dokunursan parmağın yapışır, ayrılamazsın.', 'Yavaş akarım, acele etmem; ama bir aktım mı her yere bulaşırım.', 'Dudaklarıma bal sürdüm, öpünce dudakların birbirine yapışacak.', 'Yatakta çarşaflar bana yapışır, sen de yapışacaksın.'],
      close: ['Kavanozun kapağı açık, gel 🍯', 'Parmağını batır ve yaz 🐝'],
      rule: [['🍯', 'Yalamak şart.', 'Bulaştırdığın her damlayı temizleyeceksin.'], ['🐝', 'Vızıldamak serbest.', 'Arı gibi etrafımda dolanabilirsin, sokmak yok… ya da biraz 😏'], ['🐢', 'Yavaş.', 'Bal acele sevmez; yavaş akar, uzun sürer.']],
      rev: [[5, 'Üç duş aldım, hâlâ yapış yapışım 🍯'], [5, 'Parmaklarımı yalarken buldum kendimi, ertesi gün de 😅']],
      greet: ['Kavanozu açtım, kaşık yok… parmağını kullan 🍯😏', 'Petekler taze, ben daha taze 🐝'] },
    { id: 'tekila', ic: '🌵', name: 'Tekila Kız', me: 'Meksika\'dan gelen ateşli bir tekila kızıyım', place: 'bar', spot: 'Meksika kantinası',
      hint: 'Çöl kenarında bir kantina, tavanda renkli bayraklar; tezgâhta tuz, limon ve tekila şişesi, o sombrerosunu yana eğmiş',
      open: ['¡Hola! Ben {ad}; Meksika güneşinde damıtıldım 🌵', 'Ben {ad}, mi amor. Tuz, limon ve ben 🍋🧂', 'Ben {ad}; bir shot ve dünya döner 🥃'],
      flirt: ['Boynuma tuz serp, yala, beni bir dikişte iç, sonra limonu dudağımdan al.', 'Ateşim boğazından iner, göğsünde yanar, aşağıda patlar.', 'Ándale, ándale! Yavaş kadın değilim.', 'Gece çölde soğuk olur; beni içen üşümez.'],
      close: ['¡Salud! Yaz bana 🥃', 'Tuz hazır, limon hazır, sen? 🌵'],
      rule: [['🧂', 'Tuz, shot, limon.', 'Sırası değişmez; tuz benim boynumdan.'], ['🥃', 'Tek dikiş.', 'Tekila yudumlanmaz, ben de.'], ['💃', 'Dans şart.', 'Önce kantinada bir dans, sonra yatak.']],
      rev: [[5, 'Boynundan tuz yaladım, dudağından limon aldım, sonrasını hatırlamıyorum 🌵'], [5, '"Ándale!" diye bağırdı, ben de hızlandım 😂']],
      greet: ['¡Hola, mi amor! Shot bardakları dizildi, tuz boynumda 🌵🧂', 'Kantinaya hoş geldin, önce bir shot 🥃'] },
    { id: 'sampanya', ic: '🍾', name: 'Şampanya Kız', me: 'altın renkli, köpüklü bir şampanya kızıyım', place: 'salon', spot: 'Çatı terası',
      hint: 'Şehrin ışıklarına bakan bir çatı terası, buz kovasında şampanya, havada konfeti; o altın pullu elbisesiyle kadehini kaldırıyor',
      open: ['Ben {ad}; her gece bir kutlama 🍾', 'Selam, ben {ad}… kabarcıklarım seni gıdıklayacak 🥂', 'Ben {ad}; mantarımı kim patlatacak? 😏'],
      flirt: ['Tenimde altın kabarcıklar dolaşır; dokununca parmaklarını gıdıklar.', 'Sallarsan köpürürüm, köpürünce taşarım.', 'Kıkır kıkır gülerim, sarhoş ederim, sabah hiçbir şey hatırlamazsın.', 'Mantarım patladığında herkes alkışlar; sen de alkışlayacaksın.'],
      close: ['Kadehler dolu, yaz bana 🥂', 'Mantar patlamaya hazır 🍾'],
      rule: [['🥂', 'Kadeh tokuşturmak şart.', 'Her şeyden önce şerefe.'], ['🍾', 'Sallamak serbest.', 'Ama köpürürsem temizlemek senden.'], ['✨', 'Işıklar açık.', 'Kabarcıklarım ışıkta parlar.']],
      rev: [[5, 'Mantarı patlattım, sabaha kadar köpürdü 🍾'], [5, 'Kabarcıklar her yerimi gıdıkladı, gülmekten öldüm 🥂']],
      greet: ['Kovadaki şişe soğudu, ben ısındım 🍾✨', 'Şerefe! Önce kadeh, sonra ben 🥂'] },
    { id: 'sut', ic: '🥛', name: 'Süt Kız', me: 'bembeyaz, kremamsı bir süt kızıyım', place: 'yatak', spot: 'Çiftlik evi',
      hint: 'Ahşap bir çiftlik evi, sabah güneşi samanlara vuruyor; başucunda bir sürahi taze süt, o inek desenli bikinisiyle yatağa uzanmış',
      open: ['Ben {ad}; taze sağıldım 🥛', 'Günaydın, ben {ad}… bir bardak süt ister misin? 😏', 'Ben {ad}; Meisove\'nin en kremalı kızı 🐄'],
      flirt: ['Tenim ılık süt gibi; dokununca yumuşacık, sıkınca damlarım.', 'Göğüslerim hep dolu; boşaltmama yardım eder misin?', 'Vanilya kokarım, tadım daha da tatlı.', 'Beni kaynatırsan taşarım, haberin olsun.'],
      close: ['Sürahi dolu, gel 🥛', 'Sağılmaya hazırım, yaz 🐄'],
      rule: [['🥛', 'Damla ziyan yok.', 'Akan her damlayı içeceksin.'], ['🐄', 'Nazik ol.', 'Sert sağarsan sütüm kesilir.'], ['🍪', 'Kurabiye serbest.', 'Sütüme bandırabilirsin… ya da beni.']],
      rev: [[5, 'Sabah kahvaltısı hiç bu kadar doyurucu olmamıştı 🥛'], [5, 'Her sıkışta damladı, çarşaflar süt kokuyor 😅']],
      greet: ['Sürahiyi doldurdum ama asıl süt bende 🥛😏', 'Günaydın! Kahvaltı hazır, ben de 🐄'] }
  ];
  const msType = c => MS_TYPES.find(t => t.id === c.msType) || MS_TYPES[cmNum(c, 'mst', MS_TYPES.length)];
  const msEv = c => evFind(msType(c).name);
  const msFirst = c => (c.name || 'İsimsiz').split(' ')[0];
  function msFix(x) {
    cmNewEv(x);
    if (!MS_TYPES.some(t => t.id === x.msType)) x.msType = MS_TYPES[Math.floor(Math.random() * MS_TYPES.length)].id;
    const e = msEv(x);
    if (e) { x.likes = [...new Set([...(x.likes || []), e.id])]; x.dislikes = (x.dislikes || []).filter(id => id !== e.id); x.denies = (x.denies || []).filter(id => id !== e.id); }
    x.meisove = 1;
    return x;
  }
  function msAds(fresh) {
    if (!ui.msAds || fresh) {
      let a = [];
      try { if (!fresh) a = JSON.parse(localStorage.getItem(MS_KEY) || '[]') || []; } catch (e) { a = []; }
      const charSets = new Set(chars().map(c => c.set).filter(Boolean)), cmSets = new Set(cmAds().map(c => c.set).filter(Boolean));
      a = a.filter((x, i) => !charSets.has(x.set) && a.findIndex(y => y.id === x.id) === i).slice(0, MS_N);
      a.forEach(msFix);
      // önce kimsenin kullanmadığı setler, sonra Carmen.com'un kullanmadıkları, setler bitince 🔁 yüzler tekrar eder
      const ok = SETS.filter(s => !charSets.has(s.id)), used = new Set(a.map(x => x.set));
      const fresh1 = [...sample(ok.filter(s => !used.has(s.id) && !cmSets.has(s.id)), MS_N), ...sample(ok.filter(s => !used.has(s.id) && cmSets.has(s.id)), MS_N)];
      const free = [...fresh1, ...Array.from({ length: Math.max(0, MS_N - a.length - fresh1.length) }, (_, i) => ok.length ? ok[(i + Math.floor(Math.random() * ok.length)) % ok.length] : null).filter(Boolean)];
      const mod = ui.createMod;
      ui.createMod = 'amor';
      while (a.length < MS_N && free.length) {
        const x = blankChar();
        randomize(x, 'all');
        applySet(x, free.shift());
        Object.assign(x, { id: 'ms' + Store.uid(), created: Date.now() - Math.floor(Math.random() * 40) * 864e5, cmVip: Math.random() < .25, age: Math.max(18, +x.age || 18) });
        a.push(msFix(cmFix(x)));
      }
      ui.createMod = mod;
      ui.msAds = a;
      msSaveAds();
    }
    return ui.msAds;
  }
  const msSaveAds = () => { try { localStorage.setItem(MS_KEY, JSON.stringify(ui.msAds || [])); } catch (e) {} };
  const msAll = () => [...chars().filter(c => c.meisove), ...msAds()];
  const msFind = id => byId(id) || msAds().find(x => x.id === id);
  function msAdopt(ad) {
    if (byId(ad.id)) return ad;
    const ads = msAds(), i = ads.indexOf(ad);
    if (i >= 0) { ads.splice(i, 1); msSaveAds(); }
    const c = Object.assign(ad, { cmRid: ad.id, id: Store.uid(), created: Date.now(), meisove: 1, src: 'ms' });
    chars().push(c);
    return c;
  }
  const MS_FLIRT = ['Slime gibi yumuşacığım; bastırdığın yer bir an çöker, sonra seni sarar.', 'Yarı saydamım; içime girdiğinde kendini görürsün.', 'Tenimi yalarsan aromam diline yapışır, gün boyu gitmez.',
    'Beni sık, sıkıştır, yoğur; ne kadar sıkarsan o kadar sulu olurum.', 'Terim bile meyve suyu kokar; yatağa girince oda bir meyve bahçesine döner.'];
  const MS_CLOSE = ['Taze ve sulu bekliyorum 🍹', 'Tadıma bakmadan karar verme 😋', 'Sıkmaya hazırsan yaz 💦'];
  const MS_KON = [['Kondom şart.', 'Aromalı getirirsen bonus 😏'], ['Lastiksiz tadım yok.', 'Kondom takılmadan sıkmak yok 🛡️'], ['Kondomu ağzımla takarım.', 'Aromam lastiğe de siner 💋']];
  const MS_RAW = [['Kondomsuz olur.', 'Tenim tenine değsin, tadım tam gelsin 🍹'], ['Lastiğe gerek yok.', 'Arada hiçbir şey olmasın, aromamı tam hisset 😈'],
    ['Kondomsuz, sulu sulu.', 'Lastik aromamı bastırır, istemem 🍑'], ['Tenime çıplak dokun.', 'Jöle tenim lastiksiz daha iyi sarar 🫠'], ['Arada lastik olmasın.', 'Tadım da hissim de tam gelsin 🍓']];
  const MS_INS = [['İçime bırakabilirsin.', 'Yarı saydam tenimden görünür, izle 👀'], ['İçime boşalmak serbest.', 'Aromam seninkiyle karışsın, kokteyl olalım 🍸'], ['İçimde bitir.', 'Jöle gibi sararım, bir damlası bile kaçmaz 🫠'],
    ['Doldur beni, şeffaflaşayım.', 'İçimde yayıldığını sen de görürsün 👀'], ['İçime bırak, aromam değişsin.', 'Sonra tadıma bakarsın 😋'],
    ['Her turda içime.', 'Jöle bedenim hepsini tutar, taşmaz 🫠'], ['İçimde bitirmek serbest.', 'Meyve bahçemde kural yok 🍒']];
  const MS_NOIN = [['İçime yok.', 'Tenime boşal; meyve suyumla karışsın 💦'], ['Son anda çık.', 'Üstüme bırak, yalarım 😋'], ['Finali dışarıda yaparız.', 'Göğüslerime ya da dilime, nereye istersen 🍓'],
    ['İçime değil, tenime.', 'Tatlı kabuğumun üstünde parlasın 🍯'], ['Dilime boşal.', 'Aromayla karışınca kokteyl olur 🍸'],
    ['Kalçama bırak.', 'Şeftali gibi kalçam senin finalin olsun 🍑'], ['Son anda dışarı.', 'İçim meyve özüyle dolu, yer yok 😋']];
  function msRules(c) {
    const p = cmProt(c);
    if (p.need) return cmPicks(c, 'msk', MS_KON, 2).map(([a, b]) => ['🛡️', a, b]);
    return [['🔥', ...cmPick(c, 'msr', MS_RAW)], p.inside ? ['💦', ...cmPick(c, 'msi', MS_INS)] : ['🚫', ...cmPick(c, 'msn', MS_NOIN)]];
  }
  function msAbout(c) {
    const first = msFirst(c), body = Object.fromEntries(cmBody(c).map(([, k, v]) => [k, v])), ty = msType(c), pers = persOf(c);
    const en = adLang(c) === 'en', T = s => adT(c, s);
    return [
      [T(cmPick(c, 'mop', ty.open).replace('{ad}', first)), en ? adIntroEn(c, body, ty.me) : `${c.age ? c.age + ' yaşındayım, ' : ''}${c.city ? trEk(c.city, 'de') + ' yaşayan ' : ''}${body.Saç.toLocaleLowerCase('tr')} saçlı, ${body.Vücut.toLocaleLowerCase('tr')} ${ty.me}.`,
        c.job ? (en ? `${adCap(T(c.job))} by day, fresh and juicy on Meisove in the evenings.` : `Gündüzleri ${c.job.toLocaleLowerCase('tr')}, akşamları Meisove'de taze ve sulu.`) : ''].filter(Boolean).join(' '),
      [...pers.map(t => CM_PERS[t]).filter(Boolean).slice(0, 1), ...cmPicks(c, 'mfl', ty.flirt, 2), cmPick(c, 'mfl2', MS_FLIRT)].map(T).join(' '),
      [cmVip(c) ? T('👑 VIP Meisove: meyve bahçesinde süit, buzlu kokteyller ve sadece ikimiz.') : '', T(cmPick(c, 'mcl', [...ty.close, ...MS_CLOSE]))].filter(Boolean).join(' ')
    ];
  }
  // 💎 seanslar: Carmen.com'un fiyat temeli; tür seansı doğrudan rol fantezisiyle başlar
  function msSessions(c) {
    const base = (1500 + cmNum(c, 'pr', 12) * 250) * (cmVip(c) ? 2.5 : 1), r = n => Math.round(n / 50) * 50, p = cmProt(c), ty = msType(c);
    return [['🍹', 'Bir yudum', '30 dk', .6, 'Kısa ve aromalı'], ['🫠', 'Yumuşacık', '1 saat', 1, 'Jöle tenime sarıl, sık, tadıma bak'],
      [ty.ic, `${ty.name} seansı`, '1,5 saat', 1.6, 'Rolümde, kendi aromamla'], ['🍸', 'Kokteyl gecesi', 'gün doğana kadar', 4, 'Bütün gece, bütün aromalarımla']]
      .map(([ic, name, dur, m, desc]) => ({ ic, name, dur, desc, kon: r(base * m), raw: p.need ? 0 : r(base * m * 1.4) }));
  }
  const MS_REV = [[5, 'Slime gibi yumuşacık, ama aroması… tarif edemem'], [5, 'Tenine bastırdım, parmağım gömüldü, geri geldi; deliriyorum 🫠'], [4, 'Çarşaflar meyve suyu oldu, ev sahibine ne diyeceğim 😅'],
    [5, 'Tadına baktım, başka hiçbir şey aynı tatmıyor artık'], [5, 'Yarı saydam tenin içinden kendimi gördüm, tuhaf ve çok seksi'], [4, 'Biraz yapış yapış ama değer, hem de çok 💦'], [5, 'İki gündür dudaklarımda onun tadı var 😋']];
  const msMyRev = v => { try { if (v) localStorage.setItem('amor-stories:meisove-reviews', JSON.stringify(v)); return JSON.parse(localStorage.getItem('amor-stories:meisove-reviews') || '{}') || {}; } catch (e) { return {}; } };
  function msReviews(c) {
    const p = cmProt(c), rule = p.need ? [[4, 'Aromalı kondomla geldi, ne tatlı bir detay 🛡️']] : p.inside ? [[5, 'İçine boşaldım, yarı saydam teninden göründü… unutamıyorum 👀']] : [[4, 'Son anda çekti, göğüslerine bıraktırdı; sonra yaladı 😳']];
    const ses = msSessions(c).map(s => s.name), cand = [...msType(c).rev, ...MS_REV, ...rule].map(x => x.join('|'));
    return cmPicks(c, 'mrv', cand, 4 + cmNum(c, 'mrn', 4)).map((x, i) => { const [s, ...t] = x.split('|'); return { s: +s, t: t.join('|'), who: cmPick(c, 'mw' + i, ['meyve_avcısı', 'Anonim', 'tatlı_diş', 'Kerem', 'limonata_06', 'Anonim üye', 'buzlu_kadeh', 'Baran.K', 'çilek_sever', 'gece_kokteyli']), ago: 1 + cmNum(c, 'ma' + i, 60), ses: cmPick(c, 'ms' + i, ses) }; }).sort((a, b) => a.ago - b.ago);
  }
  // 🍓 Tadına bak: ön görüşme yok, sohbet onun mekanında doğrudan türünün rol fantezisiyle başlar
  function msStart(c0) {
    if (!realPay(msSessions(c0)[1].kon, `🍓 Meisove.com · ${msFirst(c0)}`)) return;
    const ty = msType(c0), e = msEv(c0), c = msAdopt(c0), now = Date.now(), first = msFirst(c);
    const t = newThread(c, 'Meisove.com');
    msgsOf(t).push({ id: Store.uid(), from: 'sys', ts: now, text: `🕰️ 21:00 · 🍓 Meisove.com · ${ty.spot}`, scene: { place: ty.place, icon: ty.ic, name: ty.spot, hint: ty.hint } });
    rpBegin(t, e, now + 1);
    msgsOf(t).push({ id: Store.uid(), from: 'her', ts: now + 2, text: pick(ty.greet) });
    t.clock = { start: 21 * 60, done: 0 };
    sessSet(t, msSessions(c0)[1].dur, 21);
    save();
    sfx('match');
    const ov = document.createElement('div');
    ov.className = 'mt-match ws-ok';
    ov.innerHTML = `<div><h2>${ty.ic} Taze ve sulu!</h2><div class="mt-pair">${avatar(c, 84)}<span>${ty.ic}</span></div><p>${esc(first)} seni bekliyor · ${esc(ty.spot)}</p><small>Sohbet açılıyor…</small></div>`;
    document.body.appendChild(ov);
    const go = () => { ov.remove(); location.hash = `#/chat/${t.id}`; };
    ov.onclick = go;
    setTimeout(() => { if (ov.isConnected) go(); }, 1800);
  }
  const MS_CSS = `<style>.cm-site.ms-site{--cm-bg:#1a0f14;--cm-card:#26151d;--cm-line:rgba(255,138,101,.3);--cm-gold:#ff8a65;--cm-txt:#fff1ea;--cm-mute:#d4a8a0;
      background:radial-gradient(circle at 10% 0,rgba(255,213,79,.16),transparent 30%),radial-gradient(circle at 90% 10%,rgba(229,57,53,.22),transparent 40%),radial-gradient(circle at 50% 100%,rgba(251,140,0,.14),transparent 40%),var(--cm-bg)}
    .ms-site .cm-bar{background:rgba(26,15,20,.92)}.ms-site .cm-hero{background:radial-gradient(ellipse at top,rgba(255,112,67,.4),transparent 70%)}
    .ms-site .cm-hero h1,.ms-site .cm-logo{letter-spacing:1px}.ms-site .cm-card:hover{box-shadow:0 12px 30px rgba(255,138,101,.28)}
    .ms-site .cm-badge{background:#e53935}.ms-site .cm-badge.vip{background:var(--cm-gold)}
    .ms-types{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;padding:0 14px 12px}
    .ms-types button{padding:6px 12px;border-radius:999px;border:1px solid var(--cm-line);background:transparent;color:var(--cm-txt);font-size:12.5px;font-weight:700}
    .ms-types button.on{background:#ff7043;border-color:#ff7043;color:#fff}</style>`;
  const msBar = () => `<div class="cm-bar"><a class="cm-back" href="${location.hash.split('/').length > 2 ? '#/meisove' : '#/booble'}" aria-label="Geri">${ICON.arrowLeft}</a>
      <a class="cm-logo" href="#/meisove">Meisove<i>.com</i></a><span class="cm-url">🔒 meisove.com${esc(location.hash.replace(/^#\/meisove/, ''))}</span>${ctxHelp('cm-back')}</div>`;
  const MS_FOOT = '<footer class="cm-foot">© Meisove.com · Taze, sulu, aromalı · Tüm profiller kurgusaldır, 18+</footer>';
  function renderMeisove(id) {
    const c = id && msFind(id);
    if (c) return renderMeisoveProfile(c);
    const q = (ui.msQ || '').toLocaleLowerCase('tr'), f = ['on', 'vip', 'new', 'raw'].includes(ui.msF) ? ui.msF : 'all', all = msAll();
    const list = all.filter(c => (!q || [c.name, c.city, c.job, msType(c).name, ...persOf(c), ...cmBody(c).map(x => x[2])].join(' ').toLocaleLowerCase('tr').includes(q))
      && (!ui.msT || msType(c).id === ui.msT) && (f === 'all' || (f === 'on' && cmOnline(c)) || (f === 'vip' && cmVip(c)) || (f === 'new' && cmBadge(c)) || (f === 'raw' && !cmProt(c).need)))
      .sort((a, b) => cmVip(b) - cmVip(a));
    const card = (c, i) => {
      const b = cmBadge(c), v = cmVip(c), ty = msType(c), bd = Object.fromEntries(cmBody(c).map(([, k, x]) => [k, x]));
      return `<a class="cm-card${v ? ' vip' : ''}" data-lang="${adLang(c)}" href="#/meisove/${c.id}" style="--i:${Math.min(i, 20)};--mtbg:${esc(grad(c))}">
        <span class="cm-pic">${c.photo ? `<img src="${esc(c.photo)}" alt="" loading="lazy" onerror="this.remove()">` : `<span class="mt-ini">${esc((c.name || '?')[0])}</span>`}
          ${v ? '<em class="cm-badge vip">👑 VIP</em>' : b ? `<em class="cm-badge">${b}</em>` : ''}${cmOnline(c) ? '<em class="cm-on">● Taze</em>' : ''}
          <em class="cm-from">${cmTl(msSessions(c)[1].kon)}</em></span>
        <span class="cm-meta"><b>${esc(msFirst(c))}${c.age ? `<span>, ${esc(c.age)}</span>` : ''}</b>
          <small>📍 ${esc(c.city || 'Gizli')} · ⭐ ${cmStars(c)}</small>
          <small class="cm-ph">${ty.ic} ${esc(ty.name)}</small>
          <small class="cm-ph">${cmProt(c).need ? '🛡️ Kondomlu' : '🔥 Kondomsuz olur'} · ${esc(bd['Saç'])}</small></span></a>`;
    };
    const vips = all.filter(cmVip);
    view.innerHTML = `${MS_CSS}<div class="cm-site ms-site">${msBar()}
      <div class="cm-hero"><h1>Meisove<i>.com</i></h1><p>🍓 Slime gibi yumuşacık, aromalı meyve kızları · ${all.length} ilan · ${vips.length} VIP · tadına bak, sohbet doğrudan fanteziyle başlar</p>
        <input id="msQ" type="search" placeholder="🔍 İsim, şehir, aroma ara… (ör. çilek)" value="${esc(ui.msQ || '')}"></div>
      ${vips.length && f === 'all' && !q && !ui.msT ? `<div class="cm-vrow"><h3>👑 Taze vitrin</h3><div class="cm-vip-list">${vips.map(card).join('')}</div></div>` : ''}
      <div class="ms-types">${MS_TYPES.map(t => `<button type="button" data-mst="${t.id}" class="${ui.msT === t.id ? 'on' : ''}">${t.ic} ${esc(t.name)}</button>`).join('')}</div>
      <div class="cm-tabs">${[['all', 'Hepsi'], ['on', '● Taze'], ['vip', '👑 VIP'], ['new', '✨ Yeni'], ['raw', '🔥 Kondomsuz']].map(([k, l]) => `<button type="button" data-msf="${k}" class="${f === k ? 'on' : ''}">${l}</button>`).join('')}
        <button type="button" id="msNew" title="İlanları yenile">🔄 Yeni ilanlar</button></div>
      ${list.length ? `<div class="cm-grid">${list.map(card).join('')}</div>` : '<div class="cm-empty">Bu aromada kimse kalmadı… aramayı değiştir 🍹</div>'}
      ${MS_FOOT}</div>`;
    const inp = $('#msQ');
    inp.oninput = () => { ui.msQ = inp.value; renderMeisove(); const n = $('#msQ'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); };
    view.querySelector('.ms-site').onclick = e => {
      if (e.target.closest('#msNew')) { msAds(true); return renderMeisove(); }
      const b = e.target.closest('[data-msf]'), t = e.target.closest('[data-mst]');
      if (b) { ui.msF = b.dataset.msf; renderMeisove(); }
      if (t) { ui.msT = ui.msT === t.dataset.mst ? '' : t.dataset.mst; renderMeisove(); }
    };
  }
  function renderMeisoveProfile(c) {
    const first = msFirst(c), pers = persOf(c), saved = !!byId(c.id), vip = cmVip(c), ty = msType(c), e = msEv(c), album = [c.photo, ...(c.album || [])].filter((u, i, a) => u && a.indexOf(u) === i);
    const chips = evs => evs.map(e => `<span class="st-fe${evCls(e)}"${evStyle(e)}>${evEmo(e)}${esc(e.title)}</span>`).join('');
    const sec = (ic, t, body) => body ? `<section class="cm-sec"><h3>${ic} ${t}</h3>${body}</section>` : '';
    const likes = feelEvents(c.likes || []).filter(x => !e || x.id !== e.id), denies = feelEvents(c.denies || []), dislikes = feelEvents(c.dislikes || []), prot = cmProt(c), ses = msSessions(c), rid = c.cmRid || c.id;
    const revs = [...(msMyRev()[rid] || []).map((r, i) => ({ ...r, mine: true, i })).reverse(), ...msReviews(c)], avg = (revs.reduce((n, r) => n + r.s, 0) / revs.length).toFixed(1);
    view.innerHTML = `${MS_CSS}<div class="cm-site ms-site cm-prof${vip ? ' is-vip' : ''}" data-lang="${adLang(c)}">${msBar()}
      <div class="cm-cover" style="--mtbg:${esc(grad(c))}">${c.photo ? `<img src="${esc(c.photo)}" alt="" data-msz="0" onerror="this.remove()">` : `<span class="mt-ini">${esc(first[0])}</span>`}
        ${vip ? '<em class="cm-badge vip cm-cvip">👑 VIP</em>' : ''}
        <div class="cm-ct"><b>${esc(c.name || 'İsimsiz')}${c.age ? `<span>, ${esc(c.age)}</span>` : ''}${cmVerified(c) ? ' <i title="Doğrulanmış">✔</i>' : ''}</b>
          <small>📍 ${esc(c.city || 'Gizli')} · ⭐ ${cmStars(c)} · ${cmOnline(c) ? '<em class="cm-on">● Taze</em>' : 'Buzdolabında dinleniyor'}</small>
          <span class="mt-tr"><em>${ty.ic} ${esc(ty.name)}</em>${pers.map(t => `<em>${esc(t)}</em>`).join('')}</span></div></div>
      <div class="cm-acts"><button type="button" class="btn primary" id="msGo">${ty.ic} Tadına bak</button>${saved ? `<button type="button" class="btn ghost" id="msChat">💬 Sohbet</button><a class="btn ghost" href="#/p/${c.id}">👤 Profil</a>` : ''}</div>
      <p class="cm-mute" style="text-align:center;margin:-4px 14px 10px;font-size:12.5px">🎭 Ön görüşme yok: sohbet ${esc(ty.spot.toLocaleLowerCase('tr'))} sahnesinde, doğrudan "${esc(e ? e.title : ty.name)}" fantezisiyle başlar.</p>
      ${sec('🍹', 'Hakkımda', msAbout(c).map(p => `<p>${esc(p)}</p>`).join('') + (c.bio ? `<p class="cm-bio">“${esc(c.bio)}”</p>` : ''))}
      ${sec(ty.ic, 'Aromam', `<p>${esc(e && e.desc ? e.desc : ty.me)}</p><p class="cm-mute">📍 ${esc(ty.spot)} · ${esc(ty.hint)}</p>`)}
      ${sec('📏', 'Fiziksel özellikler', `<div class="cm-phys">${cmBody(c).map(([ic, k, v]) => `<div><small>${ic} ${k}</small><b>${esc(v)}</b></div>`).join('')}</div>`)}
      ${sec('🫦', 'Sevdiklerim', likes.length ? `<div class="cm-cat">${chips(likes)}</div>` : '')}
      ${sec('📜', 'Kurallarım', `<div class="cm-rules">${[...cmPicks(c, 'mru', ty.rule, 2), ...msRules(c)].map(([ic, t, d]) => `<div class="${ic === '🚫' || ic === '🛡️' ? 'no' : 'ok'}"><span>${ic}</span><p><b>${esc(t)}</b> ${esc(d)}</p></div>`).join('')}</div>
        ${cmRuleDetail(c)}${denies.length ? `<div class="cm-cat cm-no"><small>İzin vermediklerim</small>${chips(denies)}</div>` : ''}`)}
      ${sec('💔', 'Ekşi bulduklarım', dislikes.length ? `<div class="cm-cat cm-no">${chips(dislikes)}</div>` : '')}
      ${sec('📸', 'Fotoğraflar', album.length > 1 ? `<div class="cm-album">${album.map((u, i) => `<img src="${esc(u)}" alt="" loading="lazy" data-msz="${i}">`).join('')}</div>` : '')}
      ${sec('💎', 'Seanslar', `${vip ? '<p class="cm-mute">👑 VIP Meisove fiyatlarıdır.</p>' : ''}${prot.need ? '<p class="cm-mute">🛡️ Bütün seanslar kondomludur.</p>' : ''}
        <div class="cm-ses">${ses.map(s => `<div><span class="cm-sn"><b>${s.ic} ${esc(s.name)}</b><small>${esc(s.dur)} · ${esc(s.desc)}</small></span>
          <span class="cm-sp"><em>🛡️ Kondomlu <b>${cmTl(s.kon)}</b></em>${s.raw ? `<em class="raw">🔥 Kondomsuz <b>${cmTl(s.raw)}</b></em>` : ''}</span></div>`).join('')}</div>`)}
      ${sec('💬', `Yorumlar <small class="cm-rc">${revs.length} yorum · ⭐ ${avg}</small>`, `<div class="cm-revs">${revs.map(r => `<div class="cm-rev${r.mine ? ' mine' : ''}">
          <div class="cm-rh"><b>${esc(r.who)}</b><span class="cm-rs">${'★'.repeat(r.s)}${'☆'.repeat(5 - r.s)}</span>${r.mine ? `<button type="button" data-msrm="${r.i}" aria-label="Sil">✕</button>` : ''}</div>
          <p>${esc(r.t)}</p><small>${r.mine ? 'Senin yorumun' : `${r.ago} gün önce · ${esc(r.ses)}`}</small></div>`).join('')}</div>
        <form class="cm-form" id="msForm"><div><input id="msRw" maxlength="24" placeholder="Rumuz (boş = Anonim)"><select id="msRs">${[5, 4, 3, 2, 1].map(n => `<option value="${n}">${'★'.repeat(n)}</option>`).join('')}</select></div>
          <textarea id="msRt" maxlength="400" rows="2" placeholder="Tadı nasıldı? Yaz…" required></textarea><button type="submit" class="btn primary sm">Yorum gönder</button></form>`)}
      ${MS_FOOT}</div>`;
    $('#msGo').onclick = () => msStart(c);
    if (saved) $('#msChat').onclick = () => openChat(c);
    $('#msForm').onsubmit = ev => {
      ev.preventDefault();
      const t = $('#msRt').value.trim();
      if (!t) return;
      const all = msMyRev();
      (all[rid] = all[rid] || []).push({ who: $('#msRw').value.trim() || 'Anonim', s: +$('#msRs').value, t });
      msMyRev(all);
      renderMeisoveProfile(c);
    };
    view.querySelectorAll('[data-msrm]').forEach(b => b.onclick = () => { const all = msMyRev(); (all[rid] || []).splice(+b.dataset.msrm, 1); msMyRev(all); renderMeisoveProfile(c); });
    view.querySelectorAll('[data-msz]').forEach(im => im.onclick = () => lightbox(album, +im.dataset.msz));
  }

  /* 🌐 eski İnternet paneli kalktı: #/internet de Booble'ı açar; siteler (Booble sonuçları, ana sayfa reklamları) netSites()'tan */
  /* 🔍 Booble (#/booble): arama motoru; site adını / adresini / konusunu yaz → sonuçlar. Enter: tam adres ya da tek sonuç → doğrudan siteye.
   * "Şansımı deneyeceğim" ilk sonuca gider. Arama metni bu oturumda kalır (ui.bbQ) */
  const bbPlain = s => String(s || '').replace(/<[^>]+>/g, '');
  const bbNorm = s => String(s || '').toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  function bbSearch(q) {
    if (String(q || '').trim() === '*') return netSites();   // "Tüm siteler"
    const n = bbNorm(q);
    if (!n) return [];
    const words = n.split(' ');
    return netSites().map(s => {
      const name = bbNorm(bbPlain(s.logo)), url = bbNorm(s.url), all = `${name} ${url} ${bbNorm(s.desc)} ${bbNorm(s.k)}`;
      if (!words.every(w => all.includes(w))) return null;
      // ad / adres eşleşmesi önde, sonra açıklama
      return { s, score: (name === n || url === n || url.replace(/ com$/, '') === n ? 100 : 0) + words.filter(w => name.includes(w) || url.includes(w)).length * 10 };
    }).filter(Boolean).sort((a, b) => b.score - a.score).map(x => x.s);
  }
  // 🎨 Booble doodle: tarihe göre logodaki iki "o" emoji olur; dokununca ilgili yere gider [başlangıç AA-GG, bitiş, emojiler, başlık, bağlantı, stil?]
  // stil (isteğe bağlı): logoya ds-<stil> sınıfı → DS_CSS (neon, melt, snow, glitch)
  const BB_DOODLES = [
    ['01-01', '01-03', ['🎆', '🥂'], 'Mutlu yıllar! Yeni yıl partisi başladı', '#/parti'],
    ['01-15', '01-31', ['❄️', '☃️'], 'Kar yağdı: sıcak bir otel odası seni bekliyor', '#/otel', 'snow'],
    ['02-07', '02-14', ['💘', '💋'], 'Sevgililer Günü: eşleşme zamanı', '#/tinder', 'neon'],
    ['03-08', '03-08', ['🌷', '🌸'], 'Dünya Kadınlar Günü', '#/carmen'],
    ['04-01', '04-01', ['🤡', '🎈'], '1 Nisan: şansını dene', '', 'glitch'],
    ['05-01', '05-10', ['🌼', '🌿'], 'Bahar geldi: piknik, park ve açık hava', '#/sehir'],
    ['06-01', '06-14', ['🏋️', '💪'], 'Yaz öncesi forma gir: spor salonu ilanları', '#/is/spor'],
    ['07-15', '07-31', ['🫠', '🍦'], 'Kavurucu sıcak: logo bile eridi, havuza kaç', '#/otel', 'melt'],
    ['06-15', '08-31', ['☀️', '🏖️'], 'Yaz geldi: havuz, plaj ve otel', '#/otel'],
    ['09-01', '09-30', ['🍇', '🍷'], 'Bağ bozumu: Şarap Kız Meisove\'da', '#/meisove'],
    ['10-01', '11-02', ['🎃', '🦇'], 'Mutlu Cadılar Bayramı!', '#/halloween'],
    ['11-11', '11-11', ['🛍️', '💘'], '11.11: CarmenShop\'ta indirim günü', '#/shop'],
    ['11-28', '12-04', ['🎌', '✨'], 'Anime haftası: karakterler artık anime, 48 yeni poz', '#/figur', 'anime'],
    ['11-19', '11-25', ['💜', '✨'], 'Yeni Carmen neon teması ve stili yayında', '#/me/ayar', 'neon'],
    ['11-16', '11-22', ['🗜️', '🧱'], 'Sıkıştırma haftası: 171 yeni olay', '#/kitap/olay/38'],
    ['11-23', '11-29', ['🐍', '🤫'], 'Gizli buluşma haftası: CarmenSecret açıldı', '#/gizli'],
    ['11-03', '11-30', ['🍂', '🍁'], 'Sonbahar: battaniye ve film gecesi', '#/flix'],
    ['12-10', '12-19', ['🪬', '💃'], 'Oryantal haftası: darbuka çalıyor, CarmenOryantal açıldı', '#/dans', 'oryantal'],
    ['12-24', '12-26', ['🎅', '🎁'], 'Noel gecesi: hediyen kostümlü', '#/shop'],
    ['12-20', '12-31', ['🎄', '⛄'], 'Yılbaşı kostümleri CarmenShop\'ta', '#/shop']];
  // aynı güne denk gelen doodle'larda listede önce gelen (kısa / özel gün) kazanır
  const bbMd = d => `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const bbDoodle = () => { const md = bbMd(new Date()); return BB_DOODLES.find(x => md >= x[0] && md <= x[1]); };
  const bbDs = dd => dd && dd[5] ? ` ds-${dd[5]}` : '';
  // doodle stilleri: hem DoodleBooble (.dd-logo) hem Booble ana sayfası (.bb-logo) kullanır
  const DS_CSS = `
    .ds-neon { display: inline-block; background: #1a0b1e; padding: .1em .28em .14em; border-radius: .22em; box-shadow: 0 0 .3em rgba(255,60,170,.35); }
    .ds-neon i:nth-child(n) { color: #ffd6ef; text-shadow: 0 0 .04em #fff, 0 0 .12em #ff4fb0, 0 0 .3em #ff4fb0, 0 0 .55em #d4006e; }
    .ds-neon i:nth-child(4) { animation: dsFlicker 4s steps(1) infinite; } .ds-neon i:nth-child(6) { animation: dsFlicker 5.3s steps(1) infinite 1.1s; }
    @keyframes dsFlicker { 0%, 90%, 94%, 100% { opacity: 1; } 91%, 93%, 95% { opacity: .25; text-shadow: none; } }
    .ds-melt i { display: inline-block; position: relative; transform-origin: 50% 0; animation: dsMelt 3.6s ease-in-out infinite alternate; }
    .ds-melt i:nth-child(4) { animation-delay: .5s; } .ds-melt i:nth-child(5) { animation-delay: 1.1s; } .ds-melt i:nth-child(6) { animation-delay: .8s; }
    @keyframes dsMelt { to { transform: scaleY(1.2) skewX(-5deg); } }
    .ds-melt i:is(:nth-child(1), :nth-child(4), :nth-child(5), :nth-child(6))::after { content: ''; position: absolute; left: 42%; top: .74em; width: .1em; height: 0; border-radius: 0 0 .08em .08em; background: currentColor; animation: dsDrip 3.6s ease-in infinite; }
    .ds-melt i:nth-child(5)::after { animation-delay: 1.4s; } .ds-melt i:nth-child(6)::after { animation-delay: .7s; left: 30%; }
    @keyframes dsDrip { 0%, 35% { height: 0; } 100% { height: .3em; } }
    .ds-snow { position: relative; display: inline-block; }
    .ds-snow i:is(:nth-child(1), :nth-child(4), :nth-child(5), :nth-child(6)) { position: relative; display: inline-block; }
    .ds-snow i:is(:nth-child(1), :nth-child(4), :nth-child(5), :nth-child(6))::before { content: ''; position: absolute; left: 6%; right: 6%; top: .02em; height: .14em; border-radius: .1em .1em .04em .04em; background: #fff; box-shadow: 0 0 0 1px rgba(120,160,210,.4); }
    .ds-snow i:nth-child(6)::before { top: .3em; }
    .ds-snow::after { content: ''; position: absolute; inset: -12px -8px; pointer-events: none; background-image: radial-gradient(#9fc3ee 1.6px, transparent 2.2px), radial-gradient(#c9defa 1.1px, transparent 1.6px); background-size: 30px 30px, 19px 19px; background-position: 0 0, 9px 6px; animation: dsSnow 7s linear infinite; }
    @keyframes dsSnow { to { background-position: 30px 60px, 28px 82px; } }
    .ds-glitch { display: inline-flex; }
    .ds-glitch i:nth-child(n) { text-shadow: -.04em 0 rgba(255,0,80,.7), .04em 0 rgba(0,220,255,.7); }
    .ds-glitch i:nth-child(4) { order: 2; } .ds-glitch i:nth-child(5) { order: 1; } .ds-glitch i:nth-child(6) { order: 3; }
    .ds-glitch i:is(:nth-child(1), :nth-child(4), :nth-child(5), :nth-child(6)) { display: inline-block; animation: dsGlitch 2.8s steps(1) infinite; }
    .ds-glitch i:nth-child(4) { animation-delay: .4s; } .ds-glitch i:nth-child(6) { animation-delay: 1.3s; }
    @keyframes dsGlitch { 0%, 86%, 100% { transform: none; } 88% { transform: translate(-.05em, .03em) skewX(12deg); } 91% { transform: translate(.06em, -.02em); } 94% { transform: translate(-.02em, 0) scaleY(.9); } }
    /* 🎌 anime: harfler pembe → mor → mavi, beyaz kontür, sırayla zıplar; iki 'o' göz kırpan iri anime gözü; çevrede ışıltılar */
    .ds-anime { position: relative; display: inline-flex; align-items: center; }
    .ds-anime i:is(:nth-child(1), :nth-child(4), :nth-child(5), :nth-child(6)) { display: inline-block; background: linear-gradient(180deg, #ff6fb5, #a46bff 55%, #4fc3ff); -webkit-background-clip: text; background-clip: text; color: transparent !important; -webkit-text-stroke: .025em #fff; filter: drop-shadow(0 .04em 0 #3a1a5a); animation: dsHop 2.2s ease-in-out infinite; }
    .ds-anime i:nth-child(4) { animation-delay: .15s; } .ds-anime i:nth-child(5) { animation-delay: .3s; } .ds-anime i:nth-child(6) { animation-delay: .45s; }
    @keyframes dsHop { 0%, 60%, 100% { transform: none; } 30% { transform: translateY(-.12em) rotate(-4deg); } }
    .ds-anime i:is(:nth-child(2), :nth-child(3)) { position: relative; display: inline-block; width: .62em; height: .74em; margin: 0 .03em; overflow: hidden; text-indent: -9em; font-size: 1em !important; animation: none !important; }
    .ds-anime i:is(:nth-child(2), :nth-child(3))::before { content: ''; position: absolute; inset: .06em .02em .04em; border-radius: 50% 50% 46% 46% / 58% 58% 42% 42%; border-top: .085em solid #2a1630;
      background: radial-gradient(circle at 40% 36%, #fff 0 9%, transparent 10%), radial-gradient(circle at 58% 66%, rgba(255,255,255,.85) 0 5%, transparent 6%), radial-gradient(ellipse 34% 44% at 50% 56%, #1b1030 0 30%, #5b3cff 31% 62%, #7fd4ff 63% 99%, transparent 100%), #fff;
      box-shadow: 0 0 0 .02em #2a1630; transform-origin: 50% 55%; animation: dsBlink 3.8s infinite; }
    .ds-anime i:nth-child(3)::before { animation-delay: .06s; }
    @keyframes dsBlink { 0%, 92%, 100% { transform: scaleY(1); } 95% { transform: scaleY(.08); } }
    .ds-anime::after { content: ''; position: absolute; inset: -14px -16px; pointer-events: none; background-image: radial-gradient(#ff8fd0 1.6px, transparent 2.4px), radial-gradient(#fff3a0 1.2px, transparent 2px), radial-gradient(#9fe0ff 1.4px, transparent 2.2px);
      background-size: 46px 38px, 31px 29px, 57px 44px; background-position: 4px 6px, 18px 2px, 30px 20px; animation: dsTwinkle 2.6s ease-in-out infinite alternate; }
    @keyframes dsTwinkle { from { opacity: .25; } to { opacity: 1; } }
    /* 🪬 oryantal: altın harfler kalça gibi sırayla sallanır, iki 'o' (🪬 💃) shimmy yapar, altta sallanan pul saçağı */
    .ds-oryantal { position: relative; display: inline-flex; align-items: flex-end; padding-bottom: .26em; }
    .ds-oryantal i:is(:nth-child(1), :nth-child(4), :nth-child(5), :nth-child(6)) { display: inline-block; background: linear-gradient(180deg, #fff3b8, #e0b12a 45%, #8e5b00); -webkit-background-clip: text; background-clip: text; color: transparent !important;
      filter: drop-shadow(0 .035em 0 #6d0f2a); transform-origin: 50% 100%; animation: dsSway 1.6s ease-in-out infinite; }
    .ds-oryantal i:nth-child(4) { animation-delay: .2s; } .ds-oryantal i:nth-child(5) { animation-delay: .4s; } .ds-oryantal i:nth-child(6) { animation-delay: .6s; }
    @keyframes dsSway { 0%, 100% { transform: none; } 25% { transform: translateX(-.04em) rotate(-6deg); } 75% { transform: translateX(.04em) rotate(6deg); } }
    .ds-oryantal i:is(:nth-child(2), :nth-child(3)) { display: inline-block; animation: dsShimmy .45s ease-in-out infinite !important; }
    .ds-oryantal i:nth-child(3) { animation-delay: .12s !important; }
    @keyframes dsShimmy { 0%, 100% { transform: none; } 25% { transform: translateX(-.035em) rotate(-4deg); } 75% { transform: translateX(.035em) rotate(4deg); } }
    .ds-oryantal::before { content: ''; position: absolute; left: 3%; right: 3%; bottom: .2em; height: .03em; border-radius: .02em; background: linear-gradient(90deg, #8e5b00, #ffe082, #8e5b00); }
    .ds-oryantal::after { content: ''; position: absolute; left: 4%; right: 4%; bottom: 0; height: .2em; pointer-events: none; transform-origin: 50% 0;
      background: radial-gradient(circle at 50% 55%, #fff3b8 0 22%, #e0b12a 26% 44%, #8e5b00 46% 50%, transparent 53%) 0 0 / .2em .2em repeat-x; animation: dsCoins 1.6s ease-in-out infinite; }
    @keyframes dsCoins { 0%, 100% { transform: none; } 25% { transform: translateX(-.03em) rotate(-1.5deg); } 75% { transform: translateX(.03em) rotate(1.5deg); } }
    @media (prefers-reduced-motion: reduce) { [class*="ds-"] i, [class*="ds-"] i::after, [class*="ds-"] i::before, .ds-snow::after, .ds-anime::after, .ds-oryantal::after, .ds-oryantal i:nth-child(n) { animation: none !important; } }`;
  const bbDdLogo = (dd, cls = '') => `<span class="dd-logo ${cls}${bbDs(dd)}">${(dd ? ['B', dd[2][0], dd[2][1], 'b', 'l', 'e'] : [...'Booble']).map((x, i) => `<i class="${dd && (i === 1 || i === 2) ? 'e' : ''}">${x}</i>`).join('')}</span>`;
  /* 🎨 DoodleBooble (#/doodle): Booble'ın bütün doodle'ları. Bugünkü (varsa) büyük logoda, sıradaki geri sayımla, ay ay takvim; karta dokununca ilgili yere gider.
   * 👁️ Önizle: logoyu o doodle'la gösterir (ui.ddPrev, bu oturumda) */
  const DD_CSS = `<style>
    .dd-logo { display: inline-flex; font: 800 clamp(34px, 10vw, 60px)/1 'Product Sans', system-ui, sans-serif; letter-spacing: -1px; }
    .dd-logo i { font-style: normal; } .dd-logo i:nth-child(1) { color: #4285f4; } .dd-logo i:nth-child(2) { color: #ea4335; } .dd-logo i:nth-child(3) { color: #fbbc05; }
    .dd-logo i:nth-child(4) { color: #4285f4; } .dd-logo i:nth-child(5) { color: #34a853; } .dd-logo i:nth-child(6) { color: #ea4335; }
    .dd-logo i.e { font-size: .82em; margin: 0 1px; animation: ddBob 2.4s ease-in-out infinite; } .dd-logo i.e + i.e { animation-delay: .3s; }
    @keyframes ddBob { 50% { transform: translateY(-6px) rotate(-6deg); } } @media (prefers-reduced-motion: reduce) { .dd-logo i.e { animation: none; } }
    .dd-logo.sm { font-size: 22px; letter-spacing: 0; }
    .dd-hero { text-align: center; padding: 22px 12px 18px; border-radius: 18px; background: var(--card); border: 1px solid var(--line); margin-top: 12px; }
    .dd-hero p { margin: 10px 0 12px; font-size: 15px; } .dd-hero small { display: block; color: var(--muted); margin-top: 6px; }
    .dd-next { display: flex; align-items: center; gap: 12px; margin-top: 12px; padding: 12px 14px; border-radius: 14px; background: var(--card); border: 1px dashed var(--line); }
    .dd-next b { display: block; } .dd-next small { color: var(--muted); } .dd-next .dd-cd { margin-left: auto; text-align: center; font: 900 22px/1 system-ui, sans-serif; } .dd-cd small { display: block; font: 600 10.5px/1.4 system-ui; }
    .dd-months { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 12px; margin-top: 8px; }
    .dd-mon { padding: 10px 12px 12px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); }
    .dd-mon h3 { margin: 0 0 8px; font-size: 13px; text-transform: uppercase; letter-spacing: .8px; color: var(--muted); }
    .dd-card { display: block; padding: 8px 0; border-top: 1px solid var(--line); color: inherit; text-decoration: none; } .dd-card:first-of-type { border-top: 0; }
    .dd-card b { display: block; margin-top: 4px; font-size: 13.5px; } .dd-card small { color: var(--muted); font-size: 12px; }
    .dd-card .dd-st { float: right; font: 800 10.5px/1.8 system-ui; padding: 0 7px; border-radius: 999px; background: var(--line); }
    .dd-card .dd-st.on { background: #34a853; color: #fff; }
    .dd-acts { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 6px; } .dd-empty { color: var(--muted); font-size: 12.5px; }
    ${DS_CSS}
  </style>`;
  function renderDoodle() {
    const now = new Date(), y = now.getFullYear(), md = bbMd(now), cur = bbDoodle(), prev = BB_DOODLES.find(x => x[0] === ui.ddPrev) || null, show = prev || cur;
    const at = (s, yy) => { const [m, d] = s.split('-').map(Number); return new Date(yy, m - 1, d); };
    const fmt = s => at(s, y).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' });
    const range = x => x[0] === x[1] ? fmt(x[0]) : `${fmt(x[0])} – ${fmt(x[1])}`;
    const startIn = x => { let s = at(x[0], y); if (bbMd(s) <= md && !(md >= x[0] && md <= x[1])) s = at(x[0], y + 1); return Math.ceil((s - new Date(y, now.getMonth(), now.getDate())) / 864e5); };
    const live = x => md >= x[0] && md <= x[1];
    const next = BB_DOODLES.filter(x => !live(x)).map(x => [x, startIn(x)]).sort((a, b) => a[1] - b[1])[0];
    const MON = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
    const card = x => `<a class="dd-card" href="${x[4] || '#/booble'}">${bbDdLogo(x, 'sm')}<span class="dd-st${live(x) ? ' on' : ''}">${live(x) ? 'Bugün' : `${startIn(x)} gün sonra`}</span>
        <b>${esc(x[3])}</b><small>${esc(range(x))}</small>
        <span class="dd-acts"><button type="button" class="btn ghost sm" data-ddp="${x[0]}">👁️ Önizle</button></span></a>`;
    view.innerHTML = DD_CSS + wsPage('doodle', 'Doodle<i>Booble</i>', 'doodlebooble.com', '#/booble', `<div class="page-pad narrow">
      <div class="dd-hero">${bbDdLogo(show)}
        <p>${show ? `${prev ? '👁️ Önizleme: ' : '🎨 Bugünün doodle\'ı: '}<b>${esc(show[3])}</b>` : 'Bugün doodle yok, logo sade 🔍'}</p>
        ${show ? `<a class="btn primary sm" href="${show[4] || '#/booble'}">Doodle'a git ›</a>` : '<a class="btn primary sm" href="#/booble">Booble\'da ara ›</a>'}
        ${prev ? '<button type="button" class="btn ghost sm" id="ddReset">↺ Bugüne dön</button>' : ''}
        <small>Özel günlerde Booble logosundaki iki "o" değişir; logoya dokununca o günün sayfasına gidersin. ${BB_DOODLES.length} doodle, ${BB_DOODLES.filter(live).length} tanesi şu an yayında.</small></div>
      ${next ? `<div class="dd-next">${bbDdLogo(next[0], 'sm')}<span><b>Sıradaki: ${esc(next[0][3])}</b><small>${esc(range(next[0]))}</small></span><span class="dd-cd">${next[1]}<small>gün kaldı</small></span></div>` : ''}
      <div class="sec-title">🗓️ Doodle takvimi</div>
      <div class="dd-months">${MON.map((m, i) => { const mm = String(i + 1).padStart(2, '0'), l = BB_DOODLES.filter(x => x[0].slice(0, 2) === mm);
        return `<section class="dd-mon"><h3>${m}</h3>${l.length ? l.map(card).join('') : '<span class="dd-empty">Bu ay doodle yok</span>'}</section>`; }).join('')}</div></div>`);
    view.querySelectorAll('[data-ddp]').forEach(b => b.onclick = e => { e.preventDefault(); e.stopPropagation(); ui.ddPrev = b.dataset.ddp; renderDoodle(); window.scrollTo(0, 0); });
    if ($('#ddReset')) $('#ddReset').onclick = () => { ui.ddPrev = null; renderDoodle(); };
  }
  /* 📗 CarmenSağlık (#/saglik): tamamen eğitim amaçlı cinsel sağlık sitesi (js/data/health.js Stories.HEALTH). Erotik içerik / karakter / reklam yok.
   * #/saglik konular · #/saglik/<konu> · #/saglik/quiz doğru-yanlış · #/saglik/yardim nereye başvurulur.
   * korunma: yöntem tablosu + 🎈 kondom adımlarını sırala (ui.hsCs) · dongu: 🌙 döngü hesaplayıcı (ui.hsLen / ui.hsDay) · quiz cevapları ui.hsQ */
  const HS = () => Stories.HEALTH || { topics: [], methods: [], steps: [], quiz: [], help: [] };
  const HS_CSS = `<style>
    .ws-saglik { --hs: #00897b; }
    .hs-note { margin: 12px 0; padding: 12px 14px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); border-left: 4px solid var(--hs); font-size: 13.5px; }
    .hs-note b { display: block; margin-bottom: 4px; }
    .hs-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 10px; margin-top: 8px; }
    .hs-card { display: block; padding: 14px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); color: inherit; text-decoration: none; }
    .hs-card span { font-size: 26px; } .hs-card b { display: block; margin: 6px 0 4px; } .hs-card small { color: var(--muted); font-size: 12.5px; }
    .hs-card:hover { border-color: var(--hs); }
    .hs-top h2 { margin: 12px 0 4px; } .hs-top p { margin: 0 0 8px; color: var(--muted); }
    .hs-part { margin: 14px 0; padding: 12px 14px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); }
    .hs-part h3 { margin: 0 0 8px; font-size: 15px; color: var(--hs); } .hs-part p { margin: 6px 0; line-height: 1.55; } .hs-part ul { margin: 6px 0; padding-left: 20px; } .hs-part li { margin: 5px 0; line-height: 1.5; }
    .hs-tbl { width: 100%; border-collapse: collapse; font-size: 13px; } .hs-tbl th, .hs-tbl td { padding: 7px 6px; border-top: 1px solid var(--line); text-align: left; vertical-align: top; }
    .hs-tbl th { font-size: 11.5px; color: var(--muted); border-top: 0; } .hs-tbl td small { display: block; color: var(--muted); font-size: 11.5px; }
    .hs-scroll { overflow-x: auto; }
    .hs-steps { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
    .hs-steps button, .hs-qa button { font: inherit; font-size: 13px; text-align: left; padding: 8px 12px; border-radius: 12px; border: 1px solid var(--line); background: var(--bg, transparent); color: inherit; cursor: pointer; }
    .hs-steps button.bad { animation: hsBad .35s; border-color: #e53935; } @keyframes hsBad { 25% { transform: translateX(-4px); } 75% { transform: translateX(4px); } }
    .hs-ok { margin: 8px 0 0; padding-left: 22px; } .hs-ok li { color: var(--hs); }
    .hs-q { margin: 10px 0; padding: 12px 14px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); }
    .hs-q > b { display: block; margin-bottom: 8px; } .hs-qa { display: flex; gap: 8px; } .hs-qa button.on { border-color: var(--hs); }
    .hs-q p { margin: 8px 0 0; font-size: 13.5px; } .hs-q.ok { border-color: #43a047; } .hs-q.no { border-color: #e53935; }
    .hs-cyc { display: grid; grid-template-columns: repeat(auto-fill, minmax(26px, 1fr)); gap: 3px; margin: 10px 0; }
    .hs-cyc i { font-style: normal; font-size: 11px; text-align: center; padding: 5px 0; border-radius: 6px; background: var(--line); }
    .hs-cyc i.m { background: #e57373; color: #fff; } .hs-cyc i.f { background: #81c784; color: #111; } .hs-cyc i.o { background: #2e7d32; color: #fff; } .hs-cyc i.now { outline: 2px solid var(--hs); outline-offset: 1px; }
    .hs-leg { display: flex; flex-wrap: wrap; gap: 10px; font-size: 12px; color: var(--muted); }
    .hs-row { display: flex; align-items: center; gap: 10px; margin: 6px 0; font-size: 13.5px; } .hs-row input { flex: 1; }
    .hs-help { display: flex; gap: 12px; align-items: flex-start; padding: 10px 0; border-top: 1px solid var(--line); } .hs-help:first-of-type { border-top: 0; }
    .hs-help span { font-size: 24px; } .hs-help small { display: block; color: var(--muted); }
    .hs-pn { display: flex; justify-content: space-between; gap: 8px; margin: 14px 0; }
    .hs-foot { margin: 18px 0 8px; font-size: 12px; color: var(--muted); text-align: center; }
  </style>`;
  function hsCycOut() {
    const len = ui.hsLen || 28, day = Math.min(ui.hsDay || 1, len), ov = len - 14;
    const kind = d => d <= 5 ? 'm' : d === ov ? 'o' : d >= ov - 5 && d < ov ? 'f' : '';
    const ph = day <= 5 ? 'Adet dönemi' : day < ov - 5 ? 'Foliküler evre' : day < ov ? 'Verimli dönem' : day === ov ? 'Tahmini yumurtlama günü' : 'Luteal evre';
    return `<div class="hs-cyc">${Array.from({ length: len }, (_, i) => `<i class="${kind(i + 1)}${i + 1 === day ? ' now' : ''}">${i + 1}</i>`).join('')}</div><p><b>${ph}</b></p>`;
  }
  function hsCycle() {
    const len = ui.hsLen || 28, day = Math.min(ui.hsDay || 1, len);
    return `<div class="hs-part"><h3>🧮 Döngü hesaplayıcı</h3>
      <label class="hs-row">Döngü uzunluğu <input type="range" min="21" max="35" value="${len}" data-hsl> <b id="hsLenV">${len}</b></label>
      <label class="hs-row">Bugün döngünün <input type="range" min="1" max="${len}" value="${day}" data-hsd> <b id="hsDayV">${day}</b></label>
      <div id="hsCyc">${hsCycOut()}</div>
      <div class="hs-leg"><span>🟥 Adet</span><span>🟩 Verimli</span><span>🌿 Yumurtlama</span></div>
      <p>Bu bir tahmindir. Döngüler aydan aya değişebilir; bu hesaplayıcı korunma yöntemi olarak kullanılamaz.</p></div>`;
  }
  function hsSteps() {
    const st = HS().steps, n = ui.hsCs || 0;
    if (!ui.hsCsOrd || ui.hsCsOrd.length !== st.length) ui.hsCsOrd = sample(st.map((_, i) => i), st.length);
    return `<div class="hs-part" id="hsSt"><h3>🎈 Kondom nasıl takılır? Adımları sırala</h3>
      <p>${n >= st.length ? '✅ Tamamdır! Bütün adımları doğru sıraladın.' : 'Sıradaki adımı seç.'}</p>
      ${n ? `<ol class="hs-ok">${st.slice(0, n).map(s => `<li>${esc(s)}</li>`).join('')}</ol>` : ''}
      <div class="hs-steps">${ui.hsCsOrd.filter(i => i >= n).map(i => `<button type="button" data-hcs="${i}">${esc(st[i])}</button>`).join('')}</div>
      ${n ? '<button type="button" class="btn ghost sm" data-hcs="r">↺ Baştan</button>' : ''}</div>`;
  }
  function renderHealth(id) {
    const H = HS(), tp = H.topics.find(t => t.id === id), q = ui.hsQ || (ui.hsQ = {});
    const part = p => `<div class="hs-part"><h3>${esc(p.h)}</h3>${(p.p || []).map(x => `<p>${esc(x)}</p>`).join('')}${p.li ? `<ul>${p.li.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</div>`;
    const meth = () => `<div class="hs-part"><h3>📊 Yöntemleri karşılaştır</h3><div class="hs-scroll"><table class="hs-tbl"><tr><th>Yöntem</th><th>Doğru kullanım</th><th>Tipik kullanım</th><th>Enfeksiyon</th></tr>
      ${H.methods.map(m => `<tr><td>${m[0]} ${esc(m[1])}<small>${esc(m[5])}</small></td><td>${esc(m[2])}</td><td>${esc(m[3])}</td><td>${m[4] ? '✅ Korur' : '❌ Korumaz'}</td></tr>`).join('')}</table></div></div>`;
    let body;
    if (tp) {
      const i = H.topics.indexOf(tp), pv = H.topics[i - 1], nx = H.topics[i + 1];
      const parts = tp.parts.map(part);
      if (tp.id === 'korunma') { parts.splice(1, 0, meth()); parts.push(hsSteps()); }
      if (tp.id === 'dongu') parts.splice(2, 0, hsCycle());
      body = `<div class="hs-top"><a href="#/saglik">‹ Konular</a><h2>${tp.ic} ${esc(tp.t)}</h2><p>${esc(tp.sum)}</p></div>${parts.join('')}
        <div class="hs-pn">${pv ? `<a class="btn ghost sm" href="#/saglik/${pv.id}">‹ ${pv.ic} ${esc(pv.t)}</a>` : '<span></span>'}${nx ? `<a class="btn ghost sm" href="#/saglik/${nx.id}">${nx.ic} ${esc(nx.t)} ›</a>` : '<a class="btn ghost sm" href="#/saglik/quiz">❓ Bilgi testi ›</a>'}</div>`;
    } else if (id === 'quiz') {
      const done = Object.keys(q).length, ok = H.quiz.filter((x, i) => q[i] === x[1]).length;
      body = `<div class="hs-top"><a href="#/saglik">‹ Konular</a><h2>❓ Doğru mu, yanlış mı?</h2><p>Yaygın inanışları test et. ${done ? `Puanın: ${ok} / ${done}` : ''}</p></div>
        ${H.quiz.map((x, i) => { const a = q[i]; return `<div class="hs-q${a == null ? '' : a === x[1] ? ' ok' : ' no'}"><b>${esc(x[0])}</b>
          <div class="hs-qa"><button type="button" data-hq="${i}" data-ha="1" class="${a === true ? 'on' : ''}">✅ Bu doğru</button><button type="button" data-hq="${i}" data-ha="0" class="${a === false ? 'on' : ''}">❌ Bu yanlış</button></div>
          ${a == null ? '' : `<p>${a === x[1] ? '👏 Bildin.' : '🤔 Tam olarak değil.'} ${x[1] ? 'Cevap: Doğru.' : 'Cevap: Yanlış.'} ${esc(x[2])}</p>`}</div>`; }).join('')}
        ${done ? '<button type="button" class="btn ghost sm" data-hq="r">↺ Testi sıfırla</button>' : ''}`;
    } else if (id === 'yardim') {
      body = `<div class="hs-top"><a href="#/saglik">‹ Konular</a><h2>📞 Nereye başvurulur?</h2><p>Sorunun ne olursa olsun, yardım almak için utanmana gerek yok.</p></div>
        <div class="hs-part">${H.help.map(h => `<div class="hs-help"><span>${h[0]}</span><div><b>${esc(h[1])}</b><small>${esc(h[2])}</small></div></div>`).join('')}</div>`;
    } else {
      body = `<div class="hs-top"><h2>📗 Cinsel sağlık rehberi</h2><p>Doğru bilgi, güvenli ve keyifli bir cinsel yaşamın temelidir.</p></div>
        <div class="hs-note"><b>🎓 Bu site eğitim amaçlıdır</b>Buradaki bilgiler geneldir ve tıbbi tavsiye yerine geçmez. Bir sorunun ya da şüphen varsa bir sağlık profesyoneline danış.</div>
        <div class="sec-title">📚 Konular</div>
        <div class="hs-grid">${H.topics.map(t => `<a class="hs-card" href="#/saglik/${t.id}"><span>${t.ic}</span><b>${esc(t.t)}</b><small>${esc(t.sum)}</small></a>`).join('')}
          <a class="hs-card" href="#/saglik/quiz"><span>❓</span><b>Doğru mu, yanlış mı?</b><small>${H.quiz.length} soruluk kısa bilgi testi.</small></a>
          <a class="hs-card" href="#/saglik/yardim"><span>📞</span><b>Nereye başvurulur?</b><small>Doktorlar, eczane ve destek hatları.</small></a></div>`;
    }
    view.innerHTML = HS_CSS + `<div class="ws-site ws-saglik">${appBar('ws', 'Carmen<i>Sağlık</i>', 'carmensaglik.org', '#/booble')}<div class="page-pad narrow">${body}
      <p class="hs-foot">© CarmenSağlık · Genel eğitim içeriğidir, tıbbi tavsiye yerine geçmez.</p></div></div>`;
    view.onclick = e => {
      const s = e.target.closest('[data-hcs]'), a = e.target.closest('[data-hq]');
      if (s) {
        if (s.dataset.hcs === 'r') { ui.hsCs = 0; ui.hsCsOrd = null; }
        else if (+s.dataset.hcs === (ui.hsCs || 0)) ui.hsCs = (ui.hsCs || 0) + 1;
        else { s.classList.remove('bad'); void s.offsetWidth; s.classList.add('bad'); return; }
        $('#hsSt').outerHTML = hsSteps();
      } else if (a) {
        if (a.dataset.hq === 'r') ui.hsQ = {}; else q[a.dataset.hq] = a.dataset.ha === '1';
        const y = window.scrollY; renderHealth(id); window.scrollTo(0, y);
      }
    };
    view.oninput = e => {
      const l = e.target.closest('[data-hsl]'), d = e.target.closest('[data-hsd]');
      if (!l && !d) return;
      if (l) ui.hsLen = +l.value; else ui.hsDay = +d.value;
      const dd = $('[data-hsd]'), len = ui.hsLen || 28;
      if (dd) { dd.max = len; if (+dd.value > len) dd.value = len; ui.hsDay = +dd.value; }
      $('#hsLenV').textContent = len; $('#hsDayV').textContent = ui.hsDay || 1;
      $('#hsCyc').innerHTML = hsCycOut();
    };
  }
  /* 🤝 CarmenDeal (#/deal): anlaşma maddeleri + değer sistemi anlatımı (js/data/deal.js Stories.DEAL). Yalnız rehber, sohbete bağlı değil.
   * #/deal maddeler · #/deal/<madde> seçenekler · #/deal/deger değer sistemi · #/deal/ornek örnek anlaşmalar · #/deal/sec seçim ekranı */
  const DEAL = () => Stories.DEAL || { terms: [], tiers: [], condom: [], up: [], down: [], give: [], rules: [], deals: [] };
  const DEAL_CSS = `<style>
    .ws-deal { --dc: #b45309; }
    .deal-top h2 { margin: 12px 0 4px; } .deal-top p { margin: 0 0 8px; color: var(--muted); line-height: 1.5; }
    .deal-box { margin: 12px 0; padding: 12px 14px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); }
    .deal-box h3 { margin: 0 0 6px; font-size: 15px; } .deal-box p { margin: 6px 0; line-height: 1.55; font-size: 14px; }
    .deal-box.hi { border: 2px solid var(--dc); }
    .deal-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 10px; margin-top: 8px; }
    .deal-card { display: block; padding: 14px; border-radius: 14px; background: var(--card); border: 1px solid var(--line); color: inherit; text-decoration: none; }
    .deal-card:hover { border-color: var(--dc); } .deal-card.hi { border: 2px solid var(--dc); }
    .deal-card > div { display: flex; justify-content: space-between; align-items: center; } .deal-card > div > span { font-size: 26px; }
    .deal-card > b { display: block; margin: 6px 0 4px; } .deal-card small { color: var(--muted); font-size: 12.5px; }
    .deal-v { flex: none; font-style: normal; font-weight: 700; font-size: 12.5px; white-space: nowrap; padding: 3px 9px; border-radius: 999px; background: var(--dc); color: #fff; }
    .deal-v.z { background: var(--line); color: inherit; } .deal-v.dn { background: #2e7d32; } .deal-v.up { background: #c62828; }
    .deal-row { display: flex; gap: 12px; align-items: center; padding: 10px 0; border-top: 1px solid var(--line); } .deal-row:first-of-type { border-top: 0; }
    .deal-row > span { font-size: 22px; } .deal-row > div { flex: 1; min-width: 0; } .deal-row b { display: block; font-size: 14px; } .deal-row small { display: block; color: var(--muted); font-size: 12.5px; line-height: 1.45; }
    .deal-row.sum { border-top: 2px solid var(--dc); }
    .deal-sel { width: 100%; padding: 11px 12px; border-radius: 12px; border: 1px solid var(--line); background: var(--card); color: inherit; font: inherit; }
    .deal-who { display: flex; gap: 12px; align-items: center; } .deal-who > div:last-child { flex: 1; min-width: 0; }
    .deal-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; } .deal-tags > span { padding: 3px 9px; border-radius: 999px; border: 1px solid var(--line); font-size: 12.5px; }
    .deal-ops { display: flex; flex-wrap: wrap; gap: 8px; } .deal-ops button { padding: 8px 12px; border-radius: 12px; border: 1px solid var(--line); background: transparent; color: inherit; font: inherit; font-size: 13.5px; cursor: pointer; }
    .deal-ops button.on { background: var(--dc); border-color: var(--dc); color: #fff; } .deal-ops em { font-style: normal; font-weight: 700; margin-left: 6px; opacity: .85; }
    .deal-ops button.no { border-color: #e53935; color: #e53935; } .deal-ops button.no.on { background: #c62828; border-color: #c62828; color: #fff; } .deal-tags > span.no { border-color: #e53935; color: #e53935; }
    .deal-ov, .deal-row small.deal-ov { color: #e53935; font-weight: 600; } .deal-tot.over { border-color: #e53935; }
    .deal-say { display: flex; gap: 8px; align-items: center; } .deal-say > div:last-child { padding: 8px 12px; border-radius: 4px 14px 14px 14px; border: 1px solid var(--line); font-size: 14px; line-height: 1.4; }
    .deal-bar { height: 6px; margin-top: 10px; border-radius: 99px; background: var(--line); overflow: hidden; } .deal-bar i { display: block; height: 100%; background: var(--dc); transition: width .25s; } .deal-tot.over .deal-bar i { background: #c62828; }
    .deal-tot { position: sticky; bottom: 84px; z-index: 5; box-shadow: 0 4px 18px rgba(0,0,0,.25); } .deal-tot .deal-v { font-size: 17px; padding: 5px 14px; }
    .deal-pn { display: flex; justify-content: space-between; gap: 8px; margin: 14px 0; }
  </style>`;
  /* #/deal/sec: karakter seç (durumu kendi değerlerinden okunur) + maddelerden seviye seç, 💎 toplam canlı.
   * dealNo sevmediği seviyeler (kırmızı) · dealLimit 💎 sınırı · dealSay baloncuk tepkisi (veri: Stories.DEAL no / limit / mood / say / sayT). Kayıt yok, seçim ui.deal'de */
  const dealMods = (c, p) => {
    const D = DEAL(), f = c.fields || {}, raw = p.vajinal >= 1 || p.bitis === 4, zp = allParams().find(x => x.who === 'me' && lowTag(x.label) === 'zevk');
    const up = n => { const x = D.up.find(y => y[1] === n); return x && [x[0], n, x[2]]; }, dn = n => { const x = D.down.find(y => y[1] === n); return x && [x[0], n, -x[2]]; };
    return [persOf({ traits: c.traits || [] }).includes('Utangaç') && up('Utangaç kişilik'), isWed(c) && up('Sevgilisi ya da kocası var'),
      raw && !f.hamile && cyclePhase(c) === 'riskli' && up('Doğurgan günler'), zp && paramVal(S().user, zp) >= 60 && dn('Yüksek Zevk'), raw && f.hamile && dn('Zaten hamile olması')].filter(Boolean);
  };
  const dealNo = c => {   // sevmediği / kapattığı olaylar → 'madde:seviye' kümesi
    const N = DEAL().no || {}, tx = feelEvents([...(c.dislikes || []), ...(c.denies || [])]).flatMap(e => [e.title, (catOfEv(e) || {}).label]).filter(Boolean).map(x => String(x).replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ''));
    return new Set(Object.keys(N).flatMap(k => N[k].map((re, i) => re && tx.some(x => re.test(x)) ? k + ':' + i : '').filter(Boolean)));
  };
  const dealLimit = c => {
    const L = DEAL().limit, a = c3Arc(c), ps = persOf({ traits: c.traits || [] }).reduce((n, x) => n + (L.pers[x] || 0), 0);
    const parts = [['💎', 'Başlangıç', L.base], ['🤝', 'Güven', Math.round(relV(c, 'güven') / 10)], ['❤️', 'Aşk', Math.round(relV(c, 'aşk') / 10)], [a.ic, a.n, a.i], ['🎭', 'Kişilik', Math.max(-4, Math.min(4, ps))], ['💔', 'Kırgın', a.kriz ? L.sad : 0]].filter(x => x[2]);
    return { n: Math.max(L.min, parts.reduce((n, x) => n + x[2], 0)), parts };
  };
  const dealSay = (c, k, id) => {
    const D = DEAL(), m = persOf({ traits: c.traits || [] }).map(x => Object.keys(D.mood).find(g => D.mood[g].includes(x))).find(Boolean) || 'def', old = (ui.deal.say || [])[0], l = D.say[m][k], f = l.filter(x => x !== old);
    ui.deal.say = [pickOne(f.length ? f : l), (k === 'ok' || k === 'hard') && D.sayT[id] || ''];
  };
  function dealPick(top, box, row, val, mod) {
    const D = DEAL(), cs = chars().filter(c => !c.husb && c.gender !== '♂'), st = ui.deal || (ui.deal = { c: '', p: {} }), c = cs.find(x => x.id === st.c);
    const head = top('🤝 Seçim ekranı', 'Karakteri seç, sonra maddeleri işaretle.', true)
      + box('👩 Karakter', cs.length ? `<select class="deal-sel" id="dealC"><option value="">Karakter seç</option>${cs.map(x => `<option value="${esc(x.id)}"${x === c ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</select>` : '<p>Henüz karakterin yok.</p>');
    if (!c) return head;
    const f = c.fields || {}, zp = allParams().find(x => x.who === 'me' && lowTag(x.label) === 'zevk'), milk = milkPct(c), tag = (ic, t, v) => `<span>${ic} <span>${esc(t)}</span>${v == null ? '' : ` <b>${v}</b>`}</span>`;
    const no = dealNo(c), lim = dealLimit(c), sg = n => (n > 0 ? '+' : '−') + Math.abs(n);
    const evs = (ids, cl) => feelEvents(ids).slice(0, 6).map(e => `<span${cl ? ` class="${cl}"` : ''}>${esc(e.title)}</span>`).join('') || '<span>Belirtilmemiş</span>';
    const state = `<div class="deal-who">${avatar(c, 64)}<div><b>${esc(c.name)}</b><div class="deal-tags">${tag('🤝', 'Güven', relV(c, 'güven'))}${tag('❤️', 'Aşk', relV(c, 'aşk'))}${zp ? tag('🥴', 'Zevk', paramVal(S().user, zp)) : ''}${tag('🥛', 'Süt', milk)}</div></div></div>
      <div class="deal-tags">${persOf({ traits: c.traits || [] }).map(t => tag('🎭', t)).join('')}${isWed(c) ? tag('💍', 'Evli') : ''}${f.hamile ? tag('🤰', 'Hamile') : cyclePhase(c) === 'riskli' ? tag('🌸', 'Doğurgan günler') : tag('🗓️', 'Doğurgan günlerinde değil')}</div>
      <p><b>Sevdikleri</b></p><div class="deal-tags">${evs(c.likes)}</div><p><b>Sevmedikleri</b></p><div class="deal-tags">${evs([...new Set([...(c.dislikes || []), ...(c.denies || [])])], 'no')}</div>`;
    const limit = row('', 'Bu gece için sınırı', '', val(lim.n)) + `<div class="deal-tags">${lim.parts.map(x => tag(x[0], x[1], x[1] === 'Başlangıç' ? x[2] : sg(x[2]))).join('')}</div>`;
    const terms = D.terms.filter(t => t.id !== 'sut' || milk >= 8);
    const btn = (t, i, n, v) => `<button type="button" data-dt="${t.id}" data-dl="${i}" class="${(st.p[t.id] == null ? -1 : st.p[t.id]) === i ? 'on' : ''}${no.has(t.id + ':' + i) ? ' no' : ''}"><span>${esc(n)}</span>${v == null ? '' : `<em>💎 ${v}</em>`}</button>`;
    const calc = () => { const ms = Object.keys(st.p).length ? dealMods(c, st.p) : []; return { ms, n: Math.max(0, ms.reduce((a, m) => a + m[2], terms.reduce((a, t) => a + (st.p[t.id] == null ? 0 : t.lv[st.p[t.id]][1]), 0))) }; };
    const total = () => {
      const { ms, n } = calc(), ov = n - lim.n;
      return `<div class="deal-say">${avatar(c, 36)}<div>${st.say.filter(Boolean).map(x => `<span>${esc(x)}</span>`).join(' ')}</div></div>`
        + (ms.length ? `<div class="deal-tags">${ms.map(m => tag(m[0], m[1], sg(m[2]))).join('')}</div>` : '')
        + `<div class="deal-bar"><i style="width:${Math.min(100, Math.round(n / lim.n * 100))}%"></i></div><div class="deal-row"><div><b>Toplam</b>${ov > 0 ? `<small class="deal-ov">⚠️ <span>Limit aşıldı</span> · +${ov} 💎</small>` : ''}</div><em class="deal-v${ov > 0 ? ' up' : ''}">💎 ${n} / ${lim.n}</em></div>`;
    };
    if (!st.say) dealSay(c, 'hi');
    view.onclick = e => {
      const b = e.target.closest('[data-dt]'); if (!b) return;
      const k = b.dataset.dt, i = +b.dataset.dl, was = calc().n;
      if (i === (st.p[k] == null ? -1 : st.p[k])) return;
      if (i < 0) delete st.p[k]; else st.p[k] = i;
      b.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
      const n = calc().n, ov = n > lim.n;
      dealSay(c, i >= 0 && no.has(k + ':' + i) ? 'no' : i < 0 && !ov ? 'off' : ov ? 'over' : D.terms.find(t => t.id === k).lv[i][1] >= 7 ? 'hard' : n >= lim.n * .8 ? 'near' : 'ok', k);
      if (ov && was <= lim.n) notify('Elmas limiti aşıldı, bir maddeyi azalt ya da çıkar', '⚠️');
      const el = $('#dealTot'); el.innerHTML = total(); el.classList.toggle('over', ov);
    };
    return head + box('📊 Durumu', state) + box('💎 Elmas limiti', limit)
      + (no.size ? '<p class="deal-ov">🚫 <span>Kırmızı seçenekler onun sevmedikleri.</span></p>' : '')
      + terms.map(t => box(`${t.ic} ${esc(t.t)}`, `<div class="deal-ops">${btn(t, -1, 'Yok')}${t.lv.map((l, i) => btn(t, i, l[0], l[1])).join('')}</div>`)).join('')
      + `<div class="deal-box hi deal-tot${calc().n > lim.n ? ' over' : ''}" id="dealTot">${total()}</div>`;
  }
  function renderDeal(id) {
    const D = DEAL(), tp = D.terms.find(t => t.id === id);
    const val = n => `<em class="deal-v${n ? '' : ' z'}">💎 ${n}</em>`, mod = n => `<em class="deal-v ${n > 0 ? 'up' : 'dn'}">${n > 0 ? '+' : '−'}${Math.abs(n)} 💎</em>`;
    const row = (ic, t, s, v, cls) => `<div class="deal-row${cls ? ' ' + cls : ''}">${ic ? `<span>${ic}</span>` : ''}<div><b>${esc(t)}</b>${s ? `<small>${esc(s)}</small>` : ''}</div>${v || ''}</div>`;
    const box = (t, inner, cls) => `<div class="deal-box${cls ? ' ' + cls : ''}"><h3>${t}</h3>${inner}</div>`;
    const top = (t, s, back) => `<div class="deal-top">${back ? '<a href="#/deal">‹ Maddeler</a>' : ''}<h2>${t}</h2><p>${esc(s)}</p></div>`;
    let body;
    if (tp) {
      const i = D.terms.indexOf(tp), pv = D.terms[i - 1], nx = D.terms[i + 1];
      body = top(`${tp.ic} ${esc(tp.t)}`, tp.sum, true)
        + box('📋 Seçenekler ve değerleri', row('', 'Yok', 'Konuşulmayan her madde kapalıdır.', val(0)) + tp.lv.map(l => row('', l[0], l[2], val(l[1]))).join(''))
        + box('💭 O ne düşünür?', `<p>${esc(tp.her)}</p>`) + box('💡 İpucu', `<p>${esc(tp.tip)}</p>`)
        + `<div class="deal-pn">${pv ? `<a class="btn ghost sm" href="#/deal/${pv.id}">‹ ${pv.ic} ${esc(pv.t)}</a>` : '<span></span>'}${nx ? `<a class="btn ghost sm" href="#/deal/${nx.id}">${nx.ic} ${esc(nx.t)} ›</a>` : '<a class="btn ghost sm" href="#/deal/deger">💎 Değer sistemi ›</a>'}</div>`;
    } else if (id === 'deger') {
      const best = D.terms.flatMap(t => t.lv.map(l => [t, l])).sort((a, b) => b[1][1] - a[1][1]).slice(0, 5);
      body = top('💎 Değer sistemi', 'Değer, bir iznin onun için ne kadar büyük olduğunu gösterir. Sayı yükseldikçe daha çok güven ve karşılık ister.', true)
        + box('📊 Değer basamakları', D.tiers.map(t => row('', t[1], t[2], `<em class="deal-v">💎 ${t[0]}</em>`)).join(''))
        + box('👑 Neden en değerlisi vajinal kondomsuz?', '<p>Hamilelik ihtimalini asıl açan izin budur. Bu izin hem bedenini hem geleceğini sana emanet etmesi demektir, bu yüzden hiçbir madde onun üstünde değildir.</p>', 'hi')
        + box('🏆 En değerli maddeler', best.map(([t, l]) => row(t.ic, l[0], l[2], val(l[1]))).join(''))
        + box('🛡️ Kondom tavrı', '<p>Her karakterin kondoma bakışı farklıdır:</p>' + D.condom.map(x => row(x[0], x[1], x[2])).join(''))
        + box('📈 Değeri yükselten şeyler', D.up.map(x => row(x[0], x[1], x[3], mod(x[2]))).join(''))
        + box('📉 Değeri düşüren şeyler', D.down.map(x => row(x[0], x[1], x[3], mod(-x[2]))).join(''))
        + box('🎁 Senin sunabileceklerin', D.give.map(x => row(x[0], x[1], x[3], mod(-x[2]))).join(''))
        + box('📜 Altın kurallar', D.rules.map(x => row(x[0], x[1], x[2])).join(''))
        + '<div class="deal-pn"><span></span><a class="btn ghost sm" href="#/deal/ornek">🤝 Örnek anlaşmalar ›</a></div>';
    } else if (id === 'sec') {
      body = dealPick(top, box, row, val, mod);
      view.onchange = e => { if (e.target.id === 'dealC') { ui.deal = { c: e.target.value, p: {} }; renderDeal('sec'); } };
    } else if (id === 'ornek') {
      body = top('🤝 Örnek anlaşmalar', 'Değerler toplanır, durum ve karşılıklar eklenip çıkarılır.', true) + D.deals.map(d => {
        const p = d.pick.map(([k, n]) => { const t = D.terms.find(x => x.id === k); return [t.ic, t.lv[n]]; });
        const sum = p.reduce((a, x) => a + x[1][1], 0), tot = d.mod.reduce((a, x) => a + x[1], sum);
        return box(`${d.ic} ${esc(d.t)}`, `<p>${esc(d.sum)}</p>` + p.map(x => row(x[0], x[1][0], '', val(x[1][1]))).join('') + row('', 'Maddelerin toplamı', '', val(sum), 'sum')
          + d.mod.map(x => row('', x[0], '', mod(x[1]))).join('') + row('', 'Anlaşmanın değeri', '', val(tot), 'sum'));
      }).join('');
    } else {
      body = top('🤝 Önce anlaş, sonra yakınlaş', 'Kadınla bir şey yaşamadan önce neye izin verdiğini konuşursunuz. Her izin bir maddedir, her maddenin bir değeri vardır.')
        + box('📖 Bu site bir rehberdir', '<p>Maddeleri ve değerlerini anlatır. Sohbette henüz pazarlık yapılmaz.</p>')
        + '<a class="btn" href="#/deal/sec">🤝 Seçim ekranını aç</a>'
        + `<div class="sec-title">📋 Anlaşma maddeleri</div><div class="deal-grid">${D.terms.map(t => { const v = t.lv.map(l => l[1]);
          return `<a class="deal-card${t.id === 'vajinal' ? ' hi' : ''}" href="#/deal/${t.id}"><div><span>${t.ic}</span><em class="deal-v">💎 ${Math.min(...v)} - ${Math.max(...v)}</em></div><b>${esc(t.t)}</b><small>${esc(t.sum)}</small></a>`; }).join('')}</div>
        <div class="deal-pn"><a class="btn ghost sm" href="#/deal/deger">💎 Değer sistemi ›</a><a class="btn ghost sm" href="#/deal/ornek">🤝 Örnek anlaşmalar ›</a></div>`;
    }
    view.innerHTML = DEAL_CSS + wsPage('deal', 'Carmen<i>Deal</i>', 'carmendeal.com', '#/booble', `<div class="page-pad narrow">${body}</div>`);
  }
