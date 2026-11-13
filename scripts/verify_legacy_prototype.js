#!/usr/bin/env node
"use strict";

// Dependency-free characterization tests for the actual inline script in index.html.
// This DOM shim executes the real game functions without claiming to be a full browser test.

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const match = html.match(/<script>([\s\S]*?)<\/script>/i);
if (!match) throw new Error("Could not find the prototype inline script.");

const elements = new Map();
function makeElement(id) {
  const classes = new Set();
  return {
    id,
    textContent: "",
    innerHTML: "",
    style: {},
    disabled: false,
    onclick: null,
    classList: {
      add: (...names) => names.forEach((name) => classes.add(name)),
      remove: (...names) => names.forEach((name) => classes.delete(name)),
      contains: (name) => classes.has(name),
    },
    addEventListener() {},
    querySelectorAll() { return []; },
  };
}
function element(id) {
  if (!elements.has(id)) elements.set(id, makeElement(id));
  return elements.get(id);
}
const document = {
  getElementById: element,
  querySelectorAll(selector) {
    if (selector === ".mode") return ["startFFA", "startDuel", "startTeams"].map(element);
    return [];
  },
};
let nextIntervalId = 1;
const context = vm.createContext({
  document,
  element,
  console,
  setInterval() { return nextIntervalId++; },
  clearInterval() {},
  setTimeout() { return 0; },
});
const expose = [
  "globalThis.__testAPI = {",
  "setup: setup, step: step, selectRegion: selectRegion,",
  "connected: connected, income: income, resolveMarches: resolveMarches,",
  "areEnemies: areEnemies, teamOf: teamOf, activeFaction: activeFaction, checkWin: checkWin,",
  "get regions() { return regions; }, get marches() { return marches; },",
  "get tick() { return tick; }, get gold() { return gold; }, set gold(v) { gold = v; },",
  "get manpower() { return manpower; }, set manpower(v) { manpower = v; },",
  "get paused() { return paused; }, set paused(v) { paused = v; },",
  "get mode() { return mode; }, get ended() { return ended; },",
  "element: document.getElementById,",
  "click: function(id) { var b = document.getElementById(id); if (!b.onclick) throw new Error('No click handler: ' + id); if (b.disabled) throw new Error('Disabled button: ' + id); b.onclick(); }",
  "};",
].join("\n");
vm.runInContext(match[1] + "\n" + expose, context, { filename: "index.html:inline-script" });
const game = context.__testAPI;

function recordTrace(id, startingConfiguration, acceptedActions, result) {
  process.stdout.write("TRACE " + id + " " + JSON.stringify({
    startingConfiguration,
    acceptedActions,
    result,
  }) + "\n");
}

let passed = 0;
const failures = [];
function test(name, fn) {
  try {
    fn();
    passed += 1;
    process.stdout.write("PASS " + name + "\n");
  } catch (error) {
    failures.push({ name, error });
    process.stdout.write("FAIL " + name + ": " + error.message + "\n");
  }
}

test("FFA setup has the four fixed capitals and neutral garrisons", () => {
  game.setup("ffa"); game.paused = true;
  assert.equal(game.regions.length, 25);
  assert.equal(game.gold, 120); assert.equal(game.manpower, 80);
  for (const [id, owner] of [[0,"player"],[4,"red"],[20,"gold"],[24,"violet"]]) {
    assert.equal(game.regions[id].owner, owner);
    assert.equal(game.regions[id].units, 42);
    assert.equal(game.regions[id].capital, true);
  }
  for (const id of [6,8,12,16,18]) assert.equal(game.regions[id].units, 8);
  for (const id of [5,14,23]) assert.equal(game.regions[id].units, 5);
  assert.equal(game.regions.filter((r) => r.capital).length, 4);
});

test("Duel setup activates only Player and Redmere", () => {
  game.setup("duel"); game.paused = true;
  assert.equal(game.regions[0].owner, "player");
  assert.equal(game.regions[4].owner, "red");
  assert.equal(game.regions[20].owner, "neutral");
  assert.equal(game.regions[24].owner, "neutral");
  assert.equal(game.activeFaction("red"), true);
  assert.equal(game.activeFaction("gold"), false);
  assert.equal(game.activeFaction("violet"), false);
  assert.equal(game.regions[20].capital, false);
  assert.equal(game.regions[24].capital, false);
});

