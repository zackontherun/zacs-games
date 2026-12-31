// Going back. The range road, the boy beside the hut, and Ravi under the telephone.
import { Mesh, Group, CylinderGeometry } from 'three'
import { U, cam, obj, scene, quad, flatMat } from './gfx'
import { H, show, pose, warm, loadHutNow, chest, offer, otherHand } from './hut'
import { W, V as V3, hitBox, fig, nearest, across } from './world'
import { rig, ST, reset as resetRig, turnTo, go, smooth } from './rig'
import { play, level, hush, dread } from './audio'
import { clock, wait, until } from './clock'
import { G, saved } from './state'
import { memory, caption, tip, untip, guideTo, missed, titleCard, eyes, choose } from './ui'
import { reach, drop } from './hand'
import { fist } from './match'
import { addTargets, buzz } from './touch'
import { speak, sergeant } from './speech'
import { glare } from './glare'
import { sgt, bring, dismiss, walkTo } from './sarge'
import { boy, resetBoy } from './boy'
import { leave as leaveHut } from './range'
const { random, hypot, atan2, sin, cos, max, min, abs, PI } = Math
/** What the player can do right now. */
export const R = { walk: false, hold: false, held: false, step: 0, on: false }
const BOY = [-.35, -3.3], RAVI = V3(.43, .40, .97), PATH = ['road0', 'road1', 'road2', 'road3', 'road4', 'road5']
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
  outside: { p: [.62, 1.45, -1.15], at: [-1.6, 1.12, -3.9], look: [.7, .4, .4], hut: 1 },
  jeep: { p: [60, 1.18, 0], at: [60.05, 1.10, -1.2], look: [.75, .3, .35], hut: 1 }
})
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
const lamp = on => { W.torch = W.torchOn = on; H.own = on; H.beamTo = on ? 1.75 : 0; for (const o of [obj.torch, ...obj.torch.children]) on ? o.layers.enable(1) : o.layers.disable(1); W.leftHand?.layers[on ? 'enable' : 'disable'](1) }
const night = o => { Object.assign(W.T, { lamp: 0, corr: 0, moon: .34, tube: 0, spill: .16, amb: .85, ...o }); Object.assign(W.L, W.T) }

// ---- him ---------------------------------------------------------------------
function stand(x, z, yaw, o = {}) { Object.assign(fig.it, { on: true, x, z, yaw, y: 0, lit: 1.3, warm: 0, gain: .34, rx: 0, rz: 0, ...o }); obj.fig_it.layers.enable(1) }
const toYou = () => atan2(rig.p.x - fig.it.x, rig.p.z - fig.it.z)
async function turnHim(yaw, secs) { const a = fig.it.yaw, d = Math.atan2(sin(yaw - a), cos(yaw - a)); for (let t = 0; t < secs; t += .03) { fig.it.yaw = a + d * smooth(t / secs); await wait(.03) } fig.it.yaw = a + d }
/** Where his left arm has to go, in his own space, to point at a place. */
function aimAt(p) { const d = p.clone().sub(V3(fig.it.x, 1.3, fig.it.z)).normalize(), c = cos(fig.it.yaw), s = sin(fig.it.yaw); boy.aim.set(d.x * c - d.z * s, d.y, d.x * s + d.z * c) }

const HAND = V3(.47, .24, .98), knuckles = () => [.06, 0, -.10].map(k => fist.at.clone().addScaledVector(fist.arm, -k))
const onHand = (chain, x, y) => saved.assist || nearest(x, y, chain) < min(140, max(80, across(chain[0], .10))) ? .001 : null
addTargets([
  { id: 'onward', when: () => H.on && R.walk, hit: r => { const d = r.direction, x = fig.it.x - rig.p.x, z = fig.it.z - rig.p.z; return (d.x * x + d.z * z) / (hypot(d.x, d.z) * hypot(x, z) || 1) > .72 ? .5 : null }, tap: () => { R.tapped = true } },
  { id: 'toRavi', when: () => H.on && R.see, hit: r => hitBox(r, [.42, .35, .95, 1.3, 1.2, 1.2]), tap: () => { R.tapped = true } },
  // his hand, with room for a thumb. Anywhere else points at it again
  { id: 'takeHand', exact: true, when: () => H.on && R.take, hit: (r, x, y) => onHand([HAND], x, y), tap: () => { R.tapped = true } },
  { id: 'holdHand', exact: true, when: () => H.on && R.hold, hit: (r, x, y) => onHand(knuckles(), x, y), grab: () => { R.held = saved.assist ? !R.held : true; return { move() {}, up() { if (!saved.assist) R.held = false } } } },
  { id: 'openHand', exact: true, when: () => H.on && R.open, hit: (r, x, y) => onHand(knuckles(), x, y), tap: () => { R.tapped = true } },
  { id: 'offHand', when: () => H.on && (R.take || R.open || R.hold && !R.held), hit: () => .9, tap: () => { buzz(6); missed() } }
])

