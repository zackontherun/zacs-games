// Each ending stays with Lee through the consequence, then closes on a separate epilogue.
import { U } from './gfx'
import { W, V as V3, pages, fig } from './world'
import * as paper from './paper'
import { rig, reset as resetRig, turnTo, go, smooth } from './rig'
import { play, line, level, dread, hush } from './audio'
import { clock, wait, until } from './clock'
import { G, saved, save } from './state'
import { memory, caption, tip, untip, titleCard, eyes, showMark } from './ui'
import { lean, newRoll, drawRoll, writeTick, on, penHold, penRest, hangUp, touch, buzz } from './touch'
import { V, leave as visitorGone } from './visitor'
import { speak, tell, you, sergeant, sleepingBreath, holdBreath, later, RBED } from './speech'
import { H, show, pose, warm, loadHutNow, bareWrist } from './hut'
import { E, TREES, answers, endSearch, steadyRavi, leave as leaveHut } from './evening'
import { fist } from './match'
import { drop } from './hand'
import { wake } from './men'
import { glare } from './reveal'
import { swing, boots2bed } from './door'
import { beds, hover, openTo, takeLeesPlace } from './story'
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
  for (let k = 1; k <= 26; k++) { turn(PI * .94 * smooth(k / 26)); await wait(.03) }
  await wait(.35)
  fist.show = [true, false]
  G.checkHand = true; G.openingHand = false
  tip(saved.assist ? 'Tap his fist to see what he kept' : 'Hold his fist to see what he kept', Infinity)
  let last = clock.now
  while (fist.open < 1) {
    await wait(.025)
    const dt = clock.now-last
    last = clock.now
    if (G.openingHand) {
      const before = fist.open
      fist.open = Math.min(1, before+dt*.65)
      if (before < .5 && fist.open >= .5) { buzz(14); play('cloth',{at:wrist,g:.65}) }
    }
  }
  G.checkHand = G.openingHand = false; untip(); drop(); await wait(.8)
}

// ---- 1. all present --------------------------------------------------------------
/** Sergeant opens the door on eight men and an empty stretch of floor. */
export async function allPresent(how) {
  if (how !== 'caught') {
    if (G.opened) return; swing(); W.corrF = .5; go('open', 1.2); await wait(how === 'early' ? 1.4 : .4); W.doorTo = 1.5; play('door_open', { at: [0, 1, 0], g: .9 }); Object.assign(glare, { on: true, x: .34, y: 1.44, z: -.62 }); W.T.spill = 1.6; hush(.2, .2); buzz(24); await wait(1.7)
    fig.it.on = true; Object.assign(fig.it, { x: -.20, z: -.86, yaw: 0, lit: .9 }); await you('y_yes', .5)
    for (let i = 0; i <= 50; i++) { glare.x = .34 - .72 * smooth(i / 50); W.T.spill = 1.6 - .5 * smooth(i / 50); await wait(.03) } caption('(The torch goes over you. It does not stop.)', '', 3, 2); await wait(2.4)
    glare.on = false; W.T.spill = .2; await wait(.7); eyes(1, 1.1); await wait(.5); fig.it.on = false; await boots2bed('(Boots. Past you, and on.)', '(Your bed takes a weight.)'); play('door_open', { at: [0, 1, 0], g: .7, rate: 1.2 }); await wait(1.2)
  }
  // Stay on Lee's side of the door. We hear the roll call he can no longer answer.
  await wait(.45)
  W.doorTo = 0
  W.T.spill = 0
  W.T.lamp = .7
  const outside = how === 'caught'
  G.lockedOutside = outside
  if (!outside) {
    takeLeesPlace()
    W.T.tube = .22; W.tubeF = 1
    await eyes(0, 1.1)
    await go('turn', 1.45)
    turnTo(1.95, 1.6, 2.55, 1.4)
  } else {
    await eyes(0, 1)
  }
  await memory(outside ? 'I pounded on the door until my hands hurt. Inside, Sergeant started counting.' :
    'Sergeant stepped past me. He opened my book and started calling names.', 4.1)
  const bed = [2.24,1.66,2.55]
  if (!outside) {
    play('blanket', {at:bed, g:1, ref:2})
    await go('upper', 1.6)
    await memory('I held my breath. My blanket kept moving.', 3.1)
  }
  await sergeant('s_lee', [.2,1.6,.65], .2)
  G.answerNow = true
  tip(outside ? 'Tap to call out to Sergeant' : 'Tap to answer your name', 5)
  await until(() => G.triedAnswer, 5)
  G.answerNow = false; untip()
  G.stolenAt = clock.now
  play('bed2', {at:bed, g:1.2})
  await wait(.28)
  play('present', {at:bed, g:1.8, ref:2, wet:.45})
  caption('Present, Sergeant.', outside ? 'Your voice, inside Bunk 44' : 'Your voice, from the top bunk', 2.6, 0)
  buzz([18,60,20])
  await wait(2.8)
  if (G.triedAnswer) await you('y_yes', .35)
  await sergeant('s_lim', [.2,1.6,.65], .2)
  play('r_lim', {at:[-1.95,1.5,5.55], g:1.6, ref:3})
  caption('Present, Sergeant.', 'Lim', 2)
  await wait(2.4)
  play('tick', {at:[1.46,.78,.45], g:1.3, ref:3})
  await memory(G.triedAnswer ? 'I shouted until my throat hurt. He’d already moved on to Lim.' :
    'I never opened my mouth. He ticked my name anyway.', 4)
  await eyes(1, 1.2)
  finish('present')
}

