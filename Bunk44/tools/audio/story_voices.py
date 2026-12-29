"""Ravi and Lee, spoken by Supertonic 2 (MIT, offline) as ordinary people: no whisper effect, no vocoder.
Lee uses the speaker closest to the recorded narrator, because they are the same man. Every line is spoken a few times and the clearest take is kept.
Usage: python story_voices.py model_dir out_dir [names]      (Whisper base.en in $WHISPER picks the clearest take)"""
import sherpa_onnx as so, soundfile as sf, sys, os, re, difflib, numpy as np
from scipy.signal import resample_poly, butter, sosfilt
RAVI, LEE = 7, 6
# name: (voice, speed, text)
L = {
 # the range hut, before last parade
 'h_lee': (RAVI, 1, 'Lee. Hey, Lee.'), 'h_light': (RAVI, 1, 'You got light or not?'), 'h_last': (RAVI, 1, 'Last two sticks. One for you.'),
 'h_sunday': (RAVI, 1, 'This Sunday I\'m going home. My mother\'s birthday. I promised already.'), 'h_seven': (RAVI, 1, 'See the targets? Seven of them. I painted all today.'), 'h_phone': (RAVI, 1, 'You see that phone? It rings in our bunk. Last week I scared Hafiz with it.'),
 'h_knock': (RAVI, 1, 'Next time you\'re not sure who is outside, knock three times. I\'ll knock back two. If there\'s no two, it\'s not me.'), 'h_try': (RAVI, 1, 'Go on, try.'), 'h_see': (RAVI, 1, 'See? That\'s me.'),
 'h_why': (RAVI, 1, 'You know why they count us every night?'), 'h_miss': (LEE, 1, 'In case somebody is missing.'), 'h_extra': (RAVI, .94, 'No. In case there is one extra.'),
 'h_book': (RAVI, .96, 'They say if you write eight, there must be eight. If one is missing, something else will come and sleep in his bed.'), 'h_ans': (RAVI, 1, 'If I\'m late for the count, you say present for me. Can?'), 'h_can': (LEE, 1, 'Can.'),
 'h_run': (RAVI, 1.1, 'Run! Run!'), 'h_leg': (RAVI, .95, 'My leg. Lee, my leg!'), 'h_go': (RAVI, .98, 'Just go. Take the torch. They\'re counting soon.'), 'h_come': (RAVI, .94, 'But you must come back for me. Promise.'),
 'h_prom': (LEE, .96, 'I\'ll come back.'), 'h_dont': (RAVI, .95, 'Don\'t leave me here!'),
 # the duty phone
 'y_hello': (LEE, 1, 'Hello? Bunk forty four.'), 'p_lee': (RAVI, .95, 'Lee? Lee, is that you?'), 'y_where': (LEE, 1, 'Ravi? Where are you?'), 'p_hut': (RAVI, .93, 'At the range hut. I crawled to the phone. Lee, I can\'t walk.'), 'p_said': (RAVI, .92, 'You said you would come back.'),
 'y_count': (LEE, .97, 'I said present for you. The book says eight.'), 'p_who': (RAVI, .92, 'Eight? But I\'m here. So who is number eight?'),
 'p_follow': (RAVI, .93, 'Lee. Something was here just now. It went your way.'), 'y_door': (LEE, 1, 'Then who is at the door?'), 'p_you': (RAVI, .95, 'That was your voice. Lee, don\'t open.'), 'y_voice': (LEE, .93, 'That\'s my voice.'),
 'p_still': (RAVI, .93, 'Lee? You still there?'), 'p_nine': (RAVI, .93, 'Dial nine. Tell them the truth. Please.'), 'p_send': (RAVI, 1, 'Did you send somebody?'), 'y_soon': (LEE, .97, 'Soon. I promise.'),
 # at the door, on the nights it is really him
 'd_its': (RAVI, .93, 'Lee. It\'s me. It\'s Ravi.'), 'd_open': (RAVI, .94, 'Open, la. Please.'), 'd_crawl': (RAVI, .97, 'I crawled all the way back.'), 'd_sunday': (RAVI, .90, 'Sunday, Lee. I promised her.'), 'd_hear': (RAVI, 1, 'Did you hear me knocking?'), 'd_leave': (RAVI, 1, 'Please don\'t leave me outside again.'),
 'd_cold': (RAVI, .92, 'Lee, I\'m so cold. I can\'t stand already.'), 'y_name': (LEE, .97, 'Ravi. He fell at the range. He is in the hut. He can\'t walk.'),
 'y_hold': (LEE, .97, 'I\'m holding the door shut.'), 'y_ravi': (LEE, .92, 'Ravi?'),
 # The Missing Man
 'h_paint': (RAVI, 1, 'Sergeant made me paint all seven targets today. Then he made me paint them again.'), 'y_what': (LEE, 1, 'What did you do?'), 'h_smile': (RAVI, 1.03, 'Nothing! I smiled only.'),
 'h_prank': (RAVI, 1, 'You see that phone? It rings in our bunk. Last week I called at three in the morning. Hafiz stood at attention to answer.'),
 'h_cook': (RAVI, 1, 'You\'re coming, right? She\'s cooking for you also.'), 'y_come': (LEE, 1, 'Of course I\'m coming.'), 'h_who': (RAVI, .93, 'Eh, Lee. Who came with you just now?'), 'y_nobody': (LEE, .97, 'Nobody.'), 'h_rain': (RAVI, .95, 'Okay. Maybe it\'s the rain.'), 'h_thank': (RAVI, .8, 'Okay. Thank you, Lee.'),
 'y_toilet': (LEE, 1, 'The toilet, Sergeant.'), 'y_wrong': (LEE, .95, 'Wrong number.'), 'p_crawl': (RAVI, .93, 'If nobody comes, I\'ll crawl back myself.'), 'p_notme': (RAVI, 1.04, 'Who is that? Lee, that\'s not me! Don\'t open!'),
 'd_lah': (RAVI, .94, 'Lee. Open the door, la. I crawled all the way back.'), 'd_kept': (RAVI, .92, 'You kept it.'), 'y_missing': (LEE, 1, 'Sergeant, Ravi wasn\'t at roll call. He fell at the range.'), 'y_yes': (LEE, .97, 'Yes, Sergeant.'),
 't_loud': (LEE, .95, 'Three, then two. He taught me out loud.'), 't_never': (LEE, .95, 'There was one thing we never said.'), 't_answered': (LEE, .93, 'I answered for him. So it answered for me.'),
 'y_itsme': (LEE, .97, 'It\'s Lee. I\'m at the range.'), 'r_ravi': (RAVI, 1, 'Present, Sergeant.'), 'e_long': (RAVI, 1, 'Both also long. You never check.'), 'e_why': (RAVI, .95, 'Then you would have waited.'),
}
if __name__ == '__main__':
    d, out = sys.argv[1].rstrip('/') + '/', sys.argv[2]; os.makedirs(out, exist_ok=True); only = sys.argv[3].split(',') if len(sys.argv) > 3 else L
    m = so.OfflineTtsSupertonicModelConfig(duration_predictor=d + 'duration_predictor.int8.onnx', text_encoder=d + 'text_encoder.int8.onnx', vector_estimator=d + 'vector_estimator.int8.onnx', vocoder=d + 'vocoder.int8.onnx', tts_json=d + 'tts.json', unicode_indexer=d + 'unicode_indexer.bin', voice_style=d + 'voice.bin')
    tts = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=m, num_threads=2))); w = os.environ['WHISPER']; ear = so.OfflineRecognizer.from_whisper(encoder=w + 'encoder.int8.onnx', decoder=w + 'decoder.int8.onnx', tokens=w + 'tokens.txt', language='en', num_threads=2); words = lambda s: re.sub(r'[^a-z0-9 ]', '', s.lower()).split()
    for k in only:
        who, sp, text = L[k]; best = None
        for take in range(4):
            g = so.GenerationConfig(); g.sid = who; g.num_steps = 10; g.speed = sp; g.extra = {'lang': 'en'}; a = tts.generate(text, g); x, sr = np.array(a.samples, 'f'), a.sample_rate; x = sosfilt(butter(2, 70, 'high', fs=sr, output='sos'), x).astype('f')
            e = np.convolve(np.abs(x), np.ones(200) / 200, 'same'); on = np.flatnonzero(e > .02 * e.max()); x = x[max(0, on[0] - 700):on[-1] + 2600]; y = resample_poly(x, 16000, sr).astype('f'); s = ear.create_stream(); s.accept_waveform(16000, np.r_[np.zeros(8000, 'f'), y, np.zeros(8000, 'f')]); ear.decode_stream(s); q = difflib.SequenceMatcher(None, words(text), words(s.result.text)).ratio()
            if best is None or q > best[0]: best = (q, x, s.result.text.strip())
            if q > .97: break
        q, x, heard = best; x = x / np.abs(x).max() * .8; sf.write(f'{out}/{k}.wav', x, sr); print(k, round(len(x) / sr, 2), 's', '' if q > .97 else f'heard as: {heard}')
