# Installation

The primary option is a prebuilt release. A source-based run is included for development.

## Prebuilt releases

Download the build for your OS and install it:

- Windows: NSIS installer
- macOS: DMG
- Linux: AppImage

## Run from source

1. Install Node.js LTS.
2. Open a terminal and go to the app folder:

```bash
cd app
npm install
```

3. Start the app:

```bash
npm run dev
```

## Build a distributable (if needed)

Builds are produced with `electron-builder`.

```bash
cd app
npm install
npm run dist
```

Build outputs are placed in `app/dist`.

## OS notes

- Windows: Node.js LTS is usually enough for this project.
- macOS: you may need to allow the app in Security & Privacy on first run.
- Linux: AppImage requires executable permissions.
