# VORAVA Pre-Build Handbook

This handbook extends existing research and remains separate from the formal gameplay specification and build roadmap. It records planning requirements and hypotheses for a provisional map-native strategy direction; it does not approve final match rules.

## Reading order

### Product and gameplay
1. [Product Promise and Player Experience](01_PRODUCT_AND_PLAYER_EXPERIENCE.md)
2. [Ruleset Readiness and Candidate Core Loops](02_RULESET_READINESS_AND_CANDIDATES.md)
24. [Map-Native Core-Rules Comparative Research Dossier](24_CORE_LOOP_COMPARATIVE_DECISION_DOSSIER.md)
3. [World, Map Topology and Generation](03_WORLD_MAP_AND_GENERATION.md)
4. [Economy, Territory, Logistics and Conflict](04_ECONOMY_TERRITORY_AND_CONFLICT.md)
17. [Action Model and Resolution Contract](17_ACTION_MODEL_AND_RESOLUTION_CONTRACT.md)
18. [Economy Mathematics and Balance Model](18_ECONOMY_MATHEMATICS_AND_BALANCE_MODEL.md)
19. [Map Generation and Fairness Validation](19_MAP_GENERATION_AND_FAIRNESS_VALIDATION.md)

### Simulation and multiplayer
5. [Simulation, State, Determinism and Replay](05_SIMULATION_STATE_AND_REPLAY.md)
6. [Multiplayer, Social Systems and Matchmaking](06_MULTIPLAYER_SOCIAL_SAFETY_AND_MATCHMAKING.md)
7. [Ranked Play and Competitive Integrity](07_RANKED_COMPETITIVE_INTEGRITY.md)
20. [AI Agents and Opponent Modeling](20_AI_AGENTS_AND_OPPONENT_MODELING.md)
21. [Network Protocol and Disconnection Policy](21_NETWORK_PROTOCOL_AND_DISCONNECTION_POLICY.md)
22. [Data Schema, Replay and Migration Strategy](22_DATA_SCHEMA_REPLAY_AND_MIGRATION.md)

### Research and player-facing systems
8. [Playtesting, Balance and Telemetry](08_PLAYTESTING_BALANCE_AND_TELEMETRY.md)
9. [UX, Accessibility and Interaction](09_UX_ACCESSIBILITY_AND_INTERACTION.md)
10. [Visual, Audio, Narrative and Content Pipeline](10_VISUAL_AUDIO_AND_CONTENT_PIPELINE.md)
11. [Browser Platform and Performance](11_BROWSER_PLATFORM_AND_PERFORMANCE.md)
23. [Onboarding, Tutorial and Player Comprehension](23_ONBOARDING_TUTORIAL_AND_PLAYER_COMPREHENSION.md)

### Backend and operations
12. [Backend, Security and Reliability](12_BACKEND_SECURITY_AND_RELIABILITY.md)
13. [Privacy, Child Safety and Monetization](13_PRIVACY_CHILD_SAFETY_AND_MONETIZATION.md)
14. [Live Operations and Support](14_LIVE_OPERATIONS_AND_SUPPORT.md)
15. [Engineering Quality and QA](15_ENGINEERING_QUALITY_AND_QA.md)
16. [Project Governance, Risk and Decision Gates](16_PROJECT_GOVERNANCE_RISK_AND_DECISION_GATES.md)

### Master references
- [Pre-Build Readiness Checklist](../PREBUILD_READINESS_CHECKLIST.md)
- [Pre-Build Research Evidence Register](../../research/PREBUILD_RESEARCH_EVIDENCE.md)

## Authority

- \`docs/GAMEPLAY_SPEC.md\` remains the formal rules specification.
- \`docs/GAMEPLAY_DECISION_LOG.md\` remains the decision authority.
- \`docs/BUILD_ROADMAP.md\` remains the engineering phase plan.
- Existing world, map, theme and cosmetic bibles remain their respective creative authorities.
- This handbook supplements those files; it does not supersede them.
- [Map-Native Paper Prototype Test Program](../../playtesting/map-native/MAP_NATIVE_PAPER_TEST_PROGRAM.md) — staged paper tests for control models, order timing, map portability, and player comprehension.

## Critical constraints

- ROOST, TOLL, FRACTURE and Frontier Pact are historical concepts/prototypes, not the active set of four competing build targets.
- The current provisional direction is map-native strategy across the six authored maps.
- Region control, route control, and objective-access contest are separate control-model hypotheses; none is selected.
- Sequential and simultaneous orders are separate timing hypotheses tested only after a provisional control model emerges; real-time remains conditional.
- The final action system, timing model, economy, scoring, and victory conditions remain unresolved.
- The Siltturn must be deterministic, symmetric, visible and learnable if it ever affects ranked play.
- Factions remain provisional and initially mostly symmetric.
- No monetization during core-loop research.
- Do not build full social, ranked, live-ops or content systems before the selected loop justifies them.
- \`index.html\` remains untouched during this planning pass.
- PR #3 remains separate and unmerged.
