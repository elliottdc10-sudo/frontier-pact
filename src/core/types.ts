export const FACTION_IDS = ["player", "red", "gold", "violet", "neutral"] as const;

export type FactionId = (typeof FACTION_IDS)[number];
export type ActiveFactionId = Exclude<FactionId, "neutral">;
export type AiFactionId = Exclude<ActiveFactionId, "player">;
export type GameMode = "ffa" | "duel" | "teams";

export interface RegionDefinition {
  readonly id: number;
  readonly q: number;
  readonly r: number;
  readonly name: string;
  readonly terrain: string;
}

export interface RegionState extends RegionDefinition {
  owner: FactionId;
  units: number;
  fort: number;
  depot: boolean;
  capital: boolean;
  capitalFaction?: ActiveFactionId;
}

export interface PendingMarch {
  from: number;
  to: number;
  owner: ActiveFactionId;
  units: number;
  eta: number;
}

export interface MatchState {
  mode: GameMode;
  tick: number;
  gold: number;
  manpower: number;
  paused: boolean;
  ended: boolean;
  regions: RegionState[];
  marches: PendingMarch[];
  aiFunds: Record<AiFactionId, number>;
}
