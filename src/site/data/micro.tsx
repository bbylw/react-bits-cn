import type { ReactNode } from 'react'

import ActivityRibbon from '@/components/ActivityRibbon'
import AgentGate from '@/components/AgentGate'
import AgentRelay from '@/components/AgentRelay'
import BellToggle from '@/components/BellToggle'
import BranchedMenu from '@/components/BranchedMenu'
import CallChip from '@/components/CallChip'
import ChapterRail from '@/components/ChapterRail'
import CodeSlots from '@/components/CodeSlots'
import CometDial from '@/components/CometDial'
import ContextMeter from '@/components/ContextMeter'
import DodgeField from '@/components/DodgeField'
import FlipCard from '@/components/FlipCard'
import FlyingButton from '@/components/FlyingButton'
import FocusLens from '@/components/FocusLens'
import FoldSend from '@/components/FoldSend'
import FolderFloat from '@/components/FolderFloat'
import FuseButton from '@/components/FuseButton'
import GhostComplete from '@/components/GhostComplete'
import GlideSelect from '@/components/GlideSelect'
import HoldButton from '@/components/HoldButton'
import JellyRadio from '@/components/JellyRadio'
import KeyReveal from '@/components/KeyReveal'
import LatticeLoader from '@/components/LatticeLoader'
import MentionDeck from '@/components/MentionDeck'
import PaperCrumple from '@/components/PaperCrumple'
import PeekRating from '@/components/PeekRating'
import PinCluster from '@/components/PinCluster'
import PromptBar from '@/components/PromptBar'
import PulseHeart from '@/components/PulseHeart'
import RefineFrame from '@/components/RefineFrame'
import RewriteDiff from '@/components/RewriteDiff'
import RubberSegment from '@/components/RubberSegment'
import ScrubField from '@/components/ScrubField'
import Shredder from '@/components/Shredder'
import SignalOrb from '@/components/SignalOrb'
import SlideCommit from '@/components/SlideCommit'
import SlingButton from '@/components/SlingButton'
import SloshGauge from '@/components/SloshGauge'
import SourceStack from '@/components/SourceStack'
import SpringCheck from '@/components/SpringCheck'
import SquishSwitch from '@/components/SquishSwitch'
import StatusMark from '@/components/StatusMark'
import SwipeRow from '@/components/SwipeRow'
import SwipeToast from '@/components/SwipeToast'
import TearTicket from '@/components/TearTicket'
import ThoughtLine from '@/components/ThoughtLine'
import TimeWheel from '@/components/TimeWheel'
import TrimRange from '@/components/TrimRange'
import VoicePill from '@/components/VoicePill'
import WakeSlider from '@/components/WakeSlider'
import WarmTooltip from '@/components/WarmTooltip'

export type MicroEntry = {
  name: string
  desc: string
  height?: number
  tags?: string[]
  node?: ReactNode
}

