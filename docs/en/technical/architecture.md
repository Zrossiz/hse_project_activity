# Architecture

The project is a desktop Electron app. The main parts are the main process, renderer, preload, and the calculation core.

## High-Level Architecture

```mermaid
graph TB
    subgraph Electron["Electron Application"]
        subgraph Main["Main Process"]
            M[main.js]
            LC[Locale Manager]
            CALC[Sqrt Calculator]
            M --> LC
            M --> CALC
        end
        
        subgraph Renderer["Renderer Process"]
            HTML[index.html]
            RJS[renderer.js]
            I18N[i18n.js]
            CSS[styles.css]
            HTML --> RJS
            RJS --> I18N
        end
        
        subgraph Preload["Preload Script"]
            P[preload.js]
            API[window.api]
            P --> API
        end
    end
    
    subgraph Core["Core Modules"]
        SQRT[sqrt.js]
    end
    
    subgraph Resources["Resources"]
        LOC[locales/*.json]
    end
    
    RJS <-->|"IPC via contextBridge"| P
    P <-->|"ipcRenderer/ipcMain"| M
    CALC --> SQRT
    LC --> LOC
    
    style Main fill:#e1f5fe
    style Renderer fill:#fff3e0
    style Preload fill:#f3e5f5
    style Core fill:#e8f5e9
    style Resources fill:#fce4ec
```

## Modules

- Main process: `app/src/main.js`
  - Creates the application window.
  - Handles IPC requests.
  - Manages localization and sqrt calculation.

- Preload: `app/src/preload.js`
  - Exposes a safe API on `window.api`.
  - Uses `contextIsolation: true` and disables `nodeIntegration`.

- Renderer: `app/src/renderer/*`
  - `index.html` -- UI markup.
  - `renderer.js` -- UI logic and API calls.
  - `i18n.js` -- dictionary loading and DOM updates.

- Calculation core: `app/src/core/sqrt.js`
  - Pure sqrt calculation function.
  - Used in tests and reusable in other modules.

- Locale validation: `app/src/core/localeValidator.js`
  - Checks required keys and value types when importing JSON.

- Locales: `app/locales/*.json`
  - JSON dictionaries for UI and error messages.

- User locales: `userData/locales/*.json`
  - Saved on import and override built-in locales with the same code.

- Tests: `app/tests/*`
  - Verifies calculations and locale completeness.

## Data Flow

```mermaid
sequenceDiagram
    participant U as User
    participant UI as Renderer (UI)
    participant P as Preload
    participant M as Main Process
    participant C as Calculator
    
    U->>UI: Enter number & click Calculate
    UI->>UI: Validate input
    UI->>P: window.api.calcSqrt({xRaw, mode, precision})
    P->>M: ipcRenderer.invoke('calc-sqrt', payload)
    M->>M: Parse & validate input
    M->>C: math.sqrt(x)
    C-->>M: result (BigNumber)
    M-->>P: {ok: true, result}
    P-->>UI: Response object
    UI->>UI: Display result or error
    UI-->>U: Show output
```

## IPC Communication Channels

```mermaid
flowchart LR
    subgraph Renderer["Renderer Process"]
        R[renderer.js]
    end
    
    subgraph Bridge["Context Bridge"]
        API[window.api]
    end
    
    subgraph Main["Main Process"]
        H1[calc-sqrt handler]
        H2[list-locales handler]
        H3[read-locale handler]
        H4[import-locale-json handler]
    end
    
    R --> API
    API -->|"calcSqrt()"| H1
    API -->|"listLocales()"| H2
    API -->|"readLocale(lang)"| H3
    API -->|"importLocaleJSON()"| H4
    
    H1 -->|"result/error"| API
    H2 -->|"['en','ru','zh']"| API
    H3 -->|"locale data"| API
    H4 -->|"import status"| API
```

## Project Structure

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

## Security Model

```mermaid
flowchart TB
    subgraph Unsafe["Untrusted Zone"]
        WEB[Web Content]
    end
    
    subgraph Sandbox["Sandboxed Renderer"]
        UI[User Interface]
        JS[JavaScript]
    end
    
    subgraph Bridge["Context Bridge"]
        API["window.api<br/>(limited methods)"]
    end
    
    subgraph Trusted["Trusted Zone (Node.js)"]
        MAIN[Main Process]
        FS[File System]
        IPC[IPC Handlers]
    end
    
    WEB -.->|"blocked"| MAIN
    UI --> JS
    JS -->|"only exposed methods"| API
    API -->|"ipcRenderer.invoke"| IPC
    IPC --> MAIN
    MAIN --> FS
    
    style Unsafe fill:#ffcdd2
    style Sandbox fill:#fff9c4
    style Bridge fill:#c8e6c9
    style Trusted fill:#bbdefb
```

## Calculation Flow (Real vs Complex Mode)

```mermaid
flowchart TD
    START([Input: x, mode, precision]) --> PARSE[Parse number]
    PARSE --> CHECK{x < 0?}
    
    CHECK -->|No| REAL_CALC[Calculate √x]
    CHECK -->|Yes| MODE{Mode?}
    
    MODE -->|real| ERROR[Return error:<br/>negative_real]
    MODE -->|complex| COMPLEX[Convert to Complex:<br/>x + 0i]
    
    COMPLEX --> COMPLEX_CALC["Calculate √(x+0i)"]
    COMPLEX_CALC --> FORMAT_C[Format: ai]
    
    REAL_CALC --> FORMAT_R[Format result]
    
    FORMAT_R --> RESULT([Return result])
    FORMAT_C --> RESULT
    ERROR --> RESULT
    
    style START fill:#e1f5fe
    style RESULT fill:#c8e6c9
    style ERROR fill:#ffcdd2
```
