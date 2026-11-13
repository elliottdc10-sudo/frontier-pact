<PARSED TEXT FOR PAGE: 1 / 16>
Building the Next Big Web Strategy Game: Deep
Research Report
Prepared for: Elliott C — research phase for a unique online strategy game inspired by

OpenFront.io

Date: November 12, 2026

Scope: Psychology of fun and engagement, .io/strategy genre analysis, viral game case studies,

the 2026 web gaming market, quality and bug-prevention engineering, and a synthesized

concept proposal.




1. Executive Summary

The research converges on a clear picture. The web gaming market is in a genuine renaissance

— Poki grew from 10 million to over 100 million monthly active players between 2020 and

2026, and the browser games market is forecast at roughly $19.28 billion, reaching $28.44

billion by 2032 (MCV/DEVELOP). Meanwhile console and mobile growth has plateaued, and

gaming investment fell 55% in 2025 (Poki State of Web Gaming 2026). The single biggest

opportunity gap: no breakout hit since Wordle has combined synchronized social rituals

with deep strategy — daily puzzles own the "shared moment," .io games own "instant

multiplayer," and OpenFront.io owns "hundreds-of-players strategy," but nobody has fused all

three.


The psychology research is equally clear on what makes games compulsive in a healthy way:

satisfaction of autonomy, competence, and relatedness (Ryan, Rigby & Przybylski, 2006),

staying inside the flow channel where challenge matches skill (NIH scoping review of flow

research), teaching learnable patterns (Koster, Theory of Fun), and layering nested reward

loops at multiple time scales (Socratopia, "Just One More" loops).


The proposed concept — FRACTURE (working title) — is a 60–150 player, browser-native, real-

time territory strategy game where every player holds a hidden asymmetric win condition. It
<PARSED TEXT FOR PAGE: 2 / 16>
merges OpenFront's territorial core with Among Us-style social deduction, adds Wordle-style

synchronized daily world seeds and shareable recap cards, and is engineered to the quality

standards of professional game QA and authoritative-server netcode. Full concept in Section 8.




2. The Science of Fun and Engagement


2.1 Self-Determination Theory: the three needs every game must feed

The foundational peer-reviewed work on why games motivate is Ryan, Rigby, and Przybylski's

"The Motivational Pull of Video Games" (2006), across four studies. Perceived autonomy and

competence during play predicted enjoyment, preference, and well-being changes; in the

multiplayer study, autonomy, competence, and relatedness each independently predicted

enjoyment and future play (Motivation and Emotion, 2006). A follow-up study of puzzle games

found the direct retention mechanism: when a player's primary need was satisfied they

showed resilient behavior, and when frustrated "they quit easily and did not enjoy the game"

(SAGE Open, 2021).


Design translation: every session must let players choose their own path (autonomy), feel

their skill visibly improving (competence), and matter to other humans (relatedness). Strategy

games naturally deliver all three — but only if multiple viable strategies exist and social play is

real, not cosmetic.


2.2 Flow: the challenge–skill channel

Flow is a state of deep absorption that occurs when challenge and perceived skill are balanced;

a scoping review of flow research found meta-analytic support for challenge–skill balance,

clear goals, and clear feedback as flow conditions (PeerJ/PMC scoping review). The flow

channel sits between two failure states: too easy → boredom, too hard → anxiety, and it is a

moving target — challenge must rise as skill grows (Game Design wiki, Flow).


Two refinements matter for an online strategy game:
<PARSED TEXT FOR PAGE: 3 / 16>
    Tense and release. Schell recommends challenge that zig-zags within the flow channel

     rather than climbing steadily: tension spikes, then the player is rewarded with power

     before the next ramp (gdad.wiki, citing Schell). OpenFront's troop-regeneration system

     already embodies this — troops regen fastest around 42% of the troop ceiling, so the

     optimal rhythm is "strike near the peak, regrow, repeat" (OpenFront tutorial).

    Flow has a time limit. Continuous flow beyond 15–20 minutes is exhausting; players

     need lower-challenge recovery periods, and games benefit from "powerful/awesome"

     stretches where challenge sits just below skill so players feel mastery (gdad.wiki). A 2022

     fNIRS study confirmed that difficulty changes measurably alter players' flow state and

     that difficulty should be actively balanced during play (Taylor & Francis, 2022).


