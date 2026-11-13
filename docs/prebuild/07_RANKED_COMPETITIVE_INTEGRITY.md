# VORAVA Pre-Build 07 — Ranked Play and Competitive Integrity

**Status:** Future ranked-system requirements. Ranked is not required for the first prototype.

## 1. Ranked is a promise

A ranked ladder tells players that results are comparable, rule application is consistent and manipulation is controlled. If the core loop is unstable, ranked multiplies the cost of every defect. Build it only after the rules, maps, replay and authoritative result path are stable.

Ranked launch prerequisites:
- immutable and versioned ruleset/map pool;
- server-authoritative accepted actions and results;
- tested rating model;
- published timeout, surrender and abandonment policies;
- audit/replay capability with privacy boundaries;
- anti-cheat threat model;
- support, dispute and appeal process;
- transparent changes and reset policy.

## 2. Separate rating concepts

Do not overload one visible number:
- **Skill estimate:** current estimate of player strength.
- **Uncertainty:** confidence in that estimate.
- **Volatility:** how quickly estimated skill may change.
- **Visible rank:** public progression display.
- **Matchmaking range:** acceptable search envelope.
- **Season standing:** relative position in a defined period.

Glicko-2 models rating, rating deviation and volatility, but assumptions about rating periods, results and population must fit VORAVA. A low-volume ladder may need a different update cadence than a high-volume game. Do not copy another title's constants.

## 3. New player placement

For new accounts:
- begin with higher uncertainty;
- avoid presenting a provisional estimate as a stable skill label;
- match against appropriately uncertain opponents;
- do not require a huge placement grind before normal play becomes available;
- detect obvious manipulation using multiple contextual signals, not a single IP/device match;
- explain provisional status and how results affect it.

Early losses should not feel like a permanent label. Practice should remain available.

## 4. Match quality and queue health

Measure skill gap, uncertainty, latency, wait time, cancellation, early quit, rematch, disconnect, repeat-opponent frequency, seat/map and first-player effects. When population is low, tell the player when search range broadens or offer an unranked/private route. A knowingly wide match should not be labeled as identical in fairness to a close match.

## 5. Map pool and updates

Every ranked map must have an immutable revision. For each change:
1. state the observed problem;
2. state the hypothesized cause;
3. compare candidate fixes;
4. test relevant seats and skill cohorts;
5. evaluate strategy diversity and side effects;
6. preserve old replay interpretation;
7. publish the change and practice window.

Do not alter maps mid-match unless the rules explicitly define it.

## 6. Seasons and rating decay

A season adds identity and tournament rhythm but also resets, population splits and pressure to play. Determine whether reset applies to rating, visible rank, uncertainty or only rewards. Do not use inactivity decay solely to manufacture logins. Decay is justified only if stale estimates are a real match-quality problem and the rule is clearly explained.

## 7. Spectating and replays

Public spectator, delayed full spectator, player-specific view and post-match full replay are different permission levels. Hidden objectives and sealed commitments must not leak before reveal. Live spectator chat can enable stream-sniping or collusion; define delays and communication boundaries before publishing live feeds.

## 8. Tournament readiness

A manual private tournament can test demand before custom software. Define locked rules/map versions, player eligibility, seeding, tie-breaks, schedules, grace periods, forfeits, replay permissions, result verification, disputes, organizer access and emergency pause.

## 9. Anti-cheat without overreach

Threats include forged commands, unauthorized seats, duplicate commands, hidden-state extraction, timing manipulation, automation at scale, collusion, denial of service and replay tampering. Begin with server validation, least privilege, event integrity and anomaly review. Do not make invasive client surveillance the default. An anomaly is a signal for review, not proof of cheating.

## 10. Appeals and fairness

Serious sanctions require a published policy, reason categories, evidence standard, proportionate response and appeal path. Protect reporter privacy and guard against report brigading. Keep enough evidence to review a match, but define access and retention.

## 11. Ranked acceptance gate

- [ ] command validation is server-authoritative;
- [ ] duplicate/late commands cannot create double results;
- [ ] outcomes persist idempotently and are auditable;
- [ ] rating uncertainty has been validated against real results;
- [ ] map, seat and first-player effects are measured;
- [ ] current rules/maps are versioned;
- [ ] timeout, disconnect, surrender and forfeit rules are public;
- [ ] spectator/replay permissions are explicit;
- [ ] support and appeal processes have owners;
- [ ] rollback and incident paths are rehearsed.

## References
Glickman, Glicko-2: https://glicko.net/glicko/glicko2.pdf  
OWASP WebSocket Security: https://cheatsheetseries.owasp.org/cheatsheets/WebSocket_Security_Cheat_Sheet.html  
Collins et al. (2026): https://doi.org/10.1038/s41586-026-10722-1

**Unresolved:** rating constants, season length, rank tiers, decay, rewards, tournament system and anti-cheat vendor.
