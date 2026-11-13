import { FACTION_IDS } from "./types";
import type { ActiveFactionId, MatchState } from "./types";

const ACTIVE_FACTIONS = new Set<ActiveFactionId>(["player", "red", "gold", "violet"]);
const VALID_FACTIONS = new Set<string>(FACTION_IDS);

export function getLegacyStateInvariantViolations(state: MatchState): string[] {
  const violations: string[] = [];

  if (!Number.isSafeInteger(state.tick) || state.tick < 0) {
    violations.push("tick must be a non-negative safe integer");
  }
  if (!Number.isSafeInteger(state.gold) || state.gold < 0) {
    violations.push("gold must be a non-negative safe integer");
  }
  if (!Number.isSafeInteger(state.manpower) || state.manpower < 0) {
    violations.push("manpower must be a non-negative safe integer");
  }

  for (const faction of ["red", "gold", "violet"] as const) {
    if (!Number.isSafeInteger(state.aiFunds[faction]) || state.aiFunds[faction] < 0) {
      violations.push(`AI funds for ${faction} must be a non-negative safe integer`);
    }
  }

  const seenIds = new Set<number>();
  for (const [index, region] of state.regions.entries()) {
    if (!Number.isSafeInteger(region.id) || region.id !== index || seenIds.has(region.id)) {
      violations.push(`region at array index ${index} must have a unique matching stable ID`);
    }
    seenIds.add(region.id);

    if (!VALID_FACTIONS.has(region.owner)) {
      violations.push(`region ${region.id} has an invalid owner`);
    }
    if (!Number.isSafeInteger(region.units) || region.units < 0) {
      violations.push(`region ${region.id} units must be a non-negative safe integer`);
    }
    if (!Number.isSafeInteger(region.fort) || region.fort < 0 || region.fort > 3) {
      violations.push(`region ${region.id} fortification must be an integer from 0 to 3`);
    }
    if (typeof region.depot !== "boolean" || typeof region.capital !== "boolean") {
      violations.push(`region ${region.id} flags must be boolean`);
    }
    if (region.capital && (!region.capitalFaction || !ACTIVE_FACTIONS.has(region.capitalFaction))) {
      violations.push(`capital region ${region.id} must retain its original active faction`);
    }
    if (region.capitalFaction !== undefined && !ACTIVE_FACTIONS.has(region.capitalFaction)) {
      violations.push(`region ${region.id} has an invalid original capital faction`);
    }
  }

  for (const [index, march] of state.marches.entries()) {
    if (!state.regions[march.from] || !state.regions[march.to]) {
      violations.push(`march ${index} references a missing region`);
    }
    if (!ACTIVE_FACTIONS.has(march.owner)) {
      violations.push(`march ${index} has an invalid faction owner`);
    }
    if (!Number.isSafeInteger(march.units) || march.units <= 0) {
      violations.push(`march ${index} units must be a positive safe integer`);
    }
    if (!Number.isSafeInteger(march.eta) || march.eta < 1) {
      violations.push(`march ${index} ETA must be a positive safe integer`);
    }
  }

  return violations;
}

export function assertLegacyStateInvariants(state: MatchState): void {
  const violations = getLegacyStateInvariantViolations(state);
  if (violations.length > 0) {
    throw new Error(`Invalid Legacy Prototype v1 state:\n- ${violations.join("\n- ")}`);
  }
}
