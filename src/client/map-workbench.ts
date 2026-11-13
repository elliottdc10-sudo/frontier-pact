import { LONG_WIND_V01 } from "../map/long-wind";
import { calculateStrategicMapMetrics, shortestPathWeights, validateStrategicMap } from "../map/metrics";
import type { StrategicMapNode } from "../map/types";

const NS = "http://www.w3.org/2000/svg";
function requireMapSvg(): SVGSVGElement {
  const element = document.querySelector("#map");
  if (!(element instanceof SVGSVGElement)) throw new Error("Missing map SVG.");
  return element;
}
const mapElement = requireMapSvg();
const $ = (id: string): HTMLElement => {
  const element = document.getElementById(id);
  if (!element) throw new Error(`Missing workbench element: ${id}`);
  return element;
};
const metrics = calculateStrategicMapMetrics(LONG_WIND_V01);
const validation = validateStrategicMap(LONG_WIND_V01);
let selectedNodeId = "open-measure";

function svgElement<K extends keyof SVGElementTagNameMap>(tag: K, attributes: Record<string, string>): SVGElementTagNameMap[K] {
  const element = document.createElementNS(NS, tag);
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
  return element;
}

function appendText(parent: SVGElement, x: number, y: number, value: string, className: string): void {
  const text = svgElement("text", { x: String(x), y: String(y), class: className });
  text.textContent = value;
  parent.append(text);
}

function nodePosition(node: StrategicMapNode): { x: number; y: number } {
  return { x: 60 + node.x * 880, y: 55 + node.y * 450 };
}

function renderGraph(): void {
  mapElement.replaceChildren();
  for (const edge of LONG_WIND_V01.edges) {
    const from = LONG_WIND_V01.nodes.find((node) => node.id === edge.from);
    const to = LONG_WIND_V01.nodes.find((node) => node.id === edge.to);
    if (!from || !to) continue;
    const a = nodePosition(from);
    const b = nodePosition(to);
    const line = svgElement("line", { x1: String(a.x), y1: String(a.y), x2: String(b.x), y2: String(b.y), class: `edge ${edge.band}` });
    line.dataset.edgeId = edge.id;
    mapElement.append(line);
    if (edge.band !== "cross-link") {
      appendText(mapElement, (a.x + b.x) / 2, (a.y + b.y) / 2 - 9, edge.weight.toFixed(2), "edge-label");
    }
  }
  for (const node of LONG_WIND_V01.nodes) {
    const { x, y } = nodePosition(node);
    const group = svgElement("g", {
      class: `node ${node.kind}`,
      transform: `translate(${x} ${y})`,
      tabindex: "0",
      role: "button",
      "aria-label": `${node.label}. ${node.description}`,
      "aria-pressed": String(node.id === selectedNodeId),
    });
    group.dataset.nodeId = node.id;
    group.append(svgElement("circle", { r: node.kind === "objective" ? "17" : node.kind === "start" ? "16" : "13" }));
    const label = svgElement("text", { y: "34" });
    label.textContent = node.label;
    group.append(label);
    group.addEventListener("click", () => selectNode(node.id));
    group.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectNode(node.id);
      }
    });
    mapElement.append(group);
  }
  mapElement.querySelectorAll<SVGGElement>(".node").forEach((node) => {
    node.classList.toggle("selected", node.dataset.nodeId === selectedNodeId);
    node.setAttribute("aria-pressed", String(node.dataset.nodeId === selectedNodeId));
  });
}

function addMetricRow(parent: HTMLElement, label: string, value: string): void {
  const row = document.createElement("div");
  row.className = "metric-row";
  const name = document.createElement("span");
  name.textContent = label;
  const result = document.createElement("b");
  result.textContent = value;
  row.append(name, result);
  parent.append(row);
}

function renderSelection(): void {
  const node = LONG_WIND_V01.nodes.find((item) => item.id === selectedNodeId);
  const box = $("selection");
  box.replaceChildren();
  if (!node) return;
  const title = document.createElement("div");
  title.className = "selection";
  title.textContent = node.label;
  const type = document.createElement("div");
  type.className = "eyebrow";
  type.textContent = node.kind.replace("-", " ");
  const description = document.createElement("p");
  description.className = "desc";
  description.textContent = node.description;
  const west = shortestPathWeights(LONG_WIND_V01, "start-west").get(node.id);
  const east = shortestPathWeights(LONG_WIND_V01, "start-east").get(node.id);
  const distance = document.createElement("div");
  distance.className = "metric-row";
  distance.textContent = `West ${west?.toFixed(2) ?? "—"} · East ${east?.toFixed(2) ?? "—"} route cost`;
  box.append(type, title, description, distance);
}

function renderMetrics(): void {
  $("node-count").textContent = String(metrics.nodeCount);
  $("edge-count").textContent = String(metrics.edgeCount);
  $("objective-count").textContent = String(metrics.objectiveCount);
  $("central-delta").textContent = metrics.centralVsFlankDelta?.toFixed(2) ?? "TBD";

  const distances = $("distances");
  distances.replaceChildren();
  for (const item of metrics.objectiveDistances) {
    addMetricRow(distances, item.objectiveLabel, item.westDistance.toFixed(2));
  }
  const bands = $("bands");
  bands.replaceChildren();
  for (const [band, count] of Object.entries(metrics.approachEdgeCounts)) {
    addMetricRow(bands, band.replace("-", " "), String(count));
  }

  $("validation-status").textContent = validation.valid ? "STRUCTURE VALID · HYPOTHESIS" : "VALIDATION FAILED";
  $("validation-details").textContent = validation.valid
    ? "Connected graph. Mirrored nodes, start slots, and edge weights pass structural checks. This is not a gameplay-balance result."
    : validation.errors.join(" ");
}

function selectNode(id: string): void {
  selectedNodeId = id;
  renderGraph();
  renderSelection();
}

renderGraph();
renderSelection();
renderMetrics();
document.body.dataset.mapValidation = validation.valid ? "pass" : "fail";
document.body.dataset.mapNodeCount = String(metrics.nodeCount);
document.body.dataset.mapEdgeCount = String(metrics.edgeCount);


function runMapWorkbenchSmokeTest(): void {
  const northNode = mapElement.querySelector<SVGGElement>('[data-node-id="measure-north"]');
  const centralNode = mapElement.querySelector<SVGGElement>('[data-node-id="open-measure"]');
  const initialSelection = selectedNodeId === "open-measure";
  northNode?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  const mouseSelection = selectedNodeId === "measure-north";
  centralNode?.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
  const keyboardSelection = selectedNodeId === "open-measure";
  const checks = {
    validTopology: validation.valid,
    expectedNodeCount: metrics.nodeCount === 11,
    expectedEdgeCount: metrics.edgeCount === 18,
    expectedObjectiveCount: metrics.objectiveCount === 3,
    centralRouteIsShorter: (metrics.centralVsFlankDelta ?? 0) > 0,
    initialSelection,
    mouseSelection,
    keyboardSelection,
  };
  const passed = Object.values(checks).every(Boolean);
  document.body.dataset.mapSmoke = passed ? "pass" : "fail";
  document.body.dataset.mapSmokeResults = encodeURIComponent(JSON.stringify({
    checks,
    metrics,
    errors: validation.errors,
  }));
}

if (new URLSearchParams(window.location.search).get("smoke") === "1") {
  runMapWorkbenchSmokeTest();
}
