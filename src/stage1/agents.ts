import { LONG_WIND_V01 } from "../map/long-wind";
import {
  applyStage1Action,
  calculateStage1RoundScore,
  getStage1ActiveRouteNetwork,
  getStage1LegalActions,
  getStage1RegionController,
} from "./engine";
import type { Stage1Action, Stage1MatchState, Stage1Player } from "./types";

export const STAGE1_AGENT_IDS = ["random-legal", "score-greedy", "frontier-expansion"] as const;
export type Stage1AgentId = (typeof STAGE1_AGENT_IDS)[number];

function other(player: Stage1Player): Stage1Player {
  return player === "west" ? "east" : "west";
}

function seededIndex(length: number, seed: number): number {
  if (length <= 1) return 0;
  let value = seed >>> 0;
  value = (value + 0x6d2b79f5) >>> 0;
  value = Math.imul(value ^ (value >>> 15), value | 1);
  value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
  value = (value ^ (value >>> 14)) >>> 0;
  return value % length;
}

function actionKey(action: Stage1Action): string {
  if (action.type === "place-region-influence") return `region:${action.regionId}`;
  if (action.type === "place-route-influence") return `route:${action.edgeId}`;
  return `team:${action.teamIndex}:${action.path.join("/")}`;
}

function scoreDifference(state: Stage1MatchState, player: Stage1Player): number {
  const score = calculateStage1RoundScore(state);
  return score[player] - score[other(player)];
}

function frontierValue(
  before: Stage1MatchState,
  after: Stage1MatchState,
  action: Stage1Action,
  player: Stage1Player,
): number {
  if (action.type === "place-region-influence") {
    const index = LONG_WIND_V01.nodes.findIndex((node) => node.id === action.regionId);
    const node = LONG_WIND_V01.nodes[index];
    if (!node || index < 0) return Number.NEGATIVE_INFINITY;
    const beforeController = getStage1RegionController(before, action.regionId);
    const afterController = getStage1RegionController(after, action.regionId);
    const own = before.regionInfluence[player][index] ?? 0;
    const enemy = before.regionInfluence[other(player)][index] ?? 0;
    const degree = LONG_WIND_V01.edges.filter((edge) => edge.from === action.regionId || edge.to === action.regionId).length;
    return (afterController === player && beforeController !== player ? 20 : 0)
      + (beforeController === null ? 5 : 0)
      + Math.min(4, Math.max(0, enemy - own)) * 1.5
      + degree * 0.25;
  }

  if (action.type === "place-route-influence") {
    const ownBefore = getStage1ActiveRouteNetwork(before, player);
    const ownAfter = getStage1ActiveRouteNetwork(after, player);
    const enemyBefore = getStage1ActiveRouteNetwork(before, other(player));
    const enemyAfter = getStage1ActiveRouteNetwork(after, other(player));
    return (ownAfter.edges.size - ownBefore.edges.size) * 5
      + (ownAfter.nodes.size - ownBefore.nodes.size) * 2
      - (enemyAfter.edges.size - enemyBefore.edges.size) * 5
      - (enemyAfter.nodes.size - enemyBefore.nodes.size) * 2;
  }

  const beforeScore = scoreDifference(before, player);
  const afterScore = scoreDifference(after, player);
  const destination = action.path[action.path.length - 1];
  const node = LONG_WIND_V01.nodes.find((candidate) => candidate.id === destination);
  const isObjective = node?.kind === "objective";
  const ownAtDestination = before.teams[player].includes(destination ?? "");
  const enemyAtDestination = before.teams[other(player)].includes(destination ?? "");
  const hopDistance = (start: string, targets: readonly string[]): number => {
    const targetSet = new Set(targets);
    if (targetSet.has(start)) return 0;
    const queue: { id: string; distance: number }[] = [{ id: start, distance: 0 }];
    const visited = new Set<string>([start]);
    while (queue.length > 0) {
      const current = queue.shift();
      if (!current) break;
      for (const edge of LONG_WIND_V01.edges) {
        const next = edge.from === current.id ? edge.to : edge.to === current.id ? edge.from : null;
        if (!next || visited.has(next)) continue;
        if (targetSet.has(next)) return current.distance + 1;
        visited.add(next);
        queue.push({ id: next, distance: current.distance + 1 });
      }
    }
    return Number.POSITIVE_INFINITY;
  };
  const availableObjectives = LONG_WIND_V01.nodes
    .filter((candidate) => candidate.kind === "objective")
    .map((candidate) => candidate.id)
    .filter((id) => !before.teams[player].includes(id) || before.teams[other(player)].includes(id));
  const start = action.path[0] ?? "";
  const destinationHopDistance = hopDistance(destination ?? "", availableObjectives);
  const originHopDistance = hopDistance(start, availableObjectives);
  const approachGain = Number.isFinite(originHopDistance) && Number.isFinite(destinationHopDistance)
    ? originHopDistance - destinationHopDistance
    : 0;
  return (afterScore - beforeScore) * 10
    + (isObjective && !ownAtDestination ? 2 : 0)
    + (isObjective && enemyAtDestination ? 1 : 0)
    + approachGain * 0.5;
}

function chooseByValue(
  state: Stage1MatchState,
  actions: readonly Stage1Action[],
  player: Stage1Player,
  seed: number,
  value: (action: Stage1Action, next: Stage1MatchState) => number,
): Stage1Action {
  const candidates = actions.map((action) => {
    const result = applyStage1Action(state, action);
    if (!result.applied) return { action, value: Number.NEGATIVE_INFINITY };
    return { action, value: value(action, result.state) };
  });
  const best = Math.max(...candidates.map((candidate) => candidate.value));
  const tied = candidates
    .filter((candidate) => Math.abs(candidate.value - best) < 0.000001)
    .sort((a, b) => {
      const left = actionKey(a.action);
      const right = actionKey(b.action);
      return left < right ? -1 : left > right ? 1 : 0;
    });
  return tied[seededIndex(tied.length, seed)]?.action ?? actions[0]!;
}

/**
 * Deterministic diagnostic policies for exposing obvious rule exploits.
 * These are not intended to model human skill or establish game quality.
 */
export function chooseStage1AgentAction(
  state: Stage1MatchState,
  agent: Stage1AgentId,
  seed: number,
): Stage1Action | null {
  const actions = getStage1LegalActions(state);
  if (actions.length === 0) return null;
  const player = state.activePlayer;

  if (agent === "random-legal") {
    const ordered = [...actions].sort((a, b) => {
      const left = actionKey(a);
      const right = actionKey(b);
      return left < right ? -1 : left > right ? 1 : 0;
    });
    return ordered[seededIndex(ordered.length, seed)] ?? actions[0] ?? null;
  }

  if (agent === "score-greedy") {
    return chooseByValue(state, actions, player, seed, (_action, next) => scoreDifference(next, player));
  }

  return chooseByValue(state, actions, player, seed, (action, next) =>
    frontierValue(state, next, action, player) + scoreDifference(next, player) * 0.01);
}
