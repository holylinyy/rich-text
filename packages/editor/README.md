# @rich-text/editor

富文本编辑器核心库，基于 ProseMirror 构建。

## 特性

- 🎯 轻量级、高性能
- 📝 支持常见的富文本编辑功能
- ⌨️ 完善的键盘快捷键
- 🔧 易于扩展和自定义
- 📦 TypeScript 支持

## 安装

```bash
pnpm add @rich-text/editor
```

## 使用

```typescript
import { RichTextEditor } from "@rich-text/editor";

const editor = new RichTextEditor({
  element: document.getElementById("editor"),
  placeholder: "开始输入...",
  onChange: (doc) => {
    console.log("内容变化:", doc);
  },
});

// 获取内容
const html = editor.getHTML();
const json = editor.getJSON();

// 设置内容
editor.setContent("<p>Hello World</p>");
```

## 键盘快捷键

- `Ctrl/Cmd + B`: 加粗
- `Ctrl/Cmd + I`: 斜体
- `Ctrl/Cmd + Z`: 撤销
- `Ctrl/Cmd + Y`: 重做
- `Shift + Ctrl + 1-6`: 标题 1-6
- `Shift + Ctrl + 8`: 无序列表
- `Shift + Ctrl + 9`: 有序列表

## API

### RichTextEditor

#### 构造函数选项

- `element`: HTMLElement - 挂载编辑器的容器元素
- `content`: string - 初始内容（HTML 格式）
- `schema`: Schema - 自定义 ProseMirror schema
- `placeholder`: string - 占位符文本
- `onChange`: (doc: any) => void - 内容变化回调

#### 方法

- `getHTML()`: string - 获取 HTML 格式的内容
- `getJSON()` - 获取 JSON 格式的内容
- `setContent(content: string)` - 设置内容
- `focus()` - 聚焦编辑器
- `destroy()` - 销毁编辑器
- `getView()`: EditorView - 获取 ProseMirror EditorView 实例
