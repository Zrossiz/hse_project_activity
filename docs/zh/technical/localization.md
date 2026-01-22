# 本地化

界面通过 `app/locales/` 下的 JSON 文件进行本地化。

## 文件格式

最小结构:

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

**要求**

- 所有语言必须具有相同的键集合。
- 语言代码来自文件名。通过界面导入时, 如果 JSON 中有 `lang` 字段则优先使用, 否则使用文件名。
- 文件必须是有效的 UTF-8 JSON。

## 添加语言

### 开发模式

1. 以 `app/locales/en.json` 为模板创建 `xx.json`。
2. 放入 `app/locales/`。
3. 重启应用后, 新语言会出现在列表中。

### 通过界面

1. 点击 "Import language JSON"。
2. 选择本地 JSON 文件。
3. 新语言会出现在列表中并自动启用。

## 检查

测试会验证各语言键一致性: `app/tests/i18n.test.js`。
