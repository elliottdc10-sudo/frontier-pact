#!/usr/bin/env python3
"""Deterministic TOLL paper-prototype bot tournament.

This is a pre-human simulation harness, not a substitute for moderated paper sessions.
It explicitly tests two alternative rule interpretations because the design dossier
records unresolved ownership/payout rules.

Python standard library only. Run from the bundle root:
  python prototypes/toll_paper_sim.py --out-dir results/toll --seeds 40
"""
from __future__ import annotations
import argparse
import csv
import itertools
import json
import random
import statistics
from collections import defaultdict
from dataclasses import dataclass
from pathlib import Path
from typing import Dict, List, Tuple

NODES = ("A", "B", "C", "D", "E", "F", "G")
VALUE = {"A": 1, "B": 1, "C": 3, "D": 2, "E": 2, "F": 1, "G": 1}
HOME = {0: "L", 1: "R"}
ADJ = {
    "L": {"A", "B"}, "R": {"F", "G"},
    "A": {"L", "C"}, "B": {"L", "C"},
    "C": {"A", "B", "D", "E"},
    "D": {"C", "F"}, "E": {"C", "G"},
    "F": {"D", "R"}, "G": {"E", "R"},
}
STRATEGIES = ("hoarder", "aggressor", "spreader", "pattern_reader", "randomized")

@dataclass
class Player:
    purse: int = 12
    score: int = 0
    dead_streak: int = 0
    max_dead_streak: int = 0
    dead_rounds: int = 0

@dataclass
class MatchResult:
    model: str
    p0_strategy: str
    p1_strategy: str
    seed: int
    winner: int
    rounds: int
    p0_score: int
    p1_score: int
    p0_spent: int
    p1_spent: int
    p0_dead_rounds: int
    p1_dead_rounds: int
    p0_max_dead_streak: int
    p1_max_dead_streak: int
    p0_no_legal_rounds: int
    p1_no_legal_rounds: int
    p0_node_count: int
    p1_node_count: int
    total_jackpot_paid: int
    spend_to_prize: float
    hoard_observations: int
    overspend_observations: int
    spend_observations: int
    early_map_exhaustion: bool


def connected_owned(owners: Dict[str, int], player: int) -> set[str]:
    """Nodes connected to this player's home through nodes they currently own."""
    seen = {HOME[player]}
    stack = [HOME[player]]
    while stack:
        cur = stack.pop()
        for nxt in ADJ[cur]:
            if nxt in NODES and owners.get(nxt) == player and nxt not in seen:
                seen.add(nxt)
                stack.append(nxt)
    return seen


def legal_nodes(model: str, owners: Dict[str, int], player: int) -> List[str]:
    own = connected_owned(owners, player)
    frontier = {n for origin in own for n in ADJ[origin] if n in NODES}
    if model == "A":
        # Model A: first capture is permanent; only unclaimed adjacent nodes are open.
        targets = {n for n in frontier if n not in owners}
    else:
        # Model B: neutral frontier nodes and enemy nodes bordering own territory can
        # be attacked; own nodes bordering enemy territory can be defended.
        targets = {n for n in frontier if owners.get(n) != player}
        # Every held junction must be re-bid to remain controlled. This is the
        # explicit Model B interpretation: control can lapse when not defended.
        targets.update(n for n, owner in owners.items() if owner == player)
    return sorted(targets)


def allocate_budget(total: int, targets: List[str], weights: Dict[str, float], cap: int = 3) -> Dict[str, int]:
    targets = sorted(targets, key=lambda n: (weights.get(n, 0.0), VALUE[n], n), reverse=True)[:cap]
    if total <= 0 or not targets:
        return {}
    raw = {n: max(0.01, weights.get(n, 1.0)) for n in targets}
    denom = sum(raw.values())
    exact = {n: total * raw[n] / denom for n in targets}
    bids = {n: int(exact[n]) for n in targets}
    remainder = total - sum(bids.values())
    order = sorted(targets, key=lambda n: (exact[n] - bids[n], raw[n], VALUE[n]), reverse=True)
    for i in range(remainder):
        bids[order[i % len(order)]] += 1
    return {n: b for n, b in bids.items() if b > 0}