test("Teams mode pairs Player with Sunreach and Redmere with Violet Crown", () => {
  game.setup("teams"); game.paused = true;
  assert.equal(game.teamOf("player"), "allies");
  assert.equal(game.teamOf("gold"), "allies");
  assert.equal(game.teamOf("red"), "rivals");
  assert.equal(game.teamOf("violet"), "rivals");
  assert.equal(game.areEnemies("player", "gold"), false);
  assert.equal(game.areEnemies("player", "red"), true);
  assert.equal(game.areEnemies("player", "neutral"), true);
});

test("Recruit spends 30 gold and 12 manpower for 12 units", () => {
  game.setup("duel"); game.paused = true;
  game.selectRegion(0); game.click("recruitBtn");
  assert.equal(game.gold, 90); assert.equal(game.manpower, 68);
  assert.equal(game.regions[0].units, 54);
});

test("Fortify costs 45 gold per level and caps at level three", () => {
  game.setup("duel"); game.paused = true; game.gold = 150;
  game.selectRegion(0);
  game.click("fortifyBtn"); game.click("fortifyBtn"); game.click("fortifyBtn");
  assert.equal(game.gold, 15); assert.equal(game.regions[0].fort, 3);
  assert.equal(game.element("fortifyBtn").disabled, true);
});

test("A capital depot costs 55 and yields five gold on the next tick", () => {
  game.setup("duel"); game.paused = true;
  game.selectRegion(0); game.click("depotBtn");
  assert.equal(game.gold, 65); assert.equal(game.regions[0].depot, true);
  game.paused = false; game.step(); game.paused = true;
  assert.equal(game.tick, 1); assert.equal(game.gold, 70);
  assert.equal(game.manpower, 81);
});

test("Player march takes two subsequent ticks and captures an undefended adjacent region", () => {
  game.setup("duel"); game.paused = true;
  game.selectRegion(0); game.selectRegion(1);
  assert.equal(game.element("attackBtn").disabled, false);
  game.click("attackBtn");
  assert.equal(game.regions[0].units, 17);
  assert.equal(game.marches.length, 1);
  assert.equal(game.marches[0].units, 25);
  assert.equal(game.marches[0].eta, 2);
  game.paused = false; game.step();
  assert.equal(game.marches[0].eta, 1);
  game.step(); game.paused = true;
  assert.equal(game.marches.length, 0);
  assert.equal(game.regions[1].owner, "player");
  assert.equal(game.regions[1].units, 18);
  assert.equal(game.regions[0].units, 17);
  assert.equal(game.gold, 124); assert.equal(game.manpower, 82);
  recordTrace(
    "LP-04",
    {mode:"duel",tick:0,source:{id:0,owner:"player",units:42,capital:true},target:{id:1,owner:"neutral",units:0}},
    ["selectRegion(0)","selectRegion(1)","click March","step()","step()"],
    {tick:game.tick,source:{owner:game.regions[0].owner,units:game.regions[0].units},target:{owner:game.regions[1].owner,units:game.regions[1].units},gold:game.gold,manpower:game.manpower,pendingMarches:game.marches.length}
  );
});

test("AI march resolves after two subsequent ticks, matching player timing", () => {
  game.setup("duel"); game.paused = false;
  game.step(); game.step(); game.step();
  const march = game.marches.find((m) => m.owner === "red");
  assert.ok(march, "Redmere should issue a march on tick three");
  assert.equal(march.eta, 2);
  game.step();
  assert.equal(march.eta, 1);
  assert.equal(game.regions[march.to].owner, "neutral");
  game.step(); game.paused = true;
  assert.equal(game.marches.some((m) => m.owner === "red"), false);
  assert.equal(game.regions[march.to].owner, "red");
});

test("Supply follows connected same-owner regions from the capital", () => {
  game.setup("duel"); game.paused = true;
  game.regions[5].owner = "player";
  game.regions[10].owner = "player";
  game.regions[10].depot = true;
  assert.deepEqual(Array.from(game.connected("player")).sort((a,b) => a-b), [0,5,10]);
  assert.equal(game.income("player"), 9);
  game.regions[5].owner = "neutral";
  assert.deepEqual(Array.from(game.connected("player")), [0]);
  assert.equal(game.income("player"), 2);
});

