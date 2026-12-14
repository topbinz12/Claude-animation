# Stick Saves: plan to win (14 Dec 2026)

Goal: get @StickSaves paid by YouTube, then add other income on top.
Where we are: 7 subscribers, 6 Shorts. 11 Season 2 Shorts are finished and not posted yet. A 12th (S2E8, now seizures) is being made.

---

## 1. What your channel is telling us

| Short (newest first) | Views | What viewers saw as the cover |
|---|---|---|
| If your teammate collapses | 5 | a random frame from the middle (pads on a chest) |
| If your grandpa's face droops | 8 | a random frame (tiny man in a doorway) |
| If your friend gets stung | 6 | a random frame (small labels) |
| If your dad burns his hand | 1K | the designed cover: screaming face, red burst, "DAD'S HAND!" |
| If your mom is choking | 1K | the designed cover: "MOM'S CHOKING!" |
| If your mom collapses | 1.1K | the designed cover: "MOM?!" |

What this means:

1. **The last 3 Shorts went up without their covers.** The covers were made ("GRANDPA'S FACE!", "TEAMMATE DOWN!" are in the repo) but YouTube is showing random frames. Fix this first. It's free.
2. **Your 1K views weren't a breakout, they were YouTube's test.** YouTube shows every new Short to a small test group, often a few hundred to about a thousand people. If enough of them watch instead of swiping away, it shows the Short to more people. None of the first three got past the test. After that, YouTube gave the next three almost no test at all.
3. **The thing that decides it is the first 1-2 seconds.** Season 1 starts with someone walking in through a door, and the scream comes 3 seconds in. On Shorts, most people swipe within the first second. The emergency has to be on screen in frame 1.
4. **The idea is good.** "If your mom collapses" is something people really search for and share. First aid also pays more per view than most topics. You don't need a new niche. You need stronger openings, the right settings, and a steady posting schedule.

What I couldn't check from here: your private YouTube Studio numbers. vidIQ has no channel connected to it and only 2 credits left, and YouTube is blocked in this workspace. Step 1 below shows you how to get those numbers to me.

---

## 2. YOUR jobs (only you can do these)

### Today (about 30 minutes)
1. **Send me 3 screenshots from YouTube Studio:**
   - Studio → Content → Shorts tab, showing the list with views and dates.
   - Open each Short → Analytics → **Engagement** tab, where it says **"Viewed vs. swiped away"** and **"Average percentage viewed"**. Do this for all 6.
   - Studio → Analytics → **Audience** tab, showing top countries and age.
2. **Check each Short's settings:** Studio → Content → pencil icon on each Short.
   - **Audience:** "Made for kids" turns off comments, notifications and personalised ads, and cuts reach. Answer it honestly. Our scripts are written for teens and adults (CPR, calling 911), which points to "No, it's not made for kids", but it's your legal call. Getting it wrong on purpose can get the channel penalised.
   - **Visibility:** Public.
   - **Restrictions** column: must say "None". Tell me if anything says "Limited" or "Copyright".
3. **Put the real covers on the last 3 Shorts.** In the YouTube app: open the Short → pencil (edit) → thumbnail/cover. If it lets you add an image, use the cover file. If it only lets you pick a frame, tell me and I'll add the cover as a frame inside the video so you can pick it.
   - Teammate: `stick-saves/episodes/06-teammate-aed/ep6-cover-9x16.jpg`
   - Grandpa: `stick-saves/episodes/05-stroke/ep5-cover-9x16.jpg`
   - Friend stung: I'll remake this one if you don't have it.
