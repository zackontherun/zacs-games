// What is true tonight, what the player has done about it, and what the phone remembers between nights.
export const ENDINGS = ['present', 'wrong', 'nobody', 'both', 'seven']
// A separate playthrough for the testing link. Leave the normal save untouched.
const KEY = new URLSearchParams(location.search).has('story') ? 'bunk44-story-1' : 'bunk44'
/** The story was rewritten. Whoever finished the old one starts this one from the range, with their settings kept. */
const EDITION = 3
/** Small things Tan can notice, in his own words. They stay, whatever the night comes to. */
export const CLUES = {
  slip: 'Ravi’s slip to go home. He hid his shoulder for it.', name: 'Somebody scratched a name into the third door.', face: 'Everybody else was dry, but Ravi’s face was still wet.',
  shoulder: 'Ravi hurt his right shoulder. In the bunk, he was rubbing the left one.', tart: 'Ravi let me have the last pineapple tart. He never does.', match: 'Both matches were long.',
  plank: 'You looked back at the drain, and nobody climbed out.', track: 'At the track, you saw somebody standing behind you, but not his face.'
}
export const WAYS = ['tin', 'third', 'ask', 'match', 'down', 'wire', 'let', 'late', 'first']
const list = (v, ok) => Array.isArray(v) ? [...new Set(v.filter(x => ok.includes(x)))] : [], num = (v, a, b, d) => Number.isFinite(v) ? Math.min(b, Math.max(a, v)) : d
/** Storage can hold anything: half a save, one from an older game, or somebody else's. Only what this game could have written is believed. */
export function clean(v) {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return {}
  const r = v.resume, o = { ...FRESH(), edition: v.edition, nights: Math.floor(num(v.nights, 0, 9999, 0)), found: list(v.found, ENDINGS), clues: list(v.clues, Object.keys(CLUES)), ways: list(v.ways, WAYS), met: !!v.met, read: Array.isArray(v.read) ? [...new Set(v.read.filter(x => typeof x === 'string' && /^[0-9a-z]{1,4}$/.test(x)))].slice(0, 700) : [] }
  for (const k of ['roll', 'call']) if (v.seen?.[k] === true) o.seen[k] = true
  if (r && ['bunk', 'phone', 'range', 'dawn'].includes(r.at)) o.resume = { at: r.at, tin: !!r.tin, asked: !!r.asked, forcedDown: !!r.forcedDown, knows: !!r.knows, ...(r.slow ? { slow: true } : {}), ...(r.drain ? { drain: true } : {}), ...(r.again ? { again: r.again } : {}), ...(r.lost ? { lost: true } : {}), ...(r.at === 'phone' && r.truth ? { truth: true, caught: !!r.caught, looked: !!r.looked, faint: !!r.faint } : {}), how: ['match', 'asked', 'none'].includes(r.how) ? r.how : 'none', ...(r.looked ? { looked: true } : {}), ...(r.honest ? { honest: true } : {}), late: r.at === 'phone' ? ['down', 'let'].includes(r.late) ? r.late : false : !!r.late, ...(['down', 'let'].includes(r.first) ? { first: r.first } : {}) }
  if ('captions' in v) o.captions = Math.round(num(v.captions, 0, 2, 2)); if ('bright' in v) o.bright = num(v.bright, .75, 1.5, 1); if ('sound' in v) o.sound = num(v.sound, 0, 1, 1); if ('sway' in v) o.sway = v.sway ? 1 : 0; if ('assist' in v) o.assist = v.assist ? 1 : 0
  if (Array.isArray(v.rhythm) && v.rhythm.length === 2 && v.rhythm.every(Number.isFinite)) o.rhythm = v.rhythm
  return o
}
const read = () => { try { return clean(JSON.parse(localStorage.getItem(KEY))) } catch { return {} } }
/** Whether this browser keeps anything between visits. */
export const storable = () => { try { localStorage.setItem(KEY + '-try', '1'); localStorage.removeItem(KEY + '-try'); return true } catch { return false } }
const FRESH = () => ({ nights: 0, found: [], resume: null, met: false, clues: [], ways: [], seen: {}, read: [] })
// A link for replaying the full opening without changing a player's checkpoint.
const options = new URLSearchParams(location.search)
const fromLink = options.has('range') || options.has('bunk') || options.has('roll') || options.has('road') || options.has('ride') || options.has('sunday')
export let replay = fromLink
const old = read()
if (replay) Object.assign(old, FRESH(), { rhythm: null, read: old.read || [] })
// A phone set to reduce motion starts this game gently as well.
const still = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches } catch { return false } }
export const saved = Object.assign({ captions: 2, bright: 1, sound: 1, sway: still() ? 0 : 1, assist: 0 }, FRESH(), old, old.edition === EDITION ? null : FRESH(), { edition: EDITION })
// Optional chapter starts never write to the regular save or carry into a full replay.
if (options.has('bunk')) saved.resume = {at: 'phone', tin: true}
else if (options.has('road')) saved.resume = {at: 'range', tin: true}
else if (options.has('ride')) saved.resume = {at: 'ride'}
else if (options.has('sunday')) saved.resume = {at: 'sunday'}
else if (options.has('roll')) saved.atRoll = true
// A chapter is a private practice run. No navigation and no storage access
// required, so the downloaded copy can jump straight to the night as well.
const initialSave = JSON.stringify(saved)
export function selectChapter(chapter) {
  if (chapter) {
    replay = true
    Object.assign(saved, FRESH(), {read:saved.read || [], atRoll:chapter === 'roll', rhythm:null,
      resume:chapter === 'bunk' ? {at:'phone', tin:true} : chapter === 'road' ? {at:'range', tin:true} : chapter === 'ride' ? {at:'ride'} : null})
  } else {
    replay = fromLink
    const original = fromLink ? JSON.parse(initialSave) : read()
    for (const key of Object.keys(saved)) delete saved[key]
    Object.assign(saved, JSON.parse(initialSave), original.edition === EDITION ? original : {})
  }
}
/** A whole new night, in the real save: a chapter replay before it must not swallow what comes next. */
export function startOver() { if (replay && !fromLink) selectChapter(null); saved.resume = null; delete saved.atRoll; save() }
export const save = () => { if (saved.resume) for (const k of ['looked', 'honest']) if (G[k]) saved.resume[k] = true   // what you did at the track stays true all night
  try { if (!replay) localStorage.setItem(KEY, JSON.stringify(saved)) } catch {} }
