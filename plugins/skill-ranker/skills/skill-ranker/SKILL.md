---
name: skill-ranker
description: Rank the user's installed Claude Code skills and plugins by how often they are actually used, how popular their GitHub repo is, and the user's own 👍/👎 ratings, then say which to keep and which just sit there. Use this whenever the user asks which skills they use most or least, wants their skills sorted, ranked or audited, asks what to delete or clean up, says they have too many skills or that skills compete, wants a usage report, or rates a skill ("that skill was great/useless"). Also use it to record a rating when the user gives a verdict on a skill that just ran.
---

# Skill ranker

The user has a lot of skills installed and wants to know which ones earn their place. This skill answers that with data instead of guesses, from three sources:

1. **Real usage.** A hook in this plugin logs every skill call (Claude loading it, or the user typing `/name`) to `~/.claude/skill-usage/usage.jsonl`, and syncs that log to the user's GitHub repo so it survives cloud sessions, which are wiped after each chat. Past local transcripts can be scanned too.
2. **Popularity.** GitHub stars of the repo each skill came from. These are per repo, not per skill, so a famous repo can still hold skills nobody uses. Say so when it matters.
3. **Benefit.** The user's own ratings. Nothing else can measure whether a skill actually helped, so ask for them.

All the work is done by `scripts/ranker.py`. Call it as `python3 "${CLAUDE_PLUGIN_ROOT}/skills/skill-ranker/scripts/ranker.py" <command>`. If that variable isn't set, use the path of this SKILL.md's folder.

## Making a report

Run these in order:

```bash
R="${CLAUDE_PLUGIN_ROOT}/skills/skill-ranker/scripts"
bash "$R/sync_log.sh" pull          # get the log saved by earlier sessions
python3 "$R/ranker.py" scan         # add skill calls found in local transcripts
python3 "$R/ranker.py" stars        # GitHub stars per source repo (cached a week)
python3 "$R/ranker.py" report --out <folder the user can open>
```

`report` writes `skill-report.html` (a sortable, filterable table), plus `.csv`, `.md` and `.json`. Give the user the HTML, and publish it as an artifact if you can, since it's meant to be looked at. In your reply, sum up from `skill-report.md`: the top used skills, how many are "Remove" candidates and from which plugins, and how many days of records the ranking rests on.

### Older sessions (optional, slow)

Cloud transcripts only exist for the current session, so `scan` finds little the first time. Usage from other sessions lives in the session history, which you can read with the `list_sessions` and `list_events` tools, if you have them. This is slow: each session takes several pages of `list_events`. So offer it rather than doing it unasked, and cap it, say at the last 7 days. For each session, page `list_events` with `kinds: ["assistant"]` and `limit: 100`, collect the `tool_use` blocks named `Skill`, and record them:

```bash
python3 "$R/ranker.py" add <skill> [<skill> ...] --session <session_id> --ts <event created_at>
```

Each call is de-duplicated by session, time and skill, so re-running is safe.

## Recording a rating

When the user gives a verdict on a skill ("youtube-agent was great", "that design skill was useless"), record it:

```bash
python3 "$R/ranker.py" rate <skill> up|down "optional short reason"
```

Then confirm in one line. When a skill you loaded has just finished a substantial piece of work, you can ask once, briefly, whether it helped. Don't ask after every turn: that gets annoying fast.

## Reading the verdicts

The report sorts by uses, and gives each skill one verdict:

- **Keep**: used 3 or more times in the last 30 days, or rated up.
- **Maybe**: used a little, or unused but sharing its name with another skill.
- **Watch**: unused, but there are fewer than 14 days of records, so it's too early to judge.
- **Remove**: never used across 14+ days of records, or rated down.
- **Gone**: used before but not installed any more.

A short log can't tell you much. If the records cover only a few days, say plainly that most skills are "Watch" and the ranking firms up after about two weeks. Don't push the user to delete things on thin evidence.

## Removing skills

Only remove what the user picks. A plugin removes all its skills at once with `claude plugin uninstall <plugin>@<marketplace>`. Personal skills are folders in `~/.claude/skills/`. In cloud sessions, also take the plugin out of the environment's setup script, or it comes back in the next session. Tell the user that step is needed.

## Settings

Environment variables:

- `SKILL_RANKER_HOME`: where the logs are kept. Default is `~/.claude/skill-usage`.
- `SKILL_RANKER_REPO`: the repo the log syncs to. Default is `topbinz12/Claude-animation`. Set it to `off` to stop syncing.
- `SKILL_RANKER_BRANCH`: the branch used for syncing. Default is `skill-usage-log`.

The push runs after a turn, at most once every 20 minutes, so a log entry from the last few minutes of a session can be lost. That loss is accepted to keep the sessions quick.
