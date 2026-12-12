# VORAVA — Visual, Environmental & Narrative Theme Bible

**Document type:** Creative direction and production reference  
**Status:** Proposed theme system for the current preferred game identity  
**Updated:** 12 November 2026  
**Applies to:** Branding, worldbuilding, maps, UI, terrain art, faction identity, audio, seasonal content, and future expansions

> **VORAVA — A world worth discovering. A world worth controlling. A world nobody can completely own.**

This document turns the VORAVA identity into a usable art and worldbuilding system. It is a production guide, not a claim that every listed faction, biome, story event, or gameplay effect has already been implemented. The exact ruleset remains under prototype testing.

**Planetary companion:** [VORAVA Planetary Atlas & World Systems Research Dossier](VORAVA_PLANETARY_ATLAS_DOSSIER.md) defines the proposed global planet, astronomy, climate, ocean, tectonic, ecological, and environmental systems.

**Map and playability companion:** See [VORAVA World & Map Playability Bible](VORAVA_WORLD_AND_MAP_PLAYABILITY_BIBLE.md) for the full regional stories, individual map identities, strategic purposes, fair-map requirements, and production QA. The Theme Bible owns brand and visual-system rules; the world/map bible owns regional identity and playable-map standards; the planetary dossier connects them into one global setting.

---

# 1. The creative thesis

## 1.1 What VORAVA should feel like

VORAVA is a competitive strategy game set on one extraordinary alien planet. It should feel like **an illustrated planetary atlas has become a living competitive world**.

The strongest emotional combination is:

- **Wonder:** the world is unfamiliar, beautiful, and worth exploring.
- **Clarity:** the map is readable enough to support serious strategic decisions.
- **Personality:** regions, factions, materials, and structures have distinctive character.
- **Rivalry:** other players are intelligent competitors contesting the same valuable geography.
- **Discovery:** the world can continue revealing new places, histories, and strategic situations for years.

This is not a gritty military simulator, a medieval fantasy kingdom game, or a generic space opera. Its visual vocabulary comes from geography, geology, ecology, navigation, field science, and competing map traditions.

## 1.2 The one-sentence identity

**VORAVA is a living atlas of a remarkable planet where rival societies compete to shape the routes, regions, and resources that connect the world.**

## 1.3 The design principle that controls everything

**Beauty is the world. Precision is the game.**

Environmental art can be dense, expressive, colorful, and surprising. Gameplay information must remain sharp, consistent, and immediately understandable. Decorative detail must never hide a unit, route, resource, objective, ownership state, or tactical warning.

---

# 2. Brand identity

## 2.1 The name

- Game title: **VORAVA**
- Planet: **Vorava**
- Suggested pronunciation: **vor-AH-vuh**
- Primary wordmark: uppercase VORAVA
- Spoken form: Vorava
- World browser: **The Vorava Atlas**
- Ranked system: **The Vorava Circuit**
- Historical/lore archive: **The Vorava Archives**
- Development updates: **Vorava Field Notes**

Use the planet name where it adds context. Do not attach “Vorava” to every feature simply for branding.

## 2.2 Tagline options

Primary working line:
> **A world worth discovering. A world worth controlling.**

Secondary lines:
- Every route has a rival.
- No map tells the whole story.
- The world is never settled.
- Find the passage. Hold the advantage.
- Every claim changes the map.

Use the first two for brand and story. Reserve the more competitive lines for game modes, ranked events, and promotional material.

## 2.3 Brand personality

| Trait | Expression | Avoid |
|---|---|---|
| Curious | Discovery, field notes, strange geography | Childish wonder |
| Competitive | Precision, tension, rival claims | Military aggression as the only identity |
| Inventive | Unusual natural forms and materials | Random sci-fi jargon |
| Confident | Strong typography and restrained UI | Edgy grimdark language |
| Playful | Unexpected details, vivid regions, clever labels | Cartoon clutter |
| Expansive | A world with many cultures and environments | Endless lore exposition |

---

# 3. Color system

The palette is based on **mineral surfaces, deep water, pale survey paper, oxidized earth, and vivid biological color**. The world should feel colorful without becoming candy-colored. The interface should feel modern and precise without becoming a generic black-and-neon dashboard.

## 3.1 Core brand palette

| Token | Hex | Role |
|---|---|---|
| **Abyss Ink** | #17282E | Main dark background, navigation, deep interface surfaces |
| **Basalt** | #344247 | Secondary dark panels, borders on dark UI |
| **Survey Paper** | #EAE5D8 | Main light surface, cards, readable atlas panels |
| **Chalkline** | #F7F4EA | Primary light text and high-contrast labels |
| **Contour Grey** | #A7B0AA | Secondary text, quiet lines, inactive controls |
| **Tideglass** | #4F98A0 | Primary brand accent, selected map states, water-related UI |
| **Cinder Coral** | #E77D5C | High-attention action, alert, contested marker |
| **Lichen Gold** | #D5B45C | Resource highlight, discovery, premium accent |
| **Moss** | #687F63 | Ecology, vegetation, secondary environmental accent |
| **Ridge Violet** | #9186AF | Rare materials, special events, unusual regions |

### Usage ratio

As a broad art-direction starting point:
- 45% dark mineral / ocean surfaces in the shell and interface;
- 25% pale survey surfaces and text panels;
- 20% natural world colors in map art;
- 10% bright accents for interaction and strategic information.

