---
name: architect
description: "Sketch types, signatures, and module structure before code, then stay in the loop while implementation fills in. Use for /architect, 'architect this', 'design this', or non-trivial work where jumping to code would lock in the wrong shape."
disable-model-invocation: true
---

# Architect

For a mechanical edit such as renaming a private parameter, follow the existing design and stop here. When the change affects ownership, a shared interface or a module boundary, trace the callers first.

Start from a few real calls with real data, one of which fails or times out. Sketch two designs yourself before writing code, and write these calls against both. Show the types, signatures and module boundaries that differ. Give each independent choice one named argument instead of a function for each combination, and let a single owner set its whole value at once (**principle-make-operations-idempotent**). Pick the one where each piece of state has one owner, each task has one way to do it and callers need to know least. Revisit that choice if implementation forces repeated workarounds.

For a large or contested design, run the [arena](../arena/SKILL.md) skill instead of sketching alone.
