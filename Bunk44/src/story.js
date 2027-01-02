import { drop, switchHand, gagHand } from './hand'
import { clearDinner, prepareDinner, showMeal, underChair, impact, drawDinner } from './sunday'
// One night in Bunk 44. The whole script is in SCREENPLAY.md.
// What is true and never said: when a recruit says his buddy is here and he isn't, the place he left can be taken. Whoever takes it has
// Ravi's face and voice, and everything said out loud at the hut. He doesn't have anything Ravi knew. The truth sends him out again.
import { U, obj, cam } from './gfx'
import { W, V as V3, book, pages, fig, flip, pic, track, screen , day } from './world'
import * as paper from './paper'
import { rig, ST, reset as resetRig, turnTo, go } from './rig'
import { play, line, level, dread, hush, silence, settled, A } from './audio'
import { clock, wait, until, clearScenes } from './clock'
import { G, chance, newNight, saved, save, startOver, selectChapter, learn, tried, known } from './state'
import { memory, caption, tip, untip, guideTo, titleCard, eyes, clearUi, showMark, hooks, choose, answer, asking, setBuzz } from './ui'
import { on, newRoll, rollPage, drawRoll, resetTouch, SLEEPERS, hangUp, lift, walk, buzz, touch, addTargets, keepTargets, inspect, putBack, quadHit } from './touch'
import { E, evening, quit, from, goal as hutGoal } from './range'
import { speak, you, phone, sergeant, forget, quiet, sleepingBreath, holdBreath, later, RBED, PHONE } from './speech'
import { sgt, bring, dismiss, walkTo } from './sarge'
import { gather, disperse, others } from './crew'
import { glare, resetGlare } from './glare'
import { finish, setNight } from './endings'
import { lay, tube } from './match'
import { him, put, goneHim, headAt, seen, walkHim, loadHim, mood } from './him'
import { cast } from './folk'
import { P, resetProps, drip } from './props'
import { rescue, quitRescue, goal as rescueGoal } from './rescue'
import { boy, resetBoy } from './boy'
import { hitBox } from './world'
const { random, abs, max, min, PI, atan2, hypot, sin, cos } = Math
setBuzz(buzz)
const box = (...b) => r => hitBox(r, b)

// ---- things that keep going ---------------------------------------------
async function rings() {
  for (;;) {
    if (!G.ringing || W.held || !quiet()) { W.ring = 0; await wait(.12); continue }   // it never rings over a voice
    play('ring', { at: PHONE, g: .85, wet: .6 }); if (!(G.rung = (G.rung || 0) + 1, G.rung % 4 - 1)) caption(G.rung === 1 ? '(The phone is ringing.)' : '(It’s still ringing.)', '', 2, 2); W.ring = 1
    const stopped = () => W.held || !G.ringing; await until(stopped, 1.65); W.ring = 0; await until(stopped, 1.2)
  }
}
async function clockwork() { for (;;) { await wait(20); if (G.phase === 'night' || G.phase === 'call') W.minutes++; if (G.breaths.length > 20) G.breaths.splice(0, 10) } }
/** Nobody is speaking, and nothing is about to happen. */
const idle = () => G.phase === 'night' && !G.busy && !G.hold && quiet() && clock.now > G.listen
async function weather() { for (;;) { await wait(22 + random() * 34); if (await until(idle, 30)) lightning(random() < .5 ? .5 : .9) } }
/** What matters gets the room to itself. k: how much of the thunder and of the sleepers is left. */
function room(k, t = .3) { G.thunder?.gain(k * G.thunder.full, t); for (const h of G.breaths) h.gain(.5 * k, t) }
export function lightning(g = 1) { W.flash = g; later(.11, () => { W.flash = g * .8 }); G.thunder = play('thunder' + (random() < .5 ? 0 : 1), { at: [2, 6, 14], g: .35 + g * .4, delay: 1.1 - g * .5, ref: 6 }); G.thunder.full = .35 + g * .4 }

// ---- how dark it is -----------------------------------------------------
/** The lamp is the last light in the room, and he stands outside it. 0: lights out. 1: the phone rings. 2: he is beside you. */
const DARK = [{ lamp: 1.25, corr: .50, moon: .42, amb: .50, tube: 0 }, { lamp: 1.05, corr: .24, moon: .22, amb: .30, tube: 0 }, { lamp: .92, corr: .13, moon: .12, amb: .18, tube: 0 }]
const MOOD = [{ dead: 0, shine: 0 }, { dead: 0, shine: .22 }, { dead: .30, shine: .62 }]
function dim(k, now) { Object.assign(W.T, DARK[k]); if (now) Object.assign(W.L, W.T); Object.assign(mood, MOOD[k]) }
/** Where he has to stand to be this far from your face, on the side he is on. */
const beforeYou = (d, side = 0) => { const a = atan2(him.x - rig.p.x, him.z - rig.p.z) + side; return { x: rig.p.x + sin(a) * d, z: rig.p.z + cos(a) * d } }
const atEar = () => V3(-.17, -.02, .03).applyMatrix4(cam.matrixWorld).toArray()
const wetStep = (x, z, g) => { G.wet = 1 - (G.wet || 0); play('step' + G.wet, { at: [x, .05, z], g }) }

// ---- a new night --------------------------------------------------------
function stage() {   // everything back where it belongs
  cast.cantTo = cast.stoop = 0
  day('fri'); disperse(); switchHand(null); clearDinner(); quitRescue(); quit(); resetBoy(); silence(); clearScenes(); clearUi(); resetTouch(); forget(); resetGlare(); dismiss(); goneHim(); resetProps()
  Object.assign(W, { door: 0, doorTo: 0, bolt: 0, lockRavi: 0, lockRaviTo: 0, lockLee: 0, lockLeeTo: 0, fan: 1, held: false, ring: 0, dawn: 0, torch: false, torchOn: false, torchK: 0, torchSelf: false, torchF: 1, minutes: 1350, rattle: 0, flicker: 0, corrF: 1, tubeF: 1, creep: 0, recv: 0, beam: null, stay: false })
  Object.assign(W.T, { lamp: 1.5, corr: 1, moon: .9, tube: 0, spill: 0, amb: 1 }); Object.assign(mood, MOOD[0]); track([]); obj.receiver.visible = true
  obj.ravicover.visible = obj.kitbag.visible = true; obj.ravioff.visible = obj.ravishape.visible = false; U.sat.value = 1; U.shut.value = 0; U.hut.value = 0; G.breaths = []; dread(0); hush(1, .5); level('fan', 1, .5)
}
const ticked = () => newRoll([1, 1, 1, 1, 1, 1, 1, 1])
export function title() {
  stage(); newNight(); G.breaths = []; G.phase = 'title'; showMark(false); document.querySelector('#chapters').hidden = false; document.querySelector('#outcome').hidden = true
  pages([ticked(), paper.blank()[0]]); resetRig('cover')
  tip(saved.atRoll ? 'Tap to begin · Bunk 44, 2230' : saved.resume?.at === 'phone' ? `Tap to resume · ${saved.resume.late ? '0020' : '2350'}` : saved.resume?.at === 'sunday' ? 'Tap to replay · Sunday dinner' : saved.resume?.at === 'ride' ? 'Tap to replay · The Land Rover' : saved.resume?.at === 'range' ? 'Tap to resume · The range road' : saved.resume?.at === 'dawn' ? 'Tap to resume · 0700' : saved.resume ? 'Tap to resume · Bunk 44, 2230' : 'Tap the book to begin · Pulau Tekong, 1996', 9999); loadHim()
}
setNight(title)
const openTo = () => { let c = book.sheets[0]; c.f = c.to = 1; c.bend(); book.top = 1 }
let begin = async () => {}
export const setAudio = f => { begin = f }
on.title = async () => {
  if (G.phase !== 'title' || G.opening) return; G.opening = true; untip(); begin(); until(() => A.missing, 40).then(no => no && tip('Some sounds could not load. Captions are on.', 6)); play('cover', { at: [1.4, .78, .5], g: .9 }); buzz(14); flip(1); showMark(true); rings(); clockwork(); weather()
  let ready = false; loadHim().then(() => { ready = true }); const r = saved.resume; G.looked = !!r?.looked; G.honest = !!r?.honest; await wait(1); await eyes(1, .8)
  if (!await until(() => ready && settled(), 2)) { tip('One moment', 20); await until(() => ready && settled(), 13); untip() }   // a first line nobody hears is a bad start
  if (r?.at === 'phone') { G.tin = !!r.tin; G.forcedDown = !!r.forcedDown; G.askedBefore = !!r.asked; if (r.truth) return tellAgain(r); return r.late ? secondCall(r.late, true) : beforePhone(true) }
  if (r?.at === 'sunday') return ended('wrong')
  if (r?.at === 'ride') return goBack('jeep')
  if (r?.at === 'dawn') { Object.assign(G, { late: !!r.late, slow: !!r.slow, again: r.again || false, drain: !!r.drain, lost: !!r.lost, first: r.first, knows: !!r.knows, tin: !!r.tin, how: r.how, forcedDown: !!r.forcedDown }); U.shut.value = 1; return lastRoll() }
  if (r?.at === 'range') { Object.assign(G, { forcedDown: !!r.forcedDown, again: r.again || false, late: !!r.late, first: r.first, knows: !!r.knows, tin: !!r.tin, how: r.how }); return goBack() }
  if (r || saved.atRoll) { delete saved.atRoll; await recap() } else { await evening(); saved.resume = { at: 'bunk' }; save() }
  rollCall()
}
/** For whoever starts in the bunk: what they would have seen at the hut. */
async function recap() {
  const ok = known(); if (ok) tip('Tap to move on', 5)
  G.titled = true; await titleCard('2230', 'Bunk 44. Tonight, on the march, Ravi and I sneaked off to smoke at the range hut.', 4.6)
  if (!ok) { await memory('Ravi’s right shoulder was hurt. I’d carried the gun for him.', 3.8); await memory('We pulled matches to see who’d cross the drain first. I got the long one.', 4)
  await memory('Behind me, the planks broke. He shouted my name two times. I was scared. I ran.', 4.4) }
  await memory('Sergeant asked if my buddy was here. I said yes. Then I turned around, and he was.', 4.6, ok)
}
hooks.chapter = chapter => { selectChapter(chapter); title(); if (chapter) on.title() }
hooks.begin = () => on.title()
hooks.again = () => { startOver(); title() }
hooks.task = () => {
  if (G.phase === 'hut') return E.strike ? 'Swipe across the matchbox to light a match.' : E.draw ? 'Pull out one match.' : 'You’re Tan. Listen to your buddy Ravi.'
  if (G.phase === 'roll') return 'Roll call. Answer when Sergeant calls your name.'
  if (G.phase === 'night') return 'Look around for as long as you like. Tap your bed, above Ravi’s, to go to sleep.'
  if (G.pressure) return 'Swipe his hand away, tap it, or shout for Hafiz.'
  if (G.phase === 'call') return G.truth ? 'Tell them the truth.' : G.live ? 'Two Ravis. Ask them something, get Sergeant, or put the phone down.' : G.ringing ? 'The phone is ringing. Only the range hut can call it.' : 'You’re in your bed, above Ravi’s. Listen.'
  if (G.phase === 'rescue') return 'Ravi is at the range hut. Tap ahead to walk, and look with the torch.'
  return 'Listen.'
}
/** Where that is. The pause form can turn him to it. */
hooks.where = () => G.phase === 'hut' ? hutGoal() : G.phase === 'night' ? V3(...ST.upper.at) : G.phase === 'call' && !W.held && !G.live && !G.truth ? V3(...PHONE) : G.phase === 'rescue' ? rescueGoal() : null
hooks.face = () => { const v = hooks.where(); if (v) turnTo(v.x, v.y, v.z, 1, true) }

