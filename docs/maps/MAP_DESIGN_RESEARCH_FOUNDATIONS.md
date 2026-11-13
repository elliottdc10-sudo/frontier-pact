# VORAVA — Competitive Map Design Research Foundations

**Research type:** Cross-disciplinary synthesis for six competitive strategy-map designs  
**Prepared:** 12 November 2026  
**Purpose:** Turn authoritative game-development practice, RTS map-analysis research, procedural balancing methods, accessibility guidance, and physical geography into testable VORAVA map-design rules.

> **Research conclusion:** A good map is a carefully authored strategic experience. It has a clear job in the map pool, a readable spatial structure, several meaningful decisions, measurable fairness, and a physical identity that remains distinct from its gameplay rules.

## 1. Executive findings

The research points to eight practical rules for VORAVA:

1. **Design for a specific player experience.** Do not start with a biome and then decorate it with random mechanics. Define the kind of decision the map should create.
2. **Greybox before art.** Test map geometry, route timing, objectives, and pathfinding before committing to detailed terrain rendering.
3. **Every map needs a different strategic job.** Diversity comes from spatial structure and decision pressure, not merely from different colors or assets.
4. **Use bottlenecks deliberately and measure them.** Chokepoints can create tactical decisions, but a single unintended critical bottleneck can make a map one-dimensional.
5. **Separate map art from gameplay data.** A river texture is not a path graph; a mountain silhouette is not an elevation rule; a reed patch is not concealment.
6. **Use multiple forms of fairness testing.** Symmetry and route metrics can expose problems, but bots and human playtests are needed to understand how the map actually plays.
7. **Treat readability and performance as gameplay requirements.** Terrain detail, shadows, effects, foliage, map labels, and moving water must not obscure critical information or reduce frame rate.
8. **Use real geographic logic.** Rivers, wetlands, islands, grasslands, and basalt terraces should look as though they formed through understandable physical processes.

## 2. What mapmakers and developers actually do

### 2.1 Blizzard: gameplay goal, iterative testing, design lock, art, performance

Blizzard's published StarCraft II map-development explanation describes a staged workflow:

- A level designer begins with a blank layout and a specific gameplay goal.
- Other designers playtest the initial layout and flag balance or design problems.
- Testing expands to additional groups and Quality Assurance.
- The designer iterates until the layout stabilizes and becomes design-locked.
- Art production happens after the gameplay layout is mostly settled.
- A separate performance pass uses automated metrics and heatmaps.
- The final art pass is allowed to simplify decorative detail if necessary to maintain competitive performance.
- Community maps are selected primarily for gameplay goals and varied map-pool experiences, while creativity and popularity are secondary.

**VORAVA translation:** each of the six map briefs begins with a specific gameplay question, not just an art theme. Build a greybox, test it, lock the layout, then add regional art. Re-test after art integration.

