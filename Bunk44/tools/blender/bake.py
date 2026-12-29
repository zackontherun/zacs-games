"""Unwraps, bakes colour and separate light layers, and writes the compact mesh file the game loads.
Light layers: light1.rgb = desk lamp, corridor, moon. light2.rgb = ceiling tubes, open-door spill, ambient occlusion."""
import bpy, numpy as np, json, time, os, math
from kit import OBJ, b2
import mats, room
SIZE = int(os.environ.get('B44_SIZE', 2048)); SPP = int(os.environ.get('B44_SPP', 64)); T0 = time.time(); ONLY = os.environ.get('B44_ONLY', 'ABP')   # B44_ONLY=P rebakes the two figures alone; graft.py puts them into an older bake
STAT = {'A': ['room', 'corridor', 'backwin', 'lockers', 'beds', 'sleepers', 'fittings'], 'B': ['front', 'frames', 'desk', 'phone', 'lockfront', 'bunkRavi', 'frontbits'], 'P': []}
DYN = {'A': ['fan0', 'fan1'], 'B': ['door', 'bolt', 'handle', 'receiver', 'torch', 'lockRavi', 'lockLee', 'cigs', 'kitbag', 'ravicover', 'ravishape', 'ravioff'], 'P': ['fig_it', 'fig_ravi']}
DENS = dict(room=1.0, corridor=.45, backwin=.7, lockers=.75, beds=.7, sleepers=.8, fittings=.5, front=1.0, frames=1.1, desk=1.7, phone=2.6, lockfront=.8, bunkRavi=.6, frontbits=1.2, door=1.6, bolt=3.2, handle=2.6, receiver=2.8, torch=2.2, lockRavi=1.1, lockLee=1.1, cigs=2.5, kitbag=.9, ravicover=.8, ravishape=.7, ravioff=.8)
log = lambda *a: print('[%5.0f]' % (time.time() - T0), *a, flush=True)
def pick(obs):
    bpy.ops.object.select_all(action='DESELECT')
    for o in obs: o.hide_set(False); o.select_set(True)
    bpy.context.view_layer.objects.active = obs[0]
