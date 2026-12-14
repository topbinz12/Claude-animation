# Builds the 16:9 compilation: intro, 12 x (title card + panel with the Short), recap, outro.
# Every segment is a whole number of frames; audio is built as exact-length PCM and muxed once, so A/V never drifts.
# Run: python3 build.py  ->  twelve-emergencies.mp4 + chapters.txt
import json, os, subprocess as sp
HERE = os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE)
S2 = os.path.normpath(os.path.join(HERE, '../../season-2'))
FPS, SR = 30, 48000
C = json.load(open('chapters.json')); D = json.load(open('audio/durs.json'))
os.makedirs('build', exist_ok=True)

def run(*a): sp.run(a, check=True, stdout=sp.DEVNULL, stderr=sp.PIPE)

def short_info(ep):
    d = os.path.join(S2, ep); mp4 = [f for f in os.listdir(d) if f.endswith('.mp4')][0]
    if ep.startswith('01'):
        end = json.loads(open(os.path.join(d, 'src/web/words.js')).read().split('window.TIMING=')[1].rstrip(';\n'))['s11']
    else:
        end = json.load(open(os.path.join(d, 'audio/timeline.json')))['end']
    return os.path.join(d, mp4), end

ENC = ['-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', str(FPS), '-an']

def card(name, dur):
    """Still card with a slow push-in; its own wav, padded/cut to the frame-exact length."""
    n = round(dur * FPS); out = f'build/{name}.mp4'
    z = f"zoompan=z='1+0.035*on/{n}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={n}:s=1920x1080:fps={FPS}"
    run('ffmpeg', '-y', '-loop', '1', '-i', f'cards/{name}.png', '-vf', f'scale=3840:2160,{z},fade=in:0:6',
        '-frames:v', str(n), *ENC, out)
    run('ffmpeg', '-y', '-i', f'audio/{name}.wav', '-af', f'aresample={SR},apad', '-ac', '2',
        '-t', f'{n / FPS:.6f}', '-c:a', 'pcm_s16le', f'build/{name}.wav')
    return n

def panel(i, ep):
    """Panel PNG with the Short (cut before its end card) at 608x1080, x=656."""
    mp4, end = short_info(ep); n = round(end * FPS); out = f'build/panel_{i:02d}.mp4'
    fc = (f'[1:v]trim=0:{n / FPS:.6f},setpts=PTS-STARTPTS,scale=608:1080,fps={FPS}[s];'
          f'[0:v][s]overlay=656:0:shortest=1,fade=in:0:4,fade=out:{n - 5}:5[v]')
    run('ffmpeg', '-y', '-loop', '1', '-framerate', str(FPS), '-i', f'cards/panel_{i:02d}.png', '-i', mp4,
        '-filter_complex', fc, '-map', '[v]', '-frames:v', str(n), *ENC, out)
    run('ffmpeg', '-y', '-i', mp4, '-vn', '-af', f'aresample={SR},atrim=0:{n / FPS:.6f},afade=t=out:st={n / FPS - .2:.3f}:d=0.2,apad',
        '-ac', '2', '-t', f'{n / FPS:.6f}', '-c:a', 'pcm_s16le', f'build/panel_{i:02d}.wav')
    return n

segs = []; marks = []; t = 0
def add(name, n, label=None):
    global t
    if label: marks.append((t, label))
    segs.append(name); t += n

add('intro', card('intro', D['intro']), 'Intro: 12 emergencies')
for i, ch in enumerate(C['chapters']):
    add(f'title_{i:02d}', card(f'title_{i:02d}', D[f'title_{i:02d}']), f'{i + 1}. {ch["title"]}')
    add(f'panel_{i:02d}', panel(i, ch['ep']))
    print('chapter', i + 1, ch['title'], flush=True)
add('recap_intro', card('recap_intro', D['recap_intro']), 'Quick recap: all 12')
for i in range(12): add(f'recap_{i:02d}', card(f'recap_{i:02d}', D[f'recap_{i:02d}']))
add('outro', card('outro', D['outro']), 'Free cheat sheet')

open('build/v.txt', 'w').write(''.join(f"file '{s}.mp4'\n" for s in segs))
open('build/a.txt', 'w').write(''.join(f"file '{s}.wav'\n" for s in segs))
run('ffmpeg', '-y', '-f', 'concat', '-safe', '0', '-i', 'build/v.txt', '-c', 'copy', 'build/video.mp4')
run('ffmpeg', '-y', '-f', 'concat', '-safe', '0', '-i', 'build/a.txt', '-c', 'copy', 'build/audio.wav')
# two-pass loudnorm to -14 LUFS / -1 dBTP
r = sp.run(['ffmpeg', '-i', 'build/audio.wav', '-af', 'loudnorm=I=-14:TP=-1:LRA=11:print_format=json', '-f', 'null', '-'],
           stderr=sp.PIPE, text=True).stderr
m = json.loads(r[r.rindex('{'):r.rindex('}') + 1])
ln = (f"loudnorm=I=-14:TP=-1:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
      f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true,aresample={SR}")
run('ffmpeg', '-y', '-i', 'build/video.mp4', '-i', 'build/audio.wav', '-af', ln, '-map', '0:v', '-map', '1:a',
    '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-shortest', 'twelve-emergencies.mp4')

def ts(f):
    s = int(f / FPS); return f'{s // 60}:{s % 60:02d}'
open('chapters.txt', 'w').write(''.join(f'{ts(f)} {l}\n' for f, l in marks))
open('build/total.txt', 'w').write(f'{ts(t)}')
print(open('chapters.txt').read()); print('total', ts(t), t / FPS)
