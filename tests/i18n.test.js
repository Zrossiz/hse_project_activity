const en = require("../locales/en.json");
const ru = require("../locales/ru.json");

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

  test("Locales structure compatibility", () => {
    const enKeys = Object.keys(en);
    const ruKeys = Object.keys(ru);
    expect(enKeys.sort()).toEqual(ruKeys.sort());
  });

});
