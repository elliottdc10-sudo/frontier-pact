# 24. Core-Loop Comparative Decision Dossier

**Status:** Evaluation protocol and decision framework. It does not rank or select ROOST, TOLL, FRACTURE, or Frontier Pact.

## Purpose

VORAVA has four materially different candidate loops. They should not be merged prematurely, and they should not be selected because one pitch sounds exciting, one prototype looks more polished, or its author has spent more time defending it.

This dossier defines a fair way to compare them. The objective is not to prove that one candidate is best in the abstract. It is to discover which loop, if any, produces the strongest repeatable combination of understandable decisions, strategic depth, counterplay, perceived fairness, explainable outcomes, voluntary rematch appeal, and feasible production scope.

The result may be **select**, **iterate**, **combine only after separate validation**, **defer**, or **reject all current candidates and generate a new one**. A forced winner is not a successful research outcome.

## 1. Research questions and decision boundaries

The comparison must answer these questions in order:

1. **Can players understand the contest?** Can a new player explain the goal, the main action, and what causes the game to change?
2. **Can players make meaningful choices?** Do different choices create different strategic plans with understandable costs and consequences?
3. **Can opponents respond?** Does a strong action create a decision for the opponent, or does it simply remove their agency?
4. **Can players explain the result?** Can both winner and loser identify the important turning points without relying on the facilitator to invent an explanation?
5. **Does losing preserve agency?** Can a losing player identify a plausible alternative, and do they voluntarily want another match?
6. **Does the loop produce varied matches?** Do repeated sessions create distinct plans, adaptations, and counter-strategies rather than one opening script?
7. **Can the loop be built and operated responsibly?** Is the rule system testable, understandable in a browser, secure in multiplayer, accessible, and within realistic production capacity?

These are sequential questions, not one undifferentiated popularity poll. A candidate that is initially confusing may become teachable after a small rules revision. A candidate that is easy to understand may still be strategically empty. Preserve that distinction in the results.

**Out of scope:** This study does not choose factions, monetize the game, establish a final map generator, approve a ranked system, or authorize a full production build.

## 2. Candidate boundaries

Keep the candidates separate during the comparison:

| Candidate | Strategic premise to preserve | Questions that must be answered before play |
|---|---|---|
| ROOST | Players influence a shared mobile flock through Lure/Scare commitments. | What variables govern flock movement? What does each signal change? When do placements resolve? What is visible? How is scoring determined? |
| TOLL | Players contest a network of junctions through hidden allocation of fictional match resources. | What is the network objective? How are allocations committed and revealed? What happens on ties or failed commitments? How does a player recover? |
| FRACTURE | Players pursue hidden objectives and reason from partial information. | What information is hidden, what evidence is observable, how is progress measured, and what prevents early elimination or social dominance from ending meaningful play? |
| Frontier Pact | Players contest territory, routes, and supply relationships. | What creates a meaningful logistics decision? How do ownership, supply, movement, recruitment, and upkeep interact? What prevents an irreversible expansion lead? |

The existing 5×5 Frontier Pact prototype is a legacy reference, not the standard of polish or completeness the other candidates must match. Record which elements are inherited from that prototype and which are newly specified.

A hybrid is a fifth candidate. Do not quietly add flock control to logistics or hidden objectives to network bidding during an evaluation and then attribute the result to one of the original concepts.

## 3.1 Relationship to the existing prioritized test plan

The existing research does not give all four candidates equal test maturity. The current low-cost sequence prioritizes **TOLL's paper-rule repair and economy test** and **ROOST's deterministic flock-physics lab**. That is a resource-allocation recommendation based on the work already completed, not a final ranking or selection.

Preserve that distinction:

- **TOLL — immediate paper test candidate.** Resolve the documented contradictions in ownership persistence, toll payout, front caps, tie/jackpot timing, attrition order, and final-round scoring before inviting players. The previous P0 plan already identifies dead-player states, spend-to-prize ratio, allocation patterns, first-action time, and rules disputes as measurements.
- **ROOST — immediate simulation-lab candidate.** Validate deterministic flock behavior and a readable parameter range before human playtests. Do not ask people to evaluate the strategic loop while the underlying flock motion is still unstable or difficult to predict.
- **Frontier Pact — comparison candidate requiring a clean rules packet.** Its existing browser prototype is useful evidence and a source of testable hypotheses, but its current implementation must not be mistaken for a finished, balanced or network-ready ruleset.
- **FRACTURE — comparison candidate requiring a bounded playable scenario.** Preserve the hidden-objective and deduction premise, but specify evidence, objective progress, elimination, ties, and anti-collusion assumptions before comparing player experience.

