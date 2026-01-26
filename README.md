## Special thanks / Благодарности

- Chinese localization / Перевод на китайский -- наш друг 邵景澄 (Shào Jǐngchéng)

# Sqrt Product

Sqrt Product -- приложение на Electron для вычисления квадратного корня с высокой точностью. Поддерживаются вещественный и комплексный режимы, а интерфейс локализуется через JSON-файлы.

## Возможности

- Вещественные и комплексные вычисления sqrt
- Высокая точность (5-200 значимых цифр)
- Ввод с точкой или запятой
- Локализация через JSON и импорт языков из интерфейса
- Импорт нового языка на лету (без перезапуска), с сохранением в профиле пользователя
- Готовые релизы для Windows, macOS и Linux

## Установка

### Готовые релизы

Скачайте сборку для своей ОС и установите приложение:

- Windows: установщик NSIS
- macOS: DMG
- Linux: AppImage

### Запуск из исходников (для разработки)

```bash
cd app
npm install
npm run dev
```

## Сборка дистрибутива (при необходимости)

```bash
cd app
npm install
npm run dist
```

Готовые сборки появятся в `app/dist`.

## Тесты

```bash
cd app
npm test
```

## Документация

- Русская: `docs/ru/index.md`
- English: `docs/en/index.md`
- 中文: `docs/zh/index.md`
 - for reading: https://markoff220.github.io/sqrt_product_docs/
## Структура проекта

```
app/
  src/
    core/           # вычисления
    renderer/       # UI
  locales/          # локализации
  tests/            # тесты
  package.json
  electron-builder.json
```

---

# Sqrt Product (English)

Sqrt Product is an Electron app for high-precision square root calculations. It supports real and complex modes, with UI localization via JSON files.

## Features

- Real and complex sqrt calculations
- High precision (5-200 significant digits)
- Input with dot or comma
- JSON-based localization with in-app import
- Import new languages at runtime (no restart), persisted in the user profile
- Prebuilt releases for Windows, macOS, and Linux

## Installation

### Prebuilt releases

Download the build for your OS and install it:

- Windows: NSIS installer
- macOS: DMG
- Linux: AppImage

### Run from source (development)

```bash
cd app
npm install
npm run dev
```

## Build a distributable (if needed)

```bash
cd app
npm install
npm run dist
```

Build outputs are placed in `app/dist`.

## Tests

```bash
cd app
npm test
```

## Documentation

- Russian: `docs/ru/index.md`
- English: `docs/en/index.md`
- Chinese: `docs/zh/index.md`

## Project structure

```
app/
  src/
    core/           # calculations
    renderer/       # UI
  locales/          # localizations
  tests/            # tests
  package.json
  electron-builder.json
```