/** Hafiz, very small, out of a receiver on the floor of the hut. */
async function hafiz() { let i = 0; while (R.on && !R.found) { const n = G.late ? 'z_late' : i++ % 3 === 2 ? 'z_stay' : 'z_talk'; if (!R.quiet) { const far = hypot(rig.p.x - .45, rig.p.z - 1); play(n, { at: [.45, .3, .95], g: 2.2, ref: 1.1, roll: .75, lp: 2600, wet: .2 }); if (far < 7.5) caption(G.late ? 'Ravi? Ravi, can you hear me?' : n === 'z_stay' ? 'Ravi. Don’t sleep. They’re coming.' : 'Ravi. Ravi, talk to me.', 'Hafiz, from a telephone somewhere ahead', 2.6, 1) } await wait(6.5 + random() * 3) } }
/** Sergeant is a few steps behind, with his torch on the road. */
async function follow() { while (R.on && !R.beside) { sgt.aim.set(rig.p.x + 2.5, .7, rig.p.z + .6); const f = V3(rig.p.x + 1, 0, rig.p.z - .3).sub(V3(-.5, 0, -3)).normalize(), t = rig.p.clone().add(V3(-3.1, 0, -.55)); glare.x += (t.x - glare.x) * .03; glare.z += (t.z - glare.z) * .03; glare.y = 1.42 + .05 * sin(clock.now * 5); if (!R.looked && R.step > 0 && facing(glare.x, glare.z, .82)) { R.looked = true; memory('I looked behind me. This time, somebody really was there.', 3) } await wait(.03) } }

export async function rescue(from = 0) {
  for (const k in R) delete R[k]; Object.assign(R, { step: 0, on: true }); G.phase = 'rescue'; G.busy = true
  if (U.shut.value < .9) await eyes(1, .6)
  hush(.35, .4); level('fan', 0, .2); let ok = null; loadHutNow().then(v => { ok = v ? 'yes' : 'no' })
  drive(2); await titleCard(G.late ? '0035' : '0005', G.late ? 'The range road. Nobody was answering the phone.' : 'The range road. Hafiz was still on the phone with Ravi.', 4); await until(() => ok, 14); if (ok !== 'yes') { await memory('Sergeant found Ravi under the telephone.', 3); return }
  warm(); show(true); Object.assign(H, { extra: false, near: false, box: false, boxK: 0, flame: 0, flameTo: 0, ember: 0, emberTo: 0, beam: 0, beamTo: 0, rain: 1, handset: false, torch: false, morning: false, stick: 0, expo: 2.7, medicOn: 0 }); pose('slump'); night(); plank(true); resetBoy(); W.stay = true
  resetRig(PATH[from] || PATH[0]); R.step = from; stand(...BOY, .25); boy.bow = boy.bowTo = 1; lamp(true); rig.onStep = mud
  level('zinc', .12, .6); level('water', 1.2, .8); level('rain', 1.7, .8); level('rainOut', 1.2, .8); level('night', .7, 1)
  Object.assign(glare, { on: true, x: rig.p.x - 3, y: 1.45, z: rig.p.z - .6 }); play('clack', { at: [-11.5, .8, -5.6], g: .9, rate: .7 }); await eyes(0, 1.4)
  if (from === 0 || !from) bring(glare.x, glare.z, { aim: V3(rig.p.x + 2, .9, rig.p.z), wet: true, chase: true, pace: 2.2, lit: 1.15, onStep: (x, z) => play('mud' + (R.foot2 = ((R.foot2 || 0) + 1) % 3), { at: [x, .05, z], g: .7 }) })
  if (!from) { await sergeant('s_go', [glare.x, 1.55, glare.z], .2, { g: 2.4, ref: 2.4 }) } hafiz(); follow()
  if (from === 'under') { resetRig('road5'); R.beside = true; await under() } else if (from === 'match') { W.point = V3(.43, .50, 1.05); resetRig('face'); lift(true); pose('sit'); H.brow = -.4; H.tilt = -.10; H.arm = -.5; R.beside = R.found = true; glare.on = false; H.medicOn = .32; H.beamTo = .55; await matches(); await stretcher() } else if (from === 'face') { W.point = V3(.43, .50, 1.05); resetRig('kneel'); R.beside = R.found = true; glare.on = false; H.beamTo = .6 } else if (from === 'outside' || from === 'jeep') { R.beside = R.found = true; pose('') } else { await approach(); await point(); await under() }
  if (from === 'outside') await together(); if (from === 'match') ; else if (from === 'outside' || from === 'jeep') await jeep(); else if (G.late) await tooLate(); else await alive()
  if (R.on) { R.on = false; finishUp() }
}
const finishUp = () => { W.point = null; W.near = 0; fist.along = null; fist.pinch = false; H.offerAt = null; fist.hold = null; fist.on = false; fist.k = 0; lamp(false); plank(false); resetBoy(); obj.fig_it.layers.disable(1); fig.it.on = false; W.stay = false; glare.on = false; glare.k = 0; dismiss(); H.medicOn = H.medic = 0; H.own = false; drop(); leaveHut() }
/** What he is looking for out here, for whoever asks from the pause form. */
export const goal = () => R.found ? RAVI.clone() : V3(BOY[0], 1.2, BOY[1])
export const quitRescue = () => { dismiss(); if (R.on) { R.on = false; finishUp() } if (wood) plank(false) }

