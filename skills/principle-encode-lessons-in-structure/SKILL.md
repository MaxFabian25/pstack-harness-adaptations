---
name: principle-encode-lessons-in-structure
description: "Apply when you catch yourself writing the same instruction a second time, or notice a recurring correction. Encode the rule as a lint, metadata flag, runtime check, or script instead of more text."
disable-model-invocation: true
---

# Encode Lessons in Structure

If the lesson needs judgment and cannot be encoded, make the instruction more prominent and add an example of the failure mode.

**Corollary:** If the fix is structural, only use the structural fix. The instruction is the symptom.

Put the structure where the next session meets it: the design itself, a type, a lint whose error names the fix, a test, a Git pre-commit hook, CI, the tool itself or a skill's script. Leave agent hooks out of that list. They judge a call by its wording, so they stop legitimate work and fill the context with reminders. The one use for an agent hook is to stop damage that can't be undone, such as a leaked password or an unapproved message, until the tool itself prevents it.

The lesson behind an agent hook is often right. Before you delete the hook, move its lesson to one of those places, or say why the lesson can go.

Before a check blocks anything, run it on past work that was fine. If it stops any of that work, narrow it or drop it. A check that misses a few real cases is still worth having. A guard against damage that can't be undone is the exception. Narrow it only as far as it still catches every real case, and keep it even if it then stops some good work.

A check left in a scratch or task folder is a note.
