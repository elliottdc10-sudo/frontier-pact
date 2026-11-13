# THE LONG WIND
## Full Map Design & Playability Specification

**Map ID:** VOR-M01-WIND  
**Parent biome:** Windcut Steppe  
**Parent atlas region:** Vesper Continent  
**Map role:** Open-field benchmark, first competitive map, strategic fundamentals test  
**Design status:** Proposed map specification; not yet implemented or balance-validated  
**Recommended player format:** Begin with 1v1; test team variants only after the core layout works  
**Core identity:** A vast, exposed grassland where the wind has shaped the land into long, readable bands. Nothing hides the strategic picture. The difficulty comes from reading the opponent, choosing a route, and committing at the right moment.

> **The Long Wind — On open ground, every intention travels a long way.**

---

## 1. Executive design decision

The Long Wind is VORAVA's cleanest competitive map. It should be the first map new players learn and the reference map used to test whether the core game is strategically interesting before terrain adds complexity.

It is not a blank rectangle, a tutorial sandbox, or a low-effort map. It is a deliberately authored open landscape with subtle landform variation, a memorable horizon, three broad approach bands, and a few meaningful landmarks. Those features should create orientation and route choices without adding difficult movement exceptions.

The map must answer one question:

**Can the player out-read an opponent when both have a clear view of the important geography?**

This is why it belongs early in the map pool. It removes many excuses. If matches on this map are repetitive, unclear, or decided by starting position, the problem is likely in the core rules, resource model, or strategic feedback rather than in a maze of terrain.

### Primary uses

1. First-match onboarding after the tutorial has taught controls.
2. Baseline map for balance and playtest comparisons.
3. Ranked rotation anchor that gives players a clean, recognizable contest.
4. Spectator and replay benchmark because the broad layout is easy to understand.
5. AI evaluation map for comparing strategies without confounding terrain complexity.

### Do not use it for

- Testing advanced terrain modifiers.
- Testing hidden-information systems that rely on complex cover.
- Testing amphibious or vertical movement.
- Testing highly asymmetrical starting positions.
- Demonstrating every VORAVA environmental feature at once.

The Long Wind's value is disciplined restraint.

---

## 2. Place, history, and reason for recognition

### 2.1 Atlas entry

**The Long Wind** lies across the broad interior steppe of the Vesper Continent. For most of the year, prevailing winds travel across the plain with little interruption. The grass grows in long directional bands, and low ridges create a distant sequence of lines that local travelers use to maintain their bearing.

The region is not empty. It has long been a passage between settled river margins and the higher, drier interior. Old standing stones mark known routes and seasonal resting places. Some are First Measure survey markers; others predate the shared atlas and carry local route names.

### 2.2 The First Measure story

During the First Measure, this plain became a useful calibration ground. Surveyors could compare long-distance bearings across a relatively open landscape and establish a shared coordinate reference. Local guides challenged the first draft because it recorded the stones as isolated points rather than as part of a route system.

The revised chart preserved both the standardized coordinates and the local sequence of windline markers.

### 2.3 Why a contest occurs here

In the Revision Years, the Long Wind record is used as a reference when competing survey groups test whether their instruments and route measurements agree. A match is a formal survey contest over the central marker chain and its linked approaches. The victor earns the right to publish the current competitive survey edition in the Circuit archive.

This is a plausible, modest reason for the map's place in the world. It does not require an apocalyptic resource or a war over the whole steppe.

### 2.4 Signature landmarks

- **Windline Stones:** a sequence of tall, narrow survey pillars aligned with prevailing wind.
- **The Open Measure:** a low circular survey platform near the map's center.
- **Farbank Ridges:** low, broad rises at the outer edges of the playable field.
- **The Stillwater Draw:** a shallow seasonal drainage depression that gives the landscape a subtle diagonal feature but is not automatically a movement obstacle.

These names should appear in the Atlas, replay labels, and selected match annotations. Avoid cluttering the live board with every label.

---

## 3. Geographic construction

### 3.1 Physical form

The steppe should be a broad interior grassland, not a featureless green sea. Its visual structure comes from:

- Long vegetation bands aligned with prevailing winds.
- Low rolling rises rather than steep hills.
- Occasional shallow drainage lines.
- Sparse groves and isolated stone markers.
- Broad horizon views.
- Patches of tougher, shorter grass on exposed ridges and softer vegetation in shallow depressions.

