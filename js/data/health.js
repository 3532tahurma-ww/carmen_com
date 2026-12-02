/* 📗 CarmenSağlık (#/saglik): tamamen eğitim amaçlı cinsel sağlık sitesi. Erotik içerik, karakter ya da reklam yok.
 * topics: [{ id, ic, t, sum, parts: [{ h, p: [paragraf], li: [madde] }] }] · methods: [ic, ad, doğru kullanım, tipik kullanım, enfeksiyon koruması, not]
 * steps: kondom adımları (sırayla) · quiz: [ifade, doğru mu, açıklama] · help: [ic, nereye, ne için]
 * Metinler düz yazı (satır içi etiket yok) ki i18n-en-health.js tam cümle eşleşsin. */
window.Stories = window.Stories || {};
Stories.HEALTH = {
  topics: [
    { id: 'riza', ic: '🤝', t: 'Rıza ve iletişim', sum: 'Rıza; açık, gönüllü ve her an geri alınabilir bir evettir.', parts: [
      { h: 'Rıza nedir?', p: ['Rıza, cinsel bir etkinliğe özgürce, bilerek ve istekle evet demektir. Baskı, tehdit, korku ya da çıkar karşılığında alınan evet rıza değildir.', 'Sessizlik, karşı koymamak ya da daha önce birlikte olmuş olmak rıza anlamına gelmez.'] },
      { h: 'Rızanın özellikleri', li: ['Gönüllü: Baskı ya da suçluluk duygusu olmadan verilir.', 'Bilgilendirilmiş: Ne yapılacağı ve korunma kullanılıp kullanılmayacağı bilinerek verilir.', 'Belirli: Bir şeye evet demek her şeye evet demek değildir.', 'Geri alınabilir: İki taraf da istediği an dur diyebilir ve bu her zaman geçerlidir.', 'İstekli: Emin değilsen sor; belki ve bilmiyorum evet değildir.'] },
      { h: 'Rıza verilemeyen durumlar', li: ['Alkol ya da madde etkisiyle kendinde olmayan, uyuyan veya baygın biri rıza veremez.', 'Reşit olmayanlarla cinsel ilişki her koşulda suçtur.', 'Patron, öğretmen gibi güç farkı olan ilişkilerde baskı rızayı geçersiz kılabilir.'] },
      { h: 'Nasıl sorulur?', li: ['Bu hoşuna gidiyor mu?', 'Devam etmek ister misin?', 'Kondom kullanalım, olur mu?', 'Bir şey rahatsız ederse hemen söyle, dururuz.'], p: ['Bir güvenli kelime belirlemek, özellikle sert oyunlarda iki tarafın da kolayca durabilmesini sağlar.'] }
    ] },
    { id: 'anatomi', ic: '🧬', t: 'Anatomi temelleri', sum: 'Bedenini tanımak, sağlığını korumanın ilk adımıdır.', parts: [
      { h: 'Vulva ve vajina', li: ['Vulva dıştan görünen bölümdür: dış ve iç dudaklar, klitorisin ucu, idrar yolu ve vajina girişi.', 'Vajina, vulvadan rahim ağzına uzanan esnek bir kanaldır. Kendini doğal salgılarla temizler; içini yıkamak gerekmez.', 'Klitoris görünen uçtan ibaret değildir; iç kısımları birkaç santim uzanır ve çok sayıda sinir ucu içerir.', 'Kızlık zarı her insanda farklıdır. İlk ilişkide her zaman kanama olmaz ve bekâret hakkında bir şey kanıtlamaz.'] },
      { h: 'İç üreme organları', li: ['Rahim: Döllenmiş yumurtanın yerleşip geliştiği organdır. Her döngüde iç tabakası kalınlaşır, gebelik olmazsa adet kanamasıyla dökülür.', 'Yumurtalıklar: Her döngüde genellikle bir yumurta bırakır, östrojen ve progesteron üretir.', 'Fallop tüpleri: Yumurtayı rahme taşır; döllenme çoğunlukla burada olur.'] },
      { h: 'Penis ve testisler', li: ['Penis, ereksiyon sırasında süngerimsi dokularına kan dolmasıyla sertleşir.', 'Testisler sperm ve testosteron üretir; vücut sıcaklığının biraz altında daha iyi çalıştıkları için torbanın içindedir.', 'Prostat, meninin sıvı kısmının bir bölümünü üretir.', 'Ön sıvı da sperm içerebilir. Bu yüzden geri çekme güvenilir bir korunma yöntemi değildir.'] },
      { h: 'Farklılıklar normaldir', p: ['Genital organların boyutu, şekli, rengi ve simetrisi insandan insana çok değişir. Ağrı, yara, kitle ya da olağandışı akıntı fark edersen bir doktora görün.'] }
    ] },
    { id: 'korunma', ic: '🛡️', t: 'Korunma yöntemleri', sum: 'Gebelikten ve enfeksiyonlardan korunmanın yolları, karşılaştırmalı.', parts: [
      { h: 'Bilmen gerekenler', p: ['Gebeliği önleyen pek çok yöntem var, ama cinsel yolla bulaşan enfeksiyonlara karşı koruyan tek yaygın yöntem kondomdur. Çoğu zaman en güvenli seçenek kondom ile başka bir yöntemi birlikte kullanmaktır.', 'Tablodaki doğru kullanım kusursuz kullanımı, tipik kullanım ise gerçek hayattaki ortalama başarıyı gösterir.'] },
      { h: 'Kondom ipuçları', li: ['Son kullanma tarihine bak. Cüzdanda ya da sıcak arabada uzun süre bekleyen kondom zarar görebilir.', 'Lateks kondomla sadece su ya da silikon bazlı kayganlaştırıcı kullan. Vazelin ve yağlar lateksi zayıflatır.', 'İki kondomu üst üste takma; sürtünme yırtılma riskini artırır.', 'Her ilişkide ve anal ilişkiden vajinal ilişkiye geçerken yeni kondom kullan.', 'Lateks alerjisi varsa lateks içermeyen kondomlar var.'] }
    ] },
    { id: 'acil', ic: '🚨', t: 'Bir şeyler ters gittiğinde', sum: 'Kondom yırtıldı, hap unutuldu: sakin ol, ne yapacağını bil.', parts: [
      { h: 'Kondom yırtıldı ya da kaydı', li: ['Hemen dur ve kondomu dikkatlice çıkar.', 'Gebelik riski varsa acil kontrasepsiyonu düşün. Ne kadar erken alınırsa o kadar etkilidir.', 'Levonorgestrel içeren acil hap ilişkiden sonraki 72 saat içinde, ulipristal asetat içeren hap 120 saate kadar kullanılabilir. Hangisinin uygun olduğunu eczacına ya da doktoruna sor.', 'Bakırlı spiral, ilişkiden sonraki 5 gün içinde takılırsa en etkili acil yöntemdir.', 'Acil hap düzenli bir korunma yöntemi değildir ve enfeksiyonlardan korumaz.', 'Partnerinin enfeksiyon durumunu bilmiyorsan test için doktora görün. HIV riski yüksekse temas sonrası koruyucu tedavi için 72 saat içinde bir sağlık kuruluşuna başvur.'] },
      { h: 'Doğum kontrol hapını unuttum', li: ['Kombine hapta tek bir hap unuttuysan hatırladığın anda al ve sonrakine normal saatinde devam et. Aynı gün iki hap içmek olabilir.', 'İki ya da daha fazla hap unuttuysan en son unuttuğunu hemen al ve sonraki 7 gün ek olarak kondom kullan. Son günlerde korunmasız ilişki olduysa acil kontrasepsiyonu eczacına ya da doktoruna danış.', 'Kurallar hap türüne göre değişir. Kendi hapının prospektüsüne bak ya da eczacına sor.', 'Kusma ya da şiddetli ishal de hapın emilimini azaltabilir; bunu da unutulmuş hap gibi düşün.'] },
      { h: 'Ne zaman acile gitmeli?', li: ['Şiddetli karın ya da kasık ağrısı ve yüksek ateş', 'Gebelikte kanama ya da şiddetli ağrı', 'Saatlerce geçmeyen ağrılı ereksiyon', 'Cinsel saldırıya uğradıysan mümkün olan en kısa sürede 112\'yi ara ya da hastaneye git. Erken başvuru hem koruyucu tedavi hem de delillerin korunması için önemlidir.'] }
    ] },
    { id: 'cybe', ic: '🦠', t: 'Cinsel yolla bulaşan enfeksiyonlar', sum: 'Çoğu belirti vermez; düzenli test ve korunma en iyi savunmadır.', parts: [
      { h: 'Bilmen gerekenler', p: ['Cinsel yolla bulaşan enfeksiyonlar vajinal, anal ve oral seksle, bazıları da cilt temasıyla bulaşır. Çoğu hiçbir belirti vermez; bu yüzden düzenli test, belirti beklemekten daha güvenlidir.'] },
      { h: 'Sık görülenler', li: ['Klamidya ve gonore: Bakteriyeldir, çoğu zaman belirtisizdir ve antibiyotikle tedavi edilir. Tedavi edilmezse kısırlığa yol açabilir.', 'Sifiliz: Ağrısız bir yarayla başlar ve antibiyotikle tedavi edilir. Tedavisiz kalırsa organlara zarar verebilir.', 'Herpes: Ağrılı kabarcıklar yapan bir virüstür. Tamamen geçmez ama ilaçlarla kontrol altına alınır.', 'HPV: Çok yaygındır. Bazı tipleri genital siğile, bazıları rahim ağzı, anüs ve boğaz kanserine yol açabilir. Aşıyla büyük ölçüde önlenebilir.', 'HIV: Bağışıklık sistemine saldırır. Erken tanı ve tedaviyle uzun ve sağlıklı bir yaşam mümkündür. Tedaviyle virüsü saptanamaz düzeye inen kişi cinsel yolla bulaştırmaz.', 'Hepatit B: Karaciğeri etkiler ve aşıyla önlenebilir.', 'Trikomonas: Kokulu akıntı ve kaşıntı yapabilen bir parazittir; ilaçla tedavi edilir.'] },
      { h: 'Belirtiler', li: ['Olağandışı akıntı', 'İdrar yaparken yanma', 'Genital bölgede yara, kabarcık, siğil ya da kaşıntı', 'İlişki sırasında ağrı ya da ilişki sonrası kanama', 'Kasık ağrısı ya da testislerde şişlik'], p: ['Bu belirtilerden biri varsa ilişkiye ara ver ve bir doktora görün. Belirti olmasa da yeni bir partnerden sonra test yaptırmak iyi bir alışkanlıktır.'] },
      { h: 'Korunma', li: ['Kondom, oral seks için de lateks örtü kullan.', 'HPV ve Hepatit B aşıları için doktoruna danış.', 'Yeni partnerle test sonuçlarını konuşmak normal ve sorumlu bir davranıştır.', 'Tanı aldıysan partnerlerin de test ve tedavi olmalı; tedavi bitene kadar ilişkiye ara ver.'] }
    ] },
    { id: 'dongu', ic: '🌙', t: 'Adet döngüsü ve doğurganlık', sum: 'Döngünün evreleri ve gebelik olasılığının en yüksek olduğu günler.', parts: [
      { h: 'Döngü nasıl işler?', li: ['Döngü kanamanın ilk günüyle başlar. Yetişkinlerde 21 ile 35 gün arası normal kabul edilir.', 'Foliküler evre: Yumurtalıkta bir yumurta olgunlaşır, rahmin iç tabakası kalınlaşır.', 'Yumurtlama: Genellikle bir sonraki adetten yaklaşık 14 gün önce olur.', 'Luteal evre: Gebelik olmazsa hormonlar düşer ve yeni adet başlar.'] },
      { h: 'Doğurganlık penceresi', p: ['Sperm vücutta 5 güne kadar yaşayabilir, yumurta ise yaklaşık 1 gün. Bu yüzden en verimli dönem yumurtlamadan önceki 5 gün ve yumurtlama günüdür. Döngüler kayabilir; takvim tek başına güvenilir bir korunma yöntemi değildir.'] },
      { h: 'Ne zaman doktora görünmeli?', li: ['Gebelik dışında 3 aydan uzun süre adet görmüyorsan', 'Pedi ya da tamponu saatte bir değiştirecek kadar yoğun kanama', 'Günlük hayatını engelleyen adet ağrısı', 'Adetler arasında ya da ilişkiden sonra kanama'] }
    ] },
    { id: 'gebelik', ic: '🤰', t: 'Gebelik', sum: 'Erken belirtiler, test zamanı ve gebelik planlama.', parts: [
      { h: 'Erken belirtiler', li: ['Adet gecikmesi', 'Göğüslerde hassasiyet', 'Bulantı ve yorgunluk', 'Sık idrara çıkma'], p: ['Bu belirtiler başka nedenlerle de olabilir; kesin bilgi için test gerekir.'] },
      { h: 'Test ne zaman yapılır?', p: ['Evde gebelik testleri en güvenilir sonucu adet gecikmesinin ilk gününden itibaren verir. Test negatif çıkıp adet hâlâ gelmiyorsa birkaç gün sonra tekrarla ya da kan testi için doktora başvur.'] },
      { h: 'Gebelik planlıyorsan', li: ['Gebelikten en az 1 ay önce folik asit kullanmaya başlamak bazı doğum kusurlarının riskini azaltır.', 'Sigara ve alkolü bırak; kullandığın ilaçları doktorunla konuş.', 'Gebelik anlaşılınca ilk kontrol için kadın doğum uzmanına ya da aile hekimine başvur.'] },
      { h: 'Gebelikte cinsellik', p: ['Sağlıklı bir gebelikte, doktor aksini söylemedikçe cinsel ilişki genellikle güvenlidir. Kanama, sıvı gelmesi ya da ağrı olursa doktora danış. Gebelikte de enfeksiyonlardan korunmak için kondom önemlidir.'] }
    ] },
    { id: 'sorunlar', ic: '💬', t: 'Sık yaşanan sorunlar', sum: 'Çok yaygındır, çoğu tedavi edilebilir; utanılacak bir şey yok.', parts: [
      { h: 'Önce şunu bil', p: ['Cinsel sorunlar çok yaygındır ve çoğu tedavi edilebilir. Doktorlar bu konuları her gün konuşur.'] },
      { h: 'Sertleşme sorunu', p: ['Ara sıra olması normaldir; yorgunluk, stres ve alkol etkiler. Sık tekrarlıyorsa kalp ve damar hastalığı, diyabet ya da hormon sorunlarının erken işareti olabilir; bir üroloji uzmanına görün.'] },
      { h: 'Erken boşalma', p: ['En sık görülen cinsel yakınmalardan biridir. Dur ve başla tekniği, pelvik taban egzersizleri ya da doktor önerisiyle tedavi işe yarayabilir.'] },
      { h: 'Ağrılı ilişki', p: ['Yetersiz uyarılma ve kayganlık en sık nedendir; ön sevişmeye zaman ayırmak ve kayganlaştırıcı kullanmak çoğu zaman yardımcı olur. Ağrı sürüyorsa enfeksiyon, endometriozis ya da vajinismus olabilir; kadın doğum uzmanına görün.'] },
      { h: 'İstek azlığı', p: ['Cinsel istek stres, ilişki sorunları, bazı ilaçlar, depresyon ve hormon değişimleriyle azalabilir. Bu durum seni rahatsız ediyorsa bir doktor ya da cinsel terapistle konuşmak işe yarar.'] }
    ] },
    { id: 'iliski', ic: '💞', t: 'Sağlıklı ilişki', sum: 'Saygı, güven ve ortak kararlar; uyarı işaretlerini tanı.', parts: [
      { h: 'Sağlıklı ilişkinin işaretleri', li: ['Fikrini korkmadan söyleyebiliyorsun.', 'Sınırlarına saygı duyuluyor.', 'Korunma konusunda birlikte karar veriyorsunuz.', 'Telefonun, arkadaşların ve paran üzerinde kontrol kurulmuyor.'] },
      { h: 'Uyarı işaretleri', li: ['Kıskançlık bahanesiyle sürekli kontrol', 'Kondom kullanmayı reddetmek ya da gizlice çıkarmak, ki bu bir rıza ihlalidir', 'Cinsel içerikli fotoğrafları izinsiz paylaşmak ya da paylaşmakla tehdit etmek', 'Fiziksel, sözlü ya da ekonomik şiddet'] },
      { h: 'Kurgu ve gerçek hayat', p: ['Yetişkin içerikleri ve bu uygulamadaki hikâyeler kurgudur. Süreler, bedenler, tepkiler ve korunmasız sahneler gerçek hayatı yansıtmaz. Gerçek bir ilişkide iletişim, rıza ve korunma her zaman önce gelir.'] }
    ] }
  ],
  methods: [
    ['🎈', 'Erkek kondomu', '%98', '%87', true, 'Enfeksiyonlara karşı da korur'],
    ['🌸', 'Kadın kondomu', '%95', '%79', true, 'İlişkiden önce vajinaya yerleştirilir'],
    ['💊', 'Kombine hap', '%99+', '%93', false, 'Her gün aynı saatte alınır'],
    ['🧷', 'Spiral', '%99+', '%99+', false, 'Doktor takar, yıllarca etkilidir'],
    ['📍', 'Kol altı implantı', '%99+', '%99+', false, '3 yıla kadar etkilidir'],
    ['💉', 'Enjeksiyon', '%99+', '%96', false, 'Birkaç ayda bir yapılır'],
    ['📅', 'Takvim yöntemi', '%95+', '%77–98', false, 'Düzenli döngü ve dikkat ister'],
    ['↩️', 'Geri çekme', '%96', '%80', false, 'Ön sıvı sperm içerebilir']
  ],
  steps: ['Son kullanma tarihini ve paketin sağlam olduğunu kontrol et.', 'Paketi parmaklarınla dikkatlice aç; dişle ya da makasla açma.', 'Penis sertleşince kondomun ucundaki hazneyi sıkıp havasını çıkararak yerleştir.', 'Kondomu penisin dibine kadar aç.', 'Gerekirse su ya da silikon bazlı kayganlaştırıcı ekle.', 'Boşaldıktan sonra, penis hâlâ sertken kondomu dibinden tutarak geri çek.', 'Kondomu düğümleyip çöpe at. Her ilişkide yenisini kullan.'],
  quiz: [
    ['Adet sırasında hamile kalınamaz.', false, 'Olasılık düşük ama mümkün. Sperm 5 gün yaşayabilir ve kısa döngülerde yumurtlama erken olabilir.'],
    ['İlk ilişkide hamile kalınabilir.', true, 'Gebelik için ilk ilişki olması bir şey değiştirmez.'],
    ['Geri çekme güvenli bir korunma yöntemidir.', false, 'Tipik kullanımda her yıl yaklaşık 5 kişiden 1\'i gebe kalır ve enfeksiyonlardan korumaz.'],
    ['İki kondom üst üste daha güvenlidir.', false, 'Sürtünme yırtılma riskini artırır. Doğru takılmış tek kondom yeterlidir.'],
    ['Cinsel yolla bulaşan enfeksiyonların çoğu belirti vermeyebilir.', true, 'Klamidya ve gonore başta olmak üzere çoğu belirtisizdir; düzenli test bu yüzden önemlidir.'],
    ['Doğum kontrol hapı HIV\'den korur.', false, 'Hap sadece gebeliği önler. Enfeksiyonlara karşı kondom gerekir.'],
    ['Oral seksle de enfeksiyon bulaşabilir.', true, 'Herpes, gonore, sifiliz ve HPV oral seksle bulaşabilir.'],
    ['Kızlık zarı bekâreti kanıtlar.', false, 'Kızlık zarı her insanda farklıdır; ilk ilişkide kanama olmayabilir ve bu hiçbir şey kanıtlamaz.'],
    ['Ertesi gün hapı var olan bir gebeliği sonlandırır.', false, 'Acil kontrasepsiyon yumurtlamayı geciktirerek gebeliği önler; var olan bir gebeliği sonlandırmaz.'],
    ['Rıza bir kez verildiyse geri alınamaz.', false, 'Rıza her an geri alınabilir; dur dendiğinde durulur.'],
    ['Tedavi altında virüsü saptanamayan HIV pozitif kişi cinsel yolla bulaştırmaz.', true, 'Saptanamaz eşittir bulaşmaz ilkesi bilimsel olarak kanıtlanmıştır.'],
    ['Vajinanın içini sabunla yıkamak sağlıklıdır.', false, 'Vajina kendini temizler. İç yıkama doğal dengeyi bozup enfeksiyon riskini artırır.']
  ],
  help: [
    ['🩺', 'Aile hekimi', 'İlk başvuru yeri: test, korunma ve yönlendirme.'],
    ['👩‍⚕️', 'Kadın hastalıkları ve doğum', 'Korunma yöntemleri, spiral, gebelik ve adet sorunları.'],
    ['🧑‍⚕️', 'Üroloji', 'Penis, testis ve prostat; sertleşme ve boşalma sorunları.'],
    ['🔬', 'Dermatoloji ve enfeksiyon hastalıkları', 'Cinsel yolla bulaşan enfeksiyonların tanı ve tedavisi.'],
    ['💊', 'Eczane', 'Kondom, gebelik testi, acil kontrasepsiyon ve ilaç kullanımı hakkında bilgi.'],
    ['🚑', '112 Acil', 'Acil sağlık durumları ve cinsel saldırı.'],
    ['📞', 'ALO 183', 'Aile, kadın, çocuk ve engelli sosyal destek hattı; şiddet ve istismar durumlarında destek.'],
    ['📱', 'KADES', 'Şiddete uğrayan kadınların tek dokunuşla polise ulaşabildiği uygulama.']
  ]
};
