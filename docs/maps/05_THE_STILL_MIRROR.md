# THE STILL MIRROR
## Full Map Design & Playability Specification

**Map ID:** VOR-M05-MIRROR  
**Parent biome:** Mirrorfen  
**Parent atlas region:** Vesper Continent, lowland wetland basin  
**Map role:** Local route reading, pools and hummocks, short-distance tactical choices  
**Design status:** Proposed map specification; not yet implemented or balance-validated  
**Recommended player format:** Start with 1v1; later test smaller team formats  
**Core identity:** A quiet groundwater-fed fen where reflective pools, sedge ridges, and raised firm-ground hummocks form a fine-grained but readable network of local routes.

> **The Still Mirror — The surface is calm. The ground beneath it is not.**

---

## 1. Executive design decision

The Still Mirror is VORAVA's map about **local route judgment and spatial detail**. Its challenge differs from the large branching routes of The Divided Current. Here, the player reads the spaces between pools, the firmness of small islands, and the connections between close landmarks.

It should feel intimate and distinctive, but it must not become a confusing wetland maze. Every meaningful traversable route must be visible. Reflections, mist, reeds, and pool shadows are environmental art, not stealth mechanics.

The map's most important production decision is to preserve **figure-ground clarity**: units, route lines, objectives, selection outlines, and ownership markers must stand out from water and vegetation.

### Primary uses

- Tactical map for short-range positioning and local choices.
- Mid-to-advanced map for players who understand broad route networks.
- Testbed for map-detail readability and minimap design.
- A calm visual counterpoint to the open Windcut Steppe and the dense Siltwake Delta.
- A strong map for studying how to communicate terrain without relying on hue alone.

### Do not use it for

- A fog-of-war experiment unless the core game separately supports one.
- A map where reflections disguise units or markers.
- A map with random water-level or passability changes mid-match.
- A dense maze of tiny stepping stones.
- A map where players must guess whether a pool or patch of vegetation is traversable.

---

## 2. Place, history, and reason for recognition

### 2.1 Atlas entry

The Still Mirror lies in a shallow lowland basin within the Vesper Continent. Water enters through slow channels and groundwater seepage, collecting in reflective pools among sedge ridges, mossy hummocks, and low islands of firm peat and mineral ground.

The name comes from the way the pools reflect the pale sky and surrounding vegetation. At dawn the boundaries between water, cloud, and distant reeds can appear to disappear. Local navigators developed a system of fixed stone reference points to distinguish permanent routes from temporary wet ground.

### 2.2 Why it is called a fen

The name Mirrorfen is deliberate. A fen is a peat-forming wetland whose water comes from sources beyond direct precipitation, commonly including groundwater and drainage from surrounding mineral soils. Fens are generally less acidic and have higher nutrient availability than bogs; they often support sedges, grasses, rushes, and other diverse vegetation. Patterned fens can have parallel vegetation ridges separated by wet hollows. [R6]

The Still Mirror should borrow from this physical geography:
- groundwater-fed pools;
- mineral-influenced water;
- sedge and rush cover;
- raised hummocks;
- shallow channels;
- locally patterned vegetation ridges.

It should not look like an acidic, precipitation-fed sphagnum bog unless the setting intentionally includes a bog subregion.

### 2.3 Historical background

During the First Measure, local fen guides used the Mirror Stones to record the stable route across the basin. The first shared atlas simplified the region into a broad wetland polygon, losing the distinction between stable hummocks, seasonal pools, and the narrow dry ridges that connected them.

The Broken Register brought renewed attention to the basin after a wet season connected several low hollows that older charts had marked as firm ground. In the Revision Years, a corrected survey added local route names and separated stable landforms from seasonal surface water.

### 2.4 Why a contest occurs here

The current survey concerns the **Mirror Stones circuit**, a set of local connections that allow travel across the basin without relying on one long dry route. The contest asks which passages are consistently usable and how the atlas should represent the wetland's fine-grained pattern.

This is a map about stewardship and route evidence, not a supernatural swamp that traps people.

