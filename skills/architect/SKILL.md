---
name: architect
description: "Sketch types, signatures, and module structure before code, then stay in the loop while implementation fills in. Use for /architect, 'architect this', 'design this', or non-trivial work where jumping to code would lock in the wrong shape."
disable-model-invocation: true
---

# Architect

For a mechanical edit such as renaming a private parameter, follow the existing design and stop here. When the change affects ownership, a shared interface or a module boundary, trace the callers first.

Sketch two designs yourself before writing code. Show the types, signatures and module boundaries that differ. Pick the one where each piece of state has one owner, each task has one way to do it and callers need to know least. Revisit that choice if implementation forces repeated workarounds.

Use [arena](../arena/SKILL.md) only when the user or a governing workflow explicitly calls for competing implementations. For a disputed design, test the assumption that would change the choice.
