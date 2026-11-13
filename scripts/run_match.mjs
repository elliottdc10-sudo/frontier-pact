#!/usr/bin/env node
"use strict";

import { createServer } from "vite";

function parseArgs(args) {
  const options = { mode: "ffa", ticks: 50 };
  for (let index = 0; index < args.length; index += 1) {
    const key = args[index];
    const value = args[index + 1];
    if (key === "--mode") {
      if (!["ffa", "duel", "teams"].includes(value)) {
        throw new Error("--mode must be ffa, duel, or teams.");
      }
      options.mode = value;
      index += 1;
    } else if (key === "--ticks") {
      const ticks = Number(value);
      if (!Number.isSafeInteger(ticks) || ticks < 0 || ticks > 10000) {
        throw new Error("--ticks must be a safe integer from 0 to 10000.");
      }
      options.ticks = ticks;
      index += 1;
    } else {
      throw new Error("Unknown argument: " + key);
    }
  }
  return options;
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const vite = await createServer({
    configFile: false,
    root: process.cwd(),
    logLevel: "silent",
    server: { middlewareMode: true },
    appType: "custom",
  });

  try {
    const core = await vite.ssrLoadModule("/src/core/index.ts");
    let state = core.createLegacyV1State(options.mode);
    state.paused = false;
    const eventCounts = {};
    let completedTicks = 0;

    for (let index = 0; index < options.ticks && !state.ended; index += 1) {
      const result = core.advanceLegacyV1Step(state);
      state = result.state;
      completedTicks += 1;
      for (const event of result.events) {
        eventCounts[event.type] = (eventCounts[event.type] ?? 0) + 1;
      }
      core.assertLegacyStateInvariants(state);
    }

    const playerRegions = state.regions.filter((region) => region.owner === "player").length;
    const report = {
      schemaVersion: 1,
      ruleset: "legacy-v1",
      mode: options.mode,
      requestedTicks: options.ticks,
      completedTicks,
      terminal: core.evaluateLegacyTerminalState(state),
      stateChecksum: core.calculateLegacyStateChecksum(state),
      player: {
        territories: playerRegions,
        treasury: state.gold,
        manpower: state.manpower,
      },
      eventCounts,
    };
    process.stdout.write(JSON.stringify(report) + "\n");
  } finally {
    await vite.close();
  }
}

main().catch((error) => {
  process.stderr.write(String(error?.message ?? error) + "\n");
  process.exitCode = 1;
});
