# 22. Data Schema, Replay and Migration Strategy

**Status:** architecture requirements; concrete schemas should be generated from the chosen ruleset.

A replayable game needs more than a save file. It needs a durable explanation of how an authoritative match moved from its initial state to its final result. That requires versioned rules, event schemas, deterministic ordering, immutable map artifacts and migration policies.

## 1. Separate data categories

Keep these categories distinct:

**Static content:** maps, terrain definitions, unit definitions, action definitions, objectives, visual metadata and localization keys.

**Rules configuration:** costs, timings, scoring, visibility rules, victory conditions, map pool and mode modifiers.

**Match state:** current authoritative entities, resources, ownership, phase, tick, timers and random generator state.

**Event history:** accepted commands, state transitions, phase changes, scoring events, disconnect outcomes and terminal result.

**Account and social data:** identity, preferences, ratings, friends, reports and moderation records. These have different privacy, retention and access requirements from match state.

**Presentation state:** camera, UI layout, animation progress and accessibility preferences. This should not affect the simulation and may not belong in a competitive replay.

## 2. Event log and snapshots

An event log records authoritative state transitions in order. A snapshot records a complete state at a known event sequence. A replay can load the nearest valid snapshot and apply later events.

Snapshots reduce replay time; events preserve explanation and auditability. Keep both where cost and retention policy permit.

Each event should include:
- event schema version;
- match ID;
- monotonically increasing server sequence;
- simulation tick or phase;
- event type;
- affected entity identifiers;
- validated before/after values or sufficient transition data;
- causation reference to the accepted command;
- rules version;
- timestamp for operations, not for deterministic resolution.

Do not store only the final state. It cannot explain why the game ended that way.

## 3. Deterministic replay requirements

A replay must bind to:
- exact ruleset version;
- exact map artifact hash;
- generator version and seed where applicable;
- simulation engine version;
- initial state;
- accepted command/event sequence;
- random seed and deterministic random stream state;
- relevant configuration.

A seed without a generator version is insufficient. A rules version without a simulation implementation identifier may also be insufficient if old code changes.

The simulation should avoid reading wall-clock time, browser state, rendering state or uncontrolled random sources. If deterministic replay is required, every random draw should come from a controlled generator and be recorded or reproducible from a stable stream.

## 4. Event sourcing versus state snapshots

Do not assume full event sourcing is automatically best. A pure event-sourced system can be expensive to evolve and query. A snapshot-only system makes audits and replay explanations weak. A pragmatic hybrid can use:
- authoritative transactional state;
- append-only match event log;
- periodic snapshots;
- immutable final result record;
- replay export generated from the event stream.

Choose retention periods based on cost, player support needs, security, privacy and legal obligations. Competitive integrity may justify retaining a limited audit record, but it does not justify indefinite retention of every account detail.

## 5. Schema evolution

Every persisted object needs an explicit version. Define:
- required fields;
- optional fields and defaults;
- enum expansion behavior;
- unknown-field handling;
- deprecated fields;
- migration functions;
- rollback policy;
- compatibility test fixtures.

Never reinterpret an old field silently. If a rule changes meaning, create a new schema or rules version. A replay of an old match must use old semantics, not current balance values.

## 6. Content-addressed immutable maps

Store a canonical serialized map artifact and calculate a content hash. Match records point to that artifact. If a map is later edited, publish a new artifact rather than overwriting the old one.

This supports:
- reproducible matches;
- map-pool audits;
- dispute resolution;
- bug reproduction;
- regression tests;
- fair replay viewing after content updates.

## 7. Privacy boundaries

A replay may contain hidden orders, private objectives, or information that was not visible to all players at the time. Define separate views:
- player-visible replay;
- delayed spectator replay;
- internal moderation/audit replay.

Do not expose hidden information through a public replay before the match or event window makes disclosure safe. A spectator API must apply the same information policy as the product rules.

## 8. Replay explainability

A replay should answer:
- what action was submitted;
- whether it was accepted;
- why it was legal;
- when it resolved;
- what state changed;
- which rule caused the outcome;
- what information was visible to each player at that moment.

For simultaneous resolution, the interface should show the shared snapshot and resolution phases rather than inventing a misleading sequential narrative.

## 9. Integrity checks

Use state hashes at stable checkpoints. A hash mismatch should trigger diagnostic capture, not silently overwrite the divergent state. Record engine build, rules version, map hash and event sequence so a mismatch can be reproduced.

Replay validation should run in CI against a fixed corpus of historical matches. Every rules change must declare whether old replays remain supported, are view-only, or require a pinned legacy engine.

## 10. Required deliverables

Before ranked launch:
- schema registry;
- event catalogue;
- snapshot format;
- replay privacy model;
- map artifact format;
- rules-version policy;
- migration and rollback policy;
- deterministic replay corpus;
- event integrity tests;
- replay support and retention policy.
