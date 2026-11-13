import { LONG_WIND_V01 } from "../map/long-wind";
import { applyStage1Action, createStage1Match, getStage1Winner } from "./engine";
import { chooseStage1AgentAction, STAGE1_AGENT_IDS } from "./agents";
import type { Stage1AgentId } from "./agents";
import type { Stage1MatchState, Stage1Model, Stage1Player } from "./types";

export interface Stage1AgentStats {
  games: number;
  wins: number;
  draws: number;
  losses: number;
  scoreFor: number;
  scoreAgainst: number;
}

export interface Stage1TournamentModelReport {
  model: Stage1Model;
  matchCount: number;
  agents: Record<Stage1AgentId, Stage1AgentStats>;
  initiative: { firstMoverWins: number; secondMoverWins: number; draws: number };
  seats: { westWins: number; eastWins: number; draws: number };
  selfPlay: Record<Stage1AgentId, { matches: number; westWins: number; eastWins: number; draws: number }>;
}

export interface Stage1TournamentReport {
  schemaVersion: 1;
  experiment: "stage1-diagnostic-baselines-v1";
  map: { id: string; version: string };
  seedsPerPairing: number;
  models: Stage1TournamentModelReport[];
  limitations: string[];
}

interface MatchResult {
  winner: Stage1Player | "draw";
  scores: { west: number; east: number };
  actions: number;
}

function runMatch(
  model: Stage1Model,
  westAgent: Stage1AgentId,
  eastAgent: Stage1AgentId,
  firstPlayer: Stage1Player,
  seed: number,
): MatchResult {
  let state: Stage1MatchState = createStage1Match(model, firstPlayer);
  let actions = 0;

  while (!state.finished) {
    const actor = state.activePlayer;
    const agent = actor === "west" ? westAgent : eastAgent;
    const action = chooseStage1AgentAction(state, agent, (seed ^ Math.imul(actions + 1, 0x9e3779b1)) >>> 0);
    if (!action) throw new Error(`No legal action: model=${model}, player=${actor}, round=${state.round}`);
    const result = applyStage1Action(state, action);
    if (!result.applied) throw new Error(`Agent returned illegal action: ${result.reason}`);
    state = result.state;
    actions += 1;
    if (actions > 24) throw new Error(`Match exceeded 24 actions: model=${model}`);
  }

  const winner = getStage1Winner(state);
  if (!winner) throw new Error("Finished Stage 1 match has no winner or draw result.");
  return { winner, scores: { ...state.scores }, actions };
}

function emptyStats(): Stage1AgentStats {
  return { games: 0, wins: 0, draws: 0, losses: 0, scoreFor: 0, scoreAgainst: 0 };
}

function makeModelReport(model: Stage1Model, seeds: number): Stage1TournamentModelReport {
  const agents = Object.fromEntries(STAGE1_AGENT_IDS.map((id) => [id, emptyStats()])) as Record<Stage1AgentId, Stage1AgentStats>;
  const selfPlay = Object.fromEntries(STAGE1_AGENT_IDS.map((id) => [id, { matches: 0, westWins: 0, eastWins: 0, draws: 0 }])) as Stage1TournamentModelReport["selfPlay"];
  const initiative = { firstMoverWins: 0, secondMoverWins: 0, draws: 0 };
  const seats = { westWins: 0, eastWins: 0, draws: 0 };
  let matchCount = 0;

  const agentPairs: [Stage1AgentId, Stage1AgentId][] = [];
  for (let i = 0; i < STAGE1_AGENT_IDS.length; i += 1) {
    for (let j = i; j < STAGE1_AGENT_IDS.length; j += 1) {
      agentPairs.push([STAGE1_AGENT_IDS[i]!, STAGE1_AGENT_IDS[j]!]);
    }
  }

  for (const [agentA, agentB] of agentPairs) {
    const fixtures: { west: Stage1AgentId; east: Stage1AgentId; first: Stage1Player }[] =
      agentA === agentB
        ? [{ west: agentA, east: agentB, first: "west" }, { west: agentA, east: agentB, first: "east" }]
        : [
            { west: agentA, east: agentB, first: "west" },
            { west: agentA, east: agentB, first: "east" },
            { west: agentB, east: agentA, first: "west" },
            { west: agentB, east: agentA, first: "east" },
          ];

    for (let seed = 1; seed <= seeds; seed += 1) {
      for (const fixture of fixtures) {
        const result = runMatch(model, fixture.west, fixture.east, fixture.first, seed);
        matchCount += 1;
        if (result.actions !== 24 || result.scores.west > 432 || result.scores.east > 432) {
          throw new Error(`Stage 1 match contract violated: ${model}, seed ${seed}`);
        }

        if (result.winner === "draw") {
          initiative.draws += 1;
          seats.draws += 1;
        } else {
          if (result.winner === fixture.first) initiative.firstMoverWins += 1;
          else initiative.secondMoverWins += 1;
          if (result.winner === "west") seats.westWins += 1;
          else seats.eastWins += 1;
        }

        if (fixture.west === fixture.east) {
          const stats = selfPlay[fixture.west];
          stats.matches += 1;
          if (result.winner === "west") stats.westWins += 1;
          else if (result.winner === "east") stats.eastWins += 1;
          else stats.draws += 1;
          continue;
        }

        const westStats = agents[fixture.west];
        const eastStats = agents[fixture.east];
        westStats.games += 1;
        eastStats.games += 1;
        westStats.scoreFor += result.scores.west;
        westStats.scoreAgainst += result.scores.east;
        eastStats.scoreFor += result.scores.east;
        eastStats.scoreAgainst += result.scores.west;

        if (result.winner === "draw") {
          westStats.draws += 1;
          eastStats.draws += 1;
        } else if (result.winner === "west") {
          westStats.wins += 1;
          eastStats.losses += 1;
        } else {
          eastStats.wins += 1;
          westStats.losses += 1;
        }
      }
    }
  }

  return { model, matchCount, agents, initiative, seats, selfPlay };
}

export function runStage1DiagnosticTournament(seedsPerPairing = 8): Stage1TournamentReport {
  if (!Number.isSafeInteger(seedsPerPairing) || seedsPerPairing < 1 || seedsPerPairing > 500) {
    throw new Error("seedsPerPairing must be an integer from 1 to 500.");
  }

  return {
    schemaVersion: 1,
    experiment: "stage1-diagnostic-baselines-v1",
    map: { id: LONG_WIND_V01.id, version: LONG_WIND_V01.version },
    seedsPerPairing,
    models: (["region", "route", "objective"] as const).map((model) => makeModelReport(model, seedsPerPairing)),
    limitations: [
      "These policies are diagnostic baselines, not models of human strategy or skill.",
      "Win rates depend on this small, frozen agent pool and the exact v0.1 rules and map.",
      "Simulation results cannot establish fun, comprehension, fairness, rematch intent, or ranked viability.",
      "Do not select a control model from these results alone; use them to find exploits and generate human-test hypotheses.",
    ],
  };
}
