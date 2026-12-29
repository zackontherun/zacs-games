// The third door. Somebody is outside it, somebody is on the phone, and both of them are Ravi.
// Both answer the knock, because he explained it out loud. Only one of them has the other match.

import { W, fig, V as point } from './world'
import { rig, ST, turnTo, clamp, go } from './rig'
import { play, line, level, dread, hush } from './audio'
import { clock, wait, until } from './clock'
import { G, saved, crateRhythm } from './state'
import { memory, caption, tip, untip, eyes, showMark } from './ui'
import { touch, on, hangUp, putBack, buzz } from './touch'
import { V, arrive, leave, walkTo, knock, shove } from './visitor'
import { speak, tell, you, phone, reply, wire, crackle, tone, quiet, holdBreath, later, RBED, PHONE } from './speech'
import { isOut, ajar, trail, dim } from './outside'
import { slide, lay } from './match'
import { face } from './story'
import { reveal, comeUp } from './reveal'
import { allPresent, wrongRavi, twoOfUs } from './endings'
const { random, abs, max, min, sin } = Math

const CUT = Symbol('cut'), over = () => G.phase !== 'night' || G.opened || G.ended || G.reveal
async function beat(s) { if (await until(over, s) || over()) throw CUT }
async function atDoor(n, g = 1, gap = .3) { if (over()) throw CUT; let h = await speak(n, 'Door', { at: [V.x, V.down ? .6 : 1.5, -.22], via: 'out', g: 2.1 * g }, gap); let stop = await until(over, h.len + gap); if (stop) { h.stop(.05); throw CUT } }
const guard = f => (...a) => f(...a).catch(e => { if (e !== CUT) throw e })
export const siege = guard(async () => {
  if (G.siege || G.reveal) return; G.siege = true; G.allowBolt = false; let it = G.real === 'range'; G.breath = false; holdBreath(); W.fan = 0; level('fan', 0, 1.2); level('night', .1, .8); level('rain', .55, 1); dread(.18, 3); G.still = true; await beat(G.hurry ? .8 : 2.2)
  if (G.doorReplay) {
    W.farF=W.midF=0
    arrive(it?'it':'ravi',it?-.02:.03)
    V.down=it?0:1
    trail(it?'it':'ravi',3)
    face('p_orders',1)
    G.allowBolt=G.atDoor=true
    await knock([.45],{low:!it})
    return resolveDoor(it)
  }
  let open = isOut() || ajar(); if (open) { if (!isOut() || !it) dim('farF'); caption(it ? '(Boots on the stairs.)' : '(Something on the stairs. Dragging.)', '', 3, 2); for (let i = 0; i < 5; i++) { play(it || i % 2 ? 'boot' + i % 3 : 'drag', { at: [-16.4 + i * .2, -.5, -1.1], via: 'out', g: .7 + i * .12 }); await beat(it ? .62 : .9) } if (!isOut() || !it) dim('midF'); await beat(.6); open = isOut() || ajar() } else W.farF = W.midF = 0
  arrive(it ? 'it' : 'ravi', open ? it ? -13.6 : -7.6 : it ? G.hurry ? -4.4 : -7 : -4.2); caption(it ? '(Boots in the corridor.)' : '(One boot. Something dragging.)', '', 3, 2); trail(it ? 'it' : 'ravi', 2); await walkTo(it && !G.hurry && !open ? 3.4 : it ? -.02 : .03, it && (G.hurry || open) ? 1.35 : 0); if (over()) throw CUT; trail(it ? 'it' : 'ravi', 3)
  if (ajar()) { G.atDoor = true; await beat(.5); if (ajar()) { it ? itComesIn('ajar') : raviComesIn(); return } }
  if (it && V.x > .5) { if (!G.hurry) await beat(1.6); caption('(The boots come back.)', '', 2.4, 2); await walkTo(-.02, G.hurry ? 1.5 : .95) }
  if (it && W.bolt > .5) { await beat(1.4); W.handle = 1; play('rattle', { at: [-.35, 1, -.05], via: 'out', g: .9 }); caption('(The handle. The bolt is open.)', '', 3, 2); await beat(G.hurry ? 4.5 : 3.2); if (W.bolt > .5) { W.bolt = 1; itComesIn('unlocked'); return } }
  flickerHall(); if (rig.at !== 'orders') face('p_orders', 1); await beat(G.hurry ? .5 : 1.4); G.allowBolt = true; G.atDoor = true
  return it ? copyOutside() : raviOutside()
})
async function flickerHall() { for (let i = 0; i < 7; i++) { W.corrF = .25 + random() * .6; await wait(.05 + random() * .09) } W.corrF = .82 }
const ask = call => { if (!W.held) { G.ringing = true; G.call = call } else G.recall = () => later(1.6, () => { if (over() || G.busy) return; G.ringing = true; G.call = call }) }
/** Rings until it is answered, and waits until it is over. A phone left ringing is an answer as well. */
async function call(f, secs = 26) { let done = false; ask(async () => { await f(); done = true }); if (!saved.nights) later(9, () => { if (G.ringing && !W.held) tip('Lift the receiver', 7) }); let t = clock.now; await until(() => over() || done || G.talking || !G.recall && clock.now - t > secs, 90); if (over()) throw CUT; if (!done && !G.talking) { G.ringing = false; G.call = null; return false } await until(() => over() || done, 90); if (over()) throw CUT; return true }
/** The bolt starts to move on its own, and has about `secs` seconds to go from wherever it is.
    On the first night it stops just short, so that a careful player still hears who is on the phone. */
