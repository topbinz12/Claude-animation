# Sell the Family Emergency Cheat Sheet

This is the fastest real money: it can sell today, long before YouTube ad money is possible.

**Step-by-step beginner guide (with follow-up emails, Pinterest and the offer): `SELLING-GUIDE.md`.**

## What's in `out/`
| File | Use |
|---|---|
| `stick-saves-emergency-cheat-sheet-US-letter.pdf` + `-A4.pdf` | **The paid product** (4 pages, 17 emergencies, fill-in fridge page). Sell both files together. |
| `stick-saves-emergency-cheat-sheet-FREE-US-letter.pdf` + `-FREE-A4.pdf` | **Free 1-page version** (the 4 life-savers). Give it away to collect emails and point people to the paid one. |
| `listing-main-2000x1600.jpg` | Etsy / Payhip main photo |
| `gumroad-cover-1280x720.jpg` | Gumroad cover |
| `thumbnail-1000x1000.jpg` | Square thumbnail (Gumroad, Payhip) |
| `preview-full-p1..p4.png`, `preview-free-p1.png` | Extra listing photos: one per page |

## Price
- **Paid: $5.** Most printable checklists on Etsy sell for $3 to $9. $5 is an easy yes.
- **Free version: $0** (or "pay what you want, $0+" on Gumroad). Buyers must type an email to get it, so you build a list you own.

## Where to sell (do these in order)
1. **Gumroad or Payhip** (about 15 minutes, no upfront cost). This is the link for your channel. Make 2 products: the free one and the $5 one.
2. **Etsy** (about 30 minutes; $0.20 per listing). Etsy shoppers search for "first aid printable", so it sells even while the channel is small.

Fees change, so check each site's fee page before you list. Roughly: Gumroad takes about 10% plus a small fixed fee per sale; Payhip's free plan takes 5%; Etsy charges $0.20 to list, plus about 6.5% per sale and a payment-processing fee.

## Your steps (only you can open the accounts)
1. Sign up at gumroad.com (or payhip.com). Connect your bank or PayPal for payouts.
2. New product → Digital product → name: **Family Emergency Cheat Sheet (Printable)** → price $5 → upload both paid PDFs → cover + thumbnail from `out/` → paste the description below → Publish.
3. New product → **Free First-Aid Cheat Sheet: The 4 Life-Savers** → price $0+ → upload both FREE PDFs → Publish.
4. Copy the free product's link. Add it to YouTube: **Studio → Customization → Profile → Links**, titled "Free first-aid cheat sheet 🖨️". Links in a Shorts description aren't clickable, but channel links are.
5. Etsy: open a shop → **Add a listing** → type: Digital → upload the 2 paid PDFs → photos: main image, then p1 to p4 previews → paste the Etsy title, description and 13 tags below → $5 → Publish.
6. Send me the store link. I'll rebuild the free PDF so its "Get all 17" button shows your real link: `node build.js "your-link-here"`.

## Copy to paste

**Gumroad / Payhip title:** Family Emergency Cheat Sheet (Printable)

**Etsy title:** First Aid Cheat Sheet Printable | Family Emergency Fridge Guide | CPR, Choking, Stroke, Seizure | US Letter + A4 PDF

**Description:**
When something goes wrong at home, nobody remembers what to do. This cheat sheet tells you, in plain words, with simple stickman pictures.

17 emergencies, each on its own colour-coded card:
CPR · choking (adult or child) · choking baby · stroke (FAST) · heart attack · severe allergic reaction · heavy bleeding · seizure · burns · asthma attack · fainting · head injury · low blood sugar · swallowed poison · chemical in the eye · hypothermia · sprained ankle

✓ Big emergency numbers on page 1 (911 US · 999 UK · 112 EU)
✓ A fill-in fridge page: your address, nearest hospital, doctor, allergies, medicines and emergency contacts. Great for babysitters, grandparents and nannies.
✓ Every step checked against the NHS, British Red Cross, American Heart Association and American Red Cross (December 2026). Each card names its source.
✓ US Letter and A4 PDFs, ready to print at home

From the Stick Saves channel on YouTube: 30-second stickman first-aid videos.

This is a digital download; nothing is shipped. It is a reminder, not training or medical advice. In an emergency, call your local emergency number and follow the call handler. Take a certified first-aid course to learn first aid properly.

**Etsy tags (13):** first aid printable · emergency checklist · first aid poster · cpr guide · choking poster · family emergency · fridge printable · babysitter info · emergency contacts · stroke fast · new parent gift · home safety · seizure first aid

## Point the channel at it
- Channel bio, add this line: `🖨️ Free first-aid cheat sheet for your fridge: link below.`
- Every Short's description now has a "free printable" line (added to all 12 Season 2 PACKAGING.md files).
- Every 3rd Short's pinned comment: `Want this on your fridge? The free printable cheat sheet is in my channel links 🖨️`
- Don't spam it: one mention per video, in the description or the pinned comment, not both.

## Honest numbers
At today's views (around 1,000 per good Short), expect a few free downloads a week and the odd sale. Etsy search will likely bring the first sales. Each Short that takes off multiplies both. That's why the hooks and the daily posting in GROWTH-PLAN.md still matter most.

## Rebuild after an edit
`node build.js [store-link]` (writes the 4 PDFs and previews), then `node listing.js` (listing images). Card text lives in `content.js`, icons in `icons.js`, layout in `sheet.html`.

## Fact notes
- Each card's steps come from the matching episode's checked description, except: adult choking (British Red Cross "Choking", read 14 Dec 2026), severe allergic reaction (NHS "Anaphylaxis", read 14 Dec 2026; its page review date of 21 Jun 2026 has passed, so check it again before version 2), heavy bleeding (British Red Cross "Bleeding heavily", read 14 Dec 2026).
- CPR comes from the Season 1 AED episode (American Heart Association, NHS, British Red Cross).
- The US poison-help number couldn't be checked (those sites are blocked in this environment), so it is a fill-in line rather than printed.
