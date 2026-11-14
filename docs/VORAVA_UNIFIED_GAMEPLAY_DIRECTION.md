# VORAVA — Unified Gameplay Direction

**Status:** Provisional design direction for research and prototyping  
**Date:** 13 November 2026  
**Decision scope:** The strategic foundation and technical representation of the future game. This document does not approve final match rules or authorize changes to the legacy prototype.

## Update — current competitive gameplay hypothesis (13 November 2026)

The previous Stage 1 region-control, route-control, and objective-access experiments are retained as research artifacts. They are no longer the leading final-game candidates. The first gameplay hypothesis now to test is a compact 1v1 territorial strategy game built around **expansion, economic development, fortification, and multiple distinct attack patterns**. See [Territorial Command Core](COMPETITIVE_CONQUEST_CORE.md) for the first paper rules, costs, counters, worked examples, and falsification tests.

This direction is still a hypothesis. Do not build production gameplay code until independent rules review and paper sessions show that players understand the objective, have meaningful build-versus-attack decisions, can answer strong plays, and want to play again. The order/timing model and the final rules remain open.


## 1. Product direction

VORAVA should become a **competitive strategy game in which geography creates the decisions**.

The six authored maps are not future skins for the current hex demo. They are the central strategic content. The final game should use the geography of each map to create meaningful choices about access, control, route commitment, rotation, and opponent response.

The working strategic question is:

> **Where should I expand, develop, fortify, or attack, and how do I keep options open when my opponent pressures another front?**

The game should have one coherent core ruleset across the map library. The maps should differ because their spatial structure creates different strategic pressures, not because each map adds its own collection of unrelated mechanics.

This is the chosen direction for further research and paper prototyping. The exact game loop remains unselected.

## 2. What the prototypes contribute

The prototypes should be consolidated by purpose, not by copying their old rules into a single game.

| Workstream | Keep | Transform | Do not carry forward unchanged |
|---|---|---|---|
| Legacy hex prototype / Frontier Pact | Existing browser interaction, state-transition experience, selection UI, AI-command separation as an architectural goal, regional control and connected access as design ideas | Replace the 25-hex board with the authored map geometry and a new strategic topology; re-specify control, supply, economy, movement, combat, and scoring | Fixed 5×5 layout, passive regional income, current troop/fort/depot/march math, current AI, current victory logic, one-second timer model |
| ROOST | Discrete high-level player commitments, opponent prediction, visible reveal, causal feedback, deterministic replay as a requirement | Test whether limited strategic orders can express route commitment and counterplay on the map | Current neutral flock, boid force model, stack/spread control, attrition and banking rules |
| TOLL | Multi-front allocation as a candidate tension, public opponent history, deliberate commitment, reading repeated patterns | Explore a limited command/attention budget that does not require all-pay losses or an auction economy | Both tested all-pay configurations, purse depletion as a way of removing agency, the seven-junction map and its current ownership/payout rules |
| FRACTURE | Optional hidden information or scenario objectives if later human tests justify them | Potential later scenario rules layered over a stable, understandable core | Hidden motives as a requirement for the first ranked ruleset |
| Six-map atlas | The geography, map identities, routes, passes, crossings, landmarks, and strategic questions | Convert every map brief into a structured graph/geometry definition tested with the same core rules | Treating a map illustration or decorative terrain layer as a playable rules model |

### 2.1 The old hex game is not the final board

Keep index.html intact as a legacy reference while the new model is designed. Its 25 regions are useful for understanding the old prototype, but they should not constrain the final number, shape, or arrangement of strategic locations.

The hex idea may remain useful at a lower level if the eventual game needs tactical movement or local collision. That is a separate engineering decision. The macro strategy map should not be forced into a hex grid simply because the first demo used one.

### 2.2 What the old prototype audit prevents

The static audit documents several behaviors that must not silently become final rules:

- terrain labels and a decorative river do not affect simulation;
- the old supply model is rooted at a capital and only follows same-owner adjacency;
- passive income compounds as connected territory expands;
- AI and player marches have a timing asymmetry;
- combat and terminal checks contain incomplete or suspect behavior;
- the simulation depends on a browser interval rather than an explicit deterministic match step;
- there is no replay format, procedural map system, human multiplayer, or server authority.

