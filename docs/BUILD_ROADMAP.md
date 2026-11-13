# VORAVA Build Roadmap

**Document status:** proposed engineering plan, version 1  
**Prepared:** 12 November 2026  
**Current implementation baseline:** single-file browser prototype in `index.html`  
**Product identity:** VORAVA (working identity); Vorava is the planet  
**Gameplay status:** core loop, tick cadence, rules, modes, and mechanic mix are not yet locked

This is a build plan, not an approval to silently finalize game rules. It describes how to create the technical system that lets VORAVA rules be tested, compared, played, and eventually operated online. Unknown game design remains `TBD`.

## 1. Executive recommendation

Build **one deterministic, headless TypeScript simulation core** and reuse it in four places:

1. the browser client;
2. a Node.js command-line simulation runner;
3. AI agents and tournament experiments;
4. the future authoritative multiplayer server.

Keep rendering, browser APIs, network transport, wall-clock timing, persistence, analytics, and external services outside the rules core.

The first serious engineering milestone is not ranked matchmaking, reinforcement learning, a 3D planet, or a large engine rewrite. It is this:

> Given the same rules version, map definition, initial seed, configuration, and ordered accepted player commands, VORAVA must reproduce the same sequence of game states and outcomes. The same core must run with no browser, no UI, and no network.

That single capability unlocks regression replay, fast automated matches, AI evaluation, balance experiments, server validation, and reliable debugging.

### Recommended initial technical direction

| Area | Proposed direction | Reason | Revisit when |
|---|---|---|---|
| Core language | TypeScript | Current prototype is JavaScript; browser, Node runner, and server can share the same rules implementation. | Profiling proves a specific hot path cannot meet its measured budget. |
| App build | Small Vite + TypeScript setup | Minimal browser build and development loop without requiring a full game engine. | App routing, account system, or larger UI needs justify a framework. |
| Workspaces | Start with a small npm workspace or a simple package boundary | Avoid architecture theatre while separating core from browser code. | Multiple independently versioned deployables or dependency conflicts appear. |
| Test runner | Vitest | Fast unit and integration tests close to TypeScript source. | A specific testing need is not covered. |
| Property tests | fast-check | Generates command sequences and shrinks failures to replayable counterexamples. | A measured limitation appears. |
| Browser tests | Playwright | Exercises actual Chromium, Firefox, and WebKit behavior plus responsive interaction. | Keep it as an end-to-end layer, not a substitute for core unit tests. |
| Headless simulation | Node.js CLI using the exact same core package | Enables rapid local and CI simulation without browser rendering. | A benchmark proves a native compiled runner is necessary. |
| Rendering | Keep the current SVG/DOM renderer initially | A 25-region prototype does not justify a graphics framework by default. | Profiling and map scale show a real rendering bottleneck. |
| Worker use | Optional Web Worker adapter for heavy client-side simulation or analysis | The rules core remains host-independent; workers protect UI responsiveness. | Measured main-thread work causes visible stalls. |
| Online transport | WebSocket first | Familiar bidirectional transport, broad support, straightforward debugging. | Measured requirements justify WebTransport or another protocol. |
| Multiplayer model | Server-authoritative room | Server validates actions and owns the official state. | Only change after a security, latency, or game-design review. |
| Match server | Benchmark a small Colyseus 0.18 room against a minimal Node WebSocket service | Colyseus supplies rooms, state synchronization, and matchmaking; a minimal service may be simpler for a small ruleset. | Load, lifecycle, cost, and operational tests select one. |
| Frontend hosting | Keep Vercel for static/browser deployment and previews | Existing project is already connected and Vercel now supports WebSockets GA. | Measure backend hosting and deployment constraints separately. |
| Large-scale AI | Not yet | Strong baselines and reproducible evaluation are prerequisites. | The rules and action space stabilize and baseline agents expose hard problems. |

Do not start with Rust/Wasm, an ECS, WebGPU, Kubernetes, multiple microservices, a large analytics stack, or deep reinforcement learning. Those may become useful; none is currently proven necessary.

## 2. What exists today

The current repository is a small but useful browser prototype, not yet a reusable game platform.

### Observed baseline

- A single `index.html` contains layout, CSS, SVG map rendering, UI interaction, game state, rules, and simple AI behavior.
- Its current board contains 25 regions in a 5 × 5 axial hex arrangement.
- The browser timer drives a one-second game step.
- The same script handles setup, player actions, recruitment, fortification, depots, supply connectivity, marches, combat resolution, AI turns, win checking, and rendering.
- FFA, duel, and team modes are selectable prototype settings.
- The current AI is a small deterministic heuristic, not a learned policy or a demonstrated strong opponent.
- There is no separate headless engine, CLI tournament runner, persistent match history, server-authoritative room, account/matchmaking stack, or formal balance experiment system in the repository.

### Preserve the prototype before extracting it

Use the current implementation as **Legacy Prototype v1**. Before reorganizing it:

1. Record its starting configuration and map.
2. Capture a few normal match traces and important edge-case traces.
3. Write down the actual rules currently implemented, not what the UI implies.
4. Identify accidental behavior, inconsistent mode logic, and known defects separately from intentional design.
5. Decide which behaviors are characterization fixtures and which should be corrected in the new core.
6. Preserve a working link/build so extraction can be compared against the original.

Do not describe all current behavior as approved design. The old prototype is evidence of implementation, not a final rules contract.

## 3. Target architecture

