import { expect, test } from "bun:test";
import { selectSuites } from "./ci";

const suites = (...paths: string[]) => selectSuites(paths).map((suite) => suite.name);

test("skill instructions and guide changes need only the quick checks", () => {
  expect(suites("README.md", "docs/guide/07-overnight.md", "skills/poteto-mode/playbooks/session-pickup.md")).toEqual([]);
});

test("Poteto scripts, tests and their lock affect Poteto alone", () => {
  for (const file of ["watch-pr/cli.ts", "claude-seat-check.test.mjs", "bun.lock"]) {
    expect(suites("README.md", "skills/poteto-mode/scripts/" + file)).toEqual(["Poteto"]);
  }
});

test("the render guide supplies the CSS for the Statechart tests", () => {
  expect(suites("skills/statechart/references/render.md")).toEqual(["Statechart"]);
  expect(suites("skills/poteto-mode/scripts/watch-pr/cli.ts", "skills/statechart/references/render.md")).toEqual([
    "Poteto",
    "Statechart",
  ]);
});

test("Statechart includes its Markdown fixtures and dependencies", () => {
  for (const file of ["worker.ts", "test/corpus/Counter/report.md", "package-lock.json"]) {
    expect(suites("skills/statechart/scripts/" + file)).toEqual(["Statechart"]);
  }
});

test("missing comparisons, mixed changes and unknown paths run both suites", () => {
  const all = ["Poteto", "Statechart"];
  expect(suites()).toEqual(all);
  for (const path of ["skills/statechart/scripts/test/cli.test.ts", "new/tool", "package.json", ".github/workflows/ci.yml"]) {
    expect(suites("skills/poteto-mode/scripts/watch-pr/cli.ts", path)).toEqual(all);
  }
});
