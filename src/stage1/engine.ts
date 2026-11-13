import { LONG_WIND_V01 } from "../map/long-wind";
import type { StrategicMapEdge } from "../map/types";
import type {
  Stage1Action,
  Stage1ActionResult,
  Stage1MatchState,
  Stage1Model,
  Stage1Player,
  Stage1Scores,
} from "./types";

const PLAYERS: readonly Stage1Player[] = ["west", "east"];
const MATCH_ROUNDS = 12;
const OBJECTIVE_MAX_EDGES_PER_ACTION = 2;
const WEST_START = "start-west";
const EAST_START = "start-east";

function otherPlayer(player: Stage1Player): Stage1Player {
  return player === "west" ? "east" : "west";
}

function nodeIndex(nodeId: string): number {
  return LONG_WIND_V01.nodes.findIndex((node) => node.id === nodeId);
}

function edgeIndex(edgeId: string): number {
  return LONG_WIND_V01.edges.findIndex((edge) => edge.id === edgeId);
}

function cloneState(state: Stage1MatchState): Stage1MatchState {
  return {
    ...state,
    scores: { ...state.scores },
    regionInfluence: {
      west: [...state.regionInfluence.west],
      east: [...state.regionInfluence.east],
    },
    routeInfluence: {
      west: [...state.routeInfluence.west],
      east: [...state.routeInfluence.east],
    },
    teams: {
      west: [...state.teams.west],
      east: [...state.teams.east],
    },
  };
}

export function createStage1Match(
  model: Stage1Model,
  firstPlayer: Stage1Player = "west",
): Stage1MatchState {
  const regionInfluence = {
    west: LONG_WIND_V01.nodes.map(() => 0),
    east: LONG_WIND_V01.nodes.map(() => 0),
  };
  const westStartIndex = nodeIndex(WEST_START);
  const eastStartIndex = nodeIndex(EAST_START);
  if (westStartIndex < 0 || eastStartIndex < 0) throw new Error("Long Wind start nodes are missing.");
  regionInfluence.west[westStartIndex] = 1;
  regionInfluence.east[eastStartIndex] = 1;

  return {
    model,
    round: 1,
    firstPlayer,
    activePlayer: firstPlayer,
    turnInRound: 0,
    scores: { west: 0, east: 0 },
    finished: false,
    regionInfluence,
    routeInfluence: {
      west: LONG_WIND_V01.edges.map(() => 0),
      east: LONG_WIND_V01.edges.map(() => 0),
    },
    teams: {
      west: [WEST_START, WEST_START],
      east: [EAST_START, EAST_START],
    },
  };
}

export function getStage1RegionController(
  state: Stage1MatchState,
  nodeId: string,
): Stage1Player | null {
  if (nodeId === WEST_START) return "west";
  if (nodeId === EAST_START) return "east";
  const index = nodeIndex(nodeId);
  if (index < 0) return null;
  const west = state.regionInfluence.west[index] ?? 0;
  const east = state.regionInfluence.east[index] ?? 0;
  if (west > east) return "west";
  if (east > west) return "east";
  return null;
}

export interface ActiveRouteNetwork {
  readonly nodes: ReadonlySet<string>;
  readonly edges: ReadonlySet<string>;
}

export function getStage1ActiveRouteNetwork(
  state: Stage1MatchState,
  player: Stage1Player,
): ActiveRouteNetwork {
  const start = player === "west" ? WEST_START : EAST_START;
  const opponent = otherPlayer(player);
  const nodes = new Set<string>([start]);
  const edges = new Set<string>();
  const queue = [start];

  while (queue.length > 0) {
    const current = queue.shift();
    if (!current) continue;
    for (let index = 0; index < LONG_WIND_V01.edges.length; index += 1) {
      const edge = LONG_WIND_V01.edges[index];
      if (!edge || (edge.from !== current && edge.to !== current)) continue;
      const own = state.routeInfluence[player][index] ?? 0;
      const opposing = state.routeInfluence[opponent][index] ?? 0;
      if (own <= opposing) continue;
      edges.add(edge.id);
      const next = edge.from === current ? edge.to : edge.from;
      if (!nodes.has(next)) {
        nodes.add(next);
        queue.push(next);
      }
    }
  }
  return { nodes, edges };
}

function canPlaceRegionInfluence(
  state: Stage1MatchState,
  player: Stage1Player,
  regionId: string,
): boolean {
  const node = LONG_WIND_V01.nodes.find((candidate) => candidate.id === regionId);
  if (!node || node.kind === "start") return false;
  const index = nodeIndex(regionId);
  if (index < 0) return false;
  if ((state.regionInfluence[player][index] ?? 0) > 0) return true;

  return LONG_WIND_V01.edges.some((edge) => {
    const adjacent = edge.from === regionId ? edge.to : edge.to === regionId ? edge.from : null;
    return adjacent !== null && getStage1RegionController(state, adjacent) === player;
  });
}

