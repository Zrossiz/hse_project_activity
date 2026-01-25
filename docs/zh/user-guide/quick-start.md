# 快速开始

主要方式是安装预构建版本。下面也提供从源码运行的方式，供开发使用。

## 预构建版本

1. 下载对应系统的安装包。
2. Windows/macOS 直接安装，Linux 运行 AppImage。
3. 打开应用，输入数字，选择模式，点击 "Calculate"。
4. 语言可在运行中切换和导入，无需重启。

## 从源码运行

### 需求

- Node.js LTS
- npm (随 Node.js 一起安装)

### 运行

```bash
cd app
npm install
npm run dev
```

## 快速检查

- 输入 `4` -- 结果 `2`
- 在 Complex mode 输入 `-9` -- 结果包含 `i`
- 输入 `2,25` -- 结果 `1.5`
