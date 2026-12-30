"""The recordings behind the background sounds (C-278): short pieces of CC0 recordings -> src/audio/make/clips.json (mp3, base64).
python -I tools/ambience-clips.py --cut <folder with the downloaded .ogg>   cuts the originals once more into src/audio/make/source/*.flac
python -I tools/ambience-clips.py                                          only shapes and packs what lies in source/
Where they come from: docs/design/ninth-day/specs/fx-audio/ambience-v1.md. A loop is written with a margin of its own beginning and end, so any window of exactly `length` seconds joins up, whatever delay a browser's mp3 decoder adds."""
import sys, os, json, base64, subprocess
import numpy as np
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); SRC = os.path.join(ROOT, 'src/audio/make/source'); OUT = os.path.join(ROOT, 'src/audio/make/clips.json'); R = 16000; MARGIN = 0.15; KBPS = 24
CUT = {'belt': ('519027', 20.0, 3.4), 'press': ('866648', 6.6, 2.6), 'crane': ('438133', 7.9, 2.8), 'weld': ('256915', 9.0, 1.8), 'gate': ('332842', 32.8, 2.3), 'bang': ('332842', 54.8, 1.5), 'gen': ('367176', 14.0, 2.6)}
def ff(*a, data=None): return subprocess.run(['ffmpeg', '-v', 'error', '-y', *a], input=data, capture_output=True, check=True).stdout
def load(f): return np.frombuffer(ff('-i', f, '-f', 'f32le', '-ac', '1', '-ar', str(R), '-'), np.float32).astype(float)
def band(x, lo=0, hi=1e9, n=2): f = np.maximum(np.fft.rfftfreq(len(x), 1 / R), 1e-3); return np.fft.irfft(np.fft.rfft(x) / np.sqrt((1 + (lo / f) ** (2 * n)) * (1 + (f / hi) ** (2 * n))), len(x))
def fades(x, a, b): t = np.arange(len(x)) / R; return x * np.clip(t / a, 0, 1) ** 1.5 * np.clip((t[-1] - t) / b, 0, 1) ** 1.5
def one(x, tame=2.2): x = x / np.abs(x).max(); return np.tanh(tame * x) / np.tanh(tame)
def warp(x, speed): at = np.cumsum(speed); at = at[at < len(x) - 1]; return np.interp(at, np.arange(len(x)), x)
def ring(x, sec):                      # a loop of `sec` seconds: what follows it is faded over its beginning, equal power
    n = int(round(sec * R)); k = min(len(x) - n, int(.4 * R)); u = np.linspace(0, np.pi / 2, k); y = x[:n].copy(); y[:k] = x[:k] * np.sin(u) + x[n:n + k] * np.cos(u); return y
def shape():
    s = {n: load(f'{SRC}/{n}.flac') for n in CUT}; n = int(2.5 * R); t = np.arange(n) / R
    speed = np.interp(t, [0, .5, 1.9, 2.5], [.45, 1, 1, .3])                                                                   # the belt starts, runs, comes to a stand
    return {'belt': (fades(one(band(warp(s['belt'], speed), 90, 3800)), .18, .45), 0), 'press': (fades(one(band(s['press'], 45, 4200)), .05, .7), 0), 'crane': (fades(one(band(s['crane'], 70, 2600, 3)), .5, .7), 0),
            'weld': (fades(one(band(s['weld'], 250, 3600)), .02, .25), 0), 'gate': (fades(one(band(s['gate'], 90, 2600, 3)), .08, .6), 0), 'bang': (fades(one(band(s['bang'], 60, 3000)), .02, .6), 0), 'gen': (one(ring(band(s['gen'], 38, 2400), 2), 1.2), 2)}
if '--cut' in sys.argv:
    os.makedirs(SRC, exist_ok=True); D = sys.argv[sys.argv.index('--cut') + 1]
    for n, (f, at, sec) in CUT.items(): ff('-ss', str(at), '-t', str(sec), '-i', f'{D}/{f}.ogg', '-ac', '1', '-ar', '24000', '-c:a', 'flac', '-sample_fmt', 's16', f'{SRC}/{n}.flac')
pack = {}
for n, (x, loop) in shape().items():
    x = x / np.abs(x).max() * .89; m = int(MARGIN * R); y = np.concatenate([x[-m:], x, x[:m]]) if loop else x
    b = ff('-f', 's16le', '-ar', str(R), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', f'{KBPS}k', '-f', 'mp3', '-', data=(y * 32000).astype('<i2').tobytes())
    pack[n] = {'length': len(x) / R, 'loop': bool(loop), 'margin': MARGIN if loop else 0, 'mp3': base64.b64encode(b).decode()}; print(f'{n:6s} {len(x) / R:5.2f} s  mp3 {len(b) / 1024:5.1f} KB  in the script {len(pack[n]["mp3"]) / 1024:5.1f} KB')
json.dump({'rate': R, 'clips': pack}, open(OUT, 'w')); print('all', round(os.path.getsize(OUT) / 1024, 1), 'KB')
