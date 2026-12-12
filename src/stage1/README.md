# Stage 1 experimental engine

**Active ruleset version:** 0.2.0

This engine makes the three active v0.2 paper rules packets executable for deterministic dry-runs. It is isolated from `src/core` and the production browser experience.

- `region`: persistent node influence with local frontier expansion.
- `route`: persistent edge influence; only routes connected to a player's immutable start anchor score.
- `objective`: two mobile teams per player; one team may traverse at most two graph edges per action; only exclusive presence at the three public objectives scores. Abstract map edge weights are not used for movement. In the frozen Long Wind graph, every objective can reach every other within the same two-edge action, so this model primarily tests objective presence and rotation rather than route denial.

All models use The Long Wind Greybox v0.1, 12 rounds, one action per player per round, full public information, no economy, no randomness, and a normalized maximum of 36 score units per round.

`STAGE1_RULESET_VERSION` in `engine.ts` identifies the active packet set. The original v0.1 packet documents remain available in `playtesting/map-native/rules` for historical traceability.

The S1–S10 suite exercises all three models with candidate-specific interpretations. S6 establishes legal counter-move availability; S10 establishes deterministic replay. Neither substitutes for human comprehension, prediction accuracy, comeback agency, fairness, fun, or rematch intent.

The engine is an experiment harness, not final gameplay. Deterministic tests can establish rule consistency and expose structural problems; they cannot establish fun, human fairness, or rematch intent.

## Diagnostic baseline agents and tournament

The Stage 1 lab now includes three deterministic diagnostic policies: legal-random, one-step score-greedy, and frontier-expansion. They exist to probe the three experimental models for obvious incentives, seat/initiative effects, and brittle openings. They are not human proxies and do not select a winning ruleset.

Run a reproducible baseline tournament:

```sh
npm run simulate:stage1 -- --seeds 8
```

The runner compares all three agents in mirrored seat and first-player fixtures for each control model. It emits a versioned JSON report with head-to-head results, score totals, self-play outcomes, and first-player results. The CI smoke command runs 108 matches across the three models.

Interpretation is deliberately limited: the results can reveal candidate exploits or generate human-test questions, but cannot establish fun, comprehension, fairness, balance, or rematch intent.
