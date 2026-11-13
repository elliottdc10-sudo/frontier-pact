# Privacy, Child Safety and Monetization

**Status:** Planning checklist, not legal advice. No monetization during core-loop research.

## Privacy
For every data field record purpose, source, access, retention, deletion, vendor sharing and risk. Collect only what is necessary. Prefer pseudonymous account IDs and aggregate telemetry. Avoid real name, school, precise location, contact list, voice recordings and unnecessary device fingerprints. Separate research telemetry, replay content, moderation evidence and operational diagnostics.

## Accounts
A guest path may reduce first-session friction. Persistent identity may later be needed for ranked results and saved records. Define pseudonymous display name, private account ID, recovery, session revocation, rate-limited registration, deletion and guest conversion. Never expose recovery details.

## Children and teens
Assume minors may encounter the game unless audience and distribution policy are narrowed and reviewed. Safer defaults: no location sharing, no real-name requirement, no unsolicited stranger DMs, no voice chat initially, no open uploads before moderation capacity, accessible block/report controls, high privacy defaults and no manipulative streak pressure.

U.S. COPPA may apply to child-directed services or services with actual knowledge of collecting personal information from children under 13. The UK ICO Age Appropriate Design Code applies to relevant services likely to be accessed by children in scope. Applicability requires legal review; this document is not legal advice.
- FTC: https://www.ftc.gov/business-guidance/privacy-security/childrens-privacy
- ICO: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/

## UGC and moderation
Free-form chat, bios, images, custom maps and uploads create moderation obligations. Before UGC, define content rules, reporting, triage, severity, response targets, evidence retention, appeals, repeat-offender policy and privacy controls. A report button without an operational owner is decorative.

## Monetization
Initial playtests should be free of monetization. If considered later: no paid gameplay power, no extra actions/resources/information, no random paid rewards, transparent prices, no fake scarcity/countdowns, earned cosmetics remain permanent, and all cosmetics pass perceptual parity tests. Do not assume battle passes, loot boxes or premium currency are necessary. The Fieldbook can preserve player history without FOMO.

## Legal checkpoints
Before launch obtain qualified review of trademark/name clearance, asset/music/font licenses, privacy/data handling, child/teen obligations, payment/refund rules, moderation, accessibility, platform terms, UGC/takedown policy, terms and community guidelines.

## Release gate
- [ ] Data inventory and retention/deletion reviewed.
- [ ] Child/teen safety assessment complete.
- [ ] Account recovery and session revocation tested.
- [ ] Accessible block/report controls exist.
- [ ] Legal/IP review complete for target regions.
- [ ] Monetization remains off unless separately approved.

References: FTC above; ICO above; WCAG 2.2 https://www.w3.org/TR/WCAG22/; OWASP WebSocket security https://cheatsheetseries.owasp.org/cheatsheets/WebSocket_Security_Cheat_Sheet.html; Toups et al. https://doi.org/10.1145/2967934.2968088; Gibson et al. https://doi.org/10.1016/j.chb.2023.107766
