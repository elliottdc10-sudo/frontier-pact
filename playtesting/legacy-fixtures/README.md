# Legacy Prototype v1 — Characterization Fixtures

**Purpose:** reproduce selected behaviors from the audited single-file prototype  
**Baseline:** commit `894ea4e673e0c259e545f7e28ba787b65d654e12`  
**Prototype:** [index.html](../../index.html)  
**Audit:** [LEGACY_PROTOTYPE_AUDIT.md](../../docs/LEGACY_PROTOTYPE_AUDIT.md)

These are characterization fixtures, not approved VORAVA rules. LP-01 through LP-04 exercise normal setup and player actions; LP-05 through LP-07 include diagnostic state injection to isolate supply, combat, and terminal logic. The complete fixture set is executed by the dependency-free Node harness and a free headless Chromium run in CI. The browser checks exercise actual page JavaScript and DOM controls, but they are not a substitute for full manual playtesting or responsive visual QA.

## Reproduction setup

Open the prototype in a browser. The intro modal is visible on a fresh load. Use the browser developer console so the simulation can be frozen before its first timed tick.

For each fresh scenario, run the following setup, replacing the mode as needed:

~~~js
setMode("ffa"); // use "duel" or "teams" for the other mode cases
document.getElementById("begin").click();
paused = true;
render();
~~~

This invokes the same mode-selection and setup path as the UI, then freezes the match at tick 0 before the first interval callback. The functions and state names below are the current prototype's top-level script bindings; they are not a supported public API.

## LP-01 — Initial setup and mode roster

**Purpose:** verify mode setup, fixed starts, resources, capitals, neutral garrisons, and deterministic board generation.

**Starting configuration:** fresh page; run reproduction setup once for each of FFA, Duel, and Teams.

**Accepted actions:** select the named mode; enter the frontier; freeze at tick 0. No gameplay command.

**Expected FFA state:**
- Player owns Ashford (ID 0); Redmere owns Dunmere (ID 4); Sunreach owns Oakridge (ID 20); Violet Crown owns Last Light (ID 24).
- Each active capital has 42 units.
- Player starts at 120 gold and 80 manpower.
- IDs 6, 8, 12, 16, and 18 each have 8 neutral units.
- IDs 5, 14, and 23 each have 5 neutral units.
- All remaining neutral regions have zero units.
- Each faction is hostile to the other three.

**Expected Duel state:**
- Only Player and Redmere are active, starting at IDs 0 and 4 respectively.
- IDs 20 and 24 are neutral, not active capitals.
- No Sunreach or Violet Crown AI turn runs.
- The five 8-unit and three 5-unit neutral garrisons are unchanged.

**Expected Teams state:**
- All four starts and 42-unit capitals are present.
- Player and Sunreach are allies; Redmere and Violet Crown are allies.
- The player can still issue commands only for the Player faction.
- Victory is shared by the Player/Sunreach team, but there is no teammate communication or direct teammate control.

**Classification:** baseline characterization. It does not approve these faction counts, starts, or mode structures as final design.

## LP-02 — Recruitment at the player capital

**Purpose:** verify recruitment cost, manpower cost, unit gain, and initial capital state.

**Starting configuration:** fresh Duel match, frozen at tick 0.

**Accepted action sequence:**
1. Call `selectRegion(0)`.
2. Click the Recruit button.

**Expected outcome:**
- Ashford increases from 42 to 54 units.
- Player gold decreases from 120 to 90.
- Player manpower decreases from 80 to 68.
- Fort and depot state remain unchanged.
- Tick remains 0 while paused.

**Rejection probes:** on a fresh match, change the selected region to neutral ID 1 and confirm Recruit is disabled. With Ashford selected, set gold to 29 or manpower to 11 and confirm Recruit is disabled and the handler makes no change. The March button's eight-unit minimum is also a UI gate; its event handler does not independently check that exact threshold or recompute adjacency.

**Classification:** baseline characterization only.

## LP-03 — Fortification and depot effects

**Purpose:** verify the fortification cap, fort cost, depot cost, and income values.

**Starting configuration:** use a fresh FFA or Duel match for each branch of this fixture; freeze at tick 0.

**Fortification action sequence:**
1. Select Ashford (ID 0).
2. Click Fortify once.

**Expected outcome:** gold 75, Ashford fort level 1, units remain 42. Ashford's calculated defense is now 42 garrison + 9 fort bonus + 24 capital bonus = 75. A second action raises fort to 2 and leaves 30 gold. A third action is disabled because the player cannot afford the 45-gold cost. To isolate the level-3 cap, set gold to 150 before the first action; three actions then leave 15 gold and fort level 3, and a fourth is disabled.

