// Things in the bunk that move: book, dial, cord, doors, torch, sky, clock, visitors.
import { Mesh, MeshBasicMaterial, CanvasTexture, Group, Vector3, Quaternion, Matrix4, Raycaster, Vector2 } from 'three'
import { scene, cam, U, obj, pics, mat, skyMat, flatMat, quad, geometry, place, canvas } from './gfx'
import * as paper from './paper'
import { clamp, smooth, mix, rig } from './rig'
import { saved } from './state'
import { hand } from './hand'
const { sin, cos, PI, abs, min, max, exp, atan2, hypot } = Math
export const V = (x, y, z) => new Vector3(x, y, z)
export const W = { L: { lamp: 0, corr: 1, moon: .9, tube: 0, spill: 0, amb: 1 }, T: { lamp: 0, corr: 1, moon: .9, tube: 0, spill: 0, amb: 1 }, bolt: 0, door: 0, doorTo: 0, handle: 0, lockRavi: 0, lockRaviTo: 0, lockLee: 0, lockLeeTo: 0, fan: 1, fanV: 1, recv: 0, held: false, dial: 0, ring: 0, dawn: 0, torch: false, minutes: 118, rattle: 0, flicker: 0, expo: 1 }
export const pic = {}
const TINT = { lamp: [1, .70, .42], corr: [.80, 1, .76], moon: [.42, .60, 1], tube: [.88, 1, .90], spill: [.86, 1, .80] }
export const book = { x: 1.40, z: .475, w: .236, h: .32, y: .766, sheets: [], top: 0 }
function picture(name, tex, probe, live = 1, out = false) { let p = pics[name], m = new Mesh(quad(p.w, p.h), mat({ tex: paper.tex(tex), pic: true, live, probe, out })); place(m, p); if (name === 'p_dial') m.translateZ(.0032); scene.add(m); pic[name] = m; return m }
/** Somebody tears the page off every morning. */
const DAYS = { fri: ['30', 'FRIDAY', '七月十七', 'AUGUST 1996'], sat: ['31', 'SATURDAY', '七月十八', 'AUGUST 1996'], mon: ['2', 'MONDAY', '七月二十', 'SEPTEMBER 1996'] }
let today = 'fri'
export function day(k) { const t = pic.p_calendar?.material.uniforms.tCol.value; if (!t || k === today) return; today = k; t.image = paper.art.p_calendar(DAYS[k]); t.needsUpdate = true }
class Sheet {
  constructor(tex, i, stiff) {
    let n = stiff ? 2 : 22; this.n = n; this.stiff = stiff; this.i = i; this.f = 0; this.to = 0; this.canvas = tex; this.tex = paper.tex(tex); this.mesh = new Mesh(quad(book.w * (stiff ? 1.04 : 1), book.h * (stiff ? 1.03 : 1), 1, n), mat({ tex: this.tex, pic: true, live: 1, probe: [.10, .02, .5] })); this.mesh.material.uniforms.pic.value = stiff ? 2 : 1
    this.mesh.position.set(book.x, book.y + .013 - i * .0012, book.z - book.h / 2); this.mesh.frustumCulled = false; scene.add(this.mesh); this.bend()
  }
  bend() {   // hinge at the far edge; the near edge lifts first and rolls over the top
    let a = this.mesh.geometry.attributes, h = book.h * (this.stiff ? 1.03 : 1), y = 0, z = 0, n = this.n, ds = h / n, w = book.w / 2 * (this.stiff ? 1.04 : 1), lift = this.stiff ? 0 : .012 * (this.l || 0)
    for (let j = 0; j <= n; j++) {
      let s = j / n, ph = this.stiff ? this.f * PI * .985 : PI * .985 * smooth(clamp(this.f * 1.7 - .7 * (1 - s))) + lift * s * s * 3
      for (let k = 0; k < 2; k++) { a.position.setXYZ(j * 2 + k, k ? w : -w, y + this.f * (this.i * .0024), z); a.normal.setXYZ(j * 2 + k, 0, cos(ph), -sin(ph)) } y += sin(ph) * ds; z += cos(ph) * ds
    } a.position.needsUpdate = a.normal.needsUpdate = true
  }
  step(dt) { let l = this.f < .02 && book.top === this.i ? 1 : 0; if (l !== (this.l || 0)) { this.l = abs(l - (this.l || 0)) < .02 ? l : (this.l || 0) + (l - (this.l || 0)) * (1 - exp(-dt * 9)); this.bend() } if (this.f === this.to && !this.held) return; this.f = this.held ? this.f + (this.to - this.f) * (1 - exp(-dt * 30)) : abs(this.to - this.f) < .004 ? this.to : this.f + (this.to - this.f) * (1 - exp(-dt * 7.5)); this.bend() }
}
export const pagePoint = (u, v, up = .002) => V(book.x + (u - .5) * book.w, book.y + .013 + up, book.z - book.h / 2 + v * book.h)
let wheel, cord, clockH, clockM, pencil, left, stop_, shade, tracks
/** Four marks in one row: left boot, right boot, bare foot, the smear of a leg that will not carry him. */
function prints() {
  let c = document.createElement('canvas'); c.width = 512; c.height = 256; let g = c.getContext('2d'), s = 5, R = () => (s = s * 16807 % 2147483647) / 2147483647, e = (x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); g.fill() }
  g.fillStyle = 'rgba(8,6,4,.80)'; for (let k of [0, 1]) { let x = 64 + k * 128, m = k ? -1 : 1; e(x + 3 * m, 76, 31, 50, .06 * m); g.fillRect(x - 21, 104, 42, 44); e(x, 192, 25, 34) } g.globalCompositeOperation = 'destination-out'; g.fillStyle = 'rgba(0,0,0,.75)'; for (let k of [0, 1]) for (let y = 38; y < 222; y += 15) if (y < 126 || y > 164) g.fillRect(k * 128 + 26, y, 76, 5); g.clearRect(0, 146, 256, 14); g.globalCompositeOperation = 'source-over'
  g.fillStyle = 'rgba(8,6,4,.66)'; e(322, 96, 25, 40, .1); e(316, 190, 20, 28); g.fillRect(304, 110, 18, 70); [[298, 44, 11], [318, 36, 8], [333, 40, 7], [345, 50, 6.5], [354, 62, 6]].forEach(([x, y, r]) => e(x, y, r, r * 1.2))
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(8,6,4,${.05 + R() * .14})`; g.fillRect(400 + R() * 78, R() * 60, 4 + R() * 16, 120 + R() * 130) }
  g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(0,0,0,${R() * .6})`; e(R() * 512, R() * 256, 1 + R() * 3, 1 + R() * 3) } return c
}
/** marks: [kind, x, z, heading, length]. Heading 0 points at the bunks, PI/2 towards our end. */
export function track(marks) {
  let p = [], n = [], u = [], I = []; marks.forEach(([k, x, z, a, l = .30], i) => { let w = k === 3 ? .20 : .125, c = cos(a), s = sin(a); for (let [e, f] of [[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]]) { let ex = e * w, fz = f * l; p.push(x - ex * c + fz * s, .003 + i * .00002, z + ex * s + fz * c); n.push(0, 1, 0); u.push((k + .5 + e * .98) / 4, .5 + f) } I.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3) })
  tracks.geometry.dispose(); tracks.geometry = geometry(new Float32Array(p), new Float32Array(n), new Float32Array(u), null, new Uint16Array(I)); tracks.visible = marks.length > 0
}
/** The corridor light is behind whoever stands there, so his shadow falls towards the door. */
function shadow() {
  let c = document.createElement('canvas'); c.width = c.height = 128; let g = c.getContext('2d'), blob = (x, y, r, a) => { let k = g.createRadialGradient(x, y, 0, x, y, r); k.addColorStop(0, `rgba(0,0,0,${a})`); k.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = k; g.fillRect(0, 0, 128, 128) }
  blob(64, 78, 58, .55); blob(50, 38, 20, .8); blob(78, 38, 20, .8); blob(64, 56, 34, .45)
  let m = new Mesh(quad(.78, 1.05), new MeshBasicMaterial({ map: new CanvasTexture(c), transparent: true, depthWrite: false })); m.rotation.x = -PI / 2; m.visible = false; scene.add(m); return m
}
export function build() {
  let sky = new Mesh(quad(34, 14), skyMat(1)); sky.position.set(0, 3, 13); sky.rotation.y = PI; scene.add(sky); let s2 = new Mesh(quad(150, 40), skyMat(-1)); s2.position.set(0, 3, -7); scene.add(s2)
  picture('p_orders', paper.art.p_orders(), [.35, .08, .4]); picture('p_card', paper.art.p_card(), [.25, .05, .4]); picture('p_calendar', paper.art.p_calendar(), [.3, .1, .4]); picture('p_44', paper.art.p_44(), [.05, .15, .4])
  picture('p_nameRavi', paper.art.p_nameRavi(), [.12, .2, .4]); picture('p_nameLee', paper.art.p_nameLee(), [.12, .2, .4]); picture('p_bunk1', paper.art.p_bunk1(), [.05, .25, .4]); picture('p_bunk2', paper.art.p_bunk2(), [.05, .25, .4]); picture('p_torch', paper.art.p_torch(), [.2, .05, .4]); picture('p_cig', paper.art.p_cig(), [.02, .1, .2])
  picture('p_clock', paper.clockFace(), [.6, .2, .5]); picture('p_note', paper.art.p_note(), [.1, .1, .2]); picture('p_birthday', paper.art.p_birthday(), [.02, .08, .15]); picture('p_photo', paper.photo(), [.1, .1, .2])
  if (pics.p_bag) { picture('p_bag', paper.art.p_bag(), [.05, .15, .5]); obj.kitbag.attach(pic.p_bag); pic.p_bag.rotateZ(PI); W.bagY = obj.kitbag.position.y }
  // clock hands
  let bar = (w, h, z) => { let g = quad(w, h); g.translate(0, h * .42, 0); let m = new Mesh(g, flatMat('void main(){o=vec4(grade(vec3(.004)),1.);}')); m.position.set(.2, 2.79, .0445 + z); scene.add(m); return m }; clockH = bar(.010, .058, 0); clockM = bar(.007, .086, .0006)
  // locker doors carry their notes, the room door carries its bolt
  let own = (m, d, x, y) => { obj[d].attach(m); m.position.set(x, y, -.0112); m.rotation.set(0, PI, 0) }; own(pic.p_note, 'lockRavi', -.155, .47); own(pic.p_photo, 'lockRavi', -.125, .28); obj.lockRavi.attach(pic.p_nameRavi) ; obj.lockLee.attach(pic.p_nameLee)
  pic.p_nameRavi.position.set(-.138, .63, .0092); pic.p_nameLee.position.set(-.138, .63, .0092)
  obj.door.attach(obj.bolt); obj.door.attach(obj.handle); obj.door.attach(pic.p_44); obj.torch.attach(pic.p_torch); W.boltX = obj.bolt.position.x
  // phone dial
  let d = picture('p_dial', paper.blankPlate(), [.2, .04, .4]); wheel = new Mesh(quad(.114, .114), mat({ tex: paper.tex(paper.dialWheel()), pic: true, live: 1, probe: [.2, .04, .4] })); wheel.position.z = .0022; d.add(wheel); stop_ = new Mesh(quad(.030, .006), mat({ tex: paper.tex(paper.metal()), pic: true, live: 1 })); stop_.position.set(cos(-.24) * .048, sin(-.24) * .048, .0034); stop_.rotation.z = -.24; d.add(stop_); wheel.visible = stop_.visible = false
  cord = new Mesh(coil(), flatMat('void main(){vec3 n=normalize(N),l=normalize(lampAt-P),v=normalize(eye-P);float d=max(0.,dot(n,l)),s=pow(max(0.,dot(n,normalize(l+v))),30.);float r=length(lampAt-P);o=vec4(grade(lamp*(d*.012+s*.12)/(r*r+.05)+corr*.006+tube*.02+vec3(.0015)),1.);}')); cord.frustumCulled = false; scene.add(cord)
  // strength book: board, block of older sheets, cover
  let board = new Mesh(boxGeo(book.w * 1.04, .012, book.h * 1.03), mat({ tex: paper.tex(paper.edge()), pic: true, live: 1, probe: [.1, .02, .5] })); board.position.set(book.x, book.y + .0002, book.z); scene.add(board); book.board = board
  pencil = new Group(); let pm = new Mesh(pencilGeo(), mat({ vcol: true, live: 1 })); pencil.add(pm); pencil.visible = false; scene.add(pencil)
  let g = hand.mesh.geometry.clone(), src = hand.gripPose(), p = g.attributes.position.array, n = g.attributes.normal.array; for (let i = 0; i < p.length; i += 3) { p[i] = -src.p[i]; p[i + 1] = src.p[i + 1]; p[i + 2] = src.p[i + 2]; n[i] = -src.n[i]; n[i + 1] = src.n[i + 1]; n[i + 2] = src.n[i + 2] }
  let ix = g.index.array; for (let i = 0; i < ix.length; i += 3) { let a = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = a }   // a mirrored hand must have its triangles turned round too
  left = new Mesh(g, mat({ vcol: true, live: 1, probe: [.11, .07, .24] })); left.material.defines.HAND = 1; left.frustumCulled = false; left.visible = false; scene.add(left); W.leftHand = left
    for (let n of [42, 43, 44]) for (let k of ['p_out', 'p_str']) { let m = picture(k + n, paper.art[k + n](), n === 44 ? [.30, .01, 0] : n === 43 ? [.01, .34, .01] : [0, .01, .34], 1, true); if (k + n === 'p_out44') obj.door.attach(m) }
  tracks = new Mesh(quad(.01, .01), new MeshBasicMaterial({ map: new CanvasTexture(prints()), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); tracks.frustumCulled = false; tracks.visible = false; scene.add(tracks); obj.strayboot.visible = false
  W.home = { recv: { p: obj.receiver.position.clone(), q: obj.receiver.quaternion.clone() }, torch: { p: obj.torch.position.clone(), q: obj.torch.quaternion.clone() } }
  for (let k of ['ravishape', 'ravioff', 'fig_it', 'fig_ravi']) obj[k].visible = false
  pic.p_birthday.visible = false
  shade = shadow()
}
export function pages(list) { for (let s of book.sheets) { scene.remove(s.mesh); s.mesh.geometry.dispose(); s.tex.dispose() } book.top = 0; book.sheets = [new Sheet(paper.cover(), 0, true), ...list.map((c, i) => new Sheet(c, i + 1))]; book.top = 0 }
export function flip(d) { let b = book, n = b.sheets.length - 1; if (d > 0 && b.top < n) { b.sheets[b.top].to = 1; b.top++; return true } if (d < 0 && b.top > 1) { b.top--; b.sheets[b.top].to = 0; return true } return false }
export function closeBook() { for (let s of book.sheets) s.to = 0; book.top = 0 }
function boxGeo(w, h, d) { let g = quad(1, 1), p = [], n = [], u = [], I = [], F = [[[0, 0, d / 2], [w, 0, 0], [0, h, 0], [0, 0, 1]], [[0, h / 2, 0], [w, 0, 0], [0, 0, -d], [0, 1, 0]], [[-w / 2, 0, 0], [0, 0, d], [0, h, 0], [-1, 0, 0]], [[w / 2, 0, 0], [0, 0, -d], [0, h, 0], [1, 0, 0]]]; F.forEach(([c, a, b, m], i) => { for (let [s, t] of [[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]]) { p.push(c[0] + a[0] * s + b[0] * t, c[1] + a[1] * s + b[1] * t, c[2] + a[2] * s + b[2] * t); n.push(...m); u.push(s + .5, t + .5) } I.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3) }); return geometry(new Float32Array(p), new Float32Array(n), new Float32Array(u), new Uint8Array(p.length / 3 * 4).fill(255), new Uint16Array(I)) }
function pencilGeo() {   // tip at the origin, body along +y
  let R = [[0, 0, [20, 18, 18]], [.0008, .003, [20, 18, 18]], [.0036, .017, [190, 140, 80]], [.0037, .0171, [170, 96, 14]], [.0037, .148, [170, 96, 14]], [.0040, .1481, [150, 140, 120]], [.0040, .158, [150, 140, 120]], [.0036, .1581, [170, 70, 66]], [.0034, .168, [180, 80, 74]], [0, .1695, [180, 80, 74]]], p = [], n = [], c = [], I = [], k = 8
  R.forEach(([r, y, q], j) => { for (let i = 0; i < k; i++) { let a = i / k * 2 * PI; p.push(r * cos(a), y, r * sin(a)); n.push(cos(a), 0, sin(a)); c.push(...q.map(x => (x / 255) ** 2 * 255), 255); if (j) { let a0 = (j - 1) * k + i, b0 = (j - 1) * k + (i + 1) % k; I.push(a0, a0 + k, b0, b0, a0 + k, b0 + k) } } }); return geometry(new Float32Array(p), new Float32Array(n), new Float32Array(p.length / 3 * 2), new Uint8Array(c), new Uint16Array(I))
}
const CN = 300, CR = 5
function coil() { let I = []; for (let i = 0; i < CN - 1; i++) for (let k = 0; k < CR; k++) { let a = i * CR + k, b = i * CR + (k + 1) % CR; I.push(a, a + CR, b, b, a + CR, b + CR) } return geometry(new Float32Array(CN * CR * 3), new Float32Array(CN * CR * 3), new Float32Array(CN * CR * 2), new Uint8Array(CN * CR * 4), new Uint16Array(I)) }
const ca = V(), cb = V(), cm = V(), c0 = V(), c1 = V(), cc = V(), ct = V(), cu = V(), cv = V(), cn = V()
function stretch() {
  ca.set(1.625 + .235 * smooth(W.recv), .778, .19 + .05 * W.recv); cb.set(-.098, -.03, 0).applyQuaternion(obj.receiver.quaternion).add(obj.receiver.position); let d = ca.distanceTo(cb); cm.addVectors(ca, cb).multiplyScalar(.5); cm.y -= max(.02, .42 - d * .5); cm.z -= .02; cm.x -= .16 - .26 * W.recv
  let p = cord.geometry.attributes.position, n = cord.geometry.attributes.normal, bez = (u, o) => o.set(0, 0, 0).addScaledVector(ca, (1 - u) * (1 - u)).addScaledVector(cm, 2 * u * (1 - u)).addScaledVector(cb, u * u), r = .0068, turns = 40
  for (let i = 0; i < CN; i++) {
    let u = i / (CN - 1); bez(u, c0); bez(min(1, u + .01), c1); ct.subVectors(c1, bez(max(0, u - .01), cc)).normalize(); cu.set(0, 0, 1).cross(ct).normalize(); cv.crossVectors(ct, cu); let a = u * turns * 2 * PI, q = r * smooth(u * 14) * smooth((1 - u) * 14); c0.y = max(c0.y, .7725)
    cc.copy(c0).addScaledVector(cu, cos(a) * q).addScaledVector(cv, sin(a) * q); for (let k = 0; k < CR; k++) { let b = k / CR * 2 * PI; cn.set(0, 0, 0).addScaledVector(cu, cos(a) * cos(b)).addScaledVector(cv, sin(a) * cos(b)).addScaledVector(ct, sin(b)); p.setXYZ(i * CR + k, cc.x + cn.x * .0021, cc.y + cn.y * .0021, cc.z + cn.z * .0021); n.setXYZ(i * CR + k, cn.x, cn.y, cn.z) }
  } p.needsUpdate = n.needsUpdate = true
}
const tq = new Quaternion(), tp = V(), m4 = new Matrix4(), bx = V(), by = V(), bz = V()
const frame = (q, x, y, z) => { bx.copy(x).normalize(); by.copy(y).addScaledVector(bx, -y.dot(bx)).normalize(); bz.crossVectors(bx, by); return q.setFromRotationMatrix(m4.makeBasis(bx, by, bz)) }
export const fig = { it: { on: false, x: 0, z: -1, yaw: 0 }, ravi: { on: false, x: 0, z: -1, yaw: 0 } }
let time = 0
/** For tests: a night that has already been going on for a while. */
export const skew = s => { time += s }
/** Lightning and bad tubes, as the player asked for them. Gentle: one slow swell for a whole strike, and nothing that flickers. */
const soft = { hold: 0, k: 0, tube: 1 }
function storm(dt) {
  const raw = W.flash || 0; W.flash = raw * exp(-dt * 7); soft.hold = max(raw, soft.hold * exp(-dt * 1.9))
  const to = min(soft.hold, 1.4) * .34; soft.k += (to - soft.k) * (1 - exp(-dt * (to > soft.k ? 5 : 2))); soft.tube += ((W.tubeF ?? 1) - soft.tube) * (1 - exp(-dt * 3))
  return U.flash.value = saved.sway ? raw : soft.k
}
export function update(dt, t) {
  time += dt; U.time.value = time
  for (let k in W.L) W.L[k] += (W.T[k] - W.L[k]) * (1 - exp(-dt * (k === 'spill' ? 9 : 5)))
  let L = W.L, hum = 1 - .05 * (sin(time * 31) > .93 ? 1 : 0) - .02 * sin(time * 7.3), f = W.flicker > 0 ? !saved.sway ? .6 : (sin(time * 43) + sin(time * 71) > .1 ? 1 : .12) : 1; W.flicker = max(0, W.flicker - dt)
  U.lamp.value.set(...TINT.lamp).multiplyScalar(L.lamp * (1 + .012 * sin(time * 13)) * f); U.corr.value.set(...TINT.corr).lerp(tp.set(1, .80, .58), W.dawn).multiplyScalar(L.corr * hum * (W.corrF ?? 1) * (W.dip > 0 ? .03 : 1)); W.dip = max(0, (W.dip || 0) - dt); let fl = storm(dt); U.moon.value.set(...TINT.moon).lerp(tp.set(1, .93, .82), W.dawn).multiplyScalar(L.moon + fl * (W.hut ? .25 : 5)); U.tube.value.set(...TINT.tube).multiplyScalar(L.tube * (saved.sway ? W.tubeF ?? 1 : soft.tube)); U.spill.value.set(...TINT.spill).multiplyScalar(L.spill * hum)
  U.amb.value.set(.010, .013, .019).multiplyScalar(L.amb).addScaledVector(U.moon.value, .012); U.dawn.value = W.dawn; U.away.value.set(max(0, L.corr) * hum * (W.midF ?? 1) * (W.dip > 0 ? .03 : 1), max(0, L.corr) * hum * (W.farF ?? 1) * (W.dip > 0 ? .03 : 1), smooth(abs(W.door) / 1.2)); U.gap.value = L.corr * .95 * hum * (1 - smooth(W.door * 3));
  // the eye opens up away from the lamp
  let fx = -sin(cam.rotation.y) * cos(cam.rotation.x), fz = -cos(cam.rotation.y) * cos(cam.rotation.x), dx = 1.35 - cam.position.x, dz = .25 - cam.position.z, dl = hypot(dx, dz), see = smooth(((fx * dx + fz * dz) / dl - .35) / .5) * smooth((3.2 - dl) / 2) * min(1, L.lamp); see = max(see, smooth(-cam.rotation.x * 1.4 - .5) * (dl < 1 ? 1 : 0), min(1, L.tube), min(1, L.spill * 1.4) * (rig.at === 'open' ? .85 : .7), W.torch && W.torchOn ? .55 : 0)
  if (cam.position.z < -.1) see = .30 + .55 * min(1, cam.position.x > -3.6 ? W.corrF ?? 1 : cam.position.x > -9 ? W.midF ?? 1 : W.farF ?? 1)   // outside, the tubes set the eye
  let want = W.hut ? W.hut * W.expo : W.expo * mix(4.1, 1.0, see) * (!W.torch && ['lockRavi', 'lockLee', 'low'].includes(rig.at) ? 1.7 : 1); U.expo.value += (want - U.expo.value) * (1 - exp(-dt * (want < U.expo.value ? 4 : 1.3)))
  // doors and hardware
  W.door += (W.doorTo - W.door) * (1 - exp(-dt * 3.4)); W.rattle *= exp(-dt * 7); if (obj.door.material?.uniforms) obj.door.material.uniforms.gain.value = mix(1, .26, smooth(abs(W.door) / 1.2)); obj.door.rotation.y = W.door + W.rattle * .012 * sin(time * 58); obj.bolt.position.x = W.boltX + W.bolt * .083 + W.rattle * .002 * sin(time * 77); obj.bolt.rotation.x = -W.boltTurn || 0; obj.handle.rotation.z = -W.handle * .62 - W.rattle * .03 * sin(time * 49)
  for (let k of ['lockRavi', 'lockLee']) { W[k] += (W[k + 'To'] - W[k]) * (1 - exp(-dt * 5)); obj[k].rotation.y = W[k] }
  W.fanV += (W.fan - W.fanV) * (1 - exp(-dt * .7)); W.fanA = (W.fanA || 0) + dt * 4.4 * W.fanV; obj.fan0.rotation.y = W.fanA; obj.fan1.rotation.y = -W.fanA * .93 + 1
  // receiver: cradle or ear
  let h = W.home.recv, r = obj.receiver; W.recv += ((W.held ? 1 : 0) - W.recv) * (1 - exp(-dt * 7)); let k = smooth(W.recv), wide = cam.aspect > 1; W.outK = (W.outK || 0) + ((W.held && W.out ? 1 : 0) - (W.outK || 0)) * (1 - exp(-dt * 5)); const ou = smooth(W.outK)   // held out, for somebody else to listen
  // held to the right ear: only the mouthpiece shows, low at the edge of what he can see
  let aside = rig.at === 'dial' ? .022 : 0; tp.set(((wide ? .130 : .081) + aside) * (1 - ou) + .035 * ou, (-.061 - aside) * (1 - ou) - .135 * ou, -.128 * (1 - ou) - .40 * ou).applyMatrix4(cam.matrixWorld); frame(tq, bx.set(-.20, -.62, -.74).transformDirection(cam.matrixWorld).clone(), by.set(.85, -.42, .10).transformDirection(cam.matrixWorld).clone())
  r.position.lerpVectors(h.p, tp, k); r.position.y += sin(k * PI) * .05; r.quaternion.slerpQuaternions(h.q, tq, k); if (W.ring && !W.held) { r.position.y += abs(sin(time * 95)) * .0016 * W.ring; r.rotation.z += sin(time * 88) * .006 * W.ring } r.material.uniforms.live.value = k; r.material.uniforms.probe.value.set(.15, .08, .3)
  if (W.lent && !W.held) { k = smooth(W.lent); r.position.lerpVectors(h.p, W.lentAt.p, k); r.position.y += sin(k * PI) * .05; r.quaternion.slerpQuaternions(h.q, frame(tq, W.lentAt.m, W.lentAt.o), k); r.material.uniforms.live.value = k }   // somebody else has it
  // turned away from the desk, the cord would hang across his whole face
  if (W.held) { const f = tp.set(0, 0, -1).transformDirection(cam.matrixWorld); cord.visible = (1.72 - cam.position.x) * f.x + (.87 - cam.position.y) * f.y + (.26 - cam.position.z) * f.z > .62 * hypot(1.72 - cam.position.x, .87 - cam.position.y, .26 - cam.position.z) } else cord.visible = true
  if (k > .002 || W.ring || !cord.done) { stretch(); cord.done = k <= .002 && !W.ring }
  pic.p_dial.material.uniforms.live.value = 1; wheel.rotation.z = -W.dial
  for (let s of book.sheets) s.step(dt)
  clockM.rotation.z = -W.minutes / 60 * 2 * PI; clockH.rotation.z = -W.minutes / 720 * 2 * PI
  // torch in the left hand
  let o = obj.torch, th = W.home.torch; W.torchK = (W.torchK || 0) + ((W.torch ? 1 : 0) - (W.torchK || 0)) * (1 - exp(-dt * 6)); let tk = smooth(W.torchK); W.low = (W.low || 0) + ((['desk', 'book', 'dial', 'gap'].includes(rig.at) || W.stow ? 1 : 0) - (W.low || 0)) * (1 - exp(-dt * 5)); tp.set((wide ? -.21 : -.098) - .06 * W.low, -.158 - .17 * W.low + .01 * sin(time * 1.4), -.335).applyMatrix4(cam.matrixWorld); let to = by.set(.02, .10, -1).transformDirection(cam.matrixWorld).clone(); W.pointK = (W.pointK || 0) + ((W.point ? 1 : 0) - (W.pointK || 0)) * (1 - exp(-dt * 3))
  if (W.point) (W.pointAt ||= W.point.clone()).lerp(W.point, 1 - exp(-dt * 5)); if (W.pointK > .002 && W.pointAt) { const q = W.pointAt.clone().sub(tp).normalize(); to.lerp(q, W.pointK * smooth((to.dot(q) - .55) / .3)).normalize() }   // he holds it on Ravi, until he looks away
  W.aim ||= to.clone(); W.aim.lerp(to, 1 - exp(-dt * 9)).normalize()
  bz.copy(W.aim); bx.set(0, 1, 0).cross(bz).normalize(); by.crossVectors(bz, bx); tq.setFromRotationMatrix(m4.makeBasis(bx, by, bz)); if (tk > .001) { let q0 = W.torchFix ||= torchFix(); tq.multiply(q0); o.position.lerpVectors(th.p, tp, tk); o.quaternion.slerpQuaternions(th.q, tq, tk) } o.material.uniforms.live.value = tk; o.material.uniforms.probe.value.set(.04, .03, .12)
  U.torch.value += ((W.torch && W.torchOn ? 1.25 * (1 - .75 * W.low) : 0) * (W.torchF ?? 1) - U.torch.value) * (1 - exp(-dt * 22)); if (W.torchSelf && !W.torch) { U.torch.value += (.9 * (W.torchF ?? 1) - U.torch.value) * (1 - exp(-dt * 30)); U.torchAt.value.set(1.93, .83, .60); U.torchTo.value.set(-.02, -.015, 1).normalize() }
  else if (W.beam) { const b = W.beam; b.now = (b.now || 0) + (b.k - (b.now || 0)) * (1 - exp(-dt * 16)); U.torch.value = b.now * (.95 + .05 * sin(time * 23)); (b.cur ||= b.to.clone()).lerp(b.to, 1 - exp(-dt * (b.speed || 5))); U.torchAt.value.copy(b.at); U.torchTo.value.copy(b.cur).sub(b.at).normalize() }
  else { U.torchTo.value.copy(W.aim); const by_ = W.pointK > .002 ? W.pointK * Math.max(W.near || 0, smooth((.62 - W.pointAt.distanceTo(cam.position)) / .16)) : 0; U.torchAt.value.copy(tp.set(-.10 - .05 * by_, -.09 + .16 * by_, -.34 + .36 * by_).applyMatrix4(cam.matrixWorld)); if (by_ > .01) U.torch.value *= 1 - .5 * by_, U.torchTo.value.copy(W.pointAt).sub(U.torchAt.value).normalize() /* held back, to light something close */ }
  left.visible = tk > .5; if (left.visible) { left.position.set((wide ? -.245 : -.128) - .06 * W.low, -.222 - .17 * W.low + .01 * sin(time * 1.4), -.215).applyMatrix4(cam.matrixWorld); left.quaternion.copy(cam.quaternion).multiply(q1) }
  let who = fig.it.on ? fig.it : fig.ravi.on ? fig.ravi : null; if (!who && W.sgt?.on) who = W.sgt; shade.visible = !!who && who.z > -2; if (who) { shade.position.set(who.x + (who === W.sgt ? .25 * sin(who.yaw) : 0), .006, who.z + (who === W.sgt ? .25 * cos(who.yaw) : W.foot ?? .27)); shade.rotation.z = who === W.sgt ? who.yaw : 0 }
  for (let k in fig) { let f = fig[k], b = obj['fig_' + k]; b.visible = f.on; if (f.on) { b.position.set(f.x, f.y || 0, f.z); b.rotation.set(f.rx || 0, f.yaw, f.rz || 0); b.material.uniforms.probe.value.set(f.lit ?? 1.1, .06, f.warm || 0); b.material.uniforms.gain.value = f.gain ?? (k === 'it' ? .07 : .50) } }
}
const q1 = new Quaternion().setFromAxisAngle(V(1, 0, 0), .38).multiply(new Quaternion().setFromAxisAngle(V(0, 0, 1), .95)).multiply(new Quaternion().setFromAxisAngle(V(0, 1, 0), -.22))
function torchFix() { // its rest pose was baked lying down: undo that turn so the lens looks along +z
  return new Quaternion().setFromAxisAngle(V(0, 1, 0), 34 * PI / 180).multiply(new Quaternion().setFromAxisAngle(V(1, 0, 0), PI / 2)).invert()
}
export function holdPencil(p, up, visible = true) { pencil.visible = visible; if (p) { pencil.position.copy(p); pencil.quaternion.setFromUnitVectors(tp.set(0, 1, 0), bx.copy(up).normalize()) } }
// ---- picking -----------------------------------------------------------
const ray = new Raycaster(), nd = new Vector2(), dir = V()
export function rayAt(x, y) { nd.set(x / innerWidth * 2 - 1, 1 - y / innerHeight * 2); ray.setFromCamera(nd, cam); return ray.ray }
export function onPlane(r, axis, v) { let k = 'xyz'[axis], t = (v - r.origin[k]) / r.direction[k]; return t > 0 ? r.at(t, V()) : null }
export function hitBox(r, [x, y, z, w, h, d]) { let t0 = 0, t1 = 99; for (let [o, e, c, s] of [[r.origin.x, r.direction.x, x, w], [r.origin.y, r.direction.y, y, h], [r.origin.z, r.direction.z, z, d]]) { let i = 1 / (e || 1e-9), a = (c - s / 2 - o) * i, b = (c + s / 2 - o) * i; if (a > b) [a, b] = [b, a]; t0 = max(t0, a); t1 = min(t1, b); if (t0 > t1) return null } return t0 }
export function screen(v) { let p = v.clone().project(cam); return { x: (p.x + 1) / 2 * innerWidth, y: (1 - p.y) / 2 * innerHeight, front: p.z < 1 } }
/** How many pixels a length covers on the screen at a point. */
export const across = (at, metres) => metres * innerHeight / (2 * Math.tan(cam.fov * PI / 360) * max(.05, at.distanceTo(cam.position)))
/** Pixels from a touch to a chain of points in the world: a wrist, a palm, a row of fingers. */
export function nearest(x, y, chain) {
  let q = chain.map(screen), best = Infinity
  for (let i = 0; i < q.length; i++) {
    let a = q[i], b = q[i + 1] || a, dx = b.x - a.x, dy = b.y - a.y, l = dx * dx + dy * dy, k = l ? max(0, min(1, ((x - a.x) * dx + (y - a.y) * dy) / l)) : 0
    if (a.front && b.front) best = min(best, hypot(x - a.x - dx * k, y - a.y - dy * k))
  } return best
}
export function dialAt(x, y, r = rayAt(x, y)) { let d = pic.p_dial, n = V(0, 0, 1).applyQuaternion(d.quaternion), t = tp.copy(d.position).sub(r.origin).dot(n) / r.direction.dot(n), p = r.at(t, V()); let l = p.clone().sub(d.position).applyQuaternion(d.quaternion.clone().invert()); return { a: atan2(l.y, l.x), r: hypot(l.x, l.y), p } }
export const dialPoint = (i, turn) => { let a = paper.dialAngle(i) - turn; return V(cos(a) * .0383, sin(a) * .0383, .004).applyQuaternion(pic.p_dial.quaternion).add(pic.p_dial.position) }