### 2.5 Signature landmarks

- **Mirror Stones:** a line of dark standing stones reflected in several pools.
- **Still Pool:** the largest open-water surface and visual center.
- **Sedge Ribs:** parallel raised vegetation ridges in the fen.
- **Hush Hummocks:** small raised firm-ground islands.
- **The Spring Eye:** a groundwater emergence point surrounded by mineral-rich vegetation.

---

## 3. Physical geography and water logic

### 3.1 Wetland type

Design the region as a basin fen with surface flow and groundwater influence. The terrain should have a shallow, fluctuating water table and a patchwork of pools, ridges, and firmer ground.

Do not make every wetland area a pool. The map should contain:
- open water;
- saturated but vegetated ground;
- raised hummocks;
- sedge ridges;
- shallow connecting channels;
- a few higher mineral or peat islands.

### 3.2 Patterned ground

Some patterned fens have parallel vegetation ridges separated by wetter hollows. Use this as the Still Mirror's signature geography. The ridges should not be perfectly parallel stripes; they can curve and widen around local pools, but their overall orientation should explain the movement of water through the basin.

### 3.3 Firm-ground structure

The game must explicitly distinguish:
- firm ground;
- soft or saturated ground;
- shallow water;
- deeper pool;
- decorative vegetation.

In the initial playable version, use only the movement classes the game needs. If the core rules have no terrain-cost system, make all traversable ground the same movement cost and keep water non-traversable only if the game already defines water boundaries.

### 3.4 Reflection and mist

Water reflections should be subtle and static enough that they do not double the apparent number of units or markers. Mist should not behave like fog-of-war. Do not use a shimmering surface under the critical path or objective overlay.

---

## 4. Competitive layout

### 4.1 Overall shape

Use a shallow basin with one main wetland body and several raised firm-ground chains. The playable field should be compact enough for local route decisions but broad enough to prevent a single narrow corridor from controlling everything.

Proposed layout:
- west and east starting regions on slightly raised ground;
- central Still Pool as a large open-water landmark;
- north and south hummock chains that provide alternative routes around the pool;
- Sedge Ribs running diagonally through the middle;
- two cross-connections between the north and south routes;
- Spring Eye as a secondary landmark rather than a mandatory objective.

### 4.2 Three local corridors

**North Hummock Chain**  
A sequence of raised patches that creates a longer but stable route.

**Sedge Rib Corridor**  
A middle route that is visually distinctive and direct, but whose available width and connections are clearly marked.

**South Pool Margin**  
A route that follows the edge of several shallow pools and includes a cross-link to the center.

All three routes should be understandable from the minimap. Avoid placing five tiny land islands in a row if the camera cannot show their gap sizes clearly.

### 4.3 Local loops

The Still Mirror should emphasize short alternative connections:
- one northern route;
- one southern route;
- at least two cross-links between them;
- one central connection that can be contested but is not mandatory.

This differs from the Divided Current. The delta has long branches that split and rejoin; Mirrorfen has a tighter pattern of local routes around pools and hummocks.

### 4.4 Suggested spatial ratios

Starting hypotheses:
- 25–35% open water and deep pool features.
- 20–30% raised hummocks and firm-ground islands.
- 25–35% traversable wetland or sedge ground, if the engine supports it.
- remaining area in vegetation, shoreline transitions, and map-edge terrain.

These proportions are a visual planning guide only. The structured passability mask, not the art ratio, determines playable geometry.

---

## 5. Strategic identity

### 5.1 Primary question

**Which small route gives the best local access, and how can a player preserve alternatives around the wet ground?**

The map should reward:
- noticing a short route around a pool;
- moving through a cross-link before the opponent closes it;
- preserving access to both north and south;
- recognizing that a small hummock can be more useful than a visually larger wetland patch;
- evaluating multiple nearby approaches rather than planning only one long route.

### 5.2 Distinct from the delta

- Divided Current: large-scale branch management.
- Still Mirror: fine-grained local route management.
- Divided Current: rivers and sediment islands dominate the regional shape.
- Still Mirror: pools, raised hummocks, and patterned sedge ridges dominate.