// ---- 2. the wrong Ravi -------------------------------------------------------------
export async function wrongRavi() { if (U.shut.value < .9) await eyes(1, 1); await found(true); finish('wrong') }
/** Where he was all night. The line to the bunk has been open since the night before. */
async function found(hand) {
  await memory(hand ? 'At dawn I checked the bed. The uniform was there. Nobody in it.' :
    'At dawn I let Sergeant in. I showed him where the count was wrong.', 4.5)
  await memory(hand ? 'I told Sergeant about the drain. He sent me to lead the search.' :
    'Sergeant gave me a stretcher and told me to show him the way.', 4)
  for (let i=0;i<5;i++) play('mud'+i%3,{via:'head',delay:i*.39,g:.5})
  await titleCard('0640', 'Firing range · Search party. We followed the drag marks from the drain to the hut.', 4.6)
  const back = await hutAt('back', false, 'slump')
  if (!back) { await memory('We found Ravi under the field phone. We were too late.', 4); return }
  play('koel', { at: [6, 5, -14], g: .5, ref: 5 }); await eyes(0, 2.4); await wait(1.2); await go('found', 3.2); await wait(1)
  E.receiver = true; E.lifted = false; play('crackle', { at: [.45, .2, 1], g: .5 }); later(4, () => { if (E.receiver && !E.lifted) tip('Tap the receiver in Ravi’s hand', 8) }); await until(() => E.lifted, 12); E.receiver = false; untip()
  touch(V3(.47,.24,.98),'grip','m',2.8,V3(0,1,.3))
  play('cloth',{g:.4})
  await wait(.9)
  play('crackle',{via:'phone',g:.35})
  await memory('The line was still open. I could hear our fan turning in Bunk 44.', 4.2)
  await memory('The medic checked Ravi’s wrist. Then he took off his beret.', 4.3)
  if (G.found.has('p_birthday')) await memory('I kept seeing that line in his card. Home on Sunday. I promise.', 4.4)
  if (hand) { bareWrist('slump', true); const open = openFist([.117, .112, 1.107], [.62, .42, .62]); go('otherhand', 1.6); await memory('His other hand was shut.', 2.6); await open; await memory('His match was as long as mine. He’d made sure I got away first.', 4.8)
    await memory('I’d let something else sleep in his bed.', 3.8) }
  await eyes(1, 1.8); fist.on = false; fist.k = 0; bareWrist('slump', false); back()
}

// ---- 3. nobody went looking ------------------------------------------------------------
export async function nobodyLooked() {
  if (G.opened || G.ended) return; G.opened = G.busy = true; G.ringing = false; if (W.held) hangUp(); await eyes(1, 2); await wait(.8); await found(false)
  await memory('I’d spent the night keeping something out. Ravi had spent it waiting for me.', 4.6)
  finish('nobody')
}

