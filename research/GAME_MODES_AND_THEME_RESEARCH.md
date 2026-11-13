# VORAVA Research: Game Modes, Competitive Formats, and Thematic Direction

**Research snapshot:** 12 November 2026  
**Purpose:** evaluate mode structures and world/theme integration before any core-engine extraction or mode implementation.  
**Status:** research synthesis and candidate directions only. Nothing here finalizes the core rules, faction roster, or launch mode list.

## 1. Executive finding

VORAVA already has a distinctive thematic foundation: a living planetary atlas, disputed geographic records, the Siltturn, and factions with different philosophies about how Vorava should be surveyed and governed. The weakest direction would be to bury that identity under a generic “four factions conquer a map” wrapper. The strongest direction is to make geography, passage, ecological cycles, and competing interpretations of the planet part of the reason players compete.

The mode research points to a second important distinction:

**Do not treat every concept as a game mode.** ROOST, TOLL, Frontier Pact, and FRACTURE do not merely vary the number of players or the victory condition. They change the main action, information structure, resource system, and source of strategic uncertainty. They are competing core-loop candidates. They should be tested separately before a single selected core receives a wider mode portfolio.

Once the core loop is chosen, VORAVA can offer meaningful variety through a small set of formats:
- a serious 1v1 competitive format;
- an unranked/private practice format using the same rules;
- a later FFA or team format if it creates a genuinely different decision problem;
- curated solo/co-op scenarios for learning and variety;
- a shared-seed challenge that does not require everyone to be online at once;
- predictable, symmetrical map variants linked to the Siltturn.

The research does **not** identify a scientifically optimal number of modes. The proposed small portfolio is a project recommendation: each additional live queue divides an already limited active player pool, increases testing and balance work, and makes it harder to interpret whether the underlying game is succeeding.

## 2. First separate six different things

Teams often call all of the following “game modes”, even though they create different costs and player expectations.

| Category | What changes | VORAVA examples | Recommended treatment |
|---|---|---|---|
| Core-loop family | The central repeated action and source of strategic uncertainty. | ROOST, TOLL, Frontier Pact, FRACTURE. | Keep as separate design experiments. Choose one primary core before treating them as playlists. |
| Match format | Number of players and relationship between them. | 1v1, 2v2, FFA, asymmetric 1vN. | Reuse the selected core only if its rules remain coherent at each player count. |
| Scenario | A defined map, objective, starting state, and possibly a controlled ruleset change. | Chartered Survey, Siltturn passage scenario, co-op expedition. | Use for teaching, variety, and PvE/co-op content. |
| Mutator / variant | A small number of explicit changes to the normal match rules or initial conditions. | Known Siltturn map schedule, alternate starting economy, special objective. | Prefer bounded, documented modifiers over completely separate rulesets. |
| Competition wrapper | How players find and evaluate matches. | Ranked, quick play, private lobby, tournament, spectator. | Do not confuse this with a new gameplay mode. |
| Content cadence | How players receive new shared challenges or environments. | Weekly fixed-seed challenge, seasonal atlas revision. | Use to create shared moments without requiring a new real-time queue or punitive attendance streaks. |

This distinction is central to the architecture. A “ranked” and “unranked” 1v1 should usually be two matchmaking/competition settings over the same approved rules. A 1v1 and 4-player FFA are different match formats. ROOST and TOLL are different game-loop families.

## 3. Case studies: what existing strategy games teach

### 3.1 StarCraft II: multiple modes can serve different player needs

Blizzard's own multiplayer design discussion distinguishes high-skill 1v1 from more accessible collaborative, team-based, co-op, and Arcade experiences. The developer described 1v1 as a particularly high-skill-ceiling mode while explaining that other modes give different players places to enter and enjoy the game. The same discussion describes design goals around more action, faster pacing, less downtime, and varied forms of player execution. [Blizzard: Competitive Multiplayer panel recap](https://news.blizzard.com/en-us/article/19955452/starcraft-ii-competitive-multiplayer-panel-recap)

Two examples are especially useful:

**Co-op Missions.** Two players select commanders that define their available forces, then complete a campaign-style mission with explicit objectives. Completing missions advances commander progression. This creates an alternative cooperative experience, not merely a team variant of ranked 1v1. [Blizzard: Legacy of the Void launch notes](https://news.blizzard.com/en-us/article/19954440/legacy-of-the-void-launch-day-patch-notes)

**Archon Mode.** Two players share control of one base and one army against one opponent. Blizzard presented it as a way for friends to experience a highly refined 1v1 format together, splitting responsibilities such as army control, resource management, base building, and scouting. It is different from ordinary 2v2, because the two teammates operate one shared game state rather than separate bases. [Blizzard: Archon Mode](https://news.blizzard.com/en-us/article/16658015/legacy-of-the-void-archon-mode)

**VORAVA implication:** do not assume that every social mode has to be 2v2. A later shared-control or co-command experiment could let two friends jointly play one side of the selected core. That may lower the barrier to learning a demanding game. But shared control also requires clear command ownership, conflict resolution, and a reason for two players to coordinate. It belongs after the solo rules are legible.

### 3.2 Age of Empires II: ranked, quick play, custom games, campaigns, and mutators

The official Age of Empires II guide distinguishes skirmish against AI, ranked multiplayer, unranked Quick Play, custom lobbies, and authored campaigns with scenario-specific objectives and difficulty progression. [Age of Empires II: Civilizations & Game Modes](https://www.ageofempires.com/learn-to-play/civilizations-game-modes-aoe2/)

The official lobby update also shows how variants can be composable: Regicide, Empire Wars, and Sudden Death became lobby options that could be combined with other game settings. Spectator settings and direct links to watch matches were also part of the same update. [Age of Empires II update 42848](https://www.ageofempires.com/news/aoe2de-update-42848/)

This is an important distinction: a variant can change the opening state or the victory condition without needing a completely separate game engine. For example, Empire Wars starts players with a more developed economic position; Sudden Death changes what loss of a key structure means; Regicide adds a critical leader whose survival matters. These modifiers change priorities while retaining much of the underlying game.

Age of Empires II also demonstrates the cost of faction asymmetry. Its official guide describes civilizations with different bonuses, unique units, technologies, technology access, and team bonuses. This is a large content and balance surface, built up over a mature game's long development history. [Age of Empires II civilization guide](https://www.ageofempires.com/learn-to-play/civilizations-game-modes-aoe2/)

**VORAVA implication:** build the equivalent of composable, versioned match configurations only after the core rules are stable. A mode modifier should change one understandable dimension at a time. Do not make a new queue for every combination.

### 3.3 Frozen Synapse: simultaneous commitment creates a distinctive competitive feeling

Frozen Synapse's simultaneous-turn structure asks both players to plan a period of future action, commit their plans, and then watch the same interval resolve. The central mental task is prediction: where will the opponent be when the plan resolves, not simply how should I react to the last move? The developer interview describes this as the signature of the game's play. [Game Developer: Road to the IGF — Frozen Synapse](https://www.gamedeveloper.com/design/road-to-the-igf-mode-7-games-i-frozen-synapse-i-)

The project's master dossier also preserves a Frozen Synapse postmortem lesson: the team explored mechanics that did not survive, used basic prototype presentation before expensive art, and found that simultaneous planning could be stressful for casual play. The team relied on observing players rather than assuming that players could always explain their friction.

**VORAVA implication:** ROOST and TOLL share a commitment/reveal structure, but that structure alone does not guarantee depth. The reveal must communicate why an action worked, why it failed, and what the player could have done differently. A planning timer should be tested for pressure and comprehension. Do not use the same timer for every skill level or mode without evidence.

### 3.4 Northgard Conquest: scenarios can add variety without fragmenting competitive queues

Shiro Games described Northgard Conquest as a separate solo or co-op mode consisting of missions with distinct victory conditions and rules. Its examples included a powerful boss encounter, a permafrost map with seasonal blizzards, and a hostile-faction scenario. Difficulty in co-op depended on collaboration. [Shiro Games: Northgard Conquest announcement](https://store.steampowered.com/news/posts/?appids=466560&enddate=1571767241&feed=steam_community_announcements)

Northgard's map-editor update also enabled custom maps, placements, resources, AI factions, terrain barriers, and scripted victory conditions, along with sharing through Steam Workshop. [Shiro Games: Northgard Map Editor update](https://store.steampowered.com/news/posts/?appids=466560&enddate=1596115916&feed=steam_community_announcements)

**VORAVA implication:** later scenario content can express the planet's environmental and political history without changing the ranked rules every time. One scenario may focus on a delta passage; another may have a known winter/silt cycle or a restricted resource. Scenarios need explicit objectives and difficulty levels. Custom map tooling is a later content investment, not a prerequisite for the first game.

### 3.5 Diplomacy: alliances create rich social play, but the social contract becomes part of the rules

Diplomacy is a useful case for temporary alliances and betrayal because negotiation is not decorative: it is a major part of the strategic system. Research has analyzed player communication and deception in real online Diplomacy games. One ACL study used 17,289 messages annotated by both sender-intended and receiver-perceived truthfulness. [Peskov et al., 2020: It Takes Two to Lie](https://aclanthology.org/2020.acl-main.353/)

Other work models negotiation strategies in Diplomacy and their relationship to game outcomes, emphasizing that social exchange is a strategic layer rather than just chat. [Jaidka et al., 2024: It Takes Two to Negotiate](https://doi.org/10.1145/3637362)

This is evidence that negotiations, trust, and deception can be studied as substantive game systems. It is **not** evidence that every competitive game benefits from unrestricted diplomacy.

**VORAVA implication:** keep Convergence / temporary pacts as a later experiment. If diplomacy is added, start with structured, legible offers:
- who is included;
- the exact benefit or restriction;
- when the pact begins and expires;
- whether it is binding or non-binding;
- how a player may end it;
- what the game reveals to the other participants.

Avoid making free-form chat essential to winning. Optional chat and structured diplomacy are different design decisions. If diplomacy creates a FFA mode, test kingmaking, dogpiling, social exclusion, and the effect of premade groups.

## 4. What research says about first impressions, learning, and motivation

### 4.1 New players judge games before they understand them deeply

Collins et al. (2026), published in *Nature*, studied more than 1,000 participants and 121 two-player strategic board games, most of them novel to participants. The researchers found that people could make systematic, adaptively rational judgments about how a game might work, including its likely fairness and fun, and could make first-time decisions using relatively shallow goal-directed simulation. [Collins et al., 2026, Nature](https://doi.org/10.1038/s41586-026-10722-1)

The study does not test VORAVA or real-time multiplayer strategy games. It does, however, make a strong design question relevant: can a player look at the board, read the goal, and quickly imagine what a reasonable first action might accomplish?

**Design implications:**
- The win condition should be visible and understandable.
- Each legal action should have a legible immediate purpose.
- Players should be able to predict at least a plausible outcome before committing.
- The interface should show the consequence of actions without requiring players to know the lore.
- Early play should expose meaningful decisions, not only setup or waiting.
- Spectators should be able to identify what each player is attempting.

### 4.2 Autonomy, competence, and relatedness are useful design questions

Ryan, Rigby, and Przybylski (2006) applied Self-Determination Theory across four studies of video-game play. They reported that perceived autonomy and competence were associated with enjoyment and preferences, and that autonomy, competence, and relatedness independently predicted enjoyment and future play in an online multiplayer survey. [Ryan et al., 2006: The Motivational Pull of Video Games](https://doi.org/10.1007/s11031-006-9051-8)

A later motivational model similarly treats autonomy, competence, and relatedness as useful factors in game engagement. [Przybylski, Rigby & Ryan, 2010](https://doi.org/10.1037/a0019440)

**VORAVA design translation:**
- **Autonomy:** give players more than one credible approach to the objective.
- **Competence:** explain how their choices caused the outcome and allow skill improvement to show.
- **Relatedness:** enable rivalry, teams, rematches, and shared challenges without forcing constant chat or social obligations.

This is a framework for questions and tests, not a formula that predicts whether a mode will retain players.

### 4.3 GameFlow offers an evaluation checklist, not an automatic recipe

Sweetser and Wyeth's GameFlow model identifies concentration, challenge, player skills, control, clear goals, feedback, immersion, and social interaction as elements relevant to game enjoyment. Their initial evaluation compared two RTS games using expert reviews. [Sweetser & Wyeth, 2005](https://doi.org/10.1145/1077246.1077253)

Use it as a review prompt for each VORAVA mode:
- Does the player understand the goal?
- Is the challenge appropriate for the player's experience?
- Does the player have control over meaningful actions?
- Is feedback timely and attributable?
- Can skill improve?
- Does the social structure create value or friction?

Do not score a mode as “fun” just because it checks all eight labels. Human playtests are still required.

## 5. Factions and asymmetry: start with identity, earn mechanical differences later

Asymmetric options can create variety, but they add balance work. Philipp and Bakkes (2016) point out that even symmetric boards, starts, and actions are not automatically fair, while asymmetric action sets create additional balance challenges. Their paper explores automated balancing with Monte Carlo simulation in tower-defence games. [Philipp & Bakkes, 2016: Automated Game Balancing of Asymmetric Video Games](https://doi.org/10.1109/CIG.2016.7860432)

Age of Empires II demonstrates a mature civilization system with resource bonuses, unique units, technology differences, and team bonuses. [Official civilization guide](https://www.ageofempires.com/learn-to-play/civilizations-game-modes-aoe2/)

**Recommended VORAVA progression:**
1. Establish clear visual and narrative faction identities first.
2. Keep early competitive prototypes mechanically symmetric or nearly symmetric.
3. If faction differences are later introduced, begin with a small, transparent advantage and an obvious counterplay path.
4. Evaluate matchups across maps, positions, modes, and player skill levels.
5. Track perceived fairness separately from measured win-rate balance.

A faction can have a strong worldview, visual language, naming system, and narrative without having a unique combat/economy advantage at launch.

## 6. VORAVA's existing theme: strengths and opportunities

The existing [VORAVA Theme Bible](../docs/VORAVA_THEME_BIBLE.md) and [World Identity document](../docs/VORAVA_WORLD_IDENTITY.md) already establish a distinctive setting.

### 6.1 The strongest existing thematic idea

Vorava is not just a fantasy map with different colored kingdoms. It is a geographically varied planet whose coastlines, rivers, shoals, watersheds, mountain corridors, and seasonal changes matter to how people live and travel.

The Siltturn is especially valuable. The setting explains it as a recurring interaction of seasonal rain, river discharge, tides, and sediment movement. It changes particular lowland routes, shoals, channels, and wetlands in predictable ways. It does not magically rearrange continents.

The planet's story is about the creation of a shared atlas, the Broken Register, and the Revision Years, when regional groups compete over whose records and geographic claims should govern passage and stewardship. The world bible frames matches as **chartered surveys**: formal contests for temporary recognition and priority, rather than the permanent destruction of an entire civilization after every match.

This gives VORAVA a coherent reason for competitive matches and recurring rematches.

### 6.2 Thematic thesis to preserve

**VORAVA is a competitive game about competing interpretations of a living world: who understands it, who can navigate it, who can maintain access, and who can secure a credible claim under changing conditions.**

This is more distinctive than a generic planetary conquest setting. It also fits multiple core-loop candidates without requiring them to be merged:
- a network-control game can contest passage rights and junctions;
- a supply/territory game can contest routes and regional stewardship;
- a shared-flock or migration game can contest the behavior of a neutral ecological phenomenon;
- a hidden-objective scenario can explore competing survey charters, if that concept is ever selected.

### 6.3 The Siltturn should be a rule players can learn

The Siltturn is an opportunity for memorable seasonal maps, but changing geography during a ranked match can be perceived as unfair if its timing or effects are hidden or unpredictable.

Recommended constraints for competitive use:
- The Siltturn schedule is disclosed before the match.
- The map changes follow a deterministic, versioned timetable.
- Both players receive the same information and opportunities.
- The changed routes are visually obvious before they become decisive.
- No critical objective becomes inaccessible without a defined alternative.
- Maps are tested with mirrored seats and varied player skill.
- Ranked maps use fixed revisions; casual/scenario maps can experiment more freely.

A seasonal visual refresh and an actual gameplay-changing map event are different things. Do not make every atmospheric detail affect the rules.

## 7. Faction and biome design framework

The theme bible's current faction identities are:

| Working faction | Philosophy | Theme role to develop | Caution |
|---|---|---|---|
| Velthari Gradiance — The Measure | Shared measurement, records, cartography. | Precision, surveying, interpretation, reliable information. | Do not automatically give them full-map vision or a permanent information advantage. |
| Dravul Ashward — The Ground | Local geography, material stewardship, rooted communities. | Resilience, terrain knowledge, durable local claims. | Do not equate resilience with simply having more defence or health. |
| Liminate Pact — The Passage | Routes, access, crossings, movement, agreements. | Connectivity, logistics, access rights, shared corridors. | Do not make route control automatically produce every resource and victory advantage. |
| Marven Reckoning — The Revision | Revising records and adapting to changed geography. | Adaptation, reinterpretation, changing conditions. | Do not give them unpredictable rule changes or arbitrary immunity to the map. |

These remain proposed visual/narrative identities, not a final faction list or mechanical roster.

A useful faction design brief should connect each faction through five layers:

1. **Worldview:** what does this group believe about how Vorava should be understood or governed?
2. **Visual identity:** what colors, materials, symbols, silhouettes, architecture, and map annotations communicate that belief?
3. **Gameplay expression:** which one or two strategic preferences could express it, if asymmetry is justified?
4. **Counterplay:** how does an opponent read and answer that preference?
5. **Narrative consequence:** how does its presence change a region, map annotation, or charter story?

Do not give every faction a completely different rules system just to make the selection screen look varied.

### 7.1 Use existing biomes as map families, not just decorative names

| Existing biome / region vocabulary | Potential map identity | Possible strategic question to test |
|---|---|---|
| Glasswater Shelf / Vesper Shoals | Coastal passages, islands, shallow crossings. | How does control of a few crossings compare with spreading across several routes? |
| Siltwake Delta | Branching channels, separated lowlands, multiple access paths. | Are there several viable routes or one dominant bottleneck? |
| Deepwater Rift | Strong natural separation and limited crossings. | Can a map remain fair when access is concentrated? |
| Mosswake Canopy / Mirrorfen / Reedglass Marsh | Dense wetland and forested terrain. | Does reduced visibility or constrained access add meaningful decisions, or just obscure information? |
| Windcut Steppe | Broad open movement and long corridors. | Does the map reward timing and route planning without making early expansion automatic? |
| Saltwind Basin / Redglass Barrens | Open, dry, resource-poor environments. | Does scarcity create trade-offs or simply punish unlucky starts? |
| Emberfold Escarpment / Basalt Spine / Bluefall Highlands / Shardstone Uplands | Ridges, passes, high ground, and separated basins. | Are chokepoints contestable, readable, and avoidable? |

These are map design hypotheses. Visual geography should become a mechanical feature only when the rules define exactly what it changes. For example, a ridge may be visual-only in one mode and a movement restriction in another. The interface must never imply a mechanical effect that does not exist.

## 8. Candidate mode portfolio for VORAVA

The following is a candidate portfolio for **after one core loop is selected**. It is not a promise to implement all modes.

| Priority | Candidate / current label | Format | What it adds | Main risk | Recommendation |
|---|---|---|---|---|---|
| 1 | Veldmark / Ranked Survey | 1v1 ranked, symmetric conditions | Clean skill measurement, readable opponent interaction, strongest control group for testing. | A very narrow mode if the core loop depends on social interaction or multi-front pressure. | First competitive format to prototype for each candidate loop. |
| 2 | Unranked Survey / Private Match | Same core rules; custom map/config only where valid | Safe practice, friend testing, low-pressure rematches. | Custom settings can make results incomparable. | Include early as a test harness, not a separate gameplay system. |
| 3 | Open Survey | 3–4 player FFA initially | Multiple opponents, shifting incentives, leader targeting, emergent alliances. | Kingmaking, dogpiling, elimination, unreadable interactions, group pre-coordination. | Add only if FFA creates a distinct strategic experience. Start with 3–4, not 8. |
| 4 | Contested Gradient | 2v2 | Shared objectives, coordination, distinct teammate roles. | Team balance, premade advantage, unclear responsibility, teammate frustration. | Test after the 1v1 rules are stable. Compare separate bases with shared control as different experiments. |
| 5 | Chartered Expedition | Solo / cooperative scenario | Onboarding, environmental puzzle scenarios, fixed objectives, low-pressure play. | Content production and AI challenge quality. | A strong later way to broaden participation without creating another ranked queue. |
| 6 | Siltturn Challenge | Shared fixed-seed solo or small-group challenge | Predictable map variation and comparison through the same challenge. | Can become repetitive if seeds/objectives do not create meaningful alternatives. | Low-population-friendly content candidate; no login streak or punishment for missing it. |
| 7 | Convergence | FFA with temporary pacts or structured diplomacy | Negotiation, trust, bluffing, and changing coalitions. | Kingmaking, social exclusion, premade alliances, moderation, and opaque outcomes. | Late experimental mode; do not make diplomacy compulsory in the core. |
| 8 | Community Atlas / Custom Charters | Custom maps and scenario rules | Community creativity and a long-term content ecosystem. | Quality control, version drift, map exploits, licensing and moderation. | Long-term, after map format and rule validation tools exist. |

### 8.1 Recommended first portfolio

A sensible first public-facing structure, once a core loop is chosen, is smaller:

- **Ranked 1v1:** the primary competitive ruleset.
- **Quick Play / Private Lobby:** same rules, unranked, low-friction entry and friend testing.
- **One shared-seed challenge:** one map/rules configuration for everyone, refreshed on a calm schedule, with no attendance penalty.

This is a proposal, not a final launch decision. Add FFA or 2v2 when tests show that they create a distinct and enjoyable player experience, and when there are enough active players to support reliable matchmaking.

## 9. The core-loop candidates are not interchangeable modes

The master dossier identifies four major concept stages. The distinctions should remain visible.

| Candidate | Main strategic verb | Where uncertainty comes from | Initial test format | Strongest question | Main kill risk |
|---|---|---|---|---|---|
| ROOST / Ranging Run | Steer, split, bank, redirect. | Opponent's hidden token placements plus an emergent flock's movement. | 1v1 digital prototype with deterministic replay. | Can players predict plausible outcomes and explain why the flock moved? | The flock behaves like an opaque random effect instead of a learnable system. |
| TOLL / Passage Protocol | Allocate, signal, contest, conserve. | Hidden simultaneous spending, opponent intent, and network opportunity cost. | 1v1 paper prototype before software. | Does costly allocation create meaningful spatial strategy rather than disconnected auctions? | Hoarding, one dominant bid pattern, inaccessible nodes, or contradictory rules. |
| Frontier Pact / Open Survey | Expand, connect, secure, disrupt. | Map geometry, vulnerable supply, territory, economy, and opponent responses. | Small 1v1/FFA prototype with a precise supply model. | Do routes and connections matter more than raw land count? | Territorial/economic snowball or slow defensive stalemate. |
| FRACTURE / Hidden Charters | Conceal, infer, pursue, expose. | Hidden individual objectives and observable player behaviour. | Small FFA scenario only after a readable base game exists. | Can opponents infer enough to counter secret objectives without guesswork? | Objectives are too opaque, too easy to expose, or create toxic dogpiling. |

The game title VORAVA can survive whichever loop wins. These should remain separate prototypes until one proves strongest under common criteria. Calling them “modes” now would conceal the fact that their action systems and state models are substantially different.

## 10. Mode-specific design risks and test questions

### 10.1 1v1 ranked

- Can both players understand the goal and legal actions quickly?
- Does starting position or first action produce an advantage?
- Does the map support multiple strategic openings?
- Can both players identify a concrete decision that changed the result?
- Can the losing player name a plausible alternative?
- Is the match length acceptable for repeated practice?

### 10.2 FFA

- How often does one player become the obvious leader and attract all opponents?
- Can a player who is behind still improve their position without another player gifting them an outcome?
- How often do two players coordinate to remove a third?
- Are alliances readable and rules-governed?
- Can a non-leading player ever become kingmaker with no chance to win?
- Does the mode work with three participants as well as four?
- Do party queue / premade group advantages distort public matchmaking?

The dossier's existing ROOST analysis proposes that token limits and finite flock attrition may constrain kingmaking. That is a hypothesis, not a guarantee. Its TOLL analysis similarly expects jackpots and public purses to shape shared targets, but these behaviours need actual playtests.

### 10.3 2v2

Test two very different designs separately:
- **Two bases per team:** each teammate controls their own part of the team economy and territory, with shared victory.
- **One shared base / shared state:** teammates jointly control one side, as in StarCraft II Archon Mode.

Do not mix both structures in one initial test. Each changes the meaning of teamwork. The shared-base design tests communication and division of responsibility; two-base play tests coordination across independent positions.

### 10.4 Co-op scenarios

- Is there a cooperative objective that cannot be solved by two players simply playing alone next to one another?
- Does each player make meaningful contributions?
- Does scenario difficulty scale fairly?
- Can players learn the primary competitive rules by playing a scenario?
- Can a small number of reusable map/event templates create many coherent scenarios?

### 10.5 Structured diplomacy

- Can an offer be understood in one glance?
- Does a pact provide a credible strategic gain to both parties?
- Can players understand how betrayal or expiry changes the state?
- Does a player who declines diplomacy retain a viable strategy?
- Can the mode remain fair without voice or unrestricted text?

## 11. Theme integration: an implementation test

Use this chain to decide whether a theme element belongs in VORAVA:

**World fact → player-facing meaning → visible affordance → explicit rule → counterplay → feedback.**

Example: the Siltturn.

- **World fact:** seasonal changes in rivers, tides, and sediment move certain shoals and lowland channels.
- **Player-facing meaning:** passage through a region can be easier or harder at different known points in the cycle.
- **Visible affordance:** a map legend shows which route is currently open, which is closing, and when it will change.
- **Explicit rule:** the map's versioned schedule changes the legal route set at a declared simulation tick.
- **Counterplay:** players can plan alternative routes and opponents can contest the timing or destination.
- **Feedback:** the map shows the schedule and consequence before the change, then records the actual route update in the match log.

If the world fact does not produce a meaningful player-facing decision, leave it as visual atmosphere or lore. If it changes the rules, expose the effect and test the fairness.

## 12. A practical testing sequence before choosing modes

### Study A: first-impression comprehension

Give a participant only the one-sentence goal, the map, and the legal actions. Ask:
- What are you trying to do?
- Which action appears strongest and why?
- What might the opponent do to stop you?
- What makes the starting position fair or unfair?
- What do you expect to happen after this action?

Record the explanation before revealing the result. This tests whether the game communicates enough to support fast, flat reasoning.

### Study B: core-loop comparison

Keep the study format consistent across the core candidates:
- test ROOST as 1v1 deterministic digital play;
- test TOLL as 1v1 paper play, after resolving all rule contradictions;
- use Frontier Pact as a third, existing-playable reference only after its snowball and supply rules are documented;
- do not merge the rules to make the study easier.

Use the same novice and experienced participant groups where possible, same explanation length, and comparable match duration. Do not compare an unbalanced paper prototype against a polished digital prototype and declare a winner based on presentation.

### Study C: mode expansion

Only after a core loop has survived initial testing:
- test FFA with 3–4 players;
- test 2v2 with a clearly specified team structure;
- test one scenario/seasonal variant;
- compare them against the same core rules and baseline measures.

### Measures to record

| Measure | How to collect it | Why |
|---|---|---|
| Goal comprehension | Player explains the objective unaided. | Detects unclear mode goals. |
| First meaningful action | Time until player can choose a meaningful legal action. | Measures onboarding friction. |
| Prediction accuracy | Player predicts likely outcomes before reveal/resolution. | Tests whether the system is learnable. |
| Outcome attribution | Player explains why the result happened. | Tests whether skill and feedback are legible. |
| Strategic alternatives | Player can name at least one credible other plan. | Detects obvious dominant play. |
| Fairness perception | Player explains any perceived positional or rules advantage. | Finds perceived imbalance before rating it. |
| Rematch choice | Offer a neutral, voluntary rematch and record the actual choice. | Behavioral signal; interpret alongside reasons and experience. |
| Spectator comprehension | A non-player explains the objective and turning point after a short replay. | Tests readability beyond the active player. |
| Social friction | Observe coordination burden, targeting, exclusion, and teammate conflict. | Important for teams and diplomacy. |

Do not read one rematch click as proof of retention, and do not use satisfaction ratings alone. Use observation, replay, player explanation, and repeated playtests.

## 13. Current research gaps

The source review does not establish:
- a universally optimal number of game modes;
- that FFA is inherently more replayable than 1v1;
- that diplomacy increases player retention in a game without negotiation as its core mechanic;
- that asymmetry automatically makes factions more interesting;
- that changing terrain during a match is more enjoyable than a fixed map;
- that a seasonal event improves return behaviour;
- that a large mode portfolio is viable for a small player population.

These are testable VORAVA hypotheses. The mode portfolio above is a reasoned proposal, not a universal law.

## 14. Recommendations

1. **Preserve the living-atlas theme.** It is the strongest current differentiator: geography, survey records, changing passage, and stewardship create a coherent world with reasons for repeated competition.
2. **Keep the chartered-survey premise.** It frames each match as a meaningful contest without claiming that every loss destroys a civilization.
3. **Treat ROOST, TOLL, Frontier Pact, and FRACTURE as separate core-loop experiments.** Do not combine them under the label of game modes.
4. **Use 1v1 as the initial test format for each viable loop.** It controls the number of opponents and reveals the core action system with fewer social confounds.
5. **Build the first mode portfolio around ranked 1v1, unranked/private play, and one shared-seed challenge.** Defer FFA, teams, co-op, and diplomacy until they demonstrate unique value.
6. **Test FFA before large team sizes.** Start at 3–4 players and explicitly measure leader targeting, kingmaking, and group coordination.
7. **Treat faction asymmetry as a later balance project.** Begin with visual/narrative differences and a mechanically symmetric baseline.
8. **Use the Siltturn as predictable, visible, symmetric map variation.** Do not make ranked outcomes depend on hidden or arbitrary weather.
9. **Make every biome mechanically explicit or visual-only.** Never let the interface imply that a terrain feature changes movement, visibility, or income unless the rules say so.
10. **Prioritize explanation and counterfactual replay.** Players should understand why their choices produced the result. Any “you could have won by doing X” statement should be backed by an actual replayed counterfactual.

## 15. Source register and quality notes

| Source | Type / quality | Main use | Scope limit |
|---|---|---|---|
| [Collins et al. (2026), Nature](https://doi.org/10.1038/s41586-026-10722-1) | Peer-reviewed primary research; large behavioural study. | First-time judgments across 121 novel two-player strategy games and 1,000+ participants. | Grid-based turn-taking games, not VORAVA or real-time strategy. |
| [Ryan, Rigby & Przybylski (2006)](https://doi.org/10.1007/s11031-006-9051-8) | Peer-reviewed primary research; four studies. | Autonomy, competence, and relatedness in game enjoyment and future play. | General computer-game motivation; not a blueprint for a specific mode. |
| [Sweetser & Wyeth (2005), GameFlow](https://doi.org/10.1145/1077246.1077253) | Peer-reviewed HCI/game-design research. | Eight-element enjoyment review framework; initial RTS evaluation. | Initial evaluation of two RTS titles; useful checklist, not universal formula. |
| [Blizzard (2015), SC2 competitive panel](https://news.blizzard.com/en-us/article/19955452/starcraft-ii-competitive-multiplayer-panel-recap) | First-party developer discussion. | Distinguishes highly competitive 1v1 from more accessible and cooperative formats. | Developer perspective, not independent causal evidence. |
| [Blizzard (2015), Co-op Missions and Archon Mode](https://news.blizzard.com/en-us/article/19954440/legacy-of-the-void-launch-day-patch-notes) | First-party product documentation. | Mission objectives, commander progression, and shared-control team play. | Product feature description, not an evaluation study. |
| [Blizzard, Archon Mode](https://news.blizzard.com/en-us/article/16658015/legacy-of-the-void-archon-mode) | First-party design explanation. | Shared control over one base as a different teamwork format. | Does not prove this mode structure transfers directly to VORAVA. |
| [Age of Empires II mode guide](https://www.ageofempires.com/learn-to-play/civilizations-game-modes-aoe2/) | First-party product documentation. | Ranked, Quick Play, custom games, skirmish, campaigns, civilization bonuses. | Large mature title; feature scale should not be copied blindly. |
| [Age of Empires II update 42848](https://www.ageofempires.com/news/aoe2de-update-42848/) | First-party patch notes. | Composable match variants and spectator/lobby features. | Describes a product feature, not comparative player outcomes. |
| [Mode 7 / Frozen Synapse interview](https://www.gamedeveloper.com/design/road-to-the-igf-mode-7-games-i-frozen-synapse-i-) | Developer interview / practitioner case. | Simultaneous planning and opponent prediction. | One commercial game's development experience. |
| [Shiro Games / Northgard Conquest](https://store.steampowered.com/news/posts/?appids=466560&enddate=1571767241&feed=steam_community_announcements) | First-party developer announcement. | Solo/co-op mission chain with distinct victory conditions and environmental rules. | Developer claim about content volume is not independent evaluation evidence. |
| [Shiro Games / Northgard Map Editor](https://store.steampowered.com/news/posts/?appids=466560&enddate=1596115916&feed=steam_community_announcements) | First-party developer announcement. | Custom maps, terrain, resources, AI, scripted victory rules, sharing. | A useful long-term model, not an initial build requirement. |
| [Peskov et al. (2020), ACL](https://aclanthology.org/2020.acl-main.353/) | Peer-reviewed primary NLP/social-interaction research. | Trust and deception in Diplomacy; 17,289 annotated messages. | Communication-rich Diplomacy environment; not evidence that all games should have chat. |
| [Jaidka et al. (2024)](https://doi.org/10.1145/3637362) | Peer-reviewed ACM research. | Social exchange and negotiation strategies in Diplomacy. | Does not evaluate a VORAVA-style structured-pact feature. |
| [Philipp & Bakkes (2016)](https://doi.org/10.1109/CIG.2016.7860432) | IEEE conference paper. | Automated balance for asymmetric games through Monte Carlo simulation. | Tower-defence experiments; methods require adaptation to VORAVA's actual rules. |
| [Red Blob Games Mapgen4](https://www.redblobgames.com/maps/mapgen4/) | Detailed technical project by an experienced procedural-map developer. | Coherent mountains, rainfall, rivers, biomes, editable features, and map-generation source. | Procedural map art tool, not a competitive fairness solution. |

## 16. Next research and decision gate

Before any mode implementation, decide:
- which core-loop experiments remain live;
- whether each is actually compatible with the VORAVA chartered-survey theme;
- which one-sentence player promise best explains the game;
- whether the selected core works in a 1v1 first;
- what would justify adding FFA, teams, scenarios, or diplomacy;
- what the Siltturn changes mechanically, and whether that change is symmetric, deterministic, and visible.

The next deliverable after this research should be a comparative design decision, not an immediate build of all proposed modes.
