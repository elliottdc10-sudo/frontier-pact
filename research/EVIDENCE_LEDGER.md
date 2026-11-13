# VORAVA Research Evidence Ledger

This ledger connects research claims to traceable sources and separates published evidence from design interpretation. It complements the [Research Archive](README.md) and [Master Game Design Dossier](MASTER_GAME_DESIGN_DOSSIER.md); it does not replace their bibliography or reproduce every source.

## Evidence handling rules

1. Record one precise, checkable claim per entry. Avoid broad statements such as “science says this is fun.”
2. Prefer the original paper, dataset, official documentation, or primary source over a summary.
3. Record the source's author, title, publication date, source URL/DOI, and the date it was last checked.
4. Separate what the source measured from what the project infers for VORAVA.
5. State the population, task, setting, and limitations when they affect whether the result transfers to this game.
6. Mark market, platform, and technology claims as time-sensitive and recheck before decisions.
7. Do not call a design hypothesis validated until the project's own tests support it.
8. Correct or supersede an entry when a source is retracted, a newer result changes the interpretation, or the source cannot be verified.

## Internal evidence labels

These labels are project bookkeeping, not a universal scientific grading system.

| Label | Meaning | Guardrail |
|---|---|---|
| E1 | High-relevance synthesis or strong direct evidence, such as a systematic review or a well-designed body of controlled research. | Still inspect population, methods, scope, and limitations. |
| E2 | Relevant peer-reviewed or primary research with a clear method. | One study rarely justifies a universal design rule. |
| E3 | Useful observational, case-study, or indirect evidence. | Treat causal claims cautiously. |
| E4 | Industry report, market observation, expert commentary, or developer postmortem. | Check provenance, incentives, sample, and date. |
| H | VORAVA design hypothesis or interpretation. | Not published evidence; must be tested in the game. |
| U | Unverified, incomplete, or provenance-uncertain claim. | Do not use as a decision foundation until checked. |

## Claim ledger

Add entries in this format. Keep the original source wording short and paraphrase accurately.

| ID | Precise claim | Source and date | Evidence label | What the source actually measured / says | VORAVA design implication | Limits / alternative explanation | Test needed | Status / last checked |
|---|---|---|---|---|---|---|---|---|
| R-XXX | [One narrow claim] | [Author, title, date, DOI or URL] | E1–E4 / H / U | [Method, sample, outcome] | [Specific design hypothesis] | [Scope and uncertainty] | [Experiment or analysis] | [Open / supported / contradicted; date] |

## Research source register

These are project archive documents, not individual primary studies. Use them to locate source material; cite the original source in a claim entry.

| Archive item | Purpose | Provenance note |
|---|---|---|
| [Master Game Design Dossier](MASTER_GAME_DESIGN_DOSSIER.md) | Consolidated project history, research synthesis, concept proposals, prototype audit, claims ledger, and bibliography. | A synthesis. Trace each claim to its listed original source before treating it as evidence. |
| [Original Game Design Deep Research](ORIGINAL_GAME_DESIGN_DEEP_RESEARCH.md) | Preserved original research report. | A research artifact, not a primary source in itself. |
| [Frontier Pact Research Blueprint](FRONTIER_PACT_RESEARCH_BLUEPRINT.md) | Preserved original strategy-game research blueprint. | Contains evidence and design proposals; keep these categories separate. |
| [VORAVA Theme Bible](../docs/VORAVA_THEME_BIBLE.md) | World, art direction, interface, and audio identity. | Creative direction, not empirical evidence. |
| [VORAVA World Identity](../docs/VORAVA_WORLD_IDENTITY.md) | Naming and world premise. | Working identity, not legal clearance. |

## Validation boundary

Research can support a mechanism worth testing. It cannot, by itself, establish that:
- a specific VORAVA rule is enjoyable;
- a competitive mode will retain players after losses;
- a map or resource system is balanced;
- a feature will increase virality, revenue, or market share;
- a particular implementation is secure or scalable.

Those claims require appropriately designed playtests, telemetry, technical tests, market validation, or specialist review. Record what would change the decision before running the experiment.
