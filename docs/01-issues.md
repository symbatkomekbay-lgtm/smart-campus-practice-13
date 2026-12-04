# Issues

Create both issues on GitHub (Issues → New issue), paste the text, set the owner and labels,
and add them to a Project board (columns: To do / In progress / In review / Done).

---

## Issue #1 — Improve feedback for invalid duration > 120 min

**Owner:** Komekbay Symbat  **Labels:** `bug`, `ux`, `AC2`, `AC6`  **Linked:** #2

**Current behaviour**
A 121-minute request (e.g. 13:00–15:01) shows:
`Requested duration is 121 min; the maximum allowed is 120 min.`
The user is told it is wrong but not how much to shorten it or what end time to choose.

**Expected behaviour**
The message says how far over the limit the request is and suggests the latest valid end time:
`Requested duration is 121 min, which is 1 min over the 120-min limit. Choose an end time no later than 15:00.`

**Acceptance criteria**
- [ ] For any duration > 120 min, the message states the duration, the excess and the latest valid end time (AC6).
- [ ] 120 min is still accepted; 121 min is still rejected (AC2).
- [ ] Booking decisions for overlap and blocked room do not change (AC3, AC4).
- [ ] Booking data is not modified (AC5).

**Scope:** only the validation message in `src/lib/availability.ts` and the tests that assert it.

---

## Issue #2 — Add a regression test for 121 minutes

**Owner:** Makmut Balaussa  **Labels:** `test`, `AC2`  **Linked:** #1

**Problem**
There is no dedicated regression suite for the duration boundary, so the new message from #1
could silently break.

**Acceptance criteria**
- [ ] Tests cover 0, 120 and 121 minutes.
- [ ] 121 min asserts the exact new message including the suggested end time.
- [ ] Overlap, blocked room and adjacent interval are re-tested and unchanged.
- [ ] A test proves existing bookings are unchanged after checks.
- [ ] `npm test` passes.

**Scope:** new file `src/lib/duration121.regression.test.ts` only.
