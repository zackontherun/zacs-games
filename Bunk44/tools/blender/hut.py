"""The range hut, the evening before: a zinc roof, a field phone, seven man-shaped targets, a drain. Atlas D for the place, Q for Ravi's four poses.
It stands at the origin like the bunk does, and the game shows one or the other.
`python hut.py look out_dir [views]` renders stills, `python hut.py bake out_dir` writes colD, colQ, the light layers and hut.bin.
Light layers: lightD1.rgb = match, torch, night sky. lightD2.rgb = lightning, camp lamp, ambient occlusion."""
import sys, os, math, time; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, numpy as np
from kit import OBJ, Obj, b2, rotm
import mats, room, scene
from scene import light
import people
from people import H, person, X, Y, Z, sub
from human import turn
W2, ZF, ZB = 1.75, -1.35, 1.55   # half width, open front, back wall
DR = (3.55, 4.75, -1.40)         # the drain: x from, x to, depth
MATCH, TORCH = (.60, 1.03, .22), (-.35, .62, .52)
TARGET = [(-7.6, -7.2), (-6.75, -7.9), (-5.9, -8.6), (-5.05, -9.3), (-4.2, -10.0), (-3.35, -10.7), (-2.5, -11.4)]; EXTRA = (-1.55, -11.75)
mats.M['mud'] = ((.075, .058, .036), (.045, .038, .025), 1.6, None, .8, .8, 1, 0); mats.M['grass'] = ((.040, .055, .022), (.028, .036, .016), 9, None, .8, 1, 1, 1)
mats.M['void'] = ((.004, .004, .005), (.004, .004, .005), 3, None, 0, 1, 0, 0); mats.M['zinc'] = ((.26, .27, .27), (.17, .17, .165), 3, (.24, .11, .05), 1, .5, .6, 2); mats.M['plank'] = ((.17, .115, .07), (.10, .066, .04), 9, (.28, .21, .15), .8, .7, .8, 3)
mats.M['target'] = ((.40, .36, .26), (.27, .24, .16), 8, None, .4, .9, .4, 3); mats.M['patch'] = ((.50, .48, .40), (.44, .42, .35), 9, None, .4, .9, .3, 0); mats.M['sandbag'] = ((.21, .175, .105), (.15, .125, .075), 7, None, .8, 1, 1, 1)

def figure(at):   # a Figure 11 target: head and shoulders of a man, cut from board
    x, z = at; s = Obj.cur; prof = [(-.225, 0), (.225, 0), (.225, .62), (.205, .72), (.125, .79), (.085, .83), (.105, .93), (.085, 1.05), (.035, 1.11), (-.035, 1.11), (-.085, 1.05), (-.105, .93), (-.085, .83), (-.125, .79), (-.205, .72), (-.225, .62)]; n = len(prof); a = math.degrees(math.atan2(1.15 - x, .75 - z)); r = [('z', (x * 7.3 % 3) - 1.5), ('y', a)]
    s.add([(p, q, d) for d in (.012, -.012) for p, q in prof], [list(range(n)), [n + i for i in range(n)][::-1]] + [[i, n + i, n + (i + 1) % n, (i + 1) % n] for i in range(n)], 'target', False, r, (x, .50 + G(x, z), z))
    for q in (-.13, .13): s.box((x + q * math.cos(math.radians(a)), .28 + G(x, z), z - q * math.sin(math.radians(a))), (.035, .60, .035), 'plank', .003, [('y', a)])
def G(x, z):   # the ground falls a little towards the range, and rises at the far end to stop the rounds
    d = max(0, -z - 2.5); return -.018 * d - .25 * math.exp(-((x - 4.15) / .55) ** 2) * 0 + .05 * math.sin(x * 1.3 + z * .7) * min(1, d) + 3.2 / (1 + math.exp((z + 17) * 1.3))