**Depot action sequence:**
1. Start another fresh match.
2. Select Ashford.
3. Click Build depot.

**Expected outcome:** gold 65; Ashford depot becomes true; its supplied income changes from 2 to 5 per tick. Unpause and call `step()` once, then pause and render. Expected tick 1, gold 70 (65 after purchase + 5 income), manpower 81, assuming no other player action.

**Classification:** baseline characterization only. The 2-to-5 income change describes the prototype, not a selected final economy.

## LP-04 — Player march timing and a zero-garrison capture

**Purpose:** verify player send calculation, source remainder, adjacent targeting, ETA, capture arithmetic, and post-capture state.

**Starting configuration:** fresh Duel match, frozen at tick 0. Redmere's AI cannot launch an attack until tick 3, so it does not interfere with this two-tick trace.

**Accepted action sequence:**
1. Select Ashford (ID 0).
2. Select adjacent Northwatch (ID 1) as the target.
3. Click March.
4. The order should queue 25 units and leave 17 at Ashford.
5. Advance exactly two simulation ticks synchronously: set `paused = false`, call `step()` twice, then set `paused = true` and call `render()`.

**Expected outcome after tick 2:**
- March queue is empty.
- Northwatch is player-owned with 18 units: `floor(25 × 0.72) = 18`.
- Ashford retains 17 units.
- The player has gained 4 gold and 2 manpower from two capital-only ticks: 124 gold and 82 manpower.
- No passive unit growth has occurred because the fifth tick has not been reached.
- The event feed records the capture.

**Classification:** baseline characterization. This is an exact player-side trace under the stated setup and tick sequence.

## LP-05 — Supply connectivity and isolated depot diagnostic

**Purpose:** isolate the capital-rooted supply rule without waiting for several combat actions.

**Starting configuration:** fresh Duel match, frozen at tick 0.

**Diagnostic state injection:**
1. Set region 5 (Westreach) owner to Player.
2. Set region 10 (Briar Glen) owner to Player.
3. Set region 10 depot to true.
4. Evaluate `connected("player")` and `income("player")`.

**Expected connected state:** IDs 0, 5, and 10 are connected. Income is 9 gold per tick: Ashford 2 + Westreach 2 + Briar Glen depot 5.

**Isolation probe:** set region 5 owner back to Neutral while leaving region 10 player-owned with its depot. Re-evaluate. Expected connected set is only ID 0 and income is 2. The depot remains built but does not produce income while isolated.

**Classification:** rule-boundary diagnostic. The state is injected rather than earned through player commands. It demonstrates the exact supply predicate and should be replaced with a proper core-level fixture after extraction.

## LP-06 — Capture threshold and minimum survivor diagnostic

**Purpose:** isolate the combat calculation and expose its minimum-survivor behavior.

**Starting configuration:** fresh Duel match, frozen at tick 0.

**Diagnostic state injection and action:**
1. Clear the march queue.
2. Set region 1 owner to Neutral, units to 10, fort to 1, depot to true, and capital to false.
3. Add a march record from region 0 to region 1 owned by Player, with 20 units and ETA 1.
4. Call `resolveMarches()`.

**Expected outcome:**
- Defender strength is 10 + 9 = 19.
- Since 20 is strictly greater than 19, Player captures region 1.
- Arithmetic remainder is 1; `floor(1 × 0.72)` is 0, but the minimum-garrison rule sets the new garrison to 2.
- Fort decreases from 1 to 0.
- Depot is removed.
- The capital flag remains false.
- The march queue is empty.

**Classification:** defect/intent probe. The two-unit minimum is observed legacy behavior, not an approved balance rule.

## LP-07 — Victory, defeat, and terminal-condition edge cases

**Purpose:** verify every player-side terminal path and preserve the less intuitive edge behavior for later design review.

**Starting configuration:** use a fresh match for each subcase. Freeze at tick 0 before directly applying the diagnostic ownership changes below. Call checkWin() after each setup.

**Subcases and expected outcomes:**

