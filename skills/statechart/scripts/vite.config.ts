import { defineConfig } from "vite-plus";

export default defineConfig({
  envDir: false,
  test: {
    include: ["test/*.test.ts"],
    execArgv: ["--disable-warning=ExperimentalWarning"],
    testTimeout: 0,
    hookTimeout: 0,
    maxConcurrency: 4,
  },
});
