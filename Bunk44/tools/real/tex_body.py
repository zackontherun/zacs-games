"""The uniform's pictures again at twice the size: crisp camouflage, creases where cloth bends, seams instead of ink lines, mud on the trousers.
python tex_body.py ASSETS_IN ASSETS_OUT [SIZE]"""
import os, sys, numpy as np, time
from PIL import Image
from scipy import ndimage as nd
src, dst = sys.argv[1:3]; S = int(sys.argv[3]) if len(sys.argv) > 3 else 2048; t0 = time.time(); Z = np.load(os.environ.get('FINE', '/tmp/bunk44-fine.npz')); P, W, I, uv, names = Z['P'], Z['W'], Z['I'], Z['uv'], list(Z['names']); K = S / 1024
def raster(uv, I):
    T = np.full((S, S), -1, 'i4'); B = np.zeros((S, S, 2), 'f'); q = uv * S - .5
    for t, (a, b, c) in enumerate(I):
        A_, B_, C_ = q[a], q[b], q[c]; x0, y0 = np.floor(np.minimum(np.minimum(A_, B_), C_) - .6).astype(int); x1, y1 = np.ceil(np.maximum(np.maximum(A_, B_), C_) + .6).astype(int); x0, y0 = max(x0, 0), max(y0, 0); x1, y1 = min(x1, S - 1), min(y1, S - 1); det = (B_[0] - A_[0]) * (C_[1] - A_[1]) - (C_[0] - A_[0]) * (B_[1] - A_[1])
        if x1 < x0 or y1 < y0 or abs(det) < 1e-9: continue
        X, Y = np.meshgrid(np.arange(x0, x1 + 1), np.arange(y0, y1 + 1)); v = ((X - A_[0]) * (C_[1] - A_[1]) - (C_[0] - A_[0]) * (Y - A_[1])) / det; w = ((B_[0] - A_[0]) * (Y - A_[1]) - (X - A_[0]) * (B_[1] - A_[1])) / det; e = .6 / max(1, abs(det) ** .5); k = (v >= -e) & (w >= -e) & (v + w <= 1 + e); T[Y[k], X[k]] = t; B[Y[k], X[k]] = np.c_[v[k], w[k]]
    return T, B
