const I18N = (() => {
  let dict = {};
  let currentLang = null;

  function t(key) {
    return dict?.[key] ?? key;
  }

  function getCurrentLang() {
    return currentLang;
  }

  async function load(lang) {
    const res = await window.api.readLocale(lang);
    if (!res.ok) throw new Error("locale_not_found");
    dict = res.data;
    currentLang = lang;
  }

  function applyToDom() {
    // Обновляем атрибут lang на html для корректной работы браузера
    document.documentElement.lang = currentLang || "en";

    // Маппинг id элементов -> ключей перевода (textContent)
    const textMap = {
      title: "title",
      lblLanguage: "lblLanguage",
      btnImportLang: "btnImportLang",
      lblInput: "lblInput",
      lblMode: "lblMode",
      optReal: "optReal",
      optComplex: "optComplex",
      lblPrecision: "lblPrecision",
      btnCalc: "btnCalc",
      lblResult: "lblResult",
      footerNote: "footerNote"
    };

    for (const [id, key] of Object.entries(textMap)) {
      const el = document.getElementById(id);
      if (el) el.textContent = t(key);
    }

    // Маппинг id элементов -> ключей перевода (placeholder)
    const placeholderMap = {
      inputX: "placeholderX"
    };

    for (const [id, key] of Object.entries(placeholderMap)) {
      const el = document.getElementById(id);
      if (el && dict[key]) el.placeholder = t(key);
    }
  }

  // Сохранение выбранного языка в localStorage
  function savePreference(lang) {
    try {
      localStorage.setItem("preferredLanguage", lang);
    } catch (e) {
      // localStorage может быть недоступен
    }
  }

  // Загрузка сохранённого языка из localStorage
  function loadPreference() {
    try {
      return localStorage.getItem("preferredLanguage");
    } catch (e) {
      return null;
    }
  }

  return { t, load, applyToDom, getCurrentLang, savePreference, loadPreference };
})();
