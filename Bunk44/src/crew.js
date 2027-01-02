// The medic, and the stretcher. Two people to carry it, and nobody gets left.
import { Group, Vector3, Matrix4 } from 'three'
import { scene } from './gfx'
import { folk, standing, shift, kneeling } from './folk'
import { tube, forHut } from './match'
import { talker, talk } from './talk'
const { sin, cos, max, min, abs, PI, SQRT1_2, hypot, atan2 } = Math, V = (x = 0, y = 0, z = 0) => new Vector3(x, y, z), v0 = V()
/** mode: '' nobody, 'kneel' at work, 'carry' at the front end of the stretcher, 'stand'. */
export const medic = { mode: '', x: 0, z: 0, yaw: 0, work: V(0, .34, .50), lit: 1, go: 0, phase: 0, t: 0, talk: 0, voice: null, was: null }
const M = new Matrix4()
let band = null, litter = null
const who = () => folk.men[2]
function armband() {
  const g = new Group(), w = tube([[0, -.040, 0], [0, .040, 0]], .0665, [226, 222, 210], 18); g.add(w)
  for (const [l, x] of [[.046, 0], [.046, 1]]) { const m = tube([[0, -l / 2, 0], [0, l / 2, 0]], .0085, [176, 30, 26], 4); m.rotation.z = x ? PI / 2 : 0; m.position.set(0, 0, .0655); g.add(m) }
  g.traverse(o => { o.layers.set(1); o.frustumCulled = false; if (o.material) { forHut(o.material); o.material.uniforms.gain.value = 1.1 } }); scene.add(g); return g
}
function stretcher() {
  const g = new Group(), pole = x => { const m = tube([[0, -1.16, 0], [0, 1.16, 0]], .0185, [150, 118, 76], 10); m.rotation.x = PI / 2; m.position.x = x; g.add(m) }; pole(-.285); pole(.285)
  const c = new Group(), o = new Group(), m = tube([[0, -.93, 0], [0, .93, 0]], SQRT1_2, [104, 110, 78], 4); m.rotation.y = PI / 4; c.scale.set(.56, 1, .018); c.add(m); o.rotation.x = PI / 2; o.add(c); g.add(o)
  for (const z of [-.72, .72]) for (const x of [-.285, .285]) { const f = tube([[0, -.10, 0], [0, 0, 0]], .010, [60, 62, 64], 8); f.position.set(x, 0, z); g.add(f) }
  g.traverse(o => { o.layers.set(1); o.frustumCulled = false; if (o.material) forHut(o.material) }); scene.add(g); return g
}
/** Army spectacles. Half of every platoon had them. */
function specs(hut) {
  const g = new Group(), ring = x => { for (let i = 0; i < 14; i++) { const a = i / 14 * 2 * PI, m = tube([[0, -.0056, 0], [0, .0056, 0]], .0013, [22, 20, 18], 5); m.position.set(x + .0235 * cos(a), .0195 * sin(a), 0); m.rotation.z = a; g.add(m) } }; ring(-.032); ring(.032)
  const bar = (x, l, rz, ry = 0, z = 0) => { const o = new Group(), m = tube([[0, -l / 2, 0], [0, l / 2, 0]], .0013, [22, 20, 18], 5); m.rotation.z = PI / 2; o.add(m); o.position.set(x, .004, z); o.rotation.y = ry; g.add(o) }; bar(0, .018, 0); for (const s of [-1, 1]) bar(s * .062, .11, 0, PI / 2, -.052)
  g.traverse(o => { o.layers.set(hut ? 1 : 0); o.frustumCulled = false; if (o.material) { if (hut) forHut(o.material); else o.material.uniforms.probe.value.set(.3, .2, .3) } }); scene.add(g); return g
}
const glass = new Map()
function wear(p, hut) { const k = p.root.uuid + hut; if (!glass.has(k)) glass.set(k, specs(hut)); const g = glass.get(k), b = p.b, q = b.W[b.I.head], e = V().copy(b.P[b.I.eyeL]).add(b.P[b.I.eyeR]).multiplyScalar(.5).add(v0.set(0, -.002, .034).applyQuaternion(q)); g.visible = true; p.root.updateMatrixWorld(); g.position.copy(e).applyMatrix4(p.root.matrixWorld); g.quaternion.copy(p.root.quaternion).multiply(q); g.scale.setScalar(p.size) }
/** The others, when somebody has woken them up. Each one: { i, x, z, to: [x, z], face: where he looks, lit } */
export let others = []
export function gather(list) { disperse(); others = list.map(o => ({ go: 0, phase: 0, t: o.i * 2.1, yaw: 0, pace: 1.1, lit: 1, bow: .1, ...o, p: folk.men[o.i] })).filter(o => o.p) }
export function disperse() { for (const o of others) o.p.root.visible = false; for (const g of glass.values()) g.visible = false; others = [] }
function stepOthers(dt) {
  for (const s of others) {
    const p = s.p; if (p.hut) p.place(false); s.t += dt; const e = r => dt ? 1 - Math.exp(-dt * r) : 1; let gone = 0, head = null
    if (s.to && dt) { const dx = s.to[0] - s.x, dz = s.to[1] - s.z, d = hypot(dx, dz), k = min(d, s.pace * dt); if (d < .04) s.to = null; else { s.x += dx / d * k; s.z += dz / d * k; gone = k; head = s.back ? null : atan2(dx, dz) } }
    s.go += ((gone && dt ? min(1, gone / dt / .8) : 0) - s.go) * e(8); s.phase += gone * 5.4; const want = s.face ? atan2(s.face.x - s.x, s.face.z - s.z) : s.yaw, body = head ?? want; s.yaw += atan2(sin(body - s.yaw), cos(body - s.yaw)) * e(head == null ? 4 : 7)
    const T = talk(s.say ||= talker(), s.voice, dt); p.root.visible = true; p.root.position.set(s.x, 0, s.z); p.root.rotation.set(0, s.yaw, 0); const turn = atan2(sin(want - s.yaw), cos(want - s.yaw))
    p.pose(b => { standing({ bow: s.bow, turn: max(-1, min(1, turn)), nod: .05 + .09 * T.beat, tilt: .05 * sin(s.i * 2.3), lean: .01 * sin(s.t * 1.4), sway: .4 * sin(s.t * .6), go: s.go, phase: s.phase, br: sin(s.t * 1.4), w: shift(s.t, s.i * 1.7), feet: [-.7, .6, .9, -.4, .5][s.i], slouch: [.45, .20, .30, .5, .15][s.i], ...(s.hug && { armL: 'hug', armR: 'hug', holdL: 1 - s.go, holdR: 1 - s.go }) })(b); if (s.hands) for (const [q, x] of [['L', 1], ['R', -1]]) { b.arm(q, V(x * .13, 1.24, .26), V(x, -.8, -.1)); b.palm(q, V(-x * .2, .8, .3), V(0, .1, 1)); b.fingers(q, .2, .3, .1, .3) } })
    p.look.set(s.wide ? 0 : .22, s.wide ? .7 : T.open * .9, s.wide ? .6 : .5 * T.beat); p.aim.set(0, 0); p.each(u => { u.grin.value = .4 * T.wide; u.gain.value = .40 * s.lit; u.probe.value.set(1.0, .10, .40); u.soaked.value = s.wet || 0; u.dead.value = 0; u.shine.value = 0 }); if (s.specs) wear(p, false)
  }
}
/** Where the stretcher is, or null. yaw: the way the front end points. */
export function setLitter(at) { if (!at && !litter) return; litter ||= stretcher(); litter.visible = !!at; if (at) { litter.position.set(at.x, at.y, at.z); litter.rotation.set(at.pitch || 0, at.yaw, 0, 'YXZ') } }
export function away() { medic.mode = ''; for (const g of glass.values()) g.visible = false; medic.voice = null; if (who()) who().root.visible = false; if (band) band.visible = false; setLitter(null) }
export function stepCrew(dt) {
  if (others.length) stepOthers(dt)
  const s = medic, p = who(); if (!p) return; if (!s.mode) { if (band?.visible) away(); return }
  s.t += dt; if (!p.hut) p.place(true); const e = r => dt ? 1 - Math.exp(-dt * r) : 1, gone = s.was && dt ? hypot(s.x - s.was[0], s.z - s.was[1]) : 0; s.was = [s.x, s.z]; s.go += ((gone && dt ? min(1, gone / dt / .7) : 0) - s.go) * e(7); s.phase += gone * 5.4
  const T = talk(s.say ||= talker(), s.voice, dt)
  p.root.visible = true; p.root.position.set(s.x, 0, s.z); p.root.rotation.set(0, s.yaw, 0)
  p.pose(b => { if (s.mode === 'kneel') return kneeling({ t: s.t, work: s.work, nod: -.12 + (s.up || 0) + .05 * T.beat, turn: s.turn || 0 })(b)
    standing({ bow: .10, lean: .05 * s.go, sway: .3 * sin(s.t * .6), go: s.go, phase: s.phase, br: sin(s.t * 1.6), w: shift(s.t, 2), feet: .5, slouch: .2 })(b); if (s.mode === 'carry') for (const [q, x] of [['L', 1], ['R', -1]]) { b.arm(q, V(x * .285, .80 + .012 * sin(s.phase * 2) * s.go, -.12), V(x * .8, -.3, -.6)); b.palm(q, V(-x * .1, -.6, -.5), V(-x, -.1, 0)); b.fingers(q, 1.2, 1.3, 1.1, .7) } })
  p.root.updateMatrixWorld(); p.look.set(.16, T.open * .9, .5 * T.beat); p.aim.set(0, 0); p.each(u => { u.grin.value = .4 * T.wide; u.gain.value = .42 * s.lit; u.probe.value.set(.9, .12, .36); u.soaked.value = .9 })
  wear(p, true); band ||= armband(); band.visible = true; const a = p.b.P[p.b.I.armL].clone(), c = p.b.P[p.b.I.foreL].clone(), d = c.sub(a); band.position.copy(a).addScaledVector(d, .46).applyMatrix4(p.root.matrixWorld); d.normalize().transformDirection(p.root.matrixWorld)
  // the cross faces outwards, away from his ribs
  const out = v0.set(1, .15, .35).transformDirection(p.root.matrixWorld), y = d, z = out.addScaledVector(y, -out.dot(y)).normalize(), x = V().crossVectors(y, z); band.matrixAutoUpdate = true; band.quaternion.setFromRotationMatrix(M.makeBasis(x, y, z))
}
