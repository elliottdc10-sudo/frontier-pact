# THE THREADED ISLES
## Full Map Design & Playability Specification

**Map ID:** VOR-M02-ISLES  
**Parent biome:** Vesper Shoals  
**Parent atlas region:** Archipelagic Belt  
**Map role:** Multi-route access map, crossing control, route-commitment test  
**Design status:** Proposed map specification; not yet implemented or balance-validated  
**Recommended player format:** Start with 1v1; develop a 2v2 edition only if team routes can be made interdependent  
**Core identity:** A chain of low islands and reef shelves connected by several distinct passages. The strategic problem is not merely reaching the next island; it is choosing which connection to secure, which to leave open, and when to change direction.

> **The Threaded Isles — No island stands alone. Every passage creates another possibility.**

---

## 1. Executive design decision

The Threaded Isles is VORAVA's map about **route choice and crossing commitment**. Its islands are not isolated decorative platforms. The map is a network of landmasses with several alternative links, each carrying different distance, exposure, and access trade-offs.

It should teach the player to think in connections rather than straight-line distance.

The map must never depend on a single bridge, single causeway, or single central island. A route can be strategically important without being the only route. If losing one junction makes the rest of the map inaccessible, the map has become a lockout puzzle rather than a competitive contest.

### Primary uses

1. Ranked map for route-network strategy.
2. Mid-level learning map after The Long Wind.
3. Scenario for testing graph connectivity and route access.
4. Team map prototype where players coordinate access to separate but connected island clusters.
5. Map for later Siltturn editions with fixed pre-match channel layouts.

### What it should not be

- A naval map unless the game has a real, legible naval movement system.
- A collection of tiny islands connected by invisible pathfinding.
- A map where the central island is automatically best.
- A puzzle that requires players to memorize visually ambiguous reef gaps.
- A terrain gimmick that changes water access unpredictably during a match.

The current game engine has not been locked. Therefore, every water crossing in the playable layer must be explicitly defined by the chosen ruleset.

---

## 2. The place and why it matters

### 2.1 Atlas entry

The Threaded Isles form a broken chain of low islands, shallow reefs, exposed sand crescents, and deep-blue channels between the Shattered Crown and the western margins of the Vesper Continent.

Local navigators named passages by their conditions rather than by their nearest landmass. A channel could be defined by a current seam, a pale reef shelf, a pair of marker stones, or the shape of a distant island seen through haze.

### 2.2 Historical background

During the First Measure, the island communities shared navigational references, but did not immediately agree on the names of the channels. One chart described a passage by the nearest island; another used the old local name of the waterway.

The Open Register attempted to combine these records into one system. Some of the new names became widely used, while others were rejected by local chart keepers.

The Broken Register exposed a different problem: the map represented the islands clearly but treated some shallow passages as if they were permanent. After the Siltturn, several sandbars and channels were resurveyed.

The Threaded Isles became a model for the Revision Years because it demonstrated that an atlas must record the relationships between places, not merely their outlines.

### 2.3 Why a contest occurs here

The current survey dispute concerns the **Threadline**, a chain of recorded crossings linking the northern and southern island groups. Several routes can connect the same broad regions, but they are not equally direct or equally exposed.

The map's contest is a formal route charter: players compete to establish which crossing network will be recognized in the next regional register. The stakes are passage, access, and the authority of the survey, not the destruction of an island community.

### 2.4 Signature landmarks

- **The Threadline:** a chain of old navigation stones spanning several island groups.
- **Pale Hook:** a crescent-shaped sandbar visible from the atlas scale.
- **The Split Lanterns:** two exposed rock stacks that mark the entrance to separate channels.
- **Quiet Ring:** a sheltered lagoon with an old survey platform.
- **The Outer Teeth:** a broken line of reef pinnacles along the deep-water edge.

Names are proposed atlas canon and should remain stable in map callouts.

---

## 3. Geographic construction

### 3.1 Island structure

Use five major island groups with smaller islets and reef features. The islands should differ in outline and scale:

- one larger western island;
- one larger eastern island;
- two mid-sized central clusters;
- a small, broken southern chain.

