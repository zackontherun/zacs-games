// The six who are really asleep. For three seconds, once a night, they are not.
import { BufferGeometry, BufferAttribute, Mesh } from 'three'
import { scene, obj, cam, loadMen } from './gfx'
import { SLEEPERS } from './touch'
const { atan2, PI, sin } = Math
let six = null, up = false
export const menReady = () => !!six
/** The sleepers are baked into the room. This lifts them out, so that they can be got rid of. */
function lift() {
  const room = obj.staticB, g = room.geometry, p = g.attributes.position.array, I = g.index.array, keep = [], gone = []
  const asleep = i => { const x = p[i * 3], y = p[i * 3 + 1], z = p[i * 3 + 2], a = Math.abs(x), back = Math.abs(z - 5.55) < .56, front = Math.abs(z - 2.55) < .56 && x < 0; return (back || front) && a > 1.085 && a < 2.94 && (y > .522 && y < 1.02 || y > 1.452 && y < 2.05) }
  for (let t = 0; t < I.length; t += 3) (asleep(I[t]) && asleep(I[t + 1]) && asleep(I[t + 2]) ? gone : keep).push(I[t], I[t + 1], I[t + 2])
  const part = list => { const n = new BufferGeometry(); for (const k in g.attributes) n.setAttribute(k, g.attributes[k]); n.setIndex(new BufferAttribute(new I.constructor(list), 1)); return n }
  const m = new Mesh(part(gone), room.material); m.position.copy(room.position); room.geometry = part(keep); scene.add(m); obj.sleepers = m
}
/** Upper bunks sit up. Lower bunks stand by their beds, the way they are drilled to. */
export const fetchMen = () => loadMen().then(kinds => {
  lift()
  six = SLEEPERS.map(({ n, i, at }) => {
    const top = at[1] > 1, side = Math.sign(at[0]), m = kinds[top ? 'sit' : i % 4 ? 'stb' : 'sta'].clone()
    m.position.set(side * (top ? 2.0 : .84), top ? 1.52 : 0, at[2] + (top ? .02 : i * .03 - .05)); m.visible = false; m.userData = { n, top, side }
    scene.add(m); return m
  })
}).catch(e => console.warn('men', e))
/** All of them, facing whoever is looking. Eyes shut. */
export function wake(on) {
  up = on && !!six; if (!six) return; obj.sleepers.visible = !up
  for (const m of six) {
    m.visible = up; if (!up) continue
    const { top, side } = m.userData, to = atan2(cam.position.x - m.position.x, cam.position.z - m.position.z), bed = -side * PI / 2
    let turn = to - bed; turn -= Math.round(turn / (2 * PI)) * 2 * PI
    m.rotation.y = top ? bed + Math.max(-.42, Math.min(.42, turn)) : to
  }
}
export const awake = () => up
export function stepMen(t) { if (up) for (const m of six) m.rotation.z = .006 * sin(t * .9 + m.position.z) }   // they sway. They do not breathe
