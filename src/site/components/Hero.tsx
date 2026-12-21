import PrefetchLink from './PrefetchLink'
import Aurora from '@/components/Aurora'
import BlurText from '@/components/BlurText'
import CountUp from '@/components/CountUp'
import RotatingText from '@/components/RotatingText'
import ShinyText from '@/components/ShinyText'
import StarBorder from '@/components/StarBorder'

const STATS = [
  { value: 241, suffix: '', label: '组件与特效' },
  { value: 5, suffix: '', label: '大分类' },
  { value: 4, suffix: '', label: '种技术变体' },
]

export default function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden">
      <h1 className="sr-only">React Bits · 让界面动起来的 React 动画组件库</h1>
      {/* 背景着色器：仅此一处全屏 WebGL，避免与下方展区抢占上下文 */}
      <div className="absolute inset-0" aria-hidden="true">
        <Aurora colorStops={['#e08a3c', '#c2603f', '#d9b04e']} amplitude={1.1} blend={0.6} speed={0.4} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950/55 via-ink-950/75 to-ink-950" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-5xl flex-col items-center justify-center px-5 pt-24 pb-16 text-center">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-mist-100/15 bg-ink-950/60 px-3.5 py-1.5 shadow-[0_0_32px_-14px_rgba(224,138,60,0.55)] backdrop-blur-sm">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-cyan" />
          <ShinyText
            text="241 组件 · 5 大分类 · 4 种技术变体"
            className="text-[12px] tracking-wide"
            speed={3}
          />
        </div>

        <BlurText
          text="让界面动起来"
          delay={130}
          animateBy="letters"
          direction="top"
          stepDuration={0.4}
          className="text-balance text-5xl leading-[1.05] font-semibold tracking-tight text-mist-50 sm:text-6xl md:text-7xl"
        />

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xl text-mist-300 sm:text-2xl">
          <span>用 React Bits 玩转</span>
          <RotatingText
            texts={['文本动画', '交互动效', 'UI 组件', '微交互', '着色器背景']}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            mainClassName="px-2.5 py-1 bg-brand-violet/25 text-brand-violet overflow-hidden rounded-lg"
            staggerFrom="last"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-120%' }}
            staggerDuration={0.025}
            splitLevelClassName="overflow-hidden"
            elementLevelClassName="font-medium"
            rotationInterval={2200}
          />
        </div>

        <p className="mt-6 max-w-2xl text-balance text-[15px] leading-relaxed text-mist-300 sm:text-base">
          高质量、可动画、可交互、完全可定制的 React 组件集合。每个组件都提供
          <span className="mx-1 font-mono text-mist-100">JS / TS × CSS / Tailwind</span>
          四种写法，源码直接复制进项目，改到满意为止。
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <PrefetchLink to="/text">
            <StarBorder as="span" className="inline-block px-1 py-1" color="#e89a54" duration={5}>
              <span className="px-5 font-mono text-sm font-medium">浏览组件</span>
            </StarBorder>
          </PrefetchLink>
          <PrefetchLink
            to="/install"
            className="rounded-full border border-mist-100/15 bg-ink-950/50 px-6 py-2.5 font-mono text-sm text-mist-100 backdrop-blur-sm transition-colors hover:border-mist-100/35 hover:text-mist-50"
          >
            安装使用
          </PrefetchLink>
        </div>

        <dl className="mt-14 grid w-full max-w-2xl grid-cols-3 gap-3 sm:gap-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="hairline-card px-3 py-5 text-center">
              <dd className="font-mono text-3xl font-semibold tabular-nums text-mist-50 sm:text-4xl">
                <CountUp to={stat.value} duration={2} />
                <span className="text-brand-violet">{stat.suffix}</span>
              </dd>
              <dt className="mt-1.5 text-[12px] text-mist-500">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink-950 to-transparent" />
    </section>
  )
}