Avoid the generic pattern of identical circles evenly spaced across blue water.

### 3.2 Shallow and deep water

Use bathymetry as a readable cartographic layer:

- pale turquoise: shallow shelf;
- blue-green: deeper but still traversable water only if the selected ruleset supports it;
- deep blue: deep channel or map boundary;
- reef texture: a separate visual layer, not a synonym for impassable terrain.

The visual language must not promise a movement rule that the engine does not implement.

### 3.3 Crossings as explicit data

Every crossing must be stored as part of the gameplay map, not inferred from the artwork. Possible crossing types depend on the final engine:

- permanent causeway or land bridge;
- fixed bridge or constructed crossing;
- transport link or naval route;
- route-graph edge in an abstract network game.

These are alternative implementation models. Do not combine them casually.

### 3.4 Ecological detail

The islands should contain salt-tolerant coastal vegetation, low wind-shaped shrubs, pockets of inland greenery, exposed rock, and sediment flats. Reefs and shoals should have a clear relationship to shelf depth and coastline exposure.

---

## 4. Competitive layout

### 4.1 Network, not archipelago wallpaper

The playable layer should create a clear multi-route graph.

For the first 1v1 greybox:

- Start A occupies the western outer island.
- Start B occupies the eastern outer island.
- A northern route links the two halves through a short chain of smaller landmasses or defined transport nodes.
- A southern route provides an alternative with a different path length.
- A central cluster offers access to both routes but is exposed to contest.
- At least one loop should let a player change routes without returning all the way to the start.

The player should be able to choose between a faster but more contested passage and a slower alternative that remains strategically useful.

### 4.2 Route topology

A good initial graph has:

- at least three meaningful cross-map connections;
- at least one loop between the central and outer routes;
- no single non-home node whose loss disconnects all meaningful objectives;
- different route lengths that remain within a tested fair range;
- enough shared crossings to create conflict, but not so few that every match becomes a single bridge fight.

Use graph connectivity tests. Identify articulation points and bridges. If a single crossing is intentionally central, give it alternatives with a visible cost rather than making it an absolute gate.

### 4.3 Central island rule

The central island may be a useful meeting point, but it cannot simultaneously provide the shortest access to every objective, the most resources, and the safest defensive position.

Give the central island one clear advantage and one clear liability. For example, it might provide route access while being exposed from both outer chains. Or it could be safe but farther from some high-value crossings.

### 4.4 Suggested spatial ratios

Starting hypotheses:

- 35–45% of the playable geography consists of traversable island or causeway surfaces.
- Remaining area is water, reef, or non-playable edge, with all boundaries clearly classified.
- Three major route families should be viable in the initial graph.
- At least two alternate approaches should reach the central contest.
- The minimum island footprint must accommodate whatever units, structures, or objectives the final game requires.
- Travel time across the north and south routes should differ enough to create a choice but not enough to make one route irrelevant.

Do not use an exact percentage of land as a balance target before testing the movement model. Island area must be large enough for the actual strategic objects used by the game.

### 4.5 Spatial layout sketch

West Home Island  
→ Northern Thread — North Shelf — East Outer Island  
→ Central Quiet Ring — shared junction cluster  
→ Southern Lantern Chain — South Hook — East Outer Island

The north and south routes should connect through at least one central loop. The graph should be simple enough to read in the minimap.

---

## 5. Strategic identity

### 5.1 Core question

**Which route network is worth securing, and how long should a player commit to it before changing plans?**

This creates several meaningful strategic behaviors:

- contest a shared crossing early;
- take an alternate route to avoid a concentrated opponent;
- secure a central connection to preserve flexibility;
- deliberately leave one passage open while claiming another;
- read whether the opponent is committing to a single chain or spreading influence.

### 5.2 What players should learn

- Straight-line distance is not route distance.
- An island that looks central may not be the most useful.
- A route network can matter more than the value of one node.
- A flexible loop can be more important than a shortest path.
- Losing a crossing should create a new problem, not terminate meaningful play.

### 5.3 Strategic tension

