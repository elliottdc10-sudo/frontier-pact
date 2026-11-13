# 24. Map-Native Core-Rules Comparison Dossier

**Status:** Comparative research protocol. The map-native direction is provisional; no final action system, timing model, economy, scoring system, or victory condition is approved.

## Purpose and decision boundary

VORAVA's current direction is a geography-driven competitive strategy game. Its six authored maps should be functional play spaces, not decorative skins around the legacy 5×5 hex prototype. The central strategic question is:

> Which regions, routes, and crossings should I control or threaten, and how do I preserve alternatives when an opponent contests them?

The immediate design question is narrower: **what form of player commitment creates the strongest readable, competitive route contest?**

Compare two deliberately small rule structures:

- **Prototype A — Route-Control Contest:** players make a bounded set of positional commitments to regions, routes, or objectives.
- **Prototype B — Simultaneous Route Orders:** players submit a bounded set of hidden route or positional orders, reveal them together, and resolve them deterministically.

These are test structures, not complete rules. Their action counts, costs, timing, contest resolution, map access, and victory conditions still need to be specified before play. The experiment must not assume that simultaneous planning is superior merely because ROOST and TOLL used it.

A successful outcome may be to advance A, advance B, combine a carefully isolated element only after separate validation, revise both, or reject both and test a third structure. **Do not force a winner.**

This dossier does not authorize a full build, select factions, approve ranked play, or lock the final ruleset. Keep `index.html` unchanged during this research phase.

## 1. What the evidence already says

### 1.1 The previous ROOST and TOLL screens are completed historical evidence

The corrected 13 November 2026 automated lab summary is recorded in [Prototype Lab Results](../../research/PROTOTYPE_LAB_RESULTS.md).

- **TOLL:** 2,000 bot matches were run across two tested rules models. Model A exhausted its seven-node board in every match, with a mean of 3.09 rounds. Model B avoided that early exhaustion but the aggressive archetype won 79.2% of appearances. Neither tested model passed the current P0 screen. Human comprehension and rematch measures were not tested by bots.
- **ROOST:** 75 physics parameter cells and 13 dynamics-only candidates were screened. No tested cell produced a combined candidate passing the scoring-and-counterplay criteria. None passed the 24-token hotspot readability proxy, and zero of 78 full-match trials reached the proposed 20-boid banking target. Conservation and deterministic replay checks did pass in the tested runs.

These results reject the **tested configurations under their stated assumptions**, not every possible use of the ideas. They do not establish that all-pay allocation, simultaneous commitment, or flock simulation is universally bad. They do show that the old implementations should not be the active VORAVA build target without a materially different hypothesis and new evidence.

The archived [ROOST/TOLL Prioritized Playtest Plan](../../research/ROOST_TOLL_PLAYTEST_PLAN.md) remains useful for understanding the prior experiments and their instruments. It is not the current implementation roadmap. The main research index also notes that the full lab bundle cannot currently be independently reconstructed from the main checkout; preserve that provenance limitation and do not claim the missing scripts and raw ledgers are runnable.

### 1.2 Transfer principles, not old mechanics

| Historical work | Potentially transferable hypothesis | Do not carry forward unchanged |
|---|---|---|
| Frontier Pact / legacy hex | Regional control, route connectivity, map selection, state-transition architecture | Fixed 5×5 board, passive income compounding, current troop/fort/depot/march rules, current AI and victory logic |
| ROOST | Bounded commitments, opponent prediction, simultaneous reveal as one timing candidate, transparent causal feedback | Shared neutral flock, boid-force rules, stack/spread control, banking and attrition rules |
| TOLL | Multi-front attention allocation, public action history, deliberate commitment | All-pay purse depletion, tested junction payout models, auction rules as the default contest |
| FRACTURE | Optional hidden information or scenario objectives, if later tests justify them | Hidden motives as a requirement for the first competitive ruleset |
| Six-map atlas | Authored geography, crossings, passes, route choices, landmarks and distinct spatial pressures | Treating map art as a complete gameplay graph without explicit route data |

