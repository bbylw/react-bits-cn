import { Bell, Bookmark, Home, Mail, Search, Settings, Sparkles, User } from 'lucide-react'
import AccordionGallery from '@/components/AccordionGallery'
import AnimatedList from '@/components/AnimatedList'
import BorderGlow from '@/components/BorderGlow'
import BounceCards from '@/components/BounceCards'
import BubbleMenu from '@/components/BubbleMenu'
import Carousel from '@/components/Carousel'
import CardNav from '@/components/CardNav'
import CardSwap, { Card } from '@/components/CardSwap'
import ChromaGrid from '@/components/ChromaGrid'
import CircularCarousel from '@/components/CircularCarousel'
import CircularGallery from '@/components/CircularGallery'
import Counter from '@/components/Counter'
import CurvedInput from '@/components/CurvedInput'
import DecayCard from '@/components/DecayCard'
import DepthCarousel from '@/components/DepthCarousel'
import Dock from '@/components/Dock'
import DomeGallery from '@/components/DomeGallery'
import DriftWall from '@/components/DriftWall'
import ElasticSlider from '@/components/ElasticSlider'
import FlowingMenu from '@/components/FlowingMenu'
import FlexCarousel from '@/components/FlexCarousel'
import FluidGlass from '@/components/FluidGlass'
import FlyingPosters from '@/components/FlyingPosters'
import Folder from '@/components/Folder'
import GlassIcons from '@/components/GlassIcons'
import HoloCard from '@/components/HoloCard'
import GlassSurface from '@/components/GlassSurface'
import GooeyNav from '@/components/GooeyNav'
import InfiniteMenu from '@/components/InfiniteMenu'
import InfiniteSpiral from '@/components/InfiniteSpiral'
import Lanyard from '@/components/Lanyard'
import LineSidebar from '@/components/LineSidebar'
import LiquidDrag from '@/components/LiquidDrag'
import MagicBento from '@/components/MagicBento'
import Masonry from '@/components/Masonry'
import ModelViewer from '@/components/ModelViewer'
import MorphSlider from '@/components/MorphSlider'
import OptionWheel from '@/components/OptionWheel'
import PixelCard from '@/components/PixelCard'
import PillNav from '@/components/PillNav'
import ProfileCard from '@/components/ProfileCard'
import ReflectiveCard from '@/components/ReflectiveCard'
import ScrollStack, { ScrollStackItem } from '@/components/ScrollStack'
import SpecularButton from '@/components/SpecularButton'
import SpotlightCard from '@/components/SpotlightCard'
import Stack from '@/components/Stack'
import StaggeredMenu from '@/components/StaggeredMenu'
import Stepper, { Step } from '@/components/Stepper'
import TiltedCard from '@/components/TiltedCard'
import PageHeader from '../components/PageHeader'
import Showcase from '../components/Showcase'
import { usePageMeta } from '../lib/usePageMeta'

const img = (seed: string, w = 600, h = 400) => `https://picsum.photos/seed/${seed}/${w}/${h}`

const CHROMA_ITEMS = [
  { image: img('chroma-1'), title: '林清越', subtitle: '前端工程师', handle: '@qingyue', borderColor: '#7c5cff', gradient: 'linear-gradient(145deg,#7c5cff,#0b0913)' },
  { image: img('chroma-2'), title: '沈知行', subtitle: '动效设计师', handle: '@zhixing', borderColor: '#22d3ee', gradient: 'linear-gradient(145deg,#22d3ee,#0b0913)' },
  { image: img('chroma-3'), title: '苏未晚', subtitle: '交互设计师', handle: '@weiwan', borderColor: '#f472b6', gradient: 'linear-gradient(145deg,#f472b6,#0b0913)' },
]

const MASONRY_ITEMS = [
  { id: '1', img: img('masonry-1', 600, 800), url: 'https://reactbits.dev', height: 320 },
  { id: '2', img: img('masonry-2', 600, 500), url: 'https://reactbits.dev', height: 220 },
  { id: '3', img: img('masonry-3', 600, 700), url: 'https://reactbits.dev', height: 280 },
  { id: '4', img: img('masonry-4', 600, 450), url: 'https://reactbits.dev', height: 200 },
  { id: '5', img: img('masonry-5', 600, 620), url: 'https://reactbits.dev', height: 260 },
  { id: '6', img: img('masonry-6', 600, 520), url: 'https://reactbits.dev', height: 230 },
]