This is not a rigid pixel quota. The important rule is that accent colors remain meaningful.

## 3.2 Functional color policy

The brand palette and the gameplay-information palette are separate systems. Brand colors establish atmosphere; tactical colors identify state. Never ask one color to do both jobs by default.

### Brand accents and their narrower jobs

| Color | Hex | Approved primary role | Do not use as |
|---|---|---|---|
| Tideglass | #4F98A0 | Brand accent, water-related interface decoration, non-critical highlights | Universal friendly-team color |
| Cinder Coral | #E77D5C | Signature action accent, contested-state decoration when paired with a symbol/pattern | Universal enemy color or every warning |
| Lichen Gold | #D5B45C | Discovery, rewards, resource artwork | Generic warning, team color, or every premium item |
| Moss | #687F63 | Environmental art, forest and wetland palettes | Small UI text or a required tactical-state signal |
| Ridge Violet | #9186AF | Archive, unusual materials, optional special-content decoration | Generic information color without an icon |

### Functional state tokens

| State | Visual treatment | Redundant cue |
|---|---|---|
| Selection / focus | High-contrast double outline; outer dark keyline and inner light line | Corner brackets or a selection reticle |
| Friendly / allied | The player's chosen faction color | Solid border plus faction glyph |
| Opposing | Opponent faction color | Distinct opposing glyph and border treatment |
| Contested | Cinder Coral accent | Crosshatch fill, broken/dashed border, contested icon |
| Neutral / unknown | Neutral slate-grey | Open-circle marker and dotted boundary |
| Resource | Lichen Gold | Diamond/resource icon and optional label |
| Warning | Dark amber, reserved for actionable warnings | Triangle plus clear text |
| Information | Ridge Violet used sparingly | Information glyph and label |
| Disabled | Muted neutral | Disabled control state and explanatory text where needed |

These are semantic conventions, not a promise that every mode already has all these states. A state should only be added when the game rules require it.

### Contrast rules

- Normal interface text: target at least 4.5:1 against its actual background.
- Large text: target at least 3:1.
- Meaningful controls, selected states, and graphical indicators: target at least 3:1 against adjacent colors.
- Never rely on hue alone. Pair color with shape, icon, pattern, line style, label, or position.
- Test both dark and light themes, grayscale, common color-vision simulations, and real map backgrounds.
- Fine map lines and small symbols need stronger practical separation than large swatches. Avoid relying on delicate one-pixel strokes for critical state.

The contrast thresholds are based on WCAG 2.2 SC 1.4.3 and 1.4.11. The use-of-color rule follows WCAG SC 1.4.1.

## 3.3 Faction identity colors and symbols

Faction colors are identity accents, not full-territory paint. Use them on insignia, small livery panels, banners, markers, and ownership outlines. Preserve the underlying biome palette so the planet remains visually coherent.

The following are the preferred **test candidates** for the four provisional factions. They are based on the Color Universal Design / Okabe-Ito palette and must still be tested in actual VORAVA gameplay scenes.

| Faction concept | Color candidate | Hex | Pattern / symbol language |
|---|---|---|---|
| Velthari Gradiance | Blue | #0072B2 | Concentric survey rings; circular marker |
| Dravul Ashward | Vermillion | #D55E00 | Stepped strata; angular/chevron marker |
| Liminate Pact | Bluish green | #009E73 | Branching confluence lines; branching marker |
| Marven Reckoning | Reddish purple | #CC79A7 | Interrupted revision grid; square/offset marker |

Rules:
1. Keep the color candidate and symbol paired everywhere a faction is represented.
2. Give every faction a distinct border pattern as well as a distinct icon.
3. Add a light/dark keyline around small faction markers so they remain visible across biomes.
4. Do not fill an entire map region with opaque faction color. Use thin borders, controlled translucent overlays, and recognizable ownership symbols.
5. The player must be able to distinguish every faction in grayscale and in color-vision simulations.
6. Do not alter unit silhouettes, hitboxes, movement animations, attack tells, or objective shapes to express faction identity.
7. Faction names, lore, and gameplay identities remain provisional until separately approved and playtested.

The candidate palette follows the design intent of Okabe and Ito's Color Universal Design guidance. A palette is a starting point, not a substitute for testing.

## 3.4 Material and biome colors

| Environment | Base palette | Accent |
|---|---|---|
| Deep ocean | #183B4A, #28586A | #60A6B0 |
| Shallow sea | #4F98A0, #91C1B9 | #D9D1A8 |
| Wetland | #465F55, #81947A | #B5AA73 |
| Dense forest | #304E43, #617A58 | #A9A96D |
| Grassland / steppe | #8B9569, #B1A16A | #D7C38A |
| Desert / salt flat | #B99A70, #D8C7A0 | #E77D5C |
| Volcanic / basalt | #3B4142, #75564A | #D17B4F |
| Mountain / glacial | #758D98, #B7C8C7 | #EAE5D8 |
| Mineral field | #777B82, #A88E69 | #9186AF |
| Redglass barrens | #955D4D, #C47D5B | #E5B66E |

Terrain colors should vary by lighting, elevation, season, and material. Avoid filling every forest with identical green or every desert with identical orange.

---

