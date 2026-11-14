# VORAVA — Competitive Gameplay Redesign

> **Direction update — 13 November 2026:** The shared-object relay recommendation below is retained as a record of the earlier comparison, but it is no longer the assumed first prototype. The user-directed living-world territorial strategy in [VORAVA Core Vision](VORAVA_CORE_VISION.md) now takes priority: a zoomable planetary map, expansion, land and resource contests, attacks and defense, fortification, and forecastable natural events. Do not combine the relay and territorial systems by default. Treat them as distinct game-loop hypotheses and test the living-world direction first.

**Prepared:** 13 November 2026  
**Status:** Exploratory design brief; no core rules approved  
**Purpose:** Replace the current abstract control-model direction with a more competitive, understandable, opponent-driven game concept.

> **Current recommendation:** Paper-prototype a small-team, shared-object relay contest first. Keep two mechanically different alternatives alive long enough to challenge the recommendation. Do not build production code, final art, factions, or ranked infrastructure until the core match produces clear decisions and voluntary rematches.

## 1. Trigger and evidence boundary

The three Stage 1 control experiments were mechanically functional, but the first direct player reaction was that the rules were difficult to understand and the gameplay was not fun. That is one player's response, not a representative study or proof that every region-, route-, or objective-based game is inherently weak.

It is still sufficient to stop treating those exact experiments as leading candidates for the final game. They are frozen as research artifacts. Do not spend more time polishing their interfaces or tuning their scoring as though that will solve the underlying problem.

The next design needs a different source of tension: **players must create opportunities, read an opponent's intentions, and actively answer those intentions.** The map must shape those interactions rather than merely host a scoring ledger.

## 2. Competitive product thesis

VORAVA should aim to be a **skill-based head-to-head strategy competition played across distinctive geography**.

The player fantasy is not selected yet. The mechanical promise is:

> Win because you read the map, anticipate the other player, coordinate your pieces, and execute a better plan under pressure.

The initial target is 1v1. That is a design constraint for the first playable core, not a decision that teams or other formats can never exist.

### What "competitive" means here

- **Skill expression:** better spatial reading, timing, planning, adaptation, coordination, and opponent modelling should improve results.
- **Opponent dependence:** a good move is good partly because of the opponent's current position and likely response. Private optimization against an empty board is not enough.
- **Counterplay:** powerful actions create readable threats and leave the opponent meaningful ways to respond.
- **Fairness:** equivalent skill should have equivalent winning opportunity across mirrored starts and map sides.
- **Viable strategies:** several approaches should remain useful at high skill. One automatic opening or universal action is a design failure.
- **Recoverable pressure:** a player who falls behind can still make a meaningful play, but earlier good decisions must continue to matter.
- **Clarity:** players and spectators should be able to tell what each side is trying to do, what is threatened, and why a result occurred.
- **Competitive integrity:** no pay-to-win power, hidden match-affecting randomness, or progression advantage in ranked play.

## 3. Principles the new core must satisfy

### 3.1 The goal must be obvious before the rules are mastered

A new player should be able to answer, in plain language:

1. What am I trying to do?
2. What can my opponent do to stop me?
3. What changed because of my last move?
4. What are two plausible things I could try next?

If players cannot mentally simulate one or two turns, the rules or feedback are too opaque.

### 3.2 Make every action compete with another action

Avoid a system where every piece can take its best available action for free. That creates a long checklist of low-stakes moves.

Use a small shared command budget, a limited number of active pieces, or another clear opportunity cost. The player should have to choose what *not* to do. The cost must create strategic tension, not leave a player unable to participate.

### 3.3 Make moves depend on the opponent

At least one important dimension of a decision should change because of the opponent's position, declared threat, previous tendency, or likely next move.

A useful test: if the opponent were removed from the board, would the same move still be obviously optimal? If so, the game may be a solo route puzzle wearing a multiplayer label.

### 3.4 Telegraph high-impact plays

