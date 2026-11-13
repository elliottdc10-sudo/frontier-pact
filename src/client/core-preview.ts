import {
  advanceLegacyV1Step,
  applyLegacyPlayerCommand,
  areLegacyRegionsAdjacent,
  createLegacyV1State,
  getLegacyStateInvariantViolations,
  getLegacySuppliedRegionIds,
  validateLegacyPlayerCommand,
} from "../core";
import type { GameMode, LegacyPlayerCommand, LegacyStepEvent, MatchState } from "../core";

const FACTION_NAMES: Record<string, string> = {
  player: "Your Pact",
  red: "Redmere",
  gold: "Sunreach",
  violet: "Violet Crown",
  neutral: "Unclaimed",
};

const $ = <T extends HTMLElement>(id: string): T => {
  const element = document.getElementById(id);
  if (!element) throw new Error(`Missing core preview element: ${id}`);
  return element as T;
};

let state: MatchState = createLegacyV1State("ffa");
state.paused = true;
let selectedRegionId: number | null = null;
let targetRegionId: number | null = null;
let eventFeed: string[] = [];

function addEvent(message: string): void {
  eventFeed.unshift(message);
  eventFeed = eventFeed.slice(0, 12);
}

function describeCoreEvent(event: LegacyStepEvent): string {
  switch (event.type) {
    case "ai-recruited":
      return `${FACTION_NAMES[event.faction]} recruited ${event.units} units at ${state.regions[event.regionId]?.name ?? "unknown region"}.`;
    case "ai-march-launched":
      return `${FACTION_NAMES[event.faction]} sent ${event.units} units from ${state.regions[event.regionId]?.name ?? "unknown region"} toward ${state.regions[event.targetRegionId ?? -1]?.name ?? "unknown region"}.`;
    case "march-reinforced":
      return `${FACTION_NAMES[event.faction]} reinforced ${state.regions[event.regionId]?.name ?? "unknown region"} with ${event.unitsAdded} units.`;
    case "region-captured":
      return `${FACTION_NAMES[event.faction]} captured ${state.regions[event.regionId]?.name ?? "unknown region"} from ${FACTION_NAMES[event.previousOwner]}.`;
    case "attack-repelled":
      return `${FACTION_NAMES[event.faction]} was repelled at ${state.regions[event.regionId]?.name ?? "unknown region"}.`;
    case "match-ended":
      return event.result.outcome === "victory"
        ? `Victory: ${event.result.reason.replaceAll("-", " ")}.`
        : `Defeat: ${event.result.reason.replaceAll("-", " ")}.`;
  }
}

function applyStep(result: ReturnType<typeof advanceLegacyV1Step>): void {
  state = result.state;
  for (const event of result.events) addEvent(describeCoreEvent(event));
  render();
}

function stepOnce(): void {
  if (state.ended) return;
  applyStep(advanceLegacyV1Step({ ...state, paused: false }));
  state.paused = true;
  render();
}

function runTimedStep(): void {
  if (state.paused || state.ended) return;
  applyStep(advanceLegacyV1Step(state));
}

function beginMatch(mode: GameMode): void {
  state = createLegacyV1State(mode);
  state.paused = true;
  selectedRegionId = null;
  targetRegionId = null;
  eventFeed = [`New ${mode.toUpperCase()} match created through createLegacyV1State().`];
  document.querySelectorAll<HTMLButtonElement>(".mode-button").forEach((button) => {
    button.classList.toggle("active", button.id === `new-${mode}`);
  });
  render();
}

function selectRegion(regionId: number): void {
  const region = state.regions[regionId];
  if (!region) return;

  if (selectedRegionId === null) {
    selectedRegionId = regionId;
    targetRegionId = null;
  } else if (selectedRegionId === regionId) {
    selectedRegionId = null;
    targetRegionId = null;
  } else if (areLegacyRegionsAdjacent(selectedRegionId, regionId)) {
    targetRegionId = regionId;
  } else {
    selectedRegionId = regionId;
    targetRegionId = null;
  }

  render();
}

function validationFor(command: LegacyPlayerCommand) {
  return validateLegacyPlayerCommand(state, command);
}

function submitCommand(command: LegacyPlayerCommand, label: string): void {
  const result = applyLegacyPlayerCommand(state, command);
  if (!result.applied) {
    addEvent(`${label} rejected: ${result.reason.replaceAll("-", " ")}.`);
    render();
    return;
  }

  state = result.state;
  addEvent(label);
  if (command.type === "march") targetRegionId = null;
  render();
}

