"""Ravi and Lee, spoken by Kokoro (Apache-2.0, offline) and then turned into whispers or a hurt half-voice with the WORLD vocoder.
A whisper has no pitch, so Lee's whispers sit beside the recorded narrator without sounding like somebody else.
Usage: python story_voices.py model_dir out_dir [names]"""
import sherpa_onnx as so, soundfile as sf, sys, os, numpy as np, pyworld as pw
from scipy.signal import butter, sosfilt, resample_poly
RAVI, LEE, SGT = 33, 50, 49
# name: (voice, treatment, speed, text). w = whisper, h = half voice, hurt and short of breath, v = as spoken
L = {
 # the range hut, before last parade
 'h_lee': (RAVI, 'w', .92, 'Lee. Hey, Lee.'), 'h_light': (RAVI, 'w', .95, 'You got light or not?'), 'h_last': (RAVI, 'w', .95, 'Last two sticks. One for you.'),
 'h_sunday': (RAVI, 'w', .9, 'Sunday I am going home. My mothers birthday. I promised already.'), 'h_knock': (RAVI, 'w', .9, 'You knock three times. I finish with two. No two? Not me.'), 'h_try': (RAVI, 'w', .95, 'Try.'), 'h_see': (RAVI, 'w', .9, 'See? Me.'),
 'h_seven': (RAVI, 'w', .92, 'See the targets? Seven. I painted all of them today.'), 'h_phone': (RAVI, 'w', .92, 'That phone goes straight to our bunk. Try it one day.'),
 'h_why': (RAVI, 'w', .9, 'You know why they count us every night?'), 'h_miss': (LEE, 'w', .95, 'In case somebody is missing.'), 'h_extra': (RAVI, 'w', .85, 'No. In case there is one extra.'),
 'h_book': (RAVI, 'w', .88, 'If the book says eight, then eight will sleep there. It does not care who.'), 'h_ans': (RAVI, 'w', .92, 'If I am late for the count, you say present for me. Can?'), 'h_can': (LEE, 'w', .9, 'Can.'),
 's_who': (SGT, 'v', 1, 'Who is there?'), 'h_run': (RAVI, 'w', 1.1, 'Run. Run!'), 'h_leg': (RAVI, 'w', .85, 'My leg. Lee, my leg.'), 'h_go': (RAVI, 'w', .9, 'Go. Take my torch. You will be late.'), 'h_come': (RAVI, 'w', .85, 'But you come back for me. Promise.'),
 'h_prom': (LEE, 'w', .88, 'I will come back.'), 'h_dont': (RAVI, 'w', .85, 'Don\'t leave me here.'),
 # the duty phone
 'y_hello': (LEE, 'w', .95, 'Hello? Bunk forty four.'), 'p_lee': (RAVI, 'h', .9, 'Lee? Lee, is that you?'), 'y_where': (LEE, 'w', .92, 'Ravi? Where are you?'), 'p_hut': (RAVI, 'h', .88, 'Range hut. I crawled to the phone. I cannot walk, Lee.'), 'p_said': (RAVI, 'h', .85, 'You said you would come back.'),
 'y_count': (LEE, 'w', .9, 'I said present for you. The book says eight.'), 'p_who': (RAVI, 'h', .82, 'Eight? But I am here. So who is number eight?'),
 'p_follow': (RAVI, 'h', .86, 'Lee. Something was here just now. It went your way.'), 'y_door': (LEE, 'w', .9, 'Then who is at my door?'), 'p_you': (RAVI, 'h', .85, 'That was your voice. Lee, don\'t open.'), 'y_voice': (LEE, 'w', .88, 'That is my voice.'),
 'p_still': (RAVI, 'h', .85, 'Lee? You still there?'), 'p_nine': (RAVI, 'h', .86, 'Dial nine. Tell them the truth. Please.'), 'p_send': (RAVI, 'h', .85, 'Did you send anybody?'), 'y_soon': (LEE, 'w', .9, 'Soon. I promise.'),
 # at the door, on the nights it is really him
 'd_its': (RAVI, 'h', .86, 'Lee. It\'s me. It\'s Ravi.'), 'd_open': (RAVI, 'h', .88, 'Open, la. Please.'), 'd_crawl': (RAVI, 'h', .85, 'I crawled all the way back.'), 'd_sunday': (RAVI, 'h', .82, 'Sunday, Lee. I promised her.'), 'd_hear': (RAVI, 'h', .85, 'Did you hear me knock?'), 'd_leave': (RAVI, 'h', .82, 'Don\'t leave me out here again.'),
 'd_cold': (RAVI, 'h', .85, 'Lee, I am cold. I cannot stand already.'), 'y_name': (LEE, 'w', .9, 'Ravi. He fell near the range. He cannot walk.'),
 'y_hold': (LEE, 'w', .9, 'I am holding the door shut.'), 'y_ravi': (LEE, 'w', .85, 'Ravi?'),
}
def treat(x, sr, how, seed=0):
    x = x.astype(np.float64); f0, t = pw.harvest(x, sr, f0_floor=65, f0_ceil=360); f0 = pw.stonemask(x, f0, t, sr); sp = pw.cheaptrick(x, f0, t, sr); ap = pw.d4c(x, f0, t, sr); f = np.linspace(0, sr / 2, sp.shape[1]); rng = np.random.default_rng(seed)
    if how == 'w':
        tilt = 10 ** ((np.interp(f, [0, 250, 600, 1500, 3500, 7000, 12000], [-26, -16, -7, 0, 3, 2, -4])) / 20); voiced = np.convolve(f0 > 0, np.ones(5) / 5, 'same')[:, None]; sp2 = sp * (1 + voiced * (tilt ** 2 - 1)); y = pw.synthesize(np.zeros_like(f0), sp2, np.ones_like(ap), sr); hi = 170
    else:   # short of breath: more air in the voice, a tremble, the pitch never quite steady
        w = np.cumsum(rng.standard_normal(len(f0))); w = np.convolve(w - np.linspace(w[0], w[-1], len(w)), np.ones(40) / 40, 'same'); w /= np.abs(w).max() + 1e-9
        f1 = f0 * (1.04 + .018 * np.sin(2 * np.pi * 6.1 * t + 1) + .03 * w); air = np.interp(f, [0, 400, 1200, 3000, sr / 2], [.05, .22, .50, .75, .95]); y = pw.synthesize(f1, sp, np.clip(np.maximum(ap, air), 0, 1), sr); hi = 90
    return sosfilt(butter(2, hi, 'high', fs=sr, output='sos'), y).astype('f')
