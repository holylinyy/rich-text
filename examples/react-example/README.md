# React Example

富文本编辑器的 React 示例应用。

## 运行

```bash
pnpm install
pnpm dev
```

访问 http://localhost:3000 查看示例。

## 功能

- 实时编辑预览
- HTML 和 JSON 输出展示
- 键盘快捷键说明
- 响应式设计

## 集成说明

在 React 项目中使用编辑器：

```tsx
import { Editor } from "./components/Editor";

function App() {
  const handleChange = (html: string, json: any) => {
    console.log("HTML:", html);
    console.log("JSON:", json);
  };

  return <Editor onChange={handleChange} />;
}
```