Arid and semi-arid landforms show that wind and water both shape open landscapes; even dry regions retain episodic drainage and erosion patterns. VORAVA's steppe should reflect that: directional wind texture can dominate without eliminating subtle runoff channels and landform variation. [R6]

### 3.2 Hydrology and ecology

The Long Wind is not a wetland. Keep its water features sparse: seasonal draws, a few shallow pools after rain, and occasional lowland vegetation. Do not paint winding rivers through the center just to add blue.

The primary visual mass should remain open grassland. A few natural drainage lines can explain why vegetation changes locally, but they should not create a confusing channel maze.

### 3.3 Topographic hierarchy

Use three levels of relief:

1. **Open plain:** the majority of the map, with low visual and navigational complexity.
2. **Low ridges:** broad, shallow rises that break the horizon and create landmarks. In the baseline ruleset they are visual geography, not automatic high-ground bonuses.
3. **Drainage swales:** subtle depressions with darker vegetation and occasional dry pools. Their passability must be the same as adjacent ground unless explicit rules say otherwise.

### 3.4 Geography that must not appear

- Deep canyons or cliffs.
- Narrow ravines that split the map.
- Dense forests or tall vegetation walls.
- Unmarked impassable terrain.
- Decorative rock clusters that alter pathfinding.
- Unexplained water barriers.
- Large elevation differences with no corresponding gameplay rule.

---

## 4. Competitive layout

### 4.1 Overall silhouette

Use a wide, slightly elongated oval or rounded-rectangle play area. The map should have enough width to support lateral repositioning, but not so much space that players spend long periods travelling without interacting.

The initial prototype should be a mirrored 1v1 layout. A later edition may be rotationally symmetric if a different spawn count requires it. Keep the visible landscape natural; symmetry belongs in the underlying playable geometry, not in repeated identical decoration.

### 4.2 Three approach bands

Define three broad strategic approach bands:

- **North Windline:** a long outer arc with reliable but slightly longer access to the central contest.
- **Central Measure:** the shortest, most exposed route through the Open Measure.
- **South Windline:** a second outer arc, comparable in value to the north route but with a different landmark sequence.

The bands are not three narrow lanes with walls. They are broad regions of open ground that make route choices legible.

### 4.3 Central contest area

The Open Measure is the map's central reference point. It should be important enough to attract attention but not so valuable that every opening is identical.

Place one visible landmark at or near the center, then distribute the remaining strategic opportunities across the two flanks. This creates a choice between immediate central presence and the possibility of controlling a side approach.

Do not place every valuable objective in the middle. A central point has inherent access advantages; over-rewarding it makes the side regions decorative.

### 4.4 Suggested spatial ratios

These are starting hypotheses for greybox tests, not final dimensions:

- 55–65% of the playable area should read as open plain.
- 20–25% may contain low ridges, landmark clusters, or shallow drainage features.
- 10–15% may contain visually distinct but fully traversable vegetation or ground textures.
- At least two broad approaches should remain viable after an early central contest.
- The shortest path between equivalent starting opportunities should match across mirrored sides.
- The outer route should be longer than the central route, but the difference should be small enough that it remains a real option.

Measure path distance and travel time using the actual movement model. Do not import seconds or tile counts from StarCraft II; those numbers depend on unit speed, game clock, and map scale.

### 4.5 ASCII composition sketch

North edge:      Farbank Ridge / sparse windline stones  
North approach:  broad, open route with shallow terrain variation  
Centre:          Open Measure / central contest / clear sightlines  
South approach:  broad route with a different landmark sequence  
South edge:      seasonal draw / sparse survey markers

The sketch describes spatial roles, not exact coordinates.

---

## 5. Strategic identity and decision design

### 5.1 What The Long Wind tests

- Timing: when to commit to the center and when to delay.
- Intent-reading: what the opponent's movement or allocation reveals.
- Flexibility: whether the player can shift between the three approach bands.
- Opportunity cost: what is surrendered when attention is concentrated in one area.
- Counterplay: whether a player can bypass a direct contest and threaten a different objective.

### 5.2 Signature strategic tension

**The center is the fastest route, but the flanks are not dead space.**

If central control is always best, the map fails. If side approaches never matter, the map also fails. The central area should offer quicker interaction or a strong positional benefit, while outer routes offer credible alternatives such as safer access, different junction timing, or a route around a concentrated opponent.

