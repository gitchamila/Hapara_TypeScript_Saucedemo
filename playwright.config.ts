import { defineConfig } from "@playwright/test";
import { config } from "./src/config/env";

export default defineConfig({
  use: {
    baseURL: config.BASE_URL,
    headless: config.HEADLESS,
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
  retries: 1,
  timeout: 30_000,
  projects: [
    {
      name: "chromium",
      use: { browserName: "chromium" },
    },
  ],
});
