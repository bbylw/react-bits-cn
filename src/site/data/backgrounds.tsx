import { lazy, type ComponentType, type LazyExoticComponent } from 'react'

export type BackgroundEntry = {
  id: string
  name: string
  desc: string
  tags?: string[]
  /** 传给该背景组件的参数 */
  props?: Record<string, unknown>
}

const DISTORTION_IMAGE = 'https://picsum.photos/seed/grid-distortion/1200/800'

/* eslint-disable @typescript-eslint/no-explicit-any */
const component = (loader: () => Promise<{ default: ComponentType<any> }>) =>
  lazy(loader) as unknown as LazyExoticComponent<ComponentType<Record<string, unknown>>>

/**
 * 背景组件按需注册。
 * 浏览器对同时存活的 WebGL 上下文有硬上限，且 three/ogl 体积不小，
 * 因此这里用 lazy 做到"选中哪个才下载哪个"。
 */
export const BACKGROUND_COMPONENTS: Record<string, LazyExoticComponent<ComponentType<Record<string, unknown>>>> = {
  Aurora: component(() => import('@/components/Aurora')),
  Plasma: component(() => import('@/components/Plasma')),
  SoftAurora: component(() => import('@/components/SoftAurora')),
  Silk: component(() => import('@/components/Silk')),
  Threads: component(() => import('@/components/Threads')),
  LiquidEther: component(() => import('@/components/LiquidEther')),
  Waves: component(() => import('@/components/Waves')),
  LineWaves: component(() => import('@/components/LineWaves')),
  SlicedWaves: component(() => import('@/components/SlicedWaves')),
  Beams: component(() => import('@/components/Beams')),
  LightRays: component(() => import('@/components/LightRays')),
  LightPillar: component(() => import('@/components/LightPillar')),
  Lightning: component(() => import('@/components/Lightning')),
  PrismaticBurst: component(() => import('@/components/PrismaticBurst')),
  Prism: component(() => import('@/components/Prism')),
  Iridescence: component(() => import('@/components/Iridescence')),
  ColorBends: component(() => import('@/components/ColorBends')),
  Grainient: component(() => import('@/components/Grainient')),
  MoltenMetal: component(() => import('@/components/MoltenMetal')),
  PlasmaWave: component(() => import('@/components/PlasmaWave')),
  Particles: component(() => import('@/components/Particles')),
  DotGrid: component(() => import('@/components/DotGrid')),
  DotField: component(() => import('@/components/DotField')),
  RippleGrid: component(() => import('@/components/RippleGrid')),
  GridMotion: component(() => import('@/components/GridMotion')),
  GridScan: component(() => import('@/components/GridScan').then((m) => ({ default: m.GridScan }))),
  ShapeGrid: component(() => import('@/components/ShapeGrid')),
  GridDistortion: component(() => import('@/components/GridDistortion')),
  Galaxy: component(() => import('@/components/Galaxy')),
  Hyperspeed: component(() => import('@/components/Hyperspeed')),
  Orb: component(() => import('@/components/Orb')),
  Ballpit: component(() => import('@/components/Ballpit')),
  PixelBlast: component(() => import('@/components/PixelBlast')),
  PixelSnow: component(() => import('@/components/PixelSnow')),
  LetterGlitch: component(() => import('@/components/LetterGlitch')),
  FaultyTerminal: component(() => import('@/components/FaultyTerminal')),
  Dither: component(() => import('@/components/Dither')),
  DarkVeil: component(() => import('@/components/DarkVeil')),
  FloatingLines: component(() => import('@/components/FloatingLines')),
  Radar: component(() => import('@/components/Radar')),
  AcidSquares: component(() => import('@/components/AcidSquares')),
  AeroShards: component(() => import('@/components/AeroShards')),
  Antigravity: component(() => import('@/components/Antigravity')),
  Balatro: component(() => import('@/components/Balatro')),
  CRTWarp: component(() => import('@/components/CRTWarp')),
  EvilEye: component(() => import('@/components/EvilEye')),
  Ferrofluid: component(() => import('@/components/Ferrofluid')),
  FluxLines: component(() => import('@/components/FluxLines')),
  GhostFibers: component(() => import('@/components/GhostFibers')),
  GradientASCII: component(() => import('@/components/GradientASCII')),
  GradientBlinds: component(() => import('@/components/GradientBlinds')),
  GradientWaves: component(() => import('@/components/GradientWaves')),
  Heatwave: component(() => import('@/components/Heatwave')),
  HoloMosaic: component(() => import('@/components/HoloMosaic')),
  LightTunnel: component(() => import('@/components/LightTunnel')),
  Lightfall: component(() => import('@/components/Lightfall')),
  LineSpiral: component(() => import('@/components/LineSpiral')),
  LiquidChrome: component(() => import('@/components/LiquidChrome')),
  MagnetLines: component(() => import('@/components/MagnetLines')),
  MagicRings: component(() => import('@/components/MagicRings')),
  MicroSlats: component(() => import('@/components/MicroSlats')),
  NeonGlyphs: component(() => import('@/components/NeonGlyphs')),
  ParticleRays: component(() => import('@/components/ParticleRays')),
  PatternWaves: component(() => import('@/components/PatternWaves')),
  Scanner: component(() => import('@/components/Scanner')),
  ShapeWaves: component(() => import('@/components/ShapeWaves')),
  SideRays: component(() => import('@/components/SideRays')),
  Topography: component(() => import('@/components/Topography')),
  WebThreads: component(() => import('@/components/WebThreads')),
}