def choose_bids(strategy: str, model: str, round_no: int, purse: int,
                legal: List[str], prev_opp: Dict[str, int], rng: random.Random, owned: set[str] | None = None) -> Dict[str, int]:
    if purse <= 0 or not legal:
        return {}
    owned = owned or set()
    if strategy == "hoarder" and round_no < 8:
        return {}
    if strategy == "hoarder":
        spend = max(1, int(purse * 0.72))
        count = min(2, len(legal))
        ranked = sorted(legal, key=lambda n: (VALUE[n], n), reverse=True)[:count]
        return allocate_budget(min(spend, purse), ranked, {n: VALUE[n] ** 1.4 for n in ranked}, cap=3)
    if strategy == "aggressor":
        spend = min(purse, max(1, int(purse * 0.66)))
        ranked = sorted(legal, key=lambda n: (VALUE[n] * (1.15 if n in owned else 1.0), 1 if n == "C" else 0), reverse=True)[:3]
        return allocate_budget(spend, ranked, {n: VALUE[n] ** 1.3 + 0.3 for n in ranked}, cap=3)
    if strategy == "spreader":
        spend = min(purse, max(1, int(purse * 0.42)))
        ranked = sorted(legal, key=lambda n: (VALUE[n] * (1.20 if n in owned else 1.0), n), reverse=True)[:3]
        return allocate_budget(spend, ranked, {n: 1.0 + 0.15 * VALUE[n] for n in ranked}, cap=3)
    if strategy == "pattern_reader":
        spend = min(purse, max(1, int(purse * 0.45)))
        ranked = sorted(legal, key=lambda n: (VALUE[n] + 0.35 * prev_opp.get(n, 0) + (0.7 if n in owned else 0.0), prev_opp.get(n, 0), n), reverse=True)[:2]
        return allocate_budget(spend, ranked, {n: VALUE[n] + 0.4 * prev_opp.get(n, 0) + (0.7 if n in owned else 0.0) for n in ranked}, cap=3)
    # randomized: varies both selected fronts and total commitment.
    count = min(rng.randint(1, 3), len(legal))
    chosen = rng.sample(legal, count)
    spend = min(purse, max(1, int(purse * rng.uniform(0.18, 0.58))))
    weights = {n: rng.uniform(0.5, 1.8) * VALUE[n] for n in chosen}
    return allocate_budget(spend, chosen, weights, cap=3)


def meaningful_one_chip_option(model: str, owners: Dict[str, int], player: int,
                                prev_opp_bids: Dict[str, int]) -> bool:
    targets = legal_nodes(model, owners, player)
    for n in targets:
        # In Model B, a held junction must be re-bid to retain control, so a
        # defensive one-chip action is a meaningful option too. In Model A,
        # owned junctions are permanent and are not legal bid targets.
        if model == "A" and owners.get(n) == player:
            continue
        # This is deliberately a conservative heuristic, not a true forecast:
        # a one-chip action is counted as meaningful when the opponent did not
        # bid on that front in the previous reveal.
        if prev_opp_bids.get(n, 0) == 0:
            return True
    return False


