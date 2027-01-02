"""#36 stems: lek, com (comedic), act (action), mus, amb. SFX RMS = lektor -14 dB, music -20 dB, ducking SFX -6 / music -5 under the voice. Library first, proc whooshes on the cuts."""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
sys.path.insert(0, '/home/user/shorts-media/tools'); import sfx_proc
SR = 48000; A = '/root/w39/audio'; LIB = '/home/user/shorts-media/sfx'
WD = json.load(open('/root/w39/scene/words.json'))['words']; DUR = 56.6; N = int(DUR * SR)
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
 (0.0, 'gallop', 'act', 4, 1.0), (0.05, 'fanfare_tiny', 'com', 0, 0.5), (0.5, 'hay_burst', 'act', 6, 0.7), (0.52, 'boing', 'com', 1, None), (1.45, 'heave', 'com', 1, 0.6), (1.5, 'wood_rattle', 'act', 1, 0.5),
 (n('Rome', 2.24), 'march', 'act', 3, 1.6), (n('BC', 3.4), 'clap', 'com', -2, 0.5), (n('soldiers', 4.52), 'ding', 'com', 1, None), (n('soldiers', 4.52) + 0.05, 'fanfare_tiny', 'com', -1, 0.6), (n('Terrible', 5.3), 'wood_rattle', 'act', 2, 0.9), (n('sailors', 5.78) - 0.1, 'splash', 'act', 4, 0.7), (n('sailors', 5.78), 'yuck', 'com', 1, 0.5),
 (n('enemy', 6.76), 'ship_horn', 'act', 1, 0.7), (n('Carthage', 7.32), 'boom_slow', 'act', 4, 0.8), (n('best', 8.24), 'crowd_cheer', 'com', -2, 0.9), (n('one', 9.64), 'whistle_inn', 'com', 1, 0.8), (n('warship', 10.7), 'wave', 'act', 1, 0.5), (n('aground', 11.38) - 0.15, 'scrape', 'act', 4, 0.4), (n('aground', 11.38) + 0.08, 'thud', 'act', 5, None), (n('aground', 11.38) + 0.1, 'stamp', 'com', 0, None), (n('aground', 11.38) + 0.25, 'ow', 'com', 1, 0.4),
 (n('copied', 12.56) - 0.05, 'click', 'act', 4, None), (n('copied', 12.56), 'scan', 'act', 3, 0.8), (n('copied', 12.56) + 0.05, 'ding', 'com', 1, None), *[(n('hundred', 13.46) - 0.12 + i * 0.09, 'pop', 'com', 1, None) for i in range(10)], (n('hundred', 13.46), 'paper', 'act', 3, 0.9), (n('hundred', 13.46) + 0.02, 'stamp', 'com', 0, None),
 (n('problem', 14.7), 'huh', 'com', 2, None), (n('problem', 14.7) + 0.1, 'pop', 'com', 0, None), (n("couldn't", 15.76), 'splash', 'act', 4, 0.8), (n("couldn't", 15.76) + 0.02, 'stamp', 'com', -1, None), (n('crews', 15.48), 'wood_rattle', 'act', 3, 1.0), (n('row', 16.1), 'bubble', 'com', 1, 0.4),
 *[(n('So', 16.62) + 0.26 + i * 0.12, 'thunk', 'act', 4, None) for i in range(6)], (n('grass', 17.58), 'tweet', 'com', 0, 0.5), (n('rowed', 18.18), 'heave', 'com', 1, 0.5), (n('nothing', 18.61) + 0.02, 'crickets', 'com', 3, 0.7), (n('practice', 19.32) + 0.05, 'splash', 'act', 5, 0.6), (n('practice', 19.32) + 0.15, 'stamp', 'com', -1, None), (n('practice', 19.32) + 0.2, 'gasp', 'com', 0, 0.35),
 (n('fleet', 20.82), 'cackle', 'com', 2, 0.9), (n('charged', 21.7) - 0.25, 'ship_horn', 'act', 2, 0.7), (n('charged', 21.7), 'water_rush', 'act', 3, 1.1), (n('Cheerfully', 22.84), 'yay_small', 'com', 2, 0.5), (n('Cheerfully', 22.84) + 0.02, 'stamp', 'com', -1, None),
 (n('thirty', 23.74), 'wave', 'act', 2, 1.0), *[(n('All', 25.0) + i * 0.1, 'flap', 'act', 2, 0.15) for i in range(7)], (n('captured', 25.16) + 0.15, 'stamp', 'com', 1, None), (n('captured', 25.16) + 0.3, 'crowd_ooh', 'com', -1, 0.5), (n('admiral', 25.94), 'whistle', 'com', 1, 0.5), (n('escaped', 26.3) + 0.15, 'splash', 'act', 4, 0.5), (n('tiny', 27.06), 'squeak', 'com', 2, 0.4), (n('rowboat', 27.26) + 0.2, 'squeak', 'com', 1, 0.3), (n('a', 26.94), 'drip', 'act', 1, 0.5),
 *[(n('how', 28.2) + i * 0.14, 'pop', 'com', -1, None) for i in range(3)], (n('sailors', 28.74), 'wood_rattle', 'act', 2, 0.5), (n('best', 29.7), 'boom_slow', 'act', 3, 0.8), (n('earth', 30.4), 'gasp', 'com', 0, 0.4),
 (n('trick', 31.46) - 0.05, 'ding', 'com', 2, None), (n('stop', 32.12), 'slide_whoosh', 'act', 2, 0.5), (n('stop', 32.12) + 0.1, 'crowd_cheer', 'com', 0, 1.0), (n('sailors', 32.8), 'stamp', 'com', -1, None), (n('sailors', 32.8) + 0.3, 'clatter', 'act', 2, 0.5),
 (n('put', 34.75) - 0.1, 'slide_whoosh', 'act', 1, 0.4), (n('pole', 35.06), 'thud', 'act', 6, None), (n('pole', 35.06) + 0.05, 'ow', 'com', 0, 0.3), (n('a', 36.44) - 0.2, 'slide_whoosh', 'act', 1, 0.4), (n('bridge', 36.54) + 0.02, 'clack', 'act', 6, None), (n('bridge', 36.54) + 0.06, 'thud', 'act', 3, None), (n('bridge', 36.54) + 0.2, 'coo', 'com', 2, 0.5),
 (n('Thirty-six', 37.22), 'rope_creak', 'act', 4, 0.8), *[(n('Thirty-six', 37.22) + 0.3 + i * 0.14, 'pop', 'com', 0, None) for i in range(4)], (n('iron', 38.96), 'draw', 'act', 3, 0.5), (n('spike', 39.28), 'ding', 'com', 2, None), (n('spike', 39.28) + 0.2, 'grumble', 'com', 1, 0.5),
 (n('comes', 40.14), 'wave', 'act', 1, 0.6), (n('close', 40.4), 'whistle', 'com', 0, 0.4), (n('Drop', 40.98), 'rope_creak', 'act', 4, 0.4), (n('bridge', 41.26) + 0.2, 'wood_break', 'act', 7, 0.7), (n('bridge', 41.26) + 0.22, 'thud', 'act', 6, None), (n('bites', 42.2), 'crunch', 'act', 6, 0.5), (n('bites', 42.2) + 0.02, 'stamp', 'com', 0, None), (n('deck', 42.9), 'ouch_hop', 'com', 1, 0.5),
 (n('nobody', 43.57), 'heave', 'com', 2, 0.6), (n('nobody', 43.57) + 0.02, 'stamp', 'com', -1, None), (n('can', 43.76), 'wood_rattle', 'act', 3, 0.8), (n('leave', 44.0) + 0.1, 'water_rush', 'act', 1, 0.5), (n('Romans', 44.82), 'march', 'act', 1, 0.3), (n('just', 45.02) + 0.1, 'crickets', 'com', 2, 0.42), (n('walk', 45.56), 'march', 'act', 5, 1.0), (n('over', 45.88) + 0.05, 'ding', 'com', 0, None), (n('over', 45.88) + 0.2, 'gasp', 'com', 1, 0.4),
 (n('sea', 47.1), 'march', 'act', 2, 0.8), (n('land', 47.98) - 0.28, 'slide_whoosh', 'act', 1, 0.3), (n('land', 47.98), 'thud', 'act', 6, None), (n('land', 47.98) + 0.05, 'tweet', 'com', 1, 0.5), (n('Rome', 48.98), 'fanfare_tiny', 'com', 0, 0.8), (n('good', 49.64), 'yay_small', 'com', 1, 0.5), (n('good', 49.64) + 0.02, 'stamp', 'com', -1, None), (n('good', 49.64) + 0.1, 'flap', 'act', 2, 0.5),
 (n('engineers', 50.98), 'sign_flip', 'act', 2, None), (n('Masters', 51.86), 'cackle', 'com', 0, 0.6), (n('cheating', 52.38), 'sign_flip', 'act', 3, None), (n('cheating', 52.38) + 0.02, 'stamp', 'com', 1, None),
 (n('win', 53.86), 'crowd_aww', 'com', 0, 0.6), (n('land', 54.82) - 0.3, 'slide_whoosh', 'act', 1, 0.3), (n('land', 54.82), 'thud', 'act', 6, None), (n('land', 54.82) + 0.05, 'boing', 'com', 1, None), (n('remember', 55.36) - 0.1, 'gallop', 'act', 4, 1.3), (n('remember', 55.36) + 0.4, 'fanfare_tiny', 'com', -1, 0.6)]
