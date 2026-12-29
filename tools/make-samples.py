"""Recorded gunshots -> assets/samples/*.wav (16 bit, for listening and editing) and src/audio/samples.js (8 bit mu-law, base64, what the page carries).
python -I tools/make-samples.py <folder with the unpacked library> [rifle mg pistol gun gatling]     cut these again (without names: all of them), then pack
python -I tools/make-samples.py --pack     only repack the wav files, after somebody edited or replaced one
python -I tools/make-samples.py assets/samples/source hmg chain mule carrier     the two newer vehicles: their originals are kept next to the samples
Sources: The Free Firearm Sound Library, CC0, https://opengameart.org/content/the-free-firearm-sound-library, and public domain footage of the U.S. armed forces (see assets/samples/README.md)."""
import sys, subprocess, base64, wave, glob, os, json
import numpy as np
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); OUT = os.path.join(ROOT, 'assets/samples'); RATE = 32000; HI = 48000
RATES = {'gun': 24000, 'hmg': 24000, 'chain': 20000, 'mule': 12000, 'carrier': 12000}; LOOPS = {'gatling', 'mule', 'carrier'}     # gun: nothing left above 12 kHz worth carrying. LOOPS: end joins start; resampled in a circle, and `length` in the parameter file has to be the length of the wav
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
def engine(x, at, seconds, name):     # a loop out of a steady stretch: the end is laid over what came before the beginning, at the length (within a tenth) where the two look most alike
    n, m, a = int(seconds * HI), int(.25 * HI), int(at * HI); b = band(x, lo=60, hi=900); w = b[a - m:a]
    k = max(range(int(-.06 * n), int(.06 * n), 6), key=lambda k: float(np.dot(w, b[a + n + k - m:a + n + k])) / np.linalg.norm(b[a + n + k - m:a + n + k])); n += k; n -= n % 4      # whole samples at 12 kHz
    y = x[a:a + n].copy(); u = np.linspace(0, 1, m); y[-m:] = y[-m:] * np.sqrt(1 - u) + x[a - m:a] * np.sqrt(u); print(name, 'length', n / HI, 'alike', round(float(np.dot(w, b[a + n - m:a + n]) / np.linalg.norm(w) / np.linalg.norm(b[a + n - m:a + n])), 2)); save(name, y)
