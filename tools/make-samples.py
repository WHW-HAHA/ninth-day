"""Recorded gunshots -> assets/samples/*.wav (16 bit, for listening and editing) and src/audio/samples.js (8 bit mu-law, base64, what the page carries).
python -I tools/make-samples.py <folder with the unpacked library> [rifle mg pistol gun gatling]     cut these again (without names: all of them), then pack
python -I tools/make-samples.py --pack     only repack the wav files, after somebody edited or replaced one
Source: The Free Firearm Sound Library, CC0, https://opengameart.org/content/the-free-firearm-sound-library (see assets/samples/README.md)."""
import sys, subprocess, base64, wave, glob, os, json
import numpy as np
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); OUT = os.path.join(ROOT, 'assets/samples'); RATE = 32000; HI = 48000
RATES = {'gun': 24000}; LOOPS = {'gatling'}     # gun: nothing left above 12 kHz worth carrying. LOOPS: end joins start; resampled in a circle, and `length` in the parameter file has to be the length of the wav
def load(f): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', '2', '-ar', str(HI), '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).astype(float)
def shot(d, t, c, sec=0.62):          # one shot, starting a millisecond before the bang, highest sample 1
    s = d[int((t - .04) * HI):int((t + .04 + sec) * HI), c]; k = int(np.argmax(np.abs(s) > np.abs(s).max() * .08)); s = s[max(0, k - 48):][:int(sec * HI)]; return s / np.abs(s).max()
