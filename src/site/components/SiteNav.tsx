import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { prefetchRoute } from '../lib/routes'
import Logo from './Logo'

const NAV_ITEMS = [
  { label: '首页', to: '/' },
  { label: '文本动画', to: '/text' },
  { label: '交互效果', to: '/motion' },
  { label: 'UI 组件', to: '/components' },
  { label: '微交互', to: '/micro' },
  { label: '背景特效', to: '/backgrounds' },
  { label: '安装使用', to: '/install' },
]

const GITHUB_URL = 'https://github.com/DavidHDev/react-bits'

function GitHubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z" />
    </svg>
  )
}

export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const navRef = useRef<HTMLElement>(null)
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({})
  const [pill, setPill] = useState({ x: 0, width: 0, ready: false, animate: false })

  /** 指针一进入就先把目标页 chunk 取回来，点击时基本已经就绪 */
  const warm = (to: string) => {
    void prefetchRoute(to)
  }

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

  // 测量当前导航项的位置，让高亮块滑动到它下面
  useLayoutEffect(() => {
    const measure = () => {
      const nav = navRef.current
      const active = itemRefs.current[pathname]
      if (!nav || !active) {
        setPill((prev) => ({ ...prev, ready: false }))
        return
      }
      const navRect = nav.getBoundingClientRect()
      const rect = active.getBoundingClientRect()
      // 首次定位不带过渡，之后每次移动才animate
      setPill((prev) => ({ x: rect.left - navRect.left, width: rect.width, ready: true, animate: prev.ready }))
    }

    measure()
    window.addEventListener('resize', measure)
    // 字体加载完成后字宽会变，再量一次避免高亮块错位
    document.fonts?.ready.then(measure).catch(() => {})
    return () => window.removeEventListener('resize', measure)
  }, [pathname])

  // 首次定位已画到屏上，下一帧起才允许过渡，否则高亮块会从左上角「长」出来
  useEffect(() => {
    if (!pill.ready || pill.animate) return
    const id = requestAnimationFrame(() => setPill((prev) => ({ ...prev, animate: true })))
    return () => cancelAnimationFrame(id)
  }, [pill.ready, pill.animate])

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
        <NavLink to="/" aria-label="React Bits 首页" className="hidden md:block">
          <Logo size={28} withWordmark suffix="" />
        </NavLink>
        <NavLink to="/" aria-label="React Bits 首页" className="md:hidden">
          <Logo size={28} />
        </NavLink>

        <nav ref={navRef} className="relative hidden items-center gap-1 md:flex">
          {/* 单个高亮块在导航项之间滑动，比逐个显隐更连贯 */}
          <span
            aria-hidden
            className={cn(
              'pointer-events-none absolute top-0 left-0 h-full rounded-lg bg-gradient-to-r from-brand-violet/25 to-brand-cyan/15 ring-1 ring-inset ring-white/10',
              pill.animate &&
                'transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
            )}
            style={{
              transform: `translateX(${pill.x}px)`,
              width: pill.width,
              opacity: pill.ready ? 1 : 0,
            }}
          />
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              ref={(node) => {
                itemRefs.current[item.to] = node
              }}
              onPointerEnter={() => warm(item.to)}
              onFocus={() => warm(item.to)}
              className={({ isActive }) =>
                cn(
                  'group relative rounded-lg px-3 py-1.5 text-[13px] transition-colors duration-200',
                  isActive ? 'text-mist-50' : 'text-mist-300 hover:text-mist-50',
                )
              }
            >
              {({ isActive }) => (
                <>
                  {!isActive && (
                    <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-brand-violet/25 to-brand-cyan/15 opacity-0 transition-opacity duration-200 group-hover:opacity-70" />
                  )}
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
            <GitHubIcon size={14} />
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
              onPointerEnter={() => warm(item.to)}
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
            <GitHubIcon size={15} />
            GitHub
          </a>
        </nav>
      </div>
    </header>
  )
}
