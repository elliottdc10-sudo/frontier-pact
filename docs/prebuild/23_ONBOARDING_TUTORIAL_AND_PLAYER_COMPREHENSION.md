# 23. Onboarding, Tutorial and Player Comprehension

**Status:** experience design requirements; tutorial content depends on the selected core loop.

The first match is a test of the game's communication system. A player can tolerate a difficult strategy game if they understand what they are trying to do, why an action is legal, what changed, and how to improve. Complexity becomes needless friction when the interface hides cause and effect.

## 1. Teach the minimum viable mental model

Before asking a new player to make a strategic decision, they need to understand:
- the immediate objective;
- what they control;
- what resources mean;
- which actions are currently available;
- what the opponent can do;
- what ends the match;
- how the game communicates a threat or opportunity.

Do not front-load every faction, map, mode, cosmetic, and advanced mechanic. Teach only the information required for the next decision, then reveal complexity in context.

## 2. Tutorial structure

A candidate sequence:
1. **Orientation:** show the objective and the most important map symbols.
2. **One action:** ask the player to perform one legal action.
3. **Consequence:** show the resulting state change and explain the rule.
4. **Counterplay:** show a plausible opponent response.
5. **Recovery:** let the player correct a low-cost mistake.
6. **Independent decision:** present a new situation without step-by-step prompting.
7. **Reflection:** explain what happened and point to a replay or rule reference.

Use a controlled scenario rather than a full competitive match for first instruction. The scenario should teach a real rule and not teach a simplified rule that later changes.

## 3. Teach through consequences

A tutorial should not merely say “click this button.” It should explain why the action matters. For example:
- “This route connects these two regions” is better than “build route.”
- “This action costs two supply and leaves one available” is better than “spend supply.”
- “The opponent can contest this junction next phase” is better than “capture objective.”

The wording must be generated from actual rule state. Avoid tutorial text that becomes stale when a cost or rule changes.

## 4. Avoid misleading certainty

If an outcome depends on hidden opponent decisions, say so. Show the known facts and the uncertainty. Do not present a prediction as guaranteed. Distinguish:
- legal action;
- recommended action;
- likely result;
- guaranteed result;
- unknown opponent response.

The player should be able to tell the difference between a rules explanation and strategic advice.

## 5. Failure and loss comprehension

After a match, provide a short, neutral summary:
- decisive objective changes;
- major resource commitments;
- important missed opportunities;
- turning points;
- actions that were illegal or unavailable and why;
- one or two useful replay moments.

Do not claim that one action alone caused the loss if the outcome had multiple contributing factors. A post-match explanation should be evidence-based and link to the replay event.

## 6. Cognitive load and information hierarchy

Use consistent visual encoding:
- one meaning per color where possible;
- icons paired with text labels during onboarding;
- stable placement for resources and match phase;
- clear ownership outlines;
- visible selected and targeted states;
- separate terrain appearance from ownership;
- avoid excessive animation during critical decisions.

Important status should not depend on color alone. Use shape, labels, patterns, icons, or position. Provide scalable text, keyboard access, screen-reader names for interactive controls, and reduced motion.

## 7. Learning without coercion

Do not force players through repeated tutorials after they understand the rules. Provide a skip option, practice mode, concise rules reference and optional advanced explanations. Avoid daily streaks, artificial countdown pressure, or loss of access to core play for not returning.

A player should be able to leave a tutorial and resume later without losing progress or being punished.

## 8. Measure comprehension

Use behavioral and interview measures:
- time to first meaningful decision;
- proportion of players who can explain the objective;
- legal action success rate;
- frequency of accidental invalid actions;
- ability to predict a simple consequence;
- ability to identify why a match ended;
- recall after a short delay;
- confidence calibration: whether players know what they do not know.

A fast tutorial completion is not proof of learning. Ask players to explain a rule in their own words and predict what happens in a new scenario.

## 9. First-match safety rails

Potential options include:
- unranked first match;
- private practice;
- fixed-seed tutorial;
- clearly labeled AI opponent;
- no irreversible account or purchase decision during onboarding;
- a simple exit path;
- reconnect support;
- readable rules reference.

Do not hide competitive ranking consequences. Explain when a match is ranked before the player joins.

## 10. Required deliverables

Before public testing:
- first-session journey map;
- tutorial storyboard;
- rules-linked instructional text;
- accessibility review;
- novice comprehension test;
- loss explanation prototype;
- skip and resume behavior;
- success criteria and telemetry plan.

The test is not whether players can follow instructions. It is whether they can independently make a decision, predict a plausible consequence, and explain the outcome.
