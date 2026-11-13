# VORAVA — Comprehensive Pre-Build Research Dossier

**Prepared:** 13 November 2026  
**Research status:** Completed source-cited synthesis; recommendations remain hypotheses until tested  
**Product status:** Map-native direction established for research; final gameplay rules are not locked  
**Scope:** Product, gameplay, maps, competition, information, technology, multiplayer, safety, production, and validation requirements before the next major build.

---

## Executive recommendation

VORAVA should be developed as a **map-native competitive strategy game**, not as a continuation of the old 5×5 hex game. The six authored maps are the strategic foundation. Their different spatial structures should create different problems for one shared set of core rules.

The strongest candidate to test first is a **turn-based, simultaneous bounded-commitment system on a semantic region-and-route graph**. Each player observes the public and personally visible state, commits a limited set of orders, reveals or telegraphs those orders under explicit information rules, and resolves them through a deterministic server-owned process. This creates a possible mix of route planning, prediction, allocation, and counterplay without requiring a high-actions-per-minute contest.

This is a recommendation for the first serious experiment, not a final design decision. It must be compared against sequential initiative with reaction windows and fixed planning windows with continuous low-frequency orders. All three should use the same map, actions, objectives, and scoring assumptions wherever possible.

The central principle is:

> **Geography should determine which strategic options matter. Rules should determine how players contest those options. The interface should make both understandable.**

### Recommended pre-build commitments

1. **Semantic graph first.** Represent regions, routes, crossings, objectives, and starts explicitly. Render the geography from those authored definitions. Use local hexes, tiles, or navigation meshes only if the eventual movement model needs them.
2. **One shared rules grammar.** The six maps should vary the strategic pressure, not each invent a separate ruleset.
3. **Bounded commitments before real-time twitch.** Test limited simultaneous orders first, but compare them against sequential and fixed planning windows.
4. **Position, score, access, and information before compounding economy.** Control should create useful options, not an automatic runaway engine.
5. **Deterministic, disclosed ranked state.** Maps, variants, resolution priority, tie rules, and replays need versioned records.
6. **Server-authoritative outcomes.** Clients submit intent and render projections. They do not decide ranked scores, control, or rewards.
7. **Human playtests decide fun.** Bots, graph metrics, and deterministic simulations screen for exploits and defects; they cannot establish that players find the game fair, deep, or exciting.

### What not to build yet

- A fully procedural ranked map pool.
- A high-frequency real-time layer before the order model is validated.
- Uncapped passive income as the primary reward for early territory.
- Hidden-objective accusations, unrestricted diplomacy, or fog-of-war complexity in the first core ruleset.
- Client-authoritative scoring, visibility, matchmaking, or rewards.
- Monetization that depends on randomized power, expiring pressure, or player vulnerability.
- All six maps as polished production levels before one map-native ruleset works on two contrasting greyboxes.

---

## 1. Project definition and design constraints

### 1.1 The six-map foundation

VORAVA is an original browser-based competitive strategy game set in a detailed alien planetary atlas. Its intended identity is not a generic conquest board with different terrain textures. The authored geography should make route choice, access, crossings, objective reach, and strategic positioning matter.

| Map | Geographic identity | Strategic pressure |
|---|---|---|
| The Long Wind | Open steppe with multiple broad approaches | Center versus flank, route exposure, flexible positioning |
| The Threaded Isles | Islands linked by multiple crossings | Crossing control, alternate landings, network redundancy |
| The Divided Current | Branching river channels that split and rejoin | Branch allocation, rejoin points, route switching |
| The Black Divide | Mountain spine with three passes | Pass choice, bottleneck counterplay, rotation |
| The Still Mirror | Wetland pools, hummocks, local corridors | Short-range path selection and readable terrain |
| The Copper Steps | Three terraces linked by ramps and traverses | Vertical access, ascent timing, lateral rotation |

These are authored design briefs, not proof that the gameplay systems already work. They should not be described as six implemented or balance-validated levels.

### 1.2 Prototype contributions and boundaries

| Historical work | Useful contribution | Do not inherit automatically |
|---|---|---|
| Legacy hex / Frontier Pact | Regional control, connected access, resource questions, selection UI, deterministic step experiments, AI policy separation | 25-hex layout, passive income, gold/manpower, troop counts, forts, depots, current combat arithmetic, victory checks, one-second browser timer |
| ROOST | Opponent prediction, discrete commitments, public reveal, deterministic resolution, readable event history | Flock physics, Lure/Scare force fields, stack/bank/attrition loop |
| TOLL | Multi-front allocation, opportunity cost, opponent-pattern reading, contested junctions | Tested all-pay purse economy and its current junction payout/ownership rules |
| FRACTURE | Hidden information and scenario objectives as possible later experiments | Social-deduction accusations as the primary ranked loop |
| Six-map atlas | Geographic identity, route networks, passes, crossings, branching channels, local corridors, terraces | Any assumption that illustrations already define passability, cost, collision, or scoring |

