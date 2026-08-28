import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly variant?: "primary" | "secondary" | "ghost";
  /** 계획 §10: gi-pulse는 필수 다음 행동 두 개에만 사용한다. */
  readonly essential?: boolean;
  readonly children: ReactNode;
}

export function ActionButton({
  variant = "secondary",
  essential = false,
  className,
  children,
  ...rest
}: ActionButtonProps) {
  const classes = [
    "action-button",
    `action-button--${variant}`,
    essential ? "gi-pulse" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}
