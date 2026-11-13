# VORAVA Pre-Build Research Evidence Register

**Prepared:** 13 November 2026  
**Purpose:** Source register for the pre-build handbook.  
**Evidence discipline:** Peer-reviewed research, standards, official technical documentation, regulator guidance, developer accounts and design interpretation are different evidence classes.

## 1. Strategy design, first-contact reasoning and motivation

- **Collins et al. (2026), “People use fast and flat simulation to reason about new games,” Nature.** Peer-reviewed empirical research involving 121 two-player strategy games and more than 1,000 participants. Useful for first-contact reasoning and learning design; it does not select VORAVA's loop. https://doi.org/10.1038/s41586-026-10722-1
- **Fischer (2014), “Criteria for Strategy Game Design.”** Practitioner design analysis of meaningful decisions, transparency, efficiency, elegance, coherence and balance. Not a controlled experiment. https://www.gamedeveloper.com/design/criteria-for-strategy-game-design
- **Ryan, Rigby & Przybylski (2006), “The Motivational Pull of Video Games.”** Peer-reviewed self-determination-theory study; autonomy, competence and relatedness are useful constructs, not a retention formula. https://doi.org/10.1007/s11031-006-9051-8
- **Sweetser & Wyeth (2005), GameFlow.** Peer-reviewed model covering challenge, skill, control, goals, feedback and immersion. https://doi.org/10.1145/1077246.1077253
- **Johnson et al. (2019), PENS/GEQ validation work.** Use when selecting experience measures; modified questions require caution. https://doi.org/10.1016/j.ijhcs.2018.05.003
- **Vanden Abeele et al. (2020), Player Experience Inventory.** Peer-reviewed instrument-development work; choose constructs that match the research question. https://doi.org/10.1016/j.ijhcs.2019.102370

## 2. Multiplayer, networking and determinism

- **Bettner & Terrano (2001), “1500 Archers on a 28.8: Network Programming in Age of Empires and Beyond.”** Developer-authored GDC-era case study of synchronous simulation, command scheduling, latency and synchronization in an RTS. It is a valuable primary postmortem, not proof that lockstep suits every modern browser game. https://www.gamedeveloper.com/programming/1500-archers-on-a-28-8-network-programming-in-age-of-empires-and-beyond
- **Glenn Fiedler (2014), “Deterministic Lockstep.”** Technical practitioner article explaining input-only synchronization, determinism, buffering, latency and packet behavior. It emphasizes that exact deterministic results are difficult across compilers, platforms and floating-point implementations. https://gafferongames.com/post/deterministic_lockstep/
- **Glenn Fiedler (2010), “What Every Programmer Needs to Know About Game Networking.”** Overview of networking models, lockstep and authoritative state. Practitioner article; use for model comparison, not as a substitute for testing the selected implementation. https://gafferongames.com/post/what_every_programmer_needs_to_know_about_game_networking/
- **OWASP WebSocket Security Cheat Sheet.** Security best-practice guidance for Origin validation, authentication, authorization, message validation, limits and logging. https://cheatsheetseries.owasp.org/cheatsheets/WebSocket_Security_Cheat_Sheet.html

## 3. Negotiation, trust and free-for-all uncertainty

- **Peskov et al. (2020), “It Takes Two to Lie: One to Lie, and One to Listen.”** Peer-reviewed Diplomacy analysis with 17,289 annotated messages. Useful for studying negotiation and deception in a long-running social strategy context; not a universal solution to FFA balance or player moderation. https://aclanthology.org/2020.acl-main.353/
- FFA kingmaking, dogpiling and coalition stability remain a **VORAVA-specific research gap** in the present source set. The handbook treats these as hypotheses requiring adversarial playtests, not settled facts.

## 4. Ratings and matchmaking

- **Mark Glickman, Glicko-2 system documentation.** Original rating-system documentation with rating, rating deviation and volatility. Rating-period assumptions and parameters must be validated against VORAVA's format and population. https://glicko.net/glicko/glicko2.pdf

## 5. Web standards and browser behavior

