#!/usr/bin/env python3
"""Validate the active Stage 1 v0.2 paper rules packet set."""

from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / "playtesting" / "map-native" / "rules"
PACKETS = {
    "region": BASE / "REGION_CONTROL_RULES_V0_2.md",
    "route": BASE / "ROUTE_CONTROL_RULES_V0_2.md",
    "objective": BASE / "OBJECTIVE_ACCESS_RULES_V0_2.md",
}
REQUIRED = [
    "Stage 1 Rules Packet v0.2",
    "**Ruleset version:** 0.2.0",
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
        errors.append(f"Missing active v0.2 {key} packet: {path.relative_to(ROOT)}")
        continue
    content = path.read_text(encoding="utf-8")
    contents[key] = content
    for phrase in REQUIRED:
        if phrase not in content:
            errors.append(f"{key} packet missing required v0.2 contract text: {phrase}")

signatures = {
    "region": "place exactly one influence marker on one eligible region",
    "route": "places exactly one route-influence marker on one edge",
    "objective": "moves it along a simple connected path of **at most two graph edges**",
}
for key, phrase in signatures.items():
    if key in contents and phrase not in contents[key]:
        errors.append(f"{key} packet is missing its distinct action signature: {phrase}")

for key, required in {
    "region": "Abstract edge weights are map-analysis metadata only",
    "route": "Abstract edge weights do not change route eligibility, influence, or scoring",
    "objective": "every objective is also within two graph edges of every other objective",
}.items():
    if key in contents and required not in contents[key]:
        errors.append(f"{key} packet missing its explicit edge-weight/topology contract: {required}")

if "objective" in contents and "The total sum of the traversed edge weights" in contents["objective"]:
    errors.append("objective packet still uses weighted route costs as movement")
    
crosswalk_path = BASE / "STAGE1_RULES_PACKET_CROSSWALK_V0_2.md"
if not crosswalk_path.is_file():
    errors.append("Missing Stage 1 v0.2 packet crosswalk.")
else:
    crosswalk = crosswalk_path.read_text(encoding="utf-8")
    for phrase in ("Region control", "Route control", "Objective access", "36 score units", "at most 2 graph edges"):
        if phrase not in crosswalk:
            errors.append(f"v0.2 crosswalk missing: {phrase}")

if errors:
    for error in errors:
        print(f"FAIL: {error}", file=sys.stderr)
    raise SystemExit(1)

print("PASS: all three active Stage 1 v0.2 packets share the experiment contract and distinct action models.")
