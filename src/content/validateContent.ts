// 콘텐츠 무결성 검사기 — 잘못된 콘텐츠는 개발·빌드 시 예외로 중단한다(계획 §7.2).
// 학생 화면에서 임의로 추측해 복구하지 않는다.
import type {
  CompareQuestion,
  HonorificMission,
  KoreanExpression,
} from "../domain/types";
import { evidenceCatalog } from "./evidenceCatalog";

export interface HonorificContent {
  readonly missions: readonly HonorificMission[];
  readonly expressions: Readonly<Record<string, KoreanExpression>>;
  readonly evidenceCatalog: Readonly<Record<string, string>>;
}

/** 판정 계약이 반드시 참조하는 기본 근거 키. */
const REQUIRED_BASE_EVIDENCE_KEYS = [
  "evidence.fit.appropriate",
  "evidence.fit.awkward",
  "evidence.fit.mismatch",
  "evidence.hold.not-reviewed",
  "evidence.goal.retry",
  "evidence.compare.retry",
  "evidence.repair.done",
  "evidence.repair.retry",
] as const;

export function validateHonorificContent(content: HonorificContent): void {
  const { missions, expressions, evidenceCatalog: catalog } = content;

  const seenMissionIds = new Set<string>();
  for (const mission of missions) {
    if (seenMissionIds.has(mission.id)) {
      throw new Error(`미션 ID 중복: ${mission.id}`);
    }
    seenMissionIds.add(mission.id);
  }
  if (missions.length !== 6) {
    throw new Error(
      `고정 미션은 정확히 6개여야 합니다. 현재 ${missions.length}개입니다.`,
    );
  }

  for (const mission of missions) {
    validateMission(mission, expressions, catalog);
  }

  validateExpressionRegistry(missions, expressions, catalog);

  for (const key of REQUIRED_BASE_EVIDENCE_KEYS) {
    if (!catalog[key]) {
      throw new Error(`문구 목록에 필요한 근거 키가 없습니다: ${key}`);
    }
  }
}

function validateMission(
  mission: HonorificMission,
  expressions: Readonly<Record<string, KoreanExpression>>,
  catalog: Readonly<Record<string, string>>,
): void {
  if (!mission.sourceNote) {
    throw new Error(`${mission.id}: sourceNote 검수 메모가 필요합니다.`);
  }
  if (mission.reviewStatus !== "pending" && mission.reviewStatus !== "approved") {
    throw new Error(`${mission.id}: reviewStatus는 pending 또는 approved여야 합니다.`);
  }
  if (!mission.misconceptionGuard) {
    throw new Error(`${mission.id}: misconceptionGuard 오개념 방지 문구가 필요합니다.`);
  }
  if (!mission.contextText || mission.contextText.length < 10) {
    throw new Error(`${mission.id}: contextText 장면 설명이 너무 짧습니다.`);
  }

  if (mission.relationChoices.length < 3 || !mission.relationChoices.includes(mission.relation)) {
    throw new Error(`${mission.id}: relationChoices에 올바른 관계가 포함되어야 합니다.`);
  }
  if (mission.settingChoices.length < 3 || !mission.settingChoices.includes(mission.setting)) {
    throw new Error(`${mission.id}: settingChoices에 올바른 장소가 포함되어야 합니다.`);
  }

  for (const expressionId of mission.expressionIds) {
    if (!expressions[expressionId]) {
      throw new Error(
        `${mission.id}: 레지스트리에 없는 표현을 참조합니다: ${expressionId}`,
      );
    }
  }

  const validSet = new Set(mission.validExpressionIds);
  if (validSet.size !== mission.validExpressionIds.length) {
    throw new Error(`${mission.id}: validExpressionIds에 중복이 있습니다.`);
  }
  if (mission.validExpressionIds.length < 2) {
    throw new Error(
      `${mission.id}: 복수 정답이 2개 미만입니다. 검수된 복수 해법이 필요합니다.`,
    );
  }
  for (const validId of validSet) {
    if (!mission.expressionIds.includes(validId)) {
      throw new Error(
        `${mission.id}: validExpressionIds ${validId}은(는) expressionIds에 없습니다.`,
      );
    }
    if (!expressions[validId].validContextIds.includes(mission.id)) {
      throw new Error(
        `${mission.id}: 정답 표현 ${validId}이(가) 이 상황에서 검수되지 않았습니다.`,
      );
    }
  }

  const fits = mission.expressionIds.map(
    (expressionId) => expressions[expressionId].fitOverrides[mission.id],
  );
  if (!fits.includes("possible-but-awkward")) {
    throw new Error(`${mission.id}: possible-but-awkward 사례가 필요합니다.`);
  }
  if (!fits.includes("role-mismatch")) {
    throw new Error(`${mission.id}: role-mismatch 사례가 필요합니다.`);
  }

  validateCompareQuestion(mission.id, mission.compareQuestion);
  validateRepairOptions(mission, mission.repairOptions, validSet, catalog);
}

