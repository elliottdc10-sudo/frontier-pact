# Habit Formation and Retention Research

## Round two of the game-design research program: what makes players return

**Date:** November 12, 2026
**Status:** Research archive entry. Design translations below are hypotheses until playtested, per the evidence standards in [README.md](README.md).
**Relationship to the master dossier:** This file extends [MASTER_GAME_DESIGN_DOSSIER.md](MASTER_GAME_DESIGN_DOSSIER.md), it does not replace it. The dossier covers motivation theory (SDT, flow, Koster), emergence, WEGO commitment, determinism, anti-snowball, and ethics. This file covers what the dossier did not: the behavioral science of **habit formation and return visits**, **onboarding and first-session engineering**, **session architecture for the web**, **meta-progression and live-ops**, **social retention features**, **leaderboards**, and **game feel (juice and audio)** — the systems layer that turns a good match into a daily habit.

## How to read this file

Evidence labels follow the archive standard:

- **[EXPERIMENT]** — controlled or quasi-experimental study with measured outcomes.
- **[OBSERVATIONAL]** — log analysis, survey, or field study without randomization; associations, not causes.
- **[INDUSTRY CASE]** — first-party company postmortem or platform report; real data, but selected samples and no experimental control.
- **[PLATFORM DATA]** — platform-published statistics and surveys; time-sensitive, recheck before business decisions.
- **[DESIGN THEORY]** — practitioner frameworks (Hook Model, juiciness); useful lenses, not proof.
- **[OUR HYPOTHESIS]** — our design translation. Not validated until playtested with telemetry.

---

# 1. The science of forming a gaming habit

## 1.1 The Hook Model, applied honestly

The most widely used framework is Nir Eyal's Hook Model: **trigger → action → variable reward → investment**. A habit-forming product connects an internal trigger (boredom, wanting a quick win) to a simple action, delivers an unpredictable reward, and gets the user to invest something that raises the cost of leaving ([guul.games analysis](https://guul.games/blog/how-games-hook-us-the-psychology-of-habit-forming-engagement)) **[DESIGN THEORY]**.

Mapped to a browser strategy game:

| Hook stage | What it means for a web game | Concrete examples from the research |
|---|---|---|
| Trigger | The cue that starts play. External (notification, a friend's challenge link) at first; the goal is an internal trigger (boredom, break time) | Daily puzzle games answering "small challenge at the start of the day"; a streak that makes tomorrow's visit feel already at stake |
| Action | Must be trivially easy. Load time and menu friction are the enemies | Wordle loads in ~2 seconds with zero setup; Chrome's Dino game starts on one spacebar press |
| Variable reward | Unpredictable outcomes sustain behavior longer than fixed rewards | Mystery rewards, uncertain match outcomes, a daily puzzle that might beat a personal best — versus "exactly 10 points every time" |
| Investment | Something stored that the player doesn't want to lose | A streak, a leaderboard position, a customized profile, an unfinished match |

Two specific mechanisms in this framework matter for VORAVA:

- **Variable reward is already native to ROOST and TOLL.** Both concepts resolve simultaneous secret commitments into uncertain outcomes. This is the healthiest possible version of variability: the uncertainty comes from *the opponent's mind*, not from a randomized loot table. No separate "mystery box" mechanic is needed — and adding gambling-adjacent variable rewards (loot boxes, spin wheels) on top would add ethical risk without adding strategic depth (see Section 10 and the dossier's ethics section 4.13).
- **The Zeigarnik effect: unfinished tasks are remembered more vividly than finished ones.** Progress bars at 78%, a pending tournament match, and "the next visible objective after a turn" all drive return visits ([guul.games](https://guul.games/blog/how-games-hook-us-the-psychology-of-habit-forming-engagement)) **[DESIGN THEORY]**. A match that ends with a clean, complete resolution generates less pull than one that leaves a question open. This argues for a post-match screen that ends on the *next* thing — an open challenge, a rival's rematch invitation, an unfinished seasonal goal — rather than a terminal "you won."

## 1.2 What the academic literature says about "dopamine loops"

A 2025/2026 content analysis of four mainstream free-to-play games (Genshin Impact, Fortnite, Clash of Clans, Candy Crush Saga) catalogued the retention mechanisms actually used: **random rewards** (gacha, variable schedules, near-miss effects), **time-locked progression** (build timers, cooldowns), **scarcity** (limited-time banners and item shops), **social reinforcement**, and **frustration-as-monetization** — each mapped to its engagement effect, and each raising the same ethical concern: these mechanisms work, but they work by exploiting prediction-error dopamine responses rather than by making play more meaningful ([Journal of Contemporary Marketing Analysis](https://www.jcoma.com/index.php/JCM/article/view/352/192)) **[OBSERVATIONAL — qualitative content analysis, no player outcomes measured]**.

The strategic takeaway for VORAVA is not "avoid retention mechanics." It is that the retention loop should be **earned inside the match** (a genuinely uncertain, readable outcome) rather than bolted on outside it (timers, FOMO shops, randomized rewards). The PMC review of monetization psychology reaches the same conclusion from the risk side: streaks, loss aversion, FOMO, and variable-ratio rewards all increase engagement while increasing player-welfare risk ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13371737/)) **[OBSERVATIONAL review]**.

**[OUR HYPOTHESIS]** ROOST/TOLL's simultaneous-reveal loop can hit the same psychological trigger (anticipation of an uncertain outcome) with zero gambling mechanics, because the uncertainty is an opponent's hidden commitment. This is the single most defensible "addictive" property of the concept family and should be protected during design: never randomize the reveal, never sell certainty.

---

# 2. Retention benchmarks: what "good" actually is

## 2.1 Industry retention numbers

All-genre mobile D1 retention averaged **27% in 2025**, with a 2026 cross-industry baseline around **35%** and top games clearing **40–50%**; D7 baselines run around **15%** and D30 around **5%**. By genre (top-25 by revenue, December 2025): mid-core D7 **20.9%**, casual D7 **14.9%** (Sensor Tower via [Genzopia's 2026 statistics roundup](https://www.genzopia.com/blog/player-retention-engagement-statistics-2026)) **[PLATFORM DATA — secondary aggregation; treat as orientation, not targets]**.

For web games specifically, enterprise web games report **D1 retention of 40–55%** against mobile app averages of 25–35% ([Applixir benchmarks](https://www.applixir.com/blog/web-game-monetization-benchmarks-arpu-cpms-and-rewarded-ad-engagement-rates/)) **[PLATFORM DATA — vendor-reported; verify against own telemetry]**.

The honest reading: benchmarks from other games set a floor for sanity-checking, not a goal. The dossier's kill criteria (rematch rate > 50%, a losing player can name the decision they'd change) remain the project's own success measure.

## 2.2 The metrics that matter for a web strategy game

From HTML5-specific guidance ([Playkovo developer guide](https://playkovo.com/developers/blog/retention-metrics-html5-game-developers)) **[INDUSTRY CASE]**:

- **D1 is the fastest real signal** of whether the game has legs — but must be read against reach: modest traffic with strong D1 beats viral traffic with near-zero return.
- **Read the drop-off curve, not the average.** Average session length can look healthy while a third of players quit at the same screen. Repeated drop at the same point = a fixable break in the loop.
- **Track first-session exits and bounce separately for mobile and desktop** — mobile load-time problems hide inside desktop-blended numbers.
- **Week-over-week retention trend beats any single-day snapshot** — a homepage feature spike (e.g., a Poki front-page placement) inflates one day's numbers and proves nothing.
- **Plays measure reach, not satisfaction.** A feature can increase starts for a day without improving anything downstream.

**[OUR HYPOTHESIS]** The instrumentation list in Section 11 follows directly from this guidance and should be in the first playable multiplayer build, not added later.

---

# 3. Streaks, dailies, and the ethics of engagement rewards

## 3.1 Duolingo's streak redesign — the best-documented case study

Duolingo's streak postmortems are the closest thing the industry has to public experimental data on habit mechanics **[INDUSTRY CASE]**:

- **Make the habit-triggering action trivially small.** Duolingo decoupled the streak from the daily goal: completing **one lesson** extends the streak. A/B test results: **+3.3% Day-14 retention**, **+1% daily active learners**, and after 20 days a **+10.5% relative increase** in the share of daily learners on a streak (+19% among new learners) ([Duolingo engineering blog](https://blog.duolingo.com/improving-the-streak/)).
- **A 7-day streak is a retention cliff — in the good direction.** Learners with a 7-day streak are **2.4× more likely** to use the app the next day. A year after the redesign, just over half of daily learners had a 7+ day streak, versus about a third before ([Duolingo](https://blog.duolingo.com/improving-the-streak/)).
- **Passive social accountability works without active interaction.** The Friend Streak was designed so learners simply use the product *alongside* someone, "like studying next to a friend at a library" — no direct interaction required. Design lessons from the team: build an "uber prototype" first; frame launches as V1 not MVP; design for multiple friends from day one but scale judiciously (launched at 5 slots) ([Duolingo product blog](https://blog.duolingo.com/product-lessons-friend-streak/)).
- The PMC monetization review notes the same mechanism's dark side: Duolingo also sells streak protection, making loss-aversion itself a revenue line ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13371737/)) — a boundary VORAVA should not cross (Section 10).

## 3.2 Daily quests: benefits AND pitfalls are real

A Utrecht University mixed-methods study (n=178, rewards recalled from 115 games, mean age 35) is the most direct evidence available on engagement rewards **[OBSERVATIONAL — guided recall, not an experiment]** ([Utrecht research portal PDF](https://research-portal.uu.nl/ws/files/140472596/3549489.pdf)):

- Participants distinguished **natural interaction** (completing tasks they'd do anyway, M=70.9/100) from **enticed interaction** (playing *just* to acquire the reward, M=61.6/100). Both are common — enticed interaction is nearly as frequent as natural play.
- Benefits reported: enjoyment, fun, excitement, a sense of accomplishment, motivation, an incentive to play or log in.
- Pitfalls reported alongside: rewards can pressure players, induce guilt when missed, and shift the reason for playing from intrinsic to extrinsic — the classic SDT crowding-out risk the dossier's section 4.1 already flags.

**[OUR HYPOTHESIS]** Any daily/weekly structure in VORAVA should reward *play itself* (a "play 3 matches" style goal) rather than *specific in-game behaviors* (a "win with tactic X" quest that warps how people play the core loop). The Utrecht data says enticed play is real and frequent; the design question is whether the reward distorts the match. Cosmetics-only rewards (per [VORAVA_COSMETIC_SYSTEM.md](../docs/VORAVA_COSMETIC_SYSTEM.md)) are the lowest-distortion currency.

---

# 4. Onboarding: engineering the first session

## 4.1 Platform requirements — Poki's quality bar

Poki (100M+ monthly players) publishes explicit onboarding requirements for web games **[PLATFORM DATA]**:

- **Progressive loading is "one of the most important techniques for web-game success"**: download the menu, tutorial, and first stage first; fetch the rest during play. Drop-off during loading "is often underestimated" ([Poki easy access guide](https://developers.poki.com/guide/easy-access)).
- **Skip splash screens, title screens, and level selects for first-time players** — straight into gameplay (Monkey Mart is their example).
- **Early levels must be finishable by anyone.** Subway Surfers' onboarding: the player *cannot die* until the loop clicks.
- **Teach with images, animation, and gesture, not text walls** — English text excludes part of the global audience (Blumgi Slime's visual tutorial is cited).
- **Introduce actions gradually across the first levels**; presenting everything at once ends sessions (Heart Star cited) ([Poki](https://developers.poki.com/guide/easy-access)).
- **Support portrait mobile from day one.** Poki "strongly advises" it: portrait-playable games see more players enter gameplay on average ([Poki](https://developers.poki.com/guide/easy-access)).
- **Load time is a conversion lever with hard numbers.** Stickman Hook's WebGL port: 40 MB, 29.5 s median load, **50% conversion to play**. The rebuilt HTML5 version: 6 MB, 3.7 s load, **72% conversion** — **+22% plays** from the optimization ([Poki quality blog](https://poki.com/blog/what-makes-high-quality-browser-game)).
- **Rewarded-video ads only, no forced ads.** Forced interstitials frustrate players and cause them to leave; Poki mostly uses opt-in rewarded video ([Poki](https://poki.com/blog/what-makes-high-quality-browser-game)).

## 4.2 Roblox's FTUE guidance converges

Roblox's creator documentation measures onboarding success directly as **D1 retention through a player funnel**, and recommends: teach the core loop explicitly; show unfamiliar controls on-screen; make sure players understand *what* to do and *why*; keep early XP thresholds low so progression is felt in minutes; use starter items/currency to let new players touch the interesting systems early; and A/B test tutorial variants rather than debate them ([Roblox creator docs](https://create.roblox.com/docs/en-us/production/game-design/onboarding)) **[PLATFORM DATA]**.

## 4.3 Applied to ROOST and TOLL

**[OUR HYPOTHESIS]** The hardest onboarding problem in this project is that ROOST and TOLL are *simultaneous secret commitment* games — the genre's core pleasure (reading an opponent's hidden intent) is exactly the thing a brand-new player cannot yet experience, because they have no model of what opponents want. The onboarding must manufacture a *readable opponent* before it teaches anything else:

1. **First 30 seconds: load minimal, play instantly.** Progressive loading; no splash/title/menu for first-time players; the first interactive thing on screen should be the map and a single prompt.
2. **First match is a scripted-feeling tutorial duel vs. a "loud" AI** — an AI whose token placements are deliberately legible (telegraphed patterns a beginner can learn to read), building the "I predicted him" moment that is the game's hook. Subway Surfers' no-death principle: the tutorial match should be winnable by almost anyone.
3. **One mechanic per turn, introduced in context** — lure before scare, one junction before the full network. Roblox/Poki convergence: never present the full action set at once.
4. **The reveal is the tutorial.** The simultaneous flip is the emotional peak; the tutorial's job is to make the first reveal happen within 60–90 seconds of gameplay, and to show the player *why* the outcome happened (the dossier's explainable-losses principle, section 4.9).
5. **Teach with ghosts, not text** — ROOST's ghost-layer history (prior placements visible) is itself the tutorial medium: new players learn by seeing what others did.

Kill criterion: if first-session telemetry (Section 11) shows a consistent drop at a specific tutorial step, that step is broken — fix or remove it before any feature work.

---

# 5. Session architecture: design for the 11–20 minute web session

## 5.1 The 2026 web gaming data

Poki's 2026 State of Web Gaming report (2,000 US/UK web gamers surveyed May 2026; 400 developers) **[PLATFORM DATA]** ([Poki report](https://poki.com/blog/state-of-web-gaming-report-2026)):

| Finding | Number |
|---|---|
| Poki monthly active players | **100M+ in 2026** (vs 10M in 2020) |
| Play multiple times per day | **37%** |
| Play at least a few times a week | **86%** |
| Most common session length | **11–20 minutes** |
| Most common games per session | **2–3** |
| Play with friends/family "very often/often" | **54%** |
| Multitask while playing (music, shows, chat) | **90%** |
| Play at home relaxing | **80%**; short breaks 34%; commuting 22% |
| Downloaded/purchased a game after first playing it as a browser game | **62%** |

## 5.2 What this means for match length

**[OUR HYPOTHESIS]** The session data is a hard constraint the dossier's rules do not yet address explicitly: a web player's total window is ~11–20 minutes, and they expect to play **2–3 games** in it. Therefore:

- **A full ROOST or TOLL match should target 3–6 minutes** from lobby to post-match screen, with the option to immediately rematch (rematch rate is already the project's primary kill-metric).
- **Commitment phases should be 20–40 seconds each** — long enough to think, short enough that a multitasking player (90% of the audience) does not lose the thread. If a phase timer is needed, it should pause automatically when the player is the last to commit (respect for attention, per the dossier's stop-cue ethics).
- **The web funnel is also a discovery funnel**: 62% of web gamers who enjoy a browser game go on to download/purchase it elsewhere. A quality web version is not a dead end; it is the top of the funnel for a future downloadable client — which is also where the 60–150-player FRACTURE-scale vision becomes technically realistic.
- **Portrait and touch cannot be an afterthought** (Poki's guidance, Section 4.1). ROOST's top-down flock view and TOLL's network view both need a portrait-tolerant camera from the first playable, even if desktop is the lead platform.

---

# 6. Meta-progression and live-ops: what persists between matches

## 6.1 The design space

Meta progression is "whatever the player still has after the session ends": account XP, unlock trees, collections, mastery, prestige ([Heroic Labs guide](https://heroiclabs.com/blog/what-is-meta-progression-in-games/)) **[DESIGN THEORY]**. Progression can be **vertical** (more power) or **horizontal** (more options, no power ceiling). Competitive games favor horizontal progression to protect fairness; many live games keep vertical power out of ranked modes entirely ([Heroic Labs](https://heroiclabs.com/blog/what-is-meta-progression-in-games/)). Sessions, dailies, weeklies, and seasons are nested clocks: each loop feeds the next ([Heroic Labs meta-loop guide](https://heroiclabs.com/blog/what-is-meta-loop-in-game-design/)) **[DESIGN THEORY]**.

## 6.2 Applied to VORAVA

**[OUR HYPOTHESIS]** VORAVA's competitive-fairness stance (dossier section 14) plus the approved cosmetic system imply a **horizontal-only meta**:

- **What persists:** cosmetic unlocks via the Fieldbook/history-based collections already specified in [VORAVA_COSMETIC_SYSTEM.md](../docs/VORAVA_COSMETIC_SYSTEM.md); a player-level number that gates *nothing* competitive; per-mode mastery stats (games played, win rate, favorite patterns) that are expressive, not empowering.
- **What must never persist:** power, information, or economic advantages. No unlockable actions, no starting-resource bonuses, no purchased certainty (Section 1.2). This keeps the "score decoupled from power" anti-snowball principle true at the account level, not just the match level.
- **Seasonal structure:** the dossier's map atlas (NYX-04) and biome work give a natural season cadence — rotating map pools or atlas regions per season creates freshness with zero power creep. The battle-pass evidence is that time-limited seasonal rewards sustain goal-directed engagement but work through FOMO and loss aversion ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13371737/)) — so if a seasonal track ever exists, it should be **earnable through normal play, never purchasable advantage, and never expiring something the player already earned** (the "no unclaimed rewards" pattern that manufactures regret).
- **Horizontal unlocks done right:** unlock *expressive variance* — new nest designs, flock trails, junction styles — never new mechanics. New mechanics (new token types, new junction rules) arrive as **global rules changes for everyone simultaneously**, keeping the competitive surface flat.

---

# 7. Social features and the cold-start problem

## 7.1 What the data says about friends

- **Friends are the strongest early-retention predictor measured.** In a KAIST study of an MMORPG (51,104 players, 59.5M activity records), the number of friends was the strongest positive factor in early-phase retention (estimate +0.539, p<0.001), while interaction with non-friends was *negative* early on — and achievement factors (faster leveling) mattered most in later phases ([WWW'17 paper](https://ar5iv.arxiv.org/html/1702.08005)) **[OBSERVATIONAL — log analysis, correlation not causation]**.
- A Swedish thesis prototype study found friend lists, skill-matched friend suggestions, and clans all increased players' *stated* willingness to keep playing, though it measured opinions, not longitudinal retention ([DiVA thesis](https://www.diva-portal.org/smash/get/diva2:1291650/FULLTEXT01.pdf)) **[OBSERVATIONAL — small n, self-report]**.
- 54% of web gamers already play socially "often/very often" ([Poki 2026](https://poki.com/blog/state-of-web-gaming-report-2026)).
- Sailer et al.'s experiment (n≈350, corporate simulation): **badges, leaderboards, and performance graphs satisfied competence needs**, while **avatars, meaningful stories, and teammates satisfied relatedness** — different elements serve different needs ([Sailer et al. 2017](https://gwb.schule.at/pluginfile.php/195975/mod_folder/content/0/Sailer%20et%20al_2017.pdf)) **[EXPERIMENT — but on a work task, not a game; transfer is plausible, not proven]**.

## 7.2 What the data says about leaderboards: caution

A natural experiment on 4,553 players of the citizen-science game Quantum Moves found **no significant difference in replay rates** between no-leaderboard, top-5-leaderboard, and relative-leaderboard conditions (8.6% / 7.3% / 5.6% replay, n.s.), and the relative leaderboard condition actually *trailed* on solution quality ([arXiv](https://arxiv.org/ftp/arxiv/papers/1707/1707.03704.pdf)) **[OBSERVATIONAL — natural experiment, one game genre]**.

**[OUR HYPOTHESIS]** Leaderboards are not a retention feature by default. For VORAVA: prefer **ranked ladders with tiers** (the dossier's section 13.4 matchmaking direction) over raw global leaderboards, because tiers protect the bottom of the distribution (a new player at rank 2,000,000 has nothing to chase; a player one win from Silver does). Local/social leaderboards (friends, recent opponents) are better supported by the evidence than global ones.

## 7.3 The curse of the indie multiplayer game

The single biggest existential risk for a multiplayer indie game is **empty servers**: early adopters log in, find nobody to play, and never return. Sizeable Games' Gun Monkeys response: after a few minutes alone in an empty server, the game automatically generated a **free Steam key to gift a friend** ([Game Developer](https://www.gamedeveloper.com/business/a-unique-solution-to-the-curse-of-the-indie-multiplayer-game-)) **[INDUSTRY CASE]**.

**[OUR HYPOTHESIS]** VORAVA's structural answer is already half-built: the Frontier Pact prototype has AI factions, and ROOST/TOLL's WEGO structure is uniquely AI-friendly (an AI opponent just needs a placement policy — no real-time reflexes, no netcode timing pressure). Therefore:

1. **AI backfill is the cold-start solution.** Never show a player an empty lobby: a match starts on a timer with AI opponents filling empty slots, transparently labeled. When humans join, they replace AI.
2. **Async-by-default multiplayer.** Because ROOST/TOLL resolve simultaneously and deterministically, matches against a friend can be played asynchronously (commit when ready, get a notification when the reveal happens) — this is the Duolingo friend-streak pattern applied to a strategy game: passive, side-by-side play without requiring simultaneous presence.
3. **Bring-a-friend mechanics** (the Gun Monkeys lesson): make it trivially easy to send a challenge link that drops a friend directly into a match position.
4. **A friend-streak analog** — shared match count with a friend, purely cosmetic recognition — is the one social-habit feature with strong case-study support (Section 3.1) and no coercion risk.

---

# 8. Game feel: juice, audio, and control

## 8.1 The evidence

- **Juicy audio measurably improves the experience.** In a randomized WebGL experiment (n=61), the version with polished, exaggerated sound effects ("juicy" audio — reverb, distortion, pitch shaping) produced higher presence ratings than the control with identical visuals; juiciness is defined as "exaggerated, redundant audio/visual feedback on players' actions" ([CHI PLAY paper, INRIA/HAL](https://inria.hal.science/hal-04144377/document)) **[EXPERIMENT — small n, one arcade game]**.
- **Game feel is measurable from input signals.** A 2026 study (n=82, within-subjects) showed that joystick control-input metrics (velocity, acceleration variability, multifractal structure) distinguish skill levels and track the skill–challenge balance — and that "bad" game feel (30-frame acceleration, 68-frame stop) is subjectively identifiable ([ACM PACM HCI](https://dl.acm.org/doi/10.1145/3831322)) **[EXPERIMENT]**.
- Poki's platform guidance adds: prioritize "satisfying visual effects that make interactions feel good" (light trails, debris), keep visual cohesion, and note that bright, colorful palettes tend to attract more plays while muted/dark palettes struggle to stand out ([Poki](https://poki.com/blog/what-makes-high-quality-browser-game)) **[PLATFORM DATA]** — this last point deserves a careful read against VORAVA's approved mineral-dark theme (Section 8.3).

## 8.2 Applied to ROOST and TOLL

**[OUR HYPOTHESIS]** ROOST is the more juice-dependent concept: a boid flock is inherently a *feeling* — the reward for good play should be sensory (the flock flows where you willed it, with satisfying motion, sound, and trail effects) as much as numeric. TOLL's reveal moment (bids flipping on junctions) is its juice peak and should get the strongest audio-visual treatment in the build. Both should follow the dossier's reduced-effects/accessibility settings already specified in the theme bible. Budget implication: audio design is not a polish-stage task; the juicy-audio evidence says it belongs in the first playable slice.

## 8.3 The palette tension

Poki's observation that bright palettes outperform muted ones is **platform data about their catalogue, not a law**. VORAVA's identity (mineral-dark, survey-paper) is a deliberate differentiator against the candy-colored .io field — but the web-market section of the dossier already notes that standing out matters. **[OUR HYPOTHESIS]** The resolution is contrast, not hue: keep the approved dark theme but ensure the *interactive layer* (flock, tokens, contested junctions, reveal moments) is high-contrast, bright, and motion-rich against the dark field — the "bright objects on dark ground" pattern — and A/B test first impressions early. If first-session bounce is high on the web build, the palette is a suspect, not a given.

---

# 9. Synthesis: the habit loop for VORAVA

Combining everything above with the dossier's design thesis (observe → hypothesize → commit secretly → reveal → resolve → diagnose → rematch), the full product habit loop is:

```
External trigger (challenge link, friend-streak nudge, season tick)
   → Instant load (<5 s, progressive) → lobby never empty (AI backfill)
   → 3–6 minute match: commit → REVEAL (peak juice, peak anticipation)
   → Explainable outcome (diagnosis screen: "the decision you'd change")
   → Rematch / next objective (Zeigarnik: always one open loop)
   → Post-session: horizontal-only meta (Fieldbook cosmetic progress,
     tier rank, friend streak) → investment stored → next trigger lands
```

Every element in this loop is either already specified in the dossier/cosmetic docs (reveal, diagnosis, horizontal meta, tiers) or newly specified here from evidence (session length, AI backfill, async play, streak analog, juice budget). Each element carries the evidence label above and remains a hypothesis until instrumented playtests say otherwise.

## Priority order for the next build

1. **First playable ROOST/TOLL slice with the 3–6 minute match clock enforced** — session fit is a structural constraint, not a tuning knob.
2. **Onboarding duel vs. legible AI** (Section 4.3) with drop-off telemetry from day one.
3. **AI backfill + challenge links** before any "real" matchmaking investment — the cold-start problem kills multiplayer indies before balance ever gets tested.
4. **Juice pass on the reveal** (audio + effects) as part of the first slice, not after.
5. **Horizontal meta + friend streak analog** only after the core loop survives the dossier's kill criteria (rematch rate > 50%).

---

# 10. Ethical guardrails (updated)

The dossier's welfare section (14.5) already commits to stop cues and healthy returns. This research adds specific boundaries:

- **No purchasable certainty, no streak insurance, no expiring earned rewards** — the three monetization patterns the evidence most strongly links to loss-aversion harm ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC13371737/)).
- **Variable rewards come from opponents, not RNG.** No loot boxes, spin wheels, or randomized cosmetic drops; cosmetics unlock deterministically through play history (already the approved cosmetic-system design).
- **No engagement-pressure notifications.** Notifications should carry information (friend challenge, reveal ready) rather than manufacture loss (streak about to break).
- **Daily/weekly goals reward play, not behavior shaping** (Section 3.2's natural-vs-enticed distinction).
- **The enticed-interaction data is a warning, not a target:** a majority of engaged players report playing *just* to collect rewards. If VORAVA's telemetry ever shows sessions dominated by reward-collection rather than match enjoyment, the meta is crowding out the game — scale it back.

---

# 11. Telemetry plan (instrument in the first multiplayer build)

Derived from the HTML5 retention guidance (Section 2.2) and the test plans in dossier section 18:

| Event / metric | Why |
|---|---|
| First-session funnel: load complete → first input → first reveal → match end | The onboarding funnel is where D1 is won or lost (Roblox model) |
| Drop-off timestamp within every session | Curves, not averages — find the broken step |
| D1 / D7 / D30 by platform (desktop/mobile, portrait/landscape) | Mobile problems hide in blended numbers (Poki guidance) |
| Bounce (< 10 s sessions) and first-session exits | First-impression failures are load/FTUE, not gameplay |
| Rematch rate per session and per player | The project's primary kill criterion (>50% target) |
| Match duration distribution vs. the 3–6 min target | Session-fit is structural (Section 5) |
| Commit-phase time distribution | Are phases respecting a multitasking audience? |
| "Loss attribution" quick survey (one tap: "what would you change?") | The dossier's explainable-loss gate, measured |
| AI-backfill share of matches | Cold-start health metric |
| Challenge-link sends/opens | Bring-a-friend loop health |
| Streak-active players, natural vs. enticed session share | Welfare monitoring (Section 10) |
| Cosmetic unlock rate and use | Meta health without power creep |

---

# 12. Source index

| # | Source | Type | Used for |
|---|---|---|---|
| 1 | [Journal of Contemporary Marketing Analysis — Dopamine Loops and Player Retention](https://www.jcoma.com/index.php/JCM/article/view/352/192) | Academic (qualitative) | Retention mechanisms inventory, ethics |
| 2 | [Utrecht University — Daily Quests or Daily Pests?](https://research-portal.uu.nl/ws/files/140472596/3549489.pdf) | Academic (mixed-methods survey) | Engagement rewards benefits/pitfalls |
| 3 | [Duolingo — Improving the streak](https://blog.duolingo.com/improving-the-streak/) | Industry case | Streak mechanics, A/B results |
| 4 | [Duolingo — Friend Streak product lessons](https://blog.duolingo.com/product-lessons-friend-streak/) | Industry case | Passive social accountability, prototyping |
| 5 | [guul.games — How games form habits](https://guul.games/blog/how-games-hook-us-the-psychology-of-habit-forming-engagement) | Design theory | Hook Model, Zeigarnik effect |
| 6 | [PMC — Psychological mechanisms in video game monetization](https://pmc.ncbi.nlm.nih.gov/articles/PMC13371737/) | Academic review | Loss aversion, FOMO, variable rewards, risks |
| 7 | [Genzopia — Player retention statistics 2026](https://www.genzopia.com/blog/player-retention-engagement-statistics-2026) | Aggregated platform data | D1/D7/D30 benchmarks |
| 8 | [Playkovo — Retention metrics for HTML5 developers](https://playkovo.com/developers/blog/retention-metrics-html5-game-developers) | Industry guide | Web-game metrics guidance |
| 9 | [Poki — Easy access and onboarding](https://developers.poki.com/guide/easy-access) | Platform documentation | FTUE requirements, progressive loading, portrait |
| 10 | [Poki — What makes a high-quality browser game](https://poki.com/blog/what-makes-high-quality-browser-game) | Platform report | Load-time case study, visual polish, rewarded ads |
| 11 | [Game Developer — Curse of the indie multiplayer game](https://www.gamedeveloper.com/business/a-unique-solution-to-the-curse-of-the-indie-multiplayer-game-) | Industry case | Cold-start problem, Gun Monkeys solution |
| 12 | [Heroic Labs — Meta progression in games](https://heroiclabs.com/blog/what-is-meta-progression-in-games/) | Design theory | Horizontal vs vertical progression, nested loops |
| 13 | [Heroic Labs — What is a meta loop](https://heroiclabs.com/blog/what-is-meta-loop-in-game-design/) | Design theory | Session/daily/weekly/seasonal clocks |
| 14 | [INRIA/HAL — That Sound's Juicy!](https://inria.hal.science/hal-04144377/document) | Academic (experiment) | Juicy audio effects on experience |
| 15 | [Roblox Creator Docs — Onboarding](https://create.roblox.com/docs/en-us/production/game-design/onboarding) | Platform documentation | FTUE funnel, teaching the core loop |
| 16 | [ACM PACM HCI — Control input metrics and game feel](https://dl.acm.org/doi/10.1145/3831322) | Academic (experiment) | Game feel measurability |
| 17 | [Poki — 2026 State of Web Gaming report](https://poki.com/blog/state-of-web-gaming-report-2026) | Platform study | Session length, frequency, social play, funnel data |
| 18 | [KAIST / WWW'17 — Achievement and Friends](https://ar5iv.arxiv.org/html/1702.08005) | Academic (log analysis) | Friends as retention predictor |
| 19 | [DiVA — Social features in mobile multiplayer games](https://www.diva-portal.org/smash/get/diva2:1291650/FULLTEXT01.pdf) | Thesis | Friend/clan feature design |
| 20 | [Sailer et al. 2017 — How gamification motivates](https://gwb.schule.at/pluginfile.php/195975/mod_folder/content/0/Sailer%20et%20al_2017.pdf) | Academic (experiment) | Which elements satisfy which needs |
| 21 | [arXiv — Leaderboard effects in Quantum Moves](https://arxiv.org/ftp/arxiv/papers/1707/1707.03704.pdf) | Academic (natural experiment) | Leaderboards don't help by default |
| 22 | [Applixir — Web game monetization benchmarks](https://www.applixir.com/blog/web-game-monetization-benchmarks-arpu-cpms-and-rewarded-ad-engagement-rates/) | Vendor data | Web D1 retention range |

## Limitations

- Retention benchmark figures are secondary aggregations of platform reports; they set context, not targets.
- The Duolingo results are from language learning, not games; transfer to competitive strategy is plausible but untested.
- Sailer et al. used a work simulation, not a game. The Quantum Moves leaderboard study is one genre. The juicy-audio study is one arcade game with n=61.
- No source in this file proves ROOST or TOLL will be fun or habit-forming. They supply mechanisms and measurements. The dossier's rule stands: mechanics are hypotheses until playtested.
