import numpy as np, soundfile as sf, json
from scipy import signal
SR = 44100
import json as _j, os as _os
WARP = _j.load(open('audio/warp.json')) if _os.path.exists('audio/warp.json') else None
def toNew(x):
    if not WARP: return x
    A = WARP['anchors']
    if x <= A[0][0]: return x - A[0][0] + A[0][1]
    for i in range(len(A) - 1):
        if x <= A[i + 1][0]: k = (x - A[i][0]) / (A[i + 1][0] - A[i][0]); return A[i][1] + k * (A[i + 1][1] - A[i][1])
    return x - A[-1][0] + A[-1][1]
DUR = (WARP['new_end'] + 0.6 if WARP else 33.33) + 0.6
N = int(DUR * SR)
rng = np.random.default_rng(5)
def T(n): return np.arange(n) / SR
def env(n, a=.005, d=.2, curve=4):
    t = T(n); e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) * curve / max(d, 1e-4)); return e
def place(buf, x, at, g=1.0):
    i = int(toNew(at) * SR); j = min(len(buf), i + len(x))
    if i < 0 or i >= len(buf): return
    buf[i:j] += x[:j - i] * g
def bp(x, lo, hi, order=2):
    b, a = signal.butter(order, [lo / (SR / 2), min(hi / (SR / 2), .99)], 'band'); return signal.lfilter(b, a, x)
def lp(x, f, order=2):
    b, a = signal.butter(order, f / (SR / 2), 'low'); return signal.lfilter(b, a, x)
def hp(x, f, order=2):
    b, a = signal.butter(order, f / (SR / 2), 'high'); return signal.lfilter(b, a, x)

# ---------------- SFX ----------------
def pop(f=600):
    n = int(.12 * SR); t = T(n); fr = f * (1 + 2 * t * 10); return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 40)
def tick(): n = int(.04 * SR); t = T(n); return hp(rng.standard_normal(n), 3000) * np.exp(-t * 200) * .8 + np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 150) * .4
def chime(f=1760, dur=.8):
    n = int(dur * SR); t = T(n)
    return (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 2.01 * t) + .3 * np.sin(2 * np.pi * f * 3 * t)) * np.exp(-t * 6) * np.minimum(1, t / .003) * .5
def sparkle_sfx(g=1.0):
    out = np.zeros(int(.7 * SR))
    for i, f in enumerate([2093, 2637, 3136, 4186]): place(out, chime(f, .5) * .5, i * .05)
    return out * g
def whoosh(dur=.35):
    n = int(dur * SR); x = rng.standard_normal(n); t = T(n)
    lo, hi = bp(x, 250, 1200), bp(x, 1500, 6000); k = np.linspace(0, 1, n)
    e = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.5
    return (lo * .5 + hi * .5) * e * 1.4
def boing(f=220, dur=.5):
    n = int(dur * SR); t = T(n); fr = f * (1 + .35 * np.sin(2 * np.pi * 9 * t) * np.exp(-t * 3)) * (1 + t)
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 5) * .6
def pluck(f, dur=.5, bright=.5):
    n = int(dur * SR); p = int(SR / f); buf = rng.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]; buf[i % p] = .5 * (buf[i % p] + buf[(i + 1) % p]) * .995
    return out
def bounce(dur=.4, f0=500):
    n = int(dur * SR); t = T(n); fr = f0 * (1 - .5 * t / dur)
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 9) * .5
def riser(dur=0.9, f0=500, f1=1400):
    n = int(dur * SR); t = T(n); f = f0 * (f1 / f0) ** (t / dur)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, t / .05) * .4

sfx = np.zeros(N)
# shot boundaries (word-aligned): A 0-3.2 | B 3.2-7.92 | C 7.92-10.48 | D 10.48-13.28
# E 13.28-19.68 (diagram, incomplete loop) | F 19.68-24.4 (diagram, Zeigarnik)
# G 24.4-29.84 (payoff, resolves) | H 29.84-33.33 (finale)
whips = [3.2, 7.92, 10.48, 19.68, 24.4, 29.84]
for w in whips: place(sfx, whoosh(.3), w - .18, .3)

