import { describe, expect, it } from "vitest";
import { applyLegacyPlayerCommand } from "./commands";
import { createLegacyV1State } from "./legacy-state";
import {
  calculateLegacyStateChecksum,
  canonicalizeLegacyReplayValue,
  createLegacyReplayLog,
  recordLegacyReplayCommand,
  recordLegacyReplayStep,
  replayLegacyMatch,
} from "./replay";

describe("Legacy Prototype v1 deterministic replay", () => {
  it("replays the same command and tick sequence to the same state checksum", () => {
    const initial = createLegacyV1State("duel");
    const command = { type: "recruit", regionId: 0 } as const;
    const accepted = applyLegacyPlayerCommand(initial, command);
    expect(accepted.applied).toBe(true);
    if (!accepted.applied) return;

    let log = createLegacyReplayLog(initial);
    log = recordLegacyReplayCommand(log, initial, command);
    log = recordLegacyReplayStep(log);
    log = recordLegacyReplayStep(log);

    const first = replayLegacyMatch(log);
    const second = replayLegacyMatch(log);
    expect(calculateLegacyStateChecksum(first.state)).toBe(calculateLegacyStateChecksum(second.state));
    expect(first.state).toEqual(second.state);
    expect(first.state.gold).toBe(94);
    expect(first.state.tick).toBe(2);
    expect(initial.gold).toBe(120);
  });

  it("does not mutate the source log when recording entries", () => {
    const initial = createLegacyV1State("duel");
    const log = createLegacyReplayLog(initial);
    const next = recordLegacyReplayCommand(log, initial, { type: "recruit", regionId: 0 });
    expect(log.entries).toHaveLength(0);
    expect(next.entries).toHaveLength(1);
    expect(initial.regions[0]?.units).toBe(42);
  });

  it("refuses to record an invalid command", () => {
    const initial = createLegacyV1State("duel");
    const log = createLegacyReplayLog(initial);
    expect(() => recordLegacyReplayCommand(log, initial, { type: "recruit", regionId: 1 }))
      .toThrow("Cannot record rejected command: not-player-owned");
  });


  it("refuses to append a command against a state that diverged from replay history", () => {
    const initial = createLegacyV1State("duel");
    const log = createLegacyReplayLog(initial);
    const diverged = { ...initial, gold: 999 };
    expect(() => recordLegacyReplayCommand(log, diverged, { type: "recruit", regionId: 0 }))
      .toThrow("Current state does not match the state produced by this replay log.");
  });

  it("rejects unsupported replay schema versions and rulesets", () => {
    const log = createLegacyReplayLog(createLegacyV1State("duel"));
    expect(() => replayLegacyMatch({ ...log, schemaVersion: 2 } as never))
      .toThrow("Unsupported replay schema version.");
    expect(() => replayLegacyMatch({ ...log, ruleset: "future-rules" } as never))
      .toThrow("Unsupported replay ruleset.");
  });

  it("canonicalizes object keys without changing array order", () => {
    expect(canonicalizeLegacyReplayValue({ z: 1, a: { y: 2, x: 3 } }))
      .toBe(canonicalizeLegacyReplayValue({ a: { x: 3, y: 2 }, z: 1 }));
    expect(canonicalizeLegacyReplayValue([1, 2])).not.toBe(canonicalizeLegacyReplayValue([2, 1]));
  });

  it("rejects cyclic and non-finite canonical data", () => {
    const cyclic: { self?: unknown } = {};
    cyclic.self = cyclic;
    expect(() => canonicalizeLegacyReplayValue(cyclic)).toThrow("cannot contain cycles");
    expect(() => canonicalizeLegacyReplayValue({ value: Number.NaN })).toThrow("non-finite numbers");
  });
});
