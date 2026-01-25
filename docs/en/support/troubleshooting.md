# Troubleshooting

## "No locales found" on startup

- Make sure `app/locales/` contains `en.json` and `ru.json`.
- If you run a packaged build, verify that locales are included (see `app/electron-builder.json`).

## Cannot import a language

- Ensure the file is valid UTF-8 JSON.
- The file must include `lang` and all required keys.
- All values in the locale file must be strings.
- Imported languages are saved to `userData/locales/`, so packaged builds can import without touching the app folder.

## "Please enter a number."

The input is empty. Enter a value in `Input x`.

## "Real mode cannot compute sqrt(x) for x < 0"

Switch to Complex mode.

## "Cannot parse or compute"

- Check the input format (`2.25`, `2,25`, `1e50`).
- Lower the precision if the input is too large.

## App does not start after installation

- Confirm the installer matches your OS.
- On macOS, allow the app in Security & Privacy.
- On Linux, ensure the AppImage has executable permissions.
