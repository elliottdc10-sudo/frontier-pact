import { LONG_WIND_V01 } from "../map/long-wind";
import {
  applyStage1Action,
  calculateStage1RoundScore,
  createStage1Match,
  getStage1ActiveRouteNetwork,
  getStage1LegalActions,
  getStage1RegionController,
  STAGE1_MATCH_ROUNDS,
  STAGE1_OBJECTIVE_MOVE_BUDGET,
} from "../stage1/engine";
import type { Stage1Action, Stage1MatchState, Stage1Model, Stage1Player } from "../stage1/types";

const SVG_NS = "http://www.w3.org/2000/svg";
function requireSvg(): SVGSVGElement {
  const element = document.getElementById("stage1-map");
  if (!(element instanceof SVGSVGElement)) throw new Error("Missing Stage 1 map SVG.");
  return element;
}
const mapElement = requireSvg();
const $ = (id: string): HTMLElement => {
  const element = document.getElementById(id);
  if (!element) throw new Error(`Missing Stage 1 lab element: ${id}`);
  return element;
};
const modelDescriptions: Record<Stage1Model, string> = {
  region: "Persistent influence on regions. Control expands from owned places.",
  route: "Persistent influence on edges. Only start-connected routes score.",
  objective: "Two mobile teams contest temporary access to three public objectives.",
};
let model: Stage1Model = "region";
let firstPlayer: Stage1Player = "west";
let selectedTeam: 0 | 1 = 0;
let state: Stage1MatchState = createStage1Match(model, firstPlayer);
let actionLog: string[] = [];
let message = "Choose one legal region action. The opponent acts immediately afterward.";

