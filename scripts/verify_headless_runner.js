#!/usr/bin/env node
"use strict";

const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const script = path.join(__dirname, "run_match.mjs");

function run(args) {
  return spawnSync(process.execPath, [script, ...args], {
    cwd: root,
    encoding: "utf8",
    timeout: 30000,
  });
}

const first = run(["--mode", "duel", "--ticks", "8"]);
assert.equal(first.status, 0, first.stderr || "Headless runner failed.");
const second = run(["--mode", "duel", "--ticks", "8"]);
assert.equal(second.status, 0, second.stderr || "Second headless run failed.");

const firstReport = JSON.parse(first.stdout);
const secondReport = JSON.parse(second.stdout);
assert.equal(firstReport.ruleset, "legacy-v1");
assert.equal(firstReport.mode, "duel");
assert.equal(firstReport.completedTicks, 8);
assert.match(firstReport.stateChecksum, /^[0-9a-f]{16}$/);
assert.equal(firstReport.stateChecksum, secondReport.stateChecksum);
assert.deepEqual(firstReport.player, secondReport.player);

const invalid = run(["--mode", "not-a-mode"]);
assert.notEqual(invalid.status, 0);
assert.match(invalid.stderr, /--mode must be ffa, duel, or teams/);

process.stdout.write("PASS: headless runner produces repeatable match reports and rejects invalid options.\n");
