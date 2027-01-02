// Sound with a place. Everything outside the door is muffled by it; the phone lives in one ear.
import CLIPS from './clips'
import { cam } from './gfx'
import { get } from './net'
import { first } from './log'
import { Vector3 } from 'three'
let ctx, master, dry, bed, bedOut, room, out, outF, outG, phoneIn, phoneG, buf = {}, loops = {}, live = new Set()
export const A = { ready: false, vol: 1, muffle: 0, inside: 0 }
const raw = {}, SPRITES = ['voice', 'fx', 'lift'], FILES = ['voice', 'fx', 'lift', 'rain', 'air', 'night', 'fan', 'dread', 'zinc', 'rooms']
/** What each long recording does as soon as it can be heard. */
const AMBIENT = {
  rain() { loop('rain', .19, { at: [0, 2, 9] }); loop('rain', .11, { via: out, at: [0, 1.5, -2.4], rate: .93 }) }, night() { loop('night', .10, { at: [0, 1.5, 10] }) },
  zinc() { loop('zinc', .20, { at: [0, 2.6, -.3] }, 'zinc') }, air() { loop('air', .10, {}) }, fan() { loop('fan', .07, { at: [0, 2.7, 2.6] }) },
  lift() { const [, a, l] = CLIPS.water, b = buf.lift, r = b.sampleRate, n = l * r | 0, w = ctx.createBuffer(1, n, r); w.copyToChannel(b.getChannelData(0).subarray(a * r | 0, (a * r | 0) + n), 0); buf.water = w; loop('water', .30, { at: [4.2, -.2, -2.4] }, 'water') },
  rooms() { inRoom(where, true) }, dread() { loop('dread', 0, {}, 'dread') }
}
/** The two rooms are cut from Hold the Lift's: bare walls for the bunk, a small close box for the hut. Until they arrive, the made-up one stays. */
const ROOMS = { bunk: [.1, 1.25], hut: [1.45, .42] }; let where = 'bunk', wetOf
export function inRoom(k, now) {
  if (where === k && !now) return; where = k; if (!ctx || !buf.rooms) return; const b = buf.rooms, r = b.sampleRate, [a, l] = ROOMS[k], n = l * r | 0, w = ctx.createBuffer(2, n, r)
  for (let c = 0; c < 2; c++) w.copyToChannel(b.getChannelData(min(c, b.numberOfChannels - 1)).subarray(a * r | 0, (a * r | 0) + n), c); room.buffer = w; wetOf.gain.value = k === 'hut' ? .5 : .55
}
const { min } = Math
export const fetchAudio = tick => Promise.all(FILES.map(k => get(`assets/${k}.mp3`).then(b => b.arrayBuffer()).then(b => { raw[k] = b; tick?.(); decode(k) }).catch(() => { if (k !== 'rooms') A.missing = true })))
/** Needs both the file and a player who has touched the screen, in either order. */
async function decode(k) { let b = raw[k]; if (!ctx || !b) return; raw[k] = null; await new Promise(ok => { let d = ctx.decodeAudioData(b, x => { buf[k] = x; ok() }, ok); d?.catch?.(ok) }); if (buf[k]) AMBIENT[k]?.(); else if (k !== 'rooms') A.missing = true }
/** Can the player hear anything at all right now? */
export const audible = () => !!(ctx && buf.voice && buf.fx && (ctx.state === 'running' || ctx.asked))
/** Nothing more to wait for: the voices are ready, or there won't be any. */
export const settled = () => !ctx || !!(buf.voice && buf.fx) || A.missing
export async function start() {
  if (ctx) { ctx.resume(); return }
  if (!(window.AudioContext || window.webkitAudioContext)) return
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback' } catch {}
  ctx = new (window.AudioContext || window.webkitAudioContext)(); A.ctx = ctx; ctx.resume()
  let comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 5; comp.attack.value = .004; comp.release.value = .22; master = ctx.createGain(); master.gain.value = 0; master.gain.linearRampToValueAtTime(1, ctx.currentTime + 1.2); master.connect(comp); let lim = ctx.createDynamicsCompressor(); lim.threshold.value = -4; lim.knee.value = 2; lim.ratio.value = 20; lim.attack.value = .001; lim.release.value = .09; comp.connect(lim); lim.connect(ctx.destination); A.out = comp
  dry = ctx.createGain(); dry.connect(master); bed = ctx.createGain(); bed.connect(dry); bedOut = ctx.createGain(); room = ctx.createConvolver(); room.buffer = impulse(1.25, 3.1, 3600); let rg = ctx.createGain(); rg.gain.value = .55; wetOf = rg; room.connect(rg); rg.connect(master)
  // the wall and door between him and the corridor
  outF = ctx.createBiquadFilter(); outF.type = 'lowpass'; outF.frequency.value = 900; outF.Q.value = .3; outG = ctx.createGain(); outG.gain.value = .8; out = outF; outF.connect(outG); outG.connect(dry); bedOut.connect(outF); let os = ctx.createGain(); os.gain.value = .5; outG.connect(os); os.connect(room)
  // a 1970s handset
  phoneIn = ctx.createBiquadFilter(); phoneIn.type = 'highpass'; phoneIn.frequency.value = 240; let p2 = ctx.createBiquadFilter(); p2.type = 'lowpass'; p2.frequency.value = 4000; let pk = ctx.createBiquadFilter(); pk.type = 'peaking'; pk.frequency.value = 1500; pk.gain.value = 2; let sh = ctx.createWaveShaper(); sh.curve = Float32Array.from({ length: 1024 }, (_, i) => Math.tanh((i / 512 - 1) * 1.45) * .94); phoneG = ctx.createGain(); let pan = ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createGain(); if (pan.pan) pan.pan.value = .54; phoneIn.connect(p2); p2.connect(pk); pk.connect(sh); sh.connect(phoneG); phoneG.connect(pan); pan.connect(master)
  let heard = false; ctx.onstatechange = () => { if (ctx.state === 'running') heard = true; else if (heard && !ctx.asked) A.lost?.() }
  FILES.forEach(decode); A.ready = true
}
function impulse(d, k, f) { let n = ctx.sampleRate * d | 0, b = ctx.createBuffer(2, n, ctx.sampleRate); for (let c = 0; c < 2; c++) { let x = b.getChannelData(c), l = 0; for (let i = 0; i < n; i++) { let t = i / n, a = Math.exp(-2 * Math.PI * (f * (1 - .75 * t)) / ctx.sampleRate); l = l * a + (Math.random() * 2 - 1) * (1 - a); x[i] = l * Math.pow(1 - t, k) * (i < 300 ? i / 300 : 1) * 2.4 } for (let e of [.011, .019, .027, .036]) x[e * (1 + c * .13) * ctx.sampleRate | 0] += .22 } return b }
function spot(at, ref = 1.1, roll = 1.15) { let p = ctx.createPanner(); p.panningModel = 'HRTF'; p.distanceModel = 'inverse'; p.refDistance = ref; p.rolloffFactor = roll; set(p, at); return p }
const set = (p, [x, y, z]) => { if (p.positionX) { p.positionX.value = x; p.positionY.value = y; p.positionZ.value = z } else p.setPosition(x, y, z) }
/** Rain, fan and night step back while somebody is speaking, and come in again behind him. */
function duck(wait, len) { const t = ctx.currentTime + wait; for (const g of [bed.gain, bedOut.gain]) { g.cancelScheduledValues(t); g.setTargetAtTime(.28, t, .07); g.setTargetAtTime(1, t + len, .45) } }
/** place(name, {at, g, rate, via: 'out' | 'phone' | 'head', wet, lp, delay}) -> { len, stop, move } */
/** Reshaped from Hold the Lift: [clips to go round, loudness beside the old one, the old one]. The old wet steps were too low for a phone to play. */
const AGAIN = { step: [['wet0', 'wet1', 'wet2', 'wet3'], .6, 'step0'], drip: [['drip0', 'drip1', 'drip2', 'drip3'], .8, 'drip'], mine: [['my0', 'my1', 'my2', 'my3'], .5, 'sandal', .3], inhale: [['inhale'], .8, 'gasp'], lid_off: [['lid_off'], .6, 'tap'], lid_on: [['lid_on'], .6, 'tap'], handle: [['handle'], .9, 'rattle'], third: [['third'], 1, 'doorold'], sag: [['sag'], 1.2, 'bed2'] }
let turn = 0
export function play(name, o = {}) {
  const again = AGAIN[name === 'step0' || name === 'step1' ? 'step' : name]
  if (again) { if (buf.lift) { name = again[0][turn++ % again[0].length]; o = { ...o, g: (o.g ?? 1) * again[1] } } else { name = again[2]; o = { ...o, g: (o.g ?? 1) * (again[3] || 1) } } }
  const c = CLIPS[name], source = c && buf[SPRITES[c[0]]]
  const len = c ? c[2] / (o.rate || 1) : 0, off = { len, stop() {}, move() {}, gain() {} }; if (!ctx || !source || A.hush) return off
  const talk = !c[0] && name !== 'jeep'; let s = ctx.createBufferSource(), g = ctx.createGain(), n = g, p, t = ctx.currentTime + (o.delay || 0) + .003; s.buffer = source; s.playbackRate.value = o.rate || 1; g.gain.value = o.g ?? 1; s.connect(g)
  if (o.lp) { let f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = o.lp; g.connect(f); n = f }
  else if (talk && o.via !== 'phone') { let f = ctx.createBiquadFilter(); f.type = 'peaking'; f.frequency.value = 2400; f.Q.value = .7; f.gain.value = 3.5; g.connect(f); n = f }   // the part of a voice that a phone's own speaker carries
  if (o.at) { p = spot(o.at, o.ref, o.roll); n.connect(p); n = p }
  if (o.via === 'phone') n.connect(phoneIn); else if (o.via === 'out') n.connect(out); else { n.connect(dry); let w = (o.wet ?? (o.via === 'head' ? 0 : .5)) * (talk ? .6 : 1); if (w) { let q = ctx.createGain(); q.gain.value = w; (o.at ? p : n).connect(q); q.connect(room) } }
  if (!c[0]) { if (talk) first('voice'); if (!o.faint) duck(o.delay || 0, len) }
  s.start(t, c[1], c[2] + .03); let h = { len, stop(f = .08) { try { g.gain.setTargetAtTime(0, ctx.currentTime, f / 3); s.stop(ctx.currentTime + f) } catch {} }, move(a) { p && set(p, a) }, gain(v, k = .1) { g.gain.setTargetAtTime(v, ctx.currentTime, k) } }; if (talk) A.said = h
  // Read a short window from the voice sprite, before spatial effects or volume.
  // Everybody who speaks moves his mouth with it. Keep one scratch buffer per line.
  if ((talk || o.face) && s.buffer.copyFromChannel) {
    const samples = new Float32Array(960), audio = s.buffer
    h.energy = () => {
      const elapsed = ctx.currentTime - t
      if (elapsed < 0 || elapsed >= len || !live.has(h)) return 0
      const offset = Math.floor((c[1] + elapsed) * audio.sampleRate)
      if (offset + samples.length > audio.length) return 0
      audio.copyFromChannel(samples, 0, offset)
      let power = 0, turns = 0
      for (let i = 0; i < samples.length; i += 4) power += samples[i] ** 2
      for (let i = 1; i < samples.length; i++) if (samples[i] * samples[i - 1] < 0) turns++
      h.hiss = Math.min(1, Math.max(0, turns / samples.length * 5 - .5))   // an s or a sh: teeth together
      return Math.min(1, Math.sqrt(power / (samples.length / 4)) * 7)
    }
  }
  live.add(h); s.onended = () => { live.delete(h); s.disconnect(); g.disconnect(); p?.disconnect() }; return h
}
function loop(k, g, o, name) { if (!buf[k]) return; let s = ctx.createBufferSource(), v = ctx.createGain(), n = v; s.buffer = buf[k]; s.loop = true; s.playbackRate.value = o.rate || 1; v.gain.value = g; s.connect(v); if (o.at) { let p = spot(o.at, 3, .8); v.connect(p); n = p } n.connect(o.via === out ? bedOut : bed); s.start(0, Math.random() * buf[k].duration); let id = name || k + (o.via ? 'Out' : ''); if (want[id] != null) v.gain.value = g * want[id]; loops[id] = { v, g, s, panner: o.at ? n : null } }
const want = { zinc: 0, water: 0 }   // what was asked for before the recording had arrived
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
  // The hut and the vehicle occupy separate spaces. Re-anchor the roof
  // on entry, on exit and when the loop decodes after the ride has begun.
  const roof = loops.zinc, riding = p.x > 55
  if (roof?.panner && roof.riding !== riding) {
    set(roof.panner, riding ? [60, 2.1, -.4] : [0, 2.6, -.3])
    roof.riding = riding
  }
  // ear to the wood: closer, clearer. door open: nothing in the way
  let cut = 850 + 1700 * A.muffle + 9000 * A.inside, k = 1 - Math.exp(-dt * 8); outF.frequency.value += (cut - outF.frequency.value) * k; outG.gain.value += (.8 + .55 * A.muffle + .3 * A.inside - outG.gain.value) * k
}
export const pauseAudio = p => { if (ctx) { ctx.asked = p; p ? ctx.suspend() : ctx.resume() } }
export const silence = () => { for (let h of live) h.stop(.05); line(null) }
export const volume = v => { A.vol = v; if (master) master.gain.setTargetAtTime(A.hush ? 0 : v, ctx.currentTime, .1) }
/** While the night is running fast there is nothing to hear, and a voice that had started does not come back. */
export const hushAll = on => { A.hush = on; if (on) { A.said?.stop(.05); A.said = null } if (master) master.gain.setTargetAtTime(on ? 0 : A.vol ?? 1, ctx.currentTime, on ? .03 : .12) }
