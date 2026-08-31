import { expect, test } from "@playwright/test";

test.use({ contextOptions: { reducedMotion: "reduce" } });

async function expectNoHorizontalOverflow(page: import("@playwright/test").Page) {
  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(1);
}

test.describe("작은 화면과 글자 확대", () => {
  test("320px에서 주요 행동이 보이고 가로 넘침이 없다", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto("./");
    await expect(
      page.getByRole("button", { name: "활동 시작하기" }),
    ).toBeVisible();
    await expectNoHorizontalOverflow(page);

    await page.getByRole("button", { name: "활동 시작하기" }).click();
    await expect(
      page.getByRole("button", { name: "이 상황에 맞춰 보기" }),
    ).toBeVisible();
    await expectNoHorizontalOverflow(page);
  });

  test("200% 글자 확대에서도 한국어 문장이 가로로 잘리지 않는다", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto("./");
    await page.addStyleTag({ content: "html { font-size: 200%; }" });
    await page.getByRole("button", { name: "활동 시작하기" }).click();
    await expect(
      page.getByRole("heading", { level: 1 }),
    ).toContainText("1번 미션");
    await expectNoHorizontalOverflow(page);
  });
});

test.describe("축소 모션", () => {
  test("말풍선 전환과 gi-pulse 애니메이션이 제거된다", async ({ page }) => {
    await page.goto("./");
    await page.getByRole("button", { name: "활동 시작하기" }).click();
    const pulseButton = page.getByRole("button", { name: "이 상황에 맞춰 보기" });
    await expect(pulseButton).toBeVisible();
    const animationName = await pulseButton.evaluate(
      (element) => getComputedStyle(element).animationName,
    );
    expect(animationName).toBe("none");
  });
});
