import { release } from "node:os";
import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:4173";
// O Playwright não distribui o Chromium Headless Shell para macOS 12.
const macOSMonterey = process.platform === "darwin" && release().startsWith("21.");

export default defineConfig({
  testDir: "./tests/e2e",
  forbidOnly: Boolean(process.env.CI),
  use: {
    baseURL,
    browserName: "chromium",
    channel: macOSMonterey ? "chrome" : undefined,
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "desktop", use: { viewport: { width: 1350, height: 900 } } },
    { name: "celular", use: { viewport: { width: 390, height: 844 } } },
  ],
  webServer: {
    command: "npm run preview",
    url: baseURL,
    reuseExistingServer: false,
  },
});
