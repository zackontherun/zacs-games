"""The range hut again, for real this time: worn boards, sagging bags, broken edges, blades of grass, photo soil.
Same measurements as tools/blender/hut.py, because the game knows where everything is.
  python hut_real.py look OUT view,view     python hut_real.py bake OUT"""
import sys, os, math, time; sys.path[:0] = [os.path.dirname(os.path.abspath(__file__)), os.path.dirname(os.path.abspath(__file__)) + '/../blender']
import bpy, bmesh, numpy as np
from mathutils import Vector, noise as mnoise
from kit import OBJ, Obj, b2, rotm
import real
W2, ZF, ZB = 1.75, -1.35, 1.55; DR = (3.55, 4.75, -1.40); MATCH, TORCH = (.60, 1.03, .22), (-.35, .62, .52)
TARGET = [(-7.6, -7.2), (-6.75, -7.9), (-5.9, -8.6), (-5.05, -9.3), (-4.2, -10.0), (-3.35, -10.7), (-2.5, -11.4)]
R = np.random.default_rng(44); a, b, dp = DR
def G0(x, z): d = max(0, -z - 2.5); return -.018 * d + .05 * math.sin(x * 1.3 + z * .7) * min(1, d) + 3.2 / (1 + math.exp((z + 17) * 1.3))
def G(x, z):   # small lumps and ruts on top of the ground the game knows
    f = min(1., max(0., (-z - 1.42) / .5)) if abs(x) < 1.9 else 1.; f *= min(1., max(0., min(abs(x - a + .15), abs(x - b - .15)) / .5)) if a - .7 < x < b + .7 else 1.
    return G0(x, z) + f * (.045 * mnoise.noise((x * 1.1, z * 1.1, 3.)) + .022 * mnoise.noise((x * 3.7, z * 3.7, 8.)) - .010)
def board(o, c, size, mat='plank', rot=None, bevel=.004, age=None, rough=.0018, cuts=None):
    """One plank: edges a little uneven, grain along its length, its own age and shade."""
    s = np.array(size, float); L = int(np.argmax(s)); n = cuts or max(2, int(s[L] / .16)); bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    for v in bm.verts: v.co = Vector([v.co[i] * s[i] for i in range(3)])
    e = [q for q in bm.edges if abs((q.verts[0].co - q.verts[1].co)[L]) > s[L] * .5]; bmesh.ops.subdivide_edges(bm, edges=e, cuts=n, use_grid_fill=True); k = float(R.uniform(0, 90))
    for v in bm.verts:
        for i in range(3): v.co[i] += rough * (1. if i != L else 1.6) * mnoise.noise((v.co[0] * 9 + k + i * 7, v.co[1] * 9 + k, v.co[2] * 9))
    sharp = [q for q in bm.edges if len(q.link_faces) == 2 and q.calc_face_angle(0) > .6]; bmesh.ops.bevel(bm, geom=sharp, offset=min(bevel, s.min() * .3), segments=1, profile=.6, affect='EDGES')
    bm.verts.index_update(); P = np.array([v.co[:] for v in bm.verts]); r = R.uniform(0, 9, 2); rest = [i for i in range(3) if i != L]; uv = np.c_[P[:, L] + r[0], P[:, rest[0]] + P[:, rest[1]] + r[1]]; t = (R.uniform(.35, .95) if age is None else age, R.uniform(.15, .95), 0)
    o.add(P, [[v.index for v in f.verts] for f in bm.faces], mat, False, rot, c, uv=uv.tolist(), tint=[t] * len(P)); bm.free()