The target should be a **modular monolith with strong boundaries**, not a collection of services built before there is a need.

```text
                         VORAVA BROWSER CLIENT
                ┌──────────────────────────────────┐
                │ UI / HUD / input / map renderer  │
                │ WebSocket client / local replay │
                └───────────────┬──────────────────┘
                                │ player intents
                                ▼
                    AUTHORITATIVE MATCH SERVICE
                ┌──────────────────────────────────┐
                │ authentication + room lifecycle  │
                │ command validation + tick clock  │
                │ accepted command ordering        │
                │ reconnect + snapshot recovery    │
                └───────────────┬──────────────────┘
                                │
                                ▼
                      SHARED GAME CORE
                ┌──────────────────────────────────┐
                │ state + map rules + transitions  │
                │ actions + resolution + outcomes  │
                │ seeded randomness + invariants   │
                │ replay / snapshot / state hash   │
                └───────────────┬──────────────────┘
                                │ same package
               ┌────────────────┼───────────────────────┐
               ▼                ▼                       ▼
          HEADLESS CLI      AI AGENTS              BROWSER WORKER
          match runner      policy interface       optional adapter
               │                │                       │
               └────────────────┴───────────────────────┘
                                │
                                ▼
                     EXPERIMENT / ANALYSIS LAYER
                ┌──────────────────────────────────┐
                │ batch tournaments + paired seeds │
                │ metrics + replay references      │
                │ reports + balance comparisons   │
                └──────────────────────────────────┘

       Persistent database / object storage are external adapters:
       player accounts, match results, snapshots, replay files, assets.
```

### Dependency direction

- Core must not import the browser, React, Vite, DOM, Canvas, WebSocket, database, Vercel, Colyseus, or analytics SDKs.
- Browser and server import core contracts and call the core.
- Agents receive observations and return intents; they never mutate state directly.
- The CLI uses the same core, not a simplified copy of the rules.
- The network protocol is an adapter, not the simulation.
- Rendering reads state or emitted view updates; rendering never defines game truth.

### Proposed repository shape

Introduce these boundaries gradually. Do not create every directory in one giant scaffold.

```text
apps/
  web/                    # browser app and UI
  game-server/            # authoritative rooms and transport
  sim-lab/                # CLI runner, experiments, reports
packages/
  game-core/              # deterministic rules and state transitions
  game-protocol/          # versioned wire schemas and command envelopes
  agents/                 # baseline and test agents
  map-data/               # map definitions, manifests, validators
  shared-types/           # only genuinely cross-layer types, if needed
docs/
  GAMEPLAY_SPEC.md
  GAMEPLAY_DECISION_LOG.md
  BUILD_ROADMAP.md
  ADR/
research/
  MASTER_GAME_DESIGN_DOSSIER.md
  ENGINEERING_RESEARCH.md
  EVIDENCE_LEDGER.md
playtesting/
assets/
  manifest.json
scripts/
  validate_repo.py
```

Prefer a small workspace with two initial packages (web and core) until there is a real second consumer. Add the CLI as the first second consumer. Add the server when the core API is stable enough to validate commands. Keep the structure easy to navigate.

## 4. Simulation core: the foundation

### 4.1 Define an explicit simulation contract

The core should have a small public interface. Exact types and names are implementation decisions, but the concepts should be:

- `createInitialState(config, map, seeds) -> GameState`
- `getLegalActions(state, playerId) -> ActionSummary[]` or a suitably bounded equivalent
- `validateCommand(state, playerId, command) -> ValidationResult`
- `step(state, tickInput) -> StepResult`
- `serializeState(state) -> CanonicalBytes`
- `hashState(state) -> StateHash`
- `createSnapshot(state) -> Snapshot`
- `restoreSnapshot(snapshot) -> GameState`

The transition contract should be deterministic. A conceptual form is:

```text
nextState, emittedEvents = step(
  previousState,
  tickNumber,
  orderedAcceptedCommands,
  deterministicRandomState
)
```

Do not use the browser timer, current date, wall clock, network arrival order, or global random source inside `step`.

### 4.2 Decide time semantics before implementation

VORAVA's final tick rate and simultaneous/sequential action model are still open.

The prototype currently uses a one-second interval. Treat that as a legacy baseline to measure, not an automatically correct final rate.

The design specification must decide:
- whether the game is continuous real-time, fixed-tick real-time, simultaneous planning/resolution, or turn-based;
- the intended player-visible decision cadence;
- how long commands remain valid;
- when commands for the same tick are closed;
- what happens when input arrives late;
- how conflicting commands are ordered;
- whether players may issue multiple commands per tick;
- how pausing, reconnecting, and server stalls work.

The implementation loop should use a fixed simulation step where the rules require discrete time. The scheduler may run irregularly in real wall-clock time, but the rules must advance using explicitly numbered simulation steps, not measured `deltaTime`.

### 4.3 Specify resolution order

A fixed step must define one explicit order. A possible *template*, not a selected VORAVA ruleset:

1. Gather accepted commands assigned to tick N.
2. Validate preconditions against the agreed state boundary.
3. Resolve command ordering and reserve costs.
4. Apply movement, production, economy, conflict, or objective updates in a documented order.
5. Update ownership and derived connectivity.
6. Check match-ending conditions.
7. Emit events and state changes.
8. Save periodic state hash/snapshot checkpoints.

Every stage is subject to the eventual gameplay rules. Simultaneous and sequential alternatives may require a different order. The specification must also define whether actions in the same tick see the state before or after earlier actions in that tick.