def run(sc, out, mm, L, dst):
    P = {}
    for n, o in out.items():   # per-face surface properties, written before joining
        me = o.data; at = me.attributes.new('props', 'FLOAT_COLOR', 'FACE'); v = np.zeros((len(me.polygons), 4), 'f')
        names = [m.name for m in me.materials]; k = np.zeros(len(me.polygons), int); me.polygons.foreach_get('material_index', k)
        pr = np.array([[*mats.props(x)[:2], mats.props(x)[2] / 3, 1] for x in names], 'f'); v[:] = pr[k]; at.data.foreach_set('color', v.ravel())
        d = me.attributes.new('dens', 'FLOAT', 'FACE'); d.data.foreach_set('value', np.full(len(me.polygons), DENS.get(n, 1.), 'f'))
    S = {}
    for a in [a for a in 'AB' if a in ONLY]:
        pick([out[n] for n in STAT[a]]); bpy.ops.object.join(); S[a] = bpy.context.view_layer.objects.active; S[a].name = 'static' + a
        bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    group = {a: ([S[a]] if a in S else []) + [out[n] for n in DYN[a]] for a in ONLY}
    for a, obs in group.items():
        for o in obs:
            uv = o.data.uv_layers.new(name='atlas'); o.data.uv_layers.active = uv
        pick(obs); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
        bpy.ops.uv.smart_project(angle_limit=math.radians(58), island_margin=0, area_weight=.2, correct_aspect=True, scale_to_bounds=False); bpy.ops.object.mode_set(mode='OBJECT')
        for o in obs:   # cloth was simulated on a grid, and that grid is its best unwrap
            me = o.data; cl = [i for i, m in enumerate(me.materials) if m.name.startswith('blanket')]
            if not cl: continue
            n = len(me.loops); pu = np.zeros(n * 2, 'f'); au = pu.copy(); me.uv_layers['pic'].data.foreach_get('uv', pu); me.uv_layers['atlas'].data.foreach_get('uv', au); k = np.zeros(len(me.polygons), int); me.polygons.foreach_get('material_index', k); tot = np.zeros(len(me.polygons), int); me.polygons.foreach_get('loop_total', tot)
            sel = np.repeat(np.repeat(np.isin(k, cl), tot), 2); au[sel] = pu[sel]; me.uv_layers['atlas'].data.foreach_set('uv', au)
        pick(obs); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.average_islands_scale(); bpy.ops.object.mode_set(mode='OBJECT')
        for o in obs:
            me = o.data; n = len(me.loops); uv = np.zeros(n * 2, 'f'); me.uv_layers['atlas'].data.foreach_get('uv', uv); uv = uv.reshape(-1, 2)
            d = np.zeros(len(me.polygons), 'f'); me.attributes['dens'].data.foreach_get('value', d); tot = np.zeros(len(me.polygons), int); me.polygons.foreach_get('loop_total', tot)
            uv *= np.repeat(d, tot)[:, None]; me.uv_layers['atlas'].data.foreach_set('uv', uv.ravel())
        pick(obs); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT')
        bpy.ops.uv.pack_islands(rotate=True, scale=True, margin_method='FRACTION', margin=.0012, shape_method='AABB'); bpy.ops.object.mode_set(mode='OBJECT'); log('unwrapped', a)
    R = {'P': SIZE}
    img = {a: bpy.data.images.new('col' + a, R.get(a, SIZE), R.get(a, SIZE), float_buffer=True, is_data=True, alpha=True) for a in ONLY}
    out_names = {o.name for g in group.values() for o in g}
    for o in bpy.context.scene.objects:   # signs, glass and bulbs are drawn by the game
        if o.type == 'MESH' and o.name not in out_names: o.hide_render = True
    def assign(a, image):
        for m in {m for o in group[a] for m in o.data.materials}:
            T = m.node_tree; n = T.nodes.get('bake') or T.nodes.new('ShaderNodeTexImage'); n.name = 'bake'; n.image = image; n.select = True; T.nodes.active = n
    # each group gets its own copies so that one material can point at two atlases
    for a, obs in group.items():
        cp = {}
        for o in obs:
            for i, m in enumerate(o.data.materials):
                if m.name not in cp: cp[m.name] = m.copy()
                o.data.materials[i] = cp[m.name]
    sc.render.bake.margin = 6; sc.render.bake.use_clear = True; sc.cycles.use_adaptive_sampling = False; sc.cycles.max_bounces = 5; sc.cycles.diffuse_bounces = 5
    def bake(obs, image, a, filt, spp, clear=True, kind='DIFFUSE'):
        assign(a, image); vis = [(o, o.hide_render) for o in obs]
        for o in obs: o.hide_render = False
        pick(obs); sc.cycles.samples = spp; sc.render.bake.use_clear = clear
        if kind == 'DIFFUSE': bpy.ops.object.bake(type='DIFFUSE', pass_filter=filt, use_clear=clear, margin=0)
        else: bpy.ops.object.bake(type=kind, use_clear=clear, margin=0)
        for o, h in vis: o.hide_render = h
    def bleed(im, r=6):
        """Fill the gaps between islands once everything is in the picture. Blender's own margin would paint over neighbours baked earlier."""
        n = im.size[0]; p = np.array(im.pixels[:], 'f').reshape(n, n, 4); has = p[..., 3] > .5
        for _ in range(r):
            s = np.zeros((n, n, 3), 'f'); w = np.zeros((n, n), 'f')
            for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1), (1, 1), (1, -1), (-1, 1), (-1, -1)): h = np.roll(has, (dy, dx), (0, 1)); s += np.roll(p[..., :3], (dy, dx), (0, 1)) * h[..., None]; w += h
            new = ~has & (w > 0); p[new, :3] = s[new] / w[new, None]; has |= new
        p[..., 3] = 1; im.pixels.foreach_set(p.ravel()); im.update()
    px = lambda im: np.array(im.pixels[:], 'f').reshape(im.size[1], im.size[0], 4)[::-1, :, :3]
    ghosts = ['ravishape', 'ravioff', 'kitbag', 'fig_it', 'fig_ravi']
    for n in ghosts: out[n].hide_render = True
    for a in ONLY:
        for i, o in enumerate(group[a]):   # one at a time: stacked states must not darken each other
            others = [(q, q.hide_render) for q in group['P'] + [out[n] for n in ('ravicover', 'kitbag', 'ravishape', 'ravioff', 'lockRavi', 'lockLee')]]
            for q, _ in others: q.hide_render = True
            bake([o], img[a], a, {'COLOR'}, 12, clear=i == 0)
            for q, h in others: q.hide_render = h
        log('covered', a, round(float((np.array(img[a].pixels[:], 'f')[3::4] > .5).mean()), 3)); bleed(img[a]); c = np.clip(px(img[a]), 0, 1); np.save(f'{dst}/col{a}.npy', c); log('colour', a, c.mean())
    if ONLY == 'P': export(group, out, dst); log('done'); return
    # from here on the baked picture is the material, which keeps the light passes fast
    for a in ONLY:
        for m in {m for o in group[a] for m in o.data.materials}:
            T = m.node_tree; t = T.nodes.new('ShaderNodeTexImage'); t.image = img[a]; u = T.nodes.new('ShaderNodeUVMap'); u.uv_map = 'atlas'; T.links.new(u.outputs[0], t.inputs[0]); B = next(n for n in T.nodes if n.type == 'BSDF_PRINCIPLED'); T.links.new(t.outputs[0], B.inputs['Base Color'])
    from scene import light
    win = [light('AREA', (1.6, 1.78, .012), (1.6, 1.3, 2.5), 7.5, 1.2, .95, group='w'), light('AREA', (0, 2.33, .012), (0, 1.8, 2.5), 1.6, .9, .3, group='w')]
    sets = {'lamp': L['lamp'], 'corridor': L['corridor'] + win, 'moon': L['moon'], 'tube': L['tube'], 'spill': L['corridor']}
    alll = {o for v in sets.values() for o in v}
    for o in alll: o.data.color = (1, 1, 1)
    base_hidden = ghosts + ['lockRavi', 'lockLee']
    sc.world.light_settings.distance = .7
    for layer in ('lamp', 'corridor', 'moon', 'tube', 'spill', 'ao'):
        for o in alll: o.hide_render = not (layer in sets and o in sets[layer])
        sc.world.node_tree.nodes['Background'].inputs[1].default_value = 0
        for a in 'AB':
            im = bpy.data.images.new(layer + a, SIZE, SIZE, float_buffer=True, is_data=True, alpha=True); kind = 'AO' if layer == 'ao' else 'DIFFUSE'; F = {'DIRECT', 'INDIRECT'}; spp = {'lamp': SPP, 'moon': SPP * 2, 'ao': 32, 'spill': SPP}.get(layer, SPP)
            for n in base_hidden: out[n].hide_render = True
            for n in ('door', 'bolt', 'handle'): out[n].hide_render = layer == 'spill'
            out['ravicover'].hide_render = a == 'B'   # his mattress is only ever seen uncovered
            bake([S[a]], im, a, F, spp, True, kind)
            for n in ('door', 'bolt', 'handle', 'ravicover'): out[n].hide_render = False
            for n in DYN[a]:
                hid = {'lockRavi': ['ravishape'], 'lockLee': ['ravishape'], 'kitbag': ['ravicover'], 'ravioff': ['ravicover'], 'ravishape': ['ravicover'], 'ravicover': []}.get(n, [])
                for h in hid: out[h].hide_render = True
                bake([out[n]], im, a, F, spp, False, kind)
                for h in hid: out[h].hide_render = h in base_hidden
            bleed(im); v = px(im).mean(2); np.save(f'{dst}/{layer}{a}.npy', v); bpy.data.images.remove(im); log(layer, a, 'mean', round(float(v.mean()), 4), 'p99', round(float(np.percentile(v, 99)), 3))
    export(group, out, dst); log('done')
