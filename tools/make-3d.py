# Amor Stories - experimental 3D model generator (does not touch the app)
# Picks a random photo from characters/<set>/ (or characters/<set>/photos/); if that folder
# is gone, draws a random app figure via headless Edge (tools/fig-export.html). Sends it to the Hunyuan3D-2 Hugging Face Space and saves the .glb + a viewer page
# into 3d-deneme/<set>/.
# Usage: python tools/make-3d.py [set-name]
# Optional: set HF_TOKEN env var for a larger free GPU quota.

import base64
import os
import random
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from gradio_client import Client, handle_file

SPACE = os.environ.get("HY3D_SPACE", "tencent/Hunyuan3D-2")
TRELLIS_SPACE = os.environ.get("TRELLIS_SPACE", "trellis-community/TRELLIS")
ROOT = Path(__file__).resolve().parent.parent
CHAR_DIR = next(
    (p for p in (ROOT / "characters", ROOT.parent / "Carmen-fotolar" / "characters") if p.is_dir()),
    ROOT / "characters",
)
OUT_DIR = ROOT / "3d-deneme"
EXTS = {".jpg", ".jpeg", ".png", ".webp"}


def list_photos(set_dir):
    files = []
    for d in (set_dir, set_dir / "photos"):
        if d.is_dir():
            files += [f for f in d.iterdir() if f.suffix.lower() in EXTS]
    return files


def pick_photo(arg):
    p = Path(arg) if arg else None
    if p and p.is_file():
        return p.stem, p
    if p and p.is_dir() and (p / "view0.png").is_file():
        return p.name, p / "view0.png"  # views already drawn (Carmen Studio)
    if p and p.is_dir():
        photos = list_photos(p)
        if photos:
            return p.name, random.choice(photos)
    if not CHAR_DIR.is_dir():
        return render_figure(arg)
    set_name = arg
    sets = [d for d in CHAR_DIR.iterdir() if d.is_dir()]
    if set_name:
        sets = [d for d in sets if d.name.lower() == set_name.lower()]
        if not sets:
            sys.exit(f"Karakter bulunamadi: {set_name}")
    random.shuffle(sets)
    for s in sets:
        photos = list_photos(s)
        if photos:
            return s.name, random.choice(photos)
    sys.exit("Hic fotograf bulunamadi.")


# view0 = A-pose front (3D shape + paint + rig), side, back, other side, view4 = A-pose from behind (back paint)
# same character; A-pose (figure.js 'apose' / 'apose-back'): arms ~45 deg away from the body -> riggable mesh
VIEWS = "apose:1,sidestand:1,back:1,sidestand:-1,apose-back:1"
EDGE = Path(os.environ.get("ProgramFiles(x86)", r"C:\Program Files (x86)")) / "Microsoft/Edge/Application/msedge.exe"


def render_figure(seed=""):
    """Draws a random app figure (tools/fig-export.html) with headless Edge -> transparent PNG."""
    url = (ROOT / "tools" / "fig-export.html").as_uri() + f"?views={VIEWS}" + (f"&seed={seed}" if seed else "")
    tmp = Path(tempfile.mkdtemp())
    out = subprocess.run([str(EDGE), "--headless", "--disable-gpu", "--allow-file-access-from-files",
                          f"--user-data-dir={tmp}", "--virtual-time-budget=8000", "--dump-dom", url],
                         capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=120).stdout
    ms = re.findall(r"(\w+)\|(\d+)\|data:image/png;base64,([A-Za-z0-9+/=]+)", out)
    if not ms:
        sys.exit("Figur cizilemedi (Edge ciktisinda PNG yok).")
    name = "figur-" + ms[0][0]
    d = OUT_DIR / name
    d.mkdir(parents=True, exist_ok=True)
    for _, i, data in ms:
        (d / f"view{i}.png").write_bytes(base64.b64decode(data))
    png = d / "figur.png"
    shutil.copy(d / "view0.png", png)
    return name, png


def find_glb(result):
    items = result if isinstance(result, (list, tuple)) else [result]
    for it in items:
        path = it.get("value") or it.get("path") if isinstance(it, dict) else it
        if isinstance(path, str) and path.lower().endswith(".glb") and os.path.exists(path):
            return path
    return None


def write_viewer(glb_path, photo, name):
    data = base64.b64encode(glb_path.read_bytes()).decode()
    html = f"""<!doctype html>
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>3D - {name}</title>
<script type="module" src="https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js"></script>
<style>body{{margin:0;display:flex;height:100vh;background:#1b1b22;color:#eee;font-family:sans-serif}}
model-viewer{{flex:1;height:100%}}aside{{width:260px;padding:16px}}img{{width:100%;border-radius:8px}}</style>
</head><body>
<model-viewer src="data:model/gltf-binary;base64,{data}" camera-controls auto-rotate shadow-intensity="1" exposure="1"></model-viewer>
<aside><h3>{name}</h3><img src="{photo.name}"><p>Kaynak: {photo.name}</p></aside>
</body></html>"""
    (glb_path.parent / "index.html").write_text(html, encoding="utf-8")


