"""#36 stems: lek, com (comedic), act (action), mus, amb. SFX RMS = lektor -14 dB, music -20 dB, ducking SFX -6 / music -5 under the voice. Library first, proc whooshes on the cuts."""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
sys.path.insert(0, '/home/user/shorts-media/tools'); import sfx_proc
SR = 48000; A = '/root/w36/audio'; LIB = '/home/user/shorts-media/sfx'
WD = json.load(open('/root/w36/scene/words.json'))['words']; DUR = 56.6; N = int(DUR * SR)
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
 (0.0, 'ding', 'com', 0, None), (0.05, 'crank', 'act', 1, 0.8), (0.12, 'fanfare_tiny', 'com', 0, 0.8), (0.4, 'gasp', 'com', -3, 0.5), (0.8, 'boing', 'com', -2, None),
 (1.4, 'rope_creak', 'act', 1, 0.8), (1.9, 'huh', 'com', -2, None), (n('nose', 2.68), 'bonk', 'act', 2, None), (n('nose', 2.68) + 0.05, 'water_rush', 'act', 0, 0.6), (n('toys', 3.72) - 0.1, 'squeak', 'com', 1, 0.4), (n('toys', 3.72) + 0.2, 'bubble', 'com', 0, 0.5),
 (n('Rome', 4.44), 'ship_horn', 'act', 0, 0.9), (n('sixty', 4.96), 'stamp', 'com', 0, None), (n('one', 6.29), 'sail' if False else 'heave', 'act', 0, 0.6), (n('thick', 8.23), 'knock', 'com', 1, None), (n('walls', 8.54), 'stamp', 'com', -1, None),
 (n('old', 9.37), 'whistle', 'com', -4, 0.5), (n('Archimedes', 10.54), 'ding', 'com', 1, None), (n('Archimedes', 10.54) + 0.1, 'yay_small', 'com', -3, 0.6),
 (n('forgot', 11.91), 'paper', 'com', 0, 0.6), (n('him', 12.96) - 0.25, 'pop', 'com', 0, None), (n('him', 12.96) - 0.2, 'stamp', 'com', 0, None), (n('him', 12.96), 'gasp', 'com', -1, 0.5),
 (n('giant', 13.68), 'crank', 'act', 2, 1.0), (n('dropped', 14.79), 'slide_whoosh', 'act', 2, 0.6), (n('wall', 15.63), 'gasp', 'com', -2, 0.4), (n('grabbed', 16.08) + 0.12, 'clack', 'act', 4, None), (n('grabbed', 16.08) + 0.13, 'thud', 'act', 3, 0.5), (n('grabbed', 16.08) + 0.15, 'stamp', 'com', -1, None), (n('up', 16.92), 'rope_creak', 'act', 3, 0.9), (n('up', 16.92) + 0.1, 'water_rush', 'act', 1, 0.8), (n('went', 17.32), 'ow', 'com', -2, 0.4),
 *[(n('Three', 17.89) + i * 0.28, 'pop', 'com', -1, None) for i in range(3)], (n('swear', 19.16), 'stamp', 'com', 0, None), (n('swear', 19.16) + 0.1, 'clap', 'com', -3, 0.6),
 (n('rope', 21.54) - 0.3, 'whistle', 'com', 0, 0.45), (n('rope', 21.54) + 0.15, 'boing', 'com', 0, None), (n('Romans', 22.77), 'gasp', 'com', 0, 0.4), (n('Romans', 22.77) + 0.1, 'gallop', 'act', 3, 1.0), (n('ran', 23.06), 'stamp', 'com', -1, None), (n('From', 23.68) - 0.2, 'crickets', 'com', -4, 0.6), (n('rope', 23.94), 'squeak', 'com', 0, 0.4),
 *[(n('how', 24.86) + i * 0.16, 'pop', 'com', -3, None) for i in range(3)], (n('whole', 26.17), 'wood_rattle', 'act', 1, 0.6), (n('It', 27.26), 'rope_creak', 'act', 4, 0.9), (n("doesn't", 27.39), 'stamp', 'com', 0, None), (n("doesn't", 27.39) + 0.1, 'grumble', 'com', 0, 0.6),
 (n('trick', 28.68) - 0.08, 'ding', 'com', 1, None), (n('lifts', 29.57), 'crank', 'act', 2, 0.6), (n('nose', 30.06) - 0.15, 'pop', 'com', 1, None), (n('sea', 30.83), 'bubble', 'com', 1, 0.6), (n('holds', 31.08), 'pop', 'com', 0, None), (n('rest', 31.58), 'purr', 'com', -2, 0.6),
 (n('Behind', 32.36), 'wind_tumble', 'act', 0, 0.8), (n('giant', 33.3), 'wood_rattle', 'act', 2, 0.8), (n('seesaw', 33.61), 'boing', 'com', 1, None), (n('weight', 34.73), 'thud', 'act', 3, None), (n('weight', 34.73) + 0.1, 'ding', 'com', -2, None), (n('claw', 35.84), 'clack', 'act', 2, None), (n('claw', 35.84) + 0.35, 'clack', 'act', 2, None), (n('other', 36.18) + 0.1, 'clack', 'act', 2, None),
 (n('down', 37.27) - 0.1, 'slide_whoosh', 'act', 1, 0.5), (n('down', 37.27), 'thud', 'act', 2, 0.4), (n('nose', 37.8), 'water_rush', 'act', 1, 0.8), (n('up', 38.2), 'pop', 'com', 1, None), (n('ship', 39.21), 'rope_creak', 'act', 3, 1.0), (n('tail', 40.12), 'boing', 'com', 0, None), (n('tail', 40.12) + 0.1, 'gasp', 'com', -2, 0.4),
 (n('Archimedes', 41.06), 'whistle', 'com', -2, 0.5), (n('go', 41.92), 'click', 'act', 4, None), (n('go', 41.92) + 0.1, 'stamp', 'com', -2, None), (n('go', 41.92) + 0.25, 'slide_whoosh', 'act', 2, 0.4), (n('Some', 42.81) - 0.2, 'splash', 'act', 6, 1.1), (n('Some', 42.81) - 0.18, 'thud', 'act', 3, 0.5), (n('flipped', 43.34), 'plop', 'com', 1, None), (n('flipped', 43.34) + 0.1, 'stamp', 'com', -1, None),
 (n('filled', 44.23), 'pour', 'act', 2, 0.9), (n('bathtubs', 44.74), 'stamp', 'com', -1, None), (n('bathtubs', 44.74) + 0.1, 'squeak', 'com', 2, 0.4), (n('bathtubs', 44.74) + 0.4, 'bubble', 'com', 1, 0.6),
 (n('Roman', 45.92), 'chatter', 'com', -5, 0.6), (n('joked', 46.57) + 0.1, 'cackle', 'com', -2, 0.8), (n('cups', 48.39) - 0.45, 'pour', 'act', 0, 0.4), (n('cups', 48.39), 'sip', 'com', 3, 0.7), (n('cups', 48.39) + 0.02, 'stamp', 'com', -1, None), (n('cups', 48.39) + 0.45, 'burp_small', 'com', 0, None),
 (n('quit', 49.7), 'sad' if False else 'crowd_aww', 'com', 0, 0.7), (n('attacking', 49.92), 'stamp', 'com', -1, None), (n('waited', 50.59), 'tick', 'com', 0, None), (n('waited', 50.59) + 0.1, 'yawn', 'com', 0, 0.6), (n('Greek', 51.27), 'fanfare_tiny', 'com', 0, 0.8), (n('Masters', 52.34), 'crank', 'act', 0, 0.6), (n('fishing', 52.96), 'splash', 'act', 1, 0.7), (n('fishing', 52.96) + 0.05, 'stamp', 'com', 0, None),
 (n('park', 54.23), 'ship_horn', 'act', 0, 0.6), (n('warship', 54.61) + 0.2, 'huh', 'com', -1, None), (n('remember', 55.34), 'ding', 'com', 0, None), (n('remember', 55.34) + 0.15, 'crank', 'act', 1, 0.9)]