The corrected internal P0 summary says both tested TOLL models failed their screen and the tested ROOST parameter sweep found no candidate that combined scoring and counterplay. Those results concern the tested implementations, not every possible design in those families. They are evidence to stop copying the old rules wholesale.

### 1.3 North-star quality test

Every map and competitive mechanic should support three things:
- A player can explain a consequential route or commitment choice in plain language.
- A leading plan has at least one understandable counter-route or response.
- The match has a reproducible causal record of how the result was produced.

This is not a substitute for fun testing. It is a practical minimum for a strategy game whose central promise is that players win through decisions.

---

## 2. Evidence framework and research interpretation

The research uses six evidence labels:

| Label | What it means | What it cannot prove |
|---|---|---|
| Empirical research | Measured study, experiment, or observation involving people or gameplay | That results transfer unchanged to VORAVA |
| Academic model | Formal algorithm, graph method, system, or mathematical framework | That the resulting game is enjoyable |
| Official standard or documentation | Published standard, platform requirement, browser or vendor documentation | That a product design meets every practical user need |
| Developer case study | Primary developer account, postmortem, or production explanation | That the same solution is optimal for another game |
| Practitioner guidance | Experienced design or engineering interpretation | A universal causal law |
| VORAVA hypothesis | Proposed interpretation or candidate mechanic | Anything until experimentally tested |

A repeated warning is that **balance, fairness, clarity, depth, and fun are different measurements**. A map can be symmetrical but boring. A game can have an even bot win rate while humans experience a dominant opening. A deterministic match can still feel arbitrary if the player cannot understand the resolution.

### 2.1 Strategy games are interacting systems

Research on real-time strategy games frames resource management, terrain reasoning, and adversarial planning as interacting problems, rather than isolated mechanics. This supports testing economy and topology together once the central loop is defined. It does not tell us which resource system VORAVA should use.