# 4. Typography

The type system should balance a distinctive game identity with excellent small-size readability.

## 4.1 Recommended type family system

| Role | Typeface | Use |
|---|---|---|
| Main display / titles | **Space Grotesk** | Wordmark exploration, screen titles, faction names, large numbers |
| Interface / body | **Inter** | Menus, descriptions, settings, tutorials, tooltips |
| Data / coordinates | **IBM Plex Mono** | Coordinates, timers, resource values, map IDs, technical labels |
| Lore / editorial accent | **Newsreader** | Archive excerpts, historical notes, environmental stories, quotations |

These are recommended font families, subject to checking current font files and licenses before bundling them in a shipped product. Use self-hosted font assets for reliable rendering when practical. Include system fallbacks.

## 4.2 Typographic behavior

- Wordmark: uppercase, custom-spaced, strong geometric forms.
- Main screen titles: Space Grotesk, bold, restrained letter spacing.
- UI labels: Inter, medium or semibold.
- Body text: Inter, regular, comfortable line height.
- Coordinates and resource counters: IBM Plex Mono, tabular numerals.
- Lore excerpts: Newsreader, used sparingly as an editorial contrast.

## 4.3 Hierarchy

1. **Brand / planet:** large and memorable.
2. **Screen title:** concise and bold.
3. **Region / map title:** prominent but smaller than the screen title.
4. **Functional label:** short and unambiguous.
5. **Metadata:** compact mono labels, never the primary reading layer.

Do not use all-caps for long paragraphs. Keep map labels concise. Do not use decorative typefaces for critical gameplay information.

---

# 5. Logo and graphic language

## 5.1 Wordmark

The VORAVA wordmark should be built around:
- a custom geometric sans-serif treatment;
- generous spacing and a distinctive V or A construction;
- a stable silhouette that remains identifiable at small sizes;
- no mandatory planet ring, spaceship, starburst, or generic compass icon.

The name itself is the strongest asset. Do not bury it inside a complicated emblem.

## 5.2 Symbol direction: the Confluence Mark

Create a simple symbol based on **three contour lines converging around an open central shape**. It can read as a river confluence, a meeting of borders, or three routes meeting at a contested point.

The mark should work in one color, remain legible at favicon and unit-icon sizes, be simple enough to draw from memory, adapt into faction-specific variants, and avoid looking like a stock navigation pin.

## 5.3 Graphic motifs

Use:
- elevation contours;
- interrupted boundary lines;
- river branching patterns;
- survey ticks and scale bars;
- geological strata;
- field-note arrows and small callout circles;
- map-grid fragments;
- stamped revision marks;
- region boundary patterns.

Avoid:
- decorative grids everywhere;
- random hexagons as generic sci-fi filler;
- overuse of glowing holograms;
- thick neon borders around every panel;
- fake unreadable alien writing.

---

# 6. The planet Vorava

## 6.1 World premise

Vorava is a large, geographically varied planet with broad shallow seas, high plateaus, extensive river systems, and several major continental plates. Its coastlines are intricate; its rivers are essential to regional ecosystems; and its natural corridors create important connections between otherwise separated regions.

The planet has two visible moons. Their combined tidal influence, coupled with strong seasonal weather cycles, contributes to recurring shifts in shallow-water channels, delta boundaries, wetland extent, and exposed coastal passages.

The recurring seasonal transition is called **the Siltturn**.

The Siltturn does not make entire continents magically move. It changes the strategic geography of particular lowland and coastal environments: channels migrate, shoals become navigable or exposed, floodplains widen, and routes that were reliable in one season may be difficult in another. It provides a grounded fictional reason for seasonal map variants and changing regional stories.

## 6.2 Signature environmental phenomenon: the Siltturn

The Siltturn is Vorava's most recognizable planetary cycle.

It is the period when seasonal rains, river discharge, tidal interactions, and sediment movement combine to reshape lowland passages and deltas. Residents plan travel, trade, and resource access around its predictable phases.

Its visual signatures:
- pale sediment fans at river mouths;
- newly exposed sandbars;
- branching channels;
- wetland edges marked by darker vegetation;
- temporary salt flats;
- long reflections across shallow coastal water;
- fine dust or mist in the transition period.

Its narrative uses:
- map variants with changing routes;
- seasonal competitive events;
- regional exploration stories;
- revised survey charts;
- temporary resource opportunities.

Gameplay effects must be deliberate and playtested. A beautiful environmental cycle does not automatically justify random map changes that undermine competitive fairness. Ranked variants should be symmetrical, communicated in advance, and learnable.

## 6.3 Celestial and environmental names

Use these as provisional worldbuilding names:
- **Oruun** — the star around which Vorava orbits;
- **Tavren** — the larger, pale moon;
- **Ilyth** — the smaller, darker moon;
- **The Siltturn** — the recurring seasonal transition;
- **The Long Wet** — a period of sustained precipitation;
- **The Clear Reach** — the drier interval when certain highland routes are easier to traverse.

Do not add more astronomical proper nouns until the setting needs them.

---

# 7. Land types and biomes

The world needs a set of recognizable biome families. A player should be able to identify a region from its silhouette, texture, color, and map label even before reading the description.

The list below is a **biome palette and art brief**, not a finalized game map. Any gameplay effects are candidate design hooks only; do not implement them without testing.

