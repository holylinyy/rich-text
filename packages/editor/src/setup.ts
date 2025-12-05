import { Schema } from 'prosemirror-model'
import { keymap } from 'prosemirror-keymap'
import { history, undo, redo } from 'prosemirror-history'
import { baseKeymap } from 'prosemirror-commands'
import { Plugin } from 'prosemirror-state'
import { buildKeymap } from './keymap'

export interface SetupOptions {
  schema: Schema;
}

export function exampleSetup(options: SetupOptions): Plugin[] {
  const plugins: Plugin[] = [
    history(),
    keymap(buildKeymap(options.schema)),
    keymap(baseKeymap),
    keymap({
      'Mod-z': undo,
      'Mod-y': redo,
      'Mod-Shift-z': redo,
    }),
  ]

  return plugins
}
