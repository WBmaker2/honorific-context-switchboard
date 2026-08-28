// 도메인 타입 계약 — 구현 계획 §7.1
// 콘텐츠, 판정 함수, UI가 공유하는 유일한 타입 출처다.

export type MissionId =
  | "honorific-teacher-01"
  | "honorific-friend-02"
  | "honorific-neighbor-03"
  | "honorific-announcement-04"
  | "honorific-grandparent-05"
  | "honorific-team-06";

export type Relation =
  | "teacher"
  | "friend"
  | "neighbor-adult"
  | "public-audience"
  | "family-adult"
  | "peer-group";

export type Setting =
  | "classroom"
  | "playground"
  | "neighborhood"
  | "school-broadcast"
  | "home"
  | "group-work";

export type SpeechGoal = "request" | "suggest" | "ask" | "announce";

/** possible-but-awkward는 인격·예절 실패가 아니라 해당 상황에서의 말투 적합성만 뜻한다. */
export type Fit = "appropriate" | "possible-but-awkward" | "role-mismatch";

export interface KoreanExpression {
  readonly id: string;
  readonly text: string;
  readonly featureTags: readonly string[];
  readonly validContextIds: readonly string[];
  readonly fitOverrides: Readonly<Record<string, Fit>>;
}

/** 표현 비교 단계에서 학생이 고르는 진술 선택지. */
export interface CompareChoice {
  readonly id: string;
  readonly text: string;
  readonly correct: boolean;
}

export interface CompareQuestion {
  readonly prompt: string;
  readonly choices: readonly CompareChoice[];
}

/** 수정 단계: 검수된 블록 하나를 바꿔 검수된 자연스러운 표현으로 완성한다. */
export interface RepairOption {
  readonly id: string;
  readonly fromExpressionId: string;
  readonly chosenBlock: string;
  readonly resultExpressionId: string;
  readonly blockKind: "word" | "ending";
  readonly evidenceKey: string;
}

export interface HonorificMission {
  readonly id: MissionId;
  readonly relation: Relation;
  readonly setting: Setting;
  readonly speechGoal: SpeechGoal;
  readonly contextText: string;
  readonly expressionIds: readonly string[];
  readonly validExpressionIds: readonly string[];
  readonly sourceNote: string;
  readonly reviewStatus: "pending" | "approved";
  readonly misconceptionGuard: string;
  /** 상황판 단계에서 제시할 관계·장소 선택지(정답을 반드시 포함). */
  readonly relationChoices: readonly Relation[];
  readonly settingChoices: readonly Setting[];
  readonly compareQuestion: CompareQuestion;
  readonly repairOptions: readonly RepairOption[];
}

export type Judgment = "graded" | "held";

export interface HonorificEvaluation {
  readonly accepted: boolean;
  readonly fit: Fit;
  /** held는 검수 목록 밖 입력에 대한 판단 보류(자동 오답 처리하지 않음). */
  readonly judgment: Judgment;
  readonly featureEvidence: readonly string[];
  readonly alternativeIds: readonly string[];
  readonly evidenceKeys: readonly string[];
}

export interface RepairEvaluation {
  readonly accepted: boolean;
  readonly resultExpressionId: string | null;
  readonly evidenceKeys: readonly string[];
}

export type SessionStep =
  | "INTRO"
  | "CONTEXT"
  | "GOAL"
  | "COMPARE"
  | "FIT"
  | "REPAIR"
  | "ALTERNATIVES"
  | "REPORT";
