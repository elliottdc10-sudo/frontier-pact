import { describe, expect, it } from "vitest";
import { getStage1InitiativeSchedule, runStage1DiagnosticTournament, runStage1InitiativeComparison } from "./tournament";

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

  it("compares fixed and alternating outcomes on matched fixtures", () => {
    const report = runStage1InitiativeComparison(1);
    expect(report.schemaVersion).toBe(1);
    expect(report.experiment).toBe("stage1-fixed-vs-alternating-paired-v1");
    expect(report.models).toHaveLength(3);
    for (const model of report.models) {
      expect(model.pairedMatchCount).toBe(18);
      const fixed = { westWins: 0, eastWins: 0, draws: 0 };
      const alternating = { westWins: 0, eastWins: 0, draws: 0 };
      for (const fixedOutcome of ["west", "east", "draw"] as const) {
        const row = model.transitions[fixedOutcome];
        const rowMatches = row.west + row.east + row.draw;
        fixed[fixedOutcome === "west" ? "westWins" : fixedOutcome === "east" ? "eastWins" : "draws"] += rowMatches;
        alternating.westWins += row.west;
        alternating.eastWins += row.east;
        alternating.draws += row.draw;
        for (const alternatingOutcome of ["west", "east", "draw"] as const) {
          expect(Number.isSafeInteger(row[alternatingOutcome])).toBe(true);
          expect(row[alternatingOutcome]).toBeGreaterThanOrEqual(0);
        }
      }
      expect(fixed).toEqual(model.fixed);
      expect(alternating).toEqual(model.alternating);
      expect(model.fixed.westWins + model.fixed.eastWins + model.fixed.draws).toBe(18);
      expect(model.alternating.westWins + model.alternating.eastWins + model.alternating.draws).toBe(18);
    }
    expect(runStage1InitiativeComparison(1)).toEqual(report);
  });

  it("reproduces identical tournament summaries for the same seed and initiative schedule", () => {
    expect(runStage1DiagnosticTournament(2, "fixed")).toEqual(runStage1DiagnosticTournament(2, "fixed"));
    expect(runStage1DiagnosticTournament(2, "alternating")).toEqual(runStage1DiagnosticTournament(2, "alternating"));
  });

  it("rejects unsafe batch sizes, invalid policies, and invalid schedule lengths", () => {
    expect(() => runStage1DiagnosticTournament(0)).toThrow();
    expect(() => runStage1DiagnosticTournament(501)).toThrow();
    expect(() => runStage1InitiativeComparison(0)).toThrow();
    expect(() => runStage1DiagnosticTournament(1.5)).toThrow();
    expect(() => runStage1DiagnosticTournament(1, "random" as never)).toThrow();
    expect(() => getStage1InitiativeSchedule("west", "fixed", 0)).toThrow();
  });
});
