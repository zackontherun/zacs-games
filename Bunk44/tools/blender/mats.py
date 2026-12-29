import bpy, sys
FAST = 'look' in sys.argv
# name: (base, second, noise scale, wear colour|None, grime 0-1, roughness, detail strength, detail kind: 0 plaster 1 cloth 2 metal 3 wood)
M = {
 'wall': ('wall',), 'floor': ('floor',),
 'ceil': ((.50, .51, .47), (.36, .37, .33), 1.4, None, .8, .95, .5, 0), 'skirt': ((.045, .06, .05), (.03, .04, .035), 9, (.2, .2, .18), .6, .6, .4, 0),
 'cement': ((.27, .27, .25), (.17, .17, .16), 2.5, None, .7, .85, .8, 0), 'wallout': ((.42, .43, .38), (.27, .29, .25), 1.6, None, .9, .9, .7, 0),
 'framewood': ((.115, .062, .035), (.06, .032, .02), 14, (.28, .19, .12), .7, .5, .6, 3), 'deskwood': ('deskwood',),
 'doorpaint': ('doorpaint',), 'greypaint': ((.17, .19, .18), (.11, .125, .12), 11, (.30, .20, .13), .7, .45, .5, 2),
 'greymetal': ((.20, .21, .20), (.12, .12, .11), 16, (.32, .2, .12), .7, .5, .5, 2), 'steel': ((.42, .42, .40), (.26, .25, .23), 30, (.6, .6, .57), .5, .3, .3, 2),
 'brass': ((.36, .235, .09), (.17, .105, .045), 26, (.72, .52, .24), .9, .32, .4, 2), 'brasswarm': ((.46, .30, .115), (.27, .165, .065), 32, (.82, .60, .29), .7, .25, .3, 2),
 'bakelite': ((.013, .013, .014), (.02, .019, .018), 40, (.06, .055, .05), .3, .2, .12, 2), 'black': ((.014, .014, .015), (.02, .02, .02), 30, None, .3, .6, .4, 2),
 'lampgreen': ((.035, .085, .055), (.02, .055, .036), 18, (.4, .38, .3), .6, .28, .3, 2), 'lampinner': ((.78, .76, .68), (.66, .62, .5), 14, None, .2, .5, .1, 0),
 'enamel': ((.66, .66, .60), (.50, .49, .42), 14, (.06, .06, .08), .8, .35, .3, 0), 'olive': ((.085, .098, .045), (.055, .065, .03), 22, (.18, .18, .11), .6, .55, .4, 2),
 'lens': ((.5, .5, .48), (.4, .4, .4), 5, None, 0, .1, 0, 2), 'white': ((.72, .70, .62), (.6, .57, .48), 9, None, .6, .5, .3, 0),
 'lockgreen': ('lockgreen',), 'lockdark': ((.02, .026, .022), (.015, .02, .017), 9, None, .3, .6, .3, 2),
 'camo': ('camo',), 'wetcamo': ('wetcamo',), 'towel': ((.44, .43, .36), (.36, .35, .29), 30, None, .4, 1, 1, 1), 'canvasgreen': ((.075, .088, .042), (.05, .06, .03), 12, None, .7, .95, 1, 1),
 'noodle': ((.62, .42, .05), (.55, .08, .04), 9, None, .2, .35, .1, 0), 'boot': ((.012, .012, .012), (.02, .019, .018), 30, (.04, .035, .03), .4, .28, .3, 2), 'mudboot': ('mudboot',),
 'lace': ((.02, .02, .02), (.03, .03, .03), 30, None, .2, .9, .4, 1), 'bedmetal': ((.12, .15, .15), (.085, .105, .105), 12, (.24, .16, .10), .7, .5, .5, 2),
 'sheet': ((.46, .47, .44), (.37, .39, .37), 6, None, .7, 1, .9, 1), 'pillow': ((.52, .53, .50), (.42, .44, .42), 7, None, .7, 1, .9, 1),
 'blanket': ('blanket',), 'sleepskin': ('sleepskin',), 'skin': ('skin',), 'uniform': ('camo',),
 'glass': ((.6, .65, .62),) * 2 + (4, None, 0, .3, 0, 0), 'pane': ((.10, .13, .13), (.07, .09, .09), 8, None, .3, .12, .1, 2), 'pic': ((.6, .58, .5), (.55, .52, .45), 5, None, .2, .8, 0, 0),
 'tubeglow': ('glow', (1, .96, .86), 0), 'tubeglass': ((.75, .76, .74), (.7, .7, .68), 3, None, .1, .3, 0, 0), 'bulbglow': ('glow', (1, .8, .5), 0),
}
PROPS = {'wall': (.8, .9, 0), 'floor': (.34, .7, 0), 'deskwood': (.42, .7, 3), 'doorpaint': (.42, .55, 3), 'lockgreen': (.42, .5, 2), 'camo': (1, 1, 1), 'wetcamo': (.45, .8, 1), 'mudboot': (.55, .8, 0), 'blanket': (1, 1, 1), 'sleepskin': (.6, .15, 0), 'skin': (.5, .15, 0), 'uniform': (.9, 1, 1), 'glow': (1, 0, 0)}
def props(n):
    k = M[n][0]
    if isinstance(k, str): return PROPS.get(k, (.8, .5, 0))
    return M[n][5:8]

