// Going back. The range road, the boy beside the hut, and Ravi under the telephone.
import { folk } from './folk'
import { Mesh, Group, CylinderGeometry, Object3D, Matrix4, BufferGeometry, BufferAttribute } from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { U, cam, obj, scene, quad, flatMat, geometry, mat, tinted } from './gfx'
import { H, show, pose, warm, loadHutNow, chest, offer, turnHand } from './hut'
import { W, V as V3, hitBox, fig, nearest, across } from './world'
import { rig, ST, reset as resetRig, turnTo, go, smooth } from './rig'
import { play, level, hush, dread } from './audio'
import { clock, wait, until } from './clock'
import { G, saved } from './state'
import { memory, caption, tip, untip, guideTo, holding, missed, titleCard, eyes, choose, answer } from './ui'
import { reach, drop, hand } from './hand'
import { fist, forHut, footOf, wayOf } from './match'
import { addTargets, buzz } from './touch'
import { speak, sergeant } from './speech'
import { glare } from './glare'
import { gagHand, clasp } from './hand'
import { tube } from './match'
import { flatMat as plain } from './gfx'
import { sgt, bring, dismiss, walkTo } from './sarge'
import { boy, resetBoy } from './boy'
import { leave as leaveHut } from './range'
import { medic, setLitter, away } from './crew'
const { random, hypot, atan2, sin, cos, max, min, abs, PI } = Math
/** What the player can do right now. */
export const R = { walk: false, hold: false, held: false, step: 0, on: false }
const BOY = [-.35, -3.3], RAVI = V3(.43, .40, .97), HAND = V3(.47, .24, .98), PATH = ['road0', 'road1', 'road2', 'road3', 'road4', 'road5']
Object.assign(ST, {
  road0: { p: [-9.6, 1.55, -5.3], at: [-.6, 1.15, -2.9], look: [9, .9, 1], hut: 1 }, road1: { p: [-7.5, 1.55, -5.0], at: [-.6, 1.15, -2.9], look: [9, .9, 1], hut: 1 },
  road2: { p: [-5.5, 1.55, -4.75], at: [-.5, 1.12, -3.0], look: [9, .9, 1], hut: 1 }, road3: { p: [-3.8, 1.55, -4.5], at: [-.4, 1.12, -3.2], look: [9, .9, 1], hut: 1 },
  road4: { p: [-2.35, 1.55, -4.2], at: [-.35, 1.18, -3.28], look: [9, .9, 1], hut: 1 }, road5: { p: [-1.32, 1.55, -3.92], at: [-.35, 1.30, -3.3], look: [9, .9, 1], hut: 1 },
  within: { p: [.55, 1.42, -2.05], at: [.42, .62, 1.0], look: [.9, .6, .6], hut: 1 },
  kneel: { p: [.66, .80, .10], at: [.42, .40, .98], look: [.7, .6, .6], hut: 1, mid: [.95, 1.2, -.9] },
  face: { p: [.52, .80, .27], at: [.43, .54, 1.0], look: [.5, .4, .4], hut: 1 },
  asks: { p: [.56, .92, .30], at: [.74, 1.34, -1.7], look: [.6, .4, .4], hut: 1 },   // over his shoulder, at whoever is asking
  palm: { p: [.55, .80, .40], at: [.548, .572, .64], look: [.3, .3, .3], hut: 1, fov: 44 },
  other: { p: [-.36, .64, .98], at: [.05, .06, .99], look: [.5, .5, .5], hut: 1 },
  drain: { p: [3.36, .92, -2.50], at: [4.20, -.72, -1.86], look: [.8, .35, .5], hut: 1, mid: [-.6, 1.5, -4.6] },
  inside: { p: [.62, 1.50, -.30], at: [.45, .78, 1.35], look: [9, 1, 1], hut: 1, mid: [-.2, 1.5, -2.6] },   // in front of the telephone
  sure: { p: [0, 1, 0], at: [0, 1, 1], look: [9, 1, 1], hut: 1 },
  lost: { p: [-1.05, 1.50, -4.25], at: [.9, 1.2, -3.2], look: [9, 1, 1], hut: 1 },   // out of the drain, with no torch
  outside: { p: [.62, 1.45, -1.15], at: [-1.6, 1.12, -3.9], look: [.7, .4, .4], hut: 1 },
  ridePalm: { p: [60, 1.18, 0], at: [60.005, 1.056, -.30], look: [.17, .15, .16], hut: 1, fov: 45 },
  jeep: { p: [60, 1.18, 0], at: [60.05, 1.10, -1.2], look: [.75, .3, .35], hut: 1 }
})
// Alive, he isn't under the telephone. He saw the headlights and crawled out to meet them, and got as far as the sandbags.
// Everything around him was laid out for the floor of the hut, so it is carried over whole: turned a quarter, and set down against the bags.
const FROM = [.42, 1.25], TO = [-1.40, -2.38], over = v => { const x = v.x - FROM[0], z = v.z - FROM[1]; v.x = TO[0] - z; v.z = TO[1] + x; return v }
over.turn = -PI / 2
const X = (x, y, z) => { const v = V3(x, y, z); return G.late ? v : over(v) }, HOME = {}
// outside there is room for two people on their knees, so you see both
const WIDE = { kneel: { p: [.50, 1.02, -.28], at: [.62, .46, .92] }, face: { p: [.40, .95, -.12], at: [.56, .55, 1.0] } }
for (const k of ['within', 'kneel', 'face', 'asks', 'palm']) HOME[k] = { ...ST[k] }
function place() {
  const t = a => a && X(...a).toArray(); for (const k in HOME) { const h = { ...HOME[k], ...(G.late ? {} : WIDE[k]) }; Object.assign(ST[k], { p: t(h.p), at: t(h.at), mid: t(h.mid) }) }
  H.moved = G.late ? null : over; RAVI.copy(X(.43, .40, .97)); HAND.copy(X(.47, .24, .98))
}
const mud = () => H.on && play('mud' + (R.foot = ((R.foot || 0) + 1) % 3), { at: [rig.p.x, .05, rig.p.z], g: .9 })
const lee = async (n, gap = .35) => { const h = await speak(n, 'You', { via: 'head', g: 1 }, gap); await wait(h.len + gap) }
const flash = (g, thunder = true) => { W.flash = g; wait(.10).then(() => { W.flash = g * .7 }); wait(.22).then(() => { W.flash = max(W.flash, g * .9) }); if (thunder) play('thunder' + (random() < .5 ? 0 : 1), { at: [4, 6, -14], g: .35 + g * .3, delay: 1.2 - min(1, g) * .5, ref: 6 }) }
const facing = (x, z, k = .9) => { const y = rig.yaw + rig.ox; return cos(y - atan2(-(x - rig.p.x), -(z - rig.p.z))) > k }

// ---- the plank ------------------------------------------------------------
let wood = null
/** One board is gone. The other hangs off the far bank with its end in the water. */
export function plank(broken) {
  const g = obj.staticE.geometry, p = g.attributes.position, k = g.attributes.prop
  if (!wood) { wood = { p: p.array.slice(), i: [] }; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); if (x > 3.2 && x < 5.1 && y > .012 && y < .085 && k.getZ(i) > .55 && k.getZ(i) < .65 && z > -2.56 && z < -1.94) wood.i.push(i) } }
  for (const i of wood.i) {
    const x = wood.p[i * 3], y = wood.p[i * 3 + 1], z = wood.p[i * 3 + 2]
    if (!broken) p.setXYZ(i, x, y, z); else if (z > -2.255) p.setXYZ(i, 4.9, -.6, -2.2)
    else { const a = .62, X = x - 4.98, Y = y - .05; p.setXYZ(i, 4.98 + X * cos(a) - Y * sin(a), .05 + X * sin(a) + Y * cos(a), z + .10 * X) }
  }
  p.needsUpdate = true
}

// ---- the torch, in his hand -------------------------------------------------
export const lamp = on => { W.torch = W.torchOn = on; H.own = on; H.beamTo = on ? 1.75 : 0; for (const o of [obj.torch, ...obj.torch.children]) on ? o.layers.enable(1) : o.layers.disable(1); W.leftHand?.layers[on ? 'enable' : 'disable'](1) }
const night = o => { Object.assign(W.T, { lamp: 0, corr: 0, moon: .34, tube: 0, spill: .16, amb: .85, ...o }); Object.assign(W.L, W.T) }

// ---- what he was taken for ---------------------------------------------------
let bags = null
/** Four of the real sandbags from the wall beside the road, lifted out of it one at a time and laid over him. */
function heap(on) {
  if (!bags) { if (!on) return; bags = new Group()
    const g = obj.staticD.geometry, p = g.attributes.position, ix = g.index.array, up = new Map(), at = new Map(), tris = [], root = v => { while (up.get(v) !== v) v = up.get(v); return v }
    const key = i => { const k = [p.getX(i), p.getY(i), p.getZ(i)].map(v => v.toFixed(3)).join(); if (!at.has(k)) at.set(k, i); return at.get(k) }, near = i => p.getX(i) < -1.6 && p.getX(i) > -2.2 && p.getZ(i) < -1.5 && p.getZ(i) > -3.3 && p.getY(i) < .5
    for (let t = 0; t < ix.length; t += 3) { if (!near(ix[t]) || !near(ix[t + 1]) || !near(ix[t + 2])) continue; const q = [key(ix[t]), key(ix[t + 1]), key(ix[t + 2])]; q.forEach(v => up.has(v) || up.set(v, v)); up.set(root(q[1]), root(q[0])); up.set(root(q[2]), root(q[0])); tris.push(t) }
    const mid = new Map(); for (const v of up.keys()) { const r = root(v), m = mid.get(r) || [0, 0, 0, 0]; m[0] += p.getX(v); m[1] += p.getY(v); m[2] += p.getZ(v); m[3]++; mid.set(r, m) }
    // whose middle, how far to move it, and how far to turn it. A knot belongs to the bag whose end it is on
    for (const [cy, cz, x, y, z, turn] of [[.08, -2.13, -.27, 0, .02, 1.63], [.08, -2.56, .25, 0, -.03, 1.45], [.22, -2.33, -.01, 0, 0, 1.80], [.08, -2.99, .05, 0, .33, 1.52]]) {
      const big = [...mid].filter(([, m]) => m[3] > 200).sort((A, B) => hypot(A[1][1] / A[1][3] - cy, A[1][2] / A[1][3] - cz) - hypot(B[1][1] / B[1][3] - cy, B[1][2] / B[1][3] - cz))[0]; if (!big) continue
      const c = big[1].slice(0, 3).map(v => v / big[1][3]), mine = new Set([big[0]]); for (const [r, m] of mid) if (m[3] < 200 && abs(m[1] / m[3] - c[1]) < .05 && abs(m[2] / m[3] - (c[2] - .24)) < .05) mine.add(r)
      const from = new Map(), I = []; for (const t of tris) if (mine.has(root(key(ix[t])))) for (let k = 0; k < 3; k++) { const v = ix[t + k]; if (!from.has(v)) from.set(v, from.size); I.push(from.get(v)) }
      const copy = new BufferGeometry(); for (const [n, a] of Object.entries(g.attributes)) { const arr = new a.array.constructor(from.size * a.itemSize); for (const [v, k] of from) for (let j = 0; j < a.itemSize; j++) arr[k * a.itemSize + j] = a.array[v * a.itemSize + j]; copy.setAttribute(n, new BufferAttribute(arr, a.itemSize, a.normalized)) }
      const q = copy.attributes.position, n = copy.attributes.normal, C = cos(turn), S = sin(turn); for (let k = 0; k < q.count; k++) { const X = q.getX(k) - c[0], Z = q.getZ(k) - c[2]; q.setXYZ(k, X * C + Z * S + x, q.getY(k) + y, Z * C - X * S + z); const a = n.array, w = n.itemSize, nx = a[k * w], nz = a[k * w + 2]; a[k * w] = nx * C + nz * S; a[k * w + 2] = nz * C - nx * S }
      copy.setIndex(I); const o = new Mesh(copy, obj.staticD.material); o.frustumCulled = false; o.layers.set(1); bags.add(o)
    } scene.add(bags) }
  bags.visible = !!on; if (on) bags.position.set(RAVI.x, 0, RAVI.z)
}
/** Late, somebody has shoved the nearest crate out of his way: otherwise he looks like a man at a desk. */
let shoved = null
function shove(on) {
  const g = obj.staticD.geometry, p = g.attributes.position; if (!shoved) { if (!on) return
    const ix = g.index.array, mine = new Set(), inside = i => p.getX(i) > -.42 && p.getX(i) < .38 && p.getZ(i) > -.50 && p.getZ(i) < .27 && p.getY(i) > -.01 && p.getY(i) < .47
    for (let t = 0; t < ix.length; t += 3) { const q = [ix[t], ix[t + 1], ix[t + 2]]; if (q.every(inside) && q.some(i => p.getY(i) > .02)) q.forEach(i => mine.add(i)) }
    shoved = { on: false, mine: [...mine] } }
  if (shoved.on === !!on) return; shoved.on = !!on; const k = on ? 1 : -1; for (const i of shoved.mine) p.setXYZ(i, p.getX(i) - 1.02 * k, p.getY(i), p.getZ(i) - .30 * k); p.needsUpdate = true
}
// ---- him ---------------------------------------------------------------------
function stand(x, z, yaw, o = {}) { Object.assign(fig.it, { on: true, x, z, yaw, y: 0, lit: 1.3, warm: 0, gain: .34, rx: 0, rz: 0, dead: .8, shine: .7, ...o }); obj.fig_it.layers.enable(1) }
/** Somebody came back for him, and it shows in his face. */
async function softer(to, secs) { const a = fig.it.dead, b = fig.it.shine; for (let t = 0; t < secs && fig.it.on; t += .05) { const k = smooth(min(1, t / secs)); fig.it.dead = a + (to - a) * k; fig.it.shine = b * (1 - .8 * k); await wait(.05) } }
const toYou = () => atan2(rig.p.x - fig.it.x, rig.p.z - fig.it.z)
async function turnHim(yaw, secs) { const a = fig.it.yaw, d = Math.atan2(sin(yaw - a), cos(yaw - a)); for (let t = 0; t < secs; t += .03) { fig.it.yaw = a + d * smooth(t / secs); await wait(.03) } fig.it.yaw = a + d }
/** Where his left arm has to go, in his own space, to point at a place. */
function aimAt(p) { const d = p.clone().sub(V3(fig.it.x, 1.3, fig.it.z)).normalize(), c = cos(fig.it.yaw), s = sin(fig.it.yaw); boy.aim.set(d.x * c - d.z * s, d.y, d.x * s + d.z * c) }

