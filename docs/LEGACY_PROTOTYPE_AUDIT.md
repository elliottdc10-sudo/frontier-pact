# Legacy Prototype v1 — Phase 0 Audit

**Record type:** implementation characterization, not a final rules specification  
**Audit date:** 13 November 2026  
**Audited baseline:** `index.html` at commit `894ea4e673e0c259e545f7e28ba787b65d654e12`  
**Prototype blob:** `4559cdc05c9471df77cfe64c965fc071ec738e3a`  
**Status:** source audit and seven fixture groups verified; legacy design approval remains open

> This document records what the current prototype implements. It does not approve those mechanics for VORAVA. A behavior can be deterministic and still be accidental, unfair, or unsuitable for the final game.

## 1. Executive summary

Legacy Prototype v1 is a single-page HTML/CSS/JavaScript territorial strategy demo. Its simulation, AI, time loop, state, rendering, and input handlers all live in `index.html`.

It currently implements:

- a fixed 25-region, 5-by-5 offset-hex-style board;
- four factions in Free-for-all and team modes, and two active factions in Duel;
- capital-rooted connected supply;
- treasury and manpower income;
- recruitment, fortification, depot construction, and adjacent-region marches;
- delayed arrival and deterministic garrison-versus-defense combat;
- three simple AI opponents;
- a player-side victory/defeat check;
- a one-second browser interval that advances the simulation.

It does **not** implement a replay format, a configurable/random map generator, human multiplayer, diplomacy, fog of war, terrain effects, a server-authoritative match, or an automated headless runner. The three mode buttons are real setup differences, but they do not represent distinct, fully specified competitive modes.

The prototype should remain playable and unchanged during this characterization pass. No gameplay code was changed for this audit.

## 2. Mutable state inventory

### 2.1 Match-level state

| Variable | Meaning in the current code | Reset behavior |
|---|---|---|
| `mode` | `ffa`, `duel`, or `teams` | Set by mode picker / setup |
| `selected` | Selected region ID for the UI | Reset to null |
| `target` | Adjacent target region ID for the UI | Reset to null |
| `paused` | Stops simulation steps when true | Reset false by setup; set true after initial page setup |
| `ended` | Stops simulation steps after player-side terminal check | Reset false |
| `tick` | Integer simulation-step counter | Reset to zero |
| `gold` | Player treasury | Reset to 120 |
| `manpower` | Player recruitment resource | Reset to 80 |
| `logs` | Recent event-feed entries; capped at nine | Cleared |
| `timer` | Browser interval handle | Previous interval cleared; new 1,000 ms interval installed |

### 2.2 Region state

Each of the 25 region objects contains:

| Field | Meaning |
|---|---|
| `id`, `q`, `r` | Stable row-major ID and offset-grid coordinates |
| `owner` | `player`, `red`, `gold`, `violet`, or `neutral` |
| `units` | Current garrison count |
| `fort` | Fortification level |
| `depot` | Whether the region has a depot |
| `capital` | Whether the region is one of the faction capitals |
| `capitalFaction` | Original capital faction; assigned during setup and retained when the capital changes owner |
| `terrain` | Fixed display label; it has no current rules effect |
| `name` | Fixed display name |

### 2.3 Other simulation state

- `aiFunds`: separate treasury values for Redmere, Sunreach, and Violet Crown. Each starts at 70.
- `marches`: ordered pending-march records containing `from`, `to`, `owner`, `units`, and `eta`.
- A log entry contains tick, message, and visual severity type.
- UI counters, colors, labels, SVG, DOM nodes, toast state, and modal visibility are presentation state, not independent rules state.

### 2.4 Unused or misleading implementation details

- The `key(q,r)` helper is defined but unused.
- The local `i` parameter in the active-faction setup loop is unused.
- The variable named `seed` is not a random seed. It is a fixed list of five region IDs that receive eight starting units.
- No random-number generator is used anywhere in the current match setup or combat.

## 3. Board, topology, region IDs, and map setup

### 3.1 Topology

The board contains 25 regions in five rows and five columns. IDs are assigned row-major: ID = row × 5 + column. The map uses offset-grid coordinates for drawing and converts them to axial-like coordinates for adjacency checks:

