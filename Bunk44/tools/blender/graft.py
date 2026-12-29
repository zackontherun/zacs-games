"""python graft.py old_bunk.bin new_bunk.bin out.bin name...: takes the named meshes from a partial bake and leaves everything else as it was.
A name the old file does not have is added. With `outside.py`'s file the first simple corridor is cut out of staticA, because staticC replaces it."""
import sys, json, numpy as np
SIZE = lambda m: dict(pos=m['nv'] * 8, nor=m['nv'] * 4, uv=m['nv'] * 4, prop=m['nv'] * 4, idx=m['ni'] * (4 if m['big'] else 2))
def read(f):
    b = open(f, 'rb').read(); n = int.from_bytes(b[:4], 'little'); return json.loads(b[4:4 + n]), b[4 + n:]
(old, a), (new, b), names = read(sys.argv[1]), read(sys.argv[2]), sys.argv[4:]; blob = bytearray(); fresh = {m['name']: m for m in new['meshes']}; have = [m['name'] for m in old['meshes']]
def put(raw):
    while len(blob) % 4: blob.append(0)
    o = len(blob); blob.extend(raw); return o
def cut(m, z):
    """Drops every triangle that lies wholly outside the front wall, and the vertices nobody uses any more."""
    P = {k: np.frombuffer(a[m[k]:m[k] + n], 'u1').reshape(m['nv'] if k != 'idx' else m['ni'], -1) for k, n in SIZE(m).items()}
    i = P['idx'].copy().view('u4' if m['big'] else 'u2').reshape(-1, 3).astype('i8'); zs = m['min'][2] + P['pos'].copy().view('u2')[:, 2] / 65535 * m['ext'][2]; t = i[~(zs[i] < z).all(1)]
    keep = np.unique(t); rank = np.zeros(m['nv'], 'i8'); rank[keep] = np.arange(len(keep)); big = len(keep) > 65535; print('cut', m['name'], len(i) - len(t), 'triangles')
    return dict(m, nv=len(keep), ni=int(t.size), big=big, **{k: put(P[k][keep].tobytes()) for k in ('pos', 'nor', 'uv', 'prop')}, idx=put(rank[t].astype('u4' if big else 'u2').tobytes()))
out = []
for m in old['meshes'] + [fresh[n] for n in names if n not in have]:
    n = m['name']; src = b if n in names else a; m = dict(fresh[n]) if n in names else m
    if n == 'staticA' and 'staticC' in names: out.append(cut(m, -.153)); continue
    for k, size in SIZE(m).items(): m[k] = put(src[m[k]:m[k] + size])
    out.append(m)
old['meshes'] = out; old['pics'].update({k: v for k, v in new['pics'].items() if k not in old['pics']})
j = json.dumps(old).encode(); j += b' ' * (-len(j) % 4); open(sys.argv[3], 'wb').write(len(j).to_bytes(4, 'little') + j + bytes(blob)); print('grafted', names, len(blob) // 1024, 'KB')
