# VORAVA Stage 1 — Rules Readiness and Structural Dry-Run

**Prepared:** 13 November 2026  
**Status:** Stage 1 packet set v0.2.0 and ten deterministic scenario dry-runs; human playtest not yet conducted  
**Experiment:** Stage 1 — region control vs route control vs objective-access contest  
**Map:** The Long Wind Greybox v0.1  
**Order protocol:** Alternating sequential turns; one action per player per round; first player rotated across matched sessions  
**Decision:** The naive shared-marker interpretation was rejected as isomorphic. A v0.2.0 matched packet set corrects the objective-movement interpretation; no candidate advances until independent rules review and human testing.

## 1. What was actually tested

This document records a rules-completeness and structural-isomorphism audit. It is not a report of human sessions, bot tournament results, observed fun, win rates, or statistical evidence.

The audit asks a prerequisite question: **Do the three candidate descriptions define different games clearly enough that a matched comparison could tell us something?**

The initial descriptions said only that region control contests places, route control contests connections, and objective access contests public objectives. They did not define legal actions, persistence, conflict resolution, scoring, or terminal conditions. A facilitator would have had to invent those rules.

The first dry-run therefore tested the simplest common-marker interpretation. It remains a valid warning: labels alone do not create distinct mechanics. The three new packets in [rules/](rules/README.md) now define different state, actions, legal frontiers, and scoring. They are hypotheses for review, not approved game rules.

## 2. Frozen Long Wind test topology

The paper-test board now uses the versioned [The Long Wind Greybox v0.1](../../docs/maps/LONG_WIND_GREYBOX_V0_1.md) and its [interactive topology workbench](../../map-workbench.html). This replaces the earlier prose-only abstraction with an exact, reproducible candidate graph. It remains a map-structure hypothesis, not approved production geography or a gameplay ruleset.

The frozen v0.1 graph contains:
- 11 strategic nodes and 18 undirected route links.
- West and East mirrored 1v1 start slots.
- Three approach bands: North Windline, Central Measure, and South Windline.
- Three candidate contest points: North Windline, Open Measure, and South Windline.
- Six lateral cross-links that permit route switching.
- No terrain, elevation, visibility, weather, resource, or movement modifiers.
- Abstract positive route weights only: Open Measure is 1.90 route units from either start; each flank candidate is 2.15 units away.

The central route is therefore shorter by 0.25 abstract units in this candidate. That number is not seconds, a movement cost, a scoring bonus, or proof that the center is correctly valued. The map data, exact coordinates, edges, weights, and mirror relationships are stored in `src/map/long-wind.ts` and structurally tested by `src/map/metrics.test.ts`.

The topology must remain frozen during a matched Stage 1 comparison. If it changes, increment the map version and restart or explicitly stratify the affected sessions. The rules packet should identify this exact graph version so a facilitator does not invent a different board.

## 3. Common Stage 1 test harness

These are experimental controls, not final game rules:

| Parameter | Stage 1 value |
|---|---|
| Players | 2 |
| Map | Frozen Long Wind graph overlay v0.1 |
| Information | Full information |
| Turn order | Alternating sequential |
| Action cadence | Exactly one control commitment per player turn |
| Initiative | Rotate first player across matched sessions |
| Seats | Mirror or rotate sides where possible |
| Economy | None |
| Passive income | None |
| Hidden information | None |
| Faction powers | None |
| Terrain effects | None |
| Match duration | Fixed in each candidate packet before sessions; do not tune mid-session |
| Recording | State ledger, action log, player prediction, actual resolution, short interview |

The harness controls the order protocol and removes unrelated systems. It does not require the three candidates to have identical strategic actions: the control object itself is the variable being tested. However, each candidate must state its action grammar and resolution completely.

## 4. Dry-run 1 — Is the current common-marker interpretation distinguishable?

### 4.1 Test interpretation

A literal minimum interpretation of the current descriptions is:

