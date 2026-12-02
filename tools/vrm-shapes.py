"""Add body shape keys (glTF morph targets) to a VRoid VRM 1.0 model.

    python tools/vrm-shapes.py [in.vrm] [out.vrm]      (default: 3d-deneme/base/woman.vrm -> woman-sk.vrm)

Targets are smooth displacement fields around the rest skeleton, applied to the Body mesh
(skin and clothes share one POSITION accessor, so clothes follow the body):
    hips  - pelvis wider at the hip joints
    butt  - buttocks pushed back (and slightly out)
    waist - torso around the spine thicker (negative weight = thinner)
    thigh - upper legs thicker, fading to the knee
    belly - soft front bulge + love handles (weight)
    bustshape - bust lower and slightly spread (paired with the bust bone scale)
Each target also has NORMAL deltas (welded area-weighted normals). Arm-weighted vertices are masked out. Bust / height / shoulders stay on bone scales (tools/vrm-viewer.html).
"""
import json
import struct
import sys
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
SRC = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "3d-deneme" / "base" / "woman.vrm"
DST = Path(sys.argv[2]) if len(sys.argv) > 2 else SRC.with_name(SRC.stem + "-sk.vrm")

CT = {5120: np.int8, 5121: np.uint8, 5122: np.int16, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}
NC = {"SCALAR": 1, "VEC2": 2, "VEC3": 3, "VEC4": 4, "MAT4": 16}


def read_glb(p):
    b = p.read_bytes()
    assert b[:4] == b"glTF", "not a GLB/VRM file"
    jl = struct.unpack_from("<I", b, 12)[0]
    gj = json.loads(b[20:20 + jl])
    bl = struct.unpack_from("<I", b, 20 + jl)[0]
    return gj, bytearray(b[28 + jl:28 + jl + bl])


def accessor(gj, binb, i):
    a = gj["accessors"][i]
    bv = gj["bufferViews"][a["bufferView"]]
    dt, n = np.dtype(CT[a["componentType"]]), NC[a["type"]]
    off = bv.get("byteOffset", 0) + a.get("byteOffset", 0)
    stride = bv.get("byteStride") or dt.itemsize * n
    raw = np.frombuffer(binb, np.uint8, a["count"] * stride, off).reshape(a["count"], stride)
    out = raw[:, :dt.itemsize * n].copy().view(dt).reshape(a["count"], n)
    if a.get("normalized") and dt.kind in "iu":
        out = out.astype(np.float32) / np.iinfo(dt).max
    return out


def quat_mat(q):
    x, y, z, w = q
    return np.array([[1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)],
                     [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)],
                     [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]])


def world_positions(gj):
    parent = {c: i for i, nd in enumerate(gj["nodes"]) for c in nd.get("children", [])}
    cache = {}

    def mat(i):
        if i in cache:
            return cache[i]
        nd = gj["nodes"][i]
        m = np.eye(4)
        m[:3, :3] = quat_mat(nd.get("rotation", [0, 0, 0, 1])) * np.array(nd.get("scale", [1, 1, 1]))
        m[:3, 3] = nd.get("translation", [0, 0, 0])
        if i in parent:
            m = mat(parent[i]) @ m
        cache[i] = m
        return m

    return {nd.get("name", ""): mat(i)[:3, 3] for i, nd in enumerate(gj["nodes"])}


def smooth(e0, e1, x):
    t = np.clip((x - e0) / (e1 - e0), 0, 1)
    return t * t * (3 - 2 * t)


