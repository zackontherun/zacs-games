// The evening before, which the player lives through once.
// What it has to leave behind: Ravi himself, everything he says out loud (something is listening), and one thing he does
// without a word: two matches in his fist, one drawn, the other never shown.
import { U, cam, obj } from './gfx'
import { H, show, pose, warm, loadHutNow, chest, offer } from './hut'
import { W, V as V3, hitBox, rayAt, screen } from './world'
import { rig, ST, reset as resetRig, turnTo, go, clamp, smooth } from './rig'
import { play, level, hush, line, dread } from './audio'
import { clock, wait, until } from './clock'
import { G, saved } from './state'
import { memory, caption, tip, untip, titleCard, eyes } from './ui'
import { reach, drop } from './hand'
import { fist, headOf } from './match'
import { addTargets, touch, buzz } from './touch'
const { random, hypot, min, max, PI, sin } = Math
const UP = V3(0, 1, 0), RAVI = [.2, 1.0, .15], CRATE = [.80, .45, -.06], GATE = [11, 1.5, -6]
export const E = {}   // what the player's hands are doing in here
let speak
/** story.js lends its voice, so that one line never talks over another. */
E.hold = () => holdMatch()
export const lend = f => { speak = f }
async function ravi(n, gap = .5, o = {}) {
  const h = await speak(n, 'Ravi', { at: E.voice || RAVI, g: 2.1, wet: .15, ref: 1.2, face: !!H.pose, ...o }, gap)
  H.voice = h
  await wait(h.len + gap)
  H.voice = null
  return true
}
const lee = async (n, gap = .4) => { let h = await speak(n, 'You', { via: 'head', g: 1 }, gap); await wait(h.len + gap) }
const strikeAt = (g, thunder = true) => { U.flash.value = g; wait(.10).then(() => { U.flash.value = g * .75 }); wait(.22).then(() => { U.flash.value = max(U.flash.value, g * .9) }); if (thunder) play('thunder' + (random() < .5 ? 0 : 1), { at: [-6, 6, -14], g: .3 + g * .3, delay: 1.2 - g * .5, ref: 6 }) }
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
      if (q?.cancelled || !scraped) return
      E.tries++
      H.flame = .95
      buzz(12)
      tip('Swipe across the box', 3)
    }
  }
}

