# THE DIVIDED CURRENT
## Full Map Design & Playability Specification

**Map ID:** VOR-M03-DELTA  
**Parent biome:** Siltwake Delta  
**Parent atlas region:** Vesper Continent, lower river basin  
**Map role:** Branching-route strategy, route redundancy, contested confluence  
**Design status:** Proposed map specification; not yet implemented or balance-validated  
**Recommended player format:** Begin with 1v1; later test team games and larger network contests  
**Core identity:** A river approaches the coast and divides into distributaries around sediment islands. The strategic challenge is to choose among branches, preserve more than one route, and avoid being trapped by an apparently important junction.

> **The Divided Current — A river can split without losing its way. A player can do the same.**

---

## 1. Executive design decision

The Divided Current is the map about **branching choices and route redundancy**. It is not just a map with lots of blue lines. It should make players compare several paths that lead to related goals, choose where to invest, and preserve an alternate route when the opponent pressures one branch.

Its map identity is the branching delta. Its gameplay identity is the tension between concentrating on one channel and keeping several approaches available.

The main design risk is excessive complexity. A river delta can become a maze that looks interesting but is hard to read. The map must therefore distinguish clearly between:

- the main trunk river;
- distributary channels;
- secondary or abandoned channels;
- sediment islands and floodplain;
- stable ground and wetland;
- map edges and non-playable water.

These distinctions must be visible at match zoom and encoded in structured gameplay data. The game must never infer movement from a decorative water texture.

### Primary uses

1. Advanced route-planning map after The Threaded Isles.
2. Main test map for branching and network allocation.
3. TOLL prototype map for competing node and edge value.
4. Team strategy map where teammates can pressure separate branches while maintaining a shared route.
5. A later fixed Siltturn variant with a different distributary layout.

### Do not use it for

- The first tutorial match.
- Testing only visual art.
- A ruleset with no meaningful route or regional interaction.
- A map where every river branch is a separate chokepoint.
- A map where the best route is discoverable only by memorizing tiny water gaps.

---

## 2. Place, story, and reason for recognition

### 2.1 Atlas entry

The Divided Current occupies the lower basin of a major Vesper river system. After descending from the highlands, the river enters a broad lowland and separates around sediment islands, reed beds, and older floodplain surfaces before reaching the coast.

Local communities know the delta through seasonal channels and named islands. Their route knowledge is based not only on which channel is deepest, but also on its banks, sediment, vegetation, and the way different branches connect.

### 2.2 The Broken Register

The Divided Current is one of the clearest places where the Broken Register became a public issue.

Early shared charts marked several distributaries as stable boundaries. Local records described some of them as seasonal or as channels that had shifted over many years. During a major Siltturn, water and sediment patterns changed enough to expose the limits of a single permanent line.

Some survey groups argued that the Open Register had created false certainty. Others argued that local records did not agree with one another. The Revision Years did not settle the issue by declaring one tradition correct; instead, the region became a test case for recording multiple channel histories with clear dates and confidence.

### 2.3 Why a contest occurs here

The current contest concerns the **Threefold Confluence**, where the main trunk divides into three major distributaries. The survey question is which linked route system should be recognized as the primary passage network for this edition of the regional register.

The contest can be framed as a route charter or shared-access survey. Players compete to establish the most credible connected map, not to drain or destroy the delta.

### 2.4 Signature landmarks

- **Threefold Confluence:** the main split into the three principal distributaries.
- **Silt Crown:** a large sediment island with a distinctive fan-shaped shoreline.
- **The Old Channel:** a curved, partly abandoned channel preserved in the vegetation pattern.
- **Reedhook Reach:** a narrow, reed-lined distributary.
- **Floodmark Stones:** old markers recording previous channel levels and survey dates.

The landmark naming should remain stable across map editions. The channel geometry can vary by edition, but the history and name of each region should remain documented.

---

## 3. Physical geography and ecological logic

### 3.1 Delta formation

A delta forms where a river enters a standing body of water and deposits sediment faster than waves, tides, and currents redistribute it. Delta shape depends on river discharge, sediment supply, water depth, coastal processes, vegetation, and basin geometry. Not every delta has the same shape; river-, wave-, and tide-influenced systems create different patterns. [R6]