function svg<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string>): SVGElementTagNameMap[K] {
  const element = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) element.setAttribute(key, value);
  return element;
}
function nodePosition(id: string): { x: number; y: number } {
  const node = LONG_WIND_V01.nodes.find((item) => item.id === id);
  if (!node) throw new Error(`Unknown map node: ${id}`);
  return { x: 60 + node.x * 880, y: 55 + node.y * 450 };
}
function other(player: Stage1Player): Stage1Player {
  return player === "west" ? "east" : "west";
}
function edgeLabel(edgeId: string): string {
  const edge = LONG_WIND_V01.edges.find((item) => item.id === edgeId);
  if (!edge) return edgeId;
  const from = LONG_WIND_V01.nodes.find((node) => node.id === edge.from)?.label ?? edge.from;
  const to = LONG_WIND_V01.nodes.find((node) => node.id === edge.to)?.label ?? edge.to;
  return `${from} ↔ ${to}`;
}
function nodeLabel(nodeId: string): string {
  return LONG_WIND_V01.nodes.find((node) => node.id === nodeId)?.label ?? nodeId;
}
function actionLabel(action: Stage1Action): string {
  if (action.type === "place-region-influence") return `Place influence · ${nodeLabel(action.regionId)}`;
  if (action.type === "place-route-influence") return `Claim route · ${edgeLabel(action.edgeId)}`;
  const pathCost = action.path.slice(1).reduce((sum, id, index) => {
    const previous = action.path[index];
    const edge = LONG_WIND_V01.edges.find((candidate) =>
      (candidate.from === previous && candidate.to === id) || (candidate.to === previous && candidate.from === id));
    return sum + (edge?.weight ?? 0);
  }, 0);
  const destination = action.path[action.path.length - 1] ?? "";
  return `Move Team ${action.teamIndex + 1} · ${nodeLabel(destination)} (${pathCost.toFixed(2)})`;
}
function recordAction(action: Stage1Action, actor: Stage1Player, round: number): void {
  actionLog.unshift(`R${round} · ${actor.toUpperCase()} · ${actionLabel(action)}`);
  actionLog = actionLog.slice(0, 40);
}
function resetMatch(): void {
  state = createStage1Match(model, firstPlayer);
  selectedTeam = 0;
  actionLog = [];
  message = model === "region"
    ? "Choose one legal region action. The opponent acts immediately afterward."
    : model === "route"
      ? "Choose one legal route touching your connected network."
      : "Choose one of your teams, then select a destination within the movement budget.";
  render();
}
function setModel(next: Stage1Model): void {
  model = next;
  for (const key of ["region", "route", "objective"] as const) {
    $("model-" + key).setAttribute("aria-pressed", String(model === key));
  }
  $("model-description").textContent = modelDescriptions[model];
  $("map-instruction").textContent = model === "region"
    ? "SELECT A REGION TO PLACE ONE INFLUENCE MARKER"
    : model === "route"
      ? "SELECT A ROUTE TOUCHING YOUR CONNECTED NETWORK"
      : "SELECT A DESTINATION WITHIN 2.00 ROUTE-COST UNITS";
  $("team-controls").hidden = model !== "objective";
  $("route-network-legend").hidden = model !== "route";
  resetMatch();
}
function chooseAction(action: Stage1Action): void {
  const actor = state.activePlayer;
  const round = state.round;
  const result = applyStage1Action(state, action);
  if (!result.applied) {
    message = `Action rejected: ${result.reason.replaceAll("-", " ")}.`;
    render();
    return;
  }
  state = result.state;
  recordAction(action, actor, round);
  if (result.roundScored) {
    message = state.finished
      ? `Match complete. ${state.scores.west === state.scores.east ? "Draw." : `${state.scores.west > state.scores.east ? "West" : "East"} wins.`}`
      : `Round ${round} scored. ${state.activePlayer.toUpperCase()} to act.`;
  } else {
    message = `${state.activePlayer.toUpperCase()} to act. Choose one legal action.`;
  }
  render();
}
function selectNode(nodeId: string): void {
  if (model === "region") {
    const action = getStage1LegalActions(state).find((item) => item.type === "place-region-influence" && item.regionId === nodeId);
    if (action) chooseAction(action);
    else { message = "That region is not a legal target from your current frontier."; render(); }
  } else if (model === "objective") {
    const action = getStage1LegalActions(state).find((item) =>
      item.type === "move-survey-team" && item.teamIndex === selectedTeam && item.path[item.path.length - 1] === nodeId);
    if (action) chooseAction(action);
    else { message = `That destination is outside Team ${selectedTeam + 1}'s movement budget.`; render(); }
  }
}
function selectEdge(edgeId: string): void {
  if (model !== "route") return;
  const action = getStage1LegalActions(state).find((item) => item.type === "place-route-influence" && item.edgeId === edgeId);
  if (action) chooseAction(action);
  else { message = "That route does not touch your active connected network."; render(); }
}
function addText(parent: SVGElement, x: number, y: number, text: string, className: string): void {
  const element = svg("text", { x: String(x), y: String(y), class: className });
  element.textContent = text;
  parent.append(element);
}
function renderMap(): void {
  mapElement.replaceChildren();
  const westNetwork = model === "route" ? getStage1ActiveRouteNetwork(state, "west") : null;
  const eastNetwork = model === "route" ? getStage1ActiveRouteNetwork(state, "east") : null;

  for (const edge of LONG_WIND_V01.edges) {
    const a = nodePosition(edge.from);
    const b = nodePosition(edge.to);
    let edgeClass = `edge ${edge.band}`;
    let routeOwner: Stage1Player | null = null;
    let routeActive = false;
    let routeStatus: "active" | "dormant" | "contested" | "neutral" = "neutral";
    let west = 0;
    let east = 0;

    if (model === "route") {
      const index = LONG_WIND_V01.edges.findIndex((item) => item.id === edge.id);
      west = state.routeInfluence.west[index] ?? 0;
      east = state.routeInfluence.east[index] ?? 0;
      if (west > east) {
        routeOwner = "west";
        routeActive = westNetwork?.edges.has(edge.id) ?? false;
      } else if (east > west) {
        routeOwner = "east";
        routeActive = eastNetwork?.edges.has(edge.id) ?? false;
      }

      if (routeOwner) {
        routeStatus = routeActive ? "active" : "dormant";
        edgeClass += ` control-${routeOwner} route-${routeStatus}`;
      } else if (west > 0 && east > 0) {
        routeStatus = "contested";
        edgeClass += " contested";
      }
    }

    const line = svg("line", {
      x1: String(a.x),
      y1: String(a.y),
      x2: String(b.x),
      y2: String(b.y),
      class: edgeClass,
    });
    line.dataset.edgeId = edge.id;
    line.setAttribute("aria-hidden", "true");
    if (model === "route") {
      line.dataset.routeOwner = routeOwner ?? "none";
      line.dataset.routeStatus = routeStatus;
      line.dataset.routeActive = String(routeActive);
    }
    mapElement.append(line);

    const routeDescription = model !== "route"
      ? edgeLabel(edge.id)
      : routeOwner
        ? `${routeOwner.toUpperCase()} controlled, ${routeActive ? "connected and included in scoring" : "dormant and excluded from scoring"}; West influence ${west}, East influence ${east}`
        : routeStatus === "contested"
          ? `contested; West influence ${west}, East influence ${east}`
          : `unclaimed; West influence ${west}, East influence ${east}`;
    const hit = svg("line", {
      x1: String(a.x),
      y1: String(a.y),
      x2: String(b.x),
      y2: String(b.y),
      class: "edge-hit",
      tabindex: model === "route" ? "0" : "-1",
      role: model === "route" ? "button" : "presentation",
      "aria-label": `${edgeLabel(edge.id)}. ${routeDescription}.`,
    });
    hit.dataset.edgeId = edge.id;
    hit.addEventListener("click", () => selectEdge(edge.id));
    hit.addEventListener("keydown", (event) => {
      if (model === "route" && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        selectEdge(edge.id);
      }
    });
    mapElement.append(hit);

    if (model === "route" && west + east > 0) {
      addText(mapElement, (a.x + b.x) / 2, (a.y + b.y) / 2 - 7, `W${west}:E${east}`, "edge-label");
    } else if (model === "objective" && edge.band !== "cross-link") {
      addText(mapElement, (a.x + b.x) / 2, (a.y + b.y) / 2 - 7, edge.weight.toFixed(2), "edge-label");
    }
  }

  for (const node of LONG_WIND_V01.nodes) {
    const { x, y } = nodePosition(node.id);
    let nodeClass = `node ${node.kind}`;
    if (model === "region" && node.kind !== "start") {
      const controller = getStage1RegionController(state, node.id);
      const index = LONG_WIND_V01.nodes.findIndex((item) => item.id === node.id);
      const west = state.regionInfluence.west[index] ?? 0;
      const east = state.regionInfluence.east[index] ?? 0;
      if (controller) nodeClass += ` control-${controller}`;
      else if (west > 0 && east > 0) nodeClass += " contested";
    }
    const group = svg("g", {
      class: nodeClass,
      transform: `translate(${x} ${y})`,
      tabindex: model === "route" ? "-1" : "0",
      role: "button",
      "aria-label": node.label,
    });
    group.dataset.nodeId = node.id;
    group.append(svg("circle", {
      class: "base",
      r: node.kind === "objective" ? "17" : node.kind === "start" ? "16" : "13",
    }));
    if (model === "region" && node.kind !== "start") {
      const index = LONG_WIND_V01.nodes.findIndex((item) => item.id === node.id);
      const west = state.regionInfluence.west[index] ?? 0;
      const east = state.regionInfluence.east[index] ?? 0;
      if (west + east > 0) addText(group, 0, 4, `${west}:${east}`, "node-count");
    }
    if (model === "objective") {
      for (const player of ["west", "east"] as const) {
        state.teams[player].forEach((position, teamIndex) => {
          if (position !== node.id) return;
          const offset = teamIndex === 0 ? -5 : 5;
          const token = svg("circle", {
            cx: String(offset),
            cy: "-1",
            r: "5.5",
            class: `team-token ${player}`,
          });
          group.append(token);
        });
      }
    }
    addText(group, 0, 34, node.label, "node-label");
    group.addEventListener("click", () => selectNode(node.id));
    group.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectNode(node.id);
      }
    });
    mapElement.append(group);
  }
}
function renderActions(): void {
  const container = $("legal-actions");
  container.replaceChildren();
  const actions = getStage1LegalActions(state).filter((action) =>
    action.type !== "move-survey-team" || action.teamIndex === selectedTeam);
  if (actions.length === 0) {
    const empty = document.createElement("p");
    empty.className = "desc";
    empty.textContent = "No legal actions available.";
    container.append(empty);
    return;
  }
  for (const action of actions) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = actionLabel(action);
    button.addEventListener("click", () => chooseAction(action));
    container.append(button);
  }
}
function renderLog(): void {
  const container = $("action-log");
  container.replaceChildren();
  if (actionLog.length === 0) {
    const empty = document.createElement("p");
    empty.className = "desc";
    empty.textContent = "No actions yet. The match is ready.";
    container.append(empty);
    return;
  }
  for (const item of actionLog) {
    const row = document.createElement("div");
    row.className = "log-entry";
    row.textContent = item;
    container.append(row);
  }
}
function render(): void {
  $("round").textContent = `${state.round} / ${STAGE1_MATCH_ROUNDS}`;
  $("active-player").textContent = state.activePlayer.toUpperCase();
  $("west-score").textContent = String(state.scores.west);
  $("east-score").textContent = String(state.scores.east);
  $("match-state").textContent = state.finished ? "FINISHED" : "LIVE";
  $("turn-title").textContent = state.finished ? "Match complete" : `${state.activePlayer.toUpperCase()} to act`;
  $("turn-description").textContent = state.finished
    ? (state.scores.west === state.scores.east ? "The match is a draw." : `${state.scores.west > state.scores.east ? "West" : "East"} wins this experimental match.`)
    : message;
  $("action-count").textContent = `${(state.round - 1) * 2 + state.turnInRound} / 24`;
  const roundScore = calculateStage1RoundScore(state);
  $("round-score").textContent = `${roundScore.west} : ${roundScore.east}`;
  $("first-player").textContent = `First player: ${firstPlayer === "west" ? "West" : "East"}`;
  $("team-0").setAttribute("aria-pressed", String(selectedTeam === 0));
  $("team-1").setAttribute("aria-pressed", String(selectedTeam === 1));
  $("team-controls").hidden = model !== "objective";
  $("action-help").textContent = model === "objective"
    ? `Team ${selectedTeam + 1} moves at most ${STAGE1_OBJECTIVE_MOVE_BUDGET.toFixed(2)} route-cost units per action.`
    : "Choose a highlighted map element or use the legal-action list.";
  renderMap();
  renderActions();
  renderLog();
  document.body.dataset.stage1Model = model;
  document.body.dataset.stage1Round = String(state.round);
  document.body.dataset.stage1ActivePlayer = state.activePlayer;
  document.body.dataset.stage1WestScore = String(state.scores.west);
  document.body.dataset.stage1EastScore = String(state.scores.east);
  document.body.dataset.stage1Finished = String(state.finished);
}
for (const modelName of ["region", "route", "objective"] as const) {
  $("model-" + modelName).addEventListener("click", () => setModel(modelName));
}
$("reset").addEventListener("click", resetMatch);
$("first-player").addEventListener("click", () => {
  firstPlayer = other(firstPlayer);
  resetMatch();
});
$("team-0").addEventListener("click", () => { selectedTeam = 0; render(); });
$("team-1").addEventListener("click", () => { selectedTeam = 1; render(); });

