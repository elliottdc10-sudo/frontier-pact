# THE BLACK DIVIDE
## Full Map Design & Playability Specification

**Map ID:** VOR-M04-DIVIDE  
**Parent biome:** Basalt Spine  
**Parent atlas region:** Vesper Continent, central mountain system  
**Map role:** Pass management, controlled chokepoints, alternate access and timing  
**Design status:** Proposed map specification; not yet implemented or balance-validated  
**Recommended player format:** Start with 1v1; consider team play after pass parity is validated  
**Core identity:** A long dark ridge divides two broad regions. Three named passes create different ways across the mountain system, each with its own distance, exposure, and strategic value.

> **The Black Divide — A mountain can separate two maps. A pass can make them one.**

---

## 1. Executive design decision

The Black Divide is the map about **contested crossings through a natural barrier**. Its identity is the mountain spine, but the gameplay must come from the choices between passes, approach routes, and rotations.

This map is deliberately more tactical than The Long Wind. It gives players a reason to care about where a crossing sits and how quickly they can reinforce it. It must, however, avoid the common failure where one narrow pass becomes the only route that matters.

The map should have three meaningful passes:

1. **The Low Gate:** the most direct crossing and the obvious early contest.
2. **Needle Cut:** a narrower but useful alternative with a different approach angle.
3. **The Long Shelf:** a broader, longer route that allows a wider rotation and gives the trailing player another option.

No pass should be a simple copy of another. Each should create a different decision. The Low Gate is not “the best pass”; it is the fastest pass with an exposure or access cost. The Long Shelf is not “the safe route”; it is a longer commitment that can be anticipated.

### Primary uses

- Advanced competitive map for chokepoint and rotation decisions.
- Scenario for testing defensive advantage and counter-routes.
- Map for team coordination around multiple crossings.
- TOLL graph map where crossing nodes compete for allocation.
- Terrain-awareness challenge after players understand basic route networks.

### Do not use it for

- First-time onboarding.
- A map with one unavoidable pass.
- A map where high ground silently grants unlisted combat advantages.
- A pure maze of cliff corridors.
- A map where decorative rocks create accidental collision or pathfinding exploits.

---

## 2. Regional story and recognition

### 2.1 Atlas entry

The Black Divide is a long fractured mountain chain that separates two Vesper watersheds. Its dark basalt ridges are visible from the surrounding lowlands, and its passes have been used for travel, exchange, and seasonal movement for generations.

The mountain system is not a perfect wall. It contains lower gaps, broken saddles, ravines, and sloping benches. Different communities historically used different crossings depending on weather, load, and destination.

### 2.2 Historical background

The First Measure surveyors relied on local guides to record the Three Passes. The Open Register standardized the crossing names and published their relative location, but the shared map did not fully preserve the different local access agreements attached to each route.

During the Broken Register, an old route was reclassified as a secondary pass even though nearby communities still used it as a major crossing. The Revision Years reopened the survey and established separate records for the physical pass, the route itself, and the rights or arrangements that governed its use.

### 2.3 Why a contest occurs here

A regional charter needs to decide which crossings should be included in the official inter-basin route record. The contest evaluates access to the Three Passes and whether the survey's route hierarchy accurately reflects how people use the mountain.

The match is a formal pass-survey contest, not an assault on a fortress or a military siege.

### 2.4 Signature landmarks

- **The Black Divide:** the central ridge line.
- **Low Gate:** the broadest low pass and most direct crossing.
- **Needle Cut:** a narrow breach between two steep rock faces.
- **Long Shelf:** a long sloping route along the mountain's lower shoulder.
- **The Slate Markers:** a chain of old stones used to distinguish the three approaches.

Each pass should have a distinctive silhouette and a stable name in the replay UI.

---

## 3. Physical and geological construction

### 3.1 Mountain form

Use a fractured ridge rather than a continuous straight wall. The map should show:

- a long central spine;
- irregular ridge peaks;
- broken saddles and lower passes;
- scree fans at the foot of slopes;
- narrow ravines cut into the sides;
- sparse lichen and weathered stone;
- broader foothill zones on both sides.

