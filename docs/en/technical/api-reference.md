# Core API reference

This document describes the calculation interface and the IPC channels used by the UI.

## calcSqrt (core)

File: `app/src/core/sqrt.js`

**Signature**

```js
calcSqrt({ xRaw, mode = "real", precision = 50 }) => { ok, result? , error? }
```

**Parameters**

- `xRaw` (string): numeric literal string: decimal format (dot or comma), scientific notation (`1e50`), and `0b`/`0o`/`0x` prefixes for binary, octal, and hex. Expressions are not supported.
- `mode` ("real" | "complex"): calculation mode.
- `precision` (number): significant digits, clamped to 5-200.

**Response**

- `{ ok: true, result: string }` -- success.
- `{ ok: false, error: string }` -- failure.

**Error codes**

- `empty_input` -- empty input.
- `negative_real` -- negative value in real mode.
- `parse_or_calc` -- parse or calculation error.

## IPC channels (renderer -> main)

File: `app/src/main.js`

### `calc-sqrt`

**Request**

```js
{ xRaw: string, mode: "real" | "complex", precision: number }
```

**Response**

```js
{ ok: true, result: string }
// or
{ ok: false, error: "empty_input" | "negative_real" | "parse_or_calc" }
```

### `list-locales`

**Response**

```js
["en", "ru", ...]
```

Includes both built-in and user-imported locales. If the same language code exists in both, the user locale takes priority.

### `read-locale`

**Request**

```js
"en"
```

**Response**

```js
{ ok: true, data: { ... } }
// or
{ ok: false, error: "not_found" }
```

Reads from `userData/locales/` first, then falls back to built-in locales in `app/locales/`.

### `import-locale-json`

**Request**

No parameters (opens a file picker dialog).

**Response**

```js
{ ok: true, lang: string }
// or
{ ok: false, error: string, details?: string[] }
```

On success, the locale is saved to `userData/locales/` and becomes available immediately.

**Error codes**

- `canceled` -- user canceled the file picker.
- `read_error` -- failed to read the selected file.
- `invalid_json` -- file is not valid JSON.
- `missing_keys` -- locale file is missing required keys (details contains the list of missing keys).
- `invalid_values` -- locale file contains non-string values (details contains the list of invalid keys).

## Locale validation

File: `app/src/core/localeValidator.js`

**Signature**

```js
validateLocaleData(data) => { valid: boolean, error?: string, missingKeys?: string[], invalidKeys?: string[] }
```

**Validation rules**

1. Data must be a non-null object.
2. All required keys must be present.
3. All values must be strings.

**Required keys**

```js
const REQUIRED_LOCALE_KEYS = [
  "lang", "title", "lblLanguage", "btnImportLang",
  "lblInput", "lblMode", "optReal", "optComplex",
  "lblPrecision", "btnCalc", "lblResult", "footerNote",
  "errEmpty", "errNegativeReal", "errParse", "placeholderX",
  "errInvalidJson", "errMissingKeys", "errInvalidValues",
  "errReadError", "errImportFailed"
];
```
