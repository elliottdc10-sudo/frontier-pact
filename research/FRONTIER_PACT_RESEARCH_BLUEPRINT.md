# Research Blueprint for a **Browser Strategy Game**

The strongest direction is an accessible territory-strategy game built around **supply routes, temporary alliances, and readable counterplay**—not simply a larger OpenFront clone. This is a research-backed concept and development plan, not a game implementation; neither permanent popularity nor a “next big game of 2026” can be promised.

“Verbal” is treated here as a written design brief, without assuming a particular development platform.

## What Makes Games Compelling

| Evidence Strength | Claim |
|---|---|
| Evidence strength: Strong (8/10) | **Autonomy and competence** consistently predict enjoyment and motivation to return across multiple studies (Ryan et al., 2006; Peng et al., 2012; Przybylski et al., 2009). |
| Evidence strength: Moderate (7/10) | **Social relationships and flexible participation** contribute substantially to browser-game enjoyment, although the strongest directly relevant survey studied one game (Klimmt et al., 2009). |
| Evidence strength: Moderate (6/10) | **Clear goals, feedback, control, and appropriate challenge** provide useful design criteria, rather than a guaranteed formula for success (Sweetser & Wyeth, 2005; Sweetser et al., 2020). |
| Evidence strength: Weak (2/10) | Predicting a specific **breakout hit** remains uncertain: commercial-success studies identify associations, not a validated recipe for an unbuilt browser game (Heidenreich et al., 2023; De Luisa et al., 2021). |

**Figure 1:** Evidence supporting motivation, browser enjoyment, and commercial uncertainty

### Motivation, Learning, and Meaning

Players need meaningful choices, understandable improvement, and worthwhile interaction. A motivational synthesis identifies autonomy, competence, and relatedness as central psychological needs, while an experiment’s need-satisfaction model explained 51% of enjoyment variance (Przybylski et al., 2010; Tamborini et al., 2010). Different players nevertheless emphasize achievement, social interaction, and immersion differently (Yee, 2006).

**Design implication:** offer multiple viable strategies, explain outcomes, and let cooperation matter without making social participation compulsory. Multiple routes toward goals support autonomy, while social features can support relatedness (Przybylski et al., 2010; Rogers, 2017).

Learning should remain interesting after the controls become familiar. *A Theory of Fun for Game Design* emphasizes pattern seeking and puzzle solving; *Games, Design and Play* connects core actions, rules, goals, prototyping, and playtesting (Koster & Wright, 2004; Macklin & Sharp, 2016). Meaningful experiences also deserve attention: recalled enjoyment correlated most strongly with gameplay and competence/autonomy, whereas appreciation correlated with story, insight, and relatedness (Oliver et al., 2015).

### Engagement Without Exploitation

The target should be **“players willingly return,” not “players cannot stop.”** Harmonious and obsessive gaming passion showed different associations with loneliness and wellbeing in a 300-player World of Warcraft survey (Mandryk et al., 2020). Gaming outcomes depend on the player and context, not playtime alone (Mandryk et al., 2020).

Dark-pattern research identifies conflicts between designer revenue goals and player interests, including artificial scarcity and pressure to spend (Zagal et al., 2013). Such patterns also appear in games perceived as benign, and longitudinal community observation shows that motivational design can backfire psychologically (Niknejad et al., 2024; Park & Yap, 2025).

**Proposed exclusions:** paid combat advantages, loot boxes, punitive attendance streaks, guilt-based notifications, and obligations to defend territory while offline. These are design commitments, not experimentally established guarantees of retention; ethical research explicitly flags guilt messaging, gambling-like rewards, and exploitation of social attachment (Birk et al., 2023; Cohen, 2026; Aagaard et al., 2022).

## Recommended Concept: “Frontier Pact”

**Working pitch:** *Win the frontier by controlling the connections between territories—not merely owning the most land.*

All specifications below are **testable design proposals**, not findings established by the literature.

