"""Bunk 44, modelled in metres. Front (corridor) wall is z=0, windows to the training area at z=7.4."""
import math, numpy as np
from kit import Obj, OBJ
from people import under, drape, kitbag, person, MATT, lying, H, sub
W, D, HT = 3.0, 7.4, 3.1

def shell():
    s = Obj('front', atlas='B')
    s.wall([-W, -1.0, -.475, .475, .95, 2.25, W], [0, 1.28, 2.08, 2.16, 2.28, 2.5, HT],
           [(-.475, .475, 0, 2.08), (-.475, .475, 2.16, 2.5), (.95, 2.25, 1.28, 2.28)], 'wall', lambda x, y, d: (x, y, -d), .15)
    s.box((-1.82, .05, .008), (2.28, .1, .016), 'skirt'); s.box((.62 + 1.17, .05, .008), (2.28, .1, .016), 'skirt')
    r = Obj('room')
    r.wall([-W, -2.2, -.4, .4, 2.2, W], [0, 1.0, 2.3, HT], [(-2.2, -.4, 1.0, 2.3), (.4, 2.2, 1.0, 2.3)], 'wall', lambda x, y, d: (-x, y, D + d), .15)
    zs = list(np.linspace(0, D, 9)); xs = list(np.linspace(-W, W, 7))
    r.wall(zs, [0, 1.2, HT], [], 'wall', lambda u, v, d: (-W, v, D - u)); r.wall(zs, [0, 1.2, HT], [], 'wall', lambda u, v, d: (W, v, u))
    r.wall(xs, zs, [], 'floor', lambda x, z, d: (x, 0, D - z)); r.wall(xs, zs, [], 'ceil', lambda x, z, d: (x, HT, z))
    for z in (2.47, 4.94): r.box((0, HT - .13, z), (2 * W, .26, .22), 'ceil', .006)
    for sx in (-1, 1): r.box((sx * (W - .008), .05, D / 2), (.016, .1, D), 'skirt')
    # corridor
    c = Obj('corridor')
    c.wall([-7, -3, -1, 0, 1, 3, 7], [0, 1.0, 1.95], [], 'cement', lambda x, z, d: (x, -.004, -.15 - z))
    c.wall([-7, -3, -1, 1, 3, 7], [0, 1.95], [], 'ceil', lambda x, z, d: (x, 2.85, -2.1 + z))
    c.box((0, .52, -2.14), (14, 1.04, .12), 'wallout', .01); c.box((0, 1.07, -2.14), (14, .06, .2), 'cement', .01)
    for x in (-3.4, -.2, 3.0): c.box((x, 1.5, -2.14), (.24, 3.0, .24), 'wallout', .01)
    c.box((-4.0, 1.5, -.08), (1.9, 3, .13), 'wallout', 0); c.box((4.0, 1.5, -.08), (1.9, 3, .13), 'wallout', 0)
    for x in (-2.0, .62): c.box((x, 2.8, -1.72), (1.25, .06, .12), 'enamel', .01); c.cyl((x, 2.755, -1.72), .018, 1.18, 'tubeglow', 'x', 10)

def openings():
    f = Obj('frames', atlas='B')
    for sx in (-1, 1): f.box((sx * .5, 1.27, -.05), (.07, 2.54, .19), 'framewood', .006)
    f.box((0, 2.12, -.05), (1.07, .08, .19), 'framewood', .006); f.box((0, 2.535, -.05), (1.07, .07, .19), 'framewood', .006)
    for sx in (-1, 1): f.box((sx * .448, 1.04, -.085), (.036, 2.08, .03), 'framewood', .003)
    f.box((0, 2.066, -.085), (.93, .03, .03), 'framewood', .003)
    for x in (-.155, .155): f.box((x, 2.33, -.05), (.018, .34, .03), 'framewood', .002)
    f.box((0, .002, -.09), (.95, .006, .16), 'cement', .002)
    # keeper for the bolt, on the jamb
    f.box((-.468, 1.15, .012), (.006, .085, .064), 'brass', .0015); f.box((-.490, 1.15, .0455), (.050, .085, .005), 'brass', .0015); f.box((-.4645, 1.15, .002), (.002, .030, .030), 'black', 0)   # angle plate: the rod runs into its hole
    # jalousie over the desk
    for x in (.97, 1.6, 2.23): f.box((x, 1.78, -.05), (.04, 1.0, .1), 'greymetal', .004)
    for y in (1.295, 2.265): f.box((1.6, y, -.05), (1.3, .035, .1), 'greymetal', .004)
    f.box((1.6, 1.262, .03), (1.42, .035, .11), 'framewood', .006)
    for y in (1.52, 1.78, 2.04): f.cyl((1.6, y, .006), .006, 1.26, 'greymetal', 'x', 8)
    f.box((1.575, 1.66, .02), (.014, .16, .02), 'greymetal', .003)
    j = Obj('jalousie', atlas='N')
    for a, b in ((.99, 1.58), (1.62, 2.21)):
        for i in range(9): j.box(((a + b) / 2, 1.36 + i * .105, -.055), (b - a, .118, .005), 'glass', 0, [('x', -24)])
    Obj('transom', atlas='N').quad((0, 2.33, -.06), .93, .34, 'glass')
    # back windows
    w = Obj('backwin')
    for cx in (-1.3, 1.3):
        for x in (-.88, -.3, .3, .88): w.box((cx + x, 1.65, D + .05), (.035, 1.3, .05), 'greymetal', .003)
        for y in (1.015, 1.45, 2.285): w.box((cx, y, D + .05), (1.8, .03, .05), 'greymetal', .003)
        w.box((cx, .985, D - .02), (1.9, .035, .13), 'framewood', .006)
        for x in (-.59, 0, .59):
            for i in range(7 if x else 1): w.box((cx + x, 1.52 + i * .11, D + .055), (.55, .004, .1), 'pane', 0, [('x', 38)])

