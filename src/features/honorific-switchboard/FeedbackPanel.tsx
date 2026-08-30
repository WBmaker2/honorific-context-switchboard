import { evidenceCatalog } from "../../content/evidenceCatalog";

interface FeedbackPanelProps {
  readonly tone: "good" | "think";
  readonly title: string;
  readonly evidenceKeys?: readonly string[];
  readonly messages?: readonly string[];
}

/** 근거 문구(role=status) — 컴포넌트는 문구 목록의 텍스트만 렌더링한다. */
export function FeedbackPanel({
  tone,
  title,
  evidenceKeys = [],
  messages = [],
}: FeedbackPanelProps) {
  const texts = [
    ...evidenceKeys
      .map((key) => evidenceCatalog[key])
      .filter((text): text is string => Boolean(text)),
    ...messages,
  ];
  return (
    <div className={`feedback feedback--${tone}`} role="status">
      <p className="feedback__title">
        <span className="feedback__icon" aria-hidden="true">
          {tone === "good" ? "✓" : "?"}
        </span>
        {title}
      </p>
      <ul className="feedback__list">
        {texts.map((text, index) => (
          <li key={`${index}-${text}`}>{text}</li>
        ))}
      </ul>
    </div>
  );
}
