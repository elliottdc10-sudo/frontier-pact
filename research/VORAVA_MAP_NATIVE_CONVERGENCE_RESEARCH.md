# VORAVA: Map-Native Gameplay Convergence Research

**Prepared:** 13 November 2026  
**Status:** Research synthesis and design hypothesis; not a locked ruleset  
**Scope:** Consolidate the legacy hex prototype, the six authored map briefs, and the ROOST, TOLL, FRACTURE, and Frontier Pact concept work into one research direction.

## Executive recommendation

VORAVA should move forward as a **map-native competitive strategy game**. The authored geography should become part of the game’s actual decision system, not a new skin applied to the existing 5×5 hex demo.

The best current unifying problem is:

> **Which regions, routes, and crossings should I control or threaten, and how can I preserve options when the opponent contests them?**

The six maps already describe variations of this problem: open approaches, island crossings, branching channels, mountain passes, local wetland routes, and terrace access. This is a stronger shared foundation than combining the old prototypes literally.

The recommendation is to preserve the most transferable ideas from earlier work while designing a new ruleset around a common geographic model:

- **Keep:** meaningful regional control, route access, network connectivity, opponent reading, constrained strategic commitments, deterministic and explainable resolution, and public match history.
- **Transform:** Frontier Pact’s supply and territory ideas into a more map-sensitive contest where control creates position and access without automatically producing runaway economic power.
- **Test, do not assume:** simultaneous hidden planning, finite command capacity, local route costs, objective scoring, and dynamic map states.
- **Do not carry forward unchanged:** the old passive-income hex rules, TOLL’s all-pay bidding economy, or ROOST’s current flock physics and banking rules.
- **Keep separate or defer:** FRACTURE-style hidden agendas and large-player-count diplomacy. They may be useful later, but they should not complicate the first competitive ruleset.

This is a direction to prototype, not a claim that the final game is already designed.

## 1. What currently exists

### 1.1 The legacy browser game

The current tracked browser prototype is a single-page HTML/CSS/JavaScript demo. Its simulation, artificial intelligence, timing, state, rendering, and input handling live in index.html.

The repository’s static audit records the implementation as:

- a fixed 25-region, 5×5 offset-hex-style board;
- four faction identities with Free-for-all, Duel, and Teams setup variants;
- capital-rooted connected supply;
- passive treasury and manpower income;
- recruitment, fortification, depots, marches, and deterministic garrison-versus-defense combat;
- three simple AI opponents; and
- a one-second browser interval that advances the match.

The audit also confirms what is absent: no actual human multiplayer, server-authoritative match state, replay format, configurable map generator, fog of war, diplomacy, terrain effects, or headless simulation runner.

Most importantly for this redesign, the terrain labels and decorative river art have no simulation effect. The existing map does not encode the authored physical geography as functional game space.

**Interpretation:** the hex prototype is a useful interaction and implementation reference. Its board shape, economic loop, units, victory rules, combat math, and pacing are not requirements for the finished game.

Source: [Legacy Prototype v1 audit](../docs/LEGACY_PROTOTYPE_AUDIT.md).

### 1.2 The map library

The six map briefs are designed as distinct strategic experiences, not six versions of one generic arena:

| Map | Geographic structure | Strategic question |
|---|---|---|
| The Long Wind | Open landscape with three broad approach bands | Is the center worth contesting, or are the flanks better? |
| The Threaded Isles | Island groups connected by several passages | Which crossing network should be secured, and when should a player change route? |
| The Divided Current | Branching river channels that split and rejoin | Should a player concentrate on one branch or preserve alternate routes? |
| The Black Divide | Mountain spine with three named passes | Which pass merits attention, and when is a rotation better than a direct contest? |
| The Still Mirror | Wetland pools, hummocks, and short local corridors | Which nearby route gives the best access without becoming trapped? |
| The Copper Steps | Lower, middle, and upper terraces connected by ramps and traverses | Which elevation route creates useful access, and how should a player preserve lateral movement? |

All six remain proposed designs. The map index explicitly says they are not implemented, playable, balance-tested, or ranked-approved. Their strategic value is currently in the authored geography and the questions they are intended to create.

Sources: [Six-map library index](../docs/maps/README.md) and its six linked individual map briefs.

### 1.3 The other candidate concepts

