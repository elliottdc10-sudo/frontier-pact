import { describe, expect, it } from "vitest";
import { LONG_WIND_V01 } from "../map/long-wind";
import {
  applyStage1Action,
  createStage1Match,
  getStage1ActiveRouteNetwork,
  getStage1LegalActions,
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

  it("S4 route denial: only Route Control turns a contested bridge into a network cut", () => {
    let route = createStage1Match("route");
    route = play(route, { type: "place-route-influence", edgeId: "west-start-center" });
    route = play(route, { type: "place-route-influence", edgeId: "east-center-start" });
    route = play(route, { type: "place-route-influence", edgeId: "west-to-open-measure" });
    route = play(route, { type: "place-route-influence", edgeId: "open-measure-to-east" });
    route = play(route, { type: "place-route-influence", edgeId: "open-measure-south" });
    route = play(route, { type: "place-route-influence", edgeId: "west-to-open-measure" });
    expect(getStage1ActiveRouteNetwork(route, "west").nodes.has("open-measure")).toBe(false);
    expect(getStage1ActiveRouteNetwork(route, "west").edges.has("open-measure-south")).toBe(false);

    let region = createStage1Match("region");
    region = play(region, { type: "place-region-influence", regionId: "west-center" });
    region = play(region, { type: "place-region-influence", regionId: "east-center" });
    region = play(region, { type: "place-region-influence", regionId: "open-measure" });
    region = play(region, { type: "place-region-influence", regionId: "open-measure" });
    const westFrontier = getStage1LegalActions(region)
      .filter((action) => action.type === "place-region-influence")
      .map((action) => action.type === "place-region-influence" ? action.regionId : "");
    expect(westFrontier).toContain("west-north");
    expect(westFrontier).toContain("west-south");

    let objective = createStage1Match("objective");
    objective = play(objective, {
      type: "move-survey-team",
      teamIndex: 0,
      path: ["start-west", "west-center", "open-measure"],
    });
    objective = play(objective, {
      type: "move-survey-team",
      teamIndex: 0,
      path: ["start-east", "east-center", "open-measure"],
    });
    expect(objective.teams.west[0]).toBe("open-measure");
    expect(objective.teams.east[0]).toBe("open-measure");
    expect(objective.scores).toEqual({ west: 0, east: 0 });
  });

  it("S5 alternate-front expansion or late rotation remains available in all three models", () => {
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

  it("S7 seat swap: mirrored legal frontiers and objective access are equivalent", () => {
    const mirrorNode = (nodeId: string): string | null =>
      LONG_WIND_V01.nodes.find((node) => node.id === nodeId)?.mirrorId ?? null;
    const mirrorEdge = (edgeId: string): string | null => {
      const edge = LONG_WIND_V01.edges.find((candidate) => candidate.id === edgeId);
      if (!edge) return null;
      const from = mirrorNode(edge.from);
      const to = mirrorNode(edge.to);
      if (!from || !to) return null;
      return LONG_WIND_V01.edges.find((candidate) =>
        (candidate.from === from && candidate.to === to) ||
        (candidate.from === to && candidate.to === from),
      )?.id ?? null;
    };

    const westRegion = getStage1LegalActions(createStage1Match("region", "west"))
      .flatMap((action) => action.type === "place-region-influence" ? [action.regionId] : [])
      .map(mirrorNode).sort();
    const eastRegion = getStage1LegalActions(createStage1Match("region", "east"))
      .flatMap((action) => action.type === "place-region-influence" ? [action.regionId] : [])
      .sort();
    expect(westRegion).toEqual(eastRegion);

    const westRoutes = getStage1LegalActions(createStage1Match("route", "west"))
      .flatMap((action) => action.type === "place-route-influence" ? [action.edgeId] : [])
      .map(mirrorEdge).sort();
    const eastRoutes = getStage1LegalActions(createStage1Match("route", "east"))
      .flatMap((action) => action.type === "place-route-influence" ? [action.edgeId] : [])
      .sort();
    expect(westRoutes).toEqual(eastRoutes);

    const hopDistance = (start: string, target: string): number => {
      const adjacency = new Map<string, string[]>();
      for (const node of LONG_WIND_V01.nodes) adjacency.set(node.id, []);
      for (const edge of LONG_WIND_V01.edges) {
        adjacency.get(edge.from)?.push(edge.to);
        adjacency.get(edge.to)?.push(edge.from);
      }
      const queue: { id: string; distance: number }[] = [{ id: start, distance: 0 }];
      const visited = new Set<string>([start]);
      while (queue.length > 0) {
        const current = queue.shift();
        if (!current) break;
        if (current.id === target) return current.distance;
        for (const next of adjacency.get(current.id) ?? []) {
          if (visited.has(next)) continue;
          visited.add(next);
          queue.push({ id: next, distance: current.distance + 1 });
        }
      }
      return Number.POSITIVE_INFINITY;
    };

    const objectives = ["measure-north", "open-measure", "measure-south"];
    for (const objectiveId of objectives) {
      expect(hopDistance("start-west", objectiveId)).toBe(2);
      expect(hopDistance("start-east", objectiveId)).toBe(2);
    }
    // This exposes a v0.2 design property: any objective can rotate to any other in one action.
    for (const from of objectives) {
      for (const to of objectives) {
        expect(hopDistance(from, to)).toBeLessThanOrEqual(2);
      }
    }
  });

  it("S8 mirror response: all three models resolve mirrored openings symmetrically", () => {
    let region = createStage1Match("region");
    region = play(region, { type: "place-region-influence", regionId: "west-north" });
    region = play(region, { type: "place-region-influence", regionId: "east-north" });
    expect(getStage1RegionController(region, "west-north")).toBe("west");
    expect(getStage1RegionController(region, "east-north")).toBe("east");

    let route = createStage1Match("route");
    route = play(route, { type: "place-route-influence", edgeId: "west-start-north" });
    route = play(route, { type: "place-route-influence", edgeId: "east-north-start" });
    expect(getStage1ActiveRouteNetwork(route, "west").nodes.has("west-north")).toBe(true);
    expect(getStage1ActiveRouteNetwork(route, "east").nodes.has("east-north")).toBe(true);
    expect(route.scores).toEqual({ west: 2, east: 2 });

    let objective = createStage1Match("objective");
    objective = play(objective, {
      type: "move-survey-team",
      teamIndex: 0,
      path: ["start-west", "west-north", "measure-north"],
    });
    objective = play(objective, {
      type: "move-survey-team",
      teamIndex: 0,
      path: ["start-east", "east-north", "measure-north"],
    });
    expect(objective.teams.west[0]).toBe("measure-north");
    expect(objective.teams.east[0]).toBe("measure-north");
    expect(objective.scores).toEqual({ west: 0, east: 0 });
  });

  it("S9 stall attempt: repeated safe actions still advance the fixed match clock in every model", () => {
    let region = createStage1Match("region");
    let route = createStage1Match("route");
    let objective = createStage1Match("objective");
    for (let round = 0; round < 12; round += 1) {
      region = play(region, { type: "place-region-influence", regionId: "west-center" });
      region = play(region, { type: "place-region-influence", regionId: "east-center" });
      route = play(route, { type: "place-route-influence", edgeId: "west-start-center" });
      route = play(route, { type: "place-route-influence", edgeId: "east-center-start" });
      objective = play(objective, { type: "move-survey-team", teamIndex: 0, path: [objective.teams.west[0]] });
      objective = play(objective, { type: "move-survey-team", teamIndex: 0, path: [objective.teams.east[0]] });
    }
    for (const state of [region, route, objective]) {
      expect(state.finished).toBe(true);
      expect(state.round).toBe(12);
    }
  });

  it("S10 deterministic replay: every model reproduces the same public sequence identically", () => {
    const cases: { model: Stage1Model; actions: Stage1Action[] }[] = [
      {
        model: "region",
        actions: [
          { type: "place-region-influence", regionId: "west-center" },
          { type: "place-region-influence", regionId: "east-center" },
          { type: "place-region-influence", regionId: "open-measure" },
          { type: "place-region-influence", regionId: "open-measure" },
        ],
      },
      {
        model: "route",
        actions: [
          { type: "place-route-influence", edgeId: "west-start-center" },
          { type: "place-route-influence", edgeId: "east-center-start" },
          { type: "place-route-influence", edgeId: "west-to-open-measure" },
          { type: "place-route-influence", edgeId: "open-measure-to-east" },
        ],
      },
      {
        model: "objective",
        actions: [
          { type: "move-survey-team", teamIndex: 0, path: ["start-west", "west-center", "open-measure"] },
          { type: "move-survey-team", teamIndex: 0, path: ["start-east", "east-center", "open-measure"] },
        ],
      },
    ];
    for (const testCase of cases) {
      const run = () => testCase.actions.reduce(
        (state, action) => play(state, action),
        createStage1Match(testCase.model),
      );
      expect(run()).toEqual(run());
    }
  });
});
