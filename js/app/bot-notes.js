  const BOT_ANS = {
    'yaş': ch => ch.age ? pickOne([`${ch.age} yaşındayım 😊`, `${ch.age}… genç sayılırım değil mi? 😏`, `${ch.age} yaşındayım, neden sordun? 😌`]) : pickOne(['Yaşımı söylemem 😏', 'Kadına yaş sorulmaz 😌']),
    'şehir': ch => { const ben = s => s + ({ ı: 'yım', i: 'yim', u: 'yum', ü: 'yüm', a: 'yım', e: 'yim' })[s.slice(-1)];
      const co = ch.city && Stories.World && Stories.World.countryOf(ch.city), abroad = co && co.id !== 'tr' && co.name !== ch.city;
      if (abroad) return pickOne([`${trEk(co.name, 'den')} geliyorum ${co.flag} ${ch.city} kızıyım 😊`, `${ch.city}, ${co.name} ${co.flag}… gelmek ister misin? 😏`, `Memleketim ${co.name} ${co.flag}, ${trEk(ch.city, 'de')} büyüdüm 😌`]);
      return ch.city ? pickOne([`${ben(trEk(ch.city, 'li'))} 😊`, `${ch.city}… gelmek ister misin? 😏`, `Ben ${ben(trEk(ch.city, 'de'))} 🏙️`]) : pickOne(['Bir yerlerden işte 😏', 'Söylesem gelir misin? 😌']); },
    hamile: ch => (ch.fields || {}).hamile ? pickOne(['Evet… hamileyim 🥺💗', 'Evet, karnımda bebeğimiz var 🤰', 'Evet… senden 🙈💕']) : pickOne(['Hayır, değilim… şimdilik 😏', 'Hayır 😌 ama dikkatli ol', 'Değilim… istiyor musun yoksa? 🙈']),
    // 🛡️ nereye boşalayım / içine boşalabilir miyim: korunmasına göre (cumAskPool; çekingense %50 arkasını ya da başka yeri önerir)
    'boşal': ch => {
      const p = cumAskPool(ch);
      return pickOne(p.alt.length && Math.random() < .5 ? p.alt : p.pool);
    },
    // 🍑 arkana boşalabilir miyim: anal tercihine (evqOf: ❤️ / 💔 / 🚫) ve şu an anal pozisyonda olup olmadığına göre
    'arkaboşal': (ch, ctx) => pickOne(arkaAskPool(ch, ctx.pos).pool),
    // ❤️ 🤝 😤 ilişki değerleri
    sevgi: ch => { const a = relV(ch, 'aşk'); return a >= 80 ? pickOne(['Deli gibi seviyorum 💞', 'Bunu sormana gerek var mı? Seni seviyorum 💗']) : a >= 50 ? pickOne(['Galiba evet… 💗', 'Seni seviyorum sanırım 🙈💕']) : a >= 20 ? pickOne(['Senden hoşlanıyorum 🙈', 'Kalbim bir şeyler söylüyor… 😌']) : pickOne(['Henüz bilmiyorum… 🤔', 'Biraz erken değil mi? 😅']); },
    'güven': ch => { const g = relV(ch, 'güven'); return g >= 70 ? pickOne(['Sana tamamen güveniyorum 🤝💗', 'Hem de çok 🥰']) : g >= 35 ? pickOne(['Güvenmeye başladım 😌', 'Evet… çoğu zaman 🙂']) : pickOne(['Henüz tam değil 😕', 'Bunu kazanman lazım 😏']); },
    'kıskanç': ch => { const k = relV(ch, 'kıskançlık'), t = (ch.traits || []).includes('Kıskanç'); return t || k >= 50 ? pickOne(['Hem de nasıl 😤', 'Başka kıza bakarsan görürsün 😠', 'Seni kimseyle paylaşamam 😤']) : pickOne(['Pek kıskanç değilimdir 😌', 'Biraz… belki 😏', 'Sana güveniyorum, kıskanmam 🙂']); },
    'özledin': ch => { const a = relV(ch, 'aşk'); return a >= 50 ? pickOne(['Çok özledim 🥺💗', 'Her dakika aklımdaydın 💭']) : pickOne(['Biraz 😏', 'Belki 🙈']); },
    'evlen': ch => { const a = relV(ch, 'aşk'); return a >= 80 ? pickOne(['Evet! 💍🥺', 'Bunu bekliyordum… evet 💞']) : a >= 50 ? pickOne(['Biraz erken ama… düşünürüm 🙈', 'Belki bir gün 💍😌']) : pickOne(['Daha çok erken 😅', 'Önce bir kahve içelim 😂']); },
    'sevgili': ch => (ch.traits || []).includes('Sadık') || relV(ch, 'aşk') >= 50 ? pickOne(['Sadece sen varsın 💗', 'Kimse yok, sadece sen 🥰']) : pickOne(['Şu an kimse yok… 😏', 'Neden sordun, aday mısın? 😉']),
    // 🤰 bebek / süt
    bebek: ch => (ch.fields || {}).hamile ? pickOne(['Zaten yolda 🤰💗', 'Bebeğimiz geliyor bile 🥺']) : evAllowed(ch, 'control pill') ? pickOne(['Şimdilik hap içiyorum, erken 😌', 'Bir gün… ama şimdi değil 🙈']) : evAllowed(ch, 'nothing') ? pickOne(['Seninle olsa… neden olmasın 🥺', 'Hiç korunmuyorum zaten 😏🍼']) : pickOne(['Şimdi değil, dikkatli olalım 😳', 'Henüz hazır değilim 🙈']),
    'süt': ch => { const s = relV(ch, 'süt');
      if (!(ch.fields || {}).hamile) return pickOne(['Hamile değilim ki 😅', 'Hamile kalırsam olur 😏', 'Şimdilik yok… ama beni hamile bırakırsan 🍼😈', 'Yok canım 🙈 hamile değilim', 'Daha değil… istiyor musun yoksa? 😏🍼', 'Süt mü? Önce bebek lazım 😂']);
      return s >= 70 ? pickOne(['Göğüslerim taşıyor, sütüm var 🍼🥵', 'Hem de çok… sızdırıyorum bile 😩🍼', 'Evet, dolu dolu… emersen rahatlarım 🥺', 'Tişörtüm ıslandı bak 🙈🍼', 'Sağmazsan patlayacaklar 😩'])
        : s >= 30 ? pickOne(['Evet, göğüslerim dolu 🍼', 'Sızlıyor bile… emmek ister misin? 😏', 'Var… tadına bakmak ister misin? 😈🍼', 'Geliyor, sıkınca damlıyor 😳'])
        : pickOne(['Biraz geliyor 🍼', 'Henüz az 🙈', 'Damla damla… daha yeni başladı 😳', 'Az ama tatlı 😏🍼']); },
    // 🍒 meme: emmek / yalamak / dokunmak / ısırmak / uçları. Göğüs bedeni, hamilelik ve 🍼 Süt, kişilik
    // 🙏 içine boşalmak için ısrar: korunmasına ve kaçıncı ısrar olduğuna göre (Pull-Out: önce "hayır, tut", 3. ısrarda Aşk 70+ ise yumuşar)
    'ısrar': (ch, ctx) => {
      const s = hitapOf(ch), n = ctx.israr || 1, k = (ch.fields || {}).hamile ? 'koricine' : ctx.kor, a = relV(ch, 'aşk');
      if (k === 'koricine' || k === 'korhap') return pickOne([`Boşal içime ${s}, rahatla 😩💦`, 'Tutma artık, hepsini içime ver 🥵', `Hadi rahatla ${s}, hak ettin bunu 😈`, 'İçimde rahatlamak istiyorsan hiç tutma kendini 😩', 'İzin mi? Yalvarıyorum, içime! 🥵', `Bırak kendini ${s}, ben buradayım 💗`]);
      if (k === 'korkondom') return pickOne(['Kondomun içine boşal, rahatla 😈', `Hadi ${s}, doldur o kondomu 🥵`, 'Boşal, kondom var, korkma 😏', 'Rahatla, istediğin kadar boşal 😩']);
      if (k === 'korsabah') return n >= 2 ? pickOne([`Peki… boşal ${s}, sabah hap alırım 😳`, 'Tamam tamam… içime, ama sabah eczaneye sen gidiyorsun 😩', 'Dayanamıyorsun değil mi… boşal o zaman 🥵']) : pickOne(['Emin misin? Sabah hap almam lazım… 😳', 'Biraz daha tut, sonra düşünürüz 😏', 'İçime mi? Hmm… bir kez daha iste 😈']);
      if (k === 'korpullout') {
        if (n >= 3 && a >= 70) return pickOne([`Peki ${s}… bu seferlik… içimde rahatla 😩`, 'Of… tamam, dayanamıyorum ben de, içime ver 🥵 ama bir daha yok!', 'Senin için… peki… ama sabah konuşacağız 😳']);
        if (n >= 2) return pickOne([`Lütfen ${s}… tut biraz, dışarı vereceksin 🥺`, 'Yalvarma… biliyorsun içime olmaz 😣', 'Hayır, tut içinde… sonra dışarı 😩', 'Göğüslerime ver, orada rahatla 😏💦']);
        return pickOne(['Hayır, tut! İçime değil 😣', 'İçime boşalma tamam mı, söz vermiştin 😤', `Hayır ${s}, tut… dışarı rahatlarsın 🥺`, 'Tut tut tut, sakın! 😳']);
      }
      return n >= 3 && a >= 80 ? pickOne(['Delirdin mi… peki, ama bu son 😰', 'Of… tamam, içime… ama korkuyorum 😳']) : pickOne(['Hayır! Korunmuyoruz, dışarı! 😰', 'Olmaz, hamile kalırım! Çık! 😣', `Lütfen ${s}, içime değil 🥺`, 'Hayır dedim, tut ve çık 😤']);
    },
    // 💦 "boşalıcam, az kaldı, hepsi ucunda, sana boşalmak istiyorum": şu anki pozisyona göre nereye (ağız, göğüs, el, ayak,
    // kalça, arka, önden: korunmasına göre), ardından bazen değerlere göre bir cümle (onun 💗 Uyarılma / 😣 Acı, senin 💦 Cum,
    // bu sohbetteki boşalma / orgazm sayısı)
    'boşalıcam': (ch, ctx) => {
      const s = hitapOf(ch), low = x => String(x || '').toLocaleLowerCase('tr'), p = ctx.pos, t = low(p && p.title), tags = ((p && p.tags) || []).map(low);
      const where = !p ? 'yok' : /blowjob|deepthroat|oral|69/.test(t) ? 'agiz' : /titfuck/.test(t) ? 'gogus' : /handjob|masturbation/.test(t) ? 'el'
        : /footjob|legjob/.test(t) ? 'ayak' : /buttjob|hotdog/.test(t) ? 'kalca' : tags.includes('anal') || /anal/.test(t) ? 'anal'
        : tags.includes('vajinal') ? 'vajinal' : low(catOfEv(p).label) === 'eat' ? 'onu' : 'diger';
      const POS = {
        yok: ['Daha dokunmadım bile, şimdiden mi? 😏', `Gel o zaman ${s}, bekliyorum 😈`, 'Bunu yanıma gelip söyle 🥵', 'Yazarken bile mi? Ahh… gel buraya 😩', 'Tut biraz, gelince hepsini bana ver 😈'],
        agiz: ['Ağzıma ver, hepsini yutacağım 😈💦', `Hadi ${s}, dilimin üstüne 👅`, 'Çıkarma, ağzımda boşal 🥵', 'Yüzüme mi ağzıma mı? Sen seç 😏', 'Boğazıma bırak, tek damla kaçmasın 😩', 'Gözlerime bakarak ver 👅💦'],
        gogus: ['Göğüslerime boşal 😩💦', 'Aralarında patla, sıkıca tutuyorum 🥵', `Hadi ${s}, göğsümü boya 🥛`, 'Boynuma kadar fışkırt 😈', 'Göğüslerimi sıkıyorum, bırak kendini 😩'],
        el: ['Elimde boşal, durmuyorum 😈', `Hadi ${s}, avucuma ver 🥵`, 'Hızlandırıyorum… bırak kendini 😩', 'Elimden akıt, sonra yalarım 😏💦', 'Zonkladığını hissediyorum, hadi 🥵'],
        ayak: ['Ayaklarıma boşal 😏', 'Tabanlarıma akıt, bayılırım 🥵', `Hadi ${s}, bacaklarıma ver 😈`, 'Parmaklarımın arasında patla 😩'],
        kalca: ['Kalçama boşal 🍑💦', `Hadi ${s}, belime fışkırt 😈`, 'Kalçalarımın arasında patla 🥵', 'Sırtıma kadar akıt 😩'],
        anal: ['Arkama boşal, hepsini içime 😩💦', 'Çıkarma, en derinde bitir 🥵', `Hadi ${s}, doldur arkamı 😈`, 'Arkamda zonkluyorsun… bırak kendini 😩', 'Orada risk yok, hepsini ver 😏💦'],
        onu: ['Bana dokunmadan mı? 😳 Önce beni bitir 😈', 'Dur bakalım, önce ben geleceğim 😏', 'Sabret, sıra sende 😩'],
        diger: [`Hadi ${s}, bırak kendini 😩💦`, 'Hepsini ver bana 🥵', 'Boşal, istiyorum 😈', 'Gel, tutma artık 😩']
      };
      let a;
      if (where !== 'vajinal') a = pickOne(POS[where]);
      else {
        const k = (ch.fields || {}).hamile ? 'koricine' : ctx.kor;
        a = k === 'koricine' || k === 'korhap' ? pickOne([`Hadi ${s}, içime boşal 😩💦`, 'Bembeyaz sütünü içime sal 🥛🥵', 'Tutma, hepsini içime ver 😈', `İçimde rahatla ${s} 😩`, 'Ben de geliyorum… birlikte, içime! 🥵', 'Doldur beni, şimdi 💦'])
          : k === 'korkondom' ? pickOne(['Bırak kendini, kondom var 😈', `Hadi ${s}, doldur o kondomu 🥵`, 'Boşal, korkma 😩', 'İçimdeyken bitir, korunuyoruz 😏'])
          : k === 'korsabah' ? pickOne(['İçime mi? Peki… sabah hap alırım 😳', `Boşal ${s}, gerisini sabah düşünürüz 😩`, 'Dışarı daha iyi ama… dayanamıyorsan içime 🥵'])
          : k === 'korpullout' ? pickOne(['Çık! Dışarı boşal 😰', `Karnıma ${s}, içime değil! 😣`, 'Çek şimdi, göğüslerime ver 😩💦', 'Söz vermiştin, dışarı! 😳', 'Çık ve sütünü üstüme akıt 🥛😈'])
          : pickOne(['Çık hemen, korunmuyoruz! 😱', 'İçime değil! Dışarı! 😰', `Lütfen ${s}, çek! 🥺`, 'Dur dur, çık! 😣']);
        // önden pozisyonun kendisi de bazen başa gelir
        const PRE = [[/missionary/, 'Gözlerime bak… '], [/doggy/, 'Kalçamı sıkı tut… '], [/cowgirl/, 'Üstündeyken… '], [/spooning/, 'Sarıl bana sıkıca… '], [/standing/, 'Duvara bastır beni… '], [/lap/, 'Kucağındayken… ']];
        const pre = PRE.find(([re]) => re.test(t));
        if (pre && Math.random() < .5) a = pre[1] + a;
      }
      if (where === 'onu' || Math.random() > .7) return a;
      // 📊 değerlere göre ek cümle (ilk tutan)
      const me = l => { const q = allParams().find(x => x.who === 'me' && low(x.label) === l); return q ? paramVal(S().user, q) : null; };
      const cum = me('cum'), ua = relV(ch, 'uyarılma'), aci = relV(ch, 'acı');
      const add = ua >= 60 ? ['Bekle… ben de geliyorum! 😩', 'Birlikte… şimdi! 🥵', 'Ben de çok yakınım, durma! 😵‍💫']
        : aci >= 60 ? ['Çabuk ol, acıyor 😣', 'Hadi bitir artık 😖']
        : (ctx.orgN || 0) >= 3 ? ['Ben çoktan bittim, sıra sende 🫠', 'Bacaklarım titriyor, gel artık 😵‍💫']
        : (ctx.cumN || 0) >= 3 ? ['Yine mi? Doymuyorsun 😏', 'Hâlâ kaldı mı sende? 😳']
        : cum != null && cum >= 80 ? ['Ne kadar dolusun… hepsini ver 🥵', 'Biriktirdiğin her damlayı istiyorum 😈']
        : cum != null && cum <= 20 ? ['Kaldı mı ki bende? 😏', 'Son damlalarını da ver 😩'] : null;
      return add ? a + ' ' + pickOne(add) : a;
    },
    // 🍼 Breastfeeding: hamile ve sütü varsa süt, yoksa sadece emme
    // genel (sütlü / sütsüz) + 🍒 göğüs bedenine + 🎭 kişiliğe göre; kişilik %40, beden %30 öne geçer
    'emzir': ch => { const s = relV(ch, 'süt'), h = hitapOf(ch), milk = (ch.fields || {}).hamile && s >= 10, tr = ch.traits || [];
      const gen = milk ? ['Em beni, sütüm sana aksın 🍼😩', `İç ${h}, hepsi senin 🍼`, 'Sütüm ağzına doluyor, hissediyor musun? 😳🍼', 'Her emişinde içim titriyor 🥵🍼', 'Göğüslerim boşaldıkça rahatlıyorum… ahh 😩', 'Sıcacık sütüm dilinde 🍼😈', 'Emdikçe ıslanıyorum, durma 💦', 'Bebeğimizden önce sen içiyorsun 🙈🍼', 'Uçlarımı bırakma, süt geliyor 😩🍼', 'Ahh… emişin beni orgazma götürecek 🥵',
        'Sütüm dudaklarından taşıyor 🍼😳', 'Bir göğsüm boşaldı, öbürüne geç 😏🍼', 'Emdikçe sütüm daha çok geliyor 😩', `Doy ${h}, hepsi senin için birikti 🍼`, 'Göğsümü sıkıp ağzına sağıyorum 😈🍼', 'Sütümün tadı tatlı mı? 😏🍼', 'Ahh… sütüm akarken bacaklarım titriyor 🥵', 'Yudum yudum iç beni 🍼😩', 'Göğüslerim hafifliyor, sen doluyorsun 😈', 'Emzirirken gelmek üzereyim 😩🍼']
        : ['Emişin beni eritiyor 😩', 'Uçlarımı em, daha sert 🥵', `Ahh ${h}… dudakların göğsümde 😩`, 'Sütüm yok ama emmene bayılıyorum 😈', 'Her emişte bacaklarımın arası ıslanıyor 💦', 'Dilini uçlarımda gezdir 🥵', 'Göğüslerimi bebeğin gibi em 🙈', 'Hafif ısır… ahh 😩', 'Böyle emersen gelirim 🥵', 'Durma, uçlarım çok hassas 😳',
        'Sütüm olmasa da emzirmeye bayılıyorum 😈', 'Uçlarım ağzında dimdik oldu 🥵', 'Emdikçe göğsümden aşağı ürperti iniyor 🫠', `Başını göğsüme bastırıyorum ${h} 😩`, 'Bir gün süt de gelecek, şimdilik em 😏', 'Dilinle uçlarımı oyna, ahh 🥵', 'Öbür göğsümü de unutma 😈', 'Emişin içimi zonklatıyor 😩', 'Kucağıma uzan, emmeye devam et 🥰', 'Ahh… emerken gözlerime bak 🥵'];
      const bs = traitVal(ch, 'Boob Size'), size = /9[05]/.test(bs) ? 'big' : /8[05]/.test(bs) ? 'mid' : /7[05]/.test(bs) ? 'small' : '';
      const SIZE = {
        big: milk ? ['Bu kocaman göğüsler süt dolu, doyasıya iç 🍼😈', 'İri göğsüm ağzına sığmıyor ama sütüm akıyor 😩🍼', 'Ağır göğüslerim sütle şişti, boşalt beni 🥺🍼', 'Yüzünü dolgun göğsüme göm ve iç 🍼🥵', 'Göğsüm o kadar dolu ki sıkınca fışkırıyor 😳🍼', 'İki elinle tut, kocaman göğsümü sağ 😈🍼']
          : ['Bu kocaman göğsü ağzına sığdırabilecek misin? 😈', 'Yüzün iri göğsümde kayboldu 🥵', 'Ağır göğsümü ağzına bastırıyorum 😩', 'İki elinle tut, ancak öyle emersin 😏', 'Dolgun göğüslerim emilmeye bayılır 🥵', 'Göğsüm yüzünü kapladı, nefes alabiliyor musun? 😈'],
        mid: milk ? ['Göğsüm tam ağzına göre, sütüm akıyor 🍼😩', 'Avucunda sıkıp emdikçe süt geliyor 🍼', 'Dolgun ve sütlü, tam kıvamında 😈🍼', 'Bir yudum daha, göğsüm hâlâ dolu 🥵🍼', 'Göğsümü avuçla ve iç 😩🍼', 'Sütüm sana tam yetecek kadar 😏🍼']
          : ['Göğsüm tam ağzına göre 😏', 'Avuçlayıp em, dolgun dolgun 🥵', 'Uçlarım ağzında, göğsüm avucunda 😩', 'Tam kıvamında göğüslerim senin 😈', 'İkisi de sıra bekliyor 😏', 'Göğsümü sıkarak em 🥵'],
        small: milk ? ['Küçük ama sütle doldu, iç 🍼🥺', 'Minik göğsümden süt geliyor, inanamıyorum 😳🍼', 'Küçük göğsüm tamamen ağzında, sütüm dilinde 🍼😩', 'Hamilelikte büyüdüler, şimdi sütlüler 🍼😈', 'Az ama tatlı sütüm senin 🍼🙈', 'Minik göğsümü sağ, damla damla 🍼🥵']
          : ['Küçük göğsüm tamamen ağzında 🙈', 'Minik ama uçlarım çok hassas 😩', 'Küçük göğsümü ağzınla kapladın 🥵', 'Utanıyorum ama emmene bayılıyorum 🙈', 'Küçük olunca her emiş daha çok hissediliyor 😳', 'Minik göğsüm seni seviyor 🥺']
      };
      const PERS = {
        'Utangaç': ['B-bebek gibi emiyorsun… çok utanıyorum 🙈', 'Y-yüzüme bakma, sadece em 😳', 'B-böyle emzirmek garip ama… güzel 🥺', 'S-sesim çıkıyor, özür dilerim 🙈', 'K-kızardım ama durma 😳', 'B-başını okşayayım mı? 🥺'],
        'Flörtöz': ['Böyle emen bir bebek daha görmedim 😘', 'Uçlarımı bırakırsan seni bırakırım 😉', 'Dudakların göğsüme çok yakıştı 😏', 'Emdikçe seni daha çok istiyorum 😘', 'Biraz ısır, yaramaz 😉', 'Göğsümü sana hediye ediyorum 😏'],
        'Romantik': ['Seni göğsümde besliyorum, en özel an bu 💞', 'Başını okşarken kalbim eriyor 🌹', 'Bu kadar yakın olmak çok güzel 💗', 'Göğsümde nefesini hissediyorum 🥰', 'Seni böyle sevmek sonsuz olsun 💞', 'Bu bağ ikimize ait 🌹'],
        'Soğuk': ['Em. Konuşma.', 'Hm. Devam.', 'Daha yavaş.', 'Fena değil.', 'Isırma.', 'Tamam, öbürüne geç.'],
        'Kibirli': ['Göğsümü emmek bir ayrıcalık 💅', 'Teşekkür etmeyi unutma 💁‍♀️', 'Bu göğüsler herkese verilmez 💅', 'Doğru düzgün em, kraliçeni üzme 👑', 'Bana tapar gibi em 💁‍♀️', 'Şanslısın, biliyorsun 💅'],
        'Alaycı': ['Koca adam bebek gibi emiyor, ne tatlı 😏', 'Biberon mu getireyim? 🙄', 'Doydun mu kahraman? 😏', 'Bu kadar acıkmış mıydın? 🙄', 'Gülme beni, emmeye devam et 😏', 'Mama saati 🙄'],
        'Neşeli': ['Hihi gıdıklanıyorum 😆', 'Mama saati, yaşasın 🥳', 'Emişin çok komik ve çok güzel 😄', 'Haha, uçlarım kızardı 😂', 'Bebeğim acıkmış 😆', 'Gülerken inliyorum 😄'],
        'Duygusal': ['Seni beslemek gözlerimi doldurdu 🥺', 'Bu kadar yakınlık beni ağlatıyor 🥹', 'Göğsümde kalmanı istiyorum hep 💗', 'İçim sevgiyle doldu 😢', 'Başını göğsüme yasla, bırakma 🥺', 'Bu anı hiç unutmayacağım 🥹'],
        'Çocuksu': ['Hihi bebek oldun 🙈', 'Yaa gıdıklanıyor 😚', 'Mama yiyor musun? 🍼', 'Hihi uçlarım ıslandı 🙈', 'Sana ninni söyleyeyim mi? 🎶', 'Yaa çok tatlısın 🥺'],
        'Şımarık': ['Emdikten sonra bana masaj yapacaksın 💅', 'Sadece bana bu kadar ilgi göster 😤', 'Güzelce em, hak ediyorum 💅', 'Hmpf, yavaş ol 😤', 'Bunun karşılığında hediye isterim 🎁', 'Uçlarım kızardı, dikkat et 😤'],
        'Asi': ['Daha sert em, korkma 🔥', 'Isır, umurumda değil 😈', 'Kimse beni böyle emzirmedi 😤', 'Hayvan gibi em 🔥', 'Bırakırsan kızarım 😤', 'Göğsümü yağmala 😈'],
        'Anaç': ['Gel, acıkmışsın 🤱', 'Yavaş yavaş, hepsi senin 🥰', 'Başını tutuyorum, rahat ol 🫶', 'Aferin, güzelce em 🍼', 'Doyana kadar buradayım 🤱', 'Uykun geldi mi? Göğsümde uyu 🌙'],
        'Özgüvenli': ['Göğsümü nasıl emeceğini ben göstereyim 😎', 'Tam böyle, iyi gidiyorsun 😏', 'Bu göğüsler mükemmel, biliyorum 😎', 'Ritmi ben ayarlarım 😏', 'Emdikçe seni yönetiyorum 😎', 'Böyle iyi 😏'],
        'Manipülatif': ['Em bakalım, karşılığını sonra konuşuruz 😏', 'Göğsüme bağımlı oldun, değil mi? 😈', 'Ben ne zaman dersem bırakırsın 💅', 'Her emiş bir söz demek 😏', 'Artık benimsin 😈', 'İyi çocuk, devam 💅'],
        'Gizemli': ['Sessizce em… 🌙', 'Bu sırrımız olsun 🤫', 'Göğsümün tadını kimse bilmez 🖤', 'Karanlıkta daha güzel 🌙', 'Fısıldamadan em 🤫', 'Bir sır daha paylaşıyoruz 🖤'],
        'Güvensiz': ['Göğüslerimi beğendin mi gerçekten? 🥺', 'İyi mi böyle? 😔', 'Ağzına uygun mu? 🥺', 'Beni böyle seviyor musun? 😣', 'Garip görünmüyor muyum? 🥺', 'Emdikçe kendimi güzel hissediyorum 😔'],
        'Meraklı': ['Tadı nasıl, söyle? 🤩', 'Sağ tarafla sol aynı mı? 😏', 'Böyle hissettireceğini bilmiyordum 😳', 'Bir de böyle dene 🤩', 'Her emişte ne hissediyorsun? 🤔', 'Daha önce hiç böyle denememiştim 😳']
      };
      const per = Object.keys(PERS).filter(k => tr.includes(k));
      const r = Math.random();
      if (per.length && r < .4) return pickOne(PERS[pickOne(per)]);
      if (size && r < .7) return pickOne(SIZE[size]);
      return pickOne(gen); },
    'sütiç': ch => { const s = relV(ch, 'süt');
      if (!(ch.fields || {}).hamile) return pickOne(['Önce hamile bırakman lazım 😏🍼', 'Sütüm yok ama emmene engel değil 😈', 'Hamile kalınca ilk sen içeceksin 🙈🍼', 'Şimdilik sadece hayal et 😏']);
      return s >= 50 ? pickOne(['İç… hepsi senin 😩🍼', 'Em de akıtayım ağzına 🥵🍼', 'Göğüslerim sana dolu dolu 😈🍼', 'Sağ beni, son damlasına kadar 😩', 'Tadı nasıl, tatlı mı? 😏🍼', 'Bebeğimizden önce sen 🙈🍼'])
        : pickOne(['Biraz var, sabırla em 😏🍼', 'Az geliyor, daha çok emmen lazım 😈', 'Damla damla… tadına bak 🙈🍼']); },
    memeem: ch => memeAns(ch, 'em'), memeyala: ch => memeAns(ch, 'yala'), memedokun: ch => memeAns(ch, 'dokun'), memeısır: ch => memeAns(ch, 'ısır'), memeuç: ch => memeAns(ch, 'uç'),
    // 🍑 kalça: yalamak / dokunmak (şaplak). Kalça bedeni, Anal Size, anal sevip sevmemesi
    'kalçayala': ch => kalcaAns(ch, 'yala'), 'kalçadokun': ch => kalcaAns(ch, 'dokun'),
    // 💗 onun durumu
    'azgın': ch => { const u = relV(ch, 'uyarılma'), s = relV(ch, 'şehvet'); return u >= 50 || s >= 60 ? pickOne(['Sırılsıklamım 😩', 'Seni şimdi istiyorum 🥵', 'Dokun da gör 😈']) : u >= 20 || s >= 20 ? pickOne(['Isınmaya başladım 😏', 'Biraz daha uğraş 😈']) : pickOne(['Henüz değil, ısıt beni 😏', 'Biraz yavaş başla 😌']); },
    'sertyavaş': ch => { const L = likedTitles(ch).map(t => t.toLocaleLowerCase('tr')), tr = ch.traits || [];
      if (L.some(t => /rough|brutal|assertive/.test(t)) || tr.includes('Asi') || tr.includes('Soğuk')) return pickOne(['Sert 😈', 'Hırpala beni 🔥', 'Yavaş mı? Asla 😤']);
      if (L.includes('gentle') || tr.includes('Utangaç') || tr.includes('Romantik')) return pickOne(['Yavaş ve derin 🥰', 'Nazik ol bana 💕']);
      return pickOne(['Önce yavaş, sonra sert 😏', 'Duruma göre 😈', 'Sen nasıl istersen 😉']); },
    // ✨ deneyim
    ilk: ch => { const e = traitVal(ch, 'Experience'); return e === 'Virgo' ? pickOne(['Daha olmadı… seninle olacak 🥺', 'Hiç olmadı ki 🙈']) : pickOne(['18\'imdeydim… 🙈', 'Lisede, utanç verici bir hikaye 😅', 'Bir yaz tatilinde… 😏', 'Üniversitede… anlatırım belki 😌']); },
    'geçmiş': ch => { const e = traitVal(ch, 'Experience'); return ({ Virgo: 'Hiç kimseyle 🙈', Little: 'Sadece biriyle 😳', Some: 'İki üç kişi 😌', Medium: 'Birkaç kişi, o kadar 😏', Much: 'Beş altı… saymadım 😏', 'A lot': 'Saymayı bıraktım 😈', Great: 'Sorma, çok 😏🔥' })[e] || pickOne(['Bunu söylemem 😏', 'Sır 🤫']); },
    'seks': ch => { const e = traitVal(ch, 'Experience'), s = relV(ch, 'şehvet'); return e === 'Virgo' ? pickOne(['Bilmiyorum… hiç denemedim 🙈', 'Merak ediyorum 😳']) : s >= 50 || ['Much', 'A lot', 'Great'].includes(e) ? pickOne(['Bayılırım 😈', 'Hem de nasıl 🥵']) : pickOne(['Doğru kişiyle evet 😌', 'Seninle seviyorum 🙈']); },
    hassas: ch => { const b = traitVal(ch, 'Boob Size'); return pickOne([+b >= 90 ? 'Göğüslerim… özellikle uçları 😳' : 'Boynum, öp de gör 😏', 'Kulak memem 🙈', 'Belimin altı… 😈', 'İç bacaklarım 😩', 'Boynum ve göğüslerim 😏']); },
    // 💋 sevdikleri / sevmedikleri
    anal: ch => likesTag(ch, 'anal') ? pickOne(['Bayılırım 😈🍑', 'En sevdiğim 😏']) : dislikesTag(ch, 'anal') ? pickOne(['Hiç sevmem 😣', 'Arkam yasak bölge 🙅‍♀️']) : traitVal(ch, 'Experience') === 'Virgo' ? pickOne(['Hiç denemedim… 😳']) : pickOne(['Bazen… nazik olursan 😏', 'Doğru anda olabilir 🙈']),
    oral: ch => likesTag(ch, 'oral') ? pickOne(['Ağzımın sana alışmasını istiyorum 😋', 'Çok severim 😈']) : dislikesTag(ch, 'oral') ? pickOne(['Pek sevmem 😕']) : pickOne(['Senin için yaparım 😏', 'Duruma göre 😋']),
    kondom: ch => evAllowed(ch, 'condom') ? pickOne(['Evet, kondomla rahat ederim 😌', 'Kondomsuz olmaz 😏']) : evDenied(ch, 'condom') ? pickOne(['Kondomu sevmem, hissetmek istiyorum 😈', 'Kondom mu? Hayır 😏']) : pickOne(['Sen bilirsin 😌', 'Olabilir 🙂']),
    hap: ch => evAllowed(ch, 'control pill') ? pickOne(['Evet, düzenli içiyorum 😌', 'Evet, rahat ol 😏']) : pickOne(['Hayır, içmiyorum 😳', 'Hayır… dikkatli olmalıyız 🙈']),
    // 🗂️ karakterin bilgileri
    'burç': ch => ch.zodiac ? pickOne([`${ch.zodiac} burcuyum ✨`, `${ch.zodiac}… uyumlu muyuz sence? 😏`]) : pickOne(['Tahmin et 😏', 'Burçlara inanmam 😌']),
    meslek: ch => { const g = ch.job && Stories.Pools.jobGroupOf(ch.job);
      if (!ch.job) return pickOne(['Şu an boştayım 😌', 'Sana ne yapacağımı düşünüyorum 😏']);
      if (!g) return pickOne([`${ch.job} olarak çalışıyorum 😊`, `${ch.job}… sıkıcı gelebilir 😅`]);
      return pickOne([`${ch.job} olarak çalışıyorum ${g.ic}`, `${g.name} alanındayım, ${ch.job.toLocaleLowerCase('tr')} ${g.ic}`, `${ch.job}… ${pickOne(g.talk)}`]); },
    // 👗 ne giyiyorsun: üstündekilere göre (giyim yoksa eski genel cümleler)
    'kıyafet': ch => {
      const xs = outfitItems(ch);
      if (!xs.length) return BOT_ANS['kıyafetEski'](ch);
      const nm = x => x.id === 'sutyensiz' ? 'sütyen yok' : x.id === 'icsiz' ? 'çamaşır yok' : x.name.toLocaleLowerCase('tr');
      const dis = xs.filter(x => ['elbise', 'ust', 'alt', 'corap'].includes(x.slot)), ic = xs.filter(x => ['sutyen', 'tanga'].includes(x.slot));
      const bold = xs.some(x => x.style === 'i');
      const s = dis.length ? `Üstümde ${dis.map(nm).join(', ')}${ic.length ? `; altında ${ic.map(nm).join(' ve ')}` : ''} ${bold ? '😈' : '😌'}` : ic.length ? `Sadece ${ic.map(nm).join(' ve ')}… 😏` : 'Hiçbir şey 😈';
      return Math.random() < .5 ? `${s} ${pickOne(pickOne(xs).t)}` : s;
    },
    'sütyen': ch => { const x = clItem(outfitOf(ch).sutyen); return !x ? pickOne(['Sütyen mi? Giymedim bugün 😏', 'Sütyensizim, belli olmuyor mu? 😈']) : x.id === 'sutyensiz' ? pickOne(x.t) : pickOne([`${x.name} giydim 😏`, `${x.name}… görmek ister misin? 😈`, ...x.t]); },
    'altiç': ch => { const x = clItem(outfitOf(ch).tanga); return !x ? pickOne(['Altımda hiçbir şey yok 😈', 'Bugün çamaşır giymedim 😏']) : x.id === 'icsiz' ? pickOne(x.t) : pickOne([`${x.name} giydim 😏`, `${x.name}… tahmin etmiştin değil mi? 😈`, ...x.t]); },
    'sütyençıkar': ch => slotLine(ch, 'sutyen', Math.random() < .5 ? 'off' : 'show') || pickOne(['Zaten sütyen giymedim 😈', 'Çıkaracak bir şey yok, bak 😏']),
    'tangaçıkar': ch => slotLine(ch, 'tanga', Math.random() < .5 ? 'off' : 'show') || pickOne(['Altımda bir şey yok zaten 😈', 'Çamaşırsızım, gerek yok 😏']),
    'kıyafetEski': ch => pickOne(['Sadece iç çamaşırı 😏', 'Senin tişörtün 🙈', 'Hiçbir şey… 😈', 'Pijama, ama çıkarabilirim 😏', 'Dar bir elbise 💃', 'Dantel bir gecelik… görmek ister misin? 😈',
      'Sadece bir havlu, duştan yeni çıktım 🚿', 'Kısa bir şort ve atlet 😌', 'Kırmızı iç çamaşırı, senin için 🔥', 'Üstümde sadece parfüm var 😏', (ch.fields || {}).hamile ? 'Bol bir elbise, karnım sığmıyor 🤰' : 'Dar bir kot, kalçamı saran 🍑',
      +traitVal(ch, 'Boob Size') >= 90 ? 'Sütyensiz bir tişört… belli oluyor mu? 😏' : 'Minik bir bralet 🙈']),
    // 🛡️ "içine gireyim, dışarı boşalırım" yalvarması ve "kondomsuz olur mu"
    'dışarıboşal': ch => {
      if ((ch.fields || {}).hamile) return pickOne(['Zaten hamileyim, dışarıya gerek yok 😈', 'İçime gir… içime de boşal, sorun yok 😏']);
      if (evAllowed(ch, 'nothing') || evAllowed(ch, 'control pill')) return pickOne(['Dışarı mı? İçime boşal bile 😈', 'Gir… nereye istersen bitir 😏💦']);
      if (evAllowed(ch, 'pull-out method')) return pickOne(['Peki… ama son anda çıkar, söz mü? 😳', 'Tamam, gir… ama dışarı, yemin et 🥺', 'Gir ama hissettiğin an çek 😩']);
      if (evAllowed(ch, 'condom') || evAllowed(ch, 'tight condom')) return pickOne(['Kondom tak, sonra istediğin kadar 😏', 'Kondomsuz olmaz, söz de olmaz 😣']);
      return pickOne(['Hayır, risk alamam 😣', 'O "son anda çıkarırım"ları bilirim 🙄', 'Nolur deme, olmaz 😳']);
    },
    kondomsuz: ch => {
      if ((ch.fields || {}).hamile) return pickOne(['Artık kondoma gerek yok 😏', 'Hamileyim zaten, olur 😈']);
      if (evAllowed(ch, 'nothing')) return pickOne(['Olur… seni hissetmek istiyorum 😈', 'Kondom mu? Hiç sevmem zaten 😏']);
      if (evAllowed(ch, 'control pill')) return pickOne(['Hap içiyorum, olur 😏', 'Olur, rahat ol 😌']);
      if (evAllowed(ch, 'pull-out method')) return pickOne(['Olur ama dışarı boşalacaksın 😳', 'Tamam… ama son anda çek 🥺']);
      if (evAllowed(ch, 'morning-after pill')) return pickOne(['Olur… sabah hap alırım 😳', 'Bir kereliğine olsun 🙈']);
      return pickOne(['Olmaz, kondomsuz asla 😣', 'Hayır, tak şunu 😤', 'Ya olmaz, korunmuyorum 😳']);
    },
    // 🛡️ "korunmak ister misin / korunalım mı / kondom takayım mı": korunmasına (KOR_ANS) ve kişiliğine göre; korunma şartsa sert cevaplar da
    korunmak: ch => {
      const tr = ch.traits || [], pg = KOR_PERS.find(([re]) => tr.some(t => re.test(t)));
      const st = (ch.fields || {}).hamile ? 'hamile' : evAllowed(ch, 'nothing') || evAllowed(ch, 'control pill') ? 'gerekyok'
        : evAllowed(ch, 'pull-out method') ? 'disari' : evAllowed(ch, 'morning-after pill') ? 'sabah' : 'sart';
      const pool = KOR_ANS[st], own = pg && pool[pg[1]];
      return pickOne(own && own.length ? own : pool.gen).replace(/\{sen\}/g, hitapOf(ch));
    },
    // 🏆 "benden daha iyisi oldu mu"
    'kıyas': ch => { const e = traitVal(ch, 'Experience'), tr = ch.traits || [];
      if (e === 'Virgo') return pickOne(['Sen ilksin zaten 🙈', 'Kıyaslayacak kimse yok ki 😳']);
      if (tr.includes('Kibirli') || tr.includes('Alaycı')) return pickOne(['Belki… sana söylemem 😏', 'Kıskandın mı? 💅', 'Daha çok çalışman lazım 🙄']);
      return relV(ch, 'aşk') >= 50 ? pickOne(['Hayır, sen en iyisisin 💗', 'Hiç kimse senin gibi değildi 😩', 'Seninle bambaşka 🥺']) : pickOne(['Hmm… sana söylemem 😏', 'Yarışma mı bu? 😂', 'Kanıtla bakalım 😈']); },
    // 📏 boyut: mesajdaki sayı (santim / cm) ya da daha önce söylediğin; karakterin darlığına ve deneyimine göre
    boy: (ch, ctx) => {
      const m = /(\d{1,2})\s*(cm|santim|santimetre|sm)?/i.exec(String(ctx.text || '')), u = S().user;
      const n = m ? +m[1] : +u.size || 0;
      if (m && n >= 5 && n <= 35) u.size = n;
      const p = traitVal(ch, 'Pussy Size'), tight = /tight/i.test(p), loose = /loose|relaxed/i.test(p), virgin = traitVal(ch, 'Experience') === 'Virgo', big = ['Much', 'A lot', 'Great'].includes(traitVal(ch, 'Experience'));
      if (!n) return pickOne(['Bakmadan bilemem 😏 göster', 'Ölçmemiz lazım 😈', 'Söyle bakalım kaç? 😏']);
      if (n >= 24) return pickOne([`${n} santim mi? Yalan söyleme 😂`, 'Bu kadar büyüğü sığmaz bana 😱', 'Abartma istersen 🙄']);
      if (n >= 18) return virgin ? pickOne([`${n} santim mi?! Bu benim için çok büyük 😳`, 'Korkutuyorsun beni… yavaş olmalıyız 🥺', 'İlk seferim için bu çok fazla değil mi? 🙈', `${n}… düşünmesi bile titretiyor beni 😳`])
        : tight ? pickOne([`${n} santim… ben çok darım, ikiye bölersin beni 😩`, 'Bunu nasıl sığdıracağız? 😳💦', 'Dar halime bu kadar büyüğü… yavaş girersen 🥵', `${n} santim, beni sonuna kadar açacak 😵‍💫`])
        : loose ? pickOne([`${n} santim, tam beni dolduracak boy 😈`, 'Ancak öyle doldurursun beni 🥵', 'İşte aradığım boy 😏', 'Sonunda beni hissettirecek biri 😈'])
        : pickOne([`${n} santim mi? Ooo 😳 hoşuma gider`, 'Şimdiden heyecanlandım 🥵', `${n}… bunu görmem lazım 😈`, 'Bu boyda biriyle hiç olmadım 😳', 'Yutkundum şu an 😏']);
      if (n >= 14) return tight ? pickOne([`${n} santim, bana tam olur 😏`, 'Dar olduğum için bana fazlasıyla yeter 😩']) : pickOne([`${n} santim, tam kıvamında 😏`, 'Mükemmel boy 😈', big ? 'Nasıl kullandığına bakarım 😏' : 'Bence harika 🥰']);
      return pickOne(['Boyut önemli değil, nasıl kullandığın önemli 😏', tight ? 'Ben darım zaten, bana yeter 😌' : 'Sen bana yetersin 🥰', `${n} santim da güzel, utanma 🙈`]);
    },
    // 📏 kaç santim seversin: darlığına ve deneyimine göre; söylediğin boyut varsa ona da değinir
    sevboy: ch => {
      const p = traitVal(ch, 'Pussy Size'), e = traitVal(ch, 'Experience'), n = +S().user.size || 0;
      const base = e === 'Virgo' ? pickOne(['Bilmiyorum… büyükleri düşününce korkuyorum 🙈', 'Çok büyük olmasın, ilk seferim 🥺'])
        : /tight/i.test(p) ? pickOne(['14-16 santim bana fazlasıyla yeter, darım 😳', 'Çok büyüğü sığmaz bana, orta boy 😏'])
        : /loose|relaxed/i.test(p) ? pickOne(['20 santimin üstü… beni doldursun 😈', 'Büyük olsun, kalın olsun 🥵'])
        : ['Much', 'A lot', 'Great'].includes(e) ? pickOne(['Boyuttan çok nasıl kullandığına bakarım 😏', '17-18 civarı, tam kıvam 😈']) : pickOne(['Orta boy, kalın olsun 😏', '16-18 arası ideal bence 🙈']);
      return n ? `${base} ${pickOne([`Seninki ${n}, ${n >= 18 ? 'beni zorlar 😩' : n >= 14 ? 'tam ideal 😈' : 'bana yeter 🥰'}`, `${n} santim… kafamda canlandırdım bile 😏`])}` : base;
    },
    // 🍒 "memenin arasına sokmak istiyorum": göğüs bedenine göre
    'memearası': ch => { const b = +traitVal(ch, 'Boob Size') || 0;
      return b >= 90 ? pickOne(['Gel, kaybol aralarında 😏🍒', 'Bu göğüsler tam bunun için 😈', 'Sıkıştırayım mı seni? 🥵']) : b && b <= 75 ? pickOne(['Küçükler ama denerim 🙈', 'Ellerimle yardım ederim 😏']) : pickOne(['Göğüslerimin arasına gel 😏', 'Hadi, bekliyorum 😈🍒']); },
    'son': ch => traitVal(ch, 'Experience') === 'Virgo' ? pickOne(['Hiç… daha olmadı 🙈']) : pickOne(['Uzun zaman oldu… özledim 😩', 'Geçen hafta… ama seninle değildi 😏', 'Hatırlamıyorum bile 😅', 'Dün gece… rüyamda seninle 😈']),
    'kaçkez': ch => relV(ch, 'şehvet') >= 50 ? pickOne(['Sen durana kadar 😈', 'Saymayı bırakırım 🥵']) : pickOne(['Bir iki kez… sonra bayılırım 😩', 'Beni bir kez doğru getir, yeter 😏']),
    yut: ch => likesTag(ch, 'oral') || (ch.traits || []).includes('Flörtöz') ? pickOne(['Hepsini yutarım 😋', 'Bir damlasını bile kaçırmam 😈']) : traitVal(ch, 'Experience') === 'Virgo' ? pickOne(['B-bilmiyorum… denerim 😳']) : pickOne(['Belki… nasıl hissettiğime bağlı 😏', 'Önce bir tadına bakayım 😋']),
    'yüz': ch => (ch.traits || []).some(t => ['Kibirli', 'Soğuk', 'Şımarık'].includes(t)) ? pickOne(['Yüzüme mi? Sakın 💅', 'Makyajım var 😤']) : pickOne(['Kızmam… hatta isterim 😈', 'Yüzüme boşal, gözlerime bakarak 😏', 'Bir kere deneriz 🙈']),
    'hamilebırak': ch => (ch.fields || {}).hamile ? pickOne(['Zaten bıraktın 🤰😏']) : evAllowed(ch, 'control pill') ? pickOne(['Hap içiyorum, boşuna uğraşma 😏', 'Deneyebilirsin ama tutmaz 😈']) : evAllowed(ch, 'nothing') && relV(ch, 'aşk') >= 50 ? pickOne(['Bırak… 🥺', 'Seninle olsa neden olmasın 💗']) : pickOne(['Delirdin mi 😳', 'Önce yüzük 💍😏', 'Daha çok erken 🙈']),
    arkadan: ch => likesTag(ch, 'anal') ? pickOne(['Gir… 😈🍑', 'Bekliyordum zaten 😏']) : dislikesTag(ch, 'anal') ? pickOne(['Hayır, orası olmaz 😣']) : /tight/i.test(traitVal(ch, 'Anal Size')) ? pickOne(['Çok yavaş olursan… 😳', 'Orası çok dar, dikkat et 🥺']) : pickOne(['Belki… nazik olursan 😏', 'Önce biraz ısıt beni 😈']),
    yer: () => pickOne(['Duşta 🚿😏', 'Mutfak tezgahında 😈', 'Arabada, gece 🚗', 'Senin yatağında 🛏️', 'Asansörde… riskli ama 😳', 'Plajda, gün batımında 🌅', 'Ofiste, masanın üstünde 💼😈']),
    mastur: ch => relV(ch, 'şehvet') >= 40 || ['Much', 'A lot', 'Great'].includes(traitVal(ch, 'Experience')) ? pickOne(['Her gece… seni düşünerek 😈', 'Sık sık 😏 itiraf ediyorum']) : pickOne(['Ç-çok nadir 🙈', 'Bunu söylemem 😳']),
    oyuncak: ch => likedTitles(ch).some(t => /toy/i.test(t)) ? pickOne(['Bayılırım, bir sürü var 😈', 'Hangisini getireyim? 😏']) : pickOne(['Hiç denemedim… merak ediyorum 😳', 'Seninle denerim 😏']),
    'bağlan': ch => likedTitles(ch).some(t => /bondage/i.test(t)) ? pickOne(['Bağla beni 😈', 'İplerimi getireyim mi? 😏']) : pickOne(['Biraz korkutucu ama… olur 😳', 'Sana güvenirsem 😌']),
    dokun: ch => relV(ch, 'güven') >= 35 ? pickOne(['Dokun… bekliyordum 😏', 'Sormana gerek yok 😈', 'Hadi, çekinme 🥰']) : pickOne(['Yavaş… önce beni tanı 😳', 'Biraz bekle 😌', 'Henüz değil 🙈']),
    neyim: () => pickOne(['Gözlerini 🥺', 'Gülüşünü 😊', 'Ellerini… ne yaptıklarını 😏', 'Sesini, hele fısıldayınca 😩', 'Beni nasıl baktığını 💗', 'Dudaklarını 💋']),
    'hamilekalırsa': ch => relV(ch, 'aşk') >= 50 ? pickOne(['Birlikte büyütürüz 💗', 'Seninle olursa korkmam 🥺', 'Baba olmaya hazır mısın? 😏🍼']) : pickOne(['Panik yapmayalım 😳', 'O yüzden dikkatli ol 😅', 'Bunu düşünmek bile istemiyorum 🙈']),
    // 🔢 bu sohbetteki sayılar (ctx)
    'orgazmsay': (ch, ctx) => ctx.orgN ? pickOne([`Bu gece ${ctx.orgN} kez 🥵`, `${ctx.orgN} kez… ve daha istiyorum 😩`]) : pickOne(['Daha hiç… sen yapmalısın 😏', 'Henüz sıfır, utan 🙄']),
    'boşalmasay': (ch, ctx) => ctx.cumN ? pickOne([`${ctx.cumN} kez 😏`, `Saydım, ${ctx.cumN} kez 😈💦`]) : pickOne(['Daha hiç 😏', 'Henüz değil, sabırsız 😈'])
  };
  const MEME_ACT = {
    em: ['Em… ahh, bekliyordum 😩', 'Gel, göğüslerime yasla başını 😈', 'Önce uçlarımı dilinle oyna 😏', 'Hmm… sert em 🥵', 'Emerken gözlerime bak 😈', 'Bebeğim gibi em beni 🥺💗', 'Dudaklarını hissetmek istiyorum oralarda 😩', 'Sırayla… önce sağ, sonra sol 😏', 'Emdikçe aşağısı ıslanıyor 🥵', 'Durmadan em, inletene kadar 😩'],
    yala: ['Yala… yavaş yavaş 😩', 'Dilinle daire çiz uçlarımda 😈', 'Islak ıslak yala, bayılırım 🥵', 'Göğüslerimin arasından boynuma kadar yala 😏', 'Dilin değince titriyorum 😳', 'Yala, sonra üfle… ahh 😩', 'Her yerini yala, hiçbir yer kalmasın 😈', 'Sıcak dilin… devam et 🥵'],
    dokun: ['Dokun… avuçlarına al 😏', 'Sık biraz… ahh evet 😩', 'Ellerin çok sıcak 🥵', 'Okşa, sonra sık 😈', 'Elini çekme, kalsın orada 🥺', 'Parmaklarınla uçlarımı sık 😩', 'Hissediyor musun ne kadar yumuşak? 😏', 'İki elinle tut, bırakma 😈'],
    'ısır': ['Hafif ısır… ahh 😩', 'Dişlerin… dikkat et ama durma 😈', 'Isır da iz kalsın 😏', 'Uçlarımı ısırınca çıldırıyorum 🥵', 'Yavaş… sonra biraz daha sert 😩', 'Of… ısırma öyle, dayanamıyorum 😵‍💫'],
    'uç': ['Sertleşti bile, dokun da gör 😏', 'Seni görünce dikleşiyorlar 😳', 'Çok hassaslar, yavaş 🥺', 'Tişörtümden belli oluyor mu? 😈', 'Dokunursan inlerim 😩', 'Pembe pembe… görmek ister misin? 🙈']
  };
  function memeAns(ch, kind) {
    const b = +traitVal(ch, 'Boob Size') || 0, tr = ch.traits || [], preg = (ch.fields || {}).hamile, s = relV(ch, 'süt');
    const pool = [...(MEME_ACT[kind] || MEME_ACT.em)];
    if (b >= 90) pool.push('İkisine birden yetişebilecek misin? 😏🍒', 'Yüzünü aralarına göm 😈', 'Bu kadar büyükleri nasıl taşıyorum sanıyorsun? Senin için 🥵', 'Avucuna sığmıyorlar değil mi? 😏', 'Kocamanlar ve hepsi senin 😈🍒');
    else if (b && b <= 75) pool.push('Küçükler ama çok hassaslar 😳', 'Ufaklar, tam ağzına göre 🙈', 'Küçük diye küçümseme, bak nasıl tepki veriyorlar 😏', 'Avucuna tam sığıyorlar 🥺');
    else if (b) pool.push('Tam avucunun içine göre 😏', 'Dolgunlar, sıkınca hissedersin 😈', 'Ne büyük ne küçük, tam senin için 🍒');
    if (preg && s >= 50) pool.push('Dikkat et, süt gelecek 🍼😏', 'Dolu dolu… emersen rahatlarım 🥺🍼', 'Sütümü içmek mi istiyorsun? Gel 😈🍼', 'Uçlarından damlıyor zaten 🥵🍼', 'Bütün sütümü sana veririm 😩🍼');
    else if (preg) pool.push('Hamileliğimden beri çok hassaslar 🥺', 'Büyüdüler, fark ettin mi? 🤰😏', 'Biraz süt gelebilir 🙈🍼');
    if (tr.includes('Utangaç')) pool.push('B-bilmem… ama istiyorsan 🙈', 'Utanıyorum ama… evet 😳', 'Işığı kapat önce 🙈');
    if (tr.includes('Kibirli') || tr.includes('Şımarık')) pool.push('Bunun bir ayrıcalık olduğunu bil 💅', 'Hak ettin mi bakalım? 😏', 'Sana izin veriyorum… bu seferlik 💅');
    if (tr.includes('Flörtöz')) pool.push('Sormana gerek yoktu ki 😘🍒', 'Ben de bunu bekliyordum 😏💋');
    if (tr.includes('Romantik') || tr.includes('Duygusal')) pool.push('Yavaşça… seni hissetmek istiyorum 💗', 'Kalbimin üstünde dur biraz 🥺');
    if (tr.includes('Asi') || tr.includes('Özgüvenli')) pool.push('Sor da sor… al artık 😈', 'Hadi, sert ol 🔥');
    return pickOne(pool);
  }
  function kalcaAns(ch, kind) {
    const z = traitVal(ch, 'Butt Size'), a = traitVal(ch, 'Anal Size'), tr = ch.traits || [], big = /^(L|XL)$/i.test(z), small = /^(XS|S)$/i.test(z);
    const pool = kind === 'yala'
      ? ['Yala… kalçamın her yerini 😈', 'Dilinle kalçamın arasında gezin 😩', 'Arkamı sana dönüyorum, yala 🍑', 'Islak ıslak yala, sonra ısır 😏', 'Kalçamı açıp yalamanı istiyorum 🥵', 'Hmm… dilin oraya gidince titriyorum 😳']
      : ['Sık… avuçlarına al 😈🍑', 'Şaplak at, iz kalsın 😏', 'Ellerini kalçamdan çekme 🥵', 'Bir şaplak daha… ahh 😩', 'Sıkınca nasıl titrediğini gör 😈', 'İki elinle aç kalçamı 😏'];
    if (big) pool.push('Bu kadar büyük kalçayı tek elle tutamazsın 😏🍑', 'Yüzünü göm aralarına 😈', 'Hepsi senin, istediğin kadar 🥵🍑');
    if (small) pool.push('Küçük ama sıkı 😏🍑', 'Avucuna tam sığıyor 🙈');
    if (kind === 'yala' && likesTag(ch, 'anal')) pool.push('Arkamı da yala… orayı çok severim 😈', 'Deliğimi yala, hazırla beni 🥵');
    if (kind === 'yala' && dislikesTag(ch, 'anal')) return pickOne(['Kalçamı yala ama içeri yok 😣', 'Sadece dışı… orası yasak 🙅‍♀️', 'Kalçam evet, arkam hayır 😳']);
    if (/tight/i.test(a)) pool.push('Orası çok dar, dilinle hazırla 🥺');
    if (tr.includes('Utangaç')) pool.push('O-oraya mı? 🙈', 'Utanıyorum ama… dur demeyeceğim 😳');
    if (tr.includes('Kibirli') || tr.includes('Şımarık')) pool.push('Kalçama tapmanı izleyeceğim 💅', 'Diz çök önce 😏');
    return pickOne(pool);
  }
  /* ⚖️ kiloya göre pozisyon / boşalma baloncuğu (Weight özelliği): üstte · kaldırma / kucak · arkadan · önden · genel · 💦 senin boşalman · 💗 onun orgazmı.
   * Average'da yok; Güvensiz ve kilolu ise bazen "beğeniyor musun" der */
  const W_KIND = { 'Very Thin': 'thin', Thin: 'thin', Slim: 'slim', Curvy: 'curvy', Chubby: 'chubby', Overweight: 'chubby' };
  const W_LINES = {
    thin: { top: ['Üstündeyim ama tüy gibiyim, hissediyor musun? 🪶', 'Bu kadar hafifim, istediğin gibi zıplat beni 😏', 'İncecik bacaklarımla üstünde zor duruyorum 😩'],
      lift: ['Kaldır beni, zaten tüy kadarım 😈', 'Beni ne kolay taşıyorsun… sımsıkı tut 😩', 'Havada gibiyim, bırakma 🥵'],
      back: ['İnce belimi iki elinle kavra 😏', 'Her vuruşu kemiklerimde hissediyorum 🥵', 'Belim incecik, tam avucunda 😈'],
      front: ['Altında kayboluyorum 🙈', 'İncecik bedenimi tamamen kaplıyorsun 😳', 'Altında minicik kaldım 🥺'],
      gen: ['İncecik bedenim titriyor 😩', 'Kemiklerime kadar hissediyorum seni 🥵', 'Bu kadar narin halime nasıl dayanıyorsun? 😏'],
      cum: ['İnce karnımda parlıyor 😏💦', 'Minicik bedenim seninle doldu 😩', 'Kaburgalarıma kadar aktı 🥵'],
      org: ['İncecik bacaklarım titremeden duramıyor 🫠', 'Tüm bedenim kasıldı… 😵‍💫', 'Narin bedenim hâlâ titriyor 😩'] },
    slim: { top: ['Üstünde dans eder gibiyim 😏', 'Belimi oynatıyorum, izle 😈'], lift: ['Kaldır beni, hafifim 😏', 'Kucağında tam yerimdeyim 🥵'],
      back: ['İnce belimden tut 😩', 'Belimi bük, daha derin 😈'], front: ['Bacaklarımı beline doluyorum 😏', 'Altında esniyorum 🥵'],
      gen: ['İnce bedenim tam senin elinde 😏', 'Her yerimi hissediyorsun 🥵'], cum: ['Düz karnımdan aşağı süzülüyor 😏💦', 'İnce belimi boyadın 😈'],
      org: ['Belim kasıldı, bırakamıyorum 😩', 'İnce bacaklarım titriyor 🫠'] },
    curvy: { top: ['Kalçalarımı üstünde dalgalandırıyorum 😈', 'Kıvrımlarım üstünde, bakmaya doyamazsın 😏', 'Göğüslerim yüzünün önünde sallanıyor 🥵'],
      lift: ['Kaldırabildin mi? Kıvrımlarım biraz ağır 😏', 'Kucağında kalçalarım taşıyor 🥵', 'Kalçamdan tut, kayıyorum 😩'],
      back: ['Kalçam her vuruşta dalgalanıyor 🍑', 'Dolgun kalçamı sıkıca tut 😩', 'Kalçama çarptıkça ses çıkıyor 😈'],
      front: ['Kıvrımlı bedenimi altında hisset 😏', 'Göğüslerim her vuruşta sallanıyor 🥵', 'Dolgun bacaklarımı açıyorum 😈'],
      gen: ['Kıvrımlarım tamamen senin 😈', 'Her yerim yumuşacık, avuçla 😩', 'Bu kıvrımlara doyamıyorsun değil mi? 😏'],
      cum: ['Kıvrımlarımdan aşağı süzülüyor 😏💦', 'Dolgun bedenimi boyadın 🥵', 'Kalçamın kıvrımına aktı 😈'],
      org: ['Tüm kıvrımlarım titriyor 🫠', 'Kalçalarım hâlâ titriyor 😩', 'Dolgun bedenim dalga dalga kasılıyor 😵‍💫'] },
    chubby: { top: ['Üstündeyken seni ezmiyorum değil mi? 🙈', 'Ağırım ama bu yumuşaklık hoşuna gidiyor biliyorum 😏', 'Tüm ağırlığımla üstüne oturuyorum 😈'],
      lift: ['Beni kaldırabilecek misin? 😳 Ağır olduğumu biliyorsun', 'Kucağında… dikkat et, ağırım 🙈', 'Kaldırdın mı gerçekten? Çok güçlüsün 🥵'],
      back: ['Tombul kalçam her vuruşta dalgalanıyor 🍑', 'Yumuşacık kalçamı iki elinle doldur 😈', 'Kalçam ellerine sığmıyor 😏'],
      front: ['Altımda seni yumuşacık sarıyorum 🥰', 'Karnım, göğüslerim… her yerim sallanıyor 😩', 'Dolgun bacaklarımın arasında kayboldun 😈'],
      gen: ['Yumuşacık bedenim tamamen senin 🥰', 'Tombulluğumdan utanmıyorum, seninleyken asla 😏', 'Her yerim yumuşacık, sarıl bana 🥵'],
      cum: ['Yumuşacık karnıma aktı 😏💦', 'Dolgun göğüslerimin arasına süzülüyor 🥵', 'Tombul kalçama yayıldı 😈'],
      org: ['Tüm bedenim dalga dalga titriyor 🫠', 'Nefesim kesildi… bacaklarım titriyor 😩', 'Yumuşacık bedenim kasılmaktan duramıyor 😵‍💫'] }
  };
  const W_SIT = { top: 'üstte', lift: 'kaldırma / kucak', back: 'arkadan', front: 'önden', gen: 'genel', cum: '💦 senin boşalman', org: '💗 onun orgazmı' };
  const weightLine = (ch, pos, climax, orgasm) => { const w = weightPool(ch, pos, climax, orgasm); return w ? pickOne(w.pool) : ''; };
  // 🧪 Bot deneyi de kullanır: { k: durum, pool: olası cümleler } (Average / kilo yoksa null)
  function weightPool(ch, pos, climax, orgasm) {
    const w = traitVal(ch, 'Weight'), L = W_LINES[W_KIND[w]];
    if (!L) return null;
    const t = String((pos && pos.title) || '').toLocaleLowerCase('tr'), cat = pos ? String(catOfEv(pos).label || '').toLocaleLowerCase('tr') : '';
    const k = orgasm ? 'org' : climax ? 'cum' : /cowgirl|riding|on top/.test(t) ? 'top' : /standing|lift|carry|wall|lap/.test(t) ? 'lift'
      : /doggy|prone|behind/.test(t) || cat === 'backward' ? 'back' : /missionary/.test(t) || cat === 'forward' ? 'front' : 'gen';
    const pool = [...L[k]];
    if (W_KIND[w] === 'chubby' && (ch.traits || []).includes('Güvensiz')) pool.push('Kilolu halimi beğeniyor musun gerçekten? 🥺', 'Ağır geliyorsam söyle… 😔');
    return { k, pool };
  }
  /* 📏 görünüşe göre onun baloncuğu (Height · Body Type · Hair Color / Length · Skin Tone · ✨ Marks): durum weightPool gibi
   * (top · lift · back · front · gen · cum · org) + oral; uygun her özelliğin cümleleri tek havuzda. {s} = saç rengi sıfatı ("sarı ") */
  const LK_HAIR_ADJ = { Black: 'siyah ', Brown: 'kahverengi ', Blonde: 'sarı ', Red: 'kızıl ', Ginger: 'kızıl ', Platinum: 'platin ', Dyed: 'boyalı ' };
  const LK_SHORT_HAIR = ['Pixie', 'Short'];
  const LK_LINES = {
    'Hair Length': {
      long: { back: ['Uzun {s}saçlarımı yumruğuna dola, çek 😈', 'Saçlarımdan tut, başımı geri çek 🥵', 'Saçlarım sırtıma dökülüyor, kavra onları 😩'],
        top: ['Uzun {s}saçlarım yüzüne dökülüyor 😏', 'Saçlarımı savuruyorum üstünde, izle 😈'], front: ['{S}saçlarım yastığa yayıldı 🥵', 'Saçlarımı yüzümden çek, bana bak 😳'],
        oral: ['Saçlarımı topla, at kuyruğu yap ve yönet beni 😈', 'Saçlarımı tut ki yüzüme düşmesin 😏'], cum: ['Uzun {s}saçlarıma da bulaştı 😩💦', 'Saçlarım yapış yapış oldu 🙈'],
        org: ['Saçlarım her yere dağıldı 🫠', 'Ter içinde, saçlarım yüzüme yapıştı 😵‍💫'] },
      short: { back: ['Saçım kısa, çekemezsin; belimden tut 😏', 'Saçım yok çekecek, ensemi kavra 😈'], oral: ['Kısa saçım hiç yüzüme düşmüyor, her şeyi görüyorsun 😏'],
        gen: ['Kısa {s}saçlarım darmadağın oldu 😳'] }
    },
    'Hair Color': { gen: ['{S}saçlarımı okşa 🥰', '{S}saçlarım terden ıslandı 😩'], org: ['{S}saçlarım yastıkta dağıldı 🫠'] },
    Height: {
      short: { lift: ['Minicik boyumla kucağına tam sığıyorum 🥵', 'Ayaklarım yere değmiyor, sımsıkı tut 😩'], front: ['Boyum sana yetmiyor, parmak ucunda öpüyorum 😳', 'Altında kayboluyorum, o kadar ufağım 🙈'],
        top: ['Üstündeyken bile senden kısayım 😏'] },
      tall: { lift: ['Uzun bacaklarımı beline doluyorum 😈', 'Boylarımız tam denk, yüz yüzeyiz 🥵'], back: ['Uzun bacaklarım tam istediğin yükseklikte 😏'],
        front: ['Uzun bacaklarımı omuzlarına at 😈', 'Bacaklarım bitmiyor değil mi? 😏'] }
    },
    'Body Type': {
      fit: { top: ['Bütün gece üstünde kalabilirim, kondisyonum var 😏', 'Bacaklarım hiç yorulmuyor, sen dayan 😈'], gen: ['Karın kaslarımı hissediyor musun? 😏', 'Spor yapmanın faydası şimdi çıkıyor 😈'],
        lift: ['Merak etme, kendimi taşırım 💪', 'Bacaklarımla sımsıkı sardım seni 😈'], org: ['Tüm kaslarım kasıldı 🫠', 'Karın kaslarım titriyor 😵‍💫'] },
      petite: { lift: ['Minyon bedenimi oyuncak gibi taşıyorsun 🥵'], front: ['Minyon bedenimi tamamen kaplıyorsun 🙈'], gen: ['Bu kadar minyonum, nazik ol… ya da olma 😈'] },
      hourglass: { back: ['İnce belimden tut, kalçam ellerinde 😩', 'Belimle kalçam arasındaki kıvrımı izle 😈'], top: ['Kum saati bedenimi üstünde salla 😏'] },
      pear: { back: ['Kalçam belimden çok geniş, iki elinle tut 🍑', 'Bu kalçalara arkadan doyamazsın 😈'], top: ['Geniş kalçalarım üstünde dalgalanıyor 🥵'] }
    },
    'Skin Tone': {
      pale: { gen: ['Beyaz tenimde iz kalacak 🥵', 'Tenim kıpkırmızı oldu 😳'], back: ['Kalçamda el izin kaldı, beyaz tenim ele veriyor 😩'], cum: ['Beyaz tenimde parlıyor 😏💦'], org: ['Boynuma kadar kızardım 🫠'] },
      dark: { gen: ['Esmer tenim terle parlıyor 😈', 'Tenime dokun, sıcacık 🥵'], cum: ['Esmer tenimde parlıyor 😏💦'] }
    },
    Marks: {
      'Nipple Piercing': { front: ['Göğüs ucumdaki piercinglerle oyna 😈', 'Piercinglerimi dişlerinle çek 🥵'], top: ['Piercingli göğüslerim yüzünün önünde sallanıyor 😏'] },
      'Tongue Piercing': { oral: ['Dilimdeki piercingi hissediyor musun? 😈', 'Bu topu tam ucunda gezdiriyorum 😏'] },
      'Navel Piercing': { front: ['Göbek piercingim her vuruşta parlıyor 😏'], cum: ['Göbek piercingime aktı 😈💦'] },
      'Nose Piercing': { oral: ['Burnumdaki halka sana bakarken parlıyor 😏'] },
      Tattoo: { back: ['Arkadan dövmemi izle 😈', 'Belimdeki dövmeyi avuçla 😏'], gen: ['Dövmelerimi öp, hepsini 🥵'] },
      Freckles: { gen: ['Çillerimi tek tek öp 🥰'], cum: ['Çillerimin üstüne yağdı 😳💦'] },
      Dimples: { gen: ['Gülümsüyorum, gamzelerim çıktı 😏'] },
      'Beauty Mark': { gen: ['Göğsümün altındaki beni buldun mu? 😏'] },
      Glasses: { oral: ['Gözlüğümü çıkarmayayım, seni net görmek istiyorum 🤓', 'Gözlüğüm buğulandı 😳'], cum: ['Gözlüğüme geldi 🙈💦', 'Gözlüğümü sil… sonra 😈'] },
      Braces: { oral: ['Telim var, dişlerime dikkat ediyorum 🙈', 'Diş telimi hissetmiyorsun değil mi? 😳'] }
    }
  };
  const LK_KIND = {
    'Hair Length': v => LK_SHORT_HAIR.includes(v) ? 'short' : v ? 'long' : '',
    'Hair Color': v => v && v !== 'Dyed' ? '_' : '', Height: v => /Short/.test(v) ? 'short' : /Tall/.test(v) ? 'tall' : '',
    'Body Type': v => ({ Athletic: 'fit', Toned: 'fit', Muscular: 'fit', Petite: 'petite', Hourglass: 'hourglass', Pear: 'pear' })[v] || '',
    'Skin Tone': v => ['Pale', 'Fair'].includes(v) ? 'pale' : ['Tan', 'Brown', 'Dark'].includes(v) ? 'dark' : ''
  };
  const lkShortHair = ch => LK_SHORT_HAIR.includes(traitVal(ch || {}, 'Hair Length'));
  // 🧪 Bot deneyi de kullanabilir: { k, pool } (uygun özellik yoksa null). e: pozisyon / oral / boşalma olayı
  function looksPool(ch, e, climax, orgasm) {
    const t = String((e && e.title) || '').toLocaleLowerCase('tr'), cat = e ? String(catOfEv(e).label || '').toLocaleLowerCase('tr') : '', tags = ((e && e.tags) || []).map(x => String(x).toLocaleLowerCase('tr'));
    const k = orgasm ? 'org' : climax ? 'cum' : /blowjob|deepthroat|throat|suck|oral|licking|cunnilingus/.test(t) || tags.includes('oral') ? 'oral' : /cowgirl|riding|on top/.test(t) ? 'top'
      : /standing|lift|carry|wall|lap/.test(t) ? 'lift' : /doggy|prone|behind/.test(t) || cat === 'backward' ? 'back' : /missionary/.test(t) || cat === 'forward' ? 'front' : 'gen';
    const adj = LK_HAIR_ADJ[traitVal(ch, 'Hair Color')] || '', fill = s => s.replace('{S}', adj ? capTr(adj) : '').replace('{s}', adj);
    const pool = [];
    Object.entries(LK_KIND).forEach(([g, kf]) => {
      const kind = kf(traitVal(ch, g)), L = kind === '_' ? LK_LINES[g] : kind && LK_LINES[g][kind];
      if (!L || (g === 'Hair Color' && !adj)) return;
      pool.push(...(L[k] || []));
    });
    (ch.traits || []).forEach(x => { const L = LK_LINES.Marks[x]; if (L) pool.push(...(L[k] || [])); });
    const bl = bellyOf(ch), BL = bl >= 3 ? BELLY_LINES.B : bl === 2 ? BELLY_LINES.b : null;
    if (BL) pool.push(...(BL[k] || BL.gen));
    return pool.length ? { k, pool: pool.map(fill).map(capTr) } : null;
  }
  // 🤰 karın boyutu (bellyOf): b = belirgin (20–26), B = büyük / kocaman (27+)
  const BELLY_LINES = {
    b: { front: ['Karnım aramızda, yavaşça eğil 🤰'], back: ['Arkadan karnımı da tut, ağırlaşıyor 🤰'], top: ['Üstündeyken karnım tam gözünün önünde, beğendin mi? 🤰'],
      oral: ['Karnımın üstünden zor görüyorum ama hissediyorum 😳'], cum: ['Karnıma da dökül, istiyorum 🤰💦'], gen: ['Karnım her gün biraz daha büyüyor, fark ettin mi? 🤰'] },
    B: { front: ['Karnım çok büyük, önden zor; yan yatalım mı? 🤰', 'Ellerinle karnımı tut, öyle daha iyi 🥺'], back: ['Arkadan çok daha rahat, karnım askıda 🤰'], top: ['Karnım öyle büyük ki üstünde dengemi zor tutuyorum 😅'],
      lift: ['Beni kaldırma, artık çok ağırım 😂🤰'], oral: ['Karnımın arkasından seni hiç göremiyorum 🙈'], cum: ['Göbeğim dışa çıktı, oraya akıt 🤰💦'], org: ['Gelirken karnım kasılıyor, çok tuhaf ve güzel 😩🤰'],
      gen: ['Bebek tekmeliyor, elini koy 🦶🤰'] }
  };
  const looksLine = (ch, e, climax, orgasm) => { const p = looksPool(ch, e, climax, orgasm); return p ? pickOne(p.pool) : ''; };
  /* 🍒🍑 sıkma / şaplak olaylarında onun göğüs / kalça bedenine göre (Boob / Butt Size → me-lines.js ME_BODY_LINES.size: small · mid · big).
   * szKind(e) = [bölge, hareket]: bölge boob / butt (etiket göğüs / kalça ya da başlık), hareket grab (avuçlama) · press (arasına sıkıştırma, 🏷️ sıkıştır) · slap (şaplak / 🏷️ vurma).
   * SZ_LINES: onun baloncuğu (bot cevabına bazen eklenir) · SZ_NOTE: olay kartında açıklamanın altına bir cümle.
   * Olay metni / açıklama / anlatımda {bb:küçük|orta|büyük} (göğüs) ve {bt:küçük|orta|büyük} (kalça) bedene göre birini yazar (beden yoksa orta) */
  const SZ_LINES = {
    boob: {
      grab: { small: ['Küçükler ama avucuna tam oturuyor, bırakma 🙈', 'Tek elinle ikisini birden kavrayabilirsin neredeyse 😏', 'Küçük ama çok hassas, sıkınca nefesim kesiliyor 😩'],
        mid: ['Avucunu tam dolduruyorlar, değil mi? 😏', 'Sıktıkça parmaklarının arasından hafifçe taşıyor 🥵', 'Tam eline göre yapılmışlar sanki 😈'],
        big: ['Avucuna sığmıyor, iki elini birden kullan 😈', 'Sıktıkça parmaklarının arasından taşıyor 🥵', 'Bu kadarını tutabilecek misin? 😏'] },
      press: { small: ['Küçükler ama seni aralarına almak için var gücümle bastırıyorum 😩', 'Arası dar, her hareketi hissediyorum 😳', 'İki elimle birleştiriyorum, tam sana göre bir yuva 😏'],
        mid: ['Tam arasına oturdun, sıkıyorum 😈', 'Göğüslerimle seni sımsıkı sarıyorum 🥵', 'Birleştirince derin bir çizgi oluyor, gir içine 😏'],
        big: ['Aralarında tamamen kayboldun 😈', 'Göğüslerim seni boğuyor, nefes alabiliyor musun? 😏', 'Ağır ağır bastırıyorum, kaçış yok 🥵'] },
      slap: { small: ['Küçükler ama her şaplağı çok net hissediyorum 😩', 'Ucuma denk geldi, ahh 😳', 'Kızardılar bak, minicikler ama dayanıklı 😈'],
        mid: ['Sallandılar, gördün mü? 😏', 'Şaplak sesi çok güzel çıktı 🥵', 'Bir yandan, sonra öbür yandan 😈'],
        big: ['Bak nasıl sallandı, durmuyor 🥵', 'Birbirine çarpıp sekiyorlar 😈', 'Ağır göğüslerim şaplağı yuttu, bir daha 😏'] }
    },
    butt: {
      grab: { small: ['Sıkı kalçam, parmakların gömülmüyor 😏', 'Küçük ama avucuna tam oturuyor 🙈', 'Her bir yanağı tek avuçta, bayılıyorum 😩'],
        mid: ['Parmakların kalçama tam gömülüyor 🥵', 'Yoğur, tam eline göre 😈', 'Ne fazla ne az, tam avucunda 😏'],
        big: ['Parmakların kalçamda kayboldu 😈', 'İki elinle bile yetmiyor, değil mi? 😏', 'Yoğurdukça dalga dalga hareket ediyor 🥵'] },
      press: { small: ['Kalçam küçük ama sımsıkı kapatıyorum, kaçamazsın 😈', 'Dar ve sıkı, her santimini hissediyorum 😩', 'Küçük kalçamla seni mengene gibi sıkıyorum 😏'],
        mid: ['Kalçamın arasına tam oturdun 🥵', 'Sıkıp bırakıyorum, sıkıp bırakıyorum 😈', 'Tam ölçü, arasında rahat mısın? 😏'],
        big: ['Kalçamın arasında tamamen kayboldun 😈', 'Dolgun kalçam seni yumuşacık yutuyor 🥵', 'Kapattığımda görünmüyorsun bile 😏'] },
      slap: { small: ['Kemiğe yakın, acıttı ama dur deme 😩', 'Elinin izi bütün kalçamı kapladı 🙈', 'Sıkı kalçam hiç sallanmadı, daha sert vur 😈'],
        mid: ['Güzelce sallandı, bir daha 😏', 'Şaplak sesi odada yankılandı 🥵', 'Kızardı mı? Bak bakalım 😈'],
        big: ['Dalga dalga titredi, izledin mi? 🍑', 'Avucun kalçama gömüldü, ahh 😩', 'Sallanması bitmeden bir daha vur 😈'] }
    }
  };
  const SZ_NOTE = {
    boob: {
      grab: { small: ['Küçük göğüsleri avuçlarına tam oturur.', 'Minik göğüslerini tek avuçta kavrarsın.'], mid: ['Göğüsleri avuçlarını tam doldurur.', 'Sıktıkça parmaklarının arasından hafifçe taşar.'],
        big: ['Göğüsleri avuçlarına sığmaz, iki elin bile yetmez.', 'Sıktıkça parmaklarının arasından taşar.'] },
      press: { small: ['Küçük göğüslerini iki eliyle birleştirip seni arasına alır.', 'Arası dar ama sımsıkı sarar.'], mid: ['Göğüsleri seni tam ortasından sarar.', 'Birleştirdiğinde derin bir çizgi oluşur.'],
        big: ['Dolgun göğüslerinin arasında tamamen kaybolursun.', 'Ağır göğüsleri seni yumuşacık gömer.'] },
      slap: { small: ['Küçük göğüsleri pek sallanmaz ama hemen kızarır.', 'Her şaplak hassas uçlarında yankılanır.'], mid: ['Göğüsleri her şaplakta güzelce sallanır.', 'Şaplaktan sonra hafifçe sekip durur.'],
        big: ['Dolgun göğüsleri her şaplakta birbirine çarpar.', 'Ağır göğüsleri uzun uzun sallanır.'] }
    },
    butt: {
      grab: { small: ['Sıkı kalçası avucuna tam oturur.', 'Küçük kalçasının her yanağı tek avuçta kalır.'], mid: ['Parmakların kalçasına tam gömülür.', 'Kalçası avuçlarını tam doldurur.'],
        big: ['Parmakların dolgun kalçasında kaybolur.', 'Yoğurdukça kalçası dalga dalga oynar.'] },
      press: { small: ['Küçük kalçasını sımsıkı kapatır, dar ve sıkı.', 'Sıkı kalçası seni mengene gibi kavrar.'], mid: ['Kalçası seni tam ortasından sarar.', 'Kalçasının arasına tam oturursun.'],
        big: ['Dolgun kalçasının arasında tamamen kaybolursun.', 'Kalçasını kapattığında görünmezsin bile.'] },
      slap: { small: ['Sıkı kalçası pek sallanmaz, el izi hemen belirir.', 'Küçük kalçasında şaplak daha keskin hissedilir.'], mid: ['Kalçası her şaplakta güzelce sallanır.', 'Şaplağın sesi odada yankılanır.'],
        big: ['Dolgun kalçası her şaplakta dalga dalga titrer.', 'Avucun kalçasına gömülür, sallanması uzun sürer.'] }
    }
  };
  function szKind(e) {
    if (!e) return null;
    const t = String(e.title || '').toLocaleLowerCase('tr'), tags = (e.tags || []).map(x => String(x).toLocaleLowerCase('tr'));
    if (/thigh|knee|cock|ball|tongue|slit|\bleg/.test(t)) return null;
    const part = tags.includes('göğüs') || /\b(boobs?|tits?|bra|nipples?|breasts?)\b/.test(t) ? 'boob'
      : tags.includes('kalça') || /\b(ass|butt|cheeks?|twerk|spank|spanking|panty|pantyhose|leggings|skirt)\b/.test(t) ? 'butt' : '';
    const act = !part ? '' : tags.includes('vurma') || /slap|spank|smack/.test(t) ? 'slap' : tags.includes('sıkıştır') ? 'press' : /grab|grope|squeeze|fondl|caress|knead/.test(t) ? 'grab' : '';
    return act ? [part, act] : null;
  }
  // karakterin bedeni: small / mid / big ('' = Boob / Butt Size seçilmemiş)
  const szOfCh = (ch, part) => { const b = (Stories.ME_BODY_LINES || {})[part]; return (b && ch && b.size[traitVal(ch, b.trait)]) || ''; };
  // 🧪 Bot deneyi de kullanabilir: { k: 'boob·slap', sz, pool } (sıkma / şaplak değilse ya da beden yoksa null)
  function sizePool(ch, e) {
    const k = szKind(e), sz = k && szOfCh(ch, k[0]);
    return sz ? { k: k.join('·'), sz, pool: SZ_LINES[k[0]][k[1]][sz] } : null;
  }
  const sizeLine = (ch, e) => { const p = sizePool(ch, e); return p ? pickOne(p.pool) : ''; };
  // olay kartının beden cümlesi: aynı mesajda hep aynısı (id'ye göre)
  const szNote = (ch, e, id) => { const k = szKind(e), sz = k && szOfCh(ch, k[0]), L = sz && SZ_NOTE[k[0]][k[1]][sz]; return L ? L[[...String(id || '')].reduce((a, x) => a + x.charCodeAt(0), 0) % L.length] : ''; };
  const SZ_IDX = { small: 0, mid: 1, big: 2 };
  const szFill = (t, ch) => String(t || '').replace(/\{(bb|bt):([^{}]*)\}/g, (m, k, o) => { const xs = o.split('|'), i = SZ_IDX[szOfCh(ch, k === 'bb' ? 'boob' : 'butt')]; return xs[Math.min(i == null ? 1 : i, xs.length - 1)]; });
  /* 🍆 senin Dick Size'ına göre (Ben → Profil) onun baloncuğu: içeride · ağızda · dışarıda (el / göğüs / kalça) · 💦 senin boşalman.
   * Average'da yok. Utangaç / bakire büyükte çekinir, Kibirli / Alaycı küçükte takılır */
  // satırlar js/data/user-lines.js'de (🤖 Bot editörü 🍆⏱️ sekmesi de gösterir)
  const { DK_KIND, DK_LINES, DK_SIT } = Stories;
  // sz: 🧪 Bot deneyi / 📜 Olay rehberinde denenen boyut (yoksa profildeki)
  const dickKind = sz => DK_KIND[sz != null ? sz : (S().user || {}).dick] || '';
  // 🧪 Bot deneyi de kullanır: { k, pool } (Average / seçilmemişse ya da uygun olay değilse null)
  function dickPool(ch, e, climax, sz) {
    const L = DK_LINES[dickKind(sz)];
    if (!L || !e) return null;
    const t = String(e.title || '').toLocaleLowerCase('tr'), tags = (e.tags || []).map(x => String(x).toLocaleLowerCase('tr')), cat = String(catOfEv(e).label || '').toLocaleLowerCase('tr');
    const k = climax ? 'cum' : /blowjob|deepthroat|throat|suck|oral/.test(t) || tags.includes('oral') ? 'oral'
      : /handjob|titfuck|footjob|buttjob|hotdog|grip|squeeze/.test(t) ? 'out'
      : tags.includes('vajinal') || tags.includes('anal') || cat === 'forward' || cat === 'backward' ? 'in' : '';
    if (!k) return null;
    const pool = [...L[k]], tr = ch.traits || [], kind = dickKind(sz);
    if (kind === 'huge' && k === 'in' && (tr.includes('Utangaç') || traitVal(ch, 'Experience') === 'Virgo')) pool.push('Ç-çok büyük… acır mı? 🥺', 'Yavaş ol, lütfen 🙈');
    if (kind === 'small' && (tr.includes('Kibirli') || tr.includes('Alaycı'))) pool.push('Başladı mı? 🙄', 'Bu kadar mı? 😏');
    return { k, pool };
  }
  const dickLine = (ch, e, climax) => { const d = dickPool(ch, e, climax); return d ? pickOne(d.pool) : ''; };
  /* ⏱️ senin Dayanıklılık'ın (Ben → Profil; boşalmaya karşı, tek seçim): düşükse 🥴 Zevk'in daha hızlı artar (staminaMul, applyOutcome),
   * onun baloncukları: pozisyonda (in) · Zevk ≥ 60 (near) · 💦 senin boşalman (cum). Average'da baloncuk yok */
  // satırlar ve seviyeler js/data/user-lines.js'de (🤖 Bot editörü 🍆⏱️ sekmesi de gösterir)
  const { STAMINA_LEVELS, STAMINA_HINT, ST_MUL, ST_KIND, ST_LINES } = Stories;
  const staminaMul = () => ST_MUL[(S().user || {}).stamina] || 1;
  /* 💥 sohbetteki son Mode (th.mode, eventMessages yazar; renderChat zevkCtx'e koyar): sertleştikçe 🥴 Zevk'in daha hızlı dolar (MODE_MUL),
   * boşalmanda %45 moda göre bir baloncuk ("=modcum" + MODE_KEY_OF anahtarı) */
  const MODE_MUL = { gentle: .8, passionate: 1, assertive: 1.15, rough: 1.3, brutal: 1.5, inletmeli: 1.1, 'bağırtmalı': 1.3, 'ağlatmalı': 1.4 };
  const MODE_KEY_OF = { gentle: 'mdnaz', passionate: 'mdtutku', assertive: 'mdbaskin', rough: 'mdsert', brutal: 'mdvahsi', inletmeli: 'mdinlet', 'bağırtmalı': 'mdbagir', 'ağlatmalı': 'mdaglat' };
  // Mode sertlik sırası (bir kademe sertleştirme: harderMode)
  const MODE_RANK = { gentle: 0, passionate: 1, inletmeli: 1, assertive: 2, rough: 3, 'bağırtmalı': 3, brutal: 4, 'ağlatmalı': 4 };
  const MODE_LADDER = ['Gentle', 'Passionate', 'Assertive', 'Rough', 'Brutal'];
  const zevkCtx = { mode: '' };
  const modeMulOf = t => MODE_MUL[String(t || '').toLocaleLowerCase('tr')] || 1;
  const modeMul = () => modeMulOf(zevkCtx.mode);
  const staminaKind = sz => ST_KIND[sz != null ? sz : (S().user || {}).stamina] || '';
  // k: in · near · cum; Kibirli / Alaycı çabuk bitene takılır, Utangaç uzun sürene şaşırır
  function staminaLine(ch, k, sz) {
    const kind = staminaKind(sz), L = (meFemale() && Stories.ST_LINES_F || ST_LINES)[kind];
    if (!L || !L[k]) return '';
    const pool = [...L[k]], tr = (ch && ch.traits) || [];
    if (kind === 'low' && k !== 'in' && (tr.includes('Kibirli') || tr.includes('Alaycı'))) pool.push('Hepsi bu muydu? 🙄', 'Bu kadar mı dayanabiliyorsun? 😏');
    if (kind !== 'low' && tr.includes('Utangaç')) pool.push('B-bu kadar uzun sürmesi normal mi? 🙈');
    return pickOne(pool);
  }
  // 🌸 senin Tecrübe'n (Ben → Profil, kadınsan): lezbiyen olaylarında onun baloncuğu (fp: ön sevişme · fin: bitiş); Average'da yok
  const expLine = e => { if (e.cat === LES_AF) return ''; const L = (Stories.EXP_LINES || {})[(Stories.EXP_KIND || {})[(S().user || {}).exp]], p = L && L[e.cat === LES_FIN ? 'fin' : 'fp']; return p ? pickOne(p) : ''; };
  // 💦 sürtünmeli / dışarı boşalma mı (Cumming olayı + sürtünme pozisyonu ya da … Cumshot): 'tits' · 'ass' · 'body', değilse ''
  const DK_RUB_RE = /titfuck|buttjob|hotdog|handjob|footjob|thigh|dry |cumshot/i;
  function dickRubSpot(e, pos) {
    if (!e || catOfEv(e).label !== 'Cumming' || /creampie|^condom /i.test(e.title)) return '';   // 🎈 Condom Cumshot: döl kondomda, tene gelmez
    const t = `${e.title} ${pos && DK_RUB_RE.test(pos.title) ? pos.title : ''}`;
    if (!DK_RUB_RE.test(t)) return '';
    return /tit|boob|göğüs/i.test(t) ? 'tits' : /butt|ass|hotdog|kalça/i.test(t) ? 'ass' : 'body';
  }
  // ✋ Holding / Hard Holding · 💍 Cock Ring · 🛡️ korunma olayları: boyuta göre her zaman eklenen cümleler (ME_DICK.hold / ring / prot)
  const DK_PROT_L = { condom: '🎾 kondom', tight: '🎾 dar kondom', raw: '🔥 kondomsuz', pullout: '↩️ son anda çekme' };
  // 👄 oral · 💦 ağız / yüz · 💧 miktar · 🫃 karın · ✋ ön sevişme · 👑 femdom (ME_DICK.ev): {yer} / {miktar} olaya göre (spots)
  const dickEvGroup = (DK, t) => Object.values(DK.ev || {}).find(g => g.events.includes(t));
  const dickFill = (DK, t) => { const g = dickEvGroup(DK, t), sp = g && g.spots ? g.spots[t] || g.spots.default || [] : [];
    return s => capTr(String(s).replace(/\{(yer|miktar|tempo)\}/g, () => pick(sp.length ? sp : ['']))); };
  const dickSpecial = (DK, t, dk) => dickEvGroup(DK, t) ? { t: dickEvGroup(DK, t).label, pool: dickEvGroup(DK, t)[dk] } : /^(hard )?holding$/i.test(t) ? { t: '✋ tutma', pool: (DK.hold || {})[dk] } : /^cock ring$/i.test(t) ? { t: '💍 Cock Ring', pool: (DK.ring || {})[dk] }
    : (DK.protOf || {})[t] ? { t: '🛡️ ' + DK_PROT_L[DK.protOf[t]], pool: ((DK.prot || {})[DK.protOf[t]] || {})[dk] } : null;
  // 🧪 / 📜 önizleme: bu olayda bu boyutla onun baloncuğu (%50) ve benim mesajlarıma eklenenler (sohbetteki kurallarla)
  function dickPreview(ch, e, sz) {
    const tg = (e.tags || []).map(x => String(x).toLocaleLowerCase('tr')), climax = tg.includes('boşalma') && String(e.title).toLocaleLowerCase('tr') !== 'orgazm';
    const DK = Stories.ME_DICK || { size: {}, his: {}, hug: {} }, dk = DK.size[sz];
    const inside = tg.includes('vajinal') || tg.includes('anal') || /creampie/i.test(e.title);
    const hugAt = Object.values(Stories.ME_HUG_LINES || {}).some(h => h.events.includes(e.title));
    const rs = dk && !inside && dickRubSpot(e, null), sp = dk && dickSpecial(DK, e.title, dk);
    const spG = dickEvGroup(DK, e.title), spS = spG && spG.spots ? spG.spots[e.title] || spG.spots.default : null;
    const me = sp && (sp.pool || []).length ? { t: `${sp.t}: mesajın sonuna her zaman${spS ? ` · {${spG.ph || 'yer'}}: ${spS.join(' / ')}` : ''}`, pool: sp.pool } : rs && ((DK.rub || {})[dk] || []).length ? { t: `💦 sürtünmeli / dışarı boşalırken her zaman · {yer}: ${((DK.rubSpots || {})[rs] || []).join(' / ')}`, pool: DK.rub[dk] }
      : !dk || !inside ? null : catOfEv(e).label === 'Cumming' && ((DK.cum || {})[dk] || []).length ? { t: '💦 içeride boşalırken mesajın sonuna her zaman', pool: DK.cum[dk] } : hugAt ? { t: '🤗 sarılma mesajının sonuna her zaman (sarılma %50 ya da 🤗 sarılma modunda)', pool: DK.hug[dk] || [] }
      : catOfEv(e).label !== 'Cumming' ? { t: 'içerideki mesajın sonuna %35 (+ 🍆)', pool: (DK.his[dk] || []).map(capTr) } : null;
    return { her: dickPool(ch, e, climax, sz), me };
  }
  const DK_PICK = sel => `<div class="presets">${DICK_SIZES.map(v => `<button type="button" data-dksz="${esc(v)}" class="${sel === v ? 'on' : ''}">🍆 ${esc(v)}</button>`).join('')}</div>`;
  /* 👑 Baskınlık (Dominance özelliği): Submissive · Switch · Dominant
   * 1) senin emrin (komut kuralı ya da "soyun / şunu iç / buraya gel…"): Submissive itaat eder, Switch oynar, Dominant çoğu zaman (%55) kafa tutar:
   *    olay olmaz, karşı emir verir. Kafa tutmazsa "bu seferlik" der
   * 2) onun emri: olaydan sonra (Dominant %35, Switch %15) ya da sevişirken sohbette (Dominant %20) sana emreder ("çok azdım hadi gir",
   *    "yüzüne oturacağım"…); evet dersen olay olur, hayır dersen geri adım atar. Strap-On: Dominant + deneyimli (Much+) ya da Şehvet 60+
   * 3) 👑 Femdom olaylarına (Strap-On, Trampling…) kendi cevapları */
  const DOM_LV = { Submissive: 'sub', Switch: 'switch', Dominant: 'dom' };
  const domLv = ch => DOM_LV[traitVal(ch || {}, 'Dominance')] || '';
  const domExtreme = ch => domLv(ch) === 'dom' && (['Much', 'A lot', 'Great'].includes(traitVal(ch, 'Experience')) || relV(ch, 'şehvet') >= 60);
  // senin emirlerin (Türkçe harfsiz eşleşir)
  const DOM_ORD = [['soyun', /\b(soyun|ustunu cikar|kiyafetlerini cikar|elbiseni cikar|ciplak ol)\b/], ['ic', /(\b(sunu|bunu|hepsini|sarabini|ickini|kadehini|bardagini)\s+ic\b|\bic\s+(sunu|bunu|hepsini)\b|^ic\b)/],
    ['gel', /\b(buraya|suraya|yanima|kucagima|hemen)\s+gel\b|\bgel\s+(buraya|hemen|yanima)\b/], ['diz', /\bdiz\w*\s+cok\b/], ['yat', /\b(sirt ustu yat|yat|uzan)\b/],
    ['don', /\b(arkani don|don|egil)\b/], ['sus', /\b(sus|kipirdama|kimildama|bekle)\b/], ['bak', /\b(bana bak|gozlerime bak)\b/], ['ac', /\b(bacaklarini ac|agzini ac)\b/], ['em', /\b(em|agzina al|yala)\b/]];
  const domOrder = (text, ruleId) => { const t = evbFold(text); return (DOM_ORD.find(([, re]) => re.test(t)) || [])[0] || (/^r_cmd_(?!sert|yavas|op|saril)/.test(String(ruleId || '')) ? 'genel' : ''); };
  const DOM_SAY = {
    sub: { genel: ['Emredersin 🥺', 'Nasıl istersen… efendim 🙈', 'Hemen 😳', 'Böyle emir verince dizlerim titriyor 🥺', 'Söylediğin her şeyi yaparım 😩'],
      soyun: ['*titreyen ellerle düğmelerini açar* Tamam… 🙈', 'Soyunuyorum… bakışların üstümde 🥺', 'Yavaş mı, hızlı mı? Sen söyle 😳'],
      ic: ['*kadehi bir dikişte bitirir* İçtim… 😳🍷', 'Sen istediğin için içiyorum 🥺', 'Bir yudum daha mı? Emredersin 🍷'],
      gel: ['*hemen yanına gelir* Buradayım 🥺', 'Geldim… şimdi ne yapayım? 😳', '*kucağına sokulur* Böyle mi? 🙈'],
      diz: ['*diz çöker, gözlerini kaldırır* 🥺', 'Dizlerimin üstündeyim… efendim 😳'], sus: ['*nefesini tutar, kıpırdamaz* …', '*sessizce bekler* 🥺'] },
    switch: { genel: ['Bu seferlik dediğin olsun 😏', 'Bugün sen yönet… yarın sıra bende 😈', 'Emir mi? Hoşuma gitti 😏', 'Peki patron… şimdilik 😉'] },
    dom: { genel: ['Peki… ama bunu ben istediğim için yapıyorum 😏', 'Bu seferlik izin veriyorum 👑', 'Yaparım… karşılığını ben seçerim 😈'] }
  };
  const DOM_DEFY = { genel: ['Bana emir veremezsin 😏', 'Burada emirleri kim veriyor sence? 👑', 'Ah, ne tatlı… emir vermeye çalışıyor 😈', 'Hayır. Sen yapacaksın 😏'],
    soyun: ['Önce sen soyun. Yavaşça. İzliyorum 👑', 'Ben soyunmam; sen beni soyarsın, dizlerinin üstünde 😈'], ic: ['İçmem. Sen iç, ben izlerim 🍷😏', 'Kadehi sen doldurursun, ben ne zaman istersem içerim 👑'],
    gel: ['Ben gelmem, sen gelirsin. Emekleyerek 😈', 'Yerimden kalkmıyorum. Sen buraya 👑'], diz: ['Diz çökmek mi? Ben mi? Sen çök 😏'], yat: ['Sen yat. Sırt üstü. Gerisini ben hallederim 😈'],
    don: ['Ben dönmem; sen dönersin 😏'], sus: ['Bana sus diyen olmadı… sen sus 🤫👑'], bak: ['Gözlerimi indirmem, sen indirirsin 😏'], ac: ['Ne zaman açacağıma ben karar veririm 😈'], em: ['Önce beni hak et 👑'] };
  const domSayPool = (lv, k) => (DOM_SAY[lv] || {})[k] || (DOM_SAY[lv] || {}).genel || [];
  const domDefyPool = k => DOM_DEFY[k] || DOM_DEFY.genel;
  // onun emirleri: ok(ctx) şu anki duruma uyuyor mu (ctx: cat şu anki pozisyonun kategorisi, done bitişten sonra, zevk); lv kim verir
  const DOM_ORDERS = [
    { t: 'emir_gir', lv: ['dom', 'switch'], ok: c => !c.done && ['foreplay', 'eat', 'outercourse', ''].includes(c.cat), say: ['Çok azdım, hadi gir artık 😈', 'Yeter bu kadar oyun, içime gir. Şimdi. 👑', 'Benle seviş, emrediyorum 🥵'], yes: ['Missionary', 'Cowgirl', 'Doggy'] },
    { t: 'emir_ust', lv: ['dom', 'switch'], ok: c => !c.done && ['foreplay', 'forward', 'backward'].includes(c.cat), say: ['Sırt üstü yat. Üstüne çıkıyorum 👑', 'Kontrol bende artık; altımda kal 😈', 'Kıpırdama, ritmi ben seçeceğim 😏'], yes: ['Cowgirl', 'Reverse Cowgirl'] },
    { t: 'emir_otur', lv: ['dom', 'switch'], ok: c => !c.done, say: ['Uzan. Yüzüne oturacağım, kıpırdama 😈', 'Dilini çıkar, yüzüne oturuyorum 👑'], yes: ['Facesitting', 'Face Smothering'] },
    { t: 'emir_yala', lv: ['dom', 'switch'], ok: c => !c.done && ['foreplay', 'eat', ''].includes(c.cat), say: ['Diz çök ve beni yala. Şimdi. 👑', 'Dilini kullan, ben gelene kadar durmak yok 😈'], yes: ['Cunnilingus'] },
    { t: 'emir_ayak', lv: ['dom', 'switch'], ok: c => !c.done, say: ['Ayaklarımı öp. Parmaklarımdan başla 👣👑', 'Diz çök ve ayaklarıma tap 😏'], yes: ['Foot Worship'] },
    { t: 'emir_bas', lv: ['dom'], ok: c => !c.done, say: ['Yere uzan. Ayağımı göğsüne basacağım 👣', 'Altımda ezilmeni izlemek istiyorum 😈'], yes: ['Trampling'] },
    { t: 'emir_ez', lv: ['dom'], ok: c => !c.done && ['foreplay', 'outercourse', ''].includes(c.cat), say: ['Kıpırdama… ayağımla aletini ezeceğim, hafifçe 😏👠', 'Aletin ayağımın altında; ne kadar dayanacaksın? 😈'], yes: ['Cock Crush'] },
    { t: 'emir_tut', lv: ['dom'], ok: c => ['forward', 'backward', 'outercourse'].includes(c.cat) && c.zevk >= 40, say: ['Ben söylemeden boşalmak yok, anladın mı? 👑', 'Tut. İzin verene kadar tut 😈', 'Boşalmaya kalkarsan sıkarım, bütün gücümle ✊'], yes: ['Death Grip', 'Holding'] },
    { t: 'emir_sik', lv: ['dom', 'switch'], ok: c => !c.done, say: ['Kıpırdama. Avucumda ne kadar sertleşeceksin, göreceğiz ✊😈', 'Ellerini arkaya koy; seni sıkacağım 👑'], yes: ['Cock Squeeze', 'Ball Squeeze'] },
    { t: 'emir_tasak', lv: ['dom'], ok: c => !c.done, say: ['Bacaklarını aç. Taşakların artık bende 😈', 'Dayanabilecek misin? Dizimi bastıracağım 👑'], yes: ['Ball Squeeze', 'Ball Crush'] },
    { t: 'emir_strap', lv: ['dom'], ext: true, ok: c => c.cat !== 'foreplay', say: ['Bugün roller değişiyor… strap-on\'umu getirdim 😈', 'Eğil. Bu sefer ben sana gireceğim 👑🍆', 'Kemerimi takıyorum… sıra sende 😏'], yes: ['Strap-On'] },
    { t: 'emir_tekrar', lv: ['dom'], ok: c => c.done, say: ['Bitti mi sandın? Ben daha bitmedim 👑', 'Dinlenmek yok. Tekrar 😈'], yes: ['Cowgirl', 'Facesitting', 'Face Smothering'] }
  ];
  // "boşalıcam / geliyorum / az kaldı" sevişirken: Dominant %45 engeller (önden / arkadan → Orgasm Denial, diğerlerinde Death Grip)
  const DOM_CUM_RE = /\b(bosal(icam|icagim|acagim|iyorum|mak uzereyim)|geliyorum|gelicem|gelecegim|az kaldi|dayanamiyorum)\b/;
  // 💥 "boşalmak istiyorum / boşalt beni / bitir beni" (evbFold'lu metin): sevişirken %50 modu sertleştirir (harderMode) + HARD_SAY
  const CUM_WANT_RE = /\b(bosal(mak ist\w*|icam|icagim|acagim|iyorum|mak uzereyim)|bosalt beni|bosaltsana|geliyorum|gelicem|gelecegim|az kaldi|dayanamiyorum|bitir beni)/;
  /* 🛡️ {cevap:boşal} havuzu (🧪 Bot deneyi de kullanır): { k: korunma, pool, alt }. alt: hamilelikten çekiniyorsa (korunmuyor / geri çekilme)
   * içine yerine önerdiği yer: anal ❤️ ya da nötrse arkası, 💔 / 🚫 ise ağız / göğüs (evqOf) */
  const CUM_ASK = {
    hamile: ['Zaten hamileyim, içime 😈💦', 'İçime… korkacak bir şey kalmadı 😏'],
    hap: ['İçime, hap alıyorum 😈', 'İçime boşal, merak etme hap içiyorum 😏💦'],
    ice: ['İçime… hepsini istiyorum 🥵', 'Sorma bile, içime 😩💦'],
    sabah: ['İçime… sabah hap alırım 😳', 'İçime olsun, sabah hallederim 😏', 'İçime mi… sabah hap alırım ama içim rahat etmez 😳', 'Bu sefer olsun… ama her seferinde olmaz, hamilelik şakası yok 😣'],
    pullout: ['Dışarı… göğüslerime 😏', 'Karnıma boşal, içime değil 😳', 'Son anda çek, ağzıma ver istersen 😈', 'Hayır, söz vermiştin… son anda çek 😤', 'Hamile kalmak istemiyorum, dışarı ver 🥺'],
    kondom: ['Kondomla içime, kondomsuz asla 😳', 'Kondom taktıysan içime 😏', 'Kondomla evet, kondomsuz hamile kalırım 😳'],
    yok: ['İçime olmaz, korunmuyoruz 😳', 'Dışarı, nereye istersen ama içime değil 😏', 'İçime mi? Hamile kalırsam ne yaparız 😳', 'Olmaz… daha hazır değilim, bebek falan 🙈', 'Korkuyorum, riskli günlerimdeyim 😣', 'Dışarı lütfen, annem olmaya hiç hazır değilim 😅'],
    arka: ['Götüme boşal istersen ama içime olmaz 😏🍑', 'İçime değil… arkama ver, orada risk yok 😈', 'Hamile kalmayayım, arkama boşal 🙈', 'Önüme olmaz, ama arkam sana açık 😏'],
    baska: ['Ağzıma ver istersen ama içime olmaz 😏', 'Göğüslerime boşal, içime değil 🙈', 'Hamile kalmayayım… ağzıma boşal 😈']
  };
  function cumAskPool(ch) {
    const ok = t => evAllowed(ch, t);
    const k = (ch.fields || {}).hamile ? 'hamile' : ok('control pill') ? 'hap' : ok('nothing') ? 'ice' : ok('morning-after pill') ? 'sabah'
      : ok('pull-out method') ? 'pullout' : ok('condom') || ok('tight condom') ? 'kondom' : 'yok';
    const s = (k === 'yok' || k === 'pullout') && (evqOf('anal sever misin', ch) || {}).s;
    return { k, pool: CUM_ASK[k], alt: !s ? [] : s === 'evqyok' || s === 'evqsevmez' ? CUM_ASK.baska : CUM_ASK.arka };
  }
  // 🍑 {cevap:arkaboşal} havuzu (🧪 Bot deneyi de kullanır): { k, pool }. p: şu anki pozisyon (anal ise "zaten oradasın")
  const ARKA_ASK = {
    yasak: ['Hayır, orası tamamen yasak 🙅‍♀️', 'Olmaz, arkama izin yok 😤', 'Orayı unut, başka yere 😌'],
    sevmez: ['Arkamı sevmiyorum… başka yere boşal 😣', 'Orası olmasın, göğüslerime ver 😕', 'Hmm… hayır, bana göre değil 😔'],
    icinde: ['Evet, çıkarma… arkama boşal 😩💦', 'Zaten oradasın, bırak kendini 🥵', 'Evet, hepsini arkama ver 😈'],
    sever: ['Evet, arkama boşal 😈🍑', 'Sormana gerek yok, bayılırım 🥵', 'Evet… orada hissetmek istiyorum 😩💦'],
    ilk: ['Orayı hiç denemedim… çok yavaş olursan 😳', 'İlk kez olacak… nazik ol, olur mu? 🥺'],
    notr: ['Olur… ama nazik ol 😏', 'Önce beni hazırla, sonra evet 😈', 'Bu seferlik izin veriyorum 😌🍑']
  };
  function arkaAskPool(ch, p) {
    const s = (evqOf('anal sever misin', ch) || {}).s;
    const k = s === 'evqyok' ? 'yasak' : s === 'evqsevmez' ? 'sevmez' : p && (p.tags || []).includes('anal') ? 'icinde' : s === 'evqsever' ? 'sever' : traitVal(ch, 'Experience') === 'Virgo' ? 'ilk' : 'notr';
    return { k, pool: ARKA_ASK[k] };
  }
  // 🙏 "boşalabilir miyim / boşalayım mı / boşalsam olur mu / boşalmama izin" (evbFold'lu metin): izin sorusu, sevişirken de r_hz_bosal* cevaplar
  const CUM_ASK_RE = /\b(bosal|akit|doldur)(abilir ?mi|ayim ?mi|sam ol|mama izin)|\bgel(ebilir ?mi|eyim ?mi|sem ol|meme izin)/;
  const HARD_SAY = ['Boşalmak mı istiyorsun? O zaman sıkı tutun 😈🔥', 'Hadi, seni bitireyim… daha sert 🥵', 'Bırak kendini, ben hallederim 😈', 'Hızlanıyorum, gel bana 😩🔥',
    'Sertleşiyorum, dayanamayacaksın 😏', 'O zaman sıkıştırıyorum seni… ver hepsini 😈💦', 'Tempo artıyor, kaçışın yok 🔥'];
  const domOrdersFor = (ch, c) => { const lv = domLv(ch); return DOM_ORDERS.filter(o => o.lv.includes(lv) && (!o.ext || domExtreme(ch)) && o.ok(c)); };
  // evet / hayır cevabında olay BOT_ASK'tan gelir (askTopic bunları kendisi seçmez: ok hep false)
  DOM_ORDERS.forEach(o => { BOT_ASK[o.t] = { ok: () => false, yes: o.yes, no: [] }; });
  // emrine evet / hayır: hayırda geri adım atar (zorlamaz)
  const DOM_ANS = { dom: { yes: ['Aferin… iyi çocuk 👑', 'Böyle itaatkâr olmana bayılıyorum 😈', 'Doğru cevap 😏'], no: ['Hayır mı? Peki… bu seferlik affettim, ama aklımda 😏', 'Cesursun… bunu sonra konuşacağız 👑'] },
    switch: { yes: ['Hmm, uslu 😏', 'Güzel… şimdi sıra bende 😈'], no: ['Peki, sen bilirsin 😌', 'Tamam, bu sefer sen yönet 😉'] } };
  const domAnsPool = (ch, t, yn) => { const p = DOM_ANS[domLv(ch)] || DOM_ANS.switch; return t === 'emir_strap' && yn !== 'evet' ? ['Korktun mu? 😏 Bir gün hazır olacaksın', 'Peki… kemer bekleyebilir 👑'] : p[yn === 'evet' ? 'yes' : 'no']; };
  /* 💡 kendi istekleri (wantNow): hizmetçi gibi beklemez, bazen kendisi bir şey ister (ask → th.botAsk = { t: 'istek', w, ev | pl }) ya da sormadan yapar (do).
   * ok(c): c = { sx: sexPhase, w: İsteklilik 0–4, naked, drunk: son 12 mesajda 🍷 Drinks olayı } · ev: olay başlıkları (yoksa mekan değişir, {pl} {ic}) */
  const BOT_WANT = {
    icki: { ok: c => (c.sx !== 'sexnow' || !!c.fx) && !c.drunk, ev: ['Red Wine', 'Champagne', 'Tequila Shot'],
      ask: ['Canım bir şeyler içmek istiyor… bir kadeh açalım mı? 🍷', 'Bu akşam biraz içelim mi? 🥂 Hadi ama', 'Biraz gevşemek istiyorum… bana bir içki ısmarlar mısın? 😏🍸', 'Şişe açalım mı? Bu sohbet şarabı hak ediyor 🍷'],
      do: ['Ben kendime bir kadeh koyuyorum, sana da koydum 🍷😏', 'Dur, içkileri ben getiriyorum 🥂', 'Hayır deme, şerefe! 🍸😈'],
      yes: ['Yaşasın! Şerefe 🥂', 'Biliyordum hayır demeyeceğini 😏🍷', 'Kadehini kaldır bakalım 🍷'], no: ['Peki… ama ben bir yudum alacağım 😌', 'Sıkıcısın 😒 tamam, sonra', 'Tamam, ayık kalalım o zaman 😇'] },
    soyun: { ok: c => !c.naked && (!!c.sx || c.w >= 3), ev: ['Take Off Top', 'Strip To Underwear', 'Striptease'],
      ask: ['Burası çok ısındı… üstümü çıkarsam sorun olur mu? 😏', 'Bu kıyafet beni sıkıyor… çıkarayım mı? 🙈', 'Senin için biraz soyunmamı ister misin? 😈', 'Üstümdekiler fazla geliyor sanki… yardım eder misin? 🥵'],
      do: ['Çok sıcak… bunu çıkarıyorum, itirazın var mı? 😏', 'Beklemekten sıkıldım, ben başlıyorum 😈', 'Gözlerini kaçırma, izle 🔥'],
      yes: ['Gözünü ayırma o zaman 😈', 'Hmm, yavaş yavaş… 😏', 'Bunu bekliyordun değil mi? 🙈'], no: ['Peki… şimdilik 😌', 'Tamam ama sonra pişman olma 😏', 'Utangaç mısın yoksa? 🙈'] },
    // ❤️ sevdiği bir olay ({olay}): o anki faza uyan (sevişirken pozisyon; önce ön sevişme, İsteklilik Yüksek+ ise pozisyon da) · 🦄 sevdiği bir fantezi (fantezi sürmüyorken)
    sevdigi: { ok: c => !!c.liked, pick: 'liked',
      ask: ['{olay} yapalım mı? Çok seviyorum onu 😏', 'Biliyor musun en çok neyi seviyorum? {olay}… yapalım mı? 🥰', 'Aklımda hep {olay} var… sen de ister misin? 😈', 'Şu an {olay} için ölüyorum, hadi mi? 🥵',
        '{olay} yapsak mı? Sana nasıl sevdiğimi göstereyim 😏', 'Bir şey itiraf edeyim: {olay} benim zaafım. Deneyelim mi? 🙈', 'Canım {olay} çekti… var mısın? 😘', 'Hadi {olay}! Lütfen? 🥺'],
      do: ['Dayanamıyorum, {olay} yapıyoruz 😈', 'Sormayacağım bile: {olay} 😏🔥', 'En sevdiğim şey… {olay}. Başlıyorum 🥵', 'Sus ve bırak kendini: {olay} 😈'],
      yes: ['Yaşasın, en sevdiğim! 🥰', 'Biliyordum seveceğini 😏', 'Mmm, hadi o zaman 🥵'], no: ['Peki… ama aklımdan çıkmayacak 😒', 'Bir dahakine kaçamazsın 😏', 'Hıh, sen kaybedersin 😌'] },
    fantezi: { ok: c => !!c.likedFx && !c.fx && (c.w >= 2 || !!c.sx), pick: 'fant',
      ask: ['Bir fantezim var… {olay} oynayalım mı? 😈', 'Hiç {olay} denedin mi? Ben bayılıyorum, deneyelim mi? 🙈', 'Bu gece biraz farklı olsun: {olay}? 😏', 'Sana bir sır: {olay} beni çıldırtıyor. Oynar mısın benimle? 🥵',
        'Rol yapalım mı? {olay} olsun 😈', 'Hayal gücümü kullanmak istiyorum… {olay} ne dersin? 🦄', 'Bir oyun teklifim var: {olay}. Var mısın? 😏', 'Kafamda bir senaryo dönüyor: {olay}… 🙈 İster misin?'],
      do: ['Oyun başlıyor: {olay} 😈', 'Bugün ben seçiyorum, {olay} oynuyoruz 🦄😏', 'Hazır ol… {olay} 🥵', 'Kostümümü giydim bile: {olay} 😈'],
      yes: ['Harika, hemen kostümümü alıyorum 😈', 'Biliyordum oynayacağını 🦄', 'Ohh, bu çok eğlenceli olacak 🥵'], no: ['Peki… fantezim bekleyebilir 😌', 'Utandın mı yoksa? 😏', 'Tamam, belki başka zaman 🙈'] },
    // 👑 Dominant sevişirken pozisyonu kendisi değiştirir (otherPosition: önce ❤️ sevdikleri)
    poz: { ok: c => !!c.dom && c.sx === 'sexnow', pick: 'pos',
      ask: ['Bu pozisyondan sıkıldım. {olay}, şimdi. Hazır mısın? 👑', 'Değiştiriyoruz: {olay}. İtirazın var mı? 😈', '{olay} pozisyonuna geçelim mi? Ben söylüyorsam geçiyoruz 👑'],
      do: ['Yeter. {olay} 👑', 'Dön bakalım… {olay} 😈', 'Kontrol bende: {olay} 👑🔥', 'Şimdi {olay}, ben öyle istiyorum 😈', '*seni itip pozisyonu değiştirir* {olay} 👑'],
      yes: ['Aferin 👑', 'Güzel… şimdi kıpırdama 😈'], no: ['Hayır mı? Bakarız 😏', 'Bu seferlik… 👑'] },
    // 🙋 senin 🍆 Dick Size / ⏱️ Dayanıklılık merakı ("=sor =boyut|=dayan" kuralları; bu sohbette her biri bir kez)
    merak: { ok: c => !!c.merak && c.sx !== 'sexnow', rule: true },
    // 👯 tanıdığı bir kızı çağırmayı teklif eder ({fr}); hep sorar, evet → ikisiyle grup sohbeti (knowGroup)
    grup: { ok: c => !!c.friend && !c.grp && (c.w >= 2 || !!c.sx),
      ask: ['{fr} da gelsin mi? İkimiz birden… ne dersin? 👯😏', 'Arkadaşım {fr} seni çok merak ediyor… onu da çağırayım mı? 😈', 'Bir fikrim var: {fr} ile ikimiz birden. Var mısın? 👯',
        '{fr} şu an boş… gelsin mi? Paylaşmayı severim 😏', 'Sence {fr} de katılsa çok mu olur? 🙈👯'],
      do: [], yes: ['Hemen yazıyorum ona 📱👯', 'Biliyordum 😈 {fr} yolda', 'Ohh, bu gece unutulmaz olacak 👯🔥'], no: ['Peki, sadece ikimiz 😌', 'Tamam… ama {fr} çok üzülecek 😏', 'Kıskandın mı yoksa? 😂'] },
    mekan: { ok: c => c.sx !== 'sexnow' || !!c.fx || !!c.dom,
      ask: ['Burada sıkıldım… {pl} olsak ne güzel olurdu, gidelim mi? {ic}', 'Hadi kalkalım… {pl} devam edelim mi? {ic}', 'Aklıma bir fikir geldi: {pl} olmak istiyorum. Ne dersin? {ic}'],
      do: ['Kalk, gidiyoruz! {pl} devam ediyoruz {ic}😈', 'Burası bana dar geldi… {pl} bekliyorum seni {ic}', 'Elini ver… artık {pl} takılıyoruz {ic}😏'],
      yes: ['Hadi o zaman, elini ver 🤭', 'Yaşasın! Takip et beni 😏', 'Biliyordum 😈'], no: ['Peki, burada kalalım 😌', 'Tamam… ama burası pek eğlenceli değil 😒', 'Sen bilirsin canım 😇'] },
    opus: { ok: c => (!c.sx && c.w >= 3) || !!c.fx, ev: ['Kissing', 'Lap Kissing'],
      ask: ['Şu an seni öpmek istiyorum… izin var mı? 😘', 'Kucağına oturabilir miyim? 😏', 'Yaklaş biraz… dudaklarını özledim 💋'],
      do: ['Konuşmayı bırak… *seni öper* 💋', '*kucağına oturur* Böylesi daha iyi 😏', 'Dayanamadım, gel buraya 😘'],
      yes: ['Gel o zaman 😘', 'Mmm, bekliyordum 💋', 'Gözlerini kapat 😏'], no: ['Hıh… peki 😒', 'Naz mı yapıyorsun? 😏', 'Tamam, sonra kaçamazsın ama 😌'] },
    // 🤱 sütü dolu (c.milk: 🍼 Süt ≥ 80 ya da hamile ve ≥ 50): emzirme ister; olay nursePick (saat / mekân / kişilik)
    emzir: { ok: c => !!c.milk, pick: 'nurse',
      ask: ['Göğüslerim ağrıyor, çok doldular… biraz rahatlatır mısın? 🍼', 'Sütüm sızıyor bak… emer misin? 🤱', 'Göğüslerim taş gibi oldu, yardım eder misin? 🥺🍼', 'Bluzum ıslandı bile… gel, {olay} yapalım mı? 🍼'],
      do: ['Dayanamıyorum, çok doldum… gel buraya 🤱', '*bluzunu açıp başını göğsüne çeker* Em 🍼', 'Sormuyorum bile: {olay} 🤱', 'Gel, göğsüm seni bekliyor 🍼'],
      yes: ['Ohh… teşekkür ederim, çok rahatladım 🥺🍼', 'Gel, kucağıma 🤱', 'Yavaşça… ahh, akıyor 🍼'], no: ['Ah… peki, ama taşacak gibi 😣', 'Tamam… pedlerim ıslanacak ama 🙈', 'Hıh, sonra yalvarırsın 😒🍼'] }
  };
  /* 📰 durum kartı cümleleri (renderChat stateStep): z50 / z80 / z95 = senin 🥴 Zevk eşiklerin, ara = 3+ saat sonra geri dönünce; ST_ORDER = öncelik */
  const ST_SAY = {
    // 🥴 senin Zevk eşiğin, onun gözünden · 👗 soyunma ({x} = çıkan parça) · 💜 iz · 💥 mod sertleşti / yumuşadı · 🔋 pil ("emoji|cümle")
    z50: ['😏|Nefesin hızlandı… hoşuna gidiyor, değil mi?', '👀|Kalbinin nasıl attığını hissediyorum', '🥰|Gözlerini benden alamıyorsun'],
    z80: ['😈|Dayanamıyorsun, değil mi?', '🫦|Biraz daha tut kendini… benim için', '😏|Titriyorsun, çok yakınsın'],
    z95: ['🔥|Bırak kendini, hadi!', '😩|Şimdi… benimle gel!', '💦|Tutma artık, istiyorum'],
    undYari: ['👗|{x} yere düştü… gerisini sen hallet', '🙈|{x} gitti bile, öyle bakma', '😏|{x} çıktı, sıra sende', '👀|Beğendin mi? {x} artık yok'],
    undCiplak: ['🫣|Artık üstümde hiçbir şey kalmadı…', '😳|Tamamen çıplağım, sadece senin için', '🔥|Hepsi gitti, şimdi ne yapacaksın?'],
    mk: ['💜|İz kalacak, biliyorsun değil mi?', '😳|Yine iz bıraktın… bunu nasıl saklayacağım?', '💜|Bu da senin imzan olsun', '🙈|Yarın herkes görecek bunu'],
    modeUp: ['💥|Daha sert… evet, böyle!', '🔥|Tempoyu artırdın, bayıldım', '😩|Hızlan… durma!'],
    modeDn: ['🌸|Yavaş… böyle daha güzel', '💞|Acele etme, tadını çıkaralım', '😌|Yumuşak ol, her şeyi hissetmek istiyorum'],
    battLow: ['🔋|Galiba pili bitiyor, titreşim zayıfladı…', '😕|Hissediyor musun? Yavaşladı sanki'],
    battOff: ['🪫|Ahh… tam da şimdi mi pili bitti?!', '😤|Sustu! Şarja takman lazım'],
    // 🍷 Sarhoşluk · 😤 Kıskançlık · 🕵️ Şüphe 30 / 60 / 90 · 📜 Kural İhlali · 🍼 Süt 80 / 95
    drunk30: ['🍷|Hafiften çarptı galiba, yanaklarım ısındı', '🥂|Bir kadeh daha mı? Hmm, olur', '😊|Her şey daha komik gelmeye başladı'],
    drunk60: ['🥴|Başım dönüyor… ama güzel dönüyor', '🍷|Dilim biraz dolanıyor, fark ettin mi?', '😵‍💫|Odayı ikişer görüyorum, ikiniz de tatlısınız'],
    drunk90: ['🥴|Tut beni… ayakta zor duruyorum', '😵|Hiçbir şey hatırlamayacağım yarın, değil mi?', '🍷|Bir daha içmeyeceğim… belki'],
    jeal30: ['😒|Telefona çok bakıyorsun bu arada', '🤨|Kimdi o az önce bahsettiğin?'],
    jeal60: ['😤|Kim o yazdığın kız?', '😠|Başkasını düşünüyorsan söyle, bileyim'],
    jeal90: ['💢|Bir daha onun adını duymak istemiyorum!', '😡|Benden başkası yok, anladın mı?'],
    sus30: ['🕵️|Telefonum titredi… biri mesaj attı', '😬|Eve geç kalırsam soru sorar, biliyorsun'],
    sus60: ['🕵️|Bugün bana tuhaf baktı, bir şeylerden şüpheleniyor', '😰|Kokunu üstümden çıkarmam lazım'],
    sus90: ['😱|Sanırım bir şeyleri biliyor…', '📞|Yine arıyor! Sessiz ol, açmam lazım'],
    ihlal: ['📜|Bu kurallara aykırıydı, biliyorsun değil mi?', '😈|Kuralları çiğnedik… ve hoşuma gitti', '🙊|Bunu ona söylemeyeceğiz'],
    milk80: ['🍼|Göğüslerim doldu, ağırlaştı', '😣|Biraz sızıyor, bluzumda leke olacak'],
    milk95: ['🍼|Taş gibi oldular, rahatlatman lazım', '😩|Taşacak gibi… lütfen yardım et'],
    // 🤰 hamilelik (yeni / 1–12 / 13–26 / 27+. hafta) · 🩸 döngü evresi (CYCLE) · 😴 uyku (kıpırdadı / uyandı) · 💇‍♀️ saç olayı
    pregNew: ['🍼|Galiba… hamileyim!', '😳|Test iki çizgi gösterdi…', '🤰|İçimde biri büyüyor, inanabiliyor musun?'],
    preg1: ['🤢|Midem biraz bulanıyor ama mutluyum', '🤰|Henüz belli olmuyor ama ben hissediyorum', '😴|Bu aralar çok uykum var'],
    preg2: ['🤰|Bebek tekmeledi! Elini koy, hisset', '🤰|Karnım belirginleşti, fark ettin mi?', '🍓|Gece yarısı çilek canım çekti'],
    preg3: ['🤰|Karnım kocaman oldu, ayaklarımı göremiyorum', '😮‍💨|Son haftalar… her şey ağırlaştı', '👶|Her an gelebilir, hazır mısın?'],
    cyc_regl: ['🩸|Regl oldum, bugün biraz nazlıyım', '🥺|Karnım ağrıyor, sarılır mısın?'],
    cyc_erken: ['🌸|Kendimi hafif ve enerjik hissediyorum', '🌸|Bugün her şey daha güzel'],
    cyc_riskli: ['🔥|Bugünlerde her şeye daha hassasım', '🔥|Neden bilmiyorum ama çok istiyorum bu aralar', '😳|Riskli günlerdeyim, dikkat etsek mi?'],
    cyc_gec: ['🌙|Biraz huysuzum bugünlerde, idare et', '🍫|Çikolata krizim geldi'],
    sleepStir: ['😴|Mmm… rüya mı görüyorum?', '😪|Hmm… dokunma… ya da dokun…', '💤|Ne güzel bir rüya…'],
    sleepWake: ['👀|Ne… uyandım mı? Sen ne yapıyorsun?', '😏|Uyuyormuş gibi yapıyordum aslında', '🥱|Uyandırdın beni… iyi ki'],
    hair: ['💇‍♀️|Saçım darmadağın oldu, senin yüzünden', '💇‍♀️|Saçımı öyle çekince başka biri oluyorum', '😩|Saçımı bırakma…'],
    // 🧠 olay hafızası · 🔁 bu karakterle ilk kez · ❤️ sevdiği / 💔 sevmediği olay · 🦄 fantezi / rol başlayınca
    mem: ['🧠|Bunu geçen sefer de yapmıştık…', '🧠|Hatırlıyorum, en son da böyle başlamıştı', '😏|Alışkanlık oldu bu, değil mi?'],
    first: ['😳|İlk kez bunu yaptık… unutmayacağım', '✨|Bunu hiç denememiştik, değil mi?', '🥰|Seninle bir ilk daha'],
    like: ['❤️|Bunu sevdiğimi biliyorsun, değil mi?', '😍|En sevdiğim! Nasıl bildin?', '❤️|Evet… tam da bunu istiyordum'],
    dislike: ['💔|Bunu sevmediğimi biliyorsun…', '😕|Peki… ama senin için', '😒|Bunu yapmasak olmaz mıydı?'],
    fant: ['🦄|Rolüme giriyorum, hazır ol', '🎭|Artık ben başka biriyim', '😈|Bu oyunda kurallar benim'],
    // 👀 açık mekânda gerilim 40 / 70 (100'de PLACE_FLOW.risk notu)
    risk40: ['👀|Biri bakıyor sanki, sessiz ol!', '🤫|Şşş… duyacaklar'],
    risk70: ['😰|Ayak sesleri! Biri geliyor', '🙈|Görecekler bizi, çabuk ol'],
    // 💦 bitiş (yırtık kondom / hap / içine / genel) · 🌙🌅☀️🌆 gün dilimi (saat_<PLACE_FLOW.day id>)
    fin: ['💦|Ahh… hepsini hissettim', '🥵|Nefesim kesildi… çok iyiydi', '💞|Gel buraya, sarıl bana', '😩|Bacaklarım titriyor hâlâ'],
    finIcine: ['💦|İçimi doldurdun… sıcacık', '😳|Hepsini içime bıraktın', '🥵|Taşıyor gibi… çok fazlaydı'],
    finYirtik: ['😰|Dur… kondom yırtılmadı, değil mi?!', '😱|Bir şey patladı… şimdi ne yapacağız?'],
    finHap: ['💊|İyi ki hapımı içtim', '😌|Rahat ol, hap içiyorum'],
    saat_gece: ['🌙|Hava karardı… gece daha güzel olacak', '🌙|Ay çıktı, bak; gece bizim', '🌙|Gece oldu, kimse rahatsız etmez artık'],
    saat_sabah: ['🌅|Günaydın… sabah oldu bile', '☕|Kahve kokusu geliyor, sabah olmuş', '🌅|Perdelerden ışık giriyor, uyanalım mı?'],
    saat_ogle: ['☀️|Öğle oldu, güneş tepede', '☀️|Gün ortası… acıkmadın mı?'],
    saat_aksam: ['🌆|Akşam oluyor, gökyüzüne bak', '🌆|Işıklar yandı… akşamı birlikte geçirelim mi?'],
    ara: ['🕰️|Neredeydin? Seni bekledim', '😒|Saatlerdir yoksun…', '🥺|Özledim seni, nerede kaldın?', '😊|Geldin! Kaldığımız yerden devam?'],
    // 🤝❤️ Güven / Aşk eşiği, onun ağzından ("emoji|cümle")
    gUp: ['🤝|Artık sana daha çok güveniyorum', '🫶|Seninle kendimi güvende hissediyorum', '🤝|Sana içimi açabilirim galiba', '🫂|Yanında rahatım, biliyor musun?'],
    gDn: ['😕|Sana nasıl güveneceğimi bilemiyorum…', '🥀|Biraz kırıldım açıkçası', '😒|Bunu senden beklemezdim', '😶|Bir adım geri çekilmem lazım galiba'],
    aUp: ['❤️|Sanırım sana fena halde bağlanıyorum', '💞|Seni düşünmeden duramıyorum', '🥰|Yanındayken kalbim hızlanıyor', '💘|Bu his gittikçe büyüyor'],
    aDn: ['💔|Bir şeyler eskisi gibi değil…', '🥶|Biraz soğudum galiba', '😔|Kalbim biraz buruk', '💔|Eskisi kadar emin değilim artık']
  };
  // 📰 "emoji|cümle" → 🙈 "cümle"
  const stQuote = s => { const [ic, ln] = String(s || '').split('|'); return ln == null ? ic : `${ic} "${ln}"`; };
  /* ❔ onun sorusu (th.botAsk.t) → ST_QHER grubu: ASK_GROUPS (sonra / sen / yedek→tanis / sq / kor / ls), ls* / sq* önekleri, fsor → fant,
   * sevişirken soruları (sert, devam, agiz, arka, yala, begen) → sx, icine → kor; gerisi soru */
  const stAskGrp = t => {
    t = String(t || '');
    if (t === 'fsor') return 'fant';
    if (/^ls/.test(t)) return 'ls';
    if (/^sq/.test(t)) return 'sq';
    if (t === 'icine') return 'kor';
    const g = Object.keys(ASK_GROUPS).find(k => ASK_GROUPS[k].includes(t));
    if (g) return ['yedek', 'sohbet', 'takip'].includes(g) ? 'tanis' : g;
    return ['sert', 'devam', 'agiz', 'arka', 'yala', 'begen'].includes(t) ? 'sx' : 'soru';
  };
  // ❓ senin sorun (r_q* kural id) → ST_QME grubu: 🔒 QPRIVATE önce (ozel), sonra Sorular Kitabı bölümü (QB_CH sırası)
  const stQmeGrp = id => QPRIVATE.some(p => id.startsWith(p)) && Math.random() < .5 ? 'ozel' : ['istek', 'poz', 'vucut', 'deneyim', 'kor', 'ls', 'hayat'][QB_CH.findIndex(c => c[3].some(p => id.startsWith(p)))] || 'hayat';
  // ❔ onun soruları: sormadan hemen önce onun ağzından
  const ST_QHER = {
    sx: ['😏|Bir şey soracağım, dürüst ol', '🫦|Söyle bana…', '🔥|Merak ediyorum, cevap ver'],
    kor: ['🛡️|Bunu konuşmadan olmaz', '🤔|Ciddi bir şey soracağım', '😳|Biraz utanıyorum ama sormam lazım'],
    sonra: ['🥰|Nefesimi topladım, şimdi…', '😌|Hâlâ titriyorum… bak ne diyeceğim', '😏|Bitti mi sandın?'],
    sen: ['👀|Şimdi sıra bende, sana soracağım', '😏|Ben de seni merak ediyorum', '🤭|Bana da cevap vereceksin ama'],
    tanis: ['😊|Biraz da seni tanıyayım', '🥰|Seni merak ediyorum', '☺️|Bir şey sorabilir miyim?'],
    sq: ['😈|Bir fikrim var…', '🫦|Seni biraz sıkıştırayım mı?', '😏|Kaçamazsın bak'],
    ls: ['💋|Bir şey soracağım tatlım', '😏|Hmm, aklıma bir şey geldi', '🫦|Söyle bana güzelim…'],
    fant: ['🦄|Rolümden çıkmadan soruyorum', '😈|Bu oyunda bir şey merak ediyorum', '🎭|Hadi bakalım…'],
    soru: ['🤔|Bir şey soracağım', '👀|Söyle bakalım…', '😏|Merak ettim de…']
  };
  // ❓ senin soruların: cevabından önce onun tepkisi (Sorular Kitabı bölümleri + 🔒 özel)
  const ST_QME = {
    istek: ['😏|Bunu sormana gerek var mı?', '🔥|Hmm… cevabı hoşuna gidecek', '🫦|Dürüst olayım mı?'],
    poz: ['😈|Ne sevdiğimi öğrenmek mi istiyorsun?', '🤭|Tam da bunu düşünüyordum', '😏|Not alacak mısın?'],
    vucut: ['🙈|Vücudumu mu merak ediyorsun? Peki…', '😏|Bakıyorsun zaten, yine de soruyorsun', '😳|Böyle sorunca utanıyorum ama…'],
    deneyim: ['😌|Geçmişimi mi merak ediyorsun?', '🙊|Bunu herkese anlatmam…', '🤔|Hmm, nereden başlasam'],
    kor: ['🛡️|Güzel, bunu sormana sevindim', '😊|Düşünceli davranıyorsun', '🤔|Bunu konuşmamız lazımdı zaten'],
    ls: ['👩‍❤️‍👩|Kızlarla mı? Hmm…', '😳|Bunu bir kıza sormak cesaret ister', '😏|Merak ettin demek'],
    hayat: ['😊|Beni tanımak istemene bayılıyorum', '🥰|Sonunda biraz sohbet', '☺️|Sorduğun için teşekkürler'],
    ozel: ['🔒|Bunu sadece sana söylüyorum, tamam mı?', '🙈|Bu çok özel bir soru…', '🤫|Aramızda kalsın ama…', '😳|Bunu gerçekten mi soruyorsun?']
  };
  /* 📰 onun notları, onun ağzından ("emoji|cümle", renderChat stGest): istek · mekan (öneri) · ovgu (💐 iltifat) · sicak (iltifat ya da kendiliğinden, istekliyken) · azgin (🔥 azgın söz);
   * _ciplak = üstünde bir şey kalmadıysa, _sx = sevişirken */
  const ST_GEST = {
    istek: ['🤲|Elini ver bana…', '😏|Gel biraz yakına, kulağına fısıldayacağım', '👀|Gözlerimin içine bak da öyle cevap ver', '💋|Önce bir öpücük, sonra söyleyeceğim', '🫦|Yakandan tutup çekiyorum seni, kaçma', '🥺|Hayır deme ama, olur mu?', '😌|Bak ne istiyorum…', '🔥|Dayanamıyorum, söylemem lazım'],
    istek_sx: ['😩|Dur bir saniye… şunu istiyorum', '🫦|Dudağımı ısırıyorum, ne istediğimi biliyorsun', '🤲|Elini şuraya koy…', '🥵|Nefes nefeseyim ama bir şey istiyorum', '😈|Şimdi benim sıram'],
    mekan: ['🚪|Hadi kalk, gidiyoruz', '👉|Şurası daha güzel, gel', '👜|Çantamı aldım bile, hazırım', '😏|Elimi tut, sana bir yer göstereyim', '🗝️|Biraz değişiklik yapalım mı?', '🌙|Burası sıkıcı oldu, kaçalım', '🤭|Gizli bir yer biliyorum…'],
    ovgu: ['☺️|Yanaklarım kızardı, öyle bakma', '🙈|Yüzümü kapatıyorum, utandırma beni', '💫|Saçımı kulağımın arkasına attım, fark ettin mi?', '😊|Gözlerim parladı galiba…', '🤭|Kıkırdıyorum, sus!', '🥰|Bunu duymaya ihtiyacım vardı', '💗|Kalbim pır pır etti', '😳|Ciddi misin? Teşekkür ederim…'],
    ovgu_sx: ['😳|Böyle söyleyince içime işliyor', '🥵|Ahh… söylemeye devam et', '💞|Gel, öp beni', '😩|Bu sözler beni daha çok azdırıyor'],
    sicak: ['👚|Gömleğimin üst düğmesini açtım, fark ettin mi?', '🦵|Bacak bacak üstüne attım, eteğim biraz sıyrıldı…', '💋|Dudaklarımı yalıyorum, aynı şeyi düşünüyoruz', '🫦|Askım omzumdan kaydı… düzeltmeyeceğim', '😏|Biraz eğiliyorum, nereye baktığını gördüm', '🦵|Kucağına doğru kayıyorum', '🔥|Burası mı ısındı, ben mi?', '👀|Sana öyle bakıyorum ki anlarsın'],
    sicak_ciplak: ['🫦|Dudaklarımı yavaşça yalıyorum…', '😏|Göğsümü sana doğru dikleştiriyorum', '🍑|Yavaşça dönüyorum, bak', '💋|Parmağımı dudağımda gezdiriyorum', '🔥|Üstümde bir şey yok ve sen hâlâ orada mısın?'],
    sicak_sx: ['😳|Kızarıyorum ama bırakma beni', '🥵|İnliyorum, duyuyor musun?', '💞|Gel, öp beni şimdi', '😩|Daha sıkı sarıl'],
    azgin: ['🔥|Nefesim hızlandı, ne yaptın bana?', '🫦|Dudağımı ısırıyorum, devam et', '😈|Gözlerim karardı, yaklaş', '🤲|Elimi bacağına koyuyorum…', '🥵|Böyle konuşursan kendimi tutamam', '😏|Ağzın çok bozuk, bayıldım'],
    azgin_sx: ['🥵|Daha derine çek beni', '😩|Tırnaklarımı sırtına geçiriyorum', '🔥|Kalçamı sana bastırıyorum', '😈|Söyle, daha çok söyle']
  };
  /* 🎭 kişiliğe göre notlar (stPick: karakterde bu kişilik varsa %50 buradan): ovgu · azgin · sicak · istek · mekan · qme (❓ senin sorun) · qher (❔ onun sorusu) */
  const ST_PERS = {
    'Utangaç': { ovgu: ['🙈|Ş-şey… teşekkür ederim, yüzüm yandı', '😳|Böyle deme, utanıyorum…'], azgin: ['😳|Biraz utandım bu azgınlığını görünce', '🙈|N-ne diyorsun öyle… kulaklarım kızardı'], sicak: ['🙈|Düğmem açıldı galiba… bakma ama', '😳|Bunu yaptığıma inanamıyorum…'], qme: ['🙈|Bunu sorman beni çok utandırdı…'], qher: ['😳|Ş-şey… bir şey sorabilir miyim?'] },
    'Kibirli': { ovgu: ['💅|Biliyorum, söylemene gerek yok', '💁‍♀️|Tabii ki güzelim, yeni mi fark ettin?'], azgin: ['😏|Beni istemen çok doğal'], sicak: ['💅|Bak ama dokunma, henüz değil'], qme: ['💁‍♀️|Benim hakkımda her şeyi merak ediyorsun, belli'] },
    'Flörtöz': { ovgu: ['😘|Devam et, iltifatlarını seviyorum', '😉|Bunu söyleyen ilk sen değilsin ama en tatlısı sensin'], azgin: ['😈|Mmm, böyle konuşmanı seviyorum'], sicak: ['😘|Göz kırpıyorum, anladın sen onu'], istek: ['😉|Sana bir teklifim var…'] },
    'Alaycı': { ovgu: ['🙄|Hadi canım, bunu herkese söylüyorsundur'], azgin: ['😏|Bu kadar mı? Daha iyisini bekliyordum'], qme: ['🙄|Ciddi soru mu bu şimdi?'] },
    'Çocuksu': { ovgu: ['🤭|Hihi, gerçekten mi? Yaa!'], azgin: ['😳|Yaa, öyle şeyler deme!'], istek: ['🥺|Yaa lütfen, lütfen!'] },
    'Duygusal': { ovgu: ['🥺|Bunu duyunca gözlerim doldu'], qher: ['🥺|Sana kalbimden geçen bir şeyi sormak istiyorum'] },
    'Romantik': { ovgu: ['🌹|Senin gözünde güzel olmak her şey'], istek: ['💞|Seninle bir anı daha biriktirmek istiyorum'], mekan: ['🌹|Seni romantik bir yere götüreyim mi?'] },
    'Neşeli': { ovgu: ['😄|Hahaha, günümü güzelleştirdin!'], istek: ['😆|Hadi hadi, eğlenelim!'] },
    'Şımarık': { ovgu: ['😤|Az bile söyledin, daha çok iltifat et'], istek: ['💅|İstiyorum ve hemen istiyorum'] },
    'Asi': { azgin: ['😤|Bana emir verme… ama devam et'], istek: ['😈|Kurallara uymuyorum, şimdi istiyorum'] },
    'Özgüvenli': { ovgu: ['😎|Biliyorum, ama senden duymak güzel'], sicak: ['😎|Bak, neler kaçırıyorsun'] },
    'Gizemli': { qme: ['🤫|Belki söylerim… belki de söylemem'], qher: ['🌫️|Sana gizli bir şey soracağım'] },
    'Güvensiz': { ovgu: ['🥺|Gerçekten mi? Öyle mi düşünüyorsun?'], sicak: ['😟|Böyle iyi miyim sence?'] },
    'Gergin': { azgin: ['😬|Ş-şey… biraz heyecanlandım'], qher: ['😬|*boğazımı temizliyorum* Bir şey soracağım'] },
    'Anaç': { ovgu: ['🫶|Ah canım benim, sen de çok tatlısın'], istek: ['🥰|Gel buraya, bir şey isteyeceğim senden'] },
    'Dominant': { istek: ['😈|Sormuyorum, söylüyorum'], azgin: ['😈|Sus ve dediğimi yap'], qher: ['👑|Cevap ver bana, hemen'] }
  };
  /* 🍒🍑 bedene göre notlar (stBody: Boob Size ≥ 90 / ≤ 75, Butt Size L–XL / XS–S): gen = sevişmeden (kendiliğinden / iltifatta), sx = pozisyon olaylarında */
  const ST_BODY = {
    boobBig: { gen: ['🍒|Göğüslerim çok sallanıyor yürüdükçe', '🍒|Sütyenim yine dar geldi bugün', '😮‍💨|Bu göğüsleri taşımak kolay değil, biliyor musun?', '👀|Gözlerin yine göğüslerime kaydı'],
      sx: ['🍒|Göğüslerim her vuruşta sallanıyor, tut onları', '😩|Göğüslerim yüzüne çarpıyor, hoşuna gidiyor mu?', '🍒|İki elin yetmiyor, değil mi?'] },
    boobSmall: { gen: ['🍒|Küçük ama çok hassaslar, biliyorsun', '😌|Bugün sütyen giymeme gerek bile yok', '🤭|Avucuna tam sığıyorlar'],
      sx: ['😩|Göğüs uçlarım çok hassas, dokununca titriyorum', '🍒|Ağzına tam sığıyorlar, değil mi?'] },
    buttBig: { gen: ['🍑|Kalçam bu eteğe zor sığıyor', '🍑|Yürürken arkamdan baktığını biliyorum', '😏|Oturduğum yerde bile kalçam dikkat çekiyor'],
      sx: ['🍑|Kalçam her darbede dalgalanıyor, izle', '😩|Kalçama tutun, bırakma', '🍑|Sana çarptıkça ses çıkarıyor, duyuyor musun?'] },
    buttSmall: { gen: ['🍑|Küçük ama sıkı, değil mi?', '🤭|Bu tayt bana tam oturdu'],
      sx: ['😩|Böyle daha derin hissediyorum', '🍑|Ellerin kalçamı tamamen sarıyor'] }
  };
  const stBody = ch => {
    const tv = g => { const t = ((ch || {}).traits || []).find(x => x.startsWith(g + ':')); return t ? t.replace(/^[^:]+:\s*/, '') : ''; };
    const b = +tv('Boob Size'), z = tv('Butt Size');
    return [b >= 90 && 'boobBig', b && b <= 75 && 'boobSmall', ['L', 'XL'].includes(z) && 'buttBig', ['XS', 'S'].includes(z) && 'buttSmall'].filter(Boolean);
  };
  /* 📍 mekâna gelince (placeNote): mekan id'si, yoksa grubu (g_ev / g_disari / g_gece / g_yol) */
  const ST_PLACE = {
    yatak: ['🛏️|Yatak çok yumuşak… gel yanıma', '😏|Burada ne yapacağımızı biliyorum'], banyo: ['🚿|Su sıcacık, sen de gir', '🛁|Köpükleri sana da sürerim'],
    mutfak: ['🍳|Aç mısın? Ben de… başka bir şeye', '🍓|Tezgâh çok soğuk, ama olsun'], salon: ['🛋️|Kanepeye gel, film açalım… izlemeyeceğiz ama'],
    sahil: ['🏖️|Kum her yerime girdi', '🌊|Dalgaların sesi beni gevşetiyor'], araba: ['🚗|Camlar buğulanacak birazdan', '😏|Arka koltuk daha geniş'],
    ofis: ['💼|Patron görmesin bizi', '🖇️|Masada kâğıtlar var, dikkat'], kilise: ['⛪|Burada fısıldamamız lazım…', '🙏|Günah çıkarmam gerekecek bunun için'],
    otel: ['🏨|Oda servisini sonra çağırırız', '🛎️|Rahatsız etmeyin kartını taktım'], sinema: ['🍿|Film umurumda değil aslında', '🎬|Karanlıkta kimse görmez'],
    bar: ['🍸|Bir içki ısmarlar mısın?', '🎶|Bu şarkıda dans etmeden olmaz'], spor: ['🏋️|Ter içindeyim, duşa mı girsek?'], kamp: ['🏕️|Çadır küçük, yakın uyumamız lazım'],
    g_ev: ['🏠|Evdeyiz, kimse rahatsız etmez', '🕯️|Işıkları biraz kısalım mı?'], g_disari: ['☕|Herkes bize bakıyor sanki', '😏|Dışarıda olmamız işi heyecanlandırıyor'],
    g_gece: ['🌙|Gece bizim, kimse bilmiyor', '✨|Işıklar ne güzel, değil mi?'], g_yol: ['🌿|Hava ne güzel, iyi ki geldik', '🍃|Burada kimse yok, sadece biz']
  };
  /* 🌍 memleketine göre (regKeyOf → World.REGIONS): sevişmeden, kendiliğinden ara sıra; dil, gelenek, yemek (kalıp yargı yok) */
  const ST_ORIGIN = {
    tr: ['🧿|Annem görse "nazar değmesin" derdi', '☕|Bir Türk kahvesi yapayım mı, falına bakarım', '🌙|Bizde "canım" deriz, sen de benim canımsın'],
    latin: ['💃|Bu şarkıda dans etmeden duramam', '🔥|Mi amor, bunu bizde böyle söyleriz', '🌶️|Bu geceye biraz baharat lazım'],
    akdeniz: ['🍋|Amore mio… kendi dilimde söylemek daha güzel', '🌊|Deniz kokusunu özledim bazen', '🍷|Bizde akşam yemeği saatlerce sürer'],
    fransiz: ['🥐|Mon chéri… Fransızca söyleyince daha güzel', '🍷|Şarapsız akşam olmaz bizde', '💋|Bizde selamlaşırken iki yanaktan öperiz'],
    slav: ['❄️|Bizde kış çok soğuk, o yüzden sarılmayı severiz', '🫖|Sana çay koyayım, bizim usulle', '💙|Moy dorogoy… sevgilim demek'],
    kuzey: ['🌲|Bizde saunadan sonra soğuk suya girilir, cesaretin var mı?', '🕯️|Mum ışığında oturmak bizde gelenek', '❄️|Uzun gecelere alışkınım'],
    anglo: ['☕|Bir çay demleyeyim mi? Sütlü tabii', '😏|Darling, bizde böyle söylenir', '🌧️|Yağmur bizde hiç dinmez, alışkınım'],
    asya: ['🍵|Sana bir çay seremonisi yapayım mı?', '🙈|Bizde böyle şeyler açıkça söylenmez ama…', '🌸|Kiraz çiçekleri açınca seni götürmek isterim'],
    arap: ['☕|Kakuleli kahve yapayım mı sana?', '🌙|Habibi… bunu sana söylemek istiyordum', '✨|Bizde misafir baş tacıdır']
  };
  // 🎭 kişilik havuzu varsa %50 ondan, yoksa genel havuzdan; "emoji|cümle" döner
  const stPick = (ch, k, base) => { const per = ((ch || {}).traits || []).map(t => (ST_PERS[t] || {})[k]).filter(x => x && x.length); return per.length && Math.random() < .5 ? pickOne(pickOne(per)) : pickOne(base); };
  const ST_ORDER = ['fin', 'und', 'preg', 'z', 'mode', 'first', 'fant', 'like', 'mem', 'mk', 'hair', 'batt', 'drunk', 'jeal', 'sus', 'milk', 'cyc', 'sleep', 'feel', 'body', 'ara'];
  /* 🗺️ Mekan akışı (renderChat placeOffer / idleHint / riskStep / dayPart):
   *   ask[neden]: onun mekan önerisi ({pl} = mekan adı küçük harfle, {ic} = simgesi); evet → mekan kartı (th.botAsk { t: 'istek', w: 'mekan', pl })
   *     tekdur: aynı mekanda çok olay · sonra: bitişten sonra (chain) · saat: gün dilimi değişti (day) · risk: açık mekanda gerilim doldu (safe)
   *   chain: PLACE_KEY → bitişten sonra önerilen mekanlar (places.js id) · per: kişiliğe göre sevdiği mekanlar
   *   day: [anahtar, başlangıç saati, sys notları, önerilen mekanlar] · say: {yer} ile mekana özel baloncuklar (PLACE_KEY; _ = genel)
   *   arrive: * ile / ⚡ ile mekan seçince onun ilk cümlesi · public: açık mekanlar (places.js id + kendi kart adları) */
  const PLACE_FLOW = {
    ask: {
      tekdur: ['Hep aynı yerdeyiz… biraz da {pl} devam edelim mi? {ic}', 'Burası bana dar gelmeye başladı. {pl} olsak? {ic}😏', 'Bir değişiklik yapalım mı? Mesela {pl} 😈{ic}', 'Aklıma bir fikir geldi… {pl} geçelim mi? {ic}'],
      sonra: ['Üstüm başım dağıldı 🙈 biraz {pl} geçelim mi? {ic}', 'Nefeslenelim… sonra {pl} ikinci tur? 😏{ic}', 'Hadi kalk, biraz {pl} takılalım mı? {ic}', 'Şimdi {pl} olmak isterdim… gelir misin? 🥰{ic}'],
      saat: ['Saate bak… bu saatte {pl} olmak güzel olmaz mı? {ic}', 'Hava değişti, biz de yer değiştirelim mi? {pl} mesela {ic}', 'Bu saatin yeri {pl}, ne dersin? 😏{ic}'],
      risk: ['Burada yakalanacağız! 😳 Hemen {pl} geçelim mi? {ic}', 'Biri gördü galiba… {pl} kaçalım mı? 🙈{ic}', 'Kalbim duracak 😅 {pl} gidelim, orada rahat ederiz {ic}']
    },
    chain: { _: ['banyo', 'yatak', 'mutfak', 'balkon'], dus: ['yatak', 'salon'], yatak: ['banyo', 'mutfak', 'balkon'], koltuk: ['yatak', 'banyo'], mutfak: ['yatak', 'banyo'],
      balkon: ['yatak', 'banyo'], somine: ['yatak', 'banyo'], araba: ['senin-evin', 'onun-evi', 'otel'], sahil: ['otel', 'yazlik'], bar: ['otel', 'araba', 'senin-evin'],
      sinema: ['araba', 'senin-evin'], ofis: ['araba', 'otel'], kafe: ['araba', 'onun-evi'], kabin: ['araba', 'senin-evin'], parti: ['araba', 'senin-evin'], kamp: ['araba'],
      vapur: ['sahil', 'otel'], perili: ['araba', 'senin-evin'], labirent: ['araba'], kostum: ['otel', 'araba'], mezarlik: ['senin-evin', 'otel'],
      kilise: ['kiler', 'cati-kati', 'araba'], tuvalet: ['banyo', 'yatak'], spor: ['banyo', 'araba', 'senin-evin'], doga: ['araba', 'senin-evin', 'onun-evi'], masaj: ['banyo', 'otel', 'araba'], klinik: ['araba', 'onun-evi', 'otel'] },
    per: { 'Utangaç': ['yatak', 'banyo', 'onun-evi', 'senin-evin'], 'Romantik': ['somine', 'teras', 'sahil', 'dag-evi', 'cati'], 'Neşeli': ['lunapark', 'dans', 'ev-partisi', 'piknik'],
      'Komik': ['lunapark', 'mutfak', 'piknik'], 'Flörtöz': ['bar', 'dans', 'sahil', 'araba'], 'Asi': ['cati', 'araba', 'mezarlik-araba', 'sinema'], 'Kibirli': ['otel', 'restoran', 'teras'],
      'Şımarık': ['alisveris', 'otel', 'restoran'], 'Özgüvenli': ['bar', 'ofis', 'sahil'], 'Duygusal': ['yagmur', 'somine', 'balkon'], 'Gizemli': ['perili-ev', 'gece-yuruyusu', 'cati', 'kiler'],
      'Çocuksu': ['lunapark', 'park', 'piknik'], 'Güvensiz': ['yatak', 'onun-evi'], 'Manipülatif': ['ofis', 'otel', 'araba'], 'Anaç': ['mutfak', 'onun-evi', 'banyo', 'yatak'] },
    day: [
      ['gece', 21, ['🌙 Hava karardı; gece başladı.', '🌙 Sokak lambaları yandı, dışarısı sessizleşti.', '🌙 Gece çöktü; pencereden ay görünüyor.'], ['yatak', 'bar', 'dans', 'cati', 'gece-yuruyusu', 'otel', 'somine']],
      ['sabah', 6, ['🌅 Sabah oldu; perdelerden ışık sızıyor.', '🌅 Kuşlar ötmeye başladı, gün ağarıyor.', '🌅 Gün doğdu; kahve kokusu geliyor bir yerlerden.'], ['kahvalti', 'mutfak', 'park', 'kafe', 'balkon', 'banyo']],
      ['ogle', 11, ['☀️ Öğle oldu; güneş tepede.', '☀️ Gün ortası; dışarısı kalabalıklaştı.'], ['kafe', 'restoran', 'sahil', 'park', 'alisveris', 'piknik']],
      ['aksam', 17, ['🌆 Akşam çöküyor; gökyüzü turuncuya döndü.', '🌆 Işıklar yanmaya başladı, akşam oldu.'], ['restoran', 'teras', 'sinema', 'balkon', 'somine', 'bar']]
    ],
    say: {
      _: ['Bak, {yer} bunu yapacağımız aklıma gelmezdi 😏', '{yer} seninle olmak… tam istediğim şey 🥵', 'Şu an {yer} olduğumuzu unuttum bile 😩'],
      yatak: ['Çarşaflar dağıldı bile 😩', 'Yastığa yüzümü gömüyorum, sesim duyulmasın 🙈', 'Bu yatak gıcırdıyor, duyuyor musun? 😏'],
      dus: ['Su sıcacık, tenimden süzülüyor… 🚿', 'Fayanslar soğuk, sen sıcaksın ahh 😩', 'Buhardan aynayı göremiyorum 🥵'],
      mutfak: ['Tezgâh soğuk ama umurumda değil 😈', 'Ocak kapalı ama burası yine de yanıyor 🔥', 'Bir şey devrilecek, dikkat! 😅'],
      koltuk: ['Koltuk minderleri yere düştü 🙈', 'Televizyon hâlâ açık, kimin umurunda 😏', 'Bu koltuk artık bizim koltuğumuz 😈'],
      somine: ['Ateşin sıcağı sırtımda… 🔥', 'Alevlerin ışığında çok güzelsin 🥰', 'Halı tenimi gıdıklıyor 😩'],
      balkon: ['Komşular görecek diye ödüm kopuyor 🙈', 'Rüzgâr tenime çarpıyor ahh 🌬️', 'Şehrin ışıkları altında… 🌃'],
      sahil: ['Kum her yerime giriyor 😅', 'Dalgaların sesi inlememi bastırıyor 🌊', 'Biri sahilde yürüyor mu, bak! 😳'],
      sinema: ['Şşş… arka sırada biri var 🙈', 'Filmin sesi açık, iyi ki 😏', 'Perdenin ışığı yüzüne vuruyor 🎬'],
      bar: ['Barmen bize bakıyor sanki 😳', 'Müzik o kadar yüksek ki kimse duymaz 😈', 'Tuvalet kapısının kilidi sağlam mı? 😅'],
      parti: ['Kapının arkasında kahkahalar var 🙈', 'Biri kapıyı çalarsa sus, tamam mı? 🤫', 'Parti dışarıda, asıl parti burada 😈'],
      araba: ['Camlar buğulandı bile 😏', 'Vites kolu bacağıma batıyor 😅', 'Biri geçerse arabayı sallanırken görecek 🙈'],
      kamp: ['Çadırın bezi her şeyi gösteriyor mu acaba? 🙈', 'Ateşin çıtırtısı… ve biz 🔥', 'Tulumun içi çok dar ahh 😩'],
      vapur: ['Martılar bile bakıyor 😅', 'Dalgalar bizi sallıyor zaten 🌊', 'Kaptan buraya gelmesin 🙈'],
      ofis: ['Masadaki dosyalar yere döküldü 🙈', 'Toplantı odasının camı buzlu mu? 😳', 'Mesai bitti ama biz bitmedik 😈'],
      kafe: ['Garson bu tarafa geliyor! 😳', 'Masa örtüsü uzun, kimse görmez 😏', 'Kahvem soğudu, umurumda değil ☕'],
      kabin: ['Perde tam kapanmıyor 🙈', 'Görevli "her şey yolunda mı?" diye sorarsa sen cevap ver 😅', 'Aynada kendimizi görüyoruz… 😈'],
      perili: ['Bir şey gıcırdadı! 😱', 'Hayaletler izliyorsa da izlesin 😈', 'Burası buz gibi, ısıt beni 🥶'],
      labirent: ['Mısırların arasında kimse bulamaz bizi 🌽', 'Ayak sesleri! Sus 🤫', 'Çıkışı unuttum bile 😏'],
      kostum: ['Kostümüm yırtılacak 🙈', 'Maskeyi çıkarma, böyle daha heyecanlı 🎭', 'Kim olduğumuzu kimse bilmiyor 😈'],
      mezarlik: ['Burası çok ürkütücü… ama çok da heyecanlı 😱', 'Camlar buğulandı, dışarısı karanlık 🌙', 'Bir ışık mı yandı? 😳'],
      kilise: ['Kubbe her sesi geri yolluyor, sessiz ol 🤫', 'Mumların ışığında… burası kutsal 😳', 'Sıralar gıcırdıyor, biri duyacak 🕯️'],
      tuvalet: ['Kapı kilitli mi?! 😳', 'Burası çok dar ahh 😩', 'Lavaboya tutunuyorum, aynada bize bak 😈'],
      spor: ['Terden kayıyorum, sıkı tut 🥵', 'Aynada ikimizi görüyorum 😏', 'Bir set daha… ahh 🏋️'],
      doga: ['Çimenler tenimi gıdıklıyor 🌿', 'Biri yoldan geçiyor, sus! 🤫', 'Açık havada… kuşlar bile utandı 🙈'],
      masaj: ['Yağdan kayıyorum, sıkı tut 🫗', 'Masa gıcırdıyor, resepsiyon duyacak 🙈', 'Mumlar söndü mü? Umurumda değil 😈'],
      klinik: ['Sedyenin kâğıdı yırtılıyor 🙈', 'Koridorda hemşire var, sessiz ol 🤫', 'Nabzın tavan yaptı, sakın durma 😏🩺']
    },
    arrive: ['Hmm, {yer}… tam istediğim yer 😏', '{yer} olmak güzel fikir 😈', 'Tamam, {yer}… şimdi ne yapacağız bakalım? 😏', 'Elini tut, {yer} sana yakın durmak istiyorum 🥰', 'Oh, {yer}! Sevdim burayı 😍'],
    public: ['kafe', 'restoran', 'park', 'sahil', 'sinema', 'alisveris', 'sergi', 'kitapci', 'kampus', 'is', 'ofis', 'lunapark', 'yagmur', 'bar', 'konser', 'dans', 'cati',
      'gece-yuruyusu', 'kostum-partisi', 'mezarlik-araba', 'araba', 'vapur', 'piknik', 'misir-labirenti', 'kamp', 'ev-partisi', 'balkon', 'teras', 'tatil', 'Asansörde', 'Havuz başında', 'Saunada', 'kilise', 'spor', 'bahce'],
    safe: ['yatak', 'otel', 'senin-evin', 'onun-evi', 'banyo', 'araba'],
    // 👀 gerilim: eşik → [sys notu, onun cümlesi]; 100'de yakalanırsınız, gerilim sıfırlanır ve kaçmayı önerir
    risk: [[40, ['👀 Uzaktan biri bakıyor gibi…', '👀 Bir an bir gölge geçti…', '👀 Yakınlarda bir ses duyuldu…'], ['Biri mi baktı? 😳', 'Dur… bir ses duydum 🙈']],
      [70, ['👣 Ayak sesleri yaklaşıyor!', '👣 Biri bu tarafa geliyor!', '👣 Bir kapı açıldı, sesler yakın!'], ['Şşş! Biri geliyor 😱', 'Sessiz ol, çok yakın! 🤫']],
      [100, ['🚨 Yakalandınız! Biri sizi gördü, utanarak üstünüzü topluyorsunuz.', '🚨 Bir el feneri yüzünüze tutuldu: "Ne yapıyorsunuz orada?!"', '🚨 Biri öksürdü; sizi gördü ve gülerek uzaklaştı.'], ['Aman tanrım 😳😳 Gördü bizi!', 'Yerin dibine girdim 🙈', 'Hahaha kaç kaç! 😂🏃‍♀️']]],
    /* 🦄 fanteziye göre (fantKey → [sevdiği mekanlar, öneri cümleleri {pl}/{ic}, mekan baloncukları {yer}]): fantezi sürerken önerilerde bu mekanlar
     * ve cümleler öne çıkar; fantezi başlayınca uymayan bir yerdeyseniz %40 oraya geçmeyi önerir (neden: fant) */
    fx: {
      fxkedi: [['yatak', 'salon', 'somine', 'balkon'], ['Miyav~ {pl} kıvrılalım mı? 🐱{ic}', 'Patilerim üşüdü… {pl} sokulsak? 😺{ic}'], ['*kuyruğunu bacağına dolar* miyav 🐱', 'Burası tam kedi yuvası… mrrr 😺']],
      fxinek: [['bahce', 'piknik', 'mutfak', 'kahvalti'], ['Mööö~ {pl} gidelim mi? Çayır gibi 🐄{ic}', 'Sütüm doldu… {pl} sağar mısın beni? 🥛{ic}'], ['Çan sesim {yer} yankılanıyor 🔔🐄', 'Mööö… burada sağılmak başka güzel 🥛']],
      fxtavsan: [['bahce', 'park', 'yatak', 'piknik'], ['Zıp zıp! {pl} koşalım mı? 🐰{ic}', 'Havuç arıyorum… {pl} var mı acaba? 🥕{ic}'], ['Kulaklarım titriyor 🐰', 'Zıp zıp… durmak yok! 🥕']],
      fxtilki: [['gece-yuruyusu', 'bahce', 'dag-evi', 'kamp'], ['Kurnaz bir fikrim var… {pl} kaçalım mı? 🦊{ic}', 'Tilkiler geceyi sever, {pl} gidelim mi? 🦊{ic}'], ['*kuyruğuyla yüzünü okşar* 🦊', 'Kimse bizi bulamaz, kurnazım ben 🦊']],
      fxkopek: [['park', 'bahce', 'salon', 'piknik'], ['Hav! {pl} gezmeye çıkalım mı? 🐶{ic}', 'Tasmamı tak, {pl} götür beni 🦴{ic}'], ['*kuyruğunu sallar* hav hav 🐶', 'Aferin dediğini duymak istiyorum 🐶']],
      fxunikorn: [['bahce', 'dag-evi', 'teras', 'park'], ['Gökkuşağı {pl} daha parlak… gidelim mi? 🦄{ic}', 'Sihrim {pl} daha güçlü, gel 🦄{ic}'], ['Boynuzum parlıyor ✨🦄', 'Her yer ışıl ışıl oldu 🌈']],
      fxkurt: [['kamp', 'gece-yuruyusu', 'dag-evi', 'park'], ['Ay doğdu… {pl} avlanalım mı? 🐺{ic}', 'Sürü beni çağırıyor, {pl} gel 🐺{ic}'], ['Auuuu~ 🐺🌕', '*boynunu ısırıp işaretler* Benimsin 🐺']],
      fxseytan: [['perili-ev', 'mezarlik-araba', 'kiler', 'cati'], ['Karanlık bir yer lazım… {pl} anlaşma yapalım mı? 😈{ic}', 'Bedelini {pl} ödeyeceksin, gel 😈{ic}'], ['Kuyruğum bileğine dolandı 😈', 'Her damlan bana ait 🔥😈']],
      fxkoyun: [['bahce', 'piknik', 'yatak', 'somine'], ['Mee~ {pl} sokulalım mı? 🐑{ic}', 'Yünüm ıslandı… {pl} kurutur musun? 🐑{ic}'], ['Meee… utanıyorum 🐑', 'Yünüm kabardı 🐑']],
      fxbag: [['yatak', 'kiler', 'cati-kati', 'otel'], ['İpleri {pl} hazırladım… beni oraya bağlar mısın? ⛓️{ic}', 'Beni {pl} daha sıkı bağla 😈{ic}'], ['İpler bileklerimi sıkıyor ahh ⛓️', 'Kıpırdayamıyorum… devam 🥵']],
      fxgizli: [['araba', 'otel', 'misafir', 'garaj'], ['Kocam her an gelebilir… {pl} saklanalım mı? 🤫{ic}', 'Burası tehlikeli, {pl} kimse bulmaz 🐍{ic}'], ['Telefonum titredi, bakma! 🤫', 'Kimse bilmeyecek değil mi? 🙈']],
      fxtoy: [['yatak', 'banyo', 'salon'], ['Oyuncak çantamı {pl} açalım mı? 😈{ic}', 'Titreşimi {pl} daha iyi duyarım 🥵{ic}'], ['Titreşim sonuna kadar ahh 📳', 'Bir oyuncak daha çıkardım 😈']],
      fxkarin: [['yatak', 'otel'], ['{pl} uzanayım mı, karnımı görebilesin diye? 😳{ic}', 'Biraz {pl} yatalım mı? Her şeyi hisset 🥵{ic}'], ['Karnımda görüyorum seni 😳', 'Bu kadar derin… ahh 🥵']],
      fxdolum: [['yatak', 'banyo', 'otel'], ['Ortalık batacak 🙈 {pl} geçelim mi?{ic}', 'Doldur beni ama {pl} 😈{ic}'], ['Taşıyor… her yer ıslandı 🙈', 'Daha alabilirim 🥵']],
      fxrpklinik: [['muayene-odasi', 'calisma', 'ofis', 'yatak', 'misafir'], ['Muayene {pl} devam etsin mi? 🩺{ic}', 'Hastam, seni {pl} daha rahat muayene ederim 🩺{ic}'], ['Nefes al… derin 🩺', 'Doktorun dediklerini yap 😏🩺']],
      fxrpprof: [['kampus', 'kitapci', 'calisma', 'ofis'], ['Ders bitti ama ödevin var… {pl} gel 📚{ic}', 'Özel ders {pl} olsun mu? 🎓{ic}'], ['Not veriyorum… şimdilik 100 😏📚', 'Ödevini çok güzel yapıyorsun 🎓']],
      fxrpofis: [['ofis', 'calisma', 'is', 'otel'], ['Mesai bitti… {pl} ek mesai? 💼{ic}', 'Toplantıyı {pl} yapalım 😏{ic}'], ['Dosyalar dağıldı 🙈💼', 'Bu ayın primi garanti 😈']],
      fxrpsorgu: [['araba', 'garaj', 'kiler'], ['Seni {pl} sorguya çekeceğim 🚔{ic}', 'Kelepçeli {pl} gidiyoruz, itiraz yok 👮‍♀️{ic}'], ['Kelepçeler sıkı mı? 🚔', 'Konuş bakalım… 😈']],
      fxrpkapi: [['kapi', 'salon', 'mutfak', 'senin-evin'], ['Komşu olarak… {pl} bir kahve içelim mi? 🏠{ic}', 'Şekerim bitti, {pl} gelsem? 😏{ic}'], ['Duvarlar ince, sessiz ol 🤫', 'Komşuluk böyle olur 😏']],
      fxrpev: [['mutfak', 'salon', 'yatak', 'banyo'], ['Efendim, {pl} temizlik yapayım mı? 🧹{ic}', '{pl} de hizmet bekliyor musunuz? 😏{ic}'], ['Önlüğüm kaydı 🙈', 'Her şey pırıl pırıl olsun 🧹']],
      fxrpmasaj: [['masaj-salonu', 'yatak', 'banyo', 'otel', 'somine'], ['Masaj hazır… {pl} uzanır mısın? 💆‍♀️{ic}', 'Yağları {pl} ısıttım 🌸{ic}'], ['Yağ tenine süzülüyor 💆‍♀️', 'Gevşe… her yerin 😏']],
      fxrpavukat: [['ofis', 'calisma', 'restoran'], ['Davayı {pl} konuşalım ⚖️{ic}', 'Ücretimi {pl} ödersin ⚖️😏{ic}'], ['İtiraz yok, kabul ⚖️', 'Bu delil çok sert 😏']],
      fxrppsikolog: [['calisma', 'salon', 'ofis'], ['Seansın devamı {pl} olsun mu? 🛋️{ic}', '{pl} daha açık konuşursun 🧠{ic}'], ['Bu sana ne hissettiriyor? 🧠', 'Bırak kendini… 🛋️']],
      fxrpgardiyan: [['kiler', 'garaj', 'cati-kati'], ['Mahkum, hücren {pl} hazır ⛓️{ic}', 'Sayım {pl} yapılacak, yürü 🔦{ic}'], ['Gardiyanın sözü kanun ⛓️', 'Kaçış yok 😈']],
      fxrppizza: [['kapi', 'salon', 'mutfak'], ['Bahşişi {pl} mi vereceksin? 🍕{ic}', 'Pizza soğumadan {pl} geçelim 🍕{ic}'], ['Pizza soğuyor, umurumda değil 🍕', 'Ekstra malzeme istedin galiba 😈']],
      fxrpressam: [['calisma', 'cati-kati', 'bahce', 'sergi'], ['Işık {pl} daha güzel, poz verir misin? 🎨{ic}', 'Tuvalim {pl} bekliyor 🖌️{ic}'], ['Boyalar tenimize bulaştı 🎨', 'Kıpırdama, çiziyorum 🖌️']],
      fxrpdans: [['dans', 'salon', 'ev-partisi'], ['Bir dans daha… {pl} mı? 💃{ic}', 'Ritmi {pl} yakalarız 🎶{ic}'], ['Kalçalarım ritimde 💃', 'Bir, iki… ahh 🎶']],
      fxrpfizyo: [['yatak', 'misafir', 'calisma'], ['Esneme hareketleri {pl} devam etsin 🧘‍♀️{ic}', 'Tedaviye {pl} devam edelim mi? 💪{ic}'], ['Biraz daha esne… 🧘‍♀️', 'Kasların gevşedi 😏']],
      fxrptaksi: [['araba', 'garaj', 'mezarlik-araba'], ['Taksimetre işliyor… {pl} sürelim mi? 🚕{ic}', 'Ücreti {pl} ödersin 😏{ic}'], ['Taksimetre hâlâ dönüyor 🚕', 'Arka koltuk bizim 😈']],
      fxrpmelek: [['teras', 'cati', 'dag-evi', 'bahce'], ['Gökyüzüne yakın olalım… {pl} gidelim mi? 😇{ic}', 'Kanatlarım {pl} açılır 🕊️{ic}'], ['Kanatlarım titriyor 😇', 'Günah mı bu? Bilmiyorum 🕊️']],
      fxrpkaptan: [['vapur', 'sahil', 'yazlik'], ['Tayfam, rotamız {pl} ⚓{ic}', 'Güverteye… yani {pl} geç 🚢{ic}'], ['Dalgalar sallıyor ⚓', 'Kaptanın emri 😈']],
      fxrpkral: [['otel', 'restoran', 'somine', 'dag-evi'], ['Sarayım {pl}, beni oraya götür 👑{ic}', 'Kraliçen {pl} olmak istiyor 👑{ic}'], ['Diz çök 👑', 'Tebaam iyi hizmet ediyor 😏']],
      fxrprobot: [['calisma', 'ofis', 'garaj'], ['Protokol: {pl} geçiş onaylansın mı? 🤖{ic}', 'Şarjım {pl} dolar 🔋{ic}'], ['Sistem aşırı ısınıyor 🤖', 'Hata: zevk %100 🔋']],
      fxrpelf: [['bahce', 'dag-evi', 'kamp', 'park'], ['Orman gibi… {pl} gidelim mi? 🧝‍♀️{ic}', 'Elf büyüsü {pl} güçlenir 🌿{ic}'], ['Kulaklarım çok hassas 🧝‍♀️', 'Doğa bizi izliyor 🌿']],
      fxrptrainer: [['spor', 'banyo', 'park'], ['Isınma bitti… {pl} devam edelim mi? 🏋️{ic}', 'Bugünkü antrenman {pl}, itiraz yok 📣{ic}'], ['Bir set daha! 🏋️', 'Nefesini tut… şimdi bırak 📣']],
      fxrpbarmen: [['bar', 'dans', 'araba'], ['Kepenk iniyor… {pl} devam edelim mi? 🍸{ic}', 'Son kokteyl {pl}, benden 😏{ic}'], ['Shaker\'ı salladığım gibi 🍸', 'Hesap sonra 😈']],
      fxrphostes: [['otel', 'vapur', 'restoran'], ['Uçuş bitti… {pl} devam edelim mi? ✈️{ic}', 'Kemerlerinizi çözün, {pl} geçiyoruz ✈️{ic}'], ['Türbülans ahh ✈️', 'Başka bir isteğiniz? 😏']],
      fxrprahibe: [['kilise', 'kiler', 'cati-kati', 'bahce', 'banyo'], ['Günah çıkarmayı {pl} yapalım 🙏{ic}', '{pl} kimse duymaz dualarımı 🙏{ic}'], ['Affet beni… 🙏', 'Tespihim düştü 🙈']],
      fxrpbasrahibe: [['kilise', 'calisma', 'kiler'], ['Bahçıvan, seni {pl} bekliyorum. Gecikme ⛪{ic}', 'Kurallar {pl} da geçerli 🗝️{ic}'], ['Cetvelim nerede? 📏', 'Bu manastırda kural benim ⛪']],
      fxayna: [['giyinme', 'banyo', 'otel'], ['Ayna {pl} daha büyük, gidelim mi? 🪞{ic}', 'Kendimizi {pl} izleyelim 😈{ic}'], ['Aynada kendimi görüyorum 🪞', 'Bak bize… 😈']],
      fxlac: [['yatak', 'salon', 'kahvalti', 'somine'], ['Göğüslerim doldu… {pl} rahat emersin 🍼{ic}', 'Gel, {pl} kucağıma uzan 🤱{ic}'], ['Sütüm akıyor 🍼', 'Yavaşça em… 🤱']],
      fxrpyelan: [['kafe', 'restoran', 'bar'], ['Biraz {pl} sorgulayayım mı seni? 🎲{ic}', 'Zarları {pl} atalım 🎲{ic}'], ['Zar benden yana 🎲', 'Sırlarını öğreneceğim 💙']],
      fxrpclorinde: [['restoran', 'park', 'otel'], ['Düello {pl} sürsün mü? ⚔️{ic}', 'Kılıcımı {pl} bırakırım 💜{ic}'], ['Savunman zayıf ⚔️', 'Teslim ol 💜']],
      fxrpmavuika: [['sahil', 'kamp', 'konser'], ['Ateş gibi… {pl} yanalım mı? 🔥{ic}', 'Motorumla {pl} gidelim 🏍️{ic}'], ['Alevler yükseliyor 🔥', 'Gecenin kraliçesi benim 🔥']],
      fxrpxianyun: [['dag-evi', 'teras', 'cati'], ['Bulutlara yakın olalım, {pl} gidelim mi? ☁️{ic}', 'Mekanizmalarımı {pl} göstereyim 🕊️{ic}'], ['Bulutların üstündeyiz ☁️', 'Ölümlüler ne kadar tatlı 🕊️']],
      fxrpgazino: [['bar', 'otel', 'dans'], ['Jackpot {pl} çıkar, gelir misin? 🎰{ic}', 'Masa kapandı… {pl} özel oyun? 🐰{ic}'], ['Kartlar dağıldı 🃏', 'Kulaklarım titriyor 🐰🎰']],
      fxrpvampir: [['mezarlik-araba', 'perili-ev', 'kiler', 'cati'], ['Kan kokusu… {pl} gidelim mi? 🧛‍♀️{ic}', 'Gece {pl} daha karanlık 🦇{ic}'], ['Boynun çok davetkâr 🧛‍♀️', 'Dişlerim… 🦇']],
      fxrpcadi: [['kiler', 'perili-ev', 'mutfak'], ['İksirim {pl} kaynıyor, gel 🧙‍♀️{ic}', 'Büyüyü {pl} yapalım 🔮{ic}'], ['Kazan fokurduyor 🧙‍♀️', 'Büyülendin 🔮']],
      fxrpfalci: [['salon', 'kafe', 'cati-kati'], ['Kartlar {pl} doğru söyler 🔮{ic}', 'Falına {pl} bakayım mı? 🃏{ic}'], ['Kartlarda tutku görüyorum 🔮', 'Kaderin bende 🃏']],
      fxrpperili: [['perili-ev', 'cati-kati', 'kiler'], ['Bir ses geldi… {pl} bakalım mı? 👻{ic}', '{pl} saklanalım mı? 🏚️{ic}'], ['Kapı gıcırdadı 😱', 'Bir şey dokundu! 👻']],
      fxrpmaske: [['kostum-partisi', 'dans', 'otel'], ['Maskeler takılı… {pl} kaçalım mı? 🎭{ic}', 'Kim olduğumu {pl} de bilmeyeceksin 🎭{ic}'], ['Maskemi çıkarma 🎭', 'Kim olduğumu bilmiyorsun 😈']],
      fxrpkarakedi: [['cati', 'gece-yuruyusu', 'balkon'], ['Gece {pl} dolaşalım mı? 🐈‍⬛{ic}', 'Uğursuzluğu {pl} getireyim 😼{ic}'], ['Mrrr… 🐈‍⬛', 'Gözlerim karanlıkta parlıyor 😼']],
      fxrpmumya: [['kiler', 'perili-ev'], ['Sargılarımı {pl} çözer misin? 🧟‍♀️{ic}', 'Bin yıl bekledim, {pl} gel 🏺{ic}'], ['Sargılar gevşiyor 🧟‍♀️', 'Bin yıl bekledim 🏺']],
      fxrpsuccubus: [['yatak', 'otel', 'perili-ev'], ['Rüyana {pl} gireceğim 😈{ic}', 'Enerjini {pl} emeyim mi? 💋{ic}'], ['Enerjin çok tatlı 😈', 'Daha ver… 💋']],
      fxrphayalet: [['perili-ev', 'cati-kati', 'mezarlik-araba'], ['Beni {pl} görebilirsin 👻{ic}', 'Duvarlardan geçip {pl} gelirim 👻{ic}'], ['Soğuk bir rüzgâr… 👻', 'Hissediyor musun beni? 👻']],
      fxrpperi: [['bahce', 'park', 'piknik'], ['Çiçekler {pl} açtı, gel 🧚‍♀️{ic}', 'Peri tozumu {pl} serpeyim ✨{ic}'], ['Kanatlarım parıldıyor 🧚‍♀️', 'Peri tozu her yerde ✨']],
      fxrpdenizkizi: [['sahil', 'banyo', 'vapur', 'tatil'], ['Suya ihtiyacım var… {pl} gidelim 🧜‍♀️{ic}', 'Pullarım kurudu, {pl} ıslat beni 🌊{ic}'], ['Pullarım parlıyor 🧜‍♀️', 'Dalga gibi… 🌊']],
      fxrpslime: [['banyo', 'yatak'], ['{pl} yayılayım mı? 🫠{ic}', 'Biraz {pl} kayalım mı? 💧{ic}'], ['Her yerine yapışıyorum 🫠', 'Kaygan kaygan 💧']],
      fxrplimon: [['mutfak', 'kafe', 'sahil'], ['Ekşi bir fikir: {pl} gidelim mi? 🍋{ic}', '{pl} limonata içelim 🍋{ic}'], ['Ekşi ama tatlı 🍋', 'Tenim limon kokuyor 🍋']],
      fxrpcilek: [['bahce', 'piknik', 'mutfak'], ['Çilek tarlası gibi… {pl} gidelim mi? 🍓{ic}', 'Beni {pl} ye 🍓{ic}'], ['Tatlı mıyım? 🍓', 'Kıpkırmızı oldum 🍓']],
      fxrpportakal: [['sahil', 'kahvalti', 'bahce'], ['Güneşli bir yer… {pl} gidelim mi? 🍊{ic}', 'Beni {pl} sık 🍊{ic}'], ['Sulu sulu 🍊', 'Güneş gibi parlıyorum 🍊']],
      fxrpsarap: [['kiler', 'restoran', 'somine'], ['Mahzen gibi… {pl} gidelim mi? 🍷{ic}', '{pl} yıllanalım 🍷{ic}'], ['Başın döndü mü? 🍷', 'Dudaklarım şarap tadında 🍷']],
      fxrpvodka: [['bar', 'dans', 'ev-partisi'], ['Buz gibi bir gece: {pl}? 🍸{ic}', '{pl} shot atalım 🥃{ic}'], ['Buz gibi ama yakıyor 🍸', 'Bir shot daha 🥃']],
      fxrpbal: [['mutfak', 'kahvalti', 'bahce'], ['Bal gibi… {pl} gidelim mi? 🍯{ic}', '{pl} yapış bana 🍯{ic}'], ['Yapış yapış 🍯', 'Tatlı mı tatlı 🍯']],
      fxrptekila: [['bar', 'sahil', 'dans'], ['Tuz, limon ve {pl}! 🥃{ic}', 'Fiesta {pl} olsun 🌵{ic}'], ['Salud! 🥃', 'Ateş gibi yakıyorum 🌵']],
      fxrpsampanya: [['otel', 'teras', 'restoran'], ['Kutlama {pl} olsun mu? 🥂{ic}', 'Mantarı {pl} patlatalım 🍾{ic}'], ['Köpük köpük 🍾', 'Şerefe bize 🥂']],
      fxrpsut: [['kahvalti', 'mutfak', 'yatak'], ['Sabah sütü {pl}? 🥛{ic}', 'Beni {pl} iç 🥛{ic}'], ['Bembeyaz 🥛', 'Taze taze 🥛']]
    },
    quiet: /(^|\s)(şş+|şşt|sss+|ssst|sessiz ol\S*|sessizce|sesini kes|kimse duymasın|kimse duymasin|yavaş konuş|yavas konus|sesli olma|bağırma|bagirma|inleme|shh+|be quiet|keep quiet)(?=\s|$|[.!?,…])/
  };
  // aynı listeyi paylaşan fanteziler (doktor ↔ klinik, hocalar, ofis rolleri)
  const PLACE_FX_ALIAS = { fxrpmuayene: 'fxrpklinik', fxrpkampus: 'fxrpprof', fxrpfakulte: 'fxrpprof', fxrpplaza: 'fxrpofis' };
  const placeFx = k => { const a = k && PLACE_FLOW.fx[PLACE_FX_ALIAS[k] || k]; return a ? { pl: a[0], ask: a[1], say: a[2] } : null; };
  /* 🌍 memlekete göre istek cümleleri (Memleket özelliği → World.REGIONS anahtarı): istek → [soru, kendisi yapınca]; ev: içki isteğinde o memleketin içkileri.
   * wantNow %60 bunu kullanır (fantezi cümlesi yoksa) */
  const WANT_REG = {
    tr: { ev: ['Red Wine'], icki: ['Bir çay demleyeyim derdim ama… bu akşam şarap içelim mi? 🍷😏', 'Annem duymasın, bir kadeh koyuyorum ikimize 🍷🤫'],
      soyun: ['Kaloriferler fazla yandı galiba… şunu çıkarsam ayıp olur mu? 🙈', 'Komşular görmesin, perdeyi çek; ben soyunuyorum 😏'],
      mekan: ['Burada herkes bizi izliyor gibi… {pl} geçelim mi? {ic}', 'Kalk hadi, {pl} oturalım; çayı da oraya getiririm {ic}'],
      opus: ['Mahalle uyudu… bir öpücük çalabilir miyim? 😘', 'Kimse yokken… *yanağından başlayıp dudağına öper* 💋'] },
    latin: { ev: ['Tequila Shot', 'Body Shot'], icki: ['Papi, tekila shot yapalım mı? Tuz, limon, sen 🍋😈', '¡Salud! Shotları ben dolduruyorum, kaçış yok 🥃🔥'],
      soyun: ['Hace calor… bu elbise fazla, çıkarayım mı? 💃', 'Müzik açık, kalçalarım kıpır kıpır… izle, soyunuyorum 💃🔥'],
      mekan: ['Burası çok sakin, papi… {pl} gidelim mi? {ic}', 'Vamos! {pl} devam ediyoruz, dans etmeden olmaz {ic}💃'],
      opus: ['Ven aquí… bir öpücük, más? 😘', '*boynuna sarılır* Bésame mucho 💋'] },
    akdeniz: { ev: ['Red Wine'], icki: ['Amore, güzel bir kırmızı şarap açalım mı? 🍷', 'Mamma mia, bu akşam şarapsız olmaz; kadehini doldurdum 🍷'],
      soyun: ['Güneş gibi yanıyorum… üstümü çıkarsam? ☀️😏', 'Sıcak bir Akdeniz gecesi… elbisem fazla, çıkarıyorum 😈'],
      mekan: ['Amore, {pl} olsak? Biraz romantizm lazım {ic}', 'Andiamo! {pl} geçiyoruz {ic}😏'],
      opus: ['Bir öpücük ver, amore… ya da iki 😘', '*iki yanağından, sonra dudağından öper* Ciao bello 💋'] },
    fransiz: { ev: ['Champagne', 'Red Wine'], icki: ['Mon chéri, bir şişe şampanya açalım mı? 🥂', 'Champagne! Fransız usulü, hayır demek yok 🥂😏'],
      soyun: ['Oh là là, bu dantelin altında ne var merak ediyor musun? 😏', "Yavaşça çıkarıyorum… Paris'te böyle yapılır 🇫🇷😈"],
      mekan: ['Mon amour, {pl} geçelim mi? Daha… intime {ic}', 'Viens! {pl} bekliyorum seni, chéri {ic}'],
      opus: ['Bir French kiss ister misin, mon chéri? 😘', 'Konuşma… *derin bir Fransız öpücüğü* 💋'] },
    slav: { ev: ['Tequila Shot', 'Mouth Shot'], icki: ['Vodka yok mu? O zaman sert bir shot içelim mi? 🥃', 'Na zdorovie! İçmeden ısınamayız, shotun hazır 🥃'],
      soyun: ['Dışarısı buz gibi ama ben yanıyorum… çıkarayım mı? 🔥', 'Soğuk görünürüm, ama izle… 😏 *ağır ağır soyunur*'],
      mekan: ['Burası soğuk… {pl} ısınalım mı? {ic}', 'Kalk. {pl} gidiyoruz, itiraz yok {ic}'],
      opus: ['Seni öpersem kaçar mısın? 😏', '*birden yakandan tutup öper* Konuşma artık 💋'] },
    kuzey: { ev: ['Champagne'], icki: ['Sakin bir akşam… birer kadeh şampanya içelim mi? 🥂', 'Skål! Kadehin hazır 🥂'],
      soyun: ['Sauna gibi burası… bizde çıplaklık normaldir, çıkarayım mı? 🧖‍♀️', 'Utanmak yok, bizde böyle; soyunuyorum 😌'],
      mekan: ['{pl} geçelim mi? Daha sakin olur {ic}', 'Hadi {pl} gidelim, sadece ikimiz {ic}'],
      opus: ['Açık konuşayım: seni öpmek istiyorum. Olur mu? 😊', '*hiç tereddüt etmeden öper* Dürüstüm işte 💋'] },
    anglo: { ev: ['Champagne', 'Tequila Shot'], icki: ['Oh my god, darling, bir drink alalım mı? 🍸', 'Cheers! Senin için de bir tane hazırladım 🥂😏'],
      soyun: ['Darling, bu elbise biraz fazla resmi, çıkarsam? 😏', 'Oops… askım düştü. Bırakayım mı? 😈'],
      mekan: ['Darling, {pl} geçsek? So much better {ic}', 'Come on! {pl} devam ediyoruz {ic}😏'],
      opus: ['Can I kiss you? Sadece bir kere… belki 😘', "Shh… *seni öper* That's better 💋"] },
    asya: { ev: ['Champagne'], icki: ['Ano… biraz içsek mi? Sake yok ama şampanya olur 🥂🙈', 'Kanpai! Sana da koydum… 🥂☺️'],
      soyun: ['B-burası çok sıcak… üstümü çıkarsam bakmaz mısın? 🙈', 'Gözlerini kapat… tamam, şimdi aç 😳'],
      mekan: ['{pl} gitsek mi? Orada daha az utanırım {ic}🙈', 'Gel… {pl} gidelim, sürprizim var {ic}🌸'],
      opus: ['Ö-öpebilir miyim seni? 🙈', '*parmak uçlarında yükselip küçük bir öpücük kondurur* 🌸💋'] },
    arap: { ev: ['Red Wine'], icki: ['Habibi… gizli bir kadeh içelim mi? Kimse bilmesin 🌙🍷', 'Kimse görmüyor… sana bir kadeh koydum 🌙'],
      soyun: ['Örtümün altında ne var merak ediyor musun? 🌙😏', 'Peçe düşüyor, habibi… sadece senin için 🌙🔥'],
      mekan: ['Habibi, {pl} geçelim mi? Gözlerden uzak {ic}', 'Gel, {pl} gidiyoruz; gece bizim {ic}🌙'],
      opus: ['Bir öpücük… sadece senin için 😘🌙', '*yavaşça yaklaşır, öper* Ya habibi 💋'] }
  };
  /* 🦄 süren fanteziye göre istek cümleleri (fantKey): istek → [soru, kendisi yapınca]; wantNow %70 bunu kullanır.
   * Fantezi sürerken sevişme sırasında da içki / mekan / öpüşme isteyebilir (BOT_WANT ok: c.fx) */
  const WANT_FX = {
    fxkedi: { icki: ['Miyav~ bana bir kase süt mü, şarap mı? Şarap olsun 🍷🐱', '*kadehi patisiyle iter* Miyav, iç benimle 🐱🍷'], soyun: ['Tasmamdan başka bir şey kalmasın mı? Miyav 😼', '*kıvrılarak soyunur* Mrrr… 🐱'],
      mekan: ['{pl} gidelim mi? Orada mırlayacak yer var 🐱{ic}', 'Miyav! {pl} kaçıyorum, yakala beni 😼{ic}'], opus: ['Kulaklarımın arasından öpsene… miyav 🐱💋', '*burnunu burnuna sürter, öper* Mrrr 😽'] },
    fxinek: { icki: ['Süt içmek ister misin? Benimkinden 🐮🥛', 'Moo~ şarabına biraz süt kattım 🐮🍷'], soyun: ['Çanım çok ağır… üstümü çıkarayım mı, moo? 🐮', 'Moo… göğüslerim sıkıştı, çıkarıyorum 🐮🔥'],
      mekan: ['Ahıra… pardon, {pl} gidelim mi? 🐮{ic}', 'Moo! {pl} geçiyoruz {ic}'], opus: ['Moo~ bir öpücük? 🐮😘', '*yumuşacık öper* Moo 💋'] },
    fxtavsan: { icki: ['Havuç suyu mu, şampanya mı? Şampanya! 🐰🥂', '*hoplayarak kadeh getirir* İç benimle 🐰'], soyun: ['Kuyruğum görünsün mü? Çıkarayım mı? 🐰😏', '*zıplayıp soyunur* Pon pon 🐰'],
      mekan: ['{pl} hoplasak mı? 🐰{ic}', 'Hop! {pl} gidiyorum, takip et 🐰{ic}'], opus: ['Tavşan öpücüğü ister misin? 🐰😘', '*burnunu kıpırdatıp öper* 🐰💋'] },
    fxbag: { icki: ['Ellerim bağlı… kadehi sen içirir misin? ⛓️🍷', '*bağlı bileklerle kadehi uzatır* İçir bana ⛓️'], soyun: ['İplerin altında bunlar fazla… çıkarır mısın? ⛓️😳', '*iplerin arasından kıvranarak sıyrılır* ⛓️🥵'],
      mekan: ['Beni {pl} taşır mısın? Bağlı halimle {ic}⛓️', '{pl} sürükle beni… bağlıyım zaten {ic}⛓️'], opus: ['Ağzım serbest… öper misin? ⛓️😘', '*bağlı halde boynunu uzatıp öper* ⛓️💋'] },
    fxgizli: { icki: ['Sevgilim gelmeden bir kadeh içelim mi? 🤫🍷', 'Çabuk iç, ses gelirse saklanırız 🤫🍷'], soyun: ['Hızlı olmalıyız… çıkarayım mı? 🤫', 'Vakit yok, soyunuyorum, kapıya bak 🤫🔥'],
      mekan: ['Burası riskli… {pl} saklanalım mı? 🤫{ic}', 'Çabuk, {pl} geç! Kimse görmesin 🤫{ic}'], opus: ['Bir öpücük çalalım mı, kimse yokken? 🤫😘', '*hızla öper, kapıya bakar* 🤫💋'] },
    fxrpofis: { icki: ['Mesai bitti… bir kadeh içelim mi? 🍷💼', 'Patronun olarak emrediyorum: iç 💼🥂'], soyun: ['Ceketimi çıkarayım mı, ya da… hepsini? 💼😏', '*gömleğinin düğmelerini açar* Toplantı burada bitti 💼🔥'],
      mekan: ['{pl} geçelim mi? Ofiste kamera var {ic}💼', 'Dosyaları bırak, {pl} geliyorsun {ic}💼'], opus: ['Bir öpücük… terfi için? 💼😘', '*kravatından çekip öper* 💼💋'] },
    fxrpmasaj: { icki: ['Masajdan önce bir kadeh rahatlatır… içelim mi? 💆‍♀️🍷', 'Gevşe, kadehin hazır 💆‍♀️🍷'], soyun: ['Yağ bulaşmasın, önlüğümü çıkarayım mı? 💆‍♀️😏', '*önlüğünü çıkarır* Tam vücut masajı 💆‍♀️🔥'],
      mekan: ['{pl} geçelim mi? Orada daha rahat edersin {ic}💆‍♀️', '{pl} uzan, masaj orada devam {ic}'], opus: ['Masajın sonunda bir öpücük? 💆‍♀️😘', '*sırtından boynuna kadar öper* 💆‍♀️💋'] },
    fxrptrainer: { icki: ['Antrenmandan sonra protein shake mi, yoksa bir kadeh mi? 🏋️🥤', 'Su iç, terledin… sonra ben 😏💧'], soyun: ['Bu tayt çok sıcak… çıkarsam form kontrolü daha kolay olur 🏋️😏', '*spor sütyenini başından sıyırır* Duruşuna bak, bana değil 📣🔥'],
      mekan: ['{pl} geçelim mi? Kardiyo orada devam eder {ic}🏋️', 'Antrenman planı değişti: {pl} {ic}📣'], opus: ['Toparlanma için bir öpücük şart 🏋️😘', '*nefes nefese öper* Bu da bir egzersiz 💋'] },
    fxrpbarmen: { icki: ['Son kokteyl benden, adı "kalma sebebi" 🍸😏', '*iki shot doldurur* Kapanışa, ikimize 🥃'], soyun: ['Önlüğüm üstümde kalsın mı? Altı boş 🍸😈', '*yeleğinin düğmelerini açar* Tezgâhın bu tarafı sıcak 🔥'],
      mekan: ['Kepenk indi… {pl} devam edelim mi? {ic}🍸', 'Hesabı {pl} ödersin 😏{ic}'], opus: ['Kokteyl tadında bir öpücük? 🍸😘', '*tezgâhın üstünden eğilip öper* Limonlu 🍋💋'] },
    fxrphostes: { icki: ['Uçuşta ikram: şampanya ister misiniz? ✈️🥂', 'Birinci sınıf ikramınız, efendim 🥂✈️'], soyun: ['Türbülans var… üniformamı çıkarsam? ✈️😏', '*eteğinin fermuarını açar* Kemerlerinizi bağlayın ✈️🔥'],
      mekan: ['{pl} geçelim mi? Kabin bizim {ic}✈️', 'Rotayı değiştirdim: {pl} {ic}✈️'], opus: ['Yolcuya özel bir öpücük? ✈️😘', '*eğilip öper* İyi uçuşlar ✈️💋'] },
    fxrpkral: { icki: ['Kraliçe şarap ister. Doldurur musun? 👑🍷', 'Kadehimi kaldırdım; sen de iç, emrimdir 👑🍷'], soyun: ['Tacım kalsın, gerisini sen çıkar. İzin veriyorum 👑', '*cübbesini omzundan atar* Bak ama dokunma, henüz 👑'],
      mekan: ['{pl} gidelim mi? Sarayımın en güzel yeri {ic}👑', 'Muhafızlar! {pl} geçiyoruz {ic}👑'], opus: ['Elimi öp. Sonra belki dudaklarımı 👑😘', '*seni yakandan çekip öper* Kraliyet lütfu 👑💋'] },
    fxrpmelek: { icki: ['Cennette şarap yok… biraz tadabilir miyim? 😇🍷', '*utangaçça bir yudum alır* Günah mı bu? 😇'], soyun: ['Elbisemi çıkarsam günah olur mu? 😇🙈', '*beyaz elbisesi omzundan kayar* 😇'],
      mekan: ['{pl} gidelim mi? Orası cennet gibi {ic}😇', 'Seni {pl} götürüyorum, kanatlarıma tutun {ic}🪽'], opus: ['Hiç öpüşmedim… öğretir misin? 😇😘', '*masumca dudağına dokunur* 😇💋'] },
    fxrpvampir: { icki: ['Şarap mı, kan mı? Bu gece şarapla idare edelim mi? 🧛‍♀️🍷', '*kadehe kırmızı şarap döker* Kan kadar kırmızı… iç 🧛‍♀️'], soyun: ['Pelerinim düşsün mü? 🧛‍♀️😏', '*pelerinini yavaşça düşürür* Gece benim 🧛‍♀️'],
      mekan: ['{pl} gidelim mi? Ay ışığı orada daha güzel {ic}🦇', 'Şafaktan önce {pl} gidiyoruz {ic}🦇'], opus: ['Boynunu öpebilir miyim… sadece öpmek? 🧛‍♀️😘', '*boynunu öper, dişleri hafifçe değer* 🧛‍♀️💋'] },
    fxrpcadi: { icki: ['İksirimi içer misin? Bir tutam aşk büyüsü… 🧙‍♀️🍷', '*kazandan kadehe döker* İç, büyü başlıyor 🧙‍♀️'], soyun: ['Şapkam kalsın, gerisi çıksın mı? 🧙‍♀️😏', '*asasını sallar, elbisesi düşer* Abrakadabra 🧙‍♀️✨'],
      mekan: ['Süpürgeme bin, {pl} uçalım mı? {ic}🧹', 'Büyüyle {pl} ışınlanıyoruz! {ic}✨'], opus: ['Bir öpücük… ve büyülenirsin 🧙‍♀️😘', '*öper* İşte, artık benimsin ✨💋'] },
    fxrpsuccubus: { icki: ['Ruhundan önce bir kadeh şarap? 😈🍷', 'İç… seni gevşetmeliyim 😈🍷'], soyun: ['Bu insan kıyafetleri beni boğuyor, çıkarayım mı? 😈', '*kıyafeti alev gibi kaybolur* Daha iyi 😈🔥'],
      mekan: ['{pl} gidelim mi? Rüyanın içinde {ic}😈', 'Rüyanı değiştiriyorum: {pl} {ic}😈'], opus: ['Bir öpücük… ve biraz enerjin? 😈😘', '*öper, nefesini çeker* Mmm, lezzetli 😈💋'] }
  };
  /* 🎭 kişiliğe göre istek cümleleri (ch.traits): istek → [soru, kendisi yapınca]; do: sormadan yapma şansına eklenir (− daha çok sorar),
   * like: bu istekler 2 kat sık seçilir. wantNow %50 bu cümleyi kullanır (fantezi cümlesi yoksa); birden çok kişilikte biri rastgele */
  const WANT_PER = {
    'Utangaç': { do: -.1, like: ['opus'], icki: ['Ş-şey… biraz içsek mi? Cesaretim gelsin diye 🙈🍷', '*kadehi titreyen elle uzatır* B-bir yudum? 🙈'], soyun: ['B-bakmayacaksan… üstümü çıkarabilir miyim? 🙈', '*kızararak soyunur* Bakma öyle… 😳'],
      mekan: ['Burada herkes görüyor… {pl} gitsek mi? 🙈{ic}', '*elini tutup çeker* {pl}… gel 🙈{ic}'], opus: ['Ö-öpsem kızar mısın? 🙈', '*gözlerini kapatıp hızlıca öper* 😳💋'] },
    'Flörtöz': { do: .1, like: ['soyun', 'opus'], icki: ['Bir kadeh içelim mi? Sarhoşken daha da tatlı oluyorum 😉🍷', 'Kadehini doldurdum, bakalım beni ne kadar idare edeceksin 😘🍷'], soyun: ['Bu elbise mi daha güzel, onsuz halim mi? Göstereyim mi? 😉', 'Bakışlarından anladım… çıkarıyorum 😘'],
      mekan: ['{pl} gidelim mi? Orada sana daha yakın dururum 😉{ic}', 'Gel bakalım, {pl} biraz flört edelim 😘{ic}'], opus: ['Dudaklarım biraz yalnız kaldı… yardım eder misin? 😘', '*dudağını ısırıp öper* Bunu bekliyordun 😉💋'] },
    'Romantik': { like: ['opus', 'mekan'], icki: ['Mum ışığında bir kadeh şarap… ne dersin? 🕯️🍷', 'İkimiz için bir kadeh koydum; bu ana 🌹🍷'], soyun: ['Yavaşça… senin için soyunmamı ister misin? 🌹', '*gözlerinin içine bakarak elbisesini çıkarır* 🌹'],
      mekan: ['{pl} gidelim mi? Sadece ikimiz, yıldızların altında gibi 🌹{ic}', 'Seni {pl} götürüyorum, bu gece özel 🌹{ic}'], opus: ['Seni öpmek istiyorum… bir film sahnesi gibi. İzin verir misin? 💞', '*yüzünü avuçlarına alıp öper* 💞'] },
    'Neşeli': { like: ['icki', 'mekan'], icki: ['Kutlayalım! Ne mi? Bilmem, şampanya patlatalım mı? 🥂😄', 'Şerefeee! İçiyoruz, hihi 🥂😆'], soyun: ['Hihi, soyunmaca oynayalım mı? 😆', 'Ta-daa! *döne döne soyunur* 😄'],
      mekan: ['Hadi {pl} gidelim, eğlence orada! 😄{ic}', 'Yallah! {pl} koşuyoruz 😆{ic}'], opus: ['Sana kocaman bir öpücük vereyim mi? 😄😘', '*boynuna atlayıp öper* Mutluyum! 😆💋'] },
    'Komik': { like: ['icki'], icki: ['Ayıkken bu kadar komiksem bir de sarhoşken gör, içelim mi? 😂🍷', 'Su bitti, şarap kaldı 😂 Kadehin hazır'], soyun: ['Striptiz yapayım mı? Uyarayım, müziksiz ve çok beceriksiz 😂', '*soyunurken kolu sıkışır* Bu seksi kısmı değil 😂'],
      mekan: ['{pl} gidelim mi? Burası bana espri yaptırmıyor 😂{ic}', 'Kaçırılıyorsun! Hedef: {pl} 😂{ic}'], opus: ['Bir öpücük? Söz, gülmeyeceğim 😂', '*öper, sonra kahkaha atar* Pardon 😂💋'] },
    'Kibirli': { do: .15, icki: ['Bana yakışan tek içki şampanya. Açıyor musun? 💅🥂', 'Kadehimi doldurdum; seninkini de, cömertim 💅'], soyun: ['Görmeyi hak ettin mi bilmiyorum… ama göstereyim mi? 💅', 'Bak bakalım, bu vücut herkese nasip olmaz 💁‍♀️'],
      mekan: ['Burası bana göre değil. {pl} geçelim mi? 💅{ic}', '{pl} gidiyoruz; burası seviyemin altında 💅{ic}'], opus: ['Seni öpmeme izin vereceğim. Şanslısın 💅', '*çenenden tutup öper* Bunu hatırla 💁‍♀️💋'] },
    'Şımarık': { do: .1, icki: ['Canım içki istedi! Getirirsin değil mi? 🥺🍷', 'Hıh, sen getirmedin ben açtım, iç! 😤🍷'], soyun: ['Üşüdüm değil ama soyunmak istiyorum, olur mu? 😤', 'İstiyorum o yüzden çıkarıyorum, hmpf 😤'],
      mekan: ['Burası sıkıcı! {pl} gidelim, lütfeeen 🥺{ic}', 'Hmpf, {pl} gidiyoruz, karar verildi 😤{ic}'], opus: ['Öp beni. Hemen. Lütfen? 🥺', '*dudak büker, sonra kendisi öper* Hıh 😤💋'] },
    'Asi': { do: .2, icki: ['Kurallar sıkıcı, içelim mi? 😤🍷', 'Kimse bana ne yapacağımı söyleyemez, içiyorum 🍷😈'], soyun: ['Ayıpmış… umrumda değil. Çıkarayım mı? 😏', 'Sana sormadım, soyunuyorum 😤'],
      mekan: ['Burada duramam. {pl} kaçalım mı? {ic}', 'Kalk, {pl} gidiyoruz. Tartışma yok {ic}😤'], opus: ['Öpsem ne olacak? Kızacak mısın? 😏', '*izin sormadan öper* Bak, kimse ölmedi 😈💋'] },
    'Özgüvenli': { do: .15, like: ['soyun'], icki: ['Bir kadeh içelim; seni daha iyi tanımak istiyorum 😎🍷', 'İki kadeh koydum, birini almanı bekliyorum 😎'], soyun: ['Üstümdekiler fazla geldi, çıkarayım mı? Bakmaya hazır mısın? 😎', 'Seyret. Bunu sık görmezsin 😎'],
      mekan: ['{pl} geçelim mi? Orada daha iyi oluruz 😎{ic}', '{pl} gidiyoruz, takip et 😎{ic}'], opus: ['Seni öpeceğim. Bir itirazın var mı? 😎', '*öper* Beklediğin buydu 😎💋'] },
    'Gizemli': { icki: ['Sana özel bir şişem var… açalım mı? 🌒🍷', '*sessizce kadehi uzatır* Sorma, iç 🌒'], soyun: ['Altında ne olduğunu görmek ister misin? 🌒', '*ışığı kısıp soyunur* Sadece gölgem… 🌒'],
      mekan: ['Sana bir yer göstermek istiyorum: {pl}. Gelir misin? 🌒{ic}', '*elini tutar* Soru sorma, {pl} gidiyoruz 🌒{ic}'], opus: ['Bir sırrımı dudaklarına fısıldasam? 🌒', '*kulağına bir şey fısıldar, sonra öper* 🌒💋'] },
    'Duygusal': { like: ['opus'], icki: ['Bugün biraz duygusalım… bir kadeh içelim mi? 🥺🍷', 'İkimize koydum, yanımda ol yeter 🥺🍷'], soyun: ['Sana tamamen açılmak istiyorum… soyunsam? 🥺', '*gözleri dolarak elbisesini çıkarır* Sana güveniyorum 💗'],
      mekan: ['{pl} gidelim mi? Seninle orada olmak istiyorum 🥺{ic}', 'Seni {pl} götürüyorum, orada sarılırız 💗{ic}'], opus: ['Beni öper misin? Şu an buna ihtiyacım var 🥺', '*sarılıp öper* İyi ki varsın 💗💋'] },
    'Alaycı': { icki: ['Bu sohbet ayık çekilmiyor, içelim mi? 🙄🍷', 'Al, iç; belki daha ilginç olursun 😏🍷'], soyun: ['Gözlerin zaten soyuyor beni, ben mi çıkarayım? 🙄', 'Tamam tamam, çıkarıyorum; ağzın açık kalmasın 😏'],
      mekan: ['{pl} gitsek mi? Burada canım sıkılıyor, sende de 🙄{ic}', '{pl} gidiyoruz; burayı sen seçtin, belli 😏{ic}'], opus: ['Öpüşmeyi biliyor musun, yoksa öğreteyim mi? 😏', '*öper* Fena değil… geliştirirsin 🙄💋'] },
    'Çocuksu': { do: -.05, icki: ['Yaa, ben de içmek istiyorum! İçebilir miyiiz? 🥺🍷', 'Hihi, kadehleri ben getirdim! 🥂'], soyun: ['Yaa çok sıcak, çıkarayım mı? 🙈', 'Hihi, bak! *soyunur* 🙈'],
      mekan: ['Yaa {pl} gidelim mi? Lütfen lütfen 🥺{ic}', 'Hihi, {pl} yarışalım! 🏃‍♀️{ic}'], opus: ['Öpücük ister misiin? 😘', '*cup diye öper* Hihi 😘'] },
    'Güvensiz': { do: -.1, icki: ['Bir kadeh içsek… sıkıcı mı buluyorsun beni? 😟🍷', 'İçki koydum… sorun olmaz değil mi? 🥺'], soyun: ['Soyunsam… beğenmezsen? 😟', '*çekinerek soyunur* Nasıl görünüyorum? 🥺'],
      mekan: ['{pl} gitsek mi? Yoksa burası iyi mi? 😟{ic}', '{pl} geçtim… gelirsin değil mi? 🥺{ic}'], opus: ['Öpebilir miyim? Kötü öpüyorsam söyle 😟', '*çekingen bir öpücük* Böyle iyi mi? 🥺💋'] },
    'Dürüst': { icki: ['Açık konuşayım: canım içki istiyor. İçelim mi? 🍷', 'Açık konuşayım: sana da koydum, iç 🍷'], soyun: ['Açık konuşayım: soyunmak istiyorum. Olur mu? 😌', 'Açık konuşayım: üstümdekiler fazla, çıkarıyorum 😌'],
      mekan: ['Açık konuşayım: {pl} olmak istiyorum. Gidelim mi? {ic}', 'Açık konuşayım: {pl} gidiyoruz {ic}'], opus: ['Açık konuşayım: seni öpmek istiyorum. İzin var mı? 😊', 'Açık konuşayım… *öper* 💋'] },
    'Manipülatif': { do: .1, icki: ['Bir kadeh içersen sana bir sır söyleyeceğim… içelim mi? 😏🍷', 'Kadehin hazır; içmezsen kırılırım 😏🍷'], soyun: ['Bana iyi davranırsan soyunurum… soyunayım mı? 😏', 'Bunu senin için yapıyorum, unutma 😏'],
      mekan: ['{pl} gelirsen sana sürprizim var… gelir misin? 😏{ic}', '{pl} geçiyoruz; bana borçlusun zaten 😏{ic}'], opus: ['Bir öpücük… karşılığında ne alırım? 😏', '*öper* Şimdi bana bir iyilik borçlusun 😏💋'] }
  };
  // ❤️ sevdiği olay / 🦄 sevdiği fantezi teklifleri kişiliğe göre ({olay} = olay adı); like'a sevdigi / fantezi eklenenler onu daha sık teklif eder
  Object.entries({
    'Utangaç': { sevdigi: ['Ş-şey… {olay} yapabilir miyiz? Çok seviyorum da 🙈', '*kızararak* {olay}… istiyorum 😳'], fantezi: ['Bunu söylemeye utanıyorum ama… {olay} oynasak mı? 🙈', '*fısıldar* {olay}… başlıyorum 😳'] },
    'Flörtöz': { like: ['sevdigi'], sevdigi: ['{olay} yaparken ne kadar tatlı olduğumu görmek ister misin? 😉', 'Göz kırpıyorum çünkü {olay} istiyorum 😘'], fantezi: ['Kostümle daha da güzelim… {olay} oynayalım mı? 😉', 'Rolüme girdim bile: {olay} 😘'] },
    'Romantik': { sevdigi: ['Seninle {olay} yapmak… en güzel anım olur. Yapalım mı? 🌹', 'Bu anı ölümsüzleştirelim: {olay} 💞'], fantezi: ['Bir masal gibi olsun: {olay} oynayalım mı? 🌹', 'Bu gece masalımız {olay} 💞'] },
    'Kibirli': { sevdigi: ['{olay} istiyorum. Bunu hak ettiğini düşünmüyorum ama izin veriyorum 💅', 'Bugün {olay}. Şanslı günündesin 💁‍♀️'], fantezi: ['{olay} oynayacağız; rolümü benden iyi kimse oynayamaz 💅', 'Sahne benim: {olay} 💁‍♀️'] },
    'Asi': { like: ['fantezi'], sevdigi: ['{olay} yapalım mı? Yasak gibi hissettiriyor, bayılıyorum 😈', 'Kuralları siktir et: {olay} 😤🔥'], fantezi: ['Sıradan sevişme sıkıcı. {olay} oynayalım mı? 😈', 'Kimse bize ne yapacağımızı söyleyemez: {olay} 😤'] },
    'Özgüvenli': { sevdigi: ['{olay} yaparken ne kadar iyi olduğumu görmen lazım. Hazır mısın? 😎', '{olay}. Seyret ve öğren 😎'], fantezi: ['{olay} oynayalım; rolümde mükemmelim 😎', 'Rolüme girdim: {olay} 😎'] },
    'Anaç': { sevdigi: ['Bugün seni şımartmak istiyorum: {olay}, olur mu canım? 🫶', 'Gel buraya… {olay}, gerisini ben hallederim 🥰'], fantezi: ['{olay} oynayalım mı? Sana iyi bakacağım 🫶', 'Bu gece {olay}; sen sadece rahatla 🥰'] },
    'Gizemli': { like: ['fantezi'], sevdigi: ['Sana sırrımı vereyim mi? {olay}… 🌒', '*ışıkları kısar* {olay} 🌒'], fantezi: ['Kimsenin bilmediği bir fantezim var: {olay}. Paylaşalım mı? 🌒', 'Sorma… sadece oyna: {olay} 🌒'] },
    'Şımarık': { sevdigi: ['{olay} istiyorum! Hemen! Lütfeeen 🥺', 'Hıh, sen önermedin, ben başlıyorum: {olay} 😤'], fantezi: ['{olay} oynamak istiyoruum, oynayalım mı? 🥺', 'Karar verdim: {olay} oynuyoruz 😤'] },
    'Neşeli': { sevdigi: ['Yaşasın fikri: {olay}! Yapalım mı? 😄', 'Hihi, {olay} zamanı! 😆'], fantezi: ['Oyun oynayalım mı? {olay}! 😄', 'Ta-daa! {olay} başlıyor 😆'] },
    'Duygusal': { sevdigi: ['{olay} yaptığımızda sana daha yakın hissediyorum… yapalım mı? 🥺', '{olay}… sana sarılarak 💗'], fantezi: ['Seninle {olay} oynamak hep hayalimdi… ister misin? 🥺', 'Hayalimi gerçekleştiriyorum: {olay} 💗'] },
    'Dürüst': { sevdigi: ['Açık konuşayım: {olay} istiyorum. Yapalım mı?', 'Açık konuşayım: {olay} yapıyoruz 😌'], fantezi: ['Açık konuşayım: {olay} fantezim. Oynar mısın?', 'Açık konuşayım: {olay} oynuyoruz 😌'] },
    'Manipülatif': { sevdigi: ['{olay} yaparsan sana bir sürpriz yaparım… yapalım mı? 😏', 'Bana borçlusun: {olay} 😏'], fantezi: ['{olay} oynarsan bir dileğini yerine getiririm 😏', 'Oyunum, kurallarım: {olay} 😏'] }
  }).forEach(([t, o]) => { if (WANT_PER[t]) { const { like, ...rest } = o; Object.assign(WANT_PER[t], rest); if (like) WANT_PER[t].like = [...(WANT_PER[t].like || []), ...like]; } });
  // 🤱 emzirme isteği kişiliğe göre: [soru, kendisi yapınca] (utangaç fısıldar, flörtöz Teasing'le gelir…)
  Object.entries({
    'Utangaç': ['*fısıldar* Ş-şey… göğüslerim çok doldu, emer misin? 🙈🍼', '*kızararak bluzunu açar* B-bakma öyle… sadece em 😳🍼'],
    'Flörtöz': ['Ucumu dudaklarına değdirsem ne yaparsın? 😉🍼 Hadi, {olay}?', '*göğsünü dudaklarına sürtüp çeker* Yakalayabilirsen senin 😘🍼'],
    'Romantik': ['Seni göğsümde tutmak istiyorum… {olay} yapalım mı? 🌹🍼', '*başını okşayarak göğsüne yaslar* Şşş, sadece ikimiz 💞🍼'],
    'Kibirli': ['Sütüm herkese verilmez. Sana veriyorum, şanslısın 💅🍼', 'Gel. Bir damlasını bile boşa harcama 💁‍♀️🍼'],
    'Duygusal': ['Seni göğsümde hissetmeye ihtiyacım var… emer misin? 🥺🍼', '*sarılıp göğsüne çeker* Biraz böyle kalalım 💗🍼'],
    'Şımarık': ['Göğüslerim ağrıyooor, emmezsen küserim 🥺🍼', 'Hıh, sormuyorum: em! 😤🍼'],
    'Neşeli': ['Süt servisi açıldı! İlk müşteri sen misin? 😄🍼', 'Ta-daa! Taze süt 😆🍼'],
    'Dürüst': ['Açık konuşayım: göğüslerim doldu, emmeni istiyorum 🍼', 'Açık konuşayım: emziriyorum seni, gel 🍼']
  }).forEach(([t, l]) => { if (WANT_PER[t]) WANT_PER[t].emzir = l; });
  // karakterin memleket anahtarı (Memleket özelliği, yoksa şehrinden) → WANT_REG
  const regKeyOf = ch => { const R = (Stories.World || {}).REGIONS || {}, n = traitVal(ch || {}, 'Memleket') || ((Stories.World || {}).regionOf ? Stories.World.regionOf((ch || {}).city) : '');
    return Object.keys(R).find(k => R[k] === n) || (R[n] ? n : ''); };
  // 💖 memleketinin sevdikleri (World.LIKES): olay etiketi sevdiği → 1, sevmediği → -1
  const regLikes = ch => ((Stories.World || {}).LIKES || {})[regKeyOf(ch)] || null;
  const regEv = (ch, e) => { const L = regLikes(ch), tg = ((e || {}).tags || []).map(t => String(t).toLocaleLowerCase('tr'));
    return !L ? 0 : tg.some(t => L.t.includes(t)) ? 1 : tg.some(t => L.no.includes(t)) ? -1 : 0; };
  // evet → th.botAsk.ev olayı (@ask; mekan isteğinde ev yok, mekan kartını botReply ekler)
  BOT_ASK.istek = { ok: () => false, yes: '@ask', no: [] };
  /* 🎬 sahne cümleleri (renderChat actLine): sahneye özel Stories.SCENE_SAY[id][an] %75, yoksa bu genel havuz ({sahne} {ic}).
   * an: ask (onun fikri olarak sahne teklifi, ideaOffer) · open · step · ready · end · fail · early. Bot kuralı "=durum =sahne<id><an>" / "=durum =sahne<an>" önce gelir */
  const ACT_SAY = {
    ask: ['Aklıma bir şey geldi… {sahne} yapalım mı? {ic}', 'Hadi bir oyun oynayalım: {sahne}. Var mısın? {ic}😏', 'Bu gece {sahne} olsun mu? {ic}', 'Canım {sahne} çekti… sen de ister misin? {ic}'],
    open: ['{sahne} başladı… acele etme 😏', 'Tamam, adım adım gidelim {ic}', 'Bu sahneyi sonuna kadar oynayalım 😈'],
    step: ['Bir adım daha… 😏', 'Sırada ne var? 🥵', 'Böyle devam 😈', 'Daha bitmedi {ic}', 'Çok iyi gidiyorsun 😩'],
    ready: ['Hazırım… bitir artık 🥵', 'Sona geldik, şimdi 😩', 'Son adım senin {ic}', 'Dayanamıyorum, bitir beni 😈'],
    end: ['Bu sahneyi unutmayacağım 🥰', 'Mükemmeldi… {ic}', 'Bir daha yapalım 😏'],
    fail: ['Hıh, yarım bıraktın 😒', 'Büyü bozuldu… 😕', 'Nerede kalmıştık? 🙄', '{sahne} böyle mi bitecekti? 😤'],
    early: ['Bu kadar erken mi? 😳', 'Daha bitmemişti ki 😅', 'Acelen neydi? 😏']
  };
  /* 📰 sahne durum notları (renderChat actStep → scNote, CarmenEvents ders kartı): an open · step · ready · end · fail · early.
   * Sırası: Stories.SCENE_NOTE[sahne id][an] (varsa) → sahnenin kategorisi (SCENE_CATS, open / end) + genel (_) havuz. {sahne} adı, {ic} simgesi; "emoji|cümle" */
  const ST_SCENE = {
    _: { open: ['🎬|{sahne} başlıyor… hazır mısın?', '😏|Bu sahneyi sonuna kadar oynayacağız', '🎬|Adım adım gideceğiz, acele yok'],
      step: ['👣|Bir adım daha… çok iyi gidiyorsun', '🥵|Devam et, yarıladık', '😈|Sırada ne var, merak ediyorum'],
      ready: ['🏁|Hazırım… bitir artık', '😩|Son adım senin', '🏁|Sona geldik, şimdi!'],
      end: ['🎉|{sahne}… bunu unutmayacağım', '🥰|Mükemmeldi, bir daha yapalım', '✨|Tam istediğim gibi bitti'],
      fail: ['💔|Büyü bozuldu…', '😒|{sahne} yarım kaldı', '🙄|Nerede kalmıştık?'],
      early: ['😳|Bu kadar erken mi?', '😅|Daha bitmemişti ki'] },
    klasik: { open: ['💋|Yatağa gel, klasikleri severim', '🛏️|Işığı kapat, sadece biz'], end: ['💋|Bazen en basiti en güzeli', '🛏️|Yorganın altında kalalım biraz'] },
    sikistir: { open: ['🗜️|Kaçış yok, sıkıştırdım seni', '😈|Duvara yaslan bakalım'], end: ['🗜️|Nefesim kesildi, seninki de mi?', '😏|Seni bırakmak istemedim'] },
    arkadan: { open: ['🤗|Arkandan sarılıyorum, kıpırdama', '🫂|Sıcaklığını sırtımda hissediyorum'], end: ['🤗|Böyle sarılı kalalım', '🫂|Kalbinin atışını duydum'] },
    kirbac: { open: ['🏇|Dizginler bugün bende', '😈|Kırbacı gördün mü?'], end: ['🏇|Yarışı ben kazandım', '😏|İzler bir süre kalacak'] },
    anac: { open: ['🤱|Gel kucağıma, ben bakarım sana', '🫶|Ben buradayken korkma'], end: ['🤱|Uslu çocuk', '🫶|Şimdi biraz dinlen'] },
    sac: { open: ['💇‍♀️|Saçımı topladım, sen açacaksın', '💇‍♀️|Saçlarıma dokunmayı sevdiğini biliyorum'], end: ['💇‍♀️|Saçım darmadağın ama mutluyum', '😩|Saçımı öyle tutman…'] },
    engel: { open: ['🛑|Bugün ben izin vermeden yok', '😈|Sabredeceksin'], end: ['🛑|Sonunda izin verdim, değdi mi?', '😏|Sabrın ödüllendi'] },
    tasma: { open: ['🌊|Bugün her şey taşacak', '💧|Havluları hazırla'], end: ['🌊|Her yer sırılsıklam oldu', '💧|Sel geçti sanki'] },
    saplak: { open: ['👋|Kalçamı hazırladım', '😏|Elin ne kadar ağır, görelim'], end: ['👋|Kalçam kıpkırmızı oldu', '🔥|Hâlâ yanıyor'] },
    tipa: { open: ['💎|Oyuncak kutusunu getirdim', '📳|Pil dolu, hazırım'], end: ['💎|Bir oyuncak daha denedik', '📳|Titreşim hâlâ içimde'] },
    yalama: { open: ['👅|Dilimle başlıyorum', '🦷|Biraz ısırırsam kızmazsın'], end: ['👅|Tadın hâlâ dilimde', '🦷|İzlerimi bıraktım'] },
    islak: { open: ['💧|Islanmaya hazır ol', '🫧|Biraz dağınıklık olacak'], end: ['💧|Sırılsıklam olduk', '🫧|Çarşafları değiştirmemiz lazım'] },
    grup: { open: ['👯|Bugün yalnız değiliz', '😏|İkimiz birden sana yeteriz'], end: ['👯|Hepimiz bitkiniz', '😈|Bir dahakine kimi çağıralım?'] },
    lezbiyen: { open: ['👩‍❤️‍👩|Kızlar arasında kalsın', '💋|Sana kendimden bir şey göstereyim'], end: ['👩‍❤️‍👩|Seninle çok başka', '💞|Yanımda kal'] },
    ofis: { open: ['🏢|Kapıyı kilitledim, toplantı iptal', '💼|Mesai daha bitmedi'], end: ['🏢|Raporu sonra yazarım', '💼|Kimse fark etmedi, değil mi?'] },
    kiyafet: { open: ['👗|Kıyafetimi beğendin mi? Çıkarmak sende', '👠|Bugün özel giyindim'], end: ['👗|Kıyafetim yerlerde', '👠|Bir tek topuklular kaldı'] },
    su: { open: ['🫧|Su hazır, gel', '🚿|Sıcak su ve sen'], end: ['🫧|Buhar camları kapladı', '🚿|Parmaklarım buruş buruş oldu'] },
    ev: { open: ['🏠|Ev bizim, her köşesi', '🛋️|Kanepeden başlayalım'], end: ['🏠|Evin her köşesinde iz bıraktık', '🛋️|Biraz dağınık oldu'] },
    disari: { open: ['🌳|Dışarıdayız, sessiz ol', '🍃|Kimse görmesin'], end: ['🌳|Yakalanmadık!', '🍃|Kalbim hâlâ küt küt'] },
    mekan: { open: ['🌃|Burası tam bize göre', '✨|Kimse bizi tanımıyor burada'], end: ['🌃|Gece unutulmaz oldu', '✨|Buraya yine gelelim'] },
    icki: { open: ['🍷|Kadehini doldur, oyun başlasın', '🎲|Kaybeden bir şey çıkarır'], end: ['🍷|Başım dönüyor, kim kazandı?', '🎲|Oyun bitti, ödül sende'] },
    masaj: { open: ['💆|Uzan, rahatla', '🫴|Yağ ısındı, ellerim hazır'], end: ['💆|Bütün kasların gevşedi', '🫴|Tenin pırıl pırıl'] },
    donor: { open: ['🧪|Numune zamanı, ben yardım ederim', '🩺|Formu doldurdum, sıra sende'], end: ['🧪|Mükemmel numune', '🩺|Etiketi ben yapıştırırım'] },
    klinik: { open: ['🏥|Doktor burada, soyunun', '🩺|Muayeneye başlıyoruz'], end: ['🏥|Tedavi tamamlandı', '🩺|Kontrole yine gel'] },
    fantezi: { open: ['🔗|Rolüne gir, kurallar benim', '🎭|Bu gece başka biriyiz'], end: ['🔗|Rolden çıkabiliriz artık', '🎭|Çok iyi oynadın'] },
    aldatma: { open: ['🐍|Kimse bilmeyecek, değil mi?', '🤫|Telefonumu kapattım'], end: ['🐍|Bu sır aramızda', '🤫|Eve dönmeden duş almalıyım'] },
    hamile: { open: ['🤰|Karnıma dikkat, ama durma', '🍼|Bugün çok hassasım'], end: ['🤰|Bebek de mutlu galiba', '🍼|Sütüm yine aktı'] },
    site: { open: ['🌐|İlandaki gibi, değil mi?', '📱|Beni ilanımdan buldun'], end: ['🌐|Yorum yazmayı unutma', '📱|İlanımı sana özel tutarım'] },
    diger: { open: ['✨|Bugün farklı bir şey deneyelim', '🎬|Senaryo hazır'], end: ['✨|Bunu yine yaparız', '🎬|Tam bir film sahnesi'] }
  };
  const scCatId = s => ((Stories.SCENE_CATS || []).find(c => (c.ids || []).includes(s.id)) || {}).id || 'diger';
  const scNotePool = (s, k) => {
    const own = ((Stories.SCENE_NOTE || {})[s.id] || {})[k], cat = (ST_SCENE[scCatId(s)] || {})[k];
    return (own && own.length ? own : [...(cat || []), ...(ST_SCENE._[k] || [])]).map(x => String(x).replace(/\{sahne\}/g, s.name).replace(/\{ic\}/g, s.icon));
  };
  // 🎬 deney / CarmenEvents için sabit sahne cümlesi: i'ye göre sahneye özel (4'te 3) ya da genel havuz (sohbette %75 rastgele, actLine)
  const actDemo = (d, k, i = 0) => {
    const own = ((Stories.SCENE_SAY || {})[d.id] || {})[k], pool = own && own.length && i % 4 !== 3 ? own : ACT_SAY[k] || ACT_SAY.step;
    return String(pool[i % pool.length]).replace(/\{sahne\}/g, d.name).replace(/\{ic\}/g, d.icon).replace(/\{sen\}/gi, 'canım').replace(/\{ben\}/gi, '');
  };
  // 🎬 sahne teklifi (ideaOffer): evet → açılış olayı (@ask, th.botAsk.ev) → sahne başlar; wantNow bunu kendisi seçmez (ok false)
  BOT_WANT.sahne = { ok: () => false, ask: ACT_SAY.ask, do: ['{sahne} başlıyor, hazır ol {ic}😈'],
    yes: ['Yaşasın! Başlıyoruz 😈', 'Biliyordum hayır demeyeceğini 😏', 'Hadi o zaman, adım adım 🥵', 'Mmm, gel buraya 😘'], no: ['Peki… ama aklımda kalacak 😌', 'Tamam, başka zaman 😏', 'Hıh, sen kaybedersin 😒'] };
  // 💭 onun fikrine evet / hayır (ideaOffer): mini plan · iki seçenek ("hayır" → ikisi de olmaz) · son olayın devamı
  BOT_WANT.plan = { ok: () => false, yes: ['Anlaştık! Önce oraya, gerisi plana göre 😏', 'Yaşasın, planım tuttu 😈', 'Hadi, adım adım gidiyoruz 🥵'], no: ['Planımı beğenmedin mi? 😒', 'Peki… başka bir şey düşünürüm 😌', 'Hıh, ben de çok güzel planlamıştım 😤'] };
  BOT_WANT.ikili = { ok: () => false, yes: ['Güzel seçim 😏', 'Ben de onu istiyordum 😈'], no: ['İkisi de mi olmaz? 😒', 'Zor beğenirsin sen 🙄', 'Peki… o zaman başka bir şey 😌'] };
  BOT_WANT.devam = { ok: () => false, yes: ['Mmm, devam 😈', 'Ben de tam bunu istiyordum 🥵', 'Hadi o zaman 😏'], no: ['Peki, acele yok 😌', 'Tamam… sen yönet 😏', 'Hıh, öyle olsun 😒'] };
  /* 💭 onun fikri cümleleri (ideaOffer): {pl} mekân (küçük harfle, "banyoda") · {ic} simge · {sahne} sahne adı · {olay} olay · {q} iki seçenekli soru ("Banyoda mı, yatakta mı?")
   *   mekan[why]: tetikleyiciye göre mekân teklifi (sahne: 🎉 sahne bitti · sonra: bitişten sonra · tekdur: bu mekânda 7+ olay · yeni: hiç gidilmemiş mekân); why yoksa BOT_WANT.mekan / kişilik */
  const IDEA_SAY = {
    plan: ['Aklımda bir plan var: önce {pl}, orada {sahne}… sonrası sürpriz 😏 Var mısın? {ic}', 'Önce {pl} biraz takılalım, sonra {sahne}? {ic}😈', 'Planım şu: {pl} → {sahne} → sonu sana kalmış 😏{ic} Ne dersin?', 'Hadi bir plan yapalım: önce {pl}, sonra {sahne} {ic} Olur mu?'],
    ikili: {
      mekan: ['Nerede devam edelim? {q}', 'Burada sıkıldım… {q} 😏', 'Bir yer seç: {q} 🤭'],
      sahne: ['Hangisini oynayalım? {q} 😈', 'İki fikrim var: {q} 😏', 'Seç bakalım: {q} 🎬'],
      olay: ['Şimdi ne yapalım? {q} 😏', 'Hangisi? {q} 🥵', 'Sen seç: {q} 😈']
    },
    ikiliDom: ['Seç: {q} Hemen 👑', '{q} Çabuk karar ver, yoksa ben seçerim 😈', 'İki seçeneğin var: {q} Üçüncüsü yok 👑'],
    do: {
      mekan: ['Kalk, gidiyoruz! Artık {pl} devam ediyoruz {ic}😈', 'Sormuyorum: {pl} geçiyoruz {ic}👑', 'Elini ver… {pl} devam ediyoruz {ic}'],
      sahne: ['{sahne} başlıyor, hazır ol {ic}😈', 'Karar verdim: {sahne} {ic}👑', 'Sus ve bırak kendini: {sahne} {ic}'],
      olay: ['Şimdi {olay}. Tartışma yok 😈', 'Sus ve bırak: {olay} 👑', 'Ben karar verdim: {olay} 😏']
    },
    mekan: {
      sahne: ['Bu sahne bitti ama gece bitmedi… {pl} devam edelim mi? {ic}', 'Mmm, şimdi {pl} biraz soluklanalım mı? {ic}😏', 'Sıradaki perde {pl} olsun mu? {ic}🎬'],
      sonra: PLACE_FLOW.ask.sonra,
      tekdur: PLACE_FLOW.ask.tekdur,
      yeni: ['Hiç {pl} olmadık seninle… gidelim mi? {ic}', 'Bir yer var, daha hiç denemedik: {pl}. Ne dersin? {ic}😏', 'Merak ediyorum… {pl} nasıl olurdu? Gidelim mi? {ic}🙈']
    },
    sahne: ['Bu güzeldi… şimdi {sahne} yapalım mı? {ic}😏', 'Daha bitmedi: sırada {sahne} var, ister misin? {ic}😈', 'İkinci perde: {sahne}? {ic}🥵'],
    devam: ['Şimdi {olay} yapsak mı? 😏', 'Hadi biraz {olay}? 🥵', 'Sırada {olay} var bence… ne dersin? 😈', 'Mmm, şimdi {olay} çok iyi giderdi 😏']
  };
  // ➡️ olay sonrası devam haritası (nextEvs): son olayın başlığı (küçük harf) → mantıklı sıradaki olaylar; yoksa NEXT_CAT (kategori → kategoriler)
  const NEXT_EV = {
    'kissing': ['Lap Kissing', 'Front Hugging', 'Take Off Top', 'Lick Neck'], 'lap kissing': ['Kissing', 'Take Off Top', 'Lap Strip', 'Show Tits'],
    'front hugging': ['Kissing', 'Back Hugging', 'Undress Each Other'], 'back hugging': ['Lick Neck', 'Take Off Bra', 'Spooning'],
    'take off top': ['Take Off Bra', 'Show Tits', 'Lick Tits'], 'take off bra': ['Show Tits', 'Lick Tits', 'Titfuck'], 'strip to underwear': ['Take Off Bra', 'Take Off Panties', 'Lap Strip'],
    'striptease': ['Lap Strip', 'Get Naked', 'Blowjob'], 'get naked': ['Cunnilingus', 'Blowjob', 'Missionary'], 'show tits': ['Lick Tits', 'Titfuck', 'Slap Boob'],
    'lick tits': ['Titfuck', 'Cunnilingus', 'Handjob'], 'handjob': ['Blowjob', 'Titfuck', 'Cowgirl'], 'blowjob': ['Deepthroat', '69', 'Cowgirl', 'Missionary'],
    '69': ['Missionary', 'Cowgirl', 'Cunnilingus'], 'cunnilingus': ['Facesitting', 'Missionary', '69'], 'titfuck': ['Blowjob', 'Tit Cumshot', 'Cowgirl'],
    'missionary': ['Cowgirl', 'Doggy', 'Lotus', 'Butterfly'], 'cowgirl': ['Reverse Cowgirl', 'Missionary', 'Lap Sex'], 'reverse cowgirl': ['Doggy', 'Cowgirl', 'Prone Bone'],
    'doggy': ['Prone Bone', 'Standing', 'Missionary'], 'spooning': ['Missionary', 'Doggy', 'Back Hugging'], 'prone bone': ['Doggy', 'Spooning'],
    'standing': ['Doggy', 'Ondesk', 'Lap Sex'], 'lotus': ['Missionary', 'Cowgirl'],
    'vaginal creampie': ['Front Hugging', 'Back Hugging', 'Kissing'], 'anal creampie': ['Back Hugging', 'Kissing'], 'face cumming': ['Kissing', 'Front Hugging'], 'tit cumshot': ['Front Hugging', 'Kissing']
  };
  const NEXT_CAT = { foreplay: ['undress', 'foreplay', 'outercourse'], undress: ['foreplay', 'outercourse', 'eat'], outercourse: ['forward', 'eat'], eat: ['forward', 'outercourse'],
    forward: ['forward', 'backward'], backward: ['backward', 'forward'], mode: ['forward', 'backward'], cumming: ['foreplay'] };
  /* 🎭 fikirde kişilik tonu (WANT_PER[t].idea): pre cümlenin başına (%50, ilk harfi küçülür) · post sonuna (%35) · ikili {q} kalıbı (%50).
   * Baskınlar (Asi / Kibirli / Özgüvenli / Şımarık) emir verir; sormadan yapma şansı WANT_PER[t].do + Dominance (domLv) */
  Object.entries({
    'Utangaç': { pre: ['Ş-şey… ', '*kızararak* ', 'B-bir fikrim var ama… '], post: [' …istersen? 🙈', ' Yani… sadece istersen 😳'], ikili: ['Ş-şey… {q} 🙈 Sen seç', '*fısıldar* {q} 😳'] },
    'Güvensiz': { pre: ['Bilmiyorum ama… ', 'Belki saçma ama… '], post: [' Sorun olmaz, değil mi? 🥺', ' Hayır dersen anlarım 😟'] },
    'Çocuksu': { pre: ['Yaa, ', 'Hihi, '], post: [' Lütfen lütfeen 🥺'], ikili: ['Yaa seç seç: {q} 🥺'] },
    'Romantik': { post: [' Sadece ikimiz 🌹', ' Bu gece özel olsun 💞'], ikili: ['Bu gece nasıl geçsin istersin? {q} 🌹'] },
    'Duygusal': { post: [' Yanımda ol yeter 🥺', ' Seninle olmak istiyorum 💗'] },
    'Flörtöz': { post: [' 😉', ' Hayır diyemezsin bence 😘'], ikili: ['Bak, sana iki seçenek: {q} 😉 İkisinde de güzelim'] },
    'Asi': { pre: ['Kalk. ', 'Tartışma yok: '], post: [' Hadi, kıpırda 😤'], ikili: ['{q} Seç, hemen 😤'] },
    'Kibirli': { pre: ['Sana bir lütufta bulunuyorum: ', 'Karar verdim: '], post: [' Şanslısın 💅'], ikili: ['{q} İkisi de bana yakışır 💅 Seç'] },
    'Özgüvenli': { pre: ['Şöyle yapıyoruz: '], post: [' Takip et 😎'], ikili: ['{q} Hangisini seçersen seç, iyi olacak 😎'] },
    'Anaç': { pre: ['Canım, '], post: [' Sen yeter ki rahat et 🫶'], ikili: ['{q} Hangisi seni daha çok dinlendirir? 🥰'] },
    'Şımarık': { pre: ['İstiyorum: ', 'Hmpf, '], post: [' Hemen! 😤', ' Lütfeeen 🥺'], ikili: ['{q} Ama çabuk seç 😤'] },
    'Gizemli': { pre: ['*fısıldar* '], post: [' Sorma neden 🌒'], ikili: ['İki kapı var: {q} 🌒'] },
    'Manipülatif': { post: [' Karşılığında bir sürprizim var 😏'], ikili: ['{q} Doğru seçersen ödülün var 😏'] },
    'Dürüst': { pre: ['Açık konuşayım: '] },
    'Neşeli': { post: [' Çok eğlenceli olacak 😄'], ikili: ['Yaşasın fikirler! {q} 😆'] }
  }).forEach(([t, o]) => { if (WANT_PER[t]) WANT_PER[t].idea = o; });
  // 👑 Femdom olaylarına cevap: Dominant buyurgan, diğerleri yeni deniyor gibi
  const DOM_EV = {
    'strap-on': {
      dom: ['*kemeri sıkar* Gevşe… yavaşça giriyorum 😈', 'Şimdi kimin kime sahip olduğunu anlıyor musun? 👑', 'Böyle inlemen… tam istediğim gibi 😏', 'Kalçanı kaldır. Daha yüksek 👑', '*belini kavrar* Kaçmak yok, sonuna kadar alacaksın 😈',
        'Her vuruşta biraz daha benimsin 😏', 'Bana "teşekkürler hanımım" de 👑', 'Bu kez inleyen sensin, ne güzel 😈', '*saçlarını çeker* Başını kaldır, yüzünü göreyim 😏', 'Ritmi ben seçiyorum; sen sadece al 👑', 'Yavaş mı istersin, sert mi? Fark etmez, ben karar veririm 😈'],
      other: ['İlk kez deniyorum… söyle, iyi mi? 😳', 'Kemer garip hissettiriyor ama… hoşuma gitti 😏', 'Acıtırsam hemen söyle, tamam mı? 🥺', 'Böyle sana girmek… başım dönüyor 🙈', 'Yavaş gidiyorum, rahatla 😌',
        'Seni böyle görmek çok farklı… 😳', 'Nasıl hareket edeceğimi sen söyle 🥺', 'Bu kemer bana yakıştı mı? 🙈', 'Hiç bu kadar cesur olmamıştım 😳', 'İnlediğini duyunca daha çok istiyorum 😏'] },
    trampling: {
      dom: ['*çıplak ayağıyla göğsüne basar* Nefes al… şimdi ver 👣', 'Ağırlığımı hissediyor musun? Bu benim 😈', 'Altımda ne kadar küçüksün 😏', '*bir ayağını karnına koyar* Kıpırdarsan bastırırım 👑', 'Yer senin yerin, ben üstündeyim 😈',
        '*topuğunu göğsünde gezdirir* Böyle mi daha güzel? 😏', 'Gözlerin ayaklarımda kalsın 👣', 'Nefesini ben ayarlarım 👑', '*ağırlığını yavaşça verir* Dayanabiliyor musun? 😈', 'Altımda titremene bayılıyorum 😏', 'Ayağımı öpmeden kalkmak yok 👣👑'],
      other: ['Acıtırsam söyle, tamam mı? 😳', 'Böyle basmak… garip ama güzel 🙈', 'Ağır mıyım? 🥺', 'Dengemi kaybetmeden tut beni 😅', 'Ayağımın altında böyle durman… tuhaf hissettiriyor 😳',
        'Çok mu bastırdım? Söyle 🥺', 'Ayaklarımı sevdiğini bilmiyordum 🙈', 'Bunu denediğimize inanamıyorum 😳', 'Yavaşça basıyorum, rahat ol 😌', 'Nefes alabiliyor musun? 🥺'] },
    'cock crush': {
      dom: ['*tabanıyla hafifçe bastırır* Kıpırdama 😈', 'Ayağımın altında zonkluyor… ne kadar dayanacaksın? 👠', 'Biraz daha bastırayım mı? 😏', 'Sertleşiyorsun… ayağımla bile 😈', '*parmaklarıyla oynar* Bu artık benim oyuncağım 👑',
        'İnlemek serbest, kıpırdamak yasak 😏', 'Yalvar, belki bırakırım 😈', '*tabanını yavaşça kaydırır* Böyle mi seviyorsun? 👠', 'Ayağımın altında ne kadar çaresizsin 👑', 'Boşalırsan ayağımı temizlersin, anlaştık mı? 😏', 'Daha sert mi? Hak edersen 😈'],
      other: ['Böyle mi? Çok mu sert? 😳', 'Ayağımla… hiç denememiştim 🙈', 'Acıtıyorsa hemen çekerim 🥺', 'Sertleştiğini hissediyorum… ayağımda 😳', 'Çok tuhaf ama çok heyecanlı 🙈',
        'Hafifçe bastırıyorum, söyle bana 🥺', 'Bunu sevdiğine inanamıyorum 😳', 'Parmaklarım gıdıklıyor mu? 🙈', 'Ne kadar bastırayım, sen söyle 😌', 'Yüzünün hali… hoşuna gidiyor değil mi? 😏'] },
    'face smothering': {
      dom: ['*bütün ağırlığıyla oturur* Nefesin bende 😈', 'Ben izin verince nefes alırsın 👑', 'Dilin dursun istemiyorum 😏', '*kalçasını bastırır* Daha derin 😈', 'Ellerin aşağıda; dokunmak yasak 👑',
        '*biraz kalkar* Nefes al… yeter 😏', 'Ben gelene kadar bu tahtın altındasın 👑', 'Burnun bile bana ait şu an 😈', '*saçlarını kavrar* Dilini çıkar, daha çok 😏', 'Altımda boğulurken çok güzelsin 😈', 'Bırakmamı istiyorsan önce beni bitir 👑'],
      other: ['Nefes alabiliyor musun? 🙈', 'Ağır mıyım? Söyle kalkarım 😳', 'Böyle oturmak… çok utanç verici 🙈', 'Dur dur, bir nefes al 🥺', 'Dilin… ahh, çok güzel 😩',
        'Kalçamı tut, düşmeyeyim 😅', 'Yüzünü göremiyorum ama hissediyorum 😳', 'Çok mu bastırıyorum? 🥺', 'Bunu hep merak etmiştim 🙈', 'Hareket etme… şimdi çok iyi 😩'] },
    'foot worship': {
      dom: ['Parmaklarımı tek tek öp 👣', 'Daha yavaş… ayaklarıma tapar gibi 👑', 'Tabanlarımı yala, iyi çocuk 😈', 'Topuğumdan başla, yukarı çık 😏', '*ayağını dudaklarına uzatır* Hepsini 👣',
        'Gözlerini kaldırma; işin ayaklarımla 👑', 'Bu ayaklar sana bir ödül, unutma 😈', 'Parmaklarımın arası da 😏', 'Teşekkür etmeyi unutma 👑', 'Ayaklarıma bu kadar aç olman… hoşuma gidiyor 😈', 'Diğer ayağım da bekliyor 👣'],
      other: ['Gıdıklanıyorum 🙈', 'Ayaklarımı seviyor musun gerçekten? 😳', 'Bunu kimse yapmamıştı 🥺', 'Hihi, parmaklarım 😆', 'Çok tuhaf ama çok güzel 😳',
        'Ayaklarım temiz, merak etme 🙈', 'Öpünce içim titriyor 🥺', 'Bu kadar özenle… utanıyorum 😳', 'Tabanlarım hassas, yavaş 🙈', 'Diğer ayağımı da ister misin? 😏'] },
    'female domination': {
      dom: ['Bugün benimsin. Tamamen 👑', 'Dizlerinin üstünde, gözlerin yerde 😈', 'Sana ne yapacağını ben söyleyeceğim 😏', 'İzin almadan konuşmak yok 👑', 'Ellerini arkada birleştir 😈',
        'Bana "hanımım" diyeceksin 👑', 'Ne zaman dokunacağına ben karar veririm 😏', 'İyi bir köle ol, ödülünü al 😈', 'Bakışlarını yere indir 👑', 'Bu gece kurallar benim 😏', 'Söylediğimi yaparsan belki boşalırsın 😈'],
      other: ['Hükmetmek… bana yakıştı mı? 😏', 'Bir kez de ben yöneteyim 🙈', 'Emir vermek… çok heyecanlı 😳', 'Diz çök… lütfen? 🙈', 'Bunu doğru mu yapıyorum? 🥺',
        'Ben yöneteyim, sen bana bak 😏', 'Sesim yeterince sert mi? 😅', 'Seni böyle görmek hoşuma gitti 😳', 'Bugünlük patron benim 😏', 'Kuralım şu: beni öp 🙈'] },
    'cock squeeze': {
      dom: ['*avucunda sıkar* Ne kadar sert olmuşsun 😈', 'Zonkladığını hissediyorum… sakin ol 👑', 'Bu benim, unutma 😏', '*yavaşça sıkıp bırakır* Nefes al 😈', 'İnlemeni duymak istiyorum, daha yüksek 👑',
        'Sıktıkça yüzün değişiyor 😏', 'Kıpırdarsan daha sert sıkarım 😈', '*parmaklarını dibine kenetler* Böyle 👑', 'Bırakmamı mı istiyorsun? Yalvar 😏', 'Avucumda çaresizsin 😈', 'Ne zaman bırakacağıma ben karar veririm 👑'],
      other: ['Böyle sıkmak iyi mi? 😳', 'Çok mu sert? Söyle 🥺', 'Avucumda zonkluyor… 🙈', 'Ne kadar sert olmuşsun 😳', 'Biraz daha mı? 😏',
        'Elimde böyle hissetmek çok güzel 🥵', 'Yavaşça sıkıyorum, rahatla 😌', 'Yüzün kızardı 🙈', 'Bırakayım mı? 🥺', 'Hiç böyle yapmamıştım 😳'] },
    'ball squeeze': {
      dom: ['*avucuna alır* Bunlar artık bende 😈', 'Yavaşça sıkıyorum… daha da sıkabilirim 👑', 'Kıpırdama, yoksa hissedersin 😏', 'Yüzünün hali… paha biçilmez 😈', '*parmaklarını kapatır* Kimin elinde olduğunu söyle 👑',
        'Bana yalvarırken çok tatlısın 😏', 'Ne kadar dolu… ama boşalmak yok 😈', 'Nefesini tut 👑', '*bir an bırakır, tekrar sıkar* Alışma 😏', 'Bunlar ancak izin verirsem rahatlar 😈', 'Teşekkür et, sonra bırakırım belki 👑'],
      other: ['Acıtıyor mu? Hemen söyle 😳', 'Çok yavaş sıkıyorum 🥺', 'Bu kadar hassas olduklarını bilmiyordum 🙈', 'Avucumda… çok tuhaf 😳', 'Biraz mı? Daha az mı? 🥺',
        'Yüzünü izliyorum, söyle bana 😌', 'Hoşuna gidiyor mu gerçekten? 😳', 'Bırakayım mı? 🙈', 'Ellerim soğuk mu? 😅', 'Böyle mi seviyorsun? 😏'] },
    'ball crush': {
      dom: ['*dizini bastırır* Dayan bakalım 😈', 'Bu ağırlık benim, sen sadece taşı 👑', 'Bağırmak serbest 😏', '*ayağını yavaşça bastırır* Daha mı? 😈', 'Altımda kıvranman ne güzel 👑',
        'Bana yalvar, belki kaldırırım 😏', 'Gözlerime bak, kaçırma 😈', 'Ne kadar dayanabileceğini merak ediyorum 👑', '*biraz kaldırır* Nefes al… şimdi tekrar 😏', 'Kim kimin sahibi, söyle 😈', 'İyi dayandın… ödülünü düşüneceğim 👑'],
      other: ['Çok mu sert? Hemen kaldırırım 😳', 'Bunu gerçekten istiyor musun? 🥺', 'Çok hafif bastırıyorum 🙈', 'Yüzün… iyi misin? 😳', 'Dur dersen dururum 🥺',
        'Biraz daha mı? Emin misin? 😳', 'Böyle bir şeyi hiç yapmadım 🙈', 'Acıtmak istemiyorum 🥺', 'Söyle bana, nasıl? 😌', 'Garip ama… heyecanlı 😏'] },
    'death grip': {
      dom: ['*dibinden bütün gücüyle sıkar* Hayır. Daha değil 😈', 'Ben izin vermeden tek damla yok 👑', 'Zonkluyorsun… tut 😏', 'Gözlerime bak ve tut 😈', '*parmaklarını kilitler* Kaçış yok 👑',
        'Yalvarabilirsin, işe yaramaz 😏', 'Tam kenardasın, değil mi? Orada kal 😈', 'Bunu sana ben veririm, sen almazsın 👑', '*sıkmayı bırakmaz* Nefes al, geçecek 😏', 'Bir daha dene… yine izin yok 😈', 'Ne kadar dolu olursan o kadar güzel boşalırsın, sonra 👑'],
      other: ['Tut… şimdi değil 😳', 'Sıkıyorum, dayan biraz 🥺', 'Çok mu sert? Ama tutman lazım 🙈', 'Biraz daha bekle… lütfen 😩', 'Elim yoruldu ama bırakmıyorum 😅',
        'Zonkluyor… az kaldı değil mi? 😳', 'Benimle birlikte gel, şimdi değil 🥺', 'Nefes al, sakin ol 😌', 'Bunu doğru mu yapıyorum? 🙈', 'Sonra çok güzel olacak, söz 😏'] },
    'orgasm denial': {
      dom: ['*tam o anda çıkarır* Hayır 😈', 'Boşalmak mı? Kim izin verdi? 👑', 'Zonklamanı izliyorum… boşa 😏', 'Kenarda kal. Benim için 😈', '*elini çeker* Dokunmak da yasak 👑',
        'Ne kadar yaklaştın… ve hiçbir şey 😏', 'Yalvarışın çok güzel, devam et 😈', 'Bir dahakine belki 👑', 'Tekrar başlıyoruz. Baştan 😏', 'Gözlerin dolmuş… daha tutacaksın 😈', 'Ben bitince sen bitersin, belki 👑'],
      other: ['Dur dur, daha değil 😳', 'Çıkardım… biraz daha uzatalım mı? 🙈', 'Böyle yapınca yüzün çok tatlı oluyor 😏', 'Kızma ama… birlikte gelelim 🥺', 'Biraz bekle, tekrar gireceksin 😌',
        'Bunu yapmak çok kötü ama çok eğlenceli 😅', 'Tutabildin mi? 😳', 'Bir dahaki sefere daha güzel olacak 🥺', 'Ben gelmeden olmaz 🙈', 'Nefes al… şimdi tekrar 😏'] }
  };
  const domEvPool = (ch, title) => { const x = DOM_EV[String(title || '').toLocaleLowerCase('tr')]; return x ? x[domLv(ch) === 'dom' ? 'dom' : 'other'] : null; };
  // bot cevapları için karakter bilgileri
  const relV =(ch, label) => { const p = allParams().find(x => x.who !== 'me' && String(x.label).toLocaleLowerCase('tr') === label); return p ? paramVal(ch, p) : 0; };
  const traitVal = (ch, group) => { const t = (ch.traits || []).find(x => x.startsWith(group + ':')); return t ? t.slice(t.indexOf(':') + 1).trim() : ''; };
  const evByTitle = t => allEvents().find(e => e.title.toLocaleLowerCase('tr') === t);
  const evAllowed = (ch, t) => { const e = evByTitle(t); return !!e && (ch.allows || []).includes(e.id); };
  const evDenied = (ch, t) => { const e = evByTitle(t); return !!e && (ch.denies || []).includes(e.id); };
  const likedTitles = ch => feelEvents(ch.likes || []).map(e => e.title);
  const likesTag = (ch, tag) => feelEvents(ch.likes || []).some(e => (e.tags || []).includes(tag));
  const dislikesTag = (ch, tag) => feelEvents(ch.dislikes || []).some(e => (e.tags || []).includes(tag));
  // ❤️ listesinden kategoriye göre (pozisyon: önden / arkadan / dokunuş / eat; fantezi; mode)
  const likesInCats = (ch, labels) => feelEvents(ch.likes || []).filter(e => labels.includes(String(catOfEv(e).label).toLocaleLowerCase('tr')));
  function fillTraits(s, ch, ctx = {}) {
    ch = ch || {};
    const titles = (ids, n, none) => { const evs = sample(feelEvents(ids || []), n); return evs.length ? evs.map(e => e.title).join(' ve ') : none; };
    return String(s)
      .replace(/\{ö:([^}]+)\}/g, (a, g) => {
        const k = g.trim().toLocaleLowerCase('tr') + ':', t = (ch.traits || []).find(x => x.toLocaleLowerCase('tr').startsWith(k));
        return t ? t.slice(t.indexOf(':') + 1).trim() : '?';
      })
      // 📏 {bd:Boy} {bd:Saç} {bd:Saç boyu} {bd:Ten} {bd:Vücut} {bd:Göz}: profil vücut kartındaki değer (cmBody), küçük harfle
      .replace(/\{bd:([^}]+)\}/g, (a, g) => { const r = cmBody(ch).find(x => x[1] === g.trim()); return r ? String(r[2]).toLocaleLowerCase('tr') : ''; })
      .replace(/\{sutyen\}/g, () => braOf(ch))
      .replace(/\{sever\}/g, () => titles(ch.likes, 2, 'sürprizleri'))
      .replace(/\{sevmez\}/g, () => titles(ch.dislikes, 2, 'pek bir şeyi'))
      .replace(/\{izin\}/g, () => titles(ch.allows, 2, 'hiçbir şeyi'))
      .replace(/\{izinyok\}/g, () => titles(ch.denies, 2, 'hiçbir şeyi'))
      .replace(/\{olay\}/g, () => ctx.olay || 'bunu')
      .replace(/\{yaş\}/g, () => ch.age || 'genç')
      .replace(/\{ad\}/g, () => (ch.memory || {}).ad || userName())
      .replace(/\{hatıra\}/g, () => hatira(ch) || pickOne(['Seni daha çok tanımak istiyorum 😏', 'Bana kendinden bahsetsene 🥺']))
      .replace(/\{pozisyon\}/g, () => { const e = sample(likesInCats(ch, ['forward', 'backward', 'outercourse', 'eat']), 2); return e.length ? e.map(x => x.title).join(' ve ') : 'sürpriz pozisyonları'; })
      .replace(/\{fantezi\}/g, () => { const e = sample(likesInCats(ch, ['fantesy']), 2); return e.length ? e.map(x => x.title).join(' ve ') : 'bunu sana söylemem'; })
      .replace(/\{mod\}/g, () => { const e = sample(likesInCats(ch, ['mode']), 1); return e.length ? e[0].title : 'duruma göre'; })
      .replace(/\{cevap:([^}]+)\}/g, (a, k) => (BOT_ANS[k.trim()] || (() => ''))(ch, ctx));
  }
  // 📊 durum kartında karakterin ❤️ sevdiği · 💔 sevmediği · ✅ izin verdiği · 🚫 izin vermediği olayları (özet, dokununca liste)
  const FEEL_ROWS = [['likes', '❤️', 'Sevdiği'], ['dislikes', '💔', 'Sevmediği'], ['allows', '✅', 'İzin verdiği'], ['denies', '🚫', 'İzin vermediği']];
  function feelBlock(ch) {
    const lists = FEEL_ROWS.map(([k, ic, lb]) => [ic, lb, feelEvents(ch[k] || [])]);
    if (!lists.some(([, , es]) => es.length)) return '';
    const open = !!(ui.stFeel && ui.stFeel.has(ch.id));
    return `<button type="button" class="st-feel${open ? ' on' : ''}" data-stfeel="${esc(ch.id)}">${lists.map(([ic, , es]) => `${ic} ${es.length}`).join(' · ')}<i>${open ? '▴' : '▾'}</i></button>`
      + (open ? `<div class="st-feels">${lists.filter(([, , es]) => es.length).map(([ic, lb, es]) => `<div class="st-fl"><small>${ic} ${lb}</small>${es.map(e => `<span class="st-fe${evCls(e)}"${evStyle(e)}>${evEmo(e)}${esc(e.title)}</span>`).join('')}</div>`).join('')}</div>` : '');
  }
  // olay mesajının metni sadece başlıksa ("🔥 Doggy") balonda tekrar yazılmaz
  const evDup = (text, title) => { const t = String(text || '').trim(), ti = String(title || '').trim(); return !!ti && (t === ti || (t.endsWith(' ' + ti) && t.length - ti.length <= 6)); };
  // 📈 değer değişimleri mesajlarda görünsün mü (⋯ Diğer → 📈, Ben → ⚙️; bu tarayıcıda)
  // 🎲 sonuç ikonu: 🎈 korunma (kondom olayı ya da şartı kondom), 👶 hamilelik (🌱 doğurganlıklı ya da Hamile değişimi), 🛡️ olmadı, gerisi 🎲
  const ocIcon = oc => /condom|kondom/i.test(`${oc.ev || ''} ${oc.blocked || ''} ${(oc.fallback || {}).why || ''}`) ? '🎈'
    : oc.fert != null || (oc.changes || []).some(x => lowTag(x.label).trim().endsWith('hamile')) ? '👶' : oc.blocked ? '🛡️' : '🎲';
  // 📈 değer değişimleri sadece ✏️ düzenleme modunda
  const chgOn = v => { try { if (v != null) localStorage.setItem('amor-stories:chg', v ? '1' : '0'); return editOn() && localStorage.getItem('amor-stories:chg') === '1'; } catch (e) { return false; } };
  const ocChips = (chs, fired) => !chgOn() ? '' : ((fired || []).length ? `<div class="oc-fires">${fired.map(f => `<div class="oc-fire">${esc(f)}</div>`).join('')}</div>` : '') + ((chs || []).length ? `<div class="oc-chgs">${chs.map(c => `<span class="oc-chg ${c.up ? 'up' : 'down'}"><i>${c.up ? '▲' : '▼'}</i><span><small>${esc(c.who)}</small><b>${esc(c.label)}</b></span><span class="oc-ft"><s>${esc(c.from || '—')}</s>→<em>${esc(c.to)}</em></span></span>`).join('')}</div>` : '');

  // Tek mesaj (gerekirse üstünde saat damgası). ctx: { list, group, speaker(m), query }
  function itemHtml(ctx, m, prev) {
    const { list } = ctx;
    const txt = s => highlight(s || '', ctx.query);
    // 🔗 kök karta toplanan zincir olayı ayrıca çizilmez
    if (ctx.merged && ctx.merged.has(m.id)) return '';
    let html = '';
    if (!prev || m.ts - prev.ts > 10 * 60 * 1000) html += `<div class="stamp">${fmtTime(m.ts)}</div>`;
    if (m.from === 'sys' && m.scene) {
      // 📍 mekan kartı; kind 'hint' = aynı yerde sıradaki an (küçük kart)
      const sc = m.scene, p = allPlaces().find(x => x.id === sc.place) || {}, hint = sc.kind === 'hint';
      return html + `<div class="scene-card g-${esc(groupOf(p))}${hint ? ' sc-hint' : ''}${evCls(sc)}"${evStyle(sc)} data-id="${m.id}">
        <div class="sc-ic">${sc.ev ? esc(sc.emojis || '📜') : hint ? '💡' : esc(sc.icon || '📍')}</div>
        <div class="sc-body"><small>${sc.ev ? `📜 Olay${sc.ev.trim() ? ' ' + esc(sc.ev) : ''}${sc.level ? ` · 📶 ${esc(sc.level)}` : ''} · ${esc(sc.icon || '')} ${esc(sc.name || '')}` : hint ? `İpucu · ${esc(sc.icon || '')} ${esc(sc.name || '')}` : '📍 Mekan'}</small>${hint ? '' : `<b>${esc(sc.name || 'Bir yerde')}</b>`}<span>${txt(m.text)}</span>${(sc.onChanges || []).length && chgOn() ? `<div class="evb-on sc-on"><small>⚡ Olunca</small>${ocChips(sc.onChanges)}</div>` : ''}${sc.outcome && (chgOn() || sc.outcome.text || sc.outcome.blocked || sc.outcome.fallback) ? `
          <div class="sc-out${sc.outcome.blocked ? ' blocked' : ''}"><div class="sc-out-h"><span class="ocb-dice">${ocIcon(sc.outcome)}</span>${sc.outcome.blocked ? 'Olmadı' : sc.outcome.fallback ? 'Sonuç · ⭐ varsayılan' : 'Sonuç'}${sc.outcome.pct < 100 && !sc.outcome.fallback ? ` <em>%${+sc.outcome.pct}</em>` : ''}</div>${sc.outcome.fallback ? `<div class="oc-miss">🛡️ <s>${esc(sc.outcome.fallback.text || 'Sonuç')}</s> <small>· 🔒 ${esc(sc.outcome.fallback.why)}</small></div>` : ''}${sc.outcome.text ? (sc.outcome.blocked ? `<p class="oc-no"><s>${txt(sc.outcome.text)}</s> <small>· olmadı, değer değişmedi</small></p>` : `<p>${txt(sc.outcome.text)}</p>`) : ''}${sc.outcome.blocked ? `<div class="oc-why">🔒 Şart tutmadı: ${esc(sc.outcome.blocked)}</div>` : ''}${ocChips(sc.outcome.changes, sc.outcome.fired)}</div>` : ''}</div></div>`;
    }
    // 📰 durum notu (stateStep): kesintiler gibi sys notu, çipler " · " ile; dokununca 📊 durum kartı
    if (m.from === 'sys' && m.st) return html + `<div class="sys st-sys" data-id="${m.id}" data-stnote="1" role="button" title="Dokun: 📊 durum kartı">${txt([m.text, ...(m.st.ch || [])].join(' · '))}</div>`;
    if (m.from === 'sys') return html + `<div class="sys" data-id="${m.id}">${txt(m.text)}</div>`;
    // 📈 değişimler gizliyken sadece değer değişimi olan "🎲 Sonuç" kartı görünmez
    if (m.oc && !chgOn() && !m.oc.blocked && !m.oc.fallback && (!m.text || m.text === '🎲 Sonuç')) return html;

    const cont = prev && prev.from === m.from && (prev.who || '') === (m.who || '') && !html;
    const o = m.reply && list.find(x => x.id === m.reply);
    const oName = o ? (o.from === 'me' ? userName() : o.from === 'her' ? ctx.speaker(o).name : 'Not') : '';
    const quote = m.reply ? `<div class="quote" data-q="${esc(m.reply)}"><b>${esc(oName)}</b><span>${o ? esc(preview(o)) : 'Silinmiş mesaj'}</span></div>` : '';
    const body = m.tph ? phCard(m.tph, m.text, m.from === 'her' ? ctx.speaker(m) : null) : m.type === 'photo'
      ? `<img class="ph" src="${esc(m.src)}" alt="">${m.text ? `<div class="cap">${txt(m.text)}</div>` : ''}`
      : txt(m.text);
    const react = m.react ? `<span class="react">${m.react}</span>` : '';
    // Efekt: baloncuk efekti sınıf olarak, ekran efekti dokununca yeniden oynayan bir rozet olarak
    const fx = effectOf(m, ctx.sid(m));
    const fxTag = fx && isScreenFx(fx) ? `<button type="button" class="fx-tag" aria-label="Efekti oynat">${fxById(fx).icon}</button>` : '';
    // 📜 olay mesajı ve 🎲 sonuç mesajı kendi kart görünümüyle
    const ev = m.evc, oc = m.oc;
    // ⚡ eşik kartları ("⚡ 🥴 Zevk 🙋 ≥ 80"): düzenleme modu kapalıyken çizilmez, zincirde de görünmez
    const trgEv = x => /^⚡/.test(String((x || {}).title || ''));
    if (ev && !editOn() && trgEv(ev)) return html;
    // 🔗 an kartı: kök olay + zincirdekiler tek kartta; başlık en güçlü olay (boşalma / orgazm), metin onun, değişimler tek satırda
    const kids = ((ev && ctx.chains && ctx.chains.get(m.id)) || []).filter(k => editOn() || !trgEv(k.evc));
    const peak = x => { const e = allEvents().find(y => y.id === x.ev); return e && (low(e.title) === 'orgazm' || (e.tags || []).some(t => low(t) === 'boşalma')); };
    const main = kids.length ? [m, ...kids].find(peak) || m : m, mev = main.evc || ev;
    const whyL = w => String(w || '').replace(/^⚡\s*/, '').replace(/^[^·]*·\s*/, '').replace(/\s*→.*$/, '');
    const steps = kids.map(k => `${k.evc.why === 'band' ? '<i>·</i>' : `<i>➜</i>${k.evc.why && k.evc.why !== 'next' && editOn() ? `<span>⚡ ${esc(whyL(k.evc.why))}</span><i>➜</i>` : ''}`}<span>${esc(k.evc.emojis || '📜')} ${esc(k.evc.title || '')}</span>`).join('');
    const chg = [...(ev && ev.changes || []), ...kids.flatMap(k => k.evc.changes || [])];
    // ✨ yeni olay kartında küçük animasyon: 💦 boşalma / 🔥 sert Mode ve fanteziler / ❤️ Foreplay ve orgazm
    const efk = ev && Date.now() - (main.ts || 0) < 6000 && evFxKind(main.ev);
    if (efk === 'drop' && !FLASHED.has(main.id)) { FLASHED.add(main.id); setTimeout(() => stateFx('finish'), 80); }
    // 🌐 balon dili (kayıt Türkçe kalır; js/i18n.js): uygulama Türkçeyse hepsi Türkçe; İngilizceyse yabancı karakterde İngilizce, Türk karakterde Türkçe. Senin mesajında sadece olay mesajlarım (m.ml)
    const blang = Stories.I18n.lang() !== 'en' ? '' : m.from === 'her' ? adLang(ctx.speaker(m)) : m.ml || '';
    const efx0 = m.effect === 'none' ? null : emojiFxOf(m.text);
    // 📜 olay: mesaj balonu değil, mekan kartı gibi ortada; altında olayın kısa açıklaması (yoksa olay metni)
    // 🍒🍑 sıkma / şaplak kartında onun bedenine göre bir cümle (tekli sohbette)
    const szC = ev && !ctx.group && ctx.speaker ? ctx.speaker({ from: 'her' }) : null, szN = szC ? szNote(szC, allEvents().find(y => y.id === main.ev), main.id) : '';
    const szT = szN ? `<small class="sz-note">${esc(szN)}</small>` : '';
    if (ev) {
      const dsc = szFill(String((allEvents().find(y => y.id === main.ev) || {}).desc || '').trim(), szC);
      const cls0 = `${m.react ? ' reacted' : ''}${ctx.query && (m.text || '').toLocaleLowerCase('tr').includes(ctx.query) ? ' hit' : ''}${fx && !isScreenFx(fx) ? ` fx fx-${fx}` : ''}${efx0 ? ` efx efx-${efx0}` : ''}`;
      return html + `<div class="scene-card ev-card${isHex(mev.color) ? ' has-color' : ''}${efk ? ' evfx evfx-' + efk : ''}${cls0}"${isHex(mev.color) ? ` style="--evc:${esc(mev.color)}"` : ''} data-id="${m.id}">${efk ? `<span class="evfx-p" aria-hidden="true">${Array.from({ length: 7 }, (_, i) => `<i style="--i:${i}">${EVFX[efk]}</i>`).join('')}</span>` : ''}
        <div class="sc-ic">${esc(mev.emojis || '📜')}</div>
        <div class="sc-body">${ev.prev || kids.length ? `<div class="evb-chain">${ev.prev ? `<span>${esc(ev.prev.emo)} ${esc(ev.prev.t)}</span><i>➜</i>` : ''}<span>${esc(ev.emojis || '📜')} ${esc(ev.title || '')}</span>${steps}</div>` : ''}<small>📜 Olay${(mev.tg || ev.tg) ? ` · ${esc(mev.tg || ev.tg)}` : ''}${kids.length ? ` · 🔗 ${kids.length + 1} an` : ''}${mev.sub ? ` · 🪜 ${esc(mev.sub)}` : ''}${mev.level ? ` · 📶 ${esc(mev.level)}` : ''}</small><b>${esc(mev.title || '')}</b>${dsc ? `<span>${txt(dsc)}</span>` : evDup(main.text, mev.title) ? '' : `<span>${main === m ? body : txt(main.text)}</span>`}${szT}${chg.length && chgOn() ? `<div class="evb-on sc-on"><small>⚡ Olunca</small>${ocChips(chg)}</div>` : ''}${react}${fxTag}</div></div>`;
    }
    // 🎲 düzenleme modu kapalı: sonuç kartı yok; metni varsa düz baloncuk (%, şart, değişim yok), olmayan / metinsiz sonuç hiç çizilmez
    const ocTxt = oc && m.text && m.text !== '🎲 Sonuç' && !oc.blocked;
    if (oc && !ev && !editOn() && !ocTxt) return html;
    const bubble = oc && !ev && !editOn() ? `<div class="bubble">${['👶', '🎈'].includes(ocIcon(oc)) ? ocIcon(oc) + ' ' : ''}${body}${react}${fxTag}</div>` : ev
      ? `<div class="bubble ev-bubble${efk ? ' evfx evfx-' + efk : ''}"${isHex(mev.color) ? ` style="--evc:${esc(mev.color)}"` : ''}>${efk ? `<span class="evfx-p" aria-hidden="true">${Array.from({ length: 7 }, (_, i) => `<i style="--i:${i}">${EVFX[efk]}</i>`).join('')}</span>` : ''}${ev.prev || kids.length ? `<div class="evb-chain">${ev.prev ? `<span>${esc(ev.prev.emo)} ${esc(ev.prev.t)}</span><i>➜</i>` : ''}<span>${esc(ev.emojis || '📜')} ${esc(ev.title || '')}</span>${steps}</div>` : ''}<div class="evb-h"><span class="evb-ic">${esc(mev.emojis || '📜')}</span><span class="evb-ti"><small>📜 Olay${(mev.tg || ev.tg) ? ` · ${esc(mev.tg || ev.tg)}` : ''}${kids.length ? ` · 🔗 ${kids.length + 1} an` : ''}${mev.sub ? ` · 🪜 ${esc(mev.sub)}` : ''}${mev.level ? ` · 📶 ${esc(mev.level)}` : ''}</small><b>${esc(mev.title || '')}</b></span></div>${evDup(main.text, mev.title) ? '' : `<div class="evb-t">${main === m ? body : txt(main.text)}</div>`}${szT}${chg.length && chgOn() ? `<div class="evb-on"><small>⚡ Olunca</small>${ocChips(chg)}</div>` : ''}${react}${fxTag}</div>`
      : oc
        ? `<div class="bubble oc-bubble${oc.blocked ? ' blocked' : ''}"><div class="ocb-h"><span class="ocb-dice">${ocIcon(oc)}</span><small>${oc.blocked ? 'Olmadı' : oc.fallback ? 'Sonuç · ⭐ varsayılan' : 'Sonuç'}${oc.pct < 100 && !oc.fallback ? ` · %${+oc.pct}` : ''}${oc.fert != null ? ` · 🌱 %${oc.fert} doğurganlık` : ''}${oc.ev ? ` · ${esc(oc.ev)}` : ''}</small></div>${oc.fallback ? `<div class="oc-miss">🛡️ <s>${esc(oc.fallback.text || 'Sonuç')}</s> <small>· 🔒 ${esc(oc.fallback.why)}</small></div>` : ''}${m.text && m.text !== '🎲 Sonuç' ? (oc.blocked ? `<div class="ocb-t oc-no"><s>${body}</s> <small>· olmadı, değer değişmedi</small></div>` : `<div class="ocb-t">${body}</div>`) : ''}${oc.blocked ? `<div class="oc-why">🔒 Şart tutmadı: ${esc(oc.blocked)}</div>` : ''}${ocChips(oc.changes, oc.fired)}${react}${fxTag}</div>`
        : `<div class="bubble${m.type === 'photo' ? ' photo' : ''}${quote ? ' has-quote' : ''}"${blang ? ` data-lang="${blang}"` : ''}>${quote}${body}${m.bsc && scoreOn() ? `<small class="bot-sc">🎯 ${esc(m.bsc.n)} · ${m.bsc.f ? 'yedek' : `${+m.bsc.s} puan${m.bsc.l ? ' · 🔓 gevşek' : ''}`}</small>` : ''}${react}${fxTag}</div>`;
    const efx = m.effect === 'none' ? null : emojiFxOf(m.text);
    const cls = `${m.react ? ' reacted' : ''}${ctx.query && (m.text || '').toLocaleLowerCase('tr').includes(ctx.query) ? ' hit' : ''}${fx && !isScreenFx(fx) ? ` fx fx-${fx}` : ''}${efx ? ` efx efx-${efx}` : ''}`;
    if (m.from === 'her') {
      const ch = ctx.speaker(m);
      if (!ctx.group) return html + `<div class="msg her ${cont ? 'cont' : ''}${cls}" data-id="${m.id}">${avatar(ch, 36)}${bubble}</div>`;
      // Grup: ilk mesajda isim, baloncuk rengi için üyenin rengi
      const mc = ctx.memberColor && ctx.memberColor(ch);
      const name = cont ? '' : `<span class="who-name" style="color:${esc((mc || ch.colors)[0])}">${esc(ch.name)}</span>`;
      const bg = mc ? `linear-gradient(135deg,${mc[0]},${mc[1]})` : grad(ch);
      // 👯 grupta her mesajda yazanın ikonu görünür ("cont" sınıfı avatarı gizlerdi; isim yine sadece ilkinde)
      return html + `<div class="msg her${mc ? ' mc' : ''}${cls}" data-id="${m.id}" style="--who-bg:${esc(bg)}">${avatar(ch, 36)}<div class="col">${name}${bubble}</div></div>`;
    }
    return html + `<div class="msg me${cls}" data-id="${m.id}"><span class="seen">${ICON.check}</span>${bubble}</div>`;
  }

  const CHAT_WIN = 80;
  // ⚡ JSON kopyasından hızlı: yazılar (fotoğrafların base64'ü dahil) kopyalanmaz, paylaşılır
  const deepCopy = v => Array.isArray(v) ? v.map(deepCopy) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, deepCopy(x)])) : v;
  function drawMessages(ctx, cs, target) {
    const box = $('#msgs');
    if (!box) return;
    const msgs = ctx.list;
    // 🔗 zincir olayları kök kartlarına toplanır (kökü silinmişse kendi kartıyla kalır)
    const mIds = new Set(msgs.map(x => x.id));
    ctx.chains = new Map();
    msgs.forEach(x => { if (x.chain && x.evc && mIds.has(x.chain)) { if (!ctx.chains.has(x.chain)) ctx.chains.set(x.chain, []); ctx.chains.get(x.chain).push(x); } });
    ctx.merged = new Set([...ctx.chains.values()].flat().map(x => x.id));
    // ⚡ sadece son ctx.win mesaj çizilir (aramada hepsi); hedef / zincir kökü pencerenin dışındaysa pencere genişler
    ctx.win = ctx.win || CHAT_WIN;
    let start = ctx.query ? 0 : Math.max(0, msgs.length - ctx.win);
    if (start) {
      const idx = new Map(msgs.map((x, i) => [x.id, i]));
      if (target && idx.get(target) < start) start = idx.get(target);
      for (let i = start; i < msgs.length; i++) { const x = msgs[i]; if (ctx.merged.has(x.id) && idx.get(x.chain) < start) start = idx.get(x.chain); }
      ctx.win = Math.max(ctx.win, msgs.length - start);
    }
    // ⚡ artımlı çizim: her mesajın HTML'i öncekiyle aynıysa düğümü korunur; sadece yeni / değişen mesajlar DOM'a girer.
    // Kutuya dışarıdan eklenenler (yazıyor… göstergeleri vb.) eskisi gibi her çizimde atılır.
    const items = msgs.length
      ? [...(start ? [{ k: '\u0000older', h: `<button type="button" class="sys" data-older style="display:block;margin:6px auto;border:0;cursor:pointer">⬆️ Önceki mesajlar (${start})</button>` }] : []),
        ...msgs.slice(start).map((m, i) => ({ k: m.id, h: itemHtml(ctx, m, msgs[start + i - 1]) }))]
      : [{ k: '\u0000empty', h: `<div class="sys">${ctx.group ? 'Grupta' : `${esc(ctx.speaker({ from: 'her' }).name)} ile`} hikayeni yazmaya başla 💌<br>Alttaki avatara dokunarak kimin yazdığını değiştirebilirsin.</div>` }];
    const prevMc = !ctx.query && box._mc && box._mc.ctx === ctx ? box._mc.map : new Map();
    const tpl = document.createElement('template'), map = new Map(), fresh = [];
    items.forEach(it => {
      const old = prevMc.get(it.k);
      if (old && old.h === it.h) { map.set(it.k, old); return; }
      tpl.innerHTML = it.h;
      const nodes = [...tpl.content.childNodes];
      map.set(it.k, { h: it.h, nodes });
      fresh.push(...nodes);
    });
    let cur = box.firstChild;
    items.forEach(it => map.get(it.k).nodes.forEach(n => { if (n === cur) cur = cur.nextSibling; else box.insertBefore(n, cur); }));
    while (cur) { const nx = cur.nextSibling; cur.remove(); cur = nx; }
    box._mc = ctx.query ? null : { ctx, map };
    box.querySelectorAll('.target').forEach(x => x.classList.remove('target'));
    const older = box.querySelector('[data-older]');
    if (older) older.onclick = e => {
      e.stopPropagation();
      const h = box.scrollHeight, y = box.scrollTop;
      ctx.win += CHAT_WIN;
      drawMessages(ctx, cs, msgs[start] && msgs[start].id);
      box.scrollTop = box.scrollHeight - h + y;
    };
    if (cs && cs.mode) { const t = box.querySelector(`[data-id="${cs.mode.id}"]`); if (t) t.classList.add('target'); }
    const t = target && box.querySelector(`[data-id="${target}"]`);
    if (t) t.scrollIntoView({ block: 'center' });
    else if (!ctx.query) {
      box.scrollTop = box.scrollHeight;
      // fotoğraflar sonradan yüklenip yüksekliği değiştirince yine en alta in
      fresh.forEach(n => n.nodeType === 1 && n.querySelectorAll('img.ph').forEach(img => img.addEventListener('load', () => { box.scrollTop = box.scrollHeight; }, { once: true })));
    }
  }

