// The range hut: a second place, on its own layer. It stands where the bunk stands, so only one of them is ever drawn.
import { Matrix3, Mesh, Vector3, Quaternion, Matrix4, AdditiveBlending } from 'three'
import { gl, scene, cam, U, obj, loadHut, skyMat, flatMat, mat, quad, geometry } from './gfx'
import { W, fig } from './world'
import * as paper from './paper'
import { hand } from './hand'
import { rig, smooth, clamp } from './rig'
const { sin, cos, exp, random, max, min, PI, abs } = Math
const V3 = (x, y, z) => new Vector3(x, y, z), POSES = ['lean', 'sit', 'fallen', 'slump']
/** What is true in there: which of his four poses is showing, how strong each light is, and where the fire is. */
export const H = { on: false, ready: null, ok: false, pose: '', extra: false, box: false, flame: 0, flameTo: 0, at: V3(.9, 1, .5), ember: 0, emberTo: 0, beam: 0, beamTo: 0, beamAt: V3(4.42, -1.22, -1.46), beamAim: V3(4.02, -.60, -1.78), rain: 1, handset: true, torch: true, morning: false, expo: 2.6, stick: 0 }
const EMBER = { lean: V3(), sit: V3() }, F = {}
let names = []
export const loadHutNow = () => H.ready ||= loadHut().then(n => { names = n; build(); H.ok = true; return true }).catch(e => { console.warn('hut', e); H.ready = null; return false })
function add(m, name) { m.layers.set(1); m.frustumCulled = false; scene.add(m); F[name] = m; return m }
const glow = (body, extra) => flatMat(body, extra, { transparent: true, depthWrite: false, blending: AdditiveBlending })
function build() {
  for (let n of names) { obj[n].layers.set(1); obj[n].visible = true } hand.mesh.layers.enable(1)
  for (let [x, z, r] of [[0, -26, 0], [24, 0, -PI / 2], [-24, 0, PI / 2]]) { let s = new Mesh(quad(90, 40), skyMat(-1)); s.position.set(x, 6, z); s.rotation.y = r; add(s, 'sky' + r) }
  // rain off the edge of the zinc, and more of it further out
  let R = 'uniform float dense;float h(float p){return fract(sin(p*127.1)*43758.5);}void main(){float a=0.;for(int i=0;i<3;i++){float k=1.+float(i)*.6,x=P.x*(26.+13.*float(i))+P.z*9.,c=floor(x),y=P.y*(.9/k)+time*(5.5+float(i)*1.3)+h(c+float(i)*31.)*7.,r=floor(y);a+=step(dense,h(c*1.7+r*13.+float(i)*5.))*smoothstep(.5,.05,abs(fract(x)-.5))*smoothstep(0.,.25,fract(y))*smoothstep(1.,.7,fract(y))*.6;}vec3 c=(moon*.16+vec3(1.,.82,.56)*tube.g*.05+vec3(1.,.58,.25)*spill.g*.07+lamp*.004+vec3(.6,.7,1.)*flash*.03)*a;o=vec4(c*expo*.55,1.);}'
  for (let [z, d, w] of [[-1.92, .62, 5], [-3.4, .72, 16], [-6.2, .70, 26]]) { let m = new Mesh(quad(w, 7), glow(z < -3 ? R.replace('i<3', 'i<2') : R, { dense: { value: d } })); m.position.set(0, 2.6, z); add(m, 'rain' + z) }
  let side = new Mesh(quad(9, 7), glow(R.replace('i<3', 'i<2'), { dense: { value: .72 } })); side.rotation.y = PI / 2; side.position.set(7.5, 2.4, -2); add(side, 'rainside')
  // the match: a stick, a flame that always faces him, and the box
  let stick = tube([[0, 0, 0], [0, .042, 0]], .0011, [196, 158, 104]); add(stick, 'stick'); let head = tube([[0, .040, 0], [0, .0455, 0]], .0019, [120, 26, 16]); stick.add(head); head.layers.set(1)
  add(new Mesh(quad(.13, .17), glow('void main(){vec2 q=(T-vec2(.5,.36))*vec2(1.55,2.);float w=.05*sin(time*17.+q.y*9.)*max(0.,q.y);q.x+=w;float y=q.y+.12,b=.062*smoothstep(-.14,.02,q.y)*smoothstep(.46,.02,q.y)+.002,f=smoothstep(b*1.5,b*.35,abs(q.x))*step(-.14,q.y)*step(q.y,.46);vec3 c=mix(vec3(1.,.50,.10),vec3(1.,.90,.62),f*smoothstep(.36,.02,q.y))*f*2.2;c+=vec3(.08,.20,.9)*smoothstep(.05,.0,length(q-vec2(0.,-.10)))*.8;c+=vec3(1.,.44,.12)*exp(-dot(q,q)*13.)*.30*smoothstep(.5,.2,length(T-.5));o=vec4(c*lamp.r*.42,1.);}')), 'flame')
  add(new Mesh(quad(.05, .05), glow('uniform float k;void main(){float d=length(T-.5)*2.;o=vec4((vec3(1.,.30,.05)*smoothstep(.17,.08,d)*2.+vec3(1.,.25,.04)*exp(-d*d*16.)*.35*smoothstep(1.,.6,d))*k,1.);}', { k: { value: 0 } })), 'ember')
  let box = new Mesh(slab(.053, .015, .036), mat({ tex: paper.tex(label()), pic: true, live: 1, probe: [.1, .1, .3] })); box.material.defines.HUT = 1; add(box, 'box')
  let far = [[13, 1.1, -9.5, 1.3], [16.5, 1.5, -13, 1], [-15, 2.2, -21, .7]]; for (let [x, y, z, s] of far) { let m = new Mesh(quad(2.6 * s, 2.6 * s), glow('void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.55,.20)*(smoothstep(.055,.02,d)+.10*exp(-d*d*9.)*smoothstep(1.,.5,d))*(.9+.1*sin(time*5.+P.x)),1.);}')); m.position.set(x, y, z); add(m, 'camp' + x).face = true }
  let lens = new Mesh(quad(.07, .07), glow('void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.88,.62)*(smoothstep(.55,.3,d)+.5*exp(-d*d*4.)*smoothstep(1.,.6,d))*tube.g,1.);}')); lens.position.set(-.35, .578, .52); lens.rotation.x = -PI / 2; add(lens, 'lens')
  for (let k of ['lean', 'sit']) { let b = obj['ravi_' + k]; b.userData.q = b.quaternion.clone(); b.userData.y = b.position.y }
  obj.extra.userData.far = obj.extra.position.clone()
  obj.extra.material.defines.RANGE_VISITOR = 1
  for (const [pose, [mid, neck, side, front]] of Object.entries(landmarks)) {
    const material = obj['ravi_' + pose].material
    material.defines.RAVI = material.defines['RAVI_' + pose.toUpperCase()] = 1
    const right = V3(...side).normalize(), up = V3(...front).cross(right).normalize()
    const forward = right.clone().cross(up)
    const axes = new Matrix3().set(right.x,up.x,forward.x,right.y,up.y,forward.y,right.z,up.z,forward.z)
    Object.assign(material.uniforms, {
      eyeMid: { value: V3(...mid) }, neck: { value: V3(...neck) }, faceAxes: { value: axes },
      expression: { value: new Float32Array(4) }, gesture: { value: new Float32Array(4) },
      gaze: { value: new Float32Array(2) }, focus: { value: new Float32Array(2) }
    })
  }
  EMBER.lean.set(...M.lean); EMBER.sit.set(...M.sit)
}
// Local eye midpoint, neck pivot, right and forward axes of each living pose.
const landmarks = {
  sit: [[.21935,.70285,.2398],[.145,.57,.164],[.684,.092,-.724],[.727,0,.687]],
  lean: [[.2779,.56445,.3251],[.192,.505,.203],[.728,-.067,-.683],[.46,-.75,.48]],
  fallen: [[.036,.812,.0078],[.017,.677,.005],[-.047,.1,-.994],[.88,.47,0]]
}
/** Where the end of his cigarette is in each pose (printed by hut.py). */
const M = { lean: [.31, .895, .23], sit: [.30, .99, .31] }
function label() { let c = document.createElement('canvas'); c.width = 212; c.height = 144; let g = c.getContext('2d'); g.fillStyle = '#b9261b'; g.fillRect(0, 0, 212, 144); g.fillStyle = '#e8c65a'; g.fillRect(10, 10, 192, 124); g.fillStyle = '#b9261b'; g.fillRect(16, 16, 180, 112); g.fillStyle = '#f0d98a'; g.beginPath(); g.arc(106, 66, 36, 0, 7); g.fill(); g.fillStyle = '#7c1710'; g.beginPath(); g.moveTo(106, 38); g.lineTo(134, 84); g.lineTo(78, 84); g.fill(); g.fillStyle = '#f0d98a'; g.font = '700 15px sans-serif'; g.textAlign = 'center'; g.fillText('SAFETY MATCHES', 106, 120); return c }
function slab(w, h, d) { let q = [[0, 0, d / 2, w, 0, 0, 0, h, 0], [0, 0, -d / 2, -w, 0, 0, 0, h, 0], [0, h / 2, 0, w, 0, 0, 0, 0, -d], [0, -h / 2, 0, w, 0, 0, 0, 0, d], [w / 2, 0, 0, 0, 0, -d, 0, h, 0], [-w / 2, 0, 0, 0, 0, d, 0, h, 0]], p = [], n = [], u = [], I = []; q.forEach(([x, y, z, ax, ay, az, bx, by, bz], i) => { let N = V3(ax, ay, az).cross(V3(bx, by, bz)).normalize(), top = i === 2 || i === 3; for (let [s, t] of [[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]]) { p.push(x + ax * s + bx * t, y + ay * s + by * t, z + az * s + bz * t); n.push(N.x, N.y, N.z); u.push(top ? s + .5 : .5 + s * .02, top ? t + .5 : .06) } I.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3) }); return geometry(new Float32Array(p), new Float32Array(n), new Float32Array(u), new Uint8Array(p.length / 3 * 4).fill(255), new Uint16Array(I)) }
function tube([a, b], r, col) { let p = [], n = [], c = [], I = [], k = 6; for (let [y, i0] of [[a[1], 0], [b[1], k]]) for (let i = 0; i < k; i++) { let t = i / k * 2 * PI; p.push(cos(t) * r, y, sin(t) * r); n.push(cos(t), 0, sin(t)); c.push(...col.map(v => (v / 255) ** 2 * 255), 255); if (!i0) { let j = (i + 1) % k; I.push(i, i + k, j, j, i + k, j + k) } } return new Mesh(geometry(new Float32Array(p), new Float32Array(n), new Float32Array(p.length / 3 * 2), new Uint8Array(c), new Uint16Array(I)), mat({ vcol: true, live: 1 })) }
/** Step from one place into the other. Only ever called behind closed eyes. */
export function show(on) { H.on = on; W.hut = on ? H.expo : 0; cam.layers.set(on ? 1 : 0); cam.far = 60; U.bare.value = on ? 1 : 0; U.lampAt.value.set(1.162, 1.07, .292); hand.mesh?.material.uniforms.probe.value.set(...(on ? [.40, .55, .60] : [.12, .08, .3])); if (on) { fig.it.on = fig.ravi.on = false; U.gap.value = 0 } }
export function pose(k) {
  H.pose = k
  H.voice = null
  H.glance = H.nod = H.tilt = H.brow = H.smile = H.clasp = 0
  H.arm = -.12
  H.blinkAt = time + 1.35
  H.shiftAt = time + .6
  H.eyeX = H.eyeY = 0
  if (landmarks[k]) {
    const u = obj['ravi_' + k].material.uniforms
    for (const key of ['gaze', 'focus', 'expression', 'gesture']) u[key].value.fill(0)
  }
}
function act(dt) {
  const u = obj['ravi_' + H.pose].material.uniforms
  const gaze = u.gaze.value, face = u.expression.value, gesture = u.gesture.value, eyes = u.focus.value
  const hurt = H.pose === 'fallen', seated = H.pose === 'sit'
  const blink = time - H.blinkAt
  face[0] = smooth(blink / .065) * (1 - smooth((blink - .075) / .115))
  if (blink > .19) H.blinkAt = time + (hurt ? 1.2 : 2.4) + random() * 2.6
  if (time >= H.shiftAt) {
    H.shiftAt = time + .55 + random() * 1.8
    H.eyeX = (random() - .5) * .003
    H.eyeY = (random() - .7) * .002
  }
  const ease = 1 - exp(-dt * 4.6), quick = 1 - exp(-dt * 21)
  const energy = H.voice?.energy?.() || 0
  face[1] += (energy - face[1]) * (1 - exp(-dt * (energy > face[1] ? 32 : 16)))
  face[2] += (H.brow + .32*energy - face[2]) * ease
  face[3] += (H.smile - face[3]) * ease
  // Eyes find the sound before the head catches up.
  eyes[0] += (H.eyeX + clamp(H.glance - gaze[0], -.4, .4)*.007 - eyes[0]) * quick
  eyes[1] += (H.eyeY - .008*H.nod - eyes[1]) * quick
  gaze[0] += (H.glance + .02*sin(time*1.6) - gaze[0]) * ease
  gaze[1] += (H.nod + .017*sin(time*2.3) + .044*face[1] - gaze[1]) * ease
  gesture[0] += (H.arm + .035*sin(time*1.9) - gesture[0]) * (1 - exp(-dt*3.2))
  gesture[1] += ((H.clasp ? .05 : .52 + .27*sin(time*4.3)) - gesture[1]) * ease
  gesture[2] += (H.tilt + (hurt ? .013 : .009)*sin(time*1.23) - gesture[2]) * ease
  if (seated) {
    const c = cos(gesture[0]), s = sin(gesture[0])
    EMBER.sit.set(.04 + c*.297 - s*.261, .36 + s*.297 + c*.261, .432)
    EMBER.sit.applyQuaternion(obj.ravi_sit.quaternion).add(obj.ravi_sit.position)
  }
}
const up = V3(0, 1, 0), t0 = V3(), t1 = V3(), q0 = new Quaternion()
let time = 0
/** Point in front of the player's chest, measured with his head. */
export const chest = (x, y, z) => t0.set(x, y, z).applyMatrix4(cam.matrixWorld).clone()
export function stepHut(dt) {
  if (!H.on) return; time += dt
  for (let k of POSES) { let o = obj['ravi_' + k]; o.visible = H.pose === k; if (o.visible && o.userData.q) { let a = .006 * sin(time * 1.3) + .003 * sin(time * .53); o.rotation.set(a, 0, .5 * a); o.position.y = o.userData.y + .002 * sin(time * 1.3) } if (k === 'fallen' && o.visible) { let a = .010 * sin(time * 2.1) + .006 * sin(time * 5.3); o.rotation.set(a, .5 * a, a) } }
  if (landmarks[H.pose]) act(dt)
  if (H.near) obj.extra.position.set(-.18, -.12, -5.4)
  else obj.extra.position.copy(obj.extra.userData.far)
  obj.extra.visible = H.extra; obj.hutphone.visible = H.handset; obj.morningphone.visible = !H.handset; obj.huttorch.visible = H.torch; F.lens.visible = H.torch
  for (let k in F) if (k.startsWith('rain')) F[k].visible = H.rain > .02; for (let k in F) if (F[k].face) F[k].quaternion.copy(cam.quaternion), F[k].visible = !H.morning
  H.flame += (H.flameTo - H.flame) * (1 - exp(-dt * (H.flameTo > H.flame ? 16 : 9))); let fl = H.flame * (.90 + .07 * sin(time * 19) + .05 * sin(time * 31 + 1) + .03 * sin(time * 47))
  W.L.lamp = W.T.lamp = 0; U.lamp.value.set(1, .56, .24).multiplyScalar(fl * 1.5); U.lampAt.value.copy(H.at).add(t0.set(.002 * sin(time * 23), .022, .002 * sin(time * 17)))
  F.stick.visible = H.stick > 0; if (F.stick.visible) { F.stick.position.copy(H.base ||= V3(1, 1, .5)); F.stick.quaternion.setFromUnitVectors(up, t1.copy(H.at).sub(H.base).normalize()) }
  F.flame.visible = H.flame > .02; F.flame.position.copy(H.at).y += .021; F.flame.quaternion.copy(cam.quaternion)
  F.box.visible = H.box; if (H.box) { F.box.position.copy(chest(-.068, -.145 - .20 * (1 - smooth(H.boxK ?? 1)), -.44)); F.box.quaternion.copy(cam.quaternion).multiply(q0.setFromAxisAngle(t1.set(1, .25, .1).normalize(), .75)) }
  let e = EMBER[H.pose]; H.ember += (H.emberTo - H.ember) * (1 - exp(-dt * 2.4)); F.ember.visible = !!e && H.ember > .02; if (e) { F.ember.position.copy(e); F.ember.quaternion.copy(cam.quaternion); F.ember.material.uniforms.k.value = H.ember * (.8 + .2 * sin(time * 9)) }
  H.beam += (H.beamTo - H.beam) * (1 - exp(-dt * 6)); U.torch.value = (H.pose === 'fallen' ? .52 : 1) * H.beam * (.94 + .06 * sin(time * 27)); U.torchAt.value.copy(H.beamAt); U.torchTo.value.copy(H.beamAim).sub(H.beamAt).normalize()
  for (let k of POSES) obj['ravi_' + k].material.uniforms.probe.value.set(1, .55, .9)
  U.amb.value.multiplyScalar(1.4); W.hut = H.expo; U.gap.value = 0
}
export const warm = () => { let l = cam.layers.mask, v = {}; cam.layers.set(1); for (let n of names) v[n] = obj[n].visible, obj[n].visible = true; gl.compile(scene, cam); gl.render(scene, cam); for (let n of names) obj[n].visible = v[n]; cam.layers.mask = l }
