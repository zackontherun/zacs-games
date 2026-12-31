"""Packs the real hut: python pack_real.py BAKE_DIR ASSETS_DIR. The old hut file keeps the people; the place in it is replaced."""
import sys, numpy as np, gzip, json, os, struct
from PIL import Image
from scipy.ndimage import gaussian_filter as gf
src, dst = sys.argv[1:3]; ground = sys.argv[3] if len(sys.argv) > 3 else src; RANGE = dict(match=6., torch=3., flash=2., camp=3., ao=1., sky=3.); rng = np.random.default_rng(1); sizes = {}
def save(im, f, **k): im.save(f'{dst}/{f}', **k); sizes[f] = os.path.getsize(f'{dst}/{f}') // 1024
for a in 'DE':
    src = ground if a == 'E' else sys.argv[1]
    c = np.clip(np.load(f'{src}/colour{a}.npy').astype('f'), 0, 1); save(Image.fromarray((np.sqrt(c) * 255 + .5).astype('u1')), f'col{a}.webp', quality=82, method=5)
    n = np.load(f'{src}/normal{a}.npy').astype('f'); save(Image.fromarray(np.clip(n * 255 + .5, 0, 255).astype('u1')), f'nor{a}.webp', quality=80, method=5)
    for i, ls in enumerate((('match', 'torch', 'sky'), ('flash', 'camp', 'ao'))):
        v = np.stack([np.sqrt(np.clip(np.nan_to_num(np.load(f'{src}/{l}{a}.npy').astype('f')).mean(2) / RANGE[l], 0, 1)) for l in ls], 2) * 255; save(Image.fromarray(np.clip(v + rng.random(v.shape), 0, 255).astype('u1')), f'light{a}{i + 1}.jpg', quality=84, subsampling=0 if a == 'D' else 1, optimize=True)
# fine grain for what the nose is close to: wood, soil, grass in r, g, b, with every slow change of shade taken out
T = os.path.dirname(os.path.abspath(__file__)) + '/photos/'; g = []
for f in ('wood', 'dirt2', 'grass2'): x = np.asarray(Image.open(T + f + '.jpg').convert('L').resize((512, 512), Image.LANCZOS), 'f') / 255; x = x - gf(x, 24, mode='wrap'); g.append(np.clip(.5 + x / (x.std() * 5), 0, 1))
save(Image.fromarray((np.stack(g, 2) * 255).astype('u1')), 'grain.jpg', quality=80, subsampling=0, optimize=True)
def read(d): n = struct.unpack('<I', d[:4])[0]; return json.loads(d[4:4 + n]), d[4 + n:]
old, ob = read(gzip.open(os.environ.get('OLD', os.path.dirname(os.path.abspath(__file__)) + '/../../assets/hut.bin.gz')).read()); new, nb = read(open(f'{sys.argv[1]}/place.bin', 'rb').read()); head = dict(old, meshes=[]); blob = bytearray(); g2, gb = read(open(f'{ground}/place.bin', 'rb').read()); names = set()
for h, b in ((g2, gb), (new, nb), (old, ob)):
    for m in h['meshes']:
        if m['name'] in names: continue
        names.add(m['name'])
        m = dict(m)
        for k, n in (('pos', m['nv'] * 8), ('nor', m['nv'] * 4), ('uv', m['nv'] * 4), ('prop', m['nv'] * 4), ('idx', m['ni'] * (4 if m['big'] else 2))):
            while len(blob) % 4: blob.append(0)
            o = len(blob); blob += b[m[k]:m[k] + n]; m[k] = o
        head['meshes'].append(m)
j = json.dumps(head).encode(); j += b' ' * (-len(j) % 4); open(f'{dst}/hut.bin.gz', 'wb').write(gzip.compress(struct.pack('<I', len(j)) + j + bytes(blob), 9)); sizes['hut.bin.gz'] = os.path.getsize(f'{dst}/hut.bin.gz') // 1024; print(sizes, sum(sizes.values()), 'KB')
