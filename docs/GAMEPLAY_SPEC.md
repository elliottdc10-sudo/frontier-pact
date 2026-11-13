# VORAVA Gameplay Specification

**Status:** framework only; core rules are not yet locked.  
**Authority:** this document becomes the implementation contract only for sections explicitly marked **Approved** in the decision log.

This document is designed to turn an interesting concept into rules that can be implemented, tested, challenged, and balanced. Blank or unresolved details are `TBD`, not invitations for an agent to invent mechanics.

## 1. Game definition

- **Title:** VORAVA (working identity)
- **Genre direction:** browser-based competitive strategy; real-time, turn-based, or simultaneous timing remains TBD
- **Target platforms:** browser; specific desktop/mobile support requirements TBD
- **Target audience:** TBD
- **Expected players per match:** TBD
- **Target match duration:** TBD
- **Current core loop:** TBD
- **Current victory condition:** TBD

## 2. The core loop

Write the repeatable player experience as a sequence:

1. **Observe:** what information does the player receive?
2. **Interpret:** what strategic situation must the player understand?
3. **Choose:** what meaningful options are available?
4. **Commit:** what resources, position, or opportunity does the choice consume?
5. **Resolve:** when and how does the game process the action?
6. **Adapt:** what new information or opponent response changes the next decision?

For each step, specify what makes the choice consequential and what prevents a dominant, automatic answer.

### 2.1 Research variables — not approved rules

The first map-native study separates four independent variables:

1. **Control model:** region control, route control, or objective-access contest.
2. **Order model:** sequential orders, simultaneous commitment/reveal, or real-time submission only if earlier tests justify it.
3. **Economic pressure:** any action limit, commitment budget, or resource is tested only after a baseline control/order structure exists.
4. **Information model:** establish a full-information baseline, then test one information restriction at a time.

Stage 1 compares the three control models on the same frozen version of The Long Wind using alternating sequential turns with one control commitment per player turn and a rotated first player. This is only a test baseline, not an approved final timing model. Stage 2 compares order timing only after a provisional control model emerges. Stages 3 and 4 add economic pressure and information restrictions separately. Changing several variables at once makes the result uninterpretable.

These are research questions, not approved mechanics. The [Map-Native Core-Rules Comparative Research Dossier](prebuild/24_CORE_LOOP_COMPARATIVE_DECISION_DOSSIER.md) and [Map-Native Paper Prototype Test Program](../playtesting/map-native/MAP_NATIVE_PAPER_TEST_PROGRAM.md) define the evaluation procedure.

## 3. Match lifecycle

Specify:
- lobby, matchmaking, map selection, and match start;
- initial player state and starting conditions;
- phases, rounds, ticks, or continuous-time rules;
- pause, surrender, timeout, and disconnect behavior;
- win, loss, draw, and rematch flow;
- post-match summary and progression.

Every transition needs a trigger, preconditions, state changes, player feedback, and failure behavior.

## 4. Map and world model

Specify:
- coordinate system or graph representation;
- regions, nodes, edges, routes, and traversal rules;
- terrain and biome effects;
- movement and distance calculations;
- ownership, neutrality, contested state, and capture rules;
- map generation, symmetry, seeds, and reproducibility;
- visibility, line of sight, scouting, and information boundaries;
- map readability and accessibility requirements.

Do not assume that realistic geography automatically produces balanced or readable maps.

## 5. Player actions and entities

For each unit, agent, structure, card, command, or other entity, define:

| Field | Required detail |
|---|---|
| Identifier and name | Stable identifier and player-facing name |
| Role | The strategic purpose it serves |
| Preconditions | When the action or entity is legal |
| Cost | Resources, cooldown, time, capacity, or opportunity cost |
| Timing | Start, duration, resolution, cancellation, and interruption |
| Effects | Exact state changes |
| Counterplay | How opponents can respond |
| Limits | Caps, range, stacking, and edge cases |
| Feedback | What players see and hear |
| Balance risks | Degenerate strategies or dominant combinations |

The actual entity roster and legal action set remain `TBD`.

## 6. Economy and resource rules

For every resource define:
- how it enters the game;
- who controls it;
- storage limits and decay, if any;
- how it is spent or transferred;
- scarcity and opportunity costs;
- whether it can be denied, captured, or contested;
- whether it creates runaway leads or unavoidable losses.

Resource names, quantities, rates, and formulas remain `TBD`.

## 7. Conflict and resolution

State the exact resolution order for:
- simultaneous actions;
- movement and arrivals;
- contested objectives;
- ownership changes;
- damage, attrition, or removal (if used);
- ties and conflicting commands;
- invalid, late, duplicated, or interrupted inputs.

Specify deterministic behavior where competitive players need predictable outcomes. Document any randomness, its range, its visibility, and how players can plan around it.

## 8. Victory, scoring, and match pacing

Define:
- primary victory condition;
- secondary scoring, if any;
- score visibility and update frequency;
- match time limits;
- stalemate detection and resolution;
- comeback opportunities;
- anti-snowball mechanisms and their possible abuse;
- endgame clarity and closure.

Do not add a comeback mechanic solely to force close scores. The losing player must retain meaningful agency, and the leading player must still feel that earlier good decisions mattered.

## 9. Competitive fairness and counterplay

For each powerful action or strategy, record:
- its cost and benefit;
- what information reveals it;
- how an opponent can detect and answer it;
- the time and resources required to counter it;
- whether the counter is available to every player;
- whether map position, starting order, or hidden information creates unfair advantage.

Test exploits, edge cases, degenerate loops, runaway leads, stalemates, and strategies that are effective but boring.

## 10. Multiplayer and technical contract

Before implementing real competitive multiplayer, decide:
- authoritative state owner;
- client prediction and reconciliation rules;
- input validation and action ordering;
- latency and reconnect behavior;
- persistence and recovery;
- match isolation and player identity;
- rate limiting, abuse handling, and anti-cheat boundaries;
- privacy-minimizing telemetry.

The current static prototype must not be represented as providing these systems unless they are actually implemented and verified.

## 11. Accessibility and player clarity

Specify keyboard support, readable color contrast, non-color state indicators, scalable text, reduced-motion behavior, mobile interaction constraints, useful error messages, and clear feedback for successful or rejected actions.

## 12. Acceptance tests

Every approved mechanic requires:
- normal-case tests;
- boundary and invalid-input tests;
- simultaneous-action tests where relevant;
- counterplay tests;
- fairness tests across map positions and starting conditions;
- usability tests to confirm players understand the outcome;
- regression tests for previously working behavior.

Write acceptance criteria as observable outcomes, not subjective statements such as “feels balanced.”

## 13. Approval gate

A rule is ready for implementation only when:
1. its full resolution order and edge cases are documented;
2. its strategic purpose and counterplay are explained;
3. its assumptions and risks are visible;
4. it has acceptance tests;
5. the decision is recorded in [Gameplay Decision Log](GAMEPLAY_DECISION_LOG.md).

Use `TBD` until these conditions are met. A compelling pitch is not a rules specification.
