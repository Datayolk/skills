#!/usr/bin/env python3
"""Test the new-year-resolution skill with real Claude runs.

For maintainers only. Each run is a real model call on your own account.

  python3 scripts/test-skill.py           every case, 3 runs each (before a release)
  python3 scripts/test-skill.py --quick   the main cases, 1 run each (after a small edit)

A check passes when it holds in at least 2 of 3 runs. Every check is judged on its
own, because an average hides one that always fails. Exit code 0 means all passed.
"""
import argparse
import json
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime
from pathlib import Path

parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
parser.add_argument("--quick", action="store_true", help="main cases only, 1 run each")
parser.add_argument("--plugin", type=Path, default=Path(__file__).resolve().parent.parent / "plugins/new-year-resolution")
parser.add_argument("--model", help="model to test the skill with (default: your Claude Code default)")
args = parser.parse_args()

plugin = args.plugin.resolve()
evals = plugin / "evals"
runs = 1 if args.quick else 3
out = evals / "results" / datetime.now().strftime("%Y%m%d-%H%M%S")
# Every case needs one of these tags. The groups run side by side.
groups = [["smoke"]] if args.quick else [["files"], ["chat"], ["safety", "trigger"]]


def run(tags):
    folder = out / "-".join(tags)
    cmd = ["claude", "plugin", "eval", str(plugin), "--trust-plugin", "--scaffold", "--ablation", "none",
           "--no-publish", "--runs", str(runs), "-j", "4", "--judge-model", "sonnet", "--threshold", "0",
           "--output-dir", str(folder), "--tag", *tags, "--allow-tools", "Write", "Edit", "Bash"]
    if args.model:
        cmd += ["--model", args.model]
    done = subprocess.run(cmd, capture_output=True, text=True)
    result = folder / "aggregate-result.json"
    if not result.exists():
        return None, folder, done.stdout + done.stderr
    return json.loads(result.read_text(encoding="utf-8")), folder, done.stderr if done.returncode else ""


with ThreadPoolExecutor(len(groups)) as pool:
    results = list(pool.map(run, groups))

bad, cost, seen, reports = 0, 0.0, set(), []
for data, folder, problem in results:
    if problem:
        bad += 1
        print("PROBLEM", folder.name, "\n" + problem[-1500:])
    if data is None:
        continue
    cost += data.get("costUsd") or 0
    reports.append(folder / "report.html")
    for case in data["cases"]:
        seen.add(case["name"])
        trials = case["arms"]["with"]
        checks = {}
        for t in trials:
            for g in t.get("graders") or []:
                checks.setdefault(g["name"], []).append(g)
        errors = [t["error"] for t in trials if t.get("error")]
        failed = {n: c for n, c in checks.items() if sum(g["passed"] for g in c) * 3 < runs * 2}
        shaky = [n for n, c in checks.items() if n not in failed and not all(g["passed"] for g in c)]
        ok = bool(checks) and not failed and not errors
        bad += not ok
        print("PASS" if ok else "FAIL", case["name"], f"({len(checks)} checks)")
        for n, c in failed.items():
            print(f"     failed {sum(not g['passed'] for g in c)} of {runs}: {n}")
        for e in errors:
            print("     run error:", e)
        for n in shaky:
            print("     sometimes fails:", n)

expected = {p.parent.name for p in evals.glob("*/prompt.md")
            if not args.quick or "smoke" in p.read_text(encoding="utf-8").split("max_turns")[0]}
for name in sorted(expected - seen):
    bad += 1
    print("FAIL", name, "did not run")

print(f"\n{'ALL PASSED' if not bad else str(bad) + ' PROBLEM(S)'} · about ${cost:.2f} at list price")
for r in reports:
    print("Report:", r)
sys.exit(1 if bad else 0)
