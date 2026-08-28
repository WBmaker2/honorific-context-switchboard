import type { Dispatch } from "react";
import type { SessionAction, SessionState } from "../../app/sessionReducer";
import { ProgressSteps } from "../../components/ProgressSteps";
import { missions } from "../../content/missions";

interface ExpressionWorkbenchProps {
  readonly state: SessionState;
  readonly dispatch: Dispatch<SessionAction>;
}

/** 학습 단계 화면 — 세부 단계 UI는 Task 5에서 확장한다. */
export function ExpressionWorkbench({ state }: ExpressionWorkbenchProps) {
  const mission = missions[state.missionIndex];
  return (
    <section aria-label="학습 화면">
      <ProgressSteps missionIndex={state.missionIndex} step={state.step} />
      <p>{mission.contextText}</p>
    </section>
  );
}
