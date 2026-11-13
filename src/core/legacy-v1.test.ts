import { describe, expect, it } from "vitest";
import {
  applyLegacyPlayerCommand,
  areLegacyFactionsHostile,
  areLegacyRegionsAdjacent,
  calculateLegacyDefense,
  calculateLegacyIncome,
  createLegacyV1State,
  evaluateLegacyTerminalState,
  getLegacyNeighborIds,
  getLegacySuppliedRegionIds,
  getLegacyTeamId,
  LEGACY_MAP,
  resolveLegacyMarchTick,
  validateLegacyPlayerCommand,
} from "./index";

describe("Legacy Prototype v1 map and setup", () => {
  it("defines 25 stable regions and reciprocal neighbor relationships", () => {
    expect(LEGACY_MAP).toHaveLength(25);
    expect(LEGACY_MAP.map((region) => region.id)).toEqual(
      Array.from({ length: 25 }, (_, id) => id),
    );
    expect(getLegacyNeighborIds(0)).toEqual([1, 5]);
    expect(getLegacyNeighborIds(6)).toEqual([1, 2, 5, 7, 11, 12]);
    expect(areLegacyRegionsAdjacent(0, 1)).toBe(true);
    expect(areLegacyRegionsAdjacent(0, 24)).toBe(false);
    for (const region of LEGACY_MAP) {
      for (const neighborId of getLegacyNeighborIds(region.id)) {
        expect(getLegacyNeighborIds(neighborId)).toContain(region.id);
      }
    }
  });

  it("creates the four-capital FFA baseline and neutral garrisons", () => {
    const state = createLegacyV1State("ffa");
    expect(state.regions).toHaveLength(25);
    expect(state.gold).toBe(120);
    expect(state.manpower).toBe(80);
    expect([[0, "player"], [4, "red"], [20, "gold"], [24, "violet"]].every(
      ([id, owner]) => state.regions[Number(id)]?.owner === owner &&
        state.regions[Number(id)]?.units === 42 &&
        state.regions[Number(id)]?.capital === true,
    )).toBe(true);
    for (const id of [6, 8, 12, 16, 18]) expect(state.regions[id]?.units).toBe(8);
    for (const id of [5, 14, 23]) expect(state.regions[id]?.units).toBe(5);
  });

  it("activates only Player and Redmere in Duel", () => {
    const state = createLegacyV1State("duel");
    expect(state.regions[0]?.owner).toBe("player");
    expect(state.regions[4]?.owner).toBe("red");
    expect(state.regions[20]?.owner).toBe("neutral");
    expect(state.regions[24]?.owner).toBe("neutral");
    expect(state.regions[20]?.capital).toBe(false);
    expect(state.regions[24]?.capital).toBe(false);
  });

  it("pairs the same factions as allies and rivals in Teams mode", () => {
    const state = createLegacyV1State("teams");
    expect(getLegacyTeamId(state.mode, "player")).toBe("allies");
    expect(getLegacyTeamId(state.mode, "gold")).toBe("allies");
    expect(getLegacyTeamId(state.mode, "red")).toBe("rivals");
    expect(getLegacyTeamId(state.mode, "violet")).toBe("rivals");
    expect(areLegacyFactionsHostile(state.mode, "player", "red")).toBe(true);
    expect(areLegacyFactionsHostile(state.mode, "player", "gold")).toBe(false);
    expect(areLegacyFactionsHostile(state.mode, "player", "neutral")).toBe(true);
  });
});

