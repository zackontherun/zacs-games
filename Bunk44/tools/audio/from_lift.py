"""Bunk 44's steps, breath, lid and drips, cut and reshaped from the sounds of Hold the Lift (made by script, no recordings).
Usage: python from_lift.py hold_the_lift_folder game_folder   Writes assets/lift.mp3 and adds its clips to src/clips.js."""
import numpy as np, subprocess, sys, json, re, os
L, G = sys.argv[1], sys.argv[2]; SR = 44100; rng = np.random.default_rng(44)
def load(f): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], check=True, capture_output=True).stdout, '<f4').copy()
one, M = load(f'{L}/assets/audio/one.mp3'), json.load(open(f'{L}/assets/audio/map.json'))['one']
fx, C = load(f'{G}/assets/fx.mp3'), open(f'{G}/src/clips.js', encoding='utf8').read()
def cut(n): a, l = M[n]; return one[int(a * SR):int((a + l) * SR)].copy()
def ours(n): k, a, l = json.loads(re.search(f"'{n}': (\\[[^\\]]*\\])", C).group(1)); return fx[int(a * SR):int((a + l) * SR)].copy()
def pitch(x, r): t = np.arange(0, len(x) - 1, r); return np.interp(t, np.arange(len(x)), x)      # slower is lower
def band(x, lo=0, hi=2e4):                                                                          # soft edges, no ringing
    f = np.fft.rfftfreq(len(x), 1 / SR); k = 1 / (1 + (f / hi) ** 6); k *= 1 if not lo else 1 - 1 / (1 + (f / lo) ** 6); return np.fft.irfft(np.fft.rfft(x) * k, len(x))
def mix(sec, *parts):
    y = np.zeros(int(sec * SR))
    for x, at, g in parts: i = int(at * SR); n = min(len(x), len(y) - i); y[i:i + n] += x[:n] * g
    return y
def done(x, peak, a=.002, z=.05):
    x = x * peak / abs(x).max(); n, m = int(a * SR), int(z * SR); x[:n] *= np.linspace(0, 1, n); x[-m:] *= np.linspace(1, 0, m); return x
out = {}
for i in range(4):   # wet boots: the old thud, a slipper slowed down until it squelches, and what runs off afterwards
    s = pitch(cut(f'slip{i}'), .72 + .04 * i); q = pitch(cut(f'drip{(i * 2) % 6}'), .55)
    out[f'wet{i}'] = done(mix(.62, (ours('step' + str(i % 2)), 0, 2.2), (band(s, 180, 2600), .004, .9), (band(q, 200, 2200), .075 + .01 * i, .35), (cut(f'drip{(i + 1) % 6}'), .27 + .05 * rng.random(), .10), (cut(f'drip{(i + 4) % 6}'), .42 + .06 * rng.random(), .06)), .55)
