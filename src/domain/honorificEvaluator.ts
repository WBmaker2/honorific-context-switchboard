// 정오·충족·판단 보류를 계산하는 단일 판정 경계(계획 §7.2).
// 컴포넌트는 이 파일의 함수 결과만 렌더링하고 콘텐츠의 정답 배열을 직접 조회하지 않는다.
import type {
  Fit,
  HonorificEvaluation,
  HonorificMission,
  KoreanExpression,
  Relation,
  RepairEvaluation,
  Setting,
  SpeechGoal,
} from "./types";

export type ExpressionRegistry = Readonly<Record<string, KoreanExpression>>;

export function getExpression(
  expressions: ExpressionRegistry,
  expressionId: string,
): KoreanExpression {
  const expression = expressions[expressionId];
  if (!expression) {
    throw new Error(`레지스트리에 없는 표현입니다: ${expressionId}`);
  }
  return expression;
}

/** 검수된 조합의 적합성. 검수 목록 밖 조합은 예외로 중단한다. */
export function evaluateExpressionFit(
  mission: HonorificMission,
  expression: KoreanExpression,
): Fit {
  if (expression.validContextIds.includes(mission.id)) {
    return "appropriate";
  }
  const override = expression.fitOverrides[mission.id];
  if (override) {
    return override;
  }
  throw new Error(
    `표현 ${expression.id}은(는) 상황 ${mission.id}에 대해 검수되지 않았습니다.`,
  );
}

export function evaluateContext(
  mission: HonorificMission,
  expression: KoreanExpression,
): HonorificEvaluation {
  let fit: Fit;
  let held = false;
  try {
    fit = evaluateExpressionFit(mission, expression);
  } catch {
    // 검수 목록 밖 자유 표현을 자동 오답 채점하지 않는다 — 판단 보류를 반환한다.
    fit = "possible-but-awkward";
    held = true;
  }

  if (held) {
    return {
      accepted: false,
      fit,
      judgment: "held",
      featureEvidence: [],
      alternativeIds: [...mission.validExpressionIds],
      evidenceKeys: ["evidence.hold.not-reviewed"],
    };
  }

  return {
    accepted: fit === "appropriate",
    fit,
    judgment: "graded",
    featureEvidence: [...expression.featureTags],
    alternativeIds: mission.validExpressionIds.filter((id) => id !== expression.id),
    evidenceKeys: [
      `evidence.relation.${mission.relation}`,
      `evidence.setting.${mission.setting}`,
      `evidence.goal.${mission.speechGoal}`,
      fit === "appropriate"
        ? "evidence.fit.appropriate"
        : fit === "possible-but-awkward"
          ? "evidence.fit.awkward"
          : "evidence.fit.mismatch",
      ...expression.featureTags.map((tag) => `evidence.tag.${tag}`),
    ],
  };
}

export function evaluateRelationChoice(
  mission: HonorificMission,
  relation: Relation,
): { readonly correct: boolean; readonly evidenceKeys: readonly string[] } {
  const correct = relation === mission.relation;
  return {
    correct,
    evidenceKeys: [
      `evidence.relation.${mission.relation}`,
      ...(correct ? [] : ["evidence.compare.retry"]),
    ],
  };
}

export function evaluateSettingChoice(
  mission: HonorificMission,
  setting: Setting,
): { readonly correct: boolean; readonly evidenceKeys: readonly string[] } {
  const correct = setting === mission.setting;
  return {
    correct,
    evidenceKeys: [
      `evidence.setting.${mission.setting}`,
      ...(correct ? [] : ["evidence.compare.retry"]),
    ],
  };
}

export function evaluateGoalChoice(
  mission: HonorificMission,
  goal: SpeechGoal,
): { readonly correct: boolean; readonly evidenceKeys: readonly string[] } {
  const correct = goal === mission.speechGoal;
  return {
    correct,
    evidenceKeys: [
      `evidence.goal.${mission.speechGoal}`,
      ...(correct ? [] : ["evidence.goal.retry"]),
    ],
  };
}

export function evaluateCompareChoice(
  mission: HonorificMission,
  choiceId: string,
): { readonly correct: boolean; readonly evidenceKeys: readonly string[] } {
  const choice = mission.compareQuestion.choices.find(
    (candidate) => candidate.id === choiceId,
  );
  if (!choice) {
    return { correct: false, evidenceKeys: ["evidence.compare.retry"] };
  }
  return {
    correct: choice.correct,
    evidenceKeys: choice.correct
      ? ["evidence.compare.retry"]
      : ["evidence.compare.retry"],
  };
}

export function evaluateRepair(
  mission: HonorificMission,
  expressions: ExpressionRegistry,
  optionId: string,
): RepairEvaluation {
  const option = mission.repairOptions.find((candidate) => candidate.id === optionId);
  if (!option) {
    return {
      accepted: false,
      resultExpressionId: null,
      evidenceKeys: ["evidence.repair.retry"],
    };
  }
  const resultExists = Boolean(expressions[option.resultExpressionId]);
  const accepted =
    resultExists && mission.validExpressionIds.includes(option.resultExpressionId);
  if (!accepted) {
    return {
      accepted: false,
      resultExpressionId: null,
      evidenceKeys: ["evidence.repair.retry"],
    };
  }
  return {
    accepted: true,
    resultExpressionId: option.resultExpressionId,
    evidenceKeys: ["evidence.repair.done", option.evidenceKey],
  };
}

export function listValidAlternatives(
  mission: HonorificMission,
  expressions: ExpressionRegistry,
): readonly KoreanExpression[] {
  return mission.validExpressionIds.map((id) => getExpression(expressions, id));
}

export interface FocusExpression {
  readonly expression: KoreanExpression;
  readonly fit: Fit;
}

/** 적합성 판단 단계의 대상: 이 상황에서 적합판정이 아닌 검수 표현들. */
export function listFocusExpressions(
  mission: HonorificMission,
  expressions: ExpressionRegistry,
): readonly FocusExpression[] {
  return mission.expressionIds
    .map((id) => getExpression(expressions, id))
    .filter((expression) => {
      const fit = evaluateExpressionFit(mission, expression);
      return fit !== "appropriate";
    })
    .map((expression) => ({
      expression,
      fit: evaluateExpressionFit(mission, expression),
    }));
}

/** 표현 비교 단계에서 나란히 보여 줄 두 문장: 검수된 첫 정답 + 어색한 표현. */
export function listCompareExpressions(
  mission: HonorificMission,
  expressions: ExpressionRegistry,
): readonly [KoreanExpression, KoreanExpression] {
  const firstValid = listValidAlternatives(mission, expressions)[0];
  const awkward = listFocusExpressions(mission, expressions).find(
    (item) => item.fit === "possible-but-awkward",
  );
  if (!awkward) {
    throw new Error(`${mission.id}: possible-but-awkward 표현이 필요합니다.`);
  }
  return [firstValid, awkward.expression];
}
