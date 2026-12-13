#!/usr/bin/env bash
# Keep the usage log alive across cloud sessions by syncing it to a GitHub repo.
#
#   sync_log.sh pull   # merge the repo's copy into the local log (session start)
#   sync_log.sh push   # merge, commit and push the local log (after a turn, at most every 20 min)
#
# Repo and branch come from SKILL_RANKER_REPO (default topbinz12/Claude-animation)
# and SKILL_RANKER_BRANCH (default skill-usage-log). If the repo can't be reached
# the script quietly does nothing: logging still works locally.
set -u
MODE="${1:-push}"
HOME_DIR="${SKILL_RANKER_HOME:-$HOME/.claude/skill-usage}"
REPO="${SKILL_RANKER_REPO:-topbinz12/Claude-animation}"
BRANCH="${SKILL_RANKER_BRANCH:-skill-usage-log}"
CLONE="$HOME_DIR/.sync-repo"
STAMP="$HOME_DIR/.last-push"
mkdir -p "$HOME_DIR"
[ "$REPO" = "off" ] && exit 0

if [ "$MODE" = "push" ] && [ -f "$STAMP" ]; then
  age=$(( $(date +%s) - $(stat -c %Y "$STAMP" 2>/dev/null || echo 0) ))
  [ "$age" -lt 1200 ] && exit 0
fi

{
  if [ ! -d "$CLONE/.git" ]; then
    rm -rf "$CLONE"
    git clone -q --depth 1 --branch "$BRANCH" "https://github.com/$REPO.git" "$CLONE" 2>/dev/null || {
      # Branch doesn't exist yet: start it empty.
      git clone -q --depth 1 "https://github.com/$REPO.git" "$CLONE" || exit 0
      cd "$CLONE" && git checkout -q --orphan "$BRANCH" && git rm -rq --cached . >/dev/null 2>&1
      find . -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
      cd - >/dev/null
    }
  else
    git -C "$CLONE" pull -q --rebase origin "$BRANCH" 2>/dev/null || true
  fi

  # Merge every log file by line, dropping duplicates (each line has a unique id).
  for f in usage.jsonl ratings.jsonl; do
    cat "$HOME_DIR/$f" "$CLONE/$f" 2>/dev/null | awk 'NF && !seen[$0]++' > "$HOME_DIR/$f.merged" || true
    if [ -s "$HOME_DIR/$f.merged" ]; then
      mv "$HOME_DIR/$f.merged" "$HOME_DIR/$f"
      cp "$HOME_DIR/$f" "$CLONE/$f"
    else
      rm -f "$HOME_DIR/$f.merged"
    fi
  done

  if [ "$MODE" = "push" ]; then
    cd "$CLONE" || exit 0
    for f in usage.jsonl ratings.jsonl; do [ -f "$f" ] && git add "$f"; done
    if ! git diff --cached --quiet 2>/dev/null; then
      git -c user.name="skill-ranker" -c user.email="noreply@anthropic.com" commit -qm "Update skill usage log"
      git push -q origin "HEAD:$BRANCH" 2>/dev/null || true
    fi
    touch "$STAMP"
  fi
} >/dev/null 2>&1
exit 0
