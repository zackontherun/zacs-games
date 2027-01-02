// Ravi, the boy and Sergeant. One body with bones, three heads. The shapes began as two neighbours from Hold the Lift (tools/people).
import { Mesh, Group, SphereGeometry, BufferGeometry, BufferAttribute, Vector3, Quaternion, Matrix4, Layers } from 'three'
import { get } from './net'
import { H } from './hut'
import { W } from './world'
import { image, folkMat, furMat, flatMat, plainBin, scene, cam, gl, U } from './gfx'
import { makeBody } from './body'
import { tube, forHut } from './match'
import { talker, talk } from './talk'
const { sin, cos, max, min, abs, exp, PI, atan2, hypot, random } = Math, V = (x = 0, y = 0, z = 0) => new Vector3(x, y, z)
const headAtHut = V(), camDir = V()
const TYPES = { u2: Uint16Array, i2: Int16Array, u1: Uint8Array, i1: Int8Array }
export const folk = { get belt() { return belt },  ok: false, ready: null, ravi: null, boy: null, sgt: null, men: [] }
export const loadFolk = () => folk.ready ||= (async () => {
  const none = () => {}, [bin, raviH, boyH, sgtH, hn, b, bn] = await Promise.all([get('assets/folk.bin.gz').then(b => b.arrayBuffer()), ...['ravi_h', 'boy_h', 'sgt_h', 'folk_hn', 'folk_b', 'folk_bn'].map(f => image(`assets/${f}.webp`, none))])
  let u8 = plainBin(new Uint8Array(bin)), buf = u8.buffer.slice(u8.byteOffset, u8.byteOffset + u8.byteLength), n = new DataView(buf).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), A = {}
  for (const k in H.arrays) { const a = H.arrays[k]; if (a.length === 3 && typeof a[0] === 'string') A[k] = new TYPES[a[0]](buf, 4 + n + a[1], a[2]) }
  const pos = k => { const q = A[k], lo = H.arrays[k + '_lo'], hi = H.arrays[k + '_hi'], p = new Float32Array(q.length); for (let i = 0; i < q.length; i++) p[i] = lo[i % 3] + q[i] / 65535 * (hi[i % 3] - lo[i % 3]); return new BufferAttribute(p, 3) }
  const geo = (p, nor, uv, a) => { const g = new BufferGeometry(); g.setAttribute('position', pos(p)); g.setAttribute('normal', new BufferAttribute(A[nor], 4, true)); g.setAttribute('uv', new BufferAttribute(A[uv], 2, true)); g.setAttribute('ao', new BufferAttribute(A[a + '_ao'], 2, true)); g.setAttribute('skinIndex', new BufferAttribute(A[a + '_si'], 4)); g.setAttribute('skinWeight', new BufferAttribute(A[a + '_sw'], 4)); g.setIndex(new BufferAttribute(A[a + '_i'], 1)); return g }
  const face = w => { const g = geo(w + '_p', w + '_n', 'h_uv', 'h'); g.setAttribute('eyes', new BufferAttribute(A.h_eye, 4, true)); for (const m of ['blink', 'open', 'brows', 'smile']) g.setAttribute(m, new BufferAttribute(A[w + '_' + m], 4, true)); return g }
  folk.ravi = person(H, face('ravi'), geo('b_p', 'b_n', 'b_uv', 'b'), { head: raviH, hn, body: b, bn }, { tone: V(.470, .325, .235), size: 1 })
  folk.boy = person(H, face('boy'), geo('b_p', 'b_n', 'b_uv2', 'b'), { head: boyH, hn, body: b, bn }, { tone: V(.655, .520, .425), size: .945 })
  // Sergeant: his own name on the tag, a jockey cap, three stripes on each sleeve
  const uv = A.b_uv3 = A.b_uv.slice(); for (let i = 0; i < uv.length; i += 2) if (uv[i] > .84 * 65535 && uv[i] < .955 * 65535 && uv[i + 1] > .545 * 65535 && uv[i + 1] < .70 * 65535) { uv[i] += .063 * 65535; uv[i + 1] += .158 * 65535 }
  folk.sgt = person(H, face('sgt'), geo('b_p', 'b_n', 'b_uv3', 'b'), { head: sgtH, hn, body: b, bn }, { tone: V(.545, .400, .290), size: 1.035, more: geo('c_p', 'c_n', 'c_uv', 'c') })
  // the others in the section, seen at the track: the same two faces in other sizes and skins, name tags folded under
  const uv0 = A.b_uv4 = A.b_uv.slice(); for (let i = 0; i < uv0.length; i += 2) if (uv0[i] > .84 * 65535 && uv0[i] < .955 * 65535 && uv0[i + 1] > .545 * 65535 && uv0[i + 1] < .70 * 65535) { uv0[i] = .874 * 65535; uv0[i + 1] = .575 * 65535 }
  const plainBody = geo('b_p', 'b_n', 'b_uv4', 'b'), G = { ravi: folk.ravi.meshes.head.geometry, boy: folk.boy.meshes.head.geometry }
  folk.men = [['boy', [.62, .47, .35], 1.0], ['ravi', [.40, .27, .19], .97], ['boy', [.60, .45, .34], .955], ['ravi', [.47, .32, .23], 1.02], ['ravi', [.55, .38, .27], .96], ['boy', [.58, .43, .32], 1.025]].map(([w, t, size]) => person(H, G[w], plainBody, { head: w === 'boy' ? boyH : raviH, hn, body: b, bn }, { tone: V(...t), size, fur: 3 }))
  // that face was painted for the boy, who has been in the water for nine years. On a living recruit it needs some blood in it, and black hair
  folk.men.forEach((m, i) => m.each(u => { u.shorn.value = V(.026, .021, .018); if (![0, 2, 5].includes(i)) return; u.tan_.value = V(.80, .62, .47) }))
  folk.men.forEach((m, i) => { if ([0, 2, 5].includes(i)) for (const q of m.mats.body) q.uniforms.tan_.value = V(.92, .86, .78) })
  folk.boy.root.traverse(o => { o.renderOrder = 3 })
  // build every version of them now, not at the first scare
  for (const t of [raviH, boyH, sgtH, hn, b, bn]) gl.initTexture(t)
  for (const hut of [true, false]) { folk.ravi.place(hut); folk.boy.place(hut); folk.sgt.place(hut); gl.compile(scene, cam) }
  return folk.ok = true
})().catch(e => { console.warn('folk', e); folk.ready = null; return false })

