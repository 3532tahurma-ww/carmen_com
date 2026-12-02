/*
 * Mixamo → Carmen VRM viewer: downloads a curated list of animations with YOUR logged-in Mixamo session.
 *
 * How to use
 *   1. Open https://www.mixamo.com in your browser and log in (free Adobe account).
 *   2. Press F12 → Console tab. (Edge / Chrome may ask you to type "allow pasting" first.)
 *   3. Paste this whole file and press Enter. Allow "multiple downloads" if the browser asks.
 *   4. Files land in your Downloads folder, usually under Mixamo's own names (the storage blocks the renamed blob download).
 *      Move the .fbx files to 3d-deneme/anim/.
 *   5. Open tools/vrm-viewer.html — the list groups them by category ("Kategori - " prefix, else guessed from the name).
 *
 * Runs only in your browser with your own session; nothing is sent anywhere else.
 * Export settings: FBX Binary, Without Skin, 30 fps, no keyframe reduction; walk / run "In Place" when Mixamo supports it.
 * Mixamo has no public API: this uses the same endpoints as the website. Each step is logged; failures are listed at the end.
 */
(async () => {
  // [category, search text]: the first search result whose name matches best is taken
  const LIST = [
    ['Bekle', 'Idle'], ['Bekle', 'Happy Idle'], ['Bekle', 'Breathing Idle'], ['Bekle', 'Bored'], ['Bekle', 'Looking Around'],
    ['Bekle', 'Weight Shift'], ['Bekle', 'Standing Idle'], ['Bekle', 'Female Standing Pose'],
    ['Yuru', 'Female Walk'], ['Yuru', 'Catwalk Walk'], ['Yuru', 'Happy Walk'], ['Yuru', 'Sad Walk'], ['Yuru', 'Walking Backwards'],
    ['Yuru', 'Running'], ['Yuru', 'Jogging'],
    ['Otur', 'Sitting Idle'], ['Otur', 'Stand To Sit'], ['Otur', 'Sit To Stand'], ['Otur', 'Sitting Talking'], ['Otur', 'Sitting Laughing'],
    ['Otur', 'Sitting Clap'], ['Otur', 'Laying Idle'], ['Otur', 'Kneeling Idle'],
    ['Duygu', 'Waving'], ['Duygu', 'Blow A Kiss'], ['Duygu', 'Laughing'], ['Duygu', 'Crying'], ['Duygu', 'Angry'], ['Duygu', 'Bashful'],
    ['Duygu', 'Clapping'], ['Duygu', 'Cheering'], ['Duygu', 'Excited'], ['Duygu', 'Thankful'], ['Duygu', 'Surprised'], ['Duygu', 'Thinking'],
    ['Duygu', 'Shrugging'], ['Duygu', 'Talking'], ['Duygu', 'Agreeing'], ['Duygu', 'Disappointed'], ['Duygu', 'Yawn'],
    ['Poz', 'Texting While Standing'], ['Poz', 'Standing Arms Crossed'], ['Poz', 'Hand On Hip'], ['Poz', 'Jumping'], ['Poz', 'Stretching'],
    ['Dans', 'Hip Hop Dancing'], ['Dans', 'Salsa Dancing'], ['Dans', 'Belly Dancing'], ['Dans', 'Swing Dancing'], ['Dans', 'Rumba Dancing'],
    ['Dans', 'Silly Dancing'], ['Dans', 'House Dancing'], ['Dans', 'Wave Hip Hop Dance'], ['Dans', 'Jazz Dancing']
  ];
  const INPLACE = new Set(['Yuru']);
  const API = 'https://www.mixamo.com/api/v1';
  const token = localStorage.getItem('access_token');
  if (!token) return console.error('Mixamo: not logged in (no access_token). Log in on mixamo.com and run again.');
  const H = { Authorization: 'Bearer ' + token, 'X-Api-Key': 'mixamo2', 'Content-Type': 'application/json' };
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const api = async (path, opt = {}) => {
    const r = await fetch(API + path, { ...opt, headers: H });
    if (!r.ok) throw new Error(`${r.status} ${path}`);
    return r.json();
  };

  // character to export on (no skin is exported; only its proportions shape the motion)
  let character = null;
  try { character = (await api('/characters/primary')).primary_character_id; } catch (e) { console.warn('primary character lookup failed:', e.message); }
  if (!character) character = prompt('Mixamo character id bulunamadi. Network sekmesinde "characters/<id>" isteginden kopyalayip yapistir:');
  if (!character) return console.error('Mixamo: no character id, stopped.');
  console.log('Mixamo: character', character, '-', LIST.length, 'animations');

  const norm = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const done = new Set(), fails = []; let ok = 0;
  for (const [cat, query] of LIST) {
    try {
      const res = (await api(`/products?page=1&limit=24&order=&type=Motion&query=${encodeURIComponent(query)}`)).results || [];
      const pick = res.find(p => norm(p.description || p.name) === norm(query)) || res.find(p => norm(p.description || p.name).includes(norm(query))) || res[0];
      if (!pick) { fails.push(query + ' (not found)'); continue; }
      if (done.has(pick.id)) { console.log('skip duplicate', query); continue; }
      done.add(pick.id);
      const prod = await api(`/products/${pick.id}?similar=0&character_id=${character}`), g = prod.details.gms_hash;
      const inplace = INPLACE.has(cat) && !!prod.details.supports_inplace;
      const body = {
        character_id: character, product_name: prod.description || prod.name, type: 'Motion',
        gms_hash: [{ 'model-id': g['model-id'], mirror: false, trim: g.trim, overdrive: 0, params: (g.params || []).map(p => p[1]).join(','), 'arm-space': g['arm-space'], inplace }],
        preferences: { format: 'fbx7', skin: 'false', fps: '30', reducekf: '0' }
      };
      await api('/animations/export', { method: 'POST', body: JSON.stringify(body) });
      let st;
      for (let i = 0; i < 60; i++) { await sleep(1500); st = await api(`/characters/${character}/monitor`); if (st.status !== 'processing') break; }
      if (!st || st.status !== 'completed') { fails.push(query + ' (export ' + (st && st.status) + ')'); continue; }
      const name = `${cat} - ${(prod.description || prod.name).replace(/[\\/:*?"<>|]/g, '')}.fbx`;
      try { // blob keeps our file name; fall back to the direct link if the storage blocks CORS
        const blob = await (await fetch(st.job_result)).blob(), a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 10000);
      } catch { const a = document.createElement('a'); a.href = st.job_result; a.download = name; a.click(); }
      console.log('✔', name); ok++;
      await sleep(1200);
    } catch (e) { fails.push(query + ' (' + e.message + ')'); console.warn('✘', query, e.message); }
  }
  console.log(`Mixamo: done, ${ok} / ${LIST.length} downloaded.`);
  if (fails.length) console.warn('Failed:\n' + fails.join('\n'));
})();
