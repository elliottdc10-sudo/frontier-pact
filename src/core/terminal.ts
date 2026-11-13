import { areLegacyFactionsHostile, getLegacyTeamId } from "./relationships";
import type { MatchState } from "./types";

export type LegacyTerminalResult =
  | { outcome: "victory"; reason: "enemy-capital" | "territory-threshold" | "team-threshold" }
  | { outcome: "defeat"; reason: "capital-lost-and-no-territory" };

export function evaluateLegacyTerminalState(state: MatchState): LegacyTerminalResult | null {
  const playerRegions = state.regions.filter((region) => region.owner === "player").length;
  const alliedRegions = state.regions.filter(
    (region) =>
      region.owner !== "neutral" &&
      getLegacyTeamId(state.mode, region.owner) === getLegacyTeamId(state.mode, "player"),
  ).length;

  const enemyCapitalTaken = state.regions.some(
    (region) =>
      region.capital &&
      region.capitalFaction !== undefined &&
      areLegacyFactionsHostile(state.mode, region.capitalFaction, "player") &&
      getLegacyTeamId(state.mode, region.owner) === getLegacyTeamId(state.mode, "player") &&
      region.owner !== region.capitalFaction,
  );

  const playerCapitalLost = !state.regions.some(
    (region) =>
      region.capital &&
      region.capitalFaction === "player" &&
      region.owner === "player",
  );

  if (enemyCapitalTaken) return { outcome: "victory", reason: "enemy-capital" };
  if (playerRegions >= 15) return { outcome: "victory", reason: "territory-threshold" };
  if (state.mode === "teams" && alliedRegions >= 15) {
    return { outcome: "victory", reason: "team-threshold" };
  }
  const survivingSideRegions = state.mode === "teams" ? alliedRegions : playerRegions;
  if (playerCapitalLost && survivingSideRegions === 0) {
    return { outcome: "defeat", reason: "capital-lost-and-no-territory" };
  }

  return null;
}
