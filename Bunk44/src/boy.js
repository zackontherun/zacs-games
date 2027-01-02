// Rahim's one gesture. He was modelled standing still, so his head and his left arm are turned here, vertex by vertex.
import { Quaternion, Vector3 } from 'three'
import { obj } from './gfx'
const V = (x, y, z) => new Vector3(x, y, z), clamp = x => Math.max(0, Math.min(1, x)), soft = x => (x = clamp(x), x * x * (3 - 2 * x)), { hypot } = Math
/** bow: chin to chest. arm: 0 hanging, 1 raised. aim: where the arm goes, in his own space. */
export const boy = { bow: 0, arm: 0, aim: V(1, 0, 0), bowTo: 0, armTo: 0, voice: null, hug: 0, sad: 0, side: 'L' }
const S = V(.178, 1.325, .005), E = V(.205, 1.03, .015), H = V(.185, .84, .235), N = V(0, 1.425, .025)
let M = null, last = [-1, -1, 9]
function build() {
  const g = obj.fig_it.geometry, p = g.attributes.position.array, n = g.attributes.normal.array, I = g.index.array, c = p.length / 3
  // below the armpit the sleeve is a piece of its own: find everything joined to the hand and to the elbow
  const id = new Int32Array(c), weld = new Map(), up = [], root = a => { while (up[a] !== a) a = up[a] = up[up[a]]; return a }
  for (let i = 0; i < c; i++) { const k = [0, 1, 2].map(a => Math.round(p[i * 3 + a] * 1e4)).join(); if (!weld.has(k)) { weld.set(k, up.length); up.push(up.length) } id[i] = weld.get(k) }
  const CUT = 1.195; for (let t = 0; t < I.length; t += 3) { const q = [I[t], I[t + 1], I[t + 2]]; if (q.some(i => p[i * 3 + 1] > CUT)) continue; up[root(id[q[0]])] = root(id[q[1]]); up[root(id[q[1]])] = root(id[q[2]]) }
  const arm = new Set(); for (let i = 0; i < c; i++) if (p[i * 3] > .10 && p[i * 3 + 2] > .24 && p[i * 3 + 1] > .70 && p[i * 3 + 1] < .95 || p[i * 3] > .206 && p[i * 3 + 1] < 1.1) arm.add(root(id[i]))
  // the biggest thing it could have swallowed is the shirt: a part that reaches the other side is not an arm
  for (const r of [...arm]) { for (let i = 0; i < c; i++) if (root(id[i]) === r && p[i * 3] < 0) { arm.delete(r); break } }
  const a = new Float32Array(c), f = new Float32Array(c), b = new Float32Array(c); let count = 0
  for (let i = 0; i < c; i++) {
    const x = p[i * 3], y = p[i * 3 + 1], z = p[i * 3 + 2]
    if (y <= CUT + .001) { if (arm.has(root(id[i]))) { a[i] = 1; count++; const t = ((x - E.x) * (H.x - S.x) + (y - E.y) * (H.y - S.y) + (z - E.z) * (H.z - S.z)); f[i] = soft((t / .33) / .16 + .5) } }
    else if (y < 1.42 && x > .08) a[i] = soft((x - .112) / .055) * soft((1.415 - y) / .11)
    b[i] = soft((y - 1.395) / .075) * soft((.135 - Math.abs(x)) / .03)
  }
  M = { p: p.slice(), n: n.slice(), a, f, b, c, count, stride: g.attributes.normal.itemSize }
}
const q1 = new Quaternion(), q2 = new Quaternion(), qb = new Quaternion(), I0 = new Quaternion(), v = V(), w = V(), u = V(), E1 = V()
export function poseBoy(force) {
  if (!M) build(); const key = boy.aim.x + boy.aim.y * 3 + boy.aim.z * 7
  if (!force && Math.abs(boy.bow - last[0]) < 1e-3 && Math.abs(boy.arm - last[1]) < 1e-3 && (Math.abs(key - last[2]) < 1e-3 || boy.arm < 1e-3)) return; last = [boy.bow, boy.arm, key]
  const g = obj.fig_it.geometry, P = g.attributes.position, A = g.attributes.normal, p = P.array, n = A.array, { a, f, b, c, stride } = M
  const d = boy.aim.clone().normalize(), k = soft(boy.arm); q1.setFromUnitVectors(E.clone().sub(S).normalize(), d); q1.slerpQuaternions(I0, q1.clone(), k); q2.setFromUnitVectors(H.clone().sub(E).normalize(), d); q2.slerpQuaternions(I0, q2.clone(), k)
  E1.copy(E).sub(S).applyQuaternion(q1).add(S); qb.setFromAxisAngle(V(1, 0, 0), .78 * boy.bow)
  for (let i = 0; i < c; i++) {
    const j = i * 3, t = i * stride; if (!a[i] && !b[i]) continue
    v.set(M.p[j], M.p[j + 1], M.p[j + 2]); w.set(M.n[t], M.n[t + 1], M.n[t + 2])
    if (a[i]) {
      const o = v.clone(), m = w.clone(); u.copy(o).sub(S).applyQuaternion(q1).add(S); const nu = m.clone().applyQuaternion(q1)
      if (f[i]) { u.lerp(o.clone().sub(E).applyQuaternion(q2).add(E1), f[i]); nu.lerp(m.clone().applyQuaternion(q2), f[i]) }
      v.lerp(u, a[i]); w.lerp(nu, a[i])
    }
    if (b[i]) { u.copy(v).sub(N).applyAxisAngle(V(1, 0, 0), .78 * boy.bow * b[i]).add(N); u.z += .012 * boy.bow * b[i]; v.copy(u); w.applyAxisAngle(V(1, 0, 0), .78 * boy.bow * b[i]) }
    p[j] = v.x; p[j + 1] = v.y; p[j + 2] = v.z; const l = 127 / (w.length() || 1); n[t] = w.x * l; n[t + 1] = w.y * l; n[t + 2] = w.z * l
  }
  P.needsUpdate = A.needsUpdate = true
}
export function stepBoy(dt) { boy.bow += (boy.bowTo - boy.bow) * (1 - Math.exp(-dt * 1.6)); boy.arm += Math.max(-dt * .6, Math.min(dt * .34, boy.armTo - boy.arm)); if (obj.fig_it.visible) poseBoy() }
export function resetBoy() { boy.bow = boy.bowTo = boy.arm = boy.armTo = boy.hug = boy.sad = 0; boy.side = 'L'; boy.voice = null; if (M) poseBoy(true) }
export const armParts = () => { if (!M) build(); return M.count }
