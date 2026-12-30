// One night in Bunk 44, from the range to the third door. Every line is in SCREENPLAY.md, with what is true and never said:
// it can only repeat what it has heard; it hears but does not see; a man marked present who is not there leaves a place;
// it takes the name of whoever made the place; and rubbing out the tick takes the place away.
// 'range' nights: Ravi is on the phone and it is at the door. 'door' nights: Ravi has crawled back and it is on the phone.
import { U, obj, cam, scene } from './gfx'
import { W, V as V3, screen, pagePoint, book, pages, fig, flip, pic } from './world'
import * as paper from './paper'
import { rig, ST, reset as resetRig, turnTo, go } from './rig'
import { play, line, level, dread, hush, silence, A } from './audio'
import { clock, wait, until, clearScenes } from './clock'
import { G, newNight, saved, save, crateRhythm, selectChapter } from './state'
import { memory, caption, tip, untip, titleCard, eyes, clearUi, showMark, hooks } from './ui'
import { on, lean, drawRoll, newRoll, rollPage, boxAt, pen, penHold, penRest, writeTick, resetTouch, SLEEPERS, coverAt, hangUp, buzz } from './touch'
import { V, arrive, leave } from './visitor'
import { E, evening, lend, quit } from './evening'
import { speak, tell, you, phone, reply, sergeant, crackle, tone, forget, quiet, sleepingBreath, holdBreath, later, RBED, PHONE } from './speech'
import { startHunt, advance, sound } from './hunt'
import { siege, stepDoor, caught, raviComesIn, copyCall } from './door'
import { reveal, confess, resetReveal } from './reveal'
import { setTitle, rescueMorning } from './endings'
import { isOut, trail, wetFloor, dim, clean, neighbour, DOOR } from './outside'
import { lay } from './match'
import { wake } from './men'
const { random, abs, max, min, sin, floor, PI } = Math
lend(speak)

// ---- things that keep going ---------------------------------------------
async function rings() {
  let count = 0
  for (;;) {
    if (!G.ringing || W.held) { count=0; W.ring=0; await wait(.15); continue }
    const first = G.call === firstCall && !G.siege
    ++count
    const echo = first && count >= 6 && count % 3 === 0
    if (G.hunt && !['retreat','lure'].includes(G.hunt.state)) { await wait(.5); continue }
    play('ring', { at: PHONE, g: .85, wet: .6 })
    if (echo) play('ring', { at: RBED, g: .78, ref: 2, lp: 950, delay: .33 })
    caption(echo ? '(A second ring, from Ravi’s bed.)' : '(The duty phone.)', '', 2, 2)
    W.ring=1
    const stopped = () => W.held || !G.ringing
    await until(stopped, 1.65)
    W.ring=0
    if (first && count===4 && !stopped()) play('bed2', { at: RBED, g: 1 })
    await until(stopped, first && count>=9 ? .55 : 1.2)
  }
}
async function clockwork() { for (;;) { await wait(7); if (G.phase !== 'title' && G.phase !== 'roll') { W.minutes++; if (G.breaths.length > 20) G.breaths.splice(0, 10) } } }
async function weather() { for (;;) { await wait(24 + random() * 38); if (G.phase === 'night' && !G.still) lightning(random() < .5 ? .5 : .9) } }
export function lightning(g = 1) { U.flash.value = g; later(.11, () => { U.flash.value = g * .8 }); play('thunder' + (random() < .5 ? 0 : 1), { at: [2, 6, 14], g: .35 + g * .4, delay: 1.1 - g * .5, ref: 6 }) }

// ---- a new night --------------------------------------------------------
const pairs = {}, face = (n, k) => { pairs[n] ||= [pic[n].material.uniforms.tCol.value, paper.tex(n === 'p_photo' ? paper.photo(true) : paper.art[n](true))]; pic[n].material.uniforms.tCol.value = pairs[n][k] }
/** Two states of the same piece of paper: as it was, and as it is after nobody has looked at it for a while. */
export { face }
function stage() {   // everything back where it belongs
  quit(); silence(); clearScenes(); clearUi(); resetTouch(); leave(); forget(); wake(false); resetReveal()
  Object.assign(W, { door: 0, doorTo: 0, bolt: 0, lockRavi: 0, lockRaviTo: 0, lockLee: 0, lockLeeTo: 0, fan: 1, held: false, ring: 0, dawn: 0, torch: false, torchOn: false, torchK: 0, torchSelf: false, torchF: 1, minutes: 1350, rattle: 0, flicker: 0, corrF: 1, tubeF: 1, creep: 0, recv: 0 })
  clean(); Object.assign(W.T, { lamp: 1.5, corr: 1, moon: .9, tube: 0, spill: 0, amb: 1 }); Object.assign(V, { z: undefined, back: 0, quiet: false, inside: false }); fig.ravi.warm = 0
  if (obj.leeCover) obj.leeCover.visible = false
  beds('cover'); U.sat.value = 1; U.shut.value = 0; for (let n of ['p_photo', 'p_orders', 'p_birthday', 'p_calendar']) face(n, 0); G.breaths = []; dread(0); hush(1, .5)
}
export function beds(k) { obj.ravicover.visible = k === 'cover'; obj.ravioff.visible = k === 'bare'; obj.kitbag.visible = k !== 'shape'; obj.ravishape.visible = k === 'shape'; coverAt(obj.ravicover, 0); coverAt(obj.ravishape, 0) }
export function title() {
  stage(); let r = saved.resume; newNight(r?.real || (saved.nights === 0 ? 'range' : saved.nights === 1 ? 'door' : random() < .5 ? 'range' : 'door')); G.breaths = []; G.phase = 'title'; showMark(false); document.querySelector('#chapters').hidden = false; document.querySelector('#outcome').hidden = true
  pages([halfDone(), paper.blank()[0]]); resetRig('cover'); pen.on = pen.lay = false; tip(saved.atRoll ? 'Tap to begin · Roll call, 2230' : saved.resume ? 'Tap to resume · Bunk 44, 2258' : 'Tap the book to begin · Pulau Tekong, 1996', 9999); (async () => { while (G.phase === 'title') { await wait(4 + random() * 5); if (G.phase === 'title') W.flicker = .12 + random() * .3 } })()
}
setTitle(title)
const halfDone = () => newRoll(saved.resume ? [1, 1, 1, 1, 1, 0, 1, 1] : [1, 1, 0, 0, 0, 0, 0, 0])
export const openTo = () => { let c = book.sheets[0]; c.f = c.to = 1; c.bend(); book.top = 1 }
let begin = async () => {}
export const setAudio = f => { begin = f }
on.title = async () => {
  if (G.phase !== 'title' || G.opening) return; G.opening = true; untip(); begin(); until(() => A.missing, 40).then(no => no && tip('Some sounds could not load. Captions are on.', 6)); play('cover', { at: [1.4, .78, .5], g: .9 }); buzz(14); flip(1); showMark(true); rings(); clockwork(); weather()
  if (saved.resume?.atDoor) {
    await eyes(1,.7)
    await titleCard('Bunk 44','The voice on the phone and the one outside both knew our knock. Only Ravi has the other match.',4.5)
    night(saved.resume)
    return
  }
  if (saved.resume) {
    await wait(.75)
    await eyes(1, .75)
    await titleCard('2258', saved.resume.reported ?
      'Bunk 44 · The guardroom refused to send help. My book still said eight.' :
      'Bunk 44 · I marked Ravi present while he was still at the range. Then I heard him climb into bed.', 5.5)
    night()
    return
  }
  G.eve = true
  await wait(1.1)
  await eyes(1, .9)
  if (saved.atRoll) {
    delete saved.atRoll
    await titleCard('2230','Bunk 44 · Ravi broke his leg at the range. I promised to bring help.',4.3)
    await memory('Before he fell, he’d asked me to cover for him. It was his mum’s birthday on Sunday.',4.8)
  } else await evening()
  G.phase = 'roll'
  pages([halfDone(), paper.blank()[0]])
  openTo()
  resetRig('cover')
  eyes(0, 1.6)
  roll()
}
hooks.chapter = chapter => {
  selectChapter(chapter)
  title()
  if (chapter) on.title()
}
hooks.again = () => { saved.resume = null; saved.met = false; save(); title() }