T, B = raster(uv, I); on = T >= 0; ti = I[T[on]]; bb = np.c_[1 - B[on].sum(1), B[on]].astype('f'); look = lambda X: np.einsum('ij,ijk->ik', bb, X[ti].astype('f')); p = look(P); print('raster %.0fs' % (time.time() - t0), on.mean().round(3))
idx = {n: i for i, n in enumerate(names)}; ww = lambda *n: look(W[:, [idx[q] for q in n]].sum(1, keepdims=True))[:, 0]
rng = np.random.default_rng(3); G = rng.random((64, 64, 64)).astype('f')
def noise(q, seed=0):
    q = q + seed * 7.31; i = np.floor(q).astype(int); f = (q - i).astype('f'); f = f * f * (3 - 2 * f); r = 0
    for dx in (0, 1):
        for dy in (0, 1):
            for dz in (0, 1): r = r + np.where(dx, f[:, 0], 1 - f[:, 0]) * np.where(dy, f[:, 1], 1 - f[:, 1]) * np.where(dz, f[:, 2], 1 - f[:, 2]) * G[(i[:, 0] + dx) & 63, (i[:, 1] + dy) & 63, (i[:, 2] + dz) & 63]
    return r
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1)); ridge = lambda x: 1 - np.abs(2 * x - 1)
img = lambda f, mode=Image.BICUBIC: np.asarray(Image.open(f).convert('RGB').resize((S, S), mode), 'f') / 255
c0 = np.asarray(Image.open(f'{src}/folk_b.webp').convert('RGB'), 'f') / 255; b0 = np.asarray(Image.open(f'{src}/folk_bn.webp').convert('RGB'), 'f') / 255; cls = img(f'{src}/folk_bn.webp', Image.BILINEAR)[..., 2]; cloth = cls < .25; skin = (cls > .3) & (cls < .7)
# ink lines out, and remembered
lum = c0.mean(2); shut = nd.grey_closing(lum, 5); line = ((shut - lum) > .07) & (lum < .16) & (b0[..., 2] < .25); big = nd.binary_opening(lum < .13, np.ones((5, 5))); line &= ~nd.binary_dilation(big, iterations=1); lab, nl = nd.label(line, np.ones((3, 3))); sz = np.bincount(lab.ravel()); line &= sz[lab] > 14
clean = c0.copy(); far, (iy, ix) = nd.distance_transform_edt(nd.binary_dilation(line, iterations=2), return_indices=True); clean = c0[iy, ix]
# four dyes, each with an edge
px = (b0[..., 2] < .25) & (clean.sum(2) > .02); X = clean[px]; l = X.mean(1, keepdims=True); feat = np.c_[X / (l + .03), l * 3.2]; seed = np.array([[.16, .16, .13], [.29, .32, .25], [.36, .28, .23], [.44, .44, .35]]); cen = np.c_[seed / (seed.mean(1, keepdims=True) + .03), seed.mean(1) * 3.2]
for _ in range(14): a = ((feat[:: 7, None] - cen[None]) ** 2 @ np.array([5., 5., 5., 1.])).argmin(1); cen = np.stack([feat[::7][a == i].mean(0) if (a == i).any() else cen[i] for i in range(4)])
w3 = np.array([2.2, 2.2, 2.2, 1.]); ff = np.concatenate([clean / (clean.mean(2, keepdims=True) + .03), clean.mean(2, keepdims=True) * 3.2], 2); like = np.exp(-((ff[:, :, None] - cen[None, None]) ** 2 @ np.array([5., 5., 5., 1.])) * 12); like = nd.gaussian_filter(like, (.9, .9, 0)); big_ = np.stack([np.asarray(Image.fromarray(like[..., i].astype('f')).resize((S, S), Image.BICUBIC)) for i in range(4)], 2); big_ = nd.gaussian_filter(big_, (1.1 * K, 1.1 * K, 0)); dye = big_.argmax(2); pal = np.stack([[.150, .158, .125], [.262, .300, .222], [.300, .248, .200], [.425, .425, .325]]); pal_ = np.stack([np.median(X[((feat - cen[i]) ** 2).sum(1) < .06], 0) if (((feat - cen[i]) ** 2).sum(1) < .06).any() else X.mean(0) for i in range(4)]); print('dyes', (pal_ ** 2 * 255).round().tolist())
flat = nd.gaussian_filter(pal[dye], (.55 * K, .55 * K, 0)); up = np.asarray(Image.fromarray((clean * 255).astype('u1')).resize((S, S), Image.BICUBIC), 'f') / 255; shade = np.clip(nd.gaussian_filter(up.mean(2), 7 * K) / (nd.gaussian_filter(flat.mean(2), 7 * K) + .01), .55, 1.35)
out = flat * shade[..., None]; tag = np.zeros((S, S), bool); [tag.__setitem__((slice(int(a * S), int(b * S)), slice(int(.845 * S), int(.95 * S))), True) for a, b in ((.255, .39), (.55, .685))]; orig = img(f'{src}/folk_b.webp', Image.LANCZOS); out = np.where((cloth & ~tag)[..., None], out, orig)
# creases: rings where a joint folds the cloth, long soft drops between, small sharp ones over both
h = np.zeros(len(p), 'f'); joint = np.zeros_like(h)
for a, b, g in (('armL', 'foreL', 1.), ('armR', 'foreR', 1.), ('thighL', 'shinL', 1.), ('thighR', 'shinR', 1.), ('hips', 'thighL', .8), ('hips', 'thighR', .8), ('clavL', 'armL', .9), ('clavR', 'armR', .9), ('chest', 'armL', .9), ('chest', 'armR', .9), ('spine', 'chest', .5), ('hips', 'spine', .30), ('shinL', 'footL', .8), ('shinR', 'footR', .8)): joint = np.maximum(joint, g * np.sqrt(np.clip(4 * ww(a) * ww(b), 0, 1)))
warp = np.stack([noise(p * 9, s) for s in (1, 2, 3)], 1) - .5; warp2 = np.stack([noise(p * 31, s) for s in (15, 16, 17)], 1) - .5; q = p + warp * .085 + warp2 * .022; sw = np.sin(p[:, 0] * 37) * np.cos(p[:, 2] * 31) * .010; ring = ridge(noise((q + np.c_[sw * 0, sw, sw * 0]) * np.array([17, 40, 17.]), 5)) ** 2.0; drop = ridge(noise(q * np.array([30, 9, 30.]), 6)) ** 2; diag = ridge(noise(np.c_[q[:, 0] * 24 + q[:, 1] * 20, q[:, 1] * 16 - q[:, 0] * 12, q[:, 2] * 22], 7)) ** 2.4; fine = ridge(noise(p * 60 + warp * 5, 8)) ** 3; legs = ww('thighL', 'thighR', 'shinL', 'shinR'); trunk = ww('hips', 'spine', 'chest')
h = joint * (ring * .0036 + diag * .0042) + (1 - joint) * (drop * .0026 * (.5 + legs * .7) + diag * .0024 * (.4 + trunk)) + fine * .0009 + ridge(noise(p * 140, 9)) * .00035
Hm = np.zeros((S, S), 'f'); Hm[on] = h * (~skin[on]) * np.where(cloth[on], 1, .25); arm = np.zeros((S, S), bool); arm[on] = ww('armL', 'armR', 'foreL', 'foreR') > .35; line &= ~nd.binary_dilation(arm[::int(K), ::int(K)], iterations=2); L = np.asarray(Image.fromarray((line * 255).astype('u1')).resize((S, S), Image.BICUBIC), 'f') / 255 > .35; dl = nd.distance_transform_edt(~L) / K; Hm += cloth * (-.0011 * np.exp(-(dl / 1.0) ** 2) + .0011 * np.exp(-((dl - 2.6) / 1.5) ** 2))
Pm = np.zeros((S, S, 3), 'f'); Pm[on] = p
def grad(ax):
    f = lambda M: (np.roll(M, -1, ax) - np.roll(M, 1, ax)) / 2; ok = np.roll(on, -1, ax) & np.roll(on, 1, ax) & on; g = np.linalg.norm(f(Pm), axis=2); ok &= (g > 2e-4 / K) & (g < .012 / K); return np.where(ok, f(Hm) / np.maximum(g, 1e-6), 0)
