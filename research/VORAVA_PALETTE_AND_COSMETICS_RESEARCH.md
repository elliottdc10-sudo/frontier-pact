# VORAVA — Palette and Cosmetics Research Report

**Research date:** 12 November 2026  
**Status:** Evidence review and design recommendations; not a final production sign-off  
**Scope:** Brand and interface palette, biome/faction color separation, cosmetic architecture, competitive fairness, acquisition principles  
**Related specifications:** [Theme Bible](../docs/VORAVA_THEME_BIBLE.md), [Cosmetic System](../docs/VORAVA_COSMETIC_SYSTEM.md), [CSS tokens](../design/vorava-theme.css)

> **Conclusion:** Keep the mineral-dark / survey-paper foundation. Tighten how colors are assigned to jobs, protect tactical information from decoration, and make cosmetics express the player's history with Vorava rather than sell a battlefield advantage.

## 1. Executive decision

The existing VORAVA palette is a strong creative foundation. It feels geological, coastal, and cartographic, and it avoids the generic black-neon science-fiction look. The research does not justify replacing it wholesale.

It is not yet a fully validated production palette. The remaining work is to test colors in the actual interface and on representative maps, at real display sizes, under color-vision simulations and with players with color-vision deficiencies.

The most important architectural decision is to keep four color systems distinct:

1. **Brand and interface colors:** surfaces, typography, navigation, buttons, focus states.
2. **Biome and geography colors:** oceans, forests, deserts, volcanic regions, snowfields and unusual ecosystems.
3. **Faction colors:** player/team ownership and identity.
4. **Semantic tactical colors:** selected, contested, neutral, resource, warning and informational states.

A faction color must not be reused casually as a biome color or warning signal. A biome must not communicate ownership. A red/orange signal must not be the only indication of danger or contest.

## 2. Existing palette: contrast audit

The following ratios were calculated using WCAG relative-luminance contrast calculations. These are pairwise values against the specified base color, not a declaration that every use of a color is accessible. Actual interface components, adjacent colors, font size, weight, opacity, surrounding texture and rendered size still matter.

### 2.1 Brand accent contrast against Abyss Ink

Base: Abyss Ink, #17282E.

| Accent | Hex | Contrast against Abyss Ink | Assessment |
|---|---:|---:|---|
| Tideglass | #4F98A0 | 4.59:1 | Passes 4.5:1 normal-text threshold narrowly |
| Cinder Coral | #E77D5C | 5.43:1 | Passes |
| Lichen Gold | #D5B45C | 7.62:1 | Passes |
| Moss | #687F63 | 3.48:1 | Does not pass 4.5:1 for normal text |
| Ridge Violet | #9186AF | 4.52:1 | Passes narrowly |

### 2.2 White foreground text on brand accents

| Accent fill | White text contrast | Assessment |
|---|---:|---|
| Tideglass #4F98A0 | 3.32:1 | Not suitable for normal-size white text |
| Cinder Coral #E77D5C | 2.81:1 | Not suitable |
| Lichen Gold #D5B45C | 2.00:1 | Not suitable |
| Moss #687F63 | 4.37:1 | Slightly below 4.5:1 |
| Ridge Violet #9186AF | 3.37:1 | Not suitable |

**Implementation implication:** do not put small white labels on these lighter accent fills. Use Abyss Ink or another sufficiently dark foreground on accent chips. For white text on buttons, retain the darker functional fills already present in the CSS: Action Primary #286A72 (6.19:1 with white) and Action Attention #A34636 (6.02:1 with white).

Moss remains useful for terrain illustration, large shapes and decorative areas, but should not become small UI text on Abyss Ink without a lighter variant or a different surface.

### 2.3 WCAG context

WCAG 2.2 AA specifies at least 4.5:1 for normal text, 3:1 for large text, and 3:1 for meaningful non-text UI components and graphical objects against adjacent colors. These criteria are especially relevant to the website, menus, labels, buttons, settings and map controls. Gameplay-specific color accessibility also requires recognition testing and redundant visual cues; a passing contrast ratio alone does not establish that teams or tactical states can be distinguished.

Reference: [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/), [Understanding Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast), [Understanding Contrast Minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum).

## 3. Candidate colors for prototype testing

These are optional candidate values, not approved replacements and not added to the CSS token file. Their purpose is to give future interface prototypes more flexibility.

