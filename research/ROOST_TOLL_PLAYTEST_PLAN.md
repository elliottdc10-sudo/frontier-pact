# ROOST / TOLL Prioritized Playtest Plan

## Turning three rounds of research into a falsification schedule

**Date:** November 12–13, 2026
**Status:** Operational plan. Every gate below is a measurement, not an opinion. Nothing here assumes ROOST or TOLL is fun.
**Grounding documents:**
- [MASTER_GAME_DESIGN_DOSSIER.md](MASTER_GAME_DESIGN_DOSSIER.md) — concept specs (sections 8–9), formal rules audit (11), staged roadmap (12.4), shared kill criteria (12.3), server architecture (13), test plans (18).
- [HABIT_AND_RETENTION_RESEARCH.md](HABIT_AND_RETENTION_RESEARCH.md) — round two: session architecture (11–20 minute web session), onboarding requirements, telemetry plan, ethical guardrails.
- [CORE_GAMEPLAY_RESEARCH.md](CORE_GAMEPLAY_RESEARCH.md) — round three: all-pay overdissipation evidence, Blotto abstention equilibrium, swarm-control experiments, decision-time research, playtesting-methodology evidence.

This document converts those findings into a **prioritized, scheduled, instrumented playtest program**. It extends the dossier's Stage 0–6 roadmap; it does not replace it. Priorities:

- **P0 — falsify now.** Cheapest tests of the biggest kill risks. If these fail, the concept changes, not the tuning.
- **P1 — validate the core loop.** The dossier's readability/rematch/loss-sentence gates, now with concrete instruments.
- **P2 — session and market fit.** Retention-round constraints applied: session length, onboarding, habit loop.
- **P3 — scale and modes.** FFA, teams, matchmaking — only after P0–P2 pass.

---

# 1. What changed because of the research rounds

The retention round (P2 priorities) and core-gameplay round (P0 additions) changed the plan in six concrete ways:

