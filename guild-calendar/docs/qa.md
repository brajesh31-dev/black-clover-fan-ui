# Guild Calendar: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#summary` → **2 CONFLICTS** after the actions below.

1. Value `#duration` with value `120`.

### Additional manual boundary case

Start 09:15 and set duration 120 minutes. Library and Garden overlap. Move start to 23:45 to display 01:45 +1 day and no fixed-day overlap. Clear or restore initial reference.

Three fixed same-day appointments use minute intervals, and candidates use start plus duration. Strict intersection counts actual overlaps; display wraps after midnight, but comparisons only reference the fixed original day.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Read ending time and named collisions independently of highlighted cards. Native time/range controls have keyboard behavior.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