def model():
    h = Obj('hut', atlas='D'); Obj.cur = h
    # floor, walls: brick to waist height on the sides, block behind, all whitewashed once
    g = lambda a, b, n: list(np.linspace(a, b, n)); h.wall(g(-W2, W2, 5), g(ZF, ZB, 5), [], 'cement', lambda x, z, d: (x, 0, -z + ZF + ZB)); h.box((0, -.10, ZF - .02), (W2 * 2, .20, .06), 'cement', .01)
    h.wall(g(-W2, W2, 5), [0, 1.0, 2.55], [], 'wallout', lambda x, y, d: (-x, y, ZB))
    for s in (-1, 1): h.wall(g(ZF, ZB, 4), [0, 1.0, 2.75], [], 'wallout', (lambda z, y, d: (-W2, y, -z + ZF + ZB)) if s < 0 else (lambda z, y, d: (W2, y, z)))
    for s in (-1, 1): h.box((s * (W2 + .06), 1.35, ZF + .06), (.12, 2.7, .12), 'plank', .008); h.wall(g(ZF, ZB, 3), [-.3, 2.75], [], 'wallout', (lambda z, y, d: (W2 + .12, y, -z + ZF + ZB)) if s > 0 else (lambda z, y, d: (-W2 - .12, y, z)))
    h.box((0, 2.58, ZF + .04), (3.9, .14, .09), 'plank', .008); h.box((0, 2.42, .1), (3.6, .12, .08), 'plank', .008); h.box((0, 2.28, ZB - .1), (3.6, .12, .08), 'plank', .008)
    for x in (-1.2, 0, 1.2): h.box((x, 2.50, .05), (.06, .09, 3.3), 'plank', .006, [('x', 6.5)])
    # corrugated zinc, sloping back, one sheet lifted
    nx = 150; zs = (ZF - .55, -.2, ZB + .15); xs = np.linspace(-2.05, 2.05, nx); V = [(x, 2.70 - (z - ZF) * .115 + .016 * math.sin(x * 2 * math.pi / .076), z) for z in zs for x in xs]; h.add(V, [[j * nx + i, j * nx + i + 1, (j + 1) * nx + i + 1, (j + 1) * nx + i] for j in range(2) for i in range(nx - 1)], 'zinc', True)
    # benches and crates
    h.box((1.43, .44, .55), (.36, .045, 1.75), 'plank', .006, seg=2)
    for z in (-.2, 1.3): h.box((1.43, .21, z), (.30, .42, .06), 'plank', .005)
    crate(h, (-.02, 0, -.12), 34, .40); crate(h, (-.42, 0, .62), 12, .36); crate(h, (.80, 0, -.06), -20, .44); crate(h, (-1.30, 0, 1.15), -4, .36); crate(h, (-1.27, .36, 1.13), 7, .36)
    # the field telephone: a black box on the back wall, an empty hook, and the handset beside it on its cord (that part moves)
    h.box((.55, 1.42, ZB - .02), (.34, .46, .03), 'plank', .004); h.box((.55, 1.44, ZB - .085), (.21, .27, .11), 'bakelite', .014, seg=3); h.cyl((.55, 1.47, ZB - .145), .046, .014, 'steel', 'z', 20, .002); h.box((.44, 1.53, ZB - .09), (.02, .03, .07), 'steel', .004); h.tube([(.43, 1.55, ZB - .06), (.415, 1.545, ZB - .10), (.405, 1.565, ZB - .125)], .005, 'steel', 6); h.tube([(.55, 1.65, ZB - .02), (.56, 2.0, ZB - .012), (.60, 2.3, ZB - .015)], .005, 'black', 6)
    # target boards stacked against the wall, faces out, and paste pots for the holes
    for i, a in enumerate((-9, -12, -15.5)): panel(h, (-1.60 + .07 * i, 0, -.35 + .05 * i), a)
    h.lathe((-1.2, 0, .35), [(.0, 0), (.09, 0), (.095, .17), (.09, .175), (.085, .02), (0, .02)], 'greymetal', 18); h.tube([(-1.2, .06, .35), (-1.14, .33, .39)], .008, 'plank', 6)
    # sandbags along the front corner
    r = np.random.default_rng(5)
    for j in range(3):
        for i in range(4 - j): h.box((-1.9 + r.uniform(-.03, .03), .09 + j * .155, ZF - .35 - i * .42 - j * .2), (.30, .17, .46), 'sandbag', .07, [('y', r.uniform(-9, 9))], 4)
    # ground, with a hole in it for the drain
    o = Obj('land', atlas='D'); a, b, dp = DR; xs = [-15, -11, -8, -6, -4.2, -2.6, -1.87, 0, 1.87, 2.7, a - .12, b + .12, 6, 8, 12]; zs = [2.5, 1.7, ZF - .05, -1.8, -2.3, -3, -4, -5.5, -7.5, -9.5, -11.5, -13.5, -15, -16, -17, -18, -19.5, -22]; nz = len(zs)
    V = [(x, G(x, z) - (.03 if z > -8 else 0), z) for x in xs for z in zs]; F = [[], []]
    for i in range(len(xs) - 1):
        for j in range(nz - 1):
            if xs[i] == a - .12 or (xs[i] >= -1.87 and xs[i + 1] <= 1.87 and j < 2): continue
            F[int(zs[j] <= -3 or xs[i] < -2.7 or xs[i] > 5)].append([i * nz + j, i * nz + j + 1, (i + 1) * nz + j + 1, (i + 1) * nz + j][::-1])
    o.add(V, F[0], 'mud', True); o.add(V, F[1], 'grass', True)
    zz = g(-13.5, 2.5, 9)[::-1]; wl = lambda x, s: o.wall(zz[::-1], [dp, -.5, 0], [], 'cement', (lambda z, y, d: (x, y, z)) if s > 0 else (lambda z, y, d: (x, y, -z - 11)))
    wl(b, -1); wl(a, 1); o.wall([a, b], zz[::-1], [], 'cement', lambda x, z, d: (x, dp, -z - 11))
    for x in (a - .07, b + .07): o.box((x, -.02, -5.5), (.15, .09, 16), 'cement', .02)
    o.box(((a + b) / 2, dp + .012, -5.5), (.5, .02, 16), 'void', 0)
    for i in range(2): o.box(((a + b) / 2, .045, -2.12 - i * .27), (1.75, .05, .245), 'plank', .006, [('y', (-1.2, 1.6)[i])])
    for t in TARGET: Obj.cur = o; figure(t)
    r = np.random.default_rng(8)   # tufts, where the torch will find them
    for i in range(170):
        x, z = r.uniform(-4.5, 7), r.uniform(-9, -1.9)
        if a - .1 < x < b + .1 or (abs(x) < 1.9 and z > -2.2) or (x > 1.4 and -2.9 < z): continue
        k = r.uniform(.10, .30); V = []; F = []
        for q in range(5): an = r.uniform(0, 6.28); c, s = math.cos(an), math.sin(an); n = len(V); V += [(-.010 * s, 0, .010 * c), (.010 * s, 0, -.010 * c), (c * k * .35, k, s * k * .35)]; F.append([n, n + 1, n + 2])
        o.add(V, F, 'grass', False, None, (x, G(x, z) - .03, z))
    # the handset on its own: hung up that evening, hanging in the morning
    q = Obj('hutphone', (.40, 1.52, ZB - .115), 'D'); q.tube([(.40, 1.60, ZB - .115), (.40, 1.55, ZB - .105), (.40, 1.45, ZB - .105), (.40, 1.40, ZB - .115)], [.013, .014, .014, .013], 'bakelite', 12); q.cyl((.40, 1.605, ZB - .13), .027, .034, 'bakelite', 'z', 18, .005); q.cyl((.40, 1.395, ZB - .13), .027, .034, 'bakelite', 'z', 18, .005)
    # his torch, stood on its end on the crate behind him so that it lights the roof
    x, y, z = TORCH; k = Obj('huttorch', (x, .36, z), 'D'); k.cyl((x, .445, z), .021, .17, 'olive', 'y', 16, .003); k.lathe((x, .36, z), [(.021, .165), (.030, .185), (.031, .215), (.027, .217), (.024, .196), (0, .194)], 'olive', 18); k.box((x + .022, .47, z), (.006, .03, .012), 'black', .002)
    e = Obj('extra', (EXTRA[0], G(*EXTRA) - .03, EXTRA[1]), 'Q'); p = person('it'); e.add(p['cloth'][0] + e.pivot, p['cloth'][1], 'uniform', True); e.add(p['skin'][0] + e.pivot, p['skin'][1], 'skin', True, tint=p['skin'][2])
    global H; H = people.H = people.RAVI
    for n in POSE: ravi(n)
    # in the morning the handset is in his hand, still on its cord
    x, y, z = TOP['slump']['hand']; o = Obj('morningphone', (x, y, z), 'D'); r = [('z', 74), ('y', 28)]; o.tube([(0, .10, 0), (0, .05, .012), (0, -.05, .012), (0, -.10, 0)], [.013, .014, .014, .013], 'bakelite', 12, 1., True); V0 = np.array(o.V) @ rotm(r).T + [x, y + .035, z]; o.V = V0.tolist()
    for q in (-.10, .10): o.cyl(tuple(np.array([0, q, -.014]) @ rotm(r).T + [x, y + .035, z]), .027, .034, 'bakelite', 'z', 18, .005)
    a, b = np.array([.55, 1.31, ZB - .10]), np.array([0, -.11, 0]) @ rotm(r).T + [x, y + .035, z]; t = np.linspace(0, 1, 26)[:, None]; P = a * (1 - t) ** 2 + 2 * t * (1 - t) * np.array([.70, .02, 1.30]) + b * t * t; P[:, 1] = np.maximum(P[:, 1], .012); o.tube(P, .0042, 'black', 6)
