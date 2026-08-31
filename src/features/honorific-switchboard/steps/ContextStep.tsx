import type { Dispatch } from "react";
import { sceneBySetting } from "../../../assets/scenes";
import type { MissionRecord, SessionAction } from "../../../app/sessionReducer";
import { ActionButton } from "../../../components/ActionButton";
import {
  evaluateRelationChoice,
  evaluateSettingChoice,
} from "../../../domain/honorificEvaluator";
import { relationLabels, settingLabels } from "../../../content/labels";
import type { HonorificMission, Relation, Setting } from "../../../domain/types";
import { FeedbackPanel } from "../FeedbackPanel";
import { ChipButton } from "./ChipButton";

interface ContextStepProps {
  readonly mission: HonorificMission;
  readonly missionIndex: number;
  readonly record: MissionRecord;
  readonly dispatch: Dispatch<SessionAction>;
}

export function ContextStep({
  mission,
  missionIndex,
  record,
  dispatch,
}: ContextStepProps) {
  const relationWrong =
    record.relationChoice !== undefined &&
    record.relationChoice !== mission.relation;
  const settingWrong =
    record.settingChoice !== undefined &&
    record.settingChoice !== mission.setting;
  const ready =
    record.relationChoice === mission.relation &&
    record.settingChoice === mission.setting;

  return (
    <div className="workbench-step">
      <img
        src={sceneBySetting[mission.setting]}
        alt=""
        className="scene-image"
      />
      <p className="step-instruction">{mission.contextText}</p>
      <fieldset className="chip-group">
        <legend>누구에게 말하나요?</legend>
        <ul className="chip-group__options">
          {mission.relationChoices.map((relation: Relation) => (
            <li key={relation}>
              <ChipButton
                selected={record.relationChoice === relation}
                onClick={() =>
                  dispatch({ type: "SET_RELATION", missionIndex, relation })
                }
              >
                {relationLabels[relation]}
              </ChipButton>
            </li>
          ))}
        </ul>
        {relationWrong && (
          <FeedbackPanel
            tone="think"
            title="다시 생각해 볼까요?"
            evidenceKeys={
              evaluateRelationChoice(mission, record.relationChoice).evidenceKeys
            }
          />
        )}
      </fieldset>
      <fieldset className="chip-group">
        <legend>어디에서 말하나요?</legend>
        <ul className="chip-group__options">
          {mission.settingChoices.map((setting: Setting) => (
            <li key={setting}>
              <ChipButton
                selected={record.settingChoice === setting}
                onClick={() =>
                  dispatch({ type: "SET_SETTING", missionIndex, setting })
                }
              >
                {settingLabels[setting]}
              </ChipButton>
            </li>
          ))}
        </ul>
        {settingWrong && (
          <FeedbackPanel
            tone="think"
            title="다시 생각해 볼까요?"
            evidenceKeys={
              evaluateSettingChoice(mission, record.settingChoice).evidenceKeys
            }
          />
        )}
      </fieldset>
      <div className="step-actions">
        <ActionButton
          variant="primary"
          essential
          disabled={!ready}
          onClick={() => dispatch({ type: "NEXT" })}
        >
          이 상황에 맞춰 보기
        </ActionButton>
      </div>
    </div>
  );
}