def door():
    d = Obj('door', (.465, 0, -.035), 'B')
    d.box((0, 1.059, -.042), (.924, 2.018, .042), 'doorpaint', .003)
    for y, h in ((.52, .74), (1.52, .86)):
        for x in (-.215, .215):
            for s in (-1, 1): d.box((x + s * .165, y, -.017), (.022, h, .012), 'doorpaint', .004); d.box((x, y + s * h / 2, -.017), (.352, .022, .012), 'doorpaint', .004)
    d.box((0, .14, -.019), (.9, .16, .004), 'greymetal', .001)
    d.box((-.372, 1.15, -.018), (.165, .07, .006), 'brass', .002)
    for x in (-.436, -.308): d.box((x, 1.15, -.002), (.026, .046, .03), 'brass', .004)
    for x in (-.446, -.298):
        for y in (1.125, 1.175): d.cyl((x, y, -.013), .0045, .004, 'steel', 'z', 8)
    d.cyl((-.40, .985, -.012), .03, .012, 'brass', 'z', 20, .002); d.cyl((-.40, .925, -.0135), .009, .008, 'steel', 'z', 10)
    for y in (.3, 1.05, 1.8): d.cyl((.462, y, -.012), .008, .09, 'steel', 'y', 8)
    b = Obj('bolt', (-.372, 1.15, .002), 'B')
    b.cyl((-.389, 1.15, .002), .0118, .225, 'brasswarm', 'x', 14, .003); b.cyl((-.372, 1.15, .02), .0065, .03, 'brasswarm', 'z', 10)
    b.lathe((-.372, 1.15, .032), [(.006, 0), (.0135, .004), (.0165, .013), (.012, .022), (.0, .025)], 'brasswarm', 16, [('x', 90)])
    h = Obj('handle', (-.40, .985, .0), 'B')
    h.cyl((-.40, .985, .008), .011, .04, 'brasswarm', 'z', 14)
    h.tube([(-.40, .985, .03), (-.385, .986, .032), (-.35, .988, .031), (-.31, .986, .030), (-.285, .982, .026)], [.0105, .0105, .0095, .009, .0075], 'brasswarm', 10)