| System | Proposed Design | Intended Experience | Research Basis |
|---|---|---|---|
| Supply network | Cities connect through vulnerable routes | Flanking and strategic counterplay | Adversaries create meaningful logistics disruption (Černý et al., 2024) |
| Diplomacy | Simple, time-limited trade and passage agreements | Cooperation with changing incentives | Negotiation histories inform strategic outcomes (Jaidka et al., 2024) |
| Information | Fog of war with clear scouting tools | Inference rather than perfect knowledge | Generals.io combines strategy and imperfect information (Bhatia et al., 2023) |
| Map variation | Curated layouts before procedural generation | Replayability without arbitrary disadvantage | Resource and base placement require careful balancing (Önal & Bülbül, 2024) |
| Session structure | Initially test 8–12 players, 15–25 minutes | Complete strategic stories without persistent obligation | Browser research identifies flexible participation as appealing (Klimmt et al., 2009) |

**Figure 2:** Proposed mechanics translating research into a distinctive concept

### The Core Decision Loop

**Observe → expand → connect → negotiate → disrupt → adapt.**

Players claim territory, connect productive cities, and decide whether to defend infrastructure, open another front, or bargain for access. Supply interruption should weaken distant operations gradually rather than erase an army instantly. This creates a proposed alternative to pure territorial accumulation; contested-logistics research establishes the strategic importance of accounting for an opponent’s ability to disrupt routes, but does not establish that this particular mechanic is fun (Černý et al., 2024).

Victory would initially use one public objective: accumulate influence by holding connected strategic sites. A smaller player should have actionable opportunities to interrupt a leader’s network. Whether this actually prevents runaway leads requires testing: automated Risk variants achieved shorter, more balanced games, yet some optimized variants became nearly trivial (Rossato et al., 2023).

Treat diplomacy as a real system, not decorative chat. SIGNAL documents trade, signaling, alliances, and upkeep as explicit mechanics; another negotiation environment combines asymmetric objectives with nonbinding alliances (States) et al., 2020; O’Neill et al., 2026). Human participants in that environment favored lower-complexity deals, supporting investigation of concise agreements rather than elaborate treaty editors (O’Neill et al., 2026).

## Comparable Games and Books

No supplied study directly establishes what makes **OpenFront.io** successful, and no live website audit is available here. Use it as the user-selected reference, not as scientifically validated proof.

