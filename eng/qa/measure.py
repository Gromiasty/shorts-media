#!/usr/bin/env python3
"""Measurement helper for docs/shorts-wyniki.md (read-only; filling numbers stays a manual step, from Buffer / Studio).
  python3 eng/qa/measure.py pending [--today 2026-12-21]    which films are older than 48 h and still have "do wpisania" fields
  python3 eng/qa/measure.py median [--last 10] [--from 20]   median of YouTube views over the last N numbered films (or from film #from),
                                                              compared with the median of the N films before them
Rule from the guidelines: the recipe changes only after a median of 8-10 films, never after one."""
import re, sys, statistics, datetime


def rows(path):
    sec = open(path, encoding='utf-8').read().split('## YouTube')[1].split('\n## ')[0]
    for l in sec.splitlines():
        m = re.match(r'\|\s*#(\d+)\s+([^|]*)\|\s*(\d+)\.(\d+)\s*\|([^|]*)\|([^|]*)\|', l)
        if m: yield int(m.group(1)), m.group(2).strip()[:40], int(m.group(3)), int(m.group(4)), l


def views(cell):
    m = re.match(r'\s*([\d ]+\d)', cell.replace('\u00a0', ' '))
    return int(m.group(1).replace(' ', '')) if m else None


def main(a):
    opt = lambda f, d=None: a[a.index(f) + 1] if f in a else d
    path = opt('--file', 'docs/shorts-wyniki.md')
    if not a or a[0] not in ('pending', 'median'): print(__doc__); return 2
    R = list(rows(path))
    if a[0] == 'pending':
        today = datetime.date.fromisoformat(opt('--today', datetime.date.today().isoformat())); n = 0
        for no, name, d, mo, line in R:
            pub = datetime.date(today.year if mo <= today.month else today.year - 1, mo, d)
            if (today - pub).days >= 2 and 'do wpisania' in line:
                n += 1; print(f'#{no} {name} (publikacja {d}.{mo:02d}, {(today - pub).days} dni): ' + ', '.join(sorted(set(re.findall(r'do wpisania[^|]*?(?=\s*\||$)', line)))[:1]))
        print(f'{n} filmów czeka na wpisanie liczb'); return 0
    last = int(opt('--last', 10)); frm = opt('--from')
    V = [(no, views(l.split('|')[4])) for no, _, _, _, l in R]; V = [(n, v) for n, v in V if v]
    cur = [v for n, v in V if (n >= int(frm) if frm else True)][-last:] if not frm else [v for n, v in V if n >= int(frm)]
    prev = [v for n, v in V][-(len(cur) + last):-len(cur)] if not frm else [v for n, v in V if n < int(frm)][-last:]
    if len(cur) < 8: print(f'UWAGA: tylko {len(cur)} filmów w próbie; wnioski o recepturze dopiero od 8-10')
    med = lambda x: statistics.median(x) if x else float('nan')
    print(f'mediana wyświetleń YT: {med(cur):.0f} (n={len(cur)}); poprzednie {len(prev)}: {med(prev):.0f}; zmiana {100 * (med(cur) / med(prev) - 1):+.0f}%' if prev else f'mediana: {med(cur):.0f} (n={len(cur)}), brak okresu porównawczego')
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
