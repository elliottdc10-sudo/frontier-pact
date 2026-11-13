export type MapNodeKind = "start" | "junction" | "landmark" | "objective";
export type ApproachBand = "north" | "central" | "south" | "cross-link";

export interface StrategicMapNode {
  readonly id: string;
  readonly label: string;
  readonly kind: MapNodeKind;
  readonly x: number;
  readonly y: number;
  readonly mirrorId: string;
  readonly description: string;
}

export interface StrategicMapEdge {
  readonly id: string;
  readonly from: string;
  readonly to: string;
  readonly weight: number;
  readonly band: ApproachBand;
}

export interface StrategicMapStartSlot {
  readonly id: string;
  readonly label: string;
  readonly nodeId: string;
  readonly mirrorId: string;
}

export interface StrategicMapDefinition {
  readonly id: string;
  readonly name: string;
  readonly version: string;
  readonly status: "hypothesis";
  readonly designIntent: string;
  readonly nodes: readonly StrategicMapNode[];
  readonly edges: readonly StrategicMapEdge[];
  readonly startSlots: readonly StrategicMapStartSlot[];
}