def outside(sc, out, L, dst, log, pics, size=int(os.environ.get('B44_SIZE', 1536)), spp=int(os.environ.get('B44_SPP', 64))):
    """The corridor, atlas C. One static mesh and Ravi's other boot."""
    pick([out[n] for n in ('outside', 'outside_ceil', 'outside_boots')])
    dens = {'outside': 1., 'outside_ceil': .42, 'outside_boots': 1.15, 'strayboot': 2.2}
    for n, d in dens.items():
        me = out[n].data; at = me.attributes.new('props', 'FLOAT_COLOR', 'FACE'); k = np.zeros(len(me.polygons), int); me.polygons.foreach_get('material_index', k)
        at.data.foreach_set('color', np.array([[*mats.props(m.name)[:2], mats.props(m.name)[2] / 3, 1] for m in me.materials], 'f')[k].ravel()); q = me.attributes.new('dens', 'FLOAT', 'FACE'); q.data.foreach_set('value', np.full(len(me.polygons), d, 'f'))
    bpy.ops.object.join(); s = bpy.context.view_layer.objects.active; s.name = 'staticC'; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True); obs = [s, out['strayboot']]
    for o in obs: o.data.uv_layers.active = o.data.uv_layers.new(name='atlas')
    edit = lambda: (pick(obs), bpy.ops.object.mode_set(mode='EDIT'), bpy.ops.mesh.select_all(action='SELECT'), bpy.ops.uv.select_all(action='SELECT')); done = lambda: bpy.ops.object.mode_set(mode='OBJECT')
    edit(); bpy.ops.uv.smart_project(angle_limit=math.radians(58), island_margin=0, area_weight=.2, correct_aspect=True, scale_to_bounds=False); bpy.ops.uv.average_islands_scale(); done()
    for o in obs:
        me = o.data; uv = np.zeros(len(me.loops) * 2, 'f'); me.uv_layers['atlas'].data.foreach_get('uv', uv); d = np.zeros(len(me.polygons), 'f'); me.attributes['dens'].data.foreach_get('value', d); tot = np.zeros(len(me.polygons), int); me.polygons.foreach_get('loop_total', tot); me.uv_layers['atlas'].data.foreach_set('uv', (uv.reshape(-1, 2) * np.repeat(d, tot)[:, None]).ravel())
    edit(); bpy.ops.uv.pack_islands(rotate=True, scale=True, margin_method='FRACTION', margin=.0016, shape_method='AABB'); done(); log('unwrapped')
    M = {}
    for o in obs:
        for i, m in enumerate(o.data.materials): M[m.name] = M.get(m.name) or m.copy(); o.data.materials[i] = M[m.name]
    for o in sc.objects:
        if o.type == 'MESH' and o.name.startswith(('p_', 'jalousie', 'transom')): o.hide_render = True
    sc.cycles.use_adaptive_sampling = False; sc.cycles.max_bounces = sc.cycles.diffuse_bounces = 4; sc.world.node_tree.nodes['Background'].inputs[1].default_value = 0; sc.world.light_settings.distance = .7
    def bake(layer, kind='DIFFUSE', filt={'DIRECT', 'INDIRECT'}, n=spp):
        im = bpy.data.images.new(layer, size, size, float_buffer=True, is_data=True, alpha=True); sc.cycles.samples = n
        for m in M.values(): T = m.node_tree; t = T.nodes.get('bake') or T.nodes.new('ShaderNodeTexImage'); t.name = 'bake'; t.image = im; t.select = True; T.nodes.active = t
        for i, o in enumerate(obs):   # the boot is not there every night, so the floor must not keep its shadow
            obs[1].hide_render = i == 0; pick([o]); bpy.ops.object.bake(type=kind, use_clear=i == 0, margin=0, **({'pass_filter': filt} if kind == 'DIFFUSE' else {}))
        p = np.array(im.pixels[:], 'f').reshape(size, size, 4); has = p[..., 3] > .5; first = has.mean()
        for _ in range(6):   # bleed over the gaps between islands
            a = np.zeros((size, size, 3), 'f'); w = np.zeros((size, size), 'f')
            for sh in ((1, 0), (-1, 0), (0, 1), (0, -1)): h = np.roll(has, sh, (0, 1)); a += np.roll(p[..., :3], sh, (0, 1)) * h[..., None]; w += h
            new = ~has & (w > 0); p[new, :3] = a[new] / w[new, None]; has |= new
        log(layer, 'covered', round(float(first), 3), 'mean', round(float(p[..., :3].mean()), 4)); return im, p[::-1, :, :3]
    alll = [l for v in L.values() for l in v]
    im, c = bake('colour', filt={'COLOR'}, n=12); np.save(f'{dst}/colC.npy', np.clip(c, 0, 1)); im.pixels.foreach_set(np.c_[c[::-1].reshape(-1, 3), np.ones(size * size, 'f')].ravel().astype('f')); im.update()
    for m in M.values():   # the baked picture becomes the material, which keeps the light passes fast
        T = m.node_tree; t = T.nodes.new('ShaderNodeTexImage'); t.image = im; u = T.nodes.new('ShaderNodeUVMap'); u.uv_map = 'atlas'; T.links.new(u.outputs[0], t.inputs[0]); T.links.new(t.outputs[0], next(n for n in T.nodes if n.type == 'BSDF_PRINCIPLED').inputs['Base Color'])
    for layer in ('near', 'mid', 'far', 'sky', 'room', 'ao'):
        for l in alll: l.hide_render = l not in L.get(layer, [])
        _, v = bake(layer + 'C', 'AO' if layer == 'ao' else 'DIFFUSE', n=32 if layer == 'ao' else spp); np.save(f'{dst}/{layer}C.npy', v.mean(2))
    export({'C': obs}, out, dst, ('tubeN', 'tubeM', 'tubeF'), pics); log('done')