### 3.2 Basalt character

The visual geology should feel like resistant volcanic rock shaped by time, not active lava fantasy. Basalt formations can create cliffs, layered surfaces, columnar joints, and resistant ridges. Older lava flows can preserve distinct benches and cliffs as surrounding materials erode. [R6, R7]

For this map, the mountain's dramatic appearance comes from the contrast between dark ridge faces and pale weathered passes. Do not cover the map with glowing magma, smoke, or constant eruptions.

### 3.3 Elevation hierarchy

Use three broad visual levels:

- **Lowlands:** open foothills on either side of the range.
- **Pass level:** saddles and cuts that cross the ridge.
- **High spine:** ridge tops and steep faces that define the barrier.

In the initial ruleset, elevation should be visual unless the engine has explicit elevation rules. If height changes vision, range, movement, or combat, those rules must be separately specified and shown in an overlay.

### 3.4 Pass geometry

The three passes should be physically distinct:

- Low Gate: broad saddle, gentle approaches, direct line through the ridge.
- Needle Cut: narrow breach with a sharp entrance turn; visually narrow but still fully legible.
- Long Shelf: sloping bench that follows the mountain shoulder before descending into the opposite basin.

Avoid making the narrowest pass the fastest and safest. The geometry should produce a trade-off, not an obvious dominant path.

---

## 4. Competitive layout

### 4.1 Overall shape

Use a broad east-west or west-east split. The ridge runs along the center of the board with three staggered crossings. Starts are placed on opposite sides but not directly aligned with the same pass.

A player should have to decide which crossing to contest and whether to rotate toward another. The approaches should not all be visible from one central position if the chosen game includes line-of-sight. If the game has no visibility system, do not add visual concealment as a pseudo-rule.

### 4.2 The three-pass structure

**Low Gate — direct contest**  
The quickest connection. It is broad and easy to understand. It attracts early contest because it offers a short route, but it is not the only way through the range.

**Needle Cut — narrow alternative**  
A narrow, recognizable route. It creates a positional challenge but should not become a one-unit-wide movement trap. The approach must allow players to see who can enter and leave.

**Long Shelf — rotation route**  
The longest route but a meaningful one. It creates lateral movement, allows a player to avoid the direct contest, and helps prevent an early pass loss from locking the match.

### 4.3 Anti-lockout requirements

A chokepoint map needs intentional bottlenecks but should not become a single cut edge that decides the entire match.

Required design rules:
- At least two passes must remain viable from each side.
- Control of one pass cannot remove all access to every major objective.
- The central ridge should have enough lateral space for rotations.
- No single pass should be both fastest, safest, and richest.
- The losing player must have a meaningful alternative after an early pass contest.
- If a pass can be blocked by a player object, the blocking rule and counterplay must be explicit.

### 4.4 Suggested spatial ratios

Initial greybox hypotheses:
- 25–35% of playable space occupied by ridge, steep faces, and non-traversable highland.
- 65–75% in the approaches, pass corridors, and lowland regions.
- Three major crossings.
- At least two routes between each side's starting region and the central contest.
- A meaningful rotation path between the three pass approaches.
- No spawn should be located so close to the Low Gate that it can be occupied before the opponent can make a meaningful response.

The ratios are not final balance targets. Actual map scale, path cost, and game clock determine the acceptable dimensions.

### 4.5 Layout diagram

West foothills:   West start / western objective field  
Ridge:            Needle Cut — Black Divide — Low Gate — Long Shelf  
East foothills:   Eastern objective field / east start  
Lateral system:  broad rotation paths connecting the three pass approaches on both sides

---

## 5. Strategic identity and counterplay

### 5.1 Primary strategic question

**Which pass deserves attention, and when should a player stop fighting over it?**

The map should reward:
- recognizing when the opponent has over-defended the Low Gate;
- switching to a secondary pass;
- threatening more than one approach;
- preserving a rotational option;
- timing a crossing contest rather than endlessly holding one narrow point.

### 5.2 Defender's advantage

A chokepoint naturally compresses approach options. In many strategy games, this can make defense easier. That is useful only when the attacker has a meaningful counter-route or a reason to challenge the pass.

