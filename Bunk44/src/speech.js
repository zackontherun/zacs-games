// Who says what, from where. One line never talks over another.
import { obj } from './gfx'
import { W } from './world'
import { play, line } from './audio'
import { clock, wait, until } from './clock'
import { G } from './state'
import { caption } from './ui'
import LINES from './lines'
import { sgt } from './sarge'
export const RBED = [1.95, .75, 2.55], PHONE = [1.72, .88, .24]
let voiceEnd = 0
export const quiet = () => clock.now >= voiceEnd
export const forget = () => { voiceEnd = 0 }
export async function speak(name, from, o, gap = .3) {
  while (!quiet()) await until(quiet)
  let h = play(name, o), len = h.len || 1.5; voiceEnd = clock.now + len + gap; caption(LINES[name], from, len + .7); return h
}
/** Tan, telling it afterwards. */
export const tell = async (n, gap = .3) => { let h = await speak(n, '', { via: 'head', g: .95 }, gap); await wait(h.len + gap) }
/** Tan, out loud, in the room. */
export const you = async (n, gap = .3) => { let h = await speak(n, 'You', { via: 'head', g: 1, wet: .35 }, gap); await wait(h.len + gap) }
export const sergeant = async (n, at = [.4, 1.65, 4.2], gap = .2, o = {}) => { let h = await speak(n, 'Sergeant', { at: sgt.on ? [sgt.x, sgt.y + 1.62, sgt.z] : at, g: 2.3, wet: .8, ...o }, gap); sgt.voice = h; await wait(h.len + gap); if (sgt.voice === h) sgt.voice = null }
/** On the phone. False if the player put it down. */
export async function phone(n, gap = .5, o = {}) { if (!W.held) return false; let h = await speak(n, o.who || 'Phone', { via: 'phone', g: 1.1, ...o }, gap); if (!W.held) { h.stop(); return false } let cut = await until(() => !W.held, h.len + gap); if (cut) { h.stop(); voiceEnd = clock.now } return !cut }
/** Tan, whispering into the phone. False if he has put it down. */
export const reply = async (n, gap = .4) => { if (!W.held) return false; await you(n, gap); return W.held }
/** A voice that does not need the receiver to be off the hook. */
export async function wire(n, gap = .4, o = {}) {
  while (!quiet()) await until(quiet)
  let h = play(n, W.held ? { via: 'phone', g: 1.15 } : { at: PHONE, g: 1.5, lp: 2300, wet: .5 }), len = h.len || 1.5; voiceEnd = clock.now + len + gap; caption(LINES[n], o.who || 'Phone', len + .7); await wait(len + gap)
}
export const crackle = async (s = .8, g = .6) => { play('crackle', W.held ? { via: 'phone', g } : { at: PHONE, g }); await wait(s) }
export const tone = () => { if (W.held) line('tone') }
export async function sleepingBreath(at, k, who) { await wait(Math.random() * 3); for (;;) { if (who()) { let h = play('sleep' + k, { at, g: .5, ref: .8, roll: 1.5 }); G.breaths.push(h); await wait(h.len + .3 + Math.random() * 1.4) } else await wait(.4) } }
export const holdBreath = () => { for (let h of G.breaths) h.stop(.25); G.breaths = [] }
export const later = async (s, f) => { await wait(s); f() }
