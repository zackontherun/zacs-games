"""Sergeant: a third face on the same bones, a jockey cap, three stripes on each sleeve and a name tag of his own.
python sergeant.py ASSETS   (sgt_* is his head, already in ASSETS/folk.bin.gz; writes c_*, the cap and stripes, next to it, and paints the tag and stripes into folk_b/bn.webp)"""
import gzip, struct, json, sys, numpy as np
from PIL import Image, ImageDraw, ImageFont
T = {'u2': np.uint16, 'i2': np.int16, 'u1': np.uint8, 'i1': np.int8}
def load(f):
    d = gzip.open(f).read(); n = struct.unpack('<I', d[:4])[0]; H = json.loads(d[4:4 + n]); return H, {k: np.frombuffer(d, T[a[0]], a[2], 4 + n + a[1]).copy() for k, a in H['arrays'].items() if len(a) == 3 and isinstance(a[0], str)}
src = dst = sys.argv[1]; G, B = load(f'{src}/folk.bin.gz'); H, A = load(f'{dst}/folk.bin.gz'); assert np.array_equal(A['h_i'], B['h_i']) and np.array_equal(A['h_uv'], B['h_uv'])
for k in B:
    if k.startswith('sgt_'): A[k] = B[k]
for q in ('_lo', '_hi'): H['arrays']['sgt_p' + q] = G['arrays']['sgt_p' + q]
pos = lambda H, A, k: np.array(H['arrays'][k + '_lo']) + A[k].reshape(-1, 3) / 65535 * (np.array(H['arrays'][k + '_hi']) - np.array(H['arrays'][k + '_lo']))
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
hd = pos(H, A, 'sgt_p'); ey = A['h_eye'].reshape(-1, 4); hd = hd[ey[:, 2] < 60]; c = np.array([0, 0, .055])
VP, VU, VI, VW, VJ = [], [], [], [], []; base = lambda: sum(map(len, VP))
def grid(P, U, W=None, J=None, flip=False):
    a, b = P.shape[:2]; o = base(); VP.append(P.reshape(-1, 3)); VU.append(U.reshape(-1, 2)); n = a * b; VW.append(W.reshape(-1, 4) if W is not None else np.tile([1., 0, 0, 0], (n, 1))); VJ.append(J.reshape(-1, 4) if J is not None else np.tile([4, 0, 0, 0], (n, 1)))
    i, j = np.meshgrid(np.arange(a - 1), np.arange(b - 1), indexing='ij'); p = o + i * b + j; q = np.stack([p, p + 1, p + b, p + 1, p + b + 1, p + b], -1).reshape(-1, 3); VI.append(q[:, ::-1] if flip else q)
# ---- the cap: how far out his head goes in every direction, and a little more ----
n = 72; th = np.linspace(-np.pi, np.pi, n + 1); an = np.arctan2(hd[:, 0], hd[:, 2] - c[2]); rim = lambda t: 1.714 + .012 * np.cos(t) - .010 * np.exp(-((np.abs(t) - np.pi) / .9) ** 2)
def reach(t, y): m = (np.abs((an - t + np.pi) % (2 * np.pi) - np.pi) < .22) & (np.abs(hd[:, 1] - y) < .016); return np.hypot(hd[m, 0], hd[m, 2] - c[2]).max() if m.any() else 0
top = hd[:, 1].max() + .013; R0 = np.array([max(reach(t, rim(t)), reach(t, rim(t) + .02)) for t in th]); R0[-1] = R0[0]; k = np.exp(-np.arange(-6, 7) ** 2 / 8.); k /= k.sum(); R0 = np.convolve(np.r_[R0[-7:-1], R0, R0[1:7]], k, 'valid') + .0045; lv = np.linspace(0, 1, 17); P = np.zeros((17, n + 1, 3)); U = np.zeros((17, n + 1, 2))
for i, u in enumerate(lv):
    for j, t in enumerate(th):
        front = np.exp(-(t / .75) ** 2); y0 = rim(t); f = u * np.pi / 2; e = 2.7 + .9 * front; rr = max(0, np.cos(f)) ** (2 / e); hh = np.sin(f) ** (2 / e); r = R0[j] * rr * (1 + .012 * np.sin(np.pi * u)); y = y0 + (top - y0 + .010 * front * (1 - u)) * hh
        seam = .0011 * np.exp(-((((t / (np.pi / 3)) + .5) % 1 - .5) / .035) ** 2) * (u > .16); band = .0012 * np.exp(-((u - .13) / .02) ** 2); r -= seam + band; P[i, j] = [np.sin(t) * r, y, c[2] + np.cos(t) * r]; U[i, j] = [.385 + .19 * (j / n) * (1 - .55 * u) + .19 * .275 * u, .74 + .10 * u]
