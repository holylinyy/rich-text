# Rich Text Editor

一个基于 ProseMirror 构建的现代化富文本编辑器，使用 Pnpm Workspace 进行多包管理。

## 🚀 项目特性

- 📦 **Monorepo 架构**: 使用 Pnpm Workspace 管理多个包
- ⚡ **高性能**: 基于 ProseMirror 构建，性能出色
- 🎨 **现代化 UI**: 简洁美观的用户界面
- 🔧 **易于扩展**: 模块化设计，方便定制
- 📝 **TypeScript**: 完整的类型支持
- 🎯 **React 示例**: 提供完整的 React 集成示例

## 📁 项目结构

```
rich-text-editor/
├── packages/
│   └── editor/              # 核心编辑器包
│       ├── src/
│       │   ├── index.ts    # 主入口
│       │   ├── setup.ts    # 插件配置
│       │   └── keymap.ts   # 键盘快捷键
│       ├── package.json
│       └── tsconfig.json
├── examples/
│   └── react-example/       # React 示例应用
│       ├── src/
│       │   ├── components/
│       │   │   └── Editor.tsx
│       │   ├── App.tsx
│       │   └── main.tsx
│       ├── index.html
│       ├── package.json
│       └── vite.config.ts
├── pnpm-workspace.yaml      # Workspace 配置
├── package.json             # 根 package.json
└── tsconfig.json            # TypeScript 配置
```

## 🛠️ 开发指南

### 前置要求

- Node.js >= 16.0.0
- Pnpm >= 8.0.0

### 安装依赖

```bash
pnpm install
```

### 开发模式

启动 React 示例应用：

```bash
pnpm example:react
```

### 构建

构建所有包：

```bash
pnpm build
```

### 类型检查

```bash
pnpm type-check
```

## 📦 包说明

### @rich-text/editor

核心编辑器包，提供富文本编辑功能。

**特性：**

- ✅ 基础文本格式化（加粗、斜体、代码）
- ✅ 标题支持（H1-H6）
- ✅ 列表支持（有序、无序）
- ✅ 引用块
- ✅ 代码块
- ✅ 撤销/重做
- ✅ 键盘快捷键

**使用：**

```typescript
import { RichTextEditor } from "@rich-text/editor";

const editor = new RichTextEditor({
  element: document.getElementById("editor"),
  placeholder: "开始输入...",
  onChange: (doc) => {
    console.log("内容变化:", doc);
  },
});
```

## ⌨️ 键盘快捷键

| 快捷键               | 功能     |
| -------------------- | -------- |
| `Ctrl/Cmd + B`       | 加粗     |
| `Ctrl/Cmd + I`       | 斜体     |
| `Ctrl/Cmd + \``      | 行内代码 |
| `Ctrl/Cmd + Z`       | 撤销     |
| `Ctrl/Cmd + Y`       | 重做     |
| `Shift + Ctrl + 1-6` | 标题 1-6 |
| `Shift + Ctrl + 0`   | 普通段落 |
| `Shift + Ctrl + 8`   | 无序列表 |
| `Shift + Ctrl + 9`   | 有序列表 |
| `Shift + Ctrl + \\`  | 代码块   |
| `Ctrl + >`           | 引用块   |

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License
