import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { UpdateHistoryButton } from "./UpdateHistoryButton";

describe("업데이트 내역 대화상자", () => {
  it("Escape로 닫으면 호출 버튼으로 초점이 돌아간다", async () => {
    const user = userEvent.setup();
    render(<UpdateHistoryButton />);

    const trigger = screen.getByRole("button", { name: "업데이트 내역" });
    await user.click(trigger);
    expect(screen.getByRole("dialog", { name: "업데이트 내역" })).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("닫기 버튼으로도 닫고 초점을 복원한다", async () => {
    const user = userEvent.setup();
    render(<UpdateHistoryButton />);

    const trigger = screen.getByRole("button", { name: "업데이트 내역" });
    await user.click(trigger);

    const dialog = screen.getByRole("dialog", { name: "업데이트 내역" });
    await user.click(within(dialog).getByRole("button", { name: "닫기" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("최신 항목이 맨 앞에 오고 첫 항목(구현 계획 확정)이 포함된다", async () => {
    const user = userEvent.setup();
    render(<UpdateHistoryButton />);

    await user.click(screen.getByRole("button", { name: "업데이트 내역" }));
    const dialog = screen.getByRole("dialog", { name: "업데이트 내역" });
    const items = within(dialog).getAllByRole("listitem");
    expect(items[0]).toHaveTextContent("2026-08-30");
    expect(
      items.some((item) => item.textContent?.includes("구현 계획 확정")),
    ).toBe(true);
  });
});