## 7.1 Coastal and aquatic environments

### Glasswater Shelf
A broad shallow coastal shelf where pale turquoise water reveals sand ridges and underwater mineral formations. Islands and channels create a complex shoreline.

**Visual signature:** clear cyan water, pale sediment, delicate depth bands, scattered dark reef shapes.

**Possible strategic identity:** many route choices and narrow passages. If shallow-water access matters mechanically, make channel depth and traversability visually explicit.

### Vesper Shoals
A scattered chain of low islands, reefs, sandbars, and narrow sea corridors. During the Siltturn, some passages become more or less accessible.

**Visual signature:** deep blue channels, pale sand crescents, small green islands, repeated reef marks.

**Possible strategic identity:** route choice, island control, and contested crossings.

### Siltwake Delta
A giant river delta with multiple distributaries, mudflats, reed beds, and sediment islands.

**Visual signature:** braided blue-green channels, warm silt fans, irregular vegetation edges.

**Possible strategic identity:** branching logistics, multiple approaches, and river-crossing control.

### Deepwater Rift
A dark ocean trench or steep underwater shelf edge. The map surface shows abrupt bathymetric contours.

**Visual signature:** deep indigo water, long contour arcs, occasional mineral-blue highlights.

**Possible strategic identity:** a strong boundary or map edge. Do not make deep water decorative noise if it has no gameplay relevance.

## 7.2 Forest and wetland environments

### Mosswake Canopy
A broad, layered forest of tall, unusual trees and low luminous groundcover. The canopy forms irregular masses rather than repetitive circular tree stamps.

**Visual signature:** deep moss, muted jade, pale lichen, occasional coral-colored flowers or seed structures.

**Possible strategic identity:** visual concealment or multiple movement corridors, only if supported by consistent, readable mechanics.

### Mirrorfen
A wetland of shallow pools, reed islands, dark channels, and reflective water. The terrain should alternate between water, vegetation, and firm ground.

**Visual signature:** dark green water, blue reflections, bronze reeds, soft mist.

**Possible strategic identity:** narrow dry routes and branching wetland channels.

### Reedglass Marsh
A more open wetland with tall translucent reed-like plants and scattered mineral flats.

**Visual signature:** pale green-gold vegetation, blue-grey water, thin vertical plant silhouettes.

**Possible strategic identity:** clear landmarks and long irregular boundaries.

## 7.3 Open terrain

### Windcut Steppe
An enormous open grassland shaped by strong prevailing winds. Vegetation grows in long directional bands and low rolling forms.

**Visual signature:** muted olive, ochre, warm grass, sweeping wind lines.

**Possible strategic identity:** long sight lines and broad movement areas.

### Saltwind Basin
A dry inland depression with salt crusts, mineral pools, and pale sediment. Its surface breaks into large plates and branching cracks.

**Visual signature:** chalk, pale beige, restrained coral, occasional green-blue mineral pools.

**Possible strategic identity:** open terrain interrupted by resource pockets or difficult surfaces.

### Redglass Barrens
A high-mineral plain where weathered red-orange deposits and translucent stone create a striking color field.

**Visual signature:** rust, red clay, amber, dark slate, sharp mineral facets.

**Possible strategic identity:** visible resource areas and distinctive map landmarks.

## 7.4 Mountain and geological environments

### Emberfold Escarpment
A chain of old volcanic terraces, black basalt shelves, ochre slopes, and mineral vents. It is not an active lava fantasy landscape; its drama comes from scale and geology.

**Visual signature:** charcoal basalt, burnt orange, copper, dusty tan.

**Possible strategic identity:** natural corridors, elevation differences, and narrow passes.

### Basalt Spine
A long mountain system with fractured ridges and dark vertical rock faces.

**Visual signature:** graphite stone, cool grey, sparse lichen, sharp ridge shadows.

**Possible strategic identity:** divided regions, constrained crossings, and high ground.

### Bluefall Highlands
Cold elevated terrain with glacial basins, snowfields, pale rock, and long meltwater rivers.

**Visual signature:** slate blue, glacier grey, chalk white, restrained turquoise.

**Possible strategic identity:** headwaters, chokepoints, and seasonal melt channels.

### Shardstone Uplands
An unusual plateau with layered mineral outcrops and faceted rock formations.

**Visual signature:** pale stone, mauve-grey, mineral gold, subtle violet.

**Possible strategic identity:** exposed terrain and prominent landmarks.

---

# 8. Geographic structure and map composition

Vorava should not be a random collection of disconnected pretty biomes. Its landforms must make geographic sense.

## 8.1 Planet-scale organization

The first world atlas should contain:
- two major continental masses;
- one broad archipelagic belt;
- at least one deep inland basin;
- multiple major river systems with coherent watersheds;
- mountain chains that shape rainfall and drainage;
- broad coastal shelves and a few narrow straits;
- highland headwaters that feed lower river basins;
- volcanic and mineral regions tied to plausible geological formations.

These are art and map-generation goals, not an exact real-world geophysical simulation.

## 8.2 River rules

Rivers must look and behave like connected river systems:
- tributaries merge downstream rather than splitting randomly;
- channels generally widen toward larger rivers and deltas;
- rivers originate in highlands, wet climates, or lakes;
- deltas form near low-gradient coastal outlets;
- lakes and wetlands have visible inlets and outlets where appropriate;
- channel width, color, and banks scale with water volume;
- avoid excessive isolated blue lines or spaghetti-like tributaries.

