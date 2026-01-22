function showError(msg) {
  document.getElementById("error").textContent = msg || "";
}

function setOutput(text) {
  document.getElementById("output").textContent = text;
}

async function applyLanguage(lang) {
  await I18N.load(lang);
  I18N.applyToDom();
}

async function calculate() {
  const xRaw = document.getElementById("inputX").value;
  const mode = document.getElementById("mode").value;
  const precision = document.getElementById("precision").value;

  setOutput("—");
  showError("");

  const res = await window.api.calcSqrt({ xRaw, mode, precision });

  if (!res.ok) {
    const msg = {
      empty_input: I18N.t("errEmpty"),
      negative_real: I18N.t("errNegativeReal"),
      parse_or_calc: I18N.t("errParse")
    }[res.error] || I18N.t("errParse");

    showError(msg);
    return;
  }

  setOutput(res.result);
}

document.addEventListener("DOMContentLoaded", async () => {
  const languageSelect = document.getElementById("languageSelect");
  const btnImport = document.getElementById("btnImportLang");
  const btnCalc = document.getElementById("btnCalc");

  const langs = await window.api.listLocales();

  if (!langs.length) {
    showError("No locales found. Check /locales folder.");
    return;
  }

  languageSelect.innerHTML = "";
  for (const l of langs) {
    const opt = document.createElement("option");
    opt.value = l;
    opt.textContent = l.toUpperCase();
    languageSelect.appendChild(opt);
  }

  const defaultLang = langs.includes("en") ? "en" : langs[0];
  languageSelect.value = defaultLang;
  await applyLanguage(defaultLang);

  languageSelect.addEventListener("change", async () => {
    await applyLanguage(languageSelect.value);
  });

  btnImport.addEventListener("click", async () => {
    const res = await window.api.importLocaleJson();
    if (!res.ok) return;

    const newLang = res.lang;

    if (![...languageSelect.options].some(o => o.value === newLang)) {
      const opt = document.createElement("option");
      opt.value = newLang;
      opt.textContent = newLang.toUpperCase();
      languageSelect.appendChild(opt);
    }

    languageSelect.value = newLang;
    await applyLanguage(newLang);
  });

  btnCalc.addEventListener("click", calculate);
});
