# Human review (Task #06) and reflection

## Human review — to be done by Malikova Saule on GitHub
The reviewer reads the diff and the issues, then posts at least two of her own comments in the PR.
Points she can check (write the comments in your own words):
- Does the new message still satisfy AC2 for exactly 120 min? (see test 2)
- Is the suggested end time correct when the request also overlaps a booking?
- Is the long template string readable, or should it be split into a helper?
- Do the old tests in `availability.test.ts` still match the new text?

The author (Komekbay Symbat) replies to each comment and pushes fixes if needed.
Decision recorded in the PR: Approve / Request changes / Reject + one sentence why.
Take screenshots of the conversation for the submission.

## Short reflection (edit with your own experience)
Working through issues and a pull request stopped us from changing code without a clear goal:
the acceptance criteria told us exactly what "done" meant. The review and the AI check caught a
real problem early — our first 121-minute test used a time slot that also overlapped a booking,
so it would have failed for the wrong reason. We also learned not to trust AI output blindly:
one AI claim (the suggested time could pass 24:00) turned out to be impossible when we checked the
code. Branches and the "no self-approval" rule kept `main` stable while three people worked at once.
