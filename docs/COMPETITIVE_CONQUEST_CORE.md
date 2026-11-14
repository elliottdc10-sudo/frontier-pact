# VORAVA — Territorial Command Core

**Version:** Paper prototype 0.1  
**Prepared:** 13 November 2026  
**Status:** Design hypothesis; not approved final rules  
**Test format:** 1v1, mirrored starts, map-native territory strategy

## 1. Product thesis

VORAVA should test a competitive strategy loop built around four linked decisions:

1. **Expand:** claim useful territory and create more than one route toward the opponent.
2. **Develop:** invest in an economy that can fund future choices.
3. **Fortify:** decide which places are worth protecting and which can be left flexible.
4. **Attack:** choose how to pressure the opponent, what to risk, and when to convert a positional advantage into territory.

The desired skill is not simply building the largest force. It is deciding where to invest, reading the opponent's priorities, choosing the right kind of pressure, preserving options, and recognizing when an attack is worth its cost.

The high-level inspiration is the satisfying combination of territory expansion, economic development, defensive construction, and multi-front competition found in modern territory strategy games. VORAVA should not copy another game's maps, rules, building roster, terminology, progression, or visual identity.

## 2. What makes this a distinct competitive game

The first prototype is deliberately narrower than a large-world conquest game:

- **Two players first.** Symmetric starts and a fixed map make skill and balance easier to evaluate.
- **A compact strategic map.** Around 13–17 connected regions, with multiple credible routes and several valuable locations.
- **A limited command budget.** Each action competes with building, recruiting, expanding, attacking, and defending.
- **Readable, deterministic outcomes.** Players can understand why a region changed hands and what they could have done differently.
- **Several attack patterns.** A quick territorial push, a prepared breach against a fortified region, and temporary economic or supply disruption have different purposes and counters.
- **Counterplay is part of every strong action.** Big rewards require a visible setup, a meaningful cost, or a response window.
- **Map geometry matters.** The same rules should create different frontlines and route choices on the six authored maps.

The initial rules use no hidden random combat outcomes. A player should lose because of a decision, a misread, or a resource trade-off that can be explained afterward.

## 3. Match structure hypothesis

### Board

Use The Long Wind as the first paper map, but re-draw it as a small territory graph rather than using the old Stage 1 marker rules.

The first board should contain:

- 13–17 regions connected by explicit routes.
- One mirrored home core for each player.
- Two home regions per player.
- Three neutral strategic hubs.
- At least two credible routes between the main sides of the map.
- A few regions that are useful for income, staging, or defense, but no single mandatory chokepoint.

Each route and region has a stable ID. Artwork, terrain labels, and visual height do not create rules unless the map data explicitly says so.

### Starting state

Use these values only for the first paper test:

| Item | Each player starts with |
|---|---:|
| Owned regions | 3, including the home core |
| Force tokens | 7, distributed across owned regions |
| Credits | 5 |
| Orders per command pulse | 2 |
| Structures | None |
| Controlled strategic hubs | 0 |

The starting layout must be mirrored. Before running any comparison, verify that each side has the same number of legal first moves and equivalent access to the three hubs.

### Command pulse

The first timing hypothesis is a short **command-pulse** system:

1. Both players receive income from supplied regions.
2. Each player privately commits up to two orders.
3. Both players reveal their orders.
4. Orders resolve in a fixed, previewable sequence.
5. Ownership, supply, income, and hub control update.

This creates a live sense of advancing fronts without making clicking speed the main competitive skill. It also gives both players a chance to predict and answer the same public position.

Timing is not locked. Compare this pulse model with a simple alternating-order version if simultaneous resolution is difficult to understand. Do not add real-time input speed, hidden information, and complex combat all at once.

## 4. The economy and supply

Keep the first economy small enough that players can understand it at a glance.

### Credits

- Each supplied ordinary region produces **1 credit** per pulse.
- The home core produces **2 credits** per pulse.
- A controlled strategic hub produces **2 credits** per pulse.
- Total income is capped at **6 credits** per pulse in the first test.

The cap is intentional. Capturing territory should create an advantage, but taking one early lead should not produce an unlimited economic snowball.

### Supply

A region is supplied when it has a friendly path back to the player's home core through friendly regions and active relays.

- Supplied regions generate income and can receive recruited force.
- Isolated regions remain owned, but do not generate income or receive new force.
- Losing a key connection can temporarily interrupt an opponent's economy without instantly eliminating them.
- A player should have a reasonable way to reconnect or choose another route.