function validateCompareQuestion(
  missionId: string,
  question: CompareQuestion,
): void {
  if (!question.prompt) {
    throw new Error(`${missionId}: compareQuestion.prompt가 필요합니다.`);
  }
  if (question.choices.length < 2) {
    throw new Error(`${missionId}: 비교 선택지가 2개 이상 필요합니다.`);
  }
  const correctCount = question.choices.filter((choice) => choice.correct).length;
  if (correctCount !== 1) {
    throw new Error(
      `${missionId}: 비교 질문의 정답 진술은 정확히 1개여야 합니다. 현재 ${correctCount}개.`,
    );
  }
}

function validateRepairOptions(
  mission: HonorificMission,
  options: HonorificMission["repairOptions"],
  validSet: ReadonlySet<string>,
  catalog: Readonly<Record<string, string>>,
): void {
  if (options.length < 1) {
    throw new Error(`${mission.id}: 수정 옵션이 최소 1개 필요합니다.`);
  }
  const seenOptionIds = new Set<string>();
  for (const option of options) {
    if (seenOptionIds.has(option.id)) {
      throw new Error(`${mission.id}: 수정 옵션 ID 중복: ${option.id}`);
    }
    seenOptionIds.add(option.id);
    if (!mission.expressionIds.includes(option.fromExpressionId)) {
      throw new Error(
        `${mission.id}: 수정 출발 표현 ${option.fromExpressionId}은(는) 이 미션에 없습니다.`,
      );
    }
    if (validSet.has(option.fromExpressionId)) {
      throw new Error(
        `${mission.id}: 수정 출발 표현은 이미 자연스러운 표현일 수 없습니다: ${option.fromExpressionId}`,
      );
    }
    if (!validSet.has(option.resultExpressionId)) {
      throw new Error(
        `${mission.id}: 수정 결과 ${option.resultExpressionId}은(는) 검수된 복수 정답이 아닙니다. resultExpressionId를 확인하세요.`,
      );
    }
    if (!option.chosenBlock) {
      throw new Error(`${mission.id}: 수정 옵션 ${option.id}에 chosenBlock이 필요합니다.`);
    }
    if (!catalog[option.evidenceKey]) {
      throw new Error(
        `${mission.id}: 수정 옵션 ${option.id}의 근거 키가 문구 목록에 없습니다: ${option.evidenceKey}`,
      );
    }
  }
}

function validateExpressionRegistry(
  missions: readonly HonorificMission[],
  expressions: Readonly<Record<string, KoreanExpression>>,
  catalog: Readonly<Record<string, string>>,
): void {
  const seenExpressionIds = new Set<string>();
  for (const expression of Object.values(expressions)) {
    if (seenExpressionIds.has(expression.id)) {
      throw new Error(`표현 ID 중복: ${expression.id}`);
    }
    seenExpressionIds.add(expression.id);
    if (expression.featureTags.length < 1) {
      throw new Error(`${expression.id}: featureTags가 최소 1개 필요합니다.`);
    }
    for (const tag of expression.featureTags) {
      if (!catalog[`evidence.tag.${tag}`]) {
        throw new Error(
          `${expression.id}: featureTag ${tag}의 어린이용 문구가 없습니다.`,
        );
      }
    }
  }

  // 검수된 문장이 문구 목록의 관계·장소·목적 키를 참조할 수 있어야 한다.
  for (const mission of missions) {
    for (const prefix of ["relation", "setting", "goal"] as const) {
      const value =
        prefix === "relation"
          ? mission.relation
          : prefix === "setting"
            ? mission.setting
            : mission.speechGoal;
      const key = `evidence.${prefix}.${value}`;
      if (!catalog[key]) {
        throw new Error(`${mission.id}: 문구 목록에 ${key}가 없습니다.`);
      }
    }
  }
}