| Reference | What to Investigate | What Not to Assume | Citations |
|---|---|---|---|
| [Generals.io](https://generals.io) | Strategic depth under imperfect information | Minimal graphics mean minimal depth | Lightweight environment, substantial strategic challenge (Matej & Schmid, 2025; Straka et al., 2026) |
| Neptune’s Pride 2 | Player-driven competition and diplomacy | Its pacing suits short sessions | Challenge arises from other players (Sweetser et al., 2020) |
| Travian | Social relationships and participation flexibility | Persistent-world results transfer directly | Large, single-game browser survey (Klimmt et al., 2009) |
| [Cooperate to Compete](https://negotiationgame.io/c2c) | Negotiation and changing shared interests | AI-agent results prove human enjoyment | Human/AI negotiation differences documented (O’Neill et al., 2026) |
| Risk variants | Match length, drama, map balance | Optimizing metrics guarantees fun | Balanced variants retained drama, with limitations (Rossato et al., 2023) |

**Figure 3:** Comparable strategy environments and their transferable research lessons

For the design library, prioritize *Rules of Play* for broad design concepts, *Games, Design and Play* for iterative practice, and *Tabletop: Analog Game Design* for essays on randomness, player choice, and multiplayer problems (Salen & Zimmerman, 2003; Macklin & Sharp, 2016; Costikyan & Davidson, 2024). Add *The Stuff Games Are Made Of* to examine how code, interface, graphics, and time shape play, and *Developing Online Games* for operational and management case studies (Barr, 2023; Mulligan et al., 2003).

These are design resources, not controlled evidence that a specific feature will succeed. Even rules extend beyond internal mechanics into social interpretation and regulation (Wu & Wu, 2025).

## Learning, Fairness, and Community

### First-Session Experience

Proposed onboarding should teach expansion, supply, and disruption through a short playable scenario, with optional explanations afterward. Research across 40 games identifies reusable learnability strategies, while tutorial research favors practice, timely feedback, and just-in-time guidance (Poretski & Tang, 2022; Cao & Liu, 2022). Players in a qualitative onboarding study wanted both hands-on exploration and enough initial direction to act purposefully (Choong et al., 2025).

Test novices separately from experienced players; a tutorial-comparison thesis explicitly used these two groups (Gambles, 2025). Small fighting-game research found improved learning from theoretically informed tutorials, but transfer to browser strategy remains unproven (Ibrahim et al., 2023).

Accessibility proposals include scalable labels, redundant color/shape cues, remappable inputs, and adjustable camera movement. Assistance research distinguishes input accommodation from the game’s strategic challenge, and catalogs support for perceptual, motor, and memory tasks (Rossau et al., 2021; Refai et al., 2020).

### Competitive Fairness

Map quality should be assessed across skill levels: viable tactics and perceived fairness vary with player ability (Stephens & Exton, 2022). Procedural generation can score base locations, while multiobjective approaches expose trade-offs between competing map criteria (Önal & Bülbül, 2024; Togelius et al., 2010).

Use uncertainty-aware multiplayer ratings as a starting candidate, benchmark alternatives, and specifically inspect newcomers’ first matches (Joshy, 2024; Liu et al., 2023; Zhang et al., 2022). Two-player matchmaking results should not be presumed to transfer to alliance-heavy free-for-all games (Yuksel, 2024). Team assignment and player preferences also matter beyond raw skill (Fan et al., 2024).

### Community Protection

Proposed launch safeguards are structured diplomatic messages, optional text chat, immediate mute/block/report controls, and visible enforcement rules. Toxicity spans text, audio, images, and gameplay behavior, so filtering words alone is insufficient (Ng et al., 2025).

A review identified 36 intervention systems but found sparse empirical evaluation (Wijkstra et al., 2024). Other evidence associates accessible conduct rules with healthier norms, while victimization relates to withdrawal and retaliation (Kowert, 2026; Romhányi et al., 2026). Competitive team structures and leaderboards also show associations with toxicity—not proof that these features inevitably cause it (Kordyaka, 2026).

## Quality and Reliability Plan

**“Not buggy” should mean measurable reliability and recoverability, not a zero-bug promise.** Game-testing research supports combining automation with improved processes, while network conditions materially affect enjoyment (Roque et al., 2025; Metzger et al., 2022).

The following are proposed engineering requirements; the citations establish their research context, not certification of this architecture.

| Layer | Proposed Requirement | Verification | Citations |
|---|---|---|---|
| Simulation | Server validates orders and owns outcomes | Reject illegal actions and invalid resources | Authoritative state is a multiplayer constraint (Nazarenko, 2026) |
| Reproduction | Seeded scenarios and recorded commands | Replay failures after every change | Deterministic scenario execution supports observability (Nazarenko, 2026) |
| Network | Explicit reconnect and degraded-network behavior | Inject latency, loss, disconnects | QoE includes system and network factors (Metzger et al., 2022) |
| Operations | Versioned deployment and safe rollback | Rehearse rollback before launch | Staged architecture prioritizes minimal services and rollback (Nazarenko, 2026) |
| Security | Validate packets, timing, and hidden-state access | Adversarial client tests | Forgery/timing attacks and defense trade-offs persist (Yaqi et al., 2025; Alangari & Alharbi, 2025) |

**Figure 4:** Proposed quality requirements and corresponding verification activities

Start with a small, operations-capable architecture rather than premature infrastructure complexity. Cloud-backend research demonstrates scalable approaches, but results come from particular frameworks and simulations (Kasenides & Paspallis, 2022). Load-stabilization research reported substantial CPU improvements under a controlled 1,000-player workload; that is not a capacity estimate for Frontier Pact (Kang & Kim, 2026).

Automated bots should explore legal actions, long matches, dominant strategies, and map bias. Reinforcement-learning simulations can help balance levels; Generals.io agent analysis also found starting-position-dependent performance (Rupp et al., 2024; Bhatia et al., 2023). LLM testing found previously unknown bugs, but remains an additional tool rather than a substitute for ordinary tests or human evaluation (Chengjia et al., 2025).

## Validation Before Production

**First milestone: prove the supply-and-diplomacy loop—not the content volume.** Begin with one mode, one curated map family, a small building set, and no monetization. Iterative design scholarship explicitly moves from concept through prototypes and playtests before production (Macklin & Sharp, 2016).

| Test | Question | Proposed Measurement | Research Context |
|---|---|---|---|
| Comprehension | Can players explain why they lost? | Observation plus post-match explanation | Ratings alone miss why enjoyment occurs (Sweetser & Ozdowska, 2024) |
| Agency | Were several choices genuinely viable? | Decision review and interviews | Frustrated primary needs can accompany quitting (Pusey et al., 2021) |
| Balance | Do starts or openings dominate? | Side-swapped simulations and human matches | Quantifiable map evaluation includes balance (Liapis et al., 2013) |
| Experience | Does reported fun match observed behavior? | Surveys alongside replay analysis | Strategy evaluation combined expert reviews and player measures (Sweetser & Johnson, 2019) |
| Growth | Do players invite others voluntarily? | Invitation conversion and return cohorts | Visibility and commercial outcomes are associated, not assured (Jiesi, 2025) |

**Figure 5:** Early validation questions before committing to full production

Track repeat play alongside enjoyment, frustration, fairness, technical failures, and willingness to recommend. Do not treat one psychological framework as a universal recipe: reviews of 110 and later 259 papers found shallow or perfunctory applications of self-determination theory (Tyack & Mekler, 2020; Tyack & Mekler, 2024). GameFlow likewise requires context-sensitive interpretation and should complement other measures (Sweetser, 2020; Sweetser & Ozdowska, 2024).

For longevity, investigate private rooms, spectating, replay sharing, and eventually community maps—but only after the core experience works. Persistent multiplayer depends on population, although proposed critical-mass models remain conditional rather than universal laws (Sheta, 2026). Commercial research links content, presentation, reviews, and visibility with success, while sentiment research supports combining player feedback with behavioral data (Heidenreich et al., 2023; Lei et al., 2025).

**Recommendation:** develop Frontier Pact as a hypothesis worth testing: simple territorial controls, vulnerable supply networks, concise diplomacy, fair competition, and reliable short sessions. The next deliverable should be a tightly scoped design specification and playtest plan—not production code or a promise of permanent virality.
 
_These search results were found and analyzed using Consensus, an AI-powered search engine for research. Try it at https://consensus.app. © 2026 Consensus NLP, Inc. Personal, non-commercial use only; redistribution requires copyright holders’ consent._
 
## References
 
J. (2025). Unveiling Success Drivers in Gaming: A Machine Learning Study Across Steam, Twitch, and Metacritic. *International Journal of Computer Games Technology, 2025*. https://doi.org/10.1155/ijcg/5776632
 
Aagaard, J., Knudsen, M. E. C., Bækgaard, P., & Doherty, K. (2022). A Game of Dark Patterns: Designing Healthy, Highly-Engaging Mobile Games. *CHI Conference Extended Abstracts on Human Factors in Computing Systems (CHI EA)*, 1-8. https://doi.org/10.1145/3491101.3519837
 
Alangari, A., & Alharbi, O. M. (2025). A Systematic Review of Technical Defenses Against Software-Based Cheating in Online Multiplayer Games. *arXiv (Cornell University), abs/2512.21377*. https://doi.org/10.48550/arxiv.2512.21377
 
Barr, P. (2023). The Stuff Games Are Made Of. *The MIT Press eBooks*. https://doi.org/10.7551/mitpress/14495.001.0001
 
Bhatia, A., Davis, A., Ghosh, S., & Sukthankar, G. (2023). Generally Genius: A Generals.io Agent Development and Data Collection Framework. *Proceedings of the AAAI Conference on Artificial Intelligence and Interactive Digital Entertainment, 19*, 400-406. https://doi.org/10.1609/aiide.v19i1.27536
 
Birk, M. V., Van Der Hof, S., Hodent, C., Gerling, K., & Van Rooij, A. J. (2023). Behavioural Design in Video Games: Ethical, Legal, and Health Impact on Players. *CHI Conference Extended Abstracts on Human Factors in Computing Systems (CHI EA)*, 1-4. https://doi.org/10.1145/3544549.3573801
 
Cao, S., & Liu, F. (2022). Learning to play: understanding in-game tutorials with a pilot study on implicit tutorials. *Heliyon, 8*, e11482-e11482. https://doi.org/10.1016/j.heliyon.2022.e11482
 
Černý, J., Ling, C. K., Chakrabarti, D., Zhang, J., Farina, G., Kroer, C., & Iyengar, G. (2024). Contested Logistics: A Game-Theoretic Approach. *Lecture notes in computer science*, 124-146. https://doi.org/10.1007/978-3-031-74835-6_7
 
Chengjia, W., Lanling, T., Ming, Y., Yu, J., Xiaofei, X., & Jiajun, B. (2025). Leveraging LLM Agents for Automated Video Game Testing. *arXiv (Cornell University), abs/2509.22170*. https://doi.org/10.48550/arxiv.2509.22170
 
Choong, L., Cmentowski, S., Kukshinov, E., Tu, J., & Nacke, L. E. (2025). Support Autonomy: Exploring Player Perspectives on AI-Supported Onboarding in Video Games. *CHI Conference on Human Factors in Computing Systems*, 1-17. https://doi.org/10.1145/3706598.3713576
 
Cohen, E. (2026). Video Game Design Ethics. *Philosophy Compass, 21*. https://doi.org/10.1111/phc3.70116
 
Costikyan, G., & Davidson, D. (2024). Tabletop: Analog Game Design. *ETC Press*. https://doi.org/10.1184/r1/6686933
 
De Luisa, A., Jan, H., Nabergoj, D., Pahor, S., Rus, M., Stevanoski, B., Jure, D., & Štrumbelj, E. (2021). Predicting the Popularity of Games on Steam. *arXiv (Cornell University), abs/2110.02896*. https://doi.org/10.48550/arxiv.2110.02896
 
Fan, G., Zhang, C., Wang, K., Li, Y., Chen, J., & Xu, Z. (2024). CUPID: Improving Battle Fairness and Position Satisfaction in Online MOBA Games with a Re-matchmaking System. *Proceedings of the ACM on Human-Computer Interaction, 8*, 1-39. https://doi.org/10.1145/3686978
 
Gambles, J. (2025). Player Onboarding: An Exploration of Tutorial Systems in Modern PC Video Games. *Te Herenga Waka—Victoria University of Wellington*. https://doi.org/10.26686/9b13-df9h
 
Heidenreich, S., Handrich, F., & Kraemer, T. (2023). Flawless victory! Investigating search and experience qualities as antecedent predictors of video game success. *Electronic Markets, 33*, 20-20. https://doi.org/10.1007/s12525-023-00647-2
 
Ibrahim, M., Sweetser, P., & Ozdowska, A. (2023). Tutorial Level Design Guidelines for 2D Fighting Games. *International Conference on the Foundations of Digital Games (FDG)*, 1-11. https://doi.org/10.1145/3582437.3582470
 
Jaidka, K., Ahuja, H., & Ng, L. H. X. (2024). It Takes Two to Negotiate: Modeling Social Exchange in Online Multiplayer Games. *Proceedings of the ACM on Human-Computer Interaction, 8*, 1-22. https://doi.org/10.1145/3637362
 
Joshy, V. (2024). OpenSkill: A faster asymmetric multi-team, multiplayer rating system. *The Journal of Open Source Software, 9*, 5901-5901. https://doi.org/10.21105/joss.05901
 
Kang, S., & Kim, Y. (2026). AFLL: Real-time Load Stabilization for MMO Game Servers Based on Circular Causality Learning. *arXiv (Cornell University), abs/2601.10998*. https://doi.org/10.48550/arxiv.2601.10998
 
Kasenides, N., & Paspallis, N. (2022). Athlos: A Framework for Developing Scalable MMOG Backends on Commodity Clouds. *Software, 1*, 107-145. https://doi.org/10.3390/software1010006
 
Klimmt, C., Schmid, H., & Orthmann, J. (2009). Exploring the Enjoyment of Playing Browser Games. *CyberPsychology & Behavior, 12*, 231-234. https://doi.org/10.1089/cpb.2008.0128
 
Kordyaka, B. (2026). Designed for Hostility? Toxic Behavior and Ambivalent Game Elements in Online Multiplayer Game Genres. *CHI Conference on Human Factors in Computing Systems*, 1-21. https://doi.org/10.1145/3772318.3791085
 
Koster, R., & Wright, W. (2004). A Theory of Fun for Game Design.
 
Kowert, R. (2026). Community codes of conduct as proactive intervention for toxicity in games. *Frontiers in Public Health, 14*, 1842010-1842010. https://doi.org/10.3389/fpubh.2026.1842010
 
Lei, M., Zhang, J., & Zhang, Z. (2025). Leveraging Sentiment Analysis of Steam Player Reviews to Predict Game Popularity. *Artificial Intelligence and Cloud Computing Conference (AICCC)*, 55-65. https://doi.org/10.1145/3789982.3789991
 
Liapis, A., Yannakakis, G. N., & Togelius, J. (2013). Towards a Generic Method of Evaluating Game Levels. *Proceedings of the AAAI Conference on Artificial Intelligence and Interactive Digital Entertainment, 9*, 30-36. https://doi.org/10.1609/aiide.v9i1.12680
 
Liu, Y., Qi, Y., Zhang, J., Kou, C. K. L., & Chen, Q. (2023). MMBench: The Match Making Benchmark. *ACM International Conference on Web Search and Data Mining (WSDM)*, 1128-1131. https://doi.org/10.1145/3539597.3573023
 
Macklin, C., & Sharp, J. (2016). Games, Design and Play: A detailed approach to iterative game design.
 
Mandryk, R. L., Frommel, J., Armstrong, A., & Johnson, D. M. (2020). How Passion for Playing World of Warcraft Predicts In-Game Social Capital, Loneliness, and Wellbeing. *Frontiers in Psychology, 11*, 2165-2165. https://doi.org/10.3389/fpsyg.2020.02165
 
Matej, S., & Schmid, M. S. (2025). Artificial Generals Intelligence: Mastering Generals.io with Reinforcement Learning. *arXiv (Cornell University), abs/2507.06825*. https://doi.org/10.48550/arxiv.2507.06825
 
Metzger, F., Geißler, S., Grigorjew, A., Loh, F., Moldovan, C., Seufert, M., & Hoßfeld, T. (2022). An Introduction to Online Video Game QoS and QoE Influencing Factors. *IEEE Communications Surveys & Tutorials, 24*, 1894-1925. https://doi.org/10.1109/comst.2022.3177251
 
Mulligan, J., Patrovsky, B., & Koster, R. (2003). Developing Online Games: An Insider's Guide.
 
Nazarenko, V. (2026). A UE5 DEVELOPMENT ADOPTION FRAMEWORK FOR MULTIPLAYER DEVELOPMENT: REPLICATION, SERVICES, OBSERVABILITY, AND LIVEOPS. *Information technologies in economics and environmental sciences*, 9-18. https://doi.org/10.31548/itees.2026.01.009
 
Ng, L. H. X., Lim, A. X. W., & Yoder, M. M. (2025). Modes of toxic behavior and game design considerations in online multiplayer games. *First Monday*. https://doi.org/10.5210/fm.v30i6.13851
 
Niknejad, S., Mildner, T., Zargham, N., Putze, S., & Malaka, R. (2024). Level Up or Game Over: Exploring How Dark Patterns Shape Mobile Games. *International Conference on Mobile and Ubiquitous Multimedia (MUM)*, 148-156. https://doi.org/10.1145/3701571.3701604
 
O’Neill, A., Zhu, A., Miroyan, M., Norouzi, N., & Gonzalez, J. E. (2026). Cooperate to Compete: Strategic Coordination in Multi-Agent Conquest. *Conference on Empirical Methods in Natural Language Processing (EMNLP), abs/2604.25088*, 14019-14039. https://doi.org/10.18653/2026.emnlp-main.609
 
Oliver, M. B., Bowman, N. D., Woolley, J. K., Rogers, R. P., Sherrick, B., & Chung, M. (2015). Video games as meaningful entertainment experiences.. *Psychology of Popular Media Culture, 5*, 390-405. https://doi.org/10.1037/ppm0000066
 
Önal, E., & Bülbül, A. (2024). A constructive approach to strategy game map generation. *Entertainment Computing, 52*, 100886-100886. https://doi.org/10.1016/j.entcom.2024.100886
 
Park, H. E., & Yap, S. F. (2025). When game design backfires: unintended consequences on psychological needs. *Behaviour and Information Technology, 44*, 4780-4795. https://doi.org/10.1080/0144929x.2025.2492699
 
Peng, W., Lin, J. T., Pfeiffer, K. A., & Winn, B. M. (2012). Need Satisfaction Supportive Game Features as Motivational Determinants: An Experimental Study of a Self-Determination Theory Guided Exergame. *Media Psychology, 15*, 175-196. https://doi.org/10.1080/15213269.2012.673850
 
Poretski, L., & Tang, A. (2022). Press A to Jump: Design Strategies for Video Game Learnability. *CHI Conference on Human Factors in Computing Systems*, 1-26. https://doi.org/10.1145/3491102.3517685
 
Przybylski, A. K., Ryan, R. M., & Rigby, S. C. (2009). The Motivating Role of Violence in Video Games. *Personality and Social Psychology Bulletin, 35*, 243-259. https://doi.org/10.1177/0146167208327216
 
Przybylski, A. K., Rigby, S. C., & Ryan, R. M. (2010). A Motivational Model of Video Game Engagement. *Review of General Psychology, 14*, 154-166. https://doi.org/10.1037/a0019440
 
Pusey, M., Wong, K. W., & Rappa, N. A. (2021). Using Case Studies to Explore Need Satisfaction and Frustration in Puzzle Video Games. *Games and Culture, 17*, 752-772. https://doi.org/10.1177/15554120211056126
 
Refai, J. J., Bateman, S., & Fleming, M. W. (2020). External Assistance Techniques That Target Core Game Tasks for Balancing Game Difficulty. *Frontiers in Computer Science, 2*. https://doi.org/10.3389/fcomp.2020.00017
 
Rogers, R. P. (2017). The motivational pull of video game feedback, rules, and social interaction: Another self-determination theory approach. *Computers in Human Behavior, 73*, 446-450. https://doi.org/10.1016/j.chb.2017.03.048
 
Romhányi, Á., Wells, G., & Steinkuehler, C. A. (2026). Leave, Mute, or Retaliate? How Young Adults Handle Toxicity in Multiplayer Online Games. *Games Research and Practice*. https://doi.org/10.1145/3830080
 
Roque, A., Sotomayor, J. P., Santiago, D., & Clarke, P. (2025). A Literature Review of Software Testing Practices and Frameworks in the Video Gaming Industry. *Software Testing Verification and Reliability, 35*. https://doi.org/10.1002/stvr.70001
 
Rossato, L. B., Bombardelli, L. B., & Tavares, A. R. (2023). Evolutionary Tabletop Game Design: A Case Study in the Risk Game. *Brazilian Symposium on Computer Games and Digital Entertainment (SBGames)*, 161-170. https://doi.org/10.1145/3631085.3631236
 
Rossau, I. G., Skammelsen, R. B., Czapla, J. J., Hougaard, B. I., Knoche, H. O., & Jochumsen, M. (2021). How can we help? Towards a design framework for performance-accommodation mechanisms for users struggling with input. *Annual Symposium on Computer-Human Interaction in Play*, 10-16. https://doi.org/10.1145/3450337.3483497
 
Rupp, F., Eberhardinger, M., & Eckert, K. (2024). Simulation-Driven Balancing of Competitive Game Levels With Reinforcement Learning. *IEEE Transactions on Games, 16*, 903-913. https://doi.org/10.1109/tg.2024.3399536
 
Ryan, R. M., Rigby, S. C., & Przybylski, A. K. (2006). The Motivational Pull of Video Games: A Self-Determination Theory Approach. *Motivation and Emotion, 30*, 344-360. https://doi.org/10.1007/s11031-006-9051-8
 
Salen, K., & Zimmerman, E. (2003). Rules of Play: Game Design Fundamentals. I-XV, 1-672.
 
Sheta, A. (2026). A Formal Framework for Critical-Mass Collapse in Online Multiplayer Games. *arXiv (Cornell University), abs/2604.13390*. https://doi.org/10.48550/arxiv.2604.13390
 
States), S. N. L. ,. A. N., Armenta, M., Administration, U. A. S. F. H. R. A., States), S. N. L. L. C., Epifanovskaya, L., Letchford, J., Lakkaraju, K., Whetzel, J. H., Goldblum, B., Tibbetts, J., Reddie, A. W., & Reinhardt, J. C. (2020). SIGNAL Game Manual. *Sandia National Laboratories (SNL), Albuquerque, NM, and Livermore, CA (United States)*. https://doi.org/10.2172/1643226
 