// ---- 2230: Sergeant looks at every face -------------------------------------
const bedAt = n => SLEEPERS.find(s => s.n === n).at
const AISLE = { tan: [.45, 1.55, 5.0], wee: [.45, 1.55, 5.1], hafiz: [-.35, 1.55, 5.0], lim: [-.35, 1.55, 5.0], kumar: [-.35, 1.55, 3.1], goh: [-.35, 1.55, 3.0] }
const shine = (from, to, k = 1.1, speed = 5) => { sgt.aim.set(...to); W.beam ||= { at: V3(...from), to: V3(...to), k: 0 }; W.beam.at.set(...from); W.beam.to.set(...to); W.beam.k = k; W.beam.speed = speed; W.beam.his = sgt.on; Object.assign(glare, { on: k > 0, x: from[0], y: from[1], z: from[2] }) }
async function steps(n, from, to, o = {}) { for (let i = 0; i < n; i++) { const k = i / max(1, n - 1); play('boot' + i % 3, { at: from.map((v, j) => v + (to[j] - v) * k), g: o.g ?? .75 }); await wait(o.gap ?? .42) } }
/** Six men beside six beds. Each one has a face, and Sergeant looks at it. */
const BESIDES = { tan: [0, .96, 4.50, -1], wee: [1, .92, 5.62, -1], hafiz: [3, -.95, 4.72, 1], lim: [2, -.90, 5.80, 1], kumar: [4, -.96, 3.55, 1], goh: [5, -.92, 2.55, 1] }
const parade = () => gather(Object.values(BESIDES).map(([i, x, z, s]) => ({ i, x, z, yaw: s * PI / 2, face: V3(0, 1.4, z), lit: .9, wet: .75, specs: !i })))   // straight out of the rain, all of them
const manOf = n => others.find(o => o.i === BESIDES[n][0])
/** While the torch is on somebody else, look at the one next to you. When it comes round, he's looking straight ahead again. */
async function beside() {
  him.yaw = atan2(rig.p.x - him.x, rig.p.z - him.z); him.stare = 1; him.eyes = 1; hush(.3, .5); level('fan', .3, .5); play('drip', { at: [him.x, .6, him.z], g: 1.1 }); play('drip', { at: [him.x, .6, him.z], g: 1, delay: .9 }); caption('(Water is dripping, next to you.)', '', 2.2, 2); await wait(.5)
  const h = headAt(); if (!rig.grab) turnTo(h.x, h.y - .03, h.z, .8); await until(() => seen(.8), 1.6); buzz([14, 60, 14]); play('heart', { via: 'head', g: .6 }); dread(.16, .5); await wait(.7); await memory('Ravi wasn’t looking at Sergeant. He was looking at me.', 2.4); dread(0, .8); hush(.7, .6); level('fan', 1, 1); later(.7, () => { him.stare = 0; him.yaw = -2.1 })
}
async function rollCall() {
  G.phase = 'roll'; W.minutes = 1350; W.T.lamp = W.L.lamp = .0; W.T.tube = 0; pages([ticked(), paper.blank()[0]]); openTo(); book.sheets.forEach(s => s.bend()); resetRig('parade'); lay(''); put('stand', { x: .70, z: 2.66, follow: false, gain: .42 }); him.yaw = -2.1; him.glance = 0
  parade(); U.sat.value = .94; hush(.7, .5); bring(-.25, 4.35, { aim: V3(2.3, .8, 5.5), book: true, wet: true, lit: .66 }); shine([.45, 1.55, 5.0], [2.3, .8, 5.5], 1.1); him.eyes = 1
  if (!saved.nights && !G.titled) await titleCard('2230', 'Bunk 44. Lights out.', 2.6)
  turnTo(.05, 1.34, 4.2, 1.6); await eyes(0, 1.4); const again = saved.seen.roll; if (!again) await memory('In the bunk, Sergeant always checked every face himself.', 2.4)
  const order = again ? ['hafiz', 'goh'] : ['tan', 'hafiz', 'goh']   // the others have answered before you look up
  for (const [i, n] of order.entries()) {
    const man = BESIDES[n], at = [man[1], 1.52, man[2]]; const by = [man[1] > 0 ? .22 : -.22, man[2] - .62]; if (!rig.grab) turnTo(by[0] + (at[0] - by[0]) * .32, 1.32, by[1] + (at[2] - by[1]) * .32, i ? .55 : .8); shine([by[0] * 1.6, 1.42, by[1] + .1], [at[0], at[1] - .03, at[2]], .9, 7); walkTo(by); await wait(i ? .28 : .6); sergeant('s_' + n, AISLE[n], .05); await wait(.62)
    const h = await speak('r_' + n, '', { at, g: 1.7, wet: .7 }, .05); if (manOf(n)) manOf(n).voice = h; await wait(h.len + (i < 2 ? .4 : .12)); if (i % 2) play('boot' + i % 3, { at: [0, .1, AISLE[n][2] - .5], g: .7 })
    if (i === order.length - 2) await beside()
  }
  // you
  const S = [.06, 1.58, 2.16]; walkTo([-.05, 2.6], [S[0], S[2]]); steps(3, [.1, .1, 3], [.1, .1, 2.2]); shine(S, [rig.p.x + .22, 1.12, rig.p.z], 1.0, 6); sgt.face = V3(rig.p.x, 1.52, rig.p.z); if (!rig.grab) turnTo(...S, 1.4); await wait(.9); await sergeant('s_lee', S, .1)
  await wait(.25); await you('present', .3)
  // and the one in the bed below yours
  const h = headAt(); sgt.face = V3(h.x, 1.5, h.z); shine([.22, 1.36, 2.02], h.toArray(), .85, 4); if (!rig.grab) turnTo(h.x, h.y, h.z, 1.3); await sergeant('s_ravi', [.10, 1.58, 2.1], .1); level('fan', .4, .8); hush(.4, .8); him.stare = 1; him.glance = 0
  him.yaw = atan2(.10 - him.x, 2.1 - him.z); await wait(2.6); him.yaw = atan2(rig.p.x - him.x, rig.p.z - him.z); await wait(.9)   // at Sergeant for a long time, and then at you
  him.voice = await speak('r_ravi', 'Ravi', { at: h.toArray(), g: 1.7, wet: .5, face: 1 }, .1); await wait(him.voice.len + 1.5); him.voice = null
  await sergeant('s_correct', [.10, 1.58, 2.1], .4); hush(.8, 1); shine([.75, 1.5, 1.0], [1.4, .78, .48], 1.0, 6); play('cover', { at: [1.4, .78, .5], g: .9 }); sgt.face = V3(rig.p.x, 1.5, rig.p.z); if (!rig.grab) turnTo(sgt.x, 1.5, sgt.z, 1); await wait(.4); await sergeant('s_watch', [.4, 1.6, .8], .2); sgt.face = null; walkTo([-.42, 1.75], [-.40, .75], [.05, .05], [.35, -1.7])
  shine([.1, 1.5, .55], [0, 1.0, -.6], 1, 6); play('latch', { at: [-.4, 1, 0], g: .9 }); W.doorTo = 1.15; W.T.spill = .55; play('door_open', { at: [0, 1, 0], g: .7, rate: 1.1 }); await steps(4, [.2, .1, .5], [.3, .1, -1.6]); W.beam.k = 0; glare.on = false; dismiss(); disperse(); put('sit', { follow: false }); W.doorTo = 0; await wait(.7); play('doorold', { at: [0, 1, 0], g: .6 }); W.T.spill = 0; await wait(.6); W.beam = null
  // only the two of you now
  him.stare = 0; him.follow = false; him.glance = .25; W.T.lamp = 1.2; play('tap', { at: [1.2, 1, .3], g: .5 }); await go('him', 1.6)
  await you('y_heard', .6); await say('i_relax', .9); await you('y_scold', .8); him.follow = true; await say('i_thanks', .9); await memory('That wasn’t like Ravi. He scolds me for everything.', 2.6)
  await eyes(1, .7); put('lie', { eyes: 0, turned: .4 }); W.T.lamp = 1.5; resetRig('desk'); lay('desk'); await memory('Two minutes later, everybody else was asleep, still in uniform. You’d have to shout to wake them.', 4.8)
  lookAround()
}
/** Him, out loud, from wherever he is. */
async function say(n, gap = .4, who = 'Ravi', o = {}) { if (G.phase === 'night') { room(.3, .2); G.listen = max(G.listen, clock.now + 5) } const h = await speak(n, who, { at: headAt().toArray(), g: 1.75, wet: .35, ref: 1.3, face: 1, ...o }, gap); him.voice = h; await wait(h.len + gap); if (him.voice === h) him.voice = null; if (G.phase === 'night' && !G.hold) room(1, 1) }
const saySafe = (n, ...a) => him.state === 'gone' ? null : say(n, ...a)

// ---- looking around -----------------------------------------------------
async function lookAround() {
  G.phase = 'night'; saved.seen.roll = true; save(); G.found = new Set(); G.busy = false; W.torch = W.torchOn = true; dim(0); hush(1, 1.4); level('fan', 1, 1)
  SLEEPERS.forEach((s, i) => { if (i !== 1 && i !== 4) sleepingBreath(s.at, i % 3, () => G.phase === 'night' && !G.hold) }); rig.onStep = footstep; pretend(); await eyes(0, 1.2); drift(); suggest()
  tip('Drag to look. Tap things to check them.', 6)
}
const finding = id => { if (!G.found.has(id)) { G.found.add(id); G.foundAt = clock.now } }
/** Every time he has been out of sight for a moment, he is a little different. */
async function drift() {
  const t0 = clock.now
  while (G.phase === 'night') {
    await wait(.15); if (G.busy || G.hold) continue; const n = G.found.size, k = n ? 1 : .6   // whoever only sits there gets company sooner
    if (him.state === 'lie') {
      if (G.stage === 0 && !him.eyes && him.turned === 1 && him.unseen > 2 && clock.now > G.listen) { him.turned = .4; him.mark = null }   // fast asleep again
      if (G.stage === 0 && him.unseen > 1 && (n >= 2 || clock.now - t0 > 9 * k)) { G.stage = 1; him.eyes = 1 }
      else if (G.stage === 1 && him.unseen > 1.6 && (n >= 3 || clock.now - t0 > 17 * k)) { G.stage = 2; him.turned = 1; him.turn = 1; him.stare = 1; play('sag', { at: RBED, g: .5 }) }
      else if (G.stage === 2 && him.unseen > 1.6 && (n >= 4 || clock.now - t0 > 24 * k)) { G.stage = 3; sitUp() }
    } else if (him.state === 'sit' && seen(.7) && !G.told && clock.now - (G.sat || 0) > 6 && n >= 3) { G.told = true; await wait(.8); if (G.phase === 'night' && !G.busy) saySafe('i_keep', .3) }
    else if (him.state === 'sit' && !G.roamed && him.unseen > 2 && clock.now - (G.sat || 0) > 6 * k && (n >= 5 || clock.now - t0 > 31 * k)) {   // you hear him before you find him
      G.roamed = clock.now; G.spotted = false; play('sag', { at: RBED, g: .7 }); put('stand', { x: -.30, z: 3.75, stare: 1, gain: .26, shine: .9 }); him.stare = 1; hush(.35, .6); wetStep(.5, 2.9, .5); later(.8, () => { if (him.state === 'stand') wetStep(-.3, 3.7, .6) }); play('drip', { at: [-.3, .1, 3.7], g: .7, delay: 1.5 }); caption('(Wet steps, between the beds.)', '', 2.6, 2)
      later(3.6, async () => {   // whoever hasn't looked round is turned to him. One blink, and he's back on his bed
        const on = () => G.phase === 'night' && !G.busy && !rig.grab && him.state === 'stand'; if (!on() || G.spotted) return
        turnTo(-.30, 1.42, 3.75, 1.3); await wait(4); if (!on()) return; await eyes(1, .07); if (him.state === 'stand') { sitUp(); hush(1, 1.5) } await wait(.14); await eyes(0, .28); await wait(.9); if (G.phase === 'night' && !G.busy && !rig.grab && him.state === 'sit') turnTo(...headAt().toArray(), 1.2)
      })
    } else if (him.state === 'stand' && G.roamed && !G.spotted && clock.now - G.roamed < 16) {
      if (seen(.6)) { G.spotted = true; buzz([14, 60, 14]); play('heart', { via: 'head', g: .5 }); hush(.1, .2) } else if (!G.bare && seenAt(1.9, 2.3, .4)) { G.bare = true; caption('(His bed is empty.)', '', 2.4, 0) }
    } else if (him.state === 'stand' && him.unseen > 1.4) { sitUp(); hush(1, 1.5) }   // back on the bed, as if he had never got up
  }
}
function sitUp(o = {}) { put('sit', { stare: 1, ...o }); him.stare = 1; G.sat = clock.now; play('blanket', { at: [1.6, .7, 2.1], g: .55, rate: .8 }) }
// ---- he can hear you ----------------------------------------------------
/** He breathes like somebody asleep, until there is something to listen to. */
async function pretend() {
  const cut = () => G.phase !== 'night' || him.state !== 'lie' || G.hold || clock.now < G.listen
  while (G.phase === 'night') { if (cut()) { await wait(.1); continue } const h = play('sleep1', { at: RBED, g: .62, ref: .9, roll: 1.2, rate: .92 }); him.air = him.time; if (await until(cut, (h.len || 5.3) + .02)) { h.stop(.12); him.air = null } } him.air = null
}
/** Slippers on cement. He only minds them close to his bed. */
function footstep() {
  if (G.phase !== 'night') return; play('mine', { at: [rig.p.x, .05, rig.p.z] })
  if (him.state === 'lie' && hypot(rig.p.x - RBED[0], rig.p.z - RBED[2]) < 1.75) G.listen = max(G.listen, clock.now + 1.1)
}
/** A lid, a locker, a handle: he stops breathing to listen, opens his eyes, and looks at where it came from.
 *  Turning your head and standing still are never heard. Returns how long the room should stay silent. */