function person(H, headG, bodyG, T, { tone, size, more, fur: hair = more ? 5 : 9 }) {
  const b = makeBody(H.bones), root = new Group(), look = V(), mats = {}, meshes = {}
  for (const [k, g, tex, nor] of [['head', headG, T.head, T.hn], ['body', bodyG, T.body, T.bn], ...(more ? [['more', more, T.body, T.bn]] : [])]) {
    mats[k] = [false, true].map(hut => folkMat({ tex, nor, head: k === 'head', hut, bones: b.out, tone, look })); const m = meshes[k] = new Mesh(g, mats[k][0]); m.frustumCulled = false; root.add(m)
  }
  // a crew cut: the scalp over and over, each time a little further out, and only where there is hair
  const q = headG.attributes.position, I = headG.index.array, keep = [], hairy = i => q.getY(i) > 1.60 && (q.getY(i) > 1.70 || q.getZ(i) < .105) && (!more || q.getY(i) < 1.75); for (let t = 0; t < I.length; t += 3) if (hairy(I[t]) || hairy(I[t + 1]) || hairy(I[t + 2])) keep.push(I[t], I[t + 1], I[t + 2])
  const scalp = new BufferGeometry(); for (const k in headG.attributes) scalp.setAttribute(k, headG.attributes[k]); scalp.setIndex(keep)
  const fur = Array.from({ length: hair }, (_, i) => { const l = (i + 1) / 10, f = new Mesh(scalp, null); f.frustumCulled = false; f.mats = mats.head.map(m => furMat(m, l)); f.material = f.mats[0]; root.add(f); return f })
  // the scans have no inside. Without this, an open mouth shows the wall behind him
  const gullet = new Mesh(new SphereGeometry(1, 12, 8), flatMat('void main(){o=vec4(.008,.004,.004,1.);}')); gullet.scale.set(.030, .021, .030); gullet.frustumCulled = false; root.add(gullet)
  root.scale.setScalar(size); root.visible = false; scene.add(root)
  const p = { root, b, look, size, meshes, mats, aim: mats.head[0].uniforms.aim.value, hut: false,
    each(f) { for (const k in mats) for (const m of mats[k]) f(m.uniforms) },
    place(hut) { p.hut = hut; for (const k in mats) { meshes[k].material = mats[k][+hut]; meshes[k].layers.set(hut ? 1 : 0) } for (const f of fur) { f.material = f.mats[+hut]; f.layers.set(hut ? 1 : 0) } gullet.layers.set(hut ? 1 : 0); root.layers.set(hut ? 1 : 0) },
    pose(f) { f(b); b.commit(); const q = b.W[b.I.head]; gullet.quaternion.copy(q); gullet.position.set(0, .006, .066).applyQuaternion(q).add(b.P[b.I.head]) } }
  mats.head[1].uniforms.aim.value = p.aim; return p
}
/** Nobody stands on both legs for long. -1 to 1: the weight goes to the right, then to the left, and rests there. */
export const shift = (t, n = 0) => Math.tanh(2.8 * sin(t * (.19 + .03 * sin(n * 5)) + n * 2.4))
/** On his feet, arms hanging, at ease. k: { bow, turn, nod, lean, sway }
 *  w: where his weight is, 1 on his left leg. feet: which foot is in front. slouch: shoulders down and forward. br: his breath.
 *  armL, armR: 'behind' (at the small of his back), 'hug' (round himself), or nothing, with a number in holdL and holdR for how far he has got. */
