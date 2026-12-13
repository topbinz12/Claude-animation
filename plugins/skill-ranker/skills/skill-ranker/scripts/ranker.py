#!/usr/bin/env python3
"""skill-ranker: rank installed Claude Code skills by real use, popularity and your ratings.

Subcommands
  inventory            list every installed skill and the GitHub repo it came from
  scan [paths...]      count skill uses in local transcripts (~/.claude/projects by default)
  add SKILL [...]      record uses found elsewhere (e.g. remote sessions read with list_events)
  rate SKILL up|down   record your verdict on a skill ("note" optional)
  stars                fetch GitHub stars for every source repo (uses `gh`, cached 7 days)
  report [--out DIR]   join it all and write skill-report.html / .csv / .md

Data lives in $SKILL_RANKER_HOME (default ~/.claude/skill-usage):
  usage.jsonl  ratings.jsonl  stars.json  inventory.json
"""
import argparse
import csv
import datetime as dt
import html
import json
import os
import re
import subprocess
import sys
from collections import Counter, defaultdict
from pathlib import Path

CLAUDE = Path.home() / ".claude"
HOME = Path(os.environ.get("SKILL_RANKER_HOME", CLAUDE / "skill-usage"))
USAGE = HOME / "usage.jsonl"
RATINGS = HOME / "ratings.jsonl"
STARS = HOME / "stars.json"
INVENTORY = HOME / "inventory.json"

# Built-in slash commands that are not skills; typed ones are ignored in the report.
BUILTIN_COMMANDS = {
    "help", "clear", "compact", "config", "plugin", "plugins", "reload-plugins", "model",
    "permissions", "memory", "init", "login", "logout", "status", "cost", "doctor", "exit",
    "resume", "agents", "hooks", "mcp", "fast", "review", "bug", "vim", "context", "usage",
}


# ---------------------------------------------------------------- helpers
def now():
    return dt.datetime.now(dt.timezone.utc)


def iso(t):
    return t.strftime("%Y-%m-%dT%H:%M:%SZ")


def parse_ts(s):
    try:
        return dt.datetime.strptime(s[:19], "%Y-%m-%dT%H:%M:%S").replace(tzinfo=dt.timezone.utc)
    except Exception:
        return None


def read_jsonl(path):
    out = []
    if path.exists():
        for line in path.read_text(errors="ignore").splitlines():
            line = line.strip()
            if line:
                try:
                    out.append(json.loads(line))
                except Exception:
                    pass
    return out


def append_jsonl(path, rows):
    HOME.mkdir(parents=True, exist_ok=True)
    have = {r.get("id") for r in read_jsonl(path)}
    new = [r for r in rows if r.get("id") not in have]
    with open(path, "a") as f:
        for r in new:
            f.write(json.dumps(r) + "\n")
    return len(new)


def frontmatter(skill_md):
    """Return (name, description) from a SKILL.md's YAML header, tolerant of odd formatting."""
    try:
        text = skill_md.read_text(errors="ignore")
    except Exception:
        return None, ""
    m = re.match(r"^---\s*\n(.*?)\n---", text, re.S)
    head = m.group(1) if m else ""
    name = re.search(r"^name:\s*['\"]?(.+?)['\"]?\s*$", head, re.M)
    desc = re.search(r"^description:\s*(.+?)(?=^\w[\w-]*:|\Z)", head, re.M | re.S)
    d = desc.group(1).strip().strip("'\"|>").replace("\n", " ") if desc else ""
    return (name.group(1).strip() if name else None), re.sub(r"\s+", " ", d)[:300]


