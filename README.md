# Binary Game Lab

Browser-based, first-person 3D flight simulator focused on free flight in a powered aircraft from the First World War era.

## Confirmed concept

- Powered WWI-era aircraft with engine and propeller (not an unpowered glider).
- First-person cockpit view.
- Keyboard button controls.
- Persistent throttle lever position: after changing the setting, the lever remains there until the pilot changes it again.
- Realistic flight, aerodynamic and engine behavior is the central goal.
- Selected aircraft: German Fokker Dr.I triplane, with a red livery inspired by Manfred von Richthofen's aircraft.

The aircraft selection is confirmed. A sourced preliminary technical study is available in [docs/AIRCRAFT_RESEARCH_FOKKER_DR1.md](docs/AIRCRAFT_RESEARCH_FOKKER_DR1.md). The baseline uses the Oberursel Ur.II rotary engine and a fixed-pitch wooden propeller as a research proposal; exact Richthofen 425/17 configuration and simulation parameters still require verification.

## Browser prototype

The initial browser shell is stored as an immutable proposed snapshot in [versions/v0.1.0/](versions/v0.1.0/README.md).

To run it locally, use Python 3:

```bash
cd versions/v0.1.0
python3 -m http.server 8000
```

On Windows PowerShell:

```powershell
cd versions/v0.1.0
py -m http.server 8000
```

Then open http://localhost:8000 in a browser. Stop the server with Ctrl+C.

**Note:** v0.1.0 is only a browser shell. It does not yet contain the 3D aircraft, cockpit, propulsion model or flight simulation. It is PROPOSED and is not the approved working game version.

## Development rules and logs

- [AGENTS.md](AGENTS.md) — mandatory developer/agent instructions.
- [WORKING_VERSION.md](WORKING_VERSION.md) — currently approved working version.
- [CHANGELOG.md](CHANGELOG.md) — project change history.
- [docs/README.md](docs/README.md) — documentation index.
- [docs/VERSION_REGISTRY.md](docs/VERSION_REGISTRY.md) — immutable version registry.
- [docs/DEVELOPMENT_LOG.md](docs/DEVELOPMENT_LOG.md) — work journal.
- [docs/DECISION_LOG.md](docs/DECISION_LOG.md) — decisions and their status.
- [docs/TEST_LOG.md](docs/TEST_LOG.md) — test runs and results.
- [docs/WORK_QUEUE.md](docs/WORK_QUEUE.md) — tasks and status.
- [docs/ROADMAP.md](docs/ROADMAP.md) — project phases.
- [docs/BUG_LOG.md](docs/BUG_LOG.md) — issue log.
- [docs/ASSET_LOG.md](docs/ASSET_LOG.md) — asset provenance and licensing.

Every code change must be saved as a new version snapshot. Older versions must never be overwritten or deleted. A proposed version becomes the working version only after explicit user approval.


- [Flight model specification](docs/FLIGHT_MODEL_FOKKER_DR1.md) — engineering proposal for the Fokker Dr.I six-degree-of-freedom flight model.


## Playable 3D prototype

The first proposed playable 3D prototype is [v0.2.0](versions/v0.2.0/README.md). It includes a procedural red Fokker Dr.I-style triplane, cockpit and chase cameras, free-flight controls, persistent power setting, mixture control, engine RPM and flight telemetry.

Run it locally from the repository root:

    cd versions/v0.2.0
    python3 -m http.server 8000

On Windows PowerShell:

    cd versions/v0.2.0
    py -m http.server 8000

Then open http://localhost:8000. Internet access is required for the pinned Babylon.js 9.40.0 CDN script. The flight model is an early playable approximation, not a historically validated simulator. The snapshot is PROPOSED and is not the approved working version.
