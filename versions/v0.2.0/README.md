# Fokker Dr.I Flight Prototype v0.2.0

**Status: PROPOSED — not the approved working version.**

This is the first playable browser prototype for Binary Game Lab. It is an independent snapshot; no files in v0.1.0 were edited.

## Included

- Procedural Babylon.js 3D scene and red Fokker Dr.I-style triplane model.
- First-person cockpit camera and external chase camera.
- Free-flight simulation with six-axis controls, simplified lift/drag, stall onset, engine power, propeller thrust, fuel burn and approximate rotary-engine gyroscopic coupling.
- Persistent throttle and separate mixture adjustment.
- Flight telemetry: airspeed, altitude, vertical speed, heading, RPM, fuel, attitude and approximate load factor.
- No combat loop; free flight is the focus.

## Run locally

Requires internet access to load the pinned Babylon.js 9.40.0 UMD build from jsDelivr.

From the repository root:

```bash
cd versions/v0.2.0
python3 -m http.server 8000
```

On Windows PowerShell:

```powershell
cd versions/v0.2.0
py -m http.server 8000
```

Open http://localhost:8000.

## Controls

| Key | Action |
|---|---|
| W / S | Pitch up / down |
| A / D | Bank left / right |
| Q / E | Rudder left / right |
| R / F | Increase / decrease power setting |
| T / G | Richen / lean mixture (prototype control) |
| I | Ignition on/off |
| Hold Space | Momentary ignition cut |
| C | Cockpit / external camera |
| P | Pause |
| On-screen +/- | Power setting |

The power lever retains its setting after the key is released. Engine RPM changes separately based on the prototype engine/propeller model.

## Important simulation limitations

This prototype is a playable first pass, not a validated historical flight simulator. The 6DOF design has been documented separately, but this version uses a simplified aggregate aerodynamic model for the three wings, provisional control moments, approximate engine response, an estimated rotor inertia, and a simplified fixed-pitch propeller efficiency model. Exact wing polars, control derivatives, centre of gravity, inertia tensor, rotary assembly inertia, engine torque map, and propeller coefficient maps remain unverified. The visual aircraft is procedurally modelled and not a dimensionally certified replica.

The CDN build is pinned for repeatability; for a production release the Babylon.js assets should be self-hosted rather than relying on a public CDN.

## Verification

- JavaScript syntax and static HTML structure must be checked before review.
- Browser rendering and flight handling require a real browser test.
- Not approved as the working game version. Do not promote it without explicit user approval.
