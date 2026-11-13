# VORAVA Pre-Build 09 — UX, Accessibility and Interaction

**Status:** Quality requirement. Accessibility is not a post-launch polish task.

## 1. The map is an interactive interface

Map state includes ownership, objective, passability, routes, selection, threat, hidden information and upcoming changes. Decorative geography must not compete with tactical information. Define a consistent visual grammar before art production.

## 2. Redundant information channels

Essential meaning should not depend on one color:
- ownership: hue plus shape/glyph/label;
- threat: distinct outline or pattern plus icon;
- route: line style and direction/endpoint markers;
- selection: visible focus/selection outline;
- objective: stable icon and readable label;
- error/success: icon/text as well as color.

Do not use near-identical visual treatments for selection, threat and ownership. They represent different actions and states.

## 3. Keyboard and pointer parity

Primary actions must be focusable, have a logical tab order and a visible focus ring. Support standard activation, Escape behavior, accessible dialogs, keyboard map selection and alternatives to drag. Essential information cannot exist only on hover. Irreversible actions need confirmation or a clear undo/commit boundary.

WCAG 2.2 includes criteria relevant to focus appearance/obscuration, dragging movements and target size. Read the normative standard and test the real map task; a generic page score is not enough.

## 4. Color and contrast

Test interfaces over every biome, map texture, overlay and zoom scale. A color that passes contrast in a panel may disappear on a forest or water surface. Use grayscale, color-vision simulation and human review. Simulations diagnose potential problems but do not replace evaluation with affected users.

## 5. Motion and cognitive load

Respect reduced-motion preferences. Avoid constant idle movement and parallax that competes with tactical changes. Do not communicate permanent state only through a short animation. Keep the objective and current phase inspectable. Provide costs before commitment, explain invalid actions and allow the player to inspect a rule without losing time unless time pressure itself is a deliberate, tested mechanic.

## 6. Sound access

Audio cannot be the only cue for an essential state. Provide visual equivalents and separate volume categories. Browsers may block autoplay until a user gesture; audio activation should be explicit and failure should never block play.

## 7. Responsive layout

Do not shrink desktop UI until text is unreadable. Design intentional layouts for desktop, laptop, tablet and supported phone orientations. Phone support should not be promised for ranked until map interaction and information density are tested with touch. Provide alternatives to hover/drag.

## 8. Language and lore

Use plain rule labels and keep fictional terminology in optional lore or a glossary. “Route blocked this phase” is a rule. “The shoal has turned” can be its flavor text, but cannot replace the rule. Keep text outside image assets, support text expansion and avoid unexplained acronyms in the tutorial.

## 9. Accessibility test matrix

| Test | Acceptance |
|---|---|
| Keyboard-only | Complete a match without pointer |
| Screen reader | Controls, objective and state have useful names |
| Grayscale | Owner/threat/route remain distinct |
| CVD simulation | Critical states do not rely on hue alone |
| Reduced motion | State changes remain perceivable |
| Zoom/reflow | Controls stay visible and reachable |
| Touch | Primary actions avoid precision drag |
| Audio off | Essential information remains available |
| Localization | Layout tolerates longer strings |
| Error recovery | Failure has a clear explanation and next step |

## 10. Acceptance rule

Automated scans catch only part of accessibility defects. Pair them with manual keyboard, screen-reader, low-vision and usability testing. Accessibility decisions belong in the design system and action model, not a last-minute checklist.

## References
W3C WCAG 2.2: https://www.w3.org/TR/WCAG22/  
W3C WCAG 2.2 updates: https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/  
MDN Web Audio best practices: https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices  
MDN autoplay guide: https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay  
Scottish Government, map colour: https://designsystem.gov.scot/guidance/maps/using-colour-in-maps  
Game Accessibility Guidelines: https://gameaccessibilityguidelines.com/