function runSmokeTest(): void {
  setModel("region");
  const regionWest = mapElement.querySelector<SVGGElement>('[data-node-id="west-center"]');
  regionWest?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  const regionAfterWest = state.activePlayer === "east";
  const regionEast = mapElement.querySelector<SVGGElement>('[data-node-id="east-center"]');
  regionEast?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  const regionAfterRound = state.round === 2 && state.scores.west === 4 && state.scores.east === 4;

  setModel("route");
  const routeWest = mapElement.querySelector<SVGLineElement>('.edge-hit[data-edge-id="west-start-center"]');
  routeWest?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  const routeAfterWest = state.activePlayer === "east";
  const routeEast = mapElement.querySelector<SVGLineElement>('.edge-hit[data-edge-id="east-center-start"]');
  routeEast?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  const routeAfterRound = state.round === 2 && state.scores.west === 2 && state.scores.east === 2;

  // Cut West's connection to Open Measure and verify that its downstream claim becomes visibly dormant.
  resetMatch();
  const routeDenialSequence: Stage1Action[] = [
    { type: "place-route-influence", edgeId: "west-start-center" },
    { type: "place-route-influence", edgeId: "east-center-start" },
    { type: "place-route-influence", edgeId: "west-to-open-measure" },
    { type: "place-route-influence", edgeId: "open-measure-to-east" },
    { type: "place-route-influence", edgeId: "open-measure-south" },
    { type: "place-route-influence", edgeId: "west-to-open-measure" },
  ];
  for (const action of routeDenialSequence) chooseAction(action);
  const activeRoute = mapElement.querySelector<SVGLineElement>('.edge[data-edge-id="west-start-center"]');
  const dormantRoute = mapElement.querySelector<SVGLineElement>('.edge[data-edge-id="open-measure-south"]');
  const dormantRouteHit = mapElement.querySelector<SVGLineElement>('.edge-hit[data-edge-id="open-measure-south"]');
  const routeConnectivityVisible = activeRoute?.dataset.routeStatus === "active"
    && dormantRoute?.dataset.routeOwner === "west"
    && dormantRoute.dataset.routeStatus === "dormant"
    && dormantRoute.classList.contains("route-dormant")
    && (dormantRouteHit?.getAttribute("aria-label") ?? "").includes("dormant and excluded from scoring");

  setModel("objective");
  const objectiveWest = mapElement.querySelector<SVGGElement>('[data-node-id="open-measure"]');
  objectiveWest?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  const objectiveAfterWest = state.activePlayer === "east" && state.teams.west[0] === "open-measure";
  const objectiveEast = mapElement.querySelector<SVGGElement>('[data-node-id="open-measure"]');
  objectiveEast?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  const objectiveAfterRound = state.round === 2 && state.scores.west === 0 && state.scores.east === 0;

  const checks = {
    regionAfterWest,
    regionAfterRound,
    routeAfterWest,
    routeAfterRound,
    routeConnectivityVisible,
    objectiveAfterWest,
    objectiveAfterRound,
  };
  const passed = Object.values(checks).every(Boolean);
  document.body.dataset.stage1Smoke = passed ? "pass" : "fail";
  document.body.dataset.stage1SmokeResults = encodeURIComponent(JSON.stringify(checks));
}
render();
if (new URLSearchParams(window.location.search).get("smoke") === "1") runSmokeTest();