For VORAVA, the Divided Current should be a mixed-process delta with a dominant river system, tidal influence at the coast, and stable vegetated islands in some distributaries.

### 3.2 Channel structure

The map should include:

- one main trunk channel entering from the highland-facing edge;
- three principal distributaries that branch toward the coast;
- one or two secondary channels that connect or rejoin the main network;
- sediment bars and islands within the delta;
- floodplain and reed-bed areas;
- a few older, less active channels that remain visible as ecological features.

Do not draw every branch as an equally large blue river. Main channels should be visibly wider than secondary channels. Smaller branches can be shallow or partially vegetated.

### 3.3 Ecological hierarchy

The map's vegetation should follow water and sediment:
- reed beds near slower shallow channels;
- firmer, vegetated islands where sediment has stabilized;
- floodplain patches near the active river;
- wetland pools in shallow depressions;
- sparse higher ground along older natural levees or terrace remnants.

The National Park Service's fluvial-landform overview describes watersheds as a trunk river with tributaries and explains how rivers erode, transport, and deposit sediment to form floodplains, levees, bars, and other features. Use this system logic when constructing the map's drainage rather than scattering water for decoration. [R6]

### 3.4 Avoid

- Random river spaghetti.
- Tributaries that begin and end without a geographic explanation.
- Identical channels that differ only in color.
- A river system with no relation to the surrounding elevations.
- A single tree-shaped route graph that disconnects large sections when one junction changes hands.

---

## 4. Competitive layout and route graph

### 4.1 Main composition

Use a broad fan-shaped lowland. The upper map edge receives the main river; the lower edge faces the estuary/coast. The three principal distributaries create north, central, and south route families.

The major strategic landforms are:
- a northern sediment island chain;
- a central stable island around the Threefold Confluence;
- a southern levee and reed-bed corridor;
- two downstream regions where routes can rejoin or change branches.

### 4.2 The essential graph property

The delta must branch, but it must not be a pure tree.

A pure branching tree can make every split a single point of failure. Instead, include rejoining channels and cross-connections so players can change branches.

The first greybox should satisfy:
- at least three distinct route families;
- at least two cross-links between route families;
- at least one alternative to the central confluence;
- no single ordinary junction whose loss disconnects all meaningful objectives;
- a visible difference between the shortest route and the most flexible route.

This is not a requirement for every channel to connect to every other channel. It is a requirement that one lost junction does not remove all meaningful counterplay.

### 4.3 Proposed major areas

**North Branch — Reedhook Reach**  
A clear, comparatively direct channel route with reed margins. It should be attractive for fast access but exposed to contest.

**Central Branch — Threefold Confluence**  
The most recognizable landmark and a natural meeting point. It should be strategically important but not automatically the highest-value region.

**South Branch — Silt Crown**  
A longer route through broader sediment islands. It can be a credible alternative with different access and timing.

**Cross-Channel Link — Old Channel**  
A connecting route between the north and central branches. Its purpose is to prevent the map becoming three isolated lanes.

**Lower Rejoin — Estuary Gate**  
A downstream area where branches approach the same coastal region. It should create a second point of interaction after the initial split.

### 4.4 Relative layout diagram

Upper basin:             Main trunk river enters  
First split:             North / Central / South distributaries  
Middle region:            sediment islands and cross-channel links  
Lower region:             branches rejoin near the estuary  
Coastal edge:             visible basin boundary and shallow shelf

This is a conceptual structure, not a final coordinate layout.

### 4.5 Suggested complexity budget

For the first version:
- 3 primary routes.
- 2 cross-links.
- 5–7 major named strategic areas, depending on the core game.
- A small number of decorative secondary channels.
- One clear central landmark, not several competing centers.

This gives the map enough topology to create choices without requiring a player to trace twenty channels.

---

## 5. Strategic identity

### 5.1 Primary tension

**Should the player control one branch deeply or maintain access to several branches?**

The most interesting play should come from decisions such as:
- contest the confluence or bypass it;
- spend resources on one direct branch or distribute effort across two;
- allow the opponent to take a local junction in order to keep a second route open;
- use a cross-link to change pressure after a central contest;
- predict which branch the opponent considers most valuable.

