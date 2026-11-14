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
- **Retired:** an experiment or workflow is no longer active; preserve its record, but do not continue developing it as a final-game candidate.

A status change must include a date, rationale, evidence, consequences, and the next validation step. Do not mark a decision as established merely because it appears in a research report.

## Current decisions and constraints

| ID | Topic | Current status | Decision or constraint | Validation / next step |
|---|---|---|---|---|
| D-001 | Product identity | Working direction | VORAVA is the preferred game title; Vorava is the planet. | Complete name, domain, platform, and trademark screening before public launch. |
| D-002 | Product format | Working direction | Build an original browser-based competitive strategy game. Whether matches are real-time, turn-based, or simultaneous is unresolved. | Compare order-timing models after the control model has been tested. |
| D-003 | World design | Working direction | Geography should shape routes, access, strategic opportunities, and visual identity. | Test map readability and whether terrain creates meaningful, legible decisions. |
| D-004 | Prototype status | Established constraint | `index.html` is a prototype and implementation reference, not proof that the final game loop is validated. | Audit each prototype mechanic against the formal spec and playtest evidence. |
| D-005 | Concept lineage | Established constraint | ROOST, TOLL, FRACTURE, and NYX-04 remain historical concepts or studies. **Frontier Pact is explicitly excluded from the final game in every respect:** no mechanics, rules, systems, themes, assets, lore, visuals, or design concepts carry forward. Its code and the repository slug are historical/technical artifacts only. | Preserve historical records. Do not reuse Frontier Pact content or treat its prototype as a source for final-game design. |
| D-006 | Research interpretation | Established constraint | Published research informs design hypotheses; it does not prove a specific proposed mechanic will be fun or commercially successful. | Record source-level claims and validate design translations with players. |
| D-007 | Competitive experience | Working direction | Players should feel meaningful rivalry and a strong reason to improve after a loss, without relying on humiliation, opaque outcomes, or artificial frustration. | Measure perceived agency, fairness, rematch intent, and whether players can explain what they would change. |
| D-008 | Stage 1 control-model comparison | Retired | The region-control, route-control, and objective-access experiments are preserved as research artifacts only. The first player reaction was that the rules were difficult to understand and the gameplay was not fun. This is one qualitative response, not a population-level conclusion; it is nevertheless enough to stop treating these exact implementations as final-game candidates. | Do not polish or expand these experiments as the product core. Any new map-native game must begin from a different action loop and pass comprehension and rematch tests. |

| D-009 | Frontier Pact exclusion | Established constraint | Frontier Pact has zero carryover into the final game. This applies to all mechanics, systems, rules, themes, assets, lore, visuals, and design concepts. Its old page and code remain only as frozen historical material in the repository; the repository slug is not product branding. | Keep it out of all future gameplay, creative, and product-direction decisions. |
| D-010 | Competitive gameplay priority | Working direction | Build toward a skill-based 1v1 strategy competition where players read the world, make consequential commitments, anticipate opponents, and execute counterplay across authored geography. Prioritize clarity, multiple viable strategies, fair starts, readable outcomes, and player agency. The previous shared-object relay priority is superseded. | Test the living-world territorial direction as its own loop. Keep earlier relay, formation, and route-contract concepts as historical alternatives unless new evidence justifies revisiting them. |
| D-011 | Living-world territorial core | Working direction | VORAVA's current core vision is a competitive strategy game on a continuous, zoomable planetary map. Players expand across land, contest geographically distinct resources, attack and defend holdings, build fortifications and infrastructure, earn rewards through strategic play, and adapt to forecastable natural events. The map is the primary game board and should reveal progressively richer, consistent detail from planetary view to local terrain. | Prototype a small mirrored 1v1 land-and-contest loop first. Add resource networks and one defensive investment after the baseline works; add natural events only after the baseline remains fair. Test zoom hierarchy separately for readability and interaction. Exact rules remain open. |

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
| 13 Nov 2026 | Retired the three Stage 1 control-model implementations as final-game candidates after the first direct player reaction: hard to understand and not fun. Added an explicit no-carryover rule for Frontier Pact. Opened a competitive gameplay redesign focused on direct opponent interaction and a 1v1 skill ceiling. |
| 13 Nov 2026 | Added D-011 and the living-world territorial core vision: continuous Google-Maps-style zoom, land and resource competition, attacks and defense, fortification, rewards, and forecastable environmental events. Superseded the earlier relay-first recommendation. This is a working direction, not an approved ruleset. |