- offset position: `q = column`, `r = row`;
- conversion used by the code: `axialQ = q - floor(r / 2)`, `axialR = r`;
- two regions are adjacent when the maximum of `abs(dq)`, `abs(dr)`, and `abs(dq + dr)` equals one.

Adjacency is computed from coordinates each time. The code does not store a separate edge list. Each region can have two, three, four, five, or six neighbors because the rectangular board truncates the hex topology at its boundaries.

### 3.2 Complete region catalogue

The adjacency column lists region IDs, not names. The terrain label is assigned by the fixed expression `terrain[(id * 7 + floor(id / 3)) % 5]`, using Plains, Forest, Highlands, Riverlands, Farmland in that order.

| ID | Offset (q,r) | Region | Terrain | Adjacent IDs | Initial garrison |
|---:|---:|---|---|---|---:|
| 0 | (0,0) | Ashford | Plains | 1, 5 | 42 when active capital |
| 1 | (1,0) | Northwatch | Highlands | 0, 2, 5, 6 | 0 |
| 2 | (2,0) | Greyfen | Farmland | 1, 3, 6, 7 | 0 |
| 3 | (3,0) | Stonepass | Highlands | 2, 4, 7, 8 | 0 |
| 4 | (4,0) | Dunmere | Farmland | 3, 8, 9 | 42 when active capital |
| 5 | (0,1) | Westreach | Forest | 0, 1, 6, 10, 11 | 5 |
| 6 | (1,1) | Ironwood | Farmland | 1, 2, 5, 7, 11, 12 | 8 |
| 7 | (2,1) | Marlowe | Forest | 2, 3, 6, 8, 12, 13 | 0 |
| 8 | (3,1) | Kingsfall | Riverlands | 3, 4, 7, 9, 13, 14 | 8 |
| 9 | (4,1) | Eastbank | Forest | 4, 8, 14 | 0 |
| 10 | (0,2) | Briar Glen | Riverlands | 5, 11, 15 | 0 |
| 11 | (1,2) | Red Hollow | Plains | 5, 6, 10, 12, 15, 16 | 0 |
| 12 | (2,2) | Longford | Riverlands | 6, 7, 11, 13, 16, 17 | 8 |
| 13 | (3,2) | Crownsedge | Plains | 7, 8, 12, 14, 17, 18 | 0 |
| 14 | (4,2) | Thornfield | Highlands | 8, 9, 13, 18, 19 | 5 |
| 15 | (0,3) | Highmere | Plains | 10, 11, 16, 20, 21 | 0 |
| 16 | (1,3) | Goldcrest | Highlands | 11, 12, 15, 17, 21, 22 | 8 |
| 17 | (2,3) | Fallow End | Farmland | 12, 13, 16, 18, 22, 23 | 0 |
| 18 | (3,3) | Rookhaven | Highlands | 13, 14, 17, 19, 23, 24 | 8 |
| 19 | (4,3) | Blackwater | Farmland | 14, 18, 24 | 0 |
| 20 | (0,4) | Oakridge | Forest | 15, 21 | 42 when active capital |
| 21 | (1,4) | Frostgate | Farmland | 15, 16, 20, 22 | 0 |
| 22 | (2,4) | Sunfield | Forest | 16, 17, 21, 23 | 0 |
| 23 | (3,4) | Wolfsden | Riverlands | 17, 18, 22, 24 | 5 |
| 24 | (4,4) | Last Light | Forest | 18, 19, 23 | 42 when active capital |

The five fixed eight-unit neutral garrisons are IDs 6, 8, 12, 16, and 18. Three additional five-unit garrisons appear at IDs 5, 14, and 23 because the fixed arithmetic condition `(id * 13 + 7) % 9 === 0` is true there. Other neutral regions start with zero units.

### 3.3 Faction starts

| Faction | Start ID | Region | Initial units | Capital |
|---|---:|---|---:|---|
| Player / Your Pact | 0 | Ashford | 42 | Yes |
| Redmere | 4 | Dunmere | 42 | Yes |
| Sunreach | 20 | Oakridge | 42 | Yes |
| Violet Crown | 24 | Last Light | 42 | Yes |

The board is identical in every mode. Duel simply activates two factions; it does not generate a separate map or move the starting positions.

### 3.4 Map-generation findings

