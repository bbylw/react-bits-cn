import { Component, useState, type ErrorInfo, type ReactNode } from 'react'
import { AlertTriangle, Check, ChevronDown, Code2, Link2, RotateCw } from 'lucide-react'
import { cn } from '@/lib/utils'
import CodeBlock from './CodeBlock'
import LazyMount from './LazyMount'

/**
 * 以字符串形式懒加载组件源码。
 * 上百个组件的源码全部打进主包会明显拖慢首屏，
 * 这里借助 import.meta.glob 生成按需加载的映射，只有点击"源码"时才真正取回。
 */
const sourceLoaders = import.meta.glob<string>('../../components/*.tsx', {
  query: '?raw',
  import: 'default',
})
const styleLoaders = import.meta.glob<string>('../../components/*.css', {
  query: '?raw',
  import: 'default',
})

type SourceBundle = { tsx: string; css: string | null }
const sourceCache = new Map<string, SourceBundle | null>()

async function loadSource(name: string): Promise<SourceBundle | null> {
  if (sourceCache.has(name)) return sourceCache.get(name) ?? null
  const loader = sourceLoaders[`../../components/${name}.tsx`]
  if (!loader) {
    sourceCache.set(name, null)
    return null
  }
  try {
    const code = await loader()
    const styleLoader = styleLoaders[`../../components/${name}.css`]
    let css: string | null = null
    if (styleLoader) {
      try {
        css = await styleLoader()
      } catch {
        css = null
      }
    }
    const bundle = { tsx: code, css }
    sourceCache.set(name, bundle)
    return bundle
  } catch {
    sourceCache.set(name, null)
    return null
  }
}

type PreviewBoundaryProps = {
  name: string
  children: ReactNode
}

type PreviewBoundaryState = { failed: boolean }

/** A broken demo must never take the whole category page down. */
class PreviewErrorBoundary extends Component<PreviewBoundaryProps, PreviewBoundaryState> {
  state: PreviewBoundaryState = { failed: false }

  static getDerivedStateFromError(): PreviewBoundaryState {
    return { failed: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.warn(`[preview:${this.props.name}]`, error, info)
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className="flex flex-col items-center gap-2 px-4 text-center">
        <AlertTriangle size={18} className="text-brand-clay" aria-hidden />
        <p className="text-[12px] text-mist-300">此预览暂时无法渲染</p>
        <button
          type="button"
          onClick={() => this.setState({ failed: false })}
          className="flex cursor-pointer items-center gap-1.5 rounded-full border border-ink-600/70 px-3 py-1 font-mono text-[11px] text-mist-300 transition-colors hover:border-brand-primary/50 hover:text-mist-50"
        >
          <RotateCw size={11} aria-hidden />
          重试
        </button>
      </div>
    )
  }
}

type ShowcaseProps = {
  /** 组件名，同时也是源码文件名 */
  name: string
  /** 中文一句话说明 */
  description: string
  children: ReactNode
  /** 预览区高度 */
  height?: number
  /** 铺满预览区（画布 / 背景类组件需要去掉内边距） */
  bleed?: boolean
  /** 预览区是否显示网格底纹 */
  grid?: boolean
  /** 额外标签，例如依赖 */
  tags?: string[]
  className?: string
}