| Candidate | Hex | Proposed use | Current status |
|---|---:|---|---|
| Basalt Panel | #24383D | Raised dark panel between Abyss Ink and current Basalt | Test candidate |
| Deep Ink | #0E191D | Deepest surface / map chrome | Test candidate |
| Archive Paper | #E8E3D5 | Warm light surface and documentation panels | Test candidate |
| Glacier Signal | #8DD8D2 | High-contrast focus or selection accent | Test candidate |
| Survey Sage | #8CA889 | Readable ecological UI accent | Test candidate |
| Iridescent Bloom | #B19AE8 | Rare geological/anomalous content and special presentation | Test candidate |
| Mist | #B9C9C3 | Secondary text on dark surfaces | Test candidate |

Against Abyss Ink, the previously calculated contrast ratios are 11.87:1 for Archive Paper, 9.34:1 for Glacier Signal, 5.86:1 for Survey Sage, 6.28:1 for Iridescent Bloom, and 8.85:1 for Mist. These values support experimentation; they do not establish visual harmony or suitability at every size.

Do not add all seven to production simply because they pass a contrast calculation. A palette becomes less coherent when every available color is used everywhere.

## 4. Faction colors must remain separate from biome colors

The current CSS already separates faction colors, environmental colors and tactical state tokens. Preserve this architecture.

### Recommended rule

A player should be able to identify ownership even when the map is viewed in grayscale, when a biome is visually busy, or when a color-vision simulation makes two hues appear similar.

Use at least two independent cues for each faction:

- hue;
- marker geometry;
- border or line pattern;
- faction glyph;
- short label or owner abbreviation where space allows;
- luminance and outline separation.

The four current faction colors are candidates, not locked choices. They need to be tested together on the same map, including over forests, shallow water, desert, ice, volcanic surfaces and dark UI overlays. The blue candidate in particular should be tested at small marker sizes and against every supported surface.

Do not make a global colorblind filter the only accessibility solution. Provide clear default encoding, useful presets and custom options where needed. Avoid covering every map region with dense patterns: pattern overlays can improve access for some users while making the map busier for others. The appropriate fallback depends on the map task and the density of information.

Relevant evidence: Geddes et al. (2025) reviewed 113 papers on colour-vision-deficiency design resources and found that tools often emphasize simulation while offering limited help generating alternative palettes. Engeset et al. (2022) found different map preferences between colour-vision-deficient and full-colour-vision participants, reinforcing the need to compare color, pattern and annotation treatments rather than assuming one universal answer.

## 5. Biome color families

Use each biome as a coordinated environmental identity, not as a team or tactical signal.

| Biome family | Environmental direction | Art identity |
|---|---|---|
| Pelagic | Deep blue, turquoise, sea-glass green, pale sand | Depth zones, shelves, reef forms, shoals and channels |
| Verdant | Deep moss, sage, muted yellow-green, warm soil | Canopy masses, wetland edges, branching rivers and understory |
| Cinder | Basalt, burnt orange, rust and muted coral | Volcanic shelves, vents, ash plains and mineral strata |
| Cryostone | Ice blue, pale grey, mineral white and cold slate | Glacial cuts, frost fields, exposed rock and snow shadows |
| Sere | Ochre, sandstone, pale gold and dark brown | Dry basins, dunes, salt flats and sparse vegetation |
| Lumenfall | Restrained violet, mineral blue, pale cyan and charcoal | Unusual mineral/biological formations and anomalous light |

Distinct geology, silhouettes, vegetation, shoreline forms and elevation should do most of the recognition work. Simply applying six color filters to the same terrain model will make the world feel like one map with six shaders.

## 6. Typography assessment

The existing hierarchy is sensible:

- Space Grotesk: brand and display headings.
- Inter: body copy and general UI.
- IBM Plex Mono: coordinates, resource values, IDs and compact data.
- Newsreader: optional lore excerpts and editorial moments only.

Four font families may be more than the product needs. Keep Newsreader optional. Test whether it adds meaningful character to the archive without introducing loading cost or inconsistent rendering. Never use display or lore typography for small tactical labels.

## 7. Cosmetic research: what players value

Cosmetics can serve more than one purpose: aesthetic preference, self-expression, identity, status, nostalgia, belonging, and memory of play. Those motivations make a world-linked collection a better fit for VORAVA than generic recolors alone.

