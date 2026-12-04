# Pull request

**Title:** Improve validation message for durations over 120 min (Closes #1, Closes #2)
**From:** `test/duration-121` (contains `fix/duration-feedback`) → **into:** `main`
**Author:** Komekbay Symbat  **Reviewer:** Malikova Saule (author must not self-approve)

## Problem
A request longer than 120 minutes was rejected with a message that did not say how to fix it (#1).
There was no focused regression test for the 121-minute boundary (#2).

## Changes
| File | Change |
|------|--------|
| `src/lib/availability.ts` | New message: duration, minutes over the limit, latest valid end time. No logic change. |
| `src/lib/availability.test.ts` | Two existing assertions updated to the new message text. |
| `src/lib/duration121.regression.test.ts` | New: 0 / 120 / 121 min, overlap, blocked room, adjacent interval, bookings unchanged. |
| `README.md`, `.gitignore` | Setup/test instructions; ignore `.env.*` and `coverage`. |

## Before / after (121 min, 13:00–15:01)
- Before: `Requested duration is 121 min; the maximum allowed is 120 min.`
- After: `Requested duration is 121 min, which is 1 min over the 120-min limit. Choose an end time no later than 15:00.`

Attach screenshots of the app showing both messages (`npm run dev`, enter 13:00–15:01).

## Test evidence
`npm test` output: paste here after running. See `docs/03-test-table.md`.

## Risks
- Low. Only a message string changed. Any other code or test that compares the old text would fail. We searched: no other occurrences.
- When a 121-min request also overlaps a booking, two reasons are shown (duration + overlap). This is the same as before.

## Checklist
- [ ] Issues linked  - [ ] Focused diff, no secrets  - [ ] Tests pass  - [ ] Reviewer approved  - [ ] Not merged before approval
