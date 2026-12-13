# Place the lines on the film timeline -> web/words.js (WORDS, LINES, END, TOTAL) and audio/timeline.json
import json
EP = json.load(open('episode.json'))
t, gap = EP.get('vo_at', 3.4), EP.get('gap', .22)
words = [dict(w, line=-1) for w in EP.get('hook_words', [])]
lines = []
def merge(ws):
    out = []
    for w in ws:
        if out and all(c in '.,?!;:' for c in w['w']): out[-1]['w'] += w['w']; out[-1]['e'] = max(out[-1]['e'], w['e'])
        else: out.append(dict(w))
    return out
for i, L in enumerate(EP['lines']):
    L = {'text': L} if isinstance(L, str) else L
    t += L.get('pre', 0)
    lw = merge(json.load(open(f'audio/line_{i:02d}.json'))['words'])
    lead = lw[0]['s'] - .04
    lw = [dict(w, s=w['s'] - lead, e=w['e'] - lead) for w in lw]
    dur = max(w['e'] for w in lw) + .1
    if not L.get('nocap'):
        for w in lw: words.append({'w': w['w'], 's': round(t + w['s'], 3), 'e': round(t + w['e'], 3), 'line': i})
    lines.append([round(t, 3), round(dur, 3), round(t - lead, 3)])
    t += dur + gap
END = round(lines[-1][0] + lines[-1][1] + EP.get('tail', .45), 3)
TOTAL = round(END + EP.get('endcard', 2.6), 3)
json.dump({'lines': lines, 'end': END, 'total': TOTAL}, open('audio/timeline.json', 'w'), indent=1)
open('web/words.js', 'w').write('const WORDS=' + json.dumps(words) + ';\nwindow.WORDS=WORDS;\nwindow.LINES=' + json.dumps(lines) + ';\nwindow.END=' + str(END) + ';window.TOTAL=' + str(TOTAL) + ';\n')
print('lines', lines); print('end', END, 'total', TOTAL)