/** Six steps, each one the player's own. He is standing exactly where he stood before. */
async function approach() {
  let hinted = 0
  for (;;) {
    R.walk = true; R.tapped = false; const t0 = clock.now
    if (!hinted) { hinted = 1; wait(.8).then(() => { if (R.walk && !R.tapped) guideTo('Tap ahead to walk to the hut', V3(BOY[0], 1.2, BOY[1]), { first: 0, words: 1 }) }) }
    // Whoever stands still too long is told once more what to do, and then his own feet take him.
    until(() => R.tapped || !R.on, 11).then(v => { if (!v && R.walk && clock.now - t0 > 10.5) { guideTo(R.step > 2 ? 'Tap him to go closer' : 'Tap ahead to walk to the hut', V3(BOY[0], 1.2, BOY[1]), { first: 0, words: 0 }); if (!facing(...BOY, .6)) turnTo(BOY[0], 1.15, BOY[1], .7) } })
    await until(() => R.tapped || !R.on, 24); if (!R.on) return
    R.walk = false; untip(); R.step++; const n = PATH[R.step]
    if (R.step === 5) { rig.breath = 2.2; dread(.22, 1.5) }
    await go(n, R.step === 5 ? 2.2 : 1.9)
    if (R.step === 1) { await wait(.4); flash(1.1); buzz(18); await wait(.7); await memory('Somebody was standing beside the hut.', 2.4) }
    if (R.step === 2) { play('tap', { at: [4.4, -.2, -2.2], g: .8, rate: .6 }); caption('(Wood, knocking against the side of the drain.)', '', 2.6, 2) }
    if (R.step === 3) { hush(.75, 1); await memory('He was standing where we’d seen him the first time. I had to go past him.', 3.6) }
    if (R.step === 4) { turnHim(toYou(), 3.6); level('night', .1, 1); await wait(1.2); if (!facing(fig.it.x, fig.it.z, .85)) await memory('He didn’t move.', 1.8); else await wait(1.4) }
    if (R.step === 5) break
  }
  R.quiet = true; hush(.35, .8); turnHim(toYou(), 1.6); turnTo(BOY[0], 1.42, BOY[1], 1); play('drip', { at: [BOY[0], 1.4, BOY[1]], g: 1 }); await wait(1.4); play('drip', { at: [BOY[0], 1.4, BOY[1]], g: 1 }); play('heart', { via: 'head', g: .7 }); await wait(2.2)
}
/** Sergeant came back. So the boy helps. */
async function point() {
  R.beside = true; const S = [.52, 1.52, -3.62]; glare.x = S[0]; glare.z = S[2]; sgt.chase = false; sgt.pace = 1.7; walkTo([-1.55, -4.75], [-.35, -4.45], [S[0], S[2]]); sgt.aim.set(fig.it.x, .95, fig.it.z); sgt.face = V3(fig.it.x, 1.40, fig.it.z); if (!rig.grab) turnTo(-.12, 1.36, -3.52, 1.2); await until(() => hypot(sgt.x - S[0], sgt.z - S[2]) < .5, 5); play('mud1', { at: [S[0], .1, S[2]], g: 1 })
  await sergeant('s_back', S, 1, { g: 1.9 }); dread(0, 2); boy.bowTo = .12; await turnHim(atan2(S[0] - fig.it.x, S[2] - fig.it.z), 2.2); await wait(.8)
  await sergeant('s_where', S, .5, { g: 1.9 }); await wait(1.6)
  // his body turns a little, his face stays with Sergeant, and the arm comes up
  sgt.face = null; await turnHim(atan2(RAVI.x - fig.it.x, RAVI.z - fig.it.z) - 1.35, 1.5); aimAt(RAVI); boy.armTo = 1; play('cloth', { at: [fig.it.x, 1.2, fig.it.z], g: .9 }); buzz([12, 60, 24]); if (!rig.grab) turnTo(.1, 1.05, -2.6, .8); await wait(3.4)
  R.quiet = false; guideTo('Shine the torch where he’s pointing', null, { words: .8, secs: 7 }); await until(() => facing(RAVI.x, RAVI.z, .96), 6); if (!facing(RAVI.x, RAVI.z, .96)) turnTo(RAVI.x, .75, RAVI.z, 1); await wait(.8); untip()
}
async function under() {
  R.see = true; R.tapped = false; rig.breath = 1.6; if (!G.late) await lee('y_call', .1); guideTo('Tap to go to him', V3(RAVI.x, .72, RAVI.z), { words: 1.6 }); await until(() => R.tapped, 9); R.see = false; untip()
  boy.armTo = 0; await wait(.9); await go('within', 1.5); hush(.8, 1); level('zinc', .9, 1); level('water', .4, 1); R.found = true; W.point = V3(.42, .44, 1.02); Object.assign(glare, { on: false }); dismiss(); H.medicAt.set(1.6, 1.7, -2.4); H.medicAim.set(.42, .3, 1); H.medicOn = .35; H.beamTo = .62; await go('kneel', 1.7)
  await memory(G.late ? 'Ravi was under the telephone. He was still holding it.' : 'Ravi. His eyes were closed.', 2.6)
  R.take = true; R.tapped = false; guideTo('Tap his hand to take it', HAND, { words: 1.6 }); await until(() => R.tapped, 14); R.take = false; untip(); play('cloth', { via: 'head', g: .5 }); reach(() => ({ at: V3(.47, .24, .98), up: V3(0, 1, .3), sx: .2, sy: -.4, sz: -.1 }), 'grip', 'm'); buzz(16); await wait(1)
}

