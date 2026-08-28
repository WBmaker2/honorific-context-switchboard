import { useEffect, useReducer, useRef, useState } from "react";
import { AccessibilityToolbar } from "../accessibility/AccessibilityToolbar";
import { ModalDialog } from "../components/ModalDialog";
import { UpdateHistoryButton } from "../components/UpdateHistoryButton";
import { missionTitles } from "../content/labels";
import { missions } from "../content/missions";
import { EntranceScreen } from "../features/honorific-switchboard/EntranceScreen";
import { ExpressionWorkbench } from "../features/honorific-switchboard/ExpressionWorkbench";
import { LearningReport } from "../features/report/LearningReport";
import { prefersReducedMotion } from "../shared/motionPreference";
import { createInitialSessionState, sessionReducer } from "./sessionReducer";
import { ErrorBoundary } from "./ErrorBoundary";

function headingText(step: string, missionIndex: number): string {
  if (step === "INTRO") return "말높임 상황 조정실";
  if (step === "REPORT") return "나의 대화 기록";
  const mission = missions[missionIndex];
  return `${missionIndex + 1}번 미션 — ${missionTitles[mission.id]}`;
}

export default function App() {
  const [state, dispatch] = useReducer(
    sessionReducer,
    undefined,
    createInitialSessionState,
  );
  const [restartAsked, setRestartAsked] = useState(false);
  const mainHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const heading = mainHeadingRef.current;
    if (!heading) return;
    heading.focus();
    heading.scrollIntoView?.({
      block: "start",
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }, [state.step, state.missionIndex]);

  return (
    <ErrorBoundary>
      <div className="app-shell">
        <header className="app-header no-print">
          <p className="app-header__title">말높임 상황 조정실</p>
          <div className="app-header__tools">
            <AccessibilityToolbar />
            <UpdateHistoryButton />
            {state.step !== "INTRO" && (
              <button
                type="button"
                className="header-button"
                onClick={() => setRestartAsked(true)}
              >
                처음부터 다시 하기
              </button>
            )}
          </div>
        </header>
        <main className="app-main">
          <h1 ref={mainHeadingRef} tabIndex={-1} className="app-heading">
            {headingText(state.step, state.missionIndex)}
          </h1>
          {state.step === "INTRO" && (
            <EntranceScreen onStart={() => dispatch({ type: "START" })} />
          )}
          {state.step !== "INTRO" && state.step !== "REPORT" && (
            <ExpressionWorkbench state={state} dispatch={dispatch} />
          )}
          {state.step === "REPORT" && (
            <LearningReport state={state} onRestart={() => setRestartAsked(true)} />
          )}
        </main>
        {restartAsked && (
          <ModalDialog
            title="처음부터 다시 할까요?"
            onClose={() => setRestartAsked(false)}
          >
            <p>지금까지 기록을 모두 지우고 첫 화면으로 돌아가요.</p>
            <div className="dialog__actions">
              <button
                type="button"
                className="action-button action-button--primary"
                onClick={() => {
                  dispatch({ type: "RESTART_CONFIRMED" });
                  setRestartAsked(false);
                }}
              >
                다시 할게요
              </button>
              <button
                type="button"
                className="action-button"
                onClick={() => setRestartAsked(false)}
              >
                계속할게요
              </button>
            </div>
          </ModalDialog>
        )}
      </div>
    </ErrorBoundary>
  );
}
