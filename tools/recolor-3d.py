# Amor Stories - experimental: repaint a TRELLIS model with the figure's own flat colors.
# Keeps the mesh/UVs, replaces the blurry texture:
#   1) palette = k-means over the figure views (view*.png), texture quantized to it + despeckled
#   2) face = front view (view0.png) projected onto the front of the head
# Writes model-boya.glb + texture-boya.png next to model.glb.
# Usage: python tools/recolor-3d.py 3d-deneme/<folder>

import base64
import heapq
import json
import sys
from pathlib import Path

import numpy as np
import trimesh
from PIL import Image, ImageFilter

K = 12            # palette size
L_W = 0.6         # lightness weight in color distance (hue/chroma matter more)
CHIN = 0.142      # chin height from the top of the drawing (hair top); TRELLIS (textured) path only
CHIN_H = 87.5     # chin in figure units above the floor (measured on the v1292 face + hair volume); projection path + rig


def to_lab(rgb):
    c = rgb.astype(np.float32) / 255
    lin = np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
    M = np.array([[0.4124, 0.3576, 0.1805], [0.2126, 0.7152, 0.0722], [0.0193, 0.1192, 0.9505]], np.float32)
    xyz = lin @ M.T / np.array([0.95047, 1.0, 1.08883], np.float32)
    f = np.where(xyz > 0.008856, np.cbrt(xyz), 7.787 * xyz + 16 / 116)
    lab = np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], -1)
    return lab * np.array([L_W, 1, 1], np.float32)


def kmeans(x, k, iters=20, seed=0):
    rng = np.random.default_rng(seed)
    c = x[rng.choice(len(x), k, replace=False)]
    for _ in range(iters):
        lab = nearest(x, c)
        for i in range(k):
            sel = x[lab == i]
            if len(sel):
                c[i] = sel.mean(0)
    return c, lab


def nearest(x, c, chunk=1 << 20):
    out = np.empty(len(x), np.int32)
    for s in range(0, len(x), chunk):
        out[s:s + chunk] = ((x[s:s + chunk, None, :] - c[None]) ** 2).sum(-1).argmin(1)
    return out


def palette(views):
    px = []
    for v in views:
        a = np.asarray(Image.open(v).convert("RGBA"))
        px.append(a[a[..., 3] > 230][:, :3])
    px = np.concatenate(px)
    px = px[np.random.default_rng(1).choice(len(px), min(len(px), 200000), replace=False)]
    cen, lab = kmeans(to_lab(px), K)
    rgb = np.stack([np.median(px[lab == i], 0) if (lab == i).any() else [128] * 3 for i in range(K)]).astype(np.uint8)
    return cen, rgb


def load_mesh(glb):
    scene = trimesh.load(glb, force="scene")
    node = scene.graph.nodes_geometry[0]
    T, g = scene.graph[node]
    mesh = scene.geometry[g].copy()
    mesh.apply_transform(T)
    return mesh


def sample_texels(mesh, W, H, head_y):
    """Random points on every triangle -> texel coords + 3D position + normal (dense on the head)."""
    F, V, uv = mesh.faces, mesh.vertices.astype(np.float32), mesh.visual.uv.astype(np.float32)
    px = np.stack([uv[:, 0] * W, (1 - uv[:, 1]) * H], -1)
    t = px[F]
    area = 0.5 * np.abs((t[:, 1, 0] - t[:, 0, 0]) * (t[:, 2, 1] - t[:, 0, 1]) - (t[:, 2, 0] - t[:, 0, 0]) * (t[:, 1, 1] - t[:, 0, 1]))
    head = V[F].mean(1)[:, 1] > head_y
    n = np.ceil(area * np.where(head, 8, 2)).astype(np.int64) + 2
    fi = np.repeat(np.arange(len(F)), n)
    rng = np.random.default_rng(2)
    s, r2 = np.sqrt(rng.random(len(fi), np.float32)), rng.random(len(fi), np.float32)
    b = np.stack([1 - s, s * (1 - r2), s * r2], -1)
    p2 = (t[fi] * b[..., None]).sum(1)
    p3 = (V[F][fi] * b[..., None]).sum(1)
    xi = np.clip(p2[:, 0].astype(np.int32), 0, W - 1)
    yi = np.clip(p2[:, 1].astype(np.int32), 0, H - 1)
    return xi, yi, p3, mesh.face_normals[fi].astype(np.float32)


