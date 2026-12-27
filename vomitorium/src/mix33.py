"""#33 stems: lek, com (comedic), act (action), mus, amb. SFX RMS = lektor -14 dB, music -20 dB, ducking SFX -6 / music -5 under the voice. Library first, proc whooshes on the cuts."""
import json, os, subprocess, sys
import numpy as np, soundfile as sf
sys.path.insert(0, '/home/user/shorts-media/tools'); import sfx_proc
SR = 48000; A = '/root/w33/audio'; LIB = '/home/user/shorts-media/sfx'
WD = json.load(open('/root/w33/scene/words.json'))['words']; DUR = 53.9; N = int(DUR * SR)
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
SFX = [  # (time, library name, stem, dB, max length)
 (0.0, 'burp_big', 'com', 4, 1.1), (0.05, 'squelch', 'com', -2, 0.6), (0.1, 'yay_small', 'com', -2, 0.9), (0.35, 'pop', 'com', -4, None), (0.55, 'pop', 'com', -5, None), (0.75, 'boing', 'com', -4, None),
 (1.3, 'tweet', 'com', -3, 0.8), (1.45, 'tok', 'com', -3, None), (1.75, 'tok', 'com', -4, None), (2.2, 'ding', 'com', -4, None),
 (w('purpose'), 'stamp', 'com', 1, None), (w('purpose') + 0.2, 'crowd_ooh', 'com', -4, 0.8), (T0('After'), 'burp_small', 'com', 2, 0.42), (T0('After') + 0.42, 'burp_small', 'com', 1, 0.42), (T0('After') + 0.84, 'burp_small', 'com', 2, 0.42),
 (w('Romans'), 'chatter', 'act', -2, 1.4), (w('named'), 'huh', 'com', -3, None), (w('that'), 'pop', 'com', -4, None), (w('vomitorium'), 'thud', 'act', 2, None), (w('vomitorium') + 0.05, 'wood_rattle', 'act', -2, 0.6), (w('vomitorium') + 0.3, 'gasp', 'com', -4, 0.6),
 (w('no'), 'bonk', 'com', -2, None), (w('room'), 'grumble', 'com', -1, 0.6), (w('throwing'), 'yuck', 'com', 1, 0.8), (w('myth'), 'stamp', 'com', 1, None), (w('senator'), 'gasp', 'com', -3, 0.5), (w('Wrong'), 'stamp', 'com', 0, None), (w('bucket') + 0.1, 'clack', 'act', 0, None), (w('bucket') + 0.25, 'crickets', 'com', -5, 0.5),
 (w('fifty', 2) - 0.2, 'chatter', 'act', 1, 2.6), (w('people', 2), 'crowd_ooh', 'com', -4, 0.8), (w('through'), 'heave', 'act', 0, 0.9), (w('single'), 'squeak', 'com', 0, None), (w('door'), 'bonk', 'com', 0, None), (w('still'), 'yawn', 'com', -1, 1.0), (w('today'), 'stamp', 'com', -1, None),
 (w('do'), 'bubble', 'com', 1, 1.0), (w('empty'), 'burp_small', 'com', -4, 0.4), (w('stadium') - 0.1, 'squeak', 'com', -3, None), (w('minutes') - 0.15, 'tick', 'act', 0, None), (w('minutes') + 0.05, 'tick', 'act', 0, None), (w('minutes') + 0.25, 'tick', 'act', 0, None), (w('minutes') + 0.1, 'ding', 'com', -3, None),
 (w('ticket') - 0.05, 'ding', 'com', 0, None), (w('ticket') + 0.05, 'pop', 'com', -2, None), (w('broken') + 0.08, 'crash_pots', 'act', 2, 0.9), (w('pot') + 0.1, 'huh', 'com', -4, None), (w('With', 2), 'wind_tumble', 'act', -3, 0.5), (w('number') - 0.02, 'ding', 'com', 0, None), (w('number') + 0.1, 'yay_small', 'com', -4, 0.6),
 (w('trick') - 0.08, 'ding', 'com', 0, None), (w('split') - 0.05, 'snap', 'com', 1, None), (w('split'), 'march', 'act', 1, 1.6), (w('crowd', 2), 'chatter', 'act', -3, 0.9),
 *[(T0('Eighty') + 0.15 + i * 0.09, 'tok', 'com', -5, None) for i in range(11)], (w('arches') + 0.45, 'yay_small', 'com', -3, 0.6), *[(w('Seventy-six') + 0.1 + i * 0.28, 'stamp', 'com', -1, None) for i in range(3)], (w('numbered'), 'ding', 'com', -3, None),
 (w('number', 2), 'slide_whoosh', 'act', -3, 0.4), (w('arch'), 'clack', 'com', 1, None), (w('arch') + 0.05, 'ding', 'com', -1, None), (w('leads'), 'march', 'act', 0, 1.3), (w('stairs') , 'tok', 'com', -2, None), (w('stairs') + 0.15, 'tok', 'com', -3, None), (w('end'), 'march', 'act', -1, 1.6), (w('tunnel'), 'pop', 'com', 0, None),
 (w('vomitorium', 2), 'pop', 'com', 0, None), (w('vomitorium', 2) + 0.1, 'crowd_ooh', 'com', 0, 1.0), (w('vomitorium', 2) - 0.3, 'chatter', 'act', 0, 1.3), (w('Senators'), 'fanfare_tiny', 'com', 0, 0.9), (w('front'), 'clap', 'com', -4, 0.6), (w('people', 3), 'march', 'act', 0, 1.1), (w('top'), 'whistle', 'com', -4, 0.5), (w('Hope') + 0.1, 'heave', 'act', 0, 0.8), (w('stairs', 3), 'stamp', 'com', -1, None), (w('stairs', 3) + 0.25, 'ouch_hop', 'com', -3, 0.6),
 (T0("Show's"), 'crowd_cheer', 'act', 3, 1.3), (w('over') + 0.05, 'clap', 'com', -3, 0.6), (w('turns'), 'slide_whoosh', 'act', 1, 0.5), (w('around') + 0.05, 'squeak', 'com', -3, None), (w('and', 3), 'gasp', 'com', -5, 0.4),
 (T0('Out') + 0.04, 'burp_big', 'com', 5, 1.1), (T0('Out') + 0.06, 'boom_slow', 'act', 3, 1.0), (T0('Out') + 0.1, 'gallop', 'act', 1, 1.4), (w('minutes', 2), 'crowd_cheer', 'act', 0, 0.9),
 (w('Roman'), 'fanfare_tiny', 'com', -1, 0.9), (w('engineers'), 'ding', 'com', -4, None), (w('Masters'), 'chatter', 'act', -3, 1.2), (w('crowd', 3), 'crowd_ooh', 'com', -1, 0.8), (w('control'), 'stamp', 'com', 0, None),
 (w('stadium', 2) - 0.2, 'crowd_cheer', 'act', 1, 1.6), (w('still', 2), 'whistle', 'com', -3, 0.5), (w('leave'), 'march', 'act', -2, 1.2), (w('game'), 'crowd_aww', 'com', -2, 0.7), (w('remember') - 0.05, 'bubble', 'com', 1, 1.0), (w('remember') + 0.35, 'creak_puff', 'com', 1, 0.9)]
