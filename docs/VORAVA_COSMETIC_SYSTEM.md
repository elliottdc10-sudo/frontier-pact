# VORAVA — Cosmetic System Specification

**Status:** Approved design direction; feature design and implementation remain subject to prototyping  
**Updated:** 12 November 2026  
**Parent references:** [VORAVA Theme Bible](VORAVA_THEME_BIBLE.md), [World Identity](VORAVA_WORLD_IDENTITY.md), [CSS tokens](../design/vorava-theme.css)

> **Cosmetics should let players leave a signature on their survey history, not a tactical advantage on the battlefield.**

## 1. Purpose

VORAVA's cosmetic system should deepen player identity and the world's atlas/history theme. It should let players express faction affiliation, personal taste, achievements, and the places and seasons they have explored.

The system is not intended to sell gameplay strength. Every cosmetic must preserve the same competitive information, recognition, visibility, hitbox, timing, and readability as the standard appearance.

The initial product should favor a small number of high-quality, coherent cosmetic collections over a huge shop full of unrelated items.

## 2. Core design principles

1. **Expression, not power.** No cosmetic changes gameplay, balance, information, pathfinding, visibility, timing, range, or hitboxes.
2. **Recognizable at a glance.** Unit and structure roles remain immediately identifiable at all normal gameplay zoom levels.
3. **World-connected.** Collections derive from survey history, geography, factions, architecture, materials, discoveries, and player achievements.
4. **Composable.** Players can mix pieces rather than being forced to equip complete sets.
5. **Inspectable.** Every item can be previewed before it is earned or purchased.
6. **Permanent by default.** Earned items remain owned. Collections should not disappear on a timer.
7. **Transparent acquisition.** Paid items are direct purchases with clear prices. Earnable content has clear unlock conditions.
8. **Accessible by design.** Cosmetics cannot obscure text, icons, ownership, selection, routes, objectives, or warnings. Nonessential motion and particles can be reduced or disabled.
9. **No pay-to-win and no pay-to-lose.** A cosmetic cannot confer a competitive advantage, nor make the owner or opponents less able to read an effect.

## 3. Cosmetic catalogue

### 3.1 Unit liveries

- Surface materials: ceramic, basalt, brushed metal, weathered alloy, woven composites.
- Panel colors and small accent bands.
- Faction insignia and survey markings.
- Nonfunctional ornamentation that does not change the unit's silhouette.
- Alternative but equivalent material treatments.

**Hard constraints:** Preserve the base silhouette, role cues, facing/direction indicators, scale, footprint, collision and selection outline. Do not change locomotion speed, animation timing, attack tell, particle footprint, sound cue, or visual prominence.

### 3.2 Structure architecture

- Alternative wall and roof materials.
- Decorative braces, trim, panel patterns and nonfunctional attachments.
- Faction-specific architectural language.
- Region-appropriate materials and surface weathering.
- Alternative decorative beacons and survey markings.

**Hard constraints:** The functional building outline, footprint, occupancy, range indicators, construction state, damage state, and interaction affordances must remain equivalent to the standard version. Any add-on must remain inside the approved visual envelope and cannot resemble another gameplay object.

### 3.3 Atlas presentation

- Atlas page frames and chart covers.
- Map title plates and region cards.
- Decorative contour-line treatments.
- Scale bars, survey stamps, index marks and archive labels.
- Player-selected map border and menu background presentation.
- End-of-match chart and result-card layouts.

Atlas cosmetics should change presentation, not the actual strategic map data. They cannot add or remove routes, change terrain colors used for tactical distinctions, conceal regions, or modify objective markers.

### 3.4 Player identity

- Profile plates and nameplate frames.
- Player emblems and commemorative seals.
- Personal banners and faction banners.
- Match-introduction cards.
- Archive badges for participation and achievements.
- Decorative calling cards and profile backgrounds.

Achievement badges must accurately represent the achievement earned. Paid cosmetics must never imitate a competitive rank, tournament qualification, moderation status, or other official credential.

### 3.5 Victory and match presentation

