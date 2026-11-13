# Stage 1 control-model rules packets

**Active comparison set:** v0.2.0  
**Status:** three experimental hypotheses; none is an approved VORAVA ruleset.

The v0.2.0 set is the active candidate set for future matched evaluation. The original v0.1 packets remain in this folder as historical records and must not be silently rewritten or used as if they described v0.2.

## Active v0.2 packets

1. [Region Control v0.2](REGION_CONTROL_RULES_V0_2.md) — persistent influence on strategic nodes; mechanics are unchanged from v0.1 and re-issued under the matched v0.2 set.
2. [Route Control v0.2](ROUTE_CONTROL_RULES_V0_2.md) — persistent influence on graph edges; only routes connected to a player's start through controlled edges score. Mechanics are unchanged from v0.1 and re-issued under the matched v0.2 set.
3. [Objective Access v0.2](OBJECTIVE_ACCESS_RULES_V0_2.md) — two mobile survey teams per player contest temporary access to three public objectives. A team may traverse at most two graph edges per action. Abstract edge weights are not movement costs.

See the [v0.2 packet crosswalk](STAGE1_RULES_PACKET_CROSSWALK_V0_2.md) for the matched comparison contract. The [v0.1 crosswalk](STAGE1_RULES_PACKET_CROSSWALK.md) and individual v0.1 packets are retained for historical traceability.

The [deterministic Stage 1 engine](../../../src/stage1/README.md) implements the active v0.2 movement rule and executes reproducible dry-runs.

See the [Stage 1 v0.2 first-pass rules audit](../STAGE1_V0_2_RULES_AUDIT.md). A second independent review is still required before human sessions.

## Shared experimental controls

- Two players, The Long Wind Greybox v0.1, and 12 rounds.
- One action per player per round; first player is assigned by a balanced session schedule and rotated across matched sessions.
- Full public information; no economy, passive income, faction powers, hidden objectives, fog of war, random outcomes, or legacy hex rules.
- Every model has a maximum of 36 score units available per round and 432 across 12 rounds.
- All outcomes are deterministic and resolved immediately after the acting player's action.
- A tie after round 12 is a draw. No overtime or sudden-death rule is added.
- The map graph and its abstract weight metadata are frozen during a matched comparison. **No v0.2 packet interprets edge weights as movement costs**; objective-team movement counts graph edges only. Changing the map version invalidates direct comparisons unless the change is explicitly stratified.

## Participant care and data minimization

Playtests must be voluntary. Explain the activity and allow anyone to stop without giving a reason. If any participant is under 18, obtain appropriate parent/guardian and supervising-adult approval before organized testing. Do not collect names, school details, contact information, account identifiers, or sensitive personal information. Use anonymous session codes and record only gameplay choices, predictions, comprehension answers, and optional non-identifying feedback.

## Interpretation rule

The packets are designed to be testable, not to guarantee fun. Automated dry-runs can identify ambiguity and obvious exploits; they cannot establish human enjoyment, fairness, comprehension, or rematch intent. No model advances without the packet gate, scenario coverage, and human evidence described in the paper-test program.

Packet structure and shared controls are checked by `python scripts/verify_stage1_rules_packets.py` in CI.
