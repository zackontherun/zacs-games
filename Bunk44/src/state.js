// What is true tonight, what the player has done about it, and what the phone remembers between nights.
export const ENDINGS = ['present', 'wrong', 'nobody', 'two', 'seven']
// A separate playthrough for the testing link. Leave the normal save untouched.
const KEY = new URLSearchParams(location.search).has('story') ? 'bunk44-story-1' : 'bunk44'
/** The story was rewritten. Whoever finished the old one starts this one from the range, with their settings kept. */
const EDITION = 2
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch { return {} } }
const FRESH = () => ({ nights: 0, found: [], resume: null, met: false })
const old = read()
export const saved = Object.assign({ captions: 2, bright: 1, sound: 1, sway: 1 }, FRESH(), old, old.edition === EDITION ? null : FRESH(), { edition: EDITION })
export const save = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)) } catch {} }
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
