# Adult Game (#/oyun)

> ⛔ v1159: 🎮 CarmenPlay removed — not in `netSites`, no `SITE_NAV.oyun`, route `oyun` → `#/home`, Fiery Passions tracks dropped from music.js. Game code below is dead (kept so `psData` / `fpData` / Kademeli Eğlence refs don't break).

**Files:** app.js `🎮 Adult Game` (~L3733–4566), `js/data/fiery.js` (`Stories.FIERY`).

- `renderGames` menu.
- 🗂️ Problematic Subjects (`ps*`, #/oyun/ps, /play): office, 5 ladies per day, short dialog trees (`psMessage/psReply`, nodes `a/b`), scoring `psScore`, unlocks, tiered positions `PS_POS` (bronze→diamond), cutscenes `psScene`, tone by personality `psTone`. Also 🪜 Kademeli Eğlence (`th.kd`) in chats.
- 🔥 Fiery Passions (`fp*`, #/oyun/fp, /play): village sandbox visual novel. Day = 4 slots, week days, affection `fpAff`, moves `fpMove`, passion scenes (`fpPassStart/Done`), typewriter `fpType`, sfx/music, `fpAdopt`/`fpChat` bring characters into normal chats. Data/scenes in fiery.js (all characters 18+).
- Oyun Kitabı chapter (~L15225).

## 🎮 CarmenStation (v1188)
Yeni oyunlar artık `#/station` mağazasında (`CST_GAMES`); ilk oyun 🌱 Meisove Bahçesi & Bar (`gdn*`). Ayrıntı systems/sites.md. Oyun Kitabı'nın son bölümü 🌱 Meisove Bahçesi & Bar (`BOOKS.find(id 'oyun').chapters.push` `BOOK_VOLS`'tan hemen önce).
