import { lazy, Suspense, useState, type ComponentType } from 'react'
import {
  Bell,
  Check,
  Copy,
  Home,
  LayoutGrid,
  Mail,
  MousePointer2,
  Search,
  Settings,
  Sparkles,
  Terminal,
  Type,
  User,
  Waves,
} from 'lucide-react'
import AnimatedContent from '@/components/AnimatedContent'
import SpotlightCard from '@/components/SpotlightCard'
import Hero from '../components/Hero'
import PrefetchLink from '../components/PrefetchLink'
import Showcase from '../components/Showcase'
import { prefetchRoute } from '../lib/routes'
import { usePageMeta } from '../lib/usePageMeta'

// Below-the-fold demos are split out and only fetched when their card nears the viewport.
const DecryptedText = lazy(() => import('@/components/DecryptedText'))
const Magnet = lazy(() => import('@/components/Magnet'))
const Dock = lazy(() => import('@/components/Dock'))
const LogoLoop = lazy(() => import('@/components/LogoLoop'))
const Counter = lazy(() => import('@/components/Counter'))

const HOME_DESCRIPTION =
  '241 个高质量、可动画、可交互、完全可定制的 React 组件，覆盖文本动画、交互效果、UI 组件、微交互与着色器背景。源码即组件，复制即用。'

const FEATURES = [
  {
    title: '源码交付',
    desc: '组件不作为 npm 包发布，交付的是完整源码。贴进项目即可自由改样式、改逻辑，没有黑盒。',
  },
  {
    title: '四种技术变体',
    desc: '每个组件都提供 JS/TS × CSS/Tailwind 四种写法，后缀即标识，团队用什么就选什么。',
  },
  {
    title: '按需依赖',
    desc: '用到哪个装哪个：motion 管过渡、gsap 管编排、ogl 与 three 管着色器，互不牵连。',
  },
  {
    title: '持续生长',
    desc: '组件库持续补充新组件与变体，覆盖文本、交互、UI 模块、微交互与整屏背景五大方向。',
  },
]

type CategoryItem = {
  to: string
  en: string
  name: string
  count: number | string
  desc: string
  action: string
  icon: ComponentType<{ size?: number; className?: string }>
  iconClass: string
  glowClass: string
  eyebrowClass: string
}

const CATEGORIES: CategoryItem[] = [
  {
    to: '/text',
    en: 'Text Animations',
    name: '文本动画',
    count: 33,
    desc: '逐字入场、字符解扰、翻页牌、ASCII 立体渲染 —— 让文字拥有呼吸感。',
    action: '浏览文本动画',
    icon: Type,
    iconClass: 'bg-brand-primary/12 text-brand-primary-soft ring-brand-primary/25',
    glowClass: 'bg-brand-primary/12 group-hover:bg-brand-primary/22',
    eyebrowClass: 'text-brand-primary-soft',
  },
  {
    to: '/motion',
    en: 'Animations',
    name: '交互效果',
    count: 39,
    desc: '磁吸、流光、粒子场、着色器光标 —— 把指针行为变成界面反馈。',
    action: '浏览交互效果',
    icon: MousePointer2,
    iconClass: 'bg-brand-accent/12 text-brand-accent-soft ring-brand-accent/25',
    glowClass: 'bg-brand-accent/12 group-hover:bg-brand-accent/22',
    eyebrowClass: 'text-brand-accent-soft',
  },
  {
    to: '/components',
    en: 'Components',
    name: 'UI 组件',
    count: 49,
    desc: '导航、画廊、卡片、表单 —— 可直接嵌入产品的成品模块。',
    action: '浏览 UI 组件',
    icon: LayoutGrid,
    iconClass: 'bg-brand-gold/12 text-brand-gold ring-brand-gold/25',
    glowClass: 'bg-brand-gold/10 group-hover:bg-brand-gold/20',
    eyebrowClass: 'text-brand-gold',
  },
  {
    to: '/micro',
    en: 'Micro',
    name: '微交互',
    count: 51,
    desc: '状态球、代理授权、提示词输入与弹性反馈 —— 面向 AI 界面与高频操作的细粒度控件。',
    action: '浏览微交互',
    icon: Sparkles,
    iconClass: 'bg-brand-clay/14 text-brand-clay ring-brand-clay/25',
    glowClass: 'bg-brand-clay/12 group-hover:bg-brand-clay/20',
    eyebrowClass: 'text-brand-clay',
  },
  {
    to: '/backgrounds',
    en: 'Backgrounds',
    name: '背景特效',
    count: 69,
    desc: '极光、流体、星系、网格 —— 全部由着色器实时渲染的整屏视觉。',
    action: '打开背景剧场',
    icon: Waves,
    iconClass: 'bg-brand-accent/12 text-brand-accent-soft ring-brand-accent/25',
    glowClass: 'bg-brand-accent/12 group-hover:bg-brand-accent/22',
    eyebrowClass: 'text-brand-accent-soft',
  },
  {
    to: '/install',
    en: 'Get Started',
    name: '安装使用',
    count: '3 种方式',
    desc: '三种接入方式、四种技术变体，以及一份可直接复制的最短上手路径。',
    action: '查看安装指南',
    icon: Terminal,
    iconClass: 'bg-mist-100/8 text-mist-100 ring-mist-100/15',
    glowClass: 'bg-mist-100/6 group-hover:bg-mist-100/10',
    eyebrowClass: 'text-mist-300',
  },
]

