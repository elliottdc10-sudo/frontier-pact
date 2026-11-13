# VORAVA — Map-Native Paper Prototype Test Program

**Status:** Proposed experimental protocol; no final game rules approved  
**Prepared:** 13 November 2026  
**Purpose:** Determine what players should compete to control before serious digital implementation.

## 1. Goal

Test whether the VORAVA map atlas can support a deep, competitive strategic game with one coherent ruleset.

The paper prototype should answer:
1. What creates meaningful strategic decisions: regions, routes, or objectives?
2. Does the map topology change player plans in visible ways?
3. Should players act sequentially, commit simultaneously, or issue real-time orders?
4. Can a player understand why a plan succeeded or failed?
5. Can a player recover from losing a major route or objective?
6. Does the match create an honest desire for a rematch?

This protocol deliberately avoids the legacy hex economy, TOLL’s old all-pay purse, and ROOST’s current flock physics. It tests new map-native ideas.

## 2. What is and is not being tested

### Included
- a drawn strategic map;
- named regions and routes;
- a small set of objectives;
- player commitments or orders;
- a visible resolution process;
- opponent decision-making;
- limited counterplay and route alternatives.

### Excluded from the first paper tests
- persistent passive income;
- troop recruitment and combat arithmetic;
- faction-specific powers;
- diplomacy and secret alliances;
- hidden objectives;
- fog of war;
- procedural map generation;
- dynamic Siltturn changes;
- ranked ladders, progression, cosmetics, and monetization.

Those systems are not forbidden forever. They are excluded now because they would make it difficult to identify what actually makes the map-native loop interesting.

## 3. Test design: separate what is contested from when actions happen

There are two independent research dimensions.

**Dimension A — Control model**
- A: Region control.
- B: Route control.
- C: Objective-access contest.

**Dimension B — Order model**
- 1: Sequential orders.
- 2: Simultaneous hidden commitment and reveal.
- 3: Real-time order submission, only if the earlier tests suggest the intended experience needs continuous timing.

Do not test all combinations at once. First compare all three control models on the same Long Wind baseline using alternating sequential turns with one control commitment per player turn. Rotate the first player across matched sessions. Then keep the strongest provisional control model and compare order timing. This sequential baseline is an experimental control, not an approved final timing model. Stage 2 and later map tests assess portability; they must not be confused with the initial control-model comparison.

## 4. Frozen map version

Use the exact [The Long Wind Greybox v0.1](../../docs/maps/LONG_WIND_GREYBOX_V0_1.md) graph for all Stage 1 candidates. Its node/edge IDs and abstract weights are fixed for a matched comparison. The topology workbench at [map-workbench.html](../../map-workbench.html) is an inspection aid, not a rules engine. A map revision requires a new version and a documented decision about whether earlier sessions remain comparable.

## 5. Rules-readiness prerequisite

The first structural dry-run is recorded in [Stage 1 Rules Readiness and Structural Dry-Run](STAGE1_DRY_RUN_AND_RULES_READINESS.md). Its initial audit found that the conceptual descriptions were incomplete and that a naive shared-marker implementation made the three labels mechanically isomorphic. That finding predates the executable packets below.

### Active Stage 1 packet version

The active candidate set is **Stage 1 Rules Packet v0.2.0**. See [the v0.2 packet index](rules/README.md) for the three active packets and [the v0.2 crosswalk](rules/STAGE1_RULES_PACKET_CROSSWALK_V0_2.md) for their shared contract. The v0.1 packets remain historical references and are not silently rewritten.

In Objective Access v0.2, one survey-team action may traverse at most two graph edges. The Long Wind edge weights remain abstract topology-analysis metadata and do not act as movement points. Keep this rule version fixed during any matched comparison.

See the [Stage 1 v0.2 first-pass rules audit](STAGE1_V0_2_RULES_AUDIT.md) for the document/code cross-check and known design risks.

Before human sessions, two independent reviewers must execute each active packet and S1–S10 without inventing rules, identify any unresolved ambiguity, and confirm the same map and experiment controls are used. A 432-match diagnostic tournament now screens the three control models with legal-random, score-greedy, and frontier-expansion policies; its results are exploit-finding evidence only, not human strategy or fairness evidence. See the first-pass audit for the observed Route Control initiative warning. The automated S10 check is deterministic replay only; actual player predictions must still be collected during supervised human sessions. S6 demonstrates that a legal response exists, not that it creates a successful comeback.

