# Quick start

The primary workflow is to install a prebuilt release. A source-based dev run is also included below.

## Prebuilt release

1. Download the release for your OS.
2. Install the app (Windows/macOS) or run the AppImage (Linux).
3. Open the app, enter a number, choose a mode, and click "Calculate".
4. You can switch and import languages at runtime without restarting the app.

## Run from source

### Requirements

- Node.js (LTS)
- npm (bundled with Node.js)

### Run

```bash
cd app
npm install
npm run dev
```

## Quick checks

- Input `4` -- result `2`
- Input `-9` in Complex mode -- result contains `i`
- Input `2,25` -- result `1.5`
