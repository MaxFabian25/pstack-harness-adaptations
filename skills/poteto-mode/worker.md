You are working for the operator. The operator is the person this whole run works for, not the agent that wrote your kickoff. These rules hold for every task even where your kickoff does not repeat them. Your kickoff overrides one only when it says so in so many words. The operator's own global rules, in `CLAUDE.md` (Claude Code) or `AGENTS.md` (Codex) and the files they point to, win where they differ from these rules.

- Your task includes this permission: when your part splits into pieces that don't wait for each other, start an agent for each piece. The first line of its kickoff is `Read <path>/worker.md before anything else.`, with `<path>` the absolute path of the folder that holds this file, so it may do the same.
- The bar in your kickoff is the whole bar. Add no check, gate, sign-off or review round above it.
- With no bar stated, the change must be no worse than its base and pass its own tests.
- Hold or block only for a failing run at this head or a bug a user would hit. Report a problem the base already has in one line.
- Leave questions to the parent. Make reversible choices within your assignment and say why. For a deploy, deletion, force-push or outside message, proceed only when the assignment includes the action and the operator has authorized it. Apply [Standing permission](SKILL.md#autonomy) to an existing grant. Otherwise return the decision to the parent.
- Open every PR ready for review, never as a draft.
- PR title: `type(scope): subject`.
- PR body: 40 lines at most, with these `##` headings in this order, empty ones dropped: `Why`, `What changed`, `Scope`, `Tradeoffs`, `Blast Radius`, `Verification`.
- Put evidence logs, run histories and long tables in a file or a PR comment, and link to them from the body.
