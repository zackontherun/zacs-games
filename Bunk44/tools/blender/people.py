"""Sleepers under simulated blankets, the figure at the door, and the player's hand poses."""
import bpy, bmesh, os, math, numpy as np
from human import Human, sub, turn
from kit import b2
CACHE = os.environ.get('B44_CACHE', '/home/user/work/cache'); os.makedirs(CACHE, exist_ok=True)
H = Human(os.environ.get('MH_DATA', '/home/user/work/dl/mh/mpfb2-master/src/mpfb/data'))
def another_face(mix):
    """The same body with somebody else's head on it, lined up by the eyes, so that collars and hairlines still fit."""
    d = os.environ.get('MH_DATA', '/home/user/work/dl/mh/mpfb2-master/src/mpfb/data'); a, b = Human(d), Human(d, mix); eye = lambda h: (h.J['joint-l-eye'] + h.J['joint-r-eye']) / 2; tall = lambda h: h.V[h.verts('body'), 1].max() - eye(h)[1]
    k = np.clip((a.V[:, 1] - 1.43) / .07, 0, 1) * (np.abs(a.V[:, 0]) < .13); k = (k * k * (3 - 2 * k))[:, None]; a.V = a.V + k * ((b.V - eye(b)) * tall(a) / tall(b) + eye(a) - a.V); a.J = {j: a.V[a.verts(j)].mean(0) for j in a.J}; return a
