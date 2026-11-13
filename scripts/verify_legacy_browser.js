#!/usr/bin/env node
"use strict";

// Free headless-browser smoke test. Uses a runner-provided Chrome/Chromium binary.
// Skips cleanly if the runner has no browser. No paid browser service or npm package.

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const root = path.resolve(__dirname, "..");
const source = fs.readFileSync(path.join(root, "index.html"), "utf8");
const candidates = ["google-chrome", "chromium", "chromium-browser", "google-chrome-stable"];
let browser = null;

for (const candidate of candidates) {
  const probe = spawnSync("sh", ["-lc", "command -v " + candidate], { encoding: "utf8" });
  if (probe.status === 0 && probe.stdout.trim()) {
    browser = probe.stdout.trim();
    break;
  }
}

if (!browser) {
  process.stdout.write("SKIP: No Chrome/Chromium binary is installed on this runner.\n");
  process.exit(0);
}

const injectedTest = [
  "<script>",
  "try {",
  "  setMode('duel');",
  "  document.getElementById('begin').click();",
  "  paused = true;",
  "  const initial = { tick, playerOwner: regions[0].owner, playerUnits: regions[0].units, targetOwner: regions[1].owner, targetUnits: regions[1].units, gold, manpower };",
  "  selectRegion(0);",
  "  selectRegion(1);",
  "  const marchButtonEnabled = !document.getElementById('attackBtn').disabled;",
  "  document.getElementById('attackBtn').click();",
  "  const queued = { sourceUnits: regions[0].units, marchCount: marches.length, marchUnits: marches.length ? marches[0].units : null, marchEta: marches.length ? marches[0].eta : null };",
  "  paused = false;",
  "  step();",
  "  step();",
  "  paused = true;",
  "  render();",
  "  const finalState = { tick, sourceOwner: regions[0].owner, sourceUnits: regions[0].units, targetOwner: regions[1].owner, targetUnits: regions[1].units, gold, manpower, marchCount: marches.length };",
  "  const pass = initial.tick === 0 && initial.playerOwner === 'player' && initial.playerUnits === 42 && initial.targetOwner === 'neutral' && marchButtonEnabled && queued.sourceUnits === 17 && queued.marchCount === 1 && queued.marchUnits === 25 && queued.marchEta === 2 && finalState.tick === 2 && finalState.targetOwner === 'player' && finalState.targetUnits === 18 && finalState.sourceUnits === 17 && finalState.gold === 124 && finalState.manpower === 82 && finalState.marchCount === 0;",
  "  document.documentElement.setAttribute('data-vorava-smoke', pass ? 'pass' : 'fail');",
  "  document.documentElement.setAttribute('data-vorava-smoke-details', JSON.stringify({ initial, marchButtonEnabled, queued, finalState }));",
  "} catch (error) {",
  "  document.documentElement.setAttribute('data-vorava-smoke', 'error');",
  "  document.documentElement.setAttribute('data-vorava-smoke-error', String(error && error.stack || error));",
  "}",
  "</script>"
].join("\n");

const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "vorava-browser-smoke-"));
const testFile = path.join(tempDir, "index-smoke.html");
const userDataDir = path.join(tempDir, "chrome-profile");
try {
  if (!source.includes("</body>")) throw new Error("Could not find closing body tag in index.html.");
  fs.writeFileSync(testFile, source.replace("</body>", injectedTest + "\n</body>"), "utf8");

  const run = spawnSync(browser, [
    "--headless", "--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage",
    "--disable-background-networking", "--disable-extensions", "--disable-remote-fonts",
    "--no-first-run", "--no-default-browser-check", "--disable-popup-blocking",
    "--user-data-dir=" + userDataDir,
    "--virtual-time-budget=300", "--dump-dom", "file://" + testFile,
  ], { encoding: "utf8", timeout: 30000, maxBuffer: 8 * 1024 * 1024 });

  if (run.error) throw run.error;
  if (run.status !== 0) {
    process.stderr.write(run.stderr || "");
    throw new Error("Headless browser exited with status " + run.status);
  }

  const result = (run.stdout.match(/data-vorava-smoke="([^"]+)"/) || [])[1];
  const details = (run.stdout.match(/data-vorava-smoke-details="([^"]+)"/) || [])[1];
  if (result !== "pass") {
    const error = (run.stdout.match(/data-vorava-smoke-error="([^"]+)"/) || [])[1];
    throw new Error("Browser smoke test did not pass. result=" + result + " details=" + (details || "none") + " error=" + (error || "none"));
  }

  process.stdout.write("PASS: Real Chromium page load, Duel selection, March button, queued order, two-tick resolution.\n");
  if (details) process.stdout.write("BROWSER TRACE " + details.replace(/&quot;/g, "\"") + "\n");
} finally {
  fs.rmSync(tempDir, { recursive: true, force: true });
}
