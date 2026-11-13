# Region Control — Stage 1 Rules Packet v0.2

**Status:** Experimental hypothesis; not approved final VORAVA rules  
**Ruleset version:** 0.2.0  
**Map:** The Long Wind Greybox v0.1  
**Players:** 2  
**Match length:** 12 rounds  
**Purpose:** Test whether persistent control of named places creates meaningful strategic expansion, concentration, and counterplay.

> Version 0.2 re-issues this candidate in the matched Stage 1 v0.2 comparison set. Its control mechanics are unchanged from v0.1; the objective-access movement rule is versioned separately so the candidate set has one explicit contract.

## 1. Strategic question

Does contesting regions create interesting decisions because of their position, adjacency, and access to alternative approaches, without passive income or compounding power?

## 2. Board and initial state

Use the exact 11-node, 18-edge graph in The Long Wind Greybox v0.1. Abstract edge weights are map-analysis metadata only; they do not affect region adjacency, action legality, or scoring.

- The two start nodes are immutable anchors and are not contestable or scored.
- The remaining nine nodes are eligible regions.
- Each player begins with one influence marker on their own start node.
- All other region influence counts begin at zero.
- The three nodes labeled North Windline, Open Measure, and South Windline are ordinary regions in this model. Their labels provide orientation only; they have no special score or effect.
- All node influence counts and ownership states are public.

## 3. State

For every eligible region, store two non-negative integer influence counts: West and East. Start anchors remain permanently assigned to their starting player.

Region control is recalculated immediately after each action:

- West controls the region if West influence is greater than East influence.
- East controls the region if East influence is greater than West influence.
- If both counts are equal and greater than zero, the region is contested and scores for neither player.
- If both counts are zero, the region is neutral and scores for neither player.

Influence markers are never removed, transferred, or converted. There is no passive effect from controlling a region.

## 4. Legal action

On each turn, the acting player must place exactly one influence marker on one eligible region.

The target is legal if either:
1. it is adjacent by a map edge to at least one node currently controlled by the acting player, including that player's immutable start anchor; or
2. the acting player already has at least one influence marker on that region.

The player may target a neutral region, an opponent-controlled region, a contested region, or a region they already control. This permits expansion, attack, and reinforcement with the same simple action.

A player may not place influence on either start anchor. There are no costs, action points, resource checks, range modifiers, or special objective rules.

## 5. Turn and resolution order

- A match contains 12 rounds.
- Each round, West and East each take one action.
- The first player is fixed for that match. The session schedule rotates the first player across matched sessions and seat swaps.
- The acting player selects a legal region and adds one influence marker.
- Region control is recalculated immediately.
- The opponent then takes their action with the updated public state.
- After both actions, award the round's control score.

If a player has no legal target, they pass. A pass counts as their action. The immutable start anchor should normally leave at least one legal adjacent target.

## 6. Scoring

There are nine eligible regions. Each region controlled by exactly one player at round end awards that player **4 score units**. Contested and neutral regions award zero.

- Maximum per player per round: 36.
- Maximum across 12 rounds: 432.
- Score is victory progress only. It cannot be spent and creates no additional actions or resources.
- Start anchors do not score.
- The same region can score again in later rounds only if it remains controlled at that later round end.

## 7. Terminal condition

The match always completes 12 rounds. The player with the higher cumulative score wins. Equal scores produce a draw. There is no early victory, overtime, or tiebreaker.

## 8. Worked example

West controls its start anchor and places one influence on West Approach. West controls that region because its count is 1–0. East can then place one influence on Open Measure if it is adjacent to East Approach only after East has expanded to that approach, or can first claim East Approach from its start. If West later expands into Open Measure, East may contest it from an adjacent controlled region. A 1–1 tie makes Open Measure contested and removes its score until one player gains a strict majority.

This example illustrates the legal frontier rule: a player cannot place influence deep behind an opponent's controlled frontier merely because the target is strategically valuable.

## 9. Adversarial scenarios

Run all ten scenarios from the [Stage 1 dry-run](../STAGE1_DRY_RUN_AND_RULES_READINESS.md), with special attention to:

- Central rush: can the center be contested without making both flanks irrelevant?
- Split flank: can a player build two credible fronts without receiving free expansion?
- Over-concentration: does reinforcing one region create a clear opportunity elsewhere?
- Route denial: does region control make route denial irrelevant or too indirect?
- Late rotation: can a player change approach after losing a region?
- Trailing player: can the player still make useful legal actions from the start anchor?
- Seat swap: do mirrored openings produce equivalent choices?

## 10. Limits and falsification signals

This packet does not include movement, units, combat, economy, terrain effects, hidden information, AI, or multiplayer networking. It does not claim that region control is fun or balanced.

Reject or revise this hypothesis if the center is automatically dominant, if players mostly reinforce a safe lead, if a trailing player runs out of meaningful frontier choices, or if the graph's adjacency structure matters less than simply counting influence markers.