grid(P, U); bt = P[-1].mean(0)
a = np.linspace(0, 2 * np.pi, 13); b = np.linspace(0, np.pi / 2, 4); grid(np.stack([np.stack([bt[0] + .0055 * np.cos(x) * np.sin(a), np.full(13, bt[1] - .001 + .004 * np.sin(x)), bt[2] + .0055 * np.cos(x) * np.cos(a)], 1) for x in b]), np.tile([.45, .80], (4, 13, 1)))
# the peak: it leaves the front of the rim, dips at the sides and comes down a little over his eyes
m, w = 9, 25; t = np.linspace(-1.02, 1.02, w); up = np.zeros((m, w, 3)); uu = np.zeros((m, w, 2))
for i, s in enumerate(np.linspace(0, 1, m)):
    for j, x in enumerate(t):
        r = np.interp(x, th, R0) - .001; L = .068 * (1 - (abs(x) / 1.02) ** 2.6) ** .55; q = x * (1 - .16 * s); up[i, j] = [np.sin(x) * r + np.sin(q * .55) * L * s, rim(x) + .004 - .30 * L * s - .016 * (np.sin(x) ** 2) * s - .10 * L * s * s, c[2] + np.cos(x) * r + np.cos(q * .55) * L * s]; uu[i, j] = [.40 + .09 * j / w, .90 + .035 * s]
grid(up, uu, flip=True); lo_ = up.copy(); lo_[:, :, 1] -= .0032 * np.linspace(1, .8, m)[:, None]; grid(lo_, uu * 0 + [.04, .67])
grid(np.stack([up[-1], lo_[-1]]), np.stack([uu[-1], uu[-1]]))
# ---- three stripes, sewn on the sleeve: laid on the cloth from the side ----
bp = pos(H, A, 'b_p'); I = A['b_i'].reshape(-1, 3).astype(int); bw, bj = A['b_sw'].reshape(-1, 4) / 255., A['b_si'].reshape(-1, 4); buv = A['b_uv'].reshape(-1, 2) / 65535; V = bp[I]
for sd in (1, -1):
    c0 = V.mean(1); near = (c0[:, 0] * sd > .20) & (np.abs(c0[:, 1] - 1.335) < .08); F = np.nonzero(near)[0]; X = V[F]; zc = np.median(X[..., 2]); print('sleeve', sd, len(F), 'middle z', zc.round(3)); g = 11; PP = np.zeros((g, g, 3)); WW = np.zeros((g, g, 4)); JJ = np.zeros((g, g, 4), int); UU = np.zeros((g, g, 2))
    for i, v in enumerate(np.linspace(0, 1, g)):
        for j, u in enumerate(np.linspace(0, 1, g)):
            y, z = 1.366 - .066 * v, zc + (u - .5) * .062; A_, B_, C_ = X[:, 0, 1:], X[:, 1, 1:], X[:, 2, 1:]; d = (B_[:, 0] - A_[:, 0]) * (C_[:, 1] - A_[:, 1]) - (C_[:, 0] - A_[:, 0]) * (B_[:, 1] - A_[:, 1]); d = np.where(np.abs(d) < 1e-12, 1e-12, d); p = np.array([y, z]); l1 = ((p[0] - A_[:, 0]) * (C_[:, 1] - A_[:, 1]) - (C_[:, 0] - A_[:, 0]) * (p[1] - A_[:, 1])) / d; l2 = ((B_[:, 0] - A_[:, 0]) * (p[1] - A_[:, 1]) - (p[0] - A_[:, 0]) * (B_[:, 1] - A_[:, 1])) / d; ok = (l1 > -1e-4) & (l2 > -1e-4) & (l1 + l2 < 1.0001); assert ok.any(), (y, z); xx = (X[:, 0, 0] * (1 - l1 - l2) + X[:, 1, 0] * l1 + X[:, 2, 0] * l2) * sd; k = np.nonzero(ok)[0][xx[ok].argmax()]; lam = np.array([1 - l1[k] - l2[k], l1[k], l2[k]])
            PP[i, j] = [sd * (xx[k] + .0022), y, z]; W = np.zeros(64); [np.add.at(W, bj[I[F[k]][q]], bw[I[F[k]][q]] * lam[q]) for q in range(3)]; o = np.argsort(-W)[:4]; JJ[i, j] = o; WW[i, j] = W[o] / W[o].sum(); UU[i, j] = [.905 + .09 * u, .865 + .125 * v]
    grid(PP, UU, WW, JJ, flip=sd < 0)
