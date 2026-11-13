# VORAVA

**Working identity for an original browser-based competitive strategy game.**

> A world worth discovering. A world worth controlling. A world nobody can completely own.

## Current project direction

VORAVA is moving toward a **map-native competitive strategy game**. The authored geography is intended to shape the actual strategic decisions: which regions, routes, crossings, and objectives to control or threaten, and how to preserve alternatives when an opponent applies pressure.

The six-map library is the central spatial foundation. The old 5×5 hex browser game is a legacy prototype and implementation reference, not the final board or ruleset. The finished game is expected to change its gameplay substantially and use the authored maps as functional play spaces.

This is a **provisional design direction**, not an approved final rules specification. The timing model, movement model, actions, economy, objectives, combat, scoring, and victory conditions remain unresolved.

Start with:
- [Unified Gameplay Direction](docs/VORAVA_UNIFIED_GAMEPLAY_DIRECTION.md) — how the prototypes and map library are consolidated into one research direction.
- [Map-Native Convergence Research](research/VORAVA_MAP_NATIVE_CONVERGENCE_RESEARCH.md) — evidence, candidate mechanics, map topology, validation methods, and limitations.
- [Comprehensive Pre-Build Research Dossier](research/VORAVA_COMPREHENSIVE_PREBUILD_RESEARCH.md) — completed research across core loops, maps, economy, information, competitive systems, architecture, accessibility, safety, analytics, and production gates.
- [Map Data Model and Authoring Spec](docs/VORAVA_MAP_DATA_MODEL_AND_AUTHORING_SPEC.md) — proposed map schema, graph invariants, six-map implications, variant policy, and authoring pipeline.
- [Map-Native Engine Architecture](docs/VORAVA_MAP_NATIVE_ENGINE_ARCHITECTURE.md) — technical boundaries between legacy extraction, new simulation, browser client, multiplayer authority, and replay.
- [Core-Loop Alternatives Research](research/VORAVA_CORE_LOOP_ALTERNATIVES_RESEARCH.md) — region control, route control, objective-access contest, and independent order-timing alternatives.
- [Map-Native Paper Test Program](playtesting/map-native/MAP_NATIVE_PAPER_TEST_PROGRAM.md) — comparison protocol and metrics before digital greyboxing.
- [Legacy Prototype v1 Audit](docs/LEGACY_PROTOTYPE_AUDIT.md) — what the existing 5×5 hex browser prototype actually implements, and what is absent or suspect.
- [Legacy Prototype Fixtures](playtesting/legacy-fixtures/README.md) — reproducible scenario definitions and expected legacy outcomes; not final game rules.

The current preferred creative identity is **VORAVA**:
- **VORAVA is the game title.**
- **Vorava is also the name of the planet where the original game takes place.**
- Suggested pronunciation: **vor-AH-vuh**. Treat this as a working pronunciation until formally settled.
- The world is presented through a vivid, richly detailed planetary-atlas aesthetic.

VORAVA is a preferred working candidate, not a legally cleared public brand. Complete trademark, domain, store-name, and platform-name screening before public launch.

## Design principles

1. **Geography drives strategy.** Regions, routes, crossings, terrain, and objectives should create real decisions.
2. **One coherent core.** The same fundamental rules should work across maps with different spatial structures.
3. **Competitive clarity.** Players must understand access, objectives, control, threats, and resolution.
4. **Counterplay over runaway advantage.** A positional gain should not automatically compound into an unrecoverable economy or remove the ability to act.
5. **Test before locking.** A mechanic or map is not validated because it sounds deep or has a successful simulation result.

## Prototype status

The current hex prototype is a legacy reference. Its current passive-income, supply, recruitment, fortification, depot, march, and combat rules are not approved for the final game.

ROOST, TOLL, and FRACTURE are separate historical concept studies, not finished modes and not packages of mechanics to combine wholesale. The current lab summary records that the tested TOLL versions failed their P0 screen and the tested ROOST parameter sweep did not find a combined scoring-and-counterplay candidate. The transferable ideas, such as bounded strategic commitments, opponent reading, and explainable resolution, remain hypotheses for the map-native prototype.

The six maps are authored design briefs. They are not yet implemented or ranked-approved.

The Phase 1 Legacy v1 core extraction is a separate engineering workstream. It may preserve the old game as a reproducible reference, but its old state types and rules are not the new map-native game.

## Historical naming

**Frontier Pact**, **LINEWARD**, and **GRADIAL** are earlier working directions, not the current preferred public identity. The repository slug **frontier-pact** is retained for continuity and does not override the VORAVA direction.

## Design system

- [VORAVA Theme Bible](docs/VORAVA_THEME_BIBLE.md) — visual, environmental, narrative and production direction.
- [VORAVA CSS tokens](design/vorava-theme.css) — implementation tokens.
- [VORAVA Cosmetic System](docs/VORAVA_COSMETIC_SYSTEM.md) — cosmetic categories, visual parity, collections and fair acquisition principles.
- [VORAVA World & Map Playability Bible](docs/VORAVA_WORLD_AND_MAP_PLAYABILITY_BIBLE.md) — planetary history, regional identities, strategic roles, map fairness and production QA.
- [VORAVA Six-Map Design Library](docs/maps/README.md) — six competitive map briefs and cross-map research.

## Project operating system

- [Agent and Contributor Instructions](AGENTS.md) — shared context and workflow for coding agents and contributors.
- [Gameplay Decision Log](docs/GAMEPLAY_DECISION_LOG.md) — established directions, hypotheses, and open rules.
- [Gameplay Specification](docs/GAMEPLAY_SPEC.md) — formal rules framework; unresolved mechanics remain TBD.
- [Build Roadmap](docs/BUILD_ROADMAP.md) — phased architecture for the simulation core, replay, AI agents, balance lab, multiplayer, maps, and production.
- [Mode Portfolio Candidates](docs/MODE_PORTFOLIO_CANDIDATES.md) — candidate formats, scenarios, seasonal modifiers, and mode approval criteria.
- [Playtesting Protocol](playtesting/README.md) and [Session Template](playtesting/SESSION_TEMPLATE.md) — repeatable evaluation of clarity, strategic depth, fairness, and rematch experience.
- [Research Evidence Ledger](research/EVIDENCE_LEDGER.md) — source claims, limitations, design implications, and validation status.
- [Game Modes and Theme Research](research/GAME_MODES_AND_THEME_RESEARCH.md) — case studies and recommendations for VORAVA's core-loop candidates, modes, factions, and Siltturn theme.

## Research archive

The complete research record is in research/ (research/README.md). Research findings, design hypotheses, prototype observations, and approved rules must remain clearly distinguished.