/** 没有单独定制参数的组件统一用默认配置渲染 */
export const MICRO_COMPONENTS: Record<string, ReactNode> = {
  ActivityRibbon: <ActivityRibbon />,
  AgentRelay: <AgentRelay />,
  BellToggle: <BellToggle />,
  BranchedMenu: <BranchedMenu />,
  CallChip: <CallChip />,
  ChapterRail: <ChapterRail />,
  CodeSlots: <CodeSlots />,
  CometDial: <CometDial />,
  ContextMeter: <ContextMeter />,
  DodgeField: <DodgeField />,
  FlipCard: <FlipCard />,
  FocusLens: <FocusLens src="https://picsum.photos/seed/focus-default/900/700" alt="细节放大" width={330} />,
  FoldSend: <FoldSend />,
  FolderFloat: <FolderFloat />,
  FuseButton: <FuseButton />,
  GhostComplete: <GhostComplete />,
  GlideSelect: <GlideSelect />,
  HoldButton: <HoldButton>按住删除</HoldButton>,
  JellyRadio: <JellyRadio />,
  KeyReveal: <KeyReveal />,
  LatticeLoader: <LatticeLoader />,
  MentionDeck: <MentionDeck />,
  PaperCrumple: <PaperCrumple src="https://picsum.photos/seed/paper-default/700/700" alt="纸张揉皱" width={280} height={280} sceneHeight={270} />,
  PeekRating: <PeekRating />,
  PinCluster: <PinCluster />,
  PromptBar: <PromptBar placeholder="问点什么…" width={420} />,
  PulseHeart: <PulseHeart />,
  RefineFrame: <RefineFrame />,
  RewriteDiff: <RewriteDiff original="我们可以在周五评审这份设计。" suggestion="我们可以在周四敲定这份设计。" title="建议修改" width={390} />,
  RubberSegment: <RubberSegment items={['日', '周', '月', '年']} stretch={100} />,
  ScrubField: <ScrubField />,
  SignalOrb: <SignalOrb size={190} state="thinking" />,
  SlideCommit: <SlideCommit />,
  SlingButton: <SlingButton />,
  SloshGauge: <SloshGauge />,
  SourceStack: <SourceStack />,
  SpringCheck: <SpringCheck />,
  SquishSwitch: <SquishSwitch />,
  StatusMark: <StatusMark />,
  SwipeRow: <SwipeRow />,
  SwipeToast: <SwipeToast />,
  TearTicket: <TearTicket />,
  ThoughtLine: <ThoughtLine />,
  TimeWheel: <TimeWheel />,
  TrimRange: <TrimRange />,
  VoicePill: <VoicePill />,
  WakeSlider: <WakeSlider />,
  AgentGate: (
    <AgentGate
      title="读取项目文件？"
      description="Atlas 想要读取项目笔记。"
      defaultScope="once"
      width={330}
    />
  ),
  FlyingButton: (
    <FlyingButton
      size="medium"
      altitude={140}
      hoverTime={2.2}
      jets={2}
      thrusters
      trigger="hover"
      carryCursor
      ramp={false}
      smoke={1}
      turbulence={1}
      wobble={1}
      thrustColor="#8ec5ff"
      smokeColor="#eef1f6"
    >
      起飞
    </FlyingButton>
  ),
}

const img = (seed: string, w = 800, h = 600) => `https://picsum.photos/seed/${seed}/${w}/${h}`

