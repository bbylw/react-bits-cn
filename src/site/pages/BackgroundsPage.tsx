import BackgroundTheater from '../components/BackgroundTheater'
import PageHeader from '../components/PageHeader'
import { BACKGROUNDS } from '../data/backgrounds'

export default function Backgrounds() {
  return (
    <>
      <PageHeader
        eyebrow="Backgrounds"
        title="背景特效"
        description={
          <>
            这里收录 {BACKGROUNDS.length} 个整屏背景，全部由着色器实时渲染。
            由于每个背景都会占用一个 WebGL 上下文，而浏览器能同时容纳的数量有限，
            所以下方采用「剧场」模式：同一时刻只渲染一个，点选或随机切换。
          </>
        }
      />

      <div className="mx-auto py-14 md:py-20 max-w-5xl px-5 md:px-8">
        <BackgroundTheater />
      </div>
    </>
  )
}
