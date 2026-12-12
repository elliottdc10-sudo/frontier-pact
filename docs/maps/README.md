# VORAVA Competitive Map Design Library

This folder contains the six full design and playability specifications for VORAVA's initial competitive map candidates.

**These are design documents, not implementation claims.** The maps are proposals. None should be called playable, ranked-ready, balanced, or implemented until its geometry, gameplay data, and tests are complete.

## The first six maps

| # | Map | Primary job | Main strategic question | Recommended use |
|---:|---|---|---|---|
| 01 | [The Long Wind](01_THE_LONG_WIND.md) | Open-field benchmark | Can players read an opponent and choose between center and flanks? | First competitive map; balance baseline |
| 02 | [The Threaded Isles](02_THE_THREADED_ISLES.md) | Crossing and route network | Which crossing network is worth securing? | First advanced route map; team-map candidate |
| 03 | [The Divided Current](03_THE_DIVIDED_CURRENT.md) | Branching and rejoining routes | Should a player concentrate on one branch or preserve alternatives? | Advanced network/territorial map |
| 04 | [The Black Divide](04_THE_BLACK_DIVIDE.md) | Chokepoints and rotations | Which pass deserves attention, and when should a player rotate? | Advanced tactical map |
| 05 | [The Still Mirror](05_THE_STILL_MIRROR.md) | Local route reading | Which small route gives the best access around pools and hummocks? | Tactical wetland and readability map |
| 06 | [The Copper Steps](06_THE_COPPER_STEPS.md) | Terrace access and vertical routes | Which elevation route creates the best access? | Advanced terrace/vertical map |

## Research and shared standards

- [Planetary Atlas & World Systems Research Dossier](../VORAVA_PLANETARY_ATLAS_DOSSIER.md) — the whole-planet model connecting the six flagship maps to the two macro-regions and fourteen atlas identities, including proposed astronomy, geology, oceanography, climate, hydrology, ecology, natural events, and progressive zoom.

- [Map Design Research Foundations](MAP_DESIGN_RESEARCH_FOUNDATIONS.md) — synthesis of official developer mapmaking processes, competitive-map case studies, RTS terrain-analysis research, procedural balancing research, accessibility guidance, and physical geography references.
- [World & Map Playability Bible](../VORAVA_WORLD_AND_MAP_PLAYABILITY_BIBLE.md) — planetary geography, story history, macro-regions, fourteen atlas identities, map standards, and release progression.
- [Theme Bible](../VORAVA_THEME_BIBLE.md) — brand palette, biome art direction, faction identity, and clarity principles.
- [Cosmetic System](../VORAVA_COSMETIC_SYSTEM.md) — cosmetic and visual-parity rules.

## How to use the six briefs

1. Choose the core game engine or the specific prototype being tested. Do not combine ROOST, TOLL, and Frontier Pact mechanics by accident.
2. Build a greybox for only one map and one ruleset.
3. Define the gameplay graph or field geometry separately from rendered art.
4. Run automated pathing, connectivity, symmetry, and objective-access checks.
5. Playtest the intended strategic question with people who have not read the design brief.
6. Revise the layout before adding high-cost art.
7. Add art and cosmetics only after the gameplay layout is stable.
8. Repeat the checks after art integration and before any ranked release.

## Map-pool progression

The suggested learning order is:

**The Long Wind → The Threaded Isles → The Divided Current → The Black Divide → The Still Mirror → The Copper Steps**

This sequence adds strategic and visual complexity in stages. It is a proposed progression, not an immutable order for every game mode. The map pool should offer distinct challenges while avoiding a novelty gimmick on every map.

## Status key

- **Proposed:** map story, identity, and layout are authored in a design brief.
- **Greyboxed:** a playable rough layout exists and can be tested.
- **Balance-tested:** automated and human tests have been run across relevant starts and modes.
- **Art-locked:** visual production is complete without changing the tested gameplay geometry.
- **Ranked-approved:** all map-specific competitive criteria have passed.

No map advances status on the strength of a finished illustration alone.


## First playable topology hypothesis

- [The Long Wind Greybox v0.1](LONG_WIND_GREYBOX_V0_1.md) — an abstract, mirrored 1v1 strategic graph. This is not an approved ruleset or a balance claim.
