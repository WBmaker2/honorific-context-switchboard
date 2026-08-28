import { describe, expect, it } from "vitest";
import { expressions, missions } from "../content/missions";
import {
  evaluateCompareChoice,
  evaluateContext,
  evaluateExpressionFit,
  evaluateGoalChoice,
  evaluateRelationChoice,
  evaluateRepair,
  evaluateSettingChoice,
  getExpression,
  listCompareExpressions,
  listFocusExpressions,
  listValidAlternatives,
} from "./honorificEvaluator";

function missionById(id: string) {
  const mission = missions.find((candidate) => candidate.id === id);
  if (!mission) throw new Error(`미션 없음: ${id}`);
  return mission;
}

function expressionById(id: string) {
  const expression = expressions[id];
  if (!expression) throw new Error(`표현 없음: ${id}`);
  return expression;
}

describe("evaluateContext — 복수 적합 표현 (10건 이상)", () => {
  const appropriateCases = [
    ["honorific-teacher-01", "teacher-valid-1"],
    ["honorific-teacher-01", "teacher-valid-2"],
    ["honorific-friend-02", "friend-valid-1"],
    ["honorific-friend-02", "friend-valid-2"],
    ["honorific-neighbor-03", "neighbor-valid-1"],
    ["honorific-neighbor-03", "neighbor-valid-2"],
    ["honorific-announcement-04", "announcement-valid-1"],
    ["honorific-announcement-04", "announcement-valid-2"],
    ["honorific-grandparent-05", "grandparent-valid-1"],
    ["honorific-team-06", "team-valid-1"],
    ["honorific-team-06", "team-valid-2"],
  ] as const;

  for (const [missionId, expressionId] of appropriateCases) {
    it(`${missionId}에서 ${expressionId}을(를) 적합으로 인정한다`, () => {
      const evaluation = evaluateContext(
        missionById(missionId),
        expressionById(expressionId),
      );
      expect(evaluation.accepted).toBe(true);
      expect(evaluation.fit).toBe("appropriate");
      expect(evaluation.judgment).toBe("graded");
    });
  }
});

describe("evaluateContext — 뜻은 통하지만 어색한 표현 (6건)", () => {
  const awkwardCases = [
    ["honorific-teacher-01", "teacher-awkward"],
    ["honorific-friend-02", "friend-awkward"],
    ["honorific-neighbor-03", "neighbor-awkward"],
    ["honorific-announcement-04", "announcement-awkward"],
    ["honorific-grandparent-05", "grandparent-awkward"],
    ["honorific-team-06", "team-awkward"],
  ] as const;

  for (const [missionId, expressionId] of awkwardCases) {
    it(`${missionId}에서 ${expressionId}을(를) possible-but-awkward로 분류한다`, () => {
      const evaluation = evaluateContext(
        missionById(missionId),
        expressionById(expressionId),
      );
      expect(evaluation.accepted).toBe(false);
      expect(evaluation.fit).toBe("possible-but-awkward");
      expect(evaluation.judgment).toBe("graded");
      // 인격 평가가 아니라 상황 적합성으로만 설명한다.
      expect(evaluation.evidenceKeys).toContain("evidence.fit.awkward");
    });
  }
});

describe("evaluateContext — 의미 역할 불일치 (6건)", () => {
  const mismatchCases = [
    ["honorific-teacher-01", "teacher-mismatch"],
    ["honorific-friend-02", "friend-mismatch"],
    ["honorific-neighbor-03", "neighbor-mismatch"],
    ["honorific-announcement-04", "announcement-mismatch"],
    ["honorific-grandparent-05", "grandparent-mismatch"],
    ["honorific-team-06", "team-mismatch"],
  ] as const;

  for (const [missionId, expressionId] of mismatchCases) {
    it(`${missionId}에서 ${expressionId}을(를) role-mismatch로 분류한다`, () => {
      const evaluation = evaluateContext(
        missionById(missionId),
        expressionById(expressionId),
      );
      expect(evaluation.accepted).toBe(false);
      expect(evaluation.fit).toBe("role-mismatch");
      expect(evaluation.judgment).toBe("graded");
      expect(evaluation.evidenceKeys).toContain("evidence.fit.mismatch");
    });
  }
});