P, U, I, W, J = np.concatenate(VP), np.concatenate(VU), np.concatenate(VI), np.concatenate(VW), np.concatenate(VJ)
fn = np.cross(P[I[:, 1]] - P[I[:, 0]], P[I[:, 2]] - P[I[:, 0]]); N = np.zeros_like(P); [np.add.at(N, I[:, q], fn) for q in range(3)]; key = np.unique(np.round(P * 2e4).astype(int), axis=0, return_inverse=True)[1].ravel(); S = np.zeros((key.max() + 1, 3)); peak = np.zeros(len(P), bool)
N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-12); s0 = len(VP[0]); g0 = N[:s0]; g0 = g0.reshape(17, n + 1, 3); g0[:, 0] = g0[:, -1] = (g0[:, 0] + g0[:, -1]) / 2; g0[-1] = [0, 1, 0]; out = np.sign((g0[4:10] * (VP[0].reshape(17, n + 1, 3)[4:10] - [0, 1.72, c[2]])).sum()); print('cap faces', out)
print('peak up', N[s0 + len(VP[1]):s0 + len(VP[1]) + 50, 1].mean().round(2), 'stripes', N[-242:-121, 0].mean().round(2), N[-121:, 0].mean().round(2)); assert out > 0
ao = np.ones((len(P), 2)); ao[s0 + len(VP[1]) + len(VP[2]):s0 + len(VP[1]) + len(VP[2]) + len(VP[3])] = [.25, .35]
lo, hi = P.min(0), P.max(0); H['arrays']['c_p_lo'], H['arrays']['c_p_hi'] = lo.tolist(), hi.tolist(); wq = np.round(W * 255).astype(int); wq[:, 0] += 255 - wq.sum(1)
A.update(c_p=np.round((P - lo) / (hi - lo) * 65535).astype('u2').ravel(), c_n=np.c_[np.round(N * 127), np.zeros(len(N))].astype('i1').ravel(), c_uv=np.round(U * 65535).astype('u2').ravel(), c_ao=np.round(ao * 255).astype('u1').ravel(), c_si=J.astype('u1').ravel(), c_sw=wq.astype('u1').ravel(), c_i=I.astype('u2').ravel()); blob = bytearray(); print('cap and stripes', len(P), 'points', len(I), 'triangles')
for k, a in A.items():
    while len(blob) % 4: blob.append(0)
    H['arrays'][k] = [{'uint16': 'u2', 'int16': 'i2', 'uint8': 'u1', 'int8': 'i1'}[a.dtype.name], len(blob), int(a.size)]; blob += a.tobytes()
j = json.dumps(H).encode(); j += b' ' * (-len(j) % 4); q = gzip.compress(struct.pack('<I', len(j)) + j + bytes(blob), 9, mtime=0); open(f'{dst}/folk.bin.gz', 'wb').write(q); print('folk.bin.gz', len(q) // 1024, 'KB')
# ---- the pictures ----
b = Image.open(f'{src}/folk_b.webp').convert('RGB'); bn = Image.open(f'{src}/folk_bn.webp').convert('RGB'); S = b.size[0]; q = S / 1000; ravi = b.crop((int(837 * q), int(541 * q), int(958 * q), int(692 * q))); at = (int(900 * q), int(699 * q)); f = ImageFont.truetype('/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf', 160)
w_, h_ = ravi.size; ravi = ravi.crop((0, 0, S - at[0], h_)); d = ImageDraw.Draw(ravi); x0, y0, x1, y1 = [int(v * q) for v in (26, 24, 86, 126)]; d.rectangle([x0, y0, x1, y1], fill=(66, 72, 44)); t = Image.new('RGB', (1000, 260), (66, 72, 44)); e = ImageDraw.Draw(t); bb = e.textbbox((0, 0), 'OSMAN', font=f); t = Image.new('RGB', (bb[2] - bb[0] + 60, bb[3] - bb[1] + 90), (66, 72, 44)); ImageDraw.Draw(t).text((30 - bb[0], 45 - bb[1]), 'OSMAN', font=f, fill=(20, 21, 17)); t = t.resize((y1 - y0 - 6, x1 - x0 - 6), Image.LANCZOS).rotate(90, expand=True); ravi.paste(t, (x0 + 3, y0 + 3)); b.paste(ravi, at)
z = 4; X0, Y0, X1, Y1 = [int(v * S) for v in (.905, .865, .995, .990)]; w, h = X1 - X0, Y1 - Y0; t = Image.new('RGB', (w * z, h * z), (63, 70, 46)); d = ImageDraw.Draw(t); d.rectangle([z * 3, z * 3, w * z - z * 3, h * z - z * 3], outline=(40, 45, 30), width=z)
for i in range(3): y = h * z * (.13 + .24 * i); k = h * z * .13; m = w * z / 2; a = w * z * .39; s = h * z * .22; d.polygon([(m - a, y), (m, y + s), (m + a, y), (m + a, y + k), (m, y + s + k), (m - a, y + k)], fill=(20, 21, 18))
t = t.resize((w, h), Image.LANCZOS); g = np.random.default_rng(2).normal(1, .05, (h, w, 1)); t = Image.fromarray(np.clip(np.asarray(t, 'f') * g, 0, 255).astype('u1')); b.paste(t, (X0, Y0)); fl = Image.new('RGB', (S - at[0], S - at[1]), (128, 128, 0)); bn.paste(fl.crop((0, 0, fl.size[0], h_)), at); bn.paste(fl.crop((0, 0, w + 8, h + 8)), (X0 - 4, Y0 - 4))
b.save(f'{dst}/folk_b.webp', quality=80, method=4); bn.save(f'{dst}/folk_bn.webp', quality=82, method=4); b.crop((int(800 * q), int(500 * q), S, S)).save('tag.png')
