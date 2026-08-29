import AnimatedContent from '@/components/AnimatedContent'
import Antigravity from '@/components/Antigravity'
import Cubes from '@/components/Cubes'
import CursorGrid from '@/components/CursorGrid'
import ElasticMesh from '@/components/ElasticMesh'
import ElectricBorder from '@/components/ElectricBorder'
import FadeContent from '@/components/FadeContent'
import GlareHover from '@/components/GlareHover'
import GradualBlur from '@/components/GradualBlur'
import HalftoneReveal from '@/components/HalftoneReveal'
import ImageTrail from '@/components/ImageTrail'
import LaserFlow from '@/components/LaserFlow'
import LogoLoop from '@/components/LogoLoop'
import MagicRings from '@/components/MagicRings'
import Magnet from '@/components/Magnet'
import MagnetLines from '@/components/MagnetLines'
import MetaBalls from '@/components/MetaBalls'
import MetallicPaint from '@/components/MetallicPaint'
import Noise from '@/components/Noise'
import OrbitImages from '@/components/OrbitImages'
import PixelSwap from '@/components/PixelSwap'
import PixelTrail from '@/components/PixelTrail'
import PixelTransition from '@/components/PixelTransition'
import Ribbons from '@/components/Ribbons'
import ScrollExpand from '@/components/ScrollExpand'
import ShapeBlur from '@/components/ShapeBlur'
import StarBorder from '@/components/StarBorder'
import StickerPeel from '@/components/StickerPeel'
import Strands from '@/components/Strands'
import CursorLab from '../components/CursorLab'
import PageHeader from '../components/PageHeader'
import Showcase from '../components/Showcase'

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

export default function Interactions() {
  return (
    <>
      <PageHeader
        eyebrow="Animations"
        title="交互效果"
        description="磁吸、流光、粒子场、着色器光标……这些组件把鼠标行为变成界面反馈。多数只需包一层容器即可生效。"
        count={31}
      />

      <div className="mx-auto py-14 md:py-20 max-w-7xl px-5 md:px-8">
        <CursorLab />
      </div>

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
          <StarBorder as="div" color="#22d3ee" speed="4s" thickness={1} className="inline-block">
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
            baseSpring={0.03}
            baseThickness={26}
            speedMultiplier={0.7}
          />
        </Showcase>

        <Showcase name="Noise" description="可控噪点底纹，为纯色区块增加胶片质感。">
          <Noise patternSize={220} patternScaleX={1} patternScaleY={1} patternRefreshInterval={2} patternAlpha={18} />
        </Showcase>

        <Showcase
          name="LaserFlow"
          description="体积感光速与流动雾气，指针可改变光流方向与强度。"
          height={240}
          bleed
        >
          <LaserFlow wispDensity={1.1} flowSpeed={0.4} verticalBeamOffset={0.1} horizontalBeamOffset={0.08} />
        </Showcase>

        <Showcase
          name="Antigravity"
          description="反重力粒子环，粒子被指针磁吸并随波形起伏，Three.js 渲染。"
          tags={['three']}
          height={250}
          bleed
        >
          <Antigravity
            count={220}
            magnetRadius={7}
            ringRadius={6}
            waveSpeed={0.35}
            waveAmplitude={1.1}
            particleSize={1.6}
            color="#c4b5fd"
            particleShape="capsule"
          />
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
          description="可拖拽形变网格，支持贴图和双色渐变，松手后弹回原位。"
          height={240}
          bleed
        >
          <ElasticMesh
            color1="#1b1830"
            color2="#3b2f6b"
            highlight="#7c5cff"
            showGrid
            gridDensity={26}
            gridOpacity={0.24}
            stiffness={0.04}
            damping={0.24}
            interaction="drag"
          />
        </Showcase>

        <Showcase name="MagnetLines" description="矩阵排列的短线整体朝向指针倾斜，形成磁场可视化。">
          <MagnetLines rows={9} columns={12} containerSize="70vmin" lineColor="#7c5cff" lineWidth="0.8vmin" lineHeight="5vmin" baseAngle={-10} />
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

        <Showcase name="MagicRings" description="多层光环围绕指针旋转、呼吸，参数可自由组合。">
          <MagicRings />
        </Showcase>

        <Showcase name="ShapeBlur" description="基于形状与圆角参数的模糊色块，适合作为卡片底衬。">
          <ShapeBlur variation={2} shapeSize={1.1} roundness={0.5} circleSize={0.3} />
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
      </div>
    </>
  )
}