def repo_from(source, fallback=None):
    """Turn a marketplace/plugin source entry into 'owner/repo' when it points at GitHub."""
    if isinstance(source, dict):
        if source.get("repo"):
            return source["repo"]
        url = source.get("url", "")
        m = re.search(r"github\.com[/:]([^/]+/[^/.]+)", url)
        if m:
            return m.group(1)
        return fallback
    if isinstance(source, str):
        m = re.search(r"github\.com[/:]([^/]+/[^/.]+)", source)
        if m:
            return m.group(1)
        if re.fullmatch(r"[\w.-]+/[\w.-]+", source) and not source.startswith("."):
            return source
    return fallback


# ---------------------------------------------------------------- inventory
def build_inventory():
    skills = {}

    def add(full, plugin, repo, path, desc):
        skills.setdefault(full, {"skill": full, "plugin": plugin, "repo": repo, "path": str(path), "description": desc})

    # 1. Personal skills in ~/.claude/skills (incl. ones from `npx skills add`)
    lock = {}
    lock_file = Path.home() / ".agents" / ".skill-lock.json"
    if lock_file.exists():
        try:
            lock = json.loads(lock_file.read_text()).get("skills", {})
        except Exception:
            pass
    sk_dir = CLAUDE / "skills"
    if sk_dir.exists():
        for md in sorted(sk_dir.glob("*/SKILL.md")):
            name, desc = frontmatter(md)
            short = md.parent.name
            repo = repo_from(lock.get(short, {}).get("source"))
            add(name or short, "(personal)", repo, md.parent, desc)
        # Skills synced from claude.ai (shown as anthropic-skills:<name>)
        for md in sorted(sk_dir.glob("synced/*/*/SKILL.md")):
            name, desc = frontmatter(md)
            add(f"anthropic-skills:{name or md.parent.name}", "anthropic-skills", "anthropics/skills", md.parent, desc)

    # 2. Plugin skills
    try:
        installed = json.loads((CLAUDE / "plugins" / "installed_plugins.json").read_text()).get("plugins", {})
    except Exception:
        installed = {}
    try:
        markets = json.loads((CLAUDE / "plugins" / "known_marketplaces.json").read_text())
    except Exception:
        markets = {}
    for key, entries in installed.items():
        plugin, _, market = key.partition("@")
        mk = markets.get(market, {})
        market_repo = repo_from(mk.get("source", {}))
        plugin_repo = market_repo
        mfile = Path(mk.get("installLocation", "")) / ".claude-plugin" / "marketplace.json"
        if mfile.exists():
            try:
                for p in json.loads(mfile.read_text()).get("plugins", []):
                    if p.get("name") == plugin:
                        plugin_repo = repo_from(p.get("source"), market_repo)
            except Exception:
                pass
        for e in entries:
            root = Path(e.get("installPath", ""))
            for md in sorted(root.glob("skills/*/SKILL.md")) + sorted(root.glob("skills/*/*/SKILL.md")):
                name, desc = frontmatter(md)
                add(f"{plugin}:{name or md.parent.name}", plugin, plugin_repo, md.parent, desc)
            for cmd in sorted(root.glob("commands/*.md")):
                _, desc = frontmatter(cmd)
                add(f"{plugin}:{cmd.stem}", plugin, plugin_repo, cmd, desc)

    # 3. Plugins synced from the user's claude.ai account (folders named by id, so read plugin.json)
    for pdir in sorted((CLAUDE / "plugins" / "synced").glob("*/*/")):
        pj = pdir / ".claude-plugin" / "plugin.json"
        meta = {}
        try:
            meta = json.loads(pj.read_text()) if pj.exists() else {}
        except Exception:
            pass
        plugin = meta.get("name") or pdir.name
        repo = repo_from(meta.get("repository") if isinstance(meta.get("repository"), str)
                         else (meta.get("repository") or {}).get("url", ""), None) or repo_from(meta.get("homepage", ""), None)
        if (pdir / "SKILL.md").exists():  # a single synced skill, not a plugin
            name, desc = frontmatter(pdir / "SKILL.md")
            add(name or pdir.name, "(claude.ai)", repo, pdir, desc)
            continue
        for md in sorted(pdir.glob("skills/*/SKILL.md")):
            name, desc = frontmatter(md)
            if not pj.exists():
                plugin = md.parent.name if len(list(pdir.glob("skills/*/SKILL.md"))) == 1 else plugin
            add(f"{plugin}:{name or md.parent.name}", plugin, repo, md.parent, desc)
        for cmd in sorted(pdir.glob("commands/*.md")):
            _, desc = frontmatter(cmd)
            add(f"{plugin}:{cmd.stem}", plugin, repo, cmd, desc)

    # Fill in repos the lock files don't know, from default_sources.json and the user's own sources.json.
    overrides = {}
    for f in (Path(__file__).with_name("default_sources.json"), HOME / "sources.json"):
        try:
            overrides.update({k: v for k, v in json.loads(f.read_text()).items() if not k.startswith("_")})
        except Exception:
            pass
    for r in skills.values():
        if r["repo"]:
            continue
        for k, v in overrides.items():
            if r["skill"] == k or (k.endswith("*") and r["skill"].startswith(k[:-1])):
                r["repo"] = v
                break

    rows = sorted(skills.values(), key=lambda r: r["skill"])
    HOME.mkdir(parents=True, exist_ok=True)
    INVENTORY.write_text(json.dumps(rows, indent=1))
    return rows


