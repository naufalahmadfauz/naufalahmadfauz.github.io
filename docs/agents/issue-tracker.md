# Issue tracker: GitHub

Use `gh` from this checkout. Before creating the first issue in a session, verify
`gh api 'repos/{owner}/{repo}' --jq .id` returns `1470065220`. This identifies
the portfolio before and after the GitHub Pages repository rename.
If it differs, confirm the target with the user.

## Conventions

- Publish an issue or spec: `gh issue create --title "..." --body-file -`.
- Fetch a ticket: `gh issue view <n> --json number,title,body,labels,comments,state,blockedBy`.
- List open issues: `gh issue list --state open`. Filter with `--label` as needed.
- Change labels: `gh issue edit <n> --add-label "..." --remove-label "..."`.
- Comment: `gh issue comment <n> --body "..."`. Explain a closure before running `gh issue close <n>`.
- Link a child: create with `--parent <parent>` or run `gh issue edit <parent> --add-sub-issue <child>`.
- Record blockers: create with `--blocked-by <n>,<n>` or run `gh issue edit <child> --add-blocked-by <blocker>`.
  A ticket is unblocked when every blocker is closed. If native dependencies are unavailable,
  put `Blocked by: #<n>` at the top of the ticket.

## Pull requests as a triage surface

**PRs as a request surface: no.**

Triage issues only. If a number is ambiguous, check `gh pr view <n>` before treating it as an issue.

## Wayfinding operations

- Map: create one issue labelled `wayfinder:map` with Notes, Decisions so far, and Fog.
- Children: link each ticket to the map and label it `wayfinder:<type>` for research, prototype,
  grilling, or task. If sub-issues are unavailable, use a task list on the map and `Part of #<map>` on each child.
- Frontier: in map order, select the first open, unassigned child with no open blockers.
- Claim: run `gh issue edit <n> --add-assignee @me` before starting work.
- Resolve: comment with the answer, close the ticket, and add a summary and link under Decisions so far.
