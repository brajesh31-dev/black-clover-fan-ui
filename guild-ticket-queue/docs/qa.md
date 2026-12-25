# Guild Ticket Queue: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#next` → **NEXT · Garden visitor** after the actions below.

1. Value `#priority` with value `1`.
2. Click `#issue`.

### Additional manual boundary case

Choose Scheduled priority and issue Garden visitor. It becomes next before Reader. Call then undo; Garden visitor returns ahead of the earlier standard tickets. Blank name creates no record.

Ticket records have monotonic IDs and priority values. Sorting descends priority then ascends ID, giving priority-first FIFO. Calling pushes the first sorted record onto reversible history.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Read actual next-ticket text and ordered list. Disabled call and undo reflect current list and history.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
