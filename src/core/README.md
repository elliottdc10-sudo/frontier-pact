# Legacy Prototype v1 Core

This folder is the first host-independent TypeScript extraction of the existing single-file prototype. It records current implementation behavior for characterization and engineering work. It is **not** the approved final VORAVA ruleset.

## Modules

- `types.ts`: match, region, faction, mode, and march contracts.
- `legacy-map.ts`: stable 25-region map data and axial-neighbor calculation.
- `legacy-state.ts`: deterministic FFA, Duel, and Teams starting states.
- `relationships.ts`: legacy alliance and hostility behavior.
- `supply.ts`: capital-rooted connected supply and regional income.
- `commands.ts`: typed player commands, validation, and immutable application.
- `ai.ts`: the legacy deterministic opponent policy.
- `combat.ts`: delayed march resolution and legacy combat arithmetic.
- `terminal.ts`: legacy player victory and defeat conditions.
- `step.ts`: fixed legacy tick order and typed simulation events.
- `invariants.ts`: runtime state-shape and value checks.
- `replay.ts`: versioned command/tick logs, deterministic replay, canonical JSON, and non-cryptographic state checksums.

## Determinism contract

`advanceLegacyV1Step(state)` is a pure transition from one match state to the next:

- It clones the input before applying a tick.
- It uses explicit faction order: Player, Redmere, Sunreach, Violet Crown.
- It does not read the browser clock, DOM, network, filesystem, or global random source.
- It returns the next state, emitted events, and an optional terminal result.
- Paused or ended states do not advance.
- The legacy AI/player march timing difference is intentionally preserved as a characterization fact until a separate design decision changes it.

The order inside a running tick is: increment tick, resolve marches that were already in flight (in reverse queue order), process player economy and active AI turns, apply fifth-tick passive growth, then evaluate the player's terminal state. Orders launched during the AI phase are not decremented until the next tick, so AI and player marches both receive two full subsequent ticks.

## Validation boundary

The command layer checks ownership, resources, fortification/depot limits, target adjacency, hostility, the eight-unit March threshold, and source survival before returning a new state. This deliberately closes the old UI-only validation gap recorded as L-17. The current legacy page still has its original handlers until the client migration is completed.

`getLegacyStateInvariantViolations` returns actionable invariant messages; `assertLegacyStateInvariants` throws when a state is invalid. These are development/test safeguards, not a replacement for future server-side validation.

## Current limits

- The existing `index.html` remains the frozen legacy browser prototype and has not yet been wired to this core.
- `core-preview.html` is a separate development preview that exercises this core through real typed commands and a browser-owned timer. It is not yet a replacement for the main legacy page.
- Replay logs and deterministic regression checks are implemented in `replay.ts`; durable storage, cryptographic integrity, and multiplayer authority remain later roadmap phases.
- Tests characterize observed legacy behavior, including suspected defects. They do not approve those behaviors as final product rules.

Run the full repository checks from the project root:

```sh
npm install --no-package-lock --no-audit --no-fund
npm run typecheck
npm test
npm run build
python scripts/validate_repo.py
node scripts/verify_legacy_prototype.js
node scripts/verify_legacy_browser.js
node scripts/verify_core_browser.js
```