const knuckles = () => [.06, 0, -.10].map(k => fist.at.clone().addScaledVector(fist.arm, -k))
/** Where the hand he can take really is, tonight. */
const hisHand = () => { const p = folk.ravi; if (!p?.root.visible) return HAND; const at = k => p.b.P[p.b.I[k]].clone().applyMatrix4(p.root.matrixWorld); return at('handL').lerp(at('fina' + 'L'), .8) }
const onHand = (chain, x, y, least = 80) => saved.assist || nearest(x, y, chain) < max(least, min(140, across(chain[0], .10))) ? .001 : null
addTargets([
  { id: 'onward', when: () => H.on && (R.walk || R.going), hit: r => { const d = r.direction, x = fig.it.x - rig.p.x, z = fig.it.z - rig.p.z; return (d.x * x + d.z * z) / (hypot(d.x, d.z) * hypot(x, z) || 1) > .30 ? .5 : null }, tap: () => { if (R.walk) R.tapped = true; else R.early = true } },
  { id: 'toRavi', when: () => H.on && R.see, hit: () => .5, tap: () => { R.tapped = true } },
  // his hand, with room for a thumb. Anywhere else points at it again
  { id: 'takeHand', exact: true, when: () => H.on && R.take, hit: (r, x, y) => onHand([hisHand()], x, y) ?? lenient(), tap: () => { R.tapped = true } },
  // in the dark: towards the breathing, or not
  { id: 'listen', when: () => H.on && R.listen, hit: () => .5, tap: (...a) => { R.tapped = true } },
  { id: 'feel', when: () => H.on && R.feel, hit: () => .5, tap: () => { R.tapped = true } },
  { id: 'tear', when: () => H.on && !!R.tear, hit: () => 0, grab: p => {
    const s = R.tear; let done = false
    const pull = k => { if (done && k === 1 || R.tear !== s || clock.now - s.start < .4) return; if (k === 1) done = true; s.hits += k; s.slip = min(1.4, s.slip + .9 * k); play('cloth', { via: 'head', g: .8 + .3 * k, rate: 1.2 }); buzz(k === 1 ? 30 : 12); if (saved.sway) rig.jolt = .3 * k }
    return { move(x, y) { if (hypot(x - p.x0, y - p.y0) > 60) pull(1) }, up(q) { if (!done && !q.moved) pull(saved.assist ? .5 : .34) } }
  } },
  // the last swipe often lands after his hand is gone. It isn't a look at the sky
  { id: 'calm', when: () => H.on && clock.now < R.calm, hit: (r, x, y) => R.keep && onHand([hisHand()], x, y, 130) ? null : 0, grab: () => ({ move() {}, up() {} }) },
  // in the dark, with the view shaking: a wider touch than in the light
  { id: 'keepHand', exact: true, when: () => H.on && R.keep, hit: (r, x, y) => onHand([hisHand()], x, y, 130), grab: () => { R.held = saved.assist ? !R.held : true; return { move() {}, up() { if (!saved.assist) R.held = false } } } },
  { id: 'holdHand', exact: true, when: () => H.on && R.hold, hit: (r, x, y) => onHand(knuckles(), x, y), grab: () => { R.held = saved.assist ? !R.held : true; return { move() {}, up() { if (!saved.assist) R.held = false } } } },
  { id: 'openHand', exact: true, when: () => H.on && R.open, hit: (r, x, y) => onHand(knuckles(), x, y) ?? lenient(), tap: () => { R.tapped = true } },
  { id: 'offHand', when: () => H.on && (R.take || R.open || (R.hold || R.keep) && !R.held), hit: () => .9, tap: () => { buzz(6); missed() } }
])

/** Hafiz, very small, out of a receiver hanging in the hut. The words are written twice, and after that he is only a voice. */
async function hafiz() { let i = 0; while (R.on && !R.found) { const n = G.late ? 'z_late' : i % 3 === 1 ? 'z_stay' : 'z_talk'; if (!R.quiet) { const far = hypot(rig.p.x - .45, rig.p.z - 1), loud = far < 7.5; play(n, { at: [.45, .3, .95], g: i < 2 ? 2.2 : 1.3, ref: 1.1, roll: .75, lp: 2600, wet: .2 }); if (loud && i < 2) caption(G.late ? 'Ravi? Ravi, can you hear me?' : n === 'z_stay' ? 'Ravi, answer me! They’re coming!' : 'Ravi. Ravi, talk to me.', far < 6.5 ? 'Hafiz, from the telephone' : 'Hafiz, from the telephone in the hut', 2.6, 1); if (loud) i++ } await wait((i < 2 ? 6.5 : 10) + random() * 3) } }
/** Sergeant is a few steps behind, with his torch on the road. */
async function follow() { while (R.on && !R.beside && !R.alone) { sgt.aim.set(rig.p.x + 2.5, .7, rig.p.z + .6); const f = V3(rig.p.x + 1, 0, rig.p.z - .3).sub(V3(-.5, 0, -3)).normalize(), t = rig.p.clone().add(V3(-3.1, 0, -.55)); glare.x += (t.x - glare.x) * .03; glare.z += (t.z - glare.z) * .03; glare.y = 1.42 + .05 * sin(clock.now * 5); if (!R.looked && R.step > 0 && facing(glare.x, glare.z, .82)) { R.looked = true; memory('This time I looked behind me. Sergeant was really there.', 3) } await wait(.03) } }

export async function rescue(from = 0) {
  for (const k in R) delete R[k]; Object.assign(R, { step: 0, on: true }); G.phase = 'rescue'; G.busy = true
  if (U.shut.value < .9) await eyes(1, .6)
  hush(.35, .4); level('fan', 0, .2); let ok = null; loadHutNow().then(v => { ok = v ? 'yes' : 'no' })
  if (from === 'jeep') await titleCard('', 'The Land Rover', 1.2)
  else { place(); drive(2); await titleCard(G.late ? '0035' : '0005', G.late ? 'The Land Rover got us to the range. A tree was lying across the road, so we ran the rest. Hafiz was still calling Ravi’s name.' : 'The Land Rover got us to the range. A tree was lying across the road, so we ran the rest. Hafiz was still talking to Ravi on the phone.', 4.6) }
  await until(() => ok, 14); if (ok !== 'yes') { R.on = false; await memory(G.late ? 'We found Ravi under the phone. We were too late.' : 'We found Ravi under the phone. He was still breathing.', 4); return }
  H.cold = !!G.late; shove(G.late); tinted(hand.mesh.material); warm(); show(true); Object.assign(H, { extra: false, near: false, box: false, boxK: 0, flame: 0, flameTo: 0, ember: 0, emberTo: 0, beam: 0, beamTo: 0, rain: 1, handset: false, torch: false, morning: false, stick: 0, expo: 2.7, medicOn: 0 }); pose('slump'); night(); plank(true); resetBoy(); W.stay = true
  // A replay starts inside the vehicle, with no carry-over from the search.
  if (from === 'jeep') {
    R.step = from
    level('rain', 1.7, .8); level('night', .7, 1)
    await jeep()
    if (R.on) { R.on = false; finishUp() }
    return
  }
  resetRig(PATH[from] || PATH[0]); R.step = from; stand(...BOY, .25); boy.bow = boy.bowTo = 1; if (!from) fig.it.on = false; if (!G.late && typeof from !== 'string') { pose(''); heap(true) } lamp(true); rig.onStep = mud
  level('zinc', .12, .6); level('water', 1.2, .8); level('rain', 1.7, .8); level('rainOut', 1.2, .8); level('night', .7, 1)
  Object.assign(glare, { on: true, x: rig.p.x - 3, y: 1.45, z: rig.p.z - .6 }); play('clack', { at: [-11.5, .8, -5.6], g: .9, rate: .7 }); await eyes(0, 1.4)
  if (from === 0 || !from) bring(glare.x, glare.z, { aim: V3(rig.p.x + 2, .9, rig.p.z), wet: true, chase: true, pace: 2.2, lit: 1.15, onStep: (x, z) => play('mud' + (R.foot2 = ((R.foot2 || 0) + 1) % 3), { at: [x, .05, z], g: .7 }) })
  if (!from) { await sergeant('s_go', [glare.x, 1.55, glare.z], .2, { g: 2.4, ref: 2.4 }) } hafiz(); follow()
  if (from === 'under') { resetRig('road5'); R.beside = true; await under() } else if (from === 'match') { W.point = X(.43, .50, 1.05); resetRig('face'); lift(true); pose('sit'); H.brow = -.4; H.tilt = -.10; H.arm = -.5; R.beside = R.found = true; glare.on = false; H.medicOn = .32; H.beamTo = .55; await stretcher(); await together(); await jeep(true) } else if (from === 'face') { W.point = X(.43, .50, 1.05); resetRig('kneel'); R.beside = R.found = true; glare.on = false; H.beamTo = .6 } else if (from === 'outside') { R.beside = R.found = true; pose('') } else if (from === 'dark') { await dark() } else { await approach(); if (G.late) { if (R.on) await grabs(); if (R.on) await point(); if (R.on) await under() } else if (R.on) await dark() }
  if (from === 'outside') { await together(); await jeep() }
  else if (from !== 'match') { if (G.late) await tooLate(); else await alive() }
  if (R.on) { R.on = false; finishUp() }
}
const finishUp = () => { fist.lone = null; U.wade.value.w = 0; clasp(null); U.sunk.value = 0; rig.lock = false; held(false); marks(false); gagHand(0); G.gag = null; rig.extra.set(0, 0, 0); rig.rollTo = 0; H.cold = fist.cold = fist.dim = false; heap(false); tinted(hand.mesh.material); if (home0 && obj.ravi_sit.userData.turn) lift(false); H.offerAt = null; W.point = null; W.near = 0; fist.along = null; fist.pinch = false; H.offerAt = null; fist.hold = null; fist.on = false; fist.k = 0; lamp(false); away(); H.moved = null; plank(false); resetBoy(); obj.fig_it.layers.disable(1); fig.it.on = false; W.stay = false; glare.on = false; glare.k = 0; dismiss(); H.medicOn = H.medic = 0; H.own = false; drop(); leaveHut() }
/** What he is looking for out here, for whoever asks from the pause form. */
export const goal = () => R.found ? RAVI.clone() : V3(BOY[0], 1.2, BOY[1])
export const quitRescue = () => { dismiss(); away(); H.moved = null; if (R.on) { R.on = false; finishUp() } if (wood) plank(false); if (home0 && obj.ravi_sit?.userData.turn) lift(false) }

