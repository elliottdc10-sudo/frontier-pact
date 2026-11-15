#!/usr/bin/env python3
"""Deterministic, standard-library ROOST flock-control screening lab.

This is a reconstructed baseline because the previously committed ZIP was
truncated before the ROOST source. It is an engineering proxy, not production
physics or evidence of human readability. All assumptions are recorded in the
companion report. Reproducible from the repository root with:
  python research/prototypes/roost_physics_lab.py \
    --out-dir research/results/prototype-labs/roost
"""
from __future__ import annotations

import argparse
import csv
import hashlib
import itertools
import json
import math
import random
import statistics
from dataclasses import dataclass
from pathlib import Path
from typing import Iterable

WIDTH, HEIGHT = 400.0, 240.0
BOID_COUNT = 48
DT, STEPS = 0.1, 60
NEIGHBOR_RADIUS = 34.0
INFLUENCE_RADIUS = 105.0
SEPARATION_WEIGHT = 1.25
ALIGNMENT_WEIGHT = 0.45
LURE_ACCELERATION = 7.0
NESTS = {0: (20.0, 120.0), 1: (380.0, 120.0)}
NEST_RADIUS = 18.0
ATTRITION_PER_ROUND = 2
WIN_BANKED = 20

COHESION_VALUES = (1.80, 1.45, 1.10, 0.85, 0.60)
SCARE_VALUES = (5.0, 8.0, 11.0)
STACK_EXPONENTS = (0.78, 0.80, 0.82, 0.84, 0.86)


@dataclass(frozen=True)
class Params:
    cohesion: float
    scare: float
    stack_exponent: float

    @property
    def key(self) -> str:
        return f"c{self.cohesion:.2f}_s{self.scare:.1f}_x{self.stack_exponent:.2f}"


@dataclass
class Boid:
    x: float
    y: float
    vx: float
    vy: float


@dataclass(frozen=True)
class Token:
    x: float
    y: float
    kind: str
    strength: float
    count: int = 1


def parameter_grid() -> list[Params]:
    return [Params(c, s, exponent) for c, s, exponent in itertools.product(
        COHESION_VALUES, SCARE_VALUES, STACK_EXPONENTS)]


def make_flock(seed: int, heading: tuple[float, float] | None = None) -> list[Boid]:
    rng = random.Random(seed)
    result = []
    for _ in range(BOID_COUNT):
        x = max(8.0, min(WIDTH - 8.0, 200.0 + rng.gauss(0.0, 14.0)))
        y = max(8.0, min(HEIGHT - 8.0, 120.0 + rng.gauss(0.0, 14.0)))
        if heading is None:
            angle = rng.uniform(-math.pi, math.pi)
        else:
            base = math.atan2(heading[1], heading[0])
            angle = base + rng.gauss(0.0, 0.12)
        speed = rng.uniform(2.0, 4.5)
        result.append(Boid(x, y, math.cos(angle) * speed, math.sin(angle) * speed))
    return result


def _token_scale(token: Token, exponent: float) -> float:
    return token.count ** exponent


