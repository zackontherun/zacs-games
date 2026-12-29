"""The corridor outside the third door: Bunks 42 and 43, the parapet, the stairs. Modelled, lit and baked on its own (atlas C), so the bunk's bake stays as it is.
`python outside.py look out_dir [views]` renders stills, `python outside.py bake out_dir` writes colC, the light layers and a mesh file that graft.py adds to the bunk's.
Light layers: lightC1.rgb = tubes outside our door, outside 43, outside 42. lightC2.rgb = night sky, light from our open door, ambient occlusion."""
import sys, os, math, time; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, numpy as np
from kit import OBJ, Obj, b2
import mats, room, scene
from scene import light
X0, X1, Y, Z0, Z1 = -15.6, 4.6, 2.85, -.152, -2.08
DOORS = {42: -12.5, 43: -6.4, 44: 0.}
TURN = [('y', 180)]   # pictures on this side face the parapet
PICS = {**{f'p_out{n}': ((d, 1.86, Z0 + (.048 if n != 44 else .0)), .22, .11, TURN) for n, d in DOORS.items()}, **{f'p_str{n}': ((d - .84, 1.47, Z0 - .0215), .36, .46, TURN) for n, d in DOORS.items()}}
mats.M['red'] = ((.36, .025, .018), (.20, .016, .012), 14, (.10, .08, .07), .7, .4, .4, 2); mats.M['void'] = ((.004, .004, .005), (.004, .004, .005), 3, None, 0, 1, 0, 0)
mats.M['dado'] = ((.10, .16, .13), (.07, .115, .095), 2.2, (.30, .31, .28), .9, .55, .7, 0)

