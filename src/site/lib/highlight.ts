/**
 * 极简 TSX 语法高亮器。
 * 不引入 prism / shiki，避免为了展示代码而拖慢首屏。
 * 先按"注释 / 字符串 / 模板串"切分，再对代码段做关键字与 JSX 标记着色。
 */

const KEYWORDS =
  /\b(import|export|from|const|let|var|function|return|if|else|for|while|new|class|extends|implements|interface|type|enum|default|as|await|async|typeof|instanceof|in|of|try|catch|finally|throw|switch|case|break|continue|void|null|undefined|true|false|this|super|static|readonly|public|private|protected|declare|satisfies|keyof|infer)\b/g

const TYPES =
  /\b(string|number|boolean|any|unknown|never|object|symbol|bigint|React|HTMLElement|HTMLDivElement|HTMLCanvasElement|Record|Partial|Omit|Pick|Array|Promise|useRef|useState|useEffect|useMemo|useCallback|forwardRef)\b/g

const ESCAPE_MAP: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}

export function escapeHtml(input: string): string {
  return input.replace(/[&<>"']/g, (ch) => ESCAPE_MAP[ch])
}

function colorizeCode(chunk: string): string {
  return chunk
    .replace(/(^|\s)(\/\/[^\n]*)/g, (_m, lead, comment) => `${lead}<span class="tok-comment">${comment}</span>`)
    .replace(KEYWORDS, '<span class="tok-keyword">$1</span>')
    .replace(TYPES, '<span class="tok-type">$1</span>')
    .replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="tok-number">$1</span>')
    .replace(/(<\/?)([A-Z][A-Za-z0-9]*)/g, (_m, brace, tag) => `${brace}<span class="tok-tag">${tag}</span>`)
}

/**
 * 将源码转成带高亮 class 的 HTML 字符串。
 * 顺序很重要：先处理注释与字符串（内部内容不再着色），再处理其余代码。
 */
export function highlightTsx(source: string): string {
  const escaped = escapeHtml(source)
  // 匹配 块注释 / 行注释 / 模板串 / 单双引号字符串
  const pattern = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*|`(?:\\[\s\S]|[^\\`])*`|'(?:\\[\s\S]|[^\\'])*'|"(?:\\[\s\S]|[^\\"])*")/g

  let lastIndex = 0
  let out = ''
  let match: RegExpExecArray | null

  while ((match = pattern.exec(escaped)) !== null) {
    out += colorizeCode(escaped.slice(lastIndex, match.index))
    const token = match[0]
    const isComment = token.startsWith('//') || token.startsWith('/*')
    out += `<span class="${isComment ? 'tok-comment' : 'tok-string'}">${token}</span>`
    lastIndex = match.index + token.length
  }

  out += colorizeCode(escaped.slice(lastIndex))
  return out
}