Do not quietly combine mechanics from different historical concepts. A hybrid is a new prototype and needs its own rules packet and tests.

## 2. Separate the contested object from the order-timing model

The first draft described “Route-Control Contest” and “Simultaneous Route Orders” as two prototype alternatives. That framing mixes two independent design questions:

- **Control model:** what is the player competing to control or influence?
- **Order model:** when and how are player actions submitted and resolved?

A route-control game can use sequential turns, simultaneous orders, or fixed planning windows. A region-control game can use those same timing models. Do not interpret the following as mutually exclusive complete game pitches.

### 2.1 Axis A — what players contest

Test three control models as separate alternatives. Keep the timing protocol constant during this comparison.

#### A1 — Region-control contest

Players contest named places or regions. Routes define access and positioning but are not themselves the primary controlled objects.

Questions:
- Do regions have distinct strategic value because of their position, neighbors, and objective access?
- Does the center dominate the flanks on The Long Wind?
- Can a player concede one region and preserve useful options elsewhere?
- Does regional control create an interesting contest without passive income or compounding power?

Failure signal: players simply take the same highest-value region in every match, or the authored route topology barely changes their plans.

#### A2 — Route-control contest

Players contest connections: crossings, passes, corridors, ramps, or links between strategic regions. Regions remain anchors for objectives and orientation, but the network is the main strategic object.

Questions:
- Do players choose among routes with meaningful cost, exposure, timing, or access trade-offs?
- Are alternate routes genuinely viable?
- Can a player rotate after losing a crossing?
- Does control of a route create options without permanently locking the opponent out?

Failure signal: one bridge or pass becomes mandatory, players ignore alternatives, or losing one edge removes nearly every meaningful action.

#### A3 — Objective-access contest

Players contest public objectives, while regions and routes determine who can reach, contest, or maintain access to them. This can create strategic urgency without requiring permanent ownership of every place.

Questions:
- Does objective access make the map network matter?
- Can a player switch pressure between objectives?
- Does an objective become the only rational focus?
- Can a player recover after losing the first contest?

Failure signal: objectives become decorative score markers and players simply rotate among them without meaningful opponent-reading or route decisions.

### 2.2 Axis B — when orders resolve

Only after choosing one or two plausible control models should the order-timing alternatives be compared.

#### B1 — Sequential initiative

Players alternate actions or action batches. Counterplay is visible and immediate.

Potential advantages: easier causal attribution, simpler validation, lower hidden-information burden.

Risks: first-player advantage, excessive reaction chains, downtime, or initiative becoming the dominant resource.

#### B2 — Simultaneous sealed orders

Players submit bounded orders privately, then reveal and resolve them through explicit deterministic rules.

Potential advantages: prediction, commitment, and simultaneous planning without a high-actions-per-minute race.

Risks: ambiguous resolution, hidden-order overload, deadline/disconnect complexity, and results that feel arbitrary if the causal sequence is not clear.

#### B3 — Fixed planning windows with low-frequency orders

Players queue orders within a disclosed window. The server closes input, validates the orders, resolves a batch, and opens the next window.

Potential advantages: deliberate pacing and urgency without continuous twitch input.

Risks: the deadline may dominate strategy, browser tabs/devices may behave differently, and reconnect policy becomes part of competitive fairness.

#### B4 — Continuous real-time orders

Players issue commands while the authoritative simulation continues to advance.

This is a later candidate only if human tests show that continuous timing materially improves the desired experience. It adds input-speed, network-latency, background-tab, reconnect, and server-tick requirements. Do not assume it is required because the legacy prototype called itself real-time.

### 2.3 The experiment matrix

| Contested object | Sequential initiative | Simultaneous sealed orders | Fixed planning windows |
|---|---|---|---|
| Region control | Candidate | Candidate | Candidate |
| Route control | Candidate | Candidate | Candidate |
| Objective-access contest | Candidate | Candidate | Candidate |

