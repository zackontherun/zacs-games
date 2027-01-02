// One right hand that reaches for whatever the player touches.
import { get } from './net'
import { Mesh, Vector3, Matrix4, Quaternion } from 'three'
import { gunzipSync } from 'fflate'
import { scene, cam, geometry, mat, tinted, obj } from './gfx'
import { rig } from './rig'
export const hand = { mesh: null, on: false, k: 0, pose: 'relax', from: 'relax', blend: 1, target: null, pos: new Vector3(0, .4, 1), q: new Quaternion(), tips: {}, tap: 0 }
let P, N, head
export async function loadHand() {
  let b = new Uint8Array(await (await get('assets/hand.bin.gz')).arrayBuffer()); if (b[0] === 31) b = gunzipSync(b); let buf = b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength), l = new DataView(buf).getUint32(0, true); head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, l)))
  let n = head.n, tri, o = 4 + l;tri = new Uint16Array(buf, o + Math.ceil(head.poses.length * n * 6 / 4) * 4 + n * 4, head.tri * 3); P = {}; N = {}
  head.poses.forEach((k, i) => {
    let q = new Int16Array(buf, o + i * n * 6, n * 3), p = new Float32Array(n * 3), m = new Float32Array(n * 3); for (let j = 0; j < n * 3; j++) p[j] = q[j] / 32767 * head.scale
    for (let t = 0; t < tri.length; t += 3) { let a = tri[t] * 3, b = tri[t + 1] * 3, c = tri[t + 2] * 3, ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2], vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], vz = p[c + 2] - p[a + 2], x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; for (let d of [a, b, c]) { m[d] += x; m[d + 1] += y; m[d + 2] += z } }
    for (let j = 0; j < n * 3; j += 3) { let h = Math.hypot(m[j], m[j + 1], m[j + 2]) || 1; m[j] /= h; m[j + 1] /= h; m[j + 2] /= h } P[k] = p; N[k] = m
  })
  let col = new Uint8Array(buf, o + Math.ceil(head.poses.length * n * 6 / 4) * 4, n * 4); [col, tri] = forearm(col, tri)
  n = col.length / 4; let g = geometry(P.relax.slice(), N.relax.slice(), new Float32Array(n * 2), col, tri)
  hand.mesh = new Mesh(g, mat({ vcol: true, live: 1, probe: [.12, .08, .3] })); hand.mesh.material.defines.HAND = 1; hand.mesh.frustumCulled = false; hand.mesh.visible = false; hand.tips = head.tips; scene.add(hand.mesh)
}
/** The scan stops above the wrist. Carry the open edge back towards the elbow so the arm always leaves the picture. */
function forearm(col, tri) {
  let n = col.length / 4, p = P.relax, weld = new Map(), id = new Int32Array(n), edges = new Map(), first = []
  for (let i = 0; i < n; i++) { let k = [0, 1, 2].map(a => Math.round(p[i * 3 + a] * 2e4)).join(); if (!weld.has(k)) weld.set(k, i); id[i] = weld.get(k) }
  for (let t = 0; t < tri.length; t += 3) for (let e = 0; e < 3; e++) { let a = tri[t + e], b = tri[t + (e + 1) % 3], k = id[a] < id[b] ? id[a] + '_' + id[b] : id[b] + '_' + id[a]; edges.has(k) ? edges.set(k, null) : edges.set(k, [a, b]) }
  let open = [...edges.values()].filter(Boolean), zmax = Math.max(...open.map(([a]) => p[a * 3 + 2])); open = open.filter(([a, b]) => p[a * 3 + 2] > zmax - .065 && p[b * 3 + 2] > zmax - .065)
  let ring = [...new Set(open.flat())], at = new Map(ring.map((v, i) => [v, i])), m = hand.ring = ring.length, steps = [[.10, 1.12], [.62, 1.7]], N2 = n + m * steps.length, I = [...tri]
  open.forEach(([a, b]) => { let r = [a, b], prev = v => v; steps.forEach((_, s) => { let q = v => n + s * m + at.get(v), pa = s ? n + (s - 1) * m + at.get(a) : a, pb = s ? n + (s - 1) * m + at.get(b) : b; I.push(pb, pa, q(a), pb, q(a), q(b)) }) })
  for (let k in P) { let a = new Float32Array(N2 * 3), b = new Float32Array(N2 * 3), c = [0, 0, 0]; a.set(P[k]); b.set(N[k]); for (let v of ring) for (let d = 0; d < 3; d++) c[d] += P[k][v * 3 + d] / m; steps.forEach(([z, w], s) => ring.forEach((v, i) => { let o = (n + s * m + i) * 3; for (let d = 0; d < 3; d++) { a[o + d] = c[d] + (P[k][v * 3 + d] - c[d]) * (d < 2 ? w : 0) + (d === 2 ? z : 0); b[o + d] = N[k][v * 3 + d] } })); P[k] = a; N[k] = b }
  let C2 = new Uint8Array(N2 * 4); C2.set(col); steps.forEach((_, s) => ring.forEach((v, i) => C2.set(col.subarray(v * 4, v * 4 + 4), (n + s * m + i) * 4))); return [C2, new Uint16Array(I)]
}
const X = new Vector3(), Y = new Vector3(), Z = new Vector3(), M = new Matrix4(), C = new Vector3(), T = new Vector3(), Q = new Quaternion(), S = new Vector3()
/** target(): { at: Vector3 point to touch, pose, tip: which part of the hand touches it, up: back-of-hand direction, arm: direction the forearm comes from } */
export function reach(target, pose, tip = 'i') { if (!hand.mesh) return; if (hand.pose !== pose) { snapshot(); hand.pose = pose; hand.blend = 0 } hand.target = target; hand.tip = tip; if (!hand.on && hand.k < .02) { hand.k = 0; hand.fresh = true } hand.on = true }
hand.gripPose = () => ({ p: P.grip, n: N.grip })
hand.poses = () => ({ P, N })
export const drop = () => { hand.on = false }
let A, An
function snapshot() { let g = hand.mesh.geometry; A = g.attributes.position.array.slice(); An = g.attributes.normal.array.slice() }
export function moveHand(dt) {
  let h = hand; if (!h.mesh) return; h.k += ((h.on ? 1 : 0) - h.k) * (1 - Math.exp(-dt * (h.on ? 11 : 8))); h.tap *= Math.exp(-dt * 14)
  if (h.blend < 1 && A) { h.blend = Math.min(1, h.blend + dt * 6.5); let g = h.mesh.geometry, p = g.attributes.position.array, n = g.attributes.normal.array, b = P[h.pose], c = N[h.pose], k = h.blend * h.blend * (3 - 2 * h.blend); for (let i = 0; i < p.length; i++) { p[i] = A[i] + (b[i] - A[i]) * k; n[i] = An[i] + (c[i] - An[i]) * k } g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true }
  h.mesh.visible = h.k > .015; if (!h.mesh.visible || !h.target) return
  let t = h.target(); C.copy(t.at)
  // the forearm always comes from the player's own right shoulder
  S.set(t.sx ?? .17, t.sy ?? -.40, t.sz ?? .10).applyMatrix4(cam.matrixWorld); if (t.arm) Z.copy(t.arm); else Z.copy(S).sub(C); Z.normalize()
  Y.copy(t.up || cam.up); Y.addScaledVector(Z, -Y.dot(Z)).normalize(); X.crossVectors(Y, Z); M.makeBasis(X, Y, Z); Q.setFromRotationMatrix(M)
  let tp = h.tips[h.pose][h.tip]; T.set(tp[0], tp[1], tp[2]).applyQuaternion(Q); C.sub(T)
  let e = 1 - h.k; C.addScaledVector(Z, e * .34 + h.tap * .035); C.y -= e * .16
  if (h.fresh) { h.pos.copy(C); h.q.copy(Q); h.fresh = false } let k = 1 - Math.exp(-dt * 26); h.pos.lerp(C, k); h.q.slerp(Q, k); h.mesh.position.copy(h.pos); h.mesh.quaternion.copy(h.q)
}

