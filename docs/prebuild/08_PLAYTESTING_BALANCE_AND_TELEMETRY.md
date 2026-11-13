# VORAVA Pre-Build 08 — Playtesting, Balance and Telemetry

**Status:** Experimental protocol. Large sample size does not automatically mean strong evidence.

## 1. Every test begins with a question

Good hypotheses:
- “New players can predict the consequence of a Lure placement after one example.”
- “Simultaneous commitment creates more meaningful response options than alternating turns.”
- “No starting seat has a consistent advantage after skill is controlled.”
- “Players who lose can identify a plausible alternative and voluntarily rematch.”

Bad hypothesis: “This is more fun.” That is an initial opinion, not a test plan.

Record question, comparison condition, player cohort, exclusions, sample rationale, protocol, primary metric, analysis plan, stopping rule, limitations and decision the result informs.

## 2. Comparative candidate study

For ROOST, TOLL, FRACTURE and Frontier Pact:
- use comparable one-page briefs and facilitator time;
- counterbalance concept order;
- keep visual polish equivalent;
- separate comprehension from preference;
- include newcomers and experienced strategy players as distinct cohorts;
- use neutral wording;
- log rule questions and misinterpretations;
- do not tune only one concept after an early result.

Paper tests isolate decision structure from animation, latency and art. They do not measure interface feel or online reliability.

## 3. Measure the whole experience

| Dimension | Measure | Why |
|---|---|---|
| Comprehension | Teach-back, illegal-action attempts | Rules legibility |
| Decision quality | Choices and written rationale | Meaningful alternatives |
| Counterplay | Responses to strong moves | Strategic interaction |
| Agency | Player identifies consequential decisions | Actions matter |
| Fairness | Structural audit + perceived fairness | Outcome trust |
| Challenge | Effort, uncertainty and mastery | Appropriate difficulty |
| Frustration | Specific moment and cause | Identify defects |
| Rematch | Voluntary choice after wins and losses | Durable appeal |
| Learning | Repeat-session reasoning | Skill development |
| Balance | Outcomes by seat, map, skill and version | Find systemic advantage |
| Reliability | Error, delay, desync and reconnect | Technical trust |

## 4. Validated experience scales

PENS, GEQ and PXI measure different constructs and come from specific research contexts. They are not universal fun meters. Use a validated scale only when it fits the question. If you alter its wording, do not claim the modified instrument remains validated without evidence.

## 5. Statistical discipline

- preselect the primary metric;
- report sample size, exclusions and missing data;
- include uncertainty intervals;
- avoid repeated unplanned tests;
- counterbalance seats and map variants;
- use paired seeds only when conditions are truly comparable;
- keep exploratory and confirmatory findings distinct;
- separate human and bot results;
- report null and contradictory results;
- do not generalize convenience samples to the whole market.

Small studies may be best for discovering a rules misunderstanding, not proving market preference. Label qualitative results honestly.

## 6. Telemetry design

Use a narrow event schema only when it answers a question:

~~~json
{
  "event_id": "unique-event",
  "event_name": "command_resolved",
  "server_time": "timestamp",
  "match_id": "pseudonymous-id",
  "ruleset_version": "rules-v",
  "map_version": "map-v",
  "phase_id": "phase",
  "player_slot": "seat-1",
  "command_type": "action-name",
  "result_code": "accepted-or-reason",
  "state_hash": "canonical-hash",
  "build_version": "server-build"
}
~~~

Possible events: match created/started/completed; phase started/resolved; command submitted/accepted/rejected/resolved; reconnect; surrender; replay created/failed; tutorial step viewed/completed; accessibility setting changed; sanitized client/server error.

Do not log every cursor movement or hover. Avoid names, school, precise location, contact details, raw chat or unnecessary device identifiers. Pseudonymous data remains data about a person. Specify purpose, access, retention, deletion and whether aggregate data would suffice.

## 7. Balance workflow

Every patch needs an observed problem, causal hypothesis, supporting evidence, minimal change, expected side effects, regression tests, observation window and reversal condition. Break results down by skill, map, seat, first-player advantage, rules version and relevant matchups.

A low win rate can reflect a steep learning curve rather than weak design. A high pick rate can be novelty rather than strength. A bot exploit can expose a rules bug without proving humans will use it.

## 8. Bots are instruments

Use legal-random, greedy, heuristic and adversarial agents to test rules, loops, dominant strategies and stalemates. Preserve bot versions and hold out maps/seeds. Bots do not establish human comprehension, social experience or fun.

## 9. Test stages

- **Paper concept:** objective, actions, phase model and outcome clarity.
- **Rules prototype:** legality, counterplay, edge cases and strategic variety.
- **Interface prototype:** onboarding, feedback, accessibility and browser fit.
- **Online spike:** reconnect, duplication, latency and server authority.
- **Ranked preparation:** balance, rating, exploit review and disputes.

## References
Collins et al. (2026): https://doi.org/10.1038/s41586-026-10722-1  
Johnson et al. (2019): https://doi.org/10.1016/j.ijhcs.2018.05.003  
Vanden Abeele et al. (2020): https://doi.org/10.1016/j.ijhcs.2019.102370  
Ryan et al. (2006): https://doi.org/10.1007/s11031-006-9051-8  
Sweetser & Wyeth (2005): https://doi.org/10.1145/1077246.1077253  
Existing VORAVA protocol: ../../playtesting/README.md and ../../playtesting/SESSION_TEMPLATE.md
