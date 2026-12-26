import { afterAll, beforeAll, expect, it } from "bun:test";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";

const root = realpathSync(mkdtempSync(join(tmpdir(), "worktree-audit-")));
const repo = join(root, "repo");
const bin = join(root, "bin");
const home = join(root, "home");
const env = {
  HOME: home,
  PATH: `${bin}:${process.env.PATH}`,
  GIT_CONFIG_GLOBAL: "/dev/null",
  GIT_CONFIG_NOSYSTEM: "1",
  GIT_AUTHOR_NAME: "t",
  GIT_AUTHOR_EMAIL: "t@example.com",
  GIT_COMMITTER_NAME: "t",
  GIT_COMMITTER_EMAIL: "t@example.com",
};

function run(cwd: string, command: string, ...args: string[]): string {
  const result = spawnSync(command, args, { cwd, env, encoding: "utf8" });
  if (result.status !== 0) throw new Error(`${command} ${args.join(" ")}: ${result.stderr}`);
  return result.stdout.trim();
}

function commit(cwd: string): string {
  run(cwd, "git", "commit", "--quiet", "--allow-empty", "--message", "work");
  return run(cwd, "git", "rev-parse", "HEAD");
}

function worktree(name: string): string {
  const path = join(root, name);
  run(repo, "git", "worktree", "add", "--quiet", "-b", name, path);
  return path;
}

let buckets: Record<string, string>;

beforeAll(() => {
  for (const folder of [repo, bin, home]) mkdirSync(folder);
  run(root, "git", "init", "--quiet", "--bare", "origin.git");
  run(repo, "git", "init", "--quiet", "--initial-branch", "main");
  commit(repo);
  run(repo, "git", "remote", "add", "origin", join(root, "origin.git"));
  run(repo, "git", "push", "--quiet", "origin", "main");

  const prs: { number: number; state: string; headRefName: string; headRefOid: string }[] = [];
  const pr = (headRefName: string, state: string, headRefOid: string) =>
    prs.push({ number: prs.length + 1, state, headRefName, headRefOid });

  worktree("on-base");
  pr("squash-merged", "MERGED", commit(worktree("squash-merged")));
  const later = worktree("commit-after-merge");
  pr("commit-after-merge", "MERGED", commit(later));
  commit(later);
  const closed = worktree("closed-with-unpushed-commit");
  pr("closed-with-unpushed-commit", "CLOSED", run(closed, "git", "rev-parse", "HEAD"));
  commit(closed);
  const pushed = worktree("pushed-after-merge");
  pr("pushed-after-merge", "MERGED", commit(pushed));
  commit(pushed);
  run(pushed, "git", "push", "--quiet", "origin", "pushed-after-merge");
  const ahead = worktree("ahead-of-origin");
  pr("ahead-of-origin", "MERGED", commit(ahead));
  run(ahead, "git", "push", "--quiet", "origin", "ahead-of-origin");
  commit(ahead);
  const behind = worktree("behind-origin");
  pr("behind-origin", "MERGED", run(behind, "git", "rev-parse", "HEAD"));
  commit(behind);
  commit(behind);
  run(behind, "git", "push", "--quiet", "origin", "behind-origin");
  run(behind, "git", "reset", "--quiet", "--hard", "HEAD^");
  const deleted = worktree("deleted-on-origin");
  pr("deleted-on-origin", "MERGED", commit(deleted));
  commit(deleted);
  run(deleted, "git", "push", "--quiet", "origin", "deleted-on-origin");
  run(join(root, "origin.git"), "git", "update-ref", "-d", "refs/heads/deleted-on-origin");
  pr("open", "OPEN", commit(worktree("open")));
  commit(worktree("no-pr"));

  writeFileSync(join(bin, "gh"), `#!/bin/sh\ncat <<'JSON'\n${JSON.stringify(prs)}\nJSON\n`, { mode: 0o755 });
  writeFileSync(join(bin, "origin"), "#!/bin/sh\nexit 1\n", { mode: 0o755 });
  const table = run(repo, "bash", join(import.meta.dirname, "worktree-audit.sh"), "-b", "origin/main");
  buckets = Object.fromEntries(
    table
      .split("\n")
      .slice(2)
      .map((line) => line.split("\t"))
      .map((cells) => [basename(cells[8]), cells[7]])
  );
}, 60_000);

afterAll(() => rmSync(root, { recursive: true, force: true }));

it("calls a worktree safe only when its commits survive without it", () => {
  expect(buckets).toEqual({
    "on-base": "safe",
    "squash-merged": "safe",
    "pushed-after-merge": "safe",
    "behind-origin": "safe",
    "ahead-of-origin": "review",
    "deleted-on-origin": "review",
    "commit-after-merge": "review",
    "closed-with-unpushed-commit": "review",
    open: "hold-open-pr",
    "no-pr": "review",
  });
});
