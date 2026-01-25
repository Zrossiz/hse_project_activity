# 架构

本项目是 Electron 应用。主要部分包括主进程、渲染进程、preload 和计算核心。

## 高层架构

```mermaid
graph TB
    subgraph Electron["Electron 应用"]
        subgraph Main["主进程"]
            M[main.js]
            LC[本地化管理器]
            CALC[Sqrt 计算器]
            M --> LC
            M --> CALC
        end
        
        subgraph Renderer["渲染进程"]
            HTML[index.html]
            RJS[renderer.js]
            I18N[i18n.js]
            CSS[styles.css]
            HTML --> RJS
            RJS --> I18N
        end
        
        subgraph Preload["Preload 脚本"]
            P[preload.js]
            API[window.api]
            P --> API
        end
    end
    
    subgraph Core["核心模块"]
        SQRT[sqrt.js]
    end
    
    subgraph Resources["资源"]
        LOC[locales/*.json]
    end
    
    RJS <-->|"通过 contextBridge 的 IPC"| P
    P <-->|"ipcRenderer/ipcMain"| M
    CALC --> SQRT
    LC --> LOC
    
    style Main fill:#e1f5fe
    style Renderer fill:#fff3e0
    style Preload fill:#f3e5f5
    style Core fill:#e8f5e9
    style Resources fill:#fce4ec
```

## 模块

- 主进程: `app/src/main.js`
  - 创建应用窗口。
  - 处理 IPC 请求。
  - 负责本地化和 sqrt 计算。

- Preload: `app/src/preload.js`
  - 通过 `window.api` 暴露安全 API。
  - 启用 `contextIsolation` 并关闭 `nodeIntegration`。

- 渲染层: `app/src/renderer/*`
  - `index.html` -- UI 结构
  - `renderer.js` -- UI 逻辑与 API 调用
  - `i18n.js` -- 词典加载与 DOM 文本替换

- 计算核心: `app/src/core/sqrt.js`
  - 纯函数计算 sqrt。
  - 用于测试，也可被其他模块复用。

- 语言验证: `app/src/core/localeValidator.js`
  - 导入 JSON 时检查必需键和数值类型。

- 本地化: `app/locales/*.json`
  - UI 文本和错误信息的 JSON 词典。

- 用户语言: `userData/locales/*.json`
  - 导入后保存，优先于同名内置语言。

- 测试: `app/tests/*`
  - 验证计算和本地化键一致性。

## 数据流程

```mermaid
sequenceDiagram
    participant U as 用户
    participant UI as 渲染器 (UI)
    participant P as Preload
    participant M as 主进程
    participant C as 计算器
    
    U->>UI: 输入数字并点击计算
    UI->>UI: 验证输入
    UI->>P: window.api.calcSqrt({xRaw, mode, precision})
    P->>M: ipcRenderer.invoke('calc-sqrt', payload)
    M->>M: 解析和验证输入
    M->>C: math.sqrt(x)
    C-->>M: 结果 (BigNumber)
    M-->>P: {ok: true, result}
    P-->>UI: 响应对象
    UI->>UI: 显示结果或错误
    UI-->>U: 展示输出
```

## IPC 通信通道

```mermaid
flowchart LR
    subgraph Renderer["渲染进程"]
        R[renderer.js]
    end
    
    subgraph Bridge["Context Bridge"]
        API[window.api]
    end
    
    subgraph Main["主进程"]
        H1[calc-sqrt 处理器]
        H2[list-locales 处理器]
        H3[read-locale 处理器]
        H4[import-locale-json 处理器]
    end
    
    R --> API
    API -->|"calcSqrt()"| H1
    API -->|"listLocales()"| H2
    API -->|"readLocale(lang)"| H3
    API -->|"importLocaleJSON()"| H4
    
    H1 -->|"结果/错误"| API
    H2 -->|"['en','ru','zh']"| API
    H3 -->|"本地化数据"| API
    H4 -->|"导入状态"| API
```

## 项目结构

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

## 安全模型

```mermaid
flowchart TB
    subgraph Unsafe["不可信区域"]
        WEB[网页内容]
    end
    
    subgraph Sandbox["沙盒渲染器"]
        UI[用户界面]
        JS[JavaScript]
    end
    
    subgraph Bridge["Context Bridge"]
        API["window.api<br/>(受限方法)"]
    end
    
    subgraph Trusted["可信区域 (Node.js)"]
        MAIN[主进程]
        FS[文件系统]
        IPC[IPC 处理器]
    end
    
    WEB -.->|"已阻止"| MAIN
    UI --> JS
    JS -->|"仅暴露的方法"| API
    API -->|"ipcRenderer.invoke"| IPC
    IPC --> MAIN
    MAIN --> FS
    
    style Unsafe fill:#ffcdd2
    style Sandbox fill:#fff9c4
    style Bridge fill:#c8e6c9
    style Trusted fill:#bbdefb
```

## 计算流程（实数 vs 复数模式）

```mermaid
flowchart TD
    START([输入: x, mode, precision]) --> PARSE[解析数字]
    PARSE --> CHECK{x < 0?}
    
    CHECK -->|否| REAL_CALC[计算 √x]
    CHECK -->|是| MODE{模式?}
    
    MODE -->|real| ERROR[返回错误:<br/>negative_real]
    MODE -->|complex| COMPLEX[转换为复数:<br/>x + 0i]
    
    COMPLEX --> COMPLEX_CALC["计算 √(x+0i)"]
    COMPLEX_CALC --> FORMAT_C[格式化: ai]
    
    REAL_CALC --> FORMAT_R[格式化结果]
    
    FORMAT_R --> RESULT([返回结果])
    FORMAT_C --> RESULT
    ERROR --> RESULT
    
    style START fill:#e1f5fe
    style RESULT fill:#c8e6c9
    style ERROR fill:#ffcdd2
```
