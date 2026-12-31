// Touch. Finds what is under the finger and lets the hand do the obvious thing with it.
import { Quaternion, Vector3 } from 'three'
import { scene, cam, obj, pics } from './gfx'
import { W, V, pic, book, rayAt, onPlane, hitBox, dialAt, dialPoint, pagePoint, holdPencil, flip, screen, across, nearest } from './world'
import * as paper from './paper'
import { rig, go, look, ST, clamp, smooth, turnTo, lens } from './rig'
import { hand, reach, drop } from './hand'
import { play, line, A } from './audio'
import { G, saved } from './state'
import { caption, tip, untip, meant } from './ui'
import { clock, wait } from './clock'
import { note } from './log'
import { lay, slide, carry, DESK, fist } from './match'
const { abs, min, max, exp, hypot, PI, floor } = Math
/** The story listens here. */
export const on = { knock() {}, tick() {}, lift() {}, hang() {}, digit() {}, unbolt() {}, open() {}, find() {}, rubbed() {}, page() {}, title() {}, murmur() {}, switch() {}, locked() {}, press() {}, look() {}, pull() {}, any() {}, lever() {}, dab() {}, shut() {}, other() {}, dust() {}, take() {}, push() {}, tapped() {}, retryCall() {} }
export const buzz = p => { try { navigator.vibrate?.(p) } catch {} }
const UP = V(0, 1, 0), TABLE = { sx: .20, sy: -.42, sz: -.30 }   // over the desk the arm comes in low, from the right
let handOff = 0
/** Reach out, touch, and let go again after a moment. */
export function touch(at, pose, tip, secs = .55, up = UP) { reach(() => ({ at, up }), pose, tip); handOff = clock.now + secs }
const letGo = (secs = .12) => { handOff = clock.now + secs }

// ---- walking ------------------------------------------------------------
export async function walk(name) {
  if (G.hunt && name==='d42' && rig.at!=='d43') name='d43'
  let from = ST[rig.at].out, to = ST[name].out   // in and out only through the door, and round the corner first
  if (from && !to) { if (name === 'door') name = 'open'; if (['d43', 'd42'].includes(rig.at) && !await walk('d44')) return false; if (name !== 'open' && !await walk('open')) return false }
  if (to && !from && !['door', 'open'].includes(rig.at) && !await walk('open')) return false
  if (W.held && !['desk', 'dial'].includes(name)) hangUp()
  if (G.lifted) putBack()
  if (rig.at !== name) { if (ST[name].stand || ST[rig.at].stand) play('cloth', { g: .25 }); drop(); on.look(name) }
  const arrived = await go(name)
  if (arrived && from && name === 'open' && rig.at === 'open' && G.phase === 'night') on.returned()
  if (arrived && name === 'book' && rig.at === 'book' && G.phase === 'night') on.page(book.top)
  return arrived
}
const ready = t => !t.at || (t.at.includes(rig.at) && rig.t > .8)

// ---- telephone ----------------------------------------------------------
export function lift() {
  if (W.held) return; W.held = true; W.liftedAt = clock.now; W.hangAsk = 0; W.ring = 0; play('pick', { at: [1.72, .9, .25], g: .8 }); buzz(12)
  reach(() => ({ at: V(.012, .012, .022).applyQuaternion(obj.receiver.quaternion).add(obj.receiver.position), up: V(1, .3, .55).transformDirection(cam.matrixWorld) }), 'grip', 'm'); handOff = Infinity; on.lift()
}
export function hangUp() { if (!W.held) return; W.held = false; line(null); play('clack', { at: [1.72, .85, .25], g: .7 }); letGo(.4); on.hang() }
/** A finger that lands on the phone, or beside it, while the receiver is up. An impatient second tap is not a wish to hang up:
 *  nothing happens until the receiver has settled, and somebody who is still speaking is only cut off by two taps. True if he put it down. */
export function putDown() {
  if (!W.held || clock.now - W.liftedAt < 2.4) return false
  if (G.talking && !(clock.now < W.hangAsk)) { W.hangAsk = clock.now + 3.2; tip('Tap once more to hang up', 3); return false }
  untip(); hangUp(); return true
}
let spin = null   // the finger wheel: { turn, full, back }
export const holeMax = i => paper.dialAngle(i) + .24
function dialing(i, a0) {
  spin = { i, turn: 0, full: false, back: false, last: 0 }; handOff = Infinity
  reach(() => ({ at: dialPoint(i, W.dial), up: V(0, 1, .3), ...TABLE }), 'point', 'i')
  return {
    move(x, y) {
      const { a, r } = dialAt(x, y)
      // The 9 and 0 holes travel almost a full circle. Unwrap each movement
      // separately. Crossing the spindle should never jump the wheel forward.
      if (r < .014) { a0 = null; return }
      if (a0 !== null) {
        const delta = Math.atan2(Math.sin(a0 - a), Math.cos(a0 - a))
        turnDial(clamp(spin.turn + delta, 0, holeMax(i)))
      }
      a0 = a
    },
    up(p) { if (p.cancelled) spin.full = false; else if (!p.moved) { spin.auto = true; return } spin.back = true; letGo(.2) }
  }
}
function turnDial(t) { let s = spin; s.turn = t; W.dial = t; if (abs(t - s.last) > .13) { s.last = t; play('ratchet', { at: [1.71, .85, .33], g: .35, rate: .8 }) } if (!s.full && t > holeMax(s.i) - .07) { s.full = true; play('tap', { at: [1.71, .85, .33], g: .9 }); buzz(10) } }
function stepDial(dt) {
  let s = spin; if (!s) return
  if (s.auto) { turnDial(min(holeMax(s.i), s.turn + dt * 7)); if (s.full && s.turn >= holeMax(s.i) - .001) { s.auto = false; s.back = true; letGo(.1) } }
  if (s.back) { s.turn = max(0, s.turn - dt * 5.6); W.dial = s.turn; if (abs(s.turn - s.last) > .24) { s.last = s.turn; play('ratchet', { at: [1.71, .85, .33], g: .5 }) } if (s.turn === 0) { let n = (s.i + 1) % 10; spin = null; if (s.full) on.digit(n) } }
}

// ---- strength book ------------------------------------------------------
const PW = paper.PAGE[0], PH = paper.PAGE[1]
export const boxAt = i => ({ x: 650, y: paper.row(i) - 12 })
export const bookPoint = r => { let p = onPlane(r, 1, book.y + .015); return p && { u: (p.x - book.x) / book.w + .5, v: (p.z - book.z) / book.h + .5, p } }
export const rollPage = { base: null, page: null, ticks: [], smudge: 0, seven: 0, thumb: 0 }
/** How he ticked Ravi in: the slope of the stroke and how long the finger stayed. The book copies it later. */
export const hand5 = () => saved.stroke || { tilt: 0, hold: .3 }
// ---- the one row that matters ---------------------------------------------
const LINE = 628   // Ravi's row, through the middle of his box
const inset = k => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sa' + k)) || 0
/** Tan leans over Ravi's line until a thumb can tell the name from the box. The count, the pencil and a clear strip for the
 *  instruction stay in the same view: above the page on an upright phone, beside it on one held sideways. */