These are map-design choices, not an additional game mechanic. The precise reward structure depends on the final ruleset.

### 5.3 Skill expression

High-level play should reveal itself through:

- reading the opponent's preferred approach;
- knowing when to concede a small positional loss to gain a stronger alternative;
- recognizing when the center is over-contested;
- moving between routes without wasting tempo;
- deliberately creating pressure in one band while investing elsewhere.

A novice should still be able to understand why the outcome happened.

### 5.4 Failure states

The map is failing if:
- The center is always the only rational opening.
- The side routes are never used.
- The longest travel route is never worth taking.
- Both players make the same first move in almost every test game.
- Starting-side orientation changes the best route.
- The open board feels visually empty rather than strategically clear.

---

## 6. Use across different possible VORAVA game engines

The core engine is not yet locked. These adaptations must stay separate.

### 6.1 ROOST adaptation

The Long Wind is the recommended first ROOST arena because its geometry can be kept open and continuous. Keep the initial field boundary simple. Add only a few fixed landmark shapes and no terrain-driven forces in the first physics lab.

Do not create wind forces, drifting grass, or terrain attraction merely because of the map name. The flock's movement must remain deterministic and understandable. If a wind mechanic is ever proposed, it requires a separate rules test and must apply symmetrically.

### 6.2 TOLL adaptation

Use a compact graph overlay with three broad route families and several junctions. Nodes should be distributed so that neither the center nor the outer edges dominate automatically. A high-mobility central area should not also contain every high-value node.

Test node values and route access separately from the visual background.

### 6.3 Frontier Pact / territorial-network adaptation

Use the three approach bands as overlapping supply/territory regions. Ensure one early central capture does not connect directly to every resource cluster. A player should have an alternative expansion plan through either flank.

### 6.4 Recommended mode use

- **Tutorial:** second stage after controls; teaches central and flank choices.
- **Ranked 1v1:** primary use and balance benchmark.
- **Spectator/replay:** default reference map.
- **2v2:** later only; add teammate spacing and shared-region tests before release.
- **FFA:** not a first priority. Open space can produce excessive running and diffuse conflict with many players.

---

## 7. Landmark, art, and audio direction

### 7.1 Visual signature

The Long Wind should be the most visually open of the six maps. Its silhouette must be memorable through its long horizontal vegetation bands, the Open Measure, and the Windline Stones.

Use the VORAVA approved environmental palette for steppe, not faction identity colors. Keep grass color variation subtle enough that ownership overlays and unit silhouettes remain strong.

### 7.2 Camera and rendering

- Maintain a clear horizon in the atlas illustration.
- Avoid a high density of individual grass blades at match zoom.
- Use a low-frequency directional texture rather than hundreds of separate animated objects.
- Keep landmarks tall enough to orient the player but not so tall that they conceal pieces.
- Minimap should preserve the central marker and the two flanking routes.

### 7.3 Audio

- Main ambience: broad, restrained wind.
- Landmark: quiet resonant stone tone when selected or inspected.
- Movement feedback: standardized tactical sounds take priority.
- Avoid constant gust sweeps that could mask important sound cues.

### 7.4 Map-specific cosmetic ideas

- Windline Stone survey stamp.
- Steppe cartographic chart frame.
- Field Issue grass-fibre unit finish.
- Open Measure profile plate.

Cosmetics must not animate tactical indicators or alter silhouette, contrast, pathfinding, or visibility.

---

## 8. Onboarding and learning sequence

The Long Wind is the first of the six recommended maps because it isolates strategic choices. It should teach:

1. Recognizing the central contest.
2. Seeing at least two credible alternatives.
3. Understanding route length versus reward.
4. Identifying when an opponent has overcommitted.
5. Reading a replay after a decisive rotation.

The map should not have an elaborate scripted tutorial attached to it. First teach controls, then let this simple geometry teach the game's first real strategic lesson.

The Game AI Pro chapter on spatial reasoning describes meaningful map regions as decision-relevant areas and warns against subdivisions that are either too large to be useful or so small that players become buried in detail. The Long Wind should therefore have a simple region structure, not an arbitrary grid of dozens of named sectors. [R5]

---

## 9. Fairness and technical validation

### 9.1 Required automated checks

