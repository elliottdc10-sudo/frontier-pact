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

## Project operating system

- [Agent and Contributor Instructions](AGENTS.md) — shared context, constraints, coding workflow, and definition of done for AI coding tools and contributors.
- [Gameplay Decision Log](docs/GAMEPLAY_DECISION_LOG.md) — what is established, what remains a hypothesis, and which major rules are still open.
- [Build Roadmap](docs/BUILD_ROADMAP.md) — phased implementation architecture for the simulation core, replays, headless runner, agents, balance lab, multiplayer, maps, and production.
- [Mode Portfolio Candidates](docs/MODE_PORTFOLIO_CANDIDATES.md) — candidate match formats, scenarios, seasonal modifiers, and rules for deciding whether a proposed mode is worth building.
- [Engineering Research](research/ENGINEERING_RESEARCH.md) — source-backed review of determinism, testing, AI methods, statistical experiments, browser technology, and multiplayer hosting.
- [Gameplay Specification](docs/GAMEPLAY_SPEC.md) — formal rules framework; unresolved mechanics remain explicitly marked TBD.
- [Research Evidence Ledger](research/EVIDENCE_LEDGER.md) — source-level claims, evidence limitations, design implications, and validation status.
- [Playtesting Protocol](playtesting/README.md) — repeatable tests for strategic depth, fairness, counterplay, comeback quality, and rematch motivation.
- [Playtest Session Template](playtesting/SESSION_TEMPLATE.md) — consistent match notes and hypothesis tracking.

## Quality checks

Run `python scripts/validate_repo.py` to check required files, relative Markdown links, and basic prototype integrity. GitHub Actions runs this check on pushes and pull requests.

## Research

The earlier naming-system research report is available at:
https://agent.tinyfish.ai/research/01a1d302-0301-7d75-8d22-bbeba4f0df57

The report's recommendations are design research, not legal advice or trademark clearance.

## Research archive

The complete research record is in [`research/`](research/README.md), including the master design dossier, original research reports, and engineering research. Treat research-backed design translations as hypotheses until tested.