This is a fixed board definition, not procedural generation. Region names, coordinates, terrain labels, faction starts, seeded garrisons, and decorative river/ridgeline artwork are all hard-coded. Terrain has no movement, combat, economy, supply, or visibility effect. The decorative river does not block movement or alter adjacency. There is no map seed input and no symmetry/fairness validation.

## 4. Modes: actual implementation differences

| Mode | Active factions | Teams | Actual behavior |
|---|---|---|---|
| FFA | Player, Redmere, Sunreach, Violet Crown | Every faction hostile to every other faction | Four starts; three AI opponents |
| Duel | Player, Redmere | No allies | Only player and Redmere start as capitals; Sunreach and Violet Crown are inactive and their former start regions are neutral |
| 2v2 Teams | All four factions | Player + Sunreach are allies; Redmere + Violet Crown are allies | Three AI factions; shared victory check for the player's team |

Important limits:

- Teams means shared victory and ally filtering in target selection/combat. There is no player-to-player communication, shared command interface, reinforcement command, diplomacy system, or human teammate.
- In FFA and Duel, the player is the only human-controlled faction. Every other active faction is AI-controlled.
- No mode has a distinct map, resource system, action list, or victory-score interface.
- The mode buttons change the active setup before the next match. The prototype does not support changing mode mid-match.
- The names FFA, Duel, and Teams are prototype labels, not validated mode specifications.

## 5. Player actions and input behavior

The player selects a region, then can select an adjacent region as a march target. Clicking the same region clears selection. Clicking a non-adjacent region replaces the current selection. The UI disables actions that fail displayed preconditions, but handlers also perform some defensive checks.

| Action | Preconditions in current code | Cost | State change | Rejection behavior |
|---|---|---:|---|---|
| Select region | Any region ID selected by map click | None | Updates `selected` / `target` UI state | Not applicable |
| Recruit | Selected region is player-owned; treasury ≥ 30; manpower ≥ 12 | 30 gold + 12 manpower | Adds 12 units to selected region | Button disabled for unmet preconditions; handler silently returns if invalid |
| Fortify | Selected region is player-owned; treasury ≥ 45; fort level < 3 | 45 gold | Adds one fort level; maximum shown/allowed is 3 | Button disabled at max level or insufficient gold; handler silently returns |
| Build depot | Selected region is player-owned; treasury ≥ 55; no existing depot | 55 gold | Sets depot true | Button disabled if already built or insufficient gold; handler silently returns |
| March | UI enables the action only when the selected source is player-owned, the selected adjacent target is hostile, and the source has at least 8 units. The click handler itself rechecks source ownership and hostility, then rejects only if the computed send would empty the source; it does not independently recheck adjacency or an 8-unit minimum. | No gold or manpower cost | Sends `max(5, floor(source units × 0.6))`; subtracts those units from source; queues march with ETA 2 | Button disabled for invalid ownership/target or fewer than 8 units; a send that would empty the source produces a toast |
| Pause / resume | Match is not ended for meaningful effect | None | Toggles `paused` | No rejection |
| New match | Button can be clicked at any time | None | Opens the mode-selection modal | It does not pause the running simulation while the modal is open |
| Enter frontier | Mode selected in modal | None | Hides modal and calls setup, resetting match state | Not applicable |

The UI permits building a depot or fortifying an isolated player region. Recruitment is also not conditioned on supply. An isolated depot does not generate current income until it is connected to the player's capital.

The player cannot issue a friendly reinforcement march, retreat, cancel a pending march, transfer resources, negotiate, or directly control an ally. The March handler relies on UI selection state for adjacency and the eight-unit minimum; those are not both independently enforced inside the handler.

## 6. Supply, economy, and reinforcement

### 6.1 Supply

Supply is a breadth/depth-first connectivity search rooted at the faction's capital. A region is supplied only if:

1. a region still owned by that faction is marked as its capital; and
2. the region is reachable from that capital through adjacent regions with the same owner.

Supply does not travel through allies, neutral regions, depots, or enemy territory. Depots do not extend range or create an alternate supply root. If the capital changes owner, the original faction has no capital root, so its connected set becomes empty.

### 6.2 Income and player resources

- Each supplied owned region yields 2 gold per tick.
- A supplied owned region with a depot yields 5 gold per tick instead.
- Therefore a depot adds 3 gold per tick over the normal region yield.
- Player manpower increases each tick by `max(1, floor(player income / 3))`. The minimum of one applies even at zero income.
- The player starts with 120 gold and 80 manpower.
- AI factions start with 70 internal AI funds each. They do not use player manpower.