Those findings are reasons to re-specify the game, not reasons to preserve or patch the old rules into the new design.

Reference: [Legacy Prototype v1 audit](LEGACY_PROTOTYPE_AUDIT.md).

## 3. The common strategic model

### 3.1 Geography has three distinct layers

**Layer A — Rendered geography**

This is the visible world: terrain, shorelines, water, ridges, passes, pools, terraces, vegetation, landmarks, labels, and map art. It helps players understand where they are and what a place looks like.

It must not secretly determine passability or strategic cost. A river shown on screen is only a river rule if the gameplay data explicitly says which crossings exist.

**Layer B — Strategic regions and routes**

This is the macro-level rules model. It defines meaningful locations and the connections between them.

- A **region** is a named strategic area or location.
- A **route** is an explicit connection between two regions.
- A **crossing** or **junction** is a strategically important route connection or meeting point.
- An **objective** is a location or condition players have a reason to contest.
- A **start slot** defines a legal player starting position and its tested rotation or mirror alternatives.

This layer is the core candidate for map control, access, route choice, objective reach, and network pressure.

**Layer C — Optional local movement**

If the final rules require individual units to navigate open terrain, use a local navigation mesh, hex grid, tile grid, waypoint network, or other appropriate movement representation. It should be independent of the macro strategic map.

Do not build Layer C until the game’s unit and movement model are chosen. A local grid is not needed merely to make the strategic graph function.

### 3.2 Candidate map data contract

A future map definition should be immutable and versioned. It should include:

| Data object | Candidate contents | Purpose |
|---|---|---|
| Map metadata | ID, name, version, size, coordinate system, design role | Stable identity and reproducible tests |
| Render geometry | Region outlines, coastline, visual height, landmarks, overlays | Visual presentation and orientation |
| Strategic regions | Region ID, display name, terrain class, height band, geometry reference | Named strategic locations |
| Route edges | Edge ID, endpoints, route type, base cost, passability, optional capacity/exposure | Explicit connectivity and route trade-offs |
| Objectives | Objective ID, location/region, access relationships, declared value class | Clear reasons to contest parts of the map |
| Start slots | Seat ID, spawn location, allowed rotation/mirror, parity metadata | Fair seat/map tests |
| Map variants | Variant ID, changed edge/region states, pre-match disclosure | Reproducible scenario variation |
| QA metadata | Expected connected areas, critical objectives, fairness metrics | Automated validation and regression tests |

Match ownership, units, influence, player orders, resources, and score should belong to the runtime match state, not the immutable map definition.

### 3.3 Same rules, different spatial decisions

The six maps should use the same core actions and resolution rules. Their geography should make those rules play differently:

| Map | Core spatial job | Player choice to create | Guardrail |
|---|---|---|---|
| The Long Wind | Open-field baseline with three approach bands | Contest the center or shift to a credible flank | No automatic center strategy |
| The Threaded Isles | Crossing network with loops and several links | Secure one passage, preserve another, or rotate | No single bridge or island lockout |
| The Divided Current | Branching routes that split and rejoin | Concentrate on one branch or keep parallel access | Not a pure tree with single points of failure |
| The Black Divide | Three distinct passes across a barrier | Defend, bypass, or rotate through another pass | No mandatory pass |
| The Still Mirror | Fine local corridors around pools and hummocks | Choose short routes and preserve local alternatives | Passability must be unmistakable at match zoom |
| The Copper Steps | Three terraces with multiple ascents and lateral links | Take the direct ascent or trade time for another approach | Visual elevation must not imply a nonexistent combat bonus |

The map briefs remain proposals until the graph geometry, start positions, and gameplay tests exist. The first actual greybox should be The Long Wind, but the core must then be challenged on a structurally different map before it is considered viable.

## 4. Candidate player decision cycle

Use this as the shared prototype scaffold:

**Read → Plan → Commit → Resolve → Reassess**

1. **Read:** inspect the current strategic map, ownership or influence, open routes, objective access, opponent pressure, and public action history.
2. **Plan:** decide which positions and connections matter now, what routes should remain available, and what the opponent may be preparing.
3. **Commit:** issue a bounded set of strategic intentions or actions.
4. **Resolve:** apply the chosen rules in a clear and reproducible order. The result must be understandable from the map and the orders that produced it.
5. **Reassess:** update the map state and choose a new plan.

