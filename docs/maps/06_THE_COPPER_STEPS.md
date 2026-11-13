# THE COPPER STEPS
## Full Map Design & Playability Specification

**Map ID:** VOR-M06-COPPER  
**Parent biome:** Emberfold Escarpment  
**Parent atlas region:** Shattered Crown volcanic province / Vesper volcanic margin  
**Map role:** Terrace control, vertical route choice, highland rotation  
**Design status:** Proposed map specification; not yet implemented or balance-validated  
**Recommended player format:** Begin with 1v1; advanced ranked or scenario use  
**Core identity:** A sequence of old basalt lava-flow benches forms a staircase-like escarpment. Players move between three broad terrace levels through several distinct ramps and passes.

> **The Copper Steps — Every level changes the view. Every route changes the decision.**

---

## 1. Executive design decision

The Copper Steps is VORAVA's map about **terrace access and vertical route planning**. It should be the most visually architectural natural landscape in the first six maps, with broad basalt shelves, copper mineral seams, pale dust, and switchback paths.

Its gameplay should come from the arrangement of terrace levels and routes between them. It should not require active lava, random rockfalls, or an arbitrary high-ground damage bonus.

The central design distinction is:

- **Visual elevation:** the map art shows different levels and cliffs.
- **Gameplay elevation:** the rules explicitly define how height changes movement, visibility, attack, or access.

The first version should use visual elevation only unless the chosen core engine already has a tested elevation system. If elevation becomes functional, every rule must be documented, visible, and tested symmetrically.

### Primary uses

1. Advanced map for players who understand route and chokepoint decisions.
2. Scenario for testing terrain-level changes without hidden rules.
3. TOLL map where pass and terrace junctions form a three-level network.
4. Frontier Pact-style map where vertical access can shape regional control.
5. Signature VORAVA geology map and a major cosmetic/atlas collection location.

### Do not use it for

- Beginner onboarding.
- A single summit that controls all objectives.
- A map where units appear to have high-ground bonuses that do not exist.
- A map where the only route to the upper terrace is a single narrow ramp.
- A live lava hazard in ranked play.
- A vertical map whose minimap hides the actual pass layout.

---

## 2. Place, history, and reason for recognition

### 2.1 Atlas entry

The Copper Steps are an old volcanic escarpment made of layered basalt shelves, broad benches, and weathered slopes. Older lava flows once spread across the region in distinct episodes. Over long periods, erosion exposed the boundaries between resistant layers and softer surrounding material, leaving stepped cliffs and flat benches.

The landscape is not an active eruption zone. Its drama comes from geology preserved in the shape of the land.

### 2.2 Historical background

The First Measure used the escarpment's terraces as stable survey levels. Regional guides already had names for the benches, the old ascent routes, and the water collection sites along the lower slopes.

The Open Register simplified some of the terrace levels into a single elevation band. That made the map easier to print but made some local access descriptions inaccurate. During the Revision Years, surveyors restored the terrace names and recorded each route separately from the elevation line.

The Copper Steps became an important reference for the relationship between topographic contour and actual access. A map could show a high shelf clearly and still fail to explain how a traveler reached it.

### 2.3 Why a contest occurs here

The current charter concerns the **Copper Stair**, a series of historic ascending routes that connect the lower benches to the upper shelf. The survey groups disagree about which paths should be considered major passages and which are local access tracks.

The match is a formal survey of the escarpment's route hierarchy, not a race to seize the summit.

### 2.4 Signature landmarks

- **Copper Stair:** a broad sequence of terraced benches.
- **The Three Benches:** lower, middle, and upper terrace levels.
- **Oxide Gallery:** an exposed copper-colored mineral seam along one cliff face.
- **Basalt Table:** a broad, flat upper shelf.
- **Switchback Stones:** old markers lining the longer ascent route.
- **The Broken Ramp:** a fractured but traversable connection that must be clearly marked as such.

---

## 3. Geological construction

### 3.1 Why the terrain has steps

Basalt lava flows can spread across broad areas and later weather into resistant ledges, benches, cliffs, and stepped topography. National Park Service descriptions of ancient lava flows document distinct layers that preserve flat benches and cliff faces. [R6]

