# Game Research Archive

This folder is the canonical research archive for VORAVA. The repository slug remains frontier-pact for continuity; the current preferred creative identity is VORAVA, as described in the root README and docs/VORAVA_WORLD_IDENTITY.md.

## Current direction: map-native convergence

- [Map-Native Convergence Research](VORAVA_MAP_NATIVE_CONVERGENCE_RESEARCH.md) — synthesis of the legacy hex game, the six authored maps, and the Frontier Pact, ROOST, TOLL, and FRACTURE candidate work.
- [Core-Loop Alternatives Research](VORAVA_CORE_LOOP_ALTERNATIVES_RESEARCH.md) — comparison of region control, route control, objective-access contest, and independent order-timing models, with testable hypotheses and map-fit analysis.
- [Unified Gameplay Direction](../docs/VORAVA_UNIFIED_GAMEPLAY_DIRECTION.md) — provisional shared strategic model, map layers, candidate player loop, prototype comparison, fairness QA, and unresolved decisions.
- [Map Data Model and Authoring Spec](../docs/VORAVA_MAP_DATA_MODEL_AND_AUTHORING_SPEC.md) — map content contract, schema design, graph validation, variants, and authoring workflow.
- [Map-Native Engine Architecture](../docs/VORAVA_MAP_NATIVE_ENGINE_ARCHITECTURE.md) — simulation boundaries, deterministic rules, multiplayer authority, replay, test architecture, and the legacy migration boundary.
- [Map-Native Paper Test Program](../playtesting/map-native/MAP_NATIVE_PAPER_TEST_PROGRAM.md) — controlled comparisons to decide what players compete to control before implementation.

## Start with the master dossier

- [Master Game Design Dossier](MASTER_GAME_DESIGN_DOSSIER.md) — consolidated project history, evidence synthesis, concept evolution, prototype audit, ROOST and TOLL proposals, council synthesis, formal rules audit, technical architecture, competitive fairness, retention, map atlas, implementation ledger, claims ledger, test plans, bibliography, and source crosswalk.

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
- [Prototype Lab Results](PROTOTYPE_LAB_RESULTS.md) — corrected 13 November 2026 deterministic bot and simulation screening summary for the tested TOLL versions and ROOST physics parameter sweep.

### Prototype lab artifact availability

The main branch contains the Prototype Lab Results summary and one 10,000-character base64 segment named research/bundles/data/VORAVA_P0_LABS_BUNDLE.b64.00. It does not contain the runnable research/prototypes directory, the raw CSV/JSON trial ledgers, a complete ZIP bundle, or the remaining bundle pieces/manifest needed to verify reconstruction. The single segment does not establish that a full bundle is present. Consequently, the recorded lab results cannot currently be independently reproduced from the main checkout. Preserve the report as historical evidence, but do not claim the supporting suite is runnable until the missing scripts, ledgers, and complete bundle are restored and verified.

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
- ROOST, TOLL, FRACTURE, and Frontier Pact remain distinct historical concepts or prototypes; this convergence work records a new direction without treating their mechanics as already merged.
- A mechanic is not validated because it is described convincingly. It needs formal rules, adversarial testing, playtests, and telemetry.
- VORAVA is the preferred working identity; the map-native core direction remains provisional until tested.
- No claim in this archive should be read as legal clearance, proof of commercial success, or proof that a proposed mechanic is fun.

## Research integrity

Keep source links and bibliographic details attached to claims. Distinguish direct experimental evidence, observational studies, industry cases, official standards, technical references, and our own interpretations. When a claim cannot be verified or its source is weak, label it accordingly rather than presenting it as settled science.
