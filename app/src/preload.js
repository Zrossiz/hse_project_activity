const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  importLocaleJson: () => ipcRenderer.invoke("import-locale-json"),
  readLocale: (lang) => ipcRenderer.invoke("read-locale", lang),
  listLocales: () => ipcRenderer.invoke("list-locales"),
  calcSqrt: (payload) => ipcRenderer.invoke("calc-sqrt", payload)
});
