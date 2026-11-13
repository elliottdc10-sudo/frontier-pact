# VORAVA — Strategic Control Models and Core-Loop Alternatives

**Status:** Comparative research framework; no core loop selected  
**Prepared:** 13 November 2026  
**Purpose:** Identify the different ways a map-native strategy game could create competitive decisions, and design tests that distinguish them.

## 1. The design problem

The six map briefs share a strong spatial identity:
- open approaches on The Long Wind;
- island crossings on The Threaded Isles;
- branches and rejoining channels on The Divided Current;
- three mountain passes on The Black Divide;
- local wetland corridors on The Still Mirror;
- terrace access and lateral movement on The Copper Steps.

The future game should not require six independent rulesets to make these maps matter. It should use one coherent strategic system that makes different map topologies produce different decisions.

The primary question is therefore:

> What is the player actually competing to control, and how does the geography change the best way to compete for it?

This section compares three control models. They are deliberately separated from the order-timing question. A control model answers *what matters*. An order model answers *when and how players submit actions*. Combining both dimensions too early would make testing difficult to interpret.

## 2. Evidence labels

| Label | Meaning |
|---|---|
| E1 — Empirical | Direct experiment or observation involving people or gameplay behavior |
| E2 — Formal/technical | Graph algorithms, systems research, mathematical models, or standards |
| E3 — Practitioner | Developer case study, postmortem, mapmaking workflow, or technical guidance |
| H — Hypothesis | A VORAVA-specific interpretation or candidate design claim |

No source cited here proves that a proposed VORAVA ruleset will be fun. Research informs test questions; playtests decide whether the game works.

## 3. Three candidate control models

### Model A — Region control

**What is contested:** named regions or locations.

In this model, the central strategic object is a place. Players seek to occupy, influence, claim, or otherwise control regions. Routes connect these places and determine access, but route ownership is not the main scoring object.

Possible strategic decisions:
- which region to contest first;
- whether to concentrate effort or spread across several places;
- whether a central region is worth the attention it attracts;
- whether to concede a small region to preserve a better position elsewhere;
- whether taking a region changes the opponent’s access to objectives.

**Strengths**
- The map is easy to explain as a set of places.
- Ownership or influence can be displayed directly on the geography.
- The Long Wind is a clean place to test center-versus-flank decisions.
- Regional landmarks can create memorable and legible strategic identities.

**Risks**
- It may collapse into a generic territory-capture game.
- Players may optimize region value without caring about the authored route structure.
- The highest-value central region could become an automatic opening.
- Persistent territorial rewards may recreate snowballing from the old Frontier Pact economy.

**Map fit**
- Strong initial fit: The Long Wind, The Still Mirror.
- Useful contrast: The Copper Steps, where elevation bands can make different regions strategically distinct.
- Needs careful testing: The Threaded Isles, because route access may matter more than the landmass itself.

**Primary hypothesis H-A:** Region control can create sufficient competitive depth if region value depends on access, topology, and counterplay rather than passive income or a simple majority threshold.

**Failure signal:** players describe every match as “take the highest-value region first,” and map topology barely changes their decisions.

### Model B — Route control

**What is contested:** connections between places, including crossings, passes, causeways, ramps, channels, and alternative paths.

In this model, the network is central. Regions provide anchors and objectives, but the strategic tension comes from access, route commitment, and the ability to move or influence through the network.

Possible strategic decisions:
- which crossing to secure or threaten;
- whether to use the shortest route or a less exposed alternative;
- whether to preserve multiple routes or concentrate on one corridor;
- whether to bypass a heavily defended pass;
- whether a route is valuable because it reaches an objective, provides rotation, or denies a rival access.

**Strengths**
- Directly reflects the geography in all six map briefs.
- Makes the Threaded Isles, Divided Current, and Black Divide strategically distinct without inventing new terrain-specific modes.
- Creates natural tests for redundancy, chokepoints, and counter-routes.
- Supports a strategic identity different from ordinary territory accumulation.

**Risks**
- If route control is permanent, the first key crossing may cause lockout.
- If every edge is equally important, the graph can be noisy and hard to read.
- If route costs are too subtle, players may not understand why a path is better.
- If a route confers too much recurring power, early control may snowball.

**Map fit**
- Strongest initial fit: The Threaded Isles, The Divided Current, The Black Divide.
- Good stress tests: The Long Wind, The Copper Steps.
- Fine-grained challenge: The Still Mirror, where too many local corridors may overwhelm the player.

**Primary hypothesis H-B:** The authored maps can express more distinctive strategy when meaningful route access, rather than simple region count, is the primary source of advantage.

**Failure signal:** players ignore alternate routes, every match turns into the same chokepoint fight, or losing one edge removes all viable actions.

### Model C — Objective-access contest

**What is contested:** objectives or scoring opportunities; regions and routes determine which players can contest them and how reliably.

In this model, the game may not require permanent map ownership. Instead, players compete for access, presence, influence, timing, or temporary control around a set of objectives.

