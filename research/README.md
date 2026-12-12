# Game Research Archive

This folder is the canonical research archive for VORAVA. The repository slug remains frontier-pact for continuity; the current preferred creative identity is VORAVA, as described in the root README and docs/VORAVA_WORLD_IDENTITY.md.

## Current direction: living-world planetary atlas

- [Planetary Atlas & World Systems Research Dossier](../docs/VORAVA_PLANETARY_ATLAS_DOSSIER.md) — master planetary research and design proposal for Vorava, including the six flagship maps, fourteen atlas identities, astronomy, tectonics, climate, ocean circulation, watersheds, ecology, natural phenomena, and zoomable planetary cartography.
- [VORAVA Core Vision](../docs/VORAVA_CORE_VISION.md) — the user-directed living-world competitive strategy thesis.

## Historical research: map-native convergence

- [Map-Native Convergence Research](VORAVA_MAP_NATIVE_CONVERGENCE_RESEARCH.md) — 13 November 2026 synthesis of the legacy hex game, the six authored maps, and the Frontier Pact, ROOST, TOLL, and FRACTURE candidate work. It records what should be retained, transformed, deferred, or rejected, and the research basis for a geography-driven strategy game.
- [Unified Gameplay Direction](../docs/VORAVA_UNIFIED_GAMEPLAY_DIRECTION.md) — provisional shared strategic model, map layers, candidate player loop, prototype comparison, fairness QA, and unresolved decisions.

## Start with the master dossier

- [Master Game Design Dossier](MASTER_GAME_DESIGN_DOSSIER.md) — consolidated project history, evidence synthesis, concept evolution, prototype audit, ROOST and TOLL proposals, council synthesis, formal rules audit, technical architecture, competitive fairness, retention, map atlas, implementation ledger, claims ledger, test plans, bibliography, and source crosswalk.

## Pre-build research and prototype decision framework

- [VORAVA Pre-Build Handbook](../docs/prebuild/README.md) — 24 planning chapters covering product, rules readiness, map-native strategy, simulation, multiplayer, accessibility, engineering, operations, and launch gates.
- [Pre-Build Readiness Checklist](../docs/PREBUILD_READINESS_CHECKLIST.md) — evidence gates from product clarity through public launch.
- [Map-Native Core-Rules Comparative Research Dossier](../docs/prebuild/24_CORE_LOOP_COMPARATIVE_DECISION_DOSSIER.md) — staged evaluation separating control models, order timing, economic pressure, and information restrictions.
- [Pre-Build Research Evidence Register](PREBUILD_RESEARCH_EVIDENCE.md) — peer-reviewed studies, technical references, standards, regulator guidance, and explicit research gaps.

## Map-native comparative testing

- [Strategic Control Models and Core-Loop Alternatives](VORAVA_CORE_LOOP_ALTERNATIVES_RESEARCH.md) — the three control models (regions, routes, objective access) and separate order-timing models, with map fit, risks, hypotheses, and evidence limitations.
- [Map-Native Paper Prototype Test Program](../playtesting/map-native/MAP_NATIVE_PAPER_TEST_PROGRAM.md) — operational paper-test procedure, map sequence, metrics, adversarial scripts, and decision records.

## Engineering and game-design research

- [Engineering Research](ENGINEERING_RESEARCH.md) — deterministic simulation, automated testing, agents, balance experiments, browser rendering, networking, hosting, telemetry, and asset pipelines.
- [Game Modes and Theme Research](GAME_MODES_AND_THEME_RESEARCH.md) — strategy-game case studies, research on first-time reasoning and motivation, faction asymmetry, diplomacy, VORAVA world identity, and mode candidates.
- [Mode Portfolio Candidates](../docs/MODE_PORTFOLIO_CANDIDATES.md) — practical candidate brief for ranked 1v1, private play, FFA, teams, co-op scenarios, and Siltturn challenges.
- [Research Evidence Ledger](EVIDENCE_LEDGER.md) — source claims, confidence, limitations, and the distinction between external evidence and VORAVA design hypotheses.
- [Playtesting Protocol](../playtesting/README.md) and [Session Template](../playtesting/SESSION_TEMPLATE.md) — repeatable evaluation of player comprehension, strategic depth, fairness, and rematch motivation.

## World, map, visual and cosmetic system

- [VORAVA Theme Bible](../docs/VORAVA_THEME_BIBLE.md) — visual foundation, semantic UI states, faction candidates, and biome-art guidance.
- [VORAVA World & Map Playability Bible](../docs/VORAVA_WORLD_AND_MAP_PLAYABILITY_BIBLE.md) — planetary geography and history, macro-regions, fourteen regional map identities, strategic purposes, fair-map criteria, Siltturn variants, and map QA.
- [VORAVA Six-Map Design Library](../docs/maps/README.md) — the six authored competitive map briefs.
- [Map Design Research Foundations](../docs/maps/MAP_DESIGN_RESEARCH_FOUNDATIONS.md) — developer workflows, terrain topology, procedural balancing, geography, and accessibility.
- [VORAVA Cosmetic System](../docs/VORAVA_COSMETIC_SYSTEM.md) — cosmetic categories, history-based collections, visual-parity requirements, accessibility controls, and transparent acquisition principles.
- [VORAVA CSS tokens](../design/vorava-theme.css) — implementation tokens for brand surfaces, faction accents, tactical states, environmental art, themes, and reduced-effects settings.

