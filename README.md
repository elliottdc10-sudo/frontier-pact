# VORAVA

**Working identity for an original browser-based competitive strategy game.**

> A world worth discovering. A world worth controlling. A world nobody can completely own.

## Current project direction

VORAVA is exploring a **competitive living-world strategy game** played across a richly detailed, zoomable planetary map. Players expand across the land, contest valuable territory and resources, attack and defend rival holdings, build fortifications and infrastructure, and adapt when natural events change the world's opportunities.

The map is the game board, not a background image. It should zoom seamlessly from planetary and continental views into regions and detailed local terrain. Each scale reveals more useful geography and gameplay information while preserving the identity of the same continuous world.

This is a **user-directed core vision and active research direction**, not an approved final rules specification. Timing, movement, combat resolution, economy, fortifications, natural events, scoring, and victory conditions still require testing.

Start with:
- [VORAVA Core Vision](docs/VORAVA_CORE_VISION.md) — the central product thesis and research direction for the living-world competitive game.
- [Planetary Atlas & World Systems Dossier](docs/VORAVA_PLANETARY_ATLAS_DOSSIER.md) — the master planet design, proposed astronomical model, tectonics, global geography, climate, oceans, hydrology, fourteen atlas identities, six flagship maps, ecology, natural events, and zoomable atlas architecture.
- [Unified Gameplay Direction](docs/VORAVA_UNIFIED_GAMEPLAY_DIRECTION.md) — how the prototypes and map library are consolidated into one research direction.
- [Map-Native Convergence Research](research/VORAVA_MAP_NATIVE_CONVERGENCE_RESEARCH.md) — evidence, candidate mechanics, map topology, validation methods, and limitations.
- [Legacy Prototype v1 Audit](docs/LEGACY_PROTOTYPE_AUDIT.md) — what the existing 5×5 hex browser prototype actually implements, and what is absent or suspect.

The current preferred creative identity is **VORAVA**:
- **VORAVA is the game title.**
- **Vorava is also the name of the planet where the original game takes place.**
- Suggested pronunciation: **vor-AH-vuh**. Treat this as a working pronunciation until formally settled.
- The world is presented through a vivid, richly detailed planetary-atlas aesthetic.

VORAVA is a preferred working candidate, not a legally cleared public brand. Complete trademark, domain, store-name, and platform-name screening before public launch.

## Design principles

1. **Geography drives strategy.** Landforms, routes, crossings, regions, and resources should create distinct decisions.
2. **The world is continuous and explorable.** Zoom should reveal progressively richer map detail, not simply enlarge one static board.
3. **Competition has multiple dimensions.** Expansion, resource access, network reach, attack, defense, and infrastructure should all create viable strategic choices.
4. **Counterplay over runaway advantage.** A lead should be valuable but not automatically compound into an unrecoverable economy or remove the ability to act.
5. **A living environment creates adaptation.** Natural events should change strategic opportunities in visible, forecastable, and fair ways.
6. **One coherent core.** The same fundamental rules should work across maps with different spatial structures.
7. **Test before locking.** A mechanic or map is not validated because it sounds deep or has a successful simulation result.

## Prototype status

The current hex prototype is a legacy reference. Its current passive-income, supply, recruitment, fortification, depot, march, and combat rules are not approved for the final game.

ROOST, TOLL, and FRACTURE are separate historical concept studies, not finished modes and not packages of mechanics to combine wholesale. The current lab summary records that the tested TOLL versions failed their P0 screen and the tested ROOST parameter sweep did not find a combined scoring-and-counterplay candidate. The transferable ideas, such as bounded strategic commitments, opponent reading, and explainable resolution, remain hypotheses for the map-native prototype.

The earlier Stage 1 region-control, route-control, and objective-access experiments are retired as final-game candidates. The shared-object relay, formation-breakthrough, and route-contract proposals remain historical alternatives from the previous redesign comparison. The living-world territorial strategy direction in the Core Vision now takes priority for further research. None of these directions is a locked final ruleset.

The six maps are authored design briefs. They are not yet implemented or ranked-approved.

## Historical naming

**Frontier Pact**, **LINEWARD**, and **GRADIAL** are earlier working directions, not the current preferred public identity. The repository slug **frontier-pact** is retained for continuity and does not override the VORAVA direction.

## Design system

