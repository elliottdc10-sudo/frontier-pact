# VORAVA Gameplay Decision Log

This is the project record for decisions that affect the game's rules, architecture, identity, and player experience. It prevents proposals from quietly becoming requirements and makes reversals traceable.

**Last reviewed:** 13 November 2026  
**Current status:** foundational direction established; core gameplay remains open.

## Decision status vocabulary

- **Established:** an explicit current project constraint or direction.
- **Working direction:** preferred, but still open to revision with evidence.
- **Hypothesis:** a proposal that needs implementation and testing.
- **Deferred:** deliberately postponed because a prerequisite is missing.
- **Rejected:** not selected; retain the reason so the same debate is not restarted without new evidence.

A status change must include a date, rationale, evidence, consequences, and the next validation step. Do not mark a decision as established merely because it appears in a research report.

## Current decisions and constraints

| ID | Topic | Current status | Decision or constraint | Validation / next step |
|---|---|---|---|---|
| D-001 | Product identity | Working direction | VORAVA is the preferred game title; Vorava is the planet. | Complete name, domain, platform, and trademark screening before public launch. |
| D-002 | Product format | Working direction | Build an original browser-based competitive strategy game. Whether matches are real-time, turn-based, or simultaneous is unresolved. | Compare order-timing models after the control model has been tested. |
| D-003 | World design | Working direction | Geography should shape routes, access, strategic opportunities, and visual identity. | Test map readability and whether terrain creates meaningful, legible decisions. |
| D-004 | Prototype status | Established constraint | `index.html` is a prototype and implementation reference, not proof that the final game loop is validated. | Audit each prototype mechanic against the formal spec and playtest evidence. |
| D-005 | Concept lineage | Established constraint | ROOST, TOLL, FRACTURE, Frontier Pact, and NYX-04 are historical concepts or studies, not automatically one combined ruleset. Transfer only isolated principles that survive a new map-native test. | Preserve historical results and require a separate hypothesis and test before reusing any mechanic. |
| D-006 | Research interpretation | Established constraint | Published research informs design hypotheses; it does not prove a specific proposed mechanic will be fun or commercially successful. | Record source-level claims and validate design translations with players. |
| D-007 | Competitive experience | Working direction | Players should feel meaningful rivalry and a strong reason to improve after a loss, without relying on humiliation, opaque outcomes, or artificial frustration. | Measure perceived agency, fairness, rematch intent, and whether players can explain what they would change. |
| D-008 | Research sequence | Working method | Test control models (region, route, objective access) separately from order timing (sequential, simultaneous, conditional real-time). Add economic pressure and information restrictions only in later isolated stages. This is an experimental method, not an approved ruleset. | Compare all three control models on the same frozen Long Wind baseline using alternating sequential turns with one control commitment per player turn and a rotated first player; then test the provisional survivor on contrasting map topology. |
| D-009 | First competitive gameplay hypothesis | Hypothesis | Test a compact 1v1 territorial strategy loop built around expansion, economic development, fortification, and distinct Advance, Breach, and Disrupt attack patterns under a limited command budget. This is a new hypothesis, not an approved ruleset or a copy of another game's mechanics. | Paper-test clarity, counterplay, economic snowballing, meaningful attack/build trade-offs, route alternatives, mirrored-seat fairness, and voluntary rematch intent before writing production gameplay code. |

## Open decisions

The following are intentionally unresolved. Each needs a written proposal, alternatives, trade-offs, and a test before it becomes a rule.

| Topic | Questions that must be answered |
|---|---|
| Core loop | What does a player repeatedly observe, decide, commit, resolve, and learn? What makes the next decision interesting? |
| Control model | Are players primarily contesting regions, routes, or access to objectives? Which model creates clear, varied, recoverable decisions? |
| Order model | Should actions resolve sequentially, through simultaneous commitment/reveal, or in real time? Which model best supports the chosen control model? |
| Match format | How many players? What is the target match duration? Is the game synchronous, asynchronous, or mixed? |
| Map and topology | What is the map's underlying graph or spatial model? How do terrain, chokepoints, distance, and routes affect play? |
| Player actions | What can a player do, how often, and at what opportunity cost? |
| Economy | Which resources exist, how are they acquired and spent, and how do scarcity and trade-offs work? |
| Conflict | How are contested spaces and player confrontations resolved? What are the available forms of counterplay? |
| Victory | What ends a match, how is progress communicated, and how are ties or stalemates resolved? |
| Comeback and snowballing | How can a trailing player make a meaningful strategic return without making early success irrelevant? |
| Information | What is visible, hidden, delayed, or inferable? What information must the interface communicate? |
| Modes | Which modes alter the strategic problem rather than merely changing the map or match timer? |
| Progression | What, if anything, persists between matches? How is competitive integrity protected? |
| Multiplayer architecture | What state must be server-authoritative? How are simultaneous actions, disconnections, and reconnections handled? |

## Decision record template

Copy this section for a new decision.

### D-XXX — [Short decision title]

- **Date opened:**
- **Status:** Hypothesis / Working direction / Established / Deferred / Rejected
- **Problem:**
- **Decision scope:**
- **Options considered:**
- **Chosen direction:**
- **Why this direction:**
- **Evidence and source links:**
- **Assumptions and uncertainty:**
- **Gameplay and technical consequences:**
- **Risks and counterarguments:**
- **Validation plan:**
- **Acceptance criteria:**
- **Date/status changed:**

## Change history

| Date | Change |
|---|---|
| 12 Nov 2026 | Initial decision record created from the current README, identity brief, and master research dossier. |
| 13 Nov 2026 | Updated the product-format label to leave timing open; clarified the historical status of legacy concepts; added D-008 to separate control-model research from order timing, economy, and information experiments. |
| 13 Nov 2026 | Added three mechanically distinct Stage 1 paper packets and a separate deterministic engine; ten adversarial scenario dry-runs pass. No control model advances and no human playtest result is claimed. |
| 13 Nov 2026 | Versioned the Stage 1 candidate set as v0.2.0: Objective Access now uses at most two unweighted graph edges per action; v0.1 packets remain historical. No control model advances and no human playtest result is claimed. |
| 13 Nov 2026 | Opened D-009: the next gameplay hypothesis is a 1v1 territorial command game with expansion, economy, fortification, and distinct attack patterns. Stage 1 static control experiments remain archived research, not final-game candidates. |
