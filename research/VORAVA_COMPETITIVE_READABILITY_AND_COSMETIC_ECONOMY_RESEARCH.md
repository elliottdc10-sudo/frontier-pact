# VORAVA — Competitive Readability and Cosmetic Economy Research

**Research date:** 12 November 2026  
**Status:** Evidence synthesis and research plan; implementation gates remain open  
**Research scope:** Tactical visual hierarchy, map and faction encoding, color accessibility, cosmetics parity, progression, monetization ethics, player collection interfaces  
**Companion report:** [Palette and Cosmetics Research](VORAVA_PALETTE_AND_COSMETICS_RESEARCH.md)

> **Production principle:** The world may be visually rich. The game state must be visually unambiguous.

## 1. Executive findings

This second research pass examined how VORAVA can protect competitive legibility while building a distinctive world-linked cosmetics system.

The strongest conclusions are:

1. **Separate scenic detail from tactical information.** Terrain and atlas art can carry geological and ecological richness. Unit state, ownership, routes, objectives, warnings and selection need stable, high-priority signals.
2. **Do not use color alone for ownership or game state.** Use consistent combinations of hue, luminance, shape, line pattern, symbol and label. Keep the map from becoming a patchwork of redundant patterns that itself creates noise.
3. **Cosmetic parity is perceptual, not just mechanical.** A skin can leave all stats unchanged and still camouflage a unit, distort role recognition or obscure important cues.
4. **A permanent, curated Fieldbook fits VORAVA better than a pressure-driven battle pass.** Let cosmetics record where and how they were earned, allow player curation and sharing, and preserve gameplay rules.
5. **Do not choose monetization before validating the core game.** Begin with earnable cosmetic prototypes. If the game later sells items, favor direct purchases with clear prices and exact previews. Do not introduce paid randomization or artificial expiry pressure.

## 2. Visual hierarchy for a rich competitive atlas

### 2.1 The key separation

Use at least three deliberately different visual layers:

| Layer | What belongs here | Priority |
|---|---|---|
| World layer | Terrain, rivers, ridges, vegetation, coastlines, geology, atmosphere and regional art | Rich but subordinate |
| Tactical layer | Units, buildings, routes, resources, objectives, ownership, selection, warnings and action cues | Highest during play |
| Interface layer | Economy, command controls, timers, status summaries, map legend and player information | Consistent and scannable |

The tactical layer must win whenever a world-art detail conflicts with gameplay information. Do not solve every clutter problem by adding another outline, icon, minimap or floating label. First reduce or simplify the source of the clutter.

### 2.2 Design rules

- Maintain stable silhouettes and recognizable object roles.
- Reserve the highest visual contrast and strongest motion for the most important current gameplay event.
- Keep decorative animation, particles, weather and ambient light away from the tactical layer.
- Use dynamic label visibility or decluttering when there are too many map labels; prioritize the most useful information at the current zoom.
- Keep a consistent visual meaning for selection, contested ownership, neutral ownership, resources, warnings and objective markers.
- Give important controls direct labels and predictable positions. Do not make critical controls change identity when notifications appear.
- Keep explanatory text short during live play. Put deeper explanation in tutorials, post-match analysis or optional inspection panels.
- Provide a single coherent map-reading experience before adding secondary map views. A minimap or analytics view should solve a demonstrated problem, not become another interface that players must monitor.

### 2.3 Research evidence

**Age of Empires IV UX case.** A designer's account describes a deliberate information hierarchy, reduced HUD footprint, vertical resource scanning near relevant production options, keyboard support and iterative playtesting. This is a practitioner account rather than a controlled experiment. Source: https://kevinhustler.me/aoe4

**Total War: Troy UX case.** Creative Assembly's UX designer describes testing new and experienced players. Testing exposed unexpected control-discovery problems in a familiar interface; the team revised notification and turn-control behavior after observing real players. This is a developer case study, not a universal usability law. Source: https://www.gamedeveloper.com/production/deep-dive-evolving-the-ux-ui-of-i-a-total-war-saga-troy-i-using-player-feedback

