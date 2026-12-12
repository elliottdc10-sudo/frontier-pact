# VORAVA — Planetary Atlas & World Systems Research Dossier

**Prepared:** 13 November 2026  
**Document type:** Master planetary design dossier, physical-geography model, regional atlas, ecology, environmental systems, and worldbuilding research  
**Status:** Extensive working proposal built from existing VORAVA canon; not every proposed parameter is approved or scientifically simulated  
**Scope:** The whole planet of Vorava, with special attention to the two existing macro-regions, the fourteen named atlas identities, and the six flagship competitive maps

> **Core premise:** Vorava is one coherent, living planet. Its continents, mountain systems, rivers, oceans, climate, ecosystems, resources, settlements, and natural events must explain one another. Every map is a window into that larger world, not an isolated fantasy arena.

## Executive summary

VORAVA's world identity is an illustrated planetary atlas that has become a competitive living world. Players should be able to understand where they are on the planet, why a region looks the way it does, what makes its land valuable, and how its geography creates opportunities and risks.

The current repository already establishes a substantial foundation:

- Two macro-regions: **The Vesper Continent** and **The Shattered Crown**.
- A broad **archipelagic belt** linking the continental and volcanic-island geographies.
- Fourteen proposed named regional identities, each with its own physical and cultural character.
- Six flagship competitive maps: **The Long Wind**, **The Threaded Isles**, **The Divided Current**, **The Black Divide**, **The Still Mirror**, and **The Copper Steps**.
- Two moons, **Tavren** and **Ilyth**, and a recurring coastal and river-change period known as **the Siltturn**.
- A shared history of mapmaking: **First Measure**, **Open Register**, **Broken Register**, and the current **Revision Years**.

This dossier preserves those elements and fills in the planetary system that makes them fit together. It does not silently turn visual geography into unapproved gameplay rules.

### The central geographical story

The Vesper Continent is a large, connected landmass with a recognizable mountain-and-river skeleton. Its highlands feed rivers that cross interior basins and reach broad coastal lowlands. Mountain rain shadows create dry interiors. Groundwater and low gradients support fens and marshes. Old volcanic provinces and uplifted sedimentary rocks create mineral-bearing uplands, mesas, and terraces.

The Shattered Crown is a fractured volcanic archipelago built along an ancient oceanic subduction system. Its dominant island mass, satellite islands, caldera rims, reefs, shelves, and deep channels form a recognizable planetary silhouette. The archipelagic belt between the Crown and the Vesper coast provides a middle geography of island chains, shoals, passages, and navigational knowledge.

The six flagship maps are not six unrelated biomes. They represent six different spatial situations within this planetary system:

1. **The Long Wind:** an open, semi-arid interior steppe where wind and long sightlines shape the landscape.
2. **The Threaded Isles:** a chain of low islands and reefs whose value depends on crossings and shelf geometry.
3. **The Divided Current:** a river-fed coastal delta whose trunk divides into distributaries and sediment islands.
4. **The Black Divide:** a fractured basalt mountain spine with multiple passes between watersheds.
5. **The Still Mirror:** a groundwater-fed fen with pools, sedge ridges, hummocks, and shallow channels.
6. **The Copper Steps:** an ancient volcanic escarpment with layered basalt benches, old lava-flow terraces, and copper-bearing seams.

The design objective is not to make the planet maximally exotic by adding arbitrary phenomena. It is to make every unusual thing feel as though it belongs there.

---

# PART I — CANON, EVIDENCE, AND DESIGN CONTROL

## 1. How to read this dossier

The dossier separates inherited world details from new proposals. This matters because a beautifully written idea can easily become an accidental rule or contradiction when it is copied into code.

| Status | Meaning | How to use it |
|---|---|---|
| **Existing canon** | Already recorded in the VORAVA repository | Preserve unless the project explicitly revises it |
| **Existing atlas proposal** | A named region, landmark, or story already appears in the world/map bible | Treat as current creative direction, not proof of implementation |
| **Dossier proposal** | New geography, astronomy, ecology, or history proposed here to connect the existing pieces | May be revised after review |
| **Scientific analogue** | A real physical process used to ground a fictional feature | Borrow the mechanism, not necessarily Earth's exact values |
| **Gameplay hypothesis** | A possible strategic consequence of the geography | Do not implement until the rules are defined and tested |
| **Open decision** | A missing value or relationship that requires a later choice | Keep visible; do not fill silently |

### 1.1 The six maps and fourteen atlas identities are different levels

The six named maps are the initial flagship competitive map set. They are not the only places on Vorava.

The world bible separately proposes fourteen regional atlas identities:

- Glasswater Shelf — The Pale Census
- Vesper Shoals — The Threaded Isles
- Siltwake Delta — The Divided Current
- Deepwater Rift — The Blue Cut
- Mosswake Canopy — The Green Vault
- Mirrorfen — The Still Mirror
- Reedglass Marsh — The Reedglass Reach
- Windcut Steppe — The Long Wind
- Saltwind Basin — The Whitepan
- Redglass Barrens — The Rusted Index
- Emberfold Escarpment — The Copper Steps
- Basalt Spine — The Black Divide
- Bluefall Highlands — The Headwater Crown
- Shardstone Uplands — The Broken Table

The six flagship maps are a subset of those fourteen. The remaining eight expand the planetary atlas and can become later maps, subregions, campaign locations, or atlas destinations.

### 1.2 Existing repository references

This dossier is a companion to, not a replacement for:

- [World, Atlas, and Map Playability Bible](VORAVA_WORLD_AND_MAP_PLAYABILITY_BIBLE.md)
- [Theme Bible](VORAVA_THEME_BIBLE.md)
- [Six-Map Design Library](maps/README.md)
- [VORAVA Core Vision](VORAVA_CORE_VISION.md)
- [Competitive Gameplay Redesign](COMPETITIVE_GAMEPLAY_REDESIGN.md)
- [Gameplay Decision Log](GAMEPLAY_DECISION_LOG.md)

The world bible remains the detailed source for existing regional names, story background, and map-specific design constraints. This dossier adds the planetary explanation that connects those descriptions.

## 2. The design law of geographic causality

Every major feature should have an intelligible cause.

- Mountains influence rain, rivers, erosion, and routes.
- Rivers begin in high ground, collect tributaries, transport sediment, and widen downstream.
- Deltas form where river sediment is deposited faster than waves, tides, and currents remove or redistribute it.
- Salt flats occur in closed or poorly drained basins where water evaporates and dissolved minerals accumulate.
- Fens require a persistent water source, often including groundwater or mineral-soil drainage; they are not just generic swamps.
- Island arcs follow volcanic and tectonic histories; reefs and shoals follow shelf depth, geology, and marine ecology.
- Basalt terraces require ancient lava flows and differential erosion; they are not active lava rivers frozen into stairs.
- Karst plateaus require soluble carbonate rocks and groundwater dissolution.
- Drylands arise from combinations of latitude, descending air, continentality, ocean currents, and rain shadows.

The world should not be generated by scattering biome textures randomly. The renderer can create variation, but the underlying geography must remain causally coherent.

---

# PART II — THE PLANET ITSELF

## 3. Proposed planetary specification

The existing world bible establishes a rocky, inhabited planet with substantial oceans, two major continental geographies, a broad archipelagic belt, long river systems, mountain ranges, wetlands, grasslands, dry basins, and volcanic provinces. It does not yet lock a numerical planetary specification.

The table below is a **provisional physical model** designed to make those existing features plausible. Values are chosen to keep Vorava broadly Earth-like in gravity, day length, liquid-water climate, and surface ecology while leaving room for a distinctive planetary identity.

| Parameter | Proposed baseline | Why it fits the setting | Status |
|---|---:|---|---|
| Planet type | Rocky terrestrial planet | Supports continental crust, oceans, mountains, and a solid surface | Proposal |
| Mean radius | About 0.98 Earth radii, roughly 6,240 km | Similar scale to Earth without requiring unusual surface physics | Proposal |
| Mass | About 0.94 Earth masses | Compatible with the proposed radius and near-Earth gravity | Proposal |
| Surface gravity | About 0.98 g | Keeps movement, geology, and atmospheric retention broadly familiar | Derived proposal |
| Mean density | Near Earth's mean density | Consistent with a mostly rocky planet with a substantial metallic core | Derived proposal |
| Equatorial circumference | About 39,200 km | Follows from the proposed radius | Derived proposal |
| Rotation period | About 24 hours 20 minutes | Supports familiar day/night cycles and large-scale atmospheric circulation | Proposal |
| Axial tilt | About 23.5 degrees | Gives clear but moderate seasons | Proposal |
| Orbital eccentricity | Low, around 0.02–0.03 | Avoids extreme seasonal distance changes | Proposal |
| Year | 360 local days | A clean calendar that is close to an Earth-length year with the proposed day | Proposal |
| Host star | Quiet, mature G-type main-sequence star | Provides broadly sun-like visible light and a long-lived stable energy source | Proposal |
| Mean stellar flux | Near Earth's received solar energy | Supports long-term surface liquid water under a suitable atmosphere | Proposal |
| Land / ocean | About 32% land and 68% ocean | Keeps the world ocean-dominant while allowing two major continental geographies | Proposal |
| Surface pressure | Around 1.0–1.05 bar | Supports liquid surface water and a familiar atmospheric scale | Proposal |
| Global mean surface temperature | Roughly 13–15°C | Produces a broad range of temperate, tropical, dry, and cold environments | Proposal |
| Active tectonics | Yes, at moderate global intensity | Explains mountain building, volcanic arcs, rifts, uplift, and basin formation | Proposal |
| Natural satellites | Two moons: Tavren and Ilyth | Preserves the existing world premise and supports a distinctive tide calendar | Existing premise; orbital values proposed |

These are not measured properties. They form a coherent first-pass model. A future planetary-science pass should check the star luminosity, orbital distance, planetary mass, satellite orbital stability, atmospheric composition, and long-term climate together.

### 3.1 Gravity and the physical feel of the world

A radius of 0.98 Earth radii and mass of 0.94 Earth masses gives a surface gravity of approximately:

\[
g_{\text{Vorava}} \approx \frac{0.94}{0.98^2}g_{\oplus} \approx 0.98g_{\oplus}
\]

This is intentionally close to Earth. It avoids forcing every building, river, tree, animal, and human-scale activity to operate under unfamiliar gravitational conditions.

The lower mass does not mean that mountains must be taller or that the atmosphere is automatically thinner. Those depend on internal heat, crustal strength, atmospheric composition, gravity, and planetary history. The setting should avoid claims such as “lower gravity makes every mountain enormous” without a separate geophysical model.

### 3.2 Day, year, and seasons

The proposed 24-hour-20-minute day gives the planet a familiar rhythm while slightly lengthening its daylight cycle.

The proposed 360-day year gives a simple twelve-month calendar, each month containing thirty local days. With the longer local day, the year remains close to an Earth year in elapsed time.

The axial tilt, not the slight orbital eccentricity, is the main cause of seasonal changes. The northern and southern hemispheres experience opposite seasons. The seasonal migration of the tropical rain belt shifts wet and dry periods in lower latitudes, while mid-latitude regions experience changing storm tracks and temperature.

**Recommended calendar structure:**

- 12 months per year.
- 30 days per month.
- 4 broad seasonal quarters of 90 days each.
- Two equinox periods and two solstice periods.
- Regional wet-season calendars layered over the planetary calendar.
- Siltturn observations recorded separately from the standard seasonal calendar.

This gives the world one common time system while allowing local communities to describe their own planting, storm, water, and navigation seasons.

## 4. Atmosphere and sky

A stable, water-rich terrestrial world needs an atmosphere that can retain heat, cycle water, and shield the surface from the harshest stellar environment. The exact gases and pressures remain an open worldbuilding choice, but the visual and ecological direction implies a broadly temperate atmosphere.

### 4.1 Provisional atmospheric composition

A first-pass, Earth-like surface atmosphere could use:

| Gas | Proposed approximate share | Design implication |
|---|---:|---|
| Nitrogen | 77–78% | Main background gas |
| Oxygen | 20.5–21% | Supports oxygen-breathing surface ecosystems if that is the chosen biology |
| Argon | Around 0.9% | Minor inert component |
| Carbon dioxide | Around 0.04–0.06% | Greenhouse gas; concentration influences long-term climate |
| Other trace gases | Remainder | Water vapor varies strongly with local weather and temperature |

This is a design reference, not an approved biological or medical specification. It does not lock the intelligent inhabitants' physiology.

### 4.2 Atmospheric layers and visual effects

The atmosphere should support:

- broad cloud bands visible from orbit;
- a bright but not over-saturated daytime sky;
- highland haze and distant mountain visibility;
- coastal mist where warm water meets cooler air;
- seasonal storm fronts;
- dust transport across the Whitepan and Long Wind interiors;
- clear cold air in Bluefall;
- humid canopy haze in Mosswake;
- occasional high-altitude luminous displays if later planetary magnetosphere lore supports them.