Supply is a strategic network rule, not a simulation of real logistics. It exists to create map-dependent trade-offs and counterplay.

## 5. Building and fortification

Start with three structure types. Every structure costs credits, consumes one order to build, and is limited to one per region.

| Structure | Test cost | Effect | Strategic trade-off |
|---|---:|---|---|
| **Foundry** | 3 credits | Adds 1 credit per pulse while supplied | Improves future options but does not defend itself |
| **Bastion** | 2 credits | Adds 2 defense to its region | Makes a key position harder to take, but ties up resources |
| **Relay** | 2 credits | Keeps one connected route in the supply network when an adjacent friendly region is disrupted | Preserves flexibility, but does not directly add income or defense |

A player should not be able to fortify everything. The meaningful choice is which region deserves protection, which deserves investment, and which can be left exposed while the player creates pressure elsewhere.

Do not add a large building catalog in the first test. If Foundry, Bastion, and Relay do not create different decisions, adding ten more structures will just create ten more ways to be confused.

## 6. Attack options

The first test should include three distinct ways to pressure the opponent. They have different goals, costs, and responses.

### A. Advance — quick territorial pressure

**Purpose:** take neutral ground or a lightly defended border region.

- Commit force from one adjacent friendly region.
- The source must retain at least one force token.
- Resolve against the target's garrison and any Bastion bonus.
- A successful attack captures the region and leaves the surviving force there.
- An unsuccessful attack does not capture the region; the committed force is spent according to the paper-test casualty rule.

**Reward:** territory, future income, a staging position, or access to a strategic hub.

**Counterplay:** reinforce the border, build a Bastion, occupy an alternate route, or threaten the attacker's exposed source region.

### B. Breach — prepared pressure against a strong position

**Purpose:** challenge a valuable region that has been fortified.

- The attacker spends one order and 1 credit to place a visible Breach marker on an adjacent enemy region.
- The marker warns that the position is under pressure; it does not capture the region immediately.
- On the next pulse, the attacker may commit an attack to resolve the Breach.
- The defender may spend an order to reinforce, repair, or abandon the region.
- If the attacker succeeds, the region changes owner and its Bastion is removed.

**Reward:** a high-value region or hub that a quick Advance could not safely take.

**Counterplay:** reinforce the position, repair its defense, threaten the attacker's staging region, or use the warning window to create pressure on another front.

The telegraph is important. A high-impact attack should feel earned, not like an unexplained surprise.

### C. Disrupt — temporary economic pressure

**Purpose:** interrupt the opponent's development without immediately taking territory.

- Target an enemy Foundry or Relay connected to a contested region.
- Spend one order and 1 credit to place a Disrupted marker for one pulse.
- The structure pauses its effect while disrupted.
- The owner can spend one order to repair it or redirect attention to another front.

**Reward:** a temporary resource or supply advantage that can create an opening for a later Advance.

**Counterplay:** repair the structure, rely on another supplied route, or use the attacker's commitment window to make a territorial move elsewhere.

Disrupt must remain a temporary pressure tool. If it becomes the only useful attack, the game will turn into a repetitive structure-denial loop.

### Attack design guardrail

Do not introduce a large collection of weapon types, special units, or one-click eliminations. The first test is about distinct strategic attack patterns, clear warning, cost, and response. Any additional attack option must create a different decision rather than just a larger damage number.

## 7. Deterministic conflict resolution

For the paper prototype, use a deliberately simple contest:

- Each committed force token contributes **1 attack**.
- Each defending force token contributes **1 defense**.
- A Bastion contributes **2 additional defense**.
- An attack captures only when its attack total is greater than the target's defense total.
- On a successful capture, the difference becomes the surviving force in the captured region; the Bastion is removed.
- On a failed attack, the target remains owned. The test facilitator records the committed force as spent and applies the same casualty convention in every matched session.

Before any human session, the exact failed-attack casualty convention must be written into the facilitator sheet and checked by a second rules reviewer. Do not let the facilitator improvise it.

This simple arithmetic is a clarity baseline, not a claim that combat should remain this simple. Later tests may compare other deterministic resolution models, but should change only one variable at a time.

## 8. Victory and match progression

Test two ways to win:

1. **Core capture:** capture the opponent's home core.
2. **Hub control:** control at least two of the three strategic hubs at the end of two consecutive pulses.

If neither happens within 12 pulses, compare the number of hubs controlled, then supplied regions. A remaining tie is a draw.

The hub win condition prevents every match from becoming a slow march directly toward the opposing core. The core-capture condition preserves a decisive strategic objective. The two must be tested together: if hub control always decides the match first, core capture may be decorative.