Stephens, C., & Exton, C. (2022). Balancing Multiplayer Games across Player Skill Levels using Deep Reinforcement Learning. *International Conference on Agents and Artificial Intelligence (ICAART)*, 827-833. https://doi.org/10.5220/0010914200003116
 
Straka, M., Lisý, V., & Schmid, M. (2026). Superhuman AI for Generals.io Using Self-Play Reinforcement Learning. *arXiv (Cornell University), abs/2606.23348*. https://doi.org/10.48550/arxiv.2606.23348
 
Sweetser, P., & Wyeth, P. A. (2005). GameFlow. *Computers in entertainment, 3*, 3-3. https://doi.org/10.1145/1077246.1077253
 
Sweetser, P., Johnson, D. M., & Jay, K. (2020). Evaluating GameFlow in a Multiplayer Online Strategy Game Under Development. *Australasian Computer Science Week Multiconference (ACSW)*, 1-10. https://doi.org/10.1145/3373017.3373068
 
Sweetser, P., & Ozdowska, A. (2024). GameFlow Affordances: Towards a Tool for Designing Gameful Experiences. *CHI Conference Extended Abstracts on Human Factors in Computing Systems (CHI EA)*, 1-7. https://doi.org/10.1145/3613905.3650887
 
Sweetser, P., & Johnson, D. M. (2019). GameFlow and Player Experience Measures. *Australian Conference on Human-Computer Interaction (OzCHI)*, 317-321. https://doi.org/10.1145/3369457.3369486
 
