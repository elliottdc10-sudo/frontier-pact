# VORAVA — World Identity & Naming Architecture

**Status:** Current preferred working identity  
**Decision scope:** Creative direction, not legal clearance or a final gameplay lock  
**Updated:** 12 November 2026

> **VORAVA is the game. Vorava is the planet.** The title and original setting share one memorable name.

> **Theme implementation reference:** See [VORAVA Theme Bible](VORAVA_THEME_BIBLE.md) for the complete color, typography, biome, visual, audio, and story system, and [CSS tokens](../design/vorava-theme.css) for implementation-ready variables.

## Design-system decision

The approved palette, faction color policy and cosmetic rules are maintained in the [VORAVA Theme Bible](VORAVA_THEME_BIBLE.md) and [VORAVA Cosmetic System](VORAVA_COSMETIC_SYSTEM.md). The planetary history, named regions, and shared competitive map standards are maintained in the [VORAVA World & Map Playability Bible](VORAVA_WORLD_AND_MAP_PLAYABILITY_BIBLE.md). The six initial map candidates have separate production briefs in the [VORAVA Six-Map Design Library](maps/README.md). The CSS implementation tokens are in [vorava-theme.css](../design/vorava-theme.css). The approved system keeps Abyss Ink and Survey Paper as foundations, gives Tideglass/Cinder Coral/Lichen Gold narrow roles, reserves Moss primarily for environmental art, and separates faction identity from tactical state.

## 1. Naming decision

The current preferred name for the game and its central planet is **VORAVA**.

- Game title: **VORAVA**
- Planet name: **Vorava**
- Suggested pronunciation: **vor-AH-vuh**
- Working tagline: *A world worth discovering. A world worth controlling. A world nobody can completely own.*
- Core thematic idea: A remarkable world has been explored, surveyed, divided, claimed, renamed, and contested by different civilizations. Its geography creates opportunities and constraints; its history gives those places meaning; its borders and routes are never entirely settled.

The user rejected LINEWARD as insufficiently interesting and awkward to say, and asked for a more unusual, memorable coined name. VORAVA is the resulting preferred direction. Do not silently revert to LINEWARD or GRADIAL in new branding, prototypes, interface copy, or design briefs.

The pronunciation is proposed, not yet an immutable phonetic rule. Keep the spelling consistent and avoid alternate spellings such as Voravah or Voraava.

## 2. The planet

Vorava is an extraordinary alien world, not a generic battlefield. Its identity comes from geography:

- Large and small continents, archipelagos, inland seas, coastlines, shelves, and shoals.
- Connected river systems, tributaries, watersheds, deltas, and estuaries.
- Mountain ranges, split ridges, plateaus, passes, ravines, and natural corridors.
- Forests, unusual ecosystems, open plains, mineral-bearing regions, volcanic zones, and distinctive biomes.
- Places whose strategic significance comes from how terrain connects or separates them.

The planet's history is told through maps, place-names, disputed labels, old survey marks, factional revisions, and records of past contests. The world should feel inhabited and historically layered without requiring long exposition or cutscenes.

**Narrative thesis:** Nobody has the complete map, and nobody agrees on what the map means.

This premise supports different strategic mechanics. It does not require the game to become a surveying simulator, diplomacy game, bird game, or network-auction game.

## 3. Genre and strategic identity

The project's genre direction is **competitive browser-based real-time strategy**. This is an explicit correction to older workspace descriptions that called it an arena/action hybrid.

The broad strategic design space includes territorial control and expansion; logistics, routes, supply, and network control; contested objectives and map positioning; resource allocation and economic trade-offs; direct player rivalry, counterplay, and satisfying rematches; possible temporary alliances; and emergent interactions among simple, legible systems.

The final ruleset is not locked. ROOST-style flocking/mobile-agent control and TOLL-style contested-junction control remain separate prototype directions unless later design work explicitly combines them. Names in this document are examples and vocabulary proposals, not proof that a mechanic has been implemented.

## 4. Overall creative and visual identity

### Tone

VORAVA should feel adventurous, intriguing, a little strange, intelligent, and competitive without being grim. It should be visually rich but easy to read during a match, grounded in geography and discovery rather than military realism, and welcoming to new players while offering depth to experienced competitors.

Avoid generic grimdark space opera, medieval fantasy RPG language, or sterile hard-science terminology.

### Visual language

The central visual reference is a **premium illustrated planetary atlas brought to life as a competitive strategy map**.