function noise(at) {
  if (G.phase !== 'night' || him.state === 'gone') return .8
  G.loud++; const hold = chance('hold' + G.loud, [2.6, 3.2, 4]), first = !G.heard && him.state === 'lie'; if (him.state === 'stand') return .8
  later(.18, () => { G.listen = max(G.listen, clock.now + hold) }); him.mark = V3(...at); him.ease = 0; look(hold)
  if (first) { G.heard = true; later(.7, () => { if (quiet()) caption('(Ravi’s breathing stops.)', '', 2.4, 2) }); later(hold + .5, () => { if (idle() && him.state === 'lie') caption('(It starts again.)', '', 2, 2) }) }
  return first ? 2.6 : .9
}
/** Catch him at it, and he shuts his eyes. Later in the night he stops bothering. */
async function look(hold) {
  const me = G.look = {}, was = him.state; if (was === 'lie') { him.eyes = 1; him.turned = 1 }
  // A glance in passing is not enough, and across the room you only see that his face has turned. Close by, you see him shut his eyes.
  const other = () => G.look !== me || him.state !== was, long = chance('eyes' + G.loud, [.6, .85, 1.2]), end = clock.now + hold + 20, close = () => was !== 'lie' || cam.position.distanceTo(headAt()) < 2.1; let on = 0, t = clock.now
  while (on < long && clock.now < end) { await wait(.05); if (other()) return; on = seen(.5) && close() ? on + clock.now - t : 0; t = clock.now }
  if (was === 'lie') { if (G.stage === 0) him.eyes = 0 } else { him.ease = 1.5; him.mark = null; await wait(3); if (G.look === me) him.ease = 0 }
}
on.noise = noise
async function suggest() {
  await until(() => G.phase !== 'night' || G.found.size >= 3 || clock.now - (G.foundAt || G.t0 || clock.now) > 20, 20); if (G.phase !== 'night') return
  for (let i = 0; G.phase === 'night' && i < 2; i++) { await until(() => !G.busy && quiet() && him.state !== 'stand' || G.phase !== 'night', 60); if (G.phase !== 'night') return; guideTo('Done looking? Climb up to your bed', V3(...ST.upper.at), { words: .8, secs: 11, act: toBed }); if (i && !rig.grab) turnTo(ST.upper.at[0], ST.upper.at[1] - .25, ST.upper.at[2], .7)
    const n = G.found.size; await wait(i ? 11 : 13); if (G.found.size > n && G.more !== 4) { G.more = (G.more || 0) + 1; i-- } }
  await until(() => !G.busy || G.phase !== 'night', 60); if (G.phase === 'night') { G.busy = true; await memory('I’d been awake since five. I told myself I’d just close my eyes for a while.', 2.4); beforePhone(false) }
}
const free = () => G.phase === 'night' && !G.busy
/** One thing at a time. The night waits for it to be over. */
const act = f => async p => { if (!free()) return; G.busy = true; untip(); try { await f(p) } finally { G.busy = false } }
const TOP = [1.95, 1.52, 2.50, 1.95, .86, 1.12]
const toBed = act(async () => { untip(); beforePhone(false) })
addTargets([
  { id: 'myBunk', when: free, hit: box(...TOP), tap: act(async () => {
    untip(); if (!G.sure) { G.sure = true; await memory(G.found.has('lockRavi') ? 'My bed. I could sleep now. Or look around first.' : 'My bed. I could sleep now. Or look in Ravi’s locker first, next to the door.', 3.6); return }
    beforePhone(false) }) },
  { id: 'him', when: () => free() && him.state !== 'gone', hit: r => { const h = headAt(); return him.state === 'stand' ? hitBox(r, [him.x, 1, him.z, .6, 1.7, .5]) : him.state === 'sit' ? hitBox(r, [him.x, .8, him.z, .8, 1.1, .7]) : hitBox(r, [2.0, .72, 2.5, 1.9, .5, 1.0]) }, tap: act(talk) },
  { id: 'tin', when: () => free() && abs(W.lockRavi) > 1, at: ['lockRavi', 'tin'], hit: r => hitBox(r, [-.93, 1.63, .42, .26, .26, .24]) == null ? null : .05, tap: act(tin) },
  { id: 'slip', when: () => free() && abs(W.lockRavi) > 1, at: ['lockRavi', 'tin'], hit: quadHit('p_note', .026), tap: act(async () => { inspect('p_note'); finding('slip'); learn('slip'); await wait(1.1); await memory('His slip to go home for the weekend.', 2.6); await memory('If the medic saw his shoulder, he wouldn’t be allowed to go.', 3.2); putBack(); await wait(.6) }) },
  { id: 'third', when: free, hit: box(-2.98, 1.05, 1.36, .10, 2.1, .95), tap: act(third) },
  { id: 'second', when: free, hit: box(2.98, 1.05, 1.46, .10, 2.1, .95), tap: act(async () => { if (rig.at !== 'desk') await go('desk'); turnTo(2.9, 1.2, 1.4, 1.2); finding('second'); await memory('This was the way out. It was pouring outside.', 2.6) }) },
  { id: 'first', when: free, hit: box(0, 1.05, 0, .95, 2.1, .08), tap: act(async () => { await go('door'); finding('first'); play('rattle', { at: [-.35, 1, .04], g: .6 }); await wait(noise([-.35, 1, .04])); await memory('This was the way in. Sergeant had locked it for the night.', 3) }) },
  { id: 'switch', when: free, hit: box(-.66, 1.32, .02, .13, .17, .06), tap: act(async () => { await go('door'); touch(V3(-.65, 1.32, .035), 'point', 'i', .6); play('tap', { at: [-.66, 1.32, .03], g: .8, rate: .8 }); await memory('Lights out. Sergeant switches them off from outside.', 2.8) }) },
  { id: 'boots', when: () => free() && P.boots.visible, hit: box(1.26, .10, 1.80, .5, .3, .5), tap: act(async () => { await go('boots', 1.1); finding('boots'); play('drip', { at: [1.3, .1, 1.8], g: .8 }); touch(V3(1.18, .115, 1.80), 'point', 'i', 1); await memory('Ravi’s boots. They were soaking wet.', 2.6); await saySafe('i_fell', .4) }) },
  { id: 'phoneLook', when: free, hit: box(1.72, .92, .24, .36, .40, .30), tap: act(async () => { await go('cradle', 1); finding('phone'); touch(V3(1.70, .90, .30), 'palm', 'p', .8); await memory('The duty phone. One wire, straight from the range hut. Nobody else can call it, and it can’t call out.', 5.4) }) },
  { id: 'matchLook', when: () => free() && ['desk', 'cradle', 'cover'].includes(rig.at), hit: box(1.585, .785, .545, .13, .06, .12), tap: act(async () => { finding('match'); touch(V3(1.585, .7735, .545), 'pinch', 'i', 1.1, V3(.3, 1, .2)); await memory('My match from the hut. The long one.', 2.2); await memory('I never saw the short one. Ravi kept it.', 2.2) }) },
  { id: 'bookLook', when: () => free() && rig.at !== 'cover', hit: box(1.40, .78, .475, .27, .06, .37), tap: act(async () => { await go('cover', 1); finding('book'); await memory('The roll call book. Eight names, and all eight are ticked.', 3) }) },
  { id: 'sleepers', when: free, hit: r => { for (const s of SLEEPERS) { const h = hitBox(r, s.box); if (h != null) { G.who = s; return h } } return null }, tap: act(async () => { const s = G.who; if (rig.at !== 'aisle' && s.at[2] > 4) await go('aisle'); turnTo(...s.at, 1.2); await memory({ tan: 'Tan', wee: 'Wee', hafiz: 'Hafiz', lim: 'Lim', kumar: 'Kumar', goh: 'Goh' }[s.n] + '. Fast asleep.', 2) }) }
])
async function tin() {
  await go('tin', 1); if (!G.tin) { touch(V3(-.95, 1.73, .42), 'grip', 'm', .8); play('lid_off', { at: [-.95, 1.7, .4] }); P.lidTo = 1; await wait(noise([-.95, 1.7, .4])) }
  if (G.tin) { await memory('There was still one left.', 1.8); return }
  G.tin = true; tried('tin'); finding('tin'); G.hold = true; await memory('Pineapple tarts from Ravi’s mum. There was only one left.', 3); await memory('Ravi and I always fight over the last one.', 2.8)
  // behind you
  G.busy = true; room(.15, .6); if (him.state === 'stand' || seen(1)) await until(() => !seen(1), 3); await wait(chance('tin', [.1, .7, 1.5])); sitUp(); play('drip', { at: [1.5, .2, 1.9], g: .9, delay: .5 }); caption('(Behind you, wet cloth moves.)', '', 2.8, 2); hush(.45, .6); later(1.4, () => { if (!seen(.8)) tip('Turn around', 6) })
  if (!await until(() => seen(.72), 6)) { turnTo(...headAt().toArray(), 1.5); await until(() => seen(.72), 3) } untip(); buzz([12, 50, 12]); await wait(1.5)
  await saySafe('i_looking', .5); G.sat = clock.now; hush(1, 1); G.hold = false; room(1, 1)
}
async function third() {
  await go('third', 1.5); finding('third'); play('handle', { at: [-2.9, .95, 1.5], g: .8 }); buzz([10, 40, 10]); await wait(noise([-2.9, .95, 1.5])); await memory('The third door. It was locked.', 2); await memory('A long time ago, somebody scratched a name into the paint.', 3); learn('name'); tried('third'); G.hold = true; room(.1, .6)
  // he heard the handle. He gets up, and comes to see who it is
  await until(() => !seen(1.05), 2); hush(.2, .6); await wait(chance('third', [.3, .9, 1.7])); const wet = (x, z, g) => { G.wet = 1 - (G.wet || 0); play('step' + G.wet, { at: [x, .05, z], g }) }, gap = chance('steps', [.55, .7, .9])
  if (!seen(1.05)) { if (him.state !== 'stand') { play('sag', { at: RBED, g: .7 }); await wait(.8) } wet(.7, 1.9, .6); await wait(gap); wet(.1, 1.75, .7); await wait(gap) }
  if (!seen(1.05)) { put('stand', { x: -.45, z: 1.62, stare: 1 }); him.stare = 1; wet(-.4, 1.6, .8) } await wait(.7)
  P.shade.on = true; lightning(.9); later(.24, () => { W.flash = max(W.flash, .85) }); later(2.4, () => { P.shade.on = false })
  play('inhale', { at: [-.6, 1.5, 1.55], ref: .8 }); await wait(1.95);   // one breath, close behind you
  await saySafe('i_touch', .2); later(.5, () => { if (!seen(.75) && G.hold) guideTo('He’s right behind you', null, { words: 0, secs: 6 }) }); later(1.9, () => { if (G.hold && !rig.grab && !seen(.9)) turnTo(him.x, 1.45, him.z, 1.5) })
  if (await until(() => seen(.7), 7)) { untip(); buzz([14, 60, 14]); await wait(1.8) } else await goesBack(wet, gap)
  hush(1, 1); G.hold = false; room(1, 1)
}
/** You never turned round. That works too: he listens a little longer, and goes back to bed. */
async function goesBack(wet, gap) {
  untip(); if (him.state !== 'stand') return; caption('(Wet steps, going back to his bed.)', '', 3.4, 2)
  for (const [x, z, g] of [[.15, 1.75, .7], [.75, 1.9, .55]]) { if (seen(.9)) { buzz([14, 60, 14]); return } put('stand', { x, z, stare: 1 }); him.stare = 1; wet(x, z, g); await wait(gap) }
  if (!seen(.9)) { sitUp(); play('sag', { at: RBED, g: .8 }) } await wait(1)
}
/** What you can say to him. None of it proves anything. */
async function talk() {
  if (him.state === 'lie') { him.turned = 1; await go('asleep', 1.2) } else if (him.state === 'sit') await go('him', 1.1); else turnTo(...headAt().toArray())
  finding('him'); for (;;) {
    const list = []; if (!G.askedShoulder) list.push({ t: '“Your shoulder still pain?”', id: 'shoulder' }); if (G.tin && !G.askedTart) list.push({ t: '“Last pineapple tart. You want?”', id: 'tart' }); if (!G.shone) list.push({ t: 'Shine the torch in his eyes', id: 'torch', act: true }); list.push({ t: 'Leave him', id: 'leave', act: true })
    if (list.length === 1) { await memory('He kept looking at me.', 2.6); return }
    const pick = await choose(list); if (pick === 'leave' || !pick) return
    glance(.7); if (!await until(() => seen(.55), 1.4)) { rig.ox = rig.oy = 0; glance(.5); await until(() => seen(.55), 1) }   // wherever you were looking, this is about him
    if (pick === 'shoulder') { G.askedShoulder = true; await you('y_shoulder', .5); him.eyes = 1; await say('i_pain', .5); him.rub = 1; play('cloth', { at: headAt().toArray(), g: .6 }); await memory('He rubbed it. The left one.', 2.8); learn('shoulder'); him.rub = 0 }
    if (pick === 'tart') { G.askedTart = true; await you('y_tart', .6); him.eyes = 1; await say('i_tart', .6); await memory('Ravi had never said no to a pineapple tart before.', 2.6); learn('tart') }
    if (pick === 'torch') {
      G.shone = true; const h = headAt(); play('torch', { g: .7 }); W.beam = { at: V3(rig.p.x - .1, rig.p.y - .12, rig.p.z), to: h.clone(), k: 1.25, speed: 40 }; buzz(10); await wait(.35); him.eyes = 1; him.stare = 1; him.shine = .5; hush(.3, .4); await wait(4.2); him.eyes = .28; await say('i_eyes', .4); await memory('Everybody else was dry by now. His face was still wet.', 2.8); learn('face'); play('torch', { g: .6 }); W.beam.k = 0; await wait(.5); W.beam = null; him.stare = 0; him.eyes = 1
    }
  }
}

/** Your eyes are shut. What you left open, he puts back. If you made no noise at all, he comes to see. Once, and before anything rings. */
async function inTheDark() {
  const at = [-.95, 1.6, .45], open = ['lockRavi', 'lockLee'].filter(k => abs(W[k + 'To']) > 1), wet = (x, z, g) => { G.wet = 1 - (G.wet || 0); play('step' + G.wet, { at: [x, .05, z], g }) }, gap = chance('dark', [.5, .65, .85]); G.hold = true; rig.onStep = null
  if (G.tin && P.lidTo) { hush(.3, .5); await wait(.6 + gap); P.lidTo = 0; play('lid_on', { at, g: 1.2 }); caption('(The lid goes back on the tin.)', '', 3, 2); await wait(1.3) }
  if (open.length) { hush(.3, .5); await wait(.4 + gap); for (const k of open) W[k + 'To'] = 0; play('locker_shut', { at, g: .6 }); if (!G.tin) caption('(A locker door closes.)', '', 3, 2); await wait(1.2) }
  if (open.length || G.tin) { wet(-.2, 1.3, .6); await wait(gap); wet(.6, 1.7, .55); await wait(gap + .2); play('sag', { at: RBED, g: .7 }); await wait(1.1) }
  else if (!G.loud) { await wait(.5 + gap); play('step0', { at: [1.15, .05, 1.5], g: .35 }); caption('(One wet step, next to your bed.)', '', 2.6, 2); await wait(2.8) }
  await overYou(gap); G.hold = false; hush(1, .6)
}
/** Before you see him you hear him. Looking and not looking are both safe, and neither is comfortable. It is the last thing before the phone. */
async function overYou(gap) {
  hush(.14, .8); level('fan', .12, .6); await wait(.7); wetStep(1.5, 1.5, .5); await wait(gap + .25); wetStep(2.0, 1.72, .6); await wait(.5)
  const breath = g => play('inhale', { at: [2.3, 1.72, 1.98], g, ref: .5 }); breath(1); caption('(Somebody is breathing, next to your face.)', '', 3, 2); await wait(2)
  dim(2, true); resetRig('pillow'); put('stand', { x: 2.19, z: 1.90, stare: 1, dead: .42, shine: .8, gain: .8 }); him.stare = 1
  const on = G.over = {}, alive = () => G.over === on; (async () => { for (let i = 0; alive(); i++) { await wait(3.4); if (!alive()) return; breath(.9); if (i === 3 && saved.sway) answer('keep') } })()
  const pick = await choose([{ t: 'Open your eyes', id: 'open', act: true }, { t: 'Keep them shut', id: 'keep', act: true }]); G.over = null; G.slept = pick !== 'open'
  if (pick === 'open') {
    await eyes(.5, .5); await wait(.15); await eyes(0, .3); buzz([20, 40, 70]); dread(.3, .2); play('heart', { via: 'head', g: .6 }); play('drip', { at: [2.25, 1.6, 2], g: .9, delay: .9 }); await wait(2.7)
    await eyes(1, .1); dread(0, .6); await wait(.5); wetStep(1.9, 1.7, .6); play('sag', { at: RBED, g: 1, delay: .6 }); put('lie', { eyes: 0 }); await wait(1.5); await eyes(0, .3); await wait(1.1); await memory('When I looked again, he was back in bed. I told myself he only wanted to see if I was asleep.', 4); await eyes(1, .8)
  } else {
    await wait(.6); play('drip', { via: 'head', g: 1 }); buzz(14); caption('(A drop of cold water lands on your cheek.)', '', 3, 2); await wait(2.4); breath(1); await wait(1.5)
    wetStep(1.9, 1.7, .6); await wait(gap); wetStep(1.5, 1.8, .5); await wait(1.1); await memory('He thought I was asleep.', 2.2); wetStep(1.5, 1.4, .5); await wait(.7); wetStep(1.4, 1.1, .45); caption('(Wet steps. They don’t go back to his bed.)', '', 3, 2); await wait(2.2)
  }
  level('fan', 1, 1)
}

