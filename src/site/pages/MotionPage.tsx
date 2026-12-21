import { useRef } from 'react'
import AnimatedContent from '@/components/AnimatedContent'
import BlobCursor from '@/components/BlobCursor'
import ClickSpark from '@/components/ClickSpark'
import Crosshair from '@/components/Crosshair'
import CrystalizedBall from '@/components/CrystalizedBall'
import Cubes from '@/components/Cubes'
import CursorGrid from '@/components/CursorGrid'
import ElasticMesh from '@/components/ElasticMesh'
import DitherVeil from '@/components/DitherVeil'
import ElectricBorder from '@/components/ElectricBorder'
import ElectricLogo from '@/components/ElectricLogo'
import FadeContent from '@/components/FadeContent'
import GhostCursor from '@/components/GhostCursor'
import GlareHover from '@/components/GlareHover'
import GlowCursor from '@/components/GlowCursor'
import GradualBlur from '@/components/GradualBlur'
import HalftoneReveal from '@/components/HalftoneReveal'
import ImageTrail from '@/components/ImageTrail'
import LaserFlow from '@/components/LaserFlow'
import LogoLoop from '@/components/LogoLoop'
import Magnet from '@/components/Magnet'
import MetaBalls from '@/components/MetaBalls'
import MetallicPaint from '@/components/MetallicPaint'
import NeonLogo from '@/components/NeonLogo'
import Noise from '@/components/Noise'
import OrbitImages from '@/components/OrbitImages'
import PixelSwap from '@/components/PixelSwap'
import PixelTrail from '@/components/PixelTrail'
import PixelTransition from '@/components/PixelTransition'
import Ribbons from '@/components/Ribbons'
import RippleDistortion from '@/components/RippleDistortion'
import ScrollExpand from '@/components/ScrollExpand'
import ShapeBlur from '@/components/ShapeBlur'
import SplashCursor from '@/components/SplashCursor'
import StarBorder from '@/components/StarBorder'
import StickerPeel from '@/components/StickerPeel'
import Strands from '@/components/Strands'
import SwarmCursor from '@/components/SwarmCursor'
import TargetCursor from '@/components/TargetCursor'
import PageHeader from '../components/PageHeader'
import Showcase from '../components/Showcase'
import { usePageMeta } from '../lib/usePageMeta'

