# Place the narrator lines on the film timeline, write web/words.js (caption words + shot times)
import json, soundfile as sf
VO_AT, GAP = 5.0, .22
LINES = json.load(open('lines.json'))
ep1 = json.load(open('audio/ep1_words.json'))
EP1_START = {0: 0.0, 6: 23.485}     # where the reused takes start inside Ep 1's vo.wav
EP1_LINE = {0: 0, 6: 7}
def merge(ws):  # glue punctuation tokens onto the word before
    out = []
    for w in ws:
        if out and all(c in '.,?!;:' for c in w['w']): out[-1]['w'] += w['w']; out[-1]['e'] = max(out[-1]['e'], w['e'])
        else: out.append(dict(w))
    return out
words, starts, t = [{'w': 'NOOOO!', 's': 3.15, 'e': 4.85, 'line': -1}], [], VO_AT
extra = {1: .25, 2: .15, 3: .15, 4: .15, 5: .15, 6: .3}   # breathing room before a new shot
for i, text in enumerate(LINES):
    t += extra.get(i, 0)
    dur = sf.info(f'audio/line_{i:02d}.wav').duration
    lead = 0.0
    if i in EP1_START:
        lw = [dict(w, s=w['s'] - EP1_START[i], e=w['e'] - EP1_START[i]) for w in ep1 if w['line'] == EP1_LINE[i]]
        dur = max(w['e'] for w in lw) + .12
    else:
        lw = merge(json.load(open(f'audio/line_{i:02d}.json')))
        lead = lw[0]['s'] - .04
        lw = [dict(w, s=w['s'] - lead, e=w['e'] - lead) for w in lw]
        dur = max(w['e'] for w in lw) + .1
    for w in lw: words.append({'w': w['w'], 's': round(t + w['s'], 3), 'e': round(t + w['e'], 3), 'line': i})
    starts.append((round(t, 3), round(dur, 3), round(t - lead, 3))); t += dur + GAP
S = [s for s, d, a in starts]
end6 = starts[6][0] + starts[6][1]
TIMING = {'s2': 1.6, 's3': 3.0, 's4': 5.0, 's5': 8.6, 's6': S[2] - .2, 's7': S[3] - .2, 's8': S[4] - .2, 's9': S[5] - .2,
          's10': S[6] - .6, 's11': round(end6 + .45, 3)}
TIMING['end'] = round(TIMING['s11'] + 2.6, 3)
json.dump({'lines': starts, 'timing': TIMING}, open('audio/timeline.json', 'w'), indent=1)
open('web/words.js', 'w').write('const WORDS=' + json.dumps(words) + ';\nwindow.WORDS=WORDS;\nwindow.TIMING=' + json.dumps(TIMING) + ';\n')
print(TIMING); print(starts)
