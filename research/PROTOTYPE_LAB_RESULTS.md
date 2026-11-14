# VORAVA Prototype Labs: TOLL P0 and ROOST Physics

**Run date:** 13 November 2026  
**Evidence status:** Corrected deterministic bot/simulation screening. Human playtest gates remain open.

## Decision summary

Neither concept passes its full automated P0 screen. TOLL has structural problems in both documented rule interpretations. ROOST has preliminary split/stability cells, but objective banking is not occurring consistently enough to test full-match balance.

## TOLL: 2,000 bot matches

Five archetypes were paired across all 25 pairings, with 40 seeds per pairing for each of two rule models.

| Result | Model A: permanent one-time acquisition | Model B: recurring re-contestable control |
|---|---:|---:|
| Matches | 1,000 | 1,000 |
| Mean match length | 3.09 rounds | 5.619 rounds |
| Full-board exhaustion before round 12 | 100% | 0% |
| 3+ round dead-player streaks | 0 matches | 0 matches |
| Spend / prize or score | 2.009:1 | 1.303:1 |
| Aggressor strategy win share | 63.0% | 79.25% |

**Decision: no-go on both configurations.** Model A exhausts all seven objectives after about three rounds. Model B avoids permanent map depletion but the aggressor bot dominates the tested population. The dead-player result is only a simulation proxy; it does not measure perceived agency. First-action time and rules comprehension still need humans.

**Detailed report availability:** The standalone TOLL report and its source files are absent from this checkout. This file is the available results summary; see [bundle status](bundles/README.md).

## ROOST: 75 parameter cells, plus full-match follow-up

| Result | Outcome |
|---|---:|
| Parameter cells | 75 |
| Preliminary split/stability candidates | 14 |
| 24-token hotspot readability candidates | 0 |
| One-reveal stack/spread bot trials | 450 |
| One-reveal trials with any banked boids | 0 |
| Ahead-of-motion Lure momentum trials won | 90/90 |
| Deterministic replay checks | 5/5 identical |
| Representative full-match ledgers conserved | 8/8 |
| Representative full matches reaching 20 banked | 0/8 |
| Targeted candidate full matches | 24, all no-score ties |

**Decision: do not advance to human PvP.** The 14 cells are preliminary low-sample physics screens, not playable parameter settings. The representative full-match test banked any boids in only one of eight runs (eight boids, below the 20-bank goal); the targeted candidate checks produced 24 ties with no banking, making policy balance inconclusive. The 24-token hotspot proxy also fails in every cell.

**Detailed report availability:** The standalone ROOST report and its source files are absent from this checkout. This file is the available results summary; see [bundle status](bundles/README.md).

## Corrections made to the lab code

The reproducible source fixes several issues discovered during review:

1. Isolated boids no longer receive a false cohesion/alignment target at arena origin `(0, 0)` when their neighborhood is empty.
2. Nest capture is checked along each movement segment during the reveal, so a boid crossing a nest between frame endpoints is not missed.
3. ROOST conservation checks accumulate across round boundaries.
4. TOLL's one-chip “meaningful option” proxy uses the opponent's previous revealed bids, not its current hidden allocation.
5. Candidate full-match checks distinguish no-score deadlocks from actual policy-balance passes.

The earlier lab summary recorded eight passing unit tests and successful Python compilation, but the corresponding tests, source, and run instructions are not present in this checkout. See [bundle status](bundles/README.md).

## Evidence boundary

These are deterministic bot and simulation tests. They are not human playtests, production game builds, or evidence of commercial novelty. TOLL's ownership/payout models remain separate. ROOST's force law, falloff, stack exponent, nest behavior and attrition target selection are explicit baseline assumptions used to make an underspecified proposal executable. No human prediction, rules-comprehension, first-action, loss-sentence, spectator, or rematch gate has passed.

## Reproducibility status

The only tracked archive material is the 10,000-character first base64 fragment at [VORAVA_P0_LABS_BUNDLE.b64.00](bundles/data/VORAVA_P0_LABS_BUNDLE.b64.00). It does not decode into a complete ZIP. The archive's remaining pieces, extraction instructions, prototype source, standalone reports, and raw CSV records are absent from this checkout. These results are available as a written summary only and should not be described as independently reproduced until the missing artifacts are restored; see [bundle status](bundles/README.md).
