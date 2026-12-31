"""#37 stems: lek, com (comedic), act (action), mus, amb. SFX RMS = lektor -14 dB, music -20 dB, ducking SFX -6 / music -5 under the voice. Library first, proc whooshes on the cuts."""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
sys.path.insert(0, '/home/user/shorts-media/tools'); import sfx_proc
SR = 48000; A = '/root/w37/audio'; LIB = '/home/user/shorts-media/sfx'
WD = json.load(open('/root/w37/scene/words.json'))['words']; DUR = 55.2; N = int(DUR * SR)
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
T0 = lambda a: w(a) - 0.12
n = lambda a, x: wt(a, 1, x)
SFX = [  # (time, library name, stem, dB, max length)
 (0.0, 'crank', 'act', 2, 1.2), (0.05, 'march', 'act', 1, 1.2), (0.1, 'fanfare_tiny', 'com', -1, 0.8), (0.5, 'boing', 'com', -2, None), (0.95, 'boing', 'com', -3, None), (1.4, 'crank', 'act', 2, 0.4), (1.75, 'heave', 'com', -1, 0.35),
 (n('Like', 2.15), 'squeak', 'com', 0, 0.3), (n('toy', 2.43), 'bonk', 'act', 3, None), (n('toy', 2.43) + 0.15, 'clatter', 'act', 0, 0.5), (n('lit', 3.85), 'ignite', 'act', 1, 0.6), (n('burning', 4.23), 'fire_loop', 'act', 0, 0.9), (n('rope', 4.51), 'gasp', 'com', -1, 0.4),
 (n('secret', 5.71), 'crickets', 'com', -4, 0.8), *[(n('glowed', 6.55) + i * 0.11, 'pop', 'com', -2, None) for i in range(5)], (n('dark', 7.35), 'stamp', 'com', 0, None), (n('And', 8.15), 'crickets', 'com', -4, 0.35), (n('smelled', 8.47), 'yuck', 'com', 1, 0.5),
 (n('Rain', 9.03) - 0.05, 'water_rush', 'act', -1, 1.8), (n('No', 9.75), 'steam_hiss', 'act', 1, 0.6), (n('today', 10.19), 'stamp', 'com', 0, None), (n('today', 10.19) + 0.15, 'crowd_aww', 'com', -2, 0.6),
 (n('And', 10.91), 'gallop', 'act', 2, 1.5), (n('horse', 12.07), 'neigh', 'com', 0, 0.7), (n('while', 12.35), 'gallop', 'act', 1, 1.6), (n('fire', 13.45) - 0.05, 'ignite', 'act', 3, 0.6), (n('fire', 13.45) + 0.2, 'ouch_hop', 'com', 0, 0.6),
 (n('came', 14.59), 'slide_whoosh', 'act', 0, 0.4), (n('gun', 14.95), 'ding', 'com', 1, None), (n('gun', 14.95) + 0.1, 'crowd_ooh', 'com', -3, 0.7), (n('rope', 15.59), 'pop', 'com', 1, None), (n('flame', 16.35), 'pop', 'com', 1, None),
 (n('hide', 17.37), 'flap', 'act', 2, 0.5), (n('coat', 18.19), 'whistle_inn', 'com', -1, 0.6), (n('hated', 19.37), 'grumble', 'com', 2, 0.7), (n('hated', 19.37) + 0.1, 'steam_hiss', 'act', 0, 0.6), (n('1517', 20.73), 'slide_whoosh', 'act', 0, 0.4), (n('banned', 22.03) - 0.05, 'stamp', 'com', 2, None), (n('banned', 22.03) - 0.04, 'thud', 'act', 3, 0.4),
 (n('Because', 22.79), 'paper', 'com', 1, 0.5), (n('love', 23.57), 'cackle', 'com', 0, 0.8), (n('paperwork', 23.99), 'stamp', 'com', -1, None), *[(n('how', 25.11) + i * 0.15, 'pop', 'com', -2, None) for i in range(4)], (n('fire', 26.21) - 0.08, 'ignite', 'act', 2, 0.5), (n('nothing', 26.9), 'pfft', 'com', 2, 0.5), (n('nothing', 26.9) + 0.35, 'huh', 'com', -1, None),
 (n('trick', 28.21) - 0.05, 'ding', 'com', 1, None), (n('giant', 29.19), 'wood_rattle', 'act', 0, 0.3), (n('lighter', 29.45) - 0.12, 'pop', 'com', 2, None), (n('lighter', 29.45) + 0.08, 'ignite', 'act', 3, 0.6),
 (n('Inside', 30.23), 'crank', 'act', 1, 1.2), (n('teeth', 31.87), 'ding', 'com', 0, None), (n('winds', 32.93) - 0.1, 'crank', 'act', 3, 1.0), (n('strong', 33.93) - 0.1, 'rope_creak', 'act', 3, 0.9), (n('spring', 34.27), 'heave', 'com', 0, 0.5), (n('Click', 34.99) - 0.02, 'click', 'act', 6, None), (n('Click', 34.99) - 0.01, 'clack', 'act', 4, None), (n('waits', 35.79), 'tick', 'com', 0, None), (n('waits', 35.79) + 0.35, 'tick', 'com', 0, None),
 (n('arm', 36.91), 'squeak', 'com', 1, 0.4), (n('stone', 37.69), 'rope_creak', 'act', 2, 0.6), (n('wheel', 38.49), 'clack', 'act', 4, None), (n('wheel', 38.49) + 0.05, 'ow', 'com', -1, 0.4), (n('trigger', 39.35) + 0.2, 'click', 'act', 5, None), (n('wheel', 40.03), 'drill', 'act', 1, 0.9), (n('spins', 40.15) + 0.1, 'fizzle', 'act', 1, 0.8),
 (n('Sparks', 40.93), 'fizzle', 'act', 3, 0.8), (n('powder', 41.61), 'fire_burst', 'act', 3, 0.6), (n('Bang', 42.21) - 0.05, 'cannon', 'act', 5, 0.8), (n('Bang', 42.21) + 0.05, 'crash_pots', 'act', 3, 0.6),
 (n('lighter', 43.05), 'click', 'act', 3, None), (n('still', 43.31) - 0.05, 'ignite', 'act', 2, 0.5), *[(n('still', 43.31) + 0.14 + i * 0.14, 'pop', 'com', -3, None) for i in range(3)], (n('that', 43.83), 'yay_small', 'com', -2, 0.5), *[(n('It', 44.29) + 0.2 + i * 0.4, 'tick', 'com', 0, None) for i in range(4)], (n('clock', 45.79), 'ding', 'com', 0, None),
 (n('Lose', 46.51), 'slide_whoosh', 'act', 0, 0.4), (n('key', 46.85), 'gasp', 'com', 0, 0.4), (n('key', 46.85) + 0.25, 'coins', 'act', 1, 0.4), (n('Congratulations', 47.31) + 0.1, 'fanfare_tiny', 'com', 0, 0.8), (n('Congratulations', 47.31) + 0.2, 'clap', 'com', -4, 0.7), (n('hammer', 48.77) - 0.32, 'strike', 'act', 3, 0.3), (n('hammer', 48.77), 'strike', 'act', 4, 0.3), (n('hammer', 48.77) + 0.34, 'strike', 'act', 3, 0.3),
 (n('Renaissance', 49.43), 'fanfare_tiny', 'com', 0, 0.8), (n('Masters', 50.83), 'crank', 'act', 1, 0.8), (n('overthinking', 51.45), 'stamp', 'com', 0, None), (n('overthinking', 51.45) + 0.4, 'whistle', 'com', -2, 0.5), (n('leave', 53.29) - 0.3, 'paper', 'com', 0, 0.4), (n('home', 53.43), 'gasp', 'com', 0, 0.4), (n('remember', 53.99), 'crank', 'act', 2, 1.1)]
