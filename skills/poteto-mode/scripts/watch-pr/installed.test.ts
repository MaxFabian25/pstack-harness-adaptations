import { expect, it } from "bun:test";
import { spawnSync } from "node:child_process";
import {
  chmodSync,
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join } from "node:path";

const scripts = dirname(import.meta.dir);

function contents(folder: string): Record<string, string | null> {
  return Object.fromEntries(
    readdirSync(folder, { recursive: true, withFileTypes: true })
      .map((entry) => [entry, join(entry.parentPath, entry.name)] as const)
      .map(([entry, path]) => [
        path,
        entry.isFile() ? readFileSync(path, "base64") : null,
      ])
  );
}

it.each(["writable", "read-only"])(
  "runs offline from a %s plugin folder without packages, and leaves it as it was",
  (access) => {
    const root = mkdtempSync(join(tmpdir(), "watch-pr-installed-"));
    const installed = join(root, "scripts");
    const bin = join(root, "bin");
    const home = join(root, "home");
    const folders = [installed, join(installed, "watch-pr")];
    try {
      cpSync(scripts, installed, {
        recursive: true,
        filter: (path) => basename(path) !== "node_modules",
      });
      for (const folder of [bin, home]) mkdirSync(folder);
      const gh = join(bin, "gh");
      writeFileSync(gh, "#!/bin/sh\necho offline >&2\nexit 1\n");
      chmodSync(gh, 0o755);
      if (access === "read-only")
        for (const folder of folders) chmodSync(folder, 0o555);

      const before = contents(installed);
      const result = spawnSync(
        process.execPath,
        [
          "--no-env-file",
          join(installed, "watch-pr", "watch-pr"),
          ...["--repo", "acme/widgets", "--pr", "1", "--status-only"],
        ],
        {
          encoding: "utf8",
          cwd: home,
          env: {
            HOME: home,
            PATH: `${bin}:/usr/bin:/bin`,
            BUN_CONFIG_REGISTRY: "http://127.0.0.1:9",
          },
        }
      );

      expect(contents(installed)).toEqual(before);
      expect(result.stderr).toBe("");
      expect(result.status).toBe(7);
      expect(JSON.parse(result.stdout)).toMatchObject({
        kind: "BLOCKER",
        blocker: { failure: { detail: "offline" } },
      });
    } finally {
      for (const folder of folders) chmodSync(folder, 0o755);
      rmSync(root, { recursive: true, force: true });
    }
  }
);
