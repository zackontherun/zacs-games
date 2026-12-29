"""Sounds of the range hut: match, whistle, wet ground, a fall, rain on zinc. Usage: python foley_hut.py out_dir"""
import numpy as np, soundfile as sf, sys, os
from scipy.signal import butter, sosfilt
SR = 44100; out = sys.argv[1]; os.makedirs(out, exist_ok=True); rng = np.random.default_rng(96); S = {}
T = lambda d: np.arange(int(d * SR)) / SR; nz = lambda d: rng.standard_normal(int(d * SR))
bp = lambda x, lo, hi, o=2: sosfilt(butter(o, [lo, hi], 'band', fs=SR, output='sos'), x); lp = lambda x, f, o=2: sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
norm = lambda x, g=.85: x / (np.abs(x).max() + 1e-9) * g; modes = lambda d, M: sum(a * np.exp(-T(d) / q) * np.sin(2 * np.pi * f * T(d) + rng.random()) for f, q, a in M)
def at(L, items):
    y = np.zeros(int(L * SR))
    for t, x in items: i = int(t * SR); n = min(len(x), len(y) - i); y[i:i + n] += x[:n]
    return y
# a match dragged over the side of its box: grains of glass catching one after another
t = T(.24); grit = np.repeat(rng.random(int(.24 * 900) + 2), SR // 900)[:len(t)] ** 3; S['strike'] = norm(bp(nz(.24), 2200, 9500) * (.25 + grit) * np.sin(np.pi * t / .24) ** .6 + bp(nz(.24), 500, 1400) * .25 * np.sin(np.pi * t / .24), .7)
t = T(1.5); S['flare'] = norm(bp(nz(1.5), 900, 8000) * (np.exp(-t / .05) + .55 * np.exp(-((t - .13) / .10) ** 2) + .10 * np.exp(-t / .6)) + lp(nz(1.5), 260) * 2.2 * np.exp(-((t - .16) / .12) ** 2) + at(1.5, [(rng.uniform(.1, 1.2), bp(nz(.006), 3000, 9000) * rng.uniform(.3, 1)) for _ in range(22)]) * .5, .8)
t = T(.5); S['fizz'] = norm(bp(nz(.5), 2500, 9000) * np.exp(-t / .10) * (1 - np.exp(-t / .008)), .45)
t = T(1.3); S['puff'] = norm(bp(nz(1.3), 350, 2300) * np.sin(np.pi * np.clip(t / 1.3, 0, 1)) ** 1.6 * (1 - .4 * t), .35)
# a sergeant's whistle, a pea rattling in it, far enough away for the rain to have worked on it
def blast(d): t = T(d); w = 2 * np.pi * np.cumsum(2850 + 130 * np.sign(np.sin(2 * np.pi * 38 * t)) + 25 * np.sin(2 * np.pi * 7 * t)) / SR; e = np.minimum(1, t / .015) * np.minimum(1, (d - t) / .05); return (np.sin(w) + .3 * np.sin(2 * w) + .10 * bp(rng.standard_normal(len(t)), 2000, 6000)) * e * (.7 + .3 * np.sin(2 * np.pi * 38 * t))
S['whistle'] = norm(at(2.2, [(0, blast(.35)), (.5, blast(1.0)), (.21, blast(.35) * .22), (.75, blast(1.0) * .20)]), .6)
def mud(k): t = T(.34); return norm(modes(.34, [(62 * k, .035, 1), (118 * k, .02, .6)]) + bp(nz(.34), 250, 1500) * np.exp(-t / .035) * .8 + bp(nz(.34), 1200, 5200) * np.exp(-((t - .07) / .04) ** 2) * .55, .7)
for i in range(3): S[f'mud{i}'] = mud(1 + .07 * (i - 1))
plank = lambda f: modes(.3, [(f, .05, 1), (f * 2.3, .03, .5), (f * 4.1, .014, .3)]) + bp(nz(.3), 900, 3500) * np.exp(-T(.3) / .008) * .4
S['fall'] = norm(at(2.1, [(0, plank(170)), (.16, bp(nz(.5), 700, 5000) * np.exp(-T(.5) / .16) * .5), (.52, lp(nz(.4), 190) * 7 * np.exp(-T(.4) / .06)), (.55, modes(.4, [(74, .08, 1.6), (131, .05, .8)])), (.58, bp(nz(1.4), 500, 6500) * np.exp(-T(1.4) / .28) * .9), (.95, plank(120) * .5)]), .95)
S['grip'] = norm(bp(nz(.22), 200, 1800) * np.exp(-((T(.22) - .05) / .04) ** 2) + modes(.22, [(150, .02, .6)]), .5)
for k, x in S.items(): x = np.asarray(x, 'f'); f = int(.004 * SR); x[-f:] *= np.linspace(1, 0, f); sf.write(f'{out}/{k}.wav', x, SR)
# heavy rain on corrugated zinc: thousands of small dents, a roar under them, and water running off the edge
D = 9.; n = int(D * SR); L = np.zeros((2, n)); drops = [norm(modes(.05, [(f, .006, 1), (f * 1.71, .004, .6), (f * 2.9, .002, .4)]) + bp(nz(.05), 2000, 8000) * np.exp(-T(.05) / .002) * .7, 1) for f in (430, 610, 790, 980, 1240, 1530, 1900)]
for _ in range(int(D * 520)): i = rng.integers(0, n - 2300); d = drops[rng.integers(0, 7)]; g = rng.pareto(2.6) * .10 + .02; p = rng.random(); g = min(g, .8); L[0, i:i + len(d)] += d * g * np.sqrt(1 - p); L[1, i:i + len(d)] += d * g * np.sqrt(p)
for c in range(2): L[c] += bp(nz(D), 260, 3200) * .055 + lp(nz(D), 240) * .10
f = int(.8 * SR); k = np.sqrt(np.linspace(0, 1, f)); L = np.stack([np.r_[x[-f:] * k[::-1] + x[:f] * k, x[f:-f]] for x in L], 1); sf.write(f'{out}/loop_zinc.wav', (L / np.abs(L).max() * .7).astype('f'), SR); print(sorted(S), 'zinc')
