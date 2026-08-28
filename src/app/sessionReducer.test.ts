import { describe, expect, it } from "vitest";
import { expressions, missions } from "../content/missions";
import { listFocusExpressions } from "../domain/honorificEvaluator";
import {
  canAdvance,
  createInitialSessionState,
  sessionReducer,
} from "./sessionReducer";
import type { SessionAction, SessionState } from "./sessionReducer";

function startedState(): SessionState {
  return sessionReducer(createInitialSessionState(), { type: "START" });
}

type DriveStep =
  | "CONTEXT"
  | "GOAL"
  | "COMPARE"
  | "FIT"
  | "REPAIR"
  | "ALTERNATIVES";

function driveMission(
  state: SessionState,
  missionIndex: number,
  upto: DriveStep,
): SessionState {
  const mission = missions[missionIndex];
  state = sessionReducer(state, { type: "SET_RELATION", missionIndex, relation: mission.relation });
  state = sessionReducer(state, { type: "SET_SETTING", missionIndex, setting: mission.setting });
  if (upto === "CONTEXT") return state;
  state = sessionReducer(state, { type: "NEXT" });
  state = sessionReducer(state, { type: "SET_GOAL", missionIndex, goal: mission.speechGoal });
  if (upto === "GOAL") return state;
  state = sessionReducer(state, { type: "NEXT" });
  const correctCompare = mission.compareQuestion.choices.find(
    (choice) => choice.correct,
  );
  if (!correctCompare) throw new Error("비교 정답 없음");
  state = sessionReducer(state, { type: "SET_COMPARE", missionIndex, choiceId: correctCompare.id });
  if (upto === "COMPARE") return state;
  state = sessionReducer(state, { type: "NEXT" });
  for (const { expression, fit } of listFocusExpressions(mission, expressions)) {
    state = sessionReducer(state, {
      type: "SET_FIT",
      missionIndex,
      expressionId: expression.id,
      fit,
    });
  }
  if (upto === "FIT") return state;
  state = sessionReducer(state, { type: "NEXT" });
  state = sessionReducer(state, { type: "SET_REPAIR", missionIndex, optionId: mission.repairOptions[0].id });
  if (upto === "REPAIR") return state;
  state = sessionReducer(state, { type: "NEXT" });
  state = sessionReducer(state, { type: "ACK_ALTERNATIVES", missionIndex });
  return state;
}

function progressedToStep(step: DriveStep, missionIndex = 0): SessionState {
  let state = startedState();
  for (let index = 0; index < missionIndex; index += 1) {
    state = driveMission(state, index, "ALTERNATIVES");
  }
  return driveMission(state, missionIndex, step);
}

function completedAllMissions(): SessionState {
  let state = startedState();
  for (let index = 0; index < missions.length; index += 1) {
    state = driveMission(state, index, "ALTERNATIVES");
    state = sessionReducer(state, { type: "NEXT" });
  }
  return state;
}

describe("세션 전이", () => {
  it("입구에서 시작하면 첫 미션 상황판으로 간다", () => {
    const state = startedState();
    expect(state.step).toBe("CONTEXT");
    expect(state.missionIndex).toBe(0);
  });

  it("필수 응답이 없으면 다음 단계로 가지 않는다", () => {
    const state = startedState();
    const next = sessionReducer(state, { type: "NEXT" });
    expect(next.step).toBe("CONTEXT");
    expect(next).toBe(state);
  });

  it("여섯 미션을 모두 마치면 보고서로 가고 완료로 잠긴다", () => {
    const state = completedAllMissions();
    expect(state.step).toBe("REPORT");
    expect(state.finished).toBe(true);
  });
});

describe("응답 기록", () => {
  it("첫 목적 선택과 최종 선택을 따로 기록한다", () => {
    let state = startedState();
    state = sessionReducer(state, { type: "SET_RELATION", missionIndex: 0, relation: "teacher" });
    state = sessionReducer(state, { type: "SET_SETTING", missionIndex: 0, setting: "classroom" });
    state = sessionReducer(state, { type: "NEXT" });
    state = sessionReducer(state, { type: "SET_GOAL", missionIndex: 0, goal: "announce" });
    state = sessionReducer(state, { type: "SET_GOAL", missionIndex: 0, goal: "request" });
    const record = state.responses["honorific-teacher-01"];
    expect(record.firstGoalChoice).toBe("announce");
    expect(record.goalChoice).toBe("request");
  });

  it("목적이 맞아야 다음 단계로 진행한다", () => {
    let state = progressedToStep("GOAL");
    state = sessionReducer(state, { type: "SET_GOAL", missionIndex: 0, goal: "ask" });
    state = sessionReducer(state, { type: "NEXT" });
    expect(state.step).toBe("GOAL");
    state = sessionReducer(state, { type: "SET_GOAL", missionIndex: 0, goal: "request" });
    state = sessionReducer(state, { type: "NEXT" });
    expect(state.step).toBe("COMPARE");
  });
});

describe("전이 잠금", () => {
  it("다른 미션의 오래된 응답은 상태를 바꾸지 않는다", () => {
    const state = progressedToStep("GOAL");
    const stale = sessionReducer(state, {
      type: "SET_GOAL",
      missionIndex: 3,
      goal: "announce",
    });
    expect(stale).toBe(state);
  });

  it("완료 뒤에는 응답을 바꿀 수 없다", () => {
    const state = completedAllMissions();
    const locked = sessionReducer(state, {
      type: "SET_GOAL",
      missionIndex: 0,
      goal: "ask",
    });
    expect(locked).toBe(state);
  });

  it("알 수 없는 action은 상태를 바꾸지 않는다", () => {
    const state = startedState();
    const unknown = sessionReducer(state, {
      type: "SOMETHING_ELSE",
    } as unknown as SessionAction);
    expect(unknown).toBe(state);
  });
});

describe("뒤로 가기와 다시 하기", () => {
  it("back은 직전 단계로 가면서 응답을 보존한다", () => {
    const state = progressedToStep("GOAL");
    const back = sessionReducer(state, { type: "BACK" });
    expect(back.step).toBe("CONTEXT");
    expect(back.responses["honorific-teacher-01"].relationChoice).toBe("teacher");
    expect(back.responses["honorific-teacher-01"].goalChoice).toBe("request");
  });

  it("첫 미션 상황판에서 back하면 입구로 돌아간다", () => {
    const state = progressedToStep("CONTEXT");
    const back = sessionReducer(state, { type: "BACK" });
    expect(back.step).toBe("INTRO");
  });

  it("restartConfirmed는 응답을 완전히 비운 새 상태를 만든다", () => {
    const state = progressedToStep("GOAL");
    const restarted = sessionReducer(state, { type: "RESTART_CONFIRMED" });
    expect(restarted.step).toBe("INTRO");
    expect(restarted.missionIndex).toBe(0);
    expect(restarted.responses["honorific-teacher-01"].goalChoice).toBeUndefined();
    expect(restarted).not.toBe(state);
    expect(restarted.responses).not.toBe(state.responses);
  });
});

describe("canAdvance", () => {
  it("단계별 요구가 채워졌는지 순수하게 계산한다", () => {
    const contextState = progressedToStep("CONTEXT");
    expect(canAdvance(contextState, missions[0])).toBe(true);
    const goalState = progressedToStep("GOAL");
    expect(canAdvance(goalState, missions[0])).toBe(true);
    const empty = startedState();
    expect(canAdvance(empty, missions[0])).toBe(false);
  });
});