The matrix describes possible combinations, not nine prototypes that all need to be built. Use a staged experiment to avoid changing multiple dimensions at once.

### 2.4 Leading test intersection, not selected rules

The current strongest *test candidate* is:

**Route control × simultaneous bounded commitments.**

It maps directly to the Threaded Isles, Divided Current, and Black Divide; it can also be stress-tested on the open Long Wind. It may express route planning, opponent prediction, limited strategic attention, and deterministic resolution.

It is not approved. The strongest counterargument is that sequential initiative may create clearer action/reaction and better causal understanding. Fixed planning windows may provide the desired tension with less hidden-order complexity. The comparative test must be allowed to reject the leading candidate.

A later objective-access test can determine whether public objectives create better competitive pressure than persistent route/region control. Hidden objective forecasts and fog-of-war systems are not needed for this first comparison.

## 3. Hold the experiment constant

Within each comparison, use the same underlying map, objective locations, starting seats, strategic vocabulary, and approximate decision budget wherever possible. During the control-model comparison, hold order timing constant. During the timing comparison, hold the selected control model constant. Do not give a favored candidate a prettier map or more polished interface.

The first baseline should be **The Long Wind**, because its open-field structure is intended to provide a comparatively clean spatial baseline. After the baseline test, challenge the surviving structure on one materially different map such as **The Threaded Isles** or **The Black Divide**. A ruleset that only works on one map is not yet a coherent VORAVA core.

For each map, freeze and version:
- strategic region IDs and geometry;
- route-edge IDs, endpoints, passability, and any explicit route cost;
- crossings, chokepoints, and alternate-path relationships;
- objective locations and access conditions;
- legal start slots and tested rotations or mirrors;
- map variant and rules configuration;
- the rendered-map version used by participants.

Rendered geography and gameplay topology must remain separate. A river, ridge, terrace, or visual crossing has no gameplay effect unless the map data explicitly represents it.

### Controlled variables

Hold constant where possible:
- rules explanation time and facilitator script;
- player count, team structure, and participant experience bands;
- map version, objectives, and start-side rotation;
- number of meaningful decisions offered during the test;
- prototype material quality and feedback detail;
- match time allowance and post-match interview;
- observation and scoring method.

If A and B require different match cadence, document the difference rather than pretending it is controlled. Run the order of A/B tests in counterbalanced schedules to reduce fatigue and learning effects. Do not ask every participant to test both systems in a single long sitting.

## 4. Research questions

The comparison must answer these questions in order:

1. **Comprehension:** Can a new player explain the objective, legal commitments, and basic resolution?
2. **Agency:** Do different choices produce meaningfully different positions or future options?
3. **Counterplay:** Can an opponent identify and execute a plausible response to a strong positional move?
4. **Topology sensitivity:** Do different map structures create different plans without requiring unrelated map-specific rules?
5. **Causal clarity:** Can both players explain why an order or commitment succeeded, failed, or changed the map?
6. **Fairness:** Are start position, route distance, access, and objective timing comparable under tested rotations or mirrors?
7. **Comeback agency:** After losing access to a key route or region, can a player still make consequential decisions?
8. **Replayability:** Do repeated sessions produce different strategic plans, adaptation, and counter-strategies?
9. **Production feasibility:** Can the rules be simulated, replayed, tested, and represented clearly in a browser without building unnecessary local-unit systems?

A concept pitch is not evidence of a playable loop. A bot win rate is not evidence of human comprehension. A beautiful map is not evidence of strategic fairness.

## 5. Stage A — control-model comprehension and paper comparison

Before playable tests, write matched concept packets for the three contested-object models: region control, route control, and objective-access contest.

Use The Long Wind as the initial baseline. Keep the order protocol identical across the three packets. An alternating sequential protocol is a practical first control because it makes the action sequence easy to inspect; it is a test control, not an endorsement of sequential play. Counterbalance starting seats and record any first-action effects.