def bag(o, c, size, yaw, squash=1.):
    """A sandbag: a fat pillow, tied at one end, sagging over what is under it."""
    nu, nv = 22, 14; V = []; F = []; k = R.uniform(0, 50); sx, sy, sz = [q / 2 for q in size]
    for i in range(nu + 1):
        t = i / nu * 2 - 1; w = (1 - abs(t) ** 5.) ** .42 if abs(t) < 1 else 0; w = max(w, .10)
        for j in range(nv):
            q = j / nv * 2 * math.pi; cs, sn = math.cos(q), math.sin(q); p = 2.7; m = (abs(cs) ** p + abs(sn) ** p) ** (-1 / p); x, y, z = cs * m * sx * w, sn * m * sy * (w ** .8), t * sz; g = mnoise.noise((x * 7 + k, y * 7, z * 7)); h = mnoise.noise((x * 21 + k, y * 21, z * 21)); f = 1 + .13 * g + .045 * h
            V.append((x * f, y * f - .02 * (1 - abs(t)) * (sn > 0), z + .012 * g))
    for i in range(nu):
        for j in range(nv): F.append([i * nv + j, i * nv + (j + 1) % nv, (i + 1) * nv + (j + 1) % nv, (i + 1) * nv + j])
    F += [list(range(nv))[::-1], [nu * nv + j for j in range(nv)]]; o.add(V, F, 'sandbag', True, [('y', yaw)], c); r = rotm([('y', yaw)])
    o.tube([tuple(r @ np.array((.10 * sx * 1.3 * math.cos(q), .02 + .10 * sy * 1.3 * math.sin(q), -sz * .985)) + c) for q in np.linspace(0, 2 * math.pi, 9)], .006, 'rope', 5)
PROF = [(-.225, 0), (.225, 0), (.225, .62), (.218, .68), (.200, .725), (.165, .76), (.125, .79), (.092, .815), (.085, .845), (.098, .89), (.105, .93), (.103, .98), (.090, 1.035), (.062, 1.08), (.030, 1.105)]; PROF += [(-x, y) for x, y in PROF[:1:-1]]
def figure(o, P, T, r, th=.012):
    n = len(PROF); o.add([(p, q, d) for d in (th, -th) for p, q in PROF], [list(range(n)), [n + i for i in range(n)][::-1]] + [[i, n + i, n + (i + 1) % n, (i + 1) % n] for i in range(n)], 'target', False, r, T)
def nail(o, p, r=None, ax='y'): o.cyl(p, .0042, .003, 'rust', ax, 6)
def crate(o, at, yaw, h, age):
    r = [('y', yaw)]; Q = rotm(r); T = np.array(at, float); w = lambda c: tuple(Q @ np.array(c) + T); put = lambda c, s, **k: board(o, w(c), s, 'plank', r + [], age=min(1, max(0, age + R.uniform(-.12, .12))), **k)
    k = 3; hh = h / k
    for i in range(k):
        for s in (1, -1): put((R.uniform(-.004, .004), hh * (i + .5), .20 * s), (.60, hh - R.uniform(.007, .013), .018)); put((.292 * s, hh * (i + .5), 0), (.018, hh - R.uniform(.007, .013), .385))
    for sx in (-1, 1):
        for sz in (-1, 1): put((.268 * sx, h / 2, .183 * sz), (.035, h - .01, .022), cuts=2)
        put((.306 * sx, h * .64, 0), (.018, .045, .22), cuts=2)
    for i in range(4): put((R.uniform(-.005, .005), h - .009 + R.uniform(-.0015, .0015), -.158 + i * .105), (.625, .018, .105 - R.uniform(.004, .010)))
    for i in range(4):
        for sx in (-1, 1):
            for q in (-.025, .025): nail(o, w((.283 * sx + R.uniform(-.004, .004), h + .0015, -.158 + i * .105 + q)))
    return w