### 4.4 Determinism rules

- Use a seeded, versioned pseudo-random number generator for any gameplay randomness.
- Store the seed and generator version with the match.
- Use stable ordering for players, regions, units, commands, and collections.
- Avoid relying on object-key iteration or asynchronous callback arrival order for gameplay resolution.
- Use integer arithmetic or fixed-point representations for values whose exact equality affects competitive outcomes. Document scales and rounding.
- Keep cosmetic randomness and particles out of gameplay state.
- Split random streams by purpose if one feature consuming an extra random value must not change unrelated map or combat outcomes.
- Keep map generation deterministic and versioned.
- Define canonical serialization before computing hashes. Hashing arbitrary object serialization is not sufficient.
- On a mismatch, report the first divergent tick and preserve the replay, inputs, state hashes, engine version, map version, and seeds.

Do not start with cross-device peer lockstep. Deterministic state transitions are valuable even with a single authoritative server; peer lockstep is a separate multiplayer design with additional synchronization and cheat-resistance trade-offs.

### 4.5 State, map, and view separation

Keep three concepts distinct:

- **MapDefinition:** immutable authored/generated world topology and metadata.
- **GameState:** mutable state of one match, including the current owners, resources, entities, and timers.
- **PlayerView / RenderView:** information a particular player is allowed to observe, plus presentation-friendly derived data.

A map definition should carry a stable map ID, revision, generator version if procedural, seed if generated, stable region IDs, coordinates, neighbor/edge relationships, terrain tags, player starting zones, objectives, and balance metadata.

Do not generate SVG path geometry or visual labels inside the game core. The renderer maps stable region IDs to shapes and art.

### 4.6 Invariants to test

At minimum, define and test:
- every region/entity ID is unique;
- all adjacency references point to valid nodes;
- ownership references a valid player or neutral owner;
- resource values obey declared lower/upper bounds;
- an action cannot spend more than its legal cost;
- an entity cannot act after it is removed/disabled, if those states exist;
- invalid commands do not partially mutate state;
- state transitions preserve declared map and match invariants;
- a match reaches a terminal state only under a specified condition;
- a terminal match cannot continue accepting gameplay-changing commands;
- replaying the same inputs reproduces the same result;
- snapshot/restore continues with the same result as uninterrupted execution.

These are technical properties. The eventual game rules determine the correct invariants.

## 5. Replay, snapshots, and debugging

Make replay a core capability, not an optional feature bolted on after multiplayer.

### Replay header

A replay should record:
- replay format version;
- ruleset version;
- engine build/commit;
- map ID and map revision/hash;
- map-generation seed/version, where applicable;
- match seed and random-generator version;
- mode and match configuration;
- player slots and bot policy versions, if agents participated.

### Event log

Record accepted commands in a canonical order with:
- match/tick identifier;
- player slot;
- command ID;
- client sequence number;
- server-assigned accepted tick;
- command type and validated payload;
- acceptance or rejection result and stable reason code.

Do not trust the client to provide its own authoritative player ID, tick, ownership, resource values, or success outcome.

### Snapshots and hashes

- A full log allows exact reconstruction; snapshots shorten replay time.
- Capture snapshots at a configurable interval based on measured log length and restore cost.
- Compute a deterministic state hash at reproducible checkpoints.
- Keep replay schema version separate from game rules version.
- Test that older fixture replays either continue to work or fail with a clear, intentional migration error.

### Debugging workflow

A failed bot match should be reproducible from one command and one fixture. A bug report should be able to link to the exact tick and replay, not merely a screen recording of something inexplicable.

## 6. Headless simulation laboratory

This is the first tool that transforms the project from “a game prototype” into an instrumented game-development system.

### CLI capabilities

The first runner should support:
- choose a ruleset version;
- choose a map ID/revision;
- set map and match seeds;
- choose mode/configuration;
- assign a named bot to each player slot;
- set match count and maximum simulation steps;
- run one match or a batch;
- save full replay for selected matches or failures;
- write structured JSONL/CSV output;
- report engine build and experiment configuration.

A single output row must be reproducible. Include the full configuration or a stable configuration hash plus a path to the configuration file.

### Parallel execution

Start single-process and single-threaded until correct. Then use Node worker threads or process workers for independent matches.

Do not parallelize one match's rule updates unless deterministic ordering and performance evidence require it. Parallelize *different complete matches* first; they are naturally independent.

### Output record

Each result should include:
- experiment ID;
- rules/config/map versions and hashes;
- seed and starting seat assignment;
- agent/policy IDs and versions;
- winner or finish ordering;
- terminal reason;
- match tick count and simulated duration;
- per-player outcome/score measures relevant to the actual rules;
- selected time-series summaries;
- replay reference;
- whether the match completed, stalled, or failed.

Do not create metrics before deciding what the rules make meaningful.

## 7. AI agents and automated tournaments

### 7.1 Start with transparent baseline agents

Implement agents in this order:

| Agent | Purpose | What it can reveal | Limitation |
|---|---|---|---|
| Legal random agent | Choose among valid actions. | Invalid-state bugs, termination issues, degenerate action costs. | Not a competitive benchmark. |
| Simple greedy agent | Pick the highest locally scored legal action. | Obvious dominant options and easy tactical exploits. | May lack long-range planning. |
| Economy-focused heuristic | Prefer actions that improve future options under its policy. | Resource/economy imbalances. | Encodes one narrow objective. |
| Expansion/objective heuristic | Favor opportunity and position according to visible rules. | Map and objective value distortions. | May miss defensive and economic consequences. |
| Defensive/response heuristic | React to threats and value preservation. | Test whether threats and responses have meaningful consequences. | Can overvalue safety. |
| Mixed/adaptive heuristic | Choose among a few transparent plans based on state. | Whether simple adaptation beats fixed policies. | Still not a human model. |

