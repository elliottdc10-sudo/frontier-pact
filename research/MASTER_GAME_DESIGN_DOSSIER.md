# MASTER GAME DESIGN DOSSIER

## Research, concept evolution, ROOST, TOLL, Frontier Pact, and the NYX-04 atlas

**Prepared for:** Elliott C.  
**Research cut-off:** November 12, 2026 (America/Chicago)  
**Implementation record checked:** November 12–13, 2026 (Vercel timestamps are UTC)  
**Document status:** Comprehensive working dossier; concepts remain hypotheses until tested with players.

---

> **Purpose.** This dossier consolidates the accessible original game-design research, the Frontier Pact research blueprint, the full ROOST and TOLL council proposals supplied in the conversation, the combined model-council synthesis, the actual Vercel prototype and map-atlas implementation history, and additional source verification. It deliberately distinguishes published research, developer testimony, design interpretation, untested proposals, and software that has actually been deployed.

> **Source completeness note.** The accessible Library contains a 16-page file titled *Game Design Deep Research Report.docx* and a separate 4,256-word *Research Blueprint for a Browser Strategy Game* (`Pasted text(7).txt`). Both are reproduced in full in Appendices A and B. The ROOST, TOLL, and model-council reports were supplied directly in the conversation and have been comprehensively reorganized into the main design sections, including their strategic patterns, rules, mode ideas, sample matches, technical notes, risks, and validation criteria. They are not reproduced word-for-word as a transcript; Appendix D provides a coverage crosswalk. A distinct standalone file titled “TinyFish report” was not present in the accessible Library inventory. The 16-page *Game Design Deep Research Report.docx* is the full original deep-research artifact available for this project, but its authorship/tool provenance cannot be independently confirmed as TinyFish. The separate Frontier Pact research blueprint is also reproduced in Appendix B.

---

# Contents

1. Executive decision summary  
2. Scope, provenance, and confidence rules  
3. How the concepts evolved  
4. Research synthesis: what can actually be supported  
5. FRACTURE: the original large-scale hidden-doctrine concept  
6. Frontier Pact: the supply-network and diplomacy direction  
7. Frontier Pact on Vercel: the actual playable prototype  
8. ROOST: the emergent shared-flock concept  
9. TOLL: the all-pay junction-allocation concept  
10. Council synthesis: what ROOST and TOLL share, and where they differ  
11. Formal rules audit: unresolved contradictions and arithmetic  
12. Recommendation: what to prototype, in what order, and why  
13. Technical architecture for a real competitive browser game  
14. Competitive fairness, anti-snowball, retention, and player welfare  
15. Map art and the NYX-04 geography atlas  
16. Vercel deployment and implementation ledger  
17. Research claims ledger and unresolved questions  
18. Full prototype test plans and kill criteria  
19. Master bibliography and source index  
Appendix A. Full original *Game Design Deep Research Report*  
Appendix B. Full original *Frontier Pact Research Blueprint*  
Appendix C. Vercel implementation manifest  
Appendix D. ROOST/TOLL council-report coverage crosswalk  

---

# 1. Executive decision summary

## 1.1 The central recommendation

There are four meaningful concept stages in this project, not one continuous design: FRACTURE, Frontier Pact, ROOST, and TOLL. They should not be collapsed into a single mechanic soup. Each explores a different answer to the same design problem: **how to make a browser strategy game instantly understandable, competitively deep, watchable, fair, and worth replaying without depending on reflex speed, a giant technology tree, or an endless content pipeline.**

The current strongest product-identity candidate is **ROOST**, provided the flock simulation can be made readable, predictable enough to learn, and strategically steerable. Its differentiator is a shared neutral flock whose movement becomes the battlefield. Players manipulate the same living object through hidden simultaneous token placements. This is more distinctive than a conventional territorial strategy game and has strong visual and spectator potential.

The strongest low-cost validation baseline is **TOLL**. It can be tested on paper before software is written. Its defining tension is that every bid is spent, including losing bids. The player is not merely deciding what to win; they are deciding what they are willing to burn, what to leave undefended, and what their spending reveals about their intentions. Its largest advantage is testability. Its largest risk is that it becomes a sequence of disconnected sealed auctions rather than a spatial strategy game.

The most defensible next sequence is therefore:

1. **Repair TOLL's formal rules and run a one-hour paper prototype.** The rule set currently contains ownership, upkeep, and bidding-cap contradictions. Those must be settled before its sample match can be played legally.
2. **Build a small ROOST physics laboratory, not a full multiplayer game.** Test whether players can predict the flock, intentionally split it, and understand why it moves as it does. Treat the swarm as an interactive system to be tuned, not as a decorative particle effect.
3. **Compare the two with the same human-centered tests.** Can a losing player state the choice they would change? Does the reveal generate excitement? Do both players rematch voluntarily? Can an observer understand the turning point?
4. **Choose the product identity only after those tests.** If ROOST is readable and strategically rich, carry it forward. If it cannot be made legible without destroying its emergence, TOLL is the more controlled alternative. Frontier Pact remains an existing prototype and a useful engineering reference, but it is not proof that the new core loop is solved.

In short: **TOLL first as a paper falsification baseline; ROOST next as the differentiated digital candidate.** This reconciles the council's low-cost validation recommendation with the stronger originality case for ROOST.

## 1.2 The shared design thesis

The strongest shared structure across the reports is:

**Observe → form a hypothesis → commit secretly → reveal simultaneously → resolve transparently → diagnose → rematch.**

The critical ingredients are not rule count or spectacle by themselves. They are:

- A small set of actions that interact in many ways.
- Decisions that are simultaneously committed, so neither player can simply react after seeing the other plan.
- Outcomes that can be reconstructed from visible rules and inputs.
- An opponent whose habits become learnable but never perfectly predictable.
- Score separated from the ability to act, so an early lead does not automatically compound into a stronger economy or more actions.
- A post-match diagnosis that turns a loss into an actionable hypothesis instead of a vague feeling that the game cheated.
- A spectator view that reveals the hidden commitments and makes the decisive moment understandable.

This design thesis is supported by several different traditions: Reynolds-style local agent models, simultaneous-turn games such as Frozen Synapse, Sirlin's theory of viable options and Yomi, deterministic tactical games such as Into the Breach, and research on player motivation and counterfactual reasoning. None of those sources independently proves that ROOST or TOLL will be fun. They supply design principles and testable hypotheses.

## 1.3 What actually exists today

There is a live Frontier Pact prototype on Vercel and a separate NYX-04 map atlas preview. The Frontier Pact implementation is a browser-based local simulation against AI opponents on a fixed 5×5 region map. Its interface offers FFA, Duel, and 2v2 mode selections, but it does **not** currently provide online human multiplayer. Its rules, AI, combat, economy, and time progression run in the browser. No WebSocket backend, authoritative match server, remote matchmaking, accounts, persistent player profiles, or server-side anti-cheat were found in the deployed source.

The NYX-04 atlas is a separate visual/geography study. It contains two high-resolution generated maps and procedural terrain/river/forest/mountain rendering. It is not a ROOST map, a Frontier Pact map integrated into the game, or a playable strategy layer.

No ROOST or TOLL implementation has yet been verified in Vercel. Their designs remain proposals.

## 1.4 The biggest unresolved question

The deciding question is not “Which pitch sounds cooler?” It is:

**Can a player look at the current state, anticipate a plausible consequence, choose a move that outthinks an opponent, and then understand the outcome well enough to want another match?**

ROOST must prove this despite complex emergent motion. TOLL must prove it despite auction-like allocation and possible hoarding. Frontier Pact must prove it despite supply and territorial snowball risk. All three require playtesting rather than further prose alone.

---

# 2. Scope, provenance, and confidence rules

## 2.1 Source inventory

The dossier combines these categories:

| Source group | Material included | Treatment |
|---|---|---|
| Original deep research | *Game Design Deep Research Report.docx*, dated November 12, 2026 | Full reproduction in Appendix A; research claims corrected or qualified in the main body where newer source checks disagree or limits become clear |
| Frontier Pact blueprint | `Pasted text(7).txt`, dated November 12, 2026 | Full reproduction in Appendix B; its explicit caveat that design choices are proposals is preserved |
| Council reports | ROOST, TOLL, and the model-council synthesis pasted in the conversation | Integrated throughout Sections 8–12, including rules, loops, strategic patterns, sample scenarios, modes, technical claims, and kill criteria |
| Vercel implementation | Production and staging deployment history, source files, runtime checks, map-atlas source and fragment deployment | Exact implementation status in Sections 7, 15, and 16 |
| Additional research verification | Reynolds, human-swarm studies, Frozen Synapse developer sources, Sirlin, Poki's 2026 report, all-pay and Blotto theory, near-miss literature | Used to refine claims and identify where research supports a principle but not a particular design outcome |

## 2.2 Confidence labels used in this document

- **Established source fact:** a finding or system detail stated by a named study, official source, developer postmortem/interview, or inspected deployed source.
- **Research-supported design principle:** an interpretation that has a basis in multiple sources but is not itself an experimentally proven game-design law.
- **Design hypothesis:** a proposed mechanic or product choice that must be playtested.
- **Implementation verified:** directly observed in the deployed source or validated by a reproducible runtime/deployment check.
- **Not implemented / not verified:** a desired system that is absent from the available implementation evidence or could not be visually tested.
- **Unverified legacy claim:** a figure or statement present in earlier research that has not been confirmed against a sufficiently reliable primary source in this review.

These labels matter because game-design reports can accidentally turn a useful idea into a false certainty. For example, Reynolds demonstrated that local rules can produce collective flocking behavior. He did not demonstrate that a game built around flocking will create healthy competitive rivalry. That second claim is a hypothesis for ROOST, not a fact inherited from the scientific paper.

## 2.3 Research provenance and a limitation

The original deep research report contains 3,525 words of paragraph text and four tables; the Frontier Pact blueprint contains approximately 4,256 words. Both source files are included in full at the end of this dossier so their original wording and structure are not lost. The ROOST and TOLL reports were supplied directly in the conversation and have been carried into the analysis here.

The accessible file inventory did not reveal a separate standalone document titled “TinyFish report”. The dossier therefore uses the complete accessible game-design report and Frontier Pact blueprint, plus the current conversation's council reports and the inspected Vercel history. It does not claim to have read another missing file.

---

# 3. How the concepts evolved

## 3.1 FRACTURE: asymmetric hidden objectives over territorial warfare

FRACTURE began with a familiar territorial strategy core: many players expand, manage resources, attack, form alliances, and compete over a large shared map. The twist was that each player secretly receives a different doctrine or win condition. The six original doctrines were:

| Doctrine | Proposed win condition | Expected visible play pattern |
|---|---|---|
| Conqueror | Control 40% of the map | Conventional expansion and domination |
| Broker | Accumulate a target amount of trade wealth while ending allied | Economic network-building, negotiation, and alliances |
| Prophet | Convert a target number of cities to an ideology | Gradual infiltration that can resemble passive play |
| Ghost | Survive to the end with no more than 5% territory after betraying three alliances | Deniable backstabbing and deliberate exposure to betrayal risk |
| Titan | Win three sanctioned duels accepted by other players | Public champion identity and tactical challenges |
| Wildfire | Trigger six world events such as famines, revolts, or storms | Manipulation of instability and opportunistic chaos |

The original product thesis was a 60–150-player browser game, 15–40-minute matches, end-of-match doctrine reveals, seeded daily maps, and shareable spoiler-free recap cards. It attempted to combine OpenFront's territorial scale, Among Us-style social deduction, and Wordle's synchronized daily ritual.

Its strength is that opponents become the content. Each player's behavior may be strategically rational for a hidden reason that others must infer. Its risk is that a six-doctrine system could create too much cognitive load, unclear feedback, and incentive combinations that are difficult to balance. It also carries a severe cold-start problem: a large FFA requires enough concurrent players, and filler bots cannot fully reproduce social deception.

FRACTURE is best treated as an early concept exploration, not the current product decision. Its enduring contribution is the desire for human-readable opponent profiling, diverse motives, and a match-ending reveal.

## 3.2 Frontier Pact: territory becomes a network problem

The Frontier Pact research blueprint moved away from “own the most land” as the sole strategic question. Its working pitch was: **win the frontier by controlling the connections between territories, not merely by owning the most land.**

The core loop became:

**Observe → expand → connect → negotiate → disrupt → adapt.**

The major proposed systems were:

- **Supply network:** territories and cities connect through vulnerable routes. Capturing a location matters partly because of what it connects, not just its local score.
- **Diplomacy:** short-lived trade, passage, or alliance agreements create cooperation with changing incentives.
- **Information:** fog of war and scouting create a reason to spend actions on information rather than permanent universal visibility.
- **Map balance:** curated map families first; procedural generation only after fairness and starting-position balance can be measured.
- **Session structure:** initially test 8–12 players and 15–25 minutes rather than immediately targeting 60–150 players.
- **Counterplay:** attacks on supply routes should weaken distant forces gradually and legibly, not erase a player instantly through an opaque rule.

This was a more focused, lower-risk direction than FRACTURE. It also established useful ethical and engineering requirements: accessible onboarding, structured diplomacy rather than chat dependency, optional text chat, mute/block/report tools, fair map generation, an authoritative server, seeded/replayable simulation, and no pay-to-win monetization.

The blueprint explicitly described these as proposals, not research findings. That distinction is retained.

## 3.3 Frontier Pact became an actual local prototype

A Vercel prototype then implemented a compact version of this idea: a 5×5 territory map, supply connections, recruiting, fortification, depots, marches, AI factions, and victory conditions. This provided a working browser artifact and some practical experience with map/UI/loop implementation.

The prototype is important because it replaces some abstract discussion with an inspectable system. It also reveals the remaining gap between a local toy simulation and a production multiplayer game: no networking, server authority, player accounts, persistence, or real matchmaking is present in the inspected source.

## 3.4 ROOST and TOLL: the design fork changes the battlefield itself

The two later council concepts moved away from persistent territorial expansion. Both use simultaneous hidden commitment and a public reveal, but they locate strategic uncertainty differently.

