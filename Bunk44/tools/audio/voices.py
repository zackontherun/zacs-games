"""Extra parts, spoken by Kokoro (Apache-2.0, runs offline). Usage: python voices.py model_dir out_dir"""
import sherpa_onnx as so, soundfile as sf, sys, os, numpy as np
from scipy.signal import resample_poly
d, out = sys.argv[1].rstrip('/') + '/', sys.argv[2]; os.makedirs(out, exist_ok=True)
tts = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(kokoro=so.OfflineTtsKokoroModelConfig(model=d + 'model.onnx', voices=d + 'voices.bin', tokens=d + 'tokens.txt', data_dir=d + 'espeak-ng-data', dict_dir=d + 'dict', lexicon=d + 'lexicon-gb-en.txt,' + d + 'lexicon-zh.txt'), num_threads=2)))
only = sys.argv[3].split(',') if len(sys.argv) > 3 else None
SGT, HAF, GOH, LIM, ONG, TAN, TEO, CPL = 49, 36, 16, 50, 12, 52, 27, 34
L = {  # name: (voice, speed, pitch, text)
 's_lee': (SGT, 1, .97, 'Lee!'), 's_lim': (SGT, 1, .97, 'Limb!'), 's_wee': (SGT, 1, .97, 'We!'), 's_ravi': (SGT, .95, .97, 'Ravi!'), 's_ravi2': (SGT, .8, .97, 'Ravi?'), 's_tan': (SGT, 1, .97, 'Tan!'), 's_chin': (SGT, 1, .97, 'Chin!'), 's_goh': (SGT, 1, .97, 'Go!'), 's_hafiz': (SGT, 1, .97, 'Hah fees!'),
 's_out': (SGT, .95, .97, 'Eight. All present. Lights out.'), 's_seven': (SGT, .85, .97, 'Seven.'),
 'r_goh': (GOH, 1.1, 1, 'Present, Sergeant!'), 'r_hafiz': (HAF, 1.1, 1.02, 'Present, Sergeant!'), 'r_lim': (LIM, 1.1, 1, 'Present, Sergeant!'), 'r_wee': (ONG, 1.15, 1, 'Present, Sergeant!'), 'r_tan': (TAN, 1.05, 1.04, 'Present, Sergeant.'), 'r_chin': (TEO, 1.15, 1.03, 'Present, Sergeant!'),
 'g_1': (CPL, 1, 1, 'Guard room.'), 'g_book': (CPL, 1, 1, 'Bunk forty four? Your book says eight. All present. Go back to sleep.'), 'g_again': (CPL, .95, 1, 'Say again?'), 'g_seven': (CPL, .85, 1, 'Seven? Who is missing?'), 'g_go': (CPL, .95, 1, 'Range hut. Okay. We are sending a party now. Stay inside. Don\'t open that door.'),
 # The Missing Man
 's_wet': (SGT, .95, .97, 'Lee. Why are you all wet?'), 's_mud': (SGT, .92, .97, 'The toilet got mud?'), 'x_lee': (SGT, .85, .97, 'Lee?'), 'x_hell': (SGT, .88, .97, 'Then who the hell is standing in front of me?'), 'x_open': (SGT, 1, .97, 'Lee! Open this door!'), 'x_gone': (SGT, .9, .97, 'Lee? He was just beside me.'), 'x_who': (SGT, .9, .97, 'Who is missing?'), 'x_go': (SGT, 1, .97, 'Range hut. Okay. Everybody up!'), 'x_here': (SGT, 1.05, .97, 'Ravi is out here! Lee, open the door!'),
 'm_back': (HAF, .82, 1.02, 'Why did you bring him back?'), 'm_bed': (LIM, .85, 1, 'Lee? You are already in bed.'), 'm_who': (HAF, .85, 1.02, 'Lee. Who called?'),
}
for k, (v, sp, pt, t) in L.items():
    if only and k not in only: continue
    a = tts.generate(t, sid=v, speed=sp); x = np.array(a.samples, 'f'); sr = a.sample_rate
    if pt != 1: x = resample_poly(x, 1000, int(1000 * pt))
    e = np.abs(x) > .012 * np.abs(x).max(); i = np.flatnonzero(e); x = x[max(0, i[0] - 400):i[-1] + 1600]; x = x / np.abs(x).max() * .8; sf.write(f'{out}/{k}.wav', x, sr); print(k, round(len(x) / sr, 2))