# A - hook: a light rising curiosity note under the title
place(sfx, chime(1318, .6) * .3, .1)

# B - the earworm starts: each orbit pass gets a soft pluck "ting"
for k in range(4): place(sfx, chime(1760, .3) * .3, 3.6 + k * 1.05)

# C - the dismissive shrug: a little comedic "boing"
place(sfx, boing(240, .4), 8.3, .35)

# D - the quick realization push-in: a short riser into the cut
place(sfx, riser(.5, 600, 1600), 12.9, .35)

# E - incomplete loop: a soft bounce each time the note hits the gap and snaps back
for b in [14.5, 16.3, 18.1]: place(sfx, bounce(.35, 480), b, .4)

# F - Zeigarnik comparison: a soft tick for the unfinished chip, a settling chime for the finished one
place(sfx, tick(), 20.0, .5); place(sfx, tick(), 20.5, .4)
place(sfx, chime(1046, .6) * .4, 23.5)

# G - the payoff resolves: pop as the note locks in, then a bright sparkle - this
# story resolves positively ("aha, solved it"), unlike videos 26/27's deliberately
# quiet/unresolved endings, so the SFX and music both get a genuine bright swell here
place(sfx, pop(560), 25.1, .35)
place(sfx, sparkle_sfx(.7), 26.6, .5)

# H - warm settling chime as the title resettles
place(sfx, chime(1318, 1.0) * .35, 30.6)

# ---------------- music (whimsical comedic underscore, D minor -> D major resolve) ----------------
music = np.zeros(N)
BEAT = 60 / 104
plk_cache = {}
def midi(m): return 440 * 2 ** ((m - 69) / 12)
def pizz(m, dur=.45, g=1.0):
    k = ('pz', m, round(dur, 2))
    if k not in plk_cache:
        x = pluck(midi(m), dur); n = len(x); t = T(n)
        x = bp(x, 180, 3500) * np.exp(-t * 7) + bp(rng.standard_normal(n), 1500, 5000) * np.exp(-t * 300) * .15
        plk_cache[k] = x / (np.max(np.abs(x)) + 1e-9)
    return plk_cache[k] * g
def glock(m, dur=1.2, g=1.0):
    n = int(dur * SR); t = T(n); f = midi(m)
    x = (np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 6) + .15 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 12))
    return x * np.exp(-t * 3.5) * np.minimum(1, t / .002) * .5 * g
def reed(m, dur=.22, g=1.0):
    n = int(dur * SR); t = T(n); f = midi(m); ph = (f * t) % 1
    x = lp(np.sign(np.sin(2 * np.pi * ph)) * .6 + (2 * ph - 1) * .4, 900)
    return x * np.minimum(1, t / .015) * np.exp(-t * 6) * np.minimum(1, (dur - t) / .03) * .5 * g
def strings(ms, dur, g=1.0):
    n = int(dur * SR); t = T(n); x = np.zeros(n)
    for m in ms:
        for d in (-.004, 0, .005):
            ph = np.cumsum(midi(m) * (1 + d) * (1 + .003 * np.sin(2 * np.pi * 5 * t))) / SR; x += 2 * (ph % 1) - 1
    x = lp(x / (len(ms) * 3), 1100); e = np.minimum(1, t / .5) * np.minimum(1, (dur - t) / .5)
    return x * e * g
