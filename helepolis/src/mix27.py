"""#27 stems: lek, com (comedic), act (action), mus, amb. SFX RMS = lektor -14 dB, music -20 dB, ducking SFX -6 / music -5 under the voice. Library first, proc whooshes on the cuts."""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
sys.path.insert(0, '/home/user/shorts-media/tools'); import sfx_proc
SR = 48000; A = '/root/w27/audio'; LIB = '/home/user/shorts-media/sfx'
WD = json.load(open('/root/w27/scene/words.json'))['words']; DUR = WD[-1]['e'] + 0.2; N = int(DUR * SR)
strip = lambda w: w.strip('.,?!:"').lower()
def wt(w, n=1, near=None):
    c = [x for x in WD if strip(x['w']) == w.lower()]
    if near is not None: return min(c, key=lambda x: abs(x['s'] - near))['s']
    return c[n - 1]['s']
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
lek = load(A + '/lektor.wav')[:N]; lek = np.pad(lek, ((0, N - len(lek)), (0, 0))); RL = rms(lek)
stem = {k: np.zeros((N, 2)) for k in ['com', 'act', 'mus', 'amb']}
def put(st, x, t, d=0): x = fade(x.copy()); place(stem[st], x * (RL * db(-14) / rms(x)) * db(d), t)
w = lambda a, n=1, near=None: wt(a, n, near)
SFX = [  # (time, library name, stem, dB, max length)
 (0.0, 'fire_burst', 'act', -8, 1.7), (1.75, 'boing', 'com', -2, None), (1.9, 'squelch', 'act', -6, 1.0), (2.15, 'mud_gloop', 'act', -6, 1.2), (2.45, 'pop', 'com', -4, None), (2.5, 'boing', 'com', -4, None),
 (3.3, 'march', 'act', -12, 1.4), (4.6, 'march', 'act', -14, 2.4), (6.5, 'gulls', 'amb', -14, 1.5),
 (w('tons'), 'stamp', 'com', -2, None), (w('plates') + 0.05, 'ding', 'com', -4, None), (w('plates') + 0.1, 'pop', 'com', -8, None),
 (w('thousand') - 0.05, 'stamp', 'com', -2, None), (w('men') - 0.2, 'heave', 'act', -6, 1.6), (w('push') - 0.3, 'march', 'act', -10, 1.4),
 (w('Taker'), 'stamp', 'com', -2, None),
 (w('burn') + 0.4, 'fizzle', 'act', -4, 1.0), (w('iron', near=19) + 0.02, 'boing', 'com', -4, None),
 (w('climb') + 0.6, 'squeak', 'com', -8, None), (w('stop') + 0.2, 'huh', 'com', -4, None),
 (w('bounce') - 0.1, 'boing', 'com', -6, None), (w('bounce') + 0.2, 'boing', 'com', -8, None), (w('bounce') + 0.45, 'boing', 'com', -10, None),
 (w('ideas') + 0.2, 'crickets', 'com', -6, 1.2),
 (w('trick') + 0.1, 'ding', 'com', -2, None), (w('trick') + 0.1, 'stamp', 'com', -4, None), (w('Drown') + 0.05, 'pour', 'act', -4, 0.9),
 (w('dug') + 0.1, 'chisel', 'act', -6, 1.0), (w('through') + 0.1, 'crumble', 'act', -6, 1.4), (w('wall') + 0.3, 'crumble', 'act', -8, 1.2),
 (w('Water'), 'water_rush', 'act', -4, 2.2), (w('mud', 2), 'mud_gloop', 'act', -4, 1.0), (w('sewage'), 'squelch', 'com', -4, None),
 (w('Morning'), 'gulls', 'amb', -10, 1.2), (w('rolls', near=36.9) - 0.5, 'march', 'act', -10, 1.4),
 (w('soft') + 0.3, 'stamp', 'com', -2, None), (w('sinks') - 0.05, 'mud_gloop', 'act', -2, 1.2), (w('sinks') + 0.2, 'squelch', 'com', -4, None), (w('Wheels') + 0.1, 'bubble', 'com', -4, None),
 (w('pride') + 0.05, 'pop', 'com', -2, None), (w('pride') + 0.15, 'sign_flip', 'com', -8, None),
 (w('Stuck'), 'thud', 'com', -2, None), (w('Stuck'), 'stamp', 'com', -4, None),
 (w('leaves') - 0.3, 'whistle_inn', 'com', -6, 2.2), (w('sells') + 0.3, 'coins', 'com', -4, 1.2), (w('builds') - 0.2, 'wood_rattle', 'act', -8, 0.8), (w('statue') - 0.2, 'fanfare_tiny', 'com', -6, 1.2), (w('statue') + 0.15, 'clap', 'act', -6, 1.2),
 (w('beaten') + 0.35, 'plop', 'com', -4, None), (w('puddle') + 0.05, 'plop', 'com', -4, None),
 (w('Engineers') + 0.35, 'facepalm', 'com', -4, None), (w('overkill') - 0.05, 'stamp', 'com', -2, None),
 (w('hero') + 0.2, 'fanfare_tiny', 'com', -8, 1.0), (w('Well') + 0.05, 'pop', 'com', -4, None)]
