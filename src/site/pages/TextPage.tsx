import { useRef } from 'react'
import ASCIIText from '@/components/ASCIIText'
import BlurText from '@/components/BlurText'
import CircularText from '@/components/CircularText'
import CountUp from '@/components/CountUp'
import CurvedLoop from '@/components/CurvedLoop'
import DecryptedText from '@/components/DecryptedText'
import DepthText from '@/components/DepthText'
import EchoText from '@/components/EchoText'
import FoldText from '@/components/FoldText'
import FallingText from '@/components/FallingText'
import FuzzyText from '@/components/FuzzyText'
import GlitchText from '@/components/GlitchText'
import GradientText from '@/components/GradientText'
import MaskedHeading from '@/components/MaskedHeading'
import ParticleText from '@/components/ParticleText'
import RotatingText from '@/components/RotatingText'
import ScrambledText from '@/components/ScrambledText'
import ScrollFloat from '@/components/ScrollFloat'
import ScrollReveal from '@/components/ScrollReveal'
import ScrollVelocity from '@/components/ScrollVelocity'
import ShinyText from '@/components/ShinyText'
import Shuffle from '@/components/Shuffle'
import SplitFlapText from '@/components/SplitFlapText'
import SplitText from '@/components/SplitText'
import StrokeText from '@/components/StrokeText'
import TechText from '@/components/TechText'
import TextCursor from '@/components/TextCursor'
import TextLoop from '@/components/TextLoop'
import TextPressure from '@/components/TextPressure'
import TextType from '@/components/TextType'
import TrueFocus from '@/components/TrueFocus'
import VariableProximity from '@/components/VariableProximity'
import WarpText from '@/components/WarpText'
import PageHeader from '../components/PageHeader'
import Showcase from '../components/Showcase'
import { usePageMeta } from '../lib/usePageMeta'

