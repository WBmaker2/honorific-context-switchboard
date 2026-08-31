import type { SessionState } from "../../app/sessionReducer";
import { ActionButton } from "../../components/ActionButton";
import { evidenceCatalog } from "../../content/evidenceCatalog";
import {
  fitLabels,
  goalLabels,
  missionTitles,
  relationLabels,
  settingLabels,
} from "../../content/labels";
import { expressions, missions } from "../../content/missions";
import {
  getExpression,
  listFocusExpressions,
  listValidAlternatives,
} from "../../domain/honorificEvaluator";
import "./print.css";

interface LearningReportProps {
  readonly state: SessionState;
  readonly onRestart: () => void;
}

/** 대화 기록 — 점수·순위 없이 최초 판단·근거·수정 결과를 미션별로 보여 준다. */
export function LearningReport({ state, onRestart }: LearningReportProps) {
  return (
    <section className="report" aria-label="대화 기록">
      <div className="report__intro">
        <p className="report__notice">
          이 기록은 점수나 순위가 아니라, 무엇을 근거로 판단하고 어떻게 고쳤는지
          모아 본 거예요.
        </p>
        <p className="report__notice">
          기록은 저장하지 않아요. 새로고침하면 사라져요. 남겨 두려면 인쇄해 주세요.
        </p>
      </div>
      {missions.map((mission, index) => {
        const record = state.responses[mission.id];
        const focus = listFocusExpressions(mission, expressions);
        const awkward = focus.find(
          (item) => item.fit === "possible-but-awkward",
        );
        const repairOption = mission.repairOptions.find(
          (option) => option.id === record.repairOptionId,
        );
        const repairResult = record.repairResultExpressionId
          ? getExpression(expressions, record.repairResultExpressionId)
          : null;
        const alternatives = listValidAlternatives(mission, expressions);

        return (
          <article className="report__mission" key={mission.id}>
            <h2>
              {index + 1}. {missionTitles[mission.id]}
            </h2>
            <p>
              누구에게: {relationLabels[mission.relation]} · 어디에서:{" "}
              {settingLabels[mission.setting]} · 목적: {goalLabels[mission.speechGoal]}
            </p>
            <div className="report__grid">
              <section>
                <h3>처음 판단</h3>
                <ul>
                  {focus.map(({ expression }) => {
                    const firstFit =
                      record.firstFitChoices[expression.id] ??
                      record.fitChoices[expression.id];
                    return (
                      <li key={expression.id}>
                        {expression.text} —{" "}
                        <strong>
                          {firstFit ? fitLabels[firstFit] : "기록 없음"}
                        </strong>
                      </li>
                    );
                  })}
                </ul>
              </section>
              <section>
                <h3>근거</h3>
                <ul>
                  <li>{mission.misconceptionGuard}</li>
                  {repairOption && (
                    <li>{evidenceCatalog[repairOption.evidenceKey]}</li>
                  )}
                </ul>
              </section>
              <section>
                <h3>수정 결과</h3>
                <div className="report__pair">
                  {awkward && <p>{awkward.expression.text}</p>}
                  {repairResult && <p>→ {repairResult.text}</p>}
                </div>
              </section>
              <section>
                <h3>같이 볼 수 있는 다른 표현</h3>
                <ul>
                  {alternatives.map((expression) => (
                    <li key={expression.id}>{expression.text}</li>
                  ))}
                </ul>
              </section>
            </div>
          </article>
        );
      })}
      <aside
        className="report__next-step"
        aria-labelledby="report-next-step-title"
      >
        <p className="eyebrow">다음에 해 볼 일</p>
        <h2 id="report-next-step-title">
          말하기 전에 세 가지를 먼저 떠올려 보세요.
        </h2>
        <ol>
          <li>누구에게 말하나요?</li>
          <li>어디에서 말하나요?</li>
          <li>무엇을 하려고 말하나요?</li>
        </ol>
        <p>세 가지를 생각한 뒤, 상황에 맞는 표현을 골라 보세요.</p>
      </aside>
      <div className="report__controls no-print">
        <ActionButton variant="primary" onClick={() => window.print()}>
          인쇄하기
        </ActionButton>
        <ActionButton onClick={onRestart}>처음부터 다시 하기</ActionButton>
      </div>
    </section>
  );
}