- **W3C WCAG 2.2 Recommendation.** Normative web accessibility standard for keyboard, focus, contrast, target size and related requirements; not a complete game accessibility certification. https://www.w3.org/TR/WCAG22/
- **MDN Page Visibility API.** Browser documentation; hidden-page behavior and throttling mean a client timer should not own ranked deadlines. https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API
- **MDN WebSocket API.** Browser transport reference; WebSocket does not itself provide authentication, authorization, idempotency or game-state authority. https://developer.mozilla.org/en-US/docs/Web/API/WebSocket
- **MDN Web Audio best practices.** Browser audio lifecycle and user-gesture guidance. https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices
- **MDN Autoplay guide.** Browser media autoplay behavior. https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay
- **web.dev Core Web Vitals.** General page experience/performance guidance; VORAVA also needs game-specific frame-time, input and reconnect measures. https://web.dev/articles/vitals

## 6. Map generation and cartography

- **Amit Patel, Red Blob Games Mapgen4.** Technical/creative map-generation project connecting mountains, rainfall, rivers and biomes with reproducible seeds. It is a geography tool, not a competitive map fairness proof. https://www.redblobgames.com/maps/mapgen4/
- **Scottish Government Design System, “Using Colour in Maps.”** Public-sector cartographic guidance for color, legends and map interpretation. https://designsystem.gov.scot/guidance/maps/using-colour-in-maps

## 7. Privacy, children and current regulatory references

- **FTC amended COPPA Rule, Federal Register, 22 April 2025.** Primary rule publication. Effective 23 June 2025; general compliance date 22 April 2026, subject to stated exceptions. Applicability depends on service facts and the Rule's scope. https://www.govinfo.gov/content/pkg/FR-2025-04-22/html/2025-05904.htm
- **FTC COPPA compliance FAQs.** Staff guidance supplementing the Rule; the FTC states it is not binding on the Commission. https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions
- **FTC February 2026 age-verification policy statement.** Describes enforcement discretion for certain age-assurance uses under stated safeguards; it is not a blanket exemption. https://www.ftc.gov/news-events/news/press-releases/2026/02/ftc-issues-coppa-policy-statement-incentivize-use-age-verification-technologies-protect-children
- **ICO Introduction to the Children's Code.** Official UK regulator guidance; says online services including games may be in scope if children are likely to access them. https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/introduction-to-the-childrens-code/

## 8. Visual clarity, accessibility and cosmetics

- **Riot Games, “Clarity in League.”** First-party developer design account on visual hierarchy and readability; useful practice, not independent experimentation. https://www.leagueoflegends.com/en-us/news/dev/clarity-in-league/
- **Riot Games, VALORANT weapon-skin production.** First-party account of cosmetic production constraints. https://playvalorant.com/en-gb/news/dev/the-craft-and-fantasy-of-valorant-weapon-skins/
- **Geddes et al. (2025), color-vision deficiency design review.** Peer-reviewed scoping review. https://doi.org/10.1145/3663547.3746370
- **Pinheiro, Viana & Darin (2023), color-blindness simulations in games.** Peer-reviewed empirical research; simulation should be combined with human testing. https://doi.org/10.1145/3611026
- **Li, Freeman & Wohn (2020), Fortnite cosmetic identity.** Survey/interview research; game/community-specific. https://doi.org/10.1145/3410404.3414262
- **Böffel et al. (2022), cosmetic customization and task performance.** Small, narrow controlled study; does not prove every cosmetic is perceptually neutral. https://doi.org/10.3389/fpsyg.2021.770139
- **Toups et al. (2016), digital game collection interfaces.** Player collection/curation research. https://doi.org/10.1145/2967934.2968088
- **Gibson et al. (2023), microtransaction experiences.** Qualitative interview research; useful for issue discovery, not prevalence. https://doi.org/10.1016/j.chb.2023.107766

## 9. Production reliability

- **Google SRE Workbook, Canarying Releases.** Staged rollout, comparison and stop conditions. https://sre.google/workbook/canarying-releases/
- **Google SRE Book, Monitoring Distributed Systems.** Actionable service monitoring principles. https://sre.google/sre-book/monitoring-distributed-systems/

## 10. Interpretation rules

