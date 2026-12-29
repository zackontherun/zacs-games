// The evening before, which the player lives through once, and the mornings that follow from it.
// What it has to leave behind: Ravi's knock, the count, the seven targets, the phone, the promise, and whose finger let go.
import { U, cam, obj } from './gfx'
import { H, show, pose, warm, loadHutNow, chest } from './hut'
import { W, V as V3, hitBox, rayAt } from './world'
import { rig, ST, reset as resetRig, turnTo, go, clamp, smooth } from './rig'
import { play, level, hush, line, dread } from './audio'
import { clock, wait, until } from './clock'
import { G } from './state'
import { memory, caption, tip, untip, titleCard, eyes } from './ui'
import { reach, drop } from './hand'
import { addTargets, touch, buzz } from './touch'
const { random, hypot, min, max, PI, sin } = Math
const RAVI = [.2, 1.0, .15], CRATE = [.80, .45, -.06], GATE = [11, 1.5, -6]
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
addTargets([
  { id: 'strike', when: () => H.on && E.strike, hit: () => .001, grab: striking },
  { id: 'crate', when: () => H.on && E.knock, hit: () => .001, tap: p => { E.taps.push(clock.now); let r = rayAt(p.x0, p.y0), t = (CRATE[1] - r.origin.y) / r.direction.y, q = t > 0 ? r.at(t, V3()) : V3(...CRATE); touch(V3(clamp(q.x, .62, .98), CRATE[1], clamp(q.z, -.16, .08)), 'fist', 'k', .5); play('knock1', { at: CRATE, g: 1.2, rate: 1.15 }); buzz(14) } },
  { id: 'run', when: () => H.on && E.run, hit: () => .001, tap: () => { E.gone = true } },
  { id: 'hold', when: () => H.on && E.reach, hit: () => .001, grab: () => { E.holding = true; play('grip', { at: [4.4, -.4, -1.8], g: 1 }); buzz([18, 30, 18]); return { move() {}, up() { E.holding = false } } } },
  { id: 'receiver', when: () => H.on && E.receiver, hit: () => .001, tap: () => { E.lifted = true } }
])

// ---- the evening ---------------------------------------------------------
export async function evening() {
  for (let k in E) delete E[k]; Object.assign(E, { k: .8, tries: 0, taps: [] }); G.phase = 'hut'
  let there = loadHutNow(), slow = false; await titleCard('2150', 'Pulau Tekong, August 1996. The range, out of bounds.', 3.6); there.then(v => { slow = v ? 'yes' : 'no' }); await until(() => slow, 14); if (slow !== 'yes') return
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
  await memory('I’d asked why we had to come all this way for a smoke. Ravi knew the place.', 4.9)
  H.smile = 0; H.tilt = .035; H.arm = -.22; H.brow = .6; H.glance = -.42; await ravi('h_seven', .2, { delay: .2 }); if (!rig.grab) turnTo(-4.6, .75, -8.6, .7); await wait(.9); strikeAt(1); await wait(2.6)
  H.arm = -.55; H.brow = 0; H.glance = .38; await ravi('h_phone', .4); if (!rig.grab) turnTo(.55, 1.3, 1.5, .8); await wait(2.4); H.glance = 0; home(); await wait(.6)
  await memory('I told him one day he’d get us confined for the weekend.', 3)
  H.smile = .95; H.tilt = -.075; H.arm = -.52
  await ravi('h_sunday', 1.1)
  H.glance = -.22; H.arm = -.68
  await memory('He’d been putting aside two dollars a day for a cake.', 4.2)
  H.tilt = .04; H.glance = 0; H.smile = .52
  await memory('I asked what kind. He said, “The one with the whole tin of peaches on top.”', 5.6)
  play('puff', { at: RAVI, g: .35 })
  H.arm = -.12; H.emberTo = 1
  await memory('He’d counted me in for Sunday lunch. His mum always did.', 4.4)
  H.emberTo = .45
  await patrol()
  H.brow = .9; H.tilt = .045
  await ravi('h_ans', .7)
  await lee('h_can', .7)
  await memory('“Wait. If I hear someone outside, how do I know it’s you?”', 4.2)
  // the knock
  H.tilt = -.08; H.brow = -.55; H.arm = -.36
  await ravi('h_knock', .3); turnTo(.62, .55, .0, .9); await wait(.3); await ravi('h_try', .1); H.nod = .2; H.arm = -.67; await lesson(); H.nod = 0; H.smile = .75; H.tilt = .055; home(); await ravi('h_see', 1.2)
  await eighthTarget()
  H.arm = -.56; H.tilt = -.06; await ravi('h_book', 1)
  await memory('“Then I’m leaving your box blank.”', 2.8)
  await run()
}

