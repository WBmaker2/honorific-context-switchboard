import { missionTitles, stepLabels } from "../content/labels";
import { missions } from "../content/missions";
import type { SessionStep } from "../domain/types";

interface ProgressStepsProps {
  readonly missionIndex: number;
  readonly step: SessionStep;
}

export function ProgressSteps({ missionIndex, step }: ProgressStepsProps) {
  return (
    <div className="progress" aria-label="전체 미션 진행">
      <div className="progress__header">
        <p className="progress__label">
          미션 {missionIndex + 1} / {missions.length}
        </p>
        <p className="progress__step">현재 단계 · {stepLabels[step] ?? ""}</p>
      </div>
      <ol className="progress__missions" aria-label="미션 진행">
        {missions.map((mission, index) => (
          <li
            key={mission.id}
            className={`progress__mission${
              index < missionIndex ? " progress__mission--done" : ""
            }${index === missionIndex ? " progress__mission--current" : ""}`}
            aria-current={index === missionIndex ? "step" : undefined}
            aria-label={`${index + 1}번 미션: ${missionTitles[mission.id]} · ${
              index === missionIndex
                ? "현재 미션"
                : index < missionIndex
                  ? "완료한 미션"
                  : "다음 미션"
            }`}
            title={missionTitles[mission.id]}
          >
            <span className="progress__number" aria-hidden="true">
              {index + 1}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
