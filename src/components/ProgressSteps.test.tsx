import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { missionTitles } from "../content/labels";
import { missions } from "../content/missions";
import { ProgressSteps } from "./ProgressSteps";

describe("미션 진행 표시", () => {
  it("현재 미션과 현재 단계의 의미를 함께 보여 준다", () => {
    render(<ProgressSteps missionIndex={0} step="CONTEXT" />);

    expect(screen.getByText("미션 1 / 6")).toBeInTheDocument();
    expect(screen.getByText("현재 단계 · 상황 살펴보기")).toBeInTheDocument();
    expect(
      screen.getByRole("listitem", {
        name: `1번 미션: ${missionTitles[missions[0].id]} · 현재 미션`,
      }),
    ).toHaveAttribute("aria-current", "step");
  });
});
