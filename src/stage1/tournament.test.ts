import { describe, expect, it } from "vitest";
import { runStage1DiagnosticTournament } from "./tournament";

describe("Stage 1 diagnostic tournament", () => {
  it("runs every model with balanced seat and initiative fixtures", () => {
    const report = runStage1DiagnosticTournament(1);
    expect(report.schemaVersion).toBe(1);
    expect(report.models).toHaveLength(3);
    for (const model of report.models) {
      expect(model.matchCount).toBe(18);
      expect(model.initiative.firstMoverWins + model.initiative.secondMoverWins + model.initiative.draws).toBe(18);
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

  it("reproduces identical tournament summaries for the same seed schedule", () => {
    expect(runStage1DiagnosticTournament(2)).toEqual(runStage1DiagnosticTournament(2));
  });

  it("rejects unsafe or unreasonable batch sizes", () => {
    expect(() => runStage1DiagnosticTournament(0)).toThrow();
    expect(() => runStage1DiagnosticTournament(501)).toThrow();
    expect(() => runStage1DiagnosticTournament(1.5)).toThrow();
  });
});
