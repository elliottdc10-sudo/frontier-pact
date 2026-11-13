import { areLegacyFactionsHostile } from "./relationships";
import { cloneLegacyV1State } from "./legacy-state";
import type { MatchState, PendingMarch, RegionState } from "./types";

function resolveArrival(state: MatchState, march: PendingMarch): void {
  const destination = state.regions[march.to];
  if (!destination) return;

  if (
    destination.owner === march.owner ||
    !areLegacyFactionsHostile(state.mode, march.owner, destination.owner)
  ) {
    destination.units += march.units;
    return;
  }

  const defense =
    destination.units +
    destination.fort * 9 +
    (destination.capital ? 24 : 0);

  if (march.units > defense) {
    const remaining = march.units - defense;
    destination.owner = march.owner;
    destination.units = Math.max(2, Math.floor(remaining * 0.72));
    destination.fort = Math.max(0, destination.fort - 1);
    destination.depot = false;
  } else {
    destination.units = Math.max(1, Math.floor(defense - march.units * 0.65));
  }
}

export function resolveLegacyMarchTick(state: MatchState): MatchState {
  const next = cloneLegacyV1State(state);

  for (let index = next.marches.length - 1; index >= 0; index -= 1) {
    const march = next.marches[index];
    if (!march) continue;

    march.eta -= 1;
    if (march.eta <= 0) {
      resolveArrival(next, march);
      next.marches.splice(index, 1);
    }
  }

  return next;
}

export function calculateLegacyDefense(region: RegionState): number {
  return region.units + region.fort * 9 + (region.capital ? 24 : 0);
}
