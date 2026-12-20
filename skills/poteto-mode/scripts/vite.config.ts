import { defineConfig } from "vite-plus";
import { ForksPoolWorker } from "vite-plus/test/node";

const callerMode = process.env["BUN_TEST_CALLER_MODE"];
const options = process.env["BUN_TEST_OPTIONS"];
const files = /(?:^|\s)["']?--(?:no-)?env-file(?:=|["']?(?:\s|$))/.test(options ?? "")
  ? []
  : ["--env-file=.env", "--env-file=.env.test", "--env-file=.env.test.local"];

export default defineConfig({
  envDir: false,
  ...(callerMode === undefined ? {} : { envPrefix: [] }),
  oxc: { include: /\.([cm]?ts|[jt]sx)$/ },
  test: {
    ...(callerMode === undefined
      ? {}
      : {
          // test.env would overwrite changes made by Bun preloads.
          pool: {
            name: "bun",
            createPoolWorker(worker) {
              const env = { ...worker.env };
              env["NODE_ENV"] = callerMode;
              if (options === undefined) delete env["BUN_OPTIONS"];
              else env["BUN_OPTIONS"] = options;
              delete env["BUN_TEST_OPTIONS"];
              delete env["BUN_TEST_CALLER_MODE"];
              const execArgv = [`--cwd=${worker.project.config.root}`, ...worker.execArgv];
              return new ForksPoolWorker({ ...worker, env, execArgv });
            },
          },
          execArgv: files,
        }),
    include: ["**/*[._]{[Tt][Ee][Ss][Tt],[Ss][Pp][Ee][Cc]}.{[jtJT][sS]?([xX]),[cmCM][jtJT][sS]}"],
    exclude: ["**/node_modules/**", "**/.*/**"],
  },
});