def model():
    g = lambda p, q, n: list(np.linspace(p, q, n)); h = Obj('hut', atlas='D')
    h.wall(g(-W2, W2, 9), g(ZF, ZB, 8), [], 'cement', lambda x, z, d: (x, 0, -z + ZF + ZB)); h.box((0, -.10, ZF - .02), (W2 * 2, .20, .06), 'cement', .018, seg=2)
    h.wall(g(-W2, W2, 7), [0, .8, 1.7, 2.55], [], 'wallout', lambda x, y, d: (-x, y, ZB))
    for s in (-1, 1):
        h.wall(g(ZF, ZB, 6), [0, .8, 1.7, 2.75], [], 'wallout', (lambda z, y, d: (-W2, y, -z + ZF + ZB)) if s < 0 else (lambda z, y, d: (W2, y, z)))
        board(h, (s * (W2 + .05), 1.33, ZF + .06), (.13, 2.72, .13), 'beam', None, .010, .85, .004, 14); h.wall(g(ZF, ZB, 5), [-.3, 1., 2.75], [], 'wallout', (lambda z, y, d: (W2 + .12, y, -z + ZF + ZB)) if s > 0 else (lambda z, y, d: (-W2 - .12, y, z)))
    board(h, (0, 2.58, ZF + .04), (3.95, .14, .09), 'beam', None, .009, .8, .004, 18); board(h, (0, 2.42, .1), (3.55, .12, .08), 'beam', None, .008, .7, .003, 16); board(h, (0, 2.28, ZB - .1), (3.55, .12, .08), 'beam', None, .008, .7, .003, 16)
    for x in (-1.2, 0, 1.2): board(h, (x, 2.50, .05), (.06, .09, 3.3), 'beam', [('x', 6.5)], .007, .75, .003, 14)
    # the zinc roof: five sheets that never quite lined up
    for i in range(5):
        x0 = -2.10 + i * .82; xs = np.linspace(x0, x0 + .90, 73); lift = (.004, .010, .002, .012, .006)[i]; tilt = R.uniform(-.006, .006); zs = np.linspace(ZF - .55 + R.uniform(-.05, .03), ZB + .15, 7); V = [(x, 2.70 - (z - ZF) * .115 + .0095 * math.sin(x * 2 * math.pi / .076) + lift + tilt * (z - .1) + .004 * mnoise.noise((x * 3, z * 3, i * 9.)), z) for z in zs for x in xs]; m = len(xs)
        h.add(V, [[j * m + q, j * m + q + 1, (j + 1) * m + q + 1, (j + 1) * m + q] for j in range(len(zs) - 1) for q in range(m - 1)], 'zinc', True)
        for z in (-.9, .1, 1.35): h.cyl((x0 + .38, 2.70 - (z - ZF) * .115 - .004, z), .010, .012, 'rust', 'y', 7)
    # bench
    for q in (-.095, .095): board(h, (1.43 + q, .44, .55), (.176, .040, 1.76), 'plank', None, .005, .55, .002, 12)
    for z in (-.2, 1.3): board(h, (1.43, .21, z), (.30, .42, .05), 'plank', None, .005, .6); [nail(h, (1.43 + q, .461, z + R.uniform(-.006, .006))) for q in (-.14, -.05, .05, .14)]
    board(h, (1.43, .30, .55), (.04, .07, 1.45), 'plank', None, .004, .6)
    crate(h, (-.02, 0, -.12), 34, .40, .75); crate(h, (-.42, 0, .62), 12, .36, .35); crate(h, (.80, 0, -.06), -20, .44, .6); crate(h, (-1.30, 0, 1.15), -4, .36, .85); crate(h, (-1.27, .36, 1.13), 7, .36, .45)
    # the field telephone
    board(h, (.55, 1.42, ZB - .02), (.34, .46, .026), 'plank', None, .004, .3); h.box((.55, 1.44, ZB - .085), (.21, .27, .11), 'bakelite', .014, seg=3); h.box((.55, 1.585, ZB - .085), (.225, .018, .125), 'bakelite', .006, seg=2); h.box((.55, 1.30, ZB - .085), (.225, .016, .125), 'bakelite', .006, seg=2)
    h.lathe((.55, 1.47, ZB - .142), [(0, .013), (.030, .012), (.041, .008), (.047, 0), (.047, -.008), (.052, -.010)], 'steel', 26, [('x', -90)]); h.cyl((.55, 1.365, ZB - .146), .017, .012, 'black', 'z', 14, .002); h.cyl((.665, 1.44, ZB - .085), .009, .05, 'steel', 'x', 10); h.tube([(.69, 1.44, ZB - .085), (.70, 1.41, ZB - .085), (.70, 1.375, ZB - .085)], .006, 'steel', 8); h.cyl((.715, 1.375, ZB - .085), .010, .034, 'black', 'x', 10, .002)
    for q in (-.13, .13):
        for y in (1.23, 1.61): h.cyl((.55 + q, y, ZB - .036), .006, .005, 'rust', 'z', 8)
    h.box((.44, 1.53, ZB - .09), (.02, .03, .07), 'steel', .004); h.tube([(.43, 1.55, ZB - .06), (.415, 1.545, ZB - .10), (.405, 1.54, ZB - .125), (.395, 1.55, ZB - .135)], .005, 'steel', 7)
    P = [(.55, 1.60, ZB - .05), (.552, 1.80, ZB - .018), (.545, 2.02, ZB - .014), (.553, 2.20, ZB - .016), (.56, 2.30, ZB - .05), (.62, 2.36, ZB - .10), (1.05, 2.37, ZB - .10), (1.60, 2.36, ZB - .09), (1.735, 2.37, ZB - .10)]; h.tube(P, .0045, 'black', 7)
    for x, y, z in ((.551, 1.80, ZB - .012), (.547, 2.04, ZB - .012)): h.box((x, y, z), (.030, .010, .010), 'steel', .002)
    # boards stacked against the wall, paste pot, brush
    for i, lean in enumerate((-9, -12, -15.5)):
        r = [('y', 90), ('z', -lean)]; Q = rotm(r); T = np.array((-1.60 + .07 * i, 0, -.35 + .05 * i)); n = len(PROF); o = h; o.add([(p, q + .30, d) for d in (.010, -.010) for p, q in PROF], [list(range(n)), [n + j for j in range(n)][::-1]] + [[j, n + j, n + (j + 1) % n, (j + 1) % n] for j in range(n)], 'target', False, r, T)
        for q in (-.13, .13): board(h, tuple(Q @ np.array((q, .20, 0)) + T), (.035, .40, .03), 'plank', r, .003)
        for q, w in ((-.05, .72), (.07, .60), (.02, .95), (-.11, .55)): h.box(tuple(Q @ np.array((q, w, .0108)) + T), (.05, .05, .0012), 'patch', 0, r + [])
    h.lathe((-1.2, 0, .35), [(.0, 0), (.09, 0), (.095, .17), (.099, .172), (.099, .180), (.090, .178), (.085, .02), (0, .02)], 'greymetal', 26); h.tube([(-1.2, .06, .35), (-1.14, .33, .39)], .008, 'plank', 8); h.tube([(-1.292, .165, .35), (-1.27, .235, .35), (-1.2, .262, .35), (-1.13, .235, .35), (-1.108, .165, .35)], .0025, 'steel', 6)
    # what gets left behind: cigarette ends, dead leaves, a coil of wire
    for i in range(9): x, z = R.uniform(-1.2, 1.2), R.uniform(-1.1, 1.1); an = R.uniform(0, 6.28); L = R.uniform(.018, .03); h.tube([(x, .004, z), (x + math.cos(an) * L, .004, z + math.sin(an) * L)], .0038, 'white' if i % 2 else 'patch', 6)
    for i in range(34):
        x, z = (R.uniform(-1.7, 1.7), ZF + abs(R.normal(0, .45))) if i < 26 else (R.uniform(-1.7, -1.3), R.uniform(-.2, 1.5))
        if z > 1.5: continue
        L, w, an, c = R.uniform(.045, .085), R.uniform(.016, .026), R.uniform(0, 360), R.uniform(.004, .014); h.add([(-L / 2, .002, 0), (-L * .2, .002 + c * .4, -w / 2), (L * .2, .002 + c, -w / 2), (L / 2, .002 + c * .6, 0), (L * .2, .002 + c, w / 2), (-L * .2, .002 + c * .4, w / 2)], [[0, 5, 4, 3, 2, 1]], 'leaf', True, [('y', an)], (x, .001, z))
    for i in range(5): h.tube([(1.28 + (.105 - .004 * i) * math.cos(q), .012 + .007 * i + .003 * math.sin(3 * q + i), 1.38 * 0 + 1.02 + (.105 - .004 * i) * math.sin(q)) for q in np.linspace(0, 2 * math.pi, 25)], .0035, 'black', 5)
    for j in range(3):
        for i in range(4 - j): bag(h, (-1.9 + R.uniform(-.03, .03), .085 + j * .142, ZF - .35 - i * .43 - j * .2), (.33, .185, .47), R.uniform(-9, 9))
    # the ground, fine near the hut and coarse far away
    o = Obj('land', atlas='E'); f = lambda *v: sorted(set(np.round(np.concatenate(v), 4)))
    xs = f(np.linspace(-15, -5, 14), np.linspace(-5, -1.87, 14), [-1.87, 1.87], np.linspace(-1.87, 1.87, 17), np.linspace(1.87, a - .15, 9), [a - .15, b + .15], np.linspace(b + .15, 12, 14)); zs = f(np.linspace(-22, -13, 10), np.linspace(-13, -6, 16), np.linspace(-6, ZF - .05, 25), [ZF - .05], np.linspace(ZF - .05, 2.5, 8)); nz = len(zs)
    V = [(x, G(x, z) - (.03 if z > -8 else 0), z) for x in xs for z in zs]; F = [[], []]
    for i in range(len(xs) - 1):
        for j in range(nz - 1):
            mx, mz = (xs[i] + xs[i + 1]) / 2, (zs[j] + zs[j + 1]) / 2
            if a - .15 < mx < b + .15 or (abs(mx) < 1.87 and mz > ZF - .05): continue
            F[int(mz <= -3 or mx < -2.7 or mx > 5)].append([i * nz + j, (i + 1) * nz + j, (i + 1) * nz + j + 1, i * nz + j + 1][::-1])
    o.add(V, F[0], 'mud', True); o.add(V, F[1], 'grass', True)
    zz = g(-13.5, 2.5, 26)[::-1]; ed = lambda z, s: .025 * mnoise.noise((z * 2.3, s * 5., 1.)); wl = lambda x, s: o.wall(zz[::-1], [dp, -.95, -.5, 0], [], 'drain', (lambda z, y, d: (x + (.02 * mnoise.noise((z * 1.7, y * 2, s))), y, z)) if s > 0 else (lambda z, y, d: (x + (.02 * mnoise.noise((z * 1.7, y * 2, s))), y, -z - 11)))
    wl(b, 1); wl(a, -1); o.wall([a, (a + b) / 2, b], zz[::-1], [], 'drain', lambda x, z, d: (x, dp, -z - 11))
    for x, s in ((a - .07, 1), (b + .07, 2)):
        for i in range(8): L = 2.0; o.box((x + .004 * R.normal(), -.02 + .006 * R.normal(), 1.5 - i * L - 0), (.155, .095, L - .012), 'drain', .022, [('y', R.normal(0, .3))], 2)
    o.box(((a + b) / 2, dp + .012, -5.5), (.72, .02, 16), 'void', 0)
    for i in range(2): board(o, ((a + b) / 2, .045, -2.12 - i * .27), (1.75, .048, .240), 'plank', [('y', (-1.2, 1.6)[i])], .006, .9, .004, 14)
    for x, z in TARGET:
        an = math.degrees(math.atan2(1.15 - x, .75 - z)); r = [('z', R.uniform(-2.5, 2.5)), ('y', an)]; figure(o, None, (x, .50 + G(x, z), z), r)
        for q in (-.13, .13): board(o, (x + q * math.cos(math.radians(an)), .28 + G(x, z), z - q * math.sin(math.radians(an))), (.035, .60, .035), 'plank', [('y', an)], .003, .8, cuts=2)
    # grass: every tuft its own blades, bent by the rain
    k = Obj('blades', atlas='G'); GR = np.array([(.030, .052, .012), (.050, .070, .018), (.085, .080, .030), (.022, .036, .010)])
    def tuft(x, z, H, n):
        y = G(x, z) - .035
        for _ in range(n):
            an = R.uniform(0, 6.28); c, s = math.cos(an), math.sin(an); L = H * R.uniform(.55, 1.15); lean = R.uniform(.15, .85); w = R.uniform(.0035, .0065); px, pz = x + R.normal(0, .028), z + R.normal(0, .028); col = GR[R.choice(4, p=(.4, .33, .15, .12))] * R.uniform(.7, 1.3); P = []; C = []
            for t in (0, .45, .80, 1.): q = lean * L * t * t; yy = y + L * (t - .30 * lean * t * t); ww = w * (1 - t) ** .7; P += [(px + c * q - s * ww, yy, pz + s * q + c * ww), (px + c * q + s * ww, yy, pz + s * q - c * ww)]; C += [tuple(col * (.30 + .85 * t))] * 2
            k.add(P, [[0, 1, 3, 2], [2, 3, 5, 4], [4, 5, 7, 6]], 'leaf', True, tint=C)
    bad = lambda x, z: a - .2 < x < b + .2 or (abs(x) < 1.95 and z > -1.55) or (-2.25 < x < -1.5 and z > -3.4) or z > 2.3 or (a - 1.0 < x < b + 1.0 and -2.75 < z < -1.85)
    for i in range(1500):
        d = R.uniform(0, 1) ** 1.6; x, z = R.uniform(-9, 9), -1.4 - 11 * d
        if bad(x, z) or (abs(x) < 2.6 and z > -2.9 and R.uniform() > .12): continue
        tuft(x, z, R.uniform(.07, .20) * (1.6 if R.uniform() < .12 else 1), 6 if z > -6 else 3)
    for i in range(170):   # long grass hides the drain until you are on top of it
        s = R.integers(2); x, z = (a - .22 - abs(R.normal(0, .12)) if s else b + .22 + abs(R.normal(0, .12))), R.uniform(-9, 1.5)
        if -2.7 < z < -1.8: continue
        tuft(x, z, R.uniform(.14, .32), 7)
    for i in range(90): z = R.uniform(-1.3, 1.8); tuft((-1.9 if R.uniform() < .5 else 1.92) + 0, z, R.uniform(.08, .2), 6)
    # parts that move by themselves
    q = Obj('hutphone', (.40, 1.52, ZB - .115), 'D'); hand = lambda o, y0, z0, r=None: None
    q.tube([(.40, 1.605, ZB - .118), (.40, 1.585, ZB - .108), (.40, 1.55, ZB - .102), (.40, 1.50, ZB - .100), (.40, 1.45, ZB - .102), (.40, 1.415, ZB - .108), (.40, 1.395, ZB - .118)], [.012, .0135, .0135, .0130, .0135, .0135, .012], 'bakelite', 14)
    for y in (1.605, 1.395): q.lathe((.40, y, ZB - .13), [(0, .020), (.018, .020), (.025, .014), (.028, .004), (.029, -.012), (.026, -.017), (0, -.019)], 'bakelite', 22, [('x', 90)])
    x, y, z = TORCH; t = Obj('huttorch', (x, .36, z), 'D'); t.lathe((x, .36, z), [(0, 0), (.0195, 0), (.021, .003), (.021, .155), (.0225, .158), (.0225, .164), (.021, .167), (.030, .185), (.0315, .188), (.0315, .215), (.0285, .217), (.026, .205), (.012, .188), (0, .186)], 'olive', 26); t.box((x + .022, .47, z), (.007, .034, .013), 'black', .003, seg=2)
    x, y, z = .47, .17, .99; o = Obj('morningphone', (x, y, z), 'D'); r = [('z', 74), ('y', 28)]; Q = rotm(r); at = np.array([x, y + .035, z]); f = lambda P: [tuple(np.array(p) @ Q.T + at) for p in P]
    o.tube(f([(0, .105, 0), (0, .085, .010), (0, .05, .016), (0, 0, .018), (0, -.05, .016), (0, -.085, .010), (0, -.105, 0)]), [.012, .0135, .0135, .0130, .0135, .0135, .012], 'bakelite', 14)
    for s in (-.105, .105): o.lathe(tuple(np.array([0, s, -.014]) @ Q.T + at), [(0, .020), (.018, .020), (.025, .014), (.028, .004), (.029, -.012), (.026, -.017), (0, -.019)], 'bakelite', 22, [('x', 90)] + r)
    A0, B0 = np.array([.55, 1.31, ZB - .10]), np.array([0, -.11, 0]) @ Q.T + at; tt = np.linspace(0, 1, 34)[:, None]; P = A0 * (1 - tt) ** 2 + 2 * tt * (1 - tt) * np.array([.70, .02, 1.30]) + B0 * tt * tt; P[:, 1] = np.maximum(P[:, 1], .012); o.tube(P, .0042, 'black', 7)
