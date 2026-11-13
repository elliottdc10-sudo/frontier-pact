# Stage 1 v0.2.0 — First-Pass Rules Audit

**Status:** First-pass rules audit complete; second independent review pending  
**Ruleset under review:** Stage 1 Rules Packet v0.2.0  
**Map:** The Long Wind Greybox v0.1  
**Scope:** Region Control, Route Control, Objective Access, deterministic Stage 1 engine and scenario suite, diagnostic agents and tournament, and paper-test protocol  
**Decision:** No candidate advances. This audit does not authorize human sessions or approve final VORAVA rules.

## 1. Review method

This review cross-checked the three active v0.2.0 packets against:

- the exact node and edge definitions in `src/map/long-wind.ts`;
- the Stage 1 state model, legal-action generation, action validation, turn advancement, scoring, and terminal logic in `src/stage1/engine.ts`;
- the deterministic unit tests and S1–S10 adversarial scenario suite;
- the three diagnostic agent policies and 432-match mirrored-seat/rotated-initiative tournament;
- the v0.2 packet crosswalk and paper-test protocol.

The review looked for missing state definitions, actions that a facilitator would have to invent, differences between written and executable resolution, ambiguous scoring, seat asymmetry, and claims that exceeded what the tests demonstrate.

This is a first-pass document/code consistency review supplemented by a small fixed-policy diagnostic tournament. It is not a second independent human approval or a human playtest.

## 2. Rules-completeness result

### Region Control

The packet defines:
- nine eligible non-start regions and two immutable start anchors;
- public integer influence counts for both players;
- local majority control, neutral states, and contested ties;
- the exact one-marker action and its adjacency/reinforcement preconditions;
- immediate control updates, alternating actions, end-of-round scoring, and a fixed 12-round terminal condition.

The engine's region-controller and legal-action logic match those definitions for the reviewed cases. A player can expand from an immutable start or reinforce a region on which they already have influence, including a contested or opponent-led region.

### Route Control

The packet defines:
- eighteen eligible undirected routes and two immutable network roots;
- public influence counts per edge;
- strict-majority edge control and contested ties;
- start-connected active-network reachability;
- one-marker expansion or challenge from an edge incident to the active network;
- dormant disconnected claims, end-of-round scoring, and the fixed terminal condition.

The engine's active-network traversal, legal frontier, and connected-route scoring match the written model for the reviewed cases. A contested route can disconnect downstream claims, while a player can challenge a cut from an endpoint that remains connected to their start.

### Objective Access

The packet defines:
- two mobile teams per player and three public objectives;
- public team positions and exclusive/contested/unoccupied objective states;
- one team movement per action, with a simple connected path of at most two unweighted graph edges;
- no collision, blocking, capture, or permanent ownership;
- end-of-round exclusive-presence scoring and the fixed terminal condition.

The engine validates path starts, node existence, edge adjacency, repeated nodes, and the two-edge range. Its legal-action generator uses bounded unweighted breadth-first search, so a valid two-edge objective route is not hidden by weighted map-distance metadata.

**First-pass conclusion:** no blocking mismatch between the active v0.2.0 rule text and the reviewed engine behavior was found in the tested core state transitions. That does not prove strategic quality, fairness, or complete freedom from edge cases.

## 3. Findings and design risks

### F-01 — Objective Access v0.2 largely removes route-access friction

**Design risk**

In The Long Wind v0.1, all three public objectives are exactly two graph edges from either start. In addition, every objective is at most two graph edges from every other objective:

- North Windline to Open Measure: one edge.
- Open Measure to South Windline: one edge.
- North Windline to South Windline: two edges through Open Measure.

Because a team may traverse two edges per action and every edge is traversable, a team at any objective can reach either other objective in one action. Cross-links provide paths, but they do not create a meaningful travel-time or denial barrier in this rules model.

This is consistent with v0.2's choice to equalize initial objective access, but it narrows what the experiment can establish. It tests temporary objective presence, contesting, and rotation more than meaningful route-access strategy. Do not use Objective Access v0.2 as evidence that route topology itself creates competitive access decisions.

**Disposition:** retain v0.2 unchanged for the matched baseline; keep this risk visible in the packet and measure whether objective presence alone produces meaningful decisions. A different movement-range or route-gating rule would be a separate rules version and experiment, not a silent v0.2 tuning change.

### F-02 — Scripted counterplay is not proof of a comeback

**Evidence limit**

S6 verifies that a player who is behind has at least one legal response in the constructed state. It does not show that the response is strategically meaningful, changes the score trajectory, or creates a credible comeback.

**Disposition:** describe S6 as legal counter-move availability. Human sessions must record whether a trailing player can explain a plausible plan and whether that plan has a credible response from the opponent.

### F-03 — Deterministic replay is not player prediction

**Evidence limit**

