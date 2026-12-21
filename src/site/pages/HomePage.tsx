import { Bell, Home, Mail, Search, Settings, Sparkles, User } from 'lucide-react'
import AnimatedContent from '@/components/AnimatedContent'
import Counter from '@/components/Counter'
import DecryptedText from '@/components/DecryptedText'
import Dock from '@/components/Dock'
import LogoLoop from '@/components/LogoLoop'
import Magnet from '@/components/Magnet'
import SpotlightCard from '@/components/SpotlightCard'
import Hero from '../components/Hero'
import PrefetchLink from '../components/PrefetchLink'
import Showcase from '../components/Showcase'

const FEATURES = [
  {
    title: '复制即用',
    desc: '它不作为一个 npm 依赖存在 —— 你拿到的是源码。贴进项目，随手改样式、改逻辑，没有黑盒。',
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

const CATEGORIES = [
  {
    to: '/text',
    en: 'Text Animations',
    name: '文本动画',
    count: 33,
    desc: '逐字入场、字符解扰、翻页牌、ASCII 立体渲染 —— 让文字拥有呼吸感。',
  },
  {
    to: '/motion',
    en: 'Animations',
    name: '交互效果',
    count: 39,
    desc: '磁吸、流光、粒子场、着色器光标 —— 把指针行为变成界面反馈。',
  },
  {
    to: '/components',
    en: 'Components',
    name: 'UI 组件',
    count: 49,
    desc: '导航、画廊、卡片、表单 —— 可直接嵌入产品的成品模块。',
  },
  {
    to: '/micro',
    en: 'Micro',
    name: '微交互',
    count: 51,
    desc: '状态球、代理授权、提示词输入与弹性反馈 —— 面向 AI 界面与高频操作的细粒度控件。',
  },
  {
    to: '/backgrounds',
    en: 'Backgrounds',
    name: '背景特效',
    count: 69,
    desc: '极光、流体、星系、网格 —— 全部由着色器实时渲染的整屏视觉。',
  },
  {
    to: '/install',
    en: 'Get Started',
    name: '安装使用',
    count: '3 种方式',
    desc: '三种接入方式、四种技术变体，以及一份可直接复制的最短上手路径。',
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
  { src: makeLogo('REACT', '#7dd3fc'), alt: 'React' },
  { src: makeLogo('VITE', '#fcd34d'), alt: 'Vite' },
  { src: makeLogo('TAILWIND', '#86efac'), alt: 'Tailwind' },
  { src: makeLogo('TYPESCRIPT', '#c4b5fd'), alt: 'TypeScript' },
  { src: makeLogo('BUN', '#f9a8d4'), alt: 'Bun' },
  { src: makeLogo('GSAP', '#a5b4fc'), alt: 'GSAP' },
]

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* 什么是 React Bits */}
      <section className="relative border-t border-ink-800/60 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <AnimatedContent distance={60} direction="horizontal" duration={0.9}>
              <span className="font-mono text-[11px] tracking-[0.28em] text-brand-violet uppercase">
                What is React Bits
              </span>
              <h2 className="mt-4 text-3xl font-semibold leading-snug tracking-tight text-mist-50 sm:text-4xl">
                一个把源码交给你的
                <br />
                动画组件库
              </h2>
              <p className="mt-5 flex items-center gap-2 font-mono text-sm text-mist-500">
                <Sparkles size={14} className="text-brand-cyan" />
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
                  五大方向。它刻意不发布成 npm 包 —— 你拿到的是组件源码本身。
                </p>
                <p>
                  这意味着没有版本升级的牵绊，也没有样式覆盖的拉锯战。看中哪个效果，就把它的源码复制进项目，
                  调参数、改结构、换实现，全都随你。组件之间彼此独立，装一个不会影响另一个。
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
                <SpotlightCard className="h-full p-6" spotlightColor="rgba(124, 92, 255, 0.18)">
                  <h3 className="text-base font-medium text-mist-50">{feature.title}</h3>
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
              <span className="font-mono text-[11px] tracking-[0.28em] text-brand-violet uppercase">
                Featured
              </span>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-mist-50 sm:text-3xl">
                先看看这六个
              </h2>
              <p className="mt-2.5 max-w-xl text-[14px] leading-relaxed text-mist-300">
                从四个分类里各挑了几个代表，鼠标可以直接交互。点「查看源码」能看到组件的完整实现。
              </p>
            </div>
            <PrefetchLink
              to="/components"
              className="rounded-full border border-mist-100/15 px-4 py-2 font-mono text-[13px] text-mist-100 transition-colors hover:border-brand-violet/50 hover:text-mist-50"
            >
              查看全部组件
            </PrefetchLink>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            <Showcase
              name="DecryptedText"
              description="字符从乱码逐位还原成最终文本，可指定字符集与迭代轮数。"
              tags={['motion']}
            >
              <DecryptedText
                text="解密完成"
                speed={70}
                maxIterations={14}
                characters="ABCD1234!?"
                className="text-2xl text-mist-100"
                parentClassName="text-2xl font-medium"
                encryptedClassName="text-brand-cyan"
              />
            </Showcase>

            <Showcase name="Magnet" description="元素被指针磁吸靠近，松手后以弹性过渡归位。">
              <Magnet padding={90} magnetStrength={2.4}>
                <div className="rounded-full bg-gradient-to-br from-brand-violet to-brand-cyan px-6 py-5 font-mono text-sm font-semibold text-ink-950">
                  把指针移过来
                </div>
              </Magnet>
            </Showcase>

            <Showcase name="SpotlightCard" description="卡片内的聚光跟随指针移动，适合深色卡片墙。">
              <SpotlightCard className="w-full p-6" spotlightColor="rgba(124, 92, 255, 0.22)">
                <h4 className="text-base font-medium text-mist-50">聚光卡片</h4>
                <p className="mt-2 text-[13px] leading-relaxed text-mist-300">
                  指针移动时，一层柔光会跟随照亮卡片内部。
                </p>
              </SpotlightCard>
            </Showcase>

            <Showcase name="Dock" description="macOS 风格 Dock，图标随指针距离放大。">
              <Dock items={DOCK_ITEMS} panelHeight={58} baseItemSize={44} magnification={64} distance={130} />
            </Showcase>

            <Showcase name="LogoLoop" description="品牌 logo 无缝跑马灯，支持悬停暂停与缩放。" height={130}>
              <LogoLoop logos={LOGOS} speed={70} logoHeight={34} gap={46} pauseOnHover scaleOnHover />
            </Showcase>

            <Showcase name="Counter" description="翻转式数字计数器，每位数字独立滚动。" height={180}>
              <Counter
                value={2026}
                fontSize={72}
                gap={8}
                textColor="#f2f0fb"
                fontWeight={700}
                bounce={0.25}
                motionBlur
              />
            </Showcase>
          </div>
        </div>
      </section>

      {/* 分类入口 */}
      <section className="relative border-t border-ink-800/60 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <span className="font-mono text-[11px] tracking-[0.28em] text-brand-violet uppercase">
            Browse by Category
          </span>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-mist-50 sm:text-3xl">
            按分类浏览
          </h2>
          <p className="mt-2.5 max-w-xl text-[14px] leading-relaxed text-mist-300">
            每个分类都是独立页面，只加载该页所需的组件，不必一次性扛下上百个动画。
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((category) => (
              <PrefetchLink
                key={category.to}
                to={category.to}
                className="group relative overflow-hidden rounded-2xl border border-ink-700 bg-ink-900/60 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-violet/50"
              >
                <div className="pointer-events-none absolute -top-24 -right-16 h-52 w-52 rounded-full bg-brand-violet/10 blur-3xl transition-opacity duration-300 group-hover:bg-brand-violet/20" />
                <div className="relative">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-[11px] tracking-[0.2em] text-brand-violet uppercase">
                      {category.en}
                    </span>
                    <span className="font-mono text-[12px] text-mist-500">{category.count ? (typeof category.count === 'number' ? `${category.count} 个` : category.count) : null}</span>
                  </div>
                  <h3 className="mt-3 text-xl font-medium text-mist-50">{category.name}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-mist-300">{category.desc}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-[12px] text-brand-cyan">
                    进入分类
                  </span>
                </div>
              </PrefetchLink>
            ))}
          </div>
        </div>
      </section>

      {/* 起步引导 */}
      <section className="relative border-t border-ink-800/60 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="font-mono text-[11px] tracking-[0.28em] text-brand-violet uppercase">
              Get Started
            </span>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-mist-50 sm:text-3xl">
              三十秒接入
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-mist-300">
              把 react-bits 注册为 registry，之后一条命令就能把任意组件拉进你的项目。
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <PrefetchLink
                to="/install"
                className="rounded-full bg-brand-violet px-6 py-2.5 font-mono text-sm font-medium text-ink-950 transition-opacity hover:opacity-90"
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
