# Live Operations and Support

A small project must not promise a live service it cannot sustainably operate.

## Operational workload
Online ranked play creates account support, match disputes, bug triage, abuse review, moderation, incident response, monitoring, backups, ruleset communication, tournaments and release management. Scope must match actual staffing; do not promise 24/7 moderation without qualified coverage.

## Support categories
Login/recovery; match result/disconnect; suspected exploit; safety report; accessibility issue; payment issue only if payments exist; technical bug; feedback. Each needs an owner, evidence requirements, privacy boundary and escalation path. Never request passwords or session tokens.

## Incident severity
- Critical: integrity compromise, personal-data exposure, widespread outage, active safety threat.
- High: major feature failure or corrupted class of matches.
- Medium: localized issue with workaround.
- Low: cosmetic/non-blocking defect.

Response: acknowledge and scope; assign owner; stop harm; preserve necessary diagnostics; communicate honestly; recover; verify; document lessons. Never fabricate a ranked result when integrity is uncertain.

## Runbooks and releases
A runbook defines trigger, impact, severity, authorized/forbidden actions, escalation, player communication, recovery verification and incident record. Keep routine releases separate from emergency procedures. Use isolated development, preview/staging and production environments. Record exact build/rules version, validate migrations and replay compatibility, stage cohorts when possible, monitor player-impact metrics and retain rollback paths. A kill switch needs an owner and rehearsal.

## Community and competitive operations
Separate bug, suggestion and safety reports. Before tournaments/seasons define rules/version, scheduling, seeding/tie-break, forfeit/disconnect, result verification, replay access, dispute handling, emergency pause, organizer permissions and player communication. A manual event can test demand before automation.

## Operations dashboard
Service availability, active rooms, match creation failures, command latency, reconnect outcomes, invalid command rates, result persistence failures, replay errors, support categories and moderation backlog. Every metric needs an owner and action.

Sources: Google SRE canarying https://sre.google/workbook/canarying-releases/; monitoring https://sre.google/sre-book/monitoring-distributed-systems/; OWASP https://cheatsheetseries.owasp.org/cheatsheets/WebSocket_Security_Cheat_Sheet.html
