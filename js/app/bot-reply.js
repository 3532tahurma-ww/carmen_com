  function copyText(text) {
    if (!navigator.clipboard) { notify('Kopyalanamadı', '📋'); return; }
    navigator.clipboard.writeText(text).then(() => notify('Kopyalandı', '📋'), () => notify('Kopyalanamadı', '📋'));
  }

  // Aramada eşleşen kısımları <mark> ile işaretler (q küçük harfle gelir)
  function highlight(text, q) {
    if (!q) return esc(text);
    const low = text.toLocaleLowerCase('tr');
    let out = '', i = 0, j;
    while ((j = low.indexOf(q, i)) !== -1) {
      out += esc(text.slice(i, j)) + '<mark>' + esc(text.slice(j, j + q.length)) + '</mark>';
      i = j + q.length;
    }
    return out + esc(text.slice(i));
  }

  // 📈 / 📉 sonuçla değişen parametreler: rozetler
  // 🔁 bot cevaplarında tekrarı önleme: kural başına son seçilen cevaplar (bu tarayıcıda). botRecent(id) → o kuralın listesi, botRecent() → kaydet
  const BOT_RECENT_KEY = 'amor-stories:bot-recent';
  let botRecentMap = null;
  function botRecent(id) {
    if (!botRecentMap) { try { botRecentMap = JSON.parse(localStorage.getItem(BOT_RECENT_KEY) || '{}'); } catch (e) { botRecentMap = {}; } }
    if (id) return botRecentMap[id] || (botRecentMap[id] = []);
    try { localStorage.setItem(BOT_RECENT_KEY, JSON.stringify(botRecentMap)); } catch (e) { /* dolu */ }
    return null;
  }
  // 💬 hitap: {sen} karakterin ❤️ Aşk'ına göre: < 30 adın · 30–69 adın / canım / tatlım · 70+ aşkım / bebeğim / canım (Soğuk ve Resmi konuşur hep adınla)
  function hitapOf(ch) {
    // 🧠 karakter adını öğrendiyse (hafıza) onu kullanır
    const name = ((ch || {}).memory || {}).ad || userName(), has = t => ((ch || {}).traits || []).includes(t);
    if (has('Soğuk') || has('Resmi konuşur')) return name;
    // 🏷️ taktığı lakap (🌱 c.life.lakap)
    const lk = ((ch || {}).lf || {}).lakap;
    if (lk && Math.random() < .35) return lk;
    const p = allParams().find(x => x.who !== 'me' && String(x.label).toLocaleLowerCase('tr') === 'aşk'), ask = p && ch ? paramVal(ch, p) : 0;
    return ask >= 70 ? pickOne(['aşkım', 'bebeğim', 'canım', 'aşkım', 'hayatım', 'sevgilim']) : ask >= 30 ? pickOne([name, 'canım', 'tatlım']) : name;
  }
  /* ❔ karakterin soruları ("=sor" + konu) ve cevabın: "evet / hayır" gelince "=cevap" + konu + evet|hayir (+ korunma durumu) kuralı,
   * yes / no: o cevapta tetiklenecek olaylar. ok(ctx): bu soru şimdi sorulabilir mi (cat: şu anki pozisyonun kategorisi) */
  // 🔁 yönlendirici (BOT.near): teyit sorusu ({w} = kural adı, yoksa düzeltilen kelime) ve "hayır" cevabı.
  // Bağlam kelimeli kurallar (olay, fantezi, durum, soru-cevap…) yazılan mesajla yarışmaz
  const TEYIT_ASK = ['Bunu mu demek istedin: "{w}"? 😏', 'Doğru mu anladım, "{w}"? 🙈', 'Şunu mu diyorsun: "{w}"? 😳'];
  const TEYIT_NO = ['Ne demek istedin peki? 🙈', 'Hmm… o zaman anlamadım, bir daha yazar mısın? 😅', 'Tamam, başka bir şeydi galiba. Anlatsana 😊'];
  // teyite cevap: yesNo'nun yanında "doğru", "onu dedim", "aynen öyle", "yanlış anladın", "onu demedim"… (önce hayır bakılır: "demek istemedim")
  const TEYIT_YES_RE = /^(evet|evt|he|hı hı|hıhı|aynen|doğru|dogru|tabi|tabii|tabiki|tamam|ok|okey|olur|öyle|oyle|yes|yep|yeah|kesinlikle|elbette|ta kendisi)(?= |$)|doğru anla|dogru anla|onu de|bunu de|öyle de|oyle de|demek iste|onu kastet|bingo/;
  const TEYIT_NO_RE = /^(hayır|hayir|yok|yanlış|yanlis|değil|degil|no|nope|ıh|ıhı|olmaz|alakası yok|alakasi yok)(?= |$)|yanlış anla|yanlis anla|(onu|bunu|öyle|oyle) demedim|demek istemedim|kastetmedim|başka bir şey|baska bir sey/;
  const teyitYn = text => { const t = Stories.Bot.norm(text).trim(); return TEYIT_NO_RE.test(t) ? 'hayir' : TEYIT_YES_RE.test(t) ? 'evet' : yesNo(text); };
  const NEAR_SKIP = /^=(evt|fant|fx\w*|durum|cevap|sor|fsor|memleket|nedencvp|kacamak|yas|gecispoz|evq\w*|grup\w*|kiskanc\w*|digersex|modcum|ydcvp|askcvp)$/;
  const nearSkip = r => /^r_(why|ans)_/.test(r.id) || (r.when || []).some(t => String(t).split('|').some(a => NEAR_SKIP.test(a.trim())));
  const LS_ASK_CATS = ['lesbian foreplay', 'lesbian sex'];
  const BOT_ASK = {
    sert: { ok: c => ['forward', 'backward'].includes(c.cat), yes: ['Rough', 'Passionate'], no: ['Gentle'] },
    devam: { ok: c => c.cat === 'foreplay', yes: ['Missionary', 'Cowgirl', 'Spooning'], no: ['Kissing', 'Front Hugging'] },
    agiz: { ok: c => ['outercourse', 'foreplay'].includes(c.cat), yes: ['Blowjob', 'Deepthroat'], no: [] },
    arka: { ok: c => c.cat === 'forward', yes: ['Standing Anal', 'Spooning Anal', 'Cowgirl Anal'], no: [] },
    yala: { ok: c => ['foreplay', 'outercourse'].includes(c.cat), yes: ['Cunnilingus'], no: [] },
    icine: { ok: c => c.vaj && c.zevk >= 55, yes: [], no: [] },
    tekrar: { ok: c => c.done, yes: ['Kissing', 'Lap Kissing'], no: ['Front Hugging', 'Back Hugging'] },
    // 💦 boşalmadan sonra yeni pozisyon isteği: "İstersen bu kez arkama gir 😈" (anal sevmiyorsa sorulmaz) · "Bir dahakine nasıl istersin?"
    arkaistek: { ok: c => c.done, yes: ['Standing Anal', 'Spooning Anal', 'Cowgirl Anal', 'Rough Anal'], no: ['Back Hugging', 'Front Hugging'] },
    pozistek: { ok: c => c.done, yes: '@other', no: ['Back Hugging', 'Front Hugging'] },
    // "Beğendin mi?": evet → şu anki pozisyonla devam (@pos), hayır → başka bir pozisyon (@other, önce ❤️ sevdikleri)
    begen: { ok: c => ['forward', 'backward', 'outercourse', 'eat', 'foreplay'].includes(c.cat), yes: '@pos', no: '@other' },
    // 🔀 pozisyon sürerken "Başka pozisyona geçelim mi?": evet → başka pozisyon, hayır → bununla devam
    pozdegis: { ok: c => ['forward', 'backward', 'outercourse', 'eat'].includes(c.cat), yes: '@other', no: '@pos' },
    // 💥 senin Zevk'in yüksekken "Sertleştireyim mi, hemen boşaltayım mı?": evet → bir kademe sert Mode (harderMode)
    modsert: { ok: c => ['forward', 'backward', 'outercourse'].includes(c.cat) && c.zevk >= 60, yes: '@harder', no: [] },
    // 🙋 senin hakkında (ön sevişmede; normal sohbette de %8): cevaba senin 🍆 Dick Size / ⏱️ Dayanıklılık'ın bakar
    boyut: { ok: c => c.cat === 'foreplay', yes: ['Dick Show'], no: [] },
    dayan: { ok: c => c.cat === 'foreplay', yes: [], no: [] },
    // 🙋 "Ne istersin? Bir şey ister misin?": evet → bir pozisyon (önce ❤️ sevdikleri)
    istek: { ok: c => c.cat === 'foreplay', yes: '@other', no: ['Kissing'] },
    // 🐢 "Yavaşlayayım mı, uzatalım mı?" (yumuşak Mode Zevk'ini yavaşlatır) · 🔝 "Üstüne çıkayım mı?"
    yavas: { ok: c => ['forward', 'backward'].includes(c.cat), yes: ['Gentle', 'Passionate'], no: [] },
    ustune: { ok: c => ['forward', 'backward'].includes(c.cat), yes: ['Cowgirl'], no: [] },
    // 💋 ön sevişmede: öpüşelim mi · göğüslerimle oynamak ister misin · 👗 üstümdekileri çıkarayım mı (evet → hepsi çıkar; çıplaksa sorulmaz)
    opus: { ok: c => ['foreplay', 'outercourse'].includes(c.cat), yes: ['Kissing', 'Lap Kissing'], no: [] },
    gogus: { ok: c => ['foreplay', 'outercourse'].includes(c.cat), yes: ['Show Tits', 'Titfuck'], no: [] },
    kiyafet: { ok: c => c.cat === 'foreplay', yes: [], no: [] },
    // 🤗 bitişten sonra "Sarılalım mı?"
    saril: { ok: c => c.done, yes: ['Front Hugging', 'Back Hugging'], no: [] },
    // 💋🦵⏳ görünüşe göre (c.lip / c.legs / c.waist: karakterin Lip Shape / Legs / Waist özelliği seçiliyse)
    gdudak: { ok: c => !!c.lip && ['foreplay', 'outercourse'].includes(c.cat), yes: ['Kissing', 'Blowjob'], no: [] },
    gbacak: { ok: c => !!c.legs && ['foreplay', 'forward'].includes(c.cat), yes: ['Missionary', 'Leg Lock Grind', 'Thigh Vise'], no: [] },
    gbel: { ok: c => !!c.waist && ['foreplay', 'forward', 'backward'].includes(c.cat), yes: ['Doggy'], no: [] },
    // 👗💍🎂 Style / Relationship / Age seçiliyse: soyunma şovu · ilişkisine göre "devam edelim mi?" · yaşına göre "öğreteyim / öğretir misin?"
    gtarz: { ok: c => !!c.style && c.cat === 'foreplay', yes: ['Striptease'], no: [] },
    giliski: { ok: c => !!c.rel && ['forward', 'backward'].includes(c.cat), yes: '@pos', no: '@other' },
    gyas: { ok: c => !!c.agr && c.cat === 'foreplay', yes: '@other', no: ['Kissing'] },
    // 👁️👓💅🚬 (v1162; c.eye / c.acc / c.care / c.hab / c.smoke askTopic'ten): olay kapısı (trBlock) tutmayan evet olayı pickByTitles'ta düşer
    ggoz: { ok: c => !!c.eye && ['foreplay', 'forward'].includes(c.cat), yes: ['Ocean Eyes', 'Dark Gaze'], no: [] },
    gtaki: { ok: c => !!c.acc && c.cat === 'foreplay', yes: ['Choker Pull', 'Swinging Hoops', 'Anklet Kiss'], no: [] },
    gbakim: { ok: c => !!c.care && ['foreplay', 'outercourse'].includes(c.cat), yes: ['Lipstick Trail', 'Nail Marks', 'Perfume Map'], no: [] },
    galiskan: { ok: c => !!c.hab && c.cat === 'foreplay', yes: ['Wine Kiss', 'Loser Strips', 'Read To Me', 'Gym Stretch', 'Coffee In Bed', '3 AM', 'After Party'], no: [] },
    gsigara: { ok: c => c.done && !!c.smoke, yes: ['Cigarette After'], no: ['Front Hugging', 'Back Hugging'] },
    // 🗜️ sıkıştırma (c.sq: şu anki pozisyon `sıkıştır` etiketli, c.bacak: `bacak` etiketli): uyluk · duvar · göğüs · ofiste · 🥛 sağma (Zevk ≥ 60) · bitişten sonra kalanı
    squyluk: { ok: c => ['foreplay', 'outercourse'].includes(c.cat) || (c.sq && !c.bacak), yes: ['Thigh Vise', 'Knee Squeeze', 'Leg Lock Grind', 'Thigh Pulse', 'Seated Thigh Lock'], no: [] },
    sqduvar: { ok: c => c.cat === 'foreplay' || (c.cat === 'squeeze' && c.sq), yes: ['Wall Pin Grind', 'Door Pin', 'Corner Trap', 'Mirror Pin', 'Bed Frame Pin'], no: [] },
    sqgogus: { ok: c => ['foreplay', 'outercourse'].includes(c.cat) || (c.sq && !c.gogus), yes: ['Tit Pulse', 'Deep Cleavage Lock', 'Tit Milking', 'Alternating Tits', 'Titfuck & Lick'], no: [] },
    sqofis: { ok: c => c.cat === 'office', yes: ['Desk Edge Thighjob', 'Office Chair Thigh Squeeze', 'Heels On Squeeze', 'Copy Machine Thighjob', 'Meeting Room Squeeze'], no: [] },
    sqsag: { ok: c => c.sq && c.bacak && c.zevk >= 60, yes: ['Thigh Milked', 'Milk Every Drop', 'Slow Milking', 'Squeeze Per Shot', 'Count The Pumps'], no: ['Hold Still', 'Slow Release'] },
    sqkalan: { ok: c => c.done && c.sq, yes: ['Squeeze Out The Rest', 'Show The Harvest', 'Thigh Gap Taste'], no: ['Front Hugging', 'Back Hugging'] },
    // 🛡️✋ korunma ve tutma (v921; c.kon/cond/raw/bare/pull/risk askTopic'ten): hangi kondom · kondomu çıkaralım mı · çekince nereye · bebek ·
    // birlikte tutalım mı · seni kızdırayım mı · bitişten sonra test
    kondomtur: { ok: c => c.cat === 'foreplay' && c.kon && !c.cond, yes: ['Ribbed Condom', 'Ultra Thin Condom', 'Delay Condom'], no: ['Condom'] },
    kondomcikar: { ok: c => c.vaj && c.cond && c.raw, yes: ['Take It Off'], no: [] },
    cekyer: { ok: c => c.vaj && c.pull && c.zevk >= 60, yes: ['Pull-Out Belly Finish', 'Pull-Out Back Finish', 'Pull-Out Thigh Finish'], no: ['Holding'] },
    bebek: { ok: c => c.vaj && c.bare && c.zevk >= 40, yes: ['Try for Baby'], no: [] },
    tutbirlikte: { ok: c => ['forward', 'backward'].includes(c.cat) && c.zevk >= 60, yes: ['Hold Together', 'Still Inside', 'Stop-Start'], no: [] },
    kizdir: { ok: c => ['forward', 'backward', 'outercourse'].includes(c.cat) && c.zevk >= 50, yes: ['Tease & Deny'], no: [] },
    testyap: { ok: c => c.done && c.vaj && c.risk, yes: ['Pregnancy Test', 'Morning-After Pill'], no: ['Front Hugging', 'Back Hugging'] },
    // 👩‍❤️‍👩 lezbiyen ilişkide (c.les; c.cat 'lesbian foreplay' / 'lesbian sex'): makas · yüzüme otur · oyuncak · soyunmadan · ayna · küvet ·
    // parmaklarım (Zevk ≥ 40) · dilimle bitireyim (Zevk ≥ 60) · birlikte gelelim (Lesbian Sex, Zevk ≥ 60) · bitişten sonra bir tur daha / lekeler ·
    // normal sohbette "Daha önce bir kızla oldun mu?" (lstecrube, olay yok)
    lsmakas: { ok: c => c.les && LS_ASK_CATS.includes(c.cat), yes: ['Classic Scissor', 'Spoon Scissor', 'Tribbing Missionary'], no: ['Breast To Breast'] },
    lsotur: { ok: c => c.les && LS_ASK_CATS.includes(c.cat), yes: ['Face Sitting Ask', 'Cowgirl Grind'], no: [] },
    lsoyuncak: { ok: c => c.les && c.cat === 'lesbian foreplay', yes: ['Toy Reveal', 'Strap Fitting'], no: [] },
    lskiyafet: { ok: c => c.les && c.cat === 'lesbian foreplay', yes: ['Panty To Panty', 'Lace On Lace', 'Skirt Ride', 'Dress Still On', 'Leggings Scissor', 'Satin Slip Slide'], no: ['Bra Unhook'] },
    lsayna: { ok: c => c.les && LS_ASK_CATS.includes(c.cat), yes: ['Mirror Kiss', 'Mirror Grind'], no: [] },
    lskuvet: { ok: c => c.les && c.cat === 'lesbian foreplay', yes: ['Bath Bubbles', 'Lotion Massage'], no: [] },
    lsparmak: { ok: c => c.les && LS_ASK_CATS.includes(c.cat) && c.zevk >= 40, yes: ['Finger Taste', 'Hand Between'], no: [] },
    lsdil: { ok: c => c.les && LS_ASK_CATS.includes(c.cat) && c.zevk >= 60, yes: ['Tongue Finish', 'Face Sit Ride', 'Fingers Curl'], no: ['Edge Release'] },
    lsbirlikte: { ok: c => c.les && c.cat === 'lesbian sex' && c.zevk >= 60, yes: ['Tribbing Together', 'Scissor Finish', 'Kiss Through It'], no: [] },
    lstekrar: { ok: c => c.les && c.done, yes: ['Hair Behind Ear', 'Lip Gloss Share', 'Slow Clit Kiss'], no: [] },
    lsleke: { ok: c => c.les && c.done, yes: ['Stain Check', 'Panty Swap', 'Laundry Together'], no: ['Fix Your Skirt'] },
    lstecrube: { ok: () => false, yes: [], no: [] },
    // 💬 normal sohbette "Bu gece görüşelim mi?" (olay yok)
    gorus: { ok: () => false, yes: [], no: [] },
    // 🦄 fantezi sürerken o fanteziye özel soru (FSOR_Q; th.botAsk.fx ile cevap da fanteziye göre): evet → şu anki pozisyonla devam
    fsor: { ok: () => false, yes: '@pos', no: [] },
    // 💬 yedek cevaba düşünce (fbAsk): ❤️ sevdiği bir olayı teklif eder ("{olay} yapalım mı?"; evet → o olay, th.botAsk.ev) · isteksizse tanışma sorusu (olay yok)
    sevdigim: { ok: () => false, yes: '@ask', no: [] },
    tanis: { ok: () => false, yes: [], no: [] },
    // 😤 kıskanç karakterin sorusu ("Başka biri seni hiç böyle boşalttı mı?"; ksSub alt konusu th.botAsk.ks): evet → Kıskançlık +8, hayır → ❤️ Aşk +3 (olay yok)
    kiskansor: { ok: () => false, yes: [], no: [] },
    // 🏆 "Ondan daha iyi miyim?" (rvAsk, th.botAsk.o akrabası): cevap rvAnswer'dan (olay yok)
    rvsor: { ok: () => false, yes: [], no: [] },
    // 💬 sohbet soruları (v1086; chatAsk seçer, sevişmiyorken): 💭 hatıra ({olay} bu sohbette olmuş bir olay, evet → o olay) · 👀 mekân · 🌙 saat (tok gece / sabah) ·
    // 👭 arkadaşı ({diger}) · 📅 yarın · 💜 iz · 🎲 cesaretlik · 🏡 gelecek · 🌍 memleket ({sehir})
    hatira: { ok: () => false, yes: '@ask', no: [] },
    yersor: { ok: () => false, yes: [], no: [] },
    saatsor: { ok: () => false, yes: [], no: [] },
    kiz: { ok: () => false, yes: [], no: [] },
    yarin: { ok: () => false, yes: [], no: [] },
    iz: { ok: () => false, yes: [], no: [] },
    oyun: { ok: () => false, yes: ['Kissing'], no: [] },
    gelecek: { ok: () => false, yes: [], no: [] },
    memleket: { ok: () => false, yes: [], no: [] },
    // 🔗 takip soruları (ASK_FOLLOW: bir cevaptan sonra %45)
    gorusgiy: { ok: () => false, yes: [], no: [] },
    sarilkal: { ok: () => false, yes: ['Front Hugging', 'Back Hugging'], no: [] },
    hatirayeni: { ok: () => false, yes: '@other', no: [] },
    yarinyer: { ok: () => false, yes: [], no: [] },
    gelecekev: { ok: () => false, yes: [], no: [] },
    kizkiskan: { ok: () => false, yes: [], no: [] },
    oyunsira: { ok: () => false, yes: ['Striptease'], no: [] },
    memleketgit: { ok: () => false, yes: [], no: [] },
    saatuyu: { ok: () => false, yes: [], no: [] },
    izyeni: { ok: () => false, yes: [], no: [] },
    yersessiz: { ok: () => false, yes: [], no: [] }
  };
  // 🔗 cevaba bağlı takip sorusu: konu → { evet | hayir: takip konusu }; takip kuralı yoksa (ör. saatuyu sadece =gece) sorulmaz
  const ASK_FOLLOW = { gorus: { evet: 'gorusgiy' }, saril: { evet: 'sarilkal' }, hatira: { hayir: 'hatirayeni' }, yarin: { evet: 'yarinyer' }, gelecek: { evet: 'gelecekev' },
    kiz: { evet: 'kizkiskan' }, oyun: { evet: 'oyunsira' }, memleket: { evet: 'memleketgit' }, saatsor: { evet: 'saatuyu' }, iz: { evet: 'izyeni' }, yersor: { evet: 'yersessiz' } };
  // 🎲 ikili seçim sorusu (chatAsk 'sec'): iki ön sevişme olayı, cevap ideaPick ile
  const SEC_SAY = ['{q} 😏', 'Sen seç: {q} 😈', 'Canım bir şey istiyor… {q} 🙈', 'Karar veremedim, {q} 🤭'];
  // 💭 hatıra sorusuna cevap ({olay}) ama bu sohbette henüz olay yoksa
  const HAFIZA_NONE = ['Henüz birlikte pek anımız yok… ama yaratabiliriz 😏', 'Hatırlanacak bir şey yapmadık ki daha 🙈', 'İlk anımızı hâlâ bekliyorum 🥺'];
  // 🦄 fantezi sorusu kuralları: ["=fsor", "=fx…"] (genel: sadece "=fsor"); cevapları ["=cevap", "=fsor", "=evet|=hayir", "=fx…"].
  // "=sor" / "=fant" taşımazlar: kullanıcının yazdığına (… fant fx…) gevşek eşleşip karışmasınlar
  const FSOR_Q = r => (r.when || []).includes('=fsor') && !(r.when || []).includes('=cevap');
  const SEX_CATS = ['forward', 'backward', 'outercourse', 'eat'];
  // ❓ özel sorular (🤝 Güven ≤ 15 iken kaçamak cevap): kural kimliğinin başı
  // 🔥 isteksiz karakteri terslemeye iten mesaj kuralları (bkz. botReply)
  const WILL_PUSH = /^r_(israr|sx2_|cmp_bd_|cmd_(sert|don|ustume|gir)|c2_(op|yatak|banyo|diz|sx_kiyafet|ses_iste)|c3_(bagla|tasma|diz|yalvar|sahip|iz_sx|ceza))/;
  // ❓ "neden?" mesajı (BOT.norm sonrası, tek başına): az önceki cevabın nedenini sorar (r_why_*, ❓ Neden? Kitapçığı)
  // 👯 grupta hedef olmayan kız benim olay mesajıma eklenir ({o2} = onun adı)
  const GRP_ME_ADD = ['Bu arada {o2} boynumu öpüyor 💋', '{o2} yanımızda, eli göğsümde 🔥', '{o2} izliyor, dudağını ısırıyor 😈', '{o2} arkamdan sarıldı 🤗',
    "Öbür elim {o2}'nin kalçasında 😏", '{o2} kulağıma "sıra bende" diye fısıldıyor 🥵', "{o2}'yi de kendime çektim, üçümüz iç içeyiz 🔥", '{o2} ikimizi de okşuyor offf 😩',
    "Öbür elim {o2}'nin {gogus2} göğüslerinde 😈", '{o2} {gogus2} göğüslerini sırtıma bastırıyor offf 🥵', "{o2}'nin {kalca2} kalçasına bir şaplak 😏",
    '{o2} yanımızda dört ayak, {kalca2} kalçasını bana uzatıyor 🔥', '{gogus2His}, {o2} göğüslerini yüzüme yaklaştırıyor ahh 😩', '{kalca2His}, {o2} sırasını bekliyor 😈'];
  // 🔀 grupta öbür kıza geçme sözü (BOT.norm sonrası, mesajın içinde)
  const SWAP_RE = / (diğerine|digerine|öbürüne|oburune|ötekine|otekine|öbür kıza|obur kiza|diğer kıza|diger kiza) (geç|gec|geçeyim|geceyim|geçiyorum|geciyorum|dön|don)\S*| sıra (sende|onda|sırada) /;
  // 🙏 ikna kelimeleri (th.ikna, iknaTry): BOT.norm metninin başına boşluk eklenip aranır
  const IKNA_RE = /\s(lütfen|lutfen|ne olur|nolur|n olur|bir kere|bi kere|bir kerelik|bi kerelik|sadece bir kez|yalvar\S*|söz|soz|güven bana|guven bana|bana güven|bana guven|yavaş olur\S*|yavas olur\S*|nazik ol\S*|özür dilerim|ozur dilerim|affet\S*|kızma|kizma|hadi ama|bir şans|bir sans|deneyelim|ikna)/;
  const WHY_RE =/^(peki |ama |iyi de |de |ya )?(neden|niye|niçin|nicin|nedenmiş|niyeymiş|niye ki|neden ki|why)( ki| peki| ama| acaba| ya| öyle| böyle| öyle dedin| böyle dedin| dedin| ama neden| not| utan\S*| kork\S*| sevm\S*| istem\S*)?$/;
  const QPRIVATE = ['r_q_boob', 'r_q_pussy', 'r_q_anal', 'r_q_butt', 'r_q_exp', 'r_q_virgin', 'r_q_sever', 'r_q_sevmez', 'r_q_korunma', 'r_q_hamile',
    'r_q2_pozisyon', 'r_q2_fantezi', 'r_q2_bosal', 'r_q2_bebek', 'r_q2_ilk', 'r_q2_gecmis', 'r_q2_seks', 'r_q2_hassas', 'r_q2_anal', 'r_q2_oral',
    'r_q2_kondom', 'r_q2_hap', 'r_q2_azgin', 'r_q2_sut', 'r_q2_kiyafet', 'r_q2_sertyavas', 'r_q2_orgazmsay', 'r_q2_bosalmasay',
    'r_q2_disaribosal', 'r_q2_kondomsuz', 'r_q2_kiyas', 'r_q2_boy', 'r_q2_son', 'r_q2_kackez', 'r_q2_yut', 'r_q2_yuz', 'r_q2_hamilebirak', 'r_q2_arkadan', 'r_q2_mastur', 'r_q2_oyuncak', 'r_q2_baglan', 'r_q3_', 'r_q4_',
    'r_q6_porno', 'r_q6_sahte', 'r_q6_uclu', 'r_q6_kulotsuz', 'r_q6_izlen', 'r_q7_'];
  // ❓ olay sorusu ("Blowjob ister misin?", "sakso sever misin?"): komut gibi olayı başlatmaz, 🚫/💔/❤️ listesine göre cevaplanır ("=evq" + evqyok|evqsevmez|evqsever|evqnotr, {olay})
  // "yapar mısın / yapalım mı" soru sayılmaz: bunlar istek, komut kuralına gider
  const EVQ_RE = / (ister|sever|seviyor|hoşlan\S*|hoslan\S*|dener|denedin|yaptın|yaptin) m[ıiuü]\S* | (ister|sever|dener)m[ıi]s[ıi]n | (do|would) you (like|love|want|enjoy) | wanna /;
  const EVQ_ALIAS = [['sakso', 'Blowjob'], ['derin boğaz', 'Deepthroat'], ['derin bogaz', 'Deepthroat'], ['göğüs arası', 'Titfuck'], ['gogus arasi', 'Titfuck'], ['misyoner', 'Missionary'], ['köpek pozisyon', 'Doggy'], ['kopek pozisyon', 'Doggy'], ['kaşık pozisyon', 'Spooning'], ['kasik pozisyon', 'Spooning']];
  /* 🍑 pozisyon grubu sorusu ("Arkadan sever misin?", "Oral ister misin?"): gruptaki pozisyonlardan biri ❤️ ise sever (+ en sevdiği),
   * yarısı 💔/🚫 ise sevmez, hepsi 🚫 ise yok. [sözler, olay süzgeci, cevaptaki {olay}]; ilk uyan grup, olay takma adları (EVQ_ALIAS) önce */
  const evqLow = s => String(s || '').toLocaleLowerCase('tr');
  const evqCat = c => e => evqLow(catOfEv(e).label) === c;
  const evqTag = t => e => [...SEX_CATS, 'foreplay'].includes(evqLow(catOfEv(e).label)) && (e.tags || []).some(x => evqLow(x) === t);
  const evqMode = ts => e => evqCat('mode')(e) && ts.includes(evqLow(e.title));
  const EVQ_CAT = [
    [['arkadan'], evqCat('backward'), 'Arkadan'], [['önden', 'onden'], evqCat('forward'), 'Önden'],
    [['ön sevişme', 'on sevisme', 'ısınma', 'isinma'], evqCat('foreplay'), 'Ön sevişme'],
    [['oral', 'ağzına al', 'agzina al', 'ağzınla', 'agzinla'], evqTag('oral'), 'Oral'],
    [['anal', 'arkana', 'götten', 'gotten', 'götüne', 'gotune'], evqTag('anal'), 'Anal'],
    [['vajinal', 'klasik seks', 'normal seks'], evqTag('vajinal'), 'Klasik'],
    [['göğüslerinle', 'goguslerinle', 'memelerinle', 'göğüslerinin arası', 'goguslerinin arasi', 'memelerinin arası', 'memelerinin arasi'], evqTag('göğüs'), 'Göğüslerimle'],
    [['kalçanla', 'kalcanla', 'kalçanın arası', 'kalcanin arasi', 'kalça arası', 'kalca arasi'], evqTag('kalça'), 'Kalçamla'],
    [['ayakla', 'ayaklarınla', 'ayaklarinla', 'bacakla', 'bacaklarınla', 'bacaklarinla'], evqTag('bacak'), 'Ayakla / bacakla'],
    [['elle ', 'elinle', 'ellerinle', 'el işi', 'el isi'], evqTag('el'), 'Elle'],
    [['yalanmak', 'yalanmayı', 'yalanmayi', 'yalamamı', 'yalamami', 'yüzüne otur', 'yuzune otur'], evqCat('eat'), 'Yalanmak'],
    [['sert', 'hırpalan', 'hirpalan'], evqMode(['rough', 'brutal', 'assertive']), 'Sert'],
    [['yavaş', 'yavas', 'nazik ol'], evqMode(['gentle', 'passionate']), 'Yavaş ve nazik']
  ];
  function evqOf(text, ch) {
    const n = Stories.Bot.norm(text), low = evqLow;
    if (!EVQ_RE.test(n)) return null;
    const al = EVQ_ALIAS.find(([k]) => n.includes(' ' + k));
    const ca = !al && EVQ_CAT.find(([ws]) => ws.some(k => n.includes(' ' + k)));
    if (ca) {
      const evs = allEvents().filter(ca[1]), of = k => evs.filter(x => (ch[k] || []).includes(x.id));
      const lk = of('likes'), dn = of('denies'), bad = dn.length + of('dislikes').length;
      if (evs.length) return { title: ca[2], fav: lk.length ? pickOne(lk).title : '', s: lk.length ? 'evqsever' : dn.length === evs.length ? 'evqyok' : bad * 2 >= evs.length ? 'evqsevmez' : 'evqnotr' };
    }
    const e = al ? evByTitle(low(al[1])) : allEvents().filter(x => [...SEX_CATS, 'foreplay', 'fantesy'].includes(low(catOfEv(x).label)) && x.title.length >= 4 && n.includes(' ' + Stories.Bot.norm(x.title).trim())).sort((a, b) => b.title.length - a.title.length)[0];
    if (!e) return null;
    const has = k => (ch[k] || []).includes(e.id);
    return { title: e.title, s: has('denies') ? 'evqyok' : has('dislikes') ? 'evqsevmez' : has('likes') ? 'evqsever' : 'evqnotr' };
  }
  // ❓ cevaptan sonraki karşı soru konusu (kural kimliğinin başı → "=sor" konusu); yoksa k_genel
  const QCOUNTER = [['r_q_boob', 'k_buyuk'], ['r_q_pussy', 'k_dar'], ['r_q_anal', 'k_anal'], ['r_q2_anal', 'k_anal'], ['r_q_butt', 'k_kalca'],
    ['r_q_exp', 'k_deneyim'], ['r_q_virgin', 'k_deneyim'], ['r_q2_ilk', 'k_deneyim'], ['r_q2_gecmis', 'k_deneyim'], ['r_q_sever', 'k_sever'], ['r_q2_pozisyon', 'k_sever'],
    ['r_q2_fantezi', 'k_fantezi'], ['r_q2_sevgi', 'k_sevgi'], ['r_q2_ozledin', 'k_sevgi'], ['r_q2_kiskanc', 'k_kiskanc'], ['r_q2_sevgili', 'k_kiskanc'],
    ['r_q2_bebek', 'k_bebek'], ['r_q_hamile', 'k_bebek'], ['r_q2_bosal', 'k_icine'], ['r_q2_oral', 'k_oral'], ['r_q2_sertyavas', 'k_sert'],
    ['r_q2_disaribosal', 'k_icine'], ['r_q2_kondomsuz', 'k_icine'], ['r_q2_hamilebirak', 'k_bebek'], ['r_q2_kiyas', 'k_kiyas'], ['r_q2_boy', 'k_boy'],
    ['r_q2_yut', 'k_oral'], ['r_q2_arkadan', 'k_anal'], ['r_q2_oyuncak', 'k_fantezi'], ['r_q2_baglan', 'k_fantezi'], ['r_q2_yer', 'k_yer'],
    ['r_q3_meme', 'k_buyuk'], ['r_q3_sut', 'k_bebek'], ['r_q3_kalca', 'k_kalca'],
    ['r_q4_dar', 'k_dar'], ['r_q4_arka', 'k_anal'], ['r_q4_boob', 'k_buyuk'], ['r_q4_butt', 'k_kalca'], ['r_q4_exp', 'k_deneyim'],
    ['r_q9_hafiza', 'k_hafiza'], ['r_q9_iliski', 'k_iliski'], ['r_q9_kim', 'k_kiskanc'], ['r_q9_mekan', 'k_yer'], ['r_q9_hayal', 'k_hayal'], ['r_q9_gun', 'k_gun'], ['r_q9_gelecek', 'k_gelecek']];
  // 🎭 soru cevabının kişiliğe göre çerçevesi (pre başa, add cevabın sonuna)
  const QFRAME = {
    'Utangaç': { pre: ['S-söylemem gerekiyor mu? 🙈 ', 'Utanıyorum ama… ', 'Ş-şey… '] }, 'Kibirli': { add: [' kıskandın mı? 💅', ' etkilendin değil mi? 💁‍♀️'] },
    'Flörtöz': { add: [' neden sordun bakalım? 😘', ' merak ettin demek 😉'] }, 'Alaycı': { pre: ['Bunu mu merak ettin? 🙄 ', 'Ciddi soru mu bu? 😏 '] },
    'Çocuksu': { pre: ['Hihi ', 'Yaa '] }, 'Duygusal': { add: [' 🥺', ' bunu sorman çok tatlı 😢💗'] }, 'Romantik': { add: [' …sana söyleyebilirim 💞', ' sadece sana söylüyorum 🌹'] },
    'Neşeli': { add: [' 😄', ' hihi 😆'] }, 'Şımarık': { add: [' ama önce iltifat etmeliydin 💅', ' hmpf 😤'] }, 'Asi': { pre: ['Sana ne? 😤 Neyse… ', 'Merak etme, söylerim: '] },
    'Özgüvenli': { add: [' 😎', ' başka sorun var mı? 😏'] }, 'Gizemli': { pre: ['Bu bir sır ama… ', 'Kimseye söyleme: '] }, 'Komik': { add: [' 😂', ' (bunu yazdığıma inanamıyorum)'] },
    'Güvensiz': { add: [' …bu kötü mü? 😟', ' sence sorun mu? 🥺'] }, 'Gergin': { pre: ['Ş-şey… ', '*boğazını temizler* '] }, 'Meraklı': { add: [' Peki seninki? 🤔'] },
    'Manipülatif': { add: [' …bunu sana bir iyilik olarak söylüyorum 😏'] }, 'Dürüst': { pre: ['Açık konuşayım: '] },
    'Anaç': { pre: ['Canım, ', 'Gel buraya… '], add: [' sen nasılsın asıl? 🫶', ' merak etme 🥰'] }
  };
  // "evet / hayır" cevabı mı? (kısa mesajda)
  function yesNo(text) {
    const w = String(text || '').toLocaleLowerCase('tr').replace(/[^\p{L}\s]/gu, ' ').split(/\s+/).filter(Boolean);
    if (!w.length || w.length > 6) return '';
    // ❓ soru eki varsa ("Erken gelsem olur mu?") bu bir cevap değil, yeni bir soru
    if (w.some(x => /^m[ıiuü](s[ıiuü]n|y[ıiuü]m|y[ıiuü]z|s[ıiuü]n[ıiuü]z|d[ıiuü]r)?$|^(olur|tamam|iyi|güzel|guzel)m[ıiuü]$/.test(x))) return '';
    const NO = ['hayır', 'hayir', 'yok', 'istemem', 'istemiyorum', 'olmaz', 'yapma', 'dur', 'sonra', 'no', 'ıh', 'ıhı', 'asla', 'değil', 'degil', 'beğenmedim', 'begenmedim', 'kötü', 'kotu', 'değiştir', 'degistir', 'başka', 'baska', 'sıkıldım', 'sikildim'];
    const YES = ['evet', 'eveet', 'tabi', 'tabii', 'tabiki', 'olur', 'aynen', 'hıhı', 'tamam', 'istiyorum', 'isterim', 'hadi', 'kesinlikle', 'he', 'ok', 'okey', 'elbette', 'evt', 'yes', 'olsun', 'lütfen',
      'çok', 'cok', 'bayıldım', 'bayildim', 'beğendim', 'begendim', 'harika', 'süper', 'super', 'güzel', 'guzel', 'mükemmel', 'mukemmel', 'iyi', 'devam', 'durma', 'muhteşem', 'muhtesem', 'evettt'];
    if (w.some(x => NO.includes(x))) return 'hayir';
    if (w.some(x => YES.includes(x))) return 'evet';
    return '';
  }
  /* 🤔 onun sorusuna evet / hayır dışı cevaplar (botReply, th.botAsk varken):
   * ynLead: uzun cevap net bir evet / hayır kelimesiyle başlıyorsa ("evet ama önce duş alalım") o sayılır
   * askSart: "ama / fakat / ancak / yalnız / yeter ki …" sonrası (en fazla 6 kelime) → {sart}
   * askRead: kısa kararsız cevap → 'belki', "sen?" / "ya sen" / "sence" → 'sen'
   * akLine: "=askcvp" kurallarından (r_ak_*) cevap, {sart} doldurulur */
  const LEAD_Y = ['evet', 'eveet', 'evt', 'tabi', 'tabii', 'tabiki', 'olur', 'aynen', 'tamam', 'kesinlikle', 'elbette', 'hıhı', 'he', 'ok', 'okey', 'yes'];
  const LEAD_N = ['hayır', 'hayir', 'yok', 'olmaz', 'asla', 'istemem', 'istemiyorum', 'no'];
  const ynWords = text => String(text || '').toLocaleLowerCase('tr').replace(/[^\p{L}\s]/gu, ' ').split(/\s+/).filter(Boolean);
  function ynLead(text) {
    const w = ynWords(text);
    if (w.length < 2 || w.some(x => /^m[ıiuü](s[ıiuü]n|y[ıiuü]m|y[ıiuü]z|s[ıiuü]n[ıiuü]z|d[ıiuü]r)?$/.test(x))) return '';
    return LEAD_N.includes(w[0]) ? 'hayir' : LEAD_Y.includes(w[0]) ? 'evet' : '';
  }
  function askSart(text) {
    const w = ynWords(text), i = w.findIndex((x, k) => ['ama', 'fakat', 'ancak', 'yalnız'].includes(x) || (x === 'yeter' && w[k + 1] === 'ki'));
    if (i < 0) return '';
    return w.slice(i + (w[i] === 'yeter' ? 2 : 1)).slice(0, 6).join(' ');
  }
  const ASK_BELKI_RE = / (belki|bilmem|bilmiyorum|emin değilim|emin değil|kararsız\p{L}*|olabilir|duruma göre|bakarız|bakalım|düşüneyim|düşünmem lazım|sanmam|galiba|ehh|idk|maybe) /u;
  const ASK_SEN_RE = /^((ya|peki|asıl|bilmem|önce) )?(sen|sence|sen ne dersin|sen olsan|sen söyle|sen ne düşünüyorsun|you)$/;
  function askRead(text) {
    const s = Stories.Bot.norm(text), w = s.trim().split(' ').filter(Boolean);
    if (!w.length || w.length > 6) return '';
    if (ASK_SEN_RE.test(s.trim()) || / ya sen $/.test(s)) return 'sen';
    return ASK_BELKI_RE.test(s) ? 'belki' : '';
  }
  /* 🧠 soru hafızası: r_q* cevabı c.qmem[kural id] = { p: baloncuklar (ham), at, n } olarak saklanır. Aynı kural tekrar kazanırsa aynı cevap
   * başında QREM ("Söylemiştim ya 😏 "; 3.+ kez QREM3) ile döner. Kova değişince (Aşk, İsteklilik…) kural id'si de değişir → yeni cevap.
   * 30 günden eski ya da ❤️ Aşk < 20 iken %40 unutmuş gibi yeni cevap (yeniden yazılır). Anlık sorular (QREM_SKIP) hatırlanmaz */
  const QREM = ['Söylemiştim ya 😏 ', 'Unuttun mu? 🙈 ', 'Cevabım değişmedi: ', 'Hatırlatayım 😌 ', 'Yine mi soruyorsun? 😄 '];
  const QREM3 = ['Kaçıncı soruşun bu? 😅 ', 'Ezberledin artık bence 😏 ', 'Beni test ediyorsun galiba 🤨 '];
  const QREM_SKIP = /^r_q(2_(dusun|nasilhissettin)|3_giyim|9_(gun|hafiza)|4_ev_)/;
  function qRemember(c, id, p) {
    if (!p.length || QREM_SKIP.test(id)) return null;
    const Q = c.qmem || (c.qmem = {}), prev = Q[id], now = Date.now();
    if (!prev || !(prev.p || []).length || now - prev.at > 30 * 864e5 || (relV(c, 'aşk') < 20 && Math.random() < .4)) { Q[id] = { p: p.slice(0, 3), at: now, n: 1 }; return null; }
    prev.n = (prev.n || 1) + 1;
    return [pickOne(prev.n >= 3 ? QREM3 : QREM) + prev.p[0], ...prev.p.slice(1)];
  }
  function akLine(c, q, vars, fill = {}) {
    const R = Stories.BOT_RULES || { rules: [] }, only = (R.rules || []).filter(r => (r.when || [])[0] === '=askcvp');
    const m = only.length && Stories.Bot.best({ ...R, rules: only }, q, c);
    if (!m || m.fallback) return null;
    return Stories.Bot.reply(m.rule, vars, botRecent(m.rule.id)).map(p => p.replace(/\{sart\}/g, fill.sart || ''));
  }
  /* 🎭 kişilik ve ⌨️ yazım tarzı: kişilik cevaba bazen küçük bir ek yapar; yazım tarzı her cevabı dönüştürür */
  /* 🎭 kişilik eki: pre başa, add sona. Düz dizi her bağlamda; nesnede bağlama göre havuz:
   * chat sohbet, flirt ❤️ Aşk 60+ (yoksa chat), sex sevişirken, after boşalma / orgazmdan sonra (sex / after yoksa ek gelmez) */
  const PERSONA = {
    'Neşeli': { add: { chat: [' 😄', ' hihi 😊', ' bugün çok iyiyim zaten 🌞', ' gülümsetiyorsun beni 😁', ' ahaha 😆', ' ne güzel ya ✨', ' modum tavan 🎉', ' hep böyle konuşalım 😄'],
      flirt: [' seninle her şey daha eğlenceli 😄💕', ' yüzümdeki gülümsemeyi görmen lazım 😁', ' kalbim pır pır 🥰', ' sana bayılıyorum hihi 💖'],
      sex: [' hihi… çok iyi hissettiriyor 😆', ' gülmekten ve inlemekten duramıyorum 😂💦', ' ayy çok güzel 😄🔥', ' devam devam 🎉'], after: [' bu harikaydı ya 😄', ' hâlâ gülümsüyorum 😁💦', ' bir daha? hihi 😆'] } },
    'Utangaç': { pre: { chat: ['*kızarır* ', 'Ş-şey… '], sex: ['*yüzünü kapatır* ', 'A-ah… '] }, add: { chat: [' 🙈', ' utandım ama 😳', ' *yüzü kızarır* 🙈', ' bunu dediğime inanamıyorum 😳'],
      flirt: [' kalbim duracak 🙈', ' bana öyle bakma 😳', ' yanaklarım yanıyor 🙈'], sex: [' çok utanıyorum ama durma 🙈', ' bakma bana öyle 😳', ' ışığı kapatsak mı? 🙈'], after: [' yüzüm hâlâ kıpkırmızı 🙈', ' kimseye söyleme 😳'] }, p: .3 },
    'Alaycı': { add: { chat: [' …ama fena değil 😏', ' 🙄', ' aynen öyle, kesin 🙄', ' vay be, çok etkilendim (değil) 😏', ' tabii tabii 🙃', ' bunu da gördük 😏', ' alkışlıyorum 👏🙄'],
      flirt: [' …itiraf etmem ama hoşuma gidiyorsun 😏', ' bu kadar tatlı olmak zorunda mısın 🙄💕', ' fena değilsin, abartma 😏'],
      sex: [' …fena değil, devam et bakalım 😏', ' bu kadar mı? şaka şaka 😈', ' hmm, gelişiyorsun 😏🔥'], after: [' …kabul, iyiydi 🙄💦', ' tamam tamam, etkilendim 😏', ' bunu sakın kafana takma 😏'] }, p: .3 },
    'Flörtöz': { add: { chat: [' 😘', ' 😉', ' göz kırpıyorum şu an 😉', ' bu kadar tatlı olma 😏💋', ' beni yine kızarttın 😘', ' bana böyle yazınca ne yapacağımı bilmiyorum 😏', ' 💋'],
      flirt: [' şu an yanımda olsan… 😘', ' dudaklarım seni bekliyor 💋', ' aklımdan çıkmıyorsun 😉🔥', ' bana bakışını özledim 😏'],
      sex: [' 💋🔥', ' durma, bayılıyorum 😘', ' bana daha çok ver 😉💦', ' gözlerimin içine bak 😏'], after: [' bir öpücük daha 😘', ' sonraki raund benden 😉', ' hâlâ titriyorum 💋'] } },
    'Romantik': { add: { chat: [' 💞', ' 🌹', ' seninle konuşmak çok güzel 💕', ' kalbim ısındı 🌸', ' her şey seninle anlamlı 💞', ' bir mum ışığı hayal ettim 🕯️', ' 🌹✨'],
      flirt: [' sana âşık oluyorum galiba 💞', ' kalbim senin 🌹', ' seninle yıldızları izlemek isterdim ✨', ' sonsuza kadar böyle kalalım 💕'],
      sex: [' seni çok seviyorum 💞', ' bırakma beni 🌹', ' tek ruh gibiyiz şu an 💕', ' gözlerin… 💞'], after: [' sarıl bana 💞', ' kalbinin atışını dinliyorum 🌹', ' en güzel anımdı 💕'] } },
    'Asi': { add: { chat: [' 😤', ' kimse bana karışamaz 😤', ' kurallar sıkıcı 🤘', ' ben ne istersem onu yaparım 😏', ' bana emir verme 😤', ' 🤘'],
      flirt: [' sana karşı koyamıyorum, sinir bozucu 😤💕', ' sadece sen dizginleyebilirsin beni 😏', ' kural tanımam ama sen başkasın 🤘'],
      sex: [' daha sert, korkma 🤘🔥', ' kuralları unut 😈', ' beni durdurmaya çalışma 😤💦'], after: [' kimseye söylemeyeceğim… belki 😏', ' hâlâ doymadım 🤘', ' bir daha, ben istiyorum diye 😤'] }, p: .3 },
    'Gergin': { pre: { chat: ['*gergin gergin gülümser* ', 'Ş-şey… ', '*parmaklarıyla oynar* ', 'B-bir saniye… '], sex: ['*titreyerek* ', 'A-ah… ', 'B-ben… '], after: ['*derin bir nefes alır* ', 'Ş-şey… '] },
      add: { chat: [' …umarım yanlış bir şey demedim 😬', ' kalbim çok hızlı atıyor 😬', ' 😬'], flirt: [' çok heyecanlandım 😳', ' elim ayağım titriyor 😬'], sex: [' i-iyi mi yapıyorum? 😳', ' çok heyecanlıyım 😬'], after: [' n-nasıldı? 😬', ' hâlâ titriyorum 😳'] }, p: .3 },
    'Meraklı': { add: { chat: [' Sen ne düşünüyorsun? 🤔', ' Peki sen? 👀', ' Anlatsana biraz daha 👀', ' Neden öyle? 🤔', ' Sonra ne oldu? 👀', ' Bunu hiç denedin mi? 🤔'],
      flirt: [' En çok neyimi seviyorsun? 👀', ' Beni ilk ne zaman fark ettin? 🤔', ' Şu an ne düşünüyorsun? 👀'],
      sex: [' Böyle mi seviyorsun? 👀', ' Bir de şöyle denesek? 🤔', ' Nasıl hissettiriyor? 👀'], after: [' En çok hangi an hoşuna gitti? 👀', ' Bir dahakine ne denesek? 🤔', ' İyi miydim? 👀'] }, p: .25 },
    'Gizemli': { add: { chat: [' …belki 🤫', ' sonra anlatırım 😶‍🌫️', ' bazı şeyler sır kalmalı 🤫', ' zamanı gelince öğrenirsin 🌙', ' hmm… 😶‍🌫️', ' bilmek ister miydin? 🤫'],
      flirt: [' kalbimde senin için bir sır var 🤫', ' bir gün söylerim… belki 🌙', ' beni çözmeye çalışma 😏'],
      sex: [' gözlerini kapat… 🤫', ' bu gece başka biri gibiyim 🌙', ' sus ve hisset 😶‍🌫️'], after: [' bu aramızda kalsın 🤫', ' bir şey söyleyecektim… neyse 🌙', ' sırrımın bir parçasını öğrendin 😏'] }, p: .25 },
    'Şımarık': { add: { chat: [' hmpf 😤', ' ama şımart beni 💅', ' ben istiyorum ama 🥺💅', ' bana hediye alırsın değil mi 🎁', ' yaa ama 😤', ' her şey benim olsun 💅', ' ilgi istiyorum 😤'],
      flirt: [' daha çok sev beni 💅', ' sadece benimle ilgilen 😤💕', ' bana prenses gibi davran 👑'],
      sex: [' daha çok, ben istiyorum 😤💦', ' durma dedim 💅', ' beni memnun etmek zorundasın 👑'], after: [' şimdi de sarıl, hemen 😤', ' bir dahakine daha uzun olsun 💅', ' bana çikolata getir 🍫'] } },
    'Çocuksu': { add: { chat: [' hihi 🙈', ' yaa 🥺', ' yihuu 🧸', ' cıııks 🙈', ' oley 🎈', ' söz mü? 🥺', ' pıt pıt 💕'],
      flirt: [' seni çok sevdim hihi 🧸', ' bana masal anlatır mısın? 🥺', ' sarılcam sana 🙈'],
      sex: [' hihi… gıdıklanıyorum 🙈', ' yaa çok utanıyorum 🥺', ' ayy 🙈💦'], after: [' kucağına alır mısın? 🥺', ' hihi, çok güzeldi 🧸', ' uykum geldi 🥺'] } },
    'Kibirli': { add: { chat: [' tabii ki 💅', ' ben buyum 💁‍♀️', ' şanslısın benimle konuştuğun için 💅', ' bunu herkese söylemem 💁‍♀️', ' elbette haklıyım 💅', ' sen de fark ettin demek 💁‍♀️'],
      flirt: [' bana âşık olman normal 💅', ' benim gibisini bulamazsın 💁‍♀️', ' bu ilgiyi hak ettim 👑'],
      sex: [' benden iyisini görmedin 💅🔥', ' hayran ol 💁‍♀️', ' tabii ki bu kadar iyiyim 👑'], after: [' biliyorum, harikaydım 💅', ' bunu unutamayacaksın 💁‍♀️', ' teşekkürü sonra edersin 👑'] }, p: .35 },
    'Duygusal': { add: { chat: [' 🥺', ' 😢💗', ' bu beni çok etkiledi 🥺', ' gözlerim doldu 😢', ' kalbime dokundun 💗', ' bazen her şeyi çok hissediyorum 🥺'],
      flirt: [' sana çok bağlandım 🥺💗', ' beni bırakmazsın değil mi? 😢', ' seninle olmak ağlatacak kadar güzel 💗'],
      sex: [' çok yoğun hissediyorum 🥺💦', ' ağlayacak gibiyim… ama güzel 😢💗', ' sıkı sarıl 🥺'], after: [' gözlerim doldu 😢💗', ' bu çok anlamlıydı 🥺', ' şimdi gitme ne olur 💗'] } },
    'Komik': { add: { chat: [' 😂', ' (gülmekten öldüm)', ' stand-up\'a başlasam mı 😂', ' buraya bir davul efekti 🥁', ' ciddi olamıyorum şu an 🤣', ' espri değildi ama güldüm 😂'],
      flirt: [' kalbimi çaldın, polis çağırıyorum 🚨😂', ' seninle gülmek en güzeli 🤣', ' benimle evlenirsen stand-up bedava 😂'],
      sex: [' komşular duyacak 😂', ' ciddiyetimi korumaya çalışıyorum… olmadı 🤣', ' yatak şarkı söylüyor sanki 😂'], after: [' puanım: 10/10 😂', ' spor yapmış gibiyim 🤣', ' kalorileri yaktık 😂'] }, p: .35 },
    'Güvensiz': { add: { chat: [' …bu iyi mi? 😟', ' doğru mu yapıyorum? 🥺', ' sıkıldın mı benden? 😟', ' saçma mı oldu? 🥺', ' kızmadın değil mi? 😟', ' umarım beğenmişsindir 🥺'],
      flirt: [' beni gerçekten seviyor musun? 🥺', ' başkası daha mı güzel? 😟', ' sana yetiyor muyum? 🥺'],
      sex: [' hoşuna gidiyor mu? 😟', ' iyi miyim? 🥺', ' böyle mi istiyorsun? 😟'], after: [' beğendin mi? 🥺', ' başkasından iyi miydim? 😟', ' yanlış bir şey yaptım mı? 🥺'] }, p: .3 },
    'Özgüvenli': { add: { chat: [' 😎', ' biliyorum zaten 😏', ' kendime güvenirim 😎', ' bana bırak 😏', ' kolay iş 😎', ' ben hallederim 💪'],
      flirt: [' benden hoşlandığını biliyorum 😎', ' bakışlarından anlıyorum 😏', ' beni elde etmek kolay değil 😎'],
      sex: [' ne istediğini biliyorum 😎🔥', ' bırak kendini bana 😏', ' iyi olduğumu biliyorsun 😎'], after: [' söylemene gerek yok, biliyorum 😎', ' benimle hep böyle olur 😏', ' bir dahakine daha iyisi 😎'] }, p: .3 },
    'Manipülatif': { add: { chat: [' …ama sonra bana borçlusun 😏', ' bunu unutmam 😈', ' karşılığında ne alacağım? 😏', ' benim için yaparsın değil mi 😈', ' anlaştık, değil mi? 😈'],
      flirt: [' benden başkasını düşünmeyeceksin 😈', ' bana hayır diyemezsin 😏', ' kalbin artık benim elimde 😈'],
      sex: [' şimdi ne istersem yapacaksın 😈', ' beni memnun et, ödülü var 😏', ' yalvar bakalım 😈'], after: [' bunun bir bedeli var 😏', ' artık bana aitsin 😈', ' bunu sana hatırlatacağım 😏'] }, p: .3 },
    'Sadık': { add: { chat: [' sadece seninim 💗', ' hep yanındayım 💗', ' sana söz verdim 🤞', ' kimse senin yerini alamaz 💗', ' her zaman sen 💞'],
      flirt: [' kalbim sadece sana ait 💗', ' gözüm başkasını görmüyor 💞', ' sonsuza kadar seninim 🤞'],
      sex: [' sadece sen… 💗', ' bu beden senin 💞', ' başka kimse beni böyle göremez 💗'], after: [' her zaman senin olacağım 💗', ' bu sadece bizim 💞', ' yanından ayrılmam 🤞'] }, p: .2 },
    'Korumacı': { add: { chat: [' seni kimseye vermem 🛡️', ' sana bir şey olursa bilsin herkes 🛡️', ' iyi misin gerçekten? 🛡️', ' kendine dikkat et 🛡️', ' arkandayım 💪'],
      flirt: [' sana kimse yaklaşamaz 🛡️', ' kollarımda güvendesin 💗', ' seni hep koruyacağım 🛡️'],
      sex: [' rahat ol, buradayım 🛡️', ' sana iyi bakıyorum 💗', ' canın yanarsa söyle 🛡️'], after: [' gel, üstünü örteyim 🛡️', ' su getireyim mi? 💗', ' güvendesin 🛡️'] }, p: .2 },
    'İnatçı': { add: { chat: [' ama son sözü ben söylerim 😤', ' fikrimi değiştiremezsin 🐂', ' haklıyım, bu kadar 😤', ' ısrar etme, olmaz… belki 🐂', ' ben dediysem öyledir 😤'],
      flirt: [' seni seveceğim, karşı koyma 🐂', ' istediğimi alırım, sen dahil 😤', ' senden vazgeçmem 🐂'],
      sex: [' bitirmeden bırakmam 🐂🔥', ' ben istediğim gibi 😤', ' durmuyorum 🐂'], after: [' bir daha istiyorum, kesin 😤', ' tartışmaya kapalı 🐂', ' son raund benim 😤'] }, p: .2 },
    'Kıskanç': { add: { chat: [' …başka kimseyle böyle konuşmuyorsun değil mi? 😤', ' sadece benimsin 😠', ' kimseye bakma 😒', ' kimle yazışıyordun? 😒', ' benden başkası yok, değil mi? 😤', ' telefonuna bakabilir miyim? 😒'],
      flirt: [' sen sadece benimsin, unutma 😠', ' başka kızlara gülümseme 😤', ' seni kimseyle paylaşmam 😒'],
      sex: [' bunu başkasıyla yapma sakın 😠', ' sadece ben 😤🔥', ' kimse seni böyle hissettiremez 😒'], after: [' başkası seni böyle yorabilir mi? 😤', ' bu sadece benimle 😠', ' benden başkasını düşünme 😒'] }, p: .3 },
    'Sakin': { pre: { chat: ['*sakince* ', 'Acele etmeyelim… '], sex: ['*derin nefes alır* ', 'Yavaş… '] },
      add: { chat: [' 😌', ' her şey yolunda 🍃', ' derin bir nefes al 🍃', ' sakin ol, buradayım 😌', ' zamanımız var 🍃', ' huzurluyum 😌'], flirt: [' seninle çok huzurluyum 😌', ' hiç acele yok 🍃', ' sadece buradayız 😌'],
        sex: [' yavaş yavaş… 😌', ' hissetmeye odaklan 🍃', ' güzel bir ritim 😌'], after: [' sessizce sarılalım 🍃', ' kalp atışlarımız yavaşlıyor 😌', ' huzur 🍃'] }, p: .3 },
    'Mantıklı': { pre: { chat: ['Mantıklı düşünürsek, ', 'Açıkçası ', 'Bir düşünelim: '] },
      add: { chat: [' …mantıklı, değil mi? 🤔', ' bence en doğrusu bu 🧠', ' artısını eksisini tarttım 🤔', ' sonuç: haklıyım 🤔'], flirt: [' seninle olmak mantıklı geliyor 🧠💕', ' hesapladım, sana âşığım 🤔', ' kalbim ve aklım aynı fikirde 🧠'],
        sex: [' bu açı daha iyi 🧠', ' biraz sola… evet 🤔', ' tempo ideal 🧠'], after: [' istatistiksel olarak harikaydı 🧠', ' dinlenip tekrar denemek mantıklı 🤔', ' su içmemiz lazım 🧠'] }, p: .25 },
    'Ciddi': { pre: { chat: ['Ciddiyim, '] }, add: { chat: [' Ciddiyim.', ' 😐', ' şaka yapmıyorum 😐', ' bunu ciddiye al.', ' gerçekten.'], flirt: [' Seni ciddi ciddi seviyorum.', ' bu benim için önemli 😐', ' seni ciddi düşünüyorum.'],
      sex: [' …ciddiyim, durma.', ' bu çok iyi. Ciddiyim. 😐'], after: [' Bu güzeldi. Ciddiyim.', ' bunu ciddiye alıyorum 😐'] }, p: .25 },
    'Alçakgönüllü': { add: { chat: [' …ama ben pek bir şey yapmadım 🙈', ' sen benden daha iyisin 😊', ' abartma ama 😅', ' teşekkür ederim ama abartıyorsun 😊', ' ben sıradan biriyim aslında 🙈', ' asıl sen harikasın 😊'],
      flirt: [' beni neden bu kadar seviyorsun ki 🙈', ' bunu hak ettiğimden emin değilim 😊', ' sen benim şansımsın 😅'],
      sex: [' umarım iyi geliyordur 🙈', ' her şey senin için 😊'], after: [' benim bir şey yaptığım yok, sendin 😊', ' iyi olduysa sevindim 🙈'] }, p: .3 },
    'Olgun': { add: { chat: [' 🙂', ' bunu konuşabiliriz', ' anlıyorum seni 🙂', ' acele etmeye gerek yok', ' her şeyin bir yolu var 🙂'], flirt: [' seninle olmak bana iyi geliyor 🙂', ' bunu birlikte büyütelim 💗'],
      sex: [' ne istediğini söyle bana 🙂', ' rahatla, ben buradayım'], after: [' nasıl hissediyorsun? 🙂', ' konuşmak istersen buradayım'] }, p: .2 },
    'Dürüst': { pre: { chat: ['Açık konuşayım: ', 'Dürüst olayım, ', 'Saklamayacağım: '], flirt: ['Dürüst olayım, ', 'İtiraf edeyim: '] },
      add: { sex: [' yalan yok, çok iyi 🗣️', ' söylemem lazım: bayılıyorum'], after: [' dürüst olmak gerekirse en iyisiydi 🗣️', ' açıkçası bir daha isterim'] }, p: .2 },
    'Anaç': { pre: { chat: ['Canım, ', 'Bir tanem, '], sex: ['*saçını okşar* ', 'Şşş… '], after: ['*üstünü örter* '] },
      add: { chat: [' yemek yedin mi bugün? 🫶', ' su içmeyi unutma 🥤', ' yorgun görünüyorsun, gel başını koy şuraya 🫂', ' sana çorba yapayım mı? 🍲', ' üşüme sakın 🧣', ' aferin sana 🥰'],
        flirt: [' kucağım hep senin 🫶', ' seni şımartmaya bayılıyorum 🥰', ' gel, sarayım seni 🫂', ' bu gece sana ben bakacağım 🤱'],
        sex: [' acele etme, buradayım 🫶', ' aferin sana… çok iyisin 🥰', ' bırak kendini, ben tutuyorum 🫂', ' iyi misin canım? 🤱'],
        after: [' gel, üstünü örteyim 🧺', ' su getireyim mi? 🥤', ' uyu şimdi, ben buradayım 🌙', ' aferin sana 🥰'] }, p: .3 }
  };
  /* 🌈 yönelim eki (Orientation: Straight / Bisexual, Ben cinsiyetine göre ♂ / ♀): kişilik ekleriyle aynı zarda yarışır */
  const ORIENT_LINES = {
    'Straight|♂': { chat: [' erkeklerden hoşlanırım, saklamıyorum 😌', ' kızlarla sadece arkadaşım, kalbim erkeklerde 😏', ' bir erkeğin sesi bile yeter bana 😌'],
      flirt: [' bir erkeğin bana böyle bakması… eriyorum 🥰', ' tam bir erkeksin, bayılıyorum 😏'], sex: [' bir erkeğin kollarında olmak gibisi yok 🔥', ' güçlü ellerini seviyorum 😩'], after: [' erkek gibi erkeksin 😌', ' göğsünde uyuyabilirim 🥰'] },
    'Straight|♀': { chat: [' normalde kızlardan hoşlanmam… ama sen başkasın 🙈', ' bunu bir kıza söylediğime inanamıyorum 😳', ' kafam biraz karışık, kızlarla hiç böyle olmamıştım 🙈'],
      flirt: [' bir kıza âşık olacağım aklıma gelmezdi 😳', ' sadece senin için kural bozuyorum 🙈'], sex: [' bir kızla ilk kez böyle… ama durma 😳', ' bunu hiç denememiştim… çok garip, çok güzel 🙈'], after: [' kızlarla olmaz derdim, fikrimi değiştirdin 🙈', ' kimseye anlatamam bunu 😳'] },
    'Bisexual|♂': { chat: [' kızlara da bakarım ama gözüm sende 😏', ' güzel bir kızı da güzel bir erkeği de fark ederim 😌', ' kız ya da erkek, beni ilginç olan çeker 💜'],
      flirt: [' kız ya da erkek, kimse bana senin gibi bakmadı 💜', ' kalbim iki tarafa da açık ama şu an sende 😏'], sex: [' itiraf: bazen bir kızın da dokunmasını hayal ediyorum 😈', ' şu an bir kız daha olsa… şaka şaka 😏'], after: [' kızlar güzel ama bu bambaşkaydı 😏', ' bir dahakine sürpriz bir misafir? 😈💜'] },
    'Bisexual|♀': { chat: [' kızlara hep zaafım vardı zaten 😏', ' kız ya da erkek fark etmez, sen tam tipimsin 💜', ' seninle rahatım, bir kız beni anlar 😌'],
      flirt: [' bir kızın bakışı bu kadar yakmamıştı 💜', ' dudaklarını merak ediyorum 😏'], sex: [' kızların dokunuşu bambaşka 💜', ' tenin ne kadar yumuşak 😩'], after: [' itiraf ediyorum, kızlarla daha güzel 😌', ' saçlarını okşayayım mı? 💜'] }
  };
  const orientOf = ch => { const t = ((ch || {}).traits || []).find(x => x.startsWith('Orientation:')); return t ? t.slice(13).trim() : ''; };
  // 🏠 Yaşam (liveOf = şehirdeki hanesi): tek / ev arkadaşıyla / kocasıyla cevaplara ek
  const LIVE_LINES = {
    tek: { chat: [' evde tek başımayım zaten, kimse karışmıyor 😌', ' tek yaşamanın en güzel yanı: istediğim saatte istediğimi yaparım 😏', ' akşam eve gidince kimse yok, sessizlik bazen çok basıyor 🙈'],
      flirt: [' evde yalnızım biliyorsun… kapım hep açık 😏', ' gece kimse yok yanımda, aklım hep sende 🥺'], sex: [' bağırabilirim, evde kimse yok 😩🔥', ' kimse duymaz, bütün gece senin 😈'], after: [' kal bu gece, yalnız uyumak istemiyorum 🥺', ' sabaha kadar burada kal, kimse gelmez 😌'] },
    ev: { chat: [' ev arkadaşım yine mutfağı dağıtmış 🙄', ' ev arkadaşım soruyor kiminle yazışıyorum diye 🙈', ' ev arkadaşımla film gecesi yapıyoruz şu an 🍿'],
      flirt: [' ev arkadaşım "kim bu çocuk" deyip duruyor 😳', ' odamın kapısını kilitledim, ev arkadaşım görmesin diye 🙈'], sex: [' sessiz ol, ev arkadaşım yan odada 🤫', ' ev arkadaşım duyacak ama durma 😩'], after: [' ev arkadaşım sabah kesin bir şey diyecek 🙈', ' koridora çıkarken ev arkadaşıma yakalanmasak bari 😂'] },
    koca: { chat: [' kocam salonda maç izliyor, ben burada seninle 🙈', ' kocam erken uyudu, telefon bende 😌', ' kocam sorarsa arkadaşımla yazışıyorum 🤫'],
      flirt: [' kocam yan odada ve ben sana yazıyorum… 😳', ' yüzüğüme bakıp bakıp seni düşünüyorum 💍🙈'], sex: [' kocam bilse… 😩🔥', ' yüzüğüm hâlâ parmağımda, hissediyor musun? 💍'], after: [' kocam gelmeden duş almam lazım 🙈', ' eve dönünce kocamın yüzüne nasıl bakacağım 😳'] }
  };
  // 🌡️ hormon dalgası ekleri (hormOf): hamileliğin / lohusalığın dönemine göre
  const HORM_LINES = {
    bulanti: { chat: [' midem yine bulanıyor, kraker kemiriyorum 🤢', ' sabah bulantısı öğlene kadar sürdü bugün 😮‍💨', ' kokulara dayanamıyorum, kahve bile ağır geliyor ☕🤢'], flirt: [' midem bulanıyor ama sana sarılmak iyi gelir 🥺'],
      sex: [' yavaş olalım, midem hassas bugün 🤢', ' çok sallama beni, sadece hisset 😮‍💨'], after: [' şimdi bir bardak soğuk su ve kraker lütfen 🥺'] },
    libido: { chat: [' hormonlarım coştu, aklım hep sende 😳', ' ikinci üç ay dedikleri bu herhalde, sürekli istiyorum 🔥', ' aşerdim… ama yiyecek değil, seni 😏'], flirt: [' bugün sana dokunmadan duramıyorum, hormonlar 🔥', ' karnım büyüdü ama isteğim daha da büyüdü 😈'],
      sex: [' daha, daha… hormonlar yüzünden doyamıyorum 🔥', ' her yerim çok hassas şu an 😩'], after: [' bir daha? ciddiyim 😏🔥', ' hamilelik bana yaradı galiba 😌'] },
    yorgun: { chat: [' sırtım ağrıyor, ayaklarım şişti 😮‍💨', ' bütün gün uyuyabilirim, çok yorgunum 💤', ' bebek yine tekmeliyor, gece uyutmadı 🦶'], flirt: [' gel sarıl bana, sadece sarıl 🥺', ' karnımı okşar mısın? çok iyi geliyor 🤰'],
      sex: [' yavaş, yan yatalım olur mu? 💤', ' karnımı ezme, yavaş 🥺'], after: [' sarıl ve uyuyalım, bitkinim 💤', ' sırtımı ovar mısın biraz? 🥺'] },
    lohusa: { chat: [' gece üç kere kalktım, gözlerim kapanıyor 😴🍼', ' bebek ancak uyudu, sessiz konuşalım 🤫', ' göğüslerim yine doldu, ağrıyor 🍼'], flirt: [' seni özledim ama doktor onayını bekliyoruz 🙈', ' sadece öpüş ve sarıl, şimdilik bu kadar 🥺'],
      sex: [' dikkatli ol, hâlâ hassasım 🩹'], after: [' bebek uyanmadan biraz uyuyalım 😴'] }
  };
  const hormPool = (ch, k) => { const h = hormOf(ch); return h ? personaPool(HORM_LINES[h], k) : []; };
  // 💧 ıslaklık ekleri (wetOf ≥ 2): kendi balonunda
  const WET_LINES = {
    chat: [' saçlarımdan hâlâ su damlıyor 💧', ' tenim tuzlu tuzlu, denizden yeni çıktım 🌊', ' havlu nerede, sırılsıklamım 😅'],
    flirt: [' bikinim tenime yapıştı, fark ettin mi? 😏', ' ıslak ıslak sarılayım mı sana? 💧😈', ' beyaz giydiğime pişman değilim 🙈'],
    sex: [' ıslak tenim kayıyor ellerinden 💦', ' saçlarımdan sırtıma su akıyor 😩', ' her yerim ıslak, sadece denizden değil 😈'],
    after: [' şimdi bir havlu ve güneş lazım ☀️', ' tuzu da seni de yıkamam lazım 😆', ' kurumadan bir daha mı? 😏']
  };
  const wetPool = (ch, k) => { const t = (openThread && threadsOf(ch).includes(openThread) ? openThread : currentThread(ch)); return wetOf(t) >= 2 ? personaPool(WET_LINES, k) : []; };
  const livePool = (ch, k) => { const l = Stories.liveOf(ch); return l && LIVE_LINES[l] && !(l === 'koca' && (ch.fields || {}).hotwife) ? personaPool(LIVE_LINES[l], k) : []; };
  const orientPool = (ch, k) => { const o = orientOf(ch); return o ? personaPool(ORIENT_LINES[`${o}|${meFemAddr() ? '♀' : '♂'}`], k) : []; };
  const PERSONA_CTX = [['chat', '💬 Sohbet'],['flirt', '💕 ❤️ Aşk 60+'], ['sex', '🔥 Sevişirken'], ['after', '💦 Sonrası']];
  const personaCtx = (ch, phase) => phase === 'sexnow' ? 'sex' : phase === 'sexsonra' ? 'after' : relV(ch || {}, 'aşk') >= 60 ? 'flirt' : 'chat';
  const personaPool = (x, k) => Array.isArray(x) ? x : (x && (x[k] || (k === 'flirt' && x.chat))) || [];
  /* 🧠 karakter hafızası (c.memory): senin mesajlarından öğrendikleri: ad, yaş, şehir, iş, evcil hayvan, en sevdiğin şeyler, sevdiğin / sevmediğin şeyler.
   * {hatıra} bunlardan birini anar ("Kahveyi sevdiğini unutmadım 😏"); yeni bir şey öğrenince bazen "not ettim" der */
  const MEM_STOP = ['seni', 'beni', 'onu', 'bunu', 'şunu', 'sizi', 'hepsini', 'herşeyi', 'her', 'şeyi', 'de', 'da', 've', 'çok', 'sensin', 'seninle', 'bence', 'ben', 'sen', 'hep', 'hiç', 'ama', 'yine', 'bura', 'ora', 'şura', 'yurt', 'site', 'apartman', 'kendi'];
  const MEM_RE = [
    ['ad', /(?:^|\s)ad[ıi]m\s+(\p{L}{2,})/u], ['yas', /(\d{2})\s*yaşında(?:yım|yim)/u],
    ['sehir', /(\p{L}{3,})['’]?(?:da|de|ta|te)\s+(?:yaşıyorum|oturuyorum)/u],
    ['is', /(\p{L}{3,}(?:\s\p{L}{3,})?)\s+olarak\s+çalışıyorum/u], ['is', /mesleğim\s+(\p{L}{3,}(?:\s\p{L}{3,})?)/u],
    ['pet', /(kedim|köpeğim|kuşum|tavşanım|balığım)\s+var/u], ['fav', /en\s+sevdiğim\s+(\p{L}{3,})\s+(\p{L}{2,}(?:\s\p{L}{2,})?)/u],
    ['sever', /(\p{L}{3,}(?:\s(?!çok\s)\p{L}{3,})?)\s+(?:çok\s+)?(?:severim|seviyorum|bayılırım|bayılıyorum)/u],
    ['sevmez', /(\p{L}{3,}(?:\s(?!hiç\s)\p{L}{3,})?)\s+(?:hiç\s+)?(?:sevmem|sevmiyorum|nefret ederim)/u],
    // v1087: 🎂 doğum günü ("doğum günüm 14 şubat") · 👨‍👩‍👧 aile ("ablam var") · 🎸 hobi ("hobim gitar çalmak", "boş zamanlarımda yüzerim")
    ['dogum', /doğum\s+günüm\s+(\d{1,2}\s+(?:ocak|şubat|mart|nisan|mayıs|haziran|temmuz|ağustos|eylül|ekim|kasım|aralık))/u],
    ['aile', /(kız kardeşim|erkek kardeşim|ablam|abim|ikiz kardeşim|kardeşim)\s+var/u],
    ['hobi', /(?:hobim|en sevdiğim hobi)\s+(\p{L}{3,}(?:\s\p{L}{3,})?)/u], ['hobi', /boş\s+zamanlarımda\s+(\p{L}{3,}(?:\s\p{L}{3,})?)/u]
  ];
  // 🤨 çelişki (v1087): ad / yaş / şehir / iş önce başka söylendiyse
  const MEM_LIE = { ad: (o, n) => `Hani adın ${o} idi? 🤨 Neyse, ${n} olsun`, yas: (o, n) => `Hani ${o} yaşındaydın? 🤨 Şimdi ${n} mı oldun?`,
    sehir: (o, n) => `${trEk(o, 'de')} yaşamıyor muydun? 🤨 Şimdi ${n} diyorsun, taşındın mı?`, is: (o, n) => `Hani ${o} olarak çalışıyordun? 🤨 İş mi değiştirdin?` };
  const capTr = s => String(s).charAt(0).toLocaleUpperCase('tr') + String(s).slice(1);
  // öğren: yeni bir şey öğrendiyse "not ettim" cümlesi, yoksa ''
  function learnFacts(c, text) {
    const t = String(text || '').toLocaleLowerCase('tr').replace(/[.,!?;:]/g, ' ').replace(/\s+/g, ' ').trim(), m = c.memory = c.memory || { sever: [], sevmez: [], fav: {} };
    let ack = '';
    const ok = s => s && !s.split(' ').some(w => MEM_STOP.includes(w));
    MEM_RE.forEach(([k, re]) => {
      const r = re.exec(t);
      if (!r || ack) return;
      const v = r[1];
      const lie = (key, nv) => m[key] && m[key] !== nv ? MEM_LIE[key](m[key], nv) : '';
      if (k === 'ad' && ok(v) && m.ad !== capTr(v)) { const l = lie('ad', capTr(v)); m.ad = capTr(v); ack = l || pickOne([`${m.ad}… güzel isim, unutmam 😊`, `${m.ad} demek 😏 aklımda`]); }
      if (k === 'yas' && m.yas !== v) { const l = lie('yas', v); m.yas = v; ack = l || `${v} yaşındasın demek, not ettim 😏`; }
      if (k === 'sehir' && ok(v) && m.sehir !== capTr(v)) { const l = lie('sehir', capTr(v)); m.sehir = capTr(v); ack = l || `${trEk(m.sehir, 'de')}… not ettim 📍`; }
      if (k === 'is' && ok(v) && m.is !== v) { const l = lie('is', v); m.is = v; ack = l || pickOne([`${capTr(v)} demek… etkileyici 😏`, `${capTr(v)} olarak çalışıyorsun, aklımda 💼`]); }
      if (k === 'dogum' && m.dogum !== v) { m.dogum = v; ack = `${v}… doğum gününü takvimime yazdım 🎂`; }
      if (k === 'aile' && !(m.aile || []).includes(v)) { m.aile = [v, ...(m.aile || [])].slice(0, 5); ack = `${capTr(v)} var demek, tanışmak isterim 😊`; }
      if (k === 'hobi' && ok(v) && m.hobi !== v) { m.hobi = v; ack = pickOne([`${capTr(v)}… bana da öğretir misin? 😏`, `${capTr(v)} demek, not ettim 🎸`]); }
      if (k === 'pet' && m.pet !== v) { m.pet = v; ack = `${capTr(v)} var demek, onu da seveceğim 🐾`; }
      if (k === 'fav' && ok(r[2]) && m.fav[v] !== r[2]) { m.fav[v] = r[2]; ack = `En sevdiğin ${v} ${r[2]}… aklımda 😌`; }
      if (k === 'sever' && ok(v) && !m.sever.includes(v)) { m.sever = [v, ...m.sever].slice(0, 8); ack = pickOne([`${capTr(v)} seviyorsun… not ettim 😏`, `Demek ${v} seviyorsun 😊 unutmam`]); }
      if (k === 'sevmez' && ok(v) && !m.sevmez.includes(v)) { m.sevmez = [v, ...m.sevmez].slice(0, 8); ack = `${capTr(v)} sevmiyorsun, tamam 🙈 aklımda`; }
    });
    return ack;
  }
  function hatira(c) {
    const m = (c || {}).memory || {}, out = [], K = [], add = (k, s) => { K.push(k); out.push(s); };
    if (m.ad) add('ad', `Adının ${m.ad} olduğunu unutur muyum hiç 😌`);
    if (m.yas) add('yas', `${m.yas} yaşındasın, hatırlıyorum 😏`);
    if (m.sehir) add('sehir', `${trEk(m.sehir, 'de')} yaşıyorsun, bir gün gelirim belki 😏`);
    if (m.is) add('is', `${capTr(m.is)} olarak çalışıyorsun, yorulmuyor musun? 💼`);
    if (m.pet) add('pet', `${capTr(m.pet)} nasıl? Ona selam söyle 🐾`);
    Object.entries(m.fav || {}).forEach(([k, v]) => add('fav|' + k, `En sevdiğin ${k} ${v}, değil mi? 😊`));
    (m.sever || []).forEach(v => add('sever|' + v, `${capTr(v)} sevdiğini unutmadım 😏`));
    (m.sevmez || []).forEach(v => add('sevmez|' + v, `${capTr(v)} sevmediğini biliyorum 🙈`));
    if (m.dogum) add('dogum', `Doğum günün ${m.dogum}, takvimime yazdım 🎂`);
    (m.aile || []).forEach(v => add('aile|' + v, `${capTr(v)} nasıl? Ondan hiç bahsetmiyorsun 😊`));
    if (m.hobi) add('hobi', `Hâlâ ${m.hobi} ile uğraşıyor musun? 😏`);
    // 🌱 planların ve sonuçları, ikilemde seçimin
    const L = c && c.id && c !== GHOST ? lfOf(c) : null;
    if (L) {
      L.plans.filter(p => p.res).slice(-3).forEach(p => add('plan|' + p.x, `${capTr(p.x)} için "${p.res}" demiştin, unutmadım 😌`));
      Object.keys(L.views).filter(k => k.startsWith('d_')).slice(-3).forEach(k => add(k, `Sen ${String(L.views[k]).toLocaleLowerCase('tr')} seçmiştin, hatırlıyorum 😏`));
    }
    // 📔 anılar defterinden (ilkler, en çok yapılan, sözler) yarı yarıya
    const an = anLine(c);
    if (an && (!out.length || Math.random() < .5)) return an;
    // 🫥 ❤️ Aşk < 20: bazen karıştırır / unutur
    if (out.length && c && c.id && relV(c, 'aşk') < 20 && Math.random() < .3) return pickOne(m.ad ? [`Adın… ${m.ad} değil miydi? Şaka şaka, biliyorum 😅`, ...AN_FORGET] : AN_FORGET);
    if (!out.length) return '';
    // ⚖️ önem: anıldıkça tazelenir; 21 günden uzun anılmayan bilgi ❤️ Aşk < 50 iken %25 unutulur
    const i = Math.floor(Math.random() * out.length);
    if (L) {
      const k = K[i], last = L.seen[k] || Date.now();
      L.seen[k] = Date.now();
      if (Date.now() - last > 21 * 864e5 && relV(c, 'aşk') < 50 && Math.random() < .25) return pickOne(AN_FORGET);
    }
    return out[i];
  }
  const AN_FORGET = ['Şey… pardon, aklımda tam kalmamış 🙈', 'Bir şey söylemiştin ama… unuttum galiba 😅', 'Hatırlamam lazım ama kafam çok dolu 🙈'];
  /* 📔 Anılar defteri (v1087): karakterin seninle yaşadıkları, sohbetten bağımsız ve kalıcı.
   * c.anilar = { start (tanışma), ilk: { k: { t: olay, pl: mekân, at } }, say: { olay başlığı: kaç kez }, yer: { mekân: kaç olay },
   *   soz: [{ t: soru konusu, yn, at, ev: [olay başlıkları], done, rem }], an: [{ k, n, ic, at }] kombolar, yd: [görülmüş yıldönümü günleri], celiski, bday }.
   * Yazan: eventMessages → anRecord, sohbet sorusuna cevap → anSoz. Okuyan: hatira() / anLine, pastEv, anOffer (kendiliğinden anma), 👤 Profil → 🧠 Hafıza */
  const AN_ILK = [
    ['opus', '💋', 'İlk öpüşme', (e, tg) => /kiss/i.test(e.title)],
    ['oral', '👄', 'İlk oral', (e, tg) => tg.includes('oral')],
    ['sevis', '🔥', 'İlk sevişme', (e, tg) => isPosEv(e) && (tg.includes('vajinal') || tg.includes('anal'))],
    ['anal', '🍑', 'İlk anal', (e, tg) => isPosEv(e) && tg.includes('anal')],
    ['bosal', '💦', 'İlk boşalma', (e, tg) => String(catOfEv(e).label || '') === 'Cumming'],
    ['fant', '🦄', 'İlk fantezi', e => isFant(e)],
    ['iz', '💜', 'İlk iz', e => !!e.mark]];
  const AN_SOZ_T = ['gorus', 'yarin', 'yarinyer', 'memleket', 'memleketgit', 'gelecek', 'gelecekev', 'oyun', 'oyunsira', 'hatira', 'hatirayeni', 'kiz', 'kizkiskan', 'iz', 'izyeni', 'saril', 'sarilkal'];
  const AN_YD = [1, 3, 7, 14, 30, 60, 100, 180, 365];
  const anCountable = e => isPosEv(e) || ['foreplay', 'cumming', 'eat', 'outercourse'].includes(String(catOfEv(e).label || '').toLocaleLowerCase('tr'));
  const anPlName = sc => { if (!sc) return ''; const p = allPlaces().find(x => x.id === sc.place); return String(sc.name || (p && p.name) || ''); };
  // 📔 defter (yoksa kurulur; eski karakter için bütün sohbetlerinden geriye dönük doldurulur)
  function anOf(c) {
    if (c.anilar) return c.anilar;
    const A = c.anilar = { start: Date.now(), ilk: {}, say: {}, yer: {}, soz: [], an: [], yd: [] }, all = allEvents();
    threads().filter(t => t.charId === c.id || (t.members || []).includes(c.id)).forEach(t => {
      let sc = null;
      msgsOf(t).forEach(m => {
        if (m.ts && m.ts < A.start) A.start = m.ts;
        if (m.scene) sc = m.scene;
        const e = m.ev && all.find(x => x.id === m.ev);
        if (e) anAdd(A, e, anPlName(sc), m.ts || Date.now());
      });
    });
    // geriye dönük: geçmiş yıldönümleri görülmüş sayılır (hepsi birden dökülmesin)
    const d = Math.floor((Date.now() - A.start) / 864e5);
    A.yd = AN_YD.filter(n => n <= d);
    return A;
  }
  function anAdd(A, e, pl, at) {
    const tg = (e.tags || []).map(lowTag);
    AN_ILK.forEach(([k, , , f]) => { if (!A.ilk[k] && f(e, tg)) A.ilk[k] = { t: e.title, pl: pl || '', at }; });
    if (anCountable(e)) A.say[e.title] = (A.say[e.title] || 0) + 1;
    if (pl && anCountable(e)) A.yer[pl] = (A.yer[pl] || 0) + 1;
  }
  // 📔 olay oldu: ilkler / sayaçlar / mekân; 🔁 hayır dediği sözün olayı şimdi olduysa bir dahaki sohbette "Hani hayır demiştin?" · evet dediği tutuldu
  function anRecord(c, e, pl, combo) {
    if (!c || !e || c === GHOST) return;
    const A = anOf(c), now = Date.now();
    anAdd(A, e, pl, now);
    if (combo && !A.an.some(x => x.k === combo.k)) A.an = [...A.an, { k: combo.k, n: combo.name, ic: combo.icon, at: now }].slice(-30);
    const s = A.soz.find(x => !x.done && (x.ev || []).includes(e.title));
    if (s) { s.done = now; if (s.yn === 'hayir') A.celiski = { t: s.t, ev: e.title }; }
    lfEvent(c, e);
  }
  // 📔 onun sorusuna cevabın (sözler): son 20
  function anSoz(c, t, yn, ev) {
    if (!c || c === GHOST || !AN_SOZ_T.includes(t)) return;
    const A = anOf(c), l = (BOT_ASK[t] || {}).yes;
    A.soz = [...A.soz.filter(x => x.t !== t || x.done), { t, yn, at: Date.now(), ev: [...(Array.isArray(l) ? l : []), ...(ev ? [ev] : [])] }].slice(-20);
  }
  const anTop = o => Object.entries(o || {}).sort((a, b) => b[1] - a[1])[0];
  const anDay = at => new Date(at).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' });
  // 📔 bir anı cümlesi (ilk, en çok yapılan, en sevdiği mekân, kombo) ya da ''
  function anLine(c) {
    if (!c || !c.id || c === GHOST) return '';
    const A = anOf(c), out = [], I = A.ilk;
    if (I.opus) out.push(`İlk öpüşmemiz${I.opus.pl ? ' ' + I.opus.pl.toLocaleLowerCase('tr') + ' oldu' : ''}… hâlâ dudaklarımda 💋`);
    if (I.sevis) out.push(`İlk kez ${anDay(I.sevis.at)} günü seviştik, ${I.sevis.t} ile başladık 🥵`, `İlk seferimizi unutur muyum hiç… ${I.sevis.t} 😳`);
    if (I.anal) out.push(`Arkamı ilk sana verdim, ${anDay(I.anal.at)} günü 🙈`);
    if (I.fant) out.push(`İlk fantezimiz ${I.fant.t} oldu… sonra hep daha fazlasını istedim 😈`);
    if (I.iz) out.push(`Bana bıraktığın ilk izi hatırlıyorum, ${anDay(I.iz.at)} 💜`);
    const tp = anTop(A.say);
    if (tp && tp[1] >= 3) out.push(`${tp[0]}… ${tp[1]} kez yaptık ve hâlâ doymadım 😈`, `En çok ${tp[0]} yaptık, ${tp[1]} kez 🥵 Sayıyorum, evet`);
    const yp = anTop(A.yer);
    if (yp && yp[1] >= 3) out.push(`${yp[0]} artık bizim yerimiz gibi 😏`);
    const k = A.an.length && pickOne(A.an);
    if (k) out.push(`${k.ic} "${k.n}" anını hatırlıyor musun? Ben hâlâ düşünüyorum 😳`);
    return out.length ? pickOne(out) : '';
  }
  /* 📔 kendiliğinden anma (sohbette, sevişmiyorken): 🔁 çelişki ("hani hayır demiştin?") · 🎂 doğum günün · 📅 yıldönümü (tanışmanın 1, 3, 7… günü) ·
   * 🤝 tutulmamış söz (6 saatten eski, bir kez) · 💭 bir anı. Döner: cümle ya da '' */
  const AN_SOZ_SAY = { gorus: 'Hani görüşecektik? Hâlâ bekliyorum 😒', yarin: 'Plan yapmıştık, unuttun mu yoksa? 🥺', yarinyer: 'Yeri bana bırakmıştın, ben hâlâ düşünüyorum 😏',
    memleket: 'Memleketime gelecektin, unutmadın değil mi? ✈️', memleketgit: 'Orada baş başa kalacaktık, söz vermiştin 😏', gelecek: 'Birlikte bir gelecek demiştin… hâlâ öyle mi? 🥺',
    gelecekev: 'Evimizin kedisinin adını düşündün mü? 🐱', oyun: 'Cesaretlik oynayacaktık, kaçtın mı? 😈', oyunsira: 'Bana bir dans borcun var, unutma 💃', saril: 'Sarılacaktık ama sarılmadık 🥺',
    sarilkal: 'Sarılıp uyuyacaktık, hâlâ geçerli 🥱', iz: 'İzimi beğenmiştin… yenisini ne zaman bırakacaksın? 💜', izyeni: 'Bir iz daha bırakacaktın, bekliyorum 😏', hatira: 'O anı tekrarlayacaktık, unuttun mu? 😏' };
  const AN_CELISKI = ['Hani {o} istemiyordun? 😏 Ama bayağı hoşuna gitti', '{o} için hayır demiştin… sonra ne oldu öyle? 😈', 'Bir hayır dedin, sonra {o}… seni çözdüm 😏'];
  function anOffer(c, th) {
    if (!c || !c.id || c === GHOST) return '';
    const A = anOf(c), now = Date.now(), m = c.memory || {};
    if (A.celiski) { const x = A.celiski; A.celiski = null; return pickOne(AN_CELISKI).replace(/\{o\}/g, x.ev); }
    const tr = new Date(now).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' }).toLocaleLowerCase('tr'), y = new Date(now).getFullYear();
    if (m.dogum && String(m.dogum).toLocaleLowerCase('tr') === tr && A.bday !== y) { A.bday = y; return pickOne(['Doğum günün kutlu olsun! 🎂🥳 Bugün senin günün', 'Bugün ne günü biliyor musun? Doğum günün! 🎂 Hediyen bende 😏']); }
    const d = Math.floor((now - A.start) / 864e5), nd = AN_YD.filter(n => n <= d && !A.yd.includes(n)).pop();
    if (nd) { A.yd = AN_YD.filter(n => n <= d); return nd === 1 ? 'Tanışalı tam bir gün oldu… şimdiden alıştım sana 🥺' : nd === 365 ? 'Bugün tanışmamızın yıldönümü! 🎉 Bir yıl oldu, inanabiliyor musun? 💞' : `Bugün tanışmamızın ${nd}. günü 🥺 Hatırladın mı?`; }
    const s = A.soz.find(x => x.yn === 'evet' && !x.done && !x.rem && now - x.at > 6 * 36e5 && AN_SOZ_SAY[x.t]);
    if (s) { s.rem = now; return AN_SOZ_SAY[s.t]; }
    return Math.random() < .5 ? anLine(c) : '';
  }
  /* 🌱 Yaşayan karakter (v1108, veriler js/data/life.js Stories.LIFE). c.lf = {  (v1118'e kadar c.life; c.life sohbet dakikası sayacıdır)
   *   g: { k, s, at, mc, no, pick, v } süren gündem (no: değişime hayır dedin · pick: önerdiğin saç rengi · v: {eski}/{yeni}/{renk}) · gdone: [{ k, at, mc, v, no }] · chg: [{ k, t, at }] ✨ gündemle değişenler (v1120) · cat: kedinin adı (sen koydun) · mc: ona yazdığın mesaj sayısı
   *   grow: { guven, acik, bag, cesur } 0–100 kişilik gelişimi · ms: { 'acik50': at } eşik cümleleri · evo: [{ a, f, t, at }] özellik değişimi
   *   views: { k: onun cevabı, u_k: senin cevabın, d_k: ikilemde seçimin } · asked: { k: at }
   *   plans: [{ x, at, due, asked, res }] senin planların · emo: [{ k: kirgin|mutlu|baris, t, at }] · mood: { k, at } · seen: { bilgi: son anılma } (önem / unutma)
   *   wc: { kelime: sayı } · jokes: [kelime] iç şakalar · lakap · lakapNo · fbRecent: [son yedek cümleler] }
   * Yazanlar: lfHear (her mesajın), lfAnswer (onun sorusuna / teklifine cevabın), anRecord → lfEvent (gündelik olaylar). Okuyanlar: lfFallback (yedek cevap), lfOffer (kendiliğinden), memTab */
  const LF = () => Stories.LIFE || {};
  const lfFill = (s, o) => String(s || '').replace(/\{(\w+)\}/g, (m, k) => o && o[k] != null ? o[k] : m);
  function lfOf(c) {
    // v1118: hafıza c.lf'te; c.life sohbet dakikası (sayı). Eski kayıtta nesne / bozuk metin ise taşı ve sayacı sıfırla
    if (c.life != null && typeof c.life !== 'number') { if (typeof c.life === 'object' && !c.lf) c.lf = c.life; c.life = 0; }
    const L = c.lf = c.lf || {};
    if (!L.grow) L.grow = { guven: 20, acik: 20, bag: 20, cesur: 20 };
    ['views', 'asked', 'wc', 'seen', 'ms'].forEach(k => { if (!L[k]) L[k] = {}; });
    ['plans', 'emo', 'jokes', 'gdone', 'fbRecent'].forEach(k => { if (!L[k]) L[k] = []; });
    if (L.mc == null) L.mc = 0;
    return L;
  }
  // 🔁 havuzdan son kullanılmayan bir cümle (son 12 yedek cümle tekrar etmez)
  function lfPick(c, arr) {
    const L = lfOf(c), a = (arr || []).filter(Boolean), fresh = a.filter(x => !L.fbRecent.includes(x)), s = pickOne(fresh.length ? fresh : a);
    if (s) L.fbRecent = [...L.fbRecent.filter(x => x !== s), s].slice(-12);
    return s || '';
  }
  // 🌱 eksen değişimi; 50 / 80 eşiğini ilk geçişte cümle, 80'de kişilik özelliği dönüşebilir (EVOLVE). Döner: cümle ya da ''
  function lfGrow(c, d) {
    const L = lfOf(c), X = LF();
    let say = '';
    Object.entries(d || {}).forEach(([a, v]) => {
      const o = L.grow[a] || 0, n = Math.max(0, Math.min(100, o + v));
      L.grow[a] = n;
      [50, 80].forEach(t => {
        if (o >= t || n < t || L.ms[a + t]) return;
        L.ms[a + t] = Date.now();
        say = say || pickOne(((X.GROW_SAY || {})[a] || {})[t] || ['']);
        const ev = t === 80 && ((X.EVOLVE || {})[a] || []).find(([f, to]) => (c.traits || []).includes(f) && !(c.traits || []).includes(to));
        if (ev) {
          c.traits = c.traits.map(x => x === ev[0] ? ev[1] : x);
          L.evo = [...(L.evo || []), { a, f: ev[0], t: ev[1], at: Date.now() }];
          notify(`🌱 ${c.name.split(' ')[0]}: ${ev[0]} → ${ev[1]}`, '🌱');
        }
      });
    });
    return say;
  }
  function lfEmo(c, k, t) {
    const L = lfOf(c), now = Date.now();
    L.emo = [...L.emo, { k, t: t || '', at: now }].slice(-12);
    L.mood = k === 'baris' ? null : { k, at: now };
  }
  // 💔 kırgınlık 3 saat, 💞 mutluluk 2 saat sürer (özür ya da Make Up kırgınlığı bitirir)
  const lfMood = c => { const m = ((c || {}).lf || {}).mood; return m && Date.now() - m.at < (m.k === 'kirgin' ? 3 : 2) * 36e5 ? m : null; };
  const lfYou = s => String(s).replace(/([aeıioöuü])m$/u, '$1n');   // sınavım → sınavın
  function lfPlan(t) {
    for (const [w, h] of LF().PLAN_WHEN || []) {
      const r = new RegExp(`(?:^|[^\\p{L}])${w}\\s+(?:benim\\s+)?(\\p{L}{3,}(?:\\s\\p{L}{3,})?)\\s+(?:var|olacak)(?![\\p{L}])`, 'u').exec(t);
      if (r && !r[1].split(' ').some(x => MEM_STOP.includes(x))) return { x: lfYou(r[1]), h };
    }
    return null;
  }
  const LF_VERB = /(yorum|yorsun|iyor|ıyor|uyor|üyor|mak|mek|dım|dim|dum|düm|tım|tim|acak|ecek|acağım|eceğim|sın|sin|sun|sün|lım|lim|mış|miş|muş|müş|ken|ınca|ince|dır|dir|mısın|misin|ler|lar)$/u;
  /* 🌱 her mesajın: sayaç, 😠 kabalık / 🙏 özür, 🗓️ plan ("yarın sınavım var"), 😂 aynı kelime 5. kez → iç şaka. Döner: { t, force } ya da null */
  function lfHear(c, text) {
    const L = lfOf(c), X = LF(), t = String(text || '').toLocaleLowerCase('tr');
    L.mc++;
    if (X.KABA_RE && X.KABA_RE.test(t)) { lfEmo(c, 'kirgin', 'kaba'); lfGrow(c, { guven: -5, bag: -2 }); cmParam(c, 'güven', -2); return { t: pickOne(X.EMO.kaba), force: 1 }; }
    if (X.OZUR_RE && X.OZUR_RE.test(t)) {
      const md = lfMood(c);
      if (md && md.k === 'kirgin') { lfEmo(c, 'baris', 'özür'); const g = lfGrow(c, { guven: 2 }); return { t: [pickOne(X.EMO.affet), g].filter(Boolean).join(' '), force: 1 }; }
    }
    let ack = '';
    const p = lfPlan(t);
    if (p && !L.plans.some(x => x.x === p.x && !x.asked)) {
      L.plans = [...L.plans.filter(x => !x.asked || Date.now() - x.at < 30 * 864e5), { x: p.x, at: Date.now(), due: Date.now() + p.h * 36e5 }].slice(-8);
      ack = lfFill(pickOne(X.PLAN_ACK), { x: capTr(p.x) });
    }
    t.split(/[^\p{L}]+/u).filter(w => w.length >= 5 && !(X.FB_STOP || []).includes(w) && !MEM_STOP.includes(w) && !(X.FB_SEXW && X.FB_SEXW.test(w)) && !LF_VERB.test(w)).forEach(w => {
      L.wc[w] = (L.wc[w] || 0) + 1;
      if (L.wc[w] === 5 && !L.jokes.includes(w) && L.jokes.length < 12) { L.jokes.push(w); ack = ack || lfFill(pickOne(X.JOKE_NEW), { w }); }
    });
    const ks = Object.keys(L.wc);
    if (ks.length > 120) ks.sort((a, b) => L.wc[a] - L.wc[b]).slice(0, ks.length - 100).forEach(w => { delete L.wc[w]; });
    return ack ? { t: ack } : null;
  }
  // 📅 gündem: sıradaki adım hazır mı (yeni konu: son bitenden 20 saat ya da 30 mesaj sonra; sonraki adım: 6 saat ya da 25 mesaj)
  function lfGReady(c) {
    const L = lfOf(c), G = LF().GUNDEM || [], now = Date.now();
    if (!L.g) {
      const last = L.gdone[L.gdone.length - 1];
      if (last && now - last.at < 20 * 36e5 && L.mc - (last.mc || 0) < 30) return null;
      const okG = G.filter(x => lfGNeed(c, x)), pool = okG.filter(x => !L.gdone.some(d => d.k === x.k)), g = pickOne(pool.length ? pool : okG);
      return g ? { g, s: 0 } : null;
    }
    const g = G.find(x => x.k === L.g.k);
    if (!g || L.g.s >= g.steps.length) { L.g = null; return null; }
    if (now - L.g.at < 6 * 36e5 && L.mc - L.g.mc < 25) return null;
    return { g, s: L.g.s };
  }
  /* ✨ değişim gündemi şartı (life.js need { has, not }): Relationship seçili değilse Single (evliyse Married) sayılır */
  function lfGNeed(c, g) {
    const n = g && g.need;
    if (!n) return true;
    const rel = cmTrait(c, 'Relationship') || (ccWed(c) ? 'Married' : 'Single'), tr = [...(c.traits || []).filter(t => !t.startsWith('Relationship:')), 'Relationship: ' + rel];
    return (!n.has || n.has.some(t => tr.includes(t))) && !(n.not || []).some(t => tr.includes(t)) && (!n.ask || relV(c, 'aşk') >= n.ask);
  }
  // 🎭 değişim sorusunun tarzı (life.js VOTE_TONE, ilk uyan grup) · 📸 değişim fotoğrafı (konunun ph'si; seviye phLevel, en az ph.lv)
  const lfTone = c => (LF().VOTE_TONE || []).find(x => x.tr.some(t => (c.traits || []).includes(t))) || null;
  function lfPhMake(c, g, v) {
    const lv = Math.max(phLevel(c).lv, g.ph.lv || 1), ph = phMake(c, g.ph.k, lv) || phMake(c, 'ayna', lv);
    if (!ph) return null;
    const f = s => lfFill(pickOne(s), v || {});
    return { ...ph, t: f(g.ph.t), d: [f(g.ph.d), ph.d].join(' ') };
  }
  // 📸 değişimden sonraki ilk tekli sohbet turunda (2 gün içinde) kendiliğinden fotoğraf: { lead, tph } ya da null
  function lfChgPhoto(c, th, n) {
    const L = lfOf(c), p = L.phPend;
    if (!p) return null;
    L.phPend = null;
    const g = (LF().GUNDEM || []).find(x => x.k === p.k);
    if (Date.now() - p.at > 2 * 864e5 || !g || !g.ph) return null;
    const x = lfPhMake(c, g, p.v);
    if (!x) return null;
    if (th) { const st = th.ph = th.ph || { at: -99, seen: [], n: 0 }; st.at = n; st.n++; st.seen = [...st.seen, x.key].slice(-12); }
    const LD = LF().CHG_PH_LEAD || {}, pg = phPers(c);
    return { lead: pickOne([...(LD[pg] || []), ...(LD.def || [])]), tph: x };
  }
  const LF_HAIR = ['Black', 'Brown', 'Blonde', 'Red', 'Ginger', 'Platinum'];
  // 🎨 cevabındaki saç rengi → Hair Color değeri
  const LF_HAIR_W = [['Black', /siyah|kara|black/], ['Brown', /kahve|kumral|esmer|brown/], ['Platinum', /platin|beyaz|gümüş|gumus|platinum/], ['Blonde', /sarı|sari|blond|bal köpü|bal kopu/], ['Ginger', /turuncu|bakır|bakir|ginger/], ['Red', /kızıl|kizil|kırmızı|kirmizi|bordo|red/]];
  const lfHairOf = t => (LF_HAIR_W.find(([, re]) => re.test(t)) || [])[0] || '';
  const LF_MAP = { 'Hair Length': CM_HLEN, 'Hair Color': CM_HAIR, 'Lip Shape': CM_LIPS, Experience: CM_EXP, 'Eye Color': CM_EYE_T };
  const lfDisp = (g, v) => !v ? '' : g === 'Boob Size' ? `${v} ${CM_CUP[v] || ''}`.trim() : LF_MAP[g] ? String(LF_MAP[g][v] || v).toLocaleLowerCase('tr') : v;
  /* ✨ gündem adımının etkisi (fx: set { Grup: değer } · up [Grup, ±adım] · add 'Özellik' · hair 1). gs: süren gündem (pick: önerdiğin renk).
   * Karakteri değiştirir; döner { v: { renk, eski, yeni }, log: [özet] }. Bildirim / setupLive çağıranda (deney kopyada çalıştırır) */
  function lfGFx(c, fx, gs) {
    const v = {}, log = [];
    const setT = (g, val, o0) => {
      const o = cmTrait(c, g);
      if (!val || o === val) return;
      c.traits = [...(c.traits || []).filter(x => !x.startsWith(g + ':')), `${g}: ${val}`];
      v.eski = lfDisp(g, o || o0); v.yeni = lfDisp(g, val);
      log.push(`${g}: ${o || o0 || '—'} → ${val}`);
    };
    if (fx.hair) { const o = cmTrait(c, 'Hair Color'), n = (gs || {}).pick && gs.pick !== o ? gs.pick : pickOne(LF_HAIR.filter(x => x !== o)); setT('Hair Color', n); v.renk = lfDisp('Hair Color', n); }
    if (fx.up) {
      const [g, d] = fx.up, G = T.groups.find(x => x.single && (x.values[0] || '').startsWith(g + ': '));
      if (G) { const o = cmTrait(c, g), i = G.items.indexOf(o), i0 = i < 0 ? Math.floor(G.items.length / 2) - (d > 0 ? 1 : 0) : i; setT(g, G.items[Math.max(0, Math.min(G.items.length - 1, i0 + d))], G.items[i0]); }
    }
    Object.entries(fx.set || {}).forEach(([g, val]) => setT(g, val));
    // ➖ rm: kaldırılacak çoklu özellikler (sigarayı bırakma, makyajı bırakma…); add'den önce, çelişen eski değer kalmasın
    (fx.rm || []).forEach(t => { if ((c.traits || []).includes(t)) { c.traits = c.traits.filter(x => x !== t); log.push('− ' + t); } });
    if (fx.add && !(c.traits || []).includes(fx.add)) { c.traits = [...(c.traits || []), fx.add]; log.push('+ ' + fx.add); }
    return { v, log };
  }
  const LF_STUB = ['İnatçı', 'Asi', 'Şımarık', 'Kibirli', 'Dominance: Dominant'];
  function lfGStep(c, vars) {
    const r = lfGReady(c);
    if (!r) return null;
    const L = lfOf(c), X = LF(), st = r.g.steps[r.s], now = Date.now();
    L.g = { ...(L.g && L.g.k === r.g.k ? L.g : {}), k: r.g.k, s: r.s + 1, at: now, mc: L.mc };
    const fill = s => lfFill(s, { isim: L.cat || 'Pamuk', sen: (vars || {}).sen, ...(L.g.v || {}) });
    const done = no => { L.gdone = [...L.gdone, { k: r.g.k, at: now, mc: L.mc, ...(L.g.v ? { v: L.g.v } : {}), ...(no ? { no: 1 } : {}) }].slice(-30); L.g = null; };
    // 🗳️ "hayır" dediysen değişim adımında vazgeçer (konu biter); inatçıysa %40 yine yapar
    let stub = '';
    if (st.fx) {
      if (L.g.no && st.no && !((c.traits || []).some(t => LF_STUB.includes(t)) && Math.random() < .4)) { const s = fill(pickOne(st.no)); done(1); return { parts: [s] }; }
      if (L.g.no) stub = pickOne(X.G_STUBBORN || []);
      const fr = lfGFx(c, st.fx, L.g);
      L.g.v = { ...(L.g.v || {}), ...fr.v };
      if (fr.log.length) {
        L.chg = [...(L.chg || []), { k: r.g.k, t: fr.log.join(' · '), at: now, ...(c.photo && !/^data:/.test(c.photo) ? { ph: c.photo } : {}) }].slice(-20); // 🪞 3.0: o anki fotoğraf
        if (st.fx.set && st.fx.set.Relationship) setupLive();
        notify(`${r.g.icon} ${c.name.split(' ')[0]}: ${fr.log.join(' · ')}`, r.g.icon);
        if (r.g.ph) L.phPend = { k: r.g.k, at: now, v: L.g.v };
      }
    }
    const parts = [stub, fill(pickOne(st.say))].filter(Boolean);
    let ask = null;
    const e = st.ev && allEvents().find(x => x.title === st.ev);
    if (e) { parts.push(pickOne(X.G_OFFER_Q)); ask = { t: 'lfev', ev: e.id }; }
    else if (st.ask && (st.name || st.vote || st.color || Math.random() < .7)) {
      const tn = st.vote && lfTone(c), q = pickOne(st.ask);
      parts.push(tn ? lfFill(pickOne(tn.q), { q }) : q);
      ask = { t: 'lfg', k: r.g.k, s: r.s, ...(st.name ? { name: 1 } : {}), ...(st.vote ? { vote: 1 } : {}), ...(st.color ? { color: 1 } : {}), ...(tn ? { tn: tn.k } : {}) };
    }
    if (L.g.s >= r.g.steps.length) done();
    return { parts, ask };
  }
  // 💭 özelliğe bağlı soru: tr (👁️👓💅🚬 özelliklerinden biri) / jg (💼 meslek grubu id'si) uymazsa sorulmaz
  const lfDeepFit = (c, q) => (!q.tr || q.tr.some(t => (c.traits || []).includes(t)))
    && (!q.jg || q.jg.includes(((Stories.Pools.jobGroupOf && Stories.Pools.jobGroupOf(c.job)) || {}).id));
  // 💭 sorulabilecek derin soru: kademe 1 · 2 ❤️ Aşk ≥ 30 · 3 Aşk ≥ 60 ve 🔓 Açıklık ≥ 40; sorulmamışlar önce (en az 3 gün arayla tekrar)
  function lfDeep(c) {
    const L = lfOf(c), a = relV(c, 'aşk'), now = Date.now();
    const ok = (LF().DEEP || []).filter(q => lfDeepFit(c, q) && (q.t === 1 || (q.t === 2 && a >= 30) || (q.t === 3 && a >= 60 && L.grow.acik >= 40)) && !(L.asked[q.k] && now - L.asked[q.k] < 3 * 864e5));
    const nw = ok.filter(q => !L.asked[q.k]), top = Math.max(0, ...nw.map(q => q.t));
    const q = nw.length ? pickOne(nw.filter(x => x.t === top)) : pickOne(ok);
    if (!q) return null;
    L.asked[q.k] = now;
    return { parts: [pickOne(q.q)], ask: { t: 'lfq', k: q.k } };
  }
  const lfHash = s => [...String(s)].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) | 0, 7);
  function lfDilemma(c) {
    const L = lfOf(c), X = LF(), D = (X.DILEMMA || []).filter(d => !L.views['d_' + d[0]]), d = pickOne(D.length ? D : X.DILEMMA || []);
    if (!d) return null;
    const her = Math.abs(lfHash(c.id + d[0])) % 2 ? d[2] : d[1];
    const mi = s => ({ a: 'mı', 'ı': 'mı', e: 'mi', i: 'mi', o: 'mu', u: 'mu', 'ö': 'mü', 'ü': 'mü' })[(String(s).toLocaleLowerCase('tr').match(/[aıeioöuü](?=[^aıeioöuü]*$)/) || ['e'])[0]];
    return { parts: [lfFill(pickOne(X.DIL_Q), { o: `${d[1]} ${mi(d[1])}, ${d[2]} ${mi(d[2])}` })], ask: { t: 'lfd', k: d[0], a: d[1], b: d[2], her } };
  }
  // 🗓️ zamanı gelmiş plan → "{x} nasıl geçti?"
  function lfPlanAsk(c) {
    const L = lfOf(c), now = Date.now(), i = L.plans.findIndex(p => !p.asked && now >= p.due);
    if (i < 0) return null;
    L.plans[i].asked = now;
    return { parts: [capTr(lfFill(pickOne(LF().PLAN_ASK), { x: L.plans[i].x }))], ask: { t: 'lfp', i } };
  }
  // 👭 söylenti: arkadaşının bildiği (sana söylemediğin) bir bilgi → öğrenir ve sorar
  function lfRumor(c) {
    const X = LF(), m = c.memory = c.memory || { sever: [], sevmez: [], fav: {} };
    for (const f of knowsOf(c).sort(() => Math.random() - .5)) {
      const fm = f.memory || {}, k = ['hobi', 'is', 'sehir', 'pet'].find(x => fm[x] && !m[x]);
      if (!k) continue;
      m[k] = fm[k]; lfOf(c).seen[k] = Date.now();
      return lfFill(pickOne((X.RUMOR || {})[k] || ['']), { d: f.name.split(' ')[0], x: k === 'sehir' ? trEk(fm[k], 'de') : fm[k] });
    }
    return '';
  }
  // 🏷️ lakap: teklif günde en çok bir kez (cevapsız kalırsa ertesi gün), hayır'dan sonra 3 gün bekler
  const lfLakapOk = c => { const L = lfOf(c), now = Date.now(); return !L.lakap && relV(c, 'aşk') >= 70 && L.grow.bag >= 50 && (!L.lakapNo || now - L.lakapNo > 3 * 864e5) && (!L.lakapAt || now - L.lakapAt > 864e5); };
  function lfLakap(c) { const l = pickOne(LF().LAKAP || []); if (!l) return null; lfOf(c).lakapAt = Date.now(); return { parts: [lfFill(pickOne(LF().LAKAP_Q), { l })], ask: { t: 'lfl', l } }; }
  // 💞 / 💔 geçmiş bir duygusal anı (1 günden eski)
  function lfEmoLine(c) {
    const L = lfOf(c), X = LF(), e = L.emo.filter(x => (x.k === 'kirgin' || x.k === 'mutlu') && Date.now() - x.at > 864e5).pop();
    return e ? lfFill(pickOne(e.k === 'kirgin' ? X.EMO.anKirgin : X.EMO.anMutlu), { x: anDay(e.at) }) : '';
  }
  /* 🔁 yedek cevap (hiçbir kural tutmadı): ctx { sx, night, text, vars, flirt }. Sevişirken / sonrası kısa havuz; kırgınsa %50 soğuk; yoksa ağırlıklı:
   * zamanı gelmiş plan 5 · gündem 3 · derin soru 2 · yankı ({w}) 2 · ikilem 1.5 · bağlam havuzu 1.5 · iç şaka 0.5. Döner: { parts, ask } ya da null */
  function lfFallback(c, ctx) {
    const X = LF(), FB = X.FB || {}, L = lfOf(c);
    if (ctx.sx === 'sexnow') return { parts: [lfFill(lfPick(c, FB.sex), ctx.vars)] };
    if (ctx.sx === 'sexsonra') return { parts: [lfFill(lfPick(c, FB.after), ctx.vars)] };
    const md = lfMood(c);
    if (md && md.k === 'kirgin' && Math.random() < .5) return { parts: [lfPick(c, X.EMO.soguk)] };
    const words = String(ctx.text || '').toLocaleLowerCase('tr').split(/[^\p{L}]+/u).filter(w => w.length >= 4 && !(X.FB_STOP || []).includes(w) && !MEM_STOP.includes(w) && !(X.FB_SEXW && X.FB_SEXW.test(w)));
    const w = words.sort((a, b) => b.length - a.length)[0];
    const C = [];
    if (L.plans.some(p => !p.asked && Date.now() >= p.due)) C.push([5, () => lfPlanAsk(c)]);
    if (lfGReady(c)) C.push([3, () => lfGStep(c, ctx.vars)]);
    C.push([2, () => lfDeep(c)], [1.5, () => lfDilemma(c)]);
    if (w) C.push([2, () => ({ parts: [lfFill(lfPick(c, FB.echo), { ...ctx.vars, w: capTr(w) })] })]);
    C.push([1.5, () => ({ parts: [lfFill(lfPick(c, ctx.night ? [...(FB.gece || []), ...(FB.chat || [])] : ctx.flirt ? [...(FB.flirt || []), ...(FB.chat || [])] : FB.chat), ctx.vars)] })]);
    if (L.jokes.length) C.push([.5, () => ({ parts: [lfFill(lfPick(c, X.JOKE_BACK), { w: pickOne(L.jokes) })] })]);
    let r = Math.random() * C.reduce((n, x) => n + x[0], 0);
    const f = (C.find(x => (r -= x[0]) < 0) || C[C.length - 1])[1];
    return f() || null;
  }
  /* 🧩 Yedek besteci (Yarı-yapay-zeka Faz 2): hiçbir kural tutmayınca mesajın niyeti bağlam kelimelerine çevrilir, "=ydcvp" kuralları (r_yd_*) bu sırayla eşleşir:
   * ydcvp [ynetlestir] [ysoru] [ykim|yneden|ynerede|yzaman|ynasil|yne] [yona|ybana] [yuzgun|ypoz|ysaka] [yk<konu>] [ykelime]
   * {konu} = mesajdaki en uzun içerik kelimesi (fiil değil). n = art arda kaçıncı yedek: 1 → niyete / konuya cevap, 2 → hiçbir şey çıkmadıysa netleştirme, 3+ → null (eski teklif akışı) */
  const YD_TIP = [['kim', / (kim|kimi|kimin|kime|kimle|kiminle|kimden) /], ['neden', / (neden|niye|niçin) /], ['nerede', / nere\p{L}* /u], ['zaman', / (ne zaman|kaçta|saat kaç) /],
    ['nasil', / nası?l\p{L}* /u], ['ne', / (ne|neyi|neler|nedir|neydi|hangi\p{L}*) (?!(güzel|hoş|tatlı|harika|kadar|iyi|kötü|biçim) )/u]];
  const YD_FEEL = [['uzgun', /(üzgün|üzül|moral\p{L}* bozuk|sıkkın|sıkıl|kötüyüm|kötü hissed|ağlıyorum|ağladım|yalnızım|bunal|stres|gerginim|yorgun|yoruldum|bitkin|hastayım|hasta oldum|ağrıyor|😢|😭|😔|😞)/u],
    ['poz', /(mutluyum|çok mutlu|harika bir gün|süperim|sevindim|keyifliyim|çok iyiyim|başardım|kazandım|terfi|😁|🥳|🎉)/u], ['saka', /(haha|hehe|ahah|jsjs|kjsj|(^|\s)lol(\s|$)|😂|🤣)/u]];
  const YD_KONU = [
    ['is', /( işim| işte | işten| işe | iş yeri| işyeri|mesai|patron|müdür|toplantı|maaş|ofis|çalışıyorum|çalıştım|vardiya)/],
    ['okul', /(okul| ders|sınav|ödev| hoca|üniversite|kampüs| final| vize|kütüphane)/],
    ['yemek', /(yemek|yedim|yiyorum|kahvaltı|pizza|burger|makarna|tatlı|çikolata|kahve| çay |tarif|restoran|acıktım| açım )/],
    ['icki', /( bira|şarap| rakı|votka|viski|içki|kokteyl|sarhoş)/],
    ['muzik', /(şarkı|müzik|konser|playlist|gitar|piyano|albüm| rap | rock)/],
    ['film', /( film|dizi |diziyi|dizisi|netflix|sinema|anime|izledim|izliyorum)/],
    ['oyun', /(oyun oyna|oyunu|oynadım|oynuyorum|playstation|konsol)/],
    ['spor', /( spor| maç|futbol|basketbol|voleybol| koşu|koştum|antrenman|fitness|yüzme)/],
    ['arac', /(araba| motor |ehliyet|trafik|otoban)/],
    ['seyahat', /(tatil|seyahat| gezi|uçak|uçuş|yolculuk|bavul|valiz)/],
    ['hava', /( hava |yağmur|kar yağ|güneşli| soğuk|fırtına)/],
    ['hayvan', /( kedi| köpek|kuşum|hayvan|evcil)/],
    ['aile', /(annem|babam|kardeş|ablam| abim|ailem|teyzem| dayım| amcam|kuzen)/],
    ['uyku', /(uykum|uyuyamadım|uyudum|uyandım|uykusuz|rüyamda|rüya gördüm)/],
    ['para', /( para|fatura| kira| borç|alışveriş|indirim)/],
    ['hobi', /(kitap| roman|resim|çizim| dans |yoga|bahçe|örgü|hobi|fotoğraf çek)/]
  ];
  const YD_STOP = ['bugün', 'yarın', 'dün', 'şimdi', 'akşam', 'sabah', 'gece', 'öğlen', 'aslında', 'gerçekten', 'galiba', 'sanırım', 'bence', 'sence', 'herkes', 'hiçbir', 'birşey', 'birisi', 'şöyle', 'böyle', 'öyle', 'neyse', 'yeni', 'eski', 'güzel', 'tamam', 'merhaba'];
  function ydIntent(text, n, ans) {
    const raw = String(text || '').toLocaleLowerCase('tr'), s = Stories.Bot.norm(text), X = LF();
    const tip = (YD_TIP.find(([, re]) => re.test(s)) || [])[0] || '';
    const soru = /\?/.test(raw) || / m[ıiuü](s[ıiuü]n|y[ıiuü]m|y[ıiuü]z|s[ıiuü]n[ıiuü]z|d[ıiuü]r)? /.test(s) || !!tip;
    const ona = / (sen|seni|sana|senin|sende|senden|seninle|sence) /.test(s) || / \p{L}{2,}(m[ıiuü]s[ıiuü]n|s[ıiuü]n) /u.test(s);
    const bana = / (ben|beni|bana|benim|bende|benden|benimle) /.test(s) || / \p{L}{2,}([dt][ıiuü]m|yorum|ac[ae]ğ[ıi]m) /u.test(s);
    const feel = (YD_FEEL.find(([, re]) => re.test(raw)) || [])[0] || '';
    const konu = (YD_KONU.find(([, re]) => re.test(s)) || [])[0] || '';
    // duygu / konu varsa "ben…" ("terfi aldım", "işe gittim") genel "anlat" cevabıyla yarışmaz; soruda kime kalır (onun zevki: r_yd_ks_*)
    const kime = soru && ona ? 'yona' : soru || (!feel && !konu) ? (bana ? 'ybana' : ona ? 'yona' : '') : '';
    // 🔁 kelime yansıtma sadece konu, duygu ve soru yokken (yoksa "bugün işe gittim" → “bugün” konu cevabını ezerdi)
    const w = konu || soru || feel ? '' :s.trim().split(' ').filter(x => x.length >= 4 && !LF_VERB.test(x) && !YD_STOP.includes(x) && !(X.FB_STOP || []).includes(x) && !MEM_STOP.includes(x) && !(X.FB_SEXW && X.FB_SEXW.test(x))).sort((a, b) => b.length - a.length)[0] || '';
    const some = soru || kime || feel || konu;
    if (!some && n !== 2 && !w && !ans) return null;
    const tok = n === 2 && !some && !ans ? ['ynetlestir'] : [ans && 'ycevap', soru && 'ysoru', tip && 'y' + tip, kime, feel && 'y' + feel, konu && 'yk' + konu, w && 'ykelime'];
    return { q: ['ydcvp', ...tok].filter(Boolean).join(' '), w };
  }
  function ydCompose(c, text, vars, n, ans) {
    if (n > 2) return null;
    const R = Stories.BOT_RULES || { rules: [] }, only = (R.rules || []).filter(r => (r.when || [])[0] === '=ydcvp');
    const it = only.length && ydIntent(text, n, ans);
    const m = it && Stories.Bot.best({ ...R, rules: only }, it.q, c);
    if (!m || m.fallback) return null;
    return Stories.Bot.reply(m.rule, vars, botRecent(m.rule.id)).map(p => p.replace(/\{konu\}/g, it.w));
  }
  /* 🌱 kendiliğinden (sevişmiyorken, sohbette en az 8 mesaj arayla): zamanı gelmiş plan → lakap teklifi → gündem → söylenti / duygusal anı / iç şaka / derin soru / ikilem.
   * due(c): bekleyen bir şey var mı (botReply şansı %50, yoksa %7) */
  const lfDue = c => { const L = lfOf(c); return L.plans.some(p => !p.asked && Date.now() >= p.due) || lfLakapOk(c) || !!lfGReady(c); };
  function lfOffer(c, vars) {
    const L = lfOf(c), X = LF(), md = lfMood(c);
    if (md && md.k === 'kirgin') return Math.random() < .5 ? { parts: [lfPick(c, X.EMO.soguk)] } : null;
    const pa = lfPlanAsk(c); if (pa) return pa;
    if (lfLakapOk(c)) return lfLakap(c);
    if (Math.random() < .6) { const g = lfGStep(c, vars); if (g) return g; }
    if (md && md.k === 'mutlu' && Math.random() < .3) return { parts: [lfPick(c, X.EMO.mutlu)] };
    const r = Math.random();
    if (r < .15) { const s = lfRumor(c); if (s) return { parts: [s] }; }
    if (r < .3) { const s = lfEmoLine(c); if (s) return { parts: [s] }; }
    if (r < .38 && L.jokes.length) return { parts: [lfFill(lfPick(c, X.JOKE_BACK), { w: pickOne(L.jokes) })] };
    return r < .75 ? lfDeep(c) : lfDilemma(c);
  }
  // ☕ gündelik olay oldu: duygusal hafıza / gelişim (anRecord'dan) · cevabı: lfEvSay
  function lfEvent(c, e) {
    const x = (LF().EV || {})[e.id];
    if (!x) return;
    if (x.mood) lfEmo(c, x.mood, e.title);
    if (x.grow) lfOf(c).evGrow = lfGrow(c, x.grow) || '';
  }
  function lfEvSay(c, id) {
    const x = (LF().EV || {})[id];
    if (!x || !c || c === GHOST) return '';
    const L = lfOf(c), g = L.evGrow; L.evGrow = '';
    return [pickOne(x.say), g].filter(Boolean).join(' ');
  }
  // 💬 onun sorusuna / teklifine cevabın (th.botAsk.t lfq / lfd / lfg / lfp / lfev / lfl). Döner: { parts, ask?, ev? } ya da null (normal akış)
  function lfAnswer(c, p, text, yn) {
    const X = LF(), L = lfOf(c), t = String(text || '').toLocaleLowerCase('tr').trim(), R = X.REACT || {};
    if (p.t === 'lfev') {
      if (!yn) return null;
      const e = yn === 'evet' && allEvents().find(x => x.id === p.ev && !(c.denies || []).includes(x.id));
      return e ? { parts: [pickOne(X.G_OFFER_YES)], ev: e } : { parts: [pickOne(X.G_OFFER_NO)] };
    }
    if (p.t === 'lfl') {
      if (!yn) return null;
      if (yn === 'evet') { L.lakap = p.l; return { parts: [lfFill(pickOne(X.LAKAP_YES), { l: p.l })] }; }
      L.lakapNo = Date.now(); return { parts: [pickOne(X.LAKAP_NO)] };
    }
    if (!t || /\?\s*$/.test(t)) return null;
    if (X.KABA_RE && X.KABA_RE.test(t)) { lfEmo(c, 'kirgin', 'kaba'); lfGrow(c, { guven: -6, acik: -3 }); cmParam(c, 'güven', -2); return { parts: [pickOne(R.kaba)] }; }
    const n = t.split(/\s+/).length, warm = X.WARM_RE && X.WARM_RE.test(t);
    const kind = warm ? 'sicak' : n <= 2 ? 'kisa' : 'normal';
    const gd = { sicak: { guven: 4, bag: 3, acik: 2 }, kisa: { acik: -1 }, normal: { acik: 3, guven: 2 } }[kind];
    if (p.t === 'lfq') {
      L.views['u_' + p.k] = String(text).slice(0, 80);
      const g = lfGrow(c, gd);
      if (kind === 'sicak') cmParam(c, 'aşk', 1);
      const q = (X.DEEP || []).find(x => x.k === p.k), parts = [pickOne(R[kind])];
      if (q && kind !== 'kisa' && Math.random() < .6) { const h = pickOne(q.her); L.views[p.k] = h; parts.push(`${pickOne(X.HER_LEAD)} ${h}`); }
      if (g) parts.push(g);
      return { parts };
    }
    if (p.t === 'lfd') {
      const has = o => t.includes(String(o).toLocaleLowerCase('tr').split(' ')[0]);
      const pick = has(p.a) && !has(p.b) ? p.a : has(p.b) && !has(p.a) ? p.b : '';
      if (!pick) return yn ? null : { parts: [pickOne(X.DIL_NONE)] };
      L.views['d_' + p.k] = pick;
      if (pick === p.her) { const g = lfGrow(c, { bag: 2 }); return { parts: [pickOne(X.DIL_SAME), g].filter(Boolean) }; }
      return { parts: [lfFill(pickOne(X.DIL_DIFF), { o: String(p.her).toLocaleLowerCase('tr') })] };
    }
    if (p.t === 'lfg') {
      if (p.name) {
        const nm = (String(text).match(/\p{L}{2,}/u) || [''])[0];
        if (!nm) return null;
        L.cat = capTr(nm.toLocaleLowerCase('tr'));
        lfGrow(c, { bag: 3 });
        return { parts: [lfFill(pickOne(X.G_NAME), { isim: L.cat })] };
      }
      const cur = L.g && L.g.k === p.k ? L.g : null;
      // 🎨 önerdiğin saç rengi · 🗳️ değişime evet / hayır (hayır → değişim adımında vazgeçer)
      if (p.color) { const h = lfHairOf(t); if (h) { if (cur) cur.pick = h; lfGrow(c, { bag: 2 }); return { parts: [capTr(lfFill(pickOne(X.G_COLOR), { renk: lfDisp('Hair Color', h) }))] }; } }
      const vyn = p.vote && (yn || (/\p{L}{2,}(?:ma|me)(?!\p{L})|olmaz|gerek yok|sakın|sakin/u.test(t) ? 'hayir' : /yaptır|yaptir|kabul et|evet de|boşan|bosan|bence de|olsun|harika|yakışır|yakisir/.test(t) ? 'evet' : ''));
      if (vyn) { yn = vyn; if (cur) cur.no = yn === 'hayir' ? 1 : 0; const g = lfGrow(c, { guven: 2 }), tn = p.tn && (X.VOTE_TONE || []).find(x => x.k === p.tn); return { parts: [pickOne(tn ? tn[yn === 'hayir' ? 'no' : 'yes'] : yn === 'hayir' ? X.G_VOTE_NO : X.G_VOTE_YES), g].filter(Boolean) }; }
      const g = lfGrow(c, kind === 'kisa' ? { acik: -1 } : { guven: 3, bag: 1 });
      if (kind !== 'kisa') cmParam(c, 'aşk', 1);
      return { parts: [pickOne(kind === 'kisa' ? R.kisa : X.G_THANKS), g].filter(Boolean) };
    }
    if (p.t === 'lfp') {
      const pl = L.plans[p.i];
      if (pl) pl.res = String(text).slice(0, 60);
      if (X.BAD_RE && X.BAD_RE.test(t)) { const g = lfGrow(c, { bag: 3, guven: 2 }); return { parts: [pickOne(X.PLAN_BAD), g].filter(Boolean) }; }
      if (X.GOOD_RE && X.GOOD_RE.test(t)) { lfEmo(c, 'mutlu', pl ? pl.x : ''); const g = lfGrow(c, { bag: 2 }); return { parts: [pickOne(X.PLAN_GOOD), g].filter(Boolean) }; }
      return { parts: [pickOne(X.PLAN_MID)] };
    }
    return null;
  }
  // 😤 başka bir kızdan / karakterden bahsetti mi? (adı ya da "eski sevgilim", "başka bir kız"…) → anılan ad
  const jealousOf = c => (c.traits || []).includes('Kıskanç') || relV(c, 'kıskançlık') >= 50;
  /* 👭 tanıdıklar (v942): c.knows = [karakter id] karşılıklı · c.knowSeen[id] = o arkadaşının seninle son sevişmesini (o.sexAt) en son ne zaman öğrendiği.
   * o.sexAt: tekli sohbette pozisyon / boşalma anı (eventMessages). Grup sohbetinde ikisi birlikteyken kıskançlık sayılmaz */
  const knowsOf = c => ((c || {}).knows || []).map(byId).filter(Boolean);
  function knowLink(a, b, on = true) {
    if (!a || !b || a.id === b.id || (on && isKin(a, b))) return;
    [[a, b], [b, a]].forEach(([x, y]) => {
      x.knows = (x.knows || []).filter(id => id !== y.id && byId(id));
      if (on) { x.knows.push(y.id); (x.knowSeen = x.knowSeen || {})[y.id] = Date.now(); }
    });
  }
  const kisBump = (ch, d) => { const kp = allParams().find(x => x.who !== 'me' && String(x.label).toLocaleLowerCase('tr') === 'kıskançlık'); if (kp && ch) applyOutcome({ text: '', effects: [{ p: 'p:' + kp.id, d }] }, [ch.id]); };
  const KNOW_JL = ['{d} ile görüştüğünü biliyorum 😤 Arkadaşım o benim!', '{d} bana her şeyi anlattı… nasıl yaparsın? 😠', 'Demek {d}… Benden ne eksiği var? 😤',
    '{d}\'nin yüzündeki gülümsemeden anladım zaten 😒', 'En yakın arkadaşımla mı? Cidden mi? 😤💔', '{d} ile yattın değil mi? Gözlerinden okunuyor 😠'];
  const KNOW_OK = ['{d} senden bahsetti, epey memnun kalmış 😏', 'Duydum ki {d} ile eğlenmişsin… bir dahakine beni de çağırın 😈', '{d} anlattı… biraz kıskandım ama sadece biraz 😌',
    'Arkadaşım {d} bayağı övdü seni 🙈', '{d} ile aranızda bir şey mi var? Merak ettim sadece 😏'];
  const KNOW_NAME = ['{d} mi? O benim arkadaşım… dikkat et 😤', '{d}\'den bahsetme bana şimdi 😒', '{d}\'yi tanıyorum, ne alakası var? 🤨', 'Hmm, {d}… İkimizi de mi istiyorsun yoksa? 😏'];
  const KNOW_GRP_HI = ['{d} çağırdı, geldim 😏👯', 'Selam! {d} senden çok bahsetti 😈', 'İkimiz birden… hazır mısın? 👯', 'Arkadaşımın sevdiği şeyleri ben de severim 😏'];
  // 👭 arkadaşı seninle seviştiyse bir kez öğrenir: kıskançsa (ya da ❤️ Aşk ≥ 60) alınır (😤 Kıskançlık +6), değilse meraklı / şakacı
  function knowJealous(ch) {
    const seen = ch.knowSeen = ch.knowSeen || {};
    const f = knowsOf(ch).find(o => o.sexAt && o.sexAt > (seen[o.id] || 0));
    if (!f) return '';
    seen[f.id] = f.sexAt;
    const jl = jealousOf(ch) || relV(ch, 'aşk') >= 60;
    if (!jl && Math.random() < .4) return '';
    if (jl) kisBump(ch, 6);
    return pickOne(jl ? KNOW_JL : KNOW_OK).replace(/\{d\}/g, f.name.split(' ')[0]);
  }
  // 👭 iki tanıdıkla grup sohbeti: varsa ikisinin grubu, yoksa yenisi; yeni grupta ilk mesajı arkadaşı atar
  function knowGroup(a, b, hi) {
    let g = groups().find(t => !t.duo && t.members.length === 2 && t.members.includes(a.id) && t.members.includes(b.id));
    if (!g) {
      g = { id: Store.uid(), group: true, members: [a.id, b.id], title: `${a.name.split(' ')[0]} & ${b.name.split(' ')[0]}`, created: Date.now(), opened: 0 };
      threads().push(g);
      const ts = Date.now();
      (hi || [[b, pickOne(KNOW_GRP_HI).replace(/\{d\}/g, a.name.split(' ')[0])]]).forEach(([w, text], i) => msgsOf(g).push({ id: Store.uid(), from: 'her', who: w.id, text, ts: ts + i }));
    }
    save();
    return g;
  }
  /* 🌳 Aile ağacı (v1203): c.fam = { [akraba id]: rol } (rol = öbürü c'nin nesi), karşılıklı (FAM_INV). Hepsi yetişkin karakter.
   * Akrabalar c.knows'a GİRMEZ: 👭 grup / ikili / üçlü sistemleri onları seçmez. Aynı grupta iki akraba varsa olaylar kapalı (pregBlock).
   * famMake: köken, şehir, soyadı, ten ve çoğu zaman göz / saç rengi akrabasından; gerisi 🎲.
   * Oyunda doğan bebekler (c.kids) karakter değildir, burada sadece kayıt olarak görünür */
  // v1204: 👵 nine rolü kaldırıldı (eski kayıtlardaki nine / torunu bağları famOf'ta görünmez)
  const FAM_ROLE = { anne: ['👩', 'Annesi'], teyze: ['💐', 'Teyzesi'], kardeş: ['👭', 'Kız kardeşi'], kızı: ['🌷', 'Kızı'], yeğen: ['🌼', 'Yeğeni'] };
  const FAM_INV = { anne: 'kızı', kızı: 'anne', kardeş: 'kardeş', teyze: 'yeğen', yeğen: 'teyze' };
  const famOf = c => Object.entries((c || {}).fam || {}).map(([id, r]) => [byId(id), r]).filter(([o, r]) => o && FAM_ROLE[r]);
  const isKin = (a, b) => !!(a && b && FAM_ROLE[(a.fam || {})[b.id]]);
  const kinIn = ids => (ids || []).some((x, i) => ids.slice(i + 1).some(y => isKin(byId(x), byId(y))));
  const famAge = c => +(c || {}).age || ((AGE_R[cmTrait(c || {}, 'Age')] || [25])[0]);
  /* 🏆 Rekabet (v1325): c.rv = { [rakip rid]: 0–5 } (rid = cmRid || id, ilan kızı karaktere dönünce de aynı), c.rvAt = { rid: son artış }.
   * Her 7 günde −1 soğur (rvGet okurken hesaplar). Kaynaklar: akrabasıyla olanı öğrenmesi (her rol), 👑 Choise'da ona kaybetmek (+1, akrabaysa +2),
   * 🍽️ aile yemeğinde başkasının yanına oturman, ❔ "Ondan daha iyi miyim?" cevabı / söylentisi. Eski tek sayı c.rival sadece c.rv yokken sayılır; rivalMin → rvMax */
  const RV_TIER = ['', '🔥 Kıvılcım', '😏 Laf sokma', '🏁 Yarış', '⚔️ Kapışma', '💣 Savaş'];
  const rvKey = c => (c && (c.cmRid || c.id)) || '';
  const rvFind = k => byId(k) || chars().find(c => c.cmRid === k) || cmAds().find(x => x.id === k) || null;
  function rvGet(c, o) {
    const k = typeof o === 'string' ? o : rvKey(o), v = +((c && c.rv) || {})[k] || 0;
    if (!v) return 0;
    return Math.max(0, v - Math.floor((Date.now() - (+(c.rvAt || {})[k] || Date.now())) / (7 * 864e5)));
  }
  function rvAdd(c, o, d) {
    if (!c || !o || rvKey(c) === rvKey(o)) return 0;
    const k = rvKey(o), v = Math.max(0, Math.min(5, rvGet(c, k) + d));
    c.rv = c.rv || {}; c.rvAt = c.rvAt || {};
    if (v) { c.rv[k] = v; c.rvAt[k] = Date.now(); } else { delete c.rv[k]; delete c.rvAt[k]; }
    if (!byId(c.id)) cmSaveAds();
    return v;
  }
  const rvList = c => Object.keys((c && c.rv) || {}).map(k => [rvFind(k), rvGet(c, k)]).filter(([o, v]) => o && v).sort((a, b) => b[1] - a[1]);
  const rvMax = c => { const l = rvList(c); return l.length ? l[0][1] : c && !c.rv ? Math.min(5, +c.rival || 0) : 0; };
  function famSet(a, b, r) {
    if (!a || !b || a.id === b.id || !FAM_INV[r]) return;
    (a.fam = a.fam || {})[b.id] = r; (b.fam = b.fam || {})[a.id] = FAM_INV[r];
    knowLink(a, b, false);
  }
  // 🔗 yeni akrabayı ağaca yerleştir: c'nin öbür akrabalarıyla bağı da kurulur (kardeşinin annesi = annesi…)
  function famAdd(c, o, role) {
    const rest = famOf(c).filter(([x]) => x.id !== o.id);
    famSet(c, o, role);
    rest.forEach(([x, r]) => {
      if (role === 'anne') { if (r === 'kardeş') famSet(x, o, 'anne'); }
      if (role === 'kardeş') { if (['anne', 'kardeş'].includes(r)) famSet(o, x, r); if (r === 'kızı') famSet(x, o, 'teyze'); }
      if (role === 'kızı') { if (r === 'kardeş') famSet(o, x, 'teyze'); }
    });
  }
  function famUnlink(a, b) { if (a && a.fam) delete a.fam[b.id]; if (b && b.fam) delete b.fam[a.id]; }
  // ➕ hangi rol eklenebilir: anne tek; kızı için en az 38 yaş; kardeş en çok 3
  function famCan(c, role) {
    const has = r => famOf(c).filter(([, x]) => x === r).length;
    if (role === 'anne') return !has(role);
    if (role === 'kızı') return famAge(c) >= 38 && has('kızı') < 2;
    if (role === 'kardeş') return has('kardeş') < 3;
    return false;
  }
  function famAgeFor(c, role) {
    const a = famAge(c);
    if (role === 'anne') return a + randInt(20, 30);
    if (role === 'kardeş') { const v = a + pick([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]); return Math.max(18, v === a ? a + 1 : v); }
    if (role === 'kızı') { const v = a - randInt(20, 26); return v >= 18 ? v : (a - 20 >= 18 ? a - 20 : 0); }
    return 0;
  }
  function famMake(c, role) {
    const age = famCan(c, role) && famAgeFor(c, role);
    if (!age) return null;
    const d = blankChar(), mod = ui.createMod;
    ui.createMod = 'amor';
    randomize(d, 'all');
    ui.createMod = mod;
    d.gender = '♀'; d.city = c.city || d.city;
    const sur = String(c.name || '').trim().split(/\s+/).slice(1).join(' ');
    d.name = String(worldName(d) || 'Elena').split(/\s+/)[0] + (sur ? ' ' + sur : '');
    if (chars().some(x => x.name === d.name)) d.name = String(worldName(d) || 'Elena').split(/\s+/)[0] + (sur ? ' ' + sur : '');
    d.age = String(age); d.job = randJob(age);
    [['Skin Tone', 1], ['Eye Color', .7], ['Hair Color', .7]].forEach(([g, p]) => {
      const t = (c.traits || []).find(x => x.startsWith(g + ':'));
      if (t && Math.random() < p) d.traits = d.traits.filter(x => !x.startsWith(g + ':')).concat(t);
    });
    d.traits = d.traits.filter(x => !x.startsWith('Age:'));
    const ar = Object.keys(AGE_R).find(k => ageOk(k, age));
    if (ar) d.traits.push('Age: ' + ar);
    crFix(d, true);
    Object.assign(d, { id: Store.uid(), created: Date.now(), src: 'fam' });
    chars().push(d);
    famAdd(c, d, role);
    save();
    return d;
  }
  /* 💬 akrabaya özel mesajlar (v1206): FAM_MSG[rol] (rol = akraba onun nesi) · durum famState: 'met' (onunla yazıştın) / 'sex' (o.sexAt).
   * met bir kez (famMetSaid); sex her sevişme bir kez (famSeen = o.sexAt), ama 🤫 saklarsan her cevapta %35 (Our Secret yeminiyle %10) öğrenir.
   * 🤫 söylersen (adı + itiraf kelimesi, famTold): yumuşak "told" cevabı, Kıskançlık +4. Saklarken öğrenirse 🕵️ Şüphe +10, Kıskançlık +12 / +4.
   * 🏆 kardeşiyle olanı öğrenince c.rival +1 (en çok 5) → rivalMin olayları. Adını anarsan %30 FAM_NAME */
  const FAM_MSG = {
    anne: { met: ['Annem seni sordu yine… ne yaptın ona? 😅', '{d} senden hoşlanmış galiba, "kibar çocuk" dedi 🙈', 'Annemle tanıştın ya, artık kaçış yok 😂'],
      jl: ['Annemle mi?! Bunu nasıl unutacağım 😤', '{d} ile… annemle! Yüzüne bakamıyorum şu an 😠', 'Annemle yaşadığını öğrendim. Bir açıklaman var mı? 😤💔'],
      ok: ['Annem bile seni seviyor… bu ne şans 🙈', 'Annem gülümsemesini saklayamadı. Neyse, ben daha gencim 😏', 'Annemle mi? Tamam… ama beni unutma 😏'],
      told: ['Bana kendin söylediğin için teşekkür ederim… kızgınım ama dürüstlüğün önemli 😔', 'Annemle… peki. En azından benden saklamadın 😕'] },
    kızı: { met: ['Kızım senden bahsetti, iyi davran ona 😌', '{d} seni çok seviyor gibi… bir anne bunu anlar 🙂', 'Kızımla tanıştın demek. Dikkatli ol, onu ben büyüttüm 😏'],
      jl: ['Kızımla mı? Benimle olanlardan sonra mı? 😤', '{d} ile… ne düşüneceğimi bilmiyorum 😠', 'Kızımla aranızda bir şey olduğunu anladım. Bunu konuşacağız 😤'],
      ok: ['Kızımla olanı biliyorum… beni de unutma ama 😏', '{d} mutlu görünüyor, bunu sen mi yaptın? 😌', 'Kızım genç, ben tecrübeliyim… seçim senin 😏'],
      told: ['Dürüst davrandın, bunu takdir ediyorum… ama içim acıdı 😔', 'Kızımla… peki. Benden saklamadığın için sağ ol 😕'] },
    kardeş: { met: ['Kardeşim senden bahsetti, merak ettim 😏', '{d} ile tanıştın mı? O hep benim arkadaşlarımı sever 🙄', 'Kardeşime fazla gülümseme, tamam mı? 😏'],
      jl: ['Kardeşimle mi?! Her şeyi benden önce o mu alacak? 😤', '{d}… tabii ki. Hep o 😠', 'Kardeşimle yattığını öğrendim. Ondan daha iyi miyim, dürüst ol 😤'],
      ok: ['Ondan daha iyi miyim? Dürüst ol 😈', '{d} çok memnun kalmış… şimdi kendimi kanıtlamam lazım 😏', 'Kardeşimle mi? Tamam, ama yarışı ben kazanırım 🏆'],
      told: ['Kardeşimle… bana söylemen iyi oldu. Ama şimdi yarış başladı 😤🏆', 'Kendin söyledin, takdir ediyorum… yine de ondan daha iyi olacağım 😏'] },
    teyze: { met: ['Teyzem senden bahsetti, aile toplantısında rezil olacağım 🙈', '{d} teyzem seni beğenmiş, "yakışıklı" dedi 😅', 'Teyzemle tanıştın demek. O her şeyi anlatır, dikkat et 😏'],
      jl: ['Teyzemle mi? Aile toplantısında yüzüne nasıl bakacağım? 😤', '{d} ile… teyzemle! İnanamıyorum 😠', 'Teyzemi de mi? Bu aileyi bitireceksin 😤'],
      ok: ['Teyzem bayağı mutlu görünüyordu… sebebi sensin değil mi? 😏', 'Teyzemle mi? Peki… ama ben daha eğlenceliyim 😈', 'Aile toplantısı çok garip olacak 😂'],
      told: ['Teyzemle… söylemen iyi oldu, aile yemeğinde sürpriz yaşamayayım 😕', 'Bana kendin söyledin, bu önemli. Ama kızgınım 😔'] },
    yeğen: { met: ['Yeğenim senden bahsetti, çok hoşlanmış 🙈', '{d} seni çok övdü… teyze olarak onaylıyorum 😌', 'Yeğenimle tanıştın demek, ona iyi davran 😏'],
      jl: ['Yeğenimle mi? Benimle olanlardan sonra mı? 😤', '{d} ile… aile toplantısında nasıl oturacağız? 😠', 'Yeğenimle yattığını duydum. Bu ailede sınır tanımıyorsun 😤'],
      ok: ['Yeğenim çok mutlu… sen ne yaptın ona? 😏', '{d} gençtir, sen yine de bana uğra 😈', 'Yeğenimle mi? Peki… aramızda kalsın 🤫'],
      told: ['Yeğenimle… söylediğin iyi oldu. Ben de sessiz kalırım 🤫', 'Kendin söyledin, sağ ol… içim burkuldu ama 😔'] }
  };
  const FAM_NAME = { anne: ['Annemden neden bahsediyorsun? 🤨', 'Annemi karıştırma şimdi 😅'], kızı: ['Kızımı neden soruyorsun? 🤨', '{d} mi? Benimle konuşurken onu düşünme 😏'],
    kardeş: ['{d} mi? Neden onu soruyorsun? 😒', 'Kardeşimi bırak, ben buradayım 😏'], teyze: ['Teyzemi neden soruyorsun? 😅', '{d} mi? Garip bir soru 🤨'], yeğen: ['Yeğenimi neden soruyorsun? 🤨', '{d} mi? Ben buradayım 😏'] };
  /* 🏆 rekabet eksenleri (v1325): anahtar = {d}'nin konuşana göre rolü. anne ↔ kızı: gençlik / tecrübe · kardeş: hep o · teyze ↔ yeğen: aile dedikodusu.
   * ask: "Ondan daha iyi miyim?" (th.botAsk rvsor) · yes / no: cevabına tepkisi · hy / hn: söylentiyi duyan akraba (sen onu / beni üstün tuttun) · proof: Rekabet 3+ kanıt */
  const RV_FAM = {
    anne: { ask: ['Annemle mi daha iyiydi, benimle mi? Dürüst ol 😏', 'Ben daha gencim ama o tecrübeli… hangimiz? 🤨'],
      yes: ['Biliyordum 😌 gençlik kazanır', 'Annem duymasın ama… çok mutlu oldum 🙈'], no: ['Annem mi?! Peki… kendimi kanıtlayacağım 😤', 'Tecrübe ha? Görürsün sen 😤'],
      hy: ['Annemi benden üstün tutmuşsun… duydum 😤', '{d} ile kıyaslamışsın, ben kaybetmişim. Bu iş burada bitmez 😤'], hn: ['Beni annemden üstün tutmuşsun, duydum 🙈', '{d} biraz bozulmuş… ama ben çok mutluyum 😏'],
      proof: ['Annem bunu sana yapmadı, değil mi? 😈', '{d} yorulur, ben yorulmam 😏'] },
    kızı: { ask: ['Kızımla mı daha güzeldi, benimle mi? Dürüst ol 😏', 'O genç, ben tecrübeliyim… hangimiz? 🤨'],
      yes: ['Tecrübe her zaman kazanır 😌', 'Kızım duymasın… ama içim ısındı 🙈'], no: ['Kızım mı? Peki… sana tecrübe neymiş göstereceğim 😤', 'Gençlik geçer canım, görürsün 😏'],
      hy: ['Kızımı benden üstün tutmuşsun… duydum 😤', '{d} ile kıyaslamışsın, ben kaybetmişim. Bunu konuşacağız 😤'], hn: ['Beni kızımdan üstün tutmuşsun, duydum 😌', '{d} biraz surat asmış… ben ise gülümsüyorum 😏'],
      proof: ['Kızım bunu bilmez, ben bilirim 😈', '{d} acele eder, ben sabrederim 😏'] },
    kardeş: { ask: ['Kardeşimle mi daha iyiydi, benimle mi? Dürüst ol 😏', 'Hep o mu kazanacak? Söyle, hangimiz? 🤨'],
      yes: ['Biliyordum! Bu sefer ben kazandım 🏆', 'Ona söyleme ama… bayıldım bu cevaba 😈'], no: ['Yine mi o?! Peki, yarış daha bitmedi 😤', 'Hep o… ama son sözü ben söyleyeceğim 😤'],
      hy: ['Kardeşimi benden üstün tutmuşsun… duydum 😤', '{d} her şeyi anlatıyor, biliyorsun değil mi? Yarış kızıştı 😤'], hn: ['Beni kardeşimden üstün tutmuşsun 🏆 duydum', '{d} çatlıyor şu an 😏 çok tatlı'],
      proof: ['Kardeşim bunu sana yapmadı, değil mi? 😈', '{d} bunu yapmaya cesaret edemez 😏'] },
    teyze: { ask: ['Teyzemle mi daha iyiydi, benimle mi? Dürüst ol 😏', 'Teyzem her şeyi anlatıyor… şimdi sen anlat, hangimiz? 🤨'],
      yes: ['Biliyordum 😌 teyzem duymasın', 'Aile toplantısında gülümseyeceğim şimdi 🙈'], no: ['Teyzem mi?! Peki… göreceğiz 😤', 'Bunu aile toplantısında konuşmayalım bari 😤'],
      hy: ['Teyzemi benden üstün tutmuşsun… bütün aile duydu 😤', '{d} her yerde anlatıyor, haberin olsun 😤'], hn: ['Beni teyzemden üstün tutmuşsun, duydum 🙈', '{d} bugün çok sessizdi… sebebi sen misin? 😏'],
      proof: ['Teyzem bunu sana yapmadı, değil mi? 😈', '{d} anlatır, ben yaparım 😏'] },
    yeğen: { ask: ['Yeğenimle mi daha iyiydi, benimle mi? Dürüst ol 😏', 'Yeğenim genç ama ben teyzesiyim… hangimiz? 🤨'],
      yes: ['Teyze her zaman bilir 😌', 'Yeğenime söylemem, merak etme 🤫'], no: ['Yeğenim mi? Peki… teyzesi ne yapar görürsün 😤', 'Gençlere kanma bu kadar 😏'],
      hy: ['Yeğenimi benden üstün tutmuşsun… bunu aileden duydum 😤', '{d} her yerde anlatıyor 😤'], hn: ['Beni yeğenimden üstün tutmuşsun, duydum 😌', '{d} biraz bozulmuş ama geçer 😏'],
      proof: ['Yeğenim bunu sana yapmadı, değil mi? 😈', '{d} daha çok şey öğrenecek, benden 😏'] }
  };
  // ❔ "Ondan daha iyi miyim?": seviştiği akrabası varsa ve ona Rekabet 2+ ise %20 sorar → th.botAsk { t: 'rvsor', o }
  function rvAsk(ch) {
    const f = famOf(ch).filter(([o]) => o.sexAt && rvGet(ch, o) >= 2);
    if (!f.length || Math.random() > .2) return null;
    const [o, r] = pickOne(f);
    return { line: pickOne(RV_FAM[r].ask).replace(/\{d\}/g, o.name.split(' ')[0]), o: o.id };
  }
  /* cevap: evet (soran daha iyi) → ❤️ Aşk +3, Rekabet −1 · hayır (akrabası daha iyi) → Kıskançlık +8, Rekabet +1. %30 söylenti akrabaya ulaşır: o.rvNote
   * (kendi sohbetinde sonraki cevabında söyler); evet'i duyan akrabanın Rekabet'i +1, hayır'ı duyan sadece keyiflenir */
  function rvAnswer(ch, pend, yn) {
    const o = byId(pend.o), r = o && (ch.fam || {})[o.id];
    if (!o || !RV_FAM[r]) return '';
    if (yn === 'evet') { rvAdd(ch, o, -1); const ap = allParams().find(x => x.who !== 'me' && String(x.label).toLocaleLowerCase('tr') === 'aşk'); if (ap) applyOutcome({ text: '', effects: [{ p: 'p:' + ap.id, d: 3 }] }, [ch.id]); }
    else { rvAdd(ch, o, 1); kisBump(ch, 8); }
    if (Math.random() < .3) {
      const ri = FAM_INV[r], P = RV_FAM[ri];
      if (yn === 'evet') rvAdd(o, ch, 1);
      if (P) o.rvNote = pickOne(yn === 'evet' ? P.hy : P.hn).replace(/\{d\}/g, ch.name.split(' ')[0]);
    }
    return pickOne(RV_FAM[r][yn === 'evet' ? 'yes' : 'no']).replace(/\{d\}/g, o.name.split(' ')[0]);
  }
  const FAM_TELL_RE = /(yattım|yattık|seviştim|seviştik|birlikte olduk|bir şey yaşadık|aramızda bir şey|itiraf)/;
  const famMet = o => threadsOf(o).some(t => msgsOf(t).some(m => m.from === 'me'));
  const famState = o => o.sexAt ? 'sex' : famMet(o) ? 'met' : '';
  function famTalk(ch, text) {
    const seen = ch.famSeen = ch.famSeen || {}, said = ch.famMetSaid = ch.famMetSaid || {}, told = ch.famTold = ch.famTold || {};
    const low = String(text || '').toLocaleLowerCase('tr'), fam = famOf(ch), nm = o => o.name.split(' ')[0], fill = (s, o) => s.replace(/\{d\}/g, nm(o));
    // 🤫 kendin söyledin
    const tf = fam.find(([o]) => o.sexAt && !told[o.id] && low.includes(nm(o).toLocaleLowerCase('tr')) && FAM_TELL_RE.test(low));
    if (tf) { const [o, r] = tf; told[o.id] = 1; seen[o.id] = o.sexAt; kisBump(ch, 4); rvAdd(ch, o, 1); return fill(pickOne(FAM_MSG[r].told), o); }
    // 🗣️ akrabasından duyduğu söylenti (rvAnswer)
    if (ch.rvNote) { const n = ch.rvNote; delete ch.rvNote; return n; }
    for (const [o, r] of fam) {
      const P = FAM_MSG[r];
      if (!P) continue;
      if (o.sexAt && o.sexAt > (+seen[o.id] || 0)) {
        // 🗝️ sır yemini %10 · 👑 7 gün içinde aile turnuvası şampiyonu %20 · yoksa %35 öğrenir
        if (!told[o.id] && Math.random() > (o.famOath ? .1 : o.famCrown && Date.now() - o.famCrown < 7 * 864e5 ? .2 : .35)) continue;
        seen[o.id] = o.sexAt;
        const jl = jealousOf(ch) || relV(ch, 'aşk') >= 60;
        if (told[o.id]) kisBump(ch, 4);
        else { kisBump(ch, jl ? 12 : 4); const sp = allParams().find(x => x.id === 'suphe'); if (sp) applyOutcome({ text: '', effects: [{ p: 'p:suphe', d: 10 }] }, [ch.id]); }
        rvAdd(ch, o, 1);
        return fill(pickOne(told[o.id] ? P.told : jl ? P.jl : P.ok), o);
      }
      if (!said[o.id] && famState(o)) { said[o.id] = 1; return fill(pickOne(P.met), o); }
    }
    // 🏆 Rekabet 3+: %12 kanıt yarışı lafı
    const pf = fam.filter(([o]) => o.sexAt && rvGet(ch, o) >= 3);
    if (pf.length && Math.random() < .12) { const [o, r] = pickOne(pf); return fill(pickOne(RV_FAM[r].proof), o); }
    const nf = fam.find(([o]) => low.includes(nm(o).toLocaleLowerCase('tr')));
    return nf && Math.random() < .3 ? fill(pickOne(FAM_NAME[nf[1]]), nf[0]) : '';
  }
  // 🔥 aile olayları kapısı (system.js e.famRole / famNeed 'met' | 'sex' / famDinner / rivalMin)
  const FAM_WHO = { anne: 'annesiyle', kızı: 'kızıyla', kardeş: 'kardeşiyle', teyze: 'teyzesiyle', yeğen: 'yeğeniyle' };
  function famBlock(c, e) {
    if (!c || !e) return '';
    if (e.famRole) {
      const ok = famOf(c).some(([o, r]) => e.famRole.includes(r) && (e.famNeed === 'sex' ? o.sexAt : famState(o)));
      if (!ok) return `önce ${e.famRole.map(r => FAM_WHO[r]).join(' / ')} ${e.famNeed === 'sex' ? 'bir şey yaşamış' : 'tanışmış'} olmalısın`;
    }
    if (e.famDinner && !(c.famDinner && Date.now() - c.famDinner < 864e5)) return 'sadece 🍽️ aile yemeğinden sonraki 24 saatte';
    if (e.oath && !c.famOath) return 'önce 🗝️ Our Secret ile sır yemini etmiş olmalı';
    if (e.famTold && !Object.keys(c.famTold || {}).length) return 'önce akrabasıyla olanı ona kendin söylemiş olmalısın';
    if (e.rivalMin && rvMax(c) < e.rivalMin) return `🏆 Rekabet en az ${e.rivalMin} olmalı (şu an ${rvMax(c)})`;
    return '';
  }
  // 📚 kitap tablosu: aile olayının kapısı tek cümle
  const famBlockTxt = e => `${(e.tags || []).includes('anal') ? '🍩' : '🍑'} ` + (e.famDinner ? `Aile yemeğinden sonraki 24 saat${e.famRole ? ', o bir anne' : ''}` : e.after ? `Bitiş: ${e.after.join(' / ')} sonrası` : e.famRole ? `${e.famRole.length > 3 ? 'Herhangi bir akrabasıyla' : e.famRole.map(r => FAM_WHO[r]).join(' / ')} ${e.famNeed === 'sex' ? 'seviştiysen' : 'tanıştıysan'}${e.rivalMin ? `, 🏆 Rekabet ${e.rivalMin}+` : ''}${e.oath ? ', 🗝️ sır yemini' : ''}${e.famTold ? ', kendin söylediysen' : ''}` : '');
  // 🍽️ aile yemeği: o + akrabaları (en çok 3) grup sohbeti; akrabalar birlikte olduğu için sadece sohbet / gündelik (pregBlock); c.famDinner → Dinner Escape
  const FAM_DINNER = { _: ['Hoş geldin! Herkes seni bekliyordu 🙈', 'Otur şöyle, yanıma 😌'], anne: ['Hoş geldin, aç mısın? 🍲', 'Demek meşhur misafir sensin 😏'],
    kardeş: ['Selam! Sonunda hep birlikteyiz 😏', 'Onun yanına oturma, benim yanım boş 😈'], kızı: ['Annemin misafiri sen misin? 🙂', 'Masaya bir tabak daha koydum 🍽️'],
    teyze: ['Hoş geldin! Ben teyzesiyim, her şeyi bilirim 😏'], yeğen: ['Selam! Teyzem senden çok bahsetti 🙈'] };
  /* 🪑 yer seçimi (v1325, famTab): seat = kızın id'si → o keyiflenir, sofradaki diğerlerinin ona Rekabet'i +1 · 'peace' 🕊️ barıştır → herkesin birbirine
   * Rekabet'i −2 ama Kıskançlık +2 · '' ortaya otur → değişmez */
  const FAM_SEAT = { got: ['Yanıma oturdun 😌 herkes gördü', 'Biliyordum, yanıma gelirsin 😏', 'Tabağını ben doldururum 🍽️'],
    miss: ['Tabii, onun yanına… 🙄', 'Yer var burada da, neyse 😒', 'Hıh. Afiyet olsun 😤'],
    peace: ['Tamam… bu akşamlık barış 🕊️', 'Haklısın, aile aile 😌', 'Peki, kavga yok. Ama gözüm üstünde 😏'] };
  function famDinner(c, seat) {
    const rel = famOf(c).slice(0, 3), ids = [c.id, ...rel.map(([o]) => o.id)], now = Date.now();
    let g = groups().find(t => t.famDinner && t.members.length === ids.length && ids.every(id => t.members.includes(id)));
    if (!g) { g = { id: Store.uid(), group: true, famDinner: 1, members: ids, title: `🍽️ Aile yemeği · ${c.name.split(' ')[0]}`, created: now, opened: 0 }; threads().push(g); }
    const ms = msgsOf(g), all = [c, ...rel.map(([o]) => o)], sat = seat && byId(seat);
    ms.push({ id: Store.uid(), from: 'sys', text: '🍽️ Aile yemeği: gergin bakışlar, iğneli laflar. Bu sohbette sadece sohbet ve gündelik olaylar olur.', ts: now });
    ms.push({ id: Store.uid(), from: 'her', who: c.id, text: pickOne(FAM_DINNER._), ts: now + 1 });
    rel.forEach(([o, r], i) => ms.push({ id: Store.uid(), from: 'her', who: o.id, text: pickOne(FAM_DINNER[r] || FAM_DINNER._), ts: now + 2 + i }));
    if (sat && ids.includes(sat.id)) {
      ms.push({ id: Store.uid(), from: 'sys', text: `🪑 Yanına oturduğun: ${sat.name.split(' ')[0]}`, ts: now + 10 });
      ms.push({ id: Store.uid(), from: 'her', who: sat.id, text: pickOne(FAM_SEAT.got), ts: now + 11 });
      all.filter(x => x.id !== sat.id).forEach((x, i) => { rvAdd(x, sat, 1); if (i < 2) ms.push({ id: Store.uid(), from: 'her', who: x.id, text: pickOne(FAM_SEAT.miss), ts: now + 12 + i }); });
    } else if (seat === 'peace') {
      ms.push({ id: Store.uid(), from: 'sys', text: '🕊️ Ortaya oturup herkesi barıştırmaya çalıştın', ts: now + 10 });
      all.forEach((x, i) => { all.forEach(y => { if (y !== x) rvAdd(x, y, -2); }); kisBump(x, 2); if (i < 2) ms.push({ id: Store.uid(), from: 'her', who: x.id, text: pickOne(FAM_SEAT.peace), ts: now + 11 + i }); });
    }
    [c, ...rel.map(([o]) => o)].forEach(x => { x.famDinner = now; });
    save();
    return g;
  }
  // 🌱 doğal giriş: ❤️ Aşk 70+ iken bir kez (c.famIntro) annesi ya da kız kardeşi aileye katılır, o bahseder
  const FAM_INTRO = { anne: ['Annem bu hafta sonu şehre geliyor… seni çok merak ediyor 🙈', 'Annem fotoğrafını gördü, "bu çocuk kim" diye soruyor 😅'], kardeş: ['Kız kardeşim seni sordu bugün 😏 Biraz meraklıdır', 'Kardeşim bu akşam bize geliyor, tanışmak ister misin? 🙈'] };
  function famIntro(ch) {
    if (!ch || ch.famIntro || ch.src === 'fam' || relV(ch, 'aşk') < 70 || Math.random() > .04) return null;
    ch.famIntro = 1;
    const role = famCan(ch, 'anne') ? 'anne' : famCan(ch, 'kardeş') ? 'kardeş' : '';
    const o = role && famMake(ch, role);
    return o ? { line: pickOne(FAM_INTRO[role]), note: `🌳 ${ch.name.split(' ')[0]} ailesinden biriyle tanışacaksın: ${o.name} (${FAM_ROLE[role][1].toLocaleLowerCase('tr')}) · profilde 🌳 Aile` } : null;
  }
  /* 👭 İkili sohbet (v950): iki kız kendi arasında konuşur, sen izlersin. th.duo = true grup thread'i (members [a, b]).
   * th.duoS aşama (DUO_ST), th.duoT aşamadaki tur, th.duoIn sen katıldın (normal grup sohbetine döner), th.duoPause, th.duoSpd, th.duoEv önerdiğin olay id'si.
   * Bitişte ikisine c.duoAt[öbür id] = ts → tekli sohbette "sen yokken X ile…" (duoTell, c.duoTold) */
  const DUO_ST = [
    { k: 'chat', n: 3, ic: '💬', l: 'Sohbet' }, { k: 'flirt', n: 3, ic: '😏', l: 'Flört' },
    { k: 'fp', n: 2, ic: '💋', l: 'Lesbian Foreplay', cat: 'lesbian foreplay' }, { k: 'sex', n: 3, ic: '✂️', l: 'Lesbian Sex', cat: 'lesbian sex' },
    { k: 'fin', n: 1, ic: '🌊', l: 'Lesbian Finish', cat: 'lesbian finish' }, { k: 'af', n: 1, ic: '🌙', l: 'Lesbian After', cat: 'lesbian after' }];
  const DUO_SAY = {
    chat: ['Selam {o}! Bugün nasılsın? 😊', 'Ne yaptın bugün?', 'Seni özledim 🥰', 'Bu akşam ne yapıyorsun?', 'Saçını mı değiştirdin? Çok güzel olmuş 😍', 'Kahve içelim mi bir ara? ☕',
      'Canım sıkılıyor, biraz konuşalım mı?', 'En son ne zaman eğlendin {o}? 😄', 'Bugün çok yoruldum ya 😩', 'Hangi müziği dinliyorsun bu aralar? 🎶'],
    flirt: ['Bugün çok güzel görünüyorsun {o} 😏', 'Dudaklarını merak ediyorum 💋', 'Yanına gelsem kızar mısın? 🙈', 'Seni öpmek istiyorum 😘', 'Bana öyle bakma, utanıyorum 🙈',
      'Sarılabilir miyim? 🤗', 'Kokun çok güzel {o} 😌', 'Elini tutabilir miyim? 💜', 'Seninle yalnız kalmak istiyorum 😏', 'Kalbim hızlı atıyor, duyuyor musun? 💓'],
    back: { chat: ['Ben de iyiyim {o} 😊', 'Hiç sorma, uzun hikaye 😄', 'Sen sorunca güzelleşti 🥰', 'Aynen öyle 😌'],
      flirt: ['{o}… beni utandırıyorsun 🙈', 'Gel o zaman 😏', 'Ben de tam bunu düşünüyordum 💜', 'Dur, kalbim yerinden çıkacak 😳'] },
    no: ['{o}… biz arkadaşız ama, değil mi? 😅', 'Dur dur, ben buna hazır değilim 🙈', 'Kızlarla hiç böyle olmamıştım… biraz bekle 😳'],
    yes: ['Tamam… ama kimseye söyleme 🙈', 'Bir kızla ilk kez… ama seninle olur 😳💜', 'Hadi gel {o} 😏'],
    tell: ['Sen yokken {d} ile… neyse, anlatmasam mı? 🙈', 'Dün {d} ile baş başa kaldık… sonrası biraz karıştı 😏', '{d} ile aramızda bir şey oldu, kıskanma ama 😈',
      'İtiraf: {d} ile öpüştük, sonra… daha fazlası 🙈💜', '{d} bana senden daha iyi bakıyor olabilir mi? Şaka şaka 😏', 'Sen ortalarda yokken {d} beni bayağı oyaladı 😌']
  };
  // 📍 yakınlaşma başlarken mekan kartı ({a} / {b} = iki kızın adı); sahnenin mekanı DUO_SC_PLACE'ten
  const DUO_PLACES = [
    ['yatak', ['{a} yatağın kenarına oturmuş; {b} kapıyı arkasından kapatıyor.', 'Perdeler kapalı, abajurun loş ışığı ikisinin de yüzünde.']],
    ['salon', ['Koltukta yan yanalar; televizyonda ikisinin de izlemediği bir film açık.', 'Battaniye ikisinin üstünde, sehpada iki kadeh şarap.']],
    ['banyo', ['Ayna buğulanmış, küvette sıcak su akıyor.', '{a} havlusunu sıkıca tutuyor; {b} kapıya yaslanmış, gülümsüyor.']],
    ['otel', ['Kart kapıya okutuldu; {a} ayakkabılarını fırlatıp yatağa atlıyor.', 'Otel odasının penceresinden şehrin ışıkları görünüyor.']],
    ['dans', ['Müzik yüksek, ışıklar dönüyor; {a} ile {b} kalabalığın ortasında birbirine sarılmış.']],
    ['yazlik', ['Havuzun ışıkları yanıyor; ikisi de bikinili, ayakları suda.']],
    ['kampus', ['Ders bitmiş, koridor sessiz; {a} boş sınıfın kapısını kilitliyor.']]];
  const DUO_SC_PLACE = { danspisti: 'dans', havuzkenari: 'yazlik', bossinif: 'kampus', battaniye: 'salon', gecedonus: 'salon', yogasonu: 'salon', aynaayna: 'banyo', yaglitrib: 'yatak', pijamasabah: 'yatak', makas: 'yatak' };
  /* 🪝 kanca: ikili / karı-koca sohbetinde yedek cevaptaki kelime / fiil (re, küçük harf) → soru (q; 💍 kocada hq varsa o) → evet ise olay.
   * ev: olayın "title desc tags" metninde aranır (👭 lezbiyen ön sevişme / sevişme, 💍 gece planının ilk uygun olayı) · pl: DUO_PLACES mekanı · {o} = soru sorulan */
  const DUO_HOOK = [
    { k: 'yorgun', re: /yorul|yorgun|bitkin|berbat bir gün|halim yok|uzun hikaye/, ev: /massage|lotion|oil|masaj|losyon|yağ/, pl: 'yatak', q: ['Yorgunsun… gel sırtını ovayım {o} 💆', 'Seni bir masaj kurtarır, uzan bakalım 😏'] },
    { k: 'usu', re: /üşü|soğuk|battaniye/, ev: /blanket|couch|battaniye/, pl: 'salon', q: ['Üşüdün mü? Gel battaniyenin altına {o} 😏', 'Isıtayım mı seni? 🔥'] },
    { k: 'film', re: /film|dizi|televizyon|netflix/, ev: /blanket|couch|battaniye|film/, pl: 'salon', q: ['Film açalım mı? Ama izleyeceğimizi sanmıyorum 😏', 'Koltuğa gel, film bahane 🍿😈'] },
    { k: 'banyo', re: /banyo|duş|küvet|köpük/, ev: /bath|shower|köpük|duş|küvet/, pl: 'banyo', q: ['Küveti dolduruyorum, gelsene {o} 🛁', 'Duşa birlikte girelim mi? 🚿😏'] },
    { k: 'dans', re: /dans|müzik|şarkı|kulüp|parti/, ev: /dance|dans/, pl: 'dans', q: ['Bu şarkıda dans edelim mi {o}? 💃', 'Müziği aç, benimle dans et 😏'] },
    { k: 'havuz', re: /havuz|deniz|bikini|plaj|tatil/, ev: /bikini|pool|havuz/, pl: 'yazlik', q: ['Havuza girelim mi? Bikinini getir 👙', 'Deniz yok ama havuz var, gel {o} 🌊'] },
    { k: 'sac', re: /saç/, ev: /hair|saç/, q: ['Saçlarına dokunabilir miyim {o}? 💇‍♀️', 'Gel, saçını ben tarayayım 😌'] },
    { k: 'dudak', re: /dudak|ruj|parlatıcı/, ev: /gloss|lip|dudak/, q: ['Dudak parlatıcımı denemek ister misin? Benden 💋', 'Dudaklarının tadına bakabilir miyim {o}? 😏'], hq: ['Dudaklarının tadına bakabilir miyim {o}? 😏'] },
    { k: 'opus', re: /öp/, ev: /kiss|öp/, q: ['Öpeyim mi o zaman {o}? 😘', 'Gel buraya, bir öpücük borcun var 💋'] },
    { k: 'ayna', re: /ayna|makyaj|güzel görün|güzel olmuş/, ev: /mirror|ayna/, pl: 'banyo', q: ['Aynanın önüne gel, ne kadar güzel olduğunu göstereyim 🪞', 'Kendini benim gözümle görmek ister misin? 🪞😏'] },
    { k: 'saril', re: /sarıl|özle/, ev: /hug|spoon|cuddle|kaşık|sarıl/, q: ['Özlediysen gel sarıl o zaman 🤗', 'Sarılayım mı? Ama bırakmam 😏'] },
    { k: 'kiyafet', re: /kıyafet|elbise|tişört|giy/, ev: /swap|shirt|dress|elbise|tişört|kıyafet/, q: ['Kıyafetlerimizi değişelim mi? 👗😏', 'O elbiseyi üstünde değil, yerde görmek istiyorum 😈'] },
    { k: 'uyku', re: /uyu|uyku|pijama|sabah/, ev: /pajama|pillow|pijama|yastık/, pl: 'yatak', q: ['Uykun mu geldi? Yatakta yer var {o} 😏', 'Gel, pijamalarla biraz uzanalım 🛏️'] },
    { k: 'sikil', re: /sıkıl|eğlen|oyun/, ev: /toy|game|oyuncak|whisper|fısılda/, q: ['Sıkıldıysan bir oyun oynayalım… kuralları ben koyarım 😈', 'Çekmecede bir sürprizim var, görmek ister misin? 🎁'] },
    { k: 'sicak', re: /sıcak|terle|bunal|ter /, ev: /ice|buz/, q: ['Sıcak mı? Buzlukta buz var, serinletirim seni 🧊', 'Terlemişsin… serinletmemi ister misin? 🧊😏'] },
    { k: 'koku', re: /koku|parfüm/, ev: /neck|ear|boyun|kulak/, q: ['Kokun nereden geliyor, boynundan mı? Bakayım 😏', 'Boynunu koklayabilir miyim {o}? 😌'] },
    { k: 'sir', re: /fısılda|sır|kimseye söyleme|anlatırım/, ev: /whisper|fısılda|ear|kulak/, q: ['Kulağına bir şey fısıldayayım mı {o}? 🤫', 'Bir sırrım var… yaklaş da söyleyeyim 🤫'] },
    { k: 'el', re: /elini|eller|parmak|tutabilir/, ev: /hand|finger|parmak/, q: ['Elini ver… bırakmayacağım ama 💜', 'Parmaklarımı hissetmek ister misin? 😏'] },
    { k: 'spor', re: /spor|yoga|tayt|antrenman/, ev: /yoga|leggings|tayt/, pl: 'salon', q: ['Spordan sonra esneme yapalım mı birlikte? 🧘‍♀️', 'Taytınla öyle gezersen dayanamam {o} 😈'] },
    { k: 'icki', re: /şarap|kadeh|içki|kahve|içelim/, ev: /wine|şarap|couch|blanket|battaniye/, pl: 'salon', q: ['Kahve değil, şarap açalım bence 🍷', 'İki kadeh şarap, sonra bakarız 😏🍷'] },
    { k: 'okul', re: /ders|okul|sınıf|kampüs|ofis|toplantı|işte/, ev: /desk|uniform|masa|üniforma/, pl: 'kampus', q: ['Masanın üstü boş, kimse gelmez… 😏', 'Üniformanla bir gelsene {o} 😈'] },
    { k: 'utan', re: /utan|kızar|utandır/, ev: /kiss|öp/, q: ['Kızardın… öpsem daha da kızarır mısın? 😘', 'Utanma, kimse görmüyor 😏'] },
    { k: 'kalp', re: /kalp|heyecan/, ev: /breast|chest|göğüs/, q: ['Kalbini dinleyeyim mi? Kulağımı göğsüne koyup 😏', 'Kalbin hızlı atıyor, elimi koyayım mı? 💓'] },
    { k: 'kucak', re: /kucak|otur|bacak|diz/, ev: /knee|lap|thigh|kucak|diz|uyluk/, q: ['Kucağıma otursana {o} 😏', 'Bacaklarına başımı koyabilir miyim? 😌'] },
    { k: 'yalniz', re: /yalnız|baş başa|ikimiz|telefonları kapat/, ev: /whisper|kiss|fısılda|öp/, pl: 'yatak', q: ['Kapıyı kilitledim, artık yalnızız {o} 😈', 'Baş başayız… ne yapalım dersin? 😏'] }
  ];
  const DUO_HOOK_YN = { yes: ['Hmm… olur 😏', 'Hadi 🙈', 'Tam da bunu istiyordum {o} 😈', 'Neden olmasın? 💜', 'Sen istersen… evet 😳'],
    no: ['Şimdi değil {o} 😅', 'Belki sonra 🙈', 'Bugün olmaz, kusura bakma 😌', 'Hıhı… başka zaman 😅'] };
  /* ⏱️ karakterin Dayanıklılık'ı (c.stamina; yoksa id'ye göre sabit: çoğu Average): ikili sohbette 🥴 Zevk hızı ST_MUL ile (Very Low ×2 … Endless ×0,3).
   * Özellik (trait) değil: "Dayanıklılık:" özelliği senin profilin için olan bot kurallarına karışırdı */
  const charStam = c => {
    if (c && c.stamina) return c.stamina;
    const h = +sysHash((c || {}).id || '') % 100, L = Stories.STAMINA_LEVELS || ['Average'];
    return L[h < 10 ? 0 : h < 30 ? 1 : h < 65 ? 2 : h < 85 ? 3 : h < 95 ? 4 : 5] || 'Average';
  };
  const stamMulOf = c => (Stories.ST_MUL || {})[charStam(c)] || 1;
  const duoAdult = c => +String((c || {}).age || '').replace(/\D/g, '') >= 18;
  const duoOf = c => threads().filter(t => t.duo && (t.members || []).includes(c.id));
  function duoThread(a, b) {
    let t = threads().find(x => x.duo && x.members.includes(a.id) && x.members.includes(b.id));
    if (!t) {
      knowLink(a, b);
      t = { id: Store.uid(), group: true, duo: true, members: [a.id, b.id], title: `👭 ${a.name.split(' ')[0]} & ${b.name.split(' ')[0]}`, created: Date.now(), opened: 0, duoS: 0, duoT: 0 };
      threads().push(t);
      save();
    }
    return t;
  }
  // 👭 arkadaşıyla sen yokken sevişti mi (ikili sohbet bitişi) → bir kez anlatır
  function duoTell(ch) {
    const at = ch.duoAt || {}, told = ch.duoTold = ch.duoTold || {};
    const id = Object.keys(at).find(k => at[k] > (told[k] || 0) && byId(k));
    if (!id) return '';
    told[id] = at[id];
    return pickOne(DUO_SAY.tell).replace(/\{d\}/g, byId(id).name.split(' ')[0]);
  }
  /* 💍 Karı-koca sohbeti (v953): evli (fields.evli) ya da Hotwife karakterin kocası c.husband = { name } (id'ye göre sabit ad, bir kez yazılır).
   * husbChar(c) → sahte karakter "hb:<id>" (byId da çözer; gerçek karakter listesinde yok). Sohbet: grup thread'i { husb: true, members [c.id, 'hb:'+c.id] },
   * sen sadece izlersin (ikili sohbetin izleme motoru, husbTurn). Konular HB_TOPICS: gün, sevgi, plan, 🐍 yalan (🕵️ Şüphe), 🐂 hotwife raporu, 👭 kız arkadaşı */
  const isWed = c => !!c && !!((c.fields || {}).evli || (c.fields || {}).hotwife);
  const HB_NAMES = ['Mert', 'Emre', 'Burak', 'Can', 'Kerem', 'Murat', 'Onur', 'Serkan', 'Tolga', 'Kaan', 'Volkan', 'Cem', 'Barış', 'Hakan', 'Ozan', 'Alp', 'Daniel', 'Lucas', 'Marco', 'Thomas'];
  const HB_COLORS = [['#3a6ea5', '#1d3557'], ['#2a9d8f', '#264653'], ['#6c757d', '#343a40'], ['#5e60ce', '#3a0ca3'], ['#8d6e63', '#4e342e']];
  const husbMemo = new Map();
  function husbChar(c) {
    if (!isWed(c)) return undefined;
    if (!c.husband || !c.husband.name) c.husband = { name: HB_NAMES[+sysHash(c.id) % HB_NAMES.length] };
    const k = c.id + '|' + c.husband.name;
    if (!husbMemo.has(k)) husbMemo.set(k, { id: 'hb:' + c.id, husb: true, gender: '♂', name: c.husband.name, colors: HB_COLORS[+sysHash(c.husband.name) % HB_COLORS.length], traits: [], album: [], photo: '', likes: [], dislikes: [], denies: [], params: {}, fields: {} });
    return husbMemo.get(k);
  }
  const husbThreadOf = c => threads().find(t => t.husb && t.members[0] === c.id);
  function husbThread(c) {
    let t = husbThreadOf(c);
    if (!t && isWed(c)) {
      const h = husbChar(c);
      t = { id: Store.uid(), group: true, husb: true, members: [c.id, h.id], title: `💍 ${c.name.split(' ')[0]} & ${h.name}`, created: Date.now(), opened: 0 };
      threads().push(t);
      msgsOf(t).push({ id: Store.uid(), from: 'her', who: h.id, text: pickOne(HB_TOPICS.gun)[0].replace(/\{w\}/g, c.name.split(' ')[0]), ts: Date.now() });
      save();
    }
    return t;
  }
  // her konu: [kocanın sözü, [karısının uygun cevapları]] ({h} koca, {w} karısı, {sen} sen, {d} kız arkadaşı)
  const HB_TOPICS = {
    gun: [['Akşam ne yiyelim {w}?', ['Makarna yaparım, sen şarabı al 🍷', 'Dışarıdan söyleyelim, hiç halim yok 😩']],
      ['Eve kaçta gelirsin?', ['7 gibi evdeyim canım', 'Biraz geç kalabilirim, beni bekleme 😘']],
      ['Annem hafta sonu bize gelmek istiyor 😅', ['Yine mi? 🙄 Tamam, tamam…', 'Bu sefer sen yemek yapıyorsun ama 😏']],
      ['Faturayı ödedin mi?', ['Ödedim, rahat ol 😘', 'Eyvah… şimdi ödüyorum 🙈']],
      ['Bugün işte berbat bir gün geçirdim 😩', ['Gel sarılayım, geçer 🤗', 'Akşam masaj yaparım, söz 💕']],
      ['Market listesine süt ekledim 🥛', ['Tamam aşkım 😊', 'Çikolata da ekle, ihtiyacım var 🍫']],
      ['Arabanın lastiği yine inik, bakarım akşam', ['Sen bakmazsan ben hiç bakmam 😅', 'Kahramanım 😂💪']]],
    ask: [['Seni özledim {w} 💕', ['Ben de seni {h} 🥰', 'Akşam özlemini gideririm 😏']],
      ['Bu akşam sadece ikimiz, ne dersin?', ['Olur… ama filmi ben seçerim 😏', 'Telefonları kapatıyoruz o zaman 💕']],
      ['Sabah uyurken çok güzeldin 😍', ['Yalancı, ağzım açık uyuyordum 😂', 'Uyandırsaydın keşke 😏']],
      ['Hafta sonu bir yere kaçalım mı?', ['Kaçalım! Deniz olsun 🌊', 'Dağ evi! Şömine, şarap 🔥']],
      ['Yıldönümümüze ne kaldı, biliyor musun? 💍', ['Unuttum sanma, sürprizim hazır 😇', '12 gün… sayıyorum 💍']]],
    yalan: [['Neredesin? Aradım, açmadın', ['Toplantıdaydım, sessizdeydi 😅', 'Şarjım bitti, kusura bakma 😬']],
      ['Dün gece geç geldin, neredeydin?', ['Kızlarla buluştum, {d} ile 🙈', 'İş yemeğindeydim, söylemiştim ya 😅']],
      ['Telefonun neden hep sessizde bu aralar?', ['Bildirimlerden bıktım, o kadar 🙄', 'Yine mi başlıyoruz {h}? 😒']],
      ['Gömleğinde bir koku vardı… kimin?', ['Parfüm denedim mağazada, ne alakası var? 🙄', '{d}\'nin parfümü, sarıldık 😅']],
      ['Bugün işe hiç uğramamışsın, söylediler', ['Doktordaydım, sana söylemeyi unuttum 😬', 'Kim söyledi? Saçmalık bu 😒']]],
    yakalandi: [['Bana yalan söyleme {w}. Biliyorum.', ['Ne biliyorsun? Neden bahsediyorsun?! 😰', 'Konuşalım… eve gel, lütfen 😢']],
      ['Telefonunu görmem lazım. Şimdi.', ['Bana güvenmiyor musun?! 😰', 'Hayır {h}, bu kadarı fazla 😢']],
      ['Kim o adam {w}?', ['Hangi adam? Abartıyorsun 😰', 'Kimse yok {h}… yemin ederim 😢']]],
    hw: [['Bugün {sen} ile görüştün mü? Anlat bakalım 😏', ['Görüştük… eve gelince anlatırım, sabırsız 😈', 'Yarın görüşeceğiz, heyecanlıyım 🙈']],
      ['Dün geceyi anlatsana… her şeyi 😈', ['Her şeyi mi? Kızarırım ama… tamam 🙈', 'Akşam yatakta, kulağına fısıldarım 😈']],
      ['{sen} seni iyi idare ediyor mu?', ['Çok iyi… ama sonunda hep sana dönüyorum 💕', 'Sence? Yüzüme bak 😏']],
      ['Yüzüğünü takıyor muydun? 💍', ['Merak etme, yüzük hep parmağımdaydı 💍', 'Tabii, sen öyle istiyorsun 😏💍']],
      ['Bir sonraki ne zaman? Ben de ayarlayayım 😏', ['Bu hafta bir daha, sen izin verirsen 😏', 'Sen ayarla, ben hazırım 😈']]],
    hwrapor: [['{sen} ile dün gece… nasıldı? Dürüst ol 😏', ['{sen} beni bitirdi {h}… sana her şeyi anlatacağım 😈', 'Hâlâ bacaklarım titriyor 🙈 Akşam detaylar sende']],
      ['Yüzünden belli, iyi geçmiş 😈 Anlat', ['İyi ki izin verdin… çok iyiydi 💍🔥', 'Bu kadar belli mi? 🙈 Evet… çok iyiydi']]],
    gece: [['Yatağa gel {w} 😏', ['Geliyorum… ışığı kapatma 😈', 'Bekle, önce duş alayım 🙈 …tamam, geldim 😏']],
      ['Çocuklar gibi erken yatalım mı bu akşam? 😏', ['Uyumak için mi? Hiç sanmıyorum 😈', 'Sen yatağı ısıt, geliyorum 🔥']],
      ['Bu akşam seni hiç bırakmayacağım {w}', ['Bırakma o zaman 🥵', 'Söz mü? 😏']]],
    foto: [['📸', ['Akşam yemeği hazır, çabuk gel 🍝', 'Yeni elbisem, beğendin mi? 👗', 'Spordan sonra 💪😅', 'Seni bekliyorum… böyle 😏', 'Bugün kendimi çok güzel hissettim 💄']]],
    hwfoto: [['📸', ['Bu gece için hazırlandım… {sen} beğenir mi sence? 😈', 'Yüzüğüm parmağımda, söz verdiğim gibi 💍😏', '{sen} ile buluşmadan önce, son hâlim 😈']]],
    iz: [['Boynundaki o ne {w}? 🤨', ['Çanta askısı sürttü, bütün gün acıdı 😅', 'Ütü yaparken yaktım, sorma 🙈']],
      ['Omzunda bir iz var… ne oldu?', ['Spor salonunda çarptım, morardı 😬', 'Kapıya çarptım ya, söylemiştim 🙄']],
      ['Bu morluk dün yoktu {w}.', ['Alerji galiba, krem sürdüm 😅', 'Ne morluğu? Işıktan öyle görünüyor 🙄']]],
    hwiz: [['Boynundaki izi gördüm 😏 {sen} mi yaptı?', ['Evet… beğendin mi? 😈', 'Bir tane daha var, göstereyim mi? 🙈']],
      ['Bu izleri saklama, bakmak istiyorum 😈', ['Akşam hepsini tek tek gösteririm 💜', 'Sana bırakmasını ben istedim 😏']]],
    kiz: [['Bu aralar {d} ile çok takılıyorsun 🤨', ['Kız kıza işte, kıskanma 😇', 'Arkadaşım o, ne var? 😅']],
      ['{d} yine mi geliyor bize?', ['Evet, film gecesi 🍿 Sen de katıl', 'Sen o gece maça git zaten 😏']],
      ['Sen ve {d}… aranızda ne var ya? 😄', ['Bir şey yok {h}… sadece arkadaşız 🙈', '{d} çok tatlı, sen de bayılırsın 😏']]]
  };
  // 👁️👓💅🚬💼 karısının özelliğine / meslek grubuna (job:<id>) göre konular (husbTurn 'oz'): [kocanın sözü, [cevaplar]]
  const HB_TRAIT = {
    'Eye Color: Blue': [['Gözlerin bugün denizden mavi {w} 💙', ['Yine mi iltifat? Bir şey mi istiyorsun 😏', 'Sen bakınca daha da maviye dönüyor 💙']]],
    'Eye Color: Green': [['O yeşil gözlerle bakınca hiçbir şeye hayır diyemiyorum 💚', ['Biliyorum, o yüzden öyle bakıyorum 😏', 'Akşam yine bakarım o zaman 💚']]],
    'Eye Color: Honey': [['Güneşte gözlerin bal rengi oluyor, bilmiyordun değil mi? 🍯', ['Biliyordum, sen fark et diye dışarı çıkıyorum 😌', 'Romantiksin bugün {h} 🥰']]],
    Earrings: [['Banyoda yine bir küpen düşmüş 😅', ['Aaa onu arıyordum! Kahramanım 💕', 'Bir tek o mu? Diğeri de kayıp 🙈']]],
    'Hoop Earrings': [['O kocaman halka küpeleri yine taktın mı? 😄', ['Takmadan çıkmam ki 💁‍♀️', 'Taktım, yakışıyor da 😏']]],
    Necklace: [['Sana aldığım kolyeyi hiç çıkarmıyorsun 🥰', ['Çıkarmam ki, sen varsın içinde 💕', 'Duşta bile takıyorum, bil 😌']]],
    Choker: [['O boynundaki choker… bu akşam da takacak mısın? 😏', ['Senin için mi? Belki 😈', 'Takarım, sen de çıkarırsın 😏']]],
    Rings: [['Parmaklarında yüzük kalmamış yer yok 😄', ['Ama en güzeli seninki 💍', 'Bir tane daha alsan fena olmaz 😇']]],
    Watch: [['Saat 8 dedin, 8:05 oldu 😏', ['Saatim yanlış olamaz, sen erken geldin ⌚', 'Beş dakika sayılmaz {h} 😅']]],
    Manicure: [['Yine mi manikür? Bu ay üçüncü 😅', ['Ellerim senin yüzünü tutuyor, güzel olmalı 💅', 'Kendi paramla yaptırdım {h} 😤']]],
    'Long Nails': [['O tırnaklarla nasıl yazıyorsun telefona? 😂', ['Yetenek 💅', 'Sırtında da iz bırakıyorlar, şikâyet etmiyordun 😏']]],
    'Heavy Makeup': [['Makyajın bitince haber ver, bir saattir bekliyorum 😅', ['Güzellik sabır ister {h} 💄', 'Beş dakika daha… söz 🙈']]],
    'No Makeup': [['Makyajsız daha güzelsin, biliyorsun değil mi? 😍', ['O yüzden sürmüyorum zaten 😌', 'Yalancı ama tatlı yalancı 🥰']]],
    'Lash Extensions': [['Kirpiklerin yastığa yapışmış sabah 😂', ['Gülme! Pahalı onlar 😤', 'Güzelliğin bedeli 💁‍♀️']]],
    'Perfume Lover': [['Bütün ev senin parfüm kokuyor 🌸', ['Bilerek yapıyorum, beni özle diye 😏', 'Yeni aldım, beğendin mi? 🌸']]],
    Smoker: [['Yine balkonda sigara mı içtin? Koku geliyor 🚬', ['Bir tane sadece… söz son 😅', 'Sen de içiyordun eskiden, hatırlatayım mı? 😒']]],
    Vaper: [['Şu elektronik sigaranın kokusu çilekli mi? 😄', ['Karpuz! Bir dahakine sen seç 😏', 'Bırakacağım, söz… pazartesi 😅']]],
    'Social Drinker': [['Akşam bir şarap açalım mı? 🍷', ['Açalım ama sadece bir kadeh… belki iki 😏', 'Kırmızı olsun 🍷']]],
    'Non-Drinker': [['Arkadaşlar yine sana içki ısrar etmiş 😄', ['Ben portakal suyumla eğlendim, hem de en çok 🍊', 'Ayık kalan ben oldum, kimin ne yaptığını biliyorum 😏']]],
    'Coffee Addict': [['Bugün kaçıncı kahve {w}? ☕', ['Saymıyorum, sen de sayma 😤', 'Üç… dört… önemli değil ☕']]],
    'Gym Regular': [['Spora mı gidiyorsun yine? 💪', ['Bacak günü, beni bekleme 🏋️‍♀️', 'Sen de gel, göbeğin çıkıyor 😂']]],
    Gamer: [['Gece üçe kadar yine oyun mu oynadın? 🎮', ['Son bir el diyordum ama… 🙈', 'Kazandım ama! Sen de bir gün gel oyna 😏']]],
    Bookworm: [['Yine kitapla uyuyakalmışsın, ışık açıktı 📚', ['Sonu çok heyecanlıydı, dayanamadım 🙈', 'Bu akşam sana bir bölüm okuyayım mı? 📖']]],
    'Party Lover': [['Bu cumartesi yine parti var değil mi? 🎉', ['Tabii! Sen de geliyorsun, kaçış yok 💃', 'Kızlarla gideceğim, sen evde dinlen 😇']]],
    'Early Bird': [['Sabah altıda kalkıp kahvaltı hazırlamışsın yine 🥰', ['Sen uyurken sessizce yaptım 🌅', 'Yarın sen hazırla, sıra sende 😏']]],
    'Night Owl': [['Gece hâlâ uyanıktın, ışığın yanıyordu 🌙', ['Uykum gelmedi, düşündüm biraz 🌙', 'Gece en güzel saat, sen anlamazsın 😌']]],
    'job:saglik': [['Nöbetin kaçta bitiyor? Seni alayım mı? 🩺', ['Sabah 8\'de, kahve getir lütfen ☕', 'Gelme, uyurum arabada bile 😴']]],
    'job:egitim': [['Kağıt okumayı bitirdin mi öğretmen hanım? 👩‍🏫', ['Daha yarısı var, sen yemeği hallet 😅', 'Bitti! Herkesten not kırdım 😈']]],
    'job:ogrenci': [['Sınavın nasıl geçti? 📚', ['Hiç sorma… ama geçerim herhalde 😅', 'Çok iyi! Akşam kutlarız 🎉']]],
    'job:ofis': [['Patronun yine fazla mesai mi istedi? 💼', ['İstedi, ben de kaçtım 😏', 'Bu hafta her gün geç kalacağım 😩']]],
    'job:teknoloji': [['Bilgisayarı kapat artık, bug kaçmaz 💻', ['Kaçar! Beş dakika 😤', 'Tamam tamam, kapattım… gibi 😅']]],
    'job:sanat': [['Bugünkü çizimini bana göstermedin 🎨', ['Daha bitmedi, bitince ilk sen görürsün 😌', 'Müşteri beğenmedi, ben çok beğendim 😤']]],
    'job:sahne': [['Çekimin nasıl geçti yıldızım? 📸', ['Yorucu ama güzel! Fotoğrafları atarım 😍', 'Makyaj hâlâ üstümde, beni böyle gör 💄']]],
    'job:guzellik': [['Bugün kaç müşterin vardı? 💆', ['Saymadım ama ellerim koptu 😩', 'Akşam sıra sende, seni de bakıma alırım 😏']]],
    'job:hizmet': [['Vardiyan bitti mi? Ayakların ağrıyordur ☕', ['Ağrıyor… masaj yapar mısın? 🥺', 'Bitti, geliyorum 🏃‍♀️']]],
    'job:guvenlik': [['Bugün devriye sakin miydi? 🚓', ['Sakindi, merak etme 😌', 'Hiç sorma, anlatırım akşam 😮‍💨']]]
  };
  const hbOz = w => [...(w.traits || []), 'job:' + ((P.jobGroupOf(w.job) || {}).id || '')].flatMap(t => HB_TRAIT[t] || []);
  // 📸 fotoğrafa kocanın cevabı · 🌙 geceden sonra ikisinin sözü
  const HB_PHOTO_R = { married: ['Çok güzelsin 😍', 'Hemen geliyorum! 🏃', 'Bu fotoğrafı duvar kâğıdı yapıyorum 📱', 'Bu elbise kimin için? 🤨 Şaka şaka, çok güzel 😄'],
    hot: ['Beğenmezse deli 😏 Sonra bana da fotoğraf at', 'Of {w}… ben bile kıskandım 😈', 'Her şeyi anlatacaksın ama, söz 💍'] };
  const HB_AFTER = { w: ['Hâlâ nefes nefeseyim 🥵', 'Bu gece çok iyiydin {h} 💕', 'Sarıl bana, uyumak istiyorum 🤗', 'Yıllar geçti ama hâlâ böyle… 🥰'],
    h: ['Seni seviyorum {w} 💍', 'Yarın da erken gelirim 😏', 'İyi geceler güzelim 😘', 'Sensiz bir gece düşünemiyorum 💕'] };
  // 💍 karı-koca sohbetinde olanı sana bir kez anlatır (tekli sohbette): şüphe / hotwife raporu (c.hbNews > c.hbTold)
  function husbTell(ch) {
    if (!isWed(ch) || !ch.hbNews || ch.hbNews.ts <= (ch.hbTold || 0)) return '';
    ch.hbTold = ch.hbNews.ts;
    const h = husbChar(ch).name, P = { suphe: [`${h} bir şeylerden şüpheleniyor, dikkatli olalım 😬`, `Dün ${h} telefonuma bakmaya çalıştı… korktum 😰`, `${h} "neredeydin" diye sorup durdu, idare ettim 🙈`],
      yakalandi: [`${h} her şeyi anladı galiba… 😰 Bir süre görüşmesek mi?`, `${h} "kim o adam" dedi bana. Ne yapacağız? 😢`],
      hamile: [`Sana bir şey söyleyeceğim… hamileyim 🤰 ${h}'den`, `${h} ile… test pozitif çıktı 🤰💍`, `Bebeğimiz olacak! ${h} çok mutlu 🤰`],
      hw: [`${h} dün geceyi sordu, her şeyi anlattım 😈`, `${h} sana selam söyledi 😏💍`, `${h} bir dahakini kendisi ayarlamak istiyor 😈`],
      iz: [`${h} boynumdaki izi gördü 😰 Çanta askısı dedim… bir dahakine görünmeyen bir yere 🙈`, `İzi fark etti ${h}. Şimdilik yuttu ama dikkat 😬💜`],
      hwiz: [`${h} izlerini gördü ve bayıldı 😈💜`, `${h} "bir dahakine daha çok" dedi 😏💜`] };
    return pickOne(P[ch.hbNews.k] || P.suphe);
  }
  // 💍 her evli karakterin karı-koca sohbeti bir kez açılır (yeni evlilerde açılışta)
  function setupHusb() { let n = 0; chars().forEach(c => { if (isWed(c) && !husbThreadOf(c)) { husbThread(c); n++; } }); if (n) save(); }
  function otherMention(text, ch) {
    const n = Stories.Bot.norm(text);
    const o = chars().find(x => x.id !== ch.id && x.name && x.name.split(' ')[0].length >= 3 && n.includes(' ' + Stories.Bot.norm(x.name.split(' ')[0]).trim()));
    if (o) return o.name.split(' ')[0];
    return / (eski sevgili|başka bir kız|başka kız|kız arkadaşım|bir kızla|biriyle tanıştım|eski karım|eski sevgilim) /.test(n) ? 'o kız' : '';
  }
  /* 🔥 başkasıyla seks anlatıyor mu? → { name, act } ya da null. act: sxbosal · sxoral · sxsevis (eylem sözcüğü).
   * Ad: otherMention, yoksa eylemden önceki 6 kelimede "X ile / X'le / Xyle …" ya da "X beni / bana … boşalttı" (3. tekil geçmiş) */
  const OSX_ACT = [['sxbosal', ['boşalt', 'bosalt', 'boşaldı', 'bosaldi', 'orgazm']], ['sxoral', ['sakso', 'ağzına', 'agzina', 'yaladı', 'yaladi', 'emdi']],
    ['sxsevis', ['seviş', 'sevis', 'yatt', 'sikiş', 'sikis', 'sikti', 'düzüş', 'duzus', 'becerdi']]];
  const OSX_STOP = new Set(['sen', 'senin', 'ben', 'benim', 'bunun', 'şunun', 'biz', 'siz', 'kim', 'kimin', 'dün', 'bugün', 'gece', 'akşam', 'sabah', 'çok', 'iyi', 'güzel',
    'harika', 'kendi', 'kendim', 'kimse', 'herkes', 'hep', 'yine', 'ama', 'sonra', 'önce', 'nasıl', 'neden', 'şimdi', 'böyle', 'şöyle', 'öyle', 'bile', 'hele', 'ile', 'kadar',
    'hız', 'zevk', 'aşk', 'tutku', 'sevgi', 'keyif', 'heyecan', 'kondom', 'istek', 'şiddet', 'özen', 'aşkım', 'canım', 'bebeğim', 'tatlım', 'hayatım', 'güzelim', 'sevgilim', 've', 'de', 'da']);
  const OSX_GEN = /^(o|onun|biri|birisi|kız|sevgili|karım|arkadaşım|başkası|başka)$/;
  // 👯 grupta herkese söz: "ikiniz birden / hepiniz" → gkbirden · "sırayla" → gksira · "hanginiz / kim önce" → gkyaris · yoksa ''
  function grupKomut(text) {
    const n = Stories.Bot.norm(text);
    if (/ (hanginiz|hanginizin|kim önce|kim daha) /.test(n)) return 'gkyaris';
    if (!/ (ikiniz|ikinize|ikinizi|ikinizle|ikiniz de|hepiniz|hepinize|hepinizi|hepinizle|ikisi birden|ikiniz birden|ikinizde|siz ikiniz|kızlar|sırayla|sirayla) /.test(n)) return '';
    return / (sırayla|sirayla|sıra ile|sira ile) /.test(n) ? 'gksira' : 'gkbirden';
  }
  function otherSexMention(text, ch) {
    const w = Stories.Bot.norm(text).trim().split(' ');
    let i = -1, act = '';
    for (let k = 0; k < w.length && i < 0; k++) { const a = OSX_ACT.find(([, ss]) => ss.some(s => w[k].startsWith(s))); if (a) { i = k; act = a[0]; } }
    if (i < 0) return null;
    const known = otherMention(text, ch);
    if (known) return { name: known, act };
    const me = Stories.Bot.norm(String(ch.name || '').split(' ')[0]).trim(), past3 = w.slice(i).some(x => /[td][ıiuü]$/.test(x));
    for (let j = i - 1; j >= Math.max(0, i - 6); j--) {
      const x = w[j], nx = w[j + 1];
      if (OSX_STOP.has(x)) continue;
      let b = '';
      if (['ile', 'la', 'le', 'yla', 'yle'].includes(nx) || (past3 && ['beni', 'bana'].includes(nx))) b = x;
      else { const r = /^(\p{L}{2,}?)(?:y?la|y?le)$/u.exec(x); if (r) b = r[1]; }
      if (!b || OSX_STOP.has(b) || b === me) continue;
      return { name: OSX_GEN.test(b) ? 'o kız' : b, act };
    }
    return null;
  }
  // 💕 sevgi sözcükleri: ❤️ Aşk 30+ iken cevaplara bazen "canım / tatlım", 70+ iken "aşkım / bebeğim / hayatım" (Soğuk ve Resmi konuşan hariç; zaten varsa eklenmez)
  const PET_RE = /(canım|aşkım|tatlım|bebeğim|hayatım|sevgilim|güzelim)/iu;
  function petParts(parts, ch) {
    const tr = (ch || {}).traits || [], a = relV(ch || {}, 'aşk');
    if (!parts.length || a < 30 || tr.includes('Soğuk') || tr.includes('Resmi konuşur') || parts.some(p => PET_RE.test(p)) || Math.random() > (a >= 70 ? .4 : .25)) return;
    const pet = pickOne(a >= 70 ? ['aşkım', 'bebeğim', 'canım', 'hayatım', 'sevgilim', 'aşkım'] : ['canım', 'tatlım', 'canım']);
    const i = Math.floor(Math.random() * parts.length), p = parts[i], tail = /([\s\p{Extended_Pictographic}‍️]+)$/u.exec(p);
    parts[i] = Math.random() < .35 && /^\p{Lu}/u.test(p) ? `${capTr(pet)}, ${p.charAt(0).toLocaleLowerCase('tr')}${p.slice(1)}` : tail && tail.index > 0 ? `${p.slice(0, tail.index)} ${pet}${tail[0]}` : `${p} ${pet}`;
  }
  /* 💞 senin hitabına karşılık ("aşkım", "bitanem", "bebeğim", "sevgilim"…): kişiliğe (PET_GRP) ve ❤️ Aşk'a göre bir baloncuk.
   * {p} = senin dediğinin uzatılmışı (aşkımmm), {P} = büyük harfle, {o} = onun sana hitabı. body: vücuda göre flört
   * ({sutyen} = 85C, {bb:…} / {bt:…} beden, {bd:Saç}); satırın istediği özellik yoksa o satır atlanır */
  const PET_USER_RE = /(?:^|\s)(aşkım|bitanem|birtanem|bebeğim|bebişim|sevgilim|canım|tatlım|güzelim|hayatım|meleğim|prensesim|kraliçem|balım|cicim|yavrum|kuzum|tatlişim)m*(?=\s|$)/u;
  const PET_GRP = [['dominant', ['Dominant']], ['soguk', ['Soğuk', 'Kibirli', 'Alaycı', 'Asi', 'İnatçı', 'Resmi konuşur']], ['utangac', ['Utangaç', 'Güvensiz', 'Gergin', 'Alçakgönüllü']],
    ['flortoz', ['Flörtöz', 'Şımarık', 'Neşeli', 'Komik', 'Çocuksu']], ['romantik', ['Romantik', 'Duygusal', 'Sadık', 'Korumacı']]];
  const PET_OWN = { utangac: ['canım', 'tatlım'], flortoz: ['aşkımmm', 'bebeğim', 'bebişim', 'tatlişim'], romantik: ['hayatım', 'aşkım', 'bitanem', 'sevgilim'], soguk: ['', 'tatlım'], dominant: ['bebeğim', 'tatlım', 'aşkım'], gen: ['aşkım', 'canım', 'bebeğim'] };
  const PET_SAY = {
    low: {
      utangac: ['{P} mı? 🙈 Daha yeni tanışıyoruz ama… kızarmadım değil 😳', 'B-bana {p} mı dedin? 🙈', 'Öyle deyince ne diyeceğimi bilemiyorum 😳 ama hoşuma gitti'],
      flortoz: ['{P} mı oldum şimdi? Hızlısın 😏', 'Vay, {p} ha? Hak etmen lazım ama 😜', 'Hmm {p}… bunu herkese mi diyorsun? 😏'],
      romantik: ['{P}… bunu duymak tuhaf ama güzel 🥺', 'Bu kadar erken mi {p}? Kalbim hızlandı ama 💗', 'Bir gün gerçekten {p} olmak isterim 🥺'],
      soguk: ['{P} değilim. Henüz. 😒', 'Bana {p} deme, tanımıyorum seni bile 🙄', 'Hıh, {p}… acele etme istersen 😏'],
      dominant: ['Bana {p} demek için erken, önce hak et 😏', '{P}? Cesursun. Bakalım arkası gelecek mi 👑', 'Bu kelimeyi kazanman lazım, unutma 😈'],
      gen: ['{P} mı? 😊 Daha yeni başlıyoruz ama tatlısın', 'Hmm, {p} ha 😏']
    },
    high: {
      utangac: ['Efendim {o}? 🙈', 'Öyle deyince hâlâ kızarıyorum 😳💕', '{P}… ben de senin… şey… 🙈', 'Seni bekliyordum {o} 🥺', 'Hı hı, buradayım {o} 🙈'],
      flortoz: ['Efendim {o}? 😘', 'Seni bekliyorum {o} 💋', '{P}! Söyle bakalım ne istiyorsun 😏', 'Bir daha de, çok hoşuma gidiyor {o} 😜', 'Buradayım {o}, hem de sadece senin için 😈', 'Sonunda yazdın {o}! Seni bekliyordum 💕'],
      romantik: ['Efendim {o}? 💗', 'Senin {p} olmak dünyanın en güzel şeyi 🥺', 'Bunu her duyduğumda içim ısınıyor {o} 💞', 'Seni bekliyordum {o}, bütün gün aklımdaydın 💗', 'Buradayım {o}, hep buradayım 🤍'],
      soguk: ['Ne var? 😒 …tamam, efendim', 'Hı? Buradayım 🙄', '{P}… peki, söyle 😏', 'Bu kelimeye alıştım galiba 😶'],
      dominant: ['Efendim {o}? Söyle bakalım ne istiyorsun 😏', 'Seni bekliyorum {o}. Geç kalma 👑', '{P} diye çağırınca koşa koşa gelirim sandın değil mi 😈 …haklısın', 'Burdayım {o}, ama bu gece kurallar benim 😏'],
      gen: ['Efendim {o}? 😘', 'Seni bekliyorum {o} 💕', 'Buradayım {o} 🥰']
    },
    body: {
      utangac: ['{sutyen} göğüslerim… sadece senin için 🙈', 'Kalçam… {bt:minik ama|tam senin sevdiğin gibi|kocaman ve} seni bekliyor 😳', '{bd:Saç} saçlarımı senin için taradım {o} 🙈'],
      flortoz: ['{sutyen} mememi ister misin {o}? 😈', '{bb:Minik|Dolgun|Kocaman} göğüslerim seni özledi {o} 💋', '{bt:Küçük ama sıkı|Yuvarlak|Koca} kalçam seni bekliyor {o} 😏🍑', '{sutyen} sütyenimi çıkarayım mı {o}? 😜'],
      romantik: ['Gel sarıl bana {o}, {sutyen} göğsüme yasla başını 💗', '{bd:Saç} saçlarımı okşa {o}, en çok onu seviyorum 🥺', 'Bütün bedenim senin {o} 💞'],
      soguk: ['{sutyen}. Evet, gördün. Başka? 😏', 'Kalçama bakmayı bırak {o} 🙄 …bırakma aslında', 'Bunu {bb:minik|güzel|bu koca} göğüslerim için mi diyorsun? 😒'],
      dominant: ['{sutyen} göğüslerim emrinde… ama önce dizlerinin üstüne 👑', 'Kalçamı istiyorsan hak et {o} 😈🍑', 'Bu {sutyen} memeleri hak ettiğini kanıtla {o} 😏'],
      gen: ['{sutyen} mememi ister misin {o}? 😏', 'Kalçam seni bekliyor {o} 🍑']
    }
  };
  const BRA_CUP = { 70: '70A', 75: '75B', 80: '80B', 85: '85C', 90: '90D', 95: '95DD' };
  const braOf = ch => BRA_CUP[traitVal(ch, 'Boob Size')] || '';
  function petReply(parts, ch, text, fallback, fctx, sexy, simple) {
    const mm = PET_USER_RE.exec(Stories.Bot.norm(text));
    if (!mm || (mm[1] === 'canım' && /canım (sıkıl|acı|yan|çek)/u.test(Stories.Bot.norm(text)))) return;
    const tr = (ch || {}).traits || [], a = relV(ch || {}, 'aşk'), short = Stories.Bot.norm(text).trim().split(' ').length <= 3;
    if (!fallback && !short && Math.random() > .5) return;
    const g = (PET_GRP.find(([, ts]) => ts.some(t => tr.includes(t))) || ['gen'])[0];
    const w = mm[1], own = pickOne(PET_OWN[g]) || ((ch.memory || {}).ad || userName());
    let p = w + w.slice(-1).repeat(2);
    const has = { sutyen: !!braOf(ch), bt: !!szOfCh(ch, 'butt'), bb: !!szOfCh(ch, 'boob'), saç: !!traitVal(ch, 'Hair Color') };
    const ok = s => (!/\{sutyen\}/.test(s) || has.sutyen) && (!/\{bt:/.test(s) || has.bt) && (!/\{bb:/.test(s) || has.bb) && (!/\{bd:Saç\}/.test(s) || has.saç);
    const lvl = a < 30 ? 'low' : (a >= 50 || sexy) && Math.random() < .35 && PET_SAY.body[g].some(ok) ? 'body' : 'high';
    const pool = PET_SAY[lvl][g].filter(ok);
    if (!pool.length) return;
    if (lvl === 'low') p = w;
    const line = fillTraits(szFill(pickOne(pool), ch), ch, fctx).replace(/\{sutyen\}/g, braOf(ch)).replace(/\{P\}/g, capTr(p)).replace(/\{p\}/g, p).replace(/\s*\{o\}/g, own ? ' ' + own : '');
    if (fallback || (short && Math.random() < .5)) parts.splice(0, parts.length, line);
    // 🧘 Sade mesajlar: ayrı baloncuk yerine ana cevabın başına kısa hitap ("Aşkımmm, …"); Aşk düşükse hiç
    else if (simple) { if (lvl !== 'low' && parts[0] && /^\p{Lu}/u.test(parts[0])) parts[0] = `${capTr(p)}, ${parts[0].charAt(0).toLocaleLowerCase('tr')}${parts[0].slice(1)}`; }
    else parts.unshift(line);
  }
  // 🧘 Sade mesajlar: ana cevap (mainSet) en fazla 2 parça; ek varsa ana cevap 1 + ek 1. Ek önceliği: bu turun sorusu / emri (son baloncuk),
  // ana cevabın önüne konan ek (hamilelik sonucu, sahne / gerilim cümlesi, affetme…), yoksa %50 diğer eklerden biri. Ana cevap yoksa ilk 2
  function simpleParts(parts, mainSet, asked) {
    const mi = parts.findIndex(p => mainSet.has(p));
    if (mi < 0) return asked && parts.length > 1 ? [parts[0], parts[parts.length - 1]] : parts.slice(0, 2);
    const main = parts.filter(p => mainSet.has(p)), pre = parts.slice(0, mi).filter(p => !mainSet.has(p)), post = parts.slice(mi).filter(p => !mainSet.has(p));
    const ask = asked && post.length ? post[post.length - 1] : null;
    const ex = ask || pre[0] || (post.length && Math.random() < .5 ? pickOne(post) : null);
    return !ex ? main.slice(0, 2) : pre.includes(ex) ? [ex, main[0]] : [main[0], ex];
  }
  // ⌨️ Uzun yazar: cevabına bir cümle daha ekler
  const LONG_TAIL = [' Bunu söylerken bile kalbim hızlandı, inanır mısın?', ' Aslında anlatmak istediğim çok şey var ama nereden başlasam bilmiyorum.', ' Seninle konuşmak bana iyi geliyor, bunu bil.',
    ' Bütün gün aklımdaydın, sonunda yazabildim.', ' Biliyorum uzun yazıyorum ama sana her şeyi anlatmak istiyorum.', ' Ne zamandır böyle hissetmiyordum, gerçekten.', ' Sonra bunu bir daha konuşalım mı, uzun uzun?',
    ' Bazen ne düşündüğümü sana yazmadan anlayamıyorum.', ' Gülümseyerek yazıyorum şu an, görmeni isterdim.', ' Kafamda bin tane düşünce var ve hepsi sende bitiyor.'];
  const EMOJI_RE = /[\p{Extended_Pictographic}\u{1F3FB}-\u{1F3FF}️‍]/gu;
  // serious: kırgın / ciddi cevap (ör. kabalığa) → kişilik eki yapılmaz, sadece yazım tarzı uygulanır
  // ctx: { phase: sexPhase(), recent: th.persRecent } → bağlama göre havuz; zarı tutan kişiliklerden tek ek seçilir,
  // son 8 ek ve cevapta zaten olan (ör. 😘) tekrar edilmez
  function personaParts(parts, ch, serious, ctx) {
    const tr = new Set((ch || {}).traits || []), last = () => parts.length - 1, k = personaCtx(ch, (ctx || {}).phase), rec = (ctx || {}).recent || [];
    // inleme / *eylem* ile başlayan cevaba başa ek yapılmaz
    const txt = parts.join(' '), preOk = !/^(\*|ah|a-ah|of|mm|oh|hm)/i.test(parts[0] || '');
    const opts = serious ? [] : Object.entries(PERSONA).filter(([t, f]) => tr.has(t) && Math.random() <= (f.p || .4))
      .map(([, f]) => [['pre', preOk ? personaPool(f.pre, k) : []], ['add', personaPool(f.add, k)]].map(([w, a]) => [w, a.filter(x => !rec.includes(x) && !txt.includes(x.trim()))]).filter(([, a]) => a.length))
      .filter(o => o.length);
    const ol = serious || Math.random() > .2 ? [] : orientPool(ch, k).filter(x => !rec.includes(x) && !txt.includes(x.trim()));
    if (ol.length) opts.push([['add', ol]]);
    const ll = serious || Math.random() > .15 ? [] : livePool(ch, k).filter(x => !rec.includes(x) && !txt.includes(x.trim()));
    if (ll.length) opts.push([['add', ll]]);
    const hl = serious || Math.random() > .25 ? [] : hormPool(ch, k).filter(x => !rec.includes(x) && !txt.includes(x.trim()));
    if (hl.length) opts.push([['own', hl]]);
    const wl = serious || !ch || Math.random() > .3 ? [] : wetPool(ch, k).filter(x => !rec.includes(x) && !txt.includes(x.trim()));
    if (wl.length) opts.push([['own', wl]]);
    if (opts.length && parts.length) {
      const [w, a] = pickOne(pickOne(opts)), x = pickOne(a);
      // 🌡️ hormon eki kendi balonunda (büyük harfle; EN sözlüğü cümle olarak bulur)
      if (w === 'own') parts.push(capTr(x.trim())); else if (w === 'pre') parts[0] = x + parts[0]; else parts[last()] += x;
      rec.push(x); if (rec.length > 8) rec.splice(0, rec.length - 8);
    }
    if (tr.has('Kısa yazar')) parts.splice(1);
    if (tr.has('Uzun yazar') && !serious && Math.random() < .55) parts[last()] += pickOne(LONG_TAIL);
    if (tr.has('Argo kullanır') && Math.random() < .3) parts[last()] += pickOne([' lan', ' ya', ' yaa amk 😅']);
    if (tr.has('Çok güler (sjsjsj)') && Math.random() < .4) parts[last()] += pickOne([' sjsjsj', ' ksksks', ' asdfgh']);
    if (tr.has('Emoji sever') && !serious && Math.random() < .7) parts[last()] += pickOne([' 😍✨', ' 🥰💕', ' 😚💖', ' 🙈💫']);
    if (tr.has('Sesli mesaj sever') && Math.random() < .25) parts[0] = '🎤 ' + parts[0];
    parts.forEach((p, i) => {
      let s = p;
      if (tr.has('Emoji kullanmaz') || tr.has('Soğuk')) s = s.replace(EMOJI_RE, '').replace(/\s{2,}/g, ' ').trim() || p;
      if (tr.has('Noktalama kullanmaz')) s = s.replace(/[.,!?…;:]+/g, '').replace(/\s{2,}/g, ' ').trim();
      if (tr.has('Harf uzatır (canımmm)') && i === parts.length - 1 && Math.random() < .6) s = s.replace(/(\p{L})(?=[^\p{L}]*$)/u, '$1$1$1');
      if (tr.has('Hep küçük harf')) s = s.toLocaleLowerCase('tr');
      parts[i] = s;
    });
  }
  // 🗣️ bot modunda komut kuralı (bot-rules.js "🗣️ Komutlar", r_cmd_*) → tetiklenecek olaylar (adlarıyla; biri seçilir)
  const CMD_EV = {
    // 👗🍷 v873 Undress / Drinks olayları
    r_cmd_fermuar: ['Unzip Dress'], r_cmd_dugme: ['Unbutton Shirt'], r_cmd_etekyukari: ['Skirt Up'], r_cmd_ustasagi: ['Top Down'], r_cmd_kenara: ['Panties Aside'],
    r_cmd_sutyenalt: ['Bra Under Shirt'], r_cmd_kulotalt: ['Panties Under Skirt'], r_cmd_cep: ['Pocket Panties'], r_cmd_dis: ['Teeth Strip'], r_cmd_tekel: ['One-Hand Unhook'], r_cmd_yirt: ['Tear Off Panties'],
    r_cmd_sutyenfirlat: ['Bra Toss'], r_cmd_aynasoy: ['Mirror Strip'], r_cmd_kucaksoy: ['Lap Strip'], r_cmd_birbirimizi: ['Undress Each Other'], r_cmd_karanliksoy: ['Shy Undress'],
    r_cmd_viski: ['Whiskey On Ice'], r_cmd_mojito: ['Mojito'], r_cmd_margarita: ['Margarita'], r_cmd_sake: ['Sake'], r_cmd_bira: ['Beer'], r_cmd_aynikadeh: ['Shared Glass'],
    r_cmd_kadehkaldir: ['Toast'], r_cmd_tenindenic: ['Drink From Her'], r_cmd_sampanyadok: ['Champagne Pour'], r_cmd_sicakcikolata: ['Hot Chocolate'], r_cmd_nanecayi: ['Mint Tea'],
    r_cmd_sarapdok: ['Spilled Wine'], r_cmd_stripoyun: ['Strip Drinking Game'], r_cmd_dogrulukic: ['Truth Or Drink'], r_cmd_buzsutyen: ['Ice In Bra'],
    r_cmd_sert: ['Rough', 'Passionate', 'Brutal'], r_cmd_yavas: ['Gentle'], r_cmd_don: ['Doggy', 'Standing doggy'], r_cmd_ustume: ['Cowgirl'],
    r_cmd_gel: ['Lap Kissing', 'Front Hugging'], r_cmd_op: ['Kissing', 'Lap Kissing'], r_cmd_saril: ['Front Hugging', 'Back Hugging'],
    r_cmd_em: ['Blowjob', 'Deepthroat'], r_cmd_yala: ['Cunnilingus'], r_cmd_arka: ['Standing Anal', 'Spooning Anal', 'Cowgirl Anal'],
    r_cmd_goster: ['Show Tits', 'Show Ass'], r_cmd_otur: ['Facesitting'], r_cmd_gogus: ['Titfuck'],
    r_cmd_meme: ['Show Tits'], r_cmd_kalca: ['Show Ass'], r_cmd_kaldir: ['Doggy', 'Standing doggy'], r_cmd_dizcok: ['Blowjob', 'Deepthroat'],
    r_cmd_agiz: ['Blowjob', 'Deepthroat'], r_cmd_hotdog: ['Hotdogging'], r_cmd_emzir: ['Breastfeeding'], r_cmd_rtit: ['Reverse Titfuck'], r_cmd_rtit2: ['Reverse Titfuck'], r_cmd_yat: ['Missionary'], r_cmd_gir: ['Missionary', 'Cowgirl', 'Spooning', 'Doggy'],
    r_c2_op: ['Kissing', 'Lick Neck'], r_c2_masaj: ['Boob Grab', 'Ass Grab', 'Lick Back'], r_c2_banyo: ['Boob Grab', 'Lick Neck', 'Standing Missionary'],
    r_c2_yatak: ['Dry Missionary', 'Dry Doggy', 'Lick Neck'],
    r_c2_dans: ['Front Hugging', 'Back Hugging', 'Lap Kissing'], r_c2_kucak: ['Lap Kissing'], r_c2_kasik: ['Back Hugging'], r_c2_ayak: ['Lick Feet', 'Lick Legs'],
    r_c2_tezgah: ['Standing Missionary', 'Cunnilingus'], r_c2_ayna: ['Standing doggy', 'Back Hugging'], r_c2_film: ['Front Hugging', 'Lap Kissing', 'Boob Grab'],
    r_c2_uyandir: ['Kissing', 'Lick Neck'], r_c2_yagmur: ['Kissing', 'Front Hugging'], r_c3_say: ['Slap Ass'], r_c3_emekle: ['Blowjob', 'Doggy'],
    r_cmd_duvar: ['Standing Missionary'], r_cmd_kurusurt: ['Dry Missionary', 'Dry Doggy'],
    r_cmd_parmak: ['Vagina Fingering'], r_cmd_parmak_arka: ['Asshole Fingering'], r_cmd_yala_meme: ['Lick Tits'], r_cmd_yala_kalca: ['Lick Ass'],
    r_cmd_yala_sirt: ['Lick Back'], r_cmd_yala_bacak: ['Lick Legs'], r_cmd_yala_boyun: ['Lick Neck'], r_cmd_yala_ayak: ['Lick Feet'],
    r_cmd_saplak_kalca: ['Slap Ass'], r_cmd_saplak_meme: ['Slap Boob'], r_cmd_saplak: ['Slap Ass'],
    // 👯 grup komutları (r_gc_*, yalnız grupta): iki kızlı olaylar (👯 Threesome)
    r_gc_opusun: ['Girls Kissing'], r_gc_ikiemin: ['Double Blowjob'], r_gc_yuzune: ['Ride and Facesit'], r_gc_domalin: ['Side by Side Doggy'],
    r_gc_ustuste: ['Stacked Missionary'], r_gc_sandvic: ['Spooning Sandwich'], r_gc_yuzbosal: ['Double Facial'], r_gc_paylas: ['Cum Sharing Kiss'],
    r_gc_yalayin: ['Girls Licking'], r_gc_makas: ['Scissoring Show'], r_gc_elle: ['Double Handjob'], r_gc_gogus: ['Double Titfuck'], r_gc_sira: ['Taking Turns'], r_gc_dogyala: ['Doggy Lick']
  };
  // kural id → CMD_EV anahtarı (kişilik / sayı sürümleri aynı komut)
  const cmdKey = id => String(id || '').replace(/^r_hz_sik.*/, 'r_cmd_gir').replace(/^(r_c[23]_[a-z]+)_.*/, '$1').replace(/_(shy|exp|sever|sevmez|small|big)$/, '').replace(/\d+$/, '');
  /* 🔮⚡ yazdığın metne benzeyen olaylar (öneri çubuğu): 🗣️ komut kuralı tutarsa onun CMD_EV olayları ("öpmek" → Kissing),
   * yoksa TAHMIN_EV kökleri ("yala" → Lick …), sonra son kelime olay adının bir kelimesinin başıysa ("kiss" → Kissing). group: 👯 r_gc_* da */
  const TAHMIN_EV = [[/yala|yalay/, ['lick', 'cunnilingus']], [/\bem(mek|eyim|eyeyim|ebilir|sene|sin|iyim)?\b|sakso|ağzına|agzina/, ['blowjob']],
    [/emzir|sütün|sutun|süt iç|sut ic/, ['breastfeeding', 'nursing']], [/parmak/, ['fingering']], [/şaplak|saplak|tokat/, ['slap']],
    [/okşa|oksa|dokun|avuçla|avucla/, ['grab']], [/masaj/, ['massage']], [/sarıl|saril/, ['hugging']], [/soyun|soy\b/, ['undress', 'striptease']]];
  let tEvCmd = null;
  // olay başlığı dizini (tahminEvents): allEvents ile aynı imza (olay listesi, uzunluk, kategoriler) değişince yeniden kurulur
  let tEvIdx = null;
  const tEvIndex = () => {
    const mo = MO(), sig = [mo.events, mo.events.length, ...catSig()];
    if (tEvIdx && tEvIdx.sig.length === sig.length && tEvIdx.sig.every((x, i) => x === sig[i])) return tEvIdx.L;
    const L = allEvents().map(e => { const lt = String(e.title).toLowerCase(); return { e, lt, ws: lt.split(/[\s-]+/) }; });
    tEvIdx = { sig, L };
    return L;
  };
  function tahminEvents(text, ch, group, later) {
    const t = String(text || '').trim(), low = t.toLocaleLowerCase('tr');
    if (low.length < 2) return [];
    const out = [], bad = new Set((ch || {}).denies || []);
    // 🤰 hamilelik olayları sadece hamileyken (kendi haftasında)
    const add = e => { if (e && !bad.has(e.id) && !out.includes(e) && (group || !ch || !pregBlock(ch, e))) out.push(e); };
    const R = Stories.BOT_RULES, B = Stories.Bot;
    if (R && B) {
      if (!tEvCmd || tEvCmd.R !== R) { const rs = (R.rules || []).filter(r => CMD_EV[cmdKey(r.id)]); tEvCmd = { R, rules: rs, solo: rs.filter(r => !/^r_gc_/.test(r.id)), memo: new Map() }; }
      // ⚡ komut eşleşmesi kelime başına bir kez: yarım kalan son kelime atlanır (ilk kelime hariç), sonuç yazı + karakter + grup için saklanır
      const tk = /\s$/.test(String(text || '')) || !/\s/.test(t) ? t : t.replace(/\S+$/, '').trim(), mk = `${group ? 'g' : 's'}|${(ch || {}).id || ''}|${tk}`;
      let titles = tEvCmd.memo.get(mk);
      const calc = () => {
        const m = B.best({ ...R, rules: group ? tEvCmd.rules : tEvCmd.solo }, tk, ch || { name: '', traits: [] }, true);
        const v = m && !m.fallback ? CMD_EV[cmdKey(m.rule.id)] || [] : [];
        if (tEvCmd.memo.size > 300) tEvCmd.memo.clear();
        tEvCmd.memo.set(mk, v);
        return v;
      };
      // ⚡ later verilirse eşleşme yazmayı bekletmez: kısa bir duraksamadan sonra hesaplanır, hazır olunca later() yeniden çizer
      if (!titles && later) { clearTimeout(tEvCmd.t); tEvCmd.t = setTimeout(() => { if (!tEvCmd.memo.has(mk)) { calc(); later(); } }, 180); titles = []; }
      else if (!titles) titles = calc();
      titles.forEach(x => add(evByT(x)));
    }
    // temel olay önce: başlığı tam o kelime olan ("Kissing", "Doggy"), sonra kısa başlık ("Girls Kissing"den önce)
    // ⚡ başlıkların küçük harfi ve kelimeleri tEvIndex'te hazır (her tuşta 2400+ başlık bölünüyordu)
    const L = tEvIndex();
    const best = (xs, w) => xs.sort((a, b) => (b.ws[0].startsWith(w) - a.ws[0].startsWith(w)) || a.e.title.length - b.e.title.length).slice(0, 4).map(x => x.e);
    TAHMIN_EV.forEach(([re, keys]) => { if (re.test(low)) best(L.filter(x => keys.some(k => x.lt.includes(k))), keys[0]).forEach(add); });
    const last = (low.match(/[\p{L}]+$/u) || [''])[0];
    if (last.length >= 3) best(L.filter(x => x.ws.some(w => w.startsWith(last))), last).forEach(add);
    const likes = new Set((ch || {}).likes || []);
    return [...out.filter(e => likes.has(e.id)), ...out.filter(e => !likes.has(e.id))].slice(0, 4);
  }
  /* 🎭 ton: en son fantezi (başkası gelene kadar), Mode'lardan en sonuncusu hep (p: olasılık). pre başa, add sona eklenir */
  const FLAVOR = [
    { key: 'cat girl', add: [' miyav 🐱', ' mrrr~ 🐾', ' *patisiyle dokunur* 🐾'], p: .6 },
    { key: 'cow girl', add: [' möö 🐮', ' *çanı şıngırdar* 🔔', ' *göğüslerinden süt damlıyor* 🍼', ' *sütü karnına süzülüyor* 🍼'], p: .6 },
    { key: 'bunny girl', add: [' 🐰', ' *kulaklarını oynatır* 🐰', ' *zıplar* 🐇'] },
    { key: 'fox girl', add: [' 🦊', ' *kurnazca sırıtır* 🦊'] },
    { key: 'doggy girl', add: [' hav! 🐶', ' efendim 🐾', ' *kuyruğunu sallar* 🐶'], p: .6 },
    { key: 'unicorn girl', add: [' 🦄✨', ' *parıldar* 🦄'] },
    { key: 'wolf girl', add: [' 🐺', ' *hırlar* 🐺', ' auuu~ 🌕'], p: .6 },
    { key: 'demon girl', add: [' 😈', ' *kuyruğu kıvrılır* 😈', ' *boynuzları kızarır* 🔥'], p: .6 },
    { key: 'sheep girl', add: [' meee~ 🐑', ' *yünü kabarır* ☁️', ' *utangaçça meler* 🐑'], p: .6 },
    { key: 'bondage', pre: ['*ellerim bağlı* ', '*iplere yaslanarak* ', '*kıpırdayamıyorum* '] },
    { key: 'cheating', pre: ['Şşş… duyacaklar, ', '*fısıldayarak* ', 'Sevgilim aramadan… '] },
    { key: 'sex toys', add: [' *vızzz* 🍆', ' *oyuncak titriyor* 🍆'] },
    { key: 'belly bulge', add: [' *karnını tutar* 😳'] },
    { key: 'cumflation', add: [' *karnı şişti* 😳💦'] },
    // 🎭 rol yapma: sana rolündeki gibi hitap eder
    { key: 'patron', pre: ['Patronum… ', 'Efendim, ', '*eteğini düzeltir* '], add: [' 💼'] },
    { key: 'hoca', pre: ['Hocam… ', '*kitaplarını bırakır* ', 'Hocam, '], add: [' 🎓'] },
    { key: 'kadın hoca', pre: ['Öğrencim… ', '*gözlüğünü indirir* ', 'Bak bakalım öğrencim, ', '*kalemiyle dudağına dokunur* '], add: [' 👩‍🏫'] },
    { key: 'doktor', pre: ['Doktor bey… ', '*önlüğünü çıkarır* '], add: [' 🩺'] },
    { key: 'polis', pre: ['Memur bey… ', '*kelepçelerini şakırdatır* '], add: [' 🚓'] },
    { key: 'yeni komşu', pre: ['Komşucuğum… ', 'Şşş, duvarlar ince… '], add: [' 🏠'] },
    { key: 'hizmetçi', pre: ['Efendim… ', '*önlüğünü düzeltir* '], add: [' 🧹'] },
    { key: 'masöz', add: [' *yağlı ellerle*', ' *omuzlarına bastırır*', ' 💆'] },
    { key: 'avukat', pre: ['Müvekkilim… ', '*dosyayı kapatır* ', '*cübbesini omzundan kaydırır* '], add: [' ⚖️'] },
    { key: 'psikolog', pre: ['Anlatın bakalım… ', '*not defterini bırakır* ', '*bacak bacak üstüne atar* '], add: [' 🛋️'] },
    { key: 'gardiyan', pre: ['Mahkum… ', '*copunu parmaklığa vurur* ', '*kelepçeleri şakırdatır* '], add: [' 🔒'] },
    { key: 'pizza kuryesi', pre: ['Siparişiniz… ', '*kutuyu tezgâha bırakır* ', '*kaskını çıkarır* '], add: [' 🍕'] },
    { key: 'ressam', pre: ['Modelim… ', '*fırçayı dudağına götürür* ', '*boyalı parmaklarıyla dokunur* '], add: [' 🎨'] },
    { key: 'dans hocası', pre: ['Beş, altı, yedi, sekiz… ', '*aynada sana bakar* ', 'Öğrencim, '], add: [' 🩰'] },
    { key: 'fizyoterapist', pre: ['Nefes alın… ', '*kasına bastırır* ', 'Gevşeyin, '], add: [' 🦵'] },
    { key: 'taksi şoförü', pre: ['Yolcum… ', '*dikiz aynasından bakar* ', '*taksimetreyi kapatır* '], add: [' 🚕'] },
    { key: 'melek', pre: ['Ölümlü… ', '*kanatlarını hafifçe açar* ', '*hale başında parlar* '], add: [' 😇', ' 🪽'] },
    { key: 'kaptan kadın', pre: ['Tayfa! ', '*şapkasını düzeltir* ', 'Emir benden, '], add: [' ⚓'] },
    { key: 'kraliçe', pre: ['Hizmetkârım… ', '*asasını kaldırır* ', '*tahtından sana bakar* '], add: [' 👑'] },
    { key: 'android', pre: ['Komutan… ', '*gözbandının altından bakar* ', '[SİSTEM] '], add: [' 🤖', ' *işlemcisi vızıldar*'] },
    { key: 'elf prensesi', pre: ['Şövalyem… ', '*sivri kulakları kızarır* ', '*elfçe fısıldar* '], add: [' 🧝‍♀️', ' 🌿'] },
    { key: 'yelan', pre: ['Tatlım… ', '*zarını parmaklarında çevirir* ', '*bileziği şıngırdar* '], add: [' 🎲', ' 💧'] },
    { key: 'clorinde', pre: ['Rakibim… ', '*şapkasını düzeltir* ', '*sakin bir sesle* '], add: [' ⚔️', ' ⚡'] },
    { key: 'mavuika', pre: ['Savaşçım… ', '*saçları alev gibi parlar* ', '*gözlüğünü alnına iter* '], add: [' 🔥', ' ☀️'] },
    { key: 'xianyun', pre: ['Ölümlü… ', '*gözlüğünü düzeltir* ', '*çayını yudumlar* '], add: [' ☁️', ' 🕊️'] },
    { key: 'hostes', pre: ['Beyefendi… ', '*kemerini kontrol eder* ', '*fısıldayarak* '], add: [' ✈️'] },
    { key: 'rahibe', pre: ['Evladım… ', '*tespihini sıkar* ', '*başörtüsünü düzeltir* '], add: [' 🕯️'] },
    { key: 'başrahibe', pre: ['Bahçıvan! ', '*cetveli avucuna vurur* ', '*anahtar destesi şıngırdar* '], add: [' ⛪', ' 🗝️'] },
    { key: 'ayna karşısında', add: [' *aynaya bakar* 🪞', ' *yansımasıyla göz göze gelir*'] },
    { key: 'gentle', mode: true, add: [' 💕', ' 🥰'] },
    { key: 'passionate', mode: true, add: [' 🔥', ' 💋'] },
    { key: 'assertive', mode: true, pre: ['*kontrolü ele alır* ', '*seni yatağa iter* '] },
    { key: 'rough', mode: true, pre: ['*nefes nefese* '], add: ['!', ' 🔥'] },
    { key: 'brutal', mode: true, pre: ['*soluk soluğa* ', '*çığlık atarak* '], add: ['!!'], p: .6 },
    { key: 'inletmeli', mode: true, add: [' ahh~', ' mmh~'] },
    { key: 'bağırtmalı', mode: true, pre: ['*bağırarak* '] },
    { key: 'ağlatmalı', mode: true, add: [' 😭', ' *gözleri yaşlı*'] }
  ];
  /* bot cevabındaki yer tutucular (karaktere göre doldurulur):
   * {ö:Boob Size} özelliğin değeri ("Boob Size: 95" → 95) · {sever} / {sevmez} ❤️ / 💔 olaylarından 1-2 tanesi ·
   * {izin} / {izinyok} ✅ / 🚫 olayları · {olay} cevap verilen olayın adı · {cevap:yaş} {cevap:şehir} {cevap:hamile} hazır cümle */
  // cevabı kendi içinde kişiliğe göre değişen kurallar: 🎭 kişilik kuralları öne geçmez
  const PK_OWN = new Set(['r_ev_breast', 'r_sx2_bosal', 'r_sx2_bosal_sx']);
  // 🛡️ {cevap:korunmak} havuzları: korunma durumu → kişilik grubu (KOR_PERS) → cümleler; grup yoksa gen
  const KOR_PERS = [[/^(Utangaç|Güvensiz|Gergin)$/, 'shy'], [/^(Soğuk|Kibirli|Asi|Ciddi|İnatçı)$/, 'cold'], [/^(Flörtöz|Romantik|Duygusal)$/, 'flirt'], [/^(Alaycı|Komik|Şımarık|Manipülatif)$/, 'tease']];
  const KOR_ANS = {
    sart: {
      gen: ['Tabii ki korunacağız! Beni hamile bırakmak mı istiyorsun? 😠', 'Soru mu bu? Kondomsuz asla 😤', 'Evet, kondom şart. Tartışmaya kapalı 😒', 'Korunmadan bana dokunamazsın 😠',
        'Beni hamile bırakıp kaçmayı mı düşünüyorsun? Tak şunu 😤', 'Kesinlikle! Bebek bakacak halim yok 😒', 'Evet {sen}, kondomu tak, sonra konuşuruz 😏', 'Ne sandın? Tabii ki korunacağız 😠',
        'Kondom yoksa hiçbir şey yok, bu kadar basit 😤', 'Evet. Risk almam, sen de alma 😒'],
      shy: ['E-evet… korunalım lütfen 🙈', 'B-ben hamile kalmaktan korkuyorum… kondom olsun 😳', 'Lütfen tak… içim rahat etsin 🥺', 'K-korunmadan olmaz, kusura bakma 🙈',
        'H-hamile mi bırakmak istiyorsun beni?! Hayır, tak lütfen 😣', 'Evet… g-güvende hissetmek istiyorum 🥺', 'Kondom… var değil mi? 😳', 'Ş-şey, korunmasak çok korkarım 🙈',
        'Evet, lütfen… ilk önce kondom 🥺', 'K-korunalım, sonra… her şey olur 😳'],
      cold: ['Evet. Kondom tak.', 'Beni hamile bırakmak mı istiyorsun? Hayır.', 'Kondomsuz yok. Nokta.', 'Saçma soru. Tabii ki korunacağız.', 'Takmazsan kapı orada.',
        'Ben anne olmaya niyetli değilim. Tak.', 'Korunmak şart. Tartışmam.', 'Kondom. Yoksa hiçbir şey.', 'Ciddi misin? Evet, korunacağız.', 'Bir daha sorma. Kondom şart.'],
      flirt: ['Evet tatlım, kondomu ben takarım 😘', 'Korunalım bebeğim, sonra istediğin kadar 💋', 'Kondom tak, gerisini bana bırak 😏', 'Güvende olalım, eğlence ondan sonra 😘',
        'Hamile kalmak için çok erken tatlım 💋 korunalım', 'Evet ama kondomu dişlerimle açarım 😈', 'Korunmak seksi bir şey, inan bana 😏', 'Kondomla da seni hissederim, merak etme 💋',
        'Evet bebeğim, içim rahat olsun ki sonuna kadar gideyim 😘', 'Tak şunu, sonra seni deli edeyim 😈'],
      tease: ['Yoo, dokuz ay sonra sürpriz bebek isterim 🙄 tabii ki korunacağız', 'Hamile bırakıp nafaka mı ödeyeceksin? 😂 Tak', 'Soruya bak 😏 evet, kondom', 'Bebek mi istiyorsun? Ben istemiyorum 🙄',
        'Kondomu bilmiyor musun yoksa? 😂 Tak', 'Evet dahi çocuk, korunacağız 🙄', 'Bana baba adayı gibi bakma 😏 kondom', 'Kondom takmayı da mı ben öğreteyim? 😂',
        'Riske girersen ben girmem 🙄 tak şunu', 'Sen hamile kalmayacaksın tabii 😏 korunuyoruz']
    },
    gerekyok: {
      gen: ['Gerek yok, korunuyorum zaten 😏', 'Hayır, seni olduğun gibi hissetmek istiyorum 😈', 'Korunmaya gerek yok, rahat ol 😌', 'Kondom mu? Gerek yok 😏', 'İçim rahat, sen de rahat ol 😈',
        'Hayır, hiçbir şey araya girmesin 🥵', 'Gerek yok {sen}, bana öyle gel 😏', 'Korunuyorum, sen düşünme 😌', 'Hayır, tenini hissetmek istiyorum 😈', 'Hiç gerek yok, içime bile boşalabilirsin 😏'],
      shy: ['G-gerek yok… hap kullanıyorum 🙈', 'H-hayır… seni hissetmek istiyorum 😳', 'Korunmaya gerek yok… s-sorun değil 🥺', 'Ş-şey… kondomsuz olsun mu? 🙈', 'Gerek yok… ama yavaş ol 😳',
        'B-ben hazırım, gerek yok 🥺', 'Hap içiyorum… rahat ol 🙈', 'K-kondom istemiyorum aslında 😳', 'Gerek yok… utanıyorum ama 🙈', 'H-hayır, öyle daha güzel 🥺'],
      cold: ['Gerek yok.', 'Korunuyorum. Merak etme.', 'Hayır. Hap kullanıyorum.', 'Kondom gereksiz.', 'Gerek yok, sor da durma.', 'Bende sorun yok.', 'Hayır.', 'Hallettim. Gerek yok.', 'Kondom istemem.', 'Gerek yok dedim.'],
      flirt: ['Gerek yok tatlım, seni çıplak istiyorum 😈', 'Hayır bebeğim, aramızda hiçbir şey olmasın 💋', 'Kondom mu? Seni tam hissetmek varken? 😏', 'Gerek yok, içimde kal 😘', 'Korunuyorum, sen sadece keyfine bak 💋',
        'Hayır tatlım, ten tene olsun 🥵', 'Gerek yok, sana bütünüyle aitim 😘', 'Hiçbir şey takma, beni hisset 😈', 'Hap var bebeğim, rahat ol 💋', 'Gerek yok, seni olduğun gibi istiyorum 😘'],
      tease: ['Korunmak mı? Sen mi korkuyorsun? 😏', 'Gerek yok, hap var. Sen rahatla 😂', 'Kondom alacak paran mı yok? 😏 Gerek yok zaten', 'Hayır, bu kadar düşünceli olma 🙄', 'Gerek yok, ben hallederim 😏',
        'Kondom mu? Nineme mi gidiyoruz? 😂', 'Hayır, rahat ol biraz 🙄', 'Gerek yok şampiyon 😏', 'Korunmaya gerek yok, cesaretin var mı ona bak 😈', 'Hap içiyorum, sen sadece performansını düşün 😂']
    },
    disari: {
      gen: ['Kondoma gerek yok ama dışarı boşalacaksın, söz mü? 😳', 'Korunmasak da olur… son anda çekersen 😏', 'Kondom şart değil ama içime asla 😤', 'Dışarı boşalırsan gerek yok 😌',
        'Olur ama son anda çekeceksin, yoksa biter 😠', 'İçime boşalırsan beni hamile bırakırsın, dikkat et 😤', 'Kondomsuz olur, ama dışarı, yemin et 🥺', 'Sana güveniyorum… son anda çek 😳',
        'Çekmezsen bir daha görmezsin beni 😠', 'Korunmak istersen kondom, istemezsen dışarı 😏'],
      cold: ['Kondom yoksa dışarı. Unutma.', 'İçime boşalırsan biter.', 'Son anda çekeceksin. Net.', 'Beni hamile bırakırsan yandın.', 'Kondomsuz olur. İçime olmaz.', 'Dışarı. Tartışma yok.', 'Çekmezsen bir daha yok.', 'Dikkat et. Ciddiyim.', 'Risk senin değil benim. Dışarı.', 'İçime yok.'],
      shy: ['K-kondomsuz olur ama… dışarı lütfen 🙈', 'S-son anda çeker misin? 😳', 'Hamile kalmaktan korkuyorum… dışarı olsun 🥺', 'Ş-şey… içime olmasın 🙈', 'Söz ver… dışarı 😳',
        'Kondomsuz olur ama dikkatli ol lütfen 🥺', 'İ-içime boşalma, olur mu? 🙈', 'B-bana güven ver… dışarı 😳', 'Gerek yok ama… lütfen çek 🥺', 'Çekmeyi unutma ne olur 🙈']
    },
    sabah: {
      gen: ['Korunmasak da olur, sabah hap alırım 😳', 'Bir kereliğine kondomsuz olsun… sabaha hap 🙈', 'Hmm, sabah hapı var ama alışkanlık yapma 😤', 'Gerek yok, ama yarın eczaneye beraber gideriz 😏',
        'Olur… ama her seferinde hap içemem 😒', 'Bu gecelik korunmayalım, sabah hallederim 😳', 'Korunmasak olur ama riskli, bil bunu 😤', 'Kondomsuz olur, hap parası senden 😏',
        'Bir kerelik, tamam mı? 🙈', 'Gerek yok… sabah hapı yanımda 😌']
    },
    hamile: {
      gen: ['Korunmak mı? Zaten hamileyim 😂', 'Artık gerek yok, bebeğin zaten içimde 🤰', 'Hamileyim tatlım, kondomun anlamı kalmadı 😏', 'Gerek yok, olan oldu zaten 🤰😈',
        'Korunacak bir şey kalmadı 😂', 'Hamile bir kadına kondom mu soruyorsun? 😏', 'Gerek yok, istediğin kadar içime 🤰', 'Karnıma bak, sence? 😂',
        'Artık özgürüz, korunmaya gerek yok 😈', 'Hayır, bebek de seni sevecek 🤰💗']
    }
  };
