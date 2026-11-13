import { areLegacyRegionsAdjacent } from "./legacy-map";
import { areLegacyFactionsHostile } from "./relationships";
import { cloneLegacyV1State } from "./legacy-state";
import type { MatchState } from "./types";

export type LegacyPlayerCommand =
  | { type: "recruit"; regionId: number }
  | { type: "fortify"; regionId: number }
  | { type: "build-depot"; regionId: number }
  | { type: "march"; fromRegionId: number; toRegionId: number };

export type CommandRejectionReason =
  | "match-ended"
  | "unknown-region"
  | "not-player-owned"
  | "insufficient-gold"
  | "insufficient-manpower"
  | "fortification-cap"
  | "depot-already-built"
  | "not-adjacent"
  | "target-not-hostile"
  | "insufficient-garrison"
  | "would-empty-source";

export type CommandValidation =
  | { valid: true }
  | { valid: false; reason: CommandRejectionReason };

export type CommandApplication =
  | { applied: true; state: MatchState }
  | { applied: false; state: MatchState; reason: CommandRejectionReason };

export function validateLegacyPlayerCommand(
  state: MatchState,
  command: LegacyPlayerCommand,
): CommandValidation {
  if (state.ended) return { valid: false, reason: "match-ended" };

  if (command.type === "march") {
    const source = state.regions[command.fromRegionId];
    const target = state.regions[command.toRegionId];
    if (!source || !target) return { valid: false, reason: "unknown-region" };
    if (source.owner !== "player") return { valid: false, reason: "not-player-owned" };
    if (!areLegacyRegionsAdjacent(source.id, target.id)) {
      return { valid: false, reason: "not-adjacent" };
    }
    if (!areLegacyFactionsHostile(state.mode, "player", target.owner)) {
      return { valid: false, reason: "target-not-hostile" };
    }
    if (source.units < 8) return { valid: false, reason: "insufficient-garrison" };

    const send = Math.max(5, Math.floor(source.units * 0.6));
    if (send >= source.units) return { valid: false, reason: "would-empty-source" };
    return { valid: true };
  }

  const region = state.regions[command.regionId];
  if (!region) return { valid: false, reason: "unknown-region" };
  if (region.owner !== "player") return { valid: false, reason: "not-player-owned" };

  switch (command.type) {
    case "recruit":
      if (state.gold < 30) return { valid: false, reason: "insufficient-gold" };
      if (state.manpower < 12) return { valid: false, reason: "insufficient-manpower" };
      return { valid: true };
    case "fortify":
      if (state.gold < 45) return { valid: false, reason: "insufficient-gold" };
      if (region.fort >= 3) return { valid: false, reason: "fortification-cap" };
      return { valid: true };
    case "build-depot":
      if (state.gold < 55) return { valid: false, reason: "insufficient-gold" };
      if (region.depot) return { valid: false, reason: "depot-already-built" };
      return { valid: true };
  }
}

export function applyLegacyPlayerCommand(
  state: MatchState,
  command: LegacyPlayerCommand,
): CommandApplication {
  const validation = validateLegacyPlayerCommand(state, command);
  if (!validation.valid) return { applied: false, state, reason: validation.reason };

  const next = cloneLegacyV1State(state);

  if (command.type === "march") {
    const source = next.regions[command.fromRegionId];
    if (!source) return { applied: false, state, reason: "unknown-region" };
    const send = Math.max(5, Math.floor(source.units * 0.6));
    source.units -= send;
    next.marches.push({
      from: command.fromRegionId,
      to: command.toRegionId,
      owner: "player",
      units: send,
      eta: 2,
    });
    return { applied: true, state: next };
  }

  const region = next.regions[command.regionId];
  if (!region) return { applied: false, state, reason: "unknown-region" };

  switch (command.type) {
    case "recruit":
      next.gold -= 30;
      next.manpower -= 12;
      region.units += 12;
      break;
    case "fortify":
      next.gold -= 45;
      region.fort += 1;
      break;
    case "build-depot":
      next.gold -= 55;
      region.depot = true;
      break;
  }

  return { applied: true, state: next };
}