Do not make every region permanently foggy, stormy, or auroral. Each atmospheric effect should have a physical or seasonal cause.

### 4.3 Global circulation

Vorava's rotation, axial tilt, ocean distribution, and landmass shapes produce several broad circulation belts. A useful first approximation is Earth-like three-cell circulation in each hemisphere:

- **Tropical circulation:** warm air rises near the seasonal rain belt, moves poleward aloft, and returns toward lower latitudes near the surface as trade winds.
- **Subtropical high-pressure belts:** descending air creates many of the planet's dry zones and helps explain the Whitepan, Redglass Barrens, and parts of the Long Wind.
- **Mid-latitude westerlies:** weather systems move from west to east and deliver changing storm conditions to the Vesper interior.
- **Polar easterlies:** cold air moves outward from high-latitude pressure zones.

The actual belts will bend around continents, oceans, and mountain chains. Do not draw perfect horizontal bands around the globe. The Vesper Continent's topography must distort them.

### 4.4 Rain shadows and maritime influence

Vorava's mountain ranges create windward and leeward sides. Moist air rises over the windward slopes, cools, and deposits precipitation. Air descending on the lee side becomes warmer and drier.

This provides a coherent reason for the contrast between:

- humid forest belts and Mosswake Canopy;
- open steppe and Windcut Steppe;
- closed, dry basins such as Saltwind Basin;
- mineral uplands and Redglass Barrens;
- snow-bearing highlands and the Bluefall headwaters.

Ocean currents further modify coastlines. Warm currents can support humid coastal weather and high rainfall; cold currents can stabilize dry coastal air and promote fog, upwelling, and productive marine ecosystems.

## 5. The two moons: Tavren and Ilyth

The existence of two visible moons is established in the current world bible. Their exact orbital periods, sizes, colors, and masses are not.

The following model preserves the two-moon premise while avoiding the implication that both satellites must create enormous, destructive tides.

| Moon | Proposed role | Approximate relative size | Approximate orbital distance | Proposed orbital period |
|---|---|---:|---:|---:|
| **Tavren** | Dominant moon and main tide-raising satellite | Around 0.85 lunar mass | Around 392,000 km | Around 29 local days |
| **Ilyth** | Smaller companion that modulates the combined tide | Around 0.08 lunar mass | Around 622,000 km | Around 58 local days |

The proposed period ratio is near 2:1. Orbital resonances among natural satellites are a real phenomenon, but the stability of any particular two-moon system must be checked with a proper orbital model. These approximate values are a storytelling and astronomy hypothesis, not a completed N-body calculation.

### 5.1 Appearance

**Tavren** should be the larger, more visually familiar moon. Its surface can read as pale grey with broad darker maria-like plains, cratered highlands, and one recognizable dark basin visible to observers.

**Ilyth** should be smaller and visually distinct. It can have a warmer or cooler tone, a less regular outline at naked-eye distance, and a brighter limb when near the horizon. Its smaller visual scale is important: the second moon should add character, not visually compete with Tavren every night.

The final color and surface geography should be set by an art pass. Do not make a moon's color imply an atmospheric or mineral effect on the planet without a physical explanation.

### 5.2 Tides

Tides are produced by gravitational differences across a planet, not simply by the total gravitational pull of a moon. A more massive moon closer to the planet typically contributes more strongly to tide generation than a small, distant moon.

In this proposal, Tavren creates most of the ordinary tidal range. Ilyth adds a smaller modulation. When the moons and the star align in particular configurations, spring tides can become stronger. Local tidal range will still vary by coastline shape, water depth, shelf geometry, estuary shape, and resonance in bays.

This supports:

- broad tidal flats in shallow coastal shelves;
- shifting sand and sediment bars;
- strong tidal currents through some narrow channels;
- brackish water mixing in estuaries;
- more pronounced coastal changes during certain Siltturn windows.

It does **not** support a planet-wide wall of water or regular catastrophic global flooding.

### 5.3 The Siltturn, clarified

The Siltturn is an existing world concept: a recurring period when coastal and river conditions become more changeable.

The most scientifically coherent interpretation is that the Siltturn is not caused by lunar tides alone. It is a **seasonal overlap** of several systems:

1. A seasonal storm or monsoon period increases river discharge.
2. The timing of lunar and solar tidal forcing produces several stronger spring-tide windows.
3. Higher river flow pushes more sediment into lowland channels and coastal deltas.
4. Storm surge, wind setup, waves, and high tides alter how sediment is redistributed.
5. Shallow channels, bars, shoals, and wetland edges become more difficult to map as fixed, permanent features.

The Siltturn is therefore a period of especially active coastal and river geography, not a magical planetary reset.

**Worldbuilding rule:** local calendars should describe Siltturn by observed effects. Coastal communities may track tide height, channel depth, sediment movement, and storm direction. Delta communities may track flood peaks, silt deposition, and which distributaries are carrying the most water. The same event is experienced differently in different regions.

**Competitive rule-of-thumb:** a ranked map must not change unpredictably during a match. A Siltturn layout can be a pre-match scenario, an announced map variant, or a long-cycle world event. Its exact geometry and effects must be disclosed and deterministic for competitive use.

---

# PART III — GLOBAL GEOGRAPHY

## 6. Planetary layout

The current world bible establishes two major continental-scale geographies and an archipelagic belt. The exact globe placement is still open. The following is a proposed arrangement designed to connect all six flagship maps and the fourteen atlas identities.

### 6.1 The Vesper Continent

The Vesper Continent is the major continental landmass and the principal source of large-scale inland geography.

Its proposed global reach is broad enough to cross several climate belts, from warm humid low latitudes to cool highlands. It should be recognizable from orbit by a strong mountain spine, a few large river basins, broad interior drylands, and a complex coast with gulfs and estuaries.

The continent's skeleton consists of:

- the Bluefall Highlands in an elevated northern or north-central watershed;
- the Basalt Spine running through the central mountain system;
- the Vesper Divide, which separates major drainage basins;
- the Long Wind interior grasslands;
- inland dry basins and mineral uplands;
- humid forest regions on moisture-favored slopes and coasts;
- lower river valleys feeding the Siltwake Delta;
- groundwater-fed lowlands supporting Mirrorfen;
- exposed plateaus and carbonate tablelands in Shardstone.

The Vesper Continent should not be a single uniform supercontinent. Its regional identities are made by the way water, rock, relief, and climate vary across it.

### 6.2 The Shattered Crown

The Shattered Crown is a fractured volcanic archipelago with one dominant old volcanic landmass and satellite island groups.

It should lie across a major oceanic tectonic boundary, with the island chain curving along the edge of a deep-water basin. The shape is not a neat necklace of equally spaced islands. Some islands are large and old, others are small volcanic remnants, and others are reef-capped fragments or uplifted shelves.

Its core features are:

- a dominant fractured volcanic island;
- an ancient caldera rim;
- several old volcanic ridges;
- weathered lava terraces;
- mineral-bearing slopes and hydrothermal alteration zones;
- sheltered lagoons and exposed coasts;
- reef and shoal systems around parts of the shelf;
- abrupt transition from shallow water to deep ocean.

The Copper Steps belong to the old volcanic province associated with the Crown's tectonic history. The existing map brief also permits a volcanic margin near the Vesper side; the exact plate boundary and island placement remain a cartographic decision.

### 6.3 The Archipelagic Belt

The archipelagic belt connects the Shattered Crown and the western or southwestern margins of the Vesper Continent through scattered islands, reef shelves, and deeper channels.

It is a real geographic region, not a decorative bridge between two large map images.

The belt should contain:

- several distinct island groups;
- a shallow shelf on one side and deeper channel passages on the other;
- exposed reef flats;
- sand crescents and sediment bars;
- a small number of permanent rocky islands;
- sheltered lagoons and open-water gaps;
- local sea corridors shaped by the Siltturn.

The Threaded Isles are the flagship map of this geography. Glasswater Shelf records the shallower coastal margin, while Deepwater Rift provides the strong oceanic boundary.

### 6.4 The planetary oceans

The world bible already establishes deep ocean, shallow continental shelves, reefs, shoals, lagoons, lakes, rivers, and an offshore rift. The following large-scale names are proposed to make the global atlas easier to discuss:

| Proposed name | Location and role |
|---|---|
| **Crown Deep** | The major deep-water basin adjoining the Shattered Crown and the Blue Cut |
| **Vesper Sea** | The shelf and coastal sea along the principal continental margin |
| **Threadline Shelf** | The shallower island-and-reef belt used by the Threaded Isles |
| **Outer Pelagic** | The broad open-ocean expanse beyond the main continental and archipelagic systems |

These are proposed atlas labels, not existing locked canon. The final world map should decide whether the planet has one connected global ocean with named basins or several partly enclosed seas. Either model is compatible with the current creative direction.

## 7. The planetary map, described as a globe

The first global composition should have a memorable silhouette:

- Vesper occupies the largest contiguous land area, with a broad north-south mountain-and-river structure.
- The Shattered Crown forms a fractured, curved volcanic mass in the ocean.
- The archipelagic belt extends between the Vesper margin and the Crown's island groups.
- The Crown Deep and Deepwater Rift form a strong dark-water negative space next to the bright shelf.
- The Vesper coast breaks into gulfs, peninsulas, deltas, and shallow shelves.
- The northern highlands and polarward regions create a cooler edge to the continental geography.
- The lower latitudes carry the broadest forest, monsoon, and warm coastal environments.
- The subtropical interior contains steppe, salt basin, and mineral barrens.
- The southern ocean contains smaller, scattered island chains and storm-exposed coastlines.

### 7.1 Proposed planetary coordinate convention

The First Measure should establish a stable planet-wide reference system for the atlas.

Suggested convention:

- 0° latitude: the planetary equator.
- 0° longitude: the **First Measure Meridian**, a reference line chosen through a landmark or survey station on Vesper.
- Longitudes increase eastward.
- Latitude and longitude locate global features; a separate local coordinate system defines map geometry and gameplay footprints.
- Elevation is referenced to a planetary mean sea-level datum.
- Bathymetry is referenced to the same sea-level datum, with negative elevation for ocean depth.

The exact location of the First Measure Meridian must be chosen on the global atlas. It should be a stable cartographic reference, not a claim that one central authority invented all local geography.

---

# PART IV — TECTONIC AND GEOLOGICAL HISTORY

## 8. Major tectonic architecture

Vorava needs active geology, but not constant catastrophe. A moderate plate-tectonic system explains its mountain belts, island arcs, volcanic provinces, rift basins, mineral fields, and deep ocean boundaries.

A useful provisional model uses a few broad plates and several smaller fragments.

| Proposed plate or block | Role | Major consequences |
|---|---|---|
| **Vesper Plate** | Main continental crust | Supports the Vesper Continent, mountain building, major watersheds, and old sedimentary basins |
| **Crown Arc Blocks** | Fractured oceanic and volcanic crust | Supports the Shattered Crown island arc, old calderas, and volcanic ridges |
| **Outer Pelagic Plate** | Oceanic plate outside the Crown arc | Creates a subduction margin and deep ocean trench/rift boundary |
| **Southern Oceanic Plate** | Broad ocean floor south of the main continental system | Influences ocean-basin shape and smaller volcanic island chains |
| **Intra-Vesper Fault Belts** | Faulted and extended regions inside the continent | Create closed basins, escarpments, uplifted plateaus, and local geothermal systems |

These are simplified worldbuilding blocks. The final system could have more plates and microplates once the global globe map is drawn.

## 9. A coherent deep-time sequence

### Stage A — The old continental foundation

The Vesper landmass develops from older continental crust and accreted fragments. Over long time spans, sedimentary shelves build around parts of the continent. Some regions accumulate limestone-like carbonate layers in warm shallow seas; other areas accumulate sandstone, shale, and volcanic sediments.

This is the foundation for later tablelands, karst terrain, mineral-bearing basins, and the continental mountain system.

### Stage B — Oceanic subduction and the Shattered Crown

An oceanic plate descends beneath the margin of the Crown/Vesper tectonic system. Water released from the descending plate contributes to melting in the mantle above it. Magma rises through the crust and builds a volcanic island arc.

Over time:

- volcanoes grow above sea level;
- some collapse into calderas;
- lava flows build broad benches and volcanic plateaus;
- eruptions and intrusions fracture the crust;
- erosion removes weak volcanic material;
- coastlines are cut by wave action;
- reef systems grow over suitable shallow shelves;
- the arc fractures into multiple islands and ridges.

This is the geological origin proposed for the Shattered Crown.

### Stage C — Continental compression and the Vesper mountain spine

A period of convergence and crustal shortening uplifts the central Vesper mountain system. Folded rock, faults, intrusions, and resistant volcanic layers form a long, irregular ridge rather than a perfect straight wall.

The Bluefall Highlands rise as the highest headwater region. The Basalt Spine forms a dark, fractured ridge with multiple saddles and passes. The Vesper Divide becomes a major watershed boundary.

The mountains should be continuous enough to explain drainage, but fractured enough to create valleys and crossings.