**Dota 2 broadcast explanation study.** Robertson et al. (2021) studied 111 Dota 2 players. Short interactive text prompts explaining what was happening improved recall compared with no explanation; longer, more detailed why-explanations raised reported cognitive load. This is an esports-broadcast context, not a live RTS interface experiment, but it supports concise, layered information. DOI: https://doi.org/10.1145/3397481.3450699

**StarCraft II visualization study.** Kuan, Wang and Chuang proposed global-to-local views, battle glyphs, heat maps and movement arrows to help players understand replays. Their study involved 20 SC2 players and supports a useful approach for post-match analysis. It does not prove that the same density of overlays belongs in a live match. Source: https://people.cs.nycu.edu.tw/~yushuen/data/SC_Vis17.pdf

## 3. Color and map accessibility

### 3.1 The map encoding rule

No essential fact can depend on one fixed color alone. Every important faction or tactical distinction should have a second, independent cue.

Examples:

| Information | Primary cue | Backup cue |
|---|---|---|
| Faction ownership | Faction color | Glyph + border shape or line pattern |
| Friendly unit | Team color | Friendly outline and owner symbol |
| Opponent unit | Opponent color | Distinct glyph/border |
| Selected object | Highlight color | Double outline or selection brackets |
| Contested territory | Contested accent | Dashed edge + contested icon |
| Resource node | Resource color | Resource icon + fixed marker shape |
| Warning | Warning accent | Warning symbol + concise label |
| Route | Route color | Line style, direction arrow and endpoint symbols |

Avoid making the player decode four similar shades with no differences in shape, pattern or iconography. Equally, avoid applying dense textures to every tile. Redundant cues should add clarity rather than clutter.

### 3.2 Evidence

- Geddes et al. (2025) reviewed 113 research papers on colour-vision-deficiency design methods. Their review found that the design-tool landscape heavily relies on simulations and offers limited support for exploring better palette alternatives. This makes automated simulation an early warning tool, not a complete validation process. DOI: https://doi.org/10.1145/3663547.3746370
- Pinheiro, Viana and Darin (2023) report three empirical studies on color-vision simulations in game design. Their work supports integrating simulations early while also considering the contribution of color-vision-deficient players. DOI: https://doi.org/10.1145/3611026
- Engeset et al. (2022) tested map color/pattern presentations with users with and without color-vision deficiency. Preferences differed between groups; patterned and color-only maps were not universally preferred by the same users. This is a reminder that overlays trade accessibility benefits against visual density. DOI: https://doi.org/10.1016/j.ijdrr.2022.103034
- W3C WCAG 2.2 states minimum contrast thresholds of 4.5:1 for normal text, 3:1 for large text and 3:1 for meaningful non-text graphical objects and UI components against adjacent colors. Source: https://www.w3.org/TR/WCAG22/
- Scottish Government map guidance recommends thoughtful palette selection, limits on color complexity, clear legends, testing grayscale, and using shape, symbol, pattern, line thickness and labels as additional channels. Source: https://designsystem.gov.scot/guidance/maps/using-colour-in-maps

### 3.3 VORAVA-specific requirements

- Keep faction, biome and semantic tactical color systems separate.
- Test every faction combination over every biome family and every supported map overlay.
- Check actual marker sizes at normal and minimum supported zoom, not only large artboard swatches.
- Test color-only, color plus glyph, and color plus pattern treatments to find the least cluttered accessible encoding.
- Offer meaningful faction-color presets and custom marker options where feasible; these must be free and available to every player.
- Ensure the world remains understandable in grayscale and common CVD simulations, but validate with human participants as well.
- Use a persistent legend and consistent marker grammar. Never change the meaning of a color or marker between modes.

## 4. Cosmetics and competitive integrity

### 4.1 A cosmetic can change perception without changing statistics

VORAVA must treat these as competitive failures:

- A finish blends into one biome or dark terrain patch more than the standard asset.
- A skin makes a unit harder to identify or confuses it with another role.
- A decorative attachment changes the apparent size or silhouette.
- A particle effect hides a route, objective, attack, selection or ownership marker.
- Cosmetic animation makes a unit appear to move, build or attack at a different time.
- Cosmetic audio masks or resembles a standardized tactical cue.
- An opponent sees materially less information than they would see with the standard asset.