// ---- 4. two of us -------------------------------------------------------------------------
/** You opened it for the right one, and never told anybody. The other one kept his name. */
export async function twoOfUs() {
  if (U.shut.value < .9) await eyes(1, 1); await titleCard('0600','Bunk 44 · First parade. I’d got Ravi into bed. His tick was still in the book.',4.3); await parade(); await sergeant('s_lee', AT); await you('present', .6); await sergeant('s_ravi', AT, .3)
  const say = (at, g) => play('r_ravi', { at, g, wet: .5, ref: 1.4 }); say(RBED, 1.5); caption('Present, Sergeant.', 'Ravi', 2.2); await wait(1.5); say([-.1, 1.5, .5], 1.7); caption('Present, Sergeant.', 'Ravi, behind you', 2.4); buzz([16, 60, 16]); dread(.3, .3); await wait(1.2); if (!rig.grab) turnTo(.9, .9, 1.6, .9); await wait(1.4)
  // Morning echoes last parade. Lee can challenge the second voice, but
  // the entry that let it stay is on yesterday's page.
  G.paradeChoice = true
  showMark(true)
  drawRoll()
  lean(1.1)
  tip('Name to call him again. Box to tick him present.', Infinity)
  await until(() => G.morningAnswer)
  G.paradeChoice = false
  untip(); drawRoll(); go('book', 1.2)
  if (G.morningAnswer === 'ask') {
    await memory('“Sergeant. Call him again.”', 2.2)
    await sergeant('s_ravi', AT, .3)
    turnTo(1.72,.87,.26,1.1)
    await wait(.75)
    play('r_ravi', {at:[1.72,.87,.26], g:1.4, ref:1.6})
    caption('Present, Sergeant.', 'From the phone on its cradle', 2.8, 0)
    await wait(3.05)
    await memory('Sergeant counted our heads instead. Eight.', 3.3)
  } else {
    penHold(); hover(5); await wait(.5); writeTick(5); await wait(.65); penRest()
    await wait(.65)
    play('tick', {at:[1.46,.78,.45],g:1.1,rate:.81})
    for (let i=1;i<=11;i++) { G.secondMark=i/11; drawRoll(); await wait(.035) }
    buzz([16,90,16])
    await memory('I’d only ticked the box once.', 3.6)
  }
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
  return rescueMorning()
}
async function searchParty() {
  await titleCard('2255', 'Firing range · I rode back with the medic. Sergeant had heard Ravi in the trees. He was searching the wrong side.', 4.8)
  const back = await hutAt('bank', true, '')
  if (!back) { await memory('Sergeant found Ravi at the broken plank. The medic took over.', 4); return }
  level('rain',.8,.7); level('fan',0,.2)
  Object.assign(W.T, { moon:.55, spill:.32, amb:1.3 }); H.expo = 2.7
  H.beamAt.set(6.1,.88,-2.1); H.beamAim.set(4.7,.07,-2.25); H.beamTo = 1
  await eyes(0,1.5)
  const voice = await speak('h_lee','In the trees',{at:TREES,ref:6,g:2.3},.3)
  await wait(voice.len+.2)
  await memory('I knew that voice. I tried our signal.', 2.7)
  H.beamAt.set(5.05,.86,-2.1); H.beamAim.set(4.45,.07,-2.25); H.beamTo = .62
  await go('signal',1.4)
  E.count = E.misses = 0; E.signal = true
  tip('Tap three times on the plank to signal Ravi',9999)
  await until(()=>E.count===3)
  E.signal = false; untip()
  await answers()
  await eyes(1,.19)
  endSearch(); pose('fallen'); H.brow = -.8; H.tilt = -.1; H.expo = 3.2
  Object.assign(W.T, { moon:.8, spill:.5, amb:1.6 })
  H.beamAt.set(4.42,-1.22,-1.46); H.beamAim.set(4.02,-.60,-1.78); H.beamTo = 1.6
  eyes(0,.4)
  await go('edge',1.6)
  await you('y_ravi',.4)
  await steadyRavi()
  play('clack',{at:[4,-.3,-1.7],g:.75})
  await memory(E.let ? 'He wouldn’t let go of me again. His mouth hadn’t moved.' : 'Ravi squeezed my hand. His mouth hadn’t moved.', 3.2)
  await carried()
  back()
}
/** They carry him up towards the jeep. Behind them, at an empty drain, somebody makes Lee's promise again. */
async function carried() {
  await eyes(1,.8)
  E.kept?.(); pose(''); H.beamTo = 0; H.expo = 2.9; Object.assign(W.T, { moon:.55, spill:.32, amb:1.3 })
  resetRig('leaving'); H.medicAt.set(6.9,1.45,-1.6); H.medicOn = 2.1
  let walking = true, scrape = null
  // the lamp goes ahead of the stretcher party and swings as he walks
  ;(async () => { for (let t = 0; walking; t += .035) { H.medicAim.set(3.75 + .27*t + .22*Math.sin(t*3.1), 0, -2.3 + .03*t + .13*Math.sin(t*2.2)); await wait(.035) } })()
  ;(async () => { for (let i = 0; walking; i++) { play('mud'+i%3,{at:[rig.p.x-.2,.05,rig.p.z],g:.7}); if (i%2===0) scrape = play('drag',{at:[7.6,.4,-1.4],g:.8,rate:.86,ref:1.6}); await wait(.52) } })()
  caption('Ravi was on the stretcher. He still had hold of my sleeve.', '', 3.4, 0)
  eyes(0,.9); go('leavingOn',4.6)
  await wait(3.7)
  play('h_prom',{at:[4,-.5,-1.78],g:2.1,ref:3})
  caption('I’ll come back.', 'At the drain, in my voice', 2.8, 0)
  await wait(.28)
  // Nobody moves. The rain goes on.
  walking = false; scrape?.stop(.08); rig.dur = rig.t = 1; rig.from = null
  await wait(2.0)
  await eyes(1,.07)
  H.medicOn = H.medic = 0
}
export async function rescueMorning(report) {
  if (report === 'honest') await searchParty()
  G.rescue = report
  await titleCard('0600', report === 'honest' ? 'Bunk 44 · After the medic dressed his leg, Ravi asked to see my match.' :
    report === 'evidence' ? 'Bunk 44 · The search party found Ravi on the track from the range.' :
    G.real === 'range' ? 'Bunk 44 · The search party brought Ravi back in the jeep.' : 'Bunk 44 · The medic dressed Ravi’s leg. He slept in his own bed.', 3.2)
  await parade(); G.phase = 'epilogue'; resetRig('bed'); rig.pitch += .04; await wait(.6); go('bedside', 2.4); await openFist([1.417, .915, 2.61], [.82, -.37, .28], true); let h = await speak('e_long', 'Ravi', { at: RBED, g: 1.7, wet: .35, ref: 1.3 }, .3); await wait(h.len + 1.1)
  await memory('I asked him why he’d let me go first.', 3.2); h = await speak('e_why', 'Ravi', { at: RBED, g: 1.7, wet: .35, ref: 1.3 }, .3); await wait(h.len + 1.6)
  hush(.05, .1); G.breath = false; V.x = 0; await memory('Sergeant made me read both entries out loud.', 4.2)
  await memory('Seven at last parade. Eight only when Ravi came back.', 4.3)
  await eyes(1, 1.4); fist.on = fist.bare = false; fist.k = 0; finish('seven')
}

