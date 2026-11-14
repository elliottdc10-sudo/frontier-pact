import { LONG_WIND_V01 } from "../map/long-wind";
import { applyStage1Action, createStage1Match, getStage1Winner } from "./engine";
import { chooseStage1AgentAction, STAGE1_AGENT_IDS } from "./agents";
import type { Stage1AgentId } from "./agents";
import type { Stage1MatchState, Stage1Model, Stage1Player } from "./types";

export type Stage1InitiativePolicy = "fixed" | "alternating";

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
  initiative: { policy: Stage1InitiativePolicy; firstMoverWins: number | null; secondMoverWins: number | null; draws: number };
  seats: { westWins: number; eastWins: number; draws: number };
  selfPlay: Record<Stage1AgentId, { matches: number; westWins: number; eastWins: number; draws: number }>;
}

export interface Stage1TournamentReport {
  schemaVersion: 2;
  experiment: "stage1-diagnostic-baselines-v2";
  initiativePolicy: Stage1InitiativePolicy;
  map: { id: string; version: string };
  seedsPerPairing: number;
  models: Stage1TournamentModelReport[];
  limitations: string[];
}

export type Stage1TournamentOutcome = Stage1Player | "draw";

export interface Stage1OutcomeCounts {
  westWins: number;
  eastWins: number;
  draws: number;
}

export type Stage1OutcomeTransitionMatrix = Record<
  Stage1TournamentOutcome,
  Record<Stage1TournamentOutcome, number>
>;

export interface Stage1InitiativeComparisonModelReport {
  model: Stage1Model;
  pairedMatchCount: number;
  fixed: Stage1OutcomeCounts;
  alternating: Stage1OutcomeCounts;
  transitions: Stage1OutcomeTransitionMatrix;
}

export interface Stage1InitiativeComparisonReport {
  schemaVersion: 1;
  experiment: "stage1-fixed-vs-alternating-paired-v1";
  map: { id: string; version: string };
  seedsPerPairing: number;
  models: Stage1InitiativeComparisonModelReport[];
  limitations: string[];
}

interface MatchResult {
  winner: Stage1Player | "draw";
  scores: { west: number; east: number };
  actions: number;
}

export function getStage1InitiativeSchedule(
  firstPlayer: Stage1Player,
  policy: Stage1InitiativePolicy,
  rounds = 12,
): Stage1Player[] {
  if (!Number.isSafeInteger(rounds) || rounds < 1 || rounds > 100) {
    throw new Error("rounds must be an integer from 1 to 100.");
  }
  return Array.from({ length: rounds }, (_, index) =>
    policy === "alternating" && index % 2 === 1
      ? (firstPlayer === "west" ? "east" : "west")
      : firstPlayer,
  );
}

