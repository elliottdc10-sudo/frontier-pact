# Prototype lab source and run instructions

This directory contains the executable, deterministic screening harnesses for the TOLL paper model and the rebuilt ROOST flock baseline. They are research tools, not production gameplay or substitutes for human playtests.

## Requirements

- Python 3.9 or newer.
- Python standard library only; no package installation is required.
- ROOST runs the full 75-cell sweep and can take about one minute on a laptop.

## Run and verify

From the repository root:

```bash
python -m unittest discover -s research/prototypes/tests -v
python research/prototypes/verify_results.py --results-dir research/results/prototype-labs
python research/prototypes/toll_paper_sim.py --out-dir research/results/prototype-labs/toll --seeds 40
python research/prototypes/roost_physics_lab.py --out-dir research/results/prototype-labs/roost
```

The fixed seed schedule and model parameters are defined in each script. Re-running either simulator overwrites only the generated files in its selected output directory. The verification script compares raw CSV trial counts and key aggregate measures against the committed JSON summaries.

## Source files

- `toll_paper_sim.py` — two separate TOLL interpretations, five deterministic bot archetypes, 25 pairings, and seeded 1v1 tournaments. This recovered simulator reproduces the 2,000-match results summarized in the dossier.
- `roost_physics_lab.py` — standard-library flock simulation with a 75-cell parameter screen, marker-overlap proxy, one-reveal policy comparisons, seeded full matches, movement-segment nest banking, conservation ledgers, and deterministic replay hashes. Its header and detailed report identify it as a reconstructed baseline.
- `verify_results.py` — consistency checks for committed raw records and aggregate JSON.
- `tests/test_prototype_labs.py` — eight regression and invariant tests.

## Evidence boundary

All output is automated simulation. None of it measures player comprehension, first-action time, movement prediction, loss attribution, spectator understanding, or rematch choice. ROOST's force law and token-placement policies are explicit, simplified assumptions; the simulator must not be read as a validated game implementation.

