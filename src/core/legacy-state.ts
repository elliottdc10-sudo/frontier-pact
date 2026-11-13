import {
  LEGACY_EIGHT_UNIT_NEUTRAL_IDS,
  LEGACY_FIVE_UNIT_NEUTRAL_IDS,
  LEGACY_MAP,
  LEGACY_STARTS,
} from "./legacy-map";
import type { ActiveFactionId, AiFactionId, GameMode, MatchState, RegionState } from "./types";

const AI_FACTIONS: readonly AiFactionId[] = ["red", "gold", "violet"];

export function createLegacyV1State(mode: GameMode = "ffa"): MatchState {
  const regions: RegionState[] = LEGACY_MAP.map((definition) => ({
    ...definition,
    owner: "neutral",
    units: 0,
    fort: 0,
    depot: false,
    capital: false,
  }));

  const activeFactions: readonly ActiveFactionId[] =
    mode === "duel"
      ? ["player", "red"]
      : ["player", "red", "gold", "violet"];

  for (const faction of activeFactions) {
    const region = regions[LEGACY_STARTS[faction]];
    if (!region) throw new Error("Legacy start references a missing region.");

    region.owner = faction;
    region.capital = true;
    region.capitalFaction = faction;
    region.units = 42;
  }

  for (const id of LEGACY_EIGHT_UNIT_NEUTRAL_IDS) {
    const region = regions[id];
    if (region) region.units = 8;
  }

  for (const id of LEGACY_FIVE_UNIT_NEUTRAL_IDS) {
    const region = regions[id];
    if (region) region.units = 5;
  }

  return {
    mode,
    tick: 0,
    gold: 120,
    manpower: 80,
    paused: false,
    ended: false,
    regions,
    marches: [],
    aiFunds: Object.fromEntries(AI_FACTIONS.map((faction) => [faction, 70])) as Record<AiFactionId, number>,
  };
}

export function cloneLegacyV1State(state: MatchState): MatchState {
  return {
    ...state,
    regions: state.regions.map((region) => ({ ...region })),
    marches: state.marches.map((march) => ({ ...march })),
    aiFunds: { ...state.aiFunds },
  };
}
