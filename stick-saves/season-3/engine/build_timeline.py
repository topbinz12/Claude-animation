# Place the voice lines on the film timeline -> web/words.js (WORDS, LINES, END, TOTAL) + audio/timeline.json
# Season 3: voice by ~1 s (frame 1 = emergency + question banner), no end card, tight tail so the last line loops into line 1.
# episode.json: vo_at (first line start), gap (between lines), lines[i] = str or {text, pre (extra pause before), nocap}, tail
import json
EP = json.load(open('episode.json'))
t, gap = EP.get('vo_at', 1.0), EP.get('gap', .3)
words, lines = [], []
NO = EP.get('nooo')   # [start, length]: the viewer-friend screams NOOOO! right after the 1 s hook; the voice waits for it
if NO: t += NO[1]; words.append({'w': 'NOOOO!', 's': round(NO[0] + .1, 3), 'e': round(NO[0] + NO[1] - .2, 3), 'line': -1})
def merge(ws):
    out = []
    for w in ws:
        if out and all(c in '.,?!;:…"' for c in w['w']): out[-1]['w'] += w['w']; out[-1]['e'] = max(out[-1]['e'], w['e'])
        else: out.append(dict(w))
    return out
for i, L in enumerate(EP['lines']):
    L = {'text': L} if isinstance(L, str) else L
    t += L.get('pre', 0)
    lw = merge(json.load(open(f'audio/line_{i:02d}.json'))['words'])
    lead = lw[0]['s'] - .04
    lw = [dict(w, s=w['s'] - lead, e=w['e'] - lead) for w in lw]
    dur = max(w['e'] for w in lw) + .08
    if not L.get('nocap'):
        for w in lw: words.append({'w': w['w'], 's': round(t + w['s'], 3), 'e': round(t + w['e'], 3), 'line': i})
    lines.append([round(t, 3), round(dur, 3), round(t - lead, 3)])
    t += dur + gap
END = round(lines[-1][0] + lines[-1][1] + EP.get('tail', .12), 3)
TOTAL = END
json.dump({'lines': lines, 'end': END, 'total': TOTAL}, open('audio/timeline.json', 'w'), indent=1)
open('web/words.js', 'w').write('const WORDS=' + json.dumps(words) + ';\nwindow.WORDS=WORDS;\nwindow.NOOO=' + json.dumps(NO) + ';\nwindow.LINES=' + json.dumps(lines) + ';\nwindow.END=' + str(END) + ';window.TOTAL=' + str(TOTAL) + ';\n')
print('lines', [l[0] for l in lines]); print('end', END)