export function frameRow() {
  const wide = innerWidth > innerHeight, t = Math.tan(lens() * PI / 360), unit = book.w / PW
  let s, x, y, u   // css pixels to one unit of the page, and where on the screen the unit (u, 898) goes: the line with the count
  if (wide) {
    s = .54; u = 0; x = min(max(innerWidth * .32, 150 + inset('l')), innerWidth - 748 * s - inset('r')); y = innerHeight - 24 - inset('b')
    document.documentElement.style.setProperty('--margin', x + 'px')
  } else {
    const top = 62 + inset('t'), low = innerHeight - 88 - inset('b')
    s = min(innerWidth / 668, (low - top) / 850); u = 384; x = innerWidth / 2; y = low - .35 * max(0, low - top - 860 * s)
  }
  const a = 1.351, f = V(0, -Math.sin(a), -Math.cos(a)), up = V(0, Math.cos(a), -Math.sin(a)), far = unit * innerHeight / (2 * t * s)
  const ray = f.clone().addScaledVector(V(1, 0, 0), (x / innerWidth * 2 - 1) * t * cam.aspect).addScaledVector(up, (1 - 2 * y / innerHeight) * t)
  const p = pagePoint(u / PW, 898 / PH).addScaledVector(ray, -far)
  ST.decide = { p: p.toArray(), at: p.clone().add(f).toArray(), look: [.05, .06, .05] }
}
export const lean = (secs = 1.2) => { frameRow(); return go('decide', secs) }
/** The phone was turned while he was bent over the row. */
export function reframe() { if (rig.at !== 'decide') return; frameRow(); rig.p.set(...ST.decide.p); rig.ox = rig.oy = 0; if (rig.from) rig.from.b.copy(rig.p) }
/** What is under the finger on Ravi's line: 'name', 'box' or nothing. Both are measured in pixels from the ink, and the strip
 *  between them belongs to neither. slack: how far a thumb may drift without letting go. */
export function choiceAt(x, y, slack = 0) {
  const q = bookPoint(rayAt(x, y)); if (!q) return ''
  const at = (u, v) => screen(pagePoint(u / PW, v / PH)), gap = (a, b, n) => hypot(a.x - b.x, a.y - b.y) / n
  const sx = gap(at(600, LINE), at(700, LINE), 100), sy = gap(at(650, LINE - 50), at(650, LINE + 50), 100), u = q.u * PW
  if (abs(q.v * PH - LINE) * sy > min(24, 62 * sy * .72) + slack) return ''
  if (u > 650 - max(34, 23 / sx) - slack / sx && u < PW + 6) return 'box'
  return u > 44 && u < 482 + slack / sx ? 'name' : ''
}
const row = { on: '' }
/** The pencil goes to whichever he means, and the ink under it darkens, before anything is decided. */
function mean(what) {
  if (row.on === what) return; row.on = what; drawRoll()
  if (what) { const b = what === 'box' ? [654, 624] : [470, 634]; penHold(); pen.tu = b[0] / PW; pen.tv = b[1] / PH; pen.tup = .004 } else penRest()
}
const choosing = () => G.deciding && !G.verdict || G.paradeChoice && !G.morningAnswer
function deciding(p) {
  const what = choiceAt(p.x0, p.y0); let live = !!what
  if (live) { mean(what); buzz(8); play('tap', { at: [1.46, .78, .45], g: .22, rate: 1.4 }) }
  return {
    move(x, y) { if (live && choiceAt(x, y, 9) !== what) { live = false; mean('') } },   // sliding away is how to say no
    up(q) {
      mean(''); if (!live || q?.cancelled || !choosing()) return
      if (G.paradeChoice) G.morningAnswer = what === 'name' ? 'ask' : 'tick'
      else {
        G.verdict = what === 'name' ? 'missing' : 'present'
        const b = boxAt(5), c = screen(pagePoint(b.x / PW, b.y / PH))
        saved.stroke = { tilt: +clamp((q.x - c.x) / 60, -.3, .3).toFixed(3), hold: +clamp(clock.now - p.t0, .12, 1.1).toFixed(2) }
      }
      buzz(18)
    }
  }
}
const copy = c => { let d = document.createElement('canvas'); d.width = c.width; d.height = c.height; d.getContext('2d').drawImage(c, 0, 0); return d }
export function newRoll(ticks, morning = false) { let r = rollPage; r.base = paper.roll([], morning); r.total = ticks.every(t => t); r.page = copy(r.base); r.ticks = ticks.slice(); r.smudge = r.seven = r.thumb = 0; r.drops = []; drawRoll(); return r.page }
export function drawRoll(fresh = -1, k = 1) {
  let r = rollPage, g = r.page.getContext('2d'); g.drawImage(r.base, 0, 0)
  if (G.deciding || G.paradeChoice) {
    g.save(); g.fillStyle = row.on === 'name' ? 'rgba(120,34,12,.42)' : 'rgba(172,65,20,.15)'; g.fillRect(102,599,400,56)
    if (row.on === 'name') { g.fillStyle = '#5d1a0e'; g.fillRect(122,650,346,5) }
    if (row.on === 'box') { g.fillStyle = 'rgba(120,34,12,.42)'; g.fillRect(617,600,66,55) }
    g.strokeStyle = row.on === 'box' ? '#5d1a0e' : '#872f1b'; g.lineWidth = row.on === 'box' ? 8 : 4; g.strokeRect(617,600,66,55); g.restore()
  }
  if (G.secondMark) paper.tick(g, 578, boxAt(5).y, G.secondMark, '#342b26')
  if (G.phase === 'roll' && G.verdict === 'missing') paper.write(g,'MISSING',476,638,25,'form','#84291f')
  r.ticks.forEach((t, i) => { if (t || i === fresh) { let b = boxAt(i); paper.tick(g, b.x, b.y, i === fresh ? k : 1, undefined, 1, i === 5 && G.phase !== 'last' ? hand5().tilt : 0) } })
  if (r.thumb) paper.thumb(g, 462, 878, r.thumb)
  if (r.smudge && !r.ticks[5]) { let b = boxAt(5); paper.tick(g, b.x, b.y, 1, `rgba(27,36,80,${r.smudge < 1 ? .80 - .46 * r.smudge : .05})`); g.fillStyle = `rgba(196,186,160,${.55 * r.smudge})`; for (let i = 0; i < 16; i++) { g.save(); g.translate(b.x + (i * 37 % 60) - 30, b.y + (i * 23 % 44) - 22); g.rotate(-.5); g.fillRect(-18, -3, 36, 5); g.restore() } g.fillStyle = `rgba(70,60,60,${.16 * r.smudge})`; for (let i = 0; i < 9; i++) { g.save(); g.translate(b.x + (i * 29 % 70) - 35, b.y + (i * 31 % 50) - 25); g.rotate(-.6); g.fillRect(-22, -2, 44, 3); g.restore() } if (r.ticks[5]) paper.tick(g, b.x, b.y) }
  if (r.total) { paper.write(g, '8', 440, 904, 54, 'lee', '#1b2450'); if (!r.seven) paper.write(g, '0', 655, 904, 50, 'lee', '#1b2450') }
  if (r.seven) { if (r.total) paper.scribble(g, 432, 886, 44, '#3a3836', 5); paper.write(g, '7', 486, 904, 54, 'lee', '#3a3836'); paper.write(g, '1', 658, 904, 50, 'lee', '#3a3836') }
  for (const [x, y, d] of r.drops || []) { const k = g.createRadialGradient(x, y, 1, x, y, d * 1.5); k.addColorStop(0, 'rgba(46,50,72,.34)'); k.addColorStop(.7, 'rgba(70,60,48,.30)'); k.addColorStop(.86, 'rgba(60,48,34,.46)'); k.addColorStop(1, 'rgba(70,58,40,0)'); g.fillStyle = k; g.beginPath(); g.ellipse(x, y, d * 1.5, d * 1.35, .3, 0, 7); g.fill() }
  let sheet = book.sheets.find(s => s.canvas === r.page); if (sheet) sheet.tex.needsUpdate = true
}
const LEAN = V(.80, .46, .60).normalize()
export function pencilAt(u, v, up = .002, rubbing = false) {
  let p = pagePoint(u, v, up); if (rubbing) holdPencil(p.clone().addScaledVector(LEAN, .1695), LEAN.clone().negate()); else holdPencil(p, LEAN); return p
}
export const pen = { u: .87, v: .42, up: .02, tu: .87, tv: .42, tup: .02, on: false, rub: false, lay: false }
export function penHold(v = true) { pen.on = v; if (v) { pen.lay = false; reach(() => ({ at: pen.p.clone().addScaledVector(LEAN, pen.rub ? .070 : .060), up: V(-.45, 1, .25), ...TABLE }), 'pinch', 'i'); handOff = Infinity } else letGo(0) }
export function penRest() { pen.on = false; pen.lay = true; letGo(0) }
let writing = null
/** Back at the roll, once he has read why it matters, the pencil is already in his hand with the rubber end down over Ravi's tick. */
function offer() {
  let want = G.phase === 'night' && !G.busy && !G.corrected && rig.at === 'book' && rig.t >= 1 && book.top === 1 && book.sheets[1]?.f < .05 && (G.reveal || G.read?.has('faizal')) && !ptr?.h && !rubs
  if (want && !pen.on) { let b = boxAt(5); pen.offer = pen.rub = true; pen.tu = b.x / PW + .02; pen.tv = b.y / PH + .03; pen.tup = .012; penHold() }
  else if (!want && pen.offer) { pen.offer = false; if (!ptr?.h) { pen.rub = false; penRest() } else if (!G.rubbing) { pen.on = pen.rub = false; pen.lay = true } }
}
export function writeTick(i) { writing = { i, k: 0 }; play('tick', { at: [1.46, .78, .45], g: .8 }) }
function stepPen(dt) {
  if (rubs?.alone) { if (rig.at === 'book' && book.top === 1) stepRub(dt); else endRub() } offer()
  let k = 1 - exp(-dt * 13); pen.u += (pen.tu - pen.u) * k; pen.v += (pen.tv - pen.v) * k; pen.up += (pen.tup - pen.up) * k
  if (writing) { let w = writing; w.k = min(1, w.k + dt * 2.6); let b = boxAt(w.i), a = min(1, w.k * 2.6), c = max(0, (w.k - .38) / .62), x = b.x - 20 + 15 * a + (c ? 33 * c : 0), y = b.y - 2 + 20 * a - 46 * c; pen.u = pen.tu = x / PW; pen.v = pen.tv = y / PH; pen.up = .0006; pen.tup = .0006; drawRoll(w.i, w.k); if (w.k === 1) { rollPage.ticks[w.i] = 1; drawRoll(); writing = null; pen.tup = .018 } }
  if (pen.on) pen.p = pencilAt(pen.u, pen.v, pen.up, pen.rub); else if (pen.lay) { let top = book.sheets[book.top]; if (top && top.canvas === rollPage.page && top.f < .05) holdPencil(pagePoint(rig.at === 'decide' ? .915 : .93, .86, .005), V(-.04, .012, -1)); else holdPencil(pagePoint(1.10, .86, -.012), V(.06, .01, -1)) } else holdPencil(null, UP, false)
}
/** The rubber end of the pencil on Ravi's tick. Holding still is enough, because his hand rubs by itself; scrubbing is faster.
 *  Past half way he finishes it whether the finger stays or not, so a tick that looks gone is gone. A swipe that only starts here turns the page. */