SFX = [(t, 'tok' if f == 'tock' else f, *r) for t, f, *r in SFX]
for t, f, st, d, ln in SFX:
    x = lib(f)
    if ln: x = x[:int(ln * SR)].copy(); x = fade(x, 0.02, 0.15)
    put(st, x, t, d)
# whooshes on the cuts that start with a whip
cuts = [1.3, 2.05, n('Older', 3.15), n('So', 5.15), n('Rain', 9.03), n('And', 10.91), n('Then', 14.41), n('You', 17.11), n('The', 18.85), n('Because', 22.79), n('But', 25.01), n("Here's", 27.81), n('Inside', 30.23), n('A', 32.51), n('Click', 34.99), n('A', 36.53), n('Pull', 39.03), n('Your', 42.91), n('It', 44.29), n('Lose', 46.51), n('Renaissance', 49.43), n('So', 52.73), n('remember', 53.99)]
ev = [{'t': c - 0.3, 'type': 'whoosh', 'gain': 0.5, 'd': 0.4} for c in cuts]
ev[0]['t'] = 1.05
x = sfx_proc.render(ev, DUR)[:N]; x = np.pad(x, ((0, N - len(x)), (0, 0))); stem['com'] += x * (RL * db(-14) / rms(x)) * 0.8
def pluckn(f, d=1.1, seed=1):
    n = int(SR / f); r = np.random.default_rng(seed); q = r.uniform(-1, 1, n); out = np.zeros(int(d * SR))
    for i in range(0, len(out), n):
        out[i:i + n] = q[:len(out) - i]; q = 0.994 * 0.5 * (q + np.roll(q, 1))
    return fade(np.stack([out, out], 1), 0.002, 0.3)
