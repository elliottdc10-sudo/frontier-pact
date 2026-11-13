# VORAVA Pre-Build 02 — Ruleset Readiness and Candidate Core Loops

**Status:** Comparative framework. No core loop is selected by this document.

## 1. A ruleset is a contract, not a pitch

Before coding a serious prototype, a person who did not write the design should be able to run a match from the rule document alone. The ruleset must define:
- seats, teams, player count and start conditions;
- canonical game state and each player's observable view;
- action catalogue and legality;
- costs, budgets, limits and cooldowns;
- timing, commitment and resolution order;
- conflict, collision and tie resolution;
- victory, defeat, draw and hard time limit;
- surrender, timeout, inactivity, reconnect and disconnect behavior;
- terminal-state behavior and post-match record.

Terms such as “capture,” “control,” “commit,” “supply,” “influence,” “scare” or “contest” need precise meanings. A rule that is only understandable to its author is not ready for implementation.

## 2. Action specification card

Every candidate action needs the following:

| Field | Question |
|---|---|
| Intent | What strategic problem does it solve? |
| Preconditions | When is it legal? |
| Target | Which entity, region, edge or player can it affect? |
| Cost | Which resource, timing opportunity or information does it consume? |
| Commitment | Can it be revised? When does it lock? |
| Resolution | Which deterministic state transition occurs? |
| Visibility | What does actor, opponent and spectator see, and when? |
| Counterplay | What can others do before or after the effect? |
| Failure | What if target or preconditions change? |
| Feedback | What exact explanation does the player receive? |
| Tests | Normal, boundary, invalid, simultaneous and adversarial examples? |

## 3. Match lifecycle and timing

A lifecycle may contain created, lobby locked, initialized, active, resolving, terminal, result recorded and archived states. This is a design aid, not a proposed mode. Every transition needs authorized triggers and failure handling.

Choose the timing model by testing:
- **Sequential turns:** easier to explain and inspect, but first-player advantage and waiting may be significant.
- **Simultaneous commitment / WEGO:** creates prediction and planning tension, but requires clear lock-in, deadline, reveal and conflict rules.
- **Continuous real-time:** supports timing pressure, but requires authoritative clocks, network fairness and clear input prioritization.
- **Hybrid phases:** can create richer rhythm, but every phase boundary adds rules and UI complexity.

The original Age of Empires networking case study shows why RTS timing and communication cannot be separated from architecture. Frozen Synapse provides a recognizable simultaneous-planning case study. Neither proves that one model fits VORAVA.

## 4. Candidate-specific questions

### ROOST — shared flock shaped by Lure/Scare commitments
Define flock state variables, signal strength, token persistence/cost, hidden/public intent, resolution timing, determinism, scoring, stalling countermeasures and visible counterplay. Explain exactly why the flock moves. Kill the concept if novice players cannot forecast plausible outcomes or a small placement script dominates.

### TOLL — contested junction network and hidden allocation
Define graph topology, junction value, chip budget/replenishment, bid visibility, failed commitment cost, ties, reveal timing, split allocations and recovery. Resolve every contradictory rule statement before a test. Kill or redesign if the optimal allocation becomes rote or repeated forced losses overwhelm player agency. Chips are fictional match resources, not real money.

### FRACTURE — hidden objectives and deduction
Define public/private information, objective generation, evidence, communication limits, accusations, elimination, kingmaking and collusion. Ensure a player cannot become an idle spectator early. Kill or redesign if social popularity or chat volume dominates strategic choices.

### Frontier Pact — territory/supply/routes
Treat the 5×5 prototype as Legacy Prototype v1. Define territory ownership, route graph, passability, supply state, recruitment, fortifications, depots, marches, resource sources/sinks and comeback opportunities. Test whether logistics create decisions rather than bookkeeping or an irreversible expansion snowball.

## 5. Compare candidates fairly

Use the same study format: concept brief, teaching time, prototype polish, facilitator, player cohorts, question set and match duration target. Counterbalance test order and separate comprehension from preference.

Score against:
- first-contact comprehension;
- strategic choice diversity;
- counterplay;
- outcome explainability;
- perceived fairness;
- voluntary rematch appeal after a loss;
- learning across repeat matches;
- browser interaction fit;
- production complexity;
- content burden.

Do not let the prettiest demo win. Do not compare an explained concept with an unexplained one. Do not mix bots and human results. Do not combine favored mechanics during evaluation; a hybrid is a fifth concept and needs its own test.

## 6. Minimum approval packet

Before a loop becomes the build target, require:
- one-paragraph loop definition;
- complete action catalogue;
- phase/state diagram;
- public/private information matrix;
- starting setup and map contract;
- deterministic conflict and tie rules;
- victory/draw/time-out/surrender rules;
- counterplay matrix;
- exploit and stalemate hypotheses;
- newcomer teach-back results;
- repeated-play evidence;
- formal decision record with alternatives and kill criteria.

## References
Bettner & Terrano (2001), *1500 Archers on a 28.8*: https://www.gamedeveloper.com/programming/1500-archers-on-a-28-8-network-programming-in-age-of-empires-and-beyond  
Frozen Synapse design case: https://www.gamedeveloper.com/design/road-to-the-igf-mode-7-games-i-frozen-synapse-i-  
Fischer (2014): https://www.gamedeveloper.com/design/criteria-for-strategy-game-design  
Collins et al. (2026): https://doi.org/10.1038/s41586-026-10722-1

**Unresolved:** all four core-loop candidates, player count, cadence, action budget, match duration and terminal conditions.