### Stage D — Ancient flood basalts and the Copper Steps

A separate volcanic episode spreads extensive basalt flows across a Crown-side or continental-margin province. These flows cool in layers. Much later, erosion removes softer surrounding rock and exposes resistant benches and cliffs.

Mineral-bearing hydrothermal fluids move through fractures and porous flow tops. Copper can accumulate locally in veins, breccias, and altered basalt zones. The landscape becomes the Copper Steps: an old, cold, stable escarpment with broad terraces and weathered copper seams.

The Copper Steps are not an active lava field. Their drama comes from old geology preserved in the land.

### Stage E — Uplift, erosion, and the Shardstone plateau

Sedimentary rock layers are uplifted and exposed. Some carbonate-rich formations undergo dissolution by groundwater, producing sink depressions, underground drainage routes, springs, and karst features. Resistant beds preserve flat-topped mesas and broad shelves.

This produces the Broken Table: a distinct plateau landscape that differs from both the high mountain spine and the basalt terraces.

### Stage F — Fault basins and the Whitepan

Faulting and uneven uplift create an enclosed interior depression. Streams descend from surrounding slopes but do not reach the sea. During wetter periods, shallow lakes and ephemeral channels spread across the basin floor. During dry periods, evaporation leaves salt and other evaporite minerals behind.

The Whitepan's salt crusts and mineral pools are therefore a record of water arriving and then disappearing, not random white ground.

### Stage G — Modern river systems and the Siltwake Delta

Rainfall and snowmelt from the Bluefall headwaters feed long rivers. The rivers erode highland valleys, gather tributaries, and widen as they enter lowland basins. Near the coast, flow slows, sediment is deposited, and the river divides into distributaries around islands and floodplain.

The Divided Current is the modern expression of that long hydrological history.

## 10. Geological signatures by region

| Region | Main formation | Visible evidence |
|---|---|---|
| Bluefall Highlands | Uplifted highland and glacial/periglacial erosion | Cirques, pale basins, lakes, snowfields, steep valleys |
| Basalt Spine | Fractured uplifted ridge with volcanic rock | Dark ridges, broken saddles, scree fans, multiple passes |
| Emberfold Escarpment | Old layered basalt flows | Broad benches, flow edges, switchbacks, copper seams |
| Shardstone Uplands | Uplifted sedimentary and carbonate plateau | Mesas, sink depressions, exposed bedding, solution features |
| Windcut Steppe | Long-term wind and water erosion over open interior plains | Vegetation bands, shallow washes, low ridges, alluvial fans |
| Saltwind Basin | Closed-basin sedimentation and evaporation | Salt crust, polygon cracks, evaporite minerals, ephemeral pools |
| Redglass Barrens | Weathered mineral-bearing uplands | Oxidized rock, iron-rich soils, exposed strata, mineral spires |
| Siltwake Delta | River deposition and estuarine processes | Distributaries, levees, sediment islands, abandoned channels |
| Mirrorfen | Groundwater-fed low-gradient basin | Springs, pools, sedge ridges, peat and mineral soils |
| Shattered Crown | Volcanic island-arc formation and erosion | Caldera rims, lava benches, ridges, reefs, deep channels |
| Deepwater Rift | Oceanic trench or rifted basin margin | Steep bathymetry, deep-water contour arcs, shelf break |

---

# PART V — OCEANS, COASTS, AND MARINE SYSTEMS

## 11. The ocean is a planetary climate engine

Vorava's oceans should not be empty blue background. They absorb and store heat, move it through currents, supply moisture to the atmosphere, affect coastal temperature, and support ecosystems.

A believable first map pass should include:

- wind-driven surface currents;
- large-scale gyres shaped by prevailing winds and planetary rotation;
- warm and cold boundary currents;
- upwelling zones near some coasts;
- deep-water circulation driven by temperature and salinity differences;
- shelf currents shaped by coastline geometry;
- tidal currents through narrow passages;
- storm-driven coastal setup and sediment transport.

### 11.1 Proposed current system

The current map should establish broad circulation patterns, then add local current behavior around the Crown, Vesper shelves, and the archipelagic belt.

**Warm equatorial drift:** transports warm surface water away from the low-latitude ocean and helps supply moisture to the Vesper's humid coastal areas.

**Cool eastern-boundary current:** flows along part of the Crown Deep or Vesper margin, helping create fog, stable dry coastal conditions, and marine productivity through upwelling.

**Vesper coastal return current:** follows the shape of the continental margin and influences the climate of Mosswake and the Siltwake coast.

**Crown shelf current:** flows around the Shattered Crown's shallow shelves and through the island channels. Its interaction with tides shapes bars, reefs, and navigable channels.

**Deepwater circulation:** slowly moves colder, denser water through the deeper basin. It does not need to be displayed as a visible current arrow everywhere; its effects appear through temperature, nutrients, oxygen, and marine ecology.

These are proposed geographic patterns. The exact directions and gyre centers should be finalized only after the global coastlines, latitude placement, and prevailing-wind model are drawn.

## 12. Continental shelves, reefs, and the deep-water edge

### 12.1 Shelves

A continental shelf is a shallow submerged extension of a continent. The Glasswater Shelf should therefore be broad and gently sloping, with sediment ridges, channels, shallow pools, and reef outcrops.

The shelf should have a coherent transition:

1. Coastal lowland and tidal margin.
2. Very shallow intertidal or nearshore shelf.
3. Wider shallow shelf with sand ridges and reef structures.
4. Outer shelf with deeper channels.
5. Steep continental-slope or basin boundary.
6. Deep-water plain or trench.

This is the geography behind the Pale Census and the Blue Cut.

### 12.2 Reefs

Reefs should occupy suitable shallow, illuminated, saline water rather than appearing randomly in deep channels. They can be biological, mineral, or mixed structures depending on the eventual world biology.

For art direction, vary reef forms:

- ring-like reef shelves around older volcanic islands;
- broken reef ridges on wave-exposed coasts;
- sheltered lagoon reefs;
- isolated reef pinnacles at the edge of shallow water;
- sediment-covered reef flats that become visible at low tide.

The game must distinguish reef appearance from actual route passability. A reef texture is not automatically a wall.

### 12.3 The Blue Cut

Deepwater Rift should read as a sudden bathymetric boundary, not a generic dark-blue strip. Its contour geometry should curve around the shelf, revealing a deep ocean basin beside a relatively shallow coast.

The strategic map should use the rift as a natural boundary or regional orientation feature. It should not become an invisible obstacle unless the selected movement rules explicitly define deep water as impassable.

## 13. Coastline and sediment behavior

Different coast types should look different because they are formed differently:

| Coast type | Formation | Visual treatment |
|---|---|---|
| Rocky volcanic coast | Wave erosion against resistant lava and intrusive rock | Cliffs, headlands, stacks, notches |
| Reef coast | Biological or mineral framework in shallow water | Pale rings, reef flats, sheltered lagoons |
| Deltaic coast | River sediment deposition and distributary growth | Mudflats, levees, islands, channels |
| Barrier coast | Longshore transport and wave-built sand ridges | Curved sandbars, lagoons, narrow inlets |
| Estuarine coast | River and seawater mixing in a partly enclosed inlet | Broad tidal channels and brackish marshes |
| Rift-edge coast | Steep shelf break beside a deep basin | Strong contour bands and abrupt water-depth transition |

Coastal detail should be multi-scale. The planetary map needs the main shape; regional zoom reveals bays and headlands; local zoom reveals beaches, reef flats, tidal creeks, and sediment bars.

---

# PART VI — CLIMATE AND SEASONAL SYSTEMS

## 14. Global climate belts

The proposed 23.5-degree axial tilt and near-Earth rotation create seasons and broad climate bands. The main controls are latitude, elevation, nearby water, ocean currents, prevailing winds, and mountain barriers.

| Broad zone | Approximate latitude | Expected climate character | Candidate Vorava locations |
|---|---:|---|---|
| Equatorial wet belt | 0–12° | Warm, humid, frequent convection and high rainfall | Parts of Mosswake and equatorial coastal lowlands |
| Tropical seasonal belt | 8–22° | Wet/dry season contrast, monsoon influence | Reedglass fringes and some Crown coasts |
| Subtropical dry belt | 20–35° | Descending air, dry interiors, clear skies, high evaporation | Whitepan, Redglass, parts of Long Wind |
| Warm temperate belt | 30–45° | Seasonal storms, steppe/forest transitions, strong coastal contrasts | Long Wind margins, Siltwake lowlands, lower mountain valleys |
| Cool temperate belt | 40–55° | More frequent fronts, cooler wet seasons, fens and mixed forests | Mirrorfen and northern Vesper margins |
| Subpolar and highland belt | 50–70° or high elevation | Cold winters, snow, glaciers in the highest basins | Bluefall Highlands and far northern uplands |
| Polar belt | Above roughly 70° | Long cold season, tundra and ice | Unmapped northern and southern extremities |

These are broad zones, not sharp lines. Coastlines and topography should bend their boundaries.

## 15. Seasonal calendar

The four planetary seasons are a useful global framework. Regional rainfall calendars are more important locally.

### 15.1 The four broad seasons

**Rising Light**  
The seasonal transition into the warmer half of the year for one hemisphere. Snowmelt begins in lower Bluefall valleys. Rivers rise. Steppe grasses green. Fen water tables respond to runoff and groundwater recharge.

**High Sun**  
The warmest period in the hemisphere. Tropical rain belts shift, some coastal monsoon systems strengthen, evaporation rises, and open drylands experience dust and heat.

**Falling Light**  
Temperatures begin to decline. Mid-latitude storm tracks strengthen. River discharge can remain high after rainfall. Coastal communities compare channel conditions against Siltturn records.

**Long Night**  
The coldest period in the hemisphere. Bluefall receives snow and ice; the higher passes can become seasonally difficult. Open steppe is colder and windier, while coastal regions remain more thermally moderated.

The names are proposed. The final atlas may use local seasonal names and preserve the common global calendar only as a reference.

### 15.2 Regional rainfall patterns

- The humid side of Mosswake receives frequent rain from moist maritime air and uplift.
- Windcut Steppe receives moderate to low rainfall, with seasonal storms and episodic drainage.
- Whitepan receives limited rainfall and high evaporation, causing temporary pools and salt crusts.
- Redglass receives sparse precipitation and long dry intervals.
- Bluefall stores precipitation as snow and seasonal ice.
- Siltwake receives both upstream river discharge and coastal rainfall, producing a complex flood cycle.
- Mirrorfen remains wet because of a persistent groundwater source, not because every day is rainy.
- Threaded Isles receives maritime weather and exposure to seasonal storm tracks.

## 16. Extreme weather and regional hazards

A living world should have recurring weather patterns and occasional extreme events. They should be geographically coherent and predictable enough that people living there can learn from them.

| Event | Favored geography | Physical cause | Typical aftermath |
|---|---|---|---|
| Steppe dust front | Windcut Steppe, Whitepan margins | Strong pressure gradient over dry, loose sediment | Reduced visibility, deposited dust, exposed tracks |
| Flash flood | Badlands, dry washes, Copper Steps lower gullies | Intense rainfall over dry or steep terrain | Fresh sediment fans, channel debris |
| Delta flood pulse | Siltwake Delta and lower Vesper basin | Snowmelt and seasonal rainfall upstream | Floodplain water, new bars, channel migration |
| Coastal surge | Threaded Isles, Glasswater Shelf, Crown coasts | Strong storm winds and high tide | Changed shallow-water conditions and sediment movement |
| Orographic storm | Basalt Spine and Bluefall slopes | Moist air forced over high terrain | Heavy rain or snow, localized runoff |
| Highland freeze | Bluefall Highlands | Cold-season air masses and elevation | Snow cover, frozen pools, meltwater later |
| Wildfire season | Long Wind, Redglass margins, dry forest edges | Dry vegetation, heat, wind, lightning or other ignition | Burn scars, ash, changed vegetation |
| Seismic slope failure | Basalt Spine, Crown ridges | Earthquake shaking in steep or fractured rock | Local landslide or rockfall deposits |
| Volcanic unrest | Selected Crown provinces only | Magma movement in an active or dormant volcanic system | Gas release, earthquakes, ash or lava only in rare authored scenarios |

Not every region should experience every event. Most phenomena should be more common in their natural setting than elsewhere.

---

# PART VII — HYDROLOGY AND RIVERS

## 17. The global water system

The water system connects the whole continent. The Bluefall Highlands are the proposed primary headwater region, but not every river must originate there. Smaller local basins, groundwater-fed springs, and coastal catchments should remain independent.

### 17.1 Main watershed skeleton

The Vesper Divide separates several drainage systems:

1. **Eastern and southeastern drainage:** long rivers move from the highlands through the Confluence Plain and toward the Siltwake coast.
2. **Western interior drainage:** smaller rivers and ephemeral streams enter closed basins, including the Saltwind depression.
3. **Northern drainage:** cooler headwater valleys feed lakes, wetlands, and rivers flowing toward the northern coast.
4. **Local groundwater catchments:** karst and layered aquifers feed springs and wetland basins such as Mirrorfen.

