const { create, all } = require("mathjs");

const math = create(all, {
  number: "BigNumber",
  precision: 64
});

function calcSqrt({ xRaw, mode = "real", precision = 50 }) {
  const prec = Math.max(5, Math.min(200, Number(precision) || 50));
  math.config({ precision: prec });

  if (typeof xRaw !== "string" || !xRaw.trim()) {
    return { ok: false, error: "empty_input" };
  }

  try {
    const normalized = xRaw.trim().replace(",", ".");
    const x = math.bignumber(normalized);

    if (mode === "real" && math.smaller(x, 0)) {
      return { ok: false, error: "negative_real" };
    }

    let result;
    if (mode === "complex" && math.smaller(x, 0)) {
      result = math.sqrt(math.complex(x, 0));
    } else {
      result = math.sqrt(x);
    }

    return { ok: true, result: result.toString() };
  } catch {
    return { ok: false, error: "parse_or_calc" };
  }
}

module.exports = { calcSqrt };
