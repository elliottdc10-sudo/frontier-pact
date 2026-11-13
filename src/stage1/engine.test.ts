import { describe, expect, it } from "vitest";
import {
  applyStage1Action,
  calculateStage1RoundScore,
  createStage1Match,
  findStage1Path,
  getStage1LegalActions,
  getStage1ActiveRouteNetwork,
  getStage1RegionController,
  getStage1Winner,
  STAGE1_MATCH_ROUNDS,
} from "./engine";
import type { Stage1Action, Stage1Model, Stage1Player } from "./types";

function apply(state: ReturnType<typeof createStage1Match>, action: Stage1Action) {
  const result = applyStage1Action(state, action);
  expect(result.applied).toBe(true);
  if (!result.applied) throw new Error(result.reason);
  return result.state;
}

describe("Stage 1 experimental rules engine", () => {
  it.each<Stage1Model>(["region", "route", "objective"])("%s starts with mirrored seats and no score", (model) => {
    const state = createStage1Match(model);
    expect(state.round).toBe(1);
    expect(state.activePlayer).toBe("west");
    expect(state.scores).toEqual({ west: 0, east: 0 });
    expect(state.teams.west).toEqual(["start-west", "start-west"]);
    expect(state.teams.east).toEqual(["start-east", "start-east"]);
  });

  it("expands region influence from the immutable start and scores controlled nodes", () => {
    let state = createStage1Match("region");
    state = apply(state, { type: "place-region-influence", regionId: "west-center" });
    state = apply(state, { type: "place-region-influence", regionId: "east-center" });
    expect(getStage1RegionController(state, "west-center")).toBe("west");
    expect(getStage1RegionController(state, "east-center")).toBe("east");
    expect(state.scores).toEqual({ west: 4, east: 4 });
  });

  it("contests a region with influence and removes its score while tied", () => {
    let state = createStage1Match("region");
    state = apply(state, { type: "place-region-influence", regionId: "west-center" });
    state = apply(state, { type: "place-region-influence", regionId: "east-center" });
    state = apply(state, { type: "place-region-influence", regionId: "open-measure" });
    state = apply(state, { type: "place-region-influence", regionId: "open-measure" });
    expect(getStage1RegionController(state, "open-measure")).toBeNull();
    expect(state.scores).toEqual({ west: 8, east: 8 });
  });

  it("scores only start-connected routes", () => {
    let state = createStage1Match("route");
    state = apply(state, { type: "place-route-influence", edgeId: "west-start-center" });
    state = apply(state, { type: "place-route-influence", edgeId: "east-center-start" });
    state = apply(state, { type: "place-route-influence", edgeId: "west-to-open-measure" });
    state = apply(state, { type: "place-route-influence", edgeId: "open-measure-to-east" });
    expect(getStage1ActiveRouteNetwork(state, "west").edges.size).toBe(2);
    expect(getStage1ActiveRouteNetwork(state, "east").edges.size).toBe(2);
    expect(state.scores).toEqual({ west: 6, east: 6 });
  });

  it("lets a player challenge a shared route from a reachable endpoint", () => {
    let state = createStage1Match("route");
    state = apply(state, { type: "place-route-influence", edgeId: "west-start-center" });
    state = apply(state, { type: "place-route-influence", edgeId: "east-center-start" });
    state = apply(state, { type: "place-route-influence", edgeId: "west-to-open-measure" });
    state = apply(state, { type: "place-route-influence", edgeId: "open-measure-to-east" });
    state = apply(state, { type: "place-route-influence", edgeId: "open-measure-south" });
    state = apply(state, { type: "place-route-influence", edgeId: "west-to-open-measure" });
    expect(getStage1ActiveRouteNetwork(state, "west").nodes.has("open-measure")).toBe(false);
    expect(getStage1ActiveRouteNetwork(state, "west").edges.size).toBe(1);
  });

  it("allows two-edge access to all three objectives and rejects paths longer than two edges", () => {
    const objectivePaths = [
      ["start-west", "west-north", "measure-north"],
      ["start-west", "west-center", "open-measure"],
      ["start-west", "west-south", "measure-south"],
    ];
    for (const path of objectivePaths) {
      const result = applyStage1Action(createStage1Match("objective"), {
        type: "move-survey-team",
        teamIndex: 0,
        path,
      });
      expect(result.applied).toBe(true);
    }

    const tooLong = applyStage1Action(createStage1Match("objective"), {
      type: "move-survey-team",
      teamIndex: 0,
      path: ["start-west", "west-north", "measure-north", "open-measure"],
    });
    expect(tooLong.applied).toBe(false);
    if (!tooLong.applied) expect(tooLong.reason).toBe("movement-range-exceeded");
  });

  it("scores exclusive objective access and not shared presence", () => {
    let state = createStage1Match("objective");
    state = apply(state, {
      type: "move-survey-team",
      teamIndex: 0,
      path: ["start-west", "west-center", "open-measure"],
    });
    state = apply(state, { type: "move-survey-team", teamIndex: 0, path: ["start-east"] });
    expect(state.scores).toEqual({ west: 12, east: 0 });
  });

  it("rejects actions from the wrong model without mutating state", () => {
    const state = createStage1Match("region");
    const before = JSON.stringify(state);
    const result = applyStage1Action(state, { type: "place-route-influence", edgeId: "west-start-center" });
    expect(result.applied).toBe(false);
    expect(JSON.stringify(state)).toBe(before);
  });

  it("keeps input state immutable when applying a legal action", () => {
    const state = createStage1Match("region");
    const before = JSON.stringify(state);
    const next = apply(state, { type: "place-region-influence", regionId: "west-center" });
    expect(JSON.stringify(state)).toBe(before);
    expect(next.regionInfluence.west).not.toBe(state.regionInfluence.west);
  });

  it("plays the full 12-round protocol and resolves a draw without an invented tiebreaker", () => {
    const cases: { model: Stage1Model; west: Stage1Action; east: Stage1Action }[] = [
      { model: "region", west: { type: "place-region-influence", regionId: "west-center" }, east: { type: "place-region-influence", regionId: "east-center" } },
      { model: "route", west: { type: "place-route-influence", edgeId: "west-start-center" }, east: { type: "place-route-influence", edgeId: "east-center-start" } },
      { model: "objective", west: { type: "move-survey-team", teamIndex: 0, path: ["start-west"] }, east: { type: "move-survey-team", teamIndex: 0, path: ["start-east"] } },
    ];
    for (const testCase of cases) {
      let state = createStage1Match(testCase.model);
      for (let round = 0; round < STAGE1_MATCH_ROUNDS; round += 1) {
        state = apply(state, testCase.west);
        state = apply(state, testCase.east);
      }
      expect(state.finished).toBe(true);
      expect(state.round).toBe(STAGE1_MATCH_ROUNDS);
      expect(getStage1Winner(state)).toBe("draw");
      const afterFinish = applyStage1Action(state, testCase.west);
      expect(afterFinish.applied).toBe(false);
      if (!afterFinish.applied) expect(afterFinish.reason).toBe("match-finished");
    }
  });


  it("exposes only legal actions for each experimental model", () => {
    const region = getStage1LegalActions(createStage1Match("region"));
    expect(region.map((action) => action.type)).toEqual(["place-region-influence", "place-region-influence", "place-region-influence"]);
    const route = getStage1LegalActions(createStage1Match("route"));
    expect(route).toHaveLength(3);
    const objective = getStage1LegalActions(createStage1Match("objective"));
    for (const objectiveId of ["measure-north", "open-measure", "measure-south"]) {
      const move = objective.find((action) =>
        action.type === "move-survey-team" && action.teamIndex === 0 && action.path.at(-1) === objectiveId);
      expect(move).toBeDefined();
      if (move?.type === "move-survey-team") {
        expect(move.path.length - 1).toBeLessThanOrEqual(2);
      }
    }
  });

  it("finds deterministic shortest paths and returns null for unknown nodes", () => {
    expect(findStage1Path("start-west", "open-measure")).toEqual(["start-west", "west-center", "open-measure"]);
    expect(findStage1Path("start-west", "measure-north")).toEqual(["start-west", "west-north", "measure-north"]);
    expect(findStage1Path("missing", "open-measure")).toBeNull();
  });

  it("supports a mirrored first-player seat assignment", () => {
    const state = createStage1Match("region", "east" satisfies Stage1Player);
    expect(state.activePlayer).toBe("east");
    expect(state.firstPlayer).toBe("east");
  });

  it("calculates scores without mutating the state", () => {
    const state = createStage1Match("region");
    const before = JSON.stringify(state);
    expect(calculateStage1RoundScore(state)).toEqual({ west: 0, east: 0 });
    expect(JSON.stringify(state)).toBe(before);
  });
});