The names above describe test policies, not the final game's strategy roster.

Each agent must:
- receive only the information available to its player;
- receive an explicit observation and legal-action contract;
- return an intent/action, never mutate state;
- have a bounded computation budget;
- be deterministic when given the same observation and agent seed, unless stochastic policy evaluation is explicit;
- carry an agent-policy version in match results;
- never rely on private server state that a human player could not see.

### 7.2 Separate two kinds of bots

**Rule-testing agents** deliberately generate unusual or adversarial but legal sequences to find bugs, edge cases, loops, and dominant interactions.

**Gameplay agents** attempt to make strategically reasonable decisions and serve as opponents or evaluation baselines.

A bot that repeatedly finds illegal edge cases can be valuable QA without being a fun opponent. A bot that defeats new players may still be strategically shallow. Keep those jobs distinct.

### 7.3 Agent advancement

Only add deeper search or learning when baselines expose problems they cannot solve.

- **Search/MCTS:** potentially useful when legal actions can be enumerated, rollouts are cheap, and a useful planning horizon exists. The actual VORAVA action space, information model, and number of players will determine whether it is suitable.
- **Minimax/alpha-beta:** mostly appropriate for smaller two-player, adversarial, turn-structured spaces with an evaluable state and branching factor.
- **Reinforcement learning/self-play:** a later research direction after the rules, observation/action API, reward interpretation, training/evaluation separation, and compute budget are stable.
- **Large language models:** may help generate varied test scenarios, explain logs, or author candidate heuristic plans, but must not be the authority for legal game state. They are not the first-line simulation agent.

OpenSpiel is useful as an algorithm and environment research reference for sequential/simultaneous, multiplayer, stochastic, partial-observation, zero-sum and general-sum games. Its main ecosystem is C++ and Python, so it is not a drop-in TypeScript rules engine. PettingZoo may be useful later if a reinforcement-learning adapter is needed. Keep these as optional research adapters rather than importing their frameworks into the browser client.

### 7.4 Avoid self-play overfitting

A single champion bot can learn to defeat itself and still be brittle against other styles. Preserve a diverse opponent pool:

- random/legal baseline;
- older heuristic policies;
- current champion;
- defensive and economic policies;
- newly developed experimental policies;
- held-out policies not used during tuning.

Evaluate candidates against the whole pool and across maps/seeds, not only the previous best bot. Preserve historical champion versions so a new policy cannot win by exploiting a change in the benchmark itself.

## 8. Tournament and balance experiment system

### 8.1 Tournament harness

Support:
- round-robin policy comparisons;
- self-play for controlled diagnostics;
- mirrored starting seats;
- mode and map coverage;
- deterministic seed batches;
- held-out test maps/seeds;
- policy version pinning;
- replay retention for surprising results and selected fixtures.

For four-player or team modes, rotate seat and team assignments systematically. Do not let one bot always occupy the same starting position.

### 8.2 Paired-seed comparison

When comparing two balance versions, play both versions on the same controlled map seeds and comparable starting arrangements. This is a paired comparison: the variants share environmental randomness, and the within-seed difference is analyzed.

Research on paired-seed evaluation reports reduced variance when outcomes are positively correlated at the seed level, but it is a preprint using a particular multi-agent simulator, not a guarantee for every game. Measure the correlation in VORAVA's own experiment data and retain independent evaluation where pairing does not help.

### 8.3 Metrics

Choose primary metrics based on the rules and research question. Candidate measures include:

| Metric | What it can help diagnose | What it does not prove |
|---|---|---|
| Win rate / finish placement | Relative performance across comparable trials. | Fun, fairness, or strategic depth by itself. |
| Draw/stalemate rate | Whether matches fail to resolve or reach terminal states. | Whether all draws are bad. |
| Match duration | Pacing and possible runaway/stall patterns. | Whether the pace is enjoyable. |
| Seat/map/faction outcome | Structural starting or map advantages. | The cause without controlled comparisons. |
| Time-to-terminal / state trajectory | When leads and collapses emerge. | Whether a human had meaningful agency. |
| Action and policy diversity | Repetition and dominant policy patterns. | A complete measure of strategic depth. |
| Exploit frequency | Whether a policy repeatedly discovers degenerate behavior. | Whether normal players will discover or use it. |
| Human explanation of loss | Whether players understand the outcome and possible improvements. | A complete measure of retention. |
| Voluntary rematch choice | A direct behavioral signal after a match. | Why the player rematched or whether the experience was healthy. |

Do not infer “fun” from AI win rates, number of matches simulated, time played, clicks, or a single rematch event. Use human playtests for comprehension, perceived agency, competitive clarity, frustration, and desire to play again.

### 8.4 Statistical discipline

Before each experiment:
1. Write the hypothesis and one primary outcome.
2. Define the comparison, sample unit, inclusion/exclusion rules, and meaningful effect threshold.
3. Fix the rules version, map generator, bot versions, and starting conditions.
4. Reuse matched seeds where justified; rotate seats and map positions.
5. Hold back test seeds/maps from tuning.
6. Report effect sizes and uncertainty intervals, not only a point estimate.
7. Record all tested variants; do not report only the winning configuration.
8. Correct for multiple comparisons when searching many candidate configurations.
9. Run human validation before shipping a mechanic based solely on simulation.