Use this as the physical basis for the Copper Steps:
- individual flow layers create broad benches;
- flow edges form steeper faces;
- weathering reveals differences between layers;
- erosion cuts occasional ramps and gullies through the escarpment;
- mineral seams and brecciated zones create localized color and texture.

### 3.2 Avoid the active-volcano cliché

Do not make the map a sea of lava. The volcanic episode is ancient; the current landscape is cold basalt, copper-bearing rock, dust, lichen, and sparse vegetation.

Young active lava terrains can be rough and hazardous with fissures, clefts, loose boulders, and irregular surfaces, while older flows weather into a more subdued landscape. VORAVA's Copper Steps should be an old, stable formation. [R7]

### 3.3 Three terrace levels

**Lower Bench**  
Broad, comparatively open ground at the foot of the escarpment. It is the approach region and contains the widest space for rotation.

**Middle Bench**  
A sequence of stepped ledges, partial terraces, and the main route junctions. It should be the most contested region because it connects lower and upper access.

**Upper Shelf**  
A broad plateau surface, not a tiny summit. It can contain a distinct objective or landmark, but it cannot dominate the entire game simply by being high.

### 3.4 Route forms

- **Direct Stair:** the shortest ascent with a clear, narrow approach.
- **West Switchback:** a longer route with multiple bends and broader staging space.
- **East Ramp:** a lower-gradient route that reaches the upper shelf at a different point.
- **Bench Traverse:** a lateral connection that lets players move between routes at middle height.

These are routes, not necessarily movement-cost classes. The initial ruleset may treat all traversable routes equally.

---

## 4. Competitive layout

### 4.1 Overall composition

Use a diagonal or broad horizontal escarpment that divides lower and upper terrain, with three ascent routes staggered along the map.

The design should avoid a central summit with a perfect view of every important point. Instead, the upper shelf should have several subregions and limited sightline relationships if the game includes vision.

### 4.2 Route network

The basic topological design:

- Lower Bench connects to all three ascents.
- Direct Stair reaches the central Middle Bench.
- West Switchback reaches the western Middle Bench and connects laterally.
- East Ramp reaches the eastern Upper Shelf.
- Middle Bench has a lateral connection between the west and direct routes.
- Upper Shelf has at least two entry points.
- A player who loses the Direct Stair can still contest the upper region through the east or west route.

### 4.3 Avoid a single dominant ascent

A strong vertical map often collapses into one question: who holds the ramp? That is too narrow for a full competitive match.

Required safeguards:
- at least two viable lower-to-upper routes;
- a third route that remains situationally useful;
- lateral rotation at the middle terrace;
- upper shelf entry points with equivalent counterplay;
- no permanent defensive advantage from one start's spawn geometry;
- no objective that is reachable only by one route.

### 4.4 Suggested spatial ratios

Starting hypotheses:
- 25–35% lower bench;
- 30–40% middle terrace and pass network;
- 25–35% upper shelf;
- three ascent paths;
- at least two lateral links between ascent paths;
- two upper-shelf entry points minimum.

These are not final area quotas. The actual scale depends on movement, range, and objective rules.

### 4.5 Layout sketch

Lower Bench:       West start — Direct Stair approach — East start  
Middle Bench:      West Switchback — Bench Traverse — Direct Stair — East Ramp  
Upper Shelf:       broad plateau with two access points and several subregions

This keeps the upper terrace connected rather than a single narrow summit.

---

## 5. Strategic identity

### 5.1 Primary question

**Which elevation route creates the best access, and when is the extra time to reach another terrace worth it?**

Players should choose whether to:
- contest the direct ascent;
- take the longer switchback;
- use the east ramp to emerge elsewhere;
- preserve a lateral route on the middle bench;
- abandon an upper position and rotate through a different terrace.

### 5.2 How the map differs from The Black Divide

The Black Divide is a ridge barrier with three passes. The Copper Steps is a sequence of connected levels with multiple ascents and horizontal terrace movement.

