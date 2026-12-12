# VORAVA — Living-World Competitive Core Vision

**Prepared:** 13 November 2026  
**Status:** User-directed core vision and research synthesis; not an approved ruleset  
**Priority:** This vision supersedes the shared-object relay as the current direction to investigate. The relay remains a historical alternative, not the assumed next prototype.

> **VORAVA is a competitive strategy game about shaping a living world. Players expand across a richly detailed planet, compete for land and resources, attack and defend rival holdings, build fortifications and infrastructure, and adapt as natural events change the value and accessibility of the land. The map is the game board, not a background image. Players can zoom seamlessly from a planetary view into regions and down to detailed local terrain, with each scale revealing more useful information and interaction.**

**Planet-scale companion:** [VORAVA Planetary Atlas & World Systems Research Dossier](VORAVA_PLANETARY_ATLAS_DOSSIER.md) develops the whole-planet geography, astronomy, climate, oceans, regions, ecology, natural systems, and semantic zoom architecture that this core vision depends on.

## 1. The core fantasy and competitive promise

VORAVA should feel like a world that is worth exploring, competing over, and learning. It is not a static grid with colored ownership pasted over it. The geography has identity and consequences: highlands, basins, rivers, forests, coastlines, passes, resource fields, settlements, and other landmarks should create different opportunities.

The first competitive target remains **1v1**, with other formats considered only after the core is clear and fair.

The central skill should be the ability to:

- read the terrain and understand which areas matter;
- decide where to expand and what to leave exposed;
- choose when to build, fortify, gather, attack, defend, or reposition;
- recognize an opponent's weakness or likely plan;
- convert a successful action into useful territory or leverage;
- avoid letting a temporary lead become an automatic win;
- adapt when the environment changes.

The match should produce a changing contest over land, networks, resources, and initiative. A player should be able to win through strong economic planning, intelligent expansion, defensive preparation, positional pressure, or successful attacks. No single path should dominate every map and every opponent.

## 2. The world map is the main interface

The map must be a continuous, zoomable planetary atlas. Use Google Maps as a reference for navigation and progressive cartographic detail, not as a source of copied map data or art.

Zooming must reveal **new layers of information**, not merely scale up the same image. A region selected at the world scale should remain the same identifiable place as the player zooms into it. The camera should move smoothly, labels should reorganize, and new geometry should appear at appropriate thresholds.

### Suggested semantic zoom hierarchy

The following bands are a design proposal, not fixed Google Maps zoom values. Google's documentation gives a useful reference progression: world around zoom 1, landmass around 5, city around 10, streets around 15, and buildings around 20.

| Scale | What the player sees | What the scale is useful for |
|---|---|---|
| Planet / world | Continents, oceans, major climate zones, broad political or control regions, major routes | Understanding the whole match, expansion fronts, and strategic balance |
| Continental / macro-region | Major regions, borders, mountain systems, rivers, coastlines, key crossings, large resource belts | Choosing expansion directions and identifying valuable areas |
| Regional | Local terrain forms, settlements, resource deposits, routes, supply connections, strategic sites, fortifications | Planning attacks, defenses, construction, and resource access |
| Local terrain | Smaller land parcels, paths, slopes, waterways, structures, individual fortifications, nearby units or groups | Inspecting a contested area and understanding the exact local situation |
| Close detail | Fine terrain features, structure condition, local obstacles, small resource features, control boundaries | Precise interaction and clear feedback about local actions |

The high-zoom view should add depth without forcing players to manage hundreds of tiny objects. A player may inspect a detailed area without every visual feature becoming a separate rule or action. The interface should communicate which details are merely visual and which have gameplay effects.

### Interaction requirements

- Smooth scroll-wheel and pinch zoom, with the cursor or selected location acting as the zoom focus.
- Drag-to-pan, plus visible zoom controls and a reliable reset-to-world view.
- A minimap or overview control so players never lose their place.
- Stable names and IDs for regions as the player moves between scales.
- Labels, borders, icons, and detail density that adapt to the current scale.
- A selected territory or object remains highlighted through zoom transitions.
- Clear visual distinction between owned, allied, neutral, contested, threatened, and unclaimed land.
- Overlays can be switched on for resources, supply, fortification, movement access, and current environmental conditions.

### Technical direction

