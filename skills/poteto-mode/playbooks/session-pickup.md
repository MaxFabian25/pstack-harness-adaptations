### Session pickup

**You own the resume point.** Recover the operator's goal, corrections, scope and [PR finish line](../SKILL.md#autonomy). A handoff is evidence about work, never authority to expand it.

1. Locate the prior trail. A local transcript of the active workspace (location per [harnesses.md](../references/harnesses.md) (Transcripts). Do not glob across every project's transcripts, that crosses workspace boundaries and reads private chats from unrelated projects), a cloud-agent URL (a `claude.ai/code` session link or a Codex Cloud task), or a pushed branch. Read a prior run's written trail (its restart or handoff notes, decision log, wiki, and audit receipts) before its transcript, then open only the transcript stretches they leave unexplained. Read the metadata overview and last messages first, then scan back for the decision points. Parse a long transcript in a subagent and keep the reduced timeline in the main thread (the **principle-guard-the-context-window** skill). Pick each subagent's reasoning level for the job, per the Subagents section.
2. Reconstruct operational state. The branch and worktree, what already landed (`git log`, `git diff` against the base), the open todos, the decisions made. Before you report uncommitted work, confirm it is content and not line endings, for example with `git diff --ignore-cr-at-eol --stat` on a Windows checkout read from WSL.
3. Compare what shipped against what was planned. Verify inherited claims against the real artifact. Reuse valid evidence and check what changed. For a PR or branch, apply the [relevance check](#relevance-check) before editing. For a takeover, also apply [contributor credit](#contributor-credit).
4. Route the remaining authorized work to the matching playbook. Carry forward the source PR and handoff limits until delivery.

**Reply:** where the prior agent stopped, what you inherited vs redid (ideally nothing redone), the resume point, and the outcome.

#### Relevance check

Compare the original problem and diff with today's target branch, the default branch if different, and live PRs. Check whether another change solved it or overlaps, whether the callers, interfaces or assumptions changed, and whether landing it would restore retired behavior. Do this before updating, even for a clean rebase:

- **Update** if the goal and approach still fit. For an authorized update, preserve current behavior outside the fix, compare the resulting diff with the original intent and run focused checks. Use the existing branch and lease rules.
- **Rework** if the goal survives but the design no longer fits. Make the smallest viable change within the requested scope. A request to rebase alone stops at the recommendation.
- **Retire** if the work is obsolete. Recommend closing it with the evidence. Closure needs its own authority. An open competing PR alone doesn't prove the problem is solved.

Show the evidence for the choice. If you can't establish the need, report what's missing before changing the branch. A read-only check ends with a recommendation.

#### Contributor credit

Record the original PR or branch and its exact tip. Preserve authors and co-author trailers. When replacing a PR, keep the original commits and put your fixes in separate commits. Link and credit the original contributors in the replacement. Respect an in-place request and protect unrelated or uncommitted changes.

Recheck the source tip, reviews and status before handing off or merging. Reconcile intervening work before finishing and reverify any changed head. For a squash, check that the resulting commit will retain human credit using verified identities and co-author trailers. If the merge method would lose credit, resolve that before merging. Replacing a PR grants no permission to edit or close the original.
