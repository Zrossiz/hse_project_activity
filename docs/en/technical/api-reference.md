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

### `import-locale-json`

**Request**

No parameters (opens a file picker dialog).

**Response**

```js
{ ok: true, lang: string }
// or
{ ok: false, error: "canceled" | "invalid_json" }
```
