/** OS의 prefers-reduced-motion 설정을 안전하게 읽는다(jsdom 호환). */
export function prefersReducedMotion(): boolean {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}