A strong play should usually have a visible setup, travel time, commitment, or positional tell. The opponent should have more than one possible response when practical. Instant, unanswerable effects can feel unfair even when mathematically balanced.

### 3.5 Give the match a middle, not just an opening and a score screen

The game needs:
- an early contest that starts quickly;
- a middle phase where plans, positions, and pressure develop;
- late-match opportunities that can still change the result;
- a clear ending once a decisive advantage is earned.

Avoid a match where the winner is obvious early and both players simply continue executing the same plan.

### 3.6 Keep the first competitive ruleset symmetric

Start with equal pieces, equal action options, mirrored starts, and disclosed map states. This lets skill and strategy explain the result. Asymmetric factions, character kits, and complex drafts can be reconsidered after the symmetric core is compelling and measurable.

### 3.7 Prefer controlled uncertainty to random outcomes

The leading timing hypothesis is simultaneous commitment and reveal: both players choose within the same window, then the game resolves their declared actions in a deterministic order. This can create prediction and bluffing without relying on dice or reaction speed. It remains a hypothesis; a sequential alternative should be tested if simultaneous resolution makes outcomes hard to understand.

## 4. Three candidate gameplay directions

These are different core verbs, not renamed versions of the old three control models.

### A. Shared-object relay — first prototype priority

**One-sentence pitch:** Both players command a small team around one contested moving object, trying to carry or pass it through a scoring gate while anticipating the opponent's attempts to intercept, block, and force a reroute.

**Core pieces:** A small, equal team for each player and one shared neutral object, temporarily called the Pulse. The final theme and terminology are deliberately open.

**Draft match loop:**

1. A scoring gate and the legal map connections are clearly shown.
2. Each player assigns a limited number of commands across their team. Candidate verbs are move, pass/receive, screen, and challenge.
3. Both players lock their choices.
4. Orders reveal together and resolve under a deterministic, previewable sequence.
5. The Pulse changes hands, advances, becomes loose, or reaches a gate.
6. A successful delivery scores; the teams reset into a new contested situation and the next scoring gate or route becomes active.

**Where the skill lives:** creating passing angles, drawing a defender toward one lane, shifting to another, protecting a receiver, deciding when to spend commands, and predicting the opponent's response.

**Why it fits the maps:** The Long Wind supports center-versus-flank feints; The Threaded Isles makes crossings and handoffs valuable; The Divided Current supports branch-and-rejoin routes; The Black Divide creates pass selection; The Still Mirror emphasizes precise local routing; The Copper Steps tests vertical transitions and lateral rotations.

**Competitive strengths:** an obvious objective, immediate opponent interaction, visible threats, natural multi-piece coordination, and events that spectators can understand.

**Primary risks:** it could collapse into a familiar ball-sport or capture-the-flag clone; one carrier could dominate all decisions; possession could become repetitive; a single chokepoint could create lockouts. The test must show that off-objective movement and team coordination matter, that multiple routes remain credible, and that a player can recover possession through a skillful read rather than a random bounce.

**What would falsify it:** players describe each turn as simply chasing the Pulse; one route or one action dominates; the carrier has no interesting choices; or players cannot explain why an interception or score occurred.

### B. Formation breakthrough — high-ceiling alternative

**One-sentence pitch:** Each player commands a small set of mobile pieces and tries to assemble a temporary formation that opens a scoring lane, while the opponent reads the setup and breaks or redirects it.

**Draft match loop:**

1. Both players see a small set of possible scoring lanes or gates.
2. Each side allocates a limited command budget across a few pieces.
3. The player chooses between advancing a setup, supporting a teammate, preserving flexibility, or threatening a different lane.
4. The opponent sees enough positional evidence to anticipate the likely play and choose a response.
5. Both orders resolve. A completed formation that survives the response window creates a scoring opportunity; a disrupted setup forces a pivot.

**Where the skill lives:** coordinated movement, spacing, feints, setup timing, baiting a counter, and choosing which threat to make credible.

**Competitive strengths:** potentially excellent skill expression and opponent reading; natural reasons to learn maps and develop different play styles.