1. **TOLL's economy-survival metrics are promoted to P0.** The all-pay literature says overdissipation is the *default* behavior of this contest structure, not an edge case ([Gneezy & Smorodinsky](https://rady.ucsd.edu/_files/faculty-research/uri-gneezy/all-pay-auctions.pdf)). The paper test must measure whether players go "dead" (empty purse, no meaningful options) and whether +4 income prevents it.
2. **ROOST's physics sweep starts from the coherent end.** The shepherding experiment showed low cohesion broke performance for *both* control schemes while high cohesion stayed steerable ([arXiv:2611.03548](https://arxiv.org/html/2611.03548)). The parameter search direction is reversed: find the readable band from the coherent side.
3. **Commit time is now a readability instrument, not just a timer.** The chess decision-speed evidence says long deliberation signals illegibility ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13187726/)). Rising commit times across rounds = the game is getting less legible as it gets scarcer.
4. **Every match must fit the 3–6 minute web-session window** (2–3 games per 11–20 minute session per the Poki 2026 data), enforced as a P2 gate.
5. **The playtest loop itself follows the industry evidence:** blind, moderated, think-aloud, 5–8 strangers per iteration, iterate between rounds ([GameDesign.gg](https://gamedesign.gg/articles/playtesting-methods/)); recruiting strangers is the operational bottleneck to build first ([GUR 2023 survey](https://gamesuserresearch.com/the-2023-playtest-survey/)).
6. **Zero-bid/abstention rounds are treated as equilibrium behavior to design around** (Blotto evidence), and the ghost/history layer is treated as the load-bearing mechanism that makes abstention legible — both get explicit instrumentation.

---

# 2. TOLL paper prototype (Stage 1) — P0

**Cheapest falsification of the biggest structural risks.** No software. Index cards, a drawn graph, a ledger.

## 2.1 Pre-test repairs (gate zero)

The dossier's formal rules audit (section 11) found contradictions that make a legal match impossible. These must be settled *in writing* before any session, because a test is invalid if two players interpret the rules differently:

| # | Contradiction to resolve | Decision required |
|---|---|---|
| 1 | Ownership persistence | Does a won junction stay won (Model A) or re-open every round (Model B)? |
| 2 | Toll payout model | One-time score on capture, recurring score while held, or recurring chip income while held? |
| 3 | Three-front cap | Does the cap count junctions *contested* this round, or junctions *defended* (including held ones)? The sample match and the rules text disagree. |
| 4 | Tie/jackpot timing | Does a tie's toll value carry into a jackpot immediately, or only if tied again? |
| 5 | Attrition order | (ROOST parallel) When a round has both banking and attrition, which resolves first? For TOLL: does income arrive before or after the flip? |
| 6 | Final-round double | Does the "double value" apply to tolls collected, junction values, or both? |

Recommendation: run **Model A (ownership persists) and Model B (re-contest)** as two separate paper prototypes, one session each, before choosing. The Blotto evidence predicts Model B (constant re-contest) produces more abstention equilibrium; Model A produces more hoarding. Both are testable in one afternoon.

## 2.2 Session protocol (per the methodology evidence)

- **5–8 participants, strangers to the project, two per match** (1v1). Mixed skill: some strategy-game players, some not.
- **Blind and moderated:** do not teach strategy. Observe what they discover.
- **Think-aloud during allocation phases** (with consent, recorded).
- 1v1 matches to 12 rounds. Each participant plays at least two matches.
- **Moderator logs every round:** purse totals, every allocation, ties, jackpots, ownership changes, and time-per-allocation.
- Post-match: the loss-sentence interview (below), unprompted rematch choice observed.

## 2.3 P0 instruments and gates

| Instrument | Gate (P0) | Failure interpretation |
|---|---|---|
| **Dead-player count:** rounds where a player has <2 chips and cannot meaningfully contest | Zero matches where a player is dead for 3+ consecutive rounds | All-pay attrition is killing agency — income/floors must change before anything else |
| **Spend-to-prize ratio:** total chips burned / total tolls scored, per match | Track and report; lab reference 2–5× over-prize in single-prize all-pay | If TOLL runs much higher, the economy leaks; near 1×, tension has broken — investigate what made bidding safe |
| **Bimodal behavior:** distribution of per-round total spend across players | Both poles (hoard, overspend) present; neither dominant across the whole cohort | One dominant pole = broken economy (jackpots not deterring hoards, or income not deterring overspend) |
| **First-action time** (dossier 12.3) | Meaningful first bid < 30 s from rules-explanation end | Rules are illegible on first contact |
| **Rules-comprehension check** | 100% of pairs play 3 rounds without a rules dispute | A dispute invalidates the match — fix the rules text, re-run |

## 2.4 P1 instruments (same sessions, secondary)

- **Loss sentence:** 4 of 5 first-time losers can name the specific decision they would change (dossier 12.3).
- **Unprompted rematch:** > 50% of pairs rematch voluntarily (dossier 12.3).
- **Yomi evidence:** did either player visibly adjust to the other's pattern by round 8 (moderator note)? Did they consult the public history/purses when deciding?
- **Jackpot health:** did any single jackpot become the only rational target (dossier risk 9.9)? Moderator flags it live.
- **Commit-time trend:** allocation time rising across rounds = illegibility signal (round-three evidence).
- **Post-match one-tap survey:** "What would you have changed?" — the answer quality *is* the loss-sentence gate.

---

# 3. ROOST physics lab (Stage 2) — P0

**The flock must be tuned before humans evaluate it.** Bot/self-play sweeps first; humans only inside readable parameter bands.

## 3.1 Phase A: deterministic parameter sweep (no humans)

Build the flock-only simulation with a parameter dashboard and instrumented telemetry (dossier 12.2: centroid, heading distribution, fragment count, density, active boids per fixed timestep).

**Sweep direction — from the coherent end** (shepherding evidence: high cohesion steerable, low cohesion collapses):

1. Start at high cohesion / moderate separation (one coherent ball). Verify: can two opposing token sets produce a *visible* split and a *visible* bank under bot control?
2. Decrease cohesion stepwise. At each step, run the standard bot battery (below). Stop when readability breaks.
3. Record for each parameter cell: fragment count over time, split success rate, bank rate per round, time-to-first-bank, and whether 24 tokens (FFA load) stay visually separable.

**Bot battery (per parameter cell):**
- Stack-vs-spread: two bots, one stacks 3 tokens, one spreads — does either dominate? (dominant-strategy kill criterion)
- Momentum test: does placing ahead of motion beat placing on the center? (the momentum-play skill layer)
- Split test: can a single Scare reliably divide the flock? At what cohesion does splitting become "dissolving"?
- Attrition math: verify 12 rounds / 2-boid attrition / 20-bank end states are mutually consistent (dossier risk 8.12: attrition-before/after-banking changes endgame math — fix the order now).

**Gate (P0): a readable parameter band exists where** (a) splits are possible but the flock does not dissolve, (b) no single bot pattern dominates, (c) deterministic replay of the same seed + placements reproduces the identical event log (hash-verified — dossier 13.6 golden tests). If no band exists, the force model itself is wrong — do not proceed to humans.

## 3.2 Phase B: solo human readability test (in the band)

- 5–8 participants, one at a time, moderated think-aloud.
- **The prediction instrument (readability gate, dossier 12.3):** before each reveal, the participant states aloud where they expect the flock to move and why. Moderator scores each prediction: correct / partially correct / wrong. **Gate: prediction accuracy above chance and improving across 5+ rounds.**
- Free-play vs. a scripted "loud AI" (telegraphed placements) for the first two matches — the round-two onboarding hypothesis (a readable opponent manufactures the "I predicted him" moment).
- **Commit-time trend** per round (legibility signal).
- Post-session interview: "Why did the flock do that?" — can they attribute cause to a specific token (dossier 8.10: can a human understand why a movement happened)?

## 3.3 Phase C: 1v1 human matches (P1)

Only after Phase B passes. Two strangers, full 12-round match, instrumented:

- **All P1 gates** (loss sentence 4/5, rematch > 50%, no dominant pattern across the cohort).
- **Spectator comprehension** (dossier 12.3): a non-playing observer watches a 30-second reveal clip and must identify who outplayed whom without a tutorial.
- **Comeback viability:** log win rate by deficit bucket at halfway (dossier 12.3) — no universal threshold, estimate from data.
- **Match duration distribution** vs. the 10–16-minute hypothesis (dossier 8.4) and the 3–6-minute web target (round two, section 5 — note these conflict; the web-session data says the *outer* bound is what matters: if the median match exceeds ~8 minutes, the session-fit gate below fails).

---

# 4. Session-fit and onboarding gates (Stage 3→4 boundary) — P2

Applied to whichever concept survives P0–P1. From the retention round:

| Gate | Source | Measure |
|---|---|---|
| **Match length ≤ 3–6 min median** (hard ceiling ~8 min) | Poki 2026 session data (11–20 min sessions, 2–3 games) | Median + distribution of match durations |
| **First-session funnel:** load → first input → first reveal → match end, drop-off per step | Poki/Roblox onboarding guidance; Playkovo metrics | Funnel telemetry from the first playable |
| **Bounce:** < 10 s sessions tracked separately mobile/desktop | Playkovo | Bounce rate by platform |
| **Onboarding duel winnable by ~anyone** (no-death principle) | Poki (Subway Surfers precedent) | First-match win rate for new players vs. loud AI |
| **Reveal within 60–90 s of gameplay start** | Round-two FTUE hypothesis | Funnel telemetry |
| **Telemetry from round two, section 11** (D1/D7, drop-off curve, rematch rate, AI-backfill share, streak share) | Playkovo + our plan | Standing dashboard from the first multiplayer build |

**Ethical guardrails active during all tests** (round two, section 10): no purchasable certainty, no streak insurance, no expiring earned rewards, notifications carry information not loss, daily goals reward play not behavior shaping.

---

# 5. Scale and modes (Stage 5–6) — P3

Only after P0–P2 pass, in this order:

1. **FFA 3–4 players (TOLL first — it is cheaper to extend the paper test):** measure bidder-count overdissipation directly (does per-player spend-to-prize rise with player count, as the lab predicts?). Test kingmaking and denial-coalition behavior (dossier 9.9). **FFA income scaling is an explicit hypothesis to measure, not assume.**
2. **ROOST FFA 3–4 players:** 12–16 tokens on one reveal — visual-noise gate (dossier 8.12); denial-only viability under attrition (the dossier's own doubt in 8.8).
3. **Private lobbies + rematch UI** before any matchmaking (dossier 8.8/9.7).
4. **2v2 (post-launch candidate)** — shared-purse secret allocation for TOLL; shared-nest secret tokens for ROOST. Treat teammate collision as a first-class risk (dossier 9.7).
5. **Matchmaking/rating (OpenSkill candidate, dossier 13.4) + AI backfill** — cold-start protection (round two, section 7.3): never show an empty lobby.
6. **Population-scale telemetry:** D1/D7/D30, retention trend, ad-load A/B (rewarded-video only, Poki guidance), cohort analysis.

---

# 6. Schedule and staffing (realistic, per the GUR survey norms)

The industry norm is 2–5 external playtests per year for established studios; this project's advantage is that P0 tests are nearly free. Proposed cadence:

| Week | Track | Activity |
|---|---|---|
| 0 | TOLL | Rules repair workshop (2.1). Write both models' exact rule texts. |
| 1 | TOLL | Paper sessions A: Model A and Model B, 5–8 strangers, P0 instruments. |
| 2 | TOLL | Iterate on failures; second paper session cohort. **Go/no-go checkpoint A.** |
| 1–3 (parallel) | ROOST | Phase A parameter sweep + bot battery (engineering, no testers). |
| 3 | ROOST | Phase B solo readability sessions (if the band exists). |
| 4 | ROOST | Phase C 1v1 matches. **Go/no-go checkpoint B.** |
| 5 | Both | Comparative synthesis against the same gates; concept decision (dossier 12.4 stage 3). |
| 6+ | Winner | Session-fit build (P2 gates) with telemetry. |

**Recruiting pipeline (the known industry bottleneck):** build a standing roster now — friends-of-friends, local strategy/board-game groups, Discord communities — rotating cohorts so each session has fresh strangers. Keep every session to 1–3 hours (survey norm), recorded with consent, and always end with the one-tap "what would you change?" survey.

**Moderator kit:** consent forms, recording setup, the loss-sentence interview script ("What did you think would happen? Why did it happen? What would you change?"), the round-ledger sheets (TOLL) and prediction-score sheets (ROOST), and the gate tables from this document printed for live scoring.

---

# 7. Decision rules (what the results mean)

- **Both concepts pass P0–P1:** run the comparative synthesis (week 5) and choose the product identity on the evidence — the dossier's central recommendation (TOLL first as paper falsification; ROOST as the differentiated digital candidate) then resolves into one build.
- **TOLL fails P0 (economy unsalvageable on paper):** ROOST proceeds alone; TOLL's auction layer may survive as a subsystem (e.g., a bidding phase inside a ROOST-adjacent game) but is not a standalone product.
- **ROOST fails Phase A/B (no readable band):** TOLL proceeds as the controlled alternative (the dossier's own fallback, section 1.1); Frontier Pact remains an engineering reference.
- **Both fail:** the shared design thesis (secret commit → reveal → resolve → diagnose) is challenged, not just its two instantiations. Return to the concept stage with the failure data — that is the cheapest outcome to detect and the most valuable.

Every gate in this document is falsifiable with the instruments named, every instrument maps to a numbered risk in the dossier or a research finding with a source, and nothing is scheduled that depends on the concepts already being fun.

---

# 8. Corrected automated P0 screening pass (13 November 2026)

The complete scripts, eight regression tests, detailed reports, raw CSV records, aggregate JSON summaries, and console logs are included in the [VORAVA P0 reproducible lab bundle](bundles/VORAVA_P0_LABS_REPRODUCIBLE_BUNDLE.zip). Install/run instructions are in [prototypes/README.md](prototypes/README.md); the standalone decision summary is [PROTOTYPE_LAB_RESULTS.md](PROTOTYPE_LAB_RESULTS.md).

- **TOLL:** 2,000 deterministic bot matches, 1,000 per rules model. Model A exhausted the seven-node board in every match (3.09 mean rounds). Model B did not exhaust the map early but the aggressive archetype won 79.25% of appearances. There were zero 3+ round dead-player streaks under the previous-revealed-bid code proxy. Spend/prize was 2.009:1 for Model A; spend/score was 1.303:1 for Model B. First-action time and rules comprehension remain unmeasured because they require human participants. Decision: no-go on both configurations pending rule/economy revision.
- **ROOST:** 75 physics cells; 14 preliminary split/stability candidates; zero 24-token hotspot readability candidates. All 450 one-reveal policy trials banked zero boids. The representative full-match test banked any boids in only one of eight matches (eight boids), and none reached 20. Three targeted candidate settings produced 24 no-score ties and zero banking, so their policy balance is inconclusive. Five of five replay checks matched and eight of eight representative match ledgers conserved the 48-boid count. Decision: do not advance to human PvP; fix objective delivery and active counterplay first.
- **Code corrections:** isolated boids no longer receive phantom cohesion/alignment toward arena origin; nest entry is detected along movement segments during the reveal; match conservation is accumulated across each round; and the TOLL one-chip proxy uses the previous revealed opponent allocation. The candidate full-match check now labels no-score ties as inconclusive rather than a balance pass.
- **Evidence boundary:** ROOST's force law, token field falloff, stack exponent, nest geometry, banking rule, and attrition selection remain baseline assumptions used to operationalize underspecified rules. They are not approved final mechanics. Bot results cannot pass human prediction, comprehension, loss-sentence, spectator, or rematch gates.

## 8.1 Immediate iteration order

1. Repair TOLL Model A's exhausted objective supply/end structure and Model B's aggressive-strategy advantage without merging the payout models.
2. For ROOST, tune nest access and force placement so a visible bank occurs during an ordinary reveal; add active counter-Lure and Scare bot policies.
3. Re-run deterministic replay, conservation, and full-match tests after each rules or force-model change.
4. Only then run 5–8 first-time participants with blind moderation. Measure first-action time, rules disputes, movement predictions, loss-sentence quality, spectator understanding, and voluntary rematches.
