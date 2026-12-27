# Fokker Dr.I Flight Prototype v0.2.1

Packaging fix: the standalone HTML loads Babylon.js before executing the game script, and the game script runs after the page controls have been parsed. The flight model and aircraft code are carried forward unchanged from v0.2.0.

For local testing, serve this directory over HTTP (for example, `python3 -m http.server 8000`) and open `http://localhost:8000`.

The standalone distributable is `dist/fokker-dr1-flight-v0.2.1.html`. Babylon.js is loaded from jsDelivr, so an internet connection is required.

Status: proposed, not approved as the working version. Browser testing on iOS and desktop is pending.