def desk():
    d = Obj('desk', atlas='B')
    d.box((1.43, .745, .36), (1.22, .032, .66), 'deskwood', .005); d.box((1.43, .69, .36), (1.12, .08, .58), 'greypaint', .004)
    for x in (.86, 2.0):
        for z in (.08, .64): d.box((x, .365, z), (.035, .73, .035), 'greypaint', .004)
    d.box((1.72, .655, .66), (.42, .11, .02), 'greypaint', .004); d.box((1.72, .655, .678), (.1, .012, .02), 'steel', .003)
    # chair, pushed back against the side wall so nobody trips over it in the dark
    q = lambda x, y, z: (2.62 - (z - 1.24), y, 1.42 + (x - 1.38))
    for x in (1.2, 1.56):
        for z in (1.06, 1.42): d.tube([q(x, 0, z + (.03 if z > 1.2 else -.02)), q(x, .45, z)], .011, 'greypaint', 8)
        d.tube([q(x, .45, 1.42), q(x, .66, 1.45), q(x, .86, 1.50)], .011, 'greypaint', 8)
    d.box(q(1.38, .455, 1.24), (.40, .022, .42), 'deskwood', .006); d.box(q(1.38, .78, 1.485), (.018, .17, .40), 'deskwood', .006, [('z', 12)])
    # lamp
    d.lathe((1.03, .761, .20), [(.082, 0), (.084, .012), (.05, .022), (.014, .032), (.0, .033)], 'lampgreen', 24)
    d.tube([(1.03, .78, .20), (1.03, .98, .19), (1.05, 1.09, .20), (1.10, 1.145, .235), (1.145, 1.15, .265)], .0075, 'steel', 8)
    d.lathe((1.165, 1.105, .285), [(.105, -.045), (.099, -.02), (.075, .03), (.042, .06), (.028, .078), (.0, .08)], 'lampgreen', 26, [('x', 14), ('z', 12)], caps=False)
    d.lathe((1.165, 1.105, .285), [(.101, -.044), (.095, -.02), (.071, .028), (.0, .052)], 'lampinner', 26, [('x', 14), ('z', 12)], caps=False)
    Obj('bulb', atlas='N').lathe((1.165, 1.105, .285), [(0, -.05), (.02, -.043), (.029, -.022), (.022, .004), (.013, .02), (.012, .04)], 'bulbglow', 14, [('x', 14), ('z', 12)])
    # enamel mug, pencil tin, ashtray that should not be here
    d.lathe((2.0, .761, .22), [(.034, 0), (.038, .003), (.04, .08), (.0415, .083), (.037, .083), (.036, .02), (.0, .015)], 'enamel', 22)
    d.tube([(2.04, .825, .22), (2.066, .82, .22), (2.07, .795, .22), (2.04, .782, .22)], .0045, 'enamel', 8)
    # phone
    p = Obj('phone', atlas='B')
    a = [('y', -10)]; c = (1.72, .761, .27)
    p.box((c[0], .782, c[2]), (.205, .042, .215), 'bakelite', .014, a, 3); p.box((c[0], .815, c[2] - .012), (.18, .05, .17), 'bakelite', .018, a, 3, taper=(.86, .62))
    q = math.radians(-10); fx = lambda x, z: (c[0] + x * math.cos(q) + z * math.sin(q), c[2] - x * math.sin(q) + z * math.cos(q))
    for sx in (-1, 1):
        x, z = fx(sx * .055, -.03); p.box((x, .852, z), (.022, .04, .062), 'bakelite', .007, a, 2)
        for e in (-1, 1): xx, zz = fx(sx * .055, -.03 + e * .027); p.box((xx, .874, zz), (.02, .022, .01), 'bakelite', .004, a, 2)
        x, z = fx(sx * .034, -.03); p.cyl((x, .862, z), .006, .026, 'steel', 'y', 10, .002)
    x, z = fx(0, .066); p.lathe((x, .8215, z), [(.058, -.006), (.058, .004), (.053, .007), (.0, .007)], 'bakelite', 30, [('x', 34), ('y', -10)])
    # receiver, lying along the cradle; pivot at the grip
    x, z = fx(0, -.03); r = Obj('receiver', (x, .905, z), 'B')
    P = [(-.098, -.012, 0), (-.085, .004, 0), (-.05, .014, 0), (0, .017, 0), (.05, .014, 0), (.085, .004, 0), (.098, -.012, 0)]
    n0 = len(r.V); r.tube(P, [.013, .0165, .0150, .0142, .0150, .0165, .013], 'bakelite', 14, 1.15)
    for sx in (-1, 1): r.lathe((sx * .09, -.02, 0), [(.0, .024), (.017, .022), (.025, .008), (.0305, -.006), (.0315, -.018), (.028, -.021), (.0, -.0195)], 'bakelite', 24, [('z', sx * 14)])
    r.V = [list(np.array(v) @ np.array([[math.cos(q), 0, -math.sin(q)], [0, 1, 0], [math.sin(q), 0, math.cos(q)]]) + r.pivot) for v in r.V]
    # torch, anglehead, olive; it has a name on it
    t = Obj('torch', (1.95, .792, .50), 'B')
    t.cyl((0, -.035, 0), .0205, .145, 'olive', 'y', 18, .003); t.cyl((0, -.112, 0), .0225, .022, 'olive', 'y', 18, .003)
    t.cyl((0, .048, 0), .0225, .03, 'olive', 'y', 18, .003); t.cyl((0, .055, .018), .023, .05, 'olive', 'z', 20, .003); t.cyl((0, .055, .046), .0265, .014, 'olive', 'z', 20, .003)
    t.cyl((0, .055, .0525), .0225, .002, 'lens', 'z', 20); t.box((0, .0, -.0245), (.012, .11, .004), 'steel', .001); t.box((0, .02, .022), (.012, .026, .006), 'black', .002)
    m = [('x', 90), ('y', 34)]
    from kit import rotm
    t.V = [list(np.array(v) @ rotm(m).T + t.pivot + [0, -.008, 0]) for v in t.V]