Start with a small smoke batch to validate the harness. Increase the experiment size only after measuring runtime and variability. “Run 10,000 games” is not a scientific design if the experiment is confounded or measures the wrong thing.

### 8.5 Skill ratings are a separate system

Tournament bot performance and player matchmaking are related but distinct.

- Use direct paired results and uncertainty intervals for early bot comparisons.
- If a player rating is later needed, compare Elo/Glicko-style models for 1v1 and TrueSkill-style Bayesian ratings for team or multi-player placement outcomes.
- TrueSkill tracks both skill estimate and uncertainty and supports multi-team/multi-player rankings. A rating system still does not measure the balance of each map, faction, or mode.
- Do not launch a ranked ladder until match outcomes, disconnects, team contribution, and account abuse can be handled fairly.

## 9. Browser client and performance plan

### Keep the present renderer while the map is small

The current 25-region SVG renderer is enough for the first core extraction and rules tests. Replacing it immediately with Phaser or PixiJS adds migration work without proven benefit.

First add a profiling baseline:
- initial load and parse time;
- render time by map size;
- event handler cost;
- input-to-feedback delay;
- frame-time distribution on target devices;
- memory over long sessions;
- performance with the intended map/entity count.

Only then choose:
- optimized SVG/DOM for modest maps;
- Canvas 2D for dense 2D geometry;
- PixiJS/WebGL for many animated sprites, overlays, particles, or large maps;
- WebGPU only as an optional capability after compatibility testing and a measured compute/rendering need.

Current PixiJS v8 documentation recommends WebGL/WebGL2 for production and labels WebGPU experimental. MDN marks WebGPU as not universally available. Do not make it a required browser feature.

### Worker strategy

A Web Worker can host computation without a DOM. OffscreenCanvas can move rendering to a worker where supported and useful. Neither needs to be a prerequisite for the first version.

The intended boundary:
- main thread: UI, accessibility, input, and presentation;
- worker: optional simulation/analysis task;
- core: pure TypeScript module usable in either context.

Do not move code into a worker just to say it uses workers. Move expensive work after profiling demonstrates that it affects responsiveness.

## 10. Multiplayer architecture

### 10.1 Recommended model: server-authoritative rooms

For a competitive game, clients send **intents**, not claimed outcomes.

Flow:

1. Client sends an authenticated command envelope.
2. Server checks payload/schema, player membership, sequence number, rate limits, and current match state.
3. Server checks that the command is legal in the official state.
4. Server assigns an authoritative tick/order.
5. Shared core resolves the accepted command batch.
6. Server stores the accepted event and updates the authoritative state.
7. Server sends the relevant state patches/events to players.
8. Reconnecting players fetch a snapshot and catch up from accepted events.

The browser may run local simulations for offline play, preview, or prediction, but the server owns the official match outcome.

This is a recommendation for VORAVA's competitive integrity, not an assertion that every game must be server-authoritative. Peer lockstep can reduce server computation and bandwidth, but every client must stay deterministic and synchronized, while cheating and divergent clients become harder to manage. The game should not inherit that complexity without a deliberate reason.

### 10.2 Command protocol

Every client command should have a bounded, versioned schema. Include:
- protocol version;
- match identifier;
- command ID;
- client sequence number;
- action type;
- validated action payload;
- optional client-local timestamp for diagnostics only.

The server derives authenticated identity and assigned tick. It must not trust the client to choose their player slot or declare a successful outcome.

Include:
- idempotency for retries;
- stable error/rejection codes;
- rate and payload limits;
- late/duplicate command policy;
- reconnect and resubscribe flow;
- authoritative snapshot resync;
- protocol compatibility rules across deployments.

### 10.3 Match server options

| Option | Strengths | Limitations / test |
|---|---|---|
| Minimal Node.js + WebSocket server | Small surface area; direct control over rules, sessions, command handling and room loop. | More custom work for room lifecycle, matchmaking, reconnect and state synchronization. |
| Colyseus 0.18 | TypeScript/Node framework with rooms, matchmaking, state synchronization, lifecycle hooks, fixed timestep, and client SDKs. | Adds framework concepts and its own state schema; must avoid making framework state the only source of game rules. Multi-process scaling requires shared Redis presence/driver and room placement awareness. |
| Nakama | Broader game backend and authoritative multiplayer model with account/social/leaderboard features. | Larger adoption and operating model than needed before the game proves those services are required. |
| Vercel Functions WebSockets | WebSocket support is generally available; integrates with the existing platform and uses standard Node libraries. | Connections are pinned to a function instance only for their lifetime, close at maximum function duration, and reconnects may land on a different instance. Durable room state and cross-instance fan-out need external storage/pub-sub. Benchmark before assigning long-lived authoritative match rooms to it. |
| Cloudflare Durable Objects | Stateful per-object coordination and WebSocket support can be a natural room model. | New hosting/runtime choice and platform-specific architecture; compare operations, state recovery, cost, and developer experience before choosing. |

**Recommended proof of concept:** after the core API and command contract exist, implement one tiny authoritative match room with Colyseus 0.18. In parallel, benchmark a minimal Node/WebSocket version if Colyseus feels too heavy. Keep core framework-independent.