// ---- 2350 -------------------------------------------------------------------
async function beforePhone(resumed) {
  if (G.phase === 'call') return; G.phase = 'call'; G.busy = true; untip(); W.torch = W.torchOn = false
  if (resumed) { pages([ticked(), paper.blank()[0]]); openTo(); book.sheets.forEach(s => s.bend()); lay('desk'); saved.seen.call ? await titleCard('2350', 'Bunk 44', 1.4) : await titleCard('2350', 'Bunk 44. I’d told Sergeant my buddy was here. He was asleep in the bed below mine.', 4.4) }
  else { await go('him', 1); await eyes(1, .9); await inTheDark(); saved.resume = { at: 'phone', tin: !!G.tin }; save(); await titleCard('2350', 'Bunk 44', 2) }
  const waiting = !resumed && G.slept   // he had no idea you were awake. He is already where it is going to ring
  W.minutes = 1430; dim(1); resetRig('top'); waiting ? atThePhone() : put('lie', { eyes: 1 }); holdBreath(); hush(.8, 1); G.ringing = true; await eyes(0, 1.1); await wait(1.6)
  if (!saved.seen.call) { caption('The label says RANGE HUT. Nobody should be there now.', '', 3.4, 0); await wait(3.2) } await until(() => !W.ring, 2)
  if (waiting) { caption('(He’s already standing at the phone.)', '', 2.6, 2); await wait(1.6); him.follow = true; him.stare = 1; buzz([12, 50, 20]); play('heart', { via: 'head', g: .5 }); await wait(1.5) }
  await say('i_take', .3, waiting ? 'Ravi, at the phone' : 'Ravi, below you')
  const [r, up] = await whoAnswers(waiting)
  if (r === 'let') { tried('let'); return heTakes(1, up) } untip(); await climbDown(up); await liftIt(); call()
}
/** He said he would take it, and he means it. While you think about it he gets up and goes. With gentle movement on he stops there, and waits for you. */
const atThePhone = () => put('stand', { x: 1.34, z: 1.04, yaw: PI * .93, follow: false })
async function whoAnswers(there) {
  const me = G.rise = { up: there ? 2 : 0 }, on = () => G.rise === me, k = saved.assist ? 1.5 : 1; const pick = choose([{ t: 'Climb down and answer it', id: 'down', act: true }, { t: 'Let him take it', id: 'let', act: true }], saved.sway ? (there ? 9 : 12.1) * k + 2.3 : 0)
  ;(async () => {
    if (there) { if (saved.sway) { await wait(9 * k + 2.2); if (on()) answer('let') } return }
    await wait(4.5 * k); if (!on()) return; me.up = 1; await rises(.44); if (!on()) return; me.up = 2; caption('(He’s standing at the phone.)', '', 2.6, 2)
    if (!saved.sway) return; await wait(4.2 * k); if (!on()) return; him.follow = true; him.stare = 1; buzz([12, 50, 20]); play('heart', { via: 'head', g: .5 }); await wait(3.4 * k); if (on()) answer('let')
  })()
  const r = await pick; G.rise = null; return [r, me.up]
}
async function rises(speed) {
  play('sag', { at: RBED, g: 1 }); put('stand', { x: .74, z: 2.10, yaw: PI, follow: false }); him.onStep = () => { play('step' + (him.foot = 1 - (him.foot || 0)), { at: [him.x, .05, him.z], g: .8 }); play('drip', { at: [him.x, .05, him.z], g: .6, delay: .12 }) }; if (!rig.grab) turnTo(1.4, 1.1, .8)
  await walkHim(1.34, 1.04, speed); him.follow = false; him.yaw = PI * .93
}
/** If he was already up, he makes room, and then he is behind you. */
async function climbDown(up) {
  if (!up) return go('desk', 2.2); G.upright = true; him.to = him.arrived = null; await eyes(1, .4); play('blanket', { at: [1.9, 1.5, 2.3], g: .6 }); await wait(.5); put('stand', { x: .84, z: 1.50, stare: 1 }); him.stare = 1; resetRig('desk'); wetStep(.9, 1.5, .6); await eyes(0, .4)
}
async function liftIt() { if (!W.held) lift(); await wait(.7); G.ringing = false }
/** He gets up, and answers for the whole bunk. */
async function heTakes(n, up = 0) {
  if (!up) { await wait(.3); await rises(.5) } else if (up === 1) { him.follow = false; await walkHim(1.34, 1.04, .5) } him.follow = false; him.stare = 0; him.yaw = PI * .93; await wait(.4); G.ringing = false; play('pick', { at: PHONE, g: .9 }); him.ear = 1; await wait(.7)
  // from up here it is only a small voice, a long way off
  const caller = play(n > 1 ? 'p_let1' : 'p_lee', { at: PHONE, g: .55, lp: 1500 })
  caption(n > 1 ? '(The voice is much weaker now.)' : '(A small voice in the receiver. Too far to hear the words.)', '', caller.len, 2)
  await wait(caller.len + .35)
  await say('i_every', .5); him.ear = 0; await wait(.35); play('clack', { at: PHONE, g: .8 }); await wait(.9); await you('y_whowas', .5); him.follow = true; him.stare = 1; await wait(1.4)
  if (n === 2) await memory('He’d answered that phone twice now. He never asked who was calling.', 3.5)
  await say(n > 1 ? 'i_wrong2' : 'i_wrong', .8); if (n > 1) return ended('present')
  await memory('A wrong number, at midnight. I closed my eyes again.', 2.8); await wait(.4); await eyes(1, 1); secondCall('let')
}
/** 0020. He calls again, and what you did with the first call is still true. Saved, so that closing the game does not take it back. */
async function secondCall(first, resumed) {
  G.late = true; G.first = first; G.busy = true; saved.resume = { at: 'phone', tin: !!G.tin, late: first, forcedDown: !!G.forcedDown, asked: !!(G.askedBefore || G.asked?.size) }; save()
  if (resumed) { G.phase = 'call'; untip(); pages([ticked(), paper.blank()[0]]); openTo(); book.sheets.forEach(s => s.bend()); lay('desk'); await titleCard('0020', first === 'let' ? 'The man in Ravi’s bed said it was a wrong number.' : 'Ravi had called from the range hut. The line went dead.', 3.6) } else await titleCard('0020', 'Half an hour later', 2)
  W.minutes = 1460; dim(1); if (first === 'down') return down2(); resetRig('top'); put('lie', { eyes: 0 }); G.ringing = true; await eyes(0, 1); await wait(1.8); await until(() => !W.ring, 2); await say('i_take', .3, 'Ravi, below you')
  const [r, up] = await whoAnswers(); if (r === 'let') return heTakes(2, up)
  await climbDown(up); await liftIt(); weak()
}

// ---- the call ---------------------------------------------------------------
const BESIDE = [.74, .77]
/** Look at the phone, and he moves. Look at him, and he is standing still, closer than before. */
async function creep() {
  const path = NEARER; him.path = path
  while (G.live && !G.beside) { await until(() => !G.live || G.beside || him.unseen > 2.2 && !G.hold && !G.scare && quiet(), 60); if (!G.live || G.beside) return; if (him.unseen <= 2.2) continue; nearer(); him.unseen = 0; await wait(3) }
}
const NEARER = [['stand', .70, 2.34], ['stand', .72, 1.74], ['stand', .78, 1.24]]
function nearer() { const step = NEARER[G.near]; if (!step || G.beside) return; const [s, x, z] = step; put(s, { x, z, stare: 1 }); him.stare = 1; play('step0', { at: [x, .05, z], g: .35 }); play('drip', { at: [x, .05, z], g: .5, delay: .3 }); G.near++ }
/** What you asked goes down the line first. You listen with your eyes on the receiver, and he uses that. */
const there = async (n, gap) => { back(); await far(n, gap); if (!seen(1)) { nearer(); him.unseen = 0 } glance(1.4); await wait(.35) }
/** Down the line. False if the receiver is no longer in your hand. */
const far = (n, gap = .4, o) => phone(n, gap, { who: 'On the phone', ...o })
const close = (n, gap = .4) => (G.live && restless(), say)(n, gap, G.beside ? 'Next to you' : seen(.7) ? 'In front of you' : 'Behind you')
let cant = 1
/** He can't keep still while the other one is talking. */
const restless = () => { cant = -cant; cast.cantTo = cant * (.10 + .035 * min(3, G.asked?.size || 0)); cast.stoop = .04 * min(3, G.asked?.size || 0) }
const glance = (k = 1.1) => { if (!rig.grab) turnTo(...headAt().toArray(), k) }, back = () => { if (!rig.grab) turnTo(1.7, .95, .25, 1) }
async function call() {
  line('open'); await you('y_bunk', .3); hush(.55, 1); await far('p_lee', .3); await far('p_leg', .35)
  if (!G.upright) { play('sag', { at: RBED, g: 1.2 }); put('sit', { stare: 0 }) } await wait(.5); G.live = true; await close('i_who', .5); later(.2, () => { if (!seen(.8)) tip('Drag to look behind you', 5) })
  await you('y_hes', .7); glance(); if (!await until(() => seen(.7), 1.6)) { rig.ox = 0; glance(1.6); await until(() => seen(.7), 1) } await memory('Ravi wasn’t looking at me. He was looking at the phone.', 3.2); await close('i_dont', .4); untip()
  await you('y_why', .25); await close('i_forgot', .35)
  back(); await far('p_who', .45); await far('p_voice', .35)
  await far('p_notme', .3); G.near = G.upright ? 2 : 0; if (!seen(1)) nearer(); glance(1.3)   // he was sitting on his bed
  // He lets the caller finish before he answers. He has heard the plea for a medic.
  him.stare = 1; level('fan', .16, .25); hush(.16, .3)
  await wait(1.05); await close('i_good', .3)
  level('fan', 1, 1); hush(.55, .9)
  saved.seen.call = true; save(); creep(); decide()
}
const QUESTIONS = {
  sun: { t: '“What are we doing on Sunday?”', ask: 'q_sun', run: async () => { await there('p_sun', .3); await close('i_sun', .4) } },
  gun: { t: '“Who carried your SAW today?”', ask: 'q_gun', run: async () => { await there('p_gun', .35); await close('i_gun', .4) } },
  track: { t: '“Did you see me look back just now?”', ask: 'q_track', when: () => G.looked, run: async () => { await there('p_track', .4); await close('i_track', .5); G.slip = true; await memory('Nobody had waved at me.', 2.2) } },
  plank: { t: '“What happened at the drain?”', ask: 'q_plank', run: async () => { await there('p_plank', .4); await close('i_plank', .5); if (G.sawDrain) { G.slip = true; await memory('I’d looked back at that drain. I never saw anybody climb out.', 3.2); learn('plank') } } },
  sho: { t: '“Which shoulder did you hurt?”', ask: 'q_sho', run: async () => { await there('p_sho', .4); G.slip = true; him.rub = 1; await close('i_sho', .6); await you('y_sho', .4); await close('i_sho2', .5); him.rub = 0 } },
  tart: { t: '“Who gets the last pineapple tart?”', ask: 'q_tart', when: () => G.tin, run: async () => { await there('p_tart', .4); G.slip = true; await close('i_tart2', .5); await you('y_tart2', .4); await close('i_tart3', .5) } }
}
/** Two of them, and nobody waits for you. */
async function decide() {
  G.asked ||= new Set(); let menu = 'top'; const since = () => clock.now - G.idle; G.idle = clock.now
  nag()
  while (G.live) {
    const left = Object.entries(QUESTIONS).filter(([k, q]) => !G.asked.has(k) && (!q.when || q.when())), more = left.length && G.asked.size < 3 && !G.faint; if (G.faint) menu = 'top'
    const list = menu === 'ask' ? [...left.map(([id, q]) => ({ t: q.t, id })).slice(0, 4), ...(G.found?.has('match') || G.asked.size >= 2 ? [{ t: '“Where’s the match you kept?”', id: 'match' }] : []), { t: 'Not now', id: 'back', act: true }] : [...(G.slip && !G.named ? [{ t: '“You’re not Ravi.”', id: 'named' }] : []), ...(more ? [{ t: 'Ask them something', id: 'ask', act: true }] : []), { t: 'Wake the bunk and get help', id: 'sergeant', act: true }, { t: 'Put the phone down', id: 'down', act: true }, { t: 'Pull out the phone wire', id: 'wire', act: true }]
    if (G.want) { G.want = false; if (!G.faint) return theMatch() } if (G.scare) { await until(() => !G.scare); continue } const id = await choose(list); if (!G.live) return; if (id === 'wait' || !id) { await until(() => !G.scare); continue }
    if (id === 'pressure') { menu = 'top'; await bothVoices(); continue }
    if (id === 'ask' || id === 'back') { menu = id === 'ask' ? 'ask' : 'top'; G.idle = max(G.idle, clock.now - 3); continue }   // time to read them
    if (id === 'sergeant') return shout()
    if (id === 'down') return putItDown()
    if (id === 'wire') return pullWire()
    if (id === 'match') return theMatch()
    if (id === 'named') { await named(); continue }
    menu = 'top'; G.talking = true; const q = QUESTIONS[id]; G.asked.add(id); tried('ask'); if (id === 'sho') learn('shoulder'); if (id === 'tart') learn('tart'); await you(q.ask, .35); await q.run(); if (G.asked.size >= 3) await far('p_nomore', .5); G.talking = false; G.idle = clock.now
    if (G.asked.size >= 2 && !G.both) await bothVoices()
  }
}
/** You say it to his face. He has one answer, and it's the one you gave him yourself. */
async function named() {
  G.named = G.talking = true; tried('ask'); await you('y_named', .5); him.stare = 1; him.smile = 0; if (!seen(.7)) glance(1.2); hush(0, .3); level('fan', 0, .3); await wait(1.9); if (!G.live) return
  await close('i_counted', .9); if (!G.live) return; hush(.5, .8); level('fan', 1, 1); G.talking = false
  if (!G.both) return bothVoices()
  G.scare = true; if (!G.beside) { G.beside = true; dim(2); put('stand', { x: BESIDE[0], z: BESIDE[1], gain: .72, stare: 1 }) } him.stare = 1; await wait(.5); await guardLine(); G.scare = false; G.idle = clock.now
}
/** You took too long. There is a bang, and then only the rain. You can still shout, and he is still alive, but it costs him. */
async function passesOut() {
  G.faint = G.scare = true; G.again ||= 'wait'; rig.glance = null; hush(.1, .4); level('fan', .1, .4); play('clack', { via: 'phone', g: 1.3, rate: .7 }); play('drag', { via: 'phone', g: .7, rate: .8 }); buzz([20, 40, 60]); caption('(The receiver hits a wall.)', '', 2.2, 0); await wait(2.4); if (!G.live) return
  await you('y_ravi', .5); if (!G.live) return; caption('(Only rain.)', '', 2, 2); glance(1.2); await wait(1.2); if (!G.live) return; him.smile = .55; dread(.3, .4); await wait(1.5); him.smile = 0; dread(.05, 1.5); hush(.5, 1); level('fan', 1, 1.5); G.scare = false; G.idle = clock.now; answer('')
}
async function nag() {
  let still = 0; while (G.live) {
    await wait(.5); if (!G.live) return; if (G.talking || G.scare || !asking()) { G.idle = clock.now; continue } const t = clock.now - G.idle
    if (t > 9 && !G.both && still < 1) { still = 1; far('p_still', .3) } if (t > 15 && !G.both) { answer('pressure'); still = 1 }
    if (G.both && !G.faint && t > (still === 2 ? 9 : 7)) { if (still !== 2) { still = 2; G.talking = true; await far('p_say', .3); G.talking = false; G.idle = clock.now } else if (saved.sway) await passesOut() }
  }
}
/** The same words, one after the other. Then his bed is empty. */
async function bothVoices() {
  G.both = G.scare = true; if (!W.held) { G.scare = false; return } back(); hush(.15, .5); await wait(.5)
  phone('p_listen', .2, { who: 'On the phone' }); await wait(.34); play('i_listen', { at: headAt().toArray(), g: 1.6, wet: .4 }); await wait(1.7)
  // he is not on his bed, and he is not where you last saw him
  if (him.state !== 'gone' && seen(1)) await until(() => !seen(1), 2.2); him.y = -9; put('stand', { x: BESIDE[0], z: BESIDE[1], gain: .72, stare: 1 }); him.y = -9; dim(2); if (!rig.grab) turnTo(1.5, .9, 2.3, 1.3); await wait(1.1); if (!seenAt(1.9, 2.3, .7)) caption('(His bed is empty.)', '', 2, 0); await wait(.9)
  await far('p_down', .35); rig.glance = null; G.beside = true
  play('i_down', { at: atEar(), g: 1.3, wet: 0, ref: .5, lp: 3600 }); caption('Hang up.', 'In your other ear', 2.4, 0); buzz([10, 30, 60]); await wait(.9)
  him.y = 0; put('stand', { x: BESIDE[0], z: BESIDE[1], gain: .72, stare: 1 }); him.stare = 1; if (!await until(() => seen(.6), 1.6)) turnTo(...headAt().toArray(), 1.6); await until(() => seen(.6), 2.6); dread(.35, .3); rig.shake = .22; buzz([30, 40, 80]); wet(); await wait(1.7); await guardLine(); G.scare = false; G.idle = clock.now
}
/** Water runs off his chin, onto the roll call book. */
async function wet() { rollPage.drops = []; while (G.beside && (G.live || G.truth) && !him.boy) { const c = headAt(); c.y -= .10; c.x += .30; c.z -= .16; await wait(1.3 + random() * 1.6); if (!G.beside || him.boy) return; drip(c, .782, () => { play('drip', { at: [1.35, .78, .5], g: quiet() ? .9 : .3 }); rollPage.drops.push([650 + (random() - .5) * 74, 628 + (random() - .5) * 60, 12 + random() * 20]); if (rollPage.drops.length > 14) rollPage.drops.shift(); drawRoll() }) } }

