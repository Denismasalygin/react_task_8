import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: ".",
  testMatch: "**/e2e/*.spec.ts",
  fullyParallel: false,
  workers: 1,
  reporter: "list",

  use: {
    baseURL: "http://localhost:3000",
    ...devices["Desktop Chrome"],
    headless: true,
    launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH },
    trace: "on-first-retry",
  },

  webServer: [
    {
      command: "npm run build && npm run start",
      env: { NEXT_PUBLIC_API_URL: "http://localhost:3001/api" },
      url: "http://localhost:3000",
      reuseExistingServer: false,
      timeout: 120_000,
    },
    {
      command: "node e2e/backend.mjs",
      gracefulShutdown: { signal: "SIGTERM", timeout: 5000 },
      url: "http://localhost:3001/api/health",
      reuseExistingServer: false,
      timeout: 120_000,
    },
  ],
});