- Victory and result stamps.
- End-of-match map presentation.
- Brief, restrained celebration effects.
- Match intro/outro frames.
- Survey record certificates.

Do not delay a rematch, obscure the final result, or make an animation that gives timing or information advantage. Players should be able to skip or disable these effects.

### 3.6 Environmental presentation

- Menu and atlas weather treatments.
- Local cosmetic materials visible in non-critical environment regions.
- Optional decorative map framing and regional art.
- Ambient particles that remain outside critical tactical layers.

Environmental cosmetics have the highest risk of interfering with strategic readability. They must never alter movement costs, navigability, line-of-sight, resource locations, elevation, route geometry, objective locations, or any other gameplay data. They must pass the map readability test suite before release.

## 4. Cosmetic collection themes

Collections should tell parts of Vorava's history. A collection may contain a unit finish, structure finish, banner, profile plate, and atlas treatment, but each component should also be obtainable or usable independently unless a reward is explicitly a single achievement object.

### The First Measure

Theme: the original shared survey effort.

Visual language:
- pale survey ceramic;
- brushed brass and dark mineral hardware;
- early register symbols;
- precise circles, parallel lines and measured ticks;
- restrained paper, ink and instrument motifs.

Possible items:
- First Measure unit livery;
- Surveyor's Plate profile frame;
- Open Register banner;
- original map-cover treatment;
- First Measure commemorative stamp.

### The Siltturn

Theme: seasonal rivers, shifting shoals and delta surveys.

Visual language:
- pale sediment;
- muted turquoise;
- reed and lichen textures;
- waterline marks;
- delta branching and flood-season annotations.

Possible items:
- Siltwake structure materials;
- Siltturn map frame;
- Delta Survey emblem;
- river-chart result card.

### The Emberfold Register

Theme: basalt terraces, mineral uplands and volcanic architecture.

Visual language:
- basalt and charcoal surfaces;
- oxidized copper;
- warm mineral trim;
- stepped strata patterns;
- rugged but functional construction details.

Possible items:
- Emberfold unit material set;
- Basalt Survey Post architecture;
- Ashward-inspired banner;
- geological archive plate.

### The Broken Register

Theme: disputed records and revised maps.

Visual language:
- crossed-out boundary lines;
- revision marks;
- overprinted map layers;
- slate and restrained violet;
- offset grids and annotation stamps.

Possible items:
- Revision Mark profile plate;
- Broken Register atlas frame;
- archival banner;
- result-card revision stamp.

### Vesper Shoals

Theme: archipelagos, reefs, shallows and navigational passages.

Visual language:
- deep blue channels;
- pale sand and mineral shelves;
- sea-glass details;
- wave-height contours;
- island and passage symbols.

Possible items:
- Shoal Survey structure trim;
- Vesper chart frame;
- Passage Keeper emblem;
- coastal unit livery.

These are content directions, not assertions that the related factions, assets or game modes already exist.

## 5. Rarity, tiers and collection organization

Use descriptive catalogue tiers rather than random drop probabilities or artificial scarcity.

Suggested labels:
- **Field Issue:** simple, useful, broadly earnable cosmetic.
- **Survey Issue:** more elaborate finish or collection component, with a clear achievement or progression route.
- **Archive Edition:** commemorative or elaborate presentation item tied to a documented event, season, or challenge.

A tier describes the scope and finish of the art asset, not power, gameplay value, rank, or a probability of receiving it.

Do not make rarity depend on randomized paid rewards. If an item is scarce because it commemorates a real event, preserve its provenance and explain how it was obtained. Avoid creating a pressure loop where players must log in or pay before a timer expires.

## 6. Acquisition and economy

### Earnable content

Preferred acquisition routes:
- exploration and map-survey achievements;
- faction progression;
- competitive milestones;
- participation in seasonal events;
- completing a documented collection challenge;
- community events and curated creator contributions, if introduced later.

Earnable rewards should have clear requirements, visible progress, and permanent ownership after unlock.

### Direct purchases