def light(kind, at, look, power, size=.1, size2=None, col=(1, 1, 1), group='', **k):
    l = bpy.data.lights.new(group, kind); l.energy = power; l.color = col
    if kind == 'AREA': l.shape = 'RECTANGLE'; l.size = size; l.size_y = size2 or size
    elif kind == 'SUN': l.angle = size
    else: l.shadow_soft_size = size
    for q, v in k.items(): setattr(l, q, v)
    o = bpy.data.objects.new(group, l); bpy.context.scene.collection.objects.link(o); o.location = b2(at); d = Vector(b2(look)) - Vector(b2(at)); o.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler(); return o
def lights():
    L = {}; add = lambda g, *a, **k: L.setdefault(g, []).append(light(*a, group=g, **k))
    add('match', 'POINT', MATCH, (0, 0, 0), 60, .012, col=(1, .55, .22)); add('torch', 'SPOT', TORCH, (-.75, 2.6, .9), 240, .02, col=(1, .84, .60), spot_size=math.radians(74), spot_blend=.7); add('torch', 'POINT', (TORCH[0], TORCH[1] + .1, TORCH[2]), (0, 0, 0), 2, .03, col=(1, .84, .60))
    for x, z, w in ((-3, -5, 9), (3, -5, 9), (0, -12, 14), (4.2, 1, 5)): add('sky', 'AREA', (x, 6.5, z), (x, 0, z + .5), 260, w, 6, col=(.45, .62, 1))
    add('flash', 'SUN', (-9, 14, -16), (0, 0, 0), 3.2, .03, col=(.75, .85, 1)); add('camp', 'SPOT', (16, 5, -7), (3.5, 0, -2), 7000, .15, col=(1, .62, .28), spot_size=math.radians(70), spot_blend=.6); return L
