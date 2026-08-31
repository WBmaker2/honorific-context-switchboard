import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it, vi } from "vitest";
import {
  createInitialSessionState,
  sessionReducer,
} from "../../app/sessionReducer";
import type { SessionState } from "../../app/sessionReducer";
import { expressions, missions } from "../../content/missions";
import { listFocusExpressions } from "../../domain/honorificEvaluator";
import { LearningReport } from "./LearningReport";

const printCss = readFileSync(
  join(process.cwd(), "src/features/report/print.css"),
  "utf8",
);

function completedState(): SessionState {
  let state = sessionReducer(createInitialSessionState(), { type: "START" });
  for (let index = 0; index < missions.length; index += 1) {
    const mission = missions[index];
    state = sessionReducer(state, { type: "SET_RELATION", missionIndex: index, relation: mission.relation });
    state = sessionReducer(state, { type: "SET_SETTING", missionIndex: index, setting: mission.setting });
    state = sessionReducer(state, { type: "NEXT" });
    state = sessionReducer(state, { type: "SET_GOAL", missionIndex: index, goal: mission.speechGoal });
    state = sessionReducer(state, { type: "NEXT" });
    const correct = mission.compareQuestion.choices.find((choice) => choice.correct);
    if (!correct) throw new Error("비교 정답 없음");
    state = sessionReducer(state, { type: "SET_COMPARE", missionIndex: index, choiceId: correct.id });
    state = sessionReducer(state, { type: "NEXT" });
    for (const { expression, fit } of listFocusExpressions(mission, expressions)) {
      state = sessionReducer(state, { type: "SET_FIT", missionIndex: index, expressionId: expression.id, fit });
    }
    state = sessionReducer(state, { type: "NEXT" });
    state = sessionReducer(state, { type: "SET_REPAIR", missionIndex: index, optionId: mission.repairOptions[0].id });
    state = sessionReducer(state, { type: "NEXT" });
    state = sessionReducer(state, { type: "ACK_ALTERNATIVES", missionIndex: index });
    state = sessionReducer(state, { type: "NEXT" });
  }
  return state;
}

describe("대화 기록", () => {
  it("미션별로 상황·처음 판단·근거·수정 결과를 보여 준다", () => {
    render(<LearningReport state={completedState()} onRestart={() => {}} />);

    expect(screen.getByText("1. 수업 중에 선생님께 다시 설명 부탁하기")).toBeInTheDocument();
    expect(screen.getByText("6. 모둠 활동에서 자료 정리 부탁하기")).toBeInTheDocument();

    // 처음 판단: 어색한 표현과 뜻이 바뀐 표현의 첫 판단이 표시된다.
    expect(screen.getAllByText("선생님, 다시 설명해요.").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("뜻은 통하지만, 이 상황에서는 어색해요").length).toBeGreaterThanOrEqual(1);

    // 수정 결과: 고친 문장이 표시된다.
    expect(screen.getByText("선생님, 다시 설명해 주실 수 있나요?")).toBeInTheDocument();

    // 다른 표현: 검수된 복수 표현이 노출된다.
    expect(screen.getByText("같이 읽어 볼래?")).toBeInTheDocument();

    expect(
      screen.getByRole("complementary", {
        name: "말하기 전에 세 가지를 먼저 떠올려 보세요.",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("말하기 전에 세 가지를 먼저 떠올려 보세요.")).toBeInTheDocument();
  });

  it("사람을 예절 점수·등급·순위로 평가하지 않는다", () => {
    render(<LearningReport state={completedState()} onRestart={() => {}} />);
    expect(screen.queryByText(/예절 점수/)).not.toBeInTheDocument();
    expect(screen.queryByText(/등급/)).not.toBeInTheDocument();
    expect(screen.getByText(/점수나 순위가 아니라/)).toBeInTheDocument();
  });

  it("인쇄하기와 다시 하기, 새로고침 안내를 제공한다", async () => {
    const user = userEvent.setup();
    const printSpy = vi.fn();
    vi.stubGlobal("print", printSpy);
    const onRestart = vi.fn();
    render(<LearningReport state={completedState()} onRestart={onRestart} />);

    await user.click(screen.getByRole("button", { name: "인쇄하기" }));
    expect(printSpy).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole("button", { name: "처음부터 다시 하기" }));
    expect(onRestart).toHaveBeenCalledTimes(1);

    expect(screen.getByText(/새로고침하면 사라져요/)).toBeInTheDocument();
    vi.unstubAllGlobals();
  });

  it("인쇄 CSS는 A4 세로·검정 텍스트·제어 버튼 숨김을 선언한다", () => {
    expect(printCss).toContain("@page");
    expect(printCss).toContain("A4");
    expect(printCss).toContain("portrait");
    expect(printCss).toContain(".no-print");
    expect(printCss).toContain("#000000");
    expect(printCss).toContain("#ffffff");
  });
});
