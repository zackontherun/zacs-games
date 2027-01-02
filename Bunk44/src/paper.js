// Everything written down in the bunk. Drawn once onto canvases, in the hand of whoever wrote it.
import { canvasTex } from './gfx'
import { get } from './net'
const F = { form: 'form.woff2', lee: 'lee.woff2', ravi: 'ravi.woff2', yeo: 'yeo.woff2', faizal: 'faizal.woff2', stencil: 'stencil.woff2' }
let shots = []
export const photos = () => Promise.all(['photo', 'photo_third'].map(async (n, i) => { shots[i] = await createImageBitmap(await get(`assets/${n}.jpg`)) }))
export const fonts = () => Promise.all(Object.entries(F).map(([k, f]) => new FontFace('b' + k, `url(assets/fonts/${f})`).load().then(x => document.fonts.add(x)).catch(() => 0)))
let s = 11; const R = () => (s = Math.imul(s, 1664525) + 1013904223 >>> 0) / 4294967296
const INK = '#1b2450', PENCIL = '#3a3836', RED = '#8c2420'
function sheet(w, h, base = '#cfc6ab', age = 1) {
  let c = document.createElement('canvas'); c.width = w; c.height = h; let g = c.getContext('2d'); g.fillStyle = base; g.fillRect(0, 0, w, h)
  for (let i = 0; i < 46 * age; i++) { let x = R() * w, y = R() * h, r = (.05 + R() * .3) * w, k = g.createRadialGradient(x, y, 0, x, y, r); k.addColorStop(0, `rgba(${R() < .5 ? '96,70,36' : '225,215,185'},${.05 * age})`); k.addColorStop(1, 'rgba(120,90,50,0)'); g.fillStyle = k; g.fillRect(0, 0, w, h) }
  for (let i = 0; i < 90 * age; i++) { g.fillStyle = `rgba(80,55,30,${R() * .22})`; g.beginPath(); g.arc(R() * w, R() * h, R() * w * .0022, 0, 7); g.fill() }
  let k = g.createLinearGradient(0, 0, 0, h); k.addColorStop(0, 'rgba(60,40,20,.28)'); k.addColorStop(.05, 'rgba(60,40,20,0)'); k.addColorStop(.95, 'rgba(60,40,20,0)'); k.addColorStop(1, 'rgba(60,40,20,.2)'); g.fillStyle = k; g.fillRect(0, 0, w, h); return [c, g]
}
export function write(g, t, x, y, size, font = 'lee', col = INK, tilt = 0) {
  g.save(); g.translate(x, y); g.rotate(tilt + (font === 'form' ? 0 : (R() - .5) * .012)); g.fillStyle = col; g.font = `${size}px b${font},"Courier New",monospace`
  if (font === 'form') g.fillText(t, 0, 0); else { let dx = 0; for (let w of t.split(' ')) { g.globalAlpha = .82 + R() * .18; g.fillText(w, dx, (R() - .5) * size * .07); dx += g.measureText(w + ' ').width } } g.restore()
}
const rule = (g, x0, y0, x1, y1, w = 2, c = 'rgba(40,50,60,.55)') => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke() }
export function scribble(g, x, y, w, col = INK, n = 4) { g.strokeStyle = col; g.lineWidth = 3; g.beginPath(); for (let i = 0; i <= w; i += 9) g[i ? 'lineTo' : 'moveTo'](x + i, y + Math.sin(i * .7) * 9 * (R() + .3) + (i / 9 % n - n / 2) * 2); g.stroke() }
export function tick(g, x, y, k = 1, col = INK, size = 1, tilt = 0) { g.save(); g.translate(x, y); g.rotate(tilt); g.scale(size, size); g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = 7; g.beginPath(); g.moveTo(-20, -2); let a = Math.min(1, k * 2.6), b = Math.max(0, (k - .38) / .62); g.lineTo(-20 + 15 * a, -2 + 20 * a); if (b) g.lineTo(-5 + 33 * b, 18 - 46 * b); g.stroke(); g.restore() }
/** Rain off his thumb: the paper goes dark, the ridges stay lighter, and the ink runs a little. */
export function thumb(g, x, y, k = 1) {
  g.save(); g.translate(x, y); g.rotate(-.35); g.globalAlpha = k
  let d = g.createRadialGradient(0, 0, 8, 0, 0, 50); d.addColorStop(0, 'rgba(74,58,40,.50)'); d.addColorStop(.72, 'rgba(74,58,40,.38)'); d.addColorStop(1, 'rgba(74,58,40,0)'); g.fillStyle = d
  g.beginPath(); g.ellipse(0, 0, 37, 50, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(226,214,184,.34)'; g.lineWidth = 2.4
  for (let i = 1; i < 6; i++) { g.beginPath(); g.ellipse(0, 7, i * 6.2, i * 8.6, 0, Math.PI * .92, Math.PI * 2.08); g.stroke() }
  g.fillStyle = 'rgba(27,36,80,.20)'; g.beginPath(); g.ellipse(-6, 26, 15, 26, .3, 0, 7); g.fill(); g.restore()
}
const W = 768, Hh = 1040
export const PAGE = [W, Hh]
export const NAMES = ['KUMAR S/O R.', 'GOH B. H.', 'HAFIZ B. RAHMAN', 'LIM T. K.', 'ONG J. W.', 'RAVI S/O CHANDRAN', 'TAN W. M.', 'WEE C. H.']
export const row = i => 330 + i * 62   // baseline of each name; tick boxes sit at x = 650
function form(title, right, holes = true) {
  let [c, g] = sheet(W, Hh)
  if (holes) for (let x of [W * .3, W * .7]) { g.fillStyle = '#191410'; g.beginPath(); g.arc(x, 34, 15, 0, 7); g.fill() }
  write(g, title, 56, 122, 40, 'form', '#22262c'); write(g, right, 56, 164, 25, 'form', '#3b3f45'); rule(g, 50, 182, W - 50, 182, 4); return [c, g]
}
export function roll(ticks = [], morning = false) {
  let [c, g] = form('ROLL CALL', 'BUNK 44    A COY    PULAU TEKONG')
  write(g, 'DATE', 56, 232, 24, 'form', '#3b3f45'); write(g, morning ? '31 Aug 96' : '30 Aug 96', 134, 232, 36); write(g, morning ? 'MORNING' : 'NIGHT', 454, 232, 24, 'form', '#3b3f45'); if (!morning) write(g, 'Sun 1 Sep: home!', 316, 280, 32, 'lee', PENCIL); write(g, morning ? '0600 h' : '2230 h', 582, 232, 36)
  write(g, 'S/N   RECRUIT', 56, 282, 23, 'form', '#3b3f45'); write(g, 'PRESENT', 596, 282, 23, 'form', '#3b3f45')
  NAMES.forEach((n, i) => { rule(g, 50, row(i) + 18, W - 50, row(i) + 18, 1.5, 'rgba(40,50,60,.35)'); write(g, i + 1 + '', 66, row(i), 29, 'form', '#22262c'); write(g, 'REC ' + n, 126, row(i), 29, 'form', '#22262c'); g.strokeStyle = 'rgba(40,50,60,.7)'; g.lineWidth = 2.5; g.strokeRect(630, row(i) - 32, 40, 40) })
  rule(g, 50, 840, W - 50, 840, 4); write(g, 'TOTAL', 56, 898, 28, 'form', '#22262c'); write(g, 'PRESENT', 300, 898, 28, 'form', '#22262c'); write(g, 'ABSENT', 540, 898, 28, 'form', '#22262c'); write(g, '8', 176, 902, 50)
  write(g, 'DUTY RECRUIT', 56, 978, 24, 'form', '#3b3f45'); rule(g, 250, 984, W - 60, 984, 1.5); write(g, 'Tan W. M.', 270, 974, 42)
  ticks.forEach((t, i) => t && tick(g, 650, row(i) - 12)); return c
}
const lines = (g, L, y, font, size, step, col) => L.forEach(l => { if (l) { let [t, ...o] = Array.isArray(l) ? l : [l]; write(g, t, 60, y, size, font, col); if (o[0] === 'x') { g.font = `${size}px b${font}`; let w = g.measureText(t).width; scribble(g, 56, y - size * .28, w, col); scribble(g, 60, y - size * .18, w - 10, col, 3) } } y += step })
export function tonight(reported = false) {   // the night log: things he wrote, then tried to unwrite
  let [c, g] = form('NIGHT LOG', '28 AUG 96    DUTY RECRUIT: TAN W. M.')
  for (let i = 0; i < 12; i++) rule(g, 50, 250 + i * 62, W - 50, 250 + i * 62, 1.2, 'rgba(60,80,110,.3)')
  lines(g, ['2230  Roll call. 8 here.', '2240  Lights out.', ...(reported ?
    ['2245  Phoned guardroom.', '2245  They counted 8 in bed.', '2246  Someone is in his bed.'] :
    [['2245  Phoned for help.', 'x'], '2246  Ravi is back in bed.', '2246  Hung up.'])], 244, 'lee', 37, 62, INK); return c
}
export function yeo() {
  let [c, g] = form('OCCURRENCES', '19 NOV 94    DUTY RECRUIT: YEO H. L.'); for (let i = 0; i < 12; i++) rule(g, 50, 250 + i * 62, W - 50, 250 + i * 62, 1.2, 'rgba(60,80,110,.3)')
  lines(g, ['0205  Someone knocked.', '0206  Said he was Ahmad.', '0207  I let him in.'], 244, 'yeo', 27, 62, '#1c1c28')
  for (let i = 0; i < 6; i++) write(g, '0700  Total 8. Here 8.', 60, 244 + 62 * (4 + i), 44, 'faizal', '#1c1c28', 0); write(g, 'Ahmad was in hospital that night. — Sgt', 84, 950, 38, 'ravi', RED, -.05); return c
}
export function faizal() {
  let [c, g] = form('NIGHT LOG', '10 MAR 87    DUTY RECRUIT: FAIZAL B. OSMAN'); for (let i = 0; i < 12; i++) rule(g, 50, 250 + i * 62, W - 50, 250 + i * 62, 1.2, 'rgba(60,80,110,.3)')
  lines(g, ['Rahim fell behind on the march.', 'I was scared, so I ticked him in.', 'Nobody looked. He died out there.', '', 'Now he knocks every night.', 'He copies any voice he hears.', 'Last night he copied MINE.', '', 'I rubbed out the false tick.', 'He stopped.'], 246, 'faizal', 57, 66, '#22222c'); write(g, 'Apr 87: 3rd door built, to let him out. — Sgt', 60, 962, 36, 'ravi', RED, -.02); return c
}
export function blank(title = 'NIGHT LOG', sub = '29 AUG 96    BUNK 44') { let [c, g] = form(title, sub); for (let i = 0; i < 12; i++) rule(g, 50, 250 + i * 62, W - 50, 250 + i * 62, 1.2, 'rgba(60,80,110,.3)'); return [c, g] }
export function cover() {
  let [c, g] = sheet(W, Hh, '#2c3a2c', 1.6); g.fillStyle = 'rgba(0,0,0,.22)'; for (let i = 0; i < 2600; i++) g.fillRect(R() * W, R() * Hh, 1 + R() * 5, 1)
  g.fillStyle = '#c9bf9f'; g.fillRect(114, 560, 540, 330); g.strokeStyle = '#3a2f22'; g.lineWidth = 3; g.strokeRect(126, 572, 516, 306)
  write(g, 'ROLL CALL BOOK', 196, 630, 44, 'form', '#22262c'); write(g, 'A COY', 160, 700, 27, 'form', '#3b3f45'); write(g, 'P. TEKONG', 430, 700, 27, 'form', '#3b3f45'); write(g, 'From  Jul 96', 160, 768, 40); write(g, 'To', 160, 836, 40)
  g.textAlign = 'center'; g.fillStyle = '#c8bd98'; g.font = '700 250px bstencil,Impact,sans-serif'; g.globalAlpha = .9; g.fillText('44', W / 2, 455); g.font = '700 112px bstencil,Impact,sans-serif'; g.fillText('BUNK', W / 2, 222); g.globalAlpha = 1; g.textAlign = 'left'
  g.globalCompositeOperation = 'multiply'; for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(30,36,26,${R() * .7})`; g.beginPath(); g.ellipse(R() * W, R() * Hh * .5, R() * 9, R() * 3, R() * 3, 0, 7); g.fill() } g.globalCompositeOperation = 'source-over'; return c
}
const card = (w, h, base, fn, age = 1) => { let [c, g] = sheet(w, h, base, age); fn(g, w, h); return c }
export const art = {
  p_orders: turned => card(512, 708, '#d2ccb8', (g, w) => { write(g, 'STANDING ORDERS', 60, 70, 43, 'form', '#20242a'); write(g, 'BUNK 44', 176, 112, 34, 'form', '#20242a'); rule(g, 34, 134, w - 34, 134, 4)
    let y = 190; for (let l of ['1. Lights out 2230 h.', '2. Two recruits watch the', '   phone every night.', '3. Third door stays', '   locked.', '4. NEVER LEAVE', '   YOUR BUDDY.']) { write(g, l, 36, y, 31, 'form', '#262a30'); y += 60 } rule(g, 86, y - 46, 400, y - 46, 4, RED) }),
  p_card: () => card(512, 711, '#d8d2bd', (g, w) => { g.textAlign = 'center'; g.font = '58px bform'; g.fillStyle = RED; g.fillText('RANGE HUT', w / 2, 120); g.textAlign = 'left'; rule(g, 30, 160, w - 30, 160, 4); ['ONE WIRE.', 'RINGS HERE ONLY.', '', 'IF IT RINGS,', 'SOMEBODY IS HURT.'].forEach((t, i) => write(g, t, 40, 250 + i * 66, 42, 'form', '#22262c')); write(g, 'Tonight: Tan + Ravi', 38, 640, 46, 'lee', '#1b2450', -.02) }),
  p_calendar: (day = ['30', 'FRIDAY', '七月十七', 'AUGUST 1996']) => card(400, 600, '#ddd6c2', (g, w) => { g.fillStyle = '#7d1f1b'; g.fillRect(0, 0, w, 96); g.fillStyle = '#e8dcbc'; g.font = '44px bform'; g.textAlign = 'center'; g.fillText(day[3], w / 2, 66); g.fillStyle = '#1d1d1d'; g.font = '250px bform'; g.fillText(day[0], w / 2, 350); g.font = '44px bform'; g.fillText(day[1], w / 2, 430); g.fillStyle = RED; g.font = '38px serif'; g.fillText(day[2], w / 2, 510); g.textAlign = 'left' }),
  p_nameRavi: () => name('REC RAVI'), p_nameLee: () => name('REC TAN W M'), p_bunk1: () => name('TAN'), p_bunk2: () => name('RAVI'),
  p_torch: () => card(384, 82, '#b9ae8c', g => write(g, 'RAVI C.  4 PLT', 40, 56, 44, 'ravi', '#15151a')),
  p_bag: () => card(380, 96, '#b7b19a', g => { g.font = '700 58px bstencil'; g.fillStyle = '#1c1e1a'; g.textAlign = 'center'; g.fillText('RAVI  4 PLT', 190, 68) }, .6),
  p_44: () => number(44), p_out42: () => number(42), p_out43: () => number(43), p_out44: () => number(44),
  p_str42: () => strength(42, '7', '1'), p_str43: () => strength(43, '8', '-'), p_str44: () => strength(44, '8', '-'),
  /** Why nobody was to know about his shoulder. */
  p_note: () => card(512, 512, '#cfc7ac', (g, w) => {
    write(g, 'BOOK-OUT PASS', 40, 66, 46, 'form', '#22262c'); write(g, 'A COY  BUNK 44', 40, 104, 25, 'form', '#3b3f45'); rule(g, 30, 122, w - 30, 122, 4)
    for (const [k, v, y] of [['NAME', 'Ravi S/O C.', 176], ['FROM', 'Sat 31 Aug', 246], ['TO', 'Sun 1 Sep', 316], ['STATUS', 'Fit', 386]]) { write(g, k, 40, y, 29, 'form', '#3b3f45'); write(g, v, 158, y, 44, 'ravi', '#1c2a5c'); rule(g, 150, y + 12, w - 40, y + 12, 1.5) }
    write(g, 'VALID ONLY IF FIT', 40, 456, 30, 'form', RED)
    for (const [x0, y0, x1, y1] of [[0, 214, w, 208], [262, 0, 256, 512]]) { rule(g, x0, y0, x1, y1, 5, 'rgba(70,55,35,.30)'); rule(g, x0, y0 + 3, x1, y1 + 3, 2, 'rgba(255,250,230,.35)') }   // folded small, in a pocket, more than once
  }, .8),
  p_birthday: other => card(360, 504, '#d7b9a8', (g, w) => { g.fillStyle = '#8d2f42'; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(180 + Math.cos(i * .7) * 74, 170 + Math.sin(i * .7) * 74, 36, 22, i * .7, 0, 7); g.fill() } g.fillStyle = '#d6a044'; g.beginPath(); g.arc(180, 170, 40, 0, 7); g.fill(); write(g, 'Happy Birthday', 58, 330, 52, 'ravi', '#5b1f2c'); write(g, 'Amma', 128, 396, 64, 'ravi', '#5b1f2c'); write(g, 'Home on Sunday. I promise.', 40, 440, 34, 'ravi', '#1c2a5c'); if (other) write(g, 'Tan', 236, 488, 46, 'lee', '#1b2450'); else write(g, 'Ravi', 226, 488, 44, 'ravi', '#1c2a5c') }, .5),
  p_cig: () => card(200, 326, '#d9d6cc', (g, w, h) => { g.fillStyle = '#9b1f1f'; g.fillRect(0, 0, w, 118); g.fillStyle = '#eee7d3'; g.font = '700 46px bstencil'; g.textAlign = 'center'; g.fillText('SINGA', w / 2, 76); g.fillStyle = '#22262c'; g.font = '26px bform'; g.fillText('20 filter', w / 2, 180); g.fillText('2 left', w / 2, 290) }, .5)
}
const number = n => card(256, 128, '#1c231e', (g, w, h) => { g.fillStyle = '#b9ad86'; g.font = '700 92px bstencil'; g.textAlign = 'center'; g.fillText(n, w / 2, 97) }, .5)
/** Beside every door: painted once, chalked every night. Two of the three are true. */
const strength = (n, present, absent) => card(360, 460, '#171c19', (g, w) => {
  g.fillStyle = '#c9c2a4'; g.font = '700 50px bstencil'; g.textAlign = 'center'; g.fillText('BUNK ' + n, w / 2, 70); g.textAlign = 'left'; g.font = '30px bform'; [['TOTAL', '8'], ['PRESENT', present], ['ABSENT', absent]].forEach(([t, v], i) => { let y = 168 + i * 104; g.fillStyle = '#b8b296'; g.fillText(t, 34, y); g.fillRect(34, y + 26, w - 68, 2); write(g, v, 262, y + 8, 78, 'lee', '#e9e6da') }); if (absent === '1') write(g, 'M.C.', 40, 424, 30, 'lee', '#d8d5c8')
  g.fillStyle = 'rgba(225,225,215,.05)'; for (let i = 0; i < 26; i++) { g.save(); g.translate(R() * w, 100 + R() * 340); g.rotate(-.4 + R() * .3); g.fillRect(-60, -8, 120, 16); g.restore() }
}, .3)
const name = t => card(512, 116, '#a9a78a', g => { g.font = '66px bform'; g.fillStyle = '#17191a'; g.textAlign = 'center'; g.fillText(t, 256, 82) }, .5)
export function clockFace() { let [c, g] = sheet(384, 384, '#cfcbb8', .7), r = 192; g.translate(r, r); g.fillStyle = '#1a1a1a'; g.font = '46px bform'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (let i = 0; i < 60; i++) { g.save(); g.rotate(i * Math.PI / 30); g.fillRect(-1.5, -178, i % 5 ? 3 : 7, i % 5 ? 9 : 20); g.restore() } for (let i = 1; i < 13; i++) g.fillText(i, Math.sin(i * Math.PI / 6) * 132, -Math.cos(i * Math.PI / 6) * 132 + 3); g.globalCompositeOperation = 'destination-in'; g.beginPath(); g.arc(0, 0, 189, 0, 7); g.fill(); return c }
export function dialPlate() {   // fixed digits, seen through the finger wheel
  let [c, g] = sheet(512, 512, '#141312', .3); g.translate(256, 256); g.fillStyle = '#c9bf9f'; g.beginPath(); g.arc(0, 0, 226, 0, 7); g.fill(); g.fillStyle = '#17120e'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '58px bform'
  for (let i = 0; i < 10; i++) { let a = dialAngle(i); g.fillText((i + 1) % 10, Math.cos(a) * 172, -Math.sin(a) * 172 + 4) }
  g.globalCompositeOperation = 'destination-in'; g.beginPath(); g.arc(0, 0, 231, 0, 7); g.fill(); return c   // a round plate: nothing outside it
}
export const dialAngle = i => (62 + i * 29.5) * Math.PI / 180   // 1 sits top right, 0 bottom right, stop at -8 degrees
export function dialWheel() {
  let c = document.createElement('canvas'); c.width = c.height = 512; let g = c.getContext('2d'); g.translate(256, 256); let k = g.createRadialGradient(-60, -90, 20, 0, 0, 240); k.addColorStop(0, '#4b4844'); k.addColorStop(.5, '#211f1d'); k.addColorStop(1, '#100f0e'); g.fillStyle = k; g.beginPath(); g.arc(0, 0, 226, 0, 7); g.fill()
  g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 10; i++) { let a = dialAngle(i); g.beginPath(); g.arc(Math.cos(a) * 172, -Math.sin(a) * 172, 39, 0, 7); g.fill() } g.globalCompositeOperation = 'source-over'
  for (let i = 0; i < 10; i++) { let a = dialAngle(i), x = Math.cos(a) * 172, y = -Math.sin(a) * 172; g.strokeStyle = 'rgba(190,180,165,.5)'; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 40, .4, 2.6); g.stroke(); g.strokeStyle = 'rgba(0,0,0,.8)'; g.beginPath(); g.arc(x, y, 40, 3.5, 5.8); g.stroke() }
  g.fillStyle = '#cfc6a8'; g.beginPath(); g.arc(0, 0, 84, 0, 7); g.fill(); g.fillStyle = '#231f1a'; g.font = '34px bform'; g.textAlign = 'center'; g.fillText('BUNK', 0, -10); g.font = '56px bform'; g.fillText('44', 0, 42); return c
}
export const tex = c => canvasTex(c)
/** Barrack green, gone over too many times. The third one is chained, and somebody has scratched a name in it. */
export function door(third) {
  let [c, g] = sheet(430, 1015, third ? '#33463a' : '#3a4d40', 1.7); g.strokeStyle = 'rgba(10,14,10,.55)'; g.lineWidth = 5
  for (const [y, h] of [[70, 380], [520, 420]]) { g.strokeRect(58, y, 314, h); g.strokeStyle = 'rgba(200,210,190,.10)'; g.strokeRect(64, y + 6, 302, h - 12); g.strokeStyle = 'rgba(10,14,10,.55)' }
  for (let i = 0; i < 240; i++) { g.fillStyle = R() < .5 ? `rgba(12,16,12,${R() * .35})` : `rgba(170,150,110,${R() * .22})`; g.fillRect(R() * 430, R() * 1015, 1 + R() * 3, 2 + R() * 26) }
  const rust = g.createLinearGradient(0, 860, 0, 1015); rust.addColorStop(0, 'rgba(70,36,16,0)'); rust.addColorStop(1, 'rgba(70,36,16,.6)'); g.fillStyle = rust; g.fillRect(0, 860, 430, 155)
  g.fillStyle = 'rgba(8,10,8,.5)'; g.fillRect(356, 490, 38, 84); g.fillStyle = '#2b2820'; g.fillRect(353, 486, 38, 84); const kn = g.createRadialGradient(367, 512, 1, 372, 519, 17); kn.addColorStop(0, '#8d8366'); kn.addColorStop(.5, '#544c38'); kn.addColorStop(1, '#17140e'); g.fillStyle = kn; g.beginPath(); g.arc(372, 519, 15, 0, 7); g.fill(); g.fillStyle = '#0a0907'; g.fillRect(369, 546, 6, 13)
  if (third) {
    g.lineCap = 'round'; for (let i = 0; i < 11; i++) { const x = 296 + i * 11.5, y = 598 + 26 * Math.sin(i / 10 * Math.PI), a = i % 2 ? .75 : -.1; for (const [w, col, o] of [[7, 'rgba(6,7,5,.65)', 3], [5, '#29261f', 0], [1.6, '#6d6654', -1]]) { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.ellipse(x + o, y + o, 9, i % 2 ? 3 : 5.5, a, 0, 7); g.stroke() } }
    g.fillStyle = 'rgba(6,7,5,.6)'; g.fillRect(343, 640, 50, 46); g.strokeStyle = '#1d1a14'; g.lineWidth = 9; g.beginPath(); g.arc(362, 634, 16, Math.PI, 0); g.stroke(); g.strokeStyle = '#6f6852'; g.lineWidth = 3; g.beginPath(); g.arc(361, 633, 16, Math.PI, 0); g.stroke(); const pl = g.createLinearGradient(338, 0, 388, 0); pl.addColorStop(0, '#5c4d28'); pl.addColorStop(.3, '#7a6737'); pl.addColorStop(1, '#2f2714'); g.fillStyle = pl; g.fillRect(337, 634, 50, 44); g.fillStyle = '#0b0a07'; g.beginPath(); g.arc(362, 653, 4.5, 0, 7); g.fill(); g.fillRect(360, 654, 4, 12)
    // R A H I M, with something sharp, at the height of somebody sitting down
    const cut = [[[0, 60], [0, 0], [26, 8], [22, 28], [0, 32], [30, 62]], [[0, 62], [16, 0], [32, 60], [26, 38], [6, 40]], [[0, 0], [2, 62], [0, 30], [28, 28], [28, 0], [30, 62]], [[4, 0], [6, 62]], [[0, 62], [4, 0], [18, 34], [34, 0], [36, 62]]]
    let x = 92; for (const [i, L] of cut.entries()) { for (const [w, col] of [[7, 'rgba(8,10,8,.7)'], [3, '#9a957c']]) { g.strokeStyle = col; g.lineWidth = w; g.lineJoin = 'bevel'; g.beginPath(); L.forEach(([a, b], k) => g[k ? 'lineTo' : 'moveTo'](x + a + (w > 5 ? 2 : 0), 610 + b + i * 3)); g.stroke() } x += [46, 48, 46, 24, 40][i] }
  } return c
}
export function jamb() { let [c, g] = sheet(256, 512, '#3b2418', 1.2); g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(20, 20, 216, 492); return c }
export function tin() { let [c, g] = sheet(1024, 360, '#1f3a26', .8); g.fillStyle = '#d9c38a'; g.fillRect(0, 26, 1024, 12); g.fillRect(0, 318, 1024, 12); g.fillStyle = '#d8d0b4'; g.save(); g.translate(18, 104); g.rotate(-.02); g.fillRect(0, 0, 330, 150); write(g, 'RAVI', 26, 66, 66, 'ravi', '#15151a'); write(g, 'Don’t touch!', 26, 128, 50, 'ravi', '#8c2420'); g.restore(); g.fillStyle = 'rgba(80,40,16,.35)'; for (let i = 0; i < 120; i++) g.fillRect(R() * 1024, R() < .5 ? R() * 24 : 336 + R() * 24, 3 + R() * 12, 2 + R() * 5); return c }
export function lid(top) { let [c, g] = sheet(256, top ? 256 : 32, '#b9a35c', .8); if (top) { g.strokeStyle = 'rgba(60,40,10,.5)'; g.lineWidth = 5; for (const r of [116, 92]) { g.beginPath(); g.arc(128, 128, r, 0, 7); g.stroke() } g.globalCompositeOperation = 'destination-in'; g.beginPath(); g.arc(128, 128, 127, 0, 7); g.fill() } return c }
/** Paper lining, crumbs, and one pineapple tart. */
export function tarts() {
  let [c, g] = sheet(256, 256, '#cfc7b0', .8); for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(150,100,40,${.3 + R() * .5})`; g.beginPath(); g.arc(R() * 256, R() * 256, 1 + R() * 3, 0, 7); g.fill() }
  const x = 146, y = 118; g.fillStyle = 'rgba(40,24,8,.5)'; g.beginPath(); g.arc(x + 6, y + 8, 47, 0, 7); g.fill(); g.fillStyle = '#c98d3c'; g.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * 6.283, r = 44 + 3 * Math.sin(a * 10); g[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * r, y + Math.sin(a) * r) } g.fill(); g.fillStyle = '#e3b15c'; g.beginPath(); g.arc(x, y, 36, 0, 7); g.fill(); g.fillStyle = '#a4541a'; g.beginPath(); g.arc(x, y, 26, 0, 7); g.fill(); g.strokeStyle = '#d9a24c'; g.lineWidth = 6; for (const k of [-10, 8]) { g.beginPath(); g.moveTo(x + k - 12, y - 24); g.lineTo(x + k + 12, y + 24); g.stroke(); g.beginPath(); g.moveTo(x - 24, y + k + 10); g.lineTo(x + 24, y + k - 10); g.stroke() }
  g.globalCompositeOperation = 'destination-in'; g.beginPath(); g.arc(128, 128, 126, 0, 7); g.fill(); return c
}
/** A plate with no numbers: this telephone cannot call anybody. */
export function blankPlate() { let [c, g] = sheet(512, 512, '#141312', .3); g.translate(256, 256); g.fillStyle = '#c9bf9f'; g.beginPath(); g.arc(0, 0, 226, 0, 7); g.fill(); g.strokeStyle = '#17120e'; g.lineWidth = 7; g.beginPath(); g.arc(0, 0, 200, 0, 7); g.stroke(); g.fillStyle = '#17120e'; g.textAlign = 'center'; g.font = '92px bform'; g.fillText('RANGE', 0, -14); g.fillText('HUT', 0, 84); g.globalCompositeOperation = 'destination-in'; g.beginPath(); g.arc(0, 0, 231, 0, 7); g.fill(); return c }