A cosmetic should not pass simply because hit points, movement speed and damage values remain identical.

### 4.2 Developer precedent and independent evidence

Riot's League clarity article identifies three design goals: gameplay conveyance, visual hierarchy and minimal noise. It describes silhouettes as central to unit/character recognition and discusses the need for effects and skins to preserve clarity. Source: https://www.leagueoflegends.com/en-us/news/dev/clarity-in-league/

Riot's VALORANT skin-production account describes rules intended to preserve competitive integrity, including restrictions on how models, effects, animations and sounds are presented. This is a direct account from a shipped competitive game team, but it is a developer source rather than independent experimental evidence. Source: https://playvalorant.com/en-gb/news/dev/the-craft-and-fantasy-of-valorant-weapon-skins/

Freeman et al. (2022) analyzed 2,685 Reddit posts from five competitive online game communities to study perceptions of fairness around purchases. It highlights the ethical and social complexity of paid items in competitive games. The posts are not a representative sample of all players. DOI: https://doi.org/10.1145/3549510

Böffel et al. (2022) found no significant objective performance difference in a specific controlled cosmetic-customization task with 24 participants, while customization did increase reported avatar identification. The narrow study should not be misread as evidence that camouflage, confusing silhouettes or altered visual cues are safe. DOI: https://doi.org/10.3389/fpsyg.2021.770139

### 4.3 VORAVA certification gate

Every competitive cosmetic needs a parity review against its default asset:

1. silhouette and role recognition;
2. visible size, footprint and selection bounds;
3. ownership and team identity;
4. selection, health, damage, warning and objective indicators;
5. visibility over all biome textures and lighting;
6. animation and action timing;
7. particle size, opacity and visual noise;
8. audio cue equivalence;
9. readability at minimum, normal and maximum zoom;
10. readability from the opponent's point of view;
11. accessibility settings and CVD conditions.

Any failure blocks competitive release until the asset is revised or excluded from the relevant competitive context.

## 5. Progression and cosmetic economy

### 5.1 Strongest fit for VORAVA: permanent Fieldbook

A Fieldbook should record the player's cosmetic and exploration history. It is an archive, not an additional grind loop.

Each entry can record:
- what the item is;
- its region, season or historical collection;
- where/how it was earned or acquired;
- date or match provenance where appropriate;
- compatible cosmetic slot;
- player-selected display/caption;
- whether the item is owned, equipped or still undiscovered.

Let players curate a featured page and share a profile view. Keep the archive navigable and useful without requiring daily maintenance.

Toups et al. (2016) identify player curation, preserving the context of collected objects, protecting game mechanics and sharing as design implications for digital game collection interfaces. DOI: https://doi.org/10.1145/2967934.2968088

### 5.2 Acquisition methods ranked for the prototype

| Method | Fit for VORAVA | Main risk | Recommendation |
|---|---|---|---|
| Discovery rewards | Very high | Reward becomes grind or chores | Prototype first |
| Skill/mastery rewards | Very high | Rewards imply pay-to-win rank or privilege | Prototype first |
| Permanent collection challenges | High | Completion pressure if overly broad | Keep optional and transparent |
| Direct cosmetic purchases | Possible later | Price/value and fairness trust | Defer until demand is validated |
| Paid seasonal pass | Weak initial fit | Expiry pressure and obligation to play | Do not build first |
| Paid randomized rewards | Poor fit | Chance-based spending and transparency concerns | Exclude from design |

### 5.3 Why not build a battle pass by default?

Gibson et al. (2023) interviewed 11 players about microtransactions. Themes included self-control and impulsivity, perceived obligation after purchase, guilt/regret and feeling tricked. Participants who purchased battle passes sometimes felt obligated to keep playing. This is qualitative evidence about experiences, not a prevalence estimate. DOI: https://doi.org/10.1016/j.chb.2023.107766

Petrovskaya and Zendle (2025) report a mixed-methods Dota 2 battle-pass investigation. It is a preprint, not peer-reviewed at the time reviewed here. Participants' attitudes included both positive views and concerns about elitism and difficulty obtaining rewards without spending. DOI: https://doi.org/10.31219/osf.io/vnmeq_v2

