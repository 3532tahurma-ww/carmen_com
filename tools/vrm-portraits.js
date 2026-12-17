// Amor Stories - VRoid portrait renderer (pilot mod "vroid" in js/data/mods.js)
// For every character of that mod: writes 3d-deneme/vroid/<key>/char.json from its traits, renders
// tools/vrm-viewer.html?shot=1&cam=face in headless Edge and saves 512 px PNGs to mods/vroid/<key>/
// (profil.png = the character's own expression, ifade-*.png = album). Then run tools/build-mods.ps1.
// No node on the machine: run with VS Code's Node:
//   $env:ELECTRON_RUN_AS_NODE=1; & "$env:LOCALAPPDATA\Programs\Microsoft VS Code\Code.exe" tools/vrm-portraits.js [key ...]
const fs = require('fs'), path = require('path'), os = require('os'), vm = require('vm'), http = require('http');
const { spawn } = require('child_process');

const ROOT = path.resolve(__dirname, '..'), MOD = 'vroid', SIZE = 512;
const SHOTS = [['profil', ''], ['ifade-1-mutlu', 'happy'], ['ifade-2-uzgun', 'sad'], ['ifade-3-kizgin', 'angry'], ['ifade-4-saskin', 'surprised']];

function modChars() {
  const ctx = { window: {} }; ctx.window.Stories = {}; ctx.Stories = ctx.window.Stories; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/data/mods.js'), 'utf8'), ctx);
  const m = ctx.Stories.MODS.find(x => x.id === MOD);
  if (!m) throw new Error(`mod "${MOD}" not found in js/data/mods.js`);
  const only = process.argv.slice(2);
  return m.characters.filter(c => !only.length || only.includes(c.key));
}

function serve() { // static server from the repo root (file:// can't fetch the VRM)
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png' };
  return new Promise(res => {
    const srv = http.createServer((req, rsp) => {
      const p = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
      if (!p.startsWith(ROOT)) { rsp.writeHead(403); return rsp.end(); }
      fs.stat(p, (e, st) => {
        if (e) { rsp.writeHead(404); return rsp.end(); }
        if (st.isDirectory()) { // listing (the viewer reads 3d-deneme/parts/ and anim/ from it)
          const items = fs.readdirSync(p).map(n => `<a href="${encodeURIComponent(n)}">${n}</a>`).join('\n');
          rsp.writeHead(200, { 'Content-Type': 'text/html' }); return rsp.end(items);
        }
        rsp.writeHead(200, { 'Content-Type': types[path.extname(p).toLowerCase()] || 'application/octet-stream' });
        fs.createReadStream(p).pipe(rsp);
      });
    }).listen(0, '127.0.0.1', () => res(srv));
  });
}

async function edge() {
  const exe = [`${process.env['ProgramFiles(x86)']}\\Microsoft\\Edge\\Application\\msedge.exe`, `${process.env.ProgramFiles}\\Microsoft\\Edge\\Application\\msedge.exe`].find(f => fs.existsSync(f));
  if (!exe) throw new Error('msedge.exe not found');
  const udd = fs.mkdtempSync(path.join(os.tmpdir(), 'amor-vrm-'));
  const proc = spawn(exe, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${udd}`, '--enable-unsafe-swiftshader', '--no-first-run', 'about:blank'], { stdio: 'ignore' });
  const portFile = path.join(udd, 'DevToolsActivePort');
  for (let i = 0; i < 100 && !fs.existsSync(portFile); i++) await sleep(200);
  const port = fs.readFileSync(portFile, 'utf8').split('\n')[0].trim();
  const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
  const ws = new WebSocket(targets.find(t => t.type === 'page').webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0; const wait = new Map();
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && wait.has(m.id)) { wait.get(m.id)(m); wait.delete(m.id); } };
  const send = (method, params = {}) => new Promise(res => { const i = ++id; wait.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
  const close = () => { try { ws.close(); proc.kill(); } catch { } setTimeout(() => fs.rmSync(udd, { recursive: true, force: true }), 1500); };
  return { send, close };
}
const sleep = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  const chars = modChars(), srv = await serve(), base = `http://127.0.0.1:${srv.address().port}`;
  const cdp = await edge(); let fails = 0;
  try {
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: SIZE, height: SIZE, deviceScaleFactor: 1, mobile: false });
    await cdp.send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
    for (const c of chars) {
      const cdir = path.join(ROOT, '3d-deneme', MOD, c.key), out = path.join(ROOT, 'mods', MOD, c.key);
      fs.mkdirSync(cdir, { recursive: true }); fs.mkdirSync(out, { recursive: true });
      fs.writeFileSync(path.join(cdir, 'char.json'), JSON.stringify({ id: `${MOD}-${c.key}`, name: c.name, male: false, traits: c.traits, colors: c.colors }, null, 1));
      for (const [file, ex] of SHOTS) {
        const url = `${base}/tools/vrm-viewer.html?shot=1&cam=face&char=/3d-deneme/${MOD}/${c.key}/char.json` + (ex ? `&ex=${ex}` : '');
        await cdp.send('Page.navigate', { url });
        let ok = false;
        for (let i = 0; i < 240 && !ok; i++) { // up to 2 min (17 MB VRM + parts)
          await sleep(500);
          const r = await cdp.send('Runtime.evaluate', { expression: 'document.title' });
          ok = r.result?.result?.value === 'ready';
        }
        if (!ok) { console.log(`  [FAIL] ${c.key}/${file}: viewer not ready`); fails++; continue; }
        const r = await cdp.send('Runtime.evaluate', { expression: "document.querySelector('canvas').toDataURL('image/png')" });
        const data = r.result?.result?.value || '';
        fs.writeFileSync(path.join(out, file + '.png'), Buffer.from(data.split(',')[1] || '', 'base64'));
        console.log(`  ${c.key}/${file}.png`);
      }
    }
  } finally { cdp.close(); srv.close(); }
  console.log(fails ? `${fails} shot(s) failed` : 'Done. Next: tools/build-mods.ps1');
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
