# VORAVA Pre-Build 06 — Multiplayer, Social Systems and Matchmaking

**Status:** Architecture and product checklist. Most social features are deferred.

## 1. Multiplayer rules determine social experience

The rules define how one person can affect another. Specify wait time, acting order, disconnect, reconnect, surrender, rematch, communication, repeated opponents, parties, targeting and collusion before implementation.

## 2. Matchmaking is multi-objective

A matchmaker may balance skill, uncertainty, latency, queue population, format, party composition, rematch policy and blocks. These goals conflict: narrow skill bands improve expected balance but may create long waits; broad bands reduce queue time but increase mismatches. Explain search expansion honestly instead of presenting a knowingly broad match as equally fair.

Do not optimize only for 50% win rate. A player may improve while their win rate stays near 50% because they face stronger opponents. Rating progression and match quality are different.

## 3. Rating uncertainty

Glicko/Glicko-2 model both skill estimate and uncertainty, with volatility also relevant in Glicko-2. A new account should generally be treated as less certain than a stable account with many results. The correct parameters, rating period and player-pool assumptions need validation against VORAVA's actual match volume and format.

Do not copy constants from another title. Do not treat visible rank as the only matchmaker input. Keep rating estimate, uncertainty, public rank, queue range and seasonal standing logically distinct.

## 4. Disconnect and abandonment matrix

| Event | Match behavior | Integrity requirement |
|---|---|---|
| Brief network drop | Preserve match; allow reconnection | No duplicate actions |
| Browser tab hidden | Server-owned deadline continues or rules-defined pause | Browser timer is not authority |
| Page reload | Re-authenticate seat and restore snapshot | No new seat or duplicate command |
| Server crash | Recover verified state or mark match unresolved | Never invent result |
| Surrender | Resolve explicit surrender action | Published consequences |
| Timeout | Apply documented deterministic rule | No ambiguous adjudication |
| Desync/integrity failure | Freeze/recover/invalidate | Preserve evidence, protect players |

A reconnect window should fit the match pace. Too short punishes normal interruption; too long creates abuse and stall incentives. Set it through tests.

## 5. Communication scope

For a first competitive browser prototype, structured pings or contextual preset messages may provide enough communication. Free-form text and voice create harassment, impersonation, spam, social engineering and moderation obligations. If FRACTURE or diplomacy depends on negotiation, communication must be specified as a core rule and tested for fairness, accessibility and safety.

Minimum future controls: mute, block, report, clear conduct rules, rate limits and an escalation path. Do not require real name, school, location, contact details or linked social media.

## 6. FFA, coalitions and kingmaking

FFA introduces behaviors absent from pure 1v1:
- leader targeting and dogpiling;
- temporary alliances;
- retaliation and revenge play;
- kingmaking;
- external collusion;
- player elimination;
- non-winning players deciding who wins.

Do not add FFA simply because it is a popular format elsewhere. Test whether players can recover from targeting, whether alliances are legible, whether a losing player has agency and whether one player can decide the outcome while no longer having a plausible win path.

The diplomacy dataset by Peskov et al. is useful evidence about trust/deception in long-lived negotiation, but it is not a universal answer to FFA balance. Measure in VORAVA specifically.

## 7. Small first social feature set

Potential first features: invite link/private room; rematch offer; recent opponent with privacy controls; mute/block/report. Defer public messaging, clans, guilds, voice, social feed and open user profiles until moderation capacity exists.

## 8. Abuse and integrity signals

Smurfing, boosting, win trading, sandbagging, queue dodging, harassment, spam and collusion should be investigated with context. Automated signals are not proof. Shared households, schools or networks can produce correlated IP/device observations. Do not automatically ban based on one weak signal; provide policy, evidence standard and appeal.

## 9. Safety-by-default

Use pseudonymous identities, privacy settings, no location sharing, minimal profile fields, no stranger contact by default, accessible report/block tools and no user-generated uploads before moderation is ready. This is especially important if the product may be accessed by minors.

## References
Glickman, Glicko-2: https://glicko.net/glicko/glicko2.pdf  
Peskov et al. (2020), Diplomacy negotiation/deception dataset: https://aclanthology.org/2020.acl-main.353/  
FTC COPPA guidance: https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions  
ICO Children's Code: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/  
OWASP WebSocket Security: https://cheatsheetseries.owasp.org/cheatsheets/WebSocket_Security_Cheat_Sheet.html

**Unresolved:** rated formats, rating model, party rules, timeout, disconnect, chat, FFA and alliances.
