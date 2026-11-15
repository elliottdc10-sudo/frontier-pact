#!/usr/bin/env python3
"""Cross-check raw prototype trial files against their aggregate summaries."""
import argparse
import csv
import json
import math
from pathlib import Path


def read_csv(path):
    with path.open(newline="", encoding="utf-8") as handle:
        return list(csv.DictReader(handle))


def close(actual, expected, tolerance=1e-9):
    return math.isclose(float(actual), float(expected), rel_tol=tolerance, abs_tol=tolerance)


def verify(results_dir: Path) -> list[str]:
    errors = []
    toll_dir = results_dir / "toll"
    toll_rows = read_csv(toll_dir / "toll_archetype_tournament.csv")
    toll_summary = json.loads((toll_dir / "toll_archetype_tournament_summary.json").read_text(encoding="utf-8"))
    if len(toll_rows) != 2000:
        errors.append(f"expected 2000 TOLL rows, found {len(toll_rows)}")
    for model in ("A", "B"):
        rows = [r for r in toll_rows if r["model"] == model]
        if len(rows) != 1000:
            errors.append(f"TOLL model {model}: expected 1000 rows, found {len(rows)}")
            continue
        mean_rounds = sum(int(r["rounds"]) for r in rows) / len(rows)
        if not close(mean_rounds, toll_summary[model]["mean_rounds"]):
            errors.append(f"TOLL model {model}: mean rounds differ from JSON")
        spent = sum(int(r["p0_spent"]) + int(r["p1_spent"]) for r in rows)
        scored = sum(int(r["p0_score"]) + int(r["p1_score"]) for r in rows)
        if not close(spent / scored, toll_summary[model]["mean_spend_to_prize_ratio"]):
            errors.append(f"TOLL model {model}: spend/score differs from JSON")
        if sum(r["early_map_exhaustion"].lower() == "true" for r in rows) / len(rows) != toll_summary[model]["early_map_exhaustion_share"]:
            errors.append(f"TOLL model {model}: exhaustion share differs from JSON")
        appearances = []
        for row in rows:
            if row["p0_strategy"] == "aggressor":
                appearances.append(row["winner"] == "0")
            if row["p1_strategy"] == "aggressor":
                appearances.append(row["winner"] == "1")
        aggressor_share = sum(appearances) / len(appearances)
        if not close(aggressor_share, toll_summary[model]["strategy_results"]["aggressor"]["win_share"]):
            errors.append(f"TOLL model {model}: aggressor win share differs from JSON")

    roost_dir = results_dir / "roost"
    roost_summary = json.loads((roost_dir / "roost_summary.json").read_text(encoding="utf-8"))
    cells = read_csv(roost_dir / "roost_parameter_cells.csv")
    reveals = read_csv(roost_dir / "roost_one_reveal_trials.csv")
    matches = read_csv(roost_dir / "roost_full_match_ledgers.csv")
    lures = read_csv(roost_dir / "roost_lure_placement_trials.csv")
    replay = json.loads((roost_dir / "roost_replay_checks.json").read_text(encoding="utf-8"))
    checks = [("parameter cells", len(cells), roost_summary["parameter_cells"]),
              ("one-reveal trials", len(reveals), roost_summary["one_reveal_trials"]),
              ("full matches", len(matches), roost_summary["representative_matches"] + roost_summary["targeted_candidate_matches"]),
              ("Lure trials", len(lures), roost_summary["lure_placement_trials"]),
              ("replay checks", len(replay), roost_summary["replay_checks"])]
    for label, actual, expected in checks:
        if actual != expected:
            errors.append(f"ROOST {label}: raw {actual} differs from JSON {expected}")
    if sum(r["any_banked"].lower() == "true" for r in reveals) != roost_summary["one_reveal_trials_with_any_banking"]:
        errors.append("ROOST one-reveal banking count differs from JSON")
    if sum(r["preliminary_candidate"].lower() == "true" for r in cells) != roost_summary["preliminary_split_stability_candidates"]:
        errors.append("ROOST candidate count differs from JSON")
    if sum(r["conserved"].lower() == "true" for r in matches) != roost_summary["representative_matches_conserved"] + roost_summary["targeted_candidate_matches_conserved"]:
        errors.append("ROOST conservation count differs from JSON")
    if sum(r["identical"] for r in replay) != roost_summary["replay_checks_identical"]:
        errors.append("ROOST replay count differs from JSON")
    if sum(not r["conserved"] for r in matches) != roost_summary["conservation_failures"]:
        errors.append("ROOST conservation failure count differs from JSON")
    return errors


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--results-dir", default="research/results/prototype-labs")
    args = parser.parse_args()
    errors = verify(Path(args.results_dir))
    if errors:
        for error in errors:
            print(f"FAIL: {error}")
        raise SystemExit(1)
    print("PASS: raw TOLL and ROOST records agree with all checked aggregate counts.")


if __name__ == "__main__":
    main()
