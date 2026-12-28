"""Right hand and forearm in several poses that share one topology; the game blends between them.
Local frame: wrist at the origin, fingers towards -z, back of the hand up, thumb towards -x."""
import sys, os, json, gzip; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, numpy as np
from human import Human, sub
H = Human(os.environ.get('MH_DATA', '/home/user/work/dl/mh/mpfb2-master/src/mpfb/data')); dst = sys.argv[1]
j = lambda b, e='head': H.end(b + '.R', e); nz = lambda v: v / np.linalg.norm(v)
W, Mi, I, L = j('wrist'), j('finger3-1'), j('finger2-1'), j('finger5-1')
f = nz(Mi - W); s = I - L; s = nz(s - f * (s @ f)); u = np.cross(s, f)
dev = j('finger3-3', 'tail') - Mi; dev = dev - f * (dev @ f)
if dev @ u > 0: u = -u
R = np.stack([-s, u, -f]); print('det', np.linalg.det(R))   # rows: local x, y, z
flex = np.cross(f, -u)
def fingers(c, thumb, spread=0, wrist=0, yaw=0):
    r = {'wrist.R': [(flex, wrist)]}
    for k, n in enumerate('2345'):
        d = nz(j(f'finger{n}-1', 'tail') - j(f'finger{n}-1')); ax = nz(np.cross(d, -u)); a = c[k] if hasattr(c[0], '__len__') else c
        r[f'finger{n}-1.R'] = [(u, spread * (k - 1.3) * -1), (ax, a[0])]; r[f'finger{n}-2.R'] = [(ax, a[1])]; r[f'finger{n}-3.R'] = [(ax, a[2])]
    d = nz(j('finger1-2', 'tail') - j('finger1-1')); across = nz(np.cross(d, nz(-s * .75 - u * .8)))
    r['finger1-1.R'] = [(f, thumb[0]), (across, thumb[1])]; r['finger1-2.R'] = [(across, thumb[2])]; r['finger1-3.R'] = [(across, thumb[3])]; return r
P = {
 'relax': fingers((16, 24, 12), (10, 6, 10, 8), 2, 6), 'grip': fingers([(52, 62, 30), (56, 66, 32), (58, 68, 34), (58, 66, 34)], (54, 34, 30, 22), 0, -6),
 'pinch': fingers([(46, 44, 18), (58, 56, 26), (66, 68, 34), (70, 72, 36)], (52, 36, 26, 24), 0, 4), 'fist': fingers([(80, 92, 48), (84, 94, 50), (86, 94, 50), (86, 92, 48)], (58, 40, 40, 44), 0, 4),
 'palm': fingers((-4, 5, 3), (-6, -8, 2, 2), 6, -58), 'point': fingers([(12, 16, 8), (66, 80, 40), (72, 84, 42), (74, 82, 40)], (54, 36, 34, 32), 0, 8),
}
B = [H.idx[b] for b in H.bones if b.endswith('.R') and any(k in b for k in ('lowerarm', 'wrist', 'metacarpal', 'finger'))]; arm = [i for i in H.verts('body') if H.W[i, B].sum() > .3]
tips = {n: (j(f'finger{n}-3', 'tail'), nz(j(f'finger{n}-3', 'tail') - j(f'finger{n}-3'))) for n in '12345'}
TIP = {}; out = {}; bpy.ops.wm.read_factory_settings(use_empty=True)
for name, rot in [('rest', {})] + list(P.items()):
    V, M = H.pose(rot); at = lambda b, e: [round(float(x), 4) for x in (((M[b + '.R'] @ np.r_[H.end(b + '.R', e), 1])[:3] - W) @ R.T)]
    TIP[name] = dict(i=at('finger2-3', 'tail'), t=at('finger1-3', 'tail'), k=at('finger3-1', 'tail'), p=at('finger3-1', 'head'), m=at('finger3-2', 'tail'))
    v, F, ids = sub(V, H.F, arm); v = (v - W) @ R.T
    me = bpy.data.meshes.new(name); me.from_pydata(v.tolist(), [], F); o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o)
    m = o.modifiers.new('s', 'SUBSURF'); m.levels = 1; dg = bpy.context.evaluated_depsgraph_get(); e = o.evaluated_get(dg).to_mesh(); e.calc_loop_triangles()
    out[name] = np.array([x.co[:] for x in e.vertices]); tri = np.array([t.vertices[:] for t in e.loop_triangles])
