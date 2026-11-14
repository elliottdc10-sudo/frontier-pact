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
  process.stdout.write("PASS: " + policy + " initiative tournament completed 432 deterministic matches.\n");
  for (const model of report.models) {
    process.stdout.write("STAGE1 " + policy + " " + model.model + " " + JSON.stringify({
      agents: model.agents,
      initiative: model.initiative,
      seats: model.seats,
      selfPlay: model.selfPlay,
    }) + "\n");
  }
}

function runComparison() {
  const result = spawnSync("node", ["scripts/run_stage1_tournament.mjs", "--seeds", "8", "--compare"], {
    encoding: "utf8",
    timeout: 60000,
    maxBuffer: 8 * 1024 * 1024,
  });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    process.stderr.write(result.stderr || "");
    throw new Error("Paired Stage 1 initiative comparison exited with status " + result.status);
  }
  const report = JSON.parse(result.stdout);
  if (report.schemaVersion !== 1 || report.experiment !== "stage1-fixed-vs-alternating-paired-v1") {
    throw new Error("Unexpected paired initiative comparison schema.");
  }
  if (report.models?.length !== 3) throw new Error("Paired comparison did not cover all three control models.");
  for (const model of report.models) {
    if (model.pairedMatchCount !== 144) throw new Error("Unexpected paired fixture count for " + model.model);
    const outcomes = ["west", "east", "draw"];
    let matrixTotal = 0;
    for (const fixed of outcomes) {
      for (const alternating of outcomes) {
        const count = model.transitions?.[fixed]?.[alternating];
        if (!Number.isSafeInteger(count) || count < 0) {
          throw new Error("Invalid paired outcome count for " + model.model + ": " + fixed + " to " + alternating);
        }
        matrixTotal += count;
      }
    }
    if (matrixTotal !== model.pairedMatchCount) throw new Error("Invalid paired outcome matrix for " + model.model);
    const fixedTotals = {
      westWins: model.transitions.west.west + model.transitions.west.east + model.transitions.west.draw,
      eastWins: model.transitions.east.west + model.transitions.east.east + model.transitions.east.draw,
      draws: model.transitions.draw.west + model.transitions.draw.east + model.transitions.draw.draw,
    };
    const alternatingTotals = {
      westWins: model.transitions.west.west + model.transitions.east.west + model.transitions.draw.west,
      eastWins: model.transitions.west.east + model.transitions.east.east + model.transitions.draw.east,
      draws: model.transitions.west.draw + model.transitions.east.draw + model.transitions.draw.draw,
    };
    const sameCounts = (actual, expected) =>
      actual.westWins === expected.westWins &&
      actual.eastWins === expected.eastWins &&
      actual.draws === expected.draws;
    if (!sameCounts(fixedTotals, model.fixed)) {
      throw new Error("Fixed outcome totals do not match transition rows for " + model.model);
    }
    if (!sameCounts(alternatingTotals, model.alternating)) {
      throw new Error("Alternating outcome totals do not match transition columns for " + model.model);
    }
  }
  process.stdout.write("PASS: paired comparison completed 432 matched fixtures (864 policy runs).\n");
  for (const model of report.models) {
    process.stdout.write("PAIRED STAGE1 " + model.model + " " + JSON.stringify(model) + "\n");
  }
}

try {
  run("fixed");
  run("alternating");
  runComparison();
  process.stdout.write("PASS: verified 432 matches per policy plus 432 paired fixtures.\n");
} catch (error) {
  process.stderr.write(String(error?.stack || error) + "\n");
  process.exitCode = 1;
}
