# VORAVA Gameplay Decision Log

This is the project record for decisions that affect the game's rules, architecture, identity, and player experience. It prevents proposals from quietly becoming requirements and makes reversals traceable.

**Last reviewed:** 12 November 2026  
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
| D-002 | Product format | Working direction | Build an original browser-based competitive real-time strategy game. | Test whether the chosen match length, input model, and strategic depth suit browser play. |
| D-003 | World design | Working direction | Geography should shape routes, access, strategic opportunities, and visual identity. | Test map readability and whether terrain creates meaningful, legible decisions. |
| D-004 | Prototype status | Established constraint | `index.html` is a prototype and implementation reference, not proof that the final game loop is validated. | Audit each prototype mechanic against the formal spec and playtest evidence. |
| D-005 | Concept lineage | Established constraint | ROOST, TOLL, FRACTURE, Frontier Pact, and NYX-04 are distinct stages or studies. They are not automatically one combined ruleset. | Compare them using shared evaluation criteria before selecting or combining mechanics. |
| D-006 | Research interpretation | Established constraint | Published research informs design hypotheses; it does not prove a specific proposed mechanic will be fun or commercially successful. | Record source-level claims and validate design translations with players. |
| D-007 | Competitive experience | Working direction | Players should feel meaningful rivalry and a strong reason to improve after a loss, without relying on humiliation, opaque outcomes, or artificial frustration. | Measure perceived agency, fairness, rematch intent, and whether players can explain what they would change. |

## Open decisions

The following are intentionally unresolved. Each needs a written proposal, alternatives, trade-offs, and a test before it becomes a rule.

| Topic | Questions that must be answered |
|---|---|
| Core loop | What does a player repeatedly observe, decide, commit, resolve, and learn? What makes the next decision interesting? |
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


### D-008 — Deterministic simulation-core boundary

- **Date opened:** 13 November 2026
- **Status:** Established engineering constraint; gameplay semantics remain open.
- **Problem:** The current prototype combines rules, browser lifecycle, rendering, and AI in one inline script, preventing reuse in a headless runner or authoritative server.
- **Decision scope:** Phase 1 architecture and compatibility behavior only.
- **Options considered:** Keep the monolith; duplicate rules for each runtime; extract one host-independent core with browser/server/CLI adapters.
- **Chosen direction:** Extract one deterministic TypeScript core and make browser, CLI, agents, and future server consumers use the same rules implementation.
- **Why this direction:** A single transition implementation reduces behavioral drift and makes replay, testing, and competitive validation possible.
- **Evidence and source links:** [Phase 0 Legacy Prototype Audit](LEGACY_PROTOTYPE_AUDIT.md); [Build Roadmap](BUILD_ROADMAP.md); [ADR 0001](ADR/0001-deterministic-core-boundary.md). The existing characterization suite passed in [Repository quality run #61](https://github.com/elliottdc10-sudo/frontier-pact/actions/runs/43444983633).
- **Assumptions and uncertainty:** TypeScript is the proposed implementation language; exact package layout and toolchain remain subject to repository inspection and a minimal build proof.
- **Gameplay and technical consequences:** Legacy Prototype v1 is the compatibility target during extraction. Browser APIs, rendering, wall-clock scheduling, persistence, and network transport stay outside the core.
- **Risks and counterarguments:** A strict compatibility port can preserve defects. Those defects must remain labeled and be changed only through separate, explicit rules/bug-fix decisions.
- **Validation plan:** Extract map/state helpers first; test invariants and compare every slice against existing characterization fixtures; keep the original browser prototype available until adapter parity is proven.
- **Acceptance criteria:** Core has no host dependencies; tests cover every extracted helper; existing Node and Chromium characterization suites remain green; no unapproved gameplay rules are added.
- **Date/status changed:** 13 November 2026 — established as the engineering boundary. The game rules themselves remain open.

## Change history

| Date | Change |
|---|---|
| 12 Nov 2026 | Initial decision record created from the current README, identity brief, and master research dossier. |
| 13 Nov 2026 | Added D-008 to establish the deterministic-core boundary and legacy compatibility contract. |