Income is calculated from currently supplied regions. An isolated depot is not paid. Income is recomputed during each faction's turn; this is a small 25-region prototype, not an optimized economy system.

### 6.3 Passive unit growth

Every fifth tick, every non-neutral, supplied, non-capital region gains one unit. Capitals do not passively gain units. Neutral regions do not gain units. There is no attrition or upkeep.

## 7. Tick order and time behavior

The browser installs `setInterval(step, 1000)`. Each simulation step follows this exact order:

1. Return immediately if paused or ended.
2. Increment the tick counter.
3. Process factions in the fixed order Player, Redmere, Sunreach, Violet Crown. Skip inactive factions.
4. For the player, add current income to gold and add manpower using the minimum-one formula. For each AI, run its AI turn; the AI turn adds its income to its internal funds before deciding whether to recruit or march.
5. If the new tick is divisible by five, add one unit to every supplied, owned, non-capital region.
6. Resolve pending marches, iterating the march array from the last entry toward the first.
7. Check the player's victory/defeat conditions.
8. Render the board and interface.

The display treats every 60 ticks as one displayed day. The displayed time is derived from the integer tick; it is not a wall-clock timestamp.

### 7.1 March timing asymmetry

A player march is queued between ticks with ETA 2. It is decremented on each of the next two calls to the tick resolver and normally resolves on the second subsequent tick.

An AI march is queued from inside its AI turn, before the same tick's call to the march resolver. Its ETA is immediately decremented once during the tick in which it was created, then resolves on the next tick. Therefore an AI march typically resolves one tick earlier than a player march. This is an implementation-order asymmetry, not a documented gameplay rule.

Because the timer relies on browser `setInterval`, background-tab throttling or a suspended browser can make real elapsed seconds diverge from simulation ticks. There is no catch-up accumulator or fixed-step clock. The timer continues waking after a match ends, but `step` returns immediately while ended.

## 8. AI behavior

Each active AI faction:

1. begins with 70 funds;
2. adds its current supply-based income to those funds;
3. identifies its strongest supplied owned region;
4. if funds are greater than 30 and that region has fewer than 34 units, adds 7 units and spends 30 funds;
5. every third tick, scans supplied bases with more than 13 units, strongest first;
6. chooses an adjacent hostile region with the highest target-value score;
7. if the source has at least 5 units to send, sends `floor(source units × 0.42)` and queues an ETA-2 march.

The AI does not fortify or build depots. It does not defend a threatened region with a dedicated policy, evaluate long-range plans, coordinate with allies, or use player manpower. Its target-value score is:

`(capital ? 100 : 0) + (neutral ? 18 : player-owned ? 30 : 10) + (depot ? 6 : 0) - units × 0.45 - fort × 2`

The score is applied only after filtering out non-hostile regions. It does not use terrain, map position, match history, or a strategic memory.

## 9. March arrival and combat resolution

When a march reaches its target:

1. If the target is already owned by the marching faction, or by a non-hostile ally, the marching units are added to the target garrison.
2. Otherwise, defender strength is calculated as:
   - current target units;
   - plus 9 per fortification level;
   - plus 24 if the target is a capital.
3. The attacker captures only when attacking units are **strictly greater** than defender strength. A tie is a failed attack.
4. On capture:
   - remaining force = attacking units − defender strength;
   - new garrison = `max(2, floor(remaining force × 0.72))`;
   - target owner changes to the marching faction;
   - fort level decreases by one, minimum zero;
   - depot is removed;
   - capital flag and original capital-faction marker remain.
5. On a failed attack:
   - new defender garrison = `max(1, floor(defender strength − attacking units × 0.65))`;
   - ownership, fortification, depot, and capital status remain unchanged.

There is no combat randomness, terrain modifier, casualty event log for every battle, retreat, pursuit, siege, or damage-over-time system. Pending marches are not cancelled if their origin is captured.

If several marches resolve on the same tick, reverse-array iteration determines their processing order. A later-inserted march is resolved before an earlier-inserted one. Each arrival observes the state left by the previous arrival, so same-target arrivals are not resolved simultaneously.

