# VORAVA — Map-Native Engine Architecture and Legacy Boundary

**Status:** Proposed technical architecture; no production implementation approved  
**Prepared:** 13 November 2026  
**Purpose:** Reuse deterministic engineering lessons without inheriting the legacy hex game’s rules.

## 1. Executive decision

Build the eventual VORAVA game around a **new map-native domain model**. Keep the current legacy prototype and its extracted deterministic core in a clearly isolated compatibility namespace.

The architectural rule is simple:

> Reuse infrastructure patterns. Do not reuse legacy gameplay types or assumptions as the new game’s domain model.

A separate draft PR (#6) currently extracts Legacy Prototype v1 into a host-independent TypeScript core, adding typed state, validation, replay, and a headless runner. That is valuable characterization and engineering work. It intentionally preserves the old 25-region map and old rules. It is not the new VORAVA engine.

The future engine should be created only after the core gameplay model has been paper-tested enough to define its state, commands, and resolution. This document describes boundaries and obligations, not a final technology stack.

## 2. What the legacy extraction proves, and what it does not

The Legacy v1 extraction work demonstrates that the old single-file prototype can be separated into modules and advanced through deterministic transition functions. It also establishes a separate browser preview and replay test path.

Current Legacy v1 artifacts include:
- numeric 25-region IDs and axial-grid adjacency;
- FFA, Duel, and Teams modes inherited from the old prototype;
- capital-rooted supply and passive income;
- treasury, manpower, garrisons, forts, depots, and marches;
- deterministic AI decisions and combat resolution;
- a fixed faction order and a fixed tick sequence;
- legacy-specific command validation and terminal checks;
- versioned command/tick replay logs and non-cryptographic state checksums.

Its own core README says the extraction is not the approved final VORAVA ruleset. It also records that the legacy page has not yet been wired to the extracted core and that replay persistence, cryptographic integrity, and multiplayer authority remain later work.

**Do not treat the old module names as a template for the new rules.** The future game may not have troops, capitals, depots, gold, manpower, or a one-second simulation tick.

The only potential reuse candidates are general engineering patterns:
- pure state transitions;
- immutable or isolated state updates;
- explicit command validation;
- typed events;
- invariants;
- reproducible replay;
- headless simulation;
- automated browser integration tests.

References:
- [Legacy Prototype v1 audit](LEGACY_PROTOTYPE_AUDIT.md).
- [Legacy v1 core notes on the Phase 1 draft branch](https://github.com/elliottdc10-sudo/frontier-pact/blob/feat/phase-1-core-contract/src/core/README.md).
- [Phase 1 legacy extraction PR #6](https://github.com/elliottdc10-sudo/frontier-pact/pull/6).

## 3. Architecture boundaries

Separate the future game into layers with explicit ownership.

| Layer | Responsibility | Must not own |
|---|---|---|
| Map content | Immutable map geometry, graph, start slots, objectives, declared variants | Player ownership, live orders, score |
| Ruleset definition | Approved action rules, resolution policy, scoring, terminal conditions, mode configuration | Browser DOM, network sockets, wall-clock timers |
| Simulation core | State transitions, validation, resolution, invariants, deterministic events | Rendering, accounts, payment, social chat |
| Agent policy | AI choices submitted through the same command contract as players | Direct mutation of match state |
| Multiplayer authority | Match lifecycle, player authentication, command admission, timing, authoritative state | Client-provided claims about authoritative outcomes |
| Replay/event store | Accepted commands, deterministic state transitions, snapshots, integrity metadata | Mutable current rules |
| Browser client | Map rendering, controls, selection, accessibility, animation, audio, local presentation | Authoritative match rules |
| Map authoring/QA tools | Editing, validation, graph analysis, greybox preview, map reports | Runtime authority or hidden gameplay effects |

The architecture should allow the same simulation core to be used by:
- paper-rule transcription tests;
- deterministic local simulation;
- bot tournaments;
- browser-based local play;
- authoritative online matches;
- replay inspection;
- spectator mode.

## 4. New domain model: separate content, rules, and match state

### 4.1 Map definition

Map definitions are static, versioned content:
- map ID and content version;
- visual geometry references;
- strategic regions and routes;
- objectives and starting slots;
- compatible variants;
- map validation metadata.

Map definitions must not change during a match. The match references the exact map version it started with.

### 4.2 Ruleset definition

A ruleset is a versioned set of approved mechanics:
- legal actions;
- player count and seat configuration;
- timing/resolution policy;
- action or command constraints;
- route/region interaction rules;
- scoring and end conditions;
- visibility and information rules;
- deterministic randomization policy, if any.

Do not use a mode label as a substitute for a ruleset. A mode should configure roster, scenario, or objective conditions without silently duplicating the core mechanics.

### 4.3 Match state

The future match state is a runtime object, not a map file. Candidate top-level fields include:
- match ID;
- map ID and exact map-content version;
- ruleset ID and version;
- match seed and deterministic random state if randomness is selected;
- phase or tick index;
- player roster and seat mapping;
- live region/route/objective state only for mechanics that exist;
- current accepted commitments/orders;
- pending resolution data;
- scores and terminal result only if the chosen rules use them.

Do not put optional fields like units, treasury, forts, depots, ownership, or supply into every match simply because the old prototype had them.

### 4.4 Commands and events

Use a command/event distinction:
- a **command** is a request from a player or agent;
- validation decides whether it is legal in the current state and phase;
- accepted commands produce a state transition;
- **events** describe what happened and can be presented to the player or stored for replay.

The command model is not decided yet. Candidate commands may eventually represent a positional commitment, a route order, a contest action, or a move. Do not implement a command union based on the old Recruit/Fortify/March list.

Example command envelope:

    {
      "schemaVersion": 1,
      "matchId": "match-example",
      "playerId": "seat-a",
      "clientCommandId": "seat-a-command-0042",
      "expectedPhase": "planning",
      "commandType": "candidate-action",
      "payload": {
        "targetId": "WIND-R-CENTER"
      }
    }

This is an envelope illustration, not a final VORAVA action schema. The server must validate the player, phase, referenced map object, command limits, and action-specific legality.

## 5. Simulation contract

### 5.1 Pure deterministic transitions

The rules core should expose a small number of deterministic operations. The final API names can change, but the contract should be:

- provide an immutable or safely isolated state input;
- provide a validated command or an explicit resolution input;
- return a new state plus structured events and a result;
- do not access a wall clock, browser APIs, network, filesystem, or global mutable state;
- do not generate unseeded randomness;
- reject invalid commands with stable reason codes;
- assert state invariants after transitions in test and development builds.

A simulation step should represent a declared game-time unit, phase transition, or resolution event. It must not be defined by how often the browser happens to call setInterval.

### 5.2 Explicit resolution ordering

If actions are simultaneous, the rules must specify:
- when planning opens and closes;
- how many commands or commitments may be submitted;
- how hidden commitments are stored;
- whether players can revise before the deadline;
- how a missing or late submission is treated;
- what is revealed and to whom;
- how conflicts are resolved;
- whether orders are applied in one batch or through deterministic substeps;
- how ties, invalid commands, simultaneous captures, and disconnects work.

If actions are sequential, define turn order, response windows, action limits, and how a player can react to the previous action.

If the game is continuous real-time, define fixed-step progression, command admission timing, rate limits, simultaneous events, pause/disconnect policy, and how wall-clock drift is handled.

Do not create a hybrid model accidentally by mixing an asynchronous browser timer with simultaneous secret commands and sequential array mutation.

### 5.3 Stable deterministic semantics

For competitive reproducibility:
- sort or otherwise explicitly order all collections whose iteration order affects gameplay;
- make tie-breaking rules visible and documented;
- store the match seed and random generator state if any random choice is used;
- keep simulation-critical numeric operations stable across supported runtimes;
- avoid time-dependent calculations inside rules;
- include ruleset and engine version in every replay;
- hash a canonical representation of state only for consistency checks.

A hash is not proof of identity, a digital signature, server authority, or anti-cheat protection. The Legacy v1 draft correctly labels its FNV-1a state checksum as non-cryptographic.

## 6. Multiplayer authority and synchronization

### 6.1 Recommended baseline: server-authoritative state

For a competitive browser game, the safest initial architecture is a server that owns the authoritative match state and validates every accepted command. The browser sends player intent, not a proposed outcome.

The server should:
1. authenticate the session;
2. verify match membership and seat;
3. verify command sequence and deadline;
4. validate the command against the active map, ruleset, phase, and player state;
5. accept or reject with a reason;
6. advance the authoritative simulation;
7. emit structured events and state updates;
8. persist the match or replay according to the product policy.

The browser can animate a likely outcome for responsiveness, but it must reconcile to the server’s confirmed state.

Nakama’s authoritative multiplayer documentation describes this general pattern: the server receives player input, validates it, and runs custom match logic with a fixed tick rate. This is an architecture reference, not a recommendation to choose Nakama as VORAVA’s provider.

Source: [Heroic Labs, Authoritative Multiplayer](https://heroiclabs.com/docs/nakama/concepts/multiplayer/authoritative/).

### 6.2 Alternatives are timing-dependent

| Model | Basic idea | Potential fit | Main risks |
|---|---|---|---|
| Server-authoritative commands | Clients submit actions; server validates and advances state | Turn-based, planning, low-frequency strategic orders, real-time with server tick | Requires server capacity and a careful client synchronization layer |
| Deterministic lockstep | Clients exchange inputs and run the same simulation | Potential fit for RTS-like games with many entities and tolerable input delay | Slowest client can stall progress; every client must remain deterministic; untrusted clients create integrity concerns |
| Delayed-action model | Orders are scheduled and broadcast for a future simulation step | Potential fit for simultaneous or ordered strategy actions | Requires explicit scheduling, conflict resolution, and missing-input policy |
| Snapshot/state synchronization | Server sends state snapshots; clients interpolate presentation | Useful when clients display changing state without predicting all rules | More bandwidth and careful snapshot versioning; snapshots do not replace command validation |

Gaffer On Games’ deterministic lockstep and snapshot-interpolation articles explain the key trade-offs. Valve’s Source networking documentation covers command latency, server updates, interpolation, and prediction. These sources describe technical patterns from different genres, so they should guide a decision rather than be copied without testing.

Sources:
- [Gaffer On Games, Deterministic Lockstep](https://gafferongames.com/post/deterministic_lockstep/).
- [Gaffer On Games, Snapshot Interpolation](https://gafferongames.com/post/snapshot_interpolation/).
- [Valve Developer Community, Source Multiplayer Networking](https://developer.valvesoftware.com/wiki/Source_Multiplayer_Networking).

### 6.3 Why not choose the network model now?

A simultaneous planning game may exchange relatively few messages at phase boundaries. A high-frequency real-time game may require periodic authoritative simulation and snapshots. A sequential game may be simpler still.

The correct network model depends on the actual game loop, number of entities, update frequency, response-time expectations, and reconnect policy. Build a paper prototype first, then estimate traffic and latency requirements from real action frequency.

## 7. Replay, event history, and snapshots

A replay should be a versioned artifact containing:
- replay schema version;
- match ID;
- map ID and exact content version/hash;
- ruleset ID and version;
- simulation engine version;
- initial match configuration;
- seed and initial random state when applicable;
- accepted commands with player/seat and sequence;
- explicit phase transitions or simulation steps;
- relevant server decisions such as deadline handling;
- periodic state snapshots if needed;
- state hashes for divergence detection.

Replay playback should call the same rules core as a live match. Do not maintain a separate simplified replay implementation.

For long matches, use periodic snapshots to reduce replay time, but preserve the authoritative event history needed for audit and reconstruction. A snapshot must declare the engine, ruleset, and map versions it depends on.

## 8. AI architecture

AI should be a policy layer that submits legal commands through the same interface as a human player.

Possible AI components:
- tactical evaluation of route/objective opportunities;
- strategic planning over the region/route graph;
- opponent-model or history-based predictions;
- uncertainty estimates where information is hidden;
- difficulty or style configuration.

Do not let an AI policy mutate the match state directly. This lets the same validation and replay system capture human and AI decisions.

Use several distinct agent styles during testing:
- route concentrator;
- flexible alternate-route player;
- objective-focused player;
- reactive defender;
- opportunistic flanker;
- conservative or information-seeking player.

These are test policies, not approved factions or final playstyles. Their purpose is to expose dominant strategies and brittle map designs, not to establish fun through simulation.

## 9. Test architecture

The future engine should be testable at several levels.

### 9.1 Unit tests
- command validation;
- transition rules;
- graph reachability;
- state invariants;
- terminal conditions;
- conflict resolution and tie-breaking;
- map-variant application.

### 9.2 Property and invariant tests
- no command can reference an unknown map object;
- no player can submit a command for another seat;
- invalid input never mutates authoritative state;
- replaying the same initial state and accepted command sequence yields the same state;
- state transitions preserve every declared invariant;
- route reachability agrees with the map graph;
- map transformations preserve the declared parity constraints.

### 9.3 Golden replay tests
Store a small number of intentionally selected replays that cover:
- ordinary play;
- simultaneous conflicts;
- alternate route use;
- disconnected or contested routes;
- end conditions;
- missing or late command handling;
- unusual but legal edge cases.

When a rule changes, either the expected replay result changes with a decision record or the test catches an accidental regression.

### 9.4 Headless and AI tournament tests
Run many seeds and starting-seat permutations. Track:
- win distribution by seat;
- opening and route frequency;
- objective access;
- match duration;
- action diversity;
- dead or invalid actions;
- dominant-strategy indicators;
- state invariant failures.

Agent results are screening data. They do not replace human playtests.

### 9.5 Browser integration tests
The actual browser client should be tested against the same core with:
- map selection and zoom;
- route selection and path highlighting;
- legal and rejected command feedback;
- reconnect and stale-state handling;
- keyboard interaction;
- reduced motion and high contrast;
- match-end and replay transitions.

## 10. Repository and migration boundary

### 10.1 Preserve the legacy implementation

Keep the existing index.html and Legacy v1 code intact while the new design is validated. Do not silently turn legacy behavior changes into map-native behavior changes.

The legacy extraction work may remain useful for:
- reference tests;
- examples of pure transition functions;
- replay infrastructure experiments;
- browser integration patterns;
- build and CI setup.

### 10.2 Create a distinct map-native namespace

When implementation is authorized, use an explicitly separate domain boundary, for example:

- src/legacy-v1/ for the old game, if its extraction is accepted;
- src/map-native/content/ for map definitions and validation;
- src/map-native/domain/ for new state and commands;
- src/map-native/rules/ for the chosen ruleset;
- src/map-native/simulation/ for deterministic transitions;
- src/map-native/agents/ for AI policies;
- src/client/ for rendering and controls;
- src/server/ for authoritative matches and persistence;
- src/replay/ for versioned replay formats.

These paths are illustrative. The important rule is that map-native domain code must not import legacy RegionState, numeric hex adjacency, old resource types, or legacy combat functions.

### 10.3 Safe extraction strategy

1. Freeze and preserve the old prototype baseline.
2. Complete the old core extraction only as a legacy characterization milestone.
3. Paper-test the map-native control and order models.
4. Approve the new static map schema and a first map-content version.
5. Define the new map-native state and command contract.
6. Implement the smallest deterministic map-native core without a production UI.
7. Add a headless runner and golden replays.
8. Implement The Long Wind as a greybox client.
9. Validate the same core on a different topology.
10. Only then design the authoritative multiplayer service and persistence layer.

Do not start by replacing the current browser page with a new engine before the rules are understood.

## 11. Security and integrity requirements

- Treat client input as untrusted.
- Validate all command ownership, timing, and target references on the authoritative server.
- Do not trust a client-side score, ownership update, replay hash, or animation.
- Bound command size, map size, replay size, and parser complexity.
- Keep administrative secrets and signing keys out of the browser bundle.
- Version all map and ruleset inputs.
- Log server-side accepted/rejected command decisions for support and integrity analysis.
- Protect private match and account data with least-privilege access.
- Provide a safe reporting and moderation design before social features become public.
- Do not collect more player data than is needed for matchmaking, match integrity, and product operations.

This is a baseline checklist, not a complete threat model. A production security review requires the chosen hosting, identity, storage, and networking providers.

## 12. Accessibility and interaction architecture

A strategic map must not be the only way to read or manipulate the game state.

Provide:
- a text-readable list or panel of selectable regions, routes, and objectives;
- keyboard-accessible map selection and command submission;
- visible focus indicators;
- color-independent ownership and danger cues;
- high-contrast and reduced-motion options;
- scalable labels and minimap symbols;
- an event log that explains successful and rejected actions;
- accessible names and states for controls.

WCAG 2.2 includes relevant requirements such as keyboard operation, use of color, text contrast, non-text contrast, focus visibility, and reflow. A complex game map may reasonably need a two-dimensional viewport, but surrounding controls and information should remain usable at different zoom and viewport sizes.

Sources:
- [W3C, WCAG 2.2](https://www.w3.org/TR/wcag/).
- [W3C Understanding Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color/).
- [W3C Understanding Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast/).

## 13. Architecture decision record template

Every major infrastructure decision should capture:

| Field | What to record |
|---|---|
| Decision ID | Stable identifier |
| Context | The gameplay and product requirement driving the choice |
| Options | Considered alternatives |
| Evidence | Research, measurements, prototypes, or platform constraints |
| Decision | Selected approach, if one is justified |
| Consequences | Cost, latency, complexity, limitations, and migration impact |
| Reversal cost | What becomes difficult if the decision is changed |
| Revisit trigger | What evidence would justify reopening it |
| Owner/status | Responsible reviewer and current status |

Do not declare a server provider, browser framework, database, transport, or cloud architecture “best” before the gameplay timing model and load expectations are known.

## 14. Open decisions

- Real-time, simultaneous, sequential, or hybrid order timing.
- State representation for control and contested objectives.
- Whether the game has physical units.
- Whether local pathfinding or collision is required.
- Whether the simulation needs fixed-step ticks or phase transitions.
- Ruleset versioning and replay retention policy.
- Authoritative server provider and deployment topology.
- Reconnect, surrender, timeout, and AFK rules.
- Data retention, account systems, moderation, and reporting.
- How spectators and replays access hidden or private match information.

## Final status

**Adopt the architecture boundary, not a technology stack.** The future VORAVA engine should be map-native and independent of Legacy v1 rules. The old extraction may supply useful engineering patterns, but the new game’s state and commands must be designed from its own tested mechanics.
