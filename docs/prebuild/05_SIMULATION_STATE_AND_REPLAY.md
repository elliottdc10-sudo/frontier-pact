# VORAVA Pre-Build 05 — Simulation, State, Determinism and Replay

**Status:** Architecture requirements; Phase 0 audit and core-loop selection remain prerequisites.

## 1. One canonical rules model

The simulation should own the authoritative state. The browser renders a view of that state. UI handlers should submit commands; they should not mutate score, ownership or match outcome directly.

A minimum state may include:
- ruleset/schema version;
- immutable map ID/revision;
- match ID, seed and RNG version if used;
- phase/round/tick;
- player seats;
- resources and action budgets;
- entities, owners, positions and statuses;
- public and private information;
- deadlines where rules make time authoritative;
- terminal result and reason.

Do not build a universal engine for mechanics that have not been selected.

## 2. Commands and validation

A command envelope should identify protocol version, match, authorized player/seat, unique client command ID, expected phase/state version and action parameters.

The authority validates identity, membership, legality, timing, visibility, cost and target state. Accepted commands resolve through the rule model and enter the record. Rejected commands return stable reason codes. Duplicate IDs must not execute twice.

The client sends “attempt action X on target Y,” not “I now own Y” or “my score is 50.”

## 3. Determinism and fixed-step semantics

For a given rules version, map revision, initial state, seed and ordered accepted inputs, the core should reproduce the same sequence of states and outcomes. This enables headless tests, replay and exact bug reproduction.

Potential sources of divergence include:
- unseeded random calls;
- unstable iteration order;
- wall-clock reads inside rules;
- floating-point differences across runtimes/builds;
- concurrency/race conditions;
- hidden state accidentally included in view-dependent logic;
- animation or rendering callbacks mutating game state;
- external network responses influencing resolution.

If cross-platform bit-exact determinism is required, use integer or fixed-point arithmetic for authoritative calculations where appropriate, and test the actual target runtimes. Do not assume that “same JavaScript source” guarantees identical state on all engines.

## 4. Lockstep, authoritative server and rollback are different models

**Deterministic lockstep:** peers exchange inputs and simulate the same world. It can reduce bandwidth for large entity counts and make input-log replay natural, but every peer must remain deterministic and input arrival can stall progression.

**Authoritative server:** clients send commands and receive validated state/views. The server owns truth and can prevent clients from authoring official outcomes, but it needs state distribution, room lifecycle, persistence and reconnect design.

**Rollback/prediction:** a simulation advances using predicted inputs, then restores and re-simulates when actual inputs arrive. This can reduce perceived input delay, but it adds complexity and works best when state is cheap to snapshot and simulation is fast/deterministic.

A strategy browser game with low-frequency commitments may not need rollback. Choose based on measured input cadence, action simultaneity, entity count, latency tolerance and privacy model.

## 5. Randomness policy

For each random system define purpose, visibility, timing, seed derivation, generator version, seat symmetry and replay behavior. Keep unrelated random streams separate: adding decorative random map details must not change a later competitive outcome. If a random event affects a decision, show enough information for informed play.

## 6. Event log and replay contract

A replay should preserve:
- ruleset and engine version;
- map revision and generator metadata;
- seed/RNG version;
- ordered accepted commands and sequence numbers;
- snapshots/checkpoints as needed;
- player-seat mapping;
- terminal result;
- build/protocol version;
- privacy and visibility classification.

It should answer what state existed, which action was accepted, why it was legal, which rule resolved it, what changed, who could see it and why the match ended.

A deterministic command replay is compact but may require the matching rules engine version. A state-recorded replay consumes more storage but can be more resilient to engine changes. Decide which replay promise the product actually needs.

## 7. Hidden information and view projections

Maintain distinct views for player A, player B, team, public spectator, delayed spectator and administrator. Never send hidden objectives or sealed commitments to a client and merely hide them visually. Inspect JSON payloads, IDs, event order, errors, timing and replay metadata for leaks.

## 8. Snapshots and recovery

Test that initial state + event log equals final state; snapshot restore + suffix equals uninterrupted simulation; duplicate events have one effect; missing or corrupt events are detected; old rules versions are not silently reinterpreted. A snapshot is an optimization, not a substitute for rule history.

## 9. Test matrix

- golden fixtures for every action;
- property testing over legal/illegal command sequences;
- duplicate, reordered and delayed command behavior;
- deterministic execution across supported runtimes;
- hidden-information leak tests;
- snapshot restore and replay seek;
- corrupted logs and rules-version mismatch;
- terminal-state command rejection.

## References
Glenn Fiedler, Deterministic Lockstep (2014): https://gafferongames.com/post/deterministic_lockstep/  
Glenn Fiedler, Game Networking overview (2010): https://gafferongames.com/post/what_every_programmer_needs_to_know_about_game_networking/  
Bettner & Terrano, Age of Empires networking (2001): https://www.gamedeveloper.com/programming/1500-archers-on-a-28-8-network-programming-in-age-of-empires-and-beyond  
OWASP WebSocket Security: https://cheatsheetseries.owasp.org/cheatsheets/WebSocket_Security_Cheat_Sheet.html

**Unresolved:** specific tick/phase model, serialization, event store, server model, protocol and snapshot cadence.
