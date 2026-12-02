# Carmen Studio - local server (127.0.0.1 only). Started by carmen-studio.bat.
# Serves the project folder (carmen-studio.html, js/, 3d-deneme/...) and a small API:
#   POST /api/vrm       {name, char, thumb} -> writes 3d-deneme/<name>/char.json + figur.png; the VRM viewer renders it (no AI)
#   POST /api/generate  {name, char, views: [5 PNG data URLs]} -> old AI path: writes 3d-deneme/<name>/ and runs tools/make-3d.py on it
#   GET  /api/job?id=   -> {state: queued|running|done|error, log, model}
#   GET  /api/models    -> generated models (newest first)
#   POST /api/save?model=&file=rig.json|duzeltme.bin|char.json -> saves into the model folder, rebuilds its index.html
# One generation at a time (the GPU is small); the rest wait in line.

import base64
import json
import os
import re
import subprocess
import sys
import threading
import unicodedata
import uuid
import webbrowser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "3d-deneme"
PORT = int(os.environ.get("STUDIO_PORT", "8765"))
SAVE_FILES = {"rig.json", "duzeltme.bin", "char.json"}
JOBS = {}
GPU = threading.Lock()


def safe_name(s):
    s = unicodedata.normalize("NFKD", s.replace("ı", "i").replace("İ", "I")).encode("ascii", "ignore").decode()
    s = re.sub(r"[^A-Za-z0-9_-]+", "-", s).strip("-")[:40]
    return s or "karakter"


def model_dir(name):
    d = (OUT / safe_name(name)).resolve()
    if d.parent != OUT.resolve():
        raise ValueError("gecersiz model")
    return d


def vrm_url(name):
    return f"/tools/vrm-viewer.html?char=/3d-deneme/{name}/char.json"


def run_job(jid, folder):
    job = JOBS[jid]
    with GPU:
        job["state"] = "running"
        env = {**os.environ, "STUDIO": "1", "PYTHONIOENCODING": "utf-8", "HF_HUB_DISABLE_PROGRESS_BARS": "1"}
        p = subprocess.Popen([sys.executable, str(ROOT / "tools" / "make-3d.py"), str(folder)], cwd=ROOT, env=env,
                             stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, encoding="utf-8", errors="replace")
        for line in p.stdout:
            if "UserWarning" in line or "python_variable_indexing" in line or line.startswith(("non-tuple", "instead of", "either in")):
                continue
            job["log"].append(line.rstrip())
            del job["log"][:-200]
        p.wait()
        ok = p.returncode == 0 and (folder / "index.html").is_file() and (folder / "model-boya.glb").is_file()
        job["state"] = "done" if ok else "error"


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=str(ROOT), **k)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, fmt, *args):
        if "/api/job" not in (args[0] if args else ""):
            super().log_message(fmt, *args)

    def send_json(self, obj, code=200):
        b = json.dumps(obj).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(b)))
        self.end_headers()
        self.wfile.write(b)

    def body(self):
        return self.rfile.read(int(self.headers.get("Content-Length", 0)))

    def do_GET(self):
        u = urlparse(self.path)
        q = parse_qs(u.query)
        if u.path == "/api/job":
            job = JOBS.get(q.get("id", [""])[0])
            return self.send_json(job if job else {"state": "error", "log": ["is bulunamadi"]}, 200 if job else 404)
        if u.path == "/api/models":
            items = []
            if OUT.is_dir():
                for d in sorted(OUT.iterdir(), key=lambda p: p.stat().st_mtime, reverse=True):
                    old, char = (d / "index.html").is_file(), (d / "char.json").is_file()
                    if d.is_dir() and (old or char):
                        base = "/3d-deneme/" + d.name
                        items.append({"name": d.name, "viewer": base + "/index.html" if old else "", "vrm": vrm_url(d.name) if char else "",
                                      "thumb": base + "/figur.png" if (d / "figur.png").is_file() else "",
                                      "rig": (d / "rig.json").is_file(), "char": (d / "char.json").is_file()})
            return self.send_json(items)
        return super().do_GET()

    def do_POST(self):
        u = urlparse(self.path)
        q = parse_qs(u.query)
        try:
            if u.path == "/api/generate":
                data = json.loads(self.body())
                folder = model_dir(data.get("name") or "karakter")
                folder.mkdir(parents=True, exist_ok=True)
                views = data.get("views") or []
                if len(views) < 5:
                    raise ValueError("5 gorunum gerekli")
                for i, v in enumerate(views):
                    (folder / f"view{i}.png").write_bytes(base64.b64decode(v.split(",", 1)[1]))
                (folder / "figur.png").write_bytes((folder / "view0.png").read_bytes())
                (folder / "char.json").write_text(json.dumps(data.get("char") or {}, ensure_ascii=False), encoding="utf-8")
                for f in ("rig.json", "duzeltme.bin"):  # new shape -> old rig / fixes no longer match
                    (folder / f).unlink(missing_ok=True)
                jid = uuid.uuid4().hex[:10]
                JOBS[jid] = {"state": "queued", "log": [], "model": folder.name}
                threading.Thread(target=run_job, args=(jid, folder), daemon=True).start()
                return self.send_json({"id": jid, "model": folder.name})
            if u.path == "/api/vrm":
                data = json.loads(self.body())
                folder = model_dir(data.get("name") or "karakter")
                folder.mkdir(parents=True, exist_ok=True)
                (folder / "char.json").write_text(json.dumps(data.get("char") or {}, ensure_ascii=False), encoding="utf-8")
                if data.get("thumb"):
                    (folder / "figur.png").write_bytes(base64.b64decode(data["thumb"].split(",", 1)[1]))
                return self.send_json({"model": folder.name, "vrm": vrm_url(folder.name)})
            if u.path == "/api/save":
                folder = model_dir(q.get("model", [""])[0])
                name = q.get("file", [""])[0]
                if name not in SAVE_FILES or not folder.is_dir():
                    raise ValueError("izin verilmeyen dosya")
                (folder / name).write_bytes(self.body())
                if name != "char.json":
                    subprocess.run([sys.executable, str(ROOT / "tools" / "recolor-3d.py"), str(folder), "--viewer"], cwd=ROOT,
                                   env={**os.environ, "PYTHONIOENCODING": "utf-8"}, capture_output=True)
                return self.send_json({"ok": True})
        except Exception as e:
            return self.send_json({"error": str(e)}, 400)
        self.send_json({"error": "bilinmeyen istek"}, 404)


if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    srv = ThreadingHTTPServer(("127.0.0.1", PORT), Handler)
    url = f"http://127.0.0.1:{PORT}/carmen-studio.html"
    print(f"Carmen Studio: {url}  (kapatmak icin bu pencereyi kapat)")
    if os.environ.get("STUDIO_NO_BROWSER") != "1":
        threading.Timer(0.6, webbrowser.open, (url,)).start()
    srv.serve_forever()
