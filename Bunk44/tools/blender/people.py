"""Sleepers under simulated blankets, the figure at the door, and the player's hand poses."""
import bpy, bmesh, os, math, numpy as np
from human import Human, sub, turn
from kit import b2
CACHE = os.environ.get('B44_CACHE', '/home/user/work/cache'); os.makedirs(CACHE, exist_ok=True)
H = Human(os.environ.get('MH_DATA', '/home/user/work/dl/mh/mpfb2-master/src/mpfb/data'))
X, Y, Z = (1, 0, 0), (0, 1, 0), (0, 0, 1)
arm = lambda sd, *r: {f'upperarm01.{sd}': r[0], f'lowerarm01.{sd}': r[1]}
SLEEP = {
 # on his side, knees drawn up, one arm under the pillow
 'side': ({'upperleg01.L': [(X, -62)], 'upperleg01.R': [(X, -40)], 'lowerleg01.L': [(X, 78)], 'lowerleg01.R': [(X, 58)], 'spine03': [(X, 10)], 'spine01': [(X, 12)], 'neck02': [(X, 14)],
           'upperarm01.L': [(Z, -38), (X, -50)], 'upperarm01.R': [(Z, 42), (X, -72)], 'lowerarm01.L': [(X, -62)], 'lowerarm01.R': [(X, -75)]}, 'side'),
 # flat on his back
 'back': ({'upperleg01.L': [(Z, 5)], 'upperleg01.R': [(Z, -9), (X, -14)], 'lowerleg01.R': [(X, 26)], 'upperarm01.L': [(Z, -42)], 'upperarm01.R': [(Z, 40), (X, -18)], 'lowerarm01.R': [(X, -58), (Y, 45)], 'neck02': [(Y, 28), (X, 12)]}, 'back'),
 # curled tight, face to the wall
 'curl': ({'upperleg01.L': [(X, -88)], 'upperleg01.R': [(X, -76)], 'lowerleg01.L': [(X, 104)], 'lowerleg01.R': [(X, 98)], 'spine03': [(X, 18)], 'spine01': [(X, 20)], 'neck02': [(X, 24)],
           'upperarm01.L': [(Z, -46), (X, -62)], 'upperarm01.R': [(Z, 46), (X, -55)], 'lowerarm01.L': [(X, -88)], 'lowerarm01.R': [(X, -96)]}, 'side'),
}
def tint(ids, shirt=False):
    p = H.V[ids]; r = np.random.default_rng(4).random(len(p)); c = np.tile([.42, .255, .17], (len(p), 1)); c *= (1 + .08 * (r - .5))[:, None]
    if shirt: c[(p[:, 1] < 1.395 - .5 * np.maximum(0, .06 - np.abs(p[:, 0]))) & (np.abs(p[:, 0]) < .27)] = [.30, .31, .29]
    hair = (p[:, 1] > 1.515 + .72 * p[:, 2] + .012 * (r - .5)) & (np.abs(p[:, 0]) < .1) & (p[:, 1] > 1.44)
    ear = (np.abs(p[:, 0]) > .072) & (p[:, 1] < 1.56) & (p[:, 2] > -.02) & (p[:, 1] > 1.44); c[hair & ~ear] = [.012, .011, .011]
    return c
def lying(name):
    """Bed space: x from foot (0) to head (1.9), y up from the mattress, z across."""
    rot, kind = SLEEP[name]; V, _ = H.pose(rot); body = H.verts('body')
    c = V[body].mean(0); V = V - c
    if kind == 'side': P = np.c_[V[:, 1], V[:, 0], -V[:, 2]] * [1, 1, 1]
    else: P = np.c_[V[:, 1], V[:, 2], V[:, 0]]
    P[:, 1] -= np.percentile(P[body, 1], .6) ; P[:, 0] += 1.80 - P[body, 0].max()
    P[:, 2] -= P[body, 2].mean() * .6
    return P
def drape(name, collide, seed=0, frames=42, top=1.46, nx=74, nz=66, w=1.62, l=1.60):
    f = f'{CACHE}/drape_{name}.npz'
    if os.path.exists(f): d = np.load(f, allow_pickle=True); return d['v'], [list(x) for x in d['f']]
    sc = bpy.data.scenes.new('sim'); bpy.context.window_manager; win = sc
    def link(n, V, F):
        me = bpy.data.meshes.new(n); me.from_pydata([b2(p) for p in V], [], F); bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new(n, me); sc.collection.objects.link(o); return o
    for i, (V, F) in enumerate(collide):
        o = link(f'c{i}', V, F); m = o.modifiers.new('c', 'COLLISION'); o.collision.thickness_outer = .012; o.collision.cloth_friction = 60
    rng = np.random.default_rng(seed); V = []; F = []
    for j in range(nz):
        for i in range(nx):
            x = top - l + l * i / (nx - 1); z = -w / 2 + w * j / (nz - 1)
            V.append((x + .02 * math.sin(z * 9 + seed), .47 + .012 * math.sin(x * 11 + z * 5 + seed) + .006 * rng.random(), z + .03 * math.sin(x * 4 + seed)))
    for j in range(nz - 1):
        for i in range(nx - 1): a = j * nx + i; F.append([a, a + nx, a + nx + 1, a + 1])
    o = link('b', V, F); m = o.modifiers.new('cl', 'CLOTH'); s = m.settings
    s.quality = 8; s.mass = .15; s.tension_stiffness = s.compression_stiffness = 14; s.shear_stiffness = 5; s.bending_stiffness = .9; s.air_damping = 1.2
    m.collision_settings.distance_min = .012; m.collision_settings.collision_quality = 3; m.collision_settings.use_self_collision = False; m.point_cache.frame_end = frames
    for fr in range(1, frames + 1):
        sc.frame_set(fr)
        dg = sc.view_layers[0].depsgraph; dg.update()
    me = o.evaluated_get(sc.view_layers[0].depsgraph).to_mesh()
    P = np.array([(v.co.x, v.co.z, -v.co.y) for v in me.vertices]); bpy.data.scenes.remove(sc)
    np.savez(f, v=P, f=np.array(F, dtype=object)); return P, F
