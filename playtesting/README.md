# VORAVA Playtesting

This folder turns design hypotheses into repeatable tests. A playtest is evidence about a specific build, ruleset, map, and player sample; it is not a universal verdict about the game.

## Current map-native research program

- [Map-Native Paper Prototype Test Program](map-native/MAP_NATIVE_PAPER_TEST_PROGRAM.md) defines the proposed controlled study.
- [Stage 1 Rules Readiness and Structural Dry-Run](map-native/STAGE1_DRY_RUN_AND_RULES_READINESS.md) records the initial isomorphism audit and current packet-readiness gate.
- [Stage 1 Rules Packets](map-native/rules/README.md) contains three mechanically distinct v0.1 hypotheses and their crosswalk.
- [Stage 1 Deterministic Engine](../src/stage1/README.md) executes the packets and runs the ten adversarial scenario dry-runs.
- [Strategic Control Models and Core-Loop Alternatives](../research/VORAVA_CORE_LOOP_ALTERNATIVES_RESEARCH.md) compares region control, route control, and objective-access contest.
- [Map-Native Core-Rules Comparative Research Dossier](../docs/prebuild/24_CORE_LOOP_COMPARATIVE_DECISION_DOSSIER.md) defines the staged decision gates.

Keep two questions separate: **what** players contest (regions, routes, or objective access) and **when/how** they submit actions (sequential, simultaneous, or possibly real-time). Compare all three control models on the same Long Wind baseline before changing order timing. Do not confound map, control model, and timing in the same comparison. The first structural dry-run found that a naive shared-marker interpretation makes the candidates mechanically identical. Three distinct packets now exist, but human comparison remains blocked until independent reviewers can execute every rule and adversarial scenario without facilitator invention.

## Before a session

1. Link the exact build, rules version, map, mode, and configuration.
2. Write one main hypothesis and the reason it matters.
3. Define what result would support, weaken, or falsify the hypothesis **before** seeing results.
4. Identify the player sample and any relevant experience differences without collecting unnecessary personal information.
5. Prepare the same instructions and tasks for comparable participants.
6. Decide which observations are behavioral, which are self-reported, and which are technical.

Do not silently change the hypothesis or success threshold after the session.

## What to evaluate

| Dimension | Evidence to collect | Warning sign |
|---|---|---|
| Strategic depth | Players make different plans, adapt to new information, and explain trade-offs. | One dominant sequence works in most situations. |
| Meaningful agency | Players can identify decisions that affected the outcome. | Outcomes feel predetermined or actions feel irrelevant. |
| Competitive clarity | Players understand ownership, threats, costs, and why actions resolved as they did. | Players regularly misread state or cannot explain results. |
| Counterplay | Powerful strategies have visible, feasible answers. | A strong strategy has no timely response. |
| Comeback quality | A trailing player can identify plausible decisions that could change the match. | The outcome feels locked early, or comeback rules erase the value of good play. |
| Fairness | Outcomes are not consistently determined by spawn, side, map seed, first move, or interface advantage. | A structural advantage persists across repeated tests. |
| Rematch motivation | Players can describe what they would try differently and voluntarily choose to play again. | Rematch intent comes only from confusion, sunk cost, or a desire to undo an opaque outcome. |
| Replayability | Different sessions create meaningful variations in choices and outcomes. | Matches repeat the same opening and strategic path. |
| Usability | Players can learn controls and understand feedback without constant coaching. | The interface, not the strategic problem, dominates the difficulty. |

## Session design

- Separate first-time learning tests from experienced-player balance tests.
- Use comparable map seeds and starting positions when comparing a rule change.
- Change one major variable at a time when practical.
- Randomize seat or side assignment when side advantage is under examination.
- Include losses and wins in feedback collection; do not only interview the winner.
- Record surprising behavior and strategies that participants discover without prompting.
- Use anonymized participant codes. Do not collect names, email addresses, school details, precise location, or other unnecessary personal information.
- Participation should be voluntary. Explain what is being observed and how notes will be used.

## Minimum session record

Copy [SESSION_TEMPLATE.md](SESSION_TEMPLATE.md) for each session. Keep raw notes separate from interpretation.

## Decision gate

A mechanic should not be promoted from hypothesis to established rule based on one exciting match or one strong opinion. Look for repeated evidence across different players, positions, maps, and skill levels. Record contradictory observations, not just results that support the preferred design.

A playtest can establish that a rule caused confusion, created an exploit, or produced an unintended dominant strategy. Negative results are useful; preserve them.

## Metrics discipline

Use both behavioral evidence and player explanations. A rematch click alone does not prove a good loss experience. A high win rate alone does not prove a strategy is unfair without considering player skill, side, map, sample size, and selection effects.

Define each metric, its denominator, the observation window, and the limitations before comparing builds. Keep telemetry minimal and privacy-conscious.
