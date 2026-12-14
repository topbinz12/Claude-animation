# Writes PACKAGING.md for the compilation, with the chapter list from chapters.txt (made by build.py)
import os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
ch = open('chapters.txt').read().strip()
total = open('build/total.txt').read().strip() if os.path.exists('build/total.txt') else '?'
open('PACKAGING.md', 'w').write(f"""# Long video #1: 12 Emergencies

Files: `twelve-emergencies.mp4` (1920x1080, 30 fps, {total}), `thumbnail-16x9.jpg` (1280x720).
Rebuild: `node cards.js && python3 make_audio.py && python3 build.py && node thumb.js && python3 packaging.py`.

## Titles
Main: 12 Emergencies Everyone Should Know How to Handle (30 Seconds Each)

Backups:
- Could You Save Them? 12 First-Aid Emergencies, Explained Simply
- 12 Life-Saving First Aid Moves Everyone Should Know

## Description
Choking baby, heart attack, seizure, clothes on fire. Twelve emergencies, 30 seconds each. Watch once and you'll know what to do in every one.

🖨️ Free printable first-aid cheat sheet for your fridge: [PASTE FREE CHEAT SHEET LINK]

Chapters:
{ch}

⚠️ This is not medical training. Take a certified first-aid course to learn it properly.
Emergency: 911 (US) · 999 (UK) · 112 (EU)

Sources: NHS (Heart attack; Asthma; Fainting; Low blood sugar; Eye injuries; Poisoning; Seizures; Burns and scalds; Hypothermia; Head injury and concussion; Sprains and strains), British Red Cross (Heart attack; Diabetic emergency; Choking baby; Poisoning; Seizures; Burns; Hypothermia; Head injury; Strains and sprains), American Heart Association (Warning signs of a heart attack), American Red Cross (Infant choking; Stop, drop and roll). Checked 13 and 14 Dec 2026.

#firstaid #lifehacks #emergency #animation #stickman

## Pinned comment
Which one would you have got wrong? Be honest 👇 (Free printable cheat sheet: [PASTE LINK])

## Upload settings
- Audience: not made for kids (it's aimed at parents and teens; "made for kids" turns off comments and the notification bell).
- Category: Education. Language: English.
- End screen (last 12 s, the outro card): "Subscribe" + "Best for viewer" video.
- Cards: none needed. Chapters show automatically from the description (first one is 0:00).
- Post it 2 to 3 days after the last S2 Short goes up, so the Shorts can feed viewers into it. Add it to a playlist called "First Aid in 30 Seconds" with all the Shorts.

## Notes
- Over 8 minutes, so YouTube allows mid-roll ads once the channel is in the Partner Program. Leave mid-rolls on automatic placement; chapter breaks are natural spots.
- Each Short is cut just before its end card so the chapters flow; the hook banner stays in.
- Every step on the panels and recap cards comes from the checked Shorts. Ice time: "ten minutes max" fits both the British Red Cross (no more than 10) and the NHS (up to 20).
- In a long video the description link IS clickable, unlike in Shorts. Put the free cheat sheet link there and in the pinned comment.
- Chapter order puts the most-clicked fear first (choking baby), then heart attack and seizure, so the strongest three are in the first 2 minutes.
""")
print(open('PACKAGING.md').read()[:400])
