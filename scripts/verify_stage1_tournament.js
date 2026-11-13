#!/usr/bin/env node
"use strict";
const { spawnSync } = require("node:child_process");

function run() {
  const result = spawnSync("node", ["scripts/run_stage1_tournament.mjs", "--seeds", "8"], {
    encoding: "utf8",
    timeout: 30000,
    maxBuffer: 8 * 1024 * 1024,
  });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    process.stderr.write(result.stderr || "");
    throw new Error("Stage 1 diagnostic tournament exited with status " + result.status);
  }
  const report = JSON.parse(result.stdout);
  if (report.schemaVersion !== 1 || report.experiment !== "stage1-diagnostic-baselines-v1") {
    throw new Error("Unexpected Stage 1 tournament report schema.");
  }
  if (report.models?.length !== 3) throw new Error("Tournament did not cover all three control models.");
  for (const model of report.models) {
    if (model.matchCount !== 144) throw new Error("Unexpected fixture count for " + model.model);
    const initiativeTotal = model.initiative.firstMoverWins + model.initiative.secondMoverWins + model.initiative.draws;
    const seatTotal = model.seats.westWins + model.seats.eastWins + model.seats.draws;
    if (initiativeTotal !== 144 || seatTotal !== 144) throw new Error("Invalid seat/initiative totals for " + model.model);
    for (const [agent, stats] of Object.entries(model.agents)) {
      if (stats.games !== 64 || stats.wins + stats.draws + stats.losses !== stats.games) {
        throw new Error("Invalid head-to-head totals for " + model.model + "/" + agent);
      }
    }
  }
  process.stdout.write("PASS: Stage 1 diagnostic tournament completed 432 deterministic matches across all three models.\n");
  for (const model of report.models) {
    process.stdout.write("STAGE1 " + model.model + " " + JSON.stringify({ agents: model.agents, initiative: model.initiative, seats: model.seats, selfPlay: model.selfPlay }) + "\n");
  }
}
try { run(); } catch (error) {
  process.stderr.write(String(error?.stack || error) + "\n");
  process.exitCode = 1;
}
