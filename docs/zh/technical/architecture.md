# 架构

本项目是 Electron 应用。主要部分包括主进程、渲染进程、preload 和计算核心。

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

- 本地化: `app/locales/*.json`
  - UI 文本和错误信息的 JSON 词典。

- 测试: `app/tests/*`
  - 验证计算和本地化键一致性。

## 数据流程

1. 用户在 UI 中输入数据。
2. `renderer.js` 调用 `window.api.calcSqrt(...)`。
3. `preload.js` 通过 `calc-sqrt` IPC 通道转发请求。
4. `main.js` 使用 mathjs BigNumber 计算并返回结果。
5. UI 显示结果或错误提示。
