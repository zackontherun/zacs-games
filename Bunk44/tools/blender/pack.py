"""Denoises the baked light and packs everything into the few files the game downloads."""
import sys, numpy as np, gzip, os
from PIL import Image
src, dst = sys.argv[1], sys.argv[2]; os.makedirs(dst, exist_ok=True); size = int(sys.argv[3]) if len(sys.argv) > 3 else 2048
RANGE = dict(lamp=6., corridor=3., moon=3., tube=2., spill=3., ao=1.)
def denoise(v):
    try:
        import oidn
        d = oidn.NewDevice(); oidn.CommitDevice(d); f = oidn.NewFilter(d, 'RTLightmap'); a = np.repeat(v[..., None], 3, 2).astype('f4').copy(order='C'); r = np.zeros_like(a)
        oidn.SetSharedFilterImage(f, 'color', a, oidn.FORMAT_FLOAT3, a.shape[1], a.shape[0]); oidn.SetSharedFilterImage(f, 'output', r, oidn.FORMAT_FLOAT3, a.shape[1], a.shape[0]); oidn.CommitFilter(f); oidn.ExecuteFilter(f); return r.mean(2)
    except ImportError: print('no denoiser'); return v
def fit(a): 
    im = Image.fromarray(a); return im if im.size[0] <= size else im.resize((size, size), Image.LANCZOS)
rng = np.random.default_rng(1); gz = 0
for a in 'AB':
    c = np.sqrt(np.load(f'{src}/col{a}.npy')); fit((c * 255 + .5).astype('u1')).save(f'{dst}/col{a}.webp', quality=82, method=5)
    for i, ls in enumerate((('lamp', 'corridor', 'moon'), ('tube', 'spill', 'ao'))):
        ch = []
        for l in ls:
            v = np.load(f'{src}/{l}{a}.npy'); v = v if l == 'ao' else denoise(v); ch.append(np.sqrt(np.clip(v / RANGE[l], 0, 1)))
        v = np.stack(ch, 2) * 255; v = np.clip(v + rng.random(v.shape), 0, 255).astype('u1'); fit(v).save(f'{dst}/light{a}{i + 1}.jpg', quality=88, subsampling=0, optimize=True)
c = np.sqrt(np.load(f'{src}/colP.npy')); fit((c * 255 + .5).astype('u1')).save(f'{dst}/colP.webp', quality=80, method=5)
open(f'{dst}/bunk.bin.gz', 'wb').write(gzip.compress(open(f'{src}/bunk.bin', 'rb').read(), 9))
for f in sorted(os.listdir(dst)): print(f, os.path.getsize(f'{dst}/{f}') // 1024, 'KB')
