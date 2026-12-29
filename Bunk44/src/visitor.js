// Whoever is in the corridor: a body with a place, a gait, a pair of feet under the door and a hand on the wood.
import { U, obj } from './gfx'
import { W, fig } from './world'
import { play } from './audio'
import { caption } from './ui'
import { clock, wait, until } from './clock'
import { buzz } from './touch'
import { G } from './state'
import { rig, clamp, smooth, ST } from './rig'
const { abs, sign, max, min, exp, random, sin } = Math
export const V = { on: false, kind: 'it', x: -14, tx: -14, speed: 1.05, stride: 0, foot: 0, down: 0, away: false, near: 0 }
export const isRavi = () => V.kind === 'ravi'
const LEN = { it: .70, ravi: .46 }
export function arrive(kind, x) { Object.assign(V, { on: true, kind, x, tx: x, stride: 0, foot: 0, down: 0, away: false, near: 0, face: undefined, z: undefined, inside: false }); V.speed = kind === 'it' ? 1.12 : .52 }
export const leave = () => { V.on = false; fig.it.on = fig.ravi.on = false; U.sil.value.y = 0; U.feet.value.z = 0 }
export const walkTo = async (x, speed) => { V.tx = x; if (speed) V.speed = speed; await until(() => abs(V.x - V.tx) < .02) }
function footfall() {
  let at = [V.x, .1, -1.0], g = V.quiet ? .35 : .9
  if (isRavi()) { if (V.foot++ % 2) play('drag', { at, via: 'out', g: g * .8, rate: .95 + random() * .1 }); else play('boot' + (V.foot % 3), { at, via: 'out', g: g * .7, rate: .92 }) }
  else play('boot' + V.foot++ % 3, { at, via: 'out', g, rate: 1 })   // always exactly the same three steps
}
export function stepVisitor(dt) {
  let v = V, s = U.sil.value, f = U.feet.value
  if (v.on) {
    let d = v.tx - v.x; if (abs(d) > (G.hunt ? .0001 : .02)) { let m = min(abs(d), v.speed * dt); v.x += sign(d) * m; v.stride += m; if (v.stride > LEN[v.kind]) { v.stride = 0; footfall() } } else v.x = v.tx
    let walking = abs(d) > (G.hunt ? .0001 : .02), sway = isRavi() ? sin(v.stride / LEN.ravi * 6.28) * .05 : 0
    s.set(v.x + sway, (v.down ? 0 : .92) * smooth((9 - abs(v.x)) / 4), .16)
    let lift = walking ? .06 : 0, w = v.down ? .26 : .11; f.set(v.x - w + lift, v.x + w - lift, abs(v.x) < 1.3 ? 1 : 0)
    let g = fig[v.kind], o = fig[v.kind === 'it' ? 'ravi' : 'it']; o.on = false; g.lit = v.kind === 'it' && ST[rig.at].out ? .4 : undefined; g.on = abs(v.x) < (ST[rig.at].out ? 15 : 2) && !v.inside && !(v.down && v.kind === 'ravi' && rig.at !== 'gap'); if (ST[rig.at].out && !isRavi() && walking && !G.hunt) { let q = Math.floor(v.x / .8) * .8; if (q !== v.q) { v.q = q; W.dip = .13 } } else v.q = v.x; g.x = v.q + .02; g.z = v.z ?? (ST[rig.at].out ? -1.15 : -.78) - (v.back || 0) - (isRavi() && rig.at === 'gap' ? .16 : 0); g.yaw = walking ? sign(d) * 1.57 : v.face ?? (v.away ? 3.14 : 0); g.y = isRavi() ? -.03 : 0; g.rz = isRavi() ? (rig.at === 'gap' ? .28 : .12) : 0
  } else { s.y *= exp(-dt * 6); f.z *= exp(-dt * 8) }
}
/** Knuckles on our door. gaps: seconds between knocks. */
export async function knock(gaps = [.55, .55], o = {}) {
  let n = gaps.length + 1; if (!o.silent) caption(o.text || ['', '(One knock.)', '(Two knocks.)', '(Three knocks.)', '(Four knocks.)'][n] || `(${n} knocks.)`, '', 2.4, 2)
  for (let i = 0; i < n; i++) { play(o.sound || 'knock' + i % 3, { at: [V.x + .05, o.low ? .5 : 1.32, -.12], via: 'out', g: o.g ?? 1, rate: o.rate || 1 }); W.rattle = max(W.rattle, .22 * (o.g ?? 1)); buzz(rig.at === 'press' || rig.at === 'door' ? 18 : 0); if (i < n - 1) await wait(gaps[i]) }
}
/** It leans on the wood. If nobody is holding the door, the bolt feels it. */
export function shove(g = 1) { play('thump', { at: [V.x, 1.1, -.1], via: 'out', g }); W.rattle = 1.3 * g; rig.shake = rig.at === 'press' ? .8 * g : rig.at === 'door' ? .4 * g : .12; buzz([30, 30, 40]) }
