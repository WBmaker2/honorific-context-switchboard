// 업데이트 내역 — 최신 날짜가 앞에 온다. 실제 수정 때마다 앞에 추가한다.
export interface UpdateHistoryEntry {
  readonly date: string;
  readonly description: string;
}

export const updateHistory: readonly UpdateHistoryEntry[] = [
  {
    date: "2026-08-31",
    description:
      "학습자용 문구를 더 쉽게 다듬고, 오답 뒤 다시 고르는 안내·최종 리포트의 다음 행동·320px 화면 흐름을 개선했어요.",
  },
  {
    date: "2026-08-30",
    description:
      "첫 화면과 학습 화면을 다시 구성해 목표·진행·선택·피드백·다음 행동이 더 잘 보이게 했어요.",
  },
  {
    date: "2026-08-29",
    description:
      "교과 검수 승인을 반영했어요. 여섯 미션의 검수 상태가 approved가 되었어요.",
  },
  {
    date: "2026-08-28",
    description:
      "첫 구현: 6개 미션 학습 화면, 순수 판정, 결과 기록, 접근성·개인정보 검사를 만들었어요.",
  },
  { date: "2026-08-28", description: "구현 계획 확정" },
];