1. **Enemy capital captured:** start Duel, change region 4 (Redmere's capital) to Player ownership, then call checkWin(). Expected: ended is true and paused is true.
2. **Player reaches fifteen regions:** start FFA. Keep all four original capitals unchanged; assign fourteen neutral non-capital regions to Player. Player then owns fifteen total regions. Expected: victory.
3. **Shared team reaches fifteen regions:** start Teams. Keep Player's capital and Sunreach's capital, then assign thirteen neutral non-capital regions to Sunreach. The allied team owns fifteen regions while Player personally owns only one. Expected: victory.
4. **Player loses all territory:** start Duel, transfer Ashford (ID 0) away from Player, and leave Player with no other regions. Expected: defeat and pause.
5. **Player loses the capital but retains another region:** start Duel, transfer Ashford to Redmere and assign Northwatch (ID 1) to Player. Expected: the match does not end.
6. **Teams edge case — ally survives:** start Teams, transfer Ashford away from Player and leave a single region owned by Sunreach. Expected legacy behavior: the match still ends in Player defeat because the defeat check counts Player-owned regions rather than allied-team holdings. This is recorded as a behavior probe, not an endorsed team-mode rule.

**Classification:** terminal-rule characterization plus a suspected team-defeat asymmetry. The thresholds and conditions describe the legacy implementation only.

## Provisional fixture disposition

The source does not contain comments or a decision record proving that any legacy mechanic was deliberately selected as final design. Therefore this audit separates **baseline parity fixtures** from **suspected-defect probes** instead of claiming unverified designer intent.

| Fixture | Classification | Treatment |
|---|---|---|
| LP-01 — setup and mode roster | Baseline parity | Record the current deterministic setup; not approved as the final player count, spawn layout, or mode portfolio. |
| LP-02 — recruitment | Baseline parity | Record current cost and unit changes; not approved as the final economy. |
| LP-03 — fortification and depot | Baseline parity | Record current costs, cap, and tick income. UI feedback for isolated depots remains a separate defect probe. |
| LP-04 — player march | Baseline parity | Record the player-side two-subsequent-tick trace. Compare it with the faster AI march behavior in L-01. |
| LP-05 — connected supply | Baseline rule characterization | Record the current capital-rooted connectivity predicate using an injected test state; not final supply design. |
| LP-06 — minimum survivors | Suspected-defect / intent probe | Preserve the two-unit minimum as an observed anomaly. Do not automatically carry it into the new core. |
| LP-07 — terminal checks | Baseline rule characterization plus defect probe | Record the current player/team victory and defeat conditions, including the ally-survives/player-defeated asymmetry. Do not treat the result as final mode design. |

Cross-cutting likely defects or incomplete implementation probes: L-01 (AI/player march timing asymmetry), L-06 (isolated-depot feedback), L-07/L-08 (combat arithmetic and minimum survivors), L-10 (match continues under mode-selection modal), and L-17 (UI-only action validation). L-02/L-03, L-05, L-09, L-14, and L-15 remain design-intent questions or baseline behaviors until a separate decision is recorded. L-04, L-11, L-12, and L-13 are known prototype limitations or missing infrastructure rather than defects in a finished VORAVA ruleset.

This is a classification of implementation evidence, not a claim about what the original author intended. It completes the audit-side categorization only; final rule approval remains outside Phase 0.

## Fixture status

| Fixture | Node characterization | Live Chromium replay | Design approval |
|---|---|---|---|
| LP-01 — setup / modes | Passed | Passed: FFA, Duel, Teams | Not approved as final mode design |
| LP-02 — recruitment | Passed | Passed: purchase and insufficient-resource rejection | Not approved as final economy |
| LP-03 — fortification / depot | Passed | Passed: level cap, cost, and income | Not approved as final economy |
| LP-04 — player march | Passed | Passed: UI selection, queue, and exact two-tick result | Not approved as final movement/combat |
| LP-05 — supply | Passed | Passed: connected and isolated depot diagnostic | Baseline only |
| LP-06 — capture arithmetic | Passed | Passed: injected combat probe | Defect/intent probe |
| LP-07 — terminal checks | Passed | Passed: victory, defeat, and edge cases | Baseline only; design remains open |

The CI evidence is recorded in [Repository quality run #61](https://github.com/elliottdc10-sudo/frontier-pact/actions/runs/43444983633). The run passed the Python repository validator, all 16 Node characterization tests, and all 18 live Chromium checks. The separate L-01, L-10, and L-18 probes also reproduce the suspected timing, modal-lifecycle, and team-defeat behaviors listed in the audit.

This completes the Phase 0 implementation-characterization gate: the baseline behaviors are documented and reproducibly checked, likely defects are classified rather than silently accepted, and index.html remains unchanged. It does **not** approve any legacy mechanic as final VORAVA design. Any decision to preserve or change a legacy behavior must be recorded separately in the Gameplay Decision Log and validated against the intended competitive design. Full manual match playtesting and responsive visual QA remain later work.
