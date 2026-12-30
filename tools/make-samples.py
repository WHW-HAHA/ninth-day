"""Recorded gunshots -> assets/samples/*.wav (16 bit, for listening and editing) and docs/play/assets/recordings.js (8 bit mu-law, squeezed, what the page fetches behind the start screen; read by src/audio/samples.js). After it: node build.mjs, or the game refuses the new file and keeps its synthetic stand-ins.
python -I tools/make-samples.py <folder with the unpacked library> [rifle mg pistol gun gatling]     cut these again (without names: all of them), then pack
python -I tools/make-samples.py --pack     only repack the wav files, after somebody edited or replaced one
python -I tools/make-samples.py assets/samples/source hmg chain drives cannon rocket     the guns of the two newer vehicles, all engines and rotors, the tank's gun, a rocket leaving: their originals are kept next to the samples
Sources: The Free Firearm Sound Library, CC0, https://opengameart.org/content/the-free-firearm-sound-library, and public domain footage of the U.S. armed forces (see assets/samples/README.md)."""
import sys, subprocess, base64, wave, glob, os, json, hashlib, re, tempfile
import numpy as np
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); OUT = os.path.join(ROOT, 'assets/samples'); RATE = 32000; HI = 48000
RATES = {'gun': 24000, 'hmg': 24000, 'chain': 20000, 'cannon': 16000}; LOOPS = {'gatling'}     # gun: nothing left above 12 kHz worth carrying. LOOPS: end joins start; resampled in a circle, and `length` in the parameter file has to be the length of the wav
SOFT = 16000; MARGIN = .1; CLIPS = {'anvil_idle': 16, 'anvil_go': 24, 'rain_idle': 16, 'rain_go': 24, 'mule_idle': 16, 'mule_go': 24, 'herd_idle': 16, 'herd_go': 24, 'owl_hover': 24, 'owl_go': 24, 'rocket': 24}     # C-313: what has no bang in it goes as mp3 (kilobits a second, 16 kHz), which is a third of the size; unpacked by the browser. A loop carries MARGIN seconds of itself on both sides, because browsers disagree about where an mp3 begins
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
def hmg(lib):                         # C-107, the gun on the jeep's roof: an M2 .50, first shots of four bursts, before the second one comes (0.12 s later). They are loud all the way, so the length comes from the gun itself; under it the same bang at half speed, only its bottom
    for i, (f, t, c) in enumerate([('m2-a', .058, 0), ('m2-b', .069, 0), ('m2-c', .073, 0), ('m2-d', .064, 1)]):
        a = shot(load(f'{lib}/{f}.flac'), t, c, .115); a = a * np.clip((.115 - np.arange(len(a)) / HI) / .03, 0, 1); a = np.pad(a, (0, int(.2 * HI))); b = slow(a, .74)
        save(f'hmg-{i}', fall(press(band(add((.45, b), (.9, band(b, hi=900, n=1)), (2.1, fall(band(slow(a, .4), hi=230), .05, .04, .26))), lo=45, hi=5000, n=1), 2.6), .1, .05, .26))
def chain(lib):                       # C-107, the autocannon of the carrier: a 25 mm M242 (LAV-25). The body is three shots of one burst, one microphone, so that they belong together; the first moment of it is sharpened with two nearer ones; all a little slower, their own bottom doubled
    d = {k: load(f'{lib}/lav25-{k}.flac') for k in 'acd'}; crack = [fall(shot(d[k], t, 0, .2), .02, .012, .1) for k, t in (('c', .064), ('d', .075))]
    for i, t in enumerate([.075, .353, .628]):
        a = shot(d['a'], t, 0, .26); a = np.pad(a * np.clip((.26 - np.arange(len(a)) / HI) / .04, 0, 1), (0, int(.2 * HI))); c = slow(crack[i % 2], .82)
        x = add((1, slow(a, .82)), (1.2, fall(band(slow(a, .41), hi=170), .07, .05, .34))); x[:len(c)] += .35 * c; save(f'chain-{i}', fall(press(band(x, lo=36), 2.2), .13, .07, .36))
