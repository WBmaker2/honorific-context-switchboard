import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// 개발 서버는 루트 경로, 프로덕션 빌드와 preview는 GitHub Pages 하위 경로를 사용한다.
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: mode === "production" ? "/honorific-context-switchboard/" : "/",
}));
