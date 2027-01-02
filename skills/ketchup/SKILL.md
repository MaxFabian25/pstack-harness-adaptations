---
name: ketchup
description: "Catch me up on this thread, where were we, or what changed since I last replied? Give a recap and all pending decisions. Also use for /ketchup or unanswered calls. Recap and do the next reversible step for so what, what now, what’s next, a proceed that answers no offer, or a follow-up on a report asking what you recommend or what remains."
disable-model-invocation: true
---

# Ketchup

Use only this thread for conversation history. Choose the window from the request:

- **“Catch me up” or “where were we?”** Assume the user forgot the goal. Recover the original problem, the latest decisions and what still matters. Check the relevant live sources for changes outside the thread, including a fix or overlapping work by someone else. For old code or PRs apply the [relevance check](../poteto-mode/playbooks/session-pickup.md#relevance-check) read-only. Say what you couldn't verify.
- **“What changed since I last replied?”**, a bare `/ketchup`, `$pstack:ketchup`, a Ketchup video, “what now?” or a follow-up on a report: start after the user's preceding message, or at the boundary they named. Notifications and agent results don't move that boundary. Include earlier unanswered decisions in either window.

The request also decides what follows the recap:

| The user writes | What follows |
| --- | --- |
| “What now?”, “what’s next?”, “so what?”, a "proceed" that answers no offer, or a question after a report about what remains or what you recommend | The next reversible step, in the same turn |
| “Catch me up”, “where were we?”, “what changed since I last replied?”, “unanswered calls”, a bare `/ketchup` or `/ketchup-video` | Nothing. The recap names the next step |
| “Catch me up and finish it” | The requested work, under the usual permissions |

**In the first row, when the recap shows reversible work that serves the goal, do it in this turn and report it as done.** Take only the next step, within this thread's own rules. Leave out work that the thread doesn't need, that goes beyond what the user asked for or that another agent has. Do a short step before you write the reply. When it takes more than a few minutes, show the user the recap first and go on in the same turn. Do it also when nothing has changed: “say so and stop” below ends only the recap. Ask only about what the user's global instructions leave to the user.

A "proceed" that answers no offer means: go on with the next open work of this thread. It approves nothing that needs a yes of its own, such as sending or paying. Each of those stays an action item.

Use [`/bro`](../bro/SKILL.md)'s voice, not its task: plain words, short sentences, no jargon, like one person catching up another. Say what changed for the user, not how you did it. Say "the tests pass", not "CI is green". Leave out hashes, file paths, commands, build numbers, and test counts unless the user needs one to act. Call each PR, branch, or agent by a name the user would know, not by a label you invented. If a fact needs context to make sense, give the context or leave the fact out.

## Gather what changed

A "proceed" that answers one offer you made approves exactly what that offer's sentence said. Do that work and skip this catch-up. Anything you find on the way that the sentence did not name becomes a new action item when it would need approval of its own, such as a change to a shared file, another owner's code or an irreversible step. In the user's own repositories, do other reversible work you find on the way and list it in the report.

Keep the recap itself read-only. Use existing visuals. Collect the work, agent reports and messages in the chosen window. Check the current state of each PR, CI run, or agent this chat touched. Read the task's decisions file when it has one, and give each item the status the user's answers there set, so an item they agreed to stays agreed. Check each number you will show against the facts it comes from, and say so when you correct one.

An action item is a call or step only the user can take, such as a product choice, an approval, an irreversible action, or access you lack. Include any still waiting on the user, even one raised before their last message. Work you can still do yourself is not an action item. Never make up a call to fill the reply. A step the user did not ask for and the work does not need is not an action item, unless it is irreversible and waiting on the user: give it one line and no visual.

One call can cover many items, such as each PR in a set awaiting merge. For each item, collect its link, what it changes for users, the evidence behind your pick, its risk, and your pick. Settle each fact the call needs with a read-only check first, such as a file, a log, a thread or a command that reads state. Write "unknown" only for a fact those reads could not settle. Leave out a link you do not have.

## Write the reply

Spend words on the calls, not on the story. Keep what happened under 100 words, not counting pictures, and shorter when less happened. Leave out work that changed nothing for the user. Give each item about 30 words. The reply grows with the number of items: two items need well under 150 words in all, not counting pictures, and thirty need far more. Meet a count by leaving out the story, never by dropping articles, "that" or verbs. Never cut items or shrink them to stay under a word count: no count in place of a list, and no link in place of an item. A link can add depth, but the reply alone must be enough to decide.

For the whole thread, open with the original goal, where it stands now and the next move you recommend, even if nothing changed since the last message. For a shorter window, open with what waits on the user, or say nothing does. Only in that shorter window, if nothing happened and nothing waits on the user, say so and stop.

Then show what happened, pictures first. Embed inline the screenshots and videos the work produced, then any diagram that explains a change. Then sum up in one short bullet per thing the user asked for: what came of it, and whether it is done, still running, failed, or not checked. When many agents are at work, group them under two or three goals instead of naming each one, and keep the links to their PRs and issues. Write each line the way you would say it out loud: "Search was slow from a missing index", not "Search review: done" or "Slow search: missing index". Name any bug found and fixed on the way. Each line must stay true when read alone. Never mark something done that still waits on the user, and leave out anything the action items say. Under the summary, give at most three short lines that change what the user knows or must do. Then name in one line any work left that you can do yourself.

Then list the action items. Ask the call the user owns, such as merge, approve, or pick, and give your pick. A step you would take first goes in your pick. So does anything that must happen first, and anything that cannot be undone. Link each PR and issue that a call is about, and name each agent that the user has to act on, also in a call between options.

Fit the shape to the call. A call about one item is one bullet: the call, your pick, what it changes for users, the evidence behind your pick, and its risk, with the item named once. When items share a call, write the call and your pick once, then give each item its own bullet, riskiest first: its link and name, what it changes for users, the evidence behind your pick, and its risk. Name an item's pick only where it differs from the call's. Give each item's risk even when it is low, such as "Low risk: only the colors change." Say what waiting costs only when it is more than a delay, such as a deadline or lost data.

For a call between options, give every option the work weighed, each with what it gets the user and what it costs, and the current state when there is one. Those costs are the call's risk, so add no separate risk line. When the screenshots above show the options, write each option's gain and cost under its screenshot.

## Visuals

A visual is a picture: a screenshot, a video, a Mermaid diagram, a chart or diagram from the visualize tool, or a generated image. A Markdown table is not a visual, even with before and after columns. Make images, charts and rendered diagrams with the tools in [harnesses.md](../poteto-mode/references/harnesses.md) (Tools: `/visualize`, Image generation).

When something is easier to grasp as a picture than as sentences, draw it: how a design or system works, a PR stack or dependency chain with each PR's state, a before and after of a fix, or options side by side. Never draw a status list, a list of action items, or boxes with nothing connecting them. Never give a fact twice, in text or across visuals.

Keep each visual small enough to read at a glance: at most six boxes, with at most eight words in each. Write labels as plain words a person would say, not tags like "Tests: pass". A fact that needs a sentence belongs in the text, or nowhere.

Embed screenshots and videos inline when the change is visible, not only as links. If a visible change has none, mark its summary line "No screenshot yet," and say there what changed on screen. Draw diagrams and charts from facts you have: a Mermaid diagram for how things connect and a visualize-tool chart for numbers. Never invent a number, and never draw or generate a picture of a screen you did not capture. Link only artifacts that exist.