def crate(o, at, yaw, h):
    r = [('y', yaw)]; R = rotm(r); T = np.array(at, float); put = lambda c, s, m='plank', b=.004: o.box(tuple(R @ np.array(c) + T), s, m, b, r)
    for k in range(3): put((0, h * (k + .5) / 3, .20), (.60, h / 3 - .006, .02)); put((0, h * (k + .5) / 3, -.20), (.60, h / 3 - .006, .02))
    for k in range(3): put((.30, h * (k + .5) / 3, 0), (.02, h / 3 - .006, .40)); put((-.30, h * (k + .5) / 3, 0), (.02, h / 3 - .006, .40))
    for k in range(4): put((0, h - .008, -.158 + k * .105), (.62, .018, .098))
    for s in (-1, 1): put((s * .315, h * .62, 0), (.012, .03, .16), 'black')
def panel(o, at, lean):
    x, y, z = at; a = math.radians(-lean); r = [('y', 90), ('z', -lean)]; R = rotm(r); T = np.array(at); prof = [(-.225, .30), (.225, .30), (.225, .92), (.205, 1.02), (.125, 1.09), (.085, 1.13), (.105, 1.23), (.085, 1.35), (.035, 1.41), (-.035, 1.41), (-.085, 1.35), (-.105, 1.23), (-.085, 1.13), (-.125, 1.09), (-.205, 1.02), (-.225, .92)]; n = len(prof)
    o.add([(p, q, d) for d in (.010, -.010) for p, q in prof], [list(range(n)), [n + i for i in range(n)][::-1]] + [[i, n + i, n + (i + 1) % n, (i + 1) % n] for i in range(n)], 'target', False, r, at)
    for q in (-.13, .13): o.box(tuple(R @ np.array((q, .20, 0)) + T), (.035, .40, .03), 'plank', .003, r)
    for q, w in ((-.05, .72), (.07, .60), (.02, .95)): o.box(tuple(R @ np.array((q, w, .0115)) + T), (.05, .05, .002), 'patch', 0, r)