def make(name):
    s = M[name]; m = bpy.data.materials.new(name); m.use_nodes = True; T = m.node_tree; N, L = T.nodes, T.links
    B = N.get('Principled BSDF') or next(n for n in N if n.type == 'BSDF_PRINCIPLED'); B.inputs['Roughness'].default_value = 1; 
    for k in ('Specular IOR Level', 'Specular'):
        if k in B.inputs: B.inputs[k].default_value = 0
    if s[0] == 'glow':
        B.inputs['Base Color'].default_value = (*s[1], 1); return m
    geo = N.new('ShaderNodeNewGeometry'); pos = geo.outputs['Position']
    def noise(sc, stretch=(1, 1, 1), det=6, seed=0):
        mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = [sc * k for k in stretch]; mp.inputs['Location'].default_value = (seed, seed * 1.7, seed * .6); L.new(pos, mp.inputs['Vector'])
        n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 1; n.inputs['Detail'].default_value = det; n.inputs['Roughness'].default_value = .62; L.new(mp.outputs[0], n.inputs['Vector']); return n.outputs[0]
    def ramp(f, a, b):
        r = N.new('ShaderNodeMapRange'); r.inputs['From Min'].default_value = a; r.inputs['From Max'].default_value = b; r.clamp = True; L.new(f, r.inputs['Value']); return r.outputs[0]
    def mix(f, a, b, mode='MIX'):
        x = N.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = mode
        for inp, v in ((x.inputs[0], f), (x.inputs[6], a), (x.inputs[7], b)):
            if hasattr(v, 'links') or hasattr(v, 'is_linked'): L.new(v, inp)
            elif isinstance(v, (int, float)): inp.default_value = v
            else: inp.default_value = (*v, 1)
        return x.outputs[2]
    def math_(op, a, b=0.):
        x = N.new('ShaderNodeMath'); x.operation = op
        for i, v in enumerate((a, b)):
            if isinstance(v, (int, float)): x.inputs[i].default_value = v
            else: L.new(v, x.inputs[i])
        return x.outputs[0]
    sep = N.new('ShaderNodeSeparateXYZ'); L.new(pos, sep.inputs[0]); hgt = sep.outputs[2]
    def ao(dist=.12, amt=.7):
        if FAST: return 1.
        a = N.new('ShaderNodeAmbientOcclusion'); a.samples = 12; a.inputs['Distance'].default_value = dist; return ramp(a.outputs['AO'], .15, .95)
    def wear():
        if FAST: return 0.
        b = N.new('ShaderNodeBevel'); b.samples = 8; b.inputs['Radius'].default_value = .006
        d = N.new('ShaderNodeVectorMath'); d.operation = 'DOT_PRODUCT'; L.new(b.outputs[0], d.inputs[0]); L.new(geo.outputs['Normal'], d.inputs[1])
        return math_('MULTIPLY', ramp(d.outputs['Value'], .985, .86), ramp(noise(34, seed=3), .42, .62))
    k = s[0]
    if k == 'wall':   # cream over a gloss green dado, damp and scuffs
        up = mix(ramp(noise(1.1), .3, .75), (.55, .53, .42), (.40, .40, .31)); lo = mix(ramp(noise(2.2, seed=4), .3, .7), (.085, .135, .105), (.06, .10, .08))
        band = math_('GREATER_THAN', math_('ADD', hgt, math_('MULTIPLY', math_('SUBTRACT', noise(30, det=2), .5), .006)), 1.18); c = mix(band, lo, up)
        line = math_('MULTIPLY', math_('GREATER_THAN', hgt, 1.165), math_('LESS_THAN', hgt, 1.187)); c = mix(line, c, (.03, .045, .036))
        c = mix(math_('MULTIPLY', ramp(noise(3.2, (1, 1, .16), seed=8), .52, .74), ramp(hgt, 1.6, 3.1)), c, (.16, .15, .10))
        c = mix(math_('MULTIPLY', ramp(noise(5, seed=12), .5, .68), ramp(hgt, .55, 0)), c, (.055, .06, .045)); c = mix(math_('MULTIPLY', ramp(noise(26, (1, 1, .3), seed=6), .62, .7), .45), c, (.24, .23, .18)); g = .55
    elif k == 'floor':   # red-brown cement polished by thirty years of area cleaning
        c = mix(ramp(noise(1.3), .3, .72), (.155, .105, .078), (.095, .078, .064)); c = mix(math_('MULTIPLY', ramp(noise(7, seed=5), .5, .72), .7), c, (.19, .15, .115)); c = mix(math_('MULTIPLY', ramp(noise(2.1, seed=9), .56, .7), .7), c, (.045, .042, .038))
        for o in (0, 1):
            w = N.new('ShaderNodeMath'); w.operation = 'PINGPONG'; w.inputs[1].default_value = .6; L.new(sep.outputs[o], w.inputs[0]); c = mix(ramp(w.outputs[0], .006, .003), c, (.03, .027, .024))
        g = .8
    elif k in ('deskwood', 'doorpaint'):
        ax = (1.2, 22, 22) if k == 'deskwood' else (24, 24, 1.1); gr = noise(1.6, ax, 8, 2)
        if k == 'deskwood': c = mix(ramp(gr, .32, .68), (.235, .125, .058), (.115, .058, .027)); c = mix(math_('MULTIPLY', ramp(noise(6, seed=7), .56, .66), .6), c, (.05, .03, .02)); c = mix(wear(), c, (.42, .28, .16))
        else: c = mix(ramp(gr, .3, .7), (.085, .15, .115), (.05, .095, .073)); c = mix(math_('MULTIPLY', ramp(noise(9, (1.6, 1, .5), seed=7), .63, .66), .9), c, (.19, .12, .07)); c = mix(wear(), c, (.30, .20, .12)); c = mix(math_('MULTIPLY', ramp(noise(4, seed=11), .5, .7), ramp(hgt, .7, 0)), c, (.05, .05, .036))
        g = .75
    elif k == 'lockgreen':
        c = mix(ramp(noise(2.4), .3, .7), (.115, .15, .125), (.075, .102, .085)); c = mix(math_('MULTIPLY', ramp(noise(13, (1, 1, .35), seed=7), .60, .66), .85), c, (.15, .085, .05)); c = mix(wear(), c, (.30, .29, .25)); g = .8
    elif k in ('camo', 'wetcamo'):   # four-colour pixel-free pattern
        c = mix(ramp(noise(9, det=2), .49, .51), (.105, .125, .055), (.055, .075, .035)); c = mix(ramp(noise(8, det=2, seed=5), .55, .57), c, (.12, .078, .04)); c = mix(ramp(noise(10, det=2, seed=9), .60, .62), c, (.018, .02, .015)); g = .8
        if k == 'wetcamo': c = mix(1., c, (.45, .42, .38), 'MULTIPLY'); c = mix(ramp(noise(7, seed=3), .5, .62), c, (.10, .06, .032))
    elif k == 'mudboot':
        c = mix(ramp(noise(22), .4, .56), (.014, .013, .012), (.135, .078, .04)); c = mix(ramp(noise(9, seed=4), .55, .7), c, (.09, .05, .026)); g = .6
    elif k == 'blanket':
        c = mix(ramp(noise(5), .3, .7), (.075, .092, .068), (.05, .064, .048)); c = mix(math_('MULTIPLY', ramp(noise(60, det=2), .5, .7), .35), c, (.13, .15, .115)); g = .9
    elif k in ('sleepskin', 'skin'):
        a = N.new('ShaderNodeVertexColor'); a.layer_name = 'tint'; q = N.new('ShaderNodeSeparateColor'); L.new(a.outputs[0], q.inputs[0]); c = mix(math_('MULTIPLY', math_('MULTIPLY', ramp(noise(45), .35, .7), .22), ramp(q.outputs[0], .03, .12)), a.outputs[0], (.30, .13, .085)); g = .7   # blood under the skin, not under the hair
    else:
        c = mix(ramp(noise(s[2]), .32, .68), s[0], s[1]); g = s[4]
        if s[3]: c = mix(wear(), c, s[3])
        if s[4] > .55: c = mix(math_('MULTIPLY', ramp(noise(6, seed=13), .52, .72), .5), c, [x * .45 for x in s[1]])
    if g: c = mix(math_('MULTIPLY', math_('SUBTRACT', 1, ao()), g), c, (.022, .02, .016))
    L.new(c, B.inputs['Base Color']); return m