**Primary risks:** "formation" may be too abstract; players may not understand what counts as a successful play; too many special cases could turn the system into a rules puzzle. The scoring pattern must be visually obvious and the basic action set must remain very small.

**What would falsify it:** players need a long explanation before seeing a meaningful move; the best formation is obvious and repetitive; or the counter-response is either impossible or automatic.

### C. Route contract — strategic planning alternative

**One-sentence pitch:** Players race to complete multi-step expeditions across the map, choosing a route and sequence of checkpoints while using mobile pieces to contest, delay, or redirect the opponent's plan.

**Draft match loop:**

1. A small set of public route contracts is available.
2. Players choose which contract to pursue and allocate their limited actions to its next step.
3. Each route requires more than reaching one point: the player must complete a sequence or connect separated map features.
4. The opponent can contest key transitions, occupy a shortcut, or switch to a different contract.
5. Completion scores immediately and changes which future routes are attractive.

**Where the skill lives:** choosing an efficient but defensible sequence, forecasting the opponent's path, switching plans before sunk effort becomes fatal, and contesting shared bottlenecks.

**Competitive strengths:** uses map topology deeply and gives players medium-term plans beyond a single move.

**Primary risks:** it may feel like two players solving route puzzles in parallel; contract text can create cognitive overhead; the game may reward memorizing the fastest route more than reading the opponent.

**What would falsify it:** players mostly optimize their own routes independently; contract instructions are harder to understand than the board; or a map has one dominant route order.

## 5. Comparative scorecard

Scores are **design estimates for prioritizing prototypes**, not playtest results. 1 = weak; 5 = strong.

| Criterion | Weight | Shared-object relay | Formation breakthrough | Route contract |
|---|---:|---:|---:|---:|
| First-minute clarity | 20% | 5 | 3 | 4 |
| Direct opponent interaction | 20% | 5 | 5 | 3 |
| Skill ceiling potential | 20% | 4 | 5 | 4 |
| Uses distinct map topology | 15% | 5 | 4 | 5 |
| Recovery and plan-switching | 10% | 4 | 4 | 3 |
| Spectator readability | 10% | 5 | 3 | 4 |
| Low prototype risk | 5% | 3 | 2 | 3 |
| **Weighted estimate** | **100%** | **4.55 / 5** | **4.00 / 5** | **3.80 / 5** |

### Decision from the scorecard

**Prototype A first.** Its main advantage is that the goal and opponent relationship are immediately legible. It also creates several visible forms of interaction without requiring a large unit roster or an economy.

Do not interpret this as approval of a sports clone, final theme, or final rules. Prototype B remains the serious alternative if A proves too familiar or too possession-centric. Prototype C remains a lower-priority alternative if A and B fail to create compelling longer-term planning.

Static marker accumulation on regions, routes, or fixed objectives is not a fourth finalist. Those exact Stage 1 versions are parked.

## 6. First paper prototype brief: Shared-object relay

This is the next experiment to write and run. It is intentionally specific enough to test, but not yet a complete ruleset.

### 6.1 Test question

Can a simple team-and-Pulse contest create frequent, understandable moments where one player sets up a scoring threat, the other reads it and responds, and both players see why the result occurred?

### 6.2 Starting assumptions to test

- Players: 2.
- Teams: equal number of mobile pieces; start with 3 per side.
- Object: one shared neutral Pulse.
- Map: The Long Wind first, then one structurally different map if the first test shows promise.
- Information: all piece positions, Pulse possession, active gate, and legal connections are public.
- Commands: a small shared command budget per resolution beat; start with 2 commands per player as a test value.
- Timing: simultaneous hidden commitment followed by public reveal and deterministic resolution.
- Randomness: none in the first test.
- Match goal: a small number of successful deliveries, initially first to 3 as a test value.
- Roles: identical pieces at first; no factions, upgrades, loadouts, or progression power.

Every number above is a prototype parameter, not a locked balance decision.