def alpha_box(img):
    ys, xs = np.nonzero(img[..., 3] > 30)
    return xs.min(), xs.max(), ys.min(), ys.max()


def main(folder):
    d = Path(folder)
    views = sorted(d.glob("view*.png"))
    if not views:
        sys.exit("view*.png yok (figur gorunumleri gerekli).")
    mesh = load_mesh(d / "model.glb")
    if not hasattr(mesh.visual, "material") or getattr(mesh.visual, "uv", None) is None:
        return paint_projection(d, mesh, views)
    tex =np.asarray(mesh.visual.material.baseColorTexture.convert("RGB"))
    H, W = tex.shape[:2]

    # 1) palette quantization of the whole texture + despeckle
    cen, prgb = palette(views)
    lab = nearest(to_lab(tex.reshape(-1, 3)), cen).reshape(H, W).astype(np.uint8)
    lab = np.asarray(Image.fromarray(lab, "L").filter(ImageFilter.ModeFilter(7)))
    out = prgb[lab].copy()
    print(f"Palet: {K} renk, doku {W}x{H}")

    # 2) face: project the front view onto the front of the head
    V = mesh.vertices
    y0, y1 = V[:, 1].min(), V[:, 1].max()
    head_y = y1 - CHIN * (y1 - y0)
    xi, yi, p3, nr = sample_texels(mesh, W, H, head_y)
    front = np.asarray(Image.open(views[0]).convert("RGBA"))
    fx0, fx1, fy0, fy1 = alpha_box(front)
    up = np.array([0, 1, 0], np.float32)

    def project(dirv, sel):
        r = np.cross(up, dirv)
        rr = p3[sel] @ r
        u = (rr - (V @ r).min()) / ((V @ r).max() - (V @ r).min())
        v = (y1 - p3[sel, 1]) / (y1 - y0)
        ix = np.clip((fx0 + u * (fx1 - fx0)).astype(int), 0, front.shape[1] - 1)
        iy = np.clip((fy0 + v * (fy1 - fy0)).astype(int), 0, front.shape[0] - 1)
        return ix, iy

    # which axis is the front? (best match between front view and the original texture)
    best = None
    for dv in ([0, 0, 1], [0, 0, -1], [1, 0, 0], [-1, 0, 0]):
        dv = np.array(dv, np.float32)
        sel = nr @ dv > 0.5
        ix, iy = project(dv, sel)
        ok = front[iy, ix, 3] > 200
        err = np.abs(to_lab(front[iy, ix, :3][ok]) - to_lab(tex[yi[sel][ok], xi[sel][ok]])).mean()
        if best is None or err < best[0]:
            best = (err, dv)
    dv = best[1]
    print(f"On yon: {dv.tolist()}")

    # head-to-head alignment (model head vs drawn head)
    r = np.cross(up, dv)
    hv = V[V[:, 1] > head_y]
    mr0, mr1 = (hv @ r).min(), (hv @ r).max()
    hrows = front[fy0:int(fy0 + CHIN * (fy1 - fy0)), :, 3] > 30
    cols = np.nonzero(hrows.any(0))[0]
    ix0, ix1 = cols.min(), cols.max()
    sel = (p3[:, 1] > head_y) & (nr @ dv > 0.3)
    u = (p3[sel] @ r - mr0) / (mr1 - mr0)
    v = (y1 - p3[sel, 1]) / (y1 - y0)
    ix = np.clip((ix0 + u * (ix1 - ix0)).astype(int), 0, front.shape[1] - 1)
    iy = np.clip((fy0 + v * (fy1 - fy0)).astype(int), 0, front.shape[0] - 1)
    ok = front[iy, ix, 3] > 200
    out[yi[sel][ok], xi[sel][ok]] = front[iy[ok], ix[ok], :3]
    print(f"Yuz: {ok.sum()} texel")

    # 3) seam padding: texels not hit by any triangle sample take their neighbor's color (no dark bleed at UV seams)
    filled = np.zeros((H, W), bool)
    filled[yi, xi] = True
    for _ in range(8):
        grow = ~filled
        for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
            src = np.roll(filled, (dy, dx), (0, 1)) & grow
            out[src] = np.roll(out, (dy, dx), (0, 1))[src]
            filled |= src
            grow &= ~src

    img = Image.fromarray(out, "RGB")
    img.save(d / "texture-boya.png")
    mat = mesh.visual.material
    mat.baseColorTexture = img
    mat.metallicFactor, mat.roughnessFactor = 0.0, 1.0
    mesh.export(d / "model-boya.glb")
    save_palette(d, prgb)
    write_viewer(d)
    print(f"Tamam: {d / 'model-boya.glb'}\nGoruntule: {d / 'index.html'}")


