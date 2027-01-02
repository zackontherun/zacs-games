// The one thing he never said aloud: two matches in Ravi's fist, and what is left of them in the bunk.
import { Mesh, Vector3, Matrix4 } from 'three'
import { scene, geometry, mat, tinted, U } from './gfx'
import { hand } from './hand'
const { PI, cos, sin, exp } = Math
const V3 = (x, y, z) => new Vector3(x, y, z)
export function tube([a, b], r, col, k = 6) {
  let p = [], n = [], c = [], I = []
  for (let [y, i0] of [[a[1], 0], [b[1], k]]) for (let i = 0; i < k; i++) { let t = i / k * 2 * PI; p.push(cos(t) * r, y, sin(t) * r); n.push(cos(t), 0, sin(t)); c.push(...col.map(v => (v / 255) ** 2 * 255), 255); if (!i0) { let j = (i + 1) % k; I.push(i, i + k, j, j, i + k, j + k) } }
  return new Mesh(geometry(new Float32Array(p), new Float32Array(n), new Float32Array(p.length / 3 * 2), new Uint8Array(c), new Uint16Array(I)), mat({ vcol: true, live: 1 }))
}
/** Under the range hut's lights instead of the bunk's. */
export const forHut = m => { m.defines.HUT = m.defines.HFIG = 1; m.needsUpdate = true; m.uniforms.probe.value.set(1, .55, .9) }
/** Foot at the origin, head up y. 45 mm: a long one. */
export function stick() { let s = tube([[0, 0, 0], [0, .042, 0]], .0011, [235, 205, 150]), h = tube([[0, .040, 0], [0, .0455, 0]], .0021, [190, 34, 20]); s.add(h); s.head = h; return s }
const both = m => { m.layers.enable(1); m.frustumCulled = false; return m }

