"""Surfaces for the realistic range hut. Photo textures are laid on by position (or along the grain for boards), and every
material has relief, so the baked light picks up each chip, crack and weave."""
import bpy
import os; TEX = os.path.dirname(os.path.abspath(__file__)) + '/photos/'
# roughness, detail strength, detail kind (0 plaster 1 cloth 2 metal 3 wood 4 soil 5 grass): what the game's shader adds close up
PROPS = {'wallout': (.9, .75, 0), 'cement': (.72, .75, 0), 'drain': (.6, .8, 0), 'mud': (.55, 1, 4), 'grass': (.85, 1, 5), 'plank': (.8, .8, 3), 'beam': (.8, .8, 3), 'zinc': (.5, .5, 2),
         'target': (.85, .35, 3), 'patch': (.9, .2, 0), 'sandbag': (1, 1, 1), 'bakelite': (.24, .12, 2), 'steel': (.32, .3, 2), 'olive': (.5, .4, 2), 'black': (.55, .4, 2), 'white': (.6, .2, 0),
         'greymetal': (.5, .5, 2), 'void': (.05, 0, 0), 'rope': (1, .8, 1), 'leaf': (.6, .3, 5), 'rust': (.8, .5, 2)}
class Mat:
    def __init__(s, name):
        s.m = bpy.data.materials.new(name); s.m.use_nodes = True; s.T = s.m.node_tree; s.N, s.L = s.T.nodes, s.T.links
        s.B = next(n for n in s.N if n.type == 'BSDF_PRINCIPLED'); s.B.inputs['Roughness'].default_value = 1; s.B.inputs['Specular IOR Level'].default_value = 0
        s.pos = s.N.new('ShaderNodeNewGeometry').outputs['Position']; q = s.N.new('ShaderNodeSeparateXYZ'); s.L.new(s.pos, q.inputs[0]); s.x, s.y, s.z = q.outputs   # Blender axes: z is up
        u = s.N.new('ShaderNodeUVMap'); u.uv_map = 'pic'; s.uv = u.outputs[0]; s.h = None
    def set(s, inp, v):
        if hasattr(v, 'is_linked'): s.L.new(v, inp)
        elif isinstance(v, (tuple, list)): inp.default_value = (*v, 1) if len(inp.default_value) == 4 and len(v) == 3 else v
        else: inp.default_value = v
    def map(s, vec, scale, at=(0, 0, 0)):
        m = s.N.new('ShaderNodeMapping'); m.inputs['Scale'].default_value = scale; m.inputs['Location'].default_value = at; s.L.new(vec, m.inputs['Vector']); return m.outputs[0]
    def noise(s, sc, stretch=(1, 1, 1), det=6, seed=0, vec=None, rough=.62, warp=0):
        n = s.N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 1; n.inputs['Detail'].default_value = det; n.inputs['Roughness'].default_value = rough; n.inputs['Distortion'].default_value = warp
        s.L.new(s.map(vec or s.pos, [sc * k for k in stretch], (seed, seed * 1.7, seed * .6)), n.inputs['Vector']); return n.outputs[0]
    def cells(s, sc, feature='DISTANCE_TO_EDGE', warp=.0, seed=0):
        v = s.N.new('ShaderNodeTexVoronoi'); v.feature = feature; v.inputs['Scale'].default_value = 1; p = s.map(s.pos, [sc] * 3, (seed, seed, seed))
        if warp: a = s.N.new('ShaderNodeVectorMath'); a.operation = 'ADD'; nn = s.N.new('ShaderNodeTexNoise'); nn.inputs['Scale'].default_value = 3 * sc; nn.inputs['Detail'].default_value = 5; s.L.new(s.pos, nn.inputs['Vector']); k = s.N.new('ShaderNodeVectorMath'); k.operation = 'SCALE'; k.inputs['Scale'].default_value = warp; s.L.new(nn.outputs[1], k.inputs[0]); s.L.new(p, a.inputs[0]); s.L.new(k.outputs[0], a.inputs[1]); p = a.outputs[0]
        s.L.new(p, v.inputs['Vector']); return v.outputs[0]
    def photo(s, f, size, vec=None, at=(0, 0, 0), data=False):   # size: metres to one tile
        i = s.N.new('ShaderNodeTexImage'); i.image = bpy.data.images.load(TEX + f + '.jpg', check_existing=True); i.image.colorspace_settings.name = 'Non-Color' if data else 'sRGB'
        if vec is None: i.projection = 'BOX'; i.projection_blend = .25; v = s.map(s.pos, [1 / size] * 3, at)
        else: v = s.map(vec, (1 / size[0], 1 / size[1], 1), at)
        s.L.new(v, i.inputs[0]); return i.outputs[0]
    def grey(s, c): b = s.N.new('ShaderNodeRGBToBW'); s.L.new(c, b.inputs[0]); return b.outputs[0]
    def ramp(s, f, a, b, to=(0, 1)):
        r = s.N.new('ShaderNodeMapRange'); r.clamp = True; r.interpolation_type = 'SMOOTHSTEP'
        for k, v in zip(('From Min', 'From Max', 'To Min', 'To Max'), (a, b, *to)): r.inputs[k].default_value = v
        s.set(r.inputs['Value'], f); return r.outputs[0]
    def mix(s, f, a, b, mode='MIX'):
        x = s.N.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = mode; x.clamp_factor = True; s.set(x.inputs[0], f); s.set(x.inputs[6], a); s.set(x.inputs[7], b); return x.outputs[2]
    def op(s, o, a, b=0.):
        x = s.N.new('ShaderNodeMath'); x.operation = o; s.set(x.inputs[0], a); s.set(x.inputs[1], b); return x.outputs[0]
    def mul(s, *a):
        r = a[0]
        for b in a[1:]: r = s.op('MULTIPLY', r, b)
        return r
    def add(s, *a):
        r = a[0]
        for b in a[1:]: r = s.op('ADD', r, b)
        return r
    def relief(s, h, depth):   # h 0..1, depth in metres
        b = s.N.new('ShaderNodeBump'); b.inputs['Strength'].default_value = 1; b.inputs['Distance'].default_value = depth; s.L.new(h, b.inputs['Height'])
        if s.h is not None: s.L.new(s.h, b.inputs['Normal'])
        s.h = b.outputs[0]
    def ao(s, dist, a=.15, b=.95):
        n = s.N.new('ShaderNodeAmbientOcclusion'); n.samples = 12; n.inputs['Distance'].default_value = dist; return s.ramp(n.outputs['AO'], a, b)
    def edge(s, r=.005):   # where a corner has been knocked
        b = s.N.new('ShaderNodeBevel'); b.samples = 8; b.inputs['Radius'].default_value = r; g = s.N.new('ShaderNodeNewGeometry'); d = s.N.new('ShaderNodeVectorMath'); d.operation = 'DOT_PRODUCT'; s.L.new(b.outputs[0], d.inputs[0]); s.L.new(g.outputs['Normal'], d.inputs[1]); return s.ramp(d.outputs['Value'], .985, .86)
    def done(s, c, grime=.6, dist=.12):
        if grime: c = s.mix(s.mul(s.op('SUBTRACT', 1, s.ao(dist)), grime), c, (.022, .019, .014))
        s.L.new(c, s.B.inputs['Base Color'])
        if s.h is not None: s.L.new(s.h, s.B.inputs['Normal'])
        return s.m
