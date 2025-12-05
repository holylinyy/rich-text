import { Schema } from 'prosemirror-model'
import { toggleMark, setBlockType, wrapIn } from 'prosemirror-commands'
import {
  wrapInList,
  splitListItem,
  liftListItem,
  sinkListItem,
} from 'prosemirror-schema-list'

export function buildKeymap(schema: Schema) {
  const keys: { [key: string]: any } = {}

  // 标记快捷键
  if (schema.marks.strong) {
    keys['Mod-b'] = toggleMark(schema.marks.strong)
  }
  if (schema.marks.em) {
    keys['Mod-i'] = toggleMark(schema.marks.em)
  }
  if (schema.marks.code) {
    keys['Mod-`'] = toggleMark(schema.marks.code)
  }

  // 块级元素快捷键
  if (schema.nodes.heading) {
    for (let i = 1; i <= 6; i++) {
      keys[`Shift-Ctrl-${i}`] = setBlockType(schema.nodes.heading, {
        level: i,
      })
    }
  }
  if (schema.nodes.paragraph) {
    keys['Shift-Ctrl-0'] = setBlockType(schema.nodes.paragraph)
  }
  if (schema.nodes.code_block) {
    keys['Shift-Ctrl-\\'] = setBlockType(schema.nodes.code_block)
  }
  if (schema.nodes.blockquote) {
    keys['Ctrl->'] = wrapIn(schema.nodes.blockquote)
  }

  // 列表快捷键
  if (schema.nodes.bullet_list) {
    keys['Shift-Ctrl-8'] = wrapInList(schema.nodes.bullet_list)
  }
  if (schema.nodes.ordered_list) {
    keys['Shift-Ctrl-9'] = wrapInList(schema.nodes.ordered_list)
  }
  if (schema.nodes.list_item) {
    keys['Enter'] = splitListItem(schema.nodes.list_item)
    keys['Mod-['] = liftListItem(schema.nodes.list_item)
    keys['Mod-]'] = sinkListItem(schema.nodes.list_item)
  }

  return keys
}
