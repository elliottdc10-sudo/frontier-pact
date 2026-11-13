# VORAVA Pre-Build 12 — Backend, Security and Reliability

**Status:** Threat model and architecture checklist. Hosting is not selected.

## 1. Logical services, not premature microservices

The product may eventually need session/identity, lobby/match creation, authoritative room simulation, result/replay persistence, matchmaking, telemetry and limited admin/support functions. These can begin as modules in one service. Split deployables only when isolation, scaling or ownership makes the extra complexity worthwhile.

## 2. Trust boundaries

Treat every client message as untrusted. Validate session, match membership, seat, command schema, action legality, cost, target visibility, phase/deadline, duplicate ID and rate limits. The client is an input/output device. It must not author official score, ownership or result.

## 3. WebSocket security

OWASP highlights risks such as cross-site WebSocket hijacking, missing authentication, injection, denial of service and excessive logging. Plan for:
- TLS/WSS;
- strict Origin allowlist at handshake;
- authentication and per-message authorization;
- schema and payload-size validation;
- rate limiting and connection limits;
- heartbeat and idle cleanup;
- backpressure;
- command IDs and replay/duplicate protection;
- security event logs without recording secrets.

Never log cookies, auth tokens or hidden private information in public diagnostics.

## 4. Reliability and failure model

Define response for client drop, server crash, database outage, deployment during match, duplicate/out-of-order event, corrupt replay, failed migration, stale client, regional network loss and abusive traffic. For every case record detection, player impact, safe response, recovery, verification and data retained.

## 5. Persistence and idempotency

A completed match should be written once. Result, rating update and reward grants must be idempotent. A retry must not double a rating change or reward. If persistence fails, preserve a recoverable terminal state or mark unresolved rather than fabricating a result.

## 6. Observability without overcollection

Operational signals: match creation failure; connection failure/drop; command rejection reason; processing latency; state mismatch; reconnect; persistence; process memory/CPU; database saturation; queue wait and regional latency.

Keep diagnostics separate from research telemetry and replay. Avoid credentials, private chat, hidden objectives in public logs and unnecessary personal identifiers. Set access/retention rules.

## 7. Deployment and migration

Use development, preview/staging and production. Never expose production secrets to preview deployments. Every schema migration needs backward-compatibility review, backup/recovery, tested upgrade, rollback or forward-fix plan and replay compatibility check.

A match remains on the ruleset it started with until terminal state unless migration is an explicit, tested rule.

## 8. Backups

A backup is not proven until restored. Exercise restore outside production and verify accounts (if any), results, rating history, replay indexes, maps/rules versions and asset manifest. Define recovery point/time objectives only when actual player/data consequences are understood.

## 9. Cost model

Track concurrent rooms, CPU/memory per room, outbound bandwidth, database reads/writes, replay storage, telemetry volume, CDN/assets, logs, regional redundancy, backups and support/moderation labor. A free tier may have sleeping processes, execution limits or WebSocket restrictions; benchmark real match lifetime and reconnect before choosing.

## 10. Online playtest gate

- [ ] state/result are server-authoritative;
- [ ] origin and authentication checks are enforced;
- [ ] commands validate schema, authority, timing and legality;
- [ ] duplicate commands are idempotent;
- [ ] reconnect and snapshot recovery tested;
- [ ] hidden information never reaches unauthorized clients;
- [ ] rate limits and payload caps exist;
- [ ] replay/result writes are durable;
- [ ] rollback and backup restore rehearsed;
- [ ] diagnostics are actionable and privacy-reviewed.

## References
OWASP WebSocket Security Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/WebSocket_Security_Cheat_Sheet.html  
Google SRE Workbook, canarying releases: https://sre.google/workbook/canarying-releases/  
Google SRE, monitoring distributed systems: https://sre.google/sre-book/monitoring-distributed-systems/  
MDN WebSocket: https://developer.mozilla.org/en-US/docs/Web/API/WebSocket  
Existing VORAVA roadmap: ../BUILD_ROADMAP.md
