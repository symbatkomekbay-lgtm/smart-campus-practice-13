# Test table

Current time for all cases: 08:00. Room: sample room "Engineering Hall 204" (fictional data).

"Observed (logic check)" was produced by running `checkAvailability` directly with Node 22
(`node --experimental-strip-types`) on 04.12.2026, because `npm install` was not available
in that environment. The Vitest column must be filled in after running `npm test` yourself.

| # | Case | Input | Expected | Observed (logic check) | Vitest (`npm test`) |
|---|------|-------|----------|------------------------|---------------------|
| 1 | 0 minutes | 14:00–14:00 | unavailable, "Start time must be earlier than end time." | unavailable, same message | ☐ pass / ☐ fail |
| 2 | 120 minutes | 20:00–22:00 | available, no reasons | available, no reasons | ☐ |
| 3 | 121 minutes | 20:00–22:01 | unavailable, "…121 min, which is 1 min over the 120-min limit. Choose an end time no later than 22:00." | unavailable, same message | ☐ |
| 4 | Overlap | 10:30–11:30 | unavailable, overlaps 10:00–11:00 | unavailable, "Overlaps with existing booking: 10:00–11:00." | ☐ |
| 5 | Blocked room | 17:00–18:00 | unavailable, room blocked | unavailable, "Room is blocked — Maintenance; …" | ☐ |
| 6 | Adjacent interval | 11:00–11:30 | available | available | ☐ |
| 7 | Bookings unchanged | after cases above | fixture identical | `true` (identical) | ☐ |

Baseline run (before the change, on `main`): run `npm test` and record pass count here: ____ passed / ____ failed.
Final run (on the PR branch): ____ passed / ____ failed.

Command: `npm test`