### 6.3 Minimal action vocabulary

Test only four verbs initially:

| Verb | Intended job | Required rule question |
|---|---|---|
| Move | Change a piece's position through an open connection | What movement range is readable without counting tedious steps? |
| Pass | Transfer the Pulse to an eligible teammate | What makes a pass legal, interruptible, or safe? |
| Screen | Temporarily protect a lane or teammate's receiving space | What exact threat does this answer, and how is it shown? |
| Challenge | Contest the carrier or a receiving space without a random outcome | What visible positional condition makes the challenge succeed? |

Do not add special abilities until these verbs produce interesting choices. Do not give each piece a unique ability just to manufacture variety.

### 6.4 Required worked examples before human testing

Write at least four complete turn examples:

1. **Obvious opening:** a new player advances and attempts a straightforward pass.
2. **Feint and switch:** one player threatens the center, draws a response, then uses a flank.
3. **Defensive read:** the defender predicts the receiving lane and chooses a counter.
4. **Trailing-player recovery:** a player behind can change the geometry or force a new route rather than repeating a losing contest.

In every example, state both players' legal alternatives before orders are revealed, then show the exact resolution and why it happened.

### 6.5 First playtest acceptance gates

Do not build a digital prototype until a paper test demonstrates all of the following:

- A first-time player can explain the objective and the four action verbs after a short demonstration.
- Both players can identify at least two plausible actions from a normal midgame position.
- Players can explain at least one successful prediction or counterplay.
- At least two map routes are strategically credible; the shortest route is not always best.
- A player who loses possession still has meaningful actions.
- No action or opening dominates across the tested replies.
- Both players can explain the final score and the key decisions that caused it.
- Players voluntarily request another match or can name a concrete strategy they want to try next.

A polite "that was fine" is not enough. The strongest signal is a player immediately wanting to test a different plan against the same opponent.

### 6.6 Immediate failure conditions

Stop and redesign the core before adding content if:
- the match becomes repetitive possession chasing;
- players make moves without being able to say what trade-off they chose;
- resolution surprises players because the rules are hidden or ambiguous;
- losing control of one crossing removes nearly all options;
- one player can score before the other has a meaningful response;
- the game depends on many special cases to create excitement.

## 7. Competitive structure: later layers, not substitutes for fun

These are product requirements to consider after the core loop works. They are not a reason to build ranked infrastructure now.

| Layer | Initial direction | Gate before implementation |
|---|---|---|
| Ranked mode | 1v1 rating with no gameplay power unlocks | Stable rules, tested seat fairness, enough viable strategies |
| Match format | Short set or single match, to be tested | Match length and rematch data |
| Map pool | Shared map pool, with map choice or ban only after maps are individually viable | Mirrored starts, map parity, no dominant map-specific exploit |
| Replays | Deterministic action log with readable resolution timeline | Stable command schema and deterministic engine |
| Competitive review | Post-match breakdown of turning points and alternative choices | Players can understand why outcomes occurred |
| Spectating | Clean view of goals, threats, command reveal, and scoring events | A spectator can follow the contest without a tutorial |
| Teams | Consider 2v2 or team play later | Core 1v1 interaction remains readable when multiple players coordinate |
| Drafts and asymmetry | Deferred | Symmetric baseline has demonstrated depth; draft adds counterplay, not pre-match imbalance |

## 8. Map design implications

The six maps remain strategic assets, but they should support a shared core interaction rather than a set of static control experiments.

- **The Long Wind:** test whether center and flanks support credible feints and switches.
- **The Threaded Isles:** test whether several crossings allow meaningful route selection without making one crossing mandatory.
- **The Divided Current:** test whether branching and rejoining paths reward commitment while preserving a way to pivot.
- **The Black Divide:** test whether the three passes create distinct decisions without creating a permanent choke lock.
- **The Still Mirror:** test whether tighter local corridors remain readable and create clever timing rather than accidental blockages.
- **The Copper Steps:** test whether ramps and lateral traverses create different routes without relying on hidden elevation bonuses.

