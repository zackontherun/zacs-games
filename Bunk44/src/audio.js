// Sound with a place. Everything outside the door is muffled by it; the phone lives in one ear.
import CLIPS from './clips'
import { cam } from './gfx'
import { get } from './net'
import { Vector3 } from 'three'
let ctx, master, dry, room, out, outF, outG, phoneIn, phoneG, buf = {}, loops = {}, live = new Set()
export const A = { ready: false, vol: 1, muffle: 0, inside: 0 }
const raw = {}, FILES = ['voice', 'fx', 'rain', 'air', 'night', 'fan', 'dread', 'zinc']
/** What each long recording does as soon as it can be heard. */
const AMBIENT = {
  rain() { loop('rain', .19, { at: [0, 2, 9] }); loop('rain', .11, { via: out, at: [0, 1.5, -2.4], rate: .93 }) }, night() { loop('night', .10, { at: [0, 1.5, 10] }) },
  zinc() { loop('zinc', .20, { at: [0, 2.6, -.3] }, 'zinc') }, air() { loop('air', .10, {}) }, fan() { loop('fan', .07, { at: [0, 2.7, 2.6] }) }, dread() { loop('dread', 0, {}, 'dread') }
}
export const fetchAudio = tick => Promise.all(FILES.map(k => get(`assets/${k}.mp3`).then(b => b.arrayBuffer()).then(b => { raw[k] = b; tick?.(); decode(k) }).catch(() => { A.missing = true })))
/** Needs both the file and a player who has touched the screen, in either order. */
async function decode(k) { let b = raw[k]; if (!ctx || !b) return; raw[k] = null; await new Promise(ok => { let d = ctx.decodeAudioData(b, x => { buf[k] = x; ok() }, ok); d?.catch?.(ok) }); if (buf[k]) AMBIENT[k]?.() }
export async function start() {
  if (ctx) { ctx.resume(); return }
  if (!(window.AudioContext || window.webkitAudioContext)) return
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback' } catch {}
  ctx = new (window.AudioContext || window.webkitAudioContext)(); A.ctx = ctx; ctx.resume()
  let comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 5; comp.attack.value = .004; comp.release.value = .22; master = ctx.createGain(); master.gain.value = 0; master.gain.linearRampToValueAtTime(1, ctx.currentTime + 1.2); master.connect(comp); let lim = ctx.createDynamicsCompressor(); lim.threshold.value = -4; lim.knee.value = 2; lim.ratio.value = 20; lim.attack.value = .001; lim.release.value = .09; comp.connect(lim); lim.connect(ctx.destination); A.out = comp
  dry = ctx.createGain(); dry.connect(master); room = ctx.createConvolver(); room.buffer = impulse(1.25, 3.1, 3600); let rg = ctx.createGain(); rg.gain.value = .55; room.connect(rg); rg.connect(master)
  // the wall and door between him and the corridor
  outF = ctx.createBiquadFilter(); outF.type = 'lowpass'; outF.frequency.value = 900; outF.Q.value = .3; outG = ctx.createGain(); outG.gain.value = .8; out = outF; outF.connect(outG); outG.connect(dry); let os = ctx.createGain(); os.gain.value = .5; outG.connect(os); os.connect(room)
  // a 1970s handset
  phoneIn = ctx.createBiquadFilter(); phoneIn.type = 'highpass'; phoneIn.frequency.value = 420; let p2 = ctx.createBiquadFilter(); p2.type = 'lowpass'; p2.frequency.value = 2900; let pk = ctx.createBiquadFilter(); pk.type = 'peaking'; pk.frequency.value = 1500; pk.gain.value = 7; let sh = ctx.createWaveShaper(); sh.curve = Float32Array.from({ length: 1024 }, (_, i) => Math.tanh((i / 512 - 1) * 2.6) * .7); phoneG = ctx.createGain(); let pan = ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createGain(); if (pan.pan) pan.pan.value = .72; phoneIn.connect(p2); p2.connect(pk); pk.connect(sh); sh.connect(phoneG); phoneG.connect(pan); pan.connect(master)
  let heard = false; ctx.onstatechange = () => { if (ctx.state === 'running') heard = true; else if (heard && !ctx.asked) A.lost?.() }
  FILES.forEach(decode); A.ready = true
}
function impulse(d, k, f) { let n = ctx.sampleRate * d | 0, b = ctx.createBuffer(2, n, ctx.sampleRate); for (let c = 0; c < 2; c++) { let x = b.getChannelData(c), l = 0; for (let i = 0; i < n; i++) { let t = i / n, a = Math.exp(-2 * Math.PI * (f * (1 - .75 * t)) / ctx.sampleRate); l = l * a + (Math.random() * 2 - 1) * (1 - a); x[i] = l * Math.pow(1 - t, k) * (i < 300 ? i / 300 : 1) * 2.4 } for (let e of [.011, .019, .027, .036]) x[e * (1 + c * .13) * ctx.sampleRate | 0] += .22 } return b }
function spot(at, ref = 1.1, roll = 1.15) { let p = ctx.createPanner(); p.panningModel = 'HRTF'; p.distanceModel = 'inverse'; p.refDistance = ref; p.rolloffFactor = roll; set(p, at); return p }
const set = (p, [x, y, z]) => { if (p.positionX) { p.positionX.value = x; p.positionY.value = y; p.positionZ.value = z } else p.setPosition(x, y, z) }
/** place(name, {at, g, rate, via: 'out' | 'phone' | 'head', wet, lp, delay}) -> { len, stop, move } */
export function play(name, o = {}) {
  let c = CLIPS[name], len = c ? c[2] / (o.rate || 1) : 0, off = { len, stop() {}, move() {}, gain() {} }; if (!ctx || !c || !buf[c[0] ? 'fx' : 'voice']) return off
  let s = ctx.createBufferSource(), g = ctx.createGain(), n = g, p, t = ctx.currentTime + (o.delay || 0) + .003; s.buffer = buf[c[0] ? 'fx' : 'voice']; s.playbackRate.value = o.rate || 1; g.gain.value = o.g ?? 1; s.connect(g)
  if (o.lp) { let f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = o.lp; g.connect(f); n = f }
  if (o.at) { p = spot(o.at, o.ref, o.roll); n.connect(p); n = p }
  if (o.via === 'phone') n.connect(phoneIn); else if (o.via === 'out') n.connect(out); else { n.connect(dry); let w = o.wet ?? (o.via === 'head' ? 0 : .5); if (w) { let q = ctx.createGain(); q.gain.value = w; (o.at ? p : n).connect(q); q.connect(room) } }
  s.start(t, c[1], c[2] + .03); let h = { len, stop(f = .08) { try { g.gain.setTargetAtTime(0, ctx.currentTime, f / 3); s.stop(ctx.currentTime + f) } catch {} }, move(a) { p && set(p, a) }, gain(v, k = .1) { g.gain.setTargetAtTime(v, ctx.currentTime, k) } }; // Read a short window from the voice sprite, before spatial effects or volume.
  // Only Ravi's seated lines need the envelope. Keep one scratch buffer per line.
  if (o.face && s.buffer.copyFromChannel) {
    const samples = new Float32Array(960), audio = s.buffer
    h.energy = () => {
      const elapsed = ctx.currentTime - t
      if (elapsed < 0 || elapsed >= len || !live.has(h)) return 0
      const offset = Math.floor((c[1] + elapsed) * audio.sampleRate)
      if (offset + samples.length > audio.length) return 0
      audio.copyFromChannel(samples, 0, offset)
      let power = 0
      for (let i = 0; i < samples.length; i += 4) power += samples[i] ** 2
      return Math.min(1, Math.sqrt(power / (samples.length / 4)) * 7)
    }
  }
  live.add(h); s.onended = () => { live.delete(h); s.disconnect(); g.disconnect(); p?.disconnect() }; return h
}
function loop(k, g, o, name) { if (!buf[k]) return; let s = ctx.createBufferSource(), v = ctx.createGain(), n = v; s.buffer = buf[k]; s.loop = true; s.playbackRate.value = o.rate || 1; v.gain.value = g; s.connect(v); if (o.at) { let p = spot(o.at, 3, .8); v.connect(p); n = p } n.connect(o.via || dry); s.start(0, Math.random() * buf[k].duration); let id = name || k + (o.via ? 'Out' : ''); if (want[id] != null) v.gain.value = g * want[id]; loops[id] = { v, g, s } }
const want = { zinc: 0 }   // what was asked for before the recording had arrived
export const level = (k, g, t = .8) => { want[k] = g; let l = loops[k]; if (l) l.v.gain.setTargetAtTime(g * l.g, ctx.currentTime, t) }
export const dread = (g, t = 1.6) => { let l = loops.dread; if (l) l.v.gain.setTargetAtTime(g, ctx.currentTime, t) }
export function hush(g = 0, t = .25, back = 0) { if (!ctx) return; let c = ctx.currentTime; for (let k of ['rain', 'rainOut', 'night', 'air', 'fan']) { let l = loops[k]; if (!l) continue; l.v.gain.cancelScheduledValues(c); l.v.gain.setTargetAtTime(l.g * g, c, t); if (back) l.v.gain.setTargetAtTime(l.g, c + back, 1.2) } }
// telephone tones are pure electricity, so they are generated
let tone
export function line(kind) {
  if (!ctx) return; if (tone) { let t = tone; tone = null; t.g.gain.setTargetAtTime(0, ctx.currentTime, .01); setTimeout(() => { t.o.stop(); t.n?.stop() }, 90) } if (!kind) return
  let g = ctx.createGain(), o = ctx.createOscillator(); o.frequency.value = 425; let c = ctx.currentTime, m = ctx.createGain(); m.gain.value = kind === 'open' ? 0 : .055; o.connect(m); m.connect(g); g.gain.value = 1; g.connect(phoneIn)
  if (kind === 'ring') { m.gain.setValueAtTime(0, c); for (let i = 0; i < 12; i++) for (let [a, b] of [[0, .4], [.6, 1]]) { m.gain.setValueAtTime(.055, c + .5 + i * 3 + a); m.gain.setValueAtTime(0, c + .5 + i * 3 + b) } } if (kind === 'busy') for (let i = 0; i < 40; i++) { m.gain.setValueAtTime(.055, c + i * 1.5); m.gain.setValueAtTime(0, c + i * 1.5 + .75) }
  o.start(); tone = { g, o }; let n = ctx.createBufferSource(), nl = ctx.sampleRate * 2, nb = ctx.createBuffer(1, nl, ctx.sampleRate), d = nb.getChannelData(0); for (let i = 0; i < nl; i++) d[i] = (Math.random() * 2 - 1) * (.012 + .02 * (Math.random() > .9993 ? 9 : 0)); n.buffer = nb; n.loop = true; n.connect(g); n.start(); tone.n = n
}
const f = new Vector3(), u = new Vector3()
export function listen(dt) {
  if (!ctx) return; let l = ctx.listener, p = cam.position; f.set(0, 0, -1).applyQuaternion(cam.quaternion); u.set(0, 1, 0).applyQuaternion(cam.quaternion)
  if (l.positionX) { l.positionX.value = p.x; l.positionY.value = p.y; l.positionZ.value = p.z; l.forwardX.value = f.x; l.forwardY.value = f.y; l.forwardZ.value = f.z; l.upX.value = u.x; l.upY.value = u.y; l.upZ.value = u.z } else { l.setPosition(p.x, p.y, p.z); l.setOrientation(f.x, f.y, f.z, u.x, u.y, u.z) }
  // ear to the wood: closer, clearer. door open: nothing in the way
  let cut = 850 + 1700 * A.muffle + 9000 * A.inside, k = 1 - Math.exp(-dt * 8); outF.frequency.value += (cut - outF.frequency.value) * k; outG.gain.value += (.8 + .55 * A.muffle + .3 * A.inside - outG.gain.value) * k
}
export const pauseAudio = p => { if (ctx) { ctx.asked = p; p ? ctx.suspend() : ctx.resume() } }
export const silence = () => { for (let h of live) h.stop(.05); line(null) }
export const volume = v => { A.vol = v; if (master) master.gain.setTargetAtTime(v, ctx.currentTime, .1) }
