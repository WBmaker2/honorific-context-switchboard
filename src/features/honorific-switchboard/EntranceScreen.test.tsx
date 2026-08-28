import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { EntranceScreen } from "./EntranceScreen";

describe("입구 화면", () => {
  it("학습 목표와 6개 미션, 예상 시간, 저장하지 않음 안내를 보여 준다", () => {
    render(<EntranceScreen onStart={() => {}} />);

    expect(
      screen.getByText(/누구에게·어디에서·왜 말하는지/),
    ).toBeInTheDocument();
    expect(
      screen.getByText("1. 수업 중에 선생님께 다시 설명 부탁하기"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("4. 학교 방송으로 복도 이동 안내하기"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("6. 모둠 활동에서 자료 정리 부탁하기"),
    ).toBeInTheDocument();
    expect(screen.getByText(/15~25분/)).toBeInTheDocument();
    expect(screen.getByText(/저장하지 않아요/)).toBeInTheDocument();
  });

  it("시작 버튼은 네이티브 버튼이라 Enter와 Space로 작동한다", async () => {
    const user = userEvent.setup();
    const onStart = vi.fn();
    render(<EntranceScreen onStart={onStart} />);

    const startButton = screen.getByRole("button", { name: "활동 시작하기" });
    startButton.focus();
    await user.keyboard("{Enter}");
    expect(onStart).toHaveBeenCalledTimes(1);
    await user.keyboard(" ");
    expect(onStart).toHaveBeenCalledTimes(2);
  });
});
