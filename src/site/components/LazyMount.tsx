import { useEffect, useRef, useState, type ReactNode } from 'react'

type LazyMountProps = {
  children: ReactNode
  /** 占位高度，避免懒挂载导致布局跳动 */
  minHeight?: number
  /** 提前多少距离开始挂载 */
  rootMargin?: string
  className?: string
}

/**
 * 只有当卡片滚动进入视口附近时才真正挂载内容。
 * 页面里同时存在上百个动画组件，全部立即挂载会拖垮主线程，
 * 尤其是 WebGL / Canvas 类组件会各自抢占一个 WebGL 上下文。
 */
export default function LazyMount({
  children,
  minHeight = 220,
  rootMargin = '320px',
  className,
}: LazyMountProps) {
  const holderRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = holderRef.current
    if (!node || visible) return

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [visible, rootMargin])

  return (
    <div ref={holderRef} className={className} style={{ minHeight }}>
      {visible ? children : null}
    </div>
  )
}
