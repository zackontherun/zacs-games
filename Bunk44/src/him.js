// Whoever is in Ravi's bed. He is only ever moved while nobody is looking at him, and he never stops facing you.
import { Vector3, Matrix4 } from 'three'
import { scene, cam, obj } from './gfx'
import { fig, V, W } from './world'
import { recruit } from './hut'
import { coverAt } from './touch'
import { P } from './props'
import { cast, folk, loadFolk } from './folk'
import { talker, talk } from './talk'
const { atan2, hypot, max, min, abs, exp, sin, PI, random } = Math
const clamp = (x, a, b) => max(a, min(b, x)), near = a => { a %= 2 * PI; return a > PI ? a - 2 * PI : a < -PI ? a + 2 * PI : a }
/** state: gone, lie, sit, stand. eyes: 1 open, 0 shut. follow: whether he keeps his face to the camera. boy: Ravi's face, or the other one. */
export const him = { state: 'gone', x: 0, z: 0, yaw: 0, eyes: 1, lids: 0, follow: true, boy: false, voice: null, mouth: 0, turned: 0, turn: 0, unseen: 0, ok: false, at: V(0, 0, 0) }
let sit, lie
/** How the night has changed him: dead 0 to 1 sinks the face, shine lights the eyes. A scene may set its own on top. */
export const mood = him.mood = { dead: 0, shine: 0 }
const newFolk = () => cast.on && folk.ok
const E0 = V(.21935, .70285, .2398)   // between his eyes, in the pose he was scanned in
const FRONT = atan2(.727, .687)       // which way that pose faces
async function fitted() {
  const m = await recruit('sit'); m.traverse(o => { o.layers.set(0); o.frustumCulled = false }); const M = m.material; delete M.defines.HUT; delete M.defines.HFIG; M.defines.BUNKED = 1
  M.uniforms.live.value = 1; M.uniforms.probe.value.set(.10, .10, .42); M.needsUpdate = true; m.visible = false; scene.add(m); return m
}
export async function loadHim() {
  if (him.ok) return true; await loadFolk(); sit = await fitted(); lie = await fitted()
  // only his head shows above the blanket
  const g = lie.geometry, p = g.attributes.position, I = g.index.array, keep = []
  for (let t = 0; t < I.length; t += 3) { const y = (p.getY(I[t]) + p.getY(I[t + 1]) + p.getY(I[t + 2])) / 3, d = hypot(p.getX(I[t]) - .17, p.getY(I[t]) - .70, p.getZ(I[t]) - .19); if (y > .585 && d < .25) keep.push(I[t], I[t + 1], I[t + 2]) }
  g.setIndex(island(p, keep)); lie.children.forEach(c => { c.visible = false }); return him.ok = true
}
/** Only what is joined to his face: not the hand he had up, not loose bits of collar. */
function island(p, I) {
  const id = new Map(), up = [], of = i => { const k = [p.getX(i), p.getY(i), p.getZ(i)].map(v => Math.round(v * 2e3)).join(); if (!id.has(k)) { id.set(k, up.length); up.push(up.length) } return id.get(k) }, root = a => { while (up[a] !== a) a = up[a] = up[up[a]]; return a }
  const V3 = I.map(of); for (let t = 0; t < V3.length; t += 3) { up[root(V3[t])] = root(V3[t + 1]); up[root(V3[t + 1])] = root(V3[t + 2]) }
  let best = 0, d = 9; for (let t = 0; t < I.length; t++) { const r = hypot(p.getX(I[t]) - E0.x, p.getY(I[t]) - E0.y, p.getZ(I[t]) - E0.z); if (r < d) { d = r; best = root(V3[t]) } }
  const out = []; for (let t = 0; t < I.length; t += 3) if (root(V3[t]) === best) out.push(I[t], I[t + 1], I[t + 2]); return out
}
/** Lying on his back with the crown of his head to the wall. k: how far the face has rolled towards the room. */
const M1 = new Matrix4(), M2 = new Matrix4(), M3 = new Matrix4(), PILLOW = V(2.60, .775, 2.49)
function pillow(k) {
  const sx = V(.684, .092, -.724).normalize(), up = V(.727, 0, .687).cross(sx).normalize(), fz = sx.clone().cross(up)
  const z = V(-.16 - .30 * k, .98 - .62 * k, -.10 - .80 * k).normalize(), y0 = V(1, .20, 0), x = y0.cross(z).normalize(), y = z.clone().cross(x).normalize()
  him.pillow = { m: M3.makeBasis(x, y, z), at: PILLOW }; lie.quaternion.setFromRotationMatrix(M2.makeBasis(x, y, z).multiply(M1.makeBasis(sx, up, fz).invert())); lie.position.set(2.60, .775, 2.49).sub(E0.clone().applyQuaternion(lie.quaternion))
}
/** Cloth can't sink into a mattress: lift what does, once, and ease it in from the edge. */
function smooth(o) {
  if (o.userData.smooth) return; o.userData.smooth = true; const p = o.geometry.attributes.position, top = P.stain.position.y + .012, inside = z => min(1, max(0, (.455 - abs(z - 2.55)) / .03))
  for (let i = 0; i < p.count; i++) { const y = o.position.y + o.scale.y * p.getY(i), k = inside(o.position.z + p.getZ(i)); if (k > 0 && y < top && y > top - .14) p.setY(i, p.getY(i) + k * (top - y) / o.scale.y) }
  p.needsUpdate = true
}
/** The bed under him: a shape up to the chin, or the blanket thrown to the foot. */
function linen() {
  const s = him.state, o = obj.ravishape; obj.ravicover.visible = obj.kitbag.visible = false; o.visible = s === 'lie'; obj.ravioff.visible = s !== 'lie'; P.stain.visible = s !== 'lie'
  if (s === 'lie') { coverAt(o, .235); o.scale.y = .8; o.position.y = .51; smooth(o) }
}
export function put(state, o = {}) {
  Object.assign(him, { state, mark: null, ease: 0, air: null, boy: false, follow: true, eyes: 1, turned: 0, stare: 0, rub: 0, ear: 0, smile: 0, gain: .5, bright: 0, dead: null, shine: null }, state === 'sit' ? { x: 1.55, z: 1.88 } : state === 'lie' ? { x: 2.6, z: 2.5 } : {}, o)
  him.lids = 1 - him.eyes; him.turn = him.turned; if (him.ok) { linen(); if (state === 'sit') { sit.rotation.y = him.yaw = atan2(cam.position.x - him.x, cam.position.z - him.z) - FRONT; him.face = him.yaw + FRONT } if (state === 'stand' && o.yaw == null) him.yaw = toCam() } P.boots.visible = state === 'lie'
  him.unseen = 0; stepHim(0)
}
// ---- the blanket over his chest -----------------------------------------------
const chestOf = V(0, 0, 0), CH = { k: 0, was: -1 }
/** The cloth over his ribs rises with the breath you can hear, and lies still for as long as he is listening. him.air: when this breath began, or null. */
function breathe(dt) {
  const o = obj.ravishape, g = o.geometry, p = g.attributes.position; if (!CH.i) {
    CH.i = []; o.updateMatrixWorld(); const v = V(0, 0, 0); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld); const a = (v.x - 2.18) / .26, b = (v.z - 2.52) / .24, w = exp(-(a * a + b * b)) * min(1, max(0, (v.y - .56) / .10)); if (w > .03) CH.i.push([i, p.getX(i), p.getY(i), p.getZ(i), w]) }
  }
  const t = him.air == null ? null : him.time - him.air, L = 5.3, u = t == null ? 0 : (t % L) / L, to = t == null ? CH.hold ?? .35 : u < .38 ? .5 - .5 * Math.cos(u / .38 * PI) : .5 + .5 * Math.cos((u - .38) / .62 * PI); CH.k += (to - CH.k) * (1 - exp(-dt * (t == null ? 7 : 9))); if (t != null) CH.hold = CH.k
  if (abs(CH.k - CH.was) < .002) return; CH.was = CH.k; const n = g.attributes.normal, tuck = .034 * CH.k
  for (const [i, x, y, z, w] of CH.i) p.setXYZ(i, x, y + tuck * w, z); p.needsUpdate = true
  // the cot under him gives a little
  o.rotation.z = .0016 * (CH.k - .5)
}
const toCam = () => atan2(cam.position.x - him.x, cam.position.z - him.z)
him.breathK = () => CH.k
export const headAt = () => him.state === 'stand' ? V(him.x + sin(him.yaw) * .10, him.boy ? 1.50 : newFolk() ? 1.56 : 1.45, him.z + Math.cos(him.yaw) * .10) : him.state === 'sit' && newFolk() ? V(him.x - .10, 1.235, him.z) : him.state === 'sit' ? (sit.updateMatrixWorld(), E0.clone().applyMatrix4(sit.matrixWorld)) : V(2.60, .82, 2.49)
const f = new Vector3(), d = new Vector3()
/** Is any of him on the screen? wide: also count somebody just past the edge. */
export function seen(wide = 1.12) {
  if (him.state === 'gone') return false; f.set(0, 0, -1).applyQuaternion(cam.quaternion); const h = headAt(); d.copy(h).sub(cam.position)
  const dist = d.length(), side = Math.atan(.42 / dist), half = Math.atan(Math.tan(cam.fov * PI / 360) * cam.aspect), yaw = abs(near(atan2(d.x, d.z) - atan2(f.x, f.z)))
  return yaw < half * wide + side
}
export function stepHim(dt) {
  if (!him.ok || W.stay) return; const s = him.state
  him.unseen = seen() ? 0 : him.unseen + dt; him.time = (him.time || 0) + dt
  sit.visible = s === 'sit' && !newFolk(); lie.visible = s === 'lie' && !newFolk(); fig.ravi.on = s === 'stand' && !him.boy; fig.it.on = s === 'stand' && him.boy
  // he blinks like anybody. When he is staring he does not
  if (!him.stare && him.eyes && him.time > (him.blinkAt || 0)) him.blinkAt = him.time + 2.4 + random() * 3.5
  const b = him.stare ? 9 : him.time - (him.blinkAt || 0) + .2, blink = b > 0 && b < .2 ? sin(b / .2 * PI) : 0
  if (s === 'lie') breathe(dt)
  him.lids += (1 - him.eyes - him.lids) * (1 - exp(-dt * 9)); him.mouth = talk(him.say ||= talker(), him.voice, dt, 1).open
  if (s === 'sit' || s === 'lie') {
    const u = (s === 'sit' ? sit : lie).material.uniforms, x = u.expression.value; x[0] = him.lidsNow = max(him.lids, blink); x[1] = him.mouth; x[2] = .12 * him.mouth; x[3] = 0
    if (s === 'sit') {
      sit.position.set(him.x, .565, him.z); const want = him.follow ? near(toCam() - FRONT - sit.rotation.y) : 0; if (abs(want) > .75) sit.rotation.y += (want - Math.sign(want) * .75) * (1 - exp(-dt * 1.2))
      const h = headAt(), pitch = atan2(cam.position.y - h.y, hypot(cam.position.x - h.x, cam.position.z - h.z)), g = u.gaze.value, k = dt ? 1 - exp(-dt * (him.stare ? 7 : 2.6)) : 1
      g[0] += (clamp(him.follow ? want : him.glance || 0, -.8, .8) - g[0]) * k; g[1] += (clamp(him.follow ? -pitch * .8 : .22, -.4, .4) + .05 * him.mouth - g[1]) * k; u.gesture.value[0] = -.62 + .02 * sin(him.time * 1.3); u.gesture.value[2] = .02 * sin(him.time * .9)
    } else { him.turn += (him.turned - him.turn) * (1 - exp(-dt * 2)); pillow(him.turn) }
  }
  if (s === 'stand') {
    P.passing = !!him.to && him.x < -1.6; if (him.to) { const dx = him.to[0] - him.x, dz = him.to[1] - him.z, r = hypot(dx, dz), m = min(r, dt * (him.speed || .55)); if (r > .01) { him.x += dx / r * m; him.z += dz / r * m; him.stride = (him.stride || 0) + m; him.yaw += near(atan2(dx, dz) - him.yaw) * (1 - exp(-dt * 6)); if (him.stride > .42) { him.stride = 0; him.onStep?.() } } else { him.to = null; him.arrived?.() } }
    else if (him.follow) him.yaw += near(toCam() - him.yaw) * (1 - exp(-dt * (him.stare ? 5 : 1.6)))
    const g = him.boy ? fig.it : fig.ravi; Object.assign(g, { x: him.x, z: him.z, yaw: him.yaw, y: him.y || 0, lit: 1.0, warm: 0, rx: (him.stoop || 0) * Math.cos(him.yaw), rz: -(him.stoop || 0) * sin(him.yaw), gain: him.boy ? him.bright || .24 : him.gain || .50 }); if (him.boy) Object.assign(g, { dead: him.dead ?? 0, shine: him.shine ?? mood.shine })
  }
}
export function goneHim() { Object.assign(him, { state: 'gone', mark: null, ease: 0, to: null, voice: null, stare: 0, rub: 0, boy: false, stoop: 0 }); if (him.ok) stepHim(0) }
/** Walks somewhere, in wet boots. */
export const walkHim = (x, z, speed = .55) => new Promise(ok => { him.speed = speed; him.to = [x, z]; him.arrived = () => { him.arrived = null; ok() } })