1. The board exposes three named targets: North, Central, and South.
2. On each turn, a player places one influence marker on one target.
3. Markers persist.
4. A target is controlled by the player with more markers.
5. A tie is neutral.
6. At the end, controlled targets award points.

Under that implementation:
- calling the targets regions produces the region-control model;
- calling the targets routes produces the route-control model;
- calling the targets objectives produces the objective-access model.

The action set, legal choices, state transitions, counterplay, and scoring are identical. Only the nouns change.

### 4.2 Result

**Result: Structural failure.**

**The three candidates are isomorphic under this interpretation.** They cannot be meaningfully compared as separate control models. Any difference in player preference would be driven by presentation or wording, not by a different strategic system.

This is not evidence that any of the three models is bad. It is evidence that the current candidate definitions are incomplete.

### 4.3 Consequence

Do not run human sessions using only the common-marker interpretation. It would waste participant time and create false confidence. The three candidates need genuinely different operational definitions before recruitment.

## 5. What each candidate must specify to become a real prototype

The following are required design questions, not approved answers.

### A — Region control

A playable region-control packet must define:

1. The exact regions on the graph and their boundaries.
2. Whether a player may act in any region or must expand from a connected friendly region.
3. Whether control is based on presence, influence majority, exclusive occupation, or another explicit state.
4. Whether a controlled region can be contested, neutralized, or recaptured.
5. Whether regional control is permanent, temporary, or checked at fixed scoring moments.
6. Whether connected regions matter, and exactly how.
7. What a region is worth and why central and flank values are comparable.
8. What happens when a player loses a region and whether meaningful actions remain.
9. How a player can answer concentrated regional pressure.
10. The terminal condition and tie resolution.

**Primary falsification test:** can a player who concedes the center still create a credible flank plan, and can a player who loses a flank re-enter the contest without an arbitrary comeback bonus?

### B — Route control

A playable route-control packet must define:

1. The exact route edges and endpoints.
2. Whether a player controls a link, a complete corridor, a crossing, or access through a network.
3. Whether routes can be occupied, influenced, blocked, shared, bypassed, or contested.
4. Whether a route requires continuous connection to a player's start.
5. How lateral links and alternate paths work.
6. Whether control of a route affects movement, access, scoring, or only the control score.
7. What happens when a key route is contested or lost.
8. Whether one chokepoint can lock out nearly all meaningful actions.
9. How much redundancy is sufficient for recovery.
10. The terminal condition and tie resolution.

**Primary falsification test:** can a player lose one major crossing and still rotate through a viable alternative, while the opponent's route investment remains valuable rather than becoming meaningless?

### C — Objective-access contest

A playable objective-access packet must define:

1. The exact public objectives and their positions.
2. Whether access means adjacency, a connected path, presence, temporary control, or reaching a threshold.
3. Whether objectives are scored once, repeatedly, or at scheduled checkpoints.
4. Whether an objective can be contested after access is established.
5. Whether objective access persists after a player leaves the area.
6. Whether objectives have fixed or changing values.
7. Whether one objective can dominate because of centrality or access distance.
8. How the losing player can shift pressure to another objective.
9. How score attribution remains understandable.
10. The terminal condition and tie resolution.

**Primary falsification test:** do objectives create meaningful shifts in attention without turning the map into a repetitive race from one scoring marker to another?

## 6. Adversarial scenario suite

These scenarios must be played against every complete candidate packet. They are prompts for testing, not recorded outcomes.