const GALLERY_ITEMS = [
  { image: img('gallery-1', 800, 600), text: '设计' },
  { image: img('gallery-2', 800, 600), text: '动效' },
  { image: img('gallery-3', 800, 600), text: '交互' },
  { image: img('gallery-4', 800, 600), text: '着色器' },
  { image: img('gallery-5', 800, 600), text: '排版' },
  { image: img('gallery-6', 800, 600), text: '布局' },
]

const INFINITE_ITEMS = [
  { image: img('inf-1', 900, 700), link: 'https://reactbits.dev/text-animations', title: '文本动画', description: '让文字拥有呼吸感' },
  { image: img('inf-2', 900, 700), link: 'https://reactbits.dev/animations', title: '交互效果', description: '指针即画笔' },
  { image: img('inf-3', 900, 700), link: 'https://reactbits.dev/components', title: 'UI 组件', description: '开箱即用的模块' },
  { image: img('inf-4', 900, 700), link: 'https://reactbits.dev/backgrounds', title: '背景特效', description: '整屏的视觉底噪' },
]

const ACCORDION_ITEMS = [
  { image: img('acc-1', 900, 700), label: '晨雾' },
  { image: img('acc-2', 900, 700), label: '霓虹' },
  { image: img('acc-3', 900, 700), label: '深海' },
  { image: img('acc-4', 900, 700), label: '砂丘' },
  { image: img('acc-5', 900, 700), label: '极光' },
]

const INFINITE_SPIRAL_ITEMS = Array.from({ length: 10 }, (_, index) => ({
  src: img(`spiral-${index + 1}`, 360, 360),
  alt: `螺旋图片 ${index + 1}`,
}))

const LINE_SIDEBAR_ITEMS = ['概览', '组件', '动效', '背景', '微交互', '模板', '文档', '更新']

const STACK_CARDS = [
  <div key="card-1" className="grid h-full w-full place-items-center rounded-2xl bg-gradient-to-br from-[#7c5cff] via-[#4c3aa8] to-[#161226] p-5 text-center">
    <div>
      <p className="font-mono text-xs tracking-widest text-white/60">01</p>
      <h4 className="mt-2 text-lg font-semibold text-white">文本动画</h4>
      <p className="mt-1 text-xs text-white/60">逐字入场与字符解扰</p>
    </div>
  </div>,
  <div key="card-2" className="grid h-full w-full place-items-center rounded-2xl bg-gradient-to-br from-[#22d3ee] via-[#226e8b] to-[#0f1c25] p-5 text-center">
    <div>
      <p className="font-mono text-xs tracking-widest text-white/60">02</p>
      <h4 className="mt-2 text-lg font-semibold text-white">交互效果</h4>
      <p className="mt-1 text-xs text-white/60">磁吸、粒子场与光标</p>
    </div>
  </div>,
  <div key="card-3" className="grid h-full w-full place-items-center rounded-2xl bg-gradient-to-br from-[#f472b6] via-[#8f3b70] to-[#231223] p-5 text-center">
    <div>
      <p className="font-mono text-xs tracking-widest text-white/60">03</p>
      <h4 className="mt-2 text-lg font-semibold text-white">微交互</h4>
      <p className="mt-1 text-xs text-white/60">AI 原生细粒度控件</p>
    </div>
  </div>,
  <div key="card-4" className="grid h-full w-full place-items-center rounded-2xl bg-gradient-to-br from-[#fbbf24] via-[#936a17] to-[#221a0a] p-5 text-center">
    <div>
      <p className="font-mono text-xs tracking-widest text-white/60">04</p>
      <h4 className="mt-2 text-lg font-semibold text-white">背景特效</h4>
      <p className="mt-1 text-xs text-white/60">实时着色器整屏底图</p>
    </div>
  </div>,
]