RAVI = another_face((('caucasian', .72), ('african', .28)))
X, Y, Z = (1, 0, 0), (0, 1, 0), (0, 0, 1)
arm = lambda sd, *r: {f'upperarm01.{sd}': r[0], f'lowerarm01.{sd}': r[1]}
SLEEP = {
 # on his side, knees drawn up, one arm under the pillow
 'side': ({'upperleg01.L': [(X, -62)], 'upperleg01.R': [(X, -40)], 'lowerleg01.L': [(X, 78)], 'lowerleg01.R': [(X, 58)], 'spine03': [(X, 10)], 'spine01': [(X, 12)], 'neck02': [(X, 14)],
           'upperarm01.L': [(Z, -38), (X, -50)], 'upperarm01.R': [(Z, 42), (X, -72)], 'lowerarm01.L': [(X, -62)], 'lowerarm01.R': [(X, -75)]}, 'side'),
 # flat on his back
 'back': ({'upperleg01.L': [(Z, 5)], 'upperleg01.R': [(Z, -9), (X, -14)], 'lowerleg01.R': [(X, 26)], 'upperarm01.L': [(Z, -44)], 'upperarm01.R': [(Z, 43)], 'neck02': [(Y, 28), (X, 12)]}, 'back'),
 # curled tight, face to the wall
 'curl': ({'upperleg01.L': [(X, -88)], 'upperleg01.R': [(X, -76)], 'lowerleg01.L': [(X, 104)], 'lowerleg01.R': [(X, 98)], 'spine03': [(X, 18)], 'spine01': [(X, 20)], 'neck02': [(X, 24)],
           'upperarm01.L': [(Z, -46), (X, -62)], 'upperarm01.R': [(Z, 46), (X, -55)], 'lowerarm01.L': [(X, -88)], 'lowerarm01.R': [(X, -96)]}, 'side'),
}
TONE = {'lee': [.42, .255, .17], 'ravi': [.20, .108, .066]}
def tint(ids, shirt=False, who='lee', hurt=False):
    p = H.V[ids]; r = np.random.default_rng(4).random(len(p)); c = np.tile(TONE[who], (len(p), 1)); c *= (1 + .08 * (r - .5))[:, None]
    if shirt: c[(p[:, 1] < 1.395 - .5 * np.maximum(0, .06 - np.abs(p[:, 0]))) & (np.abs(p[:, 0]) < .27)] = [.30, .31, .29]
    hair = (p[:, 1] > 1.515 + .72 * p[:, 2] + .012 * (r - .5)) & (np.abs(p[:, 0]) < .1) & (p[:, 1] > 1.44)
    ear = (np.abs(p[:, 0]) > .072) & (p[:, 1] < 1.56) & (p[:, 2] > -.02) & (p[:, 1] > 1.44); c[hair & ~ear] = [.012, .011, .011]
    for sd in 'lr':   # brows, lashes of closed eyes, and the tired skin round them
        e = H.J[f'joint-{sd}-eye']; x = (np.abs(p[:, 0]) - abs(e[0])) / .021; front = (p[:, 2] > e[2] - .02) & (np.sign(p[:, 0]) == np.sign(e[0])); y = p[:, 1] - e[1]
        k = np.exp(-(x ** 2 + (y / .017) ** 2)) * front; c *= (1 - .42 * k)[:, None]
        c[front & (np.abs(x) < 1.15) & (np.abs(y - .0215 + .004 * x * x) < .0030)] *= .34; c[front & (np.abs(x) < .72) & (np.abs(y + .002) < .0022)] = [.02, .014, .012]
    if hurt:   # barefoot through the mud, and the knuckles he has been knocking with
        s = (p[:, 1] < .3)[:, None] * np.clip(1.15 - p[:, 1:2] / .16 + .5 * (r[:, None] - .5), 0, 1) * .75; c = c * (1 - s) + np.array([.045, .032, .021]) * s 
        for sd in 'LR':
            for f in '2345':
                k = H.end(f'finger{f}-1.{sd}', 'head'); d = np.linalg.norm(p - k, axis=1); w = np.clip(1.5 - d / .013, 0, 1)[:, None] * (.6 + .4 * r[:, None]); c = c * (1 - w) + np.array([.11, .006, .005]) * w
        m = np.clip(np.sin(p[:, 0] * 70 + p[:, 1] * 41) * np.sin(p[:, 1] * 63 - p[:, 0] * 35) - .35, 0, 1)[:, None] * (p[:, 1] > 1.45)[:, None]; c = c * (1 - m * .8) + np.array([.05, .035, .022]) * m * .8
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
# someone asleep, as capsules: (x0, z0, x1, z1, half width, height at each end). x runs from the foot (0) to the head (1.9)
UNDER = {
 'back': [(1.70, .01, 1.62, .01, .105, .225, .20), (1.48, -.13, 1.44, .15, .10, .215, .215), (1.46, .0, 1.00, .0, .165, .235, .205), (1.42, -.21, .98, -.24, .055, .125, .10), (1.42, .22, 1.02, .25, .055, .125, .10), (.98, -.08, .56, -.10, .085, .185, .165), (.98, .09, .56, .13, .085, .185, .165), (.56, -.10, .22, -.12, .062, .15, .11), (.56, .13, .22, .19, .062, .15, .11), (.21, -.12, .19, -.13, .052, .235, .22), (.21, .20, .19, .22, .052, .225, .21)],
 'side': [(1.70, -.02, 1.63, -.03, .100, .235, .22), (1.47, .02, 1.40, .02, .115, .385, .37), (1.40, .02, 1.16, .04, .125, .36, .27), (1.16, .04, .96, .06, .130, .275, .345), (1.38, -.14, 1.22, -.25, .060, .20, .14), (.94, .05, .58, -.20, .090, .325, .235), (.58, -.20, .20, -.02, .065, .215, .135), (.94, .07, .52, -.05, .085, .20, .16), (.52, -.05, .13, .12, .060, .15, .105), (.17, -.02, .12, -.05, .05, .125, .11), (.11, .13, .07, .10, .05, .115, .10)],
 'curl': [(1.62, -.12, 1.56, -.10, .105, .235, .22), (1.45, .02, 1.36, .05, .120, .395, .37), (1.36, .05, 1.08, .12, .135, .36, .285), (1.08, .12, .92, .12, .140, .29, .365), (1.36, -.12, 1.22, -.28, .060, .215, .15), (.92, .10, .84, -.27, .095, .345, .245), (.84, -.27, .48, -.04, .068, .225, .14), (.88, .08, .74, -.22, .090, .22, .17), (.74, -.22, .40, .06, .062, .16, .11), (.46, -.03, .40, -.06, .05, .13, .115)],
}
def under(kind, seed=0, nx=74, nz=66, x0=.02, x1=1.86, w=1.30):
    """A blanket pulled right over somebody. The cloth is a membrane that rests on the body and sags towards the mattress."""
    rng = np.random.default_rng(seed); q = 3; X_ = np.linspace(x0, x1, nx); S = np.linspace(-w / 2, w / 2, nz); dx = X_[1] - X_[0]; gx, gs = np.meshgrid(X_, S); body = np.zeros_like(gx)
    for ax, az, bx, bz, r, ha, hb in UNDER[kind]:
        dX, dZ = bx - ax, bz - az; t = np.clip(((gx - ax) * dX + (gs - az) * dZ) / (dX * dX + dZ * dZ), 0, 1); d = np.hypot(gx - ax - t * dX, gs - az - t * dZ) / r; h = ha + (hb - ha) * t; body = np.maximum(body, np.where(d < 1, h - r * (1 - np.sqrt(np.clip(1 - d * d, 0, 1))), 0))
    h = body.copy() + .02; pull = (np.abs(gs) > .43) | (gx < .05)
    for _ in range(900):
        p = np.pad(h, 1, mode='edge'); a = (p[1:-1, :-2] + p[1:-1, 2:] + p[:-2, 1:-1] + p[2:, 1:-1]) / 4; h = np.maximum(body + .012, a - .00115); h[pull] = np.minimum(h[pull], .045)
    ph = rng.uniform(0, 6.3, 12); gy, gz = np.gradient(h, dx); slope = np.clip(np.hypot(gy, gz) * 1.3, 0, 1); fold = np.zeros_like(h)
    for i in range(6):   # long soft folds that run from the high points down to the edge
        ang = rng.uniform(-1.1, 1.1); k = rng.uniform(22, 46); u = gx * math.cos(ang) + gs * math.sin(ang) + .035 * np.sin(gx * 5 + ph[i]) + .03 * np.sin(gs * 8 + ph[i + 6]); fold += (1 - np.abs(np.sin(u * k + ph[i]))) ** 3 * np.clip(np.sin(gx * rng.uniform(3, 7) + gs * rng.uniform(3, 8) + ph[i]) + .3, 0, 1)
    h = h + fold * (.004 + .013 * slope) + .003 * np.sin(gx * 31 + gs * 17 + ph[0]) * np.sin(gs * 27 - gx * 9 + ph[1]); over = np.maximum(0, np.abs(gs) - .435); sg = np.sign(gs)
    hem = .035 * np.sin(gx * 9 + ph[2] + sg) + .02 * np.sin(gx * 23 + ph[3]); z = sg * np.minimum(np.abs(gs), .435 + .048 * (1 - np.exp(-over / .03))) + sg * over * .06 * (1 + np.sin(gx * 26 + ph[4] + 2 * sg)); y = h - over * (1 + hem * 2)
    ends = .012 * np.sin(gs * 14 + ph[5]); V = np.c_[(gx + ends).ravel(), y.ravel(), z.ravel()]
    F = [[j * nx + i, (j + 1) * nx + i, (j + 1) * nx + i + 1, j * nx + i + 1] for j in range(nz - 1) for i in range(nx - 1)]; return V, F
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

