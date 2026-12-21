import type { ReactNode } from 'react'
import { Home } from 'lucide-react'
import { Link } from 'react-router-dom'

type PageHeaderProps = {
  eyebrow: string
  title: string
  description?: ReactNode
  /** 该分类下的组件数量 */
  count?: number
}

export default function PageHeader({ eyebrow, title, description, count }: PageHeaderProps) {
  return (
    <header className="relative overflow-hidden border-b border-ink-800/60 pt-28 pb-12 md:pt-32 md:pb-14">
      <div className="pointer-events-none absolute -top-44 left-1/2 h-80 w-[48rem] -translate-x-1/2 rounded-full bg-brand-primary/12 blur-3xl" />
      <div className="pointer-events-none absolute top-10 right-[12%] h-44 w-44 rounded-full bg-brand-accent/8 blur-3xl" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand-primary/25 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <nav aria-label="面包屑" className="flex items-center gap-2 font-mono text-[12px] text-mist-500">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-mist-100"
          >
            <Home size={12} aria-hidden />
            首页
          </Link>
          <span aria-hidden>/</span>
          <span className="text-mist-300" aria-current="page">
            {title}
          </span>
        </nav>

        <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0">
            <span className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.28em] text-brand-primary uppercase">
              <span className="h-px w-6 bg-brand-primary/60" aria-hidden />
              {eyebrow}
            </span>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-mist-50 sm:text-4xl md:text-[42px] md:leading-[1.15]">
              {title}
            </h1>
            {description ? (
              <p className="mt-3.5 max-w-3xl text-[14px] leading-relaxed text-mist-300 sm:text-[15px]">
                {description}
              </p>
            ) : null}
          </div>

          {typeof count === 'number' ? (
            <div className="flex shrink-0 items-center gap-3 self-start rounded-xl border border-ink-700/70 bg-ink-900/50 px-4 py-3 backdrop-blur-sm md:self-auto">
              <span className="font-mono text-3xl font-semibold tabular-nums text-brand-primary-soft">
                {count}
              </span>
              <span className="text-[12px] leading-snug text-mist-400">
                个组件
                <br />
                <span className="text-mist-600">均可查看完整源码</span>
              </span>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  )
}