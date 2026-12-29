"""Poses the CC0 MakeHuman base mesh with plain numpy linear-blend skinning.
Coordinates: metres, y up, facing +z (same as three.js)."""
import gzip, json, os, numpy as np

class Human:
    def __init__(s, data, face=(('asian', 1.),)):
        V, F, G, g = [], [], {}, None
        for l in open(os.path.join(data, '3dobjs/base.obj')):
            if l[:2] == 'v ': V.append([float(x) for x in l.split()[1:4]])
            elif l[:2] == 'g ': g = l.split()[1]; G.setdefault(g, [])
            elif l[:2] == 'f ':
                f = [int(p.split('/')[0]) - 1 for p in l.split()[1:]]
                if len(f) == 4 and f[3] == f[0]: f = f[:3]
                G[g].append(len(F)); F.append(f)
        s.V, s.F, s.G, s.data = np.array(V), F, G, data
        for f, k in face: s.target(f'macrodetails/{f}-male-young', k)
        s.target('macrodetails/universal-male-young-averagemuscle-averageweight')
        s.V *= .1
        s.V[:, 1] -= s.V[s.verts('body'), 1].min()
        s.J = {k: s.V[s.verts(k)].mean(0) for k in G if k.startswith('joint')}
        rig = json.load(open(os.path.join(data, 'rigs/standard/rig.default.json')))
        s.B = rig.get('bones', rig)
        w = json.load(open(os.path.join(data, 'rigs/standard/weights.default.json')))['weights']
        s.bones = list(s.B); s.idx = {b: i for i, b in enumerate(s.bones)}
        s.W = np.zeros((len(s.V), len(s.bones)))
        for b, l in w.items():
            for i, x in l: s.W[i, s.idx[b]] = x
        t = s.W.sum(1, keepdims=True); s.W /= np.where(t > 0, t, 1)
        s.kids = {b: [] for b in s.bones}
        for b in s.bones:
            p = s.B[b].get('parent')
            if p: s.kids[p].append(b)
    def verts(s, g): return sorted({v for f in s.G[g] for v in s.F[f]})
    def target(s, name, k=1.):
        for l in gzip.open(os.path.join(s.data, 'targets', name + '.target.gz'), 'rt'):
            if l[0] == '#' or not l.strip(): continue
            i, x, y, z = l.split(); s.V[int(i)] += k * np.array([float(x), float(y), float(z)])
    def end(s, b, which):
        e = s.B[b][which]
        if e.get('strategy') == 'CUBE' and e['cube_name'] in s.J: return s.J[e['cube_name']]
        if e.get('strategy') == 'VERTEX': return s.V[e['vertex_index']]
        if e.get('strategy') == 'MEAN': return s.V[e['vertex_indices']].mean(0)
        return np.array(e['default_position'])
    def pose(s, rot):
        """rot: bone -> list of (axis, degrees), rest-space axes, applied after the parent."""
        M = {}
        def walk(b, P):
            L = np.eye(4)
            for ax, deg in rot.get(b, []):
                L = turn(ax, deg, s.end(b, 'head')) @ L
            M[b] = P @ L
            for c in s.kids[b]: walk(c, M[b])
        for b in s.bones:
            if not s.B[b].get('parent'): walk(b, np.eye(4))
        A = np.stack([M[b] for b in s.bones]); h = np.c_[s.V, np.ones(len(s.V))]
        return np.einsum('vb,bij,vj->vi', s.W, A, h)[:, :3], M

def turn(ax, deg, at):
    a = np.array(ax, float); a /= np.linalg.norm(a); t = np.radians(deg); x, y, z = a
    K = np.array([[0, -z, y], [z, 0, -x], [-y, x, 0]])
    R = np.eye(3) + np.sin(t) * K + (1 - np.cos(t)) * K @ K
    M = np.eye(4); M[:3, :3] = R; M[:3, 3] = at - R @ at
    return M

def sub(V, F, keep):
    """Sub-mesh of the faces whose vertices are all in keep."""
    keep = set(keep); f = [x for x in F if all(i in keep for i in x)]
    ids = sorted({i for x in f for i in x}); m = {o: n for n, o in enumerate(ids)}
    return V[ids], [[m[i] for i in x] for x in f], ids
