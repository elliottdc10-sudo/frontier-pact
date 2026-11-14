# Stage 1 initiative experiment: fixed vs alternating

**Run date:** 13 November 2026  
**Rules and map:** Stage 1 v0.2.0; The Long Wind Greybox v0.1  
**Evidence:** deterministic bot tournament; no human sessions

## Question

Does alternating the first player each round change outcomes compared with keeping the same player first every round, across the three Stage 1 control hypotheses?

The active rules packets are unchanged. Alternating initiative is an experiment-only variant.

## Method

- Three models: Region Control, Route Control, and Objective Access.
- Three deterministic diagnostic agents: legal-random, score-greedy, and frontier-expansion.
- Eight seeds per agent pairing. Each model has 144 fixture/seed combinations.
- Each fixture uses the same agent assignment, West/East seats, initial first player, and seed in both policy runs.
- Fixed initiative preserves the fixture's initial first player for all 12 rounds. Alternating initiative starts with that player and switches the first player after each scored round.
- The paired comparator records the fixed outcome as a row and the alternating outcome as a column. Outcomes are West win, East win, or draw.
- CI verified the 432 paired fixtures (864 policy outcomes) and separately checked the fixed and alternating summaries.

The summaries include all 144 matches per model, including 48 self-play fixtures. Agent records exclude self-play and combine each agent's games against both other agents.

## Results

West and East identify seats, not fixed initiative roles.

| Model | Fixed West / East / draw | Alternating West / East / draw | Paired change |
|---|---:|---:|---|
| Region Control | 45 / 35 / 64 | 42 / 38 / 64 | 5 decisive fixtures switched winning seat; all 64 draws stayed draws |
| Route Control | 58 / 59 / 27 | 63 / 64 / 17 | 21 draws became wins, 11 wins became draws, and 16 decisive fixtures switched winning seat |
| Objective Access | 36 / 43 / 65 | 38 / 39 / 67 | 2 East wins became West wins and 2 East wins became draws; no draw became a win |

Across all three models, fixed initiative produced 139 West wins, 137 East wins, and 156 draws. Alternating initiative produced 143 West wins, 141 East wins, and 148 draws. The net change is eight more decisive outcomes across 432 fixtures, driven by Route Control; this pooled difference does not select a policy.

### Paired outcome transitions

Each row is a fixed-policy result; the three outcome columns are the result for the same fixture under alternating initiative.

| Model | Fixed result | Alternating West win | Alternating East win | Alternating draw |
|---|---|---:|---:|---:|
| Region | West win | 41 | 4 | 0 |
| Region | East win | 1 | 34 | 0 |
| Region | Draw | 0 | 0 | 64 |
| Route | West win | 44 | 8 | 6 |
| Route | East win | 8 | 46 | 5 |
| Route | Draw | 11 | 10 | 6 |
| Objective | West win | 36 | 0 | 0 |
| Objective | East win | 2 | 39 | 2 |
| Objective | Draw | 0 | 0 | 65 |

Under fixed initiative, Route Control recorded 41 first-mover wins, 76 second-mover wins, and 27 draws. This is a useful follow-up question for that model and agent pool, not a stand-alone causal or fairness conclusion.

The legal-random agent recorded zero wins in its 64 non-self-play games in every model and policy. Region Control and Objective Access also gave score-greedy and frontier-expansion the same pooled records: 32 wins, 32 draws, and no losses apiece. These aggregate records indicate that the baseline pool is too weak and coarse to rank candidate rules.

## Interpretation

The result is model-specific. Region Control's draw count did not move. Objective Access shifted two outcomes from East wins into West wins or draws. Alternating initiative reduced Route Control draws from 27 to 17, but 48 of the 144 Route fixtures changed outcome: some draws became decisive, some decisive outcomes became draws, and 16 fixtures switched winning seat.

This is a diagnostic about the tested agents and exact fixtures. It is not enough to adopt alternating initiative or select a control model.

## Limitations

- One map version, one rules version, three simple agents, and eight seeds per pairing.
- No uncertainty intervals or inferential test; counts are descriptive.
- Bot policies are not proxies for human strategy. The legal-random baseline lost all of its cross-play games.
- Pooled agent records do not isolate the score-greedy versus frontier-expansion pairing.
- No per-turn action traces are archived in this report. The reproducible runner emits aggregate and transition JSON.
- No human evidence on clarity, comprehension, strategic depth, fairness, fun, rematch intent, or ranked viability.

## Recommended next milestone

Freeze the three v0.2.0 packets after an independent rules review, then run a small moderated paper test with 5–8 first-time participants. Mirror seats and rotate initiative, and record rules disputes, first-action time, predicted outcomes, perceived fairness, the loser's change-one-decision answer, and unprompted rematches. Use that evidence before choosing a model or extending the initiative variant.

## Reproduction

```sh
npm run simulate:stage1 -- --seeds 8 --initiative fixed
npm run simulate:stage1 -- --seeds 8 --initiative alternating
node scripts/run_stage1_tournament.mjs --seeds 8 --compare
npm run verify:stage1-tournament
```

The paired result was generated by commit [c02190e](https://github.com/elliottdc10-sudo/frontier-pact/commit/c02190e28261ccc404511eb5fd0f36dafdd53e11) and checked in [GitHub Actions run 43557186740](https://github.com/elliottdc10-sudo/frontier-pact/actions/runs/43557186740).