Sweetser, P. (2020). GameFlow 2020: 15 Years of a Model of Player Enjoyment. *Australian Conference on Human-Computer Interaction (OzCHI)*, 705-711. https://doi.org/10.1145/3441000.3441048
 
Tamborini, R., Bowman, N. D., Eden, A., Grizzard, M., & Organ, A. (2010). Defining Media Enjoyment as the Satisfaction of Intrinsic Needs. *Journal of Communication, 60*, 758-777. https://doi.org/10.1111/j.1460-2466.2010.01513.x
 
Togelius, J., Preuß, M., & Yannakakis, G. N. (2010). Towards multiobjective procedural map generation. *Proceedings of the 2010 Workshop on Procedural Content Generation in Games*, 1-8. https://doi.org/10.1145/1814256.1814259
 
Tyack, A., & Mekler, E. D. (2020). Self-Determination Theory in HCI Games Research: Current Uses and Open Questions. *CHI Conference on Human Factors in Computing Systems*, 1-22. https://doi.org/10.1145/3313831.3376723
 
Tyack, A., & Mekler, E. D. (2024). Self-Determination Theory and HCI Games Research: Unfulfilled Promises and Unquestioned Paradigms. *ACM Transactions on Computer-Human Interaction, 31*, 1-74. https://doi.org/10.1145/3673230
 