// ---- in time -----------------------------------------------------------------
const ravi = async (n, gap = .5, o = {}) => { const h = await speak(n, 'Ravi', { at: [.44, .62, 1.0], g: 2, wet: .2, ref: 1.2, face: true, ...o }, gap); H.voice = h; await wait(h.len + gap); H.voice = null }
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
/** Sergeant comes in under the roof. Whoever is asked can see who is asking. */
async function comes() { bring(1.05, -2.5, { aim: V3(.43, .5, 1.0), wet: true, lit: 1.1, pace: 1.6 }); Object.assign(glare, { on: true, x: .72, y: 1.4, z: -1.35 }); glare.k = 0; sgt.chase = true; W.point = null; W.near = 0; go('asks', 1.2); await wait(1.3); sgt.face = cam.position; return [.6, 1.6, -1.6] }
async function alive() {
  // he lifts his head
  flash(1.6); await wait(.05); lift(true); pose('sit'); H.brow = -.4; H.tilt = -.10; H.arm = -.5; H.nod = .25; drop(); W.point = V3(.43, .55, 1.08); go('face', .7); H.medicAt.set(1.7, 1.5, -1.2); H.medicAim.set(.42, .55, 1); H.medicOn = .32; H.beamTo = .55; await wait(1.4)
  H.nod = 0; H.smile = .35; await ravi('r_slow', .7); await lee('y_sorry', .6); H.smile = .5; await ravi('r_later', .8); H.smile = .1
  const S = await comes(); await sergeant('s_there', S, .1, { ref: 2 }); H.glance = -.3; let said = false; wait(7).then(() => { if (!said) sergeant('s_there', S, .1, { ref: 2 }) }); await choose([{ t: '“He’s here, Sergeant.”', id: 'here' }]); said = true; H.glance = 0; await lee('y_sure', .5); go('face', 1.1); await memory('This time I was sure.', 2.4)
  W.point = V3(.43, .55, 1.08); await wait(.6); dismiss(); glare.on = false; await matches(); await stretcher(); await together(); await jeep()
}
/** His match was never broken. The two of them are held side by side, close enough to compare. */
async function matches() {
  let out = 0; const left = () => V3(-1, .10, 0).transformDirection(cam.matrixWorld), flat = (v, a) => v.addScaledVector(a, -v.dot(a)).normalize(); H.offerAt = V3(.425, .575, .70)
  Object.assign(fist, { on: true, k: 1, open: 0, bare: false, pinch: true, pull: [-.9, -.9], show: [false, false] }); R.roll = 0
  fist.hold = () => { // he turns his hand to show it, held by the end like yours
    const h = offer(out, true), a = h.arm; fist.at.copy(h.at).addScaledVector(a, -.018); fist.arm.copy(a); fist.up.copy(flat(V3(0, 1, 0).lerp(V3(-.25, .55, .8).transformDirection(cam.matrixWorld), R.roll), a)); fist.along = left() }
  W.point = fist.at; play('cloth', { at: [.44, .5, .9], g: .5 }); H.gaze = fist.at; for (let k = 1; k <= 24; k++) { out = smooth(k / 24); await wait(.03) } H.nod = .15; await memory('His other hand was shut.', 2); go('palm', 1.3); for (let k = 1; k <= 22; k++) { R.roll = smooth(k / 22); await wait(.03) }
  R.open = true; R.tapped = false; guideTo('Tap his hand to open it', () => knuckles()[0], { words: 1.6 }); await until(() => R.tapped, 14); R.open = false; untip(); fist.show = [true, false]; for (let k = 1; k <= 26; k++) { fist.open = smooth(k / 26); await wait(.03) } buzz(14); play('tap', { g: .4, rate: 1.8 })
  await memory('His match. The short one.', 2.2); H.gaze = cam.position; mine(true); await wait(2.2); const saw = facing(fist.head.x, fist.head.z, .9)
  if (G.knows || !saw) await memory('It was as long as mine.', 2.8)
  if (!G.knows) { await lee('y_broke', .5); H.nod = 0; go('face', 1.2); W.point = V3(.45, .55, 1.0); W.near = .75; H.smile = .3; await ravi('r_carry', 1) } H.nod = 0; mine(false); for (let k = 25; k >= 0; k--) { fist.open = smooth(k / 26); R.roll = smooth(k / 26); await wait(.02) } fist.show = [false, false]; fist.pinch = false; if (rig.at === 'palm') go('face', 1.1); H.gaze = null; W.point = V3(.45, .50, 1.0)
}
/** Yours, level with his: the same direction, one finger's width below it. */
const mine = on => { if (!on) { H.stick = 0; drop(); return } H.stick = 1; reach(() => { const d = fist.along.clone(), up = V3(0, 1, 0).transformDirection(cam.matrixWorld), to = cam.position.clone().sub(fist.head).normalize(); H.at.copy(fist.head).addScaledVector(up, -.022).addScaledVector(to, .014); H.base = H.at.clone().addScaledVector(d, -.046); return { at: H.base.clone().addScaledVector(d, -.005), up: V3(.5, .5, .8).transformDirection(cam.matrixWorld), sx: .20, sy: -.46, sz: -.02 } }, 'pinch', 'i') }
/** Keep hold of him until they have the stretcher under him. */
async function stretcher() {
  play('mud0', { at: [1.2, .1, -1], g: 1 }); play('clack', { at: [1, .2, -.4], g: .8, rate: .7, delay: .5 }); H.medicOn = .7; const M = [1.1, 1.0, .1], medic = async (n, gap = .3) => { const h = await speak(n, 'Medic', { at: M, g: 1.9, wet: .4, ref: 1.4 }, gap); await wait(h.len + gap) }
  W.near = .75; R.hold = true; R.held = false; const text = () => saved.assist ? 'Tap to hold Ravi’s hand' : 'Press and hold Ravi’s hand'; guideTo(text(), () => knuckles()[0], { first: .2, words: .8 }); let t = 0, since = 0, last = clock.now, was = false, lost = 0, said = 0, warned = 0, start = clock.now
  const grip = () => reach(() => ({ at: fist.at.clone().addScaledVector(fist.arm, -.05).add(V3(0, .035, 0)), up: V3(0, 1, .2), sx: .26, sy: -.42, sz: -.12 }), 'grip', 'm')
  while (t < 8.5 && R.on) {
    await wait(.04); const now = clock.now, dt = now - last; last = now
    if (R.held) { if (!was) { was = true; since = now; grip(); untip(); H.nod = 0; H.brow = .3; buzz(14); lost = 0 } t += dt
      if (t > 1.2 && said < 1) { said = 1; lee('q_sun', .2).then(async () => { H.smile = .6; await ravi('r_plates', .3); H.smile = .2 }) } if (t > 2.4 && said < 2) { said = 2; play('drag', { at: [.6, .1, .5], g: 1, rate: .9 }); caption('(The stretcher slides under him.)', '', 2.4, 2) } if (t > 6.2 && said < 3) { said = 3; play('drag', { at: [.6, .1, .5], g: 1, rate: .8 }) }
    } else { if (was) { was = false; drop(); buzz(10); if (now - since < .7 && !saved.assist) guideTo('Keep holding his hand', () => knuckles()[0], { first: 0, words: 0 }) } lost += dt; H.nod = min(.5, lost * .22); H.brow = -.6; if (lost > 1.6 && now - warned > 6 && now - start > 3) { warned = now; await medic('d_hold', .1); last = clock.now; guideTo(text(), () => knuckles()[0], { first: 0, words: 0 }) } if (now - start > 26 && t < 1) R.held = true }
  }
  untip(); await medic('d_lift', .1); rig.jolt = .5; play('grip', { at: [.5, .4, .8], g: .8 }); buzz([20, 40, 60]); R.hold = false; await eyes(1, .9); drop(); fist.hold = null; fist.on = false; fist.k = 0; offer(0); lift(false); pose('')
}
/** Two torches on the road. One of them is waiting for somebody. */
async function together() {
  H.medicOn = 0; H.medic = 0; H.handset = false; resetRig('outside'); hush(1, .8); level('zinc', .7, .6); level('water', .9, .8); stand(...BOY, -2.3); boy.bow = boy.bowTo = 1; boy.arm = boy.armTo = 0; Object.assign(glare, { on: true, x: -2.3, y: 1.45, z: -4.15 }); glare.k = 1; bring(-2.3, -4.15, { aim: V3(BOY[0], .9, BOY[1]), face: V3(BOY[0], 1.35, BOY[1]), wet: true, lit: 1.2, pace: 1.0 }); night({ moon: .5 }); H.beamTo = .9
  await eyes(0, 1.2); await memory('They carried Ravi to the Land Rover. The boy was still standing in the rain.', 3.4); const S = [-2.5, 1.55, -4.2]; await sergeant('s_rahim', S, 1.1, { g: 2, ref: 2.2 }); boy.bowTo = 0; await wait(1.8); await sergeant('s_together', S, 1.2, { g: 2, ref: 2.2 })
  await turnHim(atan2(-2.4 - fig.it.x, -4.2 - fig.it.z), 1.6); let gone = false; (async () => { for (let i = 0; !gone; i++) { play('mud' + i % 3, { at: [fig.it.x, .1, fig.it.z], g: .9 }); await wait(.62) } })()
  for (let t = 0; t < 6.5; t += .03) { fig.it.x -= .03 * .52; fig.it.z -= .03 * .20; fig.it.y = .012 * abs(sin(t * 5)); if (t > 2) { if (!sgt.chase) { sgt.chase = true; sgt.face = null; sgt.aim.set(-9, .6, -6) } glare.x -= .03 * .62; glare.z -= .03 * .22 } else sgt.face?.set(fig.it.x, 1.4, fig.it.z); if (t > 4.6 && !R.dark) { R.dark = true; eyes(1, 1.8) } await wait(.03) } gone = true; await wait(.3)
}

