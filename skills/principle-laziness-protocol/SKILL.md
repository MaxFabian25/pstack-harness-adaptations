---
name: principle-laziness-protocol
description: "Apply when refactoring, evaluating diff size, or tempted to add abstractions, layers, or signal threading. Deliver the full lasting outcome with the simplest mechanism, favoring deletion and the fewest moving parts."
disable-model-invocation: true
---

# Laziness Protocol

Simplicity governs the mechanism. It never shrinks the outcome's ambition or scope.

- **Deliver the full outcome.** Build the complete, lasting fix for the root cause. Keep the full requested scope instead of cutting it down into a band-aid or half-measure. Report every gap you leave, and when done means matching a reference, such as a template or spec, treat any remaining difference as the defect.
- **Simplify the mechanism.** Reach that outcome with the fewest moving parts and the simplest diff. Favor deletion over additions, and cut speculative wrappers, layers, flags, and boilerplate that nothing requires.
- **Consolidate decisions.** Put each choice behind one source of truth and pass the result as a simple flag instead of repeating the same logic in several places.