### 5.2 Why it differs from The Threaded Isles

The Threaded Isles asks the player to choose among separated island crossings. The Divided Current asks the player to navigate a branching system with multiple routes that split and rejoin.

The distinction matters:
- Isles emphasizes access between discrete landmasses.
- Delta emphasizes route choice within one connected lowland network.
- Isles needs explicit water-crossing rules.
- Delta needs clear channel, island, and firm-ground connectivity.

Do not let both maps become the same network graph with different background textures.

### 5.3 Counterplay

Every major branch must have a counter:
- A direct branch can be bypassed.
- A central junction can be approached from more than one route.
- A branch that is lost must not eliminate all access to the lower map.
- The opponent cannot claim every rejoining point with one early investment.
- The most flexible route should require a real trade-off and not be strictly better.

### 5.4 Failure states

- Players cannot read which channels connect.
- One branch dominates because it is shorter and has equal or higher rewards.
- The central island decides the match automatically.
- River branches form a maze with no meaningful landmarks.
- The map's gameplay graph is very different from the visual river pattern.
- One early capture splits the remaining map into disconnected, unplayable regions.

---

## 6. Adaptation to candidate game engines

### 6.1 ROOST

This is not an early ROOST arena. Narrow distributaries and islands may fragment the flock or make simulation outcomes overly sensitive to boundaries.

If adapted:
- start with one broad continuous flock field;
- use distributary geometry as visual framing, not physical barriers;
- keep token influence fully visible;
- avoid hidden current forces or channel suction;
- only introduce a constrained channel after separate physics tests show players can predict and control it.

### 6.2 TOLL

This is a strong TOLL candidate. The distributaries translate into route branches, junctions, and alternate connections. The important design task is choosing the value of nodes across a branching network.

Do not make every channel branch a bid node. Put nodes at meaningful junctions, islands, and rejoin points. The topology should generate allocation choices rather than a long list of identical auctions.

### 6.3 Frontier Pact / territorial-network game

This map is a natural supply-network environment. It supports route disruption, alternative supply lines, and contested crossings. However, route ownership must remain recoverable. If one player can sever the entire delta with a single action, the map may create excessive snowball pressure.

### 6.4 Recommended use

- **Ranked 1v1:** advanced map for branch decisions.
- **2v2:** promising if teammates can coordinate separate branches while retaining cross-support.
- **FFA:** only after objective spacing and regional access are proven.
- **Challenge mode:** route-selection and network-repair scenario.
- **Siltturn edition:** fixed map variant with changed distributary data, separate version ID, and fresh balance results.

---

## 7. Art direction and environmental identity

### 7.1 Visual signature

The Divided Current should be one of VORAVA's richest water maps, but the tactical board must remain clear.

Use:
- braided blue-green channels;
- pale sediment fans;
- warm ochre and grey silt;
- broad reed beds;
- irregular stable islands;
- visible waterline marks;
- old survey stakes and flood records.

Different channel classes should be differentiated by width, edge geometry, and labels—not just color.

### 7.2 Map thumbnail

The map should read as a fan-shaped river system that splits into several distributaries. At thumbnail scale, it must not resemble The Threaded Isles. Its key shape is a large trunk that branches through a continuous lowland.

### 7.3 Sound

- soft flowing-water ambience, low in the mix;
- reed movement in the wind;
- muted stone resonances at named survey markers;
- no loud looping water noise that masks tactical audio.

### 7.4 Environmental effects

Use subtle water animation in non-critical edges only. Critical route edges should be static or have a clear, predictable animation. Do not use animated flow direction to imply passability if the rules do not support it.

---

## 8. Tutorial and map-pool function

This should be the third map in the recommended introductory progression:

1. Long Wind: clear open choices.
2. Threaded Isles: multiple connections between separated landmasses.
3. Divided Current: branching and rejoining routes.

The player should already understand that route alternatives matter before being asked to navigate a multi-branch network.

It is a good map for teaching:
- network redundancy;
- bypassing a contested junction;
- distributing investment;
- reading a map graph;
- evaluating whether a short route is fragile.

---

## 9. Fairness, telemetry, and playtest plan

### 9.1 Automated checks

