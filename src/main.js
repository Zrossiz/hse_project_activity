const { app, BrowserWindow, dialog, ipcMain } = require("electron");
const path = require("path");
const fs = require("fs");

const { create, all } = require("mathjs");
const math = create(all, { number: "BigNumber", precision: 64 });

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
function getLocalesDir() {
  // В dev: app.getAppPath() указывает на корень проекта.
  // В dist: на app.asar. Но electron-builder мы добавим locales в files, так что будет доступно.
  return path.join(app.getAppPath(), "locales");
}

ipcMain.handle("list-locales", async () => {
  try {
    const dir = getLocalesDir();
    const files = fs.readdirSync(dir).filter(f => f.endsWith(".json"));
    return files.map(f => path.basename(f, ".json"));
  } catch (e) {
    return [];
  }
});

ipcMain.handle("read-locale", async (_evt, lang) => {
  try {
    const p = path.join(getLocalesDir(), `${lang}.json`);
    const raw = fs.readFileSync(p, "utf-8");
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
  const raw = fs.readFileSync(filePath, "utf-8");

  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    return { ok: false, error: "invalid_json" };
  }

  const lang =
    (typeof data.lang === "string" && data.lang.trim()) ||
    path.basename(filePath, ".json");

  const targetDir = getLocalesDir();
  if (!fs.existsSync(targetDir)) fs.mkdirSync(targetDir, { recursive: true });

  fs.writeFileSync(path.join(targetDir, `${lang}.json`), JSON.stringify(data, null, 2), "utf-8");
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
