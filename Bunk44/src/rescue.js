// Going back. The range road, the boy beside the hut, and Ravi under the telephone.
import { Mesh, Group, CylinderGeometry } from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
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
  ridePalm: { p: [60, 1.18, 0], at: [60.005, 1.056, -.30], look: [.17, .15, .16], hut: 1, fov: 45 },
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
  if (from === 'jeep') await titleCard('', 'The Land Rover', 1.2)
  else { drive(2); await titleCard(G.late ? '0035' : '0005', G.late ? 'The medic was already at the hut. Hafiz was still calling Ravi’s name.' : 'The medic was already at the hut. Hafiz was still on the line.', 4) }
  await until(() => ok, 14); if (ok !== 'yes') { R.on = false; await memory(G.late ? 'We found Ravi under the phone. We were too late.' : 'We found Ravi under the phone. He was still breathing.', 4); return }
  warm(); show(true); Object.assign(H, { extra: false, near: false, box: false, boxK: 0, flame: 0, flameTo: 0, ember: 0, emberTo: 0, beam: 0, beamTo: 0, rain: 1, handset: false, torch: false, morning: false, stick: 0, expo: 2.7, medicOn: 0 }); pose('slump'); night(); plank(true); resetBoy(); W.stay = true
  // A replay starts inside the vehicle, with no carry-over from the search.
  if (from === 'jeep') {
    R.step = from
    level('rain', 1.7, .8); level('night', .7, 1)
    await jeep()
    if (R.on) { R.on = false; finishUp() }
    return
  }
  resetRig(PATH[from] || PATH[0]); R.step = from; stand(...BOY, .25); boy.bow = boy.bowTo = 1; lamp(true); rig.onStep = mud
  level('zinc', .12, .6); level('water', 1.2, .8); level('rain', 1.7, .8); level('rainOut', 1.2, .8); level('night', .7, 1)
  Object.assign(glare, { on: true, x: rig.p.x - 3, y: 1.45, z: rig.p.z - .6 }); play('clack', { at: [-11.5, .8, -5.6], g: .9, rate: .7 }); await eyes(0, 1.4)
  if (from === 0 || !from) bring(glare.x, glare.z, { aim: V3(rig.p.x + 2, .9, rig.p.z), wet: true, chase: true, pace: 2.2, lit: 1.15, onStep: (x, z) => play('mud' + (R.foot2 = ((R.foot2 || 0) + 1) % 3), { at: [x, .05, z], g: .7 }) })
  if (!from) { await sergeant('s_go', [glare.x, 1.55, glare.z], .2, { g: 2.4, ref: 2.4 }) } hafiz(); follow()
  if (from === 'under') { resetRig('road5'); R.beside = true; await under() } else if (from === 'match') { W.point = V3(.43, .50, 1.05); resetRig('face'); lift(true); pose('sit'); H.brow = -.4; H.tilt = -.10; H.arm = -.5; R.beside = R.found = true; glare.on = false; H.medicOn = .32; H.beamTo = .55; await stretcher(); await together(); await jeep(true) } else if (from === 'face') { W.point = V3(.43, .50, 1.05); resetRig('kneel'); R.beside = R.found = true; glare.on = false; H.beamTo = .6 } else if (from === 'outside') { R.beside = R.found = true; pose('') } else { await approach(); await point(); await under() }
  if (from === 'outside') { await together(); await jeep() }
  else if (from !== 'match') { if (G.late) await tooLate(); else await alive() }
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
    if (R.step === 3) { hush(.75, 1); await memory('He was standing where I’d seen him the first time. I had to go past him.', 3.6) }
    if (R.step === 4) { turnHim(toYou(), 3.6); level('night', .1, 1); await wait(1.2); if (!facing(fig.it.x, fig.it.z, .85)) await memory('He didn’t move.', 1.8); else await wait(1.4) }
    if (R.step === 5) break
  }
  R.quiet = true; hush(.35, .8); turnHim(toYou(), 1.6); turnTo(BOY[0], 1.42, BOY[1], 1); play('drip', { at: [BOY[0], 1.4, BOY[1]], g: 1 }); await wait(1.4); play('drip', { at: [BOY[0], 1.4, BOY[1]], g: 1 }); play('heart', { via: 'head', g: .7 }); await wait(2.2)
}
/** Sergeant came back. So the boy helps. */
async function point() {
  R.beside = true; const S = [.52, 1.52, -3.62]; glare.x = S[0]; glare.z = S[2]; sgt.chase = false; sgt.pace = 1.7; walkTo([-1.55, -4.75], [-.35, -4.45], [S[0], S[2]]); sgt.aim.set(fig.it.x, .95, fig.it.z); sgt.face = V3(fig.it.x, 1.40, fig.it.z); if (!rig.grab) turnTo(-.12, 1.36, -3.52, 1.2); await until(() => hypot(sgt.x - S[0], sgt.z - S[2]) < .5, 5); play('mud1', { at: [S[0], .1, S[2]], g: 1 })
  await sergeant('s_back', S, 1, { g: 1.9 }); dread(0, 2); boy.bowTo = .12; await turnHim(atan2(S[0] - fig.it.x, S[2] - fig.it.z), 2.2); await wait(.8)
  // Rahim points without being asked. He has heard Osman’s promise.
  await wait(.7)
  // his body turns a little, his face stays with Sergeant, and the arm comes up
  sgt.face = null; await turnHim(atan2(RAVI.x - fig.it.x, RAVI.z - fig.it.z) - 1.35, 1.5); aimAt(RAVI); boy.armTo = 1; play('cloth', { at: [fig.it.x, 1.2, fig.it.z], g: .9 }); buzz([12, 60, 24]); if (!rig.grab) turnTo(.1, 1.05, -2.6, .8); await wait(3.4)
  R.quiet = false; guideTo('Shine the torch where he’s pointing', null, { words: .8, secs: 7 }); await until(() => facing(RAVI.x, RAVI.z, .96), 6); if (!facing(RAVI.x, RAVI.z, .96)) turnTo(RAVI.x, .75, RAVI.z, 1); await wait(.8); untip()
}
async function under() {
  R.see = true; R.tapped = false; rig.breath = 1.6; if (!G.late) await lee('y_call', .1); guideTo('Tap to go to him', V3(RAVI.x, .72, RAVI.z), { words: 1.6 }); await until(() => R.tapped, 9); R.see = false; untip()
  boy.armTo = 0; await wait(.9); await go('within', 1.5); hush(.8, 1); level('zinc', .9, 1); level('water', .4, 1); R.found = true; W.point = V3(.42, .44, 1.02); Object.assign(glare, { on: false }); dismiss(); H.medicAt.set(1.6, 1.7, -2.4); H.medicAim.set(.42, .3, 1); H.medicOn = .35; H.beamTo = .62; await go('kneel', 1.7)
  await memory(G.late ? 'Ravi was slumped under the phone.' : 'The medic was pressing a dressing against Ravi’s leg.', 2.6)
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
/** Osman follows Tan’s voice under the roof. */
async function comes() { bring(1.05, -2.5, { aim: V3(.43, .5, 1.0), wet: true, lit: 1.1, pace: 1.6 }); Object.assign(glare, { on: true, x: .72, y: 1.4, z: -1.35 }); glare.k = 0; sgt.chase = true; W.point = null; W.near = 0; go('asks', 1.2); await wait(1.3); sgt.face = V3(.43, .5, 1.0) }
async function alive() {
  // he lifts his head
  flash(1.6); await wait(.05); lift(true); pose('sit'); H.brow = -.4; H.tilt = -.10; H.arm = -.5; H.nod = .25; drop(); W.point = V3(.43, .55, 1.08); go('face', .7); H.medicAt.set(1.7, 1.5, -1.2); H.medicAim.set(.42, .55, 1); H.medicOn = .32; H.beamTo = .55; await wait(1.4)
  H.nod = 0; H.smile = .35; await ravi('r_slow', .7); await lee('y_sorry', .6); H.smile = .5; await ravi('r_later', .8); H.smile = .1
  // Tan can finally give an accurate report. Osman is still outside with Rahim.
  H.glance = -.3
  await choose([{ t: 'Call Sergeant over', id: 'here', act: true }])
  await lee('y_sure', .15)
  H.glance = 0
  await comes()
  go('face', 1.1)
  W.point = V3(.43, .55, 1.08); await wait(.6); dismiss(); glare.on = false; await stretcher(); await together(); await jeep(true)
}
// Give the player a hand to hold while the medic works. Keep the matches hidden.
async function offerHand() {
  H.offerAt = V3(.425, .575, .70)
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
  const wrist = V3(60.11, 1.04, -.31)
  Object.assign(fist, { on: true, k: 1, open: 0, bare: true, whole: false, pinch: true, pull: [-.9, -.9], show: [false, false] })
  fist.arm.set(.92, -.38, -.12).normalize()
  fist.up.set(.1, .75, .65)
  fist.along = V3(-1, .06, 0).normalize()
  fist.at.copy(wrist)
  fist.hold = null
  W.point = fist.at; H.beamTo = 0
  H.medicAt.set(59.87, 1.38, .03); H.medicAim.copy(wrist); H.medicOn = .5
  resetRig('ridePalm')
  await eyes(0, .75)
  await memory('Ravi’s leg was bandaged. He nudged me with his fist.', 3.2)
  R.open = true; R.tapped = false; guideTo('Tap his hand to open it', () => knuckles()[0], { words: 1.6 }); await until(() => R.tapped, 14); R.open = false; untip(); fist.show = [true, false]; for (let k = 1; k <= 26; k++) { fist.open = smooth(k / 26); await wait(.03) } buzz(14); play('tap', { g: .4, rate: 1.8 })
  await memory(G.knows ? 'He’d kept it.' : 'This was supposed to be the short one.', 2.4); mine(true); await wait(1.6)
  await memory(G.knows ? 'Just like he said. Both long.' : 'Both long. Either way, I’d have gone first.', 2.7)
  if (!G.knows) {
    await lee('y_broke', .3)
    const h = await speak('r_carry', 'Ravi', { via: 'head', wet: .15 }, .4)
    await wait(h.len + .4)
  }
  await eyes(1, .65)
  mine(false); fist.show = [false, false]
  Object.assign(fist, { on: false, k: 0, bare: false, pinch: false, hold: null, open: 0 })
  W.point = null; H.medicOn = H.medic = 0; H.beamTo = 0; resetRig('jeep')
}
/** Yours, level with his: the same direction, one finger's width below it. */
const mine = on => { if (!on) { H.stick = 0; drop(); return } H.stick = 1; reach(() => { const d = fist.along.clone(), up = V3(0, 1, 0).transformDirection(cam.matrixWorld), to = cam.position.clone().sub(fist.head).normalize(); H.at.copy(fist.head).addScaledVector(up, -.062).addScaledVector(to, .018); H.base = H.at.clone().addScaledVector(d, -.046); return { at: H.base.clone().addScaledVector(d, -.005), up: V3(.5, .5, .8).transformDirection(cam.matrixWorld), sx: .20, sy: -.46, sz: -.02 } }, 'pinch', 'i') }
/** Keep hold of him until they have the stretcher under him. */
async function stretcher() {
  await offerHand()
  play('mud0', { at: [1.2, .1, -1], g: 1 }); play('clack', { at: [1, .2, -.4], g: .8, rate: .7, delay: .5 }); H.medicOn = .7; const M = [1.1, 1.0, .1], medic = async (n, gap = .3) => { const h = await speak(n, 'Medic', { at: M, g: 1.9, wet: .4, ref: 1.4 }, gap); await wait(h.len + gap) }
  W.near = .75; R.hold = true; R.held = false; const text = () => saved.assist ? 'Tap to hold Ravi’s hand' : 'Press and hold Ravi’s hand'; guideTo(text(), () => knuckles()[0], { first: .2, words: .8 }); let t = 0, since = 0, last = clock.now, was = false, lost = 0, said = 0, warned = 0, start = clock.now
  const grip = () => reach(() => ({ at: fist.at.clone().addScaledVector(fist.arm, -.05).add(V3(0, .035, 0)), up: V3(0, 1, .2), sx: .26, sy: -.42, sz: -.12 }), 'grip', 'm')
  while (t < 8.5 && R.on) {
    await wait(.04); const now = clock.now, dt = now - last; last = now
    if (R.held) { if (!was) { was = true; since = now; grip(); untip(); H.nod = 0; H.brow = .3; buzz(14); lost = 0 } t += dt
      if (t > 1.2 && said < 1) { said = 1; lee('q_sun', .2).then(async () => { H.smile = .6; await ravi('r_plates', .3); H.smile = .2 }) } if (t > 2.4 && said < 2) { said = 2; play('drag', { at: [.6, .1, .5], g: 1, rate: .9 }); caption('(The stretcher slides under him.)', '', 2.4, 2) } if (t > 6.2 && said < 3) { said = 3; play('drag', { at: [.6, .1, .5], g: 1, rate: .8 }) }
    } else { if (was) { was = false; drop(); buzz(10); if (now - since < .7 && !saved.assist) guideTo('Keep holding his hand', () => knuckles()[0], { first: 0, words: 0 }) } lost += dt; H.nod = min(.5, lost * .22); H.brow = -.6; if (lost > 1.6 && now - warned > 6 && now - start > 3) { warned = now; await medic('d_hold', .1); last = clock.now; guideTo(text(), () => knuckles()[0], { first: 0, words: 0 }) } if (now - start > 26) R.held = true }
  }
  untip(); await medic('d_lift', .1); rig.jolt = .5; play('grip', { at: [.5, .4, .8], g: .8 }); buzz([20, 40, 60]); R.hold = false; await eyes(1, .9); drop(); fist.hold = null; fist.on = false; fist.k = 0; offer(0); lift(false); pose('')
}
/** Two torches on the road. One of them is waiting for somebody. */
async function together() {
  H.medicOn = 0; H.medic = 0; H.handset = false; resetRig('outside'); hush(1, .8); level('zinc', .7, .6); level('water', .9, .8); stand(...BOY, -2.3); boy.bow = boy.bowTo = 1; boy.arm = boy.armTo = 0; Object.assign(glare, { on: true, x: -2.3, y: 1.45, z: -4.15 }); glare.k = 1; bring(-2.3, -4.15, { aim: V3(BOY[0], .9, BOY[1]), face: V3(BOY[0], 1.35, BOY[1]), wet: true, lit: 1.2, pace: 1.0 }); night({ moon: .5 }); H.beamTo = .9
  await eyes(0, 1.2); await memory('They carried Ravi to the Land Rover. Rahim was still waiting in the rain.', 3.4); const S = [-2.5, 1.55, -4.2]; await sergeant('s_rahim', S, 1.1, { g: 2, ref: 2.2 }); boy.bowTo = 0; await wait(1.8); await sergeant('s_together', S, 1.2, { g: 2, ref: 2.2 })
  await turnHim(atan2(-2.4 - fig.it.x, -4.2 - fig.it.z), 1.6); let gone = false; (async () => { for (let i = 0; !gone; i++) { play('mud' + i % 3, { at: [fig.it.x, .1, fig.it.z], g: .9 }); await wait(.62) } })()
  for (let t = 0; t < 6.5; t += .03) { fig.it.x -= .03 * .52; fig.it.z -= .03 * .20; fig.it.y = .012 * abs(sin(t * 5)); if (t > 2) { if (!sgt.chase) { sgt.chase = true; sgt.face = null; sgt.aim.set(-9, .6, -6) } glare.x -= .03 * .62; glare.z -= .03 * .22 } else sgt.face?.set(fig.it.x, 1.4, fig.it.z); if (t > 4.6 && !R.dark) { R.dark = true; eyes(1, 1.8) } await wait(.03) } gone = true; await wait(.3)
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
      float id=col+floor(uv.y)*173.;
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
  await eyes(0, 1.2); memory(reveal ? 'Then I noticed who was sitting opposite me.' : 'On the way back, I looked across the aisle.', 3); await sweep(); await wait(1.2); turnHim(1.6, 3); await sweep(); await wait(.6)
  await memory('We passed the third door on the way to the medical centre.', 2.8); fig.it.on = false; car.wetk.value = 1; play('drip', { at: [60, .6, -1.3], g: 1 }); await sweep(1.1); play('drip', { at: [60, .6, -1.3], g: 1 }); await memory('When I looked at him again, his seat was empty. And wet.', 3.6); await eyes(1, 1.4); on = false; car.visible = false; await wait(.4)
}

// ---- too late ------------------------------------------------------------------
async function tooLate() {
  await memory('His hand was cold.', 2.2)
  level('night', .1, 1)
  await choose([{ t: 'Try to wake Ravi', id: 'wakeRavi', act: true }])
  await lee('y_ravi', .6)
  await comes()
  go('kneel', 1.2); sgt.face = null; sgt.bow = .5
  wait(1.4).then(() => { dismiss(); glare.on = false })
  await memory('I looked at the medic. He shook his head.', 4); drop()
  // his other hand
  const w = otherHand(true), at = w ? w.at.clone() : V3(.117, .112, 1.107), back = w ? w.arm.clone() : V3(.62, .42, .62).normalize(), top = V3(0, 1, 0); top.addScaledVector(back, -top.dot(back)).normalize(); if (w) Object.assign(ST.other, { p: [at.x - .10, .74, at.z - .46], at: [at.x - .055, at.y - .02, at.z - .05] }); let palm = PI * .94; if (w) { const c = V3(...ST.other.p).sub(at), u = c.addScaledVector(back, -c.dot(back)).normalize().negate(); palm = atan2(V3(0, 0, 0).crossVectors(top, u).dot(back), top.dot(u)) } const turn = a => { fist.arm.copy(back); fist.at.copy(at).addScaledVector(back, -.018); fist.up.copy(top).applyAxisAngle(back, a) }
  const g = obj.ravi_slump.geometry; g.setDrawRange(0, g.parts[1]); Object.assign(fist, { on: true, k: 1, open: 0, bare: false, hold: null, pull: [-.9, -.9], show: [false, false] }); turn(0); H.beamTo = .5; go('other', 1.6); await memory('His other hand was shut.', 2.6); for (let k = 1; k <= 26; k++) { turn(palm * smooth(k / 26)); await wait(.03) }
  fist.show = [true, false]; R.open = true; R.tapped = false; guideTo('Tap his hand to open it', () => knuckles()[0], { words: 1.6 }); await until(() => R.tapped, 14); R.open = false; untip(); for (let k = 1; k <= 34; k++) { fist.open = smooth(k / 34); await wait(.03) } buzz(14); await wait(.8)
  await memory('His match. It was as long as mine.', 3.2); await memory('He never broke one. He wanted me to go first.', 4); await eyes(1, 1.8); fist.on = false; fist.k = 0; otherHand(false); g.setDrawRange(0, g.parts[0])
}
