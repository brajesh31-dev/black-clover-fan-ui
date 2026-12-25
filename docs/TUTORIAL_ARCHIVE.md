# Peaceful guild operations workshop

These independent practice exercises demonstrate same-day intervals, fixed capacity, unique names, conserved tokens, toy arithmetic and local records. They are not real event management, transactions or navigation. Reload before repeating a case.

## Guild Job Board

Four fixed errands each hold an integer stage: waiting, active or complete. A click advances one non-completed item; snapshots preserve the full prior job state. Completed actions are disabled.

**Practice:** Select Sort books twice to move it from Waiting to Active and then Complete. Completion rises from one to two of four. Undo reverses the most recent stage only. Reset restores the original columns.

**Accessibility:** Named dynamic buttons are native and disabled at completion. Check focus after columns redraw and read the explicit complete count.

**Boundary:** Fictional errands only, no real staffing or work tracking service. Review [source guide](../guild-job-board/README.md), [fixture](../guild-job-board/examples/scenario.json) and [actual selector contract](../guild-job-board/API.md).

## Guild Calendar

Three fixed same-day appointments use minute intervals, and candidates use start plus duration. Strict intersection counts actual overlaps; display wraps after midnight, but comparisons only reference the fixed original day.

**Practice:** Start 09:15 and set duration 120 minutes. Library and Garden overlap. Move start to 23:45 to display 01:45 +1 day and no fixed-day overlap. Clear or restore initial reference.

**Accessibility:** Read ending time and named collisions independently of highlighted cards. Native time/range controls have keyboard behavior.

**Boundary:** A toy same-day calendar model, not real reservations or timezone scheduling. Review [source guide](../guild-calendar/README.md), [fixture](../guild-calendar/examples/scenario.json) and [actual selector contract](../guild-calendar/API.md).

## Team Capacity

Each of three fictional members has capacity four weighted points. Individual arrays hold selected duty names/weights; total sums actual loads and the assignment refuses any proposed excess.

**Practice:** Select duty weight three and assign to the original member. Total becomes 3/12 POINTS. Repeat to reject capacity excess. Release named duty to restore zero; other members remain unchanged.

**Accessibility:** The member heading gives numeric load, and a status explains rejection. Dynamic release buttons identify member and current list index.

**Boundary:** No real staffing, workload safety or resource scheduling. Review [source guide](../team-capacity/README.md), [fixture](../team-capacity/examples/scenario.json) and [actual selector contract](../team-capacity/API.md).

## Guild Ticket Queue

Ticket records have monotonic IDs and priority values. Sorting descends priority then ascends ID, giving priority-first FIFO. Calling pushes the first sorted record onto reversible history.

**Practice:** Choose Scheduled priority and issue Garden visitor. It becomes next before Reader. Call then undo; Garden visitor returns ahead of the earlier standard tickets. Blank name creates no record.

**Accessibility:** Read actual next-ticket text and ordered list. Disabled call and undo reflect current list and history.

**Boundary:** Fictional service labels only; not a real priority policy or booking. Review [source guide](../guild-ticket-queue/README.md), [fixture](../guild-ticket-queue/examples/scenario.json) and [actual selector contract](../guild-ticket-queue/API.md).

## Letter Route

Five toy nodes and six unweighted undirected edges form a graph. Breadth-first search explores unseen neighbor paths, with a checkbox removing just the Gate–Hall edge. Same origin/destination yields zero hops.

**Practice:** The default route Gate to Library is two hops. Close Gate–Hall to navigate via Garden and Study in three hops. Set destination Gate for a zero-hop route.

**Accessibility:** Route text explicitly names stops and hop count; checkbox and selects are native. Color is redundant to the route output.

**Boundary:** Imaginary tiny graph, not real travel, tactical or navigation advice. Review [source guide](../letter-route/README.md), [fixture](../letter-route/examples/scenario.json) and [actual selector contract](../letter-route/API.md).

## Merit Rank

Four threshold pairs start at 0,20,50,80. Current points find the last threshold met; progress is fraction of the current tier interval. Increment/decrement adjusts five points clamped to zero through 100.

**Practice:** Set points to 49 and add five to reach 54, moving from Reader to Archivist. Subtract five reverses tier; compare 0 and 100 endpoints.

**Accessibility:** Text badge, point line and percentage reveal state independently of progress bar.

**Boundary:** Fictional arithmetic tiers only; no official membership or credential. Review [source guide](../merit-rank/README.md), [fixture](../merit-rank/examples/scenario.json) and [actual selector contract](../merit-rank/API.md).

## Shelf Transfer

Two shelf counts initially five and three, each capacity six, conserve eight tokens. A transfer applies an indivisible selected quantity in one direction; rejection leaves both values unchanged. History stores pairs.

**Practice:** Move two tokens right to produce West 3/6 and East 5/6. A second right transfer is rejected. Undo returns West 5/6 and East 3/6 without creating tokens.

**Accessibility:** Read shelf headings and conserved total. The status explains rejected transfer; native direction buttons expose operation.

**Boundary:** Toy storage allocation, not real logistics or safe stacking calculations. Review [source guide](../shelf-transfer/README.md), [fixture](../shelf-transfer/examples/scenario.json) and [actual selector contract](../shelf-transfer/API.md).

## Registration Ledger

Records store display name and trimmed uppercase code, restricted to letters, digits and hyphens. Codes must be unique; remove keeps an object in history and restore refuses a conflicting duplicate.

**Practice:** Add the initial GC-101 reader. Reenter gc-101 and verify duplicate rejection after normalization. Remove and restore the existing record; export returns its code, not a second copy.

**Accessibility:** Named Remove buttons identify code rather than display name. Summary counts actual records and status identifies rejected fields.

**Boundary:** Artificial records and local JSON export; do not enter personal identifiers. Review [source guide](../registration-ledger/README.md), [fixture](../registration-ledger/examples/scenario.json) and [actual selector contract](../registration-ledger/API.md).

## Supply Batches

Integer token quantity divided by crate capacity yields floor quotient and modulus. Each full crate displays capacity; a final crate appears only when remainder is positive.

**Practice:** Initial 26 tokens at capacity eight means three full and two remainder. Set capacity five for five full and one remainder. Select a divisible combination to see no partial crate.

**Accessibility:** Output text describes quotient and remainder regardless of illustrated crate shapes. Native ranges show values.

**Boundary:** Toy arithmetic, no actual shipping, weight or storage guidance. Review [source guide](../supply-batches/README.md), [fixture](../supply-batches/examples/scenario.json) and [actual selector contract](../supply-batches/API.md).

## Report Editor

Title and body are projected into text nodes. Trimmed nonempty body splits on whitespace to count words; JavaScript string length supplies code-unit count. Native maxlength controls ordinary text entry.

**Practice:** Enter Three little words for 3 words · 18/240 characters. Clear empties body only. Multiple whitespace changes character count but not the count of nonempty words.

**Accessibility:** Native title/body input and textual count supply feedback; verify long text and keyboard behavior without relying on image.

**Boundary:** Local plain-text report download only; no persistence or external submission. Review [source guide](../report-editor/README.md), [fixture](../report-editor/examples/scenario.json) and [actual selector contract](../report-editor/API.md).
