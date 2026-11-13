# VORAVA

**Working identity for an original browser-based competitive real-time strategy game.**

> A world worth discovering. A world worth controlling. A world nobody can completely own.

## Current project direction

The project is a **competitive, browser-based real-time strategy game**. It is not an action arena. Its strategic design space includes territorial control, route and supply networks, contested objectives, resource decisions, player-versus-player rivalry, and potentially temporary alliances. The final mechanic mix remains subject to prototype testing.

The current preferred creative identity is **VORAVA**:

- **VORAVA is the game title.**
- **Vorava is also the name of the planet where the original game takes place.**
- Suggested pronunciation: **vor-AH-vuh**. Treat this as a working pronunciation until formally settled.
- The world is presented through a vivid, richly detailed alien planetary-atlas aesthetic.

VORAVA is a preferred working candidate, not a legally cleared public brand. Complete trademark, domain, store-name, and platform-name screening before public launch.

## Start here

- [VORAVA CSS Theme Tokens](design/vorava-theme.css) — reusable color, typography, surface, state, and map-marker tokens.
- [VORAVA Theme Bible](docs/VORAVA_THEME_BIBLE.md) — complete visual system: colors, typography, logo direction, planetary science-fiction premise, biomes, geography, faction aesthetics, story history, UI, audio, and production rules.
- [VORAVA World Identity & Naming Architecture](docs/VORAVA_WORLD_IDENTITY.md) — naming decision, planetary premise, naming architecture, sample geography, terminology, visual identity, continuity rules, and collision-screening notes.

## Design principles

1. **Strategy first.** The game must reward planning, adaptation, territorial choices, economic decisions, and reading opponents.
2. **A world with geography.** Maps should feel like specific places with watersheds, coastlines, ridges, basins, passages, and distinct ecosystems.
3. **Competitive clarity.** Players must understand ownership, routes, objectives, resources, and threats at a glance.
4. **Expandable identity.** Factions, maps, modes, resources, technologies, seasons, and future worlds must fit the same universe without depending on one prototype mechanic.
5. **Names that work aloud.** Core names should be memorable, pronounceable, searchable, and easy to type.

## Prototype status

ROOST-style mobile-agent control and TOLL-style contested-network control are separate prototype concepts. Neither is assumed to be final or merged into a single ruleset. Naming should remain flexible until playtesting identifies the strongest mechanics.

## Historical naming

**Frontier Pact**, **LINEWARD**, and **GRADIAL** are earlier working directions, not the current preferred public identity. The repository slug **frontier-pact** is retained for continuity and does not override the VORAVA direction.

## Design system

- [VORAVA Theme Bible](docs/VORAVA_THEME_BIBLE.md) — approved visual, environmental, narrative and production direction.
- [VORAVA CSS tokens](design/vorava-theme.css) — implementation-ready visual variables.
- [VORAVA Cosmetic System](docs/VORAVA_COSMETIC_SYSTEM.md) — cosmetic taxonomy, visual-parity rules, collections and fair acquisition principles.
- [VORAVA World & Map Playability Bible](docs/VORAVA_WORLD_AND_MAP_PLAYABILITY_BIBLE.md) — planetary history, two macro-regions, fourteen regional map identities, strategic roles, map fairness and production QA.
- [VORAVA Six-Map Design Library](docs/maps/README.md) — six full competitive map briefs and cross-map research.

## Prototype characterization

- [Legacy Prototype v1 Audit](docs/LEGACY_PROTOTYPE_AUDIT.md) — source-level inventory of state, actions, tick order, map topology, modes, combat, terminal checks, defects, and extraction boundaries.
- [Legacy Prototype Fixtures](playtesting/legacy-fixtures/README.md) — reproducible scenario definitions and expected legacy outcomes; not final game rules.

## Core development (Phase 1 in progress)

- [Deterministic Core Notes](src/core/README.md) — module boundaries, tick order, validation rules, and current migration limits.
- Local checks: `npm install --no-package-lock --no-audit --no-fund`, `npm run typecheck`, `npm test`, and `npm run build`.
- Headless deterministic match runner: `npm run simulate -- --mode duel --ticks 50` (supports `ffa`, `duel`, and `teams`; emits a JSON report and state checksum).
- The Vite dev server serves the frozen legacy `index.html` at `/` and the extracted-core developer preview at `/core-preview.html`. The main legacy page remains untouched while parity is established.

## Project operating system

- [Agent and Contributor Instructions](AGENTS.md) — shared context and workflow for coding agents and contributors.
- [Gameplay Decision Log](docs/GAMEPLAY_DECISION_LOG.md) — established directions, hypotheses, and open rules.
- [Gameplay Specification](docs/GAMEPLAY_SPEC.md) — formal rules framework; unresolved mechanics remain TBD.
- [Build Roadmap](docs/BUILD_ROADMAP.md) — phased architecture for the simulation core, replay, AI agents, balance lab, multiplayer, maps, and production.
- [Mode Portfolio Candidates](docs/MODE_PORTFOLIO_CANDIDATES.md) — candidate formats, scenarios, seasonal modifiers, and mode approval criteria.
- [Playtesting Protocol](playtesting/README.md) and [Session Template](playtesting/SESSION_TEMPLATE.md) — repeatable evaluation of clarity, strategic depth, fairness, and rematch experience.
- [Research Evidence Ledger](research/EVIDENCE_LEDGER.md) — source claims, limitations, design implications, and validation status.
- [Game Modes and Theme Research](research/GAME_MODES_AND_THEME_RESEARCH.md) — case studies and recommendations for VORAVA's core-loop candidates, modes, factions, and Siltturn theme.

## Research

The earlier naming-system research report is available at:
https://agent.tinyfish.ai/research/01a1d302-0301-7d75-8d22-bbeba4f0df57

The report's recommendations are design research, not legal advice or trademark clearance.

## Research archive

The complete research record is in [`research/`](research/README.md), including the master design dossier, original research documents, and dedicated VORAVA visual-readability and cosmetic-economy studies. Treat research-backed design translations as hypotheses until tested.
