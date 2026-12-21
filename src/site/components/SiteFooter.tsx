import { ArrowUp } from 'lucide-react'
import Logo from './Logo'
import PrefetchLink from './PrefetchLink'

const CATEGORIES = [
  { label: '文本动画', to: '/text' },
  { label: '交互效果', to: '/motion' },
  { label: 'UI 组件', to: '/components' },
  { label: '微交互', to: '/micro' },
  { label: '背景特效', to: '/backgrounds' },
  { label: '安装使用', to: '/install' },
]

const RESOURCES = [
  { label: '组件文档', href: 'https://reactbits.dev/' },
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

      <div className="relative mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-12">
        {/* 品牌区 */}
        <div className="flex items-center justify-between gap-4">
          <div>
            <Logo size={28} withWordmark suffix="" />
            <p className="mt-2 text-[13px] text-mist-500">让界面动起来的 React 动画组件库。</p>
          </div>
        </div>

        {/* 链接区：移动端按分组两列排布，桌面端横向展开 */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 md:gap-10">
          <div>
            <span className="block text-[12px] font-medium tracking-wider text-mist-500 md:text-[13px] md:text-mist-200">浏览</span>
            <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 md:flex md:flex-wrap md:items-center md:gap-x-4 md:gap-y-2">
              {CATEGORIES.map((item) => (
                <PrefetchLink
                  key={item.to}
                  to={item.to}
                  className="-my-1 py-1 text-[13px] text-mist-300 transition-colors hover:text-mist-50 md:my-0 md:py-0 md:text-mist-400"
                >
                  {item.label}
                </PrefetchLink>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-[12px] font-medium tracking-wider text-mist-500 md:text-[13px] md:text-mist-200">资源</span>
            <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 md:flex md:flex-wrap md:items-center md:gap-x-4 md:gap-y-2">
              {RESOURCES.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="-my-1 py-1 text-[13px] text-mist-300 transition-colors hover:text-mist-50 md:my-0 md:py-0 md:text-mist-400"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* 底栏 */}
        <div className="mt-8 flex flex-col gap-4 border-t border-ink-800/60 pt-6 sm:flex-row sm:items-center sm:justify-between md:mt-10">
          <span className="text-center font-mono text-[11px] text-mist-500 sm:text-left">
            © {new Date().getFullYear()} React Bits · MIT + Commons Clause
          </span>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-ink-600/70 px-4 py-2.5 font-mono text-[12px] text-mist-300 transition-colors hover:border-brand-violet/50 hover:text-mist-50 sm:w-fit sm:py-2"
          >
            回到顶部
            <ArrowUp size={13} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
