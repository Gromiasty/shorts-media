"""#26 stems: lektor, com (comedic), act (action + synthesized piano), mus, amb. SFX RMS = lektor -14 dB, music -20 dB, ducking SFX -6 / music -5 under the voice."""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
sys.path.insert(0, '/home/user/shorts-media/tools'); import sfx_proc
SR = 48000; DUR = 58.67; N = int(DUR * SR); LIB = '/home/user/shorts-media/sfx'; A = '/home/user/w26/audio'
WD = json.load(open('/home/user/w26/scene/words.json'))['words']
strip = lambda w: w.strip('.,?!:"').lower()
def wt(w, n=1, end=False):
    c = 0
    for x in WD:
        if strip(x['w']) == w.lower():
            c += 1
            if c == n: return x['e'] if end else x['s']
    raise SystemExit('no word ' + w)
def load(p):
    tmp = A + '/_t.wav'; subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', p, '-ar', str(SR), '-ac', '2', tmp], check=True)
    x, _ = sf.read(tmp); return x.astype(np.float64)
def rms(x):
    a = np.abs(x).mean(axis=1); v = x[a > a.max() * 0.05]; return np.sqrt(np.mean(v ** 2)) + 1e-12
db = lambda v: 10 ** (v / 20)
_c = {}
def lib(n):
    if n in _c: return _c[n].copy()
    for d in ['effects', 'ambience', 'music']:
        p = f'{LIB}/{d}/{n}.mp3'
        if os.path.exists(p): _c[n] = load(p); return _c[n].copy()
    raise SystemExit('missing ' + n)
def fade(x, fi=0.01, fo=0.05):
    a, b = min(int(fi * SR), len(x) // 4), min(int(fo * SR), len(x) // 2)
    if a: x[:a] *= np.linspace(0, 1, a)[:, None]
    if b: x[-b:] *= np.linspace(1, 0, b)[:, None]
    return x
def place(buf, x, t):
    s = int(round(t * SR)); e = min(len(buf), s + len(x))
    if e > s >= 0: buf[s:e] += x[:e - s]
st2 = lambda m: np.stack([m, m], 1)
tt = lambda d: np.arange(int(d * SR)) / SR
# ---- synthesized sounds ----
def piano(midi, d=0.9, v=1.0):          # a bright piano-ish note: partials with fast decay
    f = 440 * 2 ** ((midi - 69) / 12); t = tt(d)
    x = sum(np.sin(2 * np.pi * f * k * t) * (0.6 ** (k - 1)) * np.exp(-t * (2.5 + k)) for k in range(1, 6))
    x *= np.minimum(1, t / 0.004); return st2(x * v)
def box(midi, d=0.6, v=1.0):            # music-box tine
    f = 440 * 2 ** ((midi - 69) / 12); t = tt(d); x = (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * f * 4.1 * t) * np.exp(-t * 20)) * np.exp(-t * 5)
    return st2(x * v)
def roll(d, v=1.0):                     # snare drum roll, crescendo
    t = tt(d); n = np.random.default_rng(3).standard_normal(len(t)); n = sfx_proc.bp(n, 1500, 7000)
    am = 0.5 + 0.5 * np.sin(2 * np.pi * 18 * t) ** 2; return st2(n * am * (0.3 + 0.7 * t / d) * v)
def static(d, v=1.0):                   # radio jamming hiss with crackles
    t = tt(d); r = np.random.default_rng(5); n = sfx_proc.bp(r.standard_normal(len(t)), 800, 6000) * (0.6 + 0.4 * np.sin(2 * np.pi * 7 * t))
    n += (r.random(len(t)) > 0.9993) * r.standard_normal(len(t)) * 8; return st2(n * v * np.minimum(1, t / 0.02))
