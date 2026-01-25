# API ядра

Здесь описаны вычислительное API и IPC-каналы, через которые работает интерфейс.

## calcSqrt (ядро)

Файл: `app/src/core/sqrt.js`

**Сигнатура**

```js
calcSqrt({ xRaw, mode = "real", precision = 50 }) => { ok, result? , error? }
```

**Параметры**

- `xRaw` (string) -- строка с числовым литералом: десятичный формат (точка или запятая), экспонента (`1e50`), а также `0b`/`0o`/`0x` префиксы для двоичной, восьмеричной и шестнадцатеричной записи. Выражения не поддерживаются.
- `mode` ("real" | "complex") -- режим вычисления.
- `precision` (number) -- число значимых цифр, ограничено диапазоном 5-200.

**Ответ**

- `{ ok: true, result: string }` -- успешное вычисление.
- `{ ok: false, error: string }` -- ошибка.

**Коды ошибок**

- `empty_input` -- пустой ввод.
- `negative_real` -- отрицательное число в вещественном режиме.
- `parse_or_calc` -- не удалось распарсить или вычислить.

## IPC-каналы (renderer -> main)

Файл: `app/src/main.js`

### `calc-sqrt`

**Запрос**

```js
{ xRaw: string, mode: "real" | "complex", precision: number }
```

**Ответ**

```js
{ ok: true, result: string }
// или
{ ok: false, error: "empty_input" | "negative_real" | "parse_or_calc" }
```

### `list-locales`

**Ответ**

```js
["en", "ru", ...]
```

Возвращает объединённый список встроенных и пользовательских локалей. Если коды совпадают, приоритет у пользовательской локали.

### `read-locale`

**Запрос**

```js
"en"
```

**Ответ**

```js
{ ok: true, data: { ... } }
// или
{ ok: false, error: "not_found" }
```

Читает сначала из `userData/locales/`, затем из встроенных локалей `app/locales/`.

### `import-locale-json`

**Запрос**

Без параметров (открывается диалог выбора файла).

**Ответ**

```js
{ ok: true, lang: string }
// или
{ ok: false, error: string, details?: string[] }
```

При успехе локаль сохраняется в `userData/locales/` и сразу доступна в списке языков.

**Коды ошибок**

- `canceled` -- пользователь отменил выбор файла.
- `read_error` -- не удалось прочитать выбранный файл.
- `invalid_json` -- файл не является валидным JSON.
- `missing_keys` -- в файле локализации отсутствуют обязательные ключи (details содержит список отсутствующих ключей).
- `invalid_values` -- файл локализации содержит нестроковые значения (details содержит список невалидных ключей).

## Валидация локалей

Файл: `app/src/core/localeValidator.js`

**Сигнатура**

```js
validateLocaleData(data) => { valid: boolean, error?: string, missingKeys?: string[], invalidKeys?: string[] }
```

**Правила валидации**

1. Данные должны быть непустым объектом.
2. Все обязательные ключи должны присутствовать.
3. Все значения должны быть строками.

**Обязательные ключи**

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