Source: [Blizzard — How does Blizzard Make Maps?](https://news.blizzard.com/en-us/article/20984531/how-does-blizzard-make-maps) (18 August 2017).

### 2.2 Riot: a map needs a target experience, not a gimmick

Riot's account of creating VALORANT's Split explains that the map designers chose a specific geometry-driven experience. Their first central tower position was too powerful and pulled too much combat away from objective sites. They split it into two smaller tower positions, then adjusted the map's central connections because the middle had become too porous and too dominant.

The useful lesson is not to copy Split's structure. It is that the map's identity should emerge from a clear spatial problem, and each greybox iteration should test whether the geometry achieves that intended experience.

**VORAVA translation:** The Black Divide is about pass choice, not simply a mountain with a "high-ground bonus". The Divided Current is about branches that split and rejoin, not simply many rivers. The Threaded Isles is about access networks, not automatically a naval mode.

Source: [Riot — The Creation of Split](https://playvalorant.com/en-us/news/dev/the-creation-of-split/) (17 June 2020).

### 2.3 Map-pool diversity is deliberate

Riot's VALORANT map-diversity article reports that repeated map experiences can feel stale, and describes changing map selection to reduce repeated appearances while protecting queue and match-balance health. The team moved away from pure randomness toward a deterministic selection method designed to minimize map streaks.

The article does not prove VORAVA should use the same exact algorithm. It does support a useful product lesson: map variety should be designed and measured at the pool level, not left entirely to random selection.

**VORAVA translation:** the six maps should have distinct strategic jobs. If VORAVA later adds a map-rotation system, measure diversity and avoid repetitive streaks without harming queue times or fair matchmaking.

Source: [Riot — VALORANT Systems Health Series: Map Diversity](https://playvalorant.com/en-us/news/dev/valorant-systems-health-series-map-diversity/) (30 May 2022).

### 2.4 RTS practitioners: balance is more than mirror symmetry

The Ashes of the Singularity mapmaking journal by a developer describes using recognizable map formulas without making every map homogeneous. It discusses mirrored-but-asymmetric layouts, equivalent starting resource access, avoiding overwhelmingly strong positions, and balancing the mobility and value of regions.

This is a practitioner account rather than a universal standard. Its value is the insistence that a map can preserve fairness while still offering several strategically different choices.

**VORAVA translation:** test mirrored or swapped starts, but do not make every map a flat mirror. Ensure each side has comparable access and opportunity while allowing different-looking terrain and route decisions.

Source: [Ashes of the Singularity — Map Making Considerations](https://www.ashesofthesingularity.com/article/488081/ashes-dev-journal-map-making-considerations) (5 July 2018).

## 3. Terrain topology and route analysis

### 3.1 Chokepoints can be detected and analyzed

Luke Perkins's 2010 AIIDE paper presents an approach to divide RTS terrain into regions connected by chokepoints. It was tested on maps used in international StarCraft competitions and compared algorithmic results with human-identified chokepoints. The paper reports identification of 97% of the chokepoints identified by human participants, along with additional bottlenecks not recognized by those participants.

This is evidence that automated geometry analysis can support map QA. It is not evidence that every detected bottleneck is bad or that the algorithm can judge whether a chokepoint creates fun gameplay.

Source: [Perkins — Terrain Analysis in Real-Time Strategy Games](https://ojs.aaai.org/index.php/AIIDE/article/view/12405) (AIIDE 2010).

### 3.2 Later RTS terrain-analysis work

Uriarte and Ontañón's BWTA2 research improves terrain decomposition and pathfinding tools for RTS maps. The work emphasizes dividing traversable space into regions connected by narrow passages, which can support AI pathfinding and higher-level spatial reasoning. The published abstract reports substantially faster analysis than the earlier BWTA implementation on a collection of StarCraft maps.

**VORAVA translation:** build the passability mask first, then generate regions, corridors, and chokepoint analysis from that mask. Do not manually guess which gaps are strategically important.

Source: [Uriarte & Ontañón — Improving Terrain Analysis and Applications to RTS Game AI](https://doi.org/10.1609/aiide.v12i2.12889) (AIIDE 2016).

### 3.3 Spatial regions must match the decisions

Kevin Dill's Game AI Pro chapter on spatial reasoning discusses the need to represent map space in regions that are meaningful for the decisions the game asks players or AI agents to make. It advises that regions should be coherent in their spatial characteristics and neither so large that reasoning becomes vague nor so small that detail becomes overwhelming. The chapter also emphasizes that spatial abstractions are game-specific.

**VORAVA translation:**
- Long Wind should use a small number of broad approach regions.
- Threaded Isles should use island groups and crossing links.
- Divided Current should use branches and rejoining regions.
- Black Divide should use approach regions and pass corridors.
- Still Mirror should use local wetland corridors and firm-ground patches.
- Copper Steps should use terraces and the links between them.

Source: [Dill — Spatial Reasoning for Strategic Decision Making](http://www.gameaipro.com/GameAIPro2/GameAIPro2_Chapter31_Spatial_Reasoning_for_Strategic_Decision_Making.pdf), Game AI Pro 2.

## 4. Procedural balance and simulation-based tests

A 2025 research paper on simulation-driven balancing of competitive game levels frames map balancing as a procedural content-generation task. Its architecture uses a level generator, balancing agent, and repeated simulation to evaluate whether map changes move toward target outcomes such as equal win rates for equally skilled agents. The work studies tile-based levels in Neural MMO; it is not a ready-made VORAVA map generator and not direct proof for RTS maps.

The key methodological point is that static metrics alone cannot capture every interaction between topology, resources, agent behavior, and game dynamics.

**VORAVA translation:** use path lengths, connectivity, and objective distances as fast filters. Then simulate the map with several agent styles. Finally run human playtests. Treat bot balance as a screening tool, not the final approval gate.

Source: [Simulation-Driven Balancing of Competitive Game Levels with Reinforcement Learning](https://arxiv.org/html/2503.18748v1) (2025 preprint).

## 5. Physical geography: make each landscape plausible

### 5.1 Open steppe

The Long Wind should be an open interior grassland, but not a featureless plane. Dry and semi-arid landscapes are shaped by wind, water, and erosion. Even arid areas can have episodic runoff, washes, fans, and low drainage features.

Source: [U.S. National Park Service — Arid and Semi-arid Region Landforms](https://www.nps.gov/subjects/geology/arid-landforms.htm).

### 5.2 Island shelves and coasts

The Threaded Isles should use coherent shallow shelves, reef formations, channels, and coastline exposure. USGS coastal geology material documents how basalt bench elevation, slope, wave exposure, and sediment availability influence beach and reef-related morphology.

Source: [USGS — Geologic Resource Evaluation of Pu‘uhonua O Hōnaunau National Historical Park: Geology and Coastal Landforms](https://pubs.usgs.gov/of/2008/1192/of2008-1192.pdf) (2008).

### 5.3 River deltas

The Divided Current should be a real drainage system: a trunk river enters a lower basin, divides into distributaries, and deposits sediment near a standing body of water. The exact delta form depends on the balance of river, wave, tidal, and sediment processes. Not all deltas are neat symmetrical fans.

Sources:
- [NPS — River Systems and Fluvial Landforms](https://www.nps.gov/subjects/geology/fluvial-landforms.htm).
- [Geological Society — Fluvial Processes and Landforms](https://www.lyellcollection.org/doi/full/10.1144/M58-2021-18) (2022).
- [Bhattacharya — Deltas](https://doi.org/10.2110/pec.06.84.0237) (2006).

### 5.4 Wetlands and fens

The Still Mirror should be a fen, not a generic swamp. The US EPA describes fens as peat-forming wetlands that receive water and nutrients from sources beyond precipitation, commonly groundwater and drainage from surrounding mineral soils. They are generally less acidic and more nutrient-rich than bogs, and can support grasses, sedges, rushes, and patterned vegetation ridges.

Sources:
- [US EPA — Classification and Types of Wetlands](https://www.epa.gov/wetlands/classification-and-types-wetlands) (9 April 2015).
- [Canadian Wetland Classification System](https://open-science.canada.ca/handle/123456789/1508) (1997).

### 5.5 Basalt and stepped terrain

The Copper Steps should use old, layered basalt. NPS material documents ancient lava-flow layers that preserve flat benches and cliffs and create staircase-like topography. It also explains how older lava surfaces weather and retain some volcanic forms.

Sources:
- [NPS — Greenstone Lava Flows, Shenandoah National Park](https://www.nps.gov/shen/learn/nature/greenstone.htm).
- [NPS — Lava Flows](https://www.nps.gov/subjects/volcanoes/lava-flows.htm).

## 6. Competitive readability and accessibility

### 6.1 Contrast and configurable presentation

Microsoft's Xbox Accessibility Guideline 102 focuses on sufficient contrast between visual elements and their backgrounds and supports configurable contrast for players with low vision or color-vision deficiencies.

**VORAVA translation:** every critical map distinction needs a high-contrast mode and at least one redundant channel such as outline, shape, icon, texture, or label. Do not rely on environmental hue alone.

Source: [Microsoft — Xbox Accessibility Guideline 102: Contrast](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/102).

### 6.2 Motion and visual noise

Microsoft's Xbox Accessibility Guideline 117 recommends the ability to pause or stop content that scrolls, blinks, auto-updates, or moves on screen, and to customize related visual settings.

**VORAVA translation:** flowing water, blowing grass, reflections, particles, and moving ambient decoration must be reducible or disableable. Never place required game state only in moving scenery.

Source: [Microsoft — Xbox Accessibility Guideline 117: Visual Motion](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/117).

### 6.3 Competitive clarity and cosmetics

Riot's clarity article explains the importance of quickly identifying units, abilities, and attacks, and discusses silhouette, hitbox, color, effects, and skins. This is relevant to VORAVA's cosmetic and environmental production.

**VORAVA translation:** a map's environmental art must never make units, objectives, ownership, or route data harder to perceive. Terrain cosmetics cannot introduce competitive advantage or disguise information.

Source: [Riot — Clarity in League](https://www.leagueoflegends.com/en-us/news/dev/clarity-in-league/) (12 March 2021).

## 7. Research-derived shared test framework

The following measures are proposed as VORAVA engineering and playtest metrics. They are not universal scientific laws.

### Geometry and access

- shortest path from every start to each important objective;
- time to first meaningful contact;
- number of alternative paths to each strategic region;
- edge-disjoint paths and node-disjoint paths;
- articulation points and bridge edges;
- region connectivity after one crossing is lost;
- passable area by terrain type;
- unit footprint clearance at every route;
- visibility of each critical objective from relevant approach regions, if the game has line-of-sight.

### Fairness

- side-swapped and mirrored win rates;
- objective-access differences;
- access to equivalent resource or value clusters;
- travel-time differences;
- first-contact advantage;
- defensive efficiency by start side;
- frequency of early lockouts;
- map performance by strategy or agent archetype.

### Variety and learning

- percentage of games using each route family;
- percentage of matches decided by one landmark;
- frequency of route switching;
- new-player comprehension errors;
- time to identify the map's central strategic question;
- ability to explain the decisive moment after a match;
- repeat-match willingness and whether the same opening dominates.

### Visual quality

- marker recognition at minimum supported zoom;
- grayscale and color-vision simulation;
- contrast over every terrain family;
- path and objective reading with effects disabled;
- performance and frame-time heatmaps;
- reduced-motion mode verification;
- minimap structure recognition.

## 8. How to interpret the research

Evidence strength varies:

| Source type | What it is useful for | What it cannot prove |
|---|---|---|
| Official developer postmortems | Real production workflow and observed design trade-offs | That identical choices will work in VORAVA |
| Academic RTS terrain-analysis papers | Detecting regions, bottlenecks, and pathfinding structure | Whether a map is fun or balanced for human players |
| Procedural level-balancing research | Simulation-based evaluation and automated search methods | A ready-made balancing system for VORAVA |
| Government geography sources | Physical plausibility of rivers, wetlands, basalt, and dry landscapes | Exact alien-planet worldbuilding |
| Accessibility guidelines | Practical visual and motion requirements | Full accessibility certification |
| Practitioner journals and mapmaking reports | Concrete design heuristics and failure modes | Universal numeric targets across different game engines |

The exact game rules and movement model remain unresolved. Therefore, every map's numerical layout targets must be tested under the selected engine, player count, and actual unit scale.

## 9. Research bibliography

1. Blizzard Entertainment, [How does Blizzard Make Maps?](https://news.blizzard.com/en-us/article/20984531/how-does-blizzard-make-maps), 18 August 2017.
2. Blizzard Entertainment, [Mastering Mapmaking: Part Two](https://news.blizzard.com/en-us/article/20521249/mastering-mapmaking-part-two), 6 February 2017.
3. Chris Carney and Salvatore Garrozzo, [The Creation of Split](https://playvalorant.com/en-us/news/dev/the-creation-of-split/), 17 June 2020.
4. Brian Chang, [VALORANT Systems Health Series: Map Diversity](https://playvalorant.com/en-us/news/dev/valorant-systems-health-series-map-diversity/), 30 May 2022.
5. GGTheMachine, [Ashes Dev Journal: Map Making Considerations](https://www.ashesofthesingularity.com/article/488081/ashes-dev-journal-map-making-considerations), 5 July 2018.
6. Luke Perkins, [Terrain Analysis in Real-Time Strategy Games: An Integrated Approach to Choke Point Detection and Region Decomposition](https://ojs.aaai.org/index.php/AIIDE/article/view/12405), AIIDE 2010.
7. Alberto Uriarte and Santiago Ontañón, [Improving Terrain Analysis and Applications to RTS Game AI](https://doi.org/10.1609/aiide.v12i2.12889), AIIDE 2016.
8. Kevin Dill, [Spatial Reasoning for Strategic Decision Making](http://www.gameaipro.com/GameAIPro2/GameAIPro2_Chapter31_Spatial_Reasoning_for_Strategic_Decision_Making.pdf), Game AI Pro 2.
9. [Simulation-Driven Balancing of Competitive Game Levels with Reinforcement Learning](https://arxiv.org/html/2503.18748v1), 2025 preprint.
10. U.S. National Park Service, [Arid and Semi-arid Region Landforms](https://www.nps.gov/subjects/geology/arid-landforms.htm).
11. U.S. Geological Survey, [Geologic Resource Evaluation of Pu‘uhonua O Hōnaunau National Historical Park: Geology and Coastal Landforms](https://pubs.usgs.gov/of/2008/1192/of2008-1192.pdf), 2008.
12. U.S. National Park Service, [River Systems and Fluvial Landforms](https://www.nps.gov/subjects/geology/fluvial-landforms.htm).
13. Geological Society, [Fluvial Processes and Landforms](https://www.lyellcollection.org/doi/full/10.1144/M58-2021-18), 2022.
14. Janok P. Bhattacharya, [Deltas](https://doi.org/10.2110/pec.06.84.0237), 2006.
15. U.S. Environmental Protection Agency, [Classification and Types of Wetlands](https://www.epa.gov/wetlands/classification-and-types-wetlands), 9 April 2015.
16. National Wetlands Working Group, [The Canadian Wetland Classification System](https://open-science.canada.ca/handle/123456789/1508), 1997.
17. U.S. National Park Service, [Greenstone Lava Flows, Shenandoah National Park](https://www.nps.gov/shen/learn/nature/greenstone.htm).
18. U.S. National Park Service, [Lava Flows](https://www.nps.gov/subjects/volcanoes/lava-flows.htm).
19. Microsoft, [Xbox Accessibility Guideline 102: Contrast](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/102).
20. Microsoft, [Xbox Accessibility Guideline 117: Visual Motion](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/117).
21. Riot Games, [Clarity in League](https://www.leagueoflegends.com/en-us/news/dev/clarity-in-league/), 12 March 2021.