function renderBoard(): void {
  const board = $("board");
  board.replaceChildren();

  for (const region of state.regions) {
    const button = document.createElement("button");
    button.type = "button";
    button.id = `region-${region.id}`;
    button.className = `region owner-${region.owner}`;
    if (selectedRegionId === region.id) button.classList.add("selected");
    if (targetRegionId === region.id) button.classList.add("target");
    button.setAttribute("aria-label", `${region.name}, ${FACTION_NAMES[region.owner]}, ${region.units} units`);

    const id = document.createElement("span");
    id.className = "region-id";
    id.textContent = `REGION ${String(region.id).padStart(2, "0")}`;

    const name = document.createElement("strong");
    name.className = "region-name";
    name.textContent = region.name;

    const meta = document.createElement("span");
    meta.className = "region-meta";
    meta.textContent = `${region.units} UNITS · F${region.fort}${region.capital ? " · CAPITAL" : ""}`;

    button.append(id, name, meta);
    button.addEventListener("click", () => selectRegion(region.id));
    board.append(button);
  }
}

function renderRegionInfo(): void {
  const box = $("region-info");
  const region = selectedRegionId === null ? undefined : state.regions[selectedRegionId];
  const target = targetRegionId === null ? undefined : state.regions[targetRegionId];
  box.replaceChildren();

  if (!region) {
    const title = document.createElement("div");
    title.className = "region-title";
    title.textContent = "Select a region";
    const desc = document.createElement("div");
    desc.className = "desc";
    desc.textContent = "Choose one of your territories to issue an order, or select a neighboring target.";
    box.append(title, desc);
    return;
  }

  const owner = document.createElement("div");
  owner.className = "eyebrow";
  owner.textContent = FACTION_NAMES[region.owner] ?? region.owner;

  const title = document.createElement("div");
  title.className = "region-title";
  title.textContent = region.name;

  const desc = document.createElement("div");
  desc.className = "desc";
  desc.textContent = `${region.terrain}${region.capital ? " · CAPITAL" : ""}${region.depot ? " · SUPPLY DEPOT" : ""}`;

  const details = document.createElement("div");
  details.className = "details";
  const supplied = getLegacySuppliedRegionIds(state, region.owner).has(region.id);
  const detailValues: [string, string][] = [
    ["Garrison", String(region.units)],
    ["Fortification", String(region.fort)],
    ["Supply", supplied ? "Connected" : "Isolated"],
    ["Income / tick", region.depot ? "5" : "2"],
  ];

  for (const [label, value] of detailValues) {
    const item = document.createElement("div");
    item.className = "detail";
    const bold = document.createElement("b");
    bold.textContent = value;
    const caption = document.createElement("span");
    caption.textContent = label;
    item.append(bold, caption);
    details.append(item);
  }

  box.append(owner, title, desc, details);

  if (target) {
    const targetText = document.createElement("div");
    targetText.className = "desc";
    targetText.style.marginTop = "12px";
    targetText.textContent = `Target: ${target.name} · ${FACTION_NAMES[target.owner]} · ${target.units} units`;
    box.append(targetText);
  }
}

function renderControls(): void {
  const region = selectedRegionId === null ? undefined : state.regions[selectedRegionId];

  $<HTMLButtonElement>("recruit").disabled = !region || !validationFor({ type: "recruit", regionId: region.id }).valid;
  $<HTMLButtonElement>("fortify").disabled = !region || !validationFor({ type: "fortify", regionId: region.id }).valid;
  $<HTMLButtonElement>("depot").disabled = !region || !validationFor({ type: "build-depot", regionId: region.id }).valid;

  const marchCommand =
    region && targetRegionId !== null
      ? { type: "march" as const, fromRegionId: region.id, toRegionId: targetRegionId }
      : null;
  $<HTMLButtonElement>("march").disabled = !marchCommand || !validationFor(marchCommand).valid;

  $("pause-toggle").textContent = state.paused ? "Resume" : "Pause";
  $<HTMLButtonElement>("pause-toggle").disabled = state.ended;
  $<HTMLButtonElement>("step-once").disabled = state.ended;
  $("match-status").textContent = state.ended ? "MATCH OVER" : state.paused ? "PAUSED" : "SIMULATION LIVE";
  $("command-state").textContent = state.ended ? "MATCH OVER" : state.paused ? "ORDERS READY" : "REAL-TIME";
  $("command-hint").textContent = state.ended
    ? "The core has returned a terminal result. Start a new match to continue testing."
    : "The controls call the typed command API. The browser adapter owns the wall-clock timer; the core receives explicit simulation steps.";
}

