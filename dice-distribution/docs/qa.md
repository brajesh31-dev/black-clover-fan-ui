# Dice Distribution: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#total` → **12 equally likely model combinations** after the actions below.

1. Value `#a` with value `3`.
2. Value `#b` with value `4`.

### Additional manual boundary case

Set side counts three and four for twelve combinations. Sum four has frequency three. Compare shape against the six-by-six baseline; no random draws or stakes are involved.

Two positive integer side counts are used to enumerate all ordered pairs. Each sum key accumulates its exact frequencies; model combination total is product of side counts. Bars normalize by the largest frequency.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. The count and per-sum labels report exact frequencies without needing bar length. Range inputs are native.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
