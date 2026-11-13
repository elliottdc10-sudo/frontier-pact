# VORAVA Pre-Build 11 — Browser Platform and Performance

**Status:** Platform requirements. No rendering framework or networking model is approved here.

## 1. Browser-first constraints

Plan for browser versions, hidden-tab throttling, page sleep, device pixel ratio, viewport variation, pointer/touch differences, GPU/memory limits, storage eviction, autoplay policies, network interruption, cache mismatch and extensions/content blockers. Strategy games may tolerate more latency than action games, but they cannot tolerate lost, duplicated or silently late commitments.

## 2. Explicit support matrix

Before production record minimum browser versions, desktop/tablet/phone scope, input devices, WebKit expectations, display scaling, unsupported-environment behavior and the actual test matrix. Avoid “modern browsers” as a vague promise.

## 3. Rendering options

| Approach | Strength | Cost/risk |
|---|---|---|
| DOM/SVG | Semantic controls, text, accessibility | Can become expensive with many animated elements |
| Canvas 2D | Flexible dense rendering | Must build accessible hit-testing/control layer |
| WebGL | Complex visual throughput | Shader, context-loss and accessibility burden |
| Hybrid | DOM controls plus graphics layer | More integration and state synchronization |

Choose by profiling representative scenes, not screenshots. Measure CPU, GPU, memory, input latency, text quality and assistive-technology access. Retain the simple renderer while it meets measured needs.

## 4. Performance budgets

Establish baseline on representative target devices. Track initial transfer/decoded assets, time to interactive, idle/peak memory, frame-time percentiles, main-thread long tasks, input-to-feedback latency, reconnect time, map draw cost and bundle size. Optimize worst supported devices, not only the developer's machine.

## 5. Hidden tabs and authoritative timing

Page Visibility and browser scheduling behavior mean timers and animation callbacks can be throttled or paused in background tabs. A client timer cannot be the authority for ranked deadlines.

The server owns phase, commitment deadline, command acceptance and resolution. When a page returns, it requests authoritative state and updates. The client may pause cosmetic interpolation but cannot pause or invent match time.

## 6. WebSocket is transport, not game logic

WebSocket supplies bidirectional messages; it does not solve authentication, authorization, idempotency, rate limits, reconnect, hidden-state filtering or persistence. Commands need stable client IDs; reconnect should restore a verified match state, not blindly resend every buffered action.

## 7. Audio, storage and offline

Audio may require a user gesture. Provide visible sound activation and handle rejected autoplay. Browser storage is suitable for preferences, cache and non-authoritative local records, not official ranked outcomes. Plan for quota failure, private browsing and cache/version mismatch. Offline tutorial/replay/map preview may help, but offline mode does not make live multiplayer reliable.

## 8. Responsive composition

Design distinct compositions for desktop, laptop, tablet landscape/portrait and supported phone orientations. Do not guarantee full ranked touch play until players can select accurately, inspect state and avoid accidental actions.

## 9. Acceptance tests

- [ ] hidden tab does not alter server deadline;
- [ ] reload restores an authenticated seat and snapshot;
- [ ] duplicate command cannot double-resolve;
- [ ] UI stays responsive at maximum expected map density;
- [ ] browser storage failure does not corrupt match state;
- [ ] audio is optional and never essential-only;
- [ ] selected render technology has fallback/context-loss behavior;
- [ ] target device budgets are measured and documented.

## References
MDN Page Visibility: https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API  
MDN WebSocket: https://developer.mozilla.org/en-US/docs/Web/API/WebSocket  
MDN Web Audio best practices: https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices  
MDN autoplay: https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay  
web.dev Core Web Vitals: https://web.dev/articles/vitals  
W3C WCAG 2.2: https://www.w3.org/TR/WCAG22/
