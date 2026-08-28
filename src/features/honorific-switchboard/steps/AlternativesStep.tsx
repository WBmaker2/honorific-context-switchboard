import type { Dispatch } from "react";
import type { MissionRecord, SessionAction } from "../../../app/sessionReducer";
import { ActionButton } from "../../../components/ActionButton";
import { listValidAlternatives } from "../../../domain/honorificEvaluator";
import { evidenceCatalog } from "../../../content/evidenceCatalog";
import { expressions } from "../../../content/missions";
import type { HonorificMission } from "../../../domain/types";

interface AlternativesStepProps {
  readonly mission: HonorificMission;
  readonly missionIndex: number;
  readonly record: MissionRecord;
  readonly dispatch: Dispatch<SessionAction>;
}

export function AlternativesStep({
  mission,
  missionIndex,
  dispatch,
}: AlternativesStepProps) {
  const alternatives = listValidAlternatives(mission, expressions);
  return (
    <div className="workbench-step">
      <p className="step-instruction">
        같은 상황에서 쓸 수 있는 여러 자연스러운 표현이에요.
      </p>
      <ul className="compare-board">
        {alternatives.map((expression) => (
          <li key={expression.id} className="speech-card">
            <p className="speech-card__text">{expression.text}</p>
            <ul className="feedback__list">
              {expression.featureTags.map((tag) => (
                <li key={tag}>{evidenceCatalog[`evidence.tag.${tag}`]}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p>
        두 표현 모두 자연스러워요. 상황과 마음에 따라 고를 수 있어요. 가정·지역에
        따라 다른 표현을 쓰는 것도 괜찮아요.
      </p>
      <div className="step-actions">
        <ActionButton
          variant="primary"
          onClick={() => {
            dispatch({ type: "ACK_ALTERNATIVES", missionIndex });
            dispatch({ type: "NEXT" });
          }}
        >
          기록 남기기
        </ActionButton>
      </div>
    </div>
  );
}