function renderFeed(): void {
  const feed = $("event-feed");
  feed.replaceChildren();
  if (eventFeed.length === 0) {
    const empty = document.createElement("div");
    empty.className = "desc";
    empty.textContent = "No events yet.";
    feed.append(empty);
    return;
  }

  eventFeed.forEach((message, index) => {
    const item = document.createElement("div");
    item.className = "feed-item";
    const marker = document.createElement("small");
    marker.textContent = index === 0 ? "LATEST" : "EVENT";
    item.append(marker, document.createTextNode(message));
    feed.append(item);
  });
}

function render(): void {
  $("gold-value").textContent = String(state.gold);
  $("manpower-value").textContent = String(state.manpower);
  $("tick-value").textContent = String(state.tick);
  $("supply-value").textContent = String(getLegacySuppliedRegionIds(state, "player").size);
  $("mode-label").textContent = state.mode === "ffa"
    ? "FREE-FOR-ALL · 4 FACTIONS"
    : state.mode === "duel"
      ? "DUEL · 2 FACTIONS"
      : "TEAMS · 2 ALLIED SIDES";
  renderBoard();
  renderRegionInfo();
  renderControls();
  renderFeed();
  document.body.dataset.coreMode = state.mode;
  document.body.dataset.coreTick = String(state.tick);
}

$("new-ffa").addEventListener("click", () => beginMatch("ffa"));
$("new-duel").addEventListener("click", () => beginMatch("duel"));
$("new-teams").addEventListener("click", () => beginMatch("teams"));
$("pause-toggle").addEventListener("click", () => {
  if (state.ended) return;
  state = { ...state, paused: !state.paused };
  render();
});
$("step-once").addEventListener("click", stepOnce);
$("recruit").addEventListener("click", () => {
  if (selectedRegionId !== null) {
    submitCommand({ type: "recruit", regionId: selectedRegionId }, "Recruitment order applied.");
  }
});
$("fortify").addEventListener("click", () => {
  if (selectedRegionId !== null) {
    submitCommand({ type: "fortify", regionId: selectedRegionId }, "Fortification order applied.");
  }
});
$("depot").addEventListener("click", () => {
  if (selectedRegionId !== null) {
    submitCommand({ type: "build-depot", regionId: selectedRegionId }, "Depot construction order applied.");
  }
});
$("march").addEventListener("click", () => {
  if (selectedRegionId !== null && targetRegionId !== null) {
    submitCommand({
      type: "march",
      fromRegionId: selectedRegionId,
      toRegionId: targetRegionId,
    }, "March order queued.");
  }
});

window.setInterval(runTimedStep, 1000);
beginMatch("ffa");

function runCoreBrowserSmokeTest(): void {
  beginMatch("duel");
  $("region-0").click();
  $("region-1").click();
  const marchEnabled = !($("march") as HTMLButtonElement).disabled;
  $("march").click();
  const queued = state.marches.length === 1 && state.marches[0]?.units === 25 &&
    state.marches[0]?.eta === 2 && state.regions[0]?.units === 17;

  $("step-once").click();
  $("step-once").click();
  const playerCapture = state.tick === 2 && state.regions[1]?.owner === "player" &&
    state.regions[1]?.units === 25 && state.regions[0]?.units === 17 &&
    state.gold === 126 && state.manpower === 82 && state.marches.length === 0;

  $("step-once").click();
  const aiLaunch = state.tick === 3 && state.marches.some((march) =>
    march.owner === "red" && march.from === 4 && march.to === 3 && march.units === 17 && march.eta === 2
  );

  $("step-once").click();
  const aiTravel = state.tick === 4 && state.marches.some((march) =>
    march.owner === "red" && march.to === 3 && march.eta === 1
  ) && state.regions[3]?.owner === "neutral";

  $("step-once").click();
  const aiCapture = state.tick === 5 && state.regions[3]?.owner === "red" &&
    state.regions[3]?.units === 18 && state.marches.length === 0;
  const invariantViolations = getLegacyStateInvariantViolations(state);

  const checks = {
    marchEnabled,
    queued,
    playerCapture,
    aiLaunch,
    aiTravel,
    aiCapture,
    invariants: invariantViolations.length === 0,
  };
  const passed = Object.values(checks).every(Boolean);
  document.body.dataset.coreSmoke = passed ? "pass" : "fail";
  document.body.dataset.coreSmokeResults = encodeURIComponent(JSON.stringify({
    checks,
    tick: state.tick,
    playerTarget: { owner: state.regions[1]?.owner, units: state.regions[1]?.units },
    aiTarget: { owner: state.regions[3]?.owner, units: state.regions[3]?.units },
    gold: state.gold,
    manpower: state.manpower,
    invariantViolations,
  }));
}

if (new URLSearchParams(window.location.search).get("smoke") === "1") {
  runCoreBrowserSmokeTest();
}