/** The one thing nobody said out loud. */
async function theMatch() {
  G.talking = true; touch(V3(1.585, .7735, .545), 'pinch', 'i', 1.2, V3(.3, 1, .2)); play('tap', { at: [1.58, .78, .54], g: .4, rate: 1.7 }); lay(''); buzz(10); await wait(.5)
  await you('q_match', .4); await close('i_match', .6); await far('p_match', .9); await far('p_long', .6); await you('y_cannot', .5); await far('p_both', .8); await memory('He was right. I never heard the match break.', 2.4); learn('match'); tried('match')
  dim(2); if (!G.beside) { G.beside = true; put('stand', { x: BESIDE[0], z: BESIDE[1], gain: .72, stare: 1 }) } glance(1.3); await until(() => seen(.7), 2); G.stop = true; hush(.2, .5); await you('y_both', .4)
  him.stare = 1; hush(0, .25); level('fan', 0, .3); await wait(2.2); await close('i_how', 1.6); await you('y_how', .4); await wait(2.8); await close('i_please', .55); hush(.5, 1.2); level('fan', 1, 1.5); G.caught = true; G.talking = false
  back(); for (;;) { const id = await choose([{ t: 'Wake the bunk and get help', id: 'sergeant', act: true }]); if (id === 'sergeant') return shout() }
}
async function putItDown() {
  G.live = false; tried('down'); untip(); hangUp(); hush(.8, 1); await wait(1); glance(); await until(() => seen(.8), 2); await close('i_sleep', .6); await memory(G.late ? 'He sounded so sure. I wanted to believe him.' : 'This Ravi was right in front of me. I wanted to believe him.', 3.4)
  if (G.late) return ended('nobody'); await eyes(1, .9); secondCall('down')
}
async function down2() {
  if (G.forcedDown) return watched()
  G.beside = false; put('sit', { eyes: 1 }); resetRig('desk'); G.rung = 0; G.ringing = true; await eyes(0, .9); await wait(1.4); guideTo('Tap the phone to answer', V3(...PHONE), { words: 1.8, secs: 24 }); G.canLift = true; await until(() => W.held || G.gaveUp, 26); G.canLift = false; untip()
  if (!W.held) { G.missedSecond = true; G.ringing = false; return ended('nobody') } G.ringing = false; await wait(.6); weak()
}
/** Half an hour on your back with him beside the bed. The ringing is the first thing that makes him look away. */
async function watched() {
  G.beside = false; G.ringing = false; dim(2, true); resetRig('pillow'); put('stand', { x: 2.19, z: 1.90, stare: 1, dead: .42, shine: .8, gain: .8 }); him.stare = 1; hush(.3, .4); await eyes(0, .9); play('drip', { at: [2.25, 1.6, 2], g: .8 }); await wait(1)
  await memory('He hadn’t moved. Each time I opened my eyes, he was looking at me.', 3.6); G.ringing = true; await wait(1); him.follow = false; him.stare = 0; him.yaw = atan2(PHONE[0] - him.x, PHONE[2] - him.z); await wait(1.2); await until(() => !W.ring, 2)
  const limit = saved.sway ? (saved.assist ? 18 : 11) : Infinity, mine = G.rise = {}; until(() => G.rise !== mine, limit).then(ok => { if (!ok && G.rise === mine) answer('still') })
  const pick = await choose([{ t: 'Get to the phone before him', id: 'down', act: true }, { t: 'Keep still', id: 'still', act: true }], limit < 99 ? limit : 0); G.rise = null
  if (pick !== 'down') { him.follow = true; him.stare = 1; await until(() => !W.ring, 3); G.ringing = false; await wait(1.6); await say('i_sleep', .8, 'Next to you'); G.missedSecond = true; return ended('nobody') }
  await eyes(1, .22); play('blanket', { at: [1.9, 1.5, 2.3], g: .9 }); await memory('I jumped down the other side of the bed, and got to the phone before him.', 2.4); put('stand', { x: .80, z: 1.40, stare: 1 }); him.stare = 1; G.upright = true; resetRig('desk'); await eyes(0, .25); await liftIt(); weak()
}
// The handset is already at Tan's ear. Rahim can only reach the switch from Tan's left.
// Keep the choice in the same coroutine as the questions so timers cannot steal input.
async function guardLine() {
  await go('cradle', .8)
  const tipAt = V3(1.34, 1.02, .24)
  const pressure = G.pressure = { tipAt, start: clock.now, limit: saved.assist ? 14 : 9 }
  const active = () => G.pressure === pressure
  switchHand(tipAt)
  play('cloth', { at: [1.25, 1, .38], g: .85 })
  level('fan', .14, .35)
  const choice = choose([{ t: 'Shout for Hafiz', id: 'sergeant', act: true }])
  later(.5, () => { if (active()) guideTo('Swipe or tap his hand away', () => tipAt, { first: 0, words: .1 }) })
  later(1.45, () => { if (active()) far('p_still', .15) })
  for (const [t, g] of [[.4,.22], [3.8,.33], [5.1,.42], [6.2,.5], [7.1,.56], [7.9,.62]]) {
    later(t, () => { if (active()) play('heart', { via: 'head', g }) })
  }
  later(4, () => { if (active()) { play('drip', { at: PHONE, g: .8 }); buzz(18) } })
  until(() => !active() || (saved.sway && clock.now - pressure.start >= pressure.limit)).then(() => {
    if (active()) answer('cut')
  })
  const result = await choice
  G.pressure = null; untip(); W.hangAsk = 0
  if (result === 'cut') {
    G.live = false; cutOff(tipAt); await wait(1.5)
    // It is one wire. It is only dead for as long as he leans on it, and seven people are asleep behind you.
    const sure = until(() => G.pressed !== tipAt, 14); sure.then(ok => { if (!ok) answer('back') })
    const then = await choose([{ t: 'Shout for Hafiz', id: 'sergeant', act: true }, { t: 'Put the receiver back', id: 'back', act: true }]); G.pressed = null
    if (then === 'back') {
      G.forcedDown = true; G.beside = G.scare = false; tried('down'); hangUp(); switchHand(null); dread(.04, .6); await go('desk', .62); hush(.7, .6); glance()
      await say('i_sleep', .6, 'Next to you')
      await memory('He followed me back to my bed. Each time I tried to shout, he covered my mouth again.', 4.8)
      await eyes(1, .8); return secondCall('down')
    }
    G.both = true; G.scare = false; return tellThem(tipAt)
  }
  await letGo(tipAt)
  level('fan', 1, .8); dread(.04, .6)
  await go('desk', .62)
  if (result === 'sergeant') { G.scare = false; return shout() }   // the hand that was on its way to the switch has somewhere better to be
  play('crackle', { via: 'phone', g: .5 })
  await memory('He looked at the others, asleep. Then he looked at me.', 3.2); closer()
}
/** His finger goes down, and there is nobody at the other end any more. */
function cutOff(tipAt) { G.pressed = tipAt; tipAt.y = .858; switchHand(tipAt); play('tap', { at: PHONE, g: 1 }); line(null); hush(.2, .2); level('fan', 0, .2); buzz([30, 45, 80]); caption('(The line goes dead.)', '', 1.8, 0) }
async function letGo(tipAt) {
  const x = tipAt.x, y = tipAt.y, start = clock.now; G.pressed = null
  play('cloth', { at: PHONE, g: 1.2, rate: 1.4 }); buzz(30)
  if (saved.sway) rig.jolt = .24
  await until(() => { const k = min(1, (clock.now - start) / .22); tipAt.x = x - .55 * k * k; tipAt.y = y + .14 * k; switchHand(tipAt); return k >= 1 }); switchHand(null)
}
/** Knock his hand away and he still has the dark, and how close he can stand. You can answer all through it. */
async function closer() {
  const ready = () => asking() && !G.talking && !G.scare && quiet()
  for (let i = 0; i < 3 && G.live; i++) {
    await wait(i ? 9 : 6); await until(() => !G.live || ready(), 60); if (!G.live) return
    const lamp = v => { W.T.lamp = v; if (saved.sway) W.L.lamp = v }; if (saved.sway) for (const v of [.3, .9, .12, .7, 0]) { lamp(v); play('tap', { at: [1.5, 1.1, .2], g: .12, rate: 2.2 }); await wait(.07) } else { lamp(0); await wait(.8) }
    hush(.08, .1); level('fan', 0, .15); await wait(.8); if (!G.live) { lamp(DARK[2].lamp); return }
    put('stand', { ...beforeYou([.62, .50, .42][i], [0, .30, -.12][i]), gain: .72, stare: 1, dead: .36 + .14 * i, shine: .8 + .1 * i }); him.stare = 1; wetStep(him.x, him.z, .7); await wait(.55); play('inhale', { at: atEar(), g: 1, ref: .5 }); if (i === 1) { play('i_down', { at: atEar(), g: 1.1, wet: 0, ref: .5, lp: 3000 }); caption('Hang up.', 'In the dark', 2, 0) } await wait(1)
    if (!G.live) { lamp(DARK[2].lamp); return } if (!rig.grab) turnTo(...headAt().toArray(), saved.sway ? .25 : .9); lamp(.55); dread(.34, .15); buzz([30, 40, 80]); play('heart', { via: 'head', g: .6 }); if (saved.sway) rig.shake = .25; await wait(2); if (!G.live) return; W.T.lamp = DARK[2].lamp - .12 * i; dread(.08, 1.4); hush(.4, 1.4); level('fan', .5, 1.4)
  }
}
/** For whoever shouts at once. He will stop anybody from hearing Ravi, and this is where you see it. Nothing is lost by being slow: Sergeant is on his way. */
async function holdsItDown() {
  G.both = true; level('fan', .14, .3); play('cloth', { at: [1.25, 1, .38], g: .85 }); await go('cradle', .7)
  const tipAt = V3(1.34, 1.02, .24), p = G.pressure = { tipAt, start: clock.now, limit: 1.9 }, on = () => G.pressure === p; switchHand(tipAt)
  const pick = choose([{ t: 'Knock his hand away', id: 'push', act: true }])
  later(1.9, () => { if (!on()) return; p.start = -99; cutOff(tipAt); p.down = true }); later(2.6, () => { if (on()) guideTo('Swipe or tap his hand away', () => tipAt, { first: 0, words: .1 }) })
  later(6.4, () => { if (on()) for (let i = 0; i < 5; i++) play('boot' + i % 3, { at: [.1, .1, -3 + i * .4], g: .9, delay: i * .24 }) }); later(7.4, () => { if (on()) caption('(Sergeant’s boots, outside. The hand lets go.)', '', 2.6, 0) }); later(8.4, () => { if (on()) answer('free') })
  await pick; const down = p.down; G.pressure = null; untip(); await letGo(tipAt); line('open'); play('crackle', { via: 'phone', g: .6 }); hush(.6, .6); level('fan', 1, .8); await go('desk', .6); if (down && !G.faint) await far('p_say', .5)
}
function pressCloser() {
  const p = G.pressure
  if (!p || p.down) return
  const t = clock.now - p.start, k = min(1, t / p.limit)
  p.tipAt.set(1.697 - .35 * Math.exp(-t * 2.1), .991 - .117 * k - .026 * Math.exp(-((t-2.3)**2)/.15) + .002 * sin(4*t), .217 + .035 * (1-k))
  switchHand(p.tipAt)
}
async function pullWire() {
  G.live = false; tried('wire'); back(); await go('cradle', .8); touch(V3(1.86, .74, .05), 'grip', 'm', 1); await wait(.55); P.cut = true; P.wire.visible = false; P.torn.visible = true; play('rattle', { at: [1.86, .6, .05], g: 1 }); play('crackle', { via: 'phone', g: .9 }); buzz([30, 30, 60]); rig.jolt = .7; await wait(.8); line(null); hangUp(); hush(.7, 1); await wait(1.1); await go('desk', .8); glance(); await until(() => seen(.8), 2.4); await close('i_sleep', .7)
  await memory(G.both ? 'If that was Rahim on the phone, I couldn’t send Hafiz out there.' : 'Ravi was standing right next to me. I wasn’t going to send Hafiz out there for a ghost.', 3.8); if (!rig.grab) turnTo(1.84, .74, .06, 1.2); await memory('All night I could see the loose wire, hanging off the desk.', 2.8); ended('wrong')
}
/** The second time he calls, he can hardly speak. */
async function weak() {
  line('open'); hush(.5, 1); await you('y_bunk', .4); await far(G.first === 'let' ? 'p_let1' : 'p_weak', 1); await far(G.first === 'let' ? 'p_let2' : G.caught || G.forcedDown || G.gagged ? 'p_weak3' : 'p_weak2', .6); G.live = true; if (!G.upright && him.state !== 'sit') put('sit', {}); G.late = true; creep(); let idle = 0
  for (const [t, text] of [[11, '(He’s breathing slower now.)'], [21, '(You can hardly hear him.)']]) later(t, () => { if (G.live && quiet()) caption(text, '', 2.8, 2) })
  if (saved.sway) until(() => !G.live, saved.assist ? 46 : 32).then(ok => { if (!ok && G.live) answer('gone') })
  for (;;) { const id = await choose([{ t: 'Wake the bunk and get help', id: 'sergeant', act: true }, { t: 'Put the phone down', id: 'down', act: true }]); if (id === 'sergeant') return tellThem(); if (id === 'down') return putItDown(); if (id === 'gone') return faded(); if (++idle > 6) return putItDown() }
}
/** You held on, and you never called anybody. */
async function faded() {
  G.live = false; G.waited = true; untip(); hush(.1, .5); level('fan', .1, .5); caption('(The breathing on the line has stopped.)', '', 3, 0); await wait(3.2); glance(); await until(() => seen(.8), 2); await close('i_sleep', .9); ended('nobody')
}