Evidence should be interpreted cautiously:

- Koles, Nagy and Vollet (2025) interviewed 20 active French players and described multiple cosmetic-user personas and motivations. This is useful qualitative evidence, not an estimate of what all players want.
- Li, Freeman and Wohn (2020) studied Fortnite players using a survey of 247 and 11 interviews. Their work links cosmetic use to uniqueness, avatar connection, aesthetics, status and community identity. It is game- and community-specific.
- Böffel et al. (2022) studied 24 participants in a constrained League of Legends task. Cosmetic customization increased reported avatar identification, while the measured task did not show a significant objective performance difference. This does not prove every skin is harmless in every competitive context.
- Toups et al. (2016) surveyed more than 180 players about digital collections. Their design implications include player curation, preserving the context of an item, preserving game rules and mechanics, and enabling sharing.

### The VORAVA opportunity

Build cosmetics around evidence of a player's history with Vorava:

- an atlas frame from a region explored;
- a survey stamp from a milestone;
- a banner commemorating a tournament or event;
- a mineral, fossil or botanical specimen found during play;
- an architectural finish associated with a region or historical period;
- a profile plate that records the provenance of an achievement.

The cosmetic is then a piece of the player's personal archive, not simply a new coat of paint.

## 8. Recommended cosmetic catalogue

Keep the existing Cosmetic System specification as the implementation-facing document. This research groups the opportunities into seven catalogue families:

1. **Atlas presentation:** map frames, chart covers, coordinate treatments, survey stamps, region cards, result-card layouts.
2. **Heraldry and faction identity:** emblems, banners, insignia, decorative architectural trim.
3. **Unit presentation:** material finishes, small surface patterns and nonfunctional ornaments inside a fixed silhouette.
4. **Command presentation:** selection rings, movement markers, rally markers and ping styles, provided every style preserves the same meaning and timing.
5. **Player identity:** profile plates, titles, badges, nameplate frames and match introduction cards.
6. **Match presentation:** victory stamps, result screens, brief intros and outros that can be skipped or disabled.
7. **Planetary collectibles:** fossils, botanical specimens, geological curiosities, miniature landmarks and archive objects.

The seventh family is the strongest distinct VORAVA signature. It can make the Fieldbook feel like a personal museum of the player's experiences.

## 9. Tiers and acquisition

Use tiers to describe art scope, production detail or provenance, not a chance of receiving a reward or its competitive value. The current labels in the Cosmetic System are sufficient: Field Issue, Survey Issue and Archive Edition.

Preferred acquisition methods:

- **Discovery:** earn an item by visiting, exploring or completing a world/map objective.
- **Mastery:** earn an item from a documented skill or competitive milestone.
- **Collection:** assemble related pieces through clear, permanent objectives.
- **Direct purchase, if the game later needs it:** show the exact item and total price, let the player preview it and buy it without randomization.

Do not make a player pay for a chance at a cosmetic. Avoid fake discounts, opaque premium currency arithmetic, duplicate charges, forced bundles, deceptive countdowns, daily streak loss and rewards that disappear after a purchase has created an obligation to keep playing.

A paid battle pass should not be the default assumption. Research on player experiences reports obligation to continue playing after buying a pass, and a 2025 Dota 2 battle-pass preprint describes mixed attitudes, including concerns about elitism and reward difficulty without spending. These sources do not prove every pass is harmful, but VORAVA does not need a time-pressure system to support its world-history concept.

## 10. Competitive fairness: non-negotiable cosmetic constraints

A cosmetic can be mechanically neutral and still create an advantage or disadvantage through visibility, camouflage, recognition, distraction or cue interpretation. VORAVA's parity standard should therefore test perception, not only game-state variables.

Every cosmetic must preserve:

- unit and structure silhouette, role recognition and facing cues;
- model size, footprint, collision and selection bounds;
- movement, build, attack, cooldown and response timing;
- owner, team, selection, damage, objective, route and warning readability;
- contrast and visibility across every supported biome and lighting condition;
- particle footprint, opacity, glow, animation and visual prominence;
- standardized important audio cues;
- accessibility settings and opponent-side information.

The opponent must receive the same essential tactical information as they would against the default asset. Environmental cosmetics may not alter any gameplay map property.

