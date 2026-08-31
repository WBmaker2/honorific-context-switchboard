import { expect, type Page, type Response } from "@playwright/test";
import {
  fitLabels,
  goalLabels,
  relationLabels,
  settingLabels,
} from "../src/content/labels";
import { expressions, missions } from "../src/content/missions";
import { listFocusExpressions } from "../src/domain/honorificEvaluator";

export async function gotoApp(page: Page): Promise<Response | null> {
  // GitHub Pages 하위 경로를 위해 상대 경로로 진입한다(계획 §12 Task 8).
  return page.goto("./");
}

export async function startActivity(page: Page): Promise<void> {
  await page.getByRole("button", { name: "활동 시작하기" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("1번 미션");
}

export async function completeMission(
  page: Page,
  index: number,
  repairOptionIndex = 0,
): Promise<void> {
  const mission = missions[index];
  await page
    .getByRole("button", { name: relationLabels[mission.relation], exact: true })
    .click();
  await page
    .getByRole("button", { name: settingLabels[mission.setting], exact: true })
    .click();
  await page.getByRole("button", { name: "이 상황에 맞춰 보기" }).click();
  await page
    .getByRole("button", { name: goalLabels[mission.speechGoal], exact: true })
    .click();
  await page.getByRole("button", { name: "다음" }).click();

  const correct = mission.compareQuestion.choices.find(
    (choice) => choice.correct,
  );
  if (!correct) throw new Error(`비교 정답 없음: ${mission.id}`);
  await page.getByRole("button", { name: correct.text }).click();
  await page.getByRole("button", { name: "다음" }).click();

  for (const { expression, fit } of listFocusExpressions(mission, expressions)) {
    const group = page.getByRole("group", { name: expression.text });
    await group.getByRole("button", { name: fitLabels[fit] }).click();
  }
  await page.getByRole("button", { name: "다음" }).click();

  const option = mission.repairOptions[repairOptionIndex];
  await page.getByRole("button", { name: option.chosenBlock }).click();
  await page.getByRole("button", { name: "수정 표현 확인" }).click();
  await page.getByRole("button", { name: "기록 남기기" }).click();
}

export async function driveToRepairStep(
  page: Page,
  index: number,
): Promise<void> {
  for (let current = 0; current < index; current += 1) {
    await completeMission(page, current);
  }
  const mission = missions[index];
  await page
    .getByRole("button", { name: relationLabels[mission.relation], exact: true })
    .click();
  await page
    .getByRole("button", { name: settingLabels[mission.setting], exact: true })
    .click();
  await page.getByRole("button", { name: "이 상황에 맞춰 보기" }).click();
  await page
    .getByRole("button", { name: goalLabels[mission.speechGoal], exact: true })
    .click();
  await page.getByRole("button", { name: "다음" }).click();
  const correct = mission.compareQuestion.choices.find(
    (choice) => choice.correct,
  );
  if (!correct) throw new Error(`비교 정답 없음: ${mission.id}`);
  await page.getByRole("button", { name: correct.text }).click();
  await page.getByRole("button", { name: "다음" }).click();
  for (const { expression, fit } of listFocusExpressions(mission, expressions)) {
    const group = page.getByRole("group", { name: expression.text });
    await group.getByRole("button", { name: fitLabels[fit] }).click();
  }
  await page.getByRole("button", { name: "다음" }).click();
}

export function repairedSentence(index: number, repairOptionIndex = 0): string {
  const option = missions[index].repairOptions[repairOptionIndex];
  return expressions[option.resultExpressionId].text;
}
