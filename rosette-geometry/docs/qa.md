# Rosette Geometry: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#summary` → **9 DECORATIVE PETALS** after the actions below.

1. Value `#n` with value `9`.
2. Value `#gap` with value `30`.

### Additional manual boundary case

Choose nine petals and gap thirty; nine ellipse elements appear and center radius is 30. Change ink without changing count, or vary gap while retaining rotation geometry.

An SVG creates n identical ellipses rotated by multiples of 360/n about center 140,140. Color changes petal fill and gap changes central circle radius independently.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Native named ranges and color controls are keyboard operable. Summary names petal count independently of artwork.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.
