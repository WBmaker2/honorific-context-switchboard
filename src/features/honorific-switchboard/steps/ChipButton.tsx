import type { ReactNode } from "react";

interface ChipButtonProps {
  readonly selected: boolean;
  readonly onClick: () => void;
  readonly children: ReactNode;
}

/** 선택 상태를 체크·굵기·테두리·선택됨 배지·aria-pressed로 함께 표시한다(계획 §10). */
export function ChipButton({ selected, onClick, children }: ChipButtonProps) {
  return (
    <button
      type="button"
      className={selected ? "chip chip--selected" : "chip"}
      aria-pressed={selected}
      onClick={onClick}
    >
      {selected && (
        <span className="chip__check" aria-hidden="true">
          ✓
        </span>
      )}
      {children}
      {selected && (
        <span className="chip__badge" aria-hidden="true">
          선택됨
        </span>
      )}
    </button>
  );
}