// They have to get past the same patrol twice, here and back at the bunk.
async function patrol() {
  E.listening = true
  H.smile = 0; H.arm = -.7; H.brow = -.8; H.glance = .65
  play('mud0', { at: [6, 0, -4], g: 1.4, ref: 4 })
  await wait(.65)
  play('torch', { at: [-.3, .6, .5], g: .8 })
  W.tubeF = .025; H.emberTo = .03
  if (!rig.grab) turnTo(4, 1.1, -5, 1.3)
  W.T.spill = 1
  await memory('A torch swept across the gate. Sergeant was doing his rounds.', 4.2)
  W.T.spill = .22
  for (let i = 0; i < 5; i++) {
    play('mud' + i % 3, { at: [6 + i, 0, -4 - i], g: 1.4 - .22 * i, ref: 4 })
    await wait(.55)
  }
  home()
  H.glance = 0; W.tubeF = .7; E.listening = false
  await memory('So much for Sunday lunch if he caught us.', 4.7)
  await memory('We’d go back separately. I was on duty, so I had to get back for roll call.', 4.3)
  await memory('Ravi would wait here. After lights out I’d have to let him in.', 4.8)
}
const home = () => { if (!rig.grab) turnTo(-.02, .86, -.33, .8) }
// The thing can only repeat what it heard. It copies Lee, never Ravi's answer.
async function eighthTarget() {
  const copied = E.taps.length === 3
  const gaps = copied ? [E.taps[1] - E.taps[0], E.taps[2] - E.taps[1]] : [.4, .4]
  E.listening = true
  level('zinc', .24, .3)
  level('rain', .18, .3)
  await wait(.55)
  const field = [-1.55, 1.3, -11.75]
  for (let i = 0; i < 3; i++) {
    play('knock1', { at: field, g: .94, ref: 9, rate: 1.15, lp: 2200 })
    if (!i) {
      H.glance = -.52; H.arm = -.18; H.brow = -.85; H.tilt = 0
      caption(copied ? '(My three knocks. Out on the range.)' : '(Three knocks from the range.)', '', 2.3, 2)
    }
    if (i < 2) await wait(clamp(gaps[i], .14, .9))
  }
  await wait(1.1)
  await memory('I started to get up. Ravi was counting the targets again.', 4)
  await ravi('h_why', .45)
  await lee('h_miss', .5)
  await ravi('h_extra', .35)
  if (!rig.grab) turnTo(...field, 1.1)
  await wait(1.1)
  W.tubeF = .04
  H.extra = true
  strikeAt(1)
  // No visible slide. On the next flash the same figure is inside the line.
  await wait(.65)
  H.extra = false
  await wait(.68)
  H.near = true
  H.extra = true
  strikeAt(.84, false)
  await wait(.64)
  H.extra = H.near = false
  W.tubeF = 1
  level('zinc', 1, .65)
  level('rain', .7, .65)
  E.listening = false
  await wait(.65)
  H.glance = 0
  home()
}
async function flicker() { while (H.on && H.pose === 'sit' && W.T.tube) { await wait(5 + random() * 6); if (!W.T.tube) break; if (E.listening) continue; W.tubeF = .25; await wait(.07); W.tubeF = 1; await wait(.09); W.tubeF = .5; await wait(.05); W.tubeF = 1 } }
/** Three from you, two from him. If the count is wrong he shows you, and waits. */
async function lesson() {
  let shown = 0
  for (let round = 0; round < 4; round++) {
    E.taps = []; E.knock = true; let t = clock.now; if (!round) wait(3.5).then(() => { if (E.knock && !E.taps.length) tip('Knock on the crate', 8) }); await until(() => E.taps.length && clock.now - E.taps[E.taps.length - 1] > .95, 11); E.knock = false; untip(); if (E.taps.length === 3) break
    if (round === 3) break; shown++; for (let i = 0; i < 3; i++) { play('knock1', { at: [.1, .4, .1], g: 1, rate: 1.05 }); await wait(.40) } caption('(He knocks. One, two, three.)', '', 2.4, 2); if (!E.taps.length && shown > 1) break; await wait(.7)
  }
  await wait(.25); for (let i = 0; i < 2; i++) { play('knock2', { at: [.1, .4, .1], g: 1.1, rate: 1.05 }); await wait(.36) } caption('(Ravi knocks twice.)', '', 2, 2); await wait(.7)
}
async function run() {
  play('whistle', { at: GATE, g: 1.3, ref: 4 }); caption('(A whistle.)', '', 2, 2); await wait(.6); let v = speak('s_who', 'Sergeant', { at: GATE, g: 2.6, ref: 4, wet: .5 }, .1); W.T.spill = 1; if (!rig.grab) turnTo(4, 1.1, -5, 1.6); await v; await wait(.7)
  W.T.tube = 0; W.tubeF = 0; play('torch', { at: [-.3, .6, .5], g: .9 }); H.emberTo = H.ember = 0; H.torch = false; pose(''); E.run = true; ravi('h_run', .1, { at: [1.2, 1.4, -1.4] }); tip('Run', 6); await until(() => E.gone, 5); E.run = false; untip()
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
  E.reach = false; untip(); drop(); buzz(24); play('grip', { at: [4.4, -.4, -1.8], g: .5, rate: .8 }); await wait(.5); play('torch', { at: [4.6, -.6, -1.7], g: .6 }); H.beamTo = 0; rig.oy += .1; await wait(.7); go('across', 1.1); ravi('h_dont', .2, { g: 1.6 }); await wait(1.0); await eyes(1, .9)
  for (let i = 0; i < 6; i++) { play('mud' + i % 3, { via: 'head', g: .7 - i * .07 }); await wait(.27) } leave(); await wait(.5)
  await titleCard('2230', 'I had the whole walk back to work out what to tell Sergeant.', 4)
  await memory('Then I thought of his mum waiting for him on Sunday.', 3.8)
  await memory('I’d get him back myself. As soon as Sergeant left.', 3.6)
}
/** His palm, at the bottom of the drain (printed by hut.py). */
const HAND = [4.39, -.36, -1.67]
export const quit = () => { if (H.on) leave() }
function leave() { show(false); rig.onStep = null; rig.breath = 1; line(null); drop(); H.stick = 0; H.box = false; H.beam = H.beamTo = 0; W.tubeF = 1; pose(''); level('zinc', 0, .4); level('rain', 1, .6); level('rainOut', 1, .4); level('night', 1, .6); level('fan', 1, .6); Object.assign(W.T, { lamp: 1.5, corr: 1, moon: .9, tube: 0, spill: 0, amb: 1 }); Object.assign(W.L, W.T) }