Source: [Buro, “Real-Time Strategy Games: A New AI Research Challenge”](https://ijcai.org/proceedings/2003/0263.pdf).

### 2.2 Topology is measurable, but map quality is not a graph score

Academic RTS terrain-analysis work decomposes terrain into connected regions and chokepoints. StarCraft mapmaking case studies also show how a single crossing can become exploitable, while carefully designed alternate paths can create strategic diversity.

Design translation: measure graph connectivity, articulation points, edge-disjoint paths, pass reachability, and access parity. Use those measures to identify risks and guide human tests, not to produce a single numerical “fun” rating.

Sources:
- [Perkins, “Terrain Analysis in Real-Time Strategy Games”](https://ojs.aaai.org/index.php/AIIDE/article/view/12405/12264).
- [StarCraft II Ladder Map Post-Mortem: Golden Wall](https://www.gamedeveloper.com/design/starcraft-2-ladder-map-post-mortem-golden-wall).

### 2.3 Multiple objectives and recoverable value

Strategy-design analysis argues that coupled infrastructure, direct economic compounding, and sunk costs can make early advantages difficult to challenge. Multiple points of interest and partially independent rewards can preserve useful decisions for a player who is behind.

Design translation: test control rewards based on score, route access, information, or temporary capacity before recurring income. If an economy is later added, it should be capped or otherwise prevented from creating an unstoppable compounding loop.

Source: [The Balance of Power: Progression and Equilibrium in Real-Time Strategy Games](https://waywardstrategy.com/2017/03/03/the-balance-of-power-progression-and-equilibrium-in-real-time-strategy-games/).

### 2.4 Information and spectacle

Research on StarCraft spectators suggests the timing of information disclosure affects suspense. Developer documentation from Unity of Command illustrates separate visibility layers for active play, unfinished replay, completed replay, and observers.

Design translation: use an authoritative world state and separate views for each player, a fair observer, and authorized review. Do not draw one full-information state and merely hide parts of it cosmetically.

Sources:
- [Starcraft from the Stands: Understanding the Game Spectator](https://dl.acm.org/doi/pdf/10.1145/1978942.1979053).
- [Unity of Command Developer Diary: Fog of War](https://unityofcommand.net/blog/2017/12/07/developer-diary-14-fog-of-war/).

### 2.5 Map generation and optimization

Procedural-content research describes a wide space of ways to generate game content. A river-generation case study highlights a practical issue: coherent drainage networks and elevation are coupled, so generating one independently can make the other difficult to fit. Multiobjective map generation work for StarCraft also shows that reachability and competing quality objectives matter.

Design translation: author strategic topology, start positions, objective placement, and important edge rules by hand for ranked play. If procedural generation is used later, restrict it to reproducible terrain detail or explicitly validated variants, and store the generator version, configuration, seed, map version, and resulting content hash.

Sources:
- [Procedural Content Generation for Games: A Survey](https://atlarge-research.com/pdfs/2013-hendrikx-procedural.pdf).
- [Red Blob Games: Procedural River Growing](https://www.redblobgames.com/x/1723-procedural-river-growing/).
- [Multiobjective Evolutionary Design of StarCraft Maps](http://julian.togelius.com/Togelius2010Multiobjective.pdf).

### 2.6 Bots are diagnostic instruments, not human substitutes

Research on restricted-play balance cautions that AI play is not a reliable proxy for human play in complex games. Automated-playtesting research describes hidden information, stochasticity, large action spaces, and multiplayer complexity as reasons automated methods complement rather than replace human testing.

Design translation: use bots to identify dominant lines, unreachable states, pathological tie outcomes, and regressions. Use people to test agency, comprehension, perceived fairness, strategic variety, frustration, spectator understanding, and voluntary rematches.

Sources:
- [Evaluating Competitive Game Balance with Restricted Play](https://homes.cs.washington.edu/~zoran/jaffe2012ecg.pdf).
- [Automated Playtesting for Games](http://www.nealen.net/papers/3102071.3102105.pdf).
- [A Review of Real-Time Strategy Game AI](https://ojs.aaai.org/aimagazine/index.php/aimagazine/article/view/2478/2457).

---

## 3. Core-loop alternatives

The research produced four candidate loops. Candidate A is recommended as the first experiment, not approved as the final design.

### A — Simultaneous bounded route commitments

**Loop:** Observe → commit a limited set of route, claim, scout, fortify, or objective orders → reveal or telegraph → deterministic resolution → score/upkeep → history.

Skill expression:
- route valuation;
- opportunity-cost management;
- opponent modeling;
- information timing;
- commitment discipline;
- capacity allocation.

Strengths:
- Fits the authored graph topology.
- Avoids high-actions-per-minute tie-breaking.
- Supports reproducible replay and spectator explanations.
- Keeps browser inputs manageable.

Risks:
- Resolution can feel opaque.
- Too many possible orders create planning overload.
- Hidden exact orders can drift into social-deduction noise.

Hypotheses:
- Bounded commitments with visible opportunity costs create more agency than unrestricted action spam.
- Telegraphed reveal can preserve tension while improving causal explanation.
- Each strong commitment should have at least one discoverable counter.

### B — Sequential initiative with reaction windows

**Loop:** One player commits a major action → opponent receives a limited reaction/interrupt → initiative passes or is earned → score resolves.

Strengths:
- More direct action/reaction.
- Easier outcome attribution and onboarding.
- Potentially clearer to spectators.

Risks:
- First-player advantage.
- Analysis paralysis.
- Initiative can become a dominant resource.
- May lose simultaneous planning tension.

Hypothesis: new players may explain outcomes more accurately than in simultaneous play, but this may cost strategic breadth or pacing.

### C — Continuous low-frequency orders with fixed resolution windows

**Loop:** Players queue route and scouting orders during a planning window → server closes input → fixed batch resolves → next window opens.

Strengths:
- Urgency without necessarily requiring twitch-level play.
- Could give The Long Wind an active pace.
- Discrete windows can improve spectator rhythm.

Risks:
- Browser tab throttling and sleep/wake behavior.
- Device-specific speed advantage.
- More difficult reconnect and accessibility requirements.

Hypothesis: fixed windows add urgency without input-speed advantage only if late-input, pause, reconnection, and time affordances are equitable.

### D — Objective forecast / information duel

**Loop:** Players contest visible objective forecasts by allocating route capacity and scouting commitments; score resolves through control at a disclosed forecast point.

Strengths:
- Connects map topology to information directly.
- Could preserve limited uncertainty without hidden-role accusations.
- Produces a natural replay narrative.

Risks:
- Can collapse into TOLL-like all-pay losses or ROOST-like underdetermination.
- Uncertainty can obscure rather than express skill.
- Objective scoring may overshadow the map.

Hypothesis: forecast objectives create tension only when players can name a counter-route and failed predictions do not create terminal losses.

### 3.1 Why Candidate A is first, but not final

Candidate A appears to fit the strategic geography and browser context. It gives clean comparison points: reveal policy, order budget, route capacity, reaction timing, and deterministic resolution. However, simultaneous action can be hard to explain when conflicts resolve. It must be tested against Candidate B and Candidate C using identical maps and action sets.

---

## 4. Recommended state and map architecture

### 4.1 Semantic graph first

Use a semantic graph as the strategic foundation. Render terrain, tiles, meshes, or overlays from this graph. The graph has stable IDs and explicit rules. No hidden inference from visual proximity.

Core data:
- map ID, content version, schema version;
- seed and variant ID, ruleset compatibility;
- regions and their geometry anchors;
- edges/routes with endpoints, directionality, cost, capacity, visibility, and crossing rules when used;
- features such as rivers, passes, wetlands, terraces, ramps, bridges, ridges, and obstructions;
- objectives, opening/closing conditions, and score/access/information reward types;
- starting regions, symmetry class, initial routes, and protected opening rules;
- visibility model and memory policy;
- author-intent metadata: map identity, intended tension, known risks, baseline plan, counter-plan, forbidden degenerate states;
- validators for reachability, fairness, route alternatives, terrain legality, and replay determinism.

A local tile/hex or navmesh representation may be added only if actual units need local pathfinding or collision. It must not replace the strategic region-edge graph.

### 4.2 Four state layers

| Layer | Contents | Authority |
|---|---|---|
| Authoritative world | Map version, seed, turn/tick, graph state, control, capacity, objectives, legal actions, score, RNG state, state hash | Server |
| Player projection | Visible terrain, observed entities, remembered history, legal actions, uncertainty labels, private commitments, personal log | Derived from server |
| Spectator projection | Fair-observer or authorized omniscient view | Explicit policy, separate projection |
| Presentation | Animation, camera, audio, pings, tutorial, accessibility overlays | Client only |

The player interface should distinguish *unseen*, *remembered*, *observed*, *inferred*, and *player-provided* information. A remembered enemy route should not be presented as currently visible fact.

### 4.3 Map data and authoring pipeline

1. Define the map's strategic identity and intended question.
2. Author topology and objective intent first.
3. Compile graph and preview geometry.
4. Add deterministic terrain detail only after topology is stable.
5. Run static validators.
6. Test fixed seeds and record route choices.
7. Store map package, schema/content versions, hash, and replay fixtures.
8. Playtest at match zoom and minimap zoom before ranked approval.

Procedural generation should initially be limited to terrain details or explicitly disclosed variants. Ranked topology, objectives, starts, and strategic edge properties should remain authored.

---

## 5. Six-map research fit matrix

### The Long Wind

**Topology pressure:** open approaches; redundancy should be meaningful rather than every route being identical.

Candidate rules:
- parallel edges with different cost, exposure, or capacity;
- objective proximity;
- scouting opportunities and commitment timing.

Best fit: A or C.

Risks:
- open space may flatten conflict;
- visually distinct routes may play identically.

Counterplay requirements:
- one cheaper but more exposed route;
- one slower but safer route;
- one route whose value depends on information;
- validate that no opening dominates.

Tests:
- route-use diversity;
- first-contact locations;
- perceived map identity;
- ability to explain why a route was chosen.

### The Threaded Isles

**Topology pressure:** limited crossings and water transitions.

Candidate rules:
- crossing edges with capacity;
- crossing preparation;
- temporary crossing control;
- visible alternative landing sites.

Best fit: A or B.

Risks:
- water looks impassable when it is not;
- players cannot infer crossing cost;
- one crossing seals an island permanently.

Counterplay:
- multiple crossings with different timing/exposure;
- no permanent seal after first control.

Tests:
- crossing recognition;
- alternate landing use;
- bridge contest frequency;
- recovery after a lost crossing.

### The Divided Current

**Topology pressure:** branches diverge and later rejoin.

Candidate rules:
- fork edges with local benefits/tradeoffs;
- rejoin nodes whose capacity can be contested;
- explicitly disclosed flow/crossing rules.

Best fit: A or D.

Risks:
- branching looks complex but only one branch matters;
- rejoin becomes a single irreversible choke.

Counterplay:
- branches trade score, safety, information, and capacity;
- no rejoin node should become an absolute gate.

Tests:
- branch-choice diversity;
- rejoin contest rate;
- post-match explanation of branch tradeoffs.

### The Black Divide

**Topology pressure:** three mountain passes, all legible, with redundant responses.

Candidate rules:
- pass-specific traversal cost, capacity, visibility, fortification, approach geometry.

Best fit: A or B.

Risks:
- one pass becomes mandatory;
- early control is terminal.

Counterplay:
- three passes with asymmetric but comparable strategic value;
- flank, scouting, and recovery access.

Tests:
- pass occupancy;
- pass-switch frequency;
- dependence of wins on first pass control;
- ability to name a response to each pass strategy.

### The Still Mirror

**Topology pressure:** local routes, pools, wetland corridors, uneven mobility.

Candidate rules:
- wetland movement modifiers;
- pool visibility;
- local capacity only if necessary;
- short-range objectives.

Best fit: A or D.

Risks:
- terrain modifiers feel like UI errors;
- small route graphics are hard to read.

Counterplay:
- corridor alternatives create local tactical recovery;
- no single mud route invalidates all alternatives.

Tests:
- terrain rule recall;
- corridor use;
- scouting value;
- accidental misplays due to ambiguity.

### The Copper Steps

**Topology pressure:** terrace levels and ramp transitions.

Candidate rules:
- explicit elevation bands;
- ramp edges;
- line-of-sight only if measured and clearly communicated;
- uphill/downhill cost only if it creates a real choice.

Best fit: A or B.

Risks:
- visual height is mistaken for combat rules;
- ramp access is mandatory;
- high ground is an automatic win.

Counterplay:
- multiple ramps and terrace-local objectives;
- high ground grants information or access rather than automatic victory.

Tests:
- ramp recognition;
- elevation-rule explanation;
- route switching;
- high-ground comeback attempts.

---

## 6. Control, economy, victory, and comeback design

### 6.1 Avoid a compounding-economy default

The previous Frontier Pact prototype demonstrates how easily a passive-income loop can form. That loop is useful as an engineering experiment, but early regional advantage can couple military and economic strength.

Start with score, access, information, and temporary capacity as the principal rewards for control. Economy can be tested later as a capped secondary lever.

### 6.2 Compare reward models

| Reward | Strategic benefit | Primary danger |
|---|---|---|
| Immediate score | Clear progress and objective focus | Snowball through early leads if scoring is too front-loaded |
| Temporary control | Position matters, but can change | Duration and decay must be legible |
| Route access | Topology matters directly | A route can become a lockout gate |
| Information | Supports prediction and opponent reading | Can create false certainty or leak hidden data |
| Temporary capacity | Creates local commitment and timing | Can become a mandatory chokepoint |
| Recurring income | Adds resource planning | Early advantages compound into terminal leads |

### 6.3 Victory alternatives

Test:
- score race over a disclosed match horizon;
- objective majority;
- score plus a final integrity tie-break;
- round-based set.

No exact formula is selected. A tie-break must be public and causal, not an obscure metric revealed only after the match.

A final ruleset must define maximum match horizon, draw/stalemate resolution, score ties, surrender, disconnects, simultaneous terminal events, and when rank changes are recorded.

### 6.4 Comeback principles

A trailing player should retain:
- at least one legal route to a meaningful objective;
- a way to contest or bypass the leader;
- a plausible alternative plan;
- enough information to understand a route back into the contest.

Do not give a hidden handicap that removes the leader's value. Prefer recoverable objectives, temporary control, alternate routes, and information opportunities.

---

## 7. Information, fog, history, and spectators

A map-native game does not automatically need fog of war. Start with full knowledge of static map topology, route rules, objectives, and variant state. Then add limited information asymmetry only if it creates a measurable decision.

Potential layers:
- static map facts visible to all;
- public live control and objective state;
- current observations;
- remembered observations with timestamps;
- inferred information clearly labeled as inference;
- private commitments before reveal;
- player-provided claims or pings.

The state system should generate separate projections for the player, fair observer, and authorized review. A spectator view must not reveal an opponent's hidden orders before the agreed disclosure event. A completed replay may have different rules from a live spectator stream.

A replay/event history should include accepted commands, phase transitions, reveal events, deterministic resolution order, route/region/objective changes, score changes, rejected commands with stable reason codes, state hashes, and map/rules/build versions.

---

## 8. Onboarding, UI, and accessibility

Research on game tutorials indicates that practice, timely feedback, and just-in-time explanations are useful. The pilot literature also notes a tradeoff: explicit instruction can improve understanding while making a tutorial feel more boring.

Recommended tutorial sequence:
1. Show one region and its connecting routes.
2. Let the player make one meaningful route choice.
3. Show a counter-route and explain why it exists.
4. Let the player see an opponent commitment.
5. Run one deterministic resolution.
6. Show the event history and ask the player to explain the result.
7. Give optional contextual help during later matches.

Build selectable regions/routes, path previews, objective markers, a minimap, event history, keyboard selection, mouse and touch interaction, a command list, legal-action affordances, undo/cancel while legal, zoomable labels and scalable text.

WCAG 2.2 establishes relevant web accessibility requirements, including not using color as the only means of communicating state, 4.5:1 contrast for normal text and 3:1 for large text under the relevant criterion, and 24×24 CSS-pixel pointer targets under the target-size criterion with defined exceptions.

Use shape, pattern, outline, icon, text, and position as well as color. Provide keyboard access, focus visibility, high contrast, reduced motion, and text-readable map status.

Sources:
- [Learning to Play: Understanding In-Game Tutorials](https://pmc.ncbi.nlm.nih.gov/articles/PMC9676530/).
- [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/).

---

## 9. Multiplayer and deterministic technical architecture

### 9.1 Server authority

The server owns legal commands, match state, timing and phase transitions, score, visibility projections, rank changes, rewards, and cosmetic entitlements. The client submits intent, then renders authoritative events and state projections.

Nakama documentation is one example of authoritative multiplayer patterns in which the server validates input and advances match logic at a fixed tick. It is not a recommendation that VORAVA must use Nakama.

Source: [Heroic Labs, Authoritative Multiplayer](https://heroiclabs.com/docs/nakama/concepts/multiplayer/authoritative/).

### 9.2 Deterministic resolution

Use fixed phase boundaries or fixed simulation ticks; stable iteration order; explicit tie resolution; seeded random state only if needed; versioned map, ruleset, and engine; canonical event ordering and replay hashes.

Deterministic lockstep can reduce state replication, but it requires precise simulation consistency and has late-input/buffering tradeoffs. Snapshot and server-authoritative models have different bandwidth and responsiveness tradeoffs.

Sources:
- [Valve Source Multiplayer Networking](https://developer.valvesoftware.com/wiki/Source_Multiplayer_Networking).
- [Gaffer On Games, Deterministic Lockstep](https://gafferongames.com/post/deterministic_lockstep/).

### 9.3 Browser/network constraints

MDN documents that WebSocket has no built-in backpressure. A server/client design therefore needs bounded message size, bounded outbound queues, backpressure handling, command idempotency, rate limiting, disconnect/reconnect policy, message validation, and authorization.

Heavy simulation, replay decoding, or large projection processing can move to Web Workers when profiling shows main-thread pressure. Browser display frame rate must not become the authoritative game clock.

Sources:
- [MDN WebSockets API](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API).
- [MDN Web Workers](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers).
- [MDN Page Visibility API](https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API).

### 9.4 Security requirements

OWASP recommends WSS, explicit Origin validation, authentication and authorization, schema/input validation, message limits, rate limits, backpressure, and security logging for WebSocket systems.

Treat every browser-supplied command as untrusted. Do not trust client score, fog state, cooldowns, economy, rank, cosmetics, or replay claims.

Source: [OWASP WebSocket Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/WebSocket_Security_Cheat_Sheet.html).

---

## 10. AI agents and balance research

Use multiple narrow agent styles rather than one AI and calling that balance:
- route concentrator;
- flexible alternate-route user;
- objective-focused planner;
- reactive defender;
- opportunistic flanker;
- information-seeking scout;
- short-horizon greedy agent;
- counter-specialist against common openings.

All agents submit ordinary validated commands. They must not mutate authoritative state directly.

Use bots to find dominant lines, test map connectivity, detect impossible states, stress capacity and tie resolution, cover unusual command sequences, test replay determinism, and identify strategy concentration.

Do not use bots to claim the game is fun, fair, readable, or appealing. Recruit novices and experienced players and observe what they understand and choose.

---

## 11. Ranked integrity and matchmaking

A competitive product should not ship public ranking before the core is stable. When the time comes, evaluate uncertainty-aware rating models, mode-specific ratings, solo and party fairness, rating calibration across maps and starting sides, skill progression, season resets, disconnect/leave handling, AFK classification, intentional abuse, match manipulation, and appeals.

TrueSkill is one Bayesian rating system that models skill uncertainty and multiplayer/team results. It is one candidate to evaluate, not a mandatory choice.

Source: [TrueSkill: A Bayesian Skill Rating System](https://papers.neurips.cc/paper/3079-trueskilltm-a-bayesian-skill-rating-system.pdf).

AFK enforcement should use server and network evidence, be graduated, and distinguish intentional abandonment from outages or accessibility-related interruption. Provide recovery and appeal paths. Do not punish one ambiguous disconnect as malicious behavior.

Source: [VALORANT Systems Health: AFK](https://playvalorant.com/en-us/news/dev/valorant-systems-health-series-afk/).

---

## 12. Social systems, privacy, safety, and monetization

Start with structured pings and clear tactical signals. Add optional text or voice only if team coordination needs them and moderation capacity exists.

Before open communication features, provide mute/block, reporting, rate limits, evidence review and retention policy, response workflow, safe defaults, and privacy controls.

Because browser games can be used by mixed-age audiences, design high-privacy defaults and data minimization into the product. Regulatory applicability depends on the actual audience, service design, jurisdiction, and data collection. COPPA specifically addresses child-directed online services and services with actual knowledge that they collect personal information from children under 13; other youth-privacy obligations may also be relevant.

Sources:
- [FTC COPPA Rule](https://www.ftc.gov/legal-library/browse/rules/childrens-online-privacy-protection-rule-coppa).
- [ICO Age Appropriate Design Code](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/age-appropriate-design-a-code-of-practice-for-online-services/code-standards/).

The research recommendation is direct-price, non-power cosmetics and transparent optional bundles. Avoid randomized power, loot boxes, limited-time coercive pressure, paid competitive advantages, or personalization based on inferred vulnerabilities. Cosmetic visuals must not reduce map readability, hide unit/route states, or change competitive perception.

---

## 13. Analytics, QA, and metrics

Metrics should diagnose failure, not become arbitrary targets.

| Area | Measure | Kill/revise when |
|---|---|---|
| Strategy | Opening and route distribution, action-chain diversity, objective contest timing, dominant-line concentration, counter availability, lead-to-win conversion, recovery attempts | One route/opening decides most matches without a credible response; players cannot name a counter; map identity is cosmetic |
| Pacing | Time to first meaningful choice, low-impact turns, planning-time distribution, match length, surrender timing, stalemates | Long stretches have no meaningful choice; resolution is too opaque; matches end by exhaustion |
| Information | State-identification accuracy, scouting value, prediction calibration, unseen/remembered confusion, replay turning-point recall, spectator misunderstanding | Players lose because UI misstates visibility; hidden information destroys counterplay; projections leak or obscure ranked information |
| Fairness | Outcomes by starting side/map/variant, rating calibration, close-game distribution, disconnect context/appeals, reports by exposure, device/input differences | Systematic side/device/network disadvantage persists; AFK enforcement harms legitimate accessibility or network failures |
| Technical | State-hash divergence, replay completion, reconnect success, input latency, long tasks, frame times, memory, queue growth, bytes per player-minute, cross-browser failures | Silent divergence, ambiguous reconnect outcomes, unbounded queues, critical regression, target-device performance failures |
| Business/safety | Purchase regret/refunds, support contacts, safety incidents, moderation response, data retention, privacy comprehension | Revenue depends on coercive pressure or randomized power; safety needs unnecessary data retention; moderation cannot handle chosen social features |

Pre-register directional hypotheses and practical differences for the target cohort. Do not invent universal numeric cutoffs for fun, fairness, or performance.

---

## 14. Staged experiments and production gates

| Stage | Deliverables | Exit gate |
|---|---|---|
| 0 — Decision brief and paper core | State vocabulary, graph notation, three control models, order alternatives, score/economy alternatives, six map intent sheets | Players identify meaningful choices, counter-routes, and non-terminal recovery plans |
| 1 — Rules simulator | Headless deterministic core, map schema, validators, command/event log, bot harness | No unexplained state divergence; bots expose dominant lines/invalid states; human review remains required |
| 2 — One-map digital slice | One authored map, placeholder art, minimal client, player projection, replay, reconnect, accessibility controls, telemetry | End-to-end match and replay reproduce; target cohort explains objective and key route |
| 3 — Six-map topology slice | Six authored maps with placeholder art, map-specific terrain rules, fair-observer replay | Every map has identity sentence, baseline plan, counter-plan, no unaddressed mandatory route |
| 4 — Closed competitive alpha | Rating prototype, leave integrity, moderation/reporting minimum, cohort analytics, device/network testing | Strategy diversity, agency, fairness, safety, and diagnosis support further investment |
| 5 — Content polish and ranked launch | Art/audio, tutorials, spectator tools, QA automation, privacy/youth-safety review, direct-price cosmetics | Critical regressions resolved, ranked outcomes/replays auditable, no coercive monetization dependency |

---

## 15. Major risks and mitigations

| Risk | Mitigation |
|---|---|
| Six maps become six rulebooks | One shared action grammar; topology and terrain alter pressure, not base verbs |
| Simultaneous resolution feels random | Disclosed priority, readable telegraphs, deterministic tie rules, causal event log |
| Route capacity creates a mandatory choke | Static alternate-route validation, seeded disadvantage tests, human map review |
| Fog creates confusion | Semantic visibility projections and explicit provenance labels |
| Direct economy creates runaway leader | Score/access/information rewards first; capped economy experiments |
| Procedural variants damage trust | Authored topology, disclosed seed and rules version, replay hash |
| Bots optimize an unfun strategy | Narrow agent population, human transfer tests, no-fun-proof policy |
| Browser/mobile conditions make real-time play inequitable | Turn-based or batch-resolution core, reconnect semantics, input alternatives |
| Social features expand privacy/moderation scope | Structured pings first, privacy defaults, minimal retention, reporting workflow |

---

## 16. Explicit unresolved decisions

| Decision | Candidates | Required evidence before locking |
|---|---|---|
| Primary turn model | Simultaneous commitments, sequential initiative, fixed planning windows | Explanation, counterplay, pacing, workload |
| Action budget | Orders per round, shared commitment points, major/minor actions, time-limited planning | Spam versus strategic breadth |
| Reveal policy | Full reveal, telegraphed intent, reveal on contact, mixed | Prediction, counterplay, frustration, causal explanation |
| Route capacity | Hard cap, congestion cost, priority queue, regenerating capacity | Does capacity create choices or mandatory bottlenecks? |
| Victory horizon | Score race, objective majority, score plus tie-break, round set | Comeback, stalemate, spectator understanding |
| Economy | None, small capped supply economy, territory-linked, objective-linked | Does early lead become irreversible? |
| Fog persistence | Current only, current plus memory, decaying memory, public event history | Information value and accidental ambiguity |
| Siltturn | Fixed authored map, disclosed seed variant, casual-only hidden variant | Reproducibility and fairness |
| Map release | Six at once, two-map vertical slice, one canonical map then map family | Comprehension and QA capacity |
| Rating/parties | Elo-like, Bayesian uncertainty-aware, separate solo/team, party normalization | Calibration and perceived fairness |
| Social | Structured pings, opt-in text/voice, no live chat initially | Coordination benefit and moderation capacity |

Do not treat the recommended simultaneous model as approved until its test gates pass.

---

## 17. Source register

| Source | Evidence type |
|---|---|
| [Real-Time Strategy Games: A New AI Research Challenge](https://ijcai.org/proceedings/2003/0263.pdf) | Peer-reviewed / academic |
| [Terrain Analysis for Real-Time Strategy Games](https://ojs.aaai.org/index.php/AIIDE/article/view/12405/12264) | Academic model |
| [StarCraft II Ladder Map Post-Mortem: Golden Wall](https://www.gamedeveloper.com/design/starcraft-2-ladder-map-post-mortem-golden-wall) | Developer case study |
| [The Balance of Power: Progression and Equilibrium in RTS](https://waywardstrategy.com/2017/03/03/the-balance-of-power-progression-and-equilibrium-in-real-time-strategy-games/) | Practitioner guidance |
| [Time as a Resource, Part 2: Multiplayer Map Design](https://waywardstrategy.com/2015/06/07/time-as-a-resource-part-2-multiplayer-map-design/) | Practitioner guidance |
| [Starcraft from the Stands: Understanding the Game Spectator](https://dl.acm.org/doi/pdf/10.1145/1978942.1979053) | Peer-reviewed / empirical |
| [Unity of Command Developer Diary: Fog of War](https://unityofcommand.net/blog/2017/12/07/developer-diary-14-fog-of-war/) | Developer case study |
| [Procedural Content Generation for Games: A Survey](https://atlarge-research.com/pdfs/2013-hendrikx-procedural.pdf) | Academic survey |
| [Procedural River Growing](https://www.redblobgames.com/x/1723-procedural-river-growing/) | Developer/practitioner case study |
| [Multiobjective Evolutionary Design of StarCraft Maps](http://julian.togelius.com/Togelius2010Multiobjective.pdf) | Academic model |
| [Evaluating Competitive Game Balance with Restricted Play](https://homes.cs.washington.edu/~zoran/jaffe2012ecg.pdf) | Academic / empirical |
| [Automated Playtesting for Games](http://www.nealen.net/papers/3102071.3102105.pdf) | Academic / empirical |
| [A Review of Real-Time Strategy Game AI](https://ojs.aaai.org/aimagazine/index.php/aimagazine/article/view/2478/2457) | Academic survey |
| [Fog of War in an RTS Game Environment](https://www.researchgate.net/publication/224491323_Dealing_with_Fog_of_War_in_a_Real_Time_Strategy_Game_Environment) | Academic / empirical |
| [Learning to Play: Understanding In-Game Tutorials](https://pmc.ncbi.nlm.nih.gov/articles/PMC9676530/) | Peer-reviewed / empirical |
| [WCAG 2.2](https://www.w3.org/TR/WCAG22/) | Official standard |
| [WCAG Use of Color](https://www.w3.org/WAI/WCAG21/Understanding/use-of-color.html) | Official standard |
| [WCAG Non-text Contrast](https://www.w3.org/WAI/WCAG21/Understanding/non-text-contrast.html) | Official standard |
| [Source Multiplayer Networking](https://developer.valvesoftware.com/wiki/Source_Multiplayer_Networking) | Developer technical documentation |
| [Deterministic Lockstep](https://gafferongames.com/post/deterministic_lockstep/) | Practitioner technical guidance |
| [MDN WebSockets API](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API) | Official web documentation |
| [MDN Web Workers](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers) | Official web documentation |
| [MDN Page Visibility API](https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API) | Official web documentation |
| [OWASP WebSocket Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/WebSocket_Security_Cheat_Sheet.html) | Official security guidance |
| [TrueSkill: A Bayesian Skill Rating System](https://papers.neurips.cc/paper/3079-trueskill-a-bayesian-skill-rating-system.pdf) | Peer-reviewed / academic |
| [VALORANT Systems Health: AFK](https://playvalorant.com/en-us/news/dev/valorant-systems-health-series-afk/) | Developer case study |
| [ICO Age Appropriate Design Code](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/age-appropriate-design-a-code-of-practice-for-online-services/code-standards/) | Official regulatory guidance |
| [FTC COPPA Rule](https://www.ftc.gov/legal-library/browse/rules/childrens-online-privacy-protection-rule-coppa) | Official regulatory guidance |
| [Monetization in Games Review](https://pmc.ncbi.nlm.nih.gov/articles/PMC13371737/) | Academic review |
| [Stages of Game Development](https://www.snhu.edu/about-us/newsroom/stem/stages-of-game-development) | Practitioner guidance |
| [web.dev Tracing](https://web.dev/articles/abouttracing) | Official technical guidance |
| [Playwright Test Projects](https://playwright.dev/docs/test-projects) | Official technical documentation |

## Final status

**The research run is complete. The recommended path is a semantic-graph, map-native strategy core with bounded simultaneous route commitments as the first candidate to test.** The sequential and fixed-window alternatives remain live. The six maps should share one rules grammar, the old hex prototype should remain a legacy reference, and implementation should begin only after paper tests establish a clear control model, order model, and comeback structure.
