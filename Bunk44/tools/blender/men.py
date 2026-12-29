"""The men in the other six beds, sitting up with their eyes shut. Coloured by vertex, with the shade between arm and body baked in, so they need no textures.
`python men.py out_dir` writes men.bin.gz (sitting up in bed, stooping in a lower bunk, and two standing by their beds, all facing +z) and men.png to look at."""
import sys, os, math, json, gzip; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from kit import b2
import hut, people
from people import H, person, X, Y, Z
IN_BED = {'upperleg01.L': [(X, -84), (Y, 5)], 'upperleg01.R': [(X, -84), (Y, -6)], 'lowerleg01.L': [(X, 4)], 'lowerleg01.R': [(X, 5)], 'foot.L': [(X, -8)], 'foot.R': [(X, -6)]}
HANDS = dict(L=((.17, .14, .30), 'h', (.28, .20, .05)), R=((-.17, .14, .29), 'h', (-.28, .20, .04)))
UP = {**people.STAND['it']}; UP.pop('neck02'); UP.pop('head')
POSES = {   # too straight for anybody asleep. The one in a lower bunk has to stoop
 'sit': ({**IN_BED, **hut.bend(1, 1, 1, 1, 0, (Y, 12))}, HANDS), 'low': ({**IN_BED, **hut.bend(24, 20, 14, -26, -16, (Y, 12))}, HANDS),
 'sta': ({**UP, 'neck02': [(X, 3)], 'head': [(X, 3)]}, None), 'stb': ({**UP, 'neck02': [(X, 4), (Z, 9)], 'head': [(X, 5), (Z, 12)]}, None)}
def build(n):
    rot, arms = POSES[n]; rot = hut.solve(rot, arms) if arms else rot; p = person('lee', rot, who='lee', hurt=False); V, M, at, mouth, hip = hut.joints(rot); dy = -V[H.verts('body'), 1].min(); low = .10
    base = np.array([hip[0], hip[1] - low + dy if arms else 0, hip[2]]); sv, sf, st = p['skin']; cv, cf = p['cloth']; r = np.random.default_rng(3)
    # sleeping men wear a singlet and shorts: which part of the cloth is which is read off the same body standing at rest
    cv = np.asarray(cv); q = np.asarray(person('lee', {}, who='lee', hurt=False)['cloth'][0]); assert len(q) == len(cv); w = np.abs(q[:, 0]); y = q[:, 1]; tone = np.median(np.array(st)[:, :3], 0)
    cv, cf, ids = hut.sub(cv, cf, [i for i in range(len(cv)) if y[i] > .60 and w[i] < .215 - .05 * (y[i] > 1.30)]); y = y[ids]; ct = np.where((y > .98)[:, None], [.30, .305, .28], [.035, .045, .032]) * (1 + .10 * (r.random((len(cv), 1)) - .5))
    limb = [i for i in H.verts('body') if H.V[i, 1] < .72 or abs(H.V[i, 0]) > .150 and H.V[i, 1] > .75 or H.V[i, 1] > 1.22 and abs(H.V[i, 0]) > .07 or H.V[i, 1] > 1.36]; sv, sf, si = hut.sub(V, H.F, limb); sv = np.asarray(sv) + [0, dy, 0]; full = np.array(people.tint(si, who='lee'))[:, :3]
    P = np.r_[sv - base, cv - base]; F = [list(f) for f in sf] + [[i + len(sv) for i in f] for f in cf]; C = np.r_[full, ct]
    me = bpy.data.meshes.new(n); me.from_pydata([b2(q) for q in P], [], F); a = me.color_attributes.new('c', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.c_[C, np.ones(len(C))].astype('f4').ravel()); o = bpy.data.objects.new(n, me); bpy.context.scene.collection.objects.link(o)
    md = o.modifiers.new('d', 'DECIMATE'); md.ratio = .42; me = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); me.calc_loop_triangles()
    v = np.array([(q.co.x, q.co.z, -q.co.y) for q in me.vertices]); tri = np.array([t.vertices[:] for t in me.loop_triangles]); c = np.empty(len(v) * 4, 'f4'); me.color_attributes['c'].data.foreach_get('color', c); c = c.reshape(-1, 4)[:, :3]
    N = np.zeros_like(v); fn = np.cross(v[tri[:, 1]] - v[tri[:, 0]], v[tri[:, 2]] - v[tri[:, 0]])
    for k in range(3): np.add.at(N, tri[:, k], fn)
    N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-12
    bvh = BVHTree.FromPolygons(v.tolist(), tri.tolist()); d = r.normal(size=(40, 3)); d /= np.linalg.norm(d, axis=1, keepdims=True); ao = np.zeros(len(v))
    for i in range(len(v)):
        hit = 0; w = 0
        for q in d:
            k = q @ N[i]; q = q if k > 0 else -q; k = abs(k); w += k; hit += k * (bvh.ray_cast(Vector(v[i] + N[i] * .006), Vector(q), .35)[0] is not None)
        ao[i] = 1 - hit / w
    return v, N, np.clip(c * (.25 + .75 * ao[:, None] ** 1.3), 0, 1), tri, o
