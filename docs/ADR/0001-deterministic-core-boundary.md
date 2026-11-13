# ADR 0001 — Deterministic, host-independent simulation core

- **Status:** Accepted as an engineering boundary; gameplay rules remain unapproved.
- **Date:** 13 November 2026
- **Scope:** Phase 1 extraction of Legacy Prototype v1.
- **Supersedes:** No prior architecture decision.

## Context

The current playable prototype is a single `index.html` containing mutable game state, map topology, action handlers, AI decisions, tick scheduling, combat, terminal checks, rendering, and DOM interaction. Phase 0 now has source-level documentation plus passing Node and headless Chromium characterization suites.

The project needs one rules implementation that can eventually be used by the browser, a Node simulation runner, AI agents, and an authoritative server. Copying rules into each environment would create divergent outcomes and undermine competitive fairness.

## Decision

Create one deterministic TypeScript simulation core. The core owns only rules-relevant data and transitions. It must not depend on browser APIs, DOM/SVG, rendering, wall-clock timers, network transport, persistence, Vercel SDKs, or UI state.

The browser remains an adapter:
- it creates a match through the core;
- it submits validated player intents/commands;
- it advances the simulation through explicit steps;
- it renders a read-only projection of core state.

A Node runner and future server must call the same core package, never a rewritten approximation.

## Compatibility contract

1. Treat the audited prototype as **Legacy Prototype v1**, not as final VORAVA design.
2. During extraction, preserve observed legacy outcomes unless an explicit, separately reviewed migration decision changes them.
3. Preserve known defects in the compatibility implementation when required to reproduce the baseline; label them and add regression fixtures. Do not silently “fix” them while moving code.
4. Keep UI-only state (selection, hover, modal visibility, visual feed formatting) outside the core.
5. Keep the existing `index.html` playable until the replacement path passes all characterization fixtures.
6. Do not introduce randomness where the legacy implementation is deterministic.
7. Every change to an observed legacy outcome must identify the fixture(s) affected and state whether it is an intentional rules change or a bug fix.

## Initial boundary

The first extraction slice should be deliberately small and dependency-free:

- stable region and faction identifiers;
- immutable map definition and adjacency;
- explicit match configuration and initial state;
- pure helpers for faction/team relationships and map connectivity.

The next slices can move economy, action validation, march resolution, combat, AI policies, and terminal checks, each with focused tests. Tick scheduling and rendering stay in adapters.

Do not move the entire prototype in one pass. After each slice, compare outputs against the legacy fixture suite.

## Proposed public contract

Names are provisional until implemented and tested:

```ts
createInitialState(config, map): GameState
getLegalActions(state, playerId): ActionSummary[]
validateCommand(state, playerId, command): ValidationResult
step(state, orderedCommands): StepResult
serializeState(state): CanonicalState
```

The core should use explicit inputs and return new state or controlled mutations with documented ownership. It must not read ambient time, call `Math.random()`, or depend on iteration order that is not specified by the rules.

Replay headers, seeded PRNG, canonical byte serialization, and snapshots are Phase 2 deliverables, not prerequisites to pretending Phase 1 is complete.

## Non-goals

- Choosing the final VORAVA game loop, tick rate, player count, or victory condition.
- Fixing known legacy defects during extraction.
- Adding multiplayer, accounts, matchmaking, persistence, analytics, or deployment infrastructure.
- Replacing the renderer or redesigning the UI.
- Introducing a game engine, microservices, or paid infrastructure.

## Acceptance criteria

- [ ] Core package compiles with strict TypeScript settings.
- [ ] Core imports no DOM, browser, network, renderer, persistence, or wall-clock APIs.
- [ ] Map and state have stable, validated identifiers.
- [ ] Unit tests cover map adjacency/connectivity and all extracted helpers.
- [ ] Every extracted behavior has a comparison against a legacy fixture or an explicitly documented reason it cannot.
- [ ] Browser still runs the original prototype until adapter integration is proven.
- [ ] The full existing Node and Chromium characterization suites remain green.
- [ ] No unapproved gameplay rule is introduced.

## Risks and mitigations

| Risk | Mitigation |
|---|---|
| Port changes behavior accidentally | Move one slice at a time; compare fixtures after every slice. |
| Legacy defects become permanent by accident | Label compatibility behavior; keep bug-fix decisions separate from extraction. |
| Core imports UI or runtime details | Enforce boundary through file layout, lint/type checks, and tests. |
| Premature abstractions slow progress | Start with the smallest vertical slice; add interfaces only when a second consumer needs them. |
| TypeScript conversion obscures semantic changes | Keep fixture traces and explicit state mapping during migration. |

## Review trigger

Revisit this ADR if deterministic compatibility proves incompatible with a clearly approved gameplay redesign, or if measured requirements demonstrate that the proposed single core cannot serve the browser and headless/server consumers.