- [VORAVA Theme Bible](docs/VORAVA_THEME_BIBLE.md) — visual, environmental, narrative and production direction.
- [VORAVA CSS tokens](design/vorava-theme.css) — implementation tokens.
- [VORAVA Cosmetic System](docs/VORAVA_COSMETIC_SYSTEM.md) — cosmetic categories, visual parity, collections and fair acquisition principles.
- [VORAVA World & Map Playability Bible](docs/VORAVA_WORLD_AND_MAP_PLAYABILITY_BIBLE.md) — planetary history, regional identities, strategic roles, map fairness and production QA.
- [VORAVA Six-Map Design Library](docs/maps/README.md) — six competitive map briefs and cross-map research.
- [The Long Wind Greybox v0.1](docs/maps/LONG_WIND_GREYBOX_V0_1.md) — a testable, mirrored 1v1 topology hypothesis and its structural fairness checks.

## Engineering status (legacy browser migration in progress)

- [Deterministic Core Notes](src/core/README.md) — module boundaries, tick order, validation rules, and current migration limits.
- Local checks: `npm install --no-package-lock --no-audit --no-fund`, `npm run typecheck`, `npm test`, and `npm run build`.
- Headless deterministic match runner: `npm run simulate -- --mode duel --ticks 50` (supports `ffa`, `duel`, and `teams`; emits a JSON report and state checksum).
- [Map topology workbench](map-workbench.html) — inspect the current Long Wind greybox hypothesis and structural route metrics without treating it as an approved ruleset.
- The Vite dev server serves the frozen legacy `index.html` at `/`, the extracted-core preview at `/core-preview.html`, the map topology workbench at `/map-workbench.html`, and the Stage 1 experimental rules lab at `/stage1-workbench.html`. The main legacy page remains untouched while parity is established.

## Project operating system

- [Agent and Contributor Instructions](AGENTS.md) — shared context and workflow for coding agents and contributors.
- [Gameplay Decision Log](docs/GAMEPLAY_DECISION_LOG.md) — established directions, hypotheses, and open rules.
- [Gameplay Specification](docs/GAMEPLAY_SPEC.md) — formal rules framework; unresolved mechanics remain TBD.
- [Build Roadmap](docs/BUILD_ROADMAP.md) — phased architecture for the simulation core, replay, AI agents, balance lab, multiplayer, maps, and production.
- [Mode Portfolio Candidates](docs/MODE_PORTFOLIO_CANDIDATES.md) — candidate formats, scenarios, seasonal modifiers, and mode approval criteria.
- [Playtesting Protocol](playtesting/README.md) and [Session Template](playtesting/SESSION_TEMPLATE.md) — repeatable evaluation of clarity, strategic depth, fairness, and rematch experience.
- [Strategic Control Models and Core-Loop Alternatives](research/VORAVA_CORE_LOOP_ALTERNATIVES_RESEARCH.md) — comparative research on region, route, and objective-access control, kept separate from order timing.
- [Map-Native Paper Prototype Test Program](playtesting/map-native/MAP_NATIVE_PAPER_TEST_PROGRAM.md) — staged tests that separate what players contest from how and when they submit orders.
- [Stage 1 Rules Packets](playtesting/map-native/rules/README.md) — three distinct, complete experimental hypotheses for region control, route control, and objective access.
- [Stage 1 Deterministic Engine](src/stage1/README.md) — isolated experimental engine for the three paper models and ten adversarial scenario dry-runs.
- [Stage 1 Diagnostic Tournament](src/stage1/README.md#diagnostic-baseline-agents-and-tournament) — reproducible legal-random, score-greedy, and frontier-expansion baselines across all three control hypotheses.
- [Stage 1 Interactive Rules Lab](stage1-workbench.html) — local browser workbench for manually exercising the three experimental rule packets; not the final game.
- [Research Evidence Ledger](research/EVIDENCE_LEDGER.md) — source claims, limitations, design implications, and validation status.
- [Game Modes and Theme Research](research/GAME_MODES_AND_THEME_RESEARCH.md) — case studies and recommendations for VORAVA's core-loop candidates, modes, factions, and Siltturn theme.
- [Pre-Build Research Handbook](docs/prebuild/README.md) — 24 planning chapters, readiness checklist, map-native comparison framework, and research evidence register.

## Research archive

The complete research record is in research/ (research/README.md). Research findings, design hypotheses, prototype observations, and approved rules must remain clearly distinguished.
