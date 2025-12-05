<script setup lang="ts">
import { ref } from 'vue'
import Editor from './components/Editor.vue'

const content = ref()
const jsonOutput = ref('')

const handleChange = (doc: any) => {
  jsonOutput.value = JSON.stringify(doc, null, 2)
}
</script>

<template>
  <div class="app-container">
    <header>
      <h1>Vue Rich Text Editor</h1>
      <p>基于 ProseMirror 的 Vue 3 编辑器组件</p>
    </header>

    <main class="main-content">
      <div class="editor-section">
        <Editor
          v-model="content"
          placeholder="开始输入..."
          @change="handleChange"
        />

        <div class="shortcuts">
          <h3>快捷键</h3>
          <ul>
            <li><kbd>Ctrl/Cmd + B</kbd> 加粗</li>
            <li><kbd>Ctrl/Cmd + I</kbd> 斜体</li>
            <li><kbd>Ctrl/Cmd + Z</kbd> 撤销</li>
            <li><kbd>Shift + Ctrl + 1</kbd> 标题 1</li>
          </ul>
        </div>
      </div>

      <div class="output-section">
        <div class="panel">
          <h3>HTML Output</h3>
          <pre>{{ content }}</pre>
        </div>
        <div class="panel">
          <h3>JSON Output</h3>
          <pre>{{ jsonOutput }}</pre>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.app-container {
  max-width: 1200px;
  margin: 0 auto;
}

header {
  margin-bottom: 2rem;
}

.main-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}

.shortcuts {
  margin-top: 1rem;
  padding: 1rem;
  background: #2a2a2a;
  border-radius: 8px;
  text-align: left;
}

.shortcuts ul {
  list-style: none;
  padding: 0;
}

.shortcuts li {
  margin: 0.5rem 0;
}

.panel {
  background: #2a2a2a;
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 1rem;
  text-align: left;
  overflow: auto;
}

pre {
  white-space: pre-wrap;
  word-break: break-all;
  font-family: monospace;
  font-size: 0.9rem;
  color: #a5d6ff;
}

kbd {
  background: #444;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 0.8em;
}

@media (max-width: 768px) {
  .main-content {
    grid-template-columns: 1fr;
  }
}
</style>
