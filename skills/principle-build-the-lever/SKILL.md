---
name: principle-build-the-lever
description: "Apply to any non-trivial work, such as edits, migrations, analyses and checks: build the tool that does it or proves it, such as a codemod, script, generator or a skill your subagents follow, so a reviewer can rerun it. Before pasting a shell loop, snippet or check again, or deferring, dropping or shrinking work that's slow or risky by hand, find a repo tool or build one."
disable-model-invocation: true
---

# Build the Lever

When the work isn't trivial, build the tool that does it (a codemod, script, generator, or rerunnable check) instead of doing it by hand. The bar is triviality, not repetition. Skip the tool only for a couple of obvious edits.

- Do the first unit by hand, then build the tool and prove it by rerunning it on that unit. Make it safe to rerun. Safe means a rerun keeps a legitimate edit to its input, not only that a replay on unchanged input gives identical bytes. Write down which file owns each field, edit one such field, rerun, and diff.
- A deterministic tool beats fan-out. When you do fan out, write the recipe, the verification contract, and the fences as one skill the delegates read and cannot edit.
- Applying this produces a file. No script, codemod, generator, or delegate skill in the diff means you didn't apply it. Commit it when the work outlives the session.
- Build the smallest script that does or proves the job, never a framework.