// Rahim reaches in from the other side. Leave Tan's hand on the receiver.
let intruder
export function switchHand(at) {
  if (!at) { if (intruder) intruder.visible = false; return }
  if (!intruder) {
    const g = hand.mesh.geometry.clone()
    g.attributes.position.array.set(P.point)
    g.attributes.normal.array.set(N.point)
    intruder = new Mesh(g, hand.mesh.material)
    intruder.frustumCulled = false
    scene.add(intruder)
  }
  intruder.visible = true
  Z.set(-1, .27, .43).normalize()
  Y.set(0, 1, .22); Y.addScaledVector(Z, -Y.dot(Z)).normalize()
  X.crossVectors(Y, Z)
  intruder.quaternion.setFromRotationMatrix(M.makeBasis(X, Y, Z))
  intruder.position.copy(at).sub(T.fromArray(hand.tips.point.i).applyQuaternion(intruder.quaternion))
}

// Tan's left hand, the same scan mirrored, for the thing his right hand is busy with.
let left
export function spareHand(at, pose = 'pinch', tip = 'i', turn = 0) {
  if (!at || !hand.mesh) { if (left) left.visible = false; return }
  if (!left) {
    const g = hand.mesh.geometry.clone(), ix = g.index.array
    for (let i = 0; i < ix.length; i += 3) { const a = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = a }
    left = new Mesh(g, hand.mesh.material); left.frustumCulled = false; scene.add(left)
  }
  left.layers.mask = hand.mesh.layers.mask
  if (left.pose !== pose) {
    left.pose = pose; const p = left.geometry.attributes.position, n = left.geometry.attributes.normal; p.array.set(P[pose]); n.array.set(N[pose])
    for (let i = 0; i < p.array.length; i += 3) { p.array[i] *= -1; n.array[i] *= -1 } p.needsUpdate = n.needsUpdate = true
  }
  left.visible = true; S.set(-.30, -.46, -.02).applyMatrix4(cam.matrixWorld); Z.copy(S).sub(at).normalize()
  Y.set(-Math.sin(turn), Math.cos(turn), .25).transformDirection(cam.matrixWorld); Y.addScaledVector(Z, -Y.dot(Z)).normalize(); X.crossVectors(Y, Z)
  left.quaternion.setFromRotationMatrix(M.makeBasis(X, Y, Z)); const t = hand.tips[pose][tip]; left.position.copy(at).sub(T.set(-t[0], t[1], t[2]).applyQuaternion(left.quaternion))
}

