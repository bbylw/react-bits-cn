import { Suspense, useCallback, useState } from 'react'
import { Shuffle as ShuffleIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { BACKGROUNDS, BACKGROUND_COMPONENTS } from '../data/backgrounds'

function StageFallback() {
  return (
    <div className="grid h-full w-full place-items-center">
      <div className="flex items-center gap-2.5 font-mono text-[12px] text-mist-500">
        <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-ink-600 border-t-brand-violet" />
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
  const [activeId, setActiveId] = useState(BACKGROUNDS[0].id)
  const activeIndex = BACKGROUNDS.findIndex((item) => item.id === activeId)
  const active = BACKGROUNDS[activeIndex] ?? BACKGROUNDS[0]
  const ActiveBackground = BACKGROUND_COMPONENTS[active.id]

  const pickRandom = useCallback(() => {
    let next = activeIndex
    while (next === activeIndex && BACKGROUNDS.length > 1) {
      next = Math.floor(Math.random() * BACKGROUNDS.length)
    }
    setActiveId(BACKGROUNDS[next].id)
  }, [activeIndex])

  return (
    <div>
      <div className="hairline-card overflow-hidden bg-ink-900/70">
        <div className="relative h-[360px] overflow-hidden rounded-t-2xl bg-ink-950 sm:h-[460px]">
          <div key={active.id} className="absolute inset-0">
            <Suspense fallback={<StageFallback />}>
              <ActiveBackground {...(active.props ?? {})} />
            </Suspense>
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink-900/90 to-transparent" />
          <div className="absolute top-3 left-3">
            <span className="rounded-full bg-ink-950/75 px-2.5 py-1 font-mono text-[11px] text-mist-100 backdrop-blur-sm">
              {activeIndex + 1} / {BACKGROUNDS.length}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-start justify-between gap-4 border-t border-ink-700/60 p-4">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-mono text-[15px] text-mist-50">{active.name}</h3>
              <span className="font-mono text-[12px] text-mist-500">{active.id}</span>
              {active.tags?.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-ink-700/70 px-2 py-0.5 font-mono text-[10px] text-mist-300"
                >
                  {tag}
                </span>
              ))}
            </div>
            <p className="mt-1.5 text-[13px] leading-relaxed text-mist-300">{active.desc}</p>
          </div>
          <button
            type="button"
            onClick={pickRandom}
            className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md bg-ink-700/60 px-3 py-1.5 font-mono text-[12px] text-mist-100 transition-colors hover:bg-brand-violet/25"
          >
            <ShuffleIcon size={13} />
            随机
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {BACKGROUNDS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveId(item.id)}
            className={cn(
              'cursor-pointer rounded-md px-2.5 py-1 font-mono text-[12px] transition-colors',
              item.id === activeId
                ? 'bg-brand-violet/25 text-brand-violet'
                : 'bg-ink-800/70 text-mist-300 hover:bg-ink-700 hover:text-mist-50',
            )}
          >
            {item.name}
          </button>
        ))}
      </div>
    </div>
  )
}