def lockers():
    def body(o, cx, cz, rot, seed):
        c, s = math.cos(math.radians(rot)), math.sin(math.radians(rot)); P = lambda x, y, z: (cx + x * c + z * s, y, cz - x * s + z * c); R = [('y', rot)]
        w, h, d, t = .56, 1.86, .5, .018
        for x in (-w / 2, w / 2): o.box(P(x, h / 2 + .04, 0), (t, h, d), 'lockgreen', .003, R)
        o.box(P(0, h / 2 + .04, -d / 2), (w, h, t), 'lockgreen', .002, R)
        for y in (.05, h + .04): o.box(P(0, y, 0), (w + .012, .02, d + .008), 'lockgreen', .003, R)
        o.box(P(0, 1.42, 0), (w - .02, .014, d - .03), 'lockgreen', .002, R); o.box(P(0, .42, 0), (w - .02, .014, d - .03), 'lockgreen', .002, R)
        return P, R
    def leaf(o, P, R, x0, w=.272, seed=0):
        o.box(P(x0, .97, .258), (w, 1.80, .016), 'lockgreen', .003, R)
        for i in range(5):
            for y in (1.66, .26): o.box(P(x0, y + i * .026, .268), (.15, .008, .008), 'lockdark', .002, [('x', 30)] + R)
    O = Obj('lockers')
    for k, (cx, cz, r) in enumerate([(-2.72, 3.62, 90), (-2.72, 4.2, 90), (2.72, 3.62, -90), (2.72, 4.2, -90), (-.29, 7.12, 180), (.29, 7.12, 180)]):
        P, R = body(O, cx, cz, r, k)
        for s in (-1, 1): leaf(O, P, R, s * .139)
        O.box(P(.02, 1.02, .275), (.014, .09, .014), 'steel', .003, R); O.box(P(.02, .965, .29), (.034, .04, .012), 'brass', .003, R)
        if k % 2: O.lathe(P(.02, 1.93, .0), [(.15, 0), (.148, .03), (.125, .085), (.07, .125), (0, .138)], 'olive', 20, None, True, (1, 1.15))
        else: O.box(P(-.03, 1.99, 0), (.42, .11, .3), 'canvasgreen', .03, R, 3, taper=(.9, .85))
    F = Obj('lockfront', atlas='B')
    for k, (cx, nm) in enumerate([(-1.0, 'Ravi'), (-1.6, 'Lee')]):
        P, R = body(F, cx, .27, 0, k)
        fixed = Obj  # left leaf is fixed, right leaf swings on its right edge
        leaf(F, P, R, -.139)
        L = Obj('lock' + nm, P(.277, .97, .258), 'B'); leaf(L, P, R, .139)
        L.box(P(.03, 1.02, .275), (.014, .09, .014), 'steel', .003, R)
        if nm == 'Ravi':
            F.lathe(P(-.06, 1.93, .02), [(.15, 0), (.148, .03), (.125, .085), (.07, .125), (0, .138)], 'olive', 22, None, True, (1, 1.15))
            for i in range(4): F.box(P(.13, 1.455 + i * .03, .02), (.22, .028, .27), 'camo' if i < 3 else 'towel', .012, R, 2)
            F.box(P(.13, .62, .0), (.05, .40, .3), 'camo', .02, R, 2); F.box(P(.07, .62, .0), (.045, .40, .28), 'camo', .02, R, 2)
            F.cyl(P(0, 1.36, 0), .008, .54, 'steel', 'x', 8)
            for i, x in enumerate((-.02, .035, .085, .14, .195, .245)): shirt(F, P(x, 1.33, .01), i)
            F.lathe(P(.19, .43, .13), [(.045, 0), (.047, .01), (.047, .13), (.03, .155), (.018, .165), (.018, .19), (0, .192)], 'olive', 18)
            F.box(P(.06, .448, .14), (.10, .035, .075), 'noodle', .008, R, 2)
        else:
            F.box(P(.10, .455, .02), (.30, .05, .34), 'wetcamo', .024, [('y', 12)], 3); F.box(P(.12, .50, .06), (.24, .05, .22), 'wetcamo', .024, [('y', -22)], 3)
            for i in range(3): F.box(P(.13, 1.455 + i * .03, .02), (.22, .028, .27), 'camo', .012, R, 2)
            for i, x in enumerate((.02, .075, .135, .19)): shirt(F, P(x, 1.33, .01), i + 7)
            boots(F, P(.09, .06, .10), 196, 'mudboot'); boots(F, P(.20, .06, .09), 172, 'mudboot')
    c = Obj('cigs', (-1.50, 1.445, .40), 'B'); c.box((-1.50, 1.444, .40), (.055, .022, .088), 'white', .002, [('y', 22)])

