import { defineConfig, devices } from "@playwright/test";

const PORT = 4418;

/**
 * Browser tests of the built site (web/out): run `npm run build` first.
 * WebKit is the engine of Safari, not Safari itself, and the phones are emulated (screen, touch and user agent).
 */
export default defineConfig({
  testDir: "./e2e",
  outputDir: "./test-results",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  workers: process.env.CI ? 2 : 6,
  reporter: [["list"], ["html", { open: "never" }]],
  use: { baseURL: `http://127.0.0.1:${PORT}`, screenshot: "only-on-failure" },
  webServer: { command: `node e2e/serve.mjs ${PORT}`, url: `http://127.0.0.1:${PORT}/en/`, reuseExistingServer: false },
  projects: [
    { name: "chromium", use: devices["Desktop Chrome"] },
    { name: "firefox", testIgnore: /a11y/, use: devices["Desktop Firefox"] },
    { name: "webkit", testIgnore: /a11y/, use: devices["Desktop Safari"] },
    { name: "iphone", testIgnore: /a11y/, use: devices["iPhone 15"] },
    { name: "android", testIgnore: /a11y/, use: devices["Pixel 7"] },
  ],
});
