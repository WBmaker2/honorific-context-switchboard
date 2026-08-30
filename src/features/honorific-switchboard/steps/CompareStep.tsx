import type { Dispatch } from "react";
import type { MissionRecord, SessionAction } from "../../../app/sessionReducer";
import { ActionButton } from "../../../components/ActionButton";
import {
  evaluateCompareChoice,
  listCompareExpressions,
} from "../../../domain/honorificEvaluator";
import { expressions } from "../../../content/missions";
import type { HonorificMission } from "../../../domain/types";
import { FeedbackPanel } from "../FeedbackPanel";
import { ChipButton } from "./ChipButton";

interface CompareStepProps {
  readonly mission: HonorificMission;
  readonly missionIndex: number;
  readonly record: MissionRecord;
  readonly dispatch: Dispatch<SessionAction>;
}

export function CompareStep({
  mission,
  missionIndex,
  record,
  dispatch,
}: CompareStepProps) {
  const [natural, awkward] = listCompareExpressions(mission, expressions);
  const evaluation =
    record.compareChoice !== undefined
      ? evaluateCompareChoice(mission, record.compareChoice)
      : null;

  return (
    <div className="workbench-step">
      <p className="step-instruction">두 문장을 나란히 읽어 보세요.</p>
      <div className="compare-board">
        <article className="speech-card">
          <span className="speech-card__label">표현 A · 자연스러운 말</span>
          <p className="speech-card__text">{natural.text}</p>
        </article>
        <article className="speech-card">
          <span className="speech-card__label">표현 B · 살펴볼 말</span>
          <p className="speech-card__text">{awkward.text}</p>
        </article>
      </div>
      <fieldset className="chip-group">
        <legend>{mission.compareQuestion.prompt}</legend>
        <ul className="chip-group__options">
          {mission.compareQuestion.choices.map((choice) => (
            <li key={choice.id}>
              <ChipButton
                selected={record.compareChoice === choice.id}
                onClick={() =>
                  dispatch({ type: "SET_COMPARE", missionIndex, choiceId: choice.id })
                }
              >
                {choice.text}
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
            title="같아진 뜻과 달라진 느낌을 찾았어요!"
            evidenceKeys={awkward.featureTags.map((tag) => `evidence.tag.${tag}`)}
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
