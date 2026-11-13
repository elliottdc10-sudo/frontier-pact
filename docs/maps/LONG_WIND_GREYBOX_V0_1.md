# The Long Wind — Strategic Topology Greybox v0.1

**Status:** Hypothesis for map-structure testing only  
**Date:** 13 November 2026  
**Ruleset:** None. No movement, ownership, economy, scoring, combat, or victory rules are defined here.

## Purpose

Translate the authored Long Wind brief into a small, inspectable strategic graph so its claims can be tested before art production or final gameplay rules. This is a map-engineering artifact, not a decision to adopt the legacy hex rules or any ROOST/TOLL mechanic.

## Candidate structure

- Two horizontally mirrored 1v1 start slots.
- Three broad approach bands: north, central, and south.
- A shorter central route to the Open Measure.
- Two longer flank approaches, each with a candidate contest landmark.
- Lateral cross-links that allow route changes instead of forcing three isolated lanes.
- Normalized coordinates and abstract positive edge weights.
- Immutable IDs and explicit mirror relationships.

## Current measured structure

The v0.1 graph contains 11 strategic nodes and 18 route edges. It has three candidate contest points. The shortest-path comparison is generated from the graph data and checked in automated tests. In this version, the Open Measure is 1.90 abstract route units from either start, while each flank candidate is 2.15 units away, a 0.25-unit central distance advantage.

The route weights are abstract topology units. They are not seconds, movement points, unit costs, or an approved balance target. The central-versus-flank distance difference is a hypothesis to inspect, not proof that the center is correctly valued.

## Automated checks

- Unique node and edge IDs.
- Normalized coordinates.
- Reciprocal horizontal node mirrors.
- Matching mirrored edge weights.
- Valid edge endpoints and positive weights.
- Connected graph.
- Exactly two reciprocal mirrored start slots.
- Central and two flank contest candidates.
- Equal shortest-path access to mirrored objectives from mirrored starts.

## Deliberately excluded

The greybox does not specify objective rewards, capture, units, resources, action budgets, real-time or simultaneous timing, visibility, combat, AI, or victory. These are unresolved in the gameplay decision log. It also does not claim that graph symmetry proves fairness: human playtests and rule-aware simulations are still required.

## Review questions

1. Does the center look important without making the flanks feel like a trap?
2. Are lateral links readable and useful, or do they collapse the three approach bands into one open network?
3. Is the central route advantage large enough to create a timing choice but small enough to preserve alternatives?
4. Do the candidate landmarks create natural orientation without excessive labels?
5. Does the same graph remain legible at desktop and mobile match zoom?

## Next evidence gate

Before adding terrain art, compare this topology with a structurally different authored map. Then test the graph under at least two genuinely different candidate action/timing models once those models have written rules and measurable acceptance criteria.