def cmd_inventory(a):
    rows = build_inventory()
    for r in rows:
        print(f"{r['skill']}\t{r['repo'] or '-'}")
    print(f"\n{len(rows)} skills, {len({r['repo'] for r in rows if r['repo']})} source repos", file=sys.stderr)


# ---------------------------------------------------------------- scan transcripts
def scan_file(path):
    rows = []
    for line in open(path, errors="ignore"):
        if '"Skill"' not in line and "<command-name>" not in line:
            continue
        try:
            ev = json.loads(line)
        except Exception:
            continue
        sid = ev.get("sessionId", path.stem)
        ts = ev.get("timestamp", "")
        msg = ev.get("message") or {}
        content = msg.get("content")
        if ev.get("type") == "assistant" and isinstance(content, list):
            for c in content:
                if c.get("type") == "tool_use" and c.get("name") == "Skill":
                    sk = (c.get("input") or {}).get("skill")
                    if sk:
                        rows.append({"id": c.get("id") or f"{sid}:{ts}:{sk}", "ts": ts[:19] + "Z",
                                     "skill": sk, "how": "claude", "session": sid, "source": "transcript"})
        elif ev.get("type") == "user":
            text = content if isinstance(content, str) else ""
            if isinstance(content, list):
                text = " ".join(c.get("text", "") for c in content if isinstance(c, dict))
            m = re.match(r"\s*<command-name>/?([^<\s]+)</command-name>", text)
            if m:
                sk = m.group(1)
                rows.append({"id": f"{sid}:{ts}:{sk}:typed", "ts": ts[:19] + "Z", "skill": sk,
                             "how": "typed", "session": sid, "source": "transcript"})
    return rows


def cmd_scan(a):
    paths = [Path(p) for p in a.paths] or [CLAUDE / "projects"]
    files = []
    for p in paths:
        files += [p] if p.is_file() else sorted(p.rglob("*.jsonl"))
    rows = []
    for f in files:
        rows += scan_file(f)
    added = append_jsonl(USAGE, rows)
    print(f"Scanned {len(files)} transcript files: {len(rows)} skill uses found, {added} new.")


# ---------------------------------------------------------------- add / rate
def cmd_add(a):
    ts = a.ts or iso(now())
    rows = [{"id": f"{a.session}:{ts}:{s}:{a.how}", "ts": ts, "skill": s, "how": a.how,
             "session": a.session, "source": a.source} for s in a.skills]
    print(f"Recorded {append_jsonl(USAGE, rows)} new uses.")


