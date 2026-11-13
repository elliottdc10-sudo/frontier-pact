# VORAVA — Map Data Model and Authoring Specification

**Status:** Proposed content contract; not an approved runtime ruleset  
**Prepared:** 13 November 2026  
**Purpose:** Define how the six authored geographic maps become real, testable strategic spaces without inheriting the old hex board.

## 1. Executive decision

VORAVA should use an authored map model with **two required representations and one optional representation**:

1. **Visual geography** describes what the player sees: coastlines, ridges, rivers, pools, terraces, landmarks, region shapes, and labels.
2. **Strategic topology** describes the actual game relationships: named regions, routes, crossings, objectives, and legal starting locations.
3. **Optional local navigation** describes movement inside or across larger areas if the eventual rules require units to move continuously or through fine-grained spaces.

The strategic topology should be the authoritative source for macro-level access and route decisions. The rendered art must not secretly determine movement, collision, ownership, cost, or line of sight. A decorative river is not a route rule. A visible cliff is not a movement restriction unless the map data explicitly defines one.

The legacy 5×5 hex map is not the schema. It may remain useful as a local-navigation representation if a future unit model needs it, but it must not determine the size, shape, count, or adjacency of strategic regions.

**Recommendation:** author the first maps by hand, validate them against a shared schema, and build an automated graph-analysis tool before adding procedural generation.

## 2. Evidence and design rationale

### 2.1 Spatial reasoning can be represented as connected places

Chrastil and Warren’s virtual-navigation research describes route knowledge, survey knowledge, and graph-like spatial knowledge. The work supports the idea that people can learn places as connected locations with local distance and direction information. It does not establish that any particular strategy-game map or rule system will be fun.

**VORAVA implication:** players should be able to recognize important places and understand which paths connect them. Strategic access must be visible and explainable instead of hidden in a grid coordinate system.

