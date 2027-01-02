// The player's body: where he stands, how he turns his head, breathing, walking, leaning.
import { Vector3 } from 'three'
import { cam, U } from './gfx'
import { saved } from './state'
const { sin, cos, PI, abs, min, max, exp, hypot, atan2, asin, sqrt } = Math
export const clamp = (x, a = 0, b = 1) => max(a, min(b, x)), smooth = x => (x = clamp(x), x * x * (3 - 2 * x)), mix = (a, b, k) => a + (b - a) * k
// p: eye position, at: what he faces, look: how far the head turns [yaw, up, down], lean stations return to their parent
export const ST = {
  cover: { p: [1.41, 1.22, .84], at: [1.40, .77, .51], look: [.16, .3, .12], up: 'desk' },
  book: { p: [1.408, 1.20, .565], at: [1.406, .765, .468], look: [.12, .5, .12], up: 'desk' },
  reading: { p: [1.40, 1.10, .50], at: [1.40, .78, .48], look: [.05, .05, .05], up: 'book', v: .5 },   // set by readFrom()
  drawer: { p:[1.67,.80,1.20], at:[1.72,.66,.66], look:[.6,.55,.5], up:'desk' },
  desk: { p: [1.40, 1.285, 1.10], at: [1.58, 1.075, .16], look: [9, 1, 1] },
  // The extension card and cradle stay in the same sight line on a narrow phone.
  cradle: { p: [1.55, 1.185, .91], at: [1.709, .958, .225], look: [.14, .24, .18], up: 'desk' },
  behind: { p: [1.40, 1.285, 1.10], at: [1.95, .76, 2.55], look: [.54, .42, .4] },
  dial: { p: [1.68, 1.10, .60], at: [1.71, .835, .29], look: [.35, .9, .3], up: 'desk' },
  door: { p: [-.10, 1.52, .98], at: [-.225, 1.18, 0], look: [9, 1.1, 1.2], stand: 1 },
  press: { p: [-.05, 1.44, .40], at: [-.30, 1.24, 0], look: [.5, .5, .5], up: 'door', stand: 1 },
  gap: { p: [.0, .027, .47], at: [.01, .036, -.8], look: [.30, .10, .05], up: 'door', fov: 41 },
  lockRavi: { p: [-.98, 1.42, 1.46], at: [-.84, 1.18, .4], look: [9, 1, 1.3], stand: 1 },
  lockLee: { p: [-1.58, 1.42, 1.46], at: [-1.48, 1.02, .4], look: [9, 1, 1.3], stand: 1 },
  low: { p: [-1.50, .78, .98], at: [-1.47, .2, .32], look: [.6, .8, .3], up: 'lockLee' },
  orders: { p: [.64, 1.52, .56], at: [.725, 1.53, 0], look: [.4, .4, .4], up: 'door' },
  away: { p: [.06, 1.50, 2.35], at: [0, 1.30, -.6], look: [.4, .3, .3], up: 'door' },   // backing off from an open door
  open: { p: [-.25, 1.53, 1.75], at: [.08, 1.12, 0], look: [9, 1.1, 1.2], stand: 1 },   // a step back, so the door can swing in
  hall: { p: [.30, 1.54, -1.25], at: [-6.4, 1.20, -1.02], look: [9, 1, 1.2], out: 1 },
  // past each door and half turned back, so that the way home is always in reach
  d44: { p: [-1.35, 1.54, -1.72], at: [-.68, 1.10, -.15], look: [9, 1, 1.2], out: 1 }, d43: { p: [-7.75, 1.54, -1.72], at: [-7.08, 1.10, -.15], look: [9, 1, 1.2], out: 1 }, d42: { p: [-13.85, 1.54, -1.72], at: [-13.18, 1.10, -.15], look: [9, 1, 1.2], out: 1 },
  shut: { p: [.02, 1.52, -1.30], at: [-.07, 1.43, -.15], look: [.6, .5, .5], out: 1 },   // the wrong side of the third door
  bed: { p: [.62, 1.30, 2.62], at: [2.05, .55, 2.56], look: [9, 1.1, 1], stand: 1 },
  aisle: { p: [.42, 1.54, 3.35], at: [-1.35, 1.02, 5.75], look: [9, 1.1, 1.1], stand: 1 },
  choice: { p:[.32,1.56,3.5], at:[.75,1.04,.2], look:[9,1,1], stand:1 },
  turn: { p: [.42, 1.50, .92], at: [-.10, 1.20, 5.2], look: [9, 1, 1], up: 'desk' },   // away from the desk, with the whole room in front of him
  window: { p: [1.30, 1.53, 6.62], at: [1.36, 1.62, 9.4], look: [9, 1, 1.1], stand: 1 },
  // the range hut: on the bench, out through the front, over the plank, on his knees at the edge of the drain
  hut: { p: [1.18, 1.16, .74], at: [-.02, .86, -.33], look: [9, .8, 1], hut: 1 },
  field: { p: [1.28,1.21,-.16], at: [-4.55,1,-9.3], look:[9,.8,1], hut:1 },
  talk: { p: [.97, 1.12, .65], at: [.19, .99, .20], look: [9, .8, 1], hut: 1 },
  draw: { p: [1.00, 1.17, .50], at: [.40, .985, .14], look: [.16, .17, .15], hut: 1 },
  hutout: { p: [1.45, 1.55, -1.95], at: [6, 1.1, -2.5], look: [.6, .5, .5], hut: 1, mid: [1.35, 1.5, -.9] },
  signal: {p:[4.93,.68,-2.26], at:[4.4,.07,-2.21], look:[.32,.38,.3], hut:1},
  // From the camp side of the drain: the planks, the targets and the trees behind them in one view.
  bank: { p: [6.35, 1.55, -2.30], at: [1.2, .72, -2.85], look: [.4, .4, .3], hut: 1 },
  search: { p: [5.55, 1.24, -2.06], at: [1.2, -.20, -2.72], look: [.12, .10, .10], hut: 1 },
  leaving: { p: [6.45, 1.50, -1.95], at: [4.25, .16, -2.24], look: [.3, .3, .3], hut: 1 },
  leavingOn: { p: [7.35, 1.52, -1.80], at: [4.25, .20, -2.24], look: [.3, .3, .3], hut: 1 },
  plank: { p: [4.15, 1.58, -2.25], at: [9, .9, -2.7], look: [.5, .5, .5], hut: 1 },
  across: { p: [6.3, 1.55, -2.45], at: [12, 1.2, -4.5], look: [9, .7, .9], hut: 1 },   // he may turn right round here: Ravi is shouting
  edge: { p: [4.80, .46, -1.78], at: [4.03, -.58, -1.76], look: [.45, .5, .35], hut: 1, mid: [6.0, 1.35, -1.9] },
  back: { p: [1.10, 1.52, -2.3], at: [.35, .9, 1.4], look: [9, .8, 1], hut: 1 }, found: { p: [.68, .55, .24], at: [.43, .36, .97], look: [.6, .8, .5], hut: 1, mid: [1.35, 1.35, -.9] },
  upper: { p: [.42, 1.71, .94], at: [2.08, 1.50, 2.55], look: [.6, .5, .5] },
  bedside: { p: [1.02, 1.27, 2.58], at: [1.36, .91, 2.59], look: [.7, .6, .8] },
  otherhand: { p: [-.36, .64, .98], at: [.05, .06, .99], look: [.5, .5, .5], hut: 1 },
  hutphone: { p: [.98, 1.47, .66], at: [.42, 1.46, 1.43], look: [.9, .5, 1.1], hut: 1 },
  // the new night: standing by the beds, his bed from the desk, his own bunk above it, the third door, the boots, the end of the table
  parade: { p: [.30, 1.55, 1.02], at: [1.25, 1.05, 3.3], look: [9, .9, .9], stand: 1 },
  him: { p: [1.02, 1.36, 1.02], at: [1.47, 1.10, 1.82], look: [9, 1, 1], stand: 1 },
  asleep: { p: [1.42, 1.30, 1.42], at: [2.42, .80, 2.5], look: [9, 1, 1], stand: 1 },
  pillow: { p: [2.40, 1.80, 2.47], at: [2.20, 1.63, 1.90], look: [.35, .22, .25] },   // on your back, turned to the edge of the mattress
  top: { p: [1.95, 2.12, 2.50], at: [1.24, .95, .25], look: [9, 1, 1.2] },
  third: { p: [-1.72, 1.36, 1.36], at: [-2.98, 1.00, 1.36], look: [9, 1, 1.1], stand: 1 },
  boots: { p: [1.02, .98, 1.18], at: [1.26, .08, 1.84], look: [.7, .9, .4], up: 'asleep', stand: 1 },
  tin: { p: [-.93, 1.87, .80], at: [-.94, 1.63, .41], look: [9, .7, .7], up: 'lockRavi', stand: 1 },
  flee: { p: [8.4, 1.5, -5.4], at: [16, 1.1, -8.6], look: [.4, .4, .5], hut: 1 },
  track: { p: [8.6, 1.55, -7.5], at: [13, 1.45, -8.4], look: [9, .8, .9], hut: 1 },
  sill: { p: [.10, .98, .62], at: [-.20, .40, -.42], look: [.6, .7, .5] },   // down on one knee, at our own door
}
const yawOf = s => atan2(-(s.at[0] - s.p[0]), -(s.at[2] - s.p[2])), pitOf = s => { let d = [0, 1, 2].map(i => s.at[i] - s.p[i]); return asin(d[1] / hypot(...d)) }
export const rig = { at: 'cover', p: new Vector3(...ST.cover.p), yaw: yawOf(ST.cover), pitch: pitOf(ST.cover), fov: 0, ox: 0, oy: 0, vx: 0, vy: 0, from: null, t: 1, dur: 1, roll: 0, rollTo: 0, shake: 0, jolt: 0, breath: 1, bob: 0, phase: 0, steps: null, onStep: null, onArrive: null, grab: false, extra: new Vector3(), lock: 0, stepped: 0, looked: -9, trip: 0, quick: 1 }
const near = (a, b) => { let d = (a - b) % (2 * PI); return b + (d > PI ? d - 2 * PI : d < -PI ? d + 2 * PI : d) }
/** Resolves true on arrival, false if he turned to go somewhere else on the way. */
export function go(name, dur) {
  if (rig.at === name && rig.t >= 1) { rig.ox *= .999; return Promise.resolve(true) }
  rig.glance = null; let s = ST[name], a = rig.p.clone(), b = new Vector3(...s.p), d = hypot(a.x - b.x, a.z - b.z), yaw = rig.yaw + rig.ox, y1 = near(yawOf(s), yaw)
  rig.from = { a, b, yaw, pitch: rig.pitch + rig.oy, y1, p1: pitOf(s), mid: null, d, fov: rig.fov, f1: s.fov || 0 }
  if (s.hut) { if (s.mid) rig.from.mid = new Vector3(...s.mid) } else if ((a.z < -.3) !== (b.z < -.3)) rig.from.mid = new Vector3(.15, 1.52, -.2)   // through the doorway, not through the wall
  else if (d > 1.15 && a.z > -.3) { let m = a.clone().lerp(b, .5); m.x = mix(m.x, .1, max(a.z, b.z) > 1.9 ? .9 : .25); m.y = max(a.y, b.y, 1.5); rig.from.mid = m }
  rig.trip++; rig.dur = dur || clamp(.55 + d * .62, .6, s.out ? 3.6 : 3); if (!saved.sway) rig.dur = max(rig.dur, 1.1); rig.t = 0; rig.at = name; rig.ox = rig.oy = rig.vx = rig.vy = 0; rig.stepped = 0
  rig.onArrive?.(false); return new Promise(ok => rig.onArrive = ok)   // whoever was waiting for the last walk must not wait for ever
}
// A drag sets a direction. The last pointer sample is a distance, not a velocity.
// Coalesced moves on a phone must travel exactly as far as the same drag at 120 Hz.
export function look(dx, dy) {
  if (rig.lock) return   // while you fight a hand off, the same swipe must not turn your head
  const scale = 1.62 / Math.max(480, innerHeight)
  rig.ox += dx * scale * rig.quick   // half a turn in one or two swipes, when half a turn is what was asked for
  rig.oy += dy * scale * .8
  rig.vx = clamp(dx * scale, -.039, .039) // a slight lean while turning
  rig.looked = rig.phase; if (rig.glance?.on) rig.glance = null
}
/** A glance the player can always override. It waits until he has finished looking round by himself, and is forgotten if he goes on. */
export function turnTo(x, y, z, k = 1, now = false) {
  let [lx, up, dn] = ST[rig.at].look, lean = lx < 5, yaw = near(atan2(-(x - rig.p.x), -(z - rig.p.z)), rig.yaw + rig.ox) - rig.yaw, pitch = asin(clamp((y - rig.p.y) / hypot(x - rig.p.x, y - rig.p.y, z - rig.p.z), -1, 1)) - rig.pitch
  if (lean) { yaw = clamp(yaw, -lx * .8, lx * .8); pitch = clamp(pitch, -dn * .8, up * .8) } rig.glance = { yaw, pitch, k: saved.sway ? k : min(k, .7), t: lean ? 1.2 : 3, on: false, patience: 2.6, quiet: now ? 0 : k >= 1.4 ? .4 : 1.6 }
}
/** The lens before any close-up, exactly as step() sets it. */
export const lens = () => naturalFov() * (cam.aspect > 1 ? .8 : 1)
const naturalFov = () => cam.aspect > 1 ? 60 : clamp(66 + (.46 - cam.aspect) * 60, 60, 74)
export function step(dt) {
  let s = ST[rig.at]; rig.phase += dt
  if (rig.t < 1) {
    let f = rig.from; rig.t = min(1, rig.t + dt / rig.dur); let k = smooth(rig.t)
    if (f.mid) { let u = 1 - k; rig.p.set(0, 0, 0).addScaledVector(f.a, u * u).addScaledVector(f.mid, 2 * u * k).addScaledVector(f.b, k * k) } else rig.p.lerpVectors(f.a, f.b, k)
    // look where he walks, then at the thing
    let yk = smooth(rig.t * (f.mid ? 1.05 : 1.25)); rig.yaw = mix(f.yaw, f.y1, yk); rig.pitch = mix(f.pitch, f.p1, smooth(rig.t * 1.1 - .1)) - (f.d > 1 ? .10 * sin(PI * rig.t) : 0); rig.fov = k === 1 ? f.f1 : f.fov || f.f1 ? mix(f.fov || naturalFov(), f.f1 || naturalFov(), k) : 0
    if (f.d > .8) { let n = max(1, Math.round(f.d / .68)), q = rig.t * n; rig.bob = sin(PI * (q % 1)) * .026 * sin(PI * clamp(rig.t * 1.15)); if (Math.floor(q) > rig.stepped) { rig.stepped = Math.floor(q); rig.onStep?.() } }
    if (rig.t === 1) { let g = rig.onArrive; rig.onArrive = null; rig.bob = 0; g?.(true) }
  }
  if (rig.glance && !rig.glance.on) { if (!rig.grab && rig.phase - rig.looked >= rig.glance.quiet) rig.glance.on = true; else if ((rig.glance.patience -= dt) < 0) rig.glance = null }
  if (rig.glance?.on && (rig.glance.t -= dt) < 0) rig.glance = null   // never holds the head for long
  if (rig.glance?.on && (!rig.grab || rig.lock)) { let g = rig.glance, k = 1 - exp(-dt * 2.6 * g.k); rig.ox += (g.yaw - rig.ox) * k; rig.oy += (g.pitch - rig.oy) * k; if (abs(g.yaw - rig.ox) < .03) rig.glance = null }
  rig.vx *= exp(-dt * 12)
  // soft stops: the neck resists instead of hitting a wall
  let [lx, up, dn] = s.look, stop = 1 - exp(-dt * 9), level = rig.t < 1 ? rig.from.p1 : rig.pitch, lo = lx < 5 ? -dn : -dn - level, hi = lx < 5 ? up : up - level   // on the way, by where he will end up
  if (lx < 5 && abs(rig.ox) > lx) rig.ox = mix(rig.ox, Math.sign(rig.ox) * lx, stop); if (rig.oy > hi) rig.oy = mix(rig.oy, hi, stop); if (rig.oy < lo) rig.oy = mix(rig.oy, lo, stop)
  if (lx < 5) { let k = exp(-dt * (rig.grab ? 0 : .9)); rig.ox *= k; rig.oy *= k }
  // Gentle: nothing moves the head but the player, and the walking.
  const free = saved.sway ? 1 : 0, b = rig.at === 'upper' ? 0 : rig.breath * free, w = rig.phase, br = sin(w * 1.45) * b, sw = (sin(w * .61 + 1) * .6 + sin(w * .37) * .4) * free
  rig.shake *= exp(-dt * 4.2); rig.jolt *= exp(-dt * 7); rig.roll += (rig.rollTo - rig.roll) * (1 - exp(-dt * 3))
  let sh = rig.shake * free, yaw = rig.yaw + rig.ox + .0065 * sw + sh * .02 * sin(w * 47), pit = rig.pitch + rig.oy + .0042 * br + sh * .024 * sin(w * 53) - rig.jolt * .03 * free
  cam.position.copy(rig.p).add(rig.extra); cam.position.y += .0042 * br - rig.bob * free + sh * .006 * sin(w * 61); cam.position.x += .004 * sw + sin(PI * rig.stepped) * rig.bob * free
  cam.rotation.set(pit, yaw, rig.roll * free + .004 * sw - rig.vx * .22 * free, 'YXZ')
  let base = (rig.fov || naturalFov()) * (cam.aspect > 1 ? .8 : 1)
  // Look down into Ravi's hand. Keep the two match heads a thumb-width apart
  // on phones of different heights, then ease out as he withdraws his fist.
  const close = rig.at === 'draw' && !rig.drawn ? smooth((rig.t - .23) / .69) : 0
  rig.drawZoom = mix(rig.drawZoom || 0, close, 1 - exp(-dt * 8))
  base = mix(base, clamp(360 / PI * Math.atan(innerHeight * .000335), 15, 46), rig.drawZoom)
  // Fit both ends of the line of targets on narrow screens, including the extra figure.
  rig.scanZoom = (rig.scanZoom || 0) + ((rig.at === 'field' || rig.at==='choice' ? 1 : 0) - (rig.scanZoom || 0)) * (1 - exp(-dt * 5))
  const fieldFov = 360 / PI * Math.atan(.405 / cam.aspect)
  base += max(0, fieldFov - base) * rig.scanZoom
  if (abs(cam.fov - base) > .01) { cam.fov = base; cam.updateProjectionMatrix() }
  // on its side, the answers take the right of the screen, so whoever is talking moves to the left of it
  const over = cam.aspect > 1 && document.documentElement.classList.contains('sayBeside') ? .15 : 0; rig.over = (rig.over || 0) + (over - (rig.over || 0)) * (1 - exp(-dt * 6))
  if (rig.over > .002) { cam.setViewOffset(innerWidth, innerHeight, innerWidth * rig.over, 0, innerWidth, innerHeight); rig.moved = true } else if (rig.moved) { cam.clearViewOffset(); rig.moved = false }
  cam.updateMatrixWorld(); U.eye.value.copy(cam.position)
}
export function reset(name) { let s = ST[name]; rig.trip++; rig.looked = -9; rig.at = name; rig.t = 1; rig.p.set(...s.p); rig.yaw = yawOf(s); rig.pitch = pitOf(s); rig.ox = rig.oy = rig.vx = rig.vy = rig.bob = 0; rig.drawn = false; rig.drawZoom = rig.scanZoom = 0; rig.grab = false; rig.fov = s.fov || 0; rig.roll = rig.rollTo = 0; rig.glance = null; rig.onArrive = null; rig.extra.set(0, 0, 0) }
