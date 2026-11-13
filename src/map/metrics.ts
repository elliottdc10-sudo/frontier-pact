import type { StrategicMapDefinition } from "./types";

export interface MapValidationResult {
  readonly valid: boolean;
  readonly errors: readonly string[];
}

export interface ObjectiveDistance {
  readonly objectiveId: string;
  readonly objectiveLabel: string;
  readonly westDistance: number;
  readonly eastDistance: number;
  readonly mirrorDistanceDelta: number;
}

export interface StrategicMapMetrics {
  readonly nodeCount: number;
  readonly edgeCount: number;
  readonly objectiveCount: number;
  readonly connected: boolean;
  readonly approachEdgeCounts: Readonly<Record<string, number>>;
  readonly objectiveDistances: readonly ObjectiveDistance[];
  readonly centralVsFlankDelta: number | null;
}

interface Neighbor {
  id: string;
  weight: number;
}

function buildAdjacency(map: StrategicMapDefinition): Map<string, Neighbor[]> {
  const adjacency = new Map(map.nodes.map((node) => [node.id, [] as Neighbor[]]));
  for (const edge of map.edges) {
    adjacency.get(edge.from)?.push({ id: edge.to, weight: edge.weight });
    adjacency.get(edge.to)?.push({ id: edge.from, weight: edge.weight });
  }
  return adjacency;
}

export function shortestPathWeights(
  map: StrategicMapDefinition,
  startId: string,
): ReadonlyMap<string, number> {
  const adjacency = buildAdjacency(map);
  const distances = new Map<string, number>(map.nodes.map((node) => [node.id, Number.POSITIVE_INFINITY]));
  const visited = new Set<string>();
  if (!distances.has(startId)) return distances;
  distances.set(startId, 0);

  while (visited.size < map.nodes.length) {
    let current: string | null = null;
    let best = Number.POSITIVE_INFINITY;
    for (const [id, distance] of distances) {
      if (!visited.has(id) && distance < best) {
        current = id;
        best = distance;
      }
    }
    if (current === null) break;
    visited.add(current);
    for (const neighbor of adjacency.get(current) ?? []) {
      const candidate = best + neighbor.weight;
      if (candidate < (distances.get(neighbor.id) ?? Number.POSITIVE_INFINITY)) {
        distances.set(neighbor.id, candidate);
      }
    }
  }
  return distances;
}

function edgeKey(first: string, second: string): string {
  return [first, second].sort().join("|");
}

