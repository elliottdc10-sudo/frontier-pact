import { describe, expect, it } from "vitest";
import { getStage1InitiativeSchedule, runStage1DiagnosticTournament } from "./tournament";

describe("Stage 1 diagnostic tournament", () => {
  it("runs every model with balanced seat and fixed-initiative fixtures", () => {
    const report = runStage1DiagnosticTournament(1, "fixed");
    expect(report.schemaVersion).toBe(2);
    expect(report.initiativePolicy).toBe("fixed");
    expect(report.models).toHaveLength(3);
    for (const model of report.models) {
      expect(model.matchCount).toBe(18);
      expect(model.initiative.policy).toBe("fixed");
      expect(model.initiative.firstMoverWins! + model.initiative.secondMoverWins! + model.initiative.draws).toBe(18);
      expect(model.seats.westWins + model.seats.eastWins + model.seats.draws).toBe(18);
      for (const stats of Object.values(model.agents)) {
        expect(stats.games).toBe(8);
        expect(stats.wins + stats.draws + stats.losses).toBe(stats.games);
        expect(stats.scoreFor).toBeGreaterThanOrEqual(0);
        expect(stats.scoreAgainst).toBeGreaterThanOrEqual(0);
      }
      for (const stats of Object.values(model.selfPlay)) {
        expect(stats.matches).toBe(2);
        expect(stats.westWins + stats.eastWins + stats.draws).toBe(stats.matches);
      }
    }
  });

  it("alternates the starting player exactly once per round", () => {
    expect(getStage1InitiativeSchedule("west", "fixed", 4)).toEqual(["west", "west", "west", "west"]);
    expect(getStage1InitiativeSchedule("west", "alternating", 4)).toEqual(["west", "east", "west", "east"]);
    expect(getStage1InitiativeSchedule("east", "alternating", 5)).toEqual(["east", "west", "east", "west", "east"]);
  });

  it("reports seats but does not mislabel first/second-mover advantage for alternating initiative", () => {
    const report = runStage1DiagnosticTournament(1, "alternating");
    expect(report.initiativePolicy).toBe("alternating");
    for (const model of report.models) {
      expect(model.initiative.policy).toBe("alternating");
      expect(model.initiative.firstMoverWins).toBeNull();
      expect(model.initiative.secondMoverWins).toBeNull();
      expect(model.seats.westWins + model.seats.eastWins + model.seats.draws).toBe(18);
    }
  });

  it("reproduces identical tournament summaries for the same seed and initiative schedule", () => {
    expect(runStage1DiagnosticTournament(2, "fixed")).toEqual(runStage1DiagnosticTournament(2, "fixed"));
    expect(runStage1DiagnosticTournament(2, "alternating")).toEqual(runStage1DiagnosticTournament(2, "alternating"));
  });

  it("rejects unsafe batch sizes, invalid policies, and invalid schedule lengths", () => {
    expect(() => runStage1DiagnosticTournament(0)).toThrow();
    expect(() => runStage1DiagnosticTournament(501)).toThrow();
    expect(() => runStage1DiagnosticTournament(1.5)).toThrow();
    expect(() => runStage1DiagnosticTournament(1, "random" as never)).toThrow();
    expect(() => getStage1InitiativeSchedule("west", "fixed", 0)).toThrow();
  });
});
