# VORAVA Pre-Build 10 — Visual, Audio, Narrative and Content Pipeline

**Status:** Production planning. Existing world, theme and cosmetic bibles remain the visual authorities.

## 1. Establish a visual grammar

Document visual meanings for faction/owner, neutral state, selected object, legal target, threat, route, objective, hidden information, upcoming change, and victory/loss/draw. Each has a token, icon/shape, contrast expectation, text alternative and animation policy.

Avoid decorative effects that resemble a tactical status. Use consistent grammar across tutorial, match, replay and result.

## 2. Readability at real map scale

Define minimum usable sizes for names, region labels, route lines, owner markers, objective icons, status symbols and costs. Test at target zoom and small laptop dimensions. A map that looks beautiful only at full size is not a successful tactical map.

## 3. Cosmetic parity is perceptual

Cosmetics must preserve:
- silhouettes, bounds and facing;
- owner and role recognition;
- movement/action timing;
- selection and hit areas;
- route/objective/readiness cues;
- contrast across every supported biome;
- particle footprint, glow, opacity and animation;
- important audio cues.

A skin that leaves stats untouched can still camouflage a unit or obscure a tactical marker. Compare every cosmetic with the default asset under real gameplay conditions and reject it if recognition worsens.

## 4. Motion and audio budget

Every animation should answer what changed, where, who caused it and whether attention is needed. Keep idle motion restrained. State should be visible before, during and after effects.

Define audio categories: UI selection/confirm/reject; phase; resource; objective/route; resolution; result; connection; ambience; music. Avoid a unique sound for every minor event. Every essential audio cue needs a visual equivalent, category volume and mute option. Record music and sound licenses.

## 5. Separate rules language from world language

VORAVA's contested-atlas theme can enrich map names, history and Fieldbook entries. But rule text must remain precise. Lore phrases may accompany rules, never replace them. Faction identities remain provisional and should begin visually/narratively differentiated while their competitive rules stay symmetric unless evidence supports asymmetry.

## 6. Asset manifest

For every asset record stable ID, source file, derivatives, creator/source, license/attribution, dimensions/format, content hash, color/theme variant, intended size, biome/faction use, accessibility notes and status. Keep generated previews separate from authoritative map data. A screenshot must never become the source of truth for graph topology.

## 7. Naming and IP checks

For every new name, check pronunciation, spelling, similarity to other gameplay terms, accidental collision with existing products/communities and likely future localization issues. Trademark/domain clearance requires qualified review before public launch; a design document does not perform legal clearance.

## 8. Production gate

- [ ] essential state visible without sound;
- [ ] effects do not obscure state;
- [ ] faction recognition uses redundant cues;
- [ ] cosmetics pass perceptual parity;
- [ ] provenance/license is recorded;
- [ ] map data and art are separate;
- [ ] rules terms are plain and consistent;
- [ ] Siltturn has no hidden ranked effect.

## References
Riot Games, Clarity in League: https://www.leagueoflegends.com/en-us/news/dev/clarity-in-league/  
Riot Games, VALORANT weapon skins: https://playvalorant.com/en-gb/news/dev/the-craft-and-fantasy-of-valorant-weapon-skins/  
W3C WCAG 2.2: https://www.w3.org/TR/WCAG22/  
VORAVA Theme Bible: ../VORAVA_THEME_BIBLE.md  
VORAVA World/Map Bible: ../VORAVA_WORLD_AND_MAP_PLAYABILITY_BIBLE.md  
VORAVA Cosmetic System: ../VORAVA_COSMETIC_SYSTEM.md
