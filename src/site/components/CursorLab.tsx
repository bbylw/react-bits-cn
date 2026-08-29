import { useState } from 'react'
import BlobCursor from '@/components/BlobCursor'
import ClickSpark from '@/components/ClickSpark'
import GhostCursor from '@/components/GhostCursor'
import SwarmCursor from '@/components/SwarmCursor'
import { cn } from '@/lib/utils'

/**
 * 光标类组件都是全屏 overlay，同时挂载会互相覆盖。
 * 这里改成"一次只激活一个"，让用户在同一块画布里切换体验。
 */
const CURSORS = [
  {
    id: 'blob',
    name: 'BlobCursor',
    desc: '黏性球状光标，跟随指针拖出由大到小的多层拖影，可通过 SVG 滤镜控制融合强度。',
    render: () => <BlobCursor blobType="circle" fillColor="#7c5cff" trailCount={3} sizes={[52, 110, 66]} />,
  },
  {
    id: 'swarm',
    name: 'SwarmCursor',
    desc: '粒子群集光标，成百上千个粒子围拢指针、互相挤让，静止时缓缓散开。',
    render: () => <SwarmCursor color="#c4b5fd" accentColor="#22d3ee" />,
  },
  {
    id: 'ghost',
    name: 'GhostCursor',
    desc: '拖尾残影光标，指针移动时留下一串逐渐消散的半透明重影。',
    render: () => <GhostCursor />,
  },
  {
    id: 'spark',
    name: 'ClickSpark',
    desc: '点击迸发火花。包裹任意元素即可，点击时会从落点炸开一圈粒子。',
    render: () => (
      <ClickSpark sparkColor="#f472b6" sparkSize={12} sparkRadius={22} sparkCount={10} duration={450}>
        <div className="grid h-full w-full place-items-center">
          <span className="rounded-full border border-mist-100/20 bg-ink-950/70 px-5 py-2.5 font-mono text-sm text-mist-100">
            点我一下
          </span>
        </div>
      </ClickSpark>
    ),
  },
]

export default function CursorLab() {
  const [activeId, setActiveId] = useState(CURSORS[0].id)
  const active = CURSORS.find((item) => item.id === activeId) ?? CURSORS[0]

  return (
    <div className="hairline-card overflow-hidden bg-ink-900/70">
      <div className="flex flex-wrap items-center gap-2 border-b border-ink-700/60 p-3">
        <span className="mr-1 font-mono text-[11px] tracking-widest text-mist-500 uppercase">Cursor Lab</span>
        {CURSORS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveId(item.id)}
            className={cn(
              'cursor-pointer rounded-md px-2.5 py-1 font-mono text-[12px] transition-colors',
              item.id === activeId
                ? 'bg-brand-violet/25 text-brand-violet'
                : 'bg-ink-700/50 text-mist-300 hover:text-mist-50',
            )}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="demo-surface relative h-[320px] cursor-none overflow-hidden">
        {active.render()}
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          <p className="font-mono text-[13px] text-mist-500">在此区域内移动指针</p>
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-mono text-[15px] text-mist-50">{active.name}</h3>
        <p className="mt-1.5 text-[13px] leading-relaxed text-mist-300">{active.desc}</p>
      </div>
    </div>
  )
}