// Pause is a reliable way back to the current question, even with captions off.
hooks.task = () => {
  if (G.checkHand) return 'Hold his fist to see what he kept.'
  if (G.watch) return {lift:'Tap the receiver to call for help.', dial:'Dial 9 for the guardroom or 4 for Medical.', drop:callChoice, line:'Listen to the duty phone and the bunk behind you.'}[G.watch]
  if (G.phase === 'hut') {
    if (E.signal) return 'At the drain · Tap the plank three times and listen.'
    if (E.search) return 'Two answers. Drag the torch and find Ravi. Touch what moves.'
    if (E.rescuing) return saved.assist ? 'Tap Ravi’s hand to hold it until the stretcher is in place.' : 'Hold Ravi’s hand until the stretcher is in place.'
    if (E.receiver) return 'Search party · Tap the receiver in Ravi’s hand.'
    if (E.reach) return E.whistled ? 'Let go. Go back for help.' : 'Hold Ravi’s hand until he finishes speaking.'
    if (E.run) return 'Tap to run from the patrol.'
    if (E.knock) return 'Tap the crate three times. Listen to his reply.'
    if (E.draw) return 'Pull one match. The long one goes back first.'
    if (E.scan) return 'Drag the torch across the seven targets.'
    if (E.strike) return 'Swipe across the matchbox to light a match.'
    return 'Firing range · You’re Lee. Stay quiet and listen to your buddy Ravi.'
  }
  if (G.paradeChoice) return 'Two voices answered. Tap Ravi’s name to call him again, or tick his box.'
  if (G.deciding) return 'Tap Ravi’s name to report him missing. Tap his box to cover for him.'
  if (G.phase === 'roll' && G.verdict && G.expect < 0) return 'Listen for Sergeant. Ravi still needs help.'
  if (G.phase === 'roll' || G.phase === 'last') return 'Roll call · Tap the row when Sergeant calls a name.'
  if (G.tapping) return 'Tap three times and listen. Hold to hang up.'
  if (G.corrected) return nextStep()?.[0] || 'You reported seven. Listen for Sergeant.'
  if (G.confessing) return 'Keep holding Ravi’s tick until the count changes to seven.'
  if (G.reveal && !G.choiceReady) return G.ringing ? 'Answer the guardroom phone on the desk.' : 'Listen to Sergeant. Who is he speaking to?'
  if (G.talking) return G.siege ? 'Listen to the call. Is the same voice outside?' : 'Listen to the call. Find out where Ravi is.'
  if (G.opened) return 'Watch what happens to the count.'
  return nextStep()?.[0] || (G.siege ? 'Listen at the door. Check who is outside before you let him in.' : 'Find Ravi. The range is extension 5. The guardroom is 9.')
}

