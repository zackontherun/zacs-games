// The corridor: who has walked there tonight, which tubes still work, and what the other two doors have to say.
import { obj } from './gfx'
import { W, track } from './world'
import { play } from './audio'
import { caption } from './ui'
import { wait } from './clock'
import { rig, ST } from './rig'
const { PI, random } = Math
export const DOOR = { 42: -12.5, 43: -6.4, 44: 0 }
export const isOut = () => !!ST[rig.at].out
export const ajar = () => W.doorTo > .5
const E = PI / 2   // walking towards our end

/** Boots go to a door, stand facing it with an ear by the frame, and go on to the next. They come from the stairs, and nothing goes back. */
function boots(from, to) {
  let m = [], n = 0; for (let x = from + .5; x < to - .35; x += .36) m.push([n % 2, x, -1.16 + (n++ % 2 ? .10 : -.10), E + (n % 3 - 1) * .05])
  return [...m, [0, to - .13, -.56, .05], [1, to - .34, -.54, -.06]]
}
/** One boot, one bare foot, and a leg that drags. He keeps close to the wall. */
function crawl(from, to) { let m = []; for (let x = from + .4, i = 0; x < to - .3; x += .46, i++) { m.push([0, x, -.86 + .05 * (i % 2), E + .12]); m.push([3, x + .16, -.62 - .04 * (i % 3), E - .06, .56]); if (i % 3 === 1) m.push([2, x + .30, -.66, E - .5]) } return [...m, [3, to, -.46, E, .5], [0, to - .20, -.52, .5]] }
/** Wet boots from our own door to Ravi's bed. None of them point the other way. */
const inside = () => { let m = [], a = [.02, .34], b = [.98, 2.42], n = 0; for (let k = 0; k <= 1; k += .135) { let x = a[0] + (b[0] - a[0]) * k * k, z = a[1] + (b[1] - a[1]) * k, h = Math.atan2(2 * k * (b[0] - a[0]), b[1] - a[1]); m.push([n % 2, x + (n % 2 ? .10 : -.10) * Math.cos(h), z - (n++ % 2 ? .10 : -.10) * Math.sin(h), h]) } return m }
let been = [null, 0, false]
/** doors: how many have been tried so far tonight, 0 to 3. */
export function trail(kind, doors, bed = been[2]) {
  been = [kind, doors, bed]
  let walk = kind === 'it' ? boots : crawl, stop = [-15.4, DOOR[42], DOOR[43], DOOR[44]], m = bed ? inside() : []; for (let i = 0; i < doors; i++) m.push(...walk(stop[i], stop[i + 1])); track(m)
  obj.strayboot.visible = kind === 'ravi' && doors > 1
}
/** A tube dies the way they all do: twice for show, then for good. k: 'farF' or 'midF'. */
export async function dim(k, to = 0) { for (let v of [.2, 1, .1, .7, .05, .5]) { W[k] = v; await wait(.05 + random() * .11) } W[k] = to; if (Math.abs(rig.p.z) > 0) play('buzz', { at: [k === 'farF' ? -12 : -6.9, 2.7, -1.7], via: 'out', g: .7, ref: 3 }) }
export const wetFloor = () => trail(been[0] || 'it', been[1], true)
export function clean() { been = [null, 0, false]; W.farF = W.midF = 1; W.dip = 0; track([]); obj.strayboot.visible = false }
/** Knock on somebody else's door and count who is breathing behind it. */
export async function neighbour(n) {
  await wait(1); play('sleep' + (n === 42 ? 0 : 2), { at: [DOOR[n], 1, .6], g: 1.1, lp: 900 }); await wait(.5); play('sleep1', { at: [DOOR[n] + 1, 1, 1.2], g: .8, lp: 800 }); caption(n === 42 ? '(Breathing. Seven men, asleep.)' : '(Breathing. Eight men, asleep.)', '', 3.4, 2)
}
