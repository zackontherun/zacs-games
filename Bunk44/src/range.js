// Friday night, the range hut: two friends, one story, two matches and one lie.
// Everything they say out loud here is heard by somebody else. The one thing nobody says is what Ravi did with the matches.
import { Group, Mesh, Quaternion, Euler } from 'three'
import { U, cam, obj, scene, tinted, geometry, mat } from './gfx'
import { H, show, pose, warm, loadHutNow, chest, offer } from './hut'
import { W, V as V3, hitBox, rayAt, screen, fig } from './world'
import { rig, ST, look, reset as resetRig, turnTo, go, clamp, smooth } from './rig'
import { play, level, hush, line, dread } from './audio'
import { clock, wait, until } from './clock'
import { G, saved, learn } from './state'
import { memory, caption, tip, untip, guideTo, titleCard, eyes, choose, answer, white } from './ui'
import { reach, drop, hand } from './hand'
import { boy, resetBoy } from './boy'
import { fist, headOf, tube, forHut } from './match'
import { addTargets, touch, buzz } from './touch'
import { speak, sergeant } from './speech'
import { glare } from './glare'
import { sgt, bring, dismiss, walkTo } from './sarge'
import { folk, standing } from './folk'
import { plank, lamp } from './rescue'
const { random, max, min, abs, PI, sin, cos, atan2, hypot } = Math
const UP = V3(0, 1, 0), RAVI = [.2, 1.0, .15]
export const E = {}   // what the player's hands are doing in here
async function ravi(n, gap = .45, o = {}) {
  const h = await speak(n, 'Ravi', { at: E.voice || RAVI, g: 2.1, wet: .15, ref: 1.2, face: !!H.pose, ...o }, gap)
  H.voice = h
  await wait(h.len + gap)
  H.voice = null
}
const lee = async (n, gap = .35) => { let h = await speak(n, 'You', { via: 'head', g: 1 }, gap); await wait(h.len + gap) }
const strikeAt = (g, thunder = true) => { W.flash = g; wait(.10).then(() => { W.flash = g * .75 }); wait(.22).then(() => { W.flash = max(W.flash, g * .9) }); if (thunder) play('thunder' + (random() < .5 ? 0 : 1), { at: [-6, 6, -14], g: .3 + g * .3, delay: 1.2 - g * .5, ref: 6 }) }
const light = o => { Object.assign(W.T, { lamp: 0, corr: 0, moon: .55, tube: 0, spill: .35, amb: 1, ...o }) }

// ---- the match ------------------------------------------------------------
/** The head of the match against the side of the box. k runs from one end of the box to the other. */
const headAt = () => chest(-.068 + .030 * E.k, -.132 + .007 * E.k, -.43)
function holdMatch() { let b = () => (E.lit ? V3(-.42, .90, -.05) : V3(-.92, .34, -.12)).normalize().transformDirection(cam.matrixWorld); H.stick = 1; reach(() => { let base = H.at.clone().addScaledVector(b(), -.046); H.base = base; return { at: base, up: E.lit ? V3(.75, .55, .35).transformDirection(cam.matrixWorld) : V3(-.3, 1, .2), sx: E.lit ? .44 : .30, sy: E.lit ? -.56 : -.46, sz: E.lit ? -.12 : -.02 } }, 'pinch', 'i') }
const striking = p => {
  const span = Math.min(innerWidth, 430) * .21
  let done = false, distance = 0, scraped = false
  return {
    move(x, y) {
      if (done || !E.strike) return
      // Track displacement, so small touch jitter never adds up to a strike.
      distance = max(distance, Math.hypot(x - p.x0, y - p.y0) / span)
      E.k = .8 - 1.65 * clamp(distance)
      if (!scraped && distance > .18) {
        scraped = true
        play('strike', { at: [.95, .95, .45], g: 1, rate: .95 + random() * .1 })
        buzz(10)
      }
      if (distance >= 1) { done = true; E.struck = true }
    },
    up(q) {
      if (done || !E.strike) return
      E.k = .8
      if (saved.assist && !q?.cancelled) { done = true; if (!scraped) play('strike', { at: [.95, .95, .45], g: 1 }); E.struck = true; return }   // the easier touch: a tap is enough
      if (q?.cancelled || !scraped) return
      E.tries++
      H.flame = .95
      buzz(12)
      tip('Swipe farther across the box', Infinity)
    }
  }
}

// ---- what can be touched ----------------------------------------------------
addTargets([
  { id: 'strike', when: () => H.on && E.strike, hit: () => .001, grab: striking },
  { id: 'draw', when: () => H.on && E.draw, hit: () => .001, grab: p => {
    const near = i => { let h = headOf(i), q = screen(h); return Math.hypot(q.x - p.x0, q.y - p.y0) }
    const d = [near(0), near(1)], i = d[0] < d[1] ? 0 : 1
    if (E.pick >= 0 || d[i] > 86) {
      if (E.pick < 0) tip('Touch either red match head', Infinity)
      return { move() {}, up() {} }
    }
    E.pick = i; pinch(i); buzz(8); untip()
    const pull = k => { E.pulled = max(E.pulled, k); fist.pull[i] = E.pulled }
    E.pulled = 0; fist.pull[1 - i] = 0
    return {
      move(x, y) {
        if (E.draw) pull(clamp(hypot(x - p.x0, y - p.y0) / min(96, innerHeight * .13), 0, .98))
      },
      async up(q) {
        if (!E.draw) return
        if (q.cancelled) {
          fist.pull[i] = E.pulled = 0; E.pick = -1; drop()
          tip('Touch either red match head', Infinity)
          return
        }
        while (E.draw && E.pulled < 1) { pull(min(1, E.pulled + .08)); await wait(.03) }
      }
    }
  } },
])