export default function Showcase({
  name,
  description,
  children,
  height = 200,
  bleed = false,
  grid = true,
  tags,
  className,
}: ShowcaseProps) {
  const [open, setOpen] = useState(false)
  const [source, setSource] = useState<SourceBundle | null>(null)
  const [loading, setLoading] = useState(false)
  const [failed, setFailed] = useState(false)
  const [activeTab, setActiveTab] = useState<'tsx' | 'css'>('tsx')
  const [linkCopied, setLinkCopied] = useState(false)

  const fetchSource = async () => {
    setLoading(true)
    setFailed(false)
    const bundle = await loadSource(name)
    setSource(bundle)
    setFailed(!bundle)
    setLoading(false)
  }

  const toggle = async () => {
    if (open) {
      setOpen(false)
      return
    }
    setOpen(true)
    if (source || loading) return
    await fetchSource()
  }

  const copyLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}#component-${encodeURIComponent(name)}`
    try {
      await navigator.clipboard.writeText(url)
      window.history.replaceState(window.history.state, '', `#component-${encodeURIComponent(name)}`)
      setLinkCopied(true)
      window.setTimeout(() => setLinkCopied(false), 1600)
    } catch {
      setLinkCopied(false)
    }
  }

  const activeCode = activeTab === 'css' && source?.css ? source.css : source?.tsx ?? ''

  return (
    <article
      id={`component-${name}`}
      data-component={name}
      className={cn(
        'component-card hairline-card group flex flex-col overflow-hidden bg-ink-900/70 transition-transform duration-300 hover:-translate-y-0.5',
        className,
      )}
    >
      <div
        className={cn(
          'relative w-full overflow-hidden',
          grid && 'demo-surface',
          bleed ? '' : 'flex items-center justify-center p-5',
        )}
        style={{ height }}
      >
        <LazyMount
          minHeight={height}
          rootMargin="420px 0px"
          className="flex h-full w-full items-center justify-center"
        >
          <PreviewErrorBoundary name={name}>{children}</PreviewErrorBoundary>
        </LazyMount>
      </div>

      <div className="flex flex-1 flex-col gap-2 border-t border-ink-700/60 p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-mono text-[15px] font-medium tracking-tight text-mist-50 transition-colors duration-200 group-hover:text-brand-primary-soft">
            {name}
          </h3>
          <div className="flex flex-wrap items-center justify-end gap-1">
            {tags?.length
              ? tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-ink-700/70 px-2 py-0.5 font-mono text-[10px] text-mist-300"
                  >
                    {tag}
                  </span>
                ))
              : null}
            <button
              type="button"
              onClick={copyLink}
              aria-label={`复制 ${name} 的链接`}
              title={linkCopied ? '链接已复制' : '复制链接'}
              className={cn(
                'grid h-6 w-6 cursor-pointer place-items-center rounded-md transition-colors',
                linkCopied
                  ? 'bg-brand-accent/15 text-brand-accent-soft'
                  : 'text-mist-500 opacity-70 hover:bg-ink-700/60 hover:text-mist-100 group-hover:opacity-100',
              )}
            >
              {linkCopied ? <Check size={12} aria-hidden /> : <Link2 size={12} aria-hidden />}
            </button>
          </div>
        </div>

        <p className="text-[13px] leading-relaxed text-mist-300">{description}</p>

        <button
          type="button"
          onClick={toggle}
          aria-expanded={open}
          className="mt-1 flex w-fit cursor-pointer items-center gap-1.5 rounded-md border border-ink-600/60 bg-ink-800/50 px-2.5 py-1 font-mono text-[11px] text-mist-100 transition-colors hover:border-brand-primary/45 hover:bg-brand-primary/12 hover:text-mist-50"
        >
          <Code2 size={12} aria-hidden />
          {open ? '收起源码' : '查看源码'}
          <ChevronDown
            size={12}
            aria-hidden
            className={cn('transition-transform duration-300', open && 'rotate-180')}
          />
        </button>

        {/* grid-rows 从 0fr 过渡到 1fr，实现无需写死高度的展开动画 */}
        <div
          className={cn(
            'grid transition-all duration-300 ease-out',
            open ? 'mt-2 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
          )}
        >
          <div className="overflow-hidden">
            {open ? (
              loading ? (
                <div className="rounded-xl bg-ink-950/80 p-4 ring-1 ring-ink-700">
                  <div className="space-y-2.5" aria-hidden>
                    <div className="h-2.5 w-2/5 animate-pulse rounded bg-ink-700/80" />
                    <div className="h-2.5 w-4/5 animate-pulse rounded bg-ink-800 [animation-delay:120ms]" />
                    <div className="h-2.5 w-3/5 animate-pulse rounded bg-ink-800 [animation-delay:240ms]" />
                  </div>
                  <p className="sr-only">正在读取 {name} 源码…</p>
                </div>
              ) : failed ? (
                <div className="rounded-xl bg-ink-950/80 px-4 py-6 text-center ring-1 ring-ink-700">
                  <p className="font-mono text-[12px] text-mist-400">暂时无法读取 {name} 的源码</p>
                  <button
                    type="button"
                    onClick={() => void fetchSource()}
                    className="mt-3 cursor-pointer rounded-full border border-ink-600/70 px-3 py-1 font-mono text-[11px] text-mist-200 transition-colors hover:border-brand-primary/45 hover:text-mist-50"
                  >
                    重新加载
                  </button>
                </div>
              ) : source ? (
                <CodeBlock
                  code={activeCode}
                  lang={activeTab === 'css' && source.css ? 'css' : 'tsx'}
                  maxHeight={360}
                  tabs={
                    source.css
                      ? [
                          { id: 'tsx', label: 'TSX' },
                          { id: 'css', label: 'CSS' },
                        ]
                      : undefined
                  }
                  activeTab={activeTab}
                  onTabChange={(id) => setActiveTab(id as 'tsx' | 'css')}
                />
              ) : (
                <div className="rounded-xl bg-ink-950/80 px-4 py-6 text-center font-mono text-[12px] text-mist-500 ring-1 ring-ink-700">
                  正在读取 {name} 源码…
                </div>
              )
            ) : null}
          </div>
        </div>
      </div>
    </article>
  )
}