def shirt(o, at, seed):
    """A uniform shirt on a hanger, seen edge-on: shoulders fall away, the hem hangs loose."""
    rng = np.random.default_rng(seed); ph = rng.random(4) * 6; V, F = [], []; ny, nz = 16, 26
    for side in (-1, 1):
        for j in range(ny):
            t = j / (ny - 1)
            for i in range(nz):
                u = i / (nz - 1) * 2 - 1; half = .10 + .115 * min(1, t * 4) ** .6 + .01 * math.sin(t * 5 + ph[0]); z = u * half; y = -.02 - .60 * t - .035 * u * u * (1 - t) - .012 * t * math.sin(u * 6 + ph[1])
                th = (.011 + .013 * min(1, t * 3)) * max(0, 1 - abs(u) ** 5) + .004 * t * math.sin(u * 17 + ph[2]) + .005 * t * math.sin(u * 9 + t * 4 + ph[3]); V.append((side * th + .006 * math.sin(t * 7 + ph[0]) * t, y, z))
    for s_ in (0, 1):
        for j in range(ny - 1):
            for i in range(nz - 1): a = s_ * ny * nz + j * nz + i; F.append([a, a + 1, a + nz + 1, a + nz] if s_ else [a, a + nz, a + nz + 1, a + 1])
    o.add(V, F, 'camo', True, None, at); o.tube([at + np.array(p) for p in ((0, -.02, -.10), (0, .0, -.02), (0, .03, 0), (0, .045, .008))], .003, 'steel', 6) if hasattr(at, 'shape') else o.tube([(at[0] + p[0], at[1] + p[1], at[2] + p[2]) for p in ((0, -.02, -.10), (0, .0, -.02), (0, .03, 0), (0, .045, .008))], .003, 'steel', 6)
def boot(o, at, yaw, mat, mud=None, side=1, laces=True):
    """High-cut leather boot lofted from outline sections."""
    from kit import rotm
    S = [  # y, z centre, half length, half width
        (0.0, .045, .150, .050), (.022, .045, .152, .051), (.026, .045, .146, .048), (.05, .043, .143, .049), (.075, .032, .130, .046), (.10, .005, .100, .041), (.13, -.022, .070, .038),
        (.17, -.034, .058, .039), (.21, -.036, .057, .042), (.25, -.036, .059, .045), (.262, -.036, .057, .043), (.255, -.036, .050, .037), (.12, -.034, .045, .03)]
    n = 22; V, F = [], []
    for y, zc, hl, hw in S:
        for i in range(n):
            a = 2 * math.pi * i / n; c, s = math.cos(a), math.sin(a)
            wid = hw * (1 + .10 * c if c > 0 else 1 - .12 * -c) ; toe = .010 * side * max(0, c) if y < .08 else 0
            V.append((wid * math.copysign(abs(s) ** .85, s) - toe, y, zc + hl * math.copysign(abs(c) ** .92, c)))
    for j in range(len(S) - 1):
        for i in range(n): k = (i + 1) % n; F.append([j * n + i, j * n + k, (j + 1) * n + k, (j + 1) * n + i])
    F.append([i for i in range(n)][::-1]); F.append([(len(S) - 1) * n + i for i in range(n)])
    R = [('y', yaw)]; sole = [f for f in F if max(f) < 3 * n]; up = [f for f in F if max(f) >= 3 * n]
    o.add(V, sole, mud or 'black', True, R, at); o.add(V, up, mat, True, R, at)
    if laces:
        for i in range(6):
            y = .095 + i * .027; z = .108 - i * .0 if False else [.092, .055, .040, .030, .026, .026][i]
            o.add(*tubeVF([(-.022, y, z - .006), (0, y + .004, z + .004), (.022, y, z - .006)], .0026), 'lace', True, R, at)
def tubeVF(path, r, n=6):
    t = Obj('_t'); t.tube(path, r, 'x', n); from kit import OBJ as O; O.pop('_t'); return t.V, t.F
def boots(o, at, yaw, mat, gap=.0): boot(o, at, yaw, mat)