/** One tap, and he runs: it is the one thing he should have done hours ago. Sergeant said they were right behind you. So did you, once. */
async function approach() {
  const face = (k = .6) => { if (!rig.grab) turnTo(.15, 1.25, -.2, k) }, tapHut = async (text, limit, frozen) => {
    R.walk = true; R.going = false; R.tapped = !!R.early; R.early = false; const t0 = clock.now
    wait(.7).then(() => { if (R.walk && !R.tapped) guideTo(text, V3(.45, 1.25, .2), { first: 0, words: .6 }) })
    until(() => R.tapped || !R.on, 6).then(v => { if (!v && R.walk && clock.now - t0 > 5.6) { guideTo(text, V3(.45, 1.25, .2), { first: 0, words: 0 }); face(.9) } })
    if (frozen) frozen(() => R.tapped || !R.on || !R.walk)
    await until(() => R.tapped || !R.on, limit); R.walk = false; R.going = true; untip()
  }
  const step = async secs => { R.step++; const d = go(PATH[R.step], secs); wait(.1).then(() => face(secs * .8)); await d }
  if (R.step < 1) {
    let froze = false; await tapHut('Tap the hut to run to it', saved.sway ? 17 : 24, async gone => {
      if (!saved.sway) return; const W_ = async s => { await until(gone, s); return gone() }
      if (await W_(5)) return; echo(.9, 2.6); if (await W_(2.6)) return; echo(1.2, 1.3); memory('I couldn’t move. Ravi was bleeding in there.', 3); if (await W_(4)) return; play('inhale', { at: [rig.p.x - .5, 1.5, rig.p.z + .3], g: 1, ref: .5 }); buzz([20, 300, 20]); if (await W_(3.6)) return; froze = true
    }); if (!R.on) return
    if (froze) { fail('run'); await memory('By the time I ran, a whole minute had gone.', 2.4); if (R.lost) return }
    rig.breath = 1.8; await step(1.25); if (!R.on) return
    // he is already there, and one flash is all you get
    fig.it.on = true; flash(1.1); buzz(18); memory('Somebody was standing beside the hut.', 2.4); await wait(.55)
  }
  if (R.step < 2) {
    await step(1.35); if (!R.on) return
    // the light behind you has gone back for the stretcher, and the next flash finds nobody beside the hut
    R.alone = true; const d = glare.x; (async () => { for (let i = 0; i < 20; i++) { glare.x = d - i * .12; await wait(.03) } dismiss(); glare.on = false; glare.k = 0 })()
    await wait(.7); fig.it.on = false; echo(); await wait(.35); flash(1.1); buzz(18); memory('He wasn’t there any more.', 2)
  }
  if (R.step < 3) {
    await step(1.3); if (!R.on) return
    if (!G.late) { await memory('I looked back. I couldn’t see their torches any more.', 2.4); if (await calledAway()) return }
    else { hush(.5, 1); await wait(.5); echo(.9); await wait(.6); await memory('Sergeant said they were right behind me. I couldn’t see their torches.', 3); if (facing(-9, -5.3, .7)) { caption('(Nobody.)', '', 2, 2); await wait(1) } }
  }
  if (!R.on) return
  if (R.step < 4) { await step(1.3); if (!R.on) return; level('night', .1, 1); await wait(.3); echo(1.2, 1.2); await wait(.5); echo(1.2, .9); play('inhale', { at: [rig.p.x - .9, 1.5, rig.p.z - .2], g: .7, ref: .6, delay: .5 }); buzz([14, 400, 14]); await wait(.9); if (G.late) await memory('Somebody was sitting on the floor, under the phone.', 2.4) }
  // the last few steps are yours again
  await tapHut('Tap the hut to go in', 18); if (!R.on) return
  rig.breath = 2.2; dread(.22, 1.5); await step(2)
  R.going = false
}
/** He has lost Ravi's face, and he still has two shouts he heard at the drain. He uses them in the order he heard them. */
async function calledAway() {
  const D = [4.0, .2, -2.3]; R.quiet = true; hush(.4, .8); await wait(.5)
  const shout = async (n, t) => { const h = await speak(n, 'Ravi, from the drain', { at: D, g: 3, ref: 3.4, wet: .6 }, .3); await wait(h.len + t) }
  await shout('h_lee1', .5); await shout('h_lee2', .6); buzz([20, 60, 20])
  play('z_talk', { at: [.45, .3, .95], g: 2.6, ref: 1.6, roll: .7, lp: 2600, wet: .2 }); caption('Ravi. Ravi, talk to me.', 'Hafiz, from the telephone in the hut', 2.4, 1); await wait(2.3)
  const t = R.grab = {}, mine = () => R.grab === t; if (saved.sway) { wait(5).then(() => { if (mine()) play('h_lee2', { at: D, g: 3, ref: 3.4, wet: .6 }) }); wait(saved.assist ? 15 : 9).then(() => { if (mine()) answer('voice') }) }
  const pick = await choose([{ t: 'Go to his voice, at the drain', id: 'voice', act: true }, { t: 'Go to the telephone in the hut', id: 'hut', act: true }], saved.sway ? saved.assist ? 15 : 9 : 0); R.grab = null; R.quiet = false
  if (pick === 'hut') { await memory('Those were the two shouts from when Ravi fell. Exactly the same.', 3.4); return false }
  // black water, and what has been lying in it
  G.slow = G.drain = true; R.quiet = true; level('water', 2, 1.4); level('rain', 1, 1); await go('drain', 2.8); rig.breath = 2.2; if (facing(4.05, -2.35, .8) === false) turnTo(4.05, -.35, -2.35, .8); await wait(.4)
  await lee('y_ravi', .5); hush(.1, .6)
  // the back of a head, going round slowly in the brown water. You lean out to it
  const up = [3.98, -1.98], from = rig.p.clone(), lean = async (a, b, secs) => { for (let t = 0; t < secs && R.on; t += .03) { const k = a + (b - a) * smooth(t / secs); rig.extra.set((up[0] - from.x) * .34 * k, -.92 * k, (up[1] - from.z) * .34 * k); await wait(.03) } }
  stand(...up, 0, { y: -2.98, dead: 1, shine: 1, gain: .17, lit: .30 }); fig.it.yaw = toYou(); U.wade.value.set(up[0] + .12 * sin(fig.it.yaw), up[1] + .12 * cos(fig.it.yaw), fig.it.yaw, 0); boy.bow = boy.bowTo = .9; if (!rig.grab) turnTo(up[0], -1.15, up[1], 1.1); lean(0, 1, 2.6)
  const rise = async (a, b, secs, w) => { for (let t = 0; t < secs; t += .03) { if (w) U.wade.value.w = smooth(t / secs * 1.6 - .6); else { const k = smooth(t / secs); fig.it.gain = .17 + .09 * k; U.wade.value.x = up[0] + .12 * (1 - k) * sin(fig.it.yaw); U.wade.value.y = up[1] + .12 * (1 - k) * cos(fig.it.yaw) } fig.it.y = a + (b - a) * smooth(t / secs); await wait(.03) } }
  await rise(-3.10, -2.92, 1.8, 1); await wait(1.1); buzz([10, 40, 20]); boy.bow = boy.bowTo = -1.05; play('inhale', { via: 'head', g: .9 }); dread(.5, .1); play('heart', { via: 'head', g: .8 }); await rise(-2.972, -2.985, .5)
  // and in
  play('grip', { via: 'head', g: 1.4 }); buzz([80, 40, 200]); rig.jolt = saved.sway ? 1 : .2; rig.lock = true; const dive = rig.extra.clone(), deep = V3(up[0] - from.x - .1, -1.92 - from.y, up[1] - from.z - .1)
  for (let t = 0; t < .42; t += .03) { const k = smooth(t / .42); gagHand(.35 + .65 * k, 0, clock.now); rig.extra.lerpVectors(dive, deep, k * k); await wait(.03) }
  U.sunk.value = 1; U.wade.value.w = 0; lamp(false); play('mud1', { via: 'head', g: 1.4, rate: .6 }); play('drag', { via: 'head', g: 1, rate: .7 }); level('rain', .05, .05); level('water', 2.6, .05); hush(.05, .05); gagHand(0)
  const eye = from.clone().add(deep), y0 = rig.yaw + rig.ox; rig.oy = 0; const wide = cam.aspect > 1, far = wide ? .47 : .40, low = wide ? 1.585 : 1.50, fx = eye.x - sin(y0 - .13) * far, fz = eye.z - cos(y0 - .13) * far; stand(fx, fz, 0, { y: eye.y - low, dead: 1, shine: 0, gain: 1.25, lit: 1.3 }); fig.it.yaw = atan2(eye.x - fx, eye.z - fz); boy.bow = boy.bowTo = 0; rig.glance = null; rig.yaw = y0; rig.pitch = -.04; rig.ox = rig.oy = 0
  const w = R.tear = { hits: 0, need: 4, slip: 0, start: clock.now }, limit = saved.assist ? 14 : 11; guideTo(saved.assist ? 'Tap again and again to get out' : 'Swipe up, again and again, to get out', null, { words: .9 }); wait(1.9).then(() => { if (R.tear === w) { boy.voice = play('a_cold', { via: 'head', g: 1.2, lp: 900 }); caption('It’s so cold.', 'Under the water', 2.2, 0) } })
  for (let b = 0; b < limit; b += 1.1 - .04 * b) wait(b).then(() => { if (R.tear === w) { play('heart', { via: 'head', g: .5 + .04 * b }); if (b > 1) play('drip', { via: 'head', g: .5, rate: .5 }) } })
  await until(() => { const u = (clock.now - w.start) / limit; w.slip *= .93; rig.extra.copy(deep); rig.extra.y += .26 * min(1, w.hits / w.need) + .10 * w.slip - .05 * u; if (saved.sway) { rig.rollTo = .10 * sin(clock.now * 1.7); rig.extra.x += .015 * sin(clock.now * 2.1) } fig.it.y = eye.y - low + .05 * sin(clock.now * 1.3) + .25 * min(1, w.hits / w.need); if (saved.sway) U.shut.value = .46 * u * u; return w.hits >= w.need || saved.sway && u > 1 || u > 3 || !R.on })
  const out = w.hits >= w.need; R.tear = null; rig.lock = false; rig.rollTo = 0; untip(); U.shut.value = 1; U.sunk.value = 0; gagHand(0); rig.extra.set(0, 0, 0); fig.it.on = false; if (!R.on) return true
  play('gasp', { via: 'head', g: 1.2 }); await eyes(1, .02); level('water', 2.4, .1); hush(.25, .2); dread(.1, 1)
  await memory('Those were the two shouts from when Ravi fell. Exactly the same.', 3.4); await memory(out ? 'I pulled myself out by the broken planks. I don’t know how long it took.' : 'I don’t remember getting out. I don’t know how long I was in there.', 3.6)
  R.step = 5; R.going = false; resetRig('lost'); lamp(false); night(NIGHT); level('water', 1.1, 1); rig.breath = 1.8; hush(.5, 1); await eyes(0, 1); await memory('My torch was gone. He didn’t want me to find Ravi.', 4); return true
}
/** One more step than you took. */
function echo(g = .6, back = 2.2) { play('mud' + (R.foot2 = ((R.foot2 || 0) + 1) % 3), { at: [rig.p.x - back, .05, rig.p.z - .25], g, ref: 1.6 }) }
/** He wants what he has always wanted, and you are the one who is here. Nothing you do can go wrong, and none of it feels like that. */
async function grabs() {
  R.beside = true; hush(.35, .8)
  R.quiet = true
  // a hand closes over the glass
  const k = [sin(rig.yaw + rig.ox), cos(rig.yaw + rig.ox)], at = (d, side = 0) => [rig.p.x - k[0] * d + k[1] * side, rig.p.z - k[1] * d - k[0] * side]
  echo(1, .7); await wait(.55); H.beamTo = .16; hush(0, .1); level('water', .1, .2); play('grip', { at: [...at(.3)].toSpliced(1, 0, 1.2), g: 1.1 }); buzz([40, 30, 90]); rig.jolt = saved.sway ? .6 : .15; rig.breath = 2.8
  caption('(Something wet has hold of your torch.)', '', 2.6, 0); const [x, z] = at(.60, .03); stand(x, z, 0, { dead: 1, shine: 1, gain: .22, lit: .95 }); fig.it.yaw = toYou(); const loose = hold(); if (!rig.grab) { rig.ox *= .2; turnTo(x, 1.47, z, .3) } boy.bow = boy.bowTo = .05; W.stay = true; play('inhale', { via: 'head', g: 1 }); await wait(1.7)
  cold(); await wait(1.5)
  const t = R.grab = {}, mine = () => R.grab === t, left = saved.sway ? saved.assist ? 14 : 8 : 0; if (left) wait(left).then(() => { if (mine()) answer('still') })
  const pick = await choose([{ t: 'Pull the torch away', id: 'pull', act: true }, { t: 'Don’t move', id: 'still', act: true }], left); R.grab = null
  if (pick === 'pull') {
    rig.jolt = .7; play('cloth', { via: 'head', g: 1.2, rate: 1.3 }); H.beamTo = H.beam = 1.1; fig.it.gain = .34; dread(.5, .05); play('heart', { via: 'head', g: .8 }); buzz([60, 40, 140]); if (saved.sway) rig.shake = .4; if (!rig.grab) turnTo(fig.it.x, 1.46, fig.it.z, .2); await wait(.7)
    rig.lock = true; const t = R.tear = { hits: 0, need: 4, slip: 0, start: clock.now }, limit = saved.assist ? 9 : 11; guideTo(saved.assist ? 'Tap again and again to get your torch back' : 'Swipe hard, again and again, to get your torch back', null, { words: .2 })
    await until(() => { t.slip *= .94; H.beamTo = .08 + .5 * min(1, t.slip); if (saved.sway) rig.rollTo = .05 * sin(clock.now * 5) * min(1, t.slip); return t.hits >= t.need || clock.now - t.start > limit || !R.on }); const won = t.hits >= t.need; R.tear = null; rig.lock = false; rig.rollTo = 0; untip(); if (!R.on) return
    if (won) { play('cloth', { via: 'head', g: 1.3, rate: 1.5 }); H.beamTo = 1; fig.it.gain = .5; play('gasp', { via: 'head', g: .9 }); await wait(.5); await memory('I got it back. He didn’t go away.', 2.2); H.beamTo = .3 }
    else { H.beamTo = .05; play('grip', { via: 'head', g: .9 }); fig.it.gain = .22; await memory('He only held on harder.', 2.2) } dread(.12, .6)
  } else { play('drip', { via: 'head', g: .9 }); await wait(1.2); caption('(His hand is shaking.)', '', 2.6, 2); R.shakes = true; dread(.1, 1); await wait(2.4); R.shakes = false }
  loose()
}
/** His right hand, over the glass of your torch. */
const grasp = new Object3D()
function hold() {
  let on = true; boy.side = 'R'; boy.arm = boy.armTo = 1
  ;(async () => { while (on && R.on) {
    const p = U.torchAt.value, d = U.torchTo.value, back = V3(.1, .85, .55).transformDirection(cam.matrixWorld), z = d.clone().negate(), y = back.addScaledVector(z, -back.dot(z)).normalize(), x = V3(0, 0, 0).crossVectors(y, z), n = clock.now, sh = (R.shakes ? .004 : R.tear ? .003 : .0008) * sin(n * (R.shakes ? 31 : 21))
    grasp.quaternion.setFromRotationMatrix(new Matrix4().makeBasis(x, y, z)); grasp.position.copy(p).addScaledVector(d, -.035).addScaledVector(y, .034 + sh).addScaledVector(x, sh).addScaledVector(V3(0, 1, 0).transformDirection(cam.matrixWorld), -.040).addScaledVector(V3(1, 0, 0).transformDirection(cam.matrixWorld), .016); grasp.updateMatrixWorld()
    const yaw = fig.it.yaw, r = [-cos(yaw), sin(yaw)], elbow = V3(fig.it.x + r[0] * .16 - sin(yaw) * .02, 1.20, fig.it.z + r[1] * .16 - cos(yaw) * .02); const m = p.clone().sub(V3(fig.it.x, 1.32, fig.it.z)); boy.aim.set(m.x * cos(yaw) - m.z * sin(yaw), m.y, m.x * sin(yaw) + m.z * cos(yaw)).normalize()
    clasp(elbow, R.tear ? min(1, R.tear.slip) : 0, n, grasp); await wait(.016) } })()
  return () => { on = false; clasp(null); boy.arm = boy.armTo = 0; boy.side = 'L' }
}
// ---- the dark ------------------------------------------------------------------
// In time, he has been here already. Nobody may find Ravi, so he has moved him, and now he takes the light.
const NIGHT = { moon: .225, spill: .036, amb: .62 }, UNSEEN = .028
// between you and Ravi, a little to one side, so that whoever looks for Ravi sees him too
const WALK = { inside: [[-.74, -2.97], [-.38, -2.26], [-.04, -1.59], [.23, -1.06]], lost: [[-.37, -1.33], [-.55, -2.11], [-.72, -2.84], [-.86, -3.42]] }
let trail = null
/** Two heels, from under the telephone to the sandbags. */
function marks(on) {
  if (!trail) { if (!on) return; trail = new Group()
    // many short, broken scrapes: what two heels leave behind them
    const r = n => { const v = sin(n * 127.1) * 43758.5; return v - Math.floor(v) }, P = [], N = [], T = [], C = [], I = []
    for (let q = 0; q < 150; q++) { const side = q % 2 ? .09 : -.09, k0 = r(q), k1 = min(1, k0 + .04 + .10 * r(q + 40)), w = .005 + .012 * r(q + 80) ** 2, off = side + .030 * (r(q + 120) - .5), v = P.length / 3, n = 4
      for (let i = 0; i <= n; i++) { const k = k0 + (k1 - k0) * i / n, e = w * sin(PI * (i + .25) / (n + .5)); for (const s of [-1, 1]) { P.push(.46 + (RAVI.x + .25 - .46) * k + .05 * sin(k * 9) + off + s * e, .020 + .0002 * q / 9, .92 + (RAVI.z + .15 - .92) * k); N.push(0, 1, 0); T.push(s, k); C.push(20 - 10 * k, 4 + 2 * k, 3 + k, 255) } if (i < n) { const a = v + i * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) } } }
    const o = new Mesh(geometry(new Float32Array(P), new Float32Array(N), new Float32Array(T), new Uint8Array(C), new Uint16Array(I)), mat({ vcol: true, live: 1 })); forHut(o.material); o.material.uniforms.gain.value = .5; o.frustumCulled = false; o.layers.set(1); trail.add(o); scene.add(trail) }
  trail.visible = !!on
}
/** Your torch, in his hand. */
let taken = null
function held(on) {
  if (!taken) { if (!on) return; taken = new Group(); const a = tube([[0, 0, -.16], [0, 0, 0]], .017, [34, 42, 30], 12), b = tube([[0, 0, 0], [0, 0, .045]], .026, [30, 36, 28], 14), c = new Mesh(new CylinderGeometry(.021, .021, .004, 18).rotateX(PI / 2).translate(0, 0, .047), plain('void main(){o=vec4(1.,.93,.74,1.);}')); taken.add(a, b, c); taken.traverse(o => { o.layers.set(1); o.frustumCulled = false; if (o.material && o !== c) forHut(o.material) }); scene.add(taken) }
  taken.visible = !!on
}
async function dark() {
  if (!G.slow) {
    R.beside = true; hush(.35, .8); marks(true); pose(''); heap(true); await go('inside', 2.3); await wait(.3); await memory('The phone was hanging off the hook, but Ravi wasn’t there.', 3); await lee('y_ravi', .6); R.quiet = true
    // down, and along the floor, to a pair of boots
    const B = [.02, -1.02]; stand(...B, 0, { dead: 1, shine: 1, gain: .30, lit: 1 }); fig.it.yaw = toYou(); boy.bow = boy.bowTo = .1
    if (!rig.grab) turnTo(.34, .02, .55, 1.3, true); await wait(.9); await memory('Somebody had been dragged out, into the mud.', 2.4); hush(.1, 1); level('water', .2, 1)
    if (!rig.grab) turnTo(B[0] + .02, .10, B[1] + .1, 1.25, true); await wait(1.9); buzz([14, 300, 14]); await wait(.5)
    // and up
    const d = V3(B[0] - rig.p.x, 0, B[1] - rig.p.z).normalize(), at = [rig.p.x + d.x * .50, rig.p.z + d.z * .50]
    stand(...at, 0, { dead: 1, shine: 1, gain: .24, lit: .95 }); fig.it.yaw = toYou(); H.beamTo = .05; play('grip', { via: 'head', g: 1.3 }); play('inhale', { via: 'head', g: 1 }); hush(0, .05); dread(.5, .05); play('heart', { via: 'head', g: .8 }); buzz([40, 30, 90]); rig.jolt = saved.sway ? .7 : .15; rig.breath = 2.8
    if (!rig.grab) { rig.ox = rig.ox % (2 * PI); turnTo(at[0], 1.47, at[1], 2.2, true) } caption('(Something wet has hold of your torch.)', '', 2.2, 0); await wait(2.2)
    play('torch', { via: 'head', g: 1 }); lamp(false); H.beam = 0; night(NIGHT); heap(false); pose('slump'); fig.it.gain = UNSEEN; dread(.14, .6); await wait(.5)
    // pushed round, so that nobody knows where the marks were
    play('thump', { via: 'head', g: 1 }); play('cloth', { via: 'head', g: 1 }); rig.jolt = saved.sway ? .8 : .1; buzz([60, 30, 60]); await eyes(1, .12); fig.it.on = false; rig.glance = null; rig.ox = atan2(-(1.5 - rig.p.x), -(.9 - rig.p.z)) - rig.yaw; rig.oy = .05; await memory('Rahim had hidden Ravi. If nobody found Ravi, Rahim could go home in his place.', 4.6); await eyes(0, .5)
  }
  for (const part of [() => listen(G.slow ? 'lost' : 'inside'), feel, keep, home]) { if (R.on && !R.lost) await part() }
  if (R.on && R.lost) await lost()
}
/** Nothing to see. Ravi is breathing, somewhere low down, and every flash shows the other one nearer. */
async function listen(from) {
  const path = WALK[from], slow = saved.assist ? 1.8 : 1; let cand = null, since = 0, stage = -1, next = clock.now + 1.6, air = 0, said = null, caught = 0, told = clock.now + (saved.sway && !saved.assist ? 4.6 : 0)
  if (told > clock.now) memory('Somebody was breathing, close to the ground.', 3)
  if (G.slow) { heap(false); pose('slump') } hush(.35, 1); level('zinc', from === 'inside' ? .25 : .1, .8); level('rain', 1, .8); R.listen = true; R.tapped = false; rig.breath = 2
  const off = () => { const a = atan2(-(RAVI.x - rig.p.x), -(RAVI.z - rig.p.z)) - rig.yaw - rig.ox; return atan2(sin(a), cos(a)) }
  const SAY = { front: 'Somebody is breathing, low down in front of you. Tap to crawl there', left: 'Somebody is breathing, on your left. Turn to it', right: 'Somebody is breathing, on your right. Turn to it', back: 'Somebody is breathing, behind you. Turn round' }
  while (R.on) {
    rig.quick = 2.2; await wait(.04); const a = off(), side = abs(a) < (said === 'front' ? .95 : .50) ? 'front' : abs(a) > 2.2 ? 'back' : a > 0 ? 'left' : 'right'
    if (side === 'front' && !rig.grab && abs(a) > .02) rig.ox += a * .09   // near enough: his head finds the sound by itself
    if (clock.now > air) { air = clock.now + (caught ? 4 : 2.9); play('sleep1', { at: [RAVI.x, .35, RAVI.z], g: 2.6, ref: 1.2, roll: .8, rate: caught ? .98 : 1.25 }) }
    if (side !== cand) { cand = side; since = clock.now }   // he has to stop turning before anybody tells him where to turn
    if (side !== said && clock.now > told && (side === 'front' || !said || clock.now - since > .45 && !rig.grab)) { said = side; guideTo(SAY[side], side === 'front' ? V3(RAVI.x, .45, RAVI.z) : null, { first: .1, words: 0 }); if (side === 'front') buzz(12) }
    if (R.tapped) { R.tapped = false; if (side === 'front') break; buzz(6); missed() }
    if (clock.now > next) {
      const last = !saved.sway ? 2 : 4; const nearer = stage < last; if (nearer) stage++
      if (stage === 4) { caught = 1; await blackout(from); if (!R.on || R.lost) { rig.quick = 1; return } stage = 0; said = null; R.listen = true; next = clock.now + 4; if (!rig.grab) turnTo(RAVI.x, .6, RAVI.z, .8, true); continue }
      next = clock.now + (stage === 0 ? 4.2 : 3.6) * slow; const [x, z] = path[min(stage, 3)]
      play('mud' + stage % 3, { at: [x, .05, z], g: 1.2, ref: 1.4 }); stand(x, z, 0, { dead: 1, shine: 1, gain: UNSEEN }); fig.it.yaw = toYou(); boy.bow = boy.bowTo = .12; if (nearer && !facing(x, z, .5)) caption(['(Rahim takes a step.)', '(Another step. Nearer.)', '(Nearer.)', '(He’s next to you.)'][min(3, stage)], '', 2, 0)
      if (stage > 1 && saved.sway && side !== 'front') { untip(); said = null; told = clock.now + 1.5 }
      wait(.35).then(() => { if (!R.listen) return; fig.it.gain = .46; flash(1.5 + .2 * stage); buzz(18); dread(.10 + .10 * stage, .4); wait(.55).then(() => { if (R.listen) fig.it.gain = UNSEEN }) })
    }
  }
  R.listen = false; untip(); rig.quick = 1
}
/** Once, and Ravi waits longer. Twice, and it was too long (three times, if you told Sergeant the truth at the track). With gentle movement nothing here runs out. */
function fail(by) { if (!saved.sway) return false; G.slow = true; G.slowBy = by || 'dark'; R.fails = (R.fails || 0) + 1; return R.lost = R.fails > (G.honest ? 2 : 1) }
/** What you miss by lying on the floor. They carry Ravi in, and from there it is the same as coming an hour late. */
async function lost() {
  G.late = G.lost = true; shove(true); untip(); R.listen = R.feel = R.keep = R.held = false; R.tear = R.grab = G.gag = null; gagHand(0); rig.extra.set(0, 0, 0); rig.rollTo = 0; drop(); fig.it.on = false; W.stay = false; dismiss(); held(false); marks(false); heap(false); pose('slump'); place(); H.cold = true; tinted(hand.mesh.material); night(); lamp(true); H.beam = H.beamTo = 0; R.found = R.beside = true; R.quiet = false; glare.on = false
  hush(0, .2); dread(0, .5); level('zinc', .9, 2); level('water', .4, 1); level('rain', 1, 1); resetRig('within'); rig.breath = 1.2; W.point = X(.42, .44, 1.02); H.medicAt.copy(X(1.6, 1.7, -2.4)); H.medicAim.copy(X(.42, .3, 1)); await wait(1.6)
  await memory('When I opened my eyes, they’d carried Ravi in, out of the rain. My torch was back in my hand.', 3.6); works(); H.medicOn = .35; H.beamTo = .62; await eyes(0, 1.4); hush(.8, 1); await wait(1.2); await go('kneel', 1.7); await takes()
}
/** You stood there for too long. */
async function blackout(from) {
  R.listen = false; untip(); const over = fail(), k = [sin(rig.yaw + rig.ox), cos(rig.yaw + rig.ox)], at = [rig.p.x - k[0] * .46, rig.p.z - k[1] * .46]
  stand(...at, 0, { dead: 1, shine: 1, gain: .5 }); fig.it.yaw = toYou(); flash(1.8); play('grip', { via: 'head', g: 1.4 }); play('inhale', { via: 'head', g: 1 }); dread(.5, .05); buzz([80, 40, 200]); rig.jolt = saved.sway ? 1 : .2; if (!rig.grab) turnTo(at[0], 1.47, at[1], 2.4, true)
  for (let t = 0; t < .9; t += .03) { gagHand(min(1, t * 2.4), 0, clock.now); await wait(.03) } await eyes(1, .35); gagHand(0); fig.it.on = false; dread(.1, 1)
  await memory(over ? 'I couldn’t breathe.' : 'I couldn’t breathe. I don’t know how long I lay in the mud.', over ? 2 : 3.6); if (over) return
  await memory('Ravi was still breathing, but slower.', 2.6); resetRig(from); await eyes(0, .9)
}
/** On your hands and knees, feeling for a hand. There are two. */
async function feel() {
  const B = [-.64, -2.28], P = V3(-.24, .84, -2.24), elbow = () => V3(B[0] + .10, .98, B[1] + .34); fig.it.on = false; play('cloth', { via: 'head', g: .8 }); hush(.3, .8); await go('kneel', 2.1); await wait(.3)
  R.feel = true; R.tapped = false; guideTo('Tap to feel for his hand', null, { words: .2 }); await until(() => R.tapped || !R.on, 14); R.feel = false; untip(); if (!R.on) return
  let slip = 0; const feels = pose => reach(() => ({ at: P.clone().lerp(rig.p, .30 * slip).add(V3(0, .012 * sin(clock.now * 23) * (R.tear ? 1 : 0), 0)), up: V3(.35, 1, .2), sx: .30, sy: -.44, sz: -.06 }), pose, 'm'); feels('grip'); const tight = async () => { while (R.caught && R.on) { clasp(elbow(), min(1, slip), clock.now); await wait(.016) } clasp(null) }; await wait(.5); play('grip', { via: 'head', g: .5 }); buzz(20); hush(.15, .8); level('rain', .5, .8)
  stand(...B, 0, { y: -.62, dead: 1, shine: 1, gain: UNSEEN }); fig.it.yaw = toYou(); boy.bow = boy.bowTo = .05; const mine = P.clone().sub(V3(B[0], .70, B[1])), c = cos(fig.it.yaw), s = sin(fig.it.yaw); boy.side = 'R'; boy.aim.set(mine.x * c - mine.z * s, mine.y + .1, mine.x * s + mine.z * c).normalize(); boy.arm = boy.armTo = 1; R.caught = true; tight(); await memory('His hand was cold.', 2.3); feels('relax'); await wait(.35)
  fig.it.gain = .55; flash(2.2); for (let i = 1; i < 9; i++) wait(i * .62).then(() => { if (R.tear || i < 4) { W.flash = max(W.flash, .5 + random() * .5) } }); night({ ...NIGHT, moon: .5 }); play('inhale', { via: 'head', g: 1 }); play('heart', { via: 'head', g: .9 }); dread(.5, .05); buzz([80, 40, 200]); rig.jolt = saved.sway ? .8 : .2; if (!rig.grab) turnTo(B[0], .86, B[1], 2.2, true); await wait(.9)
  boy.voice = play('a_came', { at: [B[0], .85, B[1]], g: 1.6, ref: .7 }); caption('You said Ravi was here. So I came.', 'Rahim', 3, 0)
  rig.lock = true; const t = R.tear = { hits: 0, need: 3, slip: 0, start: clock.now }, limit = saved.assist ? 9 : 14; guideTo(saved.assist ? 'Tap again and again to get your hand back' : 'Swipe hard, again and again, to get your hand back', null, { words: .5 })
  await until(() => { slip = t.slip; t.slip *= .94; rig.extra.set(-.10 * min(1, (clock.now - t.start) / 6), 0, 0); return t.hits >= t.need || clock.now - t.start > limit || !R.on })
  rig.lock = false
  if (R.on && t.hits < t.need && saved.sway) {   // he kept it
    R.tear = null; untip(); fail(); gagHand(1, 0, clock.now); play('grip', { via: 'head', g: 1.4 }); buzz([80, 40, 200]); await eyes(1, .3); R.caught = false; gagHand(0); drop(); rig.extra.set(0, 0, 0); fig.it.on = false; boy.arm = boy.armTo = 0; boy.side = 'L'; night(NIGHT); dread(.12, .6); level('rain', 1, .6); await memory('He wouldn’t let go.', 2.2); if (R.lost) return
    await memory('Ravi was still breathing, but slower.', 2.6); await eyes(0, .6); return
  }
  R.tear = null; R.calm = clock.now + 1.9; untip(); play('cloth', { via: 'head', g: 1.3, rate: 1.5 }); play('gasp', { via: 'head', g: 1 }); buzz(40); rig.extra.set(0, 0, 0); slip = 1.5; await wait(.18); R.caught = false; drop(); dread(.12, .6); fig.it.gain = .1; night(NIGHT); await wait(.12); fig.it.on = false; boy.arm = boy.armTo = 0; boy.side = 'L'; level('rain', 1, .6); await wait(.9)
}
/** This one is warm. Now somebody wants you to let go of it. */
async function keep() {
  const need = 7.2, text = saved.assist ? 'Tap to hold Ravi’s hand' : 'Press and hold Ravi’s hand', E = saved.sway ? 1 : .35; night({ ...NIGHT, moon: .40, amb: .7 }); flash(1); if (!rig.grab) turnTo(RAVI.x, .5, RAVI.z, 1.4, true); R.keep = true; R.held = false; guideTo(text, hisHand, { first: .1, words: .5 })
  let t = 0, was = false, pull = 0, tug = 0, said = 0, last = clock.now, start = clock.now, warned = 0, first = true
  const grip = () => reach(() => ({ at: hisHand(), up: V3(0, 1, .3), sx: .30, sy: -.42, sz: -.06 }), 'grip', 'm')
  // in the lightning, his face next to yours
  const close = () => { const y = rig.yaw + rig.ox, f = [-sin(y), -cos(y)], r = [cos(y), -sin(y)], w = innerWidth > innerHeight ? .24 : .15; stand(rig.p.x + f[0] * .50 - r[0] * w, rig.p.z + f[1] * .50 - r[1] * w, 0, { y: rig.p.y - 1.60, dead: 1, shine: 1, gain: .42 }); fig.it.yaw = toYou(); boy.bow = boy.bowTo = 0; play('inhale', { via: 'head', g: .9 }); wait(.62).then(() => { fig.it.on = false }) }
  while (t < need && R.on) {
    await wait(.03); const now = clock.now, dt = min(.1, now - last); last = now
    if (first && saved.sway && now - start > (saved.assist ? 16 : 9)) { first = false; pull = .3 }   // he doesn't wait for you either
    holding(t / need)
    if (R.held) {
      if (!was) { was = true; grip(); untip(); buzz(16); play('cloth', { via: 'head', g: .5 }); if (first) { first = false; await memory('This one was warm.', 1.7); last = clock.now; lee('y_call', .1) } }
      t += dt; pull = max(.05 * min(1, t), pull - dt * .30)
      if (t > [1.5, 3.2, 4.7, 5.9][tug]) { tug++; pull = min(.42, pull + .24); play('grip', { via: 'head', g: 1.2 }); play('cloth', { via: 'head', g: 1.2 }); play('heart', { via: 'head', g: .9 }); buzz([50, 30, 90]); rig.jolt = saved.sway ? .6 : .1; if (saved.sway) rig.shake = .5; dread(.16 + .07 * tug, .1); flash(1.2); rig.rollTo = saved.sway ? .05 * (tug % 2 ? 1 : -.6) : 0; if (tug === 1) caption('(Somebody has you by the shoulder.)', '', 2.2, 0); else close() }
      if (t > 3.6 && !said) { said = 1; boy.voice = play('a_nobody', { via: 'head', g: 1.1 }); caption('Nobody came back for me.', 'Next to your ear', 2.6, 0) }
    } else {
      if (was) { was = false; drop(); buzz(10); guideTo(saved.assist ? text : 'Don’t let go. Press and hold Ravi’s hand', hisHand, { first: 0, words: 0 }) }
      if (!first) { pull += dt * .42 * E; if (now - warned > 5) { warned = now; caption('(He’s dragging you away.)', '', 2.2, 0); play('drag', { via: 'head', g: 1 }) } if (pull > .95) { untip(); holding(null); play('grip', { via: 'head', g: 1.3 }); await eyes(1, .2); pull = .1; t = max(0, t - 2); rig.extra.set(0, 0, 0); gagHand(0); R.drags = (R.drags || 0) + 1; if (R.drags % 2 === 0) { fail('grip'); if (R.lost) break } await memory(R.drags === 2 ? 'I crawled back to him. He was breathing slower.' : 'I crawled back to him.', 2); await eyes(0, .3); guideTo(text, hisHand, { first: 0, words: 0 }); last = clock.now } }
      if (!saved.sway && now - start > 40) R.held = true
    }
    rig.extra.set(pull * E, .10 * pull * E, -.12 * pull * E); if (!first) gagHand(.56 + .34 * min(1, pull * 2), 0, clock.now)
  }
  holding(null); untip(); rig.rollTo = 0; if (!R.on || R.lost) { gagHand(0); rig.extra.set(0, 0, 0); return }
  R.keep = false; grip(); buzz(30)   // from here his hand stays where it is, whatever your thumb does
  // from the road, the same question as the first time
  const far = [-5.6, 1.5, -5.2]; Object.assign(glare, { on: true, x: far[0], y: 1.45, z: far[2] }); glare.k = 0; bring(far[0], far[2], { aim: V3(-1, .8, -2.6), wet: true, lit: 1, pace: 2.1, onStep: (x, z) => play('mud' + (R.foot2 = ((R.foot2 || 0) + 1) % 3), { at: [x, .05, z], g: .8 }) })
  R.held = true; let k = .6, shut = false, over = false; (async () => { while (!over) { k += ((shut ? 1 : .55) - k) * .06; gagHand(k, 0, clock.now); if (G.gag) { k = 1; break } await wait(.03) } })()
  await memory('I had him. I wasn’t going to let go.', 1.9); if (!rig.grab) turnTo(-2.4, 1.1, -3.4, 1.3, true); await sergeant('s_there', far, .05, { g: 3, ref: 3 })
  // and his hand is on its way to your mouth
  shut = true; play('inhale', { via: 'head', g: 1 }); play('heart', { via: 'head', g: .9 }); const mark = R.grab = {}, secs = saved.sway ? saved.assist ? 14 : 8 : 0; if (secs) wait(secs).then(() => { if (R.grab === mark) answer('shut') })
  const pick = await choose([{ t: '“He’s here, Sergeant!”', id: 'sure', act: true }], secs); R.grab = null
  if (pick === 'shut') { rig.lock = true; const s = G.gag = { k: 1, slip: 0, hits: 0, need: 2, start: clock.now, t: clock.now, limit: 30 }; play('grip', { via: 'head', g: 1.4 }); buzz([60, 30, 120]); caption('(His hand closes over your mouth.)', '', 2.4, 0); guideTo(saved.assist ? 'Tap again and again to pull it off' : 'Swipe hard, again and again, to pull it off', null, { words: .4 }); await until(() => s.hits >= s.need || clock.now - s.start > (saved.assist ? 20 : 13) || !R.on); const off = s.hits >= s.need; G.gag = null; rig.lock = false; untip(); if (!off) { fail(); if (R.lost) { over = true; await eyes(1, .4); await memory('I couldn’t breathe.', 2); return } } play('gasp', { via: 'head', g: 1 }) }
  Object.assign(ST.sure, { p: ST.kneel.p, at: ST.kneel.at }); rig.at = 'sure'   // from here on he may look anywhere
  over = true; for (let a = k; a > .5; a -= .08) { gagHand(a, 1, clock.now); await wait(.03) }
  await lee('y_here', .15); walkTo([-1.98, -3.42]); await memory('This time I was sure.', 2.4)
}
/** Osman came back. So the boy lets go, and then he helps. */
async function home() {
  const S = [-1.98, 1.52, -3.42]; if (!rig.grab) turnTo(sgt.x, 1.35, sgt.z, 1.2); await until(() => hypot(sgt.x - S[0], sgt.z - S[2]) < .25, 3); glare.x = S[0]; glare.z = S[2]
  sgt.hurt = .7; await sergeant('s_back', S, .3, { g: 1.9 }); play('cloth', { via: 'head', g: .8 }); caption('(The hand lets go.)', '', 2, 2); dread(0, 2); hush(.6, 1.4); for (let a = .5; a > 0; a -= .03) { gagHand(a, 1, clock.now); rig.extra.multiplyScalar(.86); await wait(.03) } gagHand(0); rig.extra.set(0, 0, 0); await wait(.5)
  // he knows the story too, so he lets Tan see who it is
  const f = V3(sgt.x, 1.60, sgt.z), d = V3(rig.p.x - f.x, 0, rig.p.z - f.z).normalize(); if (!rig.grab) turnTo(f.x, 1.56, f.z, 1.6, true); glare.on = false; play('clack', { at: S, g: .5 }); H.beamAt.copy(f).addScaledVector(d, .52).setY(.88); H.beamAim.copy(f); H.beamTo = .9;   /* the light in the hut only carries from below .9 */ sgt.face = V3(rig.p.x, 1.2, rig.p.z); await memory('Sergeant shone his torch on his own face. It was really him.', 3); await memory('He said he’d been right behind me, shouting my name. I never heard him.', 3.4); H.beamTo = 0; drop(); sgt.face = null
  // the medic has nobody to hold the light
  W.point = X(.43, .50, 1.05); H.medicAt.copy(X(1.6, 1.7, -2.4)); H.medicAim.copy(X(.42, .3, 1)); H.medicOn = .07; works(); if (!rig.grab) turnTo(RAVI.x - .1, .80, RAVI.z - .05, 1.5, true); await wait(2.4)
  const A = [-2.10, -2.66], L = X(.60, .30, .66); stand(...A, 0, { dead: .6, shine: .35, gain: .62 }); fig.it.yaw = atan2(L.x - A[0], L.z - A[1]); boy.bow = boy.bowTo = .45; aimAt(L); boy.arm = boy.armTo = .8; boy.grip = true; dismiss()
  const c = cos(fig.it.yaw), s = sin(fig.it.yaw), q = boy.aim.clone().multiplyScalar(.585).add(V3(.185, 1.345, .02)); held(true); taken.position.set(A[0] + q.x * c + q.z * s, q.y, A[1] - q.x * s + q.z * c); taken.lookAt(L); H.beamAt.copy(taken.position).setY(.88); H.beamAim.copy(L); { const g = boy.aim, f = .07; Object.assign(glare, { on: true, x: taken.position.x + f * (g.x * c + g.z * s), y: taken.position.y + f * g.y, z: taken.position.z + f * (g.z * c - g.x * s) }) }
  play('torch', { at: [A[0], 1.1, A[1]], g: 1.2 }); H.beam = .3; H.beamTo = 1; buzz(14); await wait(1.7); await memory('Rahim was holding my torch for the medic.', 3); medic.up = -.95; medic.turn = -.5; await memory('The medic looked at him once, then carried on.', 1.5); medic.up = medic.turn = 0; await wait(1.5); R.found = true; R.beside = true
}
/** The end of something he has already said, much closer. */
const cold = (from = 'Next to your ear') => { play('a_cold', { via: 'head', g: 1.1 }); caption('It’s so cold.', from, 2.4, 0) }
/** Sergeant came back. So the boy lets go, and then he helps. */
async function point() {
  const S = [rig.p.x + 1.55, 1.52, rig.p.z - 1.15], him = [fig.it.x, fig.it.z]
  Object.assign(glare, { on: true, x: S[0] + 2.2, y: 1.45, z: S[2] - 1.4 }); glare.k = 0; bring(S[0] + 1.9, S[2] - 1.2, { aim: V3(him[0], 1.0, him[1]), wet: true, lit: 1.15, pace: 1.5, onStep: (x, z) => play('mud' + (R.foot2 = ((R.foot2 || 0) + 1) % 3), { at: [x, .05, z], g: .8 }) }); walkTo([S[0], S[2]]); glare.x = S[0]; glare.z = S[2]
  sgt.hurt = .7; await wait(.9); await sergeant('s_back', S, .7, { g: 1.9 }); dread(0, 2); H.beamTo = .62; fig.it.gain = .24; fig.it.shine = .2; play('cloth', { via: 'head', g: .6 }); softer(.42, 2.8)
  sgt.face = V3(him[0], 1.40, him[1]); if (!rig.grab) turnTo(him[0] + .35, 1.44, him[1] - .15, 1.2); turnHim(atan2(S[0] - him[0], S[2] - him[1]), 1.8); (async () => { for (let i = 0; i < 20; i++) { fig.it.x += .022; fig.it.z += .012; await wait(.05) } })(); await wait(1.6)
  // the last thing Tan was told about this place: the one who comes back may not be the one who went
  if (!rig.grab) turnTo(S[0], 1.55, S[2], 1.2); await wait(.7); await memory('I checked his face first. It was really Sergeant.', 2.8); hush(.6, 1)
  // his face stays with Sergeant, and the arm comes up
  pose('slump'); heap(false)
  sgt.face = null; await turnHim(atan2(RAVI.x - fig.it.x, RAVI.z - fig.it.z) - (G.late ? 1.35 : .35), 1.4); boy.side = G.late ? 'R' : 'L'; aimAt(RAVI); boy.armTo = 1; play('cloth', { at: [fig.it.x, 1.2, fig.it.z], g: .9 }); buzz([12, 60, 24]); if (!rig.grab) turnTo(...(G.late ? [.1, 1.05, -2.6] : [fig.it.x - .10, 1.22, fig.it.z + .22]), .7); await wait(2.9)
  R.quiet = false; guideTo('Shine the torch where he’s pointing', null, { words: .8 }); await asked(() => facing(RAVI.x, RAVI.z, .95), 14); if (!facing(RAVI.x, RAVI.z, .95)) turnTo(RAVI.x, .62, RAVI.z, 1); await wait(.8); untip()
}
async function under() {
  R.see = true; R.tapped = false; rig.breath = 1.6; if (!G.late) { await lee('y_call', .1); await memory('He’d crawled out when he saw our lights, then blacked out. I’d walked right past him.', 3.8) } guideTo('Tap to go to him', V3(RAVI.x, .72, RAVI.z), { words: 1.2 }); await asked(() => R.tapped); R.see = false; untip()
  boy.armTo = 0; await wait(.9); if (G.late) await go('within', 1.5); hush(.8, 1); level('zinc', G.late ? .9 : .3, 1); level('water', .4, 1); R.found = true; W.point = X(.42, .44, 1.02); Object.assign(glare, { on: false }); dismiss(); H.medicAt.copy(X(1.6, 1.7, -2.4)); H.medicAim.copy(X(.42, .3, 1)); H.medicOn = .35; H.beamTo = .62; await go('kneel', 1.7)
  works(); if (G.late) await memory('Ravi was slumped under the phone. Rahim hadn’t hidden him. He didn’t need to any more.', 4.2)
  await takes()
}
/** Nothing here happens by itself. Only somebody who has put the phone down for a minute is carried on. */
/** Waits for you, but not for ever, and the night does not stand still while it does. */
const asked = (done, most = 30) => { const t0 = R.asked = clock.now; let next = t0 + 8; return until(() => { if (clock.now > next) { next = clock.now + 9; flash(.7) } return done() || !R.on }, most) }
/** After three seconds any tap will do: nothing else on the screen wants one. */
const lenient = () => clock.now - (R.asked || 0) > 3 ? .9 : null
async function takes() {
  R.take = true; R.tapped = false; guideTo('Tap his hand to take it', hisHand, { words: 1.6 }); await asked(() => R.tapped); R.take = false; untip(); play('cloth', { via: 'head', g: .5 }); reach(() => ({ at: hisHand(), up: V3(0, 1, .3), sx: .30, sy: -.42, sz: -.06 }), 'grip', 'm'); buzz(16); await wait(1)
}
/** The medic drops down beside his leg. */
async function works() {
  const M = X(1.06, 0, 1.00), L = X(.60, .32, .66); Object.assign(medic, { mode: 'kneel', x: M.x, z: M.z, yaw: atan2(L.x - M.x, L.z - M.z), lit: 1.1, up: 0, turn: 0 }); play('mud1', { at: [M.x, .1, M.z], g: 1 }); play('clack', { at: [M.x, .2, M.z], g: .8, rate: .8 }); play('cloth', { at: [L.x, .3, L.z], g: .9, delay: .5 })
  if (!G.late) setLitter({ x: X(-.52, 0, .35).x, y: .11, z: X(-.52, 0, .35).z, yaw: PI / 2 }); if (!G.late) caption('(The medic drops down beside his leg.)', '', 2.6, 2)
}