Vercel WebSocket support reached general availability on October 20, 2026. That changes the earlier beta assumption: it is viable to test, not something to dismiss. The remaining issue is lifecycle and distributed state, not whether it can accept WebSocket connections.

### 10.4 Tick and network cadence

The server simulation tick and client state-patch cadence are separate controls.

- Fixed tick: how often official game rules advance.
- Network patch: how often clients receive state changes.
- Render frame: how often the browser draws the view.

Do not assume these must all run at the same rate. Choose each from the game pacing and performance requirements. A strategy game can often render smoothly while sending state updates less frequently than the renderer paints.

### 10.5 Multiplayer failure tests

Before public competition, test:
- disconnect at each match phase;
- reconnect to same and different server instances;
- duplicate, delayed, reordered, and malformed commands;
- simultaneous actions and same-tick conflicts;
- server restart and deployment while matches are active;
- snapshot restoration and replay;
- extreme message bursts;
- high latency, jitter, packet loss, and temporary network loss;
- client attempting an action for another player's slot;
- client attempting to bypass resource, ownership, or cooldown validation.

## 11. Map and asset pipeline

The map system should make world-building productive without tying geography to one rendering engine.

### Map data contract

Each authored or generated map should include:
- stable map ID and revision;
- map format version;
- topology model and region IDs;
- coordinates and adjacency/edge metadata;
- terrain/biome/feature tags;
- start zones and objective definitions;
- generator version and seed, if generated;
- validation report;
- art/thumbnail references;
- balance test coverage and status.

Use immutable map files. Match state references a particular map revision; changing a map later must not rewrite the historical match.

### Procedural map validation

If procedural generation becomes a priority, create validators before producing a large volume of generated maps:
- graph connectivity and reachable regions;
- symmetrical or compensated starting positions where required;
- equivalent resource/opportunity access;
- chokepoint and travel-distance distributions;
- map-size bounds;
- objective reachability;
- generation reproducibility from version + seed;
- visual legibility and player comprehension;
- automated seat/side advantage tests using baseline bots.

Do not use “looks balanced” as the only procedural-map test.

### Asset manifest

For every asset, record:
- stable asset ID;
- repository path;
- asset type and dimensions;
- creator/source;
- license and attribution requirements;
- source file and derivative relationship;
- content hash;
- color/theme variants;
- intended uses and accessibility notes.

Keep generated image files, source/reference images, and gameplay data separate. A map image is not the source of truth for region ownership or adjacency. A 3D pipeline using glTF can be added if the world presentation actually needs 3D.

## 12. Telemetry and operational data

Start with purpose-limited event data, not exhaustive click surveillance.

Potential event classes:
- match lifecycle: started, completed, surrendered, disconnected;
- commands: submitted, accepted, rejected with reason code;
- state milestones that matter to the rules;
- build/protocol version;
- performance and error diagnostics.

Avoid collecting real names, school details, precise location, contact details, or unnecessary device/user attributes. Use pseudonymous identifiers, define retention and deletion rules, restrict access, and prefer aggregate data when it answers the question. Keep raw replay content separate from product analytics. Replay files can reveal player decisions, so treat them as sensitive gameplay data and set retention limits.

For a small development phase, local JSONL match exports and manually reviewed playtest notes may be enough. Add an analytics vendor only when a clear question requires it.

## 13. CI, review, and release gates

Expand the new repository validator over time.

### Pull-request checks

- TypeScript compile and strict type checks.
- Unit and property-based tests for core.
- Replay determinism checks.
- Map-data schema and connectivity validation.
- Browser smoke tests.
- No broken local docs links.
- Bundle size and performance budgets once a baseline exists.
- Dependency and license review.
- Test result artifact upload for failing deterministic seeds/replays.

### Branch and deployment workflow

- Feature branches and pull requests.
- Preview deployments for UI review.
- Never merge unreviewed code to the Vercel production branch.
- A release candidate should be tested against a pinned rules version, map set, and replay fixture suite.
- Keep game engine version, ruleset version, wire protocol version, and replay format version distinct.

## 14. Phased implementation plan

The gates below define order and exit evidence, not calendar promises.

### Phase 0 — Current prototype audit and baseline

**Work**
- Audit all current prototype state, actions, transitions, mode branches, and win/loss checks.
- Create a “current behavior” rules sheet.
- Build characterization fixtures for selected matches.
- Identify defects and unclear behavior.
- Define a first explicit legacy rules version without declaring it the final game.

**Exit gate**
- Every visible prototype action maps to a documented state transition.
- Important terminal and edge states have reproducible test fixtures.
- Known bugs and intentional behavior are separated.
- Current prototype remains playable.

### Phase 1 — Extract the deterministic core

**Work**
- Introduce the TypeScript build/test toolchain with minimum dependencies.
- Move map topology, state, legal actions, rule resolution, and terminal checks into a host-independent module.
- Keep DOM/SVG rendering and browser event handlers outside.
- Represent the current 25-region prototype as Legacy Prototype v1.
- Introduce stable IDs and explicit map data.
- Add explicit command validation and state invariants.

**Exit gate**
- Core imports no DOM, browser, network, renderer, database, or wall-clock dependencies.
- Unit tests cover every current action and terminal condition.
- The browser prototype runs through the new core without a second copy of the rules.
- The characterization fixture suite identifies expected changes rather than hiding them.


**Implementation checkpoint — 13 November 2026 (updated after the Phase 1 core, Stage 1 research, and browser-lab merges)**

