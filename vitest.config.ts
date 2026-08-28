/// <reference types="vitest/config" />
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

// tests/release는 빌드 산출물을 검사하므로 npm run test:release에서만 실행한다.
const releaseScope = process.env.VITEST_SCOPE === "release";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: ["src/test/setup.ts"],
    include: releaseScope
      ? ["tests/release/**/*.test.{ts,tsx}"]
      : ["src/**/*.test.{ts,tsx}", "tests/**/*.test.{ts,tsx}"],
    exclude: releaseScope
      ? ["**/node_modules/**"]
      : ["tests/release/**", "e2e/**", "**/node_modules/**", "dist/**"],
  },
});
