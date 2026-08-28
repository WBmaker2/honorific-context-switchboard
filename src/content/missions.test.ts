import { describe, expect, it } from "vitest";
import { evidenceCatalog } from "./evidenceCatalog";
import { expressions, missions } from "./missions";

const EXPECTED_MISSION_IDS = [
  "honorific-teacher-01",
  "honorific-friend-02",
  "honorific-neighbor-03",
  "honorific-announcement-04",
  "honorific-grandparent-05",
  "honorific-team-06",
] as const;

describe("고정 미션 콘텐츠", () => {
  it("정확히 6개 미션을 계획된 ID 순서로 제공한다", () => {
    expect(missions).toHaveLength(6);
    expect(missions.map((mission) => mission.id)).toEqual([
      ...EXPECTED_MISSION_IDS,
    ]);
  });

  it("미션 ID가 유일하다", () => {
    const ids = new Set(missions.map((mission) => mission.id));
    expect(ids.size).toBe(missions.length);
  });

  it("모든 표현 참조가 레지스트리에 존재한다", () => {
    for (const mission of missions) {
      for (const expressionId of mission.expressionIds) {
        expect(expressions[expressionId], `${mission.id}의 ${expressionId}`).toBeDefined();
      }
    }
  });

  it("모든 미션에 검수된 복수 정답이 2개 이상 있다", () => {
    for (const mission of missions) {
      expect(
        mission.validExpressionIds.length,
        `${mission.id} 복수 정답 수`,
      ).toBeGreaterThanOrEqual(2);
      for (const validId of mission.validExpressionIds) {
        expect(mission.expressionIds).toContain(validId);
      }
    }
  });

  it("모든 미션에 possible-but-awkward와 role-mismatch 사례가 각각 1개 이상 있다", () => {
    for (const mission of missions) {
      const fits = mission.expressionIds.map(
        (expressionId) => expressions[expressionId].fitOverrides[mission.id],
      );
      expect(fits).toContain("possible-but-awkward");
      expect(fits).toContain("role-mismatch");
    }
  });

  it("미션에 제시되는 모든 표현이 그 상황에 대해 검수되어 있다", () => {
    for (const mission of missions) {
      for (const expressionId of mission.expressionIds) {
        const expression = expressions[expressionId];
        const reviewed =
          expression.validContextIds.includes(mission.id) ||
          expression.fitOverrides[mission.id] !== undefined;
        expect(reviewed, `${mission.id} × ${expressionId}`).toBe(true);
      }
    }
  });

  it("모든 표현에 featureTags가 있고 문구 목록에 등록되어 있다", () => {
    for (const expression of Object.values(expressions)) {
      expect(expression.featureTags.length).toBeGreaterThanOrEqual(1);
      for (const tag of expression.featureTags) {
        expect(evidenceCatalog[`evidence.tag.${tag}`], tag).toBeDefined();
      }
    }
  });

  it("모든 미션에 검수 메타데이터와 오개념 방지 문구가 있다", () => {
    for (const mission of missions) {
      expect(mission.sourceNote.length).toBeGreaterThan(0);
      expect(["pending", "approved"]).toContain(mission.reviewStatus);
      expect(mission.misconceptionGuard.length).toBeGreaterThan(0);
    }
  });

  it("모든 미션은 교과 검수 승인(approved) 상태로만 배포된다", () => {
    // 2026-08-29 검수 승인(진지·드시다 유지 포함). 새 미션 추가 시 승인 후 approved로 넣는다.
    for (const mission of missions) {
      expect(mission.reviewStatus).toBe("approved");
    }
  });

  it("상황판 선택지에 정답인 관계와 장소가 포함되어 있다", () => {
    for (const mission of missions) {
      expect(mission.relationChoices).toContain(mission.relation);
      expect(mission.settingChoices).toContain(mission.setting);
      expect(mission.relationChoices.length).toBeGreaterThanOrEqual(3);
      expect(mission.settingChoices.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("표현 비교 질문은 정답 진술을 정확히 하나 가진다", () => {
    for (const mission of missions) {
      const correctChoices = mission.compareQuestion.choices.filter(
        (choice) => choice.correct,
      );
      expect(mission.compareQuestion.prompt.length).toBeGreaterThan(0);
      expect(mission.compareQuestion.choices.length).toBeGreaterThanOrEqual(2);
      expect(correctChoices).toHaveLength(1);
    }
  });

  it("수정 옵션은 어색하거나 뜻이 바뀐 표현에서 검수된 자연스러운 표현으로 이어진다", () => {
    for (const mission of missions) {
      expect(
        mission.repairOptions.length,
        `${mission.id} 수정 옵션 수`,
      ).toBeGreaterThanOrEqual(1);
      for (const option of mission.repairOptions) {
        expect(mission.expressionIds).toContain(option.fromExpressionId);
        expect(mission.validExpressionIds).not.toContain(option.fromExpressionId);
        expect(mission.validExpressionIds).toContain(option.resultExpressionId);
        expect(evidenceCatalog[option.evidenceKey], option.evidenceKey).toBeDefined();
      }
    }
  });

  it("장면 설명은 어린이용 문장으로 제공된다", () => {
    for (const mission of missions) {
      expect(mission.contextText.length).toBeGreaterThanOrEqual(10);
      expect(mission.contextText).toMatch(/[.!?]$/);
    }
  });
});
