# Prototype lab result files

All CSV files are UTF-8 with a header row. The raw records are deterministic for the committed seed schedules and simulator versions.

## TOLL (`toll/`)

- `toll_archetype_tournament.csv` — one row per match (2,000 total), including rules model, bot pairing, seed, score, spending, legal-target exhaustion, and dead-player proxy fields.
- `toll_archetype_tournament_summary.json` — model-level aggregates and strategy appearance win shares.
- `toll_console.log` — console summary from the same run.

## ROOST (`roost/`)

- `roost_parameter_cells.csv` — aggregate split, fragment, banking, and marker-overlap proxies for each of 75 cells.
- `roost_one_reveal_trials.csv` — 450 seeded one-reveal bot trials.
- `roost_marker_overlap.csv` — per-cell 24-marker concentrated and distributed layout overlap rates.
- `roost_full_match_ledgers.csv` — eight representative and 24 targeted-candidate match ledgers.
- `roost_lure_placement_trials.csv` — 45 paired centered-versus-ahead placements (90 rows).
- `roost_replay_checks.json` — five repeat-run SHA-256 comparisons.
- `roost_summary.json` — aggregate counts and the exact assumptions used.
- `roost_console.log` — console summary from the same run.

Run `research/prototypes/verify_results.py` to check key raw-file counts and aggregate values.