// ---- last parade: the lie -----------------------------------------------
export const hover = i => { let b = boxAt(i); pen.tu = (b.x + 4) / 768; pen.tv = (b.y + 2) / 1040; pen.tup = .016 }
async function marked(i, secs) {   // the pencil waits over the box
  G.expect = i; hover(i); let t = 0
  while (!rollPage.ticks[i] && t < secs) { if (await until(() => G.done === i, 1.7)) break; t += 1.7; pen.up = .001; play('tap', { at: [1.46, .78, .45], g: .3, rate: 1.7 }) }
  G.expect = -1; if (G.done !== i) { writeTick(i) } await until(() => rollPage.ticks[i]); G.done = -1
}
on.tick = i => { if (G.deciding) return; if (G.expect >= 0 && abs(i - G.expect) <= 1) { G.done = G.expect; G.expect = -1; writeTick(G.done); buzz(10) } else if (pen.on) { pen.up = .001; play('tap', { at: [1.46, .78, .45], g: .25, rate: 1.5 }) } }
async function roll() {
  W.minutes = 1350
  G.phase = 'roll'; G.expect = G.done = -1; go('book', 1.7); play('buzz', { at: [0, 3, 3.7], g: .4 }); W.tubeF = .3; W.T.tube = .95; await wait(.18); W.tubeF = 1.1; await wait(.09); W.tubeF = .2; await wait(.16); W.tubeF = 1
  let all = !!G.eve || !saved.nights
  if (all || G.eve) { for (let i = 0; i < 3; i++) { play('drip', { at: [1.3, .1, .9], g: .7, delay: .4 + i * .8 }) } await wait(.9); await sergeant('s_wet', undefined, .35); await you('y_toilet', .5); await sergeant('s_mud', undefined, .9) }
  await wait(all ? .4 : 1); hover(2); pen.u = .95; pen.v = .7; penHold(); await wait(.25)
  let r = n => speak(n, '', { at: SLEEPERS.find(s => s.n === n.slice(2)).at.map((v, i) => i === 1 ? 1.5 : i === 0 ? v * .5 : v), g: 2, wet: .7 }, .05)
  if (all) {   // after the first night he skips to the only box that matters
    sergeant('s_hafiz'); await wait(.75); await r('r_hafiz'); await wait(.25); writeTick(2); await wait(1)
    sergeant('s_lee'); await wait(.65); you('present', .05); later(1.6, () => { if (!rollPage.ticks[3]) tip('Tick the box', 5) }); await wait(.5); await marked(3, 14); untip()
    await wait(.35); sergeant('s_lim'); await wait(.6); await r('r_lim'); await marked(4, 9)
  }
  await memory('Report him and we’d lose Sunday. Cover for him and I could still call the medic once Sergeant left.', 5.8)
  penRest(); lean(1.3)   // he bends over the one line that matters while Sergeant says the name
  await sergeant('s_ravi')
  level('fan', .3, .6); penRest(); G.deciding = true; G.expect = 5; drawRoll()
  tip('Name to report him. Box to cover for him.', 9999)
  const chosen = () => !!G.verdict
  if (!await until(chosen, 4)) {
    for (let i = 0; i < 3 && !chosen(); i++) {
      play('boot' + i, { at: [.35, .1, 4 - i * .7], g: .8 })
      await until(chosen, .62)
    }
    if (!chosen()) await sergeant('s_ravi2', [.4, 1.65, 2.2])
  }
  await until(chosen)
  G.deciding = false; G.expect = -1; untip(); drawRoll(); level('fan', 1); go('book', 1.5)
  if (G.verdict === 'missing') {
    await you('y_missing', .4)
    await memory('I told him where to look. In the drain under the broken plank.', 3.4)
    rollPage.seven = 1; rollPage.ticks[6] = rollPage.ticks[7] = 1; drawRoll()
    await sergeant('s_seven'); await sergeant('x_go')
    await eyes(1, 1); W.T.tube = 0
    return guardroomFirst('honest')
  }
  penHold(); writeTick(5); await until(() => rollPage.ticks[5])
  await wait(.55); await you('present', .5); lightning(.25); await wait(.8)
  if (all) { sergeant('s_tan'); await wait(.55); await r('r_tan'); await marked(6, 9); await wait(.25); sergeant('s_wee'); await wait(.55); await r('r_wee'); await marked(7, 9) }
  await wait(.4); penRest(); await sergeant('s_out'); play('clack', { at: [-.6, 1.3, .1], g: 1 }); W.T.tube = 0; W.tubeF = 0; for (let i = all ? 0 : 2; i < 4; i++) { play('boot' + i % 3, { at: [.2, .1, 1.5 - i * .8], g: .7 - i * .12 }); await wait(.55) } play('door_open', { at: [0, 1, 0], g: .5, rate: 1.15 }); await wait(.5)
  await eyes(1, all ? 1.6 : .9); play('latch', { at: [0, 1, 0], g: .6 }); hush(.25, .8); await wait(.6)
  await guardroomFirst()
  await titleCard('2258', G.reported ? 'Bunk 44 · Nobody came. I went to check the bed myself.' :
    'Bunk 44 · I could hear him breathing.', 3.5)
  night()
}
const callChoice = 'Tap the phone to hang up. Hold to report Ravi missing.'
on.retryCall = () => tip(callChoice, Infinity)
// A number has to return to the stop. Silence, a cancelled drag and a wrong
// extension all leave the player in control of the same live call.
async function getHelp(report) {
  G.watch = 'lift'
  if (!await until(() => W.held, 1.6)) {
    tip('Tap the receiver to call for help', Infinity)
    await until(() => W.held)
  }
  untip()
  G.dialled = null
  G.watch = 'dial'
  await go('dial', .85)
  const connected = () => G.dialled === 9 || G.dialled === 4
  if (!await until(connected, 1.3)) {
    if (G.dialled == null) tip('Dial 9 for the guardroom or 4 for Medical', Infinity)
    await until(connected)
  }
  untip()
  G.watch = 'line'
  line('ring')
  if (G.dialled === 4) {
    await wait(1.1)
    line('open')
    play('pick', {via:'phone', g:.7})
    if (report) {
      await memory('The duty medic picked up on the first ring.', 2.5)
      return
    }
    // Someone must release the jeep. With eight signed in there is no call-out.
    await memory('The medic put the guardroom on. We needed their jeep.', 3)
    play('clack', {via:'phone', g:.7})
  } else {
    caption('(It rings.)', '', 1.65, 2)
    await wait(1.7)
    line('open')
  }
  await phone('g_1', .25, {who:'Guardroom'})
}
async function guardroomFirst(report) {
  if (report !== 'evidence') W.minutes = 1365
  resetRig('cradle')
  hush(.85, 1)
  await eyes(0, .95)
  if (report === 'honest') caption('Sergeant ran for the drain. I had to get a stretcher.', '', 3.3, 0)
  else if (report) caption('Seven present. I could send the jeep for Ravi now.', '', 3.2, 0)
  else caption('Sergeant was gone. I’d promised Ravi a medic.', '', 3.2, 0)
  await getHelp(report)
  if (report) {
    if (report === 'honest') {
      await memory('“Bunk 44. Seven present. Send a stretcher to the broken plank.”', 3.9)
      play('blanket', { at: RBED, g: .95 })
      await go('behind', 1.35)
      const echo = await speak('present', 'My voice, from Ravi’s bed', { at: RBED, g: 1.7, ref: 2 }, .2)
      await wait(echo.len + .45)
      if (G.dialled === 4) await memory('The medic asked who else was in the room with me.', 2.9)
      else await phone('g_again', .25, {who:'Guardroom'})
      await memory(G.dialled === 4 ? '“They’re all asleep. I said seven.”' : '“I said seven.”', 2.1)
    } else {
      // On this route Lee has already erased the tick. The room stays quiet.
      await memory('“Bunk 44. Seven here. Ravi rang from the range hut. He can’t walk.”', 4.2)
      if (G.dialled === 4) {
        play('clack', {via:'phone', g:.6})
        await memory('He set the phone down. I heard him call for the jeep.', 3)
      } else await phone('g_go', .3, {who:'Guardroom'})
    }
    hangUp()
    G.watch = ''
    await memory(report === 'honest' ? 'I met the medic downstairs. He needed a guide.' :
      'I kept my thumb over the empty box until I heard the jeep.', 3.3)
    await eyes(1, .8)
    return rescueMorning(report)
  }
  play('latch', { at: [0,1,0], g: .9 })
  caption('(A latch lifts behind me.)', '', 2, 2)
  go('behind', 2.1)
  for (let i=0; i<4; i++) {
    play('boot'+i%3, { at: [.5*i,.1,.75*i], g: .65 })
    await wait(.55)
  }
  play('bed2', { at: RBED, g: 1.2 })
  G.bedBreath = true
  await memory('I knew that squeak. Ravi’s bed.', 2.35)
  hush(.12, .8)
  const gaps = crateRhythm()
  if (gaps && G.eve) {
    caption('(My three knocks. From Ravi’s bed.)', '', 2.2, 2)
    for (const gap of [...gaps, 1.05]) {
      play('knock1', { at: RBED, g: 1.5, rate: 1.15, ref: 2 })
      buzz(14)
      await wait(gap)
    }
  }
  const thanks = await speak('h_thank', 'Ravi’s bed', { at: RBED, g: 1.5, wet: .5, ref: 1.6 }, .2)
  buzz([14,60,14])
  await wait(thanks.len + .55)
  await go('cradle', 1.45)
  G.watch = 'drop'
  tip(callChoice, Infinity)
  const decided = () => !W.held || G.reported
  if (!await until(decided, 5)) {
    // Only a player who hesitates hears the man on the other end check the line.
    const check = await speak('g_again', 'Guardroom', {via:'phone',g:.9}, .15)
    if (await until(decided,check.len)) { check.stop(.1); forget() }
    else await until(decided)
  }
  untip()
  G.watch = 'line'
  if (G.reported) {
    await you('y_missing', .3)
    G.told = true
    await phone('g_book', .3, {who:'Guardroom'})
    if (G.dialled === 4) await memory('The medic stayed on. “Check his bed, Lee. I heard him too.”', 3.5)
    hangUp()
  }
  G.watch = ''
  play('ping', { at: [1.16, 1.07, .29], g: .5 })
  W.T.lamp = 0
  W.flicker = .25
  dread(.6, .15)
  await wait(.8)
  await eyes(1, .5)
  dread(0, 1.5)
  W.T.lamp = 1.5
  hush(.25, .6)
  if (G.eve) { saved.met = true; save() }
}

