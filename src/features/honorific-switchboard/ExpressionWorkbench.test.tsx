import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { createElement, useReducer } from "react";
import { expressions, missions } from "../../content/missions";
import { goalLabels, fitLabels, relationLabels, settingLabels } from "../../content/labels";
import { listFocusExpressions } from "../../domain/honorificEvaluator";
import {
  createInitialSessionState,
  sessionReducer,
} from "../../app/sessionReducer";
import type { SessionState } from "../../app/sessionReducer";
import { ExpressionWorkbench } from "./ExpressionWorkbench";

type DriveStep =
  | "CONTEXT"
  | "GOAL"
  | "COMPARE"
  | "FIT"
  | "REPAIR"
  | "ALTERNATIVES";

function driveTo(step: DriveStep, missionIndex = 0): SessionState {
  let state = sessionReducer(createInitialSessionState(), { type: "START" });
  const apply = (action: Parameters<typeof sessionReducer>[1]) => {
    state = sessionReducer(state, action);
  };
  for (let index = 0; index < missionIndex; index += 1) {
    const done = missions[index];
    apply({ type: "SET_RELATION", missionIndex: index, relation: done.relation });
    apply({ type: "SET_SETTING", missionIndex: index, setting: done.setting });
    apply({ type: "NEXT" });
    apply({ type: "SET_GOAL", missionIndex: index, goal: done.speechGoal });
    apply({ type: "NEXT" });
    const correct = done.compareQuestion.choices.find((choice) => choice.correct);
    if (!correct) throw new Error("비교 정답 없음");
    apply({ type: "SET_COMPARE", missionIndex: index, choiceId: correct.id });
    apply({ type: "NEXT" });
    for (const { expression, fit } of listFocusExpressions(done, expressions)) {
      apply({ type: "SET_FIT", missionIndex: index, expressionId: expression.id, fit });
    }
    apply({ type: "NEXT" });
    apply({ type: "SET_REPAIR", missionIndex: index, optionId: done.repairOptions[0].id });
    apply({ type: "NEXT" });
    apply({ type: "ACK_ALTERNATIVES", missionIndex: index });
    apply({ type: "NEXT" });
  }
  const mission = missions[missionIndex];
  if (step === "CONTEXT") return state;
  apply({ type: "SET_RELATION", missionIndex, relation: mission.relation });
  apply({ type: "SET_SETTING", missionIndex, setting: mission.setting });
  apply({ type: "NEXT" });
  if (step === "GOAL") return state;
  apply({ type: "SET_GOAL", missionIndex, goal: mission.speechGoal });
  apply({ type: "NEXT" });
  if (step === "COMPARE") return state;
  const correct = mission.compareQuestion.choices.find((choice) => choice.correct);
  if (!correct) throw new Error("비교 정답 없음");
  apply({ type: "SET_COMPARE", missionIndex, choiceId: correct.id });
  apply({ type: "NEXT" });
  if (step === "FIT") return state;
  for (const { expression, fit } of listFocusExpressions(mission, expressions)) {
    apply({ type: "SET_FIT", missionIndex, expressionId: expression.id, fit });
  }
  apply({ type: "NEXT" });
  if (step === "REPAIR") return state;
  apply({ type: "SET_REPAIR", missionIndex, optionId: mission.repairOptions[0].id });
  apply({ type: "NEXT" });
  return state;
}

function Harness({ initial }: { readonly initial: SessionState }) {
  const [state, dispatch] = useReducer(sessionReducer, initial);
  return createElement(ExpressionWorkbench, { state, dispatch });
}

function renderAt(step: DriveStep, missionIndex = 0) {
  return render(createElement(Harness, { initial: driveTo(step, missionIndex) }));
}

describe("상황판 단계", () => {
  it("관계와 장소를 모두 확인해야 이 상황에 맞춰 보기가 활성화된다", async () => {
    const user = userEvent.setup();
    renderAt("CONTEXT");
    const mission = missions[0];

    const confirmButton = screen.getByRole("button", { name: "이 상황에 맞춰 보기" });
    expect(confirmButton).toBeDisabled();

    await user.click(screen.getByRole("button", { name: relationLabels[mission.relation] }));
    await user.click(screen.getByRole("button", { name: settingLabels[mission.setting] }));
    expect(confirmButton).toBeEnabled();
  });

  it("선택 상태는 체크·선택됨 배지·aria-pressed로 함께 표시된다", async () => {
    const user = userEvent.setup();
    renderAt("CONTEXT");
    const chip = screen.getByRole("button", { name: relationLabels.teacher });
    expect(chip).toHaveAttribute("aria-pressed", "false");
    await user.click(chip);
    expect(chip).toHaveAttribute("aria-pressed", "true");
    expect(within(chip).getByText("선택됨")).toBeInTheDocument();
  });

  it("관계를 잘못 고르면 근거 피드백을 보여 준다", async () => {
    const user = userEvent.setup();
    renderAt("CONTEXT");
    await user.click(screen.getByRole("button", { name: relationLabels.friend }));
    expect(screen.getByRole("status")).toHaveTextContent("선생님");
  });

  it("키보드(Tab + Enter)로도 같은 선택을 만든다", async () => {
    const user = userEvent.setup();
    renderAt("CONTEXT");
    const chip = screen.getByRole("button", { name: relationLabels.teacher });
    chip.focus();
    await user.keyboard("{Enter}");
    expect(chip).toHaveAttribute("aria-pressed", "true");
  });
});

