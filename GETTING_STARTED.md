# 快速开始指南

## 项目已创建成功！🎉

你的富文本编辑器项目已经使用 Pnpm Workspace 成功搭建完成。

## 项目结构

```
rich-text/
├── packages/
│   └── editor/              # 核心编辑器包
│       ├── src/
│       │   ├── index.ts    # 主入口
│       │   ├── setup.ts    # 插件配置
│       │   └── keymap.ts   # 键盘快捷键
│       └── package.json
├── examples/
│   └── react-example/       # React 示例
│       ├── src/
│       │   ├── components/Editor.tsx
│       │   ├── App.tsx
│       │   └── main.tsx
│       └── package.json
├── pnpm-workspace.yaml
├── package.json
└── tsconfig.json
```

## 下一步操作

### 1. 启动开发服务器

在项目根目录运行：

```bash
pnpm example:react
```

然后访问 http://localhost:3000 查看示例应用。

### 2. 开发核心编辑器

编辑器代码位于 `packages/editor/src/` 目录：

- `index.ts` - 编辑器主类
- `setup.ts` - 插件和配置
- `keymap.ts` - 键盘快捷键映射

启动开发模式（自动重新编译）：

```bash
cd packages/editor
pnpm dev
```

### 3. 构建所有包

```bash
pnpm build
```

### 4. 类型检查

```bash
pnpm type-check
```

## 编辑器功能

### 已实现的功能

✅ 文本格式化（加粗、斜体、代码）
✅ 标题（H1-H6）
✅ 列表（有序、无序）
✅ 引用块
✅ 代码块
✅ 撤销/重做
✅ 键盘快捷键

### 可扩展的功能

接下来你可以添加：

- 🎨 自定义样式和主题
- 🔗 链接支持
- 🖼️ 图片插入
- 📊 表格支持
- 💾 本地存储
- 🔄 实时协作
- 📝 Markdown 导入/导出
- 🎯 工具栏按钮

## 开发建议

### 添加新功能

1. 在 `packages/editor/src/` 中修改或添加代码
2. 在 `examples/react-example/` 中测试新功能
3. 更新文档

### 添加新的示例

1. 在 `examples/` 目录下创建新文件夹
2. 添加到 `pnpm-workspace.yaml`
3. 在 `package.json` 中添加启动脚本

### 发布包

当你准备发布时：

1. 更新版本号
2. 构建所有包：`pnpm build`
3. 发布：`pnpm -r publish`

## 技术栈

- 📦 **Pnpm Workspace** - Monorepo 管理
- 🎯 **ProseMirror** - 编辑器核心
- ⚛️ **React** - 示例应用框架
- ⚡ **Vite** - 开发服务器和构建工具
- 📘 **TypeScript** - 类型安全
- 🔧 **Tsup** - 包构建工具

## 需要帮助？

- 查看 `README.md` 了解完整文档
- 查看 `packages/editor/README.md` 了解 API 文档
- 阅读 ProseMirror 官方文档：https://prosemirror.net/

祝你开发愉快！🚀
