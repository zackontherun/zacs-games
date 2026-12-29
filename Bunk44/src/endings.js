// Five mornings. Each is played, not told, and the book is only signed afterwards.
import { U, obj } from './gfx'
import { W, V as V3, book, pages, fig } from './world'
import * as paper from './paper'
import { rig, reset as resetRig, turnTo, go, smooth } from './rig'
import { play, line, level, dread, hush } from './audio'
import { wait, until } from './clock'
import { G, saved, save, ENDINGS } from './state'
import { memory, caption, tip, untip, titleCard, eyes, showMark } from './ui'
import { newRoll, resetTouch, penHold, penRest, hangUp, touch, buzz } from './touch'
import { V, leave as visitorGone } from './visitor'
import { speak, tell, you, sergeant, sleepingBreath, holdBreath, later, RBED } from './speech'
import { H, show, pose, warm, loadHutNow, bareWrist } from './hut'
import { E, leave as leaveHut } from './evening'
import { fist, lay } from './match'
import { wake } from './men'
import { glare } from './reveal'
import { swing, boots2bed } from './door'
import { beds, hover, openTo, face } from './story'
const { random, max, PI } = Math

// ---- light ------------------------------------------------------------------
function dawn() { W.dawn = 1; Object.assign(W.T, { lamp: 0, corr: 2.1, moon: 2.3, tube: .10, spill: 0, amb: 2 }); Object.assign(W.L, W.T); W.doorTo = W.door = 0; W.fan = 1; W.bolt = 0; W.corrF = 1; W.minutes = 360; W.creep = 0; G.still = false; G.siege = false; G.ringing = false; U.hut.value = 0; W.torch = false; glare.on = false; wake(false); visitorGone(); hush(.35, 1); level('night', .3); dread(0) }
/** The range hut again, behind closed eyes. night: the same hour. Otherwise first light. */
async function hutAt(station, night, how) {
  if (!H.ok && !await Promise.race([loadHutNow(), wait(8)])) return false
  for (let k in E) if (typeof E[k] !== 'function') delete E[k]; let phase = G.phase; G.phase = 'hut'; hushAll(); warm(); show(true)
  Object.assign(H, { extra: false, near: false, box: false, flame: 0, flameTo: 0, stick: 0, ember: 0, emberTo: 0, beam: 0, beamTo: 0, rain: night ? 1 : 0, handset: !!night, torch: false, morning: !night, expo: night ? 3.4 : 2.2 }); pose(how); W.dawn = night ? 0 : 1; W.tubeF = 1; Object.assign(W.T, night ? { lamp: 0, corr: 0, moon: .8, tube: 0, spill: .5, amb: 1.6 } : { lamp: 0, corr: 0, moon: 1.5, tube: 0, spill: 0, amb: 2 }); Object.assign(W.L, W.T); resetRig(station)
  rig.onStep = () => H.on && play('mud' + (E.step = ((E.step || 0) + 1) % 3), { at: [rig.p.x, .05, rig.p.z], g: .5 })
  return () => { leaveHut(); G.phase = phase }
}
const hushAll = () => { level('fan', 0, .1); level('rain', .08, .4); level('rainOut', 0, .1); level('zinc', 0, .1); level('night', .5, .5) }

// ---- his hand -----------------------------------------------------------------
/** He turns it over and opens it. The other match is as long as yours. wrist: where it is, arm: which way the forearm runs back. */
async function openFist(wrist, arm, bare) {
  const at = V3(...wrist), back = V3(...arm).normalize(), top = V3(0, 1, 0); top.addScaledVector(back, -top.dot(back)).normalize()
  const turn = a => { fist.arm.copy(back); fist.at.copy(at).addScaledVector(back, -.018); fist.up.copy(top).applyAxisAngle(back, a) }
  Object.assign(fist, { on: true, k: 1, open: 0, bare, hold: null, pull: [-.9, -.9], show: [false, false] }); turn(0); await wait(1.4); play('cloth', { at: wrist, g: .5 })
  for (let k = 1; k <= 26; k++) { turn(PI * .94 * smooth(k / 26)); await wait(.03) } await wait(.35); fist.show = [true, false]; for (let k = 1; k <= 30; k++) { fist.open = k / 30; await wait(.03) } buzz(12); await wait(.8)
}