def model():
    c = Obj('outside', atlas='C'); far = Obj('outside_ceil', atlas='C')
    xs = sorted({X0, X1, *[round(x, 3) for x in np.arange(-15, 4.6, 1.6)], *[round(d + e, 3) for d in DOORS.values() for e in (-.475, .475, .95, 2.25)]})
    ys = [0, 1.0, 1.28, 2.08, 2.16, 2.28, 2.5, Y]; holes = []
    for d in DOORS.values(): holes += [(-d - .475, -d + .475, 0, 2.08), (-d - .475, -d + .475, 2.16, 2.5), (-d - 2.25, -d - .95, 1.28, 2.28)]
    face = lambda u, y, d: (-u, y, Z0 + d); us = sorted(-x for x in xs)
    c.wall(us, [y for y in ys if y >= 1.0], [(a, b, max(e, 1.0), f) for a, b, e, f in holes], 'wallout', face); c.wall(us, [0, 1.0], [(a, b, 0, 1.0) for a, b, e, f in holes if e == 0], 'dado', face)
    c.wall(list(np.linspace(X0, X1, 14)), [0, 1.0, abs(Z1 - Z0)], [], 'cement', lambda x, z, d: (x, -.003, Z0 - z))
    far.wall(list(np.linspace(X0, X1, 14)), [0, 1.93], [], 'ceil', lambda x, z, d: (x, Y, Z1 + z))
    for i in range(4): far.box((-14.2 + i * 5.2, Y - .10, (Z0 + Z1) / 2), (.20, .20, 1.93), 'ceil', .006)
    # parapet, its coping, and the pillars that hold up the roof
    c.box(((X0 + X1) / 2, .52, Z1 - .06), (X1 - X0, 1.04, .12), 'dado', .008); c.box(((X0 + X1) / 2, 1.07, Z1 - .06), (X1 - X0, .06, .2), 'cement', .012)
    for i in range(7): c.box((-15.9 + i * 3.14, 1.43, Z1 - .06), (.24, 2.86, .24), 'wallout', .012)
    # a drain along the foot of the parapet, and a pipe for the roof water
    c.box(((X0 + X1) / 2, .002, Z1 + .10), (X1 - X0, .010, .12), 'void', 0); c.cyl((-3.06, 1.43, Z1 + .10), .038, 2.86, 'greypaint', 'y', 12)
    for y in (.5, 1.9): c.cyl((-3.06, y, Z1 + .10), .046, .03, 'greymetal', 'y', 12)
    # ends: a wall by our door, and the stairs going down into the dark
    c.wall([Z1, Z0], [0, 1.0, Y], [], 'wallout', lambda z, y, d: (X1, y, Z1 + Z0 - z))
    c.wall([Z1, Z1 + .45, Z0 - .35, Z0], [0, 2.2, Y], [(Z1 + .45, Z0 - .35, 0, 2.2)], 'wallout', lambda z, y, d: (X0 - d, y, z), .25)
    c.box((X0 - .9, 1.1, (Z0 + Z1) / 2), (.02, 2.6, 1.9), 'void', 0); c.box((X0 - .55, 2.23, (Z0 + Z1) / 2), (.7, .02, 1.9), 'void', 0)
    for i in range(4): c.box((X0 - .16 - i * .24, -.09 - i * .17, (Z0 + Z1) / 2 + .02), (.26, .16, 1.12), 'cement', .006)
    c.tube([(X0 + .02, .95, Z1 + .36), (X0 - .3, .90, Z1 + .36), (X0 - .95, .40, Z1 + .36)], .02, 'greypaint', 8)
    # doors that are not ours, and dark louvres
    for n, d in DOORS.items():
        for sx in (-1, 1): c.box((d + sx * .505, 1.27, Z0 - .004), (.07, 2.54, .03), 'framewood', .005)
        c.box((d, 2.12, Z0 - .006), (.945, .08, .024), 'framewood', .005); c.box((d, 2.505, Z0 - .006), (.945, .07, .024), 'framewood', .005)
        c.box((d + 1.6, 1.262, Z0 - .035), (1.42, .035, .09), 'cement', .006)
        if n == 44: continue
        z = Z0 + .06; c.box((d, 1.06, z + .02), (1.10, 2.20, .04), 'doorpaint', .003); c.box((d, .14, z - .002), (.9, .16, .004), 'greymetal', .001)
        for y, h in ((.56, .66), (1.50, .82)):
            for x in (-.215, .215):
                for s in (-1, 1): c.box((d + x + s * .165, y, z - .004), (.022, h, .012), 'doorpaint', .004); c.box((d + x, y + s * h / 2, z - .004), (.352, .022, .012), 'doorpaint', .004)
        c.cyl((d - .40, .985, z - .006), .03, .014, 'brass', 'z', 18, .002); c.tube([(d - .40, .985, z - .01), (d - .40, .985, z - .045), (d - .385, .986, z - .05), (d - .31, .986, z - .048), (d - .285, .982, z - .044)], [.011, .011, .0105, .009, .0075], 'brasswarm', 10)
        c.box((d, 2.33, Z0 + .05), (1.10, .40, .01), 'pane', 0); c.box((d + 1.6, 1.78, Z0 + .10), (1.5, 1.2, .01), 'void', 0)
        for x in (.97, 1.6, 2.23): c.box((d + x, 1.78, Z0 + .03), (.04, 1.0, .05), 'greymetal', .004)
        for i in range(9):
            for a, b in ((.99, 1.58), (1.62, 2.21)): c.box((d + (a + b) / 2, 1.36 + i * .105, Z0 + .045), (b - a, .118, .005), 'pane', 0, [('x', 24)])
    # strength boards: a wooden frame beside every door (the chalk is drawn by the game)
    for d in DOORS.values():
        c.box((d - .84, 1.47, Z0 - .010), (.40, .50, .02), 'framewood', .004); c.box((d - .84, 1.225, Z0 - .03), (.36, .016, .035), 'framewood', .003); c.cyl((d - .78, 1.24, Z0 - .034), .005, .05, 'white', 'x', 8)
    # fire point between our door and the next
    c.box((-3.55, 1.30, Z0 - .008), (.62, .46, .016), 'red', .003)
    for x in (-3.70, -3.40):
        c.lathe((x, .93, Z0 - .14), [(.075, 0), (.105, .24), (.112, .245), (.104, .245), (.075, .02), (0, .015)], 'red', 20); c.tube([(x - .105, 1.17, Z0 - .14), (x - .07, 1.27, Z0 - .12), (x, 1.31, Z0 - .10), (x + .07, 1.27, Z0 - .12), (x + .105, 1.17, Z0 - .14)], .0035, 'steel', 6)
        c.tube([(x, 1.33, Z0 - .01), (x, 1.335, Z0 - .10), (x, 1.31, Z0 - .115), (x, 1.30, Z0 - .10)], .005, 'steel', 6)
    c.lathe((-3.08, .52, Z0 - .10), [(.0, 0), (.07, .004), (.075, .02), (.075, .40), (.055, .455), (.022, .475), (.022, .51), (0, .512)], 'red', 20); c.tube([(-3.08, 1.03, Z0 - .10), (-3.02, 1.05, Z0 - .13), (-2.97, 1.00, Z0 - .15), (-2.96, .75, Z0 - .15)], .009, 'black', 8)
    # broom and dustpan, area cleaning at 0600
    c.tube([(-5.36, .10, Z0 - .30), (-5.33, 1.42, Z0 - .035)], .011, 'deskwood', 8); c.box((-5.362, .06, Z0 - .31), (.30, .12, .05), 'noodle', .01, None, 1, taper=(.8, .5))
    # a groundsheet left to dry on the pipe that runs under the ceiling. From our door it could be anybody
    c.tube([(-9.75, 2.50, -1.86), (-8.0, 2.50, -1.86)], .014, 'greypaint', 8)
    for x in (-9.7, -8.05): c.tube([(x, 2.50, -1.86), (x, Y, -1.86)], .008, 'greypaint', 6)
    cape(c, (-8.9, 2.44, -1.86))
    # boots outside the doors, toes to the wall
    b = Obj('outside_boots', atlas='C'); r = np.random.default_rng(4)
    for d, k in ((-6.4, 4), (-12.5, 3)):
        for i in range(k):
            for s in (-1, 1): room.boot(b, (d + 1.02 + i * .32 + s * .062, 0, Z0 - .24 + r.uniform(-.02, .02)), r.uniform(-7, 7) + 3 * s, 'boot', None, s, i < 1)
    s = Obj('strayboot', (-5.55, 0, -1.02), 'C'); room.boot(s, (0, .050, 0), 0, 'mudboot', None, -1); from kit import rotm
    s.V = [list(rotm([('z', 84), ('y', 118)]) @ np.array(v) + s.pivot) for v in s.V]
    for n, zs in (('tubeN', (-2.0, .62)), ('tubeM', (-6.9,)), ('tubeF', (-12.0,))):
        g = Obj(n, atlas='N')
        for x in zs: c.box((x, 2.80, -1.72), (1.25, .06, .12), 'enamel', .01); g.cyl((x, 2.755, -1.72), .018, 1.18, 'tubeglow', 'x', 10)