Riot's League clarity article treats silhouette, gameplay hierarchy and visual noise as core competitive concerns. Riot's VALORANT weapon-skin development article describes restrictions designed to keep skins within competitive constraints. Those are developer sources, not independent experiments, but they provide useful production precedents.

## 11. Initial release scope

Avoid making a giant cosmetic shop before the core game is proven. A prototype catalogue should be deliberately small:

| Family | Prototype quantity | Purpose |
|---|---:|---|
| Atlas frames | 3 | Test world identity in the collection UI |
| Profile emblems | 6 | Test personal expression |
| Banners | 3 | Test visible social identity |
| Unit finishes | 2 | Test competitive visual parity |
| Structure trims | 2 | Test nonfunctional architecture |
| Command marker styles | 2 | Test tactical meaning preservation |
| Planetary collectibles | 4 | Test the Fieldbook concept |
| Result presentations | 1 | Test end-of-match expression without delay |

These are research prototype quantities, not a production commitment.

## 12. What remains unproven

This research does not establish:

- the final exact hex values for all factions;
- which color set works best on all six biomes;
- the ideal number of cosmetic slots;
- the optimal catalogue size or price;
- whether VORAVA should monetize cosmetics at all;
- that an optional seasonal track improves retention;
- that a collectible archive will improve long-term engagement;
- that any cosmetic is harmless without testing it in the actual game.

The CSS token file has not been changed by this report. Candidate colors remain outside production tokens until tested in interface and gameplay mockups.

## 13. Sources and evidence notes

### Accessibility, color and maps

- Geddes, Connor, Edward Curran Eggertson, Jonathan Sutton and Garreth W. Tigwell. 2025. “Designing for Colour Vision Deficiency: A Scoping Review of Resources That Support Designers in Choosing Accessible Colours.” ACM ASSETS 2025. https://doi.org/10.1145/3663547.3746370  
  **Evidence type:** peer-reviewed scoping review of 113 papers. **Use:** identify the limits of simulation-only practice and contrast-only guidance.
- Pinheiro, Mateus, Windson Viana and Ticianne de Gois Ribeiro Darin. 2023. “Why Should Red and Green Never Be Seen? Exploring Color Blindness Simulations as Tools to Create Chromatically Accessible Games.” Proceedings of the ACM on Human-Computer Interaction, CHI PLAY. https://doi.org/10.1145/3611026  
  **Evidence type:** peer-reviewed empirical work with three studies. **Use:** integrate simulation and accessibility checks early, but include players with CVD.
- Engeset, Rune Verpe, Gerit Pfuhl, Camilla Orten, Jordy Hendrikx and Audun Hetland. 2022. “Colours and Maps for Communicating Natural Hazards to Users with and without Colour Vision Deficiency.” International Journal of Disaster Risk Reduction 76, 103034. https://doi.org/10.1016/j.ijdrr.2022.103034  
  **Evidence type:** peer-reviewed map-comparison research. **Use:** map encoding tradeoffs; map context matters.
- W3C. 2024. “Web Content Accessibility Guidelines (WCAG) 2.2.” https://www.w3.org/TR/WCAG22/  
  **Evidence type:** normative accessibility standard. **Use:** text and non-text contrast thresholds for interface components.
- Scottish Government Design System. 2025. “Using Colour in Maps.” https://designsystem.gov.scot/guidance/maps/using-colour-in-maps  
  **Evidence type:** government design-system guidance. **Use:** practical map legends, palette restraint, redundant channels and grayscale checks.
- Game Accessibility Guidelines. “Ensure No Essential Information Is Conveyed by a Fixed Colour Alone.” https://gameaccessibilityguidelines.com/ensure-no-essential-information-is-conveyed-by-a-fixed-colour-alone/  
  **Evidence type:** practitioner guidance. **Use:** color plus symbols, patterns, labels and player-selectable palettes.

### Cosmetic identity, collection and fairness

- Koles, Béla, Peter Nagy and Philipp Vollet. 2025. Cosmetic microtransaction player-persona research. Journal of Consumer Behaviour 24(4), 1729–1741. https://doi.org/10.1002/cb.2490  
  **Evidence type:** qualitative interviews with 20 French players. **Limit:** small, culturally bounded sample.