- **ROOST:** the uncertainty and strategic richness live partly in a physical emergent system. Everyone manipulates one neutral flock. The opponent's hidden plan matters, but so do momentum, cohesion, local forces, and the behavior of a multi-agent simulation.
- **TOLL:** the uncertainty lives almost entirely in human allocation choices. Every player's bid is known after a round, but not before it. The game state is more directly auditable, easier to simulate, and much easier to test on paper.

This is the main design fork in the entire project. The shared skeleton is strong; the different sources of uncertainty are not interchangeable.

## 3.5 NYX-04 is a separate visual workstream

The alien-planet map atlas emerged from a separate visual request: make two regions feel like coherent, textured geography, with an archipelago, a continent, natural rivers, and interesting terrain. It produced the NYX-04 surface atlas with The Shattered Crown and The Vesper Continent. This has value as visual exploration and potential future terrain inspiration, but it is not evidence that gameplay terrain, resource placement, or competitive balance has been solved.

---

# 4. Research synthesis: what can actually be supported

## 4.1 Motivation: autonomy, competence, and relatedness

Self-Determination Theory (SDT) is a useful framework for game motivation. Ryan, Rigby, and Przybylski's 2006 work examined perceived autonomy, competence, and relatedness in video-game experiences. The research supports the idea that these needs can relate to enjoyment and future play; it does not say that adding a social feature or a large number of choices automatically creates a good game [R1].

Design implications for this project:

- **Autonomy:** players should have several viable ways to pursue a goal. In ROOST, these may include splitting, banking, denying, or redirecting. In TOLL, they may include spreading bids, concentrating, hoarding, or exploiting a jackpot. In Frontier Pact, they may include securing supply, trading, scouting, or attacking a route.
- **Competence:** players should see themselves improve. The game should show a causal chain from choice to outcome, not merely an opaque score swing.
- **Relatedness:** named rivals, repeated matches, readable betrayal or bluffing, team coordination, and shared reveals can create meaningful social stakes. Chat is not the only way to create relatedness.

The Frontier Pact blueprint also includes work by Peng et al. (2012), Przybylski et al. (2009, 2010), and Tamborini et al. (2010) as context. The conclusion should be modest: SDT provides a useful set of design questions, not a formula that predicts retention for a specific unbuilt game.

## 4.2 Flow and tension-release pacing

Flow research commonly emphasizes a balance between challenge and perceived skill, clear goals, and feedback. A game that overwhelms a newcomer produces confusion; a game that remains trivial after a player learns it becomes boring. Sweetser and Wyeth's GameFlow model provides a design-oriented framework for challenge, control, goals, feedback, immersion, and social interaction [R2].

The council reports add a valuable pacing idea: tension should rise and release in waves rather than remain at maximum intensity. A short plan phase can build tension; a reveal can produce a peak; a visible resolution can release it; then a new planning window begins. The match's macro-arc can progress from exploration, to pattern-reading, to scarcity, to a final decisive round.

For ROOST, the 40-second planning window and six-second resolution create a potential repeated rhythm. For TOLL, the sealed allocation and public flip create a similar rhythm. The durations are not validated; 40 seconds may be too long for a simple action set, too short for multiplayer FFA, or appropriate only after players know the game.

The report's proposed 10–16-minute session length is a hypothesis, not a universal web-game sweet spot. The 2026 Poki study reported that a typical surveyed web-gamer session is 11–20 minutes, but that survey covered US/UK web gamers at least once per week and users may play two or three different titles in a session. This is market context, not proof that every match should last 11–20 minutes [R3].

## 4.3 Koster and pattern learning: the opponent as content

Koster's *A Theory of Fun for Game Design* is repeatedly invoked in the source material because it emphasizes pattern recognition and learning. A strategy game stays interesting when the player discovers new patterns in a relatively simple rule set. A human opponent is a particularly rich source of variation because their choices, habits, and reactions change from match to match.

The practical lesson is not “minimize all mechanics”. It is: every mechanic must create new decisions, create a counter, change what information matters, or deepen another system. Mechanics that merely add vocabulary, buttons, and exceptions without changing strategic interactions are candidates for deletion.

This is a strong argument for the orthogonality of ROOST's lure/scare actions and TOLL's allocation decisions. It is also a warning: if the flock's motion becomes impossible to read, the system stops teaching patterns and becomes noise.

## 4.4 Emergence: what boids actually demonstrate

Craig Reynolds's 1987 paper introduced a distributed behavioral model in which each simulated bird-like agent reacts to locally perceived neighbors and simple steering behaviors. The aggregate flock motion emerges from the dense interaction of relatively simple agents [R4]. The common three-rule summary is:

1. **Separation:** steer away from local flockmates to avoid crowding.
2. **Alignment:** steer toward the average heading of nearby flockmates.
3. **Cohesion:** steer toward the average position of nearby flockmates.

The original work is a computer-graphics and animation model. It demonstrates that complex coordinated group movement can arise without every path being scripted. It is not empirical proof that a flock-based competitive game is fun, fair, or commercially viable.

Later work on collective motion makes the caveat more important, not less. Real animal interaction rules vary between species and between individuals; different combinations of local rules can create distinct spatial and directional organizations [R5]. Bajec, Mraz, and Zimic (2007) study the influence of model parameters on flocking behavior and show that parameter settings materially affect collisions, flock formation, speeds, and group structure [R6].

For ROOST, this means the physics model is not a cosmetic foundation that can be chosen once and ignored. It is the primary competitive system. Separation, alignment, cohesion, perception radius, maximum speed, token forces, and boundary/nest geometry will jointly define what strategies are possible.

## 4.5 Human control of swarms: relevant evidence and corrected novelty claim

There is substantial research on human-swarm interaction:

- Becker, Ertel, and McLurkin's 2014 study introduced SwarmControl.net, an online platform where users steer swarms of up to 500 simple robots through manipulation challenges. The in-browser system collected data from thousands of participants. Attractive control schemes were faster than repulsive control in their experiments; simpler visual feedback improved performance [R7].
- Kolling and colleagues' 2013 experimental study compared selection and beacon-based control of foraging swarms, using 32 participants and swarms of 50–200 robots. Results varied with environments: autonomous swarms performed better in open conditions, while human operators adapted better in complex obstacle environments [R8].
- Meyer and colleagues' 2022 paper presents a real-time human-swarm game benchmark in which players control opposing swarms and try to capture the other swarm. The paper includes high-level attract/repel distributions specified through touchscreen or mouse gestures [R9].

These studies are not evidence that ROOST's exact game exists as a commercial product. They do, however, mean that an unqualified claim that “no PvP game or human-controlled swarm game has ever been made” would be too broad. The more defensible originality claim is narrower: **ROOST proposes a shared neutral flock, personal player nests, sealed simultaneous Lure/Scare token placement, attrition, and a public reveal/replay loop.** That specific combination has not been established as commercially proven by the cited research review.

## 4.6 Simultaneous commitment and WEGO planning

Frozen Synapse is the clearest commercial precedent in the supplied research. Its developers describe a simultaneous-turn-based structure: both players plan for a fixed future interval, commit their plans, and then watch the same period resolve. The central question is not “How do I react to the enemy's last move?” but “Where will the enemy be when this plan resolves?” [R10].

The developer interview also reveals a particularly relevant design detail: Frozen Synapse's bidding modes asked players to bid for a territory or objective before the match. Its designers described bidding as a way of establishing a player's own goal and making victory or defeat feel attributable to the player's choice rather than arbitrary terrain [R10].

The Frozen Synapse postmortem gives a valuable production lesson: prototype with basic programmer art until the core multiplayer decision loop works; lock the core gameplay before expensive asset production; observe players directly because people often cannot articulate why they are struggling; and add mechanics only after the base game is solid [R11]. The developers also admitted the game could feel stressful and difficult to play casually. This is a warning for both ROOST and TOLL: simultaneous planning can create concentrated cognitive load, so the interface and timer are part of the design, not just a wrapper.

## 4.7 Yomi and viable options

David Sirlin's writing on Yomi Layer 3 argues that competitive depth comes from meaningful counter-relationships. One player has a strong move; the opponent can counter it; the first player has a counter to that counter; the opponent can then counter the second-level counter. At the next layer, the original strong action becomes useful again if the opponent overcommits to anticipating the counter [R12].

The rule is not that every action must have a mechanical one-button answer. The larger point is that the overall strategic situation should not contain an unanswerable dominant option. Players need viable alternatives that can punish predictable behavior.

In ROOST, the local counter is a Scare against a Lure; the global counter is to abandon a heavily contested region and direct tokens toward an undefended fragment. In TOLL, the local counter is outbidding; the global counter is allowing the rival to overspend on one junction while taking neglected nodes. These are good starting hypotheses, but playtests must find whether each counter is genuinely usable by a human, not merely possible under perfect calculation.

## 4.8 Deterministic outcomes and legible uncertainty

The council's shared conclusion is that uncertainty should come from the scenario, the opponent, and the information available before commitment rather than arbitrary resolution randomness. Into the Breach is often cited because enemy intentions are visible and player attacks resolve reliably. Slay the Spire exposes enemy intents while allowing uncertainty in card draws and route choices. These are different implementations of a useful distinction: players can face uncertainty before choosing while still understanding what happened after they choose.

This principle should guide ROOST and TOLL. ROOST can be deterministic while still requiring prediction because a flock is a multi-agent dynamical system. But “deterministic” is only useful if a player can learn its behavior. If a tiny force change produces an unpredictable-looking outcome, then the system may technically be deterministic but experientially opaque. TOLL is more naturally reconstructable because it is numeric, but its rules must define ownership, tie handling, access, and the maximum number of contested junctions precisely.

Keith Burgun's information-horizon idea, cited in the original council, is also useful: new information should arrive at a rate players can absorb and act upon. Permanent universal vision can remove information as a strategic resource; total information blackout can make a game feel unfair. Good information design creates costs and timing around observation.

## 4.9 Loss attribution and actionable counterfactuals

A strong post-match experience should let a player say, “I lost because I defended the wrong side,” or “I spent too much on a junction that the opponent was willing to abandon.” This is more useful than simply telling them they lost by five points.

The source material draws on counterfactual thinking research and near-miss studies. The evidence must be handled carefully. Several near-miss studies concern gambling machines and can involve reduced perceived control or behavior intended to encourage persistence. A systematic review of 51 studies found that near-misses can motivate continued play, but emotional and behavioral effects vary; this is not a design license to manipulate players [R13]. Another experimental literature shows that counterfactual processing changes reactions to near outcomes, and other work has challenged whether the near-miss effect is universal [R14].

The ethical transfer is therefore narrow: show **honest, skill-attributable counterfactuals** when the player could realistically have made a different decision. Do not manufacture arbitrary near-wins, misstate the odds, or create misleading feedback designed to induce another match.

## 4.10 Anti-snowball: separate points from capacity

The strongest shared anti-snowball idea is to decouple the scoreboard from the player's ability to act. If winning points does not automatically buy additional units, income, range, or actions, then early success does not necessarily compound into permanent capability.

ROOST achieves this naturally if banked boids are points only. TOLL attempts to do it by charging for every bid whether it wins or loses, keeping income flat, limiting the number of contested fronts, and accumulating contested value as a jackpot. Frontier Pact's local prototype does not achieve this: connected regions generate income, depots increase income, and captured territory can expand the connected network. That may create a rewarding territorial engine but also exposes a classic snowball risk.

The council's proposed “more than roughly 30% of matches are decided in the first quarter” threshold is a useful internal diagnostic, not a universal research law. Define what “decided” means, collect match data, and calibrate the threshold to actual player behavior.

## 4.11 Watchability and shareability

A spectator needs to see the strategic state without understanding every rule. The poker hole-card camera is the analogy: spectators can see hidden information that players could not see while committing. For ROOST, spectators can see all token placements after reveal, then watch the flock respond. For TOLL, spectators see the purse sizes, each junction's value/jackpot, and all allocations at once.

The moment should be explainable in one sentence: “She pulled the flock away from the nest, but he had already placed a Scare ahead of its path,” or “He spent nine chips on the bridge while she quietly took the undefended jackpot.”

Shareable recaps should be informative rather than coercive. A spoiler-free card can show a final map, decisive round, or best bluff without pressuring users to maintain streaks or return on a fixed schedule.

## 4.12 Browser market and distribution

The 2026 Poki State of Web Gaming is useful market evidence because it has a declared survey method: 2,000 web gamers and 400 developers in the United States and United Kingdom, conducted by Atomik Research between May 11 and 19, 2026. Results include frequent use, multitasking, discovery behavior, and developer attitudes [R3]. The report supports the idea that browser gaming can be a discovery channel and can reach players who own other game hardware. It does not validate the demand for a specific strategy mechanic.

The older deep research document's market-size forecast of $19.28 billion in 2026 to $28.44 billion by 2032, 15,000 HTML5 games shipped in H1 2025, and several app-friction statistics were not independently confirmed in this review. They are preserved in Appendix A as original research claims, but should not be used as headline facts until their exact source definitions and methodology are confirmed.

## 4.13 Ethics and player welfare

The Frontier Pact blueprint correctly distinguishes durable retention from compulsion. The project should not use pay-to-win upgrades, loot boxes, punitive login streaks, guilt-based reminders, artificial scarcity, or obligations to defend territory while offline. Cosmetics can support identity without selling power. Private lobbies, optional chat, structured diplomatic messages, player blocking/reporting, and moderation procedures should be treated as core systems rather than launch-day extras.

---

# 5. FRACTURE: the original hidden-doctrine concept

## 5.1 Core pitch

FRACTURE was an attempt to combine a large territorial multiplayer game with secret asymmetric win conditions. Everyone appears to be playing the same conquest game, but each participant has a different hidden strategic objective. Other players must infer those objectives from behavior on the map, not from meetings or votes.

## 5.2 Six doctrine proposals

The original six are preserved here in full:

| Doctrine | Hidden condition | Expected strategic behavior | Core balance risk |
|---|---|---|---|
| Conqueror | Control 40% of the map | Expand aggressively and consolidate territory | May dominate the visible scoreboard and create a default threat |
| Broker | Accumulate a target amount of trade wealth while ending allied | Trade, maintain networks, avoid premature betrayal | May be farmed or become dependent on cooperation others can deny |
| Prophet | Convert a target number of cities to an ideology | Convert slowly and remain inconspicuous | Too invisible may be impossible to infer or counter |
| Ghost | Survive to the end with no more than 5% territory after betraying three alliances | Cultivate trust, then betray strategically | Can reward toxic social behavior if not carefully framed |
| Titan | Win three sanctioned duels accepted by other players | Build a public champion identity | Matchmaking and duel acceptance can make the objective inaccessible |
| Wildfire | Trigger six world events such as famines, revolts, or storms | Create and exploit instability | Could turn random world events into opaque outcomes |

## 5.3 Loop stack and distribution proposal

FRACTURE proposed four time scales:

- Micro: second-to-minute expansion, attacks, trade income, and structure completion.
- Match: 15–40-minute FFA and a final unmasking of every doctrine.
- Daily: the same seeded map for all players, with a spoiler-free recap card.
- Season: doctrine leaderboards, clan ladders, new map pools, and possibly one new doctrine per season.

It also proposed accountless browser play in under five seconds, optional accounts for profiles/clans/ratings, cosmetics-only monetization, spectator links, recap cards, and a Steam port only after web traction.

## 5.4 What should survive from FRACTURE

The best parts are hidden strategic identity, observable behavior as evidence, a dramatic reveal, and the idea that players can build a public reputation for a style of play. What should not automatically survive is the 60–150-player target, all six doctrines, or the requirement that social deduction be the central mechanic. Large player counts magnify matchmaking, moderation, onboarding, balance, and cold-start costs. A smaller, repeatable competitive core should be proven first.

---

# 6. Frontier Pact: the supply-network and diplomacy direction

## 6.1 Proposed game identity

Frontier Pact's research blueprint was the strongest earlier attempt to make a differentiated territory strategy game without merely increasing the size of an OpenFront-like map. It made supply, routes, diplomacy, scouting, and disruption the strategic center.

**Working pitch:** Win the frontier by controlling the connections between territories, not merely by owning the most land.

## 6.2 Core systems

- Cities and holdings are linked by vulnerable routes.
- Supply moves through connected friendly territory.
- A route can be severed or threatened to weaken distant holdings.
- Diplomacy uses concise, time-limited agreements rather than requiring free-form chat.
- Information is incomplete, and players can scout rather than buying permanent universal vision.
- Maps are curated and balanced before procedural generation is used extensively.
- The initial audience should be small enough to test and large enough for player interaction; the blueprint proposed 8–12 players and 15–25-minute sessions as starting hypotheses.

## 6.3 Design risks

- If supply interruption destroys too much too quickly, the loser has no meaningful recovery path.
- If all routes are too easy to defend, supply becomes an accounting system with no strategic drama.
- If diplomacy requires voice or free text, it disadvantages quieter players and increases moderation burden.
- If procedurally generated starts are unfair, players attribute losses to the map rather than decisions.
- If territory grants both score and growing economic capacity, the game can snowball.

## 6.4 Lessons carried forward

Frontier Pact contributes a valuable set of systems and a working prototype, but ROOST/TOLL offer a different core proposition. Supply networks and diplomacy could eventually be a separate game branch or optional mode, but they should not be folded into ROOST or TOLL merely because they already exist in code.

---

# 7. Frontier Pact on Vercel: what is actually implemented

## 7.1 Verified production and staging URLs

- **Production prototype:** https://competitive-game-research-9zi60e4f5-elliott17.vercel.app  
  Deployment ID: `dpl_4iER19HSPVYm3ZzXzvkVedz1Kdgy`  
  State observed: READY. Source file tree contains `src/index.html`.
- **Staging prototype:** https://competitive-game-research-65k4l6qar-elliott17.vercel.app  
  Deployment ID: `dpl_GduKpvHo5f7nxujRrnbqGuvvs8yG`  
  State observed: READY. Source file tree contains `src/index.html`.

The deployed production HTML was fetched successfully and inspected. This is a real browser-playable local prototype, but not an online human multiplayer service.

## 7.2 Exact map and user interface

- Fixed 5×5 grid of 25 regions, visually rendered as hexes.
- Region names and terrain labels include Plains, Forest, Highlands, Riverlands, and Farmland.
- Four faction colors: player/Your Pact, Redmere, Sunreach, and Violet Crown; neutral regions are unclaimed.
- Each faction has one capital location in the FFA setup.
- Top HUD shows treasury, manpower, territory count, and connected supply.
- Side panels show region intelligence, command buttons, war council event feed, and victory progress.
- The opening modal offers FFA, Duel, and 2v2 mode choices, plus an Enter the frontier button.

## 7.3 Resources and actions

Starting player resources:

- Treasury: 120.
- Manpower: 80.

Actions:

| Action | Cost | Result / constraint |
|---|---:|---|
| Recruit | 30 treasury + 12 manpower | Adds 12 troops; must be on supplied player territory |
| Fortify | 45 treasury | Adds one fortification; maximum level 3 |
| March | 60% of selected region's garrison | Sends troops to adjacent target; must leave at least one unit behind; two-second travel time |
| Build depot | 55 treasury | Adds a depot to a supplied territory; increases its income |

## 7.4 Supply and income implementation

Supply is computed with a breadth-first graph traversal from the player's capital through adjacent friendly territories. Connected territory generates income; an ordinary connected region contributes +2 treasury per simulation tick and a depot contributes +5. The player also gains manpower based on income, with a minimum regeneration of one per tick. Every five ticks, supplied non-capital holdings receive one troop. The in-game tick is one second.

This system gives connected routes real value, but it also creates a snowball risk: territory produces income, income funds more troops, and more troops enable further captures. Depot investments may compound the advantage further. The design would need constraints, diminishing returns, an upkeep model, or a deliberate decoupling of score and power if it were carried into a competitive ranked game.

## 7.5 AI and combat

The local AI factions begin with 70 treasury each. Their heuristic behavior:

- Accumulate connected-territory income.
- Recruit seven troops at the strongest supplied territory if its garrison is below 34 and the AI has at least 30 treasury.
- Every third tick, choose a sufficiently strong supplied base and attack an adjacent target.
- Attackers send 42% of the source garrison; the target selection heuristic favors capitals/enemy ownership/depots and weaker garrisons.

Combat is deterministic. Defense is the target's garrison plus nine per fortification level plus a 24-point capital bonus. An attack succeeds if the marching force exceeds defense. Captured territory retains approximately 72% of the excess force, with a minimum garrison of two; the target's fortification is reduced by one and its depot is removed.

Player-controlled attacks send 60% of the selected source garrison, leave at least one troop behind, and resolve after two seconds.

## 7.6 Modes and victory

- FFA uses the player and three AI factions.
- Duel uses the player and Redmere.
- 2v2 creates two allied sides in local simulation logic.

The interface describes these as modes, but there is no second human session or remote opponent system. The observed setup initializes all factions and uses local AI logic; the 2v2 selection is therefore not online team multiplayer.

Victory occurs when the player captures an enemy capital or controls at least 15 of 25 regions. In 2v2, the allied team region count is used. Defeat occurs when the player's capital and all remaining player territory are lost.

## 7.7 What is absent

The inspected deployment source did not contain:

- WebSocket or other real-time remote multiplayer transport.
- A server-authoritative match simulation.
- Remote lobby, matchmaker, or player-room service.
- Player accounts, saved ratings, or persistent match history.
- Server-side anti-cheat or replay verification.
- A true cross-client 2v2 team mode.
- The ROOST or TOLL rule systems.

The current prototype is therefore a useful local simulation and UI proof, not a completed multiplayer game. It should be treated as an engineering baseline and an early concept experiment.

---

# 8. ROOST: the emergent shared-flock concept

## 8.1 One-sentence pitch

Every round, all players secretly place three Lure/Scare tokens on an open field. When everyone commits, every token flips and resolves at once as physical forces on a single neutral flock of boids that all players are trying to steer into their own nest.

ROOST combines simultaneous-commitment mind games with an emergent multi-agent system. No player owns the central object. Players compete by manipulating the same neutral flock, and every placement must be evaluated against the expected placements of everyone else.

## 8.2 Complete rules as supplied

The proposed game has six core rules:

1. **The flock:** approximately 48 boids follow separation, alignment, and cohesion. They have no owner and no independent scoring goal.
2. **Tokens:** every player secretly places exactly three tokens per round. Each token is a Lure or a Scare. Players may stack their own tokens on one cell for stronger local influence.
3. **Resolution:** after all players commit or a 30-second timer expires, all tokens flip face-up simultaneously. Every token applies its force for roughly six seconds. Forces are additive; equal and opposite forces cancel. Boids that enter a nest are banked.
4. **Nests:** each player has one nest zone on the field edge. Every boid that enters that nest is worth one point, is banked, and is removed from the active flock.
5. **Attrition:** every round, two unbanked boids migrate off the map. Denial-only play therefore cannot preserve the entire prize indefinitely.
6. **End:** the match ends after 12 rounds, when the flock is exhausted, or as soon as a player banks 20. The player with the most banked boids wins.

There is no economy, technology tree, unit roster, deck, dice, or direct attack action. The intended depth must emerge from the interaction of these simple systems.

## 8.3 The emergent strategy catalogue

### The Split

A Scare placed in the flock's line of motion can split the main mass into separate fragments. A single contested flock becomes two smaller contests. Since every player has only three tokens, no one can fully contest every fragment. The split is intended to function like a strategic cutting point: it changes the shape of the contest rather than simply adding a larger force.

### Momentum play

A token placed ahead of the flock's current movement may be more useful than a token placed on top of the current center. Beginners respond to position; stronger players predict momentum; expert players anticipate where other players will attempt to push the flock; advanced play becomes a read of opponent tendencies over multiple rounds.

### Concentration versus diffusion

Stacking multiple tokens in one cell can dominate a local force contest. Spreading them across the field can influence multiple regions or fragments. The best distribution depends on the opponent's expected strategy. If everyone piles into one strong pull, an opponent may profit by playing on an abandoned fragment.

### The Slingshot

Cohesion pulls separated fragments back toward nearby flockmates. A hard Scare placed close to a nest can cause a curved response around a defensive region. This creates a positional prediction game: defense placed where the flock currently is may fail if the flock will turn elsewhere after the opponent's pull.

### Collective phases

The flock may move through different configurations: a loosely swarming cloud, a more aligned flock, a rotating/milling structure, or separated fragments. These are emergent configurations, not guaranteed named modes. The system needs parameter ranges that allow interesting splits without making the flock dissolve into an unreadable cloud.

## 8.4 Round loop and full-match loop

**Micro loop (approximately 40 seconds as proposed):**

1. Read the flock's current location, heading, density, and momentum.
2. Review the ghost layer of past token placements.
3. Form hypotheses about the opponent's tendencies.
4. Secretly place three tokens.
5. Commit.
6. Reveal all tokens simultaneously.
7. Watch roughly six seconds of flock behavior.
8. Update the model of both the flock and the opponents.

**Macro loop (10–16 minutes as proposed):**

- Early rounds have many boids and relatively forgiving opportunities.
- Mid-match rounds reward profiling whether an opponent stacks, spreads, splits, denies, or counter-punches.
- Late rounds become scarce and high-stakes; a small fragment can decide the outcome.
- Players choose when to gamble all three tokens on a single pull versus hedge across banking, defense, and a contested region.
- The leader may attract denial tokens in FFA because every opponent has an incentive to challenge the visible front-runner.

The 40-second and 10–16-minute targets are hypotheses. They require measurement of decision time, timer pressure, flock movement duration, and rematch appetite.

## 8.5 How players directly confront one another

ROOST has no direct attack action. Players attack the opponent's plan for the neutral flock. The simultaneous reveal creates a showdown: everyone learns who predicted whom, whose bluff worked, and whose forces counteracted another player's placement.

The two intended counter systems are:

1. **Local force counter:** additive forces make local cancellation or overpowering visible. A strong Lure can be countered by a strong Scare in the same effective radius.
2. **Global opportunity-cost counter:** a player who concentrates all three tokens on one pull leaves the rest of the field under-defended. Other players can ignore that contested zone and bank a different fragment.

The second layer is arguably more important. It means a player does not need to beat every opponent at their chosen location; they can win through attention allocation.

## 8.6 Comeback structure

ROOST proposes no numeric rubber-band bonus. Banked boids are points, not extra power. Players do not receive more tokens, income, range, or stronger forces merely because they lead or trail.

Comeback pressure instead arises from:

- A finite flock and round-based attrition.
- Scarcity increasing the value of each remaining fragment.
- Offense potentially being cheaper than maintaining defense around a nest.
- A visible FFA leader drawing other players' Scare placements.
- The leader's own attention being divided between protecting a score lead and continuing to bank.

This is an attractive structural argument, but it is not yet proven. If Scare placement is too cheap or defensive control too weak, players may experience constant denial rather than agency. If tokens are too strong, the game may become an all-or-nothing coin toss. If tokens are too weak, the flock may barely respond.

## 8.7 Information, replays, and the loss sentence

All tokens reveal after each round and remain visible as a historical ghost layer. The intended result is a transparent record of each player's tendencies:

- Stack versus spread ratio.
- Lure versus Scare ratio.
- Frequently used cells or field regions.
- Which side of the flock the player tends to influence.
- Whether the player consistently defends a nest or follows moving fragments.

The post-match screen should identify the Turning Point round and replay it with the placements visible. The goal is to let the losing player formulate a concrete improvement, for example: “I placed defense where the flock was, not where the opposing Lure would send it.”

The ghost layer should not reveal current-round commitments prematurely. The server must keep current submissions sealed until the reveal; otherwise the double-blind structure collapses.

## 8.8 Modes

- **1v1:** the purest version of the prediction game. Both players contest the same flock from opposite nests.
- **FFA, 3–8 players:** nests ring the map and the flock begins centrally. Multiple fronts emerge. The report proposes that kingmaking is bounded because each player can only influence the flock with three tokens and pure denial also loses to attrition. This must be tested; denial and coalition behavior can still create kingmaking.
- **2v2:** each team shares a nest, while both players commit their own three tokens from the shared team objective. Coordination becomes a mind-reading problem. This is proposed post-launch, not part of the first slice.
- **Private lobbies and rematches:** private rooms should exist early for testing and community play; persistent matchmaking/ranked play should wait until the base rules are stable.

