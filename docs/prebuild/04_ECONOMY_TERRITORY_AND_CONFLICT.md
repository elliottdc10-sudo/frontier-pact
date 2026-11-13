# VORAVA Pre-Build 04 — Economy, Territory, Logistics and Conflict

**Status:** Candidate-system research. These subsystems must not be imposed on every core-loop candidate.

## 1. A resource needs a strategic job

A resource is justified when it creates a meaningful tradeoff. If it does not change choices, remove it. If two resources always move together, test whether one is redundant. If a value exists only because the interface has a counter for it, it is probably decorative complexity.

For each resource, define source, income timing, storage/cap, sinks, conversion, transferability, visibility, denial, debt, recovery and its relation to victory. Every change should be explainable in an event history.

## 2. Map the full economy loop

~~~text
PLAYER ACTION -> COST -> STATE CHANGE -> FUTURE OPTION -> FUTURE COST
~~~

Ask:
- Is the income source contestable?
- Does investment create immediate or delayed value?
- Does a lead generate more opportunities automatically?
- Can the trailing player still make a meaningful investment?
- Does one opening dominate?
- Can stockpiling create a no-risk endgame?
- Are recurring costs understandable?
- Do any actions become permanently dominated?

Positive feedback is not automatically a defect. It becomes a defect when a lead creates a self-reinforcing advantage with no practical counterplay.

## 3. Match economy versus account progression

The match economy is competitive state. It must be ruleset-versioned, predictable and validated. Persistent progression should not grant better starting resources, additional action points, stronger entities, extra tactical information or faster cooldowns. Mastery belongs in decisions during a match, not accumulated paid power.

## 4. Territory and supply, if Frontier Pact is selected

Territory should have a defined mechanical function: income, route connection, vision/information, build access, objective control or safe recovery. Avoid making every tile perform every function; this can produce a generic “capture anything” incentive.

Supply should be explicit graph state. Define supplied, threatened, cut off, isolated, resupplied and permanently lost states. When a network fails, highlight the exact broken edge or missing connection. A supply system that requires hidden calculations is not tactically legible.

## 5. Route value and chokepoints

A route creates strategic value only when it changes distance, time, cost, access, visibility or possible actions. Test alternate routes, redundant loops, excessive maintenance, permanent denial, bypasses and single-cut domination. The map should expose why a route is open or blocked.

## 6. Unit/entity roles and counterplay

Do not design a large roster early. A role must have a distinct function and counter. Candidate functional categories include information/scouting, connection/logistics, holding/defense, contest/pressure and construction/investment. These are analysis categories, not an approved VORAVA roster.

For each role ask:
- What can it do that another role cannot?
- What situation makes it useful?
- What makes it vulnerable?
- Can the opponent identify the threat and respond?
- Does adding it create a new decision or just more bookkeeping?

## 7. Direct combat is optional

Conflict can be resolved by access, allocation, prediction, information, positioning or control. Before adding damage, health, armor and cooldowns, ask whether direct removal increases meaningful choices. If eliminated players become spectators, removal has a major format cost. If combat exists, explain target legality, resolution order, tie behavior and feedback.

## 8. Snowball taxonomy

Distinguish:
- resource snowball (lead increases income);
- territory snowball (lead improves access);
- information snowball (lead makes future moves easier to infer);
- action snowball (lead earns extra actions/initiative);
- elimination snowball (removal grants permanent benefit);
- social snowball (the leading FFA player attracts a dogpile).

Candidate controls include diminishing returns, multiple contestable objectives, alternative routes, maintenance costs, comeback lines based on risk, and transparent time limits. Avoid arbitrary loser bonuses that erase the value of good play.

## 9. Candidate-specific caution

| Loop | Economic question | Do not import automatically |
|---|---|---|
| ROOST | Token cost, scarcity, persistence, signal strength | Unit upkeep or territory income |
| TOLL | Hidden allocation budget, replenishment, cost of failure | External money, casino language or random reward mechanics |
| FRACTURE | Information access, objective cost, trust and communication | Conventional resource economy without a rule purpose |
| Frontier Pact | Territory, supply, route maintenance and recruitment | Persistent power progression |

TOLL's chips are fictional in-game resources only. The concept should be evaluated as a deterministic strategic allocation problem, not as real-money wagering.

## 10. Economic balance tests

Run dominant-strategy search, action-ablation tests, opening sweeps, bot variety, seat rotation, match-length distribution and late-game reachability. Review whether the losing player still has a credible route back. Use human tests to discover whether a theoretically available counter is visible and usable.

## References
Fischer (2014), strategy game criteria: https://www.gamedeveloper.com/design/criteria-for-strategy-game-design  
Casteel (2017), progression/equilibrium in RTS: https://www.gamedeveloper.com/design/the-balance-of-power-progression-and-equilibrium-in-real-time-strategy-games  
Philipp & Bakkes (2016), asymmetric game balance: https://doi.org/10.1109/CIG.2016.7860432  
VORAVA core gameplay research: ../../research/CORE_GAMEPLAY_RESEARCH.md

**Unresolved:** resource names/rates, territory value, supply graph, roster, combat formula and comeback rules.
