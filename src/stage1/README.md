# Stage 1 experimental engine

This engine makes the three paper rules packets executable for deterministic dry-runs. It is isolated from `src/core` and the production browser experience.

- `region`: persistent node influence with local frontier expansion.
- `route`: persistent edge influence; only routes connected to a player's immutable start anchor score.
- `objective`: two mobile teams per player; one team may traverse at most two graph edges per action; only exclusive presence at the three public objectives scores. Abstract map edge weights are not used for movement.

All models use The Long Wind Greybox v0.1, 12 rounds, one action per player per round, full public information, no economy, no randomness, and a normalized maximum of 36 score units per round.

The engine is an experiment harness, not final gameplay. Deterministic tests can establish rule consistency and expose structural problems; they cannot establish fun, human fairness, or rematch intent.
