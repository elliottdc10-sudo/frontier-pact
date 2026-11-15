# ROOST physics lab: reconstructed baseline

**Run date:** 14 November 2026  
**Evidence status:** deterministic software screen; not human prediction testing or a production renderer.  
**Lab version:** `reconstructed-baseline-1`.

## Provenance

The earlier repository archive stored a base64 ZIP fragment that decodes to 7,500 bytes and has no ZIP directory/footer. It contains the full TOLL script but ends partway through a ROOST file; the referenced ChatGPT thread had no attachment payload, and its cited `/mnt/data/vorava_lab/VORAVA_P0_LABS_BUNDLE.zip` path was unavailable. The original ROOST source and raw records therefore could not be independently rerun.

This report describes a new, explicitly labeled reconstruction from the design dossier's parameter ranges. Its numbers supersede the unverified 13 November ROOST figures. It must not be cited as a reproduction of that missing run.

## Model and method

The lab is a pure-Python, deterministic flock approximation. It uses 48 boids in a 400 × 240 bounded arena, a 0.1-second step, 60 steps per six-second reveal, a 34-unit neighborhood radius, a 105-unit Gaussian token influence radius, separation weight 1.25, alignment weight 0.45, Lure acceleration 7, nests at (20, 120) and (380, 120) with an 18-unit capture radius, two attrition removals per round, a 12-round cap, and a 20-boid win threshold.

The 75 cells cross five cohesion values (1.80, 1.45, 1.10, 0.85, 0.60), three Scare strengths (5, 8, 11), and five stack exponents (0.78–0.86). Each cell received six seeded split/stability reveals. A preliminary candidate requires a split in at least five of six seeds and no more than two connected flock fragments on average. Candidate status is a coarse dynamics screen only.

The token field uses a Gaussian falloff; colocated token strength is scaled by `count ** stack_exponent`. The split screen places opposing Lures and a central Scare. The policy comparison puts one side's three Lures on one point and spreads the other side's Lures across a vertical line. Full matches repeat those fixed positions. These are baseline policies, not trained or adversarial players.

## Results

| Measure | Result |
|---|---:|
| Parameter cells | 75 |
| Preliminary split/stability cells | 75/75 |
| Cells passing the concentrated-marker readability proxy | 0/75 |
| Mean 24-token hotspot marker overlap | 61.88% (range 47.19–76.36%) |
| Distributed-layout marker overlap | 0% mean |
| One-reveal policy trials | 450 |
| One-reveal trials with any nest banking | 0/450 |
| Representative full matches banking any boids | 0/8 |
| Representative full matches reaching 20 banked | 0/8 |
| Representative ledgers conserving 48 boids | 8/8 |
| Targeted candidate matches with any bank | 0/24 |
| Targeted candidate ledgers conserving 48 boids | 24/24 |
| Deterministic replay checks | 5/5 identical hashes |
| Ahead-of-heading Lure wins | 45/45 paired trials |
| Mean ahead-minus-centered centroid displacement | +39.06 world units |

The split/stability criterion accepted every cell, so this sweep did not narrow the physics settings. The stricter gameplay screen failed: none banked a boid. The concentrated 24-marker proxy also failed in every cell; distributed placement did not overlap at the chosen 22-unit marker threshold. The Lure comparison is a counterplay warning only: the test has no opposing active placement.

## Decision

**No-go for human PvP on this baseline.** Flock splits are possible without measured fragmentation across the tested band, but the objective loop does not score in the one-reveal or full-match scenarios. The next prototype needs an explicit, validated objective-delivery policy and active counter-Lure/Scare counterplay before human prediction tests. The 24-marker hotspot test calls for a readable rendering/placement policy at actual UI zooms.

## Files and reproduction

Run `python research/prototypes/roost_physics_lab.py --out-dir research/results/prototype-labs/roost` from the repository root. The run writes all 75 cell aggregates, 450 one-reveal trials, 32 full-match ledgers, 90 Lure-placement trials, five replay checks, a summary JSON, and a console log. The movement-segment nest check prevents a boid from being missed when it crosses the capture radius between step endpoints. Tests also cover empty-neighborhood force handling and match conservation.

The simulation is an engineering proxy. It does not establish human readability, prediction accuracy, strategic balance, fun, or production suitability.

