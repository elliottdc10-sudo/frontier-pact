# VORAVA Pre-Build 01 — Product Promise and Player Experience

**Status:** Product hypotheses and acceptance criteria. This chapter does not claim that a market or audience has been validated.

## 1. Define the product by the experience it promises

VORAVA's current creative direction is a competitive strategy contest inside a distinctive living atlas. The product promise should not be reduced to “a big strategy game in a browser.” That describes a category and deployment choice, not a reason to play.

The desired experience has several testable qualities:

1. Players repeatedly face consequential choices with understandable tradeoffs.
2. Opponents can create meaningful uncertainty without making the rules opaque.
3. Strong actions have counterplay, and losing players retain some agency.
4. Players can explain important events and identify what they would try next.
5. The world and maps are memorable, but visual fiction does not obscure tactical information.
6. Improvement comes from learning the system and reading opponents, not account power or spending.

These are product principles. They are not evidence that ROOST, TOLL, FRACTURE or Frontier Pact already delivers them.

## 2. Audience hypotheses should be behavioral

Avoid defining the target audience as “strategy players,” which is too broad to guide decisions. Test behavior-based groups:

| Hypothesis | Observable behavior | Need to validate |
|---|---|---|
| Competitive learners | Repeat matches, study opponents and seek improvement | Do they value this decision loop enough to practice? |
| Tactical experimenters | Try different plans and enjoy reading changing situations | Are there multiple viable strategies or one scripted opening? |
| Social rivals | Prefer rematches with known opponents | Does the game create memorable rivalry without harassment or coercion? |
| Curious newcomers | Like strategy but lack genre vocabulary | Can they enter without learning a large glossary? |
| Spectators/organizers | Enjoy following contests and discussing decisions | Can a non-player explain what happened from the public view? |

Do not build every feature for every segment. Discover which group responds to the selected core loop first.

## 3. The first-session journey

A first session should be treated as one connected experience:

- **Arrival:** one sentence explains the contest and why it may be interesting.
- **Start:** player can begin a low-pressure trial without an avoidable account wall.
- **Learn:** a brief guided decision uses the actual rules and state model.
- **Practice:** the player can experiment and restart without affecting rank.
- **Match:** objective, available action and immediate consequences remain visible.
- **Resolve:** result screen explains the decisive events and links to replay or review.
- **Return:** player may rematch, practice, inspect the rules or leave.

Teach the rules before the lore. Introduce one unfamiliar concept, allow a decision using it, then add more. Do not make a player memorize invented terminology to understand a legal action.

## 4. Information architecture

A small first version may need only:
- **Play:** tutorial, practice, private match and eventually matchmaking.
- **Learn:** rules, glossary, worked examples and replay lessons.
- **Fieldbook:** personal match history and world records only when useful.
- **Compete:** ratings and events only after the competitive system is ready.
- **Settings/help:** accessibility, controls, sound, privacy, connection state and support.

During a match, the information hierarchy should be objective and phase, available actions, relevant map/state, action costs, opponent/public information, and a concise event explanation. Secondary panels must not cover the next decision.

## 5. Do not confuse engagement with quality

Track a balanced set of measures:

| Dimension | Candidate measure | Interpretation |
|---|---|---|
| Comprehension | Teach-back and illegal-action attempts | Can a player state the goal and legal actions? |
| Agency | Player identifies a consequential choice | Did their decisions matter? |
| Fairness | Structured survey plus observed counterplay | Did the result feel earned and explainable? |
| Mastery | Improvement in planning over repeat sessions | Is there something to learn? |
| Rematch appeal | Voluntary rematch choice after win and loss | Is another contest attractive? |
| Diversity | Number of viable strategies and action distribution | Is one script dominating? |
| Technical quality | Errors, latency, desync and recovery | Does the browser/service undermine trust? |

A 50% win rate can mean good matchmaking while rank and skill rise. Long sessions can mean deep engagement or confusing UI. A rematch can reflect curiosity, friendship or social pressure. Numbers need qualitative context.

## 6. Ethical retention

Prefer mastery, understandable progress and voluntary rivalry. Avoid loss-of-streak penalties, forced daily visits, deceptive countdowns, intentionally confusing premium currency, notifications designed to shame a player, or ranking decay used solely to manufacture logins. A player should be able to take a break without owing the game attention.

## 7. Research-derived design questions

The 2026 Nature study on reasoning about novel strategy games is especially relevant to first-session clarity: its research examined 121 two-player strategy games with more than 1,000 participants. Its implications should be read narrowly: first-contact judgment is affected by game structure, but it does not select a mechanic for VORAVA. Fischer's practitioner analysis of strategy-game quality offers a complementary framework: interesting decisions require both meaningful information and meaningful uncertainty; transparency makes state and consequences understandable without revealing the best move.

## 8. Acceptance criteria for a first playable

A study should define thresholds before sessions begin. At minimum:
- unfamiliar players can explain the objective in their own words;
- players can distinguish legal from illegal actions and understand rejection;
- both winner and loser can identify a consequential decision;
- a losing player can describe a plausible alternative;
- essential map information does not depend on color alone;
- players can access the rules without leaving the match;
- rematch is offered as a choice, not an automatic queue.

## References
Collins et al. (2026), *Nature*: https://doi.org/10.1038/s41586-026-10722-1  
Fischer (2014), *Criteria for Strategy Game Design*: https://www.gamedeveloper.com/design/criteria-for-strategy-game-design  
Ryan, Rigby & Przybylski (2006): https://doi.org/10.1007/s11031-006-9051-8  
Sweetser & Wyeth (2005), GameFlow: https://doi.org/10.1145/1077246.1077253  
Johnson et al. (2019), PENS/GEQ validation: https://doi.org/10.1016/j.ijhcs.2018.05.003  
Vanden Abeele et al. (2020), Player Experience Inventory: https://doi.org/10.1016/j.ijhcs.2019.102370

**Unresolved:** target segment, match length, first-session duration, product positioning, account requirement and the selected core loop.
