import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import App from "./App";
import { ErrorBoundary } from "./ErrorBoundary";

describe("앱 셸", () => {
  it("건너뛰기 링크가 학습 본문으로 이동할 수 있다", () => {
    render(<App />);

    expect(
      screen.getByRole("link", { name: "본문으로 건너뛰기" }),
    ).toHaveAttribute("href", "#main-content");
    expect(screen.getByRole("main")).toHaveAttribute("id", "main-content");
  });

  it("시작하면 첫 미션 제목으로 초점이 이동한다", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: "활동 시작하기" }));

    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent(
      "1번 미션 — 수업 중에 선생님께 다시 설명 부탁하기",
    );
    expect(document.activeElement).toBe(heading);
  });

  it("입구에서 새로고침 안내와 업데이트 내역을 제공한다", async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByText(/새로고침하면 사라져요/)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "업데이트 내역" }));
    const dialog = screen.getByRole("dialog", { name: "업데이트 내역" });
    expect(dialog).toHaveTextContent("2026-08-28");
    expect(dialog).toHaveTextContent("구현 계획 확정");
  });

  it("학습 중 다시 하기는 확인 대화상자를 거쳐 입구로 돌아간다", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: "활동 시작하기" }));
    await user.click(screen.getByRole("button", { name: "처음부터 다시 하기" }));

    const dialog = screen.getByRole("dialog", { name: "처음부터 다시 할까요?" });
    await user.click(
      within(dialog).getByRole("button", { name: "다시 할게요" }),
    );

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "말높임 상황 조정실",
    );
  });

  it("오류가 나면 어린이용 안내만 보여 준다", () => {
    function Boom(): never {
      throw new Error("raw stack");
    }
    render(
      <ErrorBoundary>
        <Boom />
      </ErrorBoundary>,
    );
    expect(screen.getByText("활동을 다시 불러오지 못했어요.")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "처음부터 다시 하기" }),
    ).toBeInTheDocument();
    expect(screen.queryByText(/raw stack/)).not.toBeInTheDocument();
  });
});