## 8.9 Technical direction and necessary correction

ROOST's six-second resolution is a simulation, even if the planning phase is turn-based. A browser can draw 48 boids easily at moderate frame rates, but deterministic authoritative multiplayer still requires:

- A single authoritative rules implementation or an equivalent verifiable deterministic simulation.
- Fixed simulation timestep, seeded starting state, and recorded committed token placements.
- Server-owned lock/commit timing so players cannot read opponents' submissions before the reveal.
- Versioned physics constants and deterministic math where replays must reproduce exactly.
- Explicit rules for boundary collisions, nest entry, multiple nest overlaps, simultaneous crossings, token stacking, token lifetimes, force falloff, speed limits, and removal of banked/attrited boids.
- Replay verification and event logs.
- Reconnection and disconnect handling.

The original claim that the architecture is “trivial” because bandwidth is low is too strong. Bandwidth may be small, but server timing, state integrity, simultaneous commitment, physics simulation, anti-cheat, reconnection, and replay verification still require careful engineering. If the game runs six seconds of continuous physics, there is a real simulation cadence even if players do not issue inputs during that interval.

## 8.10 Scientific-fun audit

The best scientific foundation is Reynolds's local-interaction model and subsequent human-swarm research. What research supports:

- Local rules can create coherent group motion.
- Humans can influence large swarms using high-level attract/repel controls.
- Different control interfaces change how people direct the collective.
- A swarm-vs-swarm research game can support adversarial strategic interactions.

What remains unproven:

- That the ROOST force model yields a stable competitive skill ladder.
- That a human can reliably predict the flock after five rounds.
- That splitting the flock is strategically meaningful rather than merely visually dramatic.
- That players can understand the causes of a movement after a six-second resolution.
- That a neutral shared flock creates stronger rivalry than a swarm owned by each player.
- That the match remains understandable with 8 players and 24 simultaneous tokens.

The physics parameter space is not the entire game, but it is the most important unresolved system. The simulation needs an empirical map of “too coherent”, “readable and steerable”, and “too dispersed” regions before player testing can be interpreted.

## 8.11 Illustrative 1v1 scenario supplied in the council report

The original report uses Rosa and Kai to illustrate momentum, cancellation, splitting, and slingshot play:

- **Round 1:** Rosa stacks three Lures mid-field; Kai spreads one token per region. The flock moves toward Rosa but she banks nothing because the nests are far away. The intended lesson is that momentum and goal proximity matter more than raw placement.
- **Round 2:** Kai places a Lure ahead of the flock's direction; Rosa stacks a Scare in the same cell. The forces cancel and the flock moves between nests. The intended first “read” is that an apparently strong placement can be neutralized.
- **Round 3:** Rosa uses two Lures near her nest and a Scare in Kai's lane. Kai predicts the stack and uses a single Scare to split the flock. The example says 30 boids curve toward Rosa, who banks nine, while 18 flee east unbanked.
- **Rounds 4–6:** Kai harvests the separated fragments one at a time. Rosa leads 9–8 but spends two tokens per round defending near her nest.
- **Round 7:** Kai ignores the defended nest and draws the remaining flock to an undefended side; Rosa's defensive wall is now misplaced.
- **Rounds 8–11:** Fourteen boids remain; both players concentrate; the ghost layer now reveals ten rounds of their habits.
- **Round 12:** Kai trails 14–17, commits all three Lures at Rosa's nest lip, predicts that Rosa will defend deeply, and pulls a small fragment around her wall; four boids are banked. The example ends Rosa 17, Kai 18.

This is an illustrative narrative, not a tested match trace. The example needs a simulator-generated event log before the stated count of boids, attrition, banked points, and end state can be treated as mathematically verified.

## 8.12 ROOST risks

- **Unreadable physics:** the player sees motion but cannot infer cause.
- **Excessive cohesion:** one ball of boids becomes a tug-of-war.
- **Insufficient cohesion:** fragments disperse into an unbankable cloud.
- **Dominant placement:** one token pattern may work against every other pattern.
- **Analysis paralysis:** three placements over an open field may have too many choices.
- **FFA visual noise:** 24 tokens may overload a single reveal.
- **Scoring ambiguity:** a boid could touch multiple nest boundaries or cross one while being pulled by another token.
- **Unclear attrition order:** migration may occur before or after banking; that changes endgame math.
- **Physics desync:** float math, frame rate, or browser differences may produce different replays unless simulation uses fixed deterministic rules.

---

# 9. TOLL: the all-pay junction-allocation concept

## 9.1 One-sentence pitch

TOLL is a poker-faced contest over a small network map. Players secretly allocate chips from public purses to contested junctions. The highest bid takes the junction and its toll value, ties grow a jackpot, and every chip bid is spent whether the player wins or loses.

The strategic question is not simply “Where is the valuable junction?” It is “What is this player willing to pay, what do they need, what are they signalling, and what will they leave unprotected?”

## 9.2 Complete rules as supplied

The report contains six core rules:

1. **Map:** a small network of seven junctions for 1v1, scaling to 14 junctions for eight-player FFA. Each node is worth one to three tolls and connects to routes. Every player begins at a home node on the perimeter.
2. **Economy:** every player starts with 12 chips and receives +4 per round. Unspent chips carry over. Purse totals are public at all times.
3. **Round:** each round lasts approximately 40 seconds. Players secretly allocate any number of chips across junctions they can access. They may bid on at most three junctions per round. A zero allocation is legal and can signal passivity or conceal a hoard.
4. **Flip:** all allocations reveal simultaneously. Highest bid takes the junction and collects its toll value into score. Ties are standoffs; nobody takes the junction, and its toll value carries over into a growing jackpot.
5. **Toll:** every chip bid is spent whether the player wins or loses.
6. **End:** a 1v1 lasts 12 rounds; FFA lasts 10. Highest total tolls wins. In the final round all junction values pay double.

## 9.3 The round loop

**Read:** inspect public purse totals and all previous allocations. Infer habits such as over-defending, hoarding, re-contesting lost nodes, or waiting for a jackpot.

**Allocate:** decide how much to spend, where to spend it, and what story that allocation communicates. A bid is a public signal in hindsight, but hidden while being made.

**Flip:** all bids reveal together. The result shows who read the opponent, who overspent, who bluff-called, and which valuable node became a jackpot.

The round loop is proposed at roughly 40 seconds plus a public flip. The full match has a probing phase, a midgame of pattern-reading, growing jackpots, and a final high-value round.

## 9.4 Yomi layers and bluffing

- Layer 0: bid high on an obviously valuable junction.
- Layer 1: the opponent expects the obvious bid and undercuts or contests the junction.
- Layer 2: the player feints with small bids on less valuable nodes while stacking elsewhere.
- Layer 3: the opponent expects the feint, anticipates the concentrated bid, and allocates to the true high-value node or abandons it strategically.

Because all-pay bids are spent, failed bluffs are costly. This may make successful bluffs credible. However, a high cost can also suppress bluffing entirely or encourage hoarding. That is an empirical question, not something guaranteed by the term “poker-faced”.

## 9.5 Counterplay and economic structure

TOLL proposes four anti-snowball levers:

1. **Victory tax:** the leader's lead was purchased by spending chips. A large lead may coexist with a thinner purse.
2. **Three-front cap:** players may contest only three junctions in a round. A player who holds many places cannot protect all of them at once, if the rules require defending them.
3. **Jackpots:** tied junctions accumulate value and can become attractive swing targets.
4. **Flat income:** every player receives the same +4 chips per round, so held junctions do not automatically generate more bidding power.

Score and capacity are intended to stay separate. Tolls are score; chips are the ability to act. The leader has an access advantage if held junctions open new routes, but the three-front limit should cap that advantage.

## 9.6 Sample 1v1 story supplied in the council report

The original scenario describes two players, with one player making small bids on several valuable nodes while the other makes larger bids on fewer targets. The match then develops into a sequence of reads:

- **Round 1:** both probe. The report says she bids one on three two-toll nodes, while he bids two on Mill and one on Bridge. It reports scores of 4–3 and purses of 11–9.
- **Round 2:** she defends several nodes with small bids. He bids zero and hoards. The report identifies this as a tell.
- **Round 3:** she overcommits to retaking Mill; he anticipates the revenge attempt and takes another location.
- **Round 4:** he appears to bid strongly on Bridge while also contesting three other locations at one chip each. She over-defends Bridge; he collects unprotected junctions cheaply. A tied 1-toll junction has accumulated into a larger jackpot.
- **Rounds 5–7:** the jackpot becomes the central contest. She bluffs passivity twice and rebuilds a purse; he notices the unchanged purse and starts thin defenses.
- **Round 8:** she strikes Bridge with a large bid; he defends less heavily and uses his savings to take the jackpot.
- **Round 11:** she leads 24–19 but has only six chips to his 14. In the double-value finale she tries to spread her six chips across three nodes; he abandons two locations and defends his best two.
- **Post-match:** a turning point card says she paid too much for Bridge and would have won by bidding less there and preserving chips elsewhere.

This scenario has a good strategic storytelling shape, but it is not a legal, numerically consistent demonstration of the current six rules. See Section 11 for the arithmetic and action-limit audit.

## 9.7 Modes and social architecture

- **1v1 ranked/casual:** the cleanest form of prediction and allocation.
- **FFA 3–8:** map size grows; more bidders make standoffs more common; jackpots create shared targets; implicit alliances may form around avoiding each other's sites.
- **2v2 (post-launch):** teammates share one purse and secretly allocate from it without seeing one another's placements. This adds coordination-by-mind-reading but increases the risk of teammate collision or accidental over-allocation.
- **Private lobbies:** useful from the first prototype for structured playtests; ranked matchmaking should wait until rules and rating model are stable.
- **Rematch with same players:** should be a direct, voluntary action after the final reveal.

## 9.8 Economic theory: what “all-pay” does and does not guarantee

An all-pay auction makes participants pay for their bids even when they lose. This is a recognized contest structure. A Tullock contest is related but not the same: it typically allocates a prize probabilistically in proportion to investments, whereas TOLL's proposed rule is deterministic highest bid wins [R15].

Colonel Blotto and multi-battle allocation theory are also relevant because players divide a limited budget among several simultaneous contests. But TOLL adds a graph: which junctions are available depends on home and held junctions, and access may change over time. It is therefore a network-constrained multi-contest allocation game rather than a standard unconstrained Blotto game [R16].

All-pay cost does not automatically eliminate snowballing. It creates a real opportunity cost for winning, but access advantages, recurring revenue, holding bonuses, or asymmetric node values could still favor a leader. It can also create excessive passivity if players believe the expected value of bidding is negative. The economic rules need to be simulated and tested.

## 9.9 TOLL risks

- **Auction isolation:** each round feels like a disconnected set of bids with no meaningful spatial consequences.
- **Hoarding dominance:** a player bids zero for too long and then wins multiple high-value nodes in one final burst.
- **All-pay attrition:** players lose their purse quickly and stop having meaningful options.
- **Jackpot dominance:** one large tie pile becomes the only rational target, making all other junctions irrelevant.
- **Access snowball:** early node control creates more legal targets and thus better future opportunities.
- **3-front ambiguity:** the formal cap and the sample match are inconsistent.
- **Ownership ambiguity:** the current rules do not specify whether ownership persists or is re-contested.
- **Value ambiguity:** it is unclear whether node tolls are one-time score, recurring score, or recurring income.
- **FFA kingmaking:** players may spend bids to deny the front-runner even when doing so reduces their own chance to win.

---

# 10. Council synthesis: what ROOST and TOLL share, and where they differ

## 10.1 Areas of agreement

Both council reports converge on a nearly identical structural pattern:

1. Simultaneous secret commitment.
2. A public reveal in which all players learn the hidden choices.
3. Deterministic or transparently adjudicated resolution.
4. A permanent history layer that supports opponent profiling.
5. Score separated from the ability to act.
6. Losses that produce specific, actionable explanations.
7. A designed reveal beat that spectators can understand.

This convergence is meaningful because the reports approached the problem from different perspectives: one emphasized emergence and a neutral swarm; the other emphasized psychology, loss attribution, and auctions. Their shared conclusions are a sensible starting design doctrine.

## 10.2 The key disagreement: where uncertainty lives

| Dimension | ROOST | TOLL |
|---|---|---|
| Main uncertainty | Physical motion of the shared flock plus hidden placements | Human choices about hidden allocations |
| Primary skill | Predicting and manipulating an emergent system; profiling opponents | Budget allocation, bluffing, pattern-reading, value judgment |
| Main spectator moment | Reveal followed by flock motion | Reveal of bids and the resulting score/access swing |
| Main fairness risk | Physics becomes unpredictable or too sensitive | Rules/economy create hidden snowball or auction dominant strategies |
| First prototype cost | Requires digital simulation | Can be tested with paper/cards/spreadsheet |
| Differentiation | Higher visual and conceptual distinctiveness if it works | Familiar contest mechanics, but cleaner and easier to audit |
| Main validation question | Can people predict the flock and explain its path? | Does the network make allocation a spatial strategy rather than isolated bidding? |

## 10.3 Why the concepts should not be merged immediately

Adding TOLL's chips, purse, node ownership, and jackpot to ROOST would undermine the clean simplicity of the six ROOST rules. Adding ROOST's flock to TOLL would make a numeric allocation game harder to audit. A common online engine may eventually host multiple game modes, but they should first be tested independently so that their respective uncertainties remain interpretable.

## 10.4 Relationship to Frontier Pact

Frontier Pact can share engineering lessons with both concepts, but it is strategically different. It uses territory ownership, resource production, and supply-network expansion. Those are not interchangeable with a neutral flock or all-pay node bidding. The earlier prototype should remain a separate branch unless testing identifies a specific mechanic worth reusing.

---

# 11. Formal rules audit: contradictions that must be repaired

## 11.1 ROOST arithmetic and procedural gaps

The original ROOST scenario begins with 48 boids, removes banked boids, removes two unbanked boids per round, and uses a 12-round maximum. The sample describes multiple fragments and banking events but does not provide a full round-by-round boid ledger. The end score 17–18 may be possible, but it is not proven by the narrative alone. A playable prototype must log the boid count at the start and end of every phase.