This lets the atlas contain both major through-flowing rivers and inland basins with no outlet to the sea.

### 17.2 River hierarchy

A believable river network has:

- headwater streams in high terrain;
- first-order tributaries on mountain slopes;
- wider valleys where smaller streams merge;
- a trunk river through the continental lowlands;
- floodplains and natural levees;
- oxbow or abandoned channels where rivers meander;
- distributaries near the coast where the main river enters lower-gradient terrain.

The Divided Current's main trunk should be clearly larger than its secondary channels. The abandoned Old Channel should remain visible as a landform without being mistaken for a current river.

### 17.3 Siltwake Delta

The Siltwake Delta is a mixed-process river delta. Its shape reflects river discharge and sediment supply, combined with coastal tides, waves, water depth, and vegetation.

Its key geographic features:

- the upstream trunk river;
- the Threefold Confluence;
- three main distributaries;
- secondary channels and rejoining reaches;
- sediment islands;
- natural levees;
- reed beds and backwaters;
- estuarine water where fresh and salt water mix;
- abandoned channels preserved in vegetation and sediment.

The delta must not look like random river spaghetti. Every channel needs a plausible connection to upstream flow and downstream receiving water.

### 17.4 Mirrorfen groundwater

Mirrorfen is a fen, not a generic rain-fed swamp. The proposed basin receives water from a mixture of shallow groundwater, seepage from surrounding mineral soils, and slow surface flow.

Its water balance depends on:

- groundwater emergence at the Spring Eye;
- shallow channels that connect pools;
- raised hummocks and sedge ridges;
- peat accumulation where saturation persists;
- localized mineral inflow from surrounding rock and sediment;
- seasonal precipitation and evaporation.

This is why the landscape can remain wet even when local rainfall is not especially high.

### 17.5 Saltwind Basin

The Whitepan is a closed basin. Runoff enters during storms or seasonal high-water periods, but there is no permanent outlet to the sea. Water leaves largely through evaporation and infiltration.

When surface water evaporates, dissolved minerals can accumulate. Salt crusts may dissolve and reform through wet and dry cycles. Small freshwater margins and springs can exist beside salty flats, which explains why the region is not uniformly sterile.

### 17.6 Bluefall headwaters

The Bluefall Highlands supply seasonal meltwater, springs, and alpine-lake outflows.

The headwaters should have:

- glacial or periglacial basins in the highest areas;
- snowfields feeding seasonal streams;
- lakes that store runoff;
- steep tributary valleys;
- waterfalls or cascades where rivers descend resistant rock;
- lower valleys that gather several headwater streams.

The rivers should flow downhill into the Vesper watersheds. If flow direction becomes relevant to the game, it should be clearly shown as an overlay instead of implied only by animation.

---

# PART VIII — THE FOURTEEN ATLAS IDENTITIES

The following regional profiles consolidate the existing world bible and place each identity into the proposed planetary system. The first six are the flagship competitive maps; the remaining eight expand the wider planet.

## 18. GLASSWATER SHELF — The Pale Census

**Atlas code:** GS-01  
**Proposed placement:** Vesper coastal shelf and adjacent island margin  
**Existing identity:** shallow-water route web

### Physical form

Glasswater is a wide continental shelf with pale sediment ridges, submerged terraces, small reef outcrops, and channels that connect coastal settlements to the archipelagic belt.

It is a relatively bright, open coastal environment. The shelf is shallow enough for sediment movement and reef growth, but its depth varies substantially. Sand ridges can be visible as long curves; some channels are deeper, darker, and more persistent.

### Ecology

- shallow-water vegetation;
- reef-building organisms;
- fish and invertebrate communities;
- seasonal coastal bird or flying-animal migrations;
- salt-tolerant plants around exposed sediment flats.

### Signature feature

**Pale Census Stones:** a line of coastal survey markers on exposed rock, used in the First Measure to reconcile island counts and channel names.

### Environmental behavior

The shelf's most important changes are tidal and sedimentary. Spring tides and seasonal storms can expose some shoals while deepening or shifting other passages over long periods. Not every sandbar should move dramatically; stable geology and shifting sediment must be distinguishable.

### Map identity

Glasswater is about reading the difference between water that looks similar but has different depth, exposure, and connection. It should feel open and luminous, not like a complicated reef maze.

## 19. VESPER SHOALS — The Threaded Isles

**Atlas code:** VS-01  
**Proposed placement:** the archipelagic belt between the Shattered Crown and Vesper margins  
**Flagship map:** The Threaded Isles  
**Existing identity:** island-chain crossings

### Physical form

A broken chain of five major island groups, smaller islets, reef rings, pale sand crescents, and deep-blue channels.

The island rhythm should vary. One island is broad and forested; another is a low sand-capped platform; another is a cluster of rock stacks; another is a broken southern chain.

### Ecology

- salt-tolerant shrubs;
- exposed coastal grass and low trees;
- reef and lagoon life;
- seabird or flying-animal colonies;
- protected marine nurseries in calmer lagoons.

### Signature feature

**The Threadline:** old navigation stones aligned across several islands. Their line is visible at regional scale but should not be mistaken for an artificial bridge.

### Environmental behavior

The region is strongly shaped by the Siltturn. Stronger tidal windows and storm seasons make some shoals more exposed and some channels more energetic. The permanent route chart and seasonal water-state chart should be separate layers in the atlas.

### Map identity

Three meaningful cross-map route families: northern, central, and southern. At least one loop should allow rotation between route families. No single central island should be the automatic winner.

## 20. SILTWAKE DELTA — The Divided Current

**Atlas code:** SD-01  
**Proposed placement:** lower Vesper river basin and coastal lowlands  
**Flagship map:** The Divided Current  
**Existing identity:** branching waterways and land corridors

### Physical form

A broad fan-shaped delta where a major trunk river divides into three main distributaries around sediment islands, levees, reed beds, and older floodplain surfaces.

The north branch is relatively direct and reed-lined. The central branch passes the Threefold Confluence. The southern branch crosses a broader set of sediment islands. Secondary channels reconnect selected branches.

### Ecology

- reeds and sedges in slower water;
- floodplain vegetation on stable levees;
- wetland pools in lower depressions;
- more stable vegetated islands where sediment has accumulated;
- brackish coastal habitats near the estuary.

### Signature features

- **Threefold Confluence:** the main division into three distributaries.
- **Silt Crown:** a large sediment island.
- **The Old Channel:** a partly abandoned river course.
- **Reedhook Reach:** a narrow reed-lined distributary.
- **Floodmark Stones:** markers recording historic river levels and survey dates.

### Environmental behavior

The delta receives seasonal flood pulses from the interior. Siltturn windows can temporarily intensify tidal backwater effects and sediment redistribution. The map's channel history should include dates and confidence, because some channels are active and others are abandoned.

### Map identity

The strategic question is how to preserve alternative branches without turning the map into an unreadable maze. The delta should branch and rejoin; it must not be a pure tree in which one lost junction disconnects every other option.

## 21. DEEPWATER RIFT — The Blue Cut

**Atlas code:** DR-01  
**Proposed placement:** offshore basin near the Shattered Crown shelf  
**Existing identity:** boundary and coastal-rim contest

### Physical form

A deep ocean trench or rifted basin edge where the shallow shelf drops quickly into deep water. Contour lines form a wide curve around the basin.

### Ecology

- deep-water organisms adapted to low light;
- upwelling communities near some edges;
- isolated seamount and rock-outcrop habitats;
- plankton-rich currents where nutrient-bearing water rises.

### Signature feature

**The Blue Cut Arc:** a sweeping bathymetric contour that can be recognized at atlas scale.

### Environmental behavior

Deep-water circulation and storms can shape the coastal edge. The trench is not a place where every current must be dangerous; local channels, upwelling areas, and shelf-edge flows vary.

### Map identity

A map can use a major negative-space boundary without becoming a single linear lane. Keep more than one meaningful route along the coastal rim.

## 22. MOSSWAKE CANOPY — The Green Vault

**Atlas code:** MC-01  
**Proposed placement:** humid, moisture-favored Vesper interior or windward coastal upland  
**Existing identity:** forest corridors and landmark navigation

### Physical form

A layered forest with broad canopy masses, pale lichen clearings, open root corridors, mineral-soil breaks, and old survey platforms.

The canopy should follow moisture and elevation. Dense forest occupies areas with persistent water and suitable temperatures. Clearings appear around rock outcrops, older landslides, local wetlands, and historic routes.

### Ecology

- tall canopy trees or equivalent long-lived plant forms;
- shade-tolerant understory;
- epiphytes and climbing vegetation;
- fungal and decomposer networks;
- small ground and canopy fauna;
- seasonal flowering or seed cycles.

### Signature feature

**Vault Rings:** enormous natural tree formations or interlocking canopy formations that create stable landmarks at multiple zoom levels.

### Environmental behavior

Storms, canopy fall, and seasonal flowering alter the forest's appearance. Dense foliage may be visually rich, but no vegetation should obscure tactical information.

### Map identity

A landmark and corridor map. If future rules introduce concealment or line-of-sight, that must be a separate tested system; foliage alone must not silently create hidden movement rules.

## 23. MIRRORFEN — The Still Mirror

**Atlas code:** MF-01  
**Proposed placement:** lowland groundwater-fed basin within Vesper  
**Flagship map:** The Still Mirror  
**Existing identity:** pools, firm-ground islands, and channel choices

### Physical form

A basin fen with reflective pools, shallow connecting channels, sedge ridges, raised hummocks, and dark mineral-influenced water.

The fen is not a large deep lake. It is a patterned patchwork where water, saturated vegetation, and stable ground interleave.

### Ecology

- sedge and rush communities;
- mosses and low wetland plants;
- groundwater-dependent flowering species;
- invertebrates and amphibious fauna;
- seasonal migratory species that use wetland pools and reed margins.

### Signature features

- **Mirror Stones:** dark standing stones used as orientation marks.
- **Still Pool:** the largest reflective pool.
- **Sedge Ribs:** raised vegetation ridges.
- **Hush Hummocks:** small firm-ground islands.
- **The Spring Eye:** groundwater emergence point.

### Environmental behavior

The water table responds to rainfall and groundwater recharge, but the fen should not arbitrarily become a different map every match. Small seasonal variations can change the appearance of pools and vegetation while the default competitive geometry remains stable.

### Map identity

A fine-grained local route map. It should reward reading spaces between pools, but every important traversable route must be visible and clearly represented.

## 24. REEDGLASS MARSH — The Reedglass Reach

**Atlas code:** RM-01  
**Proposed placement:** outer wetland and delta fringe  
**Existing identity:** open wetland with vertical landmarks

### Physical form

An open marsh with tall reed formations, blue-grey water, mineral flats, shallow channels, and long corridors between wetland patches.

It differs from Mirrorfen because it is more open and has a more vertical skyline. It differs from Siltwake because the dominant structure is not a branching river delta.

### Ecology

- tall reed species;
- shallow-water vegetation;
- brackish and freshwater transition communities;
- birds or flying fauna that use reeds as nesting and roosting habitat;
- small aquatic species in shallow water.

### Signature feature

**Reedglass Towers:** dense clusters of unusually tall, translucent or reflective reeds that form long-distance orientation landmarks.

### Environmental behavior

Wind moves the reed canopy and can create visible wave-like patterns. Seasonal water levels may change marsh edges, but visual wind movement is not a gameplay force unless explicitly implemented.

### Map identity

An open-wetland navigation map. It should be easier to orient within than Mirrorfen while still providing different routes around wet ground.

## 25. WINDCUT STEPPE — The Long Wind

**Atlas code:** WS-01  
**Proposed placement:** open Vesper interior in a semi-arid rain-shadow transition  
**Flagship map:** The Long Wind  
**Existing identity:** open field and long approaches

### Physical form

A broad interior grassland with long wind-shaped vegetation bands, low rolling ridges, shallow washes, scattered groves, and exposed stones.

The land is not a featureless green plain. Its visual simplicity comes from large-scale directional patterns rather than a lack of geography.

### Ecology

- deep-rooted grasses;
- tough seasonal flowering plants;
- seed-bearing low shrubs;
- burrowing or grazing fauna;
- migratory herds or flocks following seasonal water and vegetation.

### Signature features

- **Windline Stones:** tall survey pillars aligned with prevailing wind.
- **The Open Measure:** circular survey platform near the center.
- **Farbank Ridges:** low broad rises.
- **The Stillwater Draw:** shallow seasonal drainage depression.

### Environmental behavior

Strong seasonal winds drive dust fronts and bend the vegetation into broad directional patterns. Short wet periods produce pools in drainage swales and trigger rapid growth. Wildfire is possible after dry vegetation accumulates, but it should be rare and geographically bounded.

### Map identity

The open-field benchmark. Three broad approach bands remain visible: north, center, and south. The shortest central line is exposed; outer routes remain strategically credible.