- Li, Yue, Guo Freeman and Donghee Yvette Wohn. 2020. “Power in Skin: The Interplay of Self-Presentation, Tactical Play, and Spending in Fortnite.” CHI PLAY. https://doi.org/10.1145/3410404.3414262  
  **Evidence type:** survey (N=247) and interviews (N=11). **Limit:** Fortnite-specific context.
- Böffel, Christian, et al. 2022. “Character Customization With Cosmetic Microtransactions in Games: Subjective Experience and Objective Performance.” Frontiers in Psychology. https://doi.org/10.3389/fpsyg.2021.770139  
  **Evidence type:** controlled study with 24 participants. **Limit:** narrow task and small sample; no broad claim that cosmetics cannot affect competitive perception.
- Toups Dugas, Phoebe O., Nicole K. Crenshaw, Rina R. Wehbe, Gustavo F. Tondello and Lennart E. Nacke. 2016. “The Collecting Itself Feels Good: Towards Collection Interfaces for Digital Game Objects.” CHI PLAY. https://doi.org/10.1145/2967934.2968088  
  **Evidence type:** player survey and collection-interface design research. **Use:** curation, provenance, preservation of mechanics and sharing.
- Freeman, Guo, Karen Wu, Nicholas Nower and Donghee Yvette Wohn. 2022. “Pay to Win or Pay to Cheat: How Players of Competitive Online Games Perceive Fairness of In-Game Purchases.” CHI PLAY. https://doi.org/10.1145/3549510  
  **Evidence type:** analysis of 2,685 Reddit posts across five competitive game communities. **Limit:** community-post sample, not a representative survey.

### Competitive clarity and monetization

- Riot Games. 2021. “Clarity in League.” https://www.leagueoflegends.com/en-us/news/dev/clarity-in-league/  
  **Evidence type:** developer design principles. **Use:** silhouettes, visual hierarchy and noise reduction.
- Khanolkar, Preeti and Sean Marino. 2020. “The Craft and Fantasy of VALORANT Weapon Skins.” https://playvalorant.com/en-gb/news/dev/the-craft-and-fantasy-of-valorant-weapon-skins/  
  **Evidence type:** first-party developer production account. **Use:** competitive skin constraints.
- Gibson, Erin, Mark D. Griffiths, Filipa Calado and Andrew Harris. 2023. “Videogame Player Experiences with Micro-transactions: An Interpretative Phenomenological Analysis.” Computers in Human Behavior 145, 107766. https://doi.org/10.1016/j.chb.2023.107766  
  **Evidence type:** qualitative interviews with 11 players. **Limit:** small qualitative sample; useful for identifying experiences, not prevalence.
- Petrovskaya, Elena and David Zendle. 2025. “The Battle Pass: A Mixed-Methods Investigation into a Growing Type of Video Game Monetisation.” https://doi.org/10.31219/osf.io/vnmeq_v2  
  **Evidence type:** preprint, not peer-reviewed at time of this review. **Use:** provisional caution about elitism and time-limited reward accessibility.
- Petrovskaya, Elena, Sebastian Deterding and David Zendle. 2022. “Prevalence and Salience of Problematic Microtransactions in Top-Grossing Mobile and PC Games: A Content Analysis of User Reviews.” CHI. https://doi.org/10.1145/3491102.3502056  
  **Evidence type:** analysis of 801 negative reviews. **Limit:** intentionally negative review sample; useful for issue discovery, not overall prevalence.
- Niknejad, Sam, Thomas Mildner and Nima Zargham. 2024. “Level Up or Game Over: Exploring How Dark Patterns Shape Mobile Games.” https://doi.org/10.1145/3701571.3701604  
  **Evidence type:** analysis of user-generated data from 1,496 mobile games. **Limit:** mobile-game context; do not assume every result transfers directly to PC/browser RTS.
- Petrovskaya, Elena, Sebastian Deterding and David Zendle. 2022. “Prevalence and Salience of Problematic Microtransactions in Top-Grossing Mobile and PC Games.” https://doi.org/10.1145/3491102.3502056  
  **Evidence type:** peer-reviewed review analysis; listed once above as the principal citation.

**Research integrity:** Peer-reviewed papers, preprints, official standards, developer accounts and design recommendations are different kinds of evidence. Design recommendations in this report remain hypotheses until tested in VORAVA.