import type { StrategicMapDefinition } from "./types";

/**
 * The Long Wind greybox v0.1.
 *
 * This is a topology hypothesis derived from the authored map brief, not a
 * playable ruleset. Edge weights are abstract route-cost units, not seconds.
 * The objective nodes are candidate contest locations with no scoring effect.
 */
export const LONG_WIND_V01: StrategicMapDefinition = {
  id: "vorava-long-wind",
  name: "The Long Wind",
  version: "0.1.0",
  status: "hypothesis",
  designIntent:
    "A mirrored open-field benchmark with a shorter exposed central approach, two credible flank approaches, and lateral links that preserve route switching.",
  nodes: [
    { id: "start-west", label: "West Start", kind: "start", x: 0.04, y: 0.5, mirrorId: "start-east", description: "West player start slot." },
    { id: "west-north", label: "Northwest Approach", kind: "junction", x: 0.22, y: 0.18, mirrorId: "east-north", description: "Entry to the north windline." },
    { id: "west-center", label: "West Approach", kind: "junction", x: 0.22, y: 0.5, mirrorId: "east-center", description: "Entry to the exposed central measure." },
    { id: "west-south", label: "Southwest Approach", kind: "junction", x: 0.22, y: 0.82, mirrorId: "east-south", description: "Entry to the south windline." },
    { id: "measure-north", label: "North Windline", kind: "objective", x: 0.5, y: 0.18, mirrorId: "measure-north", description: "Candidate flank contest point. No gameplay reward is assigned." },
    { id: "open-measure", label: "Open Measure", kind: "objective", x: 0.5, y: 0.5, mirrorId: "open-measure", description: "Central landmark and candidate contest point. No gameplay reward is assigned." },
    { id: "measure-south", label: "South Windline", kind: "objective", x: 0.5, y: 0.82, mirrorId: "measure-south", description: "Candidate flank contest point. No gameplay reward is assigned." },
    { id: "east-north", label: "Northeast Approach", kind: "junction", x: 0.78, y: 0.18, mirrorId: "west-north", description: "Entry from the north windline toward the east start." },
    { id: "east-center", label: "East Approach", kind: "junction", x: 0.78, y: 0.5, mirrorId: "west-center", description: "Entry from the central measure toward the east start." },
    { id: "east-south", label: "Southeast Approach", kind: "junction", x: 0.78, y: 0.82, mirrorId: "west-south", description: "Entry from the south windline toward the east start." },
    { id: "start-east", label: "East Start", kind: "start", x: 0.96, y: 0.5, mirrorId: "start-west", description: "East player start slot." }
  ],
  edges: [
    { id: "west-start-north", from: "start-west", to: "west-north", weight: 0.9, band: "north" },
    { id: "west-start-center", from: "start-west", to: "west-center", weight: 0.9, band: "central" },
    { id: "west-start-south", from: "start-west", to: "west-south", weight: 0.9, band: "south" },
    { id: "northwest-to-north", from: "west-north", to: "measure-north", weight: 1.25, band: "north" },
    { id: "west-to-open-measure", from: "west-center", to: "open-measure", weight: 1, band: "central" },
    { id: "southwest-to-south", from: "west-south", to: "measure-south", weight: 1.25, band: "south" },
    { id: "north-to-northeast", from: "measure-north", to: "east-north", weight: 1.25, band: "north" },
    { id: "open-measure-to-east", from: "open-measure", to: "east-center", weight: 1, band: "central" },
    { id: "south-to-southeast", from: "measure-south", to: "east-south", weight: 1.25, band: "south" },
    { id: "east-north-start", from: "east-north", to: "start-east", weight: 0.9, band: "north" },
    { id: "east-center-start", from: "east-center", to: "start-east", weight: 0.9, band: "central" },
    { id: "east-south-start", from: "east-south", to: "start-east", weight: 0.9, band: "south" },
    { id: "west-north-center", from: "west-north", to: "west-center", weight: 0.72, band: "cross-link" },
    { id: "west-center-south", from: "west-center", to: "west-south", weight: 0.72, band: "cross-link" },
    { id: "measure-north-open", from: "measure-north", to: "open-measure", weight: 0.72, band: "cross-link" },
    { id: "open-measure-south", from: "open-measure", to: "measure-south", weight: 0.72, band: "cross-link" },
    { id: "east-north-center", from: "east-north", to: "east-center", weight: 0.72, band: "cross-link" },
    { id: "east-center-south", from: "east-center", to: "east-south", weight: 0.72, band: "cross-link" }
  ],
  startSlots: [
    { id: "west-seat", label: "West Seat", nodeId: "start-west", mirrorId: "east-seat" },
    { id: "east-seat", label: "East Seat", nodeId: "start-east", mirrorId: "west-seat" }
  ]
};