// ---- 2258 ---------------------------------------------------------------
async function night(retry) {
  G.phase = 'night'
  G.reported = !!(G.reported || saved.resume?.reported)
  G.told = G.reported
  saved.resume = {real:G.real, reported:G.reported, sawTin:!!(G.sawTin || saved.resume?.sawTin)}
  G.sawTin = saved.resume.sawTin
  save()
  W.minutes = 1378; W.tubeF = 1; U.sat.value = .9; U.hut.value = G.real === 'range' ? 1 : 0; U.hutman.value = G.real === 'range' ? .6 : 0; W.T.lamp = 1.5
  pages([newRoll([1, 1, 1, 1, 1, 1, 1, 1]), paper.tonight(G.reported), paper.faizal(), paper.yeo()]); openTo(); for (let s of book.sheets) s.bend(); penRest(); resetRig('desk'); rig.oy = -.06; G.match = 'desk'; lay('desk')
  hush(1, 1.6); SLEEPERS.forEach((s, i) => { if (i !== 1 && i !== 4) sleepingBreath(s.at, i % 3, () => G.breath) }); sleepingBreath(RBED, 1, () => G.breath && G.bedBreath); G.breath = G.bedBreath = true
  if (retry?.atDoor) {
    Object.assign(G,{doorReplay:true, sawTin:retry.sawTin, told:retry.told, askedForHelp:retry.askedForHelp,
      rang:true, answered:true, match:'pocket', bare:true, bedBreath:false, lastTouch:clock.now, t0:clock.now})
    if (retry.readOld) G.read.add('faizal')
    W.minutes=retry.minutes??W.minutes
    beds('bare'); lay(''); resetRig('door')
    guide(); siege(); await eyes(0,1)
    return
  }
  let slow = !saved.nights; await wait(slow ? .4 : .3); await eyes(0, slow ? 2 : 1.2); explore()
}
/** One call at a time. A number dialled over somebody's voice goes through as soon as he has finished. */
export const talk = async f => { G.talking = true; await f(); G.talking = G.out = false; let n = G.wish; G.wish = null; if (n != null && W.held) on.digit(n) }
on.lift = () => { G.dialDone = false; untip(); if (G.ringing) { G.ringing = false; let c = G.call; G.call = null; if (c) talk(c) } else if (!G.reveal) { line('tone') } }
on.hang = () => { if (G.recall) { let c = G.recall; G.recall = null; c() } }
async function firstCall(out = false) {
  G.rang = true; line('open'); await wait(.6)
  const heard = (out || await reply('y_hello', .4)) && await phone('p_lee', .35) && await reply('y_where', .3) && await phone('p_hut', .5)
  G.heardRange = heard
  if (heard && G.bare && !isOut() && !G.siege && !sees(...RBED,1.5) && !G.returnedShape) {
    // The first time you check it, it really is just the kitbag.
    CHANGES.bed.do()
    await wait(1.65)
  }
  heard && await phone('p_said', .8) && await reply('y_count', .8) && await phone('p_who', 1) && await phone('p_crawl', .3)
  if (W.held) { await crackle(.9, .5); tone(); await until(() => !W.held, 3.5); if (W.held) hangUp() }
  // The range can ring while we are leaning towards the dial. Once the
  // call ends, get the room back in view before something moves in the bed.
  if (rig.at === 'dial' && !rig.grab && !W.held && !G.siege) await go('desk', .9)
  badContact()
  if (!heard && !G.siege) {
    play('ring',{at:PHONE,g:.85})
    await wait(1.8)
    play('pick',{at:PHONE,g:.8})
    await memory('They rang back. Hafiz took it. “Lee, it’s Ravi. He’s still at the range.”', 4.6)
    G.message = true
  } else if (!G.siege && G.shape && !isOut()) {
    if (!rig.grab && rig.at === 'desk') turnTo(...RBED,1.3)
    play('bed2',{at:RBED,g:1.15}); buzz(18)
    await memory('I’d pulled that blanket off. Someone had tucked it back in.', 3.8)
  } else if (!G.siege) await memory(G.found.has('bed') ?
    'I’d pulled that blanket back myself. Nobody there. So who had thanked me?' :
    'If Ravi was calling from the range, who had climbed into his bed?', 4.6)
  G.answered = true
}
/** Ravi's torch has always had a loose switch. */
async function badContact() { if (W.torch || W.torchSelf) return; W.torchSelf = true; play('torch', { at: [1.9, .8, .48], g: .5 }); for (let i = 0; i < 9; i++) { W.torchF = random() < .5 ? .15 : 1; await wait(.05 + random() * .12) } W.torchF = .85; while (!W.torch) { await wait(4 + random() * 5); if (W.torch) break; W.torchF = .1; await wait(.08); W.torchF = .85 } W.torchSelf = false; W.torchF = 1 }

// ---- looking around -----------------------------------------------------
const FOUND = {   // what Lee has to say about it, once
  boots: async () => { await wait(.6); if (G.remembered) return; G.remembered = true; if (!G.eve) { await tell('smoke'); await tell('couldnt', .5); await tell('promised', .4); await memory('The guardroom had a jeep. One call and they could bring him back.', 4) } await tell('nobody', .5) },
  p_birthday: () => { if (!G.siege) return memory('He’d borrowed my blue pen for that last line.', 3.6) }
}
on.find = async id => {
  let first = !G.found.has(id); G.found.add(id); G.foundAt = clock.now
  if (G.changed?.has(id)) { G.changed.delete(id); await wait(.7); if (G.lifted === id) { dread(.3, .4); await memory(id === 'p_photo' ? 'There were two of us on that jetty.' : 'That’s my handwriting.', 3.4); dread(0, 2) } return }
  if (first) FOUND[id]?.()
}
on.pull = what => {
  if (what === 'rub') { touchedTick(); return }
  untip(); G.bare = true; G.shape = false; G.bareAt = clock.now; beds('bare'); play('blanket', { at: [1.7, .7, 2.5], g: .9 }); G.found.add('bed'); G.bedBreath = false; holdBreath()
  if (what === 'cover' && !G.siege && !G.talking && !G.ringing) {
    G.bedCheckedAt = clock.now
    later(1.3, () => {
      if (!G.siege && !G.talking && !G.ringing && quiet()) caption('Just his kitbag. I’d heard someone thank me from under there.', '', 3.8, 0)
    })
  }
  if (what === 'cover') { G.breath = false; hush(.35, .1, 3); caption('(The breathing stops.)', '', 3, 2); dread(.35, .4); later(5, () => { G.breath = !G.still; dread(.1) }) }
  if (what === 'shape') {
    G.checkedTwice = true
    if (!G.talking && !G.siege) {
      play('h_thank', { at: [1.95,1.6,2.55], g: 1.5, ref:2 })
      caption('Thank you, Lee.', 'Above me, in my bunk', 2.8, 0)
      later(.45,()=>{if (rig.at==='bed' && !rig.grab && !G.siege) turnTo(2,1.65,2.55,1.6)})
    } hush(.2, .08, 3); rig.shake = .5; buzz([20, 30, 60]); dread(.8, .1); later(2.5, () => dread(.1)) }
}
/** The tick only smears until he has been told what it did. */
const counted = () => G.found.has('bed') && G.found.has('count44')
const checkedReport = () => G.told && G.found.has('bed')
const canCorrect = () => !G.siege && !G.reveal && (G.answered || G.message) && (G.read.has('faizal') || counted() || checkedReport())
export async function earlyReport() {
  clearScenes(); silence(); forget(); untip(); penRest()
  document.querySelector('#glint').hidden = true
  Object.assign(G, {phase:'roll', siege:false, ringing:false, talking:false, busy:false, watch:'', expect:-1, call:null, recall:null, breath:false})
  rollPage.seven = 1; drawRoll()
  await memory('The tick came off. The breathing stopped.', 3.2)
  await eyes(1, .8)
  return guardroomFirst('evidence')
}
function touchedTick() {
  G.early = canCorrect()
  if (G.early) {
    G.byCount = counted() && !G.read.has('faizal')
    G.byReport = !G.byCount && !G.read.has('faizal') && checkedReport()
  }
  if (G.early) { G.rubMax = 1; return }
  if (G.reveal && G.choiceReady) { confess(); return }
  G.rubMax = .30
  if (G.smeared) return
  G.smeared = true
  later(1.4, () => {
    if (!G.corrected && !G.reveal && !G.talking) caption(G.answered || G.message ?
      'The mark kept coming back. I needed to check the old entries.' :
      'The tick smeared. I needed proof. Was Ravi still out at the range?', '', 4.4, 0)
  })
}
const MATES = ['m_bed', 'm_back']
/** Somebody talking in his sleep, to somebody who is not quite you. */
async function mutter(s) { let n = MATES.find(m => !G['said_' + m]); if (!n || G.siege) return false; G['said_' + n] = true; play('blanket', { at: s.at, g: .3 }); await wait(.4); await speak(n, 'Asleep', { at: s.at, g: 1.3, ref: 1.4, wet: .35 }, .2); return true }
on.murmur = async s => { if ((s.t || 0) > clock.now) return; s.t = clock.now + 7; if (quiet() && await mutter(s)) return; play('blanket', { at: s.at, g: .3 }); await wait(.5); play('r_' + s.n, { at: s.at, g: .42, lp: 1300, rate: .88 }); caption('Present, Sergeant…', 'Asleep', 2.2) }
on.switch = async () => { W.T.tube = .35; W.tubeF = 1; play('buzz', { at: [0, 3, 3.7], g: .5 }); await wait(.12); W.tubeF = .1; await wait(.2); W.tubeF = 1.2; await wait(.10); W.tubeF = 0; W.T.tube = 0; play('ping', { at: [0, 3, 3.7], g: .3 }) }
// A second handover, written with Lee's pen. The entry survives a page turn.
async function relief() {
  const sheet = book.sheets[2]
  if (!sheet || G.relief || !G.answered && !G.message || G.siege) return
  G.relief = true
  const g = sheet.canvas.getContext('2d')
  for (const [i,words] of ['2258   Handed over by     Lee W. M.', '2258   Taken over by       Lee W. M.'].entries()) {
    if (rig.at==='book' && book.top===2) play('write',{at:[1.4,.78,.45],g:1.1})
    const c = document.createElement('canvas')
    c.width = 768; c.height = 70
    paper.write(c.getContext('2d'),words,55,52,37,'lee','#1b2450')
    for (let j=0;j<24;j++) {
      g.drawImage(c,32*j,0,32,70,32*j,564+76*i,32,70)
      sheet.tex.needsUpdate = true
      await wait(.04)
    }
    await wait(.35)
  }
  if (rig.at==='book' && book.top===2 && !G.siege && !G.talking && !G.ringing) {
    buzz([14,90,14]); await memory('I’d handed duty over to myself.', 3.3)
  }
}
on.page = top => {
  if (top === 2) relief()
  let n = ['', 'roll', 'tonight', 'faizal', 'yeo'][top]; if (n) { G.read.add(n); if (n !== 'roll') { G.found.add(n); G.foundAt = clock.now } } }