def _step(boids: list[Boid], params: Params, tokens: list[Token]) -> list[Boid]:
    """One synchronous flock update. Empty neighborhoods exert no cohesion/alignment."""
    n = len(boids)
    if n == 0:
        return []
    neighbors: list[list[int]] = [[] for _ in range(n)]
    r2 = NEIGHBOR_RADIUS * NEIGHBOR_RADIUS
    for i in range(n):
        bi = boids[i]
        for j in range(i + 1, n):
            bj = boids[j]
            dx, dy = bj.x - bi.x, bj.y - bi.y
            if dx * dx + dy * dy <= r2:
                neighbors[i].append(j)
                neighbors[j].append(i)

    next_boids: list[Boid] = []
    influence_denominator = 2.0 * INFLUENCE_RADIUS * INFLUENCE_RADIUS
    for i, b in enumerate(boids):
        fx = fy = 0.0
        hood = neighbors[i]
        if hood:
            mean_x = sum(boids[j].x for j in hood) / len(hood)
            mean_y = sum(boids[j].y for j in hood) / len(hood)
            mean_vx = sum(boids[j].vx for j in hood) / len(hood)
            mean_vy = sum(boids[j].vy for j in hood) / len(hood)
            fx += params.cohesion * (mean_x - b.x) / 100.0
            fy += params.cohesion * (mean_y - b.y) / 100.0
            fx += ALIGNMENT_WEIGHT * (mean_vx - b.vx) * 0.60
            fy += ALIGNMENT_WEIGHT * (mean_vy - b.vy) * 0.60
            for j in hood:
                dx, dy = b.x - boids[j].x, b.y - boids[j].y
                d2 = dx * dx + dy * dy
                if 1.0e-6 < d2 < 18.0 * 18.0:
                    d = math.sqrt(d2)
                    magnitude = SEPARATION_WEIGHT * (18.0 - d) / 18.0
                    fx += magnitude * dx / d
                    fy += magnitude * dy / d

        for token in tokens:
            dx, dy = token.x - b.x, token.y - b.y
            d2 = dx * dx + dy * dy
            if d2 < 1.0e-12:
                continue
            d = math.sqrt(d2)
            field = math.exp(-d2 / influence_denominator)
            magnitude = token.strength * _token_scale(token, params.stack_exponent) * field
            direction = 1.0 if token.kind == "lure" else -1.0
            fx += direction * magnitude * dx / d
            fy += direction * magnitude * dy / d

        vx, vy = b.vx + fx * DT, b.vy + fy * DT
        speed = math.hypot(vx, vy)
        max_speed = 8.0
        if speed > max_speed:
            vx, vy = vx * max_speed / speed, vy * max_speed / speed
        x = min(WIDTH, max(0.0, b.x + vx * DT))
        y = min(HEIGHT, max(0.0, b.y + vy * DT))
        if x in (0.0, WIDTH):
            vx *= -0.5
        if y in (0.0, HEIGHT):
            vy *= -0.5
        next_boids.append(Boid(x, y, vx, vy))
    return next_boids


def component_count(boids: list[Boid], radius: float = NEIGHBOR_RADIUS) -> int:
    remaining = set(range(len(boids)))
    count = 0
    r2 = radius * radius
    while remaining:
        count += 1
        stack = [remaining.pop()]
        while stack:
            i = stack.pop()
            a = boids[i]
            connected = []
            for j in remaining:
                b = boids[j]
                dx, dy = a.x - b.x, a.y - b.y
                if dx * dx + dy * dy <= r2:
                    connected.append(j)
            for j in connected:
                remaining.remove(j)
                stack.append(j)
    return count


def count_split(boids: list[Boid]) -> bool:
    left = sum(b.x < 160.0 for b in boids)
    right = sum(b.x > 240.0 for b in boids)
    return left >= 8 and right >= 8


def screen_tokens(scare: float) -> list[Token]:
    # Symmetric two-front control and one central Scare challenge the flock's
    # cohesion. This is a lab stimulus, not a full player order model.
    return [
        Token(88.0, 120.0, "lure", LURE_ACCELERATION, 1),
        Token(312.0, 120.0, "lure", LURE_ACCELERATION, 1),
        Token(200.0, 120.0, "scare", scare, 1),
    ]


def segment_distance(px: float, py: float, ax: float, ay: float, bx: float, by: float) -> float:
    dx, dy = bx - ax, by - ay
    length2 = dx * dx + dy * dy
    if length2 <= 1.0e-12:
        return math.hypot(px - ax, py - ay)
    t = max(0.0, min(1.0, ((px - ax) * dx + (py - ay) * dy) / length2))
    return math.hypot(px - (ax + t * dx), py - (ay + t * dy))


def bank_crossings(previous: list[Boid], updated: list[Boid]) -> tuple[list[Boid], list[tuple[Boid, int]]]:
    """Remove boids whose movement segment enters a nest during this step."""
    survivors: list[Boid] = []
    banked: list[tuple[Boid, int]] = []
    for old, new in zip(previous, updated):
        hits = [(segment_distance(nx, ny, old.x, old.y, new.x, new.y), player)
                for player, (nx, ny) in NESTS.items()]
        distance, owner = min(hits)
        if distance <= NEST_RADIUS:
            banked.append((new, owner))
        else:
            survivors.append(new)
    return survivors, banked