export function creep(secs, cap = 1) { if (G.pressing) { shove(.7); return } let left = max(.3, 1 - W.bolt); W.creep = left / secs; W.creepCap = max(cap, W.bolt); W.creepWarn = 1 - left * .4; caption('(The bolt is sliding open.)', '', 3.4, 2) }

// ---- the range nights: it is at the door, Ravi is on the phone ----------------
async function copyOutside() {
  const gaps = crateRhythm()
  if (gaps) await knock(gaps, { sound:'knock1', rate:1.15, text:'(The same three knocks I made on the crate.)' })
  else await knock([.62, .62])
  await beat(1.8); await tell('ours'); await beat(.6); await atDoor('h_lee'); await beat(2.4)
  if (G.hurry) { await atDoor('h_dont', 1.1); await beat(2.4); reveal('ring'); return }
  await atDoor('h_come'); await beat(4); await call(realCall); await beat(2.5)
  return resolveDoor(true)
}
async function resolveDoor(it) {
  if (!G.doorReplay) await tests()
  else await matchWindow(false)
  if (!it) return waitForRavi()
  await beat(G.result ? 4 : 1.5); await atDoor('h_dont', 1.05); await beat(3); creep(12, .86); await beat(G.result ? 13 : 10); shove(.9); await beat(2.5)
  if (!G.result && G.tested) await chance(18)
  reveal('ring')
}
async function realCall() {   // Ravi, at the range: he says things nobody has said before
  line('open'); await wait(.6); if (!await phone('p_still', .4) || !await phone('p_follow', .5) || !await reply('y_door', .4)) return
  if (V.on && !over()) { await atDoor('h_dont', 1.1, .1).catch(() => 0); if (!await phone('p_notme', .6)) return }
  if (!await tapTest()) return
  // The caller hears Lee ask once. Outside, the listener tries on Lee's voice.
  if (V.on && !over() && W.held) {
    const echo = await speak('y_door', 'Outside, in your voice', {at:[0,1.45,-.2], via:'out', g:2.2}, .2)
    if (await until(over, echo.len + .75)) { echo.stop(.05); return }
  }
  if (!await phone('p_nine', .4)) return; G.askedForHelp=true; await crackle(.7); tone()
}