export function validateStrategicMap(map: StrategicMapDefinition): MapValidationResult {
  const errors: string[] = [];
  const nodeById = new Map(map.nodes.map((node) => [node.id, node]));
  const edgeIds = new Set<string>();
  const nodeIds = new Set<string>();

  for (const node of map.nodes) {
    if (nodeIds.has(node.id)) errors.push(`Duplicate node id: ${node.id}`);
    nodeIds.add(node.id);
    if (!Number.isFinite(node.x) || node.x < 0 || node.x > 1 || !Number.isFinite(node.y) || node.y < 0 || node.y > 1) {
      errors.push(`Node ${node.id} has coordinates outside normalized 0..1 space.`);
    }
    const mirror = nodeById.get(node.mirrorId);
    if (!mirror) errors.push(`Node ${node.id} references missing mirror ${node.mirrorId}.`);
    else {
      if (mirror.mirrorId !== node.id) errors.push(`Mirror relationship is not reciprocal for ${node.id}.`);
      if (Math.abs((node.x + mirror.x) - 1) > 0.000001 || Math.abs(node.y - mirror.y) > 0.000001) {
        errors.push(`Node ${node.id} is not horizontally mirrored by ${mirror.id}.`);
      }
      if (node.kind !== mirror.kind) errors.push(`Mirrored nodes ${node.id} and ${mirror.id} have different kinds.`);
    }
  }

  for (const edge of map.edges) {
    if (edgeIds.has(edge.id)) errors.push(`Duplicate edge id: ${edge.id}`);
    edgeIds.add(edge.id);
    if (!nodeById.has(edge.from) || !nodeById.has(edge.to)) errors.push(`Edge ${edge.id} references a missing node.`);
    if (edge.from === edge.to) errors.push(`Edge ${edge.id} is a self-loop.`);
    if (!Number.isFinite(edge.weight) || edge.weight <= 0) errors.push(`Edge ${edge.id} must have a positive finite weight.`);
  }

  const existingEdges = new Set(map.edges.map((edge) => edgeKey(edge.from, edge.to)));
  const seenUndirectedEdges = new Set<string>();
  for (const edge of map.edges) {
    const undirectedKey = edgeKey(edge.from, edge.to);
    if (seenUndirectedEdges.has(undirectedKey)) errors.push(`Duplicate route between ${edge.from} and ${edge.to}.`);
    seenUndirectedEdges.add(undirectedKey);
    const from = nodeById.get(edge.from);
    const to = nodeById.get(edge.to);
    if (!from || !to) continue;
    const mirroredKey = edgeKey(from.mirrorId, to.mirrorId);
    if (!existingEdges.has(mirroredKey)) errors.push(`Edge ${edge.id} has no mirrored counterpart.`);
    const counterpart = map.edges.find((candidate) => edgeKey(candidate.from, candidate.to) === mirroredKey);
    if (counterpart && Math.abs(counterpart.weight - edge.weight) > 0.000001) {
      errors.push(`Mirrored edges for ${edge.id} have different weights.`);
    }
  }

  const starts = map.startSlots;
  if (starts.length !== 2) errors.push("The Long Wind v0.1 requires exactly two mirrored start slots.");
  for (const slot of starts) {
    if (!nodeById.has(slot.nodeId)) errors.push(`Start slot ${slot.id} references a missing node.`);
    const mirror = starts.find((candidate) => candidate.id === slot.mirrorId);
    if (!mirror || mirror.mirrorId !== slot.id) errors.push(`Start slot ${slot.id} has no reciprocal mirror slot.`);
    const slotNode = nodeById.get(slot.nodeId);
    const mirrorNode = mirror ? nodeById.get(mirror.nodeId) : undefined;
    if (slotNode && slotNode.kind !== "start") errors.push(`Start slot ${slot.id} must reference a start node.`);
    if (slotNode && mirrorNode && slotNode.mirrorId !== mirrorNode.id) errors.push(`Start slot ${slot.id} does not point to its mirrored start node.`);
  }

  const objectives = map.nodes.filter((node) => node.kind === "objective");
  if (objectives.length < 3) errors.push("The baseline greybox needs a central contest point and two flank candidates.");
  if (!map.nodes.some((node) => node.id === "open-measure" && node.kind === "objective")) {
    errors.push("The central Open Measure objective is missing.");
  }

  const adjacency = buildAdjacency(map);
  const firstNode = map.nodes[0];
  if (firstNode) {
    const reached = new Set<string>([firstNode.id]);
    const queue = [firstNode.id];
    while (queue.length) {
      const current = queue.shift();
      if (!current) continue;
      for (const neighbor of adjacency.get(current) ?? []) {
        if (!reached.has(neighbor.id)) {
          reached.add(neighbor.id);
          queue.push(neighbor.id);
        }
      }
    }
    if (reached.size !== map.nodes.length) errors.push("The strategic graph is disconnected.");
  }

  return { valid: errors.length === 0, errors };
}

export function calculateStrategicMapMetrics(map: StrategicMapDefinition): StrategicMapMetrics {
  const west = map.startSlots.find((slot) => slot.id === "west-seat");
  const east = map.startSlots.find((slot) => slot.id === "east-seat");
  const westDistances = shortestPathWeights(map, west?.nodeId ?? "");
  const eastDistances = shortestPathWeights(map, east?.nodeId ?? "");
  const objectives = map.nodes.filter((node) => node.kind === "objective");
  const objectiveDistances = objectives.map((objective) => {
    const mirroredId = map.nodes.find((node) => node.id === objective.mirrorId)?.id ?? objective.id;
    const mirroredObjective = map.nodes.find((node) => node.id === mirroredId) ?? objective;
    const westDistance = westDistances.get(objective.id) ?? Number.POSITIVE_INFINITY;
    const eastDistance = eastDistances.get(mirroredObjective.id) ?? Number.POSITIVE_INFINITY;
    return {
      objectiveId: objective.id,
      objectiveLabel: objective.label,
      westDistance,
      eastDistance,
      mirrorDistanceDelta: Math.abs(westDistance - eastDistance),
    };
  });
  const center = objectiveDistances.find((item) => item.objectiveId === "open-measure");
  const flank = objectiveDistances.filter((item) => item.objectiveId !== "open-measure");
  const averageFlank = flank.length ? flank.reduce((sum, item) => sum + item.westDistance, 0) / flank.length : null;
  const counts: Record<string, number> = { north: 0, central: 0, south: 0, "cross-link": 0 };
  for (const edge of map.edges) counts[edge.band] = (counts[edge.band] ?? 0) + 1;

  return {
    nodeCount: map.nodes.length,
    edgeCount: map.edges.length,
    objectiveCount: objectives.length,
    connected: map.nodes.length > 0 && westDistances.size > 0 && [...westDistances.values()].every(Number.isFinite),
    approachEdgeCounts: counts,
    objectiveDistances,
    centralVsFlankDelta: center && averageFlank !== null ? averageFlank - center.westDistance : null,
  };
}
