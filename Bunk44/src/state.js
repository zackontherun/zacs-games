// What is true tonight, what the player has done about it, and what the phone remembers between nights.
export const ENDINGS = ['present', 'comein', 'nobody', 'two', 'knuckles', 'heard', 'seven', 'eight', 'outside', 'first']
// A separate playthrough for the testing link. Leave the normal save untouched.
const preview = new URLSearchParams(location.search)
const KEY = preview.has('signal') ? 'bunk44-signal' : preview.has('story') ? 'bunk44-story-1' : 'bunk44'
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch { return {} } }
export const saved = Object.assign({ nights: 0, found: [], captions: 2, bright: 1, sound: 1, sway: 1, resume: null, met: false }, read())
export const save = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)) } catch {} }
export const G = {}
export function newNight(real) {
  for (let k in G) delete G[k]   // nothing from the last night may leak into this one
  Object.assign(G, {
    board: { 42: 0, 43: 0, 44: 0 }, chalk: { 42: 0, 43: 0, 44: 0 },  // the strength boards outside: how far each is rubbed, and which now say something else
    real,                 // 'range': Ravi is on the phone. 'door': Ravi is outside.
    phase: 'title', book: 8, rub: 0, corrected: false, called: false, opened: false, ended: false,
    found: new Set(), read: new Set(), knocks: [], digit: null, ringing: false, pressing: false, bolting: false,
    bare: false, shape: false, boots: 0, looks: 0, listened: 0, busy: false, lifted: null, allowBolt: false
  })
}
newNight('range')
