"""Packs voices and effects into two sprites plus loops, and writes src/clips.js. Usage: python sprite.py work_dir game_dir"""
import soundfile as sf, numpy as np, subprocess, sys, os, glob, json
from scipy.signal import resample_poly
W, G = sys.argv[1], sys.argv[2]; SR = 44100; here = os.path.dirname(os.path.abspath(__file__))
def wav(f):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f, '-ar', str(SR), '-ac', '1', '/tmp/_s.wav'], check=True); return sf.read('/tmp/_s.wav', dtype='float32')[0]
w, r = wav(here + '/src/watch.mp3'), wav(here + '/src/roll-call.mp3')
# lines recorded for the first Bunk 44, cut out so the new story can use them
CUT = {'range': (w, 2.9, 5.0), 'followed': (w, 5.5, 7.64), 'whotalk': (w, 8.44, 10.22), 'leeq': (w, 10.88, 11.42), 'comeback': (w, 12.84, 14.98), 'whodoor': (w, 15.56, 18.3), 'raviA': (w, 18.9, 19.46), 'holding': (w, 20.28, 21.5), 'raviB': (w, 22.14, 22.64), 'hearme': (w, 23.76, 24.92), 'myvoice': (w, 25.62, 27.22), 'pick': (w, 27.75, 28.63), 'knockold': (w, 28.79, 29.09), 'slide': (w, 29.25, 30.45), 'ring': (w, 30.64, 32.27),
 'smoke': (r, .2, 4.84), 'couldnt': (r, 5.46, 6.2), 'promised': (r, 6.7, 8.64), 'scared': (r, 9.18, 15.28), 'present': (r, 15.92, 17.08), 'nobody': (r, 17.72, 19.36), 'twoam': (r, 20.1, 21.1), 'first': (r, 21.6, 23.16), 'second': (r, 23.7, 24.6), 'ours': (r, 25.16, 26.68), 'itsravi': (r, 27.36, 28.36), 'openlah': (r, 29.14, 29.74), 'crawled': (r, 31.26, 32.94), 'leeits': (r, 33.6, 34.46), 'range2': (r, 35.16, 36.36), 'send': (r, 38.16, 39.56), 'please': (r, 40.36, 43.38), 'letin': (r, 43.88, 45.02), 'orhold': (r, 45.58, 48.48),
 'wasravi': (r, 49.22, 50.12), 'pulled': (r, 50.96, 53.4), 'secondlater': (r, 54.24, 57.0), 'truth': (r, 57.68, 59.32), 'found': (r, 60.22, 61.74), 'beside': (r, 62.24, 66.0), 'morning': (r, 66.88, 71.84), 'dawn': (r, 72.8, 76.2), 'knuckles': (r, 76.92, 78.06), 'cold': (r, 78.54, 79.68), 'slidback': (r, 80.66, 82.82), 'myown': (r, 83.24, 85.9)}
vo = {k: x[int((a) * SR):int(b * SR)].copy() for k, (x, a, b) in CUT.items()}
fx = {k: vo.pop(k) for k in ('pick', 'knockold', 'slide', 'ring')}
# the old recordings gave Ravi four different voices, so his lines and Lee's answers now come from story_voices.py
for k in 'range followed whotalk leeq comeback whodoor raviA raviB holding hearme myvoice letin orhold itsravi openlah crawled leeits range2 send please'.split(): vo.pop(k)
for f in sorted(glob.glob(W + '/vo/*.wav')): vo[os.path.basename(f)[:-4]] = wav(f)
for f in sorted(glob.glob(W + '/fx/*.wav')):
    n = os.path.basename(f)[:-4]
    if not n.startswith('loop_'): fx[n] = wav(f)
fx['doorold'] = wav(here + '/src/door.mp3'); fx['sandal'] = wav(here + '/src/sandal.mp3'); fx['gasp'] = wav(here + '/src/breath.mp3')
MAP = {}
for i, (name, S, q) in enumerate((('voice', vo, '80k'), ('fx', fx, '96k'))):
    out = [np.zeros(int(.1 * SR), 'f')]; at = .1
    for k, x in S.items():
        n = int(.006 * SR); x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n)
        if i == 0: e = np.sqrt(np.mean(x[np.abs(x) > .02] ** 2)) if (np.abs(x) > .02).any() else 1; x = np.clip(x * min(.13 / e, .92 / np.abs(x).max()), -1, 1)   # speech at one loudness
        MAP[k] = [i, round(at, 3), round(len(x) / SR, 3)]; out += [x, np.zeros(int(.16 * SR), 'f')]; at += (len(x) + int(.16 * SR)) / SR
    y = np.concatenate(out); sf.write('/tmp/_o.wav', y, SR); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/_o.wav', '-b:a', q, f'{G}/assets/{name}.mp3'], check=True); print(name, len(S), round(at, 1), 's', os.path.getsize(f'{G}/assets/{name}.mp3') // 1024, 'KB')
for k in ('night', 'fan', 'dread', 'zinc'): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{W}/fx/loop_{k}.wav', '-b:a', '96k', f'{G}/assets/{k}.mp3'], check=True)
for k in ('rain', 'air'): subprocess.run(['cp', f'{here}/src/{k}.mp3', f'{G}/assets/{k}.mp3'], check=True)
open(G + '/src/clips.js', 'w').write('// Written by tools/audio/sprite.py: [sprite, start, length] in seconds\nexport default ' + json.dumps(MAP).replace('"', "'") + '\n')
