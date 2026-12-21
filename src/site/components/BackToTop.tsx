import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      // Hide near the footer where its own full-width "回到顶部" button is easy to reach.
      setVisible(y > 720 && max - y > 420)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="回到顶部"
      title="回到顶部"
      tabIndex={visible ? undefined : -1}
      className={cn(
        'fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-ink-600/70 bg-ink-900/85 text-mist-200 shadow-[0_12px_36px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl transition-all duration-300 hover:border-brand-primary/50 hover:text-mist-50 sm:right-6 sm:bottom-6 sm:h-11 sm:w-11',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0',
      )}
    >
      <ArrowUp size={17} />
    </button>
  )
}