const DOCK_ITEMS = [
  { icon: <Home size={18} />, label: '首页', onClick: () => {} },
  { icon: <Search size={18} />, label: '搜索', onClick: () => {} },
  { icon: <Mail size={18} />, label: '消息', onClick: () => {} },
  { icon: <Bell size={18} />, label: '通知', onClick: () => {} },
  { icon: <User size={18} />, label: '我的', onClick: () => {} },
  { icon: <Settings size={18} />, label: '设置', onClick: () => {} },
]

const makeLogo = (label: string, color: string) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="140" height="44" viewBox="0 0 140 44"><rect width="140" height="44" rx="10" fill="${color}"/><text x="70" y="28" text-anchor="middle" font-family="ui-monospace,monospace" font-size="16" font-weight="700" fill="#0b0913">${label}</text></svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

const LOGOS = [
  { src: makeLogo('REACT', '#f0b478'), alt: 'React' },
  { src: makeLogo('VITE', '#d9b04e'), alt: 'Vite' },
  { src: makeLogo('TAILWIND', '#97c9bf'), alt: 'Tailwind' },
  { src: makeLogo('TYPESCRIPT', '#e08a3c'), alt: 'TypeScript' },
  { src: makeLogo('BUN', '#d98363'), alt: 'Bun' },
  { src: makeLogo('GSAP', '#c6bbb0'), alt: 'GSAP' },
]

const INSTALL_COMMAND = 'npx shadcn@latest add @react-bits/BlurText-TS-TW'

function DemoFallback() {
  return <div aria-hidden className="h-full w-full animate-pulse rounded-xl bg-ink-800/40" />
}

function openSearch() {
  window.dispatchEvent(new Event('react-bits:open-search'))
}

function QuickInstall() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(INSTALL_COMMAND)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="mx-auto mt-8 flex max-w-xl items-center justify-between gap-3 rounded-xl border border-ink-700/80 bg-ink-950/70 px-4 py-3 text-left ring-1 ring-white/[0.02] backdrop-blur-sm">
      <code className="min-w-0 truncate font-mono text-[12px] text-mist-300">
        <span className="mr-2 text-brand-primary">$</span>
        {INSTALL_COMMAND}
      </code>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? '已复制命令' : '复制命令'}
        className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-ink-600/70 px-2.5 py-1 font-mono text-[11px] text-mist-300 transition-colors hover:border-brand-primary/45 hover:text-mist-50"
      >
        {copied ? <Check size={12} aria-hidden /> : <Copy size={12} aria-hidden />}
        {copied ? '已复制' : '复制'}
      </button>
    </div>
  )
}

