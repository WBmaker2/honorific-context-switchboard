import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { createElement, useReducer } from "react";
import {
  createInitialSessionState,
  sessionReducer,
} from "../../app/sessionReducer";
import type { SessionState } from "../../app/sessionReducer";
import { ExpressionWorkbench } from "./ExpressionWorkbench";

function startedState(): SessionState {
  return sessionReducer(createInitialSessionState(), { type: "START" });
}

function Harness({ initial }: { readonly initial: SessionState }) {
  const [state, dispatch] = useReducer(sessionReducer, initial);
  return createElement(ExpressionWorkbench, { state, dispatch });
}

describe("필수 다음 행동의 gi-pulse", () => {
  it("이 상황에 맞춰 보기 버튼에만 맥박이 붙는다", () => {
    render(createElement(Harness, { initial: startedState() }));
    expect(screen.getByRole("button", { name: "이 상황에 맞춰 보기" }).className).toContain(
      "gi-pulse",
    );
  });

  it("말하기 목적 단계의 다음 버튼에는 맥박이 없다", async () => {
    const user = await import("@testing-library/user-event");
    const ue = user.default.setup();
    render(createElement(Harness, { initial: startedState() }));
    await ue.click(screen.getByRole("button", { name: "선생님" }));
    await ue.click(screen.getByRole("button", { name: "교실" }));
    await ue.click(screen.getByRole("button", { name: "이 상황에 맞춰 보기" }));
    expect(screen.getByRole("button", { name: "다음" }).className).not.toContain(
      "gi-pulse",
    );
  });
});
