"""Assembles the bunk in Blender. `python scene.py look out_dir` renders stills; `python scene.py bake out_dir` writes the game assets."""
import sys, os, math, time; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, numpy as np
from kit import OBJ, b2, rotm
import mats, room
D = room.D
def start():
    bpy.ops.wm.read_factory_settings(use_empty=True); O = room.build_all(); mm = {}
    for o in O.values():
        for m in o.mats:
            if m not in mm: mm[m] = mats.make(m)
    out = {}
    for n, o in O.items(): out[n] = o.build(mm)
    for n, ratio in (('sleepers', .50), ('ravicover', .55), ('ravishape', .60), ('ravioff', .5), ('lockers', .8), ('fig_it', .55), ('fig_ravi', .55)):
        ob = out[n]; md = ob.modifiers.new('d', 'DECIMATE'); md.ratio = ratio; bpy.context.view_layer.objects.active = ob; bpy.ops.object.modifier_apply(modifier='d')
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.render.threads_mode = 'AUTO'
    sc.view_settings.view_transform = 'AgX' if 'AgX' in [i.identifier for i in sc.view_settings.bl_rna.properties['view_transform'].enum_items] else 'Filmic'
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
    return sc, out, mm
def light(kind, at, look, power, size=.1, size2=None, col=(1, 1, 1), group='', **k):
    l = bpy.data.lights.new(group, kind); l.energy = power; l.color = col
    if kind == 'AREA': l.shape = 'RECTANGLE'; l.size = size; l.size_y = size2 or size
    elif kind == 'SUN': l.angle = size
    else: l.shadow_soft_size = size
    for a, b in k.items(): setattr(l, a, b)
    o = bpy.data.objects.new(group, l); bpy.context.scene.collection.objects.link(o); from mathutils import Vector
    o.location = b2(at); d = Vector(b2(look)) - Vector(b2(at)); o.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler(); o['group'] = group; return o
def lights():
    L = {}
    add = lambda g, *a, **k: L.setdefault(g, []).append(light(*a, group=g, **k))
    add('lamp', 'POINT', (1.162, 1.075, .292), (0, 0, 0), 9, .022, col=(1, .62, .30))
    for x in (-2.0, .62): add('corridor', 'AREA', (x, 2.74, -1.72), (x, 0, -1.72), 30, 1.2, .05, col=(.80, 1, .78))
    add('moon', 'SUN', (1.9, 5.2, 12), (0, 0, 5.9), 1.5, .012, col=(.50, .68, 1))
    for x in (-1.3, 1.3): add('moon', 'AREA', (x, 1.65, D + .35), (x, 1.2, 0), 7, 1.8, 1.3, col=(.45, .62, 1))
    for x in (-1.45, 1.45): add('tube', 'AREA', (x, room.HT - .125, 3.7), (x, 0, 3.7), 42, .05, 1.2, col=(.86, 1, .9))
    return L
POSES = {'fig_it': ((.1, 0, -.95), 0), 'fig_ravi': ((3.5, 0, -1), 0)}
def hide(out, names, v=True):
    for n in names: out[n].hide_render = v
STATE = {'closed': ['ravishape', 'ravioff', 'fig_it', 'fig_ravi']}
if __name__ == '__main__':
    mode, dst = sys.argv[1], sys.argv[2]; os.makedirs(dst, exist_ok=True); t = time.time(); sc, out, mm = start(); L = lights(); hide(out, STATE['closed']); print('built', round(time.time() - t, 1))
    if mode == 'look':
        for m in ('tubeglow', 'bulbglow'):
            T = mm[m].node_tree; e = T.nodes.new('ShaderNodeEmission'); e.inputs[1].default_value = 6; e.inputs[0].default_value = (1, .9, .7, 1); T.links.new(e.outputs[0], next(n for n in T.nodes if n.type == 'OUTPUT_MATERIAL').inputs[0])
        T = mm['glass'].node_tree; e = T.nodes.new('ShaderNodeBsdfTranslucent'); e.inputs[0].default_value = (.8, .85, .8, 1); T.links.new(e.outputs[0], next(n for n in T.nodes if n.type == 'OUTPUT_MATERIAL').inputs[0])
        for g in L['tube']: g.hide_render = not os.environ.get('B44_TUBE')
        sc.render.resolution_x, sc.render.resolution_y = 292, 632; sc.cycles.samples = 24; sc.cycles.max_bounces = 4; sc.cycles.use_denoising = True; sc.view_settings.exposure = 3.4
        cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.sensor_fit = 'VERTICAL'; cam.data.angle = math.radians(72); cam.data.clip_start = .02
        from mathutils import Vector
        V = {'bolt': ((-.12, 1.42, .62), (-.40, 1.12, 0)), 'sleep': ((0, 1.56, 3.75), (-2.0, 1.1, 5.5)), 'sleep2': ((.3, 1.5, 3.6), (-2.2, 1.0, 2.5)), 'desk': ((1.42, 1.30, .98), (1.42, 1.02, .1)), 'door': ((0, 1.5, 1.35), (0, 1.12, 0)), 'back': ((1.3, 1.25, 1.0), (.3, 1.05, 5)), 'ravi': ((.45, 1.45, 2.5), (2.2, .6, 2.55)), 'bag': ((.70, 1.32, 2.6), (2.0, .55, 2.56)), 'locker': ((-1.2, 1.5, 1.5), (-1.25, 1.15, .2)), 'windows': ((0, 1.5, 4.2), (0.9, 1.3, 7.4)), 'wide': ((-.6, 1.6, 6.6), (.5, 1.1, 0))}
        if os.environ.get('B44_BARE'): out['ravicover'].hide_render = True; out['ravioff'].hide_render = False
        for n in (sys.argv[3].split(',') if len(sys.argv) > 3 else V):
            a, b = V[n]; cam.location = b2(a); cam.rotation_euler = (Vector(b2(b)) - Vector(b2(a))).to_track_quat('-Z', 'Y').to_euler(); sc.render.filepath = f'{dst}/{n}.png'; bpy.ops.render.render(write_still=True); print(n, round(time.time() - t, 1), flush=True)
    if mode == 'bake':
        import bake; bake.run(sc, out, mm, L, dst)
