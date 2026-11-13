# Game Research Archive

This folder is the canonical research archive for VORAVA. The repository slug remains frontier-pact for continuity; the current preferred creative identity is VORAVA, as described in docs/VORAVA_WORLD_IDENTITY.md.

## Current direction: map-native convergence

- [Comprehensive Pre-Build Research Dossier](VORAVA_COMPREHENSIVE_PREBUILD_RESEARCH.md) — completed November 13, 2026 research synthesis covering strategy loops, map topology, control and scoring, information, AI, competitive integrity, architecture, browser constraints, accessibility, privacy, monetization, analytics, QA, and production gates. It separates published evidence from project hypotheses.
- [Map-Native Convergence Research](VORAVA_MAP_NATIVE_CONVERGENCE_RESEARCH.md) — synthesis of the legacy hex game, six authored maps, and Frontier Pact, ROOST, TOLL, and FRACTURE candidate work.
- [Core-Loop Alternatives Research](VORAVA_CORE_LOOP_ALTERNATIVES_RESEARCH.md) — comparison of region control, route control, objective-access contest, and independent order-timing models, with testable hypotheses and map-fit analysis.
- [Unified Gameplay Direction](../docs/VORAVA_UNIFIED_GAMEPLAY_DIRECTION.md) — provisional shared strategic model, map layers, candidate player loop, prototype comparison, fairness QA, and unresolved decisions.
- [Map Data Model and Authoring Spec](../docs/VORAVA_MAP_DATA_MODEL_AND_AUTHORING_SPEC.md) — map content contract, schema design, graph validation, variants, and authoring workflow.
- [Map-Native Engine Architecture](../docs/VORAVA_MAP_NATIVE_ENGINE_ARCHITECTURE.md) — simulation boundaries, deterministic rules, multiplayer authority, replay, test architecture, and the legacy migration boundary.
- [Map-Native Paper Test Program](../playtesting/map-native/MAP_NATIVE_PAPER_TEST_PROGRAM.md) — controlled comparisons to decide what players compete to control before implementation.

## Start with the master dossier

- [Master Game Design Dossier](MASTER_GAME_DESIGN_DOSSIER.md) — consolidated project history, evidence synthesis, concept evolution, prototype audit, ROOST and TOLL proposals, council synthesis, formal rules audit, technical architecture, competitive fairness, retention, map atlas, implementation ledger, claims ledger, test plans, bibliography, and source crosswalk.

## Engineering and game-design research

- [Engineering Research](ENGINEERING_RESEARCH.md) — deterministic simulation, automated testing, agents, balance experiments, browser rendering, networking, hosting, telemetry, and asset pipelines.
- [Game Modes and Theme Research](GAME_MODES_AND_THEME_RESEARCH.md) — strategy-game case studies, research on first-time reasoning and motivation, faction asymmetry, diplomacy, VORAVA world identity, and mode candidates.
- [Mode Portfolio Candidates](../docs/MODE_PORTFOLIO_CANDIDATES.md) — candidate formats, scenarios, seasonal modifiers, and mode approval criteria.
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
- [ROOST/TOLL Prioritized Playtest Plan](ROOST_TOLL_PLAYTEST_PLAN.md) — historical playtest plan for the earlier separate concepts. Use it as archived concept research, not as the current implementation roadmap.
- [Prototype Lab Results](PROTOTYPE_LAB_RESULTS.md) — corrected November 13, 2026 deterministic bot and simulation screening summary for the tested TOLL versions and ROOST physics parameter sweep.

### Prototype lab artifact availability

The current main-branch tree contains the Prototype Lab Results summary and one 10,000-character base64 segment named research/bundles/data/VORAVA_P0_LABS_BUNDLE.b64.00. It does not contain the runnable research/prototypes directory, raw CSV/JSON trial ledgers, a complete ZIP bundle, or the remaining bundle pieces/manifest needed to verify reconstruction. Consequently, the recorded lab results cannot currently be independently reproduced from the main checkout. Preserve the report as historical evidence, but do not claim the supporting suite is runnable until the missing scripts, ledgers, and complete bundle are restored and verified.

## Original research preserved separately

- [Original Game Design Deep Research Report](ORIGINAL_GAME_DESIGN_DEEP_RESEARCH.md) — research on game motivation, flow, web strategy games, case studies, market context, engineering quality, and the original FRACTURE proposal.
- [Frontier Pact Research Blueprint](FRONTIER_PACT_RESEARCH_BLUEPRINT.md) — original browser-strategy research proposal, including supply-network/temporary-alliance direction, counterplay, technical plan, and references.

## VORAVA visual, accessibility and cosmetic research

- [Palette and Cosmetics Research](VORAVA_PALETTE_AND_COSMETICS_RESEARCH.md) — contrast audit, candidate palette extensions, faction/biome separation, cosmetic motivations, catalogue architecture, progression, and competitive fairness.
- [Competitive Readability and Cosmetic Economy Research](VORAVA_COMPETITIVE_READABILITY_AND_COSMETIC_ECONOMY_RESEARCH.md) — map/UI clarity, color-vision accessibility, cosmetic perceptual parity, Fieldbook research, ethical progression, and validation programme.

## Research integrity

- Published studies and primary sources are evidence; design translations are hypotheses.
- Distinguish empirical research, academic models, official standards/docs, developer case studies, practitioner guidance, and VORAVA hypotheses.
- A mechanic is not validated because it is described convincingly. It needs formal rules, adversarial testing, playtests, and telemetry.
- Bots are useful for screening dominant lines, unreachable states, and regressions. They do not prove fun, fairness, or human appeal.
- Market, platform, legal, and policy claims must be rechecked before business decisions.
- VORAVA is the preferred working identity; the map-native core direction remains provisional until tested.
- No claim in this archive should be read as legal clearance or proof of commercial success.