The first practical work sequence is therefore: repair and paper-test TOLL; run the ROOST simulation sweep; bring Frontier Pact and FRACTURE to comparable rules-completeness; then use the shared cross-candidate protocol for a fair decision. If resources permit a small early concept-screening test of all four, label it exploratory and do not treat it as the final comparison.

A candidate that is not ready for a playable test is **not yet comparable**, not automatically weak. Do not lower the rules-completeness standard to keep the schedule moving. The previous ROOST/TOLL plan remains the detailed P0 operational plan for those two candidates; this dossier governs the broader four-candidate comparison and final decision record.


## 3. Freeze a comparable concept packet

Before inviting participants, create one concept packet for each candidate. Each packet must use the same structure and approximately the same amount of explanation:

- one-sentence premise and one-paragraph match objective;
- intended player count and team structure;
- initial state and what each player knows;
- the repeated decision loop in no more than six numbered steps;
- available actions, costs, and commitment timing;
- resolution and conflict rules;
- scoring, victory, draw, and time-limit conditions;
- two concrete examples of a legal decision and its consequence;
- one example of opponent counterplay;
- one likely exploit or failure case;
- what remains unresolved.

Do not hide important complexity in facilitator explanations. If a player needs a rule to make a decision, it belongs in the packet or the tutorial.

Use neutral presentation. Give each candidate the same typography, map-token quality, instruction format, explanation time, and facilitator attention. Use plain tokens and diagrams rather than bespoke art. This is not a visual-design contest.

The packet must be frozen and versioned for a test round. If rules change, increment the candidate version and do not combine results from materially different versions without labeling them.

## 4. Two distinct stages of testing

### Stage A — comprehension and concept screening

This stage tests whether the pitch and basic mental model are understandable. It does not establish fun, balance, or long-term replayability.

1. Assign candidate order randomly or with a counterbalanced schedule.
2. Give the same reading or explanation time to each concept.
3. Remove the packet and ask the participant to explain the objective, the main decision, the principal cost, and how a match ends.
4. Ask the participant to predict the result of a simple example state.
5. Record uncertainty and misconceptions before providing corrections.
6. Only after comprehension questions, ask what sounds interesting or unappealing and why.

Do not treat a participant's stated preference as proof that they would enjoy repeated play. Do not let a facilitator rescue one candidate with extra explanation while another is tested cold.

A candidate that fails this stage should receive one clearly scoped teaching or wording revision and a retest. If it still requires excessive verbal explanation, treat that as evidence of a rules or interaction problem, not as a player defect.

### Stage B — playable decision tests

This stage tests the actual loop. Paper prototypes are acceptable and often preferable because they make rule problems cheaper to change.

Each candidate should reach the same minimum readiness standard before comparison:
- complete enough rules to finish a match;
- defined legal actions and costs;
- explicit timing and conflict resolution;
- a clear scoring or victory condition;
- at least one meaningful response to a strong action;
- a facilitator script and reference sheet;
- a way to record the state and explain why actions resolved.

Do not force all candidates into the same player count or timing model. Their different structures are part of the product hypothesis. Instead, hold constant the aspects that can be controlled: quality of teaching, test time, prototype polish, facilitator behavior, and amount of iteration.

A practical first pass is to run at least three independently facilitated or independently scheduled sessions per candidate, with position or seat assignments rotated where the rules allow. This is a pattern-finding floor, not a statistically powered sample and not enough to claim population-level preference. Expand the sample when results conflict or when a candidate is close to a decision boundary.

To reduce fatigue and order effects, avoid making every participant play all four candidates in one sitting. Use a balanced incomplete-block plan: each participant tests at most two candidates in a session, candidate pairs and test order are balanced across participants, and each candidate receives comparable exposure. For formats with different player counts, schedule complete tables that satisfy each candidate's actual rules.

Separate first-time players from experienced strategy players in the notes. Do not mix bot matches with human matches when drawing conclusions about human decision quality.

## 5. Standard session procedure

For each playable session:

1. Confirm the candidate name, version, rules packet, map or scenario, player seats, and session code.
2. Read the same neutral introduction. Do not recommend an opening strategy.
3. Run a short rules teach-back before the first decision.
4. Start the match and let players think. The facilitator may clarify a rule but should not coach strategy.
5. Record decisions, pauses, illegal actions, rule questions, and state changes as observable events.
6. Ask each player to explain one important decision and one opponent response.
7. After the result, ask the winner and loser the same questions independently before any group discussion.
8. Offer a voluntary rematch choice. Do not pressure participants to continue.
9. Record facilitator interventions, missing rules, and technical interruptions.

