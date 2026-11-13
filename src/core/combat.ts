import { areLegacyFactionsHostile } from "./relationships";
import { cloneLegacyV1State } from "./legacy-state";
import type { ActiveFactionId, MatchState, PendingMarch, RegionState } from "./types";

export type LegacyCombatEvent =
  | {
      type: "march-reinforced";
      faction: ActiveFactionId;
      regionId: number;
      unitsAdded: number;
    }
  | {
      type: "region-captured";
      faction: ActiveFactionId;
      previousOwner: RegionState["owner"];
      regionId: number;
      survivingUnits: number;
    }
  | {
      type: "attack-repelled";
      faction: ActiveFactionId;
      regionId: number;
      survivingUnits: number;
    };

function resolveArrival(state: MatchState, march: PendingMarch): LegacyCombatEvent | null {
  const destination = state.regions[march.to];
  if (!destination) return null;

  if (
    destination.owner === march.owner ||
    !areLegacyFactionsHostile(state.mode, march.owner, destination.owner)
  ) {
    destination.units += march.units;
    return {
      type: "march-reinforced",
      faction: march.owner,
      regionId: destination.id,
      unitsAdded: march.units,
    };
  }

  const defense =
    destination.units +
    destination.fort * 9 +
    (destination.capital ? 24 : 0);

  if (march.units > defense) {
    const remaining = march.units - defense;
    const previousOwner = destination.owner;
    destination.owner = march.owner;
    // Defense already includes troop count and fort/capital bonuses. Keep
    // survivors as the literal troop remainder, without a second multiplier.
    destination.units = remaining;
    destination.fort = Math.max(0, destination.fort - 1);
    destination.depot = false;

    return {
      type: "region-captured",
      faction: march.owner,
      previousOwner,
      regionId: destination.id,
      survivingUnits: destination.units,
    };
  }

  // Forts and capitals absorb attack strength before troops are lost.
  // Defensive bonuses are not troops and must not inflate survivor counts.
  const defensiveBonus = destination.fort * 9 + (destination.capital ? 24 : 0);
  const damageToGarrison = Math.max(0, march.units - defensiveBonus);
  destination.units = Math.max(0, destination.units - damageToGarrison);
  return {
    type: "attack-repelled",
    faction: march.owner,
    regionId: destination.id,
    survivingUnits: destination.units,
  };
}

export interface LegacyMarchResolution {
  state: MatchState;
  events: LegacyCombatEvent[];
}

export function resolveLegacyMarchTickWithEvents(state: MatchState): LegacyMarchResolution {
  const next = cloneLegacyV1State(state);
  const events: LegacyCombatEvent[] = [];

  for (let index = next.marches.length - 1; index >= 0; index -= 1) {
    const march = next.marches[index];
    if (!march) continue;

    march.eta -= 1;
    if (march.eta <= 0) {
      const event = resolveArrival(next, march);
      if (event) events.push(event);
      next.marches.splice(index, 1);
    }
  }

  return { state: next, events };
}

export function resolveLegacyMarchTick(state: MatchState): MatchState {
  return resolveLegacyMarchTickWithEvents(state).state;
}

export function calculateLegacyDefense(region: RegionState): number {
  return region.units + region.fort * 9 + (region.capital ? 24 : 0);
}