SFX = [(t, 'tok' if f == 'tock' else f, *r) for t, f, *r in SFX]
for t, f, st, d, ln in SFX:
    x = lib(f)
    if ln: x = x[:int(ln * SR)].copy(); x = fade(x, 0.02, 0.15)
    put(st, x, t, d)
# whooshes on the cuts that start with a whip
cuts = [1.24, n('Rome', 2.24), n('Terrible', 5.3), n('And', 6.54), n('Then', 9.42), n('So', 12.08), n('Only', 14.52), n('So', 16.62), n('Carthage', 20), n('The', 23.4), n('The', 25.86), n('So', 27.94), n("Here's", 31.08), n('On', 33.68), n('Enemy', 39.96), n('And', 44.62), n('And', 48.84), n('Roman', 50.48), n('So', 52.95), n('And', 55.08)]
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
ROOM = [(n('So', 12.08) - 0.12, n('Only', 14.52) - 0.12)]; SEA = [(n('Terrible', 5.3) - 0.12, n('So', 12.08) - 0.12), (n('The', 15.38) - 0.12, n('So', 16.62) - 0.12), (n('Carthage', 20) - 0.12, n("Here's", 31.08) - 0.12), (n('On', 33.68) - 0.12, n('Roman', 50.48) - 0.12), (n('So', 52.95) - 0.12, n('And', 55.08) - 0.12)]
gr, gs = gate(ROOM), gate(SEA)
for nm, g_, lv in (('amb_field', 1 - np.clip(gr + gs, 0, 1), -14), ('amb_room', gr, -13), ('sea_amb', gs, -10)):
    x = loop(lib(nm), N); x *= RL * db(-14 + lv) / rms(x); stem['amb'] += x * g_
