# 19. Map Generation and Fairness Validation

**Status:** proposed pipeline and quality gates; final topology depends on the selected game loop.

A map generator should not be treated as a landscape painter that happens to place gameplay objects. It is a constrained content generator. The terrain must be legible, navigable, strategically interesting, technically valid, and fair enough for the mode it serves.

## 1. Separate generation into layers

Use a pipeline with explicit intermediate representations:

1. **Seed and configuration:** immutable seed, generator version, map dimensions, mode, player count, and constraint profile.
2. **Macro geography:** land/water distribution, basins, mountain systems, coastlines, river basins and broad elevation.
3. **Navigation topology:** traversable regions, chokepoints, bridges, crossings, route costs, and disconnected areas.
4. **Gameplay topology:** starting regions, objectives, resource zones, neutral areas, safe zones and contest corridors.
5. **Decoration:** biome materials, vegetation, shoreline details, ambient effects and landmarks.
6. **Validation:** structural checks, fairness metrics, playability checks, readability checks and snapshot generation.
7. **Publication:** immutable map artifact with metadata, generator version, validation report and content hash.

Decoration must not alter navigation or combat rules unless the rule is explicitly represented in the topology layer. A beautiful tree must not secretly block a route.

## 2. Represent the map as a graph

The visual map may be a grid, hex field, polygon mesh or continuous space. Competitive rules should have a clear navigability representation. Define nodes or regions and edges with explicit properties:
- movement cost;
- terrain restrictions;
- capacity if congestion exists;
- directionality;
- ownership or control;
- visibility and information rules;
- whether the edge changes during a Siltturn event.

For every spawn, objective and resource node, calculate reachability and shortest-path costs. A visually connected map can be logically disconnected because of a missing edge or invalid crossing.

## 3. Fairness is multi-objective

A map should not optimize only geometric symmetry. Evaluate:
- travel time to objectives;
- resource value reachable by a fixed time;
- number and quality of alternate routes;
- chokepoint exposure;
- safe expansion opportunities;
- central-area access;
- defensive terrain;
- visibility and information access;
- variance between mirrored or rotated starts.

The 2025 study “A constructive approach to strategy game map generation” demonstrates one practical approach using procedural noise, stratified sampling and scored base locations to target playable, diverse and fair strategy maps. Its fairness definition is specific to its test game, so do not import its fitness function unchanged. The broader lesson is to encode constraints and score candidate maps before publishing them. https://doi.org/10.1016/j.entcom.2024.100886

Multi-objective map generation can also expose trade-offs between fairness, playability, strategic variety and interestingness. The MegaGlest map-generation research describes an evolutionary approach with multiple objectives rather than pretending one scalar score captures quality. https://doi.org/10.1109/TETCI.2021.3067104

## 4. Build a validation battery

**Structural tests**
- all required spawn points exist;
- every required region is reachable;
- no invalid or overlapping entities;
- all map references resolve;
- no resource is placed outside a legal region;
- every bridge or crossing has valid endpoints;
- no accidental one-way route exists.

**Competitive tests**
- compare objective travel-time distributions;
- compare reachable resource value at fixed time horizons;
- measure alternate route count;
- estimate first-contact timing;
- measure access to central objectives;
- test spawn advantage under different strategies;
- calculate fairness variance over all legal starts.

**Playability tests**
- map is completable;
- no dominant dead-end trap exists unless intended and counterable;
- important routes have visual affordances;
- players can distinguish ownership, passability and threat;
- objectives are not hidden by decorative clutter;
- the camera can frame the entire tactical space at useful zoom levels.

**Robustness tests**
- extreme seeds;
- minimum and maximum dimensions;
- unusual player counts;
- missing optional features;
- generator version migration;
- deterministic regeneration from seed and version.

## 5. Symmetry and controlled asymmetry

Perfect mirror symmetry is easy to audit but can make maps repetitive. Asymmetric geography can produce richer choices but may conceal unequal travel time or resource value.

A good compromise is **strategic equivalence**: starting positions need not look identical if their opportunity sets are comparable. Use paired route metrics, objective access and resource distributions to compare them. If a map is intentionally asymmetric, document the compensation and ensure the asymmetry is visible and learnable.

Never use hidden random start advantage in ranked play. If a map has multiple variants, disclose the map pool and make competitive exposure symmetric.

## 6. Siltturn validation

If the Siltturn changes shallow passages, shoals or wetlands:
- publish the upcoming change before players commit;
- define exact activation tick or round;
- use a deterministic map seed and schedule;
- ensure both players receive the same relevant information;
- provide a clear before/after map state;
- define what happens to units already traversing a closing route;
- define whether routes can be blocked, rerouted or stranded;
- prohibit cosmetic art from implying a rule change that did not occur.

Ranked variants should be deterministic and tested as a fixed map state. No surprise random weather should decide a competitive outcome.

## 7. Generator versioning and reproducibility

A seed alone is not enough to reproduce a map if generator code changes. Store:
- generator semantic version;
- configuration schema version;
- seed;
- mode rules version;
- map artifact hash;
- validation suite version;
- generation parameters;
- any manual authoring overrides.

A replay should reference the immutable map artifact, not regenerate the current map from an old seed using new code.

## 8. Human review remains necessary

Metrics cannot fully measure whether a map is readable, memorable, strategically expressive or fun to navigate. Require expert map review and blind player tests. Ask players to predict shortest routes, identify safe expansion, explain a loss caused by terrain, and describe what they believe will happen during a Siltturn transition.

## 9. Map release gate

A map is not ranked-ready until it has:
- a signed-off map specification;
- reproducible artifact;
- structural validation report;
- fairness report across legal starts;
- exploit and edge-case review;
- visual accessibility review;
- beginner and experienced-player tests;
- spectator readability review;
- versioned patch notes and rollback plan.

The goal is not identical terrain. It is comparable strategic opportunity, clear rules, and enough geographic personality that maps do not feel interchangeable.