SFX = [(t, 'tok' if f == 'tock' else f, *r) for t, f, *r in SFX]
for t, f, st, d, ln in SFX:
    x = lib(f)
    if ln: x = x[:int(ln * SR)].copy(); x = fade(x, 0.02, 0.15)
    put(st, x, t, d)
# whooshes on the cuts that start with a whip
cuts = [1.25, w('On'), w('The'), w('And'), w('Sorry'), w('But'), w("They'd"), w('So'), w('It', 2), w('With', 2), w("Here's"), w('Eighty'), w('Your', 2), w('Your', 4), w("That's", 2), w('Poor'), w("Show's"), w('Out'), w('Roman'), w('Your', 7), w('So', 2), w('remember')]
ev = [{'t': c - 0.3, 'type': 'whoosh', 'gain': 0.5, 'd': 0.4} for c in cuts]
ev[0]['t'] = 0.95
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
ROOM = [(w('And') - 0.1, w('But') - 0.1)]; SEA = [(0, 0.01)]
gr, gs = gate(ROOM), gate(SEA)
for nm, g_, lv in (('amb_yard', 1 - np.clip(gr + gs, 0, 1), -14), ('amb_room', gr, -13), ('sea_amb', gs, -10)):
    x = loop(lib(nm), N); x *= RL * db(-14 + lv) / rms(x); stem['amb'] += x * g_
ML = loop(lib('mus_roman'), N); ML *= RL * db(-20) / rms(ML)
quiet = gate([(w('around') + 0.3, w('Out') - 0.12), (w('bucket') + 0.2, w('But') - 0.1)], 0.1)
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