const POSTERS = [
  img('poster-1', 700, 1000),
  img('poster-2', 700, 1000),
  img('poster-3', 700, 1000),
  img('poster-4', 700, 1000),
  img('poster-5', 700, 1000),
]

const DOCK_ITEMS = [
  { icon: <Home size={18} />, label: '首页', onClick: () => {} },
  { icon: <Search size={18} />, label: '搜索', onClick: () => {} },
  { icon: <Mail size={18} />, label: '消息', onClick: () => {} },
  { icon: <Bell size={18} />, label: '通知', onClick: () => {} },
  { icon: <User size={18} />, label: '我的', onClick: () => {} },
  { icon: <Settings size={18} />, label: '设置', onClick: () => {} },
]

const FLOWING_ITEMS = [
  { link: '#text', text: '文本动画', image: img('flow-1', 500, 400) },
  { link: '#motion', text: '交互效果', image: img('flow-2', 500, 400) },
  { link: '#components', text: 'UI 组件', image: img('flow-3', 500, 400) },
  { link: '#backgrounds', text: '背景特效', image: img('flow-4', 500, 400) },
]

const GLASS_ICONS = [
  { icon: <Sparkles />, color: 'violet', label: '特效' },
  { icon: <Home />, color: 'blue', label: '首页' },
  { icon: <Bookmark />, color: 'amber', label: '收藏' },
  { icon: <User />, color: 'green', label: '用户' },
]

const logo = (text: string, color: string) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="140" height="40" viewBox="0 0 140 40"><rect width="140" height="40" rx="9" fill="${color}"/><text x="70" y="26" text-anchor="middle" font-family="ui-monospace,monospace" font-size="15" font-weight="700" fill="#0b0913">${text}</text></svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