on.any = () => { G.lastTouch = clock.now }
on.other = n => {
  G.found.add('d' + n)
  if (G.hunt && !G.opened) { sound(G.hunt,rig.p.x,true); return }
  neighbour(n)
}
on.dust = n => { caption({ 42: '(Eight beds. One in hospital. Present, seven.)', 43: '(Eight. All in.)', 44: '(Eight. Your own handwriting.)' }[n], '', 3, 2); G.found.add('count' + n) }
on.lever = () => caption('(Rusted open.)', '', 2, 2)
on.tug = () => tip('Drag the blanket off the bunk', 4)
on.dab = () => { if (!G.confessing) tip('Rub it out', 4) }
on.look = s => { if (G.phase==='night' && !G.hunt) untip(); if (ST[s].out) { G.found.add(s === 'd44' ? 'hall' : s) } if (s === 'gap' && G.siege) { G.looks++; if (V.on && G.real === 'range') { V.away = G.looks === 2; V.back = G.looks === 1 ? 0 : G.looks === 2 ? .25 : -.42 } if (V.on && G.looks === 3) play('heart', { via: 'head', g: .5 }) } }
on.take = async () => { G.match = 'pocket'; lay(''); play('tap', { at: [1.6, .78, .5], g: .4, rate: 1.8 }); G.found.add('match'); if (!G.siege) { await wait(.3); if (quiet()) memory('The match. I’d kept it.', 2.8) } else if (rig.at !== 'gap') { await wait(.6); tip('Push it under the door', 7) } }

// ---- what changes while nobody is looking -----------------------------------
const pv = V3(), sees = (x, y, z, pad = 1.2) => { pv.set(x, y, z).project(cam); return pv.z < 1 && abs(pv.x) < pad && abs(pv.y) < pad }
const CHANGES = {
  bed: { when: () => !G.returnedShape && G.bare && !G.shape && rig.at !== 'bed' && clock.now - G.bareAt > 8 && ![[1.1, .7, 2.55], [1.95, .8, 2.55], [2.8, .7, 2.55]].some(p => sees(...p)), do() { G.returnedShape = true; beds('shape'); G.shape = true; G.bare = false; G.bedBreath = true; play('bed2', { at: RBED, g: 1 }); caption('(Ravi’s bed creaks.)', '', 2.6, 2) } },
  card: { when: () => G.found.has('p_birthday') && away('p_birthday'), do() { swap('p_birthday') } },
  photo: { when: () => G.found.has('p_photo') && away('p_photo'), do() { swap('p_photo') } },
  floor: { when: () => clock.now - G.t0 > 26 && !isOut() && [[.05, 0, .5], [.3, 0, 1.4], [.9, 0, 2.3]].every(p => !sees(...p)), do() { wetFloor(); G.wet = true; for (let i = 0; i < 3; i++) play('drip', { at: [.5, .1, 1.6], g: 1, delay: i * .7 }); caption('(Water, dripping on the floor behind you.)', '', 3, 2) } },
  mate: { when: () => clock.now - G.t0 > 38 && quiet() && !G.ringing && !W.held && !G.lifted && !isOut() && rig.t >= 1, do() { const who = random() < .5 ? 'goh' : 'lim'; mutter(SLEEPERS.find(x => x.n === who)) } }
}
const away = n => G.lifted !== n && !['lockRavi', 'lockLee', 'low'].includes(rig.at) && clock.now - (G.foundAt || 0) > 5 && !sees(-.9, 1.2, .5, 1.1)
function swap(n) { face(n, 1); (G.changed ||= new Set()).add(n); if (abs(W.lockRaviTo) < 1) W.lockRaviTo = 2.6; play('locker_open', { at: [-1, 1.2, .5], g: .6, rate: .85 }); caption('(Ravi’s locker door swings.)', '', 2.6, 2) }
/** Not the same ones every night. The bed always does it, if the blanket is off. */
async function director() {
  let list = ['card', 'photo', 'floor', 'mate'].sort(() => random() - .5); if (!saved.nights) list = ['card', 'photo', 'floor', 'mate']; list = ['bed', ...list]; let last = 0
  while (!G.siege && !G.reveal && G.phase === 'night') {
    await wait(.35); if (!G.hunt && !G.talking && !G.ringing && !G.busy && !G.siege && G.wet && !G.wetSeen && !isOut() && sees(.3, 0, 1.4, .8) && quiet()) { G.wetSeen = true; dread(.3, .4); memory('Wet boots. Coming in. None going out.', 3.4).then(() => dread(0, 2)); G.found.add('wet') }
    if (G.hunt || isOut() || rig.at==='open' || clock.now - last < 11 || G.talking || G.ringing || G.recheck || G.siege || G.busy || G.opened) continue; let n = list.find(k => CHANGES[k].when()); if (n) { last = clock.now; list.splice(list.indexOf(n), 1); CHANGES[n].do() }
  }
}
// Crossing back used to leave the player looking straight out again.
on.returned = () => {
  if (G.opened || G.ended || G.reveal || G.atDoor) return
  G.returnedAt = clock.now
  on.shut()
  if (!G.siege && !G.talking && quiet()) {
    caption(G.stayedQuiet ? 'It lost me when I stopped moving. I needed to call the range.' : G.found.has('count44') ? 'Eight on the door. Only seven of us inside.' :
      'I’d left Ravi at the range. I could still call for help.', '', 3.5, 0)
  }
}