The following details need formal definitions:

- Do tokens apply a force continuously for six seconds, or do they establish a persistent field for that interval?
- Does a token's field decay with distance? Is falloff linear, quadratic, Gaussian, or step-based?
- Are forces applied to velocity, acceleration, heading, or a combination?
- Are stacked tokens summed linearly or do they have diminishing returns?
- Is there a force cap or speed cap?
- Does a Scare directly repel every boid in range, or does it alter a shared target distribution that boids follow through their flock rules?
- Does the Lure force change the boid's preferred location or its local cohesion target?
- How are field boundaries handled?
- What happens when a boid enters two overlapping nests at the same simulation step?
- Is a boid banked instantly at a nest boundary, or must it remain inside for a specified duration?
- Does banking happen before or after attrition?
- Are two migrating boids selected deterministically, from the most isolated fragment, randomly from remaining boids, or by a defined edge-exit rule?
- Are tokens removed after each round? The report implies yes for force application, while preserving only a visual ghost-history record.
- Can a token be placed on a nest, directly on an individual boid, or outside the walkable field?
- Is every cell legal, and what prevents a placement from being hidden under the UI or outside the arena?
- What happens if a player disconnects or fails to commit before 30 seconds?

The first simulator should not contain new powers or extra unit types. It should implement the simple rules precisely, then tune weights and parameters through controlled experiments.

## 11.2 TOLL arithmetic and rule contradictions

The current TOLL proposal contains the following specific inconsistencies:

**A. Round 1 purse arithmetic.** Both players start with 12 chips. One player bids one chip on three junctions, spending three chips. Her purse should therefore be 9 (before the next income tick), not 11. The sample reports 11–9, so one purse value is incorrect.

**B. Round 4 violates the three-junction cap.** The example has one player bidding four on Bridge and one on each of three other junctions, a total of four contested junctions. The formal rule permits at most three. Either the sample or the rule must change.

**C. Ownership is undefined.** “Highest bid takes the junction” implies a player owns it after a round. “Access to a junction you currently hold” implies ownership persists. But the anti-snowball checklist says “holding requires re-bidding every round”. These are different games.

**D. Toll payout timing is undefined.** The formal rule awards junction tolls into the score immediately after winning. The final round doubles “all junctions pay”, which could mean one-time claim value or recurring income. The document also describes holders as maintaining an empire and defending holdings, suggesting recurring control. A recurring toll and a one-time prize produce very different strategies.

**E. Zero-bid/tie rule is unclear.** If every player bids zero on a node, is that a tie and does the jackpot grow? Does a tie require at least two positive bids? If a player bids one and others bid zero, does one win by default? These details alter the value of passivity and hoarding.

**F. Access update timing is undefined.** If a player wins a junction in the current round, can they immediately bid on its neighbors next round? If a junction is lost, does the player immediately lose the links behind it? Are routes directional or undirected? Does a neutral junction adjacent to a held junction become accessible even if not connected to home?

**G. 2v2 shared-purse allocation is undefined.** Do players coordinate by selecting a total budget which a server splits, or do they independently submit placements and risk exceeding the shared purse? Are duplicate bids on one junction aggregated? Is the same node eligible for both teammate bids? How does the system expose teammate placement to the partner or keep it hidden?

## 11.3 Two coherent TOLL models to test

**Model A: one-time acquisition.** A junction is an objective that can be won once. The winner earns its score and permanently controls that node for access purposes. Other players may later contest it only if the rules explicitly allow it. There is no recurring node score and no rebid requirement. This is a simpler network auction, but the leader may gain access advantage and the final-round doubling must apply only to unclaimed junction prizes or be replaced with a final-round scoring rule.

**Model B: recurring toll control.** Junctions pay score or income each round while held. A player must spend a bid/upkeep to keep control or defend it against challengers. Winning costs are spent; holding costs must be defined. The three-front cap then matters as an attention limit. This creates a more strategic economic contest, but also adds more moving parts and a greater risk of snowballing through access and recurring income.

Only one model should be playtested first. Do not combine a one-time score prize, recurring income, recurring rebid, and all-pay costs without explicitly defining each.

## 11.4 Shared rules that still need exact definitions

Both systems need formal definitions for simultaneous deadline, late/missing submissions, disconnects, deterministic resolution order, ties, score updates, replay logs, and spectator visibility. “Deterministic” means the same valid inputs and initial state always produce the same state sequence. It does not automatically make that sequence intuitively understandable.

---

# 12. Recommendation: prototype order, gates, and decision rules

## 12.1 Why TOLL should be tested first on paper

TOLL can be played immediately with index cards or a simple spreadsheet. This makes it the cheapest way to test whether sealed allocation, costly commitment, and public reveal create meaningful opponent-reading. It can expose a dominant bidding pattern, hoarding, disconnected nodes, and weak comeback dynamics before the team writes a game engine.

The paper prototype should use:

- Two players.
- Seven junctions with known values.
- A clearly drawn graph.
- A fixed starting purse and income schedule.
- A stated maximum number of contested nodes.
- A written ownership/payout model (choose Model A or B above).
- Explicit zero-bid and tie rules.
- A ledger showing every purse before and after income and spending.

The test should include players who have never seen the report. Do not teach them an optimal strategy. Observe what they discover.

## 12.2 Why ROOST should be the first digital candidate

ROOST cannot be adequately tested with static paper because the signature mechanic is the movement of an emergent flock. It requires a digital simulation. The first slice should be 1v1 with 48 boids, two Lure/Scare tokens per player only if the six-rule design is not yet readable? No: the primary test should preserve three tokens per player. Use one fixed map, one nest layout, three tokens per player, 12 rounds, and a fixed deterministic physics seed. No login, ranked ladder, persistent profile, monetization, team mode, or extra token types.

The prototype must have instrumentation:

- Capture flock centroid, heading distribution, fragment count, local density, and total active boids each frame or fixed timestep.
- Record each player's placements, commit time, and reveal order.
- Record force-vector contributions and cumulative effects by token.
- Record banked boids and attrition by round.
- Save a deterministic replay package sufficient to reproduce every round.
- Allow a user to pause and inspect a selected moment in the six-second resolution.

## 12.3 Shared kill criteria

| Test | Question | Proposed gate | Interpretation |
|---|---|---:|---|
| Loss sentence | Can a loser name a specific decision they would change? | At least 4 of 5 first-time losers | Fail means attribution is weak or outcomes are opaque |
| Unprompted rematch | Do both players choose a rematch without being pressured? | Above 50% initially proposed | Measure by actual choice, not stated intention |
| Readability | Can new players predict a plausible outcome after five rounds? | Clear trend above chance and improving with practice | ROOST requires this especially strongly |
| Dominant strategy | Does a single placement/bidding pattern overwhelm alternatives? | No strategy should dominate across opponents and starts | Test human and bot populations |
| Spectator comprehension | Can a non-player explain who outplayed whom after a 30-second clip? | Correctly identify key reveal and consequence without tutorial | If not, improve display and causal explanation |
| Comeback viability | When trailing materially at halfway, can a skillful player still identify a credible path? | Track actual win rate by deficit bucket | Avoid universal thresholds; estimate from data |
| First action | Can a novice take a meaningful first action quickly? | Under 30 seconds is a proposed TOLL target | Do not sacrifice clarity to force speed |
| Match duration | Is the session complete without fatigue? | Measure actual median and distribution | Do not hard-code a 10–16-minute target before tests |

## 12.4 Staged roadmap

**Stage 0: Formalize the rules.** Resolve all open questions in Sections 8 and 9. Write the exact state transition rules and examples. A test is not valid if two people interpret the rules differently.

**Stage 1: TOLL paper prototype.** Run multiple 1v1 paper matches; track every chip, node, score, tie, and access change. Test Model A and Model B as separate prototypes.

**Stage 2: ROOST simulation lab.** Build flock-only simulation and parameter dashboard. Run bot/self-play sweeps to find readable parameter bands; run visualized human sessions before adding multiplayer infrastructure.

**Stage 3: Controlled human tests.** Invite small mixed-skill groups. Record screen and event logs with consent. Conduct short post-match interviews. Ask what they thought would happen, why it happened, and what they would change.

**Stage 4: Online 1v1 vertical slice.** Once the core loop passes readability and rematch gates, implement authoritative match rooms, hidden submissions, deterministic server resolution, disconnect rules, and replay.

**Stage 5: Community and modes.** Add private lobbies, spectator, rematch, rating, and only then FFA or teams. Each mode should be independently tested because increasing the number of participants changes incentives and information density.

**Stage 6: Production readiness.** Add accounts, moderation, retention controls, anti-cheat, analytics, accessibility, deployment automation, privacy and safety policies, and live operations only after a stable prototype exists.

---

# 13. Technical architecture for a genuine competitive browser game

## 13.1 Core architecture principle

For a competitive game, the client should send player intent; the server should own authoritative state. If the client determines the official result, modified clients can change their own score, resources, placements, or action outcomes. The Frontier Pact prototype is a local simulation and should not be mistaken for this production architecture.

## 13.2 TOLL server flow

1. Server creates match and publishes initial map, player identities, purse totals, round number, and legal junction sets.
2. Client submits an allocation. Server validates purse, node access, maximum number of contested junctions, and nonnegative integer bids.
3. Server stores the allocation privately. Other players cannot query or infer the submitted values before lock.
4. At deadline, server marks missing players according to a published rule (e.g. all-zero pass, previous distribution, or automatic forfeit). The rule must be identical for all players.
5. Server reveals all allocations simultaneously.
6. Server resolves junction winners and ties under deterministic rules, spends all bids, updates purses, ownership, scores/jackpots, access, and history.
7. Server writes an immutable round event and makes it available to clients and spectators after reveal.

A client should never be able to alter another player's bid or reveal private submissions early. The reveal should be a server event, not just a UI effect.

## 13.3 ROOST server flow

1. Server seeds or constructs the initial flock, nests, map boundaries, and physics constants.
2. Each player submits three legal token placements. These remain hidden to other players until lock.
3. At deadline, server reveals placements and records them with a round ID.
4. Server applies the fixed-step simulation using versioned physics constants and deterministic math.
5. Server checks nest entry, simultaneous bank events, and attrition using exact tie and ordering rules.
6. Server publishes snapshots and a complete event log/replay seed.
7. Every client renders the server-authored result. The client may interpolate animation, but must not become the source of truth.

The simulation can be deterministic with the same code and state, but floating-point variation across browsers/CPUs is a practical risk if the client attempts to reproduce it independently. A server-resolved authoritative replay is safer. A compact event log can be used for client-side rendering.

## 13.4 Matchmaking, rating, and team modes

OpenSkill or a related uncertainty-aware rating system is a candidate for rating. Standard Elo may be acceptable for 1v1 early, but FFA with 3–8 players and 2v2 requires a rating model that handles multiple opponents and teams. The system must not punish players for joining unfamiliar formats or make a new user face only veterans. Newcomer protection, placement uncertainty, and side assignment should be tested.

## 13.5 Anti-cheat, reconnect, and abuse

- Server validates every placement/bid and legal resource spend.
- Submission windows cannot be changed by a client clock.
- Player state must not trust client-supplied score or physics outcomes.
- Reconnect should restore the current phase and only reveal information that was legitimately available before disconnect.
- Disconnect/timeout rules should not allow a player to observe opponent commitments while rejoining.
- Spectator clients should receive hidden commitment information only after the reveal.
- Moderation needs reporting, blocking, privacy controls, rate limits, and a plan for griefing, collusion, and account abuse.
- Replay data can support dispute resolution, cheating investigation, and balance analysis.

The 2026 anti-cheat research snapshot accessed through Acumen included a GamesIndustry report describing an industry survey where many studios had anti-cheat measures or planned further investment. Those figures are industry context, not direct evidence about the expected cheating rate in this game. A small early beta may face a different risk profile than a ranked public service.

## 13.6 Testing pipeline

- Unit tests for all state transitions, bids, score, attrition, and tie resolution.
- Golden tests: given a seed and a command sequence, replay produces a known state hash.
- Simulation tests: thousands of bot matches under different parameter combinations.
- Property tests: total boids always reconcile; chips never become negative; no illegal junction is bid on; scores only change according to a rule.
- Network tests: delayed packets, duplicated packets, dropped packets, reconnects, and late submissions.
- Visual tests: map readability, token contrast, nest boundaries, flock density, and replay comprehension.
- Human playtests: observations and interviews, not only survey scores.

---

# 14. Competitive fairness, anti-snowball, retention, and player welfare

## 14.1 The scoreboard is not the power meter

A healthy system can allow a player to build an earned lead without letting that lead automatically purchase more ways to win. ROOST separates banked boids from action capacity. TOLL separates toll score from chips. Frontier Pact currently couples connected territory with income and troop growth, so that prototype's economic curve is a specific snowball risk to measure.

## 14.2 No unearned comeback bonus

Comebacks should arise through agency: opportunity cost, finite resources, attention limits, changing objectives, and opponents' mistakes. A trailing player should not automatically receive more tokens or a hidden multiplier. Conversely, a game should not make a lead impossible to recover from. The test is whether an informed human can identify a credible path, not whether every match ends close.

## 14.3 Near-loss design without gambling mechanics

A post-match screen can reveal a narrow, genuine counterfactual: “You placed the third Scare at cell C4; placing it at C5 would have banked two more boids,” or “You bid six on Bridge, leaving the south node open.” Only show such statements if the simulation can prove them by replaying the actual match with one changed decision. Do not tell players a different action would have won unless the counterfactual was actually recomputed.

## 14.4 Social rivalry without social coercion

- Rematch should be one click, but never forced.
- Private lobbies should be available for friends and structured tests.
- Chat should be optional; the reveal, event log, and visible move history should carry the main social narrative.
- Add block/report/mute and a clear code of conduct before open public matchmaking.
- Do not make offline defense obligations part of the initial design.
- Do not monetize competitive strength.

## 14.5 Stop cues and healthy return behavior

The goal is players willingly returning because the next strategic question is interesting. A completed match is a natural stopping point. Daily seeds and seasons can create shared moments, but should not punish a user for missing a day or imply that a streak must be maintained.