if __name__ == '__main__':
    d, out = sys.argv[1].rstrip('/') + '/', sys.argv[2]; os.makedirs(out, exist_ok=True); only = sys.argv[3].split(',') if len(sys.argv) > 3 else L
    tts = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(kokoro=so.OfflineTtsKokoroModelConfig(model=d + 'model.onnx', voices=d + 'voices.bin', tokens=d + 'tokens.txt', data_dir=d + 'espeak-ng-data', dict_dir=d + 'dict', lexicon=d + 'lexicon-gb-en.txt,' + d + 'lexicon-zh.txt'), num_threads=4)))
    for i, k in enumerate(only):
        v, how, sp, text = L[k]; a = tts.generate(text, sid=int(os.environ.get('SID', v)) if v == RAVI else v, speed=sp); x = np.array(a.samples, 'f'); sr = a.sample_rate; x = np.r_[np.zeros(sr // 10, 'f'), x, np.zeros(sr // 8, 'f')]
        if how != 'v': x = treat(x, sr, how, i)
        e = np.convolve(np.abs(x), np.ones(200) / 200, 'same'); on = np.flatnonzero(e > .02 * e.max()); x = x[max(0, on[0] - 500):on[-1] + 2200]; x = x / np.abs(x).max() * .8; sf.write(f'{out}/{k}.wav', x, sr); print(k, round(len(x) / sr, 2), end='  ')