## Round two: habit formation and retention research

- [Habit Formation and Retention Research](HABIT_AND_RETENTION_RESEARCH.md) — behavioral science, retention context, web onboarding, session architecture, meta-progression, social retention, leaderboards, game feel, ethical guardrails, and telemetry hypotheses.

## Round three: core gameplay research

- [Core Gameplay Research](CORE_GAMEPLAY_RESEARCH.md) — research on all-pay auctions, multi-front allocation, high-level swarm control, decision-time interpretation, opponent adaptation, WEGO examples, and playtesting methodology.
- [ROOST/TOLL Prioritized Playtest Plan](ROOST_TOLL_PLAYTEST_PLAN.md) — the historical playtest plan for the earlier separate concepts. Use it as archived concept research, not as the current implementation roadmap.
- [Prototype Lab Results](PROTOTYPE_LAB_RESULTS.md) — corrected 13 November 2026 deterministic bot and simulation screening summary for the tested TOLL versions and ROOST physics parameter sweep.

### Prototype lab artifacts and reproducibility

- [Complete TOLL/ROOST reproducible bundle](bundles/VORAVA_P0_LABS_REPRODUCIBLE_BUNDLE.zip) — source, tests, raw trial records, aggregates, console logs, and reports.
- [Bundle inventory and provenance](bundles/README.md) — archive contents, restore path, and the ROOST reconstruction note.
- [Prototype source and run instructions](prototypes/README.md) — Python setup and exact reproduction commands.
- [Generated results inventory](results/prototype-labs/README.md) — CSV and JSON file descriptions.
- [TOLL P0 simulation report](reports/TOLL_P0_SIMULATION_REPORT.md) and [ROOST physics lab report](reports/ROOST_PHYSICS_LAB_REPORT.md) — methods, assumptions, scorecards, and limitations.
- [Prototype lab results summary](PROTOTYPE_LAB_RESULTS.md) — concise comparative decision.

The recovered TOLL harness reproduces its 2,000-match aggregates. The original ROOST source archive was truncated and unavailable; the committed ROOST simulator is explicitly labeled as a reconstruction, and its results supersede the unverified 13 November figures. The raw records are committed under `results/prototype-labs/`. These are automated simulation results; human first-action, comprehension, movement-prediction, loss-sentence, spectator, and rematch gates remain open.

## Original research preserved separately

- [Original Game Design Deep Research Report](ORIGINAL_GAME_DESIGN_DEEP_RESEARCH.md) — research on game motivation, flow, web strategy games, case studies, market context, engineering quality, and the original FRACTURE proposal.
- [Frontier Pact Research Blueprint](FRONTIER_PACT_RESEARCH_BLUEPRINT.md) — original browser-strategy research proposal, including supply-network/temporary-alliance direction, counterplay, technical plan, and references.

## VORAVA visual, accessibility and cosmetic research

- [Palette and Cosmetics Research](VORAVA_PALETTE_AND_COSMETICS_RESEARCH.md) — contrast audit, candidate palette extensions, faction/biome separation, cosmetic motivations, catalogue architecture, progression, and competitive fairness.
- [Competitive Readability and Cosmetic Economy Research](VORAVA_COMPETITIVE_READABILITY_AND_COSMETIC_ECONOMY_RESEARCH.md) — map/UI clarity, color-vision accessibility, cosmetic perceptual parity, Fieldbook research, ethical progression, and validation programme.

These reports are evidence reviews and test plans, not claims that the palette or cosmetic system has passed production validation. Existing CSS tokens have not been changed by these reports.

## How to interpret this archive

- Published studies and primary sources are evidence; design translations are hypotheses.
- Market reports and platform statistics are time-sensitive and must be rechecked before business decisions.
- ROOST, TOLL, FRACTURE, and Frontier Pact remain distinct historical concepts or prototypes; this convergence document records a new direction without treating their mechanics as already merged.
- A mechanic is not validated because it is described convincingly. It needs formal rules, adversarial testing, playtests, and telemetry.
- VORAVA is the preferred working identity; the map-native core direction remains provisional until tested.
- No claim in this archive should be read as legal clearance, proof of commercial success, or proof that a proposed mechanic is fun.

## Research integrity

Keep source links and bibliographic details attached to claims. Distinguish direct experimental evidence, observational studies, industry cases, technical references, and our own interpretations. When a claim cannot be verified or its source is weak, label it accordingly rather than presenting it as settled science.