| ID | Scenario | What the facilitator checks |
|---|---|---|
| S1 | **Central rush:** one player commits early to Central Measure. | Is the center useful but answerable? Are North and South credible? |
| S2 | **Split flank:** one player pressures North while retaining a South option. | Can a player create multi-front pressure without an automatic advantage? |
| S3 | **Over-concentration:** one player invests nearly every early action in one target. | Does concentration create a readable weakness? Can the opponent exploit it? |
| S4 | **Route denial:** one player attempts to deny the opponent's preferred crossing. | Is denial counterable? Does one denial remove all agency? |
| S5 | **Late rotation:** a player abandons a losing contest and switches bands. | Is switching legal, understandable, and strategically useful? |
| S6 | **Trailing player:** one player is behind at the midpoint. | Can they identify a plausible plan, not a forced catch-up bonus? |
| S7 | **Seat swap:** repeat the same opening with sides and first player reversed. | Does the same strategic choice remain viable? |
| S8 | **Mirror response:** each player copies the other's first commitment. | Does the system produce a meaningful next decision or a deadlock? |
| S9 | **Stall attempt:** a player repeatedly avoids the main contest. | Is there a clear reason the match progresses and ends? |
| S10 | **Rules prediction:** pause before a contested resolution and ask both players to predict the outcome. | Can both independently explain the same result? |

For every scenario, record:
- exact starting state;
- exact action sequence;
- legal alternatives available at each turn;
- expected outcome stated before resolution;
- actual outcome;
- counterplay available to the trailing player;
- rules questions and facilitator interventions.

## 7. Candidate packet acceptance gate

A candidate is not ready for a human comparison until all boxes are checked:

- [ ] Exact map graph, node/region IDs, edge IDs, and mirrored starts are attached.
- [ ] All legal actions and preconditions are listed.
- [ ] Every state change is deterministic and fully specified.
- [ ] Control, contest, recapture, and tie rules are explicit.
- [ ] Scoring and terminal condition are explicit.
- [ ] At least one worked example covers a contested state.
- [ ] At least one opponent response is shown.
- [ ] S1–S10 can be run without facilitator invention.
- [ ] A player can explain why an action was legal and what it changed.
- [ ] A losing player has at least one plausible line of continued play.
- [ ] Mirrored seat and first-player variants are defined.
- [ ] The candidate is structurally different from the other two for a gameplay reason, not merely renamed target labels.

## 8. Matched human-session plan after the packets pass

Do not ask one participant to play all three models back-to-back in one long session. Use separate, counterbalanced sessions to reduce learning and fatigue effects.

Minimum pilot structure:
- Recruit pairs voluntarily; use anonymized participant codes.
- Use the same instruction time, map sheet, materials, facilitator script, and interview questions.
- Counterbalance candidate order across pairs.
- Rotate first player and mirrored starting side.
- Do not teach an optimal opening.
- Ask for a prediction before contested resolutions.
- Interview players separately where practical.
- Record observable behavior separately from interpretation.
- Do not record names, school details, contact details, precise location, or unrelated personal information.
- Follow applicable school, guardian, and venue rules when recruiting minors. Do not record audio or video by default.

A small pilot is for discovering rule defects and decision patterns, not for claiming statistical significance. Expand the sample only after the first sessions show that the rules are understood and the measures are useful.

## 9. Current findings and decision

### Findings

1. The original common-marker interpretation was structurally isomorphic: changing only the labels on three persistent markers did not create three distinct games.
2. The initial v0.1 packets gave each model different state/action structures, but the objective-access packet treated abstract weighted route distances as movement costs even though the map schema defines those weights only as topology-analysis metadata.
3. The active v0.2.0 packet set preserves v0.1 as a historical record and re-issues all three candidates under one matched version. Region and Route control mechanics are unchanged; Objective Access now uses an unweighted maximum of two graph edges per survey-team action.
4. All three public objectives are two graph edges from either start in The Long Wind Greybox v0.1. The v0.2 movement rule therefore gives both seats identical initial topological access without interpreting map weights as movement points.
5. The Stage 1 engine and expanded S1–S10 scenario suite execute all three active v0.2.0 models. S4 now distinguishes actual network cuts in Route Control from the absence of route blocking in the other models; S7–S10 cover all three models. The suite is still a scripted structural check, not an exhaustive strategy search or a human prediction exercise.
6. Objective Access v0.2 gives every public objective a one-action route from every other public objective. This deliberately supports rapid rotation but may flatten the map's route topology; it must be treated as a falsification question in human sessions.
7. No human playtest has been conducted. No participant preference, fun, fairness, win-rate, balance, or rematch claim is made.