Possible strategic decisions:
- which objective to pressure;
- whether to preserve access to multiple objectives;
- whether to deny an opponent a route to a high-value objective;
- whether to feint toward one objective while preparing another;
- how much to commit to a contested objective when the opponent can respond.

**Strengths**
- May reduce the automatic compounding of permanent territory ownership.
- Gives maps clear strategic focal points.
- Can produce recoverable pressure without rubber-band bonuses.
- Allows route topology to matter even when the player does not permanently own regions.

**Risks**
- Objectives may feel disconnected from the world if their placement is arbitrary.
- Scoring rules may become more important than the geography.
- If objectives rotate or change value, players may feel they are following a timer rather than outplaying an opponent.
- Hidden or changing objective value can undermine competitive clarity.

**Map fit**
- Strong test fit: The Long Wind, The Divided Current.
- Alternative-route pressure fit: The Threaded Isles and The Black Divide.
- Local tactical objective fit: The Still Mirror.
- Vertical access fit: The Copper Steps.

**Primary hypothesis H-C:** A contested-objective game can create competitive urgency while preserving route choice and comeback opportunities without permanent territory snowballing.

**Failure signal:** the map becomes a decorative path to score markers, or the best strategy is to repeat an objective rotation without meaningfully reading the opponent.

## 4. Comparison matrix

| Dimension | Region control | Route control | Objective-access contest |
|---|---|---|---|
| Primary object | Place | Connection | Objective and its access network |
| Main map language | Regions, landmarks, local position | Routes, crossings, passes, loops | Objective locations, approach options, timing |
| Strongest atlas fit | Long Wind, Still Mirror | Threaded Isles, Divided Current, Black Divide | Long Wind, Divided Current, Copper Steps |
| Snowball risk | High if territory produces recurring power | High if routes create permanent lockout | Variable; depends on scoring and objective persistence |
| Readability | Usually direct | Requires clear route display | Requires clear objective and access display |
| Comeback opportunity | Alternate regions and access | Alternate paths and route rotation | Shift pressure to another objective |
| Main design danger | Generic territorial majority | One-route bottleneck or lockout | Geography becomes decorative |
| First test question | Does a region create a real choice? | Does controlling a route create new strategic options? | Does the objective contest make the network matter? |

These are different models, not three features to enable simultaneously. A later design may combine them, but the first experiments should isolate them.

## 5. Independent order-timing comparison

After selecting a control model for a test, compare the same player actions under different order systems.

### 5.1 Sequential

Players act one at a time. The next player can respond to the preceding action.

Potential benefits:
- simple turn and action attribution;
- easy to teach and log;
- visible response and counter-response.

Risks:
- first-player advantage;
- excessive reaction chains;
- downtime while waiting for the other player;
- the map may become a sequence of tactical replies rather than long-term planning.

### 5.2 Simultaneous commitment and reveal

Players submit actions privately during a planning window. The game reveals them and resolves the conflict through explicit rules.

Potential benefits:
- opponent prediction becomes a skill;
- players cannot react to every action after seeing it;
- creates a clear planning/reveal/resolution rhythm;
- can create spectator moments.

Risks:
- hidden orders may be hard to understand;
- resolution can feel arbitrary without strong preview and feedback;
- deadline and missing-input rules are required;
- high command volume can become a fiddly order form.

### 5.3 Real-time order submission

Players submit commands while the game advances continuously or through discrete simulation ticks.

Potential benefits:
- direct agency and fast tempo;
- supports dynamic pressure and rapid rotations;
- can feel continuous rather than turn-based.

Risks:
- timing and input latency may dominate strategy;
- browser timer throttling can change pacing unless simulation time is controlled;
- more difficult simultaneous resolution and network validation;
- may introduce APM as an unintended skill gate.

### 5.4 Timing recommendation

Do not choose the timing model before a paper test. Use the same control model and same map under at least two order systems. Compare:
- number of meaningful decisions;
- time to first meaningful action;
- frequency of invalid or misunderstood orders;
- perceived counterplay;
- ability to predict outcomes;
- fairness perception;
- pace and fatigue;
- voluntary rematch.

Frozen Synapse’s developer postmortem is a useful simultaneous-planning case study, including its observation that detailed spatial and temporal order entry can create a dense interface. It is not evidence that VORAVA should use the same model.