export default function UiComponents() {
  usePageMeta('UI 组件', '导航、画廊、卡片、表单……这些是可直接嵌入产品的成品模块，同样保持零框架锁定、源码可读可改。')

  return (
    <>
      <PageHeader
        eyebrow="Components"
        title="UI 组件"
        description="导航、画廊、卡片、表单……这些是可直接嵌入产品的成品模块，同样保持零框架锁定、源码可读可改。"
        count={49}
      />

      <div className="mx-auto py-14 md:py-20 grid max-w-7xl gap-5 px-5 md:grid-cols-2 md:px-8 xl:grid-cols-3">
        <Showcase
          name="SpotlightCard"
          description="卡片内跟随指针的聚光照明，颜色以 rgba 传入，适合深色卡片墙。"
        >
          <SpotlightCard className="w-full p-6" spotlightColor="rgba(124, 92, 255, 0.22)">
            <h4 className="text-base font-medium text-mist-50">聚光卡片</h4>
            <p className="mt-2 text-[13px] leading-relaxed text-mist-300">
              指针移动时，一层柔光会跟随照亮卡片内部，边缘不做裁切，适合深色主题。
            </p>
          </SpotlightCard>
        </Showcase>

        <Showcase
          name="TiltedCard"
          description="3D 倾斜卡片，指针位置驱动旋转角度，可叠加说明浮层。"
          height={280}
        >
          <TiltedCard
            imageSrc={img('tilted', 600, 600)}
            altText="倾斜卡片演示"
            captionText="把指针放到图片上"
            containerHeight="240px"
            containerWidth="240px"
            imageHeight="240px"
            imageWidth="240px"
            rotateAmplitude={14}
            scaleOnHover={1.1}
            showTooltip
          />
        </Showcase>

        <Showcase
          name="MagicBento"
          description="自带星尘粒子、边框辉光与磁吸的 Bento 网格，是落地页的常客。"
          height={300}
          bleed
        >
          <MagicBento
            enableStars
            enableSpotlight
            enableBorderGlow
            enableTilt
            enableMagnetism
            clickEffect
            glowColor="124, 92, 255"
            particleCount={10}
            spotlightRadius={320}
          />
        </Showcase>

        <Showcase
          name="Dock"
          description="macOS 风格 Dock，图标随指针距离放大，弹簧参数可微调。"
          height={200}
        >
          <Dock items={DOCK_ITEMS} panelHeight={58} baseItemSize={44} magnification={64} distance={130} />
        </Showcase>

        <Showcase
          name="FlowingMenu"
          description="菜单项悬停时，底色与文字以液态跑马灯横向流动。"
          height={260}
          bleed
        >
          <FlowingMenu items={FLOWING_ITEMS} speed={14} textColor="#f2f0fb" bgColor="#0b0913" marqueeBgColor="#f2f0fb" marqueeTextColor="#0b0913" borderColor="rgba(255,255,255,0.12)" />
        </Showcase>

        <Showcase
          name="GooeyNav"
          description="导航指示器以黏性流体在菜单项之间形变过渡，带粒子迸发。"
          height={150}
        >
          <GooeyNav
            items={[
              { label: '文本', href: '#text' },
              { label: '动效', href: '#motion' },
              { label: '组件', href: '#components' },
              { label: '背景', href: '#backgrounds' },
            ]}
            particleCount={12}
            colors={['#7c5cff', '#22d3ee', '#f472b6', '#fbbf24', '#7c5cff', '#22d3ee', '#f472b6', '#a78bfa']}
            initialActiveIndex={0}
          />
        </Showcase>

        <Showcase
          name="PillNav"
          description="胶囊形态的顶部导航，激活项高亮滑动，移动端自动折叠。"
          height={180}
        >
          <PillNav
            logo={logo('RB', '#7c5cff')}
            logoAlt="React Bits"
            items={[
              { label: '组件', href: '#components' },
              { label: '背景', href: '#backgrounds' },
              { label: '安装', href: '#install' },
            ]}
            theme="dark"
            highlightColor="#7c5cff"
            highlightTextColor="#0b0913"
            barColor="#151129"
            textColor="#f2f0fb"
            intro
          />
        </Showcase>

        <Showcase
          name="StaggeredMenu"
          description="全屏抽屉菜单，条目错峰入场，配色与社交链接均可配置。"
          height={300}
          bleed
        >
          <StaggeredMenu
            isFixed={false}
            position="right"
            items={[
              { label: '文本动画', ariaLabel: '文本动画', link: '#text' },
              { label: '交互效果', ariaLabel: '交互效果', link: '#motion' },
              { label: '背景特效', ariaLabel: '背景特效', link: '#backgrounds' },
            ]}
            socialItems={[{ label: 'GitHub', link: 'https://github.com/DavidHDev/react-bits' }]}
            displaySocials
            displayItemNumbering
            menuButtonColor="#f2f0fb"
            openMenuButtonColor="#f2f0fb"
            accentColor="#7c5cff"
            colors={['#1b1830', '#3b2f6b']}
            logoUrl={logo('RB', '#7c5cff')}
          />
        </Showcase>

        <Showcase
          name="CardNav"
          description="展开式卡片导航，每项可挂一组二级链接，收起时只占一条胶囊。"
          height={260}
        >
          <CardNav
            logo={logo('RB', '#22d3ee')}
            logoAlt="React Bits"
            theme="dark"
            accentColor="#7c5cff"
            cta={{ label: '开始使用', href: '#components' }}
            intro
            items={[
              {
                label: '组件',
                bgColor: '#1b1830',
                textColor: '#f2f0fb',
                links: [
                  { label: '文本动画', href: '#text', ariaLabel: '文本动画' },
                  { label: '交互效果', href: '#motion', ariaLabel: '交互效果' },
                ],
              },
              {
                label: '资源',
                bgColor: '#3b2f6b',
                textColor: '#f2f0fb',
                links: [
                  { label: '组件文档', href: 'https://reactbits.dev', ariaLabel: '组件文档' },
                  { label: 'GitHub', href: 'https://github.com/DavidHDev/react-bits', ariaLabel: 'GitHub' },
                ],
              },
            ]}
          />
        </Showcase>

        <Showcase
          name="Stepper"
          description="多步骤流程容器，步骤圆点可点击跳转，支持自定义按钮文案。"
          height={320}
        >
          <Stepper
            initialStep={1}
            backButtonText="上一步"
            nextButtonText="下一步"
            stepCircleContainerClassName="gap-2"
            contentClassName="text-sm text-mist-300"
          >
            <Step>
              <h4 className="text-base font-medium text-mist-50">选择组件</h4>
              <p className="mt-1.5 text-[13px] text-mist-300">浏览 241 个组件，挑一个顺眼的。</p>
            </Step>
            <Step>
              <h4 className="text-base font-medium text-mist-50">复制源码</h4>
              <p className="mt-1.5 text-[13px] text-mist-300">选择 JS/TS 与 CSS/Tailwind 组合，复制即可。</p>
            </Step>
            <Step>
              <h4 className="text-base font-medium text-mist-50">调成你的样子</h4>
              <p className="mt-1.5 text-[13px] text-mist-300">源码就在项目里，改样式、改逻辑都随意。</p>
            </Step>
          </Stepper>
        </Showcase>

        <Showcase
          name="Stack"
          description="可叠放的卡片堆栈，拖动或点击把卡片送到最后一层。"
          height={280}
        >
          <Stack cards={STACK_CARDS} layout="fan" visible={4} sendToBackOnClick />
        </Showcase>

        <Showcase
          name="CardSwap"
          description="卡片自动轮换叠放，间隔与倾斜量可调，悬停可暂停。"
          height={300}
        >
          <CardSwap width={330} height={210} cardDistance={52} verticalDistance={58} delay={3200} pauseOnHover skewAmount={5}>
            <Card customClass="bg-ink-800 p-5">
              <h4 className="font-mono text-sm text-brand-violet">01 · 文本动画</h4>
              <p className="mt-2 text-[13px] text-mist-300">逐字入场、字符解扰、ASCII 立体渲染。</p>
            </Card>
            <Card customClass="bg-ink-800 p-5">
              <h4 className="font-mono text-sm text-brand-cyan">02 · 交互效果</h4>
              <p className="mt-2 text-[13px] text-mist-300">磁吸、流光、粒子场与着色器光标。</p>
            </Card>
            <Card customClass="bg-ink-800 p-5">
              <h4 className="font-mono text-sm text-brand-pink">03 · 背景特效</h4>
              <p className="mt-2 text-[13px] text-mist-300">极光、流体、星系，全部实时渲染。</p>
            </Card>
          </CardSwap>
        </Showcase>

        <Showcase
          name="CircularGallery"
          description="环形轨道图片画廊，可拖拽旋转，带弯曲变形与文字标签。"
          tags={['ogl']}
          height={300}
          bleed
        >
          <CircularGallery items={GALLERY_ITEMS} bend={2.6} textColor="#f2f0fb" borderRadius={0.05} scrollSpeed={1.6} scrollEase={0.05} />
        </Showcase>

        <Showcase
          name="InfiniteMenu"
          description="无限循环的环形菜单，拖动切换，中心显示当前项标题。"
          tags={['ogl']}
          height={320}
          bleed
        >
          <InfiniteMenu items={INFINITE_ITEMS} theme="dark" accentColor="#7c5cff" />
        </Showcase>

        <Showcase
          name="Counter"
          description="翻转式数字计数器，每位数字独立滚动，带弹性回弹与动效模糊。"
          height={180}
        >
          <Counter value={2026} fontSize={72} gap={8} textColor="#f2f0fb" fontWeight={700} bounce={0.25} motionBlur />
        </Showcase>

        <Showcase name="ElasticSlider" description="带弹性回弹的滑块，可开启步进与左右图标。">
          <ElasticSlider defaultValue={55} startingValue={0} maxValue={100} isStepped={false} className="w-full max-w-xs" />
        </Showcase>

        <Showcase
          name="ProfileCard"
          description="可倾斜的个人名片，带光晕、噪点与联系按钮。"
          height={330}
        >
          <ProfileCard
            name="林清越"
            title="前端工程师"
            handle="qingyue"
            status="在线"
            contactText="联系我"
            avatarUrl={img('avatar', 300, 300)}
            miniAvatarUrl={img('avatar', 300, 300)}
            enableTilt
            holo={0.8}
            glare={0.5}
            backdropColor="#151129"
            showUserInfo
          />
        </Showcase>

        <Showcase
          name="ChromaGrid"
          description="卡片网格随指针产生色散偏移，每张卡可独立设色。"
          tags={['gsap']}
          height={300}
          bleed
        >
          <ChromaGrid items={CHROMA_ITEMS} theme="dark" radius={280} damping={0.45} fadeOut={0.6} reveal="spotlight" />
        </Showcase>

        <Showcase name="PixelCard" description="悬停时以像素块扩张揭示内容，带四种预设配色。" height={220}>
          <PixelCard variant="pink" gap={6} speed={35} className="h-40 w-56">
            <div className="grid h-full w-full place-items-center font-mono text-sm text-mist-100">
              像素揭示
            </div>
          </PixelCard>
        </Showcase>

        <Showcase name="ReflectiveCard" description="模拟金属反射的卡片，可调模糊、粗糙度与位移强度。" height={380}>
          <ReflectiveCard name="林清越" role="前端工程师" status="在线" theme="dark" width={260} height={350} blurStrength={11} metalness={0.9} roughness={0.28} tint="#8b6cff" enableTilt />
        </Showcase>

        <Showcase name="DecayCard" description="卡片以像素腐化方式切换内容，适合做对比展示。" height={240}>
          <DecayCard />
        </Showcase>

        <Showcase
          name="AnimatedList"
          description="列表项依次入场，支持键盘上下选择、边缘渐隐与回调。"
          height={260}
        >
          <AnimatedList
            items={['组件已就绪', '动画已注册', '样式已注入', '源码可复制', '依赖已安装', '构建通过', '预览已打开']}
            showGradients
            enableArrowNavigation
            displayScrollbar={false}
            className="w-full max-w-xs"
          />
        </Showcase>

        <Showcase
          name="ScrollStack"
          description="滚动时卡片层层堆叠吸附，带缩放、旋转与模糊过渡。"
          height={320}
        >
          <ScrollStack itemDistance={46} itemScale={0.04} itemStackDistance={28} stackPosition="18%" baseScale={0.86} rotationAmount={0} blurAmount={0} dimAmount={0.2} tiltAmount={0}>
            <ScrollStackItem itemClassName="bg-ink-800 p-5">
              <h4 className="font-mono text-sm text-brand-violet">第一层</h4>
              <p className="mt-1.5 text-[13px] text-mist-300">向上滚动，卡片会依次叠在上方。</p>
            </ScrollStackItem>
            <ScrollStackItem itemClassName="bg-ink-800 p-5">
              <h4 className="font-mono text-sm text-brand-cyan">第二层</h4>
              <p className="mt-1.5 text-[13px] text-mist-300">层与层之间保持缩放与位移差。</p>
            </ScrollStackItem>
            <ScrollStackItem itemClassName="bg-ink-800 p-5">
              <h4 className="font-mono text-sm text-brand-pink">第三层</h4>
              <p className="mt-1.5 text-[13px] text-mist-300">滚动结束时会收到完成回调。</p>
            </ScrollStackItem>
          </ScrollStack>
        </Showcase>

        <Showcase name="CurvedInput" description="沿弧线弯曲的输入框，光标与按钮都跟着弧度走。">
          <CurvedInput
            placeholder="输入点什么…"
            buttonText="发送"
            bend={14}
            width={300}
            height={54}
            theme="dark"
            backgroundColor="#151129"
            textColor="#f2f0fb"
            placeholderColor="#6b6590"
            borderColor="rgba(255,255,255,0.14)"
            buttonColor="#7c5cff"
            buttonTextColor="#0b0913"
          />
        </Showcase>

        <Showcase name="BorderGlow" description="边缘感知的锥形辉光，指针靠近哪边哪边亮起。">
          <BorderGlow
            edgeSensitivity={34}
            glowColor="124 92 255"
            backgroundColor="#120f1f"
            borderRadius={18}
            glowRadius={44}
            glowIntensity={1.2}
            coneSpread={28}
            animated
            className="px-6 py-5"
          >
            <span className="font-mono text-sm text-mist-100">边缘辉光</span>
          </BorderGlow>
        </Showcase>

        <Showcase name="SpecularButton" description="带高光扫边的玻璃按钮，光圈跟随指针移动。">
          <SpecularButton />
        </Showcase>

        <Showcase
          name="BounceCards"
          description="卡片以弹性曲线依次弹入，可开启悬停展开。"
          height={260}
        >
          <BounceCards
            className="justify-center"
            images={[img('bounce-1', 300, 300), img('bounce-2', 300, 300), img('bounce-3', 300, 300)]}
            containerWidth={400}
            containerHeight={190}
            animationDelay={0.4}
            animationStagger={0.08}
            bounciness={0.8}
            enableHover
          />
        </Showcase>

        <Showcase
          name="Masonry"
          description="瀑布流布局，支持入场方向、悬停缩放与色彩偏移。"
          height={320}
          bleed
        >
          <Masonry items={MASONRY_ITEMS} duration={0.6} stagger={0.05} animateFrom="bottom" hoverEffect="zoom" blurToFocus />
        </Showcase>

        <Showcase name="Folder" description="可展开的文件夹，打开时露出内部堆叠内容。" height={240}>
          <Folder color="#7c5cff" size={1.1} className="mx-auto" />
        </Showcase>

        <Showcase name="GlassIcons" description="磨砂玻璃质感图标组，悬停时放大并浮现标签。">
          <GlassIcons items={GLASS_ICONS} />
        </Showcase>

        <Showcase
          name="AccordionGallery"
          description="手风琴式图片画廊，悬停展开并带视差与倾斜。"
          tags={['gsap']}
          height={300}
          bleed
        >
          <AccordionGallery items={ACCORDION_ITEMS} height={280} gap={8} radius={14} expandRatio={0.5} trigger="hover" showLabels grayscale={false} accentColor="#7c5cff" />
        </Showcase>

        <Showcase
          name="DepthCarousel"
          description="卡片沿景深轨道排布，可拖拽、自动播放与键盘控制。"
          height={300}
          bleed
        >
          <DepthCarousel
            items={[
              { image: img('depth-1', 800, 600), alt: '景深 1' },
              { image: img('depth-2', 800, 600), alt: '景深 2' },
              { image: img('depth-3', 800, 600), alt: '景深 3' },
              { image: img('depth-4', 800, 600), alt: '景深 4' },
              { image: img('depth-5', 800, 600), alt: '景深 5' },
            ]}
            cardWidth={170}
            cardHeight={210}
            radius={260}
            depth={-220}
            spread={0.5}
            visibleCards={5}
            autoplay
            autoplayDelay={2600}
            showControls
            showIndicators
          />
        </Showcase>

        <Showcase name="OptionWheel" description="弧形选项滚轮，可滚动、拖拽，选中项高亮其余淡出。" height={260}>
          <OptionWheel
            items={['极光', '流体', '星系', '网格', '粒子', '波纹', '光束', '噪点']}
            defaultSelected={0}
            textColor="#f2f0fb"
            activeColor="#7c5cff"
            fontSize={22}
            spacing={44}
            curve={0.5}
            loop
            draggable
          />
        </Showcase>

        <Showcase
          name="DomeGallery"
          description="穹顶式 3D 图片画廊，图片沿球形分布并可拖拽旋转。"
          tags={['three']}
          height={330}
          bleed
        >
          <DomeGallery />
        </Showcase>

        <Showcase
          name="FlyingPosters"
          description="滚动驱动的海报飞行轨道，带畸变与惯性缓动。"
          tags={['three']}
          height={300}
          bleed
        >
          <FlyingPosters items={POSTERS} planeWidth={260} planeHeight={360} distortion={1.6} scrollEase={0.02} />
        </Showcase>

        <Showcase
          name="FluidGlass"
          description="液态玻璃透镜，可对背景做折射与色散，Three.js 驱动。"
          tags={['three']}
          height={300}
          bleed
        >
          <FluidGlass text="液态玻璃" shape="torus" interaction="follow" size={240} background="#0b0913" textColor="#f2f0fb" tint={0.25} color="#7c5cff" />
        </Showcase>

        <Showcase name="GlassSurface" description="Apple 风格玻璃容器，带实时扭曲、光照与饱和度控制。" height={240}>
          <GlassSurface width={260} height={150} borderRadius={22} blur={16} opacity={0.9} brightness={56} backgroundOpacity={0.08} saturation={1.3} className="grid place-items-center">
            <span className="font-mono text-sm text-mist-50">Glass Surface</span>
          </GlassSurface>
        </Showcase>

        <Showcase
          name="BubbleMenu"
          description="圆形气泡组成的可展开菜单，弹性缩放并错峰浮现。"
          height={320}
          bleed
        >
          <BubbleMenu logo={logo('RB', '#7c5cff')} menuBg="#1b1830" menuContentColor="#f2f0fb" />
        </Showcase>

        <Showcase
          name="Carousel"
          description="支持惯性滑动、多种切换效果、自动播放与指示器的轮播组件。"
          height={320}
          bleed
        >
          <Carousel baseWidth={260} aspectRatio={1.25} autoplay pauseOnHover draggable />
        </Showcase>

        <Showcase
          name="CircularCarousel"
          description="3D 环形图片轮播，卡片可弯曲，带惯性拖动、吸附与点击聚焦。"
          height={320}
          bleed
        >
          <CircularCarousel cardWidth={190} autoplay="drift" speed={14} pauseOnHover />
        </Showcase>

        <Showcase
          name="DriftWall"
          description="多列图片缓速漂移的瀑布墙，支持透视、视差与悬停提亮。"
          height={320}
          bleed
        >
          <DriftWall columns={4} tileWidth={150} tileHeight={105} />
        </Showcase>

        <Showcase
          name="FlexCarousel"
          description="带液态折射镜头的轮播，滑动时卡片会弯曲、聚焦与色散。"
          tags={['ogl']}
          height={300}
          bleed
        >
          <FlexCarousel />
        </Showcase>

        <Showcase
          name="HoloCard"
          description="可倾斜的收藏卡，全息镭射与细闪随角度流动。"
          height={340}
        >
          <HoloCard image={img('holo-card', 600, 840)} alt="全息卡片" width={220} />
        </Showcase>

        <Showcase
          name="InfiniteSpiral"
          description="图片沿垂直螺旋轨道无限循环，可拖动浏览并带边缘虚化。"
          height={320}
          bleed
        >
          <InfiniteSpiral items={INFINITE_SPIRAL_ITEMS} radius={130} cardWidth={78} cardHeight={78} verticalSpacing={44} />
        </Showcase>

        <Showcase
          name="Lanyard"
          description="带真实物理摆动的工牌挂绳，可拖拽旋转并模拟重力回弹。"
          tags={['three']}
          height={340}
          bleed
        >
          <Lanyard
            frontImage="/assets/lanyard/card-front.webp"
            backImage="/assets/lanyard/card-back.webp"
            strapImage="/assets/lanyard/lanyard.png"
            size={0.62}
          />
        </Showcase>

        <Showcase
          name="LineSidebar"
          description="带指示线与磁吸位移的侧边栏导航，指针靠近时条目会偏移。"
          height={260}
        >
          <LineSidebar items={LINE_SIDEBAR_ITEMS} accentColor="#7c5cff" textColor="#b8b4cc" markerColor="#5b5670" />
        </Showcase>

        <Showcase
          name="LiquidDrag"
          description="拖动图片轮播像玻璃一样弯曲流动，切换时带色散与高光。"
          tags={['ogl']}
          height={320}
          bleed
        >
          <LiquidDrag />
        </Showcase>

        <Showcase
          name="ModelViewer"
          description="支持 GLB、GLTF、FBX 与 OBJ 的 3D 模型查看器，可旋转缩放并切换环境光。"
          tags={['three']}
          height={320}
          bleed
        >
          <ModelViewer url="/assets/3d/cube.glb" width="100%" height="100%" />
        </Showcase>

        <Showcase
          name="MorphSlider"
          description="切换图片时产生融化、涟漪、撕裂与漩涡等流体形态变化。"
          height={320}
          bleed
        >
          <MorphSlider />
        </Showcase>
      </div>
    </>
  )
}
