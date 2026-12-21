import { useState, type KeyboardEvent } from 'react'
import { ChevronDown, CircleHelp, Layers, Package, Terminal } from 'lucide-react'
import { cn } from '@/lib/utils'
import CodeBlock from '../components/CodeBlock'
import PageHeader from '../components/PageHeader'
import { usePageMeta } from '../lib/usePageMeta'

const METHODS = [
  {
    id: 'shadcn',
    name: 'shadcn CLI',
    hint: '推荐',
    desc: '在已有 shadcn 配置的项目中最省事，一条命令把组件源码落到你的目录里。',
    code: `# 1) 先把 react-bits 注册为 registry（写入 components.json）
{
  "registries": {
    "@react-bits": "https://reactbits.dev/r/{name}.json"
  }
}

# 2) 添加组件：@react-bits/<组件名>-<变体>
npx shadcn@latest add @react-bits/BlurText-TS-TW

# 也可以一次装多个
npx shadcn@latest add @react-bits/Aurora-TS-TW @react-bits/Dock-TS-TW`,
  },
  {
    id: 'jsrepo',
    name: 'jsrepo',
    hint: null,
    desc: '同时提供 jsrepo registry，适合不使用 shadcn 的项目。',
    code: `# 添加单个组件
npx jsrepo add @react-bits/BlurText-TS-TW

# 按分类批量添加
npx jsrepo add @react-bits/text-animations/*-TS-TW`,
  },
  {
    id: 'manual',
    name: '手动复制',
    hint: null,
    desc: '不依赖任何工具：在组件卡片上点击「查看源码」，切到 TSX 或 CSS 标签复制即可。',
    code: `# 1) 打开任意组件卡片，点击「查看源码」
#    切到 TSX 或 CSS 标签，即可一键复制

# 2) 新建文件 src/components/BlurText.tsx，粘贴源码

# 3) 按需安装依赖（组件页会列出所需依赖）
bun add motion          # 本例 BlurText 依赖
bun add gsap @gsap/react # 多数滚动动画组件依赖
bun add ogl             # 着色器背景类组件依赖
bun add three @react-three/fiber @react-three/drei # 3D 类组件依赖

# 4) 直接使用
import BlurText from "./components/BlurText";

<BlurText text="你好，世界" delay={150} animateBy="words" direction="top" />`,
  },
]

const VARIANTS = [
  { code: 'JS-CSS', desc: 'JavaScript + 原生 CSS' },
  { code: 'JS-TW', desc: 'JavaScript + Tailwind' },
  { code: 'TS-CSS', desc: 'TypeScript + 原生 CSS' },
  { code: 'TS-TW', desc: 'TypeScript + Tailwind' },
]

const STACK = [
  { name: 'React', version: '19.3', note: '组件基于最新 React 编写' },
  { name: 'Vite', version: '8.4', note: '构建与开发服务器' },
  { name: 'TypeScript', version: '7.1', note: '全站类型安全' },
  { name: 'Tailwind CSS', version: '4.3', note: 'CSS-first 主题配置' },
  { name: 'Bun', version: '1.5', note: '包管理与任务运行' },
]

const DEPENDENCIES = [
  { name: 'motion', note: '文本动画与位移过渡' },
  { name: 'gsap', note: '滚动触发与编排动画' },
  { name: 'ogl', note: '轻量着色器背景' },
  { name: 'three', note: '3D 与后处理特效' },
  { name: '@hugeicons/react', note: '微交互与菜单图标' },
  { name: 'vgpu', note: '高性能着色器特效' },
  { name: 'matter-js', note: '物理下落与碰撞' },
]

const FAQS = [
  {
    q: '组件会作为 npm 包发布吗？',
    a: '不会。每个组件都以源码形式提供，直接复制进项目即可，样式、参数和逻辑都可以自由改造。',
  },
  {
    q: '必须使用 Tailwind CSS 吗？',
    a: '不是。每个组件都有原生 CSS 与 Tailwind 两种写法，再配合 JS / TS 组合成四种变体，按项目技术栈选择即可。',
  },
  {
    q: '依赖需要一次全部安装吗？',
    a: '不必。组件之间彼此独立，只安装当前用到的组件所依赖的库即可；每个分类页的组件卡片会标出对应依赖标签。',
  },
]

