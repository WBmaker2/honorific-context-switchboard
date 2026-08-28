import type { Dispatch } from "react";
import type { SessionAction, SessionState } from "../../app/sessionReducer";
import { ProgressSteps } from "../../components/ProgressSteps";
import { missions } from "../../content/missions";
import { AlternativesStep } from "./steps/AlternativesStep";
import { CompareStep } from "./steps/CompareStep";
import { ContextStep } from "./steps/ContextStep";
import { FitStep } from "./steps/FitStep";
import { GoalStep } from "./steps/GoalStep";
import { RepairStep } from "./steps/RepairStep";

interface ExpressionWorkbenchProps {
  readonly state: SessionState;
  readonly dispatch: Dispatch<SessionAction>;
}

/** 학습 단계 화면 — 단계별로 상황판→목적→비교→판단→수정→다른 표현 순서로 진행한다. */
export function ExpressionWorkbench({ state, dispatch }: ExpressionWorkbenchProps) {
  const mission = missions[state.missionIndex];
  const record = state.responses[mission.id];
  const stepProps = { mission, missionIndex: state.missionIndex, record, dispatch };

  return (
    <section aria-label="학습 화면">
      <ProgressSteps missionIndex={state.missionIndex} step={state.step} />
      {state.step === "CONTEXT" && <ContextStep {...stepProps} />}
      {state.step === "GOAL" && <GoalStep {...stepProps} />}
      {state.step === "COMPARE" && <CompareStep {...stepProps} />}
      {state.step === "FIT" && <FitStep {...stepProps} />}
      {state.step === "REPAIR" && <RepairStep {...stepProps} />}
      {state.step === "ALTERNATIVES" && <AlternativesStep {...stepProps} />}
    </section>
  );
}