2.3 Koster's Theory of Fun: games are pattern-learning machines

Raph Koster's central argument: fun is the emotional response to learning patterns in a safe,

simplified system. Games stop being fun when the patterns run out — when the player has

mastered everything, when there are no discernible patterns (too chaotic), or when patterns

are revealed too quickly or too slowly (Shortform summary of Theory of Fun). Koster's "holy

grail" game would provide never-ending challenges and a wide range of patterns to learn.


Design translation: the deepest engagement comes from games where the primary pattern is

other humans. Human opponents are an inexhaustible pattern source — this is why

multiplayer strategy games outlast single-player content. The strongest retention mechanic is

not procedural content; it is a social meta that changes with every patch, every clan war, every

meta shift.


2.4 Schell's Art of Game Design: experience first

Jesse Schell frames every game as four elements — technology, aesthetics, mechanics, and

story — unified by a theme, and insists designers work from the player's experience backward

("the game is not the experience") (Schell GDC lecture, WPI). His practical tools: interest curves

(experiences should rise, dip, and peak at the end), balance ("does my game feel right?"), and

designing around the player's mind rather than the designer's intentions.
<PARSED TEXT FOR PAGE: 4 / 16>
2.5 Game feel: the invisible art

An academic survey of game feel defines it as the affective aspect of real-time interactivity,

organized into three polishing tasks: tuning (parameters producing predictable, cohesive

behavior), juicing (excessive feedback that amplifies actions — particles, screen shake, audio,

freeze frames), and streamlining (helping players execute their intent) (arXiv survey,

Designing Game Feel). Critically, one cited study found medium and high juiciness

outperformed both extreme juiciness and no juiciness on player experience, motivation,

play time, and performance — juice is a dosage, not a maxim (same survey). Juice also serves

spectators, making gameplay readable on streams (same survey) — a direct viral-growth lever.


2.6 Compulsion loops, layered honestly

The action → feedback → reward → motivation loop is the atomic unit of engagement, running

dozens of times per minute in shooters (Algoryte). The "just one more turn" effect comes from

layering loops at three time scales: short loops (1–3 min micro-rewards), medium loops (15–

30 min milestones), and long loops (identity-level accumulation) — so the player is always

"almost done" with several things at once (Socratopia chapter 10). The same source notes the

ethical test: players should endorse the engagement on reflection. Stardew Valley builds in

stopping cues (fixed day length, seasonal rotation) that protect against burnout — and it

retains players for years anyway (Socratopia).


Near-reachable rewards, curiosity, and variable reinforcement power the pull to continue

(Algoryte). Wordle shows the inverse also works: scarcity — one puzzle per day — creates

durable engagement without fatigue, because the daily cap becomes the ritual (Dinogame, Rise

of Daily Web Puzzles).




3. Why OpenFront-Style Games Work: Genre Deep Dive


3.1 OpenFront.io: the current state of the art
<PARSED TEXT FOR PAGE: 5 / 16>
OpenFront is a browser-based, massively multiplayer real-time strategy game where hundreds

of players battle on a shared world map — expanding territory, building economies (cities,

ports, factories, railroads), forging alliances, fighting naval wars, and launching nuclear strikes