// ---- the jeep ----------------------------------------------------------------
let car = null
const N = 'float h(float p){return fract(sin(p*127.1)*43758.5);}float n(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}'
function buildCar() {
  car = new Group(); const add = (m, x, y, z, ry = 0, rx = 0) => { m.position.set(x, y, z); m.rotation.set(rx, ry, 0); m.layers.set(1); m.frustumCulled = false; car.add(m); return m }
  // the trees going by, a lamp now and then, and rain on the plastic
  add(new Mesh(quad(7, 2.2), flatMat(N + `uniform float pass,lx;void main(){float x=T.x*7.+time*5.5,y=T.y*2.2;float t=.75+.55*n(x*.9)+.25*n(x*2.7)+.10*n(x*7.);vec3 c=mix(vec3(.0016,.0026,.0030),vec3(.0058,.0085,.0125),smoothstep(t,t+.10,y));
    // Each bead has its own starting height, speed and short, fading tail.
    for(int i=0;i<2;i++){
      vec2 uv=T*vec2(153.,18.)*(1.+.62*float(i));
      uv.x+=.14*sin(uv.y*1.2)+uv.y*.18;
      float col=floor(uv.x);
      uv.y+=h(col+9.)*13.+time*(.14+1.35*pow(h(col+2.),4.));
      float id=col+floor(uv.y)*173.;
      vec2 d=fract(uv)-vec2(.21+.58*h(id),.12+.55*h(id+18.));
      float size=.045+.135*h(id+2.);
      float bead=length(d*vec2(1.,2.5))/size;
      float tail=exp(-abs(d.x)*27.-abs(d.y)*6.)*step(0.,d.y);
      float rim=smoothstep(.38,.85,bead)*(1.-smoothstep(.85,1.22,bead));
      c+=vec3(.014,.020,.027)*(.4+2.1*pass)*(.26*tail+rim*(.23+.7*step(d.y,0.)))*step(.51,h(id+5.));
    }
    c+=vec3(1.,.72,.40)*pass*exp(-pow((T.x-lx)*3.2,2.)*3.)*(.006+.06*exp(-pow((T.y-.80)*4.,2.)));c+=vec3(.10,.14,.22)*flash;o=vec4(grade(c),1.);}`, { pass: { value: 0 }, lx: { value: .5 } })), 0, 1.55, -2.1)
  const cloth = flatMat(N + `uniform float pass;void main(){float f=.5+.5*n(P.x*9.+P.y*3.)+.2*n(P.y*21.);vec3 c=vec3(.020,.026,.016)*f*(.5+2.6*pass*max(0.,1.-abs(P.z+1.1)));o=vec4(grade(c*.42),1.);}`, { pass: { value: 0 } })
  add(new Mesh(quad(7, .75), cloth), 0, .52, -1.98); add(new Mesh(quad(7, 1.2), cloth), 0, 2.62, -1.96); for (const x of [-1.18, 1.18]) add(new Mesh(quad(.09, 2.2), cloth), x, 1.5, -1.95)
  // Curved roll bars, window binding and the stretcher rails catch passing light.
  const trim = flatMat(N + `
    uniform float pass;
    void main(){
      vec3 normal=normalize(N);
      float rim=pow(1.-abs(dot(normal,normalize(eye-P))),3.);
      float shine=pow(max(0.,dot(normal,normalize(vec3(-.3,.78,.5)))),14.);
      float grain=.78+.22*n(dot(P,vec3(335.,244.,93.)));
      vec3 c=vec3(.008,.011,.010)*grain+vec3(.030,.041,.055)*(.36*rim+shine);
      o=vec4(grade(c*(.38+2.7*pass)),1.);
    }`, { pass: cloth.uniforms.pass })
  function rail(x,y,z,length,radius,horizontal=true){
    const m=add(new Mesh(new CylinderGeometry(radius,radius,length,12),trim),x,y,z)
    if(horizontal)m.rotation.z=Math.PI/2
  }
  for (const x of [-1.18,1.18]) rail(x,1.50,-1.88,2.15,.041,false)
  for (const y of [.90,2.02]) rail(0,y,-1.91,2.4,.024)
  for (const side of [-1,1]){
    rail(.05,.66+side*.072,-1.38-side*.218,3.2,.014)
    rail(0,.60+side*.14,-.86-side*.277,3.4,.023)
    for(const x of [-.52,.52]) rail(x,.60+side*.14,-.86-side*.277,.075,.027)
  }
  car.cloth = cloth; car.view = car.children[0].material
  // his seat, and the water he left on it
  add(new Mesh(quad(3.2, .46), flatMat(N + 'uniform float pass,wetk;void main(){vec2 q=(T-vec2(.5,.45))*vec2(5.2,1.7);float d=length(q)+.25*n(T.x*30.)+.12*n(T.y*40.+T.x*9.);float w=smoothstep(.95,.7,d)*wetk;float seam=abs(fract(T.x*12.+.5)-.5);float pad=smoothstep(.01,.06,seam)*smoothstep(.0,.19,seam);vec3 c=vec3(.030,.034,.024)*(.47+.53*pad)*(.9+.13*n(T.x*289.+T.y*12.))*(.5+3.*pass);c=mix(c,vec3(.006),w*.8);float g=exp(-pow((T.x-.5)*7.,2.))*exp(-pow((T.y-.62)*4.5,2.))*(.45+.55*n(T.x*34.+3.*n(T.y*12.)));c+=w*g*mix(vec3(.10,.15,.22)*.30,vec3(1.,.80,.5)*.55,pass);o=vec4(grade(c*.42),1.);}', { pass: { value: 0 }, wetk: { value: 0 } })), .05, .66, -1.38, 0, -1.25); car.seat = car.children[car.children.length - 1].material
  // the stretcher between you
  add(new Mesh(quad(3.4, .62), flatMat(N + `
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
    }`, { pass: { value: 0 } })), 0, .60, -.86, 0, -1.1); car.bed = car.children[car.children.length - 1].material
  car.position.set(60, 0, 0); scene.add(car)
}
/** An engine is a low note and a rattle. */
async function drive(n) { for (let i = 0; i < n; i++) { play('jeep', { via: 'head', g: .8 }); await wait(3.7) } }
async function jeep() {
  car || buildCar(); car.visible = true; hush(.5, .6); level('zinc', .4, .6); level('water', 0, .6); lamp(false); H.beam = 0; H.expo = 2.6; night({ moon: .2, spill: 0, amb: .7 }); glare.on = false; glare.k = 0; dismiss(); resetRig('jeep'); boy.bow = boy.bowTo = .15; stand(60.05, -1.42, .9, { y: -.40, gain: .4, lit: .5 }); let on = true, gone = false, pass = 0
  ;(async () => { while (on) { play('jeep', { via: 'head', g: .85 }); await wait(3.6) } })(); (async () => { while (on) { rig.shake = max(rig.shake, .05 + random() * .07); await wait(.35 + random() * .5) } })()
  const all = v => { for (const m of [car.view, car.cloth, car.seat, car.bed]) m.uniforms.pass.value = v }, sweep = async (k = 1) => { for (let t = 0; t <= 1; t += .022) { pass = k * sin(t * PI) ** 2; all(pass); car.view.uniforms.lx.value = -.1 + 1.2 * t; H.beamAt.set(58.7 + 2.7 * t, 1.75, -.55); H.beamAim.set(60.05, 1.12, -1.42); H.beam = H.beamTo = pass * .8; await wait(.03) } all(0); H.beam = H.beamTo = 0 }
  car.seat.uniforms.wetk.value = 0; await eyes(0, 1.2); memory('On the way back, nobody said anything.', 3); await sweep(); await wait(1.2); turnHim(1.6, 3); await sweep(); await wait(.6)
  await memory('The medical centre was past our bunk.', 2.8); fig.it.on = false; car.seat.uniforms.wetk.value = 1; play('drip', { at: [60, .6, -1.3], g: 1 }); await sweep(1.1); play('drip', { at: [60, .6, -1.3], g: 1 }); await memory('When I looked at him again, his seat was empty. And wet.', 3.6); await eyes(1, 1.4); on = false; car.visible = false; await wait(.4)
}

