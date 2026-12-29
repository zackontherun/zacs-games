// One night in Bunk 44.
//
// What happened: Lee and Ravi sneaked out to smoke at the range. Ravi fell and could not walk. Lee promised to get
// help, came back, got scared, and answered "Present, Sergeant" when Ravi's name was called.
// The rule: the book must agree with the beds. The book says eight and seven are asleep, so something comes to be the
// eighth. It can only say what it has heard somebody say. Put the book right and it has no reason to stay.
// On some nights Ravi is still at the range and the thing is at the door. On others he has crawled back, and the thing is
// the voice on the phone. The clues are the same in both: who says something new, and who finishes the knock.
import { U, obj } from './gfx'
import { W, book, pages, fig, flip, pic } from './world'
import * as paper from './paper'
import { rig, ST, reset as resetRig, turnTo, clamp, smooth, go } from './rig'
import { play, line, level, dread, hush, silence, A } from './audio'
import { clock, wait, until, clearScenes } from './clock'
import { G, newNight, saved, save, ENDINGS } from './state'
import { memory, caption, tip, untip, titleCard, eyes, clearUi, showMark, hooks } from './ui'
import { on, walk, newRoll, drawRoll, rollPage, boxAt, pen, penHold, penRest, writeTick, resetTouch, SLEEPERS, coverAt, hangUp, putBack, buzz } from './touch'
import { V, arrive, leave, walkTo, knock, shove } from './visitor'
import { evening, found, doorstep, lend, quit } from './evening'
import LINES from './lines'
import { isOut, ajar, trail, dim, clean, neighbour, DOOR, rewrite, reboard } from './outside'
const { random, abs, max, min, sin, floor, PI } = Math
const RBED = [1.95, .75, 2.55], PHONE = [1.72, .88, .24], any = a => a[floor(random() * a.length)]

// ---- speaking -----------------------------------------------------------
let voiceEnd = 0, heard = []
async function speak(name, from, o, gap = .3) {
  while (clock.now < voiceEnd) await until(() => clock.now >= voiceEnd)
  let h = play(name, o), len = h.len || 1.5; voiceEnd = clock.now + len + gap; caption(LINES[name], from, len + .7); heard.push(name); return h
}
lend(speak)
/** Lee, telling it afterwards. */
const tell = async (n, gap) => { let h = await speak(n, '', { via: 'head', g: .95 }, gap); await wait(h.len + (gap ?? .3)) }
/** Lee, out loud, in the room. */
const you = async (n, gap) => { let h = await speak(n, 'You', { via: 'head', g: 1, wet: .35 }, gap); await wait(h.len + (gap ?? .3)) }
const sergeant = async (n, at = [.4, 1.65, 4.2], gap = .2) => { let h = await speak(n, 'Sergeant', { at, g: 2.3, wet: .8 }, gap); await wait(h.len + gap) }
/** On the phone. False if the player put it down. */
async function phone(n, gap = .5, o = {}) { if (!W.held) return false; let h = await speak(n, o.who || 'Phone', { via: 'phone', g: 1.1, ...o }, gap); if (!W.held) { h.stop(); return false } let cut = await until(() => !W.held, h.len + gap); if (cut) { h.stop(); voiceEnd = clock.now } return !cut }

/** Lee, whispering into the phone. False if he has put it down. */
const reply = async (n, gap = .4) => { if (!W.held) return false; await you(n, gap); return W.held }

// ---- things that keep going ---------------------------------------------
async function rings() { for (;;) { if (G.ringing && !W.held) { play('ring', { at: PHONE, g: .85, wet: .6 }); caption('(The duty phone.)', '', 2, 2); W.ring = 1; await until(() => W.held, 1.65); W.ring = 0; await until(() => W.held, 1.2) } else { W.ring = 0; await wait(.15) } } }
async function breathing(at, k, who) { await wait(random() * 3); for (;;) { if (who()) { let h = play('sleep' + k, { at, g: .5, ref: .8, roll: 1.5 }); G.breaths.push(h); await wait(h.len + .3 + random() * 1.4) } else await wait(.4) } }
const holdBreath = () => { for (let h of G.breaths) h.stop(.25); G.breaths = [] }
async function clockwork() { for (;;) { await wait(7); if (G.phase !== 'title' && G.phase !== 'roll') { W.minutes++; if (G.breaths.length > 20) G.breaths.splice(0, 10) } } }
async function weather() { for (;;) { await wait(24 + random() * 38); if (G.phase === 'night' && !G.still) lightning(random() < .5 ? .5 : .9) } }
export function lightning(g = 1) { U.flash.value = g; setTimeout2(.11, () => { U.flash.value = g * .8 }); play('thunder' + (random() < .5 ? 0 : 1), { at: [2, 6, 14], g: .35 + g * .4, delay: 1.1 - g * .5, ref: 6 }) }
const setTimeout2 = async (s, f) => { await wait(s); f() }

// ---- a new night --------------------------------------------------------
function stage() {   // everything back where it belongs
  quit(); silence(); clearScenes(); clearUi(); resetTouch(); leave(); voiceEnd = 0; heard = []
  Object.assign(W, { door: 0, doorTo: 0, bolt: 0, lockRavi: 0, lockRaviTo: 0, lockLee: 0, lockLeeTo: 0, fan: 1, held: false, ring: 0, dawn: 0, torch: false, torchOn: false, torchK: 0, torchSelf: false, torchF: 1, minutes: 1350, rattle: 0, flicker: 0, corrF: 1, tubeF: 1, creep: 0, recv: 0 })
  clean(); Object.assign(W.T, { lamp: 1.5, corr: 1, moon: .9, tube: 0, spill: 0, amb: 1 }); Object.assign(V, { z: undefined, back: 0, quiet: false, inside: false }); fig.ravi.warm = 0
  beds('cover'); U.sat.value = 1; U.shut.value = 0; pic.p_photo.material.uniforms.tCol.value = photos()[0]; orders(0); G.breaths = []; dread(0); hush(1, .5)
}
let ph, od; const photos = () => ph ||= [pic.p_photo.material.uniforms.tCol.value, paper.tex(paper.photo(true))]
/** Once it is at the door, rule 5 on the wall reads the other way round. Nobody points this out. */
const orders = k => { od ||= [pic.p_orders.material.uniforms.tCol.value, paper.tex(paper.art.p_orders(true))]; pic.p_orders.material.uniforms.tCol.value = od[k] }
function beds(k) { obj.ravicover.visible = k === 'cover'; obj.ravioff.visible = k === 'bare'; obj.kitbag.visible = k !== 'shape'; obj.ravishape.visible = k === 'shape'; coverAt(obj.ravicover, 0); coverAt(obj.ravishape, 0) }
export function title() {
  stage(); let r = saved.resume; newNight(r?.real || (saved.nights === 0 ? 'range' : saved.nights === 1 ? 'door' : random() < .5 ? 'range' : 'door')); G.breaths = []; G.phase = 'title'; showMark(false)
  pages([newRoll(saved.nights ? [1, 1, 1, 1, 1, 0, 1, 1] : [1, 1, 0, 0, 0, 0, 0, 0]), paper.blank()[0]]); resetRig('cover'); pen.on = pen.lay = false; tip('Open the strength book', 9999); (async () => { while (G.phase === 'title') { await wait(4 + random() * 5); if (G.phase === 'title') W.flicker = .12 + random() * .3 } })()
}
let begin = async () => {}
export const setAudio = f => { begin = f }
on.title = async () => {
  if (G.phase !== 'title' || G.opening) return; G.opening = true; untip(); begin(); until(() => A.missing, 40).then(no => no && tip('Some sounds could not load. Captions are on.', 6)); play('cover', { at: [1.4, .78, .5], g: .9 }); buzz(14); flip(1); showMark(true); common()
  if (saved.resume) { await wait(1); await eyes(1, .8); await titleCard('0158', 'I will tell it again from here.', 3); night(); return }
  if (!saved.met) { G.eve = true; await wait(1.1); await eyes(1, .9); await evening(); G.phase = 'roll'; pages([newRoll(saved.nights ? [1, 1, 1, 1, 1, 0, 1, 1] : [1, 1, 0, 0, 0, 0, 0, 0]), paper.blank()[0]]); book.sheets[0].f = book.sheets[0].to = 1; book.sheets[0].bend(); book.top = 1; resetRig('cover'); eyes(0, 1.6) } roll()
}
function common() { rings(); clockwork(); weather() }
hooks.again = () => { saved.resume = null; save(); title() }

