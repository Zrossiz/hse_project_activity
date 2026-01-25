const en = require("../locales/en.json");
const ru = require("../locales/ru.json");
const zh = require("../locales/zh.json");
const { validateLocaleData, REQUIRED_LOCALE_KEYS } = require("../src/core/localeValidator");

describe("Localization files", () => {

  test("English locale has required keys", () => {
    expect(en).toHaveProperty("title");
    expect(en).toHaveProperty("btnCalc");
    expect(en).toHaveProperty("errEmpty");
  });

  test("Russian locale has required keys", () => {
    expect(ru).toHaveProperty("title");
    expect(ru).toHaveProperty("btnCalc");
    expect(ru).toHaveProperty("errEmpty");
  });

  test("Chinese locale has required keys", () => {
    expect(zh).toHaveProperty("title");
    expect(zh).toHaveProperty("btnCalc");
    expect(zh).toHaveProperty("errEmpty");
  });

  test("Locales structure compatibility", () => {
    const enKeys = Object.keys(en);
    const ruKeys = Object.keys(ru);
    const zhKeys = Object.keys(zh);
    expect(enKeys.sort()).toEqual(ruKeys.sort());
    expect(enKeys.sort()).toEqual(zhKeys.sort());
  });

});

describe("Locale validation", () => {

  test("Valid locale passes validation", () => {
    const result = validateLocaleData(en);
    expect(result.valid).toBe(true);
  });

  test("All built-in locales pass validation", () => {
    expect(validateLocaleData(en).valid).toBe(true);
    expect(validateLocaleData(ru).valid).toBe(true);
    expect(validateLocaleData(zh).valid).toBe(true);
  });

  test("Validation rejects non-object data", () => {
    expect(validateLocaleData(null).valid).toBe(false);
    expect(validateLocaleData(null).error).toBe("invalid_json");
    
    expect(validateLocaleData("string").valid).toBe(false);
    expect(validateLocaleData(123).valid).toBe(false);
    expect(validateLocaleData(undefined).valid).toBe(false);
  });

  test("Validation rejects JSON with missing required keys", () => {
    const incomplete = { lang: "test", title: "Test" };
    const result = validateLocaleData(incomplete);
    
    expect(result.valid).toBe(false);
    expect(result.error).toBe("missing_keys");
    expect(result.missingKeys).toBeDefined();
    expect(result.missingKeys.length).toBeGreaterThan(0);
    expect(result.missingKeys).toContain("btnCalc");
  });

  test("Validation rejects JSON with non-string values", () => {
    const withNumber = { ...en, title: 123 };
    const result = validateLocaleData(withNumber);
    
    expect(result.valid).toBe(false);
    expect(result.error).toBe("invalid_values");
    expect(result.invalidKeys).toContain("title");
  });

  test("Validation rejects JSON with null values", () => {
    const withNull = { ...en, title: null };
    const result = validateLocaleData(withNull);
    
    expect(result.valid).toBe(false);
    expect(result.error).toBe("invalid_values");
  });

  test("Validation rejects JSON with array values", () => {
    const withArray = { ...en, title: ["Test"] };
    const result = validateLocaleData(withArray);
    
    expect(result.valid).toBe(false);
    expect(result.error).toBe("invalid_values");
  });

  test("REQUIRED_LOCALE_KEYS contains essential keys", () => {
    expect(REQUIRED_LOCALE_KEYS).toContain("lang");
    expect(REQUIRED_LOCALE_KEYS).toContain("title");
    expect(REQUIRED_LOCALE_KEYS).toContain("btnCalc");
    expect(REQUIRED_LOCALE_KEYS).toContain("errEmpty");
    expect(REQUIRED_LOCALE_KEYS).toContain("errMissingKeys");
    expect(REQUIRED_LOCALE_KEYS).toContain("errInvalidValues");
  });

});