# colour from the rest pose: warm palm, darker knuckles, pale nails
r = out.pop('rest') @ R + W; n = len(r); rng = np.random.default_rng(2); col = np.tile([.40, .235, .15], (n, 1)); N = np.zeros((n, 3))
for a, b, c in tri: k = np.cross(r[b] - r[a], r[c] - r[a]); N[a] += k; N[b] += k; N[c] += k
N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-12; back = N @ u
col = np.where((back < -.1)[:, None], col * [1.12, 1.02, .98], col * [.93, .92, .92])
for n_ in '2345':
    for part, amt in (('1', .20), ('2', .28), ('3', .18)):
        p = j(f'finger{n_}-{part}'); g = np.exp(-(np.linalg.norm(r - p, axis=1) / .010) ** 2) * np.clip(back, 0, 1); col *= (1 - amt * g)[:, None] * np.array([1, 1, 1]) + (amt * g)[:, None] * np.array([.75, .35, .3])
nails = np.zeros(n)
for n_, (t, d) in tips.items():
    q = r - t; al = q @ d; side = np.linalg.norm(q - np.outer(al, d), axis=1); up = u if n_ != '1' else nz(u * .55 + s * .8)
    nails = np.maximum(nails, ((al > -.014) & (al < .001) & (N @ up > .55) & (side < .0085)).astype(float))
col = col * (1 - nails[:, None]) + nails[:, None] * np.array([.56, .37, .29]); col *= (1 + .10 * (rng.random(n) - .5))[:, None]
q = np.stack([out[k] for k in P]); lim = .30; head = json.dumps(dict(n=n, tri=len(tri), poses=list(P), scale=lim, tips={k: TIP[k] for k in P})).encode(); head += b' ' * (-len(head) % 4)
print({k: (out[k].min(0).round(3).tolist(), out[k].max(0).round(3).tolist()) for k in P}, n, len(tri), 'nail verts', int(nails.sum()))
blob = np.round(np.clip(q / lim, -1, 1) * 32767).astype('i2').tobytes(); blob += b'\0' * (-len(blob) % 4); blob += np.c_[np.round(np.clip(col, 0, 1) * 255), np.full(n, 255)].astype('u1').tobytes() + tri.astype('u2').tobytes()
open(f'{dst}/hand.bin.gz', 'wb').write(gzip.compress(len(head).to_bytes(4, 'little') + head + blob, 9)); print(os.path.getsize(f'{dst}/hand.bin.gz') // 1024, 'KB')
if len(sys.argv) > 2:   # contact sheet
    import math; from mathutils import Vector
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = 12; sc.render.resolution_x = 1200; sc.render.resolution_y = 520
    m = bpy.data.materials.new('m'); m.use_nodes = True; T = m.node_tree; a = T.nodes.new('ShaderNodeVertexColor'); a.layer_name = 'c'; T.links.new(a.outputs[0], next(x for x in T.nodes if x.type == 'BSDF_PRINCIPLED').inputs['Base Color'])
    for o in list(sc.collection.objects): bpy.data.objects.remove(o)
    for i, k in enumerate(P):
        for row in (0, 1):
            v = out[k] * ([1, 1, 1] if row == 0 else [-1, -1, 1]); me = bpy.data.meshes.new('x'); me.from_pydata([(p[0] + .16 * i, -p[2] - .32 * row, p[1]) for p in v], [], tri.tolist()); me.materials.append(m); ca = me.color_attributes.new('c', 'FLOAT_COLOR', 'POINT'); ca.data.foreach_set('color', np.c_[col, np.ones(n)].ravel().astype('f')); me.polygons.foreach_set('use_smooth', [True] * len(tri)); sc.collection.objects.link(bpy.data.objects.new('x', me))
    l = bpy.data.lights.new('l', 'SUN'); l.energy = 4; lo = bpy.data.objects.new('l', l); lo.rotation_euler = (.6, .5, 0); sc.collection.objects.link(lo); w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[1].default_value = .6
    c = bpy.data.cameras.new('c'); c.type = 'ORTHO'; c.ortho_scale = 1.02; co = bpy.data.objects.new('c', c); co.location = (.40, -.13, 2); sc.collection.objects.link(co); sc.camera = co; sc.render.filepath = sys.argv[2]; bpy.ops.render.render(write_still=True)