### Decision

**INCONCLUSIVE — no candidate advances.** The v0.2.0 packets are ready for independent rules-completeness review, not yet approved for human comparison. Before recruiting participants, two independent reviewers must execute each packet and S1–S10 without inventing rules, identify remaining ambiguity, and confirm that the same map and test controls are used. Human sessions must remain voluntary, privacy-minimizing, and appropriately supervised.

### Evidence boundary

The automated evidence consists of deterministic scripted tests against the Stage 1 engine. It is not an AI tournament, a human experiment, or a statistical balance study. Passing tests shows that the tested actions and state transitions execute consistently in the current engine. It does not establish strategic quality, player comprehension, fairness, or enjoyable competition.

## 10. Updated packet readiness status

The active matched comparison set is **Stage 1 Rules Packet v0.2.0**, built against the exact Long Wind Greybox v0.1:

- [Region Control v0.2](rules/REGION_CONTROL_RULES_V0_2.md) uses persistent influence on nodes. Its mechanics are unchanged from the v0.1 hypothesis.
- [Route Control v0.2](rules/ROUTE_CONTROL_RULES_V0_2.md) uses persistent influence on edges and scores only start-connected routes. Its mechanics are unchanged from the v0.1 hypothesis.
- [Objective Access v0.2](rules/OBJECTIVE_ACCESS_RULES_V0_2.md) uses two mobile survey teams per player and temporary exclusive presence at public objectives. Each action traverses at most two unweighted graph edges.
- [v0.2 Packet Crosswalk](rules/STAGE1_RULES_PACKET_CROSSWALK_V0_2.md) records the common controls and mechanical differences.
- [Rules packet index](rules/README.md) retains the original v0.1 documents for historical traceability and identifies v0.2.0 as active.

The packets share 12 rounds, one action per player per round, full information, no economy, no randomness, and a 36-point maximum per round. The shared maximum normalizes the score scale, not balance or strategic value.

**Current decision remains inconclusive.** This first-pass audit finds the mechanics executable and the scenario suite model-complete, but a second independent reviewer is still required before human sessions. The scripted S6 case checks only that a trailing player has a legal response; S10 checks deterministic replay, not independent human outcome prediction. Any human sessions must remain appropriately supervised, voluntary, and privacy-minimizing. Do not change the map or timing protocol during a matched comparison.

## 11. Executable dry-run result

The active v0.2.0 packets have a separate deterministic engine in [src/stage1](../../src/stage1/README.md). It is isolated from the legacy core and the production browser page. The ten-scenario suite in `src/stage1/scenarios.test.ts` covers central pressure, split flanks, over-concentration, model-specific route-denial behavior, alternate-front expansion or late rotation, legal counter-moves for a trailing player, mirrored seat access, mirrored responses, repeated safe actions/stalling, and deterministic replays across all three models. S10 verifies reproducibility of an action sequence; it does not test whether human players can independently predict its outcome.

The engine unit tests additionally verify that all three objective nodes are reachable within two graph edges from the West start, that longer paths are rejected, that scoring and terminal behavior remain deterministic, and that an invalid action does not mutate the input state. CI runs these tests together with the repository's packet validator.

A separate deterministic tournament runs 432 matches across three fixed diagnostic policies, with mirrored seats and rotated initiative, and reports model, seat, and first-player outcomes. In the current screen, Route Control produced 76 second-mover wins, 41 first-mover wins, and 27 draws across 144 matches; Region Control and Objective Access were much closer on initiative. This is a hypothesis-generating warning about Route Control response timing, not proof of human unfairness or a reason to rebalance without further testing.

These checks are implementation-level evidence only. They are not evidence of fun, fairness, balance, human comprehension, or rematch intent.

**Decision remains inconclusive: no model advances.** The next gate is independent review of the v0.2.0 packets, then appropriately supervised, voluntary, privacy-minimizing human sessions.

