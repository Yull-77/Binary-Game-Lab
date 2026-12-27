# Fokker Dr.I Free Flight — v0.4.18

## Status
PROPOSED — not promoted to the working version.

## Visual tuning
- Increased ambient and hemispheric fill lighting, and added subtle terrain emissive lift so the countryside does not collapse into a near-black band at grazing viewing angles.
- Reduced terrain bump intensity.
- Brightened cloud materials, reduced the dark underside contrast, and increased overlap/density of cloud puffs to make the cloud masses read as more cohesive.

## Regression protection
- Retains the v0.4.17 startup fix (no stale shadow-caster calls).
- No intended changes to aircraft model, flight controls, physics, or instrument logic.

## Validation
- Static source checks only; real iPhone Safari/WebGL visual test has not been performed.
- Blue translucent blocks in the supplied screenshot align with the two blue iOS selection handles and may be a system text-selection overlay rather than scene geometry; this build does not alter the sky dome based on that uncertain interpretation.
