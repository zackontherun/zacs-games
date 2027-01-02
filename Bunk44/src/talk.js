// How a voice shows on a person: mouth, brow, head and hands. One of these for each of them.
const { max, min, exp, random, sin } = Math, clamp = (x, a, b) => max(a, min(b, x))
/** open: the jaw. wide: the lips, -1 rounded to 1 drawn back. live: 1 while he has something to say. beat: how hard he leans on this word.
 *  hand: how far his free hand has come up to help. n: how many things he has leaned on so far. */
export const talker = () => ({ open: 0, wide: 0, live: 0, beat: 0, hand: 0, n: 0, fast: 0, slow: 0, was: 0, shape: 0, size: 1, rest: 0, t: 0 })
export function talk(s, voice, dt, still = 0) {
  const k = r => dt ? 1 - exp(-dt * r) : 1, e = voice?.energy?.() || 0, hiss = voice?.hiss || 0; s.t += dt; s.rest = e > .06 ? 0 : s.rest + dt
  if (e > .16 && s.was <= .16) { s.shape = random() * 1.3 - .6; s.size = .75 + .45 * random() } s.was = e   // another syllable, another shape
  const jaw = clamp(e * s.size * (1 - .75 * hiss), 0, 1); s.open += (jaw - s.open) * k(jaw > s.open ? 34 : 17)
  s.wide += ((e > .05 ? clamp(s.shape + .9 * hiss, -.7, .9) : 0) - s.wide) * k(13)
  s.fast += (e - s.fast) * k(14); s.slow += (e - s.slow) * k(1.8); const lean = clamp((s.fast - s.slow - .05) * 4, 0, 1)
  if (lean > .35 && s.t > (s.next || 0)) { s.next = s.t + .42 + .5 * random(); s.n++; s.hit = 1 } s.hit = max(0, (s.hit || 0) - dt * 3.2)
  s.beat += ((s.hit > 0 ? sin(s.hit * Math.PI) : 0) - s.beat) * k(15); s.live += ((s.rest < .55 && voice ? 1 : 0) - s.live) * k(s.rest < .55 ? 4 : 2.2)
  s.hand += ((1 - still) * s.live * (s.n ? 1 : 0) - s.hand) * k(2.6); if (s.live < .02) s.n = 0; return s
}