// ---- 1. all present --------------------------------------------------------------
/** Sergeant opens the door on eight men and an empty stretch of floor. */
export async function allPresent(how) {
  if (how !== 'caught') {
    if (G.opened) return; swing(); W.corrF = .5; go('open', 1.2); await wait(how === 'early' ? 1.4 : .4); W.doorTo = 1.5; play('door_open', { at: [0, 1, 0], g: .9 }); Object.assign(glare, { on: true, x: .34, y: 1.44, z: -.62 }); W.T.spill = 1.6; hush(.2, .2); buzz(24); await wait(1.7)
    fig.it.on = true; Object.assign(fig.it, { x: -.20, z: -.86, yaw: 0, lit: .9 }); await you('y_yes', .5)
    for (let i = 0; i <= 50; i++) { glare.x = .34 - .72 * smooth(i / 50); W.T.spill = 1.6 - .5 * smooth(i / 50); await wait(.03) } caption('(The torch goes over you. It does not stop.)', '', 3, 2); await wait(2.4)
    await sergeant('s_out', [.2, 1.6, -.4], .4); glare.on = false; W.T.spill = .2; await wait(.7); eyes(1, 1.1); await wait(.5); fig.it.on = false; await boots2bed('(Boots. Past you, and on.)', '(Your bed takes a weight.)'); play('door_open', { at: [0, 1, 0], g: .7, rate: 1.2 }); await wait(1.2)
  }
  await memory(how === 'caught' ? 'The bolt slid home from inside. Someone had taken my bunk.' :
    'Sergeant counted eight men. He looked straight through me.', 4)
  await titleCard('THE RANGE', 'One blink. I was back at the hut, beside the field phone.', 3.2)
  const back = await hutAt('hutphone', true, G.real === 'range' ? 'slump' : ''); if (back) {
    level('zinc', .8, 1); level('rain', .6, 1); await eyes(0, 2.2); await wait(.8); E.receiver = true; E.lifted = false; later(2.2, () => { if (E.receiver) tip('Ring the bunk', 8) }); await until(() => E.lifted, 13); E.receiver = false; untip()
    touch(V3(.44, 1.5, 1.38), 'grip', 'm', 1.1, V3(0, 1, .2)); play('pick', { at: [.42, 1.5, 1.42], g: 1 }); H.handset = false; await wait(1.2); line('ring'); caption('(It rings.)', '', 2.2, 2); await wait(3.1); line('open'); await wait(.5)
    const over = async (n, who) => { let h = await speak(n, who, { via: 'phone', g: 1.15 }, .4); await wait(h.len + .5) }
    if (G.answered && !G.calledRange) await over('y_hello', 'Phone, in your voice')
    await you('y_itsme', .9)
    hush(.3, .3)
    await over(G.answered ? 'y_wrong' : 'present', 'Phone, in your voice'); line('tone'); await wait(1.8); line(null)
    if (G.real === 'range') { turnTo(.40, .45, 1.0, .9); await wait(1.4); await memory('Ravi moved over to make room.', 3.6) } else await memory('Nobody came out to look.', 3.4)
    await eyes(1, 1.6); back()
  }
  finish('present')
}