// ---- the evening ---------------------------------------------------------
export async function evening() {
  for (let k in E) delete E[k]; Object.assign(E, { k: .8, tries: 0 }); G.phase = 'hut'
  let loaded = loadHutNow(), slow = false; await titleCard('2145', 'Pulau Tekong, 1996. A night march. Ten minutes’ rest.', 3.6); loaded.then(v => { slow = v ? 'yes' : 'no' }); await until(() => slow, 14); if (slow !== 'yes') return
  warm(); show(true); tinted(hand.mesh.material, .46, .38, .33); Object.assign(H, { extra: false, near: false, box: false, boxK: 0, flame: 0, flameTo: 0, ember: 0, emberTo: 0, beam: 0, beamTo: 0, rain: 1, handset: true, torch: true, morning: false, stick: 0, expo: 2.6 }); pose('lean'); light({ moon: .30, spill: .22 }); Object.assign(W.L, W.T); resetRig('hut')
  level('fan', 0, .1); level('zinc', 1, 1.2); level('water', .35, 1.2); level('rain', .7, 1); level('rainOut', 0, .1); level('night', .8, 1); rig.onStep = () => H.on && play('mud' + (E.step = ((E.step || 0) + 1) % 3), { at: [rig.p.x, .05, rig.p.z], g: .9 })
  await eyes(0, 1.5); await memory('My buddy Ravi and I told Sergeant we were going to pee. Then we went across the drain, to smoke in the range hut.', 4.2)
  await ravi('h_light', .3)
  // a box of matches, and the dark
  H.box = true; for (let i = 0; i <= 12; i++) { H.boxK = i / 12; await wait(.03) } H.at.copy(headAt()); E.lit = false; holdMatch(); E.strike = true; let t = clock.now, hinted = false
  while (!E.struck) { H.at.copy(headAt()); if (!hinted && clock.now - t > .6 && !E.tries) { hinted = true; guideTo('Swipe across the box', () => H.at, { first: 0, words: 1 }) } await until(() => E.struck, .001) }
  E.strike = false; untip(); play('flare', { at: [.9, 1, .45], g: 1.1 }); buzz([10, 20, 30]); H.flame = 1.6; H.flameTo = 1; E.lit = true; H.expo = 2.0
  let a = headAt(), b = V3(.375, .925, .285); await wait(.45); for (let i = 1; i <= 40; i++) { H.at.lerpVectors(a, b, smooth(i / 40)).y += .05 * sin(i / 40 * PI); if (i === 8) H.box = false; await wait(.028) }
  await wait(.2); H.emberTo = 1; play('puff', { at: RAVI, g: .5, rate: 1.5 }); await wait(.7); H.emberTo = .5
  let c = V3(.60, 1.0, .33); for (let i = 1; i <= 24; i++) { H.at.lerpVectors(b, c, smooth(i / 24)); await wait(.03) } play('puff', { at: RAVI, g: .8 }); await memory('One match, two cigarettes. Two matches left in the box.', 3.2)
  H.flameTo = .55; await wait(.25); H.flame = 0; H.flameTo = 0; play('fizz', { at: [.6, 1, .3], g: .8 }); H.stick = 0; drop(); await wait(.2); pose(''); await wait(.3)
  pose('sit'); H.expo = 2.5; play('torch', { at: [-.3, .6, .5], g: .9 }); for (let v of [.8, .1, .6, 0]) { W.tubeF = v; W.L.tube = W.T.tube = 1; await wait(.07) } play('tap', { at: [-.3, .6, .5], g: .9 }); await wait(.3); W.tubeF = 1; await wait(.3)
  flicker()
  // somebody is standing with the targets already. Nobody says so
  there(...AMONG, { gain: .07, dead: .95 }); E.flash = true
  // the telephone
  H.smile = .35; H.tilt = .035; H.arm = -.22; H.brow = .3; H.glance = .38; if (!rig.grab) turnTo(...obj.hutphone.position.toArray(), 1.1); await wait(.8)
  await lee('y_phone', .25); H.smile = .7; H.arm = -.5; await ravi('h_phone', .5); H.glance = 0; home(); await wait(.4)
  // what they do for each other
  H.smile = 0; H.brow = .5; H.tilt = -.07; H.rub = 0
  await memory('Ravi’s right shoulder was hurt. If he reported sick, he couldn’t go home tomorrow. So I carried his gun.', 4.6)
  await lee('y_gun', .25); H.smile = .8; H.brow = -.2; H.tilt = .05; await ravi('h_stupid', .7); H.smile = .35; H.brow = .5; H.nod = .1; await ravi('h_thanks', .8); H.nod = 0
  H.emberTo = 1; play('puff', { at: RAVI, g: .5 }); await wait(1); H.emberTo = .45; H.smile = .85; H.arm = -.5; await ravi('h_sunday', .8)
  notThere(); E.flash = false
  await tale()
  await company()
  await planks()
  await draw()
  await run()
}
/** The story every recruit is told. */
async function tale() {
  H.smile = .3; H.brow = .4; H.arm = -.3; await ravi('h_door', .2); await lee('y_dont', .2); outside(); H.tilt = .05; await ravi('h_last', .3); behindHim(0); await lee('y_then', .2); H.smile = 0; H.brow = .2; H.glance = .3; await ravi('h_found', .4); behindHim(1); H.glance = 0
  H.brow = .6; H.arm = -.6; H.tilt = -.06; level('zinc', .55, 1); level('night', .3, 1); overShoulder(); await ravi('h_face', .6); behindHim(2)
  await lee('y_third', .3); H.smile = .1; H.brow = .1; H.glance = -.42; await ravi('h_third', .5); H.glance = 0; await lee('y_shut', .3)
}
/** Ravi never turns round. Every flash, whoever is standing out on the range is nearer, and nobody says a word about it. */
const AMONG = [-9.2, -12.2]
const COMING = [[-7.0, -9.4], [-4.8, -6.65], [-3.05, -4.3]]
function there(x, z, o = {}) { Object.assign(fig.it, { on: true, x, z, yaw: Math.atan2(cam.position.x - x, cam.position.z - z), y: 0, lit: .5, warm: 0, gain: .10, rx: 0, rz: 0, dead: .9, shine: 0, ...o }); obj.fig_it.layers.enable(1); W.stay = true }
const notThere = () => { fig.it.on = false; W.stay = false }
async function behindHim(i) { if (E.near > i || fig.it.on) return; E.near = i + 1; E.flash = true; there(...COMING[i]); boy.bow = boy.bowTo = .9; await wait(.05); strikeAt([.5, .6, .75][i], i > 1); await wait(.42); if (!saved.sway) await until(() => U.flash.value < .09, 3); notThere(); E.flash = false }
/** For whoever only looks at Ravi: past his shoulder, in the rain, all through the last part. His head comes up at the end. Look straight at him and there is nobody. */
async function overShoulder() {
  if (fig.it.on) return; const [x, z] = [-2.55, -2.72], from = clock.now, at = () => cos(rig.yaw + rig.ox - atan2(rig.p.x - x, rig.p.z - z)); E.flash = true; there(x, z, { gain: .075, dead: .95, shine: .3 }); boy.bow = boy.bowTo = .9; await wait(4.6); boy.bowTo = 0; dread(.14, 1.2); buzz([14, 300, 14])
  await until(() => !H.on || at() > .992 || clock.now - from > 9); dread(0, .8); notThere(); E.flash = false
}
/** Your own torch, out of the front of the hut, while he tells it. Look away from the dark for a moment and somebody is standing in it, nearer each time. The light never holds him for long. */
async function outside() {
  E.watch = true; E.near = 0; let away = 9, held = 0, saw = 0, empty = 0; lamp(true); H.beamTo = 1.35; play('torch', { via: 'head', g: .7 }); buzz(8)
  wait(.9).then(() => { if (E.watch) guideTo('Drag to shine your torch outside', null, { words: .2, secs: 6 }) })
  const on = (x, z, k) => cos(rig.yaw + rig.ox - atan2(rig.p.x - x, rig.p.z - z)) > k
  while (E.watch && H.on) {
    await wait(.05); if (E.flash) { away = 0; continue } const [x, z] = COMING[min(E.near, 2)], wide = on(x, z, .84)
    if (fig.it.on) {
      if (on(x, z, .972) && abs(rig.oy + rig.pitch) < .45) { held += .05; if (held > .12 && !saw) { saw = 1; untip(); buzz([12, 50, 20]); play('heart', { via: 'head', g: .5 }); dread(.16, .1) } } else if (!wide && held) held = 9
      if (held > (saved.sway ? .85 : 1.3)) { E.near++; for (const v of [.2, 1.2, .1, 0, 0]) { H.beamTo = v; H.beam = v; await wait(.05) } notThere(); play('torch', { via: 'head', g: .4 }); await wait(.22); H.beamTo = 1.35; dread(0, 1.5); held = saw = 0; away = -1.2 }
    } else {
      away = wide ? min(away, 0) : away + .05; empty = wide ? empty + .05 : 0; const blink = empty > 2 && E.near < 3
      if (blink) { empty = 0; for (const v of [.3, 1.1, .1, 0, 0, 0]) { H.beamTo = v; H.beam = v; await wait(.05) } play('torch', { via: 'head', g: .4 }) }
      if ((blink || away > .7) && E.near < 3 && E.watch) { there(x, z, { gain: .05, dead: .9 }); boy.bow = boy.bowTo = .9; held = saw = 0 }
      if (blink) { await wait(.2); H.beamTo = 1.35; if (!rig.grab) turnTo(x, 1.1, z, .8) }
    }
  }
  notThere(); dread(0, .8)
}
/** Two wet steps on the concrete, and the next flash finds him under the roof, bent over Ravi's shoulder. */
async function inside() {
  const [x, z] = [-.46, -.62]; for (const [i, t] of [[0, 0], [1, .5]]) play('wet' + (i * 2), { at: [x - .3 + i * .2, .05, z - .5 + i * .35], g: 1.5, ref: .8, delay: t }); buzz([12, 480, 16]); await wait(.55); if (!rig.grab) turnTo(-.16, 1.14, -.24, .75); await wait(.95)
  prints(true); there(x, z, { gain: .24, shine: 1, dead: .95, lit: .9 }); boy.bow = boy.bowTo = .42; const c = Math.cos(fig.it.yaw), s = sin(fig.it.yaw), d = V3(-.04 - x, -.34, -.16 - z).normalize(); boy.side = 'R'; boy.aim.set(d.x * c - d.z * s, d.y, d.x * s + d.z * c); boy.arm = boy.armTo = .86; strikeAt(1.15); play('inhale', { at: [x, 1.3, z], g: 1.3, ref: .8 }); dread(.4, .05); buzz([30, 40, 90]); if (saved.sway) rig.jolt = .45; await wait(.42); W.flash = .95; await wait(.34); if (!saved.sway) await until(() => U.flash.value < .09, 3); notThere(); boy.arm = boy.armTo = 0; boy.side = 'L'; dread(0, 1.4); await wait(.35)
}
let soles = null
/** Where he stood: wet boots on dry concrete, in from the rain and up to Ravi's back. */
function prints(on) {
  if (!soles) { if (!on) return; const P = [], N = [], T = [], C = [], I = []
    for (const [x, z, a] of [[-.86, -1.20, .35], [-.50, -.98, .3], [-.58, -.66, .55], [-.36, -.58, .55]]) for (const [o, rx, rz] of [[.045, .048, .078], [-.075, .037, .042]]) {
      const v = P.length / 3, n = 16, put = (r, t) => { const q = r * (1 + .08 * sin(t * 5 + x * 40)), lx = cos(t) * rx * q, lz = o + sin(t) * rz * q; P.push(x + lx * cos(a) + lz * sin(a), .022, z - lx * sin(a) + lz * cos(a)); N.push(0, 1, 0); T.push(0, 0); C.push(9, 9, 9, 255) }
      put(0, 0); for (let i = 0; i < n; i++) { put(1, i / n * 2 * PI); I.push(v, v + 1 + (i + 1) % n, v + 1 + i) } }
    soles = new Mesh(geometry(new Float32Array(P), new Float32Array(N), new Float32Array(T), new Uint8Array(C), new Uint16Array(I)), mat({ vcol: true, live: 1 })); forHut(soles.material); soles.material.uniforms.gain.value = .22; soles.frustumCulled = false; soles.layers.set(1); scene.add(soles) }
  soles.visible = !!on
}
/** Very close to the hut, for one flash, there is somebody else. */
async function company() {
  E.watch = false; untip(); for (const v of [.3, 1.1, .1, .6, 0]) { H.beamTo = H.beam = v; await wait(.07) } lamp(false); play('torch', { via: 'head', g: .5, rate: .9 }); E.listening = true; H.smile = .2; H.glance = -.42; level('zinc', .3, .5); level('rain', .25, .5); await go('field', 1); await wait(.6)
  there(-.35, -3.3, { shine: .8 }); boy.bow = boy.bowTo = 1; strikeAt(1); buzz(22); await wait(.5); boy.bowTo = 0; W.flash = .8; await wait(.5); W.flash = .9; buzz([14, 60, 30]); await wait(.55); if (!saved.sway) await until(() => U.flash.value < .09, 3)   // he goes with the light, never in front of you
  notThere(); await wait(.5); await inside()
  await lee('y_people', .1); lamp(true); H.beamTo = 1.35; play('torch', { via: 'head', g: .7 }); if (!rig.grab) turnTo(-.50, .30, -.95, 1.1); H.glance = -.3; await ravi('h_where', .4); await memory('There were wet bootprints behind him.', 2.4); lamp(false); play('torch', { via: 'head', g: .5, rate: .9 }); resetBoy(); go('talk', .8); H.glance = 0; level('zinc', 1, .8); level('rain', .7, .8); E.listening = false; await wait(.8)
}
async function planks() {
  H.smile = 0; H.brow = .4; await lee('y_plank', .3); H.glance = .6; await ravi('h_twenty', .4); H.glance = 0
  await memory('There were only two old planks over the drain. The rain was filling it up.', 4)
  await lee('y_first', .2); H.brow = -.3; await ravi('h_first', .15); await lee('y_you', .15); H.brow = .6; H.smile = .4; await ravi('h_draw', .4)
  // he turns his back to do it. Nobody sees, and nobody is ever told
  H.glance = -.8; H.arm = -.7; W.tubeF = .25; play('cloth', { at: RAVI, g: .6 }); play('tap', { at: RAVI, g: .6, rate: 1.9, delay: .7 }); await memory('He turned away to break it.', 2.4); W.tubeF = .7; H.glance = 0
}
/** Two match heads in his fist. Whichever one he pulls is long, because neither of them was ever broken. */
async function draw() {
  const mid = V3(.62, .84, .16); let out = 0
  H.glance = 0; H.brow = .2; W.tubeF = .42; rig.drawn = false; go('draw', 1.5); Object.assign(fist, { on: true, open: 0, bare: false, pull: [0, 0], show: [true, true] }); fist.hold = () => { const h = offer(out, true); fist.at.copy(h.at).addScaledVector(h.arm, -.018); fist.arm.copy(h.arm); fist.up.copy(h.arm).cross(UP).normalize().lerp(UP, 1 - out) }; play('cloth', { at: RAVI, g: .5 }); for (let k = 1; k <= 24; k++) { out = smooth(k / 24); await wait(.03) }
  hiding(); await wait(1.9); E.draw = true; E.pick = -1; E.pulled = 0
  wait(.6).then(() => { if (E.draw && E.pick < 0) guideTo('Pull out one match', () => headOf(0).lerp(headOf(1), .5), { first: 0, words: 1.2 }) })
  await until(() => E.pulled >= 1)
  E.draw = false; untip(); H.gaze = fist.at
  // it comes away in your fingers, and his closes on the other
  rig.drawn = true
  const i = E.pick, from = headOf(i); fist.show[i] = false; buzz(16); play('tap', { at: [mid.x, mid.y, mid.z], g: .5, rate: 1.8 }); const to = chest(.015, -.024, -.38); H.at.copy(from); H.base = null; mine()
  for (let k = 1; k <= 20; k++) { H.at.lerpVectors(from, to, smooth(k / 20)); await wait(.03) }
  fist.pull[1 - i] = -.9; await wait(.5); play('cloth', { at: RAVI, g: .4 }); for (let k = 23; k >= 0; k--) { out = smooth(k / 24); if (k === 15) { fist.on = false; fist.k = 0; fist.hold = null; fist.show = [false, false] } if (k <= 15) offer(out, false); await wait(.03) }   // his own hand again, before the arm has to bend
  H.gaze = null; await memory('I got the long one. So I went first.', 2.2); await ravi('h_lucky', .3); H.gaze = V3(.52, .30, .30); wait(1).then(() => { H.gaze = null }); await memory('He closed his hand over the other one. He didn’t show me.', 3.4)
  for (let k = 1; k <= 14; k++) { H.at.lerpVectors(to, chest(.12, -.42, -.30), smooth(k / 14)); await wait(.03) } H.stick = 0; drop(); play('cloth', { via: 'head', g: .3 }); fist.show = [false, false]
  fist.on = false; fist.k = 0; fist.hold = null; offer(0); await go('hut', 1.2)
}
/** Your hand, then your eyes, then the track where the others are. He would like this to be over. */
async function hiding() {
  const you = () => cam.position.clone(), track = V3(3.6, 1.3, -3.4), t0 = clock.now, over = () => !fist.on || rig.drawn || E.pick >= 0; H.gaze = fist.at; await until(over, 1.5)
  for (let i = 0; !over(); i++) { H.gaze = you(); await until(over, i ? 1.6 + random() * 1.8 : 1.3); if (over()) break; H.gaze = i % 2 ? fist.at : track; H.glance = i % 2 ? 0 : .10; await until(over, i % 2 ? .7 : .55); H.glance = 0 }
  if (!rig.drawn) H.gaze = fist.at
}
const pinch = i => reach(() => ({ at: headOf(i).add(V3(0, .001, 0)), up: V3(-.2, 1, .3), sx: .34, sy: -.40, sz: -.02 }), 'pinch', 'i')
/** The one you drew, between finger and thumb. */
const mine = () => { H.stick = 1; reach(() => { const d = V3(-.30, .95, .05).normalize().transformDirection(cam.matrixWorld); H.base = H.at.clone().addScaledVector(d, -.046); return { at: H.base, up: V3(1, .25, .35).transformDirection(cam.matrixWorld), sx: .13, sy: -.52, sz: -.10 } }, 'pinch', 'i') }
const home = () => { if (!rig.grab) turnTo(.19, .99, .20, 1.25) }
async function flicker() { while (H.on && H.pose === 'sit' && W.T.tube) { await wait(5 + random() * 6); if (!W.T.tube) break; if (E.listening) continue; W.tubeF = .25; await wait(.07); W.tubeF = 1; await wait(.09); W.tubeF = .5; await wait(.05); W.tubeF = 1 } }

