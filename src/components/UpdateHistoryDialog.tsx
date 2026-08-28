import { updateHistory } from "../update/updateHistory";
import { ModalDialog } from "./ModalDialog";

export function UpdateHistoryDialog({ onClose }: { readonly onClose: () => void }) {
  return (
    <ModalDialog title="업데이트 내역" onClose={onClose}>
      <p>이 학습 활동이 바뀐 기록이에요.</p>
      <ul className="update-history">
        {updateHistory.map((entry) => (
          <li key={`${entry.date}-${entry.description}`}>
            <strong>{entry.date}</strong> — {entry.description}
          </li>
        ))}
      </ul>
    </ModalDialog>
  );
}
