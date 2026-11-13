# Engineering Quality and QA

## Test pyramid
Prioritize unit tests for rules; property tests for invariants; integration tests for phase transitions; deterministic replay fixtures; map validators; browser end-to-end tests; network/load tests. Fast rules tests cover large transition volumes; browser tests verify real user journeys.

| Layer | Example | Defect |
|---|---|---|
| Unit | Resolve one action | Rule math |
| Property | Random command sequences | Broken invariant |
| Fuzz | Malformed payloads | Unsafe parsing |
| Golden replay | Known input log | Regression/nondeterminism |
| Integration | Full match lifecycle | Transition bug |
| Map validation | Reachability/seat rotation | Invalid map |
| Browser E2E | Tutorial and match | UX failure |
| Accessibility | Keyboard/screen reader | Inaccessible control |
| Network chaos | Delay/loss/reconnect | Ordering/recovery |
| Load/soak | Long room sessions | Leak/capacity |
| Security | Unauthorized command | Trust-boundary failure |
| Migration | Old replay | Compatibility |

## Deterministic regression
For every match bug capture rules version, map revision, seed, accepted commands, failing state hash, expected/actual result and runtime build. Save as regression fixture.

## Properties
Legal actions preserve invariants; illegal actions do not mutate state; identical replay inputs reproduce output; duplicate command IDs resolve once; terminal states reject gameplay actions; map references are valid; hidden state is absent from unauthorized projections; snapshot restore matches uninterrupted execution.

## Browser and network matrix
Test Chromium, Firefox and Safari/WebKit; mouse/keyboard, trackpad, touch tablet, low-end laptop, high-DPI, reduced motion, keyboard-only, screen reader and interrupted network. Simulate latency, jitter, packet loss, duplicate/delayed messages, reconnect, hidden tab, server restart, stale client and persistence failure.

## QA gates
Before player testing: no known data corruption; core invariants pass; primary journey works; errors recover; staging is isolated; no secrets in client bundle; telemetry is purpose-limited; accessibility smoke checks pass; map/rules versions recorded.

## Repository constraints
PR #3 remains separate. `index.html` is the legacy prototype and must not be edited in this planning pass. Phase 0 audits behavior and creates characterization tests before extraction. Do not silently change prototype rules or migrate frameworks without measured need.

Sources: Google SRE https://sre.google/workbook/canarying-releases/; OWASP https://cheatsheetseries.owasp.org/cheatsheets/WebSocket_Security_Cheat_Sheet.html; MDN Page Visibility https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API; MDN WebSocket https://developer.mozilla.org/en-US/docs/Web/API/WebSocket; WCAG 2.2 https://www.w3.org/TR/WCAG22/