- Mirror every spawn and compare path lengths.
- Measure time-to-first-contest for the center and each flank.
- Count viable routes from each start to every important objective.
- Verify no decorative object changes the traversability mask.
- Test for unintended path blockers and collision remnants.
- Record objective access, not just straight-line distance.
- Test all map edges for pathing loops or unreachable areas.

### 9.2 Human playtest

Run novice and experienced players on the same version.

Ask:
- What did you think the map was asking you to do?
- Which route did you choose, and why?
- When did you decide to move away from the center?
- Did you feel that the other side had the same options?
- Could you explain the decisive moment after the match?

Do not lead the player with questions like “Was the flank useful?” Observe whether they find the route without being told.

### 9.3 Initial success criteria

These are proposed thresholds to validate, not published facts:

- New players can identify the center and two outer approaches within the first minute.
- Both outer approaches are used in a meaningful share of test matches.
- No single start orientation produces a stable win advantage after adequate play.
- The center is important without being mandatory.
- Players can explain at least one opponent-reading decision that changed the outcome.
- Match duration is within the intended target range for the selected game engine.

### 9.4 Kill or redesign criteria

Redesign the map if the central opening dominates every game, if the flanks are ignored, if the map lacks distinct decision moments, or if the side-to-side pathing differs in a way that cannot be fixed by a modest layout change.

---

## 10. Build order

1. Greybox only: boundary, starts, Open Measure, two outer approaches, and a small set of test objectives.
2. Add pathfinding and route-distance telemetry.
3. Playtest with plain flat colors.
4. Tune objective placement and route timing.
5. Freeze the playable geometry for a review pass.
6. Add steppe terrain and landmarks without changing collision.
7. Run visual clarity and performance testing.
8. Re-test every gameplay-critical path after art integration.
9. Assign a map version and publish the atlas entry.

Blizzard's published StarCraft II workflow is a useful production model: begin with a layout aimed at explicit gameplay goals, playtest with progressively broader groups, iterate, lock the design, then art the map and run a performance pass. The art pass must not undermine gameplay or competitive frame rate. [R1]

---

## 11. Release recommendation

**The Long Wind should be VORAVA's baseline ranked map and first non-tutorial map.**

It earns that place only if it remains genuinely open, if its flank routes matter, and if its center does not create an automatic opening. Its strength is that it tests the player and the core rules rather than hiding their weaknesses behind elaborate terrain.

---

## 12. Research references

- [R1] Blizzard Entertainment, [How does Blizzard Make Maps?](https://news.blizzard.com/en-us/article/20984531/how-does-blizzard-make-maps), 18 August 2017. Official description of gameplay-goal layout, iterative playtesting, design lock, map-art review, performance pass, and map-pool diversity.
- [R2] Chris Carney and Salvatore Garrozzo, [The Creation of Split](https://playvalorant.com/en-us/news/dev/the-creation-of-split/), 17 June 2020. Developer case study on designing a distinct map experience through geometry and iterative greybox revisions.
- [R3] Brian Chang, [VALORANT Systems Health Series: Map Diversity](https://playvalorant.com/en-us/news/dev/valorant-systems-health-series-map-diversity/), 30 May 2022. Developer analysis of map rotation diversity and the trade-off with queue health and match balance.
- [R4] Luke Perkins, [Terrain Analysis in Real-Time Strategy Games: An Integrated Approach to Choke Point Detection and Region Decomposition](https://ojs.aaai.org/index.php/AIIDE/article/view/12405), AIIDE 2010. RTS map-analysis research comparing detected choke points with human judgments.
- [R5] Kevin Dill, [Spatial Reasoning for Strategic Decision Making](http://www.gameaipro.com/GameAIPro2/GameAIPro2_Chapter31_Spatial_Reasoning_for_Strategic_Decision_Making.pdf), Game AI Pro 2. Practitioner chapter on decision-relevant spatial regions and spatial reasoning in strategy AI.
- [R6] U.S. National Park Service, [Arid and Semi-arid Region Landforms](https://www.nps.gov/subjects/geology/arid-landforms.htm). Reference for landforms and the combined effects of wind, water, and erosion in open dry environments.
- [R7] Microsoft, [Xbox Accessibility Guideline 102: Contrast](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/102) and [Guideline 117: Motion Settings](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/117). Contrast and motion-control requirements relevant to map effects and tactical UI.
