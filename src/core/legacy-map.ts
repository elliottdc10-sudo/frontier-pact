import type { RegionDefinition } from "./types";

const REGION_NAMES = [
  "Ashford", "Northwatch", "Greyfen", "Stonepass", "Dunmere",
  "Westreach", "Ironwood", "Marlowe", "Kingsfall", "Eastbank",
  "Briar Glen", "Red Hollow", "Longford", "Crownsedge", "Thornfield",
  "Highmere", "Goldcrest", "Fallow End", "Rookhaven", "Blackwater",
  "Oakridge", "Frostgate", "Sunfield", "Wolfsden", "Last Light",
] as const;

const TERRAIN_TYPES = [
  "Plains", "Forest", "Highlands", "Riverlands", "Farmland",
] as const;

export const LEGACY_STARTS = {
  player: 0,
  red: 4,
  gold: 20,
  violet: 24,
} as const;

export const LEGACY_EIGHT_UNIT_NEUTRAL_IDS = [6, 8, 12, 16, 18] as const;
export const LEGACY_FIVE_UNIT_NEUTRAL_IDS = [5, 14, 23] as const;

export const LEGACY_MAP: readonly RegionDefinition[] = Object.freeze(
  REGION_NAMES.map((name, id) =>
    Object.freeze({
      id,
      q: id % 5,
      r: Math.floor(id / 5),
      name,
      terrain: TERRAIN_TYPES[(id * 7 + Math.floor(id / 3)) % TERRAIN_TYPES.length]!,
    }),
  ),
);

function toAxial(region: Pick<RegionDefinition, "q" | "r">): { q: number; r: number } {
  return { q: region.q - Math.floor(region.r / 2), r: region.r };
}

export function areLegacyRegionsAdjacent(firstId: number, secondId: number): boolean {
  if (firstId === secondId) return false;

  const first = LEGACY_MAP[firstId];
  const second = LEGACY_MAP[secondId];
  if (!first || !second) return false;

  const a = toAxial(first);
  const b = toAxial(second);
  const dq = a.q - b.q;
  const dr = a.r - b.r;

  return Math.max(Math.abs(dq), Math.abs(dr), Math.abs(dq + dr)) === 1;
}

export function getLegacyNeighborIds(regionId: number): number[] {
  if (!LEGACY_MAP[regionId]) return [];
  return LEGACY_MAP
    .filter((region) => areLegacyRegionsAdjacent(regionId, region.id))
    .map((region) => region.id);
}
