# Report Editor: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#count` → **3 words · 18/240 characters** after the actions below.

1. Value `#body` with value `Three little words`.

### Additional manual boundary case

Enter Three little words for 3 words · 18/240 characters. Clear empties body only. Multiple whitespace changes character count but not the count of nonempty words.

Title and body are projected into text nodes. Trimmed nonempty body splits on whitespace to count words; JavaScript string length supplies code-unit count. Native maxlength controls ordinary text entry.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Native title/body input and textual count supply feedback; verify long text and keyboard behavior without relying on image.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
