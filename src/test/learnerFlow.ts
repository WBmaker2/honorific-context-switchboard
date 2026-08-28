// 컴포넌트 테스트(a11y·privacy)에서 실제 학생 행동 순서를 재현하는 헬퍼.
import { screen, within } from "@testing-library/react";
import type { UserEvent } from "@testing-library/user-event";
import {
  fitLabels,
  goalLabels,
  relationLabels,
  settingLabels,
} from "../content/labels";
import { expressions, missions } from "../content/missions";
import { listFocusExpressions } from "../domain/honorificEvaluator";

export async function startActivity(user: UserEvent): Promise<void> {
  await user.click(screen.getByRole("button", { name: "활동 시작하기" }));
}

export async function confirmContext(
  user: UserEvent,
  missionIndex: number,
): Promise<void> {
  const mission = missions[missionIndex];
  await user.click(
    screen.getByRole("button", { name: relationLabels[mission.relation] }),
  );
  await user.click(
    screen.getByRole("button", { name: settingLabels[mission.setting] }),
  );
}

export async function chooseGoal(
  user: UserEvent,
  missionIndex: number,
): Promise<void> {
  await user.click(screen.getByRole("button", { name: "상황에 대어 보기" }));
  await user.click(
    screen.getByRole("button", { name: goalLabels[missions[missionIndex].speechGoal] }),
  );
}

export async function chooseCompare(
  user: UserEvent,
  missionIndex: number,
): Promise<void> {
  await user.click(screen.getByRole("button", { name: "다음" }));
  const mission = missions[missionIndex];
  const correct = mission.compareQuestion.choices.find(
    (choice) => choice.correct,
  );
  if (!correct) throw new Error(`비교 정답 없음: ${mission.id}`);
  await user.click(screen.getByRole("button", { name: correct.text }));
}

export async function classifyFits(
  user: UserEvent,
  missionIndex: number,
): Promise<void> {
  await user.click(screen.getByRole("button", { name: "다음" }));
  const mission = missions[missionIndex];
  for (const { expression, fit } of listFocusExpressions(mission, expressions)) {
    const group = screen.getByRole("group", { name: expression.text });
    await user.click(within(group).getByRole("button", { name: fitLabels[fit] }));
  }
}

export async function doRepair(
  user: UserEvent,
  missionIndex: number,
  repairOptionIndex = 0,
): Promise<void> {
  await user.click(screen.getByRole("button", { name: "다음" }));
  const option = missions[missionIndex].repairOptions[repairOptionIndex];
  await user.click(screen.getByRole("button", { name: option.chosenBlock }));
}

export async function finishMission(
  user: UserEvent,
  _missionIndex: number,
): Promise<void> {
  await user.click(screen.getByRole("button", { name: "수정 표현 확인" }));
  await user.click(screen.getByRole("button", { name: "기록 남기기" }));
}

export async function completeCurrentMission(
  user: UserEvent,
  missionIndex: number,
  opts: { readonly repairOptionIndex?: number } = {},
): Promise<void> {
  await confirmContext(user, missionIndex);
  await chooseGoal(user, missionIndex);
  await chooseCompare(user, missionIndex);
  await classifyFits(user, missionIndex);
  await doRepair(user, missionIndex, opts.repairOptionIndex ?? 0);
  await finishMission(user, missionIndex);
}

export async function completeAllMissions(
  user: UserEvent,
): Promise<void> {
  await startActivity(user);
  for (let index = 0; index < missions.length; index += 1) {
    await completeCurrentMission(user, index);
  }
}
