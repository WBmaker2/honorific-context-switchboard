import type { Dispatch } from "react";
import type { MissionRecord, SessionAction } from "../../../app/sessionReducer";
import { ActionButton } from "../../../components/ActionButton";
import { getExpression } from "../../../domain/honorificEvaluator";
import { expressions } from "../../../content/missions";
import type { HonorificMission } from "../../../domain/types";
import { FeedbackPanel } from "../FeedbackPanel";
import { ChipButton } from "./ChipButton";

interface RepairStepProps {
  readonly mission: HonorificMission;
  readonly missionIndex: number;
  readonly record: MissionRecord;
  readonly dispatch: Dispatch<SessionAction>;
}

export function RepairStep({
  mission,
  missionIndex,
  record,
  dispatch,
}: RepairStepProps) {
  const base = getExpression(
    expressions,
    mission.repairOptions[0].fromExpressionId,
  );
  const chosenOption = mission.repairOptions.find(
    (option) => option.id === record.repairOptionId,
  );
  const resultExpression = chosenOption
    ? getExpression(expressions, chosenOption.resultExpressionId)
    : null;

  return (
    <div className="workbench-step">
      <h2 className="section-title">고쳐 쓰기</h2>
      <p className="step-instruction">{base.text}</p>
      <p>
        이 문장은 이 상황에서는 어색해요. 바꿀 부분을 하나 골라 자연스러운
        표현으로 완성해 보세요.
      </p>
      <fieldset className="chip-group">
        <legend>어떤 부분을 바꿀까요?</legend>
        <ul className="chip-group__options">
          {mission.repairOptions.map((option) => (
            <li key={option.id}>
              <ChipButton
                selected={record.repairOptionId === option.id}
                onClick={() =>
                  dispatch({ type: "SET_REPAIR", missionIndex, optionId: option.id })
                }
              >
                {option.chosenBlock}
              </ChipButton>
            </li>
          ))}
        </ul>
      </fieldset>
      {chosenOption && resultExpression && (
        <>
          <article className="speech-card">
            <p className="speech-card__text">{resultExpression.text}</p>
            <p className="speech-card__note">이 상황에 잘 맞는 자연스러운 표현이에요.</p>
          </article>
          <FeedbackPanel
            tone="good"
            title="고쳤어요!"
            evidenceKeys={["evidence.repair.done", chosenOption.evidenceKey]}
          />
        </>
      )}
      <div className="step-actions">
        <ActionButton
          variant="primary"
          essential
          disabled={!chosenOption}
          onClick={() => dispatch({ type: "NEXT" })}
        >
          수정 표현 확인
        </ActionButton>
      </div>
    </div>
  );
}