// ---- the door nights: Ravi is at the door, it is on the phone ------------------
async function raviOutside() {
  await knock([.9, 1.15], { g: .7, low: true }); await beat(2); await tell('ours'); await atDoor('d_lah', .95); await beat(4)
  if (G.hurry) { await atDoor('d_cold', .85); await beat(2.4); reveal('ring'); return }
  await knock([.95, 1.2], { g: .6, low: true }); await beat(2.4); await atDoor('d_cold', .85); V.down = 1; play('thump', { at: [0, .4, -.1], via: 'out', g: .5 }); W.rattle = .5; caption('(Something slides down the door.)', '', 3, 2); await beat(4)
  if (await call(copyCall)) {
    if (W.held) {
      tip('Put the receiver down', 5)
      await until(() => !W.held || over(), 6)
      untip()
    }
    if (!over() && !W.held) await afterwards()
  }
  if (G.found.has('p_birthday')) { await atDoor('d_sunday'); await beat(1.4) }
  await beat(1.5); await atDoor('d_hear', .8); await beat(2.5)
  return resolveDoor(false)
}
async function waitForRavi() {
  await beat(5); await knock([1.0, 1.35], { g: .5, low: true }); await beat(5); await atDoor('d_leave', .75); await beat(G.result ? 16 : 11)
  if (!G.result && G.tested) await chance(18)
  reveal('ring')
}
/** The first call over again. Then it answers as you, because it has heard you say that too. */
export async function copyCall() {
  line('open'); await wait(.6); if (!await phone('p_lee', .35) || !await phone('p_hut', .5) || !await reply('y_door', .9)) return
  if (!await phone('y_door', .9, { who: 'Phone, in your voice' })) return; hush(.25, .1, 4)
  if (!await tapTest()) return
  if (!await phone('h_dont', .3)) return; await crackle(.8, .8); tone()
}
/** It does not need the receiver to be off the hook. */
async function afterwards() {
  await beat(1.6)
  const gaps = crateRhythm()
  if (gaps && !W.held) {
    caption('(My three knocks. Inside the receiver.)', '', 2.4, 2)
    for (const gap of [...gaps, 1.2]) {
      if (W.held) return
      play('knock1', { at: PHONE, g: 1.1, rate: 1.15 })
      buzz(12)
      await beat(gap)
    }
  }
  if (W.held) return
  play('crackle', { at: PHONE, g: .6 }); caption('(The phone is on its cradle.)', '', 2.4, 2); await beat(1.3); if (W.held) return; await wire('h_come', .3, { who: 'Phone, hung up' }); dread(.35, .4); later(3, () => over() || dread(.15)) }