describe("Legacy Prototype v1 supply and economy", () => {
  it("finds same-owner regions connected to the capital and calculates income", () => {
    const state = createLegacyV1State("duel");
    state.regions[5]!.owner = "player";
    state.regions[10]!.owner = "player";
    state.regions[10]!.depot = true;
    expect([...getLegacySuppliedRegionIds(state, "player")].sort((a, b) => a - b))
      .toEqual([0, 5, 10]);
    expect(calculateLegacyIncome(state, "player")).toBe(9);
    state.regions[5]!.owner = "neutral";
    expect([...getLegacySuppliedRegionIds(state, "player")]).toEqual([0]);
    expect(calculateLegacyIncome(state, "player")).toBe(2);
  });

  it("returns no supplied regions after the faction loses its capital root", () => {
    const state = createLegacyV1State("duel");
    state.regions[0]!.owner = "red";
    state.regions[1]!.owner = "player";
    expect(getLegacySuppliedRegionIds(state, "player").size).toBe(0);
    expect(calculateLegacyIncome(state, "player")).toBe(0);
  });
});

describe("Legacy Prototype v1 player commands", () => {
  it("recruits 12 units for 30 gold and 12 manpower without mutating the input", () => {
    const state = createLegacyV1State("duel");
    const result = applyLegacyPlayerCommand(state, { type: "recruit", regionId: 0 });
    expect(result.applied).toBe(true);
    if (!result.applied) return;
    expect(result.state.regions[0]?.units).toBe(54);
    expect(result.state.gold).toBe(90);
    expect(result.state.manpower).toBe(68);
    expect(state.regions[0]?.units).toBe(42);
    expect(state.gold).toBe(120);
  });

  it("rejects recruitment when either resource is insufficient", () => {
    const state = createLegacyV1State("duel");
    state.gold = 29;
    expect(validateLegacyPlayerCommand(state, { type: "recruit", regionId: 0 }))
      .toEqual({ valid: false, reason: "insufficient-gold" });
    state.gold = 120;
    state.manpower = 11;
    expect(validateLegacyPlayerCommand(state, { type: "recruit", regionId: 0 }))
      .toEqual({ valid: false, reason: "insufficient-manpower" });
  });

  it("fortifies three times when funded and rejects a fourth level", () => {
    let state = createLegacyV1State("duel");
    state.gold = 150;
    for (let index = 0; index < 3; index += 1) {
      const result = applyLegacyPlayerCommand(state, { type: "fortify", regionId: 0 });
      expect(result.applied).toBe(true);
      if (result.applied) state = result.state;
    }
    expect(state.regions[0]?.fort).toBe(3);
    expect(state.gold).toBe(15);
    expect(validateLegacyPlayerCommand(state, { type: "fortify", regionId: 0 }))
      .toEqual({ valid: false, reason: "insufficient-gold" });
    state.gold = 100;
    expect(validateLegacyPlayerCommand(state, { type: "fortify", regionId: 0 }))
      .toEqual({ valid: false, reason: "fortification-cap" });
  });

  it("builds a depot and increases connected regional income from two to five", () => {
    const state = createLegacyV1State("duel");
    const result = applyLegacyPlayerCommand(state, { type: "build-depot", regionId: 0 });
    expect(result.applied).toBe(true);
    if (!result.applied) return;
    expect(result.state.gold).toBe(65);
    expect(result.state.regions[0]?.depot).toBe(true);
    expect(calculateLegacyIncome(result.state, "player")).toBe(5);
  });

  it("rejects invalid ownership, non-adjacent marches, and under-strength marches", () => {
    const state = createLegacyV1State("duel");
    expect(validateLegacyPlayerCommand(state, { type: "recruit", regionId: 1 }))
      .toEqual({ valid: false, reason: "not-player-owned" });
    expect(validateLegacyPlayerCommand(state, { type: "march", fromRegionId: 0, toRegionId: 24 }))
      .toEqual({ valid: false, reason: "not-adjacent" });
    state.regions[0]!.units = 7;
    expect(validateLegacyPlayerCommand(state, { type: "march", fromRegionId: 0, toRegionId: 1 }))
      .toEqual({ valid: false, reason: "insufficient-garrison" });
  });

  it("queues a two-tick march and resolves the capture with legacy arithmetic", () => {
    const initial = createLegacyV1State("duel");
    const accepted = applyLegacyPlayerCommand(initial, {
      type: "march",
      fromRegionId: 0,
      toRegionId: 1,
    });
    expect(accepted.applied).toBe(true);
    if (!accepted.applied) return;

    expect(accepted.state.regions[0]?.units).toBe(17);
    expect(accepted.state.marches).toEqual([
      { from: 0, to: 1, owner: "player", units: 25, eta: 2 },
    ]);

    const tickOne = resolveLegacyMarchTick(accepted.state);
    expect(tickOne.marches[0]?.eta).toBe(1);
    const tickTwo = resolveLegacyMarchTick(tickOne);
    expect(tickTwo.marches).toHaveLength(0);
    expect(tickTwo.regions[1]?.owner).toBe("player");
    expect(tickTwo.regions[1]?.units).toBe(18);
  });

  it("preserves the two-unit minimum survivor and removes a captured fort and depot", () => {
    const state = createLegacyV1State("duel");
    Object.assign(state.regions[1]!, {
      owner: "neutral",
      units: 10,
      fort: 1,
      depot: true,
      capital: false,
    });
    state.marches.push({ from: 0, to: 1, owner: "player", units: 20, eta: 1 });
    const resolved = resolveLegacyMarchTick(state);
    expect(resolved.regions[1]?.owner).toBe("player");
    expect(resolved.regions[1]?.units).toBe(2);
    expect(resolved.regions[1]?.fort).toBe(0);
    expect(resolved.regions[1]?.depot).toBe(false);
    expect(calculateLegacyDefense(state.regions[1]!)).toBe(19);
  });
});

