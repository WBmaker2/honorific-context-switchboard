import { useEffect, useState } from "react";

function prefersReducedMotion(): boolean {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}

/** OS 설정이 없어도 축소 모션을 고를 수 있게 하는 화면 내 스위치. */
export function AccessibilityToolbar() {
  const [reduceMotion, setReduceMotion] = useState(prefersReducedMotion);

  useEffect(() => {
    document.documentElement.classList.toggle("force-reduced-motion", reduceMotion);
    return () => {
      document.documentElement.classList.remove("force-reduced-motion");
    };
  }, [reduceMotion]);

  return (
    <label className="toolbar-motion">
      <input
        type="checkbox"
        checked={reduceMotion}
        onChange={(event) => setReduceMotion(event.target.checked)}
      />
      움직임 줄이기
    </label>
  );
}