def bellhit(f=330, d=2.2):
    t = np.arange(int(d * SR)) / SR; x = sum(g * np.sin(2 * np.pi * f * r * t) * np.exp(-t * k) for r, g, k in ((0.5, .5, 1.2), (1, 1, 1.8), (1.2, .6, 2.4), (1.5, .4, 3), (2, .6, 3.5), (2.7, .3, 5), (4.1, .15, 8)))
    return fade(np.stack([x, x], 1), 0.002, 0.4)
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
LANDX = [(n('Older', 3.15), n('So', 5.15)), (n('Rain', 9.03), n('Then', 14.41)), (n('You', 17.11), n('The', 18.85)), (n('Because', 22.79), n('But', 25.01)), (n('Bang', 42.21), n('Your', 42.91))]; SEA = [(n('So', 5.15), n('Rain', 9.03))]
e_ = sorted(LANDX + SEA); ROOM = [(a, b) for a, b in zip([0] + [y for _, y in e_], [x for x, _ in e_] + [DUR]) if b - a > 0.1]
gr, gs = gate(ROOM), gate(SEA)
for nm, g_, lv in (('amb_field', 1 - np.clip(gr + gs, 0, 1), -14), ('amb_room', gr, -13), ('amb_forest', gs, -10)):
    x = loop(lib(nm), N); x *= RL * db(-14 + lv) / rms(x); stem['amb'] += x * g_
ML = loop(lib('mus_medieval'), N); ML *= RL * db(-20) / rms(ML)
quiet = gate([(n('waits', 35.79) + 0.2, n('A', 36.53) - 0.05), (n('smelled', 8.47) + 0.05, n('Rain', 9.03) - 0.1), (n('Congratulations', 47.31) + 0.8, n('You', 48.33))], 0.1)
stem['mus'] += ML * (1 - 0.7 * quiet)
act = np.zeros(N)
for x_ in WD: act[int(x_['s'] * SR):int((x_['e'] + 0.05) * SR)] = 1
k = int(0.08 * SR); c = np.cumsum(np.concatenate([[0], act])); a = (c[k:] - c[:-k]) / k; act = np.concatenate([a, np.full(N - len(a), a[-1])])
for s_ in ['com', 'act']: stem[s_] *= (1 - act * (1 - db(-6)))[:, None]
stem['mus'] *= (1 - act * (1 - db(-5)))[:, None]
os.makedirs(A + '/stems', exist_ok=True)
for k_, x in {'lek': lek, **stem}.items():
    sf.write(f'{A}/stems/{k_}.wav', x.astype(np.float32), SR); print(k_, 'peak %.2f' % np.abs(x).max())
G = {'lek': 0, 'com': 0.5, 'act': 3.5, 'mus': 6.5, 'amb': 0}   # -17 LUFS
mix = sum(sf.read(f'{A}/stems/{k_}.wav')[0] * db(g) for k_, g in G.items())
pk = np.abs(mix).max(); mix = mix / max(1, pk / 0.95)
sf.write(A + '/mix.wav', mix.astype(np.float32), SR); print('mix peak %.2f' % pk, 'dur %.2f' % DUR)