// ---- the three tests -------------------------------------------------------------
/** Three taps on the receiver. Either of them can finish it. */
async function tapTest() {
  for (let round = 0; round < 2; round++) {
    G.taps = []; G.tapping = true; let t = clock.now; if (!round) wait(1).then(() => { if (G.tapping && !G.taps.length) tip('Tap three times to send the signal', 8) })
    await until(() => !W.held || G.taps.length && clock.now - G.taps[G.taps.length - 1] > .95 || !G.taps.length && clock.now - t > 9, 14); G.tapping = false; untip(); if (!W.held) return false
    if (!G.taps.length) { for (let i = 0; i < 3; i++) { play('tap', { via: 'phone', g: 1.6, rate: .8 }); buzz(12); await wait(.42) } caption('(You tap it. One, two, three.)', '', 2.2, 2); G.taps.length = 3 }
    await wait(.8); if (!W.held) return false
    if (G.taps.length === 3) { for (let i = 0; i < 2; i++) { play('knock2', { via: 'phone', g: .9 }); if (!i) caption('(Two knocks, on the line.)', '', 2.4, 2); await wait(.40) } G.phoneKnows = true; await wait(1.1); return W.held }
    play('knock2', { via: 'phone', g: .7 }); caption('(One knock. Then he waits.)', '', 2.4, 2); await wait(1.4); if (!W.held) return false
  } return true
}
/** Our own door, the same way. */
let answering = 0
on.knock = async t => {
  if (G.shutOut) { G.outs = (G.outs || 0) + 1; return }
  G.knocks.push(t); G.touchedDoor = true; let id = ++answering; await wait(1.0); if (id !== answering) return; let k = G.knocks; G.knocks = []; if (!V.on || !G.atDoor || over() || abs(V.x) > .6) return
  if (!quiet()) await until(quiet); let low = G.real === 'door'; await wait(low ? .4 : .15)
  if (k.length === 3) { await knock([.42], { low, g: low ? .75 : 1, text: '(Two knocks back.)' }); G.doorKnows = true } else await knock([], { low, g: .6, text: '(One knock. Then he waits.)' })
}
async function tests() {
  if (G.askedForHelp) {
    await memory('Nine would get Sergeant. But if I walked away and that was Ravi outside…', 4)
    if (over()) throw CUT
  }
  G.checkDoor = true
  let first = saved.nights < 2
  if (!G.doorKnows) { if (rig.at === 'desk') turnTo(0, 1.25, 0, .9); await until(() => over() || G.doorKnows, 6); if (over()) throw CUT; if (!G.doorKnows) { tip(['door', 'press'].includes(rig.at) ? 'Knock three times' : 'Knock on the door, three times', 9); await until(() => over() || G.doorKnows, 15); untip(); if (over()) throw CUT } }
  G.checkDoor = false
  await beat(.9); if (G.doorKnows && G.phoneKnows) {
    await memory('Two back from the phone. Two back from the door.', 3.2)
    await tell('t_loud', .8)
  } else if (G.doorKnows || G.phoneKnows) {
    await memory('Anyone listening at the range would know the answer.', 3.3)
  }
  if (over()) throw CUT
  await tell('t_never', .3)
  if (!G.result && G.match !== 'under') await memory('The match. Ravi kept the other one. We’d never said a word about it.', 4.6)
  if (over()) throw CUT
  return matchWindow(first)
}
async function matchWindow(first) {
  G.testMinutes=W.minutes
  G.tested = true
  if (G.match === 'desk') W.flicker = .5
  await until(() => over() || G.result, G.match === 'under' ? 8 : first ? 48 : 36)
  if (over()) throw CUT
  if (G.result) await beat(4)
}
/** A little longer for whoever is on the way with it. */
async function chance(s) { if (G.match === 'pocket' || G.match === 'under') { await until(() => over() || G.result, s); if (over()) throw CUT; await beat(8) } }
/** The match goes out under the door. It gives back what it was given. Ravi gives back two. */
on.push = async () => {
  G.match = 'under'; play('drag', { at: [0, .02, .2], g: .22, rate: 2.2 }); for (let k = 0; k <= 1; k += .09) { slide(1, .16, -.34, k, .3); await wait(.03) } lay(''); G.touchedDoor = true
  await wait(2.2); let there = V.on && G.atDoor && !over() && abs(V.x) < .6
  if (!there) { caption('(Nobody takes it.)', '', 2.4, 2); await wait(.8); for (let k = 0; k <= 1; k += .12) { slide(1, -.2, .20, k); await wait(.03) } G.match = 'pocket'; await wait(.6); lay(''); return }
  let two = G.real === 'door'; play('cloth', { at: [V.x, .2, -.3], via: 'out', g: 1.2 }); await wait(1.5); play('drag', { at: [0, .02, 0], g: .2, rate: 2.4 }); for (let k = 0; k <= 1; k += .07) { slide(two ? 2 : 1, -.32, .19, k, .5); await wait(.035) } buzz(two ? [12, 80, 12] : 12)
  G.match = 'back'; caption(two ? '(Two matches.)' : '(One match.)', '', 2.6, 2); await wait(1.5); G.result = two ? 'two' : 'one'; if (over()) return
  if (two) { atDoor('d_kept', .9).catch(() => 0); await wait(2.4); if (!over()) await memory('I’d sent one. He’d added his. Ravi was outside.', 3) } else { dread(.4, .3); await memory('Just mine. Whatever was outside didn’t have Ravi’s match.', 3.8); if (!over()) dread(.18, 2) }
}

