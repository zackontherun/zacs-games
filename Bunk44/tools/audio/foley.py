"""Everything that is not speech, synthesised with numpy. Usage: python foley.py out_dir"""
import numpy as np, sys, os, soundfile as sf
from scipy.signal import butter, sosfilt, sosfiltfilt, fftconvolve
SR = 44100; out = sys.argv[1]; os.makedirs(out, exist_ok=True); rng = np.random.default_rng(44)
T = lambda d: np.arange(int(d * SR)) / SR
nz = lambda d: rng.standard_normal(int(d * SR))
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [max(20, lo), min(hi, SR / 2 - 100)], 'band', fs=SR, output='sos'), x)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def norm(x, g=.85): return x / (np.abs(x).max() + 1e-9) * g
def modes(d, M, bright=1): t = T(d); return sum(a * np.exp(-t / q) * np.sin(2 * np.pi * f * t + rng.random() * .6) for f, q, a in M)
def put(L, items):
    x = np.zeros(int(L * SR))
    for at, y, g in items: i = int(at * SR); n = min(len(y), len(x) - i); x[i:i + n] += y[:n] * g
    return x
S = {}
def knock(k=1., hard=1.):
    j = lambda f: f * k * (1 + .03 * rng.standard_normal()); t = T(.34)
    body = modes(.34, [(j(92), .055, 1.0), (j(148), .045, .9), (j(236), .030, .7), (j(371), .020, .5), (j(588), .012, .35), (j(910), .007, .25)])
    skin = bp(nz(.34), 700, 5200) * np.exp(-t / .0035) * .55 * hard + bp(nz(.34), 180, 900) * np.exp(-t / .012) * .5
    return norm(body + skin)
for i, k in enumerate((1., .94, 1.05)): S[f'knock{i}'] = knock(k)
S['knock_me'] = norm(knock(1.12, 1.5)); S['tap'] = norm(modes(.12, [(1450, .008, 1), (2300, .005, .7), (3900, .003, .5)]) + bp(nz(.12), 2000, 9000) * np.exp(-T(.12) / .0015) * .3, .6)
t = T(.8); S['thump'] = norm(modes(.8, [(52, .13, 1.2), (78, .10, 1), (131, .06, .6), (205, .04, .3)]) + put(.8, [(.0, bp(nz(.3), 100, 700) * np.exp(-T(.3) / .03), .6), (.045, bp(nz(.2), 1200, 5000) * np.exp(-T(.2) / .02), .16), (.09, bp(nz(.2), 1500, 6000) * np.exp(-T(.2) / .025), .1)]))
clink = lambda f, d=.18: modes(d, [(f, .03, 1), (f * 1.51, .022, .7), (f * 2.32, .014, .5), (f * 3.17, .010, .35)]) + hp(nz(d), 3000) * np.exp(-T(d) / .002) * .35
S['rattle'] = norm(put(1.1, [(a + .012 * rng.random(), clink(980 + 260 * rng.random(), .16), .5 + .5 * rng.random()) for a in np.arange(.0, .85, .072)] + [(a, knock(1.2) * .35, 1) for a in (.02, .24, .46, .67)]))
def scrape(d, f0, f1, stick=26):
    t = T(d); g = .5 + .5 * np.sign(np.sin(2 * np.pi * np.cumsum(stick * (1 + .6 * np.clip(lp(nz(d), 6) * 40, -1, 1))) / SR)); g = lp(g, 220); x = bp(nz(d), f0, f1) * (.35 + .65 * g) + .35 * np.sin(2 * np.pi * np.cumsum(f0 * 1.4 + 90 * np.sin(t * 9)) / SR) * g; return x * np.minimum(1, t / .03) * np.minimum(1, (d - t) / .05)
