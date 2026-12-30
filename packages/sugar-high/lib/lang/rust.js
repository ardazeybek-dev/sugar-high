// @ts-check
import { onCommentEnd, onCommentStart } from '../presets/clike-base.js'
import { literal } from '../presets/strings.js'

export const keywords = new Set([
  'as', 'break', 'const', 'continue', 'crate', 'else', 'enum', 'extern', 'false', 'fn', 'for',
  'if', 'impl', 'in', 'let', 'loop', 'match', 'mod', 'move', 'mut', 'pub', 'ref', 'return', 'self',
  'Self', 'static', 'struct', 'super', 'trait', 'true', 'type', 'unsafe', 'use', 'where', 'while',
  'async', 'await', 'dyn', 'abstract', 'become', 'box', 'do', 'final', 'macro', 'override',
  'priv', 'typeof', 'unsized', 'virtual', 'yield', 'try',
])

// An apostrophe never opens a string: it starts a char literal (`'z'`, `'\n'`), a lifetime (`'a`), or stands alone.
export const word = /'(?:\\.[^'\n]*'?|\w+'?)?/y

// Raw strings have no escapes and end at a quote with the same number of `#`: `r#"a "b" c"#`.
export const onLiteral = literal('bcr', /[bc]?r(#*)"[\s\S]*?(?:"\1|$)/)

export { onCommentEnd, onCommentStart }