def mule(lib): engine(band(load(lib + '/isv-engine.flac').mean(1), lo=45, hi=4500), 1.6, 2.2, 'mule-0')            # C-107, the jeep: an M1301 squad vehicle on a dirt track, the microphone in the open cab
def carrier(lib): engine(band(load(lib + '/bradley-engine.flac').mean(1), lo=38, hi=4500), .9, 2.2, 'carrier-0')   # C-107, the carrier: an M2 Bradley driving past, diesel, tracks and the whine of the gears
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
    s, acc, bits = [], 0, 0            # base 91
    for v in out[1:]:
        acc |= v << bits; bits += 8
        if bits > 13:
            x = acc & 8191
            if x > 88: acc >>= 13; bits -= 13
            else: x = acc & 16383; acc >>= 14; bits -= 14
            s += LETTERS[x % 91], LETTERS[x // 91]
    if bits: s += LETTERS[acc % 91], LETTERS[acc // 91]
    return ''.join(s)
def pack():
    sets = {}
    for f in sorted(glob.glob(OUT + '/*-[0-9].wav'), key=lambda f: (not os.path.basename(f).startswith('rifle'), f)):
        k = os.path.basename(f)[:-6]; rate = RATES.get(k, RATE); x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', str(HI if k in LOOPS else rate), '-'], capture_output=True, check=True).stdout, np.float32); x = slow(x, HI / rate) if k in LOOPS else x; x = x / np.abs(x).max()
        u = np.sign(x) * np.log1p(255 * np.abs(x)) / np.log(256); sets.setdefault(k, []).append(np.round(u * 127 + 128).astype(np.uint8).tolist())
    data = ''.join(f"  {k}: [{json.dumps([len(t) for t in v])}, '{squeeze(v)}'],\n" for k, v in sets.items())
    with open(ROOT + '/src/audio/samples.js', 'w', encoding='utf-8', newline='\n') as o:
        o.write('// Made by tools/make-samples.py from assets/samples; do not edit. Recordings: The Free Firearm Sound Library (CC0) and public domain footage of the U.S. armed forces; every source in assets/samples/README.md.\n' + f'const RATE = {RATE}, RATES = {json.dumps(RATES)}, DATA = {{\n' + data + '};\n' + READ)
    def total(t):
        h = 0
        for v in t: h = (h * 31 + v) & 0xffffffff
        return [len(t), h]
    with open(OUT + '/sums.json', 'w', newline='\n') as o: o.write(json.dumps({k: [total(t) for t in v] for k, v in sets.items()}) + '\n')      # what the decoder has to give back: tools/audio-check.mjs compares
    print({k: [len(v), sum(map(len, v))] for k, v in sets.items()}, os.path.getsize(ROOT + '/src/audio/samples.js') // 1024, 'KB')
READ = r"""const open = new Map(), level = i => (Math.pow(256, Math.abs(i - 128) / 127) - 1) / 255 * Math.sign(i - 128), TABLE = Float32Array.from({ length: 256 }, (_, i) => level(i)), LIN = Int32Array.from({ length: 256 }, (_, i) => Math.sign(i - 128) * Math.floor(Math.abs(level(i)) * 32768 + 0.5));
/** Unpacks all takes of a sound: base 91, then the range coder, bit by bit (squeeze() in tools/make-samples.py is the other half). A few milliseconds, once, while the page loads. */
export function unpack(id) {
  if (open.has(id)) return open.get(id); const [sizes, text] = DATA[id], back = new Int8Array(128); for (let c = 33, k = 0; c < 127; c++) if (c !== 39 && c !== 92 && c !== 60) back[c] = k++;
  const src = new Uint8Array(text.length), P = new Uint16Array(44 * 256).fill(32768), Q = P.slice(); let acc = 0, bits = 0, n = 0; for (let i = 0; i < text.length; i += 2) { const x = back[text.charCodeAt(i)] + 91 * back[text.charCodeAt(i + 1)], w = (x & 8191) > 88 ? 13 : 14; acc |= x << bits; bits += w; while (bits > 7) { src[n++] = acc & 255; acc >>>= 8; bits -= 8; } }
  let at = 4, code = ((src[0] << 24) | (src[1] << 16) | (src[2] << 8) | src[3]) >>> 0, range = 0xffffffff; const takes = [];
  for (let t = 0; t < sizes.length; t++) { const d = new Uint8Array(sizes[t]); let a = 128, b = 128; for (let i = 0; i < d.length; i++) {
    const A = LIN[a], p = A + ((A - LIN[b]) >> 1), m = (p < 0 ? -p : p) + 64, e = 31 - Math.clz32(m), h = (e - 6) * 2 + ((m >> (e - 1)) & 1), c = ((h > 21 ? 21 : h) + (p > 0 ? 22 : 0)) << 8; let v = 1;
    while (v < 256) { const k = c + v, x = P[k], y = Q[k], z = (x + y) >> 5, bound = (range >>> 12) * (z < 32 ? 32 : z > 4063 ? 4063 : z); if (code < bound) { range = bound; P[k] = x + ((65536 - x) >> 4); Q[k] = y + ((65536 - y) >> 7); v += v + 1; } else { code -= bound; range -= bound; P[k] = x - (x >> 4); Q[k] = y - (y >> 7); v += v; } while (range < 16777216) { range *= 256; code = code * 256 + src[at++]; } }
    b = a; a = v & 255; d[i] = a; } takes.push(d); } open.set(id, takes); return takes;
}
/** Take v of a recorded sound, as an AudioBuffer of its own rate. */
export function sample(ctx, id, v) { const list = unpack(id), s = list[v % list.length], b = ctx.createBuffer(1, s.length, RATES[id] ?? RATE), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = TABLE[s[i]]; return b; }
export const SETS = Object.keys(DATA);
"""
ALL, NEW = dict(rifle=rifle, mg=mg, pistol=pistol, gun=gun, gatling=gatling), dict(hmg=hmg, chain=chain, mule=mule, carrier=carrier)
if '--pack' not in sys.argv:
    for name in sys.argv[2:] or ALL: (ALL | NEW)[name](sys.argv[1])
pack()
