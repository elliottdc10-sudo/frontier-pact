# VORAVA — Agent and Contributor Instructions

These instructions apply to every coding assistant and contributor working in this repository.

## Project identity and current state

- **Current preferred game identity:** VORAVA. Vorava is the planet and VORAVA is the game title.
- **Product direction:** an original browser-based, competitive real-time strategy game.
- **Current implementation:** `index.html` is a compact, self-contained prototype. Inspect it before proposing a framework migration or broad refactor.
- **Visual source of truth:** [VORAVA Theme Bible](docs/VORAVA_THEME_BIBLE.md) and [CSS tokens](design/vorava-theme.css).
- **World and naming source of truth:** [VORAVA World Identity](docs/VORAVA_WORLD_IDENTITY.md).
- **Research source of truth:** [Research Archive](research/README.md), [Master Game Design Dossier](research/MASTER_GAME_DESIGN_DOSSIER.md), and [Engineering Research](research/ENGINEERING_RESEARCH.md).
- **Engineering sequence:** [Build Roadmap](docs/BUILD_ROADMAP.md). Follow its phase gates; do not jump straight to reinforcement learning, a production multiplayer stack, or a new rendering engine.
- **Mode and theme candidates:** [Game Modes and Theme Research](research/GAME_MODES_AND_THEME_RESEARCH.md) and [Mode Portfolio Candidates](docs/MODE_PORTFOLIO_CANDIDATES.md). Treat these as research, not approved rules. Keep ROOST, TOLL, Frontier Pact, and FRACTURE as separate core-loop experiments until a design decision explicitly selects one.
- **Decision status:** see [Gameplay Decision Log](docs/GAMEPLAY_DECISION_LOG.md). Exact core gameplay is not locked.

## Non-negotiable design discipline

1. Do not silently merge ROOST, TOLL, FRACTURE, Frontier Pact, or NYX-04 into one ruleset. They are distinct concept stages or studies unless an explicit decision record says otherwise.
2. Distinguish established facts, sourced research, design interpretations, hypotheses, prototypes, and validated results.
3. Do not describe a mechanic as scientifically proven to be fun. Research can motivate a hypothesis; controlled playtesting and observed player behavior must validate it.
4. Do not invent missing rules, research citations, player data, test results, or implementation status. Mark unknowns as `TBD`.
5. Preserve VORAVA's established spelling and working identity. Do not revert to earlier names without an explicit naming decision.
6. Keep gameplay clarity, counterplay, competitive fairness, meaningful choices, and healthy player retention central to design reviews.

## How to work

Before changing code:
- Read this file and the relevant README, design, research, and gameplay documents.
- Inspect the current implementation; do not assume that a written proposal is already implemented.
- State the goal, relevant files, likely risks, and verification steps.
- Prefer a narrow, reversible change over an unrequested rewrite.

While changing code:
- Preserve working behavior unless the task explicitly changes it.
- Avoid adding dependencies, frameworks, build systems, services, or external APIs without explaining the need and updating the architecture decision record.
- Keep secrets, API keys, credentials, and private player data out of the repository, logs, screenshots, and prompts.
- Treat browser input and client state as untrusted. Any future competitive multiplayer authority, validation, and anti-cheat logic must be designed explicitly rather than assumed to be secure because the UI checks a condition.
- Use the shared design tokens where practical. Avoid creating a competing visual system.
- Do not use production deployments as a substitute for local or preview verification.

Before declaring work complete:
- Run `python scripts/validate_repo.py` when available.
- Run `node scripts/verify_legacy_prototype.js` when present; run `node scripts/verify_legacy_browser.js` when a Chrome/Chromium binary is available.
- Run relevant tests and report exactly which checks passed or were not run.
- Manually verify the changed interaction in the target viewport(s) when UI behavior changes.
- Check loading, empty, error, disabled, and edge states where applicable.
- Update the relevant documentation and decision record when behavior, architecture, or a design commitment changes.
- Summarize changed files, evidence, risks, and remaining work.

## Gameplay specification standard

A gameplay rule is not implementation-ready until its specification defines:
- actors and game state;
- legal actions and preconditions;
- costs, timing, and resolution order;
- outcomes and state changes;
- counterplay and failure cases;
- edge cases and simultaneous actions;
- visibility and information available to each player;
- fairness implications and testable acceptance criteria.

Use [Gameplay Specification](docs/GAMEPLAY_SPEC.md). Unresolved rules remain `TBD`; do not fill gaps with assumptions.

## Research standard

For each important research-backed design claim, record:
- the precise claim;
- a traceable source and publication date;
- evidence type and limitations;
- the design implication;
- what the source does **not** establish;
- the playtest or analysis needed to validate the translation.

Use [Evidence Ledger](research/EVIDENCE_LEDGER.md). Project evidence labels are internal bookkeeping, not a substitute for expert review or formal scientific appraisal.

## Repository workflow

- Work on a feature or maintenance branch; do not push directly to `main` unless the user explicitly directs it.
- Open a pull request with a concise summary, test evidence, and known risks.
- Keep commits focused and descriptive.
- Do not merge a pull request or change production deployment settings unless explicitly authorized.
- The existing Vercel Git integration may deploy changes merged to its production branch. Treat every change to `main` as potentially production-affecting.

## Current known limitations

- The exact core loop, win conditions, resource model, map rules, and final mechanic mix remain open.
- A successful static deployment does not prove that multiplayer, matchmaking, persistence, or server-authoritative competition exists.
- Brand identity is a working creative direction, not trademark or domain clearance.
- Research and prototype ideas require current verification and player testing before product decisions.