Petrovskaya, Deterding and Zendle (2022) analyzed 801 negative game reviews and found player concerns around fairness, transparency and degraded user experience. Because the sample consists of negative reviews, it should be used to identify failure modes, not estimate the overall frequency of those views. DOI: https://doi.org/10.1145/3491102.3502056

Niknejad et al. (2024) examined user-generated data from 1,496 mobile games and documented dark-pattern concerns across games. The study is focused on mobile games and should not be treated as direct evidence about the browser RTS market. DOI: https://doi.org/10.1145/3701571.3701604

**VORAVA decision:** prototype permanent earnable content first. Do not put a paid timer in the first progression design. If the team later revisits a pass, it should be optional, non-expiring after purchase, clearly priced, free of gameplay power and free of pressure-based reminders. Test whether it solves a real product need before building it.

## 6. The next research programme

The literature has identified design risks. It cannot decide the exact VORAVA palette, marker geometry, acquisition cadence or ideal catalogue. Those require product-specific experiments. The following programme is the next work, in priority order.

### Study A — Competitive map readability

**Question:** Can players correctly and quickly recognize units, factions, ownership, routes, objectives and contested areas on VORAVA's detailed maps?

**Prototype conditions:**
- six biome families;
- two-player then four-player faction combinations;
- standard view, zoomed-out view and minimap;
- baseline color-only presentation, redundant glyph presentation and a carefully limited pattern presentation;
- normal vision, grayscale and common CVD simulations;
- static screenshots first, then short live scenarios with moving units and overlapping map signals.

**Tasks:**
- identify the owner of a marked unit/territory;
- distinguish two opposing units at a glance;
- trace a route and find its endpoint;
- identify a contested objective;
- locate a resource;
- report which object is selected;
- notice a warning while the map is busy.

**Measures:**
- accuracy by task and condition;
- time to correct identification;
- false identification rate;
- route-tracing error;
- confidence calibration;
- subjective workload and perceived clutter.

**Participants:** start with a small formative group including novice and experienced strategy players, then include participants with different types of CVD in subsequent validation. A small prototype sample is for finding problems, not making population-level claims.

**Deliverable:** a tested faction palette, marker grammar, legend and map-layer priority specification.

### Study B — Cosmetic parity sandbox

**Question:** Do unit finishes, structure trim, markers and cosmetic effects preserve the same tactical recognition as the default assets?

**Conditions:**
- default assets;
- subtle material finish;
- high-contrast finish;
- structure trim;
- command marker variant;
- nonessential particle/celebration effect.

Test each from both players' perspectives, across each biome and supported zoom level. Include dense battles, terrain occlusion and color-vision conditions.

**Measures:**
- unit/role recognition accuracy;
- time to identify owner and role;
- missed warning/objective/selection cues;
- subjective distraction;
- opponent-reported visibility and fairness.

**Release criterion:** no meaningful reduction in recognition or cue detection compared with the base asset. Establish a non-inferiority margin after pilot variance is known; do not invent a statistical threshold before collecting baseline data.

**Deliverable:** a cosmetic certification checklist and automated/manual review template.

### Study C — Fieldbook concept test

**Question:** Does a permanent planetary archive create meaningful identity and discovery, or does it feel like a checklist?

Compare three lightweight interactive concepts:
1. inventory grid;
2. atlas-based geographic collection;
3. personal museum / curated display.

Ask players to find a past reward, explain why they value it, curate a page, identify how an item was obtained and share a display. Observe whether provenance and context make items more meaningful.

**Measures:** task success, time-to-find, comprehension of acquisition, perceived ownership, self-expression, browsing burden and optional sharing intent.

**Deliverable:** Fieldbook information architecture, item metadata schema and profile-display rules.

### Study D — Acquisition fairness interviews

**Question:** Which reward structures feel fair, motivating and understandable without coercion?

Present non-transactional mockups for:
- exploration rewards;
- mastery rewards;
- permanent collection milestones;
- direct purchase with exact item and price;
- optional seasonal progression with no expiring paid unlocks.

Discuss fairness, autonomy, perceived value, clarity of requirements, privacy, and whether the reward changes the perceived competitiveness of a player. Do not collect real money or encourage spending in this research.