// ---- the morning after -------------------------------------------------------
/** Where he was all night, for the endings in which nobody was sent. Eyes are shut before and after. */
export async function found() {
  if (!H.ok && !await Promise.race([loadHutNow(), wait(8)])) return; for (let k in E) delete E[k]; let phase = G.phase; G.phase = 'hut'; warm(); show(true); Object.assign(H, { extra: false, near: false, box: false, flame: 0, flameTo: 0, stick: 0, ember: 0, emberTo: 0, beam: 0, beamTo: 0, rain: 0, handset: false, torch: false, morning: true, expo: 2.2 }); pose('slump'); W.dawn = 1; Object.assign(W.T, { lamp: 0, corr: 0, moon: 1.5, tube: 0, spill: 0, amb: 2 }); Object.assign(W.L, W.T)
  level('fan', 0, .1); level('rain', .08, .4); level('rainOut', 0, .1); level('zinc', 0, .1); level('night', .5, .5); rig.onStep = () => H.on && play('mud' + (E.step = ((E.step || 0) + 1) % 3), { at: [rig.p.x, .05, rig.p.z], g: .5 }); resetRig('back'); play('koel', { at: [6, 5, -14], g: .5, ref: 5 }); await eyes(0, 2.4); await wait(1.4); await go('found', 3.4); await wait(1.2)
  // the line to the bunk has been open since two in the morning
  E.receiver = true; let t = clock.now; play('crackle', { at: [.45, .2, 1], g: .5 }); wait(5).then(() => { if (E.receiver && !E.lifted) tip('The receiver is still in his hand', 7) }); await until(() => E.lifted, 13); E.receiver = false; untip(); touch(V3(.47, .24, .98), 'grip', 'm', 3.4, V3(0, 1, .3)); play('cloth', { g: .4 }); await wait(1.1); play('crackle', { via: 'phone', g: .4 }); await wait(.8); play('present', { via: 'phone', g: 1.1 }); caption('Present, Sergeant.', 'Phone, in your voice', 2.8); await wait(2.6); line('tone'); await wait(1.3); line(null); await eyes(1, 1.8); leave(); G.phase = phase
}
/** He was outside our own door the whole time. The bunk, first light, and a bolt that is still home. */
export async function doorstep() {
  if (!H.ok) return; let him = obj.ravi_slump, at = him.position.clone(), turn = him.rotation.y, phase = G.phase; him.position.set(-.36, 0, -.44); him.rotation.y = -1.95; him.layers.enable(0); him.visible = true; U.bare.value = 0
  G.phase = 'hut'; G.allowBolt = true; G.morning = 1; resetRig('door'); hush(.35, 1); play('koel', { at: [-3, 5, -14], g: .5, ref: 5 }); await eyes(0, 2.6); await wait(.8); play('knock2', { at: [0, .25, -.1], via: 'out', g: .8, rate: .8 }); caption('(One knock. Low down, and slow.)', '', 3, 2)
  let t = clock.now; wait(4).then(() => { if (G.morning === 1 && W.bolt < .5) tip('Draw the bolt', 8) }); await until(() => G.morning === 2 || W.bolt >= 1 || clock.now - t > 16, 17); untip(); if (W.bolt < 1) { W.bolt = 1; play('bolt_clack', { at: [-.38, 1.15, .02], g: 1 }) } else await wait(.5)
  G.morning = 2; go('open', .9); W.doorTo = 1.45; play('door_open', { at: [.1, 1, 0], g: .9 }); await wait(.8); turnTo(-.12, .42, -.42, .9); await wait(1.9); go('sill', 1.9); await wait(2.2); await lee('y_ravi', .6); for (let i = 0; i < 2; i++) { play('knock2', { at: [-.1, .05, -.4], g: .8, rate: .85 }); buzz(12); await wait(.75) } caption('(His knuckles, on the floor. Twice.)', '', 3.2, 2); await wait(3.6); await eyes(1, 1.8)
  him.layers.disable(0); him.position.copy(at); him.rotation.y = turn; him.visible = false; G.morning = 0; G.phase = phase; W.doorTo = W.door = 0; W.bolt = 0
}