## 6. The three paper prototypes

These are deliberately narrow research prototypes, not three final game pitches.

### Prototype A — Region Control

**Research question:** Do meaningful places create enough strategic depth when the routes primarily serve as connections?

A region is a named place. Players make commitments that affect regional control or influence. Routes define legal access. The test focuses on the value of central and flank regions, local positioning, and the ability to change plans.

Test on The Long Wind first.

Record:
- which regions players value;
- whether the center dominates;
- whether players use both flanks;
- whether a loss in one region can be answered elsewhere;
- whether region value changes with opponent positioning.

Do not attach passive income to region ownership in the first experiment. That would test a compounding economy, not simply the strategic value of regional control.

### Prototype B — Route Control

**Research question:** Does competing for access and connections produce more interesting decisions than competing for places?

Routes are named links between regions. Players make commitments that affect route access, crossing control, or route pressure. Regions remain anchors and can contain objectives, but the route network is the main object of strategic attention.

Use The Long Wind in Stage 1 so route control is compared directly against region control and objective-access contest under the same baseline geography and order protocol. If route control advances, use The Threaded Isles and The Black Divide as topology stress tests.

Record:
- which routes players prioritize;
- whether alternative routes are used;
- whether one bridge or pass becomes mandatory;
- whether a player can rotate after a route loss;
- whether players deliberately preserve route redundancy;
- whether route choices produce readable consequences.

This is the leading candidate because several map briefs are explicitly organized around crossings, branches, passes, and access. That is a project-specific hypothesis, not a universal rule.

### Prototype C — Objective-Access Contest

**Research question:** Can the map network create competitive pressure without permanent regional or route ownership?

Objectives are named locations or conditions. Players compete to reach, contest, influence, or hold them according to a temporary or recurring rules model. Routes determine access and opportunity.

Use The Long Wind in Stage 1 so objective-access contest is compared directly against region control and route control under the same baseline geography and order protocol. If it advances, use The Divided Current as a branching/rejoining topology stress test.

Record:
- whether objectives make the map meaningful;
- whether players rotate pressure among objectives;
- whether one objective attracts all play;
- whether a player can recover after losing the first contest;
- whether scoring can be clearly attributed to a decision.

Do not begin with hidden objectives. All test objectives should be public so that the experiment isolates map access and contest mechanics.

## 7. Map order

The first control-model comparison must use the **same frozen version of The Long Wind for all three models**. Do not assign each control model a different first map: doing so would confound the control object with map topology.

### Stage 1 — The Long Wind: matched control-model baseline

Compare Region Control, Route Control, and Objective-Access Contest using the same open map, player count, public information, and starting seats. Use alternating sequential turns with one control commitment per player turn, and rotate which player starts across matched sessions. The purpose is to discover which control object creates better decisions under comparable spatial conditions.

### Stage 2 — one topology stress test for the provisional survivor

After the Stage 1 comparison, select a structurally different map based on the surviving model's largest risk:
- The Threaded Isles for multiple crossings and route redundancy;
- The Black Divide for separated passes and chokepoint alternatives;
- The Divided Current for branching and rejoining access.

Do not change the control model and map at the same time unless the result is labeled exploratory. The goal is to see whether the same model survives a meaningful topology change.

### Stage 3 — remaining map library

Use The Divided Current, The Still Mirror, and The Copper Steps as later portability/readability tests once the same rules survive two contrasting maps. These are progressive stress tests, not six unrelated rulesets.

The Long Wind baseline was chosen because its open geography is intended to reduce terrain complexity.

Primary questions:
- Is the center valuable but contestable?
- Are the flanks credible alternatives?
- Can a player create pressure in one approach while changing direction elsewhere?
- Does the same core loop create multiple viable plans?

Do not add terrain-cost or visibility rules here.

### Later stress test — The Threaded Isles

Use this to test multiple crossings and network redundancy.

Primary questions:
- Are at least two crossings strategically viable?
- Is the center useful without being mandatory?
- Can players rotate when a route becomes contested?
- Does losing one crossing create a problem rather than a total lockout?

### Later stress test — The Black Divide

Use this to test how the same rules behave around a clear geographic barrier.

Primary questions:
- Are the three proposed passes genuinely different?
- Is the obvious pass useful but not automatically best?
- Can a player bypass a heavily defended crossing?
- Does the map produce a reason to switch routes?

### Later stress test — The Divided Current

Use this for branching and rejoining route decisions.