LEG = {'upperleg01.L': [(X, -84), (Y, 12)], 'upperleg01.R': [(X, -82), (Y, -16)], 'lowerleg01.L': [(X, 84)], 'lowerleg01.R': [(X, 72)], 'foot.L': [(X, 2)], 'foot.R': [(X, 8)]}
FLOOR = {'upperleg01.L': [(X, -112), (Y, 14)], 'lowerleg01.L': [(X, 92)], 'foot.L': [(X, 14)], 'upperleg01.R': [(X, -84), (Y, -10)], 'lowerleg01.R': [(X, 9)], 'foot.R': [(X, 20), (Z, -24)]}
bend = lambda a, b, c, n, h, *t: {'spine05': [(X, a)], 'spine03': [(X, b)], 'spine01': [(X, c)], 'neck02': [(X, n)], 'head': [(X, h), *t]}
POSE = {   # body, where he sits, which way he faces, then for each arm: where the wrist and the elbow go, measured from his mouth and his hips
 'lean': ({**LEG, **bend(12, 16, 12, 2, -2, (Z, -5))}, (.02, .40, -.12), 40, dict(L=((.085, -.115, .155), 'm', (.25, .26, .36)), R=((-.075, -.125, .150), 'm', (-.25, .26, .36)))),
 'sit': ({**LEG, **bend(9, 10, 8, -13, -15, (Z, 4), (Y, 6))}, (-.02, .40, -.14), 42, dict(L=((.12, .13, .52), 'h', (.30, .24, .24)), R=((-.13, .42, .46), 'h', (-.27, .20, .34)))),
 # at the bottom of the drain, back against the far wall, one leg wrong, reaching up
 'fallen': ({**FLOOR, **bend(-4, 0, 4, -17, -27, (Z, 6))}, (3.92, DR[2], -1.78), 90, dict(L=((.40, .02, .10), 'h', (.38, .22, -.04)), R=((-.10, .17, .35), 'm', (-.24, .66, .24)))),
 # in the morning, under the phone
 'slump': ({**FLOOR, **bend(12, 14, 14, 22, 20, (Z, 9))}, (.42, 0, 1.30), 180, dict(L=((.34, .03, .16), 'h', (.32, .22, .02)), R=((-.12, .10, .24), 'h', (-.30, .20, .06)))),
}
def joints(rot):
    V, M = H.pose(rot); at = lambda b, w='head': (M[b] @ np.r_[H.end(b, w), 1])[:3]; m = V[H.verts('helper-upper-teeth')].mean(0); hip = (at('upperleg01.L') + at('upperleg01.R')) / 2; return V, M, at, m, hip
