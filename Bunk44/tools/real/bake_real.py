"""Unwraps the real hut, bakes colour, normals and six light layers for two pictures (D the hut, E the ground), and packs a mesh file."""
import bpy, numpy as np, json, os, math, gzip, struct
import real
SIZE = int(os.environ.get('SIZE', 2048)); SPP = int(os.environ.get('SPP', 24)); LS = {'D': SIZE, 'E': SIZE // 2}; NS = SIZE // 2; ONLY = os.environ.get('ONLY', 'DE')
LAYERS = ('match', 'torch', 'sky', 'flash', 'camp', 'ao')
def pick(obs):
    bpy.ops.object.select_all(action='DESELECT')
    for o in obs: o.hide_set(False); o.select_set(True)
    bpy.context.view_layer.objects.active = obs[0]
def casters():   # Ravi, as he sat when the hut was first lit: he throws a shadow and is never seen
    d = gzip.open(os.path.dirname(os.path.abspath(__file__)) + '/../../assets/hut.bin.gz').read(); n = struct.unpack('<I', d[:4])[0]; h = json.loads(d[4:4 + n]); o0 = 4 + n; C = {}
    for m in h['meshes']:
        if m['name'] not in ('ravi_lean', 'ravi_sit'): continue
        q = np.frombuffer(d, 'u2', m['nv'] * 4, o0 + m['pos']).reshape(-1, 4)[:, :3] / 65535 * np.array(m['ext']) + np.array(m['min']) + np.array(m['pivot']); ix = np.frombuffer(d, 'u4' if m['big'] else 'u2', m['ni'], o0 + m['idx']).reshape(-1, 3)
        me = bpy.data.meshes.new(m['name']); me.from_pydata(np.c_[q[:, 0], -q[:, 2], q[:, 1]].tolist(), [], ix.tolist()); o = bpy.data.objects.new(m['name'], me); bpy.context.scene.collection.objects.link(o); C[m['name']] = o; o.hide_render = True
    return C
def fill(p, has, n):
    for _ in range(n):
        c = np.zeros(p.shape[:2] + (3,), 'f'); w = np.zeros(p.shape[:2], 'f')
        for sh in ((1, 0), (-1, 0), (0, 1), (0, -1)): h = np.roll(has, sh, (0, 1)); c += np.roll(p[..., :3], sh, (0, 1)) * h[..., None]; w += h
        new = ~has & (w > 0); p[new, :3] = c[new] / w[new, None]; has |= new
def denoise(x):
    """Smooths the speckle out of baked light, more where neighbours agree, and leaves edges and relief alone."""
    from scipy.ndimage import uniform_filter as u
    lum = x.mean(2); g = np.sqrt(np.maximum(lum, 0)); m = u(g, 5); v = np.maximum(u(g * g, 5) - m * m, 0); noise = np.median(v[g > .01]) if (g > .01).any() else 0; k = v / (v + noise * 1.5 + 1e-7); a_ = u(k, 5); b_ = u(m - k * m, 5); y = np.maximum(a_ * g + b_, 0); f = (y * y + 1e-6) / (np.maximum(lum, 0) + 1e-6)
    return np.stack([np.maximum(u(x[..., i], 3) / (u(lum, 3) + 1e-6), 0) * y * y for i in range(3)], 2) if lum.max() > 0 else x
def run(sc, out, L, dst, log):
    C = casters(); D = [out['hut'], out['hutphone'], out['huttorch'], out['morningphone']]; group = {'D': D, 'E': [out['land']]}; group = {k: v for k, v in group.items() if k in ONLY}; EYE = np.array([1.18, -.74, 1.16]); done = lambda: bpy.ops.object.mode_set(mode='OBJECT')
    for n, o in out.items():
        me = o.data; k = np.zeros(len(me.polygons), int); me.polygons.foreach_get('material_index', k); at = me.attributes.new('props', 'FLOAT_COLOR', 'FACE')
        if n == 'blades': continue
        pr = np.array([[real.PROPS[m.name.split('.')[0]][0], real.PROPS[m.name.split('.')[0]][1], real.PROPS[m.name.split('.')[0]][2] / 5, 1] for m in me.materials], 'f'); at.data.foreach_set('color', pr[k].ravel())
        c = np.zeros(len(me.polygons) * 3, 'f'); me.polygons.foreach_get('center', c); c = c.reshape(-1, 3) + np.array(o.location); r = np.linalg.norm(c - EYE, axis=1); d = np.clip(1.5 / np.maximum(r, .5) ** .55, .45, 2.2)
        if n == 'hut': nz = np.zeros(len(c) * 3, 'f'); me.polygons.foreach_get('normal', nz); d = np.where((abs(c[:, 0]) > 1.80) & (c[:, 1] > -1.7), .40, d); d = np.where(c[:, 2] > 2.2, d * .75, d)
        if n in ('hutphone', 'huttorch', 'morningphone'): d[:] = 2.2
        if n == 'land':   # x, -z: sharp where you stand and look, soft far off
            near = np.minimum(np.hypot(c[:, 0] - 4.1, c[:, 1] - 2.25), np.minimum(np.hypot(c[:, 0] - .6, c[:, 1] - 2.2), np.hypot(c[:, 0] - 2.4, c[:, 1] - 2.3))); d = np.clip(1.7 / np.maximum(near, .7) ** .75, .16, 1.7); d = np.where((c[:, 2] < -.2), d * .8, d); d = np.where(c[:, 1] < 1.2, np.minimum(d, .5), d)
        x = me.attributes.new('dens', 'FLOAT', 'FACE'); x.data.foreach_set('value', d.astype('f'))
    M = {}; img = {}
    for a, obs in group.items():
        edit = lambda: (pick(obs), bpy.ops.object.mode_set(mode='EDIT'), bpy.ops.mesh.select_all(action='SELECT'), bpy.ops.uv.select_all(action='SELECT'))
        for o in obs: o.data.uv_layers.active = o.data.uv_layers.new(name='atlas')
        edit(); bpy.ops.uv.smart_project(angle_limit=math.radians(62), island_margin=0, area_weight=.2, correct_aspect=True, scale_to_bounds=False); bpy.ops.uv.average_islands_scale(); done()
        for o in obs:
            me = o.data; uv = np.zeros(len(me.loops) * 2, 'f'); me.uv_layers['atlas'].data.foreach_get('uv', uv); d = np.zeros(len(me.polygons), 'f'); me.attributes['dens'].data.foreach_get('value', d); tot = np.zeros(len(me.polygons), int); me.polygons.foreach_get('loop_total', tot); lp = np.repeat(np.arange(len(d)), tot)
            # one density for a whole island, or its edges would no longer meet
            import scipy.sparse as sp, scipy.sparse.csgraph as cg
            vi = np.zeros(len(me.loops), int); me.loops.foreach_get('vertex_index', vi); u2 = uv.reshape(-1, 2); key = np.unique(np.c_[vi, np.round(u2 * 1e5).astype(int)], axis=0, return_inverse=True)[1].ravel(); g = sp.coo_matrix((np.ones(len(lp)), (lp, key + len(d))), shape=(len(d) + key.max() + 1,) * 2); lab = cg.connected_components(g, False)[1][:len(d)]; area = np.zeros(len(me.polygons), 'f'); me.polygons.foreach_get('area', area); area = area + 1e-9; D_ = np.bincount(lab, d * area) / np.bincount(lab, area); me.uv_layers['atlas'].data.foreach_set('uv', (u2 * D_[lab][lp][:, None]).astype('f').ravel())
        edit(); bpy.ops.uv.pack_islands(rotate=True, scale=True, margin_method='FRACTION', margin=.0009, shape_method='AABB'); done(); M[a] = {}
        for o in obs:
            for i, m in enumerate(o.data.materials): M[a][m.name] = M[a].get(m.name) or m.copy(); o.data.materials[i] = M[a][m.name]
    log('unwrapped'); sc.cycles.use_adaptive_sampling = False; sc.cycles.max_bounces = sc.cycles.diffuse_bounces = 4; sc.world.light_settings.distance = .7; sc.render.bake.use_selected_to_active = False
    mask = {}
    movers = [out['hutphone'], out['huttorch'], out['morningphone']]
    def bake(a, layer, kind='DIFFUSE', filt={'DIRECT', 'INDIRECT'}, n=SPP, size=SIZE, stay=()):
        im = bpy.data.images.new(layer + a, size, size, float_buffer=True, is_data=True, alpha=True); sc.cycles.samples = n
        for m in M[a].values(): T = m.node_tree; t = T.nodes.get('bake') or T.nodes.new('ShaderNodeTexImage'); t.name = 'bake'; t.image = im; t.select = True; T.nodes.active = t
        for i, o in enumerate(group[a]):
            for p in movers: p.hide_render = p is not o and not (p.name == 'hutphone' and o.name == 'hut')
            for k, p in C.items(): p.hide_render = k not in stay
            o.hide_render = False; pick([o]); me = o.data; me.uv_layers.active = me.uv_layers['atlas']; bpy.ops.object.bake(type=kind, use_clear=i == 0, margin=0, **({'pass_filter': filt} if kind == 'DIFFUSE' else {'normal_space': 'TANGENT'} if kind == 'NORMAL' else {}))
        p = np.array(im.pixels[:], 'f').reshape(size, size, 4); has = p[..., 3] > .5; mask.setdefault((a, size), has.copy()) if kind != 'NORMAL' else None; has = has if kind != 'NORMAL' else mask[a, SIZE][::SIZE // size, ::SIZE // size] & (p[..., 2] > .02); first = has.mean()
        if kind in ('DIFFUSE', 'AO') and layer != 'colour': fill(p, has.copy(), 7); p[..., :3] = denoise(p[..., :3])
        fill(p, has, 7)
        log(layer + a, 'covered', round(float(first), 3), 'mean', round(float(p[..., :3].mean()), 4), 'p99', round(float(np.percentile(p[..., :3], 99)), 3)); np.save(f'{dst}/{layer}{a}.npy', p[::-1, :, :3].astype('f2')); return im, p
    alll = [l for v in L.values() for l in v]
    export(group, out, dst)
    for a in group:
        im, c = bake(a, 'colour', filt={'COLOR'}, n=8); bake(a, 'normal', 'NORMAL', n=4, size=NS); im.pixels.foreach_set(np.c_[c[..., :3].reshape(-1, 3), np.ones(SIZE * SIZE, 'f')].ravel().astype('f')); im.update()
        if not os.environ.get('COLOUR_ONLY'):
            for m in M[a].values():
                T = m.node_tree; t = T.nodes.new('ShaderNodeTexImage'); t.image = im; u = T.nodes.new('ShaderNodeUVMap'); u.uv_map = 'atlas'; T.links.new(u.outputs[0], t.inputs[0]); T.links.new(t.outputs[0], next(n for n in T.nodes if n.type == 'BSDF_PRINCIPLED').inputs['Base Color'])
            for layer in LAYERS:
                for l in alll: l.hide_render = l not in L.get(layer, [])
                bake(a, layer, 'AO' if layer == 'ao' else 'DIFFUSE', n=24 if layer == 'ao' else SPP * (1 if a == 'D' else 2), size=LS[a], stay={'match': ('ravi_lean',), 'torch': ('ravi_sit',)}.get(layer, ()))
    log('done')
def export(group, out, dst):
    head = {'meshes': [], 'pics': {}}; blob = bytearray()
    def put(arr):
        while len(blob) % 4: blob.append(0)
        o = len(blob); blob.extend(arr.tobytes()); return o
    for a, obs in list(group.items()) + [('G', [out['blades']])]:
        for o in obs:
            me = o.data; me.calc_loop_triangles(); nt = len(me.loop_triangles); tl = np.zeros(nt * 3, 'i'); me.loop_triangles.foreach_get('loops', tl); n = len(me.loops); vi = np.zeros(n, 'i'); me.loops.foreach_get('vertex_index', vi); co = np.zeros(len(me.vertices) * 3, 'f'); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3)[vi]
            nr = np.zeros(n * 3, 'f'); me.corner_normals.foreach_get('vector', nr); nr = nr.reshape(-1, 3); pos = np.c_[co[:, 0], co[:, 2], -co[:, 1]]; nr = np.c_[nr[:, 0], nr[:, 2], -nr[:, 1]]
            if a == 'G':   # colour in place of surface properties, and how far up the blade in place of a picture
                t = np.zeros(len(me.vertices) * 4, 'f'); me.color_attributes['tint'].data.foreach_get('color', t); pr = np.sqrt(np.clip(t.reshape(-1, 4)[vi], 0, 1)); uv = np.zeros((n, 2), 'f'); h = np.arange(len(me.vertices)) % 8 // 2; uv[:, 1] = np.array([0, .45, .8, 1])[h][vi]
            else:
                uv = np.zeros(n * 2, 'f'); me.uv_layers['atlas'].data.foreach_get('uv', uv); uv = np.clip(uv.reshape(-1, 2), 0, 1); uv[:, 1] = 1 - uv[:, 1]; f = np.zeros(len(me.polygons) * 4, 'f'); me.attributes['props'].data.foreach_get('color', f); tot = np.zeros(len(me.polygons), 'i'); me.polygons.foreach_get('loop_total', tot); pr = np.repeat(f.reshape(-1, 4), tot, 0)
            lo, hi = pos.min(0), pos.max(0); ext = np.maximum(hi - lo, 1e-6); q = np.c_[np.round((pos - lo) / ext * 65535), np.zeros(n)].astype('u2'); nq = np.c_[np.round(nr * 127), np.zeros(n)].astype('i1'); uq = np.round(uv * 65535).astype('u2'); pq = np.round(np.clip(pr, 0, 1) * 255).astype('u1')
            raw = np.concatenate([q.view('u1').reshape(n, -1), nq.view('u1').reshape(n, -1), uq.view('u1').reshape(n, -1), pq.reshape(n, -1)], 1); _, first, inv = np.unique(raw, axis=0, return_index=True, return_inverse=True); inv = inv.ravel(); order = np.argsort(first); rank = np.empty_like(order); rank[order] = np.arange(len(order)); ids = rank[inv][tl]; keep = first[order]
            tri = ids.reshape(-1, 3); tri = tri[(tri[:, 0] != tri[:, 1]) & (tri[:, 1] != tri[:, 2]) & (tri[:, 0] != tri[:, 2])]; big = len(keep) > 65535; loc = o.location
            head['meshes'].append(dict(name={'hut': 'staticD', 'land': 'staticE'}.get(o.name, o.name), atlas=a, pivot=[round(loc[0], 5), round(loc[2], 5), round(-loc[1], 5)], min=lo.tolist(), ext=ext.tolist(), nv=len(keep), ni=int(tri.size), big=bool(big), pos=put(q[keep]), nor=put(nq[keep]), uv=put(uq[keep]), prop=put(pq[keep]), idx=put(tri.ravel().astype('u4' if big else 'u2'))))
    j = json.dumps(head).encode(); j += b' ' * (-len(j) % 4); d = len(j).to_bytes(4, 'little') + j + bytes(blob); open(f'{dst}/place.bin', 'wb').write(d); print('place.bin', len(d), 'packed', len(gzip.compress(d, 9)), 'tris', sum(m['ni'] for m in head['meshes']) // 3, flush=True)