def calm(x, keep=4, N=8192):                  # C-313. "No humming" (user, 12-30): a line that stands in the spectrum all the time, a whine or a boom, is brought down until it is `keep` dB above its neighbours; what comes and goes is not touched
    H = N // 4; w = np.sqrt(np.hanning(N + 1)[:N]); p = np.pad(x, (N, N)); F = np.array([np.fft.rfft(p[i:i + N] * w) for i in range(0, len(p) - N, H)]); L = 20 * np.log10(np.median(np.abs(F[4:-4]), 0) + 1e-9); g = np.zeros(len(L))
    for k in range(5 * N // 8192, min(len(L) - 40, 7000 * N // HI)): m = max(8, int(k * .19)); g[k] = max(0, L[k] - np.median(np.r_[L[max(1, k - m):max(1, k - 3)], L[k + 4:k + m + 1]]) - keep)
    g = np.maximum.reduce([np.roll(g, d) for d in (-2, -1, 0, 1, 2)]); F *= 10 ** (-np.convolve(g, [.25, .5, .25], 'same') / 20); y = np.zeros(len(p))
    for i, f in zip(range(0, len(p) - N, H), F): y[i:i + N] += np.fft.irfft(f, N) * w
    return y[N:N + len(x)] / 2
def level(x, sec=.35):                # the slow ups and downs of somebody walking about with a camera, taken out: in a loop they would come round again and again
    n = int(sec * HI); q = np.cumsum(np.pad(x * x, (n // 2 + 1, n - n // 2), 'reflect')); e = np.sqrt((q[n:] - q[:-n])[:len(x)] / n + 1e-12); return x * (np.median(e) / e) ** .8
def shelf(x, f, db): F = np.fft.rfftfreq(len(x), 1 / HI); a = 10 ** (db / 20); u = 1 / (1 + (F / f) ** 4); return np.fft.irfft(np.fft.rfft(x) * (1 + (a - 1) * u), len(x))      # everything below f that much louder or quieter
def joint(x, i, j, w): a, b = x.take(np.arange(i - w, i + w), mode='wrap'), x.take(np.arange(j - w, j + w), mode='wrap'); return float(np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b) + 1e-9))
def drive(src, at, seconds, name, lo=60, hi=7000, keep=4, low=0, speed=1, k=1.2, parts=5, dip=0):     # one engine loop: a steady stretch of a real vehicle, its standing tones calmed, its end laid over its beginning; and how to play it so that nobody hears it come round
    x = slow(shelf(level(calm(band(load(f'{src[0]}/{src[1]}.flac').mean(1), lo=lo, hi=hi), keep)), 170, low), speed); a, n, m = int(at * HI), int(seconds * HI), int(.2 * HI); b = band(x, lo=60, hi=1200); W = int(.05 * HI)
    n = max(range(int(.94 * n), min(int(1.06 * n), len(x) - a - W), 12), key=lambda n: joint(b, a, a + n, W)) // 12 * 12; r = max(0, joint(b, a, a + n, W)); e = .5 + .5 * r
    y = x[a:a + n].copy(); u = np.linspace(0, 1, m); y[-m:] = y[-m:] * (1 - u) ** e + x[a - m:a] * u ** e; y = calm(np.tile(y, 3), 0, 16384)[n:2 * n]; y = calm(np.tile(y, 3), 0, 16384)[n:2 * n]; y = band(y, hi=3600, n=6) if CLIPS[name] == 16 else y; y = press(y / np.sqrt(np.square(y).mean()) / 4.5, k); q = np.fft.rfftfreq(n, 1 / HI); save(name + '-0', np.fft.irfft(np.fft.rfft(y) * 10 ** (-.25 * np.exp(-.5 * ((q - dip) / 3) ** 2)), n) if dip else y)      # calmed twice more as the loop it now is: an engine that changed its speed in the long recording holds one note in these two seconds. At 16 kilobits mp3 leaves holes above 3.6 kHz and whistles beside them: nothing is sent up there. dip: 5 dB off one note that only comes back when the pieces are put in their new order
    # weave: pieces of it in another order. Every piece begins where the sound is most like what would have come next, so the engine keeps its beat; the plan goes into the parameter file, in samples at 16 kHz
    R = np.random.default_rng(313); c = slow(band(y, lo=60, hi=1200), 3); L = len(c) // 8 * 8; w = 480; A = np.stack([c.take(np.arange(i - w, i + w), mode='wrap') for i in range(0, L, 8)]).astype(np.float32); A /= np.linalg.norm(A, axis=1, keepdims=True) + 1e-9; Q = L // 8; G = A @ A.T; G[np.abs((np.arange(Q)[None] - np.arange(Q)[:, None] + Q // 2) % Q - Q // 2) < .2 * Q] = -1; best = (-9, None)      # A: the sound around every eighth sample; G: how much each looks like each, less what lies close by: going on there would be no other order
    for _ in range(40):
        s0 = s = int(R.integers(Q)); cuts, worst, used = [], 1, []
        for q in range(parts):
            d = np.arange(int(.36 * Q), int(.66 * Q), 3); S = A[(s + d) % Q] @ A[[s0]].T if q == parts - 1 else G[(s + d) % Q]
            if q < parts - 1:
                for o in used + [s0]: S[:, np.abs((np.arange(Q) - o + Q // 2) % Q - Q // 2) < .05 * Q] = -1
            top = S.max(1); pick = int(R.choice(np.argsort(top)[-(1 if q == parts - 1 else 4):])); t = int(S[pick].argmax()) if q < parts - 1 else s0; worst = min(worst, float(top[pick])); cuts.append([s * 8, int(d[pick]) * 8]); used.append(t); s = t
        if worst > best[0]: best = (worst, cuts)
    f = f'{ROOT}/assets/params/sound.drive_{name}.json'; t = open(f, encoding='utf-8').read(); total = sum(d for _, d in best[1])
    t = re.sub(r'"length": [\d.]+', f'"length": {total / SOFT}', t); t = re.sub(r'"cuts": \[.*?\]\]', '"cuts": ' + json.dumps(best[1]), t, flags=re.S); open(f, 'w', encoding='utf-8', newline='\n').write(t)
    print(name, 'loop', round(n / HI, 3), 's, its joint alike', round(r, 2), '| woven', round(total / SOFT, 2), 's, worst joint alike', round(best[0], 2))
def drives(lib):                      # C-313, "the vehicles sound wrong, find the real ones" (user, 12-30): every vehicle standing and going, all recordings of real ones (assets/samples/README.md). low: a camera's microphone booms, a small loudspeaker has nothing down there anyway
    drive((lib, 'abrams-idle'), 3.4, 2.3, 'anvil_idle', lo=70, low=-3); drive((lib, 'abrams-move'), 1.4, 2.4, 'anvil_go', lo=45, low=3)                  # M1A2: the turbine; pivoting on concrete, turbine and tracks
    drive((lib, 'ltl9000-idle'), 5.6, 2.3, 'rain_idle', lo=45, low=-3); drive((lib, 'himars-drive'), .4, 2.4, 'rain_go', lo=50, low=-3)         # a heavy American lorry, diesel, outside; an M142 rocket lorry from the driver's seat
    drive((lib, 'truck-idle'), 3, 2.2, 'mule_idle', lo=60, low=-4, speed=1.14); drive((lib, 'isv-move'), 1.3, 2.4, 'mule_go', lo=60, low=-6)              # a light diesel lorry; an M1301 in the mud
    drive((lib, 'bradley-idle'), 1.2, 2.3, 'herd_idle', lo=60, low=-8); drive((lib, 'bradley-move'), .8, 2.4, 'herd_go', lo=55, low=-7, dip=67)                 # M2 Bradley: the driver in his hatch; the road wheels, close
    drive((lib, 'apache-hover'), 1.6, 2.4, 'owl_hover', lo=45, low=2); drive((lib, 'apache-near'), 3, 2.4, 'owl_go', lo=45, low=1)     # AH-64E: in the hover; close by
def cannon(lib):                      # C-313: the 120 mm gun of an M1A1, two rounds of the same gun, the microphone some way off; under it its own bottom at half speed. The rest of the weight is in the parameter file
    d = load(lib + '/abrams-gun.flac')
    for i, t in enumerate((7.02, 15.11)): a = shot(d, t, 0, .8); b = fall(band(slow(a, .5), hi=150), .2, .14, .7); save(f'cannon-{i}', fall(press(band(add((1, np.pad(a, (0, 4800))), (1.3, np.pad(b, (0, 9600)))), lo=34, hi=7000), 2.6), .16, .13, .5))
def rocket(lib):                      # C-313: a rocket leaving an M142, filmed from the lorry itself: ignition and the first second and a half
    x = band(load(lib + '/himars-launch.flac').mean(1), lo=50, hi=7500); a = int(1.42 * HI); save('rocket-0', fall(press(x[a:a + int(1.7 * HI)], 2.2), .45, .36, 1.45) * np.clip(np.arange(int(1.45 * HI)) / 120, 0, 1))
def rifle(lib):
    near, mid = load(lib + '/AR-15/D_32P.wav'), load(lib + '/AR-15/D_24P.wav')           # passed by the user on 12-28: leave it alone
    # the microphone at the gun has only the crack, ten milliseconds of it; the one down the range has the body and the echo. Neither alone sounds like a rifle
    for i, (tn, cn, tm, cm) in enumerate([(.70, 0, .55, 0), (5.64, 0, 3.91, 0), (.70, 1, 3.91, 1), (5.64, 1, .55, 1)]):
        a, b = shot(near, tn, cn), shot(mid, tm, cm); n = min(len(a), len(b)); x = .8 * a[:n] + 1.0 * b[:n]
        x = np.tanh(2.6 * x) / np.tanh(2.6)                             # what a microphone, a tape and a loudspeaker do to a real shot: the crack is pressed, the body comes up
        t = np.arange(n) / HI; x *= np.where(t < .16, 1, np.exp(-(t - .16) / .13)) * np.clip((.6 - t) / .05, 0, 1); x /= np.abs(x).max()
        with wave.open(f'{OUT}/rifle-{i}.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(HI); w.writeframes((x * 32000).astype('<i2').tobytes())
LETTERS = ''.join(chr(c) for c in range(33, 127) if chr(c) not in "'\\\\<")        # 91 of them: 13 or 14 bits in two letters (base64: 12), none that a script or a page would trip over
def step(prev, last):                 # what the next byte will be like, from the two before it: whole numbers only, or two browsers could disagree. 44 cases
    p = LIN[prev] + (LIN[prev] - LIN[last] >> 1); m = abs(p) + 64; e = m.bit_length() - 1; return min(21, (e - 6) * 2 + (m >> e - 1 & 1)) + (22 if p > 0 else 0)
LIN = [int(np.sign(i - 128) * np.floor((256 ** (abs(i - 128) / 127) - 1) / 255 * 32768 + .5)) for i in range(256)]
def squeeze(takes):                   # C-107. Loses nothing: an adaptive binary range coder (the one of LZMA) over the mu-law bytes, all takes of a sound in one go. About 0.63 of a byte each
    P, Q = {}, {}; low, rng, out, cache, size = 0, 0xffffffff, bytearray(), 0, 1
    def shift():
        nonlocal low, cache, size
        if low < 0xff000000 or low > 0xffffffff:
            while size: out.append((cache + (low >> 32)) & 255); cache = 255; size -= 1
            cache = (low >> 24) & 255
        size += 1; low = (low & 0xffffff) << 8
    for take in takes:
        a = b = 128
        for v in take:
            c = step(a, b) << 8; n = 1
            for i in range(7, -1, -1):
                k = c + n; p, q = P.get(k, 32768), Q.get(k, 32768); bit = v >> i & 1; bound = (rng >> 12) * min(4063, max(32, p + q >> 5))
                if bit: rng = bound; P[k] = p + (65536 - p >> 4); Q[k] = q + (65536 - q >> 7)
                else: low += bound; rng -= bound; P[k] = p - (p >> 4); Q[k] = q - (q >> 7)
                while rng < 1 << 24: rng = rng << 8 & 0xffffffff; shift()
                n = n * 2 + bit
            b, a = a, v
    for _ in range(5): shift()
    return letters(out[1:])
def letters(out):                    # bytes -> base 91
    s, acc, bits = [], 0, 0
    for v in out:
        acc |= v << bits; bits += 8
        if bits > 13:
            x = acc & 8191
            if x > 88: acc >>= 13; bits -= 13
            else: x = acc & 16383; acc >>= 14; bits -= 14
            s += LETTERS[x % 91], LETTERS[x // 91]
    if bits: s += LETTERS[acc % 91], LETTERS[acc // 91]
    return ''.join(s)
def clip(k, x):                       # -> [bytes, samples at 16 kHz, samples of margin], letters
    x = x / np.abs(x).max() * .9; loop = k != 'rocket'; x = slow(x, HI / SOFT) if loop else band(x, hi=7500)[::3]; m = int(MARGIN * SOFT) if loop else 0; y = np.r_[x[-m:], x, x[:m + 640]] if loop else np.r_[x, np.zeros(1200)]
    b = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ac', '1', '-ar', str(SOFT), '-i', '-', '-c:a', 'libmp3lame', '-b:a', f'{CLIPS[k]}k', '-compression_level', '0', '-write_xing', '0', '-id3v2_version', '0', '-f', 'mp3', '-'], input=y.astype('<f4').tobytes(), capture_output=True, check=True).stdout; return [len(b), len(x), m], b
def pack():
    sets, clips = {}, {}
    for f in sorted(glob.glob(OUT + '/*-[0-9].wav'), key=lambda f: (not os.path.basename(f).startswith('rifle'), f)):
        k = os.path.basename(f)[:-6]
        if k in CLIPS: clips[k] = clip(k, np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', str(HI), '-'], capture_output=True, check=True).stdout, np.float32).astype(float)); continue
        rate = RATES.get(k, RATE); x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', str(HI if k in LOOPS else rate), '-'], capture_output=True, check=True).stdout, np.float32); x = slow(x, HI / rate) if k in LOOPS else x; x = x / np.abs(x).max()
        u = np.sign(x) * np.log1p(255 * np.abs(x)) / np.log(256); sets.setdefault(k, []).append(np.round(u * 127 + 128).astype(np.uint8).tolist())
    data = ''.join(f"  {k}: [{json.dumps([len(t) for t in v])}, '{squeeze(v)}'],\n" for k, v in sets.items())
    soft = ''.join(f"  {k}: [{json.dumps(v)}, '{letters(b)}'],\n" for k, (v, b) in clips.items())
    what = f'rate:{RATE},rates:{json.dumps(RATES)},soft:{SOFT},clips:{{\n{soft}}},data:{{\n{data}}}'; stamp = hashlib.sha256(what.encode()).hexdigest()[:10]      # the stamp is in the game's script and in the file: an old one out of a browser's cache is not mixed with a new one
    with open(ROOT + '/docs/play/assets/recordings.js', 'w', encoding='utf-8', newline='\n') as o:
        o.write('// Made by tools/make-samples.py from assets/samples; do not edit. Recordings: The Free Firearm Sound Library (CC0) and public domain footage of the U.S. armed forces; every source in assets/samples/README.md.\n' + f"(globalThis.LSPACK??={{}}).recordings={{version:'{stamp}',{what}}};\n")
    with open(ROOT + '/src/audio/stamp.js', 'w', encoding='utf-8', newline='\n') as o: o.write(f"// Made by tools/make-samples.py; do not edit. Which docs/play/assets/recordings.js belongs to this script.\nexport const PACK = '{stamp}';\n")
    def total(t):
        h = 0
        for v in t: h = (h * 31 + v) & 0xffffffff
        return [len(t), h]
    with open(OUT + '/sums.json', 'w', newline='\n') as o: o.write(json.dumps({k: [total(t) for t in v] for k, v in sets.items()} | {k: [total(b)] for k, (_, b) in clips.items()}) + '\n')      # what the decoder has to give back: tools/audio-check.mjs compares
    print({k: [len(v), sum(map(len, v))] for k, v in sets.items()} | {k: len(b) for k, (_, b) in clips.items()}, os.path.getsize(ROOT + '/docs/play/assets/recordings.js') // 1024, 'KB')
ALL, NEW = dict(rifle=rifle, mg=mg, pistol=pistol, gun=gun, gatling=gatling), dict(hmg=hmg, chain=chain, drives=drives, cannon=cannon, rocket=rocket)
if '--pack' not in sys.argv:
    for name in sys.argv[2:] or ALL: (ALL | NEW)[name](sys.argv[1])
pack()