def connect(space):
    tok = os.environ.get("HF_TOKEN") or None
    tf = Path.home() / ".cache" / "huggingface" / "token"
    if not tok and tf.is_file():
        tok = tf.read_text(encoding="utf-8").strip() or None
    try:
        return Client(space, token=tok)
    except TypeError:
        return Client(space, hf_token=tok)


def file_path(x):
    if isinstance(x, dict):
        x = x.get("image", x)
        x = x.get("path") if isinstance(x, dict) else x
    return x


def gen_trellis(photo):
    """TRELLIS: textured GLB (session based). With view*.png next to the photo -> multi-image mode."""
    client = connect(TRELLIS_SPACE)
    client.predict(api_name="/start_session")
    pre = file_path(client.predict(image=handle_file(str(photo)), api_name="/preprocess_image"))
    # multi-view only with TRELLIS_MULTI=1: figure.js turns the head to the camera in side/back poses,
    # which breaks the face geometry; colors come from recolor-3d.py anyway (views -> palette)
    views = sorted(photo.parent.glob("view*.png")) if os.environ.get("TRELLIS_MULTI") == "1" else []
    multi = []
    if len(views) > 1:
        print(f"  Coklu goruntu: {len(views)} gorunum")
        # the Space picks the mode from its tab state: /lambda_1 = multi-image tab selected
        client.predict(api_name="/lambda_1")
        gal = client.predict(images=[{"image": handle_file(str(v)), "caption": None} for v in views],
                             api_name="/preprocess_images")
        multi = [{"image": handle_file(file_path(g)), "caption": None} for g in gal]
    result = client.predict(image=handle_file(pre), multiimages=multi, seed=random.randint(0, 2**31 - 1),
                            ss_sampling_steps=25, slat_sampling_steps=25, multiimage_algo="stochastic",
                            mesh_simplify=0.9, texture_size=2048, api_name="/generate_and_extract_glb")
    return find_glb(result), result


LOCAL_PY = Path(os.environ.get("HY3D_VENV", Path.home() / "hy3d")) / "Scripts" / "python.exe"


def gen_local(photo):
    """Hunyuan3D-2mini on this PC (tools/local-3d.py in its own venv): no quota, no token."""
    if not LOCAL_PY.is_file():
        raise RuntimeError(f"yerel ortam yok ({LOCAL_PY})")
    dst = Path(tempfile.mkdtemp()) / "model.glb"
    r = subprocess.run([str(LOCAL_PY), str(ROOT / "tools" / "local-3d.py"), str(photo), str(dst)],
                       env={**os.environ, "PYTHONIOENCODING": "utf-8"})
    if r.returncode or not dst.is_file():
        raise RuntimeError(f"yerel uretim basarisiz (kod {r.returncode})")
    return str(dst), None


def gen_hunyuan(photo):
    """Hunyuan3D-2: textured if the Space supports it, otherwise shape only."""
    client = connect(SPACE)
    try:
        result = client.predict(image=handle_file(str(photo)), api_name="/generation_all")
    except Exception as e:
        print(f"  Dokulu uretim basarisiz ({e}); sadece sekil deneniyor...")
        result = client.predict(image=handle_file(str(photo)), api_name="/shape_generation")
    return find_glb(result), result


def main():
    name, photo = pick_photo(sys.argv[1] if len(sys.argv) > 1 else "")
    print(f"Karakter: {name}\nFoto: {photo}\nUretiliyor (birkac dakika surebilir)...")

    src = None
    # local first (no quota); shape only is enough (recolor-3d.py paints it), then the Spaces as fallback
    for label, fn in (("Yerel Hunyuan3D-2mini", gen_local), ("Hunyuan3D-2", gen_hunyuan), ("TRELLIS", gen_trellis)):
        print(f"- {label} deneniyor...")
        try:
            src, result = fn(photo)
            if src:
                print(f"  {label} basarili.")
                break
            print(f"  {label}: GLB bulunamadi. Donen sonuc: {result}")
        except Exception as e:
            print(f"  {label} basarisiz: {e}")
    if not src:
        sys.exit("Hicbir servis model uretemedi (kota dolmus olabilir; HF_TOKEN ayarlayip tekrar dene).")

    out = OUT_DIR / name
    out.mkdir(parents=True, exist_ok=True)
    glb = out / "model.glb"
    shutil.copy(src, glb)
    if photo.parent != out:
        shutil.copy(photo, out / photo.name)
    write_viewer(glb, photo, name)
    if list(out.glob("view*.png")):
        print("- Boyaniyor (palet + yuz + anime shader)...")
        subprocess.run([sys.executable, str(ROOT / "tools" / "recolor-3d.py"), str(out)])
    print(f"\nTamam: {glb} ({glb.stat().st_size // 1024} KB)\nGoruntule: {out / 'index.html'}")
    if os.environ.get("STUDIO") != "1":
        os.startfile(out / "index.html")


if __name__ == "__main__":
    main()
