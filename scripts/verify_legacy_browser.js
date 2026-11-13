#!/usr/bin/env node
"use strict";

// Free headless-browser characterization suite. Uses a runner-provided Chrome/Chromium binary.
// Skips cleanly if the runner has no browser. No paid browser service or npm package is required.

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
  "(function () {",
  "  const failures = [];",
  "  const traces = [];",
  "  function record(id, passed, observed) {",
  "    const result = { id: id, passed: Boolean(passed), observed: observed };",
  "    traces.push(result);",
  "    if (!result.passed) failures.push(result);",
  "  }",
  "  function fresh(mode) {",
  "    document.getElementById('intro').style.display = 'grid';",
  "    setMode(mode);",
  "    document.getElementById('begin').click();",
  "    paused = true;",
  "  }",
  "  try {",
  "    // LP-01: mode setup and faction rosters through the browser UI.",
  "    fresh('ffa');",
  "    record('LP-01 FFA setup', regions.length === 25 && [[0,'player'],[4,'red'],[20,'gold'],[24,'violet']].every(function (p) { return regions[p[0]].owner === p[1] && regions[p[0]].units === 42 && regions[p[0]].capital; }) && [6,8,12,16,18].every(function (id) { return regions[id].units === 8; }) && [5,14,23].every(function (id) { return regions[id].units === 5; }) && gold === 120 && manpower === 80, { regions: regions.length, capitals: [0,4,20,24].map(function (id) { return [id,regions[id].owner,regions[id].units]; }), gold: gold, manpower: manpower });",
  "    fresh('duel');",
  "    record('LP-01 Duel setup', regions[0].owner === 'player' && regions[4].owner === 'red' && regions[20].owner === 'neutral' && regions[24].owner === 'neutral' && activeFaction('red') && !activeFaction('gold') && !activeFaction('violet'), { active: ['player','red','gold','violet'].filter(activeFaction), inactiveStarts: [20,24].map(function (id) { return [id,regions[id].owner,regions[id].capital]; }) });",
  "    fresh('teams');",
  "    record('LP-01 Teams setup', teamOf('player') === 'allies' && teamOf('gold') === 'allies' && teamOf('red') === 'rivals' && teamOf('violet') === 'rivals' && !areEnemies('player','gold') && areEnemies('player','red'), { teams: ['player','gold','red','violet'].map(function (f) { return [f,teamOf(f)]; }) });",
  "    // LP-02: recruit action plus insufficient-resource rejection through DOM controls.",
  "    fresh('duel');",
  "    selectRegion(0);",
  "    document.getElementById('recruitBtn').click();",
  "    record('LP-02 recruitment', regions[0].units === 54 && gold === 90 && manpower === 68 && tick === 0, { units: regions[0].units, gold: gold, manpower: manpower, tick: tick });",
  "    fresh('duel');",
  "    selectRegion(0); gold = 29; render();",
  "    const goldDisabled = document.getElementById('recruitBtn').disabled;",
  "    document.getElementById('recruitBtn').click();",
  "    const goldRejected = regions[0].units === 42 && gold === 29 && manpower === 80;",
  "    gold = 120; manpower = 11; render();",
  "    const manpowerDisabled = document.getElementById('recruitBtn').disabled;",
  "    document.getElementById('recruitBtn').click();",
  "    const manpowerRejected = regions[0].units === 42 && gold === 120 && manpower === 11;",
  "    record('LP-02 insufficient-resource rejection', goldDisabled && goldRejected && manpowerDisabled && manpowerRejected, { goldDisabled: goldDisabled, goldRejected: goldRejected, manpowerDisabled: manpowerDisabled, manpowerRejected: manpowerRejected });",
  "    // LP-03: fortification cap, depot cost, and income after one tick.",
  "    fresh('duel'); gold = 150; selectRegion(0);",
  "    document.getElementById('fortifyBtn').click(); document.getElementById('fortifyBtn').click(); document.getElementById('fortifyBtn').click();",
  "    const fortFourthDisabled = document.getElementById('fortifyBtn').disabled;",
  "    record('LP-03 fortification', regions[0].fort === 3 && gold === 15 && fortFourthDisabled, { fort: regions[0].fort, gold: gold, fourthActionDisabled: fortFourthDisabled });",
  "    fresh('duel'); selectRegion(0); document.getElementById('depotBtn').click();",
  "    const depotPurchased = regions[0].depot && gold === 65;",
  "    paused = false; step(); paused = true;",
  "    record('LP-03 depot income', depotPurchased && tick === 1 && gold === 70 && manpower === 81, { depot: regions[0].depot, tick: tick, gold: gold, manpower: manpower });",
  "    // LP-04: real browser UI selection, queued order, and two-tick march trace.",
  "    fresh('duel'); selectRegion(0); selectRegion(1);",
  "    const marchEnabled = !document.getElementById('attackBtn').disabled;",
  "    document.getElementById('attackBtn').click();",
  "    const queued = { sourceUnits: regions[0].units, count: marches.length, units: marches.length ? marches[0].units : null, eta: marches.length ? marches[0].eta : null };",
  "    paused = false; step(); step(); paused = true; render();",
  "    const marchResult = { tick: tick, sourceOwner: regions[0].owner, sourceUnits: regions[0].units, targetOwner: regions[1].owner, targetUnits: regions[1].units, gold: gold, manpower: manpower, pending: marches.length };",
  "    record('LP-04 player march', marchEnabled && queued.sourceUnits === 17 && queued.count === 1 && queued.units === 25 && queued.eta === 2 && marchResult.tick === 2 && marchResult.targetOwner === 'player' && marchResult.targetUnits === 25 && marchResult.sourceUnits === 17 && marchResult.gold === 124 && marchResult.manpower === 82 && marchResult.pending === 0, { buttonEnabled: marchEnabled, queued: queued, result: marchResult });",
  "    // LP-05: diagnostic state injection for connected supply and isolated depots.",
  "    fresh('duel'); regions[5].owner = 'player'; regions[10].owner = 'player'; regions[10].depot = true;",
  "    const connectedIds = Array.from(connected('player')).sort(function (a,b) { return a-b; });",
  "    const connectedIncome = income('player'); regions[5].owner = 'neutral';",
  "    const isolatedIds = Array.from(connected('player')).sort(function (a,b) { return a-b; });",
  "    const isolatedIncome = income('player');",
  "    record('LP-05 connected and isolated supply', JSON.stringify(connectedIds) === '[0,5,10]' && connectedIncome === 9 && JSON.stringify(isolatedIds) === '[0]' && isolatedIncome === 2, { connectedIds: connectedIds, connectedIncome: connectedIncome, isolatedIds: isolatedIds, isolatedIncome: isolatedIncome });",
  "    // LP-06: diagnostic combat injection for exact survivor arithmetic.",
  "    fresh('duel'); marches.length = 0;",
  "    Object.assign(regions[1], { owner: 'neutral', units: 10, fort: 1, depot: true, capital: false });",
  "    marches.push({ from: 0, to: 1, owner: 'player', units: 20, eta: 1 }); resolveMarches();",
  "    record('LP-06 exact-survivor capture probe', regions[1].owner === 'player' && regions[1].units === 1 && regions[1].fort === 0 && regions[1].depot === false && marches.length === 0, { owner: regions[1].owner, units: regions[1].units, fort: regions[1].fort, depot: regions[1].depot, pending: marches.length });",
  "    fresh('duel'); marches.length = 0;",
  "    Object.assign(regions[1], { owner: 'neutral', units: 10, fort: 1, capital: true, capitalFaction: 'red' });",
  "    marches.push({ from: 0, to: 1, owner: 'player', units: 20, eta: 1 }); resolveMarches();",
  "    record('LP-06 repelled combat preserves original garrison only', regions[1].owner === 'neutral' && regions[1].units === 5 && regions[1].fort === 1 && regions[1].capital, { owner: regions[1].owner, units: regions[1].units, fort: regions[1].fort, capital: regions[1].capital });",
  "    fresh('duel'); marches.length = 0;",
  "    Object.assign(regions[1], { owner: 'neutral', units: 0, fort: 1, capital: false });",
  "    marches.push({ from: 0, to: 1, owner: 'player', units: 5, eta: 1 }); resolveMarches();",
  "    record('LP-06 fort-only defense creates no troops', regions[1].owner === 'neutral' && regions[1].units === 0 && regions[1].fort === 1, { owner: regions[1].owner, units: regions[1].units, fort: regions[1].fort });",
  "    // LP-07: terminal checks for both individual and allied-team conditions.",
  "    fresh('duel'); regions[4].owner = 'player'; checkWin();",
  "    record('LP-07 enemy-capital victory', ended && paused, { ended: ended, paused: paused, capturedCapital: regions[4].owner });",
  "    fresh('ffa');",
  "    const victoryLand = regions.filter(function (r) { return !r.capital && r.owner === 'neutral'; }).slice(0,14);",
  "    victoryLand.forEach(function (r) { r.owner = 'player'; }); checkWin();",
  "    record('LP-07 fifteen-region victory', regions.filter(function (r) { return r.owner === 'player'; }).length === 15 && ended, { playerRegions: regions.filter(function (r) { return r.owner === 'player'; }).length, ended: ended });",
  "    fresh('teams');",
  "    const alliedLand = regions.filter(function (r) { return !r.capital && r.owner === 'neutral'; }).slice(0,13);",
  "    alliedLand.forEach(function (r) { r.owner = 'gold'; }); checkWin();",
  "    record('LP-07 shared-team victory', regions.filter(function (r) { return r.owner === 'player'; }).length === 1 && regions.filter(function (r) { return teamOf(r.owner) === 'allies' && r.owner !== 'neutral'; }).length === 15 && ended, { playerRegions: regions.filter(function (r) { return r.owner === 'player'; }).length, alliedRegions: regions.filter(function (r) { return teamOf(r.owner) === 'allies' && r.owner !== 'neutral'; }).length, ended: ended });",
  "    fresh('duel'); regions[0].owner = 'red'; checkWin();",
  "    record('LP-07 defeat after total territorial loss', ended && paused, { playerRegions: regions.filter(function (r) { return r.owner === 'player'; }).length, capitalOwner: regions[0].owner, ended: ended });",
  "    fresh('duel'); regions[0].owner = 'red'; regions[1].owner = 'player'; checkWin();",
  "    record('LP-07 capital loss with a remaining region', !ended && regions[1].owner === 'player', { playerRegions: regions.filter(function (r) { return r.owner === 'player'; }).length, capitalOwner: regions[0].owner, ended: ended });",
  "    fresh('teams'); regions[0].owner = 'red'; regions[1].owner = 'gold'; checkWin();",
  "    record('L-18 Teams defeat waits for allied territory to be exhausted', !ended && regions[1].owner === 'gold', { playerRegions: regions.filter(function (r) { return r.owner === 'player'; }).length, alliedRegions: regions.filter(function (r) { return teamOf(r.owner) === 'allies' && r.owner !== 'neutral'; }).length, ended: ended });",
  "    fresh('teams'); regions[0].owner = 'red'; regions[20].owner = 'red'; checkWin();",
  "    record('LP-07 Teams defeat after full allied elimination', ended && regions.filter(function (r) { return teamOf(r.owner) === 'allies' && r.owner !== 'neutral'; }).length === 0, { ended: ended, alliedRegions: regions.filter(function (r) { return teamOf(r.owner) === 'allies' && r.owner !== 'neutral'; }).length });",
  "    // L-01 and L-10: verify equal march timing and modal pause lifecycle.",
  "    fresh('duel'); paused = false; step(); step(); step(); paused = true;",
  "    const aiMarch = marches.find(function (march) { return march.owner === 'red'; });",
  "    const aiLaunchEta = aiMarch ? aiMarch.eta : null;",
  "    const aiTarget = aiMarch ? aiMarch.to : null;",
  "    paused = false; step();",
  "    const aiNextEta = aiMarch ? aiMarch.eta : null;",
  "    paused = false; step(); paused = true;",
  "    record('L-01 AI march timing parity', Boolean(aiMarch) && aiLaunchEta === 2 && aiNextEta === 1 && !marches.some(function (march) { return march.owner === 'red'; }) && regions[aiTarget].owner === 'red', { launchEta: aiLaunchEta, nextEta: aiNextEta, targetOwner: regions[aiTarget].owner, tick: tick });",
  "    fresh('duel'); paused = false; step();",
  "    const tickBeforeModal = tick; document.getElementById('restartBtn').click();",
  "    const modalVisible = document.getElementById('intro').style.display === 'grid';",
  "    const pausedOnOpen = paused; step();",
  "    record('L-10 opening New match pauses the old match', modalVisible && pausedOnOpen && tick === tickBeforeModal, { modalVisible: modalVisible, tickBeforeModal: tickBeforeModal, tickAfterStep: tick, paused: paused });",
  "    document.documentElement.setAttribute('data-vorava-smoke', failures.length ? 'fail' : 'pass');",
  "    document.documentElement.setAttribute('data-vorava-smoke-details', encodeURIComponent(JSON.stringify(traces)));",
  "    document.documentElement.setAttribute('data-vorava-smoke-failures', String(failures.length));",
  "  } catch (error) {",
  "    document.documentElement.setAttribute('data-vorava-smoke', 'error');",
  "    document.documentElement.setAttribute('data-vorava-smoke-error', String(error && error.stack || error));",
  "  }",
  "})();",
  "</script>"
].join("\n");

const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "vorava-browser-tests-"));
const testFile = path.join(tempDir, "index-tests.html");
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
  const error = (run.stdout.match(/data-vorava-smoke-error="([^"]+)"/) || [])[1];
  if (result !== "pass") {
    throw new Error("Browser characterization suite did not pass. failures=" +
      ((run.stdout.match(/data-vorava-smoke-failures="([^"]+)"/) || [])[1] || "unknown") +
      " details=" + (details ? decodeURIComponent(details) : "none") + " error=" + (error || "none"));
  }

  const traces = JSON.parse(details ? decodeURIComponent(details) : "[]");
  for (const trace of traces) {
    process.stdout.write((trace.passed ? "PASS " : "FAIL ") + trace.id + " " + JSON.stringify(trace.observed) + "\n");
  }
  process.stdout.write("PASS: " + traces.length + " live Chromium characterization checks.\n");
} finally {
  fs.rmSync(tempDir, { recursive: true, force: true });
}