// ---- what can be touched ----------------------------------------------------
const box = (...b) => r => hitBox(r, b)
// Use the same field of fire on the second look. The extra board is only there briefly.
function scan(x, y) {
  if (!E.scan) return
  const ray = rayAt(x, y)
  H.beamAt.copy(ray.origin)
  ray.at(12, H.beamAim)
  if (!E.aimed) { E.aimed = true; untip(); buzz(9) }
}
function field(on) {
  E.scan = on
  if (on) {
    E.aimed = false
    H.beamAt.copy(rig.p); H.beamAim.set(-5, 1, -9)
    H.beamTo = 3.5
    play('torch', {via:'head', g:.44})
    go('field', .88)
  } else {
    untip()
    go('talk', .86)
    H.beam = H.beamTo = 0
    H.beamAt.set(4.42,-1.22,-1.46); H.beamAim.set(4.02,-.60,-1.78)
  }
}
addTargets([
  { id:'hutLine', when:()=>H.on && E.prank && !E.checked, hit:r=>{
    const p=obj.hutphone.position
    return hitBox(r,[p.x,p.y,p.z,.44,.56,.35])
  }, tap:()=>{
    E.checked=true
    const p=obj.hutphone.position.clone()
    touch(p,'grip','m',.58); buzz(12)
    play('pick',{at:p.toArray(),g:.6})
    play('ring',{via:'phone',delay:.22,g:.3})
    play('clack',{at:p.toArray(),delay:.74,g:.5})
  } },
  { id:'sweep', when:()=>H.on && E.scan, hit:()=>.001, grab:p=>{
    scan(p.x0,p.y0)
    return { move:scan, up(){} }
  } },
  { id: 'strike', when: () => H.on && E.strike, hit: () => .001, grab: striking },
  { id: 'crate', when: () => H.on && E.knock, hit: () => .001, tap: p => { E.taps.push(clock.now); let r = rayAt(p.x0, p.y0), t = (CRATE[1] - r.origin.y) / r.direction.y, q = t > 0 ? r.at(t, V3()) : V3(...CRATE); touch(V3(clamp(q.x, .62, .98), CRATE[1], clamp(q.z, -.16, .08)), 'fist', 'k', .5); play('knock1', { at: CRATE, g: 1.2, rate: 1.15 }); buzz(14) } },
  { id: 'draw', when: () => H.on && E.draw, hit: () => .001, grab: p => {
    const near = i => { let h = headOf(i), q = screen(h); return Math.hypot(q.x - p.x0, q.y - p.y0) }
    E.pick = near(0) < near(1) ? 0 : 1; const i = E.pick; pinch(i); buzz(8); let far = 0, auto = false
    const pull = k => { E.pulled = max(E.pulled, k); fist.pull[i] = E.pulled }
    E.pulled = 0; fist.pull[1 - i] = 0
    return { step(dt) { if (auto) pull(min(1, E.pulled + dt * 1.6)) }, move(x, y) { far = max(far, Math.hypot(x - p.x0, y - p.y0)); pull(clamp(far / (innerHeight * .13))) }, up() { if (E.pulled < 1 && E.draw) { const go_ = () => { if (E.pulled < 1 && E.draw) { pull(min(1, E.pulled + .08)); wait(.03).then(go_) } }; go_() } } }
  } },
  { id: 'signal', when: () => H.on && E.signal, hit: () => .001, tap: () => {
    if (E.count >= 3) return
    E.count++; buzz(15)
    touch(V3(4.48,.06,-2.15), 'fist','k',.24)
    play('knock_me', {via:'head', g:.92})
    tip(['','Two more knocks','One more knock','Listen'][E.count], 90)
  } },
  { id: 'run', when: () => H.on && E.run, hit: () => .001, tap: () => { E.gone = true } },
  { id: 'hold', when: () => H.on && E.reach, hit: () => .001, grab: () => { E.holding = true; play('grip', { at: [4.4, -.4, -1.8], g: 1 }); buzz([18, 30, 18]); return { move() {}, up() { E.holding = false } } } },
  { id: 'receiver', when: () => H.on && E.receiver, hit: () => .001, tap: () => { E.lifted = true } }
])