Source: [Chrastil & Warren (2014), From Cognitive Maps to Cognitive Graphs](https://pmc.ncbi.nlm.nih.gov/articles/PMC4229194/).

### 2.2 Rendering and pathfinding do not need the same representation

Amit Patel’s map-representation guide explains that a game can render one kind of map while using another representation for navigation. A grid, polygonal space, waypoint structure, and graph are not mutually exclusive. The correct choice depends on the decisions and movement the game actually needs.

**VORAVA implication:** a natural-looking regional atlas can use a strategic graph for macro decisions and a separate navigation mesh or grid only if the selected unit model requires it.

Source: [Amit Patel, Map Representations](https://theory.stanford.edu/~amitp/GameProgramming/MapRepresentations.html).

### 2.3 Terrain analysis can expose hidden chokepoints

Perkins’s RTS terrain-analysis work and the later BWTA2 work show how terrain can be decomposed into connected regions and narrow chokepoints. Those tools help identify likely tactical bottlenecks and pathfinding regions. They do not decide whether a bottleneck creates a good player experience.

Sources:
- [Perkins (2010), Terrain Analysis in Real-Time Strategy Games](https://ojs.aaai.org/index.php/AIIDE/article/view/12405).
- [Uriarte & Ontañón (2016), Improving Terrain Analysis and Applications to RTS Game AI](https://doi.org/10.1609/aiide.v12i2.12889).

### 2.4 Structured map documents need schema validation

The JSON Schema 2020-12 specifications define a standard way to describe and validate JSON data structures. Using a published schema version allows tooling to validate map files consistently, document their fields, and report errors before maps enter a build.

**VORAVA implication:** map content should be validated at authoring time and again during build/release. The format version must be recorded explicitly. The parser must also impose sensible input-size and nesting limits because a valid-looking data document can still consume excessive resources.

Sources:
- [JSON Schema specification](https://json-schema.org/specification).
- [JSON Schema 2020-12 Core](https://json-schema.org/draft/2020-12/json-schema-core).

## 3. Core concepts and vocabulary

Use these terms consistently in map files, documentation, UI copy, and code.

| Term | Definition | Is it required now? |
|---|---|---|
| Map | A versioned authored playable geography | Yes |
| Region | A named strategic location or area | Yes |
| Route | An explicit connection between two regions | Yes |
| Crossing | A route or junction with particular geographic identity, such as a pass, ford, causeway, or ramp | Yes as map metadata; rules effect undecided |
| Objective | A named location or condition players may contest | Yes as content; scoring rules undecided |
| Start slot | A legal starting location or configuration for one seat | Yes |
| Landmark | A visual/navigational reference point that helps players orient themselves | Recommended |
| Terrain class | A descriptive classification such as open steppe, wetland, water, ridge, or terrace | Yes as descriptive metadata |
| Route attribute | Optional gameplay data such as traversal cost, capacity, visibility, or exposure | Only after a rule is approved |
| Variant | A reproducible alternate map state with a known version and disclosure policy | Later |
| Local navigation mesh | A lower-level representation used for unit movement or collision | Optional; not part of the initial strategic contract |

Do not use “tile,” “hex,” “territory,” “region,” and “node” as if they mean the same thing. A region can be rendered as an irregular polygon. A strategic graph node can represent a location, an area, or an abstract landmark. Whether players own a region, occupy it, influence it, or merely use it is a separate gameplay decision.

## 4. Three representation layers

### 4.1 Layer A — Visual geography

The visual layer includes:
- map boundary and background;
- coastlines, water bodies, ridgelines, terraces, pools, islands, and wetlands;
- region outlines or visual overlays;
- named landmarks and map labels;
- decorative terrain, vegetation, shadows, and geological detail;
- zoom-level variants, minimap rendering, and selection highlights.

The visual layer should answer: Where am I? What do I see? Which place is this? Which route or landmark is being referenced?

It must not be used as an undocumented source of game rules.

### 4.2 Layer B — Strategic topology

The strategic layer is the primary map-native model. It contains:
- stable region identifiers;
- explicit route identifiers and endpoints;
- route directionality where required;
- objectives and their locations;
- starting slots and legal seat transformations;
- approved static or pre-match map variants.

The strategic layer should answer: What connects to what? What routes are open? Which objectives can each start reach? What happens if a crossing is contested or unavailable?

It should be possible to render the strategic graph as an overlay for designers, QA, and players.

### 4.3 Layer C — Optional local navigation

Use this layer only if the chosen core requires detailed physical movement.

Candidate forms include:
- a navigation mesh;
- a waypoint graph;
- a conventional tile grid;
- a hex grid;
- a local polygon or region decomposition.

This layer may be generated from the rendered geometry, authored by hand, or built from a combination of both. It must map its objects back to stable strategic region and route IDs.

Do not build this layer just because the legacy prototype has hex coordinates. First decide whether players actually need individually moving units, local collision, pathfinding, or line-of-sight simulation.

## 5. Proposed map document structure

A map file should be immutable during a match and identified independently from the ruleset.

Recommended top-level objects:

| Object | Required fields | Optional fields | Notes |
|---|---|---|---|
| Map metadata | map ID, schema version, content version, display name | description, authoring notes, design role | IDs remain stable through art revisions |
| Coordinate space | width, height, origin, axis convention, unit description | projection notes | Use local map coordinates, not browser pixels |
| Visual geometry | geometry asset references and layer IDs | labels, material IDs, render-order hints | Rendering-only |
| Regions | stable ID, name, anchor, geometry reference | terrain class, height band, tags | Does not imply ownership |
| Routes | stable ID, endpoints, directionality, route class | cost, capacity, exposure, visibility, local path reference | Gameplay attributes are opt-in and require a rule |
| Objectives | stable ID, display name, location reference | role, icon, narrative description | Scoring and contest rules live in the ruleset |
| Start slots | stable ID, seat association, spawn reference | mirror/rotation transform, parity group | Must support reproducible seat tests |
| Variants | stable ID, changed fields, visibility policy | activation schedule, seed, compatibility | Pre-match only at first |
| Validation profile | expected connected components, required objectives, allowed transforms | designer warnings, analysis notes | A test target, not a gameplay rule |

### 5.1 Identifier rules

- Use stable string IDs such as VOR-M01-WIND, WIND-R-CENTER, WIND-E-NORTH-THREAD, and WIND-O-OPEN-MEASURE.
- Do not use an array index, rendered polygon order, screen coordinate, or current label as a persistent identifier.
- Keep IDs stable when changing art, translating names, or reordering a document.
- When a region or route must be retired, record a migration or compatibility note. Do not silently reuse an old ID for a new object.
- Use explicit references between objects. Do not infer route endpoints from visual proximity.

### 5.2 Coordinate rules

- Map geometry uses a named local coordinate system.
- Region anchors and landmark anchors are stored separately from screen-space UI coordinates.
- Camera zoom, pan, scaling, device pixel ratio, and responsive layout must not alter map data.
- Geometry should be normalized or bounded by a documented map coordinate extent.
- If height is represented visually, distinguish visual height from gameplay elevation.
- Any gameplay elevation effect must be represented as an explicit, versioned rule attribute, not a z-index or art shader.

### 5.3 Region record

A region should minimally include:
- stable ID;
- localized display name or localization key;
- geometry reference;
- anchor point for labels and selection;
- descriptive terrain class;
- optional tags such as start-zone, crossing-approach, landmark-area, or objective-area.

A region does not automatically have:
- an owner;
- troops or a garrison;
- income;
- a building;
- a fortification;
- supply status;
- a capture threshold.

Those belong to the selected match rules, not the static map file.

### 5.4 Route record

A route should minimally include:
- stable ID;
- first and second endpoint region IDs;
- explicit directionality: bidirectional or directed;
- descriptive route class;
- geometry reference for rendering;
- active/passable state in the base map.

Optional fields must not silently apply mechanics. Examples include traversal cost, capacity, exposure, line-of-sight, elevation transition, or special movement permissions. Each field should be included only after a matching gameplay rule exists.

The map schema must state whether a route is symmetric. A bidirectional connection can still have direction-specific costs if the rules explicitly support them. Do not assume every route has the same cost in both directions.

### 5.5 Objective record

An objective should reference either a region or a route/crossing. It should define its identity and descriptive role, not a hard-coded victory rule.

The ruleset decides whether an objective:
- scores immediately;
- scores while held;
- requires physical presence;
- requires route access;
- can be contested by multiple players;
- changes value during a match;
- is public or hidden.

Those alternatives must not be blended into a single vague “objective value” field.

## 6. Illustrative map snippet

The following is a conceptual example of the data shape, not a finished Long Wind map or final gameplay configuration. It intentionally omits any ownership, army, income, or combat rules.

    {
      "schemaVersion": 1,
      "map": {
        "id": "VOR-M01-WIND",
        "contentVersion": 1,
        "name": "The Long Wind",
        "designRole": "open-approach-baseline"
      },
      "coordinateSpace": {
        "width": 1000,
        "height": 700,
        "origin": "top-left",
        "unit": "map-local"
      },
      "regions": [
        {
          "id": "WIND-R-WEST",
          "name": "Western Reach",
          "anchor": { "x": 170, "y": 340 },
          "geometryRef": "regions/west",
          "terrainClass": "open-steppe"
        },
        {
          "id": "WIND-R-CENTER",
          "name": "Open Measure",
          "anchor": { "x": 500, "y": 340 },
          "geometryRef": "regions/center",
          "terrainClass": "open-steppe"
        },
        {
          "id": "WIND-R-EAST",
          "name": "Eastern Reach",
          "anchor": { "x": 830, "y": 340 },
          "geometryRef": "regions/east",
          "terrainClass": "open-steppe"
        }
      ],
      "routes": [
        {
          "id": "WIND-E-WEST-CENTER",
          "from": "WIND-R-WEST",
          "to": "WIND-R-CENTER",
          "directionality": "bidirectional",
          "routeClass": "open-approach",
          "geometryRef": "routes/west-center"
        },
        {
          "id": "WIND-E-CENTER-EAST",
          "from": "WIND-R-CENTER",
          "to": "WIND-R-EAST",
          "directionality": "bidirectional",
          "routeClass": "open-approach",
          "geometryRef": "routes/center-east"
        }
      ],
      "objectives": [],
      "startSlots": [],
      "variants": []
    }

This small example is only a structural illustration. The actual Long Wind brief describes three approach bands and credible flank play; its authored geometry should be used before any route count or objective layout is approved.

## 7. Graph invariants and automated validation

A valid JSON document is not necessarily a valid map. Validation must include both schema-level checks and graph-level checks.

### 7.1 Schema and reference checks

- Map ID is unique.
- Schema version is supported.
- Content version is present and follows the repository’s version policy.
- Region IDs are unique.
- Route IDs are unique.
- Every route endpoint references an existing region.
- Every objective location references an existing region or route.
- Every start slot references a valid region or geometry anchor.
- Coordinate values are finite and inside the declared coordinate extent.
- Geometry references resolve to existing assets.
- Optional gameplay attributes are rejected unless the current schema version and ruleset compatibility allow them.
- Unsupported fields produce explicit validation errors rather than being silently ignored.

### 7.2 Graph checks

- All declared nodes and edges produce the expected connected components.
- Critical objectives are reachable from the legal starts under the base map.
- No accidental self-loop or duplicate edge exists unless explicitly supported.
- Directed routes are analyzed with directed reachability, not treated as undirected.
- Articulation points and bridge edges are identified.
- Edge-disjoint and node-disjoint alternative paths are computed for critical targets.
- Route lengths and weighted costs are compared across tested starting slots.
- Removing a route or region exposes whether the map has a single-point lockout.
- All map transforms preserve the intended topology and access relationships.

### 7.3 Fairness checks

- Start-to-objective path cost is measured, not just straight-line distance.
- Time-to-first-contest is computed for major contested areas.
- Each seat is tested in every supported mirror or rotation.
- Resource and objective parity is assessed only after the relevant systems exist.
- The same map version and ruleset are used in cross-seat comparisons.
- The analysis reports distributions and outliers; it does not compress fairness into one arbitrary score.

Graph metrics are diagnostic tools. They can reveal suspect structure but cannot decide whether the resulting decisions are fun, intuitive, or strategically expressive.

## 8. Six-map schema implications

| Map | Required topology emphasis | Specific automated checks | Visual-to-rule warning |
|---|---|---|---|
| The Long Wind | Three broad approach families with meaningful center and flank access | Compare center and flank path costs, route alternatives, start parity | Do not make decorative grass bands into hidden movement lanes |
| The Threaded Isles | Several crossings, loops, and route redundancy among islands | Articulation points, bridges, alternate crossing count, isolated islands after one edge removal | Reef art must not imply invisible passability |
| The Divided Current | Branches that split and rejoin, with cross-links | Detect pure-tree sections, branch redundancy, cross-link reachability | Water artwork must not define the route graph by itself |
| The Black Divide | Three distinct passes with different approach identities | Compare pass access, route cost, pass redundancy, blocking interaction | Height must not silently create combat or vision bonuses |
| The Still Mirror | Fine-grained local corridors around pools and hummocks | Local reachability, narrow bottleneck detection, passability error review | Reflections and reeds must not obscure the true path mask |
| The Copper Steps | Three terrace bands with multiple ascents and lateral traversal | Lower-to-upper access, upper-shelf entry alternatives, lateral rotation costs | Visual elevation is not gameplay elevation |

## 9. Variants and the Siltturn

The initial ranked map pool should use fixed map versions with no random mid-match geometry changes.

If a Siltturn variant is eventually tested:
- it has a stable variant ID;
- it has an explicit map-content version;
- the full variant is disclosed before player commitments;
- all seats receive an equivalent variant state under the supported transform rules;
- changes are defined as explicit route or region state changes, not vague weather descriptions;
- the match replay records the selected variant;
- the same seed and map version reproduce the same initial geometry;
- no player receives private information about a ranked route change.

The first Siltturn experiments should be pre-match alternatives. A deterministic scheduled shift during a match is a later candidate, not a default feature.

## 10. Authored versus procedural maps

**Recommendation for the initial map pool: hand-author all competitive maps.**

The six existing briefs are designed around specific spatial experiences. They should be greyboxed and playtested as authored maps before any procedural system attempts to reproduce them.

Procedural generation may later support:
- private/custom variants;
- training scenarios;
- fixed-seed daily challenges;
- map-pool expansion once the schema and fairness tests are mature.

A generator must be reproducible and versioned. Store the generator version, seed, configuration, and resulting map-content hash. Never rely on a seed alone if changes to the generator can produce different output.

Automated optimization can overfit to its objective function. An agent’s balanced win-rate result is not proof that humans perceive the map as fair or interesting. Human playtests remain necessary.

Research context: [Rupp et al. (2025), Simulation-Driven Balancing of Competitive Game Levels](https://arxiv.org/abs/2503.18748) and [Rossato et al., Evolutionary Tabletop Game Design: A Case Study in the Risk Game](https://arxiv.org/abs/2310.20008).

## 11. Authoring pipeline

1. **Brief:** define the map’s strategic job, player question, and known failure modes.
2. **Blockout:** draw only boundary, major landforms, regions, and route links.
3. **Schema pass:** assign stable IDs and create the first valid map document.
4. **Topology pass:** generate graph overlays, connectivity reports, route lengths, bottleneck reports, and start comparisons.
5. **Greybox playtest:** test route decisions with flat visual treatment.
6. **Revision:** change geometry or route relationships where the intended decision does not appear.
7. **Freeze candidate geometry:** mark the map version as a playtest candidate and preserve the previous version for regression.
8. **Art pass:** add landscape detail without changing strategic links.
9. **Readability pass:** inspect at match zoom, minimap scale, grayscale, high contrast, and color-vision simulations.
10. **Regression pass:** rerun path, graph, seat, and map-state checks after art integration.
11. **Approval:** mark a specific map-content version as approved for a specific ruleset and mode. Map approval is not universal across all future systems.

## 12. Content versioning and migration

Store at least:
- map ID;
- map schema version;
- map content version;
- compatible ruleset identifiers/versions;
- asset bundle version or content hash;
- optional variant ID and generator version.

Changing a label or visual texture may be a patch-level art update if geometry and gameplay semantics are unchanged. Changing a route, region boundary, start slot, or objective location is gameplay-affecting and requires a new content version and renewed fairness testing.

Do not replay an older match using the current map definition. A replay must resolve the exact map-content version it was created with.

## 13. Accessibility and visual QA requirements

WCAG 2.2 provides relevant requirements and guidance for contrast, use of color, focus, and non-text interface information. A strategy map needs additional game-specific usability tests as well.

Minimum project requirements:
- ownership, danger, route status, and selection must not rely on color alone;
- important region and route markers require a secondary cue such as shape, pattern, border, icon, text, or line style;
- meaningful graphical information and controls must be distinguishable against adjacent colors;
- route selection and focus states remain visible at all zoom levels;
- keyboard access must support all map actions that can be completed with a pointer;
- critical state information must have a text representation outside the map image;
- reduced-motion and high-contrast settings should not hide game-critical feedback;
- minimap symbols must preserve the same semantic meanings as the main map.

Sources:
- [W3C, WCAG 2.2](https://www.w3.org/TR/wcag/).
- [W3C Understanding Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast).

## 14. Acceptance gate for the first digital map

The Long Wind is ready for a digital greybox only when:
- every region and route has a stable ID;
- the graph can be validated automatically;
- the design team can explain the purpose of the center and both flanks;
- the legal start slots are defined;
- the important objective candidates are reachable from all starts;
- route costs and map-specific rules are explicit or intentionally absent;
- there are no unresolved decorative-art versus gameplay-rule ambiguities;
- the paper prototype produces meaningful player choices on the map;
- the map version is frozen for a controlled test.

The Long Wind is not ranked-approved simply because it is the first map to pass schema validation.

## 15. Open decisions

No final decision is made about:
- whether regions are owned, occupied, influenced, or simply navigational;
- whether routes can be owned or contested;
- whether route cost or capacity exists;
- whether units physically navigate the local terrain;
- whether elevation or terrain affects combat, visibility, or timing;
- objective scoring and victory;
- fog of war or information visibility;
- dynamic Siltturn effects;
- procedural generation;
- the final geometry storage format or map editor.

Each decision requires a documented gameplay hypothesis, a map data representation, and a test plan before implementation.

## Final status

**Adopt this as the proposed map-content contract for research and prototyping.** The strategic graph is the leading macro representation; the local navigation layer remains optional. The six maps are the first authored content set, and the legacy hex layout is not a map schema requirement.