Source: [Mode 7 Games, Postmortem: Frozen Synapse](https://www.gamedeveloper.com/audio/postmortem-mode-7-games-i-frozen-synapse-i-).

## 6. Cross-map stress-test logic

The maps should not be tested in only one order or as six isolated experiences. Each map should stress a distinct structural property of the same rules.

| Map | Structure to stress | Candidate decision | Failure to detect |
|---|---|---|---|
| The Long Wind | Open, multi-approach space | Center vs flank; concentration vs rotation | Map is too open and positional choices do not matter |
| The Threaded Isles | Multiple landmasses and crossings | Which crossing network deserves attention? | One island or bridge creates an unrecoverable lockout |
| The Divided Current | Branching and rejoining graph | Commit to a branch or preserve two approaches? | Graph is an uninteresting tree or a confusing maze |
| The Black Divide | Barrier with multiple passes | Fight for a pass or bypass it? | One pass is mandatory and alternatives are fake |
| The Still Mirror | Dense local routes | Which short corridor is the safest or most useful? | The graph requires memorization and is unreadable at match zoom |
| The Copper Steps | Multi-level access and lateral movement | Which ascent and terrace connection should be maintained? | A single summit or ramp dominates the map |

Start with The Long Wind to understand the rules in clean geography. Then test on The Threaded Isles or The Black Divide. If the rules cannot produce interesting decisions on two different topologies, do not build the other maps as full game content yet.

## 7. How to compare the control models fairly

Do not compare prototypes that change every variable at once.

Use a staged factorial approach:

**Stage 1 — Control object**
- Keep the map, player count, information visibility, and order timing as similar as possible.
- Use alternating sequential turns with one control commitment per player turn; rotate the first player across matched tests.
- Compare region control, route control, and objective-access contest.
- Record which map features players actually use in their decisions.

**Stage 2 — Order timing**
- Select the strongest provisional control object from Stage 1.
- Keep the legal actions and map layout constant.
- Compare sequential action with simultaneous commitment/reveal.
- Add real-time only if the desired experience depends on continuous timing.

**Stage 3 — Economic pressure**
- Add one resource, action limit, or commitment budget only if the prior model is too unconstrained.
- Measure whether the new constraint creates meaningful choices or only removes options.
- Avoid permanent passive income until its effect on snowballing is understood.

**Stage 4 — Information**
- Compare full-information play against one clearly defined information restriction.
- Do not add hidden agendas, fog of war, scouting, and bluffing all at once.
- Measure whether the information rule creates decisions or merely confusion.

## 8. Competitive quality requirements

The core loop should provide:
- multiple plausible plans;
- counterplay to the strongest action;
- enough information to explain outcomes;
- a reason to adapt to the opponent;
- visible skill improvement;
- recoverable pressure after a setback;
- strategic variety across maps;
- match history that supports learning without creating harassment incentives;
- voluntary rematches that arise from the contest itself.

Avoid:
- territory that compounds into unstoppable power;
- one opening that beats all reasonable responses;
- hidden rules or arbitrary resolution ordering;
- actions that leave a trailing player unable to participate;
- random ranked map changes;
- score systems that are impossible to connect to player decisions.

## 9. Research basis and limitations

**Spatial cognition — E1:** Chrastil and Warren’s virtual-navigation study supports the relevance of graph-like representations of learned space. It does not establish that graph-control games are more fun than territory games.

Source: [Chrastil & Warren (2014)](https://pmc.ncbi.nlm.nih.gov/articles/PMC4229194/).

**RTS terrain analysis — E2:** Perkins and Uriarte/Ontañón provide methods to identify regions and chokepoints. They do not evaluate strategic value or fairness from player experience.

Sources:
- [Perkins (2010)](https://ojs.aaai.org/index.php/AIIDE/article/view/12405).
- [Uriarte & Ontañón (2016)](https://doi.org/10.1609/aiide.v12i2.12889).

**Developer map workflow — E3:** Blizzard describes gameplay-goal-first map design, playtesting, design stabilization, art, and performance testing. Riot’s Split account illustrates that a map’s central spatial feature can dominate and require structural revision.

Sources:
- [Blizzard, How Does Blizzard Make Maps?](https://news.blizzard.com/en-us/article/20984531/how-does-blizzard-make-maps).
- [Riot, The Creation of Split](https://playvalorant.com/en-us/news/dev/the-creation-of-split/).

**Automated level balancing — E2:** simulation-driven balance methods can screen repeated matches and detect measurable structural differences. Their agent environment and objective functions do not measure human fun, comprehension, or perceived fairness.

Sources:
- [Rupp et al. (2025)](https://arxiv.org/abs/2503.18748).
- [Rossato et al. (2023/2024)](https://arxiv.org/abs/2310.20008).

**VORAVA hypotheses — H:** The recommendation to make route access the primary candidate is a reading of the six map briefs, not an established universal game-design rule. It must be falsified through the staged tests in this document.

## 10. Decision record template

After every paper-test round, record:

- date and prototype version;
- map ID and content version;
- control model;
- order-timing model;
- player count and player familiarity;
- rules taught and rules inferred;
- actions taken;
- route/objective decisions observed;
- time to first meaningful choice;
- misunderstood or disputed outcomes;
- strongest strategy observed;
- counterplay observed;
- comeback and recovery options;
- players’ loss explanations;
- rematch choices;
- facilitator observations;
- unresolved rule questions;
- decision: continue, revise, or stop;
- reason and evidence.

## Final status

**Do not select a core loop from theory alone.** Route control is the leading candidate for the first map-native paper test because it directly reflects the geography authored across several maps. Region control and objective-access contest must remain live alternatives until players demonstrate which produces the strongest decisions.
