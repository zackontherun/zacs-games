// The little that is not in the room: captions, the title card, eyelids, and one paper form for settings.
import { U, perf, cam } from './gfx'
import { saved, save, ENDINGS, CLUES, replay, known } from './state'
import { volume, pauseAudio, audible, hushAll } from './audio'
import { rig } from './rig'
import { clock, wait, until } from './clock'
import { note } from './log'
const $ = q => document.querySelector(q)
const cap = $('#cap'), hint = $('#hint'), card = $('#card'), mark = $('#mark'), form = $('#form')
let capEnd = 0, hintEnd = 0, buzzer = null
/** What the player asked for, or everything for as long as there is nothing to hear: muted, still loading, or a phone that will not play it. The setting itself is left alone. */
const shown = () => audible() && saved.sound ? saved.captions : 2
/** 'Ravi, below you' is a name and a place. While there are two of them, there is only the place: the words never say which one is real. */
const named = from => { const i = from.indexOf(', '); return i > 0 ? [from.slice(0, i), from.slice(i + 2)] : /^(On|In|Next|Behind|Below) /.test(from) ? ['', from] : [from, ''] }
/** kind 1 is speech, kind 2 is a sound worth knowing about. */
export function caption(text, from = '', secs = 2.6, kind = 1) {
  familiar(text); if (shown() < kind) return
  cap.style.transition = ''; cap.innerHTML = ''; if (from) { const [who, where] = named(from), b = document.createElement('b'); for (const [t, c] of [[who, 'who'], [where, 'where']]) if (t) { const e = document.createElement('i'); e.className = c; e.textContent = t; b.append(e) } cap.append(b) }
  let s = document.createElement('span'); s.textContent = text; s.className = kind === 2 ? 'snd' : from ? '' : 'vo'; cap.append(s); cap.className = 'on'; capEnd = clock.now + secs
}
// Unspoken parts of Tan’s account are story text, even with audio captions off.
export async function memory(text, seconds = 4, may = false) {
  caption(text, '', seconds - .25, 0)
  may ? await passing(seconds) : await wait(seconds)
}
/** Waits, or moves on at a tap. Only for whoever has read it before. */
let tapped = -9; addEventListener('pointerup', () => { tapped = clock.now }, true)
export const passing = s => { const t = clock.now; return known() ? until(() => tapped > t + .35, s) : wait(s) }
// ---- lines from an earlier night ------------------------------------------------
/** on: the night is running fast, without sound, until the next thing that is new or needs him. */
export const hurry = { on: false }
const skip = $('#skip'), mark32 = t => { let h = 5381; for (const c of t) h = (Math.imul(h, 33) ^ c.charCodeAt(0)) >>> 0; return (h % 1679616).toString(36) }
let before = new Set(saved.read), famAt = 0
function familiar(text) { const k = mark32(text), old = before.has(k); if (!old && !saved.read.includes(k)) saved.read.push(k); if (old && !waiting && !lead) { skip.hidden = false; famAt = clock.now } else slow() }   // never while something waits for an answer: running the night on would run its time out
function slow() { skip.hidden = true; if (!hurry.on) return; hurry.on = false; skip.classList.remove('on'); hushAll(false) }
skip.onclick = () => { if (hurry.on) { hurry.on = false; skip.classList.remove('on'); hushAll(false); return } hurry.on = true; skip.classList.add('on'); hushAll(true); buzzer?.(8) }
/** A new night: everything read so far counts as read. */
export const reread = () => { before = new Set(saved.read); slow() }
/** A voice that is cut off takes its words with it. */
export const uncaption = () => { capEnd = 0; cap.className = '' }
const veil = $('#white')
/** A light still in your eyes: 1 is nothing but white. Softer when he asked for no flashes. */
export const white = k => { veil.style.opacity = k * (saved.sway ? .97 : .7) }
/** Asked to turn round, he turns faster. */
const turning = t => { rig.quick = /^(Turn around|Drag to look b|Somebody is breathing)/.test(t) ? 2.5 : 1 }
export function tip(text, secs = 6) { slow(); lead = null; turning(text); glint.hidden = true; hint.textContent = text; hint.className = 'on'; hintEnd = clock.now + secs }
const glint = $('#glint'); let lead = null
/** Something to do. First a glint on the thing itself, then, if nobody has found it, a few words. Whoever tried and missed gets the words at once.
 *  at: a place in the room, or a function that knows it. */