- Black Divide: which crossing connects two sides?
- Copper Steps: which level should be controlled, and how should access between levels be maintained?
- Black Divide: horizontal route choice across a barrier.
- Copper Steps: vertical route choice and lateral rotation across terraces.

### 5.3 The high-ground question

If height is visual only, do not imply:
- better attack range;
- increased vision;
- damage bonuses;
- movement penalties;
- automatic defensive advantage.

If the final game supports height rules, add one explicit rule at a time. For example, visibility might be affected by one discrete elevation step, but only if the UI can show line-of-sight and the mechanic passes fairness tests.

Do not stack multiple high-ground bonuses. A player who wins the upper shelf should gain a real positional advantage but not an automatic victory.

### 5.4 Failure states

- The upper shelf controls every route.
- One ascent is always selected.
- A player who loses the Direct Stair cannot recover.
- Vertical perspective creates fake path choices.
- High ground implies a rule that is not implemented.
- The map has too many tiny terraces and ledges for the camera to communicate.

---

## 6. Game-engine compatibility

### 6.1 ROOST

This is not a first ROOST arena. A flock interacting with terrace barriers and narrow ramps can produce emergent movement that is difficult to learn.

For a ROOST version:
- begin with a single continuous field;
- treat the terraces as visual strata;
- do not give different height bands force modifiers;
- if boundary geometry is used, keep it broad and symmetric;
- test flock movement near every edge and ramp before using the map competitively.

### 6.2 TOLL

The terraces form a useful three-layer graph. The nodes should represent route junctions and meaningful terrace regions, not every small step in the artwork. The map should ask players to allocate attention between direct access, side routes, and control of the middle terrace.

### 6.3 Frontier Pact / territorial-network game

A natural fit if the game includes regional access and map control. The highland can be a strategic area but must not supply every resource or connect to every other map region. The actual high-ground effect, if any, needs to be explicit.

### 6.4 Recommended use

- **Ranked 1v1:** advanced terrace-control map.
- **Team play:** later, if upper/lower regions allow coordinated approaches.
- **FFA:** not recommended first; summit control can create kingmaking or central camping.
- **Challenge mode:** route-control and elevation-reading scenario.
- **Seasonal edition:** alternate fixed terrace route survey, not random landslides or active lava.

---

## 7. Art, sound, and cosmetic identity

### 7.1 Visual signature

The Copper Steps should be the most strongly terraced map in the pool. Use:
- deep basalt;
- oxidized copper;
- dusty ochre;
- pale mineral seams;
- dark lichen;
- layered cliff faces;
- broad flat benches;
- distinct switchback cuts.

The upper, middle, and lower terraces should be apparent from the map's silhouette and contour language.

### 7.2 Navigation marks

Use small but consistent survey stakes along each ascent. Give each of the three routes a different shape family:
- Direct Stair: paired vertical markers.
- West Switchback: angled, repeated markers.
- East Ramp: broad, flat survey plates.

The iconography should remain understandable at minimap scale.

### 7.3 Audio

- low wind over exposed rock;
- subtle stone resonance at route markers;
- occasional dry mineral grit;
- no constant volcanic rumble or fire sound;
- no sound that implies a map hazard when none exists.

### 7.4 Cosmetic ideas

- Copper Steps archival seal;
- basalt livery with copper trim;
- switchback survey profile frame;
- Oxide Gallery banner;
- terrace chart cover.

Do not make a cosmetic structure look taller or more important than its gameplay function.

---

## 8. Onboarding and map-pool use

The Copper Steps is the final of the six introductory map concepts. It introduces vertical access after players have learned:
- open routes (Long Wind);
- multiple crossings (Threaded Isles);
- branching networks (Divided Current);
- chokepoint decisions (Black Divide);
- local micro-routes and passability (Still Mirror).

The map's teaching objective is not “high ground is good”. It is:
1. elevation can create multiple routes;
2. the upper shelf is not the entire map;
3. lateral rotation across terraces matters;
4. controlling a route does not mean controlling every destination.

---

## 9. Fairness and validation

### 9.1 Automated geometry checks