A vector-map architecture is a strong fit for the browser. Vector geometry can be styled and queried on the client, and map layers can be shown only within suitable zoom ranges. MapLibre's style specification documents vector sources and layer-level minimum and maximum zoom thresholds. This supports a progressive-detail world map without maintaining a separate flattened image for every scale.

Use a consistent world coordinate system and stable feature identifiers across all scales. Keep the underlying world geometry and gameplay state separate from the renderer. The map renderer decides what detail to draw; the rules engine decides what is owned, reachable, productive, vulnerable, or actionable.

Do not build the world as a huge collection of unrelated screens. It should feel like one continuous place.

## 3. Expansion, land, and the spread of power

Territory should matter because different places offer different combinations of access, resources, terrain, and strategic position.

Expansion should create choices rather than an automatic instruction to claim every available tile. Each new holding can offer new options, but it should also create new borders to protect, longer networks to maintain, and more decisions competing for the player's limited attention.

Candidate expansion logic:

- New territory is acquired through a defined claim, settlement, influence, or control action. The exact verb and resolution remain open.
- Expansion should normally connect to an existing holding or network, while special opportunities may allow limited forward expansion.
- The value of a region depends on its geography and resources, not just its raw area.
- Contested land should have an understandable state and a visible path to changing control.
- Capturing a region should create a foothold, not instantly transfer every benefit at full strength.
- Players should be able to preserve more than one route or frontier so one lost connection does not end the match.

Power should be distributed across several related dimensions: territorial reach, resource access, network connectivity, infrastructure, defensive readiness, and the ability to act. A player may lead in one dimension while being vulnerable in another. This is more interesting than a single total-power number that makes the winner obvious.

## 4. Resources and rewards

Resources should be tied to the character of the land. A forest, fertile basin, mineral ridge, coastal area, or energy-rich site should not all be interchangeable copies of the same generic income tile.

Start research with a small number of resource families. Three is a sensible initial target, not a final decision:

- **Provisioning:** supports the ongoing operation of holdings or mobile groups.
- **Materials:** supports construction, repair, and fortification.
- **Specialized resources:** unlock selected improvements or strategic options found only in particular places.

A separate command or action budget may be more useful than turning every decision into another currency. Resource names, formulas, production rates, storage caps, and exact uses remain open.

Rewards should come from more than defeating an opponent. Consider three layers:

1. **Immediate reward:** score, a limited resource gain, or a short-lived strategic benefit for completing a valuable action.
2. **Territorial reward:** access to a region, deposit, route, or productive site.
3. **Positional reward:** a stronger network, an additional route, better options, or pressure that forces the opponent to respond.

Successful defense, clever recovery, and disruption of an opponent's plan should also create meaningful value. If only attacking produces rewards, the game may turn into constant aggression. If only holding territory produces rewards, it may turn into passive turtling.

The resource economy should be legible: players must be able to see where a resource comes from, what it can buy, why it is scarce, and what they give up by spending it.

## 5. Attacking, defending, and counterplay

Attacking opponents should be a central source of interaction, but attacks must create strategic choices rather than an automatic winner.

An attack could aim to contest or seize land, disrupt a resource site, interrupt a network, pressure an exposed holding, or force the opponent to spend actions defending instead of expanding. These are possible game verbs, not a finalized combat system.

Every high-impact attack should have:

- a clear target and visible consequence;
- an understandable cost or commitment;
- a legible setup or warning where the rules allow a response;
- at least one meaningful defensive or evasive answer when practical;
- a transparent resolution that can be explained after the action;
- a limited result that creates a new contest rather than ending the match by itself.

A successful attack might temporarily interrupt production, change control, force a retreat, open access to a region, or create a contest over a resource. It should not automatically erase the opponent's entire economy or remove all ability to respond.

The game needs both proactive and reactive skill. Players should decide when to pressure an opponent, but also learn to recognize threats, protect valuable holdings, and punish an opponent who commits too much in one direction.

Do not make combat the only meaningful interaction. The strongest attack may sometimes be a territorial maneuver that denies access or forces a costly response without directly removing pieces.

## 6. Fortification and infrastructure

Fortifications should create valuable defensive decisions and make important locations feel tangible. They should not turn every border into an invulnerable wall.

Possible structure roles include:

- **Fortification:** improves the resilience of one selected holding or makes a successful contest require greater commitment.
- **Observation / information:** improves awareness of nearby activity or reveals changes in a local area.
- **Logistics / supply:** improves the reliability or capacity of a connected network.
- **Resource infrastructure:** improves the usefulness of a specific local resource site.
- **Mobility infrastructure:** makes movement or repositioning more flexible in a defined area.

These are role categories, not a promise to build five separate building systems. Each structure must justify its cost and interface complexity.

Every defensive investment should involve a trade-off: it consumes resources or time, occupies a limited build opportunity, or creates upkeep. Fortifications should protect a chosen location rather than provide a free universal bonus. Opponents need readable alternatives such as changing targets, contesting another route, interrupting the network, or waiting until the defense is less valuable.

A strong defense should buy time and create a meaningful contest, not freeze the map.

## 7. Natural events: the world as a third strategic force

Natural events can make Vorava feel alive and force players to adapt to geography they cannot fully control. The environment becomes a third strategic force alongside the two players.

Candidate events include floods, droughts, storms, landslides, wildfires, volcanic activity, unusual seasonal conditions, and beneficial environmental changes. Examples are illustrative; the final event set should fit the planet's established geography and world identity.

Events should affect several linked systems where appropriate:

- resource production or quality;
- route access, movement cost, or local connectivity;
- the usefulness or vulnerability of certain structures;
- which regions become more or less attractive;
- temporary opportunities to reach or contest a place.

The key principle is **forecastable uncertainty, not arbitrary punishment**.

Recommended safeguards:

- Show a warning, forecast, or visible environmental signal before a major event takes effect.
- Make the affected geography and likely consequences understandable.
- Use deterministic seeds or controlled randomization for ranked matches.
- Avoid repeatedly targeting one player's holdings simply because that player is ahead or behind.
- Give players a chance to prepare, reroute, protect an investment, or exploit the changed conditions.
- Let events produce both costs and opportunities where it makes sense.
- Keep event severity within a range that does not make earlier player decisions irrelevant.

Civilization VI: Gathering Storm is a useful reference. Its designers described controlled randomization, visible flood-risk information, and disaster settings tuned so multiplayer events could have effects without becoming uncontrollable. VORAVA should borrow the design lesson, not its specific systems.

Natural events should change the strategic question. A storm that only changes the sky color is decoration, not gameplay.

## 8. Competitive balance: advantage without inevitability

Territory and resources naturally create positive feedback: a player who owns more land can often gather more resources, build more infrastructure, and gain even more land. Unchecked, this becomes snowballing. An early advantage then compounds until the other player has no credible route back.

VORAVA should not erase the reward for good play. It should make the leader's advantage something that must be maintained.

Candidate safeguards to test:

- **Connected production:** a resource site contributes fully only while it remains connected to the player's functioning network. A disconnected holding may become dormant or less productive instead of granting permanent income.
- **Expansion costs:** each new holding consumes a limited resource, command, or maintenance capacity.
- **Defensive breadth:** a larger territory creates more places that require attention, making overextension a real choice.
- **Diminishing returns:** repeated expansion into low-value or poorly connected territory should not always produce the same marginal benefit.
- **Partial losses:** attacks can change control, deny access, interrupt production, or force repositioning without instantly deleting all accumulated progress.
- **Independent progress paths:** territorial score, resource access, infrastructure, and tactical initiative should interact without collapsing into one power meter.
- **Multiple useful points of interest:** the map should give players reasons to contest several locations rather than one decisive central site.

Do not use artificial rubber-banding as a substitute for good systems. The trailing player needs meaningful choices; the leading player should still feel that earlier good decisions mattered.

## 9. The first testable version

Do not implement every idea at once. The full vision is rich, but a first prototype should isolate the parts that create the core competition.

**Test 1 — Land and contest:** one small mirrored map, a few distinct regions, a clear way to expand, a clear way to challenge an opponent's holding, and a readable win condition.

**Test 2 — Resource value:** add two or three distinct resource types and test whether the map changes players' plans. Check that losing one resource source does not remove all agency.

**Test 3 — Network and fortification:** add connected production and one simple defensive investment. Test attacks, alternate routes, overextension, and whether either player can become permanently locked out.

**Test 4 — Natural events:** add a small event schedule with visible warnings and clear effects. First test the same event seed for both seats; only later explore controlled variation.

**Map experience track:** build the layered zoomable atlas as a separate visual and interaction milestone. Start with a few high-quality scales whose features remain geographically consistent. Verify that each level improves understanding instead of adding clutter.