Primary questions:
- Are players rewarded for balancing concentration and redundancy?
- Do branches that rejoin create interesting rotation options?
- Does a single branch become the only rational target?
- Is the topology understandable at match zoom?

### Later readability test — The Still Mirror

Use this after players understand route networks. Its local corridors and small hummocks are a readability stress test.

Primary questions:
- Can players identify the route from the art?
- Are short local alternatives meaningful?
- Does small-scale geometry add depth or only friction?
- Do players misread water and passability?

### Later readability test — The Copper Steps

Use this to test multiple levels and lateral access.

Primary questions:
- Do the several ascent routes create different decisions?
- Does lateral movement between terraces matter?
- Does the upper region become an automatic strategic prize?
- Can the map remain understandable in the minimap and at different zoom levels?

Do not give high ground an automatic combat bonus. Test elevation as visible geography first. Add functional height only as a separate experiment with an explicit, symmetric rule.

## 8. Minimal paper materials

Prepare:
- one printed map and a digital copy;
- a separate route-graph overlay for the facilitator;
- labeled tokens for each player;
- neutral objective markers;
- a commitment sheet or folded action slips for simultaneous tests;
- a state ledger;
- an event log sheet;
- a timer for test administration, not as an assumed game mechanic;
- a rematch choice card or simple private prompt.

The map and route overlay must use the same IDs. Never let the test facilitator rely on a private rule that the player cannot see or infer.

## 9. Rules to keep identical across early comparisons

To make a fair comparison:
- use two players;
- use the same map version;
- use the same visible information;
- use the same objective set;
- use the same commitment limits within a comparison;
- use the same resolution clarity;
- keep the same match-end condition within a comparison;
- change only the control model or order model being tested.

The exact number of commitments, scoring values, and match rounds should be set in the prototype sheet before the session. They are adjustable test parameters, not final game balance values. Do not quietly change them between players.

## 10. Session structure

### Before the match
- Explain the goal and controls.
- Do not teach an optimal opening.
- Ask the player to point to the main routes and objectives.
- Record any mistaken assumptions about passability or access.
- Ask the player to predict one plausible opening.

### During the match
After each meaningful decision, record:
- the player’s stated intention;
- the target region, route, or objective;
- the considered alternative;
- whether the action was legal and understood;
- the opponent’s response;
- the result;
- whether the result matched the player’s expectation;
- any rules question or disagreement.

Do not coach strategy while collecting baseline observations. Clarify only the rules that have been specified.

### After the match
Ask:
- Which decision mattered most?
- What did the opponent do that changed your plan?
- When did you feel you had a meaningful alternative?
- Which route or objective did you misread?
- What would you try differently next match?
- Did the result feel explainable?
- Would you voluntarily play a rematch?

Ask the loser and winner separately where possible. A polite claim that the game was fun is weaker evidence than a player being able to name a new strategy they want to test.

## 11. Metrics and definitions

| Metric | How to record it | What it helps diagnose |
|---|---|---|
| Time to first meaningful decision | Time from rule explanation to first action that changes a strategic state | Onboarding and decision clarity |
| Invalid/misunderstood command rate | Count of actions rejected or misunderstood, separated by cause | Rule clarity and interface burden |
| Route/region diversity | Record distinct routes, regions, and objectives used by each player | Whether the map creates viable alternatives |
| Plan revision | Count when a player changes approach after opponent action | Adaptation and counterplay |
| Expected-outcome accuracy | Before resolution, record the player's expected result and compare it to the actual result | Predictability and explanation quality |
| Loss attribution | Whether a losing player can name a decision and its consequence | Causal clarity |
| Comeback opportunity | Record whether a trailing player can identify a plausible and legal path to re-enter the contest | Agency after setbacks |
| Voluntary rematch | Record whether each player chooses another match without pressure | Intrinsic replay interest |
| Map readability errors | Record incorrect assumptions about route connections, water, height, or objectives | Visual/gameplay mismatch |
| Dominant-strategy indicators | Track repeated openings that appear to outperform all tested replies | Strategic diversity and balance risk |

Do not collapse these into one score during early testing. A game can have high action diversity but poor clarity, or high win balance but weak rematch interest.

## 12. Analysis method

### 12.1 Qualitative coding

Tag each observed decision as:
- route commitment;
- alternate-route use;
- central contest;
- flank pressure;
- objective switch;
- over-concentration;
- defensive response;
- opponent-read;
- misread rule;
- forced action;
- deliberate concession;
- comeback attempt.

