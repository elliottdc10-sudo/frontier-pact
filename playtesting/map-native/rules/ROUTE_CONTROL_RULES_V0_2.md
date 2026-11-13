# Route Control — Stage 1 Rules Packet v0.2

**Status:** Experimental hypothesis; not approved final VORAVA rules  
**Ruleset version:** 0.2.0  
**Map:** The Long Wind Greybox v0.1  
**Players:** 2  
**Match length:** 12 rounds  
**Purpose:** Test whether controlling connected routes creates meaningful network decisions, route redundancy, and counterplay.

> Version 0.2 re-issues this candidate in the matched Stage 1 v0.2 comparison set. Its control mechanics are unchanged from v0.1; the objective-access movement rule is versioned separately so the candidate set has one explicit contract.

## 1. Strategic question

Does contesting the connections between places create more interesting decisions than controlling the places themselves? Can a player lose a key route and still preserve or rebuild useful access?

## 2. Board and initial state

Use the exact 11-node, 18-edge graph in The Long Wind Greybox v0.1. Abstract edge weights do not change route eligibility, influence, or scoring; all routes are treated as unweighted edges in this control model.

- The two start nodes are immutable network roots and are not contestable or scored.
- All 18 undirected edges are eligible routes.
- Each route begins with zero West and zero East route-influence markers.
- Each player's connected route network initially contains only their own start node.
- All route influence counts, route ownership, and connected-network reachability are public.
- Nodes are anchors and orientation points. They are not independently owned or scored in this model.

## 3. State

For every edge, store two non-negative integer route-influence counts: West and East.

An edge is controlled by West if West influence is greater than East influence, and by East if East influence is greater than West influence. Equal positive counts mean the edge is contested. Two zero counts mean neutral.

A player's **active route network** is recalculated after every action by starting at that player's immutable start node and traversing only edges currently controlled by that player. An edge contributes to scoring only if it is reached from the start through this connected network. A route with a strict influence majority but disconnected from the player's start is dormant and scores zero until it reconnects.

## 4. Legal action

On each turn, the acting player places exactly one route-influence marker on one edge that has at least one endpoint in the player's current active route network.

This permits:
- extending the network through a neutral edge;
- challenging an opponent-controlled edge that touches the player's active network;
- reinforcing a route already controlled by the player;
- contesting a route that currently disconnects part of the player's network.

A player cannot place a marker on a remote edge that is not incident to their active network. The player's start node is always in that network, so at least its incident edges remain legal.

## 5. Turn and resolution order

- A match contains 12 rounds.
- Each round, West and East each take one action.
- The first player is fixed for that match. The session schedule rotates the first player across matched sessions and seat swaps.
- The acting player adds one marker to a legal edge.
- Edge control is recalculated immediately.
- The acting player's and opponent's active route networks are recalculated from their start anchors.
- The opponent then takes their action with the updated public state.
- After both actions, award the round's route-control score.

If a player has no legal edge, they pass. A pass counts as their action. The start anchor should normally leave at least one incident edge available.

## 6. Scoring

There are 18 eligible routes. Each route controlled by exactly one player **and connected to that player's start through the active route network** awards that player **2 score units** at round end. Contested, neutral, and disconnected routes award zero.

- Maximum per player per round: 36.
- Maximum across 12 rounds: 432.
- Score is victory progress only. It cannot be spent and creates no additional actions or resources.
- Nodes and objectives do not score separately.
- The same route can score again in later rounds only if it remains actively connected and controlled at that later round end.

## 7. Terminal condition

The match always completes 12 rounds. The player with the higher cumulative score wins. Equal scores produce a draw. There is no early victory, overtime, or tiebreaker.

## 8. Worked example

West controls its start node and places one marker on West Start–West Approach. That edge becomes West-controlled and active, so West Approach becomes reachable. West may then extend to the next route on a later turn. If East adds one marker to the same edge, the edge becomes contested; it is removed from both active networks. Any West-controlled routes beyond that edge become dormant and stop scoring, but their markers remain. West can challenge the contested edge again from the still-reachable start side or seek an alternate route.

This makes route redundancy and the cost of losing a connection central to the model.

## 9. Adversarial scenarios

Run all ten scenarios from the [Stage 1 dry-run](../STAGE1_DRY_RUN_AND_RULES_READINESS.md), with special attention to:

- Central rush: does the center route become mandatory?
- Split flank: can a player create two connected approaches?
- Route denial: can one contested edge remove too much access?
- Late rotation: can a player bypass a lost crossing through a cross-link?
- Trailing player: can a player re-enter through an alternative route from the start?
- Seat swap: are route access and centrality equivalent from both starts?
- Mirror response: do both players contest the same route until the match stalls?

## 10. Limits and falsification signals

This packet does not include movement, units, combat, economy, terrain effects, hidden information, AI, or multiplayer networking. It does not claim route control is fun or balanced.

Reject or revise this hypothesis if one edge is mandatory, if a single cut removes nearly every useful action, if dormant route claims create confusing score swings, or if the optimal play is always to reinforce the shortest route instead of preserving alternatives.
