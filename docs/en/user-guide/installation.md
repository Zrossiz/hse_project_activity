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

### Windows
Node.js LTS is usually enough for this project.

### macOS
The app is not signed with an Apple Developer certificate, so macOS Gatekeeper may block it with a message like *"Sqrt Product is damaged and can't be opened"*.

**Solution 1 -- Terminal (recommended):**
```bash
xattr -cr /Applications/Sqrt\ Product.app
```

**Solution 2 -- System Settings:**
1. Try to open the app
2. Go to **System Settings → Privacy & Security**
3. Find the message about "Sqrt Product was blocked" and click **Open Anyway**

### Linux
AppImage requires executable permissions:
```bash
chmod +x Sqrt.Product-*.AppImage
./Sqrt.Product-*.AppImage
```

## Automated releases (for maintainers)

The project uses GitHub Actions to automatically build and publish releases.

To create a new release:

1. Make sure all changes are merged to `main`.
2. Create and push a version tag:

```bash
git checkout main
git pull
git tag v1.0.0
git push origin v1.0.0
```

3. GitHub Actions will automatically:
   - Build `.dmg` for macOS
   - Build `.exe` for Windows
   - Create a GitHub Release with these files attached

Release artifacts will be available on the [Releases page](https://github.com/Zrossiz/hse_project_activity/releases).
