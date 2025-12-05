import React, { useState } from 'react'
import { Editor } from './components/Editor'
import './App.css'

function App() {
  const [content, setContent] = useState('')
  const [jsonOutput, setJsonOutput] = useState('')

  const handleChange = (html: string, json: any) => {
    setContent(html)
    setJsonOutput(JSON.stringify(json, null, 2))
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎨 富文本编辑器示例</h1>
        <p>基于 ProseMirror 的强大编辑器</p>
      </header>

      <div className="container">
        <div className="editor-section">
          <h2>编辑器</h2>
          <div className="editor-wrapper">
            <Editor onChange={handleChange} />
          </div>

          <div className="shortcuts">
            <h3>键盘快捷键</h3>
            <ul>
              <li>
                <kbd>Ctrl/Cmd + B</kbd> 加粗
              </li>
              <li>
                <kbd>Ctrl/Cmd + I</kbd> 斜体
              </li>
              <li>
                <kbd>Ctrl/Cmd + `</kbd> 代码
              </li>
              <li>
                <kbd>Ctrl/Cmd + Z</kbd> 撤销
              </li>
              <li>
                <kbd>Ctrl/Cmd + Y</kbd> 重做
              </li>
              <li>
                <kbd>Shift + Ctrl + 1-6</kbd> 标题 1-6
              </li>
              <li>
                <kbd>Shift + Ctrl + 8</kbd> 无序列表
              </li>
              <li>
                <kbd>Shift + Ctrl + 9</kbd> 有序列表
              </li>
            </ul>
          </div>
        </div>

        <div className="output-section">
          <div className="output-panel">
            <h3>HTML 输出</h3>
            <pre className="output-content">{content || '暂无内容'}</pre>
          </div>

          <div className="output-panel">
            <h3>JSON 输出</h3>
            <pre className="output-content">{jsonOutput || '暂无内容'}</pre>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
