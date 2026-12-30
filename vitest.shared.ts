import { defineConfig } from "vitest/config";

// Tests read the source of workspace packages, so they do not need a build first.
const conditions = ["@shipitfast/source"];

export default defineConfig({
  resolve: { conditions },
  ssr: { resolve: { conditions } },
  test: { include: ["test/**/*.test.{ts,tsx}"] },
});
