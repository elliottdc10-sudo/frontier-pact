export type Stage1Player = "west" | "east";
export type Stage1Model = "region" | "route" | "objective";

export interface Stage1Scores {
  west: number;
  east: number;
}

export interface Stage1MatchState {
  model: Stage1Model;
  round: number;
  firstPlayer: Stage1Player;
  activePlayer: Stage1Player;
  turnInRound: 0 | 1;
  scores: Stage1Scores;
  finished: boolean;
  regionInfluence: Record<Stage1Player, number[]>;
  routeInfluence: Record<Stage1Player, number[]>;
  teams: Record<Stage1Player, [string, string]>;
}

export type Stage1Action =
  | { type: "place-region-influence"; regionId: string }
  | { type: "place-route-influence"; edgeId: string }
  | { type: "move-survey-team"; teamIndex: 0 | 1; path: string[] };

export type Stage1ActionResult =
  | { applied: true; state: Stage1MatchState; actor: Stage1Player; roundScored: boolean }
  | { applied: false; state: Stage1MatchState; reason: string };