let rubs = null
function rubbing(p) {
  let lx = p.x0, ly = p.y0, t0 = clock.now, path = 0, page = null; const b = boxAt(5), home = { u: b.x / PW, v: b.y / PH }
  pen.offer = false; rubs = { at: { ...home }, home, begun: false, sound: 0, alone: false }; G.rubbing = pen.rub = true; penHold(); pen.tup = .001; pen.tu = home.u; pen.tv = home.v
  return {
    step(dt) { if (!page && (rubs?.begun || clock.now - t0 > .4)) stepRub(dt) },
    move(x, y) {
      if (page) return page.move(x, y); if (!rubs) return
      let q = bookPoint(rayAt(x, y)), d = hypot(x - lx, y - ly); lx = x; ly = y; path += d; if (!q) return
      let out = abs(q.u - home.u) > .15 || abs(q.v - home.v) > .075
      if (out && !rubs.begun) { rubs = null; G.rubbing = pen.rub = false; penRest(); page = paging(p); return page.move(x, y) }
      rubs.at.u = clamp(q.u, home.u - .05, home.u + .05); rubs.at.v = clamp(q.v, home.v - .03, home.v + .03); if (!out && (rubs.begun || path + (G.scrubs || 0) > (abs(x - p.x0) > abs(y - p.y0) ? 12 : 42))) rub(min(d, 40) / 700)
    },
    up(q) { if (page) return page.up(q); if (!rubs) return; if (!rubs.begun) { G.scrubs = (G.scrubs || 0) + path; play('tap', { at: [1.46, .78, .47], g: .3 }); on.dab() } if (G.rub > .5 && !G.corrected && !q?.cancelled) rubs.alone = true; else endRub() }
  }
}
function endRub() { rubs = null; G.rubbing = pen.rub = false; if (!G.corrected) penRest() }
function rub(d) {
  if (G.corrected || G.busy || G.phase !== 'night') return; let r = rubs; if (!r.begun) { r.begun = true; on.pull('rub') } G.rub = min(G.rubMax ?? 1, G.rub + d); rollPage.ticks[5] = 0; rollPage.smudge = max(.10, G.rub); drawRoll()
  if (clock.now > r.sound) { r.sound = clock.now + .17; play('rub', { at: [1.46, .78, .47], g: .7, rate: .9 + Math.random() * .25 }) } if (G.rub >= 1) { G.corrected = true; endRub(); on.rubbed() }
}
function stepRub(dt) { let r = rubs; if (!r) return; if (G.busy || G.phase !== 'night') { endRub(); return } let w = clock.now * 15; pen.tu = r.at.u + .030 * Math.sin(w); pen.tv = r.at.v + .012 * Math.sin(w + .5); rub(dt * (r.alone ? .36 : .27)) }
function paging(p) {
  let b = book, n = b.sheets.length - 1, mode = 0, s = null, near = false, py = p.y0
  const from = bookPoint(rayAt(p.x0, p.y0))
  return {
    step() {
      if (near || mode || !from || b.top < 2 || G.phase !== 'night' || rig.at !== 'book' || rig.t < 1 || clock.now - p.t0 < .3) return
      near = true; buzz(8); untip(); readFrom(from.v); go('reading', .45)
    },
    move(x, y) {
      if (near) { ST.reading.v = clamp(ST.reading.v - (y - py) / innerHeight * .8, .16, .86); py = y; readFrom(ST.reading.v); if (rig.at === 'reading' && rig.t >= 1) rig.p.set(...ST.reading.p); else if (rig.from) rig.from.b.set(...ST.reading.p); return }
      let d = (p.y0 - y) / (innerHeight * .34); if (!mode && abs(d) > .03) { mode = d > 0 ? (b.top < n ? 1 : 0) : (b.top > 1 ? -1 : 0); if (!mode) { mode = 2; return } s = mode > 0 ? b.sheets[b.top] : b.sheets[b.top - 1]; s.held = true; play('page', { at: [1.4, .78, .45], g: .55, rate: .95 }); reach(() => ({ at: pagePoint(.80, clamp(.97 - s.f * 1.5, -.3, .97), .012 + .10 * Math.sin(PI * clamp(s.f))), up: V(-.2, 1, .2), ...TABLE }), 'pinch', 'i'); handOff = Infinity }
      if (s) s.to = mode > 0 ? clamp(d) : clamp(1 + d)
    },
    up(q) {
      if (near) { go('book', .45); return }
      if (s) { s.held = false; let k = mode > 0 ? s.to : 1 - s.to; if (!q.cancelled && k > .22) { flip(mode); on.page(b.top) } else s.to = mode > 0 ? 0 : 1; letGo(.1) }
      else if (!q.cancelled && !q.moved && !mode) { let e = bookPoint(rayAt(q.x, q.y)); if (e && e.v > .55 && b.top < n) { flip(1); play('page', { at: [1.4, .78, .45], g: .55 }); on.page(b.top) } else if (e && e.v < .2 && b.top > 1) { flip(-1); play('page', { at: [1.4, .78, .45], g: .55 }); on.page(b.top) } }
    }
  }
}

