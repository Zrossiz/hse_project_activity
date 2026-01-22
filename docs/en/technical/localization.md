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
  "lblMode": "Mode",
  "optReal": "Real",
  "optComplex": "Complex",
  "lblPrecision": "Precision (digits)",
  "btnCalc": "Calculate",
  "lblResult": "Result",
  "footerNote": "...",
  "errEmpty": "Please enter a number.",
  "errNegativeReal": "...",
  "errParse": "..."
}
```

**Requirements**

- All locales must share the same set of keys.
- The language code is taken from the filename. When importing via UI, the `lang` field is used if present; otherwise the filename is used.
- Files must be valid UTF-8 JSON.

## Adding a language

### In development

1. Create `xx.json` based on `app/locales/en.json`.
2. Place it into `app/locales/`.
3. Restart the app so the language appears in the list.

### Via the UI

1. Click "Import language JSON".
2. Choose a local JSON file.
3. The language is added to the list and becomes active.

## Checks

Tests ensure that locale keys match: `app/tests/i18n.test.js`.
