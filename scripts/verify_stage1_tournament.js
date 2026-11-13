#!/usr/bin/env node
"use strict";
const { spawnSync } = require("node:child_process");

function run(policy) {
  const result = spawnSync("node", ["scripts/run_stage1_tournament.mjs", "--seeds", "8", "--initiative", policy], {
    encoding: "utf8",
    timeout: 60000,
    maxBuffer: 8 * 1024 * 1024,
  });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    process.stderr.write(result.stderr || "");
    throw new Error("Stage 1 " + policy + " initiative tournament exited with status " + result.status);
  }
  const report = JSON.parse(result.stdout);
  if (report.schemaVersion !== 2 || report.experiment !== "stage1-diagnostic-baselines-v2" || report.initiativePolicy !== policy) {
    throw new Error("Unexpected Stage 1 tournament report schema or initiative policy.");
  }
  if (report.models?.length !== 3) throw new Error("Tournament did not cover all three control models.");
  for (const model of report.models) {
    if (model.matchCount !== 144) throw new Error("Unexpected fixture count for " + model.model);
    if (model.initiative.policy !== policy) throw new Error("Initiative policy mismatch for " + model.model);
    const seatTotal = model.seats.westWins + model.seats.eastWins + model.seats.draws;
    if (seatTotal !== 144) throw new Error("Invalid seat totals for " + model.model);
    if (policy === "fixed") {
      const initiativeTotal = model.initiative.firstMoverWins + model.initiative.secondMoverWins + model.initiative.draws;
      if (initiativeTotal !== 144) throw new Error("Invalid fixed initiative totals for " + model.model);
    } else if (model.initiative.firstMoverWins !== null || model.initiative.secondMoverWins !== null) {
      throw new Error("Alternating initiative must not report fixed first/second mover totals.");
    }
    for (const [agent, stats] of Object.entries(model.agents)) {
      if (stats.games !== 64 || stats.wins + stats.draws + stats.losses !== stats.games) {
        throw new Error("Invalid head-to-head totals for " + model.model + "/" + agent);
      }
    }
  }
  process.stdout.write("PASS: " + policy + " initiative tournament completed 432 deterministic matches.\\n");
  for (const model of report.models) {
    process.stdout.write("STAGE1 " + policy + " " + model.model + " " + JSON.stringify({
      agents: model.agents,
      initiative: model.initiative,
      seats: model.seats,
      selfPlay: model.selfPlay,
    }) + "\\n");
  }
}

try {
  run("fixed");
  run("alternating");
  process.stdout.write("PASS: 864 deterministic Stage 1 matches completed across fixed and alternating initiative schedules.\\n");
} catch (error) {
  process.stderr.write(String(error?.stack || error) + "\\n");
  process.exitCode = 1;
}