export default function TextAnimations() {
  usePageMeta('文本动画', '从逐字入场到字符解扰、ASCII 立体渲染，文字不再只是静态排版。每个组件都支持自定义时长、缓动与触发时机。')

  const proximityRef = useRef<HTMLDivElement>(null)

  return (
    <>
      <PageHeader
        eyebrow="Text Animations"
        title="文本动画"
        description="从逐字入场到字符解扰、ASCII 立体渲染，文字不再只是静态排版。每个组件都支持自定义时长、缓动与触发时机。"
        count={33}
      />

      <div className="mx-auto py-14 md:py-20 grid max-w-7xl gap-5 px-5 md:grid-cols-2 md:px-8 xl:grid-cols-3">
        <Showcase
          name="BlurText"
          description="逐词或逐字从模糊中浮出，可指定方向、步进时长与触发阈值。"
          tags={['motion']}
        >
          <BlurText
            text="文字从模糊中浮现"
            delay={120}
            animateBy="words"
            direction="top"
            className="text-2xl font-medium text-mist-50"
          />
        </Showcase>

        <Showcase
          name="SplitText"
          description="把文本拆成字符或单词，配合 GSAP ScrollTrigger 做错峰入场。"
          tags={['gsap']}
        >
          <SplitText
            text="错峰入场的每一个字符"
            className="text-2xl font-medium text-mist-50"
            delay={40}
            duration={0.6}
            splitType="chars"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
          />
        </Showcase>

        <Showcase
          name="ShinyText"
          description="金属高光扫过文字，适合强调标签与引导语。"
        >
          <ShinyText text="高光扫过的文字" speed={3} className="text-2xl font-medium" />
        </Showcase>

        <Showcase
          name="GradientText"
          description="渐变色在文字上循环流动，速度、色标均可调。"
        >
          <GradientText
            colors={['#7c5cff', '#22d3ee', '#f472b6', '#7c5cff']}
            animationSpeed={6}
            className="text-3xl font-semibold"
          >
            流动渐变标题
          </GradientText>
        </Showcase>

        <Showcase
          name="DecryptedText"
          description="模拟字符解密过程，逐位还原为最终文本，悬停或进入视口触发。"
          tags={['motion']}
        >
          <DecryptedText
            text="正在解密的字符串"
            speed={70}
            maxIterations={14}
            characters="ABCD1234!?"
            className="text-xl text-mist-100"
            parentClassName="text-xl font-medium"
            encryptedClassName="text-brand-cyan"
          />
        </Showcase>

        <Showcase
          name="RotatingText"
          description="多段文案以 3D 翻转循环轮播，常用于首页主标语。"
          tags={['motion']}
        >
          <RotatingText
            texts={['文本动画', '交互动效', '着色器背景']}
            mainClassName="px-2.5 py-1 bg-brand-cyan/20 text-brand-cyan rounded-lg overflow-hidden"
            rotationInterval={1800}
            staggerDuration={0.03}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-120%' }}
            elementLevelClassName="text-xl font-medium"
          />
        </Showcase>

        <Showcase
          name="CountUp"
          description="数字滚动增长，支持小数位、前缀后缀与滚动触发。"
        >
          <div className="text-center">
            <div className="font-mono text-5xl font-semibold text-mist-50">
              <CountUp to={1234} duration={2.2} separator="," />
            </div>
            <div className="mt-1 font-mono text-xs text-mist-500">次组件安装</div>
          </div>
        </Showcase>

        <Showcase
          name="TrueFocus"
          description="词语依次聚焦，非焦点词自动虚化，适合展示关键词序列。"
        >
          <TrueFocus
            sentence="聚焦 清晰 虚化 循环"
            manualMode={false}
            blurAmount={4}
            borderColor="#7c5cff"
            glowColor="rgba(124, 92, 255, 0.55)"
            animationDuration={0.5}
            pauseBetweenAnimations={0.8}
          />
        </Showcase>

        <Showcase
          name="TextPressure"
          description="字符按指针距离产生形变，越靠近压力越大，支持可变字体轴。"
        >
          <TextPressure text="PRESSURE" flex={true} alpha={false} width={true} weight={true} />
        </Showcase>

        <Showcase name="FuzzyText" description="文字持续抖动模糊，鼠标悬停可增强抖动强度。">
          <FuzzyText fontSize="clamp(1.6rem, 4vw, 2.4rem)" baseIntensity={0.18} hoverIntensity={0.5}>
            毛刺感文字
          </FuzzyText>
        </Showcase>

        <Showcase name="GlitchText" description="RGB 分离加位移抖动，营造赛博故障感。">
          <GlitchText speed={0.8} enableShadows={true} className="text-3xl font-semibold">
            信号故障
          </GlitchText>
        </Showcase>

        <Showcase name="TextType" description="打字机逐字输出，支持删除、循环与光标样式。">
          <TextType
            text={['复制粘贴即可使用', '四种技术栈变体', '改到满意为止']}
            typingSpeed={70}
            pauseDuration={1400}
            deletingSpeed={38}
            loop={true}
            className="text-lg text-mist-100"
            cursorCharacter="▍"
            showCursor={true}
          />
        </Showcase>

        <Showcase
          name="ScrambledText"
          description="根据指针位置对字符做扰动，靠近时字符被打散又复原。"
          tags={['motion']}
        >
          <ScrambledText radius={90} duration={1.1} speed={0.5} scrambleChars=".:" className="text-xl">
            把光标移近这些文字
          </ScrambledText>
        </Showcase>

        <Showcase name="CircularText" description="文字沿环形路径排布并自转，常用作旋转徽标。">
          <CircularText
            text="REACT BITS · MOTION · "
            spinDuration={18}
            onHover="speedUp"
            className="text-brand-violet"
          />
        </Showcase>

        <Showcase
          name="CurvedLoop"
          description="文字沿贝塞尔曲线循环滚动，可自定义曲率与速度。"
          height={170}
          bleed
        >
          <CurvedLoop marqueeText="让 ✦ 界 ✦ 面 ✦ 动 ✦ 起 ✦ 来 ✦ " speed={2.2} curveAmount={320} />
        </Showcase>

        <Showcase
          name="FallingText"
          description="引入 matter-js 物理引擎，文字受重力下落并与容器边界碰撞。"
          tags={['matter-js']}
          height={260}
          bleed
        >
          <FallingText
            text="React Bits 让界面动起来 物理下落 碰撞反弹"
            highlightWords={['React', 'Bits', '动起来']}
            trigger="auto"
            backgroundColor="transparent"
            wireframes={false}
            gravity={0.6}
            fontSize="1.4rem"
            mouseConstraintStiffness={0.9}
          />
        </Showcase>

        <Showcase name="TextLoop" description="文字以波浪形态循环切换，带有形变过渡。">
          <TextLoop text="动起来 ✦ 不将就" speed={90} direction="forward" curviness={90} fontSize={40} />
        </Showcase>

        <Showcase
          name="ScrollVelocity"
          description="滚动速度驱动横向文字流动，速度越快形变越强。"
          height={150}
          bleed
        >
          <ScrollVelocity
            texts={['滚动越快 · 流速越猛', 'SCROLL FASTER ✦']}
            velocity={90}
            className="font-mono text-4xl text-mist-100"
            parallaxClassName="w-full"
            scrollerClassName="gap-10"
          />
        </Showcase>

        <Showcase name="ScrollReveal" description="滚动进入时容器自底部渐入，可配置位移与模糊。">
          <ScrollReveal
            baseOpacity={0}
            baseRotation={4}
            blurStrength={6}
            containerClassName="text-center"
            textClassName="text-xl text-mist-100"
          >
            向上滚动时我会浮现，并带一点旋转与模糊消解。
          </ScrollReveal>
        </Showcase>

        <Showcase
          name="ASCIIText"
          description="把文字实时渲染为 ASCII 字符立方体，带波动动画的 WebGL 效果。"
          tags={['three']}
          height={280}
          bleed
        >
          <ASCIIText text="REACT" asciiFontSize={8} textScale={1.35} textColor="#fdf9f3" waves={1} />
        </Showcase>

        <Showcase name="Shuffle" description="字符先被打乱洗牌，再逐位落位成最终文本。">
          <Shuffle
            text="洗牌后落位"
            shuffleDirection="right"
            duration={0.4}
            maxDelay={0.05}
            stagger={0.03}
            className="text-3xl font-semibold text-mist-50"
          />
        </Showcase>

        <Showcase name="WarpText" description="WebGL 着色器对文字做扭曲、位移与色散。">
          <WarpText
            text="WARP"
            speed={1.4}
            warpStrength={1.6}
            warpScale={0.7}
            pointerInfluence={0.5}
            pointerStrength={0.6}
            refraction={0.9}
            ripple
            fontSize={72}
            color="#e9e4ff"
          />
        </Showcase>

        <Showcase name="StrokeText" description="先描边再填充，逐笔画出文字轮廓。">
          <StrokeText
            text="描边填充"
            strokeColor="#A78BFA"
            fillColor="#F8FAFC"
            strokeWidth={1.6}
            fontSize={56}
            drawDuration={1.6}
          />
        </Showcase>

        <Showcase name="SplitFlapText" description="模拟机场翻页牌，字符翻动切换。">
          <SplitFlapText
            text="FLAP BOARD"
            flipDuration={0.34}
            stagger={0.03}
            cycleDelay={2.4}
            charset="alphanumeric"
          />
        </Showcase>

        <Showcase name="DepthText" description="文字按景深分层，随指针产生视差错位。">
          <DepthText text="景深层次" depth={26} fontSize="58px" faceColor="#e9e4ff" depthColor="#7c5cff" />
        </Showcase>

        <Showcase name="MaskedHeading" description="大标题内部透出流动色块或图像，逐词揭示。">
          <MaskedHeading
            text="MASKED"
            src="https://picsum.photos/seed/reactbits-mask/1200/600"
            mediaType="image"
            align="center"
            weight={800}
            textScale={0.9}
            duration={1.1}
            stagger={0.07}
            brightness={1.1}
          />
        </Showcase>

        <Showcase
          name="VariableProximity"
          description="利用可变字体轴，按指针距离实时改变字重与字宽。"
          height={150}
        >
          <div ref={proximityRef} className="w-full text-center text-2xl text-mist-50">
            <VariableProximity
              label="靠近我看看字形变化"
              fromFontVariationSettings="'wght' 400, 'opsz' 9"
              toFontVariationSettings="'wght' 900, 'opsz' 40"
              containerRef={proximityRef}
              radius={90}
              falloff="linear"
            />
          </div>
        </Showcase>

        <Showcase
          name="EchoText"
          description="文字向外扩散出多层回声，可随指针、自动循环或页面滚动触发。"
          height={250}
          bleed
        >
          <EchoText text="回声文字" fontSize="clamp(2.4rem, 7vw, 4rem)" mode="both" />
        </Showcase>

        <Showcase
          name="FoldText"
          description="字符像纸张、百叶窗或翻牌一样折叠展开，支持悬停再次折回。"
          height={250}
          bleed
        >
          <FoldText text="设计展开" fontSize={64} />
        </Showcase>

        <Showcase
          name="ParticleText"
          description="文字由粒子汇聚、受击散开再弹回，支持点击爆发与指针排斥。"
          height={260}
          bleed
        >
          <ParticleText text="粒子文字" fontSize="clamp(2.8rem, 10vw, 4.4rem)" />
        </Showcase>

        <Showcase
          name="TechText"
          description="工程制图风格的技术文字，带测量标注、描边与扫描线效果。"
          height={260}
          bleed
        >
          <TechText text="REACT" fontSize={100} />
        </Showcase>

        <Showcase
          name="TextCursor"
          description="跟随指针的字符轨迹，支持印章、链条与丝带三种模式。"
          height={240}
          bleed
        >
          <TextCursor text="光迹" mode="chain" />
        </Showcase>

        <Showcase
          name="ScrollFloat"
          description="滚动时字符逐个漂浮、翻转或散开归位，支持多种入场节奏。"
          height={200}
        >
          <ScrollFloat textClassName="text-2xl font-semibold text-mist-50">
            向上滚动，文字逐一浮现
          </ScrollFloat>
        </Showcase>
      </div>
    </>
  )
}