// ---- in time -----------------------------------------------------------------
const ravi = async (n, gap = .5, o = {}) => { const h = await speak(n, 'Ravi', { at: X(.44, .62, 1.0).toArray(), g: 2, wet: .2, ref: 1.2, face: true, ...o }, gap); H.voice = h; await wait(h.len + gap); H.voice = null }
let home0 = null
/** The same Ravi who sat on the crate, now on the floor with his back to the wall. */
/** He has put his cigarette out. */
function noCigarette(on) { const p = obj.ravi_sit.geometry.attributes.position; if (!R0.cig) { R0.cig = []; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); if (i >= CIG[0] && i <= CIG[1]) R0.cig.push([i, x, y, z]) } } for (const [i, x, y, z] of R0.cig) on ? p.setXYZ(i, .27, .56, .38) : p.setXYZ(i, x, y, z); p.needsUpdate = true }
const R0 = {}, CIG = [7448, 7475]
function lift(on) {
  noCigarette(on)
  const o = obj.ravi_sit; home0 ||= { p: o.position.clone(), q: o.userData.q.clone(), y: o.userData.y }
  if (on) { o.position.set(.236, 0, 1.30); o.userData.y = -.04; o.userData.turn = 1.8 } else { o.position.copy(home0.p); o.userData.y = home0.y; o.userData.turn = 0 }
}
/** Osman follows Tan’s voice under the roof. */
async function comes() { const a = X(1.05, 0, -2.5), b = X(.72, 1.4, -1.35), c = X(.43, .5, 1.0); bring(a.x, a.z, { aim: c.clone(), wet: true, lit: 1.1, pace: 1.6 }); Object.assign(glare, { on: true, x: b.x, y: 1.4, z: b.z }); glare.k = 0; sgt.chase = true; W.point = null; W.near = 0; go('asks', 1.2); await wait(1.3); sgt.face = c }
async function alive() {
  // he lifts his head
  flash(1.6); await wait(.05); lift(true); pose('sit'); H.brow = -.4; H.tilt = -.10; H.arm = -.5; H.nod = .25; drop(); W.point = X(.43, .55, 1.08); go('face', .7); H.medicAt.copy(X(1.7, 1.5, -1.2)); H.medicAim.copy(X(.42, .55, 1)); H.medicOn = .32; H.beamTo = .55; await wait(1.4)
  H.nod = 0; H.smile = .35; await ravi('r_slow', .7); await lee('y_sorry', .6); H.smile = .5; await ravi('r_later', .8); H.smile = .1
  await stretcher(true); await together(); await jeep(true)
}
// Give the player a hand to hold while the medic works. Keep the matches hidden.
async function offerHand() {
  if (!G.late) tinted(hand.mesh.material, 1.10, .93, .78)   // by his torch, and not by the moon
  H.offerAt = X(.425, .575, .70)
  Object.assign(fist, { on: true, k: 1, open: 0, bare: false, pinch: false, show: [false, false] })
  let out = 0
  fist.hold = () => {
    const h = offer(out, true)
    fist.at.copy(h.at).addScaledVector(h.arm, -.018)
    fist.arm.copy(h.arm); fist.up.set(0, 1, 0)
  }
  W.point = fist.at
  for (let k = 1; k <= 24; k++) { out = smooth(k / 24); await wait(.03) }
}

