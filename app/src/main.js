const { app, BrowserWindow, dialog, ipcMain } = require("electron");
const path = require("path");
const fs = require("fs");

const { create, all } = require("mathjs");
const math = create(all, { number: "BigNumber", precision: 64 });

const { validateLocaleData } = require("./core/localeValidator");

function createWindow() {
  const win = new BrowserWindow({
    width: 900,
    height: 650,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.loadFile(path.join(__dirname, "renderer", "index.html"));
}

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

// --- locales helpers ---

// Встроенные локали (внутри app.asar в production)
function getBuiltinLocalesDir() {
  return path.join(app.getAppPath(), "locales");
}

// Пользовательские локали (в userData, доступны для записи)
function getUserLocalesDir() {
  return path.join(app.getPath("userData"), "locales");
}

// Получить список файлов локализации из директории
function getLocalesFromDir(dir) {
  try {
    if (!fs.existsSync(dir)) return [];
    return fs.readdirSync(dir)
      .filter(f => f.endsWith(".json"))
      .map(f => path.basename(f, ".json"));
  } catch {
    return [];
  }
}

ipcMain.handle("list-locales", async () => {
  // Объединяем встроенные и пользовательские локали
  const builtinLocales = getLocalesFromDir(getBuiltinLocalesDir());
  const userLocales = getLocalesFromDir(getUserLocalesDir());
  
  // Пользовательские локали могут переопределять встроенные
  const allLocales = [...new Set([...builtinLocales, ...userLocales])];
  return allLocales.sort();
});

ipcMain.handle("read-locale", async (_evt, lang) => {
  // Сначала ищем в пользовательских локалях (приоритет)
  const userPath = path.join(getUserLocalesDir(), `${lang}.json`);
  const builtinPath = path.join(getBuiltinLocalesDir(), `${lang}.json`);
  
  const localePath = fs.existsSync(userPath) ? userPath : builtinPath;
  
  try {
    const raw = fs.readFileSync(localePath, "utf-8");
    return { ok: true, data: JSON.parse(raw) };
  } catch {
    return { ok: false, error: "not_found" };
  }
});

ipcMain.handle("import-locale-json", async () => {
  const res = await dialog.showOpenDialog({
    title: "Import locale JSON",
    filters: [{ name: "JSON", extensions: ["json"] }],
    properties: ["openFile"]
  });
  if (res.canceled || !res.filePaths?.[0]) return { ok: false, error: "canceled" };

  const filePath = res.filePaths[0];
  let raw;
  try {
    raw = fs.readFileSync(filePath, "utf-8");
  } catch {
    return { ok: false, error: "read_error" };
  }

  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    return { ok: false, error: "invalid_json" };
  }

  // Валидация структуры локализации
  const validation = validateLocaleData(data);
  if (!validation.valid) {
    return { 
      ok: false, 
      error: validation.error,
      details: validation.missingKeys || validation.invalidKeys
    };
  }

  const lang = data.lang.trim() || path.basename(filePath, ".json");

  // Сохраняем в пользовательскую директорию (userData)
  const targetDir = getUserLocalesDir();
  if (!fs.existsSync(targetDir)) fs.mkdirSync(targetDir, { recursive: true });

  fs.writeFileSync(
    path.join(targetDir, `${lang}.json`),
    JSON.stringify(data, null, 2),
    "utf-8"
  );
  return { ok: true, lang };
});

// --- sqrt ---
ipcMain.handle("calc-sqrt", async (_evt, payload) => {
  const { xRaw, mode, precision } = payload ?? {};

  try {
    const prec = Math.max(5, Math.min(200, Number(precision) || 50));
    math.config({ precision: prec });

    if (typeof xRaw !== "string" || !xRaw.trim()) {
      return { ok: false, error: "empty_input" };
    }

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
});
