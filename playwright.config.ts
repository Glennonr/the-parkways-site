import { defineConfig, devices } from "@playwright/test";

const origin = "http://127.0.0.1:4371";
const browserExecutable = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;

export default defineConfig({
  testDir: "./tests/browser",
  use: {
    ...devices["Desktop Chrome"],
    baseURL: origin,
    launchOptions: browserExecutable ? { executablePath: browserExecutable } : {},
    serviceWorkers: "block",
  },
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1 --port 4371",
    url: origin,
    env: {
      BOOKING_MAIL_ENABLED: "false",
      EMAIL_USER: "",
      EMAIL_PASS: "",
      UPSTASH_REDIS_REST_URL: "",
      UPSTASH_REDIS_REST_TOKEN: "",
    },
    reuseExistingServer: false,
  },
});
