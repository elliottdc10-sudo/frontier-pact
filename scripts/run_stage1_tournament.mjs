#!/usr/bin/env node
"use strict";

import { createServer } from "vite";

function parseArgs(args) {
  const options = { seeds: 8, initiative: "fixed", compare: false, initiativeExplicit: false };
  for (let index = 0; index < args.length; index += 1) {
    const key = args[index];
    const value = args[index + 1];
    if (key === "--seeds") {
      const seeds = Number(value);
      if (!Number.isSafeInteger(seeds) || seeds < 1 || seeds > 500) {
        throw new Error("--seeds must be an integer from 1 to 500.");
      }
      options.seeds = seeds;
      index += 1;
    } else if (key === "--compare") {
      options.compare = true;
    } else if (key === "--initiative") {
      if (!["fixed", "alternating"].includes(value)) {
        throw new Error("--initiative must be fixed or alternating.");
      }
      options.initiative = value;
      options.initiativeExplicit = true;
      index += 1;
    } else {
      throw new Error("Unknown argument: " + key);
    }
  }
  if (options.compare && options.initiativeExplicit) {
    throw new Error("--compare cannot be combined with --initiative.");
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
    const tournament = await vite.ssrLoadModule("/src/stage1/tournament.ts");
    const report = options.compare
      ? tournament.runStage1InitiativeComparison(options.seeds)
      : tournament.runStage1DiagnosticTournament(options.seeds, options.initiative);
    process.stdout.write(JSON.stringify(report, null, 2) + "\n");
  } finally {
    await vite.close();
  }
}

main().catch((error) => {
  process.stderr.write(String(error?.stack ?? error) + "\n");
  process.exitCode = 1;
});