function runMatch(
  model: Stage1Model,
  westAgent: Stage1AgentId,
  eastAgent: Stage1AgentId,
  firstPlayer: Stage1Player,
  seed: number,
  initiativePolicy: Stage1InitiativePolicy,
): MatchResult {
  let state: Stage1MatchState = createStage1Match(model, firstPlayer);
  const initiativeSchedule = getStage1InitiativeSchedule(firstPlayer, initiativePolicy);
  let actions = 0;

  while (!state.finished) {
    const actor = state.activePlayer;
    const agent = actor === "west" ? westAgent : eastAgent;
    const action = chooseStage1AgentAction(state, agent, (seed ^ Math.imul(actions + 1, 0x9e3779b1)) >>> 0);
    if (!action) throw new Error(`No legal action: model=${model}, player=${actor}, round=${state.round}`);
    const result = applyStage1Action(state, action);
    if (!result.applied) throw new Error(`Agent returned illegal action: ${result.reason}`);
    state = result.state;
    if (result.roundScored && !state.finished) {
      const nextFirst = initiativeSchedule[state.round - 1];
      if (nextFirst && nextFirst !== state.firstPlayer) {
        state = { ...state, firstPlayer: nextFirst, activePlayer: nextFirst };
      }
    }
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

function emptyOutcomeCounts(): Stage1OutcomeCounts {
  return { westWins: 0, eastWins: 0, draws: 0 };
}

function emptyOutcomeTransitions(): Stage1OutcomeTransitionMatrix {
  const outcomes: Stage1TournamentOutcome[] = ["west", "east", "draw"];
  return Object.fromEntries(
    outcomes.map((fixedOutcome) => [
      fixedOutcome,
      Object.fromEntries(outcomes.map((alternatingOutcome) => [alternatingOutcome, 0])),
    ]),
  ) as Stage1OutcomeTransitionMatrix;
}

function recordOutcome(counts: Stage1OutcomeCounts, outcome: Stage1TournamentOutcome): void {
  if (outcome === "draw") counts.draws += 1;
  else if (outcome === "west") counts.westWins += 1;
  else counts.eastWins += 1;
}

interface Stage1TournamentFixture {
  west: Stage1AgentId;
  east: Stage1AgentId;
  first: Stage1Player;
  seed: number;
}

function getStage1TournamentFixtures(seedsPerPairing: number): Stage1TournamentFixture[] {
  const agentPairs: [Stage1AgentId, Stage1AgentId][] = [];
  for (let i = 0; i < STAGE1_AGENT_IDS.length; i += 1) {
    for (let j = i; j < STAGE1_AGENT_IDS.length; j += 1) {
      agentPairs.push([STAGE1_AGENT_IDS[i]!, STAGE1_AGENT_IDS[j]!]);
    }
  }

  const fixtures: Stage1TournamentFixture[] = [];
  for (const [agentA, agentB] of agentPairs) {
    const pairFixtures: Omit<Stage1TournamentFixture, "seed">[] =
      agentA === agentB
        ? [{ west: agentA, east: agentB, first: "west" }, { west: agentA, east: agentB, first: "east" }]
        : [
            { west: agentA, east: agentB, first: "west" },
            { west: agentA, east: agentB, first: "east" },
            { west: agentB, east: agentA, first: "west" },
            { west: agentB, east: agentA, first: "east" },
          ];

    for (let seed = 1; seed <= seedsPerPairing; seed += 1) {
      for (const fixture of pairFixtures) fixtures.push({ ...fixture, seed });
    }
  }
  return fixtures;
}

function makeModelReport(model: Stage1Model, seeds: number, initiativePolicy: Stage1InitiativePolicy): Stage1TournamentModelReport {
  const agents = Object.fromEntries(STAGE1_AGENT_IDS.map((id) => [id, emptyStats()])) as Record<Stage1AgentId, Stage1AgentStats>;
  const selfPlay = Object.fromEntries(STAGE1_AGENT_IDS.map((id) => [id, { matches: 0, westWins: 0, eastWins: 0, draws: 0 }])) as Stage1TournamentModelReport["selfPlay"];
  const initiative = { firstMoverWins: 0, secondMoverWins: 0, draws: 0 };
  const seats = { westWins: 0, eastWins: 0, draws: 0 };
  let matchCount = 0;

  for (const fixture of getStage1TournamentFixtures(seeds)) {
    const result = runMatch(model, fixture.west, fixture.east, fixture.first, fixture.seed, initiativePolicy);
    matchCount += 1;
    if (result.actions !== 24 || result.scores.west > 432 || result.scores.east > 432) {
      throw new Error(`Stage 1 match contract violated: ${model}, seed ${fixture.seed}`);
    }

    if (result.winner === "draw") {
      initiative.draws += 1;
      seats.draws += 1;
    } else {
      if (initiativePolicy === "fixed") {
        if (result.winner === fixture.first) initiative.firstMoverWins += 1;
        else initiative.secondMoverWins += 1;
      }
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

  return {
    model,
    matchCount,
    agents,
    initiative: {
      policy: initiativePolicy,
      firstMoverWins: initiativePolicy === "fixed" ? initiative.firstMoverWins : null,
      secondMoverWins: initiativePolicy === "fixed" ? initiative.secondMoverWins : null,
      draws: initiative.draws,
    },
    seats,
    selfPlay,
  };
}

export function runStage1InitiativeComparison(
  seedsPerPairing = 8,
): Stage1InitiativeComparisonReport {
  if (!Number.isSafeInteger(seedsPerPairing) || seedsPerPairing < 1 || seedsPerPairing > 500) {
    throw new Error("seedsPerPairing must be an integer from 1 to 500.");
  }

  const models = (["region", "route", "objective"] as const).map((model) => {
    const fixed = emptyOutcomeCounts();
    const alternating = emptyOutcomeCounts();
    const transitions = emptyOutcomeTransitions();
    let pairedMatchCount = 0;

    for (const fixture of getStage1TournamentFixtures(seedsPerPairing)) {
      const fixedResult = runMatch(model, fixture.west, fixture.east, fixture.first, fixture.seed, "fixed");
      const alternatingResult = runMatch(model, fixture.west, fixture.east, fixture.first, fixture.seed, "alternating");
      if (
        fixedResult.actions !== 24 ||
        alternatingResult.actions !== 24 ||
        fixedResult.scores.west > 432 ||
        fixedResult.scores.east > 432 ||
        alternatingResult.scores.west > 432 ||
        alternatingResult.scores.east > 432
      ) {
        throw new Error(`Stage 1 paired match contract violated: ${model}, seed ${fixture.seed}`);
      }
      recordOutcome(fixed, fixedResult.winner);
      recordOutcome(alternating, alternatingResult.winner);
      transitions[fixedResult.winner][alternatingResult.winner] += 1;
      pairedMatchCount += 1;
    }

    if (pairedMatchCount !== seedsPerPairing * 18) {
      throw new Error(`Unexpected paired fixture count for ${model}: ${pairedMatchCount}`);
    }

    return { model, pairedMatchCount, fixed, alternating, transitions };
  });

  return {
    schemaVersion: 1,
    experiment: "stage1-fixed-vs-alternating-paired-v1",
    map: { id: LONG_WIND_V01.id, version: LONG_WIND_V01.version },
    seedsPerPairing,
    models,
    limitations: [
      "Each fixed/alternating pair uses the same model, agents, seats, and seed; the changed turn order can still change later agent choices.",
      "Outcome transitions are descriptive and have no uncertainty intervals; this deterministic screen is not a statistical balance study.",
      "Agents are diagnostic baselines, not human proxies, and results apply only to Long Wind v0.1 and Stage 1 rules v0.2.0.",
      "Alternating initiative is experiment-only and does not change the active rules packets.",
    ],
  };
}

export function runStage1DiagnosticTournament(
  seedsPerPairing = 8,
  initiativePolicy: Stage1InitiativePolicy = "fixed",
): Stage1TournamentReport {
  if (!Number.isSafeInteger(seedsPerPairing) || seedsPerPairing < 1 || seedsPerPairing > 500) {
    throw new Error("seedsPerPairing must be an integer from 1 to 500.");
  }

  if (initiativePolicy !== "fixed" && initiativePolicy !== "alternating") {
    throw new Error("initiativePolicy must be fixed or alternating.");
  }

  return {
    schemaVersion: 2,
    experiment: "stage1-diagnostic-baselines-v2",
    initiativePolicy,
    map: { id: LONG_WIND_V01.id, version: LONG_WIND_V01.version },
    seedsPerPairing,
    models: (["region", "route", "objective"] as const).map((model) => makeModelReport(model, seedsPerPairing, initiativePolicy)),
    limitations: [
      "These policies are diagnostic baselines, not models of human strategy or skill.",
      "Win rates depend on this small, frozen agent pool and the exact v0.2.0 rules and Long Wind v0.1 map.",
      "Alternating initiative is an experiment-only order variant, not an approved change to the active rules packets.",
      "Simulation results cannot establish fun, comprehension, fairness, rematch intent, or ranked viability.",
      "Do not select a control model from these results alone; use them to find exploits and generate human-test hypotheses.",
    ],
  };
}
