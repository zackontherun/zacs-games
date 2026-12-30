// What is true tonight, what the player has done about it, and what the phone remembers between nights.
export const ENDINGS = ['present', 'wrong', 'nobody', 'two', 'seven']
// A separate playthrough for the testing link. Leave the normal save untouched.
const KEY = new URLSearchParams(location.search).has('story') ? 'bunk44-story-1' : 'bunk44'
/** The story was rewritten. Whoever finished the old one starts this one from the range, with their settings kept. */
const EDITION = 2
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch { return {} } }
const FRESH = () => ({ nights: 0, found: [], resume: null, met: false })
// A link for replaying the full opening without changing a player's checkpoint.
const options = new URLSearchParams(location.search)
const fromLink = options.has('range') || options.has('bunk') || options.has('roll')
export let replay = fromLink
const old = read()
if (replay) Object.assign(old, FRESH(), { rhythm: null })
export const saved = Object.assign({ captions: 2, bright: 1, sound: 1, sway: 1, assist: 0 }, FRESH(), old, old.edition === EDITION ? null : FRESH(), { edition: EDITION })
// Optional chapter starts never write to the regular save or carry into a full replay.
if (options.has('bunk')) saved.resume = {real: 'range'}
else if (options.has('roll')) saved.atRoll = true
// A chapter is a private practice run. No navigation and no storage access
// required, so the downloaded copy can jump straight to the night as well.
const initialSave = JSON.stringify(saved)
export function selectChapter(chapter) {
  if (chapter) {
    replay = true
    Object.assign(saved, FRESH(), {atRoll:chapter === 'roll', rhythm:null,
      resume:chapter === 'bunk' ? {real:'range'} : null})
  } else {
    replay = fromLink
    const original = fromLink ? JSON.parse(initialSave) : read()
    for (const key of Object.keys(saved)) delete saved[key]
    Object.assign(saved, JSON.parse(initialSave), original.edition === EDITION ? original : {})
  }
}
export const save = () => { try { if (!replay) localStorage.setItem(KEY, JSON.stringify(saved)) } catch {} }
// Store only the two gaps between deliberate taps. Old saves and assisted
// demonstrations keep the original scene timing.
export function crateRhythm() {
  const r = saved.rhythm
  return Array.isArray(r) && r.length === 2 && r.every(v => Number.isFinite(v) && v >= .06 && v <= .96) ? r : null
}
export const G = {}
export function newNight(real) {
  for (let k in G) delete G[k]   // nothing from the last night may leak into this one
  Object.assign(G, {
    real,                 // 'range': Ravi is on the phone. 'door': Ravi is outside.
    phase: 'title', rub: 0, corrected: false, opened: false, ended: false,
    found: new Set(), read: new Set(), knocks: [], ringing: false, pressing: false, bolting: false,
    bare: false, shape: false, looks: 0, listened: 0, busy: false, lifted: null, allowBolt: false,
    match: ''             // where Lee's match is: '', 'desk', 'pocket', 'under' the door, 'back'
  })
}
newNight('range')
