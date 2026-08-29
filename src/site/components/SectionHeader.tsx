import type { ReactNode } from 'react'

type SectionHeaderProps = {
  /** 英文小标，如 Text Animations */
  eyebrow: string
  title: string
  description?: ReactNode
  id?: string
}

export default function SectionHeader({ eyebrow, title, description, id }: SectionHeaderProps) {
  return (
    <div id={id} className="mx-auto max-w-3xl scroll-mt-24 px-5 text-center md:px-0">
      <span className="font-mono text-[11px] tracking-[0.28em] text-brand-violet uppercase">
        {eyebrow}
      </span>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-mist-50 sm:text-4xl">{title}</h2>
      {description ? (
        <p className="mt-4 text-balance text-[14px] leading-relaxed text-mist-300 sm:text-[15px]">
          {description}
        </p>
      ) : null}
    </div>
  )
}