export function standing(k = {}) {
  return b => {
    const { P, rest, I, turn, set, follow } = b, bow = k.bow || 0, lean = k.lean || 0, sway = k.sway || 0, go = k.go || 0, w = (k.w || 0) * (1 - go), sl = k.slouch || 0, br = k.br || 0, feet = (k.feet || 0) * (1 - go)
    const ph0 = k.phase || 0, twist = go * .13 * sin(ph0)
    P[I.hips].copy(rest[I.hips]).add(V(sway * .012 + .036 * w, -.012 - .012 * abs(w) - .02 * bow - go * (.022 + .016 * abs(sin(ph0))), -.02 * bow)); set('hips', turn(.02, .10 * w - twist, sway * .012 + .060 * w)); set('spine', turn(.05 + .10 * bow + lean * .4 + .05 * sl, .04 * w, -sway * .012 - .010 * w)); set('chest', turn(.02 + .22 * bow + lean + .13 * sl - .012 * br, (k.turn || 0) * .12 - .04 * w + twist, -sway * .03 - .045 * w))
    set('neck', turn(.10 + .42 * bow + lean + .26 * sl + (k.nod || 0) * .4, (k.turn || 0) * .5, (k.tilt || 0) * .4 - .01 * w)); set('head', turn(.02 + .85 * bow + lean + .04 * sl + (k.nod || 0), k.turn || 0, (k.tilt || 0) + .035 * w)); follow('eyeL'); follow('eyeR')
    for (const [s, x] of [['L', 1], ['R', -1]]) {
      b.W[I['clav' + s]].copy(b.W[I.chest]).multiply(turn(0, -x * (.05 + .24 * sl), x * (.022 * br - .03 - .10 * sl))); b.place('clav' + s); const sh = b.place('arm' + s).clone(), hang = (k.droop || 0), how = k['arm' + s], K = how ? soft(k['hold' + s] ?? 1) : 0
      const ph = ph0 + (x < 0 ? PI : 0), sw = go * sin(ph), up = go * max(0, cos(ph)), odd = x * (k.feet || .4)
      const at = sh.clone().add(V(x * (.046 + .01 * go), -.487 + .045 * go * max(0, -sw) + .012 * odd + .006 * br, .072 + .03 * sl + .022 * odd + .05 * bow - .17 * sw)), pole = V(x * .20, -.1, -1), f = V(-x * .10, -1, .20 + .1 * bow + .10 * sl - .5 * max(0, -sw)), n = V(-x * .95, 0, -.34 + .2 * sl)
      const c = [.44 + hang + .06 * odd, .62, .30 + .08 * odd, .36]
      if (K > .002) {
        const q = b.W[I.chest], H = P[I.hips], far = how === 'behind' ? { at: V(-x * .015, H.y + .10 + (x < 0 ? .03 : 0), H.z - .165), pole: V(x * 1, .1, -.75), f: V(-x, -.30, .05), n: V(0, .1, -1), c: [.5, .6, .4, .3], by: V(x * .17, 0, -.05) } : { at: V(-x * .108, .165 - x * .026, .170).applyQuaternion(q).add(P[I.chest]), pole: V(x * .8, -1, .1), f: V(-x, .06 - x * .10, -.62), n: V(-x * .5, .05, -1), c: [.62, .70, .45, .3], by: V(x * .03, 0, .13) }
        at.lerp(far.at, K).addScaledVector(far.by, 4 * K * (1 - K)); pole.lerp(far.pole, K); f.normalize().lerp(far.f.normalize(), K); n.normalize().lerp(far.n.normalize(), K); for (let i = 0; i < 4; i++) c[i] += (far.c[i] - c[i]) * K
      }
      b.arm(s, at, pole); b.palm(s, f, n); b.fingers(s, ...c)
      b.leg(s, V(x * (.108 - .022 * go) + .0, rest[I.footL].y + .085 * up, x * .015 * (1 - go) + .055 * x * feet + .25 * sw - .03 * go), turn(.55 * up - .28 * max(0, sw) + .5 * go * max(0, -sin(ph)) * (1 - max(0, cos(ph))), x * (.17 + .10 * max(0, x * feet)) * (1 - .7 * go), 0), V(x * (.12 + .25 * max(0, -x * w)), 0, 1))
    }
  }
}
const near = a => { a %= 2 * PI; return a > PI ? a - 2 * PI : a < -PI ? a + 2 * PI : a }, clamp = (x, a, b) => max(a, min(b, x)), soft = x => (x = clamp(x, 0, 1), x * x * (3 - 2 * x))
const q0 = new Quaternion(), v0 = V(), v1 = V(), v2 = V()
/** Points one arm at something, in the body's own space. k: 0 hanging, 1 raised. */
export function reachOut(b, s, aim, k) {
  if (k < .002) return; const x = s === 'L' ? 1 : -1, sh = b.P[b.I['arm' + s]], rest = b.P[b.I['hand' + s]].clone().sub(sh), d = v0.copy(aim).normalize(), e = soft(k), L = (b.arms[0] + b.arms[1]) * (.86 + .11 * e)
  const to = rest.clone().normalize().lerp(d, e).normalize().multiplyScalar(rest.length() * (1 - e) + L * e).add(sh); b.arm(s, to, V(x * .5, -1, -.25)); const f = to.clone().sub(b.P[b.I['fore' + s]]).normalize()
  b.palm(s, v1.copy(f).addScaledVector(d, e * .8).normalize().clone(), V(-x * (1 - e) - x * .25 * e, -.96 * e, 0).normalize()); b.fingers(s, .28 + 1.05 * e, .42 + .75 * e, .20 - .12 * e, .22 + .5 * e)
}
/** One hand goes across and rubs the other shoulder. s: the hand. f, n: how that hand was resting. */
function rub(b, s, k, t, f, n) {
  if (k < .01) return; const { P, I, W } = b, x = s === 'L' ? 1 : -1, o = s === 'L' ? 'R' : 'L', e = soft(k), c = W[I.chest], knead = sin(t * 5.2) * .014
  const at = V(x * .055, .075 + knead, .085 + .5 * knead).applyQuaternion(c).add(P[I['arm' + o]]); at.lerp(P[I['hand' + s]], 1 - e); at.addScaledVector(V(0, 0, 1).applyQuaternion(c), .16 * e * (1 - e))
  b.arm(s, at, V(x * .6, -1, .35 * e - .3)); b.palm(s, f.clone().normalize().lerp(V(-x * .86, .12, -.42).applyQuaternion(c), e), n.clone().normalize().lerp(V(-x * .30, -.62, -.72).applyQuaternion(c), e)); b.fingers(s, .28 + .32 * e + knead * 6, .42 + .1 * e, .20 + .35 * e, .2)
}
/** The receiver, at his right ear. */
function atEar(b, k) {
  if (k < .01) return; const { P, I } = b, h = b.W[I.head], e = soft(k), at = V(-.155, -.045, .085).applyQuaternion(h).add(P[I.head]); at.lerp(P[I.handR], 1 - e)
  b.arm('R', at, V(-.9, -.7, .1)); b.palm('R', V(.16, .86, -.30).applyQuaternion(h), V(.93, -.10, -.30).applyQuaternion(h)); b.fingers('R', .25 + .65 * e, .4 + .6 * e, .2 + .6 * e, .4)
  const m = V(.22, -.66, .70).applyQuaternion(h).normalize(), o = V(-.96, -.08, .26).applyQuaternion(h); o.addScaledVector(m, -o.dot(m)).normalize(); W.lentAt = { p: V(-.118, .018, .058).applyQuaternion(h).add(P[I.head]), m, o }
}
/** Sitting low with his back to something and his knees up: h is the height of the seat. */
export function sitting(k = {}) {
  return b => {
    const { P, rest, I, turn, set, follow } = b, h = k.h ?? .10, slump = k.slump || 0, foot = k.foot ?? .52
    P[I.hips].set(0, h, 0); set('hips', turn(-.20 - .1 * slump, 0, 0)); const fold = k.fold || 0; set('spine', turn(.12 + .25 * slump + .30 * fold, 0, 0)); set('chest', turn(.36 + .25 * slump + .62 * fold, (k.turn || 0) * .15, .02)); set('neck', turn(.30 + .2 * slump + .55 * fold + (k.nod || 0) * .4, (k.turn || 0) * .5, (k.tilt || 0) * .4)); set('head', turn(.10 + .5 * slump + (k.nod || 0), k.turn || 0, k.tilt || 0)); follow('eyeL'); follow('eyeR')
    for (const [s, x] of [['L', 1], ['R', -1]]) {
      const spread = (k.spread || [.20, .24])[x < 0 ? 1 : 0], fz = foot + (x < 0 ? .06 : 0), ay = rest[I.footL].y + (k.floor || 0); if (k.hurt && x < 0) b.leg(s, V(-.21, ay - .015, .875), turn(-1.0, -.42, 0), V(-.45, 1, .1)); else b.leg(s, V(x * spread, ay, fz), turn(0, x * .30, 0), V(x * (k.knee || [.42, .42])[x < 0 ? 1 : 0], 1, .5)); const knee = P[I['shin' + s]].clone()
      b.W[I['clav' + s]].copy(b.W[I.chest]); b.place('clav' + s); b.place('arm' + s); const own = { at: knee.clone().add(V(-x * .06, .06, .16)), f: V(-x * .35, -.45, .8), n: V(-x * .2, -.8, -.4), curl: .5 }, ask = k['arm' + s], a = (typeof ask === 'function' ? ask(own, b) : ask) || own
      b.arm(s, a.at, a.pole || V(x * .9, -.35, -.3)); b.palm(s, a.f, a.n); b.fingers(s, a.curl ?? .4, (a.curl ?? .4) + .15, a.idx ?? (a.curl ?? .4) * .8, a.thumb ?? .25)
    }
  }
}
/** Turns towards a point in the world as far as a neck goes. Returns { turn, nod } for a pose, eyes make up the rest. */
export function facing(p, at, base, was = {}, k = 1) {
  const e = v2.copy(at), dx = e.x - p.root.position.x, dz = e.z - p.root.position.z, want = near(atan2(dx, dz) - p.root.rotation.y), up = atan2(p.root.position.y + base - e.y, hypot(dx, dz))
  was.turn = (was.turn || 0) + (clamp(want, -1.05, 1.05) - (was.turn || 0)) * k; was.nod = (was.nod || 0) + (clamp(up, -.45, .5) - (was.nod || 0)) * k; was.ex = clamp(want - was.turn, -.5, .5); was.ey = clamp(up - was.nod, -.3, .3); return was
}
// The sitting rig supplies a target 6 cm above and 16 cm past each knee.
// Bring the wrists back onto the thighs and relax the two hands differently.
function restOnKnee(side, turn) {
  return target => {
    const left = side > 0
    target.at.add(V(.015 * side, left ? .065 : .098, left ? -.245 : -.255))
    target.pole = V(side * .43, -.56, -.85)
    target.f = V(left ? -.37 : .55, -.13, 1)
    target.n = V(-side * .27, -1, -.13)
    target.curl = (left ? .60 : .69) + .085 * turn
    target.idx = left ? .49 : .54
    target.thumb = left ? .31 : .23
    return target
  }
}
// In the seated close-up the shared rig stretches the fingertips past
// the knees. Shorten the digits from the knuckles, keeping the palm full
// width. Apply the same transform to both links so the joints stay joined.
const fingerChains = [['idxa','idxb'],['fina','finb'],['thua','thub']]
function relaxHands({ I, P, out }) {
  for (const side of 'LR') {
    for (const chain of fingerChains) {
      const pivot = P[I[chain[0]+side]]
      const scale = chain[0] === 'thua' ? .93 : .84
      for (const bone of chain) {
        const at = 16 * I[bone+side]
        for (let k=0; k<15; k++) out[at+k] *= scale
        out[at+12] += (1-scale)*pivot.x
        out[at+13] += (1-scale)*pivot.y
        out[at+14] += (1-scale)*pivot.z
      }
    }
  }
}
export const cast = { cant: 0, cantTo: 0, stoop: 0, stoopK: 0, loom: .34, on: true, t: 0, ravi: {}, it: {}, blinkAt: 0 }
/** Everybody the game wants to see standing somewhere, once a frame. The old figures stay as places and switches. */
export function stepFolk(dt, fig, obj, him, boy) {
  if (!folk.ok || !cast.on) { if (folk.ok) folk.ravi.root.visible = folk.boy.root.visible = false; return }
  cast.t += dt; const t = cast.t; W.foot = 0; cast.cant += (cast.cantTo - cast.cant) * (1 - exp(-dt * 1.6)); cast.stoopK += (cast.stoop - cast.stoopK) * (1 - exp(-dt * 1.2)); cast.ravi.ear = (cast.ravi.ear || 0) + ((him.ear ? 1 : 0) - (cast.ravi.ear || 0)) * (1 - exp(-dt * 5)); cast.ravi.rub = (cast.ravi.rub || 0) + ((him.rub ? 1 : 0) - (cast.ravi.rub || 0)) * (1 - exp(-dt * 4))
  if (W.stay) talk(him.say ||= talker(), him.voice, dt, 1)
  for (const [k, p] of [['ravi', folk.ravi], ['it', folk.boy]]) {
    if (k === 'ravi') { cig(false); if (belt) belt.visible = false; if (H.on && H.pose) { obj.fig_ravi.visible = false; hutRavi(dt, obj); continue } p.b.away.L = false }
    const f = fig[k], o = obj['fig_' + k], c = cast[k], bed = k === 'ravi' && !cam.layers.test(LAYER1); p.each(u => { u.dead.value = bed ? him.dead ?? him.mood.dead : k === 'it' ? (f.x > 55 ? .16 : f.dead || 0) : f.dead || 0; u.bump.value = k === 'it' ? 1 - .85 * min(1, 2 * max(0, (f.dead || 0) - .5)) : 1; u.shine.value = bed ? him.shine ?? him.mood.shine : f.x < 55 ? f.shine || 0 : 0 }); o.visible = false; if (k === 'ravi' && !cam.layers.test(LAYER1)) { p.meshes.body.visible = !cast.nobody; if (him.state === 'sit') { seatHim(dt, him, true); continue } if (him.state === 'lie') { layHim(him); continue } } else p.meshes.body.visible = true
    p.root.visible = !!f.on; if (!f.on) { c.turn = c.nod = c.go = 0; c.x = c.z = undefined; continue }
    const hut = cam.layers.test(LAYER1); if (p.hut !== hut || !p.set) { p.place(hut); p.set = true }
    const gone = dt ? hypot(f.x - (c.x ?? f.x), f.z - (c.z ?? f.z)) : 0, stride = gone < .25 && dt ? min(1, gone / dt / .45) : 0; c.x = f.x; c.z = f.z; c.go = (c.go || 0) + (stride - (c.go || 0)) * (1 - exp(-dt * 7)); c.phase = (c.phase || 0) + gone * 6.2;
    p.root.position.set(f.x, c.go > .1 ? 0 : f.y || 0, f.z); p.root.rotation.set(f.rx || 0, f.yaw, f.rz || 0); const mine = him.state === 'stand', stare = mine && him.follow || f.sees, grim = mine && him.stare && k === 'ravi' ? .20 : 0, w = stare ? facing(p, cam.position, 1.60 * p.size, c, dt ? 1 - exp(-dt * (f.sees ? 1.4 : him.stare ? 6 : 2.4)) : 1) : Object.assign(c, { turn: 0, nod: 0, ex: 0, ey: 0 })
    const say = k === 'it' ? talk(c.say ||= talker(), boy.voice || (him.boy ? him.voice : null), dt, 1) : him.say || talker()
    c.grin = (c.grin || 0) + ((mine && him.smile || 0) - (c.grin || 0)) * (dt ? 1 - exp(-dt * 1.1) : 1); c.hug = (c.hug || 0) + ((k === 'it' ? boy.hug : 0) - (c.hug || 0)) * (dt ? 1 - exp(-dt * 1.3) : 1); c.loom = (c.loom || 0) + ((grim ? cast.loom : 0) - (c.loom || 0)) * (dt ? 1 - exp(-dt * 2.2) : 1); const bow = k === 'it' ? boy.bow : c.loom + (mine ? cast.stoopK : 0), br = sin(t * 1.5)
    const riding = k === 'it' && f.x > 55
    if (riding) {
      // His eyes find the window first. Limit the neck turn and let the
      // shoulders take the remainder while the pelvis stays on the bench.
      const turn = soft((f.yaw - .9) / .7)
      const glance = soft(turn * 6) - soft(turn * 1.25)
      const sway = sin(t * 2.1) * .012 + sin(t * 3.7) * .006
      p.root.position.y = .11
      p.root.rotation.set(0, .29, 0)
      w.ex = .04 + .23 * glance + .11 * turn
      w.ey = .17 * (1 - turn) + .012 * br
      p.pose(sitting({
        h: .696, floor: .14, foot: .39, spread: [.16, .18],
        turn: .54 + .54 * turn, tilt: -.048 + sway,
        nod: .046 - .122 * turn + .012 * br, slump: .30 + .022 * br + sway,
        armL: restOnKnee(1, turn), armR: restOnKnee(-1, turn)
      }))
      relaxHands(p.b)
    } else p.pose(b => { standing({ bow, turn: w.turn, nod: w.nod + grim + .008 * br + .05 * say.beat, tilt: k === 'it' ? .17 * (f.dead || 0) : .05 * (f.ease || 0) + (mine ? cast.cant : 0), lean: .006 * br, sway: .35 * sin(t * .53), go: c.go, phase: c.phase, droop: k === 'it' ? -.12 : 0, br, w: k === 'it' ? -.35 : (f.ease || .25) * shift(t, 1.3), slouch: k === 'it' ? .55 : .12, feet: k === 'it' ? .15 : -.5, ...(k === 'it' && c.hug > .01 && { armL: 'hug', armR: 'hug', holdL: c.hug * (boy.side === 'L' ? 1 - boy.arm : 1), holdR: c.hug * (boy.side === 'R' ? 1 - boy.arm : 1) }) })(b); if (k === 'it') { reachOut(b, boy.side, boy.aim, boy.arm); if (boy.grip) b.fingers(boy.side, 1.30, 1.25, 1.15, .55) } else { if (W.stay) rub(b, 'L', c.rub, t, V(.06, -1, .1), V(-.9, 0, -.25)); else rub(b, 'R', c.rub, t, V(-.06, -1, .1), V(.9, 0, -.25)); atEar(b, c.ear || 0) } })
    if (k === 'ravi') { W.lent = c.ear > .02 ? c.ear : 0; if (W.lent) { p.root.updateMatrixWorld(); W.lentAt.p.applyMatrix4(p.root.matrixWorld); W.lentAt.m.transformDirection(p.root.matrixWorld); W.lentAt.o.transformDirection(p.root.matrixWorld) } }
    if (t > cast.blinkAt + .18) cast.blinkAt = t + 2.2 + random() * 3.4; const bl = him.stare || k === 'it' ? 0 : t > cast.blinkAt && t < cast.blinkAt + .18 ? sin((t - cast.blinkAt) / .18 * PI) : 0
    const lids = riding ? .19 + .48 * w.ey + .025 * br : max(bl, k === 'it' ? bow * .55 : 0)
    p.look.set(lids, riding ? .034 + .018 * br : max((mine || W.stay) && k !== 'it' ? say.open * .9 : 0, k === 'it' ? max(say.open * .85, .24 * max(0, (f.dead || 0) - .5) * 2) : 0), riding ? -.11 : k === 'it' ? (c.ache || 0) + .3 * say.beat : .35 * say.beat)
    c.ache = (c.ache || 0) + ((k === 'it' ? boy.sad : 0) - (c.ache || 0)) * (dt ? 1 - exp(-dt * 1.4) : 1); p.each(u => { u.grin.value = .40 * say.wide - .55 * c.ache + c.grin }); p.aim.set(w.ex, -(w.ey - grim - (k === 'it' ? 0 : .8 * c.loom))); p.each(u => { u.gain.value = (f.gain ?? .5) * (hut ? GAIN.hut : GAIN.bunk)[k]; u.probe.value.set(f.lit ?? 1.1, .06, f.warm || .30); u.soaked.value = k === 'it' ? 1 : .8 })
  }
}
const away = (c, want, k) => { c.turn = (c.turn || 0) + (clamp(want, -1.05, 1.05) - (c.turn || 0)) * k; c.nod = (c.nod || 0) + (.18 - (c.nod || 0)) * k; c.ex = clamp(want - c.turn, -.4, .4); c.ey = 0; return c }
/** Him on the edge of the bed: upright, hands on his thighs. him.js still decides where he is and which way he looks. */
export function seatHim(dt, him, on) {
  const p = folk.ravi, c = cast.sit ||= {}; if (!on) return; p.root.visible = true; if (p.hut || !p.set) { p.place(false); p.set = true }
  p.root.position.set(him.x + .16, 0, him.z); p.root.rotation.set(0, -PI / 2, 0); const w = him.follow ? facing(p, him.mark || cam.position, 1.24, c, dt ? 1 - exp(-dt * (him.ease || (him.stare ? 7 : 2.6))) : 1) : away(c, near((him.glance || 0) + (him.face ?? -PI / 2) + PI / 2), dt ? 1 - exp(-dt * 3) : 1), grim = him.stare && him.follow ? .16 : 0, br = sin(cast.t * 1.4)
  const T = cast.t, still = c.still = (c.still || 0) + ((him.stare ? 1 : 0) - (c.still || 0)) * (1 - exp(-dt * 1.5)), sway = (1 - .8 * still) * (sin(T * .37) + .5 * sin(T * .83 + 1)), pick = soft(1.6 * sin(T * .55) - .5), slide = soft(1.8 * sin(T * .23 + 2) - .6)
  const arm = x => ({ at: V((x > 0 ? .088 : -.158) + .006 * sway, .672 + .004 * br, (x > 0 ? .205 : .245) - (x > 0 ? .035 * slide : 0)), f: V(-x * .30 - (x > 0 ? .12 * slide : 0), -.16, 1), n: V(-x * .12, -1, -.12), curl: x > 0 ? .46 + .10 * slide : .34 + .24 * pick, idx: x > 0 ? .28 : .24 + .30 * pick * abs(sin(T * 2.3)), thumb: x > 0 ? .32 : .30 + .22 * pick * sin(T * 2.3), pole: V(x * .55, -.30, -1) })
  p.pose(b => { sitting({ h: .575, foot: .40, turn: w.turn + .020 * sway, nod: w.nod + grim - .10 + .008 * br + .012 * sway + .045 * (him.say?.beat || 0), tilt: .035 * sway - .05 * still, slump: .25 + .03 * br + .05 * sway, spread: [.02, .20], knee: [.10, .46], armL: arm(1), armR: arm(-1) })(b); rub(b, 'R', cast.ravi.rub, cast.t, arm(-1).f, arm(-1).n) })
  const b = him.lids || 0, t = cast.t; if (t > cast.blinkAt + .18) cast.blinkAt = t + 2.2 + random() * 3.4; const bl = him.stare ? 0 : t > cast.blinkAt && t < cast.blinkAt + .18 ? sin((t - cast.blinkAt) / .18 * PI) : 0
  p.look.set(max(b, bl), him.mouth * .9, 0); p.aim.set(w.ex, -(w.ey - grim)); p.each(u => { u.grin.value = .40 * (him.say?.wide || 0); u.gain.value = GAIN.bunk.ravi * .40; u.probe.value.set(1.0, .06, .30); u.soaked.value = .8 })
}
export const GAIN = { bunk: { ravi: 1.5, it: 2.4 }, hut: { ravi: 1.5, it: 2.0 } }
const LAYER1 = new Layers(); LAYER1.set(1)

