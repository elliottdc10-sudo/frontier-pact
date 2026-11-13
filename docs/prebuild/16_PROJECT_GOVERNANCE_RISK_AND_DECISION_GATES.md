# Project Governance, Risk and Decision Gates

## Decision vocabulary
Established constraint; working direction; hypothesis; unresolved; deferred; rejected. A report, mockup or bot win rate does not approve a mechanic. Approval requires an explicit decision record and evidence.

## Dependency graph
```text
Product promise -> candidate comparison -> formal ruleset
 -> map/topology + state/simulation model
 -> paper/digital prototype + playtests
 -> core-loop decision
 -> UX/content/balance/browser implementation
 -> authoritative online prototype
 -> reconnect/integrity/privacy/accessibility/QA
 -> ranked/public readiness
 -> seasons/tournaments/live operations/monetization review
```

Research can run in parallel, but downstream production should not be committed before upstream decisions stabilize.

## Scope tiers
| Tier | Timing | Examples |
|---|---|---|
| P0 | Before serious prototype | Candidate rules, actions, outcome, basic map, test protocol |
| P1 | Before online playtest | Server authority, reconnect, result integrity, privacy, accessibility |
| P2 | After loop evidence | More maps, AI diversity, replay browser, map editor |
| P3 | Post-product validation | Ranked seasons, tournaments, social graph, campaign, cosmetics, monetization |

P3 is not a promise.

## Ready/done
Ready: problem explicit; ruleset dependency known; alternatives documented; state/errors specified; accessibility/privacy considered; telemetry question defined; tests/acceptance criteria exist; scope and owner clear.
Done: behavior matches specification; normal/boundary/invalid tests pass; hidden state does not leak; accessibility works; errors recover; docs updated; versioning addressed; telemetry purpose-limited.

## Risk register
| Risk | Signal | Mitigation |
|---|---|---|
| Premature loop choice | Secondary systems treated as facts | Candidate tests |
| Rules ambiguity | Different interpretations | Action cards/teach-back |
| Dominant strategy | Same line repeatedly wins | Diverse agents/human tests |
| Snowball | Trailing player has no choices | Track practical decision point |
| Hidden-state leak | Private values in payload | Server projections/leak tests |
| Map unfairness | Seat advantage | Mirrored tests |
| Backend overbuild | Services before loop | Minimal measured architecture |
| Reliability gap | Reconnect untested | Idempotency/chaos tests |
| Moderation debt | Chat without owner | Constrained communication |
| Accessibility retrofit | Hover/color dependency | Semantic interaction |
| Monetization pressure | Paid power/streaks | No monetization in research |
| Operational overload | Cadence exceeds staffing | Sustainable scope |
| IP risk | Untracked assets | Provenance/license manifest |
| Browser failures | WebKit/hidden-tab defects | Explicit matrix |

Estimate by work package, uncertainty and dependencies, not invented dates. Record smallest deliverable, unknowns, expertise, dependencies, test environment, rework, operating cost and rollback.

## Review rhythm
Review evidence, contradictions, candidate scorecard and risks at each gate. Update decision log. Advance, revise, hold or reject. Reopen only with new evidence or changed constraints.

## PR sequence
Research handbook; review contradictions; Phase 0 legacy audit; paper candidate tests; formal selected ruleset; simulation spike; instrumented playable; online proof; public-test readiness. This does not authorize merging PR #3.

## Non-goals
No final loop selection, new mechanics, production accounts, ranked ladder, payments, free-form chat/voice, large 3D engine, live-service promise or edits to `index.html`.
