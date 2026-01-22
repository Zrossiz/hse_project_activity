const I18N = (() => {
  let dict = {};

  function t(key) {
    return dict?.[key] ?? key;
  }

  async function load(lang) {
    const res = await window.api.readLocale(lang);
    if (!res.ok) throw new Error("locale_not_found");
    dict = res.data;
  }

  function applyToDom() {
    const map = {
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

    for (const [id, key] of Object.entries(map)) {
      const el = document.getElementById(id);
      if (el) el.textContent = t(key);
    }
  }

  return { t, load, applyToDom };
})();
