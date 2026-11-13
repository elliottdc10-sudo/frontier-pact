import { describe, expect, it } from "vitest";
import { LONG_WIND_V01 } from "./long-wind";
import { calculateStrategicMapMetrics, shortestPathWeights, validateStrategicMap } from "./metrics";
import type { StrategicMapDefinition } from "./types";

describe("The Long Wind strategic topology hypothesis", () => {
  it("passes structural, connectivity, and horizontal-mirror validation", () => {
    expect(validateStrategicMap(LONG_WIND_V01)).toEqual({ valid: true, errors: [] });
  });

  it("keeps the same route distance to mirrored contest points from mirrored starts", () => {
    const metrics = calculateStrategicMapMetrics(LONG_WIND_V01);
    expect(metrics.objectiveDistances).toHaveLength(3);
    expect(metrics.objectiveDistances.every((item) => item.mirrorDistanceDelta === 0)).toBe(true);
  });

  it("makes the central route shorter than the average flank route in this hypothesis", () => {
    const metrics = calculateStrategicMapMetrics(LONG_WIND_V01);
    expect(metrics.centralVsFlankDelta).not.toBeNull();
    expect(metrics.centralVsFlankDelta!).toBeGreaterThan(0);
  });

  it("keeps every node reachable from the west start", () => {
    const distances = shortestPathWeights(LONG_WIND_V01, "start-west");
    expect(distances.size).toBe(LONG_WIND_V01.nodes.length);
    expect([...distances.values()].every(Number.isFinite)).toBe(true);
  });

  it("rejects a disconnected or asymmetric graph", () => {
    const broken: StrategicMapDefinition = {
      ...LONG_WIND_V01,
      edges: LONG_WIND_V01.edges.filter((edge) => edge.id !== "west-start-center"),
    };
    const result = validateStrategicMap(broken);
    expect(result.valid).toBe(false);
    expect(result.errors.some((error) => /mirrored counterpart|disconnected/.test(error))).toBe(true);
  });

  it("rejects invalid edge weights", () => {
    const broken: StrategicMapDefinition = {
      ...LONG_WIND_V01,
      edges: LONG_WIND_V01.edges.map((edge, index) => index === 0 ? { ...edge, weight: 0 } : edge),
    };
    expect(validateStrategicMap(broken).errors).toContain("Edge west-start-north must have a positive finite weight.");
  });
});