// ---- 2. the wrong Ravi -------------------------------------------------------------
export async function wrongRavi() { if (U.shut.value < .9) await eyes(1, 1); await found(true); finish('wrong') }
/** Where he was all night. The line to the bunk has been open since two in the morning. */
async function found(hand) {
  const back = await hutAt('back', false, 'slump'); if (!back) return
  play('koel', { at: [6, 5, -14], g: .5, ref: 5 }); await eyes(0, 2.4); await wait(1.2); await go('found', 3.2); await wait(1)
  E.receiver = true; E.lifted = false; play('crackle', { at: [.45, .2, 1], g: .5 }); later(4, () => { if (E.receiver && !E.lifted) tip('The receiver is still in his hand', 7) }); await until(() => E.lifted, 12); E.receiver = false; untip()
  touch(V3(.47, .24, .98), 'grip', 'm', 3.2, V3(0, 1, .3)); play('cloth', { g: .4 }); await wait(1.0); play('crackle', { via: 'phone', g: .4 }); await wait(.8); play('present', { via: 'phone', g: 1.1 }); caption('Present, Sergeant.', 'Phone, in your voice', 2.8); await wait(2.6); line('tone'); await wait(1.1); line(null)
  if (hand) { bareWrist('slump', true); const open = openFist([.117, .112, 1.107], [.62, .42, .62]); go('otherhand', 1.6); await memory('His other hand was shut.', 2.6); await open; await memory('His match was as long as mine. He’d made sure I got away first.', 4.8)
    await memory('I’d let something else sleep in his bed.', 3.8) }
  await eyes(1, 1.8); fist.on = false; fist.k = 0; bareWrist('slump', false); back()
}

// ---- 3. nobody went looking ------------------------------------------------------------
export async function nobodyLooked() {
  if (G.opened || G.ended) return; G.opened = G.busy = true; G.ringing = false; if (W.held) hangUp(); await eyes(1, 2); await wait(.8); await found(false)
  await memory('I’d kept the door shut until daylight. Nobody went to the range until morning.', 5)
  // twenty-eight months later the same phone rings, at the same time
  await titleCard('1998', 'They sent me back to Tekong as a sergeant. My last night in camp.', 4.4); W.dawn = 0; W.T.lamp = 1.5; Object.assign(W.T, { corr: 1, moon: .9, tube: 0, spill: 0, amb: 1 }); Object.assign(W.L, W.T); W.bolt = 0; W.minutes = 118; face('p_calendar', 1); beds('bare'); obj.kitbag.visible = false; lay(''); U.hut.value = 1; U.hutman.value = .6; pages([paper.blank()[0]]); G.phase = 'epilogue'; resetRig('desk'); hush(.8, 1); level('fan', 1, .5); level('rain', 0, .1); level('rainOut', 0, .1)
  await eyes(0, 2); await wait(1.6); G.ringing = true; G.watch = 'lift'; later(5, () => { if (G.watch === 'lift') tip('Lift the receiver', 7) }); await until(() => W.held, 16); G.ringing = false; G.watch = ''; untip(); if (W.held) { line('open'); await wait(1.1); const on_ = async (n, gap) => { let h = await speak(n, 'Phone', { via: 'phone', g: 1.1 }, gap); await wait(h.len + gap) }; await on_('p_lee', 1.6); await on_('p_said', .9) } else await wait(1)
  await eyes(1, 1.4); if (W.held) hangUp(); face('p_calendar', 0); finish('nobody')
}