## 26. SALTWIND BASIN — The Whitepan

**Atlas code:** SB-01  
**Proposed placement:** enclosed interior depression in the Vesper rain shadow  
**Existing identity:** open basin with separated resource and landmark clusters

### Physical form

A tectonically influenced closed basin with chalk-white salt crust, pale sediment plates, mineral pools, alluvial fans, and distant rim slopes.

Water enters through ephemeral streams, small springs, and occasional storm runoff. It leaves mainly by evaporation, so dissolved minerals accumulate over time.

### Ecology

The salt pan itself supports sparse life, but its margins and spring-fed pockets support more specialized communities:

- salt-tolerant ground cover;
- microbial crusts;
- insects and small animals around wet margins;
- seasonal pools that support temporary aquatic life;
- desert shrubs on alluvial fans.

### Signature feature

**Whitepan Eye:** a large mineral pool whose shape is visible from the atlas view.

### Environmental behavior

Seasonal rainfall produces temporary pools and runoff channels. Dry periods reveal polygonal cracks and salt crusts. The map should show a spatial gradient from dry center to more biologically active margins.

### Map identity

A separated-points-of-interest map. Mineral appearance must not be confused with resource ownership or value; actual resource deposits need their own icons and data.

## 27. REDGLASS BARRENS — The Rusted Index

**Atlas code:** RB-01  
**Proposed placement:** mineral-bearing dry uplands near older volcanic provinces  
**Existing identity:** landmark and resource-field competition

### Physical form

An eroded mineral plain with rust-red deposits, iron-stained rock, amber mineral facets, dark slate outcrops, and exposed sedimentary surfaces.

The red color should come from oxidized mineral surfaces and weathered rock, not a magical red glass ocean.

### Ecology

- drought-tolerant scrub;
- low shrubs with waxy or reflective leaves;
- sparse grasses in drainage channels;
- lichens on stable rock;
- small fauna that use rock fissures and seasonal pools.

### Signature feature

**Index Spires:** upright mineral formations that define the central skyline.

### Environmental behavior

Wind erosion exposes rock and moves dust across the plain. Short rain events create temporary runoff channels and can reveal new sediment surfaces. The region should be mostly stable between such events.

### Map identity

Resource and landmark competition. The most visually striking mineral structure is not automatically the most valuable resource deposit.

## 28. EMBERFOLD ESCARPMENT — The Copper Steps

**Atlas code:** EE-01  
**Proposed placement:** older volcanic province on the Shattered Crown or its Vesper-facing margin  
**Flagship map:** The Copper Steps  
**Existing identity:** stepped terrain and parallel corridors

### Physical form

A long escarpment built from old basalt flow layers and weathered slopes. Broad benches alternate with steep flow edges, gullies, and switchback routes. Copper-colored seams and altered rock occur locally.

### Ecology

- sparse shrubs and low grasses on stable benches;
- lichen communities on exposed basalt;
- drought-adapted plants in sheltered gullies;
- small fauna using rock cracks and shaded ledges.

### Signature features

- **Copper Stair:** a sequence of ascending natural terraces.
- **The Three Benches:** lower, middle, and upper terrace levels.
- **Oxide Gallery:** a copper-colored mineral seam.
- **Basalt Table:** a broad upper shelf.
- **Switchback Stones:** old markers along the longer ascent.
- **The Broken Ramp:** a fractured but traversable connection.

### Environmental behavior

The escarpment experiences strong heating and cooling, slope runoff, dust movement, and occasional rockfall after seismic or storm events. It is an old stable volcanic surface, not a field of active lava.

### Map identity

The vertical-access map. Three terrace levels should be connected by more than one meaningful ascent. Visual height is not automatically a combat bonus.

## 29. BASALT SPINE — The Black Divide

**Atlas code:** BS-01  
**Proposed placement:** central Vesper mountain system  
**Flagship map:** The Black Divide  
**Existing identity:** ridge corridors and mountain passes

### Physical form

A long fractured mountain chain with dark resistant rock, broken saddles, scree fans, lower passes, ravines, and weathered slopes.

The basalt identity comes from volcanic rock uplifted and exposed within the larger mountain system. Not every peak needs to be pure basalt.

### Ecology

- sparse high-elevation shrubs and lichen;
- valley forests where rainfall is sufficient;
- cliff and ridge fauna;
- snow and seasonal ice in the highest reaches;
- grasses and scrub on lower foothills.

### Signature features

- **The Black Divide:** central ridge line.
- **Low Gate:** broadest low pass and most direct crossing.
- **Needle Cut:** narrow breach between steep rock faces.
- **The Long Shelf:** longer route along the lower mountain shoulder.
- **The Slate Markers:** stones marking the three approaches.

### Environmental behavior

Moist air produces orographic rain and snow. Wind accelerates through saddles and gaps. Freeze-thaw cycles weaken exposed rock and create occasional rockfall. Severe events should be forecastable or restricted to disclosed scenarios.

### Map identity

The pass-management map. Three crossings should have different approach costs and vulnerabilities. Losing one pass must not permanently remove every meaningful route.

## 30. BLUEFALL HIGHLANDS — The Headwater Crown

**Atlas code:** BH-01  
**Proposed placement:** high northern or north-central Vesper watershed  
**Existing identity:** headwater routes and converging valleys

### Physical form

Cold highlands with glacial basins, alpine lakes, snowfields, exposed pale rock, steep tributary valleys, and broad headwater plateaus.

### Ecology

- cold-adapted grasses and low plants;
- cushion plants and lichens;
- conifer-like highland forests at lower elevations;
- seasonal alpine flowering;
- cold-water aquatic life in lakes and streams.

### Signature feature

**Bluefall Steps:** a sequence of alpine lakes and falls marking the headwaters.

### Environmental behavior

Snow accumulation and meltwater produce seasonal river pulses. Highland storms can bring heavy snow or rain. Glacial or periglacial landforms should be used only at elevations where the climate supports them.

### Map identity

A watershed and converging-valley map. The highland is important because it affects distant downstream regions, not simply because it is elevated.

## 31. SHARDSTONE UPLANDS — The Broken Table

**Atlas code:** SU-01  
**Proposed placement:** uplifted plateau on the Vesper Continent  
**Existing identity:** exposed plateau and broken tableland

### Physical form

Pale stone shelves, stepped mesas, faceted mineral outcrops, karst depressions, and broad exposed surfaces. The Broken Table is a distinctive flat-topped formation split by a deep erosion line.

### Ecology

- hardy plateau shrubs;
- sparse grasses;
- lichens on exposed rock;
- spring-fed vegetation near sinkholes;
- cave and fissure fauna;
- seasonal pools in closed depressions.

### Signature feature

**The Broken Table:** a wide flat-topped plateau separated by an erosion line.

### Environmental behavior

Groundwater moves through fractures and solution channels. Springs can appear at the base of rock layers. Surface streams may disappear into sink depressions and re-emerge elsewhere.

### Map identity

A landmark and exposed-space map. The terrain should be visually distinct from the dark basalt spine, cold Bluefall Highlands, and copper-colored Emberfold terraces.

---

# PART IX — THE SIX FLAGSHIP MAPS AS ONE PLANETARY SYSTEM

## 32. How the six maps connect geographically

The six flagship maps should feel as though they belong to the same world atlas even when they are far apart.

| Flagship map | Parent atlas identity | Planetary role | Connection to other regions |
|---|---|---|---|
| The Long Wind | Windcut Steppe | Interior rain-shadow grassland and overland corridor | Receives water from Vesper headwater systems but lies in a drier basin |
| The Threaded Isles | Vesper Shoals | Archipelagic belt and shallow-water crossing network | Connects Vesper coastal records to Shattered Crown navigation routes |
| The Divided Current | Siltwake Delta | Main lower-river and estuary system | Receives sediment and freshwater from inland Vesper watersheds |
| The Black Divide | Basalt Spine | Main central mountain barrier | Separates watersheds and shapes highland climate |
| The Still Mirror | Mirrorfen | Groundwater-fed fen basin | Receives seepage and drainage from nearby uplands and aquifers |
| The Copper Steps | Emberfold Escarpment | Ancient volcanic terraces | Belongs to the Crown-side or Vesper-margin volcanic province |

### 32.1 Long Wind versus Still Mirror

These are contrasting expressions of the same continental climate system.

The Long Wind is in a drier interior position, where descending air, rain shadows, and distance from moist coastlines limit rainfall. Still Mirror is in a lower basin where groundwater and surrounding drainage maintain wetland conditions.

The two can therefore look dramatically different without requiring two unrelated planetary climates.

### 32.2 Divided Current versus Threaded Isles

Both are water-dominated maps, but their physical systems differ:

- Divided Current is a river and sediment system where freshwater flows toward the sea and divides into channels.
- Threaded Isles is an ocean shelf and island-crossing system shaped by tides, waves, currents, reefs, and sea-level history.

They should not use the same generic blue-water art language or identical gameplay abstractions.

### 32.3 Black Divide versus Copper Steps

Both contain dark volcanic rock, but their topographic structures differ:

- Black Divide is a long fractured mountain barrier with passes.
- Copper Steps is a sequence of layered basalt benches, broad terraces, and multiple elevation transitions.

One is a barrier and crossing map; the other is a connected multi-level landscape.

## 33. Regional continuity and the atlas

Every map should connect to the broader atlas through at least three things:

1. A recognizable parent geography.
2. A coherent water, climate, or geological relationship to nearby regions.
3. A historical reason why people have mapped, named, visited, or contested the place.

Do not make the entire planet look like six disconnected game levels placed on one globe.

---

# PART X — ECOLOGY AND LIFE

## 34. Ecological design principles

The world is inhabited. It should feel biologically active before the player arrives.

However, the current canon does not settle the exact intelligent species, evolutionary history, or complete biology of Vorava. This dossier does not lock those decisions.

The ecosystem should be designed from habitat and energy flow outward:

- producers capture sunlight or other available energy;
- herbivores and small consumers use local vegetation;
- predators and scavengers occupy niches;
- decomposers return nutrients to soil and water;
- migration links seasonal habitats;
- rivers, wetlands, shelves, forests, and dry basins support different communities.

The animal and plant forms should feel alien enough to establish a distinct world, but the ecology should still make sense.

## 35. Proposed vegetation families

The following are art and ecology proposals. Their common names can be replaced after a dedicated species-naming pass.

| Proposed family | Habitat | Visual and ecological role |
|---|---|---|
| Windlace grasses | Windcut Steppe | Long, directional blades that form broad wind-bent bands and protect soil |
| Drawbank shrubs | Steppe drainage lines | Deep-rooted shrubs that stabilize episodic washes |
| Tideglass mats | Glasswater Shelf and shallow Crown coasts | Low reef-associated or mineral-binding growth visible in pale shelf water |
| Crown canopy trees | Shattered Crown sheltered slopes | Wind-shaped forest with uneven crowns and dark volcanic soil |
| Reedglass stems | Reedglass Marsh | Tall hollow or translucent reed structures that create vertical landmarks |
| Mirrorfen sedges | Still Mirror | Parallel ridges and dense wetland ground cover |
| Siltroot plants | Divided Current | Root systems that stabilize sediment islands and natural levees |
| Copper lichen | Copper Steps and Basalt Spine | Slow-growing surface organisms that color old rock |
| Saltmat crusts | Whitepan | Microbial or plant-like crusts around wet mineral margins |
| Redglass scrub | Redglass Barrens | Low drought-resistant plants with pale or waxy leaves |
| Bluefall cushion flora | Bluefall Highlands | Low compact vegetation adapted to cold, wind, and short growing seasons |
| Shardstone spring plants | Shardstone Uplands | Localized plant communities around springs, sinkholes, and dissolved-rock drainage |

### 35.1 Vegetation structure should explain terrain

Aerial vegetation patterns should reveal water and wind:

- dense plant growth follows reliable water;
- sparse growth appears on exposed ridges and saline centers;
- reeds cluster in slow shallow water;
- forest canopy is broken by drainage corridors and rock outcrops;
- steppe grasses align with prevailing winds;
- cold uplands show lower, more compact vegetation;
- salt-flat centers remain mostly bare while the margins support specialized life.

## 36. Proposed animal and marine families

The final species roster needs a dedicated creature-design pass. These are ecological roles first, not locked species names.

### Steppe and open uplands

- medium and large migratory grazers that follow seasonal grass growth;
- burrowing small herbivores and insectivores;
- soaring scavengers and long-distance predators;
- ground-nesting or mound-building species using the grass bands.

### Forest and humid lowlands

- canopy-dwelling pollinators;
- climbing herbivores;
- ground-foraging omnivores;
- large seed-dispersing animals;
- predators that follow river corridors and forest edges.

### Wetlands and deltas

- filter-feeding aquatic organisms;
- amphibious grazers;
- fish or fish-like migratory species;
- reed-nesting birds or flying fauna;
- scavengers that follow seasonal floodwaters.

### Volcanic and mineral uplands