---

# 15. Map art and the NYX-04 geography atlas

## 15.1 Purpose and scope

NYX-04 is a standalone planetary-surface art study. It was developed in response to a request for larger, more detailed alien terrain maps with coherent texture, proper rivers, islands, and terrain features that could later support gameplay. It is not currently wired into the Frontier Pact game and does not contain playable resources, movement, spawn zones, or objective logic.

## 15.2 Two regions

**A / The Shattered Crown:** volcanic archipelago in a deep ocean basin. The map includes a central landmass, satellite islands and islets, shelves and lagoons, reef/atoll contours, volcanic ridges, caldera detail, lava scars, coastal shallows, forests, uplands, mineral/rock terrain, and small inland water features.

**B / The Vesper Continent:** large continental area with coastal gulfs and straits, inland seas and lakes, broad mountain ranges, branching watersheds, forests, plains, mineral fields, canyon networks, mesas, salt flats, marsh fringes, and eroded terrain details.

## 15.3 Render implementation

- Updated canvas output: 2,880 × 1,920 pixels per region.
- Working terrain grid: 720 × 480, enlarged with image smoothing disabled for crisp raster texture.
- Previous iteration: 2,400 × 1,600 output using 600 × 400 working grid.
- Terrain fields include warp, macro, detail, climate, mineral, and grain.
- `grainField` was corrected to store the sampled grain field rather than assigning itself, improving the intended fine-grain texture layer.
- Ocean coloring uses bathymetric distance from land: lagoon, shallow shelf, blue water, deep water, and abyss.
- River channels are generated from a flow-accumulation receiver graph and rendered as tapered blue-green waterways with a pale shallow-water edge, rather than dark outlined paths.
- Forest and mountain details are biome-aware rather than scattered indiscriminately.
- The feature renderer adds caldera rims and lava scars to the archipelago; reefs and atoll rings in the water; canyons, salt-basin terraces, mesas, marsh details, and salt-crust flecks to the continent.

## 15.4 Verification status

The updated JavaScript passed `node --check`. A mock-canvas runtime test generated both maps at 2,880 × 1,920 in approximately 39.6 seconds. The deployed preview and sample text fragments returned HTTP 200. The latest deployment is READY.

However, a real screenshot-based browser visual inspection was not completed. A TinyFish browser run could not start because the associated wallet balance was zero. A mock canvas test checks that code executes but does not verify that the rendered image looks correct. Therefore visual perfection is not claimed. The next QA step should be a real browser render and visual review of both maps at full resolution.

## 15.5 If the atlas later becomes gameplay terrain

It needs a second design layer: resource distribution, chokepoints, spawn balance, travel distances, line-of-sight, objective placement, navigable rivers, passable mountain passes, terrain modifiers, and a fairness evaluation. Artistic complexity alone does not produce competitive fairness. The generator should output both a visual raster and a structured geography/terrain mask with named gameplay features.


## 15.6 VORAVA world and map playability bible

The new [VORAVA World, Atlas, and Map Playability Bible](../docs/VORAVA_WORLD_AND_MAP_PLAYABILITY_BIBLE.md) formalizes the planet's geography, the four historical eras, and the reason each region merits a distinct atlas identity. It builds on the NYX-04 art study without implying that the art study is a playable ruleset.

It preserves the two existing NYX-04 macro-region studies:

- **The Shattered Crown:** the fractured volcanic archipelago, with satellite islands, lagoons, reefs, shelves, volcanic ridges, and the surrounding deep-ocean basin.
- **The Vesper Continent:** the large continental landmass, with gulfs, inland waters, mountain systems, branching watersheds, forests, plains, basins, canyons, marsh fringes, and mineral uplands.

It elevates the fourteen current biome concepts into individually named proposed map identities:

| Biome region | Proposed map identity | Distinct strategic question |
|---|---|---|
| Glasswater Shelf | The Pale Census | How should players compare shallow-water routes and crossings? |
| Vesper Shoals | The Threaded Isles | Which island chain and crossing should be prioritized? |
| Siltwake Delta | The Divided Current | Which distributary or firm-ground approach offers the strongest route? |
| Deepwater Rift | The Blue Cut | How can a natural map edge create pressure without producing a single lane? |
| Mosswake Canopy | The Green Vault | How should players navigate forest corridors and stable landmarks? |
| Mirrorfen | The Still Mirror | How should players value isolated firm ground among pools and channels? |
| Reedglass Marsh | The Reedglass Reach | How can open wetlands remain navigable through vertical landmarks? |
| Windcut Steppe | The Long Wind | What does a clean open map reveal about the core game's balance? |
| Saltwind Basin | The Whitepan | How should players prioritize separated points of interest? |
| Redglass Barrens | The Rusted Index | How can resource and landmark decisions be separated from visual spectacle? |
| Emberfold Escarpment | The Copper Steps | How can terraces and corridors create choices without unclear height rules? |
| Basalt Spine | The Black Divide | How many passes are needed for a fair chokepoint map? |
| Bluefall Highlands | The Headwater Crown | How do highland basins and converging valleys shape routes? |
| Shardstone Uplands | The Broken Table | How can exposed plateaus and distinctive landmarks create a readable contest? |

The bible defines each map's story, reason for recognition, geographic composition, signature landmarks, proposed strategic role, art/audio language, playability risks, and competitive safeguards. It also separates macro-map identity from regional competitive-map scale; establishes fixed, documented Siltturn variants rather than hidden ranked randomness; and requires structured map data, mirrored/side-swapped fairness tests, route-diversity checks, zoom-scale reviews, grayscale/color-vision checks, and a design packet for every playable map.

**Important status distinction:** only The Shattered Crown and The Vesper Continent are existing NYX-04 visual/geography studies. The fourteen regional identities are proposals, not fourteen verified playable maps. Their movement, passability, height, visibility, resource, and route effects must be specified and tested against whichever core game engine is selected. ROOST, TOLL, and Frontier Pact remain separate concepts unless a deliberate later decision unifies them.

The companion references are now indexed in the repository's [research archive](README.md), alongside the [Theme Bible](../docs/VORAVA_THEME_BIBLE.md), [Cosmetic System](../docs/VORAVA_COSMETIC_SYSTEM.md), and [CSS tokens](../design/vorava-theme.css).

## 15.7 Six priority map specifications and research record

The first six proposed regional maps now have separate full design and playability documents in the [VORAVA Six-Map Design Library](../docs/maps/README.md):

1. [The Long Wind](../docs/maps/01_THE_LONG_WIND.md) — open-field benchmark, first competitive map, three broad approaches, and baseline strategic readability.
2. [The Threaded Isles](../docs/maps/02_THE_THREADED_ISLES.md) — island-chain crossings, access graph, route redundancy, and explicit water-traversal requirements.
3. [The Divided Current](../docs/maps/03_THE_DIVIDED_CURRENT.md) — branching distributaries, cross-links, rejoining routes, and a non-maze river graph.
4. [The Black Divide](../docs/maps/04_THE_BLACK_DIVIDE.md) — three mountain passes, controlled bottlenecks, lateral rotations, and anti-lockout tests.
5. [The Still Mirror](../docs/maps/05_THE_STILL_MIRROR.md) — groundwater-fed fen ecology, pools and hummocks, local route reading, and strict figure-ground clarity.
6. [The Copper Steps](../docs/maps/06_THE_COPPER_STEPS.md) — layered basalt terraces, three ascent routes, lateral bench movement, and explicit treatment of elevation rules.

The cross-map evidence and synthesis are recorded in [Map Design Research Foundations](../docs/maps/MAP_DESIGN_RESEARCH_FOUNDATIONS.md). Sources include Blizzard's official mapmaking workflow, Riot's map-geometry and map-diversity developer articles, research on RTS chokepoints and terrain decomposition, simulation-driven level balancing, Microsoft accessibility guidance, and government physical-geography sources.

The six map briefs specify a clear strategic job and distinguish the different topology of each map. They also keep three candidate game systems separate: ROOST arena geometry, TOLL route graphs, and Frontier Pact-style territorial/supply graphs. No map document claims a gameplay effect is already implemented merely because it appears in the proposal.

**Status:** six full proposed design documents created; no map has yet been greyboxed, playtested, balance-approved, or promoted to ranked content.

---

# 16. Vercel deployment and implementation ledger

## 16.1 Project

- Project: `competitive-game-research`
- Project ID: `prj_tcXH3QLzBHb7vtqHUcQyXGvyyD9M`
- Team ID: `team_0mCzmoJtZ2LnyUVfkWYkorOQ`

## 16.2 Known READY deployments

| Artifact | Deployment ID | URL | Observed state | Notes |
|---|---|---|---|---|
| Frontier Pact production | `dpl_4iER19HSPVYm3ZzXzvkVedz1Kdgy` | https://competitive-game-research-9zi60e4f5-elliott17.vercel.app | READY | Local AI prototype; one HTML source file |
| Frontier Pact staging | `dpl_GduKpvHo5f7nxujRrnbqGuvvs8yG` | https://competitive-game-research-65k4l6qar-elliott17.vercel.app | READY | Staging version of same prototype |
| NYX-04 current preview | `dpl_37jmYD5BdrNX5EfX76yVFK4qW7MZ` | https://competitive-game-research-3lr0i97xx-elliott17.vercel.app | READY | Latest updated map atlas; 32 text fragments |
| NYX-04 earlier staging | `dpl_677K4u3EGLqV81osn6gDwBERWyFY` | https://competitive-game-research-i6cqw2s6w-elliott17.vercel.app | READY | Previous map atlas iteration |

Additional earlier atlas and path-probe deployments existed in the project's history. The four rows above capture the current playable prototype and relevant map iterations.

## 16.3 Atlas deployment mechanism

The latest NYX-04 page uses a small root loader that downloads 32 text fragments from `/parts/00.txt` through `/parts/31.txt`, joins their bytes, decodes UTF-8, validates key source markers, and writes the reconstructed page. The root page and sampled fragments 00, 16, and 31 were verified HTTP 200. The source map code is therefore deployed as an asset bundle rather than as one large inline deployment file.

## 16.4 Implementation boundaries

The Frontier Pact game and NYX atlas are separate deployments/artifacts. The first is a local simulation with UI and AI. The second is a procedural art generator. Neither is the ROOST or TOLL game. No verified ROOST/TOLL deployment is present in this ledger.

---

# 17. Research claims ledger and unresolved questions

## 17.1 Claims and confidence

| Claim | Status | Correct interpretation |
|---|---|---|
| Local boid rules can yield collective flock movement | Supported by Reynolds 1987 and later modeling research | Supports the ROOST simulation premise, not game fun or balance |
| People can influence large simulated/robotic swarms through high-level controls | Supported by Becker et al. 2014 and other human-swarm work | Supports feasibility of attraction/repulsion control, not ROOST's specific competitive loop |
| A real-time swarm-vs-swarm game benchmark exists | Supported by Meyer et al. 2022 | Narrows any originality claim; ROOST differentiates by neutral shared flock plus sealed tokens/nests/attrition |
| Simultaneous-turn planning enables prediction rather than pure reaction | Supported by Frozen Synapse developer testimony | A design precedent, not a guarantee that every simultaneous game is deep |
| Yomi depth benefits from viable counters | Supported by Sirlin's game-design theory | A design framework, not a scientific formula for all genres |
| Near-misses motivate rematches | Not established for healthy strategy games | Gambling research is mixed and ethically sensitive; use actionable counterfactuals, not manipulative near-miss effects |
| Poki reaches 100M MAU | Poki-reported platform metric in 2026 | Not a global browser game audience count |
| 37% of web gamers play multiple times daily | Poki/Atomik survey, US/UK sample | Descriptive result for surveyed weekly web gamers, not all players worldwide |
| Browser market is $19.28B in 2026 | Unverified legacy claim in original report | Do not use in investor/pitch claims until exact scope and source are confirmed |
| FRACTURE/ROOST/TOLL will be viral | Unknown | No market or psychological study can promise a breakout outcome |
| Frontier Pact is online human multiplayer | False for inspected deployment | Current deployed version is a local client-side simulation against AI |
| NYX-04 renders correctly in a real browser at all sizes | Not visually verified | Mock runtime and HTTP deployment checks passed; screenshot QA remains |

## 17.2 Open design decisions: ROOST

1. Exact force formula, radius, falloff, stacking rule, and cap.
2. Whether tokens affect acceleration, velocity, or a target density field.
3. How cohesion competes with token influence.
4. Fixed timestep and deterministic numerical model.
5. Legal placement coordinates and map boundaries.
6. Token duration and removal timing.
7. Banking detection and simultaneous nest entry rules.
8. Attrition selection and timing.
9. Initial flock distribution, starting velocities, and seed generation.
10. Whether flock state is public in full or whether there are any local visibility limits.
11. How 3–8 player nests are arranged and how the map scales.
12. Whether the 20-boid win threshold is appropriate given 48 initial boids and 2 attrition per round.

## 17.3 Open design decisions: TOLL

1. One-time prize or recurring toll income.
2. Permanent ownership or re-bidding every round.
3. Exactly how a player defends or loses a held junction.
4. Whether the three-target cap includes new claims and defense.
5. Zero-bid behavior.
6. Tie/jackpot growth formula and ownership after the jackpot is won.
7. Access calculation timing after a node changes hands.
8. How home-node access works when the player loses every held junction.
9. Whether final-round doubling affects all active nodes, only unclaimed nodes, or recurring payouts.
10. Whether the 8-player mode can produce enough meaningful nodes with only 14 junctions.
11. Shared purse resolution in 2v2.
12. How FFA placement points and kingmaking are scored.

## 17.4 Open implementation decisions

1. Which concept, if either, becomes the primary game.
2. Whether the old Frontier Pact prototype remains a separate branch or is archived.
3. Which platform will host authoritative match state.
4. Whether real-time resolution is required for ROOST or if clients may simply animate server-computed rounds.
5. What accounts/profile features are essential for an MVP.
6. Which rating model fits FFA and team play.
7. Which moderation and anti-cheat scope is appropriate for a private alpha.
8. Whether NYX-04 maps are merely art reference or a future source for structured map data.