The map should not make defense universally superior. Every pass needs:
- an identifiable approach;
- enough space for counter-positioning;
- at least one alternative route;
- an explicit response to any blocking action;
- no unbreakable visual or collision exploit.

### 5.3 Skill expression

Players should demonstrate skill by reading the map's structure, not by discovering hidden collision corners. Strong players should identify:
- which pass is most likely to be contested;
- which pass becomes valuable after the central fight;
- when a rotation is worth the additional travel;
- how to exploit an opponent who has committed too much to one route.

### 5.4 Failure states

- Low Gate is the only used pass.
- Needle Cut is so narrow that pathfinding is frustrating.
- Long Shelf is too long to ever matter.
- The ridge blocks every route if one pass is lost.
- Players do not understand whether elevation matters.
- One side has a better defensive high-ground position.
- A map-specific structure or rock creates an unattackable position.

---

## 6. Game-engine compatibility

### 6.1 ROOST

The Black Divide is not recommended as a first ROOST field. A continuous shared flock constrained by several narrow passes could become a boundary-driven physics puzzle rather than a readable opponent-prediction game.

If a ROOST version is desired:
- use the ridge as decoration around a broad continuous field;
- do not create untested narrow corridors for flock motion;
- keep placement zones and boundary behavior explicit;
- test the same starting flock states across mirrored passes;
- introduce constrained geometry only if players can predict outcomes.

### 6.2 TOLL

A natural fit. Each pass becomes a route or junction node with a distinct connection pattern. The design should test the value of controlling one pass versus distributing bids across multiple paths.

A pass graph should not contain one unavoidable bridge between the players. If a main pass is intentionally pivotal, other nodes must preserve strategic agency.

### 6.3 Frontier Pact / territorial-network game

A strong fit if the game has movement, supply, and regional control. Passes can become contested territory, but the map must avoid a supply system where one captured node cuts an entire player off without a gradual or readable counterplay path.

### 6.4 Recommended use

- **Ranked 1v1:** high-skill chokepoint and rotation map.
- **2v2:** promising if each team can defend one pass while contesting another; test that it does not become two disconnected duels.
- **FFA:** not ideal initially; multiple players around three passes can produce kingmaking or pass camping.
- **Challenge mode:** map-control puzzle and route-switching scenario.

---

## 7. Art, landmarks, and audio

### 7.1 Visual signature

The Black Divide must be recognized by a dark continuous ridge with three visibly different cuts. Use graphite basalt, cool grey rock, sparse lichen, pale pass surfaces, and long shadows.

The three passes should be distinct by shape, not simply by color:
- Low Gate: broad, open saddle.
- Needle Cut: sharp, narrow notch.
- Long Shelf: extended sloping contour.

### 7.2 Tactical visibility

- Do not let ridge shadows obscure units or objective markers.
- Make cliff edges and traversable slopes explicit.
- If height affects line of sight, provide a dedicated visibility overlay.
- Use consistent marker outlines over both dark rock and pale passes.
- Keep the minimap's ridge line and all three passes obvious.

### 7.3 Audio

- low wind through the ridge;
- restrained stone resonance at pass markers;
- standardized confirmation and warning sounds above ambience;
- no dramatic rumbling that implies a rockslide or dynamic hazard unless the rules actually include one.

### 7.4 Cosmetics

- Black Divide chart frame;
- slate survey insignia;
- Low Gate archival stamp;
- basalt structure finish.

Cosmetic ridges and stone details must not alter pathing or create silhouettes resembling a passable opening.

---

## 8. Onboarding and roster use

This should be one of the later maps in the initial pool. Players should already understand open approaches and route alternatives before facing a deliberate chokepoint contest.

It teaches:
1. chokepoints have strategic value;
2. a direct route can be too expensive to contest;
3. an alternate route is only useful if it remains accessible;
4. controlling a pass and controlling the whole map are different things.

Use it as a dedicated map for advanced map reading and rotations, not as the universal competitive default.

---

## 9. Fairness, playtest, and technical tests

### 9.1 Automated geometry analysis

