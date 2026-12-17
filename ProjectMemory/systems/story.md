# 📜 Hikâye Modu (v1172 → v1173 GTA tarzı)

**Files:** `js/data/story.js` (`Stories.STORY`), `js/app.js` section `/* ---------- 📜 Hikâye Modu` (before `Başlat`), `js/city.js` (📜 quest block before `enterB`), proposal `proposals/hikaye-modu.md`.

## Separation rule
Story scenes / quests are their own data. They never appear in `Stories.SCENES`, `Stories.EPISODES`, ⚡ shortcuts, the event picker or `ideaOffer`. They are listed (read-only lessons) in CarmenEvents → 📜 Hikâye.

## Flow (v1173, GTA-like)
1. Quest log: Ben → 📜 Hikâyeler (v1287; was Ben → 🗺️ Görevler), `hkQuestCard` under the cover cards in `meStories` (`#hkLog`) (track `#/hikaye/t-<id>` → city; `#/hikaye/go` → city or current scene). Home: c3Sugs card. No standalone panel anymore (`#/hikaye` → `#/me/hikaye`). 📜 v1286: Ben → Hikâyeler tab (`#/me/hikaye`, `meStories`) lists stories as cover cards (`icons/hikaye-1-kapak.jpg`; full poster `icons/carmen-kapak.png`) with progress + Devam et.
2. City: `api.quest(h)` = `hkCity` → markers `{ k, ic, t, tr, ok, hn }` + hud. city.js draws a yellow 📜 diamond on `PL[k]` (tracked: light beam + name tag, off-screen edge arrow), top pill `#ctQuest` (tap → route `walkTo` + `me.enter`). Trigger: entering the building (`enterB` → `qTry`) or, for areas, coming within 90 of the marker. `api.questIn(k, h)` = `hkCityIn`: checks hour window `h: [from, to]` (wraps midnight; `hn` = hint), advances `at[q]`, starts the next `sc` step (`hkStart`).
3. Chat: `hkStart(sid)` creates the story characters as real chars (`hkChar`: `blankChar` + `hkPic` photo set + 🧍 `hkLook` look from `CHARS.<id>.look` (story.js `LOOKS`: traits / colors / outfit; v1274; v1275: fixed — look traits enforced on every load via boot `hkSync()`, colors / outfit rewritten when the look changes, `c.hkLook` signature), `c.story = id`, `src: 'hikaye'`), opens their thread (`hkThread`: 1 person → `t.hk` thread "📜 Hikâye", 2+ → group `gsrc: 'hikaye'`), sets `th.site = { k: 'hk', sid, qid, q (cloned steps), i, out[], wait, ev, end, chain }`.
4. `SITE_CHAT.hk` (bar / say null / act / open): renderChat calls `open` 400 ms after draw → `hkPlay` → `siteApi.flow(peek, take, done)` (new): pushes `out[0]` with typing dots (her) or reading delay (sys / me), stops if the chat is left (message stays queued). `hkFill` expands `when`, applies `fx` (sys note "💗 Marte +1 · ✨ Kıvılcım"), stops at choice (`wait` → bar buttons `pick`), event offer (`ev` → bar button starts the real event via `api.events([evFind(title)])`, then ▸ Devam) or end (`hkEnd`: marks scene, advances quest, pays `bankAdd`, chain to the next `sc` step automatically after 1.8 s or via bar button).
5. renderChat site-bar container also allowed for group threads when `th.site.k === 'hk'`.
7. Self-contained events (v1176): `{ev, x, a, h, r}` → bar button pushes an event card message (`from: 'me'`, `ev`, `evc`, `hk: 1`, no writeEvents → no bot reply, place flow, scene, interrupts) then `r` lines + effects. Typing during a scene: `send` → `hkSay` (CHARS.hold reply via `out`, then `hkPlay`), no botReply / autoScene; `writeEvents` blocked while `hkOn()`.
6. Isolation (v1175): while `hkOn()` (renderChat: active hk site) → `actStep` no-op (story event offers never open / break 🎬 SCENES), ⚡ quick bar, 💡 Lia, 🔮 tahmin and `ideaOffer` hidden / off; they return when the scene ends.

## Content (v1177)
- Prolog + Bölüm I (p1–p3, i1–i5; 10 scenes) and Bölüm II (ii1–ii9; 14 scenes; Clara / Viola / Liberta / Alisa). Bölüm III `soon`.
- Bölüm II: `cap: 5`, `capc` new chars 4 (`hkCap` → `{ n, per }`). Options can be gated with `w` (`hkVis`), e.g. Vize Gecesi ending choices by heat; at least one ungated option must exist.
- Non-character speakers (e.g. `'Andrés'`) render as sys "🗨️ Name: “…”".

## Data (`Stories.STORY`)
- `CHARS{id: {n, age, ic, role, col, pers[], talk, about, heat, knot, set?}}` (all 18+).
- `HEAT[[name, icon]]` 0–6; affinity 0–10. `CH[{id, n, t, ic, sub, cap, soon}]` (`cap` = max heat by `h`; `hm` ignores it).
- `QUESTS[{id, ch, ic, t, who, pay, need[], steps[{go, t, h?, hn?} | {sc}], d, story}]`.
- `SCENES{id: {ic, t, who[], at, time, bg, s[steps]}}`. Steps: `['n'|'m'|'cut'|<charId>, text]` (a speaker not in the thread becomes a sys "🗨️ Ad: “…”" line), `{q, o:[{x, a, h, hm, f, r}]}`, `{when:{f}|{h:[id,n]}|{a:[id,n]}, s, e}`, `{fx}`, `{ev: 'System.js title', x: 'bar text'}`.

## State `S().user.story`
`{done{q: ts}, at{q: stepIndex}, sc{scene: ts}, aff{}, heat{}, flags{}, pics{id: setId}, ids{id: charId}, track, live (thread id)}`.

## CarmenEvents
`#/events/hikaye` `renderEventsStory` (chapters → quests → city steps + scene cards), `#/events/hk-<sid>` `renderEventsStoryScene` (place, who, start building, choices with effects, event offers, full text always open since v1174: choice branches, `when` branches and event offers nested). Top card + SITE_NAV tab 📜 Hikâye.

## Gotchas
- Don't write `''` inside JS strings through PowerShell double-quoted strings (v1173 broke story.js once).
- Building markers never fire by proximity (player spawns at `benim`, P1's target).

## Adding a chapter
Add `CH` entry (`cap`), quests with `ch` and go/sc steps (city keys: city.js `BLD` / `AREAS`), scenes `hk_*`; update book chapter + news; bump sw.
