# 24. Map-Native Core-Rules Comparative Research Dossier

**Status:** Experimental framework. The map-native direction is provisional. No final control model, order timing, economy, information system, scoring rule, or victory condition is approved.

## Purpose and decision boundary

VORAVA is being developed as a geography-driven competitive strategy game. The six authored maps should create different strategic situations through their spatial structure, while one coherent rules grammar supports them all.

The central design question is:

> What are players competing to control, and how should they submit decisions so geography, prediction, and counterplay create a compelling contest?

That question contains several independent variables. The project must not change all of them at once and then pretend the result reveals which mechanic worked.

**Keep four layers separate:**

1. **Control model:** what matters strategically: regions, routes, or access to objectives.
2. **Order model:** when and how players submit actions: sequential, simultaneous commitment/reveal, or potentially real-time.
3. **Economic pressure:** whether players need a shared resource, action limit, or commitment budget to create meaningful trade-offs.
4. **Information model:** which state is public, private, hidden, or revealed over time.

The research sequence is to test these layers in order, carrying forward one provisional result at each stage. Do not add multiple new layers to rescue a weak prototype.

This dossier is an evaluation framework, not a ruleset. It does not authorize a full build, select factions, approve ranked play, or authorize changes to the legacy prototype. Keep \`index.html\` unchanged during this research phase.

The detailed paper-session procedure is in [Map-Native Paper Prototype Test Program](../../playtesting/map-native/MAP_NATIVE_PAPER_TEST_PROGRAM.md). The full candidate comparison and evidence labels are in [Strategic Control Models and Core-Loop Alternatives](../../research/VORAVA_CORE_LOOP_ALTERNATIVES_RESEARCH.md).

## 1. Historical evidence and design boundaries

### 1.1 Previous ROOST and TOLL screens

The corrected 13 November 2026 automated lab summary is recorded in [Prototype Lab Results](../../research/PROTOTYPE_LAB_RESULTS.md).

- **TOLL:** 2,000 bot matches across two tested models. Model A exhausted its seven-node board in every match, with a mean duration of 3.09 rounds. Model B avoided that early exhaustion but the aggressive archetype won 79.2% of its appearances. Neither tested model passed the P0 screen.
- **ROOST:** 75 physics parameter cells and 13 dynamics-only candidates were screened. No tested cell produced a combined candidate passing scoring-and-counterplay criteria. None passed the 24-token hotspot readability proxy, and zero of 78 candidate-match checks reached the proposed banking target. Conservation and deterministic replay checks passed in the tested runs.

These results concern the tested implementations and assumptions. They are not proof that every form of allocation, simultaneous orders, or swarm interaction is unusable. Bot results also do not establish human comprehension, perceived fairness, strategic enjoyment, or rematch motivation.

The archived [ROOST/TOLL Prioritized Playtest Plan](../../research/ROOST_TOLL_PLAYTEST_PLAN.md) remains useful as historical concept research, not as the current implementation roadmap. The main research index records that the complete lab bundle cannot currently be independently reconstructed from the main checkout. Do not describe the missing scripts and raw ledgers as runnable.

### 1.2 Transfer principles, not old mechanics

| Historical work | Potentially transferable hypothesis | Do not carry forward unchanged |
|---|---|---|
| Frontier Pact / legacy hex | Regional position, route connectivity, state-transition architecture, deterministic simulation patterns | Fixed 5×5 board, passive-income compounding, troop/fort/depot/march rules, current victory logic |
| ROOST | Bounded commitments, opponent prediction, simultaneous reveal as one timing candidate, causal feedback | Shared neutral flock, boid-force rules, stack/spread control, banking and attrition |
| TOLL | Multi-front attention allocation, public action history, meaningful commitment | All-pay purse depletion, tested junction payouts, auction rules as the default contest |
| FRACTURE | Optional hidden information or scenario objectives, if later tests justify them | Hidden motives as a requirement for the first competitive ruleset |
| Six-map atlas | Authored geography, crossings, passes, route alternatives, landmarks, distinct spatial pressures | Treating map art as an authoritative gameplay graph without explicit topology |

A hybrid is a new hypothesis. If any model combines region ownership, route pressure, objective scoring, hidden information, and simultaneous actions, isolate and test each component before claiming the combined system is better.

## 2. Stage 1 — compare what is contested

**Question:** Which strategic control model creates the richest, clearest, and most recoverable choices on the same map?

Compare three models:

### Model A — Region control

**What is contested:** named places or regions.

Players seek to occupy, influence, claim, or otherwise control regions. Routes determine access, but the connection itself is not the primary object of contest.

Possible choices include:
- which region to contest first;
- whether to concentrate or spread effort;
- whether the central region is worth the attention it attracts;
- whether to concede a local position to preserve a stronger one elsewhere;
- whether regional control changes access to other opportunities.

**Strengths:** direct visual readability, intuitive place-based decisions, and a clear center-versus-flank test on The Long Wind.

**Risks:** the model may become generic territory accumulation; a high-value central region may dominate; recurring benefits from territory may recreate snowballing.

**Hypothesis H-A:** region control can create sufficient strategic depth when value depends on topology, access, and counterplay rather than passive income or a simple majority threshold.

**Failure signals:** players select the same high-value region first regardless of opponent behavior; map topology has little effect on decisions; early regional advantage compounds automatically.

### Model B — Route control

**What is contested:** connections between places, such as crossings, passes, causeways, ramps, channels, and alternate paths.

Regions and objectives are anchors, but strategic tension comes from access, route commitment, route pressure, and the ability to rotate through the network.

Possible choices include:
- which crossing to secure or threaten;
- whether to use the shortest route or a less exposed alternative;
- whether to preserve route redundancy or concentrate effort;
- whether to bypass a contested pass;
- whether a connection matters because it reaches an objective, enables rotation, or denies access.

**Strengths:** fits the geography of The Threaded Isles, The Divided Current, and The Black Divide; creates natural tests for bottlenecks, redundancy, and counter-routes.

**Risks:** permanent control could cause lockout; too many equally important edges could create visual noise; route advantages may snowball if they grant recurring power.

**Hypothesis H-B:** route access can make the authored geography strategically distinctive without requiring territory count to be the primary source of advantage.

**Failure signals:** players ignore alternate paths; every match becomes the same chokepoint fight; losing one route removes nearly all meaningful actions.

### Model C — Objective-access contest

**What is contested:** objectives or scoring opportunities, with regions and routes determining access and ability to contest them.

Permanent regional ownership may not be necessary. Players could contest access, presence, influence, timing, or temporary control around public objectives.

Possible choices include:
- which objective to pressure;
- whether to preserve access to several objectives;
- whether to deny a route to a high-value objective;
- whether to feint toward one objective while preparing another;
- how much to commit when the opponent can respond.

**Strengths:** can create urgency without automatic territory-income compounding; gives maps focal points; may support recovery by shifting pressure.

**Risks:** objectives can feel arbitrary; scoring may overshadow geography; rotating values may make players follow a timer rather than read an opponent.

**Hypothesis H-C:** contested objectives can create competitive urgency while making route topology matter, without requiring permanent territory snowballing.

**Failure signals:** the map becomes a decorative path to score markers; optimal play becomes repetitive objective rotation; results depend on arbitrary scoring cadence.

### 2.1 Matched Stage 1 experiment

Run all three control models on **the same frozen version of The Long Wind** first.

Hold constant:
- two-player format;
- same map geometry, graph, objectives, and legal start slots;
- same starting side and mirrored/rotated variants;
- same public information;
- same neutral introduction and rules-teach time;
- alternating sequential turns with one control commitment per player turn; first player rotated across matched sessions;
- same test-session length and interview;
- similar prototype materials and feedback quality.

The exact actions and state effects must be specified separately for each control model, but the test must not introduce a new timing system, resource economy, hidden-information layer, or map gimmick for one model only.

The Stage 1 order protocol is alternating sequential turns with exactly one control commitment per player turn. Rotate which player acts first across matched sessions and rotate or mirror seats where the map permits. This is a test-harness baseline only, not a decision that VORAVA's final matches should be turn-based.

The Long Wind is a baseline because its open, multi-approach geography is intended to make control choices easier to observe. It is not assumed to be balanced or strategically solved.

Do not compare a region-control test on Long Wind against a route-control test on Threaded Isles and call the difference a control-model result. That would confound the control object with map topology.

### 2.2 Stage 1 outputs

For each model, record:
- ruleset and map version;
- meaningful decisions and alternatives players identify;
- which regions, routes, or objectives attract attention;
- opponent responses and plan revisions;
- expected versus actual outcomes;
- loss explanations and plausible recovery paths;
- seat and objective-access effects;
- voluntary rematch choices;
- unresolved rules and facilitator interventions.

Advance a model only if it passes the hard gates in Section 9. If the evidence is mixed, revise one major variable and repeat the discriminating test. If all three fail, create a new control hypothesis rather than combining them by default.

## 3. Stage 2 — compare when and how orders are submitted

Only after Stage 1 produces a provisional control model should order timing be compared.

Keep the same map, objective layout, legal action set, costs (if any), player count, information visibility, scoring assumptions, and starting-seat rotation. Change the order model, not the control model.

### 3.1 Sequential orders

Players act one at a time, and the next player can respond to the preceding action.

**Potential benefits:** simple attribution, teachability, clear response and counter-response.

**Risks:** first-player advantage, excessive reaction chains, downtime, or a match dominated by local tactical replies rather than broader planning.

Test initiative order explicitly. Mirror or rotate first player, and determine whether turn order creates structural advantage.

### 3.2 Simultaneous commitment and reveal

Players submit actions privately during a planning phase. The game reveals and resolves them under explicit deterministic rules.

**Potential benefits:** opponent prediction, commitment under uncertainty, fewer reactive action chains, and a clear plan/reveal/resolve rhythm.

**Risks:** hidden orders can be hard to understand; simultaneous conflicts may feel arbitrary without clear previews; deadlines and missing-input rules are required; complex order entry may become a form-filling burden.

The failed TOLL and ROOST experiments do not prove simultaneous play is inherently unsuitable. They do establish that copying their old mechanics without a distinct hypothesis is not justified.

### 3.3 Real-time order submission

Players submit commands while the game advances continuously or through discrete simulation ticks.

**Potential benefits:** immediate agency, rapid rotations, dynamic pressure.

**Risks:** input speed and latency may dominate strategic skill; browser lifecycle and network timing become more important; players may need high actions per minute even when that is not the intended skill.

Real-time should be an optional third test only when evidence suggests the desired experience needs continuous timing. Do not choose it merely because the game runs in a browser or because "real-time strategy" is a familiar label.

### 3.4 Stage 2 comparison measures

Compare:
- meaningful decision count and diversity;
- time to first meaningful action;
- invalid or misunderstood order rate;
- player ability to predict resolution;
- counterplay and response opportunities;
- fairness by seat/initiative;
- perceived pace, waiting, and fatigue;
- explanation of match turning points;
- voluntary rematch and what players would change.

The Frozen Synapse postmortem is a useful practitioner case study for simultaneous planning and the interface cost of detailed orders. It is not evidence that VORAVA should copy that model. [Mode 7 Games, Postmortem: Frozen Synapse](https://www.gamedeveloper.com/audio/postmortem-mode-7-games-i-frozen-synapse-i-).

## 4. Stage 3 — test economic pressure only if needed

Do not begin with persistent passive income or an elaborate resource economy.

First determine whether the control and order systems create meaningful choices without a resource layer. If players can take every action with no trade-off, test one constraint at a time:
- a per-round action limit;
- a limited commitment budget;
- a small shared resource;
- a cooldown or opportunity cost.

The constraint must create a decision, not merely prevent players from playing. Measure:
- choices forgone because of the constraint;
- whether constrained actions still feel consequential;
- whether the constraint favors early leaders;
- whether the resource is understandable and predictable;
- whether a player behind can still make meaningful choices.

Do not add several resources or passive-income loops together. Each added economy changes the value of territory, objectives, routes, and timing, making earlier results harder to interpret.

## 5. Stage 4 — introduce information restrictions one at a time

Begin with a full-information baseline. Then test one information rule, such as:
- simultaneous private orders with public reveal;
- a limited private objective;
- a specific hidden state that can be inferred through observable signals.

Do not add hidden agendas, fog of war, scouting, bluffing, secret alliances, and deception all at once.

The information layer should add a decision or a credible inference. It must not make outcomes unexplainable or cause players to lose because the rules concealed a decisive fact they had no reasonable way to infer.

Record:
- which information players used;
- which information they misunderstood;
- whether they formed and tested hypotheses;
- whether a result felt surprising but explainable or simply arbitrary;
- whether information asymmetry changed strategy rather than adding confusion.

## 6. Map portability and cross-map stress testing

After a provisional control model emerges on The Long Wind, test it on at least one structurally different map. Select the map based on the model's risk, not convenience.

| Map | Structure | Main stress test |
|---|---|---|
| The Long Wind | Open, multi-approach space | Center vs flank; concentration vs rotation |
| The Threaded Isles | Multiple landmasses and crossings | Route redundancy; bridge/crossing lockout |
| The Divided Current | Branching and rejoining channels | Branch allocation and route switching |
| The Black Divide | Barrier with several passes | Chokepoint pressure and viable bypasses |
| The Still Mirror | Dense local corridors | Local route readability and cognitive load |
| The Copper Steps | Terraces, ramps, and lateral access | Vertical access and lateral rotation |

Recommended sequence:
1. **Stage 1 control comparison:** all three control models use The Long Wind.
2. **First portability check:** test the provisional winner on Threaded Isles or Black Divide, depending on its likely failure mode.
3. **Second portability check:** test on Divided Current to expose branching/rejoining behavior.
4. **Readability checks:** Still Mirror and Copper Steps should follow only after the rules work on two contrasting topologies.

The six maps do not need to be fully polished or implemented for this research. Frozen graph overlays and paper maps are sufficient. Art must not imply a connection, terrain effect, or objective rule that the graph does not define.

For each map, freeze and version region IDs, route edges, endpoints, passability, explicit costs, crossing metadata, objectives, start slots, map variants, and visual references. Rotate or mirror starts where the geometry supports it. Automated graph analysis is a screening tool, not proof of human fairness.

## 7. Shared session and prototype requirements

Use the detailed instructions in [Map-Native Paper Prototype Test Program](../../playtesting/map-native/MAP_NATIVE_PAPER_TEST_PROGRAM.md). At minimum, each candidate test must have:
- a complete rules packet;
- a defined objective and terminal condition;
- legal actions and costs, if any;
- explicit timing and conflict resolution;
- a fixed map and start configuration;
- one worked contested-state example;
- one plausible opponent response;
- known failure cases and unresolved assumptions;
- a reproducible state/event log.

The same neutral facilitator script, instruction time, material quality, and interview format should be used across comparable tests. Counterbalance test order. Do not make each participant test every model in one long session. Use independent sessions and rotate seats.

Separate concept comprehension from playable-loop quality. A player understanding the rules does not prove they enjoy playing. A player liking a pitch does not prove the game has strategic depth.

## 8. Evaluation rubric and confidence labels

Score each dimension from 1 to 5, with one observed example and a confidence label. The numbers structure discussion; they do not turn a small pilot into statistical proof.

| Dimension | 1 — Serious weakness | 3 — Mixed / unresolved | 5 — Strong evidence |
|---|---|---|---|
| Comprehension | Players cannot explain goal or basic resolution. | Goal is understood, but important actions need clarification. | New players independently explain objective, actions, and consequences. |
| Meaningful agency | Decisions are forced or rarely change the state. | Some decisions matter, but obvious choices remain. | Multiple consequential decisions have visible trade-offs. |
| Strategic diversity | One opening or control target dominates. | Multiple plans appear, but one may be stronger. | Distinct plans remain viable and adapt to opponent behavior. |
| Counterplay | Strong moves have no timely, understandable response. | Responses exist but are costly or narrow. | Opponents identify and execute plausible responses. |
| Map portability | Rules work on only one map or need bespoke exceptions. | Second map works after notable tuning. | Same core rules create different, fair spatial decisions across maps. |
| Fairness | Outcomes appear driven by seat or structural access. | Suspected differences need more repetitions. | Rotated/mirrored tests show no unexplained structural advantage in tested conditions. |
| Outcome explanation | Players cannot explain key events. | Main turning point is understood; details remain unclear. | Both players reconstruct important resolutions. |
| Loss agency | Losing player sees no meaningful alternative. | A plausible alternative is identified but feels weak. | Losing player describes a credible alternative plan and voluntarily wants a rematch. |
| Replayability | Repeated matches converge on one sequence. | Some variation exists but may be superficial. | Opponent choices and map topology create meaningful variation. |
| Interaction fit | Players struggle with controls or wait excessively. | Controls work but timing/UI needs revision. | Interaction supports the decision cadence and keeps critical information visible. |
| Production feasibility | Rules cannot be specified or tested within realistic scope. | Feasible path exists but key risks remain. | Core can be simulated, secured, replayed, and maintained within explicit scope. |

Confidence:
- **High:** repeated across independent sessions and supported by multiple evidence types.
- **Medium:** repeated pattern but limited sample, unresolved confound, or incomplete observation.
- **Low:** one or two examples, facilitator impression, or preference without behavioral evidence.

Do not average confidence away. A high score with low confidence is a lead, not validation.

## 9. Hard gates before advancing a candidate

A candidate cannot be selected because its average rubric score is high. Apply veto checks first:

- **Rule completeness:** Can a third party run the match without inventing rules?
- **Causal clarity:** Can players understand why actions resolve as they do?
- **Counterplay:** Does every high-impact action have at least one plausible response?
- **Agency:** Can a player who loses a region, route, or objective still make consequential decisions?
- **Map portability:** Does the same core model work on a structurally different map?
- **Fairness:** Are start slots, objective reach, initiative, and map variants explicitly tested?
- **Exploit resistance:** Are stalling, repeated denial, degenerate openings, tie abuse, and simultaneous-conflict cases specified?
- **Accessibility:** Does important information avoid relying on color alone or unnecessary rapid input?
- **Responsible operation:** Does the test avoid unnecessary personal data, coercive retention, or unsafe social features?

A failed gate means revise, defer, or reject. It cannot be compensated by high scores elsewhere.

## 10. Metrics and interpretation

Define numerator, denominator, observation window, and limitations before collecting any numeric measure.

| Measure | Operational definition | Does not prove |
|---|---|---|
| Objective teach-back | Participants who accurately restate objective ÷ participants tested. | Fun or depth. |
| Rule prediction | Correct prewritten state predictions ÷ questions answered. | Every state is understandable. |
| Invalid-action rate | Invalid attempts ÷ all attempted actions, with cause codes. | Every rejection is a design flaw. |
| Control-target diversity | Distinct meaningful regions/routes/objectives pursued, grouped by rules version. | All targets or plans are equally strong. |
| Plan revision | Number of documented strategy changes after opponent action. | That the new plan was optimal. |
| Counterplay recognition | Tested strong-action states with a player-identified legal response ÷ states tested. | That the response is sufficient in every state. |
| Seat/initiative effect | Outcome and objective-access differences by seat across rotated/mirrored tests. | All confounds are controlled. |
| Loss alternative | Losing players identifying a plausible different plan ÷ losers interviewed. | The alternative would have won. |
| Voluntary rematch | Players independently choosing a rematch ÷ players offered one. | Long-term retention or satisfying loss. |
| Map readability error | Incorrect assumptions about connections, terrain, or objective access. | That every map is unusable. |

Collect player explanations and observable behavior alongside numeric results. One fairness complaint is a lead; a repeated, reproducible seat advantage with a plausible causal mechanism is stronger evidence.

## 11. Participant safety, privacy, and recordkeeping

Participation must be voluntary. Use anonymized participant codes. Do not collect names, school details, contact information, precise location, account credentials, or unrelated personal information. Follow applicable school, guardian, and venue rules when recruiting minors. Do not record audio or video by default.

Each session record should contain:
- experiment ID and date;
- control model and order model;
- map ID/content version and start slots;
- exact rules sheet version;
- participant experience band using an anonymized code;
- action/state event log;
- facilitator clarifications and rule disputes;
- time to first meaningful choice;
- expected versus actual outcomes;
- plan revisions and counterplay;
- loss explanation and comeback opportunity;
- voluntary rematch choice;
- interpretation, limitations, and next decision.

Keep raw observations separate from interpretation. Record contradictory evidence and negative results.

## 12. Decision vocabulary and record

Use explicit outcomes:

- **Advance:** no hard gate fails; repeatable meaningful choices and counterplay are visible; risks have bounded next tests.
- **Iterate:** one specific, plausibly fixable weakness is identified; change one major variable and rerun.
- **Defer:** the concept depends on unavailable technology or an unready map/sample.
- **Reject:** a core failure persists after fair revision, or the premise requires an undesirable interaction.
- **Inconclusive:** evidence is thin or contradictory; design a discriminating test rather than choosing by instinct.
- **New hypothesis:** all current models fail or reveal an unmet player need.

### Map-native design decision — [date and version]

- **Decision:** Advance / Iterate / Defer / Reject / Inconclusive / New hypothesis
- **Stage:** Control model / Order model / Economic pressure / Information
- **Candidate and rules version:**
- **Map version and start slots:**
- **Sessions and anonymized participant codes:**
- **Hard gates passed or failed:**
- **Evidence supporting the decision:**
- **Evidence against the decision:**
- **Seat/map/initiative effects and confounds:**
- **Largest unresolved uncertainty:**
- **Strongest counterargument:**
- **Next falsification test:**
- **Approval owner and date:**

**Current project decision:** no control model, timing model, economy, or information system is selected. Route control may be a promising hypothesis because of the authored map structures, but region control and objective access must remain live alternatives until matched tests provide evidence.
