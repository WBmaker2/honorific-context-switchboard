import type { Dispatch } from "react";
import type { MissionRecord, SessionAction } from "../../../app/sessionReducer";
import { ActionButton } from "../../../components/ActionButton";
import { evaluateGoalChoice } from "../../../domain/honorificEvaluator";
import { goalDescriptions, goalLabels } from "../../../content/labels";
import type { HonorificMission, SpeechGoal } from "../../../domain/types";
import { FeedbackPanel } from "../FeedbackPanel";
import { ChipButton } from "./ChipButton";

interface GoalStepProps {
  readonly mission: HonorificMission;
  readonly missionIndex: number;
  readonly record: MissionRecord;
  readonly dispatch: Dispatch<SessionAction>;
}

const GOALS: readonly SpeechGoal[] = ["request", "suggest", "ask", "announce"];

export function GoalStep({
  mission,
  missionIndex,
  record,
  dispatch,
}: GoalStepProps) {
  const evaluation =
    record.goalChoice !== undefined
      ? evaluateGoalChoice(mission, record.goalChoice)
      : null;

  return (
    <div className="workbench-step">
      <p className="step-instruction">무엇을 하려고 말하나요?</p>
      <fieldset className="chip-group">
        <legend>말하기 목적 고르기</legend>
        <ul className="chip-group__options">
          {GOALS.map((goal) => (
            <li key={goal}>
              <ChipButton
                selected={record.goalChoice === goal}
                onClick={() =>
                  dispatch({ type: "SET_GOAL", missionIndex, goal })
                }
              >
                {goalLabels[goal]}{" "}
                <span className="chip__hint" aria-hidden="true">
                  — {goalDescriptions[goal]}
                </span>
              </ChipButton>
            </li>
          ))}
        </ul>
        {evaluation && !evaluation.correct && (
          <FeedbackPanel
            tone="think"
            title="다시 생각해 볼까요?"
            evidenceKeys={evaluation.evidenceKeys}
          />
        )}
        {evaluation?.correct && (
          <FeedbackPanel
            tone="good"
            title="찾았어요!"
            evidenceKeys={evaluation.evidenceKeys}
          />
        )}
      </fieldset>
      <div className="step-actions">
        <ActionButton
          variant="primary"
          disabled={!evaluation?.correct}
          onClick={() => dispatch({ type: "NEXT" })}
        >
          다음
        </ActionButton>
      </div>
    </div>
  );
}