- detect all narrow passages from the passability mask;
- identify chokepoints and connected regions;
- calculate node and edge connectivity;
- find articulation points and bridge edges;
- measure travel time through all three passes;
- compare access from both starts;
- test whether one blocker can close multiple routes at once;
- run pathfinding through every pass with representative unit sizes.

Research on RTS terrain analysis has shown that algorithmic choke-point detection can closely match human-identified bottlenecks and can reveal additional ones. This makes automated map analysis a useful QA tool, not a replacement for human playtests. [R4]

### 9.2 Human playtest

Run mirror-side tests and record:
- first pass selected;
- time to first contact at each pass;
- frequency of route switching;
- number of matches decided by Low Gate alone;
- frequency of dead-end defense;
- player's ability to describe a counter-route;
- whether defenders feel overpowered;
- whether teams coordinate multiple crossings.

### 9.3 Success criteria

- At least two passes are used in actual competitive play.
- Long Shelf remains strategically credible.
- The Low Gate creates a meaningful contest without becoming mandatory.
- Players can recognize all three passes from normal zoom.
- Each starting side has comparable approach and rotation options.
- No pass can be blocked by an accidental prop/collision exploit.

### 9.4 Kill criteria

Redesign if all players converge on Low Gate, if the map is decided by a single early occupation, if one side has a permanently better defensive setup, or if the two alternative passes do not change decisions.

---

## 10. Build order

1. Draw the ridge and three pass profiles.
2. Build the passability mask.
3. Generate region and choke-point analysis.
4. Create a route graph and side-swapped version.
5. Test pathfinding, collision, and object placement around every pass.
6. Greybox the three approach choices.
7. Playtest without terrain art.
8. Adjust pass widths and rotation routes.
9. Add basalt layers, scree, lichen, and markers.
10. Re-run geometry, visual, and performance checks.

---

## 11. Release recommendation

**The Black Divide should be VORAVA's deliberate chokepoint map.**

Its purpose is to make pass management and rotation matter. It is not meant to create the most restrictive map in the pool; it is meant to test whether a strategically important barrier can remain interesting because players retain multiple ways to respond.

---

## 12. Research references

- [R1] Blizzard Entertainment, [How does Blizzard Make Maps?](https://news.blizzard.com/en-us/article/20984531/how-does-blizzard-make-maps), 18 August 2017. Gameplay-goal-driven layout and iterative playtesting.
- [R2] Blizzard Entertainment, [Mastering Mapmaking: Part Two](https://news.blizzard.com/en-us/article/20521249/mastering-mapmaking-part-two), 6 February 2017. QA for unit pathing, doodad collision, movement blockers, and map exploits.
- [R3] Riot Games, Chris Carney and Salvatore Garrozzo, [The Creation of Split](https://playvalorant.com/en-us/news/dev/the-creation-of-split/), 17 June 2020. A map's geometry can create a distinct experience, but over-powerful central areas and over-connected middles require iteration.
- [R4] Luke Perkins, [Terrain Analysis in Real-Time Strategy Games: An Integrated Approach to Choke Point Detection and Region Decomposition](https://ojs.aaai.org/index.php/AIIDE/article/view/12405), AIIDE 2010. Choke-point detection and connected-region decomposition on RTS maps.
- [R5] Alberto Uriarte and Santiago Ontañón, [Improving Terrain Analysis and Applications to RTS Game AI](https://doi.org/10.1609/aiide.v12i2.12889), AIIDE 2016. Efficient detection of regions and bottlenecks for RTS pathfinding and reasoning.
- [R6] U.S. National Park Service, [Lava Flows](https://www.nps.gov/subjects/volcanoes/lava-flows.htm). Geological characteristics of basalt lava flows, old and young flow surfaces, cliffs, and resistant features.
- [R7] U.S. National Park Service, [Greenstone Lava Flows, Shenandoah National Park](https://www.nps.gov/shen/learn/nature/greenstone.htm). Layered lava-flow benches and cliff forms that create staircase-like topography.
- [R8] Microsoft, [Xbox Accessibility Guideline 102: Contrast](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/102). Contrast requirements for tactical indicators against dark terrain.
