import { $ } from "bun";

const suites = [
  {
    name: "Poteto",
    paths: /^skills\/poteto-mode\/scripts\//u,
    run: () => $`bun run test && node --test claude-seat-check.test.mjs`.cwd("skills/poteto-mode/scripts"),
  },
  {
    name: "Statechart",
    paths: /^skills\/statechart\/(?:scripts\/|references\/render\.md$)/u,
    run: () => $`npm ci && npm test`.cwd("skills/statechart/scripts"),
  },
];

export function selectSuites(paths: readonly string[]) {
  if (paths.length === 0) return suites;
  const selected = new Set<(typeof suites)[number]>();
  for (const path of paths) {
    const suite = suites.find((item) => item.paths.test(path));
    if (suite) selected.add(suite);
    else if (/^(?:README|docs\/.+|skills\/[^/]+\/(?!scripts\/).+)\.md$/u.test(path)) continue;
    else return suites;
  }
  return [...selected];
}

async function changedFiles(base: string | undefined) {
  if (!base || !/^[0-9a-f]{40}$/u.test(base)) return [];
  const diff = await $`git diff --name-only --no-renames -z ${base} HEAD --`.quiet().nothrow();
  return diff.exitCode === 0 ? diff.text().split("\0").filter(Boolean) : [];
}

if (import.meta.main) {
  for (const suite of selectSuites(await changedFiles(Bun.argv[2]))) {
    process.stdout.write(`Running ${suite.name}\n`);
    const result = await suite.run().nothrow();
    if (result.exitCode !== 0) process.exitCode = 1;
  }
}
