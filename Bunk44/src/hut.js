// The range hut: a second place, on its own layer. It stands where the bunk stands, so only one of them is ever drawn.
import { inRoom, level } from './audio'
import { Mesh, Group, Vector3, Quaternion, Matrix4, AdditiveBlending } from 'three'
import { ravi, frames, axesFor, fitRecruit, makeRecruit } from './recruit'
import { image, gl, scene, cam, U, obj, loadHut, skyMat, flatMat, mat, quad, geometry } from './gfx'
import { W, fig } from './world'
import * as paper from './paper'
import { hand, spareHand } from './hand'
import { rig, smooth, clamp } from './rig'
import { stick, forHut, tube, fist } from './match'
import { folk, cast, loadFolk, leftHand, otherPalm } from './folk'
const { sin, cos, exp, random, max, min, PI, abs } = Math
const V3 = (x, y, z) => new Vector3(x, y, z), POSES = ['lean', 'sit', 'fallen', 'slump']
/** What is true in there: which of his four poses is showing, how strong each light is, and where the fire is. */
export const H = { on: false, ready: null, ok: false, pose: '', extra: false, box: false, flame: 0, flameTo: 0, at: V3(.9, 1, .5), ember: 0, emberTo: 0, beam: 0, beamTo: 0, beamAt: V3(4.42, -1.22, -1.46), beamAim: V3(4.02, -.60, -1.78), rain: 1, handset: true, torch: true, morning: false, expo: 2.6, stick: 0,
  // his hand in the drain: how far the fingers are closed, where the hand is moved to, and whether it is feeling about for yours
  curl: 0, curlTo: 0, move: V3(0, 0, 0), moveTo: V3(0, 0, 0), seek: false, lift: 0, liftTo: 0,
  // the medic's lamp, and the rain lying on the planks
  medic: 0, medicOn: 0, own: false, medicAt: V3(5.6, 1.1, -1.5), medicAim: V3(4.3, .07, -2.25), jump: 0 }
