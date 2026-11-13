# VORAVA Pre-Build 03 — World, Map Topology and Generation

**Status:** World bible owns creative direction; gameplay effects remain hypotheses until ruleset selection.

## 1. Four separate map layers

Every map must separate:
1. **World fiction:** region name, history, ecology, local knowledge and landmarks.
2. **Physical geography:** water, land, elevation, coastline, drainage, climate and biome.
3. **Competitive topology:** nodes, edges, objectives, movement costs, visibility, blockers and legal routes.
4. **Presentation:** map art, labels, overlays, camera and interactions.

A rendered image is never the authority for ownership or adjacency. Gameplay connections must live in structured data.

## 2. Candidate map data contract

Include only fields required by the selected loop, but evaluate:
- immutable map ID and revision;
- generator and generator version;
- seed and generation parameters;
- ruleset compatibility;
- nodes, regions, edges or geometry;
- terrain tags and passability;
- costs and visibility rules;
- objective/start-position variants;
- fairness and test metadata;
- art/asset manifest and licenses;
- canonical gameplay-data hash.

A seed is not enough to reproduce a generated map after the generator changes. Preserve version, parameters and final map data.

## 3. Graph topology and fairness

For any graph-based system, explicitly define edge endpoints, direction, cost, restrictions, visibility and phase changes. Check:
- disconnected or accidentally isolated regions;
- single-edge cuts and mandatory bottlenecks;
- routes that look connected but are not;
- unintentional bypass loops;
- degree imbalance;
- objectives reachable much faster from one seat;
- one chokepoint deciding the whole match;
- safe starting zones with unequal expansion options.

Symmetry is not equivalent to fairness. A visually asymmetric map can be fair if both seats have comparable opportunities and counterplay. A mirrored map can still be unfair when terrain costs or timing rules interact with seats.

## 4. Starting position and side advantage

For every map revision:
1. enumerate all valid seats and spawn arrangements;
2. compute paths and access to contested objectives;
3. compare resource or action opportunities if the loop uses them;
4. rotate or mirror seats where topology permits;
5. test with varied bots and humans;
6. separate map advantage from first-player advantage, skill and matchup;
7. preserve map revision in every replay and result record.

Aggregate win rate is not enough. A map may be neutral overall but heavily favor one strategy or one skill band.

## 5. Hand-authored and procedural maps

Hand-authored maps offer controlled geometry, pacing and landmarks but require careful regression and can hide designer bias. Procedural maps provide reproducible variation but can generate structurally invalid or strategically trivial layouts.

A useful compromise may be authored macro-geography plus procedural details under fixed constraints. Red Blob Games' Mapgen4 demonstrates how terrain, rainfall, rivers and biome placement can be connected rather than painted as unrelated patches. That is a geography-generation resource, not a competitive fairness proof.

## 6. Generator pipeline

A defensible generator:
1. reads immutable config;
2. initializes a versioned pseudorandom generator;
3. creates a coarse geographic or graph skeleton;
4. enforces hard topology constraints;
5. adds terrain/ecology;
6. derives gameplay edges and costs;
7. places objectives and starts;
8. runs validators;
9. screens with multiple bot policies;
10. emits preview and diagnostics;
11. receives human review;
12. publishes an immutable map revision.

The pipeline should distinguish hard constraints (invalid map rejected) from soft metrics (candidate flagged for review). Do not tune until every generated map is either perfect or rejected if the generator has no meaningful control knobs.

## 7. Siltturn design guardrails

Possible implementations ordered by lower competitive risk:
- pre-match season variant selected before lobby lock;
- deterministic, announced phase change with identical information for both players;
- immutable map variants for different known Siltturn stages;
- lore-only atlas evolution without ranked rule effects.

Avoid hidden weather rolls or a rule that silently invalidates an already committed route. If the system changes a legal path, publish exact timing, affected edges and behavior for existing commitments.

## 8. Map editor scope

Start with declarative map data and a simple preview. A later editor should visualize gameplay graph separately from art; show reachability, route costs, spawn/objective distances, rotations, validators, bot tests, render scale and immutable publication status. Do not build a full editor before the schema and chosen loop demand it.

## 9. Map QA gate

- [ ] all references resolve and IDs are unique;
- [ ] all required starts and legal first actions exist;
- [ ] required objectives remain reachable;
- [ ] costs/passability are complete;
- [ ] seed + generator version + config reproduce exact data;
- [ ] seat, map and first-player effects are measured;
- [ ] art and topology remain separate;
- [ ] Siltturn changes are known before commitments;
- [ ] map revision can be rolled back without altering old matches.

## References
Red Blob Games, Mapgen4: https://www.redblobgames.com/maps/mapgen4/  
Scottish Government, using colour in maps: https://designsystem.gov.scot/guidance/maps/using-colour-in-maps  
W3C WCAG 2.2: https://www.w3.org/TR/WCAG22/  
VORAVA map research: ../maps/MAP_DESIGN_RESEARCH_FOUNDATIONS.md  
VORAVA world/map bible: ../VORAVA_WORLD_AND_MAP_PLAYABILITY_BIBLE.md

**Unresolved:** graph shape, geometry, map pool, procedural share, terrain effects, spawn selection and objective structure.