export default function HomePage() {
  usePageMeta(undefined, HOME_DESCRIPTION)

  return (
    <>
      <Hero />

      {/* 什么是 React Bits */}
      <section className="relative border-t border-ink-800/60 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <AnimatedContent distance={60} direction="horizontal" duration={0.9}>
              <span className="font-mono text-[11px] tracking-[0.28em] text-brand-primary uppercase">
                What is React Bits
              </span>
              <h2 className="mt-4 text-3xl font-semibold leading-snug tracking-tight text-mist-50 sm:text-4xl">
                一个把源码交给你的
                <br />
                动画组件库
              </h2>
              <p className="mt-5 flex items-center gap-2 font-mono text-sm text-mist-500">
                <Sparkles size={14} className="text-brand-accent" />
                共收录 241 个组件
              </p>
            </AnimatedContent>

            <AnimatedContent distance={60} direction="vertical" delay={0.1} duration={0.9}>
              <div className="flex flex-col gap-5 text-[15px] leading-relaxed text-mist-300">
                <p>
                  React Bits 是一套面向 React 的动画与交互组件集合，覆盖
                  <span className="mx-1 text-mist-50">文本动画</span>、
                  <span className="mx-1 text-mist-50">交互效果</span>、
                  <span className="mx-1 text-mist-50">UI 组件</span>、
                  <span className="mx-1 text-mist-50">微交互</span>与
                  <span className="mx-1 text-mist-50">背景特效</span>
                  五大方向。它刻意不发布成 npm 包 —— 源码本身才是交付物。
                </p>
                <p>
                  这意味着没有版本升级的牵绊，也没有样式覆盖的拉锯战。看中哪个效果，把源码复制进项目，
                  调参数、改结构、换实现，都不受约束。组件之间彼此独立，装一个不会影响另一个。
                </p>
                <p>
                  为了让不同技术栈的团队都能直接用，每个组件都提供
                  <span className="mx-1 font-mono text-mist-100">JS-CSS</span>、
                  <span className="mx-1 font-mono text-mist-100">JS-TW</span>、
                  <span className="mx-1 font-mono text-mist-100">TS-CSS</span>、
                  <span className="mx-1 font-mono text-mist-100">TS-TW</span>
                  四种写法。
                </p>
              </div>
            </AnimatedContent>
          </div>

          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature, index) => (
              <AnimatedContent key={feature.title} distance={40} delay={index * 0.08} duration={0.7}>
                <SpotlightCard className="h-full p-6" spotlightColor="rgba(224, 138, 60, 0.16)">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[10px] text-brand-primary/70">0{index + 1}</span>
                    <h3 className="text-base font-medium text-mist-50">{feature.title}</h3>
                  </div>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-mist-300">{feature.desc}</p>
                </SpotlightCard>
              </AnimatedContent>
            ))}
          </div>
        </div>
      </section>

      {/* 精选组件 */}
      <section className="relative border-t border-ink-800/60 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] tracking-[0.28em] text-brand-primary uppercase">
                Featured
              </span>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-mist-50 sm:text-3xl">
                先看看这六个
              </h2>
              <p className="mt-2.5 max-w-xl text-[14px] leading-relaxed text-mist-300">
                从五个分类里选出六个代表作，鼠标可以直接交互。点「查看源码」可分别查看 TSX 与 CSS。
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={openSearch}
                className="flex cursor-pointer items-center gap-1.5 rounded-full border border-ink-600/70 px-4 py-2 font-mono text-[13px] text-mist-200 transition-colors hover:border-brand-primary/45 hover:text-mist-50"
              >
                <Search size={13} aria-hidden />
                搜索全部组件
              </button>
              <PrefetchLink
                to="/components"
                className="rounded-full border border-mist-100/15 px-4 py-2 font-mono text-[13px] text-mist-100 transition-colors hover:border-brand-primary/50 hover:text-mist-50"
              >
                查看全部组件
              </PrefetchLink>
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            <Showcase
              name="DecryptedText"
              description="字符从乱码逐位还原成最终文本，可指定字符集与迭代轮数。"
              tags={['motion']}
            >
              <Suspense fallback={<DemoFallback />}>
                <DecryptedText
                  text="解密完成"
                  speed={70}
                  maxIterations={14}
                  characters="ABCD1234!?"
                  className="text-2xl text-mist-100"
                  parentClassName="text-2xl font-medium"
                  encryptedClassName="text-brand-accent"
                />
              </Suspense>
            </Showcase>

            <Showcase name="Magnet" description="元素被指针磁吸靠近，松手后以弹性过渡归位。">
              <Suspense fallback={<DemoFallback />}>
                <Magnet padding={90} magnetStrength={2.4}>
                  <div className="rounded-full bg-gradient-to-br from-brand-primary to-brand-accent px-6 py-5 font-mono text-sm font-semibold text-ink-950">
                    把指针移过来
                  </div>
                </Magnet>
              </Suspense>
            </Showcase>

            <Showcase name="SpotlightCard" description="卡片内的聚光跟随指针移动，适合深色卡片墙。">
              <SpotlightCard className="w-full p-6" spotlightColor="rgba(224, 138, 60, 0.2)">
                <h4 className="text-base font-medium text-mist-50">聚光卡片</h4>
                <p className="mt-2 text-[13px] leading-relaxed text-mist-300">
                  指针移动时，一层柔光会跟随照亮卡片内部。
                </p>
              </SpotlightCard>
            </Showcase>

            <Showcase name="Dock" description="macOS 风格 Dock，图标随指针距离放大。">
              <Suspense fallback={<DemoFallback />}>
                <Dock items={DOCK_ITEMS} panelHeight={58} baseItemSize={44} magnification={64} distance={130} />
              </Suspense>
            </Showcase>

            <Showcase name="LogoLoop" description="品牌 logo 无缝跑马灯，支持悬停暂停与缩放。" height={130}>
              <Suspense fallback={<DemoFallback />}>
                <LogoLoop logos={LOGOS} speed={70} logoHeight={34} gap={46} pauseOnHover scaleOnHover />
              </Suspense>
            </Showcase>

            <Showcase name="Counter" description="翻转式数字计数器，每位数字独立滚动。" height={180}>
              <Suspense fallback={<DemoFallback />}>
                <Counter
                  value={2026}
                  fontSize={72}
                  gap={8}
                  textColor="#f2f0fb"
                  fontWeight={700}
                  bounce={0.25}
                  motionBlur
                />
              </Suspense>
            </Showcase>
          </div>
        </div>
      </section>

      {/* 分类入口 */}
      <section className="relative border-t border-ink-800/60 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <span className="font-mono text-[11px] tracking-[0.28em] text-brand-primary uppercase">
            Browse by Category
          </span>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-mist-50 sm:text-3xl">
            按分类浏览
          </h2>
          <p className="mt-2.5 max-w-xl text-[14px] leading-relaxed text-mist-300">
            每个分类独立成页，只加载该页所需的组件；也可以随时用顶部搜索定位全部 241 个组件。
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((category) => {
              const Icon = category.icon
              return (
                <PrefetchLink
                  key={category.to}
                  to={category.to}
                  onPointerEnter={() => void prefetchRoute(category.to)}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-ink-700/80 bg-ink-900/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-mist-100/20 hover:shadow-[0_24px_60px_-34px_rgba(0,0,0,0.9)]"
                >
                  <div
                    className={`pointer-events-none absolute -top-24 -right-16 h-52 w-52 rounded-full blur-3xl transition-colors duration-500 ${category.glowClass}`}
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -right-2 -bottom-4 font-mono text-[76px] leading-none font-semibold tracking-tighter text-mist-100/[0.035] select-none"
                  >
                    {typeof category.count === 'number' ? String(category.count).padStart(2, '0') : 'CLI'}
                  </span>
                  <div className="relative flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className={`grid h-10 w-10 place-items-center rounded-xl ring-1 ring-inset transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 ${category.iconClass}`}
                      >
                        <Icon size={18} />
                      </span>
                      <span className="rounded-full border border-ink-600/60 bg-ink-950/40 px-2.5 py-1 font-mono text-[11px] text-mist-400">
                        {typeof category.count === 'number' ? `${category.count} 个组件` : category.count}
                      </span>
                    </div>
                    <span
                      className={`mt-5 font-mono text-[10px] tracking-[0.2em] uppercase ${category.eyebrowClass}`}
                    >
                      {category.en}
                    </span>
                    <h3 className="mt-1.5 text-xl font-medium text-mist-50">{category.name}</h3>
                    <p className="mt-2 flex-1 text-[13px] leading-relaxed text-mist-300">{category.desc}</p>
                    <span className="mt-5 inline-flex w-fit items-center border-b border-transparent pb-0.5 font-mono text-[12px] text-mist-200 transition-colors group-hover:border-brand-primary/50 group-hover:text-brand-primary-soft">
                      {category.action}
                    </span>
                  </div>
                </PrefetchLink>
              )
            })}
          </div>
        </div>
      </section>

      {/* 起步引导 */}
      <section className="relative border-t border-ink-800/60 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="font-mono text-[11px] tracking-[0.28em] text-brand-primary uppercase">
              Get Started
            </span>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-mist-50 sm:text-3xl">
              三十秒接入
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-mist-300">
              把 react-bits 注册为 registry，之后一条命令就能把任意组件拉进项目。
            </p>
            <QuickInstall />
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <PrefetchLink
                to="/install"
                className="rounded-full bg-brand-primary px-6 py-2.5 font-mono text-sm font-medium text-ink-950 transition-opacity hover:opacity-90"
              >
                完整安装指南
              </PrefetchLink>
              <PrefetchLink
                to="/backgrounds"
                className="rounded-full border border-mist-100/15 px-6 py-2.5 font-mono text-sm text-mist-100 transition-colors hover:border-mist-100/35"
              >
                先看背景特效
              </PrefetchLink>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}