def fill_from_inside(rgb, inside, iters):
    """Pixels outside `inside` take the color of the nearest inside pixel (iterative 4-neighbor growth)."""
    out, filled = rgb.copy(), inside.copy()
    for _ in range(iters):
        grow = ~filled
        for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
            src = np.roll(filled, (dy, dx), (0, 1)) & grow
            out[src] = np.roll(out, (dy, dx), (0, 1))[src]
            filled |= src
            grow &= ~src
    return out


BONES = ["hips", "spine", "chest", "neck", "head",
         "upperarm.L", "forearm.L", "hand.L", "upperarm.R", "forearm.R", "hand.R",
         "thigh.L", "shin.L", "foot.L", "thigh.R", "shin.R", "foot.R"]
PARENT = [-1, 0, 1, 2, 3, 2, 5, 6, 2, 8, 9, 0, 11, 12, 0, 14, 15]


def make_rig(V, P, dv, r, yh=None, u=None):
    """A-pose skeleton from the mesh + figure.js proportions in figure units above the floor (shoulder 81, hip 48,
    knee 27, ankle 4; arm ARM 16 + 13.6 + hand ~6 at 45 deg). yh(h) = model y of unit height h, u = model size of one
    unit (both from the drawing, see paint_projection: independent of hair volume); without them: height / 105.
    L = the character's left (+r). Skin: 2 nearest bones."""
    up = np.array([0, 1.0, 0])
    Rv, Yv, Zv = V @ r, V[:, 1], V @ dv
    y0, y1 = Yv.min(), Yv.max()
    u = u or (y1 - y0) / 105.0
    Y = yh or (lambda h: y0 + h * u)
    at = lambda h, half=1.2: np.abs(Yv - Y(h)) < half * u
    pt = lambda R_, h, Z_: R_ * r + Y(h) * up + Z_ * dv
    s62 = at(62)
    c, cz = np.median(Rv[s62]), np.median(Zv[s62])
    near_z = lambda p, rad: np.median(Zv[np.linalg.norm(V - p, axis=1) < rad]) if (np.linalg.norm(V - p, axis=1) < rad).any() else cz
    J = {}
    for nm, h in (("hips", 48), ("spine", 62), ("chest", 74), ("neck", 86), ("head", 92)):
        J[nm] = pt(c, h, cz)
    J["neck"] = pt(c, 86, near_z(J["neck"], 4 * u))
    J["head"] = pt(c, 92, near_z(J["head"], 6 * u))
    J["top"] = c * r + y1 * up + (J["head"] @ dv) * dv
    for s, side in ((1, "L"), (-1, "R")):
        arm = (Yv > Y(40)) & (Yv < Y(86)) & (s * (Rv - c) > 0)
        k = np.argmax(np.where(arm, s * (Rv - c), -np.inf))
        T = V[k]
        sh_h = 81.0
        S_R = (T @ r) - s * (Y(sh_h) - T[1])  # 45 deg arm: lateral run = drop
        S = pt(S_R, sh_h, cz)
        S = S - (S @ dv) * dv + near_z(S, 5 * u) * dv
        for nm, f in (("E", 16 / 35.6), ("W", 29.6 / 35.6)):
            p = S + f * (T - S)
            J[nm + side] = p - (p @ dv) * dv + near_z(p, 3 * u) * dv
        J["S" + side], J["T" + side] = S, T
        leg = (s * (Rv - c) > 0)
        for nm, h in (("K", 27), ("A", 4)):
            m = at(h) & leg
            lr = np.median(Rv[m]) if m.any() else c + s * 5 * u
            lz = np.median(Zv[m]) if m.any() else cz
            J[nm + side] = pt(lr, h, lz)
        J["H" + side] = pt(c + 0.75 * ((J["K" + side] @ r) - c), 48, cz)
        J["F" + side] = J["A" + side] + 7 * u * dv - 3 * u * up
    seg = [("hips", "spine"), ("spine", "chest"), ("chest", "neck"), ("neck", "head"), ("head", "top"),
           ("SL", "EL"), ("EL", "WL"), ("WL", "TL"), ("SR", "ER"), ("ER", "WR"), ("WR", "TR"),
           ("HL", "KL"), ("KL", "AL"), ("AL", "FL"), ("HR", "KR"), ("KR", "AR"), ("AR", "FR")]
    pos = [J[a] for a, _ in seg]

    # skin weights for the exported vertices P: distance to each bone segment, masked by region
    Pr, Py = P @ r, P[:, 1]
    D = np.empty((len(P), len(seg)))
    for i, (a, b) in enumerate(seg):
        A, B = J[a], J[b]
        ab = B - A
        t = np.clip(((P - A) @ ab) / max(1e-9, ab @ ab), 0, 1)
        D[:, i] = np.linalg.norm(P - (A + t[:, None] * ab), axis=1)
    for s, ids in ((1, (5, 6, 7)), (-1, (8, 9, 10))):
        Sj = J["S" + ("L" if s > 0 else "R")]
        # arm bones only for points outside the shoulder joint (hair hanging over the chest / back stays on the torso)
        Tj = J["T" + ("L" if s > 0 else "R")]
        dl, dy = s * (Pr - (Sj @ r)), Sj[1] - Py  # beyond the shoulder / below the shoulder
        # ... and not hanging below the real shoulder -> fingertip line (hair falling beside the arm)
        run = max(1e-6, s * ((Tj @ r) - (Sj @ r)))
        slope = (Sj[1] - Tj[1]) / run
        # the below-the-line rule only near the shoulder (hair); further out it would cut the thumb off the hand
        bad = (Py > Sj[1] + 3 * u) | (dl < -1.5 * u) | ((dy > np.maximum(dl, 0) * slope + 7 * u) & (dl < 0.6 * run))
        D[np.ix_(bad, ids)] = np.inf
    for s, ids in ((1, (11, 12, 13)), (-1, (14, 15, 16))):
        bad = (Py > Y(52)) | (s * (Pr - c) < -1.5 * u)
        D[np.ix_(bad, ids)] = np.inf
    idx = np.argsort(D, 1)[:, :2]
    dd = np.take_along_axis(D, idx, 1)
    wv = 1 / (dd + 0.4 * u) ** 4
    wv[~np.isfinite(dd)] = 0
    wv /= np.maximum(wv.sum(1, keepdims=True), 1e-12)
    sk = np.zeros((len(P), 4), np.uint8)
    sw = np.zeros((len(P), 4), np.uint8)
    sk[:, :2] = idx
    sw[:, :2] = np.round(wv * 255).astype(np.uint8)
    sw[:, 0] = 255 - sw[:, 1]
    return {"bones": [{"name": n, "parent": p, "pos": [float(x) for x in q]} for n, p, q in zip(BONES, PARENT, pos)],
            "right": [float(x) for x in r], "front": [float(x) for x in dv], "unit": float(u), "c": float(c), "y0": float(y0), "y52": float(Y(52)),
            # editable joints + bone segments (viewer-3d.html skeleton editor recomputes the weights with the same rules)
            "joints": {k: [float(x) for x in v] for k, v in J.items()}, "seg": seg,
            "skinIndex": base64.b64encode(sk.tobytes()).decode(), "skinWeight": base64.b64encode(sw.tobytes()).decode()}


