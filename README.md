# Smart Campus — Room Availability Checker

Practice work #13 (Software Engineering) — team workflow and collaboration.

Team: Komekbay Symbat · Malikova Saule · Makmut Balaussa

> Starter code: the baseline application was taken (with the author's permission) from
> `Laura-git-7/practice-14`, commit `d688142` ("Import current project from Bolt").
> Everything after the baseline commit in this repository is our own work.

## What it does

Checks whether one room (fictional data) can be booked for a requested interval:

| AC  | Rule |
|-----|------|
| AC1 | Start time is in the future |
| AC2 | Duration is > 0 and ≤ 120 minutes |
| AC3 | Overlapping bookings are unavailable |
| AC4 | Blocked room is unavailable |
| AC5 | Result is clear; bookings remain unchanged |
| AC6 | Invalid inputs show understandable feedback |

## Setup

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev        # open the URL Vite prints (usually http://localhost:5173)
```

## Tests

```bash
npm test           # runs Vitest once (vitest run)
npm run typecheck  # TypeScript check
npm run lint       # ESLint
```

## Workflow

`issue → branch → commit → pull request → human review → tests → merge`.
Nobody pushes directly to `main`. See `docs/` for the issue texts, PR description,
test table, AI review log, background-agent plan and reflection.