def solve(rot, arms):
    """Finds the shoulder and elbow turns that put each wrist and elbow where they are wanted."""
    from scipy.optimize import least_squares
    V, M, at, m, hip = joints(rot); rot = dict(rot)
    for sd, (w, base, el) in arms.items():
        q = 1 if sd == 'L' else -1; W = np.array(w) + (m if base == 'm' else hip); E = np.array(el) + hip; chain = [f'upperarm01.{sd}', f'lowerarm01.{sd}']; names = [b for b in H.bones if b.startswith(('clavicle.', 'shoulder01.', 'upperarm0', 'lowerarm0', 'wrist.')) and b.endswith(sd)]; depth = lambda b: 1 + depth(H.B[b]['parent']) if H.B[b].get('parent') else 0; names.sort(key=depth); P0 = M[H.B[names[0]]['parent']]
        def fk(a):
            r = {chain[0]: [(Z, a[0]), (X, a[1]), (Y, a[2])], chain[1]: [(X, a[3]), (Y, a[4])]}; T = {}
            for b in names:
                L = np.eye(4)
                for ax, d in r.get(b, []): L = turn(ax, d, H.end(b, 'head')) @ L
                T[b] = T.get(H.B[b]['parent'], M.get(H.B[b]['parent'], P0)) @ L
            p = lambda b: (T[b] @ np.r_[H.end(b, 'head'), 1])[:3]; return r, p(f'wrist.{sd}'), p(chain[1])
        best = min((least_squares(lambda a: np.r_[(fk(a)[1] - W) * 10, (fk(a)[2] - E) * 4, a * .004], s0) for s0 in ([-30 * q, -40, 0, -60, 0], [-30 * q, -70, 30 * q, -90, -30 * q], [-30 * q, 10, 0, -30, 0], [20 * q, -90, 0, -20, 0])), key=lambda s: s.cost); r, a, b = fk(best.x); rot.update(r); print(sd, 'wrist off by', np.linalg.norm(a - W).round(3), 'elbow', np.linalg.norm(b - E).round(3), best.x.round(0))
    return rot
