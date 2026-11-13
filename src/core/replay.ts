import { applyLegacyPlayerCommand, validateLegacyPlayerCommand, type LegacyPlayerCommand } from "./commands";
import { cloneLegacyV1State } from "./legacy-state";
import { assertLegacyStateInvariants } from "./invariants";
import { advanceLegacyV1Step } from "./step";
import type { MatchState } from "./types";

export const LEGACY_REPLAY_SCHEMA_VERSION = 1 as const;
export const LEGACY_REPLAY_RULESET = "legacy-v1" as const;

export type ReplayEntry =
  | { type: "command"; command: LegacyPlayerCommand }
  | { type: "step" };

export interface LegacyReplayLog {
  schemaVersion: typeof LEGACY_REPLAY_SCHEMA_VERSION;
  ruleset: typeof LEGACY_REPLAY_RULESET;
  initialState: MatchState;
  entries: ReplayEntry[];
}

export interface LegacyReplayResult {
  state: MatchState;
  events: ReturnType<typeof advanceLegacyV1Step>["events"];
}

/** Create an independent replay log from a known initial state. */
export function createLegacyReplayLog(initialState: MatchState): LegacyReplayLog {
  assertLegacyStateInvariants(initialState);
  return {
    schemaVersion: LEGACY_REPLAY_SCHEMA_VERSION,
    ruleset: LEGACY_REPLAY_RULESET,
    initialState: cloneLegacyV1State(initialState),
    entries: [],
  };
}

/**
 * Append only commands that are legal in the supplied current state.
 * The caller records the resulting state separately by applying the command.
 */
export function recordLegacyReplayCommand(
  log: LegacyReplayLog,
  currentState: MatchState,
  command: LegacyPlayerCommand,
): LegacyReplayLog {
  assertReplayHeader(log);
  const replayedState = replayLegacyMatch(log).state;
  if (calculateLegacyStateChecksum(replayedState) !== calculateLegacyStateChecksum(currentState)) {
    throw new Error("Current state does not match the state produced by this replay log.");
  }
  const validation = validateLegacyPlayerCommand(currentState, command);
  if (!validation.valid) {
    throw new Error("Cannot record rejected command: " + validation.reason);
  }
  return {
    ...log,
    entries: [...log.entries, { type: "command", command: { ...command } }],
  };
}

/** Record one explicit simulation tick. Wall-clock time is never recorded. */
export function recordLegacyReplayStep(log: LegacyReplayLog): LegacyReplayLog {
  assertReplayHeader(log);
  return { ...log, entries: [...log.entries, { type: "step" }] };
}

/** Replay a log using the same command and simulation functions as the game. */
export function replayLegacyMatch(log: LegacyReplayLog): LegacyReplayResult {
  assertReplayHeader(log);
  assertLegacyStateInvariants(log.initialState);

  let state = cloneLegacyV1State(log.initialState);
  const events: LegacyReplayResult["events"] = [];

  for (const [index, entry] of log.entries.entries()) {
    const entryType = (entry as { type?: unknown }).type;
    if (entryType === "command") {
      const command = (entry as Extract<ReplayEntry, { type: "command" }>).command;
      const result = applyLegacyPlayerCommand(state, command);
      if (!result.applied) {
        throw new Error("Replay command " + index + " was rejected: " + result.reason);
      }
      state = result.state;
    } else if (entryType === "step") {
      const result = advanceLegacyV1Step(state);
      state = result.state;
      events.push(...result.events);
    } else {
      throw new Error("Replay entry " + index + " has an unknown type.");
    }
    assertLegacyStateInvariants(state);
  }

  return { state, events };
}

function assertReplayHeader(log: LegacyReplayLog): void {
  if (!log || typeof log !== "object" || Array.isArray(log)) {
    throw new Error("Replay log must be an object.");
  }
  if (log.schemaVersion !== LEGACY_REPLAY_SCHEMA_VERSION) {
    throw new Error("Unsupported replay schema version.");
  }
  if (log.ruleset !== LEGACY_REPLAY_RULESET) {
    throw new Error("Unsupported replay ruleset.");
  }
  if (!Array.isArray(log.entries)) {
    throw new Error("Replay entries must be an array.");
  }
}

/**
 * Canonical JSON with sorted object keys, preserving array order.
 * This is a deterministic encoding helper, not a general-purpose serializer.
 */
export function canonicalizeLegacyReplayValue(value: unknown): string {
  const ancestors = new Set<object>();

  function visit(current: unknown): string {
    if (current === null || typeof current === "string" || typeof current === "boolean") {
      return JSON.stringify(current);
    }
    if (typeof current === "number") {
      if (!Number.isFinite(current)) throw new Error("Canonical replay data cannot contain non-finite numbers.");
      return JSON.stringify(current);
    }
    if (Array.isArray(current)) {
      if (ancestors.has(current)) throw new Error("Canonical replay data cannot contain cycles.");
      ancestors.add(current);
      const result = "[" + current.map((item) => {
        if (item === undefined) throw new Error("Canonical replay arrays cannot contain undefined.");
        return visit(item);
      }).join(",") + "]";
      ancestors.delete(current);
      return result;
    }
    if (typeof current === "object") {
      const object = current as Record<string, unknown>;
      if (ancestors.has(object)) throw new Error("Canonical replay data cannot contain cycles.");
      ancestors.add(object);
      const fields = Object.keys(object)
        .filter((key) => object[key] !== undefined)
        .sort()
        .map((key) => JSON.stringify(key) + ":" + visit(object[key]));
      ancestors.delete(object);
      return "{" + fields.join(",") + "}";
    }
    throw new Error("Canonical replay data contains an unsupported value.");
  }

  return visit(value);
}

/**
 * FNV-1a 64-bit checksum over canonical UTF-8 JSON.
 * Useful for deterministic regression checks; it is NOT cryptographic and
 * must never be used for authentication, anti-cheat, or security decisions.
 */
export function calculateLegacyStateChecksum(state: MatchState): string {
  const canonical = canonicalizeLegacyReplayValue(state);
  const bytes: number[] = [];
  for (let index = 0; index < canonical.length; index += 1) {
    const codePoint = canonical.codePointAt(index);
    if (codePoint === undefined) continue;
    if (codePoint > 0xffff) index += 1;
    if (codePoint <= 0x7f) {
      bytes.push(codePoint);
    } else if (codePoint <= 0x7ff) {
      bytes.push(0xc0 | (codePoint >> 6), 0x80 | (codePoint & 0x3f));
    } else if (codePoint <= 0xffff) {
      bytes.push(0xe0 | (codePoint >> 12), 0x80 | ((codePoint >> 6) & 0x3f), 0x80 | (codePoint & 0x3f));
    } else {
      bytes.push(0xf0 | (codePoint >> 18), 0x80 | ((codePoint >> 12) & 0x3f), 0x80 | ((codePoint >> 6) & 0x3f), 0x80 | (codePoint & 0x3f));
    }
  }
  const mask = 0xffffffffffffffffn;
  let hash = 0xcbf29ce484222325n;
  for (const byte of bytes) {
    hash ^= BigInt(byte);
    hash = (hash * 0x100000001b3n) & mask;
  }
  return hash.toString(16).padStart(16, "0");
}
