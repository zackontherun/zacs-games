"""Denoises the baked light and packs everything into the few files the game downloads."""
import sys, numpy as np, gzip, os
from PIL import Image
src, dst = sys.argv[1], sys.argv[2]; os.makedirs(dst, exist_ok=True); size = int(sys.argv[3]) if len(sys.argv) > 3 else 2048; LIGHT = 1536 if size > 1536 else size; FIG = 1024   # light is soft, so it can be coarser than colour
RANGE = dict(match=6., torch=3., flash=2., camp=3., lamp=6., corridor=3., moon=3., tube=2., spill=3., ao=1., near=3., mid=3., far=3., sky=3., room=3.)
DEV = None
def denoise(v):
    global DEV
    try:
        import oidn
        
        if DEV is None: DEV = oidn.NewDevice(); oidn.CommitDevice(DEV)
        d = DEV; f = oidn.NewFilter(d, 'RTLightmap'); a = np.repeat(v[..., None], 3, 2).astype('f4').copy(order='C'); r = np.zeros_like(a)
        oidn.SetSharedFilterImage(f, 'color', a, oidn.FORMAT_FLOAT3, a.shape[1], a.shape[0]); oidn.SetSharedFilterImage(f, 'output', r, oidn.FORMAT_FLOAT3, a.shape[1], a.shape[0]); oidn.CommitFilter(f); oidn.ExecuteFilter(f); oidn.ReleaseFilter(f); return r.mean(2)   # released, or every layer keeps about 2 GB
    except ImportError: print('no denoiser'); return v
def fit(a, size=size):
    im = Image.fromarray(a); return im if im.size[0] <= size else im.resize((size, size), Image.LANCZOS)
rng = np.random.default_rng(1); gz = 0
if os.path.exists(f'{src}/colD.npy'):   # the range hut is a file of its own
    for a, n in (('D', min(size, 2048)), ('Q', 1024)): c = np.sqrt(np.load(f'{src}/col{a}.npy')); fit((c * 255 + .5).astype('u1'), n).save(f'{dst}/col{a}.webp', quality=80, method=5)
    for i, ls in enumerate((('match', 'torch', 'sky'), ('flash', 'camp', 'ao'))):
        v = np.stack([np.sqrt(np.clip((lambda v: v if l == 'ao' else denoise(v))(np.load(f'{src}/{l}D.npy')) / RANGE[l], 0, 1)) for l in ls], 2) * 255; Image.fromarray(np.clip(v + rng.random(v.shape), 0, 255).astype('u1')).save(f'{dst}/lightD{i + 1}.jpg', quality=85, subsampling=0, optimize=True)
    open(f'{dst}/hut.bin.gz', 'wb').write(gzip.compress(open(f'{src}/hut.bin', 'rb').read(), 9)); print({f: os.path.getsize(f'{dst}/{f}') // 1024 for f in ('colD.webp', 'colQ.webp', 'lightD1.jpg', 'lightD2.jpg', 'hut.bin.gz')}); sys.exit()
OUT = os.path.exists(f'{src}/colC.npy')   # a corridor bake holds atlas C alone
if OUT: LIGHT = 1024
for a in 'C' if OUT else 'AB':
    c = np.sqrt(np.load(f'{src}/col{a}.npy')); fit((c * 255 + .5).astype('u1')).save(f'{dst}/col{a}.webp', quality=82, method=5)
    for i, ls in enumerate((('near', 'mid', 'far'), ('sky', 'room', 'ao')) if OUT else (('lamp', 'corridor', 'moon'), ('tube', 'spill', 'ao'))):
        ch = []
        for l in ls:
            v = np.load(f'{src}/{l}{a}.npy'); v = v if l == 'ao' else denoise(v); ch.append(np.sqrt(np.clip(v / RANGE[l], 0, 1)))
        v = np.stack(ch, 2) * 255; v = np.clip(v + rng.random(v.shape), 0, 255).astype('u1'); fit(v, LIGHT).save(f'{dst}/light{a}{i + 1}.jpg', quality=86, subsampling=0, optimize=True)
if OUT: sys.exit()   # graft.py puts its meshes into bunk.bin
c = np.sqrt(np.load(f'{src}/colP.npy')); fit((c * 255 + .5).astype('u1'), FIG).save(f'{dst}/colP.webp', quality=80, method=5)
open(f'{dst}/bunk.bin.gz', 'wb').write(gzip.compress(open(f'{src}/bunk.bin', 'rb').read(), 9))
for f in sorted(os.listdir(dst)): print(f, os.path.getsize(f'{dst}/{f}') // 1024, 'KB')
