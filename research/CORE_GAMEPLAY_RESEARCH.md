# Core Gameplay Research

## Round three of the game-design research program: experimental evidence on TOLL's economy, ROOST's control model, WEGO pacing, and how to playtest both

**Date:** November 12–13, 2026
**Status:** Research archive entry. Design translations below are hypotheses until playtested, per the evidence standards in [README.md](README.md).
**Relationship to prior rounds:** Round one ([MASTER_GAME_DESIGN_DOSSIER.md](MASTER_GAME_DESIGN_DOSSIER.md)) established motivation theory, emergence, WEGO commitment, and the ROOST/TOLL concept specs. Round two ([HABIT_AND_RETENTION_RESEARCH.md](HABIT_AND_RETENTION_RESEARCH.md)) covered habit formation, retention, and session architecture. This round goes **inside the match**: it pulls laboratory evidence on all-pay contests (TOLL's exact economic structure), Colonel Blotto allocation (TOLL's multi-front bidding), human-swarm control performance (ROOST's core interaction), decision-time vs decision-quality (turn timer design), GTO vs exploitative play (yomi layers), and WEGO design case studies. It closes with the playtesting-methodology evidence that grounds the companion [ROOST_TOLL_PLAYTEST_PLAN.md](ROOST_TOLL_PLAYTEST_PLAN.md).

## Evidence labels

[EXPERIMENT] controlled study with measured outcomes · [OBSERVATIONAL] log/field analysis without randomization · [INDUSTRY CASE] company postmortem or platform report · [DESIGN THEORY] practitioner framework · [OUR HYPOTHESIS] our translation, unvalidated.

---

# 1. All-pay auctions: the laboratory evidence on TOLL's victory tax

TOLL's defining rule — **every chip bid is spent, win or lose** — makes it a member of the all-pay contest family. This is one of the best-studied structures in experimental economics, and the lab results are directly material to TOLL's economy design.

## 1.1 The Gneezy & Smorodinsky experiment

In a repeated all-pay auction with a 100-point prize, 120 participants across 15 sessions (4, 8, or 12 bidders, 10 rounds each), the results were dramatic ([Gneezy & Smorodinsky, "All-pay auctions — an experimental study"](https://rady.ucsd.edu/_files/faculty-research/uri-gneezy/all-pay-auctions.pdf)) **[EXPERIMENT]**:

- **Total bids exceeded the prize in 141 of 150 rounds.** With 8 or 12 bidders, revenue exceeded the prize in 99 of 100 rounds. Revenue ranged from **two to five times the prize value**.
- Overbidding was worse with more bidders in round 1 (average revenue 250 points with 4 bidders; 490 with 12) — **more contestants means more overdissipation**.
- Experience helped but did not solve it: revenue declined with repetition (with 12 bidders, from 490 to 240 points, a 50% decrease) yet stayed above the prize even in the final round.
- Winning bids were often close to the full prize value (average winning bids 87–95 of 100).

## 1.2 Bimodal bidding: people either abstain or go big

A 2025 experiment on all-pay auctions with negative spillovers found the same signature across treatments: **bid distributions are bimodal** — a mass of players bidding near zero and a mass bidding aggressively — rather than the smooth mixing that risk-neutral Nash equilibrium predicts ([Journal of Economic Behavior & Organization](https://ideas.repec.org/a/eee/jeborg/v239y2025ics0167268125003749.html)) **[EXPERIMENT]**. The authors connect the pattern to reference dependence and loss aversion, and note quantal response equilibrium fits the data better than Nash.

## 1.3 What this means for TOLL

**[OUR HYPOTHESIS]** The dossier's risk list (section 9.9: all-pay attrition, hoarding dominance) is not merely possible — it is the *predicted default behavior* of this economic structure:

1. **Expect overdissipation, not calculated spend.** The TOLL sample match imagines players making surgical, optimal bids. The lab says real people collectively burn two to five times the prize value in all-pay contests, and the "winner's regret" the dossier wants players to feel will be *the norm*. This is partly a feature (costly commitments create the game's tension) and partly a lethal bug (a purse that hits zero removes the player's ability to act — the anti-snowball principle run backwards).
2. **The flat +4 income is doing critical safety work.** With overdissipation as the default, flat income is not a "lever" — it is the purse floor that keeps a losing player in the game. The playtest must specifically measure whether +4/round is enough to prevent "dead player" states by round 8 of 12.
3. **Bimodal behavior is equilibrium-consistent, so the game must make both poles interesting.** Some players will hoard (bid zero), some will overspend. TOLL's design must give both a live game: jackpots punish universal hoarding; income floors punish universal overspending. If one pole dominates across a whole playtest cohort, the economy is broken.
4. **FFA will overdissipate harder than 1v1.** The bidder-count result (more bidders → more overdissipation) predicts 8-player FFA will be far more attritional than the 1v1 rules assume. FFA chip income may need to scale with player count — an explicit playtest measurement, not an assumption.
5. **A "spend-to-prize ratio" instrument should be added to the TOLL paper test.** Total chips burned per point of toll scored, per round. The lab gives a reference range (2–5×); if TOLL's ratio runs higher, the economy is leaking; if near 1×, players have found a safe equilibrium the design did not anticipate — check what broke the tension.

---

# 2. Colonel Blotto: what happens on multiple fronts at once

TOLL is a network-constrained Blotto variant (dossier section 9.8). The Chowdhury, Kovenock & Sheremeta experiment (128 subjects, 2-player constant-sum Blotto, 8 battlefields, asymmetric budgets, 15 periods per treatment) tested both lottery-style and **auction-style (deterministic highest-bid-wins)** resolution — the latter being TOLL's rule ([experimental investigation of Colonel Blotto games](https://ueaeprints.uea.ac.uk/id/eprint/37021/1/Blotto.pdf)) **[EXPERIMENT]**:

- In the deterministic auction treatment, the equilibrium prediction for the weaker-budget player is **to allocate zero to a given battlefield with probability 0.4** — abstention from most fronts is not a pathology; it is optimal play.
- Equilibrium strategies in the auction treatment are **non-uniform mixed strategies**: randomize which battlefields you contest, and how hard, so the opponent cannot exploit a pattern.

**[OUR HYPOTHESIS]** Two consequences for TOLL:

1. **Zero-bid rounds are equilibrium behavior and must be designed for, not against.** The TOLL rules already make a zero allocation legal (section 9.2); the design must ensure it is *legible* (an empty round should still read as a poker tell, not a dead turn). The ghost/history layer and public purses do this work — they are not decoration, they are the mechanism that makes abstention informative.
2. **The 3-front cap is a mixed-strategy accelerator.** Blotto equilibrium involves randomized front selection; the cap concentrates the randomization into a small menu, which should make reads *easier* for humans (fewer possibilities to model) — but also makes dominant-pattern detection faster. The playtest should track whether any front-count pattern (always 3, always 1, alternating) becomes an exploit against the whole cohort.

---

# 3. Human-swarm control: the evidence behind ROOST's token abstraction

## 3.1 The shepherding experiment

A within-subjects VR study (24 participants) had operators guide 25 simulated boids into a pen via a robot helper, comparing two control schemes under high- and low-cohesion flock dynamics ([arXiv:2611.03548](https://arxiv.org/html/2611.03548)) **[EXPERIMENT]**:

- **Discrete, high-level commands dramatically outperformed continuous low-level control.** Operators using shepherding motion primitives (Flank Left/Right, Drive, Stop — the system computed trajectories from the flock's geometry) penned an average of **20 boids versus 10 for teleoperation** (F(1,23)=76.55, p<.001, ηp²=0.769).
- **Workload nearly halved:** NASA-TLX overall workload 9.66 with primitives versus 11.87 with teleoperation (F(1,23)=33.12, p<.001).
- **Flock cohesion was a main effect, not an interaction:** high-cohesion flocks were penned far more often than low-cohesion flocks (ηp²=0.787), and low-level control performance collapsed specifically under low cohesion.

## 3.2 What this means for ROOST

**[OUR HYPOTHESIS]**

1. **The discrete token design is validated in direction.** ROOST asks players to place a small number of discrete Lure/Scare influences rather than steer continuously — exactly the high-level-command structure that doubled performance and halved workload in the lab. The alternative (direct boid or force-field steering) is the teleoperation trap.
2. **Cohesion is the readability dial, and "too dispersed" is the worse failure.** The study's low-cohesion condition produced the worst performance for *both* interfaces, while high cohesion was steerable by either. Combined with the dossier's risk list (section 8.12: excessive cohesion → tug-of-war; insufficient cohesion → unbankable cloud), the asymmetry suggests the safe parameter band leans **coherent**. The physics lab sweep (playtest plan, Track B) should start from the coherent end and move down until readability breaks, not the reverse.
3. **The force model still needs its own readability proof.** The shepherding study used goal-directed primitives computed from flock geometry; ROOST uses raw additive forces. The validated part is the discrete-command abstraction and the cohesion effect — not the specific force falloff. The physics lab must test whether additive lure/scare forces give players the same "it went where I pushed it" legibility.

---

# 4. Decision time versus decision quality: turn-timer evidence

A 2026 analysis of 215,000+ moves across ~3,600 professional chess games (Classical, Rapid, Blitz; all players 2500+ Elo; quality judged by Stockfish 17 at depth 22) found a **robust negative association between time spent on a move and the measured quality of that move** — faster decisions were better decisions, across all time controls, even controlling for position complexity, evaluation gap, and clock pressure ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13187726/)) **[OBSERVATIONAL — move-level log analysis; the authors interpret longer times as reflecting subjectively perceived difficulty, not that thinking hurts)**.

**[OUR HYPOTHESIS — handle with care.]** The chess result does not say "rush players." Its honest reading for ROOST/TOLL timer design:

1. **Long deliberation is a symptom, not a cure.** When players spend the full 40-second phase every round, it likely signals the decision felt illegible or high-stakes — a readability problem, not a thinking problem. Commit-time-per-round is therefore a **readability instrument**: rising commit times across rounds mean the game is getting *less* legible as it gets scarcer.
2. **Early commit should be free.** If a player commits in 10 seconds, never punish them with a "waiting…" dead zone — show something (ghost layer, opponent stats, flock history). The Zeigarnik guidance from round two applies: the reveal interval is anticipation, not latency.
3. **Measure the commit-time-vs-outcome correlation in playtests.** If, like chess, faster committers do not play worse, the 40-second phase may be over-generous; if slower committers systematically lose, timer pressure is manufacturing errors — tune the phase length from data, not the 40-second guess.

---

# 5. GTO versus exploitative play: why the yomi ladder is stable

Poker's competitive ecology maps almost one-to-one onto ROOST/TOLL's intended mind games ([Scientific American](https://www.scientificamerican.com/article/the-nash-equilibrium-is-the-optimal-poker-strategy-expert-players-dont-always-use-it/)) **[DESIGN THEORY + expert practice]**:

- **Optimal (equilibrium) play is a defensive baseline** — unexploitable, but not maximally profitable.
- **Exploitative play wins more against predictable opponents** — and simultaneously makes the exploiter *more* exploitable (deviating from equilibrium opens a counter-hole).
- Expert practice: start near baseline, exploit observed deviations, adjust when opponents adjust. People even exhibit predictable post-win repetition (documented in rock-paper-scissors) that a reading opponent can counter.

**[OUR HYPOTHESIS]** This is the formal version of the yomi layers in dossier section 9.4, and it carries two design commitments:

1. **Predictability must be the exploit, and the ghost layer is how players find it.** ROOST's ghost layer and TOLL's public allocation history are the game's "opponent notes" system — the mechanism by which exploitable patterns become *findable*. If playtests show players not consulting the history layer, the yomi game is not functioning.
2. **Both equilibrium-poles must remain viable.** If one counter-style (e.g., always-spread, always-hoard) beats everything, the ladder collapses to one rung — the dominant-strategy kill criterion (dossier 12.3) applies.

---

# 6. WEGO design case studies

- **Frozen Synapse (Mode 7 Games):** the design process was multiplayer-first and radically iterative — "interesting decisions the whole time" was the stated goal; mechanics were added only on a proven base, and ideas that did not fit the core loop were discarded ([Game Developer postmortem](https://www.gamedeveloper.com/design/the-secrets-behind-i-frozen-synapse-i-s-gameplay-success)) **[INDUSTRY CASE]**. Its Secure mode — bidding for territory — is a direct precedent for TOLL-style sealed allocation ([bit-tech interview](https://bit-tech.net/reviews/gaming/pc/frozen-synapse-interview/1/)).
- **Into the Breach (Subset Games):** enemies broadcast their exact next move; there are no hit chances — the player loses only to their own misreads, never to hidden dice ([design analysis](https://blogofarcanesecrets.wordpress.com/2018/03/09/into-the-breach-and-dynamic-puzzles/)) **[INDUSTRY CASE]**. This is the published proof that legible determinism can carry a strategy game's entire difficulty — the property the dossier's explainable-losses principle wants for ROOST/TOLL.

---

# 7. Playtesting methodology: what the industry actually does

This section grounds the companion playtest plan.

## 7.1 The method menu

From the complete methods guide ([GameDesign.gg](https://gamedesign.gg/articles/playtesting-methods/)) **[DESIGN THEORY, industry-consensus]**:

- **Match the test type to the stage:** concept/paper tests validate decisions, trade-offs, and scoring (not feel or timing); greybox tests validate the core loop; first-time-user tests validate onboarding and comprehension; large-sample telemetry tests validate balance and progression; betas validate population-scale behavior.
- **Blind, moderated, think-aloud sessions of 5–8 testers per iteration, iterating between rounds rather than batching.**
- **Internal testers are contaminated** by prior exposure and shared design vocabulary; comprehension, onboarding, and first-impression questions require strangers.
- **Moderated sessions reveal reasoning** (why players did things); unmoderated/telemetry sessions reveal behavior at scale. "Telemetry shows what happened; moderated sessions explain why."
- Paper prototypes **can** test whether decisions are interesting and legible — but cannot test feel, timing, or spectacle.

## 7.2 Industry practice benchmarks

The 2023 Games User Research playtest survey (200+ studios invited; researchers, producers, QA, artists responded) **[INDUSTRY CASE — survey]** ([GUR survey](https://gamesuserresearch.com/the-2023-playtest-survey/)):

| Measure | Finding |
|---|---|
| Players per playtest | Almost half of teams: **10 or fewer**; others: 100–2,000 |
| External playtests per year | Most teams: **2–5** — less than one every two months |
| Typical duration | Most common: **1–3 hours** |
| Methods | Surveys most common; **moderated testing and interviews ≈ 50% of responses**; internal playtests the most common source of feedback overall |
| Biggest pain point | **Recruiting appropriate participants**; also analysis capacity |

**[OUR HYPOTHESIS]** The implication for this project: the dossier's plan of small, frequent, controlled human tests (Stage 3) matches industry norms, and the constraint to manage is *recruitment of strangers* — not test volume. A standing roster of rotating external testers (friends-of-testers, Discord recruits, local gamers) is the operational bottleneck to build first.

---

# 8. Synthesis: what round three changes

| # | Finding | Source type | Changes |
|---|---|---|---|
| 1 | All-pay contests overdissipate 2–5× by default; more bidders = worse | [EXPERIMENT] (Gneezy & Smorodinsky) | TOLL economy needs income floors validated as safety-critical; add spend-to-prize instrument; expect bimodal hoard/spend behavior; scale FFA income |
| 2 | Blotto equilibrium includes abstaining from most fronts | [EXPERIMENT] | Zero-bid rounds are features; history/ghost layer is the mechanism that makes abstention legible |
| 3 | Discrete high-level swarm commands doubled performance, halved workload | [EXPERIMENT] (shepherding) | ROOST token abstraction validated in direction; physics sweep starts from the coherent end; force-model legibility still needs its own proof |
| 4 | Longer deliberation ≠ better decisions (chess) | [OBSERVATIONAL] | Commit time is a readability instrument; never punish early commits; tune phase length from data |
| 5 | Exploiting makes you exploitable (GTO vs exploitative) | [DESIGN THEORY] | Ghost/history layer is load-bearing for the yomi game; track whether players consult it |
| 6 | Industry playtests are small, frequent, moderated | [INDUSTRY CASE] | Confirms dossier Stage 3; prioritize stranger recruitment pipeline |

The single most consequential result is #1: **TOLL's victory tax is not a tuning detail — it is the known-overdissipating structure of the entire mechanic family, and the +4 flat income is the only guardrail between "tension" and "dead player."** The playtest plan below (companion document) therefore promotes economy-survival metrics to P0.

---

# 9. Source index

| # | Source | Type | Used for |
|---|---|---|---|
| 1 | [Gneezy & Smorodinsky — All-pay auctions: an experimental study](https://rady.ucsd.edu/_files/faculty-research/uri-gneezy/all-pay-auctions.pdf) | Academic experiment | Overdissipation, bidder-count effects, learning over rounds |
| 2 | [JEBO — All-pay auctions with negative spillovers and bimodal bidding](https://ideas.repec.org/a/eee/jeborg/v239y2025ics0167268125003749.html) | Academic experiment | Bimodal bidding, QRE fit, loss aversion |
| 3 | [Chowdhury, Kovenock & Sheremeta — Experimental Investigation of Colonel Blotto Games](https://ueaeprints.uea.ac.uk/id/eprint/37021/1/Blotto.pdf) | Academic experiment | Deterministic multi-front allocation, abstention equilibrium |
| 4 | [arXiv:2611.03548 — Shepherding-inspired human-swarm interaction](https://arxiv.org/html/2611.03548) | Academic experiment | Discrete commands vs teleoperation, cohesion effects, workload |
| 5 | [PMC — Speed and quality of complex strategic decisions](https://pmc.ncbi.nlm.nih.gov/articles/PMC13187726/) | Academic (log analysis) | Decision time vs move quality in chess |
| 6 | [Scientific American — GTO vs exploitative poker](https://www.scientificamerican.com/article/the-nash-equilibrium-is-the-optimal-poker-strategy-expert-players-dont-always-use-it/) | Expert practice analysis | Yomi ladder stability, predictability as the exploit |
| 7 | [Game Developer — Frozen Synapse design postmortem](https://www.gamedeveloper.com/design/the-secrets-behind-i-frozen-synapse-i-s-gameplay-success) | Industry case | Multiplayer-first iteration, Secure-mode bidding precedent |
| 8 | [bit-tech — Frozen Synapse interview](https://bit-tech.net/reviews/gaming/pc/frozen-synapse-interview/1/) | Industry case | WEGO design philosophy, random hands |
| 9 | [Blog of Arcane Secrets — Into the Breach and dynamic puzzles](https://blogofarcanesecrets.wordpress.com/2018/03/09/into-the-breach-and-dynamic-puzzles/) | Design analysis | Legible determinism precedent |
| 10 | [GameDesign.gg — Playtesting methods guide](https://gamedesign.gg/articles/playtesting-methods/) | Industry-consensus guide | Test types, sample sizes, moderated think-aloud |
| 11 | [Games User Research — 2023 Playtest Survey](https://gamesuserresearch.com/the-2023-playtest-survey/) | Industry survey | Playtest practice benchmarks, recruiting pain point |

## Limitations

- Gneezy & Smorodinsky's auction had a *single* common-value prize per round; TOLL has multiple junctions with different values and network access — a Blotto-all-pay hybrid, strictly harder than either lab game. The overdissipation direction transfers; the magnitude will differ.
- The shepherding study used a robot helper with geometry-computed primitives, not raw force tokens; ROOST's force model remains unvalidated as such.
- The chess time-quality result is observational; causality (perceived difficulty driving longer times) is the authors' interpretation.
- All game-design-theory sources (yomi, WEGO cases) are practitioner knowledge, not experiments.
- Nothing here proves TOLL or ROOST is fun. Every section ends in a hypothesis that the companion playtest plan is designed to falsify.