// ---- too late ------------------------------------------------------------------
async function tooLate() {
  await memory('It was cold.', 2.2); level('night', .1, 1); const S = await comes(); await sergeant('s_there', S, .4, { ref: 2 }); await choose([{ t: '“He’s here, Sergeant.”', id: 'here' }]); await wait(1.4); await memory('I couldn’t say it.', 2.8); go('kneel', 1.2); sgt.face = null; sgt.bow = .5; wait(1.4).then(() => { dismiss(); glare.on = false })
  await memory('The medic held his wrist for a long time. Then he took off his cap.', 4); drop()
  // his other hand
  const w = otherHand(true), at = w ? w.at.clone() : V3(.117, .112, 1.107), back = w ? w.arm.clone() : V3(.62, .42, .62).normalize(), top = V3(0, 1, 0); top.addScaledVector(back, -top.dot(back)).normalize(); if (w) Object.assign(ST.other, { p: [at.x - .10, .74, at.z - .46], at: [at.x - .055, at.y - .02, at.z - .05] }); let palm = PI * .94; if (w) { const c = V3(...ST.other.p).sub(at), u = c.addScaledVector(back, -c.dot(back)).normalize().negate(); palm = atan2(V3(0, 0, 0).crossVectors(top, u).dot(back), top.dot(u)) } const turn = a => { fist.arm.copy(back); fist.at.copy(at).addScaledVector(back, -.018); fist.up.copy(top).applyAxisAngle(back, a) }
  const g = obj.ravi_slump.geometry; g.setDrawRange(0, g.parts[1]); Object.assign(fist, { on: true, k: 1, open: 0, bare: false, hold: null, pull: [-.9, -.9], show: [false, false] }); turn(0); H.beamTo = .5; go('other', 1.6); await memory('His other hand was shut.', 2.6); for (let k = 1; k <= 26; k++) { turn(palm * smooth(k / 26)); await wait(.03) }
  fist.show = [true, false]; R.open = true; R.tapped = false; guideTo('Tap his hand to open it', () => knuckles()[0], { words: 1.6 }); await until(() => R.tapped, 14); R.open = false; untip(); for (let k = 1; k <= 34; k++) { fist.open = smooth(k / 34); await wait(.03) } buzz(14); await wait(.8)
  await memory('His match. It was as long as mine.', 3.2); await memory('He never broke one. He wanted me to go first.', 4); await eyes(1, 1.8); fist.on = false; fist.k = 0; otherHand(false); g.setDrawRange(0, g.parts[0])
}