4. **Fix the channel page** (Studio → Customisation): paste the description from `stick-saves/branding/CHANNEL-BIO.md`, add a banner (I'll make one), and make 3 playlists: "Family emergencies", "Kids & babies", "Myths people believe".

### Every time you post
- **1 Short a day, at the same time** (try 5-7 pm in your viewers' main country). Season 2 gives you 12 days of posts already.
- Paste the title, description and pinned comment from that episode's `PACKAGING.md`. **Set the cover every time.**
- **For the first hour after posting, reply to every comment.** Like it, reply with a question. Early comments push the Short to more people.
- Once a week, answer one good comment with a Short. YouTube has a "reply with a Short" button. I'll make these.
- Post the same video to **TikTok, Instagram Reels and Facebook Reels** too. Facebook pays for Reels views. TikTok pays for videos over 1 minute, and I'll make 60-second cuts for that.

### Never
- Don't buy views or subscribers, or use "sub for sub". It kills reach and can get you thrown out of the Partner Program.
- Don't upload the same video twice, or re-upload old ones.
- Don't post 3 at once. One a day beats a pile on one day.

---

## 3. MY jobs (what I build, and the skill/tool for each)

| # | What | Why | How |
|---|---|---|---|
| 1 | **Hook rule for every video:** the emergency is on screen in frame 1, with a big question in the first second ("HE JUST DROPPED. WHAT DO YOU DO?"), and the voice starts by 1.5 s instead of 3 s | the swipe-away rate decides everything | stickman engine, `shots.js` + `episode.json` |
| 2 | Add those first-second hooks to the **11 finished Season 2 Shorts** before you post them (about 10 min each to re-render) | they open with 3 s of action and no words | same engine, re-render with `finish.sh` |
| 3 | **S2E8 seizure**: built with the new hook rule from the start | the swap you asked for | stickman engine + NHS / Red Cross fact-check |
| 4 | **Long video #1: "12 emergencies everyone should know"** (about 10 min, 16:9, chapters, quiz breaks) from Season 1 + 2 | Shorts views don't count toward watch hours. Long videos earn watch hours and much higher pay per view. | ffmpeg + new linking scenes |
| 5 | **60-second TikTok cuts** (2 emergencies per video) | TikTok only pays for videos over 1 minute | ffmpeg |
| 6 | Banner, profile picture refresh, playlist covers | the channel page turns visitors into subscribers | cover engine (`thumbs.js`) |
| 7 | **"Reply with a Short"** episodes from real comments | comments are the strongest signal; people come back to see their answer | stickman engine |
| 8 | Weekly report: which Shorts won, which to copy, which to drop | decide by numbers, not guesses | your screenshots (or vidIQ once connected + credits) |
| 9 | **Season 3 "Stick Family"**: the same family every episode (Mom, Dad, Grandpa, big sister, little brother), each with a personality, and a small running story | people subscribe to characters, not topics. This keeps the variety rules: new places, hooks and music each time, same family. | content-strategy skill (topic scoring below) + stickman engine |
| 10 | Free **"Family Emergency Cheat Sheet"** printable PDF, then a paid version | the first income that doesn't wait for YouTube | pdf skill |

---

## 4. The rules for every video from now on (added to the master prompt)

1. **Frame 1 = the emergency.** No walking in, no build-up. A person in trouble and a scared face, filling the screen.
2. **Second 1 = the question.** Big top-of-screen text: "SHE CAN'T BREATHE. WHAT DO YOU DO?"
3. **The voice starts by 1.5 s.** The scream (when used) is short, under 1 s, under the text.
4. **25-35 s long.** Cut any line that isn't a step.
5. **Loop ending:** the last line leads back into the first frame, so people watch it twice. Replays count.
6. **One comment question at the end** that people will want to answer ("Heat or ice: which did you pick?").
7. **"Your ___" framing:** your mom, your brother, your kid. Every view so far came from Mom/Dad.
8. **Cover = a big scared face + 1-3 words + a red burst.** That's the cover style that got views. Rotate colours and insets, but keep the face huge.
9. Facts are still checked against NHS / Red Cross / AHA on render day. Nothing graphic. The disclaimer and emergency numbers stay.
10. **No flashing or strobe effects** in seizure or epilepsy episodes (viewer safety).

---

## 5. What to make next (scored)

Scored 1-10 on: how many people it scares/relates to (40%), how well it fits our stickman format (30%), how much people search for it (20%), how easy it is to fact-check and animate (10%).

| Topic | Relate | Fit | Search | Easy | Score | Notes |
|---|---|---|---|---|---|---|
| Choking: your kid / your dog | 10 | 9 | 9 | 9 | **9.4** | proven winner (mom choking = 1K) |
| CPR on your dad (hands-only) | 10 | 9 | 9 | 8 | **9.3** | proven (mom collapses = 1.1K) |
| Seizure: never put anything in their mouth | 8 | 9 | 8 | 9 | **8.4** | S2E8, myth people believe |
| Panic attack: help your friend breathe | 9 | 8 | 8 | 8 | **8.4** | teens share this a lot |
| Nosebleed: don't tilt the head back | 9 | 7 | 9 | 7 | **8.2** | huge myth; needs a cartoon-safe way to show it |
| Allergic reaction at a party | 8 | 9 | 7 | 8 | **8.1** | |
| Kid swallows a button battery | 8 | 8 | 7 | 8 | **7.8** | parents share it |
| Heatstroke at a festival | 7 | 9 | 7 | 8 | **7.6** | post in summer |
| Fireworks burn (post 31 Dec) | 7 | 9 | 6 | 8 | **7.4** | timely: post ~28 Dec |
| Car sinking / lightning / riptide | 9 | 8 | 8 | 5 | **8.1** | huge "what would you do" views; needs us to add RNLI / US weather service as sources (your OK) |

Mix each week: **4 searchable** ("If your ___, do this"), **2 shareable** (myths, "most people get this wrong", quizzes), **1 experiment** (a new format, a reply-to-comment Short, or a strange scenario).

---

## 6. How the money works (honest numbers)

YouTube Partner Program. These are the rules as I know them; confirm on YouTube Help → "YouTube Partner Program overview & eligibility".

| Level | Needs | You get |
|---|---|---|
| Step 1 | 500 subs + 3 uploads in 90 days + (3,000 watch hours in 12 months OR 3M Shorts views in 90 days) | memberships, Super Thanks, Shopping |
| Step 2 (ad money) | 1,000 subs + (4,000 long-video watch hours in 12 months OR 10M Shorts views in 90 days) | a share of ads on Shorts and long videos |

- Shorts pay very little: cents per 1,000 views. Shorts are for **finding viewers and subscribers**.
- Long videos are where **the ad money is**. Health and safety content often pays several dollars per 1,000 views. That's why job #4 matters: 10-minute compilations get you to the 4,000 hours faster than 10M Shorts views do.
- Money that doesn't wait for YouTube:
  1. **Printable cheat-sheet PDF** (free first to build trust, then $3-5).
  2. **Facebook Reels** pays for views; **TikTok** pays for videos over 1 minute.
  3. **First-aid kit affiliate links** in long-video descriptions.
  4. **Sponsors** at around 10K subs: first-aid kit brands, CPR course companies, safety apps.

---

## 7. Timeline

| When | Target | What happens |
|---|---|---|
| Week 1 | settings fixed, covers on, 7 posts | you: section 2. Me: hooks on the 11 finished Shorts, S2E8, banner |
| Weeks 2-3 | 1 post a day, long video #1 live | find which 2-3 Shorts get >70% "viewed" and make more like those |
| Month 2 | 100+ subs, 1 long video a month, TikTok/Reels running | Season 3 "Stick Family" starts; reply-to-comment Shorts |
| Month 3-6 | 500 subs → Step 1; then 1,000 subs + 4,000 hours → ad money | more long videos, cheat-sheet PDF, first sponsor emails |

I can't promise views. The targets above are goals, not guarantees. Each week we read the numbers and change what isn't working.

### The weekly scorecard (fill from Studio, send me a screenshot)
| Number | Good | Bad → what we change |
|---|---|---|
| Viewed vs swiped away | 70%+ | under 60% → fix the first 2 seconds |
| Average % viewed | 80%+ (over 100% means people rewatch) | under 70% → shorter, faster |
| Subs per 1,000 views | 3+ | under 1 → stronger family characters + a "follow for part 2" ending |
| Comments per 1,000 views | 5+ | under 2 → better end question, reply faster |