/** Why Ravi is not always in the same place: Lee has told this many times, and no longer knows which way it went. */
const AGAIN = ['Each time I tell it, he is somewhere else.', 'I was awake. I heard everything.', 'Some nights I open the door.', 'Some nights I pick up the phone.', 'Eight beds. I still count.']
// ---- last parade: the lie -----------------------------------------------
const hover = i => { let b = boxAt(i); pen.tu = (b.x + 4) / 768; pen.tv = (b.y + 2) / 1040; pen.tup = .016 }
async function marked(i, secs) {   // the pencil waits over the box
  G.expect = i; hover(i); let t = 0
  while (!rollPage.ticks[i] && t < secs) { if (await until(() => G.done === i, 1.7)) break; t += 1.7; pen.up = .001; play('tap', { at: [1.46, .78, .45], g: .3, rate: 1.7 }) }
  G.expect = -1; if (G.done !== i) { if (i === 5) caption('(Your hand does it anyway.)', '', 2.8, 2); writeTick(i) } await until(() => rollPage.ticks[i]); G.done = -1
}
on.tick = i => { if (G.expect >= 0 && (G.phase === 'last' ? i === G.expect : abs(i - G.expect) <= 1)) { G.done = G.expect; G.expect = -1; writeTick(G.done); buzz(10) } else if (pen.on) { pen.up = .001; play('tap', { at: [1.46, .78, .45], g: .25, rate: 1.5 }) } }
async function roll() {
  G.phase = 'roll'; G.expect = G.done = -1; go('book', 1.7); play('buzz', { at: [0, 3, 3.7], g: .4 }); W.tubeF = .3; W.T.tube = .95; await wait(.18); W.tubeF = 1.1; await wait(.09); W.tubeF = .2; await wait(.16); W.tubeF = 1
  await wait(1); hover(2); pen.u = .95; pen.v = .7; penHold(); await wait(.25)
  let r = n => speak(n, '', { at: SLEEPERS.find(s => s.n === n.slice(2)).at.map((v, i) => i === 1 ? 1.5 : i === 0 ? v * .5 : v), g: 2, wet: .7 }, .05), all = !saved.nights
  if (all) {   // after the first night he skips to the only box that matters
    sergeant('s_hafiz'); await wait(.75); await r('r_hafiz'); await wait(.25); writeTick(2); await wait(1)
    sergeant('s_lee'); await wait(.65); you('present', .05); setTimeout2(1.6, () => { if (!rollPage.ticks[3]) tip('Tick the box', 5) }); await wait(.5); await marked(3, 14); untip()
    await wait(.35); sergeant('s_lim'); await wait(.6); await r('r_lim'); await marked(4, 9)
  }
  // Nobody answers. Lee breaks under pressure if the player hesitates.
  await wait(.4); let called = sergeant('s_ravi'), told = () => G.done === 5; await wait(.6); hover(5); G.done = -1; G.expect = 5; await called; level('fan', .3, .6)
  if (!await until(told, 2.6)) for (let i = 0; i < 3 && !told(); i++) { play('boot' + i, { at: [.35, .1, 4 - i * .7], g: .8 }); await until(told, .62) }
  if (!told()) await sergeant('s_ravi2', [.4, 1.65, 2.2]); if (!told()) await marked(5, 7); G.expect = -1; await until(() => rollPage.ticks[5]); G.done = -1
  await wait(.55); await you('present', .5); level('fan', 1); lightning(.25); await wait(.8)
  if (all) { sergeant('s_tan'); await wait(.55); await r('r_tan'); await marked(6, 9); await wait(.25); sergeant('s_wee'); await wait(.55); await r('r_wee'); await marked(7, 9) }
  await wait(.4); penRest(); await sergeant('s_out'); play('clack', { at: [-.6, 1.3, .1], g: 1 }); W.T.tube = 0; W.tubeF = 0; for (let i = all ? 0 : 2; i < 4; i++) { play('boot' + i % 3, { at: [.2, .1, 1.5 - i * .8], g: .7 - i * .12 }); await wait(.55) } play('door_open', { at: [0, 1, 0], g: .5, rate: 1.15 }); await wait(.5)
  await eyes(1, all ? 1.6 : .9); play('latch', { at: [0, 1, 0], g: .6 }); hush(.25, .8); await wait(.6)
  if (all || G.eve) await firstWatch()
  await titleCard('BUNK 44', saved.nights ? AGAIN[min(saved.nights, AGAIN.length) - 1] : '0158  ·  Pulau Tekong', all ? 3.4 : 2.6); night()
}

// Lee writes the account himself. The crossed-out lines depend on the handset.
async function firstWatch() {
  W.minutes = 1360
  resetRig('desk')
  hush(.85, 1)
  await eyes(0, 1.5)
  await tell('promised', .5)
  await go('dial', 1.3)
  await memory('Nine for the guardroom. I had my finger in the dial.', 4)
  play('boot1', { at: [0, .1, -.45], g: .94 })
  await wait(.8)
  play('boot2', { at: [0, .1, -.12], g: .9 })
  await memory('Sergeant was still outside. I waited for him to go.', 4)
  for (let i = 0; i < 5; i++) {
    play('boot' + i % 3, { at: [-i * 1.3, .1, -1], g: .7 - i * .11 })
    await wait(.52)
  }
  await eyes(1, 1.2)
  await titleCard('2315', 'He’d been gone half an hour. I was still sitting there.', 4)
  W.minutes = 1395
  await eyes(0, 1.3)
  G.watch = 'ring'
  G.ringing = true
  setTimeout2(3, () => { if (G.watch === 'ring') tip('Pick up the phone', 7) })
  const picked = await until(() => G.watch !== 'ring', 12)
  G.ringing = false
  untip()
  G.entry = picked ? 'cut' : 'missed'
  if (W.held) {
    line('open')
    await wait(.5)
    if (await phone('p_lee', .6)) {
      G.entry = 'ravi'
      if (await phone('p_send', 1.2) && await reply('y_soon', .8)) {
        G.entry = 'soon'
        await phone('p_still', .5)
      }
    }
    if (W.held) {
      play('crackle', { via: 'phone', g: .55 })
      await wait(.8)
      hangUp()
    }
  }
  G.watch = ''
  await go('book', 1.2)
  pages([paper.tonight(G.real, G.entry, true)])
  const cover = book.sheets[0]
  cover.f = cover.to = book.top = 1
  cover.bend()
  play('write', { at: [1.4, .78, .5], g: .65 })
  await memory('The duty officer would read this in the morning.', 3.6)
  for (let i = 0; i < 3; i++) {
    play('write', { at: [1.4, .78, .5], rate: 1.4, g: .8 })
    await wait(.26)
  }
  book.sheets[1].tex.image = paper.tonight(G.real, G.entry, false, true)
  book.sheets[1].tex.needsUpdate = true
  await memory('“Wrong number.” That was the second lie.', 3.6)
  play('rattle', { at: [-.3, 1, -.1], via: 'out', g: .8 })
  W.rattle = .4
  await wait(.6)
  await go('door', 2)
  await memory('Someone tried the handle. I put my hand on the bolt.', 3.6)
  await memory('What if he’d made it back after all?', 2.8)
  G.signal = []
  G.watch = 'tap'
  tip('Knock three times', 7)
  await until(() => G.signal.length === 3, 9)
  G.watch = ''
  untip()
  await wait(1.8)
  if (G.signal.length === 3) {
    // The answer comes from the wrong side of the door.
    play('bed2', { at: RBED, g: 1.3 })
    if (!rig.grab) turnTo(...RBED, 1.3)
    await wait(2)
    for (let i = 0; i < 3; i++) {
      play('knock_me', { at: RBED, g: 1.8, ref: 2 })
      if (i < 2) await wait(clamp(G.signal[i+1] - G.signal[i], .12, 1.2))
    }
    await memory('Three knocks. From his bed, behind me.', 3.2)
    await memory('Ravi would have given me two.', 3)
  } else {
    await memory('I kept the bolt shut. Whoever it was let go of the handle.', 4.2)
  }
  await eyes(1, 1.3)
  hush(.25, .6)
  if (G.eve) saved.met = true
}

// ---- 0158 ---------------------------------------------------------------
async function night() {
  G.phase = 'night'; G.entry ||= saved.resume?.entry; saved.resume = { real: G.real, entry: G.entry }; save(); W.minutes = 118; W.tubeF = 1; U.sat.value = .9; U.hut.value = G.real === 'range' ? 1 : 0; U.hutman.value = G.real === 'range' ? .6 : 0
  pages([newRoll([1, 1, 1, 1, 1, 1, 1, 1]), paper.tonight(G.real, G.entry), paper.faizal(), paper.yeo()]); let c = book.sheets[0]; c.f = c.to = 1; c.bend(); book.top = 1; for (let s of book.sheets) s.bend(); penRest(); resetRig('desk'); rig.oy = -.06
  hush(1, 1.6); SLEEPERS.forEach((s, i) => { if (i !== 1 && i !== 4) breathing(s.at, i % 3, () => G.breath) }); breathing(RBED, 1, () => G.breath && G.bedBreath); G.breath = true
  let slow = !saved.nights; await wait(slow ? .4 : .3); await eyes(0, slow ? 2 : 1.2); await wait(slow ? .7 : .4); G.ringing = true; G.call = firstCall
  if (!saved.nights) setTimeout2(7, () => { if (!W.held && G.ringing) tip('Lift the receiver', 8) })
}
/** One call at a time. A number dialled over somebody's voice goes through as soon as he has finished. */
const talk = async f => { G.talking = true; await f(); G.talking = G.out = false; let n = G.wish; G.wish = null; if (n != null && W.held) on.digit(n) }
on.lift = () => { untip(); if (G.ringing) { G.ringing = false; let c = G.call; G.call = null; if (c) talk(c) } else { line('tone'); G.tone = true } }
on.hang = () => { G.tone = false; if (G.recall) { let c = G.recall; G.recall = null; c() } }
async function firstCall() {
  line('open'); await wait(.6); await reply('y_hello', .5) && await phone('p_lee', .35) && await reply('y_where', .4) && await phone('p_hut', .7) && await phone('p_said', .9) && await reply('y_count', .9) && await phone('p_who', .3)   // the question he came to ask. The line goes before anybody can answer it
  if (W.held) { play('crackle', { via: 'phone', g: .5 }); await wait(.9); line('tone') } badContact(); G.bedBreath = true; play('bed2', { at: RBED, g: 1 }); caption('(A bed creaks behind you.)', '', 2.4, 2); await until(() => !W.held, 4); if (W.held) hangUp()
  await wait(.5); you('y_ravi'); await wait(.4); if (rig.at === 'desk') turnTo(1.95, .7, 2.55, .8); if (!saved.nights) { let t = clock.now; setTimeout2(3.5, () => { if (rig.at === 'desk' && !(G.lastTouch > t)) tip('Drag to look around. Touch what you want to reach.', 9) }) } explore()
}