export const BACKGROUNDS: BackgroundEntry[] = [
  {
    id: 'Aurora',
    name: '极光',
    desc: '三段色标交织流动的极光带，振幅与混合系数可调，是最常用的整屏底噪。',
    tags: ['ogl'],
    props: { colorStops: ['#3A29FF', '#FF94B4', '#FF3232'], amplitude: 1.1, blend: 0.6, speed: 0.4 },
  },
  {
    id: 'Plasma',
    name: '等离子',
    desc: '湍流噪声驱动的等离子体，色彩随波形不断演化。',
    tags: ['ogl'],
  },
  {
    id: 'SoftAurora',
    name: '柔光极光',
    desc: '用 3D Perlin 噪声与余弦调色板生成的柔和极光，比 Aurora 更朦胧。',
  },
  {
    id: 'Silk',
    name: '丝绸',
    desc: '起伏的丝绸波纹，配合柔和光照，适合做品牌页底纹。',
    tags: ['three'],
  },
  {
    id: 'Threads',
    name: '织线',
    desc: '由细线编织成的织物，可开启鼠标交互让线面产生起伏。',
    tags: ['ogl'],
    props: { color: [0.72, 0.55, 1], amplitude: 1.1, distance: 0, enableMouseInteraction: true },
  },
  {
    id: 'LiquidEther',
    name: '液态以太',
    desc: '可交互的液体着色器，指针划过时会推开流体并留下拖尾。',
    tags: ['ogl'],
  },
  {
    id: 'Waves',
    name: '波浪线',
    desc: '分层线条构成的波浪，摩擦与张力参数决定摆动的手感。',
    props: {
      lineColor: '#7c5cff',
      backgroundColor: 'transparent',
      waveSpeedX: 0.014,
      waveSpeedY: 0.006,
      waveAmpX: 34,
      waveAmpY: 16,
      xGap: 12,
      yGap: 34,
      friction: 0.925,
      tension: 0.004,
      maxCursorMove: 120,
    },
  },
  {
    id: 'LineWaves',
    name: '线浪潮',
    desc: '更密的线条阵列，整体如海面般推涌。',
  },
  {
    id: 'SlicedWaves',
    name: '切片波',
    desc: '发光条带组成的栅格，像一台条状均衡器在起伏。',
  },
  {
    id: 'Beams',
    name: '光束',
    desc: '体积光柱阵列，噪声强度决定边缘的抖动程度。',
    tags: ['three'],
    props: { beamWidth: 2.4, beamHeight: 16, beamNumber: 14, speed: 1.8, noiseIntensity: 1.7, scale: 0.2, rotation: 28 },
  },
  {
    id: 'LightRays',
    name: '光线',
    desc: '从指定方向射入的体积光束，适合营造舞台感。',
    tags: ['ogl'],
  },
  {
    id: 'LightPillar',
    name: '光柱',
    desc: '单根向上生长的光柱，带呼吸与色彩渐变。',
  },
  {
    id: 'Lightning',
    name: '闪电',
    desc: '随机分叉的闪电，可设定颜色与触发频率。',
  },
  {
    id: 'PrismaticBurst',
    name: '棱镜迸发',
    desc: '色散棱镜迸发效果，光斑边缘呈彩虹色散。',
  },
  {
    id: 'Prism',
    name: '棱镜',
    desc: '折射棱镜，把背景拆解成多道色散光带。',
  },
  {
    id: 'Iridescence',
    name: '虹彩',
    desc: '薄膜干涉质感的虹彩流体，随指针产生涟漪。',
    tags: ['ogl'],
  },
  {
    id: 'ColorBends',
    name: '色彩弯折',
    desc: '多色带互相弯折渗透，形成流动的抽象色块。',
  },
  {
    id: 'Grainient',
    name: '颗粒渐变',
    desc: '带颗粒噪点的渐变漩涡，波形柔和，复古而高级。',
  },
  {
    id: 'MoltenMetal',
    name: '熔融金属',
    desc: '流动的熔融金属表面，高光随液面翻滚。',
  },
  {
    id: 'PlasmaWave',
    name: '等离子波',
    desc: '双波干涉的光线步进等离子波，细节非常丰富。',
    tags: ['ogl'],
  },
  {
    id: 'Particles',
    name: '粒子场',
    desc: '可配置的粒子系统，支持颜色、密度与交互方式。',
  },
  {
    id: 'DotGrid',
    name: '点阵网格',
    desc: '点阵随指针产生涟漪扩散，是最轻量的交互背景之一。',
  },
  {
    id: 'DotField',
    name: '点域',
    desc: '带景深的点阵场，点会随距离缩放与偏移。',
  },
  {
    id: 'RippleGrid',
    name: '涟漪网格',
    desc: '网格线受指针扰动产生涟漪，像水面被点开。',
  },
  {
    id: 'GridMotion',
    name: '网格律动',
    desc: '透视网格线随指针位置整体摆动，营造空间纵深。',
  },
  {
    id: 'GridScan',
    name: '网格扫描',
    desc: '三维房间的网格扫描效果，带扫描线与交互反馈。',
  },
  {
    id: 'ShapeGrid',
    name: '形状网格',
    desc: '网格单元可切换方形、六边形、圆形与三角形，方向可配。',
  },
  {
    id: 'GridDistortion',
    name: '网格扭曲',
    desc: '以图片为底，指针位置会牵引整张网格产生弹性扭曲。',
    tags: ['ogl'],
    props: { imageSrc: DISTORTION_IMAGE },
  },
  {
    id: 'Galaxy',
    name: '星系',
    desc: '带视差的真实感星空，指针可推动星尘。',
    tags: ['three'],
  },
  {
    id: 'Hyperspeed',
    name: '超空间',
    desc: '按住鼠标即进入超空间飞行，线条持续扑面而来。',
  },
  {
    id: 'Orb',
    name: '能量球',
    desc: '悬浮的能量球，hover 时会改变形态与配色。',
    tags: ['ogl'],
    props: { hoverIntensity: 0.5, rotateOnHover: true },
  },
  {
    id: 'Ballpit',
    name: '球池',
    desc: '数百个物理小球在重力场中翻滚，指针可拨开球群。',
    tags: ['three'],
    props: { followCursor: true, count: 180 },
  },
  {
    id: 'PixelBlast',
    name: '像素爆裂',
    desc: '像素粒子持续爆裂，可叠加液态后处理。',
  },
  {
    id: 'PixelSnow',
    name: '像素雪',
    desc: '像素化的飘雪，密度与速度可调。',
  },
  {
    id: 'LetterGlitch',
    name: '字符故障',
    desc: 'Matrix 风格字符流，随机翻转与高亮，字符集与故障色都可自定义。',
    props: {
      characters: 'ReactBitsMotion01',
      glitchColors: ['#7c5cff', '#22d3ee', '#f472b6'],
      glitchSpeed: 40,
      centerVignette: false,
      outerVignette: true,
      smooth: true,
    },
  },
  {
    id: 'FaultyTerminal',
    name: '故障终端',
    desc: '老式终端的扫描线与故障闪烁，适合做科技感底噪。',
    props: { scale: 1, glitchAmount: 1, scanlineIntensity: 0.32, tint: '#7c5cff', curvature: 0.22 },
  },
  {
    id: 'Dither',
    name: '抖动',
    desc: '复古抖动噪点着色器，可叠加波纹与鼠标交互。',
    tags: ['three'],
  },
  {
    id: 'DarkVeil',
    name: '暗纱',
    desc: '缓慢流动的暗色帷幕，适合作为内容区的低干扰背景。',
  },
  {
    id: 'FloatingLines',
    name: '浮动线条',
    desc: '在空间中浮动的细线，带景深与缓慢漂移。',
  },
  {
    id: 'Radar',
    name: '雷达',
    desc: '雷达扫描效果，同心圆环加旋转波束。',
  },
  {
    id: 'Antigravity',
    name: '反重力',
    desc: '反重力粒子环，粒子被指针吸引并随波形起伏，点击泛起涟漪。',
  },
  {
    id: 'MagnetLines',
    name: '磁场线',
    desc: '矩阵排列的短线整体朝向指针倾斜，形成磁场可视化。',
  },
  {
    id: 'MagicRings',
    name: '魔法光环',
    desc: '多层光环围绕指针旋转、呼吸，参数可自由组合。',
  },
  {
    id: 'AcidSquares',
    name: '酸性方阵',
    desc: '亮面方块由中心依次点亮，在两束流动光下滚动起伏。',
  },
  {
    id: 'AeroShards',
    name: '空气碎片',
    desc: '由轻盈碎片组成的快速流场，启动迅捷且不阻塞页面。',
    tags: ['vgpu'],
  },
  {
    id: 'Balatro',
    name: '旋涡流体',
    desc: '卡牌式旋涡流体背景，色彩随流动不断扭曲。',
  },
  {
    id: 'CRTWarp',
    name: 'CRT 失真',
    desc: '老式 CRT 屏幕的弯曲与扫描线失真效果。',
  },
  {
    id: 'EvilEye',
    name: '邪恶之眼',
    desc: '会跟随指针转动的邪恶之眼，随容器尺寸自适应。',
    tags: ['ogl'],
  },
  {
    id: 'Ferrofluid',
    name: '磁流体',
    desc: '磁流体金属质感表面，随指针隆起并流动。',
  },
  {
    id: 'FluxLines',
    name: '通量线',
    desc: '断续流动的光线织成动态网格。',
  },
  {
    id: 'GhostFibers',
    name: '幽灵纤维',
    desc: '细密发光纤维组成的层叠飘带，带景深虚化。',
  },
  {
    id: 'GradientASCII',
    name: 'ASCII 渐变',
    desc: '渐进过渡的 ASCII 字符底纹，随波流动。',
  },
  {
    id: 'GradientBlinds',
    name: '渐变百叶',
    desc: '渐变百叶窗条纹，带柔和光感与缓慢摆动。',
  },
  {
    id: 'GradientWaves',
    name: '渐变波浪',
    desc: '多层渐变波浪叠加，色彩随波形流动。',
  },
  {
    id: 'Heatwave',
    name: '热浪',
    desc: '从一点升腾的热浪弧线，指针附近升温，点击扩散热波。',
  },
  {
    id: 'HoloMosaic',
    name: '全息马赛克',
    desc: '全息瓷砖拼贴，光移过时折射出流动彩虹与细闪。',
  },
  {
    id: 'LightTunnel',
    name: '光隧道',
    desc: '穿梭于无限延伸的光线隧道。',
  },
  {
    id: 'Lightfall',
    name: '光瀑',
    desc: '倾泻而下的光线瀑布，适合作为暗色底图。',
  },
  {
    id: 'LineSpiral',
    name: '螺旋光线',
    desc: '发光线条螺旋下降的 3D 隧道，指针提亮、点击传光。',
  },
  {
    id: 'LiquidChrome',
    name: '液态铬',
    desc: '流动液态铬金属背景，镜面反射随波浪变形。',
  },
  {
    id: 'MicroSlats',
    name: '细条阵列',
    desc: '密集细条阵列随波起伏，形成细腻的百叶纹理。',
    tags: ['ogl'],
  },
  {
    id: 'NeonGlyphs',
    name: '霓虹字符',
    desc: '漂浮在 3D 平面中的霓虹字符场，带辉光与色彩分离。',
  },
  {
    id: 'ParticleRays',
    name: '粒子光束',
    desc: '受 Raycast 启发的光束粒子场，悬停闪烁、点击涟漪。',
  },
  {
    id: 'PatternWaves',
    name: '图案波浪',
    desc: '规则几何图案随波浪整体起伏变形。',
    tags: ['ogl'],
  },
  {
    id: 'Scanner',
    name: '扫描仪',
    desc: '扫描线扫过画面，营造雷达与检测仪器氛围。',
  },
  {
    id: 'ShapeWaves',
    name: '形状波浪',
    desc: '几何形状组成的波浪场，文字镂空按真实字形裁剪。',
    tags: ['vgpu'],
  },
  {
    id: 'SideRays',
    name: '侧向光束',
    desc: '从侧边射入的体积光束，带柔和雾感与摆动。',
  },
  {
    id: 'Topography',
    name: '等高线',
    desc: '等高线地形图持续流动，可随指针偏移。',
  },
  {
    id: 'WebThreads',
    name: '蛛网细丝',
    desc: '交织成网的细丝结构，像蛛网般轻盈摆动。',
  },
]