// ---- his hand ---------------------------------------------------------------
/** A fist, offered. open: 0 to 1. pull: how far each match is out. bare: the whole forearm, for when no sleeve is there to hide the wrist. */
export const fist = { on: false, at: V3(0, 0, 0), arm: V3(0, 0, -1), up: V3(0, 1, 0), k: 0, open: 0, pull: [0, 0], show: [true, true], bare: false, along: null, pinch: false, lone: null, head: V3(0, 0, 0) }
let F, cuff, A, B, D, TIP, inHut, inBunk, two = [], loose = []
// Rolled cotton sleeve, centred on the mirrored forearm scan. The far end
// follows the arm under the blanket rather than ending at the scan boundary.
function sleeve() {
  const rings=[[.09,.025,.38],[.094,.041,.75],[.098,.046,1.15],[.106,.046,.95],
    [.108,.044,.65],[.116,.047,1.12],[.14,.05,.95],[.148,.047,.68],
    [.166,.051,1],[.198,.056,.94],[.215,.055,.7],[.235,.06,1],[.38,.067,.73]]
  const p=[],n=[],colors=[],indices=[],count=32
  rings.forEach(([z,r,light],j)=>{
    for(let i=0;i<count;i++){
      const a=i*2*PI/count, x=cos(a),y=sin(a)
      const fold=sin(5*a+14*z)*.003+cos(8*a-6*z)*.001
      p.push(.009+.16*(z-.09)+x*(r+fold),-.007-.06*(z-.09)+y*(r+fold),z+.003*sin(3*a))
      n.push(x,y,j<2?-.9:0)
      const k=light*(.94+fold*40)
      colors.push(20*k,24*k,14*k,255)
      if(j){ const u=j*count+i,v=j*count+(i+1)%count; indices.push(u-count,v-count,u,v-count,v,u) }
    }
  })
  const g=geometry(new Float32Array(p),new Float32Array(n),new Float32Array(p.length/3*2),new Uint8Array(colors),new Uint16Array(indices))
  return new Mesh(g,mat({vcol:true,live:1,gain:.39,probe:[.4,.55,.6]}))
}
export function buildMatches() {
  // the player's right hand, turned into Ravi's left: mirrored, darker, and cut off where his sleeve begins
  let { P, N } = hand.poses(), g = hand.mesh.geometry.clone(), c = g.attributes.prop.array = g.attributes.prop.array.slice(), I = g.index.array
  for (let i = 0; i < c.length; i += 4) { c[i] *= TONE[0]; c[i + 1] *= TONE[1]; c[i + 2] *= TONE[2] }
  for (let i = 0; i < I.length; i += 3) { let t = I[i]; I[i] = I[i + 1]; I[i + 1] = t }
  const flip = (a, cut) => {
    a = a.slice(); let x = 0, y = 0, n = 0; if (cut) for (let i = 0; i < a.length; i += 3) if (Math.abs(a[i + 2] - CUFF + .006) < .006) { x -= a[i]; y += a[i + 1]; n++ }
    for (let i = 0; i < a.length; i += 3) { a[i] = -a[i]; if (cut && a[i + 2] > CUFF) { const dx = a[i] - x / n, dy = a[i + 1] - y / n, r = Math.min(1, .02 / Math.hypot(dx, dy)); a[i + 2] = CUFF; a[i] = x / n + dx * r; a[i + 1] = y / n + dy * r } } return a
  }
  const short = a => { a = flip(a); const m = hand.ring * 3; a.copyWithin(a.length - m, a.length - 2 * m, a.length - m); return a }   // to just below the elbow
  A = [flip(P.fist, true), flip(N.fist), short(P.fist)]; B = [flip(P.relax, true), flip(N.relax), short(P.relax)]; D = [flip(P.pinch, true), flip(N.pinch), short(P.pinch)]; TIP = hand.tips.pinch.i.slice(); TIP[0] *= -1; g.attributes.position.array.set(A[0]); g.attributes.normal.array.set(A[1])
  inBunk = mat({ vcol: true, live: 1, gain: .62, probe: [.40, .55, .60] }); inHut = mat({ vcol: true, live: 1 }); forHut(inHut)
  tinted(inHut); tinted(inBunk); F = both(new Mesh(g, inHut)); F.visible = false; scene.add(F); cuff=sleeve(); F.add(cuff)
  for (let i = 0; i < 2; i++) { let s = both(stick()); both(s.head); s.visible = false; scene.add(s); two.push(s) }
  for (let i = 0; i < 2; i++) { let s = stick(); s.visible = false; s.frustumCulled = false; scene.add(s); loose.push(s) }
}
let was = -1
const TONE = [.37, .335, .32], CUFF = .045
const X = V3(), Y = V3(), Z = V3(), M = new Matrix4(), T = V3(), UP = V3(0, 1, 0)
export const HOLE = [[.040, -.026, -.047], [.040, -.012, -.050]], PALM = [.018, -.033, -.062]
export function stepFist(dt) {
  const bare = fist.bare || fist.whole; cuff.visible=!!fist.bare
  F.visible = fist.on || fist.k > .02; fist.k += ((fist.on ? 1 : 0) - fist.k) * (1 - exp(-dt * 5)); for (let s of two) s.visible = false; if (fist.lone && !F.visible) { const s = two[0]; s.visible = true; s.material = s.head.material = inHut; tinted(inHut, .62, .62, .62); s.position.copy(fist.lone.at); s.quaternion.setFromUnitVectors(UP, fist.lone.along); if (fist.lone.beside) { const o = two[1]; o.visible = true; o.material = o.head.material = inHut; o.position.copy(fist.lone.at).add(fist.lone.beside); o.quaternion.copy(s.quaternion) } } if (!F.visible) return; F.material = U.bare.value ? inHut : inBunk; inHut.uniforms.gain.value = fist.pinch ? .82 : 1; fist.cold ? tinted(inHut, .62, .66, .74, .75) : fist.dim ? tinted(inHut, .46, .50, .66) : fist.pinch ? tinted(inHut, .74, .70, .68) : tinted(inHut); for (let s of two) s.material = s.head.material = F.material; fist.hold?.()
  const C = fist.pinch ? D : B, now = fist.open + (bare ? 2 : 0) + (fist.pinch ? 4 : 0); if (now !== was) { was = now; let from = bare ? 2 : 0, p = F.geometry.attributes.position, n = F.geometry.attributes.normal, k = fist.open * fist.open * (3 - 2 * fist.open); for (let i = 0; i < p.array.length; i++) { p.array[i] = A[from][i] + (C[from][i] - A[from][i]) * k; n.array[i] = A[1][i] + (C[1][i] - A[1][i]) * k } p.needsUpdate = n.needsUpdate = true }
  Z.copy(fist.arm).normalize(); Y.copy(fist.up).addScaledVector(Z, -fist.up.dot(Z)).normalize(); X.crossVectors(Y, Z); M.makeBasis(X, Y, Z); F.quaternion.setFromRotationMatrix(M); F.position.copy(fist.at).addScaledVector(Z, fist.hold ? 0 : (1 - fist.k) * .30); F.updateMatrixWorld()
  two.forEach((s, i) => {
    if (!fist.show[i]) return; s.visible = true
    if (fist.open > .5) { s.position.copy(T.set(PALM[0], PALM[1] - .002, PALM[2] + (i ? -.0125 : .001))).applyMatrix4(F.matrixWorld); if (fist.pinch) { s.position.copy(T.set(...TIP)).applyMatrix4(F.matrixWorld); s.quaternion.setFromUnitVectors(UP, fist.along); s.position.addScaledVector(fist.along, -.004); fist.head.copy(s.position).addScaledVector(fist.along, .0455); return }
      s.quaternion.setFromUnitVectors(UP, T.set(-.9, 0, -.42).normalize().transformDirection(F.matrixWorld)); return }
    let d = T.set(1, (fist.hold ? .48 : .10) * (i ? 1 : -1), -.12).normalize().transformDirection(F.matrixWorld).clone(); s.quaternion.setFromUnitVectors(UP, d); s.position.copy(T.set(...HOLE[i])).applyMatrix4(F.matrixWorld).addScaledVector(d, -.030 + .016 + (fist.hold && !i ? .009 : 0) + .034 * fist.pull[i])
  })
}
/** Where the head of match i is, for the player's fingers. */
export const footOf = i => two[i].position.clone()
export const wayOf = i => T.set(0, 1, 0).applyQuaternion(two[i].quaternion).clone()
export const headOf = i => two[i].head.localToWorld(T.set(0, .042, 0)).clone()

// ---- on the desk, and under the door --------------------------------------------
export const DESK = [1.585, .7735, .545]
const lie = (s, x, y, z, a) => { s.visible = true; s.position.set(x, y, z); s.quaternion.setFromUnitVectors(UP, T.set(sin(a), 0, cos(a))) }
export function lay(where) {   // '', 'desk', 'held'
  for (let s of loose) s.visible = false; if (where === 'desk') lie(loose[0], ...DESK, 2.2)
}
export function carry(at, dir) { let s = loose[0]; s.visible = true; s.position.copy(at); s.quaternion.setFromUnitVectors(UP, T.copy(dir).normalize()) }
/** Slides n matches along the floor between two depths. k runs from 0 to 1. */
export function slide(n, z0, z1, k, spread = 0) { for (let i = 0; i < 2; i++) { let s = loose[i]; s.visible = i < n; if (i < n) lie(s, -.022 + (n > 1 ? (i ? .020 : -.018) : 0), .0016, z0 + (z1 - z0) * k, 1.35 + (i ? .30 : -.16) * (n > 1 ? 1 : .3) + spread * k) } }