with MIRVs and SAM interception (OpenFront docs, Steam page). Key facts from research:


 Dimension                                         Finding


 Scale                                             Over 1 million monthly active players on web;

                                                   matches of hundreds of players (Steam)


 Reception                                         "Very Positive" on Steam, 85% of 1,270 reviews

                                                   (Steam)


 Origin                                            Open-source (AGPL-3.0), TypeScript, created

                                                   December 2024, now 2,902 stars / 1,601 forks and 300+

                                                   contributors (GitHub API, Steam)


 Monetization                                      Cosmetics only, "never pay-to-win"; Steam supporter

                                                   tier and subscription; public profiles modeled on

                                                   Lichess to prevent cheating and teaming (Steam,

                                                   GitHub releases)


 Community                                         10,000+ member Masters Discord, monthly cash-

                                                   prized tournaments, Liquipedia presence, third-party

                                                   stat sites (Steam)




What the community says makes it fun. Hacker News commenters describe it as "fast paced

multiplayer that's super strategic," "very addictive," and praise that the late game becomes "a

sophisticated social game" of geopolitical diplomacy as nations grow large (Hacker News

discussion). The strategy layer has real depth: population follows a logistic curve, capture

speed depends on attacker-to-defender ratios, and there are named builds like "City-Maxxing"

(population cap for huge regenerating armies) vs "Trade-Maxxing" (port network funding navy

and nukes) (Hacker News, OpenFront tutorial). Alliances carry explicit betrayal penalties,

making trust a resource (Hacker News).


Why this matters for a new game: OpenFront proves the demand ceiling for browser

strategy is enormous — but its win condition is uniform (domination). Everyone is playing the
<PARSED TEXT FOR PAGE: 6 / 16>
same game. The social layer (alliance, betrayal, diplomacy) is the most-loved part and the least

mechanically developed.


3.2 Territorial.io: the genre's parent

Territorial.io, OpenFront's acknowledged inspiration, popularized the model: every player

starts with a small territory and a balance of troops, then expands into neutral land and

attacks neighbors with a configurable attack ratio; its official tutorial describes the core as

managing that balance between growth and expansion (Territorial.io tutorial, gameplay wiki).

Its long tail — dedicated 1v1, battle royale, and zombie players still ranked on its homepage

years after launch — shows how modes and identity sustain a simple core (territorial.io).


3.3 The .io formula

The genre's playbook, distilled from Agar.io and Slither.io histories: minute-zero access (no

download, no account, playing against strangers within three seconds), one-sentence rules that

are easy to learn and hard to master, short die-and-retry sessions, and mechanics that generate

good video clips for streamers (Dinogame, What Is an .io Game, Rock Paper Shotgun). Agar.io

was announced on 4chan by 19-year-old Matheus Valadares and spread by word of mouth

before PewDiePie called it his "new favourite game"; slither.io earned over $100,000/day in ad

revenue at peak (Wikipedia, Agar.io, TheGamer). The genre's technical baseline: HTML5

Canvas/WebGL rendering, WebSockets, authoritative server-side game state to prevent

cheating, and position updates broadcast many times per second (Dinogame).


The lesson of the 2016–2018 clone flood: shallow copies died; games with stronger appeal

survived into a steady long-tail category (Dinogame). Uniqueness of core loop — not polish of a

copied loop — decides survival.


3.4 The betrayal layer: social deduction

Social deduction games run on an informed secret minority manipulating an uninformed

majority, and their tension comes from public-versus-private communication (Game

Developer, From Mafia to Among Us). Psychologically, they let players break social rules inside

a safe "magic circle," which creates pro-social bonds and low-stakes practice at disagreement
<PARSED TEXT FOR PAGE: 7 / 16>
— one reason the category is booming amid documented loneliness (Vox). Video games have a

larger toolbox than tabletop: real-time movement and a shared visual environment create

concrete, discussable narratives — "I saw Timmy kill Jimmy in the hallway" — which is

precisely why Among Us broke out (Game Developer).


The open gap: nobody has shipped a large-scale real-time strategy game where the social

deduction is structural — baked into the win conditions — rather than emerging informally

from alliance chat. This fusion is the concept's core bet.