test("Capture arithmetic leaves exactly the force remaining after defense", () => {
  game.setup("duel"); game.paused = true; game.marches.length = 0;
  Object.assign(game.regions[1], {owner:"neutral",units:10,fort:1,depot:true,capital:false});
  game.marches.push({from:0,to:1,owner:"player",units:20,eta:1});
  game.resolveMarches();
  assert.equal(game.regions[1].owner, "player");
  assert.equal(game.regions[1].units, 1);
  assert.equal(game.regions[1].fort, 0);
  assert.equal(game.regions[1].depot, false);
  assert.equal(game.marches.length, 0);
});


test("Repelled attacks never turn static defense bonuses into garrison units", () => {
  game.setup("duel"); game.paused = true; game.marches.length = 0;
  Object.assign(game.regions[1], {owner:"neutral",units:10,fort:1,capital:true,capitalFaction:"red"});
  game.marches.push({from:0,to:1,owner:"player",units:20,eta:1});
  game.resolveMarches();
  assert.equal(game.regions[1].owner, "neutral");
  assert.equal(game.regions[1].units, 5);
  assert.equal(game.regions[1].fort, 1);
  assert.equal(game.regions[1].capital, true);
});

test("A fort with no garrison does not generate surviving troops", () => {
  game.setup("duel"); game.paused = true; game.marches.length = 0;
  Object.assign(game.regions[1], {owner:"neutral",units:0,fort:1,capital:false});
  game.marches.push({from:0,to:1,owner:"player",units:5,eta:1});
  game.resolveMarches();
  assert.equal(game.regions[1].owner, "neutral");
  assert.equal(game.regions[1].units, 0);
  assert.equal(game.regions[1].fort, 1);
});

test("Capturing an enemy capital triggers player victory", () => {
  game.setup("duel"); game.paused = true;
  game.regions[4].owner = "player";
  game.checkWin();
  assert.equal(game.ended, true);
  assert.equal(game.paused, true);
});

test("Owning fifteen regions triggers player victory", () => {
  game.setup("ffa"); game.paused = true;
  const neutralNonCapitals = game.regions.filter((r) => !r.capital && r.owner === "neutral").slice(0, 14);
  assert.equal(neutralNonCapitals.length, 14);
  neutralNonCapitals.forEach((r) => { r.owner = "player"; });
  game.checkWin();
  assert.equal(game.regions.filter((r) => r.owner === "player").length, 15);
  assert.equal(game.ended, true);
});

test("Teams victory counts allied holdings collectively", () => {
  game.setup("teams"); game.paused = true;
  const neutralNonCapitals = game.regions.filter((r) => !r.capital && r.owner === "neutral").slice(0, 13);
  neutralNonCapitals.forEach((r) => { r.owner = "gold"; });
  assert.equal(game.regions.filter((r) => r.owner === "player").length, 1);
  assert.equal(game.regions.filter((r) => game.teamOf(r.owner) === "allies" && r.owner !== "neutral").length, 15);
  game.checkWin();
  assert.equal(game.ended, true);
});

test("Player defeat requires losing the capital and all player-owned regions", () => {
  game.setup("duel"); game.paused = true;
  game.regions[0].owner = "red";
  game.checkWin();
  assert.equal(game.ended, true);
  assert.equal(game.paused, true);
});

test("Losing the capital does not end the match while another player region remains", () => {
  game.setup("duel"); game.paused = true;
  game.regions[0].owner = "red";
  game.regions[1].owner = "player";
  game.checkWin();
  assert.equal(game.ended, false);
  assert.equal(game.paused, true);
});

test("Opening New match pauses the previous simulation", () => {
  game.setup("duel"); game.paused = false; game.step();
  const tickBeforeModal = game.tick;
  game.click("restartBtn");
  assert.equal(game.element("intro").style.display, "grid");
  assert.equal(game.paused, true);
  game.step();
  assert.equal(game.tick, tickBeforeModal);
});

test("Teams mode does not defeat the player while a teammate owns territory", () => {
  game.setup("teams"); game.paused = true;
  game.regions[0].owner = "red";
  game.regions[1].owner = "gold";
  game.checkWin();
  assert.equal(game.regions[1].owner, "gold");
  assert.equal(game.ended, false);
});

test("Teams defeat requires the whole allied team to lose its territory", () => {
  game.setup("teams"); game.paused = true;
  game.regions[0].owner = "red";
  game.regions[20].owner = "red";
  game.checkWin();
  assert.equal(game.ended, true);
});

if (failures.length) {
  process.stderr.write("\n" + failures.length + " of " + (passed + failures.length) + " tests failed.\n");
  process.exitCode = 1;
} else {
  process.stdout.write("\n" + passed + " characterization tests passed.\n");
}
