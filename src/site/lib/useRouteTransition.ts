import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useNavigationType, type Location } from 'react-router-dom'
import { prefetchRoute } from './routes'

/**
 * 退场动画时长。与 CSS 里的 page-leave 保持一致：
 * 这段时间内旧页面还在屏上，正好用来把新页面的 chunk 取回来。
 */
const EXIT_MS = 160

/**
 * 等 chunk 的最长时间。超过就先切过去，让 Suspense 的加载占位接管 ——
 * 总比旧页淡出后一直空白要好。
 */
const MAX_WAIT_MS = 700

/** 记录每个 history entry 的滚动位置，用于前进 / 后退时还原 */
const scrollMemory = new Map<string, number>()

function prefersReducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
}

function jumpTo(top: number) {
  // 必须显式 instant：CSS 里 html 是 smooth，否则会拖出一段长长的滚动动画
  window.scrollTo({ top, left: 0, behavior: 'instant' as ScrollBehavior })
}

function scrollToHash(hash: string) {
  const id = decodeURIComponent(hash.replace(/^#/, ''))
  if (!id) return
  const target = document.getElementById(id)
  if (!target) return
  target.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  })
  // history.pushState does not refresh the CSS :target pseudo-class in every
  // browser, so apply a short-lived highlight class explicitly.
  target.classList.remove('is-target')
  // Force a reflow so repeated jumps to the same card replay the glow.
  void target.offsetWidth
  target.classList.add('is-target')
  window.setTimeout(() => target.classList.remove('is-target'), 2600)
}

/**
 * 让路由切换等一等：
 * 1. 旧页面先播完退场动画（同时后台取回新页面 chunk）；
 * 2. chunk 就绪后才真正换 location，旧内容一直留在屏上，不会出现空白或加载态；
 * 3. 换页瞬间把滚动位置瞬间归零（此时页面是不可见的，看不出跳变）。
 */
export function useRouteTransition(location: Location) {
  const [rendered, setRendered] = useState<Location>(location)
  const [leaving, setLeaving] = useState(false)
  const navigationType = useNavigationType()

  const renderedRef = useRef(rendered)
  renderedRef.current = rendered
  const navTypeRef = useRef(navigationType)
  navTypeRef.current = navigationType

  /** 换页后要滚到的位置；null 表示这次不需要动 */
  const pendingScroll = useRef<number | null>(null)
  /** 目标页上的锚点，等新页面挂载后再定位 */
  const pendingHash = useRef<string | null>(null)
  const mounted = useRef(false)

  // 交给浏览器托管会在 SPA 里产生不可预期的跳变，自己管更可控
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  }, [])

  // 直接打开带锚点的分享链接时，等首屏组件挂载后再定位一次
  useEffect(() => {
    if (!location.hash) return
    const timer = window.setTimeout(() => scrollToHash(location.hash), 120)
    return () => window.clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const current = renderedRef.current
    if (location.key === current.key) return

    // 同页面内的 hash / query 变化不做过场，直接换
    if (location.pathname === current.pathname) {
      setRendered(location)
      if (location.hash) {
        const timer = window.setTimeout(() => scrollToHash(location.hash), 30)
        return () => window.clearTimeout(timer)
      }
      return
    }

    // 记下离开前的位置，前进 / 后退时还原
    scrollMemory.set(current.key, window.scrollY)

    let cancelled = false
    let swapTimer = 0

    const reduced = prefersReducedMotion()
    setLeaving(!reduced)

    const wait = reduced ? Promise.resolve() : new Promise((resolve) => window.setTimeout(resolve, EXIT_MS))

    const chunk = Promise.race([
      prefetchRoute(location.pathname),
      new Promise((resolve) => window.setTimeout(resolve, MAX_WAIT_MS)),
    ])

    Promise.all([chunk, wait]).then(
      () => {
        if (cancelled) return
        // 下一次宏任务再换，确保退场动画已经跑满一帧
        swapTimer = window.setTimeout(() => {
          if (cancelled) return
          pendingHash.current = location.hash || null
          pendingScroll.current =
            location.hash || navTypeRef.current !== 'POP' ? 0 : (scrollMemory.get(location.key) ?? 0)
          setRendered(location)
          setLeaving(false)
        }, 0)
      },
      () => {
        // chunk 取回失败也要切过去，交给 Suspense / ErrorBoundary 兜底
        if (cancelled) return
        pendingHash.current = location.hash || null
        pendingScroll.current = 0
        setRendered(location)
        setLeaving(false)
      },
    )

    return () => {
      cancelled = true
      if (swapTimer) window.clearTimeout(swapTimer)
    }
  }, [location])

  // 在浏览器绘制前归位，避免旧的滚动位置闪一下
  useLayoutEffect(() => {
    if (!mounted.current) {
      mounted.current = true
      return
    }
    const top = pendingScroll.current
    const hash = pendingHash.current
    pendingScroll.current = null
    pendingHash.current = null
    if (hash) {
      // Wait two frames so the lazy page and its anchor cards are in the DOM.
      requestAnimationFrame(() => {
        requestAnimationFrame(() => scrollToHash(hash))
      })
    } else if (top !== null) {
      jumpTo(top)
    }
  }, [rendered.key])

  return { location: rendered, leaving }
}