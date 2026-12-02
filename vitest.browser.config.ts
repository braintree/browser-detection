import { defineConfig } from "vitest/config";
import { playwright } from "@vitest/browser-playwright";

export default defineConfig({
  test: {
    include: ["src/__tests__/integration/**/*.spec.ts"],
    browser: {
      enabled: true,
      headless: true,
      provider: playwright(),
      instances: [
        { browser: "chromium" },
        { browser: "firefox" },
        // Safari only exists on macOS
        ...(process.platform === "darwin"
          ? [{ browser: "webkit" as const }]
          : []),
      ],
    },
  },
});