The host-independent Legacy Prototype v1 core now contains typed map/state definitions, FFA/Duel/Teams setup, faction relationships, supply and income, player command validation/application, deterministic AI policy, march and combat resolution, terminal evaluation, a fixed tick orchestrator, typed events, and state invariants. The separate replay layer records accepted commands and deterministic state checksums. The headless runner supports reproducible one-match simulation for FFA, Duel, and Teams.

The repository also contains two intentionally separate design-research tools: a map topology workbench for The Long Wind Greybox v0.1, and a Stage 1 rules lab that executes three distinct experimental control models. These are research artifacts, not the final game. The Stage 1 engine is not imported by the legacy core or the production page.

The current repository workflow verifies strict TypeScript compilation, **72 Vitest tests**, the deterministic headless runner, the Vite multi-page production build, repository validation, Stage 1 paper-packet consistency, the 16-case legacy Node characterization harness, the 18-check real-Chromium legacy suite, and Chromium smoke checks for the extracted core, map topology workbench, and Stage 1 rules lab. The legacy `index.html` remains unchanged.

A separate `core-preview.html` and `src/client/core-preview.ts` provide a browser adapter that issues typed commands and delegates simulation steps to `advanceLegacyV1Step`. The `map-workbench.html` and `stage1-workbench.html` pages are isolated research interfaces.

**Phase 1 remains in progress.** The main browser experience still runs the legacy inline rules. Remaining work includes migrating the primary page to the extracted core, removing duplicate legacy browser-side simulation only after parity is verified, and expanding integrated browser checks across actions, modes, and terminal outcomes. Replay snapshots/restore and a batch tournament runner also remain incomplete; the current replay and headless tools are foundation slices, not full exits for Phases 2 and 3.

### Phase 2 — Deterministic replay and snapshots

**Work**
- Add seeded, versioned PRNG.
- Define canonical serialization and state hashes.
- Record accepted input commands with assigned ticks and stable order.
- Add snapshots and restore.
- Add fixtures for replay from initial state and replay from a snapshot.
- Add randomized legal/illegal command-sequence testing.

**Exit gate**
- Same header + same accepted events produces the same state hashes across repeated runs.
- Restore-and-continue matches uninterrupted simulation.
- A deliberately broken property test provides a replayable failing counterexample.
- No cosmetic/UI behavior influences authoritative state.

### Phase 3 — Headless runner

**Work**
- Build Node CLI that loads the same map and rules package.
- Add one-match and batch-match modes.
- Export JSONL/CSV with configuration and replay references.
- Add worker/process parallelism only after the serial runner is correct.
- Benchmark matches per second and memory use on a defined machine.

**Exit gate**
- A match can be started, completed, replayed, and inspected without a browser.
- Batch output can be independently reproduced from its configuration.
- Failed/stalled matches retain useful diagnostic traces.
- Performance baseline is recorded.

**Stage 1 diagnostic-agent slice — 13 November 2026**

A separate experimental baseline layer now supplies deterministic legal-random, one-step score-greedy, and frontier-expansion agents for each of the three Stage 1 control hypotheses. A mirrored-seat and rotated-initiative tournament runner produces a versioned JSON report. This is an adversarial diagnostic tool only; it does not complete Phase 4 for the eventual selected ruleset and does not provide human evidence.

### Phase 4 — Baseline agents

**Work**
- Implement legal random, simple greedy, and at least two distinct heuristics.
- Define agent observation, legal-action, and compute-budget interfaces.
- Add agent versions and seeds to replay metadata.
- Add round-robin and mirrored-seat tournament support.
- Build a small opponent archive and preserve historical policies.

**Exit gate**
- Every agent is deterministic under its recorded seed/config.
- All agents obey the same observable-information boundary as a human player.
- Every tournament is reproducible.
- Agents expose obvious strategic and implementation failures; no claim that AI proves fun or optimality.

### Phase 5 — Experiment and balance lab

**Work**
- Add experiment configuration files with hypothesis, metric, variants, seeds, and agent pool.
- Add paired-seed comparisons where measured seed correlation supports them.
- Add seat/faction/map rotation and hold-out seeds.
- Produce reports with uncertainty intervals, not only ranking tables.
- Add trajectory and action-diversity summaries where rules make them meaningful.
- Feed findings back into decision log and gameplay specification.

**Exit gate**
- An experiment can compare two ruleset variants without changing unrelated variables.
- Results identify the full configuration and can be reproduced.
- Reports include limitations and contradictory evidence.
- Human playtest results are kept separate from AI simulation results.

### Phase 6 — Browser integration and performance

**Work**
- Replace direct mutations in UI handlers with command submissions to core.
- Render from read-only state/view updates.
- Add responsive and accessible map interaction.
- Profile with realistic target map size and entity counts.
- Add Worker/OffscreenCanvas or a graphics library only after measured bottlenecks.

**Exit gate**
- Browser and headless runner use the same rules implementation.
- UI cannot mutate official game state outside the command boundary.
- Interaction works in current target browsers and viewport sizes.
- Measured performance meets a defined budget.

### Phase 7 — Authoritative multiplayer prototype

**Work**
- Select the server framework after the small proof of concept.
- Build one room with authentication stub, authoritative match state, command validation, fixed tick, WebSocket protocol, reconnect, and snapshot resync.
- Compare Colyseus, minimal Node/WebSocket, and Vercel Functions WebSocket using the same load/reconnect tests.
- Add durable match results/replay storage only when required.
- Test state reconstruction across process/deployment changes.

