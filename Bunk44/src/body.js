// A small body: world-aligned bones, two-bone limbs, hands that can be aimed. One skeleton moves cloth, face and neck.
// It never needs a scene of its own: commit() fills the 37 matrices the shader reads.
import { Vector3, Quaternion, Matrix4, Euler } from 'three'
const V = (x = 0, y = 0, z = 0) => new Vector3(x, y, z), Q = () => new Quaternion()
export function makeBody(list) {
  const names = list.map(b => b[0]), I = Object.fromEntries(names.map((n, i) => [n, i])), par = list.map(b => b[1]), rest = list.map(b => V(b[2], b[3], b[4]))
  const W = names.map(Q), P = rest.map(r => r.clone()), out = new Float32Array(names.length * 16)
  const t1 = V(), t2 = V(), t3 = V(), t4 = V(), q1 = Q(), q2 = Q(), m1 = new Matrix4(), e1 = new Euler(), len = (a, b) => rest[I[a]].distanceTo(rest[I[b]])
  const hand = {}, away = { L: false, R: false }
  for (const s of 'LR') {   // a hand's own axes at rest: along the fingers, towards the index finger, out of the palm
    const h = rest[I['hand' + s]], a = rest[I['idxa' + s]], b = rest[I['fina' + s]], f = a.clone().add(b).multiplyScalar(.5).sub(h).normalize(), l = a.clone().sub(b); l.addScaledVector(f, -l.dot(f)).normalize()
    const n = V().crossVectors(f, l), th = rest[I['thub' + s]].clone().sub(h); if (n.dot(th) < 0) n.negate(); const c = V().crossVectors(f, n).normalize(); hand[s] = { curl: c, x: c, f, n, inv: new Matrix4().makeBasis(c, f, n).transpose() }
  }
  const place = n => { const i = I[n], p = par[i]; if (p < 0) return P[i]; return P[i].copy(rest[i]).sub(rest[p]).applyQuaternion(W[p]).add(P[p]) }
  const set = (n, q) => { W[I[n]].copy(q); return place(n) }, follow = n => set(n, W[par[I[n]]])
  /** Turn a bone that rests along a so that it points along b, keeping the roll of what it hangs from. */
  const aim = (o, base, a, b) => { t3.copy(a).applyQuaternion(base); q2.setFromUnitVectors(t3, b); o.multiplyQuaternions(q2, base) }
  function limb(A, l1, l2, T, pole, mid) { t1.copy(T).sub(A); let d = t1.length(); const m = (l1 + l2) * .998; if (d > m) d = m; if (d < .05) d = .05; t1.normalize(); const x = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - x * x)); t2.copy(pole).addScaledVector(t1, -pole.dot(t1)).normalize(); mid.copy(A).addScaledVector(t1, x).addScaledVector(t2, h); return t4.copy(A).addScaledVector(t1, d) }
  const dir = {}; for (const s of 'LR') for (const [a, b] of [['thigh', 'shin'], ['shin', 'foot'], ['arm', 'fore'], ['fore', 'hand']]) dir[a + s] = rest[I[b + s]].clone().sub(rest[I[a + s]]).normalize()
  const K = V(), end = V(), legs = [len('thighL', 'shinL'), len('shinL', 'footL')], arms = [len('armL', 'foreL'), len('foreL', 'handL')]
  return {
    I, W, P, rest, out, away, place, set, follow, legs, arms,
    turn: (x = 0, y = 0, z = 0, order = 'YXZ') => Q().setFromEuler(e1.set(x, y, z, order)),
    leg(s, ankle, footQ, pole) { const A = place('thigh' + s); end.copy(limb(A, legs[0], legs[1], ankle, pole, K)); q1.copy(W[I.hips]).slerp(footQ, .5); aim(W[I['thigh' + s]], q1, dir['thigh' + s], t1.copy(K).sub(A).normalize()); place('shin' + s); aim(W[I['shin' + s]], q1, dir['shin' + s], t1.copy(end).sub(P[I['shin' + s]]).normalize()); set('foot' + s, footQ); follow('toe' + s) },
    /** roll: how far the forearm is turned about its own length to bring the hand round. */
    arm(s, wrist, pole) { const A = place('arm' + s); end.copy(limb(A, arms[0], arms[1], wrist, pole, K)); q1.copy(W[I['clav' + s]]); aim(W[I['arm' + s]], q1, dir['arm' + s], t1.copy(K).sub(A).normalize()); place('fore' + s); aim(W[I['fore' + s]], W[I['arm' + s]], dir['fore' + s], t1.copy(end).sub(P[I['fore' + s]]).normalize()); W[I['twist' + s]].copy(W[I['fore' + s]]); place('twist' + s); W[I['hand' + s]].copy(W[I['fore' + s]]); place('hand' + s) },
    /** Fingers along f, palm facing n. The twist bone takes half of the turn, so the wrist never wrings. */
    axes: s => hand[s],
    palm(s, f, n) { const ff = t1.copy(f).normalize(), nn = t2.copy(n).addScaledVector(ff, -n.dot(ff)).normalize(); m1.makeBasis(t3.crossVectors(ff, nn), ff, nn).multiply(hand[s].inv); W[I['hand' + s]].setFromRotationMatrix(m1); const a = W[I['fore' + s]], ax = t3.copy(dir['fore' + s]).applyQuaternion(a); q1.copy(W[I['hand' + s]]).multiply(q2.copy(a).invert()); const d = q1.x * ax.x + q1.y * ax.y + q1.z * ax.z; q2.set(ax.x * d, ax.y * d, ax.z * d, q1.w).normalize(); W[I['twist' + s]].copy(q1.identity().slerp(q2, .55)).multiply(a); place('hand' + s) },
    fingers(s, a, b, idx = a, thumb = .2) { const c = hand[s].curl, go = (n, p, an) => { q1.setFromAxisAngle(c, an); W[I[n + s]].multiplyQuaternions(W[I[p + s]], q1); place(n + s) }; go('idxa', 'hand', idx); go('idxb', 'idxa', idx === a ? b : idx * .7); go('fina', 'hand', a); go('finb', 'fina', b); go('thua', 'hand', thumb * .5); go('thub', 'thua', thumb) },
    commit() { for (let i = 0; i < names.length; i++) { const r = rest[i]; m1.makeRotationFromQuaternion(W[i]); const o = m1.elements; t1.copy(r).applyQuaternion(W[i]); o[12] = P[i].x - t1.x; o[13] = P[i].y - t1.y; o[14] = P[i].z - t1.z; out.set(o, i * 16) }
      // a forearm can step aside for a closer one: it thins to a stalk, and the hand is drawn in at the wrist
      for (const s of 'LR') if (away[s]) for (const n of names) if (n.endsWith(s) && !/^(clav|arm|eye|thigh|shin|foot|toe)/.test(n)) {
        const i = I[n], stalk = n === 'fore' + s || n === 'twist' + s, c = rest[I['fore' + s]], e = rest[I['hand' + s]], d = t1.copy(e).sub(c).normalize(), k = stalk ? .25 : 0, o = m1.fromArray(out, (stalk ? i : I['hand' + s]) * 16).elements, h = o.slice()
        const at = stalk ? c : e, col = [0, 1, 2].map(j => { const v = [0, 0, 0]; v[j] = k; const w = [d.x, d.y, d.z][j] * (stalk ? 1 - k : 0); return [v[0] + d.x * w, v[1] + d.y * w, v[2] + d.z * w] })
        for (let j = 0; j < 3; j++) for (let r = 0; r < 3; r++) out[i * 16 + j * 4 + r] = h[r] * col[j][0] + h[4 + r] * col[j][1] + h[8 + r] * col[j][2]
        const q = [at.x, at.y, at.z], z = [0, 1, 2].map(a => q[a] - (col[0][a] * q[0] + col[1][a] * q[1] + col[2][a] * q[2])); for (let r = 0; r < 3; r++) out[i * 16 + 12 + r] = h[r] * z[0] + h[4 + r] * z[1] + h[8 + r] * z[2] + h[12 + r]
      }
      return out }
  }
}