Each packet must contain:
- one-sentence premise and objective;
- initial map and what each player knows;
- the repeated decision cycle;
- the exact object being contested;
- the complete legal action/commitment list;
- costs, limits, eligibility, and what control grants;
- the common order protocol used in this stage;
- conflict and tie resolution;
- scoring, victory, draw, and test time limit;
- two worked examples, including one contested route/objective;
- one plausible opponent response;
- one known exploit or unresolved risk;
- a clear list of remaining unknowns.

Ask participants to explain what they are competing to control, identify legal actions, and predict the outcome of a prewritten state. Record misunderstandings before correcting them.

The first pilot is for ambiguity and obvious failure detection. It is not a final winner-selection exercise and should not be used to claim statistical significance from a small sample.

## 6. Stage B — compare order timing with the control model held constant

After Stage A, choose one or at most two control models that pass the initial comprehension and counterplay gates. Do not choose solely from preference or a small pilot score.

Using the same map, objectives, action vocabulary, and scoring assumptions, compare:

1. **Sequential initiative:** alternating actions or batches.
2. **Simultaneous sealed orders:** bounded orders lock, reveal, then resolve under explicit rules.
3. **Fixed planning windows:** bounded low-frequency orders are submitted in a window and resolved together.

Keep the control object constant. If route control is carried forward, do not also change the action list, terrain system, economy, and victory condition while comparing timing.

Each timing packet must define:
- when an order may be submitted and revised;
- whether an order is public, private, or telegraphed before resolution;
- who can respond and when;
- how deadlines and late submissions work;
- the canonical state snapshot used for simultaneous resolution, if applicable;
- deterministic conflict and tie handling;
- what happens when a target changes or a route becomes unavailable;
- timeout, disconnect, surrender, draw, and terminal-state handling;
- what event history is shown to players and observers.

**Continuous real-time submission is deferred.** Test it only if the first three models fail to express the desired play or if human tests specifically identify a benefit that cannot be achieved with fixed windows. If tested, the authoritative server clock, input-latency fairness, background-tab behavior, reconnect, pause policy, and tick model become required experiment variables.

Compare comprehension, ability to anticipate an outcome, counterplay, decision burden, time pressure, invalid/late orders, action attribution, reconnect tolerance, and voluntary rematch. Do not treat the fastest model as the best model.

After choosing a provisional timing structure, test it on a second map with materially different topology: The Threaded Isles for crossing networks or The Black Divide for separated passes.

## 7. Evaluation rubric and confidence

Rate each dimension from 1 to 5. Every score must include an observed example and a confidence label. Scores organize evidence; they do not turn a small qualitative pilot into statistical proof.

| Dimension | 1 — Serious weakness | 3 — Mixed / unresolved | 5 — Strong evidence |
|---|---|---|---|
| Comprehension | Players cannot explain goal or basic resolution. | Goal is understood; important actions need clarification. | New players independently explain objective, actions, and consequences. |
| Meaningful agency | Decisions are forced or rarely change state. | Some decisions matter, but obvious choices remain. | Multiple consequential choices have visible trade-offs. |
| Strategic diversity | One opening or route pattern dominates observed play. | Multiple plans appear, but one may be stronger. | Distinct plans remain viable and adapt to opponent behavior. |
| Counterplay | Strong moves have no timely, understandable response. | Responses exist but are costly or narrow. | Opponents can identify and execute plausible responses. |
| Map portability | Rules only work on one map or need bespoke exceptions. | A second map works after notable tuning. | The same core rules create different but fair spatial decisions across distinct maps. |
| Fairness | Outcomes appear driven by seat or structural access. | Suspected differences need further repetitions. | Rotated/mirrored tests show no unexplained structural advantage in tested conditions. |
| Outcome explanation | Players cannot explain key events. | Main turning point is understood; details remain unclear. | Both players can reconstruct important resolutions. |
| Loss agency | Losing player sees no meaningful alternative. | A plausible alternative is identified but feels weak. | Losing player describes a credible different plan and voluntarily wants another match. |
| Replayability | Repeated matches converge on one sequence. | Some variation exists but may be superficial. | Opponent choices and map topology create meaningful variation. |
| Interaction fit | Players struggle with the controls or wait excessively. | Controls work but timing/UI needs revision. | Interaction supports the decision cadence and keeps critical information visible. |
| Production feasibility | Rules cannot be specified or tested within realistic scope. | A feasible path exists but key risks remain. | Core can be simulated, secured, replayed, and maintained within explicit scope. |