// ---- an ear, a palm --------------------------------------------------------------
on.press = v => { G.touchedDoor = true; if (!v) return; G.ear = clock.now; if (!V.on && !G.reveal && G.phase === 'night' && !(clock.now < G.earSaid)) later(.9, () => { if (G.pressing && !V.on && quiet()) { G.earSaid = clock.now + 9; caption(QUIET[min(G.ears = (G.ears || 0) + 1, QUIET.length) - 1], '', 3, 2) } }); if (G.siege && !over()) nearness() }
const QUIET = ['(Rain on the parade square. Nobody at our door yet.)', '(Rain in the monsoon drain.)', '(Your own breath on the wood.)']
/** An ear to the wood: whoever it is, he is just as close to the other side. */
async function nearness() {
  let n = ++G.listened; await wait(1.5); if (!G.pressing || over() || n !== G.listened) return; if (!G.atDoor) { await until(() => !G.pressing || over() || G.atDoor); await wait(2) } if (!G.pressing || over() || n !== G.listened) return
  let it = G.real === 'range', at = [V.x, V.down ? .6 : 1.42, -.10], h
  if (it) { h = play('sleep1', { at, via: 'out', g: 1.5, rate: .8 }); caption('(Slow breathing, right against the wood.)', '', 3, 2) } else { h = play('gasp', { at, via: 'out', g: 1.2 }); caption('(Short, shaking breaths.)', '', 3, 2) }
  await until(() => !G.pressing || over(), 4.2); h.stop(.2); if (!G.pressing || over() || !it) return; await wait(1.4); if (G.pressing && !over() && quiet()) atDoor('h_lee', .8).catch(() => 0)
}