This creates a useful record of what players actually did rather than relying only on post-game opinions.

### 12.2 Comparative analysis

Compare prototypes by:
- decision diversity;
- map-specific behavior;
- number of credible replies to a strong action;
- clarity of resolution;
- outcome attribution;
- comeback opportunities;
- voluntary rematch.

Use multiple starting-seat and map orientations. Separate first-time player behavior from experienced play.

Do not claim statistical significance from a tiny pilot. Use the paper phase to discover rule problems, improve the test, and decide which candidate deserves a larger controlled study.

## 13. Kill or redesign criteria

Stop or redesign a candidate when:
- one opening action or route consistently dominates all reasonable responses;
- a single route loss removes essentially every meaningful legal action;
- players cannot tell what connects to what;
- the resolution requires unexplained exceptions or arbitrary tie-breaking;
- players repeatedly choose actions because they misunderstand the rules;
- the map’s visual features imply mechanics that do not exist;
- the strategic result is mostly determined by starting seat;
- players cannot name a decision that changed the match;
- the control model makes all six maps feel the same;
- adding one mechanic creates more rules questions than new decisions.

A candidate can continue when:
- players use multiple plans that each have plausible counterplay;
- map topology changes the decisions;
- losing a local contest does not remove all agency;
- players can explain both successful and failed commitments;
- the game produces new opponent reads over repeated matches;
- the same core rules survive a contrasting map without special-case exceptions.

These are qualitative gates. Numeric thresholds should be pre-registered only after pilot data establishes a baseline and the team knows which measures are stable enough to compare.

## 14. Adversarial test scripts

Run explicit scenarios with players or facilitator-controlled opponents:

1. **Center stack:** one player overcommits to the central region or crossing. Can the opponent rotate?
2. **Single bridge denial:** a route is blocked or contested. Does the other player have another meaningful option?
3. **False flank:** one flank appears attractive but is structurally weak. Can players identify that without hidden information?
4. **Branch switch:** one branch is pressured. Can a player reallocate to the other branch or a cross-link?
5. **Late lead:** one player holds an early advantage. Does the opponent have a decision-based way to challenge it?
6. **Isolated position:** one player loses access to a region. Does the match continue with meaningful choices?
7. **Mirror start:** swap the starting seats. Does the same opening remain viable?
8. **No-special-rule map:** play on a clean map without terrain bonuses. Does the core still work?
9. **Visual art overlay:** add realistic art while keeping graph data unchanged. Do players infer the same routes?
10. **Resolution explanation:** show a short replay of a key action. Can a spectator explain the outcome?

## 15. Digital greybox exit requirements

Do not commission detailed art or implement online multiplayer until the paper phase produces:
- one provisional control model;
- one provisional order model;
- a short written ruleset with no ambiguous resolution;
- a clear state transition diagram;
- at least one repeatable paper session protocol;
- a map graph for The Long Wind;
- a contrasting map graph for The Threaded Isles or The Black Divide;
- documented failure cases and their fixes;
- a clear reason why each chosen system exists.

Then build a local deterministic simulator and greybox. Keep the same experiment measures from paper tests so results can be compared across formats.

## 16. Required experiment record

For each test, record:
- experiment ID and date;
- control model and order model;
- map ID/content version;
- exact rules sheet version;
- starting-seat mapping;
- player experience level;
- facilitator and observer;
- action log;
- decision notes;
- route and objective state changes;
- errors and clarifications;
- match duration;
- post-match answers;
- rematch choice;
- analysis;
- continue/revise/stop decision.

A test without a fixed rules sheet is not comparable to another test. A test without a record is a story, not evidence.

## 17. What this program deliberately does not decide

This test program does not approve:
- armies, troops, buildings, or combat;
- territory income or resource production;
- a permanent ownership model;
- a simultaneous reveal system;
- a specific score economy;
- fixed match duration;
- team, FFA, diplomacy, or hidden-objective modes;
- dynamic Siltturn events;
- a production engine, network provider, or deployment target.

These choices should follow the evidence, not the convenience of an existing prototype.

## Final status

**Begin with paper comparisons of region control, route control, and objective-access contest.** Use The Long Wind as the baseline and The Threaded Isles or The Black Divide as the topology stress test. Keep order timing as a separate experimental dimension. The outcome should be one defensible core loop, not a pile of features borrowed from old prototypes. The first comparison changes only the control model; order timing, economic pressure, and information restrictions are separate later experiments.