/** The page fills the width of the glass, whichever way it is held, with line v of it in the middle. */
function readFrom(v) {
  const t = Math.tan(lens() * PI / 360), wide = book.w * (cam.aspect > 1 ? 1.06 : .86), d = max(.13, wide / (2 * t * cam.aspect)), p = pagePoint(cam.aspect > 1 ? .5 : .46, v)
  ST.reading.v = v; ST.reading.p = [p.x, p.y + d, p.z + .012]; ST.reading.at = p.toArray()
}

// ---- small things that can be picked up ---------------------------------
let L = null
const wp = new Vector3(), wq = new Quaternion()
export function inspect(name) {
  let m = pic[name]; if (L) return; L = { name, m, parent: m.parent, p0: m.position.clone(), q0: m.quaternion.clone(), pr: m.material.uniforms.probe.value.clone(), k: 0, to: 1 }; scene.attach(m); L.p1 = m.position.clone(); L.q1 = m.quaternion.clone(); G.lifted = name; play('page', { g: .35, rate: 1.25 })
  let w = pics[name].w, h = pics[name].h, t = Math.tan(cam.fov * PI / 360); L.d = max(w / (2 * t * cam.aspect * .74), h / (2 * t * .52)); m.material.uniforms.probe.value.set(.30, .22, .8)
  reach(() => ({ at: V(w * .43, -h * .44, .001).applyQuaternion(m.quaternion).add(m.position), up: V(.5, .45, .7).transformDirection(cam.matrixWorld) }), 'pinch', 't'); handOff = Infinity; on.find(name)
}
export function putBack() { if (!L || !L.to) return; L.to = 0; letGo(.05); play('page', { g: .25, rate: 1.1 }) }
function stepLift(dt) {
  if (!L) return; L.k += (L.to - L.k) * (1 - exp(-dt * 8)); let k = smooth(L.k), m = L.m; wp.set(.0, .012 + .002 * Math.sin(clock.now * 1.3), -L.d).applyMatrix4(cam.matrixWorld); wq.copy(cam.quaternion)
  if (!L.to) { L.parent.updateWorldMatrix(true, false); L.p1.copy(L.p0).applyMatrix4(L.parent.matrixWorld); L.parent.getWorldQuaternion(L.q1); L.q1.multiply(L.q0) }
  m.position.lerpVectors(L.p1, wp, k); m.quaternion.slerpQuaternions(L.q1, wq, k)
  if (!L.to && L.k < .02) { L.parent.add(m); m.position.copy(L.p0); m.quaternion.copy(L.q0); m.material.uniforms.probe.value.copy(L.pr); L = null; G.lifted = null }
}

// ---- door ---------------------------------------------------------------
const doorPoint = (x, y) => { let p = onPlane(rayAt(x, y), 2, .006); return p ? V(clamp(p.x, -.40, .42), clamp(p.y, .5, 1.95), .004) : V(0, 1.3, .004) }
function wood(p) {
  let at = doorPoint(p.x0, p.y0), t0 = clock.now, pressed = false, done = false; reach(() => ({ at, up: UP, sx: .22, sy: -.34 }), 'fist', 'k'); handOff = Infinity
  return {
    step() { if (!pressed && !done && clock.now - t0 > .34) { pressed = true; G.pressing = true; ST.press.p[0] = clamp(at.x + .14, -.26, .30); ST.press.at[0] = clamp(at.x - .12, -.45, .3); let q = V(clamp(at.x, -.36, .30), clamp(at.y, 1.12, 1.42), .032); reach(() => ({ at: q, up: V(0, .25, 1), arm: V(.42, -.75, .55) }), 'palm', 'p'); play('cloth', { g: .3 }); go('press', .7); on.press(true) } },
    move(x, y, dx, dy) { if (pressed) look(dx * .5, dy * .5); else if (hypot(x - p.x0, y - p.y0) > 22 && clock.now - t0 < .3) { done = true; drop(); return 'look' } },
    up(q) { done = true; if (pressed) { G.pressing = false; on.press(false); letGo(.05); if (rig.at === 'press') { if (G.choiceReady && !G.opened && !G.corrected) go('choice',1.35); else go('door', .6) } } else if (rig.at === 'door' && !q.cancelled) { hand.tap = 1; play('knock_me', { at: [at.x, at.y, .02], g: 1, rate: .97 + Math.random() * .06 }); W.rattle = max(W.rattle, .12); buzz(14); letGo(.5); on.knock(clock.now) } }
  }
}
const KNOB = () => V(-.385 + W.bolt * .083, 1.150, .058), BOLT = { at: [-.38, 1.15, .05] }
/** Drag it either way and it finishes the way the hand was going. Held still while something is working it loose, he pushes it home. */
function bolting(p) {
  let x0 = onPlane(rayAt(p.x0, p.y0), 2, .05)?.x ?? 0, b0 = W.bolt, was = W.bolt, last = W.bolt, dir = 0, turn = W.bolt, t0 = clock.now; G.bolting = true; reach(() => ({ at: KNOB(), up: V(.1, 1, .25) }), 'pinch', 'i'); handOff = Infinity; play('bolt_move', { ...BOLT, g: .35, rate: 1.2 })
  const set = k => {
    let v = W.bolt; W.bolt = k; if (abs(k - last) > .16) { last = k; play('bolt_move', { ...BOLT, g: .7, rate: .92 + Math.random() * .16 }); buzz(8) } if ((k === 0 && v > 0) || (k === 1 && v < 1)) { play('bolt_clack', { ...BOLT, g: 1 }); buzz(22) }
  }
  let moved = false
  return {
    step(dt) { if (moved || !G.siege || !W.bolt || was > .97 || clock.now - t0 < .15) return; let k = max(0, W.bolt - .42 * dt); b0 -= W.bolt - k; set(k); turn = k },
    move(x) {
      if (abs(x - p.x0) > 6) moved = true; let q = onPlane(rayAt(x, p.y0), 2, .05); if (!q || !moved) return; let k = b0 + (q.x - x0) / .083 * .82; if (!G.allowBolt && k > .30) k = .30 + (k - .30) * .16; k = clamp(k, 0, G.allowBolt ? 1 : max(.46, was))
      if (dir * (k - turn) > 0) turn = k; else if (abs(k - turn) > .07) { dir = Math.sign(k - turn); turn = k } set(k)
    },
    up(q) {
      G.bolting = false; letGo(.15)
      // A quick tap near the latch is still part of the signal. A drag always works the bolt.
      if (!moved && !q?.cancelled && G.checkDoor && !G.doorKnows && !G.reveal && clock.now-t0 < .34) {
        play('knock_me', {...BOLT,g:1}); buzz(14); W.rattle = .12; on.knock(clock.now)
        return
      }
      if (!G.allowBolt && moved && W.bolt > was && !q?.cancelled) {
        play('rattle', { ...BOLT, g: .6 })
        on.locked('bolt')
      }
       let k = W.bolt, end = !G.allowBolt || q?.cancelled ? (k > .95 && G.allowBolt ? 1 : 0) : k > .97 ? 1 : k < .1 || dir <= 0 ? 0 : k > .4 ? 1 : 0
      if (end !== k) { play('bolt_clack', { ...BOLT, g: .9 }); buzz(18) } W.bolt = end; if (!end) W.creep = 0; if (end === 1 && was < .97) on.unbolt()
    }
  }
}
/** Tap it, hold it or drag it: if the bolt is back the door opens, and if it is not the bolt can be seen and heard to stop it. */
/** Tan's match, against the gap under the door. It goes when it is pushed. */
function pushing(p) {
  let k = 0, gone = false; const send = () => { if (gone) return; gone = true; letGo(.25); buzz(10); on.push() }
  const show = () => { slide(1, .30, .16, k); }; show(); reach(() => ({ at: V(-.022, .012, .335 - .14 * k), up: V(0, 1, .2), sx: .10, sy: .02, sz: .3 }), 'point', 'i'); handOff = Infinity; play('tap', { at: [0, .02, .3], g: .3, rate: 1.7 })
  return { step() { if (!gone) show() }, move(x, y) { if (gone) return; k = clamp((p.y0 - y) / (innerHeight * .16)); if (k >= 1) send() }, up(q) { if (!gone && !q?.cancelled) send() } }
}
function handling() {
  let t0 = clock.now, free_ = W.bolt > .9 && G.allowBolt, done = false, next = 0; reach(() => ({ at: V(-.33, .995 - .03 * W.handle, .05), up: V(0, .5, 1) }), 'grip', 'm'); handOff = Infinity
  const open = () => { if (!done) { done = true; on.open() } }
  return {
    step() { if (done) return; W.handle = min(1, W.handle + .2); if (free_) { if (clock.now - t0 > .3) open() } else if (clock.now > next) { next = clock.now + 1.1; W.rattle = .7; play('rattle', { at: [-.35, 1, .04], g: .7 }); buzz([10, 40, 10]); on.locked() } },
    move() {}, up(q) { letGo(.3); if (free_ && !q.cancelled) open() }
  }
}

