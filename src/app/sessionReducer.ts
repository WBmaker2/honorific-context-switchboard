// 세션 상태와 전이 잠금 — step은 정의된 전이표를 통해서만 바뀐다(계획 §9).
// 새로고침 복구나 영구 저장은 의도적으로 구현하지 않는다.
import type { Fit, MissionId, Relation, SessionStep, Setting, SpeechGoal } from "../domain/types";
import { expressions, missions } from "../content/missions";
import {
  evaluateCompareChoice,
  evaluateRepair,
  listFocusExpressions,
} from "../domain/honorificEvaluator";

export interface MissionRecord {
  readonly relationChoice?: Relation;
  readonly settingChoice?: Setting;
  readonly goalChoice?: SpeechGoal;
  readonly firstGoalChoice?: SpeechGoal;
  readonly compareChoice?: string;
  readonly firstCompareChoice?: string;
  readonly fitChoices: Readonly<Record<string, Fit>>;
  readonly firstFitChoices: Readonly<Record<string, Fit>>;
  readonly repairOptionId?: string;
  readonly repairResultExpressionId?: string;
  readonly alternativesAcknowledged?: boolean;
}

export interface SessionState {
  readonly step: SessionStep;
  readonly missionIndex: number;
  readonly revision: number;
  readonly finished: boolean;
  readonly responses: Readonly<Record<MissionId, MissionRecord>>;
}

export type SessionAction =
  | { readonly type: "START" }
  | { readonly type: "SET_RELATION"; readonly missionIndex: number; readonly relation: Relation }
  | { readonly type: "SET_SETTING"; readonly missionIndex: number; readonly setting: Setting }
  | { readonly type: "SET_GOAL"; readonly missionIndex: number; readonly goal: SpeechGoal }
  | { readonly type: "SET_COMPARE"; readonly missionIndex: number; readonly choiceId: string }
  | {
      readonly type: "SET_FIT";
      readonly missionIndex: number;
      readonly expressionId: string;
      readonly fit: Fit;
    }
  | { readonly type: "SET_REPAIR"; readonly missionIndex: number; readonly optionId: string }
  | { readonly type: "ACK_ALTERNATIVES"; readonly missionIndex: number }
  | { readonly type: "NEXT" }
  | { readonly type: "BACK" }
  | { readonly type: "RESTART_CONFIRMED" };

const MISSION_STEPS: readonly SessionStep[] = [
  "CONTEXT",
  "GOAL",
  "COMPARE",
  "FIT",
  "REPAIR",
  "ALTERNATIVES",
];

const EMPTY_RECORD: MissionRecord = {
  fitChoices: {},
  firstFitChoices: {},
};

export function createInitialSessionState(): SessionState {
  const responses = Object.fromEntries(
    missions.map((mission) => [mission.id, EMPTY_RECORD]),
  ) as Record<MissionId, MissionRecord>;
  return {
    step: "INTRO",
    missionIndex: 0,
    revision: 0,
    finished: false,
    responses,
  };
}

export function currentMission(state: SessionState) {
  return missions[state.missionIndex];
}

/** 현재 단계의 필수 응답이 채워졌는지 순수하게 계산한다. */
export function canAdvance(state: SessionState, mission: (typeof missions)[number]): boolean {
  if (state.step === "INTRO" || state.step === "REPORT") return false;
  const record = state.responses[mission.id];
  switch (state.step) {
    case "CONTEXT":
      return record.relationChoice === mission.relation
        && record.settingChoice === mission.setting;
    case "GOAL":
      return record.goalChoice === mission.speechGoal;
    case "COMPARE":
      return record.compareChoice !== undefined
        && evaluateCompareChoice(mission, record.compareChoice).correct;
    case "FIT":
      return listFocusExpressions(mission, expressions).every(
        ({ expression, fit }) => record.fitChoices[expression.id] === fit,
      );
    case "REPAIR":
      return record.repairResultExpressionId !== undefined;
    case "ALTERNATIVES":
      return record.alternativesAcknowledged === true;
    default:
      return false;
  }
}

function stepIndexOf(step: SessionStep): number {
  return MISSION_STEPS.indexOf(step);
}

function patchRecord(
  state: SessionState,
  missionId: MissionId,
  patch: Partial<MissionRecord>,
): SessionState {
  const record = state.responses[missionId];
  return {
    ...state,
    revision: state.revision + 1,
    responses: {
      ...state.responses,
      [missionId]: { ...record, ...patch },
    },
  };
}

