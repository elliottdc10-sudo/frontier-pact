import type { FactionId, GameMode } from "./types";

export function getLegacyTeamId(mode: GameMode, faction: FactionId): string {
  if (mode === "teams") {
    if (faction === "player" || faction === "gold") return "allies";
    if (faction === "red" || faction === "violet") return "rivals";
  }

  return faction;
}

export function areLegacyFactionsHostile(
  mode: GameMode,
  first: FactionId,
  second: FactionId,
): boolean {
  return first !== second && getLegacyTeamId(mode, first) !== getLegacyTeamId(mode, second);
}
