import { useEffect, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { cn } from '@/lib/utils'
import { escapeHtml, highlightCss, highlightTsx } from '../lib/highlight'

function highlightBash(source: string): string {
  return escapeHtml(source)
    .split('\n')
    .map((line) => {
      const trimmed = line.trimStart()
      if (!trimmed) return line
      if (trimmed.startsWith('#')) return `<span class="tok-comment">${line}</span>`
      const indent = line.slice(0, line.length - trimmed.length)
      const [head, ...rest] = trimmed.split(' ')
      const tail = rest.length ? ` ${rest.join(' ')}` : ''
      // 只高亮命令本身，参数保持正文色，避免整行花哨
      return `${indent}<span class="tok-keyword">${head}</span>${tail}`
    })
    .join('\n')
}

const LANG_LABEL: Record<string, string> = {
  tsx: 'tsx',
  bash: 'terminal',
  css: 'css',
}

type CodeTab = {
  id: string
  label: string
}

type CodeBlockProps = {
  code: string
  lang?: 'tsx' | 'bash' | 'css'
  maxHeight?: number
  className?: string
  /** Optional file tabs shown on the left side of the header. */
  tabs?: CodeTab[]
  activeTab?: string
  onTabChange?: (id: string) => void
}

export default function CodeBlock({
  code,
  lang = 'tsx',
  maxHeight = 420,
  className,
  tabs,
  activeTab,
  onTabChange,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  const trimmed = code.trim()
  const html =
    lang === 'bash' ? highlightBash(trimmed) : lang === 'css' ? highlightCss(trimmed) : highlightTsx(trimmed)
  const lineCount = trimmed.split('\n').length
  // 单行 shell 命令不需要行号槽
  const showGutter = lineCount > 1

  useEffect(() => {
    setCopied(false)
  }, [code, lang])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(trimmed)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className={cn('relative overflow-hidden rounded-xl bg-ink-950/80 ring-1 ring-ink-700', className)}>
      <div className="flex items-center justify-between gap-3 border-b border-ink-700/70 px-3 py-2">
        {tabs?.length ? (
          <div role="tablist" aria-label="源码文件" className="flex items-center gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => onTabChange?.(tab.id)}
                className={cn(
                  'cursor-pointer rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors',
                  activeTab === tab.id
                    ? 'bg-brand-primary/18 text-brand-primary-soft'
                    : 'text-mist-500 hover:bg-ink-800 hover:text-mist-200',
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        ) : (
          <span className="font-mono text-[11px] tracking-widest text-mist-500 uppercase">
            {LANG_LABEL[lang] ?? lang}
          </span>
        )}
        <div className="flex items-center gap-2">
          <span className="hidden font-mono text-[10px] text-mist-600 sm:inline">{lineCount} 行</span>
          <button
            type="button"
            onClick={copy}
            className={cn(
              'flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[11px] transition-colors',
              copied
                ? 'bg-brand-accent/15 text-brand-accent-soft'
                : 'text-mist-300 hover:bg-ink-700/60 hover:text-mist-50',
            )}
            aria-label={copied ? '已复制代码' : '复制代码'}
          >
            {copied ? <Check size={12} aria-hidden /> : <Copy size={12} aria-hidden />}
            {copied ? '已复制' : '复制'}
          </button>
        </div>
      </div>

      <div className="overflow-auto" style={{ maxHeight }}>
        {/* w-fit + min-w-full：内容超宽时横向滚动且行号可 sticky，内容窄时仍占满 */}
        <div className="flex w-fit min-w-full">
          {showGutter ? (
            <div className="sticky left-0 shrink-0 border-r border-ink-700/50 bg-ink-950/90 px-3 py-3 text-right font-mono text-[12px] leading-[21px] text-mist-500/55 select-none">
              {Array.from({ length: lineCount }, (_, index) => (
                <div key={index}>{index + 1}</div>
              ))}
            </div>
          ) : null}
          <pre className="flex-1 px-4 py-3 font-mono text-[12px] leading-[21px] text-mist-100">
            <code dangerouslySetInnerHTML={{ __html: html }} />
          </pre>
        </div>
      </div>
    </div>
  )
}