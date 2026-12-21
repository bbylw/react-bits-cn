import { useState } from 'react'
import { cn } from '@/lib/utils'
import CodeBlock from '../components/CodeBlock'
import PageHeader from '../components/PageHeader'

const METHODS = [
  {
    id: 'shadcn',
    name: 'shadcn CLI',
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
    desc: '官方同时提供 jsrepo registry，适合不用 shadcn 的项目。',
    code: `# 添加单个组件
npx jsrepo add @react-bits/BlurText-TS-TW

# 按分类批量添加
npx jsrepo add @react-bits/text-animations/*-TS-TW`,
  },
  {
    id: 'manual',
    name: '手动复制',
    desc: '打开组件页切到 Code 标签，选好语言与样式，把源码粘进项目即可。',
    code: `# 1) 打开组件页，切到 Code 标签并选择 TS + Tailwind
https://reactbits.dev/text-animations/blur-text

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

export default function Install() {
  const [activeMethod, setActiveMethod] = useState(METHODS[0].id)
  const method = METHODS.find((item) => item.id === activeMethod) ?? METHODS[0]

  return (
    <>
      <PageHeader
        eyebrow="Installation"
        title="安装使用"
        description="React Bits 不发布成 npm 包 —— 它把源码交给你。选择一套技术组合，复制进项目，剩下的随你改造。"
      />

      <div className="mx-auto py-14 md:py-20 grid max-w-6xl gap-8 px-5 md:px-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <div className="mb-4 flex flex-wrap gap-2">
            {METHODS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveMethod(item.id)}
                className={cn(
                  'cursor-pointer rounded-md px-3 py-1.5 font-mono text-[13px] transition-colors',
                  item.id === activeMethod
                    ? 'bg-brand-violet/25 text-brand-violet'
                    : 'bg-ink-800/70 text-mist-300 hover:text-mist-50',
                )}
              >
                {item.name}
              </button>
            ))}
          </div>
          <p className="mb-3 text-[13px] leading-relaxed text-mist-300">{method.desc}</p>
          <CodeBlock code={method.code} lang="bash" maxHeight={460} />
        </div>

        <div className="flex flex-col gap-5">
          <div className="hairline-card p-5">
            <h3 className="font-mono text-sm text-mist-50">四种技术变体</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-mist-300">
              每个组件都提供下面四种组合，组件名后缀即变体标识。
            </p>
            <dl className="mt-4 grid grid-cols-2 gap-2.5">
              {VARIANTS.map((variant) => (
                <div key={variant.code} className="rounded-lg bg-ink-800/70 p-3">
                  <dt className="font-mono text-[13px] text-brand-violet">{variant.code}</dt>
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
                <li key={item.name} className="flex items-baseline justify-between gap-3 py-2">
                  <span className="font-mono text-[13px] text-mist-100">{item.name}</span>
                  <span className="flex flex-1 items-baseline gap-2">
                    <span className="flex-1 border-b border-dashed border-ink-600" />
                    <span className="font-mono text-[12px] text-brand-cyan">{item.version}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[12px] leading-relaxed text-mist-500">{STACK[0].note}。</p>
          </div>

          <div className="hairline-card p-5">
            <h3 className="font-mono text-sm text-mist-50">常用依赖</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-mist-300">
              组件按类别依赖不同底层库，用到哪个装哪个，不必全装。
            </p>
            <ul className="mt-3.5 flex flex-col gap-2 font-mono text-[12px] text-mist-300">
              <li><span className="text-brand-cyan">motion</span> — 文本动画与位移过渡</li>
              <li><span className="text-brand-cyan">gsap</span> — 滚动触发与编排动画</li>
              <li><span className="text-brand-cyan">ogl</span> — 轻量着色器背景</li>
              <li><span className="text-brand-cyan">three</span> — 3D 与后处理特效</li>
              <li><span className="text-brand-cyan">@hugeicons/react</span> — 微交互与菜单图标</li>
              <li><span className="text-brand-cyan">vgpu</span> — 高性能着色器特效</li>
              <li><span className="text-brand-cyan">matter-js</span> — 物理下落与碰撞</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}