Wijkstra, M., Rogers, K., Mandryk, R. L., Veltkamp, R. C., & Frommel, J. (2024). How To Tame a Toxic Player? A Systematic Literature Review on Intervention Systems for Toxic Behaviors in Online Video Games. *Proceedings of the ACM on Human-Computer Interaction, 8*, 1-32. https://doi.org/10.1145/3677080
 
Wu, Q., & Wu, K. (2025). The Rule Book: The Building Blocks of Games. *Journal of the Philosophy of Sport, 52*, 395-399. https://doi.org/10.1080/00948705.2025.2524716
 
Yaqi, C., Markantonakis, K., & Shepherd, C. (2025). Addressing Network Packet-based Cheats in Multiplayer Games: A Secret Sharing Approach. *arXiv (Cornell University), abs/2501.10881*. https://doi.org/10.48550/arxiv.2501.10881
 
Yee, N. (2006). Motivations for Play in Online Games. *CyberPsychology & Behavior, 9*, 772-775. https://doi.org/10.1089/cpb.2006.9.772
 
Yuksel, C. (2024). Skill-Based Matchmaking for Competitive Two-Player Games. *Proceedings of the ACM on Computer Graphics and Interactive Techniques, 7*, 1-19. https://doi.org/10.1145/3651303
 
Zagal, J. P., Björk, S. L., & Lewis, C. (2013). Dark Patterns in the Design of Games. *KTH Publication Database DiVA (KTH Royal Institute of Technology)*, 39-46.
 
Zhang, C., Wang, K., Chen, H., Fan, G., Li, Y., Wu, L., & Zheng, B. (2022). QuickSkill: Novice Skill Estimation in Online Multiplayer Games. *ACM International Conference on Information and Knowledge Management (CIKM)*, 3644-3653. https://doi.org/10.1145/3511808.3557070
 