describe("evaluateRepair — 낱말·끝맺음 최소 수정 (미션별 1건 이상, 총 6건 이상)", () => {
  it("모든 미션에서 각 수정 옵션이 검수된 자연스러운 표현으로 완성된다", () => {
    for (const mission of missions) {
      expect(mission.repairOptions.length).toBeGreaterThanOrEqual(1);
      for (const option of mission.repairOptions) {
        const result = evaluateRepair(mission, expressions, option.id);
        expect(result.accepted, `${mission.id} ${option.id}`).toBe(true);
        expect(result.resultExpressionId).toBe(option.resultExpressionId);
        expect(result.evidenceKeys).toContain("evidence.repair.done");
        expect(result.evidenceKeys).toContain(option.evidenceKey);
      }
    }
  });

  it("등록되지 않은 수정 옵션은 받아들이지 않는다", () => {
    const result = evaluateRepair(missions[0], expressions, "no-such-option");
    expect(result.accepted).toBe(false);
    expect(result.resultExpressionId).toBeNull();
  });

  it("판단 보류를 정식 결과로 반환한다 (검수 목록 밖 조합)", () => {
    const evaluation = evaluateContext(
      missionById("honorific-teacher-01"),
      expressionById("friend-valid-1"),
    );
    expect(evaluation.accepted).toBe(false);
    expect(evaluation.judgment).toBe("held");
    expect(evaluation.evidenceKeys).toContain("evidence.hold.not-reviewed");
  });

  it("잘못된 입력(검수되지 않은 조합의 fit 조회)은 예외로 중단한다", () => {
    expect(() =>
      evaluateExpressionFit(
        missionById("honorific-teacher-01"),
        expressionById("friend-valid-1"),
      ),
    ).toThrow(/검수되지 않았/);
  });

  it("레지스트리에 없는 표현 조회는 예외로 중단한다", () => {
    expect(() => getExpression(expressions, "ghost")).toThrow(/ghost/);
  });
});

describe("근거와 대안", () => {
  it("결과에 어린이용 evidenceKeys와 대안 ID를 반환한다", () => {
    const evaluation = evaluateContext(
      missionById("honorific-teacher-01"),
      expressionById("teacher-awkward"),
    );
    expect(evaluation.evidenceKeys).toContain("evidence.relation.teacher");
    expect(evidenceCatalogHas(evaluation.evidenceKeys)).toBe(true);
    expect(evaluation.alternativeIds).toEqual([
      "teacher-valid-1",
      "teacher-valid-2",
    ]);
  });

  it("listValidAlternatives는 검수된 두 표현을 모두 돌려준다", () => {
    const alternatives = listValidAlternatives(
      missionById("honorific-grandparent-05"),
      expressions,
    );
    expect(alternatives.map((expression) => expression.id)).toEqual([
      "grandparent-valid-1",
      "grandparent-valid-2",
    ]);
  });

  it("listFocusExpressions는 적합 판단 대상(어색·불일치)만 돌려준다", () => {
    const focus = listFocusExpressions(missionById("honorific-team-06"), expressions);
    expect(focus.map((item) => item.expression.id)).toEqual([
      "team-awkward",
      "team-mismatch",
    ]);
    expect(focus.map((item) => item.fit)).toEqual([
      "possible-but-awkward",
      "role-mismatch",
    ]);
  });

  it("listCompareExpressions는 자연스러운 표현과 어색한 표현을 나란히 돌려준다", () => {
    const pair = listCompareExpressions(missionById("honorific-teacher-01"), expressions);
    expect(pair.map((expression) => expression.id)).toEqual([
      "teacher-valid-1",
      "teacher-awkward",
    ]);
  });
});

describe("상황판과 비교 판정", () => {
  it("관계·장소 선택은 정답 여부를 판정한다", () => {
    const mission = missionById("honorific-friend-02");
    expect(evaluateRelationChoice(mission, "friend").correct).toBe(true);
    expect(evaluateRelationChoice(mission, "teacher").correct).toBe(false);
    expect(evaluateSettingChoice(mission, "playground").correct).toBe(true);
    expect(evaluateSettingChoice(mission, "home").correct).toBe(false);
  });

  it("말하기 목적 선택을 판정하고 근거를 돌려준다", () => {
    const mission = missionById("honorific-neighbor-03");
    const correct = evaluateGoalChoice(mission, "ask");
    expect(correct.correct).toBe(true);
    expect(correct.evidenceKeys).toContain("evidence.goal.ask");
    const wrong = evaluateGoalChoice(mission, "announce");
    expect(wrong.correct).toBe(false);
    expect(wrong.evidenceKeys).toContain("evidence.goal.retry");
  });

  it("비교 질문 선택을 판정한다", () => {
    const mission = missionById("honorific-teacher-01");
    expect(evaluateCompareChoice(mission, "teacher-compare-feeling").correct).toBe(true);
    expect(evaluateCompareChoice(mission, "teacher-compare-meaning").correct).toBe(false);
    expect(evaluateCompareChoice(mission, "unknown-choice").correct).toBe(false);
  });
});

describe("불변성", () => {
  it("입력을 변이하지 않는다(readonly 동결 입력)", () => {
    const mission = Object.freeze({ ...missionById("honorific-team-06") });
    const expression = Object.freeze({ ...expressionById("team-awkward") });
    const before = JSON.stringify(expression);
    const evaluation = evaluateContext(mission, expression);
    expect(JSON.stringify(expression)).toBe(before);
    expect(evaluation.evidenceKeys).toEqual([
      "evidence.relation.peer-group",
      "evidence.setting.group-work",
      "evidence.goal.request",
      "evidence.fit.awkward",
      "evidence.tag.ending-formal-question",
    ]);
  });
});

function evidenceCatalogHas(keys: readonly string[]): boolean {
  // 모든 근거 키가 어린이용 문구 목록의 형식을 따르는지 확인한다.
  return keys.every((key) => key.startsWith("evidence."));
}
