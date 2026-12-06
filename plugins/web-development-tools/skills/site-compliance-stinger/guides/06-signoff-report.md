# 06 Pre-launch sign-off report

## Steps

1. Copy `../references/templates/signoff-report.md` to the client repo's library, for example `library/requirements/reports/compliance/<YYYY-MM-DD>-compliance-signoff.md`. Follow the repo's existing library layout if it differs.
2. **Fill the tool results** from guide 02's scan and Lighthouse JSON, with file paths.
3. **Fill the manual passes** honestly. A pass not run is "not run", never "pass".
4. **List every finding** with severity from `../references/REFERENCE.md`, the fix made, and its status.
5. **Paste the live consent wording** verbatim, the checkbox defaults, the privacy, accessibility and SMS Terms URLs, and the tracker list from guide 04.
6. **Result:**
   - **PASS:** no blockers or highs open, and legal pages approved.
   - **PASS WITH CONDITIONS:** only mediums or lows open, with dates.
   - **FAIL:** anything else.
7. **No em dashes.** State that the report is not legal advice, and who approved the legal pages.
8. Hand the report to the owner. Launch, deploy and DNS changes need the owner's explicit go-ahead; this skill never does them on its own.
