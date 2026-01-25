# Localization

The UI is localized via JSON files in `app/locales/`.

## File format

Minimal structure:

```json
{
  "lang": "en",
  "title": "Sqrt Product",
  "lblLanguage": "Language",
  "btnImportLang": "Import language JSON",
  "lblInput": "Input x",
  "placeholderX": "e.g. 2, -9, 1e50",
  "lblMode": "Mode",
  "optReal": "Real",
  "optComplex": "Complex",
  "lblPrecision": "Precision (digits)",
  "btnCalc": "Calculate",
  "lblResult": "Result",
  "footerNote": "...",
  "errEmpty": "Please enter a number.",
  "errNegativeReal": "...",
  "errParse": "...",
  "errInvalidJson": "Invalid JSON file format.",
  "errMissingKeys": "Missing required keys in locale file.",
  "errInvalidValues": "All values must be strings.",
  "errReadError": "Failed to read file.",
  "errImportFailed": "Failed to import language file."
}
```

**Requirements**

- All locales must share the same set of keys.
- The language code is taken from the filename. When importing via UI, the `lang` field is used if present; otherwise the filename is used.
- Files must be valid UTF-8 JSON.
- All values in the locale file must be strings.

## Storage

- **Built-in locales**: Bundled with the application in `app/locales/` (read-only in production).
- **User locales**: Stored in the user data directory (`userData/locales/`), persisted between app restarts.

User locales take priority over built-in locales with the same language code.

## Adding a language

### In development

1. Create `xx.json` based on `app/locales/en.json`.
2. Place it into `app/locales/`.
3. Restart the app so the language appears in the list.

### Via the UI

1. Click "Import language JSON".
2. Choose a local JSON file.
3. The file is validated for required keys and value types.
4. If valid, the language is saved to user data and becomes active immediately, without restart.
5. The imported language persists between app restarts.

## Validation

When importing a locale file, the following checks are performed:

1. **JSON syntax**: The file must be valid JSON.
2. **Required keys**: All required keys must be present (see file format above).
3. **Value types**: All values must be strings.

If validation fails, an error message is displayed with details about missing keys or invalid values.

## Checks

Tests ensure that locale keys match and validation works correctly: `app/tests/i18n.test.js`.
