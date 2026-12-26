# Mixes single voices into a crowd and packs every sound as mp3.
#   python tools/crowd.py <folder with wav voices> <ffmpeg>
# Voices come from an open speech model (Kokoro 82M, Apache 2.0), everything else from tools/sound.mjs.
import sys, os, glob, wave, subprocess, concurrent.futures as cf
import numpy as np
src, ff = sys.argv[1], sys.argv[2]; root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets'); work = os.path.join(root, '..', 'sound-work'); R = 48000; rng = np.random.default_rng(11)
def read(p):
    w = wave.open(p); r = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    if w.getnchannels() > 1: x = x[::w.getnchannels()]
    n = int(len(x) * R / r); return np.interp(np.arange(n) * r / R, np.arange(len(x)), x).astype(np.float32)
def trim(x, t=0.012):
    i = np.where(np.abs(x) > t)[0]; return x[max(0, i[0] - 400):i[-1] + 2400] if len(i) else x[:1]
def pitch(x, k): n = int(len(x) / k); return np.interp(np.arange(n) * k, np.arange(len(x)), x).astype(np.float32)
def norm(x): return x / (np.sqrt(np.mean(x ** 2)) + 1e-6) * 0.1
def add(to, x, at, g):
    a = int(at * R); n = min(len(x), len(to) - a)
    if n > 0: to[a:a + n] += x[:n] * g
def soft(x, k=0.35):   # people further back sound duller
    y = np.empty_like(x); a = 0.0
    for i in range(0, len(x), 1): a += (x[i] - a) * k; y[i] = a
    return y
def save(name, x, peak=0.9):
    x = x / (np.abs(x).max() + 1e-6) * peak; n = int(0.12 * R); x[-n:] *= np.linspace(1, 0, n); w = wave.open(os.path.join(work, name + '.wav'), 'w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((x * 32767).astype(np.int16).tobytes()); w.close()
V = {k: [norm(trim(read(p))) for p in sorted(glob.glob(os.path.join(src, k + '*.wav')))] for k in ('ha', 'ooh', 'yay')}; print({k: (len(v), round(float(np.mean([len(x) for x in v])) / R, 2)) for k, v in V.items()})
def many(kind, people, length, spread, lo, hi, late=1.0):
    out = np.zeros(int(length * R), np.float32)
    for p in range(people):
        x = pitch(V[kind][rng.integers(len(V[kind]))], rng.uniform(lo, hi)); near = rng.uniform(0, 1) ** 1.6
        if near < 0.45: x = soft(x, 0.18 + 0.3 * near)
        add(out, x, abs(rng.normal(0, spread)) * late, 0.25 + 0.75 * near)
    return out
save('laugh1', many('ha', 46, 3.0, 0.30, 0.82, 1.28)); save('laugh2', many('ha', 34, 2.6, 0.24, 0.85, 1.3)); save('laugh3', many('ha', 64, 3.6, 0.42, 0.8, 1.25))
save('gasp1', many('ooh', 30, 1.9, 0.09, 0.85, 1.25)); save('gasp2', many('ooh', 24, 1.7, 0.07, 0.9, 1.3))
for n in ('clap1', 'clap2'):
    x = read(os.path.join(work, 'bare-' + n + '.wav')); y = many('yay', 12, len(x) / R, 0.5, 0.85, 1.2); save(n, x / np.abs(x).max() + 0.32 * y / np.abs(y).max())
CAST = ('pike-', 'caller-', 'viv-')
def mp3(p):
    d = os.path.join(root, 'voice' if os.path.basename(p).startswith(CAST) else 'sound'); os.makedirs(d, exist_ok=True); o = os.path.join(d, os.path.basename(p)[:-4] + '.mp3'); b = os.path.basename(p)
    f = ('asetrate=24000*0.93,aresample=48000,' if b.startswith('pike-') else 'aresample=48000,') + 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,apad=pad_dur=0.12,loudnorm=I=-17:TP=-2:LRA=9,aresample=48000' if b.startswith(CAST) else 'anull'
    r = subprocess.run([ff, '-y', '-v', 'error', '-i', p, '-af', f, '-ac', '1', '-b:a', '96k', o], capture_output=True, text=True); return (r.stderr.strip()[:200] or None, o)
jobs = [p for p in glob.glob(os.path.join(work, '*.wav')) if not os.path.basename(p).startswith('bare-')] + glob.glob(os.path.join(src, '..', 'cast', '*.wav'))
with cf.ThreadPoolExecutor(4) as ex: bad = [e for e, _ in ex.map(mp3, jobs) if e]
print(len(jobs), 'files,', len(bad), 'problems', bad[:2]); print(round(sum(os.path.getsize(p) for d in ('sound', 'voice') for p in glob.glob(os.path.join(root, d, '*.mp3'))) / 1024), 'KB')