// Once the medic has finished, Ravi offers his match from the bench on Tan’s right.
async function matches() {
  const wrist = V3(60.062, 1.04, -.31), sat = fig.it.on; fig.it.on = false   // from here Rahim's arm, across from you, would look like the other half of Ravi's
  Object.assign(fist, { on: true, k: 1, open: 0, bare: true, whole: false, pinch: false, pull: [-.9, -.9], show: [false, false] })
  fist.arm.set(.92, -.38, -.12).normalize()
  fist.up.set(.1, .75, .65)
  fist.along = V3(-1, .06, 0).normalize()
  fist.at.copy(wrist)
  fist.hold = null
  W.point = fist.at; H.beamTo = 0
  H.medicAt.set(59.95, 2.05, .12); H.medicAim.copy(wrist).add(V3(.09, -.04, -.01)); H.medicOn = .8   // from the roof: his whole forearm is in it, not only his fist
  resetRig('ridePalm'); tinted(hand.mesh.material, 3.3, 2.3, 1.75); fist.dim = true
  await eyes(0, .75)
  await memory('Ravi’s leg was bandaged. He nudged me with his fist.', 3.2)
  R.open = true; R.tapped = false; guideTo('Tap his hand to open it', () => knuckles()[0], { words: 1.6 }); await asked(() => R.tapped); R.open = false; untip(); fist.show = [true, false]
  // his hand turns over, and opens
  const arm = fist.arm.clone(), back = fist.up.clone().addScaledVector(arm, -fist.up.dot(arm)).normalize(), eye = cam.position.clone().sub(wrist), face = eye.addScaledVector(arm, -eye.dot(arm)).normalize().negate(), full = atan2(V3(0, 0, 0).crossVectors(back, face).dot(arm), back.dot(face))
  for (let k = 1; k <= 22; k++) { fist.up.copy(back).applyAxisAngle(arm, full * smooth(k / 22)); await wait(.03) } { const lit = H.medicAt.clone(), near = cam.position.clone().add(V3(.02, .30, .16)); for (let k = 1; k <= 26; k++) { fist.open = smooth(k / 26); H.medicAt.lerpVectors(lit, near, fist.open); H.medicOn = .8 - .22 * fist.open; await wait(.03) } } buzz(14);   // the light comes over your shoulder, into his palm and not onto the backs of his fingers
  play('tap', { g: .4, rate: 1.8 })
  await memory(G.knows ? 'It was his match. He’d kept it.' : 'He told me his was the short one.', 2.4); await beside(() => { const d = wayOf(0), p = footOf(0), z = fist.arm.clone(); return { p: p.addScaledVector(z, -.0135), d } }); fist.show = [true, true]; drop(); await wait(1.1)
  await memory(G.knows ? 'Just like he said. They were both long.' : 'They were both long. Whichever one I picked, I would have gone first.', 2.7)
  if (!G.knows) {
    await lee('y_broke', .3)
    const h = await speak('r_carry', 'Ravi', { via: 'head', wet: .15 }, .4)
    await wait(h.len + .4)
  }
  await eyes(1, .65)
  fist.show = [false, false]
  Object.assign(fist, { on: false, k: 0, bare: false, pinch: false, hold: null, open: 0 })
  W.point = null; H.medicOn = H.medic = 0; H.beamTo = 0; fig.it.on = sat; resetRig('jeep')
}
/** You lay yours down next to his. */
async function beside(spot) {
  let k = 1; const at = () => { const q = spot(), up = V3(0, 1, 0).transformDirection(cam.matrixWorld); return { p: q.p.addScaledVector(up, .05 * k).addScaledVector(cam.position.clone().sub(q.p).normalize(), .012 + .05 * k), d: q.d } }
  H.stick = 1; reach(() => { const a = at(); H.base = a.p.clone(); H.at.copy(a.p).addScaledVector(a.d, .046); return { at: H.base.clone().addScaledVector(a.d, .010), up: V3(.5, .5, .8).transformDirection(cam.matrixWorld), sx: .20, sy: -.46, sz: -.02 } }, 'pinch', 'i')
  await wait(.55); for (let n = 1; n <= 20; n++) { k = 1 - smooth(n / 20); await wait(.03) } H.stick = 0; play('tap', { g: .5, rate: 2 }); buzz(12)
}
/** Keep hold of him until they have the stretcher under him. */
async function stretcher(holding) {
  await offerHand()
  play('mud0', { at: X(1.2, .1, -1).toArray(), g: 1 }); play('clack', { at: X(1, .2, -.4).toArray(), g: .8, rate: .7, delay: .5 }); H.medicOn = .7; const M = [medic.x, .9, medic.z], says = async (n, gap = .3) => { medic.up = -.5; medic.turn = .5; const h = medic.voice = await speak(n, 'Medic', { at: M, g: 1.9, wet: .4, ref: 1.4 }, gap); await wait(h.len + gap); medic.voice = null; medic.up = medic.turn = 0 }
  W.near = .75; R.hold = !holding; R.held = !!holding; const text = () => saved.assist ? 'Tap to hold Ravi’s hand' : 'Press and hold Ravi’s hand'; if (!holding) guideTo(text(), () => knuckles()[0], { first: .2, words: .8 }); let t = 0, since = 0, last = clock.now, was = false, lost = 0, said = 0, warned = 0, start = clock.now
  const grip = () => reach(() => ({ at: fist.at.clone().addScaledVector(fist.arm, -.032).add(V3(0, .020, 0)), up: V3(0, 1, .2), ...(G.late ? { sx: .34, sy: -.42, sz: -.10 } : { sx: .36, sy: -.46, sz: -.04 }) }), 'grip', 'm')
  while (t < 6.4 && R.on) {
    await wait(.04); const now = clock.now, dt = now - last; last = now
    if (R.held) { if (!was) { was = true; since = now; grip(); untip(); H.nod = 0; H.brow = .3; buzz(14); lost = 0 } t += dt
      if (t > 1.2 && said < 1) { said = 1; lee('y_sunday', .2).then(async () => { H.smile = .6; await ravi('r_plates', .3); H.smile = .2 }) } if (t > 2.4 && said < 2) { said = 2; play('drag', { at: X(.6, .1, .5).toArray(), g: 1, rate: .9 }); caption('(They push the stretcher in beside him.)', '', 2.4, 2) } if (t > 4.6 && said < 3) { said = 3; play('drag', { at: X(.6, .1, .5).toArray(), g: 1, rate: .8 }) }
    } else { if (was) { was = false; drop(); buzz(10); if (now - since < .7 && !saved.assist) guideTo('Keep holding his hand', () => knuckles()[0], { first: 0, words: 0 }) } lost += dt; H.nod = min(.5, lost * .22); H.brow = -.6; if (lost > 1.6 && now - warned > 6 && now - start > 3) { warned = now; await says('d_hold', .1); last = clock.now; guideTo(text(), () => knuckles()[0], { first: 0, words: 0 }) } if (now - start > 26) R.held = true }
  }
  untip(); await says('d_lift', .1); rig.jolt = .5; play('grip', { at: X(.5, .4, .8).toArray(), g: .8 }); buzz([20, 40, 60]); R.hold = false; await eyes(1, .9); drop(); fist.hold = null; fist.on = false; fist.k = 0; offer(0); lift(false); pose('')
}
/** Two people carry him, and a third one is waiting to be told that he can come. */
async function together() {
  const road = -4.55; let cx = -2.45; const mid = () => { const y = .80 + .012 * sin(medic.phase * 2) * medic.go; Object.assign(H.litter ||= {}, { x: cx, y, z: road, yaw: -PI / 2 }); setLitter(H.litter); medic.x = cx - 1.42; medic.z = road; sgt.x = cx + 1.42; sgt.z = road }
  Object.assign(ST.outside, { p: [-.75, 1.55, -1.75], at: [-2.35, 1.02, road] }); H.medicOn = H.medic = 0; lift(false); pose('carried'); resetRig('outside'); hush(1, .8); level('zinc', .3, .6); level('water', .9, .8)
  boy.grip = false; held(false); marks(false); stand(-2.75, road - .78, .35, { dead: .42, shine: .14 }); boy.bow = boy.bowTo = 1; boy.arm = boy.armTo = 0
  bring(cx + 1.42, road, { aim: V3(cx - 4, 1.1, road), wet: true, lit: 1.2, torch: false, yaw: -PI / 2, carry: 1 }); sgt.up = 0; Object.assign(medic, { mode: 'carry', yaw: -PI / 2, lit: 1.1, was: null }); mid()
  Object.assign(glare, { on: true, x: -9.6, y: 1.0, z: -5.6 }); glare.k = .8; night({ moon: .5 }); H.own = true; H.beamTo = 1.15; W.point = null; W.near = 0
  const march = async (d, v) => { let n = 0, last = clock.now; for (let t = 0; t < d / v;) { await wait(.016); const dt = min(.1, clock.now - last); last = clock.now; t += dt; cx -= dt * v; mid(); if (t > n) { n += .52; play('mud' + (R.foot = ((R.foot || 0) + 1) % 3), { at: [cx + 1.4, .05, road], g: .8 }) } } }
  await eyes(0, 1.2); await march(.75, .62); await wait(.5); await memory('The medic was with Ravi. Nobody was with Rahim.', 2.8)
  const S = [cx + 1.4, 1.55, road]; if (!rig.grab) turnTo(-2.45, 1.22, road - .4, 1.2); sgt.face = V3(fig.it.x, 1.4, fig.it.z); sgt.hurt = .6; await sergeant('s_rahim', S, 1.1, { g: 2, ref: 2.2 }); boy.bowTo = 0; await wait(1.9); await sergeant('s_together', S, 1.1, { g: 2, ref: 2.2 })
  sgt.face = null; if (!rig.grab) turnTo(-3.4, 1.1, road, 2.4); let gone = false
  ;(async () => { await wait(1.1); for (let last = clock.now, n = 0; !gone;) { await wait(.016); const dt = min(.1, clock.now - last); last = clock.now; const go = atan2(sin(-PI / 2 - fig.it.yaw), cos(-PI / 2 - fig.it.yaw)); fig.it.yaw += go * min(1, dt * 2.6); if (abs(go) > .9) continue; fig.it.x -= dt * .80; if ((n += dt) > .55) { n = 0; play('mud1', { at: [fig.it.x, .1, fig.it.z], g: .8 }) } } })()
  wait(3.4).then(() => eyes(1, 1.8)); await march(4.2, .78); gone = true; away(); pose(''); H.own = false; sgt.carry = 0; dismiss(); await wait(.2)
}

