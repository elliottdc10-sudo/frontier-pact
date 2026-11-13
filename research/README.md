# Game Research Archive

This folder is the canonical research archive for the VORAVA project. The repository slug remains `frontier-pact` for continuity; the current preferred creative identity is VORAVA, as described in the root README and `docs/VORAVA_WORLD_IDENTITY.md`.

## Start with the master dossier

- [Master Game Design Dossier](MASTER_GAME_DESIGN_DOSSIER.md) — consolidated project history, evidence synthesis, concept evolution, prototype audit, ROOST and TOLL proposals, council synthesis, formal rules audit, technical architecture, competitive fairness, retention, map atlas, implementation ledger, claims ledger, test plans, bibliography, and source crosswalk. It includes full appendices reproducing the original deep-research report and Frontier Pact research blueprint.

## Approved world, map, visual and cosmetic system

- [VORAVA Theme Bible](../docs/VORAVA_THEME_BIBLE.md) — approved mineral-dark/survey-paper foundation, narrowed brand-accent roles, semantic UI states, provisional color-universal faction candidates, and biome-art guidance.
- [VORAVA World & Map Playability Bible](../docs/VORAVA_WORLD_AND_MAP_PLAYABILITY_BIBLE.md) — planetary geography and history, The Shattered Crown, The Vesper Continent, fourteen individually named regional map identities, strategic purposes, fair-map criteria, Siltturn variants, and map QA.
- [VORAVA Cosmetic System](../docs/VORAVA_COSMETIC_SYSTEM.md) — cosmetic categories, history-based collections, Fieldbook inventory, visual-parity requirements, accessibility controls, and transparent acquisition principles.
- [VORAVA CSS tokens](../design/vorava-theme.css) — implementation tokens for brand surfaces, faction accents, tactical states, environmental art, themes, and reduced-effects settings.

## Round two: habit formation and retention research

- [Habit Formation and Retention Research](HABIT_AND_RETENTION_RESEARCH.md) — November 12, 2026 follow-up covering what the master dossier did not: behavioral science of habit formation (Hook Model, Zeigarnik effect), retention benchmarks, streaks and daily engagement mechanics (Duolingo case studies, engagement-reward research), web onboarding requirements (Poki, Roblox), session architecture against the 11–20 minute web session, horizontal-only meta-progression, social retention features and the multiplayer cold-start problem, leaderboards, game feel and juicy audio, an updated ethical guardrail set, and a first-build telemetry plan.

## Competitive map design research

- [VORAVA Six-Map Design Library](../docs/maps/README.md) — index for the six full map design briefs.
- [Map Design Research Foundations](../docs/maps/MAP_DESIGN_RESEARCH_FOUNDATIONS.md) — cross-map evidence on developer workflows, terrain topology, procedural balancing, geography, and accessibility.

## Round three: core gameplay evidence and the prioritized playtest plan

- [Core Gameplay Research](CORE_GAMEPLAY_RESEARCH.md) — November 2026 round covering what the master dossier left untested inside the match: laboratory evidence on all-pay auctions (TOLL's victory tax), Colonel Blotto allocation, human-swarm control performance (ROOST's token abstraction), decision-time versus decision-quality, GTO versus exploitative play, WEGO design case studies (Frozen Synapse, Into the Breach), and playtesting-methodology evidence. Each finding is labeled and translated into hypotheses for the concept specs.
- [ROOST/TOLL Prioritized Playtest Plan](ROOST_TOLL_PLAYTEST_PLAN.md) — the operational plan that turns all three research rounds into a prioritized, instrumented playtest schedule: P0 economy-survival metrics for the TOLL paper prototype, the ROOST physics-lab sweep direction and readability instruments, session-fit and onboarding gates, FFA/mode scaling order, a week-by-week cadence, recruiting pipeline, and explicit decision rules for the concept choice.


## Round four: corrected automated prototype labs

- [Prototype Lab Results](PROTOTYPE_LAB_RESULTS.md) — corrected 13 November 2026 P0 results: 2,000 TOLL bot matches, 75 ROOST physics cells, the stack/banking trade-off, full-match checks, and explicit limits of automated evidence.
- [Runnable prototype suite](prototypes/README.md) — Python harnesses, 11 regression tests, results verifier, detailed method reports, CSV trial records, JSON summaries, and archived console output.
- [Reproducible lab bundle](bundles/VORAVA_P0_LABS_BUNDLE.zip) — portable copy of all scripts, tests, reports, raw results, and checksum manifest.
- [Bundle SHA-256](bundles/VORAVA_P0_LABS_BUNDLE.sha256) — integrity checksum for the committed archive.

## Original research preserved separately

- [Original Game Design Deep Research Report](ORIGINAL_GAME_DESIGN_DEEP_RESEARCH.md) — extracted full text of the November 12, 2026 research report on game motivation, flow, web strategy games, viral case studies, market context, engineering quality, and the original FRACTURE proposal.
- [Frontier Pact Research Blueprint](FRONTIER_PACT_RESEARCH_BLUEPRINT.md) — full text of the original browser-strategy research blueprint, including its evidence-strength labels, proposed supply-network/temporary-alliance direction, counterplay, technical plan, and references.

## VORAVA visual, accessibility and cosmetic research

- [Palette and Cosmetics Research](VORAVA_PALETTE_AND_COSMETICS_RESEARCH.md) — contrast audit of the current palette, candidate extensions, faction/biome separation, cosmetic motivations, catalogue architecture, progression and competitive fairness.
- [Competitive Readability and Cosmetic Economy Research](VORAVA_COMPETITIVE_READABILITY_AND_COSMETIC_ECONOMY_RESEARCH.md) — map/UI clarity, color-vision accessibility, cosmetic perceptual parity, Fieldbook research, ethical progression and the next validation programme.

These reports are evidence reviews and test plans, not claims that the palette or cosmetic system has passed production validation. The existing CSS tokens have not been changed by these reports.

## How to interpret this archive

- Published studies and primary sources are evidence; design translations are hypotheses.
- Market reports and platform statistics are time-sensitive and must be rechecked before business decisions.
- ROOST, TOLL, FRACTURE, Frontier Pact, and the NYX-04 atlas are distinct stages or studies, not automatically one merged ruleset.
- A mechanic is not validated because it is described convincingly. It needs formal rules, adversarial testing, playtests, and telemetry.
- The current preferred product identity is VORAVA, but the exact core game loop remains subject to comparative prototyping.
- No claim in this archive should be read as legal clearance, proof of commercial success, or proof that a proposed mechanic is fun.

## Research integrity

Keep source links and bibliographic details attached to claims. Distinguish direct experimental evidence, observational studies, industry surveys, developer postmortems, design theory, and our own interpretations. When a claim cannot be verified or its source is weak, label it accordingly rather than presenting it as settled science.
