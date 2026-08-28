import { defineConfig, devices } from "@playwright/test";

const PAGES_BASE = "/honorific-context-switchboard/";

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: `http://localhost:4173${PAGES_BASE}`,
    trace: "on-first-retry",
  },
  projects: [
    { name: "desktop-chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile-chromium", use: { ...devices["Pixel 5"] } },
    {
      name: "reduced-motion",
      use: { ...devices["Desktop Chrome"], reducedMotion: "reduce" },
    },
  ],
  webServer: {
    command: "npm run preview -- --port 4173 --strictPort",
    url: `http://localhost:4173${PAGES_BASE}`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