MATT = ([(x, y, z) for y in (-.14, 0) for x in (-.02, 1.9) for z in (-.44, .44)], [[0, 1, 3, 2], [4, 6, 7, 5], [0, 4, 5, 1], [2, 3, 7, 6], [0, 2, 6, 4], [1, 5, 7, 3]])
def sleeper(name, whole=False):
    P = lying(name); body = H.verts('body'); V, F, _ = sub(P, H.F, body)
    if whole: return drape(name + '_whole', [(V, F), MATT], seed=2, top=1.93, l=1.75, frames=34), None
    bl = drape(name, [(V, F), MATT], seed=len(name), top=1.60, l=1.72, frames=34); keep = [i for i in body if P[i, 0] > 1.18]
    V, F, ids = sub(P, H.F, keep); return bl, (V, F, tint(ids, True))
def kitbag():
    """What is really under Ravi's blanket: a duffel and a rolled towel, laid end to end."""
    V, F = [], []
    for x0, x1, r, zc in [(.25, .98, .15, .03), (1.0, 1.42, .17, -.04)]:
        n0 = len(V)
        for i in range(13):
            t = i / 12; x = x0 + (x1 - x0) * t; q = r * (1 - abs(2 * t - 1) ** 5 * .45) * (1 + .05 * math.sin(t * 17))
            for k in range(16): a = k * math.pi / 8; V.append((x, q * .95 + q * math.sin(a), zc + q * 1.05 * math.cos(a)))
        for i in range(12):
            for k in range(16): a, b = n0 + i * 16 + k, n0 + i * 16 + (k + 1) % 16; F.append([a, b, b + 16, a + 16])
        F += [[n0 + k for k in range(16)][::-1], [n0 + 12 * 16 + k for k in range(16)]]
    return np.array(V), F

def standing(kind):
    if kind == 'it': rot = {'upperarm01.L': [(Z, -47)], 'upperarm01.R': [(Z, 47)], 'lowerarm01.L': [(Z, -4), (X, -4)], 'lowerarm01.R': [(Z, 4), (X, -4)], 'neck02': [(X, 9)], 'head': [(X, 6)], 'upperleg01.L': [(Z, -4)], 'upperleg01.R': [(Z, 4)]}
    else: rot = {'spine03': [(X, 14), (Z, -7)], 'spine01': [(X, 12)], 'neck02': [(X, 20)], 'upperarm01.L': [(Z, 34), (X, -28)], 'lowerarm01.L': [(X, -52)], 'upperarm01.R': [(Z, 45), (X, -8)], 'lowerarm01.R': [(X, -30)], 'upperleg01.R': [(X, -24)], 'lowerleg01.R': [(X, 52)], 'upperleg01.L': [(X, -4), (Z, -3)]}
    V, M = H.pose(rot); b = H.verts('body'); V[:, 1] -= V[b, 1].min(); return V, M

def person(kind):
    V, M = standing(kind); body = H.verts('body'); tights = H.verts('helper-tights')
    bone = lambda i: H.bones[int(H.W[i].argmax())]
    bare = [i for i in body if any(k in bone(i) for k in ('finger', 'wrist', 'metacarpal', 'neck0', 'head', 'oris', 'oculi', 'orbic', 'levator', 'risor', 'tempor', 'special', 'jaw', 'eye', 'tongue')) or H.V[i, 1] > 1.40]
    skin = sub(V, H.F, bare); cV, cF, ids = sub(V, H.F, tights); n = np.zeros_like(cV)
    for f in cF:
        a = np.cross(cV[f[1]] - cV[f[0]], cV[f[2]] - cV[f[0]])
        for i in f: n[i] += a
    n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-9; r = H.V[ids]
    loose = .012 + .012 * np.clip(1 - np.abs(r[:, 1] - .45) / .4, 0, 1) + .012 * np.exp(-((r[:, 1] - .92) / .1) ** 2) + .006 * np.sin(r[:, 1] * 60 + r[:, 0] * 25) * np.sin(r[:, 0] * 40 + r[:, 2] * 30)
    cV = cV + n * loose[:, None]; keep = [i for i in range(len(cV)) if .155 < r[i, 1] < 1.415]   # trousers are tucked into the boots
    cl = sub(cV, cF, keep); feet = {s: V[H.verts(f'joint-{s}-foot-1')].mean(0) if f'joint-{s}-foot-1' in H.G else None for s in 'lr'}
    return dict(skin=(skin[0], skin[1], tint(skin[2])), cloth=cl[:2], M=M)
