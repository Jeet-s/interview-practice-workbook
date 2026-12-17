# Interview practice workbook

Seven focused drills for technical candidates, with timeboxes, interviewer follow-ups and concrete evidence to review. Created by [OfferPilot](https://www.offerpilot.in/).

Use one drill for a weak area, or work through the complete sequence. No account, API key, paid service or package installation is needed. The included runner prints a practice brief locally; it does not send your answers anywhere.

## Start a practice

With Node.js 22 or newer:

```sh
node plan.mjs coding
node plan.mjs system-design
node plan.mjs hr
node plan.mjs all
```

Available rounds: `preparation`, `coding`, `system-design`, `frontend`, `backend`, `behavioral`, `hr`. Run `node plan.mjs help` for the list. A printable tracking sheet is in [interview-practice-plan.csv](interview-practice-plan.csv); open it in a spreadsheet and keep your notes locally.

## Run it like an interview

1. Read the task without opening the follow-up prompts. If practicing with a partner, have them read the brief and choose probes after your initial answer.
2. Start the timebox. Clarify the contract before solving. Say your assumptions out loud, explain tradeoffs and test your result.
3. Keep the last five minutes for checks and questions. Record what you actually demonstrated, including unresolved gaps.
4. Review using the evidence checklist. Pick one specific improvement and repeat the drill with a changed constraint.

These are original practice exercises. They are not leaked employer questions or a prediction of any company's interview. Confirm the actual round format with your recruiter. For behavioral answers, use work you really did; don't invent outcomes or metrics.

## A concrete review example

For coding deduplication, an adequate first pass states what counts as the same ID and whether order must be preserved. A stronger attempt explains why its set-plus-output-list invariant works, tests empty input, adjacent and separated duplicates, and states O(n) expected time/O(u) extra space under its hash-table assumptions. A useful next drill changes the finite list to an unbounded stream: discuss retention, duplicate windows and memory rather than promising exact deduplication with unlimited history and bounded storage.

For system design, trace one failure end to end. If a notification provider accepted a message but your worker crashed before marking it sent, explain what the next worker can know, how the provider's idempotency support changes recovery, and what you tell the user when the outcome is uncertain.

## Continue practicing

- [System-design workshop and worked reasoning](https://www.offerpilot.in/questions/system-design)
- [Coding communication practice](https://www.offerpilot.in/questions/coding-communication)
- [Behavioral story workshop](https://www.offerpilot.in/questions/behavioral-star)
- [Source-linked public interview experiences](https://www.offerpilot.in/experiences)

The workbook is available independently of app access. Check the app's current pricing page for current trial and paid-service availability. Workbook review is self-assessment, not a validated hiring score or a guarantee of an offer.
