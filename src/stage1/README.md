# Stage 1 experimental engine

**Active ruleset version:** 0.2.0

This engine makes the three active v0.2 paper rules packets executable for deterministic dry-runs. It is isolated from `src/core` and the production browser experience.

- `region`: persistent node influence with local frontier expansion.
- `route`: persistent edge influence; only routes connected to a player's immutable start anchor score.
- `objective`: two mobile teams per player; one team may traverse at most two graph edges per action; only exclusive presence at the three public objectives scores. Abstract map edge weights are not used for movement. In the frozen Long Wind graph, every objective can reach every other objective within the same two-edge action, so the model primarily tests objective presence and rotation rather than route denial.

All models use The Long Wind Greybox v0.1, 12 rounds, one action per player per round, full public information, no economy, no randomness, and a normalized maximum of 36 score units per round.

`STAGE1_RULESET_VERSION` in `engine.ts` identifies the active packet set. The original v0.1 packet documents remain available in `playtesting/map-native/rules` for historical traceability.

The S1–S10 suite now exercises all three models with candidate-specific interpretations. S6 establishes legal counter-move availability, and S10 establishes deterministic replay; neither substitutes for observing human comprehension, prediction accuracy, comeback agency, fairness, fun, or rematch intent.

The engine is an experiment harness, not final gameplay. Deterministic tests can establish rule consistency and expose structural problems; they cannot establish fun, human fairness, or rematch intent.
