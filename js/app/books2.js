  BOOKS.push({ id: 'yeni', icon: '✨', title: 'Carmen 2.0 Yenilikleri', sub: 'yeni iltifatlar, teklifler, sevişme ve sonrası, sade sohbet', chips: ['kitapçık', 'yeni'], chapters: [
    { icon: '🎉', title: 'Carmen 2.0', sub: 'neler değişti', get body() { return `
      <p>Bu kitapçık Carmen 2.0 ile gelenleri anlatır. Karakterler artık sohbetin <b>başını ve sonunu</b> da konuşuyor: iltifat, özlem, buluşma, öpücük, masaj, banyo, yatak, sevişirken soru ve sevişme sonrası.</p>
      <ul><li><b>${C2_RULES().length} yeni bot kuralı</b>. Çoğu var olan konuşmalara yeni kişilikler ekler: <b>Kıskanç</b>, <b>Sakin</b>, <b>Gergin</b>, Asi, Neşeli, Özgüvenli…</li>
        <li><b>🎂 Yaşa göre cevap</b>: karakter senden (~20) küçük mü büyük mü, ona göre konuşur.</li>
        <li><b>🪄 Yeni otomatik ekler</b> (Gergin "Şey…" diye başlar, Kıskanç arada "Sadece benimsin, değil mi?" diye yazar, olgun karakter "Tatlım," der).</li>
        <li><b>Sade araç çubuğu</b>: altta 4 araç kaldı, ⋯ Diğer başlıklara bölündü.</li>
        <li><b>15 yeni olay</b>: Standing Missionary, kıyafetli sürtme (Dry Missionary / Dry Doggy / Dry Creampie), 👗 giyinikken boşalma (Dressed Tit / Ass / Leg Cumshot, kıyafete göre cevap), 💆 Massage kategorisi ve 👅 yalama olayları.</li>
        <li><b>💥 Ses efektleri</b>: pozisyonda ten tene çarpma, boşalmada fışkırma sesi.</li>
        <li><b>⚖️ Kilo</b>: Oluştur'da yeni özellik; göğüs / kalça bedeni kiloya uyar, pozisyon ve boşalmalarda kiloya göre cevap.</li>
        <li><b>👑 Baskınlık</b>: Oluştur'da Submissive / Switch / Dominant; emirlerine itaat eder ya da kafa tutar, Dominant sana emreder (Strap-On dahil). Yeni 👑 Femdom olayları.</li>
        <li><b>💼 Meslek grupları</b>: Oluştur'da meslek 10 genel gruptan seçilir; karakter mesleğinden bahseder, işte ne yaptığını anlatır.</li>
        <li><b>📜 Olay rehberi</b> (🧭 CarmenGuide → 📜 Olay rehberi): her olay nasıl tetiklenir (elle, komut, karakterin sorusu, Lia); 🔍 olay adını yazıp bul.</li></ul>
      <p>Yeni kurallar Bot editöründe "Carmen 2.0" notuyla görünür.</p>`; } },
    { icon: '⚖️', title: 'Kilo', sub: 'Weight özelliği, beden uyumu, kiloya göre cevap', body: `
      <p>Oluştur'da Experience / Pussy / Anal Size'ın yanına <b>⚖️ Weight</b> geldi (tek seçim): Very Thin, Thin, Slim, Average, Curvy, Chubby, Overweight. 🎲 Rastgele ve 🧬 Klonla → 📏 Farklı beden de kiloyu seçer.</p>
      <p><b>Beden kiloya uyar</b>: hazır kurallar her zaman geçerlidir; uymayan beden Oluştur'da seçilemez, kilo değişince uymayan beden çıkarılır, 🎲 rastgele hiç seçmez.</p>
      <table class="bk-t"><tr><th>Kilo</th><th>🚫 Olamaz</th></tr>
        <tr><td>Very Thin</td><td>Boob 90, 95 · Butt L, XL</td></tr>
        <tr><td>Thin</td><td>Boob 95 · Butt XL</td></tr>
        <tr><td>Slim · Average</td><td>serbest</td></tr>
        <tr><td>Curvy</td><td>Boob 70 · Butt XS</td></tr>
        <tr><td>Chubby</td><td>Boob 70, 75 · Butt XS, S</td></tr>
        <tr><td>Overweight</td><td>Boob 70, 75, 80 · Butt XS, S, M</td></tr></table>
      <p><b>Kiloya göre cevap</b> (Average hariç): pozisyonda, senin boşalmanda ve onun orgazmında bazen bir baloncuk daha gelir. Pozisyona göre değişir: üstte (Cowgirl), kaldırma / kucak (Standing, Lap), arkadan (Doggy), önden (Missionary).</p>
      ${bkChat('⚖️ Kilolu karakter', [['note', 'Weight: Chubby · Cowgirl'], ['her', 'Üstündeyken seni ezmiyorum değil mi? 🙈'], ['note', 'Weight: Very Thin · Standing'], ['her', 'Kaldır beni, zaten tüy kadarım 😈'], ['note', 'Güvensiz ve kilolu karakter bazen sorar'], ['her', 'Kilolu halimi beğeniyor musun gerçekten? 🥺']])}
      <p>Profil kartında ⚖️ kilo görünür; Carmen.com profilinde kg boy ve kiloya göre hesaplanır, vücut tipi kiloyu yazar (Zayıf, Balık etli, Tombul…). Bot kurallarında özellik şartı olarak <i>Weight: Chubby</i> da kullanılabilir.</p>` },
    { icon: '💼', title: 'Meslekler', sub: 'genel meslek grupları, mesleğe göre konuşma', get body() { return `
      <p>Oluştur → 📍 Şehir ve meslek'te serbest yazı yerine <b>${Stories.Pools.jobGroups.reduce((a, g) => a + g.jobs.length, 0)} meslek</b> düğmesi var, ${Stories.Pools.jobGroups.length} genel grupta. 🎲 önce yaşa uygun bir grup, sonra o gruptan bir meslek seçer (gruplar eşit gelir). Eski karakterlerin listede olmayan meslekleri anahtar kelimeyle en yakın gruba bağlanır.</p>
      <table class="bk-t"><tr><th>Grup</th><th>Meslekler</th><th>Yaş</th></tr>
        ${Stories.Pools.jobGroups.map(g => `<tr><td>${g.ic} <b>${esc(g.name)}</b></td><td>${g.jobs.map(esc).join(', ')}</td><td>${g.min ? g.min + '+' : ''}${g.max ? '≤ ' + g.max : ''}</td></tr>`).join('')}</table>
      <p><b>Mesleğe göre konuşur</b>: normal sohbette arada bir mesleğinden bahseder. İş, mesai, nöbet, vardiya ya da "ne yapıyorsun" yazınca daha sık; bazen o an işte ne yaptığını söyler. Olaylarda, sevişirken ve soru cevaplarında araya girmez. <code>{cevap:meslek}</code> da gruba göre cevap verir.</p>
      ${bkChat('💼 Mesleğe göre', [['note', 'Hemşire · "ne yapıyorsun?"'], ['her', 'Şu an nöbetteyim 🩺'], ['note', 'Polis · normal sohbet'], ['her', 'Kelepçelerim hâlâ belimde 😏'], ['note', 'Barista · "çok yoruldum bugün"'], ['her', 'Vardiya bitti, ayaklarım ağrıyor ☕']])}
      <p>🧪 Bot deneyinde 🧬 Özellikler → 💼 Meslek seçip mesaj yazınca mesleğine göre gelebilecek bütün baloncuklar görünür.</p>
      <p>💼 CarmenJobs ilanları ve rol fantezileri de bu mesleklerden gelir.</p>`; } },
    { icon: '🧰', title: 'Sade sohbet', sub: 'araç çubuğu ve ⋯ Diğer', body: `
      <p>Sohbetin altında artık yalnızca <b>📷 Fotoğraf · 📜 Olay · 📍 Mekan · 😊 Emoji · ⋯ Diğer</b> var. Geri kalan her şey ⋯ Diğer'de, başlıklar altında:</p>
      <table class="bk-t"><tr><th>Başlık</th><th>Araçlar</th></tr>
        <tr><td>✍️ Yaz</td><td>📝 Not, ✨ Efekt, ⇄ Sırayla, 🎭 Role-play, 📱 Kesintiler</td></tr>
        <tr><td>🎨 Görünüm ve ses</td><td>🎨 Tema, 🎵 Müzik, 🎼 Moda göre müzik, 🔔 Efekt sesleri, 💥 Ses efektleri, 🗺️ Mekan kartları</td></tr>
        <tr><td>💡 Yardımcılar</td><td>💡 Lia önerileri, ⚡ Kısayollar, 📈 Değer değişimleri, 🎯 Bot puanları, 💁‍♀️ Yardım, 🙈 Patron geldi</td></tr></table>
      <p>Bir araç seçince (Not, Efekt, Tema…) menü kendiliğinden kapanır; açıp kapatılan ayarlarda (Lia, Kısayollar…) açık kalır, birkaçını art arda değiştirebilirsin.</p>` },
    { icon: '💐', title: 'Yeni iltifatlar', sub: 'göz, gülüş, saç, ses, eller', body: `
      <p>"Güzelsin", "harikasın" gibi iltifatlara artık <b>Kıskanç, Sakin, Gergin, Asi, Neşeli ve Özgüvenli</b> karakterler de kendi tarzında cevap verir.</p>
      <table class="bk-t"><tr><th>Kişilik</th><th>"Çok güzelsin" →</th></tr>
        <tr><td>Kıskanç</td><td>"Bunu başkalarına da söylüyor musun? Söyleme."</td></tr>
        <tr><td>Sakin</td><td>"Yavaş söyle. Tadını çıkarmak istiyorum."</td></tr>
        <tr><td>Gergin</td><td>"Ah- şey- saçım dağınık ama, emin misin? 😅"</td></tr>
        <tr><td>Asi</td><td>"Bunu yüzüme söyle, mesajla olmaz 🔥"</td></tr></table>
      <p>Bedenin yeni yerlerine iltifat: <b>gözlerin, gülüşün / gamzelerin, saçların, sesin, ellerin</b> + güzel / harika / büyüleyici…</p>
      <table class="bk-t"><tr><th>Mesaj</th><th>Örnek cevap</th></tr>
        <tr><td>"gözlerin çok güzel"</td><td>*bakışını kaçırmadan sana kilitlenir* Şimdi de kaçabilir misin bakalım</td></tr>
        <tr><td>"gülüşün harika"</td><td>Gülüşümün sebebi şu an mesaj yazıyor</td></tr>
        <tr><td>"sesin çok güzel"</td><td>*kulağına eğilir, fısıldar* Böyle mi? {sen}…</td></tr></table>` },
    { icon: '🥺', title: 'Özlem ve buluşma', sub: 'özledim, görüşelim', body: `
      <p>"Özledim" ve "buluşalım / görüşelim / gel" mesajlarına kişiliğe göre cevaplar geldi:</p>
      <table class="bk-t"><tr><th>Kişilik</th><th>Özledim</th><th>Buluşalım</th></tr>
        <tr><td>Kıskanç</td><td>Özledin ama kiminleydin bütün gün? Anlat.</td><td>–</td></tr>
        <tr><td>Alaycı</td><td>Ooo, nihayet aklına geldim demek 🙄</td><td>–</td></tr>
        <tr><td>Soğuk</td><td>Gel o zaman.</td><td>Dokuz. Gecikme.</td></tr>
        <tr><td>Şımarık</td><td>Özlediysen kanıtla: tatlı, çiçek, öpücük 🎀</td><td>Tatlı getirirsen evet…</td></tr>
        <tr><td>Gergin</td><td>Bütün gün telefona baktım</td><td>Ne giysem diye şimdiden panik oldum</td></tr>
        <tr><td>Flörtöz</td><td>–</td><td>Şarap bende, sen gelmeyi getir 🍷</td></tr></table>
      <p>🪄 Karakter "özledim" derse %40 ihtimalle arkasından "Ne zaman geliyorsun?" gibi ayrı bir mesaj gelir; buluşmadan söz ederse "Bekliyorum 🕯️".</p>` },
    { icon: '💋', title: 'Öpücük, masaj, banyo, yatak', sub: 'teklifler', body: `
      <ul><li><b>Beni öp</b>: Kibirli ("Öpücüğümü hak ettin mi? …Peki, yanağına."), Asi, Flörtöz, Soğuk, Romantik, Şımarık ve Gergin cevaplar.</li>
        <li><b>Masaj</b> ("masaj yapayım", "sırtını ovayım"): "*yüzüstü uzanır, sırtını açar* Yağ çekmecede". Utangaç ve Flörtöz sürümleri var.</li>
        <li><b>Banyo / duş / küvet / jakuzi</b>: "Köpüğü ben hazırlarım, mumları sen yak 🛁🕯️". Utangaç ve Flörtöz sürümleri var.</li>
        <li><b>Yatağa gel / yatakta uzan / koynuma gel</b>: "*yorganı açar* Senin tarafın soğuk, ısıt bakalım". Sakin ve Utangaç sürümleri var.</li></ul>
      <p><b>Yeni olaylarla bağlantı</b>: bu teklifler artık bot modunda bir olayı da başlatır (karakterin ❤️ sevdiği öne çıkar, 🚫 izin vermediği seçilmez):</p>
      <table class="bk-t"><tr><th>Teklif</th><th>Olay</th><th>Yeni cevap</th></tr>
        <tr><td>Beni öp</td><td>Kissing · Lick Neck</td><td>Romantik: "*boynunu uzatır* Buraya da bir tane 🌹"</td></tr>
        <tr><td>Masaj</td><td>Boob Grab · Ass Grab · Lick Back</td><td>"*yağı sırtına döker* Ellerin göğüslerime kayarsa… kızmam 😏"</td></tr>
        <tr><td>Banyo / duş</td><td>Boob Grab · Lick Neck · Standing Missionary</td><td>"Duşta beni duvara yaslarsan fayans soğuk ama sen sıcak olursun 😈"</td></tr>
        <tr><td>Yatağa gel</td><td>Dry Missionary · Dry Doggy · Lick Neck</td><td>"Yorganın altında üstüme sürtünmen… daha çıkarmadık bile 🥵"</td></tr></table>
      <p>📍 Mekan <b>banyo / duş</b> ya da <b>yatak</b> olunca yeni olayların kendi mekan cevapları var: duşta Standing Missionary "Sırtım ıslak fayansta…", yatakta Dry Missionary "Pijamalarla yorganın altında…", ayrıca masaj avuçlama, parmaklama ve yalama.</p>` },
    { icon: '🆕', title: 'Yeni olaylar', sub: 'Standing Missionary, Dry, Massage, yalama', body: `
      <table class="bk-t"><tr><th>Olay</th><th>Kategori</th><th>Ne olur</th></tr>
        <tr><td>🧱 Standing Missionary</td><td>🔥 Forward</td><td>Ayakta, sırtı duvara yaslı; onu kaldırıp zıplatırsın · 🏷️ vajinal → Vaginal Creampie</td></tr>
        <tr><td>👖 Dry Missionary</td><td>🍌 Outercourse</td><td>Missionary gibi ama kıyafetli; sadece sürtünme · 🏷️ kıyafet</td></tr>
        <tr><td>👖 Dry Doggy</td><td>🍌 Outercourse</td><td>Doggy gibi ama kıyafetli; arkadan sürtünme · 🏷️ kıyafet</td></tr>
        <tr><td>💦 Dry Creampie</td><td>💦 Cumming</td><td>Kendi pantolonunda boşalma; Dry pozisyonlarda Zevk eşiği dolunca kendiliğinden gelir</td></tr>
        <tr><td>👚 Dressed Tit Cumshot</td><td>💦 Cumming</td><td>O giyinikken göğüslerine boşalma · 🏷️ kıyafet</td></tr>
        <tr><td>👖 Dressed Ass Cumshot</td><td>💦 Cumming</td><td>O giyinikken kalçasına boşalma · 🏷️ kıyafet</td></tr>
        <tr><td>🦵 Dressed Leg Cumshot</td><td>💦 Cumming</td><td>O giyinikken bacaklarına boşalma · 🏷️ kıyafet</td></tr>
        <tr><td>💆 Boob Grab</td><td>💆 Massage</td><td>Arkadan sarılıp göğüslerini avuçlarsın · Uyarılma +10</td></tr>
        <tr><td>💆 Ass Grab</td><td>💆 Massage</td><td>Kalçasını avuçlarsın · Uyarılma +10</td></tr>
        <tr><td>💆 Vagina Fingering</td><td>💆 Massage</td><td>Vajinasını parmaklarsın · Uyarılma +20</td></tr>
        <tr><td>💆 Asshole Fingering</td><td>💆 Massage</td><td>Arka deliğini parmaklarsın · Uyarılma +15, biraz Acı</td></tr>
        <tr><td>👅 Lick Tits / Ass / Back / Legs / Neck / Feet</td><td>👅 Eat</td><td>Göğüs, kalça, sırt, bacak, boyun, ayak yalama · Uyarılma +10–15</td></tr>
        <tr><td>👋 Slap Ass</td><td>💋 Foreplay</td><td>Kalçaya şaplak · Uyarılma +8, biraz Acı · 🏷️ kalça · 💥 şaplak sesi</td></tr>
        <tr><td>👋 Slap Boob</td><td>💋 Foreplay</td><td>Memelere şaplak · Uyarılma +8, biraz Acı · 🏷️ göğüs · 💥 şaplak sesi</td></tr></table>
      <p><b>Bot cevapları</b>: her olayın kendi cevapları var; Boob Grab ve Ass Grab büyük / küçük beden için, Vagina Fingering bakire karakter için ayrı konuşur. Kıyafetli pozisyonda bitirince "Taytımın içine kadar işledi 😩" gibi pozisyona özel boşalma cevabı gelir.</p>
      <table class="bk-t"><tr><th>Komut</th><th>Olay</th></tr>
        <tr><td>duvara yasla · beni kaldır</td><td>Standing Missionary</td></tr>
        <tr><td>kıyafetin üstünden sürt · çıkarmadan sürtün</td><td>Dry Missionary / Dry Doggy</td></tr>
        <tr><td>parmaklayayım · götüne parmak</td><td>Vagina / Asshole Fingering</td></tr>
        <tr><td>göğsünü / kalçanı / sırtını / bacağını / boynunu / ayağını yalayayım</td><td>Lick Tits / Ass / Back / Legs / Neck / Feet</td></tr>
        <tr><td>kalçana şaplak atayım · şaplak</td><td>Slap Ass</td></tr>
        <tr><td>memene şaplak atayım</td><td>Slap Boob</td></tr></table>
      <p>Şaplaklarda dolgun / küçük kalça ve büyük / küçük göğüs için ayrı cevaplar, Utangaç ve Asi karakterler için kendi tepkileri var.</p>
      <p><b>👗 Dressed boşalmalar</b>: Dressed Tit / Ass / Leg Cumshot'ta olayın cevabının ardından karakter o bölgede en üstte <b>ne giyiyorsa</b> ona göre bir cümle daha söyler (göğüs: elbise → üst → sütyen · kalça: elbise → alt → tanga · bacak: çorap → alt → elbise). Her kıyafetin kendi cümleleri var: "Beyaz gömleğim sırılsıklam, şimdi tamamen transparan 🙈💦", "File çorabımın deliklerinden tenime süzüldü 🥵💦", "Lateksin üstünde parlıyor, akıp gidiyor 😏💦". O bölgede çıplaksa bu cümle gelmez.</p>` },
    { icon: '🔥', title: 'Sevişirken', sub: 'hoşuna gidiyor mu, devam et, sesini duymak', body: `
      <p>Bunlar yalnızca sohbette bir pozisyon ya da fantezi sürerken çalışır (🔥 sevişme anı).</p>
      <table class="bk-t"><tr><th>Mesaj</th><th>Örnek cevap</th></tr>
        <tr><td>"hoşuna gidiyor mu", "böyle mi", "acıtıyor mu"</td><td>Hoşuma gitmek ne kelime… Aklım gitti 😮‍💨 · Utangaç: *yüzünü omzuna gömer* · Alaycı: "Anket mi yapıyoruz şu an?"</td></tr>
        <tr><td>"devam et", "durma"</td><td>Yeni kişilikler: Kibirli ("Bunu istemeni bekliyordum 💅"), Soğuk ("Sus. Hissedersin."), Flörtöz, Asi, Şımarık, Utangaç</td></tr>
        <tr><td>"adımı söyle", "inlesene", "fısılda"</td><td>*kulağına eğilir, adını fısıldar* {sen}… · yeni: "{sen}! Ahh… {sen}!"</td></tr>
        <tr><td>"kıyafetini çıkar", "soyun", "tayt"</td><td>Yeni: "Taytım zaten sırılsıklam, çıkarsak da olur 💦" · "*eteğini beline toplar* Bu kadarı yeter şimdilik"</td></tr></table>
      <p>Her konuşmaya yeni cevaplar eklendi (ör. hoşuna gidiyor mu: "Hoşuma gitmeseydi bacaklarım böyle sarılır mıydı? 😩", Asi devam: "Duvarı yıkana kadar durmuyorum 🔥").</p>` },
    { icon: '🌙', title: 'Sonrası', sub: 'nasıldı, sarıl, burada kal', body: `
      <p>Biri boşaldıktan ya da orgazm olduktan hemen sonra karakter "sonrası" moduna geçer:</p>
      <table class="bk-t"><tr><th>Mesaj</th><th>Örnek cevap</th></tr>
        <tr><td>"nasıldı", "beğendin mi", "iyi miydim"</td><td>Nasıldı mı? Bacaklarım hâlâ bana ait değil · Alaycı: "Fena değildi 🙄… Tamam, muhteşemdi." · Kıskanç: "Bunu sadece benimle yapıyorsun. Söz ver."</td></tr>
        <tr><td>"sarıl", "burada kal", "su ister misin", "iyi misin"</td><td>Bu gece burada kal. Sabah kahve benden ☕ · Sakin: *saçlarını okşar* · Soğuk: *sırtını döner ama elini bırakmaz*</td></tr>
        <tr><td>"bir daha", "tekrar", "ikinci raunt"</td><td>Yeni: "Nefesimi bir toparlayayım… sonra evet 😮‍💨" · "Duşta mı devam edelim? 🫧"</td></tr>
        <tr><td>"kıyafetin ıslandı", "leke", "çarşaf"</td><td>Yeni: "Bu lekeyi nasıl açıklayacağım? 🙈" · "Bir dahakine en baştan çıkaralım, söz mü? 💦"</td></tr>
        <tr><td>"temizlenelim", "havlu", "duş alalım"</td><td>Yeni: "Birlikte duşa girelim, sırtımı sen yıkarsın 🫧"</td></tr>
        <tr><td>"komşular duydu", "çok ses çıkardık"</td><td>Yeni: "Duydular kesin 🙈 yarın asansörde göz göze gelmeyeceğim"</td></tr></table>
      <p>"Nasıldı" ve "sarıl" konuşmalarının bütün kişilik sürümlerine de yeni cevaplar eklendi.</p>` },
    { icon: '💥', title: 'Ses efektleri', sub: 'ten tene çarpma, boşalma sesi', body: `
      <p>⋯ Diğer → 🎨 Görünüm ve ses → <b>💥 Ses efektleri</b> ile açılıp kapanır (Ayarlar'da da var). 🔔 Efekt seslerinden ayrıdır; dosya yok, sesler tarayıcıda üretilir.</p>
      <table class="bk-t"><tr><th>Ne zaman</th><th>Ses</th></tr>
        <tr><td>🔥 Forward / 🍑 Backward pozisyon</td><td>Ten tene çarpma: art arda boğuk şaplaklar. Son 💥 Mode Rough / Brutal ise hızlı ve sert (7 vuruş), Gentle ise yavaş ve yumuşak (3 vuruş).</td></tr>
        <tr><td>💦 Boşalma olayları ve Squirt</td><td>Birden gelen, kıvamlı fışkırma: her atım bir öncekinden zayıf, 4 atım.</td></tr></table>` },
    { icon: '👑', title: 'Hükmetmek ve sahiplenmek', sub: 'diz çök, bana bak, iyi kız, ceza, emret, benimsin', body: `
      <p>Çoğu söz üç farklı anda farklı cevap alır: <b>sohbette</b>, <b>🔥 sevişirken</b> ve <b>🌙 sonrasında</b>. Kişiliğe göre de değişir: Utangaç ve Flörtöz itaat eder, Asi ve Kibirli kafa tutar.</p>
      <table class="bk-t"><tr><th>Mesaj</th><th>Sohbette</th><th>Sevişirken / sonra</th></tr>
        <tr><td>"diz çök"</td><td>Diz çöktüm… şimdi? · Asi: "Önce sen 😈"</td><td>Dizlerim titriyor zaten, kolay oldu 😩</td></tr>
        <tr><td>"bana bak", "gözlerime bak"</td><td>*çenesini kaldırır* Bakıyorum. · Utangaç: *bir saniye bakar, hemen kaçırır*</td><td>Bakarken gelirsem suç senin</td></tr>
        <tr><td>"kıpırdama", "izin vermedim", "bekle"</td><td>*nefesini tutar, heykel gibi durur* · Asi: *bilerek kıpırdar* Ups 😈</td><td>Durmak mı? Şimdi mi? Bu işkence 😩</td></tr>
        <tr><td>"ellerini bağlayacağım", "gözlerini bağla"</td><td>*bileklerini uzatır* Sıkı mı olsun, gevşek mi?</td><td>Gözlerim kapalı… her dokunuşun iki kat 🥵</td></tr>
        <tr><td>"iyi kız", "aferin", "uslu ol"</td><td>Bir daha söyle… · Kibirli: "Ben mükemmel kızım." · Şımarık: "Hediyem nerede? 🎀"</td><td>Senin iyi kızınım… durma · sonra: İyi miydim gerçekten?</td></tr>
        <tr><td>"ceza", "cezalandıracağım", "yaramaz"</td><td>Köşede mi durayım, kucağına mı yatayım? · Alaycı: "Ceza yönetmeliği var mı?"</td><td>Cezam bu kadar güzelse… daha da kötü olacağım</td></tr>
        <tr><td>"bana efendim de", "sahibim de"</td><td>Emrinizdeyim efendim 😌 · Kibirli: "Bana hanımefendi diyeceksin."</td><td>Lütfen efendim, durmayın</td></tr>
        <tr><td>"emret", "ne istersen yaparım", "emrindeyim"</td><td>Roller değişir: "İlk emrim: beni öp." · Kibirli: "Ayakkabılarımı çıkar."</td><td>Ben gelmeden sakın bitirme</td></tr>
        <tr><td>"kontrol bende", "dediğimi yap"</td><td>*ellerini kaldırır* Sende. · Asi: *seni sırt üstü itip üstüne çıkar*</td><td>Ritmi sen seç, ben sadece hissedeyim</td></tr>
        <tr><td>"tasma", "gerdanlık"</td><td>*boynunu açar* Tak. · Asi: "İpini ben tutarım"</td><td>–</td></tr>
        <tr><td>"iz bırak", "damgala"</td><td>*boynunu uzatır* Buraya. Herkes görsün. · Kıskanç: "Ben de sende bırakacağım."</td><td>Isır… daha sert · sonra: Mor olmuş… çok güzel</td></tr>
        <tr><td>"yalvar bana"</td><td>Lütfen… {sen}, lütfen 🥺 · Asi ve Kibirli yalvarmaz</td><td>Yalvarıyorum… bitirmeme izin ver 😩</td></tr>
        <tr><td>"benimsin", "kimin olduğunu söyle"</td><td>Seninim… Ama sen de benimsin 🖤 · Soğuk: "Biliyorum."</td><td>Senin! Senin! Söyledim işte 🥵 · sonra: Az önce kanıtladık bence</td></tr></table>
      <h4>👑 Baskınlık (Dominance)</h4>
      <p>Oluştur'da yeni özellik: <b>Submissive · Switch · Dominant</b>. Kişilikten ayrıdır; emirlere tepkiyi ve kendisinin emir verip vermediğini belirler.</p>
      <table class="bk-t"><tr><th>Sen emredersin</th><th>Submissive</th><th>Switch</th><th>Dominant</th></tr>
        <tr><td>"soyun", "şunu iç", "buraya gel", "diz çök", "yat", "dön", "kıpırdama", "bana bak", "aç", komutlar</td><td>İtaat eder: "Emredersin 🥺", *kadehi bir dikişte bitirir*</td><td>Oynar: "Bu seferlik dediğin olsun 😏"</td><td>%55 kafa tutar, olay olmaz: "Önce sen soyun. Yavaşça. İzliyorum 👑"; ardından çoğu zaman sana emreder. Yoksa "Bu seferlik izin veriyorum"</td></tr></table>
      <p>"Şunu iç", "kadehini iç" → 🍷 Drinks'ten bir içki olur. "Beni öp", "sarıl", "daha sert / yavaş" rica sayılır, kafa tutulmaz.</p>
      <p><b>O emreder</b> (Dominant olaydan sonra %35, sevişirken %20; Switch olaydan sonra %15). Evet dersen olay olur, hayır dersen zorlamaz, geri adım atar ("Hayır mı? Peki… bu seferlik affettim 😏").</p>
      <table class="bk-t"><tr><th>Emri</th><th>Evet → olay</th></tr>
        <tr><td>"Çok azdım, hadi gir artık 😈"</td><td>Missionary / Cowgirl / Doggy</td></tr>
        <tr><td>"Sırt üstü yat. Üstüne çıkıyorum 👑"</td><td>Cowgirl / Reverse Cowgirl</td></tr>
        <tr><td>"Uzan. Yüzüne oturacağım, kıpırdama"</td><td>Facesitting / Face Smothering</td></tr>
        <tr><td>"Diz çök ve beni yala. Şimdi."</td><td>Cunnilingus</td></tr>
        <tr><td>"Ayaklarımı öp"</td><td>Foot Worship</td></tr>
        <tr><td>"Yere uzan. Ayağımı göğsüne basacağım" (Dominant)</td><td>Trampling</td></tr>
        <tr><td>"Ayağımla aletini ezeceğim, hafifçe" (Dominant)</td><td>Cock Crush</td></tr>
        <tr><td>"Ben söylemeden boşalmak yok" (Dominant, Zevk 40+)</td><td>Death Grip / Holding</td></tr>
        <tr><td>"Kıpırdama. Avucumda ne kadar sertleşeceksin, göreceğiz"</td><td>Cock Squeeze / Ball Squeeze</td></tr>
        <tr><td>"Bacaklarını aç. Taşakların artık bende" (Dominant)</td><td>Ball Squeeze / Ball Crush</td></tr>
        <tr><td>"Bugün roller değişiyor… strap-on'umu getirdim" (Dominant + Experience Much / A lot / Great ya da Şehvet 60+)</td><td>Strap-On</td></tr>
        <tr><td>Bitişten sonra: "Bitti mi sandın? Ben daha bitmedim" (Dominant)</td><td>Cowgirl / Facesitting / Face Smothering</td></tr></table>
      <p><b>Boşalmanı engeller</b>: sevişirken "boşalıcam", "geliyorum", "az kaldı" dersen Dominant %45 izin vermez: önden / arkadan pozisyonda seni içinden çıkarır (Orgasm Denial), diğerlerinde bütün gücüyle sıkar (Death Grip).</p>
      <p>Yeni 👑 <b>Femdom</b> kategorisi: Strap-On, Trampling, Cock Crush, Cock Squeeze, Ball Squeeze, Ball Crush, Death Grip, Orgasm Denial, Face Smothering, Foot Worship, Female Domination. Her birinin en az 10 cümlelik kendi cevabı var; Dominant buyurgan ("Ben izin verince nefes alırsın 👑"), diğerleri yeni deniyor gibi. 🚫 izin vermediği olay emirle de olmaz. 🧪 Bot deneyinde 👑 Dominance seçip emir yazınca ya da olay seçince bütün ihtimaller görünür.</p>` },
    { icon: '🎂', title: 'Yaşa göre cevap', sub: 'yaşıt, yirmili, otuzlu, olgun', body: `
      <p>Sen (kullanıcı) yaklaşık <b>20 yaşında</b> sayılırsın. Karakterin profilindeki 🎂 yaşa göre bot ona kendiliğinden bir <b>yaş özelliği</b> verir; kişilik gibi çalışır:</p>
      <table class="bk-t"><tr><th>Yaş</th><th>Özellik</th><th>Tavrı</th></tr>
        <tr><td>18–22</td><td>Yaş: Genç</td><td>Yaşıtın: okul, ev arkadaşı, "yaa", "cidden", 😭😆</td></tr>
        <tr><td>23–29</td><td>Yaş: Yirmili</td><td>Biraz büyük: iş, kendi evi, arabası; "tatlım"</td></tr>
        <tr><td>30–39</td><td>Yaş: Otuzlu</td><td>Deneyimli, kendinden emin, öğretir: "genç adam", "acele etme"</td></tr>
        <tr><td>40+</td><td>Yaş: Olgun</td><td>Olgun kadın: şefkatli ve baştan çıkarıcı, "tatlım", 🌹🍷</td></tr></table>
      <p><b>Mesajlarda:</b> selam, nasılsın, iltifat, seni seviyorum, özledim, buluşma, kaç yaşındasın, azgın sözler, sevişme sonrası "nasıldı" ve yedek cevaplar yaşa göre değişir.</p>
      <p><b>Olaylarda:</b> bütün pozisyonlarda, boşalmada ve orgazmda olayın normal cevabının ardından çoğu zaman (%60) <b>yaşa göre bir baloncuk daha</b> gelir. Ön sevişme, öpüşme, oral, missionary, doggy, cowgirl, spooning, ayakta, kucakta, anal, titfuck, elle, yalama ve sert için özel cümleler var; diğer pozisyonlara genel bir yaş cümlesi gelir. Boşalmada da içine (önden / arkadan), ağzına, göğsüne, kalçasına ya da bacağına göre değişir. Olayın kendi cevap havuzu olduğu gibi kalır.</p>
      <table class="bk-t"><tr><th>Olay</th><th>Yaşıt</th><th>Olgun</th></tr>
        <tr><td>Doggy</td><td>Ayy dizlerim halıda yanıyor 😆 ama durma</td><td>Kalçalarımı sıkıca tut tatlım 😈</td></tr>
        <tr><td>Ayakta</td><td>Duvara yaslan, yoksa yıkılırız 🙈</td><td>Ah… beni kaldırdın mı? Genç adam güçlüymüş 😩</td></tr>
        <tr><td>İçine boşalma</td><td>İçime mi?! 😳 Yarın eczaneye gidelim</td><td>Biraz böyle kal, hissetmek istiyorum</td></tr></table>
      <p>Yaşa göre cevap, kişiliğe göre olanla aynı puanı alır; ikisi de tutarsa aralarından rastgele biri seçilir. <b>Bütün mesajlara</b> ise 🪄 otomatik eklerle arada bir yaş tonu katılır: yaşıt "Yaa…" diye başlar, olgun karakter "Tatlım," der ya da ayrıca "Bu yaş farkı hoşuna gidiyor değil mi? 😏" diye yazar.</p>
      <p>Kendi kuralına yaş şartı koymak için özelliklere <code>Yaş: Olgun</code> gibi yaz; birkaçı için <code>Yaş: Otuzlu|Yaş: Olgun</code>.</p>` },
    { icon: '✍️', title: 'Kendi cevaplarını yaz', sub: 'daha canlı cevaplar için ipuçları', body: `
      <p>Bot editöründe kural yazarken aynı niyete 4-6 cevabı <b>farklı kalıplardan</b> seç; rastgele seçim hep aynı hissettirmesin:</p>
      <table class="bk-t"><tr><th>Kalıp</th><th>Örnek</th></tr>
        <tr><td>Eylem *…*</td><td>*saçını kulağının arkasına atar, dudağını ısırır*</td></tr>
        <tr><td>Soruyla geri çevirme</td><td>Nerem en güzel? Tek tek say bakalım</td></tr>
        <tr><td>İsim</td><td>{sen}… bunu senden duyunca başka oluyor</td></tr>
        <tr><td>İki baloncuk ||</td><td>Dur||Bir daha söyle</td></tr>
        <tr><td>Pazarlık</td><td>İltifat güzel ama öpücük daha güzel olurdu 😚</td></tr>
        <tr><td>Bekletme</td><td>Hmm…||Tamam, kızardım. Mutlu musun?</td></tr>
        <tr><td>Emojisiz</td><td>Soğuk ve Sakin karakterlerde emojisiz cümle daha ağır durur</td></tr></table>
      <p>Emojileri de çeşitlendir: 😏 😈 🥵 yerine bazen 🫦 🌙 🕯️ 🫧 😮‍💨 🤭, bazen de hiç.</p>` },
    { icon: '📏', title: 'Görünüş', sub: 'boy, vücut tipi, saç, ten ve detaylar; görünüşe göre cevap', body: `
      <p>Oluştur'da Butt Size'ın altına beş tek seçimlik özellik ve bir çoklu seçim geldi:</p>
      <table class="bk-t"><tr><th>Özellik</th><th>Seçenekler</th></tr>
        <tr><td>📏 Height</td><td>Very Short, Short, Average, Tall, Very Tall</td></tr>
        <tr><td>🧬 Body Type</td><td>Petite, Athletic, Toned, Hourglass, Pear, Muscular</td></tr>
        <tr><td>💇 Hair Color</td><td>Black, Brown, Blonde, Red, Ginger, Platinum, Dyed</td></tr>
        <tr><td>✂️ Hair Length</td><td>Pixie, Short, Shoulder, Long, Very Long</td></tr>
        <tr><td>🎨 Skin Tone</td><td>Pale, Fair, Olive, Tan, Brown, Dark</td></tr>
        <tr><td>💋 Lip Shape</td><td>Thin, Natural, Full, Plump, Heart-shaped, Wide, Filler</td></tr>
        <tr><td>🙂 Face Shape</td><td>Oval, Round, Heart, Square, Long, Diamond</td></tr>
        <tr><td>👁️ Eye Shape</td><td>Almond, Round, Hooded, Upturned, Downturned, Monolid</td></tr>
        <tr><td>👃 Nose · 🤨 Brows</td><td>Small, Button, Straight, Roman, Wide, Upturned · Thin, Natural, Thick, Arched, Straight</td></tr>
        <tr><td>✨ Cheekbones · 🗿 Chin</td><td>High, Soft, Full · Pointed, Round, Square, Cleft</td></tr>
        <tr><td>〰️ Hair Texture · 🎀 Hairstyle</td><td>Straight, Wavy, Curly, Coily · Loose, Ponytail, High Ponytail, Bun, Braid, Half-up, Pigtails, Afro, Box Braids, Space Buns, Twin Tails, Side Ponytail, Drill Curls, Crown Braid, Fishtail Braid, Hime Cut, Wolf Cut, Bubble Ponytail, Wet Slicked, Messy Bun</td></tr>
        <tr><td>🌈 Hair Dye</td><td>Ombre, Two-tone, Peekaboo, Streaks</td></tr>
        <tr><td>🦵 Legs</td><td>Slim, Toned, Thick Thighs, Long</td></tr>
        <tr><td>⏳ Waist</td><td>Tiny, Slim, Average, Wide</td></tr>
        <tr><td>👗 Style</td><td>Casual, Elegant, Sporty, Goth, Girly, Business</td></tr>
        <tr><td>✨ Marks <small>(çoklu)</small></td><td>Freckles, Dimples, Beauty Mark, Tattoo, Nose / Navel / Nipple / Tongue / Septum / Lip / Eyebrow / Cartilage Piercing, Glasses, Braces</td></tr>
        <tr><td>👁️ Eye Color</td><td>Brown, Hazel, Green, Blue, Black, Honey</td></tr>
        <tr><td>👓 Accessory <small>(çoklu)</small></td><td>Earrings, Hoop / Drop / Pearl Earrings, Ear Cuff, Necklace, Pearl / Initial / Statement Necklace, Locket, Layered Chains, Choker, Bracelet, Anklet, Rings, Watch, Belly Chain, Navel Dangle, Nipple Rings, Nipple Chain, Hair Clip, Hair Ribbon, Hair Flower, Hairpins</td></tr>
        <tr><td>💅 Care <small>(çoklu)</small></td><td>Manicure, Long Nails, Natural Nails, Heavy / Light / No Makeup, Lash Extensions, Skincare Routine, Perfume Lover</td></tr>
        <tr><td>🚬 Habit <small>(çoklu)</small></td><td>Smoker, Vaper, Social Drinker, Non-Drinker, Coffee Addict, Gym Regular, Gamer, Bookworm, Party Lover, Early Bird, Night Owl</td></tr></table>
      <p>👓💅🚬 Çelişenler birlikte seçilemez: Heavy Makeup varken Light ya da No Makeup, Light Makeup varken No Makeup, Manicure ya da Long Nails varken Natural Nails, Social Drinker varken Non-Drinker, Party Lover varken Early Bird, Early Bird varken Night Owl olmaz. Profil kartında 👓 Aksesuar, 💅 Bakım ve 🚬 Alışkanlık satırı olarak görünürler. Sohbette bunlara ve 💼 mesleğine göre 💭 derin sorular sorar, evliyse kocası da bunlara laf atar: "Bugün kaçıncı kahve?", "Nöbetin kaçta bitiyor?"</p>
      <p>❓ <b>Sorarsan</b>: "gözlerin ne renk", "takı takar mısın", "makyaj yapar mısın", "ojelerin ne renk", "parfümün ne", "cilt bakımı yapar mısın", "sigara içer misin", "içki içer misin", "kahve sever misin", "spor yapar mısın", "oyun oynar mısın", "kitap okur musun", "parti sever misin", "sabah insanı mısın" sorularına seçili özelliğe göre cevap verir. Özelliği yoksa sigara içmez, takıyı sade sever. Cevapta <code>{bd:Aksesuar}</code>, <code>{bd:Bakım}</code>, <code>{bd:Alışkanlık}</code> profil kartındaki değeri yazar.</p>
      <p>🎬 <b>Olaylar</b> (👓 Looks &amp; Habits): olayda <code>eye</code> göz rengi ister (özellik yoksa profil kartındaki göze bakar), <code>acc</code> / <code>care</code> / <code>habit</code> bu özelliklerden birini ister; hiçbiri yoksa olay seçicide kapalı görünür. Ocean Eyes (mavi / yeşil göz), Dark Gaze (koyu göz), Choker Pull, Swinging Hoops, Anklet Kiss, Nail Marks, Lipstick Trail, Perfume Map, Cigarette After, Wine Kiss, Coffee In Bed, Gym Stretch, Loser Strips, Read To Me, 3 AM, After Party; bitişler Smudged Mascara (Lipstick Trail ya da Dark Gaze'den sonra) ve Jewel Drops (Choker Pull ya da Swinging Hoops'tan sonra).</p>
      <p>💬 <b>Onun soruları</b>: ön sevişmede "Gözlerime bakarak mı yapalım?", "Takılarımla mı kalayım?", "Rujumla seni imzalayayım mı?", "Bir kadeh şarap açayım mı?", bitişten sonra "Bir sigara yakayım mı?" diye sorar; evet dersen özelliğine uyan olay olur. 📅 <b>Gündem</b>: renkli lens, choker, halhal, kirpik uzatma, manikür, makyajı bırakma, sigarayı bırakma, içkiyi bırakma, spor salonu ve kitap kulübü; sana sorar, evet dersen özelliği değişir, hayır dersen vazgeçer.</p>
      <p><b>Uyum</b>: Chubby / Overweight karakter Petite, Athletic, Toned ya da Muscular olamaz; Very Thin Hourglass, Pear ya da Muscular olamaz; Tall / Very Tall Petite olamaz. Very Thin / Thin karakterin bacağı Thick Thighs, beli Wide olamaz; Chubby / Overweight karakterin bacağı Slim, beli Tiny olamaz (Overweight'in Slim de olamaz). 🎲 Rastgele bunları hiç seçmez.</p>
      <p><b>💍 Relationship</b> (Single, Has Boyfriend, Married, Divorced) ve <b>🎂 Age</b> (18–21, 22–25, 26–30, 31–35, 36+) de geldi. Married, 💍 Evli anahtarı ve 🏠 Kocasıyla Yaşıyor ile birbirine bağlıdır: Married seçersen evli olur, Evli'yi kapatırsan Married kalkar; kocasıyla yaşayan Single, Has Boyfriend ya da Divorced olamaz. 🎲 Rastgele yaş aralığını yaşına uygun seçer, Age seçiliyken yaşı rastgelersen o aralıktan gelir.</p>
      <p><b>Profil kartında</b> boy seçilen aralıktan cm olarak, vücut tipi kilonun yerine, saç, saç boyu, ten, 💋 dudak, 🦵 bacak, ⏳ bel, 👗 tarz ve ✨ detaylar seçtiğin gibi görünür. Seçmediklerin eskisi gibi karaktere özel rastgele kalır.</p>
      <p>💎 Takılar figürde çizilir: küpeler (halka, sallantılı, inci), kulak kafesi ve kıkırdak piercing kulakta; kolye, inci kolye, harf kolye (adının baş harfi), kalp madalyon, katmanlı zincir ve gerdanlık boyunda; burun, septum, dudak ve kaş piercing yüzde (dil piercing dilini çıkarınca); göbek piercing, sallantılı göbek piercing ve göbek zinciri bel açıkken; meme piercing, meme ucu halkası ve zinciri yalnız çıplakken ya da şeffaf kıyafette görünür.</p>
      <p>🎭 Çizilmiş yüz: Face Shape, Eye Shape ve Chin farkları çizimde belirgindir (Round göz iri, Upturned çekik, Monolid ince, Long yüz uzun, Square çene köşeli). Bunların üstüne her karakterin kendine özgü küçük farkları vardır: göz aralığı, yüksekliği, boyu ve eğimi, kaş açısı ve kalınlığı, ağız eni ve yeri, burun yeri, çene boyu. Göz parlaması (klasik, çift nokta, yıldız, kalp, dikey oval), kirpik (alt kirpik, uzun kanat), ben ve çillerin yeri, ön saç (Kâkül, Yandan, Ortadan, Perde kâkül, Yana tarama, Seyrek kâkül) ve bazı kızlarda ahoge de karaktere göre seçilir; aynı kız her açılışta aynı görünür. 💫 Kişiliği nötr pozlarda yüzüne yansır: Neşeli hafif gülümser, Utangaç kızarır, Alaycı yarım güler, Soğuk ve Flörtöz göz kapaklarını indirir, Meraklı kaşlarını kaldırır, Asi kaşlarını çatar.</p>
      <p>🌍 <b>Köken</b>: ten rengi, saç rengi ve göz rengi memleketiyle uyumlu gelir. 🎲 Rastgele, Skin Tone, Hair Color ve Eye Color'ı memleketine göre ağırlıklı seçer; profil kartında seçilmemiş ten, saç ve göz de aynı ağırlıkla gelir. Yine de her köken her rengi alabilir, yalnızca bazıları daha sık:</p>
      <table class="bk-t"><tr><th>Memleket</th><th>Ten</th><th>Saç</th><th>Göz</th></tr>
        <tr><td>Türk</td><td>Beyaz, Buğday</td><td>Kahverengi, Siyah</td><td>Kahverengi, Ela</td></tr>
        <tr><td>Latin</td><td>Bronz, Esmer, Buğday</td><td>Siyah, Kahverengi</td><td>Kahverengi</td></tr>
        <tr><td>Akdeniz</td><td>Buğday, Bronz</td><td>Siyah, Kahverengi</td><td>Kahverengi, Ela</td></tr>
        <tr><td>Fransız</td><td>Beyaz</td><td>Kahverengi, Sarı</td><td>Kahverengi, Mavi</td></tr>
        <tr><td>Slav</td><td>Beyaz, Porselen</td><td>Kahverengi, Sarı</td><td>Mavi, Yeşil</td></tr>
        <tr><td>Kuzey Avrupa</td><td>Porselen, Beyaz</td><td>Sarı, Platin sarı</td><td>Mavi</td></tr>
        <tr><td>Anglo</td><td>Beyaz, her ten</td><td>Kahverengi, Sarı, Turuncu kızıl</td><td>Mavi, Kahverengi</td></tr>
        <tr><td>Doğu Asya</td><td>Beyaz, Porselen</td><td>Siyah</td><td>Kahverengi, Siyah</td></tr>
        <tr><td>Arap</td><td>Buğday, Bronz</td><td>Siyah</td><td>Kahverengi</td></tr></table>
      <p>Elle seçtiğin ya da ek alana yazdığın değer her zaman kökenin önüne geçer.</p>
      <p><b>Olaylarda</b>: pozisyonda, oralda, senin boşalmanda ve onun orgazmında bazen görünüşüne göre bir baloncuk daha gelir. Uzun saçlı "saçımı çek" der; <b>kısa saçlı karakter saç çektirmez</b>, öyle cümleler cevabından düşer.</p>
      ${bkChat('📏 Görünüşe göre', [['note', 'Hair Length: Long · Hair Color: Blonde · Doggy'], ['her', 'Uzun sarı saçlarımı yumruğuna dola, çek 😈'], ['note', 'Hair Length: Pixie · Doggy'], ['her', 'Saçım kısa, çekemezsin; belimden tut 😏'], ['note', 'Body Type: Athletic · Cowgirl'], ['her', 'Bütün gece üstünde kalabilirim, kondisyonum var 😏'], ['note', 'Tongue Piercing · Blowjob'], ['her', 'Dilimdeki piercingi hissediyor musun? 😈'], ['note', 'Skin Tone: Pale · orgazm'], ['her', 'Boynuma kadar kızardım 🫠']])}
      <p><b>Sohbette</b> sorarsan profilindeki değerle cevap verir: "boyun kaç", "saçların ne renk", "tenin ne renk", "vücudun nasıl", "dövmen var mı", "piercingin var mı". Kısa saçlıya "saçını çekmemi ister misin" dersen ensesini önerir. Hepsi ❓ Sorular Kitabı'nın 👙 Vücut bölümünde.</p>
      ${bkChat('💬 Sorunca', [['me', 'Boyun kaç?'], ['note', 'Height: Short'], ['her', '156 cm… minyonum, kucağına tam sığarım 🙈'], ['me', 'Dövmen var mı?'], ['note', 'Tattoo'], ['her', 'Var 😏 belimde, bulmak sana kalmış']])}
      <p>Kendi kuralına görünüş şartı koymak için özelliklere <code>Hair Length: Long|Hair Length: Very Long</code> ya da <code>Tattoo</code> yaz. Cevapta <code>{bd:Boy}</code>, <code>{bd:Saç}</code>, <code>{bd:Saç boyu}</code>, <code>{bd:Ten}</code>, <code>{bd:Vücut}</code>, <code>{bd:Göz}</code>, <code>{bd:Dudak}</code>, <code>{bd:Bacak}</code>, <code>{bd:Bel}</code>, <code>{bd:Tarz}</code> profil kartındaki değeri yazar.</p>
      <p>💋 <b>Dudak, bacak, bel</b>: "dudakların nasıl", "bacakların nasıl", "belin ince mi" diye sorarsan seçili Lip Shape / Legs / Waist'e göre cevap verir. Bu özellikler seçiliyse kendisi de sorar: ön sevişmede "dudaklarımı ister misin?" (evet → Kissing / Blowjob), "bacaklarımı beline dolayayım mı?" (evet → Missionary / Leg Lock Grind / Thigh Vise), "belimden tutar mısın?" (evet → Doggy).</p>
      <p>👗 <b>Style</b>: "tarzın ne", "nasıl giyinirsin" diye sorunca seçili tarza göre cevap verir; ön sevişmede "soyunurken izlemek ister misin?" diye sorar (evet → Striptease). 💍 <b>Relationship</b>: "sevgilin var mı", "evli misin", "hiç evlendin mi / eski kocan" cevapları Single, Has Boyfriend, Married ve Divorced'a göre değişir; pozisyondayken ilişkisine göre "devam edelim mi?" der (evet → aynı pozisyon, hayır → başka pozisyon). 🎂 <b>Age</b>: "kaç yaşındasın" eskisi gibi gerçek yaşı söyler; "yaş farkı", "genç görünüyor musun" gibi sorulara aralığa göre cevap verir. Ön sevişmede gençse "bana bir şey öğretir misin?", olgunsa "sana bir şey öğreteyim mi?" diye sorar (evet → başka pozisyon).</p>
      <p>💇‍♀️ <b>Saç olayları</b> Hair Length ve Hair Color'a bakar: Pixie Grip kısa saçta, Rapunzel Wrap çok uzun saçta, Ruined Dye boyalı saçta açılır. Saçı uymayan kızda olay seçicide görünmez. Özellik boşsa hepsi açık. Hepsi 🎬 <a href="#/kitap/olay/69">Olay Kitabı → 💇‍♀️ Saç</a> bölümünde.</p>
      <p><b>🍒🍑 Sıkma ve şaplak bedene göre</b>: göğüs ya da kalçaya sıkma, arasına sıkıştırma ve şaplak olaylarında <b>Boob Size</b> (küçük 70–75 · orta 80–85 · büyük 90–95) ve <b>Butt Size</b> (küçük XS–S · orta M–M/L · büyük L–XL) fark yaratır. Olay kartının altına bedene göre bir cümle gelir, cevabına da bazen bedenine göre bir baloncuk eklenir.</p>
      ${bkChat('🍑 Aynı şaplak, farklı kalça', [['note', 'Butt Size: XS · Spanking'], ['her', 'Kemiğe yakın, acıttı ama dur deme 😩'], ['note', 'Butt Size: XL · Spanking'], ['her', 'Dalga dalga titredi, izledin mi? 🍑'], ['note', 'Boob Size: 95 · Boob Grab'], ['her', 'Avucuna sığmıyor, iki elini birden kullan 😈']])}
      <p><b>Yazınca da</b>: "kalçanı sıkıyorum", "memelerini sıkıyorum", "kalçana şaplak atarım", "memene şaplak atarım" mesajlarına küçük ve büyük bedende ayrı cevaplar gelir (orta bedende eskisi gibi genel cevaplar).</p>
      <p>Kendi olayının metnine, açıklamasına ya da anlatımına <code>{bb:küçük|orta|büyük}</code> (göğüs) ve <code>{bt:küçük|orta|büyük}</code> (kalça) yazarsan bedene göre biri seçilir; ör. <code>Kalçasına {bt:keskin bir şaplak iner|şaplak iner, sallanır|şaplak iner, dalga dalga titrer}</code>. Beden seçilmemişse ortadaki yazılır.</p>` },
    { icon: '🎞️', title: 'Efektler ve temalar', sub: 'yeni baloncuk ve emoji efektleri, hareketli arka planlar, duruma göre ekran', body: `
      <p><b>✨ Baloncuk efektleri</b> (mesaja dokun → ✨ Efekt, ya da ⋯ Diğer → ✨ Efekt ile sonraki mesaja) 8 yenisiyle 20 oldu:</p>
      <table class="bk-t"><tr><th>Efekt</th><th>Ne yapar</th></tr>
        <tr><td>🤫 Kulağına</td><td>Bulanıktan yavaşça netleşir, eğik ve seyrek harfler. *fısıldar* ya da *kulağına… ile başlayan mesajlara kendiliğinden gelir.</td></tr>
        <tr><td>⌨️ Daktilo</td><td>Soldan sağa harf harf açılır</td></tr>
        <tr><td>😳 Kızarma</td><td>Baloncuğun içinden pembe ışık yayılır</td></tr>
        <tr><td>🫨 Ürperme</td><td>Arada bir hafifçe titrer</td></tr>
        <tr><td>💓 Nabız</td><td>Nabız gibi atar; 🌡️ Ruh hâli açıksa Zevk'in arttıkça hızlanır</td></tr>
        <tr><td>💋 Ruj izi</td><td>Köşeye öpücük basılır</td></tr>
        <tr><td>♨️ Buğu</td><td>Üstünden sıcak buhar yükselir</td></tr>
        <tr><td>💧 Damla</td><td>Alt kenardan beyaz bir damla süzülür</td></tr></table>
      <p><b>😊 Emoji efektleri</b>: mesajda geçen ilk emoji baloncuğu canlandırır (😊 panel → Düzenle ile değiştirilebilir). Yeni eşleşmeler:</p>
      <table class="bk-t"><tr><th>Emoji</th><th>Efekt</th></tr>
        <tr><td>😂 🤣</td><td>Zıplar</td></tr><tr><td>😭 🥺 😢</td><td>Gözyaşı damlaları</td></tr><tr><td>😡 🤬 😤</td><td>Kızarır, gelince sarsılır</td></tr>
        <tr><td>💀 ☠️</td><td>Renk çekilir, solar</td></tr><tr><td>👀 🫣</td><td>Kenara kayıp gözetler</td></tr><tr><td>🥵 ♨️</td><td>Buğulanır</td></tr>
        <tr><td>💋 😘</td><td>Ruj izi</td></tr><tr><td>🍑 🍆</td><td>Jöle gibi sallanır</td></tr><tr><td>🌹 💐 🌸</td><td>Yapraklar dökülür</td></tr>
        <tr><td>🎉 🥳 🎊</td><td>Kutlama konfetisi</td></tr><tr><td>😳 🙈 ☺️</td><td>Utanır, kızarır</td></tr></table>
      ${bkChat('😊 Emojiye göre', [['her', 'Bunu bana nasıl yazarsın 😳'], ['note', 'baloncuk pembeleşir'], ['me', 'Çok sıcak burası 🥵'], ['note', 'baloncuktan buhar yükselir'], ['her', '*kulağına fısıldar* Gel buraya'], ['note', '🤫 Kulağına: bulanıktan netleşir']])}
      <p><b>🎨 Tema</b> penceresinde yeni arka planlar:</p>
      <ul><li><b>🎞️ Hareketli</b>: 🌧️ Yağmurlu cam (camdan süzülen yağmur), 🕯️ Mum ışığı (titreyen alev), 🍸 Neon (yanıp sönen bar ışığı), 🏊 Havuz suyu (dipte kıpırdayan ışık).</li>
        <li><b>🗺️ Mekâna göre</b>: 📍 gittiğin mekânın havası: kilise ve şömine mum ışığı, bar ve parti neon, sahil havuz suyu, yağmur ve banyo yağmurlu cam, masaj salonu, ofis, otel, perili ev… Listede olmayan mekânda Otomatik.</li>
        <li><b>🕰️ Saate göre</b>: sohbet saatine göre gece mavisi → şafak şeftalisi → gündüz → gün batımı → galaksi.</li>
        <li><b>🌡️ Ruh hâli</b> (baloncukların altında): senin Zevk'in arttıkça ekranın kenarları kızıl ışıkla dolar, bitişte Zevk düşünce yavaşça söner.</li></ul>
      <p><b>⚡ Duruma göre ekran</b>: kendiliğinden, tek seferlik.</p>
      <table class="bk-t"><tr><th>An</th><th>Ekranda</th></tr>
        <tr><td>💦 Bitiş (boşalma olayı)</td><td>Beyaz flaş, ardından yumuşak pembe kararma</td></tr>
        <tr><td>👀 Kesinti (açık mekânda gerilim eşiği)</td><td>Kenarlarda kırmızı nabız, telefon titrer</td></tr>
        <tr><td>👗 Soyunma</td><td>İpek gibi kayan parıltı, düşen elbise</td></tr>
        <tr><td>💜 Yeni iz</td><td>Mor kenar ışığı, avatarın yanında kalp</td></tr>
        <tr><td>📳 Titreşim açık</td><td>Son iki baloncuk ürperir</td></tr></table>
      <p>Cihazında "hareketi azalt" açıksa animasyonlar oynamaz.</p>` }] });
  // 🎃 Halloween kitapçığı
  BOOKS.push({ id: 'halloween', icon: '🎃', title: 'Halloween', sub: 'Cadılar Bayramı pozisyonları, rolleri, mekanları ve teması', chips: ['kitapçık', '🎃 yeni'], chapters: [
    { icon: '🎃', title: 'Halloween', sub: 'neler geldi', body: `
      <p>Cadılar Bayramı için Carmen'e yeni olaylar, roller, mekanlar ve bir tema geldi. Hepsi ana sayfadaki <b>🎃</b> düğmesiyle açılan <a href="#/halloween">Halloween vitrininde</a>.</p>
      <ul><li><b>11 pozisyon</b>: Vampire Bite, Full Moon Doggy, Coffin Missionary, Pumpkin Grind, Spider Web, Crystal Ball, Masquerade, Candy Lick, Tombstone, Coffin Lid, Ghost Ride · 🏷️ <code>halloween</code></li>
        <li><b>🩸 12 kan pozisyonu</b>: Neck Feast, Jugular Ride, Wrist Offering, Thigh Bite, Shoulder Mark, Chalice, Red Fountain, Communion, Blood Bath, Bottoms Up, Sacrifice, Blood Pact · 🏷️ <code>halloween</code> <code>kan</code></li>
        <li><b>🫠 5 slime pozisyonu</b>: Full Body Wrap, Jelly Ride, Wobble Doggy, Slime Hug, Shapeshift · 🏷️ <code>halloween</code> <code>slime</code></li>
        <li><b>💦 ${HW_CUM.length} boşalma</b>: ${HW_CUM.join(', ')} · 💦 Cumming</li>
        <li><b>💧 ${HW_SIZES.length} boyut</b>: ${HW_SIZES.join(', ')} · 💧 Cumming Size (😈 Succubus laneti ve 🫠 Slime büyümesi dahil)</li>
        <li><b>🍷 İçki</b>: Bloody Mary, Witch's Punch, Absinthe ve diğerleri; 🍷 Sarhoşluk (📖 Carmen Kitabı → İçki ve sarhoşluk)</li>
        <li><b>🦇 Gothic.com</b>: 10 tür (Vampir, Cadı, Mumya, Hayalet, Slime Girl…), ilanlar 🔪 Emily modundan, sayko kızlar.</li>
        <li><b>12 rol</b> (🦄 Fantesy): Vampir Kontes, Cadı, Falcı, Perili Ev Rehberi, Maskeli Yabancı, Kara Kedi, Mumya Kraliçe, Succubus, Hayalet, Peri, Deniz Kızı, Slime Girl. Her biri kendi kostümünü giyer; 🦄 Fantezi Kitabı'nda özel soruları ve 🥚 easter egg'leri var.</li>
        <li><b>4 mekan</b>: perili ev, mısır labirenti, kostüm partisi, mezarlığın önünde araba; pozisyonlarda kendi cevapları gelir.</li>
        <li><b>🕯️ Tema</b>: turuncu-mor, köşelerinde mum ışığı olan sohbet teması.</li></ul>` },
    { icon: '🔥', title: 'Pozisyonlar', sub: '29 Halloween pozisyonu (12\'si 🩸 kan, 5\'i 🫠 slime)', get body() {
      return `<table class="bk-t"><tr><th>Olay</th><th>Kategori</th><th>Ne olur</th><th>Bitiş</th></tr>${HW_POS.map(hwEv).filter(Boolean).map(e => `<tr><td>${evEmo(e)}<b>${esc(e.title)}</b></td><td>${esc(catOfEv(e).icon || '')} ${esc(catOfEv(e).label)}</td><td>${esc(evTell(e))}</td><td>${esc(HW_END_EV[String(e.title).toLocaleLowerCase('tr')] || HW_END[(e.tags || [])[0]] || '–')}</td></tr>`).join('')}</table>
        <p>Her pozisyonun kendi cevapları ve (yalama / ön sevişme olanlar hariç) o pozisyondayken boşalınca gelen ayrı cevapları var. Pumpkin Grind ve Masquerade kıyafetli: 👗 Dressed boşalmalarda karakter giydiği kostüme göre konuşur. Mezarlık önünde arabadayken ayakta ve küvetli pozisyonlar (Vampire Bite, Tombstone, Shoulder Mark, Blood Bath) olmaz.</p>
        <p>🩸 <b>Kan pozisyonları</b> (<code>kan</code> etiketi): ısırık ve boyun (Neck Feast, Jugular Ride, Wrist Offering, Thigh Bite, Shoulder Mark), kadeh ve şarap (Chalice, Red Fountain, Communion, Blood Bath, Bottoms Up), ayin (Sacrifice, Blood Pact).</p>`;
    } },
    { icon: '🎭', title: 'Roller', sub: '12 Halloween rolü', get body() {
      const fb = k => FANT_BOOK.findIndex(([x]) => x === k) + 1;
      return `<p>Rol olayı (🦄 Fantesy) olunca karakter rolün kostümünü giyer ve başka bir fantezi gelene kadar rolde kalır: ön sevişme, pozisyon, boşalma, azgın sözler ve pozisyon geçişleri role göre cevaplanır.</p>
        <table class="bk-t"><tr><th>Rol</th><th>Senaryo</th><th>İlk sözü</th></tr>${HW_ROLES.map(([k, ic, t, sub, say]) => { const e = hwEv(t); return `<tr><td>${ic} <a href="#/kitap/fantezi/${fb(k)}"><b>${esc(t)}</b></a></td><td>${esc((e && e.desc) || sub)}</td><td>"${esc(say)}"</td></tr>`; }).join('')}</table>
        <p>Her rolün 2 özel sorusu ve 5 🥚 easter egg'i 🦄 Fantezi Kitabı'nda (rol adına dokun). Bazı egg'ler Halloween pozisyonlarıyla açılır.</p>
        <p>🎭 <b>Role-play modu</b>: sohbette <b>⋯ Diğer → 🎭 Role-play</b> ile rolü sohbete sabitle. Açıkken rol başka bir fantezi gelse de sürer; düz mesajlarda rolün kendi metinleri (azgın sözler, özel sorular, egg'ler) daha genel bir kural tutsa bile öne geçer, kelime sırası farklı olsa da tutar; 🎭 kişilik cevapları araya girmez. Sohbet 🎃 Halloween temasındaysa listede Halloween rolleri başta gelir. Aynı yerden ✖ ile kapatılır.</p>`;
    } },
    { icon: '📍', title: 'Mekanlar', sub: 'perili ev, labirent, parti, mezarlık', get body() {
      return `<p>Sohbette 📍 Mekan ile seçilir; o mekandayken pozisyonlarda arada mekana özel cevap gelir.</p>
        <table class="bk-t"><tr><th>Mekan</th><th>Kart</th><th>Örnek cevap</th></tr>${HW_PLACES.map(([id, say]) => { const p = hwPlace(id); return p ? `<tr><td>${p.icon} <b>${esc(p.name)}</b></td><td>${esc(p.hints[0].replace(/\{o\}/g, 'O'))}</td><td>${esc(say)}</td></tr>` : ''; }).join('')}</table>`;
    } },
    { icon: '🕯️', title: 'Tema', sub: 'turuncu-mor, mum ışıklı', body: `
      <p>Sohbette <b>⋯ Diğer → 🎨 Tema → Hazır temalar → 🎃 Halloween</b>: mor bir gece, köşelerde mum ışığı; senin baloncukların turuncu, onunkiler mor ve turuncu kenarlı.</p>
      <p>Bütün sohbetlere birden uygulamak için <a href="#/halloween">Halloween vitrinindeki</a> <b>🎃 Bütün sohbetlere uygula</b> düğmesi. Sonra her sohbette 🎨 Tema'dan geri değiştirebilirsin.</p>` },
    { icon: '💦', title: 'Boşalmalar', sub: '13 Halloween boşalması', get body() {
      return `<p>💦 Cumming kategorisinde. Her birinin 12 kendi cevabı var; bir Halloween pozisyonundayken boşalınca önce o pozisyonun boşalma cevabı gelir.</p>
        <table class="bk-t"><tr><th>Olay</th><th>Ne olur</th></tr>${HW_CUM.map(hwEv).filter(Boolean).map(e => `<tr><td>${evEmo(e)}<b>${esc(e.title)}</b></td><td>${esc(evTell(e))}</td></tr>`).join('')}</table>
        <p>Türlere göre: 👻 Shroud Cumshot Hayalet ve Mumya, 🧪 Potion Ingredient Cadı, 🧜‍♀️ Siren's Swallow Deniz Kızı, 💋 Vampire Kiss Finish ve 🩸 Crimson Mix Vampir için; 👀 Visible Creampie, 🫠 Absorption, 💚 Slime Coat ve 🥤 Visible Swallow Slime Girl için. Red Bath Creampie ve Visible Creampie içe boşalmadır: hamilelik ihtimali Vaginal Creampie'yle aynı.</p>`;
    } },
    { icon: '🦇', title: 'Gothic.com', sub: 'türler, Emily kızları, kan kuralları', body: `
      <p><a href="#/gothic">Gothic.com</a> Carmen.com'un karanlık kardeşi. İlan kızları <b>🔪 Emily</b> modundan gelir: <code>mods/emily/</code> içindeki her resim bir karakter (resim ekleyince <code>fotograflari-guncelle.bat</code>). Emily kızları sayko: takıntılı, kıskanç, dengesiz; Hakkımda'da takıntılı bir satır, Kurallarım'da sayko bir kural ("Başka kız yok", "Cevapsız bırakma"…) çıkar.</p>
      <p><b>10 tür</b>: 🧛‍♀️ Vampir, 🧙‍♀️ Cadı, 🧟‍♀️ Mumya, 👻 Hayalet, 😈 Succubus, 🐺 Kurt Kadın, 🧚‍♀️ Karanlık Peri, 🧜‍♀️ Deniz Kızı, 🐈‍⬛ Kara Kedi, 🫠 Slime Girl. Tür, ilk Halloween rolüne göre seçilir (yoksa rastgele); açılış, flört, kapanış, iki kural satırı ve yorumlar türe özgüdür. Listede tür düğmeleriyle süzülür, aramada tür adı geçer.</p>
      <table class="bk-t"><tr><th>🩸 Kan kuralı</th><th>Profilde</th></tr>
        <tr><td>Vampir / Succubus / Cadı ya da bir kan pozisyonunu seven</td><td>kana bayılır: 2 Halloween boşalmasını ❤️ sever</td></tr>
        <tr><td>kanı sevmeyen</td><td>kanlı boşalmalar 💔 Gün ışığı kadar sevmediklerim</td></tr>
        <tr><td>kondom şartı olan</td><td>bütün kanlı boşalmalar 🚫 İzin vermediklerim</td></tr>
        <tr><td>içe izin vermeyen</td><td>Red Bath Creampie 🚫</td></tr>
        <tr><td>içe izin veren</td><td>🩸 Kurallarım'da Pact Seal / Blood Moon Creampie / Red Bath Creampie satırı</td></tr></table>` },
    { icon: '💧', title: 'Boyutlar ve Succubus laneti', sub: 'miktar, atış, ısı, tat', get body() {
      const row = t => { const e = hwEv(t); return e ? `<tr><td>${evEmo(e)}<b>${esc(e.title)}</b></td><td>${esc(evTell(e))}</td></tr>` : ''; };
      return `<p>💧 Cumming Size kategorisinde; bir boşalmanın ardından seçilir (ör. <i>Vaginal Creampie + Hot Load</i>). Her birinin 10+ cevabı ve kişiliğe göre iki varyantı var (utangaç, flörtöz, kibirli, alaycı, sayko…).</p>
        <table class="bk-t"><tr><th>Olay</th><th>Ne olur</th></tr>${HW_SIZES.map(row).join('')}</table>
        <p>🧪 <b>Witch's Brew + Potion Ingredient</b> birlikte gelince cadının özel iksir cevapları gelir.</p>
        <p>😈 <b>Succubus laneti</b>: Succubus'la (Gothic.com türü ya da süren Succubus rolü) aynı sohbette 3. boşalmandan itibaren enerjin fazla emilir; boşalmaya kendiliğinden <b>Succubus Curse</b> eklenir ve son boşalman kırmızı gelir. Flörtöz ve sayko kızların kendi lanet cevapları var.</p>
        <p>🫠 <b>Slime büyümesi</b>: Slime Girl'le (Gothic.com türü ya da süren Slime Girl rolü) aynı sohbette 3. boşalmandan itibaren boşalmaya kendiliğinden <b>Slime Growth</b> eklenir: seni fazla emer, 🍒 Boob Size ve 🍑 Butt Size bir beden büyür (en büyükteyse büyüyemez) ve yeni bedenini söyler. Flörtöz ve utangaç kızların kendi cevapları var.</p>`;
    } }] });
  // 💞 Seans Kitabı (v1219): kitaptaki seanslar sohbette (seansAll) · sona eklenir, eski bölüm numaraları kaymaz
  BOOKS.find(b => b.id === 'seans').chapters.push({ icon: '▶️', title: 'Sohbette seans', sub: 'kitaptaki her seans artık oynanır', get body() {
    const SN = seansAll(), gName = g => (x => `${x[1]} ${esc(x[2])}`)(SN_GROUPS.find(y => y[0] === g) || SN_GROUPS[0]);
    return `<p>Bu kitaptaki her tür ve örnek sohbette bir seans olarak oynanır. Seans sahnenin uzunudur: bir açılış olayı, ısınmadan kapanışa 8–20 adım ve çoğunda bir bitiş.</p>
      <h4>▶️ Nasıl başlar</h4>
      <ul><li>Kendiliğinden açılmaz, sen seçersin.</li>
        <li>Seçicide 🎬 sekmesini aç ve 💞 satırından seç.</li>
        <li>⚡ Kısayollar'da 💞 çipine dokun: o an olabilecek bir seans önerilir.</li>
        <li># ile ara ya da yazarken seansın adını yaz.</li>
        <li>CarmenEvents → 💞 Seanslar'da bir seansın sayfasını açıp ▶ Sohbette başlat'a dokun.</li></ul>
      <p>Seçtikten sonra açılış olayı yazılınca seans başlar ve ⚡ şeridinde 💞 sayacı çıkar.</p>
      <h4>👣 Nasıl ilerler</h4>
      <ul><li>Açılış, kitaptaki sıranın ilk olayıdır; adımlar sıranın geri kalanı. Tekrar eden olay bir kez sayılır.</li>
        <li>Adımların %70'i yeter ve sıra serbesttir; ama kitaptaki sıra en akıcısıdır.</li>
        <li>Adımlar dolunca 🏁 bitiş açılır: kartta 💦 ile yazan ilk bitiş. Bitişi olmayan seans son adımla tamamlanır.</li>
        <li>Mekân değişirse, başka mekânın olayını yazarsan ya da 6 olay boyunca seansa dönmezsen seans bozulur.</li></ul>
      <h4>🎉 Ödül</h4>
      <table class="bk-t"><tr><th>Bölüm</th><th>Ödül</th></tr>${SN_GROUPS.map(([g]) => `<tr><td>${gName(g)}</td><td>${esc(memFx({ fx: SN_FX[g] }))}</td></tr>`).join('')}</table>
      <h4>📋 Seanslar · ${SN.length}</h4>
      <table class="bk-t"><tr><th>Seans</th><th>Açılış</th><th>Adım</th><th>Bitiş</th></tr>${SN.map(s => `<tr><td>${s.icon} <a href="#/events/seans-${esc(s.t.id)}">${esc(s.name)}</a></td><td>${esc(s.open)}</td><td>${s.need} / ${s.steps.length}</td><td>${s.fin ? '🏁 ' + esc(s.fin) : '—'}</td></tr>`).join('')}</table>
      <p>Çiplerde 💞 seans çift çizgili ve kalın çerçeveyle görünür; 🎬 sahne kesikli ve köşeli, 📜 olay düz haptır.</p>`;
  } });
  // 🧩 Olay Hafızası Kitabı (v1219): olay / sahne / seans farkı, aynı açılış, 🆕 rozeti, Tur 43–47 sahneleri
  BOOKS.find(b => b.id === 'hafiza').chapters.push({ icon: '🧩', title: 'Olay, sahne, seans', sub: 'üçü nasıl ayrılır, aynı açılış ne olur', get body() {
    const SC = Stories.SCENES || [], cat = id => (Stories.SCENE_CATS || []).find(c => c.id === id);
    const NEW = { uzuv: ['kolarasi', 'cenehatti', 'kugununboynu', 'avucavuca', 'kasikcizgisi', 'kucakkati', 'haritatemiz'], sarilma: ['boynunasaril', 'gulmekrizi', 'hicbirakma', 'gogsunegomul', 'ayaktauyluk', 'koalaparmak', 'yukaridan', 'belinkaldir', 'birakmadanonce'],
      vurus: ['sadecenabiz', 'saybakalim', 'kenardadur', 'selale', 'makaskilidi', 'kasiktaanal', 'masakenari', 'oyuncakvesen', 'sicakcay', 'basasagi', 'mirildan', 'dilinoyunu', 'memealti', 'incikolye', 'topuz', 'jolebeden', 'dugum'], daralt: ['tamnokta', 'iceridekilitli', 'tembelkasik', 'kegel', 'halkadalgasi', 'birakmiyorum'], oryantal: ['ozelgosteri', 'darbukasolosu', 'shimmygecesi', 'gobekhavuzu', 'arkadanzil', 'dansdersi'] };
    return `<p>Sohbette üç büyüklükte şey yazarsın: tek bir olay, birkaç olaylık bir sahne ve bütün bir geceyi anlatan bir seans. Üçü de olay seçicide, ⚡ Kısayollar'da ve aramada çıkar; çerçevelerinden ayırt edilir.</p>
      <div class="ch-legend"><span>📜 Olay</span><span class="ch-sc">🎬 Sahne</span><span class="ch-sn">💞 Seans</span></div>
      <table class="bk-t"><tr><th>Tür</th><th>Nedir</th><th>Nasıl başlar</th><th>Görünüm</th></tr>
        <tr><td>📜 Olay</td><td>Tek bir an: bir pozisyon, bir dokunuş, bir bitiş.</td><td>Seçince ya da yazınca hemen olur.</td><td>Düz hap çip.</td></tr>
        <tr><td>🎬 Sahne</td><td>Bir açılış, bir ile beş adım ve çoğunda bir bitiş.</td><td>Açılış olayını yazınca kendiliğinden başlar.</td><td>Kesikli, köşeli çerçeve.</td></tr>
        <tr><td>💞 Seans</td><td>Isınmadan kapanışa 8–20 adımlık bütün bir gece.</td><td>Kendiliğinden açılmaz, seçilir.</td><td>Çift çizgili, kalın çerçeve.</td></tr></table>
      <h4>👯 Aynı açılışlı sahneler</h4>
      <p>Bazı sahneler aynı olayla açılır. O olay yazılınca önce karakterin geldiği sitenin sahnesi, sonra onunla en az tamamlanmış olan açılır; eşitse listede önce gelen. Seçiciden, ⚡ çipinden, aramadan ya da CarmenEvents'ten seçtiğin sahne ise her zaman tam o sahne olarak açılır. Karakterin teklif ettiği sahne ve bölümün sıradaki sahnesi de öyle.</p>
      <h4>🆕 Yeni olaylar</h4>
      <p>Son 30 günde gelen ve henüz denemediğin olaylar 🆕 rozetiyle görünür: olay seçicide 🆕 Yeni olaylar satırında, ⚡ önerilerinde biraz daha önde ve CarmenEvents'teki 🆕 Yeni eklenenler rafında. Bir olayı bir kez oynayınca rozeti kalkar.</p>
      <h4>🎬 Yeni sahneler · ${Object.values(NEW).flat().length}</h4>
      <p>Sahnesi olmayan olaylar için yeni sahneler; her biri o olayları kendi bitişine bağlar.</p>
      ${Object.entries(NEW).map(([id, ids]) => { const c = cat(id), ss = ids.map(k => SC.find(s => s.id === k)).filter(Boolean); return c && ss.length ? `<h4>${c.icon} ${esc(c.name)} · ${ss.length}</h4>
        <table class="bk-t"><tr><th>Sahne</th><th>Akış</th><th>Ödül</th></tr>${ss.map(s => `<tr><td>${s.icon} <b>${esc(s.name)}</b></td><td>${esc([s.open, ...s.steps].join(' → '))}${s.fin ? ' → 🏁 ' + esc(s.fin) : ''}</td><td>${esc(memFx(s))}</td></tr>`).join('')}</table>` : ''; }).join('')}`;
  } });
  // 🍷 Carmen Kitabı: içki ve sarhoşluk
  BOOKS.find(b => b.id === 'carmen').chapters.push(...[{ icon: '🍷', title: 'İçki ve sarhoşluk', sub: '🍷 Drinks olayları, Sarhoşluk değeri', get body() {
    const dr = allEvents().filter(e => low0(catOfEv(e).label) === 'drinks');
    return `<p>🍷 <b>Drinks</b> kategorisindeki olaylarla ona içki içirirsin (📜 Olay → 🍷 Drinks sekmesi). Her içki karakterin <b>🍷 Sarhoşluk</b> değerini artırır, su ve kahve düşürür.</p>
      <table class="bk-t"><tr><th>Olay</th><th>Ne olur</th><th>🍷</th></tr>${dr.map(e => { const d = ((e.onEffects || []).find(x => x.p === 'p:sarhos') || {}).d; return `<tr><td>${evEmo(e)}<b>${esc(e.title)}</b></td><td>${esc(evTell(e))}</td><td>${d == null ? '–' : (d > 0 ? '+' : '') + d}</td></tr>`; }).join('')}</table>
      <table class="bk-t"><tr><th>Sarhoşluk</th><th>Hâli</th></tr><tr><td>30+</td><td>🍷 çakırkeyif: güler, cesaretlenir</td></tr><tr><td>60+</td><td>🥴 sarhoş: hıçkırır, itiraf eder, utanması kalmaz</td></tr>
        <tr><td>85+</td><td>😵‍💫 zil zurna: iki tane seni görür, yatağa taşınmak ister</td></tr><tr><td>95</td><td>💤 <b>Passed Out</b> kendiliğinden gelir, Sarhoşluk 45 düşer</td></tr></table>
      <p>Sarhoşken sohbette ve sevişirken yarı yarıya sarhoş bir baloncuk ekler. Kişiliğe göre değişir: <b>utangaç</b> cesaretlenir ama utanır, <b>soğuk</b> erir ve sarılmak ister, <b>flörtöz</b> iyice yaramazlaşır, <b>kıskanç</b> telefonunu karıştırır.</p>
      <p>Not: Monia'da 📊 değerleri kendin düzenleyip kaydettiysen 🍷 Sarhoşluk listende olmayabilir; Sebep-Sonuç'tan "Sarhoşluk" adıyla ekle.</p>`;
  } }, { icon: '🍼', title: 'Süt özellikleri', sub: 'Lactation: sıcaklık, tat, fışkırma, damlama', get body() {
    const NEW = ['Warm Milk', 'Cold Milk', 'Sweet Milk', 'Honey Milk', 'Milk Spray', 'Milk Drip', 'Let-down', 'Crimson Milk'];
    return `<p>🍼 Lactation olayları onun orgazmıyla birlikte ya da <b>tek başına</b> seçilebilir (tek başınaysa ve önceden orgazmı olduysa ona bağlanır).</p>
      <table class="bk-t"><tr><th>Olay</th><th>Ne olur</th></tr>${NEW.map(t => hwEv(t)).filter(Boolean).map(e => `<tr><td>${evEmo(e)}<b>${esc(e.title)}</b></td><td>${esc(evTell(e))}</td></tr>`).join('')}</table>
      <p>Her birinin 12 cevabı ve kişiliğe göre iki varyantı var. <b>Sweet / Honey Milk</b>'te tadını sorar. <b>Milk Drip</b> üstü giyinikken (👕 üst ya da elbise) "bluzum ıslandı" der. <b>🩸 Crimson Milk</b> kendiliğinden gelir: sohbette Succubus Curse olduysa ya da Vampir / Succubus (tür ya da rol) bir 🩸 kan olayı yaşadıysa süt pembe-kırmızıdır.</p>
      <p>Ayrıca 🍷 <b>Milk & Wine</b> (Drinks: sütünü şarapla karıştırıp içirir) ve 🎃 <b>Milk Bath</b> (süt dolu küvet, Blood Bath'in beyaz eşi).</p>`;
  } }]);
  // 🍼 Süt Kitabı: miktar (litre), kalite, Lactation Fantasy olayları, fanteziye özel sütler, miktar / kaliteye göre mesajlar
  {
    const lowS = s => String(s || '').toLocaleLowerCase('tr').trim();
    const sutId = () => { const p = allParams().find(x => x.who !== 'me' && lowS(x.label) === 'süt'); return p ? 'p:' + p.id : ''; };
    const dOf = (e, p) => { const f = (e.onEffects || []).find(x => x.p === p); return f ? (f.d > 0 ? '+' : '') + f.d : '–'; };
    const evRow = e => `<tr><td>${evEmo(e)}<b>${esc(e.title.replace(/^Lactation – /, ''))}</b></td><td>${esc(evTell(e))}</td><td>${dOf(e, sutId())}</td><td>${dOf(e, 'p:sutkalite')}</td></tr>`;
    const fxName = k => capTr((FANT_KEYS.find(([, x]) => x === k) || [k])[0]);
    const MILK_WHEN = { sutbos: 'Süt 8\'in altında (sağıp bitirdin)', sutaz: 'Süt 8–34', sutdolu: 'Süt 70–89', suttasma: 'Süt 90 ve üstü', sutsulu: 'Kalite 25\'in altında', sutkrema: 'Kalite 55–79', sutaltin: 'Kalite 80 ve üstü' };
    // 🥛💦 Milk & Cum tablosu: olay, 🍼 Süt alt sınırı (e.milk), açıklama
  const mcTb = evs => `<table class="bk-t"><tr><th>Olay</th><th>🍼 en az</th><th>Ne olur</th></tr>${evs.map(e => `<tr><td>${e.emojis || ''} <b>${esc(e.title)}</b></td><td>${e.milk != null ? e.milk : '—'}</td><td>${esc(evTell(e))}</td></tr>`).join('')}</table>`;
  BOOKS.push({ id: 'sut', icon: '🍼', title: 'Süt Kitabı', sub: 'ne kadar süt verir, kalitesi, fanteziye özel sütler', chips: ['🩺 litre', '✨ özel sütler'], chapters: [
      { icon: '🍼', title: 'Süt nasıl ölçülür', sub: 'Süt değeri, göğüs kapasitesi, litre', get body() {
        return `<p>Her karakterin <b>🍼 Süt</b> değeri (0–100) göğüslerinin ne kadar dolu olduğudur. 🕰️ Sohbet saatiyle her saat +5 dolar; sağma, emzirme ve onun orgazmı düşürür.</p>
          <p>Litre = Süt % × göğüs kapasitesi. Kapasite 🍒 Boob Size'a göre (iki göğüs toplam):</p>
          <table class="bk-t"><tr><th>Boob Size</th><th>Kapasite</th><th>Saatte dolar</th></tr>${Object.entries(MILK_CAP).map(([k, v]) => `<tr><td>${k}</td><td>${fmtL(v)}</td><td>${fmtL(v * .05)}</td></tr>`).join('')}</table>
          <p>🩺 <b>CarmenKlinik</b> → Hasta takibi: göğüslerdeki süt, kapasite, kalite, özel sütü ve <b>bugüne kadar verdiği toplam süt</b> (Süt her düştüğünde eklenir).</p>`;
      } },
      { icon: '🥛', title: 'Süt kalitesi', sub: 'Sulu, Normal, Kremamsı, Altın', get body() {
        const ups = allEvents().filter(e => (e.onEffects || []).some(f => f.p === 'p:sutkalite'));
        return `<p><b>🥛 Süt Kalitesi</b> (0–100, başta 50) sütün ne kadar koyu ve besleyici olduğudur. Hamileliğin 20. haftasından sonra +15 sayılır.</p>
          <table class="bk-t"><tr><th>Kademe</th><th>Kalite</th></tr><tr><td>💧 Sulu</td><td>0–24</td></tr><tr><td>🥛 Normal</td><td>25–54</td></tr><tr><td>🍦 Kremamsı</td><td>55–79</td></tr><tr><td>✨ Altın</td><td>80+</td></tr></table>
          <table class="bk-t"><tr><th>Olay</th><th>🥛</th></tr>${ups.map(e => `<tr><td>${evEmo(e)}<b>${esc(e.title)}</b></td><td>${dOf(e, 'p:sutkalite')}</td></tr>`).join('')}</table>
          <p>⚡ Kalite 85'i geçince <b>Golden Milk</b>, 20'nin altına inince <b>Watery Milk</b> kendiliğinden olur. Sulandıysa <b>Nourish Her</b> ile besle.</p>`;
      } },
      { icon: '🍼', title: 'Lactation Fantasy olayları', sub: 'sağma, emzirme, pompa, taşma', get body() {
        const evs = allEvents().filter(e => lowS(catOfEv(e).label) === 'lactation fantasy');
        return `<p>📜 Olay → 🍼 Lactation sekmesinde <b>🍼 Lactation Fantasy</b> (eski 🍒 Lactation süt olaylarıyla birlikte). Her olay 🍼 Süt'ü ve bazıları 🥛 Kalite'yi değiştirir; Klinik'teki litre de buna göre değişir.</p>
          <table class="bk-t"><tr><th>Olay</th><th>Ne olur</th><th>🍼</th><th>🥛</th></tr>${evs.map(evRow).join('')}</table>
          <p>⚡ Kendiliğinden gelenler: Süt 95'i geçince <b>Overflow</b>, 5'in altına inince <b>Dry Nipples</b> (boşken sağmaya devam edersen yine gelir).</p>`;
      } },
      { icon: '✨', title: 'Fantezilere özel sütler', sub: 'Cow Girl, Süt Kız, Elf, Wolf, Demon, Sheep…', get body() {
        const rows = Object.entries(SP_MILK).map(([k, t]) => { const e = allEvents().find(x => x.title === t); return `<tr><td>${esc(fxName(k))}</td><td>${e ? evEmo(e) : ''}<b>${esc(t)}</b></td><td>${esc((e || {}).desc || '')}</td></tr>`; }).join('');
        return `<p>Bir fantezi sürerken (ya da rol sabitken, Gothic türü varsa) Lactation Fantasy olaylarında ve onun süt sıvısında o fanteziye özel süt gelir ve cevabı ona göre değişir. Örnek: 🐮 Cow Girl + Milk Maid → <b>Farm Fresh Milk</b>.</p>
          <table class="bk-t"><tr><th>Fantezi</th><th>Süt</th><th>Nasıl</th></tr>${rows}</table>
          <p>🩺 Klinik, karakterin sevdiği fanteziye göre onun <b>özel sütünü</b> de yazar.</p>
          <p>🐾 Yeni hayvan kızlar: 🐺 Wolf Girl'ün sütü dolunayda gümüş gibi parlar, 😈 Demon Girl'ünki tarçınlı ve sıcacıktır, 🐑 Sheep Girl'ünki ılık vanilya gibi kremsidir. Üçünün de kostümü fantezi başlayınca kendiliğinden giyilir.</p>`;
      } },
      { icon: '💬', title: 'Miktara ve kaliteye göre mesajlar', sub: 'boş, az, dolu, taşma, sulu, kremamsı, altın', get body() {
        return `<p>Bir Lactation Fantasy olayından ya da süt sıvısından sonra karakter ikinci bir baloncukla sütünü anlatır: <b>boş</b> ve <b>taşma</b> hep söylenir, diğerleri %55 ihtimalle (kalite Normal değilse çoğu zaman kaliteyi söyler).</p>
          <table class="bk-t"><tr><th>Durum</th><th>Ne zaman</th><th>Örnek</th></tr>${Object.keys(MILK_SAY).map(k => `<tr><td>${k}</td><td>${esc(MILK_WHEN[k])}</td><td><i>${esc(MILK_SAY[k][0])}</i></td></tr>`).join('')}</table>
          <p>🤖 Cevaplar bot kurallarında (<code>=durum =sutbos</code> …): utangaç ve flörtöz kızların kendi cevapları var.</p>`;
      } },
      { icon: '🤱', title: 'Emzirme çeşitleri', sub: 'beşik tutuşu, yan yatarak, kucakta, gece, örtü altında…', get body() {
        const evs = allEvents().filter(e => lowS(catOfEv(e).label) === 'nursing');
        return `<p>📜 Olay → 🍼 Lactation sekmesinde <b>🤱 Nursing</b>. Fantezi sayılmaz: Cow Girl, Elf gibi süren fantezi bozulmaz, emzirirken o fanteziye özel süt gelir. Her biri 🍼 Süt'ü düşürür; sonra karakter miktarına ve kalitesine göre konuşur.</p>
          <table class="bk-t"><tr><th>Olay</th><th>Ne olur</th><th>🍼</th><th>🥛</th></tr>${evs.map(evRow).join('')}</table>
          <p>Her çeşidin 8 cevabı, ayrıca <b>utangaç</b>, <b>flörtöz</b> ve <b>romantik</b> kızların kendi cevapları var. Eat'teki <b>Breastfeeding</b> (onu orgazma götüren emme) ayrı kalır.</p>
          <h4>🤱 Sohbette</h4><ul>
          <li><b>🎯 Şimdi</b>: 🍼 Süt ≥ 80 → Morning, Double Breast, Nurse & Pump · gece Night · sabah Morning · banyoda Bath · yatakta Side-Lying / Cradle · salonda Lap / Laid-Back · dışarıda (park, kafe, araba…) Covered · yorgun / üzgünsen ya da 🤝 Güven &lt; 25 Comfort / Lullaby · 😤 Kıskançlık ≥ 60 Dominant · emzirme kıyafeti giyiliyse Cradle / Switch.</li>
          <li><b>Kendisi ister</b>: Süt ≥ 80 (hamileyse ≥ 50) iken ara sıra "Emer misin?" der; kişiliğine göre (utangaç fısıldar, flörtöz Teasing'le gelir, 👑 Dominant sormadan başlar). "Evet" → olay olur.</li>
          <li><b>Taşma</b>: Süt ≥ 95 → önce ister; 3 turda emzirilmezse <b>Lactation – Overflow</b> kendiliğinden.</li>
          <li><b>Zincir</b>: art arda 3 Nursing → 🫂 Samimiyet +5, ❤️ Aşk +3. Teasing ve Lap Nursing 💗 Uyarılma +30 (onu orgazma götürebilir).</li>
          <li><b>👗 Kıyafet</b>: Nursing olunca göğsü kendiliğinden açılır. Gardıropta 🍼 Emzirme sütyeni ve 🤱 Önden düğmeli emzirme bluzu (rastgele sadece hamilelere).</li>
          <li><b>📱 Kesintiler</b>: Covered → biri geliyor, Night → telefon, Morning → alarm.</li>
          <li><b>🩺 Klinik</b>: son emzirme, toplam sayı, taşmasına kalan saat · <b>🏙️ CarmenCity</b>: sütü olan kız gündüz 🌳 Park'ta emzirme molasında; dokununca sohbet bankta başlar · <b>💝 CarmenAmor</b>: dileği bazen bir Nursing olayı (sabah Morning Nursing).</li></ul>`;
      } },
      { icon: '🥛', title: 'Milk & Cum olayları', sub: 'sütle ön sevişme ve sütlü pozisyonlar', get body() {
        return `<p>🥛 Süt ve meni bir arada. Üç kategori: <b>🥛 Milky Foreplay</b> (📜 Olay → 🍼 Lactation), <b>🍼 Milky Sex</b> (🔥 Pozisyon) ve <b>🧻 Milky After</b> (🌙 Sonrası). Hamile olması gerekmez; doğumdan sonra ya da Lactation Pills ile de olur.</p>
          <ul><li><b>🍼 Süt kapısı</b>: her olayın bir alt sınırı var; onun 🍼 Süt değeri altındaysa olay yazılmaz ("göğüsleri boş"), önerilerde ve olay seçicide de çıkmaz.</li>
          <li>Her olay 🍼 Süt'ü düşürür; <b>Refill Nap</b> ise +20 doldurur.</li>
          <li><b>💦 Bitişler</b> sadece bu pozisyonlardan sonra eşleşir: içe Creampie Let-down ya da karna / göğse Double Cream Tits, Creamy Belly; Milky Anal'dan sonra Milky Anal Creampie.</li></ul>
          <h4>🥛 Ön sevişme</h4>${mcTb(allEvents().filter(e => e.cat === 'c:mvmilkcumfp01x'))}<h4>🔥 Pozisyonlar</h4>${mcTb(allEvents().filter(e => e.cat === 'c:mvmilkcum01x'))}`;
      } },
      { icon: '💦', title: 'Sütlü bitişler ve sonrası', sub: 'let-down, kokteyl, öpücük, yapış yapış sarılma', get body() {
        const fin = allEvents().filter(e => /^mvmc2/.test(e.id)), aft = allEvents().filter(e => e.cat === 'c:mvmilkcumaf01x');
        return `<p>💦 Creampie Let-down korunmaya göre hamilelik ihtimali taşır. Milk &amp; Cum Kiss ve Cocktail ağızla biter; kendiliğinden gelmez, 💋 Sütlü Öpücük, 🍸 Süt Kokteyli ve 🌅 Sabah Sütü sahnelerinin sonunda ⚡ şeridine gelir.</p><h4>💦 Bitişler</h4>${mcTb(fin)}<h4>🌙 Sonrası</h4>${mcTb(aft)}`;
      } },
      { icon: '🎬', title: 'Süt sahneleri ve kombo', sub: 'beş süt sahnesi ve 🔗 kombo', get body() {
        return `<p>Açılış olayını yazınca sahne başlar; göğüsleri boşsa açılış olayı yazılmaz.</p>${evScenes(['süt'])}
          <h4>🔗 Kombo: Süt ve krema</h4><p>Bir 🤱 Nursing olayı → bir 🍼 Milky Sex pozisyonu → sütlü bir olay ya da bitiş, arka arkaya: 🫂 Samimiyet +2, 🥛 Süt Kalitesi +5.</p>`;
      } }] });
  }
  /* 📚 Kitaplık düzeni: her konu tek kitapta. ✨ Carmen 2.0 ve 🎃 Halloween kitapçıkları konularına dağıtılır; Carmen Kitabı'nda
   * Seans Kitabı'yla aynı konudaki bölümler Seans'a taşınır ya da (aynısı orada varsa) kalkar. Eski #/kitap/yeni|halloween/<n>
   * bağlantıları BOOK_OLD (eski sıradaki bölüm nesneleri) ile bölümün yeni yerine gider; render → 'kitap' */
  const BOOK_OLD = {};
  {
    const take = id => { const b = BOOKS.splice(BOOKS.findIndex(x => x.id === id), 1)[0]; BOOK_OLD[id] = b.chapters.slice(); return b.chapters; };
    const yeni = take('yeni'), hw = take('halloween');
    const book = id => BOOKS.find(b => b.id === id).chapters;
    const by = (list, t) => list.find(c => c.title === t);
    const rn = (c, t) => { if (c && t) c.title = t; return c; };
    const putAfter = (list, after, ...cs) => { const i = list.findIndex(c => c.title === after); list.splice(i < 0 ? list.length : i + 1, 0, ...cs.filter(Boolean)); };
    const carmen = book('carmen'), bot = book('bot'), seans = book('seans'), net = book('internet');
    // 🤖 Bot Konuşma: Carmen 2.0 konuşmaları
    putAfter(bot, 'Canlı karakter', ...[['Yeni iltifatlar', 'İltifatlar'], ['Özlem ve buluşma'], ['Öpücük, masaj, banyo, yatak'], ['Sevişirken', 'Sevişirken: sorular ve istekler'],
      ['Sonrası', 'Sevişme sonrası'], ['Hükmetmek ve sahiplenmek'], ['Yaşa göre cevap'], ['Meslekler'], ['Kilo']].map(([t, n]) => rn(by(yeni, t), n)));
    putAfter(bot, 'Kural yazma rehberi', by(yeni, 'Kendi cevaplarını yaz'));
    // 💞 Seans: yeni olaylar, Carmen Kitabı'ndaki miktar / korunma / süt bölümleri, ses efektleri
    putAfter(seans, 'Pozisyonlar', rn(by(yeni, 'Yeni olaylar'), 'Standing, Dry, Massage ve yalama'));
    putAfter(seans, 'Orgazm olayları', by(carmen, 'Süt özellikleri'), by(carmen, 'Cumming: miktar ve meni'), by(carmen, 'Korunma ve hamilelik'));
    putAfter(seans, 'Atmosfer', by(yeni, 'Ses efektleri'));
    // 📖 Carmen: sade araç çubuğu; Seans'a taşınanlar ve Seans'ta aynısı olanlar (Pozisyonlar ve bitiş → Pozisyonlar, Onun orgazmı → Orgazm olayları) çıkar
    putAfter(carmen, 'Sohbetin temelleri', by(yeni, 'Sade sohbet'));
    const gone = ['Pozisyonlar ve bitiş', 'Onun orgazmı', 'Cumming: miktar ve meni', 'Korunma ve hamilelik', 'Süt özellikleri'];
    for (let i = carmen.length; i--;) if (gone.includes(carmen[i].title)) carmen.splice(i, 1);
    // ⏱️ Dayanıklılık, 💥 mod, 🗣️ komutlar, 👗 soyunma: Carmen'in sonuna (bölüm numaraları değişmez)
    carmen.push({ icon: '⏱️', title: 'Dayanıklılık, mod ve komutlar', sub: 'ne kadar çabuk boşalırsın, devam et, beni şaşırt, soyun / giyin', body: `
      <p><b>⏱️ Dayanıklılık</b> (Ben → 👤 Profil, kayıtta da sorulur): boşalmaya karşı direncin. Olaylardan gelen 🥴 Zevk artışın bununla çarpılır; Zevk 80'e ulaşınca boşalırsın:</p>
      <table class="bk-t"><tr><th>⏱️ Dayanıklılık</th><th>Zevk artışı</th><th>Örnek: +10'luk pozisyon</th></tr>
        <tr><td>Very Low</td><td>×2</td><td>+20 · 4 pozisyonda biter</td></tr><tr><td>Low</td><td>×1.5</td><td>+15</td></tr><tr><td>Average / seçilmemiş</td><td>×1</td><td>+10</td></tr>
        <tr><td>High</td><td>×0.75</td><td>+8</td></tr><tr><td>Very High</td><td>×0.5</td><td>+5</td></tr><tr><td>Endless</td><td>×0.3</td><td>+3 · çok uzun sürer</td></tr></table>
      <p>Sadece <b>senin</b> Zevk'inin <b>artışı</b> değişir (en az +1); düşüşler ve karakterin değerleri aynı kalır. Karakter de buna göre konuşur: pozisyonda, Zevk ≥ 60 iken ve sen boşalınca %40 ihtimalle dayanıklılığına göre bir baloncuk ("Şimdiden mi?!", "Sonunda! Ne kadar dayandın"). "Erken gelsem olur mu?", "Tutamıyorum", "Bu sefer dayanacağım" ve "Dayanıklı mıyım?" cevapları da dayanıklılığına göre değişir (❓ Sorular Kitabı). Average'da ek baloncuk yok.</p>
      <p><b>💥 Mode</b> da Zevk artışını çarpar: Gentle ×0.8 … Rough ×1.3, Brutal ×1.5. Sert modda daha çabuk boşalırsın; Zevk'in yükselince karakter "Sertleştireyim mi?" diye sorar, "boşalmak istiyorum" dersen bazen modu kendisi sertleştirir (❔ Onun Soruları → Mod ve boşalma).</p>
      <p><b>🗣️ Komutlar</b>: "Devam et / bir daha" şu anki olayı (pozisyonu) tekrarlar; boşalma, orgazm ve Mode tekrarlanmaz. "Beni şaşırt" rastgele bir pozisyon ya da fantezi başlatır (❤️ sevdikleri öne çıkar, 🚫 / 💔 olanlar atlanır).</p>
      <p><b>👗 Soyunma</b>: bot modunda "Üstünü çıkar", "Altını çıkar", "Sütyenini çıkar", "Tangayı / külotunu indir", "Çoraplarını çıkar", "İç çamaşırlarını çıkar" ya da "Striptiz yap" (hepsi sırayla) yazınca o parçalar bu sohbette çıkar ve karakter kıyafetine göre cevap verir. <b>👚 Giyinme</b>: "Giyin" (hepsi), "Üstünü giy", "Altını giy", "İç çamaşırını giy" çıkanları geri giydirir; sonra o bölge yeniden açılabilir. Hâlâ giyinikken pozisyona geçersen "Etek hâlâ üstümde 😳 Bu kadar mı sabırsızsın?" gibi bir tepki gelir (pozisyon yine olur). ✏️ Düzenleme modunda durum kartında 👗 giyinik / yarı çıplak / çıplak ve çıkan parçalar (üstü çizili) görünür.</p>` });
    // 📰 durum kartları: Carmen'in sonuna (bölüm numaraları değişmez)
    carmen.push({ icon: '📰', title: 'Durum kartları', sub: 'sohbetin akışına düşen ince şeritler: soyunma, Zevk, mod, bitiş, izler, pil, Güven / Aşk', body: `
      <p>Bir olay bir değeri bir eşiğin öbür yanına geçirince sohbete kesintiler gibi küçük bir <b>📰 durum notu</b> düşer: bir emoji ve onun ağzından tırnak içinde bir cümle. Rastgele gelmez; her eşik geçildiği anda <b>bir kez</b> gelir. Karta dokununca üstteki 📊 durum kartı açılır ve yanıp söner.</p>
      <table class="bk-t"><tr><th>Kart</th><th>Ne zaman</th><th>Örnek</th></tr>
        <tr><td>💦 Bitiş</td><td>boşalma etiketli bir olay; içine, kondom yırtılınca, hap varken ayrı</td><td>💦 "İçimi doldurdun… sıcacık" · 😰 "Dur… kondom yırtılmadı, değil mi?!"</td></tr>
        <tr><td>👗 Soyunma</td><td>üstünden bir parça çıkınca; hepsi çıktıysa ayrı cümle</td><td>👗 "Bluz yere düştü… gerisini sen hallet" · 🫣 "Artık üstümde hiçbir şey kalmadı…"</td></tr>
        <tr><td>🥴 Zevk</td><td>senin Zevk'in 50, 80, 95'i geçince; o fark eder</td><td>😈 "Dayanamıyorsun, değil mi?"</td></tr>
        <tr><td>💥 Mod</td><td>Mode değişince: sertleşti ya da yumuşadı</td><td>💥 "Daha sert… evet, böyle!" · 🌸 "Yavaş… böyle daha güzel"</td></tr>
        <tr><td>💜 İz</td><td>yeni bir iz kalınca</td><td>😳 "Yine iz bıraktın… bunu nasıl saklayacağım?"</td></tr>
        <tr><td>🔋 Pil</td><td>oyuncak pili %20'nin altına inince ya da bitince</td><td>🪫 "Ahh… tam da şimdi mi pili bitti?!"</td></tr>
        <tr><td>🤝 ❤️ Güven / Aşk</td><td>25, 50, 75, 100 eşiğinde, iki yönde de; onun ağzından</td><td>🤝 "Artık sana daha çok güveniyorum" · 💔 "Biraz soğudum galiba"</td></tr>
        <tr><td>❔ Onun soruları</td><td>sana soru sormadan hemen önce; konuya göre (sevişirken, korunma, bitişten sonra, senin hakkında, tanışma, sıkıştırma, lezbiyen, fantezi)</td><td>🛡️ "Bunu konuşmadan olmaz" · 👀 "Şimdi sıra bende, sana soracağım"</td></tr>
        <tr><td>❓ Senin soruların</td><td>ona soru sorunca, cevabından önce; Sorular Kitabı bölümüne göre, 🔒 özel sorularda özel tepki</td><td>🙈 "Vücudumu mu merak ediyorsun? Peki…" · 🔒 "Bunu sadece sana söylüyorum, tamam mı?"</td></tr>
        <tr><td>🤲 İsterken</td><td>bir şey isteyince, isteğin önünde</td><td>🥺 "Hayır deme ama, olur mu?"</td></tr>
        <tr><td>🚪 Önerirken</td><td>bir mekan, plan ya da sahne önerince</td><td>🌙 "Burası sıkıcı oldu, kaçalım"</td></tr>
        <tr><td>💐 Övünce</td><td>iltifat edince; istekliyse (🔥 Şehvet / 💗 Uyarılma ≥ 50) daha cesur</td><td>☺️ "Yanaklarım kızardı, öyle bakma" · 👚 "Gömleğimin üst düğmesini açtım, fark ettin mi?"</td></tr>
        <tr><td>🔥 Azgın sözde</td><td>azgın bir şey yazınca</td><td>🥵 "Böyle konuşursan kendimi tutamam"</td></tr>
        <tr><td>😏 Kendiliğinden</td><td>🔥 Şehvet ya da 💗 Uyarılma ≥ 60 iken, sevişmeden önce bazen</td><td>🫦 "Askım omzumdan kaydı… düzeltmeyeceğim"</td></tr>
        <tr><td>🎭 Kişiliğe göre</td><td>Utangaç, Kibirli, Flörtöz, Alaycı, Çocuksu, Duygusal, Romantik, Neşeli, Şımarık, Asi, Özgüvenli, Gizemli, Güvensiz, Gergin, Anaç, Dominant: övgü, azgın söz, istek ve sorularda notların yarısı kişiliğinden</td><td>😳 "Biraz utandım bu azgınlığını görünce" (Utangaç) · 💅 "Biliyorum, söylemene gerek yok" (Kibirli)</td></tr>
        <tr><td>🍒🍑 Bedenine göre</td><td>Boob Size 90+ / 75 ve altı, Butt Size L–XL / XS–S: iltifatta ve kendiliğinden %35; pozisyonda bazen (6 mesaj arayla)</td><td>🍒 "Göğüslerim çok sallanıyor yürüdükçe" · 🍑 "Kalçam her darbede dalgalanıyor, izle"</td></tr>
        <tr><td>🕰️ Ara / saat</td><td>3 saatten uzun aradan sonra ilk olayda; gün dilimi değişince</td><td>🥺 "Özledim seni, nerede kaldın?" · 🌙 "Hava karardı… gece daha güzel olacak"</td></tr>
        <tr><td>🍷 Sarhoşluk</td><td>onun Sarhoşluk'u 30 / 60 / 90'ı geçince</td><td>🥴 "Başım dönüyor… ama güzel dönüyor"</td></tr>
        <tr><td>😤 Kıskançlık</td><td>Kıskançlık 30 / 60 / 90'ı geçince</td><td>😤 "Kim o yazdığın kız?"</td></tr>
        <tr><td>🕵️ Şüphe / 📜 kural</td><td>evliyken Şüphe 30 / 60 / 90'ı geçince, Kural İhlali artınca</td><td>📞 "Yine arıyor! Sessiz ol, açmam lazım"</td></tr>
        <tr><td>🍼 Süt</td><td>Süt 80 / 95'i geçince</td><td>🍼 "Taş gibi oldular, rahatlatman lazım"</td></tr>
        <tr><td>🤰 Hamilelik</td><td>hamile kalınca; haftası ilerleyince (Az'da sadece 13. ve 27. haftada)</td><td>🤰 "Bebek tekmeledi! Elini koy, hisset"</td></tr>
        <tr><td>🩸 Döngü</td><td>döngü evresi değişince</td><td>🔥 "Bugünlerde her şeye daha hassasım"</td></tr>
        <tr><td>😴 Uyku</td><td>uyurken kıpırdayınca, uyanınca</td><td>😴 "Mmm… rüya mı görüyorum?"</td></tr>
        <tr><td>💇‍♀️ Saç</td><td>saç etiketli olayda</td><td>💇‍♀️ "Saçım darmadağın oldu, senin yüzünden"</td></tr>
        <tr><td>🧠 Hafıza</td><td>🧠 olay hafızası bir kuralı tutunca</td><td>🧠 "Bunu geçen sefer de yapmıştık…"</td></tr>
        <tr><td>🔁 İlk kez</td><td>bu karakterle bir pozisyon, fantezi ya da bitiş ilk kez olunca (%50)</td><td>😳 "İlk kez bunu yaptık… unutmayacağım"</td></tr>
        <tr><td>❤️ 💔 Sevdiği olay</td><td>❤️ sevdiği / 💔 sevmediği olay olunca, sohbet başına olay başı bir kez</td><td>😍 "En sevdiğim! Nasıl bildin?" · 💔 "Bunu sevmediğimi biliyorsun…"</td></tr>
        <tr><td>🦄 Fantezi</td><td>bir fantezi / rol bu sohbette ilk kez başlayınca</td><td>🎭 "Artık ben başka biriyim"</td></tr>
        <tr><td>👀 Açık mekân</td><td>gerilim 40 / 70'e gelince</td><td>😰 "Ayak sesleri! Biri geliyor"</td></tr>
        <tr><td>📍 Mekan</td><td>bir mekâna gelince (Az'da %50); yatak, banyo, mutfak, sahil, araba, ofis, kilise, otel, sinema, bar, spor, kamp ya da ev / dışarı / gece / yol grubu</td><td>🏖️ "Kum her yerime girdi"</td></tr>
        <tr><td>🌍 Memleket</td><td>sevişmeden, kendiliğinden ara sıra (Az %8 / Çok %15); 9 bölge, dil ve gelenek</td><td>☕ "Bir Türk kahvesi yapayım mı, falına bakarım"</td></tr>
        <tr><td>🎬 Sahne</td><td>sahne açılınca, adımlarda (Az %20 / Çok %50), bitişe hazır olunca, tamamlanınca, bozulunca; sahnenin kategorisine göre (CarmenEvents → 🎬 Sahneler'de her sahnenin notları görünür)</td><td>🫧 "Su hazır, gel" · 🏁 "Hazırım… bitir artık"</td></tr></table>
      <p><b>Sıklık</b> (sohbet araçları → 📰 Durum kartları: Kapalı / Az / Çok): <b>Az</b>'da (varsayılan) bir olaydan sonra en fazla bir kart çıkar ve kartlar arasında en az üç mesaj olur, bitiş özeti bu beklemeye takılmaz. <b>Çok</b>'ta iki kart birden çıkabilir, bekleme yoktur. Aynı anda birkaç eşik geçilirse sıra: bitiş, soyunma, hamilelik, Zevk, mod, ilk kez, fantezi, sevdiği olay, hafıza, iz, saç, pil, sarhoşluk, kıskançlık, şüphe, süt, döngü, uyku, Güven / Aşk, beden, ara.</p>
      <p>Soru, istek, öneri, övgü ve kendiliğinden gelen notlar kendi beklemesiyle gelir: Az'da en az dört, Çok'ta iki mesaj arayla. Üstünde bir şey kalmadıysa kıyafetsiz, sevişirken sevişmeye uygun hareketler seçilir.</p>
      <p>Mekandaki 💡 ipucu kartları da sürer ama artık en az on mesaj arayla gelir; sohbetin nabzını durum kartları tutar. 🎬 Sahne başlangıcı, adımlar ve sonu artık sohbete yazılmaz, bildirim olarak çıkar; ilerleme 🎬 şeritte görünür.</p>
      <p>🧪 Hepsini sohbete yazmadan denemek için: <a href="#/durum">📰 Durum deneyi</a> (Rehber → 🧪 Deneyler).</p>` });
    // 🦄 Fantezi: Halloween sona eklenir (fantezi bölüm numaraları değişmez)
    book('fantezi').push(...[['Halloween'], ['Pozisyonlar', 'Halloween pozisyonları'], ['Roller', 'Halloween rolleri'], ['Mekanlar', 'Halloween mekanları'], ['Tema', 'Halloween teması'],
      ['Boşalmalar', 'Halloween boşalmaları'], ['Boyutlar ve Succubus laneti']].map(([t, n]) => rn(by(hw, t), n)).filter(Boolean));
    // 🌐 İnternet: Booble, Gothic.com (Halloween'dan), Meisove.com, CarmenSchool
    putAfter(net, 'İnternet nedir?', { icon: '🔍', title: 'Booble', sub: 'arama motoru: bütün siteler buradan', body: `
      <p><a href="#/booble">Booble</a> Carmen'in arama motoru. Site adını, adresini ya da konusunu yaz (ör. <i>ilan</i>, <i>otel</i>, <i>gothic</i>): uyan siteler listelenir.</p>
      <ul><li><b>Enter</b>: tam adres yazdıysan ya da tek sonuç varsa doğrudan o siteye gider.</li>
        <li><b>Şansımı deneyeceğim</b>: ilk sonucu açar.</li>
        <li>📢 <b>Sponsorlu</b>: aradığın kelime bir ilanın adına, mesleğine, şehrine ya da özelliğine uyarsa (ör. <i>hemşire</i>, <i>sarı</i>) en üstte en çok 2 ilan çıkar; VIP ve çevrimiçi olanlar önde. Dokununca Carmen.com, Gothic.com ya da Meisove.com profili açılır.</li>
        <li>🔗 <b>Site bağlantıları</b>: ilk sonucun altında sitenin bölümleri (ör. Carmen.com için 👑 VIP, ✨ Yeni ilanlar, ● Çevrimiçi, 🔥 Kondomsuz); dokununca site o filtreyle açılır.</li>
        <li>✏️ <b>Şunu mu demek istediniz</b>: yazım hatası yaparsan (ör. <i>carmn</i>, <i>tindr</i>) en yakın site önerilir.</li>
        <li>🎨 <b>Doodle</b>: özel günlerde logodaki "o" harfleri değişir (🎃 Cadılar Bayramı, 💘 Sevgililer Günü, 🍂 Sonbahar, 🗜️ Sıkıştırma haftası, 🎄 Yılbaşı…); logoya dokununca ilgili yere gider. Hepsi <a href="#/doodle">🎨 DoodleBooble</a>'da: bugünün doodle'ı, sıradaki için geri sayım, ay ay takvim ve 👁️ Önizle (logoyu o doodle'la gösterir). Booble'ın altındaki <b>🎨 Doodle'lar</b> bağlantısı da oraya gider.</li>
        <li>📌 Arama yapınca logo ve arama kutusu küçülüp üste yapışır; sonuçlar kaydırılırken kutu hep elinin altında.</li>
        <li>Alt menüdeki 🔍 Booble ve eski 🌐 İnternet bağlantısı da buraya gelir; aradığın metin bu oturumda kalır.</li></ul>` });
    putAfter(net, 'Carmen.com', by(hw, 'Gothic.com'), { icon: '🍓', title: 'Meisove.com', sub: 'meyve kızları, doğrudan fanteziyle', body: `
      <p><a href="#/meisove">Meisove.com</a> Carmen.com gibi bir ilan sitesi, ama sadece <b>meyve kızları</b>: slime gibi yumuşacık, aromalı 🍋 Limon, 🍓 Çilek, 🍊 Portakal, 🍷 Şarap ve 🍸 Vodka Kız.</p>
      <ul><li>Puan, VIP, beden ve kondom şartı Carmen.com'la aynı hesaplanır; metinler, kurallar, seanslar ve yorumlar kendine ait.</li>
        <li><b>Ön görüşme yok</b>: 🍓 Tadına bak deyince sohbet doğrudan onun türünün rol fantezisiyle başlar.</li>
        <li>Her meyve kızının özel soruları ve 🥚 egg'leri 🦄 Fantezi Kitabı'nda.</li>
        <li>🎮 <a href="#/station/bahce">Meisove Bahçesi & Bar</a>: meyve ve içki kızlarını CarmenStation oyununda dik, sık, mahzende yıllandır, kokteyl yap (alt menüde 🎮 Oyun).</li></ul>
      <p>İlan kızları sadece bu tarayıcıda saklanır; mesaj atınca karakterlerine eklenir.</p>` });
    putAfter(net, 'CarmenJobs', { icon: '🎓', title: 'CarmenSchool', sub: 'ders bitti, sınıf boş', body: `
      <p><a href="#/okul">CarmenSchool</a>: ders bitti, sınıf boş. Her kızın okulda bir rolü var; mesleğine uyan (öğretmen → 👩‍🏫 Kadın Hoca, öğrenci → 🎒 Öğrenci, dansçı → 🩰 Dans hocası), yoksa rastgele.</p>
      <p>Birine dokununca sohbet doğrudan o rolün fantezisiyle (Kadın Hoca – Öğrenci, Hoca – Öğrenci, Dans Hocası – Öğrenci) başlar; o da rolünün kıyafetini giyer.</p>` });
    putAfter(net, 'CarmenSchool', { icon: '🏙️', title: 'CarmenCity', sub: 'kuşbakışı şehir, kim nerede', body: `
      <p><a href="#/sehir">CarmenCity</a> artık alt menüdeki 🏙️ Şehir sekmesi: kuşbakışı canlı bir şehir. Kuzeybatıda evler ve çiftlik, ortada meydan, Okul, Ofis, Kafe, Hastane, Karakol, Stüdyo, Spor Salonu ve AVM; doğuda Pub, Gece Kulübü, Gazino, Sinema, Otel ve Lunapark; güneyde Park, Masaj Salonu, Sahil ve iskele. Karakterler fotoğraflı kare ikonlarla yollarda yürür, binaya girince binanın üstünde küçük kareyle görünür. Sen de haritadasın: bir yere dokun, oraya yürü. Saat 1 dakikada 1 saat akar (üstteki düğmeyle 240×, gerçek zaman ya da duraklat). Ayrıntılar: <a href="#/kitap/sehir">🏙️ Şehir Kitabı</a>.</p>
      <ul><li><b>🏘️ Evler</b>: Mavi Ev, Bahçeli Ev, Kırmızı Ev, Köşk, Müstakil Ev ve Apartman. Kim nerede oturur karakterin 🏠 Yaşam özelliğine bağlı: Kocasıyla Yaşıyor (💍 Evli ya da 🐂 Hotwife) kocasıyla, Tek Yaşıyor tek, Ev Arkadaşıyla 2–3 kişilik evde. Evler dolunca kalanlar Apartman'ın dairelerine taşınır. Evine dokununca kimlerin oturduğu ve dışarıda olanların nerede olduğu yazar.</li><li><b>Meslek</b> iş yerini belirler: sağlık → Hastane, öğretmen ve öğrenci → Okul, ofis ve teknoloji → Ofis, güzellik ve spor → Masaj Salonu, hizmet → Kafe, sanat ve sahne → Stüdyo, polis → Karakol.</li>
        <li><b>Rutin</b>: iş saatinde (09–17, öğrenci 08–15) işte; sabah Kafe, gündüz Sahil, akşam Pub ya da Sahil, gece Gece Kulübü ya da evde. Bazı sağlıkçılar gece nöbetinde; DJ, dansçı ve barmen gece çalışır, gündüz uyur. Boş zamandaki yer her gün biraz değişir.</li>
        <li><b>🕒 Saat</b>: saat değişince herkes yeni yerine yürür. Akşam gökyüzü turuncuya döner, gece harita kararır; lambalar, neonlar ve gece kulübünün ışıkları yanar.</li>
        <li>Binaya dokun: kartında kimin olduğu, işte mi boş zamanda mı, ne yaptığı ve kimin yolda olduğu yazar; 🚶 Buraya yürü, 🌐 Siteye git. Karaktere dokun: 💬 Mesaj at ya da 🚶 Yanına git.</li>
        <li><b>🚕 Taksi</b>: uzaktaki bir yerin kartında 🚕 Taksiyle git; taksi gelir, hedefin önünde inersin.</li></ul>` });
    putAfter(net, 'CarmenCity', { icon: '✨', title: 'CarmenImpact', sub: 'Genshin kadınları, olaylarıyla', body: `
      <p><a href="#/impact">CarmenImpact</a> Genshin karakterlerinin sitesi: 🎲 Yelan, ⚔️ Clorinde, 🔥 Mavuika ve ☁️ Xianyun. Kartlarda elementi, lakabı, kişiliği ve sana nasıl hitap ettiği yazar.</p>
      <ul><li><b>🎭 Olaylar</b>: her karakterin iki olayı var. Dokununca sohbet o olayın sahnesiyle (saat + mekan), rolüyle ve onun ilk sözüyle başlar; sohbet teması da karaktere göre değişir.</li>
        <li><b>💬 Sohbet et</b>: rol olmadan sohbet açar; daha önce konuştuysan son sohbete döner.</li>
        <li><b>🌠 Dilek tut</b>: rastgele bir karakter ve olayı seçer, ⭐⭐⭐⭐⭐ ile başlatır.</li>
        <li>Karakter ilk kez açılınca hazır karakterden (Oluştur → ✨ Genshin) karakterlerine eklenir; sonra hep o kullanılır.</li>
        <li>Sorular, 🥚 egg'ler ve kesintiler <a href="#/kitap/genshin/0">✨ Genshin Kitabı</a>'nda.</li></ul>` });
    putAfter(net, 'CarmenImpact', { icon: '🎰', title: 'CarmenGasino', sub: 'gazinonun Bunny Girl\'leri', body: `
      <p><a href="#/gasino">CarmenGasino</a> gazinonun tavşan kızlarının sitesi. Her gece (sabah 06:00'da değişir) ilanlardan ve karakterlerinden 6 kız birer masada çalışır.</p>
      <ul><li><b>🎭 Masalar</b>: 🎡 Rulet Masası, 🃏 Blackjack, 🍸 Kokteyl Servisi, 🎰 Jackpot Ödülü (VIP süit), 💃 Sahne Arkası (kulis) ve ♠️ Strip Poker. Dokununca sohbet o masanın sahnesiyle (saat + mekan), rolüyle ve onun ilk sözüyle başlar; tavşan kostümünü giyer, tema gece ve altın olur.</li>
        <li><b>💬 Sohbet et</b>: rol olmadan sohbet açar; daha önce konuştuysan son sohbete döner.</li>
        <li><b>🎰 Jackpot çevir</b>: bu gecenin kızlarından birini rastgele bir masayla başlatır.</li>
        <li>Rol sürerken kendi mesajları, pozisyon ve boşalma cevapları, kesintileri (jackpot sireni, rulet topu, güvenlik kamerası…) var. Sorular ve 🥚 egg'ler 🦄 Fantezi Kitabı → 🎰 Gazino Bunny'de.</li></ul>` });
    putAfter(net, 'CarmenGasino', { icon: '⛪', title: 'CarmenChurch', sub: 'manastırın rahibeleri ve başrahibeleri', body: `
      <p><a href="#/kilise">CarmenChurch</a> manastırın ilan sitesi. Carmen.com ilanlarındaki her kız burada bir rol üstlenir: 🕯️ Rahibe ya da ⛪ Başrahibe (olgun olanlar ve bazıları).</p>
      <ul><li><b>🎭 Günahlar</b>: 🕯️ Günahkâr (hücre), 🙏 Dua Sırası (kilise), 📿 Tespih Bağı (hücre), 💧 Kutsal Su Banyosu (hamam), 🍎 Bahçede Yasak Meyve (bahçe), 🪟 İtiraf Kabini, ⛪ Sunak Önünde (şapel). Başrahibe: 🗝️ Bahçıvan (odası). Dokununca sohbet o sahneyle, cübbe kombiniyle ve onun ilk sözüyle başlar.</li>
        <li><b>👗 Cübbe Altı</b>: Rahibe sohbetinde ⚡ Kısayollar'da bekleyen kıyafet olayı. Cübbe üstünde kalır, sütyen ve külot gider.</li>
        <li><b>🔔 Çanı çal</b>: rastgele bir rahibe ve günahıyla başlatır.</li>
        <li>İlan sayfasında 📜 Manastır kurallarım, 🕯️ günahları ve 📏 sınırları yazar. Sorular, 🥚 egg'ler ve kesintiler 🦄 Fantezi Kitabı → 🕯️ Rahibe ve ⛪ Başrahibe'de.</li></ul>` });
    putAfter(net, 'CarmenChurch', { icon: '🚜', title: 'CarmenFarm', sub: 'hayvan fantezisi ilanları', body: `
      <p><a href="#/ciftlik">CarmenFarm</a> hayvan fantezisi (pet play) ilan sitesi. Carmen.com ilanlarındaki her kız burada bir hayvan kız rolüne girer: sevdiği hayvan kız olayı varsa o, yoksa ilana sabit bir hayvan.</p>
      <ul><li><b>🐾 Hayvanlar</b>: 🐱 Kedi (çatı katı), 🐮 İnek (ahır, sabah sağımı), 🐰 Tavşan (sebze bahçesi), 🦊 Tilki (mısır tarlası), 🐶 Köpek (veranda), 🦄 Unicorn (çayır), 🐺 Kurt (orman, dolunay), 🐑 Koyun (şömine başı). Dokununca sohbet o sahneyle, kostümüyle ve onun ilk sözüyle başlar.</li>
        <li><b>📜 Çiftlik kuralları</b>: sadece yetişkinler; gerçek hayvan yok, kulak, kuyruk, çan ve tasma kostümdür; her ilanda güvenli kelime var.</li>
        <li><b>🎲 Çiti aç</b>: rastgele bir kız ve hayvanıyla başlatır.</li>
        <li>İlan sayfasında 📜 Çiftlik kurallarım, 🐾 hayvanları ve 📏 sınırları yazar.</li></ul>` });
    const nb = BOOKS.find(b => b.id === 'internet');
    nb.sub = 'Booble, Carmen.com, Gothic, Meisove, Fans, Gram, Flix, Stay, Live, Party, Shop, Jobs, School, City, Impact, Klinik, İtiraf, Creative, Choise, Play, DeepHugging, Station';
    nb.chips = ['22 site', 'sohbete bağlanır'];
    // 📱 Fantezi: kesintiler en sona (fantezi bölüm numaraları değişmez)
    book('fantezi').push({ icon: '📱', title: 'Kesintiler', sub: 'telefon çaldı… fantezide özel durumlar', body: `
      <p>Sohbette ⋯ Diğer → <b>📱 Kesintiler</b> açıksa (varsayılan açık) pozisyon ya da fantezi olayından sonra bazen bir kesinti olur: 📱 telefon çalar, 🚪 kapı çalınır, 🏠 komşu duvara vurur, 🔔 mesaj gelir. Kapatırsan hiç gelmez.</p>
      <ul><li><b>Ne sıklıkta</b>: normalde %6, bir fantezi sürüyorsa %12, 🤫 Cheating'de %22 (yakalanma hâlleriyle). Arka arkaya 8 mesaj içinde ikinci kesinti gelmez.</li>
        <li><b>Fanteziye özel</b>: fantezi sürerken kesintilerin çoğu (%70) o fanteziye aittir: Cat Girl'de süt kabı devrilir, Bondage'da kelepçe anahtarı düşer, Vampir'de şafak söker, Taksi'de benzin biter… Her fantezinin en az 5 durumu var.</li>
        <li><b>Cevap</b>: bot modunda karakter o duruma uyan cevaplardan biriyle karşılık verir.</li>
        <li>Hepsini görmek ve denemek için 🧭 CarmenGuide → <a href="#/kesinti">📱 Kesinti deneyi</a>.</li></ul>` });
    // 🗂️ raf sırası
    const ORDER = ['carmen', 'bot', 'seans', 'olay', 'hafiza', 'fantezi', 'bdsm', 'ofis', 'okul', 'kilise', 'gece', 'yaz', 'disari', 'ev', 'sut', 'soru', 'onun', 'ovgu', 'komut', 'neden', 'yedek', 'kisilik', 'grup', 'ulke', 'internet', 'oyun', 'genshin', 'amor'];
    BOOKS.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
  }
  /* 📚 4 cilt: eski kitaplar birer kısım olur. Her cildin 1. sayfası 📑 İçindekiler, her kısmın başında açılış sayfası (ne anlatır,
   * bölümleri, ilgili kısımlar). Eski #/kitap/<kitap>/<n> bağlantıları BOOK_OLD ile yeni sayfaya gider; kısım açılışının başlığı eski kitap adıdır */
  /* 🏙️ Şehir Kitabı (#/kitap/sehir): alt menüdeki Şehir sekmesi; tablolar js/city.js'teki canlı veriden (Stories.City: BLD, AREAS, EVENTS, STYLE, TIER) */
  const CITY_B = () => Stories.City || {};
  BOOKS.push({ id: 'sehir', icon: '🏙️', title: 'Şehir Kitabı', sub: 'canlı şehir, binalar, karakterler, ayaküstü konuşma, etkinlikler', chips: ['🗺️ harita', '🗣️ ayaküstü', '🎭 6 tarz', '🎉 etkinlik', '🪧 pano'], chapters: [
    { icon: '📖', title: 'Şehir nasıl kullanılır', sub: 'sekme, harita, saat, yürümek', body: `
      <p>🏙️ <b>Şehir</b> alt menüde kendi sekmesidir: kuşbakışı, canlı bir şehir. Karakterlerin saatlerine göre işe, sahile, gazinoya yürür; arabalar yollarda, yayalar kaldırımda, denizde tekneler gezer.</p>
      <ul><li><b>🚶 Yürümek</b>: haritada bir yere dokun, kaldırımlardan ve yaya yollarından yürüyerek gidersin. Binaların içinden geçmezsin; dokunduğun yer bir binanın içindeyse en yakın yolda durursun. Kaldırımlar iki kişinin yan yana yürüyeceği kadar geniştir.</li>
        <li><b>👆 Basılı tut</b>: haritayı sürüklemeden basılı tutarsan parmağının yönüne yürürsün; parmağını kaydırınca yön değişir, bırakınca durursun. Binaya ve denize girmezsin, duvar boyunca kayarsın.</li>
        <li><b>🚕 Taksi</b>: uzaktaki bir binanın ya da alanın kartında <b>🚕 Taksiyle git</b>. Yakındaki bir yoldan sarı taksi gelir, biner ve hedefin önünde inersin (yürümekten ~2,5× hızlı); varınca kartı açılır. Taksi gelirken başka yere yürürsen taksi iptal olur, yoldayken haritaya dokunamazsın.</li>
        <li><b>🎯 Kamera</b>: sürükle, iki parmakla ya da ＋ / － ile yakınlaş. 🎯 kamerayı sana getirir.</li>
        <li><b>⏩ Saat</b>: şehirde 1 dakika 1 saattir. Üstteki düğmeyle 240×, gerçek zaman ya da duraklat. Akşam gökyüzü turuncuya döner, gece lambalar ve neonlar yanar.</li>
        <li><b>🕰️ Sohbet saati</b>: şehirden bir sohbete geçersen (ayaküstü, 💬 Sohbete geç, 💬 Mesaj at) sohbetin saati şehrin o anki saatine eşitlenir.</li>
        <li><b>🏷️ Adlar</b>: binaların adı dokununca görünür; kartında kim var, ne yapıyor yazar.</li>
        <li><b>🏖️ Sahil ve park</b>: açık alana dokununca oraya yürürsün (kumda, parkta); aynı yere bir daha dokununca kartı açılır.</li>
        <li><b>🚪 İç mekân</b>: bir binanın kartında <b>🚪 İçeri gir</b>. Oda açılır: mobilyalar ve içeridekiler; dokunduğun yere yürürsün, birine dokunursan mesafe sorunu olmadan konuşursun. Kapıdan ya da 🚪 Dışarı çık ile çıkarsın.</li>
        <li><b>🏡 Senin evin</b>: mahallede pembe çatılı ev; ilk açılışta önünde başlarsın. İçeri girebilir ya da <b>💌 Eve davet et</b> ile tanıdığını çağırırsın.</li>
        <li><b>🚗 Araban</b>: evinin önünde pembe bir SUV'un var. Sağdaki 🚗 ile (ya da arabana dokunup <b>🔑 Bin</b>) binersin; uzaktaysa önce yanına yürürsün. Sürerken haritaya dokun: yollardan gidersin; hedef bir bina ya da kişiyse varınca park edip iner, kalanını yürürsün. Basılı tutarsan o yöne sürersin. 🅿️ ile park edip inersin. Yanındaki kızlar (eşlik edenler) seninle biner; eve davet ettiğin kız arabaya biner ve beraber eve sürersiniz.</li>
        <li><b>📱 Şehir telefonu</b>: sağ üstteki 📱 şehirde başlayan bütün sohbetlerini ve şehir gruplarını listeler (en yeni önce, okunmamışta ● ). Dokununca o sohbet açılır; geri dönünce şehre dönersin.</li>
        <li><b>👫 Sohbetten sonra</b>: şehirden bir sohbete geçip geri döndüğünde (3 saat içinde) o kişi yanındadır ve peşinden gelir. Kartında <b>🏡 Eve davet et</b> ile beraber eve yürürsünüz, <b>👋 Vedalaş</b> ile yoluna devam eder.</li>
        <li><b>🚶‍♀️ Eve beraber yürüme</b>: davet ettiğin kız (ya da iki kız) önce yanına gelir, uzaktaysa yakına taksiyle gelir. Sonra seni evine götürürsün: o da arkandan yürür, yolda konuşur ("Elimi tutsana 🤭"). İstediğin yoldan yürüyebilirsin; kapına varınca sohbet evinde, şehir saatiyle başlar. Tanıdığın birinin kartında <b>🏡 Eve davet et</b>, ayaküstü konuşmayı kazanınca <b>🏡 Eve götür</b> de aynısını yapar. Vazgeçmek için ona dokun, <b>👋 Davetten vazgeç</b>.</li></ul>` },
    { icon: '🗺️', title: 'Bölgeler ve binalar', sub: 'hangi bina hangi siteye açılır', get body() {
      const B = CITY_B().BLD || [], A = CITY_B().AREAS || [];
      return `<p>Batıda büyük bir mahalle, kuzeyde tepe villaları, kuzeybatıda eski evler ve çiftlik, ortada meydan ve iş yerleri, doğuda eğlence caddesi, güneyde park, sahil ve iskele. Her caddenin ve yaya yolunun iki yanında yola dönük dükkanlar, barlar, evler ve apartmanlar dizilidir. Karakterler 17 evde ve apartmanın dairelerinde oturur.</p>
        <table class="bk-t"><tr><th>Bina</th><th>Site</th></tr>${B.map(b => `<tr><td>${b.ic} ${esc(b.n)}</td><td>${b.s ? `<a href="${b.s}">${esc(b.sn)}</a>` : '—'}</td></tr>`).join('')}
        ${A.map(a => `<tr><td>${a.ic} ${esc(a.n)}</td><td>açık alan: içeride kaybolmaz, dolaşırlar</td></tr>`).join('')}</table>
        <p>🪧 <b>Reklam panoları</b> ana caddelerde ve sahil yolundadır; reklam 12 saniyede bir değişir (Carmen siteleri ve carmen.com kızları). Dokununca reklama gidersin.</p>`;
    } },
    { icon: '👥', title: 'Karakterler ve yabancılar', sub: 'rutin, ten, kıyafet, beden', body: `
      <ul><li><b>🗓️ Rutin</b>: kayıtlı karakterlerin mesleğine göre iş saatinde işte, boş zamanda sahilde, kafede, AVM'de, akşam sinemada, gazinoda, gece kulüpte ya da evde.</li>
        <li><b>🏠 Yaşam</b>: karakterin <b>🏠 Yaşam</b> özelliği şehirdeki hanesiyle aynıdır: 🧍 <b>Tek Yaşıyor</b> → tek kişilik ev, 👭 <b>Ev Arkadaşıyla</b> → 2–3 kişilik ev (tek kalırsa şehirde olmayan bir ev arkadaşıyla), 💍 <b>Kocasıyla Yaşıyor</b> → kocasıyla ev. Kocasıyla Yaşıyor ile 💍 Evli anahtarı birbirine bağlıdır: hangisini son değiştirdiysen öteki ona uyar. Özelliği olmayan eski karakterlere id'ye göre sabit biri verilir (~%40 tek).</li>
        <li><b>💬 Mesajlarda</b>: cevaplarına bazen yaşamına uyan bir ek gelir (tek: "evde kimse yok 😈", ev arkadaşı: "sessiz ol, yan odada 🤫", kocasıyla: "kocam salonda maç izliyor 🙈"). "Kiminle yaşıyorsun? / Ev arkadaşın var mı?" sorusuna ona göre cevap verir. Tek ya da kocasıyla yaşayan "ev arkadaşım…", evli olmayan "kocam…" diye başlayan cevapları seçmez.</li>
        <li><b>🙋‍♀️ Yabancılar</b>: her gün carmen.com'un kaydedilmemiş 56 kızına kadar şehirde gezer. Adı ❔ görünür; konuşunca öğrenirsin. Kaldırımlarda 520 yaya, yollarda 150 araba (her altısından biri taksi) dolaşır; yayalar hep senin çevrende toplanır, sokaklar boş kalmaz. Yayalar da carmen.com kızlarıdır (fotoğraflı); birine dokununca yabancı karaktere dönüşür: süzebilir, konuşabilirsin.</li>
        <li><b>🧴 Çerçeve</b>: ikonun çerçevesi ten rengidir (profil kartındaki Ten).</li>
        <li><b>👀 Süz</b>: kıyafeti (iş kıyafeti, plajda bikini, kulüpte mini elbise, evde şort…), 📏 boyu ve 🍒 göğüs / 🍑 kalça bedeni hemen görünmez; kartında <b>👀 Süz</b> düğmesine basınca açılır. Süzdüğünü fark eder, başının üstünde tepki baloncuğu çıkar: "Fotoğraf çeksene, daha uzun sürer 📸"</li>
        <li><b>👥 Kendi aralarında</b>: yürüyen 2–3 kişi bazen kaldırımda buluşup sohbet eder; gri baloncuklarda sırayla konuşurlar (elbiseler, partiler, dedikodu), bitince yollarına devam ederler. Birine dokunup <b>👥 Sohbete katıl</b> dersen yanlarına yürürsün: konuşma dokunduğun kızla olur, diğerleri araya girer ("Kızım, bu sana yürüyor 😂"). Vedalaşınca grup dağılır.</li>
        <li><b>🏖️ Sahil</b>: kumsal uzadı ve genişledi; gündüz havlularında güneşlenenler, şemsiyeler ve ayakta sohbet eden küçük gruplar vardır ("Voleybol oynayalım mı? 🏐").</li>
        <li><b>📱 Telefonda</b>: bazıları yürürken telefonla konuşur, yavaşlar; baloncukta konuşmanın onun tarafını okursun.</li>
        <li><b>🚗 Trafik</b>: arabalar öndeki araca yaklaşınca yavaşlar, gerekirse durur; yayalar birbirinin içinden geçmez, kaldırımda farklı çizgilerde yürür.</li>
        <li><b>🧑‍🤝‍🧑 Arabadakiler</b>: arabalarda koltuk sayısı kadar yolcu olur (otobüs kalabalıktır); yakından fotoğrafları görünür. İki ve daha fazla kişinin olduğu arabalarda kendi aralarında konuşurlar ("Şu şarkıyı aç! 🎶", "Sağdan dön, sağdan!"). Arabalar hep senin çevrende dolaşır.</li>
        <li><b>🗺️ Semtine göre</b>: sokak sohbetleri bulunduğu yere göre değişir: mahallede komşu ve bahçe, merkezde iş ve alışveriş, eğlence caddesinde karaoke, kokteyl ve kumarhane, sahil şeridinde dondurma ve sörf; gece ise kulüp, topuklular ve shotlar. Telefon konuşmaları da gece değişir.</li></ul>` },
    { icon: '✋', title: 'Durdurmak ve ayaküstü konuşmak', sub: 'mesafe, hamleler, ilgi', get body() {
      return `<ul><li><b>✋ Durdurmak</b>: yakınındaki (${CITY_B().STOP_R || 240} birim) bir karaktere dokununca durur ve seni bekler. Uzaktaysa durmaz: <b>🏃 Peşinden git</b>, yaklaşınca durur.</li>
        <li><b>🗣️ Ayaküstü konuş</b>: butonla değil, yazarak konuşursun. Ne yazdığını anlar: iltifat ("çok güzelsin"), espri, davet ("kahve içelim mi?"), cesur söz ya da kabalık. Her cevap 💗 ilgi barını oynatır. 100 olursa (ya da ilgi 70'ken davet tutarsa) numarasını verir; üç kez üst üste ters giderse gider ve bir süre seninle konuşmaz. Burada olay tetiklenmez.</li>
        <li><b>💡 Öneriler</b>: yazı kutusunun üstünde örnek cümleler çıkar (bir soru, bir iltifat ya da espri, ilgi arttıkça davet ve cesur söz; o sana soru sorduysa cevap önerileri). Dokununca kutuya gelir, istersen değiştirip gönderirsin. İyi giden her cevapta ilgi hızlı dolar.</li>
        <li><b>❓ Soru sor</b>: adını, yaşını, işini, nasıl olduğunu, nereye gittiğini, ne yaptığını, sevgilisi olup olmadığını, hobisini, nerede oturduğunu sorabilirsin; kendi bilgileriyle cevap verir. İlişkisi profilindeki 💍 Relationship ve 🏠 Yaşam ile aynıdır: evliyse "Evliyim 💍" der, sevgilisi varsa saklamaz. Yabancı, ilgisi düşükken adını hemen söylemez.</li>
        <li><b>💭 O da sorar</b>: arada sana soru sorar ("Sevgilin var mı? 😏", "Beni neden durdurdun? 😄"). Cevap verirsen ilgisi artar; tek kelimelik cevap hoşuna gitmez. Üst üste boş laflar onu sıkar.</li>
        <li><b>✋ Seni durdurmak</b>: yürüyen bir kız bazen "Hey! Dur bir saniye! ✋" diye seslenip yanına koşar; yetişince seni durdurur ve konuşmayı o başlatır ("Saat kaç biliyor musun? 🙂", sevgilin "Aşkım! Dur, öpmeden gitme 😘").</li>
        <li><b>📍 Mekân</b>: kulüpte ve gazinoda cesur, kafede ve sahilde espri ve iltifat daha çok işe yarar. İş başındaysa zordur. Aynı hamleyi üst üste yapmak şansı düşürür.</li>
        <li><b>💍 Evli</b>: bazen "Kocam buralarda olabilir 😳" der; cesur hamle risklidir.</li>
        <li><b>📣 Laf atma</b>: yakınından (${CITY_B().LAF_R || 170} birim) geçen karakterler bazen sana laf atar; başının üstünde baloncuk çıkar. Söz tanışıklığa (yabancı "Psst! Evet, sen 👀", sevgilin "Aşkııım! 😍"), tarzına, geceye, etkinliğe ve evliliğe göre değişir. 30 saniye içinde ona dokunup <b>😏 Karşılık ver</b> dersen konuşma o sözle ve 💗 +${CITY_B().LAF_I || 10} ilgiyle başlar. Gece ve etkinlik varken daha sık laf atarlar; aynı kişi dakikada bir kez.</li></ul>`;
    } },
    { icon: '🎭', title: 'Kişilik ve tanışıklık', sub: 'konuşma tarzları, ilgi başlangıcı', get body() {
      const S = CITY_B().STYLE || {}, SO = CITY_B().STYLE_OF || {}, TI = CITY_B().TIER || {}, sg = v => (v > 0 ? '+' : '') + Math.round(v * 100);
      return `<p>Ayaküstü konuşma karakterin <b>💫 Kişilik</b> özelliğine ve seni ne kadar tanıdığına göre değişir: selamı, cevapları, hangi hamleyi sevdiği ve ilginin nereden başladığı.</p>
        <table class="bk-t"><tr><th>Tarz</th><th>Kişilikler</th><th>😊 / 😂 / ☕ / 😏</th></tr>${Object.entries(S).map(([k, s]) => `<tr><td>${s.l}</td><td>${Object.keys(SO).filter(x => SO[x] === k).map(esc).join(', ')}</td><td>${['iltifat', 'espri', 'davet', 'cesur'].map(t => sg(s.p[t])).join(' / ')}</td></tr>`).join('')}</table>
        <table class="bk-t"><tr><th>Tanışıklık</th><th>Ne zaman</th><th>💗 başlangıç</th></tr>
        ${[['yeni', 'yabancı, hiç konuşmadın'], ['tanis', 'şehirde tanıştın ya da az yazıştınız'], ['yakin', '15+ mesaj'], ['sevgili', '60+ mesaj']].map(([k, w]) => TI[k] ? `<tr><td>${TI[k].l}</td><td>${w}</td><td>${TI[k].i}</td></tr>` : '').join('')}</table>
        <p>💕 Sevgilinle senin cümlelerin de değişir ("Hadi bize gidelim"), o da "Aşkım! 😍" diye karşılar.</p>`;
    } },
    { icon: '💬', title: 'Sohbete geçmek', sub: 'tavlamak, doğrudan sohbet, mekân kartı', body: `
      <ul><li><b>📱 Tavlamak</b>: ayaküstü konuşmada 💗 ilgi dolunca <b>💬 Sohbete geç</b>. Yabancıysa yeni karakterin olur ve CarmenCity sohbeti onun ilk mesajıyla açılır.</li>
        <li><b>💬 Doğrudan</b>: tanıdığın birini durdurduysan ayaküstü konuşmadan doğrudan <b>💬 Sohbete geç</b>. Son sohbetine devam edilir.</li>
        <li><b>📍 Geçiş</b>: sohbete "🕰️ saat · mekân · 🏙️ Şehirde karşılaştınız" satırı ve mekân kartı eklenir (sahil, park, bar, sinema…), sonra onun selamı gelir. Sohbetin saati şehrin saatidir.</li></ul>` },
    { icon: '🎉', title: 'Etkinlikler', sub: 'günün programı, haber bandı', get body() {
      const E = CITY_B().EVENTS || [], hh = h => String(h % 24).padStart(2, '0') + ':00';
      return `<p>Her gün aşağıdakilerden 5'i yapılır; üstteki 📣 bantta günün programı kayar, süren etkinliğin yanında 🔴 vardır. Boştaki karakterler ve yabancılar etkinliğe akar; etkinlik mekânında 💗 ilgi biraz yüksek başlar ve tavlama şansı artar.</p>
        <table class="bk-t"><tr><th>Etkinlik</th><th>Mekân</th><th>Saat</th></tr>${E.map(e => `<tr><td>${e.ic} ${esc(e.n)}</td><td>${esc(((CITY_B().BLD || []).concat(CITY_B().AREAS || [])).find(b => b.k === e.k)?.n || e.k)}</td><td>${hh(e.h[0])}–${hh(e.h[1])}</td></tr>`).join('')}</table>`;
    } }
  ] });
  // 🚀 Carmen 3.0 Kitabı: güncellemenin tanıtımı; tablolar uygulamanın güncel verisinden (js/data/c3.js, şehir, karakterlerin) okunur
  const c3Tbl = (head, rows) => `<table class="bk-t"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
  /* 📜 Hikâye Kitabı: Hikâye Modu (js/data/story.js); tablolar veriden okunur */
  const hkBkQuests = ch => { const D = Stories.STORY || { QUESTS: [], SCENES: {}, CHARS: {} };
    return `<table class="bk-t"><tr><th>Görev</th><th>Kiminle</th><th>Adımlar</th></tr>${D.QUESTS.filter(q => q.ch === ch).map(q => `<tr><td>${q.ic} <b>${esc(q.t)}</b><br><small>${esc(q.d)}</small></td><td>${esc((D.CHARS[q.who] || {}).n || '')}</td><td>${q.steps.map(s => s.go ? `🗺️ ${esc(s.t)}${s.hn ? ` <small>⏰ ${esc(s.hn)}</small>` : ''}` : `💬 ${(D.SCENES[s.sc] || {}).ic || ''} ${esc((D.SCENES[s.sc] || {}).t || s.sc)}`).join('<br>')}</td></tr>`).join('')}</table>`; };
  BOOKS.push({ id: 'hikaye', icon: '📜', title: 'Hikâye Kitabı', sub: 'Hikâye Modu: Taréque\'nin Carmen\'deki ilk dönemi', chips: ['📜 yeni', '💗 yakınlık', '🔥 arzu', 'Prolog + Bölüm I'], chapters: [
    { icon: '📖', title: 'Hikâye Modu nasıl oynanır', sub: 'görevler, şehir, sohbet, seçimler', get body() {
      return `<p>📜 <b>Hikâye Modu</b> GTA gibi oynanır: görevler 🏙️ şehirde başlar, sahneler kızlarla 💬 sohbette akar. Görev günlüğü <a href="#/me/hikaye">Ben → 📜 Hikâyeler</a>'dedir.</p>
        <ul><li><b>⭐ Takip et</b>: Hikâyeler'de bir görev seç. Şehirde üstte sarı hedef şeridi çıkar; dokununca hedefe rota çizilir ve yürürsün (arabadaysan sürersin).</li>
          <li><b>📜 İşaret</b>: hedef binanın üstünde sarı bir elmas; takip ettiğinin üstünde ışık sütunu, ekran dışındaysa kenarda ok. Oraya varınca ya da binaya girince sahne başlar.</li>
          <li><b>⏰ Saat</b>: bazı görevler belli saatte başlar (Marte gece döner, Bar Medusa gece açılır). Erken gelirsen işaret gri olur; şehirde saati ilerlet.</li>
          <li><b>💬 Sahne</b>: o kızın 📜 Hikâye sohbetinde (birden çok kız varsa hikâye grubunda) mesaj mesaj akar. ❔ Seçimler sohbet çubuğundadır; seçtiğin cümle senin mesajın olur.</li>
          <li><b>🎬 Olaylar</b>: sahne bazen mevcut bir olayı teklif eder (Stair Tease, Kissing, Dance Floor Grind…). Seçersen sohbete olay kartı düşer ve sahne o olayı kendine özel anlatır; bot cevabı, mekân değişimi ya da başka sahne gelmez. İstemezsen <b>▸ Devam</b>.</li>
          <li>Sahne arasında sohbetten çıkabilirsin; döndüğünde kaldığı yerden sürer. Sahnede kendin yazarsan kız kendi ağzıyla kısa bir cevap verir ve sahne sürer. Hikâye kendi içindedir: sahne sürerken ⚡ kısayollar, 💡 Lia, sahne / bölüm teklifleri ve elle olay yazma kapalıdır.</li>
          <li><b>🎁 Ödül</b>: görev bitince para hesabına eklenir. Hikâye kızları gerçek karakterdir: Rehber'de, şehirde ve profillerinde görünürler.</li>
          <li>Hikâye sahneleri ⚡ kısayollara ve 🎬 Sahneler'e karışmaz; dersleri <a href="#/events/hikaye">CarmenEvents → 📜 Hikâye</a>'dedir.</li></ul>`;
    } },
    { icon: '💗', title: 'Yakınlık ve arzu', sub: 'kalp ve beden, iki ayrı değer', get body() {
      const D = Stories.STORY || { HEAT: [], CH: [] };
      return `<p>Her kızın iki değeri vardır. <b>💗 Yakınlık</b> (0–10) kalbi, <b>🔥 Arzu</b> bedeni ölçer. Geri çekilmek, dinlemek, nazik olmak yakınlığı; ileri gitmek, bakmak, dokunmak arzuyu artırır. Bazı kızlar birini ötekinden çok ödüllendirir.</p>
        <table class="bk-t"><tr><th>Basamak</th><th>Arzu</th></tr>${D.HEAT.map(([n, ic], i) => `<tr><td>${i}</td><td>${ic} ${esc(n)}</td></tr>`).join('')}</table>
        <p>Her bölümün bir üst sınırı var: ${D.CH.filter(c => c.cap != null).map(c => `<b>${esc(c.n)}</b> ${(D.HEAT[c.cap] || [''])[0]}`).join(', ')}. İlk öpücükler çoğu zaman bir şeyle kesilir: telefon, kapı, bir arkadaş.</p>
        <p>Değerler <a href="#/me/hikaye">Ben → 📜 Hikâyeler</a>'deki 💞 Karakterler listesinde görünür; seçim yaptığında sohbete kısa bir not düşer (💗 Marte +1 · ✨ Kıvılcım).</p>`;
    } },
    { icon: '💞', title: 'Karakterler', sub: 'Marte, Salma, Elisa, Leire, May, Clara, Viola, Liberta, Alisa', get body() {
      const D = Stories.STORY || { CHARS: {} };
      return `<p>Hepsi 18 yaşından büyük, hepsinin kendi kişiliği, konuşma tarzı ve derdi var.</p>${Object.values(D.CHARS).map(C => `<h4>${C.ic} ${esc(C.n)}, ${C.age} · ${esc(C.role)}</h4><p>${esc(C.about)}</p><ul><li><b>Kişilik:</b> ${C.pers.map(esc).join(', ')}</li><li><b>🗣️ Konuşma:</b> ${esc(C.talk)}</li></ul>`).join('')}`;
    } },
    { icon: '🧳', title: 'Prolog: Bavul ve Anahtar', sub: 'gar, merdiven, kafe, oryantasyon', get body() {
      return `<p>Taréque, 19 yaşında, mimarlık okumak için Carmen'e gelir. İlk gün dar bir merdivende Marte, ertesi sabah dökülen bir kahvede Salma, akşam oryantasyon partisinde Elisa ve Leire.</p>${hkBkQuests(0)}`;
    } },
    { icon: '🌆', title: 'Bölüm I: Yeni Şehir, Yeni Ben', sub: 'ilk ders, ilk iş, ilk gece kaçamağı', get body() {
      return `<p>Eylül. İlk Ders bitince üç görev birden açılır; hangisinden başlayacağın sana kalmış. Üçü de bitince Leire herkesi Bar Medusa'ya toplar.</p>${hkBkQuests(1)}`;
    } },
    { icon: '📚', title: 'Bölüm II: Vize Haftası', sub: 'dört yeni kadın, vizeler ve ilk geceler', get body() {
      return `<p>Ekim–Kasım. Bölüm I bitince <b>🇫🇷 Bonjour, Carmen</b> açılır. Sonra üç kol aynı anda: 🏫 okul (Çatı Katı → Sabaha Kadar → Leire Kayıp), 💼 iş (Fazla Mesai → Kahvaltıda Misafir), 🏠 ev ve sanat (Gece Vardiyası → Karanlık Oda). Üçü de bitince <b>🥂 Vize Gecesi</b>.</p>
        <ul><li>Yeni karakterler: <b>📷 Clara</b> (May'in ev arkadaşı, fotoğrafçı), <b>🇫🇷 Viola</b> (Lyon'dan Erasmus), <b>🛋️ Liberta</b> (iç mimar, çatı katı), <b>🍷 Alisa</b> (Salma'nın en yakın arkadaşı, Vinoteca).</li>
          <li>Bu bölümde arzu en fazla 💞 Sevişme'ye çıkar; yeni gelenler en fazla 🔥 Ön sevişme'ye.</li>
          <li>Bazı görevlerin iki şehir adımı var (ör. önce Leire'nin dairesi, sonra fakülte). Çoğu sahnenin bir saati var: gece yarısı matkap, şafakta hastane, akşam Vinoteca.</li>
          <li>🥂 Vize Gecesi'nin sonunda kiminle çıkacağın arzuna göre açılır.</li></ul>${hkBkQuests(2)}<p>🔜 Bölüm III: Sergi Gecesi yakında.</p>`;
    } }] });
  BOOKS.push({ id: 'c3', icon: '🚀', title: 'Carmen 3.0', sub: 'zaman, hava, şehir, ana sayfa, görevler, kitaplar ve teknik temel', chips: ['yeni', 'güncelleme'], chapters: [
    { icon: '🚀', title: 'Carmen 3.0\'a hoş geldin', sub: 'bu güncellemede neler var', get body() { return `
      <p>Carmen 2.x boyunca çok büyüdü: binlerce olay, yüzlerce sahne, otuzdan fazla site ve canlı bir şehir. <b>Carmen 3.0</b> bu parçaları birbirine bağlıyor: hepsi aynı takvimde, aynı havada, aynı şehir saatinde yaşıyor. Ana sayfa artık sana <b>ne yapabileceğini</b> söylüyor.</p>
      <ul><li><b>🧵 Dünya saati ve takvim</b>: gün sayacı, mevsimler, şehir saati her yerde aynı.</li>
        <li><b>⛅ Hava</b>: her gün tarihe göre bir hava (güneş, yağmur, fırtına, kar, sis…). Şehirde yağmur ve kar yağar, Günün kızı havadan söz eder.</li>
        <li><b>🎂 Doğum günleri</b>: her karakterin bir doğum günü var. O gün yaşı bir artar, ana sayfa sana hatırlatır.</li>
        <li><b>🏙️ Şehir</b>: semt göstergesi, hava efektleri, 💼 vardiya ile para kazanma.</li>
        <li><b>🏠 Ana sayfa</b>: 📅 Bugün paneli, 💡 Şimdi ne yapsam?, ☀️ Günün kızı, 🔎 global arama, ⚙️ bölüm gizleme.</li>
        <li><b>🗺️ Ben</b>: 🎟️ haftalık görevler, 8 yeni 🏅 rozet, 🕰️ saat ısı haritası, en sevdiğin olay türleri ve yerler, 🧭 Keşif kartı (kaç siteyi gezdin, hangilerine hiç uğramadın).</li>
        <li><b>👩 Profil</b>: herkese açık 🌟 Özet sekmesi.</li>
        <li><b>📚 Kitaplar</b>: okuduğun sayfalar ✓ ile işaretlenir; 📕 Benim hikâyem senin geçmişinden yazılır.</li>
        <li><b>📇 Rehber</b>: tanıdığın herkes, 💞 ilişki aşamaları, 🕸️ ilişki ağı, ✨ hayaller, 📍 şu an nerede.</li>
        <li><b>💬 Sohbet</b>: sohbete özel ayarlar, 📖 Şimdiye kadar özeti, kişiliğe göre yazma hızı.</li>
        <li><b>🎬 Olaylar</b>: 🎲 günün olayı ve ✏️ kendi sahneni yap.</li>
        <li><b>🔔 Bildirimler</b> ve 🌐 siteler arası kimlik: tanıdığın kız her sitede seni tanır.</li>
        <li><b>⚙️ Teknik temel</b>: 🧯 Duman testi ve 🩺 Veri doğrulayıcı deneyleri, yeni veri dosyası <code>js/data/c3.js</code>.</li></ul>
      <p>Bugün Carmen'deki <b>${Math.max(1, c3St().days)}.</b> günün. İyi eğlenceler 💜</p>`; } },
    { icon: '🧵', title: 'Dünya saati ve takvim', sub: 'gün, mevsim, şehir saati', get body() { const W = worldNow(); return `
      <p>3.0'da dünyanın tek bir saati var. <b>Gün, ay ve mevsim</b> gerçek takvimden gelir. <b>Saat</b> ise şehrin saatidir: 🏙️ Şehir'de seçtiğin hız (⏩ 60×, 240×, ▶️ 1×, ⏸️) şehir kapalıyken de işler. Şehri hiç açmadıysan gerçek saat kullanılır.</p>
      ${c3Tbl(['Şu an', 'Değer'], [['📅 Tarih', c3DateW(W.d)], ['🍂 Mevsim', `${W.season[1]} ${esc(W.season[2])}`], ['🏙️ Şehir saati', W.hm + (W.real ? ' (gerçek saat)' : '')], ['⛅ Hava', `${W.wx.ic} ${esc(W.wx.n)} · ${W.wx.temp}°`], ['🗓️ Carmen\'de', `${Math.max(1, c3St().days)}. gün`]])}
      <p>Uygulamayı her gün ilk açtığında <b>📅 günlük işler</b> yapılır: gün sayacı artar, günün havası kaydedilir (⛅ Meteorolog rozeti), doğum günleri kutlanır ve pazartesiyse 🎟️ haftalık görevler yenilenir.</p>
      <p>Sohbetlerin kendi 🕰️ saati olduğu gibi kalır. Şehirde biriyle tanışıp sohbete geçtiğinde sohbet saati şehir saatine eşitlenir.</p>`; } },
    { icon: '⛅', title: 'Hava ve mevsimler', sub: 'günün havası, 7 günlük tahmin', get body() { const day = c3Day(), sn = c3Season(); return `
      <p>Her günün bir havası var. Mevsimin olasılıklarından <b>tarihe göre</b> seçilir; aynı gün her açılışta aynıdır. Hava şunları etkiler:</p>
      <ul><li>🏙️ <b>Şehir</b>: yağmurda damlalar, fırtınada şimşek, karda kar taneleri, siste ve bulutta gri bir perde. Üstteki saatin yanında havanın simgesi görünür.</li>
        <li>🏠 <b>Ana sayfa</b>: 📅 Bugün panelinde hava, sıcaklık ve günün manşeti; ☀️ Günün kızı havaya göre konuşur.</li></ul>
      <h4>🗓️ 7 günlük tahmin</h4>
      ${c3Tbl(['Gün', 'Hava', '°C'], Array.from({ length: 7 }, (_, i) => { const w = c3Wx(day + i), d = new Date((day + i) * 864e5 + 12 * 36e5); return [i ? c3DateW(d) : '<b>Bugün</b>', `${w.ic} ${esc(w.n)}`, w.temp]; }))}
      <h4>${sn[1]} Mevsimlere göre hava</h4>
      ${c3Tbl(['Mevsim', 'Olası havalar', '°C'], C3.SEASONS.map(([k, ic, n]) => { const W = C3.WX_W[k] || {}, tot = Object.values(W).reduce((a, b) => a + b, 0) || 1, [lo, hi] = C3.TEMP[k] || [0, 0];
        return [`${ic} ${esc(n)}`, Object.entries(W).map(([x, v]) => `${(C3.WX[x] || [''])[0]} %${Math.round(v / tot * 100)}`).join(' · '), `${lo}–${hi}`]; }))}`; } },
    { icon: '🎂', title: 'Doğum günleri', sub: 'her karakterin bir günü var', get body() { const cs = chars().filter(c => !c.husb).sort((a, b) => bdayIn(a) - bdayIn(b)); return `
      <p>Her karakterin bir <b>doğum günü</b> var: karakterin kimliğinden sabit bir gün seçilir (karakter kartında <code>bday</code> alanı varsa o kullanılır). Doğum gününde:</p>
      <ul><li>🎂 Carmen'i açınca bildirim gelir ve ana sayfadaki <b>💡 Şimdi ne yapsam?</b> ona yazmanı önerir.</li>
        <li>Yaşı <b>bir artar</b>. 🎂 Age özelliği yeni yaşa uymuyorsa sıradaki aralığa geçer (ör. 21 → 22: 18–21 → 22–25).</li>
        <li>Önümüzdeki 7 gün içindeki doğum günleri 📅 Bugün panelinde sayılır.</li></ul>
      ${cs.length ? c3Tbl(['Karakter', 'Doğum günü', 'Kalan'], cs.slice(0, 30).map(c => [esc(c.name), bdayTxt(c), bdayIn(c) ? `${bdayIn(c)} gün` : '🎉 bugün'])) : '<p><i>Henüz karakterin yok.</i></p>'}`; } },
    { icon: '🏙️', title: 'Şehir 3.0', sub: 'semtler, hava, vardiya, günün programı', get body() { const CB = CITY_B(), Z = CB.ZONE_N || {}, SH = CB.SHIFT || {}, BL = (CB.BLD || []), ev = CB.today ? CB.today() : [], hh = h => String(h % 24).padStart(2, '0') + ':00'; return `
      <p>Şehir dört semte ayrılır. Yürüdükçe bulunduğun semt <b>🏙️ CarmenCity</b> yazısının altında görünür. Semtler sokak sohbetlerini ve kalabalığı değiştirir; 4 semti gezince 🗺️ <b>Semt semt</b> rozetini alırsın.</p>
      ${c3Tbl(['Semt'], Object.values(Z).map(z => [esc(z)]))}
      <h4>💼 Vardiya</h4>
      <p>Bazı binaların kartında <b>💼 Vardiya</b> düğmesi var. Kapıdaysan 4 saat çalışırsın: şehir saati 4 saat ilerler, kazancın 💰 bakiyene eklenir. Her binada günde bir kez çalışılır. Uzaktaysan önce oraya yürürsün.</p>
      ${c3Tbl(['Bina', 'Kazanç'], Object.entries(SH).sort((a, b) => b[1] - a[1]).map(([k, v]) => { const b = BL.find(x => x.k === k); return [b ? `${b.ic} ${esc(b.n)}` : esc(k), `${v.toLocaleString('tr-TR')}₺`]; }))}
      <h4>🎉 Bugünün programı</h4>
      ${ev.length ? c3Tbl(['Etkinlik', 'Saat'], ev.map(e => [`${e.ic} ${esc(e.n)}`, `${hh(e.h[0])}–${hh(e.h[1])}`])) : ''}
      <p>Program 📅 Bugün panelinde de görünür. Süren etkinliğin yanında 🔴 vardır.</p>`; } },
    { icon: '🏠', title: 'Ana sayfa 3.0', sub: 'yukarıdan aşağı: sen, sonra vitrin', body: `
      <p>Ana sayfa artık <b>önce sen, sonra vitrin</b> sırasında:</p>
      <ol><li><b>📅 Bugün başlığı</b>: tek satırda tarih, hava ve sıcaklık, şehir saati ve Carmen'deki kaçıncı günün olduğu. Altındaki şeritte 📰 günün manşeti, yaklaşan 🎂 doğum günleri ve şehrin 🎉 programı var.</li>
        <li><b>💬 Kaldığın yerden</b>: son 8 sohbetin büyük avatarlarla yan yana. 🔵 okunmamış, 👥 grup; 👀 soluk olanlar izlediğin karı-koca ve ikili sohbetler. Sondaki 📇 Rehber'e gider.</li>
        <li><b>💡 Şimdi ne yapsam?</b>: en fazla 3 büyük kart. Doğum günü, süren 📖 bölüm, görev ödülü ya da haftalık görev, şehirdeki etkinlik, 🎲 günün olayı, sıradaki 🗺️ görev ve yer kalırsa 🧭 henüz hiç uğramadığın bir site.</li>
        <li><b>☀️ Günün kızı</b> (gündüz) ya da <b>🌙 Gecenin kızı</b> (şehir saati 20:00–06:00): büyük fotoğraflı vitrin. Gecenin sloganı da bu kartta.</li>
        <li><b>🔥 Tinder / Bumble / Fans</b>, sonra <b>📰 Haber · 📖 Dergi · 🍿 Flix</b>: üçü tek bir kaydırmalı şeritte.</li>
        <li>En altta ilan vitrini, VIP vitrin ve ilan akışı (aynı kaldı).</li></ol>
      <p>Sağ üstte iki düğme var:</p>
      <ul><li><b>🔎 Arama</b>: karakterlerin, ilanlar, olaylar, sahneler, bölümler, siteler, kitap sayfaları ve deneyler tek kutuda. Türkçe harfsiz yazsan da bulur; olaya dokununca ⓘ bilgi penceresi açılır.</li>
        <li><b>⚙️ Ana sayfayı düzenle</b>: yukarıdaki bölümlerden istemediklerini kapat. Ayar bu tarayıcıda kalır.</li></ul>
      <p>📇 Rehber ve 🔔 bildirimler alt menüdeki <b>Rehber</b> sekmesinde.</p>` },
    { icon: '🗺️', title: 'Ben 3.0', sub: 'haftalık görevler, yeni rozetler, istatistikler', get body() { return `
      <p><b>🎟️ Haftalık görevler</b> (Ben → 🗺️ Görevler): her pazartesi aşağıdakilerden 3'ü seçilir. İlerleme haftanın başından sayılır. Bitirince 🎁 ödülünü al. Üçünü de bitirirsen 🏅 <b>Haftanın yıldızı</b> olursun.</p>
      ${c3Tbl(['Görev', 'Hedef', 'Ödül'], C3.WEEKLY.map(([, ic, t, d, , , p]) => [`${ic} ${esc(t)}`, esc(d), `${p.toLocaleString('tr-TR')}₺`]))}
      <p><b>🏅 Yeni rozetler</b> (Ben → 📊 Özet):</p>
      ${c3Tbl(['Rozet', 'Nasıl'], C3.BADGES.map(([ic, n, d]) => [`${ic} ${esc(n)}`, esc(d)]))}
      <p><b>📊 Özet</b> sekmesine üç yeni bölüm geldi: 🕰️ mesajlarını hangi saatlerde yazdığın (24 sütunluk ısı haritası), 🔥 en çok yaşadığın olay türleri ve 📍 en çok buluştuğunuz yerler.</p>`; } },
    { icon: '👩', title: 'Profil Özeti', sub: 'herkese açık 🌟 Özet sekmesi', body: `
      <p>Karakter profilinde <b>🌟 Özet</b> sekmesi var. 🧠 Hafıza ve 📔 Günlük gibi düzenleme moduna bağlı değildir. Gösterdikleri:</p>
      <ul><li>🎂 Doğum günü ve kaç gün kaldığı.</li><li>🗓️ Ne zaman tanıştığınız, kaç gündür ve kaç mesajdır yazıştığınız.</li>
        <li>📖 Süren bölüm ve bitirdiğiniz bölümler.</li><li>✨ İlkleriniz (ilk öpüşme, ilk oral…), 🔁 en çok yaşadıklarınız ve 📍 yerleriniz.</li></ul>
      <p>Karakteri başka bir cihaza taşımak için profildeki <b>📤 Paylaş</b> düğmesi dosya ya da kod verir; içe aktarınca yeni bir karakter olarak eklenir.</p>
      <p>Profilde ayrıca <b>🌳 Aile</b> sekmesi var: annesi, kız kardeşleri, yetişkin kızı ve oyunda doğan bebeklerin kaydı. Ayrıntı: <a href="#/kitap/grup/16">🌳 Aile ağacı</a>.</p>
      <p>🔒 Profildeki Hamile, Hotwife gibi Evet / Hayır alanları sadece ✏️ düzenleme modunda değişir; kapalıyken dokununca uyarı çıkar.</p>` },
    { icon: '📚', title: 'Kitaplar 3.0', sub: 'okundu işaretleri, Benim hikâyem', get body() { const R = c3Read(); return `
      <p>Açtığın her kitap sayfası <b>okundu</b> sayılır. Üstteki sayfa şeridinde ve içindekilerde okunan sayfalar ✓ ile işaretlenir, kitabın başlığında kaç sayfa okuduğun yazar. Şu ana kadar <b>${R.n}</b> sayfa okudun. 30 sayfada 📚 <b>Kitap kurdu</b> rozetini alırsın.</p>
      <p><b>📕 Benim hikâyem</b> bu kitabın bir sayfası. Senin geçmişinden yazılır: tanıştığın her karakter, tanışma tarihin, ilk'lerin ve yerlerin. 🖨️ düğmesiyle yazdırabilir ya da PDF olarak kaydedebilirsin.</p>`; } },
    { icon: '📕', title: 'Benim hikâyem', sub: 'senin geçmişinden yazılan sayfa', get body() { return c3StoryBody(); } },
    { icon: '⚙️', title: 'Teknik temel', sub: 'duman testi, veri doğrulayıcı, yeni veri dosyası', body: `
      <p>3.0'ın ilk adımı <b>sağlamlaştırma</b>. 🧪 Deneyler sayfasında yeni bir <b>⚙️ Bakım ve test</b> grubu var:</p>
      <ul><li><b>🧯 Duman testi</b> (<code>#/duman</code>): uygulamanın bütün ana sayfalarını, sitelerini, kitaplarını ve deneylerini sırayla açar. Bir sayfada hata olursa yakalar ve sonunda rapor verir. Sohbetlerin değişmez.</li>
        <li><b>🩺 Veri doğrulayıcı</b> (<code>#/dogrula</code>): olay verisini tarar. Tekrarlanan kimlik ve başlıklar, anlatımı (<code>story</code>) olmayan olaylar, olmayan bir olaya işaret eden <code>after</code> ve sahne adımları, bölümü olmayan sahneler, eksik bölüm sahneleri, tekrarlanan bot kuralları ve İngilizcesi eksik açıklamalar.</li></ul>
      <p>3.0'ın verileri (mevsimler, hava, haftalık görevler, rozetler) yeni <code>js/data/c3.js</code> dosyasında, İngilizcesi <code>js/data/i18n-en-c3.js</code>'te. Böylece büyük <code>app.js</code> dosyasına sadece mantık ekleniyor; yeni sistemlerin verisi ayrı dosyalarda büyüyecek.</p>` },
    { icon: '📇', title: 'Rehber ve ilişkiler', sub: 'tanıdıkların, aşamalar, ilişki ağı, hayaller', get body() { const T = C3.REL3 || {}; return `
      <p><b>📇 Rehber</b> artık alt menüde kendi sekmesinde (eski Mesajlar sayfasının yerine). Sekmedeki kırmızı rozet okunmamış sohbetleri ve bugünkü doğum günlerini sayar. En üstte 🔔 bildirimler var. Tanıdığın herkes son konuştuğun sıraya göre dizilir. Her satırda:</p>
      <ul><li><b>💞 İlişki aşaması</b> ve kırgınsa 💔.</li><li><b>📍 Şu an nerede</b>: şehir saatine göre rutini (spor salonunda, işte, evinde…).</li>
        <li><b>🌐 Siteleri</b>: aynı kızın Carmen.com, Fans, Gram ve çevrimiçiyse Live sayfaları.</li><li>💬 sohbete ve 👤 profile kısayol; 🔵 okunmamış mesaj.</li></ul>
      <p>Altta <b>👥 Gruplar</b> (şehir grupları dahil) ve <b>👀 İzlediğin sohbetler</b> var: 💍 karı-koca ve 👭 ikili sohbetlerde karakterler birbirleriyle konuşur, sana yazmaz. Ana sayfanın önerileri de bunları "sana yazdı" diye değil, "👀 konuşuyor · izle" diye gösterir.</p>
      <h4>💞 İlişki aşamaları</h4>
      ${c3Tbl(['Aşama', 'En az mesaj', 'En az ilk', 'En az gün'], (C3.ARC || []).map(([ic, n, m, f, d]) => [`${ic} ${esc(n)}`, m, f, d]))}
      <p>İlkler 📔 anılar defterinden gelir (ilk öpüşme, ilk oral…). Aşama yükselince bildirim gelir; 🌟 profil özetinde sıradaki aşamaya ne kaldığı yazar.</p>
      <h4>🕸️ İlişki ağı</h4>
      <p>Rehber'den <b>🕸️ İlişki ağı</b>: karakterlerin bir çemberde, aralarında bağlar. İki kişiye sırayla dokun ve ilişkiyi seç:</p>
      ${c3Tbl(['Bağ', 'Ne yapar'], Object.entries(T).map(([k, [ic, n]]) => [`${ic} ${esc(n)}`, k === 'rakip' || k === 'eski' ? 'ağda kesik çizgi; birbirlerini tanımaz' : 'birbirlerini tanır: 😤 kıskançlık, söylenti ve 👥 grup davetleri bu bağa bakar']))}
      <h4>✨ Hayaller</h4>
      <p>Her karakterin bir hayali var (tatil, kendi evi, bir köpek, Paris…). 🌟 Özet'te <b>💝 Destekle</b> her seferinde maliyetin beşte birini öder ve hayali %20 ilerletir; %100'de hayali gerçekleşir.</p>`; } },
    { icon: '💬', title: 'Sohbet 3.0', sub: 'sohbete özel ayarlar, özet, yazma hızı', body: `
      <ul><li><b>⚙️ Sohbete özel ayar</b>: ⋯ Diğer'deki <b>📱 Kesintiler</b> ve <b>🧘 Sade mesajlar</b> artık sadece o sohbeti değiştirir. Hiç dokunmadığın sohbetler Ben → ⚙️ Ayarlar'daki genel ayarı kullanır.</li>
        <li><b>📖 Şimdiye kadar</b>: 60 mesajı geçen sohbetlerin başında katlanır bir özet var. Mesaj ve gün sayısı, ilişki aşaması, son olaylar, son ilk ve en çok buluştuğunuz yer. ✕ ile o oturumda gizlenir.</li>
        <li><b>⌨️ Yazma hızı</b>: utangaç, sakin ve gergin karakterler daha yavaş, neşeli olanlar daha hızlı yazar. Bazen "yazdı, sildi… yeniden yazıyor" görürsün.</li></ul>` },
    { icon: '🎬', title: 'Olaylar 3.0', sub: 'günün olayı, kendi sahnen', body: `
      <ul><li><b>🎲 Günün olayı</b>: 📅 Bugün panelinin önerilerinde, hiç yaşamadığın olaylardan her gün biri. Dokununca ⓘ bilgi penceresi açılır.</li>
        <li><b>✏️ Sahne yap</b> (🧪 Deneyler → 🎬 Olaylar → ✏️ Sahne yap): kendi sahneni kur. Bir açılış olayı, adımlar ve isteğe bağlı bir bitiş seç; 🔀 serbest ya da ➡️ sıralı. Kaydettiğin sahne sohbette 🎬 şeridinde ve 🎓 CarmenEvents'te <b>✏️ Benim sahnelerim</b> altında çıkar.</li>
        <li><b>🩺 Veri doğrulayıcı</b>'da yeni bir 💡 kart var: hiçbir sahnede geçmeyen olaylar. Hata değil; yeni sahnelere aday.</li></ul>` },
    { icon: '🔔', title: 'Bildirimler ve siteler', sub: 'bildirim merkezi, siteler arası kimlik', body: `
      <ul><li><b>🔔 Bildirimler</b> (📇 Rehber'in en üstünde; alt menüdeki Rehber sekmesinde rozet): önce şu anki durum: sana yazanlar, CarmenFans'ta yeni gönderiler, CarmenLive'da yayında olan tanıdıkların, yeni haberler, doğum günleri. Altında son bildirimler (ilk 4, gerisi katlı, en fazla 60).</li>
        <li><b>🌐 Siteler arası kimlik</b>: tanıdığın bir kızın Carmen.com, Fans, Gram ya da Live sayfasını açınca en üstte "💬 … seni tanıyor · N mesaj" bandı çıkar; dokununca sohbetine gidersin. Rehber'de ve 🌟 Özet'te o kızın bütün siteleri yan yana.</li></ul>` },
    { icon: '🌍', title: 'Zaman, köken ve bot', sub: 'sabaha geç, saate göre ana sayfa, memleket olayları, görünüm geçmişi, bot sağlığı', get body() {
      const R = (Stories.World || {}).REGIONS || {}, evs = allEvents().filter(e => (e.origin || []).length || (e.skin || []).length);
      return `
      <h4>⏩ Sabaha geç</h4>
      <ul><li><b>Sohbette</b> ⋯ Diğer → ⏩ <b>Sabaha geç</b>: sohbet saati bir sonraki 08:00'e atlar, 🌅 bir sabah notu düşer. Karakter kırgınsa bir gece uyuyunca kırgınlığı geçer. Sohbet saati kapalıysa çalışmaz.</li>
        <li><b>Şehirde</b> sağdaki 🌙: şehir saati 08:00 olur; 🌅 özet kartında bugünün havası, gece kaçırdığın etkinlikler ve doğum günleri.</li></ul>
      <h4>🕰️ Saate göre ana sayfa</h4>
      <p>Selamlama, üstteki renk tonu ve bölümlerin sırası şehir saatine göre değişir:</p>
      ${c3Tbl(['Saat', 'Sıra'], [['☀️ 06–11', 'Bugün · 💡 öneriler · 💬 sohbetler · 📰 haber / dergi / flix · ☀️ Günün kızı'], ['🌤️ 11–17', 'Bugün · 💬 sohbetler · 💡 öneriler · ☀️ Günün kızı · 🔥 Tinder…'], ['🌇 17–20', 'Bugün · 💬 sohbetler · ☀️ Günün kızı · 💡 öneriler'], ['🌙 20–06', 'Bugün · 🌙 Gecenin kızı · 💬 sohbetler · 💡 öneriler']])}
      <h4>🌍 Memleket ve 🎨 ten olayları</h4>
      <p>Yeni <b>🌍 Hometown & Skin</b> kategorisi. Memleket olayları sadece o bölgeden gelen kızda, ten olayları sadece o tende açılır (köken şehrinden, ten Skin Tone özelliğinden ya da görünen teninden). Her bölgenin bir sahnesi ve ardından gelen bir bitişi var. Kalıp yargı yok: mekân, gelenek ve hava üzerine kurulu.</p>
      ${c3Tbl(['Olay', 'Kimde'], evs.map(e => [`${evEmo(e)}${esc(e.title)}`, (e.origin || []).map(k => R[k] || k).concat((e.skin || []).map(k => CM_SKIN[k] || k)).join(' / ')]))}
      <h4>🪞 Görünüm geçmişi</h4>
      <p>🌟 Özet'te karakterin değişimleri (saç, estetik…) tarihleriyle sıralanır. 3.0'dan sonraki değişimlerde o anki fotoğraf da saklanır, en altta bugünkü hâli.</p>
      <h4>🤖 Bot</h4>
      <ul><li><b>🩺 Bot sağlığı</b> (🧪 Deneyler → 🤖 Konuşma): sohbette hangi kuralın kaç kez kazandığı, hiç kazanmayanlar, aynı şartla birbirini gölgeleyenler, aynı cevabı verenler, boş kurallar ve 📭 eksik cevaplar.</li>
        <li><b>🧠 Öğrenen cümleler</b>: sohbette iki kez yazdığın bir cümle 🔮 Tahmin önerilerinin başına 🧠 ile gelir.</li>
        <li><b>🎭 Ruh hâline göre ton</b>: kırgınken cevapları soğuk başlar ve kalpler düşer; mutluyken arada bir 😊 ekler.</li></ul>`; } },
    { icon: '🗓️', title: 'Sırada ne var?', sub: '3.1 ve sonrası', body: `
      <p>Carmen 3.0 öneri listesinin geri kalanı sıradaki güncellemelere kaldı:</p>
      <ul><li>🎙️ Sesli not ve 📞 arama, ↩️ mesaja yanıt / tepki / sabitleme.</li>
        <li>🤖 Bot kurallarını parçalara bölmek, İngilizce bot cevapları, kural editöründe canlı önizleme.</li>
        <li>🌱 Gündem kararlarına 👭 ikili, 💍 koca ve 👥 grup tepkileri.</li>
        <li>📖 Sezonlar ve dallanan bölümler; açık kalan durum sayaçları (gözyaşı, inilti…).</li>
        <li>🧭 Hikâye yönetmeni, 🤝 sınır haritası, 🎁 hediye ekonomisi, ✈️ seyahat.</li></ul>
      <p>Tam liste: <code>ProjectMemory/proposals/carmen-3.0.md</code>.</p>` }
  ] });
  // 🌱 Oyun Kitabı: CarmenStation'ın Meisove Bahçesi & Bar rehberi (sona eklenir, eski bölüm sırası değişmez)
  BOOKS.find(b => b.id === 'oyun').chapters.push({ icon: '🌱', title: 'Meisove Bahçesi & Bar', sub: 'CarmenStation tycoon oyunu', get body() {
    return gdnGuide();
  } });
  BOOKS.find(b => b.id === 'oyun').chapters.push({ icon: '💆', title: 'Spa Tycoon', sub: 'CarmenStation masaj salonu oyunu', get body() {
    return spaGuide();
  } });
  BOOKS.find(b => b.id === 'oyun').chapters.push({ icon: '🫦', title: 'Fans Ajansı', sub: 'CarmenStation idle clicker', get body() {
    return fncGuide();
  } });
  const BOOK_VOLS = [    ['rehber', '📖', 'Carmen Rehberi', 'uygulamanın kullanımı, internet siteleri, şehir, oyunlar ve CarmenAmor', ['carmen', 'internet', 'sehir', 'oyun', 'amor'], '#6b2a14', '#3a150a'],
    ['konusma', '🤖', 'Konuşma Rehberi', 'bot nasıl cevap verir: sorular, övgüler, komutlar, nedenler, kişilikler, grup ve memleketler', ['bot', 'soru', 'onun', 'ovgu', 'komut', 'neden', 'yedek', 'kisilik', 'grup', 'ulke'], '#1f3a5f', '#0e1c30'],
    ['seanslar', '💞', 'Seans ve Olay Rehberi', 'seans türleri ve örnekleri, bütün olaylar, olay hafızası ve süt', ['seans', 'olay', 'hafiza', 'sut', 'hamile', 'lezbiyen', 'trans'], '#8a2445', '#43101f'],
    ['fanteziler', '🦄', 'Fantezi ve Mekân Rehberi', 'fanteziler, Genshin, BDSM, ofis, okul, kilise, gece hayatı, yaz, dışarıda ve ev', ['fantezi', 'genshin', 'bdsm', 'ofis', 'okul', 'kilise', 'gece', 'yaz', 'disari', 'ev'], '#7a1f5c', '#2e0b24'],
    ['carmen3', '🚀', 'Carmen 3.0 Kitabı', 'yeni güncellemenin tanıtımı: dünya saati, hava, doğum günleri, şehir, ana sayfa, görevler ve kitaplar', ['c3'], '#4a148c', '#1a0533'],
    ['hikayemodu', '📜', 'Hikâye Kitabı', 'Hikâye Modu: Taréque, Carmen\'deki ilk dönemi, karakterler, yakınlık ve arzu, Prolog ve Bölüm I', ['hikaye'], '#6a1b9a', '#2a0838']];
  // kısım açıklamaları: [ne anlatır, ne zaman okunur, ilgili kısımlar]
  const BOOK_PART = {
    hikaye: ['📜 Hikâye Modu: Taréque\'nin Carmen\'e gelişi ve ilk dönemi. Şehirde başlayan görevler, sohbette akan sahneler, 💗 yakınlık ve 🔥 arzu, beş karakter ve bölümlerin görev tabloları. Tablolar hikâyenin güncel verisinden okunur.', 'Hikâye Modu\'nu ilk açtığında ya da bir görevin nasıl açıldığını merak ettiğinde.', ['carmen', 'c3']],
    c3: ['🚀 Carmen 3.0 ile gelen her şey: tek dünya saati ve takvim, günlük hava ve mevsimler, karakterlerin doğum günleri, şehirde semtler, hava efektleri ve vardiya, ana sayfanın 📅 Bugün paneli ve 🔎 arama, haftalık görevler ve yeni rozetler, profil özeti, okundu işaretleri, 📕 Benim hikâyem ve yeni bakım deneyleri. Tablolar uygulamanın güncel verisinden okunur.', 'Güncellemeden sonra ilk açtığında. Bir 3.0 özelliğinin nasıl çalıştığını merak ettiğinde de buraya dön.', ['carmen', 'sehir']],
    carmen: ['Uygulamanın el kitabı: karakter oluşturma, sohbetin temelleri, olaylar ve sonuçları, değerler (🥴 Zevk, 💗 Uyarılma, ❤️ Aşk, Sarhoşluk…), eşikler, tetiklenmeler, araç çubuğu, sade sohbet, içki, dayanıklılık ve soyunma komutları. Sonda 📘 Sözlük bütün terimleri kısaca açıklar.', 'Carmen\'e yeni başladıysan buradan başla. Bir değerin neden değiştiğini ya da bir olayın neden kendiliğinden geldiğini merak ettiğinde de buraya dön.', ['bot', 'seans', 'olay']],
    internet: ['Carmen\'in içindeki internet: Booble arama motoru, ilan siteleri (Carmen.com, Gothic.com, Meisove.com), CarmenJobs, CarmenSchool, CarmenCity, CarmenImpact, CarmenGasino, CarmenChurch, CarmenFarm ve diğerleri. Her bölüm bir siteyi anlatır: ne işe yarar, ilana dokununca sohbet nasıl başlar, karakter hangi rol ve kıyafetle gelir.', 'Yeni biriyle tanışmak, bir rolle sohbet başlatmak ya da bir sitenin ne yaptığını öğrenmek istediğinde.', ['fantezi', 'genshin', 'amor', 'ofis', 'okul', 'kilise']],
    sehir: ['🏙️ Alt menüdeki canlı şehir: binalar ve siteleri, karakterlerin rutini, yabancılar, durdurma ve ayaküstü konuşma, kişiliğe ve tanışıklığa göre cevaplar, sohbete geçiş ve günün etkinlikleri. Tablolar şehrin güncel verisinden okunur.', 'Şehirde birini tavlamak, bir etkinliğe gitmek ya da bir binanın hangi siteye açıldığını öğrenmek istediğinde.', ['internet', 'kisilik', 'amor']],
    oyun: ['Yetişkin oyunlarının kuralları: nasıl oynanır, turlar, puanlar ve karakterin oyun içindeki tepkileri.', 'Bir oyunu ilk kez açmadan önce.', ['carmen', 'internet']],
    amor: ['💝 CarmenAmor: hediyeler, sevgi ve tatmin değerleri, arsızlık, pazarlık, küslük ve türüne göre cevaplar. Tablolar uygulamadaki güncel veriden okunur.', 'Bir karakterle ilişkini hediyelerle ve dileklerle ilerletmek istediğinde.', ['internet', 'kisilik']],
    bot: ['🤖 Bot modunda karakterin cevapları nereden gelir: kurallar, eşleşme ve puanlama, bağlam kelimeleri, iltifatlar, özlem, sevişirken ve sonrasında konuşma, yaşa, mesleğe ve kiloya göre cevaplar, kural yazma rehberi ve kendi cevaplarını yazma.', 'Bot modunu açtıysan ilk okuman gereken kısım. Karakter beklemediğin bir şey söylediğinde nedenini burada bulursun.', ['soru', 'ovgu', 'komut', 'yedek']],
    soru: ['Karakteri tanımak için ona sorabileceğin sorular, konulara ayrılmış (👙 Vücut, 🔥 İstek, 🧠 Deneyim…). Her satırda soru, cevabın hangi özelliğe göre değiştiği ve örnek cevaplar var; 🔒 olanlar özel sorular.', 'Ona ne sorabileceğini bilmediğinde ya da bir sorunun cevabının neden öyle geldiğini merak ettiğinde.', ['onun', 'neden', 'kisilik']],
    onun: ['Tersi: karakterin sana sorduğu sorular. Evet ya da hayır dediğinde ne olduğu, hangi olayın başladığı; sevişirken, bitişten sonra, senin hakkında ve karşı sorular; mod ve boşalma soruları, fantezilerdeki sorular ve sohbet kopmasın diye sorduğu sorular.', 'Karakter sana bir şey sorup cevabının neyi değiştireceğini bilmediğinde.', ['soru', 'seans', 'fantezi']],
    ovgu: ['Soru olmayan mesajların: iltifatlar, azgın sözler, sevişirken söylediklerin, gündelik sohbet. Hangi cümleye nasıl cevap verdiği, kategorilere ayrılmış tablolarla.', 'Ona güzel bir şey söyleyip nasıl tepki vereceğini görmek istediğinde.', ['bot', 'kisilik', 'komut']],
    komut: ['Söylediğin bir şeyin olaya dönüşmesi: dön, soyun, giyin, devam et, bağla, aksesuar tak… Her komutun hangi cümlelerle tetiklendiği ve hangi olayı başlattığı.', 'Olayları menüden seçmek yerine yazarak başlatmak istediğinde.', ['olay', 'bdsm', 'seans']],
    neden: ['Cevabına "neden?" dersen karakter nedenini anlatır. Hangi cevaplar nedenlendirilebilir, örnek açıklamalar ve hangi özelliklere bağlı oldukları.', 'Bir reddin ya da tercihin arkasındaki sebebi öğrenmek istediğinde.', ['soru', 'yedek', 'kisilik']],
    yedek: ['Yazdığını anlamadığında ne olur: en yakın kural, teyit sorusu ("Bunu mu demek istedin?"), eşikler ve puanlar, yedek teklifler.', 'Bot alakasız cevap veriyorsa önce burayı oku.', ['bot', 'onun']],
    kisilik: ['Her kişilik özelliği nasıl konuşur: kendi kuralları, kişilik cümleleri, diğer kategorilerdeki varyantlar. Ayrıca 😤 Kıskançlık ve ⌨️ Yazım tarzı (emoji, büyük harf, kısaltma).', 'Karakterine kişilik seçerken ya da iki karakterin aynı cümleye neden farklı cevap verdiğini merak ettiğinde.', ['ovgu', 'ulke', 'grup']],
    grup: ['Grup sohbetinde sevişme: üyelerin sana ve birbirine tepkisi, ne sıklıkta araya girdikleri, hitap ve grup komutları.', 'Grup sohbeti açmadan önce.', ['komut', 'kisilik', 'seans']],
    ulke: ['Memlekete göre mesajlar: her ülke ve bölge kendi ağzıyla, örneklerle.', 'Karakterine memleket seçerken.', ['kisilik', 'ovgu']],
    seans: ['Bir sevişme seansı baştan sona: değerler, seans türleri ve onlarca örnek seans (evde, dışarıda, rollü, oyun ve kontrol, özel), adım adım değer tabloları, akıcı geçişler, pozisyonlar, orgazm, süt, miktar ve meni, korunma ve hamilelik, role-play, atmosfer ve ses efektleri. Etkileşimli 🛠️ seans tasarımcısıyla kendi seansını kurup puanlatabilirsin.', 'Bir seansa hangi sırayla girileceğini bilmediğinde ya da hazır bir sırayı denemek istediğinde.', ['olay', 'hafiza', 'sut', 'bdsm']],
    olay: ['Lia her olayı sahneleyerek anlatır: olay kategorileri, her olayın nasıl tetiklendiği (elle, komutla, karakterin sorusuyla, başka bir pozisyondan, Lia\'dan) ve sonuçları.', 'Bir olayın ne yaptığını ya da nasıl başlatıldığını öğrenmek istediğinde.', ['komut', 'hafiza', 'seans']],
    hafiza: ['Olaylar birbirini hatırlar: aynı olayı kaçıncı kez yaptığın, sırası ve sayısı karakterin mesajlarını değiştirir. Kural tablosu, eşikler, kombolar ve 🎬 sahneler (bir olayın alt olayları).', 'Karakter "yine mi?" ya da "ilk kez" dediğinde nedenini merak ettiğinde.', ['olay', 'seans']],
    sut: ['🍼 Süt değeri, göğüs kapasitesi ve litre, süt kalitesi, Lactation Fantasy olayları, fantezilere özel sütler, miktara göre mesajlar ve 🥛💦 Milk & Cum olayları, sahneleri ve kombosu.', 'Süt ve emzirme olaylarını kullanmadan önce.', ['seans', 'fantezi', 'hamile']],
    hamile: ['🤰 Hamileyken ön sevişme, pozisyonlar ve bitişler; her olayın hafta aralığı ve dört hamilelik sahnesi.', 'Karakterin hamile kaldıktan sonra.', ['sut', 'seans', 'hafiza']],
    trans: ['⚧️ Dört cinsiyet: hitap ve beden ayrı işler. Trans kadın profili (kadın hitabı, penisli olaylar), trans erkek profili (erkek hitabı, penissiz olaylar) ve nadir gelen trans kadın karakterler: hamilelik yok, kondom sadece sağlık için.', 'Hesabını ⚧️ trans açtıysan ya da bir trans kadın karakterle tanıştıysan.', ['lezbiyen', 'hamile', 'soru']],
    lezbiyen: ['👩‍❤️‍👩 Kadın profiliyle her ilişki lezbiyen: ön sevişme ve bitiş olayları, 🌸 Tecrübe ve ⏱️ Dayanıklılık\'a göre onun cevapları, senin mesajların ve gizlenen olaylar.', 'Hesabını ♀ Kadın açtıysan ya da lezbiyen olaylarının nasıl işlediğini merak ettiğinde.', ['seans', 'olay', 'hamile']],
    fantezi: ['Her fantezinin kendi bölümü: ona özel sorular, 🥚 easter egg\'ler ve retler. Sonda Halloween bölümleri ve 📱 Kesintiler.', 'Bir fanteziyi başlatmadan önce ya da gizli cevapları aradığında.', ['genshin', 'bdsm', 'onun', 'internet']],
    genshin: ['✨ Yelan, Clorinde, Mavuika ve Xianyun: özellikleri, olayları, kesintileri ve fantezi soruları.', 'CarmenImpact\'ten bir karakterle sohbet açmadan önce.', ['internet', 'fantezi']],
    bdsm: ['Duyusal oyunlar, uyarım ve kontrol, acı ve haz, kısıtlama; giyilen aksesuarlar; rıza, güvenli kelime ve aftercare.', 'Bağlama, kurallar ya da duyusal oyunlar içeren bir seanstan önce.', ['komut', 'gece', 'seans']],
    ofis: ['Ofis olayları (pozisyonlar, oyunlar, bitişler), ofis fantezileri ve CarmenJobs\'taki 5 ofis rolü.', 'Ofiste geçen bir sohbet ya da rol başlatmadan önce.', ['internet', 'okul', 'seans']],
    okul: ['Okul olayları, bitişler ve CarmenSchool rolleri, fakülteler.', 'CarmenSchool\'dan bir rol başlatmadan önce.', ['internet', 'ofis', 'kilise']],
    kilise: ['Rahibe olayları, 👗 Cübbe Altı, ⛪ Başrahibe, CarmenChurch ilanları, sorular ve kesintiler.', 'CarmenChurch\'ten bir rahibeyle sohbet açmadan önce.', ['internet', 'fantezi', 'okul']],
    gece: ['Spor salonu, bar ve sinema olayları; Personal Trainer ve Barmen rolleri; 👀 yakalanma riski ve 📳 vibratör kademesi.', 'Gece dışarıda geçen bir sohbetten önce.', ['yaz', 'disari', 'bdsm']],
    yaz: ['Havuz ve plaj: jakuzi, kabana, kum tepesi, koy ve tekne olayları.', 'Yaz mekânlarında bir sohbetten önce.', ['gece', 'disari', 'seans']],
    disari: ['Park, restoran, çatı, kütüphane, lunapark, perili ev ve sokak olayları; açık mekânda yakalanma riski.', 'Evin dışında bir mekân seçmeden önce.', ['gece', 'yaz', 'seans']],
    ev: ['Evin dört köşesi: mutfak, merdiven, çamaşırhane ve balkon olayları, bitişleri, sahneleri ve kesintileri.', 'Evde ama yatak odası dışında bir sohbetten önce.', ['seans', 'disari', 'hafiza']]
  };
  const BOOK_PARTS = {};
  {
    const src = id => BOOKS.find(b => b.id === id);
    const vols = BOOK_VOLS.map(([id, icon, title, sub, parts, c1, c2]) => {
      const list = parts.map(src).filter(Boolean), chapters = [], P = [];
      const toc = { icon: '📑', title: `${title} · İçindekiler`, sub: 'kısımlar ve bölümler; başlığa dokun ya da sayfa numarası yaz', toc: true, glossary: true };
      chapters.push(toc);
      list.forEach(b => {
        BOOK_OLD[b.id] = b.chapters.slice();
        const info = BOOK_PART[b.id] || [b.sub, '', []];
        const open = { icon: b.icon, title: b.title, sub: b.sub, part: b.id, glossary: true };
        const p = { id: b.id, icon: b.icon, title: b.title, sub: b.sub, info, start: chapters.length, open };
        chapters.push(open, ...b.chapters);
        p.end = chapters.length - 1;
        P.push(p);
        BOOK_PARTS[b.id] = p;
      });
      return { id, icon, title, sub, c1, c2, parts: P, chips: [`${P.length} kısım`, `${chapters.length} sayfa`], chapters, toc };
    });
    // 🔗 kısım sayfası ve içindekiler: sayfa numaraları birleşince belli olur
    const row = (j, c) => `<button type="button" data-bkgo="${j}"><span class="bk-n">${j + 1}</span><span class="bk-ic">${c.icon}</span><b>${esc(c.title)}</b><small>${esc(c.sub || '')}</small></button>`;
    const partLink = id => { const p = BOOK_PARTS[id], v = p && vols.find(x => x.parts.includes(p)); return p ? `<a href="#/kitap/${v.id}/${p.start}">${p.icon} ${esc(p.title)}</a> <small>(${esc(v.title)}, s. ${p.start + 1})</small>` : ''; };
    vols.forEach(v => {
      v.parts.forEach(p => {
        const [what, when, see] = p.info;
        p.open.body = `<p>${what}</p>${when ? `<p><b>📌 Ne zaman okunur:</b> ${when}</p>` : ''}
          <p><b>📄 Sayfalar</b> ${p.start + 2}–${p.end + 1} · ${p.end - p.start} bölüm</p>
          <div class="book-toc">${v.chapters.slice(p.start + 1, p.end + 1).map((c, k) => row(p.start + 1 + k, c)).join('')}</div>
          ${see.length ? `<p><b>🔗 İlgili kısımlar:</b></p><ul>${see.map(id => `<li>${partLink(id)}</li>`).join('')}</ul>` : ''}`;
      });
      v.toc.body = `<p>Bu cilt ${v.parts.length} kısım, ${v.chapters.length} sayfa: ${esc(v.sub)}. Bir başlığa dokun, o sayfa açılır. Sayfanın altındaki kutuya numara yazarak da doğrudan gidebilirsin. Metinde altı çizili başlıklar başka bölümlere, başka ciltlere giden atıflardır.</p>
        ${v.parts.map(p => `<h4 class="bk-part-h">${p.icon} ${esc(p.title)} <small>s. ${p.start + 1}–${p.end + 1}</small></h4>
          <div class="book-toc">${row(p.start, { icon: '📌', title: 'Kısmın tanıtımı', sub: p.info[0].length > 90 ? p.info[0].slice(0, 88) + '…' : p.info[0] })}${v.chapters.slice(p.start + 1, p.end + 1).map((c, k) => row(p.start + 1 + k, c)).join('')}</div>`).join('')}
        <p><b>📚 Diğer ciltler:</b></p><ul>${vols.filter(x => x !== v).map(x => `<li><a href="#/kitap/${x.id}/0">${x.icon} ${esc(x.title)}</a> · ${esc(x.sub)}</li>`).join('')}</ul>`;
    });
    BOOKS.splice(0, BOOKS.length, ...vols);
  }
  // 📚 raflar (🧭 CarmenGuide): [başlık, açıklama, ciltler]
  const BOOK_SHELVES = [['📚 Kitaplık', `${BOOK_VOLS.length} cilt, her biri içindekilerle başlar`, BOOK_VOLS.map(v => v[0])]];
  // 📕 Benim hikâyem sayfası (🌟 profil özetinden bağlantı)
  const BOOK_C3_STORY = Math.max(0, ((BOOKS.find(b => b.id === 'carmen3') || { chapters: [] }).chapters).findIndex(c => c.title === 'Benim hikâyem'));
  /* 📜 Olay Kitabı: her olay nasıl tetiklenir (📜 elle, 🗣️ komut, ❔ karakterin sorusu, 🔄 başka pozisyon, 💡 Lia).
   * Bölümler olay kategorileri (senin eklediklerin de); 🔍 arama olay adıyla bulur. Komut cümleleri bot-rules.js'teki komut kurallarından okunur */
  const EVB_ASK = { sert: 'Daha sert mi istiyorsun?', devam: 'Devam edelim mi?', agiz: 'Ağzıma almamı ister misin?', arka: 'Arkadan denemek ister misin?', yala: 'Beni yalar mısın?',
    tekrar: 'Bir daha mı? (bitişten sonra)', arkaistek: 'İstersen bu kez arkama gir 😈 (bitişten sonra)', pozistek: 'Bir dahakine nasıl istersin? (bitişten sonra)', begen: 'Beğendin mi?',
    pozdegis: 'Başka pozisyona geçelim mi?', boyut: 'Seninki büyük mü?', istek: 'Bir şey ister misin?' };
  const evbFold = s => String(s || '').toLocaleLowerCase('tr').replace(/[çğıöşü]/g, x => ({ ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u' })[x]);
  // CMD_EV anahtarı → örnek cümleler (tek şartlı kuralda seçenekler, çok şartlıda "a + b")
  let evbPh = null;
  function evbPhrases() {
    const R = Stories.BOT_RULES || { rules: [] };
    if (evbPh && evbPh.R === R) return evbPh.m;
    const m = {}, alt = g => String(g).split('|').map(p => p.replace(/^=/, '').replace(/-$/, '').trim()).filter(Boolean);
    (R.rules || []).forEach(r => {
      const k = cmdKey(r.id), w = r.when || [];
      if (!CMD_EV[k] || !w.length) return;
      const out = m[k] = m[k] || [];
      (w.length === 1 ? alt(w[0]) : [w.map(g => alt(g)[0]).filter(Boolean).join(' + ')]).forEach(p => { if (p && !out.some(x => evbFold(x) === evbFold(p))) out.push(p); });
    });
    evbPh = { R, m };
    return m;
  }
  // olayı başka olaylardan tetikleyenler (bir kez hesaplanır): ↪ sonucun sonraki olayı · ⚡ eşik · 🎚️ değere göre olay
  function evbCtx() {
    const evs = allEvents(), next = new Map(), add = (id, x) => { if (!next.has(id)) next.set(id, []); next.get(id).push(x); };
    evs.forEach(s => { const g = sharedOf(s); (g ? g.outs : s.outcomes || []).forEach(o => { if (o.next) add(o.next, { s, o }); }); });
    const P = evParams(), pl = id => (P.find(p => p.id === id) || {}).label || id;
    const cl = id => String(id).startsWith('tag:') ? `🏷️ ${id.slice(4)} etiketli olay` : (c => c ? `${c.icon || ''} ${c.label}` : id)(moCats().find(c => c.id === id));
    // 📖 anlatım için: başlık → olay, başlık → sahneler (rolüyle), NEXT_EV tersi (önce ne gelir), karakterler
    const byT = new Map(evs.map(x => [low(x.title), x])), sc = new Map(), prev = new Map(), push = (m, k, x) => { if (!m.has(k)) m.set(k, []); m.get(k).push(x); };
    scenesOk().forEach(s => [[s.open, 'açılış'], ...(s.steps || []).map(x => [x, 'adım']), [s.fin, 'bitiş']].forEach(([t, r]) => { if (t && !(sc.get(low(t)) || []).some(x => x.s === s)) push(sc, low(t), { s, r }); }));
    Object.entries(NEXT_EV).forEach(([a, bs]) => bs.forEach(b => push(prev, low(b), a)));
    return { next, trig: allTriggers(), bands: bandRules(), pl, cl, byT, sc, prev, cs: chars() };
  }
  function evbTriggers(e, cx = evbCtx()) {
    const t = e.title, cat = catOfEv(e), cl = String(cat.label || '').toLocaleLowerCase('tr'), ph = evbPhrases(), out = [];
    out.push(`📜 <b>Elle</b>: sohbette 📜 Olay → ${esc(cat.icon || '')} ${esc(cat.label || '')} → ${esc(t)}`);
    const keys = Object.keys(CMD_EV).filter(k => CMD_EV[k].includes(t)), says = [...new Set(keys.flatMap(k => ph[k] || []))].slice(0, 10);
    if (keys.length) out.push(`🗣️ <b>Komut</b> (🤖 bot modu): ${says.length ? says.map(s => `"${esc(s)}"`).join(', ') : 'komut kuralı'}${keys.some(k => CMD_EV[k].length > 1) ? ` <small>(aynı komut ${esc([...new Set(keys.flatMap(k => CMD_EV[k]))].filter(x => x !== t).join(' / '))} da olabilir; ❤️ sevdiği öne çıkar)</small>` : ''}`);
    Object.entries(BOT_ASK).forEach(([k, a]) => {
      const y = Array.isArray(a.yes) && a.yes.includes(t), n = Array.isArray(a.no) && a.no.includes(t);
      const o = DOM_ORDERS.find(x => x.t === k);
      if (o && y) out.push(`👑 <b>Karakter emreder</b> (${o.lv.includes('switch') ? 'Dominant / Switch' : 'Dominant'}${o.ext ? ', deneyimli ya da Şehvet 60+' : ''}): "${esc(o.say[0])}" → <b>evet</b> dersen`);
      else if (y || n) out.push(`❔ <b>Karakter sorar</b>: "${esc(EVB_ASK[k] || k)}" → <b>${y ? 'evet' : 'hayır'}</b> dersen`);
    });
    if (SEX_CATS.includes(cl)) out.push('🔄 <b>Başka pozisyon</b>: "Beğendin mi?"ye hayır / "beğenmedim, başka" dersen ya da bitişten sonra "Bir dahakine nasıl istersin?"e evet dersen bu kategoriden seçilebilir (önce ❤️ sevdikleri)');
    const lia = LIA_PHASES.find(p => p.cat === cl);
    if (lia) out.push(`💡 <b>Lia önerisi</b>: ${lia.icon} ${esc(lia.name)} aşamasında önerilir`);
    if (cl === 'drinks') out.push('👑 <b>Emir</b>: "şunu iç", "kadehini iç" → içkilerden biri olur (Dominant %55 kafa tutar, içmez)');
    // 📜 başka olaydan sonra kendiliğinden
    const nx = cx.next.get(e.id) || [];
    if (nx.length) out.push(`↪ <b>Başka olaydan sonra</b>: ${[...new Map(nx.map(x => [x.s.id, x])).values()].slice(0, 12).map(x => `${esc(x.s.emojis || '')} ${esc(x.s.title)}${+x.o.pct ? ` <small>%${+x.o.pct}</small>` : ''}`).join(', ')} olunca sonucu bu olay olabilir`);
    cx.trig.filter(tr => tr.ev === e.id || tr.ev === 'match:' + (e.cat || 'mine')).forEach(tr => out.push(`⚡ <b>Eşik</b>: ${esc(cx.pl(tr.p))} ${tr.op === '<=' ? '≤' : '≥'} ${esc(String(tr.v))} olunca${tr.ev === e.id ? '' : ' (şu anki pozisyonla aynı etiketliyse)'}`));
    cx.bands.forEach(r => (r.bands || []).filter(b => b.ev === e.id).forEach(b => out.push(`🎚️ <b>Değere göre</b>: ${esc(cx.cl(r.when))} olunca ${esc(cx.pl(r.p))} ${esc(String(b.min ?? 0))}–${esc(String(b.max ?? '∞'))} arasındaysa`)));
    return out;
  }
  // olayın sohbete etkisi (kategori ve olay etiketlerine göre)
  function evbInfo(e) {
    const cat = catOfEv(e), ct = cat.tags || [], tg = (e.tags || []).map(x => String(x).toLocaleLowerCase('tr')), out = [];
    if (ct.includes(CHAT_TOP_TAG)) out.push('❤️ / 💔 listesine girebilir, şu anki pozisyon olur');
    if (ct.includes(PERM_TAG)) out.push('✅ / 🚫 izin olayı: izin verdiyse rahat, vermediyse itiraz eder');
    if (isFant(e)) out.push('🦄 fantezi: başka fantezi gelene kadar sürer, cevaplara ton verir');
    if (DOM_EV[String(e.title).toLocaleLowerCase('tr')]) out.push('👑 kendi cevabı var: Dominant buyurgan, diğerleri yeni deniyor gibi');
    if (tg.includes('boşalma')) out.push('💦 boşalma: pozisyona göre nereye, ardından miktar');
    if (tg.includes('vajinal')) out.push('🛡️ korunmasına göre tepki, hamilelik zarı');
    if (tg.includes('anal')) out.push('🍑 Anal Size ve anal sevmesine göre');
    if (String(e.title).toLocaleLowerCase('tr') === 'orgazm') out.push('💗 onun orgazmı: Woter / Milk ile şiddet');
    // 💧 ıslaklık / 👗 kıyafet kapısı (v1209)
    if (e.wet > 0) out.push(`💧 ıslatır: Islaklık +${e.wet}`);
    if (e.wet < 0) out.push(`🧺 kurutur: Islaklık −${-e.wet}`);
    if (e.wetFx === 'dry') out.push('☀️ kurutur: Islaklık sıfırlanır');
    if (e.wetMin) out.push(`💧 sadece en az ${WET_LV[e.wetMin]} iken açılır`);
    // 🔢 durum sayaçları (v1324)
    { const r = cntRule(e);
      if (r) {
        if (r.load) out.push(`🫙 içine boşalınca: ${[r.load.v && '🍑 Önü dolu +1', r.load.a && '🍩 Arkası dolu +1'].filter(Boolean).join(', ')} (kondomluysa sayılmaz)`);
        Object.entries(r.up || {}).forEach(([k, n]) => out.push(`${CNT[k].ic} ${CNT[k].l} +${n}`));
        Object.entries(r.set || {}).forEach(([k, n]) => out.push(`${CNT[k].ic} ${CNT[k].l} → ${cntLv(k, n)}`));
        Object.entries(r.min || {}).forEach(([k, n]) => out.push(`${CNT[k].ic} sadece ${CNT[k].l} en az ${cntLv(k, n)} iken açılır`));
        if (r.any) out.push('🫙 sadece önü ya da arkası doluyken açılır');
        if (r.stroke) out.push(`🎚️ tekniği seçer: ${STROKE_L[r.stroke]}`);
        if (r.need) out.push(`🎚️ sadece şu teknikten sonra: ${r.need.map(s => STROKE_L[s]).join(' / ')}`);
        if (r.kegel) out.push(`💪 Kegel +${r.kegel} (5'ten sonra her sıkma +1 fazla)`);
      } }
    if ((e.wear || []).length) { const its = (Stories.CLOTHES || {}).items || [], nm = e.wear.map(id => (its.find(x => x.id === id) || {}).name).filter(Boolean); out.push(`👗 sadece şunlardan biri üstündeyken: ${nm.slice(0, 6).join(', ')}${nm.length > 6 ? ` +${nm.length - 6}` : ''}`); }
    return out;
  }
  // 📖 Olay rehberi kartı: evTell paragrafının altında karakterlerin ilgisi
  function evbStory(e, cx) {
    const out = [];
    const n = k => cx.cs.filter(c => (c[k] || []).includes(e.id)).length, L = n('likes'), D = n('dislikes'), N = n('denies');
    if (L || D || N) out.push(`👥 <b>Karakterler</b>: ${[L && `❤️ ${L} sever`, D && `💔 ${D} sevmez`, N && `🚫 ${N} izin vermez`].filter(Boolean).join(' · ')}`);
    return out;
  }
  // 📖 dokununca: olayın akıştaki yeri (önce / sonra), sahneler, kombolar, senin ağzından örnek
  function evbDeep(e, cx) {
    const t = low(e.title), out = [], ev = x => { const y = cx.byT.get(low(x)); return y ? `${esc(y.emojis || '')} ${esc(y.title)}` : esc(x); };
    const pv = [...new Set(cx.prev.get(t) || [])].slice(0, 8);
    if (pv.length) out.push(`⬅️ <b>Genelde şundan sonra</b>: ${pv.map(ev).join(', ')}`);
    const nx = NEXT_EV[t] || [], nc = nx.length ? [] : NEXT_CAT[low(catOfEv(e).label)] || [];
    if (nx.length) out.push(`➡️ <b>Ardından gelir</b> <small>(💭 onun fikri, ⚡ Kısayollar)</small>: ${nx.map(ev).join(', ')}`);
    else if (nc.length) out.push(`➡️ <b>Ardından gelir</b> <small>(💭 onun fikri, ⚡ Kısayollar)</small>: ${esc(nc.join(', '))} kategorilerinden`);
    const ox = (e.outcomes || []).filter(o => o.next).map(o => { const y = allEvents().find(x => x.id === o.next); return y ? `${esc(y.emojis || '')} ${esc(y.title)}${+o.pct ? ` <small>%${+o.pct}</small>` : ''}` : ''; }).filter(Boolean);
    if (ox.length) out.push(`↪ <b>Kendiliğinden ardından</b>: ${ox.join(', ')}`);
    const sc = cx.sc.get(t) || [];
    if (sc.length) out.push(`🎬 <b>Sahnelerde</b>: ${sc.slice(0, 8).map(({ s, r }) => `<a href="#/events/sahne-${esc(s.id)}">${s.icon} ${esc(s.name)}</a> <small>(${r})</small>`).join(', ')}${sc.length > 8 ? ` <small>+${sc.length - 8}</small>` : ''}`);
    const km = MEM_RULES.filter(r => (r.seq || []).some(k => /^(t|c|tag|p):/.test(k) && memTok(e, k))).slice(0, 6);
    if (km.length) out.push(`🔗 <b>Kombolarda</b>: ${km.map(r => `${r.icon} ${esc(r.name)} <small>(${esc(kmbSteps(r))} → ${esc(memFx(r))})</small>`).join(' · ')}`);
    const me = (Stories.ME_EV_LINES || {})[e.title] || [];
    if (me.length) out.push(`🗣️ <b>Senin ağzından</b>: "${esc(me[+sysHash([e.id, 'evb']) % me.length])}"`);
    return out.length ? `<div class="sec-title">📖 Akıştaki yeri</div><ul>${out.map(x => `<li>${x}</li>`).join('')}</ul>` : '';
  }
  // 📜 olaya dokununca sonuçları: 🎲 olay sonuçları (yüzdeyle) + 💬 karakterin cevapları (olay sorgusuna "evt <etiketler> <kategori> <olay>" uyan =evt kuralları; fantezi / pozisyon / mekan şartlı olanlar hariç)
  // ilk n tanesi görünür, kalanı gizli; "+N daha"ya dokununca açılır (Olay rehberi box.onclick → [data-more])
  const evbMore = (items, n, what) => items.slice(0, n).join('') + items.slice(n).map(x => x.replace(/^<(\w+)/, '<$1 hidden')).join('')
    + (items.length > n ? `<button type="button" class="btn ghost sm" data-more style="margin:4px 0">+${items.length - n} ${what} daha</button>` : '');
  const evbRule = (r, strong) => `<div><p class="about" style="margin:6px 0 2px"><b>${esc(r.name || r.id)}</b>${(r.traits || []).length ? ` <small>· ${esc(r.traits.join(', '))}</small>` : ''}</p>
    <ul>${evbMore(r.reply.map(t => `<li>${strong ? '<b>' : ''}${esc(String(t).split('||')[0])}${strong ? '</b>' : ''}</li>`), 12, 'cevap')}</ul></div>`;
  function evbResults(e) {
    const B = Stories.Bot, data = Stories.BOT_RULES || { rules: [] }, out = [];
    const oc = (e.outcomes || []).filter(o => String(o.text || '').trim());
    if (oc.length) out.push(`<div class="sec-title">🎲 Sonuçlar</div><ul>${oc.map(o => `<li>${esc(o.text)}${+o.pct ? ` <small>%${+o.pct}</small>` : ''}</li>`).join('')}</ul>`);
    if (B) {
      const msg = B.norm(`evt ${(e.tags || []).join(' ')} ${catOfEv(e).label || ''} ${e.title}`);
      const hit = (data.rules || []).filter(r => (r.when || []).includes('=evt') && !(r.when || []).some(w => /^=(fant|poz|mekan|mod|miktar|sivi)$/.test(w)) && (r.reply || []).length && B.inOrder(msg, (r.when || []).filter(Boolean), data))
        .sort((a, b) => B.score(b) - B.score(a));
      if (hit.length) out.push(`<div class="sec-title">💬 Cevapları</div><div>${evbMore(hit.map(r => evbRule(r)), 8, 'kural')}</div>`);
      // 🚫 izin vermediği / 💔 sevmediği: o durumdaki cevaplar koyu
      const t = low(e.title), tg = (e.tags || []).map(low), ct = catOfEv(e).tags || [], has = (r, w) => (r.when || []).includes('=' + w) && (r.reply || []).length;
      const pkey = /condom/.test(t) ? 'kondom' : /control/.test(t) ? 'hap' : /morning/.test(t) ? 'sabah' : /pull/.test(t) ? 'pullout' : t === 'nothing' ? 'nothing' : 'genel';
      const sts = [...(ct.includes(PERM_TAG) ? ['izin_red_' + pkey] : []), ...(tg.includes('vajinal') && ct.includes(CHAT_TOP_TAG) ? ['izinsiz_kondom', 'girisdikkat'] : []),
        ...(tg.includes('vajinal') && tg.includes('boşalma') ? ['izinsiz_icine', 'hamilekaldi_istemedi'] : [])];
      const deny = (data.rules || []).filter(r => sts.some(s => has(r, s)));
      const msg2 = msg + ' sevmez', dis = (data.rules || []).filter(r => has(r, 'sevmez') && (r.when || []).filter(Boolean).every(w => B.inOrder(msg2, [w], data)));
      if (deny.length || dis.length) out.push(`<div class="sec-title">🚫 İzin vermezse · 💔 sevmezse</div><div>${evbMore([...deny, ...dis].map(r => evbRule(r, true)), 8, 'kural')}</div>`);
    }
    return out.join('') || '<p class="about">Bu olayın kendi sonuç metni yok; genel cevaplar gelir.</p>';
  }
  /* 🗣️ Benim mesajlarım (#/mesajlarim, 🧭 CarmenGuide'dan): js/data/me-lines.js'deki olay başına otomatik mesajların, 🔍 olay adıyla */
  function renderMeLines() {
    const vg = Stories.ME_VAG_LINES || {}, vgL = { condom: '🎾 Vajinal · kondomlu', tight: '🎾 Vajinal · dar kondomlu', raw: '🔥 Vajinal · kondomsuz' };
    const bdL = { small: 'küçük', mid: 'orta', big: 'büyük' }, bd = Object.values(Stories.ME_BODY_LINES || {}).flatMap(b => Object.keys(bdL).map(k => [`${b.label} · ${bdL[k]}`, b[k] || []]));
    const hg = Object.values(Stories.ME_HUG_LINES || {}).flatMap(h => [[`${h.label} · ${h.events.join(', ')}`, h.lines], ...(h.rub ? [[`${h.label} · kondomlu`, h.rub]] : []),
      ...(h.bed ? [[`${h.label} · 🛏️ yatağa bastırma`, h.bed]] : []), ...(h.bedRub ? [[`${h.label} · 🛏️ yatağa bastırma · kondomlu`, h.bedRub]] : [])]);
    // 🔤 yer tutucular ({gogus} {kalca} {gogusHis} {kalcaHis}): boyuta göre içlerinden biri rastgele yazılır
    const bwd = { gogus: '🍒 göğüs sıfatı', kalca: '🍑 kalça sıfatı', gogusHis: '🍒 göğüs hissi', kalcaHis: '🍑 kalça hissi' };
    const vars = Object.entries(Stories.ME_BODY_WORDS || {}).flatMap(([k, v]) => Object.keys(bdL).map(s => [`🔤 {${k}} · ${bwd[k] || k} · ${bdL[s]}`, v[s] || []]));
    // 🍆 senin Dick Size'ın (Ben → Profil): {sik} {sikHis}, 🤗 sarılma vurgusu; seçili boyut başta
    const DK = Stories.ME_DICK || { words: {}, his: {}, hug: {} }, dkL = { small: 'küçük', mid: 'orta', big: 'büyük', huge: 'devasa' }, dkMe = (DK.size || {})[S().user.dick];
    const dkOrd = Object.keys(dkL).sort((a, b) => (b === dkMe) - (a === dkMe));
    const dks = dkOrd.flatMap(s => [[`🍆 Sarılma vurgusu · ${dkL[s]}${s === dkMe ? ' · senin' : ''}`, DK.hug[s] || []], [`🍆💦 İçeride boşalma · ${dkL[s]}${s === dkMe ? ' · senin' : ''}`, (DK.cum || {})[s] || []], [`🍆💦 Sürtünmeli / dışarı boşalma · ${dkL[s]}${s === dkMe ? ' · senin' : ''}`, (DK.rub || {})[s] || []],
      [`🍆✋ Holding / Hard Holding · ${dkL[s]}${s === dkMe ? ' · senin' : ''}`, (DK.hold || {})[s] || []], [`🍆💍 Cock Ring · ${dkL[s]}${s === dkMe ? ' · senin' : ''}`, (DK.ring || {})[s] || []],
      ...Object.keys(DK_PROT_L).map(g => [`🍆🛡️ ${DK_PROT_L[g]} · ${dkL[s]}${s === dkMe ? ' · senin' : ''}`, ((DK.prot || {})[g] || {})[s] || []]),
      ...Object.values(DK.ev || {}).map(g => [`🍆${g.label} · ${g.events.join(', ')} · ${dkL[s]}${s === dkMe ? ' · senin' : ''}`, g[s] || []]), [`🍆 {sik} · sıfat · ${dkL[s]}`, DK.words[s] || []], [`🍆 {sikHis} · içeride his · ${dkL[s]}`, DK.his[s] || []]]);
    // 📍 {yer} / {miktar} havuzları: sürtünmeli boşalmanın yerleri (göğüs / kalça / ten) ve her grubun olaya göre yerleri
    const rsL = { tits: '🍒 göğüs olayları (Titfuck, Tit Cumshot…)', ass: '🍑 kalça olayları (Buttjob, Hotdogging, Ass Cumshot…)', body: '🧍 diğerleri' };
    const spots = [...Object.entries(DK.rubSpots || {}).map(([k, v]) => [`📍 {yer} · 💦 sürtünmeli boşalma · ${rsL[k] || k}`, v]),
      ...Object.values(DK.ev || {}).filter(g => g.spots).flatMap(g => Object.entries(g.spots).map(([t, v]) => [`📍 {${g.ph || 'yer'}} ·${g.label} · ${t === 'default' ? 'diğer olaylar' : t}`, v]))];
    // 🎭 rol · 🎚️ Mode · 📊 değer katmanları
    const stL = { zevk: '🥴 senin Zevk\'in 60+', aci: '😣 onun Acı\'sı 30+', uyarilma: '💗 onun Uyarılma\'sı 60+' };
    const layers = [...Object.entries(Stories.ME_RP_LINES || {}).flatMap(([k, v]) => { const f = FANT_KEYS.find(([, x]) => x === k); return [[`🎭 Rol · ${f ? f[0] : k} · pozisyon`, v.pos || []], [`🎭 Rol · ${f ? f[0] : k} · boşalma`, v.cum || []]]; }),
      ...Object.entries(Stories.ME_RP_HUG_LINES || {}).flatMap(([k, v]) => { const f = FANT_KEYS.find(([, x]) => x === k), hl = { pos: 'pozisyon', in: 'içine boşalma', out: 'dışarı boşalma', hold: 'tutma' };
        return Object.keys(hl).map(g => [`🎭🤗 Rol sarılma · ${f ? f[0] : k} · ${hl[g]}`, v[g] || []]); }),
      ...Object.entries(Stories.ME_MODE_LINES || {}).map(([k, v]) => [`🎚️ Mode · ${k}`, v]), ...Object.entries(Stories.ME_STATE_LINES || {}).map(([k, v]) => [`📊 ${stL[k] || k}`, v])];
    const all = [...layers, ...spots, ...dks, ...vars, ...hg, ...bd, ...Object.entries(vg).flatMap(([k, v]) => [[`${vgL[k] || k} · pozisyon`, v.pos || []], [`${vgL[k] || k} · boşalma`, v.cum || []]]), ...Object.entries(Stories.ME_EV_LINES || {})], n = all.reduce((a, [, l]) => a + l.length, 0);
    view.innerHTML = `<div class="page-pad narrow">${pageHero('mesajlarim', '🗣️', 'Benim mesajlarım', [`${all.length} olay`, `${n} mesaj`], '', { back: '#/deneyler' })}${labNav('mesajlarim')}
      <div class="about card" style="margin-top:10px">Sohbet ⋮ → <b>🗣️ Olay mesajlarım</b> açıkken bu olaylardan birini tetiklersen olay kartının altına buradan rastgele bir mesaj senin ağzından yazılır. {o} = karakterin adı; 🔤 kartlarındaki {gogus} {kalca} {gogusHis} {kalcaHis} karakterin göğüs / kalça boyutuna göre doldurulur (boyut yoksa orta). 🍆 {sik} {sikHis} senin Dick Size'ına göre (Ben → Profil${S().user.dick ? `: <b>${esc(S().user.dick)}</b>` : ', seçilmemiş: orta'}); seçtiysen içerideki 🤗 sarılma mesajlarına her zaman, diğer içeride mesajlarına %35 bir cümle eklenir.</div>
      <div class="bk-search" style="position:sticky;top:0;z-index:5"><input id="mlQ" type="search" placeholder="🔍 Olay adı… (ör. Doggy, Kissing)" autocomplete="off"></div>
      <div id="mlList"></div></div>`;
    const q = $('#mlQ'), box = $('#mlList');
    const draw = () => {
      const f = evbFold(q.value.trim()), hits = all.filter(([t]) => !f || evbFold(t).includes(f));
      box.innerHTML = hits.length ? hits.map(([t, l]) => `<details class="card" style="margin-top:10px"><summary style="cursor:pointer"><b>${esc(t)}</b> <small>· ${l.length} mesaj</small></summary>${l.map((x, i) => `<div style="display:flex;gap:8px;padding:6px 0;border-top:1px solid rgba(127,127,127,.2)"><b style="min-width:22px;opacity:.6">${i + 1}.</b><span>${esc(x)}</span></div>`).join('')}</details>`).join('')
        : '<div class="card about" style="margin-top:10px">Bu adla olay yok</div>';
    };
    q.oninput = draw;
    draw();
  }
  /* 📜 Olay rehberi (#/olaylar): tek sayfa, en üstte 🔍 olay adı (Türkçe harfsiz de); her olayın altında nasıl tetiklendiği, dokununca sonuç metinleri */
  function renderEvGuide() {
    const cats = moCats().map(c => ({ c, evs: poolOf(c) })).filter(x => x.evs.length), n = cats.reduce((a, x) => a + x.evs.length, 0), cx = evbCtx();
    const card = (e, c) => {
      const d = evTell(e), inf = evbInfo(e), st = evbStory(e, cx);
      return `<div class="card" data-evg="${esc(e.id)}" style="margin-top:10px;cursor:pointer"><div class="sec-title" style="margin-top:0">${esc(e.emojis || '')} ${esc(e.title)} <small>· ${esc(c.icon || '📜')} ${esc(c.label || '')}${esc(subTxt(e))} · 👆 sonuçlar</small></div>
        ${d ? `<p class="about">${esc(d)}</p>` : ''}${st.length ? `<ul>${st.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}<ul>${evbTriggers(e, cx).map(x => `<li>${x}</li>`).join('')}</ul>${inf.length ? `<p class="about">${inf.join(' · ')}</p>` : ''}
        ${((Stories.ME_EV_LINES || {})[e.title] || []).length ? `<button type="button" class="btn ghost sm" data-evme="${esc(e.id)}">🗣️ Benim mesajlarım · ${Stories.ME_EV_LINES[e.title].length}</button>` : ''}</div>`;
    };
    view.innerHTML = `<div class="page-pad narrow">${pageHero('olaylar', '📜', 'Olay rehberi', [`${n} olay`, `${cats.length} kategori`], '', { back: '#/deneyler' })}${labNav('olaylar')}
      <div class="bk-search" style="position:sticky;top:0;z-index:5"><input id="evgQ" type="search" placeholder="🔍 Olay ya da kategori adı… (ör. Doggy, Forward)" autocomplete="off" value="${esc(ui.evgQ || '')}"></div>
      <details class="card" style="margin-top:10px"><summary><b>❔ Olaylar nasıl tetiklenir</b></summary>
        <table class="bk-t"><tr><th>Tetikleyici</th><th>Ne demek</th></tr>
        <tr><td>📜 Elle</td><td>Sohbette 📜 Olay menüsünden kategori → olay. Her olay böyle yazılabilir.</td></tr>
        <tr><td>🗣️ Komut</td><td>🤖 Bot modunda mesajın komut kuralına uyarsa ("dön", "üstüme gel") cevap gelir ve olay kendiliğinden olur. 🚫 izin vermediği seçilmez.</td></tr>
        <tr><td>❔ Karakter sorar</td><td>Olaydan sonra bazen soru sorar; sonraki mesajın evet / hayır ise uygun olay olur.</td></tr>
        <tr><td>🔄 Başka pozisyon</td><td>"Beğenmedim", "başka" dersen ya da bitişten sonra yeni pozisyon isterse farklı bir pozisyona geçer.</td></tr>
        <tr><td>💡 Lia önerisi</td><td>⋯ Diğer → 💡 Lia önerileri açıksa sıradaki aşamanın olaylarını önerir.</td></tr>
        <tr><td>↪ Başka olaydan sonra</td><td>Bir olayın sonucunda "↪ sonraki olay" bu olaysa, o olay olunca (sonucun yüzdesiyle) bu da olur.</td></tr>
        <tr><td>⚡ Eşik</td><td>Bir değer sınırı geçince (ör. 💗 Uyarılma ≥ 100) olur (Monia → 🎲 Sebep-sonuç).</td></tr>
        <tr><td>🎚️ Değere göre</td><td>Bir kategorideki olay olunca, değerin o anki aralığına göre ardından gelir (ör. Cumming → 💦 Cum'a göre miktar).</td></tr></table></details>
      <details class="card" style="margin-top:10px"${ui.evgDick ? ' open' : ''}><summary><b>🍆 Dick Size dene</b> <small>· ${esc(ui.evgDick || S().user.dick || 'seçilmemiş')}</small></summary>
        <p class="about">Bir boyut seç, sonra olaya dokun: 👆 sonuçlarda bu boyutla onun baloncuğu ve 🗣️ benim mesajlarıma eklenenler görünür. Profilin değişmez (senin: ${esc(S().user.dick || 'seçilmemiş')}).</p>
        <div id="evgDk">${DK_PICK(ui.evgDick || S().user.dick)}</div></details>
      <div id="evgList"></div></div>`;
    // 🍆 olayın sonuçlarında Dick Size önizlemesi (deney karakteri yoksa ilk karakterle; kişiliğe göre ekler için)
    const dkHtml = e => {
      const sz = ui.evgDick || S().user.dick;
      if (!sz) return '';
      const p = dickPreview(chars()[0] || { traits: [] }, e, sz), li = xs => `<ul>${xs.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
      if (!p.her && !p.me) return '';
      return `<div class="sec-title">🍆 Dick Size · ${esc(sz)}</div>${p.her ? `<p class="about" style="margin:6px 0 2px"><b>Onun baloncuğu</b> <small>· ${esc(DK_SIT[p.her.k])} · %50</small></p>${li(p.her.pool)}` : ''}
        ${p.me ? `<p class="about" style="margin:6px 0 2px"><b>🗣️ Benim mesajıma eklenen</b> <small>· ${esc(p.me.t)}</small></p>${li(p.me.pool)}` : ''}`;
    };
    $('#evgDk').onclick = ev => {
      const b = ev.target.closest('[data-dksz]');
      if (!b) return;
      ui.evgDick = b.dataset.dksz;
      $('#evgDk').innerHTML = DK_PICK(ui.evgDick || S().user.dick);
      box.querySelectorAll('.evg-res').forEach(r => r.remove());
    };
    const q = $('#evgQ'), box = $('#evgList');
    // ⚡ kartlar 30'ar 30'ar çizilir (hepsi birden ~28 sn sürüyordu); son karta yaklaşınca ya da "+N olay daha"ya dokununca sıradaki parça
    const EVG_PAGE = 30;
    let list = [], shown = 0, io = null;
    const evgMore = () => {
      const old = box.querySelector('[data-evgmore]');
      if (old) { if (io) io.unobserve(old); old.remove(); }
      const part = list.slice(shown, shown + EVG_PAGE);
      shown += part.length;
      box.insertAdjacentHTML('beforeend', part.map(h => card(h.e, h.c)).join('')
        + (shown < list.length ? `<button type="button" class="btn ghost sm block" data-evgmore style="margin:10px 0">+${list.length - shown} olay daha</button>` : ''));
      const b = box.querySelector('[data-evgmore]');
      if (b && io) io.observe(b);
    };
    if ('IntersectionObserver' in window) io = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting) && box.isConnected) evgMore(); }, { rootMargin: '600px' });
    const draw = () => {
      const f = evbFold(q.value.trim());
      ui.evgQ = q.value;
      // kategori adı da aranır: kategoriye uyarsa içindeki bütün olaylar gelir (önce adı uyan olaylar)
      const hits = cats.flatMap(({ c, evs }) => evs.filter(e => !f || evbFold(e.title).includes(f) || evbFold(c.label + subTxt(e)).includes(f)).map(e => ({ e, c })));
      const rank = h => evbFold(h.e.title).startsWith(f) ? 2 : evbFold(h.e.title).includes(f) ? 1 : 0;
      if (f) hits.sort((a, b) => rank(b) - rank(a));
      if (io) io.disconnect();
      list = hits; shown = 0;
      box.innerHTML = hits.length ? '' : '<div class="card about" style="margin-top:10px">Bu adla olay yok</div>';
      if (hits.length) evgMore();
    };
    q.oninput = draw;
    box.onclick = ev => {
      if (ev.target.closest('[data-evgmore]')) return evgMore();
      const el = ev.target.closest('[data-evg]');
      if (!el) return;
      // ➕ "+N cevap / kural daha": gizli kardeşleri açar
      const more = ev.target.closest('[data-more]');
      if (more) { more.parentElement.querySelectorAll(':scope > [hidden]').forEach(x => { x.hidden = false; }); more.remove(); return; }
      // 🗣️ olayın benim mesajlarım (js/data/me-lines.js): sonuçlardan ayrı açılıp kapanır
      const mb = ev.target.closest('[data-evme]');
      if (mb) {
        const mo = el.querySelector('.evg-me');
        if (mo) return mo.remove();
        const me = allEvents().find(x => x.id === mb.dataset.evme), l = me ? (Stories.ME_EV_LINES || {})[me.title] || [] : [];
        mb.insertAdjacentHTML('afterend', `<div class="evg-me" style="margin-top:8px">${l.map((x, i) => `<div style="display:flex;gap:8px;padding:6px 0;border-top:1px solid rgba(127,127,127,.2)"><b style="min-width:22px;opacity:.6">${i + 1}.</b><span>${esc(x)}</span></div>`).join('')}
          <a class="btn ghost sm" href="#/mesajlarim" style="margin-top:6px">🗣️ Bütün mesajlarım</a></div>`);
        return;
      }
      if (ev.target.closest('.evg-me')) return;
      const open = el.querySelector('.evg-res');
      if (open) return open.remove();
      const e = allEvents().find(x => x.id === el.dataset.evg);
      if (e) el.insertAdjacentHTML('beforeend', `<div class="evg-res">${evbDeep(e, cx)}${evbResults(e)}${dkHtml(e)}</div>`);
    };
    draw();
    q.focus();
  }
  /* 🎓 CarmenEvents (#/events, #/events/<kategori id>): olayları kategorilere göre ders gibi anlatan site. Kategoriler (moCats + poolOf)
   * cmAll'dan seçilen EVN_N hocaya dağıtılır (sysHash sırası, kategori i → hoca i % N). Kategori sayfası = ders: hocanın girişi (EVN_HI),
   * her olay bir ders kartı (açıklama, hocanın notu evnTip, evbTriggers, evbInfo; 👆 evbResults). 💬 Hocaya sor → cmChat, ▶ Hocayla dene → olay ⚡ kısayolda */
  const EVN_N = 6;
  const EVN_HI = ['Hoş geldin, derse geç kalmadın 🤓 Bugün {kat} işliyoruz: {n} konu var, not al.', 'Otur bakalım. {kat} benim alanım; {n} olayın hepsini tek tek anlatacağım 📚',
    'Defterini aç tatlım ✏️ {kat} dersinde bugün {n} olay var. Takıldığın yerde bana yaz.', 'Ben {ad}, {kat} hocanım 😏 Her olayın nasıl tetiklendiğini ve sonunda ne olduğunu öğreteceğim.',
    'Tahtaya bak 👩‍🏫 {kat}: {n} başlık. Sonunda sınav yok… belki pratik var 😉'];
  const EVN_TIP = ['Not al: {t}', 'Sınavda çıkar 😏 {t}', 'Püf noktası: {t}', 'Benden duymuş ol: {t}', 'Unutma: {t}'];
  const EVN_ASK = ['Derste anlamadığın bir şey mi var? 🤓 Sor bakalım', 'Ders bitti ama ben hâlâ buradayım 😏 Ne soracaktın?', 'Ofis saatim başladı ✏️ Hangi olayı merak ettin?', 'Not defterini getirdin mi? Hadi, sor 📚'];
  const evnCats = () => moCats().map(c => ({ c, evs: poolOf(c) })).filter(x => x.evs.length);
  const evnHocas = () => { const a = cmAll().slice().sort((x, y) => sysHash([x.cmRid || x.id, 'evn']) - sysHash([y.cmRid || y.id, 'evn'])); return a.slice(0, EVN_N); };
  const evnHoca = (i, hs = evnHocas()) => hs.length ? hs[i % hs.length] : null;
  const evnFill = (s, o) => s.replace(/\{(\w+)\}/g, (m, k) => o[k] != null ? o[k] : m);
  function evnTip(e, cat) {
    const t = e.title, tg = (e.tags || []).map(x => String(x).toLocaleLowerCase('tr')), ph = evbPhrases();
    const say = Object.keys(CMD_EV).filter(k => CMD_EV[k].includes(t)).flatMap(k => ph[k] || [])[0];
    const fans = chars().filter(c => (c.likes || []).includes(e.id)).length;
    const tip = say ? `🤖 bot modunda "${say}" demen yeter, olay kendiliğinden olur.`
      : isFant(e) ? 'bu bir fantezi; başka fantezi gelene kadar sürer ve cevaplarına ton verir.'
      : cat.id === 'c:mvclinic01x' ? 'muayene odasının olayı: 🩺 CarmenKlinik\'te 🏥 Tam check-up seçersen doktor izinleriyle birlikte anlatır, ⚡ kısayola ekler.'
      : tg.includes('vajinal') ? 'korunmaya dikkat: tepkisi ona göre değişir, hamilelik zarı da atılır.'
      : tg.includes('anal') ? 'önce Anal Size\'ına ve anal sevip sevmediğine bak, tepkisi buna göre.'
      : tg.includes('boşalma') ? 'nereye boşaldığın pozisyona bağlı, ardından miktar gelir.'
      : `sohbette 📜 Olay → ${cat.icon || ''} ${cat.label || ''} → ${t} ile her zaman yazabilirsin.`;
    return evnFill(EVN_TIP[+sysHash([t, 'evt']) % EVN_TIP.length], { t: tip }) + (fans ? ` ❤️ ${fans} kişi bunu seviyor.` : '');
  }
  const EVN_CSS = `<style>.ws-events{--ws:#1f7a6b}.evn-hero{background:linear-gradient(135deg,#0f3d3e,#1f7a6b 55%,#e0b04a);color:#fff;border-radius:18px;padding:18px 16px;margin:12px 0}
    .evn-hero h1{margin:0 0 4px;font-size:1.35rem;color:#fff}.evn-hero p{margin:0;opacity:.9;color:#fff}.evn-hero a{color:#fff}
    .evn-q{width:100%;box-sizing:border-box;margin:10px 0 0;padding:10px 14px;border-radius:999px;border:0;font:inherit}
    .evn-h{display:flex;gap:10px;overflow-x:auto;padding:4px 0 8px}.evn-h a{flex:none;width:88px;text-align:center;text-decoration:none;color:inherit;font-size:.8rem}.evn-h .ava{margin:0 auto 4px}
    .evn-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,230px),1fr));gap:10px}
    .evn-cat{display:flex;gap:10px;align-items:center;padding:12px;border-radius:14px;background:var(--card,#fff);border:1px solid color-mix(in srgb,#1f7a6b 30%,transparent);text-decoration:none;color:inherit}
    .evn-cat>span{font-size:1.6rem}.evn-cat b{display:block}.evn-cat small{display:block;opacity:.7}
    .evn-bub{position:relative;background:color-mix(in srgb,#1f7a6b 14%,var(--card,#fff));border-radius:14px;padding:10px 12px;margin:8px 0}
    .evn-ls{border-radius:14px;padding:12px;margin-top:10px;background:var(--card,#fff);border:1px solid color-mix(in srgb,#1f7a6b 25%,transparent)}
    .evn-stp{display:flex;flex-direction:column;gap:6px;margin:6px 0 10px}.evn-stp button{display:flex;gap:10px;align-items:center;width:100%;text-align:left;padding:9px 12px;border-radius:12px;background:var(--card,#fff);border:1px solid color-mix(in srgb,#1f7a6b 30%,transparent);color:inherit;font:inherit;cursor:pointer}
    .evn-stp button:hover{background:color-mix(in srgb,#1f7a6b 10%,var(--card,#fff))}.evn-stp i{flex:none;min-width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:.8rem;font-weight:700;background:#1f7a6b;color:#fff}.evn-stp .ic{font-size:1.3rem}.evn-stp b{display:block}.evn-stp small{display:block;opacity:.7}.evn-stp .ar{text-align:center;opacity:.5;line-height:1}
    .evn-ls h3{margin:0 0 6px;font-size:1.05rem}.evn-ls h3 small{opacity:.6;font-weight:400}.evn-ls ul{margin:6px 0;padding-left:18px}
    .evn-act{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}.evn-nav{display:flex;justify-content:space-between;gap:8px;margin-top:12px}
    .evn-vt{display:flex;gap:10px;overflow-x:auto;padding:4px 0 10px;scroll-snap-type:x mandatory}
    .evn-ad{flex:none;width:210px;scroll-snap-align:start;display:flex;flex-direction:column;gap:6px;padding:12px;border-radius:16px;text-decoration:none;color:inherit;background:linear-gradient(160deg,color-mix(in srgb,#e0b04a 22%,var(--card,#fff)),var(--card,#fff) 60%);border:1px solid color-mix(in srgb,#1f7a6b 35%,transparent);box-shadow:0 2px 8px rgba(0,0,0,.08)}
    .evn-ad i{align-self:flex-start;font-style:normal;font-size:.7rem;font-weight:700;padding:2px 8px;border-radius:999px;background:#1f7a6b;color:#fff}
    .evn-ad>span{font-size:2rem;line-height:1}.evn-ad b{font-size:1rem}.evn-ad p{margin:0;font-size:.8rem;opacity:.8;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
    .evn-ad small{display:flex;align-items:center;gap:6px;opacity:.75;margin-top:auto}.evn-vh{display:flex;justify-content:space-between;align-items:center}
    .evn-rec-card{background:linear-gradient(135deg,color-mix(in srgb,#e0b04a 30%,var(--card,#fff)),var(--card,#fff));cursor:pointer;font:inherit;text-align:left;width:100%}
    .evn-rh{display:flex;gap:10px;align-items:center}.evn-rh>div:not(.ava){flex:1}
    .sheet-wrap:has(.evn-rec-sh){align-items:center;padding-right:16px;padding-left:calc(var(--side,0px) + 16px)}
    .sheet.evn-rec-sh{border-radius:20px;padding:14px 16px;max-height:86vh;transform:scale(.94)}.sheet-wrap.open .sheet.evn-rec-sh{transform:none}.evn-rh small{display:block;opacity:.7}
    .evn-rb{transition:opacity .22s ease,transform .22s ease}.evn-rb.out{opacity:0;transform:translateY(6px)}
    .evn-rp{opacity:.6}.evn-ro{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}.evn-ro .chip.on{background:#1f7a6b;color:#fff;border-color:#1f7a6b}
    .evn-rr{display:flex;flex-direction:column;gap:8px;max-height:52vh;overflow-y:auto;margin:8px 0}
    .evn-top{margin:12px 0 4px}.evn-ri{cursor:pointer}
    .evn-ri{display:flex;gap:10px;align-items:flex-start;padding:10px;border-radius:12px;background:color-mix(in srgb,#1f7a6b 8%,var(--card,#fff));animation:evnIn .35s ease both}
    .evn-ri>span{font-size:1.5rem}.evn-ri>div{flex:1;min-width:0}.evn-ri small{display:block;opacity:.7}.evn-ri p{margin:4px 0 0;font-size:.8rem;opacity:.8;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
    .evn-ri:nth-child(2){animation-delay:.05s}.evn-ri:nth-child(3){animation-delay:.1s}.evn-ri:nth-child(4){animation-delay:.15s}.evn-ri:nth-child(n+5){animation-delay:.2s}
    @keyframes evnIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
    html[data-skin="fr"] .evn-ro .chip.on{background:var(--purple);border-color:var(--purple)}html[data-skin="fr"] .evn-ri{border-radius:8px;background:var(--chip)}
    html[data-skin="fr"] .evn-rec-card{background:linear-gradient(135deg,var(--chip),var(--card))}html[data-skin="fr"] .evn-rh b{font-family:var(--fr-serif);color:var(--purple)}
    html[data-skin="fr"] .ws-events{--ws:var(--purple);background:var(--bg);color:var(--text)}
    html[data-skin="fr"] .ws-events :is(.ws-logo,h1,h3,.sec-title,.evn-ad b,.evn-cat b){font-family:var(--fr-serif)}
    html[data-skin="fr"] .evn-hero{position:relative;background:linear-gradient(135deg,#14307a,#2a4aa8 55%,#d0202e);border-radius:8px;padding-bottom:22px}
    html[data-skin="fr"] .evn-hero::after{content:'';position:absolute;left:16px;bottom:10px;width:90px;height:4px;border-radius:2px;background:linear-gradient(90deg,#14307a 33.3%,#fff 33.3% 66.6%,#d0202e 66.6%);box-shadow:0 0 0 1px rgba(255,255,255,.5)}
    html[data-skin="fr"] .evn-hero h1{font-size:1.6rem}
    html[data-skin="fr"] :is(.evn-cat,.evn-ls){border-radius:8px;border-color:var(--line);background:var(--card)}
    html[data-skin="fr"] .evn-cat{box-shadow:inset 3px 0 0 var(--pink)}
    html[data-skin="fr"] .evn-ls h3{color:var(--purple)}
    html[data-skin="fr"] .evn-bub{border-radius:8px;background:var(--purple-soft);box-shadow:inset 3px 0 0 var(--fr-gold)}
    html[data-skin="fr"] .evn-ad{border-radius:8px;border-color:var(--line);background:linear-gradient(160deg,var(--chip),var(--card) 60%);box-shadow:0 6px 16px rgba(20,48,122,.14),inset 0 3px 0 var(--fr-gold)}
    html[data-skin="fr"] .evn-ad i{background:var(--pink);border-radius:4px;letter-spacing:.5px}
    html[data-skin="fr"] .evn-h a b{font-family:var(--fr-serif);color:var(--purple)}</style>`;
  // 🪧 ana sayfa ilan vitrini: rastgele EVN_VT_N olay, ders ilanı gibi kart; 🎲 karıştır
  const EVN_VT_N = 6;
  const EVN_BADGE = ['📣 Kayıt açık', '🔥 Popüler ders', '✨ Yeni dönem', '⏳ Son kontenjan', '⭐ Hocanın seçimi', '🎟️ Ücretsiz deneme'];
  /* 💡 Öneriler paneli (sheet): hoca sevdiklerini sorar (EVN_RQ, çoklu seçim, boş = fark etmez), adımlar fade ile geçer,
   * sonunda puanlanan EVN_REC_N olay; ⭐ ile MO().pins'e eklenir → sohbette olay seçicinin ⭐ Sabitlenenler satırı */
  const EVN_REC_N = 12;
  const EVN_RQ = [
    { k: 'st', q: 'Önce şunu söyle: bugün hangi kısmı seviyorsun? 😏', o: [['isin', '💋', 'Isınma'], ['on', '👅', 'Ön sevişme'], ['poz', '🔥', 'Pozisyonlar'], ['bit', '💦', 'Bitişler'], ['son', '🌙', 'Sonrası'], ['fant', '🦄', 'Fanteziler']] },
    { k: 'bd', q: 'Bende en çok neyi seviyorsun? Utanma, not almıyorum… belki biraz ✏️', o: [['kalça', '🍑', 'Kalça'], ['göğüs', '🍈', 'Göğüsler'], ['bacak', '🦵', 'Bacaklar'], ['oral', '👄', 'Oral'], ['vajinal', '🌸', 'Vajinal'], ['anal', '🔙', 'Anal'], ['yalama ısırma', '👅', 'Yalama, ısırma']] },
    { k: 'ty', q: 'Peki tarzın ne? Birden fazla seçebilirsin 🤭', o: [['kıyafet', '👗', 'Kıyafetliyken'], ['sıkıştır', '🗜️', 'Sıkıştırma'], ['gür', '🌊', 'Bol bol'], ['bdsm femdom', '🔗', 'Sert, BDSM'], ['roleplay', '🎭', 'Rol yapma'], ['üçlü', '👯', 'Üçlü'], ['aldatma bull', '🐍', 'Yasak ilişki'], ['iseme', '💧', 'Islak'], ['vuruş daralt', '🎚️', 'Teknik, sıkma'], ['uzuv sarılma', '🫂', 'Sarılma, uzuv'], ['oryantal', '🪬', 'Oryantal dans']] },
    { k: 'pl', q: 'Son soru: nerede olsun? 📍', o: [['mutfak merdiven balkon çamaşır duş küvet', '🏠', 'Evde'], ['ofis okul plaza fakulte', '🏢', 'Ofis, okul'], ['havuz plaj', '🏖️', 'Havuz, plaj'], ['bar sinema doğa restoran çatı sokak lunapark kitap', '🌃', 'Dışarıda'], ['masaj sauna', '💆', 'Masaj, sauna'], ['kilise', '⛪', 'Kilise']] }
  ];
  const EVN_REC_HI = ['Bana biraz kendinden bahset 😏 Sevdiklerini söyle, sana özel ders programı çıkarayım.', 'Danışmanlık saatim 🤓 Birkaç soru soracağım, sonra hangi olayları seveceğini söyleyeceğim.'];
  /* ⓘ olay tanıtım penceresi (ortada sheet): açıklama, etiketler, hocanın notu, nasıl tetiklenir, sohbete etkisi, ⭐ favori (MO().pins).
   * CarmenEvents öneriler / favoriler ve sohbetin 📜 olay seçicisi (Ekle yanındaki ⓘ) kullanır. CSS kendi içinde (EVW_CSS) */
  const pinToggle = id => { const p = MO().pins || [], on = !p.includes(id); MO().pins = on ? [id, ...p] : p.filter(x => x !== id); save(); return on; };
  const EVW_CSS = `<style>.sheet-wrap:has(.evw-sh){align-items:center;padding-right:16px;padding-left:calc(var(--side,0px) + 16px)}
    .sheet.evw-sh{background:var(--card,#fff);color:var(--text);border-radius:20px;padding:14px 16px;max-height:86vh;max-width:520px;transform:scale(.94)}.sheet-wrap.open .sheet.evw-sh{transform:none}
    .evw-h{display:flex;gap:10px;align-items:center;margin-bottom:8px}.evw-h>div{flex:1;min-width:0}.evw-h b{display:block;font-size:1.15rem}.evw-h small{opacity:.7}
    .evw-ic{font-size:2.2rem;line-height:1}.evw p{margin:6px 0}.evw ul{margin:4px 0 10px;padding-left:18px}.evw-tg{display:flex;flex-wrap:wrap;gap:4px;margin:6px 0 10px}
    .evw-tg span{font-size:.75rem;padding:2px 8px;border-radius:999px;background:color-mix(in srgb,#1f7a6b 14%,transparent)}
    .evw-tip{background:color-mix(in srgb,#1f7a6b 12%,var(--card,#fff));border-radius:12px;padding:8px 10px;margin:8px 0}
    .evw-act{display:flex;gap:8px;justify-content:flex-end;margin-top:10px}
    html[data-skin="fr"] .sheet.evw-sh{border-radius:10px}html[data-skin="fr"] .evw-h b{font-family:var(--fr-serif);color:var(--purple)}
    html[data-skin="fr"] .evw-tg span{background:var(--chip)}html[data-skin="fr"] .evw-tip{border-radius:8px;background:var(--purple-soft);box-shadow:inset 3px 0 0 var(--fr-gold)}</style>`;
  // 📗 gerçek hayatta karşılığı olan olaylar → CarmenSağlık konusu [desen (başlık + etiketler), konu]
  const HS_EV = [[/condom (break|slip)|morning.after|forgot.*pill|missed pill/i, 'acil'], [/condom|kondom|\bpill\b|çekme|pull.?out|withdraw/i, 'korunma'],
    [/pregnan|hamile|conceive|ovulat|fertile|mating press/i, 'gebelik'], [/safe ?word|consent|güvenli kelime/i, 'riza']];
  const hsEvLink = e => { const s = [e.title, ...(e.tags || [])].join(' '), m = HS_EV.find(x => x[0].test(s));
    return m ? `<a class="evw-tip" href="#/saglik/${m[1]}" data-hl style="display:block;text-decoration:none;color:inherit">📗 Gerçekte ne yapılır? CarmenSağlık'ta oku ›</a>` : ''; };
  function evWin(e, onPin) {
    if (!e) return;
    const c = catOfEv(e), d = evTell(e), inf = evbInfo(e), tg = [...new Set(e.tags || [])];
    const pinB = () => (MO().pins || []).includes(e.id) ? '⭐ Favoride' : '☆ Favorile';
    const sh = sheet(`${EVW_CSS}<div class="evw"><div class="evw-h"><span class="evw-ic">${esc(e.emojis || c.icon || '📜')}</span><div><b>${esc(e.title)}</b><small>${esc(c.icon || '')} ${esc(c.label || '')}${esc(subTxt(e))}</small></div><button type="button" class="btn ghost sm" data-wx>✕</button></div>
      ${d ? `<p class="about">${esc(d)}</p>` : ''}
      ${limbFigOf(e.title)}
      ${tg.length ? `<div class="evw-tg">${tg.map(t => `<span>#${esc(t)}</span>`).join('')}</div>` : ''}
      <div class="evw-tip">💡 ${esc(evnTip(e, c))}</div>
      ${hsEvLink(e)}
      <b>🎯 Nasıl tetiklenir</b><ul>${evbTriggers(e).map(x => `<li>${x}</li>`).join('')}</ul>
      ${inf.length ? `<b>📌 Sohbete etkisi</b><ul>${inf.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
      <div class="evw-act"><button type="button" class="btn ghost sm" data-wp>${pinB()}</button><button type="button" class="btn sm" data-wx>Tamam</button></div></div>`, 'evw-sh');
    sh.el.onclick = ev => {
      if (ev.target.closest('[data-wx]') || ev.target.closest('[data-hl]')) return sh.close();
      const b = ev.target.closest('[data-wp]');
      if (b) { pinToggle(e.id); b.textContent = pinB(); if (onPin) onPin(e.id); }
    };
  }
  function evnRecPanel(cats, hs, onPin, fav) {
    const h = evnHoca(+sysHash(['oneri', 'evn']) % Math.max(1, hs.length), hs), first = h ? (h.name || '').split(' ')[0] : 'Hoca';
    const ans = ui.evnRec || (ui.evnRec = {});
    const sh = sheet(`<div class="evn-rec"><div class="evn-rh">${h ? avatar(h, 44) : '<span style="font-size:2rem">👩‍🏫</span>'}<div><small>${fav ? '⭐ Favorilerim' : '💡 Öneriler'}</small><b>${esc(first)}</b></div><button type="button" class="btn ghost sm" data-rx>✕</button></div><div class="evn-rb" id="evnRb"></div></div>`, 'evn-rec-sh');
    const body = sh.el.querySelector('#evnRb');
    let step = -1;
    const pins = () => MO().pins || (MO().pins = []);
    const pool = cats.flatMap(({ c, evs }) => evs.map(e => ({ e, c })));
    const row = ({ e, c }, p = pins()) => `<div class="evn-ri" data-rd="${esc(e.id)}" role="button"><span>${esc(e.emojis || c.icon || '📜')}</span><div><b>${esc(e.title)}</b><small>${esc(c.icon || '')} ${esc(c.label || '')} · ⓘ ayrıntı</small><p>${esc(evTell(e) || '')}</p></div>
          <button type="button" class="btn ${p.includes(e.id) ? '' : 'ghost '}sm" data-rf="${esc(e.id)}">${p.includes(e.id) ? '⭐ Favoride' : '☆ Favorile'}</button></div>`;
    const favHtml = () => {
      const r = pins().map(id => pool.find(x => x.e.id === id)).filter(Boolean);
      return `<div class="evn-bub"><b>👩‍🏫 ${esc(first)}:</b> ${esc(r.length ? `${r.length} favorin var 😏 Sohbette 📜 olay seçicinin en üstünde ⭐ Sabitlenenler'de duruyorlar.` : 'Henüz favorin yok 🙈 💡 Öneriler\'den ya da olay penceresinden ☆ ile ekleyebilirsin.')}</div>
        <div class="evn-rr">${r.map(x => row(x)).join('')}</div><div class="evn-act"><button type="button" class="btn sm" data-rx>Tamam</button></div>`;
    };
    const sync = id => sh.el.querySelectorAll(`[data-rf="${CSS.escape(id)}"]`).forEach(b => { const on = pins().includes(id); b.textContent = on ? '⭐ Favoride' : '☆ Favorile'; b.classList.toggle('ghost', !on); });
    const recs = () => {
      const sel = k => ans[k] || [], st = sel('st'), tg = [...sel('bd'), ...sel('ty'), ...sel('pl')].flatMap(x => x.split(' ')), pl = sel('pl').flatMap(x => x.split(' '));
      const les = meFemale();
      return pool.map(x => {
        const t = (x.e.tags || []).map(lowTag);
        if (!les && t.includes('lezbiyen')) return null;
        if (st.length && !st.includes(pkStageOf(x.c))) return null;
        if (pl.length && !t.some(y => pl.includes(y))) return null;
        const s = t.filter(y => tg.includes(y)).length;
        return tg.length && !s ? null : { ...x, s: s + Math.random() * .9 };
      }).filter(Boolean).sort((a, b) => b.s - a.s).slice(0, EVN_REC_N);
    };
    const qHtml = i => {
      const Q = EVN_RQ[i], a = ans[Q.k] || [];
      return `<div class="evn-bub"><b>👩‍🏫 ${esc(first)}:</b> ${esc(Q.q)}</div><small class="evn-rp">${i + 1} / ${EVN_RQ.length}</small>
        <div class="evn-ro">${Q.o.map(([v, ic, t]) => `<button type="button" class="chip${a.includes(v) ? ' on' : ''}" data-ro="${esc(v)}">${ic} ${esc(t)}</button>`).join('')}</div>
        <div class="evn-act"><button type="button" class="btn ghost sm" data-rb>← Geri</button><button type="button" class="btn ghost sm" data-rs>🤷 Fark etmez</button><button type="button" class="btn sm" data-rn>${i + 1 < EVN_RQ.length ? 'Devam →' : '💡 Önerileri göster'}</button></div>`;
    };
    const resHtml = () => {
      const r = recs(), p = pins();
      return `<div class="evn-bub"><b>👩‍🏫 ${esc(first)}:</b> ${esc(r.length ? `Seni çözdüm 😏 Sana ${r.length} olay seçtim. Beğendiklerini ⭐ ile favorine al, sohbette 📜 olay seçicinin en üstünde dursun.` : 'Hmm, bu kadar seçici olunca hiçbir şey kalmadı 🙈 Birkaç cevabı değiştir.')}</div>
        <div class="evn-rr">${r.map(x => row(x, p)).join('')}</div>
        <div class="evn-act"><button type="button" class="btn ghost sm" data-rr>🔁 Baştan</button><button type="button" class="btn ghost sm" data-rm>🎲 Başka öner</button><button type="button" class="btn sm" data-rx>Tamam</button></div>`;
    };
    const go = n => {
      body.classList.add('out');
      setTimeout(() => {
        step = n;
        body.innerHTML = fav ? favHtml() : n < 0 ? `<div class="evn-bub"><b>👩‍🏫 ${esc(first)}:</b> ${esc(pick(EVN_REC_HI))}</div><p class="about">⭐ Favorilerin: ${pins().length} olay</p><div class="evn-act"><button type="button" class="btn sm" data-rn>Başlayalım →</button></div>`
          : n < EVN_RQ.length ? qHtml(n) : resHtml();
        body.scrollTop = 0;
        body.classList.remove('out');
      }, 220);
    };
    sh.el.onclick = ev => {
      const b = ev.target.closest('button');
      if (!b) {
        const r = ev.target.closest('[data-rd]'), x = r && pool.find(y => y.e.id === r.dataset.rd);
        if (x) evWin(x.e, id => { sync(id); if (onPin) onPin(); });
        return;
      }
      if (b.hasAttribute('data-rx')) return sh.close();
      if (b.dataset.ro != null) { const Q = EVN_RQ[step], a = ans[Q.k] || (ans[Q.k] = []), v = b.dataset.ro, i = a.indexOf(v); i < 0 ? a.push(v) : a.splice(i, 1); b.classList.toggle('on', i < 0); return; }
      if (b.hasAttribute('data-rs')) { ans[EVN_RQ[step].k] = []; return go(step + 1); }
      if (b.hasAttribute('data-rn')) return go(step + 1);
      if (b.hasAttribute('data-rb')) return go(step - 1);
      if (b.hasAttribute('data-rr')) { Object.keys(ans).forEach(k => delete ans[k]); return go(0); }
      if (b.hasAttribute('data-rm')) return go(EVN_RQ.length);
      if (b.dataset.rf) {
        pinToggle(b.dataset.rf);
        sync(b.dataset.rf);
        if (onPin) onPin();
      }
    };
    go(-1);
  }
  /* 🎬 sahne dersleri: ders kartı (evnScene), kategori sayfasında o kategorinin olaylarını içeren sahneler, #/events/sahneler bütün sahneler.
   * ▶ dene → hocayla sohbet + açılış olayı ⚡ kısayolda · 🧪 → #/sahne deneyi o sahneyle */
  const evnScOf = evs => { const ts = new Set(evs.map(e => lowTag(e.title))); return scenesOk().filter(s => [s.open, ...s.steps, s.fin].some(t => t && ts.has(lowTag(t)))); };
  // 👣 açılış → adımlar → bitiş sıralı kartlar; dokununca evWin (sohbetteki ⓘ penceresi)
  const evnStpCards = s => {
    const seq = s.mode === 'seq', all = [[s.open, '🎬 Açılış'], ...s.steps.map((t, i) => [t, seq ? `👣 Adım ${i + 1}` : '🔓 Adım']), ...(s.fin ? [[s.fin, '🏁 Bitiş · adımlar dolunca açılır']] : [])];
    return `<div class="evn-stp">${all.map(([t, r], i) => { const e = evFind(t); return `${i ? `<div class="ar">${seq || i === 1 || (s.fin && i === all.length - 1) ? '↓' : '·'}</div>` : ''}<button type="button"${e ? ` data-evw="${esc(e.id)}"` : ' disabled'}><i>${i + 1}</i><span class="ic">${esc((e && e.emojis) || '📜')}</span><div><b>${esc(t)}</b><small>${r}</small></div></button>`; }).join('')}</div>`;
  };
  const evnScene = (s, k, first) => {
    const need = s.need || s.steps.length, tip = s.mode === 'seq' ? 'sıralı sahne: adımları sırayla yap, karıştırırsan ödül yarıya iner.' : `${need} adım yeter, sırası serbest.`;
    return `<article class="evn-ls" data-evsc="${esc(s.id)}"><h3>${s.icon} ${esc(s.name)} <small>· Ders ${k + 1}</small></h3>
      <p class="about">${esc(s.desc || '')}</p>
      ${first ? `<div class="evn-bub"><b>👩‍🏫 ${esc(first)}:</b> ${esc(evnFill(EVN_TIP[+sysHash([s.id, 'evs']) % EVN_TIP.length], { t: tip + (s.tag ? ` Sadece 📍 ${s.tag} mekânında; başka yere geçersen bozulur.` : ' Her yerde oynanır.') }))}</div>` : ''}
      <b>🎯 Nasıl başlar</b><ul><li>🎬 Açılış olayını yaz: <b>${esc(s.open)}</b> (📜 Olay yaz ya da ⚡ Kısayollar).</li><li>🙋 Bot açıkken anlamadığı bir mesajda o da teklif edebilir: "${esc(actDemo(s, 'ask', 0))}" · evet dersen başlar.</li></ul>
      <b>👣 Adımlar</b> <small>(${s.mode === 'seq' ? 'sırayla' : `${need} / ${s.steps.length} yeter, sıra serbest`} · karta dokun: açıklama)</small>${evnStpCards(s)}
      ${s.fin ? '' : '<ul><li>Bitiş yok: son adımda tamamlanır.</li></ul>'}
      <b>🎉 Ödül</b><ul><li>${esc(memFx(s))}${s.fail ? ` · 💔 bozulursa ${esc(memFx({ fx: s.fail }))}` : ''}</li></ul>
      <b>💬 Onun cümleleri</b><ul><li>▶️ "${esc(actDemo(s, 'open', 0))}"</li><li>🎉 "${esc(actDemo(s, 'end', 0))}"</li></ul>
      <b>📰 Durum kartları</b> <small>(sohbette kesinti gibi düşen notlar · ${esc((((Stories.SCENE_CATS || []).find(c => c.id === scCatId(s)) || {}).icon || '') + ' ' + (((Stories.SCENE_CATS || []).find(c => c.id === scCatId(s)) || {}).name || ''))})</small>
      <ul>${[['open', '▶️ Açılınca'], ['step', '👣 Adımlarda (bazen)'], ...(s.fin ? [['ready', '🏁 Bitişe hazır']] : []), ['end', '🎉 Tamamlanınca'], ['fail', '💔 Bozulunca'], ['early', '⏩ Erken bitince']].map(([k, t]) => { const L = scNotePool(s, k); return L.length ? `<li><b>${t}</b>: ${esc(stQuote(L[+sysHash([s.id, k, 'stn']) % L.length]))}</li>` : ''; }).join('')}</ul>
      <div class="evn-act">${first ? `<button type="button" class="btn sm" data-evsctry>▶ ${esc(first)} ile dene</button>` : ''}<button type="button" class="btn ghost sm" data-evsclab>🧪 Deneyde oyna</button></div></article>`;
  };
  const evnScBind = h => view.querySelectorAll('[data-evsc]').forEach(el => el.onclick = ev => {
    const s = (Stories.SCENES || []).find(x => x.id === el.dataset.evsc);
    if (!s) return;
    const w = ev.target.closest('[data-evw]');
    if (w) return evWin(allEvents().find(x => x.id === w.dataset.evw));
    if (ev.target.closest('[data-evsclab]')) { ui.scLab = { id: s.id, seq: [] }; location.hash = '#/sahne'; return; }
    if (ev.target.closest('[data-evsctry]') && h) {
      const t = cmChat(h, 'CarmenEvents', `Bugünkü pratik: 🎬 ${s.name}. ${actDemo(s, 'ask', +sysHash([s.id, 'evp']) % 2)}`, true);
      seansGo(s.id); quickPin(evFind(s.open), t); save();
    }
  });
  // 🎬 sahne kartı (olay kategorileri gibi) → #/events/sahne-<id> ders sayfası
  const evnScCard = s => `<a class="evn-cat ch-sc" href="#/events/sahne-${esc(s.id)}"><span>${s.icon}</span><div><b>${esc(s.name)}</b><small>${s.mode === 'seq' ? '👣 sıralı' : `🔓 ${s.need || s.steps.length} / ${s.steps.length} adım`}${s.fin ? ' · 🏁' : ''}</small><small>🎬 ${esc(s.open)}</small><small>📰 ${esc((L => L.length ? stQuote(L[+sysHash([s.id, 'open', 'stn']) % L.length]) : '')(scNotePool(s, 'open')))}</small></div></a>`;
  const evnScHoca = hs => evnHoca(+sysHash(['sahne', 'evn']) % Math.max(1, hs.length), hs);
  // 🎬 tek sahnenin ders sayfası: hoca, ders kartı, önceki / sonraki sahne
  function renderEventsScene(id, hs) {
    const SC = scenesOk(), i = SC.findIndex(s => s.id === id);
    if (i < 0) return renderEventsScenes(hs);
    const s = SC[i], h = evnScHoca(hs), first = h ? (h.name || '').split(' ')[0] : '', prev = SC[(i - 1 + SC.length) % SC.length], next = SC[(i + 1) % SC.length];
    view.innerHTML = EVN_CSS + wsPage('events', 'Carmen<i>Events</i>', 'carmenevents.com/sahne/' + s.id, '#/events/sahneler', `
      <section class="ws-sec jb-hr">${h ? avatar(h, 72) : '<span style="font-size:3rem">👩‍🏫</span>'}<div><small>👩‍🏫 🎬 Sahneler hocası</small><b>${esc(h ? h.name : 'Hoca')}</b>${h ? `<small>${esc(persOf(h).slice(0, 3).join(', '))}</small>` : ''}</div></section>
      ${evnScene(s, i, first)}
      <div class="evn-nav"><a class="btn ghost sm" href="#/events/sahne-${esc(prev.id)}">← ${prev.icon} ${esc(prev.name)}</a><a class="btn ghost sm" href="#/events/sahne-${esc(next.id)}">${next.icon} ${esc(next.name)} →</a></div>`);
    evnScBind(h);
  }
  function renderEventsScenes(hs) {
    const SC = Stories.SCENES || [], h = evnScHoca(hs);
    const groups = Stories.sceneGroups ? Stories.sceneGroups() : [{ c: { icon: '🎬', name: 'Sahneler' }, ss: SC }];
    view.innerHTML = EVN_CSS + wsPage('events', 'Carmen<i>Events</i>', 'carmenevents.com/sahneler', '#/events', `
      <section class="ws-sec jb-hr">${h ? avatar(h, 72) : '<span style="font-size:3rem">👩‍🏫</span>'}<div><small>👩‍🏫 🎬 Sahneler hocası</small><b>${esc(h ? h.name : 'Hoca')}</b>${h ? `<small>${esc(persOf(h).slice(0, 3).join(', '))}</small>` : ''}</div></section>
      <div class="evn-bub">${esc(evnFill('Bugün olayları değil, sahneleri işliyoruz 🎬 {n} sahne var: bir açılış, birkaç adım ve bir bitiş. Sonunda ödül var 😏', { n: SC.length }))}</div>
      ${h ? '<div class="evn-act"><button type="button" class="btn sm" id="evnAsk">💬 Hocaya sor</button></div>' : ''}
      <article class="evn-ls"><h3>📖 Sahne nedir</h3><ul><li>Bir <b>açılış olayı</b> yazınca sahne başlar; ⚡ Kısayollar'ın üstünde şerit çıkar, adımlar orada sıralanır.</li>
        <li>🔓 <b>Serbest</b> sahnede yazan sayıda adım yeter; 👣 <b>sıralı</b> sahnede hepsi sırayla, karışırsa ödül yarım.</li>
        <li>Adımlar dolunca 🏁 bitiş açılır; bitişi yazınca 🎉 ödül gelir. Bitişi erken yazarsan ödül yok.</li>
        <li>💔 Başka mekâna geçmek, başka mekânın olayı ya da sahneye dönmeden 4 olay yazmak sahneyi bozar.</li>
        <li>💬 Sahne başlarken, adımlarda, bitişte ve bozulunca onun sahneye özel cümleleri gelir; 🙋 bot açıkken sahneyi kendisi de teklif eder.</li></ul></article>
      ${groups.map(({ c, ss }) => `<div class="sec-title">${c.icon} ${esc(c.name)} · ${ss.length} ders</div><div class="evn-grid">${ss.map(evnScCard).join('')}</div>`).join('')}`);
    if (h) $('#evnAsk').onclick = () => cmChat(h, 'CarmenEvents', 'Sahnelerde takıldığın yer mi var? 🎬 Hangisini oynamak istersin?', true);
  }
  /* 💞 seans dersleri (v1217): #/events/seanslar "Seans nedir" + bölümlere göre kartlar · #/events/seans-<tür> perde perde sıra, bitiş, ödül,
   * 👣 adım adım tahmin (snWalk), ▶ Sohbette başlat (hoca sohbeti + seansGo + açılış ⚡'e sabit) */
  const evnSnCard = s => `<a class="evn-cat ch-sn" href="#/events/seans-${esc(s.id.slice(3))}"><span>${s.icon}</span><div><b>${esc(s.name)}</b><small>👣 ${s.steps.length} adım · 🔓 ${s.need} yeter${s.fin ? ' · 🏁' : ''}</small><small>💞 ${esc(s.open)}</small></div></a>`;
  // 🎭 perdeler: sıradaki ardışık olaylar aşamalarına göre (PK_STAGES) gruplanır
  const snActs = s => [s.open, ...s.steps].map(evByT).filter(Boolean).reduce((L, e) => { const k = pkStageOf(catOfEv(e)) || '', z = L[L.length - 1]; if (z && z.k === k) z.evs.push(e); else L.push({ k, evs: [e] }); return L; }, []);
  const evnSnHead = h => `<section class="ws-sec jb-hr">${h ? avatar(h, 72) : '<span style="font-size:3rem">👩‍🏫</span>'}<div><small>👩‍🏫 💞 Seanslar hocası</small><b>${esc(h ? h.name : 'Hoca')}</b>${h ? `<small>${esc(persOf(h).slice(0, 3).join(', '))}</small>` : ''}</div></section>`;
  function renderEventsSeanslar(hs) {
    const SN = seansAll(), h = evnScHoca(hs);
    view.innerHTML = EVN_CSS + wsPage('events', 'Carmen<i>Events</i>', 'carmenevents.com/seanslar', '#/events', `${evnSnHead(h)}
      <div class="evn-bub">${esc(evnFill('Sahne kısa bir hikâyeydi; seans bütün bir gece 💞 {n} seans var: evde, dışarıda, rollü, üçlü… Baştan sona birlikte kuruyoruz 😏', { n: SN.length }))}</div>
      <article class="evn-ls"><h3>💞 Seans nedir</h3><ul>
        <li>Seans sahnenin uzunudur: bir açılış olayı, ısınmadan kapanışa 8–20 adım ve çoğunda bir 🏁 bitiş. Sahne bir anı anlatır, seans bütün geceyi.</li>
        <li>Seans Kitabı'ndaki her tür ve örnek burada oynanır: 🌹 romantik, ⚡ sert, 👅 oral gibi temel türler; 🏠 evde, 🗺️ dışarıda, 🎭 rollü, 🔗 oyun ve kontrol, 💫 üçlü ve özel seanslar.</li>
        <li>Kendiliğinden açılmaz. Sohbette 📜 Olay → 🎬 Sahneler sekmesinde 💞 Seanslar'dan seç ya da seansın ders sayfasında ▶ ile başlat. Açılış olayı yazılınca seans başlar, ⚡ şeridinde 💞 sayacı çıkar.</li>
        <li>Sıra serbest, adımların %70'i yeter; ama kitaptaki sıra en akıcısıdır. Ders sayfasında sıra perde perde anlatılır: ısınma, ön sevişme, pozisyonlar, kapanış.</li>
        <li>Adımlar dolunca 🏁 bitiş açılır; bitişi erken yazarsan ödül yok. Bitişi olmayan seans son adımla tamamlanır.</li>
        <li>💔 Mekân değişirse, başka mekânın olayını yazarsan ya da 6 olay boyunca seansa dönmezsen seans bozulur. Başka bir sahnenin açılışı seansı yarıda bırakır.</li>
        <li>🎉 Ödül sahneden büyüktür ve türe göre değişir: evde 🫂 Samimiyet, dışarıda 💗 Uyarılma, rollü ve kontrol seanslarında 🤝 Güven öne çıkar.</li></ul><div class="evn-act"><a class="btn ghost sm" href="#/kitap/seans">💞 Seans Kitabı</a></div></article>
      ${SN_GROUPS.map(([g, ic, n]) => { const xs = SN.filter(s => s.g === g); return xs.length ? `<div class="sec-title">${ic} ${esc(n)} <small>· ${xs.length} seans</small></div><div class="evn-grid">${xs.map(evnSnCard).join('')}</div>` : ''; }).join('')}`);
  }
  function renderEventsSeans(id, hs) {
    const SN = seansAll(), i = SN.findIndex(s => s.id === 'sn-' + id);
    if (i < 0) return renderEventsSeanslar(hs);
    const s = SN[i], t = s.t, h = evnScHoca(hs), prev = SN[(i - 1 + SN.length) % SN.length], next = SN[(i + 1) % SN.length];
    const chip = e => `<button type="button" class="lab-chip" data-evw="${esc(e.id)}">${esc(e.emojis || catOfEv(e).icon || '')} ${esc(e.title)}</button>`;
    const fe = s.fin && evByT(s.fin), gn = SN_GROUPS.find(g => g[0] === s.g) || SN_GROUPS[0];
    view.innerHTML = EVN_CSS + wsPage('events', 'Carmen<i>Events</i>', 'carmenevents.com/seans/' + id, '#/events/seanslar', `${evnSnHead(h)}
      <article class="evn-ls"><h3>${s.icon} ${esc(s.name)}</h3><p><small><span>${gn[1]} ${esc(gn[2])}</span> <span>· 👣 ${s.steps.length} adım · 🔓 ${s.need} yeter</span>${s.fin ? ' <span>· 🏁 bitişli</span>' : ''}</small></p>
        <p>${esc(s.desc)}</p>
        <b>🎭 Perde perde</b><ol>${snActs(s).map(a => { const st = PK_STAGES.find(p => p[0] === a.k); return `<li><b>${st ? `${st[1]} ${esc(st[2])}` : '✨ Ara'}</b><div class="lab-chips">${a.evs.map(chip).join('')}</div></li>`; }).join('')}</ol>
        ${fe ? `<b>🏁 Bitiş</b><div class="lab-chips">${chip(fe)}</div>${(t.fin || []).length > 1 ? `<p><small>💦 Kitapta uyan diğer bitişler: ${t.fin.slice(1).map(esc).join(', ')}</small></p>` : ''}` : '<p><small>🏁 Bitişi yok: son adımla tamamlanır; boşalma pozisyona uyan bitişle kendiliğinden gelir.</small></p>'}
        <b>🎉 Ödül</b><ul><li>${esc(memFx(s))} · 💔 bozulursa ${esc(memFx({ fx: s.fail }))}</li></ul>
        ${t.tip ? `<p>💡 ${esc(t.tip)}</p>` : ''}
        <b>👣 Adım adım</b> <small>(🥴 Zevk ve 💗 Uyarılma tahmini)</small>${snWalk(t.id)}
        <div class="evn-act">${h ? '<button type="button" class="btn sm" data-evsntry>▶ Sohbette başlat</button>' : ''}<a class="btn ghost sm" href="#/kitap/seans">💞 Seans Kitabı</a></div></article>
      <div class="evn-nav"><a class="btn ghost sm" href="#/events/seans-${esc(prev.id.slice(3))}">← ${prev.icon} ${esc(prev.name)}</a><a class="btn ghost sm" href="#/events/seans-${esc(next.id.slice(3))}">${next.icon} ${esc(next.name)} →</a></div>`);
    view.querySelectorAll('[data-evw]').forEach(b => b.onclick = () => evWin(allEvents().find(x => x.id === b.dataset.evw)));
    const tr = view.querySelector('[data-evsntry]');
    if (tr) tr.onclick = () => { const th0 = cmChat(h, 'CarmenEvents', `Bu gece 💞 ${s.name}: ${s.open} ile başlıyoruz, sonra adım adım 😏`, true); seansGo(s.id); quickPin(evByT(s.open), th0); save(); };
  }
  /* 📖 bölüm dersleri: #/events/bolumler kademelere göre kartlar, #/events/bolum-<id> ders sayfası (kapı, sahne zinciri, ödül, cümleler, karakterlerin durumu) */
  const epCap = l => l.charAt(0).toLocaleUpperCase('tr') + l.slice(1);
  const epPerm = x => { const evs = epEvs(x), out = []; if (evs.some(e => (e.tags || []).some(y => lowTr(y) === 'bull'))) out.push('💍 Evli ya da Hotwife'); if (evs.some(isPregEv)) out.push('🤰 hamile olmalı'); return out; };
  const epGate = x => [...epNeed(x).map(([l, v]) => `${epCap(l)} ${v}+`), ...(x.after || []).map(id => { const y = (Stories.EPISODES || []).find(z => z.id === id); return `📖 ${y ? y.name : id} bitmeli`; }), ...epPerm(x)].join(' · ');
  const epState = (c, x) => (c.eps || []).includes(x.id) ? '✅' : c.ep && c.ep.id === x.id ? '▶' : epOk(c, x) ? '🔓' : '🔒';
  const evnEpCard = x => {
    const cs = chars(), n = k => cs.filter(c => epState(c, x) === k).length, t = epTier(x);
    return `<a class="evn-cat" href="#/events/bolum-${esc(x.id)}"><span>${x.icon}</span><div><b>${esc(x.name)}</b><small>${x.scenes.map(id => { const s = (Stories.SCENES || []).find(y => y.id === id); return s ? s.icon : '🎬'; }).join(' → ')} · ${t.icon} ${esc(t.name)}</small><small>🔐 ${esc(epGate(x))}</small><small>✅ ${n('✅')} · ▶ ${n('▶')} · 🔓 ${n('🔓')}</small></div></a>`;
  };
  const evnEpHoca = hs => evnHoca(+sysHash(['bolum', 'evn']) % Math.max(1, hs.length), hs);
  const evnEpHead = (h, url, back) => [url, back, `<section class="ws-sec jb-hr">${h ? avatar(h, 72) : '<span style="font-size:3rem">👩‍🏫</span>'}<div><small>👩‍🏫 📖 Bölümler hocası</small><b>${esc(h ? h.name : 'Hoca')}</b>${h ? `<small>${esc(persOf(h).slice(0, 3).join(', '))}</small>` : ''}</div></section>`];
  function renderEventsEpisodes(hs) {
    const EP = epAll(), h = evnEpHoca(hs), [url, back, head] = evnEpHead(h, 'carmenevents.com/bolumler', '#/events');
    view.innerHTML = EVN_CSS + wsPage('events', 'Carmen<i>Events</i>', url, back, `${head}
      <div class="evn-bub">${esc(evnFill('Sahneler tek bir an, bölümler bir hikâye 📖 {n} bölüm var: her biri birkaç sahnenin sırayla birleşimi. İlişkin büyüdükçe yenileri açılıyor ve o sana kendisi teklif ediyor 💞', { n: EP.length }))}</div>
      ${h ? '<div class="evn-act"><button type="button" class="btn sm" id="evnAsk">💬 Hocaya sor</button></div>' : ''}
      <article class="evn-ls"><h3>📖 Bölüm nedir</h3><ul><li>Bir bölüm birkaç <b>🎬 sahnenin</b> sırayla birleşimidir; sahneleri her zamanki gibi oynarsın, bölüm onları sayar.</li>
        <li>🔐 Her bölümün bir <b>kapısı</b> var: kademesinin ilişki şartı (Samimiyet, Güven, Aşk, Şehvet) ve bazen önce bitmesi gereken bir bölüm. Değerler o karakterin kendi değerleridir.</li>
        <li>🔐 <b>İzinler</b> de kapıya dahil: sahnelerdeki bir olaya izin vermeyen karaktere bölüm açılmaz; Bull bölümleri Evli ya da Hotwife, hamilelik bölümleri hamile karakter ister.</li>
        <li>💞 Kapı açılınca o, bölümü sana <b>bir kez kendisi teklif eder</b>; evet dersen ilk sahne başlar. İlk sahneyi kendin oynasan da bölüm başlar.</li>
        <li>▶ Bölüm sürerken sıradaki sahne ⚡ Kısayollar'da 📖 çipiyle en önde durur; o da arada "kaldığımız yerden" diye hatırlatır. Bölüm günlere yayılabilir, bozulmaz.</li>
        <li>🎉 Son sahne bitince bölüm ödülü gelir. Sahne bozulursa sadece o sahne tekrar oynanır.</li>
        <li>Kartlarda: ✅ bitiren · ▶ süren · 🔓 kapısı açık karakter sayısı.</li></ul></article>
      ${(Stories.EP_TIERS || []).map(t => { const xs = EP.filter(x => x.tier === t.n); return xs.length ? `<div class="sec-title">${t.icon} ${t.n}. Kademe: ${esc(t.name)} · ${xs.length} bölüm</div><div class="evn-grid">${xs.map(evnEpCard).join('')}</div>` : ''; }).join('')}`);
    if (h) $('#evnAsk').onclick = () => cmChat(h, 'CarmenEvents', 'Bölümlerden hangisi aklında? 📖 Önce kapısını açmamız lazım 😏', true);
  }
  function renderEventsEpisode(id, hs) {
    const EP = epAll(), i = EP.findIndex(x => x.id === id);
    if (i < 0) return renderEventsEpisodes(hs);
    const x = EP[i], t = epTier(x), h = evnEpHoca(hs), first = h ? (h.name || '').split(' ')[0] : '', prev = EP[(i - 1 + EP.length) % EP.length], next = EP[(i + 1) % EP.length];
    const ss = x.scenes.map(id => (Stories.SCENES || []).find(s => s.id === id)).filter(Boolean), cs = chars();
    const [url, back, head] = evnEpHead(h, 'carmenevents.com/bolum/' + x.id, '#/events/bolumler');
    const row = c => { const k = epState(c, x), at = k === '▶' ? ` ${c.ep.i}/${x.scenes.length}` : ''; return `<li>${k}${at} <b>${esc(c.name)}</b> <small>${epNeed(x).map(([l, v]) => `${epCap(l)} ${Math.round(epPv(c, l))}/${v}`).join(' · ')}</small>${k === '🔒' && epBlock(c, x) ? ` <small>· 🔐 ${esc(epBlock(c, x))}</small>` : ''}</li>`; };
    view.innerHTML = EVN_CSS + wsPage('events', 'Carmen<i>Events</i>', url, back, `${head}
      <article class="evn-ls"><h3>${x.icon} ${esc(x.name)} <small>· ${t.icon} ${t.n}. Kademe: ${esc(t.name)}</small></h3>
        <p class="about">${esc(x.desc || '')}</p>
        ${first ? `<div class="evn-bub"><b>👩‍🏫 ${esc(first)}:</b> ${esc(evnFill('{n} sahne, sırayla. Acele etme; her sahne kendi gününde de olabilir 😉', { n: ss.length }))}</div>` : ''}
        <b>🔐 Kapı şartı</b><ul><li>${esc(epGate(x))}</li></ul>
        <b>🎬 Sahneler</b> <small>(sırayla · karta dokun: sahne dersi)</small><div class="evn-grid">${ss.map((s, k) => evnScCard(s).replace('<b>', `<b>${k + 1}. `)).join('')}</div>
        <b>🎉 Ödül</b><ul><li>${esc(memFx({ fx: x.fx }))}</li></ul>
        <b>💬 Onun cümleleri</b><ul><li>💞 <b>Teklifi:</b> <i>"${esc((x.ask || [])[0] || '')}"</i></li><li>▶ <b>Devam:</b> <i>"${esc((x.next || [])[0] || '')}"</i></li><li>🎉 <i>"${esc(x.end || '')}"</i></li></ul>
        <b>👥 Karakterlerin</b><ul>${cs.map(row).join('') || '<li>Henüz karakter yok</li>'}</ul>
        ${first ? `<div class="evn-act"><button type="button" class="btn sm" id="evnEpTry">▶ ${esc(first)} ile dene</button></div>` : ''}</article>
      <div class="evn-nav"><a class="btn ghost sm" href="#/events/bolum-${esc(prev.id)}">← ${prev.icon} ${esc(prev.name)}</a><a class="btn ghost sm" href="#/events/bolum-${esc(next.id)}">${next.icon} ${esc(next.name)} →</a></div>`);
    const b = $('#evnEpTry');
    if (b) b.onclick = () => { const tt = cmChat(h, 'CarmenEvents', `Bugünkü pratik: 📖 ${x.name}. ${(x.ask || [''])[0]}`, true); quickPin(evFind(ss[0].open), tt); save(); };
  }
  /* 🏺 Tarih dersi: #/events/tarih kültür kültür kaynak + dönem + olaylar (system.js mvcu*, e.note); 📜 kaynak / ✨ esinli */
  const TARIH = [
    ['🏛️', 'Roma ve Yunan', 'MÖ 411 – MS 79', 'Aristophanes Lysistrata\'yı MÖ 411\'de sahneledi; kadınların yeminindeki "rendenin üstündeki dişi aslan" bugün hâlâ tartışılıyor. Ovidius Aşk Sanatı\'nı (Ars Amatoria) MS 1. yüzyılın başında yazdı; üçüncü kitapta kadınlara vücutlarına göre poz önerir. Pompeii\'nin erotik freskleri MS 79\'da Vezüv\'ün külü altında kaldı.', ['mvcu01hector', 'mvcu02ovid', 'mvcu03lioness', 'mvcu34pompeii', 'mvcu35laurel']],
    ['🏯', 'Edo Japonya', '1603–1868', 'Edo döneminde shunga ahşap baskıları çok yaygındı; sevgililer neredeyse hiç tam soyunmuş çizilmez. "Kırk sekiz pozisyon" (shijūhatte) adını sumonun kırk sekiz tekniğinden alır; çay değirmeni (chausu) ve çam iğnesi (matsuba-kuzushi) bu listededir.', ['mvcu04chausu', 'mvcu05matsuba', 'mvcu06shunga', 'mvcu33kimono']],
    ['🪷', 'Hindistan ve Tibet', 'MS 2.–4. yüzyıl', 'Vatsyayana\'nın Kama Sutra\'sı pozisyonları adlarıyla tarif eder: bambu yarma (venudaritaka), İndrani\'nin pozu (indranika) ve kadının içeriden sıktığı kısrak (vadavaka). Yab-yum ise Kama Sutra\'dan değil, Tibet Budist sanatındaki kucakta birleşme tasvirinden gelir.', ['mvcu07bamboo', 'mvcu08indrani', 'mvcu09yabyum', 'mvcu30vadavaka']],
    ['🐉', 'Çin', 'Han dönemi kökenli', 'Su Nü Jing\'de (Sade Kız\'ın Kitabı) Sade Kız, Sarı İmparator\'a dokuz pozu öğretir: ejder, kaplan, ağustosböceği ve diğerleri. Taocu metinler "dokuz sığ, bir derin" ritmini ve boşalmadan özü korumayı da anlatır. Bu metinlerin çoğu bugüne Japonya\'da 984\'te derlenen Ishinpō sayesinde ulaştı.', ['mvcu10ninedeep', 'mvcu11dragon', 'mvcu12tiger', 'mvcu13cicada', 'mvcu31jade', 'mvcu32dambreaks']],
    ['🌷', 'Arap ve Osmanlı', '15. yüzyıl', 'Şeyh Nefzâvî Kokulu Bahçe\'yi 15. yüzyılda Tunus\'ta yazdı; Avrupa onu 1886\'da Richard Burton\'ın çevirisiyle tanıdı. Kazık çakma ve yerinde dövme onun adlandırdığı pozlardır. Osmanlı\'da elden ele dolaşan bâhnâmelerin bazı nüshaları minyatürlüdür, ama oyundaki ders sayfaları kurgu.', ['mvcu14peg', 'mvcu15pounding', 'mvcu17bahname', 'mvcu37rosewater']],
    ['🏺', 'Mısır', 'yaklaşık MÖ 1150', 'Torino Erotik Papirüsü Ramses dönemine ait, bilinen en eski erotik çizimlerden biri; sahnelerinden birinde kadın bir arabaya yaslanır. Sistrum aşk tanrıçası Hathor\'un çalgısı, sürme de günlük makyajdı; ama oyundaki sistrum ritüeli ve sürme bitişi kurgu.', ['mvcu16chariot', 'mvcu18sistrum', 'mvcu36kohl']]
  ];
  function renderEventsHistory() {
    const evOf = id => allEvents().find(e => e.id === id), all = TARIH.flatMap(t => t[4]).map(evOf).filter(Boolean);
    const src = all.filter(e => (e.tags || []).includes('kaynak')).length;
    const card = e => { const c = catOfEv(e); return `<a class="evn-cat" href="#/events/${encodeURIComponent(c.id)}" data-evno="${esc(e.id)}"><span>${esc(e.emojis || '📜')}</span><div><b>${esc(e.title)}</b><small>${esc(e.note || '')}</small><small>${esc(c.icon || '')} ${esc(c.label || '')}</small></div></a>`; };
    view.innerHTML = EVN_CSS + wsPage('events', 'Carmen<i>Events</i>', 'carmenevents.com/tarih', '#/events', `
      <div class="evn-hero"><h1>🏺 Tarih dersi</h1><p>${all.length} olay · ${src} 📜 kaynakta var · ${all.length - src} ✨ esinli. Her olayın adı ve tarifi nereden geliyor, hangisi gerçekten bir kitapta ya da eserde geçiyor, hangisi o kültürden esinlenip uydurulmuş.</p></div>
      <article class="evn-ls"><h3>📜 Kaynak mı, ✨ esinli mi?</h3><ul><li>📜 <b>Kaynakta var:</b> adı ve tarifi tarihi bir metinde ya da eserde geçer. Anlatım bizim, poz onların.</li>
        <li>✨ <b>Esinli:</b> o kültürün bir eşyasından ya da geleneğinden ilham alır ama bu haliyle hiçbir kaynakta yoktur.</li>
        <li>Tarihi kişiler yok; sadece gelenekler ve metinler. Kültürel bitişler ancak aynı kültürün pozisyonundan sonra gelir.</li></ul></article>
      ${TARIH.map(([ic, name, when, txt, ids]) => `<div class="sec-title">${ic} ${esc(name)} · <small>${esc(when)}</small></div><p class="about">${esc(txt)}</p><div class="evn-grid">${ids.map(evOf).filter(Boolean).map(card).join('')}</div>`).join('')}
      <div class="sec-title">🎬 Kültür sahneleri</div><div class="evn-grid">${scenesOk().filter(s => s.id.startsWith('ku')).map(evnScCard).join('')}</div>`);
    view.querySelectorAll('[data-evno]').forEach(a => a.onclick = () => { ui.evnOpen = a.dataset.evno; });
    evnScBind(null);
  }
  function renderEvents(id) {
    const cats = evnCats(), hs = evnHocas();
    if (id === 'tarih') return renderEventsHistory();
    if (id === 'sahneler') return renderEventsScenes(hs);
    if (id === 'seanslar') return renderEventsSeanslar(hs);
    if (id && id.startsWith('seans-')) return renderEventsSeans(id.slice(6), hs);
    if (id === 'bolumler') return renderEventsEpisodes(hs);
    if (id === 'hikaye') return renderEventsStory();
    if (id && id.startsWith('hk-')) return renderEventsStoryScene(id.slice(3));
    if (id && id.startsWith('bolum-')) return renderEventsEpisode(id.slice(6), hs);
    if (id && id.startsWith('sahne-')) return renderEventsScene(id.slice(6), hs);
    if (id) {
      const i = cats.findIndex(x => x.c.id === decodeURIComponent(id));
      if (i >= 0) return renderEventsCat(cats, i, hs);
    }
    const n = cats.reduce((a, x) => a + x.evs.length, 0);
    const cnt = h => cats.filter((x, i) => evnHoca(i, hs) === h).length;
    view.innerHTML = EVN_CSS + wsPage('events', 'Carmen<i>Events</i>', 'carmenevents.com', '#/booble', `
      <div class="evn-hero"><h1>Olaylar okulu 🎓</h1><p>${n} olay · ${cats.length} kategori · ${hs.length} hoca. Bir kategori seç, hocası her olayı tek tek anlatsın: ne olduğu, nasıl tetiklendiği, sonunda ne olduğu.</p>
        <input id="evnQ" class="evn-q" type="search" placeholder="🔍 Olay ya da kategori ara… (ör. Doggy, School)" autocomplete="off" value="${esc(ui.evnQ || '')}"></div>
      <div class="evn-grid evn-top" id="evnTop"></div>
      ${(() => { const nw = cats.flatMap(({ c, evs }) => evs.filter(isNewEv).map(e => ({ e, c }))); return nw.length ? `<section class="ws-sec" id="evnNew"><h3>🆕 Yeni eklenenler <small>· ${nw.length} olay · henüz denemediklerin</small></h3><div class="evn-grid">${nw.slice(0, 24).map(({ e, c }) => `<a class="evn-cat" href="#/events/${encodeURIComponent(c.id)}" data-evno="${esc(e.id)}"><span>${esc(e.emojis || c.icon || '📜')}</span><div><b>${esc(e.title)}</b><small>${esc(c.icon || '')} ${esc(c.label || '')}${esc(subTxt(e))}</small></div></a>`).join('')}</div></section>` : ''; })()}
      <section class="ws-sec"><div class="evn-vh"><h3>🪧 Ders ilanları</h3><button type="button" class="btn ghost sm" id="evnVtR">🎲 Karıştır</button></div><div class="evn-vt" id="evnVt"></div></section>
      ${hs.length ? `<section class="ws-sec"><h3>👩‍🏫 Hocalarımız</h3><div class="evn-h">${hs.map(h => { const k = cats.findIndex((x, i) => evnHoca(i, hs) === h); return `<a href="#/events/${encodeURIComponent(cats[k] ? cats[k].c.id : '')}">${avatar(h, 60)}<b>${esc((h.name || '').split(' ')[0])}</b><br><small>📚 ${cnt(h)} ders</small></a>`; }).join('')}</div></section>` : ''}
      <div id="evnList"></div>`);
    const q = $('#evnQ'), box = $('#evnList');
    const draw = () => {
      const f = evbFold(q.value.trim());
      ui.evnQ = q.value;
      if (!f) {
        box.innerHTML = `<div class="evn-grid">${cats.map(({ c, evs }, i) => { const h = evnHoca(i, hs); return `<a class="evn-cat" href="#/events/${encodeURIComponent(c.id)}"><span>${esc(c.icon || '📜')}</span><div><b>${esc(c.label || '')}</b><small>📚 ${evs.length} olay</small>${h ? `<small>👩‍🏫 ${esc((h.name || '').split(' ')[0])}</small>` : ''}</div></a>`; }).join('')}</div>`;
        return;
      }
      const hits = cats.flatMap(({ c, evs }) => evs.filter(e => evbFold(e.title).includes(f) || evbFold(c.label + subTxt(e)).includes(f)).map(e => ({ e, c }))).slice(0, 200);
      const scs = scenesOk().filter(s => evbFold(s.name).includes(f) || evbFold(s.open).includes(f));
      box.innerHTML = hits.length || scs.length ? `<div class="evn-grid">${scs.map(evnScCard).join('')}${hits.map(({ e, c }) => `<a class="evn-cat" href="#/events/${encodeURIComponent(c.id)}" data-evno="${esc(e.id)}"><span>${esc(e.emojis || c.icon || '📜')}</span><div><b>${esc(e.title)}</b><small>${esc(c.icon || '')} ${esc(c.label || '')}${esc(subTxt(e))}</small></div></a>`).join('')}</div>`
        : '<div class="card about" style="margin-top:10px">Bu adla olay yok</div>';
    };
    q.oninput = draw;
    box.onclick = ev => { const a = ev.target.closest('[data-evno]'); if (a) ui.evnOpen = a.dataset.evno; };
    if ($('#evnNew')) $('#evnNew').onclick = box.onclick;
    draw();
    const top = $('#evnTop'), drawTop = () => {
      top.innerHTML = `<button type="button" class="evn-cat evn-rec-card" data-evnrec><span>💡</span><div><b>Öneriler</b><small>💬 Sevdiklerini söyle, hoca olay önersin</small></div></button>
        <button type="button" class="evn-cat evn-rec-card" data-evnfav><span>⭐</span><div><b>Favorilerim</b><small>📚 ${(MO().pins || []).length} olay · sohbette en üstte</small></div></button>
        <a class="evn-cat evn-rec-card ch-sc" href="#/events/sahneler"><span>🎬</span><div><b>Sahneler</b><small>📚 ${scenesOk().length} sahne · açılış, adımlar, bitiş</small></div></a>
        <a class="evn-cat evn-rec-card ch-sn" href="#/events/seanslar"><span>💞</span><div><b>Seanslar</b><small>📚 ${seansAll().length} seans · sahnenin uzunu</small><small>🏠 evde, 🗺️ dışarıda, 🎭 rollü, 👯 üçlü…</small></div></a>
        <a class="evn-cat evn-rec-card" href="#/events/bolumler"><span>📖</span><div><b>Bölümler</b><small>📚 ${epAll().length} bölüm · sahnelerin birleşimi</small><small>💞 İlişkin büyüdükçe o önerir</small></div></a>
        <a class="evn-cat evn-rec-card" href="#/events/hikaye"><span>📜</span><div><b>Hikâye</b><small>📚 ${HK().QUESTS.length} görev · ${Object.keys(HK().SCENES).length} sahne</small><small>🏙️ Şehirde başlar, 💬 sohbette akar</small></div></a>
        <a class="evn-cat evn-rec-card" href="#/events/tarih"><span>🏺</span><div><b>Tarih dersi</b><small>📜 kaynakta var · ✨ esinli</small><small>Kama Sutra, Edo, Tao, Roma, Kokulu Bahçe, Mısır</small></div></a>`;
    };
    top.onclick = ev => { const f = !!ev.target.closest('[data-evnfav]'); if (f || ev.target.closest('[data-evnrec]')) evnRecPanel(cats, hs, drawTop, f); };
    drawTop();
    const vt = $('#evnVt'), all = cats.flatMap(({ c, evs }, i) => evs.map(e => ({ e, c, i })));
    const drawVt = () => {
      const pk = all.slice().sort(() => Math.random() - .5).slice(0, EVN_VT_N);
      vt.innerHTML = pk.map(({ e, c, i }) => {
        const h = evnHoca(i, hs), d = evTell(e) || c.label || '';
        return `<a class="evn-ad" href="#/events/${encodeURIComponent(c.id)}" data-evno="${esc(e.id)}"><i>${esc(pick(EVN_BADGE))}</i><span>${esc(e.emojis || c.icon || '📜')}</span>
          <b>${esc(e.title)}</b><p>${esc(d)}</p><small>${h ? avatar(h, 24) : '👩‍🏫'} ${esc(h ? (h.name || '').split(' ')[0] : 'Hoca')} · ${esc(c.icon || '')} ${esc(c.label || '')}</small></a>`;
      }).join('');
    };
    vt.onclick = ev => { const a = ev.target.closest('[data-evno]'); if (a) ui.evnOpen = a.dataset.evno; };
    $('#evnVtR').onclick = drawVt;
    drawVt();
  }
  function renderEventsCat(cats, i, hs) {
    const { c, evs: ev0 } = cats[i], h = evnHoca(i, hs), first = h ? (h.name || '').split(' ')[0] : 'Hoca', cx = evbCtx();
    // 💦 mekân dersi (Gym, Outdoors, Restaurant…): olayların çoğundaki EV_THEME etiketiyle Cumming'deki bitişler de derse eklenir
    const thTags = [...new Set(ev0.flatMap(e => (e.tags || []).map(lowTag)))].filter(t => t !== 'boşalma' && EV_THEME.includes(t) && ev0.filter(e => (e.tags || []).map(lowTag).includes(t)).length * 2 >= ev0.length);
    const cumC = thTags.length && lowTag(c.label) !== 'cumming' ? moCats().find(x => lowTag(x.label) === 'cumming') : null;
    const fins = cumC ? poolOf(cumC).filter(e => (e.tags || []).some(t => thTags.includes(lowTag(t))) && !ev0.includes(e)) : [];
    const evs = [...ev0, ...fins], scs = evnScOf(evs), sg = subGroups(c, ev0);
    const prev = cats[(i - 1 + cats.length) % cats.length].c, next = cats[(i + 1) % cats.length].c;
    const hi = evnFill(EVN_HI[+sysHash([c.id, 'evh']) % EVN_HI.length], { kat: `${c.icon || ''} ${c.label || ''}`, n: evs.length, ad: first });
    const ls = (e, k) => {
      const d = evTell(e), inf = evbInfo(e), me = (Stories.ME_EV_LINES || {})[e.title] || [];
      return `<article class="evn-ls" id="evn-${esc(e.id)}" data-evl="${esc(e.id)}"><h3>${esc(e.emojis || '')} ${esc(e.title)} <small>· Ders ${k + 1}</small></h3>
        ${d ? `<p class="about">${esc(d)}</p>` : ''}
        ${h ? `<div class="evn-bub"><b>👩‍🏫 ${esc(first)}:</b> ${esc(evnTip(e, c))}</div>` : ''}
        ${e.note && (e.tags || []).includes('kültür') ? `<div class="evn-bub"><b>🏺 Tarih dersi:</b> ${esc(e.note)} · <a href="#/events/tarih">hepsi</a></div>` : ''}
        <b>🎯 Nasıl tetiklenir</b><ul>${evbTriggers(e, cx).map(x => `<li>${x}</li>`).join('')}</ul>
        ${inf.length ? `<b>📌 Sohbete etkisi</b><ul>${inf.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
        <div class="evn-act"><button type="button" class="btn ghost sm" data-evnr>👆 Sonuçlar ve cevaplar</button>
          ${me.length ? `<button type="button" class="btn ghost sm" data-evnme>🗣️ Benim mesajlarım · ${me.length}</button>` : ''}
          ${h ? `<button type="button" class="btn sm" data-evntry>▶ ${esc(first)} ile dene</button>` : ''}</div></article>`;
    };
    view.innerHTML = EVN_CSS + wsPage('events', 'Carmen<i>Events</i>', 'carmenevents.com/' + encodeURIComponent(c.label || c.id), '#/events', `
      <section class="ws-sec jb-hr">${h ? avatar(h, 72) : '<span style="font-size:3rem">👩‍🏫</span>'}<div><small>👩‍🏫 ${esc(c.icon || '')} ${esc(c.label || '')} hocası</small><b>${esc(h ? h.name : 'Hoca')}${h && h.age ? `<small>, ${esc(h.age)}</small>` : ''}</b>
        ${h ? `<small>${esc(persOf(h).slice(0, 3).join(', '))}</small>` : ''}</div></section>
      <div class="evn-bub">${esc(hi)}</div>
      ${h ? '<div class="evn-act"><button type="button" class="btn sm" id="evnAsk">💬 Hocaya sor</button></div>' : ''}
      <div class="sec-title">📚 ${esc(c.icon || '')} ${esc(c.label || '')} · ${evs.length} ders</div>
      ${sg ? `<div class="chips">${sg.map(({ s, evs: xs }) => `<button type="button" class="chip" data-evnsub="${esc(s.id)}">${s.icon} ${esc(s.label)} · ${xs.length}</button>`).join('')}</div>
        ${sg.map(({ s, evs: xs }) => `<div class="sec-title" id="evns-${esc(s.id)}">${s.icon} ${esc(s.label)} · ${xs.length} ders</div>${xs.map(e => ls(e, ev0.indexOf(e))).join('')}`).join('')}` : ev0.map(ls).join('')}
      ${fins.length ? `<div class="sec-title">💦 Bu mekânın bitişleri · ${fins.length} ders</div>${fins.map((e, k) => ls(e, ev0.length + k)).join('')}` : ''}
      ${scs.length ? `<div class="sec-title">🎬 Bu kategorinin sahneleri · ${scs.length} ders <a href="#/events/sahneler" style="font-weight:400">· hepsi</a></div><div class="evn-grid">${scs.map(evnScCard).join('')}</div>` : ''}
      <div class="evn-nav"><a class="btn ghost sm" href="#/events/${encodeURIComponent(prev.id)}">← ${esc(prev.icon || '')} ${esc(prev.label || '')}</a><a class="btn ghost sm" href="#/events/${encodeURIComponent(next.id)}">${esc(next.icon || '')} ${esc(next.label || '')} →</a></div>`);
    if (h) $('#evnAsk').onclick = () => cmChat(h, 'CarmenEvents', pick(EVN_ASK), true);
    evnScBind(h);
    view.querySelectorAll('[data-evnsub]').forEach(b => b.onclick = () => { const t = view.querySelector('#evns-' + CSS.escape(b.dataset.evnsub)); if (t) t.scrollIntoView({ block: 'start', behavior: 'smooth' }); });
    view.querySelectorAll('[data-evl]').forEach(el => el.onclick = ev => {
      const e = evs.find(x => x.id === el.dataset.evl);
      if (!e) return;
      const more = ev.target.closest('[data-more]');
      if (more) { more.parentElement.querySelectorAll(':scope > [hidden]').forEach(x => { x.hidden = false; }); more.remove(); return; }
      if (ev.target.closest('[data-evntry]')) {
        const t = cmChat(h, 'CarmenEvents', `Bugünkü pratik: ${e.title} ${e.emojis || ''}. Teoriyi anlattım, şimdi göster bakalım 😏`, true);
        quickPin(e, t); save();
        return;
      }
      const tg = ev.target.closest('[data-evnr],[data-evnme]');
      if (!tg) return;
      const cls = tg.matches('[data-evnr]') ? 'evg-res' : 'evg-me', open = el.querySelector('.' + cls);
      if (open) return open.remove();
      const l = (Stories.ME_EV_LINES || {})[e.title] || [];
      el.insertAdjacentHTML('beforeend', cls === 'evg-res' ? `<div class="evg-res">${evbResults(e)}</div>`
        : `<div class="evg-me" style="margin-top:8px">${l.map((x, j) => `<div style="display:flex;gap:8px;padding:6px 0;border-top:1px solid rgba(127,127,127,.2)"><b style="min-width:22px;opacity:.6">${j + 1}.</b><span>${esc(x)}</span></div>`).join('')}</div>`);
    });
    const o = ui.evnOpen && document.getElementById('evn-' + ui.evnOpen);
    ui.evnOpen = null;
    if (o) { o.scrollIntoView({ block: 'start' }); o.querySelector('[data-evnr]').click(); }
  }
  // eski kitap id'si (carmen, fantezi…) → içinde olduğu cilt
  const bookBy =id => BOOKS.find(b => b.id === id) || (BOOK_PARTS[id] && BOOKS.find(b => b.parts.includes(BOOK_PARTS[id]))) || BOOKS[0];
  // eski kitap + bölüm → [cilt, sayfa]; bölüm yoksa kısmın açılış sayfası
  const bookPos = (id, i) => {
    const p = BOOK_PARTS[id];
    if (!p) return [id, i];
    const v = bookBy(id), oc = i == null ? p.open : (BOOK_OLD[id] || [])[i], j = v.chapters.indexOf(oc);
    return [v.id, j < 0 ? p.start : j];
  };
  const bookAt = (id, v) => { const n = bookBy(id).chapters.length, k = 'amor-stories:book' + (id && id !== 'carmen' ? ':' + id : ''); try { if (v != null) localStorage.setItem(k, String(v)); return Math.max(0, Math.min(n - 1, +localStorage.getItem(k) || 0)); } catch (e) { return v || 0; } };
  // 📖 kitap ayrı bir sayfa (#/kitap/<kitap>/<bölüm>); geri düğmesi kitabı açtığın sayfaya döner
  function openBook(id, i) {
    if (typeof id === 'number') { i = id; id = 'carmen'; }
    [id, i] = bookPos(id, i);
    const n = bookBy(id).chapters.length;
    if (!String(location.hash).startsWith('#/kitap')) ui.bookBack = location.hash || '#/me';
    location.hash = `#/kitap/${bookBy(id).id}/${Math.max(0, Math.min(n - 1, i == null ? bookAt(id) : i))}`;
  }
  function renderBook(bid, i) {
    const bk = bookBy(bid), BOOK = bk.chapters;
    let at = Math.max(0, Math.min(BOOK.length - 1, isNaN(i) ? bookAt(bk.id) : i));
    let hl = '';
    const partOf = j => (bk.parts || []).find(p => j >= p.start && j <= p.end);
    view.innerHTML = `<style>.bk-part-h{margin:16px 2px 6px;font-family:Georgia,serif;font-variant:small-caps;color:var(--leather)}.bk-part-h small{font-variant:normal;opacity:.7;font-size:12px}
      .bk-pno input{width:4.2em;padding:2px 4px;border-radius:8px;border:1px solid rgba(140,90,30,.45);background:rgba(255,255,255,.5);color:inherit;font:inherit;text-align:center}
      .bk-nav .bk-nav-p{flex:none;align-self:center;padding:0 4px;opacity:.6;font-size:16px}
      .bk-nav button.rd small::after,.book-toc button.rd .bk-n::after{content:' ✓';color:#2fd6a0}
      .bk-fig{float:right;width:40%;max-width:230px;margin:2px 0 10px 14px;border-radius:12px;overflow:hidden;box-shadow:0 4px 14px rgba(60,30,10,.25);border:3px solid rgba(255,255,255,.7)}.bk-fig img{width:100%;aspect-ratio:1;display:block;background:#efe6d6}</style>
      <div class="page-pad narrow book-page" data-book="${bk.id}"${bk.c1 ? ` style="--leather:${bk.c1};--leather2:${bk.c2}"` : ''}>${pageHero('kitap-' + bk.id, bk.icon, bk.title, [`${BOOK.length} bölüm`, ...bk.chips, '<span id="bkRd"></span>'], `<button type="button" class="btn ghost sm pg-act" id="bkSnd" title="Sayfa çevirme sesi">${pageSfxOn() ? '🔊' : '🔇'}</button>`, { back: ui.bookBack || '#/me' })}
      <div class="bk-shelf-mini">${BOOKS.map(b => `<a class="${b === bk ? 'on' : ''}" href="#/kitap/${b.id}/${bookAt(b.id)}">${b.icon} ${esc(b.title)}</a>`).join('')}</div>
      <div class="bk-search"><input id="bkQ" type="search" placeholder="🔍 Kitapta ara… (ör. eşik, kondom, puan)" autocomplete="off"><div id="bkRes" class="bk-res" hidden></div></div>
      <div class="bk-nav" id="bkNav"></div>
      <div class="card book" id="bookPg"></div></div>`;
    const pg = $('#bookPg'), nav = $('#bkNav'), q = $('#bkQ'), res = $('#bkRes');
    const go = nx => { const d = nx > at ? 'next' : nx < at ? 'prev' : ''; at = nx; show(d); };
    nav.onclick = e => { const b = e.target.closest('[data-bkgo]'); if (b) go(+b.dataset.bkgo); };
    $('#bkSnd').onclick = e => { pageSfxOn(!pageSfxOn()); e.currentTarget.textContent = pageSfxOn() ? '🔊' : '🔇'; if (pageSfxOn()) sfx('page'); };
    // 🔍 arama: bölüm adları ve metinleri; sonuca dokununca bölüm açılır, kelime işaretlenir
    const plain = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent.replace(/\s+/g, ' '); };
    let texts = null;
    q.oninput = () => {
      const s = q.value.trim().toLocaleLowerCase('tr');
      if (s.length < 2) { res.hidden = true; return; }
      texts = texts || BOOK.map(c => plain(c.body));
      const hits = BOOK.map((c, j) => { const t = texts[j], k = t.toLocaleLowerCase('tr').indexOf(s), inT = c.title.toLocaleLowerCase('tr').includes(s); return (k >= 0 || inT) && { j, c, snip: k >= 0 ? t.slice(Math.max(0, k - 40), k + s.length + 60) : c.sub, n: t.toLocaleLowerCase('tr').split(s).length - 1 }; }).filter(Boolean);
      res.hidden = false;
      const mark = t => esc(t).replace(new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), m => `<mark>${m}</mark>`);
      res.innerHTML = hits.length ? hits.map(h => `<button type="button" data-bkhit="${h.j}"><b>${h.c.icon} ${esc(h.c.title)}</b><small>…${mark(h.snip)}…${h.n > 1 ? ` <em>(${h.n})</em>` : ''}</small></button>`).join('') : '<div class="bk-none">Bulunamadı</div>';
    };
    res.onclick = e => { const b = e.target.closest('[data-bkhit]'); if (!b) return; hl = q.value.trim(); res.hidden = true; go(+b.dataset.bkhit); };
    // 🔗 bölüm adları (ve takma adları) metinde bağlantı olur; 🔍 aranan kelime işaretlenir
    const decorate = body => {
      const walk = (fn, skip = 'A,CODE,MARK,BUTTON') => {
        const tw = document.createTreeWalker(body, NodeFilter.SHOW_TEXT, { acceptNode: n => (n.parentElement.closest(skip.split(',').map(x => x.toLowerCase()).join(',')) || n.parentElement.closest('.bk-chat') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
        const nodes = []; while (tw.nextNode()) nodes.push(tw.currentNode);
        nodes.forEach(fn);
      };
      // önce 🔍 işaret (işaretli kelime bağlantı olmaz), sonra 🔗 bağlantılar
      if (hl) {
        const s = hl.toLocaleLowerCase('tr');
        walk(n => {
          const k = n.data.toLocaleLowerCase('tr').indexOf(s);
          if (k < 0) return;
          const r = document.createRange(); r.setStart(n, k); r.setEnd(n, k + s.length);
          r.surroundContents(document.createElement('mark'));
        });
        const first = body.querySelector('mark');
        if (first) setTimeout(() => first.scrollIntoView({ block: 'center', behavior: 'smooth' }), 350);
        hl = '';
      }
      // tam kelime olarak geçen yer (Bar ≠ Barmen)
      const L = /\p{L}/u, find = (s, w) => { for (let k = s.indexOf(w); k >= 0; k = s.indexOf(w, k + 1)) if (!L.test(s[k - 1] || '') && !L.test(s[k + w.length] || '')) return k; return -1; };
      const link = (words, mk) => {
        let done = false;
        walk(n => {
          if (done) return;
          for (const w of words) {
            const k = w.length < 4 ? -1 : find(n.data, w);
            if (k < 0) continue;
            const r = document.createRange(); r.setStart(n, k); r.setEnd(n, k + w.length);
            r.surroundContents(mk()); done = true; return;
          }
        });
      };
      // önce diğer ciltlerin kısımları (eski kitap adları) ve onların ilk bölümleri, sonra bu cildin bölümleri
      BOOKS.filter(v => v !== bk).forEach(v => (v.parts || []).forEach(p => link([p.title], () => {
        const a = document.createElement('a'); a.className = 'bk-link'; a.href = `#/kitap/${v.id}/${p.start}`; a.title = `${v.icon} ${v.title} → ${p.title} (s. ${p.start + 1})`; return a;
      })));
      BOOK.forEach((c, j) => {
        if (j === at || c.toc) return;
        link([c.title, ...(BOOK_ALIAS[c.title] || [])], () => {
          const a = document.createElement('a'); a.className = 'bk-link'; a.dataset.bkgo = j; a.title = `${c.icon} ${c.title} (s. ${j + 1})`; return a;
        });
      });
    };
    // 👤 seçili karakterin bu bölümle ilgili değerleri
    const meBox = ch => {
      const kinds = BOOK_ME[ch.title], cs = chars();
      if (!kinds || !cs.length) return '';
      const c = byId(bookCharId()) || cs[0], facts = bookMeFacts(c, kinds);
      if (!facts.length) return '';
      return `<aside class="bk-me"><div class="bk-me-h">${avatar(c, 28)}<b>Senin karakterin</b><select data-bkchar aria-label="Karakter">${cs.map(x => `<option value="${x.id}"${x === c ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</select></div>
        <ul>${facts.map(f => `<li>${f}</li>`).join('')}</ul></aside>`;
    };
    // 📘 sözlük terimleri: bölümde ilk geçtiği yer altı noktalı olur
    const glossify = body => {
      const used = new Set(), skip = 'a,code,mark,button,.bk-term,.bk-chat,.bk-me,h4,th';
      GLOSS.forEach(([w]) => {
        const re = new RegExp(`(^|[^\\p{L}])(${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?![\\p{L}])`, w === 'Cum' || w === 'Mode' ? 'u' : 'iu');
        const tw = document.createTreeWalker(body, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest(skip) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
        while (!used.has(w) && tw.nextNode()) {
          const n = tw.currentNode, m = re.exec(n.data);
          if (!m) continue;
          const k = m.index + m[1].length, r = document.createRange();
          r.setStart(n, k); r.setEnd(n, k + m[2].length);
          const s = document.createElement('span'); s.className = 'bk-term'; s.dataset.term = w; s.tabIndex = 0;
          r.surroundContents(s); used.add(w);
        }
      });
    };
    const closeTip = () => document.querySelectorAll('.bk-tip').forEach(x => x.remove());
    const openTip = t => {
      closeTip();
      const g = glossOf(t.dataset.term);
      if (!g) return;
      const d = document.createElement('div');
      d.className = 'bk-tip';
      d.innerHTML = `<b>${esc(g[0])}</b><p>${esc(g[1])}</p>${g[2] && g[2] !== BOOK[at].title ? `<button type="button" data-tipgo="${esc(g[2])}">📖 ${esc(g[2])} ›</button>` : ''}`;
      document.body.appendChild(d);
      const r = t.getBoundingClientRect(), w = d.offsetWidth, h = d.offsetHeight;
      d.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px';
      d.style.top = (r.bottom + h + 12 < innerHeight ? r.bottom + 8 : Math.max(8, r.top - h - 8)) + 'px';
      d.onclick = e => {
        const b = e.target.closest('[data-tipgo]');
        if (!b) return;
        closeTip();
        const [id, j] = bookIdx(b.dataset.tipgo);
        if (id === bk.id) go(j); else openBook(id, j);
      };
    };
    if (!ui.bkTipWired) {
      ui.bkTipWired = true;
      document.addEventListener('click', e => { if (!e.target.closest('.bk-tip, .bk-term')) closeTip(); });
      window.addEventListener('scroll', closeTip, { passive: true });
      window.addEventListener('hashchange', closeTip);
    }
    const show = dir => {
      closeTip();
      bookAt(bk.id, at);
      if (dir) sfx('page');
      history.replaceState(null, '', `#/kitap/${bk.id}/${at}`);
      const rd = new Set(c3Read(bk.id, at).s[bk.id] || []); // 📚 3.0 okundu işaretleri
      nav.innerHTML = BOOK.map((c, j) => `${c.part ? '<i class="bk-nav-p" aria-hidden="true">┃</i>' : ''}<button type="button" data-bkgo="${j}" class="${j === at ? 'on' : ''}${rd.has(j) ? ' rd' : ''}" title="${esc(c.title)}"><span>${c.icon}</span><small>${j + 1}</small></button>`).join('');
      const rdn = $('#bkRd');
      if (rdn) rdn.textContent = `✓ ${rd.size}/${BOOK.length} okundu`;
      const on = nav.querySelector('.on');
      if (on) on.scrollIntoView({ block: 'nearest', inline: 'center' });
      const ch = BOOK[at], pt = partOf(at);
      pg.innerHTML = `<span class="bk-ribbon" aria-hidden="true"></span>
        <div class="bk-leaf${dir ? ' turn-' + dir : ''}">
        <div class="bk-head"><span class="bk-ic">${ch.icon}</span><div><small>Sayfa ${at + 1} / ${BOOK.length}${pt && !ch.part ? ` · ${pt.icon} ${esc(pt.title)}` : ''}</small><h3>${esc(ch.title)}</h3><em class="bk-sub">${esc(ch.sub)}</em></div></div>
        ${ch.toc ? '' : `<figure class="bk-fig"><img data-fig="${esc('book:' + bk.id + ':' + ch.title)}|${esc(bk.title + ' ' + ch.title + ' ' + (ch.sub || ''))}" src="${FIG_PIX}" alt=""></figure>`}
        <div class="bk-body">${ch.body}</div>
        ${meBox(ch)}
        ${BOOK_LIA[ch.title] ? `<aside class="bk-lia"><span class="bk-lia-ava">${liaAva()}</span><p>${esc(BOOK_LIA[ch.title])}</p></aside>` : ''}
        <div class="bk-pno">— <input type="number" id="bkPin" min="1" max="${BOOK.length}" value="${at + 1}" inputmode="numeric" aria-label="Sayfaya git" title="Sayfa numarası yaz, Enter"> / ${BOOK.length} —</div></div>
        <div class="bk-foot">
          <button type="button" data-bk="-1"${at ? '' : ' disabled'}>‹ ${at ? esc(BOOK[at - 1].title) : ''}</button>
          <button type="button" data-bk="toc" title="İçindekiler">📑</button>
          <button type="button" data-bk="1"${at < BOOK.length - 1 ? '' : ' disabled'}>${at < BOOK.length - 1 ? esc(BOOK[at + 1].title) : ''} ›</button>
        </div>`;
      figLazy(pg);
      if (!ch.toc) decorate(pg.querySelector('.bk-body'));
      if (!ch.glossary) glossify(pg.querySelector('.bk-body'));
      pg.querySelectorAll('.bk-body [data-bkgo]').forEach(b => { if (rd.has(+b.dataset.bkgo)) b.classList.add('rd'); });
      const prn = pg.querySelector('[data-bkprint]');
      if (prn) prn.onclick = () => window.print();
      const pin = $('#bkPin'), jump = () => { const n = Math.round(+pin.value); if (n >= 1 && n <= BOOK.length && n - 1 !== at) go(n - 1); else pin.value = at + 1; };
      pin.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); jump(); } };
      pin.onchange = jump;
      const sel = pg.querySelector('[data-bkchar]');
      if (sel) sel.onchange = () => { bookCharId(sel.value); show(''); };
      // 🧩 etkileşimli bölüm (💞 seans tasarımcısı)
      if (ch.interactive === 'designer') seansDesigner(pg.querySelector('.bk-body'));
      if (dir) window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    pg.onclick = e => {
      const tm = e.target.closest('.bk-term');
      if (tm) { openTip(tm); return; }
      const tr = e.target.closest('[data-bktry]'), lk = e.target.closest('.bk-body [data-bkgo]'), sz = e.target.closest('[data-bkseans]');
      if (tr) { ui.botLabText = tr.dataset.bktry; location.hash = '#/deney'; return; }
      // 💞 seans türünü tasarımcıda aç
      if (sz) { seansLoad(sz.dataset.bkseans); go(BOOK.findIndex(c => c.interactive === 'designer')); return; }
      if (lk) { e.preventDefault(); go(+lk.dataset.bkgo); return; }
      // 🔑 Fantezi Kitabı hile kodu: doğruysa bütün easter egg'ler açılır
      if (e.target.closest('[data-fkcode]')) {
        const inp = pg.querySelector('#fkCode');
        if (String(inp.value).toLocaleLowerCase('tr').replace(/\s+/g, '') !== FANT_CHEAT) { notify('❌ Yanlış kod', '🔒'); inp.select(); return; }
        S().fantEggsAll = 1;
        save();
        burst(['🥚', '🔓', '✨'], 34);
        notify('🔓 Bütün easter egg\'ler açıldı', '🥚');
        show('');
        return;
      }
      const b = e.target.closest('[data-bk]');
      if (!b) return;
      if (b.dataset.bk === 'toc') { go(Math.max(0, BOOK.findIndex(c => c.toc))); return; }
      const d = +b.dataset.bk;
      at = Math.max(0, Math.min(BOOK.length - 1, at + d));
      show(d > 0 ? 'next' : 'prev');
    };
    // kaydırarak sayfa çevir
    let x0 = null;
    pg.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    pg.addEventListener('touchend', e => {
      if (x0 == null) return;
      const dx = e.changedTouches[0].clientX - x0;
      x0 = null;
      if (Math.abs(dx) < 60) return;
      const d = dx < 0 ? 1 : -1, nx = at + d;
      if (nx < 0 || nx >= BOOK.length || !pg.querySelector('.bk-body')) return;
      at = nx; show(d > 0 ? 'next' : 'prev');
    });
    show('');
  }
