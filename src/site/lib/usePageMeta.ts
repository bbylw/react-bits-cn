import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const SITE_NAME = 'React Bits'
const SITE_URL = 'https://react-bits.ndjp.net'
const DEFAULT_DESCRIPTION =
  '241 个高质量、可动画、可交互、完全可定制的 React 组件，覆盖文本动画、交互效果、UI 组件、微交互与着色器背景。源码即组件，复制即用。'

function setMeta(selector: string, value: string) {
  const node = document.head.querySelector<HTMLMetaElement>(selector)
  if (node) node.content = value
}

/**
 * Keeps document title, description and social metadata in sync with the
 * current route so tabs, bookmarks and shared links stay meaningful.
 */
export function usePageMeta(title?: string, description?: string) {
  const { pathname } = useLocation()

  useEffect(() => {
    const fullTitle = title ? `${title} · ${SITE_NAME}` : `${SITE_NAME} · 动画 React 组件库`
    const fullDescription = description ?? DEFAULT_DESCRIPTION
    document.title = fullTitle

    setMeta('meta[name="description"]', fullDescription)
    setMeta('meta[property="og:title"]', fullTitle)
    setMeta('meta[property="og:description"]', fullDescription)
    setMeta('meta[property="og:url"]', `${SITE_URL}${pathname === '/' ? '/' : pathname}`)
    setMeta('meta[name="twitter:title"]', fullTitle)
    setMeta('meta[name="twitter:description"]', fullDescription)

    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (canonical) canonical.href = `${SITE_URL}${pathname === '/' ? '/' : pathname}`
  }, [title, description, pathname])
}