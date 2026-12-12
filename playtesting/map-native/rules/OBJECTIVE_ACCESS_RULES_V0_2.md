# Objective Access — Stage 1 Rules Packet v0.2

**Status:** Experimental hypothesis; not approved final VORAVA rules  
**Ruleset version:** 0.2.0  
**Map:** The Long Wind Greybox v0.1  
**Players:** 2  
**Match length:** 12 rounds  
**Purpose:** Test whether temporary access and presence at public objectives creates meaningful timing and rotation decisions without permanent territorial ownership.

> Version 0.2 supersedes the v0.1 objective-access movement rule. The v0.1 packet treated abstract map edge weights as movement costs; this version uses a two-edge unweighted graph-hop limit instead. No human sessions were conducted under v0.1.

## 1. Strategic question

Can players create competitive pressure by reaching, contesting, and rotating between public objectives, while routes determine access and the center-versus-flank geography matters?

## 2. Board and initial state

Use the exact 11-node, 18-edge graph in The Long Wind Greybox v0.1.

- The three objective nodes are North Windline, Open Measure, and South Windline.
- Each player begins with two survey teams at their own immutable start node.
- Nodes and edges are not owned, claimed, blocked, or scored in themselves.
- All team positions and objective occupancy are public.
- Both players may occupy the same node or traverse the same edge. There is no collision, capture, blocking, or combat.

## 3. State

Store the current node of each of the four survey teams. No persistent influence or ownership state exists.

An objective is:
- West-accessed if at least one West team occupies it and no East team occupies it;
- East-accessed if at least one East team occupies it and no West team occupies it;
- contested if both players have at least one team on it;
- unoccupied if neither player has a team there.

A player having two teams on one objective still controls only that one objective for scoring.

## 4. Legal action

On each turn, the acting player chooses one of their two survey teams and moves it along a simple connected path of **at most two graph edges** to a destination node. Every consecutive pair of nodes must share an edge in the frozen graph. A path cannot repeat a node. The destination may be the team's current node, which is a hold action.

All map edges are traversable. Movement uses **unweighted topological steps only**: each traversed edge counts as one step, and the graph's abstract edge weights are deliberately ignored. The weights are map-analysis metadata, not movement costs, movement points, or seconds.

Each of the three public objectives is two graph edges from either start, so all three are reachable in one action from either seat. In this frozen graph, every objective is also within two graph edges of every other objective. A team already on any objective can therefore reach either other objective in one action. This makes starting access symmetric, but it also means v0.2 tests objective presence and rotation more than meaningful route denial or travel-time pressure. Treat that as an explicit design risk to measure, not as evidence that the route topology is strategically rich. Cross-links still define the available paths, but no path is blocked or scored. A player may move either team each turn but cannot move both teams in one action.

## 5. Turn and resolution order

- A match contains 12 rounds.
- Each round, West and East each take one action.
- The first player is fixed for that match. The session schedule rotates the first player across matched sessions and seat swaps.
- The acting player selects one team and a legal destination, then updates that team's position immediately.
- The opponent then takes their action with the updated public state.
- After both actions, award the round's objective-access score.

A player may hold a team in place. A hold counts as the player's action. No action can traverse more than two graph edges.

## 6. Scoring

There are three public objectives. Each objective accessed by exactly one player at round end awards that player **12 score units**. If both players occupy the same objective, it is contested and awards zero. Unoccupied objectives award zero.

- Maximum per player per round: 36.
- Maximum across 12 rounds: 432.
- Score is victory progress only. It cannot be spent and creates no additional actions or resources.
- No points are awarded for occupying non-objective nodes.
- The same objective can score again in later rounds only if it remains exclusively accessed at that later round end.

## 7. Terminal condition

The match always completes 12 rounds. The player with the higher cumulative score wins. Equal scores produce a draw. There is no early victory, overtime, or tiebreaker.

## 8. Worked example

West moves one survey team from West Start to Open Measure through West Approach, using two graph edges in one action. East can answer on its turn by moving a team to Open Measure through East Approach; the objective is then contested and scores neither player at round end. East could instead move a team to either flank objective in the same number of graph steps. West may use its second team to threaten a different objective rather than stacking both teams in the center.

This packet tests temporary team positioning and exclusive objective presence, not weighted travel time. The center has no one-action reach advantage under this rules model.

## 9. Adversarial scenarios

Run all ten scenarios from the [Stage 1 dry-run](../STAGE1_DRY_RUN_AND_RULES_READINESS.md), with special attention to:

- Central rush: does the center attract over-concentration even though all three objectives have equal initial edge-count access?
- Split flank: can the second team create credible pressure on an outer approach?
- Over-concentration: does stacking both teams on one objective waste an action?
- Late rotation: can a team leave a losing objective and reach another in time?
- Trailing player: can the player change objectives rather than remain locked out?
- Seat swap: do both starts have identical topological edge-count access?
- Rules prediction: can both players predict contested objective scoring without facilitator interpretation?

## 10. Limits and falsification signals

This packet does not include movement blocking, combat, capture, permanent control, economy, terrain effects, hidden information, AI, or multiplayer networking. It does not claim objective access is fun or balanced.

Reject or revise this hypothesis if the center is automatically dominant despite equal initial edge-count access, if players simply mirror each other's first move, if the two-team system creates confusing occupancy, or if a two-edge action makes objective occupancy too static or too easy to rotate.
