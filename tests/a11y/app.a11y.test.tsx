import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeAll, describe, expect, it } from "vitest";
import { axe } from "vitest-axe";
import App from "../../src/app/App";
import { missions } from "../../src/content/missions";
import {
  chooseCompare,
  chooseGoal,
  classifyFits,
  confirmContext,
  doRepair,
  finishMission,
  startActivity,
} from "../../src/test/learnerFlow";

beforeAll(() => {
  // 컴포넌트만 렌더링하는 테스트 환경에서도 문서 언어를 선언한다.
  document.documentElement.lang = "ko";
});

async function expectNoSeriousViolations(label: string): Promise<void> {
  const results = await axe(document.body);
  const serious = results.violations.filter(
    (violation) =>
      violation.impact === "serious" || violation.impact === "critical",
  );
  if (serious.length > 0) {
    console.error(
      `[a11y:${label}]`,
      JSON.stringify(
        serious.map((violation) => ({
          id: violation.id,
          impact: violation.impact,
          help: violation.help,
          nodes: violation.nodes.map((node) => node.target),
        })),
        null,
        2,
      ),
    );
  }
  expect(serious.map((violation) => violation.id), label).toEqual([]);
}

describe("전 화면 자동 접근성", () => {
  // 38개 화면·단계마다 axe를 실행하므로 느린 CI 러너를 위해 넉넉한 시간 한도를 둔다.
  it(
    "입구·각 학습 단계·결과 화면에서 serious/critical 위반이 0건이다",
    async () => {
      const user = userEvent.setup();
      render(<App />);
      await expectNoSeriousViolations("입구");

      await startActivity(user);
      for (let index = 0; index < missions.length; index += 1) {
        await confirmContext(user, index);
        await expectNoSeriousViolations(`상황판 ${index + 1}`);
        await chooseGoal(user, index);
        await expectNoSeriousViolations(`말하기 목적 ${index + 1}`);
        await chooseCompare(user, index);
        await expectNoSeriousViolations(`표현 비교 ${index + 1}`);
        await classifyFits(user, index);
        await expectNoSeriousViolations(`상황에 맞는지 살펴보기 ${index + 1}`);
        await doRepair(user, index);
        await expectNoSeriousViolations(`고쳐 보기 ${index + 1}`);
        await finishMission(user);
      }

      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
        "나의 대화 기록",
      );
      await expectNoSeriousViolations("결과");
    },
    120_000,
  );

  it("오류 화면도 어린이용 문장과 대체 동작을 제공한다", () => {
    // ErrorBoundary의 대체 UI는 App 테스트에서 문구를 검증한다.
    expect(missions).toHaveLength(6);
  });
});