// ---- beds ---------------------------------------------------------------
let pulled = null
export const FOOT = .98
export function coverAt(o, k) { let px = o.userData.x ??= o.position.x; o.scale.x = 1 - .74 * k; o.position.x = FOOT + (px - FOOT) * o.scale.x; o.scale.y = 1 + .10 * Math.sin(k * PI); if (o === obj.ravicover) bagUnder(o.visible, k) }
/** The stuffed bag stays low until the blanket has moved off it, so it never shows through. */
function bagUnder(covered, k) { let b = obj.kitbag; b.position.y = W.bagY - (covered ? .10 * (1 - smooth(clamp(k * 1.3))) : 0); if (covered) b.visible = k > .08 }
function blanketPull(p) {
  pulled = null; let cover = obj.ravishape.visible ? obj.ravishape : obj.ravicover, k = 0, done = false; reach(() => ({ at: V(2.38 - 1.2 * k, .90 - .12 * k, 2.42), up: V(0, 1, 0) }), 'grip', 'm'); handOff = Infinity; let last = 0
  const travel = min(170, innerHeight * .24)
  function uncover() {
    done = true
    letGo(.1)
    coverAt(cover, 0)
    on.pull(cover === obj.ravishape ? 'shape' : 'cover')
  }
  return {
    move(x, y) {
      if (done) return
      k = clamp(hypot(x - p.x0, y - p.y0) / travel)
      if (abs(k - last) > .3) {
        last = k
        play('blanket', { at: [1.7, .8, 2.5], g: .6 })
      }
      coverAt(cover, smooth(k) * .9)
      if (k >= 1) uncover()
    },
    up(q) {
      if (done) return
      // Past the fold the weight of the blanket finishes the pull.
      if (!q?.cancelled && k >= .60) return uncover()
      if (!q?.cancelled) {
        on.tug?.()
        if (k < .3) {
          k = .45
          play('blanket', { at: [1.7, .8, 2.5], g: .55 })
          coverAt(cover, smooth(k) * .9)
          buzz(9)
        }
      }
      letGo(.1)
      pulled = { o: cover, k: smooth(k) * .9 }
    }
  }
}

// ---- everything that can be touched --------------------------------------
const box = (...b) => r => hitBox(r, b)
const lq = new Quaternion(), lo = new Vector3(), ld = new Vector3()
export const quadHit = (name, pad = .012) => r => { let m = pic[name]; m.updateWorldMatrix(true, false); m.getWorldQuaternion(lq).invert(); lo.copy(r.origin).sub(wp.setFromMatrixPosition(m.matrixWorld)).applyQuaternion(lq); ld.copy(r.direction).applyQuaternion(lq); let t = -lo.z / ld.z; if (!(t > 0)) return null; let x = lo.x + ld.x * t, y = lo.y + ld.y * t; if (abs(x) >= pics[name].w / 2 + pad || abs(y) >= pics[name].h / 2 + pad) return null
  // The solid locker is a proxy box. Its front can hide the paper behind it.
  return name.startsWith('p_str') ? t - .05 : .01 + t * .001 }