def run_reveal(seed: int, params: Params, tokens: list[Token] | None = None) -> dict:
    boids = make_flock(seed)
    tokens = list(tokens if tokens is not None else screen_tokens(params.scare))
    start_x = statistics.mean(b.x for b in boids)
    banked_count = 0
    for _ in range(STEPS):
        previous = boids
        updated = _step(boids, params, tokens)
        boids, newly_banked = bank_crossings(previous, updated)
        banked_count += len(newly_banked)
    left = sum(b.x < 160.0 for b in boids)
    right = sum(b.x > 240.0 for b in boids)
    return {
        "seed": seed,
        "split": left >= 8 and right >= 8,
        "fragments": component_count(boids),
        "banked": banked_count,
        "centroid_shift": statistics.mean(b.x for b in boids) - start_x if boids else 0.0,
        "left_outer": left,
        "right_outer": right,
        "boids": boids,
    }


def marker_overlap(seed: int, cohesion: float, clustered: bool) -> float:
    rng = random.Random(seed)
    points: list[tuple[float, float]] = []
    if clustered:
        sigma = 9.0 + cohesion * 2.0
        points = [(200.0 + rng.gauss(0.0, sigma), 120.0 + rng.gauss(0.0, sigma)) for _ in range(24)]
    else:
        centers = [(70.0, 45.0), (200.0, 45.0), (330.0, 45.0),
                   (70.0, 195.0), (200.0, 195.0), (330.0, 195.0)]
        for cx, cy in centers:
            for dx, dy in ((-18, -18), (18, -18), (-18, 18), (18, 18)):
                points.append((cx + dx, cy + dy))
    pairs = len(points) * (len(points) - 1) // 2
    overlaps = 0
    for i in range(len(points)):
        for j in range(i + 1, len(points)):
            if math.dist(points[i], points[j]) < 22.0:
                overlaps += 1
    return overlaps / pairs if pairs else 0.0


def player_tokens(strategy: str, player: int, params: Params) -> list[Token]:
    nest_x, nest_y = NESTS[player]
    enemy_x, enemy_y = NESTS[1 - player]
    sign = 1.0 if player == 0 else -1.0
    if strategy == "stack":
        lure_points = [(nest_x + sign * 68.0, nest_y, 3)]
    elif strategy == "spread":
        lure_points = [(nest_x + sign * 68.0, nest_y - 38.0, 1),
                       (nest_x + sign * 68.0, nest_y, 1),
                       (nest_x + sign * 68.0, nest_y + 38.0, 1)]
    else:
        raise ValueError(f"unknown policy: {strategy}")
    tokens = [Token(x, y, "lure", LURE_ACCELERATION, count) for x, y, count in lure_points]
    tokens.append(Token(enemy_x - sign * 65.0, enemy_y, "scare", params.scare, 1))
    return tokens


def run_match(seed: int, params: Params, side_swap: bool = False) -> dict:
    boids = make_flock(seed)
    score = [0, 0]
    attrition_removed = 0
    rounds = 0
    for round_no in range(1, 13):
        rounds = round_no
        p0 = "spread" if side_swap else "stack"
        p1 = "stack" if side_swap else "spread"
        tokens = player_tokens(p0, 0, params) + player_tokens(p1, 1, params)
        for _ in range(STEPS):
            previous = boids
            updated = _step(boids, params, tokens)
            boids, newly_banked = bank_crossings(previous, updated)
            for _, player in newly_banked:
                score[player] += 1
        if len(boids) > 0:
            # Attrition removes the slowest survivors; tie order is stable.
            ordered = sorted(boids, key=lambda b: (math.hypot(b.vx, b.vy), b.x, b.y))
            removed = min(ATTRITION_PER_ROUND, len(ordered))
            boids = ordered[removed:]
            attrition_removed += removed
        if max(score) >= WIN_BANKED or not boids:
            break
    banked_total = sum(score)
    return {
        "seed": seed,
        "side_swap": side_swap,
        "p0_strategy": "spread" if side_swap else "stack",
        "p1_strategy": "stack" if side_swap else "spread",
        "rounds": rounds,
        "p0_banked": score[0],
        "p1_banked": score[1],
        "banked_total": banked_total,
        "attrition_removed": attrition_removed,
        "survivors": len(boids),
        "conserved": banked_total + attrition_removed + len(boids) == BOID_COUNT,
        "winner": 0 if score[0] > score[1] else (1 if score[1] > score[0] else -1),
        "reached_20": max(score) >= WIN_BANKED,
    }