/** An ending reached from Chapters is still an ending. Nothing else of a replay is kept. Returns how many have been found. */
export function bank(how) {
  if (!replay || fromLink) return saved.found.length
  try { const v = clean(JSON.parse(localStorage.getItem(KEY))); if (v.edition !== EDITION) return saved.found.length; if (ENDINGS.includes(how) && !v.found.includes(how)) v.found.push(how); v.nights++; localStorage.setItem(KEY, JSON.stringify(v)); return v.found.length } catch { return saved.found.length }
}
// Store only the two gaps between deliberate taps. Old saves and assisted
// demonstrations keep the original scene timing.
export function crateRhythm() {
  const r = saved.rhythm
  return Array.isArray(r) && r.length === 2 && r.every(v => Number.isFinite(v) && v >= .06 && v <= .96) ? r : null
}
export const G = {}
/** Noticed, or tried. In a chapter replay both are forgotten afterwards. */
export const learn = id => { G.noticed?.add(id); if (!saved.clues.includes(id)) { saved.clues.push(id); save() } }
export const tried = id => { if (!saved.ways.includes(id)) { saved.ways.push(id); save() } }
/** Whoever has been through a whole night may hurry the parts he knows. */
export const known = () => saved.nights > 0
/** Nothing from the last night may leak into this one. */
export function newNight() { for (let k in G) delete G[k]; Object.assign(G, { phase: 'title', busy: false, ringing: false, lifted: null, found: new Set(), noticed: new Set(), breaths: [], rub: 0, seed: options.has('seed') ? +options.get('seed') || 0 : Math.floor(Math.random() * 900) + 100, loud: 0, listen: 0, stage: 0 }) }
/** Small timings differ from night to night, and never what is true. The same number gives the same night: ?seed=12 in the address. */
export function chance(what, list) {
  let h = Math.imul(G.seed + 1, 2654435761) >>> 0; for (const c of what) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0
  h ^= h >>> 15; h = Math.imul(h, 2246822519) >>> 0; h ^= h >>> 13; return list[(h >>> 0) % list.length]
}
newNight()