for t, f, st, d, ln in SFX:
    x = lib(f)
    if ln: x = x[:int(ln * SR)].copy(); x = fade(x, 0.02, 0.15)
    put(st, x, t, d)
# whooshes on the cuts that start or end with a whip, plus an inhale before the stamps
cuts = [3.2, w('Forty') - 0.12, w('One') - 0.12, w('Catapults') - 0.12, w('Rhodes', 2) - 0.12, w('You', 2) - 0.12, w('So') - 0.12, w('Rhodes', 3) - 0.12, w('Drown') - 0.12, w('Vitruvius') - 0.12,
        w('Water') - 0.12, w('The', near=36.5) - 0.12, w('Demetrius', 2) - 0.12, w('Rhodes', 4) - 0.12, w('builds') - 0.2, w('Forty', near=49.1) - 0.12, w('Engineers') - 0.12, w('And', near=54.1) - 0.12]
ev = [{'t': c - 0.2, 'type': 'whoosh', 'gain': 0.5, 'd': 0.4} for c in cuts] + [{'t': w('Forty') + 0.05, 'type': 'ruler', 'gain': 0.5, 'd': 0.6}, {'t': w('tall') + 0.15, 'type': 'ding', 'gain': 0.4}]
ev += [{'t': w('Catapults') + 0.1 + i * 0.18, 'type': 'pop', 'gain': 0.35} for i in range(7)]
ev += [{'t': 0.0, 'type': 'rumble', 'gain': 0.5, 'd': 1.6}, {'t': w('Morning') + 1.0, 'type': 'rumble', 'gain': 0.3, 'd': 2.4}]
x = sfx_proc.render(ev, DUR)[:N]; x = np.pad(x, ((0, N - len(x)), (0, 0))); stem['com'] += x * (RL * db(-14) / rms(x)) * 0.8
for i in range(7): put('act', lib('twang')[:int(0.5 * SR)], w('Catapults') + 0.1 + i * 0.18, -10)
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
NIGHT = [(w('Vitruvius') - 0.1, w('Water') - 0.1)]
x = loop(lib('amb_field'), N); x *= RL * db(-14 - 14) / rms(x); stem['amb'] += x * (1 - gate(NIGHT))
x = loop(lib('crickets'), N); x *= RL * db(-14 - 12) / rms(x); stem['amb'] += x * gate(NIGHT)
x = loop(lib('sea_amb'), N); x *= RL * db(-14 - 16) / rms(x); stem['amb'] += x * (1 - gate(NIGHT))
ML = loop(lib('mus_harbor'), N); ML *= RL * db(-20) / rms(ML)
quiet = gate([(w('ideas'), w('Here\'s') - 0.05), (w('Stuck') - 0.05, w('Stuck') + 0.6)], 0.1)
stem['mus'] += ML * (1 - 0.7 * quiet)
act = np.zeros(N)
for x_ in WD: act[int(x_['s'] * SR):int((x_['e'] + 0.05) * SR)] = 1
k = int(0.08 * SR); c = np.cumsum(np.concatenate([[0], act])); a = (c[k:] - c[:-k]) / k; act = np.concatenate([a, np.full(N - len(a), a[-1])])
for s_ in ['com', 'act']: stem[s_] *= (1 - act * (1 - db(-6)))[:, None]
stem['mus'] *= (1 - act * (1 - db(-5)))[:, None]
os.makedirs(A + '/stems', exist_ok=True)
for k_, x in {'lek': lek, **stem}.items():
    sf.write(f'{A}/stems/{k_}.wav', x.astype(np.float32), SR); print(k_, 'peak %.2f' % np.abs(x).max())
G = {'lek': 0, 'com': 0, 'act': 3, 'mus': 7, 'amb': 0}
mix = sum(sf.read(f'{A}/stems/{k_}.wav')[0] * db(g) for k_, g in G.items())
pk = np.abs(mix).max(); mix = mix / max(1, pk / 0.95)
sf.write(A + '/mix.wav', mix.astype(np.float32), SR); print('mix peak %.2f' % pk, 'dur %.2f' % DUR)