// ---- answering it -----------------------------------------------------------------
/** Whoever opens the door, however it was opened, this is what is behind it. */
function answer() {
  if (G.opened) return
  if (G.corrected) { G.letIn = true; return } if (G.reveal) { G.busy || comeUp(true); return }
  if (!G.siege || !G.atDoor) { openUp(); return } G.real === 'range' ? itComesIn() : raviComesIn()
}
on.unbolt = async () => { if (G.corrected || !G.atDoor || G.reveal) { if (G.corrected) G.letIn = true; return } buzz(30); if (G.real === 'door') { W.handle = 1; play('drag', { at: [0, .5, -.2], via: 'out', g: .9 }); caption('(He pulls himself up by the handle.)', '', 2.6, 2) } await wait(G.real === 'range' ? 1.3 : 2.6); if (W.bolt > .9 && !over()) answer() }
on.open = () => { if (G.morning) { G.morning = 2; return } answer() }
/** Nobody is there yet. The door stays open until he shuts it, and the bolt stays back until he pushes it. */
async function openUp() {
  if (ajar() || G.busy) return; if (W.held) hangUp(); play('latch', { at: [-.3, 1, 0], g: .8 }); play('door_open', { at: [0, 1, 0], g: .8 }); W.doorTo = 1.5; W.T.spill = .9; go('open', 1); await wait(1.7); if (ajar() && !V.on) caption('(Rain. Nobody.)', '', 2.4, 2)
}
on.shut = async () => { if (!ajar()) return; W.doorTo = 0; W.T.spill = 0; play('door_open', { at: [0, 1, 0], g: .6, rate: 1.25 }); await wait(.75); play('latch', { at: [0, 1, 0], g: 1 }); buzz(18); if (!isOut() && !G.opened && rig.at === 'open') go('door', .7); await wait(2.2); if (W.bolt > .5 && !ajar() && !G.opened && !G.boltTold) { G.boltTold = true; caption('(The bolt is still back.)', '', 2.6, 2) } }
on.locked = part => { if (part === 'bolt') { if (!G.talking) caption(G.siege ? '(Footsteps outside. I hold the bolt shut.)' : '(Not yet.)', '', 2); return } caption(W.bolt > .5 ? '(Your hand will not turn it.)' : '(The bolt is across.)', '', 2, 2) }
export function swing() { G.opened = true; showMark(false); if (G.lifted) putBack(); G.busy = true; G.ringing = false; W.creep = 0; untip(); if (W.held) hangUp(); if (!ajar()) { play('latch', { at: [-.3, 1, 0], g: 1 }); play('door_open', { at: [0, 1, 0], g: 1 }) } hush(.25, .2) }
export const face2door = () => { if (rig.at === 'low') go('lockLee', .6).then(() => turnTo(0, 1.4, -.5, 1.6)); else if (['door', 'open'].includes(rig.at)) turnTo(0, 1.4, -.5, 1.6); else go('away', 1.5) }
async function itComesIn(slid) {
  if (G.opened || G.busy) return; swing(); G.slid = slid; if (slid) { W.corrF = .03; await wait(.2); face2door() } else if (!['door', 'open'].includes(rig.at)) go('open', 1.1); await wait(.35); V.inside = true; W.doorTo = 1.5; W.T.spill = slid ? .06 : .7; W.T.lamp = .35; W.corrF = slid ? .5 : .7; dread(.4, .8); await wait(1.5); play('drip', { at: [0, .1, -.6], g: .8 }); caption('(Nobody.)', '', 1.6, 2); await wait(1.7); await appear(); await wait(.9)
  play('h_thank', { at: [0, 1.5, -.5], g: 1.7, wet: .5 }); caption('Thank you, Lee.', 'Ravi', 2.6); await wait(1.7); await enter(); wrongRavi()
}
/** One blink of the corridor light, and he is standing where nobody was. */
async function appear() { play('buzz', { at: [0, 2.7, -1.7], g: .7 }); W.corrF = .02; W.T.spill = .1; if (W.torch) W.torchF = 0; await wait(.32); V.away = V.inside = false; V.back = 0; V.on = true; V.kind = 'it'; V.x = V.tx = -.02; W.T.spill = .5; dread(.8, .1); buzz([20, 30, 60]); buzzHall() }
/** The corridor light fails for a blink at a time. After each blink he is closer, and he has not moved. */
async function buzzHall() { let z = -1.02; V.z = z; for (let i = 0; i < 26 && G.phase !== 'end'; i++) { if (i % 6 === 5) { W.corrF = .02; play('buzz', { at: [0, 2.7, -1.7], g: .5 }); await wait(.13); V.z = z = min(-.40, z + .16); await wait(.09) } W.corrF = .5 + random() * .12; await wait(.10 + random() * .12) } }
async function enter() { W.corrF = .2; for (let i = 0; i < 2; i++) { play('boot' + i, { at: [0, .1, -.4 + i * .5], g: 1.2 }); await wait(.5) } eyes(1, .75); for (let i = 0, z = V.z ?? -.6; i < 40; i++) { V.z = z + i * .03; await wait(.02) } V.z = undefined; leave(); W.corrF = 1; W.torchF = 1; await boots2bed('(Boots. Past you, and on.)', '(Ravi’s bed takes a weight.)') }
export async function boots2bed(a, b) { caption(a, '', 2, 2); for (let i = 0; i < 4; i++) { play('boot' + i % 3, { at: [.2 + i * .32, .1, .6 + i * .55], g: 1.1 - i * .1 }); await wait(.52) } play('bed', { at: RBED, g: 1 }); caption(b, '', 1.9, 2); await wait(1.7); play('sleep1', { at: RBED, g: .9 }); await wait(1.5) }
export async function raviComesIn() {
  if (G.opened || G.busy) return; swing(); let out = isOut(); if (!out && !['door', 'open'].includes(rig.at)) go('open', 1.1); await wait(.4); V.down = 0; fig.ravi.warm = .34; W.corrF = .5; W.doorTo = 1.5; W.T.spill = .6; if (out) { V.tx = V.x; V.face = 1.4; if (abs(rig.p.x - V.x) > 3) { go('d44', clamp(abs(rig.p.x) * .28, 1, 3.4)); await until(() => rig.t >= 1, 4) } V.face = rig.p.x > V.x ? 1.4 : -1.4 } let near_ = out && abs(rig.p.x - V.x) < 1.3, [x, z] = out ? [V.x, -1.15] : [0, -.72]; await wait(.7); turnTo(x - .12, .42, near_ ? z + .2 : z, 1.7); await wait(1.5); turnTo(x + (out ? 0 : .10), near_ ? 1.42 : 1.32, near_ ? z + .26 : z, 1.5); await wait(.8); await tell('wasravi', .1)
  // Back through the threshold together. Keep the door open until his boots clear it.
  if (out || rig.at !== 'open') await go('open',1.3)
  arrive('ravi',0); V.face=0
  const sleeve = point(.08,1.04,0)
  W.T.spill=.32; W.corrF=.28
  turnTo(0,1.28,0,1.4)
  play('drag',{at:[0,.1,-.3],g:.8})
  for(let i=0;i<=48;i++){
    const t=i/48
    V.z=-.72+1.47*(t*t*(3-2*t))
    V.x=V.tx=.06*sin(t*6.28)
    sleeve.set(V.x+.08, 1.08+.04*sin(t*6.28), V.z+.14)
    if(i===25) {play('blanket',{at:[0,1,.2],g:.8}); touch(sleeve,'grip','m',1.25); buzz(20)}
    if(i===30) {tell('pulled',.5); rig.shake=.17}
    if(i===40) eyes(1,.55)
    await wait(.045)
  }
  await wait(.22)
  V.z=undefined
   play('door_open', { at: [0, 1, 0], g: .7, rate: 1.2 }); leave(); W.doorTo = 0; W.T.spill = 0; await wait(1.8); play('bolt_clack', { at: [-.38, 1.1, .05], g: 1 }); W.bolt = 0; W.T.lamp = 1.5; await wait(1)
  play('ring', { at: PHONE, g: .6 }); await tell('secondlater', .6); twoOfUs()
}

