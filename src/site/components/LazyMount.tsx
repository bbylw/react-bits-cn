import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

type LazyMountProps = {
  children: ReactNode
  /** 占位高度，避免懒挂载导致布局跳动 */
  minHeight?: number
  /** 提前多少距离开始挂载，离开同样范围后卸载以释放动画循环与 WebGL 上下文 */
  rootMargin?: string
  className?: string
}

/**
 * 只有当卡片滚动进入视口附近时才真正挂载内容。
 * 页面里同时存在上百个动画组件，全部立即挂载会拖垮主线程，
 * 尤其是 WebGL / Canvas 类组件会各自抢占一个 WebGL 上下文。
 *
 * 滚远后卸载同样重要：否则一路滚到底的页面会把所有 Canvas 与
 * requestAnimationFrame 循环都留在后台持续消耗电量。
 */
export default function LazyMount({
  children,
  minHeight = 220,
  rootMargin = '480px 0px',
  className,
}: LazyMountProps) {
  const holderRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = holderRef.current
    if (!node) return

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) setVisible(entry.isIntersecting)
      },
      { rootMargin },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [rootMargin])

  return (
    <div ref={holderRef} className={cn('relative', className)} style={{ minHeight }}>
      {visible ? (
        children
      ) : (
        <div
          aria-hidden
          className="pointer-events-none flex h-full w-full items-center justify-center gap-2 opacity-60"
        >
          <span className="lazy-dot h-2 w-2 rounded-full bg-mist-400" />
          <span className="lazy-dot h-2 w-2 rounded-full bg-mist-400 [animation-delay:160ms]" />
          <span className="lazy-dot h-2 w-2 rounded-full bg-mist-400 [animation-delay:320ms]" />
        </div>
      )}
    </div>
  )
}