## 8.3 Mountain rules

- Build ranges as connected geological systems rather than evenly spaced spikes.
- Use foothills, ridges, valleys, passes, and plateaus.
- Show drainage and shadow directions consistently.
- Avoid repeating identical mountain icons.
- Give each major range a recognizable silhouette.

## 8.4 Island rules

- Use island chains with directional patterns and geological logic.
- Vary island size, orientation, and spacing.
- Show shallow shelves around island groups.
- Use reefs, sandbars, and channels sparingly enough to maintain map readability.

## 8.5 Competitive map composition

Each competitive map needs:
- a recognizable central geographic feature;
- multiple viable routes;
- readable starting areas;
- balanced access to valuable locations;
- enough visual landmarks for callouts;
- clear separation of cosmetic geography from actual movement constraints.

**Competitive fairness takes priority over lore.** A map may be beautiful and asymmetrical in shape, but ranked fairness must be demonstrated through testing and measured starting conditions.

---

# 9. Faction visual identities and story seeds

The names below remain provisional concepts from earlier naming work. Treat the following as a visual and narrative framework, not a final faction roster.

## 9.1 Velthari Gradiance — The Measure

**Core belief:** A reliable map is the foundation of fair access and stable agreements.

**Visual identity:** cool blues, pale stone, fine parallel lines, precise instruments, layered survey plates, structured architecture.

**Shapes:** measured arcs, circles, thin parallel contours, carefully aligned panels.

**Materials:** glazed ceramic, pale stone, brushed alloy, glass instruments.

**Story seed:** The Velthari helped create the first shared planetary register. They believe consistent standards prevent disputes. Their critics argue that old measurements give the earliest surveyors too much permanent authority.

**Strategic personality candidate:** information, efficiency, reliable connections, or predictable territory. These mechanics are not assigned until tested.

## 9.2 Dravul Ashward — The Ground

**Core belief:** A map should reflect the people and environments that actually sustain a place.

**Visual identity:** volcanic browns, copper, dark basalt, warm ochre, rugged forms, visible repair and adaptation.

**Shapes:** stepped terraces, heavy blocks, diagonal ridges, irregular connected plates.

**Materials:** basalt, fired clay, copper-toned metals, dark timber.

**Story seed:** Dravul communities grew around unstable volcanic uplands and mineral basins. They believe the first planetary atlas misunderstood their seasonal routes and shared land-use customs. They want local knowledge recognized as authoritative.

**Strategic personality candidate:** terrain adaptation, durable positions, resource efficiency, or local control.

## 9.3 Liminate Pact — The Passage

**Core belief:** A route is valuable only when people can keep using it together.

**Visual identity:** sea-glass teal, soft green-grey, pale rope and woven forms, fluid lines, coastal architecture.

**Shapes:** branching curves, joined loops, linked nodes, flowing asymmetry.

**Materials:** woven fiber, translucent mineral glass, salt-resistant ceramics, shell-like surfaces.

**Story seed:** Island and strait communities built their influence by maintaining passages that connected distant regions. They distrust any single authority claiming exclusive ownership over the routes everyone depends on.

**Strategic personality candidate:** mobility, route access, temporary agreements, or flexible positioning.

## 9.4 Marven Reckoning — The Revision

**Core belief:** Every map is provisional. Old claims should be re-examined when evidence changes.

**Visual identity:** mineral violet, deep plum-grey, warm gold markings, bold revision stamps, angular overlays.

**Shapes:** interrupted lines, offset grids, revised contours, sharp marks crossing older map layers.

**Materials:** dark slate, violet mineral, polished ceramic, amber glass.

**Story seed:** Marven scholars and regional authorities emerged from disputes over outdated maps. They want a new register based on current geography, population, and access rather than inherited claims.

**Strategic personality candidate:** adaptation, counter-claims, information disruption, or flexible objectives.

## 9.5 Faction design constraints

Do not make the factions merely four paint jobs. Each needs:
- a recognizable silhouette language;
- distinct material and architectural style;
- a unique sound identity;
- a different interpretation of Vorava's history;
- a meaningful gameplay identity if asymmetric factions are adopted;
- enough internal variety to avoid every unit looking alike.

The world should not declare one faction morally correct. Each should have a coherent argument and visible blind spots.

---

# 10. The story of Vorava

The story should give the world weight while allowing competitive matches to remain the main event. Players should discover the story through the atlas, map notes, faction descriptions, event text, and the history of competitive results—not through long interruptions.

## 10.1 The First Measure

Long before the current competitive era, Vorava's regional communities maintained their own maps, route marks, water records, and seasonal calendars. Their geographic knowledge was detailed but difficult to reconcile across distant regions.

A coalition of surveyors, navigators, and settlement representatives began the **First Measure**: an attempt to create a shared reference atlas. It was not originally meant to assign ownership. Its purpose was to help people understand watersheds, coordinate passage, record hazards, and plan for the Siltturn.

## 10.2 The Open Register

The shared atlas became known as **the Open Register**. It connected place-names, route descriptions, resource records, and seasonal observations.

