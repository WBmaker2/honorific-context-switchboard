import { missionTitles, stepLabels } from "../content/labels";
import { missions } from "../content/missions";
import type { SessionStep } from "../domain/types";

interface ProgressStepsProps {
  readonly missionIndex: number;
  readonly step: SessionStep;
}

export function ProgressSteps({ missionIndex, step }: ProgressStepsProps) {
  return (
    <div className="progress">
      <ol className="progress__missions" aria-label="미션 진행">
        {missions.map((mission, index) => (
          <li
            key={mission.id}
            className={
              index === missionIndex
                ? "progress__mission progress__mission--current"
                : "progress__mission"
            }
            aria-current={index === missionIndex ? "step" : undefined}
            title={missionTitles[mission.id]}
          >
            {index + 1}
          </li>
        ))}
      </ol>
      <p className="progress__step">
        {missionIndex + 1}/{missions.length} 미션 · {stepLabels[step] ?? ""}
      </p>
    </div>
  );
}