if __name__ == '__main__':
    dst = sys.argv[1]; os.makedirs(dst, exist_ok=True); bpy.ops.wm.read_factory_settings(use_empty=True); head = []; blob = b''; put = []
    def push(a):
        global blob; o = len(blob); blob += a.tobytes(); blob += b'\0' * (-len(blob) % 4); return o
    for n in POSES:
        v, N, c, tri, o = build(n); mn, ex = v.min(0), np.ptp(v, 0); assert len(v) < 65536; q = np.c_[np.round((v - mn) / ex * 65535), np.zeros(len(v))].astype('u2')
        head.append(dict(name='man_' + n, atlas='M', pivot=[0, 0, 0], nv=len(v), ni=tri.size, big=0, min=mn.round(5).tolist(), ext=ex.round(5).tolist(), pos=push(q), nor=push(np.c_[np.round(N * 127), np.zeros(len(v))].astype('i1')), uv=push(np.zeros((len(v), 2), 'u2')), prop=push(np.c_[np.round(c * 255), np.full(len(v), 255)].astype('u1')), idx=push(tri.astype('u2')))); print(n, len(v), tri.size // 3, mn.round(2), (mn + ex).round(2), flush=True); put.append((v, tri, c))
    j = json.dumps(dict(meshes=head)).encode(); j += b' ' * (-(len(j) + 4) % 4); open(f'{dst}/men.bin.gz', 'wb').write(gzip.compress(len(j).to_bytes(4, 'little') + j + blob, 9)); print(os.path.getsize(f'{dst}/men.bin.gz') // 1024, 'KB')
    sc = bpy.context.scene
    for o in list(sc.collection.objects): bpy.data.objects.remove(o)
    m = bpy.data.materials.new('m'); m.use_nodes = True; T = m.node_tree; a = T.nodes.new('ShaderNodeVertexColor'); a.layer_name = 'c'; T.links.new(a.outputs[0], next(x for x in T.nodes if x.type == 'BSDF_PRINCIPLED').inputs['Base Color'])
    for i, (v, tri, c) in enumerate(put):
        me = bpy.data.meshes.new('x'); me.from_pydata([b2(p + [i * .8 - 1.2, 0, 0]) for p in v], [], tri.tolist()); me.shade_smooth(); me.materials.append(m); ca = me.color_attributes.new('c', 'FLOAT_COLOR', 'POINT'); ca.data.foreach_set('color', np.c_[c, np.ones(len(c))].astype('f4').ravel()); sc.collection.objects.link(bpy.data.objects.new('x', me))
    l = bpy.data.lights.new('l', 'AREA'); l.energy = 60; l.size = .5; lo = bpy.data.objects.new('l', l); lo.location = b2((.3, 2.2, 1.6)); lo.rotation_euler = (.6, 0, 0); sc.collection.objects.link(lo); w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[1].default_value = .15
    c = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', c); co.location = b2((0, .85, 4.2)); co.rotation_euler = (math.pi / 2 - .05, 0, 0); sc.collection.objects.link(co); sc.camera = co; sc.render.engine = 'CYCLES'; sc.cycles.samples = 16; sc.cycles.use_denoising = True; sc.render.resolution_x, sc.render.resolution_y = 900, 620; sc.render.filepath = f'{dst}/men.png'; bpy.ops.render.render(write_still=True)
