import { describe, expect, it } from "vitest";
import { evidenceCatalog } from "./evidenceCatalog";
import { expressions, missions } from "./missions";
import { validateHonorificContent } from "./validateContent";

function cloneContent() {
  return {
    missions: missions.map((mission) => ({ ...mission })),
    expressions: Object.fromEntries(
      Object.entries(expressions).map(([id, expression]) => [id, { ...expression }]),
    ),
    evidenceCatalog,
  };
}

describe("콘텐츠 무결성 검사기", () => {
  it("실제 콘텐츠는 검사를 통과한다", () => {
    expect(() => validateHonorificContent(cloneContent())).not.toThrow();
  });

  it("미션이 5개만 있으면 실패한다", () => {
    const content = cloneContent();
    content.missions = content.missions.slice(0, 5);
    expect(() => validateHonorificContent(content)).toThrow(/6개/);
  });

  it("미션 ID가 중복되면 실패한다", () => {
    const content = cloneContent();
    content.missions = [...content.missions, { ...content.missions[0] }];
    expect(() => validateHonorificContent(content)).toThrow(/중복/);
  });

  it("존재하지 않는 표현을 참조하면 실패한다", () => {
    const content = cloneContent();
    content.missions[0] = {
      ...content.missions[0],
      expressionIds: [...content.missions[0].expressionIds, "ghost-expression"],
    };
    expect(() => validateHonorificContent(content)).toThrow(/ghost-expression/);
  });

  it("sourceNote가 비어 있으면 실패한다", () => {
    const content = cloneContent();
    content.missions[0] = { ...content.missions[0], sourceNote: "" };
    expect(() => validateHonorificContent(content)).toThrow(/sourceNote/);
  });

  it("검수 상태가 없으면 실패한다", () => {
    const content = cloneContent();
    const broken = { ...content.missions[0] } as Record<string, unknown>;
    broken.reviewStatus = undefined;
    content.missions[0] = broken as (typeof content.missions)[number];
    expect(() => validateHonorificContent(content)).toThrow(/reviewStatus/);
  });

  it("misconceptionGuard가 비어 있으면 실패한다", () => {
    const content = cloneContent();
    content.missions[0] = { ...content.missions[0], misconceptionGuard: "" };
    expect(() => validateHonorificContent(content)).toThrow(/misconceptionGuard/);
  });

  it("복수 정답이 1개뿐이면 실패한다", () => {
    const content = cloneContent();
    content.missions[0] = {
      ...content.missions[0],
      validExpressionIds: content.missions[0].validExpressionIds.slice(0, 1),
    };
    expect(() => validateHonorificContent(content)).toThrow(/복수/);
  });

  it("수정 옵션의 결과가 검수된 정답이 아니면 실패한다", () => {
    const content = cloneContent();
    const [first, ...rest] = content.missions[0].repairOptions;
    content.missions[0] = {
      ...content.missions[0],
      repairOptions: [
        { ...first, resultExpressionId: first.fromExpressionId },
        ...rest,
      ],
    };
    expect(() => validateHonorificContent(content)).toThrow(/resultExpressionId/);
  });

  it("문구 목록에 없는 근거 키를 쓰면 실패한다", () => {
    const content = cloneContent();
    content.evidenceCatalog = Object.fromEntries(
      Object.entries(content.evidenceCatalog).filter(
        ([key]) => key !== "evidence.fit.appropriate",
      ),
    );
    expect(() => validateHonorificContent(content)).toThrow(/evidence\.fit\.appropriate/);
  });
});
