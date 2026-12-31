"""Ravi's and the boy's faces at twice the size, with eyebrows made of hairs and skin that isn't one colour. python tex_head.py ASSETS_IN ASSETS_OUT"""
import sys, gzip, struct, json, numpy as np, os
from PIL import Image
from scipy import ndimage as nd
src, dst = sys.argv[1:3]; S = 2048; d = gzip.open(f'{src}/folk.bin.gz').read(); n = struct.unpack('<I', d[:4])[0]; H = json.loads(d[4:4 + n]); T = {'u2': np.uint16, 'i2': np.int16, 'u1': np.uint8, 'i1': np.int8}
A = {k: np.frombuffer(d, T[a[0]], a[2], 4 + n + a[1]) for k, a in H['arrays'].items() if len(a) == 3 and isinstance(a[0], str)}; uv = A['h_uv'].reshape(-1, 2) / 65535; I = A['h_i'].reshape(-1, 3).astype(int); ey = A['h_eye'].reshape(-1, 4) / 127.; rng = np.random.default_rng(6); MO = [1.6262, 1.6262, 1.6212]
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
WHO = sys.argv[3].split(',') if len(sys.argv) > 3 else ('ravi', 'boy')
for who in WHO:
    lo, hi = np.array(H['arrays'][who + '_p_lo']), np.array(H['arrays'][who + '_p_hi']); P = lo + A[who + '_p'].reshape(-1, 3) / 65535 * (hi - lo); Pm = np.zeros((S, S, 3), 'f'); on = np.zeros((S, S), bool); q = uv * S - .5
    for t in I:
        if ey[t, 3].max() > .1 or ey[t, 2].max() > .4: continue
        a, b, c = q[t]; x0, y0 = np.maximum(np.floor(np.min([a, b, c], 0) - .6).astype(int), 0); x1, y1 = np.minimum(np.ceil(np.max([a, b, c], 0) + .6).astype(int), S - 1); D = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])
        if abs(D) < 1e-9: continue
        X, Y = np.meshgrid(np.arange(x0, x1 + 1), np.arange(y0, y1 + 1)); v = ((X - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (Y - a[1])) / D; w = ((b[0] - a[0]) * (Y - a[1]) - (X - a[0]) * (b[1] - a[1])) / D; e = .6 / max(1, abs(D) ** .5); k = (v >= -e) & (w >= -e) & (v + w <= 1 + e); f = np.stack([1 - v[k] - w[k], v[k], w[k]], 1); Pm[Y[k], X[k]] = f @ P[t]; on[Y[k], X[k]] = True
    im = np.asarray(Image.open(f'{src}/{who}_h.webp').convert('RGB').resize((S, S), Image.LANCZOS), 'f') / 255; lin = im ** 2; lum = lin.mean(2); x, y, z = Pm[..., 0], Pm[..., 1], Pm[..., 2]; ax = np.abs(x); front = on & (z > .085)
    # where the old eyebrows are: the darkest band above the eyes
    zone = front & (ax > .006) & (ax < .068) & (y > 1.682) & (y < 1.728); skin = np.median(lin[front & (y > 1.715) & (y < 1.735) & (ax < .03)], 0); br = zone & (lum < skin.mean() * .55); ys = [np.median(y[br & (np.abs(ax - c) < .004)]) if (br & (np.abs(ax - c) < .004)).sum() > 30 else np.nan for c in np.arange(.012, .064, .006)]; print(who, 'brow y', np.round(ys, 4), 'skin', skin.round(3))
    m = nd.binary_dilation(br, iterations=7); m &= zone | nd.binary_dilation(zone, iterations=4); soft = nd.gaussian_filter(m.astype('f'), 3); hole = ~m & on; w = nd.gaussian_filter(hole.astype('f'), 26); fill = np.stack([nd.gaussian_filter(lin[..., i] * hole, 26) / np.maximum(w, 1e-3) for i in range(3)], 2); lin = lin * (1 - soft[..., None]) + fill * soft[..., None]
    ys = [v if i < 1 or v < np.nanmin(ys[:max(1, i)]) + .006 else np.nan for i, v in enumerate(ys)]; ys[-1] = np.nanmean(ys[4:7]) - .0022; cs = np.arange(.012, .064, .006); ok = ~np.isnan(ys); mid = np.interp(cs, cs[ok], np.array(ys)[ok]); mid = nd.gaussian_filter1d(mid, .9); yy, xx = np.nonzero(zone); pa, pb, side = ax[zone], y[zone], np.sign(x[zone]); dark = np.zeros(len(pa), 'f')
    for _ in range(620):
        s = rng.choice([-1, 1]); u = rng.beta(1.25, 1.5); r = .011 + u * .041; h = np.interp(r, cs, mid) - .0012 * (u > .8); th = .0036 * (1 - ss(.35, 1.05, u) * .72) * ss(-.12, .16, u); r0, h0 = r + rng.normal(0, .0005), h + rng.normal(0, th * .52); an = np.radians(np.interp(u, [0, .25, .7, 1], [72, 34, 6, -20]) + rng.normal(0, 9)); L = rng.uniform(.0045, .0075) * (1 - .3 * u); dx, dy = np.cos(an), np.sin(an); sel = side == s; t = np.clip((pa - r0) * dx + (pb - h0) * dy, 0, L); D = np.hypot(pa - r0 - t * dx, pb - h0 - t * dy); g = np.exp(-(D / (.00032 * (1 - .55 * t / L))) ** 2) * sel * rng.uniform(.5, .85); dark = 1 - (1 - dark) * (1 - g)
    lin[yy, xx] = lin[yy, xx] * (1 - .9 * dark[:, None]) + np.array([.012, .009, .007]) * .9 * dark[:, None]
    if who == 'sgt':   # a moustache, trimmed square above the lip
        zo = front & (ax < .036) & (y > 1.608) & (y < 1.640); yy, xx = np.nonzero(zo); pa, pb, side = ax[zo], y[zo], np.sign(x[zo]); dark = np.zeros(len(pa), 'f')
        for _ in range(900):
            s = rng.choice([-1, 1]); u = rng.beta(1.0, 1.25); r = .0015 + u * .027; h = np.interp(u, [0, .5, 1], MO) + rng.normal(0, .0013); L = rng.uniform(.0045, .0068) * (1 - .25 * u); an = np.radians(np.interp(u, [0, .5, 1], [-84, -62, -44]) + rng.normal(0, 8)); dx, dy = np.cos(an), np.sin(an); r0, h0 = r + rng.normal(0, .0006), h; t = np.clip((pa - r0) * dx + (pb - h0) * dy, 0, L); D = np.hypot(pa - r0 - t * dx, pb - h0 - t * dy); g = np.exp(-(D / (.00034 * (1 - .5 * t / L))) ** 2) * (side == s) * rng.uniform(.5, .85); dark = 1 - (1 - dark) * (1 - g)
        lin[yy, xx] = lin[yy, xx] * (1 - .92 * dark[:, None]) + np.array([.008, .006, .005]) * .92 * dark[:, None]
    # blood nearer the surface on nose, cheeks and ears, a shadow of beard, small marks, and grease in the pores
    f = lambda s, k: (lambda g: (g - g.mean()) / g.std())(nd.gaussian_filter(np.random.default_rng(k).standard_normal((S, S)).astype('f'), s)); mott = 1 + .045 * f(14, 1) + .035 * f(4, 2) + .030 * f(1.3, 3); red = np.exp(-((ax - .036) / .020) ** 2 - ((y - 1.640) / .020) ** 2) * .5 + np.exp(-(ax / .014) ** 2 - ((y - 1.640) / .014) ** 2) * .6; beard = ss(1.636, 1.612, y) * ss(1.555, 1.575, y) * ss(.062, .110, z) + np.exp(-(ax / .024) ** 2 - ((y - 1.622) / .0055) ** 2) * front; beard = np.clip(beard, 0, 1) * (.6 + .4 * (f(1.0, 5) > .4)); mole = np.zeros((S, S), 'f')
    pts = np.argwhere(front & (y < 1.73) & (y > 1.60)); 
    for i in pts[rng.integers(0, len(pts), 13)]: yy0, xx0 = i; r = rng.uniform(1.4, 3.2); Y, X = np.ogrid[-9:10, -9:10]; s_ = (slice(max(0, yy0 - 9), yy0 + 10), slice(max(0, xx0 - 9), xx0 + 10)); g = np.exp(-(X * X + Y * Y) / r ** 2); mole[s_] = np.maximum(mole[s_], g[:mole[s_].shape[0], :mole[s_].shape[1]] * rng.uniform(.25, .7))
    sk = (on & (y > 1.50) & (lin[..., 0] > lin[..., 1] * 1.05)).astype('f'); lin *= (1 + (mott - 1) * sk)[..., None]; lin *= 1 + sk[..., None] * red[..., None] * np.array([.10, -.10, -.14]); lin *= 1 - (sk * beard * (.30 if who == 'ravi' else .46 if who == 'sgt' else .10))[..., None] * np.array([1, .92, .80]); lin *= 1 - (sk * mole * .55)[..., None]
    Image.fromarray(np.clip(np.sqrt(np.clip(lin, 0, 1)) * 255 + .5, 0, 255).astype('u1')).save(f'{dst}/{who}_h.webp', quality=82, method=4); print(who, os.path.getsize(f'{dst}/{who}_h.webp') // 1024, 'KB')