The timing model is deliberately unresolved. Test simultaneous hidden commitment and reveal against sequential or real-time orders. Do not adopt simultaneous planning only because ROOST and TOLL used it.

The action verbs are also placeholders. Do not assume the final game needs armies, influence tokens, claims, buildings, or a particular resource until testing identifies what creates meaningful counterplay.

## 5. Core design constraints

These should guide every candidate ruleset.

### 5.1 Routes must create choices, not simply gates

A meaningful route has a cost, benefit, risk, or timing difference that players can perceive. A route is not meaningful merely because a line appears on the map.

A strategically important chokepoint is acceptable when alternatives exist and the trade-off is legible. A single route that permanently denies a player all meaningful options is a lockout problem, not a skill test.

### 5.2 Control should create position without automatic runaway growth

The old passive-income loop risks letting early territorial advantage turn into steadily stronger economic and military advantage. The new rules should test whether control can grant access, staging, objective influence, or positional flexibility without making every extra region compound power indefinitely.

This does not rule out an economy. It means an economy must be justified by distinct decisions and tested for snowballing, not copied from the old prototype.

### 5.3 Separate score from the ability to act

A player who falls behind should still have meaningful choices. TOLL’s tested all-pay systems make this a central design caution: losing commitments should not routinely leave players unable to participate.

The game should create recoverable pressure through alternate routes, timing, objective choice, and counter-positioning rather than relying on arbitrary rubber-band bonuses.

### 5.4 Make resolution inspectable

Players should be able to understand why an order succeeded or failed. Determinism helps reproduce outcomes, but it does not guarantee readability.

For every meaningful resolution, the interface should eventually show the relevant route, contest, order, and state change. A replay should be able to reconstruct the result.

### 5.5 Use public history to support opponent reading

The ROOST and TOLL research repeatedly identified a possible skill layer in learning an opponent’s habits. A match history or visible prior-action record may support this without making objectives secret.

Test whether people actually use the history and whether it helps them adapt. Do not add a large statistics panel just because it sounds competitive.

### 5.6 Keep ranked map states deterministic and disclosed

If the Siltturn or another environmental variant ever changes route access, its full state should be fixed before match start, visible to all players, and symmetric under tested seat rotations. No hidden random weather event should decide a ranked match.

## 6. First prototype comparison

Do not compare prototypes that change both the strategic object and the action-timing system. That would confound the result.

### Stage 1 — What players compete to control

Compare three separate control models on the same frozen version of **The Long Wind**:

- **Region control:** players contest named places; routes provide access.
- **Route control:** players contest connections, crossings, passes, and alternative paths; regions act as anchors.
- **Objective-access contest:** players contest public objectives; regions and routes determine access and opportunity.

Use the same player count, map geometry, objective layout, public information, start-slot rotations, and neutral facilitator script. Stage 1 uses alternating sequential turns with one control commitment per player turn; rotate which player moves first across matched tests. The actions and state effects must be complete enough to play, but do not introduce a different timing system, resource economy, or hidden-information layer for one model only.

The Long Wind is a baseline for observing the control question, not a claim that the map is already fair or solved. If one model advances, test it on a structurally different map such as The Threaded Isles, The Black Divide, or The Divided Current.

### Stage 2 — When and how players submit actions

Only after Stage 1 produces a provisional control model should the order model be compared. Keep the control model, map, action set, information visibility, and scoring assumptions as similar as possible.

- **Sequential:** players act one at a time; test first-player advantage and response chains.
- **Simultaneous commitment/reveal:** players commit privately, then reveal and resolve under explicit deterministic rules.
- **Real-time:** test only if evidence suggests continuous timing is necessary; check whether input speed, latency, and browser lifecycle dominate strategic skill.

Do not select simultaneous orders merely because ROOST or TOLL used them, and do not select real-time merely because VORAVA is browser-based.

### Stage 3 — Economic pressure

Start without a compounding passive-income loop. If all actions are effectively free and tests reveal no meaningful trade-offs, add one constraint at a time, such as an action limit or commitment budget. Measure whether it creates choices or merely removes agency.

### Stage 4 — Information restrictions