def start():
    bpy.ops.wm.read_factory_settings(use_empty=True); model(); mm = {m: real.make(m) for m in {m for o in OBJ.values() for m in o.mats}}; out = {n: o.build(mm) for n, o in OBJ.items()}
    k = bpy.data.materials.new('blade'); k.use_nodes = True; T = k.node_tree; v = T.nodes.new('ShaderNodeVertexColor'); v.layer_name = 'tint'; B = next(n for n in T.nodes if n.type == 'BSDF_PRINCIPLED'); T.links.new(v.outputs[0], B.inputs['Base Color']); B.inputs['Roughness'].default_value = .7; out['blades'].data.materials[0] = k
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.view_settings.view_transform = 'AgX'; w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND').inputs[1].default_value = 0; return sc, out, mm
if __name__ == '__main__':
    mode, dst = sys.argv[1], sys.argv[2]; os.makedirs(dst, exist_ok=True); T0 = time.time(); log = lambda *a: print('[%4.0f]' % (time.time() - T0), *a, flush=True); sc, out, mm = start(); L = lights(); log('built', {n: sum(len(p.vertices) - 2 for p in o.data.polygons) for n, o in out.items()})
    if mode == 'look':
        q = float(os.environ.get('Q', 1)); sc.render.resolution_x, sc.render.resolution_y = int(292 * q), int(632 * q); sc.cycles.samples = int(os.environ.get('SPP', 24)); sc.cycles.max_bounces = 4; sc.cycles.use_denoising = True; cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.sensor_fit = 'VERTICAL'; cam.data.angle = math.radians(66); cam.data.clip_start = .02; EYE = (1.18, 1.16, .74)
        VIEW = {'match': (EYE, (.02, .98, -.12), 'match', 1.2), 'talk': (EYE, (-.1, 1.0, -.45), 'torch,sky', 2.4), 'phone': ((.98, 1.47, .66), (.42, 1.46, 1.43), 'torch,sky', 2.0), 'field': (EYE, (-1.6, 1.0, -4), 'flash,sky', .3), 'plank': ((2.75, 1.55, -2.25), (4.6, -.2, -2.25), 'camp,sky,flash', .6), 'road': ((2.2, 1.6, -9.5), (.6, .9, 0), 'flash,sky', .3)}
        for n in sys.argv[3].split(','):
            p, t, ls, ex = VIEW[n]
            for g_, v in L.items():
                for l in v: l.hide_render = g_ not in ls.split(',')
            out['morningphone'].hide_render = True; sc.view_settings.exposure = ex; cam.location = b2(p); cam.rotation_euler = (Vector(b2(t)) - Vector(b2(p))).to_track_quat('-Z', 'Y').to_euler(); sc.render.filepath = f'{dst}/{n}.png'; bpy.ops.render.render(write_still=True); log(n)
    if mode == 'bake': import bake_real; bake_real.run(sc, out, L, dst, log)