// ---- the wrong side of the door ----------------------------------------------------
/** He was still outside when it came. It goes in, it bolts the door, and it has his voice. */
export async function caught() {
  if (G.opened || G.busy) return; G.opened = G.busy = G.siege = true; showMark(false); untip(); W.creep = 0; G.ringing = false; if (W.held) hangUp(); let x = V.x
  play('buzz', { at: [x, 2.7, -1.7], g: .9 }); W.corrF = W.midF = W.farF = .02; V.inside = true; hush(.3, .1); buzz([20, 30, 60]); dread(.7, .2); rig.shake = .5; await wait(.5)
  caption('(Boots. Past you, and in.)', '', 2.4, 2); for (let i = 0, a = min(x, rig.p.x - .6); i < 5; i++) { play('boot' + i % 3, { at: [a + (0 - a) * i / 4, .1, i < 4 ? -.95 : .5], g: 1.15 }); await wait(.5) }
  W.doorTo = 0; W.T.spill = 0; play('door_open', { at: [0, 1, -.1], g: 1, rate: 1.3 }); await wait(.55); play('latch', { at: [0, 1, -.1], g: 1.3 }); rig.shake = .4; leave(); go('shut', max(1, min(3.2, abs(rig.p.x) * .3))); await wait(.7); play('bolt_move', { at: [-.38, 1.15, 0], via: 'out', g: 1.6 }); await wait(.35); play('bolt_clack', { at: [-.38, 1.15, 0], via: 'out', g: 2 }); caption('(The bolt, from the inside.)', '', 2.8, 2); W.bolt = 0; buzz(30); dread(.15, 1)
  await until(() => rig.t >= 1, 4); for (let v of [.3, .05, .5, .1, .62]) { W.corrF = v; await wait(.09) } hush(1, 2); G.knocks = []; G.shutOut = true
  const mine = async secs => { let n = G.outs || 0; await until(() => (G.outs || 0) > n, secs); if ((G.outs || 0) === n) { caption('(Your hand does it anyway.)', '', 2.2, 2); for (let i = 0; i < 3; i++) { play('knock_me', { at: [0, 1.3, -.1], g: 1 }); W.rattle = .12; buzz(14); await wait(.42) } } await wait(1.5) }
  const inside = async (n, z, who = 'Inside') => { let h = await speak(n, who, { at: [.1, 1.5, z], via: 'out', g: 2.1 }, .3); await wait(h.len + .4) }
  await mine(7); await inside('y_nobody', .4, 'Your voice, inside'); await mine(6); await inside('present', .5, 'Your voice, inside'); await wait(.9)
  for (let i = 0; i < 4; i++) { play('boot' + i % 3, { at: [.4 + i * .4, .1, .8 + i * .5], via: 'out', g: 1.2 }); await wait(.5) } play('bed', { at: RBED, via: 'out', g: 2 }); caption('(Somebody gets into your bed.)', '', 2.6, 2); await wait(2.2); W.corrF = .05; await wait(.1); W.corrF = .4; await wait(.12); G.shutOut = false; await eyes(1, .5); W.corrF = 1; allPresent('caught')
}

