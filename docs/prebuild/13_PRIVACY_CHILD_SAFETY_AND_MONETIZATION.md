# VORAVA Pre-Build 13 — Privacy, Child Safety and Monetization

**Status:** Planning checklist, not legal advice. No monetization during core-loop research.  
**Review date:** 13 November 2026.

## 1. Privacy by design

For every field record purpose, source, access, retention, deletion, vendor sharing and risk. Collect only what is necessary. Prefer pseudonymous account IDs and aggregate telemetry. Avoid real name, school, precise location, contact list, voice recordings and unnecessary device fingerprints. Separate research telemetry, replay content, moderation evidence and operational diagnostics.

A match replay can reveal decisions, tactics and private information. Treat private replays as sensitive game data. Define who can access them, whether public sharing is delayed, how deletion works and how long raw events remain available.

## 2. Accounts and identity

A guest path can reduce first-session friction. Persistent identity may later be needed for ranked results or saved records. Define pseudonymous public display name, private account ID, recovery, session revocation, rate-limited registration, deletion and guest conversion. Never expose recovery details to opponents. Do not require public contact details or real-world names for ordinary play.

## 3. Children and teens: current regulatory source trail

Assume minors may encounter the game unless audience and distribution policy are narrowed and reviewed. Safer defaults:
- no location sharing;
- no real-name requirement;
- no unsolicited stranger DMs;
- no voice chat in the initial release;
- no open uploads before moderation capacity exists;
- accessible block/report controls;
- high privacy defaults;
- no engagement reminders designed to pressure a child to return;
- minimal personal data collection.

**U.S. COPPA update:** The FTC's amended COPPA Rule was published in the Federal Register on 22 April 2025, became effective on 23 June 2025, and set 22 April 2026 as the general compliance date for the amendments (with specified exceptions in the rule). That compliance date has passed as of this document's review date. Applicability depends on whether the service is child-directed or has actual knowledge it collects personal information from children under 13, and on the facts of the service. Do not infer that every game is automatically covered or that a general privacy checklist proves compliance.

**Age assurance update:** In February 2026, the FTC issued a COPPA policy statement concerning certain age-verification technologies. It describes enforcement discretion under stated safeguards, including using age-assurance information only to determine age, retaining it no longer than necessary, limiting disclosure to appropriate service providers, clear notice, reasonable security and reasonable steps to assess accuracy. This is a policy statement, not a blanket exemption or a substitute for reviewing the current Rule and the precise circumstances. Age assurance itself can create sensitive-data risk; minimizing data is still essential.

**UK Children's Code:** The ICO describes apps, games and online services as potential in-scope services where children are likely to access them. The Code includes high-privacy defaults, data minimization, controls for children and parents/carers, and limits on unnecessary location tracking. Whether a particular service is in scope requires legal assessment.

Primary references:
- FTC amended COPPA Rule, Federal Register (22 Apr 2025): https://www.govinfo.gov/content/pkg/FR-2025-04-22/html/2025-05904.htm
- FTC COPPA compliance FAQs: https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions
- FTC age-verification policy statement (Feb 2026): https://www.ftc.gov/news-events/news/press-releases/2026/02/ftc-issues-coppa-policy-statement-incentivize-use-age-verification-technologies-protect-children
- ICO, Introduction to the Children's Code: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/introduction-to-the-childrens-code/
- ICO, Children's Code overview: https://ico.org.uk/for-the-public/the-children-s-code-and-childrens-online-privacy/

Obtain qualified privacy/legal review before collecting personal information from children or launching broadly.

## 4. User-generated content and moderation

Free-form chat, bios, images, custom maps and uploads create moderation obligations. Before adding UGC, define content rules, reporting, triage, severity, response targets, evidence retention, appeals, repeat-offender policy and privacy controls. A report button without an operational owner is decorative.

Start with structured actions and preset pings if these satisfy the actual rules. Do not build open text or voice merely because multiplayer games commonly have them.

## 5. Monetization policy

Initial playtests should be free of monetization. If monetization is considered later:
- no paid gameplay power, extra actions, resources or tactical information;
- no random paid rewards;
- transparent prices and confirmation;
- no fake scarcity or deceptive countdowns;
- earned cosmetics remain permanent;
- all cosmetics pass perceptual parity tests;
- purchase and refund support has a real owner.

Do not assume battle passes, loot boxes or premium currency are necessary. The Fieldbook can preserve player history without creating fear of missing out. Do not run manipulative monetization experiments on minors.

## 6. Legal and policy checkpoints

Before public launch obtain qualified review of trademark/name clearance, asset/music/font licenses, privacy/data handling, child/teen obligations, payment/refund rules, moderation, accessibility, platform terms, UGC/takedown policy, terms and community guidelines. This checklist is not legal advice and does not establish compliance.

## 7. Release gate

- [ ] Data inventory, purpose and retention/deletion reviewed.
- [ ] Vendor data flows and contractual responsibilities documented.
- [ ] Child/teen safety and legal applicability assessed for target regions.
- [ ] Account recovery and session revocation tested.
- [ ] Accessible block/report controls exist if players can contact one another.
- [ ] Replay privacy and hidden-information rules are documented.
- [ ] Legal/IP review complete for intended launch regions.
- [ ] Monetization remains off unless separately reviewed and approved.

## 8. References and evidence status

- FTC amended COPPA Rule (primary legal text): https://www.govinfo.gov/content/pkg/FR-2025-04-22/html/2025-05904.htm
- FTC COPPA FAQs (staff guidance; not binding on the Commission): https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions
- FTC February 2026 age-verification policy statement: https://www.ftc.gov/news-events/news/press-releases/2026/02/ftc-issues-coppa-policy-statement-incentivize-use-age-verification-technologies-protect-children
- ICO Children's Code: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/introduction-to-the-childrens-code/
- W3C WCAG 2.2: https://www.w3.org/TR/WCAG22/
- OWASP WebSocket Security: https://cheatsheetseries.owasp.org/cheatsheets/WebSocket_Security_Cheat_Sheet.html
- Toups et al. (2016), digital game collections: https://doi.org/10.1145/2967934.2968088
- Gibson et al. (2023), player experiences with microtransactions: https://doi.org/10.1016/j.chb.2023.107766

**Unresolved:** target jurisdictions, account model, age-assurance need, UGC policy, legal entity and whether monetization will ever be used.
