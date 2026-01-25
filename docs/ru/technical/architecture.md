# Архитектура

Проект -- приложение на Electron. Основные компоненты: главный процесс, рендерер, прелоад и модуль вычислений.

## Общая архитектура

```mermaid
graph TB
    subgraph Electron["Electron-приложение"]
        subgraph Main["Главный процесс"]
            M[main.js]
            LC[Менеджер локализаций]
            CALC[Калькулятор Sqrt]
            M --> LC
            M --> CALC
        end
        
        subgraph Renderer["Процесс рендерера"]
            HTML[index.html]
            RJS[renderer.js]
            I18N[i18n.js]
            CSS[styles.css]
            HTML --> RJS
            RJS --> I18N
        end
        
        subgraph Preload["Preload-скрипт"]
            P[preload.js]
            API[window.api]
            P --> API
        end
    end
    
    subgraph Core["Основные модули"]
        SQRT[sqrt.js]
    end
    
    subgraph Resources["Ресурсы"]
        LOC[locales/*.json]
    end
    
    RJS <-->|"IPC через contextBridge"| P
    P <-->|"ipcRenderer/ipcMain"| M
    CALC --> SQRT
    LC --> LOC
    
    style Main fill:#e1f5fe
    style Renderer fill:#fff3e0
    style Preload fill:#f3e5f5
    style Core fill:#e8f5e9
    style Resources fill:#fce4ec
```

## Модули

- Главный процесс: `app/src/main.js`
  - Создаёт окно приложения.
  - Обрабатывает IPC-запросы.
  - Загружает локализации и выполняет вычисления.

- Прелоад: `app/src/preload.js`
  - Экспортирует безопасный API в `window.api`.
  - Включён `contextIsolation` и отключён `nodeIntegration`.

- Рендерер: `app/src/renderer/*`
  - `index.html` -- разметка интерфейса.
  - `renderer.js` -- логика UI и вызовы API.
  - `i18n.js` -- загрузка словарей и подстановка текста.

- Модуль вычислений: `app/src/core/sqrt.js`
  - Чистая функция вычисления sqrt.
  - Используется в тестах и может переиспользоваться.

- Валидация локалей: `app/src/core/localeValidator.js`
  - Проверяет наличие обязательных ключей и типы значений при импорте JSON.

- Локализации: `app/locales/*.json`
  - JSON-словари с текстами интерфейса и ошибками.

- Пользовательские локали: `userData/locales/*.json`
  - Сохраняются при импорте и имеют приоритет над встроенными.

- Тесты: `app/tests/*`
  - Проверяют вычисления и корректность локализаций.

## Поток данных

```mermaid
sequenceDiagram
    participant U as Пользователь
    participant UI as Рендерер (UI)
    participant P as Preload
    participant M as Главный процесс
    participant C as Калькулятор
    
    U->>UI: Ввод числа и нажатие "Вычислить"
    UI->>UI: Валидация ввода
    UI->>P: window.api.calcSqrt({xRaw, mode, precision})
    P->>M: ipcRenderer.invoke('calc-sqrt', payload)
    M->>M: Парсинг и валидация
    M->>C: math.sqrt(x)
    C-->>M: результат (BigNumber)
    M-->>P: {ok: true, result}
    P-->>UI: Объект ответа
    UI->>UI: Отображение результата или ошибки
    UI-->>U: Показ вывода
```

## IPC-каналы связи

```mermaid
flowchart LR
    subgraph Renderer["Процесс рендерера"]
        R[renderer.js]
    end
    
    subgraph Bridge["Context Bridge"]
        API[window.api]
    end
    
    subgraph Main["Главный процесс"]
        H1[обработчик calc-sqrt]
        H2[обработчик list-locales]
        H3[обработчик read-locale]
        H4[обработчик import-locale-json]
    end
    
    R --> API
    API -->|"calcSqrt()"| H1
    API -->|"listLocales()"| H2
    API -->|"readLocale(lang)"| H3
    API -->|"importLocaleJSON()"| H4
    
    H1 -->|"результат/ошибка"| API
    H2 -->|"['en','ru','zh']"| API
    H3 -->|"данные локали"| API
    H4 -->|"статус импорта"| API
```

## Структура проекта

```mermaid
graph TD
    ROOT[hse_project_activity]
    ROOT --> APP[app/]
    ROOT --> DOCS[docs/]
    ROOT --> GH[.github/]
    
    APP --> SRC[src/]
    APP --> LOCALES[locales/]
    APP --> TESTS[tests/]
    APP --> PKG[package.json]
    
    SRC --> MAIN[main.js]
    SRC --> PRELOAD[preload.js]
    SRC --> CORE[core/]
    SRC --> REND[renderer/]
    
    CORE --> SQRT[sqrt.js]
    
    REND --> HTML[index.html]
    REND --> RJS[renderer.js]
    REND --> I18N[i18n.js]
    REND --> CSS[styles.css]
    
    LOCALES --> EN[en.json]
    LOCALES --> RU[ru.json]
    LOCALES --> ZH[zh.json]
    
    DOCS --> DEN[en/]
    DOCS --> DRU[ru/]
    DOCS --> DZH[zh/]
    
    GH --> WF[workflows/]
    WF --> REL[release.yml]
    
    style ROOT fill:#f5f5f5
    style SRC fill:#e3f2fd
    style REND fill:#fff8e1
    style LOCALES fill:#fce4ec
    style DOCS fill:#e8f5e9
```

## Модель безопасности

```mermaid
flowchart TB
    subgraph Unsafe["Небезопасная зона"]
        WEB[Веб-контент]
    end
    
    subgraph Sandbox["Песочница рендерера"]
        UI[Пользовательский интерфейс]
        JS[JavaScript]
    end
    
    subgraph Bridge["Context Bridge"]
        API["window.api<br/>(ограниченные методы)"]
    end
    
    subgraph Trusted["Доверенная зона (Node.js)"]
        MAIN[Главный процесс]
        FS[Файловая система]
        IPC[IPC-обработчики]
    end
    
    WEB -.->|"заблокировано"| MAIN
    UI --> JS
    JS -->|"только разрешённые методы"| API
    API -->|"ipcRenderer.invoke"| IPC
    IPC --> MAIN
    MAIN --> FS
    
    style Unsafe fill:#ffcdd2
    style Sandbox fill:#fff9c4
    style Bridge fill:#c8e6c9
    style Trusted fill:#bbdefb
```

## Логика вычислений (вещественный vs комплексный режим)

```mermaid
flowchart TD
    START([Вход: x, mode, precision]) --> PARSE[Парсинг числа]
    PARSE --> CHECK{x < 0?}
    
    CHECK -->|Нет| REAL_CALC[Вычисление √x]
    CHECK -->|Да| MODE{Режим?}
    
    MODE -->|real| ERROR[Ошибка:<br/>negative_real]
    MODE -->|complex| COMPLEX[Преобразование в комплексное:<br/>x + 0i]
    
    COMPLEX --> COMPLEX_CALC["Вычисление √(x+0i)"]
    COMPLEX_CALC --> FORMAT_C[Форматирование: ai]
    
    REAL_CALC --> FORMAT_R[Форматирование результата]
    
    FORMAT_R --> RESULT([Возврат результата])
    FORMAT_C --> RESULT
    ERROR --> RESULT
    
    style START fill:#e1f5fe
    style RESULT fill:#c8e6c9
    style ERROR fill:#ffcdd2
```