export default function Install() {
  usePageMeta(
    '安装使用',
    'React Bits 安装指南：shadcn CLI、jsrepo 与手动复制三种接入方式，以及四种技术变体与常用依赖说明。',
  )

  const [activeMethod, setActiveMethod] = useState(METHODS[0].id)
  const method = METHODS.find((item) => item.id === activeMethod) ?? METHODS[0]

  const onTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const currentIndex = METHODS.findIndex((item) => item.id === activeMethod)
    const nextIndex =
      event.key === 'ArrowRight'
        ? (currentIndex + 1) % METHODS.length
        : (currentIndex - 1 + METHODS.length) % METHODS.length
    setActiveMethod(METHODS[nextIndex].id)
    const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')
    buttons[nextIndex]?.focus()
  }

  return (
    <>
      <PageHeader
        eyebrow="Installation"
        title="安装使用"
        description="React Bits 不发布成 npm 包 —— 它把源码交给你。选择一套技术组合，复制进项目，剩下的随你改造。"
      />

      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center gap-1.5 sm:gap-2" role="tablist" aria-label="接入方式" onKeyDown={onTabKeyDown}>
            {METHODS.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`install-tab-${item.id}`}
                aria-selected={item.id === activeMethod}
                aria-controls="install-panel"
                tabIndex={item.id === activeMethod ? 0 : -1}
                onClick={() => setActiveMethod(item.id)}
                className={cn(
                  'flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-2 font-mono text-[12px] transition-colors sm:gap-2 sm:px-3 sm:text-[13px]',
                  item.id === activeMethod
                    ? 'bg-brand-primary/18 text-brand-primary-soft ring-1 ring-inset ring-brand-primary/30'
                    : 'bg-ink-800/70 text-mist-300 hover:bg-ink-750 hover:text-mist-50',
                )}
              >
                <span className="text-[10px] opacity-50">0{index + 1}</span>
                {item.name}
                {item.hint ? (
                  <span className="rounded-full bg-brand-accent/15 px-1.5 py-0.5 text-[9px] text-brand-accent-soft">
                    {item.hint}
                  </span>
                ) : null}
              </button>
            ))}
          </div>

          <div
            id="install-panel"
            role="tabpanel"
            aria-labelledby={`install-tab-${activeMethod}`}
            className="rounded-2xl border border-ink-800/80 bg-ink-900/35 p-3.5 sm:p-4"
          >
            <p className="mb-3 flex items-start gap-2 text-[13px] leading-relaxed text-mist-300">
              <Terminal size={15} className="mt-0.5 shrink-0 text-brand-primary" aria-hidden />
              {method.desc}
            </p>
            <CodeBlock code={method.code} lang="bash" maxHeight={480} />
          </div>

          <section className="mt-8">
            <h2 className="flex items-center gap-2 text-[15px] font-medium text-mist-50">
              <CircleHelp size={16} className="text-brand-primary" aria-hidden />
              常见问题
            </h2>
            <div className="mt-3 flex flex-col gap-2">
              {FAQS.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-xl border border-ink-700/70 bg-ink-900/40 px-4 py-3 transition-colors open:border-ink-600/80"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[13px] font-medium text-mist-100 marker:hidden [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <ChevronDown
                      size={14}
                      className="shrink-0 text-mist-500 transition-transform duration-200 group-open:rotate-180"
                      aria-hidden
                    />
                  </summary>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-mist-300">{item.a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>

        <div className="flex flex-col gap-5">
          <div className="hairline-card p-5">
            <h3 className="flex items-center gap-2 font-mono text-sm text-mist-50">
              <Layers size={14} className="text-brand-primary" aria-hidden />
              四种技术变体
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-mist-300">
              每个组件都提供下面四种组合，组件名后缀即变体标识。
            </p>
            <dl className="mt-4 grid grid-cols-2 gap-2.5">
              {VARIANTS.map((variant) => (
                <div
                  key={variant.code}
                  className="rounded-lg border border-ink-700/60 bg-ink-800/55 p-3 transition-colors hover:border-brand-primary/30"
                >
                  <dt className="font-mono text-[13px] text-brand-primary-soft">{variant.code}</dt>
                  <dd className="mt-0.5 text-[12px] text-mist-300">{variant.desc}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3.5 font-mono text-[11px] leading-relaxed text-mist-500">
              # 例：BlurText-TS-TW 表示 TypeScript + Tailwind 版本
            </p>
          </div>

          <div className="hairline-card p-5">
            <h3 className="font-mono text-sm text-mist-50">技术栈</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-mist-300">
              这个站点本身也是用 React Bits 组件搭建的，并保持各依赖为最新发行版。
            </p>
            <ul className="mt-4 flex flex-col divide-y divide-ink-700/60">
              {STACK.map((item) => (
                <li key={item.name} className="flex items-baseline justify-between gap-3 py-2" title={item.note}>
                  <span className="font-mono text-[13px] text-mist-100">{item.name}</span>
                  <span className="flex flex-1 items-baseline gap-2">
                    <span className="flex-1 border-b border-dashed border-ink-600" />
                    <span className="font-mono text-[12px] text-brand-accent-soft">{item.version}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[12px] leading-relaxed text-mist-500">
              全站基于 React 19 与 Vite 8 构建，主题使用 Tailwind CSS 4 的 CSS-first 配置。
            </p>
          </div>

          <div className="hairline-card p-5">
            <h3 className="flex items-center gap-2 font-mono text-sm text-mist-50">
              <Package size={14} className="text-brand-primary" aria-hidden />
              常用依赖
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-mist-300">
              组件按类别依赖不同底层库，用到哪个装哪个，不必全装。
            </p>
            <ul className="mt-3.5 flex flex-col gap-2 font-mono text-[12px] text-mist-300">
              {DEPENDENCIES.map((dependency) => (
                <li key={dependency.name} className="flex flex-wrap items-baseline gap-x-2">
                  <span className="text-brand-accent-soft">{dependency.name}</span>
                  <span className="text-mist-600">—</span>
                  <span>{dependency.note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}