As settlements and trade networks came to rely on it, the Register acquired influence far beyond its original purpose. A line on a map could determine which route received maintenance, which group held passage priority, or who had authority to organize access to a resource.

The map began to shape the world it was meant only to describe.

## 10.3 The Broken Register

During a severe Siltturn, several important lowland channels changed course. Some records were outdated; some local observations had never been added; and different authorities interpreted the same boundaries differently.

The Register did not simply fail because one villain destroyed it. It failed because the planet was changing, the records were incomplete, and the groups using the atlas had different ideas about what a map was allowed to decide.

Regional authorities began maintaining competing revisions.

## 10.4 The Revision Years

The current age is called **the Revision Years**.

The main powers of Vorava compete to establish temporary claims, maintain routes, secure resources, and demonstrate that their reading of the planet is the most useful. Strategic surveys and competitive contests provide recognized ways to settle priority and stewardship disputes.

The central tension is philosophical as well as territorial:
- Should the world be governed by one consistent map?
- Should local communities control the names and use of their regions?
- Should routes remain shared even when the surrounding territory is claimed?
- When the geography changes, which old agreements still count?

These questions can fuel stories and seasonal content without dictating a single gameplay mechanic.

## 10.5 Why players compete

In-world matches can be framed as **chartered surveys**: formal strategic contests that test a faction's ability to establish control, maintain access, and fulfill objectives under a declared set of rules.

A victory creates a record, changes competitive standing, and may influence which group receives temporary priority in a region. It does not need to imply that a whole civilization is permanently conquered every time a player wins one match.

This supports intense competition and meaningful rematches without requiring an endless war narrative.

---

# 11. Story delivery inside the game

Keep lore concise, discoverable, and connected to the actual map.

## 11.1 Atlas entry format

Every major map or region entry should have:
1. Name.
2. One-line identity.
3. Short geographic description.
4. Strategic summary.
5. Historical note.
6. Current survey status.
7. A small map or terrain illustration.

## 11.2 Sample region entry

**VESPER SHOALS**  
*The passages between the islands never stay quite the same.*

A broad chain of low islands sits above a shallow mineral shelf. During the Siltturn, sediment bars and tidal channels alter the easiest routes between the outer settlements. Old charts disagree on the safest crossing, and every regional authority has its own preferred name for the narrowest passage.

**Survey note:** Several routes converge around the central shoal group. Watch the channels, not just the islands.

## 11.3 Sample loading-screen lines

- “The chart is old. The passage is not.”
- “Every river has a source. Every route has a cost.”
- “The Siltturn has begun in the lowlands.”
- “A claim is only as strong as the route that supplies it.”
- “The Open Register records what was known. Your survey records what happens next.”

Use only a few lines at a time. Avoid turning loading screens into lore essays.

---

# 12. Interface and product design

The UI should feel like a modern strategic instrument built by people who care about cartography. It is not a literal antique parchment book.

## 12.1 Main menu

Recommended layout:
- large VORAVA wordmark;
- living atlas or high-resolution map fragment as the main visual;
- primary action: **Play**;
- secondary actions: **Atlas**, **Circuit**, **Archives**, **Settings**;
- small current-season or active-survey card;
- restrained planetary details in the background.

Keep the next action obvious. Do not put lore ahead of matchmaking.

## 12.2 Match lobby

Show:
- selected map and region;
- mode and team format;
- faction choice, if applicable;
- starting conditions;
- concise strategic map preview;
- player readiness and connection status.

Use clear conventional labels where the custom theme might otherwise cause confusion.

## 12.3 In-match map

The terrain layer should be beautiful but subdued enough for unit and route visibility. Add separate visual layers for:
- base geography;
- movement and pathing;
- ownership;
- supply and connectivity;
- objectives;
- contested zones;
- information visibility;
- annotations and player pings.

Players should be able to reduce decorative terrain detail and emphasize tactical layers.

## 12.4 UI surfaces and components

- Main application shell: Abyss Ink.
- Main panels: Basalt or Survey Paper, depending on context.
- Selected tabs: Tideglass.
- Urgent actions and contested status: Cinder Coral.
- Resource values: Lichen Gold.
- Data / timers / coordinates: IBM Plex Mono.
- Panel borders: subtle contour-like strokes, not heavy glowing boxes.
- Tooltips: compact, direct, and functional.

## 12.5 Motion

Use restrained motion:
- contour lines reveal slowly when a map is discovered;
- a newly claimed border draws itself along the terrain;
- river or shallow-water details can have subtle ambient animation;
- objective markers pulse slowly, with a stronger state only when contested;
- map transitions feel like moving between atlas pages without fake paper-flip gimmicks.

Interaction transitions should be quick and predictable. Motion must not obscure game state or add delay to competitive controls. Respect reduced-motion settings.

---

# 13. Units, structures, and object design

The shape language should communicate role at a glance, even at small sizes.

## 13.1 General unit language

Use compact, identifiable silhouettes with a clear front or direction where needed; one dominant shape per role; limited high-contrast details; faction markings that remain visible at zoomed-out scales; and different outline patterns for allied, neutral, and opposing units.

Avoid tiny decorative antennas, excessive glow, and overcomplicated mechanical forms.

## 13.2 Structure language

Structures should look like they belong to the planet and the faction that built them. They can combine modular field equipment, mineral or ceramic materials, practical weather protection, survey instruments, route beacons, and resource-processing structures.