describe("말하기 목적 단계", () => {
  it("목적을 맞히면 다음 단계(표현 비교)가 열린다", async () => {
    const user = userEvent.setup();
    renderAt("GOAL");
    const mission = missions[0];

    const next = screen.getByRole("button", { name: "다음" });
    expect(next).toBeDisabled();
    await user.click(screen.getByRole("button", { name: goalLabels[mission.speechGoal] }));
    await user.click(next);
    expect(screen.getByText(mission.compareQuestion.prompt)).toBeInTheDocument();
  });
});

describe("표현 비교 단계", () => {
  it("두 문장을 나란히 보여 주고 같아진 뜻·달라진 느낌을 고르게 한다", async () => {
    const user = userEvent.setup();
    renderAt("COMPARE");
    const mission = missions[0];

    expect(screen.getByText("선생님, 한 번 더 설명해 주세요.")).toBeInTheDocument();
    expect(screen.getByText("선생님, 다시 설명해요.")).toBeInTheDocument();

    const wrong = mission.compareQuestion.choices.find((choice) => !choice.correct);
    if (!wrong) throw new Error("오답 진술 없음");
    await user.click(screen.getByRole("button", { name: wrong.text }));
    expect(screen.getByRole("status")).toHaveTextContent("다른 답을 골라");

    const correct = mission.compareQuestion.choices.find((choice) => choice.correct);
    if (!correct) throw new Error("정답 진술 없음");
    await user.click(screen.getByRole("button", { name: correct.text }));
    await user.click(screen.getByRole("button", { name: "다음" }));
    expect(
      screen.getByText("각 문장을 읽고, 이 상황에 잘 맞는지 골라 보세요."),
    ).toBeInTheDocument();
  });
});

describe("상황에 맞는지 살펴보기 단계", () => {
  it("어색한 표현과 뜻이 바뀐 표현을 각각 분류해야 진행한다", async () => {
    const user = userEvent.setup();
    renderAt("FIT");
    const mission = missions[0];
    const focus = listFocusExpressions(mission, expressions);

    for (const { expression, fit } of focus) {
      const group = screen.getByRole("group", { name: expression.text });
      const wrongFit = fit === "possible-but-awkward" ? "appropriate" : "possible-but-awkward";
      await user.click(within(group).getByRole("button", { name: fitLabels[wrongFit] }));
      expect(within(group).getByRole("status")).toBeInTheDocument();
      await user.click(within(group).getByRole("button", { name: fitLabels[fit] }));
    }

    await user.click(screen.getByRole("button", { name: "다음" }));
    expect(screen.getByText("고쳐 쓰기")).toBeInTheDocument();
  });
});

describe("고쳐 보기 단계", () => {
  it("바꿀 부분을 하나 고르면 자연스러운 수정 문장을 보여 주고 필수 버튼으로 진행한다", async () => {
    const user = userEvent.setup();
    renderAt("REPAIR");
    const mission = missions[0];
    const option = mission.repairOptions[0];
    const result = expressions[option.resultExpressionId];

    const confirmButton = screen.getByRole("button", { name: "수정 표현 확인" });
    expect(confirmButton).toBeDisabled();

    await user.click(screen.getByRole("button", { name: option.chosenBlock }));
    expect(screen.getByText(result.text)).toBeInTheDocument();
    expect(screen.getByText("어떤 부분을 바꿀까요?")).toBeInTheDocument();
    expect(
      screen.getByText("이 상황에 잘 맞는 자연스러운 표현이에요."),
    ).toBeInTheDocument();
    expect(confirmButton).toBeEnabled();
    expect(confirmButton.className).toContain("gi-pulse");

    await user.click(confirmButton);
    expect(screen.getByText("같은 상황에서 쓸 수 있는 여러 자연스러운 표현이에요.")).toBeInTheDocument();
  });
});

describe("다른 표현 단계", () => {
  it("검수된 두 표현과 근거를 보여 주고 기록으로 넘어간다", async () => {
    const user = userEvent.setup();
    renderAt("ALTERNATIVES");
    const mission = missions[0];

    for (const validId of mission.validExpressionIds) {
      expect(screen.getByText(expressions[validId].text)).toBeInTheDocument();
    }
    await user.click(screen.getByRole("button", { name: "기록 남기기" }));
    expect(screen.getByText(missions[1].contextText)).toBeInTheDocument();
  });
});