def run_match(model: str, s0: str, s1: str, seed: int) -> MatchResult:
    rng = random.Random(seed)
    players = [Player(), Player()]
    owners: Dict[str, int] = {}
    jackpots: Dict[str, int] = defaultdict(int)
    prev_bids = [{}, {}]
    spent_total = [0, 0]
    no_legal = [0, 0]
    hoard_obs = over_obs = spend_obs = 0
    total_jackpot_paid = 0
    early_map_exhaustion = False
    rounds_played = 0
    for rnd in range(1, 13):
        rounds_played = rnd
        if rnd > 1:
            for p in players: p.purse += 4
        legal = [legal_nodes(model, owners, 0), legal_nodes(model, owners, 1)]
        for i in (0, 1):
            if not legal[i]: no_legal[i] += 1
        bids = [
            choose_bids(s0, model, rnd, players[0].purse, legal[0], prev_bids[1], rng, {n for n,o in owners.items() if o==0}),
            choose_bids(s1, model, rnd, players[1].purse, legal[1], prev_bids[0], rng, {n for n,o in owners.items() if o==1}),
        ]
        # Enforce purse and three-front cap at the validation boundary.
        for i in (0, 1):
            bids[i] = dict(list(sorted(bids[i].items(), key=lambda kv: kv[1], reverse=True))[:3])
            over = sum(bids[i].values()) - players[i].purse
            if over > 0:
                for n in sorted(bids[i], key=bids[i].get, reverse=True):
                    take = min(over, bids[i][n]); bids[i][n] -= take; over -= take
                    if over == 0: break
                bids[i] = {n:b for n,b in bids[i].items() if b > 0}
            purse_start = players[i].purse
            spend = sum(bids[i].values())
            share = spend / purse_start if purse_start else 0.0
            spend_obs += 1
            if share <= 0.20: hoard_obs += 1
            if share >= 0.50: over_obs += 1
            players[i].purse -= spend
            spent_total[i] += spend
        round_nodes = set(bids[0]) | set(bids[1])
        if model == "B":
            round_nodes.update(owners)
        # Sorting makes event processing order stable across Python hash seeds.
        for n in sorted(round_nodes):
            b0, b1 = bids[0].get(n, 0), bids[1].get(n, 0)
            if b0 == b1:
                if b0 > 0:
                    jackpots[n] += VALUE[n]
                elif model == "B" and n in owners:
                    # A held junction with no re-bid lapses back to neutral.
                    owners.pop(n, None)
                continue
            winner = 0 if b0 > b1 else 1
            prior_owner = owners.get(n)
            if model == "A" and prior_owner is not None:
                continue
            # Model B permits recapture of enemy nodes. All submitted bids are sunk.
            if prior_owner != winner:
                owners[n] = winner
                payout = jackpots[n]
                jackpots[n] = 0
                total_jackpot_paid += payout
                if model == "A":
                    node_score = VALUE[n] * (2 if rnd == 12 else 1)
                    players[winner].score += node_score + payout
                else:
                    # The accumulated tie jackpot transfers on capture. The node's
                    # ordinary value is paid as recurring control score below.
                    players[winner].score += payout
        if model == "B":
            multiplier = 2 if rnd == 12 else 1
            for n, owner in owners.items():
                players[owner].score += VALUE[n] * multiplier
        # Model A's capture payout on a final-round take is doubled above.
        for i in (0, 1):
            if players[i].purse < 2 and not meaningful_one_chip_option(model, owners, i, bids[1-i]):
                players[i].dead_streak += 1
                players[i].dead_rounds += 1
            else:
                players[i].dead_streak = 0
            players[i].max_dead_streak = max(players[i].max_dead_streak, players[i].dead_streak)
        prev_bids = bids
        if max(p.score for p in players) >= 20:
            break
        # In Model A, no neutral junctions means no remaining acquisition objectives.
        if model == "A" and len(owners) == len(NODES):
            early_map_exhaustion = rnd < 12
            break
        if model == "B" and not legal_nodes(model, owners, 0) and not legal_nodes(model, owners, 1):
            early_map_exhaustion = rnd < 12
            break
    if players[0].score > players[1].score: winner = 0
    elif players[1].score > players[0].score: winner = 1
    else: winner = -1
    total_prize = players[0].score + players[1].score
    total_spent = sum(spent_total)
    ratio = total_spent / total_prize if total_prize else float("inf")
    return MatchResult(
        model, s0, s1, seed, winner, rounds_played,
        players[0].score, players[1].score, spent_total[0], spent_total[1],
        players[0].dead_rounds, players[1].dead_rounds,
        players[0].max_dead_streak, players[1].max_dead_streak,
        no_legal[0], no_legal[1], sum(1 for o in owners.values() if o==0),
        sum(1 for o in owners.values() if o==1), total_jackpot_paid, ratio,
        hoard_obs, over_obs, spend_obs, early_map_exhaustion
    )


