import { setTimeout as delay } from "node:timers/promises";
import { parseArgs as readFlags } from "node:util";
import {
  GhGitHubReader,
  WatcherQueryError,
  discoverStack,
  resolveContext,
} from "./github.ts";
import {
  runQueued,
  runSimple,
  statusQueryVerdict,
  verdictFactory,
  type WatchClock,
} from "./policy.ts";
import { renderJson, renderPretty } from "./render.ts";
import type * as T from "./types.ts";
import { nonEmpty, parsePrNumber } from "./types.ts";
export interface CliOptions {
  readonly owner: string | null;
  readonly repo: string | null;
  readonly pr: T.PrNumber | null;
  readonly mode: T.WatchMode;
  readonly stackPrs: readonly T.PrNumber[];
  readonly statusOnly: boolean;
  readonly pretty: boolean;
  readonly polling: T.PollingOptions;
}
class UsageError extends Error {}
function positiveNumber(value: string): number {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed <= 0)
    throw new UsageError("must be greater than zero");
  return parsed;
}
function nonNegativeNumber(value: string): number {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < 0)
    throw new UsageError("must be zero or greater");
  return parsed;
}
function positiveInteger(value: string): number {
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed <= 0)
    throw new UsageError("must be a positive integer");
  return parsed;
}
function prNumber(value: string): T.PrNumber {
  try {
    return parsePrNumber(Number(value.replace(/^#/, "")));
  } catch {
    throw new UsageError("must be a positive integer");
  }
}
function stackPrList(value: string): T.NonEmpty<T.PrNumber> {
  const numbers = value.split(",").map((part) => prNumber(part.trim()));
  if (new Set(numbers).size !== numbers.length)
    throw new UsageError("contains a duplicate PR");
  const parsed = nonEmpty(numbers);
  if (parsed === null) throw new UsageError("cannot be empty");
  return parsed;
}
const FLAGS = {
  owner: { type: "string", value: "<owner>", help: "GitHub repository owner" },
  repo: {
    type: "string",
    value: "<repo>",
    help: "GitHub repository name, or owner/name",
  },
  pr: { type: "string", value: "<number>", help: "pull request number" },
  stack: { type: "boolean", help: "watch the connected open stack" },
  "queued-stack": {
    type: "boolean",
    help: "watch the captured stack until all PRs merge",
  },
  "stack-prs": {
    type: "string",
    value: "<n,...>",
    help: "frozen bottom-to-top queue (queued mode only)",
  },
  interval: {
    type: "string",
    value: "<seconds>",
    default: "60",
    help: "poll interval",
  },
  "sweep-interval": {
    type: "string",
    value: "<seconds>",
    default: "300",
    help: "whole-stack sweep interval",
  },
  timeout: {
    type: "string",
    value: "<seconds>",
    default: "0",
    help: "deadline; 0 disables it",
  },
  "max-query-errors": {
    type: "string",
    value: "<count>",
    default: "5",
    help: "consecutive query-error budget",
  },
  "status-only": {
    type: "boolean",
    help: "read GitHub once and print one status table; a query error exits 7 without retrying",
  },
  "allow-draft": {
    type: "boolean",
    help: "do not treat a draft as a merge gate",
  },
  pretty: { type: "boolean", help: "render human text instead of JSON" },
  help: { type: "boolean", short: "h", help: "show this help" },
} as const;
function helpText(): string {
  const lines = Object.entries(FLAGS).map(([name, flag]) => {
    const usage = `${"short" in flag ? `-${flag.short}, ` : ""}--${name}${"value" in flag ? ` ${flag.value}` : ""}`;
    const standard = "default" in flag ? ` (default: ${flag.default})` : "";
    return `  ${usage.padEnd(28)}${flag.help}${standard}`;
  });
  return `Usage: watch-pr [options]

Watch one pull request, a connected stack, or an immutable queued stack.
JSON (NDJSON while polling) is the default; --pretty renders human text.

Options:
${lines.join("\n")}
`;
}
function readRawFlags(argv: readonly string[]) {
  try {
    return readFlags({ args: [...argv], options: FLAGS }).values;
  } catch (error) {
    if (
      error instanceof Error &&
      "code" in error &&
      String(error.code).startsWith("ERR_PARSE_ARGS_")
    )
      throw new UsageError(error.message);
    throw error;
  }
}
function parseValue<Value>(
  name: "pr" | "stack-prs" | "interval" | "sweep-interval" | "timeout" | "max-query-errors",
  raw: string,
  parse: (value: string) => Value
): Value {
  try {
    return parse(raw);
  } catch (error) {
    if (!(error instanceof UsageError)) throw error;
    throw new UsageError(
      `option '--${name} ${FLAGS[name].value}' argument '${raw}' is invalid. ${error.message}`
    );
  }
}
export function parseArgs(argv: readonly string[]): CliOptions {
  const raw = readRawFlags(argv);
  const pr = raw.pr === undefined ? null : parseValue("pr", raw.pr, prNumber);
  const stackPrs =
    raw["stack-prs"] === undefined
      ? []
      : parseValue("stack-prs", raw["stack-prs"], stackPrList);
  const polling = {
    interval: parseValue("interval", raw.interval, positiveNumber),
    sweepInterval: parseValue(
      "sweep-interval",
      raw["sweep-interval"],
      positiveNumber
    ),
    timeout: parseValue("timeout", raw.timeout, nonNegativeNumber),
    maxQueryErrors: parseValue(
      "max-query-errors",
      raw["max-query-errors"],
      positiveInteger
    ),
    allowDraft: raw["allow-draft"] ?? false,
  };
  if (raw.stack && raw["queued-stack"])
    throw new UsageError(
      "option '--stack' cannot be used with option '--queued-stack'"
    );
  if (stackPrs.length > 0 && !raw["queued-stack"])
    throw new UsageError("--stack-prs requires --queued-stack");
  let owner = raw.owner ?? null;
  let repo = raw.repo ?? null;
  if (repo?.includes("/")) {
    const match = /^([^/\s]+)\/([^/\s]+)$/.exec(repo);
    if (owner !== null || match === null)
      throw new UsageError(
        "--repo takes a name, or owner/name without --owner"
      );
    owner = match[1];
    repo = match[2];
  }
  return {
    owner,
    repo,
    pr,
    mode: raw["queued-stack"]
      ? "queued-stack"
      : raw.stack
        ? "stack"
        : "single",
    stackPrs,
    statusOnly: raw["status-only"] ?? false,
    pretty: raw.pretty ?? false,
    polling,
  };
}
export interface CliRuntime {
  readonly reader: T.GitHubReader;
  readonly clock: WatchClock;
  readonly stdout: (value: string) => void;
  readonly stderr: (value: string) => void;
}
function realRuntime(): CliRuntime {
  return {
    reader: new GhGitHubReader(),
    clock: {
      now: () => performance.now() / 1_000,
      observedAt: () => new Date().toISOString(),
      sleep: async (seconds) => {
        await delay(seconds * 1_000);
      },
    },
    stdout: (value) => process.stdout.write(value),
    stderr: (value) => process.stderr.write(value),
  };
}
export async function main(
  argv: readonly string[],
  runtime: CliRuntime = realRuntime()
): Promise<number> {
  if (argv.includes("--help") || argv.includes("-h")) {
    runtime.stdout(helpText());
    return 0;
  }
  let options: CliOptions;
  try {
    options = parseArgs(argv);
  } catch (error) {
    if (!(error instanceof UsageError)) throw error;
    runtime.stderr(`error: ${error.message}\n`);
    return 64;
  }
  const render = options.pretty ? renderPretty : renderJson;
  const emit = (verdict: T.ProgressVerdict): void =>
    runtime.stdout(render(verdict));
  let contexts: T.NonEmpty<T.PrContext>;
  try {
    const seed = await resolveContext({
      reader: runtime.reader,
      owner: options.owner,
      repo: options.repo,
      pr: options.pr ?? options.stackPrs[0] ?? null,
    });
    contexts =
      nonEmpty(options.stackPrs.map((number) => ({ ...seed, number }))) ??
      (options.mode === "single"
        ? [seed]
        : await discoverStack(runtime.reader, seed));
  } catch (error) {
    if (!(error instanceof WatcherQueryError)) throw error;
    const verdict = statusQueryVerdict(
      verdictFactory(runtime.clock, options.mode),
      1,
      error.failure
    );
    runtime.stdout(render(verdict));
    return verdict.exitCode;
  }
  const dependencies = { reader: runtime.reader, clock: runtime.clock, emit };
  const verdict =
    options.mode === "queued-stack" && !options.statusOnly
      ? await runQueued({ dependencies, contexts, options: options.polling })
      : await runSimple({
          dependencies,
          contexts,
          mode: options.mode,
          statusOnly: options.statusOnly,
          options: options.polling,
        });
  runtime.stdout(render(verdict));
  return verdict.exitCode;
}