Use large coherent landforms and recognizable silhouettes; plausible branching river systems; detailed coastlines, islands, shelves, and inland waterways; topographic contours, elevation shading, geological strata, and distinct biome textures; restrained cartographic annotation, scale marks, map legends, and survey overlays; territorial colors and route lines that communicate game state clearly; and memorable regional palettes.

The art should not look like a plain board-game grid over generic grass. Decorative map detail must never obscure routes, objectives, resource nodes, unit positions, or ownership.

### Color and information

Use color as strategic information, not decoration alone. Keep neutral or unsurveyed terrain restrained; use warm amber/ochre transition colors for contested areas; give factions distinct palettes; and ensure important states remain distinguishable without relying on color alone.

## 5. Naming architecture

The central rule is **one memorable invented proper name, supported by clear functional language**.

Use VORAVA for the game, planet, and high-level identity. Use natural geographic terms and short functional words for most places and mechanics. Reserve coined forms for important cultures, factions, regions, and historical names. Do not invent an opaque word for every button, resource, or unit.

### Product and world labels

| Purpose | Preferred label | Usage |
|---|---|---|
| Game title | **VORAVA** | Primary public-facing identity |
| Planet | **Vorava** | Original game world |
| World/map browser | **The Vorava Atlas** | Planet map, regions, and competitive maps |
| Ranked competition | **The Vorava Circuit** | Ranked ladder, tournaments, competitive records |
| Historical material | **The Vorava Archives** | Prior surveys, notable matches, discoveries, and lore |
| Developer updates | **Vorava Field Notes** | Updates, balance changes, map notes, and design communication |
| Match records | **Vorava Survey Records** | Match history and notable competitive results |
| Seasonal progression | **Vorava Commission** | Optional progression name; use only if it fits the eventual system |

Do not overuse the word Vorava. It should anchor the brand, not be attached mechanically to every noun.

### Geographic naming

Map and region names should describe a place, feature, or history. Names should be easy to say, visually distinct, and memorable in voice chat.

Current sample geography:
- **Ashvel Margin** — volcanic and mineral-rich borderlands.
- **Vesper Shoals** — a coastal region of shallow water and island passages.
- **Greyin Basin** — a broad river basin and connected lowlands.
- **Splitrand** — a major ridge or geological divide.
- **Coldthar Reach** — a highland region.
- **The Veld Meridian** — an important open traverse or central corridor.
- **Dravvel Drift** — a disputed river crossing.

These are proposed locations, not a finalized world map. Geography, hydrology, climate, and adjacency must be designed consistently before names become canonical.

**Map-title pattern:** Recognizable Region: Specific Subregion or Scenario.

Examples: *Vesper Shoals: Outer Passage*, *Ashvel Margin: First Survey*, *Greyin Basin: Three Crossings*, *Splitrand: The Western Divide*.

Avoid using a generic serial code as the main map identity. Internal IDs can still exist in asset metadata.

### Factions and cultures

Earlier naming research proposed these examples:
- **Velthari Gradiance**
- **Dravul Ashward**
- **Liminate Pact**
- **Marven Reckoning**

Keep them as provisional faction concepts, not locked canon. Each faction should have a distinct cultural outlook, visual identity, strategic philosophy, and naming register. Their names should not all sound like variants of the same invented language.

Faction naming should communicate identity through different initial sounds and syllable shapes, no apostrophes or hard-to-type punctuation in common names, a mix of recognizable words and distinctive proper nouns, and clear differences in silhouettes, symbols, colors, architecture, and language.

Do not finalize the faction roster until strategic asymmetry and gameplay roles are tested.

### Gameplay vocabulary

Prefer clear words that suggest a function. Names below are working vocabulary only.

| Category | Candidate terms |
|---|---|
| Match/session | Survey, Match |
| Ranked competition | Vorava Circuit |
| Map browser | Vorava Atlas |
| Team | Survey Party, League |
| Forward position | Waymark |
| Territory marker | Survey Post, Claim Marker |
| Contested network structure | Toll Gate |
| Route objective | Passage Node |
| Mobile staging structure | Ranging Nest |
| Central/high-value objective | Apex Mark, Meridian |
| Logistics | Supply Route, Passage Rights |
| Exploration/vision | Ranging, Survey |
| Temporary alliance | Convergence Pact, Joint Survey |

Use conventional RTS terms when they improve clarity. The theme should enrich the interface, not force players to learn a private dictionary before they can play.

