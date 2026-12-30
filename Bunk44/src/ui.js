// The little that is not in the room: captions, the title card, eyelids, and one paper form for settings.
import { U, perf } from './gfx'
import { saved, save, ENDINGS, replay } from './state'
import { volume, pauseAudio } from './audio'
import { rig } from './rig'
import { clock, wait } from './clock'
const $ = q => document.querySelector(q)
const cap = $('#cap'), hint = $('#hint'), card = $('#card'), mark = $('#mark'), form = $('#form')
let capEnd = 0, hintEnd = 0
/** kind 1 is speech, kind 2 is a sound worth knowing about. */
export function caption(text, from = '', secs = 2.6, kind = 1) {
  if (saved.captions < kind) return
  cap.innerHTML = ''; if (from) { let b = document.createElement('b'); b.textContent = from; cap.append(b) }
  let s = document.createElement('span'); s.textContent = text; s.className = kind === 2 ? 'snd' : from ? '' : 'vo'; cap.append(s); cap.className = 'on'; capEnd = clock.now + secs
}
// Unspoken parts of Lee’s account are story text, even with audio captions off.
export async function memory(text, seconds = 4) {
  caption(text, '', seconds - .25, 0)
  await wait(seconds)
}
/** A voice that is cut off takes its words with it. */
export const uncaption = () => { capEnd = 0; cap.className = '' }
export function tip(text, secs = 6) { hint.textContent = text; hint.className = 'on'; hintEnd = clock.now + secs }
export const untip = () => { hintEnd = 0; hint.className = '' }
export async function titleCard(a, b, secs = 4.2) { card.innerHTML = ''; for (let [t, c] of [[a, 'h'], [b, 's']]) { let d = document.createElement('div'); d.className = c; d.textContent = t; card.append(d) } card.className = 'on'; await wait(secs); card.className = ''; await wait(1.1) }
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
  if (clock.now > hintEnd) hint.className = ''
  if (lid) { lid.t = Math.min(1, lid.t + dt / lid.d); let k = lid.t * lid.t * (3 - 2 * lid.t); U.shut.value = lid.a + (lid.b - lid.a) * k; if (lid.t === 1) lid = null }
}
export const clearUi = () => { $('#glint').hidden = true; cap.className = hint.className = card.className = ''; lid = null }
/** The pause mark is there when a night begins, then all but disappears. A touch near the top of the screen brings it back. */
let rest = 0; const wake = ms => { clearTimeout(rest); mark.classList.remove('rest'); rest = setTimeout(() => mark.classList.add('rest'), ms) }
export const showMark = v => { mark.hidden = !v; if (v) { $('#chapters').hidden = true; wake(9000) } }
addEventListener('pointerdown', e => { if (!mark.hidden && e.clientY < innerHeight * .16) wake(4000) }, true)
export const paused = { on: false }
export const hooks = { again() {}, release() {} }
const ROWS = [
  ['Captions', () => ['off', 'voices', 'voices and sounds'][saved.captions], () => { saved.captions = (saved.captions + 1) % 3 }],
  ['Brightness', () => ['low', 'normal', 'high', 'highest'][Math.round((saved.bright - .75) / .25)] || 'normal', () => { saved.bright = saved.bright >= 1.5 ? .75 : saved.bright + .25 }],
  ['Sound', () => ['off', 'half', 'full'][Math.round(saved.sound * 2)], () => { saved.sound = saved.sound >= 1 ? 0 : saved.sound + .5; volume(saved.sound) }],
  ['Head movement', () => saved.sway ? 'natural' : 'steady', () => { saved.sway = saved.sway ? 0 : 1 }],
  ['Touch', () => saved.assist ? 'tap anywhere' : 'on the object', () => { saved.assist = saved.assist ? 0 : 1 }],
]
function fill() {
  $('#task').textContent = hooks.task?.() || 'Listen to Ravi.'

  let list = form.querySelector('ul'); list.innerHTML = ''
  for (let [name, value, next] of ROWS) { let li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<i>${name}</i><em>${value()}</em>`; b.onclick = () => { next(); save(); fill() }; li.append(b); list.append(li) }
  $('#leaveChapter').hidden = !replay
  $('#found').textContent = (replay ? 'Chapter replay · ' : 'Nights on record · ') + saved.found.length + ' of ' + ENDINGS.length
}
export function pause(on) {
  if (paused.on === on) return; if (on) hooks.release(); paused.on = on; form.hidden = !on; pauseAudio(on); if (on) fill()
}
const contents = $('#contents'), chapters = $('#chapters')
function showContents(show) {
  contents.hidden = !show
  chapters.hidden = show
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
form.querySelector('#again').onclick = () => { pause(false); hooks.again() }
form.addEventListener('click', e => { if (e.target === form) pause(false) })
document.addEventListener('visibilitychange', () => { if (document.hidden && !mark.hidden) pause(true); else if (document.hidden) pauseAudio(true); else if (!paused.on) pauseAudio(false) })
addEventListener('keydown', e => { if (e.key === 'Escape') { if (!contents.hidden) showContents(false); else if (!mark.hidden) pause(!paused.on) } })
export const fps = /[?&]fps/.test(location.search) ? $('#fps') : null
if (fps) { fps.hidden = false; setInterval(() => { fps.textContent = `${Math.round(perf.fps)} fps  ${perf.ms.toFixed(1)} ms  x${perf.scale.toFixed(2)}${perf.half ? '  steady 30' : ''}` }, 400) }