Their minimaps must look different. One is a fan of distributaries; the other is a basin with a pool network.

### 5.3 Optional terrain-cost variant

If the chosen game supports terrain movement costs, test them only as a separate variant:
- firm hummocks: standard cost;
- saturated sedge: modestly slower;
- open water: impassable unless the engine has water traversal;
- deep pools: clearly impassable.

A terrain-cost variant should not be included in ranked play until players can predict the costs from the visual language and the effect produces useful choices. Avoid hidden random slowdowns.

### 5.4 Failure states

- Pool reflections confuse unit positions.
- The map looks like a decorative green puddle field.
- Tiny ground islands create pathfinding frustration.
- Players cannot tell shallow from deep water.
- Every route depends on one narrow dry patch.
- The same small landmark repeats so often that navigation becomes difficult.

---

## 6. Game-engine compatibility

### 6.1 ROOST

The Still Mirror can be a later ROOST arena if the field remains largely continuous. Its pools and hummocks should initially be decorative rather than hard boid obstacles.

If the simulation uses boundary masks:
- avoid narrow corridors;
- test flock fragmentation around every pool;
- ensure the flock can be predicted when approaching the edge;
- show legal token placement and field boundaries clearly;
- do not introduce water-current forces without a separate experiment.

### 6.2 TOLL

The basin can be represented as a compact graph of hummock and ridge junctions. The challenge should be route choice around pools, not a large network auction. Node values should be spread across different local corridors so the center does not dominate.

### 6.3 Frontier Pact / territorial-network game

This map can be effective for regional movement and supply only if the wetland does not produce an opaque single-lane trap. A player should have alternative local paths and a way to recover access after losing one hummock.

### 6.4 Recommended use

- **Ranked 1v1:** tactical local-route map.
- **2v2:** only if teammate starting areas are not isolated into separate wetland quadrants.
- **FFA:** consider later; compact islands may create too much early collision.
- **Practice mode:** strong map for teaching passability and local minimap reading.
- **Siltturn edition:** fixed pre-match high-water/low-water maps with separate passability data and separate balance tests.

---

## 7. Art, sound, and visual clarity

### 7.1 Visual signature

The Still Mirror should feel quieter and more intimate than the Divided Current. Use:
- deep green-black water;
- restrained blue-grey reflections;
- bronze and green sedges;
- moss and lichen on raised islands;
- pale stone markers;
- low, soft shoreline vegetation.

Do not use Moss green as a tactical state color. Environmental greens are part of the terrain art; ownership and objective states need separate icons, outlines, and patterns.

### 7.2 Figure-ground separation

This map requires an especially strict visual clarity review.

- Unit silhouettes must not blend into reeds or reflected water.
- Selected units need a stable, high-contrast outline.
- Objectives must be larger and simpler than decorative flowers or plants.
- Deep pools must have a distinct edge treatment.
- Fog, reflections, and particles must not obscure the minimap.
- Reduce or disable decorative water animation independently.

Microsoft's accessibility guidance emphasizes perceivable contrast and the ability to customize visual settings. Riot's published clarity guidance likewise treats competitive readability as the ability to understand and respond to game events, with effects and skins held to clear information standards. [R7, R8]

### 7.3 Audio

- muted water and reed ambience;
- occasional small ripple near non-critical pools;
- restrained insect or bird sounds;
- avoid loud, sudden environmental splashes that could be confused with tactical actions.

### 7.4 Cosmetic ideas

- Mirror Stones archive stamp;
- Sedge Rib banner;
- basin chart frame;
- mineral-pool profile plate.

Do not sell a reflective cosmetic that makes game objects harder to distinguish from water.

---

## 8. Onboarding and map-pool use

The Still Mirror is not a first map. It is a mid-level map that teaches a player to inspect local terrain after they already understand broad routes.

It should teach:
1. how to distinguish passable and impassable ground;
2. how to use a small local cross-link;
3. how to preserve two adjacent route options;
4. how to read map detail without being distracted by it.