Use anonymized participant codes. Participation should be voluntary. Do not collect names, school details, contact information, precise location, account credentials, or unrelated personal information. Follow any school, guardian, or venue rules that apply to recruiting or testing minors. Do not record audio or video by default.

## 6. Evaluation rubric

Score each dimension from 1 to 5, but every score must include an observed example and a confidence label. The numbers organize evidence; they do not convert a small qualitative pilot into precise science.

| Dimension | 1 — Serious weakness | 3 — Mixed / unresolved | 5 — Strong evidence |
|---|---|---|---|
| Comprehension | Players cannot state the goal or predict basic consequences. | Goal is understood but important actions or timing need clarification. | New players independently explain the goal, actions, and a basic consequence. |
| Meaningful agency | Decisions rarely change the state or feel forced. | Some decisions matter, but obvious or low-impact choices remain. | Players identify multiple consequential decisions and explain their trade-offs. |
| Strategic diversity | One script or action dominates observed play. | Several plans appear, but one may be much stronger. | Distinct plans are viable and players adapt to opponents or state changes. |
| Counterplay | Strong actions have no timely, understandable response. | Responses exist but are costly, obscure, or situational. | Opponents can identify and execute plausible responses without automatic reversal. |
| Fairness and symmetry | Results appear structurally determined by seat, setup, or hidden procedure. | No clear pattern yet, or suspected advantage needs more repetitions. | Position and setup effects are measured and no unexplained structural advantage is evident in the tested conditions. |
| Outcome explanation | Players cannot explain why the match changed or ended. | Main turning point is understood but secondary causes are unclear. | Both sides can reconstruct important events and distinguish rules from strategic mistakes. |
| Loss agency and rematch | Loser sees no meaningful alternative or only wants an immediate retry to undo confusion. | Loser sees a possible alternative but is unsure another match would differ. | Loser identifies a concrete new plan and voluntarily chooses a rematch. |
| Replayability | Repeated sessions converge on the same sequence. | Some variation exists but may be superficial. | Different opponent choices produce meaningfully different situations and responses. |
| Interaction fit | Players spend most effort fighting controls or waiting. | Controls are workable but timing or information display needs revision. | The interface supports the decision cadence and keeps critical information visible. |
| Production feasibility | Rules or required content are not realistically specifiable or testable. | A feasible path exists but high-risk unknowns remain. | The core can be implemented, simulated, secured, and maintained within an explicit scope. |

Confidence labels:
- **High:** repeated across independent sessions and supported by more than one evidence type.
- **Medium:** repeated pattern, but limited sample, unresolved confound, or incomplete observation.
- **Low:** one or two examples, facilitator impression, or self-reported preference without behavioral support.

Do not average confidence away. A 5 with low confidence is a promising lead, not a validated strength.

## 7. Define metrics before the session

For every numeric metric, state its numerator, denominator, observation window, and limitations. Useful measures include:

| Measure | Operational definition | What it does not prove |
|---|---|---|
| Objective teach-back | Participants who accurately restate the objective ÷ participants tested. | That the game is fun or strategically deep. |
| Rule prediction | Correct predictions on prewritten state questions ÷ questions answered. | That all future states are understandable. |
| Invalid-action rate | Invalid action attempts ÷ all attempted actions, with causes coded. | That every invalid action is a design flaw; some may be intentional experimentation. |
| Decision explanation | Players who can identify a consequential choice and its trade-off ÷ players interviewed. | That their explanation is objectively optimal. |
| Counterplay recognition | Situations where a player can name a legal response ÷ tested strong-action situations. | That the response is always strategically sufficient. |
| Loss alternative | Losing players who identify a plausible different plan ÷ losing players interviewed. | That the alternative would have won. |
| Voluntary rematch | Players who independently choose a rematch ÷ players offered one. | That the loss was satisfying or that retention will persist. |
| Plan concentration | Frequency of observed opening or strategy patterns, grouped by rules version and seat. | That a frequent strategy is automatically dominant. |
| Seat effect | Outcome and objective-access differences by seat across rotated or mirrored tests. | That all map or opponent effects have been controlled. |

Record qualitative evidence alongside each measure. One player saying “the game is unfair” is a lead to investigate. A repeated, reproducible seat advantage with a plausible causal mechanism is much stronger evidence.

## 8. Hard gates before any weighted comparison

A candidate cannot be selected just because its average rubric score is high. Apply these veto checks first:

- **Rule completeness:** Can a third party finish a match without inventing rules?
- **Causal clarity:** Can players understand why important actions resolve as they do?
- **Counterplay:** Does each high-impact action have at least one plausible answer?
- **Agency:** Can a player who falls behind still make consequential decisions?
- **Exploit resistance:** Are obvious loops, ties, stalling, collusion, and degenerate openings at least specified for testing?
- **Information integrity:** Are hidden and public facts clearly separated?
- **Accessibility:** Does the test depend on color alone, rapid reactions that are not core to the design, or inaccessible interaction?
- **Responsible operation:** Does the concept require unnecessary personal data, coercive retention, or unsafe social features to function?

A failed gate means **revise**, **defer**, or **reject**. It must not be compensated by high scores elsewhere.

## 9. Analysis and candidate decision

After each test round, prepare one evidence sheet per candidate containing:
- candidate and ruleset version;
- number and type of sessions;
- player-experience bands and seat rotations, using anonymized codes;
- rubric profile with confidence labels;
- metric definitions and raw denominators;
- representative observations supporting and challenging the candidate;
- rule ambiguities, exploits, and facilitator interventions;
- contradictory results and known confounds;
- proposed next change and a test that could falsify it.

Compare candidates using profiles, not a single leaderboard. If a weighted score is later used to help prioritize work, publish the weights before looking at the results, show the unweighted profile beside it, and run a sensitivity check to see whether small weight changes reverse the ordering. Weights are a project decision, not a scientific fact.

Use this decision vocabulary:

- **Advance to another test round:** no hard gate fails, the loop shows repeatable meaningful choices, and unresolved risks have bounded tests.
- **Iterate:** a specific fixable weakness is identified; change one major variable and rerun the relevant test.
- **Defer:** the concept depends on missing technology, player population, or research that cannot yet be tested responsibly.
- **Reject:** a core failure persists after a fair revision, or the loop depends on an undesirable interaction that cannot be removed without destroying its premise.
- **Inconclusive:** evidence is contradictory or too thin. Design a discriminating test rather than choosing by instinct.
- **New candidate:** all current candidates fail important gates or reveal an unmet player need.

A candidate should not become the build target based on a single enthusiastic session, a pitch vote, or the creator's preferred concept. Record the alternatives and the strongest argument against the selected direction in the Gameplay Decision Log.

## 10. Candidate-specific falsification prompts

These are questions to attempt to disprove each premise, not assumptions that the premise is true.

**ROOST**
- Can players predict the direction and magnitude of flock movement from the public rules?
- Does each placement produce a meaningful trade-off, or is there an obvious strongest location?
- Can a losing player redirect the flock, or do early placements decide the rest of the match?
- Does the flock create uncertainty that is readable rather than arbitrary?

**TOLL**
- Can players make allocations that are meaningfully different rather than splitting evenly or concentrating every time?
- Does a failed commitment create an interesting cost or merely remove a player's ability to participate?
- Can one player monopolize a junction network or deny all routes?
- Are ties, partial connections, and simultaneous claims understandable?

**FRACTURE**
- Can a player infer something useful from evidence without needing social popularity?
- Can the game remain compelling for someone with little information or who is behind?
- Do hidden objectives generate deduction, or merely random accusations?
- Can collusion, dogpiling, or early elimination overwhelm the rules?

**Frontier Pact**
- Do routes and supply create trade-offs beyond bookkeeping?
- Can expansion be checked without arbitrary catch-up bonuses?
- Are meaningful strategic alternatives available when a player has fewer territories?
- Does the map create several viable plans, or one obvious expansion path?

## 11. Immediate execution plan

1. Freeze a one-page concept packet for each candidate using the shared template in Section 3.
2. Resolve enough rule ambiguity for each to complete a paper match. Do not polish the maps or art yet.
3. Create a small, neutral scenario for each candidate that exposes its defining decision and at least one counterplay opportunity.
4. Pilot the instruction and observation procedure with one session per candidate. Use those sessions to repair the protocol, not to declare a winner.
5. Run the first comparative round with balanced candidate order and repeated independent sessions.
6. Write one evidence sheet per candidate and log every rules change.
7. Select the next experiment based on the largest unresolved decision, not whichever prototype is easiest to extend.

## 12. Decision record template

Copy this for each formal selection or rejection:

### Core-loop decision — [date and candidate version]

- **Decision:** Advance / Iterate / Defer / Reject / Inconclusive / New candidate
- **Candidates compared:**
- **Exact ruleset versions:**
- **Sessions and participants (anonymized):**
- **Hard gates passed or failed:**
- **Evidence supporting the decision:**
- **Evidence against the decision:**
- **Largest uncertainty:**
- **Strongest counterargument:**
- **Alternatives not selected and why:**
- **Next falsification test:**
- **Approval owner and date:**

**Current project decision:** No candidate is selected. This dossier adds an evaluation process, not a gameplay decision.