Start with a full-information baseline. If a later test justifies it, introduce one restriction at a time. Do not simultaneously add hidden agendas, fog of war, scouting, bluffing, and secret alliances.

### Shared evaluation

Record comprehension, meaningful choices, counterplay, map readability, expected versus actual outcomes, seat effects, loss attribution, recovery options, and voluntary rematch. Use the [Map-Native Paper Prototype Test Program](../playtesting/map-native/MAP_NATIVE_PAPER_TEST_PROGRAM.md) and the [Strategic Control Models and Core-Loop Alternatives research](../research/VORAVA_CORE_LOOP_ALTERNATIVES_RESEARCH.md).

Start with two players. Do not add FFA or teams before the core map contest is readable and viable on two contrasting maps.

## 7. Map validation plan

Automated map QA should check:

- every start can reach required objectives;
- key route distances and time-to-first-contest are comparable across tested seats;
- node and edge connectivity;
- articulation points and bridge edges;
- number of edge-disjoint routes to critical regions;
- alternate routes after a route or region is lost;
- route cost and capacity if those rules exist;
- objective access parity;
- mirrored and rotated start variants;
- pathfinding using representative unit footprints if local units exist;
- visual overlays, labels, and passability at normal match zoom.

Metrics are diagnostic, not a single balancing score. A map can have mathematically similar path lengths and still be strategically one-sided. Conversely, asymmetry can be fair when it creates equivalent strategic opportunities. Automated agents help screen and compare layouts; human playtests decide whether the choices are understandable and interesting.

## 8. Phased build recommendation

**Phase 1 — Research and paper rules.** Compare region control, route control, and objective-access contest on the same Long Wind baseline under one fixed order protocol. Only then compare sequential and simultaneous order timing; test real-time conditionally. Add economic pressure and information restrictions in separate later experiments. Test the provisional core on a contrasting map before implementation.

**Phase 2 — Map schema and greybox.** Define a versioned map format and build one playable geometry with graph overlays. Keep art simple until route structure and objective placement are stable.

**Phase 3 — Deterministic simulation.** Separate the pure rules engine from rendering. Commands should be validated by the engine, not only disabled by the UI. Use fixed-step simulation where needed, deterministic seeds, structured events, and replayable match state.

**Phase 4 — AI and automated screens.** Have agents submit the same validated commands as human players. Use several behavior styles rather than one simplistic opponent. Test map starts, openings, route removal, dominant actions, and match outcomes.

**Phase 5 — Human validation.** Run novice and experienced 1v1 sessions. Test comprehension, route prediction, perceived fairness, loss attribution, rematch, and session duration.

**Phase 6 — Full map pool and modes.** Extend to all six maps and only then evaluate teams, FFA, hidden-objective scenarios, diplomacy, or Siltturn variants.

## 9. Decisions explicitly not made

This document does not approve:

- real-time, turn-based, or WEGO resolution;
- the number or type of units;
- the final action list;
- whether control is ownership, influence, occupancy, or network access;
- combat or non-combat contest resolution;
- the economy, resource types, or production rates;
- scoring, victory thresholds, or match duration;
- terrain costs, elevation bonuses, line of sight, or water traversal;
- faction mechanics or asymmetry;
- active Siltturn gameplay;
- team, FFA, diplomacy, or hidden-objective modes;
- an engine rewrite, network architecture, or production deployment.

Any future implementation proposal must identify which research or playtest result supports it.

## 10. Project integrity and implementation boundary

- Keep index.html unchanged while this direction is researched and paper-tested.
- Treat the current hex demo as Legacy Prototype v1, not as the VORAVA production client.
- Do not alter the six map briefs until a shared ruleset has been tested against their intended spatial roles.
- Keep the research evidence, design hypotheses, and approved rules separate.
- No production deployment or merge is part of this work.

Related documents:
- [Map-Native Convergence Research](../research/VORAVA_MAP_NATIVE_CONVERGENCE_RESEARCH.md)
- [Six-Map Design Library](maps/README.md)
- [Legacy Prototype v1 Audit](LEGACY_PROTOTYPE_AUDIT.md)
- [World & Map Playability Bible](VORAVA_WORLD_AND_MAP_PLAYABILITY_BIBLE.md)
- [Prototype Lab Results](../research/PROTOTYPE_LAB_RESULTS.md)