// Over Tan's mouth, from behind and to the left. k: 0 away, 1 clamped. slip: how far you have dragged it off.
const gags = []
let clamp_ = null
/** Round your wrist, and not letting go. from: where his elbow is. slip: 0 tight, 1 your hand is nearly out of it. */
export function clasp(from, slip = 0, t = 0, on = null) {
  if (!from) { if (clamp_) clamp_.visible = false; return }
  if (!clamp_) {
    const g = hand.mesh.geometry.clone(), m = mat({ vcol: true, live: 1, gain: 1.0, probe: [1, .55, .9] }); g.attributes.position.array.set(P.grip); g.attributes.normal.array.set(N.grip); m.defines.HUT = m.defines.HFIG = 1
    tinted(m, .50, .66, .62, .42); clamp_ = new Mesh(g, m); clamp_.frustumCulled = false; clamp_.layers.set(1); scene.add(clamp_)
  }
  const h = on || hand.mesh, shake = .0014 * Math.sin(t * 37); clamp_.visible = on ? true : h.visible
  h.updateMatrixWorld()   // where your hand is now, and not where it was drawn last
  // across the back of your wrist, his fingers down the far side of it
  C.set(-.002, .006, .030 - .075 * slip + shake).applyMatrix4(h.matrixWorld); const along = S.set(0, 0, 1).transformDirection(h.matrixWorld), up = T.set(0, 1, 0).transformDirection(h.matrixWorld).clone()
  Z.copy(from).sub(C); Z.addScaledVector(along, -.80 * Z.dot(along)).normalize(); Y.copy(up).addScaledVector(Z, -up.dot(Z)).normalize(); X.crossVectors(Y, Z); clamp_.quaternion.setFromRotationMatrix(M.makeBasis(X, Y, Z))
  clamp_.position.copy(C).sub(T.set(-.004, -.040, -.062).applyQuaternion(clamp_.quaternion))
}
export function gagHand(k, slip = 0, t = 0) {
  for (const g of gags) if (g) g.visible = false
  if (!k) return
  const out = cam.layers.isEnabled(1) ? 1 : 0; let gag = gags[out]   // one hand for the bunk, and one for the light at the hut
  if (!gag) {
    const g = hand.mesh.geometry.clone(), m = mat({ vcol: true, live: 1, gain: out ? .42 : 1.7, probe: [.55, .40, .55] }); g.attributes.position.array.set(P.grip); g.attributes.normal.array.set(N.grip)
    const c = g.attributes.prop.array; for (let i = 0; i < c.length; i += 4) if (c[i + 1] > 72) { const k = Math.min(1, (c[i + 1] - 72) / 20) * .8; c[i] += (88 - c[i]) * k; c[i + 1] += (54 - c[i + 1]) * k; c[i + 2] += (40 - c[i + 2]) * k }   // nails as dark as the rest of him
    if (out) { m.defines.HUT = m.defines.HFIG = 1; m.uniforms.probe.value.set(1, .55, .9) }
    tinted(m, ...(out ? [.62, .74, .80, .6] : [.80, .74, .72, .35])); gag = gags[out] = new Mesh(g, m); gag.frustumCulled = false; gag.layers.set(out); scene.add(gag)
  }
  gag.visible = true; const e = 1 - k, shake = .0016 * Math.sin(t * 31) + .0012 * Math.sin(t * 47)
  Z.set(-1, -.30 - .25 * slip, .05 + .5 * e).normalize().transformDirection(cam.matrixWorld); Y.set(.10, .42, -1).normalize().transformDirection(cam.matrixWorld); Y.addScaledVector(Z, -Y.dot(Z)).normalize(); X.crossVectors(Y, Z)
  gag.quaternion.setFromRotationMatrix(M.makeBasis(X, Y, Z)); C.set(.030 - .24 * e - .075 * slip + shake, -.047 - .10 * e - .030 * slip + shake, -.135 - .02 * slip).applyMatrix4(cam.matrixWorld)
  gag.position.copy(C).sub(T.fromArray(hand.tips.grip.m).applyQuaternion(gag.quaternion))
}