**The most direct crossing is not always the best crossing.**

Give route options differentiated costs:

- **North Thread:** comparatively short, visible, and contested.
- **Central Ring:** versatile but exposed.
- **South Lantern Chain:** longer but has an alternative exit and can create a flank.
- **Outer Teeth:** a low-value, longer route or decorative perimeter, not a secret unbeatable shortcut.

The exact cost can be travel distance, action opportunity, node value, or exposure depending on the final game. Do not introduce all of these as separate systems without proving they add distinct choices.

### 5.4 Failure states

- One bridge decides every match.
- A single central island is the only viable objective.
- Water traversal is unclear or inconsistent.
- Players cannot tell whether a gap is a route or a boundary.
- The map forces a player into an unwinnable route lock.
- The water/land distinction is mostly aesthetic and has no meaningful impact on player decisions.

---

## 6. Adaptation to the candidate game engines

### 6.1 ROOST

This map is not a recommended first ROOST arena. An island-shaped field can divide or fragment the shared flock, and narrow corridors can make the simulation's behavior highly dependent on edge geometry.

For a ROOST version:
- keep the flock field broad and continuous;
- treat islands as visual set dressing unless the flock model is explicitly designed to respect the shape;
- do not let a hidden reef collider redirect boids;
- test every boundary interaction and placement zone;
- use the map only after a flat-field version is stable.

### 6.2 TOLL

This is a natural TOLL candidate because its geography maps cleanly to junctions and connections. Use the island groups as regions and the crossing paths as edges. Ensure node values, starting access, and the number of legal contested fronts do not create a dominant single-crossing strategy.

Every junction should have a clear visible connection. Do not create diagonal edges that the art does not suggest.

### 6.3 Frontier Pact / territorial-network game

This map is a strong network prototype if the game supports explicit route connections. If the game is ground-only, use causeways or built crossings rather than silently treating water as passable. If ships or transports are added later, they need their own clear access rules and counterplay.

### 6.4 Recommended mode use

- **Ranked 1v1:** primary route-network map.
- **2v2:** potential signature team map if each teammate has a distinct island cluster and shared crossings reward coordination.
- **FFA:** later; ensure the map has enough independent objectives and no easily camped single island.
- **Siltturn edition:** fixed pre-match variant with a changed crossing graph; never randomize water access mid-match.

---

## 7. Art, sound, and map identity

### 7.1 Visual style

The Threaded Isles should be the most recognizably archipelagic map in the first six. Use:

- deep-blue channels with a readable depth gradient;
- pale sand crescents;
- small, irregular green islands;
- dark reef teeth;
- pale mineral shelves;
- sparse navigation structures.

The island shapes should be distinct enough to serve as navigation landmarks even in silhouette.

### 7.2 Landmark placement

Do not put the same lighthouse or survey beacon on every island. Give each island group a different outline and one recognizably local feature. Use the Threadline stones to establish a visual sequence across the map.

### 7.3 Audio

- quiet coastal wind;
- subtle wave wash at the edges;
- low, short bell tone when a major navigation marker is selected;
- no continuous water sound under critical interface cues.

### 7.4 Map cosmetic compatibility

- Threadline chart cover;
- Vesper Shoals atlas border;
- reef-and-sand survey stamp;
- navigation banner.

Cosmetic ocean shimmer, foam, and animated currents must be nonessential and disableable. They must not make the route graph harder to read.

---

## 8. Onboarding and game-pool use

This is the second learning step after The Long Wind. It introduces network topology without the complex branching of a large river delta.

Teach:
1. a map can contain multiple paths between the same regions;
2. the shortest line is not always the best route;
3. central control can be powerful but exposed;
4. a lost crossing should trigger a route change rather than a dead end.

The Threaded Isles can later be used as the first team map because it creates a natural reason for players to coordinate route access.

---

## 9. Fairness, validation, and telemetry

### 9.1 Automated graph checks

For each spawn:
- compute shortest path to every contested node;
- compute number of edge-disjoint paths to the opponent's half;
- detect articulation points and bridges;
- compute node degree and centrality;
- identify isolated regions under every single-node or single-edge removal;
- compare travel cost and access to equivalent objectives;
- test all spawn rotations and mirrored editions.