def paint_projection(d, mesh, views):
    """No UVs (Hunyuan shape only).
    Only triangles that face the camera AND are visible from the front (depth test) take the front drawing.
    Everything else (back, clothes behind a hand, under the chin, hair underside) takes the palette color of the
    nearest visible surface, spread over the mesh (vertex neighbors), drawn as flat palette swatches."""
    front = np.asarray(Image.open(views[0]).convert("RGBA"))
    h, w = front.shape[:2]
    mask = front[..., 3] > 128
    e = max(2, w // 256)  # silhouette outline width
    inner = np.asarray(Image.fromarray(mask.astype(np.uint8) * 255).filter(ImageFilter.MinFilter(2 * e + 1))) > 0
    ftex = fill_from_inside(front[..., :3], inner, 6 * e + 40)
    fx0, fx1, fy0, fy1 = alpha_box(front)

    cen, prgb = palette(views)
    lab = nearest(to_lab(ftex.reshape(-1, 3)), cen).reshape(h, w).astype(np.uint8)
    lab = np.asarray(Image.fromarray(lab, "L").filter(ImageFilter.ModeFilter(9)))

    V = mesh.vertices
    up = np.array([0, 1, 0.0])
    y0, y1 = V[:, 1].min(), V[:, 1].max()
    vv = (y1 - V[:, 1]) / (y1 - y0)

    # horizontal axis of the drawing: X or Z, by silhouette overlap with the drawing (64x128 grid)
    sm = np.asarray(Image.fromarray(mask[fy0:fy1 + 1, fx0:fx1 + 1].astype(np.uint8) * 255).resize((64, 128))) > 127
    best = None
    for ax in (0, 2):
        for sg in (1, -1):
            c = V[:, ax] * sg
            uu = (c - c.min()) / (c.max() - c.min())
            g = np.zeros((128, 64), bool)
            g[np.clip((vv * 127).astype(int), 0, 127), np.clip((uu * 63).astype(int), 0, 63)] = True
            iou = (g & sm).sum() / max(1, (g | sm).sum())
            if best is None or iou > best[0]:
                best = (iou, ax)
    ax = 2 if best[1] == 0 else 0  # best[1] is the horizontal axis; the front axis is the other one
    # which side is the front: toes point forward of the ankles
    feet, shin = V[vv > 0.96], V[(vv > 0.86) & (vv < 0.93)]
    sgn = 1.0 if feet[:, ax].mean() - shin[:, ax].mean() >= 0 else -1.0
    dv = np.zeros(3)
    dv[ax] = sgn
    r = np.cross(up, dv)
    print(f"On yon: {dv.tolist()} (siluet IoU {best[0]:.2f})")

    F = mesh.faces
    rmin, rmax = (V @ r).min(), (V @ r).max()
    to_px = lambda Q: (fx0 + ((Q @ r) - rmin) / (rmax - rmin) * (fx1 - fx0), fy0 + (y1 - Q[:, 1]) / (y1 - y0) * (fy1 - fy0))
    # figure units: fig-export / Studio draw 1 unit = w / 110 px with the floor 107 units below the canvas top, so a
    # unit height maps to the model through the drawing's bbox (independent of hair volume / height)
    UPX = w / 110.0
    yh = lambda hgt: y1 - ((107 - hgt) * UPX - fy0) / (fy1 - fy0) * (y1 - y0)
    unit = UPX / (fy1 - fy0) * (y1 - y0)

    # front depth buffer (orthographic along dv): larger = closer to the camera
    GW, GH = 256, 512
    gx = lambda x: np.clip(((x - fx0) / max(1, fx1 - fx0) * (GW - 1)).astype(int), 0, GW - 1)
    gy = lambda y: np.clip(((y - fy0) / max(1, fy1 - fy0) * (GH - 1)).astype(int), 0, GH - 1)
    samp = np.concatenate([V, mesh.triangles_center, (V[F[:, 0]] + V[F[:, 1]]) / 2, (V[F[:, 1]] + V[F[:, 2]]) / 2])
    sx, sy = to_px(samp)
    zb = np.full((GH, GW), -np.inf)
    np.maximum.at(zb, (gy(sy), gx(sx)), samp @ dv)
    zb = np.asarray(Image.fromarray(zb.astype(np.float32), "F").filter(ImageFilter.MaxFilter(3)))
    eps = 0.012 * (y1 - y0)
    cx, cy = to_px(mesh.triangles_center)
    facing = mesh.face_normals @ dv
    visible = (facing > 0.25) & (mesh.triangles_center @ dv >= zb[gy(cy), gx(cx)] - eps)

    # back view (view4 = 'apose-back': same pose as the front, head not turned). Drawn at the same canvas
    # position and scale, seen from behind -> mirrored: back pixel x = w - front pixel x.
    backv = None
    if len(views) > 4:
        bimg = np.asarray(Image.open(views[4]).convert("RGBA"))
        binner = np.asarray(Image.fromarray((bimg[..., 3] > 128).astype(np.uint8) * 255).filter(ImageFilter.MinFilter(2 * e + 1))) > 0
        btex = fill_from_inside(bimg[..., :3], binner, 6 * e + 40)
        blab = nearest(to_lab(btex.reshape(-1, 3)), cen).reshape(h, w).astype(np.uint8)
        blab = np.asarray(Image.fromarray(blab, "L").filter(ImageFilter.ModeFilter(9)))
        zb2 = np.full((GH, GW), -np.inf)
        np.maximum.at(zb2, (gy(sy), gx(sx)), samp @ -dv)
        zb2 = np.asarray(Image.fromarray(zb2.astype(np.float32), "F").filter(ImageFilter.MaxFilter(3)))
        bxf = np.clip((w - 1 - cx).astype(int), 0, w - 1)
        backv = ((facing < -0.25) & (mesh.triangles_center @ -dv >= zb2[gy(cy), gx(cx)] - eps)
                 & binner[np.clip(cy.astype(int), 0, h - 1), bxf])
        print(f"Arkadan gorunur yuz: {backv.mean() * 100:.0f}%")

    # seed labels on vertices of visible faces, spread to the rest over the mesh graph (nearest visible surface)
    vlab = np.full(len(V), -1, np.int64)
    sv = np.unique(F[visible])
    px_, py_ = to_px(V[sv])
    vlab[sv] = lab[np.clip(py_.astype(int), 0, h - 1), np.clip(px_.astype(int), 0, w - 1)]
    if backv is not None:
        bv = np.setdiff1d(np.unique(F[backv]), sv)
        bx_, by_ = to_px(V[bv])
        vlab[bv] = blab[np.clip(by_.astype(int), 0, h - 1), np.clip((w - 1 - bx_).astype(int), 0, w - 1)]
        sv = np.concatenate([sv, bv])
    # Dijkstra from all seeds; going up/down costs 6x (clothes are horizontal bands: the back takes the color of
    # the sides at the same height, not the neck skin above or the legs below)
    E = mesh.edges_unique
    dvec = V[E[:, 1]] - V[E[:, 0]]
    wgt = np.hypot(dvec @ r, dvec @ dv) + 6 * np.abs(dvec[:, 1])
    E2 = np.concatenate([E, E[:, ::-1]])
    W2 = np.concatenate([wgt, wgt])
    o = np.argsort(E2[:, 0], kind="stable")
    nbr, nw = E2[o, 1], W2[o]
    start = np.searchsorted(E2[o, 0], np.arange(len(V) + 1))
    dist = np.full(len(V), np.inf)
    dist[sv] = 0
    heap = [(0.0, int(v)) for v in sv]
    heapq.heapify(heap)
    while heap:
        dd, v = heapq.heappop(heap)
        if dd > dist[v]:
            continue
        for k in range(start[v], start[v + 1]):
            nv, nd = nbr[k], dd + nw[k]
            if nd < dist[nv]:
                dist[nv] = nd
                vlab[nv] = vlab[v]
                heapq.heappush(heap, (nd, int(nv)))
    vlab[vlab < 0] = 0
    l0, l1, l2 = vlab[F[:, 0]], vlab[F[:, 1]], vlab[F[:, 2]]
    flab = np.where((l0 == l1) | (l0 == l2), l0, np.where(l1 == l2, l1, l0))
    # back of the head (above the chin, facing away, not visible from the front): hair = most common label on top of the head
    top_rows = lab[fy0:fy0 + max(3, int(0.04 * (fy1 - fy0)))][inner[fy0:fy0 + max(3, int(0.04 * (fy1 - fy0)))]]
    if top_rows.size:
        hair = np.bincount(top_rows.ravel(), minlength=K).argmax()
        flab[(mesh.triangles_center[:, 1] > yh(CHIN_H)) & (facing < -0.1) & ~visible] = hair
    print(f"Gorunur yuz: {visible.mean() * 100:.0f}%")

    # atlas: front drawing | back drawing (mirrored) | palette strip (K swatches)
    # key per face: 0 front drawing, 1 back drawing, 2 + label -> flat swatch
    SW = 64
    strip = np.zeros((h, SW, 3), np.uint8)
    for i in range(K):
        strip[i * h // K:(i + 1) * h // K] = prgb[i]
    bpart = btex[:, ::-1] if backv is not None else np.zeros_like(ftex)
    AW = 2 * w + SW
    key = np.where(visible, 0, 2 + flab)
    if backv is not None:
        key = np.where(backv & ~visible, 1, key)
    keys = (F * (K + 2) + key[:, None]).ravel()
    uk, inv = np.unique(keys, return_inverse=True)
    vid, vk = uk // (K + 2), uk % (K + 2)
    P = V[vid]
    px, py = to_px(P)
    px[vk == 1] += w  # mirrored back drawing: same x as the front pixel inside the flipped copy
    sw_ = vk > 1
    px[sw_] = 2 * w + SW / 2
    py[sw_] = ((vk[sw_] - 2) + 0.5) * h / K
    uv = np.stack([(px + 0.5) / AW, 1 - (py + 0.5) / h], -1)
    atlas = Image.fromarray(np.concatenate([ftex, bpart, strip], 1), "RGB")
    out = trimesh.Trimesh(P, inv.reshape(-1, 3), process=False,
                          visual=trimesh.visual.TextureVisuals(uv=uv, image=atlas))
    atlas.save(d / "texture-boya.png")
    out.export(d / "model-boya.glb")
    save_palette(d, prgb)
    (d / "rig.json").write_text(json.dumps(make_rig(V, P, dv, r, yh, unit)), encoding="utf-8")
    print("Iskelet: rig.json (17 kemik)")
    write_viewer(d)
    print(f"Tamam (yansitma): {d / 'model-boya.glb'}\nGoruntule: {d / 'index.html'}")


def save_palette(d, prgb):
    (d / "palet.json").write_text(json.dumps(["#%02x%02x%02x" % tuple(int(v) for v in c) for c in prgb]), encoding="utf-8")


def write_viewer(d):
    """tools/viewer-3d.html + the models (+ palette, + duzeltme.bin fixes if present) -> <folder>/index.html"""
    b = lambda p: base64.b64encode(p.read_bytes()).decode() if p.is_file() else ""
    pal = (d / "palet.json").read_text(encoding="utf-8") if (d / "palet.json").is_file() else "[]"
    rig = (d / "rig.json").read_text(encoding="utf-8") if (d / "rig.json").is_file() else "null"
    html = (Path(__file__).with_name("viewer-3d.html").read_text(encoding="utf-8")
            .replace("__NAME__", d.name).replace("__PAL__", pal).replace("__RIG__", rig).replace("__PAINT__", b(d / "duzeltme.bin"))
            .replace("__BOYA__", b(d / "model-boya.glb")).replace("__ORIG__", b(d / "model.glb")))
    (d / "index.html").write_text(html, encoding="utf-8")


if __name__ == "__main__":
    # --viewer: only rebuild index.html (e.g. after saving duzeltme.bin into the folder)
    if len(sys.argv) > 2 and sys.argv[2] == "--viewer":
        write_viewer(Path(sys.argv[1]))
        sys.exit(print(f"Goruntuleyici yenilendi: {Path(sys.argv[1]) / 'index.html'}"))
    main(sys.argv[1] if len(sys.argv) > 1 else sys.exit("Kullanim: python tools/recolor-3d.py 3d-deneme/<klasor>"))