def make(name):
    s = Mat(name); n, r, mix, mul = s.noise, s.ramp, s.mix, s.mul
    if name in ('wallout',):
        side = s.op('ADD', s.x, s.y); cb = s.N.new('ShaderNodeCombineXYZ'); s.L.new(side, cb.inputs[0]); s.L.new(s.z, cb.inputs[1])
        b = s.N.new('ShaderNodeTexBrick'); b.inputs['Scale'].default_value = 1; b.inputs['Brick Width'].default_value = .40; b.inputs['Row Height'].default_value = .20; b.inputs['Mortar Size'].default_value = .010; b.inputs['Mortar Smooth'].default_value = .9; b.offset = .5; b.inputs['Bias'].default_value = 0
        w = s.N.new('ShaderNodeVectorMath'); w.operation = 'ADD'; q = s.N.new('ShaderNodeTexNoise'); q.inputs['Scale'].default_value = 7; s.L.new(s.pos, q.inputs['Vector']); k = s.N.new('ShaderNodeVectorMath'); k.operation = 'SCALE'; k.inputs['Scale'].default_value = .012; s.L.new(q.outputs[1], k.inputs[0]); s.L.new(cb.outputs[0], w.inputs[0]); s.L.new(k.outputs[0], w.inputs[1]); s.L.new(w.outputs[0], b.inputs[0]); joint = b.outputs['Factor'] if 'Factor' in b.outputs else b.outputs[1]
        low = r(s.z, .9, .05); high = r(s.z, 1.3, 2.7)
        c = mix(r(n(1.3), .3, .72), (.47, .455, .385), (.35, .345, .285)); c = mix(mul(r(n(9, seed=3), .45, .72), .5), c, (.27, .265, .22)); c = mix(mul(joint, .30), c, (.20, .195, .165))
        peel = r(s.add(n(2.6, det=9, seed=21, rough=.68), mul(low, .13), mul(high, .03)), .595, .612); crumb = r(s.add(n(2.6, det=9, seed=21, rough=.68), mul(low, .13), mul(high, .03)), .66, .70)
        under = mix(r(n(18, seed=5), .35, .65), (.24, .225, .195), (.155, .15, .135)); c = mix(peel, c, under); c = mix(mul(crumb, .8), c, (.17, .115, .085))
        streak = mul(r(n(5.5, (1, 1, .055), det=5, seed=8), .50, .70), high); c = mix(mul(streak, .72), c, (.105, .088, .060)); c = mix(mul(r(n(14, (1, 1, .05), det=4, seed=33), .56, .72), r(s.z, .6, 2.4), .55), c, (.07, .062, .048))
        damp = mul(r(s.add(n(3.1, seed=12), mul(r(s.z, .75, 0), .34)), .60, .78), r(s.z, .95, .15)); c = mix(mul(damp, .82), c, (.060, .072, .038)); c = mix(mul(r(n(30, seed=14), .58, .72), .4), c, (.13, .12, .095))
        s.relief(s.op('SUBTRACT', 1, joint), .0035); s.relief(s.op('SUBTRACT', 1, peel), .0022); s.relief(s.op('SUBTRACT', 1, crumb), .004); s.relief(n(11, seed=2), .006); s.relief(n(70, det=4, seed=7), .0028); s.relief(n(240, det=2), .0007); return s.done(c, .75, .22)
    if name in ('cement', 'drain'):
        c = mix(r(n(1.7), .3, .72), (.265, .255, .23), (.165, .16, .145)); c = mix(mul(r(n(6, seed=5), .50, .70), .6), c, (.105, .10, .088)); c = mix(mul(r(n(24, seed=2), .55, .72), .45), c, (.36, .345, .31))
        crack = r(s.cells(.62, warp=.55, seed=3), .010, .0015); crack = mul(crack, r(n(1.1, seed=17), .42, .55)); c = mix(mul(crack, .9), c, (.02, .018, .015))
        if name == 'cement':   # mud walked in off the field, thickest by the open front
            front = r(s.y, -.7, 1.45); soil = s.photo('dirt', .9); soil = mix(1., soil, (.40, .33, .30), 'MULTIPLY'); m = r(s.add(n(3.4, det=9, seed=40, rough=.7), mul(front, .24)), .60, .72); c = mix(mul(m, .88), c, soil)
            c = mix(mul(r(n(2.2, seed=9), .56, .66), .55), c, (.055, .050, .043)); s.relief(m, .003)
        else:
            c = mix(mul(r(s.add(n(4, seed=6), mul(r(s.z, -1.1, -.2), -.2)), .40, .62), .85), c, (.040, .052, .026)); c = mix(mul(r(n(7, (1, 1, .08), seed=3), .5, .7), .6), c, (.03, .03, .024))
        s.relief(s.op('SUBTRACT', 1, crack), .004); s.relief(n(5, seed=1), .005); s.relief(n(48, det=5, seed=6), .0022); s.relief(n(200, det=2, seed=3), .0006); return s.done(c, .8, .18)
    if name in ('mud', 'grass'):
        d1 = s.photo('dirt', 1.1); d2 = s.photo('dirt2', 2.6, at=(.3, .7, 0)); g1 = s.photo('grass', .95); g2 = s.photo('grass2', 1.5)
        soil = mix(.55, mix(1., d1, (.50, .40, .36), 'MULTIPLY'), mix(1., d2, (.62, .50, .42), 'MULTIPLY')); soil = mix(mul(r(n(1.3, seed=4), .45, .62), .75), soil, mix(1., soil, (.34, .31, .30), 'MULTIPLY'))
        turf = mix(.45, mix(1., g1, (.175, .140, .175), 'MULTIPLY'), mix(1., g2, (.50, .50, .42), 'MULTIPLY')); turf = mix(mul(r(n(.7, seed=6), .4, .65), .5), turf, mix(1., turf, (1.05, .74, .45), 'MULTIPLY'))
        k = r(s.add(n(1.5, det=8, seed=11, rough=.7), .10 if name == 'grass' else -.085), .47, .56); c = mix(k, soil, turf)
        s.relief(s.grey(d1), .020); s.relief(mul(s.grey(g1), k), .030); s.relief(n(7, seed=3), .03); return s.done(c, .5, .2)
    if name in ('plank', 'beam', 'target'):
        o = s.N.new('ShaderNodeVectorMath'); o.operation = 'FLOOR'; one = s.N.new('ShaderNodeVertexColor'); one.layer_name = 'tint'; sp = s.N.new('ShaderNodeSeparateColor'); s.L.new(one.outputs[0], sp.inputs[0]); age, dark = sp.outputs[0], sp.outputs[1]
        g = s.grey(s.photo('wood', (1.15, .42), s.uv)); grain = r(g, .035, .105); fine = n(1, (3.2, 210, 1), 5, 2, s.uv); split = r(n(1, (1.5, 34, 1), 6, 5, s.uv, warp=.4), .655, .70)
        if name == 'target':
            c = mix(r(n(3.2, seed=2), .3, .7), (.285, .250, .170), (.190, .160, .105)); c = mix(mul(r(n(7, (1, 1, .12), seed=8), .52, .7), .7), c, (.12, .10, .065)); c = mix(mul(r(n(11, det=9, seed=4), .62, .64), .85), c, (.20, .155, .10)); s.relief(fine, .0006); s.relief(n(26, seed=6), .0012); return s.done(c, .7, .12)
        warm = mix(grain, (.070, .040, .022), (.205, .128, .068)); old = mix(grain, (.066, .058, .048), (.215, .195, .160)); c = mix(age, warm, old); c = mix(mul(r(fine, .5, .75), .45), c, (.30, .25, .185)); c = mix(1., c, mix(dark, (.62, .60, .58), (1.15, 1.12, 1.08)), 'MULTIPLY')
        c = mix(split, c, (.012, .009, .007)); c = mix(mul(r(n(5, seed=9), .52, .70), .55), c, (.045, .034, .024)); c = mix(mul(s.edge(), r(n(30, seed=3), .40, .60), .8), c, (.33, .27, .19))
        s.relief(grain, .0012); s.relief(fine, .0009); s.relief(s.op('SUBTRACT', 1, split), .0035); return s.done(c, .85, .10)
    if name == 'zinc':
        c = mix(r(n(2.6), .3, .7), (.33, .335, .33), (.215, .22, .215)); c = mix(mul(r(s.cells(34, 'F1'), .2, .7), .22), c, (.45, .455, .45)); k = r(s.add(n(2.1, det=10, seed=5, rough=.7), mul(n(8, (1, .12, 1), seed=8), .12)), .585, .66); c = mix(k, c, mix(r(n(30), .35, .65), (.19, .075, .028), (.085, .034, .016)))
        c = mix(mul(r(n(9, (1, .07, 1), seed=2), .5, .68), .6), c, (.07, .055, .04)); s.relief(k, .0008); s.relief(n(60), .0008); return s.done(c, .7, .1)
    if name == 'sandbag':
        c = mix(r(n(4), .3, .7), (.205, .160, .095), (.120, .092, .055)); weave = s.op('MULTIPLY', s.op('ADD', s.op('SINE', s.op('MULTIPLY', s.x, 700)), 1.), .25); weave = s.op('ADD', weave, s.op('MULTIPLY', s.op('ADD', s.op('SINE', s.op('MULTIPLY', s.add(s.z, s.y), 700)), 1.), .25))
        c = mix(mul(r(s.add(n(3.3, det=8, seed=7), mul(r(s.z, .35, 0), .16)), .55, .70), .85), c, (.085, .052, .030)); c = mix(mul(r(n(9, (1, 1, .2), seed=5), .55, .7), .5), c, (.05, .055, .032)); c = mix(mul(r(weave, .3, .75), .35), c, (.32, .265, .17)); s.relief(weave, .0016); s.relief(n(9, seed=4), .022); s.relief(n(26, (1, 1, .5), seed=5), .010); return s.done(c, .85, .16)
    base = {'bakelite': ((.012, .012, .013), (.022, .021, .020)), 'steel': ((.40, .40, .385), (.22, .21, .19)), 'olive': ((.082, .094, .042), (.050, .060, .027)), 'black': ((.014, .014, .015), (.026, .025, .024)), 'white': ((.70, .68, .60), (.55, .52, .43)), 'rust': ((.17, .070, .028), (.07, .030, .015)),
            'greymetal': ((.21, .215, .21), (.12, .12, .115)), 'patch': ((.52, .50, .42), (.44, .41, .33)), 'rope': ((.27, .215, .13), (.17, .13, .075)), 'leaf': ((.12, .072, .030), (.055, .032, .015)), 'void': ((.004, .004, .005),) * 2}[name]
    c = mix(r(n(11), .32, .68), *base)
    if name in ('steel', 'greymetal', 'olive'): k = r(n(16, det=9, seed=3, rough=.7), .60, .67); c = mix(mul(k, .9), c, (.15, .062, .026)); c = mix(mul(s.edge(.003), .7), c, (.36, .35, .32)); s.relief(k, .0005)
    if name == 'bakelite': c = mix(mul(s.edge(.004), r(n(40), .4, .6), .7), c, (.075, .062, .048)); c = mix(mul(r(n(4, seed=3), .5, .7), .5), c, (.055, .048, .038))
    s.relief(n(60, seed=2), .0008); return s.done(c, 0 if name == 'void' else .7, .06)
