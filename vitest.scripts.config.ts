import { defineConfig } from "vitest/config";

// The tests of the repository's own scripts. Each package has its own config.
export default defineConfig({ test: { include: ["scripts/**/*.test.ts"] } });
