"""#37 stems: lek, com (comedic), act (action), mus, amb. SFX RMS = lektor -14 dB, music -20 dB, ducking SFX -6 / music -5 under the voice. Library first, proc whooshes on the cuts."""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
sys.path.insert(0, '/home/user/shorts-media/tools'); import sfx_proc
SR = 48000; A = '/root/w38/audio'; LIB = '/home/user/shorts-media/sfx'
WD = json.load(open('/root/w38/scene/words.json'))['words']; DUR = 57.0; N = int(DUR * SR)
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
 (0.0, 'wood_rattle', 'act', 3, 1.2), (0.0, 'coins', 'act', 1, 1.0), (0.05, 'pop', 'com', 1, None), (0.3, 'boing', 'com', 0, None), (0.55, 'pop', 'com', 1, None), (0.8, 'crash_pots', 'act', 2, 0.5), (1.68, 'ding', 'com', 1, None), (1.95, 'drip', 'act', 4, 0.5),
 (n('thousand', 2.42), 'chatter', 'com', -2, 1.2), (n('vending', 4.18) - 0.35, 'slide_whoosh', 'act', 0, 0.35), (n('vending', 4.18), 'thud', 'act', 5, None), (n('vending', 4.18) + 0.15, 'crowd_cheer', 'com', -2, 0.9), (n('vending', 4.18) + 0.2, 'fanfare_tiny', 'com', 0, 0.8),
 (n('sold', 5.24), 'sign_flip', 'act', 2, None), (n('one', 5.48), 'tok', 'com', 2, None), (n('Holy', 6.56), 'water_rush', 'act', 0, 1.0), (n('water', 7.13), 'ding', 'com', 0, None), (n('Visitors', 7.57), 'yuck', 'com', -1, 0.5), (n('wash', 8.19), 'splash', 'act', 3, 0.7), (n('wash', 8.19) + 0.05, 'stamp', 'com', 0, None),
 (n('say', 9.32), 'whisper', 'com', 1, 0.5), *[(n('people', 9.87) - 0.1 + i * 0.13, 'plop', 'act', 1, None) for i in range(6)], (n('than', 10.74), 'sign_flip', 'act', 2, None), (n('paid', 11.08), 'gasp', 'com', 0, 0.4),
 (n('Stealing', 11.87) + 0.1, 'whistle_inn', 'com', 1, 0.8), (n('gods', 13.14) - 0.05, 'boom_slow', 'act', 4, 0.8), (n('gods', 13.14), 'grumble', 'com', 1, 0.6), (n('doorstep', 14.18), 'blast1', 'act', 1, 0.7), (n('doorstep', 14.18) + 0.2, 'gasp', 'com', 0, 0.4),
 (n('guard', 15.53), 'thud', 'act', 4, 0.4), (n('guard', 15.53) + 0.03, 'clack', 'act', 2, None), (n('Expensive', 15.93), 'coins', 'act', 4, 0.8), (n('Expensive', 15.93) + 0.15, 'crowd_aww', 'com', -2, 0.5), (n('he', 16.91), 'yawn', 'com', 2, 0.8), (n('naps', 17.03) + 0.2, 'stamp', 'com', -1, None),
 (n('Greek', 18.11), 'paper', 'com', 1, 0.5), (n('Hero', 18.93), 'fanfare_tiny', 'com', 0, 0.6), (n('box', 19.91) - 0.1, 'pop', 'com', 3, None), (n('box', 19.91), 'thunk', 'act', 2, None), (n('never', 20.31), 'crickets', 'com', 0, 1.2),
 (n('in', 21.78) + 0.05, 'coins', 'act', 4, 0.4), (n('in', 21.78) + 0.05, 'ding', 'com', 1, None), (n('Water', 22.24), 'water_rush', 'act', 3, 0.95), (n('stops', 23.19), 'squeak', 'com', 1, 0.3), (n('stops', 23.19) + 0.2, 'drip', 'act', 3, 0.5), (n('itself', 23.91), 'crowd_ooh', 'com', 0, 0.7),
 (n('wires', 24.86) - 0.1, 'stamp', 'com', 1, None), (n('battery', 25.58) - 0.1, 'stamp', 'com', 1, None), (n('tiny', 26.44) - 0.1, 'rope_creak', 'act', 3, 0.5), (n('priest', 26.8), 'yay_small', 'com', 1, 0.5), (n('inside', 27.12) + 0.45, 'clack', 'act', 4, None),
 *[(n('how', 28.09) + i * 0.14, 'pop', 'com', -2, None) for i in range(4)], (n('paid', 29.19), 'huh', 'com', 1, None), (n('trick', 30.33) - 0.05, 'ding', 'com', 1, None), (n("doesn't", 30.89), 'boing', 'com', 1, None), (n('feels', 31.84), 'draw', 'act', 1, 0.5), (n('weight', 32.18), 'thunk', 'act', 1, None),
 (n('coin', 32.85), 'slide_whoosh', 'act', 0, 0.5), (n('plate', 33.78) - 0.25, 'clack', 'act', 5, None), (n('plate', 33.78) - 0.24, 'coins', 'act', 2, 0.4), (n('sits', 34.52), 'wood_rattle', 'act', 1, 0.5), (n('seesaw', 35.16), 'squeak', 'com', 1, 0.5),
 (n('side', 36.03), 'rope_creak', 'act', 4, 0.7), (n('down', 36.47) + 0.1, 'heave', 'com', 0, 0.5), (n('goes', 37.39), 'squeak', 'com', 2, 0.5), (n('lifts', 38.33), 'rope_creak', 'act', 3, 0.5), (n('plug', 38.71) + 0.05, 'pop', 'act', 5, None),
 (n('Water', 39.23) - 0.02, 'splash', 'act', 4, 0.6), (n('Water', 39.23) + 0.05, 'water_rush', 'act', 1, 3.2), (n('Water', 39.23) + 0.2, 'yay_small', 'com', 0, 0.4), (n('plate', 40.38), 'wood_rattle', 'act', 1, 0.4), (n('tilted', 40.68), 'gasp', 'com', 1, 0.4),
 (n('slides', 41.76) - 0.15, 'scrape', 'act', 3, 0.35), (n('off', 42.06) + 0.1, 'whistle', 'com', 0, 0.35), (n('off', 42.06) + 0.28, 'coins', 'act', 5, 0.5), (n('off', 42.06) + 0.32, 'ow', 'com', 0, 0.35), (n('tips', 43.17), 'rope_creak', 'act', 3, 0.6), (n('drops', 44.27), 'thunk', 'act', 6, None), (n('drops', 44.27) + 0.05, 'pfft', 'com', 1, 0.4),
 (n('closed', 45.21), 'stamp', 'com', 2, None), (n('closed', 45.21) + 0.15, 'drip', 'act', 2, 0.4), (n('more', 46.14), 'cackle', 'com', 0, 0.5), (n('again', 46.9), 'coins', 'act', 4, 0.4), (n('again', 46.9) + 0.12, 'water_rush', 'act', 0, 0.45),
 (n('The', 47.49), 'steam_hiss', 'act', 2, 0.9), (n('modern', 47.68), 'whistle', 'com', -2, 0.5), (n('1883', 48.59) + 0.35, 'coins', 'act', 3, 0.4), (n('1883', 48.59) + 0.4, 'ding', 'com', 1, None), (n('postcards', 49.99) - 0.2, 'paper', 'act', 3, 0.5), (n('postcards', 49.99) + 0.15, 'crowd_ooh', 'com', -2, 0.6),
 (n('engineers', 51.25), 'sign_flip', 'act', 1, None), (n('Masters', 52.04) + 0.15, 'coins', 'act', 4, 1.3), (n('small', 52.8), 'fanfare_tiny', 'com', 0, 0.8), (n('change', 53.08), 'coins', 'act', 3, 0.8),
 (n('machine', 54.53), 'coins', 'act', 2, 0.35), (n('machine', 54.53) + 0.1, 'click', 'act', 4, None), (n('eats', 54.79), 'crunch', 'com', 2, 0.5), (n('your', 55.03), 'wood_rattle', 'act', 3, 0.6), (n('coin', 55.23), 'burp_small', 'com', 1, None), (n('remember', 55.74), 'boom_slow', 'act', 1, 0.8), (n('remember', 55.74) + 0.4, 'wood_rattle', 'act', 3, 0.8)]