4. Viral Case Studies: What Actually Went Big

 Game                     Trigger                   Mechanic that carried it     Key numbers


 Wordle                   Shareable emoji grid,     Scarcity + synchronized      90 → 2M+ players in ~9

                          one puzzle/day            global ritual + spoiler-     weeks; 1.2M results

                                                    free sharing                 shared on Twitter in 13

                                                                                 days; acquired by NYT

                                                                                 for low-seven figures

                                                                                 (Wikipedia)


 Suika Game               VTubers (May–Sept 2023)   Physics satisfaction +       2.84M hours watched

                                                    cute art + score challenge   monthly on Twitch; 5M

                                                    (3,000-point goal)           downloads by Dec 2023

                                                                                 (Wikipedia)


 Agar.io                  4chan post → streamers    Minute-zero access,          2B YouTube views by

                                                    simple/hard-to-master,       March 2016; 113M

                                                    leaderboard identity         mobile downloads by

                                                                                 Dec 2016 (Wikipedia)


 Slither.io               Word of mouth +           Three rules; die-and-        68M downloads + 67M

                          PewDiePie                 retry; skins                 browser plays in 3

                                                                                 months; $100k+/day ad

                                                                                 revenue (Rock Paper

                                                                                 Shotgun, TheGamer)
<PARSED TEXT FOR PAGE: 8 / 16>
 Among Us                 Streamers, 2020           Betrayal psychology +     Genre-defining; its

                                                    readable visual map for   simplicity made streams

                                                    spectators                followable (Game

                                                                              Developer)




Cross-cutting patterns: (1) every breakout was free, instant, and accountless at first touch; (2)

every breakout was watchable — the mechanic produced clips; (3) every breakout had a

social artifact (a shared grid, a score, a leaderboard, a story to tell); (4) streamers accelerated

but never created the fire — the game had already spread through word of mouth (Rock Paper

Shotgun).




5. The 2026 Market: Why Now Is the Moment

    Scale: Poki reports 100M+ monthly active players in 2026 (up 10x from 2020) and 1

     billion gameplays per month; the web games market is forecast at $19.28B in 2026,

     growing to $28.44B by 2032 (Poki State of Web Gaming, MCV). 15,000 HTML5 games

     shipped in H1 2025 alone — nearly triple H1 2024 (MCV).

    Engagement quality: 37% of web gamers play multiple times per day; typical sessions

     run 11–20 minutes with 2–3 games; 54% often play with friends or family; 71% also own

     consoles or gaming rigs — this is not a "casual-only" audience (Poki report, MCV).

    High-value players: 27% spend $50+/month on gaming; 62% have downloaded or

     purchased a game after first playing it in a browser; 91% of developers rate web gamers

     as high-value (Poki report).

    Why players choose the web: 46% have quit a mobile game over slow loading, 28% over

     large downloads; 43% of Gen Z say ads ruin mobile games (Poki report, MCV).

    Technology: WebAssembly, WebGL/WebGPU, WebSockets, and service workers now

     support polished, responsive, cross-device real-time games with instant, review-free

     updates — the competitive browser games comeback of 2026 is driven by tech, not

     nostalgia (PlayDaily).
<PARSED TEXT FOR PAGE: 9 / 16>
    Monetization playbook: display/rewarded ads fund the free tier; cosmetics and non-pay-

     to-win perks monetize the engaged core; a paid Steam port is the biggest single revenue

     lever for a successful browser game (see Krunker, Cookie Clicker) (Dinogame, How

     Browser Games Make Money).

Strategic read: strategy is listed among the web formats best suited to the browser (PlayDaily),