function nextStep() {
  if (G.busy || G.opened || G.ended || G.rubbing || G.bolting || G.pressing || G.tapping) return
  if (G.lifted) return G.ringing ? ['Tap to put it down. The phone is ringing.'] : null
  if (G.hunt && G.hunt.state!=='lure') return
  if (rig.at==='open' && W.doorTo>.5) return ['Tap through the doorway to step out, or tap the door to close it', [0,1,-.6]]
  if (isOut()) {
    if (clock.now<G.backBy && rig.at==='d43') return ['Tap to go back to Bunk 44']
    if (G.hunt?.state==='lure') return ['Tap the figure to follow, or turn back to 44.']
    if (rig.at === 'd44' || rig.at === 'hall') return ['Tap the open doorway to go back inside', [0,1,-.12]]
    return [G.ringing ? 'Phone in Bunk 44. Tap the floor towards it.' :
      'Tap the corridor floor towards Bunk 44', [rig.p.x + 4,.15,-1.2]]
  }
  if (G.corrected && G.allowBolt && !G.letIn) return rig.at === 'door' ?
    ['Slide the bolt right for Sergeant', [-.38,1.15,.05]] : rig.at === 'book' ?
    ['Tap beside the book to step back'] : ['Tap the door to meet Sergeant', [0,1,0]]
  if (G.corrected || G.talking || G.rang && !G.answered && !G.siege) return
  if (rig.at === 'dial' && !W.held && !G.ringing && !G.siege && (G.recheck || G.told && G.answered))
    return ['Swipe sideways to look up from the phone']
  if (rig.at === 'dial' && !G.ringing && !G.recall && !G.talking && !G.reveal && !G.out && !G.dialDone)
    return [G.siege || G.answered ? 'Tap 9 to report Ravi missing' : 'Tap 5 to ring the firing range']
  if (W.held) return [G.recall ? 'Put the receiver down to take the call' : 'Tap the phone to hang up', PHONE]
  if (rig.at === 'open' && !W.doorTo) return
  if (G.returnedAt && (!G.ringing || clock.now - G.returnedAt < 10) && rig.at === 'door' && W.bolt > .5 && !W.doorTo && !G.atDoor && !G.reveal)
    return ['Slide the bolt left to lock the door', [-.31,1.15,.04]]
  if (G.ringing) return ST[rig.at].up && rig.at !== 'dial' ? ['Tap away from the close-up to reach the ringing phone'] : ['Tap the ringing phone on the desk', PHONE]
  if (ST[rig.at].up && rig.at !== 'book' && rig.at !== 'gap' && (G.choiceReady || G.tested)) return ['Tap beside the object to step back']
  if (G.reveal && G.choiceReady && G.allowBolt && !G.confessing) {
    if (rig.at === 'gap') return ['Swipe sideways to stand up']
    if (rig.at === 'choice') return ['Tap the door to brace it or the book to correct the count']
    if (rig.at === 'door') return ['Hold the wood to keep them out. Release to go back to the book.']
    if (rig.at !== 'book') return ['Tap the strength book on the desk', [1.4,.78,.48]]
    const tick = boxAt(5)
    return book.top > 1 ? ['Swipe down to the roll call'] :
      ['Hold your finger on Ravi’s tick to erase it', pagePoint(tick.x/768,tick.y/1040).toArray()]
  }
  if (G.checkDoor && !G.doorKnows && !G.reveal) {
    if (ST[rig.at].up && rig.at !== 'press') return ['Tap away from the close-up to step back']
    return rig.at === 'door' ? ['Tap the wood three times'] : [G.askedForHelp ? 'Dial 9 for help or tap the door to test the signal' : 'Tap the door to get closer', [0,1,0]]
  }
  if (G.tested && !G.result && !G.reveal) {
    if (rig.at === 'gap' && G.match === 'desk') return ['Swipe sideways to stand up']
    if (rig.at === 'book') return ['Tap beside the book to step back to the desk']
    if (G.match === 'desk') return [G.askedForHelp ? 'Tap the phone for help or take the match to test him' : 'Take the match beside the book', [1.585,.78,.55]]
    if (G.match === 'pocket') return rig.at === 'gap' ? ['Slide the match under the door'] :
      rig.at !== 'door' ? ['Tap the door to get closer', [0,1,0]] :
      ['Tap the gap at the foot of the door', [0,.12,.1]]
  }
  if (G.result && !G.reveal && rig.at === 'gap') return ['Swipe sideways to stand up']
  if (G.result && !G.reveal) return G.result === 'two' ?
    ['Slide the bolt right to let him in, or dial 9 for help', [-.38,1.15,.05]] :
    ['Keep the bolt shut. Tap the phone and dial 9.', PHONE]
  if (G.siege || G.reveal) return
  if (canCorrect() && checkedReport() && !G.recheck && !counted() && !G.read.has('faizal') && rig.at !== 'book')
    return ['The guardroom needs the right count. Tap the book.', [1.4,.78,.48]]
  if (canCorrect() && counted() && !G.read.has('faizal') && rig.at !== 'book')
    return ['Eight on the door. Seven inside. Tap the book to fix the count.', [1.4,.78,.48]]
  if (canCorrect() && rig.at === 'book') {
    const b = boxAt(5)
    return book.top === 1 ? ['Hold Ravi’s tick to correct the count now', pagePoint(b.x/768,b.y/1040).toArray()] :
      ['Swipe down to correct the roll, or tap beside the book to listen']
  }
  if (G.smeared && !G.answered && !G.message) return rig.at === 'book' ?
    ['Tap beside the book to reach the phone'] : ['Tap the desk phone to call the range', PHONE]
  if (G.recheck && G.shape && !G.checkedTwice && rig.at !== 'book') return rig.at === 'bed' ?
    ['Drag the blanket off again', RBED] : ['Check what moved in Ravi’s bunk', RBED]
  if (G.answered || G.message) {
    if (rig.at !== 'book') return G.read.has('faizal') ? (rig.at === 'door' ? ['Hold the wood to listen down the corridor'] : ['Tap the door to listen for Ravi', [0,1,0]]) : ['Check the old entries in the strength book', [1.4,.78,.48]]
    if (book.top === 2 && G.relief && !G.read.has('faizal')) return ['Swipe up to the previous duty recruit’s entry']
    if (book.top < 3) return ['Swipe up through the book to March 1987']
    if (book.top > 3) return ['Swipe down to March 1987']
    return ['Tap beside the book to look up']
  }
  if (ST[rig.at].up) return ['Swipe sideways to step back']
  if (rig.at === 'bed' && !G.found.has('bed')) return ['Pull the blanket off the lower bunk', RBED]
  if (G.missed || G.found.has('bed') || clock.now - G.t0 > 28)
    return ['Tap the desk phone. Dial 5 for the range.', PHONE]
  return ['Tap Ravi’s lower bunk to check who’s breathing', RBED]
}

// A short, interruptible glance. Never take control during a drag or a call.
async function guide() {
  let shown, last = 0, point, pending
  const glint = document.querySelector('#glint')
  while (G.phase === 'night' && !G.ended && !G.opened) {
    await wait(.35)
    const cue = nextStep()
    glint.hidden = true
    if (pending) {
      if (cue?.[0]!==pending || rig.grab || rig.t<1) pending=null
      else if (!rig.glance && quiet()) {
        tip(pending,7)
        pending=null
        last=clock.now
      }
    }
    if (point && cue?.[0] === shown && !rig.grab && rig.t === 1 && clock.now - last > 1.1 &&
        clock.now - last < 6.7 && document.querySelector('#hint.on')?.textContent === shown) {
      const {x,y,front} = screen(point)
      if (rig.t === 1 && !rig.glance && front && x>10 && y>10 && x<innerWidth-10 && y<innerHeight-10) {
        glint.hidden = false
        glint.style.left = x+'px'
        glint.style.top = y+'px'
      }
    }
    if (shown && shown !== cue?.[0]) {
      if (document.querySelector('#hint').textContent === shown) untip()
      shown = null
    }
    if (!cue || rig.t < 1 || rig.grab || !quiet() || clock.now - G.lastTouch < 1.2) continue
    if (shown && clock.now - last < 12) continue
    if (!G.ringing && !G.returnedAt && !G.reveal && clock.now - G.lastTouch < 3.2) continue
    const [message, target] = cue
    point = target ? V3(...target) : null
    const firstLook = shown !== message
    shown = message
    last = clock.now
    const projected = point && screen(point)
    const lost = projected && (!projected.front || projected.x < 0 || projected.x > innerWidth ||
      projected.y < 0 || projected.y > innerHeight)
    if ((firstLook || lost) && point && rig.at!=='open' && !ST[rig.at].up && !G.lifted && !W.held && !G.pressing) {
      turnTo(...target, 1.18)
      pending=message
    } else tip(message,7)
  }
  glint.hidden = true
}

