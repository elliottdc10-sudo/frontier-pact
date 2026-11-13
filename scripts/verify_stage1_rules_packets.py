#!/usr/bin/env python3
"""Validate completeness and shared experimental controls for Stage 1 paper packets."""

from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / "playtesting" / "map-native" / "rules"
PACKETS = {
    "region": BASE / "REGION_CONTROL_RULES_V0_1.md",
    "route": BASE / "ROUTE_CONTROL_RULES_V0_1.md",
    "objective": BASE / "OBJECTIVE_ACCESS_RULES_V0_1.md",
}
REQUIRED = [
    "# ",
    "## 1. Strategic question",
    "## 2. Board and initial state",
    "## 3. State",
    "## 4. Legal action",
    "## 5. Turn and resolution order",
    "## 6. Scoring",
    "## 7. Terminal condition",
    "## 8. Worked example",
    "## 9. Adversarial scenarios",
    "## 10. Limits and falsification signals",
    "The Long Wind Greybox v0.1",
    "12 rounds",
    "Each round, West and East each take one action.",
    "Maximum per player per round: 36.",
    "not approved final VORAVA rules",
]
errors = []
contents = {}

for key, path in PACKETS.items():
    if not path.is_file():
        errors.append(f"Missing {key} packet: {path.relative_to(ROOT)}")
        continue
    content = path.read_text(encoding="utf-8")
    contents[key] = content
    for phrase in REQUIRED:
        if phrase not in content:
            errors.append(f"{key} packet missing required contract text: {phrase}")

signatures = {
    "region": "place exactly one influence marker on one eligible region",
    "route": "places exactly one route-influence marker on one edge",
    "objective": "moves it along a simple connected path",
}
for key, phrase in signatures.items():
    if key in contents and phrase not in contents[key]:
        errors.append(f"{key} packet is missing its distinct action signature: {phrase}")

crosswalk_path = BASE / "STAGE1_RULES_PACKET_CROSSWALK.md"
if not crosswalk_path.is_file():
    errors.append("Missing Stage 1 rules packet crosswalk.")
else:
    crosswalk = crosswalk_path.read_text(encoding="utf-8")
    for phrase in ("Region control", "Route control", "Objective access", "36 score units"):
        if phrase not in crosswalk:
            errors.append(f"Crosswalk missing: {phrase}")

if errors:
    for error in errors:
        print(f"FAIL: {error}", file=sys.stderr)
    raise SystemExit(1)

print("PASS: all three Stage 1 rules packets contain the shared test contract and distinct action models.")
