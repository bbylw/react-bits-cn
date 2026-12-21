import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import { createPortal } from 'react-dom'
import { useLocation, useNavigate } from 'react-router-dom'
import { CornerDownLeft, Search, Sparkles, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { CatalogCategory, CatalogEntry } from '../data/catalog'
import { prefetchRoute } from '../lib/routes'

const CATEGORIES: { id: 'all' | CatalogCategory; label: string }[] = [
  { id: 'all', label: '全部' },
  { id: 'text', label: '文本动画' },
  { id: 'motion', label: '交互效果' },
  { id: 'components', label: 'UI 组件' },
  { id: 'micro', label: '微交互' },
  { id: 'backgrounds', label: '背景特效' },
]

const SUGGESTIONS = ['Aurora', '文字', '卡片', '滚动', '光标', '提示词']

let catalogPromise: Promise<CatalogEntry[]> | null = null
function loadCatalog() {
  if (!catalogPromise) {
    catalogPromise = import('../data/catalog').then((module) => module.CATALOG)
  }
  return catalogPromise
}

function scoreSingle(entry: CatalogEntry, query: string): number {
  const name = entry.name.toLowerCase()
  const title = entry.title.toLowerCase()
  const description = entry.description.toLowerCase()
  const tags = entry.tags.join(' ').toLowerCase()
  const label = entry.categoryLabel.toLowerCase()

  if (name === query) return 120
  if (title === query) return 110
  if (name.startsWith(query)) return 90
  if (title.startsWith(query)) return 80
  if (name.includes(query)) return 70
  if (title.includes(query)) return 60
  if (tags.includes(query)) return 45
  if (description.includes(query)) return 35
  if (label.includes(query)) return 25
  return 0
}

function scoreEntry(entry: CatalogEntry, query: string): number {
  const tokens = query.split(/\s+/).filter(Boolean)
  if (!tokens.length) return 0
  let total = 0
  for (const token of tokens) {
    const score = scoreSingle(entry, token)
    if (score === 0) return 0
    total += score
  }
  return total + (tokens.length > 1 ? 20 : 0)
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function Highlight({ text, query }: { text: string; query: string }) {
  const tokens = query
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map(escapeRegExp)
  if (!tokens.length) return <>{text}</>
  const pattern = new RegExp(`(${tokens.join('|')})`, 'ig')
  const parts = text.split(pattern)
  const lowered = tokens.map((token) => token.toLowerCase())
  return (
    <>
      {parts.map((part, index) =>
        lowered.includes(part.toLowerCase()) ? (
          <mark key={index} className="rounded-[3px] bg-brand-primary/25 px-0.5 text-brand-gold">
            {part}
          </mark>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  )
}

export default function SearchPalette() {
  const [open, setOpen] = useState(false)
  const [catalog, setCatalog] = useState<CatalogEntry[] | null>(null)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<'all' | CatalogCategory>('all')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const restoreFocusRef = useRef<HTMLElement | null>(null)
  const navigate = useNavigate()
  const location = useLocation()

  const close = () => setOpen(false)

  // Open from anywhere via the header buttons or keyboard shortcuts.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOpen((value) => !value)
        return
      }
      if (event.key === 'Escape') {
        setOpen(false)
        return
      }
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target as HTMLElement | null
      const tag = target?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) return
      event.preventDefault()
      setOpen(true)
    }
    const onOpenEvent = () => setOpen(true)
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('react-bits:open-search', onOpenEvent)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('react-bits:open-search', onOpenEvent)
    }
  }, [])

  // Fetch the lightweight catalog only when the palette is first opened.
  useEffect(() => {
    if (!open || catalog) return
    let cancelled = false
    void loadCatalog()
      .then((entries) => {
        if (!cancelled) setCatalog(entries)
      })
      .catch(() => {
        if (!cancelled) setCatalog([])
      })
    return () => {
      cancelled = true
    }
  }, [open, catalog])

  // Focus management and scroll locking while open.
  useEffect(() => {
    if (!open) return
    restoreFocusRef.current = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 40)
    inputRef.current?.focus()
    return () => {
      window.clearTimeout(focusTimer)
      document.body.style.overflow = previousOverflow
      restoreFocusRef.current?.focus?.({ preventScroll: true })
    }
  }, [open])

  // Drop stale query/category state when closing.
  useEffect(() => {
    if (open) return
    setQuery('')
    setCategory('all')
    setActiveIndex(0)
  }, [open])

  const normalizedQuery = query.trim().toLowerCase()

  const results = (() => {
    if (!catalog) return []
    const pool = catalog.filter((entry) => category === 'all' || entry.category === category)
    if (!normalizedQuery) return pool
    return pool
      .map((entry) => ({ entry, score: scoreEntry(entry, normalizedQuery) }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score || a.entry.name.localeCompare(b.entry.name))
      .map((item) => item.entry)
  })()

  const listEntries = !normalizedQuery && category === 'all' ? [] : results
  const visibleEntries = normalizedQuery ? listEntries.slice(0, 32) : listEntries.slice(0, 10)

  useEffect(() => {
    setActiveIndex(0)
  }, [normalizedQuery, category])

  const activeEntry = visibleEntries[activeIndex]
  useEffect(() => {
    if (open && activeEntry) void prefetchRoute(activeEntry.route)
  }, [open, activeEntry])

  useEffect(() => {
    if (!open) return
    const node = listRef.current?.querySelector<HTMLElement>(`[data-result-index="${activeIndex}"]`)
    node?.scrollIntoView({ block: 'nearest' })
  }, [activeIndex, open, visibleEntries.length])

  const openEntry = (entry: CatalogEntry) => {
    setOpen(false)
    if (entry.category === 'backgrounds') {
      navigate(`/backgrounds?bg=${encodeURIComponent(entry.id)}`)
      return
    }
    navigate(`${entry.route}#component-${encodeURIComponent(entry.id)}`)
  }

  const jumpToCategory = (next: 'all' | CatalogCategory) => {
    setCategory(next)
    if (next !== 'all') {
      setQuery('')
      inputRef.current?.focus()
    }
  }

  const onInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (visibleEntries.length) setActiveIndex((index) => (index + 1) % visibleEntries.length)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (visibleEntries.length) setActiveIndex((index) => (index - 1 + visibleEntries.length) % visibleEntries.length)
    } else if (event.key === 'Enter') {
      event.preventDefault()
      const target = visibleEntries[activeIndex]
      if (target) openEntry(target)
    }
  }

  const onPanelKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.stopPropagation()
      close()
      return
    }
    if (event.key !== 'Tab' || !panelRef.current) return
    const focusables = panelRef.current.querySelectorAll<HTMLElement>(
      'input, button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
    )
    if (!focusables.length) return
    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  const categoryCount = (id: 'all' | CatalogCategory) => {
    if (!catalog) return null
    if (id === 'all') return catalog.length
    return catalog.filter((entry) => entry.category === id).length
  }

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-[120] flex items-start justify-center px-3 pt-[8vh] sm:px-6 sm:pt-[13vh]">
      <button
        type="button"
        aria-label="关闭搜索"
        onClick={close}
        className="search-backdrop absolute inset-0 cursor-default bg-ink-950/75 backdrop-blur-md"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="搜索组件"
        onKeyDown={onPanelKeyDown}
        className="search-panel relative flex max-h-[78svh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-ink-600/80 bg-ink-900/95 shadow-[0_40px_120px_-24px_rgba(0,0,0,0.9),0_0_0_1px_rgba(224,138,60,0.08)]"
      >
        <div className="flex items-center gap-3 border-b border-ink-700/70 px-4">
          <Search size={18} className="shrink-0 text-brand-primary" aria-hidden />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="search-results"
            aria-autocomplete="list"
            aria-activedescendant={visibleEntries[activeIndex] ? `search-result-${activeIndex}` : undefined}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onInputKeyDown}
            autoFocus
            placeholder="搜索组件名称、用途或标签…"
            className="h-14 w-full bg-transparent text-[16px] text-mist-50 outline-none placeholder:text-mist-500 sm:text-[15px]"
            autoComplete="off"
            spellCheck={false}
          />
          {query ? (
            <button
              type="button"
              onClick={() => {
                setQuery('')
                inputRef.current?.focus()
              }}
              aria-label="清空搜索"
              className="grid h-7 w-7 shrink-0 cursor-pointer place-items-center rounded-md text-mist-500 transition-colors hover:bg-ink-700/70 hover:text-mist-100"
            >
              <X size={15} />
            </button>
          ) : null}
          <button
            type="button"
            onClick={close}
            className="hidden shrink-0 cursor-pointer rounded-md border border-ink-600/70 px-2 py-1 font-mono text-[10px] tracking-wider text-mist-500 transition-colors hover:border-ink-500 hover:text-mist-200 sm:block"
            aria-label="按 Esc 关闭"
          >
            ESC
          </button>
        </div>

        <div className="scrollbar-none flex gap-1.5 overflow-x-auto border-b border-ink-800/80 px-4 py-2.5">
          {CATEGORIES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => jumpToCategory(item.id)}
              className={cn(
                'flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] transition-colors',
                category === item.id
                  ? 'bg-brand-primary/20 text-brand-primary-soft ring-1 ring-brand-primary/35'
                  : 'text-mist-400 hover:bg-ink-800 hover:text-mist-100',
              )}
            >
              {item.label}
              {categoryCount(item.id) !== null ? (
                <span className="font-mono text-[10px] opacity-60">{categoryCount(item.id)}</span>
              ) : null}
            </button>
          ))}
        </div>

        <div ref={listRef} id="search-results" role="listbox" aria-label="搜索结果" className="flex-1 overflow-y-auto p-2.5">
          {!catalog ? (
            <div className="flex flex-col items-center gap-3 px-4 py-14 text-center">
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-ink-600 border-t-brand-primary" />
              <span className="font-mono text-[12px] text-mist-500">正在准备组件索引…</span>
            </div>
          ) : !normalizedQuery && category === 'all' ? (
            <div className="px-2 py-3">
              <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-mist-500 uppercase">
                <Sparkles size={12} className="text-brand-primary" />
                共 {catalog.length} 个组件 · 输入关键词开始搜索
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => {
                      setQuery(suggestion)
                      inputRef.current?.focus()
                    }}
                    className="cursor-pointer rounded-full border border-ink-600/70 bg-ink-850/70 px-3 py-1.5 text-[12px] text-mist-300 transition-colors hover:border-brand-primary/40 hover:text-mist-50"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
              <p className="mt-6 text-[12px] leading-relaxed text-mist-500">
                也可以先按上方分类筛选，或用 <kbd className="rounded border border-ink-600 px-1 font-mono text-[10px]">↑</kbd>{' '}
                <kbd className="rounded border border-ink-600 px-1 font-mono text-[10px]">↓</kbd> 选择、回车直接打开。
              </p>
            </div>
          ) : visibleEntries.length ? (
            <>
              {!normalizedQuery ? (
                <p className="px-2.5 pt-1 pb-2 font-mono text-[11px] text-mist-500">
                  {CATEGORIES.find((item) => item.id === category)?.label} · {results.length} 个组件
                </p>
              ) : (
                <p className="px-2.5 pt-1 pb-2 font-mono text-[11px] text-mist-500">
                  找到 {results.length} 个匹配结果
                </p>
              )}
              {visibleEntries.map((entry, index) => (
                <button
                  key={`${entry.category}-${entry.id}`}
                  id={`search-result-${index}`}
                  data-result-index={index}
                  type="button"
                  role="option"
                  aria-selected={index === activeIndex}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  onClick={() => openEntry(entry)}
                  className={cn(
                    'flex w-full cursor-pointer items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors',
                    index === activeIndex ? 'bg-brand-primary/12 ring-1 ring-inset ring-brand-primary/25' : 'hover:bg-ink-800/70',
                  )}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[13px] font-medium text-mist-50">
                        <Highlight text={entry.name} query={query} />
                      </span>
                      {entry.title !== entry.name ? (
                        <span className="text-[12px] text-mist-400">
                          <Highlight text={entry.title} query={query} />
                        </span>
                      ) : null}
                      <span className="rounded-full bg-ink-700/70 px-2 py-0.5 text-[10px] text-mist-400">
                        {entry.categoryLabel}
                      </span>
                      {entry.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="font-mono text-[10px] text-brand-accent-soft/80">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <p className="mt-1 line-clamp-1 text-[12px] text-mist-400">
                      <Highlight text={entry.description} query={query} />
                    </p>
                  </div>
                  <CornerDownLeft
                    size={13}
                    className={cn(
                      'mt-1 shrink-0 text-mist-500 transition-opacity',
                      index === activeIndex ? 'opacity-100' : 'opacity-0',
                    )}
                    aria-hidden
                  />
                </button>
              ))}
              {results.length > visibleEntries.length ? (
                <p className="px-3 pt-2 pb-1 text-center font-mono text-[11px] text-mist-500">
                  还有 {results.length - visibleEntries.length} 个结果，输入更精确的关键词缩小范围
                </p>
              ) : null}
            </>
          ) : (
            <div className="px-4 py-12 text-center">
              <p className="text-[14px] text-mist-200">没有找到匹配的组件</p>
              <p className="mt-2 text-[12px] leading-relaxed text-mist-500">
                换个关键词试试，或清除当前分类筛选。
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setCategory('all')
                  inputRef.current?.focus()
                }}
                className="mt-4 cursor-pointer rounded-full border border-ink-600/70 px-4 py-1.5 font-mono text-[12px] text-mist-200 transition-colors hover:border-brand-primary/45 hover:text-mist-50"
              >
                清除搜索条件
              </button>
            </div>
          )}
        </div>

        <div className="hidden items-center justify-between border-t border-ink-800/80 px-4 py-2.5 font-mono text-[10px] text-mist-500 sm:flex">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <kbd className="rounded border border-ink-600/80 px-1.5 py-0.5">↑</kbd>
              <kbd className="rounded border border-ink-600/80 px-1.5 py-0.5">↓</kbd>
              选择
            </span>
            <span className="flex items-center gap-1.5">
              <kbd className="rounded border border-ink-600/80 px-1.5 py-0.5">↵</kbd>
              打开
            </span>
          </div>
          <span className="flex items-center gap-1.5">
            <kbd className="rounded border border-ink-600/80 px-1.5 py-0.5">esc</kbd>
            关闭
          </span>
        </div>
      </div>
    </div>,
    document.body,
  )
}