def blip(f=1400, d=0.07, v=1.0): t = tt(d); return st2(np.sin(2 * np.pi * f * t) * np.exp(-t * 40) * v)
lek = load(A + '/lektor.wav')[:N]; lek = np.pad(lek, ((0, N - len(lek)), (0, 0))); RL = rms(lek)
stem = {k: np.zeros((N, 2)) for k in ['com', 'act', 'mus', 'amb']}
def put(st, x, t, d=0): x = fade(x.copy()); place(stem[st], x * (RL * db(-14) / rms(x)) * db(d), t)
SEQ = [3, 9, 1, 7, 10, 4, 0, 8, 5, 11, 2, 6, 9, 3, 7, 1, 10, 5, 0, 8, 4, 11, 6, 2]
SCALE = [60, 62, 64, 67, 69, 72, 74, 76, 79, 81, 84, 86]
SONG = [72, 76, 79, 76, 74, 72, 74, 76, 72, 67, 69, 72]
SFX = [(1.7, 'thud', 'com', -2, None), (T := 1.95, 'stamp', 'com', 0, None), (1.98, 'thunk', 'com', -4, None),
 (wt('hollywood') - 0.05, 'clack', 'com', -2, None), (2.6, 'crank', 'act', -14, 3.2), (wt('star'), 'crowd_ooh', 'com', -10, None),
 (6.4, 'draw', 'act', -10, 1.4), (8.15, 'ship_horn', 'act', -10, 1.6),
 (wt('finds'), 'scan', 'act', -10, 0.9), (wt('jams') + 0.45, 'splash', 'act', -4, None), (wt('swim') - 0.2, 'bubble', 'com', -6, None), (wt('swim') + 0.3, 'yawn', 'com', -8, None),
 (wt('idea'), 'ding', 'com', -2, None), (wt('jump'), 'boing', 'com', 0, None), (wt('talking'), 'huh', 'com', -6, None),
 (wt('patent'), 'stamp', 'com', -2, None), (wt('patent') + 0.15, 'fanfare_tiny', 'com', -10, None),
 (wt('reads'), 'paper', 'com', -6, None), (wt('piano', 2), 'gasp', 'com', -6, None), (wt('bulky'), 'squeak', 'com', -6, None), (wt('no'), 'stamp', 'com', 0, None),
 (wt('george') - 0.2, 'paper', 'com', -10, None),
 (39.0, 'crank', 'act', -14, 1.8), (wt('chaos'), 'gasp', 'com', -8, None), (47.9, 'ding', 'com', -2, None), (47.95, 'splash', 'act', -6, None), (48.05, 'yay_small', 'com', -10, None),
 (48.6, 'drawer', 'com', -8, None), (49.0, 'paper', 'com', -8, None), (wt('quietly'), 'whisper', 'com', -6, None),
 (wt('nineteen', 3) - 0.1, 'fanfare_tiny', 'com', -6, None), (wt('nineteen', 3), 'clap', 'act', -6, 1.6),
 (wt('bluetooth'), 'pop', 'com', -8, None), (58.15, 'thud', 'com', -6, None)]
SFX += [(h, 'stamp', 'com', -2, None) for h in [28.55, 28.85, 29.15, 29.45, 29.7]]
SFX += [(35.1 + i * 0.36, 'click', 'act', -6, None) for i in range(9)]
for t, f, st, d, ln in SFX:
    x = lib(f)
    if ln: x = x[:int(ln * SR)].copy(); x = fade(x, 0.02, 0.15)
    put(st, x, t, d)
# synthesized: drum rolls (hook + loop end), piano gliss at the reveal, jamming static, hop blips, songs
put('act', roll(1.3), 0.0, -4); put('act', roll(0.6), SEC0 := 58.05, -6)
for i, m in enumerate(range(55, 91, 3)): put('act', piano(m, 0.5, 0.6), 1.45 + i * 0.022, -10)
put('act', piano(48, 1.2) + piano(55, 1.2) + piano(64, 1.2), 1.72, -4)
put('act', static(1.3), wt('jams') - 0.05, -6); put('act', static(1.3), 45.5, -8)
for k in range(int((wt('sync') - 17.5) * 3)): put('com', blip(900 + 120 * SEQ[k % 24]), 17.5 + k / 3, -14)
for k in range(int((21.45 - wt('sync')) * 3)): put('com', blip(900 + 120 * SEQ[k % 24]) + blip(905 + 120 * SEQ[k % 24]), wt('sync') + k / 3, -14)
for i, m in enumerate(SONG): put('act', box(m), wt('share') + 0.1 + i * 0.28, -10)
for i, m in enumerate(SONG[:5]): put('act', piano(m, 0.6), 37.6 + i * 0.25, -10)
for i in range(int(4.5 * 3.2)): k = int(40.94 * 3.2) + i; put('act', piano(SCALE[SEQ[k % 24]] - 12, 0.5), k / 3.2, -10)
for i, m in enumerate(SONG): put('act', box(m + 12), wt('music') - 0.3 + i * 0.2, -10)
for k in range(int((56.2 - wt('hops')) * 14)): put('com', blip(1800 + 60 * ((k * 7) % 40), 0.04), wt('hops') + k / 14, -18)
WHIPS = [1.15, 2.5, 5.95, 8.05, 11.85, 15.45, 17.5, 21.45, 23.9, 28.45, 29.98, 33.24, 38.83, 40.94, 45.48, 48.41, 51.54, 53.45, 56.27]
ev = [{'t': w - 0.2, 'type': 'whoosh', 'gain': 0.5, 'd': 0.4} for w in WHIPS]
x = sfx_proc.render(ev, DUR)[:N]; x = np.pad(x, ((0, N - len(x)), (0, 0))); stem['com'] += x * (RL * db(-14) / rms(x)) * 0.8
def loop(x, n, xf=1.0):
    k = int(xf * SR); out = np.zeros((n, 2)); pos = 0; step = len(x) - k
    while pos < n:
        seg = x.copy(); seg[:k] *= np.linspace(0, 1, k)[:, None]; seg[-k:] *= np.linspace(1, 0, k)[:, None]
        e = min(n, pos + len(seg)); out[pos:e] += seg[:e - pos]; pos += step
    return out