Peer-reviewed evidence supports claims within its sample and method, not automatic transfer to VORAVA. Standards define requirements or guidance, not fun. Developer postmortems reveal useful practice but may be selective. Vendor material is not independent validation. Unchecked or weakly grounded claims remain research leads.

## 11. Gaps to close before implementation

- FFA kingmaking, alliance stability, dogpiling and collusion in the actual selected rules.
- Full server-authoritative/replay architecture spike in the target hosting environment.
- Target-device browser rendering measurements.
- Formal ROOST flock model and TOLL commitment/economy model.
- More evidence on rematch intent after an explainable loss.
- Human testing of faction/biome encodings.
- Qualified legal assessment of intended launch regions, target audience and data flows.


## 12. Action resolution, map generation, AI and networking (additional research)

- **“A constructive approach to strategy game map generation” (Entertainment Computing, 2025).** Peer-reviewed constructive procedural-generation approach combining procedural noise, stratified sampling and scored base locations; evaluated with simulation and a small user study. Supports constraint-driven map generation, but its fairness objective and fitness function are specific to its test game. https://doi.org/10.1016/j.entcom.2024.100886
- **Multi-objective map generation for MegaGlest (IEEE Transactions on Emerging Topics in Computational Intelligence, 2022; first published 2021).** Research applies multi-objective evolutionary optimization to fairness, playability, strategy and interestingness. Supports evaluating competing map qualities rather than assuming a single score captures quality. https://doi.org/10.1109/TETCI.2021.3067104
- **“A concise review of intelligent game agent” (Entertainment Computing, 2025).** Review of game-agent methods; notes that general agents remain challenging and discusses MCTS and reinforcement learning as promising frameworks. It does not establish that either method is best for VORAVA. https://doi.org/10.1016/j.entcom.2024.100894
- **Nashed & Zilberstein (2022), “A Survey of Opponent Modeling in Adversarial Domains,” JAIR.** Survey of feature extraction, learning methods and strategy abstractions in stochastic, concurrent and partially observable adversarial environments. Useful for defining the scope of opponent modeling; it does not justify inferring sensitive personal traits from players. https://doi.org/10.1613/JAIR.1.12889
- **OWASP Game Security Framework.** Game-specific security guidance covering authoritative server design, identity, client trust, server/network security, anti-cheat, privacy and gameplay integrity. It is a framework for verification, not a substitute for a threat model tailored to the actual game. https://owasp.org/projects/gamesec-framework
- **OWASP Game Security Framework, authoritative server design section.** Recommends server authority over competitive game state and validation of security-critical actions, while acknowledging the performance/latency trade-offs of synchronous validation. https://owasp.github.io/www-project-gamesec-framework/OGSF.html
- **MDN Page Visibility API.** Documents visibility-change events and common browser behavior such as paused animation callbacks and throttled background timers. This supports keeping ranked clocks server-side. https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API
- **MDN setTimeout() documentation.** Describes browser-dependent timeout throttling and late callbacks, reinforcing that browser timers are not reliable competitive clocks. https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout
- **MDN WebSocket API.** Describes two-way browser/server communication and notes that the WebSocket API has no built-in backpressure. Queue limits and snapshot recovery therefore need explicit design. https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API
- **Glenn Fiedler (2014), “Deterministic Lockstep.”** Technical practitioner article on deterministic simulation, input synchronization, floating-point divergence and packet buffering. Valuable for understanding constraints; not an independent benchmark of architectures for this project. https://gafferongames.com/post/deterministic_lockstep/

## 13. Research-to-design translation limits

The additional sources strengthen the need for constrained map generation, explicit action contracts, server authority, reproducible simulation and role-specific AI evaluation. They do not determine:
- the final action cadence;
- whether the selected loop is sequential, WEGO, simultaneous sealed-order or continuous;
- the correct economy resource count or numerical cost curves;
- the best map generator or fairness metric;
- the appropriate network transport;
- the right AI method or bot difficulty;
- the right ranked disconnect grace period.

Those decisions require a selected ruleset, engineering spikes, simulation, target-device tests and human playtests. Treat every numerical threshold in future specifications as a hypothesis with an owner, test and version.
