import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Only the repository's own tests: worktrees under .claude/ hold copies
    // of the tests that would otherwise run against this checkout too.
    include: ["tests/**/*.test.ts"],
  },
});
