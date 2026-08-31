import { expect, test } from "@playwright/test";
import { gotoApp } from "./helpers";
import { missionTitles } from "../src/content/labels";

test.describe("키보드 전용 조작", () => {
  test("Tab과 Enter·Space만으로 비교·판단·수정 블록을 선택한다", async ({
    page,
  }) => {
    await gotoApp(page);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "말높임 상황 조정실",
    );

    // 시작
    await page.getByRole("button", { name: "활동 시작하기" }).focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      missionTitles["honorific-teacher-01"],
    );

    // 상황판: 관계·장소 선택
    const relationChip = page.getByRole("button", { name: "선생님" });
    await relationChip.focus();
    await page.keyboard.press("Enter");
    await expect(relationChip).toHaveAttribute("aria-pressed", "true");

    const settingChip = page.getByRole("button", { name: "교실" });
    await settingChip.focus();
    await page.keyboard.press(" ");
    await expect(settingChip).toHaveAttribute("aria-pressed", "true");

    await page.getByRole("button", { name: "이 상황에 맞춰 보기" }).press("Enter");

    // 말하기 목적
    await page.getByRole("button", { name: "부탁하기" }).press("Enter");
    await page.getByRole("button", { name: "다음" }).press("Enter");

    // 표현 비교
    await page
      .getByRole("button", { name: "문장 끝이 주는 느낌이 달라요." })
      .press("Enter");
    await page.getByRole("button", { name: "다음" }).press("Enter");

    // 상황에 맞는지 살펴보기: 두 문장 각각
    const awkwardGroup = page.getByRole("group", {
      name: "선생님, 다시 설명해요.",
    });
    await awkwardGroup
      .getByRole("button", { name: "뜻은 통하지만, 이 상황에서는 어색해요" })
      .press("Enter");
    await expect(
      awkwardGroup.getByRole("button", {
        name: "뜻은 통하지만, 이 상황에서는 어색해요",
      }),
    ).toHaveAttribute("aria-pressed", "true");

    const mismatchGroup = page.getByRole("group", { name: "다시 설명해." });
    await mismatchGroup
      .getByRole("button", { name: "뜻이 달라져요" })
      .press("Enter");

    await page.getByRole("button", { name: "다음" }).press("Enter");

    // 수정 블록 선택
    await page
      .getByRole("button", { name: "설명해 주실 수 있나요?" })
      .press("Enter");
    await page.getByRole("button", { name: "수정 표현 확인" }).press("Enter");

    await expect(
      page.getByText("선생님, 다시 설명해 주실 수 있나요?"),
    ).toBeVisible();
    await page.getByRole("button", { name: "기록 남기기" }).press("Enter");

    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "2번 미션",
    );
  });
});
