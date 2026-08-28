// 업데이트 내역 — 최신 날짜가 앞에 온다. 실제 수정 때마다 앞에 추가한다.
export interface UpdateHistoryEntry {
  readonly date: string;
  readonly description: string;
}

export const updateHistory: readonly UpdateHistoryEntry[] = [
  { date: "2026-08-28", description: "구현 계획 확정" },
];