export const MICRO: MicroEntry[] = [
  {
    name: 'SignalOrb',
    desc: '随待机、聆听、思考、说话变化形态与波动的 AI 状态球。',
    height: 280,
    tags: ['ogl'],
    node: <SignalOrb size={190} state="thinking" />,
  },
  {
    name: 'AgentGate',
    desc: '审查代理的访问请求，选择授权范围后允许或拒绝。',
    height: 320,
    node: (
      <AgentGate
        title="读取项目文件？"
        description="Atlas 想要读取项目笔记。"
        defaultScope="once"
        width={330}
      />
    ),
  },
  {
    name: 'AgentRelay',
    desc: '把任务路由给专员代理的路由图，选择代理并沿路径发送脉冲。',
    height: 320,
  },
  {
    name: 'FoldSend',
    desc: '折叠纸飞机后发送的按钮，失败时提供重试。',
    height: 240,
  },
  {
    name: 'GhostComplete',
    desc: '带行内建议的回复编辑器，按 Tab 接受下一词或补全整句。',
    height: 300,
  },
  {
    name: 'MentionDeck',
    desc: '在提示词中插入成员、文件与代理的行内提及选择器。',
    height: 320,
  },
  {
    name: 'PromptBar',
    desc: '带模型、推理强度与附件菜单的 AI 提示词输入框。',
    height: 280,
    node: <PromptBar placeholder="问点什么…" width={420} />,
  },
  {
    name: 'VoicePill',
    desc: '录音时展开为凸起胶囊的语音按钮，波形匀速滚动。',
    height: 220,
  },
  {
    name: 'ThoughtLine',
    desc: '连接各步骤的连续线条，带柔和微光与紧凑计时。',
    height: 260,
  },
  {
    name: 'ContextMeter',
    desc: '可视化会话 token 预算与上下文占用的交互面板。',
    height: 380,
  },
  {
    name: 'RewriteDiff',
    desc: '逐词审阅 AI 改写、接受或拒绝修改并撤销的对比组件。',
    height: 300,
    node: (
      <RewriteDiff
        original="我们可以在周五评审这份设计。"
        suggestion="我们可以在周四敲定这份设计。"
        title="建议修改"
        width={390}
      />
    ),
  },
  {
    name: 'SourceStack',
    desc: '可展开查看来源预览与链接的紧凑引用堆栈。',
    height: 300,
  },
  {
    name: 'RefineFrame',
    desc: '生成完成前逐步显现形状与细节的图像精修框。',
    height: 320,
  },
  {
    name: 'FocusLens',
    desc: '可移动的放大镜，在镜片边缘产生折射与色散。',
    height: 340,
    node: <FocusLens src={img('focus-lens', 900, 700)} alt="细节放大演示" width={330} />,
  },
  {
    name: 'PulseHeart',
    desc: '心跳时计数滚动的点赞按钮，连续点击不丢失计数。',
    height: 220,
  },
  {
    name: 'PeekRating',
    desc: '星星呈波浪升起的评分组件，上方显示更大的评分标签。',
    height: 220,
  },
  {
    name: 'JellyRadio',
    desc: '选中时向外泛起涟漪的单选标签组。',
    height: 220,
  },
  {
    name: 'SpringCheck',
    desc: '勾选时方框填充并绘制对勾的弹性复选框。',
    height: 200,
  },
  {
    name: 'SquishSwitch',
    desc: '滑块随拖动挤压拉伸并快速回弹的开关。',
    height: 200,
  },
  {
    name: 'SlideCommit',
    desc: '拖动滑块确认提交，Esc 取消，滑块即时跟随指针。',
    height: 220,
  },
  {
    name: 'HoldButton',
    desc: '长按填充后触发删除等动作的按钮，移开即取消。',
    height: 220,
    node: <HoldButton>按住删除</HoldButton>,
  },
  {
    name: 'SlingButton',
    desc: '像弹弓一样向后拖拽再松手发射的按钮。',
    height: 240,
  },
  {
    name: 'FuseButton',
    desc: '撤销时显示倒计时圆环的按钮，可选描边或进度线。',
    height: 220,
  },
  {
    name: 'FlyingButton',
    desc: '悬停后点燃推进器、腾空喷烟再落回原位的按钮。',
    height: 300,
    tags: ['ogl'],
    node: (
      <FlyingButton
        size="medium"
        altitude={140}
        hoverTime={2.2}
        jets={2}
        thrusters
        trigger="hover"
        carryCursor
        ramp={false}
        smoke={1}
        turbulence={1}
        wobble={1}
        thrustColor="#8ec5ff"
        smokeColor="#eef1f6"
      >
        起飞
      </FlyingButton>
    ),
  },
  {
    name: 'RubberSegment',
    desc: '指示块随拖动拉伸并回弹的分段控制器。',
    height: 220,
    node: <RubberSegment items={['日', '周', '月', '年']} stretch={100} />,
  },
  {
    name: 'GlideSelect',
    desc: '从触发器展开的下拉菜单，支持拖拽选择与清晰标签。',
    height: 300,
  },
  {
    name: 'TimeWheel',
    desc: '带惯性滚动与逐行吸附的时间选择轮盘。',
    height: 300,
  },
  {
    name: 'CometDial',
    desc: '带刻度与光环的旋钮，键盘微调更顺滑。',
    height: 280,
  },
  {
    name: 'WakeSlider',
    desc: '圆角柱条随拖动起伏的唤醒与调节滑块。',
    height: 220,
  },
  {
    name: 'SloshGauge',
    desc: '带液面晃动效果的扁平仪表，WebGL 不可用时降级 CSS 波浪。',
    height: 240,
  },
  {
    name: 'ScrubField',
    desc: '带点状握柄与内嵌进度轨的拖动输入框，Esc 放弃修改。',
    height: 220,
  },
  {
    name: 'TrimRange',
    desc: '裁剪音频波形、滑动选区并预览播放的区间选择器。',
    height: 260,
  },
  {
    name: 'ActivityRibbon',
    desc: '可拖动时间轴读取每个时间点的数值，并与上一采样对比。',
    height: 280,
  },
  {
    name: 'ChapterRail',
    desc: '带缩略图预览的章节时间轴，拖动进度头浏览章节。',
    height: 300,
  },
  {
    name: 'KeyReveal',
    desc: '带逐字揭示与复制操作的掩码密钥组件。',
    height: 220,
  },
  {
    name: 'CodeSlots',
    desc: '验证码输入槽，填满立即锁定并支持整串粘贴。',
    height: 220,
  },
  {
    name: 'PinCluster',
    desc: '可探索一组地图标记并查看地点详情的聚合组件。',
    height: 320,
  },
  {
    name: 'DodgeField',
    desc: '会躲开指针的文字按钮，指针离开后滑回原位。',
    height: 200,
  },
  {
    name: 'LatticeLoader',
    desc: '点阵依次脉冲的加载器，状态切换时计时保持对齐。',
    height: 200,
  },
  {
    name: 'StatusMark',
    desc: '成功与错误状态以轻微弹跳落定的状态标记。',
    height: 200,
  },
  {
    name: 'BellToggle',
    desc: '从中心展开的通知铃铛开关，连续点击会接续当前摆动角度。',
    height: 200,
  },
  {
    name: 'FlipCard',
    desc: '翻转卡片，高亮随指针移动，连续点击不丢帧。',
    height: 280,
  },
  {
    name: 'WarmTooltip',
    desc: '跟随页面主题并在工具间平滑倾斜移动的提示气泡。',
    height: 240,
    node: (
      <WarmTooltip content="复制链接" shortcut="⌘ C" side="top">
        <button type="button" className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm text-neutral-100">
          悬停查看提示
        </button>
      </WarmTooltip>
    ),
  },
  {
    name: 'FolderFloat',
    desc: '打开时层叠纸页漂浮的文件夹，支持方向键与 Esc。',
    height: 300,
  },
  {
    name: 'BranchedMenu',
    desc: '分支逐级展开的菜单，清晰连接父子项。',
    height: 320,
  },
  {
    name: 'SwipeRow',
    desc: '滑动展开操作抽屉的列表行，支持键盘与反向滑动。',
    height: 260,
  },
  {
    name: 'SwipeToast',
    desc: '支持滑动关闭、带状态图标与较大操作热区的通知条。',
    height: 240,
  },
  {
    name: 'TearTicket',
    desc: '可撕开的票券组件，松开后回弹，Esc 取消。',
    height: 280,
  },
  {
    name: 'PaperCrumple',
    desc: '可揉皱并回弹的纸张与图片组件，带细腻纹理与折痕。',
    height: 340,
    node: <PaperCrumple src={img('paper-crumple', 700, 700)} alt="纸张揉皱演示" width={280} height={280} sceneHeight={270} />,
  },
  {
    name: 'Shredder',
    desc: '拖到槽口即粉碎一行的交互组件，取消拖动保持完整。',
    height: 280,
    node: (
      <Shredder
        items={[
          { id: 1, label: '会议记录 · 12 月 18 日' },
          { id: 2, label: '设计评审反馈' },
          { id: 3, label: '待办事项清单' },
        ]}
        renderItem={(item) => (
          <div className="flex w-full items-center justify-between gap-4 text-sm">
            <span className="truncate">{item.label}</span>
            <span className="shrink-0 text-xs opacity-40">拖动撕碎</span>
          </div>
        )}
        width={320}
        height={200}
      />
    ),
  },
  {
    name: 'CallChip',
    desc: '胶囊式通话进度条，随计时推进填充进度。',
    height: 200,
  },
]