If VORAVA sells cosmetics:
- show the exact item and full price before checkout;
- sell the exact item selected by the player;
- show a usable preview;
- disclose whether the cosmetic is compatible with the player's currently available units/structures;
- do not hide the real price behind multiple layers of premium currency;
- do not use randomized paid rewards;
- do not sell gameplay advantages, convenience that affects competitive fairness, or access to core gameplay systems;
- do not use deceptive discounts, countdowns, rotating scarcity, or pressure prompts.

Use a permanent catalogue where practical. If a real-world event collection is eventually archived, clearly explain its status and preserve the ownership of existing items.

### Duplicates and collections

- Never charge a player twice for an item they already own.
- Display collection completion and missing pieces.
- Do not force bundle purchases to obtain one desired item.
- Allow individual pieces to be previewed and selected.
- If bundles are offered, disclose every included item and the total price.
- Do not introduce paid randomization or duplicate-conversion schemes.

### Trading

Trading is not recommended for the initial version. It adds fraud, account security, moderation, value-transfer, and support complexity without being necessary for player expression. Revisit only if a mature economy and moderation model justify it.

## 7. Cosmetic slots and loadouts

A possible loadout structure:

| Slot | Example | Competitive restriction |
|---|---|---|
| Unit livery | Ceramic, basalt, weathered alloy | Silhouette and role cues unchanged |
| Unit insignia | Faction seal / personal mark | Must not replace faction recognition |
| Structure style | Trim, roof, surface material | Footprint and function unchanged |
| Banner | Player or faction banner | Must remain outside tactical overlays |
| Profile plate | Decorative border and emblem | No false competitive credential |
| Atlas frame | Chart border, index marks | Map data and view remain unchanged |
| Result stamp | Victory/participation mark | Result remains clear and factual |
| Ambient effect | Subtle noncritical particles | Must be reducible/disableable |

Allow players to mix eligible pieces. A preset loadout system is useful so players can save combinations and switch quickly.

## 8. Competitive visual-parity standard

Every cosmetic must pass these checks before release:

1. **Silhouette parity:** unit and structure silhouettes stay recognizable and consistent.
2. **Scale parity:** no meaningful change to visible size, footprint, collision, or selection bounds.
3. **Timing parity:** no changes to movement, attack, cooldown, build, response, or animation timing.
4. **Information parity:** ownership, selection, health/damage, objective, route, and warning states remain equally readable.
5. **Contrast parity:** cosmetics cannot blend into any supported biome or faction overlay.
6. **Effect parity:** particle effects, glow, opacity, and animation cannot obscure gameplay or communicate faster/slower information.
7. **Audio parity:** cosmetic sounds cannot mask standardized competitive cues or imitate important alerts.
8. **Accessibility parity:** high-contrast, reduced-motion, and color-universal options remain effective.
9. **Zoom parity:** the cosmetic must be readable and non-disruptive at every supported gameplay zoom.
10. **Opponent parity:** opponents receive the same tactical information as they would against the default appearance.

A cosmetic that fails one of these tests should be revised or excluded from competitive matches.

## 9. Player control and accessibility

Recommended settings:
- use default competitive appearance for all units and structures;
- show faction symbols and patterns at all times;
- independently reduce or disable cosmetic particles;
- reduce or disable nonessential cosmetic animation;
- choose high-contrast interface mode;
- choose map ownership pattern and marker size;
- enable outlines or text backgrounds for critical interface labels;
- use a color-vision-friendly faction display preset.

These are usability settings and must never be locked behind purchases.

## 10. Preview and collection interface

The cosmetic catalogue should contain:
- item name and collection;
- large preview with neutral lighting;
- preview at normal match zoom and at zoomed-out scale;
- supported unit/structure compatibility;
- acquisition method and exact unlock conditions;
- direct price, where applicable;
- owned/equipped status;
- a visible competitive-clarity note;
- a one-click option to restore the standard appearance.

The **Fieldbook** is the recommended collection view. It records each player's owned pieces, achievement provenance, collection history, and earned survey marks. It should feel like a personal archive rather than a pressure-driven shop.

## 11. Initial release scope

Do not build a large cosmetic economy before the core visual system works.