The world is not a modern city pasted onto a sci-fi battlefield. It should feel adapted to local geology, climate, and resource availability.

## 13.3 Candidate structure vocabulary

These are neutral, mechanic-flexible names:
- Survey Post;
- Waymark;
- Toll Gate;
- Passage Beacon;
- Survey Depot;
- Meridian Tower;
- Ranging Nest;
- Gradient Anchor.

Do not assume every structure is in the final game. The name should follow a tested gameplay function.

---

# 14. Resources and material identity

Resources should look and sound like physical things from Vorava, not generic glowing cubes.

Candidate resource families:
- **Veldt:** a fibrous, resilient organic material from open ecosystems;
- **Rand:** a mineral-bearing ridge material or processed ore;
- **Brine:** a saline solution gathered from coastal and basin environments;
- **Lumen Reed:** a bioluminescent plant-derived material, if this fits the ecological setting;
- **Basalt Composite:** a manufactured structural material;
- **Passage Rights:** a non-physical strategic entitlement if route-control mechanics support it;
- **Survey Debt:** an optional economic pressure concept, only if the rules justify it.

Resource art should communicate source environment, volume and availability, whether it is raw or processed, ownership and accessibility, and whether the resource is currently contested.

Avoid cluttering the screen with too many resource types. Each resource needs a distinct gameplay purpose before it earns a place in the game.

---

# 15. Audio direction

Audio should make Vorava feel alive without overwhelming tactical information.

## 15.1 Music

- Main menu: spacious, curious, melodic electronic composition with organic textures.
- Exploration / atlas: soft rhythmic patterns, airy tones, subtle environmental layers.
- Match start: a concise rising motif, not a military fanfare.
- Mid-match: more rhythmic density as strategic pressure increases.
- Victory: distinctive, confident musical resolution.
- Defeat: brief, composed ending that supports rematches rather than humiliating the player.

Avoid generic epic orchestral battle music as the default identity.

## 15.2 Environmental sound

Use wind across open steppe, water movement through shallow channels, distant mineral resonance, forest canopy movement, muted geothermal rumbles, occasional calls from fictional wildlife, and subtle atmospheric tones near unusual formations.

## 15.3 Interface sound

- Selection: short, dry click with a slight tonal identity.
- Claim established: concise ascending note.
- Route connected: two or three notes that resolve.
- Objective contested: distinct but non-alarming signal.
- Warning: readable, consistent, and not excessively loud.

Important competitive events need unique sound cues. Ambient sounds must never mask those cues.

---

# 16. Seasonal content and long-term story plan

The seasonal system should make the planet feel as though it is being continually re-examined.

| Cycle | Story theme | Potential map/content focus |
|---|---|---|
| **Cycle 01: The First Register** | The shared atlas and the beginning of formal surveys | Core regions, baseline competitive maps |
| **Cycle 02: The Siltturn** | Seasonal channels shift and old routes are re-evaluated | Deltas, shoals, shallow-water maps |
| **Cycle 03: Broken Current** | Competing accounts of a major river system emerge | River basins, crossings, supply routes |
| **Cycle 04: The High Measure** | Highland groups challenge the established register | Mountain passes and upland maps |
| **Cycle 05: The Open Margin** | New regions are added to the common atlas | New landmass or archipelago |
| **Cycle 06: Revised Ground** | A new survey challenges old assumptions | Updated map variants, faction histories |

These are story directions, not fixed release promises. New seasons should expand the world and competitive experience, not simply add cosmetic dates.

## 16.1 Event naming templates

- **The [Region] Expedition** — exploration or map-discovery event.
- **[Region] Survey: Cycle [N]** — ranked season.
- **The [Natural Event]** — environmental event.
- **The [Faction] Revision** — faction spotlight.
- **The Grand Register** — annual competitive championship.
- **The Open Atlas** — community map or discovery event.

---

# 17. Art production rules

## 17.1 Map image quality

- Prefer large source images with crisp, deliberate detail.
- Avoid blurred upscaling and repetitive texture stamps.
- Use clear hierarchy: landmass silhouette first, major terrain second, local detail third.
- Make rivers hydrologically plausible and visually continuous.
- Make biome boundaries gradual where climate and elevation change gradually.
- Give every map one or two unmistakable geographic landmarks.
- Keep decorative detail away from critical objective markers.

## 17.2 Terrain texture rules

- Forests should have canopy masses and edge variation, not evenly distributed dots.
- Mountains should form coherent ranges with foothills and valleys.
- Deserts should include drainage, wind patterns, sediment, and exposed geology.
- Wetlands should show pools, reeds, channels, and firm ground.
- Coasts should include shelves, beaches, cliffs, shoals, and river mouths in plausible combinations.
- Rivers should narrow upstream and widen downstream, with tributaries converging naturally.

## 17.3 Asset consistency

Every map asset should define biome family, material palette, elevation range, climate context, coastline/hydrology relationship, visual landmark, readability constraints, potential strategic relevance, and whether a feature is cosmetic or gameplay-affecting.

This prevents attractive but incoherent map art from accumulating across updates.

---

# 18. What is canon, what is provisional, and what must be tested

