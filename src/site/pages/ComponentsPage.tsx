import { Bell, Bookmark, Home, Mail, Search, Settings, Sparkles, User } from 'lucide-react'
import AccordionGallery from '@/components/AccordionGallery'
import AnimatedList from '@/components/AnimatedList'
import BorderGlow from '@/components/BorderGlow'
import BounceCards from '@/components/BounceCards'
import CardNav from '@/components/CardNav'
import CardSwap, { Card } from '@/components/CardSwap'
import ChromaGrid from '@/components/ChromaGrid'
import CircularGallery from '@/components/CircularGallery'
import Counter from '@/components/Counter'
import CurvedInput from '@/components/CurvedInput'
import DecayCard from '@/components/DecayCard'
import DepthCarousel from '@/components/DepthCarousel'
import Dock from '@/components/Dock'
import DomeGallery from '@/components/DomeGallery'
import ElasticSlider from '@/components/ElasticSlider'
import FlowingMenu from '@/components/FlowingMenu'
import FluidGlass from '@/components/FluidGlass'
import FlyingPosters from '@/components/FlyingPosters'
import Folder from '@/components/Folder'
import GlassIcons from '@/components/GlassIcons'
import GlassSurface from '@/components/GlassSurface'
import GooeyNav from '@/components/GooeyNav'
import InfiniteMenu from '@/components/InfiniteMenu'
import MagicBento from '@/components/MagicBento'
import Masonry from '@/components/Masonry'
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
  return (
    <>
      <PageHeader
        eyebrow="Components"
        title="UI 组件"
        description="导航、画廊、卡片、表单……这些是可直接嵌入产品的成品模块，同样保持零框架锁定、源码可读可改。"
        count={37}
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
            showMobileWarning={false}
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
            particleDistances={[70, 8]}
            colors={[1, 2, 3, 1, 2, 3, 1, 4]}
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
            baseColor="#f2f0fb"
            pillColor="#1b1830"
            hoveredPillTextColor="#0b0913"
            initialLoadAnimation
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
            baseColor="#f2f0fb"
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
                  { label: '官方文档', href: 'https://reactbits.dev', ariaLabel: '官方文档' },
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
              <p className="mt-1.5 text-[13px] text-mist-300">在官网浏览 134 个组件，挑一个顺眼的。</p>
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
          <Stack randomRotation={false} sensitivity={180} sendToBackOnClick={false} />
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
          <InfiniteMenu items={INFINITE_ITEMS} scale={1} />
        </Showcase>

        <Showcase
          name="Counter"
          description="翻转式数字计数器，每位数字独立滚动，支持渐变遮罩。"
          height={180}
        >
          <Counter value={2026} fontSize={72} padding={6} gap={8} textColor="#f2f0fb" fontWeight={700} gradientFrom="#7c5cff" gradientTo="#22d3ee" />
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
            behindGlowEnabled
            behindGlowColor="rgba(124, 92, 255, 0.5)"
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
          <ChromaGrid items={CHROMA_ITEMS} radius={280} damping={0.45} fadeOut={0.6} ease="power3.out" />
        </Showcase>

        <Showcase name="PixelCard" description="悬停时以像素块扩张揭示内容，带四种预设配色。" height={220}>
          <PixelCard variant="pink" gap={6} speed={35} className="h-40 w-56">
            <div className="grid h-full w-full place-items-center font-mono text-sm text-mist-100">
              像素揭示
            </div>
          </PixelCard>
        </Showcase>

        <Showcase name="ReflectiveCard" description="模拟金属反射的卡片，可调模糊、粗糙度与位移强度。" height={240}>
          <ReflectiveCard blurStrength={11} metalness={0.9} roughness={0.28} overlayColor="rgba(124,92,255,0.12)" />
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
          <ScrollStack itemDistance={46} itemScale={0.04} itemStackDistance={28} stackPosition="18%" scaleEndPosition="8%" baseScale={0.86} rotationAmount={0} blurAmount={0} useWindowScroll={false}>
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
            easeType="elastic.out(1, 0.8)"
            enableHover
          />
        </Showcase>

        <Showcase
          name="Masonry"
          description="瀑布流布局，支持入场方向、悬停缩放与色彩偏移。"
          height={320}
          bleed
        >
          <Masonry items={MASONRY_ITEMS} ease="power3.out" duration={0.6} stagger={0.05} animateFrom="bottom" scaleOnHover hoverScale={0.97} blurToFocus colorShiftOnHover />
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
          <FluidGlass mode="lens" backgroundColor="#0b0913" textColor="#f2f0fb" />
        </Showcase>

        <Showcase name="GlassSurface" description="Apple 风格玻璃容器，带实时扭曲、光照与饱和度控制。" height={240}>
          <GlassSurface width={260} height={150} borderRadius={22} blur={16} opacity={0.9} brightness={56} backgroundOpacity={0.08} saturation={1.3} className="grid place-items-center">
            <span className="font-mono text-sm text-mist-50">Glass Surface</span>
          </GlassSurface>
        </Showcase>
      </div>
    </>
  )
}