async function explore() {
  G.t0 = G.lastTouch = clock.now; G.allowBolt = true; let first = !saved.nights, t = () => clock.now - G.t0, busy = () => W.held || G.busy || G.talking
  guide(); nudges(); director(); if (G.real === 'range') later(20 + random() * 10, watcher)
  later(first ? 1.4 : .8, () => { caption('(Somebody is breathing in Ravi’s bed.)', '', 3.2, 2); if (rig.at === 'desk' && !rig.grab) turnTo(...RBED, .8) })
  if (first) later(6.5, () => { if (rig.at === 'desk' && clock.now - G.lastTouch > 4) tip('Drag to look around. Touch what you want to reach.', 9) })
  await until(() => G.rang || G.smeared || G.bedCheckedAt && clock.now-G.bedCheckedAt > 6 || G.returnedAt && clock.now - G.returnedAt > 4 || t() > 17 && G.found.size >= 2 || t() > 32); await until(() => G.rang || !G.lifted && quiet() && !isOut(), 14)
  if (G.opened || G.ended || G.reveal) return
  if (!G.rang) {
    // Count only time when Lee can actually reach a free receiver.
    let left = 48, last = clock.now
    G.call = firstCall
    while (!G.rang && !G.opened && !G.reveal && left > 0) {
      G.ringing = !W.held
      await wait(.25)
      if (!isOut() && !W.held && !G.talking && !G.lifted && rig.t >= 1) left -= clock.now - last
      last = clock.now
    }
    if (G.opened || G.ended || G.reveal) return
    if (!G.rang) {
      G.ringing = false
      G.call = null
      G.missed = true
      await memory('Hafiz picked it up. He went very quiet.', 3.8)
      await memory('“Lee. It’s Ravi. He dragged himself to the hut. Why did you tell Sergeant he was here?”', 5.6)
      G.message = true
    }
  }
  if (!G.missed) await until(() => G.answered || G.opened, 90)
  if (G.opened || G.reveal || G.ended) return
  if (G.shape && !G.checkedTwice && !G.smeared && !isOut() && !G.read.has('faizal')) {
    G.recheck = true
    await until(()=>G.checkedTwice || G.smeared || isOut() || G.read.has('faizal') || G.pressing, 14)
    G.recheck = false
    if (G.checkedTwice) await wait(3.4)
  }
  if (!G.read.has('faizal') && !counted() && !checkedReport() && !isOut() && !G.lifted && !G.talking) {
    if (rig.at !== 'book') {
      pageTurn(2)
      play('write',{at:[1.4,.78,.45],g:1.35,delay:1.4})
    }
    else if (book.top === 2) relief()
    await wait(1.5)
    if (!G.talking && rig.at !== 'book') await memory('My pen was on the desk. I could still hear it writing.', 3.5)
  }
  let lull = async secs => { let from = clock.now, cut = () => G.siege || G.opened || G.ear > from && clock.now - G.ear > 1.6 && G.pressing; await until(cut, first ? secs : secs * .7); await until(() => cut() || clock.now - (G.foundAt || 0) > 8 && !G.lifted, 14) }   // an ear at the door hears the next thing sooner than a man who waits for it
  let stop = () => G.siege || G.opened || G.ended
  await lull(9); if (!stop()) { await tryDoor(42, ['first']); if (!stop() && !busy()) await memory('Bunk 42 had a man in hospital. They’d marked him absent.', 4.4) }
  await lull(12); if (!stop()) { await tryDoor(43, ['second']); await wait(1.5); if (!stop() && !busy()) { await memory('Bunk 43 had eight men and eight ticks.', 3.4); if (!stop() && !busy()) await memory('Only our book had a man in it who wasn’t there.', 3.8) } }
  await lull(9)
  if (rig.at === 'book') {
    // Don't take away a discovery while somebody is turning back to the roll.
    await until(()=>rig.at !== 'book' || clock.now-G.lastTouch > 20, 45)
  }
  await until(() => !G.peek && !G.talking, 30); await until(() => !G.rubbing, 6); siege()
}
/** When a player is stuck, the room makes a small noise in the right place. Never the same place twice. */
async function nudges() {
  let mark = clock.now, n = 0, done = new Set(), glance = (x, y, z) => { if (clock.now - G.lastTouch > 3 && !G.lifted && rig.at === 'desk') turnTo(x, y, z, .7) }
  while (!G.siege && !G.reveal && G.phase === 'night') {
    await wait(1.5); if (G.found.size !== n) { n = G.found.size; mark = G.foundAt = clock.now } if (G.hunt || isOut() || rig.at==='open' || clock.now - mark < 14 || !quiet() || W.held || G.ringing || G.rang || G.siege || G.lifted || rig.at === 'book') continue; mark = clock.now
    if (!G.found.has('bed') && !done.has('bed')) { done.add('bed'); play('bed2', { at: RBED, g: .9 }); caption('(Ravi’s bed creaks.)', '', 2.6, 2); glance(...RBED) }
    else if (!G.found.has('lockRavi') && !done.has('r')) { done.add('r'); play('locker_open', { at: [-1, 1.2, .5], g: .5, rate: .85 }); if (!W.lockRaviTo) W.lockRaviTo = .42; caption('(A locker door swings.)', '', 2.6, 2); glance(-.95, 1.2, .5) }
    else if (!G.found.has('faizal') && !done.has('p')) { done.add('p'); if (rig.at !== 'book') pageTurn() }
    else if (!G.found.has('boots') && !done.has('l')) { done.add('l'); if (!W.lockLeeTo) W.lockLeeTo = .38; caption('(Dripping, inside your own locker.)', '', 3, 2); glance(-1.55, .9, .5); for (let i = 0; i < 4; i++) { play('drip', { at: [-1.5, .3, .4], g: 1.1 }); await wait(.9) } }
    else if (!G.found.has('hall') && !done.has('o')) { done.add('o'); caption('(Water dripping, out in the corridor.)', '', 3, 2); for (let i = 0; i < 4; i++) { play('drip', { at: [-.4, .1, -1], via: 'out', g: 2 }); await wait(.8) } }
  }
}
async function tryDoor(n, says) {
  let x = DOOR[n], k = n === 42 ? 'farF' : 'midF', near = () => rig.at === 'd42' || n === 43 && rig.at === 'd43', it = G.real === 'range'
  if (near()) {   // he is standing where it is about to stand. It lets him hear it on the stairs first
    play('buzz', { at: [x, 2.7, -1.7], g: .8 }); W[k] = .4; caption(it ? '(Boots, on the stairs behind you.)' : '(Something on the stairs. Dragging.)', '', 3.4, 2); for (let i = 0; i < 9 && near(); i++) { play(it || i % 2 ? 'boot' + i % 3 : 'drag', { at: [-15.8 - (9 - i) * .25, -.6, -1.1], g: .5 + i * .09 }); await until(() => !near(), it ? .62 : .95) }
    if (near() && it) { V.on = true; V.x = V.tx = rig.p.x - 1; caught(); return }
    if (near()) { G.siege = true; W[k] = .85; arrive('ravi', rig.p.x - 1); V.tx = V.x; raviComesIn(); return }
  }
  await dim(k); play('rattle', { at: [x, 1, -.8], via: 'out', g: 1.6, ref: 2.4 }); caption('(Far down the corridor, a door handle.)', '', 2.6, 2); await wait(1.4); play('knock1', { at: [x, 1.2, -.8], via: 'out', g: 1.2, ref: 2.4 }); await wait(.5); play('knock1', { at: [x, 1.2, -.8], via: 'out', g: 1.2, ref: 2.4 }); await wait(1.1); trail(it ? 'it' : 'ravi', n - 41); for (let s of says) await tell(s); W[k] = .3; await wait(.12); W[k] = .02; await wait(.2); W[k] = .5
}
async function watcher() {   // for one flash of lightning somebody is standing outside, facing in
  if (G.phase !== 'night' || V.on || G.siege || G.hunted || isOut()) return; fig.it.on = true; Object.assign(fig.it, { x: -.95, z: 8.6, y: -.12, yaw: PI, lit: 0 }); lightning(1); await wait(.42); if (!V.on) fig.it.on = false; fig.it.y = 0; delete fig.it.lit
}
/** The log opens itself at the page that explains it. */
export function pageTurn(to = 3) { if (rig.at === 'book') return; W.flicker = .7; play('page', { at: [1.4, .8, .45], g: .9 }); caption('(A page turns on the desk.)', '', 2.6, 2); while (book.top < to && flip(1)); while (book.top > to && flip(-1)); if (rig.at === 'desk') turnTo(1.4, .78, .45) }

