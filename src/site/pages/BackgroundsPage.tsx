import BackgroundTheater from '../components/BackgroundTheater'
import PageHeader from '../components/PageHeader'
import { BACKGROUNDS } from '../data/backgrounds'
import { usePageMeta } from '../lib/usePageMeta'

export default function Backgrounds() {
  usePageMeta(
    '背景特效',
    '69 个由着色器实时渲染的整屏背景，支持搜索、按依赖库筛选、随机切换、全屏预览与链接直达。',
  )

  return (
    <>
      <PageHeader
        eyebrow="Backgrounds"
        title="背景特效"
        description={
          <>
            收录 {BACKGROUNDS.length} 个整屏背景，全部由着色器实时渲染。
            由于每个背景都会占用一个 WebGL 上下文，而浏览器能同时容纳的数量有限，
            所以下方采用「剧场」模式：同一时刻只渲染一个，支持搜索、筛选、上一个/下一个切换与全屏预览。
          </>
        }
      />

      <div className="mx-auto max-w-5xl px-5 py-14 md:px-8 md:py-20">
        <BackgroundTheater />
      </div>
    </>
  )
}