grid = lambda v, nx=74: [((i % nx) / (nx - 1), (i // nx) / (len(v) // nx - 1)) for i in range(len(v))]
def beds():
    b = Obj('beds'); s = Obj('sleepers')
    who = {('L', 0, 0): 'side', ('L', 0, 1): 'back', ('L', 1, 0): 'curl', ('L', 1, 1): 'side', ('R', 1, 0): 'back', ('R', 1, 1): 'curl', ('R', 0, 1): None, ('R', 0, 0): 'ravi'}
    cache = {}
    for sd, sg in (('L', -1), ('R', 1)):
        for k, zc in enumerate((2.55, 5.55)):
            x0, x1 = sg * 1.06, sg * 2.96; tgt = Obj('bunkRavi', atlas='B') if (sd, k) == ('R', 0) else b
            for x in (x0, x1):
                for z in (zc - .45, zc + .45): tgt.box((x, .93, z), (.036, 1.86, .036), 'bedmetal', .004); tgt.box((x, 1.865, z), (.042, .012, .042), 'black', .003)
                for y in (.40, .80, 1.33, 1.72): tgt.cyl((x, y, zc), .011, .87, 'bedmetal', 'z', 8)
                for dz in (-.22, 0, .22): tgt.cyl((x, .60, zc + dz), .007, .40, 'bedmetal', 'y', 6); tgt.cyl((x, 1.525, zc + dz), .007, .39, 'bedmetal', 'y', 6)
            for lv, y in enumerate((.36, 1.29)):
                rail = .418 if tgt is not b else .45   # simulated blankets hug the mattress, so this frame stays inside them
                for z in (zc - rail, zc + rail): tgt.box(((x0 + x1) / 2, y, z), (1.9, .042, .03), 'bedmetal', .004)
                for i in range(9): tgt.box((x0 + (x1 - x0) * (i + .5) / 9, y - .004, zc), (.03, .006, rail * 1.95), 'bedmetal', 0)
                for i in range(4): tgt.box(((x0 + x1) / 2, y - .003, zc - .33 + i * .22), (1.9, .005, .025), 'bedmetal', 0)
                cx = (x0 + x1) / 2; tgt.box((cx, y + .095, zc), (1.86, .15, .86), 'sheet', .035, None, 3)
                top = y + .17; w = who[(sd, k, lv)]
                tgt.box((sg * 2.66, top + .035, zc + .01), (.36, .095, .56), 'pillow', .045, [('z', sg * 5), ('y', 4 * (lv + k + 1) % 9 - 4)], 4)
                put = (lambda P, top=top, zc=zc: np.c_[sg * (1.06 + P[:, 0]), top + P[:, 1], zc + P[:, 2] * sg])
                fl = (lambda F: F) if sg > 0 else (lambda F: F)
                if w and w != 'ravi':
                    # blankets right over the head, against the mosquitoes: nobody can tell who is in which bed
                    bv, bf = under(w, len(cache)); cache[(sd, k, lv)] = 1; again = lv == 1; uv = grid(bv)
                    if again: bv = bv * [1, 1, -1]; bf = [list(f)[::-1] for f in bf]   # the second one lies the other way round
                    s.add(put(bv), bf, 'blanket', True, uv=uv)
                elif w is None:   # Lee's own bunk, blanket kicked to the foot
                    v, f = drape('lee', [(kitbag()[0] * [.5, .42, 1.2] + [.25, 0, 0], kitbag()[1]), MATT], 5, top=1.0, l=1.0, nx=48, nz=66)
                    tgt.add(put(v), f, 'blanket', True, uv=grid(v, 48))
                else:
                    dummy(put)
                    v, f = drape('ravi', [kitbag(), MATT], 3, top=1.52); Obj('ravicover', (cx, top, zc), 'B').add(put(v), f, 'blanket', True, uv=grid(v))
                    # the same blanket later: somebody is in it
                    bv, bf = under('side', 11); Obj('ravishape', (cx, top, zc), 'B').add(put(bv), bf, 'blanket', True, uv=grid(bv))
                    v, f = drape('ravioff', [(kitbag()[0] * [.42, .5, 1.35] + [.02, 0, 0], kitbag()[1]), MATT], 9, top=.62, l=.95, nx=48, nz=66); Obj('ravioff', (cx, top, zc), 'B').add(put(v), f, 'blanket', True, uv=grid(v, 48))
            # things people leave out
            tgt.add(*drapebox((x0 - sg * .006, 1.33, zc - .16), .30, .46, sg), 'towel', True)
            if not (sd == 'R' and k == 0):
                boot(b, (sg * 1.32, 0, zc - .15), sg * 90 + 4, 'boot', None, 1); boot(b, (sg * 1.33, 0, zc - .285), sg * 90 - 3, 'boot', None, -1)
                boot(b, (sg * 1.32, 0, zc + .30), sg * 90 + 2, 'boot', None, 1); boot(b, (sg * 1.32, 0, zc + .17), sg * 90 - 5, 'boot', None, -1)
            else:  # one pair only: Lee's spare. Ravi's place under the bed is empty
                boot(tgt, (sg * 1.32, 0, zc + .30), sg * 90 + 2, 'boot', None, 1); boot(tgt, (sg * 1.32, 0, zc + .17), sg * 90 - 5, 'boot', None, -1)
            for z in (zc - .47, ):
                for y in (.62, .9, 1.17): tgt.cyl((x0 + sg * .16, y, z), .009, .26, 'bedmetal', 'x', 8)
                for x in (x0 + sg * .03, x0 + sg * .29): tgt.cyl((x, .88, z), .009, .94, 'bedmetal', 'y', 8)
def drapebox(c, w, h, sg):
    V, F = [], []; nx, ny = 10, 14
    for j in range(ny):
        for i in range(nx):
            t = j / (ny - 1); s = 1 if t > .5 else -1; d = abs(t - .5) * 2; z = c[2] + w * (i / (nx - 1) - .5) * (1 - .06 * d)
            V.append((c[0] + s * (.013 + .006 * math.sin(i * 1.4 + s)) * min(1, d * 6), c[1] + .013 - h * d * (.55 if s > 0 else .5), z))
    for j in range(ny - 1):
        for i in range(nx - 1): a = j * nx + i; F.append([a, a + 1, a + nx + 1, a + nx])
    return V, F

def fittings():
    f = Obj('fittings')
    for z in (2.0, 5.2):
        f.cyl((0, HT - .16, z), .011, .3, 'black', 'y', 8); f.cyl((0, HT - .02, z), .05, .05, 'enamel', 'y', 16, .006)
    for i, z in enumerate((2.0, 5.2)):
        n = Obj(f'fan{i}', (0, HT - .36, z)); n.lathe((0, HT - .36, z), [(0, -.07), (.05, -.065), (.095, -.03), (.1, .0), (.085, .04), (.03, .07), (0, .072)], 'enamel', 22)
        for k in range(3): n.box((.36 * math.cos(k * 2.0944), HT - .365, z - .36 * math.sin(k * 2.0944)), (.56, .006, .13), 'enamel', .002, [('x', 9), ('y', k * 120)])
    for x in (-1.45, 1.45): f.box((x, HT - .05, 3.7), (.13, .06, 1.28), 'enamel', .01); f.cyl((x, HT - .1, 3.7), .018, 1.2, 'tubeglass', 'z', 12)
    # switches, conduit, notice board
    g = Obj('frontbits', atlas='B')
    g.box((-.66, 1.32, .012), (.085, .13, .024), 'white', .004); g.box((-.68, 1.32, .028), (.018, .034, .012), 'white', .003, [('x', 14)]); g.box((-.64, 1.32, .028), (.018, .034, .012), 'white', .003, [('x', -14)])
    g.box((-.66, 2.25, .01), (.018, 1.74, .016), 'white', .003)
    g.box((.725, 1.53, .008), (.27, .36, .012), 'framewood', .003)
    g.cyl((.2, 2.79, .022), .125, .04, 'black', 'z', 32, .006); g.box((1.70, 1.07, .006), (.20, .27, .008), 'framewood', .003)

PICS = {  # name: (centre, w, h, rotation) pictures painted at runtime
 'p_orders': ((.725, 1.53, .0155), .235, .325, None), 'p_clock': ((.2, 2.79, .0435), .222, .222, None), 'p_card': ((1.70, 1.07, .0115), .18, .25, None),
 'p_calendar': ((2.42, 1.62, .004), .20, .30, None), 'p_nameRavi': ((-.861, 1.60, .2675), .15, .034, None), 'p_nameLee': ((-1.461, 1.60, .2675), .15, .034, None),
 'p_dial': ((1.7085, .8292, .335), .114, .114, [('x', -56), ('y', -10)]),
 'p_photo': ((-.79, 1.22, .245), .10, .145, [('y', 180)]), 'p_note': ((-.80, 1.475, .245), .125, .125, [('y', 180), ('z', 0)]), 'p_birthday': ((-.93, .44, .40), .10, .14, [('x', -76), ('y', 12)]),
 'p_bunk1': ((1.055, 1.27, 2.32), .14, .034, [('y', -90)]), 'p_bunk2': ((1.055, .405, 2.32), .14, .034, [('y', -90)]),
 'p_torch': ((1.95, .8045, .5), .066, .014, [('x', -90), ('y', 124)]), 'p_cig': ((-1.5, 1.4555, .40), .052, .085, [('x', -90), ('y', 22)]),
 'p_bag': ((1.72, .846, 2.58), .19, .048, [('x', -90), ('y', 90)]),
 'p_44': ((0, 1.86, -.0145), .22, .11, None),
}
def dummy(put):
    """What Lee left under the blanket: a stuffed kit bag, mouth towards the foot of the bed, and a rolled towel for the head."""
    g = Obj('kitbag', atlas='B'); K = 40; rng = np.random.default_rng(8); fold = [(rng.integers(2, 9), rng.uniform(4, 30), rng.uniform(0, 6), rng.uniform(.0012, .0045)) for _ in range(9)]
    def roll(x0, x1, r, zc, prof, wr, mat, n=34, flat=.5):
        V, F = [], []
        for i in range(n):
            t = i / (n - 1); q = r * prof(t)
            for k in range(K):
                a = 2 * math.pi * k / K; d = sum(h * math.sin(m * a + w * t + ph) for m, w, ph, h in fold) * wr * min(1, q / r * 1.4); pl = pleat(t) * math.cos(11 * a) if wr > .5 else 0
                y = (q + d + pl) * math.sin(a); z = (q + d + pl) * math.cos(a); y = max(y, -r * .80 + .012 * math.sin(9 * t)) ; V.append((x0 + (x1 - x0) * t + .01 * math.sin(a * 2 + 1) * wr, r * .82 + y, zc + z * (1.05 if y < 0 else 1)))
        for i in range(n - 1):
            for k in range(K): a, b = i * K + k, i * K + (k + 1) % K; F.append([a, b, b + K, a + K])
        F += [list(range(K))[::-1], [(n - 1) * K + k for k in range(K)]]; g.add(put(np.array(V)), F, mat, True)
    pleat = lambda t: .016 * math.exp(-((t - .05) / .07) ** 2)
    bag = lambda t: (.36 + .5 * abs(t - .035) / .035 * .3) if t < .05 else min(1, .38 + 1.0 * ((t - .05) / .16) ** .55) if t < .2 else 1 if t < .93 else math.sqrt(max(.0, 1 - ((t - .93) / .075) ** 2)) * .75 + .25
    roll(.16, .98, .150, .03, bag, 1, 'canvasgreen')
    ring = np.array([(.195 + .004 * math.sin(3 * a), .123 + .066 * math.sin(a), .03 + .066 * math.cos(a)) for a in np.linspace(0, 2 * math.pi, 26)]); g.tube(put(ring), .0055, 'white', 8)
    tail = np.array([(.19, .19, .03), (.17, .21, .05), (.13, .17, .09), (.12, .08, .13), (.10, .02, .17), (.06, .008, .24), (.02, .008, .27)]); g.tube(put(tail), .005, 'white', 8)
    strap = np.array([(.26 + .66 * t, .13 + .155 * math.sin(.95 + .1 * math.sin(3 * t)) + .012 * math.sin(math.pi * t), .03 + .158 * math.cos(.95) + .02 * math.sin(math.pi * t)) for t in np.linspace(0, 1, 16)]); g.tube(put(strap), .017, 'canvasgreen', 8, flat=.22)
    tow = lambda t: 1 - .10 * (2 * t - 1) ** 8; roll(1.02, 1.40, .095, -.02, tow, .45, 'towel', 16); roll(1.05, 1.37, .085, .15, tow, .45, 'towel', 16)
def pics():
    for n, (c, w, h, r) in PICS.items(): Obj(n, c, 'N').quad(c, w, h, 'pic', r)

def figures():
    """Built at the origin, facing +z; the game places them. They are lit live, not baked."""
    for k in ('it', 'ravi'):
        p = person(k); o = Obj('fig_' + k, (0, 0, 0), 'P'); o.add(p['cloth'][0], p['cloth'][1], 'uniform', True); o.add(p['skin'][0], p['skin'][1], 'skin', True, tint=p['skin'][2])
        for sd, q in (('L', 1), ('R', -1)):
            a = (p['M'][f'foot.{sd}'] @ np.r_[H.end(f'foot.{sd}', 'head'), 1])[:3]
            if k == 'ravi' and sd == 'R': continue   # the bad ankle: boot off, foot bandaged
            boot(o, (a[0], max(0, a[1] - .066), a[2] + .03), 7 * q, 'boot' if k == 'it' else 'mudboot', None, q)
        if k == 'ravi': a = (p['M']['foot.R'] @ np.r_[H.end('foot.R', 'head'), 1])[:3]; o.lathe(a + [0, -.02, .03], [(.0, -.05), (.05, -.04), (.058, 0), (.05, .06), (.045, .12)], 'towel', 16, None, True, (1, 1.7))
def build_all():
    shell(); openings(); door(); desk(); lockers(); beds(); fittings(); pics(); figures()
    return OBJ