- Build a route graph independent of the rendered map.
- Check connectivity from every start to every key region.
- Compute articulation points and bridge edges.
- Count edge-disjoint routes to major objectives.
- Compare path lengths from mirrored starting positions.
- Measure the value and access of each branch.
- Simulate player strategies that concentrate, split, and bypass.
- Test that all objective symbols remain legible over water and vegetation.

### 9.2 Human tests

Ask players to draw or explain the major route structure after one match. If they cannot describe the three main branches and at least one cross-link, the map is too complex or visually unclear.

Measure:
- branch utilization;
- how often players bypass the central confluence;
- route switching after a contested junction is lost;
- first meaningful contest time;
- number of dead-end investments;
- time spent confused about channel connectivity.

### 9.3 Success criteria

- Players can identify three main branches at a glance.
- Players use at least two route families in a meaningful share of games.
- The central confluence attracts contest but does not dominate all outcomes.
- Losing one junction still leaves another viable route.
- Different branches produce distinct trade-offs rather than cosmetic variety.
- The visual channel graph matches the actual gameplay connection graph.

### 9.4 Kill criteria

Redesign if the map is consistently described as a maze, if one branch is always superior, if the graph contains unintentional articulation points, or if players cannot explain why a route was open or closed.

---

## 10. Build order

1. Draw the river watershed and lowland shape.
2. Define three primary distributaries and two cross-links.
3. Build the playable route graph separately.
4. Compute connectivity and bottlenecks.
5. Greybox the islands and channels with high-contrast colors.
6. Test path selection and branch value.
7. Tune node/objective values only after topology is sound.
8. Add sediment fans, reeds, and old channel traces.
9. Ensure decorative channels do not alter traversal.
10. Run final minimap, zoom, accessibility, and performance tests.

The physical river model should follow watershed logic. The National Park Service describes the watershed as a trunk river and tributaries separated by drainage divides, with the lower basin becoming a depositional environment. Delta morphology is controlled by interacting river, wave, and tidal processes, so the map's channels should not be arbitrary blue branches. [R6, R7]

---

## 11. Release recommendation

**The Divided Current should be VORAVA's definitive branching-network map.**

It earns its place by creating a different strategic problem from The Threaded Isles: the player is managing a system of branches and rejoining channels, not just moving across islands. It is an advanced map and should be balanced only after The Long Wind and The Threaded Isles establish the basic route model.

---

## 12. Research references

- [R1] U.S. National Park Service, [River Systems and Fluvial Landforms](https://www.nps.gov/subjects/geology/fluvial-landforms.htm). Watershed, channel, floodplain, and sediment-deposition principles.
- [R2] Geological Society, [Fluvial processes and landforms](https://www.lyellcollection.org/doi/full/10.1144/M58-2021-18), 2022. Discussion of braided, meandering, anastomosing, and delta channel systems.
- [R3] Janok P. Bhattacharya, [Deltas](https://doi.org/10.2110/pec.06.84.0237), 2006. Delta form and the interaction of river, tide, wave, sediment, and basin geometry.
- [R4] Luke Perkins, [Terrain Analysis in Real-Time Strategy Games: An Integrated Approach to Choke Point Detection and Region Decomposition](https://ojs.aaai.org/index.php/AIIDE/article/view/12405), AIIDE 2010. Chokepoint and region-graph analysis for RTS maps.
- [R5] Alberto Uriarte and Santiago Ontañón, [Improving Terrain Analysis and Applications to RTS Game AI](https://doi.org/10.1609/aiide.v12i2.12889), AIIDE 2016. Terrain region decomposition and pathfinding analysis.
- [R6] U.S. National Park Service, [River Systems and Fluvial Landforms](https://www.nps.gov/subjects/geology/fluvial-landforms.htm). Authoritative reference for watershed and floodplain landform relationships.
- [R7] U.S. Environmental Protection Agency, [Classification and Types of Wetlands](https://www.epa.gov/wetlands/classification-and-types-wetlands). Reference for wetland water sources and ecology near delta margins.
- [R8] Blizzard Entertainment, [How does Blizzard Make Maps?](https://news.blizzard.com/en-us/article/20984531/how-does-blizzard-make-maps), 18 August 2017. Iterative competitive map development and gameplay-first selection.
