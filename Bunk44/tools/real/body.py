"""Ravi's and the boy's body again: twice as fine and round where it was cut from flat pieces, cloth that creases, pockets that stand up.
python body.py ASSETS_IN ASSETS_OUT"""
import gzip, os, struct, json, sys, numpy as np
from PIL import Image
from scipy import ndimage as nd
src, dst = sys.argv[1:3]; d = gzip.open(f'{src}/folk.bin.gz').read(); n = struct.unpack('<I', d[:4])[0]; H = json.loads(d[4:4 + n]); A = {}; T = {'u2': np.uint16, 'i2': np.int16, 'u1': np.uint8, 'i1': np.int8}
for k, a in H['arrays'].items():
    if len(a) == 3 and isinstance(a[0], str): A[k] = np.frombuffer(d, T[a[0]], a[2], 4 + n + a[1]).copy()
pos = lambda k: np.array(H['arrays'][k + '_lo']) + A[k].reshape(-1, 3) / 65535 * (np.array(H['arrays'][k + '_hi']) - np.array(H['arrays'][k + '_lo']))
P = pos('b_p'); I = A['b_i'].reshape(-1, 3).astype(int); nv = len(P); C = {'uv': A['b_uv'].reshape(-1, 2) / 65535, 'uv2': A['b_uv2'].reshape(-1, 2) / 65535, 'ao': A['b_ao'].reshape(-1, 2) / 255.}
W = np.zeros((nv, 37)); np.add.at(W, (np.repeat(np.arange(nv), 4), A['b_si'].astype(int)), A['b_sw'] / 255.); W /= np.maximum(W.sum(1, keepdims=True), 1e-6)
# one skin again: points that lie on each other are one point, unless the cloth turns back on itself there
Nn = A['b_n'].reshape(-1, 4)[:, :3] / 127.; key = np.unique(np.c_[np.round(P * 1e4), np.round(Nn * 1.2)].astype(int), axis=0, return_inverse=True)[1].ravel(); m = key.max() + 1; cnt = np.bincount(key, minlength=m)
avg = lambda X: np.stack([np.bincount(key, X[:, i], m) / cnt for i in range(X.shape[1])], 1); MP, MW = avg(P), avg(W); F = key[I]; good = (F[:, 0] != F[:, 1]) & (F[:, 1] != F[:, 2]) & (F[:, 0] != F[:, 2]); F, I = F[good], I[good]; print('verts', nv, '->', m, 'tris', len(F))
def sub(F, I, X, keep, C, nv):
    """Loop's rule: every edge gives a point, every point settles between its neighbours. keep: 0..1, how much a point stays where it was."""
    E = np.sort(np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]), 1); u, inv, c = np.unique(E, axis=0, return_inverse=True, return_counts=True); inv = inv.ravel(); opp = np.concatenate([F[:, 2], F[:, 0], F[:, 1]]); ne = len(u); nx = len(X); osum = np.zeros((ne, X.shape[1])); np.add.at(osum, inv, X[opp]); inner = c == 2
    e = (X[u[:, 0]] + X[u[:, 1]]) / 2; lin = e.copy(); e[inner] = .375 * (X[u[inner, 0]] + X[u[inner, 1]]) + .125 * osum[inner]
    s = np.zeros_like(X); k = np.zeros(nx); bs = np.zeros_like(X); bk = np.zeros(nx)
    for a, b in ((0, 1), (1, 0)): np.add.at(s, u[:, a], X[u[:, b]]); np.add.at(k, u[:, a], 1); q = c != 2; np.add.at(bs, u[q, a], X[u[q, b]]); np.add.at(bk, u[q, a], 1)
    be = np.where(k > 3, 3 / (8 * np.maximum(k, 1)), 3 / 16); v = X * (1 - k * be)[:, None] + s * be[:, None]; b2 = bk == 2; v[b2] = .75 * X[b2] + .125 * bs[b2]; v[(bk > 0) & ~b2] = X[(bk > 0) & ~b2]; v = v * (1 - keep[:, None]) + X * keep[:, None]; ke = (keep[u[:, 0]] + keep[u[:, 1]])[:, None] / 2; e = e * (1 - ke) + lin * ke
    # only in and out, never along the cloth, or the pattern printed on it would be dragged about
    q = np.cross(X[F[:, 1], :3] - X[F[:, 0], :3], X[F[:, 2], :3] - X[F[:, 0], :3]); N = np.zeros((nx, 3)); [np.add.at(N, F[:, i], q) for i in range(3)]; N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-12); M = N[u[:, 0]] + N[u[:, 1]]; M /= np.maximum(np.linalg.norm(M, axis=1, keepdims=True), 1e-12)
    v[:, :3] = X[:, :3] + N * ((v - X)[:, :3] * N).sum(1, keepdims=True); e[:, :3] = lin[:, :3] + M * ((e - lin)[:, :3] * M).sum(1, keepdims=True)
    nf = len(F); m0, m1, m2 = [inv[i * nf:(i + 1) * nf] + nx for i in range(3)]; F2 = np.concatenate([np.c_[F[:, 0], m0, m2], np.c_[m0, F[:, 1], m1], np.c_[m2, m1, F[:, 2]], np.c_[m0, m1, m2]])
    # the pictures: seams stay seams
    CE = np.sort(np.concatenate([I[:, [0, 1]], I[:, [1, 2]], I[:, [2, 0]]]), 1); cu, ci = np.unique(CE, axis=0, return_inverse=True); ci = ci.ravel(); c0, c1, c2 = [ci[i * nf:(i + 1) * nf] + nv for i in range(3)]; I2 = np.concatenate([np.c_[I[:, 0], c0, c2], np.c_[c0, I[:, 1], c1], np.c_[c2, c1, I[:, 2]], np.c_[c0, c1, c2]]); C2 = {q: np.concatenate([x, (x[cu[:, 0]] + x[cu[:, 1]]) / 2]) for q, x in C.items()}
    return F2, I2, np.concatenate([v, e]), np.concatenate([keep, ke[:, 0]]), C2, nv + len(cu)
