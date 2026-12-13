# rough word timings for stills (replaced by the real voice timings before render)
import json
lines=[(5.0,8.4,"Panic is normal. But what you do next matters more than the scream."),
(8.7,12.8,"Crushing chest pain? Spreading to his arm, neck or jaw? Sweaty, short of breath?"),
(13.1,16.2,"Call emergency services now. Even if he says it's nothing."),
(16.6,19.2,"Sit him on the floor, back supported, knees bent."),
(19.6,22.7,"Not allergic? Give him one adult aspirin to chew slowly."),
(23.1,26.0,"Stay with him. If he stops breathing, start CPR."),
(27.6,29.8,"Save this. You might need it one day.")]
W=[{"w":"NOOOO!","s":3.15,"e":4.85,"line":-1}]
for i,(a,b,t) in enumerate(lines):
    ws=t.split(); d=(b-a)/len(ws)
    for k,w in enumerate(ws): W.append({"w":w,"s":round(a+k*d,3),"e":round(a+(k+1)*d,3),"line":i})
open('web/words.js','w').write('const WORDS='+json.dumps(W)+';\n')
