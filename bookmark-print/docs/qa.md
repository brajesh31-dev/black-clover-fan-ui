# Bookmark Print: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#initial` → **YN** after the actions below.

1. Value `#name` with value `YN`.
2. Value `#shape` with value `Circle`.

### Additional manual boundary case

Type YN and select Circle. Three circles appear with uppercase initials YN. Select leaf or diamond to change motif without changing ribbon or text.

Uppercased input populates SVG text. Ribbon fill uses selected color; a fixed set of three centers supports circle, leaf or diamond motifs, drawn as basic SVG shapes.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Native text/select/color inputs expose independent choices; compare initials text rather than decorative appearance alone.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
