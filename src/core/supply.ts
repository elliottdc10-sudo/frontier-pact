import { getLegacyNeighborIds } from "./legacy-map";
import type { FactionId, MatchState } from "./types";

export function getLegacySuppliedRegionIds(state: MatchState, faction: FactionId): Set<number> {
  const capital = state.regions.find((region) => region.owner === faction && region.capital);
  if (!capital) return new Set<number>();

  const seen = new Set<number>([capital.id]);
  const pending = [capital.id];

  while (pending.length > 0) {
    const currentId = pending.pop();
    if (currentId === undefined) continue;

    for (const neighborId of getLegacyNeighborIds(currentId)) {
      const neighbor = state.regions[neighborId];
      if (neighbor?.owner === faction && !seen.has(neighborId)) {
        seen.add(neighborId);
        pending.push(neighborId);
      }
    }
  }

  return seen;
}

export function calculateLegacyIncome(state: MatchState, faction: FactionId): number {
  const supplied = getLegacySuppliedRegionIds(state, faction);
  return state.regions
    .filter((region) => region.owner === faction && supplied.has(region.id))
    .reduce((total, region) => total + (region.depot ? 5 : 2), 0);
}
