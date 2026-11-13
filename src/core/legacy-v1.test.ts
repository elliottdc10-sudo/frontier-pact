import { describe, expect, it } from "vitest";
import {
  applyLegacyPlayerCommand,
  advanceLegacyV1Step,
  assertLegacyStateInvariants,
  areLegacyFactionsHostile,
  areLegacyRegionsAdjacent,
  calculateLegacyDefense,
  calculateLegacyIncome,
  createLegacyV1State,
  evaluateLegacyTerminalState,
  getLegacyNeighborIds,
  getLegacySuppliedRegionIds,
  getLegacyTeamId,
  getLegacyStateInvariantViolations,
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

  it("queues a two-tick march and leaves the exact overmatch on an undefended capture", () => {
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
    expect(tickTwo.regions[1]?.units).toBe(25);
  });;

  it("keeps only the force remaining after defense on a fortified capture", () => {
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
    expect(resolved.regions[1]?.units).toBe(1);
    expect(resolved.regions[1]?.fort).toBe(0);
    expect(resolved.regions[1]?.depot).toBe(false);
    expect(calculateLegacyDefense(state.regions[1]!)).toBe(19);
  });
});

describe("Legacy Prototype v1 combat survivor arithmetic", () => {
  it("scales surviving defenders without converting fort or capital bonuses into troops", () => {
    const state = createLegacyV1State("duel");
    Object.assign(state.regions[1]!, {
      owner: "neutral",
      units: 10,
      fort: 1,
      capital: true,
      capitalFaction: "red",
    });
    state.marches.push({ from: 0, to: 1, owner: "player", units: 20, eta: 1 });

    const resolved = resolveLegacyMarchTick(state);

    expect(resolved.regions[1]?.owner).toBe("neutral");
    expect(resolved.regions[1]?.units).toBe(5);
    expect(resolved.regions[1]?.fort).toBe(1);
    expect(resolved.regions[1]?.capital).toBe(true);
  });

  it("does not create garrison units when a fort alone repels an attack", () => {
    const state = createLegacyV1State("duel");
    Object.assign(state.regions[1]!, {
      owner: "neutral",
      units: 0,
      fort: 1,
      capital: false,
    });
    state.marches.push({ from: 0, to: 1, owner: "player", units: 5, eta: 1 });

    const resolved = resolveLegacyMarchTick(state);

    expect(resolved.regions[1]?.owner).toBe("neutral");
    expect(resolved.regions[1]?.units).toBe(0);
    expect(resolved.regions[1]?.fort).toBe(1);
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

  it("does not declare defeat while a teammate still owns territory", () => {
    const state = createLegacyV1State("teams");
    state.regions[0]!.owner = "red";
    state.regions[1]!.owner = "gold";

    expect(state.regions.some((region) => region.owner === "gold")).toBe(true);
    expect(evaluateLegacyTerminalState(state)).toBeNull();
  });

  it("declares Teams defeat only after the entire allied team loses all territory", () => {
    const state = createLegacyV1State("teams");
    state.regions[0]!.owner = "red";
    state.regions[20]!.owner = "red";

    expect(evaluateLegacyTerminalState(state)).toEqual({
      outcome: "defeat",
      reason: "capital-lost-and-no-territory",
    });
  });
});

describe("Legacy Prototype v1 deterministic simulation step", () => {
  it("does not advance a paused or ended match", () => {
    const paused = createLegacyV1State("duel");
    paused.paused = true;
    const pausedResult = advanceLegacyV1Step(paused);
    expect(pausedResult.state).toBe(paused);
    expect(pausedResult.state.tick).toBe(0);
    expect(pausedResult.events).toHaveLength(0);

    const ended = createLegacyV1State("duel");
    ended.ended = true;
    ended.paused = false;
    const endedResult = advanceLegacyV1Step(ended);
    expect(endedResult.state).toBe(ended);
    expect(endedResult.state.tick).toBe(0);
  });

  it("advances the player economy by one tick without mutating the input state", () => {
    const initial = createLegacyV1State("duel");
    initial.paused = false;
    const result = advanceLegacyV1Step(initial);

    expect(result.state.tick).toBe(1);
    expect(result.state.gold).toBe(122);
    expect(result.state.manpower).toBe(81);
    expect(initial.tick).toBe(0);
    expect(initial.gold).toBe(120);
    expect(initial.manpower).toBe(80);
  });

  it("keeps the legacy AI recruitment threshold and spend order", () => {
    const initial = createLegacyV1State("duel");
    initial.paused = false;
    initial.regions[4]!.units = 33;

    const result = advanceLegacyV1Step(initial);

    expect(result.state.regions[4]!.units).toBe(40);
    expect(result.state.aiFunds.red).toBe(42);
    expect(result.events).toContainEqual({
      type: "ai-recruited",
      faction: "red",
      regionId: 4,
      units: 7,
    });
  });

  it("gives AI marches the same two subsequent ticks of travel as player marches", () => {
    let state = createLegacyV1State("duel");
    state.paused = false;
    let thirdTick: ReturnType<typeof advanceLegacyV1Step> | undefined;

    for (let index = 0; index < 3; index += 1) {
      thirdTick = advanceLegacyV1Step(state);
      state = thirdTick.state;
    }

    expect(state.tick).toBe(3);
    expect(state.marches).toEqual([
      { from: 4, to: 3, owner: "red", units: 17, eta: 2 },
    ]);
    expect(thirdTick?.events).toContainEqual({
      type: "ai-march-launched",
      faction: "red",
      regionId: 4,
      targetRegionId: 3,
      units: 17,
    });

    const fourthTick = advanceLegacyV1Step(state);
    expect(fourthTick.state.marches[0]?.eta).toBe(1);
    expect(fourthTick.state.regions[3]!.owner).toBe("neutral");

    const fifthTick = advanceLegacyV1Step(fourthTick.state);
    expect(fifthTick.state.marches).toHaveLength(0);
    expect(fifthTick.state.regions[3]!.owner).toBe("red");
    expect(fifthTick.state.regions[3]!.units).toBe(17);
    expect(fifthTick.events).toContainEqual({
      type: "region-captured",
      faction: "red",
      previousOwner: "neutral",
      regionId: 3,
      survivingUnits: 17,
    });
  });

  it("resolves a player march on the second subsequent tick", () => {
    let state = createLegacyV1State("duel");
    const command = applyLegacyPlayerCommand(state, {
      type: "march",
      fromRegionId: 0,
      toRegionId: 1,
    });
    expect(command.applied).toBe(true);
    if (!command.applied) return;
    state = command.state;
    state.paused = false;

    const firstTick = advanceLegacyV1Step(state);
    expect(firstTick.state.marches[0]?.eta).toBe(1);
    const secondTick = advanceLegacyV1Step(firstTick.state);

    expect(secondTick.state.regions[1]!.owner).toBe("player");
    expect(secondTick.state.regions[1]!.units).toBe(25);
    expect(secondTick.state.regions[0]!.units).toBe(17);
    expect(secondTick.state.gold).toBe(124);
    expect(secondTick.state.manpower).toBe(82);
    expect(secondTick.state.marches).toHaveLength(0);
  });

  it("applies supplied non-capital passive growth every fifth tick", () => {
    let state = createLegacyV1State("duel");
    state.paused = false;
    state.regions[5]!.owner = "player";
    state.regions[5]!.units = 10;

    for (let index = 0; index < 5; index += 1) {
      state = advanceLegacyV1Step(state).state;
    }

    expect(state.tick).toBe(5);
    expect(state.regions[5]!.units).toBe(11);
    expect(state.regions[0]!.units).toBe(42);
  });

  it("ends the match after the player loses its capital and all personal territory", () => {
    const initial = createLegacyV1State("duel");
    initial.paused = false;
    initial.regions[0]!.owner = "red";

    const result = advanceLegacyV1Step(initial);

    expect(result.terminal).toEqual({
      outcome: "defeat",
      reason: "capital-lost-and-no-territory",
    });
    expect(result.state.ended).toBe(true);
    expect(result.state.paused).toBe(true);
    expect(result.events).toContainEqual({ type: "match-ended", result: result.terminal });
  });

  it("does not end a Teams match while a teammate retains territory", () => {
    const initial = createLegacyV1State("teams");
    initial.paused = false;
    initial.regions[0]!.owner = "red";
    initial.regions[1]!.owner = "gold";

    const result = advanceLegacyV1Step(initial);

    expect(result.terminal).toBeNull();
    expect(result.state.regions[1]!.owner).toBe("gold");
    expect(result.state.ended).toBe(false);
  });;

  it("returns a victory event after a player-side enemy-capital capture", () => {
    const initial = createLegacyV1State("duel");
    initial.paused = false;
    initial.regions[4]!.owner = "player";

    const result = advanceLegacyV1Step(initial);

    expect(result.terminal).toEqual({
      outcome: "victory",
      reason: "enemy-capital",
    });
    expect(result.state.ended).toBe(true);
    expect(result.state.paused).toBe(true);
  });
});

describe("Legacy Prototype v1 state invariants", () => {
  it("accepts fresh states for every supported mode", () => {
    for (const mode of ["ffa", "duel", "teams"] as const) {
      const state = createLegacyV1State(mode);
      expect(getLegacyStateInvariantViolations(state)).toEqual([]);
      expect(() => assertLegacyStateInvariants(state)).not.toThrow();
    }
  });

  it("rejects invalid resource, garrison, fortification, and march state", () => {
    const state = createLegacyV1State("duel");
    state.gold = -1;
    state.regions[0]!.units = -3;
    state.regions[0]!.fort = 4;
    state.marches.push({
      from: 0,
      to: 999,
      owner: "player",
      units: 0,
      eta: 0,
    });

    const violations = getLegacyStateInvariantViolations(state);
    expect(violations).toContain("gold must be a non-negative safe integer");
    expect(violations).toContain("region 0 units must be a non-negative safe integer");
    expect(violations).toContain("region 0 fortification must be an integer from 0 to 3");
    expect(violations).toContain("march 0 references a missing region");
    expect(violations).toContain("march 0 units must be a positive safe integer");
    expect(violations).toContain("march 0 ETA must be a positive safe integer");
    expect(() => assertLegacyStateInvariants(state)).toThrow(/Invalid Legacy Prototype v1 state/);
  });

  it("keeps valid state invariants after repeated deterministic steps", () => {
    let state = createLegacyV1State("duel");
    state.paused = false;
    for (let index = 0; index < 20; index += 1) {
      state = advanceLegacyV1Step(state).state;
      if (state.ended) break;
      expect(getLegacyStateInvariantViolations(state)).toEqual([]);
    }
  });
});