the audience is proven high-value and strategy-hungry (OpenFront's 1M+ MAU), and the field

is wide open for a differentiated design rather than another clone.




6. Making It Quality, Not Buggy


6.1 Treat QA as a discipline, not a phase

Bugs cost money exponentially: the 1-10-100 rule puts a design-phase fix at $1 and a

maintenance-phase fix at $100 — and IBM research cited in the same source puts post-release

fixes at 4–5x (up to ~100x) the early cost; QA typically consumes 10–15% of a professional

project budget (Testlio). The Game Developer "new approach" prescribes: involve QA from the

design document onward, embed QA tasks inside every feature ticket, never close a ticket

without test sign-off, and automate regression suites for every stable feature (Game

Developer).


6.2 Playtest with intent, early and often

Schell's Playtesting 101: enter every session with explicit questions ("do players understand

how to play? are there dominant strategies? is anyone bored?"); expect roughly one new

problem discovered per minute of observation — Half-Life ran ~400 hours of playtesting

before ship; use "tissue testers" (one-time strangers) for fresh-eyes initial appeal, but don't

over-index on them or you get "a game with a good beginning that gets boring fast" (Schell,

Playtesting 101). Methods by stage: 1:1 moderated playtests in pre-production (usability), RITE

(fix between sessions) during production, unmoderated large-sample tests late and post-launch

for engagement and difficulty balancing (UX Institute). Test on the lowest-spec target devices

and re-benchmark as features are added (Unity testing guide).
<PARSED TEXT FOR PAGE: 10 / 16>
6.3 Netcode: the make-or-break of multiplayer feel

The canonical architecture for real-time multiplayer: an authoritative server where clients

send only inputs and the server is the sole source of truth (this "prevents a wide range of

hacks"), plus client-side prediction so the client renders the expected outcome immediately,

plus server reconciliation (sequence-numbered inputs, discard acknowledged ones, replay

the rest on each server update) to eliminate rubber-banding, plus entity interpolation for

smooth remote entities (Gambetta, Client-Server Game Architecture, Client-Side Prediction and

Server Reconciliation). Naive round-trips of 100–500 ms make a game feel broken; prediction

makes a 100 ms-lag action feel instant (Gambetta). For a tile-based strategy game like

OpenFront's model, the simulation is slower-paced than a shooter, which simplifies netcode —

but the authoritative-server principle is non-negotiable for cheat prevention (Dinogame).


6.4 A concrete quality pipeline for a web strategy game

 1. Deterministic, seeded simulation on the server; clients render state, never compute

     truth.

 2. Automated tests in CI: unit tests for game rules (combat resolution, growth curves, win

     conditions), integration tests over WebSocket protocols, and headless full-match

     simulations (bots playing thousands of matches overnight) to catch desyncs and balance

     blowups.

 3. Telemetry from day one — OpenFront ships observability improvements as routine

     release notes; instrument funnels (spawn → first attack → first alliance → match end) and

     quit points (GitHub releases).

 4. RITE playtest cadence weekly during production, with fresh-eyes testers recruited per

     session.

 5. Community as QA multiplier: OpenFront's 300+ contributors and public roadmap

     demonstrate that open development converts players into defect-finders and advocates

     (Steam).

 6. Anti-abuse by design: public profiles (the Lichess approach) deter teaming and cheating

     (OpenFront v0.34.0).
<PARSED TEXT FOR PAGE: 11 / 16>
7. Engagement Ethics: Compulsive Without Being Predatory

The research is explicit that retention loops can be designed for or against player well-being.

The SDT literature links need satisfaction to enjoyment and continued play (Ryan et al.); the

layered-loop analysis proposes the endorsement test — would players, looking back, endorse

the engagement the loops produced — and praises built-in stopping cues (Socratopia). Wordle's

scarcity model demonstrates that less access can mean more durable engagement (Dinogame).

Monetization should follow OpenFront's proven stance: cosmetics only, never pay-to-win

(Steam).




8. The Concept: FRACTURE (Working Title)

      One-line pitch: OpenFront's hundred-player territorial warfare, except every player is

      secretly playing a different game — and figuring out which game your neighbors are

      playing is how you win.


8.1 Why this concept

Every pillar is evidence-backed:


 1. Territory core — proven demand (OpenFront: 1M+ MAU, 85% positive) (Steam).

 2. Hidden asymmetric win conditions — the single biggest unserved fusion in the genre.

     Social deduction is the most-loved emergent layer of OpenFront ("the late game becomes

     a sophisticated social game" — HN) and the breakout mechanic of Among Us (Game

     Developer); making it structural delivers Koster's inexhaustible pattern (other humans)

     (Shortform).

 3. Synchronized daily seeds — Wordle's global-ritual mechanic applied to strategy: the

     same world map for everyone each day (Wikipedia).
<PARSED TEXT FOR PAGE: 12 / 16>
 4. Spectator-first juice — readable map events sized for streams; medium juiciness beats

     both extremes (arXiv survey).

 5. Multiple victory paths — feeds autonomy, competence, and relatedness simultaneously

     (Ryan et al.).


8.2 Core design

The match. 60–150 players spawn on a seeded world map with a small territory, exactly as in

the territorial.io lineage (Territorial.io tutorial). Standard expansion, troop balance, and

economy apply. But each player is secretly dealt one of six "Doctrines" — hidden win

conditions layered on top of survival:


 Doctrine (hidden)                 Win condition                       Play pattern it creates


 The Conqueror                     Control 40% of the map              Classic domination; reads like

                                                                       OpenFront


 The Broker                        Accumulate X trade wealth while     Peaceful trading empire; must not

                                   ending allied                       be identified early or it gets

                                                                       farmed


 The Prophet                       Convert N cities to your ideology   Infiltration; converts look like

                                   (slow, invisible)                   passive players


 The Ghost                         Survive to the end owning ≤5%       Deliberate, deniable backstabbing

                                   territory but having betrayed 3

                                   alliances


 The Titan                         Win 3 sanctioned duels (1v1         Builds a public champion identity

                                   wagers other players accept)


 The Wildfire                      Trigger 6 world-events (famines,    Chaos agent; benefits from

                                   revolts, storms)                    instability it creates




Why it works psychologically. Every player has a different flow channel: the Broker's

challenge curve is economic, the Titan's is tactical, the Ghost's is social (flow channel theory).

Reading opponents becomes the master skill — a pattern that never exhausts (Koster).

Alliances become genuinely dramatic because your ally might be a Ghost whose win condition
<PARSED TEXT FOR PAGE: 13 / 16>
is betraying you — trust becomes a calculated resource, the emergent joy HN users describe in

OpenFront, but now designed (HN, Vox on betrayal).


Information design (the crucial difference from Among Us). No meetings, no voting, no

chat dependency — deduction happens through observable behavior on the map (who

trades, who duels, who keeps tiny, who's oddly near revolts). This is exactly the video-game

advantage over tabletop: "real-time movement and events create concrete narratives players

can describe" (Game Developer). It also solves social deduction's online toxicity problem, since

the evidence is on-screen rather than in arguments.


8.3 The loop stack

 Loop                            Duration                         Content


 Micro                           seconds–minutes                  Attack/expand ticks, trade income,

                                                                  structure completion — the action-

                                                                  feedback-reward loop at high

                                                                  frequency (Algoryte)


 Match                           15–40 min                        A full FFA match with a dramatic

                                                                  reveal at the end (all doctrines

                                                                  unmasked, like a mystery novel's

                                                                  denouement)


 Daily                           24 h                             The synchronized daily seed +

                                                                  shareable recap card (map

                                                                  snapshot, doctrine, placement —

                                                                  spoiler-free like Wordle's grid)

                                                                  (Wikipedia)


 Season                          weeks                            Doctrine leaderboards, clan

                                                                  ladders, seasonal new map pools

                                                                  and one new doctrine per season

                                                                  — the "layered complexity" Schell

                                                                  prefers over static difficulty

                                                                  (gdad.wiki)
<PARSED TEXT FOR PAGE: 14 / 16>
Built-in stopping cues: matches end; the daily seed ends; post-match recap provides a natural

exit — Stardew-style restraint that protects against burnout (Socratopia).


8.4 Distribution and monetization

    Browser-first, accountless play in under 5 seconds from URL — the non-negotiable .io

     lesson (Dinogame); optional accounts for profiles/clans/ratings (the Lichess model that

     deters cheating — OpenFront v0.34.0).

    Cosmetics only (territory patterns, flags, doctrine reveal flourishes) — never pay-to-win

     (Steam); rewarded video for cosmetic previews rather than forced interstitials (Dinogame

     monetization).

    Steam port as the revenue multiplier once web traction is proven — the biggest single

     lever for successful browser games (Dinogame).

    Spectator/spectate links and recap cards engineered for streamers — the accelerant in

     every case study (Rock Paper Shotgun).


8.5 Quality plan (from Section 6)

Authoritative TypeScript server with seeded deterministic simulation; client-side prediction

for unit movement with server reconciliation; CI running unit tests on combat/growth/win-

condition rules plus overnight headless bot matches; weekly RITE playtests with fresh-eyes

testers; telemetry funnels from spawn to first betrayal; public roadmap and open-source-

friendly community from day one.


8.6 Honest risks

    Balance across six win conditions is hard; mitigated by overnight bot simulations and

     per-doctrine win-rate telemetry with seasonal rebalancing.

    Complexity creep — six doctrines must each be learnable in one match; the tutorial

     must teach one doctrine at a time (Schell's layered complexity).

    Cold-start liquidity: FFA needs ~60 concurrent players; mitigate with fill-bots (an

     accepted .io convention — Dinogame) and Discord community seeding.
<PARSED TEXT FOR PAGE: 15 / 16>
    Genre incumbency: OpenFront is open-source and could copy fast — but the concept's

     defensibility is the social meta and community, not the code (the lesson of the 2016 clone

     flood: Dinogame).




9. Recommended Next Steps

 1. Paper prototype the six doctrines as a tabletop-style rules test (cheap falsification of the

     win-condition balance).

 2. Vertical slice (2–3 weeks of dev): one map, 2 doctrines (Conqueror vs Ghost),

     authoritative server, browser client — then RITE playtest with 10–15 strangers.

 3. Iterate on the reveal moment — the end-of-match doctrine unmasking is the emotional

     peak (Schell's interest curve: peak at the end) and the shareable artifact.

 4. Private alpha on Discord, then daily-seed public launch once concurrency supports 60-

     player matches.




Appendix: Source Index

Academic / research: Ryan, Rigby & Przybylski, "The Motivational Pull of Video Games"

(Motivation and Emotion 2006); "Research on user experience of video game difficulty based

on flow theory and fNIRS" (Taylor & Francis 2022); "A Scoping Review of Flow Research"

(NIH/PMC); "Using Case Studies to Explore Need Satisfaction and Frustration in Puzzle Video

Games" (SAGE 2021); "Designing Game Feel: A Survey" (arXiv).


Books: Koster, A Theory of Fun for Game Design (summary); Schell, The Art of Game Design: A

Book of Lenses (GDC lecture PDF, Playtesting 101); Swink, Game Feel (via the arXiv survey

above).


Game and market sources: OpenFront (Steam, docs, tutorial, HN, GitHub); Territorial.io

(tutorial, gameplay, fandom wiki); .io histories (Dinogame, Rock Paper Shotgun, Wikipedia
<PARSED TEXT FOR PAGE: 16 / 16>
Agar.io, TheGamer on Slither.io); Wordle (Wikipedia, Dinogame daily puzzles); Suika Game

(Wikipedia); social deduction (Game Developer, Vox); market (Poki State of Web Gaming 2026,

MCV, PlayDaily, Dinogame monetization).


Quality/engineering: Testlio QA (link); Game Developer, "A New Approach to Games Testing"

(link); Unity testing guide (link); UX Institute playtesting (link); Gambetta netcode series

(architecture, prediction/reconciliation).