// ---- the evening ---------------------------------------------------------
export async function evening() {
  for (let k in E) delete E[k]; Object.assign(E, { k: .8, tries: 0, taps: [] }); G.phase = 'hut'
  let there = loadHutNow(), slow = false; await titleCard('2150', 'Pulau Tekong · Firing range. I’m Lee. My buddy Ravi and I had sneaked out for a smoke.', 3.6); there.then(v => { slow = v ? 'yes' : 'no' }); await until(() => slow, 14); if (slow !== 'yes') return
  warm(); show(true); Object.assign(H, { extra: false, near: false, box: false, boxK: 0, flame: 0, flameTo: 0, ember: 0, emberTo: 0, beam: 0, beamTo: 0, rain: 1, handset: true, torch: true, morning: false, stick: 0, expo: 2.6 }); pose('lean'); light({ moon: .30, spill: .22 }); Object.assign(W.L, W.T); resetRig('hut')
  level('fan', 0, .1); level('zinc', 1, 1.2); level('rain', .7, 1); level('rainOut', 0, .1); level('night', .8, 1); rig.onStep = () => H.on && play('mud' + (E.step = ((E.step || 0) + 1) % 3), { at: [rig.p.x, .05, rig.p.z], g: .9 })
  await eyes(0, 1.8); await wait(.5); await ravi('h_lee', .5); strikeAt(.22); await wait(.5); await ravi('h_light', .3)
  // a box of matches, and the dark
  H.box = true; for (let i = 0; i <= 12; i++) { H.boxK = i / 12; await wait(.03) } H.at.copy(headAt()); E.lit = false; holdMatch(); E.strike = true; let t = clock.now, hinted = false
  while (!E.struck && clock.now - t < 24) { H.at.copy(headAt()); if (!hinted && clock.now - t > 1.6 && !E.tries) { hinted = true; tip('Swipe across the box', 9) } await until(() => E.struck, .001) }
  E.strike = false; untip(); play('flare', { at: [.9, 1, .45], g: 1.1 }); buzz([10, 20, 30]); H.flame = 1.6; H.flameTo = 1; E.lit = true; H.expo = 2.0
  let a = headAt(), b = V3(.375, .925, .285); await wait(.45); for (let i = 1; i <= 40; i++) { H.at.lerpVectors(a, b, smooth(i / 40)).y += .05 * sin(i / 40 * PI); if (i === 8) H.box = false; await wait(.028) }
  await wait(.35); H.emberTo = 1; play('puff', { at: RAVI, g: .5, rate: 1.5 }); await wait(1.1); H.emberTo = .5
  let c = V3(.60, 1.0, .33); for (let i = 1; i <= 24; i++) { H.at.lerpVectors(b, c, smooth(i / 24)); await wait(.03) } play('puff', { at: RAVI, g: .8 }); await ravi('h_last', .9)
  H.flameTo = .55; await wait(.7); H.flame = 0; H.flameTo = 0; play('fizz', { at: [.6, 1, .3], g: .8 }); H.stick = 0; drop(); await wait(.35); pose(''); await wait(.75)
  // his torch, stood on its end so that nobody outside can see it
  pose('sit'); H.expo = 2.5; play('torch', { at: [-.3, .6, .5], g: .9 }); for (let v of [.8, .1, .6, 0]) { W.tubeF = v; W.L.tube = W.T.tube = 1; await wait(.07) } play('tap', { at: [-.3, .6, .5], g: .9 }); await wait(.4); W.tubeF = 1; await wait(1)
  flicker()
  // nothing is wrong yet. He is only somebody you would have known in camp
  H.smile = .35; H.tilt = .035; H.arm = -.22; H.brow = .5; H.glance = -.3; field(true)
  tip('Drag to aim the torch', 3.5)
  await ravi('h_paint', .35)
  H.glance = 0; await lee('y_what', .25)
  field(false)
  H.smile = 1; H.brow = .95; H.arm = -.6; H.tilt = -.07; await ravi('h_smile', .8)
  H.arm = -.12; H.emberTo = 1; play('puff', { at: RAVI, g: .5 }); await wait(1.1); H.emberTo = .45
  H.arm = -.5; H.brow = 0; H.glance = .38; H.smile = .8; if (!rig.grab) turnTo(...obj.hutphone.position.toArray(),1.3)
  E.prank=true
  await ravi('h_prank', .7)
  E.prank=false; H.glance = 0; home(); await wait(.3)
  H.smile = .55; H.tilt = -.05; H.arm = -.4; await ravi('h_sunday', .5); H.arm = -.68; H.smile = .95; H.brow = .5; await ravi('h_cook', .3); await lee('y_come', .5)
  G.sawTin = true
  await memory('First week here, I got a parcel from his mum. Six pineapple tarts in a Milo tin.', 4.6)
  H.smile = .65; H.glance = -.24
  await memory('I’d never met her. Ravi had told her I never got any mail.', 3.8)
  H.glance = 0
  await company()
  await patrol()
  H.brow = .6; H.tilt = .045; H.smile = .2; await ravi('h_ans', .5); await lee('h_can', .4); H.smile = .8; H.nod = .12; await ravi('h_thank', 1); H.nod = 0
  await memory('I’d have to let him in after lights out. “How do I know it’s you?”', 4)
  // the knock. He explains it out loud, and that is what is wrong with it
  H.tilt = -.08; H.brow = -.35; H.arm = -.36
  await ravi('h_knock', .3); turnTo(.62, .55, .0, .9); await wait(.3); await ravi('h_try', .1); H.nod = .2; H.arm = -.67; await lesson(); H.nod = 0; H.smile = .75; H.tilt = .055; home(); await ravi('h_see', 1.1)
  await run()
}