GAZE = {'sit': (1.18, 1.16, .74), 'fallen': (4.72, .50, -1.78)}
def front(x, y, memo={}):
    """The foremost point of his face at x, y, in the resting pose."""
    if not memo:
        F = [f for f in H.G['body'] if all(H.V[i, 1] > 1.45 and H.V[i, 2] > .03 for i in H.F[f])]; memo['t'] = np.array([[H.V[H.F[f][0]], H.V[H.F[f][i]], H.V[H.F[f][i + 1]]] for f in F for i in range(1, len(H.F[f]) - 1)])
    t = memo['t']; a, b, c = t[:, 0], t[:, 1], t[:, 2]; d = (b[:, 1] - c[:, 1]) * (a[:, 0] - c[:, 0]) + (c[:, 0] - b[:, 0]) * (a[:, 1] - c[:, 1]); d = np.where(abs(d) < 1e-12, 1e-12, d); u = ((b[:, 1] - c[:, 1]) * (x - c[:, 0]) + (c[:, 0] - b[:, 0]) * (y - c[:, 1])) / d; v = ((c[:, 1] - a[:, 1]) * (x - c[:, 0]) + (a[:, 0] - c[:, 0]) * (y - c[:, 1])) / d; w = 1 - u - v; ok = (u > -1e-6) & (v > -1e-6) & (w > -1e-6); z = u * a[:, 2] + v * b[:, 2] + w * c[:, 2]; return np.array([x, y, z[ok].max() if ok.any() else .1])
