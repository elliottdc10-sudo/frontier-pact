# 21. Network Protocol and Disconnection Policy

**Status:** architecture decision framework; choose only after the core loop's timing model is approved.

Multiplayer architecture must follow the game’s temporal rules. A slow simultaneous-planning game has different latency requirements from a continuous real-time contest. Selecting a network stack before selecting the action cadence risks building the wrong system.

## 1. Establish server authority

For ranked multiplayer, the server should be authoritative over:
- match clock and phase;
- accepted commands;
- legal actions;
- resource balances;
- ownership and unit state;
- random seeds and random draws;
- scoring and terminal conditions;
- disconnect outcomes;
- replay event sequence.

The client sends intent and renders approved state. It may predict presentation, but it cannot decide the result.

OWASP's Game Security Framework specifically treats authoritative server design, client trust boundaries, server/network security, anti-cheat, data protection and gameplay integrity as core game-security concerns. https://owasp.org/projects/gamesec-framework

## 2. Candidate network models

**Authoritative state updates:** clients send commands and receive snapshots or deltas. This is easier to reason about and supports a broad range of browser clients, but can increase bandwidth and requires reconciliation.

**Deterministic lockstep:** clients exchange commands and simulate the same state. Bandwidth can be small, but determinism must be exact across supported environments and one missing command can stall progress. Glenn Fiedler's technical discussion explains why floating-point behavior, command timing and packet jitter make this difficult. https://gafferongames.com/post/deterministic_lockstep/

**Rollback:** clients predict future state and rewind when authoritative inputs arrive. This can hide latency in some game types, but requires fast deterministic resimulation and is not automatically appropriate for a strategy game with long-horizon commitments.

**Turn or round submission:** clients submit orders during a window; the server resolves them. This can reduce real-time pressure and may fit simultaneous-order concepts, but needs clear deadlines and sealed-order rules.

No one model should be selected until candidate rules are measured for action frequency, latency tolerance, state size, hidden information and fairness requirements.

## 3. Protocol envelope

Every client message should include:
- protocol version;
- match identifier;
- authenticated session context;
- client sequence number;
- message type;
- bounded payload;
- optional acknowledgement reference.

The server response should include:
- authoritative match sequence;
- accepted or rejected command result;
- state version or event cursor;
- stable error code;
- server time or tick reference;
- optional snapshot/delta.

Reject unknown message types and unsupported schema versions. Limit payload sizes, message frequency and nesting depth. Validate every field against a strict schema. Do not trust client-provided timestamps for competitive ordering.

## 4. Ordering, duplicates and retries

Networks retry. Clients reconnect. Messages may be delayed or repeated. Use idempotency keys for commands and transaction identifiers for resource-changing actions. A duplicate submission must not spend twice or create duplicate units.

Specify:
- whether commands are ordered by server receipt or declared planning tick;
- whether late commands are rejected or deferred;
- whether out-of-order messages are buffered;
- how acknowledgements advance;
- how the client resumes after a missing event;
- when the server sends a full snapshot instead of a delta.

Do not silently apply an old command to a new state. The player should see whether an action was accepted, rejected, or is still pending.

## 5. Disconnect policy is a game rule

Define separately for:
- brief packet loss;
- browser tab hidden;
- mobile device locked;
- browser suspended;
- network switch;
- server restart;
- player voluntarily leaving;
- player never returning.

Possible policies include pause, grace period, AI takeover, default action, surrender, or match void. Each policy has strategic consequences. If a player can disconnect to avoid a loss, the system may be exploited. If a match continues instantly, a short network interruption may decide a ranked game.

Use a documented grace window and an auditable state machine. The same conditions should produce the same result across clients.

## 6. Browser lifecycle

The Page Visibility API can detect when a page becomes hidden. MDN documents that browsers commonly pause requestAnimationFrame in hidden tabs and throttle timers. Therefore, the browser tab must not be the authoritative game clock. https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API

The WebSocket API supports two-way communication, but MDN notes it does not provide application-level backpressure. A client that receives updates faster than it can process them may accumulate buffered data or become unresponsive. https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API

Design for bounded queues, snapshot recovery, coalesced presentation updates, and server-driven time. A hidden tab can stop rendering without stopping the match's authoritative clock.

## 7. Recovery protocol

On reconnect:
1. authenticate the session again;
2. verify the player still belongs to the match;
3. compare the client's last acknowledged event sequence with the server's retained history;
4. send missing events if safe and available;
5. otherwise send a fresh authoritative snapshot;
6. restore permitted private information;
7. reconcile pending command IDs;
8. resume presentation from current state.

Never trust a client to restore its own old state. Reconnect is a fresh synchronization with the server.

## 8. Operational metrics

Track connection success, handshake duration, round-trip latency, jitter, packet/message rate, queue depth, reconnect frequency, snapshot frequency, rejected late commands, disconnect duration and match completion after reconnect. Aggregate by device/browser class without collecting unnecessary personal information.

## 9. Acceptance tests

Simulate high latency, jitter, packet loss, duplicate messages, reordered messages, browser backgrounding, tab closure, device sleep, server restart, stale sessions, reconnect storms and malformed payloads. Verify that players cannot gain extra actions or duplicate resource changes from retries.

The final network architecture must be selected through a written decision record that compares implementation cost, fairness, latency tolerance, browser compatibility, replay requirements, operational cost and threat exposure.