STAND = {
 # it stands the way a drawing of a man stands: weight even, arms straight down, and the head put on slightly wrong
 'it': {'shoulder01.L': [(Z, -8)], 'shoulder01.R': [(Z, 8)], 'upperarm01.L': [(Z, -36), (Y, 4)], 'upperarm01.R': [(Z, 36), (Y, -4)], 'lowerarm01.L': [(X, -5)], 'lowerarm01.R': [(X, -5)], 'neck02': [(X, 8), (Z, 5)], 'head': [(X, 9), (Z, 8)], 'upperleg01.L': [(Z, -5)], 'upperleg01.R': [(Z, 5)]},
 # Ravi holds himself together with one arm and keeps his weight off one foot
 'ravi': {'spine03': [(X, 12), (Z, -5)], 'spine01': [(X, 10)], 'neck02': [(X, 14), (Z, -6)], 'head': [(X, 4)], 'clavicle.L': [(Y, -8)], 'clavicle.R': [(Y, 8)], 'shoulder01.L': [(Z, -9)], 'shoulder01.R': [(Z, 9)], 'upperarm01.L': [(Z, -30), (X, -16)], 'lowerarm01.L': [(X, -62), (Y, -58)], 'upperarm01.R': [(Z, 29), (X, -7)], 'lowerarm01.R': [(X, -16)], 'upperleg01.R': [(X, -20), (Z, 3)], 'lowerleg01.R': [(X, 44)], 'upperleg01.L': [(X, -4), (Z, -4)]},
}
standing = lambda kind: pose_(STAND[kind])
def pose_(rot): V, M = H.pose(rot); V[:, 1] -= V[H.verts('body'), 1].min(); return V, M

