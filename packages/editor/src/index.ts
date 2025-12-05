import { EditorState } from 'prosemirror-state'
import { EditorView } from 'prosemirror-view'
import { Schema, DOMParser } from 'prosemirror-model'
import { schema as basicSchema } from 'prosemirror-schema-basic'
import { addListNodes } from 'prosemirror-schema-list'
import { exampleSetup } from './setup'

export interface RichTextEditorOptions {
  element: HTMLElement;
  content?: string;
  schema?: Schema;
  placeholder?: string;
  onChange?: (doc: any) => void;
}

export class RichTextEditor {
  private view: EditorView
  private schema: Schema

  constructor(options: RichTextEditorOptions) {
    // 创建包含列表支持的schema
    this.schema =
      options.schema ||
      new Schema({
        nodes: addListNodes(
          basicSchema.spec.nodes,
          'paragraph block*',
          'block'
        ),
        marks: basicSchema.spec.marks,
      })

    // 初始化编辑器状态
    const state = EditorState.create({
      doc: this.createDocFromContent(options.content || ''),
      plugins: exampleSetup({ schema: this.schema }),
    })

    // 创建编辑器视图
    this.view = new EditorView(options.element, {
      state,
      dispatchTransaction: (transaction) => {
        const newState = this.view.state.apply(transaction)
        this.view.updateState(newState)

        if (transaction.docChanged && options.onChange) {
          options.onChange(newState.doc.toJSON())
        }
      },
    })
    // 添加placeholder样式
    if (options.placeholder) {
      this.setPlaceholder(options.placeholder)
    }
  }

  private createDocFromContent(content: string) {
    if (!content) {
      return this.schema.node('doc', null, [this.schema.node('paragraph')])
    }

    const div = document.createElement('div')
    div.innerHTML = content
    return DOMParser.fromSchema(this.schema).parse(div)
  }

  private setPlaceholder(text: string) {
    const element = this.view.dom as HTMLElement
    element.setAttribute('data-placeholder', text)

    // 添加placeholder样式
    const style = document.createElement('style')
    style.textContent = `
      .ProseMirror[data-placeholder]:empty::before {
        content: attr(data-placeholder);
        color: #999;
        pointer-events: none;
        position: absolute;
      }
    `
    document.head.appendChild(style)
  }

  /**
   * 获取编辑器内容（HTML格式）
   */
  getHTML(): string {
    // 将文档转换为HTML
    return this.view.dom.innerHTML
  }

  /**
   * 获取编辑器内容（JSON格式）
   */
  getJSON() {
    return this.view.state.doc.toJSON()
  }

  /**
   * 设置编辑器内容
   */
  setContent(content: string) {
    const doc = this.createDocFromContent(content)
    const state = EditorState.create({
      doc,
      plugins: this.view.state.plugins,
    })
    this.view.updateState(state)
  }

  /**
   * 聚焦编辑器
   */
  focus() {
    this.view.focus()
  }

  /**
   * 销毁编辑器
   */
  destroy() {
    this.view.destroy()
  }

  /**
   * 获取编辑器视图实例（用于高级操作）
   */
  getView(): EditorView {
    return this.view
  }
}

export { EditorState, EditorView, Schema }