// ---- 4. two of us -------------------------------------------------------------------------
/** You opened it for the right one, and never told anybody. The other one kept his name. */
export async function twoOfUs() {
  if (U.shut.value < .9) await eyes(1, 1); await parade(); await sergeant('s_lee', AT); await you('present', .6); await sergeant('s_ravi', AT, .3)
  const say = (at, g) => play('r_ravi', { at, g, wet: .5, ref: 1.4 }); say(RBED, 1.5); caption('Present, Sergeant.', 'Ravi', 2.2); await wait(1.5); say([-.1, 1.5, .5], 1.7); caption('Present, Sergeant.', 'Ravi, behind you', 2.4); buzz([16, 60, 16]); dread(.3, .3); await wait(1.2); if (!rig.grab) turnTo(.9, .9, 1.6, .9); await wait(1.4)
  G.expect = 5; penHold(); hover(5); later(3, () => { if (G.expect === 5) tip('Tick the box', 6) }); await until(() => G.done === 5, 12); untip(); G.expect = -1; penRest(); await wait(.8); await memory('Sergeant looked up. He looked at his book. He wrote eight.', 4)
  await memory('Ravi was back. Last night’s false tick was still in the book.', 4.5)
  G.ringing = true; await wait(5.2); await eyes(1, 1.8); G.ringing = false; W.ring = 0; finish('two')
}
const AT = [.3, 1.65, 3.6]
async function parade() {
  dawn(); G.phase = 'last'; G.done = G.expect = -1; G.bare = true; beds('shape'); G.shape = false; G.breath = true; sleepingBreath(RBED, 1, () => G.phase === 'last')
  pages([newRoll([1, 1, 1, 1, 1, 0, 1, 1], true), paper.blank()[0]]); openTo(); penRest(); resetRig('book'); play('koel', { at: [2, 4, 14], g: .5, ref: 5 }); await wait(1); await eyes(0, 2.4); await wait(1)
}

// ---- 5. strength seven ------------------------------------------------------------------------
export async function strengthSeven() {
  if (G.opened) return; const range = G.real === 'range'; swing(); if (!['door', 'open'].includes(rig.at)) await go('open', 1.4); else go('open', .9); W.corrF = .8; W.doorTo = 1.5; Object.assign(glare, { on: true, x: .16, y: 1.46, z: -.66 }); W.T.spill = 1.7; hush(.6, .3); await wait(1.4)
  const at = [.2, 1.6, -.4]
  if (range) { await sergeant('s_seven', at, .5); await sergeant('x_who', at, .6); await tell('truth', .4); await you('y_name', .7); await sergeant('x_go', at, .3) } else { fig.ravi.on = true; Object.assign(fig.ravi, { x: -.24, z: -.62, yaw: 0, y: -.42, rz: .2, warm: .34 }); turnTo(-.24, .62, -.62, 1.2); await wait(1.2); await you('y_ravi', .7); await sergeant('s_seven', at, .5); await tell('truth', .5) }
  play('buzz', { at: [0, 3, 3.7], g: .6 }); W.T.tube = .95; for (let v of [.3, 1, .2]) { W.tubeF = v; await wait(.09) } W.tubeF = 1; glare.on = false; for (let i = 0; i < 8; i++) play('boot' + i % 3, { at: [-1 + random() * 2, .1, 2 + random() * 3], g: .7, delay: .3 + i * .17 }); await wait(1.4); await eyes(1, 1.5); fig.ravi.on = false; W.T.tube = 0; W.doorTo = W.door = 0
  await titleCard('0600', range ? 'They carried him in at twenty to four.' : 'They let him sleep in his own bed.', 3.2)
  await parade(); G.phase = 'epilogue'; resetRig('bed'); rig.pitch += .04; await wait(.6); go('bedside', 2.4); await openFist([1.60, .80, 2.57], [.88, -.40, -.16], true); let h = await speak('e_long', 'Ravi', { at: RBED, g: 1.7, wet: .35, ref: 1.3 }, .3); await wait(h.len + 1.1)
  await memory('I asked him why he’d let me go first.', 3.2); h = await speak('e_why', 'Ravi', { at: RBED, g: 1.7, wet: .35, ref: 1.3 }, .3); await wait(h.len + 1.6)
  hush(.05, .1); G.breath = false; V.x = 0; await memory('Sergeant made me read the corrected count to the search party.', 4.2)
  await memory('Seven at lights out. Eight only when Ravi came back.', 4.3)
  await eyes(1, 1.4); fist.on = fist.bare = false; fist.k = 0; finish('seven')
}

