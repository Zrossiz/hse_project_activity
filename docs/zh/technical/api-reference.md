# 核心 API 参考

本节描述计算接口以及 UI 使用的 IPC 通道。

## calcSqrt (核心)

文件: `app/src/core/sqrt.js`

**签名**

```js
calcSqrt({ xRaw, mode = "real", precision = 50 }) => { ok, result? , error? }
```

**参数**

- `xRaw` (string): 数值字面量字符串: 十进制格式 (点或逗号), 支持科学计数法 (`1e50`), 以及 `0b`/`0o`/`0x` 前缀的二进制/八进制/十六进制表示。表达式不支持。
- `mode` ("real" | "complex"): 计算模式。
- `precision` (number): 有效数字, 范围 5-200。

**返回**

- `{ ok: true, result: string }` -- 成功。
- `{ ok: false, error: string }` -- 失败。

**错误码**

- `empty_input` -- 空输入。
- `negative_real` -- 实数模式下输入为负数。
- `parse_or_calc` -- 解析或计算失败。

## IPC 通道 (renderer -> main)

文件: `app/src/main.js`

### `calc-sqrt`

**请求**

```js
{ xRaw: string, mode: "real" | "complex", precision: number }
```

**响应**

```js
{ ok: true, result: string }
// 或
{ ok: false, error: "empty_input" | "negative_real" | "parse_or_calc" }
```

### `list-locales`

**响应**

```js
["en", "ru", ...]
```

返回内置语言与用户导入语言的合并列表。同名时以用户语言为准。

### `read-locale`

**请求**

```js
"en"
```

**响应**

```js
{ ok: true, data: { ... } }
// 或
{ ok: false, error: "not_found" }
```

优先从 `userData/locales/` 读取, 若不存在则读取 `app/locales/`。

### `import-locale-json`

**请求**

无需参数（打开文件选择对话框）。

**响应**

```js
{ ok: true, lang: string }
// 或
{ ok: false, error: string, details?: string[] }
```

成功后语言会保存到 `userData/locales/`, 并立即可用。

**错误码**

- `canceled` -- 用户取消了文件选择。
- `read_error` -- 无法读取选中的文件。
- `invalid_json` -- 文件不是有效的 JSON。
- `missing_keys` -- 语言文件缺少必需的键（details 包含缺失键的列表）。
- `invalid_values` -- 语言文件包含非字符串值（details 包含无效键的列表）。

## 语言验证

文件: `app/src/core/localeValidator.js`

**签名**

```js
validateLocaleData(data) => { valid: boolean, error?: string, missingKeys?: string[], invalidKeys?: string[] }
```

**验证规则**

1. 数据必须是非空对象。
2. 所有必需的键必须存在。
3. 所有值必须是字符串。

**必需的键**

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
