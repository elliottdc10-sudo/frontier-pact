import { getLegacyNeighborIds } from "./legacy-map";
import { areLegacyFactionsHostile } from "./relationships";
import { getLegacySuppliedRegionIds } from "./supply";
import type { AiFactionId, MatchState } from "./types";

export interface LegacyAiEvent {
  type: "ai-recruited" | "ai-march-launched";
  faction: AiFactionId;
  regionId: number;
  units: number;
  targetRegionId?: number;
}

function isLegacyFactionActive(state: MatchState, faction: AiFactionId): boolean {
  return state.mode !== "duel" || faction === "red";
}

function getLegacyTargetValue(state: MatchState, regionId: number): number {
  const region = state.regions[regionId];
  if (!region) return Number.NEGATIVE_INFINITY;

  return (
    (region.capital ? 100 : 0) +
    (region.owner === "neutral" ? 18 : region.owner === "player" ? 30 : 10) +
    (region.depot ? 6 : 0) -
    region.units * 0.45 -
    region.fort * 2
  );
}

export function takeLegacyAiTurn(state: MatchState, faction: AiFactionId): LegacyAiEvent[] {
  if (!isLegacyFactionActive(state, faction)) return [];

  const owned = state.regions.filter((region) => region.owner === faction);
  if (owned.length === 0) return [];

  const supplied = getLegacySuppliedRegionIds(state, faction);
  const income = state.regions
    .filter((region) => region.owner === faction && supplied.has(region.id))
    .reduce((total, region) => total + (region.depot ? 5 : 2), 0);

  state.aiFunds[faction] += income;
  const events: LegacyAiEvent[] = [];

  if (state.aiFunds[faction] > 30) {
    const base = owned
      .filter((region) => supplied.has(region.id))
      .sort((first, second) => second.units - first.units)[0];

    if (base && base.units < 34) {
      base.units += 7;
      state.aiFunds[faction] -= 30;
      events.push({
        type: "ai-recruited",
        faction,
        regionId: base.id,
        units: 7,
      });
    }
  }

  if (state.tick % 3 !== 0) return events;

  const currentSupplied = getLegacySuppliedRegionIds(state, faction);
  const bases = owned
    .filter((region) => region.owner === faction && region.units > 13 && currentSupplied.has(region.id))
    .sort((first, second) => second.units - first.units);

  for (const base of bases) {
    const options = getLegacyNeighborIds(base.id)
      .map((regionId) => state.regions[regionId])
      .filter((region): region is NonNullable<typeof region> =>
        Boolean(region && areLegacyFactionsHostile(state.mode, faction, region.owner)),
      )
      .sort(
        (first, second) =>
          getLegacyTargetValue(state, second.id) -
          getLegacyTargetValue(state, first.id),
      );

    const destination = options[0];
    if (!destination) continue;

    const send = Math.floor(base.units * 0.42);
    if (send < 5) continue;

    base.units -= send;
    state.marches.push({
      from: base.id,
      to: destination.id,
      owner: faction,
      units: send,
      // New orders are created after the tick's existing marches resolve.
      // They therefore receive the same two full subsequent ticks as player orders.
      eta: 2,
    });
    events.push({
      type: "ai-march-launched",
      faction,
      regionId: base.id,
      targetRegionId: destination.id,
      units: send,
    });
    break;
  }

  return events;
}
