import { describe, expect, it } from "vitest";
import { LONG_WIND_V01 } from "../map/long-wind";
import {
  applyStage1Action,
  createStage1Match,
  getStage1ActiveRouteNetwork,
  getStage1RegionController,
} from "./engine";
import type { Stage1Action, Stage1Model, Stage1MatchState } from "./types";

function play(state: Stage1MatchState, action: Stage1Action): Stage1MatchState {
  const result = applyStage1Action(state, action);
  expect(result.applied).toBe(true);
  if (!result.applied) throw new Error(result.reason);
  return result.state;
}

describe("Stage 1 adversarial dry-run scenarios", () => {
  it("S1 central rush: all three models allow the opponent to answer the center", () => {
    let region = createStage1Match("region");
    region = play(region, { type: "place-region-influence", regionId: "west-center" });
    region = play(region, { type: "place-region-influence", regionId: "east-center" });
    region = play(region, { type: "place-region-influence", regionId: "open-measure" });
    region = play(region, { type: "place-region-influence", regionId: "open-measure" });
    expect(getStage1RegionController(region, "open-measure")).toBeNull();

    let route = createStage1Match("route");
    route = play(route, { type: "place-route-influence", edgeId: "west-start-center" });
    route = play(route, { type: "place-route-influence", edgeId: "east-center-start" });
    route = play(route, { type: "place-route-influence", edgeId: "west-to-open-measure" });
    route = play(route, { type: "place-route-influence", edgeId: "open-measure-to-east" });
    expect(getStage1ActiveRouteNetwork(route, "west").nodes.has("open-measure")).toBe(true);
    expect(getStage1ActiveRouteNetwork(route, "east").nodes.has("open-measure")).toBe(true);

    let objective = createStage1Match("objective");
    objective = play(objective, { type: "move-survey-team", teamIndex: 0, path: ["start-west", "west-center", "open-measure"] });
    objective = play(objective, { type: "move-survey-team", teamIndex: 0, path: ["start-east", "east-center", "open-measure"] });
    expect(objective.scores).toEqual({ west: 0, east: 0 });
  });

  it("S2 split flank: both players can create pressure in two outer bands", () => {
    let region = createStage1Match("region");
    region = play(region, { type: "place-region-influence", regionId: "west-north" });
    region = play(region, { type: "place-region-influence", regionId: "east-north" });
    region = play(region, { type: "place-region-influence", regionId: "west-south" });
    region = play(region, { type: "place-region-influence", regionId: "east-south" });
    expect(getStage1RegionController(region, "west-north")).toBe("west");
    expect(getStage1RegionController(region, "west-south")).toBe("west");

    let route = createStage1Match("route");
    route = play(route, { type: "place-route-influence", edgeId: "west-start-north" });
    route = play(route, { type: "place-route-influence", edgeId: "east-north-start" });
    route = play(route, { type: "place-route-influence", edgeId: "west-start-south" });
    route = play(route, { type: "place-route-influence", edgeId: "east-south-start" });
    expect(getStage1ActiveRouteNetwork(route, "west").edges.size).toBe(2);
    expect(getStage1ActiveRouteNetwork(route, "east").edges.size).toBe(2);

    let objective = createStage1Match("objective");
    objective = play(objective, { type: "move-survey-team", teamIndex: 0, path: ["start-west", "west-north"] });
    objective = play(objective, { type: "move-survey-team", teamIndex: 0, path: ["start-east", "east-north"] });
    objective = play(objective, { type: "move-survey-team", teamIndex: 1, path: ["start-west", "west-south"] });
    objective = play(objective, { type: "move-survey-team", teamIndex: 1, path: ["start-east", "east-south"] });
    expect(objective.teams.west).toEqual(["west-north", "west-south"]);
    expect(objective.teams.east).toEqual(["east-north", "east-south"]);
  });

  it("S3 over-concentration: reinforcing one target is legal but does not create extra actions", () => {
    let region = createStage1Match("region");
    for (let i = 0; i < 3; i += 1) {
      region = play(region, { type: "place-region-influence", regionId: "west-center" });
      region = play(region, { type: "place-region-influence", regionId: "east-center" });
    }
    expect(region.regionInfluence.west[2]).toBe(3);
    expect(region.regionInfluence.east[8]).toBe(3);

    let route = createStage1Match("route");
    for (let i = 0; i < 3; i += 1) {
      route = play(route, { type: "place-route-influence", edgeId: "west-start-center" });
      route = play(route, { type: "place-route-influence", edgeId: "east-center-start" });
    }
    expect(route.routeInfluence.west[1]).toBe(3);

    let objective = createStage1Match("objective");
    objective = play(objective, { type: "move-survey-team", teamIndex: 0, path: ["start-west", "west-center", "open-measure"] });
    objective = play(objective, { type: "move-survey-team", teamIndex: 0, path: ["start-east", "east-center", "open-measure"] });
    objective = play(objective, { type: "move-survey-team", teamIndex: 1, path: ["start-west", "west-center", "open-measure"] });
    objective = play(objective, { type: "move-survey-team", teamIndex: 1, path: ["start-east", "east-center", "open-measure"] });
    expect(objective.scores).toEqual({ west: 0, east: 0 });
  });

  it("S4 route denial: a contested bridge disconnects downstream route claims", () => {
    let state = createStage1Match("route");
    state = play(state, { type: "place-route-influence", edgeId: "west-start-center" });
    state = play(state, { type: "place-route-influence", edgeId: "east-center-start" });
    state = play(state, { type: "place-route-influence", edgeId: "west-to-open-measure" });
    state = play(state, { type: "place-route-influence", edgeId: "open-measure-to-east" });
    state = play(state, { type: "place-route-influence", edgeId: "open-measure-south" });
    state = play(state, { type: "place-route-influence", edgeId: "west-to-open-measure" });
    expect(getStage1ActiveRouteNetwork(state, "west").nodes.has("open-measure")).toBe(false);
    expect(getStage1ActiveRouteNetwork(state, "west").edges.has("open-measure-south")).toBe(false);
  });

  it("S5 late rotation: a player can move from the center toward the south approach", () => {
    let region = createStage1Match("region");
    region = play(region, { type: "place-region-influence", regionId: "west-north" });
    region = play(region, { type: "place-region-influence", regionId: "east-center" });
    region = play(region, { type: "place-region-influence", regionId: "west-south" });
    expect(getStage1RegionController(region, "west-south")).toBe("west");

    let route = createStage1Match("route");
    route = play(route, { type: "place-route-influence", edgeId: "west-start-north" });
    route = play(route, { type: "place-route-influence", edgeId: "east-center-start" });
    route = play(route, { type: "place-route-influence", edgeId: "northwest-to-north" });
    route = play(route, { type: "place-route-influence", edgeId: "open-measure-to-east" });
    route = play(route, { type: "place-route-influence", edgeId: "measure-north-open" });
    route = play(route, { type: "place-route-influence", edgeId: "east-center-south" });
    route = play(route, { type: "place-route-influence", edgeId: "open-measure-south" });
    expect(getStage1ActiveRouteNetwork(route, "west").nodes.has("measure-south")).toBe(true);

    let objective = createStage1Match("objective");
    objective = play(objective, { type: "move-survey-team", teamIndex: 0, path: ["start-west", "west-center", "open-measure"] });
    objective = play(objective, { type: "move-survey-team", teamIndex: 0, path: ["start-east"] });
    objective = play(objective, { type: "move-survey-team", teamIndex: 0, path: ["open-measure", "measure-south"] });
    expect(objective.teams.west[0]).toBe("measure-south");
  });

  it("S6 trailing player: a player behind on score can still make a legal counter-move", () => {
    let region = createStage1Match("region");
    region = play(region, { type: "place-region-influence", regionId: "west-center" });
    region = play(region, { type: "place-region-influence", regionId: "east-center" });
    region = play(region, { type: "place-region-influence", regionId: "open-measure" });
    region = play(region, { type: "place-region-influence", regionId: "east-center" });
    expect(region.scores.west).toBeGreaterThan(region.scores.east);
    region = play(region, { type: "place-region-influence", regionId: "west-center" });
    const regionCounter = applyStage1Action(region, { type: "place-region-influence", regionId: "open-measure" });
    expect(regionCounter.applied).toBe(true);

    let route = createStage1Match("route");
    route = play(route, { type: "place-route-influence", edgeId: "west-start-center" });
    route = play(route, { type: "place-route-influence", edgeId: "east-center-start" });
    route = play(route, { type: "place-route-influence", edgeId: "west-to-open-measure" });
    route = play(route, { type: "place-route-influence", edgeId: "east-center-start" });
    expect(route.scores.west).toBeGreaterThan(route.scores.east);
    route = play(route, { type: "place-route-influence", edgeId: "west-start-center" });
    const routeCounter = applyStage1Action(route, { type: "place-route-influence", edgeId: "open-measure-to-east" });
    expect(routeCounter.applied).toBe(true);

    let objective = createStage1Match("objective");
    objective = play(objective, { type: "move-survey-team", teamIndex: 0, path: ["start-west", "west-center", "open-measure"] });
    objective = play(objective, { type: "move-survey-team", teamIndex: 0, path: ["start-east"] });
    expect(objective.scores.west).toBeGreaterThan(objective.scores.east);
    objective = play(objective, { type: "move-survey-team", teamIndex: 0, path: ["open-measure"] });
    const objectiveCounter = applyStage1Action(objective, {
      type: "move-survey-team",
      teamIndex: 0,
      path: ["start-east", "east-center", "open-measure"],
    });
    expect(objectiveCounter.applied).toBe(true);
  });

  it("S7 seat swap: mirrored starts have equal access to mirrored objectives", () => {
    const distance = (start: string, target: string): number => {
      const adjacency = new Map<string, { id: string; weight: number }[]>();
      for (const node of LONG_WIND_V01.nodes) adjacency.set(node.id, []);
      for (const edge of LONG_WIND_V01.edges) {
        adjacency.get(edge.from)?.push({ id: edge.to, weight: edge.weight });
        adjacency.get(edge.to)?.push({ id: edge.from, weight: edge.weight });
      }
      const best = new Map<string, number>(LONG_WIND_V01.nodes.map((node) => [node.id, Number.POSITIVE_INFINITY]));
      best.set(start, 0);
      const visited = new Set<string>();
      while (visited.size < LONG_WIND_V01.nodes.length) {
        let current: string | null = null;
        let currentCost = Number.POSITIVE_INFINITY;
        for (const [id, cost] of best) if (!visited.has(id) && cost < currentCost) { current = id; currentCost = cost; }
        if (current === null) break;
        if (current === target) return currentCost;
        visited.add(current);
        for (const next of adjacency.get(current) ?? []) {
          best.set(next.id, Math.min(best.get(next.id) ?? Number.POSITIVE_INFINITY, currentCost + next.weight));
        }
      }
      return Number.POSITIVE_INFINITY;
    };
    for (const objectiveId of ["measure-north", "open-measure", "measure-south"]) {
      const mirror = LONG_WIND_V01.nodes.find((node) => node.id === objectiveId)?.mirrorId ?? objectiveId;
      expect(distance("start-west", objectiveId)).toBe(distance("start-east", mirror));
    }
  });

  it("S8 mirror response: equivalent opening claims produce equal mirrored control", () => {
    let state = createStage1Match("region");
    state = play(state, { type: "place-region-influence", regionId: "west-north" });
    state = play(state, { type: "place-region-influence", regionId: "east-north" });
    expect(getStage1RegionController(state, "west-north")).toBe("west");
    expect(getStage1RegionController(state, "east-north")).toBe("east");
  });

  it("S9 stall attempt: hold actions still advance the fixed match clock", () => {
    let state = createStage1Match("objective");
    for (let round = 0; round < 12; round += 1) {
      state = play(state, { type: "move-survey-team", teamIndex: 0, path: [state.teams.west[0]] });
      state = play(state, { type: "move-survey-team", teamIndex: 0, path: [state.teams.east[0]] });
    }
    expect(state.finished).toBe(true);
    expect(state.round).toBe(12);
  });

  it("S10 rules prediction: the same public action sequence produces identical states", () => {
    const sequence: Stage1Action[] = [
      { type: "place-region-influence", regionId: "west-center" },
      { type: "place-region-influence", regionId: "east-center" },
      { type: "place-region-influence", regionId: "open-measure" },
      { type: "place-region-influence", regionId: "open-measure" },
    ];
    const run = () => sequence.reduce((state, action) => play(state, action), createStage1Match("region"));
    expect(run()).toEqual(run());
  });
});