function canPlaceRouteInfluence(
  state: Stage1MatchState,
  player: Stage1Player,
  edge: StrategicMapEdge,
): boolean {
  const network = getStage1ActiveRouteNetwork(state, player);
  return network.nodes.has(edge.from) || network.nodes.has(edge.to);
}

function validateObjectivePath(
  state: Stage1MatchState,
  player: Stage1Player,
  teamIndex: 0 | 1,
  path: readonly string[],
): { valid: true; destination: string } | { valid: false; reason: string } {
  if (path.length === 0) return { valid: false, reason: "empty-path" };
  const current = state.teams[player][teamIndex];
  if (path[0] !== current) return { valid: false, reason: "path-start-mismatch" };
  if (new Set(path).size !== path.length) return { valid: false, reason: "path-repeats-node" };
  for (const id of path) {
    if (!LONG_WIND_V01.nodes.some((node) => node.id === id)) {
      return { valid: false, reason: "unknown-node" };
    }
  }

  let traversedEdges = 0;
  for (let index = 1; index < path.length; index += 1) {
    const from = path[index - 1];
    const to = path[index];
    if (!from || !to) return { valid: false, reason: "invalid-path" };
    const edge = LONG_WIND_V01.edges.find((candidate) =>
      (candidate.from === from && candidate.to === to) ||
      (candidate.from === to && candidate.to === from),
    );
    if (!edge) return { valid: false, reason: "path-uses-missing-edge" };
    traversedEdges += 1;
  }
  if (traversedEdges > OBJECTIVE_MAX_EDGES_PER_ACTION) {
    return { valid: false, reason: "movement-range-exceeded" };
  }
  return { valid: true, destination: path[path.length - 1] ?? current };
}

export function calculateStage1RoundScore(state: Stage1MatchState): Stage1Scores {
  const score: Stage1Scores = { west: 0, east: 0 };

  if (state.model === "region") {
    for (const node of LONG_WIND_V01.nodes) {
      if (node.kind === "start") continue;
      const controller = getStage1RegionController(state, node.id);
      if (controller) score[controller] += 4;
    }
  } else if (state.model === "route") {
    score.west = getStage1ActiveRouteNetwork(state, "west").edges.size * 2;
    score.east = getStage1ActiveRouteNetwork(state, "east").edges.size * 2;
  } else {
    const objectives = LONG_WIND_V01.nodes.filter((node) => node.kind === "objective");
    for (const objective of objectives) {
      const westPresent = state.teams.west.includes(objective.id);
      const eastPresent = state.teams.east.includes(objective.id);
      if (westPresent && !eastPresent) score.west += 12;
      if (eastPresent && !westPresent) score.east += 12;
    }
  }

  return score;
}

function completeAction(state: Stage1MatchState): { state: Stage1MatchState; roundScored: boolean } {
  const next = cloneState(state);
  if (next.turnInRound === 0) {
    next.turnInRound = 1;
    next.activePlayer = otherPlayer(next.activePlayer);
    return { state: next, roundScored: false };
  }

  const roundScore = calculateStage1RoundScore(next);
  next.scores = {
    west: next.scores.west + roundScore.west,
    east: next.scores.east + roundScore.east,
  };
  if (next.round >= MATCH_ROUNDS) {
    next.finished = true;
    return { state: next, roundScored: true };
  }

  next.round += 1;
  next.turnInRound = 0;
  next.activePlayer = next.firstPlayer;
  return { state: next, roundScored: true };
}

export function applyStage1Action(
  state: Stage1MatchState,
  action: Stage1Action,
): Stage1ActionResult {
  if (state.finished) return { applied: false, state, reason: "match-finished" };
  const actor = state.activePlayer;
  const next = cloneState(state);

  if (state.model === "region") {
    if (action.type !== "place-region-influence") {
      return { applied: false, state, reason: "wrong-action-for-model" };
    }
    if (!canPlaceRegionInfluence(state, actor, action.regionId)) {
      return { applied: false, state, reason: "illegal-region-target" };
    }
    const index = nodeIndex(action.regionId);
    if (index < 0) return { applied: false, state, reason: "unknown-region" };
    next.regionInfluence[actor][index] = (next.regionInfluence[actor][index] ?? 0) + 1;
  } else if (state.model === "route") {
    if (action.type !== "place-route-influence") {
      return { applied: false, state, reason: "wrong-action-for-model" };
    }
    const index = edgeIndex(action.edgeId);
    const edge = LONG_WIND_V01.edges[index];
    if (index < 0 || !edge) return { applied: false, state, reason: "unknown-route" };
    if (!canPlaceRouteInfluence(state, actor, edge)) {
      return { applied: false, state, reason: "route-not-connected-to-active-network" };
    }
    next.routeInfluence[actor][index] = (next.routeInfluence[actor][index] ?? 0) + 1;
  } else {
    if (action.type !== "move-survey-team") {
      return { applied: false, state, reason: "wrong-action-for-model" };
    }
    const path = validateObjectivePath(state, actor, action.teamIndex, action.path);
    if (!path.valid) return { applied: false, state, reason: path.reason };
    next.teams[actor][action.teamIndex] = path.destination;
  }

  const completed = completeAction(next);
  return {
    applied: true,
    state: completed.state,
    actor,
    roundScored: completed.roundScored,
  };
}