def cmd_rate(a):
    ts = iso(now())
    v = {"up": 1, "+1": 1, "good": 1, "down": -1, "-1": -1, "bad": -1}.get(a.verdict.lower())
    if v is None:
        sys.exit("verdict must be up or down")
    append_jsonl(RATINGS, [{"id": f"{a.skill}:{ts}", "ts": ts, "skill": a.skill, "rating": v, "note": a.note or ""}])
    print(f"Rated {a.skill}: {'👍' if v > 0 else '👎'}")


# ---------------------------------------------------------------- stars
def cmd_stars(a):
    inv = json.loads(INVENTORY.read_text()) if INVENTORY.exists() else build_inventory()
    cache = json.loads(STARS.read_text()) if STARS.exists() else {}
    fresh = now() - dt.timedelta(days=7)
    repos = sorted({r["repo"] for r in inv if r.get("repo")})
    fetched = 0
    for repo in repos:
        c = cache.get(repo)
        if c and not a.force and (parse_ts(c.get("checked", "")) or fresh) > fresh:
            continue
        stars = None
        try:
            out = subprocess.run(["gh", "search", "repos", f"repo:{repo}", "--json", "stargazersCount"],
                                 capture_output=True, text=True, timeout=30)
            data = json.loads(out.stdout or "[]")
            if data:
                stars = data[0].get("stargazersCount")
        except Exception:
            pass
        cache[repo] = {"stars": stars, "checked": iso(now())}
        fetched += 1
    STARS.write_text(json.dumps(cache, indent=1))
    known = sum(1 for r in repos if cache.get(r, {}).get("stars") is not None)
    print(f"{len(repos)} repos, {fetched} looked up now, stars known for {known}.")


# ---------------------------------------------------------------- report
def verdict(uses, uses_30d, rating, tracked_days, dup):
    if rating < 0:
        return "Remove", "you rated it down"
    if uses_30d >= 3 or rating > 0:
        return "Keep", "used often" if uses_30d >= 3 else "you rated it up"
    if uses == 0 and tracked_days >= 14:
        return "Remove", "never used in %d days of tracking" % tracked_days + ("; has a duplicate" if dup else "")
    if dup and uses == 0:
        return "Maybe", "unused and another skill has the same name"
    if uses == 0:
        return "Watch", "no uses yet (only %d days of tracking)" % tracked_days
    return "Maybe", "used a little"