DM = [(38, (62, 65, 69)), (43, (62, 67, 71)), (38, (62, 65, 69)), (45, (61, 64, 67))]   # Dm G Dm A7
DMAJ = [(38, (62, 66, 69)), (43, (62, 67, 71)), (45, (61, 64, 69)), (38, (62, 66, 69))]  # D G A D (bright resolve)
motif = [(0, 74), (.5, 77), (1, 81), (2, 79), (2.5, 77), (3, 76)]
def playful(t0, t1, prog, g=1.0, glock_on=True, major=False):
    t = t0; bar = 0
    while t < t1 - .05:
        root, ch = prog[bar % 4]
        place(music, pizz(root, .5, .9), t, g); place(music, pizz(root + 7, .5, .7), t + 2 * BEAT, g)
        for bt in (1, 3):
            for m in ch: place(music, pizz(m - 12, .3, .28), t + bt * BEAT, g)
        if glock_on and bar % 2 == 0:
            for (bt, m) in motif:
                mm = m + (2 if major else 0)
                if t + bt * BEAT < t1: place(music, glock(mm, 1.0, .35), t + bt * BEAT, g)
        t += 4 * BEAT; bar += 1
def sneak(t0, t1, g=1.0):
    steps = [38, 38, 41, 40, 39, 38, 36, 37]
    t = t0; i = 0
    while t < t1 - .05:
        place(music, reed(steps[i % 8] + 12, .2, .8), t, g); place(music, pizz(steps[i % 8], .35, .6), t, g)
        t += BEAT; i += 1

# A-B: the earworm takes hold - light, playful, minor-key, no glock yet (it's a mystery)
playful(0, 7.92, DM, .72, glock_on=False)
# C: the old "just catchy" belief - same warmth, a shrug beat
playful(7.92, 10.48, DM, .7, glock_on=False)
place(music, pizz(45, .3, .4), 8.5)
# D: quick realization push-in - a brief tense string stab, no resolution yet
place(music, strings((45, 52, 57), 2.6, .35), 10.6)
# E: the incomplete loop diagram - sparse, circling pizzicato that never lands on the root
for k in range(9): place(music, pizz([41, 45, 43][k % 3], .5, .4), 13.5 + k * BEAT * 1.6)
place(music, strings((50, 57), 6.0, .22), 13.4)
# F: the Zeigarnik comparison - tiptoe reed under the unfinished chip, settling into
# a calmer held string as the finished chip appears
sneak(19.68, 22.4, .75)
place(music, strings((45, 52, 57), 2.1, .3), 22.4)
# G: the payoff - this is the genuine positive resolve. Minor resolves to D major,
# glock motif returns bright and confident, a swell under "closes the loop"
place(music, strings((50, 57, 62), 2.0, .3), 24.4)
playful(25.0, 29.84, DMAJ, .95, glock_on=True, major=True)
place(music, glock(74, 1.6, .4), 25.3)
# H: warm settled major-key outro, confident close (not quiet/unresolved like 26/27)
playful(29.84, 33.33, DMAJ, .8, glock_on=True, major=True)
music = lp(music, 6000)

# ---------------- VO + mix ----------------
vo, vsr = sf.read('audio/vo.wav')
if vo.ndim > 1: vo = vo.mean(1)
vo = signal.resample_poly(vo, SR, vsr)
vo = hp(vo, 90)
envv = np.abs(signal.hilbert(vo)); envv = lp(envv, 20)
gain = np.where(envv > .15, (.15 / np.maximum(envv, 1e-6)) ** .4, 1.0); vo = vo * gain
vo = vo / np.max(np.abs(vo)) * .9
VO = np.zeros(N); VO[:min(N, len(vo))] = vo[:N]
venv = lp(np.abs(VO), 6); vtrack = np.clip(venv / .05, 0, 1)
duck = 1 - .55 * vtrack
mixL = VO * 1.0 + music * .22 * duck + sfx * .7
mixR = mixL.copy()
out = np.stack([mixL, mixR], 1)
fade = np.ones(N); fl = int(.5 * SR); fade[-fl:] = np.linspace(1, 0, fl); out *= fade[:, None]
pk = np.max(np.abs(out)); out = out / pk * .89
sf.write('audio/mix.wav', out, SR)
print('done', out.shape, 'rms dB', 20 * np.log10(np.sqrt(np.mean(out ** 2))))