### Reward and improvement

The game should reward strong decisions in three ways:

- **Immediate match rewards:** new territory, income, access, and clear momentum after a successful attack or defense.
- **Strategic progression inside the match:** later tests may add a small choice between Industry, Mobility, and Fortification upgrades. Every player must have equal access to the same choices; no permanent ranked power unlocks.
- **Skill progression between matches:** a replay and post-match review should show turning points, missed counterplay, resource waste, overextension, and alternative lines. Players should be able to identify what to practice next.

Progression should make players better at the game, not make older accounts stronger than new ones.

## 9. Worked decision examples

These are test situations, not claimed playtest outcomes.

### Example 1 — Develop or expand?

A player has 3 credits, two orders, and a neutral hub one move away.

- Option A: build a Foundry now and improve future income.
- Option B: Advance toward the hub and attempt to secure its income bonus.
- Option C: build a Bastion on the border because the opponent is visibly gathering force nearby.

The player cannot do all three. The test asks whether the choice feels meaningful and whether the player can explain what they gave up.

### Example 2 — Break the Bastion or change fronts?

The opponent has a Bastion on the shortest route.

- A direct Advance is unlikely to succeed.
- A Breach gives the defender a warning and response window.
- The attacker can instead move toward a different route and force the defender to decide whether to keep investing in the Bastion.

The test asks whether Breach is a real alternative rather than an automatic best answer to every fortified region.

### Example 3 — Disrupt or capture?

An enemy Foundry produces income but sits behind a defended region.

- Disrupt can pause its output for one pulse.
- Advance can take the region if the attacker can win the contest.
- Breach can pressure the region but gives the defender time to answer.

The test asks whether each action has a distinct reward and whether the defender has more than one useful response.

### Example 4 — The overextended attacker

A player commits most of the force from one border region to attack a hub. The defender now has a chance to threaten the exposed source region or use a different route.

The test asks whether a successful attack creates a new strategic opportunity while also creating a readable risk. A strong move should not automatically become a runaway win.

## 10. Adversarial test checklist

Run the same checks for both starting sides:

- Fast expansion versus early economic investment.
- Early Foundry versus early Bastion.
- Direct Advance into a lightly defended region.
- Advance into a fortified region.
- Breach with defender reinforcement.
- Breach with defender repair.
- Disrupt against a Foundry.
- Disrupt against a Relay.
- Attack the attacker's exposed source region.
- Use an alternate route after a route is interrupted.
- Hold hubs without approaching the enemy core.
- Attempt to stall or repeat the same action.
- Test a player who falls behind economically but still has a legal counter-move.
- Swap seats and repeat the same opening.

For each case, record the starting state, orders, expected result, actual result, available counterplay, and any rules question.

## 11. Acceptance gates

Do not turn this into a polished browser game until a paper test shows:

- New players can explain the goal and the three attack options after a short demonstration.
- Players regularly choose between expanding, developing, fortifying, and attacking.
- Each attack option has at least one understandable use and one meaningful counter.
- No single opening, building, or attack dominates the tested replies.
- A player can recover from losing a region without a random comeback bonus.
- Income advantage does not make the leader automatically stronger every pulse.
- The map offers more than one credible route to important positions.
- Both players can explain why each major region changed hands.
- Players can name a concrete decision they would change and voluntarily want to try another match.

A passing automated simulation is not enough. Human comprehension, counterplay, fairness, and voluntary rematch are separate evidence requirements.

## 12. Deliberately deferred

Do not add these to the first paper test:

- FFA, teams, alliances, or diplomacy.
- Asymmetric factions or permanent account upgrades.
- Hidden information, random combat, or secret objectives.
- A large technology tree or building catalog.
- A long list of specialist units or attack types.
- Ranked matchmaking, seasons, or production multiplayer.
- Final art, lore, premium cosmetics, or monetization.
- The old Frontier Pact combat, income, fort, depot, or march formulas.

These may become useful later, but first the core territory/build/attack loop must create decisions worth learning.

## 13. Decision

**Current recommendation:** paper-test Territorial Command before building another digital workbench.

The concept is a hypothesis shaped around territory, investment, fortification, multiple attack patterns, and readable counterplay. It is not a final ruleset and does not inherit the mechanics of the legacy prototype or the retired Stage 1 control experiments.

The next gate is an independent rules review of this document, followed by short, voluntary, privacy-minimizing 1v1 paper sessions. Only after that evidence should a new isolated TypeScript engine be started.
