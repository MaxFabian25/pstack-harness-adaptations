### Session pickup

**You own the resume point. Read the prior trail, don't redo it.** Recover the operator's goal, corrections, scope and [PR finish line](../SKILL.md#autonomy). A handoff is evidence about work, never authority to expand it.

1. Locate the prior trail. A local transcript of the active workspace (location per [harnesses.md](../references/harnesses.md) (Transcripts). Do not glob across every project's transcripts, that crosses workspace boundaries and reads private chats from unrelated projects), a cloud-agent URL (a `claude.ai/code` session link or a Codex Cloud task), or a pushed branch. Read a prior run's written trail (its restart or handoff notes, decision log, wiki, and audit receipts) before its transcript, then open only the transcript stretches they leave unexplained. Read the metadata overview and last messages first, then scan back for the decision points. Parse a long transcript in a subagent and keep the reduced timeline in the main thread (the **principle-guard-the-context-window** skill). Pick each subagent's reasoning level for the job, per the Subagents section.
2. Reconstruct operational state. The branch and worktree, what already landed (`git log`, `git diff` against the base), the open todos, the decisions made. Before you report uncommitted work, confirm it is content and not line endings, for example with `git diff --ignore-cr-at-eol --stat` on a Windows checkout read from WSL.
3. Compare what shipped against what was planned, name the resume point and continue from there. Verify inherited claims against the real artifact, but do not re-run the prior repro or redo completed work. For a PR or branch, apply the [relevance check](#relevance-check) before editing. For a takeover, also apply [contributor credit](#contributor-credit).
4. Route the remaining authorized work to the matching playbook. Carry forward the source PR and handoff limits until delivery.

**Reply:** where the prior agent stopped, what you inherited vs redid (ideally nothing redone), the resume point, and the outcome.

#### Relevance check

Check that main, or the target branch if different, hasn't already solved the problem. Then continue:

- **Update** if it hasn't. Preserve main's current behavior outside the fix, compare the resulting diff with the original intent and run focused checks. Use the existing branch and lease rules.
- **Rework** a part whose design no longer fits, reaching the requested outcome with the simplest lasting mechanism.
- **Retire** if main already solved it. Recommend closing it with the evidence. Closure needs its own authority. An open competing PR alone doesn't prove the problem is solved.

If asked to rebase, rebase in every case under the same branch and lease rules, and say so if the work looks obsolete. If the rebase leaves no commits, report that instead of pushing, because the push could close the pull request. A read-only check ends with a recommendation.

#### Contributor credit

Record the original PR or branch and its exact tip. Preserve authors and co-author trailers. When replacing a PR, keep the original commits and put your fixes in separate commits. Link and credit the original contributors in the replacement. Respect an in-place request and protect unrelated or uncommitted changes.

Recheck the source tip, reviews and status before handing off or merging. Reconcile intervening work before finishing and reverify any changed head. For a squash, check that the resulting commit will retain human credit using verified identities and co-author trailers. If the merge method would lose credit, resolve that before merging. Replacing a PR grants no permission to edit or close the original.
