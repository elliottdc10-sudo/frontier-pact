# VORAVA Prototype Lab Results

**Latest reproducible run:** 14 November 2026  
**Status:** automated bot and simulation screening only. No human playtest gates have passed.

## TOLL

The recovered TOLL source reproduced its previously reported 2,000-match tournament: 1,000 matches per rule model, with 40 seeded trials for each of five-archetype pairings.

| Measure | Model A | Model B |
|---|---:|---:|
| Mean match length | 3.090 rounds | 5.619 rounds |
| Full-board exhaustion before round 12 | 100% | 0% |
| Matches with 3+ dead-player proxy streak | 0% | 0% |
| Spend / score paid | 2.009:1 | 1.303:1 |
| Aggressor appearance win share | 63.0% | 79.25% |

**Decision:** no-go on both rule interpretations. Model A exhausts its seven objectives early; Model B is dominated by the aggressor archetype in this bot population. See the [TOLL report](reports/TOLL_P0_SIMULATION_REPORT.md), [source](prototypes/toll_paper_sim.py), and [raw records](results/prototype-labs/toll/).

## ROOST

The original ROOST ZIP/source was unavailable and the repository's prior archive fragment was truncated. The current numbers come from the clearly labeled `reconstructed-baseline-1`, not a rerun of the missing 13 November source.

| Measure | Reconstructed result |
|---|---:|
| Parameter cells / preliminary split-stability cells | 75 / 75 |
| Concentrated-marker readability candidates | 0 |
| 24-marker hotspot overlap | 61.88% mean (47.19–76.36%) |
| One-reveal trials with banking | 0/450 |
| Representative full matches with any banking | 0/8 |
| Targeted candidate matches with any banking | 0/24 |
| Conservation ledgers passing | 32/32 |
| Replay checks matching | 5/5 |
| Ahead-of-heading Lure paired wins | 45/45; +39.06 mean centroid units |

**Decision:** no-go for human PvP. Split/stability is broad under this coarse screen, but objective banking fails in every measured trial. See the [ROOST report](reports/ROOST_PHYSICS_LAB_REPORT.md), [source](prototypes/roost_physics_lab.py), and [raw records](results/prototype-labs/roost/).

## Reproducibility

The [prototype guide](prototypes/README.md) gives exact run commands. The [raw data inventory](results/prototype-labs/README.md) describes each CSV/JSON file. The [complete ZIP bundle](bundles/VORAVA_P0_LABS_REPRODUCIBLE_BUNDLE.zip) includes the source, tests, reports, and raw outputs. Eight regression/invariant tests pass, Python compilation passes, and `verify_results.py` confirms key raw counts and aggregate values agree.

These results are proxies. First-action time, rules comprehension, human movement prediction, perceived agency, loss-sentence quality, spectator understanding, and voluntary rematch require moderated human sessions.

