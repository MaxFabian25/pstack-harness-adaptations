---
name: how
description: "Use for \"how does X work\", code walkthroughs before changing something, and placement / ownership / layering questions (\"where should this live\", \"which package owns this\", \"is this the right layer\"). Explains subsystem architecture, runtime flow, onboarding mental models. Use why for motivation."
disable-model-invocation: true
---

# How

Explore the codebase to answer "how does X work?" questions.

If the scope is ambiguous, state your interpretation and explore. The user can redirect.

For a subsystem that spans many files, spawn one subagent that explores and explains in one pass, on the read-only agent row for an agent that explains in [harnesses.md](../poteto-mode/references/harnesses.md) (Subagents). Give it the user's question, and check its evidence against the code. Trace a small one yourself.

Trace one concrete example, read-only. Start at the entry point, follow the value through the relevant calls and show the result the user sees. For an ownership question, show which layer decides, which one calls it and where a change belongs.

Answer in your own words at the reader's level. Link the code that settles the question. Distinguish what you observed running from what you inferred by reading. For design rationale, use [why](../why/SKILL.md).