export const SLEEPERS = [['L', 2.55, 0, 'kumar'], ['L', 2.55, 1, 'goh'], ['L', 5.55, 0, 'hafiz'], ['L', 5.55, 1, 'lim'], ['R', 5.55, 0, 'tan'], ['R', 5.55, 1, 'wee']].map(([s, z, l, n], i) => ({ n, i, at: [(s === 'L' ? -1 : 1) * 2.35, l ? 1.62 : .75, z], box: [(s === 'L' ? -1 : 1) * 1.95, l ? 1.55 : .68, z, 1.9, .5, .9] }))
const calm = () => G.phase === 'night'
const free = () => calm() && !G.busy
const shutNow = () => free() && W.door < .15, mine = () => shutNow() || G.morning === 1 && W.door < .15   // the last thing he does is open it himself
// The six padlocked cupboards are part of the baked room, separate from the two hinged doors.
const cupboards = [[-2.45,3.62],[-2.45,4.2],[2.45,3.62],[2.45,4.2],[-.29,6.85],[.29,6.85]]
async function testLock(i,x,z) {
  const back = i >= 4, name = 'padlock' + i
  if (!ST[name]) ST[name] = {p:[back ? x : x*.60,1.33,back ? z-1 : z],at:[x,1,z],look:[9,1,1.2],stand:1}
  if (!await walk(name) || !free()) return
  touch(V(x,.99,z),'pinch','i',.54)
  play('rattle',{at:[x,1,z],g:.6,rate:1.1+i*.05}); buzz(14)
  on.find('padlock'+i)
  const seen = G.triedLocks ||= new Set()
  seen.add(i)
  if (seen.size !== 2 || G.lockEcho) return
  G.lockEcho = true
  await wait(1.3)
  if (!free() || rig.at !== name || G.ringing || G.siege) return
  const [a,b] = cupboards[[...seen][0]]
  play('rattle',{at:[a,1,b],g:1.4,ref:3,rate:.87})
  caption('(The first padlock rattles again.)','',2.5,2)
}
async function tugDrawer() {
  if (!await walk('drawer') || !free()) return
  touch(V(1.72,.655,.69),'grip','m',.6)
  play('rattle',{at:[1.72,.65,.7],g:.8,rate:.67}); buzz([15,65,18])
  on.find('drawer')
  rig.shake=.12
  caption('(The drawer sticks.)','',1.6,2)
  await wait(.82)
  if (!free() || rig.at !== 'drawer' || G.ringing || G.siege) return
  if (G.drawerEcho) return
  G.drawerEcho=true
  for (let i=0;i<2;i++) {
    play('knock2',{at:[1.72,.64,.56],g:.85,lp:1450})
    await wait(.4)
  }
  caption('(Two knocks from inside the drawer.)','',2.8,2)
}
// A quick tap replaces the receiver. Stay on the phone to speak instead.
// A cancelled hold, a drag and a hesitant release all leave the choice open.
function dutyPhone(p) {
  if (G.watch !== 'drop') return null
  let started = false
  return {
    move() {},
    step() {
      if (G.watch !== 'drop' || p.moved || G.reported) return
      const held = clock.now - p.t0
      if (held > .32 && !started) { started = true; buzz(9); tip('Keep holding to report Ravi missing', Infinity) }
      if (held >= .85) { G.reported = true; buzz(24) }
    },
    up() {
      if (G.watch !== 'drop' || G.reported) return
      if (p.cancelled || p.moved || clock.now - p.t0 > .32) on.retryCall()
      else hangUp()
    }
  }
}
/** Ravi's closed hand, from the knuckles back over the cuff. */
const knuckles = () => [.125, .055, -.05].map(k => fist.at.clone().addScaledVector(fist.arm, -k))
const onFist = (x, y) => { const k = knuckles(); return nearest(x, y, k) < clamp(across(k[1], .062), 38, 88) }
/** Tan's fingers go under Ravi's and ease them open. They never cover what is inside. */
function prise() { handOff = Infinity; reach(() => ({ at: fist.at.clone().addScaledVector(fist.arm, -.10).addScaledVector(fist.up, .01), up: V(.6, .6, .6), sx: .12, sy: -.30, sz: .06 }), 'grip', 'i') }
export const TARGETS = [
  { id:'drawer', when:free, hit:box(1.72,.65,.675,.43,.13,.055), tap:tugDrawer },
  ...cupboards.map(([x,z],i)=>({id:'padlock'+i,when:free,hit:box(x,.97,z,i<4?.09:.56,1.8,i<4?.56:.09),tap:()=>testLock(i,x,z)})),
  { id: 'checkHand', exact: true, when: () => G.checkHand, hit: (r, x, y) => saved.assist || onFist(x, y) ? .001 : null,
    grab: () => {
      G.openingHand = true; prise(); buzz(9)
      // With the wide touch setting one tap is enough. He finishes it by himself.
      return {move(){}, up(q){ if (saved.assist && !q.cancelled) return; G.openingHand = false; letGo(.2) }}
    }
  },
  { id: 'offHand', when: () => G.checkHand, hit: () => .002, tap() {} },   // a miss is only a miss. Nobody walks away from the bed
  { id: 'answerLee', when: () => G.answerNow, hit: () => 0,
    tap: () => { G.triedAnswer = true; G.answerNow = false; buzz(12) } },
  { id: 'watchPhone', when: () => G.watch === 'lift' || G.watch === 'drop', hit: box(1.72, .87, .26, .36, .28, .34), grab: dutyPhone, tap: () => { if (G.watch === 'lift') lift() } },
  { id: 'tapping', when: () => G.tapping && W.held, hit: () => .001, grab: p => {
    let hung = false
    return {
      move() {},
      step() {
        if (!hung && G.tapping && G.taps.length < 3 && W.held && clock.now - p.t0 >= .8) {
          hung = true; buzz(18); hangUp()
        }
      },
      up(q) {
        if (hung || q.cancelled || q.moved || !G.tapping || !W.held || G.taps.length >= 3) return
        hand.tap = .8; play('tap', {via:'phone', g:1.6, rate:.8}); buzz(12); on.tapped(clock.now)
        tip(['', 'Two more taps', 'One more tap', 'Listen'][G.taps.length], Infinity)
      }
    }
  } },
  { id: 'match', when: () => free() && G.phase === 'night' && G.match === 'desk' && (G.tested || ['desk','book','dial'].includes(rig.at)), hit: r => { let h = hitBox(r, [DESK[0], DESK[1], DESK[2] + .01, .085, .04, .075]); return h && .01 }, tap: async () => { if (!['desk','book','dial'].includes(rig.at) && !await walk('desk')) return; if (G.opened || G.reveal || G.match !== 'desk') return; touch(V(...DESK), 'pinch', 'i', .5, V(.3, 1, .2)); on.take() } },
  { id: 'push', when: () => free() && G.match === 'pocket', at: ['gap'], hit: () => .001, grab: pushing },
  { id: 'title', when: () => G.phase === 'title', hit: () => 0, tap: () => on.title() },
  { id: 'putback', when: () => L && L.to, hit: () => 0, tap: putBack },
  { id: 'decision', exact: true, when: choosing, at: ['decide'], hit: (r, x, y) => choiceAt(x, y) ? .001 : null, grab: deciding },
  { id: 'tick', when: () => G.phase === 'roll' || G.phase === 'last' && rig.at === 'book', at: ['book'], hit: r => { let q = bookPoint(r); if (!q || q.u < -.02 || q.u > 1.04) return null; let i = Math.round((q.v * PH + 12 - paper.row(0)) / 62); if (i < 0 || i > 7 || q.v < .26) return null; TARGETS.row = i; return .01 }, tap: () => on.tick(TARGETS.row) },
  { id: 'rub', when: () => G.phase === 'night' && free() && !G.corrected && book.sheets[book.top]?.canvas === rollPage.page && book.sheets[book.top].f < .05, at: ['book'], hit: r => { let q = bookPoint(r), b = boxAt(5); return q && abs(q.u - b.x / PW) < .12 && abs(q.v - b.y / PH) < .052 ? .01 : null }, grab: rubbing },
  { id: 'page', when: () => free() && G.phase !== 'last', at: ['book'], hit: box(1.40, .78, .475, .26, .04, .36), grab: paging },
  { id: 'book', when: () => free() && rig.at !== 'book', hit: r=>rig.at==='choice' ? hitBox(r,[1.39,.78,.48,.62,.36,.52]) : hitBox(r,[1.40, .78, .475, .26, .05, .36]), go: 'book' },
  { id: 'dial', when: () => (free() || G.watch === 'dial') && !spin && !(G.ringing && !W.held), at: ['dial'], hit: r => { const { r: radius } = dialAt(0, 0, r); return radius < .062 && radius > .018 ? .01 : null }, grab: p => { let q = dialAt(p.x0, p.y0), i = -1, best = .3; for (let j = 0; j < 10; j++) { let d = abs(q.a - paper.dialAngle(j)); d = min(d, abs(d - 2 * PI)); if (d < best) { best = d; i = j } } if (i < 0 || q.r > .064) return null; if (!W.held) lift(); return dialing(i, q.a) } },
  { id: 'phone', when: free, hit: box(1.72, .87, .26, .30, .20, .24), tap: async () => { if (W.held) { putDown(); return } buzz(8); if (rig.at === 'dial' || (G.ringing && rig.at === 'desk')) lift(); else { let r = G.ringing; if (await walk(r ? 'desk' : 'dial') && (r || G.ringing)) lift() } } },
  { id: 'torch', when: () => free() && !W.torch, hit: box(1.94, .77, .48, .17, .12, .22), tap: async () => { if (rig.at !== 'desk' && rig.at !== 'dial' && !await walk('desk')) return; W.torch = true; W.torchOn = true; play('torch', { g: .7 }); play('cloth', { g: .3 }); buzz(12); on.find('torch') } },
  { id: 'leaf', when: () => free() && W.doorTo > .5 && W.door > .7, at: ['open', 'door'], hit: box(.43, 1.03, .45, .12, 2.02, .92), tap: () => { touch(V(.40, 1.0, .80), 'palm', 'p', .5); on.shut() } },
  { id:'follow', at:['hall'], when:()=>free() && G.hunt?.state==='lure',
    hit:r=>hitBox(r,[G.hunt.x,1,-1.15,1.4,2.4,1.55]), go:'d43' },
  { id: 'out', when: () => free() && W.door > .7, at: ['open', 'door'], hit: box(0, 1.0, -.6, .90, 2.1, .9), go: 'hall' },
  { id: 'in', when: () => free() && W.door > .7 && ST[rig.at].out, hit: box(0, 1.03, -.12, 1.0, 2.1, .16), go: 'open' },
  ...[42, 43, 44].map(n => ({ id: 'count' + n, when: free, at: ['d' + n], hit: quadHit('p_str' + n, .02), tap: () => { let b = pic['p_str' + n].position; touch(V(b.x - .09, b.y - .04, b.z - .004), 'point', 'i', .6); play('tap', { at: [b.x, b.y, b.z], g: .4 }); on.dust(n) } })),
  ...[42, 43].map(n => ({ id: 'd' + n, when: () => free() && ST[rig.at].out, hit: box(n === 42 ? -12.5 : -6.4, 1.1, -.12, 1.9, 2.3, .14), tap: () => { if (rig.at !== 'd' + n) { walk('d' + n); return } let x = ST[rig.at].at[0] + .5; touch(V(x, 1.32, -.11), 'fist', 'k', .5); for (let i = 0; i < 2; i++) play('knock_me', { at: [x, 1.3, -.1], g: .9, delay: .12 + i * .34 }); on.other(n) } })),
  { id: 'bolt', when: mine, at: ['door'], hit: r => { let h = hitBox(r, [-.385 + W.bolt * .083, 1.15, .035, .30, .15, .09]); return h && h - .2 }, grab: bolting },
  { id: 'handle', when: mine, at: ['door'], hit: r => { let h = hitBox(r, [-.345, .985, .03, .24, .16, .10]); return h && h - .15 }, grab: handling },
  { id: 'switch', when: free, at: ['door', 'lockRavi', 'orders'], hit: box(-.66, 1.32, .02, .13, .17, .06), tap: () => { touch(V(-.65, 1.32, .035), 'point', 'i', .5); play('tap', { at: [-.66, 1.32, .03], g: .8, rate: .8 }); on.switch() } },
  { id: 'gap', when: shutNow, at: ['door'], hit: box(0, .10, .12, .96, .34, .5), go: 'gap' },
  { id: 'wood', when: free, at: ['door'], hit: r => W.door < .1 ? hitBox(r, [0, 1.15, 0, .92, 1.8, .03]) : null, grab: wood },
  { id: 'knockout', when: () => G.shutOut, hit: r => hitBox(r, [0, 1.1, -.13, .96, 2.1, .1]) ?? 3, tap: p => { let q = V(clamp(rayAt(p.x0, p.y0).direction.x * 1.1, -.3, .3), 1.34, -.17); touch(q, 'fist', 'k', .5); play('knock_me', { at: [q.x, 1.3, -.1], g: 1 }); W.rattle = .12; buzz(14); on.knock(clock.now) } },
  { id: 'door', when: () => free() && rig.at !== 'door' && !ST[rig.at].out && W.door < .7, hit: box(0, 1.03, 0, .94, 2.06, .06), go: 'door' },
  { id: 'doorway', when: () => free() && !['door', 'open'].includes(rig.at) && !ST[rig.at].out && W.door > .7, hit: box(0, 1.03, 0, .94, 2.06, .06), go: 'open' },
  { id: 'directory', when: () => free() && !W.held, at: ['desk', 'dial'], hit: quadHit('p_card', .012), tap: () => inspect('p_card') },
  { id: 'lever', when: free, at: ['desk', 'dial'], hit: box(1.575, 1.66, .02, .12, .26, .08), tap: () => { play('rattle', { at: [1.57, 1.66, 0], g: .3, rate: 1.4 }); buzz(8); on.lever() } },
  { id: 'orders', when: free, hit: box(.725, 1.53, .01, .27, .36, .05), go: 'orders' },
  ...['p_photo'].map(n => ({ id: n, when: () => free() && abs(W.lockRavi) > 1, at: ['lockRavi'], hit: quadHit(n, .026), tap: () => inspect(n) })),
  { id: 'p_birthday', when: () => free() && abs(W.lockRavi) > 1, at: ['lockRavi'], hit: quadHit('p_birthday', .03), tap: () => inspect('p_birthday') },
  { id: 'p_cig', when: () => free() && abs(W.lockLee) > 1, at: ['lockLee'], hit: quadHit('p_cig', .03), tap: () => inspect('p_cig') },
  { id: 'boots', when: () => free() && abs(W.lockLee) > 1, at: ['lockLee', 'low'], hit: box(-1.6, .20, .30, .5, .30, .5), tap: async () => { if (rig.at !== 'low' && !await walk('low')) return; touch(V(-1.52, .20, .46), 'point', 'i', .9); play('drip', { at: [-1.5, .2, .4], g: .8 }); on.find('boots') } },
  ...[['lockRavi', -1.0], ['lockLee', -1.6]].map(([n, cx]) => ({ id: n, when: free, hit: box(cx, .97, .28, .58, 1.85, .54), tap: async () => { if (rig.at !== n) { let far = !['lockRavi', 'lockLee', 'low'].includes(rig.at); if (!await walk(n)) return; if (abs(W[n + 'To']) > 1 || far && G.found.size < 1) { if (n === 'lockRavi' && abs(W.lockRaviTo) > 1) turnTo(-.76, 1.27, .50, .9); return } } if (abs(W[n + 'To']) < 1) swing(n, cx)
    else if (n === 'lockRavi') {
      play('page', { g: .25 })
      turnTo(-.76, 1.27, .50, .9)
    } } })),
  { id: 'blanket', when: () => free() && !G.bare, at: ['bed'], hit: box(1.95, .68, 2.55, 1.95, .60, 1.0), grab: blanketPull },
  { id: 'bedRavi', when: free, hit: box(1.95, .62, 2.55, 1.95, .60, 1.0), go: 'bed' },
  ...SLEEPERS.map(s => ({ id: 'sleep', when: free, hit: box(...s.box), tap: async () => { let d = hypot(cam.position.x - s.at[0], cam.position.z - s.at[2]); if (d > 2.9) { if (await walk(s.at[2] > 4 ? 'aisle' : 'bed')) turnTo(...s.at) } else on.murmur(s) } })),
  ...[-1.3, 1.3].map(x => ({ id: 'window', when: free, hit: box(x, 1.65, 7.4, 1.85, 1.35, .1), go: 'window' })),
]
/** Another place brings its own things to touch. */
export const addTargets = list => TARGETS.unshift(...list)
/** The story decides what matters in this room. Everything else is only furniture. */
export const keepTargets = ids => { const keep = new Set(ids); for (let i = TARGETS.length; i--;) if (!keep.has(TARGETS[i].id)) TARGETS.splice(i, 1) }
function swing(n, cx) { let open = abs(W[n + 'To']) < 1; W[n + 'To'] = open ? 2.6 * (W.lockSign || 1) : 0; touch(V(cx + .22, 1.15, .56), 'pinch', 'i', .5); play(open ? 'locker_open' : 'locker_shut', { at: [cx, 1.2, .5], g: .7 }); on.noise?.([cx, 1.2, .5]); buzz(12); if (open) { on.find(n); if (n === 'lockRavi') turnTo(-.76, 1.27, .50, .9) } }
const STAND = ['door', 'lockRavi', 'third', 'him', 'aisle', 'window', 'desk']
function floorTap(x, y) { let p = onPlane(rayAt(x, y), 1, 0); if (p && ST[rig.at].out) {
    // A ray through a wall is not a path through Bunk 44's doorway.
    if (p.z > -.1) return null
    return p.x > -2.6 ? 'd44' : p.x > -9.6 ? 'd43' : 'd42' } if (!p || p.z < .1 || p.z > 7.3 || abs(p.x) > 2.9) return null; let best = null, bd = 9; for (let s of STAND) { let d = hypot(ST[s].p[0] - p.x, ST[s].p[2] - p.z); if (d < bd) { bd = d; best = s } } return best }
