# Build tools, local server, deploy

**Files:** `sw.js`, `manifest.json`, `tools/*`, `*.bat`, `js/app/core.js` `💾 Sistem kaydı`.

## 🧯 Smoke test (`tools/smoke.ps1`, `duman-testi.bat`, 2026-12-02)
Pure PowerShell 5.1 (no node): headless Edge (`--remote-debugging-port=0`, port read from `<udd>\DevToolsActivePort`, throwaway `%TEMP%\amor-smoke-*` profile, deleted after) driven over CDP with `ClientWebSocket`. A test account is seeded via `Page.addScriptToEvaluateOnNewDocument` (`amor-stories:v2` = `{user:{name:'Smoke'}}`) so `authScreen` stays closed. Steps: boot errors (`Runtime.exceptionThrown` / `console.error` / `#bootErr` / login still open) → `#/dogrula` scrape (⚠️ summaries + lists; 💡 info checks ignored) → `#/duman` click `#smGo`, wait until hash is back on `#/duman`, scrape `.me-hist` → 💬 chat: `#/events/seans-dus` click `[data-evsntry]` (real chat with the teacher, no character needed), 9 typed messages (`#msgInput` + `input` event + `#composer.requestSubmit()`, TR as `\u` escapes so the file stays ASCII), each must get a `.msg.her` after the last `.msg.me` within 15 s; then first `#evQuick` chip must add to `#msgs`, `#statBtn` on → `#stCard` visible + non-empty, bubbles scanned for `undefined` / `NaN` / `[object ` / `null` / unfilled `{placeholder}`, JS errors in this phase collected separately (`$script:chatErr`); reports sends / replies / chip / slowest submit ms → failed file loads (`Log.entryAdded` network) for the whole run, except `fig:tph:` placeholders and `characters/` / `mods/` images (photos no longer used). Polls tolerate a blocked main thread (15 s evaluate timeout, retried) and report it as `[WARN] slow page … after <last hash>` (warning only, exit code unchanged). `-Quick` skips the sweep and the chat (~20 s; full run ~150 s), `-Show` prints full lists. Exit 0 clean / 1 problems / 2 could not run. Opened via `file://` (no `/api/*`, so `sysPush` can never write files). Bot replies are random, so the chat step is not deterministic; it checks that the flow works, not what is said.

## ⚡ Profiling the real chat (v1221)
No node on the machine: run scripts with VS Code's Node (`$env:ELECTRON_RUN_AS_NODE=1; & "$env:LOCALAPPDATA\Programs\Microsoft VS Code\Code.exe" script.js`, Node 24 with global `WebSocket` / `fetch`). Start Edge headless with `--remote-debugging-port=9333 --remote-allow-origins=* --user-data-dir=<new dir>` on `index.html`, then a CDP script: `Runtime.evaluate` to sign up (`[data-au="tab:up"]`, fill `.au-form` id / mail / pw / pw2 / ok, `requestSubmit`), click `[data-ob="next"]` until `[data-ob^="done:#/home"]`, open `#/events/seans-dus` and click `[data-evsntry]` (opens a real chat with the teacher), then per character append to `#msgInput` + dispatch `input` and time it with `performance.now()`; `Profiler.start/stop` gives self / inclusive time per function. Headless timings are noisy: run 2–3 times. A fresh `--user-data-dir` each run (old ones stay locked for a while).

## Service worker
`sw.js` `VERSION = 'amor-stories-vNNN'` — bump on EVERY change (project rule). `CORE` list must include every script in `index.html`; images cached on first view (`amor-stories-img`).

## Generated files (never hand-edit)
- `js/data/photos.js` ← `tools/build-photos.ps1` (characters/<set>/)
- `js/data/mod-photos.js` ← `tools/build-mods.ps1` (mods/<mod>/<char>/; profil.*, sahne.*/bg.*)
- Both via `fotograflari-guncelle.bat` (ask before running).
- `css/dark.css` ← `tools/build-dark.js` (style.css + stories.css + dark-base.css). Run: `$env:ELECTRON_RUN_AS_NODE=1; & "$env:LOCALAPPDATA\Programs\Microsoft VS Code\Code.exe" tools/build-dark.js` (ask first). Re-run whenever style.css/stories.css change colors.

## Local server (`tools/bot-server.ps1`)
- `bot-editoru.bat` → editor; `yerel-duzenleme.bat` → app with `/api/system`.
- 💾 System save (`sysCfg`, `sysPush`, `sysPull`, `adoptSystem`, `mergeMonia`): when on, user additions (events, places, scenarios, tags, cats/params, charFields, optional characters) are written to `js/data/system.js` → shipped to every device once (`S().sysSeen`).

## Deploy
GitHub Pages, branch main/root, `.nojekyll`. No tests/linter: verify by opening `index.html`.

## iOS Safari compatibility
Regex lookbehind `(?<=` / `(?<!` is a parse-time SyntaxError before iOS 16.4 → whole script dead, app blank (fixed v1092). Never use it; use `replace(…, '$1\u0001').split('\u0001')`. Also avoid other ES2022+ syntax (class static blocks, regex `v` flag). 🩺 `#bootErr` overlay (index.html head, v1093) prints boot errors / failed script loads on screen for phone debugging. Total JS ~14.3 MB parsed at startup (memory-heavy on iOS).

## 🔄 Fabrika ayarları (v1092)
Ben → ⚙️ Ayarlar, edit mode only: `#factoryReset` clears all `amor-stories*` localStorage keys + sessionStorage + Cache Storage, unregisters SWs, stubs `Store.save`, reloads to first launch.
