import type { ReactNode } from 'react'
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
    <header className="relative overflow-hidden border-b border-ink-800/60 pt-28 pb-12">
      <div className="pointer-events-none absolute -top-44 left-1/2 h-80 w-[48rem] -translate-x-1/2 rounded-full bg-brand-violet/15 blur-3xl" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand-violet/25 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <nav className="flex items-center gap-2 font-mono text-[12px] text-mist-500">
          <Link to="/" className="transition-colors hover:text-mist-100">
            首页
          </Link>
          <span>/</span>
          <span className="text-mist-300">{title}</span>
        </nav>

        <span className="mt-5 block font-mono text-[11px] tracking-[0.28em] text-brand-violet uppercase">
          {eyebrow}
        </span>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-mist-50 sm:text-4xl">{title}</h1>
        {description ? (
          <p className="mt-3.5 max-w-3xl text-balance text-[14px] leading-relaxed text-mist-300 sm:text-[15px]">
            {description}
          </p>
        ) : null}
        {typeof count === 'number' ? (
          <p className="mt-3 font-mono text-[12px] text-mist-500">共收录 {count} 个组件</p>
        ) : null}
      </div>
    </header>
  )
}
