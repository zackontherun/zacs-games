// Sergeant, in person. Whoever tells the story moves his torch (glare.js); he walks after it and holds it.
import { Vector3, Quaternion, Group, Layers } from 'three'
import { scene, cam } from './gfx'
import { W } from './world'
import { folk, standing, shift, loadFolk } from './folk'
import { glare } from './glare'
import { talker, talk } from './talk'
import { tube, forHut } from './match'
const { sin, cos, max, min, abs, exp, PI, atan2, hypot, random } = Math, V = (x = 0, y = 0, z = 0) => new Vector3(x, y, z)
const near = a => atan2(sin(a), cos(a)), clamp = (x, a, b) => max(a, min(b, x)), LAYER1 = new Layers(); LAYER1.set(1)
/** on: he is here. aim: what his torch is on. face: what he looks at, if that is something else. book: the roll book is under his arm. */
export const sgt = { on: false, x: 0, z: 0, y: 0, yaw: 0, aim: V(), face: null, book: false, torch: true, voice: null, path: [], pace: 1.35, lit: 1, bow: 0, hurt: 0, t: 0, go: 0, phase: 0, turn: 0, nod: 0, mouth: 0, blinkAt: 0, up: 1, onStep: null }
/** Here he is, at once. */
export function bring(x, z, o = {}) { loadFolk(); Object.assign(sgt, { on: true, x, z, y: 0, face: null, book: false, torch: true, path: [], pace: 1.35, lit: 1, bow: 0, hurt: 0, go: 0, up: 1, chase: false, wet: false, low: false, carry: 0 }, o); if (o.yaw == null) sgt.yaw = atan2(sgt.aim.x - x, sgt.aim.z - z); sgt.turn = sgt.nod = 0 }
export function dismiss() { sgt.on = false; sgt.voice = null; sgt.path = []; if (folk.sgt) folk.sgt.root.visible = false; for (const k in kit) kit[k].root.visible = false }
/** Walks through these places, then stays at the last one. */
export const walkTo = (...at) => { sgt.path = at.map(p => V(p[0], 0, p[1])) }
export const arrived = () => !sgt.on || !sgt.path.length
const kit = {}
/** A right-angle torch and the roll book, once for the bunk and once for the hut. */
function things(hut) {
  const k = hut ? 'hut' : 'bunk'; if (kit[k]) return kit[k]
  const root = new Group(), torch = new Group(), book = new Group(), olive = [74, 80, 56], add = (g, m, x = 0, y = 0, z = 0, rx = 0, rz = 0) => { m.position.set(x, y, z); m.rotation.set(rx, 0, rz); g.add(m); return m }
  add(torch, tube([[0, -.085, 0], [0, .055, 0]], .0165, olive, 10)); add(torch, tube([[0, .038, 0], [0, .062, 0]], .0195, olive, 10)); add(torch, tube([[0, 0, 0], [0, .040, 0]], .0205, olive, 12), 0, .046, -.004, PI / 2); add(torch, tube([[0, 0, 0], [0, .003, 0]], .0185, [255, 244, 214], 12), 0, .046, .034, PI / 2)
  for (const [w, h, d, c, z] of [[.150, .215, .004, [40, 52, 44], .008], [.150, .215, .004, [40, 52, 44], -.008], [.144, .207, .012, [214, 206, 186], 0]]) { const m = tube([[0, -h / 2, 0], [0, h / 2, 0]], Math.SQRT1_2, c, 4), s = new Group(); m.rotation.y = PI / 4; s.scale.set(w, 1, d); s.position.z = z; s.add(m); book.add(s) }
  root.add(torch, book); root.traverse(o => { o.frustumCulled = false; o.layers.set(hut ? 1 : 0); if (o.material) { if (hut) forHut(o.material); else o.material.uniforms.probe.value.set(.5, .3, .4) } }); scene.add(root); return kit[k] = { root, torch, book }
}
W.sgt = sgt
const up = V(0, 1, 0), v0 = V(), v1 = V(), v2 = V(), q0 = new Quaternion()
export function stepSarge(dt) {
  const s = sgt, p = folk.sgt; if (!p) return; if (!s.on) { p.root.visible = false; for (const k in kit) kit[k].root.visible = false; glare.hand = null; return }
  s.t += dt; const hut = cam.layers.test(LAYER1), e = r => dt ? 1 - exp(-dt * r) : 1; if (p.hut !== hut || !p.set) { p.place(hut); p.set = true }
  // his feet
  if (s.chase && hypot(glare.x - s.x, glare.z - s.z) > (s.go > .1 ? .06 : .3)) s.path = [v2.set(glare.x, 0, glare.z).clone()]
  let gone = 0, head = null; const goal = s.path[0]
  if (goal && dt) { const dx = goal.x - s.x, dz = goal.z - s.z, d = hypot(dx, dz), step = min(d, s.pace * dt * min(1, .35 + d * 2.4)); if (d < .03) s.path.shift(); else { s.x += dx / d * step; s.z += dz / d * step; gone = step; head = atan2(dx, dz) } }
  const stride = dt ? min(1, gone / dt / .8) : 0; s.go += (stride - s.go) * e(8); const was = Math.floor(s.phase / PI); s.phase += gone * 5.0; if (s.onStep && gone && Math.floor(s.phase / PI) !== was) s.onStep(s.x, s.z)
  // where he looks, and how much of that his feet do for him
  const look = s.face || s.aim, want = atan2(look.x - s.x, look.z - s.z), body = head != null && s.go > .3 ? head + clamp(near(want - head), -.5, .5) : abs(near(want - s.yaw)) > .45 || s.go > .2 ? want : s.yaw; s.yaw += near(body - s.yaw) * e(s.go > .2 ? 7 : 3.4)
  const eye = s.y + 1.70, f = near(want - s.yaw), pitch = atan2(eye - look.y, hypot(look.x - s.x, look.z - s.z)); s.turn += (clamp(f, -1, 1) - s.turn) * e(5); s.nod += (clamp(pitch, -.4, .55) - s.nod) * e(5)
  const S = talk(s.say ||= talker(), s.voice, dt); s.mouth = S.open; s.ache = (s.ache || 0) + ((s.hurt || 0) - (s.ache || 0)) * e(1.6); s.up += ((s.torch ? 1 : 0) - s.up) * e(5); s.bend = (s.bend || 0) + (s.bow - (s.bend || 0)) * e(2.2)
  p.root.visible = true; p.root.position.set(s.x, s.y, s.z); p.root.rotation.set(0, s.yaw, 0); const br = sin(s.t * 1.45), c = cos(s.yaw), n = sin(s.yaw), a = v0.copy(s.aim).sub(v1.set(s.x, s.y + 1.40, s.z)).normalize(), dir = V(a.x * c - a.z * n, a.y, a.x * n + a.z * c)   // the way the light goes, in his own space
  let T = null, B = null
  p.pose(b => {
    // a hand with nothing to do goes behind his back, as on parade
    s.ease = (s.ease || 0) + ((!goal && !s.carry && !s.wet ? 1 : 0) - (s.ease || 0)) * e(1.8)
    standing({ bow: s.bend, turn: s.turn, nod: s.nod * .9 + .008 * br + .085 * S.beat, tilt: .03 * sin(s.t * .9) * S.live + .05 * s.ache, lean: .005 * br, sway: .28 * sin(s.t * .47), go: s.go, phase: s.phase, br, w: .75 * shift(s.t, .4), feet: .45, slouch: -.10, armL: s.book ? null : 'behind', holdL: s.ease * (1 - S.hand), armR: 'behind', holdR: s.ease * (1 - s.up) })(b)
    if (s.up > .01) { const k = s.up * s.up * (3 - 2 * s.up), hang = b.P[b.I.handR].clone(), hold = V(-.215, 1.255 + .006 * br, .30).addScaledVector(V(dir.x, 0, dir.z), .05); hold.y += .02 * sin(s.phase * 2) * s.go; s.lowK = (s.lowK || 0) + ((s.low ? 1 : 0) - (s.lowK || 0)) * e(4); hold.lerp(v2.set(-.26, 1.06, .16), s.lowK); const at = hang.lerp(hold, k); b.arm('R', at, V(-.55, -1, -.25)); const fw = V(dir.x * .25 + .30, .05, .85).normalize(), pal = V(1, -.05, -.35).normalize(); b.palm('R', V(-.06, -1, .1).lerp(fw, k), V(.9, 0, -.25).lerp(pal, k)); b.fingers('R', .28 + .95 * k, .42 + .75 * k, .20 + .80 * k, .22 + .25 * k)
      T = b.P[b.I.handR].clone().addScaledVector(fw, .085).addScaledVector(pal, .035) }
    if (s.carry) for (const [q, x] of [['L', 1], ['R', -1]]) { b.arm(q, V(x * .285, .80 + .012 * sin(s.phase * 2) * s.go, s.carry * .12), V(x * .8, -.3, -.6)); b.palm(q, V(-x * .1, -.5, s.carry), V(-x, -.1, 0)); b.fingers(q, 1.2, 1.3, 1.1, .7) }
    // he talks with the edge of his hand, the way they teach drill
    const chop = s.book || s.carry ? 0 : S.hand * S.hand * (3 - 2 * S.hand) * (1 - .55 * s.ache)
    if (chop > .01) { const rest = b.P[b.I.handL].clone(), at = V(.215, 1.185 - .075 * S.beat - .16 * s.ache, .335 + .045 * S.beat); at.lerp(rest, 1 - chop); b.arm('L', at, V(.75, -1, -.25)); b.palm('L', V(.06, -1, .1).lerp(V(-.20, .16 - .5 * S.beat, 1), chop).normalize(), V(-.9, 0, -.25).lerp(V(-.92, .30 + .5 * s.ache, -.10), chop).normalize()); b.fingers('L', .44 - .30 * chop, .62 - .46 * chop, .30 - .20 * chop, .36 - .1 * chop) }
    if (s.book) { const at = V(.225, 1.12 + .004 * br, .235); b.arm('L', at, V(.6, -1, -.4)); b.palm('L', V(-.55, .12, .80), V(-.55, .80, -.15)); b.fingers('L', .35, .35, .3, .5); B = b.P[b.I.handL].clone().add(V(-.05, .055, .075)) }
  })
  p.root.updateMatrixWorld(); const K = things(hut); for (const k in kit) kit[k].root.visible = kit[k] === K; K.torch.visible = !!T && s.up > .5; K.book.visible = !!B
  if (T) { T.applyMatrix4(p.root.matrixWorld); K.torch.position.copy(T); q0.setFromUnitVectors(v1.set(0, 0, 1), v2.copy(dir).transformDirection(p.root.matrixWorld)); K.torch.quaternion.copy(q0); v2.set(0, .046, .036).multiplyScalar(1).applyQuaternion(q0).add(T); (glare.hand ||= V()).copy(v2); (glare.dir ||= V()).copy(dir).transformDirection(p.root.matrixWorld); if (W.beam?.his) W.beam.at.copy(v2) } else glare.hand = null
  if (B) { K.book.position.copy(B.applyMatrix4(p.root.matrixWorld)); K.book.rotation.set(-.95, s.yaw + PI - .15, .12, 'YXZ') }
  if (s.t > s.blinkAt + .17) s.blinkAt = s.t + 1.8 + random() * 3.6; const bl = s.t > s.blinkAt && s.t < s.blinkAt + .17 ? sin((s.t - s.blinkAt) / .17 * PI) : 0
  p.look.set(max(bl, .16 + .4 * max(0, s.bend)), s.mouth * .95, -.55 + 1.35 * s.ache + .45 * S.beat); p.aim.set(clamp(f - s.turn, -.45, .45), -clamp(pitch - s.nod, -.3, .3)); p.each(u => { u.grin.value = .40 * S.wide - .12 - .50 * s.ache; u.gain.value = (hut ? 1.25 : 1.5) * .30 * s.lit; u.probe.value.set(1.15, .10, .42); u.soaked.value = hut || s.wet ? .38 : .25 })
}