- crevice-dwelling reptiles or equivalent cold-blooded fauna;
- rock-climbing grazers;
- small cave and fissure species;
- insects or pollinators tolerant of sparse vegetation.

### Coastal and oceanic environments

- reef grazers;
- shelf predators;
- migrating open-water animals;
- deep-water species associated with upwelling zones;
- coastal nesting or roosting colonies.

### 36.1 A living world's migrations

At least a few major migrations should connect regional maps:

- seasonal grazer movement from Long Wind toward water-bearing corridors;
- wetland migrations between Siltwake, Mirrorfen, and Reedglass habitats;
- marine migration along the Shattered Crown and Vesper shelves;
- highland movement following snowmelt and seasonal food availability.

These can be environmental storytelling and ambient movement. They should not clutter competitive play or cover critical map information.

---

# PART XI — RESOURCES AND GEOLOGICAL WEALTH

## 37. Resource geography should follow geology

VORAVA's resources should not appear as evenly sprinkled game collectibles. Deposits should have a clear geological, ecological, or hydrological reason to exist.

Possible world resource families include:

| Resource family | Likely origin | Regional associations |
|---|---|---|
| Freshwater access | Rivers, springs, alpine lakes, shallow aquifers | Bluefall, Mirrorfen, river valleys |
| Biomass and food | Productive soils, vegetation, aquatic ecosystems | Mosswake, Siltwake, Reedglass, Long Wind |
| Construction stone | Resistant bedrock, basalt, sandstone, limestone | Basalt Spine, Copper Steps, Shardstone |
| Copper and metal ores | Hydrothermal systems, volcanic flow tops, altered igneous rock | Emberfold, selected Redglass uplands |
| Salts and evaporites | Closed basins, brines, evaporation | Whitepan |
| Mineral aggregates | Weathered uplands, alluvial fans, sediment layers | Redglass, Shardstone |
| Marine resources | Reefs, shelves, upwelling zones | Glasswater, Threaded Isles, Crown coast |
| Rare geological materials | Specific intrusive, volcanic, or metamorphic zones | Selected Crown provinces and Vesper uplands |

The game should begin with only a small playable resource set. The full atlas can contain many scientifically plausible materials without forcing players to manage every one.

### 37.1 The difference between a deposit and a resource node

A geological deposit can exist in the world without being a useful gameplay resource.

To become a playable resource site, it should have:

- a visible and stable location;
- a clearly communicated resource type;
- a reason it matters;
- a defined extraction or use model;
- a fair access relationship for both players;
- a way for opponents to contest or deny it;
- a limit or cost that prevents one deposit from deciding the game automatically.

### 37.2 Resource value should be local and strategic

A freshwater spring can be more important in Whitepan than in a humid forest. Construction stone can matter more near the Copper Steps than in an alluvial delta. A reef or shoal can have high ecological value without being a valuable terrestrial resource site.

The same resource can have different strategic meaning in different regions because of scarcity, connectivity, and terrain.

---

# PART XII — NATURAL EVENTS AS A PLANETARY SYSTEM

## 38. The world's environmental clock

Natural events should arise from several time scales:

| Time scale | Examples | World impact |
|---|---|---|
| Daily | Wind, temperature, local tides, fog | Atmosphere and local visibility |
| Multi-day | Storm systems, rainfall fronts, high tide windows | Temporary water and weather changes |
| Seasonal | Monsoon, dry season, snowmelt, wildfire season | Regional resource and access changes |
| Annual or multi-annual | Siltturn overlap, unusual river discharge, strong seasonal anomaly | Broader shifts in coastal and lowland geography |
| Geological | Earthquakes, volcanic episodes, major landslides, uplift | Long-term changes to landforms and atlas records |

A world event should have a cause, an affected area, a duration, a visible signal, and a known class of consequences.

## 39. Six flagship regions, six distinctive natural systems

These proposals continue the user's request that each of the six major map areas should feel different. They are environmental design hypotheses, not final in-match rules.

### 39.1 The Long Wind — Crosswind fronts and steppe dust

**System:** broad seasonal wind fronts travel across the open steppe.

What happens:

- grass bands bend in one dominant direction;
- dry channels lift dust during strong gusts;
- shallow drainage depressions collect temporary water after rain;
- windbreak groves and low ridges create localized shelter;
- dry-season vegetation can support occasional wildfire.

What makes it distinctive: players can read the wind system from vegetation and dust movement. The landscape's most visible natural force is horizontal.

What not to do: do not let decorative wind push units or change combat outcomes unless the rules explicitly implement a fair, symmetric wind system.

### 39.2 The Threaded Isles — Siltturn tide windows

**System:** the two-moon tide cycle interacts with seasonal storms and sediment movement.

What happens:

- shallow sand crescents become more exposed during certain tide windows;
- reef flats emerge visually;
- strong currents form through some narrow passages;
- lagoons and sheltered channels respond differently from exposed coastlines;
- storm surge can redistribute sand along the outer islands.

What makes it distinctive: the coastline has a readable tide calendar and the map can offer preselected Siltturn variants.

What not to do: do not randomly close the only route during a live ranked match.

### 39.3 The Divided Current — Flood pulses and distributary shifts

**System:** seasonal runoff from the Vesper highlands produces flood pulses that reach the lower delta.

What happens:

- the main trunk river rises;
- distributary flow changes relative strength;
- sediment is deposited on bars and islands;
- backwater and tidal effects reach farther upstream;
- older channels may become wet again during unusually high-water periods.

What makes it distinctive: the river is the region's moving geographic memory. Its changes occur over longer periods than a single storm.

What not to do: do not draw all channels as equally active or randomly reroute them every match.

### 39.4 The Black Divide — Orographic storms and pass weather

**System:** moist air rises along the mountain spine, creating localized storms, cloud build-up, and strong winds through saddles.

What happens:

- one pass may become clouded before another;
- exposed ridges experience stronger winds;
- snow or rain varies with elevation;
- freeze-thaw cycles loosen rock on steep slopes;
- seismic events can produce local rockfall in selected corridors.

What makes it distinctive: the mountain creates its own weather and makes the sky visibly interact with the terrain.

What not to do: do not hide a pass or create a surprise avalanche that decides a competitive result without warning and response.

### 39.5 The Still Mirror — Groundwater pulses and fen blooms

**System:** seasonal recharge alters the water table and spring output in the basin fen.

What happens:

- the Spring Eye strengthens after recharge;
- pool edges expand or contract gradually;
- sedge ridges become more visually distinct during growth periods;
- mineral-rich groundwater produces localized color differences;
- seasonal blooms attract wetland fauna.

What makes it distinctive: the land changes through water beneath the surface, not only through storms overhead.

What not to do: do not create tiny, ambiguous changes in passability that players cannot see at match zoom.

### 39.6 The Copper Steps — Thermal winds and terrace runoff

**System:** strong surface heating and steep terrace relief produce daily upslope and downslope winds, while storms create concentrated runoff over the basalt benches.

What happens:

- dust moves along terrace faces;
- sheltered ledges retain sparse vegetation;
- runoff gathers in gullies and spills over resistant flow edges;
- rare seismic or storm-triggered rockfalls create fresh scree;
- mineral seams weather and oxidize, changing their color slowly over long periods.

What makes it distinctive: the region's daily rhythm is vertical. Heat, slope, and runoff create the character of the escarpment.

What not to do: do not make old basalt terraces glow with active lava or erupt constantly.

## 40. Planet-wide environmental events

Additional systems can appear in other atlas regions:

- **Monsoon shift:** the tropical rain belt migrates and changes the wet/dry timing of low-latitude coasts.
- **Cold current bloom:** coastal upwelling increases marine productivity and changes the appearance of shelf waters.
- **Whitepan inundation:** infrequent storm runoff temporarily fills the closed basin.
- **Highland meltwater surge:** warmer seasons increase downstream flow.
- **Forest stormfall:** strong winds open small clearings in old forest canopies.
- **Crown volcanic unrest:** rare and localized activity in geologically active parts of the archipelago.
- **Seismic shaking:** a regional tectonic event that may trigger landslides in already unstable terrain.
- **Coastal fog season:** cold water and humid air create persistent fog near selected shelves.

### 40.1 Fairness and event design

A competitive event needs:

1. A visible warning or forecast.
2. A known class of possible effects.
3. A clearly mapped affected area.
4. A predictable duration or termination rule.
5. Counterplay or a chance to prepare.
6. A deterministic seed or disclosed scenario selection for ranked play.
7. A post-event explanation of what changed.

The player should feel that they adapted to the world, not that a random number generator picked a winner.

---

# PART XIII — CULTURES, SETTLEMENTS, AND THE HISTORY OF THE ATLAS

## 41. An inhabited planet before the player

The existing canon describes a planet whose inhabitants developed local knowledge of water, routes, seasons, landmarks, and regional boundaries long before a shared planetary atlas existed.

This should remain a central principle. The First Measure did not invent geography or bring knowledge to an ignorant world. It created a framework for comparing multiple already sophisticated regional systems.

### 41.1 Regional knowledge traditions

Different environments produce different ways of describing place:

- Steppe communities use wind direction, long ridge sequences, grass movement, and shelter points.
- Island navigators use current seams, water color, reef lines, channel depth, and landmark alignments.
- Delta communities use floodmarks, channel history, sediment, vegetation, and seasonal flow.
- Highland communities use snowmelt, springs, lake outlets, passes, and weather windows.
- Fen communities use stable hummocks, spring locations, vegetation ridges, and water-table conditions.
- Terrace communities use bench names, ascent paths, slope stability, and water-collection places.
- Basin communities use spring locations, mineral margins, ephemeral pools, and the timing of evaporation.

This is not just background lore. It explains why regional names differ and why maps can disagree without one community necessarily being wrong.

## 42. The four established eras

### Era I — First Measure

Before the shared atlas, communities maintained local route marks, water records, seasonal calendars, ridge names, and coastal charts.

The First Measure coalition attempted to create a common reference system without erasing regional records.

### Era II — Open Register

A shared atlas became useful for route comparison, passage agreements, boundary records, and long-distance coordination.

Over time, the Register gained institutional power. Its classifications could affect access rights, tolls, resource agreements, and which route descriptions were considered official.

### Era III — Broken Register

A disruptive Siltturn exposed weaknesses in the shared charts. Some recorded channels and shallow passages no longer matched what people encountered. Some routes had been treated as permanent when they were seasonal or had shifted over time.

Regional groups disagreed about how to correct the records.

### Era IV — Revision Years

The atlas continued, but competing survey traditions maintained different revisions. Chartered surveys, public records, local testimony, and strategic contests became ways to decide which map interpretation would be recognized for a given agreement.

This is the present narrative frame.

## 43. Settlements and built environments

The world bible should eventually contain a coherent settlement atlas. Settlements should follow water, terrain, safety, resources, and transport.

Suggested settlement forms:

| Environment | Settlement form | Why it exists |
|---|---|---|
| Long Wind | Low clustered stations around springs and route stones | Long-distance travel across open steppe |
| Threaded Isles | Small harbor villages, sheltered lagoon settlements, navigation stations | Safe passage and maritime exchange |
| Divided Current | Raised levee towns, riverbank platforms, estuary settlements | Freshwater, transport, fisheries, fertile floodplain |
| Black Divide | Pass stations, valley towns, seasonal shelters | Control and maintenance of mountain crossings |
| Still Mirror | Raised walkways, spring-side settlements, firm-ground hamlets | Stable access across wetland |
| Copper Steps | Terrace settlements, water cisterns, cliffside survey sites | Stable benches and access to mineral seams |
| Whitepan | Spring-margin stations and seasonal mineral camps | Freshwater and basin resources |
| Redglass | Low-density mining and survey stations | Mineral records and exposed terrain |
| Bluefall | Lake-edge observatories and highland settlements | Watershed management and seasonal water knowledge |

These are settlement patterns, not named cities. A later cultural pass should create specific communities with their own languages, architecture, materials, and history.

## 44. Competitive conflict in the world's narrative

The world bible currently frames map contests as route charters, survey disputes, shared-access agreements, and stewardship records. The new VORAVA core vision adds territorial competition, fortification, attacks, and defense.

These can coexist if the narrative distinguishes between:

- local communities and long-term settlement;
- rival player-controlled charter organizations or polities;
- temporary competitive claims;
- resource access and stewardship rights;
- infrastructure that protects a holding or route;
- the larger civilian world that exists beyond a match.

The final player faction model remains open. Do not introduce a universal empire, species, political system, or villain simply to justify conflict. Rival powers should have understandable reasons for expansion and defense, and the planet's regional communities should retain agency and history.

---

# PART XIV — THE CONTINUOUS ZOOMABLE PLANETARY ATLAS

## 45. The map is one continuous world

VORAVA's map interface should behave like a planetary atlas with Google Maps-style navigation and progressive detail.

The user should be able to zoom from the full planet to a continent, then to a region, and then to local terrain without feeling as though the game has switched to an unrelated map.