/** 生成内联 SVG 作为演示用的品牌 logo，避免额外网络请求 */
function makeLogo(label: string, color: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="140" height="44" viewBox="0 0 140 44"><rect width="140" height="44" rx="10" fill="${color}"/><text x="70" y="28" text-anchor="middle" font-family="ui-monospace,monospace" font-size="16" font-weight="700" fill="#0b0913">${label}</text></svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

const LOGOS = [
  { src: makeLogo('REACT', '#7dd3fc'), alt: 'React', href: 'https://react.dev' },
  { src: makeLogo('VITE', '#fcd34d'), alt: 'Vite', href: 'https://vite.dev' },
  { src: makeLogo('TAILWIND', '#86efac'), alt: 'Tailwind', href: 'https://tailwindcss.com' },
  { src: makeLogo('TYPESCRIPT', '#c4b5fd'), alt: 'TypeScript', href: 'https://typescriptlang.org' },
  { src: makeLogo('BUN', '#f9a8d4'), alt: 'Bun', href: 'https://bun.sh' },
  { src: makeLogo('GSAP', '#a5b4fc'), alt: 'GSAP', href: 'https://gsap.com' },
]

const ORBIT_IMAGES = [
  'https://picsum.photos/seed/orbit-1/300/300',
  'https://picsum.photos/seed/orbit-2/300/300',
  'https://picsum.photos/seed/orbit-3/300/300',
  'https://picsum.photos/seed/orbit-4/300/300',
  'https://picsum.photos/seed/orbit-5/300/300',
]


/** 把瞄准线、目标框限制在演示卡片内部，避免接管整页指针 */
function CrosshairStage() {
  const ref = useRef<HTMLDivElement>(null)
  return (
    <div ref={ref} className="relative grid h-full w-full place-items-center overflow-hidden">
      <span data-crosshair-target className="rounded-lg border border-mist-100/15 px-5 py-3 font-mono text-sm text-mist-100">
        移动指针瞄准
      </span>
      <Crosshair containerRef={ref} color="#7c5cff" thickness={1.2} />
    </div>
  )
}

function TargetCursorStage() {
  const ref = useRef<HTMLDivElement>(null)
  return (
    <div ref={ref} className="relative grid h-full w-full place-items-center overflow-hidden">
      <button type="button" className="rounded-full border border-mist-100/15 bg-ink-800 px-6 py-3 font-mono text-sm text-mist-100">
        悬停锁定
      </button>
      <TargetCursor container={ref} cursorColor="#7c5cff" hideDefaultCursor={false} />
    </div>
  )
}

export default function Interactions() {
  usePageMeta('交互效果', '磁吸、流光、粒子场、着色器光标……这些组件把鼠标行为变成界面反馈。多数只需包一层容器即可生效。')

  return (
    <>
      <PageHeader
        eyebrow="Animations"
        title="交互效果"
        description="磁吸、流光、粒子场、着色器光标……这些组件把鼠标行为变成界面反馈。多数只需包一层容器即可生效。"
        count={39}
      />

      <div className="mx-auto py-5 grid max-w-7xl gap-5 px-5 md:grid-cols-2 md:px-8 xl:grid-cols-3">
        <Showcase
          name="Magnet"
          description="元素被指针磁吸靠近，松手后以弹性过渡归位，可调节吸附强度与影响半径。"
        >
          <Magnet padding={90} magnetStrength={2.4}>
            <div className="rounded-full bg-gradient-to-br from-brand-violet to-brand-cyan px-6 py-5 font-mono text-sm font-semibold text-ink-950">
              把指针移过来
            </div>
          </Magnet>
        </Showcase>

        <Showcase
          name="AnimatedContent"
          description="基于 GSAP ScrollTrigger 的入场动画，支持方向、位移、缩放与淡出。"
          tags={['gsap']}
        >
          <AnimatedContent distance={70} direction="vertical" reverse={false} duration={0.9} ease="power3.out">
            <div className="rounded-xl border border-ink-600 bg-ink-800/70 px-6 py-5 text-center font-mono text-sm text-mist-100">
              进入视口时升起
            </div>
          </AnimatedContent>
        </Showcase>

        <Showcase
          name="FadeContent"
          description="更轻量的淡入容器，可选是否叠加模糊，适合大面积内容块。"
        >
          <FadeContent blur={true} duration={900} delay={120} initialOpacity={0}>
            <div className="rounded-xl border border-ink-600 bg-ink-800/70 px-6 py-5 text-center font-mono text-sm text-mist-100">
              淡入 + 模糊消解
            </div>
          </FadeContent>
        </Showcase>

        <Showcase name="GlareHover" description="任意元素上叠加跟随光斑，模拟玻璃或金属的镜面反光。">
          <GlareHover
            width="100%"
            height="190px"
            background="transparent"
            borderRadius="16px"
            borderColor="rgba(255,255,255,0.14)"
            glareColor="#ffffff"
            glareOpacity={0.32}
            glareAngle={-30}
            glareSize={280}
            className="grid place-items-center border"
          >
            <span className="font-mono text-sm text-mist-200">悬停看看反光</span>
          </GlareHover>
        </Showcase>

        <Showcase name="ElectricBorder" description="沿容器边缘流动的电离描边，速度与扰动强度可调。">
          <ElectricBorder color="#7c5cff" speed={0.9} chaos={0.16} borderRadius={18}>
            <div className="px-7 py-6 font-mono text-sm text-mist-100">带电边框</div>
          </ElectricBorder>
        </Showcase>

        <Showcase name="StarBorder" description="带星芒扫光的胶囊容器，常用于主行动按钮。">
          <StarBorder as="div" color="#22d3ee" duration={4} thickness={1} className="inline-block">
            <span className="px-6 py-2 font-mono text-sm text-mist-50">开始使用</span>
          </StarBorder>
        </Showcase>

        <Showcase
          name="LogoLoop"
          description="品牌 logo 无缝跑马灯，支持横向/纵向、悬停暂停与边缘渐隐。"
          height={130}
        >
          <LogoLoop logos={LOGOS} speed={70} direction="left" logoHeight={34} gap={46} pauseOnHover scaleOnHover />
        </Showcase>

        <Showcase
          name="MetaBalls"
          description="3D 元球效果，球体之间会相互融合，指针可推动球群。"
          tags={['three']}
          height={240}
          bleed
        >
          <MetaBalls color="#c4b5fd" speed={0.28} ballCount={13} clumpFactor={1} cursorBallSize={2.6} />
        </Showcase>

        <Showcase
          name="PixelTrail"
          description="指针划过时点亮网格像素点，并随时间衰减，带黏性滤波。"
          tags={['three']}
          height={240}
          bleed
        >
          <PixelTrail gridSize={34} trailSize={0.12} maxAge={220} interpolate={6} color="#22d3ee" />
        </Showcase>

        <Showcase name="Ribbons" description="由弹簧物理驱动的彩带，随指针摆动并逐渐消散。">
          <Ribbons
            colors={['#7c5cff', '#22d3ee', '#f472b6', '#fbbf24']}
            thickness={26}
            stiffness={0.03}
            bounce={0.1}
            shape="comet"
          />
        </Showcase>

        <Showcase name="Noise" description="可控噪点底纹，为纯色区块增加胶片质感。">
          <Noise opacity={0.18} size={1} fps={24} blendMode="overlay" contrast={0.35} />
        </Showcase>

        <Showcase
          name="LaserFlow"
          description="体积感光速与流动雾气，指针可改变光流方向与强度。"
          height={240}
          bleed
        >
          <LaserFlow color="#7c5cff" intensity={1} beamWidth={0.32} fog={0.5} streaks={12} dots={14} speed={0.6} />
        </Showcase>

        <Showcase
          name="StickerPeel"
          description="贴纸卷边效果，悬停或按压时一角翘起并带有光影。"
          height={230}
        >
          <StickerPeel
            imageSrc={makeLogo('PEEL ME', '#fbbf24')}
            width={200}
            rotate={-6}
            peelBackHoverPct={32}
            peelBackActivePct={42}
            shadowIntensity={0.6}
          />
        </Showcase>

        <Showcase
          name="ElasticMesh"
          description="可抓取挤压的弹性立体文字，支持气球、铬金属与果冻质感。"
          height={240}
          bleed
        >
          <ElasticMesh
            text="弹性"
            material="chrome"
            inflate={0.9}
            stiffness={0.6}
            wobble={0.5}
            grabRadius={70}
            stretch={0.5}
            press={0.5}
            shadow={0.5}
          />
        </Showcase>

        <Showcase
          name="Cubes"
          description="在容器内滚动、翻滚的 3D 立方体群，支持速度、朝向与倒角。"
          tags={['three']}
          height={250}
          bleed
        >
          <Cubes />
        </Showcase>

        <Showcase name="ImageTrail" description="指针移动时连续吐出图片，形成拖尾画廊。">
          <ImageTrail />
        </Showcase>

        <Showcase name="Strands" description="发丝般的光带在画布上交织流动，带辉光与色散。">
          <Strands
            colors={['#7c5cff', '#22d3ee', '#f472b6']}
            count={110}
            speed={0.5}
            amplitude={1.1}
            thickness={2.4}
            glow={1.2}
          />
        </Showcase>

        <Showcase name="CursorGrid" description="指针周围的点阵网格产生位移与高亮，形成力场感。">
          <CursorGrid />
        </Showcase>

        <Showcase name="ShapeBlur" description="基于形状与圆角参数的模糊色块，适合作为卡片底衬。">
          <ShapeBlur sides={6} size={0.55} roundness={0.3} thickness={2} fill blur={18} lensSize={0.32} chroma={0.3} color="#7c5cff" />
        </Showcase>

        <Showcase
          name="MetallicPaint"
          description="把 SVG 图形渲染成流动液态金属，反光与流动速度可调。"
          height={230}
        >
          <MetallicPaint imageSrc={makeLogo('LIQUID', '#93c5fd')} />
        </Showcase>

        <Showcase
          name="PixelSwap"
          description="两段内容之间以像素溶解方式切换，悬停触发。"
          height={220}
          bleed
        >
          <PixelSwap
            firstContent={
              <div className="grid h-full w-full place-items-center bg-ink-800 text-2xl font-semibold text-mist-50">
                日间模式
              </div>
            }
            secondContent={
              <div className="grid h-full w-full place-items-center bg-ink-950 text-2xl font-semibold text-brand-cyan">
                夜间模式
              </div>
            }
          />
        </Showcase>

        <Showcase
          name="PixelTransition"
          description="同样是像素溶解，但以网格间距与像素尺寸控制过渡粒度。"
          height={220}
          bleed
        >
          <PixelTransition
            firstContent={
              <div className="grid h-full w-full place-items-center bg-ink-800 text-xl font-semibold text-mist-50">
                悬停前
              </div>
            }
            secondContent={
              <div className="grid h-full w-full place-items-center bg-brand-violet text-xl font-semibold text-ink-950">
                悬停后
              </div>
            }
          />
        </Showcase>

        <Showcase name="GradualBlur" description="沿边缘渐进模糊，用于遮罩滚动内容或柔化分区边界。">
          <GradualBlur />
        </Showcase>

        <Showcase name="HalftoneReveal" description="以半调网点方式揭示内容，带复古印刷质感。">
          <HalftoneReveal />
        </Showcase>

        <Showcase name="ScrollExpand" description="滚动时媒体从窄条扩展为全幅，常用于章节过场。">
          <ScrollExpand />
        </Showcase>

        <Showcase
          name="OrbitImages"
          description="图片沿椭圆、圆形或星形轨道环绕，可自定义半径、数量与中心内容。"
          height={280}
          bleed
        >
          <OrbitImages
            images={ORBIT_IMAGES}
            shape="ellipse"
            radiusX={220}
            radiusY={80}
            itemSize={58}
            duration={22}
            centerContent={
              <span className="font-mono text-xs tracking-widest text-mist-300">REACT BITS</span>
            }
          />
        </Showcase>

        <Showcase
          name="BlobCursor"
          description="液态金属与镀铬胶体质感的跟随光球，支持拉伸、融合与飞溅。"
          height={240}
          bleed
        >
          <BlobCursor />
        </Showcase>

        <Showcase
          name="ClickSpark"
          description="在任意元素内点击迸发火花，可自定义形状、重力、颜色与辉光。"
          height={220}
        >
          <ClickSpark sparkColor="#7c5cff" sparkSize={14} sparkRadius={28} sparkCount={10} duration={520}>
            <button type="button" className="rounded-full border border-mist-100/15 bg-ink-800 px-7 py-3.5 font-mono text-sm text-mist-100">
              点击试试火花
            </button>
          </ClickSpark>
        </Showcase>

        <Showcase
          name="Crosshair"
          description="瞄准线准星覆盖层，带坐标读数、目标锁定与点击脉冲反馈。"
          height={220}
          bleed
        >
          <CrosshairStage />
        </Showcase>

        <Showcase
          name="CrystalizedBall"
          description="水晶折射球体着色器，支持指针扰动、速度控制与多种色彩预置。"
          tags={['ogl']}
          height={260}
          bleed
        >
          <CrystalizedBall />
        </Showcase>

        <Showcase
          name="DitherVeil"
          description="抖动网点遮罩，指针划过以像素抖动揭开底层画面。"
          tags={['ogl']}
          height={240}
          bleed
        >
          <DitherVeil />
        </Showcase>

        <Showcase
          name="ElectricLogo"
          description="电流沿图形轮廓游走的电击 logo，可调强度、辉光与分叉数量。"
          tags={['ogl']}
          height={240}
          bleed
        >
          <ElectricLogo />
        </Showcase>

        <Showcase
          name="GhostCursor"
          description="幽灵烟雾般的指针轨迹，移动时聚拢，停下后缓慢消散。"
          height={240}
          bleed
        >
          <GhostCursor />
        </Showcase>

        <Showcase
          name="GlowCursor"
          description="带余韵的光迹与辉光光标，支持点击爆发和多种色彩主题。"
          height={240}
          bleed
        >
          <GlowCursor />
        </Showcase>

        <Showcase
          name="NeonLogo"
          description="把文字或图形变成霓虹热力图，指针划过会像融化一样展开。"
          height={260}
          bleed
        >
          <NeonLogo text="霓虹" />
        </Showcase>

        <Showcase
          name="RippleDistortion"
          description="指针在画面上激起涟漪、折射与色散，支持悬停或点击触发。"
          tags={['ogl']}
          height={240}
          bleed
        >
          <RippleDistortion src={ORBIT_IMAGES[0]} />
        </Showcase>

        <Showcase
          name="SplashCursor"
          description="流体飞溅光标，带粘滞、旋转、彩虹模式与点击水花。"
          height={240}
          bleed
        >
          <SplashCursor contained />
        </Showcase>

        <Showcase
          name="SwarmCursor"
          description="粒子群跟随指针聚散、回流，点击时向四周爆发。"
          height={240}
          bleed
        >
          <SwarmCursor>
            <span className="font-mono text-sm text-mist-100">粒子群跟随指针</span>
          </SwarmCursor>
        </Showcase>

        <Showcase
          name="TargetCursor"
          description="机械瞄准框跟随指针，锁定交互目标时自动贴合尺寸。"
          height={220}
          bleed
        >
          <TargetCursorStage />
        </Showcase>
      </div>
    </>
  )
}