def gate(spans, sec=0.1):
    g = np.zeros(N)
    for a, b in spans: g[int(a * SR):int(b * SR)] = 1
    k = int(sec * SR); c = np.cumsum(np.concatenate([[0], g])); o = (c[k:] - c[:-k]) / k
    return np.concatenate([o, np.full(N - len(o), o[-1])])[:, None]
OFFICE = [(0, 2.5), (23.9, 29.98), (48.41, 51.54), (56.27, DUR)]; NIGHT = [(5.95, 8.05), (15.45, 17.5), (21.45, 23.9), (33.24, 38.83)]; SEA = [(8.05, 15.45), (38.83, 40.94), (45.48, 48.41)]
x = loop(lib('amb_room'), N); x *= RL * db(-14 - 12) / rms(x); stem['amb'] += x * gate(OFFICE) + x * 0.6 * gate(NIGHT)
x = loop(lib('crickets'), N); x *= RL * db(-14 - 14) / rms(x); stem['amb'] += x * gate(NIGHT)
x = loop(lib('sea_amb'), N); x *= RL * db(-14 - 8) / rms(x); stem['amb'] += x * gate(SEA)
x = loop(lib('gulls'), N); x *= RL * db(-14 - 16) / rms(x); stem['amb'] += x * gate(SEA)
MT = loop(lib('mus_tense'), N); MT *= RL * db(-20) / rms(MT)
ML = loop(lib('mus_light'), N); ML *= RL * db(-20) / rms(ML)
gT = gate([(0, 1.3), (11.85, 15.0), (45.48, 46.9)], 0.05); quiet = gate([(29.98, 33.24), (47.3, 48.3)], 0.1)
stem['mus'] += (MT * gT + ML * (1 - gT)) * (1 - 0.7 * quiet)
act = np.zeros(N)
for w in WD: act[int(w['s'] * SR):int((w['e'] + 0.05) * SR)] = 1
k = int(0.08 * SR); c = np.cumsum(np.concatenate([[0], act])); a = (c[k:] - c[:-k]) / k; act = np.concatenate([a, np.full(N - len(a), a[-1])])
for s_ in ['com', 'act']: stem[s_] *= (1 - act * (1 - db(-6)))[:, None]
stem['mus'] *= (1 - act * (1 - db(-5)))[:, None]
os.makedirs(A + '/stems', exist_ok=True)
for k_, x in {'lek': lek, **stem}.items():
    sf.write(f'{A}/stems/{k_}.wav', x.astype(np.float32), SR); print(k_, 'peak %.2f' % np.abs(x).max())
G = {'lek': 0, 'com': 0, 'act': 3, 'mus': 7, 'amb': 0}
mix = sum(sf.read(f'{A}/stems/{k_}.wav')[0] * db(g) for k_, g in G.items())
pk = np.abs(mix).max(); mix = mix / max(1, pk / 0.95)
sf.write(A + '/mix.wav', mix.astype(np.float32), SR); print('mix peak %.2f' % pk)
