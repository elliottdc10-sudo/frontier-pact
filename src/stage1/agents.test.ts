import { describe, expect, it } from "vitest";
import { chooseStage1AgentAction, STAGE1_AGENT_IDS } from "./agents";
import { applyStage1Action, createStage1Match, getStage1LegalActions } from "./engine";
import type { Stage1Model } from "./types";

describe("Stage 1 diagnostic agents", () => {
  it.each<Stage1Model>(["region", "route", "objective"])("%s: every baseline returns a legal action", (model) => {
    for (const agent of STAGE1_AGENT_IDS) {
      const state = createStage1Match(model);
      const action = chooseStage1AgentAction(state, agent, 12345);
      expect(action).not.toBeNull();
      expect(getStage1LegalActions(state)).toContainEqual(action);
      const result = applyStage1Action(state, action!);
      expect(result.applied).toBe(true);
    }
  });

  it("returns the same action for the same state, policy, and seed", () => {
    for (const model of ["region", "route", "objective"] as const) {
      for (const agent of STAGE1_AGENT_IDS) {
        const state = createStage1Match(model, "east");
        expect(chooseStage1AgentAction(state, agent, 987654321))
          .toEqual(chooseStage1AgentAction(state, agent, 987654321));
      }
    }
  });

  it("does not mutate the input state while selecting an action", () => {
    const state = createStage1Match("route");
    const before = JSON.stringify(state);
    chooseStage1AgentAction(state, "frontier-expansion", 44);
    expect(JSON.stringify(state)).toBe(before);
  });

  it("does not return an action when the match is finished", () => {
    const state = createStage1Match("region");
    state.finished = true;
    expect(chooseStage1AgentAction(state, "random-legal", 1)).toBeNull();
  });
});