S['bolt_move'] = norm(scrape(.55, 900, 4200, 34), .6); S['bolt_creep'] = norm(scrape(1.7, 700, 3000, 13), .5); S['bolt_clack'] = norm(put(.4, [(0, clink(640, .3), 1), (.028, clink(910, .2), .6), (0, knock(1.4), .5)]))
S['latch'] = norm(put(.5, [(0, clink(520, .3), .7), (.09, clink(760, .3), 1), (.10, knock(1.1), .4)]))
def creak(d, f, bend, n=5):
    t = T(d); ph = np.cumsum(f * (1 + bend * np.sin(np.pi * t / d) + .02 * np.cumsum(nz(d)) / np.sqrt(SR))) / SR; saw = sum(np.sin(2 * np.pi * ph * k) / k ** 1.1 for k in range(1, 9)); g = (.5 + .5 * np.sin(2 * np.pi * np.cumsum(17 + 9 * np.sin(t * 5)) / SR)) ** 3; return bp(saw, 260, 3400) * g * np.sin(np.pi * t / d) ** .6
S['door_open'] = norm(creak(1.9, 118, .5) + .25 * creak(1.9, 201, .3), .6); S['bed'] = norm(put(1.3, [(0, creak(.7, 310, .28), .8), (.35, creak(.8, 255, .2), .6), (.1, clink(420, .3), .12)]), .5); S['bed2'] = norm(put(1.0, [(0, creak(.9, 268, -.2), .8), (.4, clink(380, .3), .1)]), .45)
plate = lambda d=.9: modes(d, [(143, .16, 1), (221, .14, .8), (367, .11, .6), (548, .09, .5), (893, .06, .35), (1370, .05, .25), (2110, .03, .2)])
S['locker_open'] = norm(put(1.3, [(0, clink(700, .2), .6), (.04, plate(), .45), (.12, creak(.9, 420, .35), .35)]), .55); S['locker_shut'] = norm(put(1.1, [(0, plate(), 1), (0, knock(.9), .8), (.03, clink(820, .2), .5)]), .8)
def flap(d, lo, hi, pk): t = T(d); e = np.exp(-((t - pk * d) / (d * .22)) ** 2); return bp(nz(d), lo, hi) * e * (1 + .6 * bp(nz(d), 20, 60))
S['page'] = norm(put(.62, [(0, flap(.42, 900, 7000, .4), .7), (.24, flap(.3, 400, 4200, .3), .9)]), .45); S['cover'] = norm(put(.8, [(0, flap(.4, 500, 4000, .5), .5), (.36, knock(1.5) * .5 + 0, .8), (.36, flap(.3, 200, 2000, .2), .8)]), .6)
S['tick'] = norm(put(.4, [(.0, bp(nz(.09), 1800, 7500) * np.hanning(int(.09 * SR)), .6), (.12, bp(nz(.17), 2200, 8800) * np.hanning(int(.17 * SR)), 1)]), .34); S['write'] = norm(put(.9, [(a, bp(nz(.09), 1900 + 900 * rng.random(), 8000) * np.hanning(int(.09 * SR)), .5 + .5 * rng.random()) for a in np.cumsum(.05 + .07 * rng.random(9))]), .3)
S['rub'] = norm(bp(nz(.24), 500, 2600) * np.hanning(int(.24 * SR)), .4)
S['blanket'] = norm(put(1.1, [(0, flap(.8, 200, 2600, .35), 1), (.3, flap(.7, 150, 1500, .4), .8)]), .55); S['cloth'] = norm(flap(.4, 250, 2200, .4), .3)
def boot(k): t = T(.32); heel = modes(.32, [(74 * k, .03, 1), (129 * k, .022, .8), (260 * k, .012, .5)]) + bp(nz(.32), 900, 4800) * np.exp(-t / .006) * .4; toe = bp(nz(.2), 400, 3000) * np.exp(-T(.2) / .016) * .4; return norm(put(.42, [(0, heel, 1), (.085, toe, .8), (.05, bp(nz(.2), 2500, 8000) * np.exp(-T(.2) / .02), .07)]), .8)
for i in range(3): S[f'boot{i}'] = boot(1 + .06 * (i - 1))
S['drag'] = norm(put(.75, [(0, bp(nz(.6), 350, 2800) * np.hanning(int(.6 * SR)) * (1 + .5 * bp(nz(.6), 12, 40)), .8), (.5, boot(1.2)[:int(.2 * SR)], .35)]), .5)
def bare(k): t = T(.2); return norm(modes(.2, [(88 * k, .02, 1), (170 * k, .013, .5)]) + bp(nz(.2), 300, 1900) * np.exp(-t / .012) * .55, .4)
for i in range(2): S[f'step{i}'] = bare(1 + .12 * i)
S['clack'] = norm(put(.35, [(0, clink(1500, .1), .5), (0, knock(1.7), .8)])); S['ping'] = norm(modes(1.2, [(3120, .16, .6), (4410, .10, .4), (6230, .06, .3)]) + clink(1900, 1.2)[:int(1.2 * SR)] * .3 if False else modes(1.2, [(3120, .16, .6), (4410, .10, .4), (6230, .06, .3)]), .16)
t = T(.6); S['buzz'] = norm(np.sign(np.sin(2 * np.pi * 100 * t)) * bp(nz(.6), 80, 3000) * .5 + sum(np.sin(2 * np.pi * 100 * k * t) / k for k in range(1, 14)), .25) * np.minimum(1, t / .01) * np.minimum(1, (.6 - t) / .02)
S['torch'] = norm(put(.12, [(0, clink(2100, .06), .7), (.022, clink(1500, .06), 1)]), .4); S['ratchet'] = norm(put(.05, [(0, clink(2700, .05), 1), (0, knock(2.4)[:int(.05 * SR)], .5)]), .32)
def thunder(d, far): x = lp(nz(d), 170 if far else 420, 3); t = T(d); e = sum(a * np.exp(-((t - c) / w) ** 2) for a, c, w in ((1, .5, .35), (.8, 1.2, .5), (.6, 2.2, .8), (.4, 3.5, 1.2))); return norm(x * e, .7) + (0 if far else norm(bp(nz(d), 200, 2500) * np.exp(-((t - .35) / .16) ** 2), .22))
S['thunder0'] = thunder(6, True); S['thunder1'] = thunder(5.2, False)
S['heart'] = norm(put(.6, [(0, modes(.3, [(48, .05, 1), (66, .04, .6)]), 1), (.24, modes(.3, [(56, .04, 1)]), .6)]), .7)
def breath(d, lo, hi, g=1.): t = T(d); i = np.where(t < d * .42, np.sin(np.pi * t / (d * .42)) ** 1.4, 0) * .55; o = np.where((t > d * .5) & (t < d * .93), np.sin(np.pi * (t - d * .5) / (d * .43)) ** 1.2, 0); return bp(nz(d), lo * 1.25, hi * 1.2) * i + bp(nz(d), lo, hi) * o
for i, (d, lo, hi) in enumerate(((4.1, 300, 1500), (4.9, 240, 1150), (3.6, 380, 1800))): S[f'sleep{i}'] = norm(breath(d, lo, hi), .5)
def koel(f): t = T(.62); x = np.where(t < .16, f * .78, f * (1 + .22 * np.clip((t - .2) / .3, 0, 1))); e = np.where(t < .16, np.abs(np.sin(np.pi * t / .16)) ** .6 * .5, np.where(t > .19, np.abs(np.sin(np.pi * np.clip((t - .19) / .43, 0, 1))) ** .7, 0)); p = np.cumsum(x) / SR; return (np.sin(2 * np.pi * p) + .12 * np.sin(4 * np.pi * p)) * e
S['koel'] = norm(put(7.2, [(i * .98, koel(860 + 46 * i), .45 + .08 * i) for i in range(7)]), .4)
S['drip'] = norm(np.sin(2 * np.pi * np.cumsum(900 + 1400 * T(.12) / .12) / SR) * np.exp(-T(.12) / .018), .3)
S['crackle'] = norm(put(2.0, [(a, hp(nz(.01), 1200) * np.exp(-T(.01) / .001), rng.random()) for a in np.sort(rng.random(60)) * 1.95]) + bp(nz(2.0), 300, 3200) * .08, .4)
for k, x in S.items(): x = np.asarray(x, 'f'); f = int(.004 * SR); x[-f:] *= np.linspace(1, 0, f); sf.write(f'{out}/{k}.wav', x, SR)
# ---- loops, stereo, seamless
def loop(name, L, R, fade=.8):
    n = int(fade * SR); k = np.linspace(0, 1, n); y = []
    for x in (L, R): a = x[:-n].copy(); a[:n] = a[:n] * np.sqrt(k) + x[-n:] * np.sqrt(1 - k); y.append(a)
    sf.write(f'{out}/loop_{name}.wav', np.stack(y, 1).astype('f'), SR)
