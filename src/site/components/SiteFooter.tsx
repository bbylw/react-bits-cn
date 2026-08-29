import { ArrowUp } from 'lucide-react'
import Logo from './Logo'
import PrefetchLink from './PrefetchLink'

const CATEGORIES = [
  { label: '文本动画', to: '/text' },
  { label: '交互效果', to: '/motion' },
  { label: 'UI 组件', to: '/components' },
  { label: '背景特效', to: '/backgrounds' },
  { label: '安装使用', to: '/install' },
]

const RESOURCES = [
  { label: '官方文档', href: 'https://reactbits.dev/' },
  { label: '安装指南', href: 'https://reactbits.dev/get-started/installation' },
  { label: '创意工具', href: 'https://reactbits.dev/tools' },
  { label: 'GitHub', href: 'https://github.com/DavidHDev/react-bits' },
]

export default function SiteFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative overflow-hidden border-t border-ink-700/60 bg-ink-950">
      {/* 顶部渐光线 */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-violet/30 to-transparent" />
      {/* 底部品牌氛围光 */}
      <div className="pointer-events-none absolute -bottom-44 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-brand-violet/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 py-12 md:px-8">
        {/* 品牌区 */}
        <div>
          <Logo size={28} withWordmark suffix="" />
          <p className="mt-2 text-[13px] text-mist-500">让界面动起来的 React 动画组件库。</p>
        </div>

        {/* 横向链接：桌面端均分铺满整行，移动端自动换行 */}
        <div className="mt-8 flex flex-col gap-2.5">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 md:gap-x-4">
            <span className="text-[13px] font-medium text-mist-200 md:w-9 md:shrink-0">浏览</span>
            {CATEGORIES.map((item) => (
              <PrefetchLink
                key={item.to}
                to={item.to}
                className="text-[13px] text-mist-400 transition-colors hover:text-mist-50 md:flex-1"
              >
                {item.label}
              </PrefetchLink>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 md:gap-x-4">
            <span className="text-[13px] font-medium text-mist-200 md:w-9 md:shrink-0">资源</span>
            {RESOURCES.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="text-[13px] text-mist-400 transition-colors hover:text-mist-50 md:flex-1"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        {/* 底栏 */}
        <div className="mt-10 flex flex-col gap-4 border-t border-ink-800/60 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono text-[11px] text-mist-500">
            © {new Date().getFullYear()} React Bits 中文站 · MIT + Commons Clause
          </span>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex w-fit cursor-pointer items-center gap-2 rounded-full border border-ink-600/70 px-4 py-2 font-mono text-[12px] text-mist-300 transition-colors hover:border-brand-violet/50 hover:text-mist-50"
          >
            回到顶部
            <ArrowUp size={13} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