// ---- the telephone, the other way ------------------------------------------
on.tapped = t => { G.taps?.push(t) }
on.digit = async n => {
  if (!W.held) return
  G.dialDone = true
  if (G.watch === 'dial') {
    G.dialled = n
    if (n !== 9 && n !== 4) {
      line('busy')
      caption(n === 5 ? '(Range hut. Engaged.)' : n === 2 ? '(Company office. Engaged.)' : '(Engaged.)', '', 1.8, 2)
      tip('Tap 9 for the guardroom or 4 for Medical', Infinity)
      later(2, () => { if (G.watch === 'dial' && G.dialled === n) line('tone') })
    }
    return
  }
  if (G.reveal) return
  if (G.talking) { G.wish = n; return } line(null); G.out = true
  talk(async () => { await wait(.35); if (!W.held) return; if (n === 9) return guardroom(); if (n === 5) return hut(); if (n === 2 || n === 4) { line('ring'); caption('(It rings. Nobody picks up.)', '', 3, 2); return } line('busy'); caption('(Engaged.)', '', 2, 2) })
}
const redial = () => !W.held || G.wish != null   // he put it down, or he is already dialling something else
async function hut() {
  line('ring'); caption('(It rings.)', '', 2.4, 2); let there = !G.rang || G.real === 'range' || G.siege; if (await until(redial, there ? 4.6 : 11)) return
  if (!there) { play('crackle', { via: 'phone', g: .5 }); line('tone'); caption('(Nobody picks up.)', '', 3, 2); return }
  if (!G.rang && !G.siege) { G.missed = false; G.ringing = false; G.call = null; return firstCall(true) }
  if (G.real !== 'range') return copyCall()
  line('open'); await wait(.8); G.found.add('hut'); if (await phone('p_lee', .6) && await phone(G.siege ? 'p_notme' : 'p_nine', .6)) { await crackle(.7, .5); tone() }
}
async function guardroom() {
  if (G.siege) return reveal('dial')
  line('ring'); caption('(It rings.)', '', 2.4, 2); if (await until(redial, 3.4)) return; line('open'); await wait(.4); if (!await phone('g_1', .5)) return
  if (G.told) {
    if (!await phone('g_again', .25)) return
    caption('“Bunk 44 again. We’re one short. Send help.”', '', 2.8, 0)
    if (await until(redial, 2.8)) return
  } else await you('y_missing', .35)
  if (!W.held) return
  G.told = true
  if (await phone('g_book', .4)) tone()
}
// The empty bed above Ravi's. Only the uncorrected count can put somebody here.
// Reuse the draped side-sleeper mesh. Leave the hem resting on the mattress.
export function takeLeesPlace() {
  if (!obj.leeCover) {
    const cover = obj.ravishape.clone()
    cover.geometry = obj.ravishape.geometry.clone()
    const pos = cover.geometry.attributes.position
    const base = new Float32Array(pos.count), rise = new Float32Array(pos.count)
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i)
      base[i] = y + .075 * Math.exp(-((x + .36) ** 2 / .12)) * Math.max(0, Math.min(1, y / .05))
      rise[i] = .044 * Math.min(1, Math.max(0, y / .21)) *
        Math.exp(-((x - .23) ** 2 / .105 + z * z / .078))
    }
    cover.userData = {base, rise}
    cover.scale.set(1,1,1)
    cover.position.set(2.01,1.46,2.55)
    obj.leeCover = cover
    scene.add(cover)
  }
  obj.leeCover.visible = true
  G.occupiedAt = clock.now
}
function upperBunk() {
  const cover = obj.leeCover
  if (!cover?.visible || G.ended) return
  const {base, rise} = cover.userData, pos = cover.geometry.attributes.position
  const t = clock.now - G.occupiedAt
  const breath = G.stolenAt == null ? .5 - .5 * Math.cos(1.75 * t) :
    .5 - .5 * Math.cos(1.75 * (G.stolenAt - G.occupiedAt))
  const movement = G.stolenAt == null ? breath : breath * Math.exp(-5 * (clock.now - G.stolenAt))
  for (let i = 0; i < pos.count; i++) pos.setY(i, base[i] + rise[i] * movement)
  pos.needsUpdate = true
}
// A single pre-call encounter. The normal siege owns V thereafter.
function corridor(dt) {
  if (!G.hunt && !G.hunted && !G.rang && !G.missed && !G.siege && !G.opened &&
      G.phase==='night' && rig.at==='hall' && rig.t===1) {
    G.hunted = true
    G.hunt = startHunt()
    arrive('it',G.hunt.x)
    untip()
    play('h_lee',{at:[G.hunt.x,1.5,-1.14],ref:8,g:1.8})
    caption('Lee. Hey, Lee.', 'Beyond Bunk 43', 2.8, 0)
    tip('Tap the figure to follow, or turn back to 44.',6)
    G.hunt.lastX=rig.p.x
  }
  const h=G.hunt
  if (!h) return
  if (!isOut() || G.opened || G.siege || G.rang || G.phase!=='night') {
    G.hunt=null
    if (!G.siege && !G.opened) { leave(); dread(0,.8); untip() }
    return
  }
  advance(h,dt,rig.p.x,Math.abs(rig.p.x-h.lastX)>.001)
  h.lastX=rig.p.x
  V.tx=h.x; V.speed=h.speed
  V.face=h.state==='lure' || h.state==='retreat' ? -1.57 : 1.57
  if (h.state==='turn' && rig.t===1 && !h.looked && !rig.grab) {
    h.looked=true; turnTo(h.x,1.42,-1.12,2.35)
  }
  const event=h.event
  if (!event) return
  h.event=null
  if (event==='turn') {
    h.looked=false
    W.dip=.17; buzz(25); dread(.6,.25)
    play('boot2',{at:[h.x,.1,-1.15],ref:5,g:1.4})
    caption(h.calls ? '(The footsteps break into a run.)' : 'It turned when my boots scraped the floor.', '', 2, 0)
    tip(h.calls ? 'It heard the knock. Tap to run back to 44.' : 'Stay still. Let it turn away.', 6)
  } else if (event==='rush') {
    rig.shake=.17
    if (h.calls) tip('It heard the knock. Tap to run back to 44.',6)
    else tip('Stay still. You can look around.', 5)
  } else if (event==='listen') {
    play('sleep1',{at:[h.x,1.5,-1.1],ref:3,g:1.3})
    caption('(Breathing. Close enough to touch.)','',2.5,2)
  } else if (event==='safe') {
    G.stayedQuiet=true; G.backBy=clock.now+9; dread(.05,1.5)
    tip('It’s turning away. Tap to get back to 44.',7)
  } else if (event==='gone') {
    G.hunt=null; leave(); dread(.05,1)
  } else if (event==='caught') {
    G.hunt=null; caught()
  }
}
export const stepStory = dt => { corridor(dt); stepDoor(dt); breathe(); upperBunk() }
/** Whoever is under the blanket breathes in it, slowly enough that you have to stop and make sure. */
function breathe() { let o = obj.ravishape.visible ? obj.ravishape : obj.ravicover; if (!(G.phase === 'night' || G.watch === 'line' && G.bedBreath) || !o.visible || abs(o.scale.x - 1) > .001) return; o.scale.y = 1 + (G.bedBreath && !G.still ? .055 * (.5 + .5 * sin(clock.now * 1.55)) : 0) }
