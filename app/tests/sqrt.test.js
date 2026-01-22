const { calcSqrt } = require("../src/core/sqrt");

describe("Square root calculation", () => {

  test("sqrt(4) = 2", () => {
    const res = calcSqrt({ xRaw: "4" });
    expect(res.ok).toBe(true);
    expect(res.result.startsWith("2")).toBe(true);
  });

  test("sqrt(0) = 0", () => {
    const res = calcSqrt({ xRaw: "0" });
    expect(res.ok).toBe(true);
    expect(res.result).toBe("0");
  });

  test("negative number in real mode → error", () => {
    const res = calcSqrt({ xRaw: "-9", mode: "real" });
    expect(res.ok).toBe(false);
    expect(res.error).toBe("negative_real");
  });

  test("negative number in complex mode", () => {
    const res = calcSqrt({ xRaw: "-9", mode: "complex" });
    expect(res.ok).toBe(true);
    expect(res.result.includes("i")).toBe(true);
  });

  test("big number support", () => {
    const res = calcSqrt({ xRaw: "1e50" });
    expect(res.ok).toBe(true);
  });

  test("comma as decimal separator", () => {
    const res = calcSqrt({ xRaw: "2,25" });
    expect(res.ok).toBe(true);
    expect(res.result.startsWith("1.5")).toBe(true);
  });

  test("empty input", () => {
    const res = calcSqrt({ xRaw: "" });
    expect(res.ok).toBe(false);
    expect(res.error).toBe("empty_input");
  });

  test("invalid input", () => {
    const res = calcSqrt({ xRaw: "abc" });
    expect(res.ok).toBe(false);
    expect(res.error).toBe("parse_or_calc");
  });

});