// ---- the jeep ----------------------------------------------------------------
let car = null
const N = 'float h(float p){return fract(sin(p*127.1)*43758.5);}float n(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}'
function buildCar() {
  car = new Group(); const add = (m, x, y, z, ry = 0, rx = 0) => { m.position.set(x, y, z); m.rotation.set(rx, ry, 0); m.layers.set(1); m.frustumCulled = false; car.add(m); return m }
  // the trees going by, a lamp now and then, and rain on the plastic
  add(new Mesh(quad(7, 2.2), flatMat(N + `
    uniform float pass,lx;
    uniform sampler2D tDet;
    void main(){
      vec2 pane=T*vec2(7.,2.2);
      float y=pane.y;
      // Soft, distant gaps in the forest. Near trunks move faster than
      // the far canopy, while the condensation stays on the vinyl.
      vec2 farUV=vec2(pane.x*.88+time*.42,y*.81);
      float leaf=texture(tDet,farUV).r*.45+.28;
      float crown=n(farUV.x*2.)*.55+n(farUV.x*6.+y)*.20+leaf*.25;
      float haze=smoothstep(.41,1.41,y+.48-crown);
      vec3 c=mix(vec3(.002,.003,.004),vec3(.013,.024,.040),haze);
      float track=pane.x+time*4.5;
      for(int i=0;i<2;i++){
        float u=track*(.44+.25*float(i))+y*.07-time*.78;
        float id=floor(u);
        float centre=.25+.5*h(id+7.);
        float line=abs(fract(u)-centre-.078*y*(h(id)-.5));
        float trunk=1.-smoothstep(.018,.064+.085*h(id+3.),line);
        c*=1.-trunk*(.32+.34*float(i));
      }
      vec2 lampPos=vec2((T.x-lx)*7.,y-1.12);
      float radius=length(lampPos);
      float halo=exp(-radius*4.7);
      c+=vec3(1.,.54,.25)*pass*(.65*exp(-radius*21.)+.081*halo);
      float mist=texture(tDet,pane*vec2(.92,.47)).r;
      c*=.95+.10*mist;
      // A few joined trails bend sideways as they run down the window.
      float stream=pane.x*8.+.105*sin(14.*y+pane.x*6.)+.047*sin(38.*y);
      float seed=h(floor(stream));
      float trail=1.-smoothstep(.004,.029,abs(fract(stream)-.5));
      float tip=fract(seed*17.-time*(.09+.19*seed))*1.7+.2;
      float run=trail*step(.63,seed)*smoothstep(tip-.02,tip+.01,y)*exp(-7.*abs(y-tip));
      run*=smoothstep(.3,.65,mist);
      c+=vec3(.024,.039,.057)*run*(.58+halo*pass);
    // Each bead has its own starting height, speed and short, fading tail.
    for(int i=0;i<2;i++){
      vec2 uv=T*vec2(153.,18.)*(1.+.62*float(i));
      uv.x+=.14*sin(uv.y*1.2)+uv.y*.18;
      float col=floor(uv.x);
      uv.y+=h(col+9.)*13.+time*(.14+1.35*pow(h(col+2.),4.));
      float id=col+mod(floor(uv.y),61.)*173.;
      vec2 d=fract(uv)-vec2(.21+.58*h(id),.12+.55*h(id+18.));
      float size=.025+.112*h(id+2.);
      float bead=length(d*vec2(1.,2.5))/size;
      float tail=exp(-abs(d.x)*27.-abs(d.y)*6.)*step(0.,d.y);
      float rim=smoothstep(.38,.85,bead)*(1.-smoothstep(.85,1.22,bead));
      c+=vec3(.014,.020,.027)*(.65+2.4*pass)*(.26*tail+rim*(.23+.7*step(d.y,0.)))*step(.51,h(id+5.));
    }
      c+=vec3(.10,.14,.22)*flash;
      o=vec4(grade(c),1.);
    }`, { pass: { value: 0 }, lx: { value: .5 } })), 0, 1.55, -2.1)
  // The rear tub. Batch the fixed fittings by finish so the bolts, webbing
  // and roof bows don't each cost a draw call on a phone.
  const pass = { value: 0 }, lx = { value: .5 }, wetk = { value: 0 }
  car.view = car.children[0].material
  car.view.uniforms.pass = pass
  car.view.uniforms.lx = lx
  const batches = new Map()
  function part(g, finish, x,y,z, rx=0,ry=0,rz=0) {
    if (g.index) g = g.toNonIndexed()
    g.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z)
    if (!batches.has(finish)) batches.set(finish,[])
    batches.get(finish).push(g)
  }
  const box = (finish,x,y,z,w,h,d,r=.005,rx=0,rz=0) =>
    part(new RoundedBoxGeometry(w,h,d,2,r),finish,x,y,z,rx,0,rz)
  const pipe = (x,y,z,r,length,tilt=0,roll=0) =>
    part(new CylinderGeometry(r,r,length,12), 'steel',x,y,z,tilt,0,roll)
  const half = Math.PI/2
  // A sagging hood, and the folded canvas around three clear vinyl lights.
  const hood = quad(3.8,2.4,40,16)
  const hp = hood.attributes.position
  for (let i=0;i<hp.count;i++) {
    const x=hp.getX(i), y=hp.getY(i)
    hp.setZ(i,.048*Math.cos((x+.06)*5.8)+.008*Math.sin(33*x+3*y)-.064*y*y)
  }
  hood.computeVertexNormals()
  add(new Mesh(hood, flatMat(`
    uniform sampler2D tDet;
    uniform float pass;
    void main(){
      float fold=texture(tDet,O.xy*vec2(1.7,.34)).r;
      vec3 base=vec3(.013,.016,.011)*(.5+fold)*(.86+N.z*.4);
      o=vec4(grade(base*(.27+.58*pass)),1.);
    }`,{pass})),0,1.99,-.9,0,-half)
  box('canvas',0,1.90,-1.84,3.8,.39,.075,.032)
  box('canvas',0,.71,-1.84,3.8,.65,.072,.03)
  for(const y of [1.025,1.717]){
    box('binding',0,y,-1.792,3.8,.042,.024)
    pipe(0,y+(y>1.5?.08:-.07),-1.74,.025,3.8,0,half)
  }
  for(const x of [-1.55,-.48,.60,1.68]){
    box('canvas',x,1.38,-1.84,.132,.84,.08,.028)
    for(const side of [-1,1]) box('binding',x+side*.058,1.37,-1.79,.022,.68,.015)
    pipe(x,1.28,-1.714,.026,1.06,-.09)
    pipe(x,1.87,-1.57,.026,.34,1.01)
    pipe(x,1.93,-.63,.026,1.65,half)
    for(const y of [1.08,1.65]){
      box('web',x,y,-1.70,.093,.058,.087,.013)
      pipe(x,y,-1.65,.011,.012,half)
    }
    // Buckled tie-downs with a loose tail.
    const sx=x+.158
    box('web',sx,1.84,-1.68,.048,.26,.024,.006,.15)
    box('steel',sx,1.737,-1.64,.065,.048,.016)
    box('web',sx-.009,1.668,-1.62,.043,.153,.014,.004,.22,-.13)
    pipe(sx-.014,1.62,-1.596,.006,.009,half)
  }
  // Pressed wheel box, individual vinyl pads and stitched piping.
  box('paint',0,.40,-1.47,3.65,.40,.50,.036)
  for(let i=-3;i<=3;i++){
    const x=.05+i*.46
    box('seat',x,.628,-1.46,.458,.127,.53,.047)
    box('seat',x,.839,-1.625,.458,.308,.128,.048,-.14)
    box('binding',x,.653,-1.201,.404,.009,.011)
    for(const y of [.78,.88]) box('binding',x,y,-1.56-(y-.84)*.14,.366,.006,.009)
    for(const side of [-1,1]) pipe(x+side*.16,.555,-1.218,.012,.02,half)
  }
  // Stretchers have a rolled hem wrapping the poles. Let the centre sag.
  for (const side of [-1,1]){
    pipe(0,.60+side*.14,-.50-side*.277,.018,3.4,0,half)
    for(const x of [-.18,.18]) pipe(x,.60+side*.14,-.50-side*.277,.024,.055,0,half)
  }
  const finishColour = {
    steel: [.039,.045,.042], paint:[.037,.044,.033], canvas:[.057,.061,.037],
    binding:[.012,.014,.011], web:[.092,.084,.052], seat:[.028,.033,.025]
  }
  for(const [finish,parts] of batches){
    const mat = flatMat(`
      uniform sampler2D tDet;
      uniform float pass,lx,wetk;
      void main(){
        vec3 n=normalize(N), v=normalize(eye-P);
        vec2 uv=O.xy+vec2(.31,.79)*O.z;
        vec4 grain=texture(tDet,uv*7.);
        float wear=texture(tDet,uv*1.2).r;
        vec3 base=vec3(${finishColour[finish].join(',')});
        float gloss=${finish==='steel'?'1.0':finish==='seat'?'.46':'.11'};
        float sweep=exp(-2.4*abs(O.x-(lx-.5)*4.));
        vec3 key=normalize(vec3((lx-.5)*3.-O.x,1.56-O.y,-1.05-O.z));
        vec3 fill=normalize(vec3(-.72,.56,.38));
        vec3 light=vec3(.10,.15,.215)*(.31+.69*max(0.,dot(n,fill)));
        light+=vec3(1.,.61,.28)*pass*(.08+.86*sweep)*(.24+.76*max(0.,dot(n,key)));
        float edge=pow(1.-abs(dot(v,n)),3.);
        float spec=pow(max(0.,dot(n,normalize(v+key))),32.);
        vec3 c=base*light*(.51+.59*wear+.4*grain.g);
        c+=gloss*(vec3(.012,.022,.037)*edge+vec3(.14,.091,.042)*pass*spec);
        // Long soft reflections of the side windows across curved metal.
        vec3 rv=reflect(-v,n);
        float strip=1.-smoothstep(.07,.23,abs(rv.y-.16+.06*O.y));
        float bevel=smoothstep(.42,.98,abs(rv.x));
        c+=gloss*bevel*strip*vec3(.034,.062,.102)*(.6+.7*wear);
        c+=base*vec3(.13,.072,.037)*pass*sweep*(.3+.7*edge);
        #ifdef SEAT
          // Water pools only on the horizontal cushion. The upright vinyl
          // stays dark, with narrow runs leading down to the crease.
          vec2 q=O.xz-vec2(.05,-1.425);
          float top=smoothstep(.46,.88,n.y)*smoothstep(.64,.68,O.y);
          float bank=length(q*vec2(5.4,6.6))+.08*sin(q.x*65.+q.y*19.)+.12*(wear-.5);
          float pool=top*(1.-smoothstep(.88,1.02,bank));
          float damp=(1.-smoothstep(.38,.99,length(vec2(q.x*5.4,(O.y-.73)*5.1))));
          float drip=texture(tDet,O.xy*vec2(3.4,.14)).r;
          damp*=smoothstep(.41,.65,drip)*step(O.z,-1.5);
          float shadow=(1.-wetk)*exp(-dot(q,q)*17.);
          c*=.72+.28*smoothstep(.69,.98,O.y);
          c*=1.-.76*shadow;
          c*=1.-wetk*(.54*pool+.31*damp);
          float glint=exp(-abs(q.x-(lx-.5)*.78+.025*(grain.b-.5))*31.);
          float shine=.33+.45*grain.r+.22*wear;
          float reflection=exp(-abs(q.x+.04+.008*sin(121.*q.y+grain.r))*36.);
          vec3 lightOnWater=vec3(.011,.019,.030)*(.15+.6*shine+reflection*shine)
            +vec3(.11,.085,.056)*glint*pass;
          c+=wetk*(pool+.12*damp)*lightOnWater;
        #endif
        o=vec4(grade(c),1.);
      }`,{pass,lx,wetk})
    if(finish==='seat') mat.defines.SEAT=1
    add(new Mesh(mergeGeometries(parts),mat),0,0,0)
  }
  // the stretcher between you
  const sling=quad(3.4,.62,54,24)
  const pos=sling.attributes.position
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i), y=pos.getY(i)
    pos.setZ(i,(1-(y/.31)**2)*(-.036+.006*Math.sin(51*x+4*y)))
  }
  add(new Mesh(sling, flatMat(N + `
    uniform float pass;
    void main(){
      float edge=min(T.y,1.-T.y);
      float seam=1.-smoothstep(.002,.005,abs(edge-.062));
      float thread=step(.37,fract(T.x*285.));
      float fold=n(48.*T.x+2.*sin(6.*T.y)+n(15.*T.y));
      float weave=.84+.16*h(floor(T.x*1100.)+153.*floor(T.y*240.));
      float sag=smoothstep(0.,.30,edge);
      float strap=abs(abs(T.x-.5)-.048);
      vec3 canvas=vec3(.034,.04,.026)*(.42+.58*sag)*(.5+.55*fold)*weave;
      canvas*=1.+seam*(thread-.44);
      vec3 webbing=vec3(.011,.014,.009)*(.75+.3*thread+.4*smoothstep(.006,.008,strap));
      canvas=mix(webbing,canvas,smoothstep(.008,.009,strap));
      o=vec4(grade(canvas*(.23+1.08*pass)),1.);
    }`, { pass })), 0, .60, -.50, 0, -1.1)
  car.wetk=wetk
  car.position.set(60, 0, 0); scene.add(car)
}
/** An engine is a low note and a rattle. */
async function drive(n) { for (let i = 0; i < n; i++) { play('jeep', { via: 'head', g: .8 }); await wait(3.7) } }
async function jeep(reveal = false) {
  car || buildCar(); car.visible = true; hush(.5, .6); level('zinc', .4, .6); level('water', 0, .6); lamp(false); H.beam = 0; H.expo = 2.6; night({ moon: .2, spill: 0, amb: .7 }); glare.on = false; glare.k = 0; dismiss(); resetRig('jeep'); boy.bow = boy.bowTo = .15; stand(60.05, -1.44, .9, { y: -.40, gain: .59, lit: .5 }); let on = true, gone = false, pass = 0
  ;(async () => { while (on) { play('jeep', { via: 'head', g: .85 }); await wait(3.6) } })(); (async () => { while (on) { rig.shake = max(rig.shake, .05 + random() * .07); await wait(.35 + random() * .5) } })()
  const all = v => { car.view.uniforms.pass.value = v }, sweep = async (k = 1) => { for (let t = 0; t <= 1; t += .022) { pass = k * sin(t * PI) ** 2; all(pass); car.view.uniforms.lx.value = -.1 + 1.2 * t; H.beamAt.set(58.7 + 2.7 * t, 1.75, -.55); H.beamAim.set(60.05, 1.12, -1.42); H.beam = H.beamTo = pass * .8; await wait(.03) } all(0); H.beam = H.beamTo = 0 }
  car.wetk.value = 0
  if (reveal) await matches()
  await eyes(0, 1.2); memory('Sergeant was driving. He kept looking in the mirror, at the seat across from me.', 4); await sweep(); await wait(1.2); turnHim(1.6, 3); await sweep(); await wait(.6)
  await memory('We drove past our bunk, and the third door, to the medical centre.', 2.8); fig.it.on = false; car.wetk.value = 1; play('drip', { at: [60, .6, -1.3], g: 1 }); await sweep(1.1); play('drip', { at: [60, .6, -1.3], g: 1 }); await memory('When I looked back at Rahim, his seat was empty, and soaking wet.', 3.6); await eyes(1, 1.4); on = false; car.visible = false; await wait(.4)
}