/** He stops in the middle of being himself. Whoever turns round and counts will find one target too many. */
async function company() {
  E.listening = true; H.smile = 0; H.arm = -.12; H.tilt = 0; H.glance = .17; level('zinc', .3, .5); level('rain', .25, .5); level('night', .2, .4); await wait(1.7)
  H.brow = .8; await ravi('h_who', .9); H.glance = 0; await lee('y_nobody', .6)
  H.glance = -.42; H.brow = -.3; field(true); await wait(1.3)
  // Give the player time to sweep the row. The torch cone, not a fixed
  // screen rectangle, determines whether the eighth figure has been seen.
  const chestAt = obj.extra.userData.far.clone().add(V3(0, 1.03, 0))
  const beam = V3(), toChest = V3()
  const caught = () => E.aimed && beam.subVectors(H.beamAim,H.beamAt).normalize()
    .dot(toChest.subVectors(chestAt,H.beamAt).normalize()) > .994
  H.extra = true
  strikeAt(1)
  await wait(.6)
  E.sawExtra = await until(caught, 4.2)
  if (E.sawExtra) await wait(.45)
  H.extra = false
  H.beamTo = 0
  play('torch', { via:'head', g:.35 })
  await wait(.38)
  // On a miss, a footstep draws the eye to the same side of the row.
  // On a hit he has crossed half the field between flashes.
  H.near = E.sawExtra
  const foot = H.near ? [-.18,0,-5.4] : chestAt.toArray()
  play('mud1', { at:foot, ref:5, g:1.35 })
  caption(H.near ? '(A wet step. Much closer.)' : '(A footstep at the end of the row.)', '', 2, 2)
  if (!E.aimed) H.beamAim.copy(chestAt)
  await wait(.33)
  H.extra = true
  H.beamTo = 2.4
  strikeAt(.85, false)
  if (H.near) buzz(22)
  await wait(H.near ? .82 : 1.3)
  H.extra = H.near = false
  await wait(.62)
  field(false)
  await wait(.55)
  H.glance = 0; H.brow = .2; home(); level('zinc', 1, .8); level('rain', .7, .8); level('night', .8, .8); await ravi('h_rain', .5); H.smile = .3; E.listening = false; await wait(.5)
}