/** What the lightning leaves in his eyes. It is all he sees where Ravi was, and when it goes there is only the drain. */
async function blinded() { for (let t = 0; t < 3.2 && H.on; t += .03) { white(t < .3 ? t / .3 : t < 1.5 ? 1 : 1 - smooth((t - 1.5) / 1.7)); await wait(.03) } white(0) }

async function run() {
  play('whistle', { at: [11, 1.5, -6], g: 1.3, ref: 4 }); caption('(A whistle, from the track.)', '', 2, 2); H.smile = 0; H.brow = -.6; H.glance = .65; await wait(1.1); if (!rig.grab) turnTo(4, 1.1, -5, 1.6)
  await sergeant('s_run', [11, 1.5, -6], .2, { g: 3, ref: 4, wet: .5 })
  W.T.tube = 0; W.tubeF = 0; play('torch', { at: [-.3, .6, .5], g: .9 }); H.emberTo = H.ember = 0; H.torch = false; pose(''); E.phase = 'cross'
  rig.breath = 2.4; H.expo = 3.0; await go('hutout', 1.1); level('zinc', .35, .6); level('rain', 1.6, .4); level('water', 1.1, .4); H.beamAt.set(3.6, 1.35, -2.1); H.beamAim.set(4.3, .05, -2.3); H.beamTo = 1.4; await memory('Ravi was right behind me.', 2)
  await go('plank', 1.4); play('drag', { at: [4.2, 0, -2.3], g: .6, rate: 1.5 }); await go('across', 1.5)
  // the tree, the plank, and nothing to be seen
  strikeAt(1.2, false); play('thunder0', { at: [9, 5, -9], g: 1.3, ref: 5 }); for (const v of [3.2, 2.4, 2.9, 1.7]) { W.flash = v; await wait(.09) }
  play('fall', { at: [4.1, -.6, -2.3], g: 1.7, ref: 2 }); caption('(Behind you, wood snaps.)', '', 2.4, 2); rig.shake = .5; buzz([30, 40, 60]); H.beamTo = 0; plank(true); await wait(1.1)
  E.voice = [4.1, -.7, -1.9]; const ox = rig.ox, began = () => abs(rig.ox - ox) > .2
  const drain = () => Math.cos(rig.yaw + rig.ox - Math.atan2(rig.p.x - 4.1, rig.p.z + 1.9)) > .45
  const shout = ravi('h_lee1', .6, { g: 2.4, ref: 1.8 }); shout.then(() => { if (!drain() && !began()) guideTo('Drag to look back', null, { words: .1, secs: 7 }) })
  await until(() => drain() || began(), 4.6)
  if (!drain() && began()) { rig.lock = true; turnTo(4.1, -.35, -2.2, 1.5, true); rig.glance.on = true; await until(drain, 2.6); rig.lock = false } await shout   // he has started to turn: one swipe is enough, even while Ravi is still shouting
  const looked = drain(); if (looked) { untip(); blinded(); turnTo(4.1, -.35, -2.2, 1.1); await memory('The lightning was so bright, I couldn’t see anything.', 1.9) }
  await ravi('h_lee2', .7, { g: 2.7, ref: 1.8, wet: .5 }); untip()
  if (looked) { G.sawDrain = true; turnTo(4.1, -.35, -2.2, .6); await memory('When I could see again, Ravi wasn’t there.', 2.8) }   // he’s down there, under the plank
  go('flee', 9); await memory('He shouted my name twice. I don’t think anybody else heard.', 3.4); await memory('I told myself he’d catch up.', 2.4); await memory('I was scared. So I ran.', 2.4)
  dread(.2, .6); await count()
}
/** An M16, near enough for the dark: barrel, hand guard, handle, magazine, stock. */
function rifle() {
  const g = new Group(), dark = [26, 26, 27], add = (r, l, x, y, z, rx = 0, c = dark, k = 8) => { const m = tube([[0, -l / 2, 0], [0, l / 2, 0]], r, c, k); m.position.set(x, y, z); m.rotation.x = rx; g.add(m) }
  add(.008, .24, 0, .47, 0); add(.024, .30, 0, .22, 0, 0, [32, 32, 33], 10); add(.026, .20, 0, -.03, 0, 0, dark, 4); add(.008, .15, 0, .0, .055); add(.007, .05, 0, .07, .035, PI / 2); add(.007, .05, 0, -.07, .035, PI / 2); add(.017, .15, 0, .0, -.085, 1.25, dark, 4); add(.015, .10, 0, -.10, -.055, 1.0, dark, 4); add(.024, .27, 0, -.27, -.012, .06, [32, 32, 33], 4)
  g.traverse(o => { o.layers.set(1); o.frustumCulled = false; if (o.material) forHut(o.material) }); scene.add(g); return g
}
/** The others, between you and Sergeant's torch, each with a rifle. */
let men, running = 0
function crowd(on) {
  const me = ++running; if (!on) { men?.forEach(m => { m.p.root.visible = false; m.gun.visible = false }); return }
  if (!folk.men.length) return; men ||= folk.men.slice(0, 4).map(p => ({ p, gun: rifle() }))
  const f = V3(glare.x - rig.p.x, 0, glare.z - rig.p.z).normalize(), side = V3(-f.z, 0, f.x), base = rig.p.clone(), t0 = clock.now
  men.forEach((m, i) => Object.assign(m, { d: [1.95, 2.45, 3.1, 3.7][i], s: [-.68, .80, -.82, .98][i], off: [6.4, 5.4, 4.2, 3.4][i], yaw: atan2(f.x, f.z) + [1.9, -1.7, .5, -.6][i], n: random() * 6 }))
  ;(async () => { let last = clock.now; while (me === running) { const t = clock.now - t0, dt = clock.now - last; last = clock.now
    men.forEach((m, i) => { const go = max(0, t - m.off), run = min(1, go * 1.6), at = base.clone().addScaledVector(f, m.d + go * 2.1).addScaledVector(side, m.s + go * (m.s < 0 ? -.35 : .35)), p = m.p, down = run ? 0 : max(0, sin(min(1, max(0, (t - .3 - i * .5) / 1.1)) * PI))
      if (!p.hut) p.place(true); p.root.visible = m.gun.visible = go < 2.6; if (go >= 2.6) return; if (run) m.yaw += Math.atan2(sin(atan2(f.x, f.z) - m.yaw), cos(atan2(f.x, f.z) - m.yaw)) * min(1, dt * 6)
      p.root.position.set(at.x, 0, at.z); p.root.rotation.set(0, m.yaw, 0); m.phase = (m.phase || m.n) + dt * 9 * run
      p.pose(b => { standing({ bow: .10 + .35 * down, lean: .10 * run + .008 * sin(t * 2 + m.n), sway: .4 * sin(t * .7 + m.n), turn: run ? 0 : .3 * sin(t * .5 + m.n), go: run, phase: m.phase })(b); const y = 1.10 - .30 * down + .015 * sin((m.phase || 0) * 2) * run; b.arm('R', V3(-.13, y, .25), V3(-.7, -1, -.2)); b.palm('R', V3(.7, .3, .55), V3(.4, -.2, .8)); b.fingers('R', .9, 1, .9, .4); b.arm('L', V3(.15, y + .17, .27), V3(.8, -1, -.1)); b.palm('L', V3(-.6, .5, .5), V3(-.5, -.3, .8)); b.fingers('L', .9, 1, .9, .4); m.y = y })
      p.root.updateMatrixWorld(); m.gun.position.set(.01, m.y + .09, .315).applyMatrix4(p.root.matrixWorld); m.gun.quaternion.copy(p.root.quaternion).multiply(tilt); p.look.set(.12, 0, 0); p.each(u => { u.grin.value = 0; u.gain.value = .36; u.probe.value.set(.9, .10, .30); u.soaked.value = .9 }) }); await wait(.016) } })()
}
const tilt = new Quaternion().setFromEuler(new Euler(0, 0, -1.02))
/** Eight rifles, seven recruits, and a question. */
async function count() {
  for (let i = 0; i < 7; i++) play('mud' + i % 3, { via: 'head', g: .7, delay: i * .27 }); await eyes(1, .5); await wait(1.5); E.voice = null; resetRig('track'); glare.on = true; Object.assign(glare, { x: rig.p.x + 4.4, y: 1.62, z: rig.p.z - .9 }); glare.k = 1; bring(rig.p.x + 3.0, rig.p.z - .62, { aim: V3(rig.p.x + 2.0, .9, rig.p.z + .5), wet: true, lit: 1.25, pace: 1.4 }); W.beam = null; H.beamAt.set(rig.p.x - 1.5, 1.75, rig.p.z + .5); H.beamAim.set(rig.p.x + 2.4, 1.35, rig.p.z - .52); H.beamTo = .60; crowd(true); for (let i = 0; i < 4; i++) play('clack', { at: [rig.p.x + 1.4, .4, rig.p.z + .5 - i * .4], g: .5, delay: .3 + i * .5, rate: .8 })
  await eyes(0, .6); caption('(Back at the track. Everybody is grabbing a rifle. Goh has the machine gun.)', '', 2.4, 2); await wait(1.2)
  const S = [rig.p.x + 2.2, 1.6, rig.p.z - .5]; sgt.aim.set(rig.p.x + 2.4, 1.0, rig.p.z - 1.2); await sergeant('s_count', S, .15, { ref: 3 }); sgt.aim.set(rig.p.x + 1.0, .15, rig.p.z - .1); sgt.face = rig.p.clone(); walkTo([rig.p.x + 1.75, rig.p.z - .38]); buzz(12); if (!rig.grab) turnTo(rig.p.x + 1.75, 1.5, rig.p.z - .38, 1.2); await sergeant('s_here', S, .1, { ref: 3 })
  dread(0, 1); await memory('I hadn’t seen Ravi cross. If I told Sergeant that, he’d know we’d been smoking. Ravi had to be right behind me.', 3.6)
  let asked = false; const nag = async () => { while (!asked) { await until(() => asked, 6); if (!asked) await sergeant('s_here', S, .1, { ref: 3 }) } }; nag()
  // Looking first is allowed. Somebody is there.
  if (await choose([{ t: '“He’s here, Sergeant!”', id: 'here' }, { t: 'Look back for him first', id: 'look', act: true }]) === 'look') {
    asked = true; turnTo(rig.p.x - 2, 1.3, rig.p.z + .2, .7); await wait(.9); caption('(Only rain. Nobody’s there.)', '', 1.2, 2); await wait(1.6); there(rig.p.x - 3.1, rig.p.z + .42, { gain: .07, dead: 0 }); boy.bow = boy.bowTo = 1; buzz(18); strikeAt(.75, false); await wait(.95); await memory('Somebody was behind me in the rain. I thought it must be Ravi.', 2.8); notThere(); resetBoy(); G.looked = true; learn('track'); asked = false; await sergeant('s_here', S, .1, { ref: 3 }); turnTo(rig.p.x + 1.75, 1.5, rig.p.z - .38, .7); await wait(.3); nag()
    G.honest = await choose([{ t: '“He’s here, Sergeant!”', id: 'here' }, { t: '“I can’t see him, Sergeant!”', id: 'cant' }]) === 'cant'
  } asked = true; G.lied = true; buzz(20); await lee(G.honest ? 'y_cantsee' : 'y_here', .25)
  // and then he looks. If you told the truth, it's Sergeant who sees somebody first
  if (G.honest) await sergeant('s_behind', S, .1, { ref: 3 })
  hush(.35, .3); Object.assign(fig.ravi, { on: true, x: rig.p.x - .70, z: rig.p.z - .12, yaw: 1.4, y: 0, lit: .9, warm: .0, gain: .16, rx: 0, rz: 0, dead: .25, shine: .9 }); obj.fig_ravi.layers.enable(1); W.stay = true; W.beam = null
  play('mud1', { at: [rig.p.x - .8, .1, rig.p.z - .1], g: 1 }); level('rain', .5, .2); level('night', .1, .2); await wait(.6); play('inhale', { at: [rig.p.x - .35, 1.55, rig.p.z - .06], g: 1.1, ref: .5 }); play('drip', { via: 'head', g: .7, delay: .7 }); caption('(Somebody is breathing, right behind you.)', '', 2.8, 2); await wait(1.3); guideTo('Turn around', null, { words: .3 }); const behind = () => { const y = rig.yaw + rig.ox, want = Math.atan2(-(fig.ravi.x - rig.p.x), -(fig.ravi.z - rig.p.z)); return Math.cos(y - want) > .86 }
  if (!await until(behind, 5)) turnTo(fig.ravi.x, 1.45, fig.ravi.z, 1.5); await until(behind, 4); untip(); buzz([14, 60, 14]); fig.ravi.yaw = Math.atan2(rig.p.x - fig.ravi.x, rig.p.z - fig.ravi.z)
  // first only the shape of him, closer than he should be. Then Sergeant's torch comes round, and it's Ravi
  play('heart', { via: 'head', g: .6 }); dread(.26, .1); await wait(1.5); strikeAt(.5, false); await wait(.35)
  if (G.honest) { await wait(.9); await memory('I couldn’t see his face. I said it anyway.', 2.2); await lee('y_here', .3) }
  H.beamAt.set(rig.p.x + .9, 1.75, rig.p.z - .5); H.beamAim.set(fig.ravi.x, 1.50, fig.ravi.z); H.beamTo = .17; Object.assign(fig.ravi, { gain: .44, lit: .85, dead: 0, shine: 0 }); dread(0, .6); level('rain', 1.6, .8); level('night', 1, .8); await wait(.9); caption('(Ravi. Soaking wet.)', '', 2.6, 0); play('cloth', { at: [fig.ravi.x, 1, fig.ravi.z], g: .8 }); play('clack', { at: [rig.p.x + .3, .6, rig.p.z], g: .8, rate: .8, delay: 1 }); await wait(2.9)
  await sergeant('s_eight', S, .2, { ref: 3 }); hush(1, 1); await eyes(1, .8); crowd(false); dismiss(); obj.fig_ravi.layers.disable(1); fig.ravi.on = false; W.stay = false; glare.on = false; glare.k = 0; for (let i = 0; i < 8; i++) play('mud' + i % 3, { via: 'head', g: .6 - i * .05, delay: i * .26 }); leave(); await wait(.5); await memory('He picked up the last rifle and ran behind me. I never asked him how he got across.', 3.8)
}
export const quit = () => { crowd(false); dismiss(); if (H.on) leave() }
/** What the hut wants of him, for the pause form. */
export const goal = () => E.strike ? H.at.clone() : E.draw ? headOf(0).lerp(headOf(1), .5) : null
export function leave() { tinted(hand.mesh.material); notThere(); resetBoy(); fist.hold = null; fist.on = false; fist.k = 0; show(false); rig.onStep = null; rig.breath = 1; line(null); drop(); H.stick = 0; H.box = false; H.near = H.extra = false; H.mid = null; H.beam = H.beamTo = 0; W.tubeF = 1; pose(''); level('zinc', 0, .4); level('rain', 1, .6); level('rainOut', 1, .4); level('night', 1, .6); level('fan', 1, .6); Object.assign(W.T, { lamp: 1.5, corr: 1, moon: .9, tube: 0, spill: 0, amb: 1 }); Object.assign(W.L, W.T) }

/** Only for the test harness: the hut from one of its beats. */
export async function from(n) {
  for (let k in E) delete E[k]; Object.assign(E, { k: .8, tries: 0 }); G.phase = 'hut'; await loadHutNow(); warm(); show(true); tinted(hand.mesh.material, .46, .38, .33); Object.assign(H, { extra: false, near: false, box: false, boxK: 0, flame: 0, flameTo: 0, ember: .4, emberTo: .4, beam: 0, beamTo: 0, rain: 1, handset: true, torch: true, morning: false, stick: 0, expo: 2.5 }); pose('sit'); light({ tube: 1 }); Object.assign(W.L, W.T); resetRig('hut'); level('fan', 0, .1); U.shut.value = 0; flicker()
  if (n === 'tale') { await tale(); n = 0 } const L = [company, planks, draw, run]; for (const f of L.slice(n)) await f()
}