// ---- the truth ----------------------------------------------------------------
/** While he is still in his bed you can shout and nobody is near enough to stop you. Once he is standing beside you, he will. */
async function shout() { if (G.late || G.gagged) return tellThem(); G.gagged = true; return await smother() ? tellThem() : faint() }
/** His hand comes down over your mouth, and it stays there until you have pulled it off. */
async function smother() {
  G.live = false; G.scare = true; untip(); const h = play('y_wake', { via: 'head', g: 1, wet: .35 }); caption('Every...', 'You', 1, 1); await wait(.42); h.stop(.02)
  const s = G.gag = { k: 0, slip: 0, hits: 0, need: 3, start: clock.now, limit: saved.assist ? 14 : 9 }, on = () => G.gag === s, used = () => saved.sway ? min(1, (clock.now - s.start) / s.limit) : .25
  play('grip', { via: 'head', g: 1.4 }); play('cloth', { via: 'head', g: 1 }); buzz([60, 30, 120]); rig.jolt = saved.sway ? .8 : .2; hush(0, .04); level('fan', 0, .04); dread(.5, .05); W.T.lamp = G.beside ? .5 : .03; s.t = clock.now
  if (!G.beside) { G.beside = true; later(.55, () => { if (on()) W.T.lamp = .5 }) }   // a moment ago he was sitting on his bed
  rig.lock = true; him.stare = 1; put('stand', { ...beforeYou(.46), gain: .85, stare: 1, dead: .5, shine: .9 }); rig.ox *= .2; rig.oy *= .2; if (!rig.grab) { const f = headAt(); turnTo(f.x, f.y - (innerWidth > innerHeight ? -.03 : .10), f.z, .28) } caption('(A wet hand closes over your mouth.)', '', 2.6, 0)
  later(.7, () => { if (on()) guideTo(saved.assist ? 'Tap again and again to pull it off' : 'Swipe hard, again and again, to pull it off', null, { first: 9, words: .1 }) })
  later(1.5, () => { if (on() && !G.faint) far('p_still', .2) }); later(4.4, () => { if (on()) { play('i_down', { at: atEar(), g: 1.3, wet: 0, ref: .5, lp: 3600 }); caption('Hang up.', 'In your ear', 2.2, 0) } })
  for (let t = .5, i = 0; t < s.limit; t += max(.42, .95 - i++ * .05)) later(t, () => { if (on()) play('heart', { via: 'head', g: .35 + .55 * used() }) })
  await until(() => { U.shut.value = .58 * used() ** 2; return s.hits >= s.need || saved.sway && clock.now - s.start > s.limit })
  const free = s.hits >= s.need; G.gag = null; untip(); dread(.04, .5)
  if (free) { play('cloth', { via: 'head', g: 1.3, rate: 1.5 }); play('gasp', { via: 'head', g: 1.1 }); buzz(40); for (let t = 0; t < .24; t += .03) { gagHand(1 - t / .24, 1 + t * 5, clock.now); U.shut.value *= .6; await wait(.03) } gagHand(0); U.shut.value = 0; W.T.lamp = DARK[2].lamp; put('stand', { x: BESIDE[0], z: BESIDE[1], gain: .72, stare: 1 }); him.stare = 1; rig.ox = rig.oy = 0; turnTo(BESIDE[0], 1.46, BESIDE[1], .35); hush(.6, .6); level('fan', 1, .8); G.scare = false; later(1.5, () => { rig.lock = false }); await wait(.25); return true }
  rig.lock = false; await eyes(1, .5); gagHand(0); return false
}
/** He held on for longer than you could. */
async function faint() {
  play('tap', { at: PHONE, g: 1 }); line(null); buzz([30, 45, 80]); await wait(.9); G.forcedDown = true; G.beside = G.scare = false; tried('down'); hangUp(); switchHand(null); W.T.lamp = DARK[2].lamp
  await memory('I couldn’t breathe. I don’t remember getting back to my bed.', 3.8); return secondCall('down')
}
/** The game was closed after you had shouted. You shout again, and nothing before it is lost. */
async function tellAgain(r) {
  Object.assign(G, { caught: !!r.caught, looked: !!r.looked, faint: !!r.faint, again: r.again || false, late: !!r.late, first: r.late || undefined, both: true, gagged: true, beside: true, upright: true, busy: true, phase: 'call' }); untip()
  pages([ticked(), paper.blank()[0]]); openTo(); book.sheets.forEach(s => s.bend()); lay('desk'); await titleCard(r.late ? '0020' : '2350', 'Ravi was still on the phone. I’d just got free.', 3)
  W.minutes = r.late ? 1460 : 1430; dim(2); resetRig('desk'); put('stand', { x: BESIDE[0], z: BESIDE[1], gain: .72, stare: 1 }); him.stare = 1; lift(); line('open'); await eyes(0, .8); await wait(.6); return tellThem()
}
async function tellThem(pressed) {
  saved.resume = { at: 'phone', truth: true, tin: !!G.tin, late: G.late ? G.first || 'down' : false, asked: !!(G.askedBefore || G.asked?.size), caught: !!G.caught, looked: !!G.looked, faint: !!G.faint, forcedDown: !!G.forcedDown, again: G.again || false }; save()
  G.live = false; if (pressed) { await letGo(pressed); line('open'); play('crackle', { via: 'phone', g: .6 }); await go('desk', .5) } dim(2); G.truth = true; G.how = G.caught ? 'match' : G.asked?.size ? 'asked' : 'none'; tried(G.late ? 'late' : 'first'); untip(); hush(.6, .6); dread(0, .6); await you('y_wake', .3); if (G.late) await memory('This time he let me shout. That was how I knew it was too late.', 3.6)
  if (!G.beside) { G.beside = true; if (seen(1)) await until(() => !seen(1), 1.5); put('stand', { x: BESIDE[0], z: BESIDE[1], gain: .72, stare: 1 }) } him.stare = 1; if (!G.both || G.late) wet()
  for (const n of ['tan', 'hafiz', 'lim']) play('blanket', { at: bedAt(n), g: .8, delay: random() * .6 }); for (let i = 0; i < 6; i++) play('mine', { at: [0, .05, 3.6 - i * .6], g: 1.6, delay: .5 + i * .2 })
  // three of them, half awake, coming down between the beds
  const look = V3(rig.p.x, 1.3, rig.p.z); gather([{ i: 0, x: .85, z: 4.9, to: [.30, 3.25], face: look, specs: 1 }, { i: 3, x: -.90, z: 5.1, to: [-.62, 2.95], face: look, pace: 1.3 }, { i: 4, x: -.85, z: 5.9, to: [-.15, 4.05], face: look, pace: .9, hug: 1 }]); W.T.spill = .22; if (!rig.grab) turnTo(.12, 1.38, 3.2, 1.1); await wait(.9)
  await speak('t_who', 'Ong', { at: [.3, 1.5, 3.3], g: 2, wet: .5 }, .3).then(h => { if (others[0]) others[0].voice = h; return wait(h.len + .9) }); if (!rig.grab) turnTo(1.4, 1.05, .4, 1)
  for (let i = 0; i < 4; i++) play('tap', { at: [.55, 1.3, .15], g: .8, rate: 1.5, delay: .2 + i * .28 }); caption('(Somebody tries the big lights. They won’t come on.)', '', 2.6, 2); await wait(1.9)
  if (!G.late) {
    if (pressed && !G.faint) await far('p_still', .4); else if (!G.both && W.held) await holdsItDown()
    back(); if (G.faint) { await wait(.5); await far('p_weak', .7) } await far('p_tell', .5); const owned = await choose([{ t: '“Because of me.”', id: 'said' }, { t: 'Only tell him they’re coming', id: 'dodge', act: true }])
    if (owned === 'dodge') { await you('y_coming', .6); await far('p_lee3', .6); await far('p_story', .6); await memory('I couldn’t answer him.', 2); await far('p_never', .9) } else { await you('y_said', 2.2); hush(.35, .6); await far('p_rahim', 2.6) }
  } else { await you('y_ravi', .8); caption('(Only rain.)', '', 2.4, 2); await wait(2.2); await memory('I’d told Sergeant he was here. Nobody had gone to look for him.', 3.4) }
  // the door, and his torch
  const D = [.05, 1.55, .35]; play('latch', { at: [-.4, 1, 0], g: 1.1 }); W.doorTo = 1.15; W.T.spill = .6; play('door_open', { at: [0, 1, 0], g: 1, rate: 1.25 }); for (let i = 0; i < 5; i++) play('boot' + i % 3, { at: [.1, .1, -1.6 + i * .4], g: .9, delay: i * .2 }); bring(.30, -1.5, { aim: V3(rig.p.x, 1.1, rig.p.z), wet: true, pace: 2.1, lit: 1.7 }); walkTo([.12, -.35], [-.02, .62]); shine(D, [rig.p.x, 1.05, rig.p.z], 1.0, 9); sgt.face = V3(rig.p.x, 1.25, rig.p.z); if (!rig.grab) turnTo(...D, 1.5); await wait(1)
  const S = [.95, 1.62, 1.66]; await sergeant('s_who', [.02, 1.6, .5], .1)
  for (let i = 0; i < 4; i++) play('boot' + i % 3, { at: [.1 + i * .25, .1, .6 + i * .3], g: 1, delay: i * .3 }); sgt.pace = 1.5; sgt.low = true; walkTo([.10, 1.35], [.52, 2.02]); if (!rig.grab) wait(.7).then(() => turnTo(...S, 1)); await wait(1.3)
  glance(1.3); await say('i_nobody', .5, 'Next to you'); const h = headAt(); shine(S, h.toArray(), 1.0, 5); sgt.face = null; await wait(1.9); shine(S, [rig.p.x, rig.p.y - .32, rig.p.z], .85, 4); sgt.face = V3(rig.p.x, rig.p.y, rig.p.z); if (!rig.grab) turnTo(...S, 1); await wait(1.4); shine(S, h.toArray(), 1.0, 4); sgt.face = null; glance(1); await wait(1.5); him.stare = 1
  // he has seen enough to send the medic, whoever this is
  sgt.face = V3(0, 1.5, -.6); await sergeant('s_medic', S, .15); play('jeep', { via: 'out', g: .48 }); for (let i = 0; i < 6; i++) play('boot' + i % 3, { at: [.2 - i * .3, .1, -.8 - i * .4], g: .8 - i * .1, delay: i * .22 }); await wait(.5)
  if (!rig.grab) turnTo(sgt.x, 1.52, sgt.z, 1); await wait(.6); sgt.face = V3(rig.p.x, rig.p.y, rig.p.z); shine(S, [rig.p.x, rig.p.y - .34, rig.p.z], .7, 4); await hears(S); await sergeant(G.honest ? 's_first2' : 's_first', S, .4); if (G.looked && !G.honest) await memory('I did see somebody at the track. But I never saw his face.', 2.2); const truth = { t: '“I never saw his face, Sergeant.”', id: 'first' }; if (await choose([truth, { t: '“Yes, Sergeant. I saw him.”', id: 'again' }]) === 'again') { if (await twice(S) === 'over') return ended('present'); await you('y_nothere', .6); await you('y_said2', .4) } else { await you('y_said2', .7); await you('y_nothere', .4) }
  // Ravi's face goes
  glance(1.5); await until(() => seen(.8), 1.5); W.beam.k = 0; glare.on = false; for (const v of [.1, 1, 0]) { U.lamp.value.multiplyScalar(v); W.T.lamp = v; W.L.lamp = v; await wait(.07) } W.T.lamp = W.L.lamp = 0; W.T.spill = .12; hush(0, .1); level('fan', 0, .1); untip(); rig.glance = null; await wait(.9)
  // in the dark he comes right up to you, and what the torch finds is what has been out there for nine years
  wetStep(him.x, him.z, .8); await wait(.55); play('inhale', { at: atEar(), g: 1.2, ref: .5 }); play('drip', { via: 'head', g: .8, delay: .5 }); const near = beforeYou(.44); put('stand', { ...near, boy: true, stare: 1, dead: 1, shine: .8, bright: .22 }); him.boy = true; him.stare = 1; if (!rig.grab) turnTo(near.x, 1.50, near.z, .5); await wait(1.9)
  const away = [[-.02, 3.95], [-.50, 3.80], [-.16, 4.55]]; for (const [i, o] of others.entries()) Object.assign(o, { to: away[i] || [o.x, o.z + 1.3], back: 1, pace: 1.7, hands: 1, wide: 1, face: V3(rig.p.x - .5, 1.4, rig.p.z) }); play('gasp', { at: [.3, 1.5, 3.6], g: 1.6, rate: 1.15 }); shine([rig.p.x - .75, 1.05, rig.p.z + .25], V3(him.x, 1.50, him.z).toArray(), .34, 40); W.beam.now = .34; W.beam.cur = W.beam.to.clone(); buzz([40, 60, 140]); rig.shake = saved.sway ? .55 : .15; dread(.55, .08); play('heart', { via: 'head', g: .8 }); G.beside = false; later(1.1, () => speak('t_that', 'Ong, behind you', { at: [.3, 1.5, 3.6], g: 2, wet: .5 }, .1)); await wait(3.4); dread(.16, 1.6)
  const B = () => [him.x, 1.45, him.z]; if (!rig.grab) { turnTo(-.06, 1.34, 4.1, .7, true); play('boot1', { at: [.3, .1, 3.8], g: .9 }); play('boot2', { at: [-.3, .1, 4.0], g: .8, delay: .35 }); await wait(1.9); wetStep(him.x, him.z, .8); turnTo(him.x, 1.50, him.z, .45, true); await wait(.6); dread(.3, .1) } await sayBoy('a_came', 1.1); dread(.05, 2.5); hush(.4, 2)
  // then he is only a boy who doesn't want to go back outside
  him.follow = true; for (let i = 0; i < 24; i++) { const k = .44 + .48 * min(1, i / 18); Object.assign(him, beforeYou(k)); him.dead = 1 - .45 * i / 24; him.shine = .8 - .6 * i / 24; if (i % 9 === 4) wetStep(him.x, him.z, .6); await wait(.05) } W.T.lamp = .26; boy.sad = .8; boy.hug = 1; await sayBoy('a_out', .35)
  
  boy.sad = 1; await sayBoy('a_nobody', .7); if (!rig.grab) turnTo(sgt.x, 1.5, sgt.z, 1.1); sgt.bow = .22; sgt.hurt = 1; await sergeant('s_rahim', S, 1.2, { g: 1.7 }); await sergeant('s_know', S, .35, { g: 1.7 })
  // the third door
  play('handle', { at: [-2.9, 1, 1.4], g: 1 }); play('third', { at: [-2.9, 1, 1.4], g: 1.2, delay: .5 }); P.thirdTo = 1; level('rainOut', 2.2, .8); level('rain', 1.6, 1); W.T.moon = 1.3; await wait(.7); lightning(.8); him.follow = false; boy.hug = 0; if (!rig.grab) turnTo(-2.9, 1.2, 1.4, 1.1); him.onStep = () => play('step' + (him.foot = 1 - (him.foot || 0)), { at: [him.x, .05, him.z], g: .9 })
  const marks = []; const walkOut = walkHim(-1.2, 1.42, .62); for (let i = 0; i < 6; i++) later(.4 + i * .5, () => { marks.push([i % 2, .55 - i * .32, .95 + i * .09 + (i % 2 ? .07 : -.07), -PI / 2]); track(marks) }); await wait(1.6); await walkOut; await walkHim(-2.72, 1.36, .62); await walkHim(-3.7, 1.36, .62); goneHim(); obj.ravioff.visible = P.stain.visible = true; obj.ravicover.visible = obj.kitbag.visible = false
  sgt.bow = 0; sgt.pace = 1.9; sgt.face = V3(-3.6, 1.4, 1.36); shine([-.6, 1.6, 1.0], [-2.9, 1.0, 1.36], 1.2, 5); walkTo([.25, 1.75], [-.95, 1.30]); await sergeant('s_wait', [-.6, 1.6, 1.0], .3, { g: 2.6 });  if (!G.late) sgt.face = V3(rig.p.x, rig.p.y, rig.p.z); const given = () => { if (W.held) { W.held = false; line(null); drop() } }   // Hafiz has it now
  if (G.late) { later(.5, given); await memory('I gave Hafiz the phone. He kept calling Ravi’s name.', 3.5) }
  else { await sergeant('s_stay', [-.4, 1.6, 1.0], .4); given() }
  sgt.face = null; walkTo([-2.4, 1.36], [-3.7, 1.36]); until(() => sgt.x < -2.80 || !sgt.on, 9).then(() => { glare.on = false; glare.k = 0; W.beam = null; dismiss() }); await steps(4, [-.5, .1, 1], [-2.6, .1, 1.36], { gap: .26 }); if (!G.caught) { touch(V3(1.585, .7735, .545), 'pinch', 'i', .9, V3(.3, 1, .2)); play('tap', { at: [1.58, .78, .54], g: .4, rate: 1.7 }); await memory('I took my match off the desk. I don’t know why.', 2.6) } await eyes(1, .8); G.knows = !!G.caught; saved.resume = { at: 'range', again: G.again || false, late: !!G.late, first: G.first, knows: G.knows, tin: !!G.tin, how: G.how }; save(); goBack()
}
/** You say it again, with him standing next to you. He likes that. It costs Ravi the time it takes. */
/** The obvious thing to do: let Sergeant hear him. But there is one voice on the phone and the same one beside you. */
async function hears(S) {
  await sergeant('s_phone', S, .3); W.out = true; play('cloth', { via: 'head', g: .6 }); sgt.bow = .24; if (G.late) line(null); await wait(.7); await sergeant('s_isit', S, .5)
  if (G.late) { caption('(Only rain.)', '', 2.2, 2); await wait(2) } else await phone('p_sgt', .25, { who: 'On the phone' })
  glance(1.4); him.stare = 1; await wait(.35); await say('i_sgt', .5, 'Next to you'); shine(S, headAt().toArray(), 1.0, 5); sgt.face = null
  if (!G.late) { await wait(.4); const a = phone('b_dont', 0, { who: '' }); await wait(.05); him.voice = play('b_dont', { at: headAt().toArray(), g: 1.75, wet: .35, ref: 1.3 }); caption('Don’t listen to him, Sergeant!', 'Both of them, at the same time', 2.8, 2); dread(.24, .3); buzz([30, 60, 30]); await a; await wait(.9); dread(.06, 2) }
  W.out = false; sgt.bow = 0; if (!rig.grab) turnTo(sgt.x, 1.52, sgt.z, 1); sgt.face = V3(rig.p.x, rig.p.y, rig.p.z); shine(S, [rig.p.x, rig.p.y - .34, rig.p.z], .7, 4); await wait(.6); if (G.late) line('open'); else await sergeant('s_both', S, .5)
}
async function twice(S) {
  G.again = 'lie'; buzz(20); await you('y_lie2', .5); hush(.1, .3); level('fan', .1, .3); shine(S, headAt().toArray(), 1.0, 6); sgt.face = null; glance(1.3); him.stare = 1; await wait(1.1); him.smile = .95; await wait(1.8); dread(.3, .4); await memory('He smiled. Ravi never smiled like that.', 2.8)
  if (!G.late) { await far('p_weak', .6) } else { caption('(Only rain, on the phone.)', '', 2.4, 2); await wait(2.4) }
  if (!rig.grab) turnTo(sgt.x, 1.52, sgt.z, 1); sgt.hurt = .6; dread(.05, 1); shine(S, [rig.p.x, rig.p.y - .34, rig.p.z], .7, 4); sgt.face = V3(rig.p.x, rig.p.y, rig.p.z); await sergeant('s_again', S, .3); const last = await choose([{ t: '“No, Sergeant. That’s not Ravi.”', id: 'first' }, { t: '“Yes. That’s Ravi, Sergeant.”', id: 'third' }]); him.smile = 0; if (last === 'third') return thrice(S); hush(.5, .6)
}
/** Once by mistake, once out of fear, and once more. Sergeant has to go by what he is told. */
async function thrice(S) {
  G.thrice = true; buzz(24); await you('y_lie3', .7); him.smile = 1; glance(1.2); await wait(1.6); if (!rig.grab) turnTo(sgt.x, 1.52, sgt.z, 1); await sergeant('s_correct', S, 1.1); hush(.1, 1); level('fan', .2, 1); play('tap', { at: S, g: .9, rate: 1.4 }); W.beam.k = 0; glare.on = false; glare.k = 0; sgt.lit = .55; await wait(.5); await memory('Sergeant didn’t look sure. But I was Ravi’s buddy, and I said he was here.', 3.4); glance(1.1); await wait(.5); line(null); W.held = false; play('clack', { at: PHONE, g: .8 }); caption('(Ravi takes the phone out of your hand, and puts it down.)', '', 2.8, 2); await wait(2.6); await eyes(1, 1.2); disperse(); dismiss(); W.beam = null; glare.on = false; him.smile = 0; W.door = W.doorTo = 0; Object.assign(W.T, { lamp: 0, corr: 1, moon: .9, tube: 0, spill: 0, amb: 1 }); Object.assign(W.L, W.T); return 'over'
}
async function goBack(from) { disperse(); G.live = G.truth = false; W.held = false; line(null); W.beam = null; glare.on = false; dismiss(); goneHim(); await rescue(from); saved.resume = { at: 'dawn', late: !!G.late, slow: !!G.slow, again: G.again || false, drain: !!G.drain, lost: !!G.lost, first: G.first, knows: !!G.knows, tin: !!G.tin, how: G.how, forcedDown: !!G.forcedDown }; save(); return lastRoll() }
async function lastRoll() { G.phase = 'end'; showMark(true); G.late ? await both() : await seven(); finish(G.late ? 'both' : 'seven') }
const sayBoy = async (n, gap) => { const h = await speak(n, 'The boy', { at: [him.x, 1.45, him.z], g: 1.8, wet: .6, ref: 1.3 }, gap); boy.voice = h; await wait(h.len + gap); if (boy.voice === h) boy.voice = null }