## 10. Victory and defeat checks

The prototype checks only the human player's result:

**Player victory** occurs if any of these conditions is true:

- the player or a player-team ally owns an enemy capital whose original capital faction is hostile to the player;
- the player personally owns at least 15 of 25 regions;
- in Teams mode, the player-plus-Sunreach team collectively owns at least 15 regions.

**Player defeat** occurs only when the player's original capital is no longer player-owned **and** the player owns zero regions.

Consequences of the current implementation:

- Losing the capital while retaining another region does not immediately end the match.
- Enemy AI factions do not receive a symmetric victory check of their own.
- The game does not have a draw, match timer, surrender, tie-break, or stalemate resolution.
- In Teams mode, the solo-player 15-region condition can trigger independently of the shared-team 15-region condition.

These conditions are observed implementation behavior, not approved VORAVA win rules.

## 11. Ambiguities, likely defects, and unapproved behavior

The following items must remain visible during extraction. They should not be silently treated as intentional final design.

| ID | Finding | Why it matters | Phase 0 classification |
|---|---|---|---|
| L-01 | AI marches lose one ETA tick in the same step in which they are created; player marches do not | AI and player attacks have different effective travel time | Likely implementation defect |
| L-02 | Only the human player's terminal state is evaluated | AI factions can capture the player's capital without a symmetric AI match-win state | Likely incomplete prototype logic |
| L-03 | Defeating the player's capital is not enough if the player still owns another region | Capital loss has no immediate terminal effect | Observed rule; intent unknown |
| L-04 | Teams has one AI-controlled ally but no communication or cooperative commands | "Shared victory" is not equivalent to a complete co-op/team mode | Prototype limitation |
| L-05 | Terrain labels and decorative river artwork have no simulation effect | Visual geography may imply rules that do not exist | UI/rules mismatch risk |
| L-06 | A depot can be built while isolated, but produces no income until supplied | UI says income increased immediately, even though actual income may remain unchanged | Likely feedback defect |
| L-07 | Failed combat converts fort/capital defense bonuses into surviving unit count through the defender remainder formula | Static defense can become garrison units while fort/capital bonuses remain | Likely combat-model defect |
| L-08 | A successful capture floors the survivor count at two even when the arithmetic remainder would yield fewer than two | Captures can create a minimum garrison not directly supported by remaining strength | Likely arithmetic/intent question |
| L-09 | Same-tick march arrivals resolve in reverse queue order, not simultaneously | Queue insertion order can decide ownership and later battle strength | Deterministic but potentially unintended resolution rule |
| L-10 | New match opens the modal without pausing the current match | The old simulation continues while the modal is visible | Likely UI/lifecycle defect |
| L-11 | SetInterval drives the simulation without catch-up or fixed-step control | Background throttling changes real-time pacing | Known timing limitation |
| L-12 | No map seed, RNG, replay log, or saved initial configuration exists | Current matches cannot be reconstructed from a formal replay artifact | Missing infrastructure |
| L-13 | Map is fixed, with no generated variants or seat/map rotation | Current code provides no evidence of map-generation fairness | Scope limitation |
| L-14 | Neutral regions count as hostile to every faction; allies are non-hostile in Teams | Important for action legality and march arrival | Baseline behavior; requires explicit design review |
| L-15 | Recruitment and depot/fort construction do not require supply | Isolated holdings can still be developed using stored player treasury/manpower | Baseline behavior; intent unknown |
| L-16 | `capitalFaction` is not cleared when all region fields are reset, although `capital` is cleared | Stale metadata remains on inactive former capital regions; current checks gate on the capital flag | Cleanup issue, currently masked by the flag |
| L-17 | March's eight-unit availability rule and adjacency rule are enforced by UI state, not fully repeated in the click handler | Direct invocation of the handler can bypass UI-only validation | Validation-boundary weakness; future core must validate commands independently |
| L-18 | In Teams mode, defeat is checked against Player-owned regions, not allied-team holdings | Player can be declared defeated after losing its own last region even while Sunreach still controls territory | Observed terminal asymmetry; likely design issue requiring an explicit team-mode decision |

Other gaps: no fog of war, visibility rules, diplomacy, trade, player-to-player input, objective contesting, map variants, match persistence, surrender, reconnect, server authority, anti-cheat, or production telemetry. These are not secretly implemented by the current UI.

