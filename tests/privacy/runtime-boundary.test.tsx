import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "../../src/app/App";
import { completeAllMissions } from "../../src/test/learnerFlow";

// 런타임 경계: 외부 요청(네트워크)과 브라우저 저장 사용은 0건이어야 한다(계획 §11).
const boundaryCalls: string[] = [];

beforeEach(() => {
  boundaryCalls.length = 0;

  const record = (name: string) => () => {
    boundaryCalls.push(name);
  };

  vi.stubGlobal("fetch", record("fetch"));
  vi.stubGlobal(
    "XMLHttpRequest",
    class {
      open = record("XMLHttpRequest.open");
      send = record("XMLHttpRequest.send");
    },
  );
  vi.stubGlobal(
    "WebSocket",
    class {
      constructor() {
        record("WebSocket")();
      }
      send = record("WebSocket.send");
    },
  );
  vi.stubGlobal(
    "EventSource",
    class {
      constructor() {
        record("EventSource")();
      }
    },
  );
  vi.stubGlobal("sendBeacon", record("navigator.sendBeacon"));

  for (const method of ["setItem", "getItem", "removeItem", "clear", "key"] as const) {
    vi.spyOn(Storage.prototype, method).mockImplementation(((name: string) => {
      boundaryCalls.push(`Storage.${name}`);
      return null;
    }) as never);
  }

  Object.defineProperty(document, "cookie", {
    configurable: true,
    get() {
      boundaryCalls.push("document.cookie");
      return "";
    },
    set() {
      boundaryCalls.push("document.cookie");
    },
  });

  vi.stubGlobal("indexedDB", {
    open: record("indexedDB.open"),
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("개인정보·네트워크 런타임 경계", () => {
  it(
    "전체 학습 흐름(6개 미션)에서 외부 요청과 저장이 0건이다",
    async () => {
      const user = userEvent.setup();
      render(<App />);

      await completeAllMissions(user);

      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
        "나의 대화 기록",
      );
      expect(boundaryCalls).toEqual([]);
    },
    60_000,
  );
});