---

# 18. Full prototype test plans and kill criteria

**Round-three research and operational companions:**
- [Core Gameplay Research](CORE_GAMEPLAY_RESEARCH.md) — experimental and practitioner evidence on TOLL's all-pay economy, Colonel Blotto allocation, ROOST's swarm-control abstraction, decision time, yomi, WEGO precedents, and playtesting methodology.
- [ROOST/TOLL Prioritized Playtest Plan](ROOST_TOLL_PLAYTEST_PLAN.md) — the staged P0–P3 falsification schedule, rules-repair gates, TOLL paper-prototype instruments, ROOST physics sweep and readability tests, session-fit gates, scale-up order, recruitment plan, and go/no-go decisions.

## 18.1 TOLL paper test sheet

For each round, record:

- Starting purse for every player.
- Income credited and timing.
- Legal junctions at lock time.
- Each player's allocation by junction.
- Total chips spent, including losing bids.
- Junction winners and ties.
- Jackpot balance before and after each tie.
- Score before and after.
- Ownership and access changes.
- End-of-round purse and legal access set.

Run multiple types of players: novice value-seeker, cautious hoarder, aggressive concentrator, spreader, and opponent-pattern reader. These are archetypes to observe, not character classes. If one archetype wins most matches regardless of opponent, the rules are too exploitable or insufficiently differentiated.

**TOLL kill criteria:**

- If players describe each round as unrelated auctions, adjacency/access is not creating meaningful spatial stakes.
- If hoarding is dominant, adjust income/carryover/ending conditions, not arbitrary rubber-band bonuses.
- If players cannot explain why an opponent's bid was credible, the cost/signal model is not working.
- If one node's jackpot becomes the only rational target, node values and tie rules are not balanced.
- If all-pay losses leave a player with no meaningful action too early, spending and income parameters are too harsh.

## 18.2 ROOST physics lab

Implement one field with 48 boids, two nests, and exactly three tokens per player. The first objective is not art polish; it is stable, repeatable behavior.

Required debug views:

- Boid heading arrows and current velocity vectors.
- Neighbor/perception radius overlay.
- Separation, alignment, and cohesion vectors.
- Lure and Scare influence circles/heat maps.
- Per-token contribution vector.
- Flock centroid, density, number of fragments, and heading coherence.
- Nest-entry and attrition markers.
- Pause, single-step, and replay scrubber.

Sweep parameter sets systematically. For every set, run hundreds or thousands of seeded simulations with the same initial distribution and token configurations. Record how often splits happen, how often the flock rejoins, how often it becomes too dispersed, how often a token near a nest results in banking, and how predictable movement is to human observers.

**ROOST kill criteria:**

- If players cannot predict a plausible outcome after five practice rounds, reduce complexity or adjust the boid weights and force model.
- If one token placement dominates every opponent style, change geometry or influence falloff.
- If resolution feels like a slot machine because players cannot reconstruct movement, reduce interacting forces, increase visibility, and make causal effects traceable.
- If splitting is either impossible or too easy, rebalance cohesion and force strengths.
- If FFA creates unreadable token piles, reduce token density or change the number of active participants.

## 18.3 Human playtest protocol

- Recruit a mix of total novices and strategy-game players.
- Explain the one-sentence objective; do not teach advanced strategies.
- Observe the first action time, wrong assumptions, pauses, and attempts to interpret the board.
- Ask players to state what they expect before reveal.
- After reveal, ask what surprised them and why.
- After a loss, ask what one decision they would change.
- Offer a rematch without pressure; record the actual choice.
- Show a short clip to someone who did not play; ask them to identify the winner and decisive action.
- Do not rely solely on post-match satisfaction ratings. Combine observation, event logs, interviews, and behavioral metrics.

## 18.4 Quantitative balance suite

- Win rates by starting seat/map side.
- Win rates by strategy archetype.
- Distribution of lead size by round.
- Share of games with a likely-decided state in the first quarter.
- Rematch rate after wins and after losses.
- Frequency of all-in, bluff, deny, and spread behaviors.
- TOLL purse exhaustion rate and number of rounds with no legal meaningful bid.
- ROOST split frequency, fragment survival, banking efficiency, and flock coherence.
- FFA concentration of final score and frequency of kingmaking.
- Map/seed fairness; use side-swapped and mirrored tests where applicable.

---



## 18.5 TOLL paper-prototype simulation: corrected automated P0 pass (13 November 2026)

**Evidence status:** deterministic bot tournament, not a human paper session. The verified results and evidence boundary are summarized in [Prototype Lab Results](PROTOTYPE_LAB_RESULTS.md). The earlier ZIP link is stale; [bundle preservation status](bundles/README.md) records that the complete archive and runnable source have not been restored as ordinary repository files. The [prototype index](prototypes/README.md) lists the available code and summaries.

The corrected harness ran **2,000 matches**, 1,000 under each of the two distinct rules interpretations in section 11.3. Five archetypes (hoarder, aggressor, spreader, pattern-reader, randomized) were paired across all 25 combinations, with 40 seeds per pairing per model. Each player began with 12 chips, received +4 income before rounds 2–12, could bid positively on at most three junctions, and paid every bid regardless of outcome. The symmetric board had seven junctions valued 1, 1, 3, 2, 2, 1, 1.

| P0 measure | Model A: permanent one-time acquisition | Model B: recurring re-contestable control |
|---|---:|---:|
| Matches with a 3+ round dead-player streak | 0/1,000 | 0/1,000 |
| Aggregate chips spent / score paid | 2.009:1 | 1.303:1 |
| Player-rounds spending ≤20% of starting purse | 33.8% | 23.7% |
| Player-rounds spending ≥50% of starting purse | 21.8% | 25.1% |
| First meaningful action under 30 seconds | Not measured | Not measured |
| Three rounds without a rules dispute | Not measured | Not measured |
| Mean match length | 3.090 rounds | 5.619 rounds |
| Full-board exhaustion before round 12 | 100% | 0% |
| Player-rounds with no legal targets | 12 | 0 |
| Aggressor archetype win share | 63.0% | 79.25% |

The "dead player" proxy is purse below two chips plus no meaningful one-chip target under a previous-opponent-bid heuristic. The heuristic now uses the opponent's **previous revealed round**, rather than its current hidden allocation. It is not a human-agency measure. The low-spend and high-spend thresholds reveal both spending tails but do not constitute a formal statistical test of bimodality.

**Model A diagnosis:** every match captures all seven nodes, ending after 3.09 rounds on average. The current objective supply cannot support the proposed 12-round loop. Its spend/prize ratio sits within the 2–5× single-prize all-pay lab reference, but the depleted board structure is a hard failure.

**Model B diagnosis:** recurring control avoids permanent board depletion, but the aggressive archetype wins 79.25% of appearances, above the provisional 70% dominance warning. Its 1.303:1 spend/score ratio is not directly comparable with a single-prize all-pay contest because the model pays recurring score.

**P0 disposition: no-go on both current TOLL configurations.** Keep the models separate. Rework Model A's objective supply or end structure. For Model B, revise recurring score and/or define a holding cost, then rerun the same tournament. First-action time and rules comprehension still require first-time human participants.

## 18.6 ROOST physics lab: preliminary split band, no validated gameplay band (13 November 2026)

**Evidence status:** deterministic software prototype and bot diagnostics, not human prediction testing or a production renderer. The currently available method summary and limitations are in [Prototype Lab Results](PROTOTYPE_LAB_RESULTS.md); see the [report index](reports/README.md) for the missing standalone-report status.

The provisional baseline used 48 boids in a 400 × 240 arena, fixed 0.1-second timestep, six-second reveal, neighbor radius 34, Gaussian token influence radius 105, separation weight 1.25, alignment weight 0.45, Lure acceleration 7, two nests, two-boid attrition per round, a 12-round cap, and a 20-bank win condition. The sweep crossed five cohesion values (1.80, 1.45, 1.10, 0.85, 0.60), three Scare strengths (5, 8, 11), and five stack exponents (0.78, 0.80, 0.82, 0.84, 0.86): **75 parameter cells**.

The first screen identified **14/75 preliminary split/stability candidates**, using six seeds per cohesion/Scare pair and six one-reveal stack-versus-spread trials per full parameter cell. These are low-sample screening candidates, not a validated physics or gameplay band. Stricter checks found:

- **0/75** cells passed the 24-token hotspot marker-overlap proxy. Distributed-sector placement had 0–8.3% marker overlap; all-token hotspot placement had 75.0–95.8%.
- **0/450** one-reveal stack-versus-spread trials banked any boids.
- The representative full-match configuration (cohesion 1.10, Scare 8, stack exponent 0.82) was run for eight seeds. Only one match banked any boids (eight); none reached the 20-bank win condition. Seven matches were 12-round no-score ties.
- Three selected high-cohesion candidates received eight side-swapped full matches each (**24 matches**). All 24 were no-score ties with no banking. This is an **inconclusive objective deadlock**, not evidence that stack and spread are balanced.
- **5/5** deterministic replay checks reproduced identical hashes. All **8/8** representative full-match ledgers conserved the initial 48 boids.
- The ahead-of-heading Lure beat a centered Lure in **90/90 trials**, by 50.73 world units of centroid displacement on average. Active opposing counter-placement was not included, so this is not proof of a dominant exploit.

The corrected code fixes an origin-attraction bug affecting boids with no neighbors, checks nest entry along every movement step during the reveal, accumulates conservation checks across match rounds, and improves the candidate follow-up's handling of no-decision outcomes. Eight unit tests pass and the Python files compile.

**P0 disposition: no-go for human PvP.** Keep ROOST as a physics research baseline. Make objective banking happen reliably during an ordinary reveal, add active counter-Lure/Scare policies, test cluster rendering at actual UI zoom levels, and extend seeded full-match checks before recruiting human predictors.

## 18.7 Comparative decision after the corrected labs

The current evidence does not select either concept. TOLL's two models fail for different reasons: Model A exhausts its board, while Model B is dominated by aggressive bidding in the tested bot population. ROOST shows deterministic, tunable flock dynamics but no demonstrated objective-delivery loop: all one-reveal trials scored zero, and targeted full matches deadlocked.

These are engineering screens, not proof of fun, human balance, or retention. Keep ROOST and TOLL separate. The next valid comparison requires corrected TOLL rules, a ROOST objective-delivery/counterplay pass, and then moderated first-time human sessions using the existing comprehension, prediction, loss-sentence, and rematch instruments.


# 19. Master bibliography and source index

The bibliography below prioritizes primary, academic, developer, or official sources. Several source titles in the original documents were summarized without a stable URL; where the original text supplied a stable DOI or URL, it is reproduced. The source list distinguishes foundational references from practitioner interpretation and dated market reporting.

**[R1]** Ryan, R. M., Rigby, S. C., & Przybylski, A. K. (2006). “The Motivational Pull of Video Games: A Self-Determination Theory Approach.” *Motivation and Emotion*, 30, 344–360. DOI: https://doi.org/10.1007/s11031-006-9051-8.

**[R2]** Sweetser, P., & Wyeth, P. (2005). “GameFlow: A Model for Evaluating Player Enjoyment in Games.” *Computers in Entertainment*, 3(3). DOI: https://doi.org/10.1145/1077246.1077253.

**[R3]** Poki / Atomik Research (2026). *The 2026 State of Web Gaming*. Survey of 2,000 US/UK web gamers and 400 US/UK developers, fieldwork May 11–19, 2026. Announcement and methodology: https://poki.com/blog/web-gaming-report-announcement-2026.

**[R4]** Reynolds, C. W. (1987). “Flocks, Herds, and Schools: A Distributed Behavioral Model.” *ACM SIGGRAPH Computer Graphics*, 21(4), 25–34. DOI: https://doi.org/10.1145/37402.37406. Author's boids page: https://www.red3d.com/cwr/boids/index.html.

**[R5]** Herbert-Read, J. E. (2016). “Understanding How Animal Groups Achieve Coordinated Movement.” *Journal of Experimental Biology*, 219(19), 2971–2983. DOI: https://doi.org/10.1242/jeb.129411. https://pmc.ncbi.nlm.nih.gov/articles/PMC5091654/.

**[R6]** Bajec, I. L., Mraz, M., & Zimic, N. (2007). “The Computational Beauty of Flocking: Boids Revisited.” DOI: https://doi.org/10.1080/13873950600883485.

**[R7]** Becker, A., Ertel, C., & McLurkin, J. (2014). “Crowdsourcing Swarm Manipulation Experiments: A Massive Online User Study with Large Swarms of Simple Robots.” arXiv:1402.3653. https://arxiv.org/abs/1402.3653.

**[R8]** Kolling, A., Sycara, K. P., Nunnally, S., & Lewis, M. (2013). “Human Swarm Interaction: An Experimental Study of Two Types of Interaction with Foraging Swarms.” *Journal of Human-Robot Interaction*, 2(2). DOI: https://doi.org/10.5898/jhri.2.2.kolling.

**[R9]** Meyer, J., Pinosky, A., Trzpit, T., Colgate, E., & Murphey, T. D. (2022). “A Game Benchmark for Real-Time Human-Swarm Control.” arXiv:2210.15852. https://arxiv.org/abs/2210.15852.

**[R10]** Polson, J. (2012). “Road to the IGF: Mode 7 Games' Frozen Synapse.” *Game Developer*, January 25, 2012. https://www.gamedeveloper.com/design/road-to-the-igf-mode-7-games-i-frozen-synapse-i-.

**[R11]** Taylor, P. (2012). “Postmortem: Mode 7 Games' Frozen Synapse.” *Game Developer*, January 25, 2012. https://www.gamedeveloper.com/audio/postmortem-mode-7-games-i-frozen-synapse-i-.

**[R12]** Sirlin, D. (2014). “Balancing Multiplayer Games, Part 2: Viable Options.” https://www.sirlin.net/articles/balancing-multiplayer-games-part-2-viable-options. See also “Spies of the Mind”: https://www.sirlin.net/ptw-book/7-spies-of-the-mind.