// ---- the account --------------------------------------------------------------------------------
const LOG = {
  present: ['All present', ['0252  Lee accounted for.', '0600  Strength 8. Present 8.', 'I rang the bunk. I answered.']],
  wrong: ['The wrong Ravi', ['0251  He came in and lay down.', '0600  Strength 8. Present 8.', '0640  Found him at the range.']],
  nobody: ['Nobody went looking', ['0600  Door still bolted.', '0640  Found him at the range.', 'I wrote “All asleep”.']],
  two: ['Two of us', ['0251  Opened. It was Ravi.', '0600  Called him. Two answered.', 'We don’t pick up any more.']],
  seven: ['Strength seven', ['0252  Strength 7. One missing.', 'Confined two weeks. Both of us.', 'We count the beds first.']]
}
const SUNDAY = {
  present: () => ['On Sunday I stood outside his mum’s flat.', 'She called my name. From inside, I heard myself answer.'],
  wrong: () => ['On Sunday his mum rang. “Thanks for bringing Ravi home.”', 'Through the phone I heard it again. “Thank you, Lee.”'],
  nobody: () => ['I had taken the birthday card home to his mum.', 'She asked when he’d last called. I knew the exact minute.'],
  two: () => ['On Sunday we ate in her kitchen. The phone rang all through lunch.', 'When she got up, we both grabbed her wrist.'],
  seven: () => ['We missed the birthday. His mum brought the cake to the camp gate.', 'He lit the candle with his match. I’ve still got mine.']
}
let title = () => {}
export const setTitle = f => { title = f }
async function finish(id) {
  if (G.ended) return; G.ended = G.busy = true; G.phase = 'end'; saved.resume = null; saved.nights++; if (!saved.found.includes(id)) saved.found.push(id); save(); showMark(false)
  if (U.shut.value < .9) await eyes(1, 1); holdBreath(); dawn(); G.breath = false; beds(id === 'seven' || id === 'two' ? 'shape' : G.bare ? 'bare' : 'cover'); let [c, g] = paper.blank('OCCURRENCES', '29 AUG 96    DUTY RECRUIT: LEE W. M.'); pages([c]); openTo(); let sh = book.sheets[1]; sh.bend(); resetTouch(); resetRig('book'); G.phase = 'end'; later(3.2, () => showMark(true))
  if (id !== 'seven') play('koel', { at: [2, 4, 14], g: .4, ref: 5, delay: 1.5 }); await wait(.6); eyes(0, 2.4); await wait(1.4); let [name, rows] = LOG[id]
  for (let i = 0; i < rows.length; i++) { let x = 60; for (let w of rows[i].split(/(?<=\S)\s+(?=\S)/)) { g.font = '40px blee'; paper.write(g, w, x, 306 + i * 62, 40, 'lee', '#1b2450'); x += g.measureText(w + (/^\d{4}$/.test(w) ? '  ' : ' ')).width; sh.tex.needsUpdate = true; play('write', { at: [1.4, .78, .45], g: .35, rate: .9 + random() * .3 }); await wait(.2 + w.length * .025) } await wait(.5) }
  for (const words of SUNDAY[id]()) await memory(words, max(3.8, words.length / 14))
  await wait(.5); play('clack', { at: [1.4, .78, .5], g: .5 }); buzz(14); g.textAlign = 'center'; paper.write(g, name, 384, 660, name.length > 18 ? 48 : 60, 'form', '#7a2320'); g.textAlign = 'left'; paper.write(g, 'NIGHTS ON RECORD', 56, 800, 24, 'form', '#3b3f45')
  ENDINGS.forEach((e, i) => { let x = 84 + i * 82; g.strokeStyle = 'rgba(40,50,60,.7)'; g.lineWidth = 2.5; g.strokeRect(x - 24, 826, 48, 48); if (saved.found.includes(e)) paper.tick(g, x, 850) }); sh.tex.needsUpdate = true
  paper.write(g, 'P.T.O.', 640, 985, 30, 'form', '#3b3f45'); sh.tex.needsUpdate = true; await wait(1); G.turnable = true; later(7, () => { if (G.turnable) tip('Turn the page', 9999) })
}
export async function again() { play('page', { g: .7 }); untip(); await eyes(1, .8); title(); U.shut.value = 1; eyes(0, 1.2) }