| Element | Status |
|---|---|
| VORAVA as preferred game identity | Current preferred direction |
| Vorava as planet name | Current preferred direction |
| Planetary-atlas visual theme | Core creative direction |
| Mineral / water / ecology color palette | Proposed theme standard |
| Space Grotesk + Inter + IBM Plex Mono + Newsreader | Recommended font system |
| The Siltturn | Proposed world phenomenon |
| First Measure / Open Register / Broken Register / Revision Years | Proposed story history |
| Biome families in this document | Art direction candidates |
| Four named factions | Provisional concepts |
| Individual resource and structure names | Provisional vocabulary |
| ROOST and TOLL mechanics | Separate prototypes |
| Any terrain-based gameplay effect | Requires design and playtest validation |
| Final planet geography | Not yet locked |
| Trademark/domain availability | Not cleared |

## 18.1 The decision rule

When there is a conflict between visual theme and competitive gameplay, **competitive readability and fairness win**. The lore should support the rules, not force awkward rules into the game.

When there is a conflict between a beautiful map and plausible geography, improve the map's composition without abandoning coherent terrain systems.

When there is a conflict between a clever fictional term and a clear interface label, use the clear label.

---

# 19. Immediate production checklist

1. Create a VORAVA color-token file with the core palette, UI states, faction palettes, and biome palettes.
2. Set the application type styles using the recommended font families and sensible fallbacks.
3. Design the VORAVA wordmark and Confluence Mark as simple scalable vector assets.
4. Build one high-quality planetary overview illustration and one detailed competitive map using the same visual rules.
5. Create reusable biome materials for the first environment set.
6. Establish map layers for terrain, ownership, routes, objectives, and visibility.
7. Implement one full region card and one atlas browser screen before expanding all UI.
8. Write short atlas entries for the first playable maps.
9. Test faction and objective readability at the actual camera zoom levels.
10. Keep all untested mechanics, terrain effects, factions, and historical claims clearly marked as provisional.

**Canonical creative direction:** VORAVA is an adventurous, highly legible competitive strategy universe built around a beautiful and geographically coherent alien planet. Its world is rich; its interface is precise; its names are pronounceable; and its story grows through the maps and contests players experience.


# 19. Approved implementation decisions — 12 November 2026

This section records the currently approved design decisions and takes precedence over older draft guidance where the two conflict.

1. **Keep the mineral-dark and survey-paper foundation.** Abyss Ink (#17282E), Basalt (#344247), Survey Paper (#EAE5D8), Chalkline (#F7F4EA), and Contour Grey (#A7B0AA) remain the foundation.
2. **Keep Tideglass, Cinder Coral, and Lichen Gold, but narrow their jobs.** Tideglass is a brand/water accent; Cinder Coral is a signature attention and contested-state accent; Lichen Gold is for discovery and resources. None is an all-purpose team/status color.
3. **Move Moss primarily into environmental art.** It belongs in forests, wetlands, vegetation, and natural materials, not tiny interface text.
4. **Use a more deliberate color-universal faction system.** The provisional four-faction candidates are blue (#0072B2), vermillion (#D55E00), bluish green (#009E73), and reddish purple (#CC79A7), paired with distinct symbols, patterns, borders, and silhouettes. These are candidates requiring in-game validation.
5. **Build cosmetics around survey history, faction identity, architecture, atlas presentation, and player achievements.** See [VORAVA Cosmetic System](VORAVA_COSMETIC_SYSTEM.md).
6. **Keep competitive readability identical across all cosmetic variants.** Cosmetic variants may change surface treatment and ornamentation, never functional silhouette, footprint, hitbox, animation timing, ownership cues, tactical effects, visibility, sound cues, or gameplay information.
7. **Use direct, transparent purchases and permanent earnable collections rather than random paid rewards.** No paid randomized loot boxes, deceptive scarcity, or paid gameplay advantage. Exact items should be previewable and directly selectable.

## 19.1 Implementation authority

- This section and the dedicated Cosmetic System specification override older draft suggestions wherever there is a conflict.
- The original biome palette remains the environmental starting point. Biome colors must not be repurposed as faction colors or sole tactical indicators.
- The four faction palettes remain provisional until tested on every competitive map, at actual gameplay zoom levels, in grayscale, and under common color-vision simulations.
- Accessibility options such as high-contrast mode, reduced visual effects, and alternate map markers are gameplay usability features, not paid cosmetics.
- The theme bible defines intended art direction; it does not mean all art, cosmetics, factions, or interface elements have already been implemented.


## 20. Research basis and validation status

The palette and cosmetics evidence review is documented in [Palette and Cosmetics Research](../research/VORAVA_PALETTE_AND_COSMETICS_RESEARCH.md). The follow-on competitive readability and cosmetic-economy programme is documented in [Competitive Readability and Cosmetic Economy Research](../research/VORAVA_COMPETITIVE_READABILITY_AND_COSMETIC_ECONOMY_RESEARCH.md).

These research documents refine the implementation constraints without silently approving new colors or assets. The current CSS tokens remain the working implementation baseline. Candidate colors, faction combinations and cosmetic finishes remain provisional until they pass interface contrast checks, map-context tests, common color-vision simulations, human accessibility review and competitive playtesting.

**Authority:** the theme bible defines intended visual direction; the research archive records evidence and test requirements; actual player testing determines whether a visual choice is fit for competitive release.