Confidence labels:
- **High:** repeated across independent sessions and supported by multiple evidence types.
- **Medium:** repeated pattern but limited sample, unresolved confound, or incomplete observation.
- **Low:** one or two examples, facilitator impression, or preference without behavioral evidence.

Do not average confidence away. A high score with low confidence is a lead, not validation.

## 8. Metrics to define before a session

For every numeric metric, state numerator, denominator, observation window, and limitations.

| Measure | Operational definition | Does not prove |
|---|---|---|
| Objective teach-back | Participants accurately restating the objective ÷ participants tested. | Fun or strategic depth. |
| Rule prediction | Correct predictions on prewritten map states ÷ questions answered. | That all states are understandable. |
| Invalid-action rate | Invalid attempts ÷ all action attempts, with cause categories. | That every rejection is a design flaw. |
| Route-choice diversity | Distinct meaningful route/region plans observed, grouped by map and version. | That all plans are equally strong. |
| Counterplay recognition | Tested strong-move situations with a player-identified legal response ÷ situations tested. | That the response is sufficient in every state. |
| Seat effect | Outcome and objective-access differences by seat across rotated/mirrored tests. | That all confounds are controlled. |
| Loss alternative | Losing players identifying a plausible different plan ÷ losers interviewed. | That the alternative would have won. |
| Voluntary rematch | Players independently choosing a rematch ÷ players offered one. | Long-term retention or satisfying loss experience. |
| Commitment time | Time from decision prompt to submitted action, interpreted by action complexity and rule familiarity. | Quality of thought by itself. |

Collect player explanations and observable behavior alongside the numeric measures. A single fairness complaint is a lead to investigate; a repeated, reproducible seat advantage with a plausible causal mechanism is stronger evidence.

## 9. Hard gates before selecting a rules structure

A candidate cannot be selected because its average rubric score is high. Apply veto checks first:

- **Rule completeness:** Can a third party run the match without inventing rules?
- **Causal clarity:** Can players understand why commitments resolve as they do?
- **Counterplay:** Does every high-impact action have at least one plausible response?
- **Agency:** Can a player who loses a key route still make consequential decisions?
- **Map portability:** Does the same core ruleset work on a structurally different map without special-case rules?
- **Fairness:** Are start slots, route access, objective reach, and map variants explicitly tested?
- **Exploit resistance:** Are stalling, repeated denial, degenerate openings, tie abuse, and simultaneous-conflict cases specified for testing?
- **Accessibility:** Does important state avoid relying on color alone or unnecessary rapid input?
- **Responsible operation:** Does the system avoid requiring unnecessary personal data, coercive retention, or unsafe social features?

A failed gate means revise, defer, or reject. It cannot be compensated by high scores elsewhere.

## 10. Standard session procedure

1. Record the prototype, rule version, map ID/version, start slots, and session code.
2. Read the same neutral introduction; do not recommend strategy.
3. Run a short teach-back before the first decision.
4. Let players make decisions without coaching. Clarify rules consistently when needed.
5. Record commitments, delays, invalid actions, route changes, conflicts, and state transitions.
6. Ask both players independently to explain one important decision and one opponent response.
7. After the result, ask the winner and loser the same questions before group discussion.
8. Offer a voluntary rematch choice; do not pressure participants to continue.
9. Record facilitator interventions, missing rules, and technical interruptions.

Use anonymized participant codes. Participation should be voluntary. Do not collect names, school details, contact information, precise location, account credentials, or unrelated personal information. Follow applicable school, guardian, and venue rules for recruiting or testing minors. Do not record audio or video by default.