def person(kind, rot=None, who=None, hurt=None):
    hurt = kind == 'ravi' and rot is None if hurt is None else hurt; V, M = standing(kind) if rot is None else pose_(rot); body = H.verts('body'); tights = H.verts('helper-tights')
    bone = lambda i: H.bones[int(H.W[i].argmax())]
    bare = [i for i in body if any(k in bone(i) for k in ('finger', 'wrist', 'metacarpal', 'neck0', 'head', 'oris', 'oculi', 'orbic', 'levator', 'risor', 'tempor', 'special', 'jaw', 'eye', 'tongue')) or H.V[i, 1] > 1.40 or (hurt and H.V[i, 0] < 0 and H.V[i, 1] < .24)]   # his bad foot is out of its boot
    skin = sub(V, H.F, bare); cV, cF, ids = sub(V, H.F, tights); n = np.zeros_like(cV)
    for f in cF:
        a = np.cross(cV[f[1]] - cV[f[0]], cV[f[2]] - cV[f[0]])
        for i in f: n[i] += a
    n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-9; r = H.V[ids]
    loose = .012 + .012 * np.clip(1 - np.abs(r[:, 1] - .45) / .4, 0, 1) + .012 * np.exp(-((r[:, 1] - .92) / .1) ** 2) + .006 * np.sin(r[:, 1] * 60 + r[:, 0] * 25) * np.sin(r[:, 0] * 40 + r[:, 2] * 30)
    loose += .021 * np.clip((1.10 - r[:, 1]) / .22, 0, 1) * (r[:, 1] > .87) * (np.abs(r[:, 0]) < .24)   # the shirt hangs outside the trousers
    cV = cV + n * loose[:, None]; near = [set() for _ in cV]
    for f in cF:
        for i in f: near[i].update(f)
    top = [i for i in range(len(cV)) if r[i, 1] > 1.18 and .10 < abs(r[i, 0]) < .30]
    for _ in range(4): cV[top] = cV[top] * .4 + .6 * np.array([cV[list(near[i])].mean(0) for i in top])   # cloth falls off a shoulder, it does not stand on it
    keep = [i for i in range(len(cV)) if .155 < r[i, 1] < 1.415]   # trousers are tucked into the boots
    cl = sub(cV, cF, keep)[:2]; feet = {s: V[H.verts(f'joint-{s}-foot-1')].mean(0) if f'joint-{s}-foot-1' in H.G else None for s in 'lr'}
    return dict(skin=(skin[0], skin[1], tint(skin[2], who=who or ('ravi' if kind == 'ravi' else 'lee'), hurt=hurt)), cloth=cl, M=M)