S10 compares repeated executions of the same public action sequence. It establishes deterministic replay, not whether two human players can independently predict the same contested outcome.

**Disposition:** name the automated check deterministic replay. Preserve independent outcome prediction as a human comprehension measure in the paper-test protocol.

### F-04 — Edge-weight interpretation is now explicit across the packet set

The Long Wind weights are topology-analysis metadata. They do not affect Region Control adjacency or scoring, Route Control eligibility or scoring, or Objective Access movement. The v0.2 packets and crosswalk now state this explicitly, and the packet validator checks the contract.

**Disposition:** no further change required for v0.2. Keep map weight changes separate from rules changes.

### F-05 — Route Control shows a diagnostic initiative warning

**Diagnostic signal; not a balance verdict**

The latest CI tournament ran 432 deterministic matches across three fixed baseline policies (legal-random, score-greedy, and frontier-expansion), with mirrored seat assignments and rotated first-player fixtures. Each control model had 144 matches.

| Model | First mover wins | Second mover wins | Draws |
|---|---:|---:|---:|
| Region Control | 43 | 37 | 64 |
| Route Control | 41 | 76 | 27 |
| Objective Access | 42 | 37 | 65 |

For Route Control, the diagnostic agents produced 76 second-mover wins versus 41 first-mover wins and 27 draws. West/East seat outcomes were nearly even (58/59 wins, 27 draws), so the observed signal is associated with initiative in this fixed-policy sample rather than an obvious fixed-side advantage.

This is a strong question for the next test, not proof that Route Control is unfair or that a human second mover will have the same advantage. The tournament contains only three deterministic policies; its outcomes depend on their action heuristics, this v0.2 ruleset, the frozen map, and the fixture schedule.

**Disposition:** do not rebalance v0.2 from this result alone. Add a targeted initiative audit for Route Control: inspect action-by-action response opportunities, reproduce the signal across additional policy styles and seeds, and preserve mirrored seats. Human comparison must still measure perceived agency and fairness.

## 4. S1–S10 scenario coverage

The expanded scripted suite now exercises each model with a candidate-specific interpretation.

| Scenario | Region Control | Route Control | Objective Access |
|---|---|---|---|
| S1 Central pressure | A second marker contests the central region | Opposing connected routes can reach the central node | Opponent can occupy and contest the center |
| S2 Split flank | Influence can expand on both outer approaches | Two start-connected flank routes can be established | Two teams can occupy separate outer approaches |
| S3 Over-concentration | Repeated reinforcement remains one action per turn | Repeated route reinforcement remains one action per turn | Two teams stacked on one objective still score it only once |
| S4 Route denial | A contested region does not create route blocking; alternate legal expansion remains | A contested bridge disconnects downstream active routes | Shared paths and nodes remain traversable; shared objective presence contests scoring |
| S5 Alternate front / rotation | A player can expand to another front | A player can extend a connected network through another approach | A team can physically rotate from the center toward another objective |
| S6 Trailing response | A trailing player can issue a legal influence action | A trailing player can issue a legal connected-route action | A trailing player can contest a public objective |
| S7 Seat symmetry | Mirrored initial legal region frontiers match | Mirrored initial legal route frontiers match | Both starts have equal objective hop access |
| S8 Mirror response | Mirrored region claims produce mirrored control | Mirrored route claims produce mirrored active networks and scores | Mirrored opening positions resolve symmetrically |
| S9 Stall attempt | Repeated safe reinforcement still advances the fixed match clock | Repeated safe route reinforcement still advances the fixed match clock | Hold actions still advance the fixed match clock |
| S10 Deterministic replay | Same public sequence reproduces the same state | Same public sequence reproduces the same state | Same public sequence reproduces the same state |

This matrix is structural coverage, not an exhaustive adversarial strategy search. The scenarios are intentionally model-specific where a concept such as route denial has different meanings across the three rule systems.

## 5. Remaining independent-review gate

The packet crosswalk requires two independent reviewers to execute all three packets without inventing rules. This audit is only the first pass. No second independent human or external automated review is recorded against the merged v0.2.0 change.

Before a human comparison:
1. A second reviewer must independently read and execute each active packet and S1–S10, without relying on this audit's conclusions.
2. Any disagreement or facilitator-invented rule must be recorded and resolved in a new version before sessions.
3. The packet/map version and first-player schedule must be frozen.
4. Any participant session must be voluntary, privacy-minimizing, and appropriately supervised. For participants under 18, obtain the required guardian and supervising-adult approval before organized testing.

## 6. Decision

**First-pass mechanics/code consistency: PASS for the reviewed core cases.**  
**Second independent review: PENDING.**  
**Human playtesting authorization: NOT READY.**  
**Candidate selection: NONE.**

The active v0.2.0 set is suitable for a second independent rules review. No control model advances, and no claim is made that any model is fun, balanced, fair, or ready for production.
