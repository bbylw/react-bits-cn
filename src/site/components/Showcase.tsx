import { useState, type ReactNode } from 'react'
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

async function loadSource(name: string): Promise<string | null> {
  const loader = sourceLoaders[`../../components/${name}.tsx`]
  if (!loader) return null
  try {
    const code = await loader()
    const styleLoader = styleLoaders[`../../components/${name}.css`]
    if (!styleLoader) return code
    try {
      const css = await styleLoader()
      return `${code}\n\n/* ${name}.css */\n${css}`
    } catch {
      return code
    }
  } catch {
    return null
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
  const [source, setSource] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const toggle = async () => {
    if (open) {
      setOpen(false)
      return
    }
    setOpen(true)
    if (source || loading) return
    setLoading(true)
    const text = await loadSource(name)
    setSource(text)
    setLoading(false)
  }

  return (
    <article
      className={cn(
        'hairline-card group flex flex-col overflow-hidden bg-ink-900/70 transition-transform duration-300 hover:-translate-y-0.5',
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
        <LazyMount minHeight={height} rootMargin="400px" className="flex h-full w-full items-center justify-center">
          {children}
        </LazyMount>
      </div>

      <div className="flex flex-1 flex-col gap-2 border-t border-ink-700/60 p-4">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-mono text-[15px] font-medium tracking-tight text-mist-50 transition-colors duration-200 group-hover:text-brand-violet">
            {name}
          </h3>
          {tags?.length ? (
            <div className="flex flex-wrap gap-1">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-ink-700/70 px-2 py-0.5 font-mono text-[10px] text-mist-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : null}
        </div>

        <p className="text-[13px] leading-relaxed text-mist-300">{description}</p>

        <button
          type="button"
          onClick={toggle}
          aria-expanded={open}
          className="mt-1 flex w-fit cursor-pointer items-center gap-1.5 rounded-md border border-ink-600/60 bg-ink-800/50 px-2.5 py-1 font-mono text-[11px] text-mist-100 transition-colors hover:border-brand-violet/50 hover:bg-brand-violet/15 hover:text-mist-50"
        >
          {open ? '收起源码' : '查看源码'}
          <span className={cn('transition-transform duration-300', open && 'rotate-180')}>▾</span>
        </button>

        {/* grid-rows 从 0fr 过渡到 1fr，实现无需写死高度的展开动画 */}
        <div
          className={cn(
            'grid transition-all duration-300 ease-out',
            open ? 'mt-2 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
          )}
        >
          <div className="overflow-hidden">
            {loading || !source ? (
              <div className="rounded-xl bg-ink-950/80 px-4 py-6 text-center font-mono text-[12px] text-mist-500 ring-1 ring-ink-700">
                正在读取 {name}.tsx …
              </div>
            ) : (
              <CodeBlock code={source} maxHeight={360} />
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
