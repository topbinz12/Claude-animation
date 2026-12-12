# topbinz12 video studio

My animation skills setup, videos and templates.

## Install the skills as plugins (Claude Code)
```
/plugin marketplace add topbinz12/Claude-animation
/plugin install animation-skills@topbinz-video-studio
```
18 plugins with 64 skills, one per repo with skills from the "25 GitHub repos for animated videos" doc. The full list is in `.claude-plugin/marketplace.json`.

## Files
- `prompts-and-docs.zip`: master prompts, the skills menu (ANIMATION-SKILLS.md), the style ranking page and `restore-skills.sh` (installs all 29 repos and 61 skills without plugins)
- `film-if-someone-collapses-source.zip`, `film-stop-eating-source.zip`: full source of both films
- `if-someone-collapses.mp4`, `what-if-you-stopped-eating.mp4`: the finished videos
- `all-styles-from-repo.jpg`: the 10 code-rendered styles, tested from this repo

## Stick Saves (first-aid Shorts series)
Every episode is "If someone collapses" with a new emergency: same narrator (Kokoro `af_heart`), scream, cast, art, music and story shape.
- Episode 1: `if-someone-collapses.mp4` (source: `film-if-someone-collapses-source.zip`)
- Episode 2: `if-mom-is-choking.mp4` (source: `film-if-mom-is-choking-source.zip`, which also holds the series engine and tools; build with `stick-saves/tools/make_episode.sh stick-saves/episodes/ep02-mom-choking`). Titles, description, sources and pinned comment are in the episode's `PACKAGING.md`.