describe("Legacy Prototype v1 terminal checks", () => {
  it("wins when the player captures an enemy capital", () => {
    const state = createLegacyV1State("duel");
    state.regions[4]!.owner = "player";
    expect(evaluateLegacyTerminalState(state)).toEqual({
      outcome: "victory",
      reason: "enemy-capital",
    });
  });

  it("wins when the player controls fifteen regions", () => {
    const state = createLegacyV1State("ffa");
    state.regions
      .filter((region) => !region.capital && region.owner === "neutral")
      .slice(0, 14)
      .forEach((region) => { region.owner = "player"; });
    expect(evaluateLegacyTerminalState(state)).toEqual({
      outcome: "victory",
      reason: "territory-threshold",
    });
  });

  it("wins on fifteen allied regions in Teams mode even with one player region", () => {
    const state = createLegacyV1State("teams");
    state.regions
      .filter((region) => !region.capital && region.owner === "neutral")
      .slice(0, 13)
      .forEach((region) => { region.owner = "gold"; });
    expect(state.regions.filter((region) => region.owner === "player")).toHaveLength(1);
    expect(evaluateLegacyTerminalState(state)).toEqual({
      outcome: "victory",
      reason: "team-threshold",
    });
  });

  it("loses only after the player has lost the capital and all player-owned regions", () => {
    const state = createLegacyV1State("duel");
    state.regions[0]!.owner = "red";
    expect(evaluateLegacyTerminalState(state)).toEqual({
      outcome: "defeat",
      reason: "capital-lost-and-no-territory",
    });
  });

  it("does not lose while another player-owned region remains after capital loss", () => {
    const state = createLegacyV1State("duel");
    state.regions[0]!.owner = "red";
    state.regions[1]!.owner = "player";
    expect(evaluateLegacyTerminalState(state)).toBeNull();
  });

  it("preserves the legacy Teams defeat asymmetry when an ally survives", () => {
    const state = createLegacyV1State("teams");
    state.regions[0]!.owner = "red";
    state.regions[1]!.owner = "gold";
    expect(state.regions.some((region) => region.owner === "gold")).toBe(true);
    expect(evaluateLegacyTerminalState(state)).toEqual({
      outcome: "defeat",
      reason: "capital-lost-and-no-territory",
    });
  });
});