The concepts are useful evidence, but they are not interchangeable rulesets:

| Candidate | Original strategic center | Current disposition for convergence |
|---|---|---|
| Frontier Pact | Persistent territory, supply, expansion, economy, marches | Retain network and access as candidate foundations; redesign the economy and control incentives |
| ROOST | Simultaneous placement of Lure/Scare influences on a shared moving flock | Retain the idea of discrete high-level commitments and readable resolution as hypotheses; do not carry the current flock model forward |
| TOLL | Hidden multi-front chip allocation, all-pay bids, contested junctions | Retain bounded strategic allocation and opponent-pattern reading as hypotheses; reject the tested all-pay versions as current candidates |
| FRACTURE | Hidden objectives or doctrines in a social-deduction FFA | Defer as a possible scenario layer; not a suitable default foundation for ranked 1v1 |
| Six-map atlas | Authored geography with different route structures | Promote to the center of the new design; every map should express the same core rules through different topology |

## 2. What the automated tests actually tell us

The corrected lab summary dated 13 November 2026 contains deterministic bot and simulation screening, not human playtest results.

### 2.1 TOLL

Two distinct rules interpretations were tested across 1,000 matches each.

| Measure | Model A: permanent one-time acquisition | Model B: recurring re-contestable control |
|---|---:|---:|
| Early full-board exhaustion | 100.0% | 0.0% |
| Mean match length | 3.09 rounds | 5.62 rounds |
| Aggressor archetype win share | 63.0% | 79.2% |
| Chips spent / score paid | 2.009:1 | 1.303:1 |
| 3+ consecutive dead-player rounds under the heuristic proxy | 0% | 0% |

Model A exhausts its seven-node board almost immediately. Model B avoids that specific problem but has a very strong aggressor-policy advantage. Neither configuration passes the current P0 screen.

The test does not prove that all forms of bidding, hidden commitment, or junction control are bad. It does show that these exact TOLL versions do not yet produce a convincing economic or strategic loop.

**Convergence lesson:** a limited number of meaningful commitments may create interesting opponent reads. An all-pay cost, a purse that can be depleted, recurring node income, and persistent access advantages are separate design choices. They must not be bundled together as if they were one mechanic.

### 2.2 ROOST

The ROOST lab tested 75 combinations in its main physics sweep and ran additional full-match checks.

- 13 of 75 cells met the limited dynamics-only screen.
- Zero of 75 passed the 24-token hotspot marker-overlap proxy.
- Zero of 78 candidate full-match checks reached the 20-bank objective.
- All 78 candidate checks conserved the tested flock ledger.
- Five of five tested deterministic replay checks reproduced identical hashes.
- The stacking sweep exposed a trade-off: settings that made banking possible also made the stacking policy dominate the tested one-reveal controls.

This establishes that the local simulation could be made deterministic and that the tested physics parameter combinations did not produce a viable scoring-and-counterplay band. It does not establish that every swarm-control game is unworkable, and it does not measure human prediction, comprehension, or fun.

**Convergence lesson:** discrete high-level choices, a visible reveal, reproducible resolution, and inspectable cause-and-effect remain worth testing. The current flock, force, stacking, attrition, and banking rules do not earn a place in the new core.

### 2.3 Evidence boundary

These lab results are useful for rejecting fragile implementations early. They are not substitutes for human playtests. Human prediction, first-action time, loss attribution, spectator understanding, meaningful comeback chances, and voluntary rematches remain unmeasured.

The current main branch contains the summary report and one 10,000-character base64 segment named research/bundles/data/VORAVA_P0_LABS_BUNDLE.b64.00. However, its tracked tree does not contain the runnable research/prototypes directory, the raw CSV/JSON ledgers, a complete ZIP bundle, or the remaining bundle pieces/manifest needed to verify reconstruction. The single segment is not enough to establish a complete reproducible artifact. The reported results are therefore **not independently reproducible from the current main checkout**. Preserve the summary as historical evidence, but restore and verify the missing scripts, ledgers, and complete bundle before treating the lab as reproducible research.

Source: [Prototype Lab Results](PROTOTYPE_LAB_RESULTS.md).

## 3. Research findings for a map-native game

### 3.1 Players can learn space as a connected network

