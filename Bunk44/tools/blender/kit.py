"""Small modelling kit. All coordinates are three.js style: x right, y up, z towards the player."""
import bpy, bmesh, math, numpy as np
from mathutils import Matrix, Vector
OBJ = {}
AX = {'x': (1, 0, 0), 'y': (0, 1, 0), 'z': (0, 0, 1)}
b2 = lambda p: (p[0], -p[2], p[1])

def rotm(rot):
    m = np.eye(3)
    for ax, deg in rot or []:
        a = np.array(AX.get(ax, ax), float); a /= np.linalg.norm(a); t = math.radians(deg); x, y, z = a
        K = np.array([[0, -z, y], [z, 0, -x], [-y, x, 0]]); m = (np.eye(3) + math.sin(t) * K + (1 - math.cos(t)) * K @ K) @ m
    return m

class Obj:
    def __init__(s, name, pivot=(0, 0, 0), atlas='A'):
        s.name, s.pivot, s.atlas = name, np.array(pivot, float), atlas
        s.V, s.F, s.M, s.S, s.mats, s.uv, s.T = [], [], [], [], [], {}, []
        OBJ[name] = s
    def add(s, V, F, mat, smooth=False, rot=None, at=None, uv=None, tint=None):
        V = np.array(V, float)
        if rot is not None: V = V @ rotm(rot).T
        if at is not None: V = V + np.array(at)
        if mat not in s.mats: s.mats.append(mat)
        n = len(s.V); k = s.mats.index(mat)
        s.V += V.tolist(); s.T += [list(t) for t in tint] if tint is not None else [[1, 1, 1]] * len(V)
        for i, f in enumerate(F):
            if uv is not None: s.uv[len(s.F)] = [uv[j] for j in f]
            s.F.append([j + n for j in f]); s.M.append(k); s.S.append(smooth)
        return s
    def _bm(s, bm, mat, smooth, rot, at):
        bm.verts.index_update()
        s.add([v.co[:] for v in bm.verts], [[v.index for v in f.verts] for f in bm.faces], mat, smooth, rot, at); bm.free(); return s
    def box(s, c, size, mat, bevel=.004, rot=None, seg=1, smooth=False, taper=None):
        bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
        for v in bm.verts:
            v.co = Vector((v.co.x * size[0], v.co.y * size[1], v.co.z * size[2]))
            if taper and v.co.y > 0: v.co.x *= taper[0]; v.co.z *= taper[1]
        if bevel: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=min(bevel, min(size) * .49), segments=seg, profile=.5, affect='EDGES')
        return s._bm(bm, mat, smooth or seg > 1, rot, c)
    def lathe(s, c, prof, mat, n=20, rot=None, smooth=True, scale=(1, 1), caps=True):
        V, F = [], []
        for r, y in prof:
            for i in range(n):
                a = 2 * math.pi * i / n; V.append((r * math.cos(a) * scale[0], y, r * math.sin(a) * scale[1]))
        for j in range(len(prof) - 1):
            for i in range(n):
                k = (i + 1) % n; F.append([j * n + i, (j + 1) * n + i, (j + 1) * n + k, j * n + k])
        if caps and prof[0][0] > 1e-5: F.append([i for i in range(n)])
        if caps and prof[-1][0] > 1e-5: F.append([(len(prof) - 1) * n + i for i in range(n)][::-1])
        return s.add(V, F, mat, smooth, rot, c)
    def cyl(s, c, r, h, mat, axis='y', n=14, bevel=0, r2=None, smooth=True):
        r2 = r if r2 is None else r2; e = bevel
        prof = [(r, -h / 2), (r2, h / 2)] if not e else [(r - e, -h / 2), (r, -h / 2 + e), (r2, h / 2 - e), (r2 - e, h / 2)]
        rot = {'y': None, 'x': [('z', -90)], 'z': [('x', 90)]}[axis]
        return s.lathe(c, prof, mat, n, rot, smooth)
    def tube(s, path, r, mat, n=8, flat=1., cap=True):
        P = np.array(path, float); V, F = [], []
        T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True)
        u = np.cross(T[0], (0, 1, 0)); u = u if np.linalg.norm(u) > .1 else np.cross(T[0], (1, 0, 0)); u /= np.linalg.norm(u)
        R = r if hasattr(r, '__len__') else [r] * len(P)
        for p, t, q in zip(P, T, R):
            u = u - t * (u @ t); u /= np.linalg.norm(u); w = np.cross(t, u)
            for i in range(n):
                a = 2 * math.pi * i / n; V.append(p + q * (math.cos(a) * u + flat * math.sin(a) * w))
        for j in range(len(P) - 1):
            for i in range(n): k = (i + 1) % n; F.append([j * n + i, j * n + k, (j + 1) * n + k, (j + 1) * n + i])
        if cap: F += [list(range(n))[::-1], [(len(P) - 1) * n + i for i in range(n)]]
        return s.add(V, F, mat, True)
    def quad(s, c, w, h, mat, rot=None):
        """Faces +z before rotation; carries a 0..1 uv for a runtime picture."""
        return s.add([(-w / 2, -h / 2, 0), (w / 2, -h / 2, 0), (w / 2, h / 2, 0), (-w / 2, h / 2, 0)], [[0, 1, 2, 3]], mat, False, rot, c, uv=[(0, 0), (1, 0), (1, 1), (0, 1)])
    def wall(s, xs, ys, holes, mat, put, depth=0, step=.0):
        """Grid wall with holes; put maps (u,v,d) to 3D, d>0 goes into the wall."""
        ids, V, F = {}, [], []
        def v(x, y, d=0):
            k = (round(x, 5), round(y, 5), d)
            if k not in ids: ids[k] = len(V); V.append(put(x, y, d))
            return ids[k]
        hole = lambda i, j: any(xs[i] >= a - 1e-6 and xs[i + 1] <= b + 1e-6 and ys[j] >= c - 1e-6 and ys[j + 1] <= d + 1e-6 for a, b, c, d in holes)
        for i in range(len(xs) - 1):
            for j in range(len(ys) - 1):
                if not hole(i, j): F.append([v(xs[i], ys[j]), v(xs[i + 1], ys[j]), v(xs[i + 1], ys[j + 1]), v(xs[i], ys[j + 1])])
        for a, b, c, d in (holes if depth else []):
            for p, q in [((a, c), (b, c)), ((b, c), (b, d)), ((b, d), (a, d)), ((a, d), (a, c))]:
                F.append([v(*p), v(*q), v(*q, depth), v(*p, depth)][::-1])
        return s.add(V, F, mat)
    def build(s, mats, fix=True):
        me = bpy.data.meshes.new(s.name); V = np.array(s.V) - s.pivot
        me.from_pydata([b2(p) for p in V], [], s.F); me.update()
        if s.name == 'kitbag': bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
        o = bpy.data.objects.new(s.name, me); bpy.context.scene.collection.objects.link(o); o.location = b2(s.pivot)
        for m in s.mats: me.materials.append(mats[m])
        me.polygons.foreach_set('material_index', s.M); me.polygons.foreach_set('use_smooth', s.S)
        uv = me.uv_layers.new(name='pic')
        ca = me.color_attributes.new('tint', 'FLOAT_COLOR', 'POINT')
        ca.data.foreach_set('color', np.c_[np.array(s.T), np.ones(len(s.T))].ravel().astype('f'))
        for fi, c in s.uv.items():
            for li, t in zip(me.polygons[fi].loop_indices, c): uv.data[li].uv = t
        return o
