# Architecture

The project is a desktop Electron app. The main parts are the main process, renderer, preload, and the calculation core.

## Modules

- Main process: `app/src/main.js`
  - Creates the application window.
  - Handles IPC requests.
  - Manages localization and sqrt calculation.

- Preload: `app/src/preload.js`
  - Exposes a safe API on `window.api`.
  - Uses `contextIsolation: true` and disables `nodeIntegration`.

- Renderer: `app/src/renderer/*`
  - `index.html` -- UI markup.
  - `renderer.js` -- UI logic and API calls.
  - `i18n.js` -- dictionary loading and DOM updates.

- Calculation core: `app/src/core/sqrt.js`
  - Pure sqrt calculation function.
  - Used in tests and reusable in other modules.

- Locales: `app/locales/*.json`
  - JSON dictionaries for UI and error messages.

- Tests: `app/tests/*`
  - Verifies calculations and locale completeness.

## Data flow

1. User enters data in the UI.
2. `renderer.js` calls `window.api.calcSqrt(...)`.
3. `preload.js` forwards the request via the `calc-sqrt` IPC channel.
4. `main.js` runs the calculation (mathjs BigNumber) and returns the result.
5. The UI displays the result or an error message.