Recruit varied levels of strategy-game experience and include younger players only under appropriate consent, privacy and age-appropriate research procedures.

**Deliverable:** acquisition principles, purchase interface requirements (if later applicable), and a no-go list of dark patterns.

### Study E — Palette / interface prototype bake-off

Create controlled alternatives for the VORAVA dark UI, light atlas surface, focus state, button fills, labels and small tactical markers. Compare existing tokens to candidate colors from the companion palette report.

Test:
- standard and high-contrast display settings;
- daylight and low-brightness viewing;
- small text and compact controls;
- focus/hover/disabled/selected states;
- adjacent biome and faction colors.

**Measures:** text and non-text contrast, task accuracy, control discoverability, color discrimination, legibility and preference. Preference is secondary to comprehension.

**Deliverable:** production token table with approved foreground/background combinations, focus colors and component examples.

## 7. Research and implementation gates

| Gate | Required evidence | Decision |
|---|---|---|
| Palette gate | Contrast checks + map context checks + CVD simulation + human validation | Approve/revise tokens |
| Faction encoding gate | Reliable owner recognition over all supported biomes and zoom levels | Lock faction colors and symbols |
| Tactical UI gate | High task accuracy and low confusion in dense match scenes | Lock tactical visual hierarchy |
| Cosmetic gate | Recognition and cue parity with base appearance | Approve each cosmetic asset |
| Fieldbook gate | Players can find, understand, curate and share entries without excessive friction | Build/iterate collection UI |
| Economy gate | Clear preference and fairness evidence; no coercive mechanics required | Decide whether any monetization is needed |

Keep these gates independent. A successful brand palette does not validate faction markers. A successful Fieldbook concept does not validate the shop. A cosmetic that passes on one biome does not automatically pass on every map.

## 8. Research limitations and confidence

| Evidence class | What it supports | What it cannot establish |
|---|---|---|
| WCAG 2.2 | Interface contrast thresholds | Whether all RTS tactical signals are understandable |
| Peer-reviewed accessibility studies | Common CVD design failure modes and evaluation methods | A final VORAVA-specific palette |
| Map-comparison studies | Tradeoffs between color, pattern and annotations | One universally preferred map encoding |
| Peer-reviewed cosmetic and collection studies | Possible identity, curation, context and fairness mechanisms | VORAVA's demand, retention or willingness to pay |
| Small qualitative interviews | Experiences and failure modes worth testing | Population prevalence |
| Developer design accounts | Production constraints and shipped-game practices | Independent causal proof |
| Preprints | Emerging research leads | Settled consensus |
| VORAVA prototypes | Product-specific comprehension and usability evidence | Long-run commercial success without live product data |

### Key cautions

- Several studies use small or self-selected samples. Treat them as evidence about possible mechanisms and failure modes, not universal player behavior.
- Research about FPS cosmetics and mobile monetization does not transfer perfectly to a top-down/browser RTS.
- Contrast ratios do not replace task-based testing.
- Color-vision simulations do not replace testing with players with CVD.
- Player preference cannot override a competitive-readability failure.
- Engagement and retention are not automatically signs of a healthy progression system.

## 9. Priority order for VORAVA

1. **First:** build a readable map and faction-color prototype. Without this, the art palette and cosmetics cannot be evaluated responsibly.
2. **Second:** run the cosmetic parity sandbox using the default unit and structure assets.
3. **Third:** prototype the Fieldbook as an archive with curation and provenance.
4. **Fourth:** test earnable progression and only then consider whether direct purchases are needed.
5. **Last:** consider seasonal paid tracks only if player research shows a clear benefit and the design can avoid pressure mechanics.

## 10. References

### Accessibility and cartography

