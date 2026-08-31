import type { Dispatch } from "react";
import type { MissionRecord, SessionAction } from "../../../app/sessionReducer";
import { ActionButton } from "../../../components/ActionButton";
import { listFocusExpressions } from "../../../domain/honorificEvaluator";
import { fitHelps, fitLabels } from "../../../content/labels";
import { expressions } from "../../../content/missions";
import type { Fit, HonorificMission } from "../../../domain/types";
import { FeedbackPanel } from "../FeedbackPanel";
import { ChipButton } from "./ChipButton";

interface FitStepProps {
  readonly mission: HonorificMission;
  readonly missionIndex: number;
  readonly record: MissionRecord;
  readonly dispatch: Dispatch<SessionAction>;
}

const FIT_ORDER: readonly Fit[] = [
  "appropriate",
  "possible-but-awkward",
  "role-mismatch",
];

export function FitStep({
  mission,
  missionIndex,
  record,
  dispatch,
}: FitStepProps) {
  const focus = listFocusExpressions(mission, expressions);

  const allCorrect = focus.every(
    ({ expression, fit }) => record.fitChoices[expression.id] === fit,
  );

  return (
    <div className="workbench-step">
      <p className="step-instruction">
        각 문장을 읽고, 이 상황에 잘 맞는지 골라 보세요.
      </p>
      {focus.map(({ expression, fit }) => {
        const chosen = record.fitChoices[expression.id];
        return (
          <fieldset key={expression.id} className="chip-group">
            <legend>{expression.text}</legend>
            <ul className="chip-group__options">
              {FIT_ORDER.map((candidate) => (
                <li key={candidate}>
                  <ChipButton
                    selected={chosen === candidate}
                    onClick={() =>
                      dispatch({
                        type: "SET_FIT",
                        missionIndex,
                        expressionId: expression.id,
                        fit: candidate,
                      })
                    }
                  >
                    {fitLabels[candidate]}
                  </ChipButton>
                </li>
              ))}
            </ul>
            {chosen !== undefined && chosen !== fit && (
              <FeedbackPanel
                tone="think"
                title="다시 생각해 볼까요?"
                messages={[mission.misconceptionGuard, fitHelps[chosen]]}
              />
            )}
            {chosen !== undefined && chosen === fit && (
              <FeedbackPanel
                tone="good"
                title="좋아요!"
                evidenceKeys={[
                  fit === "possible-but-awkward"
                    ? "evidence.fit.awkward"
                    : "evidence.fit.mismatch",
                ]}
              />
            )}
          </fieldset>
        );
      })}
      <div className="step-actions">
        <ActionButton
          variant="primary"
          disabled={!allCorrect}
          onClick={() => dispatch({ type: "NEXT" })}
        >
          다음
        </ActionButton>
      </div>
    </div>
  );
}