Suggested first release:
1. One default standard unit/structure appearance set.
2. Two alternate unit-material finishes.
3. Two alternate structure-material finishes.
4. Three player profile plates.
5. Three banners.
6. Two atlas frames.
7. One earnable First Measure collection.
8. One Siltturn event collection with permanent ownership after earning.
9. A Fieldbook inventory and preview UI.
10. A reduced-effects / default-appearance settings option.

All items should be obtainable or usable independently where practical. The first release should validate that cosmetics add identity without making competitive play harder to read.

## 12. Research basis and limits

The design direction is informed by:
- Böffel et al. (2022), [Character Customization With Cosmetic Microtransactions in Games: Subjective Experience and Objective Performance](https://doi.org/10.3389/fpsyg.2021.770139). A small within-participant study found increased avatar identification with choice customization, but did not find statistically significant improvements in fun, perceived competence, or objective task performance. This supports customization as an identity feature, not as a guaranteed engagement or performance lever.
- Li, Freeman and Wohn (2020), [Power in Skin: The Interplay of Self-Presentation, Tactical Play, and Spending in Fortnite](https://doi.org/10.1145/3410404.3414262). The study links self-presentation motives such as uniqueness, aesthetics, status and community identity to cosmetic spending behavior in Fortnite. Its game-specific samples and methods limit generalization.
- Zendle, Meyer and Ballou (2020), [The changing face of desktop video game monetisation](https://doi.org/10.1371/journal.pone.0232780). This study tracks exposure to monetization features among popular Steam games from 2010–2019; it does not show that every cosmetic purchase harms players.
- Gibson et al. (2022), [The relationship between videogame micro-transactions and problem gaming and gambling: A systematic review](https://doi.org/10.1016/j.chb.2022.107219). The review found consistent links between loot-box purchasing and problem gambling but noted uncertainty about causality and gaps in evidence for other transaction types.
- Riot Games (2021), [Clarity in League](https://www.leagueoflegends.com/en-us/news/dev/clarity-in-league/). Its published design principles emphasize preserving silhouettes, visual hierarchy, low visual noise and parity in cosmetic effects.
- Microsoft, [Xbox Accessibility Guideline 102: Contrast](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/102) and [Guideline 117: Visual distractions and motion settings](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/117).

These sources inform design hypotheses. They do not establish the exact best price, catalogue size, reward cadence, or cosmetic demand for VORAVA. Those should be tested with players and revised using observed behavior.

## 13. Decisions still open

- Whether faction-specific cosmetics are selected by the player or automatically themed to the chosen faction.
- Whether cosmetics apply to all units/structures by loadout or to individual object types.
- Whether the initial game will have paid cosmetics at all.
- The exact prices, if direct purchases are introduced.
- Whether community-created cosmetics will ever be accepted.
- Which environmental cosmetics can pass the strict competitive map readability tests.

**Current design decision:** VORAVA's cosmetics are a player-expression and world-history system. They never change the competitive rules, and the acquisition system favors direct choice and permanent earnable rewards over randomness and scarcity pressure.


## 14. Research basis and validation programme

The evidence review supporting this specification is recorded in [VORAVA Palette and Cosmetics Research](../research/VORAVA_PALETTE_AND_COSMETICS_RESEARCH.md). The next-stage study plan is in [VORAVA Competitive Readability and Cosmetic Economy Research](../research/VORAVA_COMPETITIVE_READABILITY_AND_COSMETIC_ECONOMY_RESEARCH.md).

Key implications:

- Cosmetic parity is perceptual as well as mechanical. A skin can leave statistics untouched but still reduce visibility, recognition or cue clarity.
- Color-vision simulation is an early testing tool, not a substitute for human validation with players with color-vision deficiencies.
- The Fieldbook should preserve an item's provenance and context, support player curation and optional sharing, and remain separate from the core competitive loop.
- Earnable permanent content should be tested before any paid or time-limited progression system is considered.
- No candidate color, cosmetic finish or acquisition model is production-approved solely because it appears in a research report.

The release gate is task performance against the standard asset across all supported biomes, zoom levels and important accessibility conditions. If a cosmetic reduces tactical recognition or obscures essential information, it does not ship in competitive play.
