import { spawn } from "bun";

// Defer Bun's file loading and preloads to the test workers.
const mode = process.env["NODE_ENV"] ?? "test";
const tests = spawn(
  [
    process.execPath,
    "--bun",
    "vp",
    "test",
    "run",
    "--root",
    process.cwd(),
    "--config",
    `${import.meta.dir}/vite.config.ts`,
    ...Bun.argv.slice(2),
  ],
  {
    cwd: import.meta.dir,
    env: {
      ...process.env,
      BUN_TEST_CALLER_MODE: mode,
      BUN_TEST_OPTIONS: process.env["BUN_TEST_OPTIONS"] || process.env["BUN_OPTIONS"],
      BUN_OPTIONS: "--no-env-file",
      NODE_ENV: mode,
    },
    stdio: ["inherit", "inherit", "inherit"],
  },
);
process.exitCode = await tests.exited;
