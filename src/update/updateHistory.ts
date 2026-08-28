// 업데이트 내역 — 최신 날짜가 앞에 온다. 실제 수정 때마다 앞에 추가한다.
export interface UpdateHistoryEntry {
  readonly date: string;
  readonly description: string;
}

export const updateHistory: readonly UpdateHistoryEntry[] = [
  {
    date: "2026-08-28",
    description:
      "첫 구현: 6개 미션 학습 화면, 순수 판정, 결과 기록, 접근성·개인정보 검사를 만들었어요.",
  },
  { date: "2026-08-28", description: "구현 계획 확정" },
];
