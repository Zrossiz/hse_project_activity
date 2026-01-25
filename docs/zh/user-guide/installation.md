# 安装

首选方式是使用预构建版本。开发时也可以从源码启动。

## 预构建版本

下载并安装对应系统的版本:

- Windows: NSIS 安装包
- macOS: DMG
- Linux: AppImage

## 从源码运行

1. 安装 Node.js LTS。
2. 在终端进入应用目录:

```bash
cd app
npm install
```

3. 启动应用:

```bash
npm run dev
```

## 构建发行包 (需要时)

使用 `electron-builder` 进行构建:

```bash
cd app
npm install
npm run dist
```

构建输出位于 `app/dist`。

## 操作系统说明

### Windows
通常只需安装 Node.js LTS。

### macOS
应用未使用 Apple Developer 证书签名，因此 macOS Gatekeeper 可能会阻止运行，提示*「Sqrt Product 已损坏，无法打开」*。

**方法一 -- 终端（推荐）：**
```bash
xattr -cr /Applications/Sqrt\ Product.app
```

**方法二 -- 系统设置：**
1. 尝试打开应用
2. 前往 **系统设置 → 隐私与安全性**
3. 找到关于「Sqrt Product」被阻止的提示，点击 **仍要打开**

### Linux
AppImage 需要可执行权限：
```bash
chmod +x Sqrt.Product-*.AppImage
./Sqrt.Product-*.AppImage
```

## 自动发布（维护者指南）

项目使用 GitHub Actions 自动构建和发布版本。

创建新版本的步骤：

1. 确保所有更改已合并到 `main` 分支。
2. 创建并推送版本标签：

```bash
git checkout main
git pull
git tag v1.0.0
git push origin v1.0.0
```

3. GitHub Actions 将自动：
   - 构建 macOS 的 `.dmg` 文件
   - 构建 Windows 的 `.exe` 文件
   - 创建包含这些文件的 GitHub Release

发布文件将在[发布页面](https://github.com/Zrossiz/hse_project_activity/releases)提供。
