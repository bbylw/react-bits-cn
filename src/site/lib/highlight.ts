/**
 * 极简 TSX / CSS 语法高亮器。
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
    .replace(KEYWORDS, '<span class="tok-keyword">$1</span>')
    .replace(TYPES, '<span class="tok-type">$1</span>')
    .replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="tok-number">$1</span>')
    .replace(/(&lt;\/?)([A-Z][A-Za-z0-9]*)/g, (_m, brace, tag) => `${brace}<span class="tok-tag">${tag}</span>`)
}

/**
 * 将源码转成带高亮 class 的 HTML 字符串。
 * 顺序很重要：先处理注释与字符串（内部内容不再着色），再处理其余代码。
 */
export function highlightTsx(source: string): string {
  // 先在原始源码上切分注释与字符串，避免转义后的实体被数字/关键字规则二次拆开
  const pattern = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*|`(?:\\[\s\S]|[^\\`])*`|'(?:\\[\s\S]|[^\\'])*'|"(?:\\[\s\S]|[^\\"])*")/g

  let lastIndex = 0
  let out = ''
  let match: RegExpExecArray | null

  while ((match = pattern.exec(source)) !== null) {
    out += colorizeCode(escapeHtml(source.slice(lastIndex, match.index)))
    const token = match[0]
    const isComment = token.startsWith('//') || token.startsWith('/*')
    out += `<span class="${isComment ? 'tok-comment' : 'tok-string'}">${escapeHtml(token)}</span>`
    lastIndex = match.index + token.length
  }

  out += colorizeCode(escapeHtml(source.slice(lastIndex)))
  return out
}

function colorizeCss(chunk: string): string {
  return chunk
    .replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="tok-comment">$1</span>')
    .replace(/(@[\w-]+)/g, '<span class="tok-keyword">$1</span>')
    .replace(/(--[\w-]+)/g, '<span class="tok-type">$1</span>')
    .replace(/([.#][A-Za-z_][\w-]*)/g, '<span class="tok-tag">$1</span>')
    .replace(/\b(-?\d+(?:\.\d+)?(?:px|rem|em|%|s|ms|vh|vw|dvh|deg|fr|ch)?)\b/g, '<span class="tok-number">$1</span>')
}

/** CSS 高亮：注释、at-rule、选择器、变量与数值使用同一套暖色 token。 */
export function highlightCss(source: string): string {
  const pattern = /(\/\*[\s\S]*?\*\/|"(?:\\[\s\S]|[^\\"])*"|'(?:\\[\s\S]|[^\\'])*')/g
  let lastIndex = 0
  let out = ''
  let match: RegExpExecArray | null

  while ((match = pattern.exec(source)) !== null) {
    out += colorizeCss(escapeHtml(source.slice(lastIndex, match.index)))
    const token = match[0]
    const isComment = token.startsWith('/*')
    out += `<span class="${isComment ? 'tok-comment' : 'tok-string'}">${escapeHtml(token)}</span>`
    lastIndex = match.index + token.length
  }

  out += colorizeCss(escapeHtml(source.slice(lastIndex)))
  return out
}