### Game modes

Possible mode labels from earlier concept work:
- **Open Survey** — open/free-for-all format.
- **Veldmark** — proposed 1v1 ranked format.
- **Passage Protocol** — network-control format, if that mechanic survives.
- **Ranging Run** — mobile-agent control format, if that prototype survives.
- **Convergence** — temporary-alliance format, if diplomacy survives.
- **Contested Gradient** — team territorial-control format.

These are placeholders, not commitments to shipping modes. Mode names should be short, pronounceable, easy to compare, and descriptive enough that players understand the format.

### Seasons, events, and expansions

Use the planet's history and geography to create a renewable content calendar:
- **Survey Season 1: The Veld Meridian**
- **Survey Season 2: Coldthar Reach**
- **The Vesper Expedition**
- **The Ashvel Revision**
- **The Grand Survey**
- **Vorava: Beyond the Shoals**

A season can spotlight a region, introduce map variants, run a competitive event, and add a new chapter to the planet's evolving survey record. Do not make seasons dependent on one specific mechanic.

## 6. Naming rules

Every new name should pass these tests:

1. **Sayability:** A player can pronounce it after seeing it once and type it after hearing it.
2. **Distinctiveness:** It does not blur with another faction, region, resource, or mode.
3. **Meaning:** It evokes a real function, place, culture, or historical event.
4. **Flexibility:** It still works if a prototype mechanic is removed.
5. **Tone:** It belongs to an adventurous, intelligent, geographically rich competitive world.
6. **Searchability:** Preliminary web and store searches do not reveal an obvious same-category collision.
7. **Restraint:** Not every noun needs to be invented or branded.

Avoid random consonant strings, excessive apostrophes or punctuation, default sci-fi suffixes, overused grimdark words, fantasy RPG suffixes, and names that are hard to distinguish when spoken quickly.

## 7. Previous identity decisions

| Earlier candidate | Current status | Reason |
|---|---|---|
| Frontier Pact | Retired as public-facing title | Generic and over-focused on alliance/pact language |
| LINEWARD | Rejected | Not sufficiently interesting; user found it awkward to pronounce |
| GRADIAL | Superseded | Earlier direction, not distinctive enough for desired title/planet name |
| VORAVA | **Current preferred working identity** | More unusual coined name; also serves as planet name |

The repository name frontier-pact is an administrative/project slug retained for continuity. It is not the canonical game title.

## 8. Collision screening and legal status

Preliminary web screening is only a creative filter. It is not trademark clearance, a legal opinion, or a guarantee of uniqueness.

The exact term **VORAVA** already appears in several unrelated contexts:
- Arthevo published a fictional soundbox design concept titled “VORAVA” on 29 July 2026: https://arthevo.com/work/vorava
- A GitHub account and profile use the handle vorava: https://github.com/vorava
- The term appears in dictionary material and as a rare surname: https://www.wisdomlib.org/definition/vorava and https://forebears.io/surnames/vorava

The initial search did not surface a clearly matching game franchise under the exact title, but that does **not** mean the name is available. Before public launch, conduct proper searches across relevant trademark registers, game stores, domains, social handles, and similar spellings, with appropriate legal advice. Keep VORAVA provisional until that work is complete.

## 9. Source research

The full naming-system research report that informed the earlier GRADIAL/atlas architecture is available here:

https://agent.tinyfish.ai/research/01a1d302-0301-7d75-8d22-bbeba4f0df57

The durable conclusions retained here include differentiated naming registers, real-word geographic roots, layered toponymy, compositional naming rules, accessible UI vocabulary, mechanic-agnostic worldbuilding, and a visual identity grounded in cartography.

## 10. Implementation guidance

When implementing branding in the website or game client:
- use **VORAVA** as the primary wordmark and document title;
- refer to the planet as **Vorava** in lore, maps, loading copy, region descriptions, and event context;
- use **The Vorava Atlas** for map selection and world browsing;
- use **The Vorava Circuit** for ranked competition;
- keep functional RTS UI text direct and readable;
- do not replace all existing asset IDs, filenames, or internal code identifiers in one sweep;
- migrate public-facing copy deliberately and preserve old prototype labels in historical notes;
- do not imply that all sample factions, modes, structures, or locations are implemented.

**Current decision:** Use VORAVA as the preferred creative identity and Vorava as the name of the original planet. Keep gameplay systems and detailed faction canon open to testing and later revision.
