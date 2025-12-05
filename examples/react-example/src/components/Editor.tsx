import { useEffect, useRef } from 'react'
import { RichTextEditor } from '@rich-text/editor'
import './Editor.css'

interface EditorProps {
  onChange?: (html: string, json: any) => void;
  initialContent?: string;
  placeholder?: string;
}

export function Editor({
  onChange,
  initialContent = '',
  placeholder = '开始输入内容...',
}: EditorProps) {
  const editorRef = useRef<HTMLDivElement>(null)
  const editorInstanceRef = useRef<RichTextEditor | null>(null)

  useEffect(() => {
    if (!editorRef.current) return

    // 创建编辑器实例
    const editor = new RichTextEditor({
      element: editorRef.current,
      content: initialContent,
      placeholder,
      onChange: (doc) => {
        if (onChange) {
          const html = editor.getHTML()
          onChange(html, doc)
        }
      },
    })

    editorInstanceRef.current = editor

    // 清理
    return () => {
      editor.destroy()
    }
  }, [])

  return <div ref={editorRef} className="rich-text-editor" />
}