Chrastil and Warren’s virtual-navigation experiment, “From Cognitive Maps to Cognitive Graphs,” investigated how people learn an unfamiliar environment. The paper distinguishes route knowledge (sequences of familiar turns) from survey knowledge (a globally consistent metric map) and presents evidence that people can also acquire labeled graph-like knowledge: places connected by paths, with local distance and direction information.

This is relevant to VORAVA because a player should be able to reason about a map as a set of meaningful places and connections. Players should not need to memorize an invisible coordinate system or infer traversability from decorative textures.

**Design translation:** use recognizable landmarks and clear route links. Make the strategic map understandable as connected space, while keeping the visual geography natural and memorable.

**Limit:** a virtual maze navigation experiment is not a strategy-game balance study. It supports a model of spatial understanding, not a specific set of game rules.

Source: [Chrastil & Warren (2014), From Cognitive Maps to Cognitive Graphs](https://pmc.ncbi.nlm.nih.gov/articles/PMC4229194/).

### 3.2 A spatial graph can sit above or alongside a visual grid

Amit Patel’s map-representation guide explains that pathfinding does not require the same representation as the rendered map. A game can render a grid, polygons, or natural-looking terrain while its pathfinding operates on a graph or another abstract representation. The right model depends on how movement and decisions work.

This is a strong technical precedent for not making the 5×5 hex arrangement dictate the final VORAVA atlas. The game can use authored map geometry and a strategic route graph. A tile or hex grid may still be useful underneath for local movement or collision, but it should not be the only definition of the world.

Source: [Amit Patel, Map Representations](https://theory.stanford.edu/~amitp/GameProgramming/MapRepresentations.html).

### 3.3 Chokepoints and regions can be analyzed systematically

Perkins’s 2010 AIIDE paper, “Terrain Analysis in Real-Time Strategy Games,” presents a method for decomposing RTS terrain into regions and identifying chokepoints. The research compares algorithmic chokepoints with those identified by human participants on competition maps and reports strong agreement.

Uriarte and Ontañón’s BWTA2 work improves the speed and quality of terrain analysis for RTS maps, including region decomposition and chokepoint detection.

**Design translation:** use graph analysis and terrain-analysis tools to find unexpected bridges, chokepoints, isolated areas, or route asymmetries before human matches. These analyses should alert designers to suspicious map features, not automatically decide what is fun.

Sources:
- [Perkins (2010), Terrain Analysis in Real-Time Strategy Games](https://ojs.aaai.org/index.php/AIIDE/article/view/12405).
- [Uriarte & Ontañón (2016), Improving Terrain Analysis and Applications to RTS Game AI](https://doi.org/10.1609/aiide.v12i2.12889).

### 3.4 Competitive map design starts with a gameplay goal

Blizzard’s published StarCraft II map-development account describes beginning from a specific gameplay goal, iterating the layout through designer and QA playtests, stabilizing the design before art production, and then running a performance pass. Its map-pool decisions prioritize gameplay experience and variety over visual novelty.

Riot’s VALORANT account of creating Split describes a map built around a specific positional relationship. The first central tower was too powerful and drew too much action away from the objectives; the designers changed the geometry and connections across several iterations.

**Design translation:** each VORAVA map should have one clearly named strategic job. Greybox the playable space before detailed art. When a map fails, determine whether the geometry or the underlying gameplay assumption is wrong before adding more rules.

Sources:
- [Blizzard (2017), How Does Blizzard Make Maps?](https://news.blizzard.com/en-us/article/20984531/how-does-blizzard-make-maps).
- [Riot (2020), The Creation of Split](https://playvalorant.com/en-us/news/dev/the-creation-of-split/).

### 3.5 Automated balancing is a screening method, not a fun detector

Rupp, Eberhardinger, and Eckert’s 2025 paper proposes a simulation-driven method for balancing competitive game levels through repeated agent play. Their experiment uses a simplified two-player Neural MMO scenario with resource gathering and survival, and tests whether map changes can move the environment toward a target balance.

The lesson is that automated simulations can screen for pathing, resource, and start-position problems at scale. But an equal simulated win rate does not guarantee that people perceive the map as fair, understand it, or enjoy playing it.

Rossato and colleagues’ Risk-variant study is a useful warning against optimizing a single numeric objective. Their evolutionary system produced shorter and more balanced versions, but the optimization often favored extremely small maps and nearly trivial games. The paper also notes that rule-based agents cover only a limited portion of strategic possibilities.

**Design translation:** use automated tests for validity, connectivity, route parity, and suspicious strategy dominance. Then use human tests for clarity, agency, interesting decisions, fairness perception, and replay desire. Do not optimize only for win rate, match length, or map size.

Sources:
- [Rupp et al. (2025), Simulation-Driven Balancing of Competitive Game Levels with Reinforcement Learning](https://arxiv.org/abs/2503.18748).
- [Rossato et al. (2023/2024), Evolutionary Tabletop Game Design: A Case Study in the Risk Game](https://arxiv.org/abs/2310.20008).

### 3.6 Simultaneous commitment is an option, not a conclusion

ROOST and TOLL share a structural idea: players commit without seeing every opponent choice, the choices are revealed, then the match resolves. Frozen Synapse is a notable developer case study in spatial and temporal order planning. Its postmortem also describes the UI burden of issuing detailed spatial and timing orders.

This makes simultaneous planning worth testing, but it is not automatically the correct answer. A complicated order interface can make a strategy game feel like a fiddly command editor. VORAVA should compare simultaneous plans against sequential or continuous orders using the same map and objective, measuring both strategic quality and usability.

Source: [Mode 7 Games, Postmortem: Frozen Synapse](https://www.gamedeveloper.com/audio/postmortem-mode-7-games-i-frozen-synapse-i-).

## 4. Converged design hypothesis

### 4.1 The central unit of strategy is the connection

A region matters because it gives the player something meaningful: access to another area, a route option, a position from which to contest an objective, a safe rotation, or the ability to deny a rival an approach.

A connection matters because it links strategic regions. It may differ in distance, exposure, width, capacity, elevation, or environmental state. Those differences should be visible and rule-defined.

This is more adaptable than defining every strategic decision as “capture the adjacent hex.” It allows the geography to shape the conflict without requiring every map to use a different core ruleset.

### 4.2 Separate three map representations

Use three distinct layers, and only implement the layers the final game needs:

1. **Visual geometry:** the illustrated coastline, water, ridges, wetlands, cliffs, landmarks, and region outlines. This layer is for rendering and orientation. It must not secretly define collision or movement.
2. **Strategic graph:** named regions or locations and the explicit links between them. This is the primary candidate representation for macro strategy: route access, connectivity, junction control, objective reach, and network pressure.
3. **Optional local movement representation:** a grid, hex mesh, navigation mesh, or local graph used only if the final game requires detailed unit movement or collision. It can be generated from or mapped to the visual terrain. It does not have to match the strategic graph.

This separation lets the authored maps be drawn as natural geography while the game reasons over a clear, testable structure.

### 4.3 Candidate map data

A first structured map format should describe:

- map identity, version, dimensions, and coordinate system;
- region IDs, names, polygon/shape references, and terrain/height labels;
- route edges with endpoints, route type, base traversal cost, passability, and any tested capacity or exposure attributes;
- strategic objectives and their access relationships;
- legal starting slots and seat rotations;
- declared map variants, including any pre-match environmental state;
- metadata for fairness checks and playtest instrumentation.

Runtime ownership, influence, units, orders, and score belong to match state, not immutable map data. A route’s decorative depiction must never be the authority for its passability.

### 4.4 Candidate player loop

The shared decision loop to test is:

**Read → Plan → Commit → Resolve → Reassess**

- **Read:** understand the current control state, open routes, opponent pressure, objectives, and public match history.
- **Plan:** choose which locations or connections deserve attention and what alternatives must remain open.
- **Commit:** submit a bounded set of strategic intentions or actions. Test whether they are simultaneous, sequential, or continuously issued.
- **Resolve:** apply movement, contest, access, or objective rules in a deterministic and inspectable order.
- **Reassess:** update the strategic picture and adapt the next plan.

This is a research scaffold, not an approved phase structure. The first paper prototype should compare at least two order systems instead of locking WEGO by inheritance from ROOST and TOLL.

### 4.5 Preserve counterplay

The new game should avoid reproducing the worst aspects of the old Frontier Pact economy or the TOLL purse:

- Territory should not automatically generate an ever-growing military advantage without meaningful trade-offs.
- Losing one route should create pressure and a recoverable problem, not silently eliminate a player’s legal actions.
- Access advantages should be visible and contestable.
- The ability to act should not collapse simply because a player lost one auction or one early region.
- The game should reward preserving options as well as taking objectives.
- A player should be able to explain the cause of a loss and identify a plausible alternative decision.

These are design constraints to test. The eventual economy, scoring, unit model, and comeback mechanisms remain undecided.

## 5. How the six maps fit one ruleset

| Map | What it should teach or test | Critical failure to guard against |
|---|---|---|
| The Long Wind | Readable contest between a direct central approach and credible flanks | Center is always correct, or flanks are irrelevant |
| The Threaded Isles | Choosing between several crossings and maintaining network redundancy | One bridge, island, or node disconnects all meaningful play |
| The Divided Current | Choosing between branches while preserving rejoining paths and alternate access | The map becomes a pure tree with single-point failures |
| The Black Divide | Choosing among three different passes and rotating around concentrated defense | One pass is mandatory and the other two are fake choices |
| The Still Mirror | Making short local route decisions with clear pools, hummocks, and cross-links | Players cannot reliably read passability at match zoom |
| The Copper Steps | Comparing direct ascent, switchback, alternate ramp, and lateral terrace movement | One summit or one ramp dominates; visual height implies nonexistent rules |

The maps should not be six separate mini-games. They should ask different strategic questions through the same core systems. Map-specific terrain effects should only be added where the visual affordance is clear, the rule is symmetric, and the effect produces a tested decision.

## 6. A fair-map validation framework

Automated checks should include:

- reachability from every legal start to all critical objectives;
- weighted shortest-path distance and time-to-first-contest;
- node and edge connectivity;
- articulation points and bridge edges;
- number of edge-disjoint routes to important regions;
- path lengths and access opportunities after mirrored or rotated starts;
- alternate-route availability after removing one node or edge;
- passability checks for every terrain class;
- objective value and route access parity;
- pathfinding checks using representative unit sizes if local unit movement exists.

These metrics diagnose potential problems; none is a universal score for fun. A map without chokepoints may be strategically flat. A map with a chokepoint may be interesting if the risk is readable and there is real counterplay.

Human tests should complement the metrics:

- Can a first-time player point to the important routes and explain what they connect?
- Can the player predict what a route commitment is likely to achieve?
- Do different players choose distinct viable approaches?
- Can a losing player name the decision that most changed the match?
- Does the map produce several credible responses rather than one dominant opening?
- Does a player voluntarily want a rematch?
- Do spectators understand the important contest without a lengthy explanation?

## 7. Research and prototyping plan

### Stage A — Formalize one shared abstract ruleset

Create a paper prototype using named regions, route links, objectives, and a small set of player actions. Do not use the old hex economy or the TOLL purse. Keep the prototype small enough that players can understand a round and complete a first meaningful decision quickly.

Use The Long Wind as the neutral baseline. Use The Threaded Isles and The Black Divide as contrasting tests of route redundancy and chokepoint choice.

### Stage B — Compare order systems

Run the same map and objective with:
- simultaneous hidden commitment followed by reveal and deterministic resolution;
- sequential orders with the opponent able to respond;
- a simple continuous/real-time order model if the intended game feel requires it.

Keep the strategic action set as constant as possible. Record order count, decision time, missed/invalid actions, counterplay, perceived fairness, outcome clarity, and voluntary rematch.

### Stage C — Test the map-native systems

Only after the order system is understood, test candidate mechanics separately:

- region control versus route control;
- influence versus physical unit presence;
- route cost and capacity;
- contested objectives;
- supply/access networks;
- limited action or command budgets;
- asymmetric map positions with mirrored or rotated seat tests.

Do not combine all of these at once. Use ablation tests: remove one mechanic and see whether the actual decisions become shallower.

### Stage D — Greybox and instrument the first digital map

Implement a single playable layout, not all six at once. The Long Wind is the baseline. Add graph overlays, path previews, objective reachability, route-cost diagnostics, deterministic replay, and a headless simulation harness before high-cost art.

Then repeat on a map whose topology differs sharply from the baseline. If the core strategy only works on an open plain, the rules are not yet map-native.

### Stage E — Expand the map pool and player formats

After a readable and balanced 1v1 ruleset exists, test the remaining maps. Add teams, FFA, hidden-objective scenarios, diplomacy, and seasonal variants only when their player interactions justify the added complexity.

The Siltturn should initially remain a predictable, pre-match map variant. If it ever affects ranked access or routes, its full state should be visible before players commit.

## 8. Explicitly unresolved decisions

No decision has been made yet about:

- real-time, turn-based, or simultaneous resolution;
- whether players command units, influence, claims, or abstract orders;
- region ownership versus edge/route control;
- combat or non-combat conflict resolution;
- the resource/economy model;
- action limits and command budgets;
- scoring and match-ending conditions;
- map symmetry policy and starting-slot rules;
- terrain costs, elevation, visibility, or water traversal;
- active Siltturn effects;
- faction asymmetry;
- 2v2, FFA, diplomacy, or hidden-objective modes;
- the final engine, network architecture, or headless runner.

Do not turn any of these into implementation assumptions simply because an old prototype already has code for them.

## 9. Sources and evidence classification

**Primary experimental or academic research**
- Chrastil, E. R., & Warren, W. H. (2014). “From Cognitive Maps to Cognitive Graphs.” *PLOS ONE*. [Article](https://pmc.ncbi.nlm.nih.gov/articles/PMC4229194/). Empirical spatial-learning work; relevant to route/graph comprehension, not game fun.
- Perkins, L. (2010). “Terrain Analysis in Real-Time Strategy Games: An Integrated Approach to Choke Point Detection and Region Decomposition.” *AIIDE*. [Paper](https://ojs.aaai.org/index.php/AIIDE/article/view/12405). Formal terrain-analysis method; detects spatial structure, not strategic quality.
- Uriarte, A., & Ontañón, S. (2016). “Improving Terrain Analysis and Applications to RTS Game AI.” *AIIDE*. [Paper](https://doi.org/10.1609/aiide.v12i2.12889). Terrain decomposition and chokepoint analysis for RTS reasoning.
- Rupp, F., Eberhardinger, M., & Eckert, K. (2025). “Simulation-Driven Balancing of Competitive Game Levels with Reinforcement Learning.” [arXiv](https://arxiv.org/abs/2503.18748). Automated level balancing in a simplified simulated two-player environment; not human validation.
- Rossato, L. B., Bombardelli, L. B., & Tavares, A. R. (2023/2024). “Evolutionary Tabletop Game Design: A Case Study in the Risk Game.” [arXiv](https://arxiv.org/abs/2310.20008). Useful warning about optimizing a narrow metric with limited agents.

**Official developer process and design case studies**
- Blizzard Entertainment (2017). “How Does Blizzard Make Maps?” [Article](https://news.blizzard.com/en-us/article/20984531/how-does-blizzard-make-maps). Developer map workflow and map-pool selection.
- Carney, C., & Garrozzo, S. (2020). “The Creation of Split.” *VALORANT*. [Article](https://playvalorant.com/en-us/news/dev/the-creation-of-split/). Iterative geometry and strategic experience design.
- Mode 7 Games. “Postmortem: Mode 7 Games’ Frozen Synapse.” *Game Developer*. [Article](https://www.gamedeveloper.com/audio/postmortem-mode-7-games-i-frozen-synapse-i-). Practitioner case study for simultaneous spatial/temporal order planning and UI complexity.

**Technical design reference**
- Patel, A. “Map Representations.” [Red Blob Games / Stanford-hosted guide](https://theory.stanford.edu/~amitp/GameProgramming/MapRepresentations.html). Explains grid, polygonal, and graph representations for movement and pathfinding; a technical guide, not a player study.

**Project-specific evidence**
- [Legacy Prototype v1 audit](../docs/LEGACY_PROTOTYPE_AUDIT.md).
- [Prototype lab results](PROTOTYPE_LAB_RESULTS.md).
- [Six-map design library](../docs/maps/README.md).
- [World and map playability bible](../docs/VORAVA_WORLD_AND_MAP_PLAYABILITY_BIBLE.md).

## Final status

**Adopt the map-native convergence direction for research and paper prototyping. Do not treat it as an approved final ruleset.** The hex prototype is now a legacy implementation reference, the six maps are the intended strategic geography, and the earlier concepts are sources of selective design hypotheses rather than systems to merge wholesale.
