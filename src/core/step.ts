import { takeLegacyAiTurn, type LegacyAiEvent } from "./ai";
import { resolveLegacyMarchTickWithEvents, type LegacyCombatEvent } from "./combat";
import { cloneLegacyV1State } from "./legacy-state";
import { getLegacySuppliedRegionIds, calculateLegacyIncome } from "./supply";
import { evaluateLegacyTerminalState, type LegacyTerminalResult } from "./terminal";
import type { ActiveFactionId, AiFactionId, MatchState } from "./types";

export type LegacyStepEvent =
  | LegacyAiEvent
  | LegacyCombatEvent
  | { type: "match-ended"; result: LegacyTerminalResult };

export interface LegacyStepResult {
  state: MatchState;
  events: LegacyStepEvent[];
  terminal: LegacyTerminalResult | null;
}

const LEGACY_TURN_ORDER: readonly ActiveFactionId[] = [
  "player",
  "red",
  "gold",
  "violet",
];

const AI_FACTIONS: readonly AiFactionId[] = ["red", "gold", "violet"];

export function advanceLegacyV1Step(state: MatchState): LegacyStepResult {
  if (state.paused || state.ended) {
    return { state, events: [], terminal: null };
  }

  const next = cloneLegacyV1State(state);
  const events: LegacyStepEvent[] = [];
  next.tick += 1;

  for (const faction of LEGACY_TURN_ORDER) {
    if (faction !== "player" && next.mode === "duel" && faction !== "red") continue;

    if (faction === "player") {
      const income = calculateLegacyIncome(next, faction);
      next.gold += income;
      next.manpower += Math.max(1, Math.floor(income / 3));
    } else {
      events.push(...takeLegacyAiTurn(next, faction));
    }
  }

  if (next.tick % 5 === 0) {
    for (const region of next.regions) {
      if (region.owner === "neutral" || region.capital) continue;
      const supplied = getLegacySuppliedRegionIds(next, region.owner);
      if (supplied.has(region.id)) region.units += 1;
    }
  }

  const marchResolution = resolveLegacyMarchTickWithEvents(next);
  const resolved = marchResolution.state;
  events.push(...marchResolution.events);

  const terminal = evaluateLegacyTerminalState(resolved);
  if (terminal) {
    resolved.ended = true;
    resolved.paused = true;
    events.push({ type: "match-ended", result: terminal });
  }

  return { state: resolved, events, terminal };
}
