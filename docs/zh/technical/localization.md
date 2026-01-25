# 本地化

界面通过 `app/locales/` 下的 JSON 文件进行本地化。

## 文件格式

最小结构:

```json
{
  "lang": "zh",
  "title": "平方根计算器",
  "lblLanguage": "语言",
  "btnImportLang": "导入语言 JSON",
  "lblInput": "输入 x",
  "placeholderX": "例如 2, -9, 1e50",
  "lblMode": "模式",
  "optReal": "实数",
  "optComplex": "复数",
  "lblPrecision": "精度（位数）",
  "btnCalc": "计算",
  "lblResult": "结果",
  "footerNote": "...",
  "errEmpty": "请输入一个数字。",
  "errNegativeReal": "...",
  "errParse": "...",
  "errInvalidJson": "无效的 JSON 文件格式。",
  "errMissingKeys": "语言文件缺少必需的键。",
  "errInvalidValues": "所有值必须是字符串。",
  "errReadError": "无法读取文件。",
  "errImportFailed": "导入语言文件失败。"
}
```

**要求**

- 所有语言必须具有相同的键集合。
- 语言代码来自文件名。通过界面导入时, 若 JSON 中包含 `lang` 字段则优先使用, 否则使用文件名。
- 文件必须是有效的 UTF-8 JSON。
- 语言文件中的所有值必须是字符串。

## 存储

- **内置语言**: 与应用程序一起打包在 `app/locales/` 中（生产环境中只读）。
- **用户语言**: 存储在用户数据目录（`userData/locales/`）中，在应用重启之间保持。

具有相同语言代码的用户语言优先于内置语言。

## 添加语言

### 开发模式

1. 以 `app/locales/en.json` 为模板创建 `xx.json`。
2. 放入 `app/locales/`。
3. 重启应用后，新语言会出现在列表中。

### 通过界面

1. 点击"导入语言 JSON"按钮。
2. 选择本地 JSON 文件。
3. 文件会被验证是否包含必需的键和正确的值类型。
4. 如果验证通过，语言会被保存到用户数据中并立即启用，无需重启。
5. 导入的语言会在应用重启后保持可用。

## 验证

导入语言文件时会执行以下检查：

1. **JSON 语法**: 文件必须是有效的 JSON。
2. **必需的键**: 所有必需的键必须存在（见上述文件格式）。
3. **值类型**: 所有值必须是字符串。

如果验证失败，会显示错误消息，说明缺少哪些键或哪些值无效。

## 检查

测试会验证各语言键一致性和验证功能是否正常工作: `app/tests/i18n.test.js`。