/** Ravi's torch has always had a loose switch. */
async function badContact() { if (W.torch) return; W.torchSelf = true; play('torch', { at: [1.9, .8, .48], g: .5 }); for (let i = 0; i < 9; i++) { W.torchF = random() < .5 ? .15 : 1; await wait(.05 + random() * .12) } W.torchF = .85; while (!W.torch) { await wait(4 + random() * 5); if (W.torch) break; W.torchF = .1; await wait(.08); W.torchF = .85 } W.torchSelf = false; W.torchF = 1 }
// ---- looking around -----------------------------------------------------
const remember = async () => { if (G.remembered) return; G.remembered = true; if (G.entry) { await tell('nobody', .6); return } if (!G.eve) { await tell('smoke'); await tell('couldnt', .5) } await tell('promised') }
on.find = async id => {
  let first = !G.found.has(id); G.found.add(id); if (!first) return
  if (id === 'boots') { await wait(.6); remember() }
  if (id === 'p_birthday' && !G.siege) {
    await wait(.55)
    if (G.lifted === id && clock.now >= voiceEnd) await memory('He’d borrowed my blue pen for that last line. I’d been looking for it all day.', 5)
  }
}
on.pull = what => {
  if (what === 'rub') { if (!G.confessing) { G.confessing = true; G.rubMax = .3; if (!G.t0) { G.ringing = false; G.call = null; badContact(); G.bedBreath = true; explore() } confess() } return }
  untip(); G.bare = true; beds('bare'); play('blanket', { at: [1.7, .7, 2.5], g: .9 })
  if (what === 'cover') { G.found.add('bed'); G.bedBreath = false; holdBreath(); G.breath = false; hush(.35, .1, 3); caption('(The breathing stops.)', '', 3, 2); dread(.35, .4); setTimeout2(5, () => { G.breath = !G.still; dread(.1) }) }
  if (what === 'shape') { G.shape = false; G.bedBreath = false; holdBreath(); play('present', { at: RBED, g: .5, rate: .94, lp: 1500 }); caption('Present, Sergeant.', 'Under the blanket', 2.6); hush(.2, .08, 3); rig.shake = .5; buzz([20, 30, 60]); dread(.8, .1); setTimeout2(2.5, () => dread(.3)) }
}
on.murmur = s => { if ((s.t || 0) > clock.now) return; s.t = clock.now + 9; play('blanket', { at: s.at, g: .3 }); setTimeout2(.5, () => { play('r_' + s.n, { at: s.at, g: .42, lp: 1300, rate: .88 }); caption('Present, Sergeant…', 'Asleep', 2.2) }) }
on.switch = async () => { W.T.tube = .35; W.tubeF = 1; play('buzz', { at: [0, 3, 3.7], g: .5 }); await wait(.12); W.tubeF = .1; await wait(.2); W.tubeF = 1.2; await wait(.10); W.tubeF = 0; W.T.tube = 0; play('ping', { at: [0, 3, 3.7], g: .3 }) }
on.page = top => { if (top === 'end') { if (G.turnable) { G.turnable = false; again() } return } let n = ['', 'roll', 'tonight', 'faizal', 'yeo'][top]; if (n) G.read.add(n); if (top === 1 && !saved.nights && G.read.has('faizal') && !G.rubTip) { G.rubTip = true; setTimeout2(5, () => { if (rig.at === 'book' && book.top === 1 && !G.confessing) tip('Rub it out', 6) }) } }
on.any = () => { G.lastTouch = clock.now }
async function explore() {
  if (G.t0) return; G.t0 = clock.now; G.lastTouch = clock.now; G.allowBolt = true; let first = !saved.nights, t = () => clock.now - G.t0, ready = () => G.siege || G.found.size >= (first ? 9 : 6) && t() > (first ? 110 : 45) || G.corrected && t() > 30
  // an ear at the door hears the next thing sooner than a man who waits for it
  let lull = async secs => {
    let from = clock.now, cut = () => ready() || G.ear > from + 6 && clock.now - G.ear > 1.6 && G.pressing; await until(cut, first ? secs : secs * .64); await until(() => cut() || clock.now - (G.foundAt || 0) > 11, first ? 26 : 12)   // nobody is hurried away from something he has just found
  }
  nudges(); if (G.real === 'range') setTimeout2(16 + random() * 10, watcher)
  await lull(28)
  if (!G.corrected && !G.siege) {
    await tryDoor(42, ['twoam', 'first'])
    if (G.entry && !G.siege && !G.corrected && !W.held && !G.busy && !G.board[42]) {
      await memory('Bunk 42 had a man in hospital. They’d marked him absent.', 4.6)
      if (!G.siege && !G.corrected && !W.held && !G.busy && !G.board[42])
        await memory('Seven inside. Seven on the board. The footsteps moved on.', 4)
    }
  }
  await lull(27)
  if (!G.corrected && !G.siege) {
    await tryDoor(43, ['second'])
    await wait(2.5)
    if (G.entry && !G.siege && !G.corrected && !W.held && !G.busy) {
      await memory('All eight in Bunk 43 had booked in together. I’d seen them at the jetty.', 5)
      if (!G.siege && !G.corrected && !W.held && !G.busy)
        await memory(G.board[44] ? 'I’d fixed the board outside. My tick was still in the book.' : 'Only our book had a man in it who wasn’t in bed.', 4)
    }
    if (!G.siege && !W.held && !G.corrected) await remember()
  }   // whoever never found the wet boots still has to know what he did
  await lull(first ? 24 : 28); await until(() => !G.peek); if (G.corrected && G.real === 'range') return
  siege()
}
/** When a player is stuck, the room makes a small noise in the right place. Never the same place twice. */
async function nudges() {
  let mark = clock.now, n = 0, done = new Set(), glance = (x, y, z) => { if (clock.now - G.lastTouch > 3 && !G.lifted && rig.at === 'desk') turnTo(x, y, z, .7) }
  while (!G.siege && !G.corrected && G.phase === 'night') {
    await wait(1.5); if (G.found.size !== n) { n = G.found.size; mark = G.foundAt = clock.now } if (clock.now - mark < 15 || clock.now < voiceEnd || W.held) continue; mark = clock.now
    if (!G.found.has('bed') && !done.has('bed')) { done.add('bed'); play('bed2', { at: RBED, g: .9 }); caption('(Ravi’s bed creaks.)', '', 2.6, 2); glance(1.95, .7, 2.55) }
    else if (!G.found.has('lockRavi') && !done.has('r')) { done.add('r'); play('locker_open', { at: [-1, 1.2, .5], g: .5, rate: .85 }); if (!W.lockRaviTo) W.lockRaviTo = .42; caption('(A locker door swings.)', '', 2.6, 2); glance(-.95, 1.2, .5) }
    else if (!G.found.has('boots') && !done.has('l')) { done.add('l'); if (!W.lockLeeTo) W.lockLeeTo = .38; caption('(Dripping, inside your own locker.)', '', 3, 2); glance(-1.55, .9, .5); for (let i = 0; i < 4; i++) { play('drip', { at: [-1.5, .3, .4], g: 1.1 }); await wait(.9) } }
    else if (!G.found.has('hall') && !done.has('o')) { done.add('o'); caption('(Water dripping, out in the corridor.)', '', 3, 2); for (let i = 0; i < 4; i++) { play('drip', { at: [-.4, .1, -1], via: 'out', g: 2 }); await wait(.8) } }
    else if (!done.has('p')) { done.add('p'); if (rig.at !== 'book') pageTurn() }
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
  if (G.phase !== 'night' || V.on) return; fig.it.on = true; Object.assign(fig.it, { x: -.95, z: 8.6, y: -.12, yaw: PI, lit: 0 }); lightning(1); await wait(.42); if (!V.on) fig.it.on = false; fig.it.y = 0; delete fig.it.lit
}

// ---- the third door -----------------------------------------------------
const CUT = Symbol('cut'), over = () => G.phase !== 'siege' && G.phase !== 'night' || G.opened || G.ended || (G.corrected && G.real === 'range')
async function beat(s) { if (await until(over, s) || over()) throw CUT }
async function atDoor(n, g = 1, gap = .3) { if (over()) throw CUT; let h = await speak(n, 'Door', { at: [V.x, V.down ? .6 : 1.5, -.22], via: 'out', g: 2.1 * g }, gap); let stop = await until(over, h.len + gap); if (stop) { h.stop(.05); throw CUT } }
const guard = f => (...a) => f(...a).catch(e => { if (e !== CUT) throw e })
const siege = guard(async () => {
  if (G.siege) return; G.siege = true; G.allowBolt = false; let it = G.real === 'range'; G.breath = false; holdBreath(); W.fan = 0; level('fan', 0, 1.2); level('night', .1, .8); level('rain', .55, 1); dread(.18, 3); G.still = true; await beat(G.hurry ? .8 : 2.2)
  if (it && G.board[42] && !G.hurry) { await firstDoor(); return }
  let open = isOut() || ajar(); if (open) { if (!isOut() || !it) dim('farF'); caption(it ? '(Boots on the stairs.)' : '(Something on the stairs. Dragging.)', '', 3, 2); for (let i = 0; i < 5; i++) { play(it || i % 2 ? 'boot' + i % 3 : 'drag', { at: [-16.4 + i * .2, -.5, -1.1], via: 'out', g: .7 + i * .12 }); await beat(it ? .62 : .9) } if (!isOut() || !it) dim('midF'); await beat(.6); open = isOut() || ajar() } else W.farF = W.midF = 0
  arrive(it ? 'it' : 'ravi', open ? it ? -13.6 : -7.6 : it ? G.hurry ? -4.4 : -7 : -4.2); caption(it ? '(Boots in the corridor.)' : '(One boot. Something dragging.)', '', 3, 2); trail(it ? 'it' : 'ravi', 2); await walkTo(it && !G.hurry && !open ? 3.4 : it ? -.02 : .03, it && (G.hurry || open) ? 1.35 : 0); if (over()) throw CUT; trail(it ? 'it' : 'ravi', 3)
  if (it && G.board[44] && !G.hurry) {   // it heard him say eight. It puts the board right first
    V.quiet = true; await beat(1.2); for (let i = 0; i < 4; i++) { play('write', { at: [-.84, 1.4, -.25], via: ajar() ? undefined : 'out', g: 2.2, rate: .6 + i * .03 }); if (i === 1) caption('(Chalk, on the board outside.)', '', 3, 2); await beat(.55) } reboard(44); await beat(1)
  }
  if (ajar()) { G.atDoor = true; await beat(.5); if (ajar()) { it ? itComesIn() : raviComesIn(); return } }
  if (it && V.x > .5) { if (!G.hurry) await beat(1.8); caption('(The boots come back.)', '', 2.4, 2); await walkTo(-.02, G.hurry ? 1.5 : .95) }
  if (it && W.bolt > .5) { await beat(1.4); W.handle = 1; play('rattle', { at: [-.35, 1, -.05], via: 'out', g: .9 }); caption('(The handle. The bolt is open.)', '', 3, 2); await beat(G.hurry ? 4.5 : 3.2); if (W.bolt > .5) { W.bolt = 1; itComesIn(); return } }
  flickerHall(); if (rig.at !== 'orders') orders(1); await beat(G.hurry ? .5 : 1.6); G.allowBolt = true; G.atDoor = true; saved.nights || setTimeout2(26, () => { if (!G.touchedDoor && !over()) tip('Knock. Or hold your hand against the door and listen.', 7) })
  return it ? theThing() : ravi()
})
/** Bunk 42 says eight and has seven in bed, because he made it say so. It does not need to come any further. */
async function firstDoor() {
  let see = isOut() || ajar(), x = DOOR[42]; caption('(Boots on the stairs.)', '', 3, 2); for (let i = 0; i < 6; i++) { play('boot' + i % 3, { at: [-16.4 + i * .3, -.5 + i * .08, -1.1], via: 'out', g: .8 + i * .14 }); await beat(.62) }
  if (see) { arrive('it', -14.4); await walkTo(x - .05, 1.1); await beat(2.6) } else { dim('farF'); await beat(1.4) }
  G.busy = G.opened = true; showMark(false); untip(); W.creep = 0; G.ringing = false; if (W.held) hangUp(); play('rattle', { at: [x, 1, -.2], via: 'out', g: 1.6, ref: 3 }); caption('(The first door. The handle.)', '', 2.8, 2); await wait(1.7); play('door_open', { at: [x, 1, -.2], via: 'out', g: 2, ref: 3 }); caption('(It opens.)', '', 2.2, 2); await wait(1.2)
  if (see) { W.farF = .02; W.dip = .3; await wait(.3); W.dip = 0; leave(); W.farF = .5 } trail('it', 1); await wait(1); await speak('present', 'Bunk 42', { at: [x, 1.5, .4], via: 'out', g: 2.4, ref: 3 }, .3).then(h => wait(h.len + .6)); play('bed', { at: [x + 1, .7, 2], via: 'out', g: 2.4, ref: 3 }); caption('(Somebody gets into bed.)', '', 2.6, 2); await wait(2.6); play('door_open', { at: [x, 1, -.2], via: 'out', g: 1.4, rate: 1.25, ref: 3 }); await wait(1); hush(1, 2); W.fan = 1; G.breath = true; caption('(Quiet. Eight of them, breathing.)', '', 3, 2); await wait(3.4)
  await tell('first', .6); play('ring', { at: PHONE, g: .8 }); await wait(1.4); await eyes(1, 2.4); play('ring', { at: PHONE, g: .45 }); await wait(1.6); finish('first', ['nobody'])
}
async function flickerHall() { for (let i = 0; i < 7; i++) { W.corrF = .25 + random() * .6; await wait(.05 + random() * .09) } W.corrF = .82 }
const ask = (lines, calls = 9) => { if (!W.held) { G.ringing = true; G.call = lines } else G.recall = () => setTimeout2(2, () => { if (G.called || G.busy) return; G.ringing = true; G.call = lines }) }
/** The bolt starts to move on its own, and has about `secs` seconds to go from wherever it is. */
function creep(secs, cap = 1) { if (G.pressing) { shove(.7); return } let left = max(.3, 1 - W.bolt); W.creep = left / secs; W.creepCap = max(cap, W.bolt); W.creepWarn = 1 - left * .4; caption('(The bolt is sliding open.)', '', 3.4, 2) }

async function theThing() {
  if (G.hurry) {   // somebody has started to rub out the tick, and it has come running
    await knock([.5, .5], { g: 1.15 }); await beat(.5); await atDoor('p_lee', 1.1, .1); G.spoke = true; await beat(.8); creep(15, .8); await beat(3); await atDoor('p_said', 1.1); await beat(9); G.hurry = false
  } else { await knock([.62, .62]); await beat(2.6); await tell('ours'); await beat(1.2); await atDoor('p_lee'); G.spoke = true; await beat(3.2); await atDoor('p_hut'); await beat(6); creep(12, .55); await beat(11) }
  if (W.bolt > .3) { shove(1); await beat(2.4) }; await knock([.62, .62]); await beat(3)
  ask(realCall); await until(() => over() || !G.ringing, 24); if (over()) throw CUT; if (G.ringing) { G.ringing = false; G.missed = true } await beat(12)
  pageTurn(); await beat(7); shove(.8); await beat(2); await atDoor(G.pressed ? 'y_hold' : 'p_said', 1.05); await beat(4); creep(9.5); await beat(13)
  if (G.missed) { ask(realCall); await until(() => over() || !G.ringing, 22); if (over()) throw CUT; G.ringing = false }
  roster(); await beat(19); await knock([.62, .62]); await beat(1.4); await atDoor('present', 1); await beat(8); creep(8.2); await beat(12)
  ask(pleadCall); await until(() => over() || !G.ringing, 24); if (over()) throw CUT; G.ringing = false; await beat(16); pageTurn(true); await beat(10)
  shove(1); await beat(1.5); await atDoor(G.copied ? 'y_door' : 'y_where', .9); await beat(5); creep(7.6); await beat(14); await knock([.62, .62, .62, .62], { g: 1.1 }); await beat(12)
  // it can wait as long as the book does
  await atDoor('p_said', .8); await beat(8); creep(7); await beat(16); await dawnBreak('nobody', ['nobody'])
}
async function realCall() {   // Ravi, at the range: he says things nobody has said before
  line('open'); await wait(.7); if (!await phone('p_still', .5) || !await phone('p_follow', .5) || !await reply('y_door', .6)) return
  if (V.on && !over()) { let h = await speak('y_door', 'Door, in your voice', { at: [V.x, 1.5, -.22], via: 'out', g: 2.3 }, .6); await wait(h.len + .5); G.copied = true; if (!await reply('y_voice', .4) || !await phone('p_you', .7)) return } play('crackle', { via: 'phone', g: .6 }); await wait(.8); if (W.held) line('tone'); if (!over()) creep(9)
}
async function pleadCall() { line('open'); await wait(.6); if (!await phone(G.corrected ? 'p_send' : 'p_still', .7)) return; if (G.corrected) await reply('y_soon', .8); else await phone('p_nine', .6); if (W.held) line('tone') }

async function ravi() {
  await knock([.9, 1.15], { g: .7, low: true }); await beat(2.4); await tell('ours'); await atDoor('d_its', .9); await beat(1.6); await atDoor('d_open', .85); await beat(8)
  await knock([.95, 1.2], { g: .6, low: true }); await beat(5); await atDoor('d_crawl', .9); G.saidCrawl = true; await beat(9)
  ask(copyCall); await until(() => over() || !G.ringing, 26); if (over()) throw CUT; if (G.ringing) { G.ringing = false; G.missed = true } await beat(12)
  await atDoor('d_sunday', .85); await beat(9); pageTurn(); await beat(5); await knock([1.0, 1.35], { g: .5, low: true }); await beat(10); if (!G.corrected && G.missed) { ask(copyCall); await until(() => over() || !G.ringing, 20); if (over()) throw CUT; G.ringing = false }
  await atDoor('d_cold', .8); V.down = 1; play('thump', { at: [0, .4, -.1], via: 'out', g: .5 }); W.rattle = .5; caption('(Something slides down the door.)', '', 3, 2); await beat(6); if (!G.asked) await atDoor('d_hear', .75); await beat(11); if (!G.corrected) roster(); await beat(18)
  await atDoor('d_leave', .7); await beat(12); await knock([1.2, 1.7], { g: .32, low: true }); await beat(15); if (G.called) await beat(18); await knock([1.6], { g: .2, low: true }); await beat(12); G.lost = true
  await dawnBreak(G.called ? 'heard' : 'knuckles', G.called ? [] : ['dawn', 'knuckles', 'cold'])
}
async function copyCall() {   // the first call over again, both halves of it, then something it picked up at the door
  const mine = { who: 'Phone, in your voice' }; line('open'); await wait(.6); if (!await phone('y_hello', .5, mine) || !await phone('p_lee', .35) || !await phone('y_where', .4, mine) || !await phone('p_hut', 1.1) || !await phone('d_open', .8) || !await reply('y_door', .8)) return
  if (!await phone('y_door', .7, mine)) return; G.copied = true; if (!await reply('y_voice', .8)) return; hush(.2, .1, 4); if (!await phone('present', .6, { g: 1.2 })) return; play('crackle', { via: 'phone', g: .8 }); await wait(.8); if (W.held) line('tone')
}
/** It gives back exactly the knock it was given. Ravi finishes it. */
let answering = 0
on.knock = async t => {
  if (G.shutOut) { G.outs = (G.outs || 0) + 1; return }
  G.knocks.push(t); G.touchedDoor = true; let id = ++answering; await wait(1.05); if (id !== answering) return; let k = G.knocks; G.knocks = []; if (!V.on || !G.atDoor || over() || abs(V.x) > .6) return
  let gaps = k.slice(1).map((x, i) => clamp(x - k[i], .12, 1.2)); if (clock.now < voiceEnd) await until(() => clock.now >= voiceEnd)
  if (G.real === 'range') { await knock(gaps, { sound: 'knock_me', g: 1.15, text: k.length === 3 ? '(The same three knocks.)' : '(The same knock.)' }); G.echoed = (G.echoed || 0) + 1; if (G.echoed === 3) { await wait(2.4); if (!over()) shove(.9) } }
  else if (G.lost) return; else { await wait(.35); if (k.length === 3) { await knock([.42], { low: true, g: .75, text: '(Two knocks back.)' }); G.finished = true } else { await knock([], { low: true, g: .5, text: '(One knock. Then he waits.)' }); await wait(.8); if (!over() && !G.asked) { G.asked = true; atDoor('d_hear', .8).catch(() => 0) } } }
}
on.press = v => { G.touchedDoor = true; if (!v) return; G.ear = clock.now; if (!V.on && G.phase === 'night' && !(clock.now < G.earSaid)) setTimeout2(.9, () => { if (G.pressing && !V.on && clock.now > voiceEnd) { G.earSaid = clock.now + 9; caption(G.corrected ? '(Rain. Nobody.)' : QUIET[min(G.ears = (G.ears || 0) + 1, QUIET.length) - 1], '', 3, 2) } }); if (G.siege && !over()) nearness() }
const QUIET = ['(Rain on the parade square. Nobody at our door yet.)', '(Rain in the monsoon drain.)', '(Your own breath on the wood.)']
/** An ear to the wood: whoever it is, he is just as close to the other side. */
async function nearness() {
  let n = ++G.listened; await wait(1.5); if (!G.pressing || over() || n !== G.listened) return; if (!G.atDoor) { await until(() => !G.pressing || over() || G.atDoor); await wait(2) } if (!G.pressing || over() || n !== G.listened) return
  if (!G.pressed) { G.pressed = true; if (G.real === 'range') { await you('y_hold', .8); if (!G.pressing || over()) return } }
  let it = G.real === 'range', at = [V.x, V.down ? .6 : 1.42, -.10], h
  if (it) { h = play('sleep1', { at, via: 'out', g: 1.5, rate: .8 }); caption('(Slow breathing, right against the wood.)', '', 3, 2) } else { h = play('gasp', { at, via: 'out', g: 1.2 }); caption('(Short, shaking breaths.)', '', 3, 2) }
  await until(() => !G.pressing || over(), 4.2); h.stop(.2); if (!G.pressing || over() || !it) return; await wait(1.6); if (G.pressing && !over() && clock.now > voiceEnd) atDoor(G.pressed && n > 1 ? 'y_hold' : 'p_lee', .7).catch(() => 0)
}
on.look = s => { if (ST[s].out) { G.found.add(s === 'd44' ? 'hall' : s) } if (s === 'gap') { G.looks++; if (V.on && G.real === 'range') { V.away = G.looks === 2; V.back = G.looks === 1 ? 0 : G.looks === 2 ? .25 : -.42 } if (V.on && G.looks === 3) play('heart', { via: 'head', g: .5 }) } }
/** The log opens itself at the page that explains it. */
function pageTurn(force) { if (W.held) { until(() => !W.held).then(() => pageTurn(force)); return } if (G.corrected || rig.at === 'book' || (!force && G.read.has('faizal'))) return; let to = force ? 1 : 3; W.flicker = .7; play('page', { at: [1.4, .8, .45], g: .9 }); caption('(A page turns on the desk.)', '', 2.6, 2); while (book.top < to && flip(1)); while (book.top > to && flip(-1)); if (rig.at === 'desk') turnTo(1.4, .78, .45) }
/** Asleep, in the dark, they call the roll. The empty bed answers too. */
async function roster() {
  if (over()) return; let shape = G.bare && !['bed', 'aisle'].includes(rig.at); level('rain', .25, .5); for (let n of ['chin', 'goh', 'hafiz', 'lim']) { let s = SLEEPERS.find(x => x.n === n); play('r_' + n, { at: s.at, g: .34, lp: 1100, rate: .85 }); if (n === 'chin') caption('Present, Sergeant… Present, Sergeant…', 'Asleep', 4); await wait(1.25); if (over()) return }
  await wait(.9); play('present', { at: RBED, g: .85, lp: 2200, rate: .97 }); caption('Present, Sergeant.', G.bare ? 'Ravi’s empty bed' : 'Ravi’s bed', 3); if (shape) { beds('shape'); G.shape = true; G.bare = false; G.bedBreath = true; breathing(RBED, 1, () => G.shape) } dread(.45, .5); await wait(3.5); dread(.2); level('rain', .55, 1.5); pic.p_photo.material.uniforms.tCol.value = photos()[1]; await wait(5); if (G.phase === 'night' && !over() && rig.at !== 'lockRavi') { play('locker_open', { at: [-1, 1.2, .5], g: .55, rate: .8 }); let was = abs(W.lockRaviTo) > 1; W.lockRaviTo = 2.6; caption(was ? '(Something shifts in Ravi’s locker.)' : '(Ravi’s locker swings open.)', '', 3, 2) }
}

// ---- answering the door ---------------------------------------------------
on.unbolt = async () => { if (!G.atDoor) return; buzz(30); if (G.real === 'door' && !G.corrected || G.real === 'door' && V.on) { W.handle = 1; play('drag', { at: [0, .5, -.2], via: 'out', g: .9 }); caption('(He pulls himself up by the handle.)', '', 2.6, 2) } if (G.corrected && G.real === 'range') return; if (G.real === 'range') { await wait(1.3); if (W.bolt > .9 && !over()) itComesIn() } else { await wait(2.6); if (W.bolt > .9 && !over()) raviComesIn() } }
on.open = () => { if (G.morning) { G.morning = 2; return } if (G.opened) return; if (!G.siege || G.corrected && G.real === 'range') { openUp(); return } G.real === 'range' ? itComesIn() : raviComesIn() }
/** Nobody is there yet. The door stays open until he shuts it, and the bolt stays back until he pushes it. */
async function openUp() {
  if (ajar() || G.busy) return; if (W.held) hangUp(); play('latch', { at: [-.3, 1, 0], g: .8 }); play('door_open', { at: [0, 1, 0], g: .8 }); W.doorTo = 1.5; W.T.spill = .9; go('open', 1); await wait(1.7); if (ajar() && !V.on) caption('(Rain. Nobody.)', '', 2.4, 2)
}
on.shut = async () => { if (!ajar()) return; W.doorTo = 0; W.T.spill = 0; play('door_open', { at: [0, 1, 0], g: .6, rate: 1.25 }); await wait(.75); play('latch', { at: [0, 1, 0], g: 1 }); buzz(18); if (!isOut() && !G.opened && rig.at === 'open') go('door', .7); await wait(2.2); if (W.bolt > .5 && !ajar() && !G.opened && !G.boltTold) { G.boltTold = true; caption('(The bolt is still back.)', '', 2.6, 2) } }
on.other = n => { G.found.add('d' + n); neighbour(n) }
/** The boards are copied from the books. Nobody checks them again until morning. */
const DUST = { 42: '(Chalk. It comes off on your finger.)', 43: '(Eight. All in.)', 44: '(Your own handwriting. It comes off on your finger.)' }
on.dust = n => caption(DUST[n], '', 2.8, 2)
on.chalk = async n => {
  let [p, a] = n === 42 ? ['8', '-'] : ['7', '1']; await wait(.5); for (let i = 0; i < 2; i++) { play('write', { at: [DOOR[n] - .84, 1.45, -.2], g: 1, rate: .72 }); await wait(.32) } rewrite(n, p, a); G.found.add('chalk' + n); G.foundAt = clock.now
  caption(n === 42 ? '(Bunk 42. Present, eight.)' : '(Bunk 44. Present, seven.)', '', 3, 2); await wait(1.6); if (G.real !== 'range' || G.siege) return; hush(.3, .3, 2.5); dread(.25, .5); setTimeout2(4, () => G.siege || dread(.1))
}
on.lever = () => caption('(Rusted open.)', '', 2, 2)
on.dab = () => { if (!G.confessing) tip('Rub it out', 4) }
on.locked = part => {
  if (part === 'bolt') {
    if (!G.talking) caption(G.siege ? '(Footsteps outside. I hold the bolt shut.)' : '(The phone. I should get that first.)', '', 2)
    return
  }
  caption(W.bolt > .5 ? '(Your hand will not turn it.)' : '(The bolt is across.)', '', 2, 2) }
function swing() { G.opened = true; showMark(false); if (G.lifted) putBack(); G.busy = true; G.ringing = false; W.creep = 0; untip(); if (W.held) hangUp(); if (!ajar()) { play('latch', { at: [-.3, 1, 0], g: 1 }); play('door_open', { at: [0, 1, 0], g: 1 }) } hush(.25, .2) }
async function itComesIn() {
  if (G.opened || G.busy) return; swing(); if (!['door', 'open'].includes(rig.at)) go('open', 1.1); await wait(.35); V.inside = true; W.doorTo = 1.5; W.T.spill = .7; W.T.lamp = .35; W.corrF = .7; dread(.4, .8); await wait(1.5); play('drip', { at: [0, .1, -.6], g: .8 }); caption('(Nobody.)', '', 1.6, 2); await wait(1.7); await appear(); await wait(.5)
  play('present', { at: [0, 1.5, -.5], g: 1.35, wet: .6 }); caption('Present, Sergeant.', 'You', 2.6); await wait(1.7); await enter(); finish('present', ['morning'])
}
/** One blink of the corridor light, and he is standing where nobody was. */
async function appear() { play('buzz', { at: [0, 2.7, -1.7], g: .7 }); W.corrF = .02; W.T.spill = .1; if (W.torch) W.torchF = 0; await wait(.32); V.away = V.inside = false; V.back = 0; V.x = V.tx = -.02; W.T.spill = .5; dread(.8, .1); buzz([20, 30, 60]); buzzHall() }
/** The corridor light fails for a blink at a time. After each blink he is closer, and he has not moved. */
async function buzzHall() { let z = -1.02; V.z = z; for (let i = 0; i < 26 && G.phase !== 'end'; i++) { if (i % 6 === 5) { W.corrF = .02; play('buzz', { at: [0, 2.7, -1.7], g: .5 }); await wait(.13); V.z = z = Math.min(-.40, z + .16); await wait(.09) } W.corrF = .5 + random() * .12; await wait(.10 + random() * .12) } }
async function enter() { W.corrF = .2; for (let i = 0; i < 2; i++) { play('boot' + i, { at: [0, .1, -.4 + i * .5], g: 1.2 }); await wait(.5) } eyes(1, .75); for (let i = 0, z = V.z ?? -.6; i < 40; i++) { V.z = z + i * .03; await wait(.02) } V.z = undefined; leave(); W.corrF = 1; W.torchF = 1; caption('(Boots. Past you, and on.)', '', 2, 2); for (let i = 0; i < 4; i++) { play('boot' + i % 3, { at: [.2 + i * .32, .1, .6 + i * .55], g: 1.1 - i * .1 }); await wait(.52) } play('bed', { at: RBED, g: 1 }); caption('(Ravi’s bed takes a weight.)', '', 1.9, 2); await wait(1.7); play('sleep1', { at: RBED, g: .9 }); await wait(1.5) }
async function itSlidesIn() {   // the door opens on a dark corridor. The light finds him when the voice does
  if (G.opened || G.busy) return; swing(); W.corrF = .03; await wait(.2); W.doorTo = 1.5; W.T.spill = .06; if (rig.at === 'low') go('lockLee', .6).then(() => turnTo(0, 1.4, -.5, 1.6)); else if (['door', 'lockRavi', 'lockLee', 'bed', 'aisle', 'window'].includes(rig.at)) turnTo(0, 1.4, -.5, 1.6); else go('away', 1.7)
  V.inside = true; dread(.4, .5); W.corrF = .5; await tell('slidback', .8); await appear(); await tell('myown', .1); await enter(); finish('comein', [])
}
async function raviComesIn() {
  if (G.opened || G.busy) return; swing(); let out = isOut(); if (!out && !['door', 'open'].includes(rig.at)) go('open', 1.1); await wait(.4); V.down = 0; fig.ravi.warm = .34; W.corrF = .5; W.doorTo = 1.5; W.T.spill = .6; if (out) { V.tx = V.x; V.face = 1.4; if (abs(rig.p.x - V.x) > 3) { go('d44', clamp(abs(rig.p.x) * .28, 1, 3.4)); await until(() => rig.t >= 1, 4) } V.face = rig.p.x > V.x ? 1.4 : -1.4 } let near_ = out && abs(rig.p.x - V.x) < 1.3, [x, z] = out ? [V.x, -1.15] : [0, -.72]; await wait(.7); turnTo(x - .12, .42, near_ ? z + .2 : z, 1.7); await wait(1.5); turnTo(x + (out ? 0 : .10), near_ ? 1.42 : 1.32, near_ ? z + .26 : z, 1.5); await wait(.8); await tell('wasravi', .1); eyes(1, 1.1); await wait(.7); play('blanket', { at: [0, .6, .2], g: .8 }); play('drag', { at: [0, .1, .3], g: .8 }); tell('pulled', .5); await wait(1.4); play('door_open', { at: [0, 1, 0], g: .7, rate: 1.2 }); leave(); W.doorTo = 0; W.T.spill = 0; await wait(1.8); play('bolt_clack', { at: [-.38, 1.1, .05], g: 1 }); W.bolt = 0; W.T.lamp = 1.5; await wait(1)
  if (G.corrected) { G.busy = false; lastParade(); return }
  play('ring', { at: PHONE, g: .6 }); await tell('secondlater', .6); finish('two', [])
}

// ---- the wrong side of the door -------------------------------------------
/** He was still outside when it came. It goes in, it bolts the door, and it has his voice. */
async function caught() {
  if (G.opened || G.busy) return; G.opened = G.busy = G.siege = true; showMark(false); untip(); W.creep = 0; G.ringing = false; if (W.held) hangUp(); let x = V.x
  play('buzz', { at: [x, 2.7, -1.7], g: .9 }); W.corrF = W.midF = W.farF = .02; V.inside = true; hush(.3, .1); buzz([20, 30, 60]); dread(.7, .2); rig.shake = .5; await wait(.5)
  caption('(Boots. Past you, and in.)', '', 2.4, 2); for (let i = 0, a = min(x, rig.p.x - .6); i < 5; i++) { play('boot' + i % 3, { at: [a + (0 - a) * i / 4, .1, i < 4 ? -.95 : .5], g: 1.15 }); await wait(.5) }
  W.doorTo = 0; W.T.spill = 0; play('door_open', { at: [0, 1, -.1], g: 1, rate: 1.3 }); await wait(.55); play('latch', { at: [0, 1, -.1], g: 1.3 }); rig.shake = .4; leave(); go('shut', max(1, min(3.2, abs(rig.p.x) * .3))); await wait(.7); play('bolt_move', { at: [-.38, 1.15, 0], via: 'out', g: 1.6 }); await wait(.35); play('bolt_clack', { at: [-.38, 1.15, 0], via: 'out', g: 2 }); caption('(The bolt, from the inside.)', '', 2.8, 2); W.bolt = 0; buzz(30); dread(.15, 1)
  await until(() => rig.t >= 1, 4); for (let v of [.3, .05, .5, .1, .62]) { W.corrF = v; await wait(.09) } hush(1, 2); G.knocks = []; G.shutOut = true
  const mine = async secs => { let n = G.outs || 0; await until(() => (G.outs || 0) > n, secs); if ((G.outs || 0) === n) { caption('(Your hand does it anyway.)', '', 2.2, 2); for (let i = 0; i < 3; i++) { play('knock_me', { at: [0, 1.3, -.1], g: 1 }); W.rattle = .12; buzz(14); await wait(.42) } } await wait(1.5) }
  const inside = async (n, z, who = 'Inside') => { let h = await speak(n, who, { at: [.1, 1.5, z], via: 'out', g: 2.1 }, .3); await wait(h.len + .4) }
  await mine(7); await inside('y_ravi', .4, 'Your voice, inside'); await mine(6); await inside('present', .5, 'Your voice, inside'); await wait(.9)
  for (let i = 0; i < 4; i++) { play('boot' + i % 3, { at: [.4 + i * .4, .1, .8 + i * .5], via: 'out', g: 1.2 }); await wait(.5) } play('bed', { at: RBED, via: 'out', g: 2 }); caption('(Somebody gets into bed.)', '', 2.6, 2); await wait(2.2); W.corrF = .05; await wait(.1); W.corrF = .4; await wait(.12); G.shutOut = false; await eyes(1, .5); W.corrF = 1; await tell('ours', .8); finish('outside', ['nobody'])
}

// ---- putting it right -----------------------------------------------------
async function confess() {   // the tick will not come out until he has said it, and until whatever is coming has reached the door
  let t = clock.now, early = G.real === 'range' && !G.atDoor; if (early) { G.hurry = true; siege() }
  until(() => { G.rubMax = clamp(.3 + (clock.now - t) / 6, 0, early && !G.spoke ? .82 : .96); return G.rubMax >= .96 })
  await tell('scared', .25); await tell('present', .4); if (early) await until(() => G.spoke, 16); G.rubMax = 1
}
on.rubbed = async () => {
  G.corrected = true; W.creep = 0; pen.rub = false; orders(0); await wait(.25); play('write', { at: [1.44, .78, .52], g: .9 }); pen.tu = 502 / 768; pen.tv = 890 / 1040; pen.tup = .001; await wait(.45); rollPage.seven = 1; drawRoll(); buzz(18); await wait(.6); penRest()
  G.ringing = false; G.still = false; if (!G.t0) explore(); if (G.real === 'range') { hush(0, .05); dread(0, .2); caption('(Everything stops.)', '', 2.4, 2); W.corrF = 1; V.creep = 0 } await wait(2); await tell('nobody', .5)
  if (G.real === 'range') { hush(1, 1.4); W.fan = 1; G.breath = true; if (V.on) { V.away = true; walkTo(15, 1).then(leave); caption('(The boots go away.)', '', 3, 2) } await wait(7); if (!G.called) { ask(pleadCall); for (let t = 0; !G.called && (t < 75 || W.held && t < 150); t += .5) await wait(.5) } if (!G.called) { dawnBreak('nobody', ['nobody']); return } }
}
on.digit = async n => {
  if (!W.held) return; if (G.talking) { G.wish = n; return } line(null); G.tone = false; G.out = true
  talk(async () => { await wait(.35); if (!W.held) return; if (n === 9) return guardroom(); if (n === 5) return hut(); if (n === 2 || n === 4) { line('ring'); caption('(It rings. Nobody picks up.)', '', 3, 2); return } line('busy'); caption('(Engaged.)', '', 2, 2) })
}
const redial = () => !W.held || G.wish != null   // he put it down, or he is already dialling something else
async function hut() { line('ring'); caption('(It rings.)', '', 2.4, 2); if (await until(redial, G.real === 'range' ? 4.6 : 11)) return; if (G.real !== 'range') { play('crackle', { via: 'phone', g: .5 }); line('tone'); caption('(Nobody picks up.)', '', 3, 2); return } line('open'); await wait(.8); if (!await phone('p_lee', .7)) return; G.found.add('hut'); if (G.siege && !G.corrected) await phone('p_follow', .6); else await phone(G.corrected ? 'p_send' : 'p_nine', .6); if (W.held) { play('crackle', { via: 'phone', g: .5 }); await wait(.7); line('tone') } }
async function guardroom() {
  line('ring'); caption('(It rings.)', '', 2.4, 2); if (await until(redial, 3.4)) return; line('open'); await wait(.4); if (!await phone('g_1', .7)) return
  if (!G.corrected) { if (G.told) if (!await phone('g_again', .5)) return; G.told = true; await wait(.6); await phone('g_book', .4); if (W.held) line('tone'); return }
  if (G.called) { await phone('g_again', .4); if (W.held) line('tone'); return }
  await tell('truth', .4); if (!await phone('g_seven', .6)) return; if (!await reply('y_name', .5)) return; if (!await phone('g_go', .5)) return; G.called = true; if (W.held) line('tone')
  if (G.real === 'range') { await until(() => !W.held, 5); if (W.held) hangUp(); G.busy = true; await wait(1.5); await eyes(1, 1.8); W.fan = 1; await wait(.8); G.busy = false; lastParade('found') }
}

// ---- morning ---------------------------------------------------------------
function dawn() { W.dawn = 1; Object.assign(W.T, { lamp: 0, corr: 2.1, moon: 2.3, tube: .10, spill: 0, amb: 2 }); Object.assign(W.L, W.T); W.doorTo = W.door = 0; W.fan = 1; W.bolt = 0; W.minutes = 360; W.creep = 0; G.still = false; G.siege = false; G.ringing = false; U.hut.value = 0; W.torch = false; leave(); hush(.35, 1); level('night', .3); dread(0) }
async function dawnBreak(id, says) { if (G.opened || G.ended) return; G.busy = true; G.ringing = false; if (W.held) hangUp(); await eyes(1, 2.2); await wait(1); finish(id, says) }
async function morningKnocks() {
  caption('(I tap the desk three times.)', '', 1.7)
  for (let i = 0; i < 3; i++) {
    play('tap', { at: [1.3, .77, .5], g: 1.1, rate: .7 })
    buzz(12)
    await wait(.42)
  }
  await wait(.6)
  play('blanket', { at: RBED, g: .45 })
  caption('(Two knocks from Ravi’s bunk. Just like he promised.)', '', 3)
  for (let i = 0; i < 2; i++) {
    play('knock2', { at: RBED, g: .95, rate: 1.05 })
    await wait(.36)
  }
  await wait(2.4)
}
async function lastParade(say_) {
  if (W.held) hangUp(); if (U.shut.value < .9) await eyes(1, 1); dawn(); G.phase = 'last'; G.done = G.expect = -1; G.bare = true; beds('shape'); G.shape = false; G.breath = true; breathing(RBED, 1, () => G.phase === 'last')
  pages([newRoll([1, 1, 1, 1, 1, 0, 1, 1], true), paper.blank()[0]])
  let c = book.sheets[0]; c.f = c.to = 1; c.bend(); book.top = 1; penRest(); resetRig('book'); play('koel', { at: [2, 4, 14], g: .5, ref: 5 }); await wait(1); if (say_) await tell(say_, .4); await eyes(0, 2.6); await wait(1.2)
  let at = [.3, 1.65, 3.6]; await sergeant('s_lee', at); await you('present', .5)
  // Pay off the range lesson before the player has to decide who is here.
  await morningKnocks()
  await sergeant('s_ravi', at); G.expect = 5; penHold(); hover(5); if (await until(() => G.done === 5, 9)) return eight(); await sergeant('s_ravi2', at); if (await until(() => G.done === 5, 11)) return eight()
  G.expect = -1; penRest(); await sergeant('s_seven', at); await wait(2.2); hush(.05, .1); V.x = 0; await knock([.62, .62], { g: 1.1 }); await wait(.8); await tell('beside', .6); await eyes(1, 1.2); finish('seven', [])
}
async function eight() {
  await until(() => rollPage.ticks[5]); await wait(.4); pen.tu = 440 / 768; pen.tv = 890 / 1040; pen.tup = .001; play('write', { at: [1.44, .78, .52], g: .8 }); await wait(.4); rollPage.total = true; drawRoll(); await wait(1); penRest(); await wait(1.2)
  await eyes(1, 1.4); finish('eight', ['truth'])
}
const LOG = {
  present: ['All present', ['0252  Opened for him.', '0600  Strength 8. Present 8.', 'Nobody asked who answered.']],
  comein: ['Come in, Ravi', ['0247  Bolt open. Not by me.', '0600  Strength 8. Present 8.', 'I still hear myself say it.']],
  nobody: ['Nobody went looking', ['0600  Knocking stopped.', '0640  Found him at the range.', 'The receiver was in his hand.']],
  two: ['Two of us', ['0251  Opened. It was Ravi.', '0252  Phone. Also crying.', 'We don’t pick up any more.']],
  knuckles: ['Split knuckles', ['0600  Opened the door.', 'He had knocked for three hours.', 'I wrote “All asleep”.']],
  heard: ['Did you hear me knock?', ['0410  Party found him. Our door.', 'He asked if I heard him knock.', 'I said no.']],
  seven: ['Strength seven', ['0600  Strength 7. Beds 8.', '0601  Knocking. Third door only.', 'I never wrote him back in.']],
  outside: ['Third door', ['0249  Bolted, from inside.', '0600  Strength 8. Present 8.', 'I heard myself answer.']],
  first: ['First door', ['0249  Bunk 42. Their door, not ours.', '0600  Bunk 42. Present 8.', 'Theirs is still in hospital.']],
  eight: ['Eight', ['0600  Strength 8. Present 8.', 'Confined two weeks. Both of us.', 'He finished the knock.']]
}
/** The endings after which somebody finally walks out to the range. */
const FOUND = ['nobody', 'first', 'present']
async function finish(id, says) {
  if (G.ended) return; G.ended = true; G.busy = true; G.phase = 'end'; saved.resume = null; saved.nights++; if (!saved.found.includes(id)) saved.found.push(id); save(); showMark(false)
  if (U.shut.value < .9) await eyes(1, 1); if (G.real === 'range' && !G.called && FOUND.includes(id)) await found(); if (id === 'knuckles') { dawn(); await doorstep() } dawn(); G.breath = false; beds(id === 'eight' || id === 'two' ? 'shape' : G.bare ? 'bare' : 'cover'); let [c, g] = paper.blank('OCCURRENCES', '29 AUG 96    DUTY RECRUIT: LEE W. M.'); pages([c]); let cv = book.sheets[0]; cv.f = cv.to = 1; cv.bend(); book.top = 1; let sh = book.sheets[1]; sh.bend(); resetTouch(); resetRig('book'); G.phase = 'end'; setTimeout2(3.2, () => showMark(true))
  if (id !== 'eight') play('koel', { at: [2, 4, 14], g: .4, ref: 5, delay: 1.5 }); await wait(.6); eyes(0, 2.4); await wait(1.4); let [name, rows] = LOG[id], talk = (async () => { for (let s of says) await tell(s, .5) })()
  for (let i = 0; i < rows.length; i++) { let x = 60; for (let w of rows[i].split(/(?<=\S)\s+(?=\S)/)) { g.font = '40px blee'; paper.write(g, w, x, 306 + i * 62, 40, 'lee', '#1b2450'); x += g.measureText(w + (/^\d{4}$/.test(w) ? '  ' : ' ')).width; sh.tex.needsUpdate = true; play('write', { at: [1.4, .78, .45], g: .35, rate: .9 + random() * .3 }); await wait(.2 + w.length * .025) } await wait(.5) }
  await talk
  if (G.entry) {
    const sunday = {
      eight: ['On Sunday his mum came to the camp gate with a cake.', 'He picked the peaches off my slice. Just like he always did.'],
      seven: ['On Sunday I took the cake over myself.', '“Where’s Ravi?” she asked. He was standing beside me.'],
      two: ['On Sunday we ate in her kitchen. The phone rang all through lunch.', 'When she got up, we both grabbed her wrist.'],
      heard: ['His mum asked me how long he’d been outside.', 'I showed her the book. I kept my thumb over 2315.'],
      knuckles: ['On Sunday his mum had to feed him his cake.', 'Both hands were bandaged. He told her he’d fallen.'],
      nobody: ['I took the birthday card home to his mum.', 'She asked me when he’d last called. I knew the exact minute.'],
      first: ['On Sunday a mother rang from the hospital asking for Bunk 42.', 'She wanted to know who was sleeping in her son’s bed.'],
      outside: ['On Sunday I rang his mum from the payphone at the jetty.', 'I could hear myself laughing in her kitchen.'],
      present: ['On Sunday his mum laid out three plates.', 'Through the kitchen window I watched the two of us eat.'],
      comein: ['On Sunday I heard three taps on her gate.', 'I was halfway through the second knock before I realised who I was answering.']
    }
    for (const words of sunday[id]) await memory(words, Math.max(3.8, words.length / 15))
  }
  await wait(.5); play('clack', { at: [1.4, .78, .5], g: .5 }); buzz(14); g.textAlign = 'center'; paper.write(g, name, 384, 660, name.length > 18 ? 48 : 60, 'form', '#7a2320'); g.textAlign = 'left'; paper.write(g, 'NIGHTS ON RECORD', 56, 800, 24, 'form', '#3b3f45')
  ENDINGS.forEach((e, i) => { let x = 78 + i * 68; g.strokeStyle = 'rgba(40,50,60,.7)'; g.lineWidth = 2.5; g.strokeRect(x - 20, 830, 40, 40); if (saved.found.includes(e)) paper.tick(g, x, 850) }); sh.tex.needsUpdate = true
  paper.write(g, 'P.T.O.', 640, 985, 30, 'form', '#3b3f45'); sh.tex.needsUpdate = true; await wait(1); G.turnable = true; setTimeout2(7, () => { if (G.turnable) tip('Turn the page', 9999) })
}
async function again() { play('page', { g: .7 }); untip(); await eyes(1, .8); title(); U.shut.value = 1; eyes(0, 1.2) }

// ---- every frame -----------------------------------------------------------
let creepSnd = 0, wasOut = false
export function stepStory(dt) {
  if (W.creep && !G.opened) {
    if (G.bolting) { if (W.bolt < .02) { W.creep = 0 } }
    else if (G.pressing) { G.held = (G.held || 0) + dt; if (G.held > 2.4) { G.held = 0; W.creep = 0; shove(.9) } }
    else { let slip = sin(clock.now * 5.1) + sin(clock.now * 8.3) > -.5 ? 1.45 : .1; if (rig.at === 'book' && !G.confessing) slip *= .5   // it waits for him to finish reading, a little
      W.bolt = min(1, W.bolt + W.creep * slip * dt); if (W.bolt > W.creepWarn) { W.creepWarn = 2; caption('(The bolt is nearly out.)', '', 3, 2); play('bolt_clack', { at: [-.38, 1.15, .02], g: .7, rate: .8, ref: 1.8 }); buzz(20) } if (clock.now > creepSnd) { creepSnd = clock.now + 1.6; play('bolt_creep', { at: [-.38, 1.15, .02], g: 1.1, ref: 1.8 }) } if (W.creepCap < 1 && W.bolt >= W.creepCap) { W.creep = 0; play('bolt_clack', { at: [-.38, 1.15, .02], g: .8, ref: 1.8 }) } if (W.bolt >= 1) { W.creep = 0; play('bolt_clack', { at: [-.38, 1.15, .02], g: 1.2, ref: 2 }); itSlidesIn() } }
  }
  // his whole weight on the wood walks the bolt home again
  if (G.siege && G.pressing && !G.bolting && !G.opened && W.bolt > 0 && W.bolt < 1) { W.bolt = max(0, W.bolt - .15 * dt); if (!W.bolt) { W.creep = 0; play('bolt_clack', { at: [-.38, 1.15, .02], g: .9, ref: 1.8 }); buzz(22) } }
  let o = isOut() && rig.t > .5; if (o !== wasOut) { wasOut = o; level('rainOut', o ? 3 : 1, .5) }
  if (o && V.on && G.siege && !G.opened && !G.busy && !(G.corrected && G.real === 'range') && V.x > rig.p.x - (G.real === 'range' ? 1.1 : 1.6) && V.x < rig.p.x + 1.2) G.real === 'range' ? caught() : raviComesIn()
  // each tube dies as he passes under it
  if (V.on && G.siege && G.real === 'range' && !G.busy && !G.corrected) { if (V.x > -10.4 && V.x < -6 && W.farF > .9) dim('farF'); if (V.x > -5 && V.x < 0 && W.midF > .9) dim('midF') }
  if (G.phase === 'night' || G.phase === 'siege') W.T.amb = ['low', 'lockLee', 'lockRavi'].includes(rig.at) ? rig.at === 'low' ? 3.4 : 2.2 : 1   // eyes get used to the inside of a locker
  rig.breath += ((G.pressing ? .35 : G.siege ? 1.9 : 1) * (saved.sway ? 1 : .15) - rig.breath) * .02
}
