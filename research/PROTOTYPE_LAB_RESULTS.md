# VORAVA Prototype Labs: TOLL P0 and ROOST Physics

**Run date:** 13 November 2026  
**Evidence status:** Automated simulation screening. Human playtest gates remain open.

## Decision summary

Neither prototype is ready for human P0 sessions exactly as currently specified, but the runs narrowed the next work substantially.

- **TOLL Model A (permanent, one-time acquisition):** 1,000 matches. The dead-player gate passed in the harness and spend/prize was 2.009:1, but every match claimed all seven nodes and ended after 3.09 rounds on average. The board cannot sustain the proposed 12-round game.
- **TOLL Model B (recurring control):** 1,000 matches. No dead-player streaks and no early full-board exhaustion, but the aggressive archetype won 79.25% of its appearances. Spend/prize was 1.303:1, below the single-prize all-pay lab reference and not directly comparable because Model B creates recurring score.
- **ROOST:** 75 physics/stacking parameter cells tested. Thirteen passed the provisional split, dissolve, stack/spread, and conservation screens. None passed the additional 24-token hotspot readability proxy. The best starting candidate from the coherent end is cohesion 1.80, Scare 8.0, stacking exponent 0.82.
- **ROOST objective delivery:** no boids were banked in any of the 750 one-reveal stack-versus-spread tests. One 12-round match trace banked 10, below the 20-boid end condition.

## TOLL P0 scorecard

The bot tournament covered all 25 pairings of five fixed archetypes, with 40 seeds per pairing per model. Both players started at 12 chips, received +4 before rounds 2–12, could bid on at most three junctions, and paid every submitted bid whether it won or lost. The seven-node graph and unresolved payout/access details are documented in the full local report and reproducible bundle.

| P0 gate | Model A | Model B | Status |
|---|---:|---:|---|
| No player dead for 3+ consecutive rounds | 0/1,000 matches | 0/1,000 matches | Pass in harness only |
| Spend / prize | 2.009:1 | 1.303:1 | A within 2–5 lab reference; B below it |
| Hoard behavior (spend ≤20% purse) | 33.8% of player-rounds | 23.7% | Present |
| Overspend behavior (spend ≥50% purse) | 21.8% | 25.1% | Present |
| First meaningful action <30 s | Not measured | Not measured | Human test pending |
| 3 rounds without rules dispute | Not measured | Not measured | Human test pending |

The hoard and overspend shares show both tails of behavior, not a formal statistical test of bimodality. The dead-player definition is a provisional code proxy: purse below two chips and no meaningful one-chip target under a previous-bid heuristic. It is not a self-report of perceived agency.

### Additional TOLL results

| Measure | Model A | Model B |
|---|---:|---:|
| Matches | 1,000 | 1,000 |
| Mean rounds | **3.09** | **5.619** |
| Matches ending from full board exhaustion | **100%** | **0%** |
| Total chips spent | 22,207 | 42,910 |
| Total score paid | 11,053 | 32,920 |
| Aggressor strategy win share | 63.0% | **79.25%** |

**Model A diagnosis:** all seven junctions are acquired in every match. The 12-round loop has no remaining neutral acquisition targets. Increase/replenish objective supply or redesign the ownership/end structure before asking humans to play it.

**Model B diagnosis:** recurring control avoids permanent map depletion, but aggressive bidding dominates this bot population. The 79.25% win share is above the 70% warning threshold. Reduce recurring payouts and/or define a consistent holding cost, then rerun the same tournament.

**TOLL decision: no-go on either current rule configuration.** Do not merge the two payout models. Repair the six open decisions in the playtest plan: ownership persistence, payout timing, three-front cap, tie/jackpot timing, income/attrition order, and final-round double.

## ROOST physics scorecard

The deterministic baseline uses 48 boids in a 400 × 240 field, a 10 Hz timestep, 6-second token effects, Reynolds-style separation/alignment/cohesion, Gaussian Lure/Scare fields, two nests, two-boid attrition per round, a 12-round cap, and a 20-bank win rule. Cohesion (1.80, 1.45, 1.10, 0.85, 0.60), Scare strength (5, 8, 11), and stacking exponent (0.78, 0.80, 0.82, 0.84, 0.86) produced 75 parameter cells.

| Test | Result | Status |
|---|---|---|
| Meaningful split without dissolution | 13 candidate cells; examples show 50–87.5% split rates and 0% dissolution in candidates | Provisional physics-band pass |
| Stack vs spread dominance | No candidate cell above 70% policy win share in 10 trials/cell | Provisional pass; only two policies and small sample |
| Deterministic replay | 5/5 repeated hashes identical | Pass for tested local build |
| 24-token marker clarity | 0–8.3% overlap when distributed; 75–95.8% at one hotspot | Hotspot proxy fail |
| Actual banking in one reveal | 0 banked boids across 750 control trials | Fail / unresolved |
| Full-match conservation | Sample: 10 banked + 24 attrited + 14 active = 48 | Pass for sample trace |
| Human prediction accuracy | Not measured | Human test pending |

Candidate starting cell: **cohesion 1.80 / Scare 8 / stack exponent 0.82** (62.5% good splits, 0% dissolution, stack 6 vs spread 4). The momentum diagnostic also found that an ahead-of-heading Lure beat a centered Lure in 90/90 tests, by 50.73 world units on average. This is a strong skill signal but needs an active counter-placement test before being called healthy or dominant.

**ROOST decision:** keep the physics workstream alive, but do not promote it to human PvP. Add active opposing Scare/counter-Lure policies, make a visible bank possible during a reveal, measure first-bank time and per-round bank rates, and test 24-token grouping at real UI zoom levels. The 20-bank condition was not observed in the sample full match.

## Exact scope and limitations

- These are deterministic bot/simulation runs, not a moderated paper session, a production game build, or a rendered UI.
- TOLL's six written rules contradictions remain unresolved. Model A and Model B were kept separate.
- The ROOST force law, falloff, stacking response, nest banking, boundary handling, and attrition target selection are explicit baseline assumptions introduced to make simulation possible. They are not canonical game rules.
- First-action time, rules comprehension, loss-sentence quality, rematch choice, spectator understanding, and human prediction accuracy remain pending.
- Screening samples are too small to call parameter balance statistically robust. These results rank the next experiments; they do not prove either concept is fun.

## Reproducibility

The complete reproducible bundle includes both Python harnesses, full detailed reports, aggregate JSON outputs, the 75-cell ROOST parameter sweep, replay checks, and the detailed generated trial data. The scripts are attached to the conversation as a ZIP bundle; they can be added to the repository under research/prototypes and research/results when the bundle is unpacked.

Source research and rationale remain in [CORE_GAMEPLAY_RESEARCH.md](CORE_GAMEPLAY_RESEARCH.md), and operational gates remain in [ROOST_TOLL_PLAYTEST_PLAN.md](ROOST_TOLL_PLAYTEST_PLAN.md).