const corridorTargets = new Set(['follow','in', 'count42', 'count43', 'count44', 'd42', 'd43', 'knockout', 'putback'])
export function pick(x, y) {
  let best = null, bd = Infinity
  for (let [ox, oy, pen_] of [[0, 0, 0], [0, 14, .25], [0, -14, .25], [14, 0, .25], [-14, 0, .25]]) { let r = rayAt(x + ox, y + oy); for (let t of TARGETS) { if (t.exact && (ox || oy)) continue; if (G.phase === 'night' && ST[rig.at].out && !corridorTargets.has(t.id)) continue; if (t.when && !t.when()) continue; if (t.at && !ready(t)) continue; let h = t.hit(r, x + ox, y + oy); if (h == null || h !== h) continue; if (h + pen_ < bd) { bd = h + pen_; best = t } } if (best && !ox && !oy) break }
  return best
}

/** Out of a close-up. Leaving the phone puts the receiver down. */
function stepBack(u) { if (W.held && !putDown()) return; walk(u) }

// ---- fingers ------------------------------------------------------------
let ptr = null
export function down(id, x, y, primary) {
  on.any(); if (ptr) { if (!primary) return; cancel(ptr.id) }   // a new first finger means the old one was lost
  let p = { id, x, y, x0: x, y0: y, t0: clock.now, moved: false, h: null, target: null, trip: rig.trip }; ptr = p
  if (W.torch && x < innerWidth * .36 && y > innerHeight * .80 && !['gap', 'press', 'desk', 'book', 'dial'].includes(rig.at)) { p.target = { tap() { W.torchOn = !W.torchOn; play('torch', { g: .6, rate: W.torchOn ? 1 : .92 }); buzz(8) } }; return }
  p.target = pick(x, y); note('tap', { scene: G.phase, at: [+(x / innerWidth).toFixed(2), +(y / innerHeight).toFixed(2)], hit: p.target?.id || null, meant: meant() }); if (p.target?.grab) { p.h = p.target.grab(p); p.h?.down?.(x, y) }
}
export function move(id, x, y) {
  let p = ptr; if (!p || p.id !== id) return; let dx = x - p.x, dy = y - p.y; p.x = x; p.y = y; if (hypot(x - p.x0, y - p.y0) > 9) p.moved = true
  if (p.h) { if (p.h.move(x, y, dx, dy) === 'look') { p.h = null; p.target = null } } else if (p.moved && G.phase !== 'title') { rig.grab = true; look(dx, dy) }
}
export function up(id) {
  let p = ptr; if (!p || p.id !== id) return; ptr = null; rig.grab = false
  if (!p.moved && !p.h && !G.opened && ['d42','d43'].includes(rig.at) &&
      (G.hunt?.calls || G.hunt?.state==='retreat' || clock.now<G.backBy) && !p.target?.id?.startsWith('count')) {
    walk('open'); return
  }
  if (p.h) { p.h.up(p); return }
  if (p.trip !== rig.trip) return   // he was taken somewhere else while the finger was down. It meant the last place
  if (p.moved) { let u = ST[rig.at].up; if (u && rig.t >= 1 && free() && abs(p.x - p.x0) > innerWidth * .30 && abs(p.x - p.x0) > abs(p.y - p.y0) * 1.3) stepBack(u); return } let t = p.target; if (t?.when && !t.when()) return   // the moment has passed
  if (t?.tap) t.tap(p); else if (t?.go) { if (t.go !== rig.at) walk(t.go) }
  else if (free()) { let s = floorTap(p.x, p.y), u = ST[rig.at].up; if (u) stepBack(u); else if (W.held) putDown(); else if (s && s !== rig.at) walk(s) }
}
export const cancel = id => { if (ptr && (id == null || id === ptr.id)) { let p = ptr; ptr = null; rig.grab = false; p.cancelled = true; p.h?.up(p) } }
export function stepTouch(dt) {
  if (ptr?.h && ptr.trip !== rig.trip) cancel(); ptr?.h?.step?.(dt); stepDial(dt); stepPen(dt); stepLift(dt); if (W.handle > .01) W.handle *= exp(-dt * 5)
  if (pulled) { pulled.k *= exp(-dt * 7); coverAt(pulled.o, pulled.k); if (pulled.k < .01) { coverAt(pulled.o, 0); pulled = null } }
  W.boltTurn = (W.boltTurn || 0) + ((G.bolting ? .5 : 0) - (W.boltTurn || 0)) * (1 - exp(-dt * 12))
  A.muffle += ((G.pressing ? 1 : rig.at === 'gap' ? .7 : rig.at === 'door' ? .25 : 0) - A.muffle) * (1 - exp(-dt * 6)); A.inside = smooth(abs(W.door) / 1.2)
  if (clock.now > handOff) { drop(); handOff = Infinity }
}
export function resetTouch() { ptr = null; row.on = ''; spin = null; writing = null; pulled = null; handOff = 0; lay(''); pen.on = pen.lay = pen.rub = pen.offer = false; rubs = null; W.dial = 0; if (L) { L.m.material.uniforms.probe.value.copy(L.pr); L.parent.add(L.m); L.m.position.copy(L.p0); L.m.quaternion.copy(L.q0); L = null } G.lifted = null; drop(); W.held = false }
