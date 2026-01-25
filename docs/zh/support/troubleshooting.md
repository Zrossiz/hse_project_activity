# 故障排查

## 启动时提示 "No locales found"

- 确认 `app/locales/` 中有 `en.json` 和 `ru.json`。
- 如果运行的是打包版本, 检查打包时是否包含本地化文件 (见 `app/electron-builder.json`)。

## 无法导入语言

- 确认文件是有效的 UTF-8 JSON。
- 文件必须包含 `lang` 字段, 且键集合完整。
- 文件中的所有值必须是字符串。
- 导入的语言会保存到 `userData/locales/`, 打包版本也可以直接导入, 不需要写入应用目录。

## 提示 "Please enter a number."

输入为空。请在 `Input x` 中输入数值。

## 提示 "Real mode cannot compute sqrt(x) for x < 0"

切换到 Complex mode。

## 提示 "Cannot parse or compute"

- 检查输入格式 (`2.25`, `2,25`, `1e50`, `0x1.8`)。
- 如果数值过大, 尝试降低精度。

## 安装后无法启动

- 确认安装包与系统匹配。
- macOS 上可能需要在安全设置中允许应用运行。
- Linux 上确保 AppImage 有可执行权限。