def cape(o, at):
    """Folded over the pipe by its middle, hood hanging, hem uneven."""
    rng = np.random.default_rng(3); ph = rng.random(6) * 6; ny, na = 26, 40; V, F = [], []
    for j in range(ny):
        t = j / (ny - 1); w = .055 + .25 * min(1, (t * 3.2)) ** .8 + .05 * t; dp = .035 + .10 * min(1, t * 2.4)
        if t < .16: w = .07 + .035 * math.sin(t / .16 * math.pi); dp = .075
        for i in range(na):
            a = 2 * math.pi * i / na; f = 1 + (.10 * math.sin(a * 7 + ph[0] + t * 2) + .06 * math.sin(a * 11 + ph[1])) * min(1, t * 2.2)
            V.append((w * math.cos(a) * f, -1.42 * t - .03 * math.sin(a * 3 + ph[2]) * t, dp * math.sin(a) * f + .02 * math.sin(t * 5 + ph[3])))
    for j in range(ny - 1):
        for i in range(na): k = (i + 1) % na; F.append([j * na + i, j * na + k, (j + 1) * na + k, (j + 1) * na + i])
    F.append(list(range(na))[::-1]); o.add(V, F, 'olive', True, None, at)
def lights():
    L = {}; add = lambda g, *a, **k: L.setdefault(g, []).append(light(*a, group=g, **k)); col = (.80, 1, .78)
    for x in (-2.0, .62): add('near', 'AREA', (x, 2.735, -1.72), (x, 0, -1.72), 30, 1.2, .05, col=col)
    add('mid', 'AREA', (-6.9, 2.735, -1.72), (-6.9, 0, -1.72), 34, 1.2, .05, col=col); add('far', 'AREA', (-12.0, 2.735, -1.72), (-12.0, 0, -1.72), 34, 1.2, .05, col=col)
    for i in range(6): add('sky', 'AREA', (-14 + i * 3.3, 2.1, -2.7), (-14 + i * 3.3, .9, 0), 7, 3.2, 1.6, col=(.45, .62, 1))
    add('room', 'AREA', (0, 1.15, .05), (.1, .9, -2), 9, .85, 1.7, col=(1, .72, .45)); add('room', 'AREA', (1.6, 1.78, -.13), (1.6, 1.4, -2), 1.2, 1.2, .9, col=(1, .72, .45))
    return L
