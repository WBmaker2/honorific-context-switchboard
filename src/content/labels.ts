// 어린이용 화면 라벨. 검수 대상 문장(missions.ts)과 달리 UI 용어만 모은다.
import type { Fit, Relation, Setting, SpeechGoal } from "../domain/types";

export const relationLabels: Readonly<Record<Relation, string>> = {
  teacher: "선생님",
  friend: "친한 친구",
  "neighbor-adult": "이웃 어른",
  "public-audience": "학교 방송을 듣는 학생 여러분",
  "family-adult": "가족 어른",
  "peer-group": "같은 모둠 친구",
};

export const settingLabels: Readonly<Record<Setting, string>> = {
  classroom: "교실",
  playground: "운동장",
  neighborhood: "동네 길",
  "school-broadcast": "학교 방송",
  home: "집",
  "group-work": "모둠 활동 시간",
};

export const goalLabels: Readonly<Record<SpeechGoal, string>> = {
  request: "부탁하기",
  suggest: "제안하기",
  ask: "물어보기",
  announce: "알리기",
};

export const goalDescriptions: Readonly<Record<SpeechGoal, string>> = {
  request: "상대가 해 주었으면 하는 마음을 전해요.",
  suggest: "같이 해 보자고 권해요.",
  ask: "궁금한 것을 물어요.",
  announce: "여러 사람에게 꼭 필요한 말을 전해요.",
};

export const fitLabels: Readonly<Record<Fit, string>> = {
  appropriate: "이 상황에 잘 맞아요",
  "possible-but-awkward": "뜻은 통하지만, 이 상황에서는 어색해요",
  "role-mismatch": "뜻이 달라져요",
};

export const fitHelps: Readonly<Record<Fit, string>> = {
  appropriate: "관계와 장소, 말하기 목적에 어울려요.",
  "possible-but-awkward":
    "사람의 예절을 평가하는 게 아니라, 이 상황에 이 말투가 어울리는지 살펴보는 거예요.",
  "role-mismatch": "부탁이나 안내가 명령처럼 들리는 다른 뜻으로 바뀌었어요.",
};

export const missionTitles: Readonly<Record<string, string>> = {
  "honorific-teacher-01": "수업 중에 선생님께 다시 설명 부탁하기",
  "honorific-friend-02": "운동장에서 친구에게 같이 책 읽자고 제안하기",
  "honorific-neighbor-03": "동네에서 이웃 어른께 길 묻기",
  "honorific-announcement-04": "학교 방송으로 복도 이동 안내하기",
  "honorific-grandparent-05": "집에서 가족 어른께 식사 여쭤보기",
  "honorific-team-06": "모둠 활동에서 자료 정리 부탁하기",
};

export const stepLabels: Readonly<Record<string, string>> = {
  CONTEXT: "상황 살펴보기",
  GOAL: "말하기 목적",
  COMPARE: "표현 비교",
  FIT: "상황에 맞는지 살펴보기",
  REPAIR: "고쳐 보기",
  ALTERNATIVES: "다른 표현",
};