export function metal() { let c = document.createElement('canvas'); c.width = c.height = 8; let g = c.getContext('2d'); g.fillStyle = '#b8b2a4'; g.fillRect(0, 0, 8, 8); return c }
export function edge() { let c = document.createElement('canvas'); c.width = 64; c.height = 64; let g = c.getContext('2d'); g.fillStyle = '#b9ae90'; g.fillRect(0, 0, 64, 64); for (let i = 0; i < 64; i += 3) { g.fillStyle = `rgba(60,45,28,${.15 + R() * .3})`; g.fillRect(0, i, 64, 1) } return c }
// Two boys at the jetty, taken from behind. Someone wrote on it.
/** The snapshot on Ravi's locker door. `third` is what it shows later in the night. */
export function photo(third) {
  let [c, g] = sheet(360, 522, '#e4dfd0', .4), p = shots[third ? 1 : 0]; if (p) g.drawImage(p, 18, 18, 324, 400); let k = g.createLinearGradient(0, 18, 324, 418); k.addColorStop(.35, 'rgba(255,255,255,0)'); k.addColorStop(.5, 'rgba(255,255,255,.07)'); k.addColorStop(.62, 'rgba(255,255,255,0)'); g.fillStyle = k; g.fillRect(18, 18, 324, 400)
  g.strokeStyle = 'rgba(60,50,35,.35)'; g.lineWidth = 1.5; g.strokeRect(18, 18, 324, 400); write(g, 'First book out!!', 60, 474, 42, 'ravi', '#1c2a5c'); return c
}
