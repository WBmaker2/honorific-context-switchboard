import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { AccessibilityToolbar } from "./AccessibilityToolbar";

describe("움직임 줄이기 스위치", () => {
  it("체크하면 문서 루트에 force-reduced-motion 클래스를 넣는다", async () => {
    const user = userEvent.setup();
    render(<AccessibilityToolbar />);

    const checkbox = screen.getByRole("checkbox", { name: "움직임 줄이기" });
    await user.click(checkbox);
    expect(document.documentElement).toHaveClass("force-reduced-motion");

    await user.click(checkbox);
    expect(document.documentElement).not.toHaveClass("force-reduced-motion");
  });
});