def cmd_report(a):
    inv = build_inventory()
    usage = [u for u in read_jsonl(USAGE) if u.get("skill")]
    ratings = read_jsonl(RATINGS)
    stars = json.loads(STARS.read_text()) if STARS.exists() else {}
    t_now = now()
    starts = [parse_ts(u.get("ts", "")) for u in usage]
    starts = [s for s in starts if s]
    first = min(starts) if starts else t_now
    tracked_days = max(0, (t_now - first).days)

    # Match usage names to inventory names. A use may be logged as "plugin:skill" or bare "skill".
    names = {r["skill"] for r in inv}
    by_short = defaultdict(list)
    for n in names:
        by_short[n.split(":")[-1]].append(n)

    def resolve(s):
        s = s.lstrip("/")
        if s in names:
            return s
        cands = by_short.get(s.split(":")[-1], [])
        return cands[0] if len(cands) == 1 else s

    count, count30, typed, last, sessions = Counter(), Counter(), Counter(), {}, defaultdict(set)
    for u in usage:
        if u.get("how") == "typed" and u["skill"].split(":")[-1] in BUILTIN_COMMANDS:
            continue
        s = resolve(u["skill"])
        if u.get("how") == "typed" and s not in names:
            continue  # typed text that isn't a skill
        t = parse_ts(u.get("ts", ""))
        count[s] += 1
        sessions[s].add(u.get("session"))
        if u.get("how") == "typed":
            typed[s] += 1
        if t and (t_now - t).days <= 30:
            count30[s] += 1
        if t and (s not in last or t > last[s]):
            last[s] = t
    score = defaultdict(int)
    for r in ratings:
        score[resolve(r.get("skill", ""))] += int(r.get("rating", 0))

    short_counts = Counter(n.split(":")[-1] for n in names)
    rows = []
    for r in inv:
        s = r["skill"]
        dup = short_counts[s.split(":")[-1]] > 1
        st = (stars.get(r.get("repo") or "", {}) or {}).get("stars")
        v, why = verdict(count[s], count30[s], score[s], tracked_days, dup)
        rows.append({
            "skill": s, "plugin": r["plugin"], "uses": count[s], "uses_30d": count30[s],
            "typed_by_you": typed[s], "auto_by_claude": count[s] - typed[s],
            "sessions": len(sessions[s]), "last_used": last[s].strftime("%Y-%m-%d") if s in last else "",
            "rating": score[s], "repo": r.get("repo") or "", "repo_stars": st if st is not None else "",
            "duplicate_name": "yes" if dup else "", "verdict": v, "why": why, "description": r["description"],
        })
    # Uses of skills that are no longer installed still matter: show them at the end.
    for s in count:
        if s not in names:
            rows.append({"skill": s, "plugin": "(not installed)", "uses": count[s], "uses_30d": count30[s],
                         "typed_by_you": typed[s], "auto_by_claude": count[s] - typed[s], "sessions": len(sessions[s]),
                         "last_used": last[s].strftime("%Y-%m-%d") if s in last else "", "rating": score[s],
                         "repo": "", "repo_stars": "", "duplicate_name": "", "verdict": "Gone",
                         "why": "used before but not installed now", "description": ""})
    order = {"Keep": 0, "Maybe": 1, "Watch": 2, "Remove": 3, "Gone": 4}
    rows.sort(key=lambda x: (-x["uses"], -x["rating"], -(x["repo_stars"] or 0), x["skill"]))

    out = Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    with open(out / "skill-report.csv", "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
        w.writeheader()
        w.writerows(rows)

    tally = Counter(r["verdict"] for r in rows)
    summary = {
        "generated": iso(t_now), "skills": len(inv), "tracked_days": tracked_days,
        "first_record": iso(first) if starts else None, "total_uses": sum(count.values()),
        "skills_used": len([s for s in count if s in names]), "verdicts": dict(tally),
    }
    (out / "skill-report.json").write_text(json.dumps({"summary": summary, "rows": rows}, indent=1))
    write_md(out / "skill-report.md", rows, summary)
    write_html(out / "skill-report.html", rows, summary, order)
    print(json.dumps(summary, indent=1))
    print(f"Wrote {out}/skill-report.html, .csv, .md, .json")


def write_md(path, rows, s):
    used = [r for r in rows if r["uses"]][:15]
    remove = [r for r in rows if r["verdict"] == "Remove"]
    lines = [f"# Skill report ({s['generated'][:10]})", "",
             f"{s['skills']} skills installed. {s['skills_used']} used, {s['total_uses']} uses in total, "
             f"over {s['tracked_days']} days of records.", "", "## Most used", "",
             "| Skill | Uses | Last 30 days | You typed it | Rating | Stars |", "|---|---|---|---|---|---|"]
    lines += [f"| {r['skill']} | {r['uses']} | {r['uses_30d']} | {r['typed_by_you']} | {r['rating']:+d} | {r['repo_stars']} |" for r in used] or ["| (none yet) | | | | | |"]
    lines += ["", f"## Remove candidates ({len(remove)})", ""]
    by_plugin = defaultdict(list)
    for r in remove:
        by_plugin[r["plugin"]].append(r["skill"].split(":")[-1])
    lines += [f"- **{p}** ({len(v)}): {', '.join(sorted(v)[:12])}{' …' if len(v) > 12 else ''}" for p, v in sorted(by_plugin.items(), key=lambda kv: -len(kv[1]))]
    path.write_text("\n".join(lines) + "\n")


def write_html(path, rows, s, order):
    cols = ["skill", "verdict", "uses", "uses_30d", "typed_by_you", "auto_by_claude", "last_used",
            "rating", "repo_stars", "why", "plugin", "repo"]
    labels = {"skill": "Skill", "plugin": "Plugin", "uses": "Uses", "uses_30d": "Last 30d",
              "typed_by_you": "You typed", "auto_by_claude": "Claude chose", "last_used": "Last used",
              "rating": "Your rating", "repo_stars": "Repo stars", "verdict": "Verdict", "why": "Why", "repo": "Repo"}
    data = json.dumps([{c: r[c] for c in cols} | {"description": r["description"]} for r in rows])
    v = s["verdicts"]
    tpl = """<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Skill report</title><style>
:root{--bg:#fafaf9;--fg:#1c1917;--mut:#78716c;--line:#e7e5e4;--card:#fff;--keep:#15803d;--maybe:#a16207;--watch:#57534e;--remove:#b91c1c}
@media (prefers-color-scheme:dark){:root{--bg:#1c1917;--fg:#f5f5f4;--mut:#a8a29e;--line:#44403c;--card:#292524;--keep:#4ade80;--maybe:#facc15;--watch:#d6d3d1;--remove:#f87171}}
*{box-sizing:border-box}body{margin:0;font:14px/1.45 system-ui,-apple-system,sans-serif;background:var(--bg);color:var(--fg)}
main{max-width:1200px;margin:auto;padding:24px 16px}h1{font-size:22px;margin:0 0 4px}.sub{color:var(--mut);margin:0 0 16px}
.tiles{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px}.tile{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:10px 14px;min-width:110px;cursor:pointer}
.tile b{display:block;font-size:20px;font-variant-numeric:tabular-nums}.tile.on{outline:2px solid var(--fg)}
.bar{display:flex;gap:8px;margin-bottom:10px}input{flex:1;padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:var(--card);color:var(--fg);font:inherit}
.wrap{overflow:auto;border:1px solid var(--line);border-radius:10px;background:var(--card)}table{border-collapse:collapse;width:100%}
th,td{padding:7px 10px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap}td.why{white-space:normal;min-width:220px;color:var(--mut);font-size:13px}
th{position:sticky;top:0;background:var(--card);cursor:pointer;user-select:none;font-weight:600}th:hover{color:var(--mut)}
td.n{text-align:right;font-variant-numeric:tabular-nums}.v{font-weight:600}.Keep{color:var(--keep)}.Maybe{color:var(--maybe)}.Watch{color:var(--watch)}.Remove,.Gone{color:var(--remove)}
a{color:inherit}.note{color:var(--mut);font-size:12px;margin-top:10px}
</style></head><body><main>
<h1>Your skills, ranked</h1><p class="sub">__SUB__</p>
<div class="tiles" id="tiles"></div>
<div class="bar"><input id="q" placeholder="Filter by skill, plugin or verdict…"></div>
<div class="wrap"><table><thead><tr id="hd"></tr></thead><tbody id="bd"></tbody></table></div>
<p class="note">Click a column to sort. "You typed" = you ran it as /command. "Claude chose" = Claude loaded it itself. Repo stars are for the whole repo the skill came from, not the single skill.</p>
</main><script>
const rows=__DATA__,cols=__COLS__,labels=__LABELS__,num=new Set(["uses","uses_30d","typed_by_you","auto_by_claude","rating","repo_stars"]);
let key="uses",dir=-1,filt="",only="";
const tiles=[["All",rows.length],...__TALLY__];
document.getElementById("tiles").innerHTML=tiles.map(([k,n])=>`<div class="tile" data-k="${k}"><b>${n}</b>${k}</div>`).join("");
document.querySelectorAll(".tile").forEach(t=>t.onclick=()=>{only=t.dataset.k==="All"?"":t.dataset.k;draw()});
document.getElementById("hd").innerHTML=cols.map(c=>`<th data-c="${c}">${labels[c]}</th>`).join("");
document.querySelectorAll("th").forEach(th=>th.onclick=()=>{const c=th.dataset.c;dir=key===c?-dir:(num.has(c)?-1:1);key=c;draw()});
document.getElementById("q").oninput=e=>{filt=e.target.value.toLowerCase();draw()};
const esc=s=>String(s??"").replace(/[&<>"]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[m]));
function draw(){document.querySelectorAll(".tile").forEach(t=>t.classList.toggle("on",(t.dataset.k==="All"&&!only)||t.dataset.k===only));
const r=rows.filter(x=>(!only||x.verdict===only)&&(!filt||(x.skill+" "+x.plugin+" "+x.verdict).toLowerCase().includes(filt)));
r.sort((a,b)=>{let x=a[key],y=b[key];if(num.has(key)){x=x===""?-1:+x;y=y===""?-1:+y;return (x-y)*dir}return String(x).localeCompare(String(y))*dir});
document.getElementById("bd").innerHTML=r.map(x=>"<tr>"+cols.map(c=>{let v=x[c];
if(c==="skill")return `<td title="${esc(x.description)}">${esc(v)}</td>`;
if(c==="repo")return `<td>${v?`<a href="https://github.com/${esc(v)}" target="_blank" rel="noopener">${esc(v)}</a>`:""}</td>`;
if(c==="verdict")return `<td class="v ${esc(v)}">${esc(v)}</td>`;
if(c==="why")return `<td class="why">${esc(v)}</td>`;
if(c==="rating")return `<td class="n">${v>0?"👍 "+v:v<0?"👎 "+(-v):""}</td>`;
if(c==="repo_stars")return `<td class="n">${v===""?"":Number(v).toLocaleString()}</td>`;
return `<td class="${num.has(c)?"n":""}">${esc(v===0?"":v)}</td>`}).join("")+"</tr>").join("")}
draw();
</script></body></html>"""
    tally = [[k, v[k]] for k in ("Keep", "Maybe", "Watch", "Remove", "Gone") if v.get(k)]
    sub = (f"{s['skills']} skills installed · {s['skills_used']} used · {s['total_uses']} uses · "
           f"{s['tracked_days']} days of records · generated {s['generated'][:10]}")
    out = (tpl.replace("__DATA__", data.replace("</", "<\\/")).replace("__COLS__", json.dumps(cols))
           .replace("__LABELS__", json.dumps(labels)).replace("__TALLY__", json.dumps(tally))
           .replace("__SUB__", html.escape(sub)))
    path.write_text(out)


# ---------------------------------------------------------------- main
def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = p.add_subparsers(dest="cmd", required=True)
    sub.add_parser("inventory").set_defaults(f=cmd_inventory)
    sp = sub.add_parser("scan"); sp.add_argument("paths", nargs="*"); sp.set_defaults(f=cmd_scan)
    sp = sub.add_parser("add"); sp.add_argument("skills", nargs="+")
    sp.add_argument("--session", default="manual"); sp.add_argument("--ts")
    sp.add_argument("--how", default="claude", choices=["claude", "typed"])
    sp.add_argument("--source", default="remote"); sp.set_defaults(f=cmd_add)
    sp = sub.add_parser("rate"); sp.add_argument("skill"); sp.add_argument("verdict")
    sp.add_argument("note", nargs="?"); sp.set_defaults(f=cmd_rate)
    sp = sub.add_parser("stars"); sp.add_argument("--force", action="store_true"); sp.set_defaults(f=cmd_stars)
    sp = sub.add_parser("report"); sp.add_argument("--out", default=str(HOME / "report")); sp.set_defaults(f=cmd_report)
    a = p.parse_args()
    a.f(a)


if __name__ == "__main__":
    main()