bn = np.asarray(Image.open(f'{src}/folk_bn.webp').convert('RGB'), 'f') / 255; S0 = bn.shape[0]; at = lambda img, uv: img[np.clip((uv[:, 1] * S0).astype(int), 0, S0 - 1), np.clip((uv[:, 0] * S0).astype(int), 0, S0 - 1)]
kind = np.zeros(m); np.maximum.at(kind, key, at(bn, C['uv'])[:, 2]); keep = np.where((kind > .3) & (kind < .7), .55, 0.)   # hands and arms were round already
X = np.c_[MP, MW]; F, I, X, keep, C, nv = sub(F, I, X, keep, C, nv); P, W = X[:, :3], X[:, 3:]; print('fine', len(P), 'tris', len(F))
fn = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]]); VN = np.zeros_like(P); [np.add.at(VN, F[:, i], fn) for i in range(3)]; VN /= np.maximum(np.linalg.norm(VN, axis=1, keepdims=True), 1e-12)
back = np.zeros(nv, int); back[I.ravel()] = F.ravel(); used = np.unique(I); re = np.full(nv, -1); re[used] = np.arange(len(used)); I = re[I]; back = back[used]; C = {q: x[used] for q, x in C.items()}; Pc, Nc, Wc = P[back], VN[back], W[back]
o = np.argsort(-Wc, 1)[:, :4]; w = np.take_along_axis(Wc, o, 1); w /= w.sum(1, keepdims=True); wq = np.round(w * 255).astype(int); wq[:, 0] += 255 - wq.sum(1)
lo, hi = Pc.min(0), Pc.max(0); H['arrays']['b_p_lo'], H['arrays']['b_p_hi'] = lo.tolist(), hi.tolist(); new = dict(b_p=np.round((Pc - lo) / (hi - lo) * 65535).astype('u2'), b_n=np.c_[np.round(Nc * 127), np.zeros(len(Nc))].astype('i1'), b_uv=np.round(C['uv'] * 65535).astype('u2'), b_uv2=np.round(C['uv2'] * 65535).astype('u2'), b_ao=np.round(C['ao'] * 255).astype('u1'), b_si=o.astype('u1'), b_sw=wq.astype('u1'), b_i=I.astype('u2'))
assert len(Pc) < 65536, len(Pc); print('corners', len(Pc)); np.savez(os.environ.get('FINE', '/tmp/bunk44-fine.npz'), P=Pc, N=Nc, W=Wc, I=I, uv=C['uv'], uv2=C['uv2'], bones=np.array([b[2:5] for b in H['bones']]), names=np.array([b[0] for b in H['bones']]))
A.update({k: v.ravel() for k, v in new.items()}); A.pop('b_k', None); H['arrays'].pop('b_k', None); blob = bytearray()
for k, a in A.items():
    while len(blob) % 4: blob.append(0)
    H['arrays'][k] = [{'uint16': 'u2', 'int16': 'i2', 'uint8': 'u1', 'int8': 'i1'}[a.dtype.name], len(blob), int(a.size)]; blob += a.tobytes()
j = json.dumps(H).encode(); j += b' ' * (-len(j) % 4); q = gzip.compress(struct.pack('<I', len(j)) + j + bytes(blob), 9); open(f'{dst}/folk.bin.gz', 'wb').write(q); print('folk.bin.gz', len(q) // 1024, 'KB')