export function findStage1Path(startId: string, targetId: string): string[] | null {
  if (!LONG_WIND_V01.nodes.some((node) => node.id === startId) ||
      !LONG_WIND_V01.nodes.some((node) => node.id === targetId)) return null;
  if (startId === targetId) return [startId];

  const distances = new Map<string, number>(LONG_WIND_V01.nodes.map((node) => [node.id, Number.POSITIVE_INFINITY]));
  const previous = new Map<string, string>();
  const visited = new Set<string>();
  distances.set(startId, 0);

  while (visited.size < LONG_WIND_V01.nodes.length) {
    let current: string | null = null;
    let best = Number.POSITIVE_INFINITY;
    for (const [id, distance] of distances) {
      if (!visited.has(id) && distance < best) {
        current = id;
        best = distance;
      }
    }
    if (current === null) break;
    if (current === targetId) break;
    visited.add(current);
    for (const edge of LONG_WIND_V01.edges) {
      if (edge.from !== current && edge.to !== current) continue;
      const next = edge.from === current ? edge.to : edge.from;
      const candidate = best + edge.weight;
      if (candidate < (distances.get(next) ?? Number.POSITIVE_INFINITY)) {
        distances.set(next, candidate);
        previous.set(next, current);
      }
    }
  }

  if (!Number.isFinite(distances.get(targetId) ?? Number.POSITIVE_INFINITY)) return null;
  const path = [targetId];
  let current = targetId;
  while (current !== startId) {
    const parent = previous.get(current);
    if (!parent) return null;
    path.unshift(parent);
    current = parent;
  }
  return path;
}

function findObjectivePathWithinRange(startId: string, targetId: string): string[] | null {
  if (!LONG_WIND_V01.nodes.some((node) => node.id === startId) ||
      !LONG_WIND_V01.nodes.some((node) => node.id === targetId)) return null;
  if (startId === targetId) return [startId];

  const queue: string[][] = [[startId]];
  const visited = new Set<string>([startId]);
  while (queue.length > 0) {
    const path = queue.shift();
    if (!path) continue;
    if (path.length - 1 >= OBJECTIVE_MAX_EDGES_PER_ACTION) continue;
    const current = path[path.length - 1];
    if (!current) continue;

    for (const edge of LONG_WIND_V01.edges) {
      if (edge.from !== current && edge.to !== current) continue;
      const next = edge.from === current ? edge.to : edge.from;
      if (visited.has(next)) continue;
      const nextPath = [...path, next];
      if (next === targetId) return nextPath;
      visited.add(next);
      queue.push(nextPath);
    }
  }
  return null;
}

export function getStage1LegalActions(state: Stage1MatchState): Stage1Action[] {
  if (state.finished) return [];
  const player = state.activePlayer;

  if (state.model === "region") {
    return LONG_WIND_V01.nodes
      .filter((node) => canPlaceRegionInfluence(state, player, node.id))
      .map((node) => ({ type: "place-region-influence" as const, regionId: node.id }));
  }

  if (state.model === "route") {
    return LONG_WIND_V01.edges
      .filter((edge) => canPlaceRouteInfluence(state, player, edge))
      .map((edge) => ({ type: "place-route-influence" as const, edgeId: edge.id }));
  }

  const actions: Stage1Action[] = [];
  for (const teamIndex of [0, 1] as const) {
    const current = state.teams[player][teamIndex];
    for (const node of LONG_WIND_V01.nodes) {
      const path = findObjectivePathWithinRange(current, node.id);
      if (!path) continue;
      const checked = validateObjectivePath(state, player, teamIndex, path);
      if (checked.valid) actions.push({ type: "move-survey-team", teamIndex, path });
    }
  }
  return actions;
}

export function getStage1Winner(
  state: Stage1MatchState,
): Stage1Player | "draw" | null {
  if (!state.finished) return null;
  if (state.scores.west > state.scores.east) return "west";
  if (state.scores.east > state.scores.west) return "east";
  return "draw";
}

export const STAGE1_MATCH_ROUNDS = MATCH_ROUNDS;
export const STAGE1_OBJECTIVE_MAX_EDGES_PER_ACTION = OBJECTIVE_MAX_EDGES_PER_ACTION;
export const STAGE1_RULESET_VERSION = "0.2.0";
export const STAGE1_PLAYERS = PLAYERS;
