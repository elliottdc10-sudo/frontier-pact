# Stage 1 Rules Packet Crosswalk v0.2

**Status:** Comparison aid for the v0.2 packet set; no model approved.  
**Ruleset version:** 0.2.0

## Shared contract

| Variable | Shared setting |
|---|---|
| Map | The Long Wind Greybox v0.1 |
| Players | 2 |
| Duration | 12 rounds |
| Action cadence | One action per player per round |
| Order protocol | Alternating sequential actions; first player rotated across matched sessions |
| Information | Full and public |
| Economy | None; score is not spendable |
| Randomness | None |
| Hidden information | None |
| Faction powers | None |
| Maximum score | 36 per round; 432 total |
| Terminal | Higher score after round 12; tie is a draw |

All Long Wind edge weights are topology-analysis metadata, not gameplay costs. Region Control uses graph adjacency only, Route Control treats each eligible edge equally, and Objective Access counts unweighted graph edges.

## What differs

| Model | Controlled state | Action | Legal frontier | What scores |
|---|---|---|---|---|
| Region control | Influence counts on 9 non-start nodes | Add one marker to a region | Adjacent to a currently controlled region, or reinforce a region where you already have influence | 4 per exclusively controlled region |
| Route control | Influence counts on 18 graph edges | Add one marker to a route | Edge incident to the player's connected active route network | 2 per exclusively controlled, start-connected route |
| Objective access | Position of 2 mobile teams per player | Move one team along a path of at most 2 graph edges | Any traversable path with at most 2 edges | 12 per exclusively occupied public objective |

## Why these are mechanically distinct

- **Region control** changes persistent node influence and allows a player to expand a territorial frontier. Control is determined by local influence majority; regional score does not require a continuous owned network.
- **Route control** changes persistent edge influence, but a route only contributes to score when it is connected to the player's start through a continuous chain of controlled edges. A contested bridge can disconnect multiple downstream routes at once.
- **Objective access** changes only the positions of mobile teams. No node or edge becomes owned; access can be gained, contested, abandoned, and regained through movement. All three objectives are two graph edges from either start. Starting access is symmetric, and map edge weights are not movement costs in this packet.

The three models therefore differ in state representation, legal action, counterplay, persistence, and scoring interpretation. They are not just different labels on the same marker-placement game.

## Shared scoring normalization

All models award at most 36 score units per round:

- 9 eligible regions × 4 = 36.
- 18 eligible routes × 2 = 36.
- 3 objectives × 12 = 36.

This equalizes the maximum score scale, not strategic value or balance. A model may still have more frequent scoring opportunities, stronger centrality effects, or a larger lead-swing potential.

## Mandatory review before any human session

1. Two independent reviewers must be able to execute each packet without inventing a rule.
2. The same facilitator must be able to run S1–S10 on all three packets.
3. Every action and score must be independently predictable from the public state.
4. No unresolved edge case may be silently decided during a session.
5. The packet set must be versioned and frozen before matched sessions begin.

A human comparison should measure comprehension, meaningful choice, perceived agency, explainable outcomes, fairness, and rematch intent separately. A higher win rate or larger score is not evidence of greater fun.