ML = loop(lib('mus_roman'), N); ML *= RL * db(-20) / rms(ML)
quiet = gate([(n('just', 45.02) + 0.1, n('walk', 45.56) - 0.02), (n('nothing', 18.61) + 0.1, n('For', 19.22) - 0.05)], 0.1)
stem['mus'] += ML * (1 - 0.7 * quiet)
act = np.zeros(N)
for x_ in WD: act[int(x_['s'] * SR):int((x_['e'] + 0.05) * SR)] = 1
k = int(0.08 * SR); c = np.cumsum(np.concatenate([[0], act])); a = (c[k:] - c[:-k]) / k; act = np.concatenate([a, np.full(N - len(a), a[-1])])
for s_ in ['com', 'act']: stem[s_] *= (1 - act * (1 - db(-6)))[:, None]
stem['mus'] *= (1 - act * (1 - db(-5)))[:, None]
os.makedirs(A + '/stems', exist_ok=True)
for k_, x in {'lek': lek, **stem}.items():
    sf.write(f'{A}/stems/{k_}.wav', x.astype(np.float32), SR); print(k_, 'peak %.2f' % np.abs(x).max())
G = {'lek': 0, 'com': 0.5, 'act': 3.5, 'mus': 7, 'amb': 0}   # -17 LUFS
mix = sum(sf.read(f'{A}/stems/{k_}.wav')[0] * db(g) for k_, g in G.items())
pk = np.abs(mix).max(); mix = mix / max(1, pk / 0.95)
sf.write(A + '/mix.wav', mix.astype(np.float32), SR); print('mix peak %.2f' % pk, 'dur %.2f' % DUR)