for i in range(4): out[f'my{i}'] = done(mix(.40, (band(pitch(cut(f'slip{i}'), .94 + .03 * i), 160, 3000), 0, 1), (ours('step' + str(i % 2)), 0, .8)), .42)   # yours: dry slippers on cement
b = cut('breath0'); b = b[int(.02 * SR):int(1.24 * SR)]; out['inhale'] = done(band(pitch(b, .74), 260, 3000), .50, .05, .30)   # one breath in and out, slow, through the mouth
t0, t1, sc = cut('tink0'), cut('tink1'), cut('scrape')
out['lid_off'] = done(mix(.62, (band(pitch(sc[int(.10 * SR):int(.34 * SR)], 1.25), 900, 9000), 0, .8), (pitch(t0, 1.9), .17, .9), (band(pitch(t0, 3.1), 700), .17, .5)), .50)
out['lid_on'] = done(mix(.80, (pitch(t1, 1.7), .02, .8), (band(pitch(t1, 2.9), 700), .02, .5), (band(pitch(sc[int(.38 * SR):int(.64 * SR)], 1.1), 900, 9000), .13, .8), (pitch(t0, 2.1), .36, .7), (band(pitch(t0, 3.3), 700), .36, .4)), .50)
dead, D = load(f'{L}/assets/audio/dead.mp3'), json.load(open(f'{L}/assets/audio/dead.json'))['dead']
def ghost(n): a, l = D[n]; return dead[int(a * SR):int((a + l) * SR)].copy()
g, f, sh = cut('gate'), cut('firedoor'), cut('shutter')
out['handle'] = done(mix(1.10, (band(pitch(g[int(.55 * SR):int(1.45 * SR)], .86), 140, 5200), 0, 1), (band(pitch(cut('unlatch'), .7), 90, 3600), .62, .9)), .55)   # somebody trying the old door from outside
out['third'] = done(mix(3.40, (ours('doorold'), 0, .9), (band(pitch(f, .66), 60, 2600), .10, .8), (band(pitch(sh, .80), 90, 2200), .35, .30), (band(cut('shaft'), 60, 900), .9, .55)), .62, .004, .9)   # and opening it: swollen wood, then the air behind it
out['sag'] = done(mix(1.40, (band(pitch(ghost('sag'), .84), 90, 4200), 0, 1), (band(pitch(ghost('brush1'), .9), 300, 5000), .10, .25)), .50, .003, .25)   # a wire bed taking his weight
lp = load(f'{L}/assets/audio/loop.mp3'); a, l = json.load(open(f'{L}/assets/audio/map.json'))['loop']['drain']; w = lp[int(a * SR):int((a + l) * SR)]
w = np.tile(pitch(np.r_[w, w[:2]], .62)[:int(l / .62 * SR)], 1); under = band(rng.standard_normal(len(w)), 110, 700); w = w / abs(w).max() + under / abs(under).max() * .55; n = int(.35 * SR); u = np.linspace(0, 1, n); w[:n] = w[:n] * u + w[-n:] * (1 - u); w = w[:-n]; out['water'] = w * .42 / abs(w).max()   # the drain in the rain, a loop: the same pipe, much bigger
for i in range(4): out[f'drip{i}'] = done(pitch(cut(f'drip{i}'), .92), .30)
at, buf, clips = .1, [np.zeros(int(.1 * SR))], {}
for k, x in out.items(): clips[k] = [2, round(at, 3), round(len(x) / SR, 3)]; gap = np.zeros(int(.16 * SR)); buf += [x, gap]; at += (len(x) + len(gap)) / SR
raw = np.concatenate(buf).astype('<f4').tobytes(); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-b:a', '96k', f'{G}/assets/lift.mp3'], input=raw, check=True)
body = re.sub(r",? ?'[a-z_0-9]+': \[2, [^\]]*\]", '', C); body = body.rstrip().rstrip('}') + ', ' + ', '.join(f"'{k}': {v}" for k, v in clips.items()) + '}\n'; open(f'{G}/src/clips.js', 'w', encoding='utf8').write(body)
print(len(clips), 'sounds', round(at, 1), 's', os.path.getsize(f'{G}/assets/lift.mp3'), 'bytes')
# two rooms, in stereo: a landing for the bunk's bare walls, the inside of a lift for the small hut
ir = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{L}/assets/audio/ir.mp3', '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], check=True, capture_output=True).stdout, '<f4').reshape(-1, 2); I = json.load(open(f'{L}/assets/audio/map.json'))['ir']
at, buf, rooms = .1, [np.zeros((int(.1 * SR), 2))], {}
for k, n in (('bunk', 'landing'), ('hut', 'car')):
    a, l = I[n]; x = ir[int(a * SR):int((a + l) * SR)]; rooms[k] = [round(at, 3), l]; buf += [x * .9 / abs(x).max(), np.zeros((int(.1 * SR), 2))]; at += (len(x) + int(.1 * SR)) / SR
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-b:a', '128k', f'{G}/assets/rooms.mp3'], input=np.concatenate(buf).astype('<f4').tobytes(), check=True); print('rooms', rooms, os.path.getsize(f'{G}/assets/rooms.mp3'), 'bytes')