def ravi(n):
    rot, at, yaw, arms = POSE[n]; rot = solve(rot, arms); late = n == 'slump'; p = person('ravi', rot, hurt=late); o = Obj('ravi_' + n, at, 'Q'); V, M, jt, mouth, hip = joints(rot); dy = -V[H.verts('body'), 1].min()
    low = .095 if at[1] > .1 else V[H.verts('body'), 1].min() * 0 + .10; base = np.array([hip[0], hip[1] - low, hip[2]]); R = rotm([('y', yaw)]); T = lambda P: (np.asarray(P) - base) @ R.T + np.array(at); U_ = lambda P: T(np.asarray(P) - np.array([0, dy, 0]))
    o.add(U_(p['cloth'][0]), p['cloth'][1], 'uniform', True); sv, sf, st = p['skin']
    o.add(U_(sv), sf, 'skin', True, tint=st)
    Mh = M['head']; rigid = lambda P: (np.c_[np.atleast_2d(P), np.ones(len(np.atleast_2d(P)))] @ Mh.T)[:, :3]; look = GAZE.get(n)
    for sd in 'lr':   # whites, then an iris and a pupil turned towards whoever he is talking to
        e, F, ids = sub(V, H.F, H.verts(f'helper-{sd}-eye')); o.add(T(e), F, 'skin', True, tint=np.tile([.40, .36, .31], (len(e), 1))); c = e.mean(0); rad = np.linalg.norm(e - c, axis=1).max(); f = Mh[:3, :3] @ np.array([0, -.10 if n == 'lean' else 0, 1.])
        if look is not None: g = (np.array(look) - np.array(at)) @ R + base - c; g = g @ Mh[:3, :3]; az, el = np.arctan2(g[0], g[2]), np.arctan2(g[1], np.hypot(g[0], g[2])); az, el = np.clip(az, -.42, .42), np.clip(el, -.12, .10); f = Mh[:3, :3] @ np.array([np.sin(az) * np.cos(el), np.sin(el), np.cos(az) * np.cos(el)])
        f /= np.linalg.norm(f); u = np.cross([0, 1., 0], f); u /= np.linalg.norm(u); w = np.cross(f, u); t = np.linspace(0, 2 * np.pi, 15)[:-1]
        for r, up, col in ((.0062, .0002, [.050, .026, .014]), (.0029, .0005, [.004, .004, .004])): h = np.sqrt(rad ** 2 - r ** 2) + up; P = np.r_[[c + f * (rad + up)], [c + f * h + (u * np.cos(q) + w * np.sin(q)) * r for q in t]]; o.add(T(P), [[0, 1 + i, 1 + (i + 1) % 14] for i in range(14)], 'skin', True, tint=np.tile(col, (15, 1)))
        # an eyebrow, laid on the skin from in front
        cr = H.V[ids].mean(0); q = np.sign(cr[0]); xs = np.linspace(-.019, .023, 9); P = []; I = []
        for i, dx in enumerate(xs):
            k = i / 8; th = .0036 * (1 - .75 * k ** 2) * min(1, .55 + k * 3); yy = cr[1] + .0205 + .006 * np.sin(min(1, k * 1.25) * 2.2) - .0065 * k ** 3
            for dy_ in (-th, -th * .35, th * .35, th): P.append(front(cr[0] + q * dx, yy + dy_) + [0, 0, .0009 if abs(dy_) < th * .5 else .0003])
        for i in range(8):
            for j in range(3): a = i * 4 + j; I.append([a, a + 4, a + 5, a + 1][::int(q)])
        o.add(T(rigid(np.array(P))), I, 'skin', True, tint=np.tile([.040, .026, .018], (len(P), 1)))
    for sd, q in (('L', 1), ('R', -1)):
        if late and sd == 'R': continue
        Rf, a = M[f'foot.{sd}'][:3, :3], jt(f'foot.{sd}')   # the boot goes wherever the foot does
        class Fit:
            def add(_, V, F, mat, smooth=False, rot=None, at=None): o.add(T((np.array(V, float) + [0, -.066, .012]) @ Rf.T + a), F, mat, smooth)
        room.boot(Fit(), (0, 0, 0), 0, 'mudboot' if late else 'boot', None, q)
    if n == 'lean': d = np.array([0, -.25, 1.]); d /= np.linalg.norm(d); a = mouth + np.array([.006, -.010, .010]); o.tube([T(a[None])[0], T((a + d * .062)[None])[0]], .0040, 'white', 8)
    if n == 'sit': w = (jt('finger2-2.R') + jt('finger3-2.R')) / 2; o.tube([T((w + np.array([0, -.004, -.02]))[None])[0], T((w + np.array([.02, .012, .036]))[None])[0]], .0040, 'white', 8)
    TOP[n] = dict(mouth=T(mouth[None])[0], hand=T(jt('finger3-1.R')[None])[0], tip=T(jt('finger3-3.R')[None])[0]); print(n, {k: v.round(3).tolist() for k, v in TOP[n].items()})
TOP = {}
def person_drop(rot): V, _ = H.pose(rot); return -V[H.verts('body'), 1].min()
def lights():
    L = {}; add = lambda g, *a, **k: L.setdefault(g, []).append(light(*a, group=g, **k))
    add('match', 'POINT', MATCH, (0, 0, 0), 60, .012, col=(1, .55, .22)); add('torch', 'SPOT', TORCH, (-.75, 2.6, .9), 240, .02, col=(1, .84, .60), spot_size=math.radians(74), spot_blend=.7); add('torch', 'POINT', (TORCH[0], TORCH[1] + .1, TORCH[2]), (0, 0, 0), 2, .03, col=(1, .84, .60))
    for x, z, w in ((-3, -5, 9), (3, -5, 9), (0, -12, 14), (4.2, 1, 5)): add('sky', 'AREA', (x, 6.5, z), (x, 0, z + .5), 260, w, 6, col=(.45, .62, 1))
    add('flash', 'SUN', (-9, 14, -16), (0, 0, 0), 3.2, .03, col=(.75, .85, 1)); add('camp', 'SPOT', (16, 5, -7), (3.5, 0, -2), 7000, .15, col=(1, .62, .28), spot_size=math.radians(70), spot_blend=.6); return L