## 12. Legacy behavior versus VORAVA design decisions

This audit deliberately separates three categories:

1. **Observed baseline behavior:** a reproducible fact about this file, useful for regression characterization.
2. **Suspected defect or incomplete behavior:** something to preserve as a test probe, not automatically reproduce as a rule.
3. **Unresolved design question:** something the final VORAVA ruleset must decide through the Gameplay Decision Log and testing.

The baseline fixtures are not approvals. Defect probes should remain visible until a decision explicitly fixes or accepts the behavior. The core Gameplay Specification remains framework-only and must not be overwritten with legacy values merely to make extraction convenient.

## 13. Extraction map: prototype responsibilities to future boundaries

| Current function / state | Current responsibility | Intended destination |
|---|---|---|
| Region objects, owner, units, fort, depot, capital fields | Mutable match data | Core state schema |
| mode and faction relationships | Active roster and hostility/alliance rules | Versioned rules configuration / faction relationship model |
| coords, axial conversion, adjacency, starts, region catalogue | Map definition and graph topology | Immutable map definition and topology module |
| terrain and names | Region metadata / presentation labels | Map content manifest; terrain effects only if separately approved |
| connected, supplied | Capital-rooted connected-component traversal | Core supply system |
| income and player resource updates | Economy and resource transitions | Core economy system |
| recruit, fortify, depot handlers | Direct UI mutation and action validation | Typed commands plus core validation and transition functions |
| player March handler | Send calculation and march queue mutation | March command validation and movement system |
| aiFunds, aiTurn, targetValue | Opponent policy and AI resource bookkeeping | Separate agent policy submitting commands to the core |
| step | Tick orchestration | Deterministic core step function with explicit ordering |
| marches, resolveMarches | Pending movement and combat | Core movement/combat resolution |
| teamOf, areEnemies | Team relationships and hostility | Core faction relationship rules |
| checkWin | Player victory/defeat | Symmetric, rules-configured terminal evaluator after design approval |
| logs and log calls | Human-readable event feed | Structured core events; client formats them |
| COLORS, NAMES, drawMap, render, renderInfo, renderFeed, notify | SVG and DOM presentation | Browser client / renderer |
| selected and target | Current UI selection | Client-only interaction state |
| setInterval, pause button, modal, setup lifecycle | Browser runtime and match lifecycle | Client clock/controller; core must not own wall-clock timers |
| key helper | Unused coordinate-key helper | Remove only after an extraction test confirms no caller exists |

### Recommended extraction sequence

1. Freeze this audited baseline and add replayable characterization fixtures.
2. Define map and state schemas without changing behavior.
3. Move supply, economy, command validation, march resolution, and terminal checks into a host-independent deterministic core.
4. Introduce explicit tick-order tests and structured events.
5. Add a headless runner and replay format.
6. Move AI policy outside the state transition core; let agents submit ordinary validated commands.
7. Integrate the browser as a client that submits commands and renders derived state.

Do not begin with rendering migration, matchmaking, a new engine, or reinforcement learning. The next architecture milestone is reproducible simulation, not more infrastructure.

## 14. Verification status and Phase 0 exit

The Phase 0 implementation-characterization exit gate has been satisfied. The audit and its fixtures describe the behavior of the pinned legacy baseline, not an approved final VORAVA ruleset.

### Automated and browser evidence

