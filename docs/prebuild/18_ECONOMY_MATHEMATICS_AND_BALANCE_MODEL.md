# 18. Economy Mathematics and Balance Model

**Status:** analytical framework; numerical values are deliberately unset until a core loop is selected.

An economy is not balanced because resource numbers look symmetrical. It is balanced when resource flows create meaningful trade-offs, viable strategic alternatives, readable consequences, and credible counterplay across different player skill levels and map states.

## 1. Define the economy before choosing numbers

For every resource, document:

- source: starting allocation, recurring income, map pickup, objective reward, conversion, or transfer;
- sink: action cost, upkeep, construction, research, loss, decay, or endgame scoring;
- storage: cap, overflow, theft, protection, and persistence;
- timing: immediate, periodic, delayed, or conditional;
- information: public, private, estimated, or hidden;
- substitutability: whether another resource or action can replace it;
- strategic role: what decisions the resource is intended to create.

If two resources always rise and fall together and are spent on the same actions, they may be one resource with unnecessary interface complexity. If one resource is always more valuable, the weaker one may be a false choice.

## 2. Track flows, not only stockpiles

Let resource stock for player i at tick t be R(i,t). A generic accounting identity is:

R(i,t+1) = R(i,t) + income(i,t) + transfers_in(i,t) - spending(i,t) - upkeep(i,t) - losses(i,t).

Every term must have a clear source and timing. This equation is an audit tool, not a gameplay prescription. It makes hidden resource creation or deletion visible.

For each candidate action, record:
- immediate cost;
- recurring cost;
- time until first benefit;
- expected benefit under neutral conditions;
- benefit under opponent interference;
- opportunity cost of not choosing the best alternative;
- recovery time after a failed commitment.

Use resource-flow logs in simulation tests. The sum of all changes should reconcile exactly. A “free” unit, duplicated reward, or negative cost is a correctness bug unless explicitly intended.

## 3. Marginal value and action opportunity cost

The value of one additional resource unit is not constant. It depends on what the player can currently buy, the timing of the next income event, storage caps, and whether an action is available. Near a critical threshold, one unit can unlock a major action; far above the threshold, it may have little value.

Therefore, balance tests should measure not only total resources but the set of legal actions each player can afford. Compare:
- number of affordable actions;
- strategic diversity of affordable actions;
- time to next meaningful decision;
- frequency of resource caps;
- turns or seconds spent unable to act;
- value lost to overflow.

If the economy repeatedly leaves players with only one affordable action, the apparent choice set is an illusion.

## 4. Snowball and comeback analysis

A snowball occurs when an early advantage creates additional advantages faster than the opponent can respond. Model at least four channels:

1. **Income snowball:** leading players earn more resources and compound the gap.
2. **Action snowball:** a lead unlocks more actions, which create more lead.
3. **Information snowball:** controlling territory or units reveals future opportunities while denying information to opponents.
4. **Map snowball:** a lead gives access to central routes, safe expansion, or high-value objectives.

Measure the growth rate of advantage over time in paired simulations. If a small early lead predicts an increasingly large win probability before meaningful counterplay is available, inspect the loop.

Do not insert rubber-banding automatically. Comeback mechanics can make skill expression feel meaningless if they erase earned advantage. Prefer interactive counterplay: exposed logistics, costly overextension, vulnerable high-value assets, contested neutral objectives, or a meaningful defensive investment. Each must be tested for dominant defensive play and deliberate sandbagging.

## 5. Cost curves and thresholds

For each action, test linear, stepped and escalating cost curves. A linear curve is easy to understand but may enable repetitive spam. An escalating curve can diversify choices but may create unintuitive breakpoints. A threshold cost can create powerful timing decisions but may cause long periods of waiting.

Plot cost against:
- number of repeated uses;
- expected value;
- time to afford;
- expected counter-response;
- marginal benefit of each additional use.

A cost curve is not balanced merely because it slows a dominant strategy. It should create a viable alternative, not just make every strategy worse.

## 6. Map economy and fairness

Resource placement interacts with distance, terrain, route connectivity, visibility, travel time, and contestability. Equal resource totals can still produce unequal strategic value if one player can collect safely and the other must cross a chokepoint.

For each starting position, calculate:
- reachable resource value within fixed travel budgets;
- shortest-path distance to each major objective;
- number of independent routes;
- defensive exposure;
- time until first contested contact;
- resource concentration and redundancy;
- expected income under neutral play.

Compare distributions, not only averages. A map can have equal expected value but one side may have a much higher variance or a single catastrophic spawn pattern.

## 7. Economic exploit tests

Test resource duplication, negative-cost actions, refund loops, cancel-and-rebuy loops, transfer cycles, simultaneous spending, overflow conversion, reconnect resubmission, and stale-state purchases. Every transaction should have an idempotent identifier and be committed atomically with the resulting state transition.

For multiplayer, clients request actions; they do not submit a new balance. The server derives costs from the rules version and current authoritative state.

## 8. Experiment design

Run large seeded simulation batches with:
- random legal agents;
- simple greedy agents;
- defensive and aggressive agents;
- agents that specialize in one strategy;
- agents that deliberately exploit edge cases;
- human playtest data once available.

Record win rate, action diversity, resource starvation, unused stock, time-to-first-contact, comeback frequency, and game duration. Break results down by starting position, map seed, player skill band, and strategy pair.

Do not optimize a single win-rate number. A strategy with 52% wins might be unhealthy if it is frustrating to face, impossible to understand, or produces repetitive matches. Combine simulation with qualitative player interviews and replay review.

## 9. Required economy deliverables

Before implementation:
- resource dictionary and units;
- accounting equations;
- action cost table;
- income and upkeep timing;
- storage and overflow rules;
- transaction invariants;
- starting allocation rationale;
- snowball model;
- comeback/counterplay hypothesis;
- map-economy fairness report;
- simulation experiment matrix.

No numerical tuning values in this document are final. Values must be attached to a specific candidate ruleset, versioned, and tested.