def slow(x, r):                       # the same recording played at r times its speed
    X = np.fft.rfft(x); m = int(round(len(x) / r)); Y = np.zeros(m // 2 + 1, complex); k = min(len(X), len(Y)); Y[:k] = X[:k]; return np.fft.irfft(Y, m) * m / len(x)
def band(x, lo=0, hi=1e9, n=2): f = np.maximum(np.fft.rfftfreq(len(x), 1 / HI), 1e-3); return np.fft.irfft(np.fft.rfft(x) / np.sqrt((1 + (lo / f) ** (2 * n)) * (1 + (f / hi) ** (2 * n))), len(x))
def press(x, k): x = x / np.abs(x).max(); return np.tanh(k * x) / np.tanh(k)
def fall(x, hold, tau, end):          # as it is for `hold` seconds, then dying away, gone at `end`
    x = x[:int(end * HI)]; t = np.arange(len(x)) / HI; return x * np.where(t < hold, 1, np.exp(-(t - hold) / tau)) * np.clip((end - t) / .04, 0, 1)
def add(*layers): n = min(len(x) for _, x in layers); return sum(g * x[:n] for g, x in layers)
def save(name, x):
    with wave.open(f'{OUT}/{name}.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(HI); w.writeframes((x / np.abs(x).max() * 32000).astype('<i2').tobytes())

def blast(d, t, c, sec=.4):           # down the range the bullet's own crack comes 15 to 35 ms before the bang; at eight a second and more that doubles every shot, so it is cut off and the bang laid on the crack of the near microphone
    x = shot(d, t, c, sec); w = 96; k = int(np.argmax([np.square(x[i:i + w]).mean() for i in range(0, int(.06 * HI), w)])) * w; return x[max(0, k - w):]

def mg(lib):                          # SKS. Of the heavier rifles the one whose far microphone has bottom without a loud second echo; under it the same bang at half speed, only its bottom, which makes it longer and fuller than the rifle
    near, mid = load(lib + '/SKS/U_14P.wav'), load(lib + '/SKS/U_19P.wav')
    for i, (tn, cn, tm, cm) in enumerate([(3.577, 0, 2.614, 0), (6.755, 1, 8.016, 0), (10.21, 0, 12.786, 0), (13.291, 1, 8.016, 1)]):
        a, b = slow(shot(near, tn, cn), .9), blast(mid, tm, cm); save(f'mg-{i}', fall(press(band(add((.6, a), (1, slow(b, .87)), (.7, fall(band(slow(b, .45), hi=280), .03, .025, .3))), lo=55), 4), .1, .08, .3))
def pistol(lib):                      # Colt 1911, .45, made the way the rifle is, which the user passed: nothing filtered out, the crack of the near microphone and right behind it the body and the echo of the far one. Before that a Walther PPQ without bottom and ten milliseconds long: "sounds wrong" (user, 12-28)
    near, mid = load(lib + '/1911/A_42P.wav'), load(lib + '/1911/A_34P.wav')
    for i, (tn, cn, tm, cm) in enumerate([(.941, 0, 1.542, 0), (5.002, 0, 6.655, 0), (.941, 1, 6.655, 1), (5.002, 1, 1.542, 1)]):
        b = shot(mid, tm, cm); w = 480; e = [np.square(b[k:k + w]).mean() for k in range(0, int(.2 * HI), w)]; k = next(j for j in range(4, len(e)) if e[j] > max(e[4:]) * .3) * w      # the wall of sound comes 80 to 100 ms after the crack there: heard as a second shot
        b = b[k - 240:]; b = b / np.abs(b).max() * np.clip(np.arange(len(b)) / 240, 0, 1); save(f'pistol-{i}', fall(press(add((1, shot(near, tn, cn)), (.6, b)), 2.4), .1, .08, .38))
def gun(lib):                         # Mosin Nagant, the bang with the most weight between 80 and 200 Hz and the faintest echoes, at two thirds of its speed; under it the same bang at a third, only its bottom
    near, mid = load(lib + '/Mosin Nagant/M_21P.wav'), load(lib + '/Mosin Nagant/M_26P.wav')
    for i, (tn, cn, tm, cm) in enumerate([(1.033, 0, 1.137, 0), (5.019, 0, 6.104, 0), (9.155, 0, 10.742, 0), (14.137, 0, 6.104, 1)]):
        a, b = shot(near, tn, cn), blast(mid, tm, cm); save(f'gun-{i}', fall(press(band(add((.6, slow(a, .66)), (1, slow(b, .66)), (1.2, fall(band(slow(b, .33), hi=170), .04, .025, .3))), lo=42), 4), .08, .05, .3))
def gatling(lib, seconds=1.6, rate=50):   # one loop: every round one of 22 cracks (AK-47, SKS, AR-15), none like the last eight, on one of ten bodies, each with a speed, a strength and a moment of its own; equal shots evenly spaced would be a 50 Hz tone
    R = np.random.default_rng(66); n = int(seconds * HI); out = np.zeros(n); last = []; cracks, bodies = [], []
    for f, at in [('AK-47/C_28P', (.611, 3.257, 6.02, 9.156)), ('SKS/U_14P', (3.577, 6.755, 10.21, 13.291, 16.777)), ('AR-15/D_32P', (.70, 5.64))]: d = load(f'{lib}/{f}.wav'); cracks += [shot(d, t, c, .3) for t in at for c in (0, 1)]
    for f, at in [('AK-47/C_31P', (.338, 4.401)), ('SKS/U_19P', (2.614, 8.016, 12.786))]: d = load(f'{lib}/{f}.wav'); bodies += [blast(d, t, c, .3) for t in at for c in (0, 1)]
    for i in range(int(seconds * rate)):
        k = R.choice([j for j in range(len(cracks)) if j not in last]); last = (last + [k])[-8:]; r = 2 ** R.uniform(-.25, .15); b = bodies[R.integers(len(bodies))]
        x = press(add((.9, fall(slow(cracks[k], r), .008, .01, .16)), (.9, fall(slow(b, r), .03, .03, .16)), (.7, fall(band(slow(b, r * .55), hi=240), .04, .03, .16))), 2.4) * 10 ** (-R.uniform(0, 4) / 20)
        at = int((i + .5 + R.uniform(-.17, .17)) / rate * HI); np.add.at(out, (at + np.arange(len(x))) % n, x)
    save('gatling-0', press(band(out, lo=55), 1.5))
def rifle(lib):
    near, mid = load(lib + '/AR-15/D_32P.wav'), load(lib + '/AR-15/D_24P.wav')           # passed by the user on 12-28: leave it alone
    # the microphone at the gun has only the crack, ten milliseconds of it; the one down the range has the body and the echo. Neither alone sounds like a rifle
    for i, (tn, cn, tm, cm) in enumerate([(.70, 0, .55, 0), (5.64, 0, 3.91, 0), (.70, 1, 3.91, 1), (5.64, 1, .55, 1)]):
        a, b = shot(near, tn, cn), shot(mid, tm, cm); n = min(len(a), len(b)); x = .8 * a[:n] + 1.0 * b[:n]
        x = np.tanh(2.6 * x) / np.tanh(2.6)                             # what a microphone, a tape and a loudspeaker do to a real shot: the crack is pressed, the body comes up
        t = np.arange(n) / HI; x *= np.where(t < .16, 1, np.exp(-(t - .16) / .13)) * np.clip((.6 - t) / .05, 0, 1); x /= np.abs(x).max()
        with wave.open(f'{OUT}/rifle-{i}.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(HI); w.writeframes((x * 32000).astype('<i2').tobytes())
def pack():
    sets = {}
    for f in sorted(glob.glob(OUT + '/*-[0-9].wav'), key=lambda f: (not os.path.basename(f).startswith('rifle'), f)):
        k = os.path.basename(f)[:-6]; rate = RATES.get(k, RATE); x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', str(HI if k in LOOPS else rate), '-'], capture_output=True, check=True).stdout, np.float32); x = slow(x, HI / rate) if k in LOOPS else x; x = x / np.abs(x).max()
        u = np.sign(x) * np.log1p(255 * np.abs(x)) / np.log(256); sets.setdefault(k, []).append(base64.b64encode(np.round(u * 127 + 128).astype(np.uint8).tobytes()).decode())
    with open(ROOT + '/src/audio/samples.js', 'w', encoding='utf-8', newline='\n') as o:
        o.write('// Made by tools/make-samples.py from assets/samples; do not edit. Recordings: The Free Firearm Sound Library (CC0).\n' + f'const RATE = {RATE}, RATES = {json.dumps(RATES)}, DATA = {{\n' + ''.join(f"  {k}: ['" + "',\n    '".join(v) + "'],\n" for k, v in sets.items()) + '};\n'
          + "const open = new Map(), TABLE = Float32Array.from({ length: 256 }, (_, i) => { const u = (i - 128) / 127; return Math.sign(u) * (Math.pow(256, Math.abs(u)) - 1) / 255; });\n/** Take v of a recorded sound, as an AudioBuffer of its own rate. */\nexport function sample(ctx, id, v) {\n  const list = DATA[id], key = id + v % list.length; let d = open.get(key); if (!d) { const s = atob(list[v % list.length]); d = new Float32Array(s.length); for (let i = 0; i < d.length; i++) d[i] = TABLE[s.charCodeAt(i)]; open.set(key, d); }\n  const b = ctx.createBuffer(1, d.length, RATES[id] ?? RATE); b.getChannelData(0).set(d); return b;\n}\n")
    print({k: len(v) for k, v in sets.items()}, os.path.getsize(ROOT + '/src/audio/samples.js') // 1024, 'KB')
ALL = dict(rifle=rifle, mg=mg, pistol=pistol, gun=gun, gatling=gatling)
if '--pack' not in sys.argv:
    for name in sys.argv[2:] or ALL: ALL[name](sys.argv[1])
pack()
