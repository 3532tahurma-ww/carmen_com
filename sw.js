/*
 * Amor Stories - Service worker (Ã§evrimdÄ±ÅŸÄ± Ã§alÄ±ÅŸma)
 * Uygulama dosyalarÄ± kurulumda Ã¶nbelleÄŸe alÄ±nÄ±r; aÃ§Ä±lÄ±ÅŸta Ã¶nbellekten gelir,
 * arka planda gÃ¼ncellenir (stale-while-revalidate). FotoÄŸraflar ilk gÃ¶rÃ¼ldÃ¼klerinde saklanÄ±r.
 * Yeni sÃ¼rÃ¼m yayÄ±nlarken VERSION'Ä± artÄ±r, eski Ã¶nbellek silinir.
 */
const VERSION = 'amor-stories-v1460';
const CORE = [
  './', './index.html', './manifest.json', './css/style.css', './css/stories.css', './css/dark.css', './css/city.css', './js/figure.js', './js/city.js',
  './js/store.js', './js/i18n.js', './js/data/i18n-en.js', './js/data/i18n-en-ads.js', './js/data/i18n-en-ads2.js', './js/data/i18n-en-ads3.js', './js/data/i18n-en-labels.js', './js/data/i18n-en-ui2.js', './js/data/i18n-en-sites.js', './js/data/i18n-en-books.js', './js/data/i18n-en-mags.js', './js/data/i18n-en-misc.js', './js/data/i18n-en-events.js', './js/data/i18n-en-stories.js', './js/data/i18n-en-bot.js', './js/data/i18n-en-chat.js', './js/data/i18n-en-c3.js', './js/data/i18n-en-health.js', './js/data/i18n-en-deal.js', './js/data/c3.js', './js/data/story.js', './js/data/bot-en.js','./js/data/traits.js', './js/data/amor-pools.js', './js/data/pools.js', './js/data/world.js', './js/data/photos.js', './js/data/mod-photos.js', './js/data/mods.js', './js/data/themes.js', './js/data/me-lines.js', './js/data/photo-texts.js', './js/data/life.js', './js/data/user-lines.js', './js/data/fant-interrupts.js','./js/data/places.js', './js/data/scenes.js', './js/data/episodes.js', './js/data/mags.js', './js/data/deephug.js', './js/data/hub.js', './js/data/flix.js', './js/data/health.js', './js/data/deal.js','./js/data/monia.js', './js/data/subcats.js', './js/data/effects.js', './js/data/emojis.js', './js/data/bot-rules.js', './js/data/clothes.js', './js/data/fiery.js','./js/bot.js', './js/gallery.js', './js/music.js','./js/data/system.js', './js/app/core.js', './js/app/home.js', './js/app/carmen-sites.js', './js/app/mag-station.js', './js/app/choise-fans.js', './js/app/sites.js', './js/app/sites2.js', './js/app/party-lia.js', './js/app/messages.js', './js/app/chat.js', './js/app/bot-reply.js', './js/app/bot-notes.js', './js/app/create.js', './js/app/me-monia.js', './js/app/monia-setup.js', './js/app/books.js', './js/app/olay-book.js', './js/app/books2.js', './js/app/labs-guide.js', './js/app/boot.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'
];
const IMG_CACHE = 'amor-stories-img';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== IMG_CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // yerel dÃ¼zenleme (yerel-duzenleme.bat, localhost): Ã¶nbellek yok, her ÅŸey diskten taze gelir
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return;
  if (url.pathname.includes('/tools/') || url.pathname.startsWith('/api/')) return;
  // ðŸŽ§ Music/ mp3'leri: tarayÄ±cÄ±nÄ±n kendi Ã¶nbelleÄŸi (parÃ§a parÃ§a istenir, burada saklanmaz)
  if (url.pathname.includes('/Music/')) return;

  // ðŸ–¼ï¸ Lara Gallery (js/gallery.js): albums.json her zaman aÄŸdan; fotoÄŸraflarÄ±n adÄ± deÄŸiÅŸmez, Ã¶nce Ã¶nbellek
  const gallery = url.pathname.includes('/lara-gallery/');
  if (gallery && url.pathname.endsWith('.json')) return;

  // Karakter ve mod fotoÄŸraflarÄ±: Ã¶nce Ã¶nbellek
  if (gallery || (url.origin === location.origin && (url.pathname.includes('/characters/') || url.pathname.includes('/mods/')))) {
    e.respondWith(caches.open(IMG_CACHE).then(async cache => {
      const hit = await cache.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok) cache.put(req, res.clone());
      return res;
    }));
    return;
  }

  if (url.origin === location.origin || url.host.endsWith('googleapis.com') || url.host.endsWith('gstatic.com')) {
    e.respondWith(caches.open(VERSION).then(async cache => {
      const hit = await cache.match(req, { ignoreSearch: true });
      const net = fetch(req).then(res => {
        if (res.ok || res.type === 'opaque') cache.put(req, res.clone());
        return res;
      }).catch(() => hit || (req.mode === 'navigate' ? cache.match('./index.html') : undefined));
      return hit || net;
    }));
  }
});