// ---- too late ------------------------------------------------------------------
async function tooLate() {
  fist.cold = true
  await memory('His hand was cold.', 2.2)
  level('night', .1, 1)
  R.see = true; R.tapped = false; guideTo('Tap Ravi to wake him', V3(RAVI.x, .66, RAVI.z), { words: .4 }); await asked(() => R.tapped); R.see = false; untip(); play('cloth', { at: [RAVI.x, .6, RAVI.z], g: 1.1 }); buzz([18, 60, 18]); rig.jolt = .12; lee('y_ravi', .6); await wait(.5); play('cloth', { at: [RAVI.x, .6, RAVI.z], g: 1.2, rate: .9 }); buzz([24, 50, 24]); rig.jolt = .16; await wait(1.7)
  medic.work = V3(0, .42, .40); turnTo(medic.x, 1.02, medic.z, 1.1); medic.up = -.95; medic.turn = .55; await wait(1.3); let no = true; (async () => { for (let t = 0; no; t += .03) { medic.turn = .55 + .30 * sin(t * 4.2) * max(0, 1 - t / 2.4); await wait(.03) } })()
  await memory('I looked at the medic. He shook his head.', 3.4); no = false; medic.up = -.1; medic.turn = 0; go('kneel', 1.2); await wait(1); drop()
  // his other hand: you turn it over, and what he was holding is in it
  const mine = turnHand(0, 0), g = obj.ravi_slump.geometry
  if (mine) {
    Object.assign(ST.other, { p: [mine.at.x - .17, .60, mine.at.z - .30], at: [mine.palm.x, mine.palm.y, mine.palm.z] })
    const put = (a, b) => { const h = turnHand(a, b); fist.at.copy(h.at); fist.arm.copy(h.arm); fist.lone = b > .02 || a > .9 ? { at: h.palm.clone().addScaledVector(h.along, -.023), along: h.along } : null }
    fist.on = false; fist.k = 0; put(0, 0); H.beamTo = .62; W.point = fist.at; go('other', 1.6); await memory('His other hand was closed around something.', 2.6); for (let k = 1; k <= 26; k++) { put(k / 26, 0); await wait(.03) }
    R.open = true; R.tapped = false; guideTo('Tap his hand to open it', () => knuckles()[0], { words: 1.6 }); await asked(() => R.tapped); R.open = false; untip(); for (let k = 1; k <= 40; k++) { put(1, smooth(k / 40)); await wait(.03) } buzz(14); await wait(.8)
  } else {
    const at = V3(.117, .112, 1.107), back = V3(.62, .42, .62).normalize(), top = V3(0, 1, 0); top.addScaledVector(back, -top.dot(back)).normalize(); const palm = PI * .94, turn = a => { fist.arm.copy(back); fist.at.copy(at).addScaledVector(back, -.018); fist.up.copy(top).applyAxisAngle(back, a) }
    g.setDrawRange(0, g.parts[1]); Object.assign(fist, { on: true, k: 1, open: 0, bare: false, hold: null, pull: [-.9, -.9], show: [false, false] }); turn(0); H.beamTo = .5; go('other', 1.6); await memory('His other hand was closed around something.', 2.6); for (let k = 1; k <= 26; k++) { turn(palm * smooth(k / 26)); await wait(.03) }
    fist.show = [true, false]; R.open = true; R.tapped = false; guideTo('Tap his hand to open it', () => knuckles()[0], { words: 1.6 }); await asked(() => R.tapped); R.open = false; untip(); for (let k = 1; k <= 34; k++) { fist.open = smooth(k / 34); await wait(.03) } buzz(14); await wait(.8)
  }
  if (mine && fist.lone) { const L = fist.lone, z = V3(0, 0, 0).crossVectors(L.along, turnHand(1, 1).up).normalize().multiplyScalar(.0125); if (z.dot(fist.arm) < 0) z.negate(); await memory('It was his match.', 1.9); await beside(() => ({ p: L.at.clone().add(z), d: L.along.clone() })); L.beside = z; drop(); await wait(.7); await memory('It was as long as mine.', 2.6) } else await memory('His match. It was as long as mine.', 3.2)
  await memory('He never broke one. He just wanted me to go first.', 4); await eyes(1, 1.8); fist.lone = null; fist.on = false; fist.k = 0; turnHand(0, 0); W.point = null; g.setDrawRange(0, g.parts[0])
}