- Geddes, Connor, Edward Curran Eggertson, Jonathan Sutton and Garreth W. Tigwell. 2025. “Designing for Colour Vision Deficiency: A Scoping Review of Resources That Support Designers in Choosing Accessible Colours.” ACM ASSETS. https://doi.org/10.1145/3663547.3746370
- Pinheiro, Mateus, Windson Viana and Ticianne de Gois Ribeiro Darin. 2023. “Why Should Red and Green Never Be Seen? Exploring Color Blindness Simulations as Tools to Create Chromatically Accessible Games.” ACM CHI PLAY. https://doi.org/10.1145/3611026
- Engeset, Rune Verpe, Gerit Pfuhl, Camilla Orten, Jordy Hendrikx and Audun Hetland. 2022. “Colours and Maps for Communicating Natural Hazards to Users with and without Colour Vision Deficiency.” https://doi.org/10.1016/j.ijdrr.2022.103034
- W3C. 2024. “Web Content Accessibility Guidelines (WCAG) 2.2.” https://www.w3.org/TR/WCAG22/
- Scottish Government Design System. 2025. “Using Colour in Maps.” https://designsystem.gov.scot/guidance/maps/using-colour-in-maps

### Competitive clarity and strategy-game interface design

- Riot Games. 2021. “Clarity in League.” https://www.leagueoflegends.com/en-us/news/dev/clarity-in-league/
- Khanolkar, Preeti and Sean Marino. 2020. “The Craft and Fantasy of VALORANT Weapon Skins.” https://playvalorant.com/en-gb/news/dev/the-craft-and-fantasy-of-valorant-weapon-skins/
- Robertson, Justin, Athanasios V. Kokkinakis, Jonathan Hook, Ben Kirman, Florian Block, Marian F. Ursu, Sagarika Patra, Simon Demediuk, Anders Drachen and Oluseyi Olarewaju. 2021. “Wait, But Why? Assessing Behavior Explanation Strategies for Real-Time Strategy Games.” IUI. https://doi.org/10.1145/3397481.3450699
- Kuan, Yen-Ting, Yu-Shuen Wang and Jung-Hong Chuang. “Visualizing Real-Time Strategy Games: The Example of StarCraft II.” https://people.cs.nycu.edu.tw/~yushuen/data/SC_Vis17.pdf
- Hustler, Kevin. “Age of Empires IV” UX case study. https://kevinhustler.me/aoe4
- Tokmakchiev, Alex. “Deep Dive: Evolving the UX/UI of A Total War Saga: Troy Using Player Feedback.” Game Developer, 2020. https://www.gamedeveloper.com/production/deep-dive-evolving-the-ux-ui-of-i-a-total-war-saga-troy-i-using-player-feedback

### Cosmetics, fairness, collections and progression

- Freeman, Guo, Karen Wu, Nicholas Nower and Donghee Yvette Wohn. 2022. “Pay to Win or Pay to Cheat: How Players of Competitive Online Games Perceive Fairness of In-Game Purchases.” https://doi.org/10.1145/3549510
- Böffel, Christian, et al. 2022. “Character Customization With Cosmetic Microtransactions in Games: Subjective Experience and Objective Performance.” https://doi.org/10.3389/fpsyg.2021.770139
- Toups Dugas, Phoebe O., Nicole K. Crenshaw, Rina R. Wehbe, Gustavo F. Tondello and Lennart E. Nacke. 2016. “The Collecting Itself Feels Good: Towards Collection Interfaces for Digital Game Objects.” https://doi.org/10.1145/2967934.2968088
- Gibson, Erin, Mark D. Griffiths, Filipa Calado and Andrew Harris. 2023. “Videogame Player Experiences with Micro-transactions: An Interpretative Phenomenological Analysis.” https://doi.org/10.1016/j.chb.2023.107766
- Petrovskaya, Elena and David Zendle. 2025. “The Battle Pass: A Mixed-Methods Investigation into a Growing Type of Video Game Monetisation.” Preprint. https://doi.org/10.31219/osf.io/vnmeq_v2
- Petrovskaya, Elena, Sebastian Deterding and David Zendle. 2022. “Prevalence and Salience of Problematic Microtransactions in Top-Grossing Mobile and PC Games.” https://doi.org/10.1145/3491102.3502056
- Niknejad, Sam, Thomas Mildner and Nima Zargham. 2024. “Level Up or Game Over: Exploring How Dark Patterns Shape Mobile Games.” https://doi.org/10.1145/3701571.3701604

**Research integrity:** This report distinguishes formal accessibility standards, peer-reviewed studies, preprints, developer accounts and product-specific design hypotheses. The next step is validation with a VORAVA prototype, not treating secondary research as a substitute for playtesting.