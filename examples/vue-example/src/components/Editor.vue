<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { RichTextEditor } from '@rich-text/editor'

const props = defineProps<{
  modelValue?: string;
  placeholder?: string;
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void;
  (e: 'change', value: any): void;
}>()

const editorRef = ref<HTMLElement | null>(null)
const editorInstance = ref<RichTextEditor | null>(null)

onMounted(() => {
  if (!editorRef.value.current) return

  editorInstance.value = new RichTextEditor({
    element: editorRef.value!,
    content: props.modelValue || '',
    placeholder: props.placeholder || '请输入内容...',
    onChange: (doc) => {
      if (editorInstance.value) {
        const html = editorInstance.value.getHTML()
        emit('update:modelValue', html)
        emit('change', doc)
      }
    },
  })
})

onBeforeUnmount(() => {
  if (editorInstance.value) {
    editorInstance.value.destroy()
  }
})
</script>

<template>
  <div
    ref="editorRef"
    class="rich-text-editor"
  />
</template>

<style>
.rich-text-editor {
  min-height: 400px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 16px;
  background: white;
  color: #333;
  text-align: left;
}

.rich-text-editor:focus-within {
  border-color: #42b883;
  box-shadow: 0 0 0 2px rgba(66, 184, 131, 0.1);
}

/* ProseMirror 样式 */
.ProseMirror {
  outline: none;
  min-height: 360px;
}

.ProseMirror p {
  margin: 0.5em 0;
}

.ProseMirror h1 {
  font-size: 2em;
  font-weight: bold;
  margin: 0.67em 0;
}

.ProseMirror h2 {
  font-size: 1.5em;
  font-weight: bold;
  margin: 0.75em 0;
}

.ProseMirror ul,
.ProseMirror ol {
  padding-left: 30px;
  margin: 0.5em 0;
}

.ProseMirror code {
  background: #f5f5f5;
  padding: 2px 4px;
  border-radius: 3px;
  font-family: monospace;
}

.ProseMirror pre {
  background: #f5f5f5;
  padding: 12px;
  border-radius: 4px;
  overflow-x: auto;
}

.ProseMirror blockquote {
  border-left: 4px solid #ddd;
  padding-left: 16px;
  margin: 0.5em 0;
  color: #666;
}
</style>
