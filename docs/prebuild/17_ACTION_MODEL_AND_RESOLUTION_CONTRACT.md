# 17. Action Model and Resolution Contract

**Status:** architecture and design requirements; no final gameplay rules approved.

This chapter defines the contract every candidate core loop must satisfy before implementation. It does not prescribe one universal action system. ROOST, TOLL, FRACTURE and Frontier Pact have different temporal structures, so each needs an explicit adapter to a shared simulation contract rather than being forced into identical mechanics.

## 1. Separate intent, validation, resolution and presentation

A player action must pass through four distinct stages:

1. **Intent:** what the player asks to do, represented as a small typed command.
2. **Validation:** whether the actor is allowed to request it in the current authoritative state.
3. **Resolution:** the deterministic state transition that applies the accepted action.
4. **Presentation:** animation, sound, particles, camera movement, notifications and explanatory UI.

The presentation layer must never decide the outcome. Animations may be delayed, skipped, reduced, or replaced without changing the simulation. A player with reduced motion enabled must receive the same competitive result.

A command should include a schema version, match identifier, player identifier, monotonically increasing client sequence number, intended simulation tick or planning phase, action type, and bounded parameters. The server supplies the authoritative receipt time and accepted command identifier. Never accept a client-supplied resource balance, unit count, territory owner, cooldown, or victory claim as truth.

## 2. Define a formal action lifecycle

Every action type needs a specification table with:

- Preconditions: ownership, range, connectivity, phase, available resource, unit state, target state, and any required visibility.
- Cost: exact resource, opportunity cost, commitment timing, and whether cost is paid on acceptance or resolution.
- Targeting: legal target set, range metric, line-of-sight rule if relevant, and whether target information may be stale.
- Timing: immediate, queued, simultaneous, delayed, or continuous.
- Cancellation: who may cancel, until which tick, and what is refunded.
- Conflict rule: what happens when two legal commands compete for the same target or resource.
- Failure result: reject before commitment, consume a cost, partially resolve, or transform into a defined fallback.
- Feedback: reason code, visible state change, and replay explanation.

Avoid vague verbs such as “attack,” “claim,” “support,” or “block” until their rules are formal. “Support” could mean adding strength, extending a route, sharing vision, or changing a tie-break. Those are different mechanics.

## 3. Candidate temporal models

**Sequential turns** provide strong decision clarity and simpler validation, but may create downtime and turn-order advantage. Specify turn ownership, response windows, timeouts, skipped turns, and whether later players see earlier choices.

**Simultaneous sealed orders** increase prediction and commitment tension. Specify when orders lock, whether players can revise, how simultaneous conflicts resolve, whether orders are revealed together, and how disconnections affect a locked order.

**WEGO rounds** collect orders and resolve them in a shared phase. Specify the order of subphases, movement collision, target changes, interrupted routes, ties, and whether one action can invalidate another.

**Continuous real-time** offers immediacy but increases timing, networking and browser-background complexity. It requires an authoritative simulation clock, rate limits, input buffering, pause policy, and a precise definition of when an action becomes irreversible.

Do not mix temporal models casually. A continuous movement system with a simultaneous economy phase can be interesting, but it introduces two clocks and additional exploit surfaces. It needs a written timing diagram and tests.

## 4. Resolution order must be explicit

For every tick or round, publish a deterministic phase order. A candidate order might be:

1. collect commands eligible for this tick;
2. validate commands against the same declared pre-resolution snapshot;
3. reserve or deduct costs;
4. resolve movement and connectivity changes;
5. resolve contested objectives and conflicts;
6. apply income, upkeep and decay;
7. check terminal conditions;
8. emit events and a state hash.

This is only an example. The correct order depends on the core loop. The important requirement is that the order is fixed, documented, versioned and covered by tests. If income occurs before upkeep, a player may sustain an action that would fail if upkeep came first. Such edge cases are design decisions, not implementation trivia.

For simultaneous actions, specify whether validation sees a common pre-state or a partially updated state. Common-snapshot validation is often easier to reason about. If actions are intentionally sequential within a resolution phase, establish a canonical ordering key and make the ordering visible in the rules.

## 5. Conflicts, ties and invalidation

Create a conflict matrix for every pair of action classes that can affect the same entity. Examples include two claims on one location, a route being removed while units traverse it, a target becoming neutral during a queued action, two players spending the last available shared resource, and a player disconnecting after submitting a sealed order.

Every conflict must have a defined outcome. Do not rely on whichever callback happens to execute first. Use stable ordering based on server-issued sequence and explicit game rules, not object iteration order.

A tie rule should be simple enough to explain and difficult to exploit. Candidate policies include simultaneous cancellation, proportional allocation, deterministic priority, shared ownership, or a contested state. Each changes incentives. Test whether players can deliberately create ties to deny another player value.

## 6. Error taxonomy

Distinguish:
- malformed command;
- unsupported schema version;
- unauthenticated player;
- wrong match or player;
- command too late;
- action not legal in this phase;
- insufficient resource;
- target not visible or not known;
- target no longer valid;
- duplicate command;
- rate-limit rejection;
- temporary service failure.

Errors should be stable machine-readable codes with safe user-facing explanations. Do not expose hidden opponent information through rejection messages. A rejected command should not silently become a different action.

## 7. Candidate-specific contracts

**ROOST:** define whether placement is one-time, simultaneous, hidden, revisable, or sequential; what a token affects; whether the shared flock moves in discrete steps; how ties and boundary conditions resolve; and whether a token can be wasted. The movement model must be deterministic and explainable.

**TOLL:** define commitment amount, when it becomes binding, what constitutes a successful connection, how simultaneous bids or allocations interact, whether failed commitments are consumed, and how the game prevents a leader from simply denying every route. This is a fictional game-resource mechanic, not a real-money wager.

**FRACTURE:** define what is actually hidden, what is observable, what constitutes evidence, how objectives are scored, and whether social claims have any mechanical force. Avoid a ruleset where deception is required but the interface makes the hidden information impossible to reason about.

**Frontier Pact:** define ownership, supply connectivity, route traversal, movement duration, recruitment, fortification, depot behavior, capture, and upkeep as independent state transitions. The existing prototype is a behavior reference, not an approved final ruleset.

## 8. Acceptance criteria

Before a candidate is eligible for implementation, provide:
- a complete action catalogue;
- a phase/tick timing diagram;
- a conflict matrix;
- a legal/illegal example for every action;
- deterministic tests for simultaneous conflicts;
- player-facing explanations for every rejection;
- replay events that explain every accepted state change;
- a list of unresolved decisions, each with an owner and test that can resolve it.

No action should enter production solely because it is easy to code. The rules contract is the source of truth; the UI and network protocol implement it.