Run paper rules and small digital experiments before production implementation. Test on more than one map shape. Keep the timing model, exact combat resolution, unit roster, resource formulas, and victory condition open until evidence supports them.

## 10. Failure conditions

The concept needs a redesign if any of these become true:

- an early territorial lead reliably makes the rest of the match inevitable;
- the safest strategy is always to fortify and wait;
- attacking is always better than expanding or improving the economy;
- a player can lose one key location and become unable to make meaningful choices;
- resource variety creates bookkeeping instead of adaptation;
- natural events decide important outcomes without warning or counterplay;
- zoom reveals more visual clutter but no useful decisions;
- players cannot understand why a region is productive, vulnerable, connected, or contested;
- the same opening, expansion route, or attack pattern dominates every match.

## 11. Research basis and limits

These sources provide design evidence and useful case studies. They do not prove that any particular VORAVA mechanic will work.

- [Brandon Casteel — The Balance of Power: Progression and Equilibrium in Real-Time Strategy Games](https://www.gamedeveloper.com/design/the-balance-of-power-progression-and-equilibrium-in-real-time-strategy-games) (Game Developer, 2017). Discusses multiple paths for skill expression, snowballing, and the value of keeping territory capture and destruction of enemy forces partially independent. Useful lesson: a player who loses one contest should still be able to compete through another strategic dimension.
- [Brendon Chung — On Company of Heroes](https://www.gamedeveloper.com/design/on-company-of-heroes) (Game Developer, 2017). Describes territory-linked resources that only flow through a contiguous connection to headquarters. Useful lesson: network connectivity can make expansion and attacks on access matter without requiring every region to be a separate economic mini-game.
- [Soren Johnson — Old World Designer Notes #5: Yields](https://www.designer-notes.com/old-world-designer-notes-5-yields/) (2021). Explains how distinct stockpiled resources make players adapt to the map, create different production choices, and add opportunity costs to actions. Also discusses the risk of empty stockpiles restricting player agency. Useful lesson: use a small, purposeful resource set and provide recovery paths.
- [The full Civilization VI: Gathering Storm interview](https://www.pcgamesn.com/civilization-vi/civ-6-gathering-storm-natural-disasters) (PCGamesN, 2018). The designers describe visible hazard warnings, adjustable disaster severity, and controlled randomization for floods and other events. Useful lesson: environmental change should be forecastable and tunable for fair multiplayer.
- [Google Maps Platform — Vector Map Features](https://developers.google.com/maps/documentation/javascript/vector-map). Describes continuous zoom and the increasing level of detail at larger zoom levels, with approximate reference points from world to landmass, city, streets, and buildings.
- [Google Maps Platform — Zoom-Level Styling](https://developers.google.com/maps/documentation/javascript/cloud-customization/zoom-levels). Explains key zoom levels and changing the visibility or style of map features at different scales.
- [MapLibre — Style Specification: Layers](https://maplibre.org/maplibre-style-spec/layers/). Documents layer visibility thresholds using minimum and maximum zoom values.
- [MapLibre — Style Specification: Sources](https://maplibre.org/maplibre-style-spec/sources/). Documents vector tile sources and zoom-range behavior.

## 12. Open decisions

This vision does not approve final rules for:

- turn-based, simultaneous, or real-time action timing;
- exact expansion, claim, or capture rules;
- player units, groups, or other controllable entities;
- attack and defense resolution;
- fortification strength, structure roster, limits, or upkeep;
- resource types, quantities, production, storage, and spending;
- territory ownership and network connectivity;
- scoring, match length, and victory;
- natural-event frequency, forecast quality, and severity;
- local tactical detail and how it interacts with the strategic map;
- ranked settings, map variants, or team formats.

Record each decision separately with its evidence, risks, and acceptance tests. This document is the core message to preserve; it is not permission for an implementation agent to invent unspecified rules.

## 13. Core message to carry into every future VORAVA task

**Build a competitive living-world strategy game, not a static map-control exercise.** The world should be beautiful, explorable, and strategically readable at every zoom level. Players should expand, gain land and resources, spread their influence, fortify important holdings, attack and defend against one another, earn rewards for clever play, and adapt to natural events. The geography, economy, conflict, and environment must interact. Every advantage needs counterplay; every important action needs an understandable consequence; and every zoom level should reveal more of the same coherent world.