The map also serves as a visual readability stress test. If core indicators are clear here, they are more likely to remain clear across other complex environments.

---

## 9. Fairness and playtesting

### 9.1 Automated checks

- validate all passability classes and masks;
- test every island/hummock connection;
- identify bottlenecks;
- compare route length from each spawn;
- make sure shallow/deep water boundaries are consistent;
- test pathfinding with the largest relevant unit/structure footprint;
- verify that art overlays do not alter collision;
- render grayscale and high-contrast modes at match zoom.

### 9.2 Human playtest

Record:
- number of incorrect passability assumptions;
- time to identify each local route;
- route-switch frequency;
- navigation mistakes;
- selection errors caused by reeds or reflections;
- frequency of players being trapped by one lost connection;
- how often players look at the minimap to understand the basin.

Ask the player to point to one safe route, one risky route, and one alternative route before the match. If they cannot, the map is not communicating its geometry.

### 9.3 Success criteria

- Water and ground classes are understood without text reminders.
- The map's three main corridors are visible at normal zoom.
- Losing a local crossing does not trap a player.
- The central pool is a landmark, not a compulsory choke.
- Unit and objective markers remain clear over every environmental palette.
- Players can describe at least one local route decision that changed the match.

### 9.4 Kill criteria

Redesign if the map is commonly called confusing, if players mistake decorative reflection for a unit, if one narrow hummock dominates every opening, or if the minimap cannot preserve the route structure.

---

## 10. Build order

1. Define basin boundary and water body.
2. Draw firm-ground hummocks and sedge ridges.
3. Author the passability mask independently from the art.
4. Create three local corridors and cross-links.
5. Test pathing, region connectivity, and unit footprints.
6. Greybox water/land contrast and objective markers.
7. Playtest with no reflective effects.
8. Add sedge, lichen, pools, and survey stones.
9. Add restrained static or optional reflections.
10. Test reduced-motion, high-contrast, grayscale, and minimap versions.
11. Re-run collision and pathfinding tests.

---

## 11. Release recommendation

**The Still Mirror should be VORAVA's wetland readability and local-route map.**

It gives the map pool a distinct, slower-feeling geography without requiring a new special power or random environmental hazard. Its difficulty comes from reading a network of close choices, not from being tricked by the scenery.

---

## 12. Research references

- [R1] U.S. Environmental Protection Agency, [Classification and Types of Wetlands](https://www.epa.gov/wetlands/classification-and-types-wetlands), 9 April 2015. Definitions and differences among marshes, swamps, bogs, and fens; water-source and vegetation distinctions.
- [R2] National Wetlands Working Group, [The Canadian Wetland Classification System](https://open-science.canada.ca/handle/123456789/1508), 1997. Wetland form, hydrology, basin position, and patterned fen landforms.
- [R3] U.S. National Park Service, [River Systems and Fluvial Landforms](https://www.nps.gov/subjects/geology/fluvial-landforms.htm). Floodplain and wetland relationship.
- [R4] Kevin Dill, [Spatial Reasoning for Strategic Decision Making](http://www.gameaipro.com/GameAIPro2/GameAIPro2_Chapter31_Spatial_Reasoning_for_Strategic_Decision_Making.pdf), Game AI Pro 2. Game-specific spatial regions and useful map abstraction.
- [R5] Blizzard Entertainment, [How does Blizzard Make Maps?](https://news.blizzard.com/en-us/article/20984531/how-does-blizzard-make-maps), 18 August 2017. Geometry and art are reviewed separately; art must not hinder gameplay or frame rate.
- [R6] Microsoft, [Xbox Accessibility Guideline 102: Contrast](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/102). Contrast and configurable visual presentation.
- [R7] Microsoft, [Xbox Accessibility Guideline 117: Motion Settings](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/117). Ability to pause or disable moving and automatically updating visual content.
- [R8] Riot Games, [Clarity in League](https://www.leagueoflegends.com/en-us/news/dev/clarity-in-league/), 12 March 2021. Competitive clarity, silhouettes, effects, and cosmetic readability.
