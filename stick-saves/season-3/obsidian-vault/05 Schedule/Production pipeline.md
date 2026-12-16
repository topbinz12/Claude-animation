---
tags: [season3, production]
---
# Production pipeline (per episode)

1. **Script** ✅ done 16 Dec (`season-3/SCRIPTS.md`, copied into each episode note).
2. **Record** your voice (2 takes). → [[Voice recording guide]]
3. **Ask Claude to build** with prompt 1. → [[Prompts to paste]]
   - Claude re-checks facts on the day, cleans the voice, renders with the stickman engine (`shots.js` + `episode.json`, `finish.sh`), -14 LUFS, captions.
   - Delivers: script, stills, MP4, PACKAGING.md (3 titles, description, pinned comment), 9:16 cover, 16:9 thumbnail. Commit + push.
4. **Check:** 2-second mute test ([[Hook formula]]), length 30-40 s, source on screen, no flashing.
5. **Schedule** in Studio: title, description, cover, **not made for kids**, playlist.
6. **Post day:** pin the comment, cross-post, reply for an hour. → [[Daily routine]]
7. **48 h later:** log numbers in [[Season 3 tracker]].

Build batches: E1-4 (18 Dec) · E5-8 (21 Dec) · E9-12 (24 Dec) · E13-16 (26 Dec). Everything built 3 days before the first S3 post.