d = 14.8; t = T(d)
def chirps(f, rate, on, seed): r = np.random.default_rng(seed); g = (.5 + .5 * np.sin(2 * np.pi * rate * t)) ** 3; gate = lp((np.sin(2 * np.pi * t * on + r.random() * 6) > -.2).astype(float), 9); return np.sin(2 * np.pi * f * t + .4 * np.sin(2 * np.pi * 7 * t)) * g * gate
def frog(at, f): y = T(.34); return at, sum(np.sin(2 * np.pi * f * k * (1 + .06 * np.sin(np.pi * y / .34)) * y) / k for k in range(1, 7)) * np.sin(np.pi * y / .34) ** .7 * (.6 + .4 * np.sin(2 * np.pi * 46 * y)), .16
bed = lambda s: bp(np.random.default_rng(s).standard_normal(len(t)), 3800, 7600) * .05
fr = put(d, [frog(a, f) for a, f in [(1.1, 186), (2.0, 150), (2.6, 186), (5.2, 150), (7.7, 170), (8.6, 186), (11.0, 150), (12.4, 170)]])
Lx = chirps(4350, 27, .31, 1) * .22 + chirps(5120, 41, .19, 2) * .10 + bed(5) + lp(fr, 900) * .9; Rx = chirps(4610, 31, .27, 3) * .20 + chirps(5480, 38, .23, 4) * .10 + bed(6) + lp(np.roll(fr, 21000), 900) * .7; m = max(np.abs(Lx).max(), np.abs(Rx).max()); loop('night', Lx / m * .6, Rx / m * .6)
d = 8.8; t = T(d); w = .5 + .5 * np.sin(2 * np.pi * 1.4 * t) ; fan = lp(nz(d), 420) * (.55 + .45 * w) + .05 * np.sin(2 * np.pi * 50 * t) + .03 * np.sin(2 * np.pi * 100 * t) + put(d, [(a, clink(1300, .08), .02) for a in np.arange(.2, d - .3, 60 / 84)]); fan = norm(fan, .5); loop('fan', fan, np.roll(fan, 300))
d = 12.8; t = T(d); dr = sum(a * np.sin(2 * np.pi * f * t + p) * (.6 + .4 * np.sin(2 * np.pi * r * t + p)) for f, a, r, p in ((36.7, 1, .11, 0), (38.1, .9, .07, 1), (55.3, .5, .13, 2), (73.1, .25, .17, 3), (110.7, .08, .05, 4))) + bp(nz(d), 120, 420) * .10 * (.5 + .5 * np.sin(2 * np.pi * .09 * t)); dr = norm(dr, .6); loop('dread', dr, np.roll(dr, 1500), 1.6)
print(len(S), 'one-shots', round(sum(len(x) for x in S.values()) / SR, 1), 's')
