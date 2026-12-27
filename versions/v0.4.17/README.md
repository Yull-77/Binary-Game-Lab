# Fokker Dr.I Free Flight — v0.4.17

## Status
PROPOSED — not promoted to the working version.

## Fix
Removed stale `shadowGenerator.addShadowCaster(...)` calls from landscape construction. In v0.4.16 shadow mapping had been disabled, but the landscape still referenced an uninitialized `shadowGenerator`, causing a fatal startup exception.

## Validation
- Confirmed all stale shadowGenerator.addShadowCaster calls are absent from the new build.
- Source copied from v0.4.16; no intended changes to aircraft controls, physics, or instrument calculations.
- Static review only. Real iPhone Safari/WebGL launch test has not been performed.