SFX = [(t, 'tok' if f == 'tock' else f, *r) for t, f, *r in SFX]
for t, f, st, d, ln in SFX:
    x = lib(f)
    if ln: x = x[:int(ln * SR)].copy(); x = fade(x, 0.02, 0.15)
    put(st, x, t, d)
# whooshes on the cuts that start with a whip
cuts = [1.3, n('Two', 2.24), n('It', 5.16), n('Visitors', 7.57), n('But', 9.04), n('Stealing', 11.87), n('From', 12.76), n('On', 13.84), n('Hire', 15.05), n('So', 17.73), n('Coin', 21.6), n('No', 24.72), n('So', 27.93), n("Here's", 29.95), n('It', 31.54), n('Your', 35.87), n('And', 38.19), n('But', 39.94), n('The', 42.73), n('Shop', 44.99), n('The', 47.49), n('Ancient', 50.91), n('So', 53.83), n('remember', 55.74)]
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
LANDX = [(0, n('So', 17.73)), (n('Coin', 21.6), n("Here's", 29.95)), (n('Shop', 44.99), n('The', 47.49)), (n('remember', 55.74), DUR)]; SEA = [(n('that', 20.09), n('Coin', 21.6))]
e_ = sorted(LANDX + SEA); ROOM = [(a, b) for a, b in zip([0] + [y for _, y in e_], [x for x, _ in e_] + [DUR]) if b - a > 0.1]
gr, gs = gate(ROOM), gate(SEA)
for nm, g_, lv in (('amb_field', 1 - np.clip(gr + gs, 0, 1), -14), ('amb_room', gr, -13), ('amb_forest', gs, -10)):
    x = loop(lib(nm), N); x *= RL * db(-14 + lv) / rms(x); stem['amb'] += x * g_
ML = loop(lib('mus_roman'), N); ML *= RL * db(-20) / rms(ML)
quiet = gate([(n('naps', 17.03) + 0.1, n('So', 17.73) - 0.05), (n('closed', 45.21) + 0.1, n('Want', 45.98) - 0.05)], 0.1)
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