The Long Wind is the first learning map, not the only map that matters. Any candidate that is only interesting on that one graph is not ready.

## 9. Research translation and source limits

The following sources shape the design tests. They are not proof that the proposed relay game will be fun.

- [Collins et al., Nature (15 July 2026), "People use fast and flat simulation to reason about new games"](https://www.nature.com/articles/s41586-026-10722-1). Across more than 1,000 participants and 121 two-player strategic board games, the authors model novice reasoning as quick, goal-directed mental simulation: assess progress toward one's own goal and interference with the opponent's progress. **Design translation:** make the goal and the effects of actions easy to mentally simulate. The study's tested games were a specific family of abstract grid games, so do not generalize its findings as a universal fun formula.
- [David Sirlin, "Balancing Multiplayer Games, Part 1: Definitions"](https://www.sirlin.net/articles/balancing-multiplayer-games-part-1-definitions). Competitive depth needs multiple viable options and decisions that depend on the opponent's behavior, not just optimizing a private build. **Design translation:** test counters, alternative lines, and whether high-level play collapses into one repeated action.
- [Stephen Dewhurst, "Galactic Reign: Competitive Depth on Mobile Platforms"](https://www.gamedeveloper.com/design/galactic-reign-competitive-depth-on-mobile-platforms). The designer describes how limiting system complexity, constraining a small number of meaningful pieces, creating early conflict, and making consequences visible can preserve strategic depth. **Design translation:** few pieces and few verbs can create depth when they interact; do not add feature count as a substitute.
- [Soren Johnson, "Old World Designer Notes #1: Orders"](https://www.designer-notes.com/page/7/). Johnson explains how a shared command economy creates an opportunity cost that avoids routine "every unit moves" decisions. **Design translation:** every command should compete with another command for attention or tempo.
- [Last Regiment, "Why is the game not fun?"](https://www.indiedb.com/games/last-regiment/news/last-regiment-dev-blog-9-why-is-the-game-not-fun). The developer's candid postmortem identifies missing midgame goals, weak agency, excessive rules burden, and outcomes that become obvious too early. **Design translation:** the match needs meaningful middle-phase progress and understandable options without an inevitable early verdict.
- [Philipp Stenger, "Creating counterplay in a turn-based environment"](https://philippstenger.com/research/creating-counterplay-in-a-turn-based-environment/). This student research paper argues that high-impact effects in turn-based play need a readable setup and response window. **Design translation:** telegraph powerful plays, then give the opponent interesting answers. Treat this as a design hypothesis, not settled empirical law.

## 10. Decisions deliberately left open

This brief does not approve:
- the final title, theme, narrative, or art direction;
- final player count beyond the first 1v1 test;
- turn-based, simultaneous, or real-time timing;
- exact team size, movement range, or command budget;
- exact resolution priority for contested moves;
- whether the Pulse can be dropped, recovered, or passed in particular states;
- exact scoring gates, match length, or reset conditions;
- terrain costs, height effects, or special map rules;
- factions, unique abilities, character progression, or drafts;
- ranked rating, seasons, matchmaking, or tournament rules;
- production architecture or deployment.

These are open because they need prototype evidence, not because they were forgotten.

## 11. Next work sequence

1. Write a one-page plain-language rules sheet for the relay idea.
2. Draw one Long Wind board with piece positions, Pulse, open routes, and scoring gates.
3. Write the four worked turn examples from Section 6.4.
4. Adversarially test legal actions, edge cases, stalling, repeated possession loops, and route lockouts.
5. Run short paper matches with voluntary pairs and record comprehension, meaningful decisions, opponent-dependent choices, loss attribution, and rematch intent.
6. If the relay passes, build a barebones digital prototype using a new isolated rules engine. If it fails, move to Formation Breakthrough rather than dressing up the relay with more mechanics.

**No production code is authorized by this brief. The next artifact should be a rules sheet and worked examples, not another polished workbench.**
