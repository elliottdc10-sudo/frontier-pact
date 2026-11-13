# VORAVA Engineering Research: Simulation, Agents, Balance, Multiplayer, and Web Delivery

**Research snapshot:** 12 November 2026  
**Purpose:** provide a source-backed basis for the [Build Roadmap](../docs/BUILD_ROADMAP.md).  
**Scope:** engineering methods and tooling; this document does not claim to prove that any proposed VORAVA mechanic is fun or balanced.

## 1. Main research conclusion

The strongest recurring pattern across browser RTS engineering, reproducible simulation research, and instrumented game-development examples is:

> Make the actual game rules executable without the UI, and use that exact rules implementation for browser play, automated tests, bot matches, replay, and server validation.

A close 2026 example is Mazocarta: one seeded rules engine supports browser play through WebAssembly, native command-line simulations, automated end-to-end tests, save/load fixtures, and multiplayer experiments. Its authors explicitly describe autoplay outcomes as repeatable probes rather than player-facing balance proof. Its limitations also matter: no user study, no comparative genre study, and a hand-written heuristic that may underrepresent human planning. This is a useful architecture example, not proof that VORAVA should use Rust, WebAssembly, deckbuilding rules, or local-first networking. [Mazocarta, arXiv:2605.08319](https://arxiv.org/abs/2605.08319)

A second close browser RTS codebase, OpenFrontIO, separates a pure TypeScript simulation core from its client, worker, server coordination, schemas, map files, and shared code. Its current multiplayer architecture relays intents to clients which independently run deterministic simulation. That is an example of excellent code-boundary discipline, but VORAVA should not copy the peer-relayed trust model without a specific reason. [OpenFrontIO architecture](https://github.com/openfrontio/OpenFrontIO/blob/main/docs/Architecture.md)

## 2. Evidence and source quality

The source list below distinguishes:
- **Primary / official:** standards, official platform documentation, or original research.
- **Practitioner implementation:** public code or a developer's described system.
- **Preprint:** research not assumed to be peer-reviewed.
- **Design inference:** a project recommendation derived from sources; it still needs implementation evidence and VORAVA-specific testing.

Do not treat vendor documentation as independent evidence of product quality. Use it for what a tool supports and its current constraints. Do not treat an architecture in another game as proof that the same network model or mechanic suits VORAVA.

## 3. Deterministic simulation and instrumentation

### 3.1 Why the rules engine should be headless

The game simulation should be a function of explicit inputs and prior state. It should not depend on when a browser callback happens to run, what the wall clock says, which UI element was clicked, or what order asynchronous messages happen to arrive in.

A host-independent rules core allows:
- one-step unit tests;
- deterministic replays;
- reproducible bugs;
- automated agents that use the production rules;
- batch matches without browser rendering;
- server-side command validation;
- snapshot recovery and state comparison.

Mazocarta (2026) provides a recent concrete example: the same seeded engine runs browser play and native simulation; its author uses reproducible automated runs to surface regressions. The evaluation is deliberately modest and does not include a human study, making it particularly valuable as an example of what simulation metrics can and cannot establish. [Paper](https://arxiv.org/abs/2605.08319)

OpenFrontIO's published architecture documents an independent pure TypeScript/JavaScript core with no external dependencies, a worker entry, stable interfaces, seeded PRNG, deterministic helpers, map abstractions, and explicit tests for layer boundaries. It is highly relevant as a browser-based territorial RTS engineering example. Its server relays intents rather than authoritatively resolving all gameplay, so use the module boundaries as inspiration while keeping network authority as a separate decision. [Architecture document](https://github.com/openfrontio/OpenFrontIO/blob/main/docs/Architecture.md)

### 3.2 What determinism actually requires

A fixed tick alone does not guarantee determinism. The same seed and inputs can still diverge if the implementation depends on:
- iteration order that is not guaranteed by the rules contract;
- wall-clock time or frame delta;
- unseeded random sources;
- random draw order changed by unrelated features;
- floating-point rounding/transcendental differences;
- asynchronous event arrival order;
- serialization with unstable field/order conventions;
- host-specific behavior embedded in the simulation.

A useful general definition is that the same initial state and same action/event history must reproduce the same resulting state sequence. Work on game-engine determinism in simulation-based verification likewise warns that game engines are not automatically deterministic and that permissible variance must be investigated rather than assumed away. [On Determinism of Game Engines](https://arxiv.org/abs/2104.06262)

An academic report on functional reactive programming and game testing discusses referential transparency, record/replay, temporal assertions, and automated random testing as ways to improve reproducibility and debugging. [Pérez & Nilsson, “Testing and debugging functional reactive programming”](https://doi.org/10.1145/3110246)

### 3.3 Recommended deterministic design

For VORAVA, the minimum durable contract should include:
- fixed and explicit simulation steps;
- seeded, versioned PRNG;
- explicit ordering of simultaneous accepted commands;
- stable IDs and collection iteration;
- integer/fixed-point math for quantities where exact equality affects outcomes;
- canonical state serialization;
- state-hash checkpoints;
- versioned map generation;
- snapshots and replayable accepted-input logs.

Separate random streams by subsystem when that prevents a harmless new cosmetic/map draw from changing unrelated gameplay randomness. Do not let cosmetic effects affect the authoritative random stream.

A replay header should identify the engine build, rules version, map ID/revision/hash, configuration, seed(s), PRNG version, and player/agent slots. An input log should store server-accepted commands, command IDs, assigned ticks, and stable resolution order. The replay system should test restore-from-snapshot and continue, not only start-from-zero.

### 3.4 Fixed-step timing does not dictate game pace

The simulation clock, network patch cadence, browser render frame rate, and player decision cadence are separate. Colyseus' current room documentation explicitly distinguishes variable-step updates from fixed timestep for prediction-oriented loops. The final VORAVA tick rate should be selected from gameplay pacing and measured performance, not inherited from a framework's default 60 Hz. [Colyseus rooms and game loop](https://docs.colyseus.io/room)

The existing prototype uses one-second steps. Preserve that as a legacy baseline while testing alternatives. It is not yet a final game design decision.

## 4. Testing methods

### 4.1 Example-based tests

Write direct tests for important defined mechanics:
- legal and illegal actions;
- costs and limits;
- ownership changes;
- map adjacency and connectivity;
- supply calculations;
- resolution ordering;
- terminal states;
- reconnect/replay behavior later.

A test is only meaningful when its expected result comes from an approved rules specification or a consciously preserved legacy behavior fixture.

### 4.2 Property-based tests

The fast-check library for JavaScript/TypeScript generates many inputs and shrinks a failing case into a smaller counterexample. It is well suited to checking invariants and command-sequence behavior that are tedious to enumerate manually. [fast-check introduction](https://fast-check.dev/docs/introduction/)

Potential VORAVA properties:
- illegal commands never mutate state;
- accepted costs never make resources negative;
- ownership never references an unknown player;
- all map edges point to valid regions;
- state transitions preserve invariants;
- replay is deterministic;
- a terminal match cannot be modified by later gameplay commands.

### 4.3 Model-based tests

fast-check also supports model-based command testing: generate a sequence of commands, check whether each command is valid in the model, apply it to the system, and compare expectations. Failing runs can be replayed from a seed/path and shrunk to a smaller sequence. This is particularly useful for menus, match lifecycle, reconnect, command ordering, and action combinations. [fast-check model-based testing](https://fast-check.dev/docs/advanced/model-based-testing/)

### 4.4 Browser end-to-end tests

Browser automation should test the presentation and integration boundary:
- loading the game;
- starting a match;
- selecting a region;
- issuing a legal action;
- displaying rejection feedback;
- resizing and touch/keyboard interaction;
- reconnect and stale-state recovery later.

Use a dedicated E2E runner such as Playwright for real browser checks, not for every rule test. Core tests should not need a browser.

## 5. AI agents: what to build and when

### 5.1 A ladder of complexity

Start with deterministic policy agents before machine learning:
1. legal random baseline;
2. simple greedy action scorer;
3. distinct transparent heuristics;
4. bounded search where the action space and horizon make search practical;
5. self-play reinforcement learning only after a trustworthy environment and evaluation protocol exist.

A transparent heuristic agent is useful because a result can be explained: it chose an action because the policy assigned a value to an observable feature. The 2026 Mazocarta paper explicitly describes its simple autoplay policy as a probe for regressions and gross shifts, not an optimal player model. [Mazocarta, rules and simulation section](https://arxiv.org/abs/2605.08319)

### 5.2 Search and learning references

OpenSpiel is a research framework for general reinforcement learning and search/planning in games. Its supported game models include single- and multi-player, full and imperfect information, stochasticity, sequential and simultaneous moves, zero-sum, general-sum, and cooperative games. Its primary implementation ecosystem is C++20 and Python, which makes it a research/evaluation reference or an adapter target rather than a direct dependency for a TypeScript browser client. [OpenSpiel introduction](https://openspiel.readthedocs.io/en/latest/intro.html)

PettingZoo is another useful research reference for multi-agent learning environments. Its Agent Environment Cycle (AEC) API models sequential turn-taking; its Parallel API models simultaneous actions. If VORAVA later needs a standard RL interface, wrap the approved core in one of these abstractions rather than rewriting the game rules in Python. [PettingZoo documentation](https://pettingzoo.farama.org/)

AlphaZero is a foundational example of combining self-play reinforcement learning and tree search in board games, but it does not establish that this training method will work for a browser RTS with multiple players, real-time commands, map variability, or hidden information. [Silver et al., Science, 2018](https://doi.org/10.1126/science.aar6404)

### 5.3 Evaluation pitfalls

A learning agent can improve against a narrow opponent distribution while becoming easier to exploit elsewhere. Preserve an opponent pool, historical policies, held-out maps/seeds, and adversarial test policies. Evaluate cross-play between policy versions. Do not select the only opponent used to train the candidate and then claim it is generally strong.

Keep agent observation boundaries equal to what a human player can see. Any debugging oracle or hidden-state access must be explicitly labelled as a test-only agent capability.

## 6. Tournament design and balance statistics

### 6.1 Paired-seed testing

When two versions of the same rules are tested with the same map seed and comparable starting positions, environmental variation can be paired rather than treated as unrelated noise.

Udit Sharma's 2026 preprint, *When Does Pairing Seeds Reduce Variance? Evidence from a Multi-Agent Economic Simulation*, studies this design in a specific multi-agent simulator. It reports that paired evaluation can reduce variance when seed-level outcomes are positively correlated. The paper is a preprint and its generality beyond the studied simulator remains open. The practical VORAVA rule is therefore: use matched seeds where appropriate, measure the correlation, and report paired and unpaired uncertainty honestly. [arXiv:2512.24145](https://arxiv.org/abs/2512.24145)

The broader simulation literature also describes common random numbers as a variance-reduction technique when comparing alternative systems. [Nelson & Matejcik, Management Science (1995)](https://doi.org/10.1287/mnsc.41.12.1935)

### 6.2 Experiment design

For an A/B ruleset experiment:
- predefine a hypothesis and primary outcome;
- hold ruleset variables constant except for the intended change;
- share map seeds where valid;
- rotate seat, start region, team, and faction assignments;
- use a fixed opponent pool and pin all agent versions;
- use held-out maps and seeds to check tuning overfit;
- report effects and uncertainty intervals;
- record every tested configuration;
- do not choose success thresholds after seeing the outcomes.

For symmetric modes, rotate player assignments across equivalent starting positions. For teams and FFA, one starting slot or alliance position can create systematic advantage. The game needs a test plan that can detect it.

### 6.3 What to measure

Use outcome, trajectory, and player evidence:
- win/placement and draw rates;
- match duration and terminal reason;
- win rates by seat, team, faction, mode, and map;
- resource/territory trajectories if those are final rules;
- action/policy diversity;
- stalemate and exploit frequency;
- human comprehension of the outcome;
- whether a losing player can describe meaningful next decisions;
- voluntary rematch behavior and stated reasons.

AI metrics measure a policy's performance within an environment. They do not establish fun, fairness, accessibility, or retention among humans.

### 6.4 Rating systems

Microsoft Research's TrueSkill system represents skill with both a mean and uncertainty and is designed to support teams and multiplayer placements. This is a plausible future reference if VORAVA has team or FFA ranked modes. The rating is a matchmaking/skill-estimation model, not a game-balance metric. [Microsoft Research TrueSkill](https://www.microsoft.com/en-us/research/project/trueskill-ranking-system/)

For a strictly 1v1 environment, Glicko-2 is another rating reference that explicitly tracks rating deviation and volatility. Choose a rating system after the match format is settled, not before.

## 7. Browser rendering and compute

### 7.1 Keep rendering decisions evidence-led

For the current 25-hex prototype, SVG and DOM are adequate for initial extraction. The first target is clean separation of state, input, and rendering, not maximum GPU throughput.

If map size and active visual entities grow:
- benchmark optimized SVG/DOM;
- compare Canvas 2D;
- compare PixiJS/WebGL;
- profile memory and texture/asset loading;
- test low-end target devices.

PixiJS v8 documentation identifies WebGL/WebGL2 as stable and recommended for production and WebGPU as experimental, despite feature completeness. [PixiJS renderer documentation](https://pixijs.download/v8.10.0/docs/rendering.html)

MDN lists OffscreenCanvas as widely available and usable in workers, so it is a credible later option for moving rendering work away from the UI thread. [MDN OffscreenCanvas](https://developer.mozilla.org/en-US/docs/Web/API/OffscreenCanvas)

Web Workers are useful for independent computations because worker code runs outside the main UI thread and communicates through messages. The core should not depend on a Worker; the browser host can optionally run it there. [MDN Web Workers](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API)

### 7.2 WebGPU and WebAssembly

WebGPU is becoming more widely available but MDN still marks it as not universally available, and it requires a secure context. Treat it as progressive enhancement rather than a baseline dependency. [MDN WebGPU](https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API)

WebAssembly is a possible compilation target if a measured hot path demands it or native/browser shared binaries become valuable. It is not automatically faster or simpler than TypeScript for a small graph-based strategy simulation.

The Mazocarta example uses Rust plus WebAssembly and a native CLI, but VORAVA can first obtain the same architectural benefit in TypeScript: one core imported by browser, Node, and server. Port only when profiling justifies it.

## 8. Multiplayer transport and host architecture

### 8.1 Server-authoritative versus client-relayed lockstep

**Server-authoritative model**
- Server owns official match state.
- Clients send intentions/commands.
- Server validates, resolves, and publishes state.
- Clients cannot declare the outcome.

Advantages: clear authority, centralized validation, easier audit, and better control over competitive integrity. Costs: server compute per match, room lifecycle, hosting and state recovery.

**Client-relayed lockstep**
- Server distributes input commands.
- Each client runs deterministic simulation.
- Clients must converge on identical state.

Advantages: less simulation work on the server and lower state bandwidth in some games. Costs: determinism across all clients is critical; cheating and desynchronization require special handling; debugging can become difficult.

OpenFrontIO publicly documents the second approach. It is a useful architecture study, but VORAVA's preferred competitive model is the first unless design or performance research provides a strong reason to change it. [OpenFrontIO architecture](https://github.com/openfrontio/OpenFrontIO/blob/main/docs/Architecture.md)

### 8.2 Colyseus

The current Colyseus 0.18 documentation describes an open-source Node.js authoritative game-server framework with rooms, matchmaking, state synchronization, typed client SDKs, and prediction-oriented features. [Colyseus docs](https://docs.colyseus.io/)

Its state synchronization model makes the server the direct mutator of room state; clients send messages requesting changes, and the server applies validated changes which are then synchronized. [Colyseus state synchronization](https://docs.colyseus.io/state)

Rooms provide isolation and lifecycle hooks. The documentation supports fixed-timestep loops for prediction-oriented games and separate network patch rates. That reinforces the need to keep simulation tick cadence distinct from client render cadence. [Colyseus rooms](https://docs.colyseus.io/room)

For multi-process scaling, Colyseus documents that each room belongs to one process; a shared Redis presence and driver are required for coordinating multiple processes. Do not add Redis until more than one process is actually needed. [Colyseus scalability](https://docs.colyseus.io/scalability)

### 8.3 Vercel WebSockets: current state and limits

The important current correction: Vercel announced WebSocket support as **generally available on October 20, 2026**, after public beta in June. Its changelog says the platform was serving 15 million WebSocket connections per day at the time of the announcement. [Vercel GA announcement](https://vercel.com/changelog/websocket-support-is-now-generally-available)

Current Vercel documentation states:
- WebSockets are available on all plans.
- A socket is pinned to one Function instance during that connection.
- A connection closes when the Function reaches its maximum duration.
- A reconnect is not guaranteed to land on the same instance.
- Clients must reconnect, resubscribe, and reload needed state.
- State/rooms/presence/fan-out must not rely solely on instance memory.

Sources: [Vercel WebSockets](https://vercel.com/docs/functions/websockets), [Vercel reconnect guide](https://vercel.com/kb/guide/real-time-chat-websockets).

This makes Vercel a real candidate to benchmark for small or bounded-duration rooms and ancillary realtime features. It does not mean that in-memory match state can be trusted across a reconnect or that long-running rooms are automatically an ideal serverless workload. A dedicated room process may still be simpler for continuous authoritative simulation.

### 8.4 WebSocket versus WebTransport

WebSocket is the recommended first transport because it is well-understood and supports the reliable bidirectional command/event stream needed for the initial game.

MDN now lists WebTransport as Baseline 2026 on the latest devices and browsers. It supports HTTP/3 reliable streams plus unreliable datagrams, but MDN warns it may not work on older devices/browser versions. The W3C document published on July 30, 2026 was a Candidate Recommendation snapshot. [MDN WebTransport](https://developer.mozilla.org/en-US/docs/Web/API/WebTransport_API), [W3C WebTransport snapshot](https://www.w3.org/TR/2026/CR-webtransport-20260730/).

A strategy game may not benefit enough from unreliable datagrams to justify the extra protocol/hosting complexity. Revisit only after measuring transport latency, bandwidth, message ordering, and target-browser coverage.

### 8.5 Recommendation for VORAVA's server spike

Do not choose the final server platform by comparing feature tables alone. Implement the same tiny authoritative match API on two candidates:
- Colyseus 0.18 in a simple Node deployment;
- Vercel Function WebSocket with external room state and reconnect/resync.

Measure:
- concurrent rooms and connections;
- simulated match tick consistency;
- CPU and memory per room;
- messages and bytes per player;
- reconnect time and state restoration;
- behavior across deployments/restarts;
- monthly cost at realistic traffic;
- developer complexity.

A third minimal Node/WebSocket server is a useful control if Colyseus introduces unnecessary framework friction. Keep the rules core identical across all candidates.

## 9. Persistence, replay storage, and asset hosting

Store match results, replay headers, snapshots, and large replay payloads separately from transient room state.

A practical split:
- durable database: player profile metadata, match summaries, current rating, match indexes, and references;
- object/blob storage: replay files, snapshots, map packages, image/audio assets;
- in-memory room state: live match execution, transient presence, short-lived command queue;
- optional Redis: cross-process matchmaking/presence/pub-sub only when the architecture requires it.

Do not choose a database or deploy storage until the match record and replay schemas are known. Do not keep authoritative state only in a browser or in a transient function instance.

## 10. Telemetry, privacy, and observability

OpenTelemetry's security guidance emphasizes data minimization: collect only what serves an observability purpose, avoid personal information when possible, and consider aggregate or anonymized data. [OpenTelemetry sensitive data guidance](https://opentelemetry.io/docs/security/handling-sensitive-data/)

For an early VORAVA lab, prefer:
- local, reproducible JSONL/CSV experiment outputs;
- pseudonymous match/session IDs;
- a short event schema with explicit purpose;
- aggregated reports;
- separate replay permissions and retention;
- error logs stripped of access tokens and personal details.

Do not automatically capture every click, text field, IP-derived location, or full session recording. Add a hosted analytics vendor only when an explicit research question justifies it.

## 11. Source register with quality notes

| Source | Type / quality | Useful finding | Limits / interpretation |
|---|---|---|---|
| [Mazocarta, arXiv:2605.08319](https://arxiv.org/abs/2605.08319) | 2026 preprint; direct architectural example from an independent researcher. | Same seeded rules core used for browser play, native CLI simulation, E2E tests, save/load fixtures, and multiplayer. | No user study or broad genre comparison; simple heuristic agent; one game's evaluation. |
| [OpenFrontIO architecture](https://github.com/openfrontio/OpenFrontIO/blob/main/docs/Architecture.md) | Public source repository and direct implementation documentation. | Pure TypeScript core, worker, typed API, map data, and separated client/server code in an online territorial RTS. | Its clients run the sim and server relays intents; not the recommended trust model for VORAVA. |
| [Pérez & Nilsson, 2017](https://doi.org/10.1145/3110246) | Peer-reviewed ACM paper. | Referential transparency and temporal/replay testing can improve reproducibility in interactive game systems. | Functional reactive language/system, not a direct TypeScript recipe. |
| [On Determinism of Game Engines](https://arxiv.org/abs/2104.06262) | Academic research paper. | Determinism should be tested; engines can exhibit non-zero variance and setup-dependent behavior. | Study domain is autonomous-driving simulation, not VORAVA gameplay. |
| [fast-check](https://fast-check.dev/docs/introduction/) | Official library documentation. | Property-based input generation and shrinking of failures for JavaScript/TypeScript. | Tool helps test properties; developers must define correct properties. |
| [fast-check model testing](https://fast-check.dev/docs/advanced/model-based-testing/) | Official library documentation. | Generated command sequences, model comparison, replay paths, and shrinking. | It does not replace domain-specific test design. |
| [OpenSpiel](https://openspiel.readthedocs.io/en/latest/intro.html) | Research framework and documentation. | Covers multiplayer, partial information, stochasticity, simultaneous/sequential, zero-sum and general-sum game research. | Main C++/Python ecosystem; likely adapter/research tool, not browser core dependency. |
| [PettingZoo](https://pettingzoo.farama.org/) | Research framework and documentation. | AEC API for sequential turn-taking; Parallel API for simultaneous actions. | Python multi-agent learning interface, not VORAVA game engine. |
| [AlphaZero paper](https://doi.org/10.1126/science.aar6404) | Peer-reviewed Science research. | Demonstrates self-play and MCTS/learning in Go, chess, and shogi. | Does not validate suitability for RTS or multi-player VORAVA. |
| [Paired Seed Evaluation](https://arxiv.org/abs/2512.24145) | 2026 arXiv preprint. | Shared random seeds can improve comparison precision when outcomes are positively correlated. | Specific simulator and method; confirm correlation and usefulness on VORAVA data. |
| [Common Random Numbers](https://doi.org/10.1287/mnsc.41.12.1935) | Management Science research paper (1995). | Established variance-reduction technique for comparing simulated alternatives. | Requires an appropriate shared-randomness design. |
| [TrueSkill](https://www.microsoft.com/en-us/research/project/trueskill-ranking-system/) | Microsoft Research primary description. | Models skill with uncertainty and supports teams/multiplayer placements. | Matchmaking rating, not balance proof or a substitute for mode-specific evaluation. |
| [Colyseus 0.18](https://docs.colyseus.io/) | Official framework docs. | Authoritative rooms, state sync, matchmaking, fixed tick, and lifecycle hooks. | Framework choice still requires prototype and hosting tests. |
| [Vercel WebSocket GA](https://vercel.com/changelog/websocket-support-is-now-generally-available) | Official platform changelog, 20 Oct 2026. | WebSockets moved from beta to general availability. | GA does not remove function max-duration or cross-instance state concerns. |
| [Vercel WebSocket docs](https://vercel.com/docs/functions/websockets) | Official platform docs. | Socket pinning, instance lifecycle, max-duration disconnect, reconnect guidance. | Confirm actual plan/config limits in the chosen deployment. |
| [WebTransport MDN](https://developer.mozilla.org/en-US/docs/Web/API/WebTransport_API) | Browser API reference. | Latest devices/browsers listed as Baseline 2026; streams and datagrams. | Older browser support can differ; strategy-game benefit may be small. |
| [W3C WebTransport CR Snapshot](https://www.w3.org/TR/2026/CR-webtransport-20260730/) | W3C standardization document, 30 Jul 2026. | Documents API/protocol development status at snapshot date. | Candidate Recommendation is not the same as final Recommendation. |
| [PixiJS v8 renderer docs](https://pixijs.download/v8.10.0/docs/rendering.html) | Official renderer docs. | WebGL/WebGL2 is stable and recommended; WebGPU remains experimental. | Rendering selection should still be based on actual VORAVA profiling. |
| [MDN OffscreenCanvas](https://developer.mozilla.org/en-US/docs/Web/API/OffscreenCanvas) | Browser API reference. | Widely available and usable in workers. | Adds complexity; use when rendering/main-thread cost justifies it. |
| [MDN Web Workers](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API) | Browser API reference. | Background execution with message passing, separate from the DOM. | Worker startup, messaging, and data transfer have costs. |
| [OpenTelemetry data minimization](https://opentelemetry.io/docs/security/handling-sensitive-data/) | Official observability guidance. | Collect only necessary data; avoid or aggregate personal data. | VORAVA still needs its own retention and access policy. |
| [glTF 2.0 specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) | Khronos technical specification. | API-neutral runtime 3D asset delivery format if 3D is later required. | Not necessary for the initial 2D map prototype. |

## 12. Research gaps still open

Further investigation is needed before selecting a final implementation:
- VORAVA-specific simulation throughput target and target map/entity scale;
- tick/command model and acceptable player decision latency;
- candidate server host load and cost under real match duration;
- whether the rules have hidden information or simultaneous action semantics;
- action branching factor and feasibility of MCTS/search;
- statistical variance of outcomes across map seeds, positions, and bot populations;
- visual renderer performance at the intended final map scale;
- storage and replay-retention requirements;
- final target-device/browser support matrix.

These are not reasons to postpone Phase 0/1. They are the measurements those phases make possible.