At commit 436aea50be70b9765b0e23c2d1d76b526099c739, [Repository quality run #61](https://github.com/elliottdc10-sudo/frontier-pact/actions/runs/43444983633) completed successfully:

- Python repository validator passed: required project/research files, relative Markdown links, prototype metadata, and unique element IDs.
- Node characterization harness passed all 16 tests across mode setup, recruitment, fortification, depot income, march timing, supply, combat arithmetic, and terminal conditions.
- Headless Chromium replay passed all 18 checks against the actual prototype page, including browser DOM actions and the diagnostic state-injection fixtures.
- The real-browser LP-04 trace matched exactly: at tick 0, Ashford had 42 units, 120 gold, and 80 manpower; the March action queued 25 units and left 17; after two ticks, Northwatch was player-owned with 18 units, Ashford retained 17, gold was 124, manpower was 82, and no march remained.
- The prototype file index.html was not changed.

### Fixture replay status

| Fixture | Node harness | Live Chromium | Outcome |
|---|---|---|---|
| LP-01 — initial setup and modes | Passed | Passed: FFA, Duel, Teams | Starting capitals, faction rosters, and neutral garrisons match the audited baseline. |
| LP-02 — recruitment | Passed | Passed | Cost, manpower use, unit gain, and insufficient-resource rejection match. |
| LP-03 — fortification and depot | Passed | Passed | Fortification cap, purchase cost, and next-tick depot income match. |
| LP-04 — player march | Passed | Passed | The exact two-tick player-march trace matches. |
| LP-05 — supply | Passed | Passed | Connected regions generate income; an isolated depot does not. |
| LP-06 — capture arithmetic | Passed | Passed | The legacy two-unit minimum survivor behavior is reproduced. |
| LP-07 — terminal checks | Passed | Passed | Capital capture, territory threshold, team threshold, defeat, and capital-loss edge cases match. |

The browser suite also reproduced three defect probes: L-01 (AI march timing asymmetry), L-10 (the match continues behind the New Match modal), and L-18 (Teams can declare Player defeated while an ally still holds territory).

### Phase 0 disposition

- The current state model, actions, costs, timing, topology, supply, economy, AI, combat, mode differences, and terminal checks are documented.
- Seven fixture groups now have automated expectations and live-browser evidence.
- Observed baseline behavior is separated from suspected defects, implementation limitations, and unresolved design intent.
- The legacy prototype remains untouched and playable.
- No legacy behavior has been promoted to final VORAVA design merely because it exists in the old code.

The Phase 0 engineering audit is complete. The remaining work is not more characterization: it is product/design review of the open decisions in the Gameplay Decision Log. In particular, the team-mode defeat behavior, player/AI march timing, modal lifecycle, combat remainder rules, and capital/territory victory conditions must either be explicitly retained or changed before being treated as target rules. That review belongs in a separate decision record and may change the legacy behavior during Phase 1 extraction.

Full manual match playtesting, responsive visual QA, and balance validation are not claimed by this CI evidence; they remain later roadmap activities.

See [Legacy Prototype Fixtures](../playtesting/legacy-fixtures/README.md), [Gameplay Specification](GAMEPLAY_SPEC.md), [Gameplay Decision Log](GAMEPLAY_DECISION_LOG.md), and [Build Roadmap](BUILD_ROADMAP.md).
## 14. Remediation update — 13 November 2026

The four findings below were confirmed as implementation defects and corrected in the browser prototype and extracted deterministic core. The observations above remain as the original audit record; this section records the subsequent behavior.

| Finding | Remediation | Regression evidence |
|---|---|---|
| L-01 — AI marches resolved one tick early | AI launches are queued with an entry-tick offset because they are created before the same tick's march resolver. After that resolver pass, AI and player marches both have two complete subsequent ticks before arrival. | Core step test and browser probes compare the launch ETA, intermediate ETA, and arrival tick for AI marches against player-march timing. |
| L-10 — New Match did not pause the old match | Opening the New match modal now sets the current simulation to paused and re-renders the paused state. Choosing a mode and starting the next match resets the simulation as before. | Browser test opens the modal after a running tick, attempts another step, and asserts the tick does not advance. |
| L-18 — Teams defeat ignored allied territory | Teams defeat now requires the player's capital to be lost **and** the entire allied team to own zero territory. FFA and Duel retain the player-only elimination check. | Core and browser tests cover an ally retaining territory and the separate full-team-elimination case. |
| L-07/L-08 — Combat survivor arithmetic | A successful attacker keeps exactly attacking units minus total defense strength. A repelled attack leaves the floor of (original garrison × remaining defense strength ÷ total defense strength) defenders. Fortification and capital bonuses affect defense strength only; they do not become troops. No minimum survivor floor or unexplained 0.72/0.65 multipliers remain. | Core and browser tests cover an undefended capture, a fortified capture, a fortified/capital defense with surviving garrison, and a fort with no garrison. |

These changes repair the behavior of the existing prototype; they do **not** select the legacy combat model, victory conditions, or real-time order model as the final VORAVA rules. The combat formula is now deterministic and internally consistent for regression purposes, but it still requires separate design review and playtesting before any final-rules approval.
