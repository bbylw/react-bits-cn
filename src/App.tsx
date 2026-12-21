import { Suspense, useEffect } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import BackToTop from './site/components/BackToTop'
import SearchPalette from './site/components/SearchPalette'
import SiteFooter from './site/components/SiteFooter'
import SiteNav from './site/components/SiteNav'
import HomePage from './site/pages/HomePage'
import {
  BackgroundsPage,
  ComponentsPage,
  InstallPage,
  MicroPage,
  MotionPage,
  TextPage,
  warmRoutesOnIdle,
} from './site/lib/routes'
import { usePageMeta } from './site/lib/usePageMeta'
import { useRouteTransition } from './site/lib/useRouteTransition'

function RouteFallback() {
  return (
    <div className="grid min-h-[70vh] place-items-center">
      <div className="flex items-center gap-2.5 font-mono text-[12px] text-mist-500">
        <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-ink-600 border-t-brand-primary" />
        正在加载页面…
      </div>
    </div>
  )
}

function NotFound() {
  usePageMeta('页面不存在', '这个地址下没有内容，回到 React Bits 首页浏览组件。')
  return (
    <div className="mx-auto grid min-h-[70vh] max-w-md place-items-center px-5 text-center">
      <div>
        <p className="font-mono text-[64px] leading-none font-semibold tracking-tight text-brand-primary/25">404</p>
        <h1 className="mt-4 text-2xl font-semibold text-mist-50">页面不存在</h1>
        <p className="mt-3 text-[14px] leading-relaxed text-mist-300">
          这个地址下没有内容，回到首页看看其它组件吧。
        </p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-full bg-brand-primary px-5 py-2.5 font-mono text-sm font-medium text-ink-950 transition-opacity hover:opacity-90"
        >
          返回首页
        </Link>
      </div>
    </div>
  )
}

/**
 * Routes 绑定到「已渲染」的 location 而不是当前 location：
 * 目标页 chunk 下载完成前，旧页面完整留在屏上，切换因此是连贯的。
 */
function RoutedContent() {
  const location = useLocation()
  const { location: rendered, leaving } = useRouteTransition(location)

  return (
    <div key={rendered.pathname} className="page-swap" data-phase={leaving ? 'leave' : 'enter'}>
      <Routes location={rendered}>
        <Route path="/" element={<HomePage />} />
        <Route path="/text" element={<TextPage />} />
        <Route path="/motion" element={<MotionPage />} />
        <Route path="/components" element={<ComponentsPage />} />
        <Route path="/micro" element={<MicroPage />} />
        <Route path="/backgrounds" element={<BackgroundsPage />} />
        <Route path="/install" element={<InstallPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}

export default function App() {
  // 空闲时把子页 chunk 预热好，之后的导航基本都能秒开
  useEffect(() => warmRoutesOnIdle(), [])

  return (
    <BrowserRouter>
      <div className="site-shell relative min-h-screen">
        <a
          href="#main-content"
          className="sr-only z-[200] rounded-lg bg-brand-primary px-4 py-2 font-mono text-[13px] font-medium text-ink-950 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          跳到主要内容
        </a>
        <SiteNav />
        <SearchPalette />
        {/* 预留最小高度，避免从长页切到短页时页脚往上跳 */}
        <main id="main-content" className="min-h-[70vh] overflow-x-clip">
          <Suspense fallback={<RouteFallback />}>
            <RoutedContent />
          </Suspense>
        </main>
        <SiteFooter />
        <BackToTop />
      </div>
    </BrowserRouter>
  )
}