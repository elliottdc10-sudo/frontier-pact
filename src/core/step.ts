import { takeLegacyAiTurn, type LegacyAiEvent } from "./ai";
import { resolveLegacyMarchTickWithEvents, type LegacyCombatEvent } from "./combat";
import { cloneLegacyV1State } from "./legacy-state";
import { getLegacySuppliedRegionIds, calculateLegacyIncome } from "./supply";
import { evaluateLegacyTerminalState, type LegacyTerminalResult } from "./terminal";
import type { ActiveFactionId, MatchState } from "./types";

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


export function advanceLegacyV1Step(state: MatchState): LegacyStepResult {
  if (state.paused || state.ended) {
    return { state, events: [], terminal: null };
  }

  const next = cloneLegacyV1State(state);
  const events: LegacyStepEvent[] = [];
  next.tick += 1;

  // Resolve only marches that were already in flight at the start of this
  // tick. Orders launched below begin counting down on the next tick.
  const marchResolution = resolveLegacyMarchTickWithEvents(next);
  const working = marchResolution.state;
  events.push(...marchResolution.events);

  for (const faction of LEGACY_TURN_ORDER) {
    if (faction !== "player" && working.mode === "duel" && faction !== "red") continue;

    if (faction === "player") {
      const income = calculateLegacyIncome(working, faction);
      working.gold += income;
      working.manpower += Math.max(1, Math.floor(income / 3));
    } else {
      events.push(...takeLegacyAiTurn(working, faction));
    }
  }

  if (working.tick % 5 === 0) {
    for (const region of working.regions) {
      if (region.owner === "neutral" || region.capital) continue;
      const supplied = getLegacySuppliedRegionIds(working, region.owner);
      if (supplied.has(region.id)) region.units += 1;
    }
  }

  const terminal = evaluateLegacyTerminalState(working);
  if (terminal) {
    working.ended = true;
    working.paused = true;
    events.push({ type: "match-ended", result: terminal });
  }

  return { state: working, events, terminal };
}
