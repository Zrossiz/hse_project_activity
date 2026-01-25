// Обязательные ключи для валидации локализации
const REQUIRED_LOCALE_KEYS = [
  "lang", "title", "lblLanguage", "btnImportLang",
  "lblInput", "lblMode", "optReal", "optComplex",
  "lblPrecision", "btnCalc", "lblResult", "footerNote",
  "errEmpty", "errNegativeReal", "errParse", "placeholderX",
  "errInvalidJson", "errMissingKeys", "errInvalidValues",
  "errReadError", "errImportFailed"
];

/**
 * Валидация данных локализации
 * @param {any} data - данные для валидации
 * @returns {{ valid: boolean, error?: string, missingKeys?: string[], invalidKeys?: string[] }}
 */
function validateLocaleData(data) {
  if (typeof data !== "object" || data === null) {
    return { valid: false, error: "invalid_json" };
  }

  // Проверка наличия всех обязательных ключей
  const missingKeys = REQUIRED_LOCALE_KEYS.filter(key => !(key in data));
  if (missingKeys.length > 0) {
    return { valid: false, error: "missing_keys", missingKeys };
  }

  // Проверка что все значения - строки
  const invalidKeys = Object.keys(data).filter(key => typeof data[key] !== "string");
  if (invalidKeys.length > 0) {
    return { valid: false, error: "invalid_values", invalidKeys };
  }

  return { valid: true };
}

module.exports = { validateLocaleData, REQUIRED_LOCALE_KEYS };
