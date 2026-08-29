import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import SiteFooter from './site/components/SiteFooter'
import SiteNav from './site/components/SiteNav'
import HomePage from './site/pages/HomePage'

// 只有首页随主包加载，各分类页按需下载，
// 避免一次把上百个动画组件塞进首屏。
const TextPage = lazy(() => import('./site/pages/TextPage'))
const MotionPage = lazy(() => import('./site/pages/MotionPage'))
const ComponentsPage = lazy(() => import('./site/pages/ComponentsPage'))
const BackgroundsPage = lazy(() => import('./site/pages/BackgroundsPage'))
const InstallPage = lazy(() => import('./site/pages/InstallPage'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function RouteFallback() {
  return (
    <div className="grid min-h-[70vh] place-items-center">
      <div className="flex items-center gap-2.5 font-mono text-[12px] text-mist-500">
        <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-ink-600 border-t-brand-violet" />
        正在加载页面…
      </div>
    </div>
  )
}

function NotFound() {
  return (
    <div className="mx-auto grid min-h-[70vh] max-w-md place-items-center px-5 text-center">
      <div>
        <p className="font-mono text-[11px] tracking-[0.28em] text-brand-violet uppercase">404</p>
        <h1 className="mt-3 text-2xl font-semibold text-mist-50">页面不存在</h1>
        <p className="mt-3 text-[14px] leading-relaxed text-mist-300">
          这个地址下没有内容，回到首页看看其它组件吧。
        </p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-full bg-brand-violet px-5 py-2.5 font-mono text-sm font-medium text-ink-950 transition-opacity hover:opacity-90"
        >
          返回首页
        </Link>
      </div>
    </div>
  )
}

/**
 * 抽成子组件，以便在 BrowserRouter 内部调用 useLocation。
 * key 随路由变化，让每次切换都重新播放进场动画。
 */
function RoutedContent() {
  const { pathname } = useLocation()
  return (
    <div key={pathname} className="page-enter">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/text" element={<TextPage />} />
        <Route path="/motion" element={<MotionPage />} />
        <Route path="/components" element={<ComponentsPage />} />
        <Route path="/backgrounds" element={<BackgroundsPage />} />
        <Route path="/install" element={<InstallPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="relative min-h-screen bg-ink-950">
        <SiteNav />
        <main>
          <Suspense fallback={<RouteFallback />}>
            <RoutedContent />
          </Suspense>
        </main>
        <SiteFooter />
      </div>
    </BrowserRouter>
  )
}