// ---- what came of it ------------------------------------------------------------
async function ended(how) {
  G.phase = 'end'; untip(); G.live = G.truth = false; if (U.shut.value < .9) await eyes(1, .9); W.held = false; obj.receiver.visible = true; switchHand(null); Object.assign(mood, MOOD[0]); W.beam = null; glare.on = false; line(null)
  if (how === 'wrong') await sunday(); if (how === 'nobody') await monday(); if (how === 'present') await morning()
  clearDinner()
  finish(how)
}
/** A flat, a table, too much food. His plate stays untouched. */
async function sunday() {
  prepareDinner(); goneHim(); hush(0, .6); level('fan', .5, 1); await titleCard('Sunday', 'Ravi’s house. His mum had set my usual place.', 3); const M = [-.9, 1.2, -1], R = [1.1, 1.1, -.9], T = cam.position, at = p => [T.x + p[0], T.y + p[1] - 1.2, T.z + p[2]], plates = async () => { while (G.phase === 'end' && !G.hushed) { play(random() < .5 ? 'tap' : 'clack', { at: at([random() * 1.4 - .7, .8, -.8]), g: .22, rate: 1.7 + random() * .6 }); await wait(.5 + random() * 1.1) } }; showMeal(); plates()
  const mum = async (n, gap) => { const h = await speak(n, 'Ravi’s mum', { at: at(M), g: 1.9, wet: .4, ref: 1.4 }, gap); await wait(h.len + gap) }, lee = n => you(n, .4)
  await mum('m_eat', .5); await lee('y_wash'); await mum('m_wah', .4); await lee('y_promise'); caption('(She laughs.)', '', 1.8, 2); await wait(1.6); await mum('m_quiet', .7); await mum('m_nice', 1.4)
  const h = await speak('i_cooking', 'Ravi', { at: at(R), g: 1.8, wet: .3, ref: 1.4 }, .3); await wait(h.len + .4); G.hushed = true; level('fan', 0, .4); await wait(1.3); caption('(She stops chewing.)', '', 2, 2); await wait(1.16); underChair(); await wait(.44); for (let i = 0; i < 5; i++) { impact(); play('drip', { at: at([1.1, .1, -.9]), g: 1.1 }); if (!i) caption('(Water is dripping from his chair.)', '', 3.4, 2); await wait(.95 - i * .1) } await wait(.6)
}
async function monday() {
  day('mon'); goneHim(); W.dawn = 1; W.T.lamp = 0; W.T.tube = 0; W.T.moon = .9; if (G.forcedDown || G.waited) { await memory('In the morning Ravi was up before me, laughing with Ong.', 3.4); await memory('Every time I opened my mouth to tell them, he looked at me.', 3.2) } else { await memory('In the morning, I told Ong that a ghost had called me. He laughed. So did Ravi.', 4.4); await memory('So I told myself I’d done the right thing.', 2.8) } await memory('At the ferry, the guard checked Ravi’s photo twice. Then he let him board.', 4.3)
  obj.ravicover.visible = obj.kitbag.visible = obj.ravishape.visible = false; obj.ravioff.visible = P.stain.visible = true; resetRig('him'); track([[2, 1.0, 1.7, 0], [2, 1.25, 1.55, .3], [0, .7, 1.45, 1.2], [1, .4, 1.3, 1.4]]); hush(.4, .5); level('rain', 0, .5); level('rainOut', 0, .5); await titleCard('Monday', 'Bunk 44', 2.2); await eyes(0, 1.4); play('drip', { at: [1.6, .1, 2.1], g: 1 }); caption('(Ravi’s bed is empty. The mattress is soaking wet.)', '', 3.6, 0); await wait(1); play('drip', { at: [1.5, .1, 2.1], g: 1 }); await wait(2.8)
  const S = [.2, 1.3, 1.9]; bring(-.10, 3.1, { aim: rig.p.clone(), torch: false, lit: 1.25 }); walkTo([.12, 2.25]); if (!rig.grab) turnTo(.12, 1.52, 2.25, 1.2); await wait(1.1); sgt.hurt = .55; await sergeant('s_opened', S, .7, { g: 1.6 }); await sergeant('s_died', S, .9, { g: 1.6 }); await sergeant('s_counted', S, 1.2, { g: 1.6 }); if (!rig.grab) turnTo(1.7, .75, 2.3, 1.2); play('drip', { at: [1.6, .1, 2.1], g: 1 }); if (!rig.grab) turnTo(sgt.x, 1.5, sgt.z, 1.2); sgt.face = V3(...PHONE); if (!rig.grab) turnTo(...PHONE, 1.1); await wait(1.2)
  await memory('That phone only calls our bunk. And I was on duty that night.', 3.8)
  sgt.face = rig.p.clone(); if (!rig.grab) turnTo(sgt.x, 1.5, sgt.z, 1.1)
  await wait(1.4)
  await sergeant('s_lee', S, 1.4, { g: 1.6 }); await eyes(1, 1.2)
}
async function morning() {
  day('sat')
  await memory(G.thrice ? 'The medic came back alone. Nobody at the hut, he said, only rain. And nobody was missing, so nobody looked again.' : 'I was so tired, I fell asleep straight away.', 3.4); W.dawn = 1; W.T.lamp = 0; hush(.35, .5); level('rain', 0, .5); level('rainOut', 0, .5); resetRig('top'); put('stand', { x: 1.0, z: 1.15, follow: true, stare: 1 }); him.stare = 1; W.minutes = 420; play('koel', { at: [2, 3, 12], g: .5, ref: 4 }); bring(.08, .55, { aim: V3(1.0, 1.4, 1.15), book: true, torch: false }); await titleCard('0700', 'Roll call', 2); await eyes(0, 1.4); await wait(.8); const S = [.1, 1.6, .7]
  if (!rig.grab) turnTo(him.x - .22, 1.36, him.z - .1, 1.1); await sergeant('s_ravi', S, .8, { g: 1.8 }); await say('r_ravi', .7); await sergeant('s_correct', S, 1.4, { g: 1.8 }); await eyes(1, 1.2)
}

