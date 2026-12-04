# Background-agent task and safeguards (Task #08)

## Hypothetical agent task for Issue #2

> Add regression tests for the 121-minute validation message (Issue #2) in the Smart Campus
> repository. Work on a new branch `agent/issue-2-duration-tests` created from `main`.
> Only add or edit `src/lib/*.test.ts`. Use only the fictional data in `src/lib/sampleRoom.ts`.
> Run `npm ci` and `npm test`. Return: the branch, the diff, the full test log and a pull request
> description linked to #2. Do not merge.

## Boundaries

| Item | Allowed | Forbidden |
|------|---------|-----------|
| Files | `src/lib/*.test.ts` (read all files) | Editing `availability.ts`, `sampleRoom.ts`, config, CI |
| Commands | `npm ci`, `npm test`, `npm run typecheck`, `git` on its own branch | `git push` to `main`, force-push, deploy, publishing packages |
| Runtime | Isolated cloud sandbox, max 20 min, no outbound network except npm registry | Production servers, databases, other repos |
| Data | Fictional fixtures only | Real student/booking data, `.env`, secrets, tokens |
| Output | Branch + diff + test log + PR | Self-approval, auto-merge |

## Human approval and rollback
1. A team member reviews the diff and re-runs `npm test` locally.
2. Merge only when tests pass and a human (not the author) approves. Branch protection on `main`: PR required, 1 approval, no direct pushes.
3. Rollback: `git revert <merge-commit>` in a new PR. The agent's branch is deleted after merge or rejection.
4. If anything fails: leave the PR open, mark **NO MERGE**, write the blocker in the PR.