**Exit gate**
- A client cannot directly alter match state.
- Duplicate/late/malformed commands are handled deterministically.
- Reconnection resumes from authoritative state.
- Server restart/deployment behavior is documented and tested.
- Latency and concurrency results are measured on real target environments.

### Phase 8 — Map, assets, and content pipeline

**Work**
- Formalize map schema and manifests.
- Organize all art/audio and licensing metadata.
- Add map validator and generator versioning.
- Use bots to detect map/seat advantages.
- Add content tooling and previews.

**Exit gate**
- A map can be loaded, validated, previewed, tested, and referenced by an immutable revision.
- Assets have traceable provenance and license notes.
- Procedural outputs are reproducible.

### Phase 9 — Production readiness

**Work**
- Player accounts/authentication and data deletion workflows.
- Matchmaking and any player rating system.
- Moderation/reporting and abuse handling appropriate to the final community.
- Load, soak, and failure testing.
- Privacy-reviewed telemetry.
- Backup/replay retention and operational dashboards.
- Rollback, migrations, and production release process.

**Exit gate**
- Operational ownership, recovery, privacy, and security are documented and exercised.
- Match outcomes remain auditable.
- Release can be rolled back without losing critical match data.

## 15. First implementation backlog

After the roadmap is reviewed, the most useful next PR sequence is:

| Order | Proposed PR | Deliverable | Must not do |
|---:|---|---|---|
| 1 | `prototype-audit` | Legacy behavior sheet and reproducible characterization fixtures. | Do not redesign rules during extraction. |
| 2 | `core-scaffold` | Minimal TypeScript build and host-independent core package. | Do not add server, RL, or a rendering framework. |
| 3 | `legacy-state-and-map` | Typed map/state representation with stable IDs. | Do not bind game state to SVG elements. |
| 4 | `legacy-actions` | Explicit command types, validation, and transition functions. | Do not silently preserve identified bugs as intentional rules. |
| 5 | `legacy-replay` | Seed/config header, command log, snapshots, canonical hash. | Do not rely on arbitrary JSON object order for hash semantics. |
| 6 | `headless-runner` | One-match Node runner and structured report. | Do not optimize before a throughput baseline exists. |
| 7 | `baseline-agents` | Random, greedy, and heuristic bots. | Do not call them human-level or optimal. |
| 8 | `tournament-harness` | Paired seeds, rotations, and versioned reports. | Do not compare different rules, maps, and bots in one confounded experiment. |
| 9 | `browser-core-integration` | UI issues commands and renders derived state. | Do not allow UI code to be the authority. |
| 10 | `multiplayer-spike` | Side-by-side test of a single authoritative room across candidate hosts. | Do not deploy ranked accounts or a full ladder yet. |

## 16. Key risks and how this plan handles them

| Risk | Why it matters | Mitigation |
|---|---|---|
| Freezing untested game rules | A premature core API can make experimentation difficult. | Keep rules data/configurable where appropriate and version every approved ruleset. |
| Overengineering before proving the loop | Frameworks and services can consume time without improving gameplay. | Build only the core, replay, and CLI first. |
| Non-determinism | Reproducibility and multiplayer consistency become difficult. | Seeded RNG, ordered commands, canonical state and replay tests. |
| AI benchmark overfit | A bot can exploit one opponent or seed set. | Diverse opponent pool, held-out maps/seeds, historical policies, human testing. |
| Fake balance confidence | A high number of bot games can still be a bad experiment. | Pre-register hypothesis/metrics, pair seeds, rotate seats, report uncertainty. |
| Multiplayer cheating | Client-supplied state is not trustworthy. | Server-authoritative validation; clients submit intents only. |
| Hosting mismatch | A function-based host can impose reconnect and state-storage constraints. | Benchmark real match duration, reconnect, room ownership and load. |
| Asset licensing/provenance | Untracked generated or sourced assets can create launch problems. | Central asset manifest and license review. |
| Analytics creep | Overcollection is unnecessary and creates privacy risk. | Purpose-limited, pseudonymous, aggregated telemetry and retention rules. |

## 17. Decisions that remain open

Do not finalize the following until design and playtests provide evidence:
- final core mechanic mix and loop;
- tick rate and command cadence;
- simultaneous versus sequential resolution;
- player count and team/FFA structure;
- map topology and procedural generation;
- exact resource economy and victory condition;
- visibility/information rules;
- duration and disconnect policy;
- whether the client needs prediction or only interpolation;
- whether multiplayer rooms should use Colyseus, minimal Node, Vercel Functions, or another host;
- which AI method is worth the computation;
- which graphics framework, if any, is justified;
- persistence, identity, rating, and social features.

## 18. Definition of a successful first milestone

The first end-to-end milestone is complete when:

1. The existing prototype is represented by a documented legacy rules version.
2. The game rules live in one host-independent TypeScript core.
3. The browser client uses that core rather than a second set of rules.
4. A Node CLI can run the same game without a browser.
5. A recorded input sequence reproduces the same outcome and state hashes.
6. A basic deterministic bot can finish matches in the CLI.
7. Automated tests catch invalid actions and key state invariant violations.
8. A failing match can be reproduced from a seed, rules version, and replay file.

At that point, VORAVA has a foundation capable of supporting serious AI evaluation, balance experiments, and future online play. Until then, building a sophisticated opponent or a production multiplayer stack would put the cart before the rules engine.
