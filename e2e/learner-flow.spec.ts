import { expect, test } from "@playwright/test";
import {
  completeMission,
  driveToRepairStep,
  gotoApp,
  repairedSentence,
  startActivity,
} from "./helpers";
import { goalLabels } from "../src/content/labels";
import { expressions, missions } from "../src/content/missions";
import { listFocusExpressions } from "../src/domain/honorificEvaluator";

test.describe("학습자 흐름", () => {
  test("교사 부탁 미션을 두 유효 표현으로 각각 완료한다", async ({ page }) => {
    for (const repairOptionIndex of [0, 1]) {
      await gotoApp(page);
      await startActivity(page);
      await completeMission(page, 0, repairOptionIndex);
      await expect(page.getByRole("heading", { level: 1 })).toContainText(
        "2번 미션",
      );
    }
  });

  test("친구 상황에서 지나치게 공식적인 표현을 어색함으로 분류한다", async ({
    page,
  }) => {
    await gotoApp(page);
    await startActivity(page);
    await completeMission(page, 0);

    const mission = missions[1];
    await page
      .getByRole("button", { name: "친한 친구" })
      .first()
      .click();
    await page.getByRole("button", { name: "운동장" }).click();
    await page.getByRole("button", { name: "이 상황에 맞춰 보기" }).click();
    await page
      .getByRole("button", { name: goalLabels[mission.speechGoal] })
      .click();
    await page.getByRole("button", { name: "다음" }).click();
    const correct = mission.compareQuestion.choices.find(
      (choice) => choice.correct,
    );
    if (!correct) throw new Error("비교 정답 없음");
    await page.getByRole("button", { name: correct.text }).click();
    await page.getByRole("button", { name: "다음" }).click();

    const awkward = listFocusExpressions(mission, expressions).find(
      (item) => item.expression.id === "friend-awkward",
    );
    if (!awkward) throw new Error("friend-awkward 없음");
    const group = page.getByRole("group", { name: awkward.expression.text });
    await group
      .getByRole("button", { name: "뜻은 통하지만, 이 상황에서는 어색해요" })
      .click();
    await expect(group.getByRole("status")).toContainText("좋아요!");
  });

  test("학교 방송에서 친근한 표현을 공적 안내 표현으로 수정한다", async ({
    page,
  }) => {
    await gotoApp(page);
    await startActivity(page);
    await driveToRepairStep(page, 3);

    await page.getByRole("button", { name: "이동해 주세요." }).click();
    await expect(
      page.getByText(repairedSentence(3)),
    ).toBeVisible();
    await page.getByRole("button", { name: "수정 표현 확인" }).click();
    await page.getByRole("button", { name: "기록 남기기" }).click();
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "5번 미션",
    );
  });

  test("6개 미션 뒤 보고서가 사람을 예절 점수로 평가하지 않는다", async ({
    page,
  }) => {
    await gotoApp(page);
    await startActivity(page);
    for (let index = 0; index < missions.length; index += 1) {
      await completeMission(page, index);
    }

    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "나의 대화 기록",
    );
    await expect(page.getByText("처음 판단")).toHaveCount(6);
    await expect(page.getByText(/예절 점수/)).toHaveCount(0);
    await expect(page.getByText(/등급/)).toHaveCount(0);
    await expect(
      page.getByText(/점수나 순위가 아니라/),
    ).toBeVisible();
    await expect(
      page.getByRole("complementary", {
        name: "말하기 전에 세 가지를 먼저 떠올려 보세요.",
      }),
    ).toBeVisible();
  });
});
