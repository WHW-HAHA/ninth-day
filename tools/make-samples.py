"""Recorded gunshots -> assets/samples/*.wav (16 bit, for listening and editing) and src/audio/samples.js (8 bit mu-law, base64, what the page carries).
python -I tools/make-samples.py <folder with the unpacked library> [--pack]     --pack: only repack the wav files, after somebody edited or replaced one
Source: The Free Firearm Sound Library, CC0, https://opengameart.org/content/the-free-firearm-sound-library (see assets/samples/README.md)."""
import sys, subprocess, base64, wave, glob, os
import numpy as np
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); OUT = os.path.join(ROOT, 'assets/samples'); RATE = 32000; HI = 48000
def load(f): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', '2', '-ar', str(HI), '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).astype(float)
def shot(d, t, c, sec=0.62):          # one shot, starting a millisecond before the bang, highest sample 1
    s = d[int((t - .04) * HI):int((t + .04 + sec) * HI), c]; k = int(np.argmax(np.abs(s) > np.abs(s).max() * .08)); s = s[max(0, k - 48):][:int(sec * HI)]; return s / np.abs(s).max()
def make(lib):
    near, mid = load(lib + '/AR-15/D_32P.wav'), load(lib + '/AR-15/D_24P.wav')
    # the microphone at the gun has only the crack, ten milliseconds of it; the one down the range has the body and the echo. Neither alone sounds like a rifle
    for i, (tn, cn, tm, cm) in enumerate([(.70, 0, .55, 0), (5.64, 0, 3.91, 0), (.70, 1, 3.91, 1), (5.64, 1, .55, 1)]):
        a, b = shot(near, tn, cn), shot(mid, tm, cm); n = min(len(a), len(b)); x = .8 * a[:n] + 1.0 * b[:n]
        x = np.tanh(2.6 * x) / np.tanh(2.6)                             # what a microphone, a tape and a loudspeaker do to a real shot: the crack is pressed, the body comes up
        t = np.arange(n) / HI; x *= np.where(t < .16, 1, np.exp(-(t - .16) / .13)) * np.clip((.6 - t) / .05, 0, 1); x /= np.abs(x).max()
        with wave.open(f'{OUT}/rifle-{i}.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(HI); w.writeframes((x * 32000).astype('<i2').tobytes())
def pack():
    sets = {}
    for f in sorted(glob.glob(OUT + '/*-[0-9].wav')):
        x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', str(RATE), '-'], capture_output=True, check=True).stdout, np.float32); x = x / np.abs(x).max()
        u = np.sign(x) * np.log1p(255 * np.abs(x)) / np.log(256); sets.setdefault(os.path.basename(f)[:-6], []).append(base64.b64encode(np.round(u * 127 + 128).astype(np.uint8).tobytes()).decode())
    with open(ROOT + '/src/audio/samples.js', 'w', encoding='utf-8', newline='\n') as o:
        o.write('// Made by tools/make-samples.py from assets/samples; do not edit. Recordings: The Free Firearm Sound Library (CC0).\n' + f'const RATE = {RATE}, DATA = {{\n' + ''.join(f"  {k}: ['" + "',\n    '".join(v) + "'],\n" for k, v in sets.items()) + '};\n'
          + "const open = new Map();\n/** Take v of a recorded sound, as an AudioBuffer of its own rate. */\nexport function sample(ctx, id, v) {\n  const list = DATA[id], key = id + v % list.length; let d = open.get(key); if (!d) { const s = atob(list[v % list.length]); d = new Float32Array(s.length); for (let i = 0; i < d.length; i++) { const u = (s.charCodeAt(i) - 128) / 127; d[i] = Math.sign(u) * (Math.pow(256, Math.abs(u)) - 1) / 255; } open.set(key, d); }\n  const b = ctx.createBuffer(1, d.length, RATE); b.getChannelData(0).set(d); return b;\n}\n")
    print({k: len(v) for k, v in sets.items()}, os.path.getsize(ROOT + '/src/audio/samples.js') // 1024, 'KB')
if '--pack' not in sys.argv: make(sys.argv[1])
pack()