/** 응답 변경 action의 공통 가드: 현재 미션·현재 단계·미완료 세션만 허용한다. */
function rejectInvalidResponse(
  state: SessionState,
  missionIndex: number,
  expectedStep: SessionStep,
): boolean {
  if (state.finished) return true;
  if (missionIndex !== state.missionIndex) return true;
  if (state.step !== expectedStep) return true;
  return false;
}

export function sessionReducer(state: SessionState, action: SessionAction): SessionState {
  switch (action.type) {
    case "START": {
      if (state.step !== "INTRO") return state;
      return { ...state, step: "CONTEXT", revision: state.revision + 1 };
    }

    case "SET_RELATION": {
      if (rejectInvalidResponse(state, action.missionIndex, "CONTEXT")) return state;
      const mission = missions[action.missionIndex];
      return patchRecord(state, mission.id, { relationChoice: action.relation });
    }

    case "SET_SETTING": {
      if (rejectInvalidResponse(state, action.missionIndex, "CONTEXT")) return state;
      const mission = missions[action.missionIndex];
      return patchRecord(state, mission.id, { settingChoice: action.setting });
    }

    case "SET_GOAL": {
      if (rejectInvalidResponse(state, action.missionIndex, "GOAL")) return state;
      const mission = missions[action.missionIndex];
      const record = state.responses[mission.id];
      return patchRecord(state, mission.id, {
        goalChoice: action.goal,
        firstGoalChoice: record.firstGoalChoice ?? action.goal,
      });
    }

    case "SET_COMPARE": {
      if (rejectInvalidResponse(state, action.missionIndex, "COMPARE")) return state;
      const mission = missions[action.missionIndex];
      const record = state.responses[mission.id];
      return patchRecord(state, mission.id, {
        compareChoice: action.choiceId,
        firstCompareChoice: record.firstCompareChoice ?? action.choiceId,
      });
    }

    case "SET_FIT": {
      if (rejectInvalidResponse(state, action.missionIndex, "FIT")) return state;
      const mission = missions[action.missionIndex];
      const record = state.responses[mission.id];
      return patchRecord(state, mission.id, {
        fitChoices: { ...record.fitChoices, [action.expressionId]: action.fit },
        firstFitChoices: record.firstFitChoices[action.expressionId]
          ? record.firstFitChoices
          : { ...record.firstFitChoices, [action.expressionId]: action.fit },
      });
    }

    case "SET_REPAIR": {
      if (rejectInvalidResponse(state, action.missionIndex, "REPAIR")) return state;
      const mission = missions[action.missionIndex];
      const result = evaluateRepair(mission, expressions, action.optionId);
      if (!result.accepted || !result.resultExpressionId) return state;
      return patchRecord(state, mission.id, {
        repairOptionId: action.optionId,
        repairResultExpressionId: result.resultExpressionId,
      });
    }

    case "ACK_ALTERNATIVES": {
      if (rejectInvalidResponse(state, action.missionIndex, "ALTERNATIVES")) return state;
      const mission = missions[action.missionIndex];
      return patchRecord(state, mission.id, { alternativesAcknowledged: true });
    }

    case "NEXT": {
      if (state.finished || state.step === "INTRO" || state.step === "REPORT") {
        return state;
      }
      const mission = missions[state.missionIndex];
      if (!canAdvance(state, mission)) return state;
      const stepIndex = stepIndexOf(state.step);
      if (stepIndex < MISSION_STEPS.length - 1) {
        return {
          ...state,
          step: MISSION_STEPS[stepIndex + 1],
          revision: state.revision + 1,
        };
      }
      if (state.missionIndex < missions.length - 1) {
        return {
          ...state,
          missionIndex: state.missionIndex + 1,
          step: "CONTEXT",
          revision: state.revision + 1,
        };
      }
      return {
        ...state,
        step: "REPORT",
        finished: true,
        revision: state.revision + 1,
      };
    }

    case "BACK": {
      if (state.step === "INTRO") return state;
      if (state.step === "REPORT") {
        return {
          ...state,
          step: "ALTERNATIVES",
          missionIndex: missions.length - 1,
          revision: state.revision + 1,
        };
      }
      if (state.step === "CONTEXT") {
        if (state.missionIndex === 0) {
          return { ...state, step: "INTRO", revision: state.revision + 1 };
        }
        return {
          ...state,
          missionIndex: state.missionIndex - 1,
          step: "ALTERNATIVES",
          revision: state.revision + 1,
        };
      }
      return {
        ...state,
        step: MISSION_STEPS[stepIndexOf(state.step) - 1],
        revision: state.revision + 1,
      };
    }

    case "RESTART_CONFIRMED": {
      return createInitialSessionState();
    }

    default: {
      return state;
    }
  }
}