// ---- every frame -------------------------------------------------------------------
let creepSnd = 0, wasOut = false
export function stepDoor(dt) {
  if (W.creep && !G.opened) {
    if (G.bolting) { if (W.bolt < .02) { W.creep = 0 } }
    else if (G.pressing) { G.held = (G.held || 0) + dt; if (G.held > 2.4) { G.held = 0; W.creep = 0; shove(.9) } }
    else { let slip = sin(clock.now * 5.1) + sin(clock.now * 8.3) > -.5 ? 1.45 : .1; if (['book', 'gap'].includes(rig.at)) slip *= .5   // it waits for him to finish, a little
      W.bolt = min(W.creepCap, W.bolt + W.creep * slip * dt); if (W.bolt > W.creepWarn) { W.creepWarn = 2; caption('(The bolt is nearly out.)', '', 3, 2); play('bolt_clack', { at: [-.38, 1.15, .02], g: .7, rate: .8, ref: 1.8 }); buzz(20) } if (clock.now > creepSnd) { creepSnd = clock.now + 1.6; play('bolt_creep', { at: [-.38, 1.15, .02], g: 1.1, ref: 1.8 }) } if (W.creepCap < 1 && W.bolt >= W.creepCap) { W.creep = 0; play('bolt_clack', { at: [-.38, 1.15, .02], g: .8, ref: 1.8 }) } if (W.bolt >= 1) { W.creep = 0; play('bolt_clack', { at: [-.38, 1.15, .02], g: 1.2, ref: 2 }); G.reveal ? comeUp(true) : itComesIn(true) } }
  }
  // his whole weight on the wood walks the bolt home again
  if (G.siege && G.pressing && !G.bolting && !G.opened && W.bolt > 0 && W.bolt < 1) { W.bolt = max(0, W.bolt - .15 * dt); if (!W.bolt) { W.creep = 0; play('bolt_clack', { at: [-.38, 1.15, .02], g: .9, ref: 1.8 }); buzz(22) } }
  if (G.waiting && (G.pressing || G.bolting)) G.heldOut = (G.heldOut || 0) + dt
  let o = isOut() && rig.t > .5; if (o !== wasOut) { wasOut = o; level('rainOut', o ? 3 : 1, .5) }
  if (o && V.on && G.siege && !G.opened && !G.busy && !G.reveal && V.x > rig.p.x - (G.real === 'range' ? 1.1 : 1.6) && V.x < rig.p.x + 1.2) G.real === 'range' ? caught() : raviComesIn()
  // each tube dies as he passes under it
  if (V.on && G.siege && G.real === 'range' && !G.busy && !G.reveal) { if (V.x > -10.4 && V.x < -6 && W.farF > .9) dim('farF'); if (V.x > -5 && V.x < 0 && W.midF > .9) dim('midF') }
  if (G.phase === 'night') W.T.amb = ['low', 'lockLee', 'lockRavi'].includes(rig.at) ? rig.at === 'low' ? 3.4 : 2.2 : 1   // eyes get used to the inside of a locker
  rig.breath += ((G.pressing ? .35 : G.siege ? 1.9 : 1) * (saved.sway ? 1 : .15) - rig.breath) * .02
}
