const { defineConfig, devices } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  reporter: "list",
  use: {
    ...devices["Desktop Chrome"],
    baseURL: "http://127.0.0.1:4179",
    headless: true,
    launchOptions: { slowMo: 250 }
  },
  webServer: {
    command: "node tests/serve.mjs",
    url: "http://127.0.0.1:4179",
    reuseExistingServer: false,
    timeout: 10_000
  }
});
