# VORAVA Prototype Labs: TOLL P0 and ROOST Physics

**Run date:** 13 November 2026  
**Evidence status:** Corrected deterministic bot/simulation screening. Human playtest gates remain open.

## Decision summary

Neither concept passes its full automated P0 screen. The corrected code fixes a no-neighbor cohesion bug, measures isolated boids rather than fragment count, alternates bot seats in full-match comparisons, and reconciles recorded trial counts with their metadata.

- **TOLL Model A:** 1,000 matches. No 3+ round dead-player streaks under the code proxy and 2.009:1 spend/prize, but all matches exhausted the seven-node map and ended after 3.09 rounds on average.
- **TOLL Model B:** 1,000 matches. No early map exhaustion, but the aggressive archetype won 79.2% of its appearances. Spend/score was 1.303:1.
- **ROOST:** 75 main physics cells, 13 dynamics-only candidates, **zero combined gameplay candidates**, and zero full matches reaching the 20-bank objective across 12 reference plus 78 candidate-match checks. All 78 candidate checks conserved the 48-boid ledger.
- **Stacking trade-off:** the softer settings preserve closer stack/spread competition but score nothing; stronger settings allow banking but let the stack policy dominate. There is no tested scoring-and-counterplay band.

## TOLL P0 scorecard

| P0 instrument | Model A | Model B |
|---|---:|---:|
| 3+ consecutive dead-player rounds | 0% of matches | 0% of matches |
| Chips spent / score paid | 2.009:1 | 1.303:1 |
| Player-rounds spending ≤20% purse | 33.8% | 23.7% |
| Player-rounds spending ≥50% purse | 21.8% | 25.1% |
| Mean match length | 3.09 rounds | 5.62 rounds |
| Early full-board exhaustion | 100.0% | 0.0% |
| Aggressor strategy win share | 63.0% | 79.2% |

The dead-player measure is a heuristic based on purse below two chips and no meaningful one-chip target under a previous-opponent-bid proxy. It is not a human-agency measure. First-action time and the three-round rules-comprehension gate were not measured.

**TOLL decision:** no-go on both current configurations. Model A's objective supply/end structure fails. Model B's aggressive-policy advantage needs repair. Keep the models separate and rerun after formal rules edits.

## ROOST P0 scorecard

| Test | Result | Status |
|---|---|---|
| Split without dissolution | 13/75 dynamics cells | Intermediate pass only |
| 24-token hotspot readability proxy | 0/75 cells | Fail |
| Full-match checks | 12 reference + 78 candidate trials | Completed |
| 20-bank wins in those checks | 0 | Fail / not demonstrated |
| Combined gameplay candidates | 0/13 dynamics cells | Fail |
| Candidate-match conservation | 78/78 | Pass |
| Deterministic replay | 5/5 identical hashes | Pass for tested local build |
| Human prediction accuracy | Not measured | Requires moderated sessions |

### Stacking response exposes the conflict

At cohesion 1.80 and Scare 8.0, nine stacking exponents were tested. At exponent 0.82, stack/spread won 12–8 and the six full matches banked zero. At 0.83, the result was 14–6 with zero banking. At 0.84, stack won 18–2 and banking began, but the spread policy was already dominated. At 0.95, five of six full matches reached 20 banked, but stack won all 20 one-reveal control trials. No setting passed the combined gate.

## Scope and limitations

- TOLL is an automated deterministic bot tournament, not a human paper session. Model A and Model B remain separate assumptions because the original rules contain unresolved contradictions.
- ROOST uses a provisional force model, falloff, stack response, nest geometry, banking rule, and attrition selection to make simulation possible. It is not canonical gameplay code.
- The current ROOST control battery uses only stack and spread policies. Results do not establish how a diverse human population will play.
- The 24-token overlap statistic is a geometric proxy, not screenshot- or user-tested UI evidence.
- First-action time, rules comprehension, human prediction, loss attribution, spectator understanding, and voluntary rematch rates remain pending.
- These are screening experiments, not proof of fun, balance, or commercial viability.

## Reproduction

This is a historical result summary, not a runnable experiment package. The current repository snapshot contains this report and one incomplete base64 segment at `research/bundles/data/VORAVA_P0_LABS_BUNDLE.b64.00`. It does not contain the runnable `research/prototypes/` tree, raw CSV/JSON records, standalone lab reports, a complete ZIP archive, or the remaining bundle pieces and manifest required to reconstruct it. The reported results therefore cannot be independently reproduced from the checked-in materials.

Run commands from the bundle root; see the bundle README for Python requirements and exact commands.

Expected artifact paths cited by the original lab report, but not present in this repository snapshot:
- `prototypes/TOLL_P0_SIMULATION_REPORT.md`
- `prototypes/ROOST_PHYSICS_LAB_REPORT.md`
- `prototypes/results/toll/toll_archetype_tournament.csv`
- `prototypes/results/roost/roost_candidate_full_matches.csv`
- `prototypes/results/roost/roost_stack_bank_tradeoff.csv`
