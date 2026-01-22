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

### `import-locale-json`

**Запрос**

Без параметров (открывается диалог выбора файла).

**Ответ**

```js
{ ok: true, lang: string }
// или
{ ok: false, error: "canceled" | "invalid_json" }
```