// ---- the account --------------------------------------------------------------------------------
const accounts = {
  present: ['All present', 'The book still said eight. When Sergeant called my name, the voice in my bed answered first.',
    'On Sunday I stood outside Ravi’s flat. His mum called my name. From inside, I heard myself answer.'],
  wrong: ['The wrong Ravi', 'I opened the door for the voice I knew. The real Ravi died waiting for help at the range.',
    'On Sunday his mum rang to thank me for bringing him home. Behind her I heard it again. “Thank you, Lee.”'],
  nobody: ['Nobody went looking', 'I kept the door shut. I never corrected the count. The search began at first light, too late for Ravi.',
    'I took his birthday card to his mum. She asked if he’d been alone. That was the last time I lied for him.'],
  two: ['Two of us', 'I brought my buddy inside. I left the false tick in the book. At parade, two voices answered to his name.',
    'On Sunday the phone rang halfway through lunch. When his mum reached for it, we both grabbed her wrist.'],
  seven: ['Strength seven', 'I crossed out the lie. Sergeant accounted for seven men and sent help for the eighth. Ravi and I got two weeks’ confinement.',
    'His mum brought cake to the camp gate. Ravi lit the candle with his match. She’d brought me another Milo tin.']
}
let title = () => {}
export const setTitle = f => { title = f }
async function finish(id) {
  if (G.ended) return
  G.ended = G.busy = true
  G.phase = 'end'
  saved.resume = null
  saved.nights++
  if (!saved.found.includes(id)) saved.found.push(id)
  save()
  showMark(false)
  document.querySelector('#glint').hidden = true
  untip()
  if (U.shut.value < .9) await eyes(1,1)
  holdBreath()
  G.breath = G.ringing = false
  hush(0,.65)
  line(null)
  const sheet = document.querySelector('#outcome')
  const [name,account,after] = accounts[id]
  sheet.querySelector('#archive').textContent = 'BUNK 44   /   ENDING   ·   ' + saved.found.length + ' OF 5 FOUND'
  sheet.querySelector('h1').textContent = name
  sheet.querySelector('p').textContent = id === 'present' && G.lockedOutside ? 'I was locked outside. When Sergeant called my name, someone inside answered in my voice.' : id === 'seven' && G.real === 'door' ?
    'I corrected the count and told Sergeant what happened. He found Ravi against our door and called the medic. Two weeks’ confinement for both of us.' : account
  if (id === 'two' && G.morningAnswer === 'ask') sheet.querySelector('p').textContent =
    'I asked Sergeant to call Ravi again. The third answer came from the phone. Last night’s roll still said eight.'
  if (id==='wrong' && G.slid) {
    const why=G.slid==='ajar' ? 'I left the door open.' : G.slid==='unlocked' ? 'I shut the door but left it unlocked.' : 'I watched the bolt slide back on its own.'
    sheet.querySelector('p').textContent=why+' It walked in. The real Ravi died waiting for help at the range.'
  }
  if (G.rescue) sheet.querySelector('p').textContent = G.rescue === 'honest' ?
    'I left Ravi’s box empty. Sergeant got to him before he had to crawl out. We both got two weeks’ confinement.' :
    G.byReport ? 'The guardroom believed the book. I changed eight to seven. The jeep found Ravi on the track. Two weeks’ confinement each.' :
    G.byCount ? 'Eight listed on the door. Seven in the room. I corrected the roll and sent the jeep for Ravi. We both lost book-out.' :
    'Faizal’s entry showed me how to stop it. I corrected the count and called for help. We both got two weeks’ confinement.'
  sheet.querySelector('#retry').textContent = G.rescue === 'honest' ? 'What if I’d covered for Ravi? · 22:58' : 'Replay from 22:58 · Bunk 44'
  sheet.querySelector('aside').textContent = id === 'seven' && !G.sawTin ?
    'His mum brought cake to the camp gate. Ravi lit the candle with his match. I’ve still got mine.' : after
  const sameDoor = sheet.querySelector('#againDoor')
  sameDoor.hidden = !G.result
  const restart = (full, atDoor=false) => {
    if (!G.turnable) return
    G.turnable = false
    sheet.hidden = true
    saved.resume = full ? null : atDoor ? {
      real:G.real, atDoor:true, sawTin:G.sawTin, readOld:G.read.has('faizal'),
      askedForHelp:G.askedForHelp, reported:G.reported, told:G.told, minutes:G.testMinutes
    } : {real: G.rescue === 'honest' ? 'range' : G.real === 'range' ? 'door' : 'range'}
    saved.met = !full
    save()
    title()
    U.shut.value = 0
    on.title()
  }
  sameDoor.onclick = () => restart(false,true)
  sheet.querySelector('#retry').onclick = () => restart(false)
  sheet.querySelector('#full').onclick = () => restart(true)
  G.turnable = true
  sheet.hidden = false
  sheet.scrollTop = 0
}