def main():
    gj, binb = read_glb(SRC)
    W = world_positions(gj)
    mi = next(i for i, m in enumerate(gj["meshes"]) if m.get("name") == "Body")
    mesh = gj["meshes"][mi]
    node = next(nd for nd in gj["nodes"] if nd.get("mesh") == mi)
    assert not any(k in node for k in ("translation", "rotation", "scale")), "Body node has a transform"
    prim0 = mesh["primitives"][0]
    pa = prim0["attributes"]["POSITION"]
    assert all(p["attributes"]["POSITION"] == pa for p in mesh["primitives"]), "Body primitives do not share POSITION"
    P = accessor(gj, binb, pa).astype(np.float64)
    J = accessor(gj, binb, prim0["attributes"]["JOINTS_0"]).astype(int)
    Wt = accessor(gj, binb, prim0["attributes"]["WEIGHTS_0"]).astype(np.float64)
    jnames = [gj["nodes"][j].get("name", "") for j in gj["skins"][node["skin"]]["joints"]]

    def bone_w(pred):
        sel = np.array([pred(n) for n in jnames])
        return (Wt * sel[J]).sum(1)

    arm = bone_w(lambda n: any(k in n for k in ("Shoulder", "Arm", "Hand", "Sleeve")) or "_Hand" in n)
    keep = 1 - np.clip(arm * 1.5, 0, 1)

    H, S, C = W["J_Bip_C_Hips"], W["J_Bip_C_Spine"], W["J_Bip_C_Chest"]
    UL, UR, KL, KR = W["J_Bip_L_UpperLeg"], W["J_Bip_R_UpperLeg"], W["J_Bip_L_LowerLeg"], W["J_Bip_R_LowerLeg"]
    f = 1.0 if W["J_Sec_L_Bust1"][2] > C[2] else -1.0  # forward z sign
    x, y, z = P[:, 0], P[:, 1], P[:, 2]
    ax = np.abs(x)
    sx = np.sign(x) + (x == 0)
    back = -(z - H[2]) * f  # >0 behind the hip center
    print(f"forward z {f:+.0f}, hips y {H[1]:.3f}, legs y {UL[1]:.3f}, knees y {KL[1]:.3f}, verts {len(P)}")

    def gauss(v, c, s_lo, s_hi=None):
        s = np.where(v < c, s_lo, s_hi if s_hi else s_lo)
        return np.exp(-((v - c) / s) ** 2)

    T = {}
    # hips: widen sideways, long oval profile (waist -> mid thigh) peaking a little below the hip joints
    w = gauss(y, UL[1] - .03, .13, .1) * keep
    T["hips"] = np.stack([x * .2 * w, 0 * w, (z - H[2]) * .04 * w], 1)

    # butt: each cheek scaled out from a center inside the pelvis (radial → rounded, no step at the mask edge);
    # soft above toward the lower back, shorter below so the gluteal fold stays and the thigh does not bulge
    d = np.zeros_like(P)
    for side in (-1.0, 1.0):
        c = np.array([side * .06, UL[1] - .02, H[2]])
        w = np.exp(-((x - c[0]) / .085) ** 2) * gauss(y, c[1], .055, .09) * smooth(-.04, .05, back) * keep
        d += (P - c) * np.array([.12, .05, .4]) * w[:, None]
    T["butt"] = d

    # waist: radial from the spine axis, peaked between hips and chest
    yw = (S[1] + C[1]) / 2
    w = gauss(y, yw, .07, .08) * keep
    r = np.stack([x, 0 * x, z - (S[2] + C[2]) / 2], 1)
    T["waist"] = r * (.22 * w)[:, None]

    # thigh: radial from each leg axis (hip joint -> knee), strongest high on the thigh
    d = np.zeros_like(P)
    for U, K, side in ((UL, KL, "_L_"), (UR, KR, "_R_")):
        legw = bone_w(lambda n, s=side: s in n and ("UpperLeg" in n or "LowerLeg" in n or "Skirt" in n))
        a = K - U
        t = ((P - U) @ a) / (a @ a)
        foot = U + t[:, None] * a
        rad = P - foot
        rad[:, 1] = 0
        w = gauss(t, .35, .45, .5) * smooth(-.3, .15, t) * legw * keep
        d += rad * (.25 * w)[:, None]
    T["thigh"] = d

    # belly: soft front bulge around the navel + love handles (radial)
    yb = S[1] - .01
    front = (z - S[2]) * f
    gy = gauss(y, yb, .08, .07) * keep
    r = np.stack([x, 0 * x, z - S[2]], 1)
    T["belly"] = r * (.12 * gy)[:, None] + np.stack([0 * x, -.008 * gy, f * .045 * gy * gauss(x, 0, .1) * smooth(-.02, .05, front)], 1)

    # bust shape: lower and spread a little (natural for large sizes; bust bones do the size)
    d = np.zeros_like(P)
    for nm in ("J_Sec_L_Bust1", "J_Sec_R_Bust1"):
        c = W[nm] + np.array([0, 0, f * .03])
        dist = np.linalg.norm(P - c, axis=1)
        w = np.exp(-(dist / .075) ** 2) * smooth(-.03, .02, (z - W[nm][2]) * f) * keep
        d += np.stack([np.sign(c[0]) * .012 * w, -.022 * w, f * .004 * w], 1)
    T["bustshape"] = d

    # normals: welded (UV seams share positions), area-weighted; target NORMAL = deformed - rest
    tris = np.concatenate([accessor(gj, binb, p["indices"]).reshape(-1, 3) for p in mesh["primitives"] if "indices" in p]).astype(np.int64)
    _, weld = np.unique(np.round(P, 5), axis=0, return_inverse=True)
    weld = weld.ravel()
    tw = weld[tris]

    def normals(Q):
        Qw = np.zeros((weld.max() + 1, 3))
        np.add.at(Qw, weld, Q)
        Qw /= np.bincount(weld)[:, None]
        fn = np.cross(Qw[tw[:, 1]] - Qw[tw[:, 0]], Qw[tw[:, 2]] - Qw[tw[:, 0]])
        n = np.zeros_like(Qw)
        for k in range(3):
            np.add.at(n, tw[:, k], fn)
        n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-12
        return n[weld]

    N0 = normals(P)
    TN = {nm: (normals(P + D) - N0) * (np.linalg.norm(D, axis=1) > 1e-5)[:, None] for nm, D in T.items()}

    # write targets
    names = mesh.setdefault("extras", {}).setdefault("targetNames", [])
    n_old = len(prim0.get("targets", []))
    assert len(names) == n_old, "existing targets without names"
    for nm, D in T.items():
        if nm in names:
            sys.exit(f"{SRC.name} already has target '{nm}' (use the original export as input)")
        acc = []
        for A in (D, TN[nm]):
            A = A.astype(np.float32)
            while len(binb) % 4:
                binb.append(0)
            gj["bufferViews"].append({"buffer": 0, "byteOffset": len(binb), "byteLength": A.nbytes})
            binb += A.tobytes()
            gj["accessors"].append({"bufferView": len(gj["bufferViews"]) - 1, "componentType": 5126, "count": len(A), "type": "VEC3",
                                    "min": A.min(0).tolist(), "max": A.max(0).tolist()})
            acc.append(len(gj["accessors"]) - 1)
        for p in mesh["primitives"]:
            p.setdefault("targets", []).append({"POSITION": acc[0], "NORMAL": acc[1]})
        names.append(nm)
        print(f"  {nm:6s} max {np.linalg.norm(D, axis=1).max() * 100:.1f} cm, moved verts {(np.linalg.norm(D, axis=1) > 1e-4).sum()}")
    mesh["weights"] = mesh.get("weights", [0] * n_old) + [0] * len(T)
    while len(binb) % 4:
        binb.append(0)
    gj["buffers"][0]["byteLength"] = len(binb)

    js = json.dumps(gj, separators=(",", ":")).encode()
    js += b" " * (-len(js) % 4)
    out = struct.pack("<III", 0x46546C67, 2, 12 + 8 + len(js) + 8 + len(binb))
    out += struct.pack("<I4s", len(js), b"JSON") + js + struct.pack("<I4s", len(binb), b"BIN\0") + bytes(binb)
    DST.write_bytes(out)
    print(f"-> {DST} ({len(out) / 1e6:.1f} MB)")


if __name__ == "__main__":
    main()
