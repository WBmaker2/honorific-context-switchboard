import { useState } from "react";
import { UpdateHistoryDialog } from "./UpdateHistoryDialog";

export function UpdateHistoryButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className="header-button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        업데이트 내역
      </button>
      {open && <UpdateHistoryDialog onClose={() => setOpen(false)} />}
    </>
  );
}