Use graph metrics to find suspicious layouts, not as an automatic definition of fun. A map with no bottleneck may be bland; a map with one bottleneck may be unfair. The test is whether the bottleneck creates a compelling choice and retains counterplay.

### 9.2 Playtest questions

- Can the player explain their chosen route?
- Did the opponent have a viable alternative?
- Did the central island create too much gravity?
- Was it clear which crossings were traversable?
- Did the map produce multiple credible openings?
- Did the route choices change the match, or did one path dominate every time?

### 9.3 Success criteria

- No single ordinary crossing is the only route to all meaningful objectives.
- Players use more than one route family across a representative match sample.
- Central island control is valuable but not sufficient by itself.
- Side-swapped tests do not show a persistent spawn advantage.
- Players can read the graph from the map and minimap without a text tutorial.
- No unmarked water collision or pathfinding dead-end exists.

### 9.4 Kill criteria

Redesign if the route graph collapses to one forced bridge, if either start has a consistently better access profile, if players cannot interpret the water boundaries, or if alternate routes are so long that they never matter.

---

## 10. Build order

1. Draw the route graph before drawing the coastline.
2. Decide how water is treated by the selected game engine.
3. Build a greybox using simple island polygons and visible crossing objects.
4. Add three route families and one loop.
5. Run connectivity, shortest-path, and side-swap tests.
6. Playtest on a plain background before adding reef art.
7. Revise island scale and route distances.
8. Add coastline, bathymetry, vegetation, and navigation landmarks.
9. Retest the actual collision and movement mask.
10. Lock the map version only after art and route data agree.

The Blizzard mapmaking guidance emphasizes testing blockers, doodad collision, and pathing. These are especially relevant here: a reef detail or decorative island prop must not silently change unit movement. [R2]

---

## 11. Release recommendation

**The Threaded Isles should be the first map that meaningfully challenges route planning.**

It is best used in network-based or territorial strategy systems. It should not be forced into a naval game if VORAVA does not have a naval ruleset, and it should not be the first ROOST field if narrow geography harms flock predictability.

---

## 12. Research references

- [R1] Blizzard Entertainment, [How does Blizzard Make Maps?](https://news.blizzard.com/en-us/article/20984531/how-does-blizzard-make-maps), 18 August 2017. Gameplay intent, repeated testing, art and performance separation.
- [R2] Blizzard Entertainment, [Mastering Mapmaking: Part Two](https://news.blizzard.com/en-us/article/20521249/mastering-mapmaking-part-two), 6 February 2017. Practical competitive map QA for movement blockers, doodads, pathing, and unintended geometry exploits.
- [R3] Luke Perkins, [Terrain Analysis in Real-Time Strategy Games: An Integrated Approach to Choke Point Detection and Region Decomposition](https://ojs.aaai.org/index.php/AIIDE/article/view/12405), AIIDE 2010. Research on region graphs and choke-point analysis in competitive RTS maps.
- [R4] Alberto Uriarte and Santiago Ontañón, [Improving Terrain Analysis and Applications to RTS Game AI](https://doi.org/10.1609/aiide.v12i2.12889), AIIDE 2016. Improved RTS terrain decomposition and chokepoint/pathfinding analysis.
- [R5] Brian Chang, [VALORANT Systems Health Series: Map Diversity](https://playvalorant.com/en-us/news/dev/valorant-systems-health-series-map-diversity/), 30 May 2022. Developer discussion of map-pool variety and deterministic rotation.
- [R6] U.S. Geological Survey, [Geologic Resource Evaluation of Pu‘uhonua O Hōnaunau National Historical Park: Geology and Coastal Landforms](https://pubs.usgs.gov/of/2008/1192/of2008-1192.pdf), 2008. Reference for coastal basalt benches, reef development, beach morphology, and interactions between rock, waves, and sediment.
- [R7] Microsoft, [Xbox Accessibility Guideline 102: Contrast](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/102). Ensure channel depths and route markers remain perceivable.