gu, gv = grad(1), grad(0); nb = img(f'{src}/folk_bn.webp', Image.BICUBIC); mx, my = (nb[..., 0] * 2 - 1) * np.where(cloth, 1.35, 1), (nb[..., 1] * 2 - 1) * np.where(cloth, 1.35, 1); mx, my = mx - gu * .9, my + gv * .9; r = np.sqrt(mx * mx + my * my); f = np.minimum(1, .86 / np.maximum(r, 1e-6)); N = np.stack([(mx * f + 1) / 2, (my * f + 1) / 2, nb[..., 2]], 2); N[~on] = nb[~on]
# hollows hold the dark, ridges are rubbed pale, the ground has been knelt on
hol = nd.gaussian_filter(Hm, 5 * K) - Hm; k = np.clip(1 - hol * 170, .52, 1.22); k *= 1 - .50 * np.exp(-(dl / 1.5) ** 2) * cloth; mud = np.zeros((S, S), 'f'); low = ss(.62, .10, p[:, 1]) * .55 + np.exp(-((p[:, 1] - .50) / .075) ** 2) * ss(-.02, .07, p[:, 2]) * .5; mud[on] = np.clip(ss(.50, .72, noise(p * 16, 11) * .55 + noise(p * 47, 12) * .45 + low * .32 - .05) * low * 1.5, 0, .85); wear = np.zeros((S, S), 'f'); wear[on] = noise(p * 21, 13) * .22 + noise(p * 5, 14) * .25 + .78
o2 = out ** 2; o2 = np.where(cloth[..., None], o2 * (k * wear)[..., None], o2 * np.clip(k, .8, 1.1)[..., None]); o2 = np.where((cloth & ~tag)[..., None], o2 * (1 - mud[..., None]) + np.array([.060, .038, .022]) * mud[..., None], o2); o2 = np.where(tag[..., None], orig ** 2, o2); o = np.sqrt(np.clip(o2, 0, 1))
_, (iy, ix) = nd.distance_transform_edt(~(on | tag), return_indices=True); near = nd.distance_transform_edt(~(on | tag)) < 9 * K; o = np.where((near & ~on & ~tag)[..., None], o[iy, ix], o); N = np.where((near & ~on)[..., None], N[iy, ix], N)
for a, f_, q_ in ((o, 'folk_b.webp', 80), (N, 'folk_bn.webp', 82)): Image.fromarray(np.clip(a * 255 + .5, 0, 255).astype('u1')).save(f'{dst}/{f_}', quality=q_, method=4)
import os; print({f: os.path.getsize(f'{dst}/{f}') // 1024 for f in ('folk_b.webp', 'folk_bn.webp')}, 'KB %.0fs' % (time.time() - t0)); v = Image.new('RGB', (1800, 900)); v.paste(Image.open(f'{dst}/folk_b.webp').resize((900, 900)), (0, 0)); v.paste(Image.open(f'{dst}/folk_bn.webp').resize((900, 900)), (900, 0)); v.save('/tmp/bt2.png')