- calculate all lower-to-upper path lengths;
- test access from both starts to every ascent;
- detect single ascent bottlenecks;
- verify at least two upper-shelf entry paths;
- calculate lateral rotation costs between passes;
- test all traversable ramps with actual pathfinding;
- ensure camera and minimap accurately represent the three levels;
- if height rules exist, verify line-of-sight and effect boundaries.

### 9.2 Human tests

Ask players:
- Which ascent did you choose, and why?
- When did you consider switching levels?
- Was the upper shelf worth fighting over?
- Could you identify an alternate route after losing one?
- Did you believe height changed a game rule? If so, which one?
- Could you explain why an opponent was able to reach a position?

Observe whether players make route decisions without needing a tooltip to explain the map.

### 9.3 Success criteria

- All three ascents have a meaningful use.
- The upper shelf matters without being mandatory.
- At least two routes remain viable after one pass is lost.
- Players understand whether elevation has gameplay effects.
- Both starting positions have comparable access to the three route types.
- No cliff or terrace edge creates unintended pathing or visual ambiguity.

### 9.4 Kill criteria

Redesign if the high ground becomes an automatic win condition, if the direct stair dominates, if lateral movement is never used, or if players repeatedly misread elevation and traversal.

---

## 10. Build order

1. Create a height/terrace blockout with three levels.
2. Mark all ramps and traversable edges.
3. Build the route graph without final art.
4. Check that two separate routes reach the upper shelf.
5. Calculate all start-to-objective paths.
6. Playtest with height effects disabled.
7. Only then test any proposed visibility or movement effects.
8. Add basalt layers, mineral seams, scree, and vegetation.
9. Re-check all ramp collisions and pathfinding.
10. Validate minimap, camera, accessibility, and performance.

The NPS geology sources provide a strong physical basis for layered basalt benches and cliff faces. This should inform the art, not be treated as evidence that elevation bonuses are automatically good game design. [R6, R7]

---

## 11. Release recommendation

**The Copper Steps should be VORAVA's advanced terrace and elevation map.**

It is the map with the most demanding geometry in the first six. Its value is not a vertical gimmick. It should teach players to manage access between multiple levels while preserving alternate routes and making the upper shelf strategically relevant but not decisive by itself.

---

## 12. Research references

- [R1] Blizzard Entertainment, [How does Blizzard Make Maps?](https://news.blizzard.com/en-us/article/20984531/how-does-blizzard-make-maps), 18 August 2017. Layout goals, iterative playtests, separate art and performance review.
- [R2] Riot Games, Chris Carney and Salvatore Garrozzo, [The Creation of Split](https://playvalorant.com/en-us/news/dev/the-creation-of-split/), 17 June 2020. Example of revising a powerful central position and over-connected middle area through geometry.
- [R3] Luke Perkins, [Terrain Analysis in Real-Time Strategy Games: An Integrated Approach to Choke Point Detection and Region Decomposition](https://ojs.aaai.org/index.php/AIIDE/article/view/12405), AIIDE 2010. Chokepoint and region analysis.
- [R4] Kevin Dill, [Spatial Reasoning for Strategic Decision Making](http://www.gameaipro.com/GameAIPro2/GameAIPro2_Chapter31_Spatial_Reasoning_for_Strategic_Decision_Making.pdf), Game AI Pro 2. Region-based spatial reasoning and the game-specific nature of useful spatial information.
- [R5] U.S. National Park Service, [Lava Flows](https://www.nps.gov/subjects/volcanoes/lava-flows.htm). Basalt flow surfaces, weathering, resistant cliffs, and volcanic terrain features.
- [R6] U.S. National Park Service, [Greenstone Lava Flows, Shenandoah National Park](https://www.nps.gov/shen/learn/nature/greenstone.htm). Distinct lava flows creating flat benches and cliff faces with staircase-like terrain.
- [R7] U.S. Geological Survey, [Geologic Resource Evaluation of Pu‘uhonua O Hōnaunau National Historical Park: Geology and Coastal Landforms](https://pubs.usgs.gov/of/2008/1192/of2008-1192.pdf), 2008. Basalt coastal benches and terrace morphology.
- [R8] Microsoft, [Xbox Accessibility Guideline 102: Contrast](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/102). Contrast and configurable visual presentation.
