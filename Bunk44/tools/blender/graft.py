"""python graft.py old_bunk.bin new_bunk.bin out.bin name...: takes the named meshes from a partial bake and leaves everything else as it was."""
import sys, json
SIZE = lambda m: dict(pos=m['nv'] * 8, nor=m['nv'] * 4, uv=m['nv'] * 4, prop=m['nv'] * 4, idx=m['ni'] * (4 if m['big'] else 2))
def read(f):
    b = open(f, 'rb').read(); n = int.from_bytes(b[:4], 'little'); return json.loads(b[4:4 + n]), b[4 + n:]
(old, a), (new, b), names = read(sys.argv[1]), read(sys.argv[2]), sys.argv[4:]; blob = bytearray(); fresh = {m['name']: m for m in new['meshes']}
for i, m in enumerate(old['meshes']):
    src = b if m['name'] in names else a; m = dict(fresh[m['name']]) if m['name'] in names else m
    for k, n in SIZE(m).items():
        while len(blob) % 4: blob.append(0)
        o = m[k]; m[k] = len(blob); blob.extend(src[o:o + n])
    old['meshes'][i] = m
j = json.dumps(old).encode(); j += b' ' * (-len(j) % 4); open(sys.argv[3], 'wb').write(len(j).to_bytes(4, 'little') + j + bytes(blob)); print('grafted', names, len(blob) // 1024, 'KB')
