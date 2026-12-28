"""The snapshot in Ravi's locker: first book out, two recruits at the jetty, seen from behind. `python photo.py out_dir`
Writes photo.jpg, and photo_alone.jpg with one of them gone from it."""
import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, numpy as np, room, mats
from kit import OBJ, Obj, b2
from people import person, H, X, Y, Z
from scene import light
from PIL import Image, ImageFilter
dst = sys.argv[1]; W, HT = 324, 400
bpy.ops.wm.read_factory_settings(use_empty=True)
LEE = {'upperarm01.R': [(Z, -28), (Y, -14)], 'lowerarm01.R': [(Z, -14), (Y, -22)], 'upperarm01.L': [(Z, -44)], 'lowerarm01.L': [(X, -12)], 'neck02': [(Z, 5)], 'spine03': [(Z, 2)], 'upperleg01.L': [(Z, -4)], 'upperleg01.R': [(Z, 3)]}
RAVI = {'upperarm01.L': [(Z, 32), (Y, 14)], 'lowerarm01.L': [(Z, 10), (Y, 34)], 'upperarm01.R': [(Z, 38)], 'lowerarm01.R': [(X, -58), (Y, 20)], 'neck02': [(Z, -9), (Y, 24)], 'spine03': [(Z, -3)], 'upperleg01.L': [(Z, -3)], 'upperleg01.R': [(Z, 9)]}
for n, rot, x in (('lee', LEE, .27), ('ravi', RAVI, -.29)):
    p = person('it', rot, n); o = Obj(n, (0, 0, 0), 'P'); at = np.array([x, 0, 0]); o.add(p['cloth'][0] + at, p['cloth'][1], 'uniform', True); o.add(p['skin'][0] + at, p['skin'][1], 'skin', True, tint=p['skin'][2])
    for sd, q in (('L', 1), ('R', -1)): a = (p['M'][f'foot.{sd}'] @ np.r_[H.end(f'foot.{sd}', 'head'), 1])[:3]; room.boot(o, (a[0] + x, max(0, a[1] - .066), a[2] + .03), 7 * q, 'boot', None, q)
g = Obj('jetty', (0, 0, 0), 'P'); g.box((0, -.06, 0), (9, .12, 3.4), 'cement', .01)
for y in (.55, 1.02): g.cyl((0, y, 1.45), .024, 9, 'greymetal', 'x', 10)
for x in (-2.6, -.98, .72, 2.4): g.cyl((x, .5, 1.45), .028, 1.04, 'greymetal', 'y', 10)
mm = {m: mats.make(m) for o in OBJ.values() for m in o.mats}; out = {n: o.build(mm) for n, o in OBJ.items()}
def flat(name, col, rough=1., emit=0.):
    m = bpy.data.materials.new(name); m.use_nodes = True; B = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); B.inputs['Base Color'].default_value = (*col, 1); B.inputs['Roughness'].default_value = rough
    if emit: B.inputs['Emission Color'].default_value = (*col, 1); B.inputs['Emission Strength'].default_value = emit
    return m, B
def mesh(name, V, F, mat): me = bpy.data.meshes.new(name); me.from_pydata([b2(v) for v in V], [], F); me.materials.append(mat); o = bpy.data.objects.new(name, me); sc.collection.objects.link(o); return o
sc = bpy.context.scene; m, B = flat('sea', (.10, .17, .17), .22); T = m.node_tree; ns = T.nodes.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value = 1.1; ns.inputs['Detail'].default_value = 6; bp = T.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = .5; bp.inputs['Distance'].default_value = .5; tc = T.nodes.new('ShaderNodeTexCoord'); T.links.new(tc.outputs['Object'], ns.inputs['Vector']); T.links.new(ns.outputs[0], bp.inputs['Height']); T.links.new(bp.outputs[0], B.inputs['Normal'])
mesh('sea', [(-400, -2, 1), (400, -2, 1), (400, -2, 900), (-400, -2, 900)], [[0, 1, 2, 3]], m)
rng = np.random.default_rng(6); xs = np.linspace(-260, 260, 260); hs = 9 + 5 * np.sin(xs * .021 + 1) + 2.4 * np.sin(xs * .09) + rng.random(260) * 1.8; V = [(x, -2, 420) for x in xs] + [(x, h - 2, 420) for x, h in zip(xs, hs)]; mesh('far', V, [[i, i + 1, i + 261, i + 260] for i in range(259)], flat('far', (.075, .105, .10), 1)[0])
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']; bg.inputs[0].default_value = (.72, .80, .86, 1); bg.inputs[1].default_value = 1.0
light('SUN', (3.5, 5, -3), (0, 0, 0), 3.6, .02, col=(1, .93, .80))
light('AREA', (.1, 1.6, -3.4), (0, 1.1, 0), 26, .12, .12, col=(1, .98, .95))   # the flash went off too
cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.lens_unit = 'FOV'; cam.data.sensor_fit = 'VERTICAL'; cam.data.angle = math.radians(37)
from mathutils import Vector
a, t = (.10, 1.52, -3.3), (.02, 1.16, 0); cam.location = b2(a); cam.rotation_euler = (Vector(b2(t)) - Vector(b2(a))).to_track_quat('-Z', 'Y').to_euler(); cam.rotation_euler.rotate_axis('Z', math.radians(1.6))
sc.render.engine = 'CYCLES'; sc.cycles.samples = int(os.environ.get('SPP', 48)); sc.cycles.use_denoising = False; sc.render.resolution_x, sc.render.resolution_y = W * 2, HT * 2; sc.view_settings.view_transform = 'Standard'; sc.view_settings.exposure = -.35
def develop(src, to):
    """Cheap lens, cheap film, a year on a locker door."""
    im = Image.open(src).convert('RGB').filter(ImageFilter.GaussianBlur(1.5)).resize((W, HT), Image.LANCZOS); a = np.asarray(im).astype('f4') / 255; y, x = np.mgrid[0:HT, 0:W]; r = np.hypot((x - W / 2) / W, (y - HT / 2) / HT)[..., None]
    a = a ** .92 * .86 + .085; a = a * np.array([1.04, .985, .86]) + np.array([.012, .006, .02]); g = np.random.default_rng(2).normal(0, 1, (HT, W, 1)); g2 = np.asarray(Image.fromarray((g[..., 0] * 40 + 128).clip(0, 255).astype('u1')).filter(ImageFilter.GaussianBlur(.7))).astype('f4')[..., None] / 40 - 3.2
    a = a * (1 - .62 * r ** 2.1) + g2 * .020; Image.fromarray((a.clip(0, 1) * 255).astype('u1')).save(to, quality=84)
def shoot(name): sc.render.filepath = f'/tmp/{name}.png'; bpy.ops.render.render(write_still=True); return f'/tmp/{name}.png'
develop(shoot('photo'), f'{dst}/photo.jpg')
out['ravi'].hide_render = True; gone = np.asarray(Image.open(shoot('gone')).convert('RGB')).astype('f4')
out['ravi'].hide_render = False; out['ravi'].visible_camera = False; shade = np.asarray(Image.open(shoot('shade')).convert('RGB')).astype('f4')   # he is gone from the picture, but not from the ground he stood on
k = np.clip((np.linspace(0, 1, HT * 2) - .76) / .03, 0, 1)[:, None, None]; Image.fromarray((gone * (1 - k) + shade * k).astype('u1')).save('/tmp/alone.png'); develop('/tmp/alone.png', f'{dst}/photo_alone.jpg')
