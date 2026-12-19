### Opening a PR

Invoked at the end of every other playbook.

On a takeover, [preserve contributor credit](session-pickup.md#contributor-credit) through commit cleanup and final merge. Keep the [operator's handoff limit](../SKILL.md#autonomy) in force when opening or updating the PR.

Work from a git worktree off trunk, and keep unrelated work out of it. Rebase into small, landable commits. Run the deslop pass from poteto-mode's Non-negotiables over the diff before commit, through `deslop` as [harnesses.md](../references/harnesses.md) (Skills from other Cursor plugins) gives it for your host.

Title: `type(scope): subject`, naming a real symbol when one carries the change. Body: a one-minute briefing under 40 lines with these `##` headings in order, dropping empty ones: `## Why`, `## What changed`, `## Scope`, `## Tradeoffs` (only rejected alternatives a reviewer would otherwise ask about), `## Blast Radius`, `## Verification`.

Stack follow-ups by base branch. When the operator authorizes merging directly or through [standing permission](../SKILL.md#autonomy), follow [Shipping](shipping.md) from the bottom up, one PR at a time. Rebuild each dependent branch on its merged parent, then get the checks and verdict that Shipping's step 3 asks for on its new head. Pushing the top commit straight to trunk can omit a later fix to a lower PR.

Open PRs ready. Claude Code and Codex have no built-in PR tool, per [harnesses.md](../references/harnesses.md) (Tools), so use `gh pr create` without `--draft`, or `origin pr create --status open` when Origin's CLI resolves the repository. Opening a PR does not start a babysit.
