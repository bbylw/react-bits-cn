import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Search,
  Shuffle as ShuffleIcon,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { BACKGROUNDS, BACKGROUND_COMPONENTS } from '../data/backgrounds'

const TAG_OPTIONS = ['all', 'ogl', 'three', 'vgpu'] as const
type TagFilter = (typeof TAG_OPTIONS)[number]

const TAG_LABELS: Record<TagFilter, string> = {
  all: '全部',
  ogl: 'ogl',
  three: 'three',
  vgpu: 'vgpu',
}

function StageFallback() {
  return (
    <div className="grid h-full w-full place-items-center bg-ink-950">
      <div className="flex items-center gap-2.5 font-mono text-[12px] text-mist-500">
        <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-ink-600 border-t-brand-primary" />
        正在装载着色器…
      </div>
    </div>
  )
}

/**
 * 背景剧场：69 个 WebGL 背景组件共用一个舞台。
 * 浏览器对同时存在的 WebGL 上下文有数量上限（通常 8～16 个），
 * 同时渲染会直接黑屏，因此严格保证同一时刻只有一个被挂载；
 * 切换时用 key 强制卸载旧的，释放其上下文。
 */
export default function BackgroundTheater() {
  const [searchParams, setSearchParams] = useSearchParams()
  const paramBg = searchParams.get('bg')
  const initialId = paramBg && BACKGROUND_COMPONENTS[paramBg] ? paramBg : BACKGROUNDS[0].id
  const [activeId, setActiveId] = useState(initialId)
  const activeIdRef = useRef(activeId)
  activeIdRef.current = activeId
  const stageRef = useRef<HTMLDivElement>(null)
  const [query, setQuery] = useState('')
  const [tag, setTag] = useState<TagFilter>('all')
  const [isFullscreen, setIsFullscreen] = useState(false)

  // Keep state in sync when a deep link (?bg=...) arrives from the search palette or back/forward.
  useEffect(() => {
    if (paramBg && BACKGROUND_COMPONENTS[paramBg] && paramBg !== activeIdRef.current) {
      setActiveId(paramBg)
    }
  }, [paramBg])

  useEffect(() => {
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  const selectBackground = useCallback(
    (id: string) => {
      if (!BACKGROUND_COMPONENTS[id]) return
      setActiveId(id)
      setSearchParams(
        (previous) => {
          const next = new URLSearchParams(previous)
          next.set('bg', id)
          return next
        },
        { replace: true },
      )
    },
    [setSearchParams],
  )

  const normalizedQuery = query.trim().toLowerCase()

  const filtered = useMemo(() => {
    return BACKGROUNDS.filter((item) => {
      if (tag !== 'all' && !item.tags?.includes(tag)) return false
      if (!normalizedQuery) return true
      const haystack = `${item.name} ${item.id} ${item.desc} ${item.tags?.join(' ') ?? ''}`.toLowerCase()
      return haystack.includes(normalizedQuery)
    })
  }, [normalizedQuery, tag])

  const activeIndex = BACKGROUNDS.findIndex((item) => item.id === activeId)
  const active = BACKGROUNDS[activeIndex] ?? BACKGROUNDS[0]
  const ActiveBackground = BACKGROUND_COMPONENTS[active.id]

  const pickRandom = useCallback(() => {
    const pool = filtered.length > 0 ? filtered : BACKGROUNDS
    if (pool.length <= 1) return
    let next = activeId
    let guard = 0
    while (next === activeId && guard < 20) {
      next = pool[Math.floor(Math.random() * pool.length)].id
      guard += 1
    }
    if (next !== activeId) selectBackground(next)
  }, [activeId, filtered, selectBackground])

  const step = useCallback(
    (direction: 1 | -1) => {
      const pool = filtered.length > 0 ? filtered : BACKGROUNDS
      const currentPos = pool.findIndex((item) => item.id === activeId)
      const base = currentPos === -1 ? 0 : currentPos
      const next = pool[(base + direction + pool.length) % pool.length]
      if (next) selectBackground(next.id)
    },
    [activeId, filtered, selectBackground],
  )

  const toggleFullscreen = async () => {
    const node = stageRef.current
    if (!node) return
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen()
      } else {
        await node.requestFullscreen()
      }
    } catch {
      // Fullscreen may be blocked by an iframe or browser policy; ignore gracefully.
    }
  }

  const tagCount = (option: TagFilter) => {
    if (option === 'all') return BACKGROUNDS.length
    return BACKGROUNDS.filter((item) => item.tags?.includes(option)).length
  }

  return (
    <div>
      <div className="hairline-card overflow-hidden bg-ink-900/70">
        <div
          ref={stageRef}
          className={cn(
            'relative overflow-hidden bg-ink-950',
            isFullscreen ? 'h-screen w-screen' : 'h-[360px] rounded-t-2xl sm:h-[460px]',
          )}
        >
          <div key={active.id} className="absolute inset-0">
            <Suspense fallback={<StageFallback />}>
              <ActiveBackground {...(active.props ?? {})} />
            </Suspense>
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink-900/90 to-transparent" />
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <span className="rounded-full bg-ink-950/75 px-2.5 py-1 font-mono text-[11px] text-mist-100 backdrop-blur-sm">
              {activeIndex + 1} / {BACKGROUNDS.length}
            </span>
            <span className="hidden rounded-full bg-ink-950/60 px-2.5 py-1 font-mono text-[11px] text-mist-300 backdrop-blur-sm sm:inline">
              {active.id}
            </span>
          </div>
          <button
            type="button"
            onClick={() => void toggleFullscreen()}
            aria-label={isFullscreen ? '退出全屏预览' : '全屏预览'}
            title={isFullscreen ? '退出全屏' : '全屏预览'}
            className="absolute top-3 right-3 grid h-8 w-8 cursor-pointer place-items-center rounded-full bg-ink-950/70 text-mist-200 backdrop-blur-sm transition-colors hover:bg-ink-800 hover:text-mist-50"
          >
            {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          </button>
        </div>

        <div className="flex flex-wrap items-start justify-between gap-4 border-t border-ink-700/60 p-4">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-mono text-[16px] font-medium text-mist-50">{active.name}</h3>
              <span className="font-mono text-[12px] text-mist-500">{active.id}</span>
              {active.tags?.map((itemTag) => (
                <span
                  key={itemTag}
                  className="rounded-full bg-ink-700/70 px-2 py-0.5 font-mono text-[10px] text-mist-300"
                >
                  {itemTag}
                </span>
              ))}
            </div>
            <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-mist-300">{active.desc}</p>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="上一个背景"
              title="上一个"
              className="grid h-8 w-8 cursor-pointer place-items-center rounded-md bg-ink-700/50 text-mist-200 transition-colors hover:bg-ink-700 hover:text-mist-50"
            >
              <ChevronLeft size={15} />
            </button>
            <button
              type="button"
              onClick={pickRandom}
              className="flex h-8 cursor-pointer items-center gap-1.5 rounded-md bg-ink-700/60 px-3 font-mono text-[12px] text-mist-100 transition-colors hover:bg-brand-primary/22"
            >
              <ShuffleIcon size={13} />
              随机
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="下一个背景"
              title="下一个"
              className="grid h-8 w-8 cursor-pointer place-items-center rounded-md bg-ink-700/50 text-mist-200 transition-colors hover:bg-ink-700 hover:text-mist-50"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-5 rounded-2xl border border-ink-800/80 bg-ink-900/35 p-3.5 sm:p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-xs">
            <Search
              size={14}
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-mist-500"
              aria-hidden
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="搜索背景名称或效果…"
              aria-label="搜索背景"
              className="h-9 w-full rounded-lg border border-ink-600/60 bg-ink-950/60 pr-8 pl-8 text-[16px] text-mist-100 outline-none transition-colors placeholder:text-mist-500 focus:border-brand-primary/50 sm:text-[12px]"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="清空背景搜索"
                className="absolute top-1/2 right-2 grid h-6 w-6 -translate-y-1/2 cursor-pointer place-items-center rounded text-mist-500 hover:text-mist-100"
              >
                <X size={12} />
              </button>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="按依赖库筛选背景">
            {TAG_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={tag === option}
                onClick={() => setTag(option)}
                className={cn(
                  'flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] transition-colors',
                  tag === option
                    ? 'bg-brand-primary/18 text-brand-primary-soft ring-1 ring-inset ring-brand-primary/30'
                    : 'bg-ink-800/60 text-mist-400 hover:bg-ink-700/70 hover:text-mist-100',
                )}
              >
                {TAG_LABELS[option]}
                <span className="text-[10px] opacity-55">{tagCount(option)}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-ink-800/70 pt-3">
          {filtered.length > 0 ? (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => selectBackground(item.id)}
                title={`${item.name} · ${item.id}`}
                aria-pressed={item.id === activeId}
                className={cn(
                  'cursor-pointer rounded-md px-2.5 py-1.5 font-mono text-[12px] transition-colors',
                  item.id === activeId
                    ? 'bg-brand-primary/22 text-brand-primary-soft ring-1 ring-inset ring-brand-primary/30'
                    : 'bg-ink-800/60 text-mist-300 hover:bg-ink-700 hover:text-mist-50',
                )}
              >
                {item.name}
              </button>
            ))
          ) : (
            <div className="flex w-full flex-col items-center gap-3 py-6 text-center">
              <p className="font-mono text-[12px] text-mist-400">没有匹配「{query}」的背景</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setTag('all')
                }}
                className="cursor-pointer rounded-full border border-ink-600/70 px-3 py-1 font-mono text-[11px] text-mist-200 transition-colors hover:border-brand-primary/45 hover:text-mist-50"
              >
                清除筛选
              </button>
            </div>
          )}
        </div>
        <p className="mt-3 font-mono text-[11px] text-mist-600">
          共 {filtered.length} 个可切换背景 · 同一时刻只挂载一个 WebGL 画布
        </p>
      </div>
    </div>
  )
}