The same place must preserve its identity through every scale. A named region selected at global view remains selected as the camera moves down through its coastlines, subregions, resource sites, paths, structures, and local terrain.

This is a world-space continuity requirement, not a cosmetic transition.

## 46. Semantic zoom hierarchy

The following zoom bands are proposed design levels. They are not Google Maps' actual numeric zoom values.

| Semantic level | What appears | Typical labels | Player purpose |
|---|---|---|---|
| **L0 — Planet** | Globe, oceans, continents, polar regions, major climate colors, two moons in contextual views | Vorava, Vesper, Shattered Crown, major ocean names | Understand the whole world |
| **L1 — Hemisphere** | Continental silhouettes, broad current systems, latitudinal climate bands, major island arcs | Vesper Continent, Crown Deep | Compare macro-geography |
| **L2 — Macro-region** | Mountain skeleton, major river basins, shelves, deep-water boundaries, large biomes | Vesper Divide, Bluefall Highlands, Crown Caldera | Choose a region or understand regional relationships |
| **L3 — Regional atlas** | Full regional outlines, towns, broad routes, major landmarks, resource belts, watershed boundaries | The Long Wind, Threefold Confluence, Black Divide | Understand the map's strategic identity |
| **L4 — Subregion** | Smaller landform divisions, passes, distributaries, shelves, forest clearings, local resource districts | Low Gate, Reedhook Reach, Spring Eye | Plan expansion and local strategy |
| **L5 — Tactical locality** | Individual holdings, roads or trails, structures, fortifications, units, ownership boundaries, precise local terrain | Stable local feature names and tactical callouts | Resolve conflict and construction decisions |
| **L6 — Close inspection** | Structure condition, resource feature detail, local elevation, vegetation texture, terrain subfeatures | Inspection labels and object details | Inspect a selected object without losing map context |

### 46.1 What must change between zoom levels

At every level, the map should do four things:

1. Add useful geographic detail.
2. Add only the labels that matter at that scale.
3. Change symbol size and visual density without losing meaning.
4. Preserve the user's selected region or object.

Do not draw the entire planet's river network, every settlement, and every structure at once. Broad views should show broad information; local views should show local information.

### 46.2 Suggested vector-layer architecture

The browser implementation should favor a vector map system. Vector data lets the client render features at changing scales, style layers differently by zoom, and inspect selected map features.

Recommended conceptual layers:

- planetary sphere and coastline;
- elevation and bathymetry;
- tectonic and geological provinces;
- climate and biome regions;
- ocean-current and major-wind overlays;
- river and watershed networks;
- regional and local boundaries;
- settlements and landmarks;
- resource deposits;
- ownership and influence;
- supply or connectivity;
- fortifications and infrastructure;
- units and active orders;
- weather and natural-event overlays;
- labels and historical annotations.

A base geography layer should be separate from live match-state layers. Ownership, resources, units, and structure damage can change during a match; tectonic plates, mountain ranges, and the underlying coastline should not be reconstructed every time.

### 46.3 Stable geography identifiers

Every region, river, island, landmark, route, and structure needs a stable ID. A feature should not receive a new identity simply because the player zooms in or because the map renderer swaps to a more detailed geometry.

A hierarchy can associate:

- planet ID;
- continent or archipelago ID;
- macro-region ID;
- regional map ID;
- subregion ID;
- local feature ID;
- object or structure ID.

A local feature should retain a reference to its parent region and its world coordinates.

### 46.4 Globe-to-local transitions

The global atlas may use a globe or globe-like projection. Regional play can use a local projection suitable for tactical geometry. The transition must preserve location and orientation.

Recommended behavior:

- zoom toward the cursor or selected location;
- smoothly transition from globe orientation to a local map projection;
- keep the selected feature highlighted;
- fade in detail rather than popping every label at once;
- offer a persistent minimap or overview panel;
- let players jump back to the planet view at any time.

The system should not imply that the player has changed planet or entered a separate arena when they are simply zooming.

---

# PART XV — ART DIRECTION AND VISUAL DIFFERENTIATION

## 47. The planet's overall visual signature

VORAVA should look like an illustrated planetary atlas, not a generic fantasy map and not a real-world satellite screenshot.

Its identity comes from the combination of:

- mineral and stone color palettes;
- clearly readable relief and bathymetry;
- unusual but coherent island and coastline shapes;
- vivid vegetation and environmental color;
- survey marks and historical annotations;
- map labels that explain rather than clutter;
- precise competitive overlays distinct from decorative art.

The current Theme Bible's principle remains controlling: **beauty is the world; precision is the game**.

## 48. Global color families

Use environmental colors to distinguish geography while preserving tactical contrast.

| Region family | Dominant colors | Secondary details |
|---|---|---|
| Vesper Continent overview | Moss, olive, ochre, blue-grey, pale stone | River turquoise, mineral gold |
| Shattered Crown | Basalt, deep indigo, pale reef, forest green | Cinder and copper mineral accents |
| Threaded Isles | Deep ocean blue, turquoise shelves, pale sand | Reef darks, navigation-stone grey |
| Long Wind | Olive grass, ochre, warm earth | Chalk stone, muted sky blue |
| Divided Current | Blue-green water, silt tan, reed green | Floodmark stone, sediment gold |
| Black Divide | Graphite, cool grey, lichen green | Pale pass stone |
| Still Mirror | Dark green water, blue-grey pools, bronze reeds | Pale sedge and mineral highlights |
| Copper Steps | Basalt charcoal, burnt earth, copper | Pale dust, sparse lichen |
| Whitepan | Chalk, white salt, pale beige | Mineral pool blue-green |
| Redglass | Rust red, iron brown, dark slate | Amber mineral facets |
| Bluefall | Glacier grey, slate blue, chalk white | Restrained turquoise |
| Broken Table | Pale stone, mauve-grey, mineral gold | Violet-grey shadows |

### 48.1 Tactical color separation

Ownership, threats, friendly and hostile units, resources, and warnings must use a separate functional color system. Environmental red must not be confused with the enemy color. Pale water must not wash out white markers. Dark forest shadows must not look like fog-of-war.

Every important state should have more than one visual channel: color plus outline, shape, icon, texture, or label.

## 49. Terrain detail by visual scale

### Planet scale

Use simplified color masses and relief silhouettes. Do not show tiny rivers, roads, or settlements.

### Continental scale

Show major mountain skeletons, large watersheds, shelves, and climate zones. Use broad labels and subtle contours.

### Regional scale

Reveal the region's recognizable physical form: distributaries, reef rings, mountain passes, terraces, forest clearings, or salt crust.

### Local scale

Reveal playable landform boundaries, resource sites, built structures, routes, and tactical terrain classes.

### Close inspection

Show texture, material, weathering, vegetation, structure damage, and other detail. These details are for inspection and identity; they do not automatically create new rules.

---

# PART XVI — GAMEPLAY TRANSLATION WITHOUT PREMATURE RULE LOCKING

## 50. Geography should create opportunities and trade-offs

The planet must support the living-world competitive core:

- expanding across land;
- gaining access to resources;
- attacking rival holdings;
- fortifying valuable locations;
- maintaining routes and networks;
- spreading power across multiple regions;
- responding to natural events;
- using geography to create alternate plans.

The exact rules remain open. The planetary model should make those systems possible without forcing a specific engine.

### 50.1 Land value

Land value should emerge from:

- resource access;
- freshwater availability;
- defensible position;
- connection to the wider network;
- access to routes and crossings;
- construction potential;
- regional scarcity;
- exposure to hazards.

Area alone should not determine value. A large bare salt flat may be less productive than a small spring-fed valley.

### 50.2 Expansion and network risk

The world should make expansion meaningful but not free.

A larger area can create:
- more resources;
- more route options;
- more potential infrastructure;
- more strategic pressure on the opponent.

It can also create:
- longer connections;
- more vulnerable borders;
- more locations requiring defense;
- higher maintenance or attention demands;
- more opportunities for opponents to disrupt the network.

This is a world-level design principle, not a proposed exact upkeep formula.

### 50.3 Fortification placement

The geography should provide natural reasons to fortify:

- mountain passes;
- river crossings;
- resource-processing sites;
- island harbors;
- terrace junctions;
- local springs;
- network nodes.

However, not every visible landmark should become a fortress location. A fortification must have a clear purpose and answerable counterplay.

### 50.4 Natural events and ranked integrity

A natural event can change what is valuable without secretly changing the rules.

The atlas should separate:
- permanent geography;
- seasonal climate;
- pre-match environmental scenario;
- live match weather, if ever approved;
- rare world-history changes.

Ranked maps should use disclosed and reproducible environmental states. A dramatic environmental event may be suitable for a scenario or casual mode without becoming a mandatory feature of competitive play.

---

# PART XVII — PLANETARY RESEARCH AND PRODUCTION ROADMAP

## 51. The next design passes

The dossier gives a coherent proposed planet, but the following work should turn it into an actual master atlas.

### Pass 1 — Global globe layout

Produce a single world map with:
- equator and proposed First Measure Meridian;
- Vesper Continent outline;
- Shattered Crown outline;
- archipelagic belt;
- main ocean basins;
- latitude bands;
- major mountain skeleton;
- major river systems;
- major closed basins;
- approximate climate belts.

Acceptance: every existing region can be placed on the globe without contradiction.

### Pass 2 — Tectonic reconstruction

Produce:
- plate boundary map;
- subduction direction;
- collision zones;
- rift zones;
- volcanic arc;
- old flood-basalt province;
- uplifted plateau;
- major fault basins.

Acceptance: every major landform has a plausible geological cause.

### Pass 3 — Climate and ocean circulation

Produce:
- prevailing wind belts;
- seasonal rain-belt migration;
- major surface currents;
- upwelling zones;
- broad wet/dry climate belts;
- highland precipitation and rain shadows;
- storm-track regions.

Acceptance: each of the fourteen atlas identities has a believable climate and moisture source.

### Pass 4 — Watersheds and bathymetry

Produce:
- major river basins;
- headwaters;
- drainage divides;
- closed basins;
- deltas and estuaries;
- lakes and groundwater-fed wetlands;
- shelf breaks and deep-water contours.

Acceptance: rivers flow downhill, deltas have upstream sources, fens have water sources, and closed basins have no invented ocean outlet.

### Pass 5 — Biome and ecology atlas

Produce:
- biome polygons;
- vegetation structure;
- representative flora;
- representative fauna;
- migration corridors;
- marine habitat belts;
- disturbance regimes.

Acceptance: the ecology follows water, temperature, soils, elevation, and seasonality.

### Pass 6 — Cultural and settlement atlas

Produce:
- named communities and cities;
- settlement patterns;
- regional naming conventions;
- materials and architecture;
- mapmaking traditions;
- local calendars;
- trade and passage history.

Acceptance: no region exists only because the competitive map needs an arena.

### Pass 7 — Six flagship map production

Each flagship map receives:
- regional elevation model;
- hydrology and passability layers;
- local landmarks;
- resource candidates;
- environmental-event profile;
- zoom-level content list;
- map-specific competitive tests.

Acceptance: the map's geography is consistent with the global planet and its unique strategic identity.

### Pass 8 — Interactive planetary atlas

Implement:
- stable feature IDs;
- vector geometry and semantic zoom;
- globe-to-local transition;
- persistent selection;
- overview and minimap;
- separate gameplay overlays;
- scalable labels;
- reduced-motion and contrast options.

Acceptance: players can move from planet to local detail without losing orientation or feature identity.

## 52. Planet QA checklist

Before any global map or region is treated as final, check:

### Astronomy and climate
- Does the star/orbit/tilt model support the desired climate range?
- Are day, year, and seasonal calendars internally consistent?
- Are the two moon orbits stable in a numerical model?
- Are tidal effects described at plausible magnitudes?
- Does the Siltturn combine moon tides with seasonal weather without claiming that tides create the seasons?

### Geology
- Do mountains follow tectonic and uplift structures?
- Do volcanic arcs align with subduction or another clear volcanic mechanism?
- Do basalt terraces have old flow histories and erosion?
- Do salt basins have closed drainage and evaporation?
- Do karst features sit on soluble rock?
- Are landslides and rockfalls restricted to suitable slopes?

### Hydrology
- Do headwaters start in highlands?
- Do tributaries merge consistently?
- Does the Siltwake trunk reach its delta?
- Are delta distributaries downstream of the trunk?
- Do wetlands have persistent water inputs?
- Are closed basins actually closed?
- Are ocean shelves and deep-water boundaries continuous?

### Ecology
- Does forest occur where moisture and temperature support it?
- Are steppe and desert separated by climate and soil conditions?
- Do wetlands have a persistent water supply?
- Are vegetation zones coherent with salinity and elevation?
- Do migration routes connect suitable seasonal habitats?

### Visual and gameplay clarity
- Are permanent and seasonal features distinguished?
- Does zoom reveal useful detail at each scale?
- Are decorative details clearly separated from gameplay rules?
- Are resources distinct from visually similar environmental features?
- Are landmarks stable and recognizable?
- Does the minimap preserve the regional layout?
- Can all critical game states be read without relying on hue alone?