def summarize(results: List[MatchResult]) -> dict:
    total_matches = len(results)
    decisive = sum(r.winner != -1 for r in results)
    dead_streak_fail = sum(max(r.p0_max_dead_streak, r.p1_max_dead_streak) >= 3 for r in results)
    early_exhaust = sum(r.early_map_exhaustion for r in results)
    spent = sum(r.p0_spent + r.p1_spent for r in results)
    scored = sum(r.p0_score + r.p1_score for r in results)
    hobs = sum(r.hoard_observations for r in results)
    oobs = sum(r.overspend_observations for r in results)
    sobs = sum(r.spend_observations for r in results)
    avg_ratio = spent / scored if scored else float("inf")
    rounds = [r.rounds for r in results]
    return {
        "matches": total_matches,
        "decisive_match_share": decisive / total_matches,
        "dead_3plus_match_share": dead_streak_fail / total_matches,
        "early_map_exhaustion_share": early_exhaust / total_matches,
        "mean_rounds": statistics.mean(rounds),
        "mean_spend_to_prize_ratio": avg_ratio,
        "hoard_share_of_player_rounds": hobs / sobs if sobs else 0,
        "overspend_share_of_player_rounds": oobs / sobs if sobs else 0,
        "total_spent": spent,
        "total_score_paid": scored,
        "spend_observations": sobs,
    }


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out-dir", default=".")
    ap.add_argument("--seeds", type=int, default=40)
    args = ap.parse_args()
    out = Path(args.out_dir); out.mkdir(parents=True, exist_ok=True)
    all_results = []
    for model in ("A", "B"):
        for s0, s1 in itertools.product(STRATEGIES, repeat=2):
            for seed in range(args.seeds):
                # Stable seed encodes model/pair/replicate; no dependence on loop timing.
                stable_seed = (1 if model == "A" else 2) * 10_000_000 + STRATEGIES.index(s0)*100_000 + STRATEGIES.index(s1)*1_000 + seed
                all_results.append(run_match(model, s0, s1, stable_seed))
    csv_path = out / "toll_archetype_tournament.csv"
    with csv_path.open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=list(all_results[0].__dict__.keys()))
        writer.writeheader()
        for r in all_results: writer.writerow(r.__dict__)
    summary = {model: summarize([r for r in all_results if r.model == model]) for model in ("A", "B")}
    # Strategy win shares by model, as a tournament-level comparison.
    for model in ("A", "B"):
        by_strat = {}
        rows = [r for r in all_results if r.model == model]
        for strat in STRATEGIES:
            scored_games = []
            for r in rows:
                if r.p0_strategy == strat:
                    scored_games.append((r.winner == 0, r.winner == -1))
                if r.p1_strategy == strat:
                    scored_games.append((r.winner == 1, r.winner == -1))
            by_strat[strat] = {
                "seat_observations": len(scored_games),
                "win_share": sum(1 for w,t in scored_games if w) / len(scored_games),
                "tie_share": sum(1 for w,t in scored_games if t) / len(scored_games),
            }
        summary[model]["strategy_results"] = by_strat
        summary[model]["average_total_spend_by_strategy"] = {}
        for strat in STRATEGIES:
            entries=[]
            for r in rows:
                if r.p0_strategy == strat:
                    entries.append(r.p0_spent)
                if r.p1_strategy == strat:
                    entries.append(r.p1_spent)
            summary[model]["average_total_spend_by_strategy"][strat] = statistics.mean(entries) if entries else 0
    json_path = out / "toll_archetype_tournament_summary.json"
    json_path.write_text(json.dumps(summary, indent=2), encoding="utf-8")
    print(json.dumps(summary, indent=2))
    print(f"\nWrote {csv_path} ({len(all_results)} matches) and {json_path}")

if __name__ == "__main__":
    main()