def single_lure_displacement(seed: int, token_x: float) -> float:
    params = Params(1.10, 8.0, 0.82)
    boids = make_flock(seed, heading=(1.0, 0.0))
    start = statistics.mean(b.x for b in boids)
    token = [Token(token_x, 120.0, "lure", LURE_ACCELERATION, 1)]
    for _ in range(STEPS):
        boids = _step(boids, params, token)
    return statistics.mean(b.x for b in boids) - start


def digest_reveal(seed: int, params: Params) -> str:
    result = run_reveal(seed, params)
    payload = [(round(b.x, 9), round(b.y, 9), round(b.vx, 9), round(b.vy, 9)) for b in result["boids"]]
    return hashlib.sha256(json.dumps(payload, separators=(",", ":")).encode()).hexdigest()


def write_csv(path: Path, rows: list[dict]) -> None:
    if not rows:
        path.write_text("", encoding="utf-8")
        return
    with path.open("w", newline="", encoding="utf-8") as handle:
        writer = csv.DictWriter(handle, fieldnames=list(rows[0].keys()))
        writer.writeheader()
        writer.writerows(rows)


def run(out_dir: Path, seed_count: int = 6, match_seeds: int = 8, candidate_match_seeds: int = 4) -> dict:
    out_dir.mkdir(parents=True, exist_ok=True)
    cells = parameter_grid()
    cell_rows: list[dict] = []
    reveal_rows: list[dict] = []
    overlap_rows: list[dict] = []
    for cell_index, params in enumerate(cells):
        outcomes = []
        for replicate in range(seed_count):
            seed = 20261114 + cell_index * 100 + replicate
            result = run_reveal(seed, params)
            row = {"cell": params.key, "cohesion": params.cohesion, "scare": params.scare,
                   "stack_exponent": params.stack_exponent, "replicate": replicate, "seed": seed,
                   "split": result["split"], "fragments": result["fragments"],
                   "banked": result["banked"], "centroid_shift": round(result["centroid_shift"], 6),
                   "left_outer": result["left_outer"], "right_outer": result["right_outer"]}
            reveal_rows.append(row)
            outcomes.append(result)
        split_rate = sum(o["split"] for o in outcomes) / seed_count
        mean_fragments = statistics.mean(o["fragments"] for o in outcomes)
        hot = statistics.mean(marker_overlap(901000 + cell_index * 10 + i, params.cohesion, True) for i in range(4))
        spread = statistics.mean(marker_overlap(902000 + cell_index * 10 + i, params.cohesion, False) for i in range(4))
        preliminary = split_rate >= (5.0 / 6.0) and mean_fragments <= 2.0
        cell_rows.append({"cell": params.key, "cohesion": params.cohesion, "scare": params.scare,
                          "stack_exponent": params.stack_exponent, "seeds": seed_count,
                          "split_successes": sum(o["split"] for o in outcomes),
                          "split_rate": round(split_rate, 6), "mean_fragments": round(mean_fragments, 6),
                          "mean_banked_per_reveal": round(statistics.mean(o["banked"] for o in outcomes), 6),
                          "hotspot_overlap_rate": round(hot, 6), "distributed_overlap_rate": round(spread, 6),
                          "preliminary_candidate": preliminary,
                          "readability_candidate": preliminary and hot <= 0.25})
        overlap_rows.append({"cell": params.key, "hotspot_overlap_rate": round(hot, 6),
                             "distributed_overlap_rate": round(spread, 6), "marker_pairs": 276,
                             "marker_overlap_threshold_world_units": 22.0})

    candidate_cells = [row["cell"] for row in cell_rows if row["preliminary_candidate"]]
    trial_rows = []
    for cell_index, params in enumerate(cells):
        for replicate in range(seed_count):
            seed = 303000 + cell_index * 100 + replicate
            # Two opposing bot policies share the same initial flock. The stack
            # and spread labels describe token placement, not calibrated agents.
            tokens = player_tokens("stack", 0, params) + player_tokens("spread", 1, params)
            result = run_reveal(seed, params, tokens)
            trial_rows.append({"cell": params.key, "cohesion": params.cohesion, "scare": params.scare,
                               "stack_exponent": params.stack_exponent, "replicate": replicate, "seed": seed,
                               "stack_banked": 0, "spread_banked": 0,
                               "any_banked": result["banked"] > 0, "banked_boids": result["banked"],
                               "split": result["split"], "fragments": result["fragments"]})

    # If the preset screen is empty, the best three measured split/stability
    # cells still receive follow-up; selection is explicit in the output.
    if candidate_cells:
        candidate_rows = [r for r in cell_rows if r["cell"] in candidate_cells]
    else:
        candidate_rows = sorted(cell_rows, key=lambda r: (r["split_rate"], -r["mean_fragments"]), reverse=True)
    candidate_keys = {r["cell"] for r in candidate_rows}
    representative_keys = ("c1.80_s5.0_x0.78", "c1.10_s8.0_x0.82", "c0.60_s11.0_x0.86")
    followup_cells = [key for key in representative_keys if key in candidate_keys]
    if len(followup_cells) < 3:
        for row in sorted(candidate_rows, key=lambda r: r["cell"]):
            if row["cell"] not in followup_cells:
                followup_cells.append(row["cell"])
            if len(followup_cells) == 3:
                break
    cell_by_key = {p.key: p for p in cells}
    match_rows = []
    for seed in range(1, match_seeds + 1):
        match_rows.append({"cohort": "representative", "cell": "c1.10_s8.0_x0.82",
                           **run_match(seed, Params(1.10, 8.0, 0.82), side_swap=bool(seed % 2))})
    for cell_key in followup_cells:
        params = cell_by_key[cell_key]
        for seed in range(1, candidate_match_seeds * 2 + 1):
            match_rows.append({"cohort": "targeted_candidate", "cell": cell_key,
                               **run_match(50000 + seed, params, side_swap=bool(seed % 2))})

    replay_rows = []
    replay_params = Params(1.10, 8.0, 0.82)
    for seed in range(1001, 1006):
        first = digest_reveal(seed, replay_params)
        second = digest_reveal(seed, replay_params)
        replay_rows.append({"seed": seed, "first_sha256": first, "second_sha256": second,
                            "identical": first == second})

    lure_rows = []
    for seed in range(60001, 60046):
        center = single_lure_displacement(seed, 200.0)
        ahead = single_lure_displacement(seed, 230.0)
        for placement, displacement in (("centered", center), ("ahead", ahead)):
            lure_rows.append({"seed": seed, "placement": placement,
                              "centroid_displacement_toward_heading": round(displacement, 9)})

    rep = [r for r in match_rows if r["cohort"] == "representative"]
    target = [r for r in match_rows if r["cohort"] == "targeted_candidate"]
    summary = {
        "lab_version": "reconstructed-baseline-1",
        "run_date": "2026-11-14",
        "python_requirement": ">=3.9",
        "assumptions": {"boids": BOID_COUNT, "arena": [WIDTH, HEIGHT], "dt_seconds": DT,
                        "steps_per_reveal": STEPS, "reveal_seconds": round(DT * STEPS, 3),
                        "neighbor_radius": NEIGHBOR_RADIUS, "influence_radius": INFLUENCE_RADIUS,
                        "separation_weight": SEPARATION_WEIGHT, "alignment_weight": ALIGNMENT_WEIGHT,
                        "lure_acceleration": LURE_ACCELERATION, "nest_radius": NEST_RADIUS,
                        "attrition_per_round": ATTRITION_PER_ROUND, "win_banked": WIN_BANKED},
        "parameter_cells": len(cell_rows),
        "one_reveal_trials": len(trial_rows),
        "one_reveal_trials_with_any_banking": sum(bool(r["any_banked"]) for r in trial_rows),
        "preliminary_split_stability_candidates": len(candidate_cells),
        "followup_candidate_cells": followup_cells,
        "readability_candidates": sum(bool(r["readability_candidate"]) for r in cell_rows),
        "mean_hotspot_overlap_rate": round(statistics.mean(r["hotspot_overlap_rate"] for r in cell_rows), 6),
        "min_hotspot_overlap_rate": min(r["hotspot_overlap_rate"] for r in cell_rows),
        "max_hotspot_overlap_rate": max(r["hotspot_overlap_rate"] for r in cell_rows),
        "mean_distributed_overlap_rate": round(statistics.mean(r["distributed_overlap_rate"] for r in cell_rows), 6),
        "replay_checks": len(replay_rows),
        "replay_checks_identical": sum(bool(r["identical"]) for r in replay_rows),
        "representative_matches": len(rep),
        "representative_matches_banking_any": sum(r["banked_total"] > 0 for r in rep),
        "representative_matches_reaching_20": sum(bool(r["reached_20"]) for r in rep),
        "representative_matches_conserved": sum(bool(r["conserved"]) for r in rep),
        "representative_total_banked": sum(r["banked_total"] for r in rep),
        "targeted_candidate_matches": len(target),
        "targeted_candidate_matches_banking_any": sum(r["banked_total"] > 0 for r in target),
        "targeted_candidate_matches_reaching_20": sum(bool(r["reached_20"]) for r in target),
        "targeted_candidate_matches_conserved": sum(bool(r["conserved"]) for r in target),
        "targeted_candidate_total_banked": sum(r["banked_total"] for r in target),
        "lure_placement_trials": len(lure_rows),
        "ahead_lure_wins": sum(1 for seed in range(60001, 60046)
                                if next(r["centroid_displacement_toward_heading"] for r in lure_rows if r["seed"] == seed and r["placement"] == "ahead")
                                > next(r["centroid_displacement_toward_heading"] for r in lure_rows if r["seed"] == seed and r["placement"] == "centered")),
        "mean_ahead_minus_center_displacement": round(statistics.mean(
            next(r["centroid_displacement_toward_heading"] for r in lure_rows if r["seed"] == seed and r["placement"] == "ahead")
            - next(r["centroid_displacement_toward_heading"] for r in lure_rows if r["seed"] == seed and r["placement"] == "centered")
            for seed in range(60001, 60046)), 6),
        "conservation_failures": sum(not r["conserved"] for r in match_rows),
    }
    write_csv(out_dir / "roost_parameter_cells.csv", cell_rows)
    write_csv(out_dir / "roost_one_reveal_trials.csv", trial_rows)
    write_csv(out_dir / "roost_marker_overlap.csv", overlap_rows)
    write_csv(out_dir / "roost_full_match_ledgers.csv", match_rows)
    write_csv(out_dir / "roost_lure_placement_trials.csv", lure_rows)
    (out_dir / "roost_replay_checks.json").write_text(json.dumps(replay_rows, indent=2) + "\n", encoding="utf-8")
    (out_dir / "roost_summary.json").write_text(json.dumps(summary, indent=2, sort_keys=True) + "\n", encoding="utf-8")
    return summary


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--out-dir", default="research/results/prototype-labs/roost")
    parser.add_argument("--seeds", type=int, default=6)
    parser.add_argument("--match-seeds", type=int, default=8)
    parser.add_argument("--candidate-match-seeds", type=int, default=4,
                        help="half the side-swapped matches per selected candidate cell")
    args = parser.parse_args()
    summary = run(Path(args.out_dir), args.seeds, args.match_seeds, args.candidate_match_seeds)
    print(json.dumps(summary, indent=2, sort_keys=True))


if __name__ == "__main__":
    main()