def start():
    bpy.ops.wm.read_factory_settings(use_empty=True); model(); mm = {m: mats.make(m) for m in {m for o in OBJ.values() for m in o.mats}}; out = {n: o.build(mm) for n, o in OBJ.items()}
    for n in out:
        if n.startswith('ravi_') or n == 'extra': ob = out[n]; md = ob.modifiers.new('d', 'DECIMATE'); md.ratio = .40 if n != 'extra' else .08; bpy.context.view_layer.objects.active = ob; bpy.ops.object.modifier_apply(modifier='d')
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.view_settings.view_transform = 'AgX'; w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[1].default_value = 0; return sc, out, mm
if __name__ == '__main__':
    mode, dst = sys.argv[1], sys.argv[2]; os.makedirs(dst, exist_ok=True); T0 = time.time(); log = lambda *a: print('[%4.0f]' % (time.time() - T0), *a, flush=True); sc, out, mm = start(); L = lights(); log('built', {n: len(o.data.polygons) for n, o in out.items()})
    if mode == 'look':
        from mathutils import Vector
        sc.render.resolution_x, sc.render.resolution_y = 292, 632; sc.cycles.samples = 20; sc.cycles.max_bounces = 4; sc.cycles.use_denoising = True
        cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.sensor_fit = 'VERTICAL'; cam.data.angle = math.radians(66); cam.data.clip_start = .02
        EYE = (1.18, 1.16, .74)
        # view: eye, target, lights, pose, exposure
        VIEW = {'face': ((.62, 1.19, .33), (.10, 1.15, .02), 'torch,flash', 'sit', 1.0), 'low': ((4.55, .10, -1.78), (4.05, -.55, -1.78), 'camp,flash', 'fallen', 1.4), 'match': (EYE, (.02, .98, -.12), 'match', 'lean', 1.2), 'talk': (EYE, (-.1, 1.0, -.45), 'torch,sky', 'sit', 2.4), 'flash': (EYE, (-.55, 1.0, -1.2), 'flash,sky', 'sit', .2), 'out': (EYE, (-.9, 1.05, -1.9), 'flash', 'sit', .2), 'phone': ((.6, 1.45, .55), (.5, 1.4, 1.5), 'torch', 'sit', 2.4), 'run': ((.7, 1.5, -1.9), (5.2, .7, -2.2), 'camp,sky', '', 2.0), 'drain': ((4.98, .60, -1.78), (3.95, -.80, -1.78), 'camp,sky', 'fallen', 3.4), 'dawn': ((.95, 1.35, -.75), (.42, .55, 1.3), 'sky', 'slump', -.6), 'match2': (EYE, (-.05, .86, -.25), 'match', 'lean', -.6), 'body': ((1.3, 1.3, -1.6), (-.05, .7, -.1), 'flash,torch', 'sit', .8)}
        for n in (sys.argv[3].split(',') if len(sys.argv) > 3 else VIEW):
            a, b, ls, ps, ex = VIEW[n]
            for g, v in L.items():
                for l in v: l.hide_render = g not in ls.split(',')
            for k in out:
                if k.startswith('ravi_'): out[k].hide_render = k != 'ravi_' + ps
            sc.view_settings.exposure = ex; cam.location = b2(a); cam.rotation_euler = (Vector(b2(b)) - Vector(b2(a))).to_track_quat('-Z', 'Y').to_euler(); sc.render.filepath = f'{dst}/{n}.png'; bpy.ops.render.render(write_still=True); log(n)
    if mode == 'bake': import bake; bake.hut(sc, out, L, dst, log)
