# Stage 1 control-model rules packets

**Status:** three complete experimental hypotheses; none is an approved VORAVA ruleset.

These packets operationalize three mechanically distinct ways to make the Long Wind map strategically relevant. They share the same map version, player count, full-information baseline, turn cadence, match length, and normalized scoring ceiling. They deliberately differ in the state being controlled and the action grammar.

## Packets

1. [Region Control v0.1](REGION_CONTROL_RULES_V0_1.md) — persistent influence on strategic nodes; expansion and reinforcement determine regional control.
2. [Route Control v0.1](ROUTE_CONTROL_RULES_V0_1.md) — persistent influence on graph edges; only routes connected to a player's start through controlled edges score.
3. [Objective Access v0.1](OBJECTIVE_ACCESS_RULES_V0_1.md) — two mobile survey teams contest temporary access to three public objectives; there is no persistent node or edge ownership.

The [deterministic engine](../../../src/stage1/README.md) executes these packets for reproducible dry-runs.

See the [Stage 1 Packet Crosswalk](STAGE1_RULES_PACKET_CROSSWALK.md) for a side-by-side contract and the [paper-test program](../MAP_NATIVE_PAPER_TEST_PROGRAM.md) for matched evaluation.

## Shared experimental controls

- Two players, The Long Wind Greybox v0.1, and 12 rounds.
- One action per player per round; first player is assigned by a balanced session schedule and rotated across matched sessions.
- Full public information; no economy, passive income, faction powers, hidden objectives, fog of war, random outcomes, or legacy hex rules.
- Every model has a maximum of 36 score units available per round and 432 across 12 rounds.
- All outcomes are deterministic and resolved immediately after the acting player's action.
- A tie after round 12 is a draw. No overtime or sudden-death rule is added.
- The map graph and its weight metadata are frozen during a matched comparison. **No Stage 1 packet interprets edge weights as movement costs**; objective-team movement counts graph edges only. Changing the map version invalidates direct comparisons unless the change is explicitly stratified.

## Participant care and data minimization

Playtests must be voluntary. Explain the activity and allow anyone to stop without giving a reason. If any participant is under 18, obtain appropriate parent/guardian and supervising-adult approval before organized testing. Do not collect names, school details, contact information, account identifiers, or sensitive personal information. Use anonymous session codes and record only gameplay choices, predictions, comprehension answers, and optional non-identifying feedback.

## Interpretation rule

The packets are designed to be testable, not to guarantee fun. Bot or facilitator dry-runs can identify ambiguity and obvious exploits; they cannot establish human enjoyment, fairness, comprehension, or rematch intent. No model advances without the packet gate, scenario coverage, and human evidence described in the paper-test program.

Packet structure and shared controls are checked by `python scripts/verify_stage1_rules_packets.py` in CI.
