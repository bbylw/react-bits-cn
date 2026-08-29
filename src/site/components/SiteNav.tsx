import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Github, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import Logo from './Logo'

const NAV_ITEMS = [
  { label: '首页', to: '/' },
  { label: '文本动画', to: '/text' },
  { label: '交互效果', to: '/motion' },
  { label: 'UI 组件', to: '/components' },
  { label: '背景特效', to: '/backgrounds' },
  { label: '安装使用', to: '/install' },
]

const GITHUB_URL = 'https://github.com/DavidHDev/react-bits'

export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  // 滚动状态与阅读进度：用 rAF 节流，避免滚动时高频 setState
  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      setScrolled(y > 16)
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0)
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  // 路由变化后收起抽屉
  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  // 抽屉打开时锁定页面滚动，并支持 Esc 关闭
  useEffect(() => {
    if (!menuOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-ink-700/60 bg-ink-950/85 shadow-[0_10px_40px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl'
          : 'border-b border-transparent bg-ink-950/55 backdrop-blur-md',
      )}
    >
      {/* 阅读进度条 */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden">
        <div
          className="h-full origin-left bg-gradient-to-r from-brand-violet via-brand-pink to-brand-cyan"
          style={{ transform: `scaleX(${progress})`, opacity: scrolled ? 1 : 0 }}
        />
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3 md:px-8">
        <NavLink to="/" aria-label="React Bits 中文站首页" className="hidden md:block">
          <Logo size={28} withWordmark suffix="" />
        </NavLink>
        <NavLink to="/" aria-label="React Bits 中文站首页" className="md:hidden">
          <Logo size={28} />
        </NavLink>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                cn(
                  'group relative rounded-lg px-3 py-1.5 text-[13px] transition-colors duration-200',
                  isActive ? 'text-mist-50' : 'text-mist-300 hover:text-mist-50',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={cn(
                      'absolute inset-0 rounded-lg bg-gradient-to-r from-brand-violet/25 to-brand-cyan/15 ring-1 ring-inset transition-opacity duration-200',
                      isActive
                        ? 'opacity-100 ring-white/10'
                        : 'opacity-0 ring-transparent group-hover:opacity-70',
                    )}
                  />
                  <span className="relative">{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1.5 rounded-lg border border-ink-600/70 px-3 py-1.5 font-mono text-[12px] text-mist-300 transition-colors hover:border-brand-violet/50 hover:text-mist-50 md:flex"
          >
            <Github size={14} />
            GitHub
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? '关闭菜单' : '打开菜单'}
            aria-expanded={menuOpen}
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-lg border border-ink-600/70 text-mist-200 transition-colors hover:border-brand-violet/50 hover:text-mist-50 md:hidden"
          >
            {menuOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      {/* 移动端抽屉 */}
      <div
        className={cn(
          'absolute inset-x-0 top-full border-b border-ink-700/60 bg-ink-950/95 backdrop-blur-xl md:hidden',
          'transition-all duration-300 ease-out',
          menuOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0',
        )}
      >
        <nav className="flex flex-col gap-1 px-5 py-4">
          {NAV_ITEMS.map((item, index) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMenuOpen(false)}
              style={{ transitionDelay: menuOpen ? `${index * 35}ms` : '0ms' }}
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-3 py-2.5 text-[14px] transition-all duration-300',
                  isActive
                    ? 'bg-brand-violet/20 text-mist-50'
                    : 'text-mist-300 hover:bg-ink-800/70 hover:text-mist-50',
                  menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-2 flex items-center gap-2 rounded-lg border border-ink-600/70 px-3 py-2.5 font-mono text-[13px] text-mist-300 transition-colors hover:border-brand-violet/50 hover:text-mist-50"
          >
            <Github size={15} />
            GitHub 仓库
          </a>
        </nav>
      </div>
    </header>
  )
}