export function guideTo(text, at, { first = .5, words = 2.4, secs = Infinity, act = null } = {}) { slow(); untip(); turning(text); lead = { text, at, glintAt: clock.now + first, wordsAt: clock.now + words, end: clock.now + secs, act } }
/** An instruction he can simply press. */
hint.onclick = () => { const f = lead?.act; if (f) { buzzer?.(10); f() } }
/** What he is being asked to do right now, for the test log. */
export const meant = () => lead?.text || hint.className && hint.textContent || null
/** He touched something else. Say it now, and point again. */
export function missed() { if (lead) { lead.glintAt = lead.wordsAt = clock.now } }
export const untip = () => { hintEnd = 0; rig.quick = 1; hint.className = ''; lead = null; glint.hidden = true }
function guide() {
  if (!lead) return
  if (clock.now > lead.end) { untip(); return }
  if (clock.now >= lead.wordsAt && !hint.className) { hint.textContent = lead.text; hint.className = lead.act ? 'on act' : 'on'; hintEnd = Infinity; note('hint', { text: lead.text }) }
  if (clock.now < lead.glintAt) return
  const p = typeof lead.at === 'function' ? lead.at() : lead.at; if (!p) { glint.hidden = true; return }
  const q = p.clone().project(cam), x = (q.x + 1) / 2 * innerWidth, y = (1 - q.y) / 2 * innerHeight, seen = q.z < 1 && x > 14 && x < innerWidth - 14 && y > 14 && y < innerHeight - 14   // never an arrow to something out of sight
  glint.hidden = !seen; if (seen) { glint.style.left = x + 'px'; glint.style.top = y + 'px' }
}
export async function titleCard(a, b, secs = 4.2) { card.innerHTML = ''; for (let [t, c] of [[a, 'h'], [b, 's']]) { let d = document.createElement('div'); d.className = c; d.textContent = t; card.append(d) } card.className = 'on'; await passing(secs); card.className = ''; await wait(1.1) }
let lid = null
/** Eyelids: 0 open, 1 shut. */
export function eyes(to, secs = 1.2) { lid = { a: U.shut.value, b: to, t: 0, d: secs }; return wait(secs) }
export function updateUi(dt) {
  // The instruction keeps off whatever it is about: the phone, the row in the book, the planks, his hand.
  const wide = innerWidth > innerHeight
  const place = rig.at === 'cradle' || rig.at === 'dial' ? 'phone' : rig.at === 'decide' ? wide ? 'margin' : 'page' :
    ['bank', 'signal', 'search'].includes(rig.at) || ['edge', 'bedside'].includes(rig.at) && wide ? 'top' : ''
  if (place !== updateUi.place) {
    updateUi.place = place
    hint.toggleAttribute('data-phone', place === 'phone')
    hint.dataset.place = cap.dataset.place = place
  }
  const reading = innerHeight < 510 && wide && (rig.at === 'book' || rig.at === 'orders')
  if (reading !== updateUi.reading) {
    updateUi.reading = reading
    cap.style.top = reading ? 'env(safe-area-inset-top, 0px)' : ''
    cap.style.bottom = reading ? 'auto' : ''
    cap.style.left = cap.style.right = reading ? 'max(58px, env(safe-area-inset-right))' : ''   // never under the pause mark
  }
  if (clock.now > capEnd) cap.className = ''
  if (!skip.hidden && clock.now > famAt + (hurry.on ? 9 : 6)) slow()
  guide()
  // a long line pushes the instruction up instead of running under it
  const tall = cap.className ? cap.offsetHeight : 0; if (tall !== updateUi.tall) { updateUi.tall = tall; document.documentElement.style.setProperty('--cap', tall + 'px') }
  if (timed && waiting) timed.i.style.transform = `scaleX(${Math.max(0, 1 - (clock.now - timed.t0) / timed.secs)})`
  if (clock.now > hintEnd) { hint.className = ''; if (!lead) rig.quick = 1 }
  if (lid) { lid.t = Math.min(1, lid.t + dt / lid.d); let k = lid.t * lid.t * (3 - 2 * lid.t); U.shut.value = lid.a + (lid.b - lid.a) * k; if (lid.t === 1) lid = null }
}
export const clearUi = () => { reread(); waiting = null; $('#say').hidden = true; document.documentElement.style.setProperty('--say', '0px'); glint.hidden = true; lead = null; cap.className = hint.className = card.className = ''; lid = null; veil.style.opacity = 0 }
// ---- what Tan can say or do ------------------------------------------------
const say = $('#say'); let waiting = null, timed = null
/** list: { t: the words, id, act: true for something he does }. Resolves with the id. The night goes on while it is up. */
/** How much longer a hand has to be held. Nothing puts it away. */
const bar = document.createElement('div'); bar.id = 'hold'; bar.hidden = true; document.body.append(bar)
export const holding = k => { bar.hidden = k == null; if (k != null) bar.style.setProperty('--k', Math.min(1, k)) }
export function choose(list, secs = 0) {
  slow(); if (capEnd - clock.now < 1.2) { cap.style.transition = 'none'; uncaption() }   // the last words make room for the answers
  answer(null); say.innerHTML = ''; say.classList.toggle('long', list.length > 4)
  for (const o of list) { const b = document.createElement('button'); b.type = 'button'; b.textContent = o.t; b.className = o.act ? 'act' : ''; b.dataset.id = o.id; b.onclick = () => { if (say.dataset.live) { buzzer?.(10); answer(o.id) } }; say.append(b) }
  // what will not wait for ever shows how long it waits
  timed = null; if (secs) { const i = document.createElement('i'); say.append(i); timed = { i, t0: clock.now, secs } }
  say.hidden = false; delete say.dataset.live; place()
  // a thumb that was already on its way down for something else does not choose
  const t0 = clock.now; until(() => clock.now - t0 > .35).then(() => { say.dataset.live = 1 })
  return new Promise(ok => { waiting = ok })
}
/** Settles the open question from somewhere else: something he picked up, or time running out. */
export function answer(id) { const w = waiting; waiting = null; if (w) note('choice', { id, of: [...say.children].map(b => b.dataset.id) }); say.hidden = true; place(); w?.(id) }
/** Upright, the words sit above the answers. On its side, they sit next to them. */
const place = () => { const wide = innerWidth > innerHeight && innerHeight <= 500, root = document.documentElement; root.classList.toggle('sayBeside', !say.hidden && wide); root.style.setProperty('--say', say.hidden || wide ? '0px' : say.offsetHeight + 'px') }
addEventListener('resize', () => place())
export const asking = () => !!waiting
export const setBuzz = f => { buzzer = f }
/** The pause mark is there when a night begins, then all but disappears. A touch near the top of the screen brings it back. */
let rest = 0; const wake = ms => { clearTimeout(rest); mark.classList.remove('rest'); rest = setTimeout(() => mark.classList.add('rest'), ms) }
export const showMark = v => { mark.hidden = !v; if (v) { $('#chapters').hidden = true; wake(9000) } }
addEventListener('pointerdown', e => { if (!mark.hidden && e.clientY < innerHeight * .16) wake(4000) }, true)
export const paused = { on: false }
export const hooks = { again() {}, release() {}, face() {} }
const ROWS = [
  ['Captions', () => shown() > saved.captions ? 'on while there’s no sound' : ['off', 'voices', 'voices and sounds'][saved.captions], () => { saved.captions = (saved.captions + 1) % 3 }],
  ['Brightness', () => ['low', 'normal', 'high', 'highest'][Math.round((saved.bright - .75) / .25)] || 'normal', () => { saved.bright = saved.bright >= 1.5 ? .75 : saved.bright + .25 }],
  ['Sound', () => ['off', 'half', 'full'][Math.round(saved.sound * 2)], () => { saved.sound = saved.sound >= 1 ? 0 : saved.sound + .5; volume(saved.sound) }],
  ['Movement and flashes', () => saved.sway ? 'full' : 'gentle', () => { saved.sway = saved.sway ? 0 : 1 }],
  ['Touch', () => saved.assist ? 'easier' : 'normal', () => { saved.assist = saved.assist ? 0 : 1 }],
]
function fill() {
  $('#task').textContent = hooks.task?.() || 'Listen to Ravi.'
  $('#where').hidden = !hooks.where?.()

  let list = form.querySelector('ul'); list.innerHTML = ''
  for (let [name, value, next] of ROWS) { let li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<i>${name}</i><em>${value()}</em>`; b.onclick = () => { next(); save(); fill() }; li.append(b); list.append(li) }
  $('#leaveChapter').hidden = !replay
  $('#found').textContent = replay ? 'Chapter replay' : 'Endings found · ' + saved.found.length + ' of ' + ENDINGS.length
}
export function pause(on) {
  if (paused.on === on) return; if (on) hooks.release(); paused.on = on; form.hidden = !on; pauseAudio(on); if (on) fill()
}
const contents = $('#contents'), chapters = $('#chapters')
function showContents(show) {
  contents.hidden = !show
  chapters.hidden = show
  const l = $('#noticed'); l.hidden = !saved.clues.length; l.querySelector('ul').innerHTML = saved.clues.map(k => `<li>${CLUES[k]}</li>`).join('')
  if (show) contents.querySelector('button').focus()
  else chapters.focus()
}
chapters.onclick = () => showContents(true)
$('#closeContents').onclick = () => showContents(false)
contents.onclick = e => { if (e.target === contents) showContents(false) }
for (const entry of contents.querySelectorAll('[data-start]')) entry.onclick = () => {
  contents.hidden = true
  hooks.chapter(entry.dataset.start)
}
$('#leaveChapter').onclick = () => { pause(false); hooks.chapter(null) }
mark.onclick = () => pause(true)
form.querySelector('#back').onclick = () => pause(false)
$('#where').onclick = () => { pause(false); hooks.face() }
form.querySelector('#again').onclick = () => { pause(false); hooks.again() }
form.addEventListener('click', e => { if (e.target === form) pause(false) })
document.addEventListener('visibilitychange', () => { if (document.hidden && !mark.hidden) pause(true); else if (document.hidden) pauseAudio(true); else if (!paused.on) pauseAudio(false) })
// A call, an alarm or another app can take the sound without hiding the page. The night waits.
export const soundLost = () => { if (!mark.hidden && !document.hidden) pause(true) }
addEventListener('blur', () => hooks.release())
addEventListener('keydown', e => { if (e.key === 'Escape') { if (!contents.hidden) showContents(false); else if (!mark.hidden) pause(!paused.on) } })
export const fps = /[?&]fps/.test(location.search) ? $('#fps') : null
if (fps) { fps.hidden = false; setInterval(() => { fps.textContent = `${Math.round(perf.fps)} fps  ${perf.ms.toFixed(1)} ms  x${perf.scale.toFixed(2)}${perf.half ? '  steady 30' : ''}` }, 400) }