const EMBER = { lean: V3(), sit: V3() }, F = {}
let names = []
// Call after loadHutNow(). A different character can use any calibrated pose.
export async function recruit(pose, changes={}) {
  if (!frames[pose]) throw Error('Unknown recruit pose')
  if (!await loadHutNow()) throw Error('Character assets unavailable')
  const source=obj[pose==='door'?'fig_ravi':'ravi_'+pose]
  const texture=changes.texture ? await image(changes.texture,()=>{}) : undefined
  return makeRecruit(source,changes,texture)
}
export const loadHutNow = () => H.ready ||= Promise.all([loadHut(), image(ravi.texture, () => {}).catch(() => null), loadFolk()]).then(([n, skin]) => { names = n; build(skin); H.ok = true; return true }).catch(e => { console.warn('hut', e); H.ready = null; return false })
function add(m, name) { m.layers.set(1); m.frustumCulled = false; scene.add(m); F[name] = m; return m }
const glow = (body, extra) => flatMat(body, extra, { transparent: true, depthWrite: false, blending: AdditiveBlending })
function build(skin) {
  for (let n of names) { obj[n].layers.set(1); obj[n].visible = true } hand.mesh.layers.enable(1)
  for (let [x, z, r] of [[0, -26, 0], [24, 0, -PI / 2], [-24, 0, PI / 2], [0, 26, PI]]) { let s = new Mesh(quad(120, 100), skyMat(-2)); s.position.set(x, 6, z); s.rotation.y = r; add(s, 'sky' + r) }
  // rain off the edge of the zinc, and more of it further out
  // Thin threads, no two at the same speed. fine: threads in a metre, dense: how many of them are empty, drip: water off the edge of the zinc.
  const R = `uniform float dense,fine,drip;float h(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}   // no sine, and the rows come round again: after a few minutes the numbers got so big that the rain went out
void main(){float a=0.,s=P.x+P.z;for(int i=0;i<2;i++){float g=float(i),x=(s+P.y*(.035+.03*g))*fine*(1.+.37*g)+g*3.7,c=floor(x),q=h(c+g*71.),v=6.5+3.*q,y=P.y*(.85+.5*q)+time*v+q*19.,r=mod(floor(y),61.),f=fract(y),w=max(fwidth(x),.001);
a+=step(dense,h(c*1.7+r*13.+g*5.))*smoothstep(.5,.0,abs(fract(x)-.5)/max(.42,min(w,1.)))*smoothstep(0.,.12,f)*smoothstep(.9,.35,f)*(.25+.5*q)*min(1.,.8/w);}
vec3 c=(moon*.15+vec3(1.,.82,.56)*tube.g*.030+vec3(1.,.58,.25)*spill.g*.05+lamp*.004+vec3(.6,.7,1.)*flash*.09)*a;
if(drip>.5){float x=P.x/.076,k=floor(x),t=fract(time*(1.1+.7*h(k))+h(k+5.)),y0=2.70-4.9*t*t*.9,b=smoothstep(.055,.02,abs(fract(x)-.5)*max(1.,.02/max(fwidth(x),.001)))*smoothstep(.012+.13*t,.0,abs(P.y-y0))*step(.25,h(k*3.3+mod(floor(time*(1.1+.7*h(k))+h(k+5.)),61.)));c+=b*(moon*.5+vec3(1.,.82,.56)*tube.g*.16+lamp*.05+vec3(.6,.7,1.)*flash*.3);}
o=vec4(c*expo*.55,1.);}`
  for (const [z, d, w, f, dr] of [[-1.92, .93, 5, 62, 1], [-3.4, .90, 16, 44, 0], [-6.2, .86, 26, 30, 0]]) { const m = new Mesh(quad(w, 7), glow(R, { dense: { value: d }, fine: { value: f }, drip: { value: dr } })); m.position.set(0, 2.6, z); add(m, 'rain' + z) }
  const side = new Mesh(quad(9, 7), glow(R, { dense: { value: .90 }, fine: { value: 40 }, drip: { value: 0 } })); side.rotation.y = PI / 2; side.position.set(7.5, 2.4, -2); add(side, 'rainside')
  // the match: a stick, a flame that always faces him, and the box
  let s = stick(); forHut(s.material); forHut(s.head.material); add(s, 'stick'); s.head.layers.set(1)
  add(new Mesh(quad(.13, .17), glow('void main(){vec2 q=(T-vec2(.5,.36))*vec2(1.55,2.);float w=.05*sin(time*17.+q.y*9.)*max(0.,q.y);q.x+=w;float y=q.y+.12,b=.062*smoothstep(-.14,.02,q.y)*smoothstep(.46,.02,q.y)+.002,f=smoothstep(b*1.5,b*.35,abs(q.x))*step(-.14,q.y)*step(q.y,.46);vec3 c=mix(vec3(1.,.50,.10),vec3(1.,.90,.62),f*smoothstep(.36,.02,q.y))*f*2.2;c+=vec3(.08,.20,.9)*smoothstep(.05,.0,length(q-vec2(0.,-.10)))*.8;c+=vec3(1.,.44,.12)*exp(-dot(q,q)*13.)*.30*smoothstep(.5,.2,length(T-.5));o=vec4(c*lamp.r*.42,1.);}')), 'flame')
  add(new Mesh(quad(.05, .05), glow('uniform float k;void main(){float d=length(T-.5)*2.;o=vec4((vec3(1.,.30,.05)*smoothstep(.17,.08,d)*2.+vec3(1.,.25,.04)*exp(-d*d*16.)*.35*smoothstep(1.,.6,d))*k,1.);}', { k: { value: 0 } })), 'ember')
  let box = new Mesh(slab(.053, .015, .036), mat({ tex: paper.tex(label()), pic: true, live: 1, probe: [.1, .1, .3] })); box.material.defines.HUT = 1; add(box, 'box')
  let far = [[13, 1.1, -9.5, 1.3], [16.5, 1.5, -13, 1], [-15, 2.2, -21, .7]]; for (let [x, y, z, s] of far) { let m = new Mesh(quad(2.6 * s, 2.6 * s), glow('void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.55,.20)*(smoothstep(.055,.02,d)+.10*exp(-d*d*9.)*smoothstep(1.,.5,d))*(.9+.1*sin(time*5.+P.x)),1.);}')); m.position.set(x, y, z); add(m, 'camp' + x).face = true }
  add(beads(), 'beads').visible = false
  let lens = new Mesh(quad(.07, .07), glow('void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.88,.62)*(smoothstep(.55,.3,d)+.5*exp(-d*d*4.)*smoothstep(1.,.6,d))*tube.g,1.);}')); lens.position.set(-.35, .578, .52); lens.rotation.x = -PI / 2; add(lens, 'lens')
  for (let k of ['lean', 'sit']) { let b = obj['ravi_' + k]; b.userData.q = b.quaternion.clone(); b.userData.y = b.position.y }
  obj.extra.userData.far = obj.extra.position.clone()
  obj.extra.material.defines.RANGE_VISITOR = 1
  for (const [pose, frame] of Object.entries(frames)) {
    const mesh = obj[pose === 'door' ? 'fig_ravi' : 'ravi_' + pose]
    if (skin) fitRecruit(mesh, pose, ravi, skin)
    if (pose === 'slump' || pose === 'door') continue
    const material = mesh.material
    material.defines.RAVI = material.defines['RAVI_' + pose.toUpperCase()] = 1
    const { origin, pivot, axes } = axesFor(frame)
    Object.assign(material.uniforms, {
      eyeMid: { value: origin }, neck: { value: pivot }, faceAxes: { value: axes },
      expression: { value: new Float32Array(4) }, gesture: { value: new Float32Array(4) },
      offer: { value: new Float32Array(4) }, gaze: { value: new Float32Array(2) }, focus: { value: new Float32Array(2) }
    })
  }
  if (Object.values(obj).filter(o => o.material === obj.ravi_slump.material).length > 1) obj.ravi_slump.material = obj.ravi_slump.material.clone(); obj.ravi_slump.material.defines.SOAKED = 1; obj.ravi_slump.material.needsUpdate = true
  sleeve(obj.ravi_sit.geometry, sever(obj.ravi_sit.geometry, [.432, .150, .44])); sever(obj.ravi_slump.geometry, [-.346, -.048, -.21])
  EMBER.lean.set(...M.lean); EMBER.sit.set(...M.sit); H.follow = () => { F.ember.position.copy(H.tip); F.ember.visible = H.ember > .02 }
}
// ---- the planks over the drain ---------------------------------------------
/** Both boards as they were laid (hut.py): centre, half length, half width, turn. Their top is at TOP. */
export const TOP = .07, BOARDS = [[4.15, -2.12, .87, .1225, .0213], [4.15, -2.39, .87, .1225, -.0282]]
/** The nearest point of the wood to p, and how far outside the wood p is (0 when it is on a board). */
export function onWood(p) {
  let best = null
  for (const [x, z, l, w, a] of BOARDS) {
    const c = cos(a), s = sin(a), dx = p.x - x, dz = p.z - z, u = dx * c + dz * s, v = dz * c - dx * s
    const cu = clamp(u, -l, l), cv = clamp(v, -w, w), off = Math.hypot(u - cu, v - cv)
    if (!best || off < best.off) best = { off, at: V3(x + cu * c - cv * s, TOP, z + cv * c + cu * s) }
  } return best
}
/** Halfway across the gap between them, at a given distance along. */
export const seam = x => { const e = (b, k) => b[1] + (x - b[0]) * Math.tan(b[4]) + k * b[3]; return (e(BOARDS[0], -1) + e(BOARDS[1], 1)) / 2 }
/** Rainwater and grit standing along the gap. It jumps when somebody strikes the wood from below. */
const BEADS = 64, bead = [], DROP = [[0, 1, 0], [0, -1, 0]], RIM = 8   // a crown, a foot, and a round rim between them
for (let k = 0; k < RIM; k++) DROP.push([Math.cos(k * PI * 2 / RIM), 0, Math.sin(k * PI * 2 / RIM)])
function beads() {
  const V = DROP.length, p = new Float32Array(BEADS * V * 3), n = new Float32Array(BEADS * V * 3), c = new Uint8Array(BEADS * V * 4), I = []
  for (let i = 0; i < BEADS; i++) {
    const x = 3.72 + 1.12 * ((i + random() * .8) / BEADS), side = i % 2 ? 1 : -1, r = .0032 + random() * .0042, col = i % 3 ? [112, 126, 136] : [84, 72, 55]
    bead.push({ x, z: seam(x) + side * (.030 + random() * random() * .10), r, long: .85 + random() * .5, v: .45 + random() * .75, y: 0, dy: 0 })
    // darker where the water meets the wood, so that it stands up from it
    DROP.forEach((d, k) => { n.set(k > 1 ? [d[0] * .8, .6, d[2] * .8] : d, (i * V + k) * 3); c.set([...col.map(v => v * (k ? .58 : 1)), 255], (i * V + k) * 4) })
    for (let k = 0; k < RIM; k++) { const a = i * V + 2 + k, b = i * V + 2 + (k + 1) % RIM; I.push(a, i * V, b, b, i * V + 1, a) }
  }
  const m = new Mesh(geometry(p, n, new Float32Array(BEADS * V * 2), c, new Uint16Array(I)), mat({ vcol: true, live: 1 })); forHut(m.material); lay(m); return m
}
function lay(m) { const p = m.geometry.attributes.position, V = DROP.length; bead.forEach((b, i) => DROP.forEach((d, k) => p.setXYZ(i * V + k, b.x + d[0] * b.r * b.long, TOP + b.r * .5 + b.y + d[1] * b.r * (b.y > .004 ? 1.5 : .6), b.z + d[2] * b.r))); p.needsUpdate = true }
function stepBeads(dt) {
  const m = F.beads; if (!m?.visible) return
  if (H.jump) { for (const b of bead) { const d = Math.abs(b.x - 4.36); b.dy = max(b.dy, b.v * H.jump * exp(-d * 1.7)) } H.jump = 0 }
  let live = false; for (const b of bead) if (b.dy || b.y) { live = true; b.y += b.dy * dt; b.dy -= 5.2 * dt; if (b.y <= 0) { b.y = 0; b.dy = b.dy < -.25 ? -b.dy * .22 : 0 } }
  if (live) lay(m)
}
export const wetPlanks = v => { F.beads.visible = v }
const landmarks = { sit:true, lean:true, fallen:true }
/** His open left hand goes last in the index, so that a fist can take its place on the same sleeve. tip: a point on that hand. */
function sever(g, tip) {
  const p = g.attributes.position.array, I = g.index.array, n = p.length / 3, id = new Int32Array(n), weld = new Map(), par = []
  for (let i = 0; i < n; i++) { const k = [0, 1, 2].map(a => Math.round(p[i * 3 + a] * 2e3)).join(); if (!weld.has(k)) { weld.set(k, par.length); par.push(par.length) } id[i] = weld.get(k) }
  const top = a => { while (par[a] !== a) a = par[a] = par[par[a]]; return a }
  for (let t = 0; t < I.length; t += 3) { const a = top(id[I[t]]); par[top(id[I[t + 1]])] = a; par[top(id[I[t + 2]])] = a }
  let best = 1, seed = 0; for (let i = 0; i < n; i++) { const d = Math.hypot(p[i * 3] - tip[0], p[i * 3 + 1] - tip[1], p[i * 3 + 2] - tip[2]); if (d < best) best = d, seed = top(id[i]) }
  const rest = [], own = []; for (let t = 0; t < I.length; t += 3) (top(id[I[t]]) === seed ? own : rest).push(I[t], I[t + 1], I[t + 2])
  I.set([...rest, ...own]); g.index.needsUpdate = true; g.parts = [I.length, rest.length]; return { p, n, id, par, rest }
}
function sleeve(g, { p, n, id, par, rest }) {
  // how far along the cloth each point is from the cuff: the sleeve turns with the wrist, the shoulder stays
  const at = [], next = new Map(), far = new Float32Array(par.length).fill(9); for (let i = 0; i < n; i++) at[id[i]] = V3(p[i * 3], p[i * 3 + 1], p[i * 3 + 2])
  const edge = new Map(); for (let t = 0; t < rest.length; t += 3) for (let e = 0; e < 3; e++) { const a = id[rest[t + e]], b = id[rest[t + (e + 1) % 3]], k = Math.min(a, b) * 65536 + Math.max(a, b); edge.set(k, (edge.get(k) || 0) + 1); if (!next.has(a)) next.set(a, []); if (!next.has(b)) next.set(b, []); next.get(a).push(b); next.get(b).push(a) }
  const queue = [], cuff = V3(.43, .24, .305); for (const [k, c] of edge) if (c === 1) for (const a of [k % 65536, k / 65536 | 0]) if (at[a].distanceTo(cuff) < .075 && far[a]) { far[a] = 0; queue.push(a) }
  while (queue.length) { const a = queue.shift(); for (const b of next.get(a)) { const d = far[a] + at[a].distanceTo(at[b]); if (d < far[b] - 1e-6 && d < .34) { far[b] = d; queue.push(b) } } }
  const S = g.attributes.prop, w = S.array; for (let i = 0; i < n; i++) w[i * 4 + 3] = 255 * smooth((.30 - far[id[i]]) / .14); S.needsUpdate = true; g.cuffs = far.filter(d => !d).length
}
// The forearm as it rests, and as he holds it out: elbow, length and the two directions, in his own space.
const ELBOW = V3(.35, .32, .07), REST = V3(.314, -.275, .909), OUT = V3(.32, .585, .74).normalize(), AXIS = REST.clone().cross(OUT).normalize(), SWING = Math.acos(REST.clone().normalize().dot(OUT))
/** Leaves his own left hand out of the picture while the fist stands in for it. */
export const bareWrist = (k, on) => { const g = obj['ravi_' + k].geometry; g.setDrawRange(0, g.parts[on ? 1 : 0]) }
/** The hand he doesn't give you, on the floor beside him: his wrist, and the way his forearm runs back. Nothing for the old figure. */
/** His own hand, turned over and opened, with the match lying in it. */
export const turnHand = (turn, open) => cast.on && folk.ok ? otherPalm(turn, open) : null
export const otherHand = shut => { fist.whole = shut && cast.on && folk.ok; return cast.on && folk.ok ? leftHand(0, shut) : null }
/** k: 0 at rest, 1 held out. Returns where the wrist is and which way the forearm runs back. */
export function offer(k, closed) {
  if (cast.on && folk.ok) { fist.whole = true; const w = leftHand(k, closed); return { at: w.at.clone(), arm: w.arm.clone() } } fist.whole = false
  const o = obj.ravi_sit, u = o.material.uniforms.offer.value; u[0] = AXIS.x; u[1] = AXIS.y; u[2] = AXIS.z; u[3] = SWING * k; bareWrist('sit', closed)
  const d = REST.clone().normalize().applyAxisAngle(AXIS, SWING * k); o.updateMatrixWorld(); return { at: ELBOW.clone().addScaledVector(d, .262).applyMatrix4(o.matrixWorld), arm: d.negate().transformDirection(o.matrixWorld) }
}
/** Where the end of his cigarette is in each pose (printed by hut.py). */
const M = { lean: [.31, .895, .23], sit: [.30, .99, .31] }
function label() { let c = document.createElement('canvas'); c.width = 212; c.height = 144; let g = c.getContext('2d'); g.fillStyle = '#b9261b'; g.fillRect(0, 0, 212, 144); g.fillStyle = '#e8c65a'; g.fillRect(10, 10, 192, 124); g.fillStyle = '#b9261b'; g.fillRect(16, 16, 180, 112); g.fillStyle = '#f0d98a'; g.beginPath(); g.arc(106, 66, 36, 0, 7); g.fill(); g.fillStyle = '#7c1710'; g.beginPath(); g.moveTo(106, 38); g.lineTo(134, 84); g.lineTo(78, 84); g.fill(); g.fillStyle = '#f0d98a'; g.font = '700 15px sans-serif'; g.textAlign = 'center'; g.fillText('SAFETY MATCHES', 106, 120); return c }
function slab(w, h, d) { let q = [[0, 0, d / 2, w, 0, 0, 0, h, 0], [0, 0, -d / 2, -w, 0, 0, 0, h, 0], [0, h / 2, 0, w, 0, 0, 0, 0, -d], [0, -h / 2, 0, w, 0, 0, 0, 0, d], [w / 2, 0, 0, 0, 0, -d, 0, h, 0], [-w / 2, 0, 0, 0, 0, d, 0, h, 0]], p = [], n = [], u = [], I = []; q.forEach(([x, y, z, ax, ay, az, bx, by, bz], i) => { let N = V3(ax, ay, az).cross(V3(bx, by, bz)).normalize(), top = i === 2 || i === 3; for (let [s, t] of [[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]]) { p.push(x + ax * s + bx * t, y + ay * s + by * t, z + az * s + bz * t); n.push(N.x, N.y, N.z); u.push(top ? s + .5 : .5 + s * .02, top ? t + .5 : .06) } I.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3) }); return geometry(new Float32Array(p), new Float32Array(n), new Float32Array(u), new Uint8Array(p.length / 3 * 4).fill(255), new Uint16Array(I)) }
/** Step from one place into the other. Only ever called behind closed eyes. */
export function show(on) { H.on = on; if (!on) spareHand(); inRoom(on ? 'hut' : 'bunk'); if (!on) level('water', 0, .3); W.hut = on ? H.expo : 0; cam.layers.set(on ? 1 : 0); cam.far = 60; U.bare.value = on ? 1 : 0; U.lampAt.value.set(1.162, 1.07, .292); hand.mesh?.material.uniforms.probe.value.set(...(on ? [.40, .55, .60] : [.12, .08, .3])); if (on) { fig.it.on = fig.ravi.on = false; U.gap.value = 0 } }
export function pose(k) {
  H.pose = k
  H.voice = H.gaze = null
  H.glance = H.nod = H.tilt = H.brow = H.smile = H.clasp = 0
  H.arm = -.12; H.rub = 0
  H.blinkAt = time + 1.35
  H.shiftAt = time + .6
  H.eyeX = H.eyeY = 0
  H.curl = H.curlTo = H.lift = H.liftTo = 0; H.seek = false; H.move.set(0, 0, 0); H.moveTo.set(0, 0, 0)
  if (landmarks[k]) {
    const u = obj['ravi_' + k].material.uniforms
    for (const key of ['gaze', 'focus', 'expression', 'gesture', 'offer']) u[key].value.fill(0)
    if (k === 'sit') offer(0)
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
  if (hurt) {
    const o = u.offer.value, k = 1 - exp(-dt * (H.curlTo > H.curl ? 15 : 7)); H.curl += (H.curlTo - H.curl) * k
    H.move.lerp(H.moveTo, 1 - exp(-dt * 7)); o[0] = H.curl
    // feeling for a hand that has gone: side to side, never settling on one place
    o[1] = H.move.x + (H.seek ? .022 * sin(time * 3.1) : 0); o[2] = H.move.y + (H.seek ? .020 + .016 * sin(time * 4.7 + 1) : 0); o[3] = H.move.z + (H.seek ? .052 * sin(time * 2.3) : 0)
    H.lift += (H.liftTo - H.lift) * (1 - exp(-dt * 5))
  }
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
let hung = null
/** Off the hook: the receiver swings beside where his ear was. */
function hang(on, t) {
  if (!hung) { if (!on) return; hung = new Group(); const cord = tube([[0, 0, 0], [0, -.40, 0]], .0045, [34, 33, 31], 6), set = new Mesh(obj.hutphone.geometry, obj.hutphone.material); set.position.set(0, -.49, 0); set.rotation.set(PI, .6, 0); cord.traverse(o => { if (o.material) forHut(o.material) }); hung.add(cord, set); hung.traverse(o => { o.layers.set(1); o.frustumCulled = false }); hung.position.set(.838, 1.42, 1.545); scene.add(hung) }
  hung.visible = !!on; hung.rotation.set(.018 * sin(t * 1.7), .5 * sin(t * .43), .030 * sin(t * 1.9 + .6))
}
export function stepHut(dt) {
  if (!H.on) return; time += dt
  for (let k of POSES) { let o = obj['ravi_' + k]; o.visible = H.pose === k; if (o.visible && o.userData.q) { let a = .006 * sin(time * 1.3) + .003 * sin(time * .53); o.rotation.set(a, o.userData.turn || 0, .5 * a); o.position.y = o.userData.y + .002 * sin(time * 1.3) } if (k === 'fallen' && o.visible) { let a = .010 * sin(time * 2.1) + .006 * sin(time * 5.3); o.rotation.set(a, .5 * a, a); o.position.y = (o.userData.y0 ??= o.position.y) + H.lift } }
  if (landmarks[H.pose]) act(dt)
  if (H.mid) obj.extra.position.set(...H.mid)
  else if (H.near) obj.extra.position.set(-.35, -.46, -3.3)
  else obj.extra.position.copy(obj.extra.userData.far)
  obj.extra.visible = H.extra; obj.hutphone.visible = H.handset; obj.morningphone.visible = false; hang(!H.handset, time); obj.huttorch.visible = H.torch; F.lens.visible = H.torch
  for (let k in F) if (k.startsWith('rain')) F[k].visible = H.rain > .02; for (let k in F) if (F[k].face) F[k].quaternion.copy(cam.quaternion), F[k].visible = !H.morning && F[k].position.distanceTo(cam.position) > 9
  H.flame += (H.flameTo - H.flame) * (1 - exp(-dt * (H.flameTo > H.flame ? 16 : 9))); let fl = H.flame * (.90 + .07 * sin(time * 19) + .05 * sin(time * 31 + 1) + .03 * sin(time * 47))
  W.L.lamp = W.T.lamp = 0; U.lamp.value.set(1, .56, .24).multiplyScalar(fl * 1.5); U.lampAt.value.copy(H.at).add(t0.set(.002 * sin(time * 23), .022, .002 * sin(time * 17)))
  F.stick.visible = H.stick > 0; if (F.stick.visible) { F.stick.position.copy(H.base ||= V3(1, 1, .5)); F.stick.quaternion.setFromUnitVectors(up, t1.copy(H.at).sub(H.base).normalize()) }
  F.flame.visible = H.flame > .02; F.flame.position.copy(H.at).y += .021; F.flame.quaternion.copy(cam.quaternion)
  F.box.visible = H.box; spareHand(H.box ? chest(-.086, -.150 - .20 * (1 - smooth(H.boxK ?? 1)), -.437) : null, 'pinch', 'i', .5); if (H.box) { F.box.position.copy(chest(-.068, -.145 - .20 * (1 - smooth(H.boxK ?? 1)), -.44)); F.box.quaternion.copy(cam.quaternion).multiply(q0.setFromAxisAngle(t1.set(1, .25, .1).normalize(), .75)) }
  let e = cast.on && folk.ok ? H.tip : EMBER[H.pose]; H.ember += (H.emberTo - H.ember) * (1 - exp(-dt * 2.4)); F.ember.visible = !!e && H.ember > .02; if (e) { F.ember.position.copy(e); F.ember.quaternion.copy(cam.quaternion); F.ember.material.uniforms.k.value = H.ember * (.8 + .2 * sin(time * 9)) }
  H.beam += (H.beamTo - H.beam) * (1 - exp(-dt * 6)); U.torch.value = (H.pose === 'fallen' ? .52 : 1) * H.beam * (.94 + .06 * sin(time * 27)); U.own.value = H.own ? 1 : 0; if (!H.own) { U.torchAt.value.copy(H.beamAt); U.torchTo.value.copy(H.beamAim).sub(H.beamAt).normalize() }
  H.medic += (H.medicOn - H.medic) * (1 - exp(-dt * 4)); U.medic.value = H.medic * (.96 + .04 * sin(time * 21)); U.medicAt.value.copy(H.medicAt); U.medicTo.value.copy(H.medicAim).sub(H.medicAt).normalize()
  stepBeads(dt)
  for (let k of POSES) obj['ravi_' + k].material.uniforms.probe.value.set(1, .55, .9)
  U.amb.value.multiplyScalar(1.4); W.hut = H.expo; U.gap.value = 0
}
export const warm = () => { let l = cam.layers.mask, v = {}; cam.layers.set(1); for (let n of names) v[n] = obj[n].visible, obj[n].visible = true; gl.compile(scene, cam); gl.render(scene, cam); for (let n of names) obj[n].visible = v[n]; cam.layers.mask = l }
