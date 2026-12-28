// Everything written down in the bunk. Drawn once onto canvases, in the hand of whoever wrote it.
import { canvasTex } from './gfx'
const F = { form: 'form.woff2', lee: 'lee.woff2', ravi: 'ravi.woff2', yeo: 'yeo.woff2', faizal: 'faizal.woff2', stencil: 'stencil.woff2' }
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
export function tick(g, x, y, k = 1, col = INK, size = 1) { g.save(); g.translate(x, y); g.scale(size, size); g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = 7; g.beginPath(); g.moveTo(-20, -2); let a = Math.min(1, k * 2.6), b = Math.max(0, (k - .38) / .62); g.lineTo(-20 + 15 * a, -2 + 20 * a); if (b) g.lineTo(-5 + 33 * b, 18 - 46 * b); g.stroke(); g.restore() }
const W = 768, Hh = 1040
export const PAGE = [W, Hh]
export const NAMES = ['CHIN K. S.', 'GOH B. H.', 'HAFIZ B. RAHMAN', 'LEE W. M.', 'LIM T. K.', 'RAVI S/O CHANDRAN', 'TAN J. W.', 'WEE C. H.']
export const row = i => 330 + i * 62   // baseline of each name; tick boxes sit at x = 650
function form(title, right, holes = true) {
  let [c, g] = sheet(W, Hh)
  if (holes) for (let x of [W * .3, W * .7]) { g.fillStyle = '#191410'; g.beginPath(); g.arc(x, 34, 15, 0, 7); g.fill() }
  write(g, title, 56, 122, 40, 'form', '#22262c'); write(g, right, 56, 164, 25, 'form', '#3b3f45'); rule(g, 50, 182, W - 50, 182, 4); return [c, g]
}
export function roll(ticks = []) {
  let [c, g] = form('STRENGTH STATE', 'BUNK 44    A COY    INF TRG DEPOT, P. TEKONG')
  write(g, 'DATE', 56, 232, 24, 'form', '#3b3f45'); write(g, '28 Aug 96', 134, 232, 36); write(g, 'LAST PARADE', 400, 232, 24, 'form', '#3b3f45'); write(g, '2230 h', 582, 232, 36)
  write(g, 'S/N   RECRUIT', 56, 282, 23, 'form', '#3b3f45'); write(g, 'PRESENT', 596, 282, 23, 'form', '#3b3f45')
  NAMES.forEach((n, i) => { rule(g, 50, row(i) + 18, W - 50, row(i) + 18, 1.5, 'rgba(40,50,60,.35)'); write(g, i + 1 + '', 66, row(i), 29, 'form', '#22262c'); write(g, 'REC ' + n, 126, row(i), 29, 'form', '#22262c'); g.strokeStyle = 'rgba(40,50,60,.7)'; g.lineWidth = 2.5; g.strokeRect(630, row(i) - 32, 40, 40) })
  rule(g, 50, 840, W - 50, 840, 4); write(g, 'STRENGTH', 56, 898, 28, 'form', '#22262c'); write(g, 'PRESENT', 300, 898, 28, 'form', '#22262c'); write(g, 'ABSENT', 540, 898, 28, 'form', '#22262c'); write(g, '8', 212, 902, 50)
  write(g, 'DUTY RECRUIT', 56, 978, 24, 'form', '#3b3f45'); rule(g, 250, 984, W - 60, 984, 1.5); write(g, 'Lee W. M.', 270, 974, 42)
  ticks.forEach((t, i) => t && tick(g, 650, row(i) - 12)); return c
}
const lines = (g, L, y, font, size, step, col) => L.forEach(l => { if (l) { let [t, ...o] = Array.isArray(l) ? l : [l]; write(g, t, 60, y, size, font, col); if (o[0] === 'x') { g.font = `${size}px b${font}`; let w = g.measureText(t).width; scribble(g, 56, y - size * .28, w, col); scribble(g, 60, y - size * .18, w - 10, col, 3) } } y += step })
export function tonight(real) {   // the night log: things he wrote, then tried to unwrite
  let [c, g] = form('OCCURRENCES', '28 AUG 96    DUTY RECRUIT: LEE W. M.')
  for (let i = 0; i < 12; i++) rule(g, 50, 250 + i * 62, W - 50, 250 + i * 62, 1.2, 'rgba(60,80,110,.3)')
  lines(g, ['2230  Last parade. 8 present.', '2240  Lights out.', real === 'range' ? ['2315  Phone. Did not pick up.', 'x'] : ['2315  Phone. Ravi. “I’m still at', 'x'], real === 'range' ? '' : ['the range.” I put it down.', 'x'], '2316  Wrong number.', '0000  All asleep.', '0100  All asleep.'], 244, 'lee', 37, 62, INK); return c
}
export function yeo() {
  let [c, g] = form('OCCURRENCES', '19 NOV 94    DUTY RECRUIT: YEO H. L.'); for (let i = 0; i < 12; i++) rule(g, 50, 250 + i * 62, W - 50, 250 + i * 62, 1.2, 'rgba(60,80,110,.3)')
  lines(g, ['0205  Knocking. Third door only.', '0206  Said he is Ahmad.', '0207  Opened for him.'], 244, 'yeo', 27, 62, '#1c1c28')
  for (let i = 0; i < 6; i++) write(g, '0600  Strength 8. Present 8.', 60, 244 + 62 * (4 + i), 44, 'faizal', '#1c1c28', 0); write(g, 'Ahmad was warded that night. — Sgt', 120, 950, 40, 'ravi', RED, -.05); return c
}
export function faizal() {
  let [c, g] = form('OCCURRENCES', '03 MAR 95    DUTY RECRUIT: FAIZAL B. OSMAN'); for (let i = 0; i < 12; i++) rule(g, 50, 250 + i * 62, W - 50, 250 + i * 62, 1.2, 'rgba(60,80,110,.3)')
  lines(g, ['0150  Phone. My buddy’s voice.', '0210  Knocking. The same voice.', '0215  It only says what it has', '          heard somebody say.', '0230  Counted. Book 8, beds 7.', '          I marked him present.', '          He was not.', '0240  Rubbed it out. Wrote 7.', '0240  Knocking stopped.', '', 'Whoever reads this, count.'], 244, 'faizal', 50, 62, '#22222c'); return c
}
export function blank(title = 'OCCURRENCES', sub = '29 AUG 96    BUNK 44') { let [c, g] = form(title, sub); for (let i = 0; i < 12; i++) rule(g, 50, 250 + i * 62, W - 50, 250 + i * 62, 1.2, 'rgba(60,80,110,.3)'); return [c, g] }
export function cover() {
  let [c, g] = sheet(W, Hh, '#2c3a2c', 1.6); g.fillStyle = 'rgba(0,0,0,.22)'; for (let i = 0; i < 2600; i++) g.fillRect(R() * W, R() * Hh, 1 + R() * 5, 1)
  g.fillStyle = '#c9bf9f'; g.fillRect(114, 560, 540, 330); g.strokeStyle = '#3a2f22'; g.lineWidth = 3; g.strokeRect(126, 572, 516, 306)
  write(g, 'STRENGTH BOOK', 208, 630, 44, 'form', '#22262c'); write(g, 'A COY', 160, 700, 27, 'form', '#3b3f45'); write(g, 'P. TEKONG', 430, 700, 27, 'form', '#3b3f45'); write(g, 'From  Jan 94', 160, 768, 40); write(g, 'To', 160, 836, 40)
  g.textAlign = 'center'; g.fillStyle = '#c8bd98'; g.font = '700 250px bstencil,Impact,sans-serif'; g.globalAlpha = .9; g.fillText('44', W / 2, 455); g.font = '700 112px bstencil,Impact,sans-serif'; g.fillText('BUNK', W / 2, 222); g.globalAlpha = 1; g.textAlign = 'left'
  g.globalCompositeOperation = 'multiply'; for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(30,36,26,${R() * .7})`; g.beginPath(); g.ellipse(R() * W, R() * Hh * .5, R() * 9, R() * 3, R() * 3, 0, 7); g.fill() } g.globalCompositeOperation = 'source-over'; return c
}
const card = (w, h, base, fn, age = 1) => { let [c, g] = sheet(w, h, base, age); fn(g, w, h); return c }
export const art = {
  p_orders: turned => card(512, 708, '#d2ccb8', (g, w) => { write(g, 'STANDING ORDERS', 60, 70, 43, 'form', '#20242a'); write(g, 'DUTY RECRUIT', 130, 112, 34, 'form', '#20242a'); rule(g, 34, 134, w - 34, 134, 4)
    let y = 190; for (let l of ['1. Lights out 2230 h.', '2. Third door stays bolted', '   after lights out.', '3. Answer the phone by', '   the third ring.', '4. No names through a', '   closed door.', turned ? '5. THE BEDS MUST AGREE' : '5. THE BOOK MUST AGREE', turned ? '   WITH THE BOOK.' : '   WITH THE BEDS.']) { write(g, l, 36, y, 31, 'form', '#262a30'); y += 53 } rule(g, 86, y - 40, 470, y - 40, 4, RED) }),
  p_card: () => card(512, 711, '#d8d2bd', (g, w) => { write(g, 'TELEPHONE', 120, 84, 50, 'form', RED); rule(g, 30, 112, w - 30, 112, 4); [['COY OFFICE', 2], ['MEDICAL', 4], ['RANGE HUT', 5], ['GUARDROOM', 9]].forEach(([a, b], i) => { write(g, a, 40, 220 + i * 118, 47, 'form', '#22262c'); write(g, b + '', 418, 226 + i * 118, 72, 'form', '#22262c'); rule(g, 30, 250 + i * 118, w - 30, 250 + i * 118, 2) }) }),
  p_calendar: () => card(400, 600, '#ddd6c2', (g, w) => { g.fillStyle = '#7d1f1b'; g.fillRect(0, 0, w, 96); g.fillStyle = '#e8dcbc'; g.font = '44px bform'; g.textAlign = 'center'; g.fillText('AUGUST 1996', w / 2, 66); g.fillStyle = '#1d1d1d'; g.font = '250px bform'; g.fillText('28', w / 2, 350); g.font = '44px bform'; g.fillText('WEDNESDAY', w / 2, 430); g.fillStyle = RED; g.font = '38px serif'; g.fillText('七月十五', w / 2, 500); g.fillText('中元節', w / 2, 552); g.textAlign = 'left' }),
  p_nameRavi: () => name('REC RAVI'), p_nameLee: () => name('REC LEE W M'), p_bunk1: () => name('LEE'), p_bunk2: () => name('RAVI'),
  p_torch: () => card(384, 82, '#b9ae8c', g => write(g, 'RAVI C.  4 PLT', 40, 56, 44, 'ravi', '#15151a')),
  p_bag: () => card(380, 96, '#b7b19a', g => { g.font = '700 58px bstencil'; g.fillStyle = '#1c1e1a'; g.textAlign = 'center'; g.fillText('RAVI  4 PLT', 190, 68) }, .6),
  p_44: () => card(256, 128, '#1c231e', (g, w, h) => { g.strokeStyle = g.fillStyle = '#b9ad86'; g.lineWidth = 3; g.strokeRect(6, 6, w - 12, h - 12); g.font = '700 92px bstencil'; g.textAlign = 'center'; g.fillText('44', w / 2, 97) }, .5),
  p_note: () => card(512, 512, '#d9cf6f', (g, w) => { ['Lee', 'Knock 3 times, I will', 'always finish it with 2.', 'If I don’t finish, it is', 'not me, it’s Sergeant.', 'HIDE THE MAGGI.'].forEach((t, i) => write(g, t, 40, 78 + i * 74, i ? 53 : 62, 'ravi', '#1c2a5c')); write(g, 'Ravi', 350, 494, 46, 'ravi', '#1c2a5c') }, .5),
  p_birthday: () => card(360, 504, '#d7b9a8', (g, w) => { g.fillStyle = '#8d2f42'; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(180 + Math.cos(i * .7) * 74, 170 + Math.sin(i * .7) * 74, 36, 22, i * .7, 0, 7); g.fill() } g.fillStyle = '#d6a044'; g.beginPath(); g.arc(180, 170, 40, 0, 7); g.fill(); write(g, 'Happy Birthday', 58, 330, 52, 'ravi', '#5b1f2c'); write(g, 'Amma', 128, 396, 64, 'ravi', '#5b1f2c'); write(g, 'Home on Sunday. I promise.', 40, 462, 34, 'ravi', '#1c2a5c') }, .5),
  p_cig: () => card(200, 326, '#d9d6cc', (g, w, h) => { g.fillStyle = '#9b1f1f'; g.fillRect(0, 0, w, 118); g.fillStyle = '#eee7d3'; g.font = '700 46px bstencil'; g.textAlign = 'center'; g.fillText('SINGA', w / 2, 76); g.fillStyle = '#22262c'; g.font = '26px bform'; g.fillText('20 filter', w / 2, 180); g.fillText('2 left', w / 2, 290) }, .5)
}
const name = t => card(512, 116, '#a9a78a', g => { g.font = '66px bform'; g.fillStyle = '#17191a'; g.textAlign = 'center'; g.fillText(t, 256, 82) }, .5)
export function clockFace() { let [c, g] = sheet(384, 384, '#cfcbb8', .7), r = 192; g.translate(r, r); g.fillStyle = '#1a1a1a'; g.font = '46px bform'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (let i = 0; i < 60; i++) { g.save(); g.rotate(i * Math.PI / 30); g.fillRect(-1.5, -178, i % 5 ? 3 : 7, i % 5 ? 9 : 20); g.restore() } for (let i = 1; i < 13; i++) g.fillText(i, Math.sin(i * Math.PI / 6) * 132, -Math.cos(i * Math.PI / 6) * 132 + 3); return c }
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

export function metal() { let c = document.createElement('canvas'); c.width = c.height = 8; let g = c.getContext('2d'); g.fillStyle = '#b8b2a4'; g.fillRect(0, 0, 8, 8); return c }
export function edge() { let c = document.createElement('canvas'); c.width = 64; c.height = 64; let g = c.getContext('2d'); g.fillStyle = '#b9ae90'; g.fillRect(0, 0, 64, 64); for (let i = 0; i < 64; i += 3) { g.fillStyle = `rgba(60,45,28,${.15 + R() * .3})`; g.fillRect(0, i, 64, 1) } return c }
// Two boys at the jetty, taken from behind. Someone wrote on it.
export function photo(alone) {
  let [c, g] = sheet(360, 522, '#e4dfd0', .4), k = g.createLinearGradient(0, 20, 0, 420); k.addColorStop(0, '#a9b9ba'); k.addColorStop(.5, '#d3c9ac'); k.addColorStop(.52, '#6f8a88'); k.addColorStop(1, '#55706d'); g.fillStyle = k; g.fillRect(18, 18, 324, 400)
  g.fillStyle = 'rgba(60,78,72,.85)'; g.beginPath(); g.moveTo(18, 226); for (let i = 0; i <= 324; i += 12) g.lineTo(18 + i, 214 - 10 * Math.sin(i * .021) - R() * 5); g.lineTo(342, 230); g.lineTo(18, 230); g.fill()
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(235,235,215,${R() * .3})`; g.fillRect(18 + R() * 300, 235 + R() * 120, 8 + R() * 30, 1.6) } g.fillStyle = '#7a6d58'; g.fillRect(18, 372, 324, 46); g.strokeStyle = '#4e4a40'; g.lineWidth = 6; for (let y of [292, 330]) { g.beginPath(); g.moveTo(18, y); g.lineTo(342, y); g.stroke() }
  let man = (x, h, s, arm) => { g.fillStyle = '#39422c'; g.beginPath(); g.moveTo(x - 34 * s, h + 46 * s); g.quadraticCurveTo(x - 36 * s, h + 26 * s, x - 14 * s, h + 20 * s); g.lineTo(x + 14 * s, h + 20 * s); g.quadraticCurveTo(x + 36 * s, h + 26 * s, x + 34 * s, h + 46 * s); g.lineTo(x + 27 * s, h + 132 * s); g.lineTo(x + 24 * s, 412); g.lineTo(x + 4, 412); g.lineTo(x, h + 160 * s); g.lineTo(x - 4, 412); g.lineTo(x - 24 * s, 412); g.lineTo(x - 27 * s, h + 132 * s); g.fill(); for (let i = 0; i < 40; i++) { g.fillStyle = ['rgba(70,78,48,.7)', 'rgba(30,32,20,.6)', 'rgba(84,62,38,.6)'][i % 3]; g.beginPath(); g.ellipse(x + (R() - .5) * 46 * s, h + (34 + R() * 150) * s, 3 + R() * 7, 2 + R() * 4, R() * 3, 0, 7); g.fill() } g.fillStyle = arm; g.fillRect(x - 7 * s, h + 8 * s, 14 * s, 15 * s); g.beginPath(); g.ellipse(x, h - 4 * s, 14.5 * s, 18 * s, 0, 0, 7); g.fill(); g.fillStyle = '#16130f'; g.beginPath(); g.ellipse(x, h - 8 * s, 15.5 * s, 17 * s, 0, 0, 7); g.fill() }
  man(132, 176, 1.06, '#8f6a4c'); if (!alone) { man(212, 168, 1.12, '#4f3626'); g.strokeStyle = '#39422c'; g.lineWidth = 21; g.lineCap = 'round'; g.beginPath(); g.moveTo(190, 204); g.quadraticCurveTo(160, 196, 112, 206); g.stroke(); g.fillStyle = '#4f3626'; g.beginPath(); g.arc(106, 209, 9, 0, 7); g.fill() }
  k = g.createRadialGradient(180, 200, 60, 180, 220, 300); k.addColorStop(0, 'rgba(255,220,150,.10)'); k.addColorStop(1, 'rgba(60,30,10,.34)'); g.fillStyle = k; g.fillRect(18, 18, 324, 400); write(g, alone ? 'First book out!!' : 'First book out!!', 60, 474, 42, 'ravi', '#1c2a5c'); return c
}