---

# PART XVIII — OPEN DECISIONS AND CANON TO LOCK LATER

## 53. High-priority open decisions

The next planetary design pass should resolve these questions before art production scales up.

| Priority | Decision | Why it matters | Suggested next action |
|---|---|---|---|
| P0 | Exact global positions of Vesper and the Shattered Crown | All regional climate and ocean logic depends on it | Draw the global globe and assign latitude/longitude ranges |
| P0 | Final placement of Copper Steps | Existing files mention both the Shattered Crown volcanic province and Vesper volcanic margin | Choose one parent province or explicitly define it as an adjacent cross-margin region |
| P0 | Main Vesper mountain and watershed orientation | Determines the Long Wind, Whitepan, Bluefall, and Siltwake relationships | Draw the mountain skeleton and drainage divides |
| P0 | Exact moon masses, distances, and periods | Determines whether the Siltturn model is physically plausible | Run a two-moon orbital and tide-raising calculation |
| P1 | Ocean basin and current names | Helps global navigation and climate | Name only after coastline and circulation maps are fixed |
| P1 | Global atmosphere and climate baseline | Sets regional rainfall and biomes | Confirm with a simplified energy-balance and circulation model |
| P1 | Major river names and lake outlets | Creates a coherent atlas and settlement history | Draw and label the main watersheds |
| P1 | Species and intelligent inhabitants | Affects scale, architecture, tools, and lore | Create a separate biology and culture bible |
| P2 | Detailed settlement roster | Makes the planet inhabited and historically specific | Build a settlement atlas after geography is stable |
| P2 | Exact resource roster | Prevents the economy from driving arbitrary geography | Test a small set of resources against regional scarcity |
| P2 | Siltturn frequency and calendar | Affects narrative and optional scenarios | Define a published ephemeris only after moon parameters are validated |

## 54. Things the dossier deliberately does not lock

- The exact intelligent species and their biology.
- The final names of oceans, major rivers, mountain peaks, and cities beyond existing canon.
- The exact position of the Prime Meridian.
- The precise star class and luminosity.
- Exact mountain elevations and ocean depths.
- Exact atmospheric chemical composition.
- Exact moon sizes and stable orbital elements.
- The frequency and severity of natural disasters.
- Resource extraction rates or economy formulas.
- Gameplay effects for terrain, elevation, tides, weather, rivers, or structures.
- The final political system or faction roster.

These are not omissions. They are the remaining design decisions that require a more precise global map, scientific checks, or separate gameplay experiments.

---

# PART XIX — RESEARCH SOURCES AND DESIGN TRANSLATIONS

The following sources support the physical systems used in this dossier. They are scientific references and design analogues; they do not prove that the proposed fictional values are correct or that a particular gameplay mechanic will be fun.

## 55. Planetary habitability, rotation, and climate

1. [NASA — Tilting Toward Habitability](https://science.nasa.gov/blogs/science-news/2025/06/20/tilting-toward-habitability/), 20 June 2025. Discusses research using climate simulations to examine how day length, axial tilt, and orbital parameters affect the habitability of Earth-like planets. **Design translation:** do not choose planetary rotation and axial tilt only for aesthetics; they help determine the climate system.
2. [NASA Goddard — Characterizing Exoplanet Habitability](https://arxiv.org/html/1911.04441v1). Reviews how mass, radius, stellar type, orbital distance, eccentricity, obliquity, rotation, atmosphere, and interior all contribute to habitability. **Design translation:** an Earth-like planet needs a consistent star-orbit-atmosphere system, not just a convenient temperature.
3. [NASA — Oceans, Beaches, Cosmic Shorelines](https://science.nasa.gov/universe/exoplanets/oceans-beaches-cosmic-shorelines-our-changing-views-of-habitable-planets/). Explains the habitable-zone concept and why atmospheric and stellar context matter. **Design translation:** keep the star type and orbital energy source explicit when choosing the planetary climate.

## 56. Atmospheric circulation and climate

4. [NOAA — Global Atmospheric Circulations](https://www.noaa.gov/jetstream/global/global-atmospheric-circulations). Describes Hadley, Ferrel, and polar cells and the role of planetary rotation and uneven heating. **Design translation:** broad wet/dry belts and prevailing winds should be coherent across the globe.
5. [NOAA — Climate Zones](https://www.noaa.gov/jetstream/global/climate-zones). Summarizes tropical, dry, subtropical, continental, polar, and highland climate patterns. **Design translation:** use climate categories as a starting point, then bend them around oceans and terrain.
6. [NOAA Climate.gov — Annual Migration of the Tropical Rain Belt](https://www.climate.gov/news-features/understanding-climate/annual-migration-tropical-rain-belt). Explains the seasonal migration of the tropical rain belt and its influence on wet and dry seasons. **Design translation:** tropical rainfall should move seasonally rather than remain a fixed equatorial strip.
7. [NOAA NESDIS — What Are Trade Winds?](https://www.nesdis.noaa.gov/about/k-12-education/atmosphere/what-are-trade-winds). Explains trade winds and their role in storm and moisture transport. **Design translation:** regional wind patterns should influence steppe vegetation, navigation traditions, and ocean currents.

## 57. Oceans and currents

8. [NOAA Ocean Exploration — What Causes Ocean Currents?](https://oceanexplorer.noaa.gov/ocean-fact/currents/). Describes wind-driven surface circulation, Coriolis effects, density-driven deep circulation, tidal currents, and topographic constriction. **Design translation:** the Shattered Crown and Threaded Isles should have local currents related to wind, depth, and island geometry.
9. [NOAA National Ocean Service — Surface Ocean Currents](https://oceanservice.noaa.gov/education/tutorial_currents/04currents2.html). Explains trade winds, westerlies, Coriolis deflection, and surface circulation. **Design translation:** global currents should be compatible with the planetary rotation and wind belts.
10. [NOAA National Ocean Service — Boundary Currents](https://oceanservice.noaa.gov/education/tutorial_currents/04currents3.html). Explains gyres and differences between strong western boundary and broader eastern boundary currents. **Design translation:** ocean currents can create warm and cold coastal effects that influence the regional climate.

## 58. Tectonics, volcanoes, and landforms

11. [USGS — Understanding Plate Motions](https://pubs.usgs.gov/gip/dynamic/understanding.html). Describes divergent, convergent, and transform boundaries; subduction; volcanic island arcs; rifts; and continental collision. **Design translation:** the Shattered Crown, Black Divide, and inland basins should emerge from connected tectonic histories.
12. [USGS — This Dynamic Earth](https://pubs.usgs.gov/gip/dynamic/). A general reference for plate tectonics and the geological processes that shape continents and ocean basins. **Design translation:** use tectonic structure as the basis for the planet's large-scale silhouette.
13. [National Park Service — Lava Flows](https://www.nps.gov/subjects/volcanoes/lava-flows.htm). Describes the behavior and landform signatures of different lava flows. **Design translation:** the Copper Steps should be built from ancient flow layers and erosion, not constant active lava.
14. [USGS — Descriptive Model of Basaltic Copper](https://pubs.usgs.gov/bul/b1693/html/bull1bcl.htm). Describes geological settings in which copper can occur in basaltic volcanic sequences. **Design translation:** local copper seams can be tied to specific flow-top breccias, fractures, and hydrothermal histories rather than painted uniformly across basalt.

## 59. Rivers, wetlands, salt basins, and groundwater

15. [National Park Service — River Systems and Fluvial Landforms](https://www.nps.gov/subjects/geology/fluvial-landforms.htm). Summarizes river erosion, transport, sedimentation, and common landforms. **Design translation:** headwaters, tributaries, floodplains, levees, bars, and deltas should form one connected drainage system.
16. [US EPA — Classification and Types of Wetlands](https://www.epa.gov/wetlands/classification-and-types-wetlands). Describes fens and other wetlands, including groundwater nutrient sources and patterned vegetation ridges. **Design translation:** Mirrorfen must have a groundwater and basin explanation.
17. [USGS — Our Dynamic Desert: Playas](https://pubs.usgs.gov/of/2004/1007/playas.html). Describes closed-basin playas, ephemeral lakes, seasonal flooding, groundwater springs, evaporation, and salt crusts. **Design translation:** Whitepan should be a closed basin with temporary surface water and mineral accumulation.
18. [USGS — Hydrogeologic Processes in Saline Systems](https://www.usgs.gov/publications/hydrogeologic-processes-saline-systems-playas-sabkhas-and-saline-lakes). Explains water and solute balances in playas, sabkhas, and saline lakes. **Design translation:** mineral crusts and brines should follow the basin's water balance.
19. [USGS Circular 1139 — Interaction of Ground Water and Surface Water in Different Landscapes](https://pubs.usgs.gov/circ/circ1139/report.pdf). Discusses groundwater/surface-water exchanges in river valleys, wetlands, and karst landscapes. **Design translation:** Mirrorfen, Shardstone, and Vesper river valleys should be connected through plausible groundwater behavior.
20. [National Park Service — Arid and Semi-arid Region Landforms](https://www.nps.gov/subjects/geology/arid-landforms.htm). Describes wind and water erosion in dry landscapes. **Design translation:** the Long Wind and Whitepan should still contain drainage, erosion, and alluvial features even though they are dry.

## 60. Satellite dynamics and tides

21. [NASA Technical Reports Server — Long-Term Evolution of the Saturnian System](https://ntrs.nasa.gov/citations/20240002686), 19 February 2024. Reviews moon-system tidal evolution and orbital resonances. **Design translation:** multiple moons can participate in resonant orbital relationships, but their masses and orbital paths need numerical checking.
22. [NASA Technical Reports Server — Orbital Resonances in the Solar System](https://ntrs.nasa.gov/citations/19760063870). Defines orbital resonances and reviews their role in natural-satellite systems. **Design translation:** a near-integer period relationship between Tavren and Ilyth is a plausible proposal, not an automatic guarantee of long-term stability.
23. [Eos — Jupiter's Ocean Moons Raise Tidal Waves on One Another](https://eos.org/research-spotlights/jupiters-ocean-moons-raise-tidal-waves-on-one-another), 20 August 2020. Discusses moon-moon tidal interactions in the Jupiter system. **Design translation:** companion moons can influence one another's tidal behavior, though the precise effect on Vorava's oceans must be calculated for its own system.

## 61. Mapping and progressive zoom

24. [Google Maps Platform — Vector Maps](https://developers.google.com/maps/documentation/javascript/vector-map). Describes vector map rendering and continuous zoom behavior. **Design translation:** VORAVA should use a continuous map view rather than a set of disconnected map screens.
25. [Google Maps Platform — Zoom-Level Styling](https://developers.google.com/maps/documentation/javascript/cloud-customization/zoom-levels). Describes styling map features at different zoom levels. **Design translation:** coastlines, rivers, labels, landmarks, and local details should appear at suitable semantic zoom levels.
26. [MapLibre — Style Specification: Layers](https://maplibre.org/maplibre-style-spec/layers/). Documents layer visibility by minimum and maximum zoom levels. **Design translation:** zoom-level detail can be organized in independent layers with explicit visibility thresholds.
27. [MapLibre — Style Specification: Sources](https://maplibre.org/maplibre-style-spec/sources/). Documents map data sources, including vector tile sources. **Design translation:** separate stable base geography from dynamic gameplay state.

## 62. Existing VORAVA design sources

28. [VORAVA World, Atlas, and Map Playability Bible](VORAVA_WORLD_AND_MAP_PLAYABILITY_BIBLE.md).
29. [VORAVA Theme Bible](VORAVA_THEME_BIBLE.md).
30. [Six-Map Design Library](maps/README.md).
31. [Map Design Research Foundations](maps/MAP_DESIGN_RESEARCH_FOUNDATIONS.md).
32. [VORAVA Core Vision](VORAVA_CORE_VISION.md).

---

# PART XX — THE CORE MESSAGE

## 63. What every future VORAVA task must preserve

**Vorava is one continuous, physically coherent, richly inhabited planet.** The Vesper Continent, Shattered Crown, and archipelagic belt must fit into one global geography. The six flagship maps must feel like distinct places within that planet, and the fourteen atlas identities must expand the same environmental logic instead of forming a random collection of biomes.

The world should have a credible star, day, year, atmosphere, seasons, two moons, ocean currents, tectonic plates, mountains, watersheds, rivers, basins, shelves, reefs, forests, steppe, wetlands, volcanic provinces, mineral uplands, and regional ecosystems. Its history should explain why people know and contest the land.

The player should be able to zoom from the planet to the local terrain like a modern geographic atlas. Each scale should reveal more meaningful detail while preserving the identity and location of the same world features.

The game's competitive systems should emerge from geography: land has different value, resources are distributed for physical reasons, infrastructure connects places, fortifications protect important holdings, attacks contest access and territory, and natural events alter opportunities in visible and fair ways.

**Do not make Vorava a set of pretty biomes. Make it a planet whose geography, ecology, history, and competitive possibilities all belong to the same system.**