// ---- Ravi in the range hut -------------------------------------------------------
// hut.js says what he does (H.pose, glance, nod, tilt, brow, smile, arm, voice). Here he does it.
const S = { was: '', t: 0, turn: 0, nod: 0, tilt: 0, brow: 0, smile: 0, open: 0, look: 0, up: 1, glance: 0, bow: 0, ex: 0, ey: 0, dart: 0, next: 0, blink: 1, out: 0, shut: false, twist: 0, unfold: 0, rub: 0, face: {} }
const wrist = { at: V(), arm: V() }, m0 = new Matrix4(), OFFER = V(.435, .475, .267)   // where he holds his fist out, from the place he sits
let smoke = null
function cig(on) { if (smoke) smoke.visible = on; if (!on) H.tip = null }
/** The cigarette, from the filter at `at` along `dir`, both in his own space. */
function hold(p, at, dir) {
  if (!smoke) { smoke = tube([[0, 0, 0], [0, .021, 0]], .0041, [206, 150, 88]); const w = tube([[0, .021, 0], [0, .074, 0]], .0040, [226, 222, 210]), e = tube([[0, .074, 0], [0, .079, 0]], .0037, [70, 62, 58]); smoke.add(w, e); smoke.traverse(o => { o.layers.set(1); o.frustumCulled = false; forHut(o.material) }); scene.add(smoke) }
  p.root.updateMatrixWorld(); smoke.position.copy(at).applyMatrix4(p.root.matrixWorld); const d = v2.copy(dir).transformDirection(p.root.matrixWorld); smoke.quaternion.setFromUnitVectors(v1.set(0, 1, 0), d); smoke.visible = true; (H.tip ||= V()).copy(smoke.position).addScaledVector(d, .080); H.follow?.()
}
const mixed = (a, b, k) => ({ at: a.at.clone().lerp(b.at, k), f: a.f.clone().normalize().lerp(b.f.clone().normalize(), k), n: a.n.clone().normalize().lerp(b.n.clone().normalize(), k), curl: a.curl + (b.curl - a.curl) * k, idx: (a.idx ?? a.curl * .8) + ((b.idx ?? b.curl * .8) - (a.idx ?? a.curl * .8)) * k, thumb: (a.thumb ?? .25) + ((b.thumb ?? .25) - (a.thumb ?? .25)) * k, pole: (a.pole || V(0, -1, -.3)).clone().lerp(b.pole || V(0, -1, -.3), k) })
/** What he does with his face and his head, eased. Runs once a frame. */
function mind(dt) {
  const s = S, fresh = s.was !== H.pose; s.t += dt; if (fresh) { s.twist = s.unfold = 0; s.was = H.pose; s.face = {}; s.out = 0; s.shut = false } const e = r => dt && !fresh ? 1 - exp(-dt * r) : fresh ? 1 : 0, to = (n, v, r) => { s[n] += (v - s[n]) * e(r) }
  const T = talk(s.say ||= talker(), H.voice, dt); s.open = T.open; to('rub', H.rub || 0, 4); to('brow', H.brow + .10 * T.live, 4.6); to('smile', H.smile, 4.6); to('glance', H.glance + .02 * sin(s.t * 1.6), 4.6); to('bow', H.nod + .017 * sin(s.t * 2.3), 4.6); to('tilt', H.tilt * 1.4 + .012 * sin(s.t * 1.23) + (T.n % 2 ? .05 : -.03) * T.live, 4.6); to('up', clamp((H.arm + .62) / .46, 0, 1) + .06 * sin(s.t * 1.9) + .12 * T.live, 3.2)
  if (s.t > s.next) { s.next = s.t + .55 + random() * 1.8; s.dart = (random() - .5) * .10 }
  // no two blinks alike: some slow, now and then two together, and none while he is hiding something
  const long = s.wink || .17; if (s.t > s.blinkAt + long || !s.blinkAt) { s.blinkAt = s.t + (random() < .16 ? .12 : 1.3 + 4.6 * random() ** 1.7); s.wink = .13 + .13 * random() ** 2 } if (H.gaze && s.t > s.blinkAt - .05 && s.t < s.blinkAt) s.blinkAt = s.t + .5; s.blink = s.t > s.blinkAt && s.t < s.blinkAt + long ? sin(((s.t - s.blinkAt) / long) ** .8 * PI) : 0
  to('look', H.gaze ? 1 : 0, 14); if (H.gaze) (s.gaze ||= V()).copy(H.gaze)
}
function hutRavi(dt, obj) {
  U.gash.value.w = 0
  const p = folk.ravi, s = S, k = H.pose, o = obj['ravi_' + k]; if (k === 'carried') return carried(dt, p, obj); for (const q of ['lean', 'sit', 'fallen', 'slump']) obj['ravi_' + q].visible = false; if (!p.hut || !p.set) { p.place(true); p.set = true } mind(dt); p.root.visible = true
  const floor = !!o.userData.turn
  if (k === 'slump') { p.root.position.set(.42, 0, 1.25); p.root.rotation.set(0, PI - .10, 0) } else { p.root.position.set(o.position.x, floor ? 0 : o.position.y, o.position.z); p.root.rotation.set(0, .814 + (o.userData.turn || 0), 0) }
  if (H.moved && (floor || k === 'slump')) { H.moved(p.root.position); p.root.rotation.y += H.moved.turn }
  arrange(p); const dark = k === 'slump'
  // Let the lids follow a downward glance without hiding the iris.
  // The full blink and the closed eyes under the phone take precedence.
  const down = clamp(s.ey, 0, .42)
  const resting = k === 'lean' ? .21 : .045 + .075 * clamp(s.smile, 0, 1)
  const lids = resting + .28 * down
  const T = s.say || talker(); p.look.set(dark ? 1 : lids + (1 - lids) * s.blink, s.open * .95, s.brow * .7 + .5 * T.beat)
  p.aim.set(s.ex, -s.ey)
  // your torch, an arm's length from his face, would turn him into somebody else
  const q = headAtHut.copy(p.root.position).setY(1).sub(cam.position).normalize(), lit = Math.min(1.4, H.beam || 0) * clamp((q.dot(cam.getWorldDirection(camDir)) - .55) / .4, 0, 1) * (H.own || floor ? 0 : 1)
  p.each(u => { u.grin.value = dark ? 0 : clamp(s.smile, 0, 1) * .75 + .45 * T.wide; u.gain.value = 1.25 / (1 + .85 * lit); u.soaked.value = dark || floor ? 1 : .35; u.dead.value = H.cold ? .46 : 0; u.probe.value.set(.5, .3, .3) })
}
/** How far his eyes have to go to look at a place, his head staying where it is. */
function eyesTo(p, at, s) { const x = at.x - p.root.position.x, z = at.z - p.root.position.z, r = hypot(x, z); return [clamp(near(atan2(x, z) - p.root.rotation.y) - s.turn, -.42, .42), clamp(atan2(p.root.position.y + .80 - at.y, r) - s.nod * .6, -.30, .42)] }
/** Puts his bones where the moment wants them. Also called by offer(), so a hand is never a frame behind. */
function arrange(p) {
  const s = S, k = H.pose, br = .010 * sin(s.t * 1.3)
  if (k === 'slump') { p.b.away.L = s.shut; p.pose(slumped()); strap(p); return done(p) }
  const o = p.root, floor = o.position.y === 0, w = facing(p, cam.position, .80, s.face, .08), look = 1 - min(1, abs(s.glance) * 2.2); s.turn = clamp(w.turn * look * .85 + s.glance * 1.5, -1.2, 1.2); s.nod = w.nod * look * .7; s.ex = clamp(w.ex * look + s.dart + clamp(s.glance * .25, -.12, .12), -.5, .5); s.ey = clamp(w.ey * look + s.bow * .2, -.3, .3); p.b.away.L = s.shut
  if (s.look > .01) { const e = eyesTo(p, s.gaze, s); s.ex += (e[0] - s.ex) * s.look; s.ey += (e[1] - s.ey) * s.look }
  if (k === 'lean') {
    s.ex = 0; s.ey = .42
    const mouth = b => V(0, .008, .105).applyQuaternion(b.W[b.I.head]).add(b.P[b.I.head]), cup = x => (own, b) => { const m = mouth(b), f = V(0, -.18, 1).applyQuaternion(b.W[b.I.head]); return { at: m.clone().addScaledVector(f, .055).add(V(x * .085, -.125, -.02)), f: V(-x * .42, .78, .42), n: V(-x * .92, -.05, -.30), curl: .45, idx: .30, thumb: .15, pole: V(x, -.8, -.1) } }
    p.pose(sitting({ h: .115, foot: .50, floor: -.402, slump: .1, fold: .62 + br, spread: [.05, .24], knee: [.14, .50], turn: .10, nod: -.18, armL: cup(1), armR: cup(-1) }))
    const b = p.b, m = mouth(b), q = b.W[b.I.head]; hold(p, m.addScaledVector(V(0, -.2, 1).applyQuaternion(q).normalize(), -.012), V(.10, -.16, 1).applyQuaternion(q).normalize()); return done(p)
  }
  const T1 = s.say || talker(), lift = clamp(s.up + .16 * T1.beat, 0, 1.12), rest = { at: V(-.13, .115 + .20, .40), f: V(.25, -.25, 1), n: V(.35, -.9, -.1), curl: .55, idx: .30, thumb: .35, pole: V(-.9, -.5, -.3) }, high = { at: V(-.175, .115 + .40, .34), f: V(.36, .80, .28), n: V(.62, -.10, -.72), curl: .55, idx: .28, thumb: .45, pole: V(-.75, -.9, -.1) }
  const right = floor ? (own, b) => guard(b, .06, .07) : mixed(rest, high, soft(lift)), T = OFFER, open = { at: V(.205, .385 + .055 * T1.beat, .425), f: V(-.22 - .2 * T1.beat, .34, 1), n: V(-.55, .78, -.30), curl: .42 - .16 * T1.beat, idx: .20, thumb: .05, pole: V(.9, -.9, -.3) }, left = own0 => { const own = !floor && T1.hand > .01 ? mixed(own0, open, soft(T1.hand)) : own0; if (s.out < .002) return own; const to = H.offerAt ? p.root.worldToLocal(v0.copy(H.offerAt)).clone() : p.root.worldToLocal(V(T.x, T.y, T.z).applyQuaternion(q0.setFromAxisAngle(v0.set(0, 1, 0), (o.rotation.y - .814))).add(v1.set(o.position.x, floor ? -.04 : o.position.y, o.position.z))); return mixed(own, { at: to, f: V(-.12, .35, 1), n: V(-1, -.05, 0), curl: 1.45, idx: 1.35, thumb: .8, pole: V(.7, -1, -.2) }, soft(s.out)) }
  p.root.updateMatrixWorld(); p.pose(b => { sitting({ hurt: floor, h: floor ? .095 : .115, foot: floor ? .44 : .50, floor: floor ? 0 : -.402, slump: (floor ? .55 : .30) + br, fold: floor ? 0 : .16, spread: floor ? [.17, .25] : [.05, .24], knee: floor ? null : [.14, .50], turn: s.turn, nod: s.nod + s.bow + .085 * T1.beat - (floor ? .32 : .22), tilt: s.tilt, armL: left, armR: right })(b); if (s.rub > .01) rub(b, 'L', s.rub, s.t, V(-.35, -.45, .8), V(-.2, -.8, -.4)) })
  if (floor) strap(p); if (!floor && !H.nosmoke) { const b = p.b, a = b.P[b.I.idxbR].clone().lerp(b.P[b.I.finbR], .5), f = a.clone().sub(b.P[b.I.handR]).normalize(), n = V(.62, -.10, -.72).applyQuaternion(q0.identity()); const out = V().crossVectors(b.P[b.I.idxaR].clone().sub(b.P[b.I.finaR]).normalize(), f).normalize(); if (out.dot(v0.set(0, .2, 1)) < 0) out.negate(); hold(p, a.addScaledVector(f, .012).addScaledVector(out, -.022), out.addScaledVector(f, .25).normalize()) } else cig(false)
  done(p)
}
/** On his back between two people who came for him. H.litter: where the middle of the stretcher is, and which way his head points. */
function carried(dt, p, obj) {
  const s = S, L = H.litter; for (const q of ['lean', 'sit', 'fallen', 'slump']) obj['ravi_' + q].visible = false; if (!p.hut || !p.set) { p.place(true); p.set = true } mind(dt); p.b.away.L = false; cig(false)
  p.pose(b => { standing({ nod: .12 + .02 * sin(s.t * 1.1), turn: .22, droop: .2 })(b); const c = b.P[b.I.chest]; b.arm('R', c.clone().add(V(-.02, -.10, .17)), V(-1, -.4, .2)); b.palm('R', V(.9, .1, .25), V(.1, -.1, -1)); b.fingers('R', .35, .5, .3, .2) })
  p.root.visible = true; p.root.rotation.set(-PI / 2, 0, L.yaw, 'YXZ'); p.root.quaternion.setFromAxisAngle(v0.set(0, 1, 0), L.yaw).multiply(q0.setFromAxisAngle(v1.set(1, 0, 0), -PI / 2)); p.root.position.set(L.x - sin(L.yaw) * -.86, L.y + .135, L.z - cos(L.yaw) * -.86)
  strap(p); p.look.set(.30 + .7 * s.blink, 0, .3); p.aim.set(.1, -.05); p.each(u => { u.grin.value = .15; u.gain.value = 1.25; u.soaked.value = 1; u.probe.value.set(.5, .3, .3) })
}
/** Down on one knee, working on something low in front of them. k: { work: where the hands are, in the body's own space } */
export function kneeling(k = {}) {
  return b => {
    const { P, rest, I, turn, set, follow } = b, n = sin((k.t || 0) * 2.3), w = k.work || V(0, .34, .50)
    P[I.hips].set(0, .50 + .006 * n, -.06); set('hips', turn(.22, 0, 0)); set('spine', turn(.42, 0, 0)); set('chest', turn(.70, 0, .03 * n)); set('neck', turn(.74 + (k.nod || 0) * .4, (k.turn || 0) * .5, 0)); set('head', turn(.86 + (k.nod || 0), k.turn || 0, 0)); follow('eyeL'); follow('eyeR')
    b.leg('R', V(-.13, rest[I.footL].y + .03, -.36), turn(1.05, -.1, 0), V(-.1, -.5, 1)); b.leg('L', V(.17, rest[I.footL].y, .34), turn(0, .2, 0), V(.2, .6, 1))
    for (const [s, x] of [['L', 1], ['R', -1]]) { b.W[I['clav' + s]].copy(b.W[I.chest]); b.place('clav' + s); b.place('arm' + s); b.arm(s, w.clone().add(V(x * .085, .05 + x * .016 * n, x * .02 * n)), V(x * .9, -.3, -.3)); b.palm(s, V(-x * .45, -.55, .7), V(-x * .5, -.8, -.2)); b.fingers(s, .55 + .1 * x * n, .6, .45, .3) }
  }
}
/** One hand on the bad leg, just above the knee, where he has pulled his belt tight. */
const above = b => b.P[b.I.thighR].clone().lerp(b.P[b.I.shinR], .66)
const guard = (b, up = 0, back = 0) => { const d = b.P[b.I.shinR].clone().sub(b.P[b.I.thighR]).normalize(); return { at: above(b).addScaledVector(d, -.115 - back).add(V(-.015 + back * .3, .125 + up, 0)), f: d.clone().add(V(.10, -.42, 0)), n: V(.10, -1, -.15), curl: .62, idx: .55, thumb: .5, pole: V(-1, .1, -.5) } }
let belt = null
function strap(p) {
  if (!belt) { belt = new Group(); const r = tube([[0, -.024, 0], [0, .024, 0]], .108, [104, 88, 58], 20), k = tube([[0, -.017, 0], [0, .017, 0]], .015, [168, 158, 120], 8); k.position.set(0, 0, .110); const e = tube([[0, 0, 0], [0, -.12, 0]], .010, [104, 88, 58], 6); e.position.set(.03, .01, .112); e.rotation.set(-.35, 0, .5); belt.add(r, k, e); belt.traverse(o => { o.layers.set(1); o.frustumCulled = false; if (o.material) { forHut(o.material); o.material.uniforms.gain.value = 1.15 } }); scene.add(belt) }
  p.root.updateMatrixWorld(); const b = p.b, a = b.P[b.I.thighR].clone().applyMatrix4(p.root.matrixWorld), c = b.P[b.I.shinR].clone().applyMatrix4(p.root.matrixWorld), d = c.sub(a); const f = b.P[b.I.footR].clone().applyMatrix4(p.root.matrixWorld), g = a.clone().addScaledVector(d, 1).lerp(f, .12); U.gash.value.set(g.x, g.y, g.z, H.cold ? .46 : .01); belt.position.copy(a).addScaledVector(d, .66).add(v0.set(0, -.006, 0)); belt.quaternion.setFromUnitVectors(v1.set(0, 1, 0), d.normalize()); belt.visible = true
}
function done(p) { const b = p.b; p.root.updateMatrixWorld(); wrist.at.copy(b.P[b.I.handL]).applyMatrix4(p.root.matrixWorld); wrist.arm.copy(b.P[b.I.foreL]).sub(b.P[b.I.handL]).normalize().transformDirection(p.root.matrixWorld) }
/** Found too late: turn 0 to 1 rolls his closed hand over, open 0 to 1 lets go of what is in it. Returns the wrist, the middle of the palm and the way across it. */
export function otherPalm(turn, open) {
  S.twist = turn; S.unfold = open; if (folk.ravi.root.visible && H.pose) arrange(folk.ravi)
  const b = folk.ravi.b, m = folk.ravi.root.matrixWorld, q = b.W[b.I.handL], at = b.P[b.I.handL], go = v => v.clone().applyMatrix4(m), ax = b.axes('L'), f = ax.f.clone().applyQuaternion(q), n = ax.n.clone().applyQuaternion(q), x = ax.x.clone().applyQuaternion(q)
  return { at: go(at), palm: go(at.clone().addScaledVector(f, .078).addScaledVector(n, .021)), along: x.clone().addScaledVector(f, .55).normalize().transformDirection(m), up: n.clone().transformDirection(m), arm: wrist.arm.clone() }
}
/** His left hand: k is how far it is held out, shut leaves it to the closer hand in match.js. Returns his wrist and the way his forearm runs back. */
export function leftHand(k, shut) { const s = S; if (s.was !== H.pose) mind(0); s.out = k; s.shut = shut; if (folk.ravi.root.visible && H.pose) arrange(folk.ravi); return wrist }
/** Asleep on his feet, nearly: his back to the wall, one leg out, his chin on his chest. */
function slumped() {
  return b => {
    const { P, rest, I, turn, set, follow } = b
    P[I.hips].set(0, .095, 0); set('hips', turn(-.30, 0, .03)); set('spine', turn(.02, 0, .05)); set('chest', turn(.20, .04, .11)); set('neck', turn(.30, .14, .24)); set('head', turn(.34, .30, .42)); follow('eyeL'); follow('eyeR')
    b.leg('R', V(-.19, rest[I.footL].y - .015, .885), turn(-1.05, -.42, 0), V(-.5, 1, .1)); b.leg('L', V(.15, rest[I.footL].y - .01, .50), turn(-.55, .95, .1), V(1, .30, .35))
    // the other hand: closed on the floor beside him, until you turn it over and the fingers let go
    const w = soft(S.twist), u = S.unfold, f = V(-.30, -.16 + .10 * w, 1).normalize(), n = V(-.25, -.95, .1).applyAxisAngle(f, 2.72 * w), cu = 1.42 - 1.20 * u
    const g = guard(b), arms = { R: [g.at, g.f, g.n, g.curl, g.idx, g.thumb, g.pole], L: [V(.200 - .045 * w, .155 - .040 * w, .205 - .005 * w), f, n, cu, 1.36 - 1.22 * u, .95 - .85 * u, V(1, -.35 - .5 * w, -.3)] }
    for (const [s, x] of [['L', 1], ['R', -1]]) { const a = arms[s]; b.W[I['clav' + s]].copy(b.W[I.chest]); b.place('clav' + s); b.place('arm' + s); b.arm(s, a[0], a[6] || V(x * .9, .1, -.5)); b.palm(s, a[1], a[2]); b.fingers(s, a[3], a[3] + .2, a[4], a[5]) }
  }
}

/** In bed: only his head, on the pillow. him.pillow says where his eyes are and which way his face looks. */
const flat = standing({ nod: -.05 })
function layHim(him) {
  const p = folk.ravi, w = him.pillow; if (!w) return; if (p.hut || !p.set) { p.place(false); p.set = true } p.root.visible = true; p.b.away.L = false; p.pose(b => { flat(b); rub(b, 'R', cast.ravi.rub, cast.t, V(-.06, -1, .1), V(.9, 0, -.25)) })
  p.root.quaternion.setFromRotationMatrix(w.m); const e = v0.copy(p.b.P[p.b.I.eyeL]).add(p.b.P[p.b.I.eyeR]).multiplyScalar(.5).applyQuaternion(p.root.quaternion); p.root.position.copy(w.at).sub(e)
  p.look.set(him.lidsNow || 0, him.mouth * .9, 0); p.aim.set(0, 0); p.each(u => { u.grin.value = .40 * (him.say?.wide || 0); u.gain.value = GAIN.bunk.ravi * .42; u.probe.value.set(1.0, .06, .30); u.soaked.value = .8 })
}
