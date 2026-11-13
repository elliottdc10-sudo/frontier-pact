# VORAVA Mode Portfolio — Candidate Brief

**Status:** research candidates only; no mode is approved for implementation.

## The crucial distinction

ROOST, TOLL, Frontier Pact, and FRACTURE are competing core-loop concepts, not ordinary playlists. Their central player actions and information/economy systems differ. First choose which game VORAVA is. Then build a small portfolio of modes around the selected core.

## Recommended first player-facing portfolio

| Candidate | Format | Intended job | When to test |
|---|---|---|---|
| **Veldmark / Ranked Survey** | 1v1 ranked, symmetric map and start rules | Establish skill, fairness, and a clean competitive benchmark. | First test for every core-loop candidate. |
| **Quick Survey / Private Lobby** | Unranked or private matches using the same base rules | Friend testing, practice, low-pressure rematches, and custom test rooms. | Early test tooling. |
| **Siltturn Challenge** | Shared fixed-seed solo challenge, refreshed periodically | Give players a common puzzle and leaderboard without requiring simultaneous online population. | After a stable core and replay system exist. |

Do not launch with every candidate below as a separate live queue.

## Later candidates

| Candidate | Format | Strategic change | Main risk |
|---|---|---|---|
| **Open Survey** | 3–4 player FFA first | More opponents, leader targeting, indirect alliances, multi-front attention. | Kingmaking, dogpiling, group coordination, unclear accountability. |
| **Contested Gradient** | 2v2 | Coordination and shared strategic priorities. | Teammate friction, skill gaps, team composition and map asymmetry. |
| **Chartered Expedition** | Solo/co-op PvE scenarios | Fixed objectives and environmental puzzles. | Scenario content production and AI quality. |
| **Convergence** | FFA with temporary pacts | Negotiation, trust, timing and betrayal. | Social moderation, kingmaking, exclusion and opaque deals. |
| **Community Atlas** | Custom maps and charter rules | Player-authored challenge variety. | Quality control, exploit maps, version compatibility and moderation. |

## Siltturn as a fair map-variant system

The Siltturn is the most natural theme-based mode modifier already in the world bible. A competitive version should:
- announce the schedule before the match;
- use a fixed map/ruleset revision;
- change routes at declared simulation ticks;
- provide equal information and opportunities to both players;
- keep objectives reachable;
- be validated through mirrored-start and bot/human tests.

Do not let random weather decide a ranked match. The interesting choice should be planning around a known planetary cycle.

## Core-loop research experiments

Keep these as separate prototype branches:

| Concept | Existing mode label | Test format | Main question |
|---|---|---|---|
| ROOST | Ranging Run | 1v1 digital, deterministic flock simulation | Is emergent movement readable and learnable enough to reward prediction? |
| TOLL | Passage Protocol | 1v1 paper prototype first | Does costly hidden allocation create spatial strategy rather than disconnected bidding? |
| Frontier Pact | Open Survey / Contested Gradient | Small territory/supply prototype | Does network control matter more than raw territory and avoid snowballing? |
| FRACTURE | Hidden Charters / secret doctrine | Small FFA scenario later | Can hidden objectives be inferred and countered without random guessing? |

Do not fold mechanics from different rows into one ruleset just to increase feature count. Compare them with the same test questions and preserve the losing prototypes as research evidence.

## Theme contract

The preferred theme is **a contested living atlas**: factions compete through chartered surveys to establish temporary claims, access, and stewardship on a changing planet.

Each new feature should pass this chain:

**World fact → player-facing meaning → visible affordance → explicit rule → counterplay → feedback.**

Visual or narrative details may remain cosmetic. If a biome or seasonal cycle affects the rules, the game must explain precisely how and make the effect visible before it matters.

## Faction guidance

The four current faction concepts (The Measure, The Ground, The Passage, The Revision) should first be distinct in philosophy, visual language, and story. Start with symmetric competitive rules. Introduce mechanical asymmetry only when the core loop has a stable balance baseline, and give every faction a readable counterplay path.

## Mode approval criteria

A mode should not enter implementation just because it sounds fun. It needs:
1. a one-sentence player promise;
2. a precise objective and end condition;
3. a documented difference from the existing mode;
4. a reason it cannot be expressed as a cheaper mutator or scenario;
5. a player-count and matchmaking plan;
6. a balance/readability test plan;
7. a clear counterplay and anti-kingmaking assessment;
8. a theme connection that enriches rather than obscures its rules.
