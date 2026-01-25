function showError(msg) {
  document.getElementById("error").textContent = msg || "";
}

function setOutput(text) {
  document.getElementById("output").textContent = text;
}

async function applyLanguage(lang, save = true) {
  await I18N.load(lang);
  I18N.applyToDom();
  if (save) {
    I18N.savePreference(lang);
  }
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

// Обновить список языков в select
async function refreshLanguageList(languageSelect) {
  const langs = await window.api.listLocales();
  const currentValue = languageSelect.value;
  
  languageSelect.innerHTML = "";
  for (const l of langs) {
    const opt = document.createElement("option");
    opt.value = l;
    opt.textContent = l.toUpperCase();
    languageSelect.appendChild(opt);
  }
  
  // Восстановить выбранное значение если оно есть в списке
  if (langs.includes(currentValue)) {
    languageSelect.value = currentValue;
  }
  
  return langs;
}

// Обработка импорта языка
async function handleImportLanguage(languageSelect) {
  showError("");
  
  const res = await window.api.importLocaleJson();
  
  if (!res.ok) {
    if (res.error === "canceled") {
      return; // Пользователь отменил выбор файла
    }
    
    const errorMessages = {
      invalid_json: I18N.t("errInvalidJson"),
      missing_keys: I18N.t("errMissingKeys"),
      invalid_values: I18N.t("errInvalidValues"),
      read_error: I18N.t("errReadError")
    };
    
    let msg = errorMessages[res.error] || I18N.t("errImportFailed");
    
    // Добавить детали об отсутствующих или невалидных ключах
    if (res.details && res.details.length > 0) {
      msg += ` (${res.details.slice(0, 5).join(", ")}${res.details.length > 5 ? "..." : ""})`;
    }
    
    showError(msg);
    return;
  }
  
  // Успешный импорт: обновить список и переключиться на новый язык
  await refreshLanguageList(languageSelect);
  languageSelect.value = res.lang;
  await applyLanguage(res.lang);
}

document.addEventListener("DOMContentLoaded", async () => {
  const languageSelect = document.getElementById("languageSelect");
  const btnCalc = document.getElementById("btnCalc");
  const btnImportLang = document.getElementById("btnImportLang");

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

  // Приоритет: сохранённый язык > английский > первый доступный
  const savedLang = I18N.loadPreference();
  const defaultLang = (savedLang && langs.includes(savedLang)) 
    ? savedLang 
    : (langs.includes("en") ? "en" : langs[0]);
  
  languageSelect.value = defaultLang;
  await applyLanguage(defaultLang, false); // не сохраняем повторно при инициализации

  languageSelect.addEventListener("change", async () => {
    await applyLanguage(languageSelect.value);
  });

  btnCalc.addEventListener("click", calculate);
  
  // Обработчик импорта языка
  btnImportLang.addEventListener("click", () => handleImportLanguage(languageSelect));
});
