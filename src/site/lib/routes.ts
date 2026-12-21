import { lazy, type ComponentType, type LazyExoticComponent } from 'react'

/**
 * 子页面的懒加载入口集中在这里。
 * 抽出来是为了让导航链接能提前取回 chunk —— 鼠标悬停时就开始下载，
 * 点击时通常已经就绪，不会中途弹出加载态。
 */
const loaders: Record<string, () => Promise<{ default: ComponentType }>> = {
  '/text': () => import('../pages/TextPage'),
  '/motion': () => import('../pages/MotionPage'),
  '/components': () => import('../pages/ComponentsPage'),
  '/micro': () => import('../pages/MicroPage'),
  '/backgrounds': () => import('../pages/BackgroundsPage'),
  '/install': () => import('../pages/InstallPage'),
}

/** 已发起的请求，重复调用直接复用，避免重复下载 */
const inflight = new Map<string, Promise<{ default: ComponentType }>>()

/** 取回某个路由的 chunk；已缓存时立即 resolve */
export function prefetchRoute(path: string): Promise<unknown> {
  const load = loaders[path]
  if (!load) return Promise.resolve()

  let promise = inflight.get(path)
  if (!promise) {
    promise = load().catch((error: unknown) => {
      // 失败就清掉缓存，下次允许重试
      inflight.delete(path)
      throw error
    })
    inflight.set(path, promise)
  }
  return promise
}

function createLazy(path: string): LazyExoticComponent<ComponentType> {
  return lazy(() => prefetchRoute(path) as Promise<{ default: ComponentType }>)
}

export const TextPage = createLazy('/text')
export const MotionPage = createLazy('/motion')
export const ComponentsPage = createLazy('/components')
export const MicroPage = createLazy('/micro')
export const BackgroundsPage = createLazy('/backgrounds')
export const InstallPage = createLazy('/install')

type NetworkInformation = {
  saveData?: boolean
  effectiveType?: string
}

/** 省流量或慢网络下不做全量预热，悬停预取仍然生效 */
function isConnectionCheap(): boolean {
  const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection
  if (!connection) return true
  if (connection.saveData) return false
  const type = connection.effectiveType
  return type !== 'slow-2g' && type !== '2g'
}

type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number
  cancelIdleCallback?: (handle: number) => void
}

/**
 * 首屏稳定后，趁浏览器空闲把其余子页一个一个预热好，之后点导航基本零等待。
 *
 * 刻意不用 Promise.all 一次性拉完：import() 会执行模块顶层代码，
 * three / ogl / gsap 这类大依赖同时求值会在主线程上留下长任务，
 * 用户正在看的这一页反而会卡。逐个排队 + requestIdleCallback 才不会抢帧。
 */
export function warmRoutesOnIdle() {
  const paths = Object.keys(loaders)
  let index = 0
  let handle: number | undefined

  const schedule = (run: () => void) => {
    const win = window as IdleWindow
    if (typeof win.requestIdleCallback === 'function') {
      handle = win.requestIdleCallback(run, { timeout: 8000 })
    } else {
      handle = window.setTimeout(run, 3000)
    }
  }

  const step = () => {
    if (index >= paths.length || !isConnectionCheap()) return
    void prefetchRoute(paths[index++]).catch(() => {})
    schedule(step)
  }

  const start = () => schedule(step)

  if (document.readyState === 'complete') {
    start()
  } else {
    window.addEventListener('load', start, { once: true })
  }

  return () => {
    if (handle === undefined) return
    const win = window as IdleWindow
    if (typeof win.cancelIdleCallback === 'function') win.cancelIdleCallback(handle)
    else window.clearTimeout(handle)
  }
}
