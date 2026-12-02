# Amor Stories - experimental: local image -> 3D shape with Hunyuan3D-2mini (no quota, no token).
# Runs in its own venv (Python 3.12 + PyTorch CUDA): %USERPROFILE%\hy3d\Scripts\python.exe
# Usage: <venv python> tools/local-3d.py <image.png> <out.glb>
# Low VRAM (4 GB): fp16 on GPU with staged offload (one sub-model on the GPU at a time), FlashVDM decoding, small
# chunks. If the GPU still runs out of memory (other programs using it: browser tabs with 3D, games...) it retries on
# the CPU (float32, very slow: 10+ min). HY3D_DEVICE=cpu forces the CPU.

import gc
import os
import sys
import time
from pathlib import Path

# weights already downloaded -> don't ask huggingface.co on every run (works offline, a few seconds faster)
if (Path.home() / ".cache" / "huggingface" / "hub" / "models--tencent--Hunyuan3D-2mini").is_dir():
    os.environ.setdefault("HF_HUB_OFFLINE", "1")

import torch
from PIL import Image

MODEL = os.environ.get("HY3D_MODEL", "tencent/Hunyuan3D-2mini")
SUB = os.environ.get("HY3D_SUB", "hunyuan3d-dit-v2-mini-turbo")
STEPS = int(os.environ.get("HY3D_STEPS", "5"))
OCTREE = int(os.environ.get("HY3D_OCTREE", "256"))


def is_oom(e):
    return isinstance(e, torch.OutOfMemoryError) or "out of memory" in str(e).lower()


def staged(pipe):
    """Manual offload (hy3dgen's own CPU offload breaks its scheduler): only one sub-model on the GPU at a time.
    image encoder (~0.6 GB) for encode_cond, DiT (~1.2 GB) for the diffusion steps, VAE (~0.4 GB) for decoding."""
    gpu, cpu = torch.device("cuda"), torch.device("cpu")
    pipe.model.to(gpu)
    pipe.device = gpu  # tensors are created on the GPU; vae / conditioner wait on the CPU
    enc, exp = pipe.encode_cond, pipe._export
    peak = lambda: f"{torch.cuda.max_memory_allocated() / 2**30:.1f} GB"

    def encode_cond(*a, **k):
        pipe.model.to(cpu)  # encoding is the peak (DINOv2 activations): nothing else on the GPU
        torch.cuda.empty_cache()
        pipe.conditioner.to(gpu)
        try:
            return enc(*a, **k)
        finally:
            pipe.conditioner.to(cpu)
            torch.cuda.empty_cache()
            print(f"  goruntu kodlandi (VRAM tepe {peak()})", flush=True)
            torch.cuda.reset_peak_memory_stats()
            pipe.model.to(gpu)

    def export(*a, **k):
        print(f"  sekil adimlari bitti (VRAM tepe {peak()}), ag cikariliyor...", flush=True)
        pipe.model.to(cpu)
        torch.cuda.empty_cache()
        torch.cuda.reset_peak_memory_stats()
        pipe.vae.to(gpu)
        try:
            return exp(*a, **k)
        finally:
            pipe.vae.to(cpu)
            torch.cuda.empty_cache()

    pipe.encode_cond, pipe._export = encode_cond, export


def generate(img, device, dtype):
    from hy3dgen.shapegen import Hunyuan3DDiTFlowMatchingPipeline
    # loaded on the CPU; staged() moves only the needed sub-model to the GPU
    pipe = Hunyuan3DDiTFlowMatchingPipeline.from_pretrained(MODEL, subfolder=SUB, use_safetensors=True, device="cpu", dtype=dtype)
    if device == "cuda":
        staged(pipe)
    else:
        pipe.to(dtype=dtype)  # the VAE checkpoint stays fp16 otherwise (Float / Half mismatch on the CPU)
    try:
        if "turbo" in SUB:
            pipe.enable_flashvdm(topk_mode="merge")
        print("Model yuklendi, uretiliyor...", flush=True)
        return pipe(image=img, num_inference_steps=STEPS, octree_resolution=OCTREE, num_chunks=4000,
                    generator=torch.manual_seed(1234), output_type="trimesh")[0]
    finally:
        del pipe
        gc.collect()
        if torch.cuda.is_available():
            torch.cuda.empty_cache()


def main(src, dst):
    from hy3dgen.shapegen import FloaterRemover, DegenerateFaceRemover

    t = time.time()
    img = Image.open(src).convert("RGBA")
    tries = [("cpu", torch.float32)]
    if torch.cuda.is_available() and os.environ.get("HY3D_DEVICE") != "cpu":
        tries.insert(0, ("cuda", torch.float16))
    mesh = None
    for device, dtype in tries:
        print(f"Model yukleniyor ({'GPU' if device == 'cuda' else 'CPU, yavas'}; ~1 dk; 'Model path not exists' mesaji normal, onbellekten yukler)...", flush=True)
        try:
            mesh = generate(img, device, dtype)
            break
        except Exception as e:
            if device == "cuda" and is_oom(e):
                print("GPU bellegi yetmedi (baska programlar ekran kartini kullaniyor olabilir: 3D sekmeleri, oyunlar). CPU ile devam ediliyor...", flush=True)
                continue
            raise
    mesh = DegenerateFaceRemover()(FloaterRemover()(mesh))
    mesh.export(dst)
    vram = f", VRAM tepe {torch.cuda.max_memory_allocated() / 2**30:.1f} GB" if torch.cuda.is_available() else ""
    print(f"Tamam: {dst} ({len(mesh.faces)} ucgen, {time.time() - t:.0f} sn{vram})")


if __name__ == "__main__":
    if len(sys.argv) < 3:
        sys.exit("Kullanim: python tools/local-3d.py <resim.png> <cikti.glb>")
    main(sys.argv[1], sys.argv[2])