SFX = [(t, 'tok' if f == 'tock' else f, *r) for t, f, *r in SFX]
for t, f, st, d, ln in SFX:
    x = lib(f)
    if ln: x = x[:int(ln * SR)].copy(); x = fade(x, 0.02, 0.15)
    put(st, x, t, d)
# whooshes on the cuts that start with a whip
cuts = [1.3, n('Like', 3.37), n('Rome', 4.44), n('Syracuse', 7.5), n('The', 11.53), n('A', 13.46), n('Three', 17.89), n('Soon', 20.57), n('But', 24.52), n("Here's", 28.26), n('Behind', 32.36), n('Weight', 36.93), n('And', 40.74), n('Others', 44.03), n('The', 45.83), n('So', 49.34), n('Greek', 51.27), n('So', 53.66), n('remember', 55.34)]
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
ROOM = [(0, 1.3), (n('Like', 3.37) - 0.12, n('Rome', 4.44) - 0.12), (n('Three', 17.89) - 0.12, n('Soon', 20.57) - 0.12), (n('remember', 55.34) - 0.12, DUR)]; LAND = [(n('Syracuse', 7.5), n('A', 13.46)), (n('Soon', 20.57), n('But', 24.52)), (n('The', 45.83), n('Greek', 51.27))]; SEA = [(1.3, n('Like', 3.37) - 0.12), (n('Rome', 4.44) - 0.12, n('Syracuse', 7.5)), (n('A', 13.46), n('Three', 17.89) - 0.12), (n('But', 24.52), n('The', 45.83)), (n('Greek', 51.27), n('remember', 55.34) - 0.12)]
gr, gs = gate(ROOM), gate(SEA)
for nm, g_, lv in (('amb_field', 1 - np.clip(gr + gs, 0, 1), -14), ('amb_room', gr, -13), ('sea_amb', gs, -10)):
    x = loop(lib(nm), N); x *= RL * db(-14 + lv) / rms(x); stem['amb'] += x * g_
ML = loop(lib('mus_roman'), N); ML *= RL * db(-20) / rms(ML)
quiet = gate([(n('ran', 23.06) + 0.3, n('But', 24.52) - 0.1), (n('go', 41.92) + 0.2, n('Some', 42.81) - 0.2)], 0.1)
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