if __name__ == '__main__':
    mode, dst = sys.argv[1], sys.argv[2]; os.makedirs(dst, exist_ok=True); T0 = time.time(); log = lambda *a: print('[%4.0f]' % (time.time() - T0), *a, flush=True)
    build = room.build_all; room.build_all = lambda: (build(), OBJ.pop('corridor'), model(), OBJ)[-1]
    sc, out, mm = scene.start(); L = lights(); gone = ['ravishape', 'ravioff', 'fig_it', 'fig_ravi', 'door', 'bolt', 'handle', 'tubeN', 'tubeM', 'tubeF']; scene.hide(out, gone)
    ob = out['outside_boots']; md = ob.modifiers.new('d', 'DECIMATE'); md.ratio = .34; bpy.context.view_layer.objects.active = ob; bpy.ops.object.modifier_apply(modifier='d'); log('built', {n: len(out[n].data.polygons) for n in ('outside', 'outside_ceil', 'outside_boots', 'strayboot')})
    if mode == 'look':
        from mathutils import Vector
        sc.render.resolution_x, sc.render.resolution_y = 292, 632; sc.cycles.samples = 24; sc.cycles.max_bounces = 4; sc.cycles.use_denoising = True; sc.view_settings.exposure = 3.2
        cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.sensor_fit = 'VERTICAL'; cam.data.angle = math.radians(68); cam.data.clip_start = .02
        VIEW = {'hall': ((-.35, 1.54, -1.12), (-6.4, 1.25, -1.0)), 'd43': ((-5.75, 1.52, -1.25), (-6.55, 1.30, -.15)), 'd42': ((-11.85, 1.52, -1.25), (-12.65, 1.3, -.15)), 'stairs': ((-12.4, 1.54, -1.15), (-15.6, .9, -1.1)), 'back': ((-6.6, 1.54, -1.15), (0, 1.2, -.9)), 'ours': ((-.55, 1.5, -1.45), (-.2, 1.25, -.1))}
        for n in (sys.argv[3].split(',') if len(sys.argv) > 3 else VIEW): a, b = VIEW[n]; cam.location = b2(a); cam.rotation_euler = (Vector(b2(b)) - Vector(b2(a))).to_track_quat('-Z', 'Y').to_euler(); sc.render.filepath = f'{dst}/{n}.png'; bpy.ops.render.render(write_still=True); log(n)
    if mode == 'bake':
        import bake; bake.outside(sc, out, L, dst, log, PICS)