def hut(sc, out, L, dst, log, size=int(os.environ.get('B44_SIZE', 1024)), spp=int(os.environ.get('B44_SPP', 32))):
    """The range hut: atlas D with six light layers, atlas Q with colour alone for the people in it."""
    q = [out[n] for n in out if n.startswith('ravi_') or n == 'extra']; pick([out['hut'], out['land']]); dens = {'hut': 1., 'land': .42, 'hutphone': 2.4, 'huttorch': 2.4, 'morningphone': 1.8}
    for n, o in out.items():
        me = o.data; at = me.attributes.new('props', 'FLOAT_COLOR', 'FACE'); k = np.zeros(len(me.polygons), int); me.polygons.foreach_get('material_index', k)
        at.data.foreach_set('color', np.array([[*mats.props(m.name)[:2], mats.props(m.name)[2] / 3, 1] for m in me.materials], 'f')[k].ravel()); d = np.full(len(me.polygons), dens.get(n, 1. if n != 'extra' else .25), 'f')
        if n == 'land':   # what is far away or never looked at needs little of the picture
            c = np.array([p.center[:] for p in me.polygons]); d = np.where(np.hypot(c[:, 0] - 4.2, c[:, 1] - 1.8) < 3.2, 1.5, np.where(c[:, 1] > 5, .45, .8)).astype('f') * .7
        if n.startswith('ravi_'):   # the face is what people look at
            c = np.array([p.center[:] for p in me.polygons]) + np.array(o.location); import sys; m = sys.modules['__main__'].TOP[n[5:]]['mouth']; d = np.where(np.linalg.norm(c - np.array([m[0], -m[2], m[1]]), axis=1) < .17, 2.1, .8).astype('f')
        x = me.attributes.new('dens', 'FLOAT', 'FACE'); x.data.foreach_set('value', d)
    bpy.ops.object.join(); s = bpy.context.view_layer.objects.active; s.name = 'staticD'; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True); D = [s, out['hutphone'], out['huttorch'], out['morningphone']]; group = {'D': D, 'Q': q}
    done = lambda: bpy.ops.object.mode_set(mode='OBJECT'); img = {}; M = {}
    for a, obs in group.items():
        edit = lambda: (pick(obs), bpy.ops.object.mode_set(mode='EDIT'), bpy.ops.mesh.select_all(action='SELECT'), bpy.ops.uv.select_all(action='SELECT'))
        for o in obs: o.data.uv_layers.active = o.data.uv_layers.new(name='atlas')
        edit(); bpy.ops.uv.smart_project(angle_limit=math.radians(58 if a == 'D' else 66), island_margin=0, area_weight=.2, correct_aspect=True, scale_to_bounds=False); bpy.ops.uv.average_islands_scale(); done()
        for o in obs:
            me = o.data; uv = np.zeros(len(me.loops) * 2, 'f'); me.uv_layers['atlas'].data.foreach_get('uv', uv); d = np.zeros(len(me.polygons), 'f'); me.attributes['dens'].data.foreach_get('value', d); tot = np.zeros(len(me.polygons), int); me.polygons.foreach_get('loop_total', tot); me.uv_layers['atlas'].data.foreach_set('uv', (uv.reshape(-1, 2) * np.repeat(d, tot)[:, None]).ravel())
        edit(); bpy.ops.uv.pack_islands(rotate=True, scale=True, margin_method='FRACTION', margin=.0016, shape_method='AABB'); done(); M[a] = {}
        for o in obs:
            for i, m in enumerate(o.data.materials): M[a][m.name] = M[a].get(m.name) or m.copy(); o.data.materials[i] = M[a][m.name]
    log('unwrapped'); sc.cycles.use_adaptive_sampling = False; sc.cycles.max_bounces = sc.cycles.diffuse_bounces = 4; sc.world.light_settings.distance = .7
    def bake(a, layer, kind='DIFFUSE', filt={'DIRECT', 'INDIRECT'}, n=spp, size=size, stay=()):
        im = bpy.data.images.new(layer, size, size, float_buffer=True, is_data=True, alpha=True); sc.cycles.samples = n
        for m in M[a].values(): T = m.node_tree; t = T.nodes.get('bake') or T.nodes.new('ShaderNodeTexImage'); t.name = 'bake'; t.image = im; t.select = True; T.nodes.active = t
        for i, o in enumerate(group[a]):   # the four of him must not darken each other, and only one of him throws a shadow at a time
            for p in q + D[1:]: p.hide_render = p.name not in stay
            o.hide_render = False; pick([o]); bpy.ops.object.bake(type=kind, use_clear=i == 0, margin=0, **({'pass_filter': filt} if kind == 'DIFFUSE' else {}))
        p = np.array(im.pixels[:], 'f').reshape(size, size, 4); has = p[..., 3] > .5; first = has.mean()
        for _ in range(6):
            c = np.zeros((size, size, 3), 'f'); w = np.zeros((size, size), 'f')
            for sh in ((1, 0), (-1, 0), (0, 1), (0, -1)): h = np.roll(has, sh, (0, 1)); c += np.roll(p[..., :3], sh, (0, 1)) * h[..., None]; w += h
            new = ~has & (w > 0); p[new, :3] = c[new] / w[new, None]; has |= new
        log(layer, 'covered', round(float(first), 3), 'mean', round(float(p[..., :3].mean()), 4), 'p99', round(float(np.percentile(p[..., :3], 99)), 3)); return im, p[::-1, :, :3]
    alll = [l for v in L.values() for l in v]; _, c = bake('Q', 'colourQ', filt={'COLOR'}, n=8); np.save(f'{dst}/colQ.npy', np.clip(c, 0, 1))
    im, c = bake('D', 'colourD', filt={'COLOR'}, n=8); np.save(f'{dst}/colD.npy', np.clip(c, 0, 1)); im.pixels.foreach_set(np.c_[c[::-1].reshape(-1, 3), np.ones(size * size, 'f')].ravel().astype('f')); im.update()
    for m in M['D'].values(): T = m.node_tree; t = T.nodes.new('ShaderNodeTexImage'); t.image = im; u = T.nodes.new('ShaderNodeUVMap'); u.uv_map = 'atlas'; T.links.new(u.outputs[0], t.inputs[0]); T.links.new(t.outputs[0], next(n for n in T.nodes if n.type == 'BSDF_PRINCIPLED').inputs['Base Color'])
    for layer in ('match', 'torch', 'sky', 'flash', 'camp', 'ao'):
        for l in alll: l.hide_render = l not in L.get(layer, [])
        _, v = bake('D', layer + 'D', 'AO' if layer == 'ao' else 'DIFFUSE', n=24 if layer == 'ao' else spp, size=size // 2, stay={'match': ('ravi_lean',), 'torch': ('ravi_sit',), 'flash': ('ravi_sit',)}.get(layer, ())); np.save(f'{dst}/{layer}D.npy', v.mean(2))
    export(group, out, dst, (), {}); os.replace(f'{dst}/bunk.bin', f'{dst}/hut.bin'); log('done')
def export(group, out, dst, plain=('jalousie', 'transom', 'bulb'), pics=None):
    head = {'meshes': [], 'pics': {}}; blob = bytearray()
    def put(arr):
        while len(blob) % 4: blob.append(0)
        o = len(blob); blob.extend(arr.tobytes()); return o
    for a, obs in list(group.items()) + [('N', [out[n] for n in plain])]:
        for o in obs:
            me = o.data; me.calc_loop_triangles(); nt = len(me.loop_triangles); tl = np.zeros(nt * 3, 'i'); me.loop_triangles.foreach_get('loops', tl)
            n = len(me.loops); vi = np.zeros(n, 'i'); me.loops.foreach_get('vertex_index', vi); co = np.zeros(len(me.vertices) * 3, 'f'); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3)[vi]
            nr = np.zeros(n * 3, 'f'); me.corner_normals.foreach_get('vector', nr); nr = nr.reshape(-1, 3); pos = np.c_[co[:, 0], co[:, 2], -co[:, 1]]; nr = np.c_[nr[:, 0], nr[:, 2], -nr[:, 1]]
            layer = 'atlas' if a != 'N' else 'pic'; uv = np.zeros(n * 2, 'f'); me.uv_layers[layer].data.foreach_get('uv', uv); uv = np.clip(uv.reshape(-1, 2), 0, 1); uv[:, 1] = 1 - uv[:, 1]
            pr = np.ones((n, 4), 'f')
            if 'props' in me.attributes:
                f = np.zeros(len(me.polygons) * 4, 'f'); me.attributes['props'].data.foreach_get('color', f); tot = np.zeros(len(me.polygons), 'i'); me.polygons.foreach_get('loop_total', tot); pr = np.repeat(f.reshape(-1, 4), tot, 0)
            lo, hi = pos.min(0), pos.max(0); ext = np.maximum(hi - lo, 1e-6); lo_ = lo
            q = np.c_[np.round((pos - lo_) / ext * 65535), np.zeros(n)].astype('u2'); nq = np.c_[np.round(nr * 127), np.zeros(n)].astype('i1'); uq = np.round(uv * 65535).astype('u2'); pq = np.round(np.clip(pr, 0, 1) * 255).astype('u1')
            raw = np.concatenate([q.view('u1').reshape(n, -1), nq.view('u1').reshape(n, -1), uq.view('u1').reshape(n, -1), pq.reshape(n, -1)], 1); _, first, inv = np.unique(raw, axis=0, return_index=True, return_inverse=True); inv = inv.ravel()
            order = np.argsort(first); rank = np.empty_like(order); rank[order] = np.arange(len(order)); ids = rank[inv][tl]; keep = first[order]
            tri = ids.reshape(-1, 3); tri = tri[(tri[:, 0] != tri[:, 1]) & (tri[:, 1] != tri[:, 2]) & (tri[:, 0] != tri[:, 2])]; big = len(keep) > 65535
            loc = o.location; piv = [loc[0], loc[2], -loc[1]]
            head['meshes'].append(dict(name=o.name, atlas=a, pivot=[round(x, 5) for x in piv], min=lo.tolist(), ext=ext.tolist(), nv=len(keep), ni=int(tri.size), big=bool(big),
                pos=put(q[keep]), nor=put(nq[keep]), uv=put(uq[keep]), prop=put(pq[keep]), idx=put(tri.ravel().astype('u4' if big else 'u2'))))
    for n, (c, w, h, r) in (room.PICS if pics is None else pics).items():
        from kit import rotm
        head['pics'][n] = dict(at=list(c), w=w, h=h, rot=rotm(r).T.ravel().round(6).tolist())
    j = json.dumps(head).encode(); j += b' ' * (-len(j) % 4)
    open(f'{dst}/bunk.bin', 'wb').write(len(j).to_bytes(4, 'little') + j + bytes(blob)); print('bunk.bin', len(blob), 'verts', sum(m['nv'] for m in head['meshes']), 'tris', sum(m['ni'] for m in head['meshes']) // 3)