/** 0700, for the two endings where he told the truth. */
async function dawn(light, text) {
  day('sat')
  goneHim(); resetProps(); track([]); resetTouch(); W.held = false; obj.receiver.visible = true; W.door = W.doorTo = 0; W.dawn = light; Object.assign(W.T, { lamp: light < 1 ? .28 : .34, corr: .4, tube: light < 1 ? .30 : .42, spill: 0, moon: light < 1 ? .25 : .30, amb: light < 1 ? 1.2 : 1.35 }); Object.assign(W.L, W.T); W.tubeF = 1; U.sat.value = 1; W.minutes = 420; hush(.35, .5); level('rain', light < 1 ? .8 : 0, .5); level('rainOut', light < 1 ? .8 : 0, .5); level('fan', .6, .6)
  obj.ravicover.visible = obj.kitbag.visible = obj.ravishape.visible = false; obj.ravioff.visible = P.stain.visible = true; resetRig('parade'); if (light === 1) play('koel', { at: [2, 3, 12], g: .5, ref: 4, delay: 1.5 }); bring(-.30, 4.6, { aim: V3(...bedAt('kumar')), book: true, torch: false, lit: 1.25 }); await titleCard('0700', text, 3); const at = AISLE.kumar; walkTo([-.25, 3.0]); steps(2, [.2, .1, 4], [-.2, .1, 3.2])
  eyes(0, 1.6); await wait(.5)
  for (const n of ['kumar', 'goh']) { sgt.aim.set(...bedAt(n)); if (!rig.grab) turnTo(sgt.x + .3, 1.4, sgt.z, .9); await sergeant('s_' + n, at, .1); const b = bedAt(n), h = await speak('r_' + n, '', { at: [b[0] * .85, b[1], b[2]], g: 1.7, wet: .7 }, .05); await wait(h.len + .4) }
  const S = [.45, 1.6, 2.2]; walkTo([S[0], S[2] + .1]); sgt.aim.copy(rig.p); steps(2, [.1, .1, 3], [.45, .1, 2.3]); if (!rig.grab) turnTo(...S, 1); await sergeant('s_lee', S, .1); await wait(.25); await you('present', .6)
  sgt.aim.set(1.9, .7, 2.4); if (!rig.grab) turnTo(1.9, .7, 2.4, .9); await sergeant('s_ravi', S, .5); return S
}
const DOOR = [-2.35, 1.36]
/** What he has just seen for himself, nobody needs to tell him. */
const seenAt = (x, z, half = .5) => { const y = rig.yaw + rig.ox - atan2(-(x - rig.p.x), -(z - rig.p.z)); return abs(atan2(sin(y), cos(y))) < half }
/** The count is right this time, and somebody says the rest out loud. */
async function seven() {
  const S = await dawn(1, 'The rain had stopped. Ravi was in the operating theatre.'); await wait(1.1); await you('y_hosp', .6); sgt.aim.copy(rig.p); if (!rig.grab) turnTo(sgt.x, 1.5, sgt.z, 1); await sergeant('s_seven', S, .7); play('cover', { at: [S[0], 1.2, S[2]], g: .9 }); sgt.book = false; await wait(1); await memory('He closed the book, but he didn’t leave.', 2.6)
  sgt.aim.set(DOOR[0], 1.4, DOOR[1]); sgt.bow = .3; await sergeant('s_rec', S, 1); hush(.12, 1); level('fan', .1, 1); await wait(2.4); put('stand', { x: DOOR[0], z: DOOR[1], boy: true, follow: false, bright: .20, gain: .40, dead: .46, shine: .22 }); boy.bow = boy.bowTo = .8; await sergeant('s_rec2', S, 1.4)
  boy.sad = .35; boy.hug = 0; await sayBoy('a_here', .4); buzz([12, 50, 20]); if (!rig.grab) turnTo(DOOR[0], 1.35, DOOR[1], 1.2); await until(() => seen(.8), 3); await wait(1.2)
  const T = [-1.22, 1.55, 1.86]; if (!rig.grab) turnTo(-1.95, 1.30, 1.62, 1.4); sgt.bow = .12; sgt.hurt = .9; sgt.pace = .8; walkTo([T[0], T[2]]); steps(3, [.4, .1, 2.2], [-1.2, .1, 1.86], { gap: .55 }); await wait(1.4); await sergeant('s_nine', T, .8, { g: 1.9 }); later(3.4, () => { if (!rig.grab) turnTo(DOOR[0] + .12, 1.42, DOOR[1] + .06, 1.6) }); await sergeant('s_bed', T, .9, { g: 1.9 }); if (!rig.grab) turnTo(-1.95, 1.34, 1.66, 1.3); await memory('So that was why he checked every face himself.', 3.6); await sergeant('s_batch', T, 1, { g: 1.9 }); await memory('Nobody in the bunk said a word.', 2.4); await sergeant('s_sorry', T, 1.8, { g: 1.9 })
  boy.bowTo = 0; boy.sad = .75; await wait(1.6); await sayBoy('a_home', 1.1); await sergeant('s_can', T, .9, { g: 1.9 })
  play('handle', { at: [-2.9, 1, 1.4], g: .8 }); play('third', { at: [-2.9, 1, 1.4], g: 1.1, delay: .4 }); P.thirdTo = 1; W.T.moon = 1.5; W.T.spill = .5; play('koel', { at: [-6, 3, 1.4], g: .7, ref: 4, delay: 1.4 }); await wait(1.8); him.onStep = () => play('step' + (him.foot = 1 - (him.foot || 0)), { at: [him.x, .05, him.z], g: .6 }); await walkHim(-3.6, 1.36, .5); goneHim(); await wait(.6)
  await wait(2.6); await eyes(1, 1.8); resetBoy()
}
/** Two boys who were left behind. */
async function both() {
  const S = await dawn(.3, 'It was still raining. Nobody had slept.'); await wait(2.6); await memory('This time, nobody answered for him.', 2.6); hush(.2, .6); play('handle', { at: [-2.9, 1, 1.4], g: 1 }); buzz([20, 40, 60]); await wait(.9)
  Object.assign(mood, { dead: .5, shine: .3 }); W.stay = true; boy.bow = boy.bowTo = .5; him.rub = 0; const them = [[fig.it, -2.55, 1.74, 'fig_it'], [fig.ravi, -2.62, 1.10, 'fig_ravi']]; for (const [f, x, z] of them) Object.assign(f, { on: true, x, z, yaw: atan2(rig.p.x - x, rig.p.z - z), y: 0, lit: .8, warm: 0, rx: 0, rz: 0, gain: f === fig.it ? .30 : .92, dead: .3, shine: .25, ease: 1, sees: f === fig.ravi })
  play('third', { at: [-2.9, 1, 1.4], g: 1.2 }); P.thirdTo = 1; level('rainOut', 2.2, .8); W.T.moon = .7; if (!rig.grab) turnTo(-2.6, 1.25, 1.42, 1.1); await wait(2.6); play('drip', { at: [-2.5, 1, 1.5], g: 1 }); await memory('Two boys were standing at the third door. One of them was Ravi.', 3.4)
  const T = [-1.22, 1.55, 1.92]; sgt.aim.set(-2.6, 1.3, 1.4); sgt.book = false; sgt.bow = .12; sgt.hurt = .9; const you_ = fig.ravi.yaw, toHim = atan2(fig.it.x - fig.ravi.x, fig.it.z - fig.ravi.z), glances = async (a, secs) => { const b = fig.ravi.yaw, d = atan2(sin(a - b), cos(a - b)); for (let t = 0; t < secs && W.stay; t += .03) { const k = t / secs; fig.ravi.yaw = b + d * k * k * (3 - 2 * k); await wait(.03) } }; wait(1.4).then(() => glances(you_ + .55 * atan2(sin(toHim - you_), cos(toHim - you_)), .9)); wait(4.4).then(() => glances(you_, 1.1)); walkTo([-.3, 2.1], [T[0], T[2]]); if (!rig.grab) turnTo(-2.05, 1.28, 1.60, 1.2); await wait(1.2); await sergeant('s_shout', T, 1.4, { g: 1.9 }); boy.bowTo = 0; fig.it.sees = true; await wait(1.2); if (await choose([{ t: '“I should have gone back for you.”', id: 'sorry' }, { t: 'Say nothing', id: 'nothing', act: true }]) === 'nothing') { G.unsaid = true; await wait(1.6) } else await you('y_sorry2', 1.6); const h = him.voice = await speak(G.unsaid ? 'r_wait' : 'r_stupid', 'Ravi', { at: [-2.62, 1.45, 1.10], g: 2, wet: .5, ref: 1.6 }, .3); await wait(h.len + 1.8); if (G.unsaid) await memory('I know. I couldn’t look at him.', 2.8)
  await eyes(1, .35); fig.it.on = fig.ravi.on = fig.it.sees = fig.ravi.sees = false; fig.ravi.ease = 0; W.stay = false; him.rub = 0; level('rain', 0, 1.2); level('rainOut', 0, 1.2); W.dawn = 1; resetBoy(); await wait(.8); await eyes(0, .8); play('drip', { at: [-2.5, .1, 1.5], g: 1 }); await memory(seenAt(DOOR[0], DOOR[1]) ? 'The rain stopped.' : 'The rain stopped. When I looked again, there was nobody there.', 3.4); await eyes(1, 1.6)
}

// ---- the phone, while it is live ------------------------------------------------
/** Tapping the phone during the call is a wish to hang up only when it is done twice, and never in the first moments. */
function onPhone() {
  if (G.canLift && !W.held) { lift(); return } if (!W.held || clock.now - W.liftedAt < 2.4) return
  if (!G.live || G.talking || G.scare || !asking()) return
  if (!(clock.now < W.hangAsk)) { W.hangAsk = clock.now + 3.2; tip('Tap once more to put it down', 3); return } W.hangAsk = 0; answer('down')
}
addTargets([
  { id: 'gag', when: () => !!G.gag, hit: () => 0, grab: p => {
    const s = G.gag; let done = false
    const pull = k => { if (done && k === 1 || G.gag !== s || clock.now - s.start < .5) return; if (k === 1) done = true; s.hits += k; s.slip = min(1.6, s.slip + .9 * k); play('cloth', { via: 'head', g: .8 + .3 * k, rate: 1.2 }); buzz(k === 1 ? 30 : 12); if (saved.sway) rig.jolt = .3 * k }
    return { move(x, y) { if (hypot(x - p.x0, y - p.y0) > 60) pull(1) }, up(q) { if (!done && !q.moved) pull(saved.assist ? .5 : .34) } }
  } },
  { id: 'guard', when: () => !!G.pressure, hit: () => 0, grab: p => {
    const target = G.pressure
    function defend(x, y, swipe) {
      if (G.pressure !== target || clock.now - target.start < .16) return
      const a = screen(target.tipAt)
      if (swipe || saved.assist || (abs(y - a.y) < 108 && x < a.x + 95)) answer('push')
    }
    return {
      move(x, y) { if (hypot(x-p.x0, y-p.y0) > 22) defend(x, y, true) },
      up(q) { defend(q.x, q.y, q.moved) }
    }
  } },
  { id: 'matchLive', when: () => G.live && W.held && !G.scare && !G.late && !G.caught, hit: box(1.585, .785, .545, .16, .09, .15), tap: () => { buzz(8); if (asking() && !G.talking) answer('match'); else G.want = true } },
  { id: 'phoneLive', when: () => G.phase === 'call' && (W.held || G.canLift), hit: box(1.72, .87, .26, .34, .26, .30), tap: onPhone },
  { id: 'title', when: () => G.phase === 'title', hit: () => 0, tap: () => on.title() }
])
keepTargets(['gag', 'guard', 'myBunk', 'him', 'tin', 'slip', 'third', 'second', 'first', 'boots', 'phoneLook', 'matchLook', 'bookLook', 'sleepers', 'matchLive', 'phoneLive', 'title', 'strike', 'draw', 'onward', 'toRavi', 'takeHand', 'holdHand', 'listen', 'feel', 'tear', 'calm', 'keepHand', 'openHand', 'offHand', 'lockRavi', 'putback', 'p_photo', 'window', 'torch', 'orders', 'directory'])
function gripping() { const s = G.gag; if (!s) return; const dt = min(.1, clock.now - s.t); s.t = clock.now; s.k = min(1, s.k + dt * 7); s.slip *= Math.exp(-dt * 2.6); gagHand(s.k, s.slip, clock.now) }
export function stepStory() { pressCloser(); gripping(); drawDinner() }
/** Only for the test harness: go straight to one scene. */
export const jump = async (where, o = {}) => { stage(); newNight(); Object.assign(G, o); showMark(true); document.querySelector('#chapters').hidden = true; pages([ticked(), paper.blank()[0]]); openTo(); book.sheets.forEach(s => s.bend()); begin(); rings(); clockwork(); await loadHim(); if (where === 'roll') rollCall(); if (where === 'look') { put('lie', { eyes: 0, turned: .4 }); dim(0, true); resetRig('desk'); lay('desk'); lookAround() } if (where === 'phone') beforePhone(true); if (where === 'rescue') { U.shut.value = 1; goBack(o.from) } if (where === 'seven' || where === 'both') { U.shut.value = 1; G.phase = 'end'; (where === 'seven' ? seven : both)().then(() => finish(where)) } if (where === 'hut') from(o.part).then(() => { if (o.part < 4) rollCall() }); if (where === 'call') { lay('desk'); put('lie', { eyes: 1 }); dim(1, true); G.phase = 'call'; G.busy = true; resetRig('desk'); lift(); wait(.4).then(call) } if (where === 'ask') { lay('desk'); dim(1, true); G.phase = 'call'; G.busy = true; resetRig('desk'); lift(); put('sit', { stare: 0 }); G.live = true; wait(2.6).then(() => { creep(); decide() }) } if (where === 'truth') { G.phase = 'call'; G.busy = true; dim(1, true); resetRig('desk'); lift(); G.beside = true; put('stand', { x: BESIDE[0], z: BESIDE[1], gain: .72, stare: 1 }); wait(.4).then(tellThem) } if (['wrong', 'nobody', 'present'].includes(where)) ended(where) }