// They have to get past the same patrol twice, here and back at the bunk.
async function patrol() {
  E.listening = true
  H.smile = 0; H.arm = -.7; H.brow = -.8; H.glance = .65
  play('mud0', { at: [6, 0, -4], g: 1.4, ref: 4 }); caption('(Boots in the mud.)', '', 2, 2); await wait(.65)
  play('torch', { at: [-.3, .6, .5], g: .8 }); W.tubeF = .025; H.emberTo = .03; if (!rig.grab) turnTo(4, 1.1, -5, 1.3); W.T.spill = 1
  await memory('Sergeant. Ten metres away. Neither of us said a word.', 3.4)
  W.T.spill = .22
  await draw()
  for (let i = 0; i < 5; i++) { play('mud' + i % 3, { at: [6 + i, 0, -4 - i], g: 1.4 - .22 * i, ref: 4 }); await wait(.5) }
  home(); H.glance = 0; W.tubeF = .7; H.emberTo = .45; E.listening = false; await wait(.7)
}
/** Two matches in his fist, and nobody says what they are for. Lee's account must never have anybody say it either. */
async function draw() {
  const mid = V3(.62, .84, .16); let out = 0
  H.glance = 0; H.brow = .2; W.tubeF = .42; go('draw', 1.5); Object.assign(fist, { on: true, open: 0, bare: false, pull: [0, 0], show: [true, true] }); fist.hold = () => { const h = offer(out, true); fist.at.copy(h.at).addScaledVector(h.arm, -.018); fist.arm.copy(h.arm); fist.up.copy(h.arm).cross(UP).normalize().lerp(UP, 1 - out) }; play('cloth', { at: RAVI, g: .5 }); for (let k = 1; k <= 24; k++) { out = smooth(k / 24); await wait(.03) }
  await wait(.4); E.draw = true; E.pick = -1; E.pulled = 0
  memory('We couldn’t risk being seen together. Long match goes first. Short one waits.', 4); wait(4.6).then(() => { if (E.draw && E.pick < 0) tip('Pull one out', 8) })
  await until(() => E.pulled >= 1, 17); E.draw = false; untip()
  if (E.pulled < 1) { E.pick = max(0, E.pick); pinch(E.pick); while (E.pulled < 1) { E.pulled = min(1, E.pulled + .07); fist.pull[E.pick] = E.pulled; await wait(.03) } }
  // it comes away in your fingers, and his closes on the other
  const i = E.pick, from = headOf(i); fist.show[i] = false; buzz(16); play('tap', { at: [mid.x, mid.y, mid.z], g: .5, rate: 1.8 }); const to = chest(.015, -.055, -.38); H.at.copy(from); H.base = null; mine()
  for (let k = 1; k <= 20; k++) { H.at.lerpVectors(from, to, smooth(k / 20)); await wait(.03) }
  fist.pull[1 - i] = -.9; await wait(.5); play('cloth', { at: RAVI, g: .4 }); for (let k = 23; k >= 0; k--) { out = smooth(k / 24); await wait(.03) }
  await memory('Long. He closed his hand. I never saw his.', 3.8)
  for (let k = 1; k <= 14; k++) { H.at.lerpVectors(to, chest(.12, -.42, -.30), smooth(k / 14)); await wait(.03) } H.stick = 0; drop(); play('cloth', { via: 'head', g: .3 }); fist.show = [false, false]
  fist.on = false; fist.k = 0; fist.hold = null; offer(0); await go('hut', 1.2)
}
const pinch = i => reach(() => ({ at: headOf(i).add(V3(0, .001, 0)), up: V3(-.2, 1, .3), sx: .34, sy: -.40, sz: -.02 }), 'pinch', 'i')
/** The one you drew, between finger and thumb. */
const mine = () => { H.stick = 1; reach(() => { const d = V3(-.30, .95, .05).normalize().transformDirection(cam.matrixWorld); H.base = H.at.clone().addScaledVector(d, -.046); return { at: H.base, up: V3(1, .25, .35).transformDirection(cam.matrixWorld), sx: .13, sy: -.52, sz: -.10 } }, 'pinch', 'i') }
const home = () => { if (!rig.grab) turnTo(.19, .99, .20, 1.25) }
async function flicker() { while (H.on && H.pose === 'sit' && W.T.tube) { await wait(5 + random() * 6); if (!W.T.tube) break; if (E.listening) continue; W.tubeF = .25; await wait(.07); W.tubeF = 1; await wait(.09); W.tubeF = .5; await wait(.05); W.tubeF = 1 } }
/** Three from you, two from him. If the count is wrong he shows you, and waits. */
async function lesson() {
  let shown = 0
  for (let round = 0; round < 4; round++) {
    E.taps = []; E.knock = true; let t = clock.now; if (!round) wait(3.5).then(() => { if (E.knock && !E.taps.length) tip('Knock on the crate', 8) }); await until(() => E.taps.length && clock.now - E.taps[E.taps.length - 1] > .95, 11); E.knock = false; untip(); if (E.taps.length === 3) break
    if (round === 3) break; shown++; for (let i = 0; i < 3; i++) { play('knock1', { at: [.1, .4, .1], g: 1, rate: 1.05 }); await wait(.40) } caption('(He knocks. One, two, three.)', '', 2.4, 2); if (!E.taps.length && shown > 1) break; await wait(.7)
  }
  saved.rhythm = E.taps.length === 3 ? [E.taps[1]-E.taps[0], E.taps[2]-E.taps[1]] : null
  await wait(.25); for (let i = 0; i < 2; i++) { play('knock2', { at: [.1, .4, .1], g: 1.1, rate: 1.05 }); await wait(.36) } caption('(Ravi knocks twice.)', '', 2, 2); await wait(.7)
}
async function run() {
  play('whistle', { at: GATE, g: 1.3, ref: 4 }); caption('(A whistle.)', '', 2, 2); await wait(.6); let v = speak('s_who', 'Sergeant', { at: GATE, g: 2.6, ref: 4, wet: .5 }, .1); W.T.spill = 1; if (!rig.grab) turnTo(4, 1.1, -5, 1.6); await v; await wait(.7)
  W.T.tube = 0; W.tubeF = 0; play('torch', { at: [-.3, .6, .5], g: .9 }); H.emberTo = H.ember = 0; H.torch = false; pose(''); E.run = true; ravi('h_run', .1, { at: [1.2, 1.4, -1.4] }); tip('Tap to run', 6); await until(() => E.gone, 5); E.run = false; untip()
  // A second pace closing the gap on the way to the plank.
  for (let i=0; i<8; ++i) {
    play('mud'+i%3, { at:[-1+i*.58,.1,1-i*.34], delay:.2+i*.31, g:.45+i*.09, ref:2.1, rate:.82 })
  }
  dread(.25, .5); rig.breath = 3; H.expo = 3.0; await go('hutout', .95); level('zinc', .35, .6); level('rain', 1.6, .4); buzz(10); await go('plank', 1.25); play('fall', { at: [4.1, -.6, -2.3], g: 1.7, ref: 2 }); go('across', .9); await wait(.35); caption('(The plank. Something heavy, behind you.)', '', 2.6, 2); rig.shake = .5; buzz([30, 40, 60]); await until(() => rig.t >= 1, 2); await wait(.5); pose('fallen'); H.brow = -.9; H.tilt = -.12; E.voice = [4.1, -.8, -1.8]; await lee('y_ravi', .1); H.beamTo = 1.5; W.T.spill = .5
  await go('edge', 1.7); dread(0, 1); await wait(.4); await ravi('h_leg', .6); await promise()
}
// ---- the promise -----------------------------------------------------------
/** He goes on talking only while his hand is held. It is the player who has to let it go. */
async function promise() {
  let releasedAt = clock.now, reminded = false
  E.reach = true; let held = 0, said = 0, grip = false, t0 = clock.now, lines = [() => ravi('h_go', .5), () => ravi('h_come', .4), () => lee('h_prom', .9)], busy = false, told = false
  let clasp = () => reach(() => ({ at: V3(...HAND), up: V3(.2, 1, .2), sx: .16, sy: -.10, sz: -.12 }), 'grip', 'm'), offer = () => reach(() => ({ at: V3(HAND[0] + .17, HAND[1] + .17, HAND[2] + .03), up: V3(0, 1, 0), sx: .18, sy: -.16, sz: -.10 }), 'palm', 'p'); wait(.9).then(() => { if (E.reach && !E.holding) offer() })
  while (true) {
    await wait(.05); const idle = clock.now - releasedAt
    const auto = !grip && !E.holding && idle > 20
    if (!grip && !E.holding && held && !busy && said < 3 && idle > 2 && !reminded) {
      reminded = true
      tip('Hold on until he finishes', 6)
      buzz([12, 70, 12])
    }
    if (!!E.holding !== grip) { grip = !!E.holding; H.clasp = grip; H.tilt = grip ? -.035 : -.12; H.brow = grip ? .65 : -.9; if (grip) { untip(); held++; rig.shake = .12; clasp() } else { if (said >= 3 && !busy) break; releasedAt = clock.now; reminded = false; offer(); if (!busy) { busy = true; ravi('h_dont', .3).then(() => { busy = false }) } } }
    if (!grip && !busy && !held && clock.now - t0 > 2.6 && !told) { told = true; tip('Hold his hand', 9) }
    if ((grip || auto) && !busy && said < 3) { busy = true; lines[said++]().then(() => { busy = false }) }
    if (said >= 3 && !busy) { if (auto) break; if (!grip) break; if (!E.whistled) { E.whistled = clock.now; play('whistle', { at: GATE, g: .8, ref: 4 }); caption('(Last parade.)', '', 2.4, 2) } else if (clock.now - E.whistled > 3.4 && !E.tipped) { E.tipped = true; tip('Let go', 9) } else if (clock.now - E.whistled > 26) break }
  }
  // the torch goes with you
  E.reach = false; untip(); drop(); buzz(24); play('grip', { at: [4.4, -.4, -1.8], g: .5, rate: .8 }); await wait(.5); play('torch', { at: [4.6, -.6, -1.7], g: .6 }); H.beamTo = 0; rig.oy += .1; await wait(.7); await go('across', 1.1)
  await ravi('h_dont', .2, { g: 1.6 })
  // There is only one injured man. The voice ahead borrows his exact words.
  level('rain', .16, .35)
  level('night', .05, .35)
  await wait(.7)
  const trees = [7,1.5,-6]
  play('mud1',{at:trees,g:1.2,ref:5})
  if (!rig.grab) turnTo(...trees,1.2)
  await wait(.88)
  const echo = await speak('h_lee', 'Ahead, in the trees', {at:trees,g:2,ref:6}, .2)
  await wait(echo.len + .45)
  await go('edge',1.15)
  H.brow = .9
  H.glance = -.55
  H.beamTo = .95
  await memory('Ravi was still below me. He was staring at the same trees.', 4)
  H.beamTo = 0
  H.glance = 0
  await eyes(1, .9)
  for (let i = 0; i < 6; i++) { play('mud' + i % 3, { via: 'head', g: .7 - i * .07 }); await wait(.27) } leave(); await wait(.5)
  await titleCard('2230', 'Bunk 44 · Roll call. I made it back alone. I was the one keeping count.', 4.8)
  await memory('Ravi was still in the drain. I had to get him help.', 3.4)
}
/** His palm, at the bottom of the drain (printed by hut.py). */
const HAND = [4.39, -.36, -1.67]
// The search party has the stretcher. Lee must keep his buddy still while they get it under him.
export async function steadyRavi() {
  E.reach = true; E.holding = false; E.rescuing = true
  const grip = () => reach(() => ({ at: V3(...HAND), up: V3(.2,1,.2), sx:.16, sy:-.1, sz:-.12 }), 'grip', 'm')
  const prompt = () => tip('Hold Ravi’s hand while they slide the stretcher under him', 9999)
  prompt()
  let held = 0, last = clock.now, warned = false, slide = false
  while (held < 5) {
    await wait(.04)
    const now = clock.now
    if (E.holding) {
      if (!H.clasp) { H.clasp = true; grip(); untip() }
      held += now - last
      if (!slide && held > .6) {
        slide = true
        play('drag',{at:[4.35,-.5,-1.6],g:1.3})
        caption('(The stretcher scrapes against the concrete.)','',2.5,2)
      }
      if (!warned && held > 2) {
        warned = true; H.glance = -.6; buzz([25,80,30]); rig.shake = .14
        play('h_dont',{at:[6,1,-3],ref:4,g:1.9})
        caption('Don’t leave me here!', 'Behind you, in Ravi’s voice', 2.7, 0)
      }
    } else if (H.clasp) {
      H.clasp = false; drop(); prompt()
    }
    last = now
  }
  E.reach = E.rescuing = false
  H.clasp = false; H.glance = 0; untip(); drop()
}
export const quit = () => { if (H.on) leave() }
export function leave() { fist.on = false; fist.k = 0; show(false); rig.onStep = null; rig.breath = 1; line(null); drop(); H.stick = 0; H.box = false; H.beam = H.beamTo = 0; W.tubeF = 1; pose(''); level('zinc', 0, .4); level('rain', 1, .6); level('rainOut', 1, .4); level('night', 1, .6); level('fan', 1, .6); Object.assign(W.T, { lamp: 1.5, corr: 1, moon: .9, tube: 0, spill: 0, amb: 1 }); Object.assign(W.L, W.T) }