## 11. Map validation sequence

### First map — The Long Wind

Use a frozen version as the baseline. Measure:
- reachable objectives from each start;
- shortest-path cost to major objectives;
- number of independent routes to important regions;
- chokepoint exposure and alternate paths;
- time or decision count until first meaningful contest;
- objective access under mirrored or rotated starts;
- whether players identify more than one credible approach.

### Second map — structurally different challenge

Use **The Threaded Isles** to test crossing networks and alternate links, or **The Black Divide** to test separated passes. Do not choose a second map that merely repeats The Long Wind's open geometry.

The purpose is not to rebalance every map separately. It is to test whether one coherent ruleset responds sensibly to different spatial structures. Any map-specific modifier must be explicit, justified, and tested as a new rules condition.

Automated graph checks are useful screens, not complete proof of fairness. Human players can reveal strategic asymmetry that path lengths and symmetry scores miss.

## 12. Legacy concepts: falsification lessons, not active build targets

**Frontier Pact / legacy hex**
- Does a positional gain automatically compound into passive income and more power?
- Do routes create choices or merely add bookkeeping?
- Can a player recover meaningful options after losing one connection?
- Is the old board or timer driving decisions only because the prototype requires it?

**ROOST**
- Are hidden commitments understandable without flock physics?
- Can players attribute the result to a specific order and predict the effect?
- Are bounded commitments useful on a map graph without recreating the failed banking and attrition model?

**TOLL**
- Can multi-front allocation create attention trade-offs without all-pay purse depletion?
- Does a denial strategy overwhelm the other player's route choices?
- Do prior bot results suggest a problem with the tested economy rather than a universal problem with commitment?

**FRACTURE**
- Does hidden information improve route decisions, or only add social deduction?
- Can the core map contest remain readable without hidden motives?
- Does secrecy create counterplay or simply make outcomes harder to explain?

Any future revival of one of these concepts is a new, versioned hypothesis. It must not bypass the current map-native comparison or inherit old numerical assumptions as approved rules.

## 13. Immediate execution plan

1. Freeze the strategic graph, objective candidates, and baseline start slots for The Long Wind.
2. Write three matched control-model packets: region control, route control, and objective-access contest. Keep order timing identical and simple for this first comparison.
3. Pilot comprehension and paper execution; revise ambiguous or incomplete rules before comparing strategic quality.
4. Compare the control models using counterbalanced start seats and the same map, objectives, explanation, materials, and session protocol.
5. Carry forward one or at most two control models that pass the comprehension, counterplay, and agency gates.
6. With the control model held constant, compare sequential initiative, simultaneous sealed orders, and fixed planning windows. Treat continuous real-time as a later, separately justified experiment.
7. Test the provisional intersection on The Threaded Isles or The Black Divide, then record the evidence, contradictions, strongest counterargument, and next falsification test.

Do not collapse the two dimensions into a single A-versus-B score. A route-control result says what players should contest; a timing result says how they should submit and resolve orders. The final core is an intersection that must pass both sets of tests.

## 14. Decision record template

### Map-native rules decision — [date and version]

- **Control-model decision:** Region control / Route control / Objective-access contest / Iterate / Defer / Reject all / Inconclusive / New hypothesis
- **Order-timing decision:** Sequential / Simultaneous sealed orders / Fixed planning windows / Later real-time test / Iterate / Defer / Inconclusive
- **Rules versions compared:**
- **Map versions and start slots:**
- **Sessions and anonymized participant codes:**
- **Hard gates passed or failed:**
- **Evidence supporting the decision:**
- **Evidence against the decision:**
- **Seat/map effects and confounds:**
- **Largest unresolved uncertainty:**
- **Strongest counterargument:**
- **Next falsification test:**
- **Approval owner and date:**

**Current project decision:** the map-native direction is provisional. The contested-object model and order-timing model are separate unresolved dimensions. Route control × simultaneous bounded commitments is the leading test intersection, not a selected ruleset. The final rules remain open.
