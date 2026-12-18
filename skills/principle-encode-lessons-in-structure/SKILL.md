---
name: principle-encode-lessons-in-structure
description: "Apply when you catch yourself writing the same instruction a second time, or notice a recurring correction. Encode the rule as a lint, metadata flag, runtime check, or script instead of more text."
disable-model-invocation: true
---

# Encode Lessons in Structure

If the lesson needs judgment and cannot be encoded, make the instruction more prominent and add an example of the failure mode.

**Corollary:** If the fix is structural, only use the structural fix. The instruction is the symptom.

Put the structure where the next session meets it: the design itself, a type, a lint whose error names the fix, a test in CI or a skill's script. A hook reminds. It refuses a call only when no later check could undo the damage, such as a sent message or a leaked password.

Before a check blocks anything, run it on past work that was fine. If it stops any of that work, narrow it or drop it.

A check left in a scratch or task folder is a note.
