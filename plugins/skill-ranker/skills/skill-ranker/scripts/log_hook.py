#!/usr/bin/env python3
"""Hook: append one line to the usage log whenever a skill is used.

Runs on PostToolUse (matcher "Skill": Claude invoked a skill) and on
UserPromptSubmit (the user typed /something). It must never block or
break a session, so every failure is swallowed and it always exits 0.
"""
import json
import os
import sys
import time
from pathlib import Path

HOME = Path(os.environ.get("SKILL_RANKER_HOME", Path.home() / ".claude" / "skill-usage"))


def main():
    try:
        data = json.load(sys.stdin)
    except Exception:
        return
    event = data.get("hook_event_name", "")
    skill = None
    how = None
    if event == "PostToolUse" and data.get("tool_name") == "Skill":
        skill = (data.get("tool_input") or {}).get("skill")
        how = "claude"  # Claude chose to load it (asked for or not)
    elif event == "UserPromptSubmit":
        prompt = (data.get("prompt") or "").strip()
        if prompt.startswith("/") and len(prompt) > 1:
            skill = prompt[1:].split()[0]
            how = "typed"  # the user typed /skill-name
    if not skill:
        return
    HOME.mkdir(parents=True, exist_ok=True)
    ts = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
    sid = data.get("session_id", "")
    line = {
        "id": f"{sid}:{ts}:{skill}:{how}",
        "ts": ts,
        "skill": skill.lstrip("/"),
        "how": how,
        "session": sid,
        "source": "hook",
    }
    with open(HOME / "usage.jsonl", "a") as f:
        f.write(json.dumps(line) + "\n")


if __name__ == "__main__":
    try:
        main()
    except Exception:
        pass
    sys.exit(0)