**[R13]** Barton, K. R., Yazdani, Y., Ayer, N., Kalvapalle, S., & Brown, S. (2017). “The Effect of Losses Disguised as Wins and Near Misses in Electronic Gaming Machines: A Systematic Review.” DOI: https://doi.org/10.1007/s10899-017-9688-0.

**[R14]** Wu, Y., van Dijk, E., Li, H., Aitken, M., & Clark, L. (2017). “On the Counterfactual Nature of Gambling Near-misses: An Experimental Study.” https://pmc.ncbi.nlm.nih.gov/articles/PMC5638081/. See also Pisklak, J. M., Yong, J. J. H., & Spetch, M. L. (2019), “The Near-Miss Effect in Slot Machines: A Review and Experimental Analysis Over Half a Century Later.” DOI: https://doi.org/10.1007/s10899-019-09891-8.

**[R15]** Garimidi, P., Neuder, M., & Roughgarden, T. (2025). “Tullock Contests in the Wild: Applications in Blockchains.” *ACM SIGecom Exchanges*, 23(1), 24–34. https://www.sigecom.org/exchanges/volume_23/1/GARIMIDI.pdf.

**[R16]** Klumpp, T., Konrad, K. A., & Solomon, A. (2019). “The Dynamics of Majoritarian Blotto Games.” https://adam-solomon.com/BlottoPaper.pdf.

**[R17]** Klimmt, C., Schmid, H., & Orthmann, J. (2009). “Exploring the Enjoyment of Playing Browser Games.” *CyberPsychology & Behavior*, 12, 231–234. DOI: https://doi.org/10.1089/cpb.2008.0128.

**[R18]** Tamborini, R., Bowman, N. D., Eden, A., Grizzard, M., & Organ, A. (2010). “Defining Media Enjoyment as the Satisfaction of Intrinsic Needs.” *Journal of Communication*, 60, 758–777. DOI: https://doi.org/10.1111/j.1460-2466.2010.01513.x.

**[R19]** Peng, W., Lin, J. T., Pfeiffer, K. A., & Winn, B. M. (2012). “Need Satisfaction Supportive Game Features as Motivational Determinants.” *Media Psychology*, 15, 175–196. DOI: https://doi.org/10.1080/15213269.2012.673850.

**[R20]** Koster, R., & Wright, W. (2004). *A Theory of Fun for Game Design*. Paraglyph Press.

**[R21]** Schell, J. *The Art of Game Design: A Book of Lenses*. Morgan Kaufmann. The original deep-research appendix references Schell's GDC lecture and Playtesting 101.

**[R22]** Sweetser, P., Johnson, D. M., & Jay, K. (2020). “GameFlow 2020: 15 Years of a Model of Player Enjoyment.” DOI: https://doi.org/10.1145/3441000.3441048.

**[R23]** Poretski, L., & Tang, A. (2022). “Press A to Jump: Design Strategies for Video Game Learnability.” DOI: https://doi.org/10.1145/3491102.3517685.

**[R24]** Önal, E., & Bülbül, A. (2024). “A Constructive Approach to Strategy Game Map Generation.” *Entertainment Computing*, 52, 100886. DOI: https://doi.org/10.1016/j.entcom.2024.100886.

**[R25]** Wijkstra, M., Rogers, K., Mandryk, R. L., Veltkamp, R. C., & Frommel, J. (2024). “How To Tame a Toxic Player? A Systematic Literature Review on Intervention Systems for Toxic Behaviors in Online Video Games.” DOI: https://doi.org/10.1145/3677080.

**[R26]** Niknejad, S., Mildner, T., Zargham, N., Putze, S., & Malaka, R. (2024). “Level Up or Game Over: Exploring How Dark Patterns Shape Mobile Games.” DOI: https://doi.org/10.1145/3701571.3701604.

**[R27]** Park, H. E., & Yap, S. F. (2025). “When Game Design Backfires: Unintended Consequences on Psychological Needs.” DOI: https://doi.org/10.1080/0144929x.2025.2492699.

**[R28]** Jaidka, K., Ahuja, H., & Ng, L. H. X. (2024). “It Takes Two to Negotiate: Modeling Social Exchange in Online Multiplayer Games.” DOI: https://doi.org/10.1145/3637362.

**[R29]** Joshy, V. (2024). “OpenSkill: A Faster Asymmetric Multi-Team, Multiplayer Rating System.” *Journal of Open Source Software*, 9, 5901. DOI: https://doi.org/10.21105/joss.05901.

**[R30]** Liu, Y., Qi, Y., Zhang, J., Kou, C. K. L., & Chen, Q. (2023). “MMBench: The Match Making Benchmark.” DOI: https://doi.org/10.1145/3539597.3573023.

**[R31]** O'Neill, A., Zhu, A., Miroyan, M., Norouzi, N., & Gonzalez, J. E. (2026). “Cooperate to Compete: Strategic Coordination in Multi-Agent Conquest.” DOI: https://doi.org/10.18653/2026.emnlp-main.609.

**[R32]** Gambetta, G. “Client-Server Game Architecture” and “Client-Side Prediction and Server Reconciliation.” https://www.gabrielgambetta.com/client-server-game-architecture.html and https://www.gabrielgambetta.com/client-side-prediction-server-reconciliation.html.

**[R33]** Poki (2026). *The 2026 State of Web Gaming*, press announcement and survey methodology. https://poki.com/blog/web-gaming-report-announcement-2026.

**[R34]** The earlier deep research report references OpenFront Steam, documentation, tutorial, Hacker News, and GitHub sources; Territorial.io; Wordle; Suika Game; Agar.io; Slither.io; Among Us; Unity testing guidance; Testlio QA; and Game Developer's game-testing articles. These are reproduced in Appendix A as its original source index. Snapshot statistics from those sources should be rechecked before public marketing or investment claims.

---

# Appendix A. Full original Game Design Deep Research Report

The original 16-page research document is reproduced after this section, including all paragraphs and tables, to preserve the first research pass without rewriting it. Where the main report corrects or qualifies a claim, the qualification does not alter the historical appendix text.

# Appendix B. Full original Frontier Pact Research Blueprint

The original Frontier Pact blueprint follows verbatim. Its explicit caveats, evidence-strength ratings, design proposals, validation tables, and bibliography are preserved as written.

# Appendix C. Vercel implementation manifest

| Artifact | Status | Verified elements | Not verified / absent |
|---|---|---|---|
| Frontier Pact | READY production + staging | Local gameplay, map, economy, supply, AI, combat, modes UI | Online multiplayer, server authority, accounts, persistence, matchmaking |
| NYX-04 atlas | READY current preview | 2,880×1,920 output code, source chunks, JS syntax, mock runtime, HTTP 200 | Real browser screenshot QA, gameplay integration, resource balance |
| ROOST | Design only | Rules and proposed simulation parameters described in council report | No Vercel build or live multiplayer |
| TOLL | Design only | Rules and proposed bidding model described in council report | No Vercel build or live multiplayer |
| FRACTURE | Concept / research only | Six doctrine table and match/loop proposal in Appendix A | No Vercel build |

# Appendix D. ROOST/TOLL council-report coverage crosswalk

## D.1 What is and is not reproduced

The source for this appendix is the long ROOST council report, the long TOLL council report, and the model-council synthesis pasted into the conversation. The source text was supplied as a chat message, not as a separate attached file. The report body reorganizes that material into a single design dossier so that repeated claims are consolidated and contradictions are visible. This is a comprehensive integration, not a typographic verbatim transcript. The original accessible deep-research DOCX and Frontier Pact research blueprint are reproduced in Appendices A and B.

The supplied material is represented as follows:

| Original ROOST report topic | Where covered in this dossier | Distinctive details retained |
|---|---|---|
| 1.1 Depth from interaction, not rule count | Sections 4, 8, 10, 12 | Orthogonal rules, emergence, interactions, Go-like skill ladder |
| 1.2 Boids and scientific foundation | Sections 4.4–4.5, 8.10 | Reynolds, separation/alignment/cohesion, phase behavior, human-swarm studies and limits |
| 1.3 Simultaneous commitment / WEGO | Sections 4.6–4.7, 8.1–8.5 | Hidden plans, prediction, reveal, resolution clarity, Frozen Synapse |
| 1.4 Legible uncertainty | Sections 4.7, 8.9–8.10, 11–13 | Deterministic inputs, uncertainty horizon, explainable resolution |
| 1.5 Rematch motivation | Sections 4, 8.7, 12, 14, 18 | Learning hypothesis, loop cadence, opponent variety, diagnosis |
| 1.6 Anti-snowball | Sections 8.6, 10–14 | Score-power separation, scarcity, opportunity cost, bounded comeback paths |
| 1.7 Information warfare | Sections 8.7, 10, 13 | Ghost layer, scouting-by-history, information budget, spectator reveal |
| 1.8 Design constraints | Sections 10–14 | Six shared design laws and constraints |
| 2.1 Concept statement | Section 8.1 | Neutral flock steered by simultaneous hidden Lure/Scare placement |
| 2.2 Six core rules | Section 8.2 | 48 boids, three tokens, 30-second lock, six-second resolution, nests, attrition, end conditions |
| 2.3 Emergent behaviors | Section 8.3 | Split, momentum, concentration/diffusion, slingshot, collective phases |
| 2.4 Decision loops | Section 8.4 | Micro loop and 10–16-minute proposed macro loop |
| 2.5 Direct outthinking | Section 8.5 | Shared object, simultaneous intent, local cancellation and global opportunity-cost counters |
| 2.6 Counterplay | Sections 8.5, 11 | Force counter and attention/opportunity-cost counter; test for dominant placements |
| 2.7 Comebacks | Section 8.6 | No numeric catch-up, attrition, leader pressure, score separate from power |
| 2.8 Explainable losses | Section 8.7 | Permanent ghost layer, player fingerprints, turning-point replay, specific loss sentence |
| 2.9 Watchability | Sections 8.7, 10, 14, 18 | Flock as focal object, nests as legible objectives, reveal and split-and-steal clip beat |
| 2.10 Scientific-fun audit | Section 8.10 | Supported claims vs. unproven competitive hypotheses |
| 2.11 Rosa/Kai sample match | Section 8.11 | Twelve-round illustrative sequence, cancellation, split, defensive misread, final slingshot |
| 2.12 Modes | Section 8.8 | 1v1, FFA 3–8, future 2v2, private lobbies |
| 2.13 Technical notes | Section 8.9 and 13 | Deterministic state, server authority, bandwidth limits, fixed timestep, replay and anti-cheat corrections |
| 2.14 Differentiation | Sections 3, 10, 12 | Distinction from territorial capture, COFLUENCE, Pressure Wave and Contested Ground |
| 2.15 Prototype and kill criteria | Section 18 | Two-week slice, comprehension, split readability, rematch, spectator and dominant-strategy tests |
| 2.16 Honest risks | Sections 8.12, 11–13, 18 | Parameter sensitivity, analysis paralysis, FFA noise and readability |

| Original TOLL report topic | Where covered in this dossier | Distinctive details retained |
|---|---|---|
| 1.1 Loss attribution and perceived control | Sections 4, 9.6, 14, 18 | Loss sentence and ownership of decisions |
| 1.2 Opponent-reading vs. execution | Sections 4.6–4.7, 9.3–9.4 | Human tendencies as strategic content, not reaction speed |
| 1.3 Bluffing and commitment | Sections 9.3–9.5 | Costly bluff, zero bids, visible purse history, semi-bluff logic |
| 1.4 Losing well | Sections 9.6, 10, 14, 18 | Turning-point replay and concrete counterfactual |
| 1.5 Tension and release | Sections 4.2, 9.3, 12, 18 | Probing, midgame reads, jackpot escalation, final round |
| 1.6 Comebacks and agency | Sections 9.5, 11, 14 | Victory tax, three-front cap, jackpots, fixed income and score/power separation |
| 1.7 Seven design laws | Sections 10, 12, 14 | Attribution, secret commit, cost of victory, separate score/power, fair tension and spectator information |
| 2.1 Pitch | Section 9.1 | Poker-faced network allocation contest |
| 2.2 Complete rules | Section 9.2 | Seven/fourteen nodes, purse, income, cap, simultaneous flip, all-pay cost and final double value |
| 2.3 Decision loop | Section 9.3 | Read, allocate, flip |
| 2.4 Direct outthinking | Section 9.4 | Layered expectations, public signals and hidden current allocation |
| 2.5 Counterplay and comebacks | Section 9.5 | Victory tax, attention cap, jackpots, flat income, access advantage |
| 2.6 Losing well | Section 9.6 and 11 | Diagnostic turning point and numeric inconsistency audit |
| 2.7 Watchability | Sections 9.3, 10, 14 | Public flip, hole-camera analogy, annotated share card |
| 2.8 Sample match | Section 9.6 | Round-by-round Rosa/other-player strategic story and explicit invalid arithmetic |
| 2.9 Modes | Section 9.7 | Ranked/casual 1v1, 3–8 FFA, later 2v2, private lobbies and rematches |
| 2.10 Prototype and test plan | Section 18 | Paper-first test, loss sentence, rematch, yomi, bluff, spectator and comeback measures |

## D.2 Model-council conclusions retained

The synthesis report's points of agreement are represented in Section 10: secret simultaneous commitment, public reveal, deterministic/transparent resolution, permanent history, score-capability separation, and actionable loss diagnosis. Its central disagreement is preserved: ROOST puts some uncertainty in the physics of the shared swarm; TOLL puts it in human allocations. The recommendation to paper-test TOLL first while building a separate ROOST physics lab is retained in Section 12.

The synthesis's uniquely useful findings are also retained: Go-style skill-depth as learning different patterns under the same rules; honest counterfactual diagnosis after a close defeat; the need for spectator information that does not leak to players before commitment; and the warning that social alliance mechanics can create betrayal, coalition, and kingmaking problems.

## D.3 Source and numerical-status note

The council reports' sample matches are illustrative narratives, not logged outcomes from a simulator or a verified spreadsheet. The TOLL Round 1 purse arithmetic, the later four-node bid under a three-node cap, ROOST's Round 3 boid count, the attrition order, and the final-round scoring examples are flagged in Section 11. The scientific and practitioner sources underlying the proposals are itemized in Section 19. No unsupported claim of commercial novelty is treated as settled fact.

---

**End of master dossier.**