import type { SessionState } from "../../app/sessionReducer";

interface LearningReportProps {
  readonly state: SessionState;
  readonly onRestart: () => void;
}

/** 대화 기록 화면 — Task 6에서 미션별 기록과 인쇄를 확장한다. */
export function LearningReport({ onRestart }: LearningReportProps) {
  return (
    <section aria-label="대화 기록">
      <p>활동을 모두 마쳤어요.</p>
      <button type="button" className="action-button" onClick={onRestart}>
        처음부터 다시 하기
      </button